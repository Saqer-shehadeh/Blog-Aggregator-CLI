import { fetchFeed } from "./feed.js";
import { getNextFeedToFetch, markFeedFetched } from "./lib/db/queries/feeds.js";
import { createPost } from "./lib/db/queries/posts.js";
export async function handleAgg(cmdName: string, ...args: string[]) {
  const time_between_req = args[0];

  if (!time_between_req) {
    throw new Error("time between requests required");
  }

  const time = parseDuration(time_between_req);

  console.log(`Collecting feeds every ${time_between_req}`);

  scrapeFeeds().catch(handleError);

  const interval = setInterval(() => {
    scrapeFeeds().catch(handleError);
  }, time);

  await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
      console.log("Shutting down feed aggregator...");
      clearInterval(interval);
      resolve();
    });
  });
}

async function scrapeFeeds() {
  const nextFeed = await getNextFeedToFetch();

  if (!nextFeed) {
    console.log("no feeds found");
    return;
  }

  const rssFeed = await fetchFeed(nextFeed.url);

  for (const item of rssFeed.channel.item) {
    const publishedAt = item.pubDate ? new Date(item.pubDate) : null;

    if (publishedAt && isNaN(publishedAt.getTime())) {
      console.log(`Skipping post with invalid date: ${item.title}`);
      continue;
    }

    try {
      await createPost({
        title: item.title,
        url: item.link,
        description: item.description,
        publishedAt,
        feedId: nextFeed.id,
      });

      console.log(`Saved post: ${item.title}`);
    } catch (err) {
      console.log(`Post already exists or failed to save: ${item.title}`);
    }
  }

  await markFeedFetched(nextFeed.id);
}
export function parseDuration(durationStr: string): number {
  const regex = /^(\d+)(ms|s|m|h)$/;
  const match = durationStr.match(regex);

  if (!match) {
    throw new Error("invalid duration");
  }

  const value = Number(match[1]);
  const unit = match[2];

  switch (unit) {
    case "ms":
      return value;
    case "s":
      return value * 1000;
    case "m":
      return value * 60 * 1000;
    case "h":
      return value * 60 * 60 * 1000;
    default:
      throw new Error("invalid duration unit");
  }
}
function handleError(err: unknown) {
  console.error("Error scraping feeds:", err);
}
