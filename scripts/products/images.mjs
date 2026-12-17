import sharp from 'sharp';import fs from 'node:fs';import path from 'node:path';
const jobs=JSON.parse(fs.readFileSync(process.argv[2]));let i=0,done=0;const dims={};
async function worker(){while(i<jobs.length){const j=jobs[i++];fs.mkdirSync(path.dirname(j.dest),{recursive:true});
 const info=await sharp(j.src).rotate().resize({width:800,height:1200,fit:'inside',withoutEnlargement:true}).webp({quality:72,effort:4}).toFile(j.dest);
 dims[j.dest]=[info.width,info.height];done++;}}
Promise.all(Array.from({length:8},worker)).then(()=>{fs.writeFileSync(process.argv[3],JSON.stringify(dims));console.log('done',done);});
