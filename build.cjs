const fs=require('fs'),es=require('esbuild'),sharp=require('sharp');
(async()=>{
let js=fs.readFileSync('app.js','utf8')
let icons=Object.fromEntries([...new Set([...js.matchAll(/@([a-z-]+)@/g)].map(m=>m[1]))].map(i=>[i,fs.readFileSync('node_modules/lucide-static/icons/'+i+'.svg','utf8')]))
let code=es.buildSync({entryPoints:['app.js'],bundle:true,minify:true,write:false,define:{ICONS:JSON.stringify(icons)}}).outputFiles[0].text
let css=fs.readFileSync('style.css','utf8')
for(let w of [600,800,1000])css+='@font-face{font-family:N; font-weight:'+w+';src:url(data:font/woff2;base64,'+fs.readFileSync('node_modules/@fontsource/nunito/files/nunito-latin-'+w+'-normal.woff2','base64')+')}'
for(let name of ['boo','chip'])css+='.'+name+'{background-image:url(data:image/webp;base64,'+(await sharp(name+'.png').resize(640).webp({quality:90}).toBuffer()).toString('base64')+')}'
fs.mkdirSync('www',{recursive:true})
fs.writeFileSync('www/index.html','<!doctype html><html lang="en"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Boo Alert</title><style>'+css+'</style><body><main></main><nav></nav><script>'+code+'</script></body></html>')
})()

