import { ref, watch } from "vue";

export function useLocalStorage<T>(key: string, defaultVaule: T) {
  const stored = localStorage.getItem(key);
  const data = ref<T>(stored ? JSON.parse(stored) : defaultVaule);

  watch(data, (val) => {
    localStorage.setItem(key, JSON.stringify(val));
  });
  return data;
}
