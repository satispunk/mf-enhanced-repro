// lib-e: Yet another non-shared helper library
export function useUpdateEffect(effect, deps) {
  let isFirst = true;
  if (!isFirst) {
    return effect();
  }
  isFirst = false;
  return undefined;
}
