/** Derive @handle from a full Instagram profile URL. */
export function instagramHandleFromUrl(url: string): string {
  try {
    const path = new URL(url).pathname.replace(/^\/+|\/+$/g, "");
    const handle = path.split("/")[0];
    return handle ? `@${handle}` : "@instagram";
  } catch {
    return "@instagram";
  }
}

export function instagramProfileUrl(handle: string): string {
  const bare = handle.replace(/^@/, "");
  return `https://www.instagram.com/${bare}/`;
}