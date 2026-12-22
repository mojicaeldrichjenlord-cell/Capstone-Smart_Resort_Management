param([switch]$InstallService)
$ErrorActionPreference = "Stop"
if ($env:OS -ne "Windows_NT") { throw "This setup is for the existing Windows QA instance only." }
$Repo = Split-Path -Parent $PSScriptRoot
$Base = "C:\Program Files\MySQL\MySQL Server 8.4"
$Data = "C:\ArvicResort-QA\mysql-data-20261222"
$Server = Join-Path $Base "bin\mysqld.exe"
$CA = Join-Path $Data "ca.pem"
$Name = "arvic_qa_20261222"
$ServiceName = "ArvicResortQA"
$ConfigDir = Join-Path $env:ProgramData "ArvicResortQA"
$Config = Join-Path $ConfigDir "mysql-qa.ini"
$Runner = Join-Path $Repo "backend\scripts\startIsolatedBrowserQa.js"
$ini = @"
[mysqld]
basedir="C:/Program Files/MySQL/MySQL Server 8.4"
datadir="C:/ArvicResort-QA/mysql-data-20261222"
port=3308
bind-address=127.0.0.1
mysqlx=OFF
event-scheduler=DISABLED
persisted-globals-load=OFF
log-error="C:/ArvicResort-QA/mysql-data-20261222/arvic-qa-service.err"
"@

# Never initialize, restore, reset passwords, alter schemas, or touch the default service.
foreach ($Required in @($Server, $CA, (Join-Path $Data "auto.cnf"), (Join-Path $Data $Name))) {
    if (!(Test-Path -LiteralPath $Required)) { throw "Existing isolated QA installation is incomplete: $Required. Stop; do not initialize a new database." }
}
if ((Get-Item -LiteralPath $Data).Attributes -band [IO.FileAttributes]::ReparsePoint) { throw "Refused a redirected QA data directory." }

if ($InstallService) {
    try {
    $Principal = [Security.Principal.WindowsPrincipal]::new([Security.Principal.WindowsIdentity]::GetCurrent())
    if (!$Principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) { throw "Administrator permission is needed for the one-time QA service registration." }
    $Existing = Get-CimInstance Win32_Service -Filter "Name='$ServiceName'"
    if ($Existing) {
        if ($Existing.PathName -notlike "*$Server*" -or $Existing.PathName -notlike "*$Config*" -or $Existing.StartName -notmatch 'LocalService$') {
            throw "An unexpected service already uses $ServiceName. No changes made to that service."
        }
        if (!(Test-Path -LiteralPath $Config -PathType Leaf) -or (Get-Content -LiteralPath $Config -Raw).Trim() -cne $ini.Trim()) {
            throw "The existing QA service configuration differs. Stop for manual review."
        }
    } else {
        $Listening = Get-NetTCPConnection -LocalPort 3308 -State Listen -ErrorAction SilentlyContinue
        $Manual = Get-CimInstance Win32_Process -Filter "Name='mysqld.exe'" | Where-Object { $_.CommandLine -like "*$Data*" }
        if ($Listening -or $Manual) { throw "Port 3308 or the QA data directory is already in use. Stop ONLY the manual QA MySQL terminal with Ctrl+C and retry." }
        New-Item -Path $ConfigDir -ItemType Directory -Force | Out-Null
        if ((Get-Item -LiteralPath $ConfigDir).Attributes -band [IO.FileAttributes]::ReparsePoint) { throw "Refused a redirected service configuration directory." }
        if (Test-Path -LiteralPath $Config) {
            if ((Get-Content -LiteralPath $Config -Raw).Trim() -cne $ini.Trim()) { throw "Existing QA service configuration differs. No overwrite." }
        } else {
            Set-Content -LiteralPath $Config -Value $ini -Encoding ASCII
        }
        # LocalService rather than LocalSystem. Grant access to only the dedicated QA data.
        & icacls.exe $Data /grant '*S-1-5-19:(OI)(CI)M' /T /Q | Out-Null
        if ($LASTEXITCODE -ne 0) { throw "Could not grant the dedicated QA service access. No service registered." }
        & $Server --install $ServiceName "--defaults-file=$Config" --local-service
        if ($LASTEXITCODE -ne 0) { throw "QA service registration failed." }
        $Existing = Get-CimInstance Win32_Service -Filter "Name='$ServiceName'"
        if (!$Existing -or $Existing.PathName -notlike "*$Config*" -or $Existing.StartName -notmatch 'LocalService$') {
            throw "QA service registration could not be verified. Stop for review."
        }
    }
    Set-Service -Name $ServiceName -StartupType Automatic
    if ((Get-Service -Name $ServiceName).Status -ne "Running") { Start-Service -Name $ServiceName }
    (Get-Service -Name $ServiceName).WaitForStatus("Running", [TimeSpan]::FromSeconds(30))
    Write-Host "Dedicated MySQL QA service is running (automatic startup)." -ForegroundColor Green
    exit 0
    } catch {
        Write-Host ("QA SERVICE SETUP BLOCKED: " + $_.Exception.Message) -ForegroundColor Red
        Read-Host "Press Enter to close this setup window" | Out-Null
        exit 1
    }
}

