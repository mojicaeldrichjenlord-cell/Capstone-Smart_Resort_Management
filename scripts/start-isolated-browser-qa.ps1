$ErrorActionPreference = "Stop"
$Repo = Split-Path -Parent $PSScriptRoot
$Runner = Join-Path $Repo "backend\scripts\startIsolatedBrowserQa.js"
$Name = "arvic_qa_20261222"
$Confirm = Read-Host "Type $Name to confirm local-only browser QA (ports 3308, 5000, 5500)"
if ($Confirm -cne $Name) { throw "Database confirmation did not match." }
$CA = "C:\ArvicResort-QA\mysql-data-20261222\ca.pem"
if (!(Test-Path $CA -PathType Leaf)) { throw "Local QA CA file is missing." }
$Secure = Read-Host "Local MySQL root password (port 3308)" -AsSecureString
$Keys = @("QA_DB_HOST","QA_DB_NAME","QA_DB_PORT","QA_DB_USER","QA_DB_PASSWORD","QA_DB_TLS_CA")
$Old = @{}
foreach ($Key in $Keys) { $Old[$Key] = [Environment]::GetEnvironmentVariable($Key,"Process") }
try {
    $env:QA_DB_HOST = "127.0.0.1"
    $env:QA_DB_NAME = $Name
    $env:QA_DB_PORT = "3308"
    $env:QA_DB_USER = "root"
    $env:QA_DB_PASSWORD = ([System.Net.NetworkCredential]::new("",$Secure)).Password
    $env:QA_DB_TLS_CA = $CA
    & node $Runner
} finally {
    foreach ($Key in $Keys) { [Environment]::SetEnvironmentVariable($Key,$Old[$Key],"Process") }
    if ($Secure) { $Secure.Dispose() }
}
