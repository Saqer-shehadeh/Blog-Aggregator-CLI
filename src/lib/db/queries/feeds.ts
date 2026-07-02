import { db } from "..";
import { feeds,users,feed_follow } from "../schema";
import { eq ,sql} from "drizzle-orm";

export async function createFeed(
  name: string,
  url: string,
  userId: string
) {
  const [result] = await db
    .insert(feeds)
    .values({
      name,
      url,
      userId,
    })
    .returning();

  return result;
}
export async function getFeeds() {
  return await db
    .select({
      feedName: feeds.name,
      feedUrl: feeds.url,
      userName: users.name,
    })
    .from(feeds)
    .innerJoin(users, eq(feeds.userId, users.id));
}
export async function createFeedFollow(userId: string, feedId: string) {
  const [result] = await db
    .insert(feed_follow)
    .values({
      userId,
      feedId,
    })
    .returning();
    const newFeedFollow = await db
    .select({
      feedFollow:feed_follow,
      userName:users.name,
      feedName:feeds.name,
    }
    )
    .from(feed_follow)
    .where(eq(feed_follow.id, result.id))
    .innerJoin(users, eq(feed_follow.userId, users.id))
    .innerJoin(feeds, eq(feed_follow.feedId, feeds.id))
  return result;
}
export async function getFeedByUrl(url:string){
 const [feed]=await db.select().from(feeds).where(eq(feeds.url,url)).limit(1);
if (!feed) {
  throw new Error("feed not found");
}
return feed;
}
export async function markFeedFetched(feedId: string) {
  const [result] = await db
    .update(feeds)
    .set({
      lastFetchedAt: new Date(),
    })
    .where(eq(feeds.id, feedId))
    .returning();

  return result;
}
export async function getNextFeedToFetch() {
  const [feed] = await db
    .select()
    .from(feeds)
    .orderBy(sql`${feeds.lastFetchedAt} ASC NULLS FIRST`)
    .limit(1);

  return feed;
}