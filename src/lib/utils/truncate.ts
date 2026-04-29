export function truncate(value: string, length = 100) {
  return value.length <= length ? value : `${value.slice(0, length)}...`;
}
