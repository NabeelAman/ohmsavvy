// The site's one named author. "Sam Holt" is the pen name of OhmSavvy's founder,
// and the author page says so plainly. Never add credentials, employers, years of
// experience, a photo or a location here: none are published, so none may be claimed.
export const AUTHOR = {
  name: "Sam Holt",
  initials: "SH",
  path: "/authors/sam-holt",
  url: "https://ohmsavvy.com/authors/sam-holt",
} as const;

/** The schema.org author used on every Article, Review and Product review. Publisher stays the Organization. */
export const AUTHOR_JSON_LD = { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url } as const;
