import { getFeeds } from "./lib/db/queries/feeds.js";

export async function handleFeeds(cmdName:string,...args: string[]) {
  if (args.length !== 0) {
    throw new Error("feeds command takes no arguments");
  }

  const feeds = await getFeeds();

  for (const feed of feeds) {
    console.log(`* ${feed.feedName}`);
    console.log(`  URL: ${feed.feedUrl}`);
    console.log(`  User: ${feed.userName}`);
  }
}
