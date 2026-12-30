export function isSameTabLink(href: string) {
  return href.startsWith('#') || href.startsWith('mailto:')
}
