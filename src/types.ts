export interface AuthInfo {
  user: string;
  pass: string;
}

export interface MetaResult {
  url: string;
  title?: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterCard?: string;
  allMeta: Record<string, string>;
}
