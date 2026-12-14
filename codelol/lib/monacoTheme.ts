// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function defineCodeLolMonacoTheme(monaco: any) {
  if (!monaco?.editor?.defineTheme) return;
  monaco.editor.defineTheme('codelol-dark', {
    base: 'vs-dark',
    inherit: true,
    rules: [],
    colors: {
      'editor.background': '#0c0d10',
      'editorGutter.background': '#0c0d10',
      'editorCursor.foreground': '#a855f7',
      'editor.lineHighlightBackground': '#191c23',
      'editorLineNumber.foreground': '#52525b',
      'editorLineNumber.activeForeground': '#a855f7',
    },
  });
}
