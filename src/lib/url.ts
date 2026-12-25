const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a root-relative path with the folder the site is served from, if any. */
export const url = (path: string) => `${base}${path}`;
