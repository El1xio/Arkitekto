$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$distDir = Join-Path $root 'dist'
$launcherDir = Join-Path $root 'launcher'
$zipPath = Join-Path $launcherDir 'dist.zip'
$csPath = Join-Path $launcherDir 'Program.cs'
$exePath = Join-Path $root 'Arkitekto.exe'
$cscPath = 'C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe'

if (-not (Test-Path $cscPath)) {
    throw "Compilateur C# introuvable : $cscPath"
}

Write-Host '1/3 Construction du bundle Vite (npm run build)...'
Push-Location $root
try {
    npm run build
    if ($LASTEXITCODE -ne 0) {
        throw "Échec de npm run build (code $LASTEXITCODE)"
    }
} finally {
    Pop-Location
}

Write-Host '2/3 Compression de dist/ dans dist.zip...'
if (Test-Path $zipPath) {
    Remove-Item $zipPath -Force
}
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($distDir, $zipPath, [System.IO.Compression.CompressionLevel]::Optimal, $false)

Write-Host '3/3 Compilation de Arkitekto.exe...'
& $cscPath `
    /nologo `
    /optimize+ `
    /target:winexe `
    "/out:$exePath" `
    "/resource:$zipPath,dist.zip" `
    /r:System.IO.Compression.dll `
    /r:System.IO.Compression.FileSystem.dll `
    /r:System.Windows.Forms.dll `
    /r:System.Drawing.dll `
    $csPath

if ($LASTEXITCODE -ne 0) {
    throw "Échec de csc.exe (code $LASTEXITCODE)"
}

if (Test-Path $zipPath) {
    Remove-Item $zipPath -Force
}

$info = Get-Item $exePath
$sizeMb = [math]::Round($info.Length / 1MB, 2)
Write-Host "SUCCES : $exePath ($sizeMb Mo)"
