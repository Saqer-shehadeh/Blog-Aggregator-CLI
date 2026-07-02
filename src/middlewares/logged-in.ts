
import type { CommandHandler, UserCommandHandler } from "../types.js";
import { readConfig } from "../config.js";
import { getUserByName } from "../lib/db/queries/users.js";

export function middlewareLoggedIn(handler: UserCommandHandler): CommandHandler {
  return async (cmdName: string, ...args: string[]) => {
    const config = readConfig();

    const user = await getUserByName(config.currentUserName);

    if (!user) {
      throw new Error("user not found");
    }

    await handler(cmdName, user, ...args);
  };
}