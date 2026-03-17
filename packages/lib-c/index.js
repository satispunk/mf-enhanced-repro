// lib-c: A non-shared helper library that CAN be concatenated with lib-b
// (analogous to react-use/esm/usePrevious.js or @jotunheim/react-pager)
export function usePrevious(value) {
  let prev = null;
  const current = value;
  prev = current;
  return prev;
}

export function useFirstMount() {
  let isFirst = true;
  return () => {
    if (isFirst) {
      isFirst = false;
      return true;
    }
    return false;
  };
}
