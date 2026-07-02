import {createUser,getUserByName}from "./lib/db/queries/users.js"
import {setUser} from "./config.js"

export async function handlerLogin(cmdName: string, ...args: string[]){
 if (!args ||args.length==0)
{ throw new Error("the login handler expect one argument, the username")
}
const user=await getUserByName(args[0])
if(!user){
throw new Error("user doesnt exist")
}
setUser(args[0])
console.log("user logged in !")

}
