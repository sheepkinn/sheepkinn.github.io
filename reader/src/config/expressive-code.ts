import { addClassName, definePlugin, type AstroExpressiveCodeOptions } from 'astro-expressive-code';

const tokenScopes = {
  comment: ['comment', 'punctuation.definition.comment'],
  keyword: ['keyword', 'storage'],
  function: ['entity.name.function', 'support.function', 'variable.function'],
  string: ['string', 'constant.other.symbol'],
  number: ['constant.numeric', 'constant.language'],
  tag: ['entity.name.tag', 'support.class.component'],
  property: [
    'entity.other.attribute-name',
    'support.type.property-name',
    'variable.other.property',
  ],
  inserted: ['markup.inserted', 'diff.header.to-file'],
  deleted: ['markup.deleted', 'diff.header.from-file'],
};

function paperTheme(
  type: 'light' | 'dark',
  background: string,
  foreground: string,
  palette: Record<keyof typeof tokenScopes, string>
) {
  return {
    name: `paper-${type}`,
    type,
    colors: { 'editor.background': background, 'editor.foreground': foreground },
    tokenColors: (Object.keys(tokenScopes) as (keyof typeof tokenScopes)[]).map((key) => ({
      scope: tokenScopes[key],
      settings: { foreground: palette[key], ...(key === 'comment' && { fontStyle: 'italic' }) },
    })),
  };
}

const commandLanguages = new Set([
  'shell',
  'bash',
  'sh',
  'zsh',
  'fish',
  'shellscript',
  'powershell',
  'ps1',
  'cmd',
  'bat',
  'batch',
  'dos',
  'console',
  'shellsession',
]);
const platforms = new Map([
  ['macos', 'macOS'],
  ['windows', 'Windows'],
  ['linux', 'Linux'],
]);
const languageNames = new Map([
  ['js', 'JavaScript'],
  ['ts', 'TypeScript'],
  ['ps1', 'PowerShell'],
  ['text', '纯文本'],
  ['plaintext', '纯文本'],
  ['txt', '纯文本'],
  ['bash', 'Bash'],
  ['sh', 'Shell'],
]);

const paperWindows = definePlugin({
  name: 'Paper code windows',
  hooks: {
    annotateCode({ codeBlock, addGutterElement }) {
      const lines = codeBlock.getLines();
      if (!(codeBlock.metaOptions.getBoolean('showLineNumbers') ?? lines.length > 1)) return;
      const digits = String(lines.length).length;
      addGutterElement({
        renderLine: ({ lineIndex }) => ({
          type: 'element',
          tagName: 'span',
          properties: {
            className: ['paper-code-number'],
            ariaHidden: 'true',
            style: `--paper-code-digits:${digits}`,
          },
          children: [{ type: 'text', value: String(lineIndex + 1) }],
        }),
        renderPlaceholder: () => ({
          type: 'element',
          tagName: 'span',
          properties: {
            className: ['paper-code-number'],
            ariaHidden: 'true',
            style: `--paper-code-digits:${digits}`,
          },
          children: [],
        }),
      });
    },
    postprocessRenderedBlockGroup({ renderedGroupContents, renderData }) {
      for (const { codeBlock, renderedBlockAst: frame } of renderedGroupContents) {
        const requestedPlatform = codeBlock.metaOptions.getString('platform')?.toLowerCase();
        const platform = requestedPlatform && platforms.get(requestedPlatform);
        const { title } = codeBlock.props;
        const compact =
          !title &&
          !platform &&
          commandLanguages.has(codeBlock.language) &&
          codeBlock.getLines().length === 1 &&
          codeBlock.metaOptions.getBoolean('showLineNumbers') !== true;
        addClassName(renderData.groupAst, 'paper-code');
        addClassName(frame, compact ? 'paper-code-command' : 'paper-code-window');
        if (platform) renderData.groupAst.properties.dataCodePlatform = requestedPlatform;

        const caption = frame.children.find(
          (node) => node.type === 'element' && node.tagName === 'figcaption'
        );
        if (caption?.type !== 'element') continue;
        caption.properties.className = ['paper-code-header'];
        if (compact) caption.properties.ariaHidden = 'true';
        const name =
          title ||
          languageNames.get(codeBlock.language) ||
          codeBlock.language.toUpperCase() ||
          '纯文本';
        caption.children = [
          {
            type: 'element',
            tagName: 'span',
            properties: { className: ['paper-code-title'] },
            children: [
              {
                type: 'text',
                value: compact ? '›' : platform && !title ? platform + ' · ' + name : name,
              },
            ],
          },
        ];
      }
    },
  },
});

export const toneExpressiveCodeOptions: AstroExpressiveCodeOptions = {
  themes: [
    paperTheme('light', '#F0EEE6', '#433E38', {
      comment: '#6E7164',
      keyword: '#88573F',
      function: '#6C5747',
      string: '#50654F',
      number: '#875E40',
      tag: '#885A4A',
      property: '#53676A',
      inserted: '#50654F',
      deleted: '#985348',
    }),
    paperTheme('dark', '#282822', '#E4DCD0', {
      comment: '#AAA99A',
      keyword: '#DBAA91',
      function: '#DEC0A2',
      string: '#ACC0A3',
      number: '#D8B28C',
      tag: '#D3A89E',
      property: '#B2C3BB',
      inserted: '#ACC0A3',
      deleted: '#E0A29A',
    }),
  ],
  themeCssSelector: (theme) => `:root[data-theme="${theme.type}"]`,
  useDarkModeMediaQuery: false,
  cascadeLayer: 'expressive-code',
  plugins: [paperWindows],
  defaultProps: { wrap: false, preserveIndent: true },
  styleOverrides: {
    borderRadius: '0.75rem',
    borderWidth: '1px',
    borderColor: 'var(--paper-code-border)',
    gutterBorderColor: 'var(--paper-code-border)',
    codeFontFamily: 'var(--font-mono)',
    codeFontSize: '0.85rem',
    codeLineHeight: '1.65',
    codePaddingBlock: '0.9rem',
    codePaddingInline: '1rem',
    uiFontFamily: 'var(--font-sans)',
    uiFontSize: '0.8125rem',
    frames: {
      frameBoxShadowCssValue: 'none',
      inlineButtonForeground: 'var(--paper-code-ink)',
      inlineButtonBorder: 'var(--paper-code-border)',
      inlineButtonBackground: 'var(--paper-code-titlebar)',
    },
  },
};
