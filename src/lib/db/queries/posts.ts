import {type NewPost,posts,feeds,feed_follow}from "../schema.js"

import {db} from ".."
import { eq,desc} from "drizzle-orm";

export async function createPost(post:NewPost){
 const [result]=await db.insert(posts).values(post)
 .returning()
 return result
}

export async function getPostsForUser(userId: string, limit: number=2) {
  return await db
    .select({
      id: posts.id,
      title: posts.title,
      url: posts.url,
      description: posts.description,
      publishedAt: posts.publishedAt,
      feedId: posts.feedId,
      feedName: feeds.name,
    })
    .from(posts)
    .innerJoin(feeds, eq(posts.feedId, feeds.id))
    .innerJoin(feed_follow, eq(feed_follow.feedId, feeds.id))
    .where(eq(feed_follow.userId, userId))
    .orderBy(desc(posts.publishedAt))
    .limit(limit);
}