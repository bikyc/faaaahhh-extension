# Instructions for downloading 'faaaahhh' sound
$soundUrl = "https://www.voicy.network/sounds/F_Yv_R5U90-O-K_F-Q-P-G-A" # Sample Voicy search results page
$targetPath = "C:\Users\Lenovo\.gemini\antigravity\scratch\faaaahhh-extension\assets\faaaahhh.wav"

Write-Host "Action Required: The extension needs a 'faaaahhh.wav' file to work."
Write-Host "Please download a .wav file and save it to: $targetPath"
Write-Host "Sound Ideas: $soundUrl"

if (-not (Test-Path "assets")) {
    New-Item -ItemType Directory -Path "assets" -ErrorAction SilentlyContinue
}