Write-Host "One-time setup: $Name on 127.0.0.1:3308. Do not use your Aiven password."
$Confirm = Read-Host "Type $Name to confirm the existing local QA database"
if ($Confirm -cne $Name) { throw "Local database confirmation did not match." }
# Only the service installation is elevated; DPAPI stays in the normal user's profile.
$Arguments = '-NoProfile -ExecutionPolicy Bypass -File "' + $PSCommandPath + '" -InstallService'
$Child = Start-Process -FilePath "$PSHOME\powershell.exe" -ArgumentList $Arguments -Verb RunAs -Wait -PassThru
if ($Child.ExitCode -ne 0) { throw "QA service setup stopped. Read the service error before retrying." }
$Secure = Read-Host "Enter LOCAL MySQL root password (port 3308) once" -AsSecureString
$Keys = @("QA_DB_HOST","QA_DB_PORT","QA_DB_NAME","QA_DB_USER","QA_DB_PASSWORD","QA_DB_TLS_CA","QA_DB_EXPECTED_DATA_DIR")
$Old = @{}
foreach ($Key in $Keys) { $Old[$Key] = [Environment]::GetEnvironmentVariable($Key,"Process") }
try {
    $env:QA_DB_HOST = "127.0.0.1"
    $env:QA_DB_PORT = "3308"
    $env:QA_DB_NAME = $Name
    $env:QA_DB_USER = "root"
    $env:QA_DB_PASSWORD = ([System.Net.NetworkCredential]::new("",$Secure)).Password
    $env:QA_DB_TLS_CA = $CA
    $env:QA_DB_EXPECTED_DATA_DIR = $Data
    # TLS-authenticated read-only check before saving anything. Never run migrations here.
    & node $Runner --check-only
    if ($LASTEXITCODE -ne 0) { throw "Local QA database verification failed. Credential was not saved." }
    $CredentialDir = Join-Path $env:LOCALAPPDATA "ArvicResortQA"
    New-Item -Path $CredentialDir -ItemType Directory -Force | Out-Null
    $Secure | Export-Clixml -LiteralPath (Join-Path $CredentialDir "local-qa-password.xml") -Force
} finally {
    foreach ($Key in $Keys) { [Environment]::SetEnvironmentVariable($Key,$Old[$Key],"Process") }
    $Secure.Dispose()
}
# Keep manual/custom VS Code preferences; create defaults only if there is no settings file.
$SettingsDir = Join-Path $Repo ".vscode"
$Settings = Join-Path $SettingsDir "settings.json"
if (!(Test-Path -LiteralPath $Settings)) {
    New-Item -Path $SettingsDir -ItemType Directory -Force | Out-Null
    @{
        "liveServer.settings.host" = "127.0.0.1"
        "liveServer.settings.port" = 5500
        "liveServer.settings.root" = "/frontend"
    } | ConvertTo-Json | Set-Content -LiteralPath $Settings -Encoding UTF8
} else {
    Write-Host "Existing VS Code settings retained. Ensure Live Server uses host 127.0.0.1, port 5500, and root /frontend."
}
Write-Host "LOCAL QA READY. From backend run npm start; then click Go Live in VS Code." -ForegroundColor Green
