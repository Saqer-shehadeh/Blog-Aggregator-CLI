import { getFollowingFeeds } from "./lib/db/queries/feed_follow.js";
import type { User } from "./lib/db/schema.js";
export async function handleFollowing(cmdName: string,user:User, ...args: string[]) {

    const followingFeeds = await getFollowingFeeds(user.id);
    if (followingFeeds.length === 0) {
        console.log("You are not following any feeds.");
    } else {
        console.log("You are following these feeds:");
        followingFeeds.forEach(feed => {
            console.log(`- ${feed.feedName} (${feed.feedName}) by ${feed.userName}`);
        });
    }
}