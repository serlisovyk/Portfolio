export function getNextTabIndex(key: string, index: number, count: number) {
  return {
    ArrowLeft: (index - 1 + count) % count,
    ArrowRight: (index + 1) % count,
    Home: 0,
    End: count - 1,
  }[key]
}
