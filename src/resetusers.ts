import { resetUsers } from "./lib/db/queries/users.js"
export async function handleResetUsers(){
try{
await resetUsers()
console.log("users deletedd sucessfully")
}catch(err:unknown){
console.log("error while reseetting users")
process.exit(1)
}

}
