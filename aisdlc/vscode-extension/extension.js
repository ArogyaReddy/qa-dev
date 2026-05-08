const vscode = require('vscode');
const fs = require('fs');
const path = require('path');

class TreeNode {
    constructor(label, collapsibleState, filePath, type) {
        this.label = label;
        this.collapsibleState = collapsibleState;
        this.filePath = filePath;
        this.contextValue = type; 

        // Choose icon based on type
        if (type === 'workflow') {
            this.iconPath = new vscode.ThemeIcon('symbol-script');
            this.command = {
                command: 'aisdlc.openFile',
                title: 'Open File',
                arguments: [this.filePath]
            };
        } else if (type === 'agent') {
            this.iconPath = new vscode.ThemeIcon('person');
            this.command = {
                command: 'aisdlc.openFile',
                title: 'Open File',
                arguments: [this.filePath]
            };
        } else if (type === 'folder') {
            this.iconPath = new vscode.ThemeIcon('folder');
        }
    }
}

// Tree Data Provider for Workflows
class WorkflowsProvider {
    constructor(workspaceRoot) {
        this.workspaceRoot = workspaceRoot;
        this._onDidChangeTreeData = new vscode.EventEmitter();
        this.onDidChangeTreeData = this._onDidChangeTreeData.event;
    }

    refresh() {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element) {
        return element;
    }

    async getChildren(element) {
        if (!this.workspaceRoot) {
            vscode.window.showInformationMessage('No workspace detected.');
            return Promise.resolve([]);
        }

        if (!element) {
            // Find workflows recursively or just in immediate project standard dirs
            try {
                const files = await vscode.workspace.findFiles('**/*.aisdlc', '**/node_modules/**');
                const workflows = files.map(file => {
                    const relativePath = vscode.workspace.asRelativePath(file);
                    return new TreeNode(path.basename(file.fsPath), vscode.TreeItemCollapsibleState.None, file.fsPath, 'workflow');
                });
                return workflows.length > 0 ? workflows : [new TreeNode('No .aisdlc workflows found', vscode.TreeItemCollapsibleState.None, null, 'empty')];
            } catch(e) {
                return [];
            }
        }
        return [];
    }
}

// Tree Data Provider for Agents
class AgentsProvider {
    constructor(workspaceRoot) {
        this.workspaceRoot = workspaceRoot;
        this._onDidChangeTreeData = new vscode.EventEmitter();
        this.onDidChangeTreeData = this._onDidChangeTreeData.event;
    }

    refresh() {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element) {
        return element;
    }

    async getChildren(element) {
        if (!this.workspaceRoot) {
            return Promise.resolve([]);
        }

        if (!element) {
            try {
                // Find all markdown files in any 'agents' folder
                const files = await vscode.workspace.findFiles('**/agents/*.md', '**/node_modules/**');
                const agents = files.map(file => {
                    return new TreeNode(path.basename(file.fsPath, '.md'), vscode.TreeItemCollapsibleState.None, file.fsPath, 'agent');
                });
                return agents.length > 0 ? agents : [new TreeNode('No agents profiles found', vscode.TreeItemCollapsibleState.None, null, 'empty')];
            } catch(e) {
                return [];
            }
        }
        return [];
    }
}

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
    const workspaceRoot = vscode.workspace.workspaceFolders && vscode.workspace.workspaceFolders.length > 0 
        ? vscode.workspace.workspaceFolders[0].uri.fsPath : undefined;

    const workflowsProvider = new WorkflowsProvider(workspaceRoot);
    const agentsProvider = new AgentsProvider(workspaceRoot);

    vscode.window.registerTreeDataProvider('aisdlc-workflows', workflowsProvider);
    vscode.window.registerTreeDataProvider('aisdlc-agents', agentsProvider);

    // Refresh Commands
    context.subscriptions.push(vscode.commands.registerCommand('aisdlc.refresh', () => {
        workflowsProvider.refresh();
        agentsProvider.refresh();
    }));

    // Open File Command
    context.subscriptions.push(vscode.commands.registerCommand('aisdlc.openFile', (filePath) => {
        if (filePath) {
            vscode.workspace.openTextDocument(filePath).then(doc => {
                vscode.window.showTextDocument(doc);
            });
        }
    }));

    // Run Command (Terminal Routing)
    context.subscriptions.push(vscode.commands.registerCommand('aisdlc.runWorkflow', (node) => {
        if (node && node.filePath) {
            const fileName = path.basename(node.filePath);
            const terminal = vscode.window.createTerminal(`[AI-SDLC] ${fileName}`);
            terminal.show();
            // Ensure the command runs globally or use full path depending on 'aisdlc' binary
            terminal.sendText(`aisdlc run "${node.filePath}"`);
        }
    }));

    // Watch Command (Terminal Routing)
    context.subscriptions.push(vscode.commands.registerCommand('aisdlc.watchWorkflow', (node) => {
        if (node && node.filePath) {
            const fileName = path.basename(node.filePath);
            const terminal = vscode.window.createTerminal(`[AI-SDLC WATCH] ${fileName}`);
            terminal.show();
            terminal.sendText(`aisdlc watch "${node.filePath}"`);
        }
    }));
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};
