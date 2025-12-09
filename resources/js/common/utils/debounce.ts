export function useDebounceFn<T extends (...args: any[]) => any>(fn: T, delay = 300) {
  let timer: any = null
  const debounced = (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => { fn(...args) }, delay)
  }
  debounced.cancel = () => { if (timer) { clearTimeout(timer); timer = null } }
  return debounced as T & { cancel: () => void }
}
