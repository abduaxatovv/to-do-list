"use client";

import { useEffect, useRef, useState } from "react";

/**
 * localStorage bilan sinxronlangan state.
 * Server render paytida localStorage mavjud emas, shu sabab boshlang'ich
 * qiymat har doim defaultValue bo'ladi; "hydrated" true bo'lgandan keyingina
 * haqiqiy saqlangan qiymat ekranga chiqadi (flicker'ning oldini olish uchun).
 *
 * eslint-disable-next-line: localStorage'dan o'qish faqat client mount'da
 * mumkin bo'lgani uchun bu setState effect ichida — bu xavfsiz, chunki faqat
 * bir marta (mount'da) ishlaydi va tashqi manbadan (browser API) sinxronlanadi.
 */
export function useLocalStorage<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(defaultValue);
  const [hydrated, setHydrated] = useState(false);
  const skipNextWrite = useRef(true);

  useEffect(() => {
    let initial = defaultValue;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) initial = JSON.parse(raw) as T;
    } catch {
      // o'qishda xatolik bo'lsa, default qiymat bilan davom etamiz
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValue(initial);
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!hydrated) return;
    if (skipNextWrite.current) {
      skipNextWrite.current = false;
      return;
    }
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // saqlashda xatolik (masalan, joy yetmasa) jim e'tiborsiz qoldiriladi
    }
  }, [key, value, hydrated]);

  return [value, setValue, hydrated] as const;
}
