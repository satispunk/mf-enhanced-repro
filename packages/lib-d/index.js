// lib-d: Another non-shared helper library that CAN be concatenated
export function ScrollWrapper(children) {
  return { type: 'scroll-wrapper', children };
}

export function useScroll() {
  return { scrollTop: 0, scrollLeft: 0 };
}
