import * as vscode from 'vscode';
import { AudioPlayer } from './audio';

export function activate(context: vscode.ExtensionContext) {
    console.log('Faaaahhh extension is now active!');
    vscode.window.showInformationMessage('Faaaahhh Sound Extension is active!');

    // 0. Manual Test Command
    const playCommand = vscode.commands.registerCommand('faaaahhh.play', () => {
        vscode.window.showInformationMessage('Playing faaaahhh sound...');
        AudioPlayer.play('faaah.mp3');
    });
    context.subscriptions.push(playCommand);

    // 1. Listen for Task Failures (npm run dev, npm build, etc.)
    // This is the most reliable way to catch build/dev errors in VS Code.
    const taskListener = vscode.tasks.onDidEndTaskProcess((e) => {
        if (e.exitCode !== undefined && e.exitCode !== 0) {
            console.log(`Task ${e.execution.task.name} failed with exit code ${e.exitCode}`);
            AudioPlayer.play('faaah.mp3');
        }
    });

    // 2. Listen for Terminal Command Failures (Stable API since 1.84)
    // This triggers when any shell command finishes.
    try {
        if ('onDidEndTerminalShellExecution' in vscode.window) {
            const shellListener = (vscode.window as any).onDidEndTerminalShellExecution((e: any) => {
                if (e.exitCode !== undefined && e.exitCode !== 0) {
                    console.log(`[Faaaahhh] Terminal command failed with exit code ${e.exitCode}`);
                    AudioPlayer.play('faaah.mp3');
                }
            });
            context.subscriptions.push(shellListener);
        }
    } catch (err) {
        console.error('[Faaaahhh] Shell execution listener could not be initialized:', err);
    }

    // 3. Listen for Debug Console Output (Runtime Errors)
    const debugTracker = vscode.debug.registerDebugAdapterTrackerFactory('*', {
        createDebugAdapterTracker(session: vscode.DebugSession) {
            return {
                onDidSendMessage: (message) => {
                    if (message.type === 'event' && message.event === 'output') {
                        const category = message.body.category;
                        const output = message.body.output ? message.body.output.toLowerCase() : '';
                        if (category === 'stderr' || output.includes('error') || output.includes('exception')) {
                            AudioPlayer.play('faaah.mp3');
                        }
                    }
                }
            };
        }
    });

    context.subscriptions.push(taskListener, debugTracker);
}

export function deactivate() { }
