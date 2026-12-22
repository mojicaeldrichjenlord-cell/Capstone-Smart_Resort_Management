"use strict";
// npm start: on Windows, always use the protected offline QA launcher.
// On the existing Render host, preserve the original server entry point.
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const DATA_DIR = "C:\\ArvicResort-QA\\mysql-data-20261222";
function startupMode(platform, env) {
  if (platform === "win32") return "qa";
  if (env.RENDER === "true" && env.NODE_ENV === "production") return "production";
  throw Error("On this host use the explicit deployment command npm run start:production, or the isolated QA launcher.");
}
function qaEnvironment(env, password) {
  if (typeof password !== "string" || !password) throw Error("Local QA credentials are missing. Run npm run setup:local first.");
  return {
    ...env,
    QA_DB_HOST: "127.0.0.1", QA_DB_PORT: "3308",
    QA_DB_NAME: "arvic_qa_20261222", QA_DB_USER: "root",
    QA_DB_PASSWORD: password, QA_DB_TLS_CA: path.win32.join(DATA_DIR, "ca.pem"),
  };
}
function readSavedPassword() {
  // Windows DPAPI: encrypted under the current Windows user on this computer.
  // Capture stdout only in memory. Never log the password, including on errors.
  const command = [
    "$ErrorActionPreference='Stop'",
    "[Console]::OutputEncoding=[System.Text.UTF8Encoding]::new($false)",
    "$file=Join-Path $env:LOCALAPPDATA 'ArvicResortQA\\local-qa-password.xml'",
    "$secure=Import-Clixml -LiteralPath $file",
    "if ($secure -isnot [System.Security.SecureString]) { throw 'Invalid stored credential' }",
    "$password=([System.Net.NetworkCredential]::new('', $secure)).Password",
    "ConvertTo-Json -InputObject $password -Compress"
  ].join("; ");
  const exe = path.win32.join(process.env.SystemRoot || "C:\\Windows", "System32", "WindowsPowerShell", "v1.0", "powershell.exe");
  const result = spawnSync(exe, ["-NoLogo","-NoProfile","-NonInteractive","-Command",command], {
    encoding:"utf8", windowsHide:true, timeout:15000, maxBuffer:32768
  });
  if (result.error || result.status !== 0) throw Error("Cannot read the local QA credential. Run npm run setup:local from your normal Windows account.");
  try {
    const password=JSON.parse(result.stdout);
    if(typeof password!=="string"||!password)throw Error();
    return password;
  } catch (_) { throw Error("Invalid local QA credential. Run npm run setup:local again."); }
}
async function main() {
  const mode=startupMode(process.platform,process.env);
  if (mode === "production") {
    require("../server");
    return;
  }
  const {start}=require("./startIsolatedBrowserQa");
  await start({serveFrontend:false,expectedDataDir:DATA_DIR,sourceEnv:qaEnvironment(process.env,readSavedPassword())});
}
if (require.main === module) main().catch(error=>{
  console.error("START BLOCKED:", error.code || error.message);
  console.error("Local QA does not fall back to the live database. Check service ArvicResortQA and run npm run setup:local if needed.");
  process.exit(1);
});
module.exports={startupMode,qaEnvironment,DATA_DIR};
