import {type Config,setUser,readConfig}from "./config.js"
import {type CommandsRegistry}from "./types.js"
import { handleFeeds } from "./getFeeds.js";
import {registerCommand,runCommand}from "./commands.js"
import {handleAddFeed}from "./addfeed.js"
import {handleFollow}from "./follow.js"
import {handleResetUsers}from "./resetusers.js"
import {handleGetUsers}from "./getUsers.js"
import {handleAgg}from "./agg.js"
import {handleRegister}from "./register.js"
import {handlerLogin}from "./login.js"
import {handleFollowing}from "./following.js"
import { handleBrowse } from "./browse.js";
import {middlewareLoggedIn} from "./middlewares/logged-in.js"
import {handleUnfollow}from "./unfollow.js"
async function main() {
  const commandsRegistry:CommandsRegistry={};
  registerCommand(commandsRegistry,"agg",handleAgg)
  registerCommand(commandsRegistry,"follow",middlewareLoggedIn(handleFollow))
  registerCommand(commandsRegistry, "feeds", handleFeeds);
  registerCommand(commandsRegistry,"addfeed",middlewareLoggedIn(handleAddFeed))
  registerCommand(commandsRegistry,"browse",middlewareLoggedIn(handleBrowse));
  registerCommand(commandsRegistry,"login",handlerLogin);
  registerCommand(commandsRegistry,"users",handleGetUsers);
  registerCommand(commandsRegistry,"register",handleRegister);
  registerCommand(commandsRegistry,"reset",handleResetUsers)
  registerCommand(commandsRegistry,"following",middlewareLoggedIn(handleFollowing))
  registerCommand(commandsRegistry,"unfollow",middlewareLoggedIn(handleUnfollow))
  let argv=process.argv.slice(2)
  if(argv.length==0){
throw new Error("No command provided");
}
  let cmdName=argv[0]
  let args=argv.slice(1)
try{
await runCommand(commandsRegistry,cmdName,...args)

}catch(err:unknown){
console.log(err)
process.exit(1);

}
process.exit(0)	
}

main();
