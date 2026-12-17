// Menyalin pustaka dari node_modules ke www/lib agar aplikasi berjalan 100% offline
import fs from 'fs'; import path from 'path'; import { build } from 'esbuild';
const nm = 'node_modules', out = 'www/lib';
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const cp = (a, b) => { fs.mkdirSync(path.dirname(b), { recursive: true }); fs.cpSync(a, b, { recursive: true }); };
cp(`${nm}/three/build/three.module.js`, `${out}/three/build/three.module.js`);
cp(`${nm}/three/examples/jsm`, `${out}/three/examples/jsm`);
cp(`${nm}/jszip/dist/jszip.min.js`, `${out}/jszip.min.js`);
cp(`${nm}/7z-wasm/7zz.umd.js`, `${out}/7zz.umd.js`);
cp(`${nm}/7z-wasm/7zz.wasm`, `${out}/7zz.wasm`);
await build({ entryPoints: [`${nm}/node-unrar-js/esm/index.esm.js`], bundle: true, format: 'esm', platform: 'browser', outfile: `${out}/unrar/index.esm.js` });
cp(`${nm}/node-unrar-js/dist/js/unrar.wasm`, `${out}/unrar/unrar.wasm`);
console.log('Pustaka tersalin ke', out);
