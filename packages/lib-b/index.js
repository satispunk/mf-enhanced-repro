// lib-b: A bundled library that imports from lib-a (shared) AND from
// lib-c, lib-d, lib-e (non-shared, concatenatable).
// Analogous to @jotunheim/react-table which imports from many packages.

import { Appearance as TagAppearance } from 'lib-a';
import { usePrevious, useFirstMount } from 'lib-c';
import { ScrollWrapper, useScroll } from 'lib-d';
import { useUpdateEffect } from 'lib-e';

export { TagAppearance };

export const TableType = {
  Default: 'default',
  Compact: 'compact',
};

export function createTable(type) {
  const prev = usePrevious(type);
  const isFirst = useFirstMount();
  const scroll = useScroll();
  useUpdateEffect(() => {}, [type]);
  const wrapper = ScrollWrapper(type);
  return { type: type || TableType.Default, prev, isFirst, scroll, wrapper };
}
