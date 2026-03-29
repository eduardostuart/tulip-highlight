/// <reference path="./types.d.ts" />

const DARK_OVERRIDES = [
  "pre[class*=language-],code[class*=language-]{background:none!important;text-shadow:none!important;font-family:inherit!important}.token.table{display:inline}.token,.token *{text-shadow:none!important;background:none!important}",
  ".dark .token.comment,.dark .token.prolog{color:#8b949e}",
  ".dark .token.keyword,.dark .token.tag,.dark .token.selector{color:#ff7b72}",
  ".dark .token.string,.dark .token.attr-value,.dark .token.char{color:#7ee787}",
  ".dark .token.number,.dark .token.boolean{color:#ffa657}",
  ".dark .token.function{color:#79c0ff}",
  ".dark .token.property,.dark .token.attr-name,.dark .token.constant{color:#d2a8ff}",
  ".dark .token.operator,.dark .token.punctuation{color:#8b949e}",
  ".dark .token.class-name,.dark .token.builtin{color:#79c0ff}",
  ".dark code[class*=language-],.dark pre[class*=language-]{color:#e6edf3}",
  ".token.tulip-keyword{color:#d73a49;font-weight:500}",
  ".token.tulip-prop{color:#005cc5}",
  ".token.tulip-expression{color:#6f42c1}",
  ".token.tulip-expression>.token.delimiter{color:#6f42c1;opacity:0.6}",
  ".token.tulip-expression>.token.content{color:#6f42c1}",
  ".token.tulip-raw{color:#6f42c1}",
  ".token.tulip-raw>.token.delimiter{color:#6f42c1;opacity:0.6}",
  ".token.tulip-comment{color:#6a737d;font-style:italic}",
  ".dark .token.tulip-keyword{color:#ff7b72}",
  ".dark .token.tulip-prop{color:#79c0ff}",
  ".dark .token.tulip-expression{color:#d2a8ff}",
  ".dark .token.tulip-expression>.token.delimiter{color:#d2a8ff;opacity:0.6}",
  ".dark .token.tulip-expression>.token.content{color:#d2a8ff}",
  ".dark .token.tulip-raw{color:#d2a8ff}",
  ".dark .token.tulip-raw>.token.delimiter{color:#d2a8ff;opacity:0.6}",
  ".dark .token.tulip-comment{color:#8b949e}",
].join("");

const TULIP_GRAMMAR = [
  'if(typeof Prism!=="undefined"){',
  'Prism.languages.tulip=Prism.languages.extend("markup",{',
  '"tulip-comment":{pattern:/\\{\\{--[\\s\\S]*?--\\}\\}/,greedy:true},',
  '"tulip-raw":{pattern:/\\{!![\\s\\S]*?!!\\}/,greedy:true,inside:{"delimiter":{pattern:/^\\{!!|!!\\}$/},"content":{pattern:/[\\s\\S]+/}}},',
  '"tulip-expression":{pattern:/\\{\\{[\\s\\S]*?\\}\\}/,greedy:true,inside:{"delimiter":{pattern:/^\\{\\{|\\}\\}$/},"content":{pattern:/[\\s\\S]+/}}},',
  '"tulip-directive":{pattern:/@(extends|section|endsection|yield|component|endcomponent|if|elseif|else|endif|for|endfor|include|verbatim|endverbatim|code|endcode)\\b(\\([^)]*\\))?/,greedy:true,inside:{',
  '"tulip-keyword":{pattern:/@(extends|section|endsection|yield|component|endcomponent|if|elseif|else|endif|for|endfor|include|verbatim|endverbatim|code|endcode)\\b/},',
  '"string":{pattern:/(["\']).+?\\1/,greedy:true},',
  '"tulip-prop":{pattern:/[a-zA-Z_]\\w*(?=\\s*:)/},',
  '"punctuation":/[(){},:]/',
  '}}',
  '});',
  'Prism.languages.blade=Prism.languages.tulip;',
  '}',
].join("");

const INIT_SCRIPT = [
  'document.addEventListener("DOMContentLoaded",function(){',
  TULIP_GRAMMAR,
  'document.querySelectorAll("pre code").forEach(function(e){',
  'e.textContent=e.textContent.replace(/^\\n/,"").replace(/\\n\\s*$/,"")});',
  'if(typeof Prism!=="undefined")Prism.highlightAll()})',
].join("");

const plugin: TulipPlugin = {
  name: "highlight",

  head() {
    return [
      {
        tag: "link",
        attrs: {
          rel: "stylesheet",
          href: "https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism.min.css",
        },
      },
      {
        tag: "script",
        attrs: {
          src: "https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/prism.min.js",
          defer: true,
          "data-manual": true,
        },
      },
      {
        tag: "script",
        attrs: {
          src: "https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/plugins/autoloader/prism-autoloader.min.js",
          defer: true,
        },
      },
    ];
  },

  transformHtml(html: string, page: Page): string {
    let style = "<style>" + DARK_OVERRIDES + "</style>";
    let script = "<script>" + INIT_SCRIPT + "</script>";
    return html.replace("</head>", style + "</head>").replace("</body>", script + "</body>");
  },
};

export default plugin;
