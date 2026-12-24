import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { McpPage, type McpUi } from "../../../components/mcp/McpPage.tsx";
import { mcpConfig } from "../../../lib/mcp/config.ts";
import { isPublic } from "../../../lib/mcp/core.ts";
import { mcpStrings } from "../../../lib/mcp/strings.ts";
import { mcpTools } from "../../../lib/mcp/tools.ts";
import AppHeader from "../../../components/AppHeader.tsx";
import I18nProvider from "../../../components/i18n/I18nProvider.tsx";
import { getDictionary } from "../../../lib/i18n/dictionary.ts";

const t = mcpStrings[mcpConfig.lang];
const title = t.title(mcpConfig.name);
const description = t.metaDescription(mcpConfig.name);

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/mcp" },
  openGraph: { type: "website", title, description, url: "/mcp" },
};

const ui: McpUi = {
  wrap: "leading-relaxed",
  h1: "text-2xl font-extrabold tracking-tight text-beer-900 sm:text-3xl",
  lead: "mt-3 text-base text-gray-800 sm:text-lg",
  h2: "mt-10 text-lg font-extrabold text-beer-900 sm:text-xl",
  h3: "text-base font-bold text-beer-900",
  text: "text-gray-800",
  muted: "text-gray-600",
  card: "rounded-2xl border border-beer-100 bg-white p-4 shadow-sm",
  code: "rounded-lg border border-beer-100 bg-beer-50 p-3 font-mono text-gray-900",
  button: "inline-flex min-h-[44px] items-center justify-center rounded-xl border border-beer-700 bg-white px-4 text-sm font-semibold text-beer-700 hover:bg-beer-50 disabled:opacity-60",
  link: "text-beer-700 underline underline-offset-2 hover:text-beer-900",
  input: "min-h-[44px] rounded-xl border border-gray-300 bg-white px-3 text-gray-900",
};

export default function Page() {
  if (!isPublic(mcpConfig, mcpTools)) notFound();
  return (
    <I18nProvider locale="cs">
      <div className="flex min-h-screen flex-col">
        <AppHeader />
        <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8">
          <p className="mb-6 text-sm">
            <Link href="/" className={ui.link}>
              Zpět na hledání hospody
            </Link>
          </p>
          <McpPage config={mcpConfig} tools={mcpTools} ui={ui} />
        </main>
        <footer className="mx-auto w-full max-w-md px-4 pb-6 text-center text-xs text-gray-500">
          <p>{getDictionary("cs").footer.dataLabel}</p>
          <p className="mt-2">
            <a href="/mcp" className="underline underline-offset-2 hover:text-beer-700">
              Pro AI (MCP)
            </a>
          </p>
        </footer>
      </div>
    </I18nProvider>
  );
}
