export type Lang = "uz" | "ru" | "en";

export const dict = {
  uz: {
    pageTitle: "Vazifalar ro'yxati",
    title: "Vazifalar",
    placeholder: "Yangi vazifa qo'shish...",
    addBtn: "Qo'shish",
    filterAll: "Hammasi",
    filterActive: "Faol",
    filterDone: "Bajarilgan",
    emptyText: "Hozircha vazifalar yo'q",
    clearDone: "Bajarilganlarni tozalash",
    count: (n: number) => `${n} vazifa`,
  },
  ru: {
    pageTitle: "Список задач",
    title: "Задачи",
    placeholder: "Добавить новую задачу...",
    addBtn: "Добавить",
    filterAll: "Все",
    filterActive: "Активные",
    filterDone: "Выполненные",
    emptyText: "Пока нет задач",
    clearDone: "Очистить выполненные",
    count: (n: number) => `${n} задач`,
  },
  en: {
    pageTitle: "To-do list",
    title: "Tasks",
    placeholder: "Add a new task...",
    addBtn: "Add",
    filterAll: "All",
    filterActive: "Active",
    filterDone: "Done",
    emptyText: "No tasks yet",
    clearDone: "Clear completed",
    count: (n: number) => `${n} task${n === 1 ? "" : "s"}`,
  },
} as const;

export type Dict = typeof dict.uz;
