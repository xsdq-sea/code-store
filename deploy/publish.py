#!/usr/bin/python3
import fcntl
from http.client import HTTPConnection
import os
from pathlib import Path, PurePosixPath
import shutil
import subprocess
import sys
import tarfile
import tempfile
import time

ROOT = Path('/var/www/code-store')
RELEASES = ROOT / 'releases'
CURRENT = ROOT / 'current'
RESTART = ['/usr/bin/sudo', '-n', '/usr/bin/systemctl', 'restart',
           'code-store@ws.service', 'code-store@sse.service']


def extract(release):
    size = 0
    with tarfile.open(fileobj=sys.stdin.buffer, mode='r|gz') as archive:
        for count, member in enumerate(archive, 1):
            path = PurePosixPath(member.name)
            size += member.size
            if count > 2000 or size > 100 * 1024 * 1024:
                raise ValueError('Release exceeds the size or file count limit')
            if not path.parts or path.parts[0] not in ('site', 'server') or '..' in path.parts:
                raise ValueError('Unexpected archive path: ' + member.name)
            target = release.joinpath(*path.parts)
            if member.isdir():
                target.mkdir(parents=True, exist_ok=True)
            elif member.isfile():
                target.parent.mkdir(parents=True, exist_ok=True)
                with archive.extractfile(member) as source, target.open('xb') as destination:
                    shutil.copyfileobj(source, destination)
            else:
                raise ValueError('Unexpected archive entry: ' + member.name)


def activate(target):
    pending = ROOT / 'current.next'
    if pending.is_symlink():
        pending.unlink()
    pending.symlink_to(target)
    pending.replace(CURRENT)


def restart_services():
    subprocess.check_call(RESTART)
    for _ in range(10):
        try:
            sse = HTTPConnection('127.0.0.1', 3010, timeout=1)
            ws = HTTPConnection('127.0.0.1', 8081, timeout=1)
            try:
                sse.request('GET', '/sse')
                ws.request('GET', '/ws', headers={
                    'Connection': 'Upgrade',
                    'Upgrade': 'websocket',
                    'Sec-WebSocket-Version': '13',
                    'Sec-WebSocket-Key': 'dGhlIHNhbXBsZSBub25jZQ==',
                })
                if sse.getresponse().getheader('Content-Type') == 'text/event-stream' and ws.getresponse().status == 101:
                    return
            finally:
                sse.close()
                ws.close()
        except OSError:
            pass
        time.sleep(0.5)
    raise RuntimeError('WebSocket or SSE did not become ready')


def publish():
    previous = os.readlink(str(CURRENT)) if CURRENT.is_symlink() else None
    release = Path(tempfile.mkdtemp(prefix='release-', dir=str(RELEASES)))
    try:
        extract(release)
        for required in ('site/index.html', 'server/ws.js', 'server/sse.js',
                         'server/node_modules/ws/package.json'):
            if not (release / required).is_file():
                raise ValueError('Missing file: ' + required)
        release.chmod(0o755)
        activate(release)
        try:
            restart_services()
        except (RuntimeError, subprocess.CalledProcessError):
            if previous:
                activate(previous)
                subprocess.call(RESTART)
            else:
                CURRENT.unlink()
            raise
    except Exception:
        shutil.rmtree(str(release))
        raise

    # Keep the current release and the three newest previous releases.
    older = sorted((item for item in RELEASES.glob('release-*') if item != release),
                   key=lambda item: item.stat().st_mtime, reverse=True)
    for item in older[3:]:
        shutil.rmtree(str(item))
    print('Published ' + release.name)


if __name__ == '__main__':
    if os.environ.get('SSH_ORIGINAL_COMMAND') != 'publish':
        sys.exit('Only the publish command is available')
    os.umask(0o022)
    with (ROOT / 'publish.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        publish()
