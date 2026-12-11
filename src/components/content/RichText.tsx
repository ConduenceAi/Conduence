import Link from "next/link";
import { Fragment, type ReactNode } from "react";

import { INLINE } from "@/content/markdown";
import type { Block } from "@/content/types";
import { cn } from "@/lib/utils";

const linkClass =
  "underline decoration-[#48A8D0] decoration-2 underline-offset-[3px] transition-colors hover:text-[#2f7fa3]";

/** Renders `[label](href)` and `**bold**` inside a plain string. */
export function Inline({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    const index = match.index ?? 0;
    if (index > last) nodes.push(text.slice(last, index));
    const [, label, href, bold] = match;
    if (bold) {
      nodes.push(
        <strong key={index} className="font-semibold text-[#140206]">
          {bold}
        </strong>,
      );
    } else if (href.startsWith("/") || href.startsWith("#")) {
      nodes.push(
        <Link key={index} href={href} className={linkClass}>
          {label}
        </Link>,
      );
    } else {
      nodes.push(
        <a key={index} href={href} className={linkClass} target="_blank" rel="noopener noreferrer">
          {label}
        </a>,
      );
    }
    last = index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

const bodyText =
  "text-[1.02rem] leading-[1.75] text-black/80 [font-family:var(--font-ui),system-ui,sans-serif]";

export function Blocks({ blocks, className }: { blocks: Block[]; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      {blocks.map((block, index) => (
        <Fragment key={index}>{renderBlock(block)}</Fragment>
      ))}
    </div>
  );
}

function renderBlock(block: Block) {
  switch (block.type) {
    case "p":
      return (
        <p className={cn("m-0", bodyText)}>
          <Inline text={block.text} />
        </p>
      );
    case "ul":
    case "ol": {
      const List = block.type === "ul" ? "ul" : "ol";
      return (
        <List
          className={cn(
            "m-0 flex flex-col gap-2 pl-6",
            block.type === "ul" ? "list-disc" : "list-decimal",
            bodyText,
          )}
        >
          {block.items.map((item) => (
            <li key={item} className="pl-1 marker:text-black/40">
              <Inline text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "facts":
      return (
        <div className="overflow-x-auto border-[2.5px] border-[#140206] bg-white shadow-[5px_5px_0_0_#140206]">
          <table className="w-full border-collapse text-left text-[0.95rem] leading-relaxed [font-family:var(--font-ui),system-ui,sans-serif]">
            <tbody>
              {block.rows.map(([label, value]) => (
                <tr key={label} className="border-b border-black/10 last:border-b-0">
                  <th
                    scope="row"
                    className="w-[34%] bg-[#F5F4F1] px-4 py-3 align-top font-medium text-[#140206] min-[720px]:w-[26%]"
                  >
                    {label}
                  </th>
                  <td className="px-4 py-3 align-top text-black/80">
                    <Inline text={value} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "table": {
      const [head, ...rows] = block.rows;
      return (
        <div className="overflow-x-auto border-[2.5px] border-[#140206] bg-white shadow-[5px_5px_0_0_#140206]">
          <table className="w-full min-w-[32rem] border-collapse text-left text-[0.95rem] leading-relaxed [font-family:var(--font-ui),system-ui,sans-serif]">
            <thead>
              <tr className="border-b-[2.5px] border-[#140206] bg-[#F5F4F1]">
                {head.map((cell) => (
                  <th key={cell} scope="col" className="px-4 py-3 font-medium text-[#140206]">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-black/10 last:border-b-0">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px-4 py-3 align-top text-black/80">
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case "note":
      return (
        <p className={cn("m-0 border-l-[3px] border-[#48A8D0] bg-[#d7f0f8]/50 px-4 py-3", bodyText)}>
          <Inline text={block.text} />
        </p>
      );
  }
}

