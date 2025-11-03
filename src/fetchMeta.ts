import axios from "axios";
import * as cheerio from "cheerio";
import type { AuthInfo, MetaResult } from "./types.js";

export async function fetchMeta(url: string, auth?: AuthInfo): Promise<MetaResult> {
  const response = await axios.get(url, {
    ...(auth && { auth: { username: auth.user, password: auth.pass } }),
  });

  const $ = cheerio.load(response.data);
  const metaTags: Record<string, string> = {};

  $("meta").each((_, el) => {
    const name = $(el).attr("name") || $(el).attr("property");
    const content = $(el).attr("content");
    if (name && content) metaTags[name] = content;
  });

  return {
    url,
    ...(metaTags["description"] && { description: metaTags["description"] }),
    ...(metaTags["og:title"] && { ogTitle: metaTags["og:title"] }),
    ...(metaTags["og:description"] && { ogDescription: metaTags["og:description"] }),
    ...(metaTags["og:image"] && { ogImage: metaTags["og:image"] }),
    ...(metaTags["twitter:card"] && { twitterCard: metaTags["twitter:card"] }),
    ...($("title").text() && { title: $("title").text() }),
    allMeta: metaTags,
  };
}
