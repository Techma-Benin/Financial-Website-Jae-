// These destinations still need content or a connection from the client.
const previewPaths = new Set(['/client-site', '/contact', '/gh2-edge', '/privacy']);

export function isIndexablePath(pathname) {
  return !previewPaths.has(pathname.replace(/\/$/, ''));
}
