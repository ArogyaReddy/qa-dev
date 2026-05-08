/**
 * Lexical Analyzer & Parser for the .aisdlc language
 * Converts plain text keywords into an Abstract Syntax Tree (AST) JSON block.
 */

function parse(scriptContent) {
    const lines = scriptContent.split('\n');
    const ast = [];

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i].trim();
        
        // Ignore empty lines and comments
        if (!line || line.startsWith('#')) continue;

        // Split keyword from arguments
        const spaceIdx = line.indexOf(' ');
        const keyword = spaceIdx > -1 ? line.substring(0, spaceIdx).toUpperCase() : line.toUpperCase();
        let args = spaceIdx > -1 ? line.substring(spaceIdx + 1).trim() : '';

        // Simple string cleanup for LOG
        if (keyword === 'LOG' && args.startsWith('"') && args.endsWith('"')) {
            args = args.slice(1, -1);
        }
        
        // Handle Fuzzy IF extraction: IF (condition)
        if (keyword === 'IF' && args.startsWith('(') && args.endsWith(')')) {
            args = args.slice(1, -1);
        }

        ast.push({
            lineNumber: i + 1,
            keyword: keyword,
            args: args
        });
    }

    return ast;
}

module.exports = { parse };
