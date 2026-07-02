import type { User } from "./lib/db/schema.js";
export type CommandsRegistry=Record<string,CommandHandler>;
export type CommandHandler=(cmdName:string,...args:string[])=>Promise<void>;

export type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};
export type UserCommandHandler = (
  cmdName: string,
  user: User,
  ...args: string[]
) => Promise<void>;
export type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};
