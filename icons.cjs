const sharp=require('sharp'),fs=require('fs')
if(fs.existsSync('ios'))sharp('boo.png').resize(1024).toFile('ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png')
if(fs.existsSync('android'))for(let [dir,n] of Object.entries({mdpi:108,hdpi:162,xhdpi:216,xxhdpi:324,xxxhdpi:432})){
let pad=Math.round(n*.2)
sharp('boo.png').resize(n-2*pad).extend({top:pad,bottom:pad,left:pad,right:pad,background:'#170c29'}).toFile('android/app/src/main/res/mipmap-'+dir+'/ic_launcher_foreground.png')
}
