import type { User } from "./lib/db/schema.ts";
import { deleteFeedFollow } from "./lib/db/queries/feed_follow.js";

export async function handleUnfollow(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length !== 1) {
    throw new Error("unfollow requires a feed url");
  }

  const [url] = args;

  const deletedFollow = await deleteFeedFollow(user.id, url);

  if (!deletedFollow) {
    throw new Error("feed follow not found");
  }

  console.log(`Unfollowed feed: ${url}`);
}