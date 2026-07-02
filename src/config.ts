import fs from "fs"
import os from "os"
import path from "path"
export type Config={
dbUrl:string,
currentUserName:string
}
export function setUser(user:string){
 const config= readConfig();
 config.currentUserName=user;
 writeConfig(config);

}
export function readConfig():Config{
	const path=getConfigFilePath()
	const config=validateConfig(JSON.parse(fs.readFileSync(path,"utf-8")))
	return config;
} 
 
function writeConfig(config: Config): void {
  const configPath = getConfigFilePath();

  const rawConfig: Record<string, string> = {
    db_url: config.dbUrl,
  };

  if (config.currentUserName) {
    rawConfig.current_user_name = config.currentUserName;
  }

  fs.writeFileSync(configPath, JSON.stringify(rawConfig, null, 2));
}

function validateConfig(rawConfig: any): Config {
  if (!rawConfig.db_url) {
    throw new Error("Invalid config: missing db_url");
  }

  const config: Config = {
    dbUrl: rawConfig.db_url,
  };

  if (rawConfig.current_user_name) {
    config.currentUserName = rawConfig.current_user_name;
  }

  return config;
}


function getConfigFilePath():string{
	const configPath=path.join(os.homedir(),".gatorconfig.json")
	return configPath;
}
