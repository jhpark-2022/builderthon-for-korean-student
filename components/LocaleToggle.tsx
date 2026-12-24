"use client";

import { useLocale } from "@/lib/LocaleContext";
import { coreDict as dict } from "@/data/dictionaryCore";

// variant "naru" (2026-09-18, 감사 반영 브리프 2.3): 현재 언어를 색만으로 구분하지 않습니다(WCAG
// 1.4.1). 밑줄 + 굵기, aria-current, 각 버튼에 lang. 8월 페이지와 /quiz는 기본 변형 그대로입니다.
export default function LocaleToggle({ className = "", variant = "zero100" }: { className?: string; variant?: "zero100" | "naru" }) {
  const { locale, toggle, t, setLocale } = useLocale();
  if (variant === "naru") {
    const item = (l: "en" | "ko", label: string) => {
      const here = locale === l;
      return (
        <button
          type="button"
          lang={l}
          aria-current={here ? "true" : undefined}
          onClick={() => setLocale(l)}
          // min-w-[44px] (2026-09-19, 모바일 감사 2): 세로는 44px이었지만 가로가
          // px-1.5 + "EN" 두 글자로 34px이었고, 두 버튼 사이에는 "/" 한 글자뿐이라
          // 엄지로 KR을 누르려다 EN이 눌렸습니다. WCAG 2.5.5의 하한이 44px입니다.
          className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 underline-offset-4 transition-colors duration-fast ${here ? "font-bold !text-accent underline decoration-accent decoration-2" : "font-medium text-white/70 hover:text-white"}`}
        >
          {label}
        </button>
      );
    };
    return (
      <div role="group" aria-label={t(dict.toggle.groupAria)} className={`inline-flex min-h-[44px] shrink-0 items-center rounded-full border border-white/15 bg-white/5 px-1.5 text-body ${className}`}>
        {item("en", "EN")}
        <span aria-hidden className="text-white/40">/</span>
        {item("ko", "KR")}
      </div>
    );
  }
  return (
    <button type="button" onClick={toggle} aria-label={t(dict.toggle.aria)}
      className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-body font-semibold transition hover:border-white/30 ${className}`}>
      {/* 2026-10-08 (사용자 승인, 접근성 감사 9, 17): 현재 언어를 색만으로 구분하지 않습니다(WCAG 1.4.1). naru 변형과 같이
          밑줄과 굵기를 더합니다. 꺼진 쪽 KR은 white/30(2.61:1)이었고 EN과 같은 white/55(6.2:1)로 올립니다. */}
      <span className={locale === "en" ? "font-bold text-accent underline decoration-2 underline-offset-4" : "text-white/70"}>EN</span>
      <span aria-hidden className="text-white/40">/</span>
      <span className={locale === "ko" ? "font-bold text-accent underline decoration-2 underline-offset-4" : "text-white/70"}>KR</span>
    </button>
  );
}
