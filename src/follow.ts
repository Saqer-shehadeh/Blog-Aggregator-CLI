import { createFeedFollow, getFeedByUrl } from "./lib/db/queries/feeds.js";
import type {User} from "./lib/db/schema.js"
export async function handleFollow(cmdName: string,user:User, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error("follow command expects one argument, the feed URL");
  }

  const feedUrl = args[0];

  const feed = await getFeedByUrl(feedUrl);
  await createFeedFollow(user.id, feed.id);
  console.log(`User ${user.name} is now following feed ${feed.name} (${feed.url})`);

}
 
