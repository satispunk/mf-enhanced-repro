// lib-a: A simple library that exports a value
// (analogous to @jotunheim/react-tag exporting Appearance)

export const Appearance = {
  Default: 'default',
  Primary: 'primary',
  Secondary: 'secondary',
};

export function createTag(text, appearance) {
  return { text, appearance: appearance || Appearance.Default };
}
