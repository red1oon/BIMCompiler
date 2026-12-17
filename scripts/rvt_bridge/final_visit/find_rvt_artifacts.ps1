# ⚠ DO NOT REMOVE — final Revit visit, artifact census (bim-compiler prompts/RVT_LANE.md §RVT-FINAL-TEST). READ-ONLY: lists Revit files, copies NOTHING, uploads NOTHING, pushes NOTHING.
# usage (PowerShell):  powershell -ExecutionPolicy Bypass -File find_rvt_artifacts.ps1 -Out D:\...\results\artifacts_list.tsv
param([string]$Out = ".\artifacts_list.tsv")
$roots = @("C:\Program Files\Autodesk", "C:\ProgramData\Autodesk", "$env:USERPROFILE", "C:\Users\Public", "C:\RvtTest", "D:\", "E:\") | Where-Object { Test-Path $_ }
$ext = "*.rvt","*.rfa","*.rte","*.rft","*.rvt.*","*.adsk","*.dwfx"
$rows = New-Object System.Collections.Generic.List[string]
$rows.Add("path`tbytes`tmtime_utc`tsha256_first_8mb`tole_signature`tkind")
foreach ($r in $roots) {
  Get-ChildItem -Path $r -Recurse -Force -File -Include $ext -ErrorAction SilentlyContinue |
    Where-Object { $_.FullName -notmatch '\\Windows\\|\\AppData\\Local\\Temp\\|\\\$Recycle' -and $_.Length -gt 0 } | ForEach-Object {
      $f = $_.FullName
      try { $fs = [IO.File]::OpenRead($f); $buf = New-Object byte[] ([Math]::Min(8MB, $fs.Length)); [void]$fs.Read($buf, 0, $buf.Length); $fs.Close()
            $sha = [BitConverter]::ToString([Security.Cryptography.SHA256]::Create().ComputeHash($buf)).Replace("-","").ToLower()
            $ole = ([BitConverter]::ToString($buf[0..7]).Replace("-","") -eq "D0CF11E0A1B11AE1") } catch { $sha = "unreadable"; $ole = $false }
      $kind = if ($f -like "*\Autodesk\Revit*\Samples\*") { "autodesk_sample" } elseif ($f -like "*\Libraries\*") { "autodesk_library" } elseif ($_.Name -match '\.\d{4}\.rvt$') { "revit_backup" } else { "other" }
      $rows.Add("$f`t$($_.Length)`t$($_.LastWriteTimeUtc.ToString('s'))`t$sha`t$ole`t$kind")
    }
}
# Revit journals and collaboration caches (names + sizes only)
Get-ChildItem "$env:LOCALAPPDATA\Autodesk\Revit" -Recurse -Force -File -ErrorAction SilentlyContinue | Where-Object { $_.Name -match '^journal\.\d+\.txt$' -or $_.FullName -match 'CollaborationCache' } |
  ForEach-Object { $rows.Add("$($_.FullName)`t$($_.Length)`t$($_.LastWriteTimeUtc.ToString('s'))`t-`t-`tjournal_or_cache") }
$rows | Set-Content -Path $Out -Encoding UTF8
"{0} rows -> {1}" -f ($rows.Count - 1), $Out
