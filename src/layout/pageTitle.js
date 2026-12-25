export function formatPageTitle(title) {
  const name = title.trim().replace(/\s+[—–-]\s+/g, ' · ')
  return `${name} · HIMSISFO UNSIA`
}
