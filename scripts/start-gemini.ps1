# In a separate terminal, start the frontend with npm run dev -- --mode gemini.
# Run this script from a clean terminal with pwsh -NoProfile -File scripts/start-gemini.ps1.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
if (!(Test-Path -LiteralPath (Join-Path $root 'api/reader/server.mjs') -PathType Leaf)) {
    throw 'The reader handler is missing. Integrate the reviewed B2 branch first.'
}
if (Test-Path Env:GEMINI_API_KEY) {
    throw 'Use a clean terminal without a preconfigured GEMINI_API_KEY.'
}

$start = [System.Diagnostics.ProcessStartInfo]::new()
$start.FileName = (Get-Command node.exe -CommandType Application | Select-Object -First 1).Source
$start.WorkingDirectory = $root
$start.UseShellExecute = $false
$start.Arguments = 'api/reader/server.mjs'
$start.EnvironmentVariables['PAPERSHIELD_READER_PROVIDER'] = 'gemini'
$secret = Read-Host -Prompt 'Gemini API key for this reader session only' -AsSecureString
try {
    if (!$secret -or !$secret.Length) { throw 'No key entered. Reader was not started.' }
    $start.EnvironmentVariables['GEMINI_API_KEY'] = [System.Net.NetworkCredential]::new('', $secret).Password
    $reader = [System.Diagnostics.Process]::Start($start)
} finally {
    $start.EnvironmentVariables.Remove('GEMINI_API_KEY')
    if ($secret) { $secret.Dispose() }
}

try {
    $reader.WaitForExit()
    if ($reader.ExitCode -ne 0) { throw 'Reader stopped. Check port 8787 and the server configuration.' }
} finally {
    if (!$reader.HasExited) { $reader.Kill() }
    $reader.Dispose()
}
