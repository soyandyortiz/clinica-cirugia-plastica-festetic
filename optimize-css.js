const fs = require("fs");

function minifyCSS(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "") // remove comments
    .replace(/\s+/g, " ") // remove multiple spaces/newlines
    .replace(/\s*([{}:;,])\s*/g, "$1") // remove spaces around braces, colons, semicolons, commas
    .replace(/;}/g, "}") // remove trailing semicolon inside block
    .trim();
}

const menuCSS = fs.readFileSync("css/menu.css", "utf8");
const indexCSS = fs.readFileSync("css/index.css", "utf8");
const footerCSS = fs.readFileSync("css/footer.css", "utf8");
const modalCSS = fs.readFileSync("css/modal.css", "utf8");

const servicesIndex = indexCSS.indexOf(".servicios-section {");
const indexCritical = indexCSS.substring(0, servicesIndex);
const indexNonCritical = indexCSS.substring(servicesIndex);

const criticalCSS = minifyCSS(menuCSS + "\n" + indexCritical);
const nonCriticalCSS = minifyCSS(
  indexNonCritical + "\n" + footerCSS + "\n" + modalCSS,
);

fs.writeFileSync("css/non-critical.min.css", nonCriticalCSS);

let html = fs.readFileSync("index.html", "utf8");

// remove old links
html = html.replace(/<link rel="stylesheet" href="css\/menu\.css" \/>\s*/g, "");
html = html.replace(
  /<link rel="stylesheet" href="css\/index\.css" \/>\s*/g,
  "",
);
html = html.replace(
  /<link rel="stylesheet" href="css\/footer\.css" \/>\s*/g,
  "",
);
html = html.replace(
  /<link rel="stylesheet" href="css\/modal\.css" \/>\s*/g,
  "",
);

const headInjection = `
    <style id="critical-css">
      ${criticalCSS}
    </style>
    <link rel="preload" as="style" href="css/non-critical.min.css" onload="this.onload=null;this.rel='stylesheet'">
    <noscript><link rel="stylesheet" href="css/non-critical.min.css"></noscript>
  </head>`;

html = html.replace(/\s*<\/head>/, headInjection);

fs.writeFileSync("index.html", html);
console.log("Optimized HTML and CSS successfully.");
