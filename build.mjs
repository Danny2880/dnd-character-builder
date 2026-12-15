import {mkdir,copyFile,rm,cp} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
await copyFile('index.html','dist/index.html');
await cp('aventura','dist/aventura',{recursive:true});
console.log('Forja y mesa de aventura listas.');
