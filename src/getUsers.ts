import {getUsers}from "./lib/db/queries/users.js"

import {readConfig}from "./config.js"
export async function handleGetUsers(){
 try{
 const result=await getUsers();
 if(result.length===0){
 console.log("no users to list ")
return;
}
 const config= readConfig();
 const currentUser=config.currentUserName;
 for(const v of result){
if(v.name===currentUser){
console.log(`* ${v.name} (current)`)
}else
console.log(`* ${v.name}`)
}

}catch(err:unknown){
console.log("erro while listing the users")
process.exit(1);
}

} 
