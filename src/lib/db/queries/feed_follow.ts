import { db } from "..";
import { feeds, users, feed_follow } from "../schema";
import { eq ,and} from "drizzle-orm";
export async function getFollowingFeeds(userId: string) {
  return await db
    .select({
      feedFollow: feed_follow,
      userName: users.name,
      feedName: feeds.name,
    })
    .from(feed_follow)
    .where(eq(feed_follow.userId, userId))
    .innerJoin(users, eq(feed_follow.userId, users.id))
    .innerJoin(feeds, eq(feed_follow.feedId, feeds.id));
}
export async function deleteFeedFollow(userId: string, feedUrl: string) {
  const [result] = await db
    .delete(feed_follow)
    .where(
      and(
        eq(feed_follow.userId, userId),
        eq(
          feed_follow.feedId,
          db
            .select({ id: feeds.id })
            .from(feeds)
            .where(eq(feeds.url, feedUrl))
        )
      )
    )
    .returning();

  return result;
}