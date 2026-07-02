import type { User } from "./lib/db/schema.js";
import { getPostsForUser } from "./lib/db/queries/posts.js";

export async function handleBrowse(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  let limit = 2;

  if (args.length > 1) {
    throw new Error("browse accepts at most one argument");
  }

  if (args.length === 1) {
    limit = Number(args[0]);

    if (Number.isNaN(limit) || limit < 1) {
      throw new Error("limit must be a positive number");
    }
  }

  const posts = await getPostsForUser(user.id, limit);

  for (const post of posts) {
    console.log(`* ${post.title}`);
    console.log(`  URL: ${post.url}`);
    console.log(`  Published: ${post.publishedAt}`);
    console.log(`  Feed: ${post.feedName}`);
    console.log("");
  }
}