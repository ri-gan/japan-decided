# Download the router model from GitHub Releases, join the two parts, check it, and load it into Ollama.
# Run from the repository folder:
#   powershell -ExecutionPolicy Bypass -File scripts/get_model.ps1
$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"   # the progress bar makes Invoke-WebRequest very slow

$Repo = "ri-gan/japan-decided"
$Tag = "v1.0"
$Name = "japan_decided_q4_k_m.gguf"
$Sha256 = "31caf6dd7d507a8372a9ec1f768b3a43ceda056c805c99c4c3cce0a5eff3eac4"
$Parts = @("$Name.part1", "$Name.part2")

$Root = Split-Path -Parent $PSScriptRoot
$Models = Join-Path $Root "models"
New-Item -ItemType Directory -Force -Path $Models | Out-Null
$Out = Join-Path $Models $Name

if (-not (Get-Command ollama -ErrorAction SilentlyContinue)) {
  Write-Error "Ollama is not installed. Install it from https://ollama.com/download and run this again."
}

if ((Test-Path $Out) -and ((Get-FileHash $Out -Algorithm SHA256).Hash.ToLower() -eq $Sha256)) {
  Write-Host "Model already downloaded: $Out"
} else {
  foreach ($p in $Parts) {
    $dest = Join-Path $Models $p
    if (Test-Path $dest) { continue }
    Write-Host "Downloading $p (about 1.2 GB)..."
    if (Get-Command gh -ErrorAction SilentlyContinue) {
      # Works while the repository is private, if you are signed in with gh.
      gh release download $Tag --repo $Repo --pattern $p --dir $Models
    } else {
      Invoke-WebRequest -Uri "https://github.com/$Repo/releases/download/$Tag/$p" -OutFile $dest
    }
  }

  Write-Host "Joining the parts..."
  $w = [System.IO.File]::Create($Out)
  try {
    foreach ($p in $Parts) {
      $r = [System.IO.File]::OpenRead((Join-Path $Models $p))
      try { $r.CopyTo($w) } finally { $r.Close() }
    }
  } finally { $w.Close() }

  $got = (Get-FileHash $Out -Algorithm SHA256).Hash.ToLower()
  if ($got -ne $Sha256) {
    Remove-Item $Out
    Write-Error "The joined file does not match. Delete models\$Name.part1 and part2, then run this again."
  }
  foreach ($p in $Parts) { Remove-Item (Join-Path $Models $p) }
}

Write-Host "Loading into Ollama as japan-decided..."
ollama create japan-decided -f (Join-Path $Root "ollama/Modelfile")
Write-Host "Done. Next: see RUN.md, step 2."
