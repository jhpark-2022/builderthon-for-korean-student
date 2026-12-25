import type { ReactNode } from "react";

/** 높이를 펼치고 접습니다. 접혀 있어도 글은 서버 HTML에 있고, inert라 초점이 들어가지 않습니다. /crossing과 /2026-08이 같이 씁니다. */
export default function Collapse({ id, open, className = "", children }: { id: string; open: boolean; className?: string; children: ReactNode }) {
  return (
    <div
      id={id}
      inert={!open}
      className={`grid transition-[grid-template-rows] duration-fast ease-standard motion-reduce:transition-none [html[data-motion=off]_&]:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"} ${className}`}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}
