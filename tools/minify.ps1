# SafeStats - gerador dos arquivos minificados
#
# Uso:
#   powershell -ExecutionPolicy Bypass -File tools/minify.ps1
#
# O site publicado usa app.min.js e styles.min.css. Sempre que editar
# app.js ou styles.css rode este script (e depois tools/bump_version.py).
#
# O esbuild e baixado automaticamente na primeira execucao e fica em cache
# em %LOCALAPPDATA%\Temp\esbuild-ss (nao entra no repositorio).

param(
  [string]$EsbuildPath = "",
  [switch]$Bump
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$cache = Join-Path $env:LOCALAPPDATA "Temp\esbuild-ss"
$esbuildVersion = "0.28.2"

function Get-Esbuild {
  param([string]$Explicit)

  if ($Explicit) {
    if (-not (Test-Path $Explicit)) { throw "esbuild nao encontrado em $Explicit" }
    return (Resolve-Path $Explicit).Path
  }

  $local = Join-Path $cache "package\esbuild.exe"
  if (Test-Path $local) { return $local }

  Write-Host "Baixando esbuild $esbuildVersion..."
  New-Item -ItemType Directory -Force -Path $cache | Out-Null
  $tgz = Join-Path $cache "esbuild.tgz"
  $url = "https://registry.npmjs.org/@esbuild/win32-x64/-/win32-x64-$esbuildVersion.tgz"
  Invoke-WebRequest -Uri $url -OutFile $tgz -UseBasicParsing
  tar -xzf $tgz -C $cache
  if (-not (Test-Path $local)) { throw "Falha ao extrair o esbuild" }
  return $local
}

$exe = Get-Esbuild -Explicit $EsbuildPath

$targets = @(
  @{ Src = "app.js"; Out = "app.min.js" },
  @{ Src = "styles.css"; Out = "styles.min.css" }
)

foreach ($t in $targets) {
  $srcPath = Join-Path $root $t.Src
  $outPath = Join-Path $root $t.Out
  if (-not (Test-Path $srcPath)) { throw "Arquivo nao encontrado: $($t.Src)" }
  $esbArgs = @($srcPath, "--minify", "--charset=utf8", "--outfile=$outPath")
  if ($t.Out -like "*.js") { $esbArgs += "--target=es2020" }
  & $exe @esbArgs
  if ($LASTEXITCODE -ne 0) { throw "esbuild falhou em $($t.Src)" }
  $inKb = [math]::Round((Get-Item $srcPath).Length / 1KB, 1)
  $outKb = [math]::Round((Get-Item $outPath).Length / 1KB, 1)
  Write-Host ("{0,-16} {1,8} KB -> {2,8} KB" -f $t.Src, $inKb, $outKb)
}

if ($Bump) {
  $py = Get-Command python -ErrorAction SilentlyContinue
  if ($py) {
    python (Join-Path $PSScriptRoot "bump_version.py")
  } else {
    Write-Host "Python nao encontrado: ajuste a versao manualmente (index.html + sw.js)."
  }
}

Write-Host "OK"
