"use client";

import { Lang } from "@/lib/i18n";

type Props = {
  lang: Lang;
  onChange: (lang: Lang) => void;
};

export function LangSelect({ lang, onChange }: Props) {
  return (
    <select
      aria-label="Til"
      value={lang}
      onChange={(e) => onChange(e.target.value as Lang)}
      className="lang-select"
    >
      <option value="uz">O&apos;zbek</option>
      <option value="ru">Русский</option>
      <option value="en">English</option>
    </select>
  );
}
