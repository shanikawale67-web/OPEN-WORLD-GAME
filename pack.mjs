import {readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
let html=await readFile('dist/index.html','utf8');
let js=html.match(/<script[^>]*src="([^"]+)"[^>]*><\/script>/),css=html.match(/<link[^>]*href="([^"]+\.css)"[^>]*>/);
if(!js||!css)throw Error('Build first');
let script=await readFile(path.join('dist',js[1]),'utf8'),style=await readFile(path.join('dist',css[1]),'utf8'),license=await readFile('node_modules/three/LICENSE','utf8');
html=html.replace(js[0],()=>`<script type="module">${script.replace(/<\/script/gi,'<\\/script')}</script>`).replace(css[0],()=>`<style>${style}</style>`);
html=html.replace('</head>',()=>`<!-- Three.js license\n${license.replace(/--/g,'—')}\n-->\n</head>`);
await writeFile('THIRD_PARTY_NOTICES.txt',license);await writeFile('OPEN-WORLD.html',html);console.log('Created standalone OPEN-WORLD.html');
