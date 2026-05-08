# Phase 5: IDE Integration (Syntax Highlighting)

## What is it?
A Visual Studio Code extension (`aisdlc-language.vsix`) that recognizes the `.aisdlc` file extension and color-codes the custom language keywords natively inside the IDE.

## How does it work?
We created a TextMate grammar (`.tmLanguage.json`) in the `/aisdlc/vscode-extension` directory. We mapped keywords like `LOG`, `IF`, and `DO` to standard theme colors (e.g., `keyword.control`).

## How to Configure and Run
1. Go to the `vscode-extension` directory.
2. Ensure you have packaged it using `npx @vscode/vsce package`.
3. Install it directly into VS Code via the terminal:
   `code --install-extension aisdlc-language-1.0.0.vsix`

## Expected Outcomes
When you open an `aisdlc` file in VS Code, keywords will appear pink/blue (based on your theme), string parameters will be highlighted as standard strings, and the file icon will recognize it as a specialized language format. 

## Real Use Cases
Helps prevent syntax errors when engineers author Workflows. It differentiates our custom DSL from standard `.txt` or `.md` files.