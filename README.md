# Faaaahhh Sound Extension

A VS Code extension that plays a "faaaahhh" sound whenever a code error occurs.

## Installation

1. Navigate to this directory in your terminal:
   ```bash
   cd C:\Users\Lenovo\.gemini\antigravity\scratch\faaaahhh-extension
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Compile the extension:
   ```bash
   npm run compile
   ```
4. Press `F5` in VS Code to launch the **Extension Development Host**.

## Adding the Sound

Place your "faaah" sound file at:
`C:\Users\Lenovo\.gemini\antigravity\scratch\faaaahhh-extension\assets\faaah.mp3`

## How to Test Terminal/Task Errors

The extension now listens for errors in the **Terminal** and **Task** processes.

1. **Task Failure**:
   - Create a task in `.vscode/tasks.json` that fails (e.g., `exit 1`).
   - Run the task via **Terminal > Run Task...**.
   - The sound will play when the task finishes with an error.

2. **Terminal Output**:
   - Type `echo "error: something went wrong"` in a terminal.
   - The extension will detect the word "error" and play the sound.

3. **Debug Console**:
   - Run a debug session (`F5`).
   - In the debugged app, run `console.error('This is an error');`.
   - The sound will play.

## Configuration

- `faaaahhh.enabled`: true/false
- `faaaahhh.throttle`: 1000 (ms) - Prevents the sound from playing too many times at once.
   