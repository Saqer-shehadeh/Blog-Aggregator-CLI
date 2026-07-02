import {createUser,getUserByName}from "./lib/db/queries/users.js"
import {setUser} from "./config.js"
export async function handleRegister(cmdName: string, ...args: string[]){
 if (args.length==0)
{ throw new Error("the register handler expect one argument, the username")
}
try {
const user=await getUserByName(args[0])
if(user){
throw new Error("user with this name already exist")
}
await createUser(args[0])
console.log("user created !")
setUser(args[0])
}catch(err:unknown){
 console.error("error creating user")
process.exit(1)
}

}
