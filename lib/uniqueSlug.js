import "server-only";

// "my-post" -> "my-post-2" -> "my-post-3" ... until `isTaken(slug)` says it is free.
export async function uniqueSlug(base, isTaken) {
  const start = base || "item";
  let slug = start;
  for (let n = 2; await isTaken(slug); n++) slug = `${start}-${n}`;
  return slug;
}
