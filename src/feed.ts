import type { RSSFeed } from "./types.ts";
import { XMLParser } from "fast-xml-parser";
import {readConfig}from "./config.js"

export async function fetchFeed(url: string): Promise<RSSFeed> {
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "User-Agent": "gator",
      },
    });

    const textFeed = await response.text();

    const parser = new XMLParser({
      processEntities: false,
    });

    const parsedFeed = parser.parse(textFeed);

    const channel = parsedFeed.rss?.channel;

    if (!channel) {
      throw new Error("missing channel in feed");
    }

    if (
      typeof channel.title !== "string" ||
      typeof channel.link !== "string" ||
      typeof channel.description !== "string"
    ) {
      throw new Error("missing required channel fields");
    }

    let rawItems = [];

    if (channel.item) {
      if (Array.isArray(channel.item)) {
        rawItems = channel.item;
      } else {
        rawItems = [channel.item];
      }
    }

    const items = [];

    for (const item of rawItems) {
      if (
        typeof item.title !== "string" ||
        typeof item.link !== "string" ||
        typeof item.description !== "string" ||
        typeof item.pubDate !== "string"
      ) {
        continue;
      }

      items.push({
        title: item.title,
        link: item.link,
        description: item.description,
        pubDate: item.pubDate,
      });
    }

    return {
  channel: {
    title: channel.title,
    link: channel.link,
    description: channel.description,
    item: items,
  },
};
  } catch (err: unknown) {
    throw new Error("error while fetching feed");
  }
}

