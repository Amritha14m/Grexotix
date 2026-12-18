export function assetUrl(path) {
  if (!path || /^https?:\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = String(path).replace(/^\/+/, '');
  const cleanBase = normalizedBase.replace(/^\/+/, '');
  if (cleanBase && cleanPath.startsWith(cleanBase)) {
    return `${normalizedBase}${cleanPath.slice(cleanBase.length)}`;
  }
  return `${normalizedBase}${cleanPath}`;
}
