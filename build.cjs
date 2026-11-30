// Usage: npm install && npm run build  ->  dist/tripod-crystal.html (single self-contained file)
const fs = require('fs'), path = require('path'), esbuild = require('esbuild');
const out = process.argv[2] || path.join(__dirname, 'dist', 'tripod-crystal.html');
fs.mkdirSync(path.dirname(out), {recursive: true});
const r = esbuild.buildSync({entryPoints: [path.join(__dirname, 'main.js')], bundle: true, minify: true, format: 'iife', write: false, target: 'es2020',
  nodePaths: (process.env.NODE_PATH || '').split(path.delimiter).filter(Boolean)});
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
fs.writeFileSync(out, fs.readFileSync(path.join(__dirname, 'index.tpl.html'), 'utf8').replace('/*BUNDLE*/', () => js));
console.log(out, fs.statSync(out).size);
