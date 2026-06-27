"use client";

import { Task } from "@/lib/types";

type Props = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <li className={`task ${task.done ? "done" : ""}`}>
      <button
        type="button"
        className="check"
        aria-label="toggle"
        onClick={() => onToggle(task.id)}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6L9 17l-5-5" />
        </svg>
      </button>
      <span className="text">{task.text}</span>
      <button
        type="button"
        className="del"
        aria-label="delete"
        onClick={() => onDelete(task.id)}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0l-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6h16z" />
        </svg>
      </button>
    </li>
  );
}
