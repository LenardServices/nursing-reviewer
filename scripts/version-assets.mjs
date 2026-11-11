import fs from 'node:fs';
const version=JSON.parse(fs.readFileSync('package.json','utf8')).version;
if(!/^\d+\.\d+\.\d+$/.test(version))throw Error('Invalid release version');
const engine=fs.readFileSync('dist/engine.mjs','utf8');
if(!engine.includes(`APP_VERSION='${version}'`))throw Error('Package and app release versions differ.');
for(const name of fs.readdirSync('dist').filter(n=>n.endsWith('.mjs'))){
 const file='dist/'+name,text=fs.readFileSync(file,'utf8');
 fs.writeFileSync(file,text.replace(/(from\s*['"]\.\/[^'"?]+\.mjs)(?:\?v=[0-9.]+)?(['"])/g,`$1?v=${version}$2`));
}
let html=fs.readFileSync('dist/index.html','utf8');
html=html.replace(/(\.\/(?:app\.mjs|styles\.css))(?:\?v=[0-9.]+)?/g,`$1?v=${version}`);
fs.writeFileSync('dist/index.html',html);
console.log('Versioned browser assets for '+version);
