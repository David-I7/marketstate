import { useEffect, useState, Dispatch, SetStateAction } from "react";

const getSavedValue = <T,>(key: string, initValue: T) => {
  if (typeof window === "undefined") {
    return initValue;
  }

  const savedValue = localStorage.getItem(key);

  if (!savedValue) {
    localStorage.setItem(key, JSON.stringify(initValue));
    return initValue;
  }

  return JSON.parse(savedValue) as T;
};

const useLocalStorage = <T,>(
  key: string,
  initValue: T
): [T, Dispatch<SetStateAction<T>>] => {
  const [value, setValue] = useState<T>(() => {
    return getSavedValue(key, initValue);
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [value]);

  return [value, setValue];
};

export default useLocalStorage;
