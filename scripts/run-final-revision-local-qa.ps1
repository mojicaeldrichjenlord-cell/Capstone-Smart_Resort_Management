param([ValidateSet("Check","Apply","Verify")][string]$Mode = "Check")
$ErrorActionPreference = "Stop"
$Repo = Split-Path -Parent $PSScriptRoot
$Runner = Join-Path $Repo "backend\scripts\finalRevisionLocalQa.js"
if (!(Test-Path (Join-Path $Repo "backend\node_modules\mysql2\package.json"))) {
    throw "Install repository backend dependencies first (cd backend; npm ci)."
}
$Name = Read-Host "Isolated LOCAL database name [arvic_restore_test_20261020]"
if ([string]::IsNullOrWhiteSpace($Name)) { $Name = "arvic_restore_test_20261020" }
if ($Name -notmatch '^arvic_(restore_test|qa|test)(_[a-z0-9]+)+$') {
    throw "Only explicitly named isolated Arvic QA databases are permitted."
}
$User = Read-Host "Local MySQL username [root]"
if ([string]::IsNullOrWhiteSpace($User)) { $User = "root" }
$Port = Read-Host "Local MySQL port [3306]"
if ([string]::IsNullOrWhiteSpace($Port)) { $Port = "3306" }
if ($Port -notmatch '^\d+$' -or [int]$Port -lt 1 -or [int]$Port -gt 65535) { throw "Invalid local port." }
$Confirm = ""
if ($Mode -ne "Check") {
    Write-Host "This mode runs only on the isolated local schema. Apply performs additive DDL; Verify does not migrate. Both run reversible SQL fixtures. Stop the local app/worker and back up the isolated database first."
    $Confirm = Read-Host "After backup, type the exact isolated database name to confirm"
    if ($Confirm -cne $Name) { throw "Confirmation did not match; no changes made." }
}
$Secure = Read-Host "Local MySQL password (blank if none)" -AsSecureString
$Keys = @("QA_DB_HOST","QA_DB_NAME","QA_DB_PORT","QA_DB_USER","QA_DB_PASSWORD","QA_DB_CONFIRM")
$Old = @{}
foreach ($Key in $Keys) { $Old[$Key] = [Environment]::GetEnvironmentVariable($Key,"Process") }
try {
    $env:QA_DB_HOST = "127.0.0.1"
    $env:QA_DB_NAME = $Name
    $env:QA_DB_PORT = $Port
    $env:QA_DB_USER = $User
    $env:QA_DB_PASSWORD = ([System.Net.NetworkCredential]::new("",$Secure)).Password
    $env:QA_DB_CONFIRM = $Confirm
    & node $Runner ("--" + $Mode.ToLowerInvariant())
    if ($LASTEXITCODE -ne 0) { Write-Host "QA incomplete/blocked. Share the result lines, not credentials." -ForegroundColor Yellow }
} finally {
    foreach ($Key in $Keys) { [Environment]::SetEnvironmentVariable($Key,$Old[$Key],"Process") }
    if ($Secure) { $Secure.Dispose() }
}
