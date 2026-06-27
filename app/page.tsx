"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { dict, Lang } from "@/lib/i18n";
import { Filter, Task } from "@/lib/types";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LangSelect } from "@/components/LangSelect";
import { TaskItem } from "@/components/TaskItem";

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export default function Home() {
  const [tasks, setTasks, tasksHydrated] = useLocalStorage<Task[]>("todo_tasks_v1", []);
  const [theme, setTheme, themeHydrated] = useLocalStorage<"light" | "dark">("todo_theme_v1", "light");
  const [lang, setLang, langHydrated] = useLocalStorage<Lang>("todo_lang_v1", "uz");

  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const hydrated = tasksHydrated && themeHydrated && langHydrated;
  const t = dict[lang];

  // Sistema tizimida dark mode yoqilgan bo'lsa, birinchi marta shunga moslashtirish
  useEffect(() => {
    if (!themeHydrated) return;
    const stored = window.localStorage.getItem("todo_theme_v1");
    if (stored === null && window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [themeHydrated]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
  }, [lang, t.pageTitle]);

  function addTask(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setTasks([{ id: makeId(), text: trimmed, done: false }, ...tasks]);
    setInput("");
  }

  function toggleTask(id: string) {
    setTasks(tasks.map((tk) => (tk.id === id ? { ...tk, done: !tk.done } : tk)));
  }

  function deleteTask(id: string) {
    setTasks(tasks.filter((tk) => tk.id !== id));
  }

  function clearDone() {
    setTasks(tasks.filter((tk) => !tk.done));
  }

  const filtered = useMemo(() => {
    if (filter === "active") return tasks.filter((tk) => !tk.done);
    if (filter === "done") return tasks.filter((tk) => tk.done);
    return tasks;
  }, [tasks, filter]);

  const activeCount = useMemo(() => tasks.filter((tk) => !tk.done).length, [tasks]);

  if (!hydrated) {
    // Hydration tugamaguncha bo'sh qobiq — flicker'ning oldini olish
    return <div className="wrap" />;
  }

  return (
    <div className="wrap">
      <div className="topbar">
        <div className="brand">
          <span className="mark">TODO</span>
          <h1>{t.title}</h1>
        </div>
        <div className="controls">
          <LangSelect lang={lang} onChange={setLang} />
          <ThemeToggle theme={theme} onToggle={() => setTheme(theme === "dark" ? "light" : "dark")} />
        </div>
      </div>

      <form className="composer" onSubmit={addTask}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.placeholder}
          autoComplete="off"
        />
        <button type="submit">{t.addBtn}</button>
      </form>

      <div className="filters">
        <button
          type="button"
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          {t.filterAll}
        </button>
        <button
          type="button"
          className={filter === "active" ? "active" : ""}
          onClick={() => setFilter("active")}
        >
          {t.filterActive}
        </button>
        <button
          type="button"
          className={filter === "done" ? "active" : ""}
          onClick={() => setFilter("done")}
        >
          {t.filterDone}
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <div className="glyph">◌</div>
          <p>{t.emptyText}</p>
        </div>
      ) : (
        <ul className="list">
          {filtered.map((tk) => (
            <TaskItem key={tk.id} task={tk} onToggle={toggleTask} onDelete={deleteTask} />
          ))}
        </ul>
      )}

      <div className="footer">
        <span>{t.count(activeCount)}</span>
        <button type="button" onClick={clearDone}>
          {t.clearDone}
        </button>
      </div>
    </div>
  );
}
