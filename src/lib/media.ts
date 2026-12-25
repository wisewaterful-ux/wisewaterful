export const media = (path: string) => path.startsWith('/') || path.startsWith('https://') ? path : '/images/' + path;
