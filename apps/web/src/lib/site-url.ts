/** Public site origin. Set NEXT_PUBLIC_SITE_URL once a custom domain is live. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://cryptocompass-eu.vercel.app').replace(/\/+$/, '');
