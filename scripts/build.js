import {mkdir,rm,copyFile} from 'node:fs/promises';
const files=['index.html','style.css','app.js','engine.js','art.js','icon.svg','icon-192.png','icon-512.png','manifest.webmanifest','CNAME'];
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
await Promise.all(files.map(file=>copyFile(file,`dist/${file}`)));
console.log(`Built ${files.length} public files to dist/`);
