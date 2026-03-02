const fs = require('fs');

function simpleMinifyJS(js) {
    return js
        .replace(/\/\*[\s\S]*?\*\//g, '') // remove multi-line comments
        .replace(/\/\/.*$/gm, '') // remove single-line comments
        .replace(/\s+/g, ' ') // collapse whitespace
        .trim();
}

const menuJS = fs.readFileSync('js/menu.js', 'utf8');
const indexJS = fs.readFileSync('js/index.js', 'utf8');
const modalJS = fs.readFileSync('js/modal.js', 'utf8');

// The index.js contains IIFEs that execute immediately.
// We will wrap everything inside a DOMContentLoaded listener just to be absolutely safe,
// or just rely on 'defer' attribute. But wait, menu.js and modal.js already use DOMContentLoaded.
// The IIFEs in index.js can be combined as they are, but since we are minifying and deferring,
// we just combine them directly.

const combinedJS = menuJS + '\n' + indexJS + '\n' + modalJS;
const minifiedJS = simpleMinifyJS(combinedJS);

// Actually, simple regex minify can break JS if ASI (automatic semicolon insertion) is relied upon.
// Let's use a safer approach: just remove tabs, double spaces, and comments if safely possible,
// but keep newlines to avoid ASI issues.

function safeMinifyJS(js) {
    return js
        .replace(/\/\*[\s\S]*?\*\//g, '') 
        // We will just remove extra spaces and empty lines to be safe without an AST parser
        .replace(/^\s+/gm, '') 
        .replace(/\n{2,}/g, '\n')
        .replace(/\s*([{}:;,=+\-*/<>!&|])\s*/g, '$1') // remove spaces around operators
        .replace(/;\n/g, ';') // merge lines ending with semicolon
        .replace(/{\n/g, '{') // merge lines with opening brace
        .replace(/}\n/g, '}') // merge lines with closing brace
        .trim();
}

const safeMinCombined = safeMinifyJS(combinedJS);

fs.writeFileSync('js/main.min.js', safeMinCombined);

let html = fs.readFileSync('index.html', 'utf8');

// remove old script tags
html = html.replace(/<script src="js\/menu\.js"><\/script>\s*/g, '');
html = html.replace(/<script src="js\/index\.js"><\/script>\s*/g, '');
html = html.replace(/<script src="js\/modal\.js"><\/script>\s*/g, '');

// insert new deferred script tag
const newScriptTag = '<script src="js/main.min.js" defer></script>\n  </body>';
html = html.replace(/\s*<\/body>/, '\n    ' + newScriptTag);

fs.writeFileSync('index.html', html);
console.log('Optimized JS successfully.');
