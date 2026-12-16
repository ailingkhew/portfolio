process.chdir(__dirname)
const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
let data=f=>'data:'+(f.endsWith('.pdf')?'application/pdf':f.endsWith('.ttf')?'font/ttf':'image/webp')+';base64,'+fs.readFileSync(f).toString('base64')
let html=read('index.html').replace(/<link rel="preload".*?>/,'').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css').replace(/assets\/[a-z]+\.ttf/g,data)+'</style>').replace(/(?<!\/)assets\/[\w-]+\.(?:webp|pdf)/g,data)
let photos=Object.fromEntries(['staps','ican','impact-kyoto','about-portrait','makeup-portrait','makeup-studio','calligraphy-practice','calligraphy-display','calligraphy-japan','calligraphy-scroll','dance-kosen','dance-stage','aespa-stage','aespa-dome'].map(f=>[f,data('assets/'+f+'.webp')]))
html=html.replace(/<script (?:defer )?src="([^"]+)"><\/script>/g,(_,file)=>{
 let source=read(file)
 if(file==='app.js')source='const photos='+JSON.stringify(photos)+';\n'+source.replaceAll("assets/'+file+'.webp","'+photos[file]+'")
 return '<script>\n'+source.replace(/<\/script/gi,'<\\/script')+'\n</script>'
})
html=html.replace('</body>','<template id="licenses">'+['caveat-OFL','nunito-OFL','three-LICENSE'].map(k=>read('assets/'+k+'.txt').replaceAll('<','&lt;')).join('\n')+'</template></body>')
fs.writeFileSync('Khew-Ai-Ling.html',html)
console.log('HTML size',fs.statSync('Khew-Ai-Ling.html').size)
