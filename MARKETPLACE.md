# Publishing to the VS Code Marketplace

Follow these steps to share your "Faaaahhh" sound extension with the world!

## 1. Create a Publisher ID
1. Go to the [Visual Studio Marketplace](https://marketplace.visualstudio.com/manage).
2. Sign in with a Microsoft account.
3. Create a **Publisher**. Your `publisher` name in `package.json` must match this exactly.

## 2. Get a Personal Access Token (PAT)
1. Go to [Azure DevOps](https://dev.azure.com/).
2. Create a **Personal Access Token**.
3. Set the scope to **Marketplace > Publish**.
4. Copy the token (you'll need it for the next step).

## 3. Use the `vsce` Tool
The Visual Studio Code Extension Manager (`vsce`) is the CLI for packaging and publishing.

### Install vsce
```bash
npm install -g @vscode/vsce
```

### Login
```bash
vsce login <your-publisher-name>
```
(Paste your PAT when prompted.)

### Package the Extension
To create a `.vsix` file for manual sharing:
```bash
vsce package
```

### Publish to Marketplace
```bash
vsce publish
```

---

## ✅ Marketplace Ready (Stable)
This extension now uses only **Stable APIs** (`onDidEndTerminalShellExecution`). It is fully compatible with the VS Code Marketplace and does not require users to enable any experimental flags.
