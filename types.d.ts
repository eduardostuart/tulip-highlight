interface Page {
  path: string;
  slug: string;
  frontmatter: Record<string, string>;
}

interface BuildContext {
  site: { name: string; base_url: string; description: string };
  pages: Page[];
  outputDir: string;
  projectDir: string;
}

interface GeneratedPage {
  path: string;
  content: string;
}

type PluginConfig = Record<string, unknown>;

interface TulipPlugin {
  name: string;
  setup?(config: PluginConfig): void;
  beforeBuild?(ctx: BuildContext): void;
  transformMarkdown?(content: string, page: Page): string;
  transformContext?(ctx: Record<string, unknown>, page: Page): Record<string, unknown>;
  transformHtml?(html: string, page: Page): string;
  generatePages?(ctx: BuildContext): GeneratedPage[];
  afterBuild?(ctx: BuildContext): void;
}
