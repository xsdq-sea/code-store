declare module 'virtual:demo-code' {
  interface DemoCodeSnippet {
    title: string
    language: string
    source: string
    line: number
    code: string
  }

  const snippets: Record<string, DemoCodeSnippet[] | undefined>
  export default snippets
  export type {DemoCodeSnippet}
}
