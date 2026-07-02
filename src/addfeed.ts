import { createFeed } from "./lib/db/queries/feeds.js";
import { getUserByName } from "./lib/db/queries/users.js";
import { readConfig } from "./config.js";
import {printFeed}from "./printFeedHelper.js"
import { createFeedFollow } from "./lib/db/queries/feeds.js";
import type { User } from "./lib/db/schema.js";
export async function handleAddFeed(cmdName:string,user:User,...args: string[]) {
  try {
    if (args.length !== 2) {
      throw new Error("addfeed requires a name and url");
    }

    const [name, url] = args;
    const feed = await createFeed(name, url, user.id);
    await createFeedFollow(user.id, feed.id);
    printFeed(feed,user);
    console.log(`Feed ${feed.name} created successfully!`);
  } catch (err) {
     console.error(err);

    process.exit(1);
  }
}
