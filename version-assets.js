const fs = require('fs');
const crypto = require('crypto');

function hashAndRename(filename) {
    if (!fs.existsSync(filename)) return null;
    const content = fs.readFileSync(filename);
    const hash = crypto.createHash('md5').update(content).digest('hex').substring(0, 8);
    
    // Check if filename is already hashed (min.css -> min.[hash].css)
    if (filename.match(/\.[a-f0-9]{8}\./)) return null;

    const parts = filename.split('.');
    let newFilename;
    if (filename.includes('.min.')) {
        newFilename = filename.replace('.min.', `.min.${hash}.`);
    } else {
        const ext = parts.pop();
        newFilename = parts.join('.') + `.${hash}.${ext}`;
    }

    fs.renameSync(filename, newFilename);
    return { old: filename, new: newFilename };
}

const cssResult = hashAndRename('css/non-critical.min.css');
const jsResult = hashAndRename('js/main.min.js');

let html = fs.readFileSync('index.html', 'utf8');

if (cssResult) {
    const oldName = cssResult.old.replace('css/', '');
    const newName = cssResult.new.replace('css/', '');
    html = html.replace(new RegExp(oldName, 'g'), newName);
}

if (jsResult) {
    const oldName = jsResult.old.replace('js/', '');
    const newName = jsResult.new.replace('js/', '');
    html = html.replace(new RegExp(oldName, 'g'), newName);
}

fs.writeFileSync('index.html', html);
console.log('Files hashed and html updated.');
