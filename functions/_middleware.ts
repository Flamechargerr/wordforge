export const onRequest: PagesFunction = async (context) => {
  const url = new URL(context.request.url);
  const host = context.request.headers.get("host");

  // Rewrite counter.wordforge.in/ to /word-counter/
  if (host === "counter.wordforge.in" && url.pathname === "/") {
    url.pathname = "/word-counter/";
    return context.env.ASSETS.fetch(url);
  }

  // Rewrite crossword.wordforge.in/ to /crossword-solver/
  if (host === "crossword.wordforge.in" && url.pathname === "/") {
    url.pathname = "/crossword-solver/";
    return context.env.ASSETS.fetch(url);
  }

  return context.next();
};
