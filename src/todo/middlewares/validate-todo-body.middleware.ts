/**
 * Route-level middleware requiring a non-empty `title` string in the
 * request body. Short-circuits with a 400 response when missing/invalid.
 */
export const requireTitle = async (ctx: any, next: () => Promise<Response>) => {
  const { title } = ctx.body ?? {};

  if (typeof title !== "string" || title.trim() === "") {
    return ctx.res.status(400).json({ error: "title is required" });
  }

  return next();
};
