"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioPlayer = void 0;
const cp = require("child_process");
const path = require("path");
const vscode = require("vscode");
class AudioPlayer {
    static play(soundFileName) {
        const config = vscode.workspace.getConfiguration('faaaahhh');
        const enabled = config.get('enabled', true);
        const throttle = config.get('throttle', 1000);
        if (!enabled) {
            return;
        }
        const now = Date.now();
        if (now - this.lastPlayTime < throttle) {
            return;
        }
        this.lastPlayTime = now;
        const soundPath = path.resolve(path.join(__dirname, '..', 'assets', soundFileName));
        // Use a simpler PowerShell call structure that is less likely to break in nested shells
        // We use -Command with a single-quoted string for the path which is very robust in PS
        const command = `powershell.exe -ExecutionPolicy Bypass -NoProfile -Command "Add-Type -AssemblyName PresentationCore; $player = New-Object System.Windows.Media.MediaPlayer; $player.Open('${soundPath}'); $player.Play(); Start-Sleep -s 5"`;
        cp.exec(command, (error, stdout, stderr) => {
            if (error) {
                console.error(`[Faaaahhh] Audio playback error: ${error.message}`);
            }
            if (stderr) {
                console.error(`[Faaaahhh] Audio playback stderr: ${stderr}`);
            }
        });
    }
}
exports.AudioPlayer = AudioPlayer;
AudioPlayer.lastPlayTime = 0;
//# sourceMappingURL=audio.js.map