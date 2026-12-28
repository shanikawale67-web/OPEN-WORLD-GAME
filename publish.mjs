import {access,copyFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

// Run from the source folder of the GitHub package after building.
const source=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(source,'..');
await access(path.join(root,'docs'));
await copyFile(path.join(source,'OPEN-WORLD.html'),path.join(root,'docs','index.html'));
await copyFile(path.join(source,'OPEN-WORLD.html'),path.join(root,'index.html'));
console.log('Updated index.html and docs/index.html');
