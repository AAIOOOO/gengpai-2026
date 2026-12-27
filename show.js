(()=>{
const $=id=>document.getElementById(id),cv=$('screen'),K='#191729',Y='#ffdf39',F='#fffbed',P='#ff4b80',T='#36d8bf'
let a=cv.getContext('2d')
const {sin,cos,PI,min,max,abs,pow}=Math, tau=PI*2,cl=x=>min(1,max(0,x)),ease=x=>1-(1-cl(x))**3
const tracks=window.PLAYLIST,songs=tracks.map(t=>t.title),bpm=tracks.map(t=>t.bpm)
const clock=createClock(),imgs={},soft=matchMedia('(prefers-reduced-motion:reduce)').matches
function asset(name,body){
 let im=imgs[name]=new Image()
 im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1152" height="1152" viewBox="-240 -240 480 480"><g stroke="'+K+'" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">'+body+'</g></svg>')
}
for(let name of ['pig','fox','duck'])asset(name,prop(name))
let W,H,U,tall,dots
function size(){
 tall=innerWidth<=innerHeight
 W=innerWidth;H=innerHeight;U=min(W/(tall?430:1080),H/(tall?820:670))
 let d=min(devicePixelRatio,1.6);cv.width=W*d;cv.height=H*d;a.setTransform(d,0,0,d,0,0)
 let s=document.createElement('canvas');s.width=s.height=14;let q=s.getContext('2d')
 q.fillStyle='#16112626';for(let j of [3,10]){q.beginPath();q.arc(j,j,1.9,0,tau);q.fill()}
 dots=a.createPattern(s,'repeat')
}
size();addEventListener('resize',size)
cv.addEventListener('contextrestored',size)
function at(x,y,z,r,fn,sy=z){
 const ctx=a
 ctx.save()
 try{ctx.translate(x,y);ctx.rotate(r);ctx.scale(z,sy);fn()}finally{ctx.restore()}
}
function paint(f,w=0,k=K){if(f){a.fillStyle=f;a.fill()}if(w){a.strokeStyle=k;a.lineWidth=w;a.stroke()}}
function circle(x,y,r,f,w,k){a.beginPath();a.arc(x,y,r,0,tau);paint(f,w,k)}
function poly(f,w,...v){a.beginPath();for(let i=0;i<v.length;i+=2)a.lineTo(v[i],v[i+1]);a.closePath();paint(f,w)}
function line(f,w,...v){a.beginPath();for(let i=0;i<v.length;i+=2)a.lineTo(v[i],v[i+1]);paint(null,w,f)}
function pic(key,x,y,z,r=0,sy=z){let im=imgs[key];if(im.naturalWidth)at(x,y,z,r,()=>a.drawImage(im,-240,-240,480,480),sy)}
function label(str,x,y,s,f=F,w=0,angle=0,shadow=0){
 at(x,y,1,angle,()=>{
 a.font='1000 '+s+'px "Arial Black", Arial, "Microsoft YaHei",sans-serif';a.textBaseline='middle';a.textAlign='center'
 if(w){a.strokeStyle=K;a.lineWidth=w;if(shadow)a.strokeText(str,shadow*.48,shadow);a.strokeText(str,0,0)}
 a.fillStyle=f;a.fillText(str,0,0)
 })
}
function sparkle(x,y,s,r=0,f=F){at(x,y,s,r,()=>poly(f,3,0,-32,7,-7,26,0,7,7,0,32,-7,7,-26,0,-7,-7))}
function bolt(x,y,s,r){at(x,y,s,r,()=>poly(Y,4,-6,-41,25,-41,4,-7,23,-7,-17,44,-7,6,-27,6))}
function background(i,b,power,cover=false,color=null){
 const blue=color==='#96dbff'||(i===1&&cover)
 a.fillStyle=color||(i===0?T:blue?'#88cfff':i===1?'#ff8052':'#d0b7ff');a.fillRect(0,0,W,H)
 const X=cover&&!tall?W*.714:W*.5,B=cover&&tall?H*.44:H*.46
 at(X,B,1,soft?0:.045*b,()=>{
 let R=W+H
 for(let j=0;j<22;j++){a.rotate(tau/22);poly('#ffffff32',0,0,0,R,-.073*R,R,.073*R)}
 })
 a.fillStyle=dots;a.fillRect(0,0,W,H)
 if(blue)for(let j=0;j<55;j++)circle((j*167+sin(j+b)*16)%W,(j*93+35*b)%H,2+j%4,F)
 if(!cover&&!soft)at(X,B,1,0,()=>{
 for(let j=0;j<43;j++){a.rotate(tau/43);let l=H*(.34+(j*13%11)*.028-.12*power);poly('#fffdefaa',0,l,0,W+H,-9,W+H,9)}
 })
}
function dancer(x,y,z,r,b,h,flip=1){
 at(x,y,z*flip,r,()=>{
 let l=Math.tanh(2.2*sin(PI*b-.6)),lift=sin(PI*b),swing=40*l
 function limb(...v){line(K,37,...v);line(F,23,...v)}
 for(let d of [-1,1]){
 let up=max(0,d*lift),foot=d*64-30*l,fy=155-up*68
 limb(d*24,42,d*47+swing,95-up*38,foot,fy);line(K,20,foot,fy,foot+d*25,fy)
 }
 at(swing*.55,7,1,.36*l,()=>{
 for(let d of [-1,1]){
 let elbow=-22+45*d*l,hand=elbow-73-38*h
 limb(44*d,-37,97*d,elbow,105*d+28*l,hand);circle(105*d+28*l,hand,17,Y,7)
 }
 poly(K,6,-52,-53,51,-53,63,49,-57,55);poly(F,0,-29,-49,29,-49,0,25)
 poly(P,0,-6,-42,6,-42,10,-15,0,9,-10,-15)
 at(-14*l,-100-14*h,1,-.68*l,()=>{
 circle(0,0,58,F,8);poly(K,4,-57,-5,-70,-49,-40,-39,-26,-73,-6,-56,23,-74,24,-55,60,-55,55,-13,10,-28,-15,-10,-22,-22)
 poly(K,4,-58,-5,58,-5,43,19,13,19,0,4,-10,19,-46,19)
 line(F,4,-29,0,-36,10,);line(F,4,37,0,30,10);line(K,5,-10,32,12,27)
 })
 })
 },z)
}
let i=0,mode='cover',auto=false,solo=false,combo=0,best=0,score=0,hits=new Set(),checked=0,hit=-10,attempt=-10,good=false,level=0,limit=24,locked=false,token=0
function cover(b){
 let h=(1-b%1)**4,v=sin(PI*b)
 background(i,b,h,true)
 at(W*(tall?.5:.713),H*(tall?.493:.455),U*(tall?.735:1),0,()=>{
 let R=202+5*h
 circle(3,9,R,K);circle(0,0,R,Y,6);circle(0,0,R-13,null,3,F)
 for(let d of [-1,1]){sparkle(201*d,89*d,1+.22*v,.28);bolt(190*d,-125*d,1.24,.22*d);sparkle(145*d,165*d,.61,-.2,P)}
 if(i===0)pigeon(0,-8,1.16+.06*h,.13*v,h,18*abs(v),1,b)
 if(i===1){pic('fox',0,-53,.95,.08*v);pic('duck',15,74,1+.12*h,-.16*v)}
 if(i===2)dancer(0,0,1.12,0,b,h)
 })
 at(W*(tall?.5:.29),H*(tall?.18:.37),U*(tall?.61:.92),-.085,()=>{
 a.transform(1,0,-.09,1,0,0)
 poly(K,4,-188,-126,99,-126,91,-87,-196,-87)
 label('★  热 梗 串 烧    2026',-48,-105,19,Y)
 label('年度',-31,-19,i===1?79:113,F,15,0,9)
 label('梗拍！',14,106,113,Y,16,0,10)
 sparkle(186,-90,1.09,.2);bolt(-200,80,.92,-.3)
 })
}

// Standalone shots. Timing changes never remove an act.
const spring=[
 [['bird','疯狂的鸽子','#ffb638'],['pig','合川按猪','#ff9859'],['cry','哭哭马',Y],['mane','马彪彪','#bb9bff'],['self','爱你老己','#ff94b4']],
 [['fox','雪山救狐狸','#96dbff'],['duck','酱板鸭','#ff894f'],['bot','机器人打功夫',T],['wood','咏春 · 木人桩','#ffca62']],
 [['dance','唐嘉祺摇','#d2bbff'],['test','SBTI 测试','#ff9dce'],['claw','OpenClaw 养龙虾',T],['token','Token 归零',Y],['hunter','柳宗元摇','#7eaaff']]
]
for(let k of ['horse','claw','test'])asset(k,prop(k))
asset('wild',prop('horse').replace("M-40 68Q0 17 40 68","M-40 42Q0 91 40 42").split('<g transform="translate(54')[0].replaceAll('#ff5944','#ca784e'))
function fist(x,y,s){
 at(x,y,s,0,()=>{
 plate(0,-66,61,98,F,7);plate(0,-3,87,64,P,7)
 for(let n=-1;n<=1;n++)line(K,4,n*17,8,n*17,24)
 })
}
function shot(id,t,localBeat,b,dx,kick,amp,rank){
 let j=abs(sin(localBeat*PI)),v=sin(localBeat*PI),sw=sin(localBeat*PI/2)
 let force=max(kick,amp),d=tall?143:247
 if(id==='wingsBoldRound')return chubby(t,localBeat,kick,amp)
 if(id==='dance'||id==='hunter')return filmMan(id==='dance'?'tang':'liu',0,0,.9,{lean:v*.1,arms:[[-96,-126,-82,-192],[90,-27,58,-62]],point:id==='dance'?0:-1})
 if(id==='gentle'){
   const bob=4*sin(localBeat*PI)
   guHero(-48,183+bob,.91,false,-133,174,0,.12)
   guLady(76,183-bob,.9,true)
   return
 }
 if(id==='flashDuo'){
   const shift=sin(localBeat*PI)*26
   pic('exBear',71+shift*.27,0,.84,.095*sin(localBeat*PI*7))
   pic('exDash',-89+shift,15,.75,-.15)
   return
 }
 if(id==='anthemMilletOrbit')return dealerPerson('lead',0,0,.92)
 if(id==='token')return marchShot(id,t,localBeat,b,dx,kick,amp,rank)
 if(aprilShot(id,t,localBeat,b,dx,kick,amp,rank)||autumnShot(id,t,localBeat,b,dx,kick,amp,rank))return
 switch(id){
 case 'bird':{
 let big=t>.39&&t<.69
 if(rank||t>.53)for(let side of [-1,1])pigeon(dx*side,30+45*v*side,.59,.22*v,force,25*j,-side,localBeat)
 pigeon(big?0:sw*54,big?57:5,big?1.43:1.02+.11*force,.2*v,cl(force+.3*j),32*j,sw>=0?1:-1,localBeat)
 break}
 case 'pig':
 pic('pig',v*33,22+32*force,1.36+.15*j,.21*v,1.32-.32*force)
 for(let side of [-1,1])at(side*119,-97+57*force,1,.47*side,()=>fist(0,0,1.13))
 break
 case 'cry':
 pic('horse',0,10,1.28+.1*j,.055*v)
 for(let side of [-1,1])for(let m=0;m<3;m++){
 let u=(localBeat*.84+m/3)%1
 at(side*(58+u*92),-24+u*u*181,.65+u*.45,side*.36,()=>{circle(0,0,14,'#69ccff',4);circle(-4,-4,4,F)})
 }
 break
 case 'mane':
 at(29*sw,40,1.12,.26*v,()=>{
 for(let m=-10;m<=10;m++){
 let x=m*6,y=-166+22*cos(5*m)-36*force
 line(K,11,m*4,-78,x-17*v,y+42,x+30*sin(2*m+localBeat*5),y)
 line(Y,5,m*4,-78,x-17*v,y+42,x+30*sin(2*m+localBeat*5),y)
 }
 pic('wild',0,0,1.1)
 });break
 case 'self':
 for(let side of [-1,1])label('♥',side*d,-40-70*j,56+22*force,P,7,.2*v)
 circle(0,-55,86,F,9)
 for(let side of [-1,1])line(K,6,side*42,-58,side*28,-65,side*16,-58)
 label('ᴗ',0,-29,40,K)
 label('♥',0,72,195+force*32,P,10)
 for(let side of [-1,1]){
 let x=side*(28+55*j)
 line(K,46,side*70,10,side*110,59,-x,95);line(F,30,side*70,10,side*110,59,-x,95)
 circle(-x,95,18,F,6)
 }
 break
 case 'fox':
 pic('fox',0,10-27*j,1+.14*force,.09*v)
 for(let side of [-1,1])at(side*(126-44*force),100-32*j,.88,-side*.73+PI,()=>fist(0,0,1))
 label('♥',0,-129-16*j,47+18*force,P,6);break
 case 'duck':
 for(let side of [-1,1])pic('duck',side*d,18+68*side*v,.56,.43*v)
 pic('duck',sw*28,-18*j,1.27+force*.23+.32*(1-ease(t*3)),.21*v)
 break
 case 'bot':
 if(rank||t>.45)for(let side of [-1,1])bot(side*d,30,.55,localBeat+.5,force)
 bot(0,10,1.12,localBeat,force);break
 case 'wood':
 at(d*.49,-6,1,.1*force,()=>{
 plate(0,0,83,291,'#be6d37',8)
 for(let m=-1;m<=1;m++){let x=m===0?1:-1;line(K,29,0,m*68,x*90,m*68-20);line('#ffd27f',15,0,m*68,x*90,m*68-20)}
 })
 bot(-d*.55,10,.82,localBeat,force)
 if(force>.12)label('啪！',0,-82,48+force*28,F,8,-.22,4)
 break
 case 'dance':
 for(let side of [-1,1])dancer(side*d,15+side*32*v,.66,.12*side,localBeat-.22,force,-1)
 dancer(0,0,1.07+.1*force,0,localBeat,force);break
 case 'hunter':{
 let z=.76+.33*Math.floor(t*4)+force*.18
 pic('hunter',0,22,z,.04*v);reticle(0,-9,1.46-.68*t);break}
 case 'test':
 for(let side of [-1,1])label('?',side*d,-68*v*side,98,Y,9,.25*v)
 pic('test',0,-42,1.07+.09*force,.12*v)
 at(0,104,1,-.04,()=>{plate(0,0,229,61,K);label(['S B T I','？ ？ ？','S B T I','？ ？ ？'][Math.floor(t*4)],0,1,30,F)})
 break
 case 'claw':
 pic('claw',0,0,1.1+force*.15,.16*v)
 for(let side of [-1,1])at(side*d,-58+35*v*side,.73+.35*force,.3*side,()=>{circle(0,0,43,Y,6);label('¥',0,3,47,K)})
 break
 case 'token':
 at(0,0,1,.06*v,()=>{
 plate(0,0,350,239,F,8);plate(0,-97,350,52,K);label('TOKEN   余额',0,-94,25,F)
 let left=max(0,1-t*1.52)
 label(Math.ceil(9999*left).toLocaleString('en-US'),0,5,left?78:109,left?K:P)
 plate(0,80,292,27,K);if(left>0){a.fillStyle=P;a.fillRect(-140,73,280*left,14)}
 if(!left)label('已用完',81,33,32,P,3,-.25)
 });break
 default:bonusShot(id,t,localBeat,b,dx,kick,amp,rank)
 }
}
function scene(b){
 let list=acts[i],marks=cuts
 let index=min(marks.length-2,max(0,marks.findLastIndex(x=>x<=b))),key=index>=list.length&&filmScenes[tracks[i].id]?1+(index-1)%(list.length-1):index%list.length
 let [id,name,color]=list[key],local=b-marks[index],remain=(marks[index+1]??b+1)-b
 let t=cl(local/(local+remain)),enter=1-ease(local*2.7),exit=ease(1-remain*2.6)
 let h=(1-b%1)**4,kick=soft?0:max(cuePower(b),h*.6),amp=auto?cuePower(b):cl(1-(b-hit)*2.4)
 let rank=auto?2:level
 const mono=id==='dance'||id==='hunter'
 background(i,b,kick,false,mono?(id==='dance'?'#d6d6d6':'#666666'):color)
 let s=min(H/650,W/(tall?452:850))
 let dx=tall?148:276,way=key%3
 if(id==='hunter')enter=0
 if(id==='dance')exit=0
 let x=way===0?enter:way===1?-enter:0
 if(!soft)x-=exit
 at(W/2+(soft?0:x*W*.88),H*.428,s*(soft?1:1+.06*kick+.06*amp-(way===2?.83*enter:0)),soft?0:(exit-enter)*.38,()=>{
 if(!mono)for(let side of [-1,1]){sparkle(side*dx,110*side+15*sin(b),.77+.23*kick,.25);bolt(dx*side,-99*side,.88,.36*side)}
 shot(id,min(.999,t),local,b,dx,kick,amp,rank)
 if(amp>0&&!auto&&!soft)for(let k=0;k<7;k++)sparkle(199*cos(tau*k/7),166*sin(tau*k/7),amp*.6,.2,Y)
 })
 if(b<limit)at(W/2,H*.745,s*(1+.046*kick),-.065,()=>{
 a.globalAlpha=cl(1-exit)
 if(id==='token'){
 let push=ease((t-.3)/.32),slash=ease((t-.15)/.24)
 at(0,0,tall?.79:1,0,()=>{
 label('Token',-61-64*push,0,52,F,9,0,5)
 label('归零',88+69*push,0,58,Y,9,0,5)
 if(slash)line(P,9,-142-64*push,20,-142-64*push+165*slash,20-44*slash)
 if(push)at(90-74*push,0,push,0,()=>label('词元',0,0,58,Y,9,0,5),1)
 })
 }else label(name,0,0,min(74,(tall?358:710)/(id==='claw'?8:name.length)),Y,11,0,7)
 })
 hud(b,h,amp)
}

asset('hunter',g(0,12,1.04,p('M-103 107L-81 45 -28 27H29L89 43 105 107Z','#141f26')+r(-69,-101,138,150,skin,51)+p('M-70-56Q-73-151 12-126Q89-130 70-46L20-77 -35-60 -24-77Z',ink)+p('M-51-34L-12-23M14-23L52-34M-13 16H15')+c(-30,-15,9)+c(30,-15,9)+c(-28,-15,3,ink)+c(28,-15,3,ink)+p('M0-13L-6 1H4')+p('M47 0q-14 24 0 23Q59 20 47 0',mint)))
// Each target is a player input measured from the audio start, in beats.
const baseCharts=[
 [2,3,4,5,6,6.5,8,9,10,12,12.5,13,14,14.5,16,17,18,18.5,20,21,22,22.5,24,25,26,26.5,28,29,30,30.5],
 [2,4,5,6,8,9,9.5,10,12,13,13.5,14,16,16.5,17,18,20,20.5,21,22,24,25,25.5,26,28,28.5,29,30],
 [2,3,3.5,4,5,5.5,6,8,9,10,10.5,12,13,14,16,17,17.5,18,19,20,21,21.5,22,24,24.5,25,26,27,28,29,29.5,30]
]
const windowB=.225
function cuePower(b){
 let n=charts[i].findLast(x=>x<=b)
 return n===undefined?0:cl(1-(b-n)*2.75)**2
}
function plate(x,y,w,h,f,stroke=5){
 a.beginPath();a.roundRect(x-w/2,y-h/2,w,h,12);paint(f,stroke)
}
function calendar(b){
 let sign=b<2&&showMonth?tracks[i].month-1:-1
 if(sign<0)return
 let t=b<2?1-ease((b-1.2)/.8):ease((b-limit+1.6)/1.6)
 a.save();a.globalAlpha=t*.58;a.fillStyle=K;a.fillRect(0,0,W,H);a.restore()
 let scale=min(W/480,H/620)
 at(W/2,H*.42,scale*(soft?1:.66+.34*t),soft?0:(1-t)*.32-.075,()=>{
 a.globalAlpha=t
 plate(6,8,318,210,K);plate(0,0,318,210,F)
 plate(0,-78,318,59,P)
 for(let d of [-1,1])line(K,12,d*104,-122,d*104,-94)
 label((b<2?'2 0 2 6    /    ':'下个月    /    ')+'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ')[sign],0,-76,23,F,3)
 label((sign+1)+' 月',0,17,92,K)
 label(monthNames[sign],0,80,24,K)
 })
}
function bot(x,y,z,b,power){
 at(x,y,z,.14*sin(PI*b),()=>{
 let d=Math.floor(2*b)%3===0?-1:1
 for(let side of [-1,1]){
 let v=side*d*power
 line(K,29,side*26,39,side*(59+v*30),115-max(0,v*108))
 line(F,14,side*26,39,side*(59+v*30),115-max(0,v*108))
 }
 plate(0,20,114,96,'#ff563d',8);label('武',0,26,49,F,4)
 line(K,9,0,-104,0,-145);circle(0,-145,11,P,6)
 plate(0,-67,168,110,F,8);plate(0,-65,143,70,K)
 for(let side of [-1,1]){
 line(T,10,side*41,-77,side*22,-67)
 let m=side===d?power:0
 line(K,24,side*49,5,side*(89+44*m),29-75*m)
 circle(side*(89+44*m),29-75*m,29+35*m,P,8)
 }
 })
}
function reticle(x,y,z){
 at(x,y,z,0,()=>{
 circle(0,0,112,null,5,P)
 for(let k=0;k<4;k++){a.rotate(PI/2);line(P,7,92,0,143,0)}
 })
}
function hud(b,h,amp){
 calendar(b)
 let unit=min(1.3,H/660,W/400)
 at(W/2,H*.89,unit,0,()=>{
 if(intro){label('♫    STORM    /    引子',0,21,16,F,5);return}
 let notes=charts[i].filter(n=>n<limit&&n>=b-windowB&&!hits.has(n))
 let next=notes[0],double=next!=null&&next%1===0&&notes[1]-next===.5
 plate(0,0,355,40,K,2)
 for(let k=1;k<=4;k++)circle((k-b%1)*65-101,0,2,'#bcb3cb')
 circle(-101,0,27+4*h,F,5);circle(-101,0,17,amp?T:K)
 for(let n of notes){
 let x=-101+(n-b)*65
 if(x>164)break
 let strong=n%4===0
 circle(x,0,strong?14:11,n%1?P:strong?Y:F,2)
 if(strong)label('★',x,1,15,K)
 }
 label('×'+combo,-146,0,16,F)
 let text=b<1.8?'圆点入圈时轻点屏幕或按空格':b-attempt<.42?(good?'正好！':'等圆点入圈'):next==null?'收势':next-b>1.2?'停一拍':double?'连点两下':next%1?'再点一下':next%4===0?'★ 重拍':'轻点'
 if(locked&&b>=limit-8&&b<limit-7)text='★ 同频成功 ★'
 label(text,0,47,18,F,5)
 })
 a.fillStyle=K;a.fillRect(0,H-7,W,7);a.fillStyle=Y;a.fillRect(0,H-7,W*cl(b/limit),7)
}
function inkShape(d,f,w=6,k=K){
 const path=new Path2D(d)
 if(f){a.fillStyle=f;a.fill(path)}
 if(w){a.lineWidth=w;a.strokeStyle=k;a.stroke(path)}
}
function oval(x,y,w,h,f,stroke=0,r=0){
 a.beginPath();a.ellipse(x,y,w,h,r,0,tau);paint(f,stroke)
}
function wash(y1,y2,...colors){
 let g=a.createLinearGradient(0,y1,0,y2)
 colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g
}
// Head leads the neck. Each foot stays planted during the other foot's swing.
function pigeon(x,y,z,r,n,jump=0,face=1,phase=0){
 const swing=soft?0:sin(phase*PI),snap=soft?0:Math.tanh(3*sin(phase*PI-.32)),bob=soft?0:abs(swing)
 const shift=18*snap,headX=shift+16*sin(phase*PI+.5)+13,headY=-94-21*n+15*bob
 at(x,y,z*face,r*.52,()=>{
 oval(0,150,88-10*bob,12,'#29173843')
 for(let d of [-1,1]){
 let lift=max(0,d*swing),foot=d*(35+23*lift),fy=143-36*lift
 line(K,16,shift+30*d,88,foot,fy,foot+17,fy+3)
 line('#ff87a3',8,shift+30*d,88,foot,fy,foot+17,fy+3)
 line(K,7,foot,fy,foot-10,fy+7)
 }
 at(shift,-jump*.53,1,.07*swing,()=>{
 for(let d of [-1,1])at(62*d,39,d,-d*(.15+.46*swing+.35*n),()=>{
 inkShape('M-14 0 Q48 42 85 -33 L103 -64 Q119 -32 103 3 Q121 1 104 24 Q106 36 78 42 Q20 65 -14 23Z',wash(-35,52,'#435996','#99cfff'))
 inkShape('M73 -13 L103 -64 Q116 -39 107 -14 L99 4Z','#253360',3)
 line('#314883',7,64,7,89,19);line('#314883',6,53,18,70,29)
 },1)
 inkShape('M-53 -27 C-117 38 -88 111 -12 115 C70 126 118 56 53 -33 Q0 -71 -53 -27Z',wash(-34,116,'#354b96','#618edb','#bddcff'),7)
 inkShape('M-46 85 Q-24 101 1 93 Q29 102 51 78 Q9 131 -46 85','#d9eaff',0)
 })
 let hx=headX,hy=headY-jump*.5
 inkShape('M'+(hx-43)+' '+hy+' Q'+(hx-50)+' '+(hy+36)+' '+(shift-59)+' 0 Q'+shift+' 69 '+(shift+57)+' -2 Q'+(hx+40)+' '+(hy+28)+' '+(hx+42)+' '+hy+' Q'+hx+' '+(hy-46)+' '+(hx-43)+' '+hy,wash(hy,42,'#34417b','#30235d','#225078'),6)
 at(shift,3,1,.1*swing,()=>{
 inkShape('M-47 -23 Q-6 4 40 -25 Q-3 16 -47 -23','#7554b1',0)
 inkShape('M-37 -6 Q1 19 39 -7 Q0 40 -37 -6','#3ab4bc',0)
 })
 at(hx,hy,1,.2*snap,()=>{
 inkShape('M-44 13 C-58 -69 33 -74 44 -16 L42 13 Q-5 37 -44 13',wash(-60,25,'#3c5295','#24234e'),0)
 inkShape('M-44 6 C-58 -69 33 -74 44 -16 L42 9',null,6)
 for(let d of [-1,1]){
 let xx=d===1?32:-17,yy=d===1?-13:-10,rr=d===1?15:21
 circle(xx,yy,rr,'#ffbd39',4);circle(xx+3,yy-1,rr*.69,K);circle(xx+6,yy-6,3.9,F)
 }
 at(13,9,1,0,()=>{poly('#ef7891',4,-8,2,20,5,4,12+n*12);inkShape('M-10 2 Q-2 -16 22 3 L4 8Z','#9da8ce',4);oval(0,-3,7,4,F)})
 })
 },z)
}
function chubby(t,l,kick,amp){
 const v=sin(l*PI),p=max(kick,amp),b=abs(v),honey='#ffcd22'
 oval(0,154,127,14,'#69263c30')
 at(7,4-6*b,1+.06*p,-.06*v,()=>{
 inkShape('M62 93 Q122 105 147 44 Q166 23 161 69 Q153 147 60 140Z',honey)
 for(let d of [-1,1])oval(d*55,135,46,18,honey,6,d*.06)
 inkShape('M-64 -48 C-101 -8 -147 132 -29 144 C110 165 140 77 73 -47 Q19 -98 -64 -48Z',wash(-50,150,'#ffde36','#ffbb11','#ec8b19'),7)
 oval(-13,68,81+3*p,73,wash(-3,142,'#fff6a7','#ffdb59'))
 for(let d of [-1,1])at(d*78,8,d,-.27*d*b,()=>{
 inkShape('M-9 -13 C25 14 18 46 -34 52 Q-61 46 -37 26 L-21 7',wash(-10,52,'#ffd32a','#ffb017'),5)
 },1)
 at(-18+7*v,-60+10*p,1,-.13-.14*v,()=>{
 for(let d of [-1,1])at(d*32,-41,1,d*(.37+.13*v),()=>{
 oval(0,-34,19,49,honey,6);oval(1,-41,8,29,'#ff9844')
 })
 inkShape('M-68 -25 Q-54 -76 4 -62 Q64 -57 69 9 Q77 72 -26 68 Q-108 75 -98 24 Q-94 9 -68 -25Z',wash(-64,70,'#ffe847','#ffc20d'),6)
 for(let d of [-1,1]){
 let ex=d*29-13
 oval(ex,-12,16,20,F,3);oval(ex+2,-10,10,13,'#492515');circle(ex+5,-15,4,'white')
 }
 oval(-66,28,29,23,wash(4,52,'#a43913','#601b0a'),4,-.22)
 oval(-74,19,8,4,'#e37640',0,-.4)
 oval(38,22,13,7,'#ff9645')
 inkShape('M-22 43 Q-9 47 4 39',null,4,'#823413')
 })
 })
 if(t>.47)label('！',130,-112-13*p,65,F,7,.22)
}


/* 三月镜头：嘉琪摇 × 柳宗元接力，Token 被划掉并归零。 */
function marchScaleText(str,x,y,s,fill,stroke,sx,rot=0){
 a.save();a.translate(x,y);a.rotate(rot);a.scale(sx,1);label(str,0,0,s,fill,stroke);a.restore()
}
function marchCheckerFloor(y,phase,alpha=1){
 a.save();a.globalAlpha=alpha
 a.beginPath();a.roundRect(-166,y-13,332,26,8);a.fillStyle=K;a.fill()
 a.save();a.beginPath();a.roundRect(-158,y-8,316,16,4);a.clip()
 let crawl=((phase%1)+1)%1*28
 for(let n=-7;n<=7;n++){
  let x=n*28-158+crawl
  a.fillStyle=(n+(Math.floor(phase)%2)+20)%2?F:'#343047'
  a.fillRect(x,y-9,29,18)
 }
 a.restore();a.restore()
}
function marchPassOrb(x,y,p,ax,ay,bx,by,curve=44){
 for(let n=1;n<=5;n++){
  let q=max(0,p-n*.05),tx=ax+(bx-ax)*q,ty=ay+(by-ay)*q-curve*sin(q*PI)
  circle(tx,ty,max(1,8-n*1.15),n%2?Y:F,n>3?2:0)
 }
 circle(x,y,14, Y,5)
 circle(x,y,8,F,2)
 a.save();a.globalAlpha=.38;circle(x,y,25,null,4,F);a.restore()
}
function marchFocusCorners(x,y,w,h,z=1,rot=0,color=P){
 at(x,y,z,rot,()=>{
  let hw=w/2,hh=h/2,q=min(w,h)*.18
  for(let sx of [-1,1])for(let sy of [-1,1])line(color,5,sx*hw,sy*(hh-q),sx*hw,sy*hh,sx*(hw-q),sy*hh)
 })
}
function marchTokenSpark(x,y,p,i,color=P){
 let ang=i*2.39996+.3,r=32+p*68
 let px=x+cos(ang)*r,py=y+sin(ang)*r*.72
 at(px,py,.35+.65*(1-p),ang+.7*p,()=>poly(i%2?color:Y,3,0,-11,6,-2,0,12,-6,2))
}

function marchShot(id,t,localBeat,b,dx,kick,amp,rank){
 let marchJ=abs(sin(localBeat*PI)),marchV=sin(localBeat*PI)
 let marchPower=max(kick,amp),marchR=cl((rank||0)*.18),marchD=min(dx,182)
 switch(id){
 case'dance':{
  let hand=ease(cl((t-.45)/.23)),leave=ease(cl((t-.75)/.22)),arrive=cl((t-.46)/.25)
  let slide=ease(cl((t-.70)/.21))
  let jx=0,jz=1.08+.1*marchPower
  marchCheckerFloor(151,localBeat,.72+.18*hand)
  // 黑白节拍板向两侧让开，人物始终压在舞台前面。
  a.save();a.globalAlpha=.16+.12*marchPower
  for(let s of [-1,1])for(let n=0;n<4;n++){
   let x=s*(118+n*29+17*marchJ),y=-108+n*27+sin(localBeat*PI+s)*12
   poly((n+s)%2?F:K,4,x,y,x+s*46,y-12,x+s*55,y+15,x+s*8,y+30)
  }
  a.restore()
  let sideExit=ease(cl((t-.4)/.2))
  for(let s of [-1,1]){
   let sideLeave=sideExit*290
   dancer(s*(min(marchD,112)+sideLeave),18+s*29*marchV,.65,.13*s,localBeat-.22,marchPower,-s)
  }
  // 嘉琪主舞：保持 V3 的舞者造型，摇到交棒点再侧身让出画面。
  at(jx,2-15*marchJ+5*marchPower,jz,.13*marchV*(1-leave),()=>dancer(0,0,1,0,localBeat,marchPower,1),jz)
  if(t<.54&&marchPower>.17)sparkle(marchV*112,-107-marchJ*10,.56+.25*marchPower,.18*marchV,Y)
  break
 }
 case'hunter':{
  let jIn=ease(cl(t/.23)),jOut=ease(cl((t-.27)/.14))
  let hIn=ease(cl(t/.23)),hCenter=ease(cl((t-.275)/.2))
  let jx=-103-245*jOut
  let hBase=83*(1-hCenter)
  let zoom=ease(cl((t-.2)/.66))
  let hz=.72+.48*zoom+.09*marchPower+.04*marchJ
  let px=hBase+(sin(localBeat*PI*8)*9+sin(localBeat*PI*17)*4)*(0.22+.78*cl(t*1.25))*(1+marchPower*.45+.3*marchR)
  let py=(cos(localBeat*PI*7)*7+sin(localBeat*PI*15)*3)*(0.2+.8*cl(t*1.3))*(1+marchPower*.4+.25*marchR)
  let tilt=(.08+.23*cl(t*1.4))*marchV+.035*marchR*sin(localBeat*PI*4)
  // 速度线从四周收束，给“追踪变焦”明确方向。
  a.save();a.globalAlpha=.34+.18*marchPower
  for(let n=0;n<12;n++){
   let a0=n*tau/12+.12*marchV,r0=126+14*sin(n*2.1+localBeat*PI),r1=r0+42+30*zoom
   line(n%3===0?Y:n%3===1?F:K,5,cos(a0)*r0,sin(a0)*r0*.76,cos(a0)*r1,sin(a0)*r1*.76)
  }
  a.restore()
  let orbRaw=1,handoff=cl(orbRaw)
  if(t<.44){
   a.save();a.globalAlpha=1-cl(jOut)
   at(jx,8-12*marchJ,.7+.04*marchPower,.1*marchV,()=>dancer(0,0,1,0,localBeat,marchPower,1),.74)
   reticle(jx-12,10,1.02-.12*handoff)
   a.restore()
  }
  // 重影跟随重拍，接过节拍后再滑回画面中央，主体保持 V3 造型。
  let ghost=3+Math.round(marchPower*2+marchR)
  for(let n=ghost;n>=1;n--){
   a.save();a.globalAlpha=.045+.035*(ghost-n+1)
   pic('hunter',px-n*12*(1+marchPower),18+py+n*4*n*Math.sign(marchV||1),hz*(1-n*.018),tilt-n*.018*marchV)
   a.restore()
  }
  pic('hunter',px,18+py,hz,tilt)
  reticle(px,6+py,1.3-.34*zoom+.07*marchJ)
  marchFocusCorners(px,9+py,354+.08*260*zoom,306+.08*260*zoom,1,.012*marchV,P)
  if(orbRaw>0&&orbRaw<1){
   let ax=jx+34,ay=-46,bx=px-34,by=-18
   let ox=ax+(bx-ax)*handoff,oy=ay+(by-ay)*handoff-48*sin(handoff*PI)
   marchPassOrb(ox,oy,handoff,ax,ay,bx,by,48)
  }
  // 镜头 HUD 固定在左上，不抢脸，也不落进底部标题区。
  plate(-119,-151,86,31,K,4)
  circle(-148,-151,5,t>.08||localBeat%1<.5?P:'#652c43',2)
  label(t>.8?'LOCK':'ZOOM',-119,-151,17,Y)
  if(t>.76){
   let lock=ease(cl((t-.76)/.14))
   a.save();a.globalAlpha=lock
   plate(116,-150,112,34,Y,4);label('柳宗元 · 摇',116,-150,16.5,K)
   a.restore()
  }
  break
 }
 case'token':{
  let push=ease(cl((t-.31)/.28)),wordIn=ease(cl((t-.34)/.3)),wordPop=cl((t-.36)/.16)
  let slash=ease(cl((t-.16)/.34)),left=max(0,1-cl(t/.72))
  let amount=Math.ceil(9999*left),zero=ease(cl((t-.72)/.08)),held=cl((t-.8)/.1)
  let beatShake=(t>.68?sin(localBeat*PI*4)*(1-cl((t-.7)/.22)):0)
  let cx=beatShake*5*(1-marchR*.3),cy=8*marchJ*marchPower+beatShake*3
  let spin=.018*marchV+.035*beatShake*marchPower
  at(cx,cy,1+.045*marchPower-.025*held,spin,()=>{
   plate(7,9,350,239,K,8)
   plate(0,0,350,239,F,8)
   plate(0,-96,350,54,K,0)
   // 余额从标题滑到金额旁，给“词元”挤进标题栏腾位置。
   a.save();a.globalAlpha=1-.28*push
   label('余额',92-160*push,-96+48*push,22-4*push,Y)
   a.restore()
   marchScaleText('TOKEN',-61-27*push,-96,27,F,0,1-.1*push)
   // 红斜线从左下扫向右上，划完整后保留到结算。
   if(slash>0){
    let ex=-149+143*slash,ey=-79-28*slash
    line(K,12,-149,-79,ex,ey)
    line(P,7,-149,-79,ex,ey)
    if(slash<1)circle(ex,ey,8,F,3)
   }
   // “词元”压扁后从右边挤进标题栏，再回弹到正常字宽。
   let squeeze=.22+.78*wordIn+.12*sin(wordPop*PI)*(1-wordPop)
   let wx=176-92*wordIn
   if(wordIn>0)marchScaleText('词元',wx,-96,31,Y,0,squeeze,.035*sin(wordIn*PI))
   // 余额数字与进度条同步递减；归零后数字移到左侧，右侧给结论腾位。
   let ax=-52*zero,as=80+5*wordPop+12*zero
   label(amount?amount.toLocaleString('en-US'):'0',ax,8,as,left?K:P,left?0:5,-.025*zero)
   plate(0,83,292,27,K,4)
   if(left>0){
    a.fillStyle=P;a.fillRect(-140,74,280*left,18)
    a.fillStyle=F;a.fillRect(-140,74,min(24,280*left),18)
   }
   if(zero>0){
    let stamp=ease(zero),bs=1+.22*sin(cl(zero*1.25)*PI)
    at(82,7,bs,-.035,()=>{
     a.save();a.globalAlpha=stamp
     plate(0,0,142,61,P,6)
     label('词元归零',0,2,29+3*held,F,3)
     a.restore()
    })
   }
   if(held>0)for(let n=0;n<8+Math.round(marchR*4);n++)marchTokenSpark(82,7,cl(held*.72+n*.012),n,n%3?P:Y)
  })
  if(t>.68&&marchPower>.12){
   let q=cl((t-.68)/.2)
   a.save();a.globalAlpha=(1-q)*.75
   for(let n=0;n<7;n++)sparkle(cos(n*tau/7+.4)*162,sin(n*tau/7+.4)*112,0.38+.25*marchPower,n*.3,Y)
   a.restore()
  }
  break
 }
 }
}


/* 4 月限定镜头：原创警装威龙嘉豪、满改 M14 摸金、搞笑大刀盾。 */
const aprilActs=[
 ['jiahaoHello','威龙嘉豪','#ff9c7c'],
 ['m14','满改M14 · 摸金','#ffd05a'],
 ['blade','我的刀盾','#76d4c2']
]

function aprilRR(x,y,w,h,r,fill,stroke=6,strokeColor=K){
 a.beginPath();a.roundRect(x-w/2,y-h/2,w,h,r);paint(fill,stroke,strokeColor)
}
function aprilPath(fill,stroke,build,strokeColor=K){
 a.beginPath();build();a.closePath();paint(fill,stroke,strokeColor)
}
function aprilEllipse(x,y,rx,ry,fill,stroke=0,strokeColor=K,rot=0){
 a.beginPath();a.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,tau);paint(fill,stroke,strokeColor)
}
function aprilLimb(x1,y1,x2,y2,width,fill,outline=10){
 line(K,width+outline,x1,y1,x2,y2);line(fill,width,x1,y1,x2,y2)
}
function aprilStar(x,y,r,fill=Y,rot=0,outline=5){
 at(x,y,1,rot,()=>{
  a.beginPath()
  for(let i=0;i<10;i++){
   let an=-PI/2+i*tau/10,rr=i%2?r*.44:r
   a.lineTo(cos(an)*rr,sin(an)*rr)
  }
  a.closePath();paint(fill,outline,K)
 })
}
function aprilBadge(txt,x,y,w,fill=Y,rot=0,scale=1){
 at(x,y,scale,rot,()=>{
  plate(5,7,w,51,K,2);plate(0,0,w,51,fill,6)
  let fs=Math.min(27,(w-20)/Math.max(1,txt.length*1.02))
  label(txt,0,1,fs,K)
 })
}
function aprilBurst(x,y,scale,n=14,color='#fff2c555',rot=0){
 at(x,y,scale,rot,()=>{
  for(let i=0;i<n;i++){
   a.save();a.rotate(tau*i/n)
   line(color,i%2?5:8,84+(i%3)*9,0,131+(i%4)*13,0)
   a.restore()
  }
 })
}
function aprilArc(x,y,r,a0,a1,color,width,alpha=1){
 a.save();a.globalAlpha=cl(alpha);a.beginPath();a.arc(x,y,r,a0,a1)
 a.strokeStyle=color;a.lineWidth=width;a.lineCap='round';a.stroke();a.restore()
}
function aprilSweat(x,y,s=1,phase=0){
 const p=cl(.55+.45*sin(phase))
 at(x,y,s,0,()=>{
  a.beginPath();a.moveTo(0,-20);a.quadraticCurveTo(17,-1,11,12)
  a.quadraticCurveTo(0,24,-11,12);a.quadraticCurveTo(-16,0,0,-20)
  a.closePath();paint('#74d9ff',5,K)
  line(F,3,-3,2,-1,10)
 })
}

function aprilJiahao(t,localBeat,b,dx,kick,amp,rank){
 let j=abs(sin(localBeat*PI)),v=sin(localBeat*PI)
 let force=max(kick,amp),pop=ease(cl(t*3.5)),pulse=.5+.5*sin(localBeat*PI*2+.6)
 let talk=cl(.24+.58*max(force*.86,.48+.52*sin(localBeat*PI*2+.7)))
 let bodyX=v*7+(1-pop)*24,bodyY=-7*j-5*force
 let bodyTilt=.035*v+.025*sin(t*tau),headNod=3*j+.02*v
 let side=min(dx,160)

 // 舞台光环与入场冲击。
 at(0,170,1,0,()=>circle(0,0,87,'#16112625'),.16)
 circle(0,-24,93+14*force,'#fff5c944',7)
 circle(0,-24,124+26*pulse,'#fff5c733',4)
 aprilBurst(0,-22,.98+6*pop,12,'#fff2c466',.15*localBeat+.08*sin(t*tau))
 for(let i=0;i<5;i++){
  let yy=92+i*14,xx=(i%2?1:-1)*(side-18-i*5)
  line('#fff5d866',5,xx,yy,xx-(i%2?38:-34),yy)
 }
 if(rank||force>.38){
  for(let i=0;i<4;i++){
   let an=localBeat*.55+i*tau/4
   sparkle(cos(an)*(126+12*force),-20+sin(an)*108,.34+.12*force,an*.4,Y)
  }
 }

 at(bodyX,bodyY,.86+.14*pop,bodyTilt,()=>{
  // 裤腿与靴子。
  for(let s of [-1,1]){
   let step=5*sin(localBeat*PI+s)*s
   aprilRR(s*27+step,123,35,74,13,'#203858',8)
   line('#4d8bc0',4,s*27+step-8,104,s*27+step-8,142)
   aprilRR(s*27+step+s*3,159,59,28,10,'#18273d',8)
   line(Y,5,s*27+step+s*3-22,160,s*27+step+s*3+21,160)
  }

  // 左臂自然抬起，给肩章和姓名牌让位。
  aprilLimb(-58,0,-86+4*force,43,29,'#2c527d',10)
  aprilLimb(-86+4*force,43,-69,76,25,'#315b87',9)
  circle(-86+4*force,43,17,'#2c527d',0)
  circle(-69,77,16,'#ffd7ae',6)

  // 笔挺的原创警装制服，没有写实人物或现成游戏皮肤元素。
  aprilPath('#2c537e',9,()=>{
   a.moveTo(-58,-18);a.quadraticCurveTo(-83,-9,-72,26)
   a.lineTo(-57,94);a.quadraticCurveTo(0,107,57,94);a.lineTo(72,26)
   a.quadraticCurveTo(83,-9,58,-18);a.quadraticCurveTo(0,-39,-58,-18)
  })
  aprilPath('#396797',4,()=>{
   a.moveTo(-53,-10);a.lineTo(-45,89);a.quadraticCurveTo(-15,96,-8,94)
   a.lineTo(-18,10);a.closePath()
  },'#396797')
  aprilRR(0,-43,30,31,10,'#ffd7ae',7)
  for(let d of [-1,1]){
   line(K,24,d*48,-16,d*38,49);line('#505864',12,d*48,-16,d*38,49)
  }
  aprilRR(0,46,118,102,12,'#303742',7)
  aprilRR(0,15,64,26,4,'#515760',4)
  label('POLICE',0,15,14,F)
  for(let d=-1;d<2;d++){
    aprilRR(35*d,63,31,49,5,'#50555b',4)
    line(K,4,35*d-13,55,35*d+13,55)
    line('#a5a7a5',3,35*d-7,44,35*d+7,44)
  }
  // 头部：短发、浓眉、大眼睛、清晰嘴型和耳麦。
  at(0,-92+headNod,1,-.035*v-bodyTilt*.35,()=>{
   for(let s of [-1,1])circle(s*63,3,13,'#ffd7ae',6)
   aprilPath('#ffd7ae',8,()=>{
    a.moveTo(-54,-34);a.bezierCurveTo(-65,-3,-59,33,-34,52)
    a.bezierCurveTo(-12,67,12,67,34,52);a.bezierCurveTo(59,33,65,-3,54,-34)
    a.bezierCurveTo(34,-66,-34,-66,-54,-34)
   })
   for(let s of [-1,1]){
    aprilEllipse(s*24,-3,14,9,F,4)
    circle(s*24+1.2,-3,5.3,K)
    circle(s*24-1,-5,2.1,F)
    line(K,8,s*42,-22,s*15,-17)
   }
   line(K,5,-2,-4,-5,10,5,12)
   // 生动嘴型不会被麦克风遮住。
   inkShape('M-19 29 Q-2 25 19 28 Q4 37 -19 29','#a86257',3)
   line('#c88167',2,-6,36,7,36)
   inkShape('M-60 -13 Q-83 -57 -50 -68 Q-66 -70 -53 -76 Q-12 -88 21 -78 Q80 -67 56 -13 L37 -46 Q8 -33 -32 -36 L-52 -10Z','#232937',6)
   inkShape('M-51 -57 Q-18 -85 29 -60 Q-13 -69 -51 -57','#495463',0)
   line('#495463',4,-34,-51,4,-55)
   at(61,3,1,-.08,()=>{
    aprilRR(0,0,27,48,11,'#2c3a54',7)
    circle(1,0,9,T,4);circle(1,0,3,K,0)
   })
   a.beginPath();a.moveTo(63,19);a.bezierCurveTo(81,47,51,52,31,39)
   a.strokeStyle=K;a.lineWidth=9;a.stroke()
   a.beginPath();a.moveTo(63,19);a.bezierCurveTo(81,47,51,52,31,39)
   a.strokeStyle=T;a.lineWidth=4;a.stroke()
   at(30,38,1,.12,()=>aprilRR(0,0,22,13,6,'#273149',4))
   circle(34,38,3.5,P,0)
  })

  // 敬礼手臂：肘、腕一起随鼓点弹动。
  let sw=6*sin(localBeat*PI*2)+4*force
  line(K,43,58,-3,97+sw,27);line(K,36,97+sw,27,79+sw*.35,-76)
  circle(97+sw,27,21,K);circle(97+sw,27,15,'#2c537e')
  line('#2c537e',31,58,-3,97+sw,27);line('#376696',24,97+sw,27,79+sw*.35,-76)
  circle(97+sw,27,16,'#2c537e',0)
  aprilRR(79+sw*.35,-76,26,20,6,'#394055',4)
  circle(75+sw*.25,-96,17,'#3d4756',6)
  line(K,4,67+sw*.25,-100,73+sw*.25,-92);line(K,4,75+sw*.25,-104,79+sw*.25,-94)
  line(K,4,82+sw*.25,-96,83+sw*.25,-86)
 })

 // 角色侧边的身份贴纸与鼓点小星。
 for(let i=0;i<3;i++){
  let an=localBeat*.8+i*tau/3
  sparkle(108*cos(an),-30+100*sin(an),.22+.1*force,an*.5,i%2?F:Y)
 }
 
 if(force>.24){label('到！',-102,-78+14*v,33+12*force,F,8,-.13,4)}
}

function aprilM14(t,localBeat,b,dx,kick,amp,rank){
 let j=abs(sin(localBeat*PI)),v=sin(localBeat*PI)
 let force=max(kick,amp),pop=ease(cl(t*3.2))
 let extract=ease(cl((t-.5)/.14)),trail=(1-pop)*30
 let rx=-1+trail,ry=5-10*j-5*force
 let rot=-.135+.035*sin(localBeat*PI/2)+.03*v+(1-pop)*.14
 let rz=.93+.018*force

 // 金圈、放射光与撤离光束。
 at(0,170,1,0,()=>circle(0,0,108,'#16112628'),.15)
 aprilBurst(-4,-6,1.34+6*pop,18,'#fff3a955',.11*localBeat)
 circle(-3,-5,112+12*force,'#fff3a955',7)
 circle(-3,-5,143+24*j,'#fff3a533',4)
 if(extract>0){
  a.save();a.globalAlpha=.16*extract
  a.fillStyle=T;a.fillRect(126,-172,39,340)
  a.fillStyle=F
  for(let i=0;i<7;i++)a.fillRect(132+((i*11+localBeat*18)%25),-160+i*48,7,24)
  a.restore()
 }

 // 持枪的双臂，先画袖子再让枪身压在前面。
 let cc=cos(rot),ss=sin(rot)
 const tr=(x,y)=>[rx+rz*(x*cc-y*ss),ry+rz*(x*ss+y*cc)]
 let gl=tr(-44,50),gr=tr(65,30)
 function arm(ax,ay,ex,ey,hx,hy,fill){
  line(K,49,ax,ay,ex,ey);line(K,44,ex,ey,hx,hy)
  circle(ex,ey,24,K)
  line(fill,34,ax,ay,ex,ey);line(fill,29,ex,ey,hx,hy)
  circle(ex,ey,17,fill,0)
  let dx=ex-hx,dy=ey-hy,len=Math.hypot(dx,dy)||1
  line(Y,11,hx+dx/len*18,hy+dy/len*18,hx+dx/len*29,hy+dy/len*29)
 }
 arm(-137,177,-92,107,gl[0]-5,gl[1]+8,'#345a7a')
 arm(139,177,104,102,gr[0]+4,gr[1]+8,'#3d647f')

 // 飘浮战利品与金币，强化“三角洲摸金”语境。
 let lf=1-ease(cl((t-.16)/.22))
 let lootBob=sin(localBeat*PI*2)*5-24*lf
 at(-126+lootBob*0,-73+lootBob,1,-.08+.04*v,()=>{
  for(let i=0;i<3;i++){
   let ox=i===0?0:i===1?18:-17,oy=i===0?0:i===1?19:-16
   poly(Y,6,ox-25,oy-11,ox+18,oy-11,ox+29,oy+12,ox-29,oy+12)
   line(F,4,ox-16,oy-6,ox+14,oy-6)
   label('金',ox,oy+1,16,K)
  }
  sparkle(-34,-21,.32,.3*localBeat,Y)
 })
 at(136,78+lootBob*.8,1,.55+.09*v,()=>{
  poly('#ff4b6d',7,0,-30,28,-7,18,27,0,42,-19,28,-29,-7)
  poly('#ff9ba7',0,0,-22,12,-6,-8,22,-13,-5)
  poly('#d82f59',0,0,28,12,-6,-8,22)
  line(F,3,0,-17,0,25)
 })
 label('大红',139,118+4*v,19,F,6,-.07,3)
 for(let i=0;i<4+(rank?2:0);i++){
  let an=localBeat*.75+i*1.71,rr=118+18*(i%2)
  at(cos(an)*rr*.74,sin(an)*rr*.62-3,.52,an*.7,()=>{
   circle(0,0,14,Y,4);aprilStar(0,0,7,F,0,0)
  })
 }

 // 满改 M14：战术枪托、6×瞄具、全导轨、斜握把、激光灯、扩容弯匣、双脚架和消音器。
 at(rx,ry,rz,rot,()=>{
  // 枪托与贴腮垫。
  aprilRR(-158,5,17,54,7,'#202b43',8)
  aprilPath('#364564',8,()=>{
   a.moveTo(-150,-18);a.quadraticCurveTo(-126,-24,-103,-18)
   a.lineTo(-87,-12);a.lineTo(-87,28);a.quadraticCurveTo(-115,40,-150,32);a.closePath()
  })
  aprilRR(-125,-13,49,20,8,Y,5)
  aprilRR(-131,10,33,13,6,'#172239',4)
  line(T,5,-144,21,-106,19)
  circle(-151,31,6,T,4)

  // 机匣、金色导轨、铭牌与拉机柄。
  aprilRR(-26,1,131,56,13,'#293650',8)
  aprilRR(-46,1,62,36,9,F,5)
  label('M14',-47,3,22,'#24314d')
  circle(13,0,8,Y,4);circle(13,0,3,K,0)
  line(Y,5,-86,-20,33,-20);line(Y,4,-83,23,31,23)
  aprilRR(-45,-31,130,10,4,'#1c2740',5)
  for(let i=0;i<11;i++)line('#657898',3,-98+i*11,-34,-98+i*11,-28)

  // 护木、散热槽、下导轨与前握把。
  aprilRR(82,-3,99,35,10,'#344460',8)
  aprilRR(57,0,28,17,6,T,4)
  aprilRR(91,0,36,17,6,'#5b6c8d',4)
  for(let i=0;i<3;i++)line('#1e2a44',4,82+i*9,-3,86+i*9,5)
  aprilRR(124,0,19,17,6,Y,4)
  aprilRR(82,-23,99,10,4,'#1c2740',5)
  for(let i=0;i<9;i++)line('#657898',3,44+i*10,-27,44+i*10,-20)
  line(K,12,39,15,135,15);line(Y,5,43,15,131,15)
  aprilEllipse(68,35,14,21,'#293650',7,K,-.3)
  line(T,5,66,24,61,43)

  // 激光灯、斜握把、折叠双脚架。
  aprilRR(26,19,39,21,7,'#1f2a43',6)
  circle(41,19,6,P,3);circle(41,19,2.5,F,0)
  aprilPath('#283650',7,()=>{
   a.moveTo(51,10);a.lineTo(70,10);a.lineTo(78,28);a.lineTo(55,53)
   a.lineTo(42,49);a.lineTo(58,25);a.lineTo(44,24);a.closePath()
  })
  line(T,5,55,18,49,43)
  line(K,9,100,11,142,26);line('#7f8ea9',4,100,11,142,26)
  line(K,8,104,11,132,37);line('#7f8ea9',3,104,11,132,37)

  // 枪管、消音器、金色束环。
  line(K,18,126,-4,153,-4);line('#8998b3',9,126,-4,153,-4)
  aprilRR(155,-4,34,25,9,'#202b43',8)
  line(Y,5,145,-4,145,6);line(Y,5,163,-4,163,6)
  aprilEllipse(172,-4,4,8,'#0d1322',0)

  // 6× 长瞄、前后镜圈、调节旋钮和镜片高光。
  aprilRR(-43,-42,16,25,5,'#1b253c',5);aprilRR(20,-42,16,25,5,'#1b253c',5)
  aprilRR(-9,-58,102,25,12,'#445477',8)
  aprilRR(-63,-58,27,34,10,'#24314c',7)
  aprilRR(51,-58,31,38,10,'#24314c',7)
  aprilEllipse(-63,-58,6,11,T,3,K)
  aprilEllipse(63,-58,5,12,'#a1f3e8',4,K)
  line(F,4,-36,-66,26,-66)
  aprilRR(-13,-76,19,16,5,Y,5);aprilRR(-13,-41,18,13,5,'#5b6c8d',4)
  circle(54,-72,5,Y,3)

  // 握把、扳机护圈与扩容弹匣。
  aprilPath('#1f2a42',7,()=>{
   a.moveTo(-45,22);a.lineTo(-28,22);a.lineTo(-31,56);a.lineTo(-48,63)
   a.lineTo(-59,53);a.lineTo(-49,26);a.closePath()
  })
  a.beginPath();a.moveTo(-10,24);a.quadraticCurveTo(-3,47,17,31)
  a.strokeStyle=K;a.lineWidth=8;a.stroke()
  a.beginPath();a.moveTo(-10,24);a.quadraticCurveTo(-3,47,17,31)
  a.strokeStyle='#8291ac';a.lineWidth=4;a.stroke()
  aprilPath('#1e2940',8,()=>{
   a.moveTo(-30,23);a.lineTo(1,23);a.quadraticCurveTo(11,45,7,70)
   a.quadraticCurveTo(-8,84,-25,70);a.quadraticCurveTo(-38,47,-30,23);a.closePath()
  })
  line(Y,5,-30,43,6,43);line(Y,5,-28,59,5,59)
  line(F,4,-21,33,-16,65)

  // 双战术手套扣住握把与前握把。
  at(-46,48,1,-.18,()=>{
   aprilRR(0,0,37,44,13,'#ffbd93',7)
   aprilRR(0,-10,31,16,6,Y,4)
   for(let i=-1;i<=1;i++)line(K,4,i*10,3,i*10,17)
   line(K,4,12,5,20,12)
  })
  at(63,34,1,.26,()=>{
   aprilRR(0,0,35,41,12,'#ffbd93',7)
   aprilRR(0,-9,29,15,6,T,4)
   for(let i=-1;i<=1;i++)line(K,4,i*9,2,i*9,16)
  })
 })

 // 抛壳与摸金撤离提示。
 if(t>.12){
  let u=(localBeat*2)%1,cx=8+u*58,cy=-35-u*58+u*u*88
  at(cx,cy,.72,localBeat*4+t*tau,()=>{
   aprilRR(0,0,25,10,4,Y,4);line(F,2,-7,-1,6,-1)
  })
 }
 if(extract>0){
  at(113,-137,extract*(.88+.12*force),.045,()=>{
   aprilBadge('撤离成功',0,0,128,T,0,1)
   sparkle(-53,-24,.34,-.35+.2*v,F)
  })
 }
 aprilBadge('三角洲 · 摸金',-88,-139,168,Y,-.045,.91+.03*force)
}

function aprilShot(id,t,localBeat,b,dx,kick,amp,rank){
 a.lineCap='round';a.lineJoin='round'
 if(id==='jiahaoHello')aprilJiahao(t,localBeat,b,dx,kick,amp,rank)
 else if(id==='m14')aprilM14(t,localBeat,b,dx,kick,amp,rank)
 else if(id==='blade')mosaicGear(localBeat,kick)
 else return false
 return true
}



/* 秋季限定镜头：
 * stormTrophySmash：主唱全开麦，周围六人疯狂扭动。
 * teaGeneralShake：来杯好茶，双手摇一摇；只写 V3 画布闭包内可用的内容。
 */
function auRP(x,y,w,h,r,fill,stroke=6,strokeColor=K){
 a.beginPath();a.roundRect(x-w/2,y-h/2,w,h,r);paint(fill,stroke,strokeColor)
}
function auEllipse(x,y,rx,ry,fill,stroke=0,strokeColor=K,rot=0){
 a.beginPath();a.ellipse(x,y,abs(rx),abs(ry),rot,0,tau);paint(fill,stroke,strokeColor)
}
function auLimb(x1,y1,x2,y2,width,fill,outline=9){
 line(K,width+outline,x1,y1,x2,y2);line(fill,width,x1,y1,x2,y2)
}
function auArc(x,y,r,a0,a1,color,width,alpha=1){
 a.save();a.globalAlpha*=cl(alpha);a.beginPath();a.arc(x,y,r,a0,a1)
 a.strokeStyle=color;a.lineWidth=width;a.lineCap='round';a.stroke();a.restore()
}
function auBadge(txt,x,y,w,fill=Y,rot=0,scale=1){
 at(x,y,scale,rot,()=>{
  plate(5,7,w,49,K,2);plate(0,0,w,49,fill,6)
  let fs=min(26,(w-18)/max(1,txt.length*1.02))
  label(txt,0,1,fs,K)
 })
}
function auDiamond(x,y,s,fill,rot=0,outline=4){
 at(x,y,s,rot,()=>poly(fill,outline,0,-14,12,0,0,14,-12,0))
}
function auDroplet(x,y,s,fill,rot=0,outline=5){
 at(x,y,s,rot,()=>{
  a.beginPath();a.moveTo(0,-25);a.bezierCurveTo(20,-3,17,19,0,25)
  a.bezierCurveTo(-17,19,-20,-3,0,-25);a.closePath();paint(fill,outline,K)
  line(F,3,-5,-3,-4,8)
 })
}
function auLeaf(x,y,s,fill,rot=0){
 at(x,y,s,rot,()=>{
  a.beginPath();a.moveTo(-24,0);a.quadraticCurveTo(0,-22,26,0);a.quadraticCurveTo(0,22,-24,0);a.closePath();paint(fill,5,K)
  line(K,3,-15,0,17,0)
 })
}
function auNote(x,y,s,fill=F,rot=0){
 at(x,y,s,rot,()=>{
  auEllipse(-8,24,15,11,fill,5,K,-.28)
  line(K,8,-7,22,-7,-37);line(fill,4,-7,22,-7,-37)
  a.beginPath();a.moveTo(-7,-38);a.quadraticCurveTo(27,-42,34,-13)
  a.strokeStyle=K;a.lineWidth=10;a.stroke();a.strokeStyle=fill;a.lineWidth=5;a.stroke()
 })
}
function auTwister(x,y,z,phase,flip,coat,trim,pants,hair){
 let tw=sin(phase*2),sw=sin(phase),hop=abs(sw),lean=.14*tw*flip
 at(x,y-hop*11*z,z,lean,()=>{
  auEllipse(0,119,45,10,'#1713212e',0,K)
  // 夸张剪刀腿，随拍点左右甩。
  let kick=sin(phase)*18*flip
  auLimb(-14,42,-33-kick*.35,102-kick*.25,14,pants,11)
  auLimb(14,42,34+kick*.35,102+kick*.25,14,pants,11)
  auEllipse(-37-kick*.35,109-kick*.25,19,9,trim,5,K,-.18*flip)
  auEllipse(38+kick*.35,109+kick*.25,19,9,trim,5,K,.18*flip)
  // 绕腰拧转，四肢朝相反方向甩出。
  at(0,-2,1,tw*.46*flip,()=>{
   auArc(0,2,57+8*abs(tw),phase*.8,phase*.8+1.36,abs(tw)>.45?F:trim,5,.72)
   auArc(0,1,70+8*abs(tw),phase*.8+PI,phase*.8+PI+1.04,trim,4,.46)
   poly(pants,7,-38,35,38,35,48,-35,-48,-35)
   plate(0,25,82,16,trim,5)
   let armA=-.95+.92*tw*flip,armB=1.15-.85*tw*flip
   for(let [sx,sy,sd,ang,c] of [[-31,-22,-1,armA,coat],[31,-22,1,armB,trim]]){
    let ex=sx+cos(ang)*43*sd,ey=sy+sin(ang)*48
    let hx=ex+cos(ang+.55)*38*sd,hy=ey+sin(ang+.55)*38
    auLimb(sx,sy,ex,ey,12,c,10)
    auLimb(ex,ey,hx,hy,10,F,9)
    circle(hx,hy,11,F,5,K)
   }
   poly(coat,7,-43,-37,43,-37,35,28,-35,28)
   poly(F,4,-14,-37,14,-37,1,-8)
   line(K,4,0,-7,0,27)
   poly(trim,4,-36,17,36,17,33,28,-33,28)
   circle(0,-16,7,Y,4,K)
   // 头部跟着甩，发型与表情保证每人都像在放飞自我。
   let hx=-10*sin(phase*1.13+flip)*flip,hy=-62-5*abs(cos(phase))
   at(hx,hy,1+.03*abs(tw),.22*sw*flip,()=>{
    circle(0,0,31,F,7,K)
    a.beginPath();a.moveTo(-31,-5);a.quadraticCurveTo(-27,-40,6,-36)
    a.quadraticCurveTo(36,-35,31,0);a.quadraticCurveTo(15,-16,5,-20)
    a.quadraticCurveTo(-9,-7,-31,-5);a.closePath();paint(hair,6,K)
    line(K,4,-14,-3,-6+5*tw,-6);line(K,4,7,5*tw,15,-2)
    auEllipse(1+7*tw,11,8+3*abs(sw),5+3*abs(sw),'#7c2846',4,K,.18*sw)
    poly(trim,4,0,-27,14,-36,11,-23)
   })
  })
 })
}
function auStormSinger(x,y,z,r,phase,power){
 let v=sin(phase),j=abs(v),drop=.05*v+.025*sin(phase*2)
 at(x,y-j*10*z,z,r,()=>{
  auEllipse(0,138,74,13,'#17132140',0,K)
  // 双腿扎稳，唱到重拍时一起弹起。
  auLimb(-18,45,-31-5*v,116,19,'#303652',12)
  auLimb(19,45,34+5*v,116,19,'#303652',12)
  auRP(-35-5*v,126,43,20,9,Y,7)
  auRP(37+5*v,126,43,20,9,Y,7)
  // 手中的麦线先画，避免盖住外套。
  a.save();a.globalAlpha=.9;a.beginPath();a.moveTo(52,-44)
  a.bezierCurveTo(96,-12,77,39,105,79);a.bezierCurveTo(115,94,98,110,78,105)
  a.strokeStyle=K;a.lineWidth=9;a.stroke();a.strokeStyle=T;a.lineWidth=4;a.stroke();a.restore()
  at(0,0,1,drop,()=>{
   // 后侧手臂高举，另一手把麦克风送到嘴边。
   let wave=sin(phase*2+.4)
   let leX=-72-wave*7,leY=-55, lhX=-67-wave*5,lhY=-104-wave*10
   auLimb(-37,-26,leX,leY,15,'#ff6a87',11)
   auLimb(leX,leY,lhX,lhY,13,'#ff6a87',10)
   circle(lhX,lhY,14,F,6,K)
   let reX=67-wave*4,reY=-15+wave*5, rhX=48+wave*3,rhY=-49+wave*4
   auLimb(38,-27,reX,reY,15,'#ff6a87',11)
   auLimb(reX,reY,rhX,rhY,13,'#ff6a87',10)
   poly(P,8,-47,-38,47,-38,39,42,-39,42)
   poly('#fff4dd',6,-22,-38,19,-38,0,8)
   poly(F,4,-15,-36,14,-36,1,-9)
   line(K,4,1,-9,1,38)
   poly('#372f58',4,-40,24,40,24,38,39,-38,39)
   auRP(-2,31,22,17,5,Y,4)
   line(Y,5,-43,-22,-30,-20);line(Y,5,32,-21,44,-24)
   // 肩章与胸针增加舞台服质感。
   auDiamond(-39,-16,.42,Y,-.18,3)
   circle(30,-19,7,F,4,K)
   // 头颈。
   auRP(0,-45,25,29,9,'#f3b68e',6)
   auEllipse(-42,-73,10,16,'#ffd4ad',5,K,-.1)
   auEllipse(42,-73,10,16,'#ffd4ad',5,K,.1)
   circle(0,-76,41,'#ffd7b2',8,K)
   // 原创蓬松短发，不指向任何真实人物。
   a.beginPath();a.moveTo(-42,-76);a.quadraticCurveTo(-47,-116,-6,-119)
   a.quadraticCurveTo(19,-130,42,-101);a.quadraticCurveTo(49,-86,40,-67)
   a.quadraticCurveTo(24,-91,4,-91);a.quadraticCurveTo(-18,-87,-42,-76);a.closePath();paint('#27253d',7,K)
   a.beginPath();a.moveTo(-12,-109);a.quadraticCurveTo(11,-133,32,-111);a.closePath();paint('#27253d',5,K)
   // 闭眼高歌的眉眼与随拍放大的嘴型。
   line(K,5,-25,-82,-13,-79)
   line(K,5,14,-80,27,-84);line(K,4,14,-94,27,-91)
   line(K,4,-25,-95,-13,-92)
   line(K,4,-6,-76,-3,-67,7,-69)
   let open=cl(.32+.38*power+.34*abs(sin(phase*2+.3)))
   let mh=6+10*open
   auEllipse(2,-55,13+4*open,mh,'#7a2948',5,K,.05)
   if(open>.4)auEllipse(2,-52,mh*.55,3,'#ff7e96',0,K,-.05)
   line(K,3,29,-58,35,-54);line(K,3,29,-52,34,-55)
   // 小麦克风与手。
   line(K,15,50,-77,27,-43);line(T,8,50,-77,27,-43)
   circle(50,-80,14,'#f4f0e8',6,K)
   line(K,3,43,-86,57,-77);line(K,3,42,-75,55,-87)
   circle(34,-46,14,F,6,K)
   line(K,3,29,-49,38,-43)
   // 外套拉链、袖口与闪亮纽扣。
   line(F,4,-38,-34,-34,21);line(F,4,38,-34,34,21)
   for(let n=0;n<3;n++)circle(-31,-20+n*18,3.5,Y,2,K)
  })
 })
}
function autumnStorm(t,localBeat,dx,kick,amp,rank){
 let phase=localBeat*PI,v=sin(phase),j=abs(v),power=max(kick,amp),spin=localBeat*PI/2
 let span=min(max(126,dx),174),compact=dx<180
 let enter=1-ease(cl(t/.15)),finish=ease(cl((t-.84)/.16))
 // 舞台光晕、放射光束与节奏底纹。
 a.save();a.globalAlpha=.22+.1*power
 for(let n=0;n<12;n++){
  let an=n*tau/12+.06*v
  poly(n%3===0?'#fff4c955':n%3===1?'#ff7b9c44':'#4bd7c144',0,cos(an)*54,sin(an)*54,cos(an-.085)*232,sin(an-.085)*232,cos(an+.085)*232,sin(an+.085)*232)
 }
 a.restore()
 circle(0,-9,139+10*power,'#fff4bd80',8,K)
 circle(0,-9,112+8*j,'#ffe877a6',5,Y)
 auArc(0,-7,166+8*j,-.4+spin*.12,1.68+spin*.12,K,11,.34)
 auArc(0,-7,180+8*j,2.55+spin*.12,4.6+spin*.12,F,7,.38)
 // 六名伴舞：后排、两侧主舞、前景小舞者，反向大扭。
 for(let s of [-1,1]){
  let rearPhase=phase+(s<0?.9:2.25)
  auTwister(s*span*.78-enter*s*44*compact,-47+sin(rearPhase)*8,compact?.49:.55,rearPhase,-s,s<0?'#a991ff':'#ffb45e',s<0?'#fff0c9':'#ff667f','#303652',s<0?'#26233c':'#4a2e35')
 }
 for(let s of [-1,1]){
  let sidePhase=phase+(s<0?.12:1.63)
  auTwister(s*span+finish*s*58*compact,19+sin(sidePhase)*10,compact?.70:.82,sidePhase,-s,s<0?T:'#ff6d8b',s<0?'#ffe45b':'#8fe8d8','#29304b',s<0?'#27243f':'#3e2836')
 }
 for(let s of [-1,1]){
  let lowPhase=phase+PI*(s<0?1.28:.48)
  auTwister(s*span*.58-enter*s*25,105+finish*s*40,compact?.35:.43,lowPhase,-s,s<0?'#fff4dd':K,s<0?P:Y,'#2e3553',s<0?'#7d3650':'#f04e72')
 }
 auEllipse(0,119,143,20,'#241b3b35',0,K)
 // 领唱与声波。
 for(let n=0;n<3;n++){
  let rr=69+n*24+7*j
  auArc(36,-63+6*v,rr,-.72+.06*v,.72+.06*v,n%2?F:Y,7-n*.7,(.78-.16*n)*(0.64+.36*power))
 }
 auStormSinger(-3*enter*compact+v*4,-2-j*5-8*power,compact?.93:1.02,.045*v+dropStatic(phase),phase,power)
 // 高音音符绕着主唱和舞者跑。
 for(let n=0;n<8;n++){
  let an=phase*.62+n*tau/8,rr=153+(n%3)*12
  let nx=cos(an)*rr,ny=-16+sin(an)*rr*.64
  if((n+Math.floor(localBeat*2))%3!==0)auNote(nx,ny,.34+.1*power,['#fff6df',Y,P,T][n%4],-.25+.2*sin(an))
 }
 for(let n=0;n<10+n*0+Math.round((rank||0)*4);n++){
  let px=-196+((n*67+17)%392),py=-144+((n*53+13+localBeat*31)%280)
  if(n%2)auDiamond(px,py,.24+.09*power,n%3?F:Y,n*.37+spin*.2,3)
  else sparkle(px,py,.25+.12*power,n*.4,n%4?Y:F)
 }
 // 呼应重拍的舞台标签。
 auBadge('全开麦！',-span*.72,-143,146,Y,-.07+.015*v,.9+.03*power)
 auBadge('全员扭起来',span*.68,126,164,F,.055-.018*v,.84+.025*j)
 if(power>.28){
  a.save();a.globalAlpha=.35+.42*power
  for(let s of [-1,1])for(let n=0;n<3;n++)line(n%2?F:Y,6,s*(104+n*14+8*j),-93-n*16+10*v,s*(138+n*14),-99-n*16+10*v)
  a.restore()
 }
}
// 将局部相位的小残差写进姿态，避免整段完全左右对称。
function dropStatic(phase){return .018*sin(phase*3+.7)}

function auShaker(x,y,z,r,phase,power,ghost=false,alpha=1){
 let v=sin(phase),v2=sin(phase*2),j=abs(v)
 at(x,y-j*8*z,z,r,()=>{
  a.save();if(ghost)a.globalAlpha*=alpha
  // 吸管与杯盖在摇动中甩出弧线。
  line(K,15,31,-69,64,-130);line(P,8,31,-69,64,-130);line(F,3,43,-91,61,-121)
  if(ghost){
   auEllipse(0,27,58,95,'none',10,K)
   auRP(0,-79,127,24,11,'none',10)
   a.restore();return
  }
  // 杯体：不透明厚轮廓，内部用渐变与高光做奶茶和冰块的质感。
  let body=()=>{
   a.beginPath();a.moveTo(-55,-69);a.quadraticCurveTo(0,-78,55,-69)
   a.lineTo(42,91);a.quadraticCurveTo(0,110,-42,91);a.closePath()
  }
  a.save();body();let cg=a.createLinearGradient(-57,0,58,0)
  cg.addColorStop(0,'#f7e7be');cg.addColorStop(.28,'#fff9e8');cg.addColorStop(.7,'#ffdfa5');cg.addColorStop(1,'#efb879')
  a.fillStyle=cg;a.fill();a.restore();body();a.strokeStyle=K;a.lineWidth=9;a.lineJoin='round';a.stroke()
  // 奶茶液体与波纹被夹在杯体内。
  a.save();body();a.clip()
  let tg=a.createLinearGradient(0,-20,0,102);tg.addColorStop(0,'#e7a35b');tg.addColorStop(.55,'#c77b43');tg.addColorStop(1,'#9e613c')
  a.fillStyle=tg;a.fillRect(-70,-8,140,125)
  a.fillStyle='#ffd18a';a.beginPath();a.moveTo(-65,-8)
  for(let px=-65;px<=65;px+=6)a.lineTo(px,-8+8*sin(px*.055+phase*2.2)+5*v2)
  a.lineTo(65,12);a.lineTo(-65,12);a.closePath();a.fill()
  // 杯内旋涡、冰块、珍珠和挂壁奶纹。
  for(let n=0;n<3;n++){
   let sx=-28+16*n+16*v2,sw=26+4*n
   auArc(sx,20+n*9,sw,phase+n,.7+phase+n,'#ffe4b0',6,.58)
  }
  for(let n=0;n<3;n++){
   let ix=-29+27*n+6*v,iy=-1+13*n+4*sin(phase+n)
   at(ix,iy,1,.18*v2+n*.4,()=>auRP(0,0,24,21,6,'#dcf9ffcc',4,'#72bfc6'))
   line(F,4,ix-6,iy-5,ix+1,iy-8)
  }
  for(let n=0;n<11;n++){
   let an=phase*.55+n*2.399,rx=20+(n%3)*7,ry=7+(n%2)*5
   let px=cos(an)*rx,py=73+sin(an)*ry+(n%3)*2
   circle(px,py,6+(n%4),n%3?'#4a2830':'#6e3c32',3,K)
   circle(px-2,py-2,1.5,'#fff4ddaa')
  }
  a.restore()
  // 杯身标签、磨砂挂壁与水珠层次。
  auRP(0,29,91,49,15,'#4fc3a0',6,K)
  auRP(0,27,77,36,11,'#eaffd8',4,K)
  label('好 茶',0,28,24,K)
  auRP(-34,-1,11,52,6,'#ffffff66',0)
  auRP(-20,65,8,32,4,'#fff4d77a',0)
  for(let n=0;n<6;n++){
   let dx=-47+(n%2)*91,dy=-43+n*22+4*sin(phase+n)
   auDroplet(dx,dy,.18+.05*(n%3),'#c8f4f1',n%2?.1:-.1,3)
  }
  // 杯盖的双层边与反光。
  auRP(0,-76,127,25,12,'#fff8e7',8,K)
  auRP(0,-68,112,9,4,'#e9c68f',0)
  auRP(-47,-81,48,4,2,F,0)
  // 随拍溅出的茶珠和泡沫。
  a.save();a.globalAlpha=.95
  for(let n=0;n<8;n++){
   let an=-.7+(n%4)*.42+phase*.22,dist=62+((n*23+Math.floor(phase/PI*2)*17)%64)
   let px=cos(an)*dist,py=-68+sin(an)*dist*.7-8*j
   if(n%2)auDroplet(px,py,.2+.07*(n%3),n%3?'#ffe0a5':'#fff7dd',an+.3,3)
   else circle(px,py,4+(n%3),'#fff4dc',3,K)
  }
  a.restore()
  // 正面抓手压在杯身上。
  circle(-48,6,13,F,6,K);line(K,3,-53,4,-44,8)
  circle(-38,53,13,F,6,K);line(K,3,-43,51,-34,55)
  a.restore()
 })
}
function auTeaMaster(t,inBeat,power,shake,compact,cupX,cupY,cupZ){
 let phase=inBeat*PI,v=sin(phase),j=abs(v),scale=compact?.77:.84
 let x=compact?-91:-101,y=25-j*6,rot=-.1-shake*.12
 at(x,y,scale,rot,()=>{
  auEllipse(0,127,65,12,'#153b3c38',0,K)
  auLimb(-18,42,-31,108,17,'#324b59',11)
  auLimb(19,42,35,108,17,'#324b59',11)
  auRP(-35,117,40,19,8,'#ff6e68',6,K)
  auRP(39,117,40,19,8,'#ff6e68',6,K)
  // 围裙与短褂，保持 V3 的亮色块、粗描边。
  poly('#ffcc68',8,-43,-35,43,-35,36,46,-35,46)
  poly('#315b62',6,-24,-34,24,-34,16,55,-16,55)
  line(F,5,-17,-30,-11,47);line(F,5,17,-30,11,47)
  auRP(0,43,53,15,5,P,4)
  circle(-6,-8,7,T,4,K);circle(-6,-8,2,F,0)
  line(F,4,-33,-26,-17,-8);line(F,4,33,-26,17,-8)
  // 围裙小兜与茶标。
  auRP(0,14,38,29,8,'#fff3d4',4,K)
  label('茶',0,15,21,'#347a78')
  // 头与发带，是原创的年轻茶博士造型。
  auRP(0,-43,25,28,9,'#f3b68e',6,K)
  circle(0,-74,40,'#ffd7af',8,K)
  circle(-39,-74,9,'#ffd2a7',5,K);circle(39,-74,9,'#ffd2a7',5,K)
  a.beginPath();a.moveTo(-40,-75);a.quadraticCurveTo(-38,-116,0,-115)
  a.quadraticCurveTo(42,-117,40,-75);a.quadraticCurveTo(20,-96,-6,-92)
  a.quadraticCurveTo(-24,-87,-40,-75);a.closePath();paint('#284b55',7,K)
  auRP(0,-103,83,18,9,P,6,K)
  a.beginPath();a.moveTo(39,-103);a.quadraticCurveTo(68,-103,69,-132)
  a.quadraticCurveTo(47,-124,30,-111);a.closePath();paint(P,6,K)
  // 得意眯眼与随摇杯节奏张开的笑嘴。
  line(K,5,-25,-76,-13,-81);line(K,5,13,-81,25,-76)
  line(K,4,-26,-90,-13,-91);line(K,4,13,-91,26,-90)
  line(K,4,-5,-69,-1,-62,6,-65)
  let mouth=cl(.35+.42*power+.23*j)
  auEllipse(0,-51,12+4*mouth,5+7*mouth,'#7a2948',5,K)
  if(mouth>.45)auEllipse(0,-49,mouth*5,2.5,'#ff7892',0,K)
  a.save();a.globalAlpha=.5;auEllipse(-24,-64,7,4,'#ff8e98',0,K);auEllipse(24,-64,7,4,'#ff8e98',0,K);a.restore()
 })
 // 两条袖管实时追着杯身抓手，狂摇到极限也不会脱节。
 let actualCupY=cupY-abs(sin(inBeat*PI))*8*cupZ
 let cr=cos(shake),sr=sin(shake),mr=cos(rot),ms=sin(rot)
 let hand1=[cupX+cupZ*(-48*cr-6*sr),actualCupY+cupZ*(-48*sr+6*cr)]
 let hand2=[cupX+cupZ*(-38*cr-53*sr),actualCupY+cupZ*(-38*sr+53*cr)]
 let sh1=[x+scale*(41*mr+18*ms),y+scale*(41*ms-18*mr)]
 let sh2=[x+scale*(31*mr-15*ms),y+scale*(31*ms+15*mr)]
 auLimb(sh1[0],sh1[1],hand1[0],hand1[1],19,'#ffcc68',11)
 auLimb(sh2[0],sh2[1],hand2[0],hand2[1],19,'#ffcc68',11)
 let e1x=(sh1[0]+hand1[0])/2,e1y=(sh1[1]+hand1[1])/2-9
 let e2x=(sh2[0]+hand2[0])/2,e2y=(sh2[1]+hand2[1])/2+8
 auRP(e1x,e1y,27,15,7,P,4,K,-.62)
 auRP(e2x,e2y,27,15,7,P,4,K,-.35)
}
function autumnTea(t,localBeat,dx,kick,amp,rank){
 let phase=localBeat*PI,v=sin(phase),v2=sin(phase*2),j=abs(v),power=max(kick,amp)
 let compact=dx<180,shake=.205*v+.045*v2+sin(phase*4)*.035*power
 let enter=1-ease(cl(t/.16)),finish=ease(cl((t-.84)/.16))
 // 背后的大幅旋转轨迹像手摇奶盖一样一圈圈甩开。
 a.save();a.globalAlpha=.34+.16*power
 auArc(18,5,145+8*j,-.3+phase*.18,1.62+phase*.18,K,11,.62)
 auArc(18,5,160+8*j,2.48+phase*.18,4.7+phase*.18,F,7,.72)
 auArc(18,5,124+7*j,1.25+phase*.18,2.54+phase*.18,Y,6,.56)
 a.restore()
 // 茶叶、泡泡与斜向速度线填满前后空隙。
 for(let n=0;n<6;n++){
  let an=phase*.42+n*tau/6,rr=148+(n%2)*17
  auLeaf(cos(an)*rr,-15+sin(an)*rr*.56,.22+(n%2)*.06,n%3===0?T:n%3===1?Y:'#fff5d8',an+.7)
 }
 for(let n=0;n<11;n++){
  let px=-198+((n*61+23+Math.sign(v||1)*localBeat*26)%396)
  let py=-136+((n*47+localBeat*43)%270)
  if(n%3===0)auDroplet(px,py,.18+.06*power,'#fff7df',-.3+.15*v,3)
  else if(n%3===1)auDiamond(px,py,.22+.07*power,n%2?Y:F,n*.6+phase*.2,3)
  else circle(px,py,3+(n%3),'#fff8e6',2,K)
 }
 // 三重用残影表现高速摇动，但主体保持最清晰。
 let cupX=(compact?32:44)+24*v+finish*38, cupY=1-j*9-7*power
 let cupZ=compact?1.01:1.1+power*.04
 for(let n=3;n>=1;n--){
  auShaker(cupX-n*18*v-enter*48,cupY+n*3,cupZ*(1-n*.012),shake-n*.03,phase-n*.22,power,true,.07+.04*(4-n))
 }
 auTeaMaster(t,localBeat,power,shake,compact,cupX,cupY,cupZ)
 auShaker(cupX,cupY,cupZ,shake,phase,power,false,1)
 // 飞溅在杯外的水珠补足“摇一摇”的爆发感。
 for(let n=0;n<8;n++){
  let sgn=n%2?1:-1,an=-.55+n*.32,dist=72+((n*19+Math.floor(localBeat*2)*13)%52)
  let px=cupX+cos(an)*dist*sgn,py=cupY-31+sin(an)*dist*.64
  if(n%3===0)auDroplet(px,py,.2+.07*power,'#ffdca7',an,3)
  else if(n%3===1)circle(px,py,4+(n%3),'#fff4da',3,K)
  else sparkle(px,py,.22+.08*power,an,n%2?Y:F)
 }
 // 醒目口号，重心留在角色区，不压底部标题。
 auBadge('来杯好茶',compact?-82:-99,-143,201+7*power,Y,-.065+.015*v,.94+.025*power)
 let tagTilt=.07+.055*sin(phase*2)
 auBadge('摇一摇！',compact?101:118,126,151+7*power,F,tagTilt,.88+.035*power)
 auArc(cupX,cupY,103+6*j,.6+phase,1.38+phase,power>.35?P:T,8,.72)
 auArc(cupX,cupY,103+6*j,PI+.6+phase,PI+1.38+phase,power>.35?Y:F,8,.64)
 if(power>.25){
  a.save();a.globalAlpha=.24+.32*power
  for(let sd of [-1,1])for(let n=0;n<4;n++){
   let lx=sd*(106+n*18+6*v),ly=-69+n*20
   line(n%2?F:Y,6,lx,ly,lx+sd*35,ly-7)
  }
  a.restore()
 }
}
function autumnShot(id,t,localBeat,b,dx,kick,amp,rank){
 a.lineJoin='round';a.lineCap='round'
 if(id==='stormTrophySmash'){autumnStorm(t,localBeat,dx,kick,amp,rank);return true}
 if(id==='teaGeneralShake'){autumnTea(t,localBeat,dx,kick,amp,rank);return true}
 return false
}

/* 4—11 月番外镜头：每首 3—5 个独立热梗，全部沿用 V3 的 shot 接口。 */
const exArtMap=[
 ['exHorse','horse'],['exCool','cool'],['exTest','test'],['exCase','case'],
 ['exBot','bot'],['exCupwin','cupwin'],['exCup','cup'],['exTea','tea'],
 ['exDance','dance'],['exSix','six'],['exFly','fly'],['exBall','ball'],
 ['exMedal','medal'],['exMic','mic'],['exSinger','singer'],['exChoir','choir'],
 ['exEclipse','eclipse'],['exBear','bear'],['exDash','dash'],['exPan','pan'],
 ['exClock','clock'],['exUp','up'],['exCamera','camera'],['exFilm','film']
]
for(const exPair of exArtMap)asset(exPair[0],prop(exPair[1]))

const exPossumSvg=
 '<path d="M0 69Q147 139 149 39Q139 6 128 35" fill="#ffadbc"/>'+
 '<path d="M-32 57l-19 58h-30M34 58l30 57h28" fill="none"/>'+
 '<rect x="-48" y="-43" width="98" height="135" rx="37" fill="#878693"/>'+
 '<circle cx="-37" cy="-93" r="24" fill="#191729"/><circle cx="35" cy="-89" r="25" fill="#191729"/>'+
 '<path d="M-55 -34Q-93-123 28-98L110-33Q38 4-55-34Z" fill="#ede7d9"/>'+
 '<circle cx="108" cy="-33" r="12" fill="#ffadbc"/><circle cx="30" cy="-61" r="5" fill="#191729"/>'+
 '<path d="M-30 2Q-99 46-36 55M21 5L-41 50" fill="none"/>'+
 '<circle cx="-38" cy="51" r="10" fill="#ffadbc"/>'
asset('exPossum',exPossumSvg)

const extraActs={
 napoleon:[
  ['napoleonOilCharge','拿破仑·Napoleon','#d28d65'],
  ['napoleonTreadmill','人类还在加载','#75c9b8'],
  ['napoleonSBTI','误闯天家 · SBTI','#c9a6ff']
 ],
 jiahao:[
  ['jiahaoHello','威龙嘉豪','#ff9c7c'],
  ['jiahaoRobotSprint','机器人半马冲线','#ffbf57'],
  ['jiahaoFifty26','50:26 成绩牌','#ffd264'],
  ['jiahaoThumb','人类喘气点赞','#79cfbd']
 ],
 tea:[
  ['teaGeneralShake','来杯好茶摇一摇','#7fd0a8'],
  ['teaQueue3Hours','排队三小时','#ffd06c'],
  ['teaShenzhouLift','神舟二十三号升空','#7fb9f5']
 ],
 lolei:[
  ['loleiPossumSlack','背手负鼠','#e4a066'],
  ['loleiCuteDance','可爱颂','#ff9fc5'],
  ['loleiSixSeven','Six Seven（67）','#ffd45c'],
  ['loleiRankDrop','从夯到拉','#9eb7ff'],
  ['loleiGraduationCourt','毕业照 × 夏夜球场','#62c8c0']
 ],
 fly:[
  ['flyCityBall','中国人能飞','#6eb8ff'],
  ['flyG228','G228 沿海公路','#61d1c7'],
  ['flyStreetlightRush','路灯全甩身后','#ffd25f'],
  ['flyKickSky','一脚飞过半个球场','#ff8e70']
 ],
 anthem:[
  ['anthemMilletOrbit','豆志刚运镜','#bda1ff'],
  ['anthemHeartTunnel','爱心隧道','#ff8eb5'],
  ['anthemBeachStage','海边主打歌','#62d4c4'],
  ['anthemChoirWave','全夏大合唱','#ffd05e']
 ],
 wings:[
  ['wingsWounded','梦的翅膀受了伤','#9baeff'],
  ['wingsEclipse','日全食','#ffb15f'],
  ['wingsWildMilk','野生狗奶','#6fd1bf'],
  ['wingsBoldRound','胆子肥嘟嘟的','#ff9bae'],
  ['wingsSeaTrain','海边列车','#ff9277']
 ],
 zhuan:[
  ['zhuanRed59','红笔 59 + 1','#ff9c88'],
  ['zhuanPaperPlane','试卷折成纸飞机','#7fc7ff'],
  ['zhuanAbcd','甲乙丙丁','#ffd15c'],
  ['zhuanPineSkewer','松针大油边','#d39a68'],
  ['zhuanTakeoff','专升本起飞','#75d6bd']
 ],
 storm:[
  ['stormToast','举杯等鼓点','#b696ff'],
  ['stormFistDrop','重拍砸下','#ff8e76'],
  ['stormTrophySmash','一人唱，全场扭','#ffd35b'],
  ['stormMoshWall','全员冲撞','#69c8d1']
 ],
 october:[
  ['octoberFlashStep','闪身步','#76c9ff'],
  ['octoberBearShiver','狗熊哆嗦毛','#f2a06b'],
  ['octoberRowWave','后排全学会','#a7a0ff'],
  ['octoberNoHeartburn','贵点也行 · 不烧心','#ffcf60'],
  ['octoberDualSource','教学 × 现场双源','#69d2bd']
 ],
 rainlove:[
  ['rainloveUmbrella','司凤版雨爱','#6ea8e8'],
  ['rainloveCityMirror','城市水洼倒影','#78c6cf'],
  ['rainloveFloodTears','暴雨级情绪','#9f9ae8'],
  ['rainloveOtherSea','海的那边','#ffbc6a']
 ],
 five20:[
  ['five20Alarm','司凤版5:20AM','#789ee7'],
  ['five20LastLight','最后一盏灯','#f5b66d'],
  ['five20SunriseBand','清晨乐队开麦','#ff8eb0'],
  ['five20MorningUp','困意起立','#6dcdb7']
 ]
}

function exBadge(exS,exX,exY,exC=Y,exW=174,exZ=1,exR=0){
 at(exX,exY,exZ,exR,()=>{
  plate(0,0,exW,56,exC,5)
  label(exS,0,1,Math.min(29,(exW-14)/Math.max(1,exS.length*1.03)),K)
 })
}
function exHeart(exX,exY,exS=1,exC=P,exR=0){
 at(exX,exY,exS,exR,()=>{
  a.beginPath();a.moveTo(0,40);a.bezierCurveTo(-80,-7,-67,-81,-25,-76)
  a.bezierCurveTo(-8,-74,0,-59,0,-45);a.bezierCurveTo(7,-64,29,-82,49,-68)
  a.bezierCurveTo(85,-43,53,7,0,40);a.closePath();paint(exC,6)
 })
}
function exBurst(exX,exY,exS=1,exN=12,exC=Y,exR=0){
 at(exX,exY,exS,exR,()=>{
  for(let exI=0;exI<exN;exI++){
   let exA=tau*exI/exN,exR1=76+(exI%3)*16,exR2=139+(exI%4)*15
   line(exC,7,cos(exA)*exR1,sin(exA)*exR1,cos(exA)*exR2,sin(exA)*exR2)
  }
 })
}
function exPaperPlane(exX,exY,exS=1,exR=0,exC=F){
 at(exX,exY,exS,exR,()=>{
  poly(exC,6,-122,-12,112,-78,26,66,8,4)
  poly('#d9e8f3',4,8,4,112,-78,26,66)
  line(K,4,8,4,-35,35)
 })
}
function exTear(exX,exY,exS=1,exC='#66cfff',exR=0){
 at(exX,exY,exS,exR,()=>poly(exC,5,0,-58,35,10,0,58,-35,10))
}
function exSkyline(exY,exPhase=0){
 for(let exI=0;exI<8;exI++){
  let exX=(exI-3.5)*61+sin(exPhase+exI)*5
  let exH=55+((exI*43+27)%75)
  plate(exX,exY-exH/2,49,exH,exI%2?'#334260':'#42516d',4)
  for(let exR=0;exR<3;exR++)for(let exQ=0;exQ<2;exQ++){
   if((exI+exR+exQ)%3===0)a.fillStyle=Y,a.fillRect(exX-13+exQ*17,exY-exH+14+exR*19,8,10)
  }
 }
}
function exSweat(exX,exY,exS=1,exN=5,exC='#66cfff'){
 for(let exI=0;exI<exN;exI++){
  let exA=exI*1.77,exR=55+exI*12
  exTear(exX+cos(exA)*exR,exY+sin(exA)*exR*.55,exS*(.65+exI%2*.3),exC,exA-.5)
 }
}
function exNote(exX,exY,exS=1,exC=F,exR=0){
 at(exX,exY,exS,exR,()=>{
  circle(-7,24,14,exC,5);line(K,14,-7,24,-7,-38)
  poly(exC,5,-7,-38,37,-49,37,-29,-7,-18)
 })
}

function extraShot(id,t,localBeat,b,dx,kick,amp,rank){
 let exJ=abs(sin(localBeat*PI)),exV=sin(localBeat*PI)
 let exW=sin(localBeat*PI/2),exP=max(kick,amp),exQ=ease(cl(t*1.34))
 let exSide=min(dx,214)
 switch(id){
 case'napoleonOilCharge':{
  exBurst(0,10,1.55+exP*.24,18,'#fff2c777',.08*exV)
  line(K,9,-151,-167,-145,131);line(Y,4,-151,-167,-145,131)
  for(let exI=0;exI<3;exI++){
   let exX=-144,exY=-150+exI*38,exE=19+exV*11
   poly(['#3155a6',F,red][exI],6,exX,exY,exX+152+exE,exY+sin(localBeat*PI+exI)*11,
    exX+138-exE,exY+35,exX,exY+38)
  }
  for(let exI=0;exI<4;exI++)line(F,6,-206+exI*18,77+exI*15,-118+exI*22,77+exI*15)
  pic('exHorse',exV*26+18,20-exJ*23,1.23+exP*.09,.08*exV)
  for(let exI=0;exI<4;exI++)circle(-132+exI*34,141-exI%2*9,17+exI*3,'#f8e4ba99',4)
  exBadge('CHAAARGE!',-112,-133,Y,180,.88,.11*exV)
  break}
 case'napoleonTreadmill':{
  plate(0,130,312,58,K,8);plate(0,122,284,18,'#7c859b',5)
  for(let exI=0;exI<7;exI++){
   let exX=((exI*54-localBeat*77+280)%294)-142
   line(Y,5,exX,122,exX-25,122)
  }
  for(let exI=0;exI<4;exI++)line(F,6,-224,40+exI*28,-116-exI*9,40+exI*28)
  at(-27,-17-exJ*10,1.03,-.15+.08*exV,()=>{a.globalAlpha=.24;pic('exCool',0,0,1.06);a.globalAlpha=1;pic('exCool',0,-4,1.06)})
  let exLoad=18+Math.round(66*ease(cl(t*1.22)))
  at(0,-150,1,-.035,()=>{plate(0,0,290,60,K,6);plate(-142,0,286*exLoad/100,48,Y,4);label('人类加载  '+exLoad+'%',0,1,27,F,4)})
  exBadge('史诗……等等',112,136,F,178,.78,-.06)
  break}
 case'napoleonSBTI':{
  const exWords=['误闯天家','皇帝型','已读乱回']
  for(let exI=0;exI<3;exI++){
   let exA=localBeat*.52+exI*tau/3
   exBadge(exWords[exI],cos(exA)*170,-44+sin(exA)*92,['#ffe56e','#ff9dbf','#9ff1df'][exI],126,.72,.15*sin(exA*2))
  }
  label('?',exSide,-142,92,Y,9,.2*exV)
  label('?',-exSide,132,86,F,9,-.2*exV)
  pic('exTest',exV*22,-12+exJ*8,1.15+exP*.08,.13*exV)
  for(let exI=0;exI<5;exI++)sparkle(-190+exI*95,124-((exI*53+localBeat*80)%118),.34,.3*exI,Y)
  exBadge('误闯天家',-126,-145,P,170,.82,-.09)
  break}
 case'jiahaoRobotSprint':{
  for(let exI=0;exI<4;exI++){
   line(K,7,-220,68+exI*26,220,68+exI*26)
   for(let exQ2=0;exQ2<7;exQ2++){
    let exX=((exQ2*66+localBeat*58)%264)-132
    line(F,4,exX,68+exI*26,exX+28,68+exI*26)
   }
  }
  for(let exI=0;exI<4;exI++)line(F,7,-226+exI*20,31+exI*19,-135,25+exI*19)
  at(-56,4-exJ*11,1.09,.12*exV,()=>{a.globalAlpha=.18;pic('exBot',0,0,1.05);a.globalAlpha=1})
  pic('exBot',exV*51-7,-6-exJ*19,1.2+exP*.08,.16*exV)
  line(P,10,128,45,176,66);line(F,5,128,45,176,66)
  if(t>.58)for(let exI=0;exI<12;exI++){
   let exA=exI*1.9,exD=(t-.58)*360
   at(151+cos(exA)*exD,52+sin(exA)*exD*.62,.6,exA,()=>plate(0,0,22,12,exI%2?Y:P,2))
  }
  exBadge('机器人半马',-121,-140,'#ffe06b',205,.88,-.07)
  break}
 case'jiahaoFifty26':{
  let exY=-136+exQ*153-exJ*11
  at(0,exY,1,-.045+.03*exV,()=>{
   plate(8,10,310,152,K,9);plate(0,0,310,152,F,8);plate(0,-42,310,52,P,4)
   label('FINISH   ·   半程马拉松',0,-41,23,F,3)
   label('50:26',0,30,87,K,0)
  })
  for(let exI=0;exI<5;exI++)line(Y,6,-213+exI*15,100+exI*10,-128,100+exI*10)
  exBadge('冲线！',-137,-139,Y,138,.95,-.1)
  pic('exMedal',145,20+exV*10,.69,.18*exV)
  pic('exBot',-119,116+exJ*11,.48,.12*exV)
  for(let exI=0;exI<8;exI++)sparkle(185*cos(exI*2.1),115*sin(exI*1.7),.28+exP*.2,.18*exI,exI%2?Y:F)
  break}
 case'jiahaoThumb':{
  at(0,17,1.08+.025*exV,-.05+.07*exV,()=>pic('exCool',-43,-4,1.04),1.08-.02*exV)
  exSweat(-70,-54,.72,6)
  at(99,41,1.12,.12+.1*exV,()=>{
   plate(4,35,94,126,'#ffc998',7);plate(45,-48,48,126,'#ffd2a5',7)
   line(K,5,-7,2,-7,20);line(K,5,15,-3,15,17);line(K,5,37,-7,37,13)
   plate(-4,95,152,38,blue,8)
  })
  exHeart(145,-103,.39+exP*.15,P,.18*exV)
  exBadge('还活着',-116,121,F,150,.86,-.06)
  label('呼——',70,-102,38,'#d8f6ff',7,-.1)
  break}
 case'teaQueue3Hours':{
  for(let exI=0;exI<7;exI++){
   let exP2=exI/6,exX=-155+exP2*282
   let exY=72+sin(exP2*PI*2.5+localBeat*.45)*39
   line(K,6,-173+exP2*310,112,-173+exP2*310,95)
   pic('exCup',exX,exY-exJ*4,.38,.09*exV)
   circle(exX,exY-22,16,'#ffe7bb',5)
  }
  pic('exTea',-166,19+exV*4,.81,.08*exV)
  circle(166,-118,51,F,7);line(K,8,166,-118,166,-150);line(K,8,166,-118,190,-106);line(K,6,166,-118,144,-96)
  label('3h',167,-111,26,P)
  exBadge('排了三小时',-102,-143,Y,192,.88,-.06)
  break}
 case'teaShenzhouLift':{
  for(let exI=0;exI<7;exI++)line(F,5,-180+exI*60,180-((localBeat*55+exI*37)%210),-180+exI*60,125-((localBeat*55+exI*37)%210))
  at(21,-34-exQ*57+exJ*8,1.08,.03*exV,()=>{
   plate(0,0,96,192,F,9);poly(P,8,-48,54,-77,111,-31,88);poly(P,8,48,54,77,111,31,88)
   circle(0,-28,31,'#7ed3ee',7);circle(0,-28,18,blue,5);plate(0,47,62,55,'#f5f0e2',6);label('神舟',0,47,22,K)
   poly(Y,6,-27,94,27,94,0,171)
  })
  pic('exCup',-146,69+exV*7,.85,.1*exV)
  for(let exI=0;exI<8;exI++){
   let exA=exI*.78,exD=52+((localBeat*31+exI*17)%72)
   circle(20+cos(exA)*exD,115+sin(exA)*exD*.42,22+exI%3*6,'#fff0cfcc',4)
  }
  exBadge('神舟二十三号',-98,-139,'#fff2d7',223,.87,-.05)
  for(let exI=0;exI<6;exI++)sparkle(-170+exI*66,-178+((exI*53+localBeat*65)%120),.28,.3*exI,Y)
  break}
 case'loleiPossumSlack':{
  at(-5,11+exJ*6,1.22,.05*exW,()=>pic('exPossum',0,0,1.08),1.03+.025*exV)
  for(let exI=0;exI<3;exI++)line(K,5,-206,68+exI*16,-149+exI*17,68+exI*16)
  circle(-134,-113,38,F,6);line(K,7,-134,-113,-134,-137);line(K,7,-134,-113,-120,-105)
  exBadge('背手也是工时',114,-135,Y,216,.79,.07*exW)
  label('我没事',100,126,38,F,7,.06*exV)
  label('我装的',126,161,27,'#ffbad0',6,-.04)
  for(let exI=0;exI<4;exI++)sparkle(-185+exI*120,130-((exI*37)%65),.25,.15*exI,F)
  break}
 case'loleiCuteDance':{
  for(let exI=0;exI<5;exI++)exHeart(-190+exI*95,-122+((exI*61+localBeat*47)%90),.25+exP*.2,['#ff7da6','#ffd4e1','#fffbed'][exI%3],.16*exV)
  for(let exI=-1;exI<=1;exI++){
   let exPhase=localBeat+exI*.16
   at(exI*exSide*.7,30+exI*9,exI?0.58:1.08,.1*sin(exPhase*PI),()=>pic('exDance',0,-10*abs(sin(exPhase*PI)),1.06+exP*.07))
  }
  exBadge('可爱颂',-124,-143,P,158,.9,-.08)
  for(let exI=0;exI<4;exI++)exNote(130+exI*26,22+sin(localBeat*PI+exI)*43,.55,['#fff5cb','#ff8db1','#8ff0dc'][exI%3],.1*exV)
  break}
 case'loleiSixSeven':{
  for(let exI=0;exI<2;exI++){
   let exS=exI?1:-1,exX=exS*(78+exW*20),exY=-8-exJ*16
   if(exI===0)pic('exSix',exX,exY,.83,.13*exV)
   else at(exX,exY,.9,-.08*exV,()=>{plate(0,0,165,172,'#fff3d1',9);label('7',0,11,151,K)})
   at(exS*93,88+exV*15,.83,-exS*.45+exV*.16,()=>{
    plate(0,0,124,42,'#ffd1a7',15);plate(0,-13,58,25,'#ffd9b3',10);line(K,4,-28,3,-9,3);line(K,4,11,3,30,3)
   })
  }
  label('SIX',-121,-142,33,F,7,-.12);label('SEVEN',119,-142,33,Y,7,.12)
  exBurst(0,0,1.25+exP*.18,10,'#fff3bd77',localBeat*.1)
  break}
 case'loleiRankDrop':{
  const exRanks=['夯','人上人','NPC','拉了','拉完了'],exCols=[red,Y,F,T,blue]
  for(let exI=0;exI<5;exI++){
   let exY=-130+exI*65,exC=exCols[exI]
   at(118,exY,.86,-.03,()=>{plate(0,0,139,51,exI===Math.min(4,Math.floor(exQ*5))?exC:F,5);label(exRanks[exI],0,1,25,K)})
  }
  let exY=-130+exQ*260
  at(-92+exV*15,exY-exJ*8,.92,.08*exV,()=>pic('exCool',0,0,1.12))
  line(P,8,-174,exY,-140,exY);poly(P,5,-140,exY,-158,exY-11,-158,exY+11)
  exBadge('从夯到拉',-122,-145,Y,177,.85,-.08)
  for(let exI=0;exI<4;exI++)sparkle(-196+exI*48,-74+exI*33,.23,.2*exI,F)
  break}
 case'loleiGraduationCourt':{
  at(0,-29-exJ*8,1,-.05+.03*exV,()=>{
   plate(6,9,326,260,K,10);plate(0,0,326,260,F,9);plate(0,-99,326,53,blue,4)
   label('2026 · 毕业照',0,-99,25,K)
   pic('exDance',-79,20+exV*5,.66,-.08);pic('exCool',80,18-exV*5,.66,.08)
   plate(-79,-68,86,14,K,4);line(K,8,-99,-68,-85,-92);circle(-53,-92,8,Y,4)
  })
  line(K,6,-218,133,218,133);line(F,4,-218,156,218,156);circle(0,145,32,'none',4,F)
  pic('exBall',132,111+exJ*12,.43,.2*exV)
  for(let exI=0;exI<5;exI++){
   let exU=(localBeat*.22+exI/5)%1
   circle(-160+exU*65,-38-exU*79,13+exU*14,'#fff4d899',4)
  }
  exBadge('夏夜球场',-127,112,Y,158,.78,-.06)
  break}
 case'flyCityBall':{
  exSkyline(98,localBeat*.12)
  for(let exI=0;exI<5;exI++){
   let exX=((exI*103+localBeat*43)%380)-190,exY=-117+(exI%3)*35
   circle(exX,exY,31, '#fff8e8dd',4);circle(exX+26,exY+5,24,'#fff8e8dd',4);circle(exX-24,exY+8,21,'#fff8e8dd',4)
  }
  for(let exI=0;exI<5;exI++)line(F,6,-222+exI*18,35+exI*22,-136,35+exI*22)
  let exX=-118+exQ*175,exY=42-exQ*80-exJ*12
  at(exX,exY,1.08,-.28+.08*exV,()=>pic('exFly',0,0,1.08))
  pic('exBall',exX+126,exY+18+exV*16,.55,localBeat*1.6)
  exBadge('中国人能飞',-119,-146,Y,209,.9,-.08)
  break}
 case'flyG228':{
  at(0,-127,.94,-.035,()=>{
   plate(7,8,247,105,K,8);plate(0,0,247,105,F,8);plate(0,-25,247,44,'#1f9d75',4)
   label('G228',0,25,61,K);label('沿 海 公 路',69,-25,23,F)
  })
  for(let exI=0;exI<4;exI++)line(F,4,-209,28+exI*17,203,50+exI*17)
  poly('#3a9c90',8,-234,150,237,150,121,70,-120,70)
  poly('#5d6a7e',8,-102,151,101,151,42,72,-42,72)
  for(let exI=0;exI<4;exI++){
   let exU=((exI/4)+localBeat*.16)%1,exY=76+exU*71,exW2=18+exU*36
   plate(0,exY,exW2,13+exU*14,Y,3)
  }
  for(let exI=0;exI<5;exI++)circle(166+exI*19,107+sin(localBeat*PI+exI)*5,8+exI%2*5,'#d8fbff',4)
  let exY=72+((localBeat*.15)%1)*48
  at(-8,exY,.77+exY*.002,.04*exV,()=>{plate(0,0,128,53,P,10);plate(0,-19,75,17,'#ffcf55',6);circle(-38,31,17,K,6);circle(38,31,17,K,6)})
  exBadge('下一站 海边',128,128,Y,165,.76,.06)
  break}
 case'flyStreetlightRush':{
  for(let exI=0;exI<6;exI++){
   let exX=((exI*98-localBeat*102+280)%588)-230
   line(K,12,exX,144,exX,-17);line('#4a5067',6,exX,144,exX,-17)
   line(K,9,exX,-17,exX+48,-43);line('#4a5067',5,exX,-17,exX+48,-43)
   at(exX+48,-43,1,0,()=>{circle(0,0,28,'#fff5b766',8,Y);circle(0,0,12,Y,5)})
   poly('#ffe88644',6,exX+48,-30,exX+74,-12,exX+87,142,exX+35,142)
  }
  for(let exI=0;exI<6;exI++)line(F,5,-225+exI*15,-86+exI*25,-138,-86+exI*25)
  at(15+exV*17,-6-exJ*16,1.13,-.35+.1*exV,()=>pic('exFly',0,0,1.08))
  exBadge('路灯全甩身后',-103,-145,Y,237,.83,-.04)
  sparkle(166,-118,.43,.2*localBeat,F);sparkle(-180,105,.34,-.2*localBeat,Y)
  break}
 case'flyKickSky':{
  exBurst(38,-44,1.15+exP*.35,14,'#fff5c888',.2*localBeat)
  for(let exI=0;exI<7;exI++){
   let exU=exI/6,exX=-8+exU*184,exY=60-exU*143+exU*exU*38
   circle(exX,exY,5+exI%2*2,F,3)
  }
  at(-113,17-exJ*9,1.07,.18+.08*exV,()=>pic('exDance',0,0,1.06))
  at(-42,48,.96,-.52-.1*exV,()=>{plate(0,0,122,35,Y,15);plate(79,-4,57,42,'#ffd8a8',14)})
  pic('exBall',137+exQ*23,-25-exQ*112+exV*13,.82+exP*.08,localBeat*1.7)
  line(K,9,-98,119,40,119);line(F,5,-98,119,40,119)
  exBadge('这一脚飞过半个球场',-90,-147,F,278,.78,-.03)
  label('嗖——',151,120,42,Y,8,-.1)
  break}
 case'anthemMilletOrbit':{
  circle(0,8,148,'none',7,'#fff7d9aa')
  let exA=localBeat*1.02,exCamX=cos(exA)*exSide*.82,exCamY=sin(exA)*84,exScale=.56+.14*sin(exA)
  at(0,6,.98,0,()=>{pic('exDance',0,-8*exJ,1.08,.11*sin(localBeat*PI))})
  line('#fff4cfbb',5,-130*cos(exA),-8-90*sin(exA),exCamX,exCamY)
  at(exCamX,exCamY,exScale,exA+.08*sin(exA),()=>pic('exCamera',0,0,1.02))
  pic('exFilm',-142,106,.44,-.16*exV)
  for(let exI=0;exI<5;exI++)sparkle(170*cos(exI*1.24+localBeat*.3),115*sin(exI*1.7),.3,.25*exI,F)
  exBadge('志刚运镜',-123,-143,Y,173,.88,-.07)
  break}
 case'anthemHeartTunnel':{
  for(let exI=0;exI<5;exI++){
   let exU=(exI/5+localBeat*.08)%1,exZ=.38+exU*1.05,exY=3+exU*13
   a.save();a.globalAlpha=.25+exU*.65
   exHeart(0,exY,exZ,exI%2?P:'#ff719e',sin(localBeat*PI+exI)*.12)
   a.restore()
  }
  exHeart(0,6+exV*6,1.05+exP*.18,'#ff5c91',.05*exV)
  for(let exI=0;exI<3;exI++){
   let exX=(exI-1)*exSide*.78,exY=-94+exI*48
   exHeart(exX,exY,.36+exI%2*.14,exI===1?F:'#ffd3e1',.18*exI*exV)
  }
  exBadge('立体环绕爱心',0,-142,Y,250,.88,-.05)
  sparkle(-157,82,.48,.2*localBeat,F);sparkle(159,-85,.48,-.2*localBeat,Y)
  break}
 case'anthemBeachStage':{
  poly('#ffd36d',8,-236,63,237,63,180,150,-180,150)
  circle(0,64,58,'#fff4b5',7,Y)
  for(let exI=0;exI<5;exI++)line('#ffd56e',5,-205+exI*20,33-exI%2*14,-166+exI*18,3)
  for(let exI=0;exI<3;exI++){
   let exY=86+exI*23
   a.beginPath();a.moveTo(-240,exY);for(let exX=-240;exX<=240;exX+=12)a.lineTo(exX,exY+sin(localBeat*PI*1.5+exX*.04+exI)*7);a.lineTo(240,190);a.lineTo(-240,190);a.closePath();paint(['#37bfc2','#46d1c8','#75e0cf'][exI],4)
  }
  for(let exI=-1;exI<=1;exI++)poly('#fff7cf44',0,exI*78,98,exI*152-58,190,exI*152+58,190)
  plate(0,117,218,33,K,7);plate(0,112,200,20,blue,5)
  pic('exSinger',exV*16,34-exJ*12,1.02+.08*exP,.1*exV)
  pic('exChoir',-exSide*.63,88+exV*9,.47,.12*exV)
  exHeart(exSide*.58,-68+exV*12,.36+exP*.12,F,.14*exV)
  exBadge('海边主打歌',-116,-143,Y,209,.88,-.07)
  for(let exI=0;exI<4;exI++)exNote(-185+exI*116,-100+sin(localBeat*PI+exI)*44,.44,exI%2?F:Y,.1*exV)
  break}
 case'anthemChoirWave':{
  for(let exI=-1;exI<=1;exI++){
   let exPhase=localBeat-exI*.18
   at(exI*exSide*.72,28+exI*exI*13,exI?0.62:1.08,.09*sin(exPhase*PI),()=>pic('exChoir',0,-11*abs(sin(exPhase*PI)),1.04+exP*.08))
  }
  for(let exI=0;exI<7;exI++){
   let exA=localBeat*.72+exI*.9,exX=190*cos(exA),exY=-130+sin(exA)*35
   exNote(exX,exY,.42,exI%2?P:F,.15*sin(exA))
  }
  for(let exI=0;exI<8;exI++){
   let exX=((exI*71+localBeat*55)%340)-170,exY=((exI*47+localBeat*83)%260)-130
   at(exX,exY,.55,exI+localBeat,()=>plate(0,0,19,10,exI%2?Y:P,2),1+.12*sin(exI))
  }
  exHeart(-154,99,.41+exP*.18,P,.18*exV);exHeart(157,-94,.38+exP*.16,F,-.15*exV)
  exBadge('全夏大合唱',0,128,Y,244,.86,.03*exV)
  break}
 case'wingsWounded':{
  at(0,-137,.74,.18*localBeat,()=>{
   circle(0,0,38,'#d5c7ff',7);for(let exI=0;exI<5;exI++){let exX=(exI%3-1)*22,exY=(Math.floor(exI/3)-.5)*18;poly(exI%2?'#fff5d9':'#8b78d4',3,exX-9,exY-8,exX+9,exY-8,exX+9,exY+8,exX-9,exY+8)}
  })
  for(let exS of[-1,1])poly('#fff3bd33',5,0,-142,exS*92,-16,exS*180,140)
  for(let exS of[-1,1]){
   at(0,-4,1.05+exP*.07,exS*.16*exV,()=>{
    a.beginPath();a.moveTo(0,-72);a.bezierCurveTo(exS*83,-181,exS*191,-124,exS*177,-24)
    a.bezierCurveTo(exS*167,47,exS*92,83,exS*22,55);a.bezierCurveTo(exS*69,28,exS*86,-21,exS*16,-68);a.closePath();paint(exS<0?'#e7e9ff':'#c6d2f8',8)
    line('#aebbee',7,exS*37,-76,exS*148,-61);line('#aebbee',6,exS*37,-30,exS*151,3);line('#aebbee',5,exS*29,6,exS*108,54)
   })
  }
  line(F,17,-136,-79,-87,-40);line(F,17,-165,-63,-105,-24)
  at(0,15-exJ*10,1.14,.11*exV,()=>pic('exFly',0,0,1.05),1-.04*exV)
  exTear(116,-24,.5+exP*.25,'#76d7ff',.28)
  exBadge('梦的翅膀受了伤',-104,-147,'#fff0c8',267,.84,-.04)
  sparkle(-165,98,.42,.2*localBeat,F);sparkle(165,-111,.34,-.2*localBeat,Y)
  break}
 case'wingsEclipse':{
  exBurst(0,-7,1.65+exP*.24,20,'#ffd77e88',localBeat*.065)
  at(0,-9-exJ*5,1.22+exP*.07,.035*exV,()=>pic('exEclipse',0,0,1.06))
  for(let exI=0;exI<7;exI++)sparkle(174*cos(exI*1.03+localBeat*.12),128*sin(exI*1.37),.25+(exI%3)*.1,.1*localBeat,exI%2?F:Y)
  pic('exCool',-160,97+exV*8,.57,-.11+.04*exV)
  at(134,95,1,.16*localBeat,()=>{circle(0,0,47,'#fff1bd',7);label('天黑了',0,2,25,K)})
  exBadge('太阳躲了几分钟',0,139,Y,264,.85,-.03)
  break}
 case'wingsWildMilk':{
  at(-6,17-exJ*10,1.04+.05*exP,.11*exV,()=>{
   plate(8,13,184,231,K,9);plate(0,0,184,231,'#fffaf0',9)
   poly('#ffdc63',7,-91,-106,0,-160,91,-106,0,-73)
   plate(0,-108,142,39,'#ff5c83',5);label('野 生',0,-108,27,F,3)
   circle(-46,-16,20,K,5);circle(44,-16,20,K,5);circle(-42,-20,7,F);circle(48,-20,7,F)
   circle(0,45,40,'#f4c783',7);circle(-15,34,7,K);circle(15,34,7,K);circle(0,49,12,K,4)
   poly('#ff799e',5,-13,45,13,45,0,67)
  })
  at(-112,-11,.73,.28*exV,()=>pic('exDance',0,0,1))
  for(let exI=0;exI<6;exI++){
   let exA=1.15+exI*.46,exD=88+((localBeat*38+exI*31)%76)
   circle(cos(exA)*exD,sin(exA)*exD-26,10+exI%3*5,'#fffaf0',4)
  }
  exBadge('野生狗奶',123,-142,P,174,.9,.07)
  label('吨吨吨',-127,124,35,F,8,-.08)
  break}
 case'wingsSeaTrain':{
  circle(155,-117,58,'#ffd77a',8,Y)
  for(let exI=0;exI<3;exI++){
   let exY=77+exI*23
   a.beginPath();a.moveTo(-240,exY);for(let exX=-240;exX<=240;exX+=15)a.lineTo(exX,exY+sin(localBeat*PI*1.3+exX*.035+exI)*8);a.lineTo(240,194);a.lineTo(-240,194);a.closePath();paint(['#51bfc8','#6ed8d0','#a5e9dc'][exI],4)
  }
  at(exV*35+5,33-exJ*7,1.02,.035*exV,()=>{
   for(let exI=2;exI>=0;exI--){
    let exX=(exI-1)*129
    plate(exX+6,9,142,86,'#393852',8);plate(exX,0,142,86,['#ff8966','#ffd15d','#75d8c6'][exI],8)
    plate(exX,34,126,22,K,5)
    for(let exJ2=0;exJ2<3;exJ2++)plate(exX-43+exJ2*43,-13,30,29,'#d6f6ff',6)
    circle(exX-40,52,16,K,6);circle(exX+40,52,16,K,6);line(F,4,exX-40,41,exX+40,41)
   }
   circle(-65,68,17,K,6);circle(-65,68,7,Y)
   poly('#fff1cf',5,-4,76,42,55,-2,10)
  })
  at(-155,-63,.83,-.15-.06*exV,()=>pic('exFly',0,0,1))
  for(let exI=0;exI<5;exI++)circle(-210+exI*38,-53-((localBeat*25+exI*17)%45),15+exI%2*7,'#fff4d9aa',4)
  exBadge('海边列车返程',109,128,Y,212,.8,.05)
  break}
 case'zhuanRed59':{
  at(0,-2-exJ*8,1.03,-.08+.025*exV,()=>{
   plate(8,11,289,231,K,10);plate(0,0,289,231,F,9)
   label('模拟卷 · 专升本',0,-82,25,K)
   for(let exI=0;exI<4;exI++)line('#9ca7b5',4,-105,-43+exI*29,107,-43+exI*29)
   let exShow=t>.46?'60':'59'
   label(exShow,10,38,132,exShow==='60'?P:K,0)
   line(P,13,-53,11,58,67);line(P,13,58,11,-53,67)
  })
  let exPenY=-127+exQ*236
  at(68,exPenY,1.12,-.42+.18*exV,()=>{
   plate(0,0,31,149,red,10);poly(F,5,-13,-75,-13,-128,13,-128,13,-75);label('红笔 +1',0,0,20,F,0,PI/2,0)
  })
  if(t>.56){
   at(-128,-111,.88,-.18,()=>{circle(0,0,54,'#fff4d0',8,red);circle(0,0,44,'none',4,red);label('上岸',0,3,26,red)})
  }
  exBadge('59 + 1 = 60',118,124,P,176,.8,.07)
  break}
 case'zhuanPaperPlane':{
  if(t<.58){
   let exFold=exQ
   at(-10,9-exJ*8,.95,-.11+.06*exV,()=>{
    plate(7,10,238,202,K,9);plate(0,0,238,202,F,9)
    for(let exI=0;exI<4;exI++)line('#8f9eae',4,-78,-56+exI*35,78,-56+exI*35)
    poly('#dce9f6',6,-119,-101,-119,-101+exFold*160,exFold*51,-101+exFold*160)
    poly('#bfd5ea',6,119,101,119,101-exFold*160,119-exFold*52,101-exFold*149)
    if(exFold>.38)line(K,5,-119,-101,24,24);if(exFold>.72)line(K,5,119,101,24,24)
   })
  }
  let exMove=cl((t-.5)*2.1),exPX=8+exMove*105,exPY=-8-exMove*92+exJ*24
  exPaperPlane(exPX,exPY,.72+exMove*.28,.1+.08*exV,exMove>.7?'#ffe26b':F)
  pic('exCool',-145,64+exV*5,.68,-.18)
  for(let exI=0;exI<5;exI++)line(F,5,-223+exI*13,21+exI*21,-143+exI*12,-8+exI*21)
  exBadge('试卷折成飞机',-101,-143,Y,231,.83,-.06)
  break}
 case'zhuanAbcd':{
  const exLetters=['A','B','C','D'],exCn=['甲','乙','丙','丁'],exDrop=[2,0,3,1]
  for(let exI=0;exI<4;exI++){
   let exX=-150+exI*100,exH=sin(localBeat*PI+exDrop[exI])*19
   at(exX,9-exH-.0,1,-.06+(exI-1.5)*.045,()=>{
    plate(6,8,83,130,K,8);plate(0,0,83,130,exI===exDrop[Math.floor(t*4)]?P:F,8)
    label(exLetters[exI],0,-18,65,exI===exDrop[Math.floor(t*4)]?F:K)
    label(exCn[exI],0,37,29,K)
   })
  }
  pic('exCool',134,84+exJ*8,.59,.16*exV)
  label('?',-174,-65,86,Y,9,.2*exV)
  exBadge('甲乙丙丁',-116,-145,blue,185,.88,-.07)
  break}
 case'zhuanPineSkewer':{
  for(let exI=0;exI<5;exI++){
   let exY=-120+exI*48
   line('#fff2d399',7,150+sin(localBeat*PI+exI)*18,exY,182+cos(localBeat*PI+exI)*23,exY-29)
  }
  at(8,-8-exJ*8,1.02,.07+.09*exV,()=>{
   line(K,19,-183,91,189,-108);line('#d49a62',10,-183,91,189,-108)
   for(let exI=0;exI<4;exI++){
    let exX=-124+exI*75,exY=47-exI*42
    plate(exX,exY,66,72,exI%2?'#b9663d':'#f0b25f',14)
    for(let exJ2=0;exJ2<3;exJ2++)line(K,5,exX-18+exJ2*17,exY-17,exX-8+exJ2*17,exY+17)
   }
   line('#4e9b67',8,-155,67,-193,44);line('#4e9b67',8,-145,53,-180,23)
  })
  pic('exDance',-151,88+exV*7,.74,-.16+.1*exV)
  exBadge('松针大油边',101,-143,Y,210,.84,.06)
  label('香迷糊了',117,126,37,F,8,.06)
  break}
 case'zhuanTakeoff':{
  for(let exI=0;exI<5;exI++){
   let exX=((exI*87+localBeat*32)%390)-195,exY=118-exI%3*39
   circle(exX,exY,27, '#fff8e8cc',4);circle(exX+21,exY+4,21,'#fff8e8cc',4)
  }
  exPaperPlane(-15+exV*55,36-exQ*153,.95+exQ*.08,-.36-.08*exV,Y)
  at(-54,93+exJ*7,.63,.1*exV,()=>pic('exFly',0,0,1.08))
  at(130,-58-exQ*45,.66,-.15+.12*exV,()=>{
   poly(K,8,-67,8,0,-44,67,8,0,30);line(K,8,0,-44,0,30);line(Y,4,0,-112,0,-44)
   plate(0,17,126,35,P,7);label('上 岸',0,18,23,F)
  })
  for(let exI=0;exI<6;exI++)sparkle(-165+exI*66,-151+exI%2*44,.27+(exI%3)*.08,.2*exI,F)
  exBadge('专升本起飞',-111,-144,P,203,.88,-.06)
  break}
 case'stormToast':{
  for(let exI=-1;exI<=1;exI+=2){
   let exClink=cl((t*.6+(exI+1)*.2))*26
   at(exI*92,24-exJ*8+exClink*.3,1.04,-exI*(.28-.12*exQ),()=>{
    plate(0,0,99,128,'#ffe8ed',8);plate(0,-17,75,89,exI<0?'#ff6990':'#ffd35e',6)
    line(F,8,0,53,0,109);plate(0,109,95,22,F,8)
   })
   at(exI*100,70+exJ*4,.86,exI*.2,()=>{plate(0,0,39,87,'#ffd0aa',17);circle(exI*21,0,17,'#ffd0aa',6)})
  }
  at(0,58-exJ*7,.83,.04*exV,()=>pic('exCool',0,0,1.12))
  circle(0,-12,18+exP*17,'#fff1a055',5,Y)
  line(Y,6,-174,-133,170,-133)
  for(let exI=0;exI<5;exI++){let exX=-150+exI*68;line(exI===2?P:F,6,exX,-133,exX,-154-exI%2*32)}
  exBadge('举杯 · 等鼓点',-101,-146,Y,227,.86,-.05)
  for(let exI=0;exI<6;exI++)sparkle(-160+exI*62,113+sin(exI)*25,.3,.2*exI,exI%2?F:P)
  break}
 case'stormFistDrop':{
  let exF=88+exQ*151-exJ*15
  exBurst(0,63,1.5+exP*.34,16,'#ffd65b88',.1*localBeat)
  at(0,exF,1.28,-.11+.08*exV,()=>fist(0,0,1.12))
  for(let exI=0;exI<3;exI++)circle(0,73,45+exI*31+exP*25,'none',7,exI===0?F:Y)
  bolt(-152,-15+.13*localBeat*30,1.05,.22);bolt(149,-38-.11*localBeat*30,.95,-.24)
  exBadge('砸！',0,-137,P,117,1.12,.06*exV)
  pic('exCool',-158,103+exJ*8,.52,.15*exV)
  label('咚',150,109,62,Y,10,-.12)
  break}
 case'stormMoshWall':{
  for(let exI=-2;exI<=2;exI++){
   let exH=sin(localBeat*PI+exI*.46)*17
   at(exI*81,112-exH,.52,.11*exI,()=>{circle(0,-22,30,'#302a4d',6);plate(0,45,48,84,'#302a4d',13)})
  }
  at(-exSide*.72,16+exV*13,.64,.14*exV,()=>pic('exCool',0,0,1.1))
  at(exSide*.74,23-exV*12,.58,-.14*exV,()=>pic('exBear',0,0,1.04))
  at(0,5-exJ*20,1.06,.16*exV,()=>pic('exDance',0,0,1.12))
  for(let exI=0;exI<3;exI++)bolt(-172+exI*161,-116+exI%2*33,.77,.18*exV+exI*.11)
  for(let exI=0;exI<8;exI++)line(exI%2?Y:F,5,-206+exI*58,136, -186+exI*58,113)
  exBadge('全员冲撞',0,-143,P,208,.9,.03*exV)
  break}
 case'octoberFlashStep':{
  plate(-207,5,48,282,'#40395f',8);plate(207,5,48,282,'#40395f',8)
  for(let exI=0;exI<7;exI++){
   let exY=-120+exI*48,exX=((exI*87+localBeat*94)%338)-169
   line('#fff3d766',5,exX,exY,exX+83,exY)
  }
  const stamp=flashTime(localBeat),elapsed=localBeat-stamp
  if(stamp<0)break
  let exShift=128*(stamp<3?1:-1)*(2*ease(elapsed*1.8)-1)
  for(let exI=-2;exI<=2;exI++)at(exShift+exI*25,20+exI*5,.85,-.15+.1*exV,()=>{a.globalAlpha=exI===0?1:.16+exI*.075;pic('exDash',0,0,1.06);a.globalAlpha=1})
  line(Y,7,-169,70,exShift-35,70);poly(Y,4,exShift-35,70,exShift-59,58,exShift-59,82)
  exBadge('闪身步',-113,-145,Y,173,.91,-.08)
  label('LEFT',-151,128,32,F,8,-.05);label('RIGHT',151,128,32,F,8,.05)
  break}
 case'octoberBearShiver':{
  let exShake=sin(localBeat*PI*8)*10,exShake2=cos(localBeat*PI*7)*5
  at(exShake,8-exJ*7,1.11+exP*.07,.09*sin(localBeat*PI*6),()=>pic('exBear',0,0,1.1),1-.025*exJ)
  for(let exI=0;exI<12;exI++){
   let exA=exI*tau/12,exR=118+(exI%3)*14,exX=exShake+cos(exA)*exR,exY=12+sin(exA)*exR
   line(F,5,exX,exY,exX+cos(exA)*23+exShake2,exY+sin(exA)*23)
  }
  for(let exI=0;exI<6;exI++)line(K,4,-181+exI*67,111+exShake, -168+exI*67,133+exShake)
  exSweat(-117,-91,.43,5,'#8ce1ff')
  exBadge('狗熊哆嗦毛',-96,-146,'#fff0c9',238,.86,-.05)
  label('哆嗦',135,121,45,Y,9,.08*exShake*.05)
  break}
 case'octoberRowWave':{
  for(let exR=2;exR>=0;exR--){
   for(let exC=0;exC<3;exC++){
    let exPhase=localBeat-exR*.2-exC*.06
    let exJump=abs(sin(exPhase*PI))*exQ*(.25+exR*.35)
    at((exC-1)*exSide*.62,24+exR*58-exJump*24,.48+exR*.03,.11*exC,()=>pic('exDance',0,0,1.04),1+.07*sin(exPhase*PI*2))
   }
   let exJit=sin((localBeat-exR*.18)*PI*7)*exR*exP*2
   line(F,4,-211+exJit,72+exR*58,211+exJit,72+exR*58)
  }
  exBadge('后排先学会',-105,-144,Y,216,.86,-.05)
  label('前排：?',-147,119,31,F,8,-.06)
  label('后排：会了',139,144,31,Y,8,.05)
  break}
 case'octoberNoHeartburn':{
  at(4,2-exJ*14,1.15,.12*exV,()=>pic('exPan',0,0,1.05),1+.03*exV)
  for(let exI=0;exI<5;exI++){
   let exU=(localBeat*.22+exI/5)%1
   at(cos(exI*1.8)*64,66-exU*158,.62,exI*1.2,()=>circle(0,0,13,exI%2?'#fff1c7':'#ff9d57',5))
  }
  pic('exCool',-151,77+exJ*10,.62,-.12*exV)
  at(142,95,1,.05,()=>{
   plate(0,0,95,52,F,7);plate(-28,0,29,20,P,4);label('¥ +9',16,0,23,K)
  })
  exBadge('不烧心',-117,-143,Y,172,.92,-.07)
  label('贵点也行',126,-116,36,F,8,.07)
  break}
 case'octoberDualSource':{
  plate(-exSide*.49,17,exSide*.9,278,'#ffffff77',6);plate(exSide*.49,17,exSide*.9,278,'#fff0c877',6)
  line(K,9,0,-128,0,154)
  let exPhase=sin(localBeat*PI)
  at(-exSide*.5,24-exJ*11,.67,.1*exPhase,()=>{a.globalAlpha=.22;pic('exDash',0,0,1.05);a.globalAlpha=1;pic('exDash',0,0,1.05)})
  at(exSide*.5,27+exPhase*8,.62,-.12*exPhase,()=>pic('exBear',0,0,1.06))
  label('A  教学',-exSide*.5,-116,30,K);label('B  现场',exSide*.5,-116,30,K)
  for(let exI=0;exI<2;exI++){
   let exS=exI?1:-1
   for(let exQ2=0;exQ2<6;exQ2++)line(exI?P:blue,5,exS*(21+exQ2*16),137-exQ2%3*12-exJ*18,exS*(28+exQ2*16),137-exQ2%3*12-exJ*18)
  }
  exBadge('SYNC  0.067s',0,128,'#fff2d2',206,.82,.02*exV)
  break}
 case'rainloveUmbrella':{
  for(let exI=0;exI<4;exI++)poly('#d9effe22',4,0,-90,(-1+exI)*58,159,(1+exI)*58,159)
  for(let exI=0;exI<16;exI++){
   let exX=((exI*71-localBeat*92)%470)-235,exY=((exI*67+localBeat*186)%320)-160
   line('#8fd7ffcc',5,exX,exY,exX-13,exY+37)
  }
  at(exV*7,37-exJ*7,1,.08*exV,()=>{
   pic('exCool',0,0,1.05)
   a.beginPath();a.moveTo(-147,-73);a.bezierCurveTo(-109,-174,109,-174,147,-73)
   a.bezierCurveTo(102,-107,59,-92,0,-73);a.bezierCurveTo(-59,-92,-102,-107,-147,-73);a.closePath();paint('#ff5d73',9)
   line(F,7,0,-151,0,-74);line(F,6,0,-143,-111,-75);line(F,6,0,-143,111,-75)
   line(K,9,0,-74,0,118);line(K,9,0,118,24,126);line(K,9,24,126,39,108)
  })
  for(let exI=-1;exI<=1;exI++)circle(exI*52+sin(localBeat*PI+exI)*13,-92-exJ*12,11+exI%2*4,'#b9e9ff',4,F)
  exBadge('司凤版雨爱',-93,-146,F,247,.85,-.04)
  break}
 case'rainloveCityMirror':{
  exSkyline(36,localBeat*.09)
  for(let exI=0;exI<8;exI++){
   let exX=(exI-3.5)*61,exH=55+((exI*43+27)%75)
   plate(exX,40+exH/2,49,exH,'#33426077',4)
  }
  plate(0,123,420,84,'#d5eff9cc',10)
  for(let exI=0;exI<4;exI++){
   let exR=28+((localBeat*.35+exI/4)%1)*105
   a.beginPath();a.ellipse(exV*18,121,exR,exR*.24,0,0,tau);a.strokeStyle=exI%2?F:'#75d9f2';a.lineWidth=5;a.stroke()
  }
  a.save();a.translate(0,151);a.scale(1,-.55);a.globalAlpha=.34;pic('exCool',exV*6,0,.65,.04*exV);a.restore()
  at(0,57+exV*5,.72,0,()=>pic('exCool',0,0,1.08))
  for(let exI=0;exI<10;exI++){
   let exX=-220+exI*48,exY=((localBeat*142+exI*61)%230)-110
   line('#9edfffcc',4,exX,exY,exX-9,exY+29)
  }
  exBadge('城市水洼倒影',-105,-143,F,244,.86,-.05)
  break}
 case'rainloveFloodTears':{
  circle(0,3,139,F,10);circle(0,-12,111,'#ffe2bf',0)
  for(let exS of[-1,1]){
   at(exS*50,-45,.9,-exS*.18,()=>{plate(0,0,79,43,F,8);circle(exS*13,1,17,K,5);circle(exS*19,-4,6,F)})
   a.beginPath();a.moveTo(exS*50,-19);a.bezierCurveTo(exS*73,39,exS*83,121,exS*124,158)
   a.lineTo(exS*79,158);a.bezierCurveTo(exS*69,85,exS*38,37,exS*25,-6);a.closePath();paint('#6ccfff',7)
   for(let exI=0;exI<4;exI++){
    let exY=22+exI*33+((localBeat*37)%22)
    circle(exS*(48+exI*18),exY,9+exI%2*4,F,3)
   }
  }
  at(0,61,1,0,()=>{a.beginPath();a.moveTo(-40,0);a.quadraticCurveTo(0,43,40,0);a.quadraticCurveTo(0,15,-40,0);a.closePath();paint(P,7)})
  line(K,8,-15,58,15,58)
  for(let exI=0;exI<5;exI++)circle(-190+exI*95,143+sin(localBeat*PI+exI)*7,24,'#5ab9eb99',4)
  exBadge('暴雨级情绪',0,-150,'#fff1c6',213,.9,-.03)
  label('破防',-150,-113,37,Y,9,-.16)
  break}
 case'rainloveOtherSea':{
  circle(137,-99,53,'#ffd26e',8,Y)
  for(let exI=0;exI<4;exI++){
   let exY=51+exI*28
   a.beginPath();a.moveTo(-240,exY);for(let exX=-240;exX<=240;exX+=14)a.lineTo(exX,exY+sin(localBeat*PI*1.2+exX*.035+exI)*10);a.lineTo(240,190);a.lineTo(-240,190);a.closePath();paint(['#4385c3','#54a4d2','#67c5dc','#86e0dc'][exI],4)
  }
  at(exV*22,19-exJ*14,1.06,-.09+.16*exV,()=>{
   poly('#fff7e4',9,-130,8,92,8,62,49,-88,49);line(K,8,0,-124,0,9)
   poly('#ff6377',8,0,-119,0,5,79,12);poly('#ffe37a',8,0,-119,0,5,-76,12)
   pic('exCool',6,-16,.58,.1*exV)
  })
  for(let exI=0;exI<5;exI++)circle(-175+exI*91,129+sin(localBeat*PI+exI)*10,20+exI%2*9,'#e9fbffcc',4)
  exBadge('海的那边',-105,-143,F,182,.9,-.06)
  for(let exI=0;exI<3;exI++)exNote(145+exI*20,-128+exI*25,.4,F,.1*exV)
  break}
 case'five20Alarm':{
  exBurst(0,-11,1.55+exP*.28,16,'#ffe79588',localBeat*.13)
  let exRattle=sin(localBeat*PI*7)*9
  at(exRattle,12-exJ*12,1.24+exP*.07,.16*exV,()=>pic('exClock',0,0,1.08),1-.025*exJ)
  for(let exI=0;exI<3;exI++){line(Y,7,-165-exI*18,-125+exI*18,-108-exI*11,-62+exI*13);line(Y,7,165+exI*18,-125+exI*18,108+exI*11,-62+exI*13)}
  label('05:20',0,137,57,K,12,-.03)
  pic('exCool',-154,85+exJ*9,.54,-.18+.1*exV)
  exBadge('天还没亮',133,-139,P,174,.83,.06)
  break}
 case'five20LastLight':{
  for(let exI=0;exI<6;exI++){
   let exX=-180+exI*72,exH=110+((exI*41)%88)
   plate(exX,22,63,exH,'#3c3b66',5)
   for(let exR=0;exR<4;exR++)for(let exC=0;exC<2;exC++){
    let exLit=exI===3&&exR===1&&exC===0
    plate(exX-15+exC*29,-12-exH/2+exR*24,18,15,exLit?Y:'#54537b',3)
   }
  }
  plate(38,-18,169,129,'#19192e',9);plate(38,-18,145,105,Y,5)
  line(K,7,38,-18,38,111);line(K,7,-38,-18,114,-18)
  pic('exCool',41,25+exJ*3,.61,.06*exV)
  plate(34,76,94,47,F,7);poly(K,5,19,67,49,67,34,40)
  circle(38,-20,97,'#ffe36520',0)
  for(let exI=0;exI<6;exI++)circle(-147+exI*53,128+sin(exI+localBeat*PI)*4,25,'#302e54',4)
  exBadge('最后一盏灯',-106,-144,F,213,.88,-.05)
  label('司凤版5:20AM',114,135,31,Y,8,.05)
  break}
 case'five20SunriseBand':{
  let exRise=exQ*78
  circle(0,94-exRise,73+exP*5,'#ffd262',8,Y)
  for(let exI=0;exI<10;exI++){let exA=tau*exI/10;line(Y,6,cos(exA)*89,94-exRise+sin(exA)*89,cos(exA)*123,94-exRise+sin(exA)*123)}
  for(let exI=0;exI<5;exI++)poly('#fff0b426',4,0,76-exRise,(-2+exI)*100,188,(1+exI)*92,188)
  plate(0,132,260,39,K,7);plate(0,126,234,23,'#ff8eb0',5)
  pic('exSinger',exV*15,27-exJ*13,1.02+exP*.07,.12*exV)
  at(-exSide*.7,60+exV*8,.58,-.08+.13*exV,()=>pic('exMic',0,0,1.04))
  at(exSide*.68,69-exV*7,.48,.08-.12*exV,()=>pic('exChoir',0,0,1.04))
  for(let exI=0;exI<5;exI++)exNote(-170+exI*83,-126+sin(localBeat*PI+exI)*33,.45,exI%2?F:Y,.12*exV)
  exBadge('清晨乐队开麦',-107,-144,P,236,.86,-.05)
  break}
 case'five20MorningUp':{
  exBurst(0,-17,1.46+exP*.3,15,'#fff5b999',localBeat*.095)
  at(exV*16,-26-exQ*57+exJ*7,1.11+exP*.08,.11*exV,()=>pic('exUp',0,0,1.08))
  for(let exI=0;exI<5;exI++){
   let exX=-170+exI*85
   at(exX,102+sin(localBeat*PI+exI*.3)*8,.44,.08*exI,()=>pic('exChoir',0,0,1.04))
  }
  pic('exCup',-165,85+exV*8,.54,-.15*exV)
  for(let exI=0;exI<9;exI++){
   let exA=exI*1.3,exD=94+exI%3*24
   line(Y,5,cos(exA)*exD,sin(exA)*exD-10,cos(exA)*(exD+23),sin(exA)*(exD+23))
  }
  exBadge('困意起立',-108,-146,Y,219,.88,-.05)
  label('起！',141,129,57,P,11,.12)
  for(let exI=0;exI<5;exI++)exNote(-146+exI*73,-111+((exI*47+localBeat*45)%75),.35,exI%2?F:P,.17*exV)
  break}
 default:break
 }
}

/* 梗拍！2026 · 终章《Call your name》· 0–65.2s 年度回顾
 * 满屏时间线：序幕 → 12 个月依次回放 → 年度全家福 → 拉远到放映厅 → 为玩家留一个空位。
 * 本文件会被拼接到 梗拍三连V3/show.js 的同一闭包内：
 *   memories = 12 × [id, 梗名, 背景色]（在 year.js 中定义，运行时读取，此处不在顶层求值）
 *   shot(id, 进度 0..0.999, localBeat, b, dx, kick, amp, rank) 负责在局部原点绘角色
 * 新增的常量/函数/状态全部使用 dec 前缀，不改动闭包内已有名字。
 */
const decBpm = 125.2;
const decScene = { monthStart: 5.76, monthLen: 3.2, months: 12, family: 44.16, flash: 46.15, pull: 51.2, pulled: 54.0, copyA: 54.0, copyB: 59.2, end: 65.2 };
const decMonthEn = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const decFallback = [
  ['bird', '疯狂的鸽子', T], ['fox', '雪山救狐狸', '#96dbff'], ['dance', '唐嘉祺摇', '#d2bbff'],
  ['napoleon', 'Napoleon', '#ffb45e'], ['tea', '来杯好茶摇一摇', '#ffd86b'], ['lolei', '落泪 DJ', '#9ec9ff'],
  ['fly', '中国人能飞', '#ff9a76'], ['wings', '梦的翅膀', '#b7a7ff'], ['zhuan', '专升本', '#7fe0c6'],
  ['gentle', '雨伞绅士', '#ffc46b'], ['flashDuo', '闪身步 × 狗熊哆嗦毛', '#8fb7ff'], ['snowflake', '弗雷尔卓德', '#93cdff']
];
try { if (typeof prop === 'function' && prop('camera')) asset('decCam', prop('camera')); } catch (e) {}
const decCream = '#fff4dd', decNightA = '#141123', decNightB = '#1d1736', decNightC = '#100d1d';

function decMems() {
  try { if (typeof memories !== 'undefined' && memories && memories.length) return memories; } catch (e) {}
  return decFallback;
}
function decMemAt(mems, k) { return (mems && mems[k]) || decFallback[((k % 12) + 12) % 12]; }
function decUnits(s) { let u = 0; for (const ch of String(s)) u += ch.charCodeAt(0) > 255 ? 1 : 0.62; return u || 1; }
function decFit(s, size, maxW) { return Math.min(size, maxW / decUnits(s)); }
function decW(s, size) { return decUnits(s) * size; }
function decRamp(t, a, b) { return cl((t - a) / (b - a)); }
function decEaseOut(x) { return 1 - (1 - cl(x)) ** 3; }
function decEaseInOut(x) { x = cl(x); return x < 0.5 ? 4 * x * x * x : 1 - ((-2 * x + 2) ** 3) / 2; }
function decPulse(t) {
  const b = t * decBpm / 60, h = (1 - (b % 1)) ** 4;
  return {
    b, h,
    k: soft ? 0 : cl(0.16 + 0.74 * h),
    a: soft ? 0 : cl(0.10 + 0.34 * Math.abs(sin(b * PI * 0.5)) + 0.22 * h)
  };
}

/* ---------- 夜色放映厅底图 ---------- */
function decStars(t, n, alpha) {
  for (let j = 0; j < n; j++) {
    const x = (j * 173.3 + 31 * sin(j * 2.1) + W * 1.3) % W;
    const y = (j * 97.7 + sin(j * 4.3) * 40 + H * 1.7) % H;
    const tw = 0.25 + 0.38 * (1 + sin(t * 1.35 + j * 1.7)) * 0.5;
    a.save(); a.globalAlpha = cl(alpha * tw);
    a.fillStyle = j % 5 === 0 ? Y : j % 7 === 0 ? '#ffb3c7' : F;
    a.beginPath(); a.arc(x, y, 0.9 + (j % 4) * 0.6, 0, tau); a.fill(); a.restore();
  }
}
function decBackdrop(t, gx, gy, gr, gc, starA) {
  a.save();
  const g = a.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, decNightA); g.addColorStop(0.55, decNightB); g.addColorStop(1, decNightC);
  a.fillStyle = g; a.fillRect(0, 0, W, H);
  const rg = a.createRadialGradient(W * gx, H * gy, 0, W * gx, H * gy, Math.max(W, H) * gr);
  rg.addColorStop(0, gc); rg.addColorStop(0.5, 'rgba(52,38,90,.32)'); rg.addColorStop(1, 'rgba(16,13,29,0)');
  a.fillStyle = rg; a.fillRect(0, 0, W, H);
  const R = Math.max(W, H) * 1.5;
  at(W * 0.5, H * 0.46, 1, soft ? 0 : t * 0.025, () => {
    for (let j = 0; j < 22; j++) { a.rotate(tau / 22); poly('#fffbed09', 0, 0, 0, 0, 0, R, -11, R, 11); }
  });
  a.save(); a.globalAlpha = 0.48; a.fillStyle = dots; a.fillRect(0, 0, W, H); a.restore();
  decStars(t, 46, starA);
  const vg = a.createRadialGradient(W / 2, H * 0.48, Math.min(W, H) * 0.26, W / 2, H * 0.5, Math.max(W, H) * 0.72);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(7,5,16,.72)');
  a.fillStyle = vg; a.fillRect(0, 0, W, H);
  a.restore();
}
function decFilm(t, alpha) {
  if (alpha <= 0.01) return;
  const bh = Math.max(12, Math.min(18, H * 0.022)), step = Math.max(28, W / 26), off = soft ? 0 : (t * 16) % step;
  a.save(); a.globalAlpha *= alpha;
  for (const top of [1, 0]) {
    const y = top ? 0 : H - bh;
    a.fillStyle = K; a.fillRect(0, y, W, bh);
    a.fillStyle = F;
    for (let x = -step + off; x < W + step; x += step) {
      a.beginPath(); a.roundRect(x, y + bh * 0.27, step * 0.42, bh * 0.46, 2.5); a.fill();
    }
  }
  a.restore();
}

/* ---------- 0–5.76s 序幕 ---------- */
function decIntro(t) {
  const { b, h } = decPulse(t);
  decBackdrop(t, 0.5, 0.43, 0.82, '#382c63', 1);
  const al = ease(cl(t / 0.85)) * (1 - ease(cl((t - (decScene.monthStart - 1.0)) / 0.95)));
  a.save(); a.globalAlpha = al;
  const R = Math.min(W, H);
  at(W * 0.5, H * 0.43, 1, 0, () => {
    for (let r = 0; r < 3; r++) circle(0, 0, R * (0.235 + r * 0.105), null, 2, '#fffbed16');
    at(0, 0, 1, soft ? 0 : t * 0.28, () => {
      for (let j = 0; j < 10; j++) { a.rotate(tau / 10); line('#fffbed14', 3, R * 0.075, 0, R * 0.24, 0); }
    });
  });
  const ts = decFit('2026', Math.min(H * 0.33, W * 0.4), W * 0.84);
  const titleY = H * (tall ? 0.345 : 0.39);
  const badgeY = Math.max(tall ? H * 0.15 : H * 0.155, titleY - ts * 0.64);
  at(W * 0.5, badgeY, 1, -0.03, () => {
    const bw = Math.min(W * 0.86, tall ? 340 : 430), bh = tall ? 38 : 46;
    plate(0, 0, bw, bh, Y, 4);
    label('★ 梗拍！2026 · 年度放映 ★', 0, 1, decFit('★ 梗拍！2026 · 年度放映 ★', tall ? 17 : 21, bw - 30), K);
  });
  const pop = 0.84 + 0.16 * ease(cl(t / 0.7)) + (soft ? 0 : 0.018 * sin(b * PI));
  at(W * 0.5, titleY + (soft ? 0 : 5 * sin(t * 1.7)), pop, soft ? 0 : -0.035 + 0.012 * sin(t * 0.9), () => {
    a.save(); a.globalAlpha *= 0.94; label('2026', ts * 0.047, ts * 0.053, ts, P, ts * 0.115); a.restore();
    label('2026', 0, 0, ts, Y, ts * 0.112, 0, ts * 0.045);
    const ds = Math.min(W, H) / 780;
    sparkle(-W * 0.30, -ts * 0.42, 1.35 * ds, 0.25);
    sparkle(W * 0.31, -ts * 0.30, 1.05 * ds, -0.2, F);
    bolt(W * 0.34, ts * 0.28, 0.72 * ds, 0.22);
    sparkle(-W * 0.35, ts * 0.36, 0.78 * ds, 0.2, P);
  });
  const sub = '十二个月 · 十二个热梗 · 一个你';
  const sy = titleY + ts * 0.62 + (tall ? 8 : 14);
  const sfs = decFit(sub, tall ? 19 : 26, W * 0.9);
  a.save(); a.globalAlpha *= 0.96; label(sub, W * 0.5, sy, sfs, F, Math.max(4, sfs * 0.2), -0.02, sfs * 0.06); a.restore();
  if (tall) pigeon(W * 0.5, H * 0.565, Math.min(0.6, W * 0.0013), 0.05 * sin(t * 1.5), h, 20 * abs(sin(b * PI)), 1);
  else pigeon(W * 0.815, H * 0.455, Math.min(0.78, H * 0.00088), -0.05 * sin(t * 1.3), h, 22 * abs(sin(b * PI)), -1);
  if (H >= 560) {
    const dotsN = 3, base = '回忆正在倒带';
    label(base, W * 0.5, H - (tall ? 88 : 64), tall ? 16 : 20, decCream, 3);
    for (let j = 0; j < dotsN; j++) circle(W * 0.5 + (decW(base, tall ? 16 : 20) * 0.5 + 16) + j * 10, H - (tall ? 88 : 64) + 2, 2.2, sin(t * 5 - j * 0.9) > 0 ? Y : '#6d6587');
  }
  a.restore();
  decFilm(t, al);
}

/* ---------- 5.76–44.16s · 12 个月依次回放 ---------- */
function decMonthBg(t, k, mems, alpha) {
  if (alpha <= 0.003) return;
  const mem = decMemAt(mems, k), color = mem[2] || T, { b, k: kick } = decPulse(t);
  a.save(); a.globalAlpha *= alpha;
  background(0, b, 0.35 + 0.5 * kick, false, color);
  const vg = a.createRadialGradient(W / 2, H * 0.45, Math.min(W, H) * 0.25, W / 2, H * 0.5, Math.max(W, H) * 0.72);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(25,23,41,.36)');
  a.fillStyle = vg; a.fillRect(0, 0, W, H);
  a.restore();
}
function decMonthBody(t, k, mems, alpha, ox, rot, sc) {
  if (alpha <= 0.003) return;
  const mem = decMemAt(mems, k), id = mem[0], name = String(mem[1] == null ? '' : mem[1]);
  const age = t - (decScene.monthStart + k * decScene.monthLen);
  const prog = cl(age / decScene.monthLen, 0.001, 0.999);
  const { b, k: kick, a: amp } = decPulse(t);
  const lb = age * decBpm / 60;
  const s = Math.min(H / 650, W / (tall ? 452 : 850)) * (tall ? 1.03 : 1);
  const dx = tall ? 148 : 276;
  a.save(); a.globalAlpha *= alpha;
  a.save(); a.globalAlpha *= 0.13;
  label(String(k + 1).padStart(2, '0'), W * 0.5 + ox * 0.5, H * 0.44, Math.min(H * 0.5, W * 0.5), F, 0, -0.055);
  a.restore();
  at(W * 0.5 + ox, H * (tall ? 0.42 : 0.43), s * sc, rot, () => {
    for (const side of [-1, 1]) {
      sparkle(side * dx, 110 * side + 15 * sin(b), 0.77 + 0.23 * kick, 0.25);
      bolt(dx * side, -99 * side, 0.88, 0.36 * side);
    }
    shot(id, prog, lb, b, dx, kick, amp, 2);
    if (amp > 0.02 && !soft) for (let m = 0; m < 7; m++) sparkle(199 * cos(tau * m / 7), 166 * sin(tau * m / 7), amp * 0.6, 0.2, Y);
  });
  const sw = tall ? 118 : 150, sh = tall ? 42 : 50, sfs = tall ? 20 : 23;
  at((tall ? W * 0.22 : W * 0.16) + ox * 0.8, tall ? H * 0.125 : H * 0.135, 1, -0.05, () => {
    plate(0, 0, sw, sh, K, 3);
    label(String(k + 1).padStart(2, '0'), -sw * 0.21, 1, sfs, Y);
    line(F, 3, -sw * 0.02, -sfs * 0.5, -sw * 0.02, sfs * 0.5);
    label(decMonthEn[k], sw * 0.2, 1, sfs * 0.72, F);
  });
  const fs = decFit(name, tall ? Math.min(H * 0.075, 62) : Math.min(H * 0.105, 86), W * 0.86);
  label(name, W * 0.5 + ox * 0.35, H * (tall ? 0.735 : 0.75), fs, Y, Math.max(5, fs * 0.13), -0.045, fs * 0.075);
  a.restore();
}
function decMonthStrip(t, k, mems) {
  const y = H - (tall ? 58 : 42), span = Math.min(W * 0.7, 520), cw = span + (tall ? 62 : 88), ch = tall ? 32 : 34;
  at(W * 0.5, y, 1, 0, () => {
    plate(0, 0, cw, ch, K, 3);
    for (let m = 0; m < 12; m++) {
      const x = -span / 2 + span * m / 11, past = m < k, cur = m === k;
      const r = cur ? (tall ? 11.5 : 12.5) : (tall ? 8.5 : 9.5);
      if (cur) { circle(x, 0, r + 3 + (soft ? 0 : 1.5 * decPulse(t).h), '#ffdf3955'); }
      circle(x, 0, r, cur ? Y : past ? (decMemAt(mems, m)[2] || F) : '#3a3454', cur ? 3 : 2, cur ? F : K);
      if (cur) label(String(m + 1), x, 1, r * 0.95, K);
      else if (past) label(String(m + 1), x, 1, r * 0.98, K);
    }
  });
}
function decMonths(t) {
  const mems = decMems(), ms = decScene.monthStart, L = decScene.monthLen, TR = 0.36;
  let k = Math.floor((t - ms) / L);
  k = max(0, min(11, k));
  const u = t - (ms + k * L);
  // 上一月保持到切点，再用同一进度交叉过渡。两个主体的权重始终合计为 1。
  if (k > 0 && u < TR) {
    const e = decEaseInOut(u / TR);
    decMonthBg(t, k - 1, mems, 1);
    decMonthBg(t, k, mems, e);
    decMonthBody(ms + k * L - .001, k - 1, mems, 1 - e, -W * .26 * e, -.06 * e, 1 - .08 * e);
    decMonthBody(t, k, mems, e, W * .26 * (1 - e), .06 * (1 - e), .92 + .08 * e);
  } else {
    decMonthBg(t, k, mems, 1);
    decMonthBody(t, k, mems, 1, 0, 0, 1);
  }
  decFilm(t, 1);
  decMonthStrip(t, k, mems);
}

/* ---------- 44.16–65.2s · 全家福 → 放映厅 → 留给你的空位 ---------- */
function decPhotoDims() {
  if (tall) { const w = Math.min(W * 0.94, 430); return { w, h: w * 1.30, cols: 3, rows: 4 }; }
  const w = Math.min(W * 0.72, H * 1.10, 1040);
  return { w, h: w * 0.68, cols: 4, rows: 3 };
}
function decTile(t, x, y, w, h, k, mems, opt) {
  const mem = decMemAt(mems, k), id = mem[0], name = String(mem[1] == null ? '' : mem[1]), color = mem[2] || T;
  const { b, k: kick, a: amp } = decPulse(t);
  const r = Math.max(8, Math.min(w, h) * 0.14);
  a.save();
  a.beginPath(); a.roundRect(x - w / 2, y - h / 2, w, h, r); a.clip();
  a.fillStyle = color; a.fillRect(x - w / 2, y - h / 2, w, h);
  at(x, y + h * 0.05, 1, 0, () => {
    for (let j = 0; j < 12; j++) {
      a.save(); a.rotate(j * tau / 12 + k * 0.37 + (soft ? 0 : t * 0.12));
      a.fillStyle = '#ffffff24'; a.beginPath(); a.moveTo(0, 0); a.lineTo(w * 0.26, -h * 0.72); a.lineTo(w * 0.42, -h * 0.72); a.closePath(); a.fill(); a.restore();
    }
  });
  const halfW = tall ? 235 : 280, halfH = 205;
  const st = Math.min(w * 0.5 / halfW, h * 0.46 / halfH);
  const dx = tall ? 148 : 276;
  const tk = soft ? 0 : cl(0.10 + 0.40 * kick), ta = soft ? 0 : cl(0.10 + 0.22 * amp);
  at(x, y - h * 0.055, st, 0, () => { shot(id, 0.3, b * 0.85 + k * 0.73, b, dx, tk, ta, 0); });
  a.restore();
  a.save();
  a.beginPath(); a.roundRect(x - w / 2, y - h / 2, w, h, r); a.strokeStyle = K; a.lineWidth = Math.max(3, w * 0.028); a.stroke();
  const br = Math.max(8, Math.min(13, w * 0.06));
  circle(x - w / 2 + br * 1.35, y - h / 2 + br * 1.35, br, K, 2.5, F);
  label(String(k + 1).padStart(2, '0'), x - w / 2 + br * 1.35, y - h / 2 + br * 1.4, br * 1.05, Y);
  if (opt && opt.names !== false) {
    const nfs = decFit(name, Math.max(10, Math.min(18, w * 0.085)), w * 0.86);
    label(name, x, y + h / 2 - Math.max(11, nfs * 0.82), nfs, F, Math.max(2, nfs * 0.16), 0, nfs * 0.06);
  }
  a.restore();
}
function decPhotoLocal(t, mems, dims, p) {
  const w = dims.w, h = dims.h, cols = dims.cols, rows = dims.rows, { b } = decPulse(t);
  const rad = Math.min(28, w * 0.036), bw = Math.max(6, w * 0.012);
  a.save();
  a.fillStyle = '#0a0815'; a.globalAlpha *= 0.5;
  a.beginPath(); a.roundRect(-w / 2 + 9, -h / 2 + 12, w, h, rad); a.fill();
  a.restore();
  a.save(); a.beginPath(); a.roundRect(-w / 2, -h / 2, w, h, rad); paint(F, bw, K); a.restore();
  const headH = h * 0.11, footH = h * 0.115, pad = w * 0.035, gap = w * 0.018;
  a.save();
  a.beginPath(); a.roundRect(-w / 2 + pad * 0.9, -h / 2 + headH * 0.34, w - pad * 1.8, headH * 0.76, Math.min(16, headH * 0.34)); paint(P, Math.max(3, w * 0.007), K);
  const title = '★ 梗拍！2026 · 年度全家福 ★';
  const tfs = decFit(title, headH * 0.55, w - pad * 3);
  label(title, 0, -h / 2 + headH * 0.75, tfs, F, Math.max(2, tfs * 0.13));
  a.restore();
  const footY = h / 2 - footH * 0.52, cap = '十二个月，一个都没少';
  const ffs = decFit(cap, Math.min(footH * 0.48, w * 0.058), w * 0.72);
  label(cap, -w * 0.055, footY, ffs, K);
  label('♥', w * 0.36, footY, ffs * 1.18, P, Math.max(2, ffs * 0.12));
  sparkle(w * 0.43, footY - ffs * 0.1, Math.min(0.55, w * 0.0006), 0.2, Y);
  const gridTop = -h / 2 + headH * 1.05, gridH = h - headH * 1.05 - footH * 0.96;
  const tw = (w - pad * 2 - gap * (cols - 1)) / cols;
  const th = (gridH - gap * (rows - 1)) / rows;
  for (let k = 0; k < 12; k++) {
    const col = k % cols, row = Math.floor(k / cols);
    const tx = -w / 2 + pad + tw / 2 + col * (tw + gap);
    const ty = gridTop + th / 2 + row * (th + gap);
    const ap = decEaseOut((t - (decScene.family + k * 0.055)) / 0.55);
    if (ap <= 0.001) continue;
    const scale = (0.52 + 0.48 * ap) * (1 + 0.012 * sin(b * PI + k));
    const ox = (1 - ap) * w * 0.05 * sin(k * 1.9);
    const oy = (1 - ap) * h * 0.10;
    const rr = (1 - ap) * (k % 2 ? 0.28 : -0.28);
    a.save(); a.globalAlpha *= cl(ap * 1.25);
    at(tx + ox, ty + oy, scale, rr, () => { decTile(t, 0, 0, tw, th, k, mems, { names: !tall || tw > 105 }); });
    a.restore();
  }
  if (p < 0.98) {
    const ta = (1 - p) * 0.96, tapeW = w * 0.13, tapeH = h * 0.036;
    for (const side of [-1, 1]) {
      a.save(); a.globalAlpha *= ta;
      at(side * w * 0.34, -h / 2 - h * 0.01, 1, side * 0.33, () => {
        a.beginPath(); a.roundRect(-tapeW / 2, -tapeH / 2, tapeW, tapeH, 4); paint(side < 0 ? Y : T, 3, K);
      });
      a.restore();
    }
  }
}
function decCinemaBack(t, p, geo) {
  if (p <= 0.002) return;
  a.save(); a.globalAlpha *= p;
  const cw = Math.min(W * 0.085, 92);
  for (const side of [-1, 1]) {
    const x0 = side < 0 ? -W * 0.015 : W * 1.015;
    a.beginPath(); a.moveTo(x0, 0); a.lineTo(x0 - side * cw * 1.45, 0);
    a.quadraticCurveTo(x0 - side * cw * 0.55, H * 0.5, x0 - side * cw * 1.12, H);
    a.lineTo(x0, H); a.closePath(); a.fillStyle = side < 0 ? '#5b2142' : '#511b3a'; a.fill();
    a.strokeStyle = K; a.lineWidth = 6; a.stroke();
    for (let f = 1; f <= 3; f++) {
      const fx = x0 - side * cw * 0.34 * f;
      a.beginPath(); a.moveTo(fx, 0); a.quadraticCurveTo(fx + side * cw * 0.22, H * 0.5, fx + side * cw * 0.06, H);
      a.strokeStyle = '#37122d'; a.lineWidth = Math.max(4, cw * 0.075); a.stroke();
    }
  }
  const rg = a.createRadialGradient(W / 2, geo.cy, geo.frameH * 0.25, W / 2, geo.cy, Math.max(W, H) * 0.5);
  rg.addColorStop(0, 'rgba(255,226,160,.32)'); rg.addColorStop(0.45, 'rgba(255,180,120,.12)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
  a.fillStyle = rg; a.fillRect(0, 0, W, H);
  const fg = a.createLinearGradient(0, H * 0.5, 0, H);
  fg.addColorStop(0, 'rgba(10,8,20,0)'); fg.addColorStop(0.4, 'rgba(9,7,18,.55)'); fg.addColorStop(1, 'rgba(6,5,14,.92)');
  a.fillStyle = fg; a.fillRect(0, H * 0.45, W, H * 0.55);
  a.restore();
}
function decSeat(t, x, y, w, h, color, num, empty) {
  if (empty) {
    const pulse = soft ? 0.08 : 0.12 + 0.1 * sin(t * 2.4);
    const rg = a.createRadialGradient(x, y, 0, x, y, h * 3.1);
    rg.addColorStop(0, 'rgba(255,225,150,' + (0.48 + pulse) + ')'); rg.addColorStop(0.5, 'rgba(255,200,110,.16)'); rg.addColorStop(1, 'rgba(255,200,110,0)');
    a.fillStyle = rg; a.fillRect(x - h * 3.4, y - h * 4.2, h * 6.8, h * 8);
    a.save();
    a.beginPath(); a.roundRect(x - w / 2, y - h / 2, w, h, w * 0.32); a.fillStyle = '#fff2cf'; a.fill();
    a.strokeStyle = K; a.lineWidth = Math.max(3, w * 0.085); a.stroke();
    a.beginPath(); a.roundRect(x - w * 0.3, y - h * 0.33, w * 0.6, h * 0.55, w * 0.16);
    a.setLineDash([Math.max(3, w * 0.13), Math.max(3, w * 0.11)]); a.strokeStyle = K; a.lineWidth = Math.max(2, w * 0.05); a.stroke(); a.setLineDash([]);
    label('♥', x, y - h * 0.02, Math.max(10, w * 0.52), P, Math.max(2, w * 0.06));
    a.beginPath(); a.roundRect(x - w * 0.58, y + h * 0.43, w * 1.16, h * 0.2, w * 0.09); a.fillStyle = Y; a.fill(); a.strokeStyle = K; a.lineWidth = Math.max(2, w * 0.07); a.stroke();
    a.restore();
  } else {
    a.save();
    a.beginPath(); a.roundRect(x - w / 2, y - h / 2, w, h, w * 0.32); a.fillStyle = color; a.fill();
    a.strokeStyle = K; a.lineWidth = Math.max(2.5, w * 0.085); a.stroke();
    a.beginPath(); a.roundRect(x - w * 0.56, y + h * 0.3, w * 1.12, h * 0.24, w * 0.09); a.fillStyle = 'rgba(15,12,30,.28)'; a.fill();
    const br = Math.min(w * 0.33, h * 0.29);
    circle(x, y - h * 0.05, br, F, Math.max(1.5, w * 0.05));
    label(String(num), x, y - h * 0.04, Math.max(8, br * 1.18), K);
    a.restore();
  }
}
function decSeatScene(t, p, geo, mems) {
  if (p <= 0.002) return;
  const { seatY, seatW, seatH, emptyX, emptyY, emptyW, emptyH, beamTop, beamBottom, labelY, pillW, pillH, labelFs } = geo;
  a.save(); a.globalAlpha *= p;
  const bl = soft ? 0 : 8 * sin(t * 1.8);
  a.save();
  const bg = a.createLinearGradient(0, beamBottom, 0, emptyY);
  bg.addColorStop(0, 'rgba(255,232,170,.03)'); bg.addColorStop(0.65, 'rgba(255,226,150,.15)'); bg.addColorStop(1, 'rgba(255,226,150,.24)');
  a.fillStyle = bg; a.beginPath();
  a.moveTo(emptyX - pillW * (tall ? 0.22 : 0.25), beamBottom);
  a.lineTo(emptyX + pillW * (tall ? 0.22 : 0.25), beamBottom);
  a.lineTo(emptyX + emptyW * (tall ? 1.3 : 1.15) + bl, emptyY);
  a.lineTo(emptyX - emptyW * (tall ? 1.3 : 1.15) + bl, emptyY);
  a.closePath(); a.fill();
  for (let j = 0; j < 9; j++) {
    let u = ((t * 0.09 + j / 9) % 1);
    circle(emptyX + sin(j * 2.3 + t * 0.7) * emptyW * 0.7, beamBottom + (emptyY - beamBottom) * u, 1.6 + (j % 3) * 0.7, '#ffe7ad', 0);
  }
  a.restore();
  for (let j = 0; j < 12; j++) {
    const slot = j < 6 ? j : j + 1, dxs = slot - 6;
    const x = emptyX + dxs * geo.seatStep, sz = 1 - abs(dxs) * 0.016;
    const col = decMemAt(mems, j)[2] || F;
    decSeat(t, x, seatY + abs(dxs) * 1.1, seatW * sz, seatH * sz, col, j + 1, false);
  }
  decSeat(t, emptyX + bl * 0.4, emptyY, emptyW, emptyH, Y, 13, true);
  a.restore();
  const la = decEaseOut(decRamp(t, 53.4, 54.5));
  if (la > 0.005) {
    a.save(); a.globalAlpha *= la;
    at(emptyX + bl * 0.4, labelY + (1 - la) * 14, 0.86 + 0.14 * la, -0.035 + (soft ? 0 : 0.012 * sin(t * 1.5)), () => {
      poly(Y, 4, -10, pillH / 2 - 1, 10, pillH / 2 - 1, 0, pillH / 2 + 14);
      plate(6, 7, pillW, pillH, K, 3);
      plate(0, 0, pillW, pillH, Y, 4);
      label('空位 · 留给你', 0, 1, labelFs, K);
      sparkle(-pillW / 2 + labelFs * 0.6, -pillH / 2 - 2, 0.36, 0.2, P);
      sparkle(pillW / 2 - labelFs * 0.6, -pillH / 2 - 2, 0.32, -0.2, F);
    });
    a.restore();
  }
}
function decFinale(t) {
  const mems = decMems(), dims = decPhotoDims(), { b, h, k: kick } = decPulse(t);
  const p = decEaseInOut(decRamp(t, decScene.pull, decScene.pulled));
  const baseY = H * (tall ? 0.535 : 0.525);
  const compact = !tall && H < 540;
  const targetH = tall ? Math.min(H * 0.315, 300) : compact ? H * 0.265 : Math.min(H * 0.37, 336);
  const cs = targetH / dims.h;
  const headerSafe = tall ? 64 : 46;
  const targetY = Math.max(H * (tall ? 0.245 : 0.255), headerSafe + targetH / 2);
  const cy = baseY + (targetY - baseY) * p;
  const sc = 1 + (cs - 1) * p;
  const rot = (1 - p) * (soft ? 0 : -0.018 + 0.007 * sin(t * 0.85));
  const frameH = dims.h * sc, screenBottom = cy + frameH / 2;
  const seatSpan = Math.min(W * 0.9, 1120), seatStep = seatSpan / 13;
  const seatW = seatStep * (tall ? 0.84 : 0.78), seatY = H * (compact ? 0.76 : tall ? 0.805 : 0.80);
  const seatH = tall ? Math.min(44, Math.max(34, H * 0.045)) : Math.min(seatW * 1.28, compact ? Math.max(40, Math.min(44, H * 0.11)) : Math.max(44, H * 0.105));
  const emptyX = W / 2, emptyY = seatY, emptyW = seatW * (tall ? 1.24 : 1.18), emptyH = seatH * 1.12;
  const lh = compact ? 30 : tall ? 32 : 38;
  const labelFs = compact ? 18 : tall ? 20 : 25;
  const pillW = decW('空位 · 留给你', labelFs) + labelFs * 2.0;
  const emptyTop = emptyY - emptyH / 2;
  const labelY = emptyTop - lh * 0.5 - (compact ? 8 : 10);
  const pillTop = labelY - lh / 2;
  const copyA = '再听见这些歌，', copyB = '愿你还记得，当时笑着的自己。';
  const fsB = decFit(copyB, tall ? 21 : compact ? 21 : 33, W * 0.9);
  const fsA = decFit(copyA, tall ? 21 : compact ? 20 : 33, W * 0.9);
  const yB = pillTop - fsB * 1.1 - (compact ? 8 : 14);
  const yA = yB - (fsA + fsB) * 0.56 - (compact ? 8 : 12);
  const geo = { dims, p, baseY, targetY, cy, sc, rot, frameH, screenBottom, beamBottom: screenBottom, seatSpan, seatStep, seatW, seatY, seatH, emptyX, emptyY, emptyW, emptyH, labelY, pillW, pillH: lh, labelFs, fsA, fsB, yA, yB, compact, copyA, copyB };
  decBackdrop(t, 0.5, 0.44 - p * 0.1, 0.8, '#3a2d63', 1);
  if (p > 0.002) decCinemaBack(t, p, geo);
  a.save();
  at(W * 0.5, cy + (1 - p) * (soft ? 0 : 3 * sin(t * 1.5)), sc, rot, () => decPhotoLocal(t, mems, dims, p));
  a.restore();
  if (p < 0.98) {
    const camS = Math.min(0.38, dims.w * 0.001, dims.h * 0.0016);
    const camX = W * 0.5 + dims.w * sc * 0.375, camY = cy - dims.h * sc * 0.5 - Math.max(6, dims.h * sc * 0.02);
    if (H >= 470) {
      const shake = (soft ? 0 : Math.sin(t * 40) * 0.03 * Math.exp(-Math.pow((t - decScene.flash) / 0.16, 2)));
      a.save(); a.globalAlpha *= (1 - p);
      at(camX, camY, camS, -0.06 + shake + (soft ? 0 : 0.025 * sin(t * 2.2)), () => pic('decCam', 0, 0, 1));
      a.restore();
    }
    const sa = decRamp(t, 46.0, 46.12) * (1 - decRamp(t, 46.7, 47.15));
    if (sa > 0.01) {
      a.save(); a.globalAlpha *= sa * (1 - p);
      label('咔嚓！', W * 0.5 + dims.w * sc * 0.22, cy + dims.h * sc * 0.16, Math.min(44, dims.w * 0.052), Y, 7, -0.13, 4);
      a.restore();
    }
    const below = H - (cy + frameH / 2);
    const ca = decRamp(t, 46.35, 47.1) * (1 - decRamp(t, 51.1, 51.7)) * (1 - p);
    if (below > (tall ? 52 : 40) && ca > 0.01) {
      a.save(); a.globalAlpha *= ca;
      const cfs = Math.min(26, below * 0.36);
      label(score ? '你跟着音乐，敲下了 '+score+' 拍。' : '还记得一月的那只鸽子吗？', W * 0.5, cy + frameH / 2 + below * 0.48, cfs, decCream, Math.max(4, cfs * 0.18), -0.015, cfs * 0.06);
      a.restore();
    }
    if (!soft && t > 45.9 && t < 46.6) {
      const fl = Math.exp(-Math.pow((t - decScene.flash) / 0.075, 2)) * 0.78 + Math.exp(-Math.pow((t - decScene.flash - 0.42) / 0.16, 2)) * 0.16;
      if (fl > 0.01) { a.save(); a.globalAlpha = Math.min(0.8, fl); a.fillStyle = F; a.fillRect(0, 0, W, H); a.restore(); }
    } else if (soft && t > 46.0 && t < 46.4) {
      a.save(); a.globalAlpha = 0.16 * (1 - decRamp(t, 46.05, 46.4)); a.fillStyle = F; a.fillRect(0, 0, W, H); a.restore();
    }
  }
  if (p > 0.01) decSeatScene(t, p, geo, mems);
  const aA = decRamp(t, decScene.copyA, decScene.copyA + 1.4) * (1 - 0.10 * decRamp(t, decScene.copyB, decScene.copyB + 1.3));
  const aB = decRamp(t, decScene.copyB, decScene.copyB + 1.3);
  if (aA > 0.01) {
    a.save(); a.globalAlpha *= aA;
    const g = a.createLinearGradient(0, yA - fsA * 1.5, 0, yB + fsB * 1.5);
    g.addColorStop(0, 'rgba(11,8,21,0)'); g.addColorStop(0.28, 'rgba(11,8,21,.58)'); g.addColorStop(0.74, 'rgba(11,8,21,.58)'); g.addColorStop(1, 'rgba(11,8,21,0)');
    a.fillStyle = g; a.fillRect(0, yA - fsA * 1.5, W, (yB + fsB * 1.5) - (yA - fsA * 1.5));
    label(copyA, W * 0.5, yA + (1 - aA) * 10, fsA, decCream, Math.max(4, fsA * 0.18), 0, fsA * 0.06);
    a.restore();
  }
  if (aB > 0.01) {
    a.save(); a.globalAlpha *= aB;
    const g = a.createLinearGradient(0, yA - fsA * 1.5, 0, yB + fsB * 1.5);
    g.addColorStop(0, 'rgba(11,8,21,0)'); g.addColorStop(0.28, 'rgba(11,8,21,.58)'); g.addColorStop(0.74, 'rgba(11,8,21,.58)'); g.addColorStop(1, 'rgba(11,8,21,0)');
    a.fillStyle = g; a.fillRect(0, yA - fsA * 1.5, W, (yB + fsB * 1.5) - (yA - fsA * 1.5));
    label(copyB, W * 0.5, yB + (1 - aB) * 10, fsB, Y, Math.max(4, fsB * 0.2), 0, fsB * 0.065);
    const bw = decW(copyB, fsB);
    sparkle(W * 0.5 - bw / 2 - fsB * 0.85, yB, 0.36, 0.25, F);
    sparkle(W * 0.5 + bw / 2 + fsB * 0.85, yB, 0.36, -0.25, Y);
    a.restore();
  }
  decFilm(t, 1 - decRamp(t, decScene.family, decScene.family + 0.65));
  if (t < decScene.family + 0.38) {
    a.save(); a.globalAlpha = (1 - ease(cl((t - decScene.family) / 0.38))) * 0.55; a.fillStyle = F; a.fillRect(0, 0, W, H); a.restore();
  }
  if (t > decScene.end - 1.4) {
    const s = decRamp(t, decScene.end - 1.4, decScene.end);
    a.save(); a.globalAlpha = s * 0.12; a.fillStyle = '#05040b'; a.fillRect(0, 0, W, H); a.restore();
  }
}

function december(t) {
  a.lineJoin = a.lineCap = 'round';
  t = min(decScene.end,max(0,t));
  if (t < decScene.monthStart) { decIntro(t); return; }
  if (t < decScene.family) { decMonths(t); return; }
  decFinale(t);
}

// Two-tone pixel sprites, drawn at integer cell coordinates.
function mosaicGear(l,kick){
 const colors={X:'#19172b',s:'#576283',g:'#a9bade',w:'#fffde6',r:'#d83c51',y:'#ffc937',b:'#4640a5'}
 function pixels(rows){
 rows.forEach((row,y)=>[...row].forEach((key,x)=>{
 if(colors[key]){a.fillStyle=colors[key];a.fillRect(x*12-row.length*6,y*12-rows.length*6,12.2,12.2)}
 }))
 }
 const swing=soft?0:sin(PI*l)
 at(75,-30-kick*18,1.35,.52+.18*swing,()=>pixels([
 '      X  ','     XwX ','    XwwX ','   XwwgX ','   XwggX ','   XwgX  ','   XwgX  ','   XwgX  ','   XwgX  ','   XgsX  ',' XXXXXX  ',' XyyyyyX ','  XXrXX  ','   XsX   ','   XsX   ','   XyX   ','   XXX   ']))
 at(-55,0+12*swing,1.36,-.17-.12*swing,()=>pixels([
 '     XXX     ','  XXXyyyXXX  ','XXyyyswsyyyXX','XygbbbbbbbgyX','XygbbbybbbgyX','XygbbywybbgyX','XygbywrwybgyX','XygbbywybbgyX','XygbbbybbbgyX',' XygbbbbbgyX ',' XysgbbbgsyX ','  XysgggsyX  ','   XysssyX   ','    XyyyX    ','     XXX     ']))
 plate(0,159,216,42,K,2);label('版权限制 · 马赛克',0,159,21,F)
}
asset('pipaFace',`<path fill="#d69662" d="M-70-39Q-86 1-49 42Q9 92 65 35L68-60Z"/>
<path fill="#17141c" d="M-73-3Q-111-78-58-69Q-62-108-20-89Q10-115 36-85Q104-94 70-9L50-49Q12-28-31-46L-60-25Z"/>
<path stroke="#5f4540" stroke-width="5" fill="none" d="M-73-46Q-38-88 9-72M-20-61Q24-76 52-55"/>
<path fill="#fff4c6" stroke-width="4" d="M-59-7Q-34-27-21-7Q-41 3-59-7ZM7-9Q24-30 52-17Q36 1 7-9Z"/>
<g stroke="none" fill="#281824"><circle cx="-29" cy="-10" r="7"/><circle cx="36" cy="-16" r="8"/></g>
<path stroke-width="5" fill="none" d="M-60-22l26-7M12-30l31-4M-6-7l-7 20 14-3"/>
<path fill="#772329" stroke-width="4" d="M-25 29Q14 33 45 11Q31 53-25 29Z"/><path stroke="#fff0bc" stroke-width="4" d="M-8 30L30 20"/>`)
asset('pipaCrouch',`<path fill="#17141f" d="M-105 30Q-84-4-58-83L4-84L43 2Q92-14 129 15L77 107L42 107L63 47L-11 65L-46 102L-91 102L-68 65Q-113 61-105 30Z"/>
<path fill="#353342" d="M-95 10Q-61 0-25 19Q-6 49-30 61L-75 77L-110 65Z"/>
<path fill="#3e3948" d="M-64-69L-37-17L18-5L25-32L-4-46L-9-75Z"/>
<path fill="#d67e43" d="M10-13L40-19L45 6L18 10Z"/>
<path fill="#17141f" d="M-47-84Q-40-145 13-125Q49-113 23-65L-30-55Z"/>
<path fill="#ffb633" stroke-width="3" d="M-20-95L-1-89L-5-83L-20-86ZM10-90L30-97L25-86L12-84Z"/>
<path fill="none" stroke="#9a8593" stroke-width="4" d="M-89 19L-56 13L-41 34M-36 67L-8 43L48 36M76 44L94 34"/>`)
asset('pipaGun',`<path fill="#454657" stroke-width="5" d="M0-10H113V7H58L36 49L15 42L26 8H0Z"/>
<path fill="none" stroke="#97b2c9" stroke-width="4" d="M12-6H100"/><path fill="#d69864" d="M-9 6Q5-8 26 8L20 31L-16 25Z"/>`)
function pipaScene(b){
 // 每个圆点节拍都是一次“啪”：先后坐、命中后臀，再腾空落下。
 const cues=charts[i]||[],lastCue=cues.findLast?cues.findLast(n=>n<=b):[...cues].reverse().find(n=>n<=b)??-99;
 const age=b-lastCue,shot=age>=0&&age<.64,shotAge=shot?age:99;
 const u=((b%8)+8)%8,phase=((b%1)+1)%1,groove=soft?0:pow(1-phase,4),pulse=cuePower(b);
 const recoil=shot?pow(cl(1-shotAge/.21),1.35)*(soft?.58:1):0;
 const flash=shot?cl(1-shotAge/.135):0,hitK=shot?cl(1-shotAge/.25):0;
 const shout=shot?cl(1-shotAge/.42):0,beam=shot?cl(1-shotAge/.105):0;
 const launch=shot?cl((shotAge-.045)/.40):0,jump=shot?sin(PI*launch):0;
 const landing=shot?cl((shotAge-.43)/.055)*cl((.64-shotAge)/.12):0;
 const close=soft?0:cl((u-3.8)*1.4)*cl((6.1-u)*1.4),dx=tall?109:165;
 const baseS=min(W/490,H/610),room=max(1,W*.965/(445*baseS));
 const zoom=soft?1:min(1+.026*groove+.052*max(hitK,beam)+.012*close,room);
 const camX=W/2+(soft?0:4*beam*dx/165),camY=H*(tall?.445:.433)-(soft?0:4.5*groove+5*beam);
 const camR=soft?0:-.007*sin(b*PI)+.004*beam;
 a.fillStyle=wash(0,H,'#140d1c','#54242a','#b36d3d');a.fillRect(0,0,W,H);
 let halo=a.createRadialGradient(W/2,H*.405,10,W/2,H*.405,max(W,H)*.56);
 halo.addColorStop(0,'rgba(255,218,142,.32)');halo.addColorStop(.5,'rgba(197,92,54,.12)');halo.addColorStop(1,'rgba(20,10,22,0)');
 a.fillStyle=halo;a.fillRect(0,0,W,H);
 // 后景红帘与中心暖光，不随镜头平移，推进时形成景深。
 at(W/2,H*.445,baseS,0,()=>{
  for(let side of [-1,1])for(let n=0;n<6;n++){
   const x=side*(246+105*n);
   poly(n%2?'#842e2d':'#571c27',4,x,-600,x+85*side,-600,x+65*side,390,x-116*side,390);
   line(n%2?'#b94e43':'#7f2b37',3,x+18*side,-500,x-8*side,320);
  }
  poly('#ffe1a026',0,-176,-300,-72,-300,218,178,-34,178);
 });
 a.fillStyle=dots;a.fillRect(0,0,W,H);
 at(camX,camY,baseS*zoom,camR,()=>{
  // 木质小舞台、柔光幕与顶灯。光只落在舞台内部，冷暖缓慢呼吸。
  oval(0,145,263,25,'#160d1877');
  plate(7,10,459,357,'#0d0913',8);
  plate(0,0,445,346,'#4a2929',8);
  plate(0,0,424,325,'#382326',4);
  for(let k=0;k<10;k++)line('#8a493a',3,-205,-141+31*k,205,-141+31*k);
  a.save();a.globalAlpha=(soft?.32:.38+.09*max(pulse,groove));
  poly('#ffd48d47',0,-154,-302,-48,-302,224,175,-22,175);
  poly('#fff0be24',0,-62,-284,18,-284,158,175,35,175);a.restore();
  for(let n=0;n<9;n++){
   const x=-176+n*44,lamp=soft?(n%2?.74:.38):.42+.3*max(pulse,groove*.75)+.18*sin(b*PI+n*1.7);
   circle(x,-163,3.5+lamp*1.4,n%2?'#ffd36a':'#fff3c4',2,K);
  }
  // 角色脚下的接地阴影；腾空时缩小，落地后重新压回地面。
  const rightBaseX=dx+13,lift=cl(jump),rightX=rightBaseX+(soft?2:15)*lift,rightY=24-(soft?11:49)*lift-(soft?0:2.2*abs(sin(b*PI)))*(1-jump);
  const rightR=soft?0:.13*jump+.045*recoil,rightScale=.95;
  oval(-dx+8,140,104,18,'#160f1966');
  oval(rightBaseX+12,141,104,19,'#160f1966');
  oval(rightX+12,148,98-20*lift,19-4*lift,'#100b1270');
  // 右侧蹲姿永不翻转，始终朝右；受击后沿抛物线向右前方弹起并落下。
  at(rightX,rightY,rightScale*(1+.045*landing),rightR,()=>pic('pipaCrouch',0,0,1),rightScale*(1-.075*landing));
  // 左侧射手：后坐时手、枪和枪口一起上扬，身体只做小幅反冲。
  const leftS=1+.02*close,leftR=(soft?0:.018*sin(b*PI))-.028*recoil,leftX=-dx-(soft?0:3*recoil),leftY=4-(soft?0:2.5*groove);
  const gunX=27-12*recoil,gunY=24-5*recoil,gunR=.115-.34*recoil;
  at(leftX,leftY,leftS,leftR,()=>{
   line(K,34,-19,65,-46,140);line(K,36,13,67,42,140);
   poly('#161720',6,-57,-35,33,-38,51,74,-44,74);
   poly(F,4,-27,-35,18,-37,10,32);
   poly(K,0,-7,-24,0,-12,6,-24,12,18,0,31,-5,13);
   pic('pipaFace',-12,-84,.79+.045*close,.18+.06*sin(PI*b));
   line('#100f17',33,24,-18,gunX-3,gunY-2);
   pic('pipaGun',gunX,gunY,.78,gunR);
  });
  const cs=cos(leftR),sn=sin(leftR),mxL=gunX+108*.78*cos(gunR),myL=gunY+108*.78*sin(gunR);
  const muzzleX=leftX+leftS*(mxL*cs-myL*sn),muzzleY=leftY+leftS*(mxL*sn+myL*cs);
  // 后臀外缘的局部命中点，跟随角色一起旋转、腾空，但弹道只画在身体外侧。
  const hxL=-104,hyL=34,rc=cos(rightR),rs=sin(rightR);
  const hitX=rightX+rightScale*(hxL*rc-hyL*rs),hitY=rightY+rightScale*(hxL*rs+hyL*rc);
  const baseHitX=rightBaseX+rightScale*hxL,baseHitY=24+rightScale*hyL;
  if(beam>0&&hitX>muzzleX+8){
   const gap=hitX-muzzleX-5,gy=hitY-muzzleY,gapL=Math.hypot(gap,gy),ux=gap/gapL,uy=gy/gapL;
   const spread=(soft?2:3.5)+2.3*flash;
   a.save();a.globalAlpha=.35+.65*beam;
   poly('#ffd047',0,muzzleX+ux*3-uy*spread,muzzleY+uy*3+ux*spread,hitX-ux*4,muzzleY+uy*gapL*.96,hitX-ux*4,hitY-uy*3,muzzleX+ux*3+uy*spread,muzzleY+uy*3-ux*spread);
   line('#fff9d6',2.4,muzzleX+ux*5,muzzleY+uy*5,hitX-ux*5,hitY-uy*5);a.restore();
  }
  if(flash>0){
   const fs=(soft?.58:1)*(.62+.62*flash),fa=-.05+gunR*.48;
   at(muzzleX,muzzleY,fs,fa,()=>{poly(Y,3,0,0,20,-10,16,-3,43,0,16,3,20,10,0,0);circle(1,0,6,F,2)});
  }
  if(hitK>0){
   const spark=soft?.58:1;
   sparkle(hitX,hitY,(.72+.95*hitK)*spark,-.13+.2*hitK,Y);
   a.save();a.globalAlpha=.25+.75*hitK;
   for(let n=0;n<5;n++){
    const an=PI*.76+n*PI*.13,d1=13+11*(1-hitK),d2=d1+10+7*hitK;
    line(n%2?F:Y,3,hitX+cos(an)*d1,hitY+sin(an)*d1,hitX+cos(an)*d2,hitY+sin(an)*d2);
   }
   a.restore();
  }
  // 奶油色漫画烟团，无血、无写实伤痕。
  if(shot&&shotAge<.34){
   const q=shotAge/.34;a.save();a.globalAlpha=(1-q)*.68;
   circle(baseHitX-13-15*q,baseHitY-10-17*q,7+8*q,'#f6e8d2',3,K);
   circle(baseHitX-25-20*q,baseHitY-24-23*q,5+6*q,'#ead8c3',3,K);
   circle(baseHitX+4-9*q,baseHitY-30-26*q,4+5*q,'#fff2d9',3,K);a.restore();
  }
  if(landing>0){
   const q=cl((shotAge-.43)/.18);a.save();a.globalAlpha=.6*landing;
   for(let side of [-1,1])for(let n=0;n<2;n++)circle(rightBaseX+side*(53+n*24+24*q),137-n*7-9*q,6+n*2+5*q,'#ecd9bd',3,K);
   a.restore();
  }
  if(shout>0){
   const t=cl(shotAge/.42),pop=ease(cl(shotAge/.055));
   a.save();a.globalAlpha=.28+.72*cl(shout*1.8);
   label('啪！',baseHitX-13,baseHitY-83-8*sin(PI*t),36+14*pop+3*sin(PI*t),Y,6,-.19+.06*t,4);
   a.restore();
  }
  if(shout>.15&&shotAge<.27){
   const q=shotAge/.27;a.save();a.globalAlpha=cl(1-q)*cl(q*5);
   label('！',rightX+28,rightY-132-7*sin(PI*q),38+10*sin(PI*q),F,8,.16,4);a.restore();
  }
  label('琵琶曲 DJ',0,202,62,Y,10,-.07,6);
 });
 hud(b,(1-b%1)**4,cl(1-(b-hit)*2.4))
}
// STORM: independently rigged heads, uniforms, limbs and microphone.
for(let n=0;n<4;n++){
 const skinTone=['#e9b08c','#e0ab83','#aa684c','#f7c5a1'][n]
 asset('stormHead'+n,`<path fill="${skinTone}" d="M-41-9Q-58-15-49 9L-37 14Q-26 43 1 43Q27 41 37 13Q56 1 47-10L41-12Q46-51 0-53Q-46-52-41-9Z"/>
 <path fill="${['#845e4c','#29212a','#1c1921','#785139'][n]}" d="${['M-40-9Q-43-55 0-54Q44-54 41-9L29-26Q0-35-30-25Z','M-39 0Q-68-62-9-55L20-69L14-56Q61-55 39 1L27-24L-4-16L3-32L-29-22Z','M-41-7Q-66-23-46-43Q-43-72-17-58Q1-79 17-59Q54-72 48-42Q65-22 40 0L30-27L11-23L3-31L-27-23Z','M-42-2Q-58-39-24-46Q5-76 45-39L53-17L39-1L26-26L-15-14L-9-27L-34-15Z'][n]}"/>
 <path fill="none" stroke-width="5" d="M-27-9L-10-5M10-5L27-9M-7 23Q0 20 8 23"/>
 <circle cx="-18" cy="3" r="3" stroke-width="3"/><circle cx="18" cy="3" r="3" stroke-width="3"/>`)
}
asset('stormBack','<path fill="#805f54" d="M-40 17Q-60-56 0-55Q60-56 40 17L24 40H-24Z"/><path fill="#e9b08c" d="M-26 23H26V51H-26Z"/>')
for(let n=0;n<3;n++){
 asset('stormCoat'+n,`<path fill="${n?'#fffffc':'#222a40'}" d="M-28-47L-60-29L-42 65Q0 73 42 65L60-29L28-47Z"/>
 ${n===2?'<path fill="none" stroke="#b2c1d8" stroke-width="4" d="M-37-29H37M0-28V56"/>':'<path fill="white" stroke-width="4" d="M-26-46L0-24L26-46L0 42Z"/><path fill="#213556" stroke-width="3" d="M-9-25L-1-33L9-25L4-13L13 30L2 43L-9 30L-4-13Z"/><path stroke="#80acbd" stroke-width="3" d="M-4 4L6-4M-6 20L9 8M-4 33L10 21"/>'}
 ${n?'':'<path stroke-width="3" fill="#778db0" d="M23 0H42L38 17L31 22L24 17Z"/>'}`)
}
function stormActor(x,y,z,phase,energy,lead=false,back=false,variant=1,walk=0){
 if(lead){energy=0;walk=0}
 const beat=sin(phase*PI),k=energy*beat,fling=energy*sin(phase*tau+.5),coat=lead?F:'#252e45'
 at(x,y,z,0,()=>{
 function limb(col,...v){line('#101321',30,...v);line(col,19,...v)}
 for(let side of [-1,1]){
 let step=max(0,side*walk)
 limb('#2e3146',side*20,55,side*29-15*k,98-16*step,side*33+14*k,137-27*step)
 line('#101321',15,side*33+14*k,137-27*step,side*48+14*k,137-27*step)
 }
 at(0,51-9*abs(k),1,.56*k,()=>{
 pic('stormCoat'+(back?2:lead?1:0),0,-51,1)
 for(let side of [-1,1]){
 const sing=lead&&!back&&side===1
 let elbowX=side*(57+28*energy),ey=-35+46*side*k
 let hx=sing?29:side*(49+42*fling),hy=sing?-105:17-energy*115+side*64*k
 limb(coat,side*44,-73,elbowX,ey,hx,hy)
 
 circle(hx,hy,11,'#e7ae86',4)
 }
 at(0,-123+6*abs(fling),1,-.72*k+.4*fling,()=>{
 pic(back?'stormBack':'stormHead'+(lead?0:variant),0,0,1)
 if(lead&&!back){
 oval(0,24,8,3+7*abs(beat),K)
 line(K,12,39,51,16,34);circle(15,33,10,'#778297',4)
 circle(34,46,10,'#e7ae86',4)
 }
 })
 })
 })
}


// STORM stage direction. This file is appended inside the show.js closure.
// Global V3 helpers used here: a, W, H, tall, soft, at, poly, line, circle, oval,
// label, wash, cl, ease, stormActor and hud.

function stormStageLayout() {
 const halfW = tall ? 245 : 470;
 return {
  halfW,
  foot: [-92, -51, -10, 31, 72, 113],
  depth: [.60, .66, .72, .79, .86, .94],
  counts: tall ? [3, 4, 4, 4, 4, 4] : [5, 6, 6, 6, 6, 5]
 };
}

function stormStageScreenBg(active, pulse, phase) {
 const g = a.createLinearGradient(0, 0, 0, H);
 g.addColorStop(0, active ? '#04060b' : '#060911');
 g.addColorStop(.46, active ? '#111621' : '#0c111c');
 g.addColorStop(1, '#020305');
 a.fillStyle = g;
 a.fillRect(0, 0, W, H);

 const gy = H * (tall ? .39 : .37);
 const glow = a.createRadialGradient(W * .5, gy, 0, W * .5, gy, max(W, H) * .64);
 glow.addColorStop(0, 'rgba(218,230,249,' + (active ? (.075 + .085 * pulse) : (.035 + .055 * cl(phase / 14.154))) + ')');
 glow.addColorStop(.34, 'rgba(150,169,198,.035)');
 glow.addColorStop(1, 'rgba(0,0,0,0)');
 a.fillStyle = glow;
 a.fillRect(0, 0, W, H);

 // Low-contrast stage haze and dust, kept static and sparse under soft motion.
 a.save();
 a.fillStyle = '#d9e5f8';
 const dust = tall ? 18 : 36;
 for (let i = 0; i < dust; i++) {
  const px = (i * 173.3 + (soft ? 0 : 18 * sin(phase * .24 + i * 2.1))) % W;
  const py = (i * 97.7 + (soft ? 0 : 9 * cos(phase * .19 + i * 1.7))) % (H * .84);
  a.globalAlpha = .05 + .055 * ((i * 7) % 5) / 4;
  a.fillRect(px, py, i % 4 === 0 ? 2 : 1, i % 4 === 0 ? 2 : 1);
 }
 a.restore();

 // Side columns frame the wide screen without filling it with white.
 const side = a.createLinearGradient(0, 0, W * .22, 0);
 side.addColorStop(0, 'rgba(215,228,247,.06)');
 side.addColorStop(1, 'rgba(215,228,247,0)');
 a.fillStyle = side;
 a.fillRect(0, 0, W * .22, H);
 a.save();
 a.scale(-1, 1);
 a.fillStyle = side;
 a.fillRect(0, 0, W * .22, H);
 a.restore();
}

function stormStageBeam(x0, y0, x1, y1, w0, w1, alpha) {
 if (alpha <= .001) return;
 const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
 const nx = -dy / len, ny = dx / len;
 a.fillStyle = 'rgba(235,242,255,' + alpha + ')';
 a.beginPath();
 a.moveTo(x0 + nx * w0, y0 + ny * w0);
 a.lineTo(x1 + nx * w1, y1 + ny * w1);
 a.lineTo(x1 - nx * w1, y1 - ny * w1);
 a.lineTo(x0 - nx * w0, y0 - ny * w0);
 a.closePath();
 a.fill();
}

function stormStageLighting(active, phase, pulse) {
 a.save();
 a.globalCompositeOperation = 'lighter';
 const count = tall ? 3 : 5;
 const t = soft ? .25 : phase;
 for (let i = 0; i < count; i++) {
  const u = count === 1 ? .5 : i / (count - 1);
  const ox = W * (.08 + .84 * u);
  const oy = -H * .06;
  const sway = soft ? .12 : .12 + .16 * sin(t * .34 + i * 1.31);
  const tx = W * (.08 + .84 * u) + W * sway * (i % 2 ? 1 : -1);
  const ty = H * (.96 + .05 * (i % 2));
  const alpha = active
   ? (soft ? .020 : .028 + .046 * pulse) * (i === 2 ? 1.18 : .78)
   : (soft ? .010 : .010 + .018 * cl((phase - 6) / 8.154));
  stormStageBeam(ox, oy, tx, ty, 8 + (i % 2) * 4, W * (tall ? .105 : .075), alpha);
 }
 // Two cooler cross beams add depth at the sides.
 const edge = active ? (soft ? .014 : .020 + .034 * pulse) : .008 + .012 * cl(phase / 14.154);
 stormStageBeam(0, H * .08, W * .72, H * 1.02, 10, W * .13, edge);
 stormStageBeam(W, H * .08, W * .28, H * 1.02, 10, W * .13, edge);
 a.restore();
}

function stormStageCamera(cam, fn) {
 const shake = cam.shake || 0;
 const sx = soft ? 0 : sin(cam.phase * 8.7) * shake;
 const sy = soft ? 0 : cos(cam.phase * 10.3) * shake * .7;
 at(W * .5 + sx, H * (tall ? .515 : .525) + sy, cam.zoom, cam.rot, () => {
  a.translate(-cam.x, -cam.y);
  fn();
 });
}

function stormStageWorldBase(active, phase, pulse, layout) {
 const halfW = layout.halfW;
 const rigX = halfW + (tall ? 24 : 34);

 // Dark back wall and a metal truss silhouette.
 poly('#080b12', 0, -rigX - 28, -355, rigX + 28, -355, rigX + 48, 500, -rigX - 48, 500);
 poly('#0b0f18', 4, -halfW * 1.05, -325, halfW * 1.05, -325, halfW * .96, 162, -halfW * .96, 162);
 line('#9aabc4', 6, -rigX, -326, -rigX, 170);
 line('#9aabc4', 6, rigX, -326, rigX, 170);
 line('#56657d', 3, -rigX, -326, rigX, -326);
 line('#56657d', 3, -rigX * .83, -326, rigX * .83, -326);
 for (let d of [-1, 1]) {
  for (let y = -300; y < 162; y += 44) {
   line('#798ba7', 3, d * rigX, y, d * (rigX - 22), y + 22);
   line('#48566e', 2, d * rigX, y + 22, d * (rigX - 22), y);
  }
 }

 // LED columns: locally bounded black/white pulses, never a full-screen flash.
 const cols = tall ? 7 : 11;
 const x0 = -halfW * .94, x1 = halfW * .94, gap = 5;
 const wallTop = -280, wallH = 150;
 const phaseDrive = active ? phase : phase * .23;
 for (let i = 0; i < cols; i++) {
  const cw = (x1 - x0 - gap * (cols - 1)) / cols;
  const cx = x0 + i * (cw + gap);
  const wave = .5 + .5 * sin(PI * (phaseDrive * (active ? .54 : .34) + i * .19));
  let lit = soft ? .25 + .10 * (.5 + .5 * sin(i * 1.2)) : .12 + .88 * wave;
  if (active) lit = lit * (.58 + .42 * pulse);
  const alpha = active ? .085 + .315 * lit : .028 + (.10 + .16 * cl(phase / 14.154)) * lit;
  a.fillStyle = 'rgba(235,242,253,' + alpha + ')';
  a.fillRect(cx, wallTop, cw, wallH);
  a.fillStyle = 'rgba(3,5,9,.34)';
  a.fillRect(cx, wallTop + 31, cw, 2);
  a.fillRect(cx, wallTop + 76, cw, 2);
  a.fillRect(cx, wallTop + 120, cw, 2);
  if (lit > .72 && !soft) {
   a.fillStyle = 'rgba(255,255,255,' + (active ? .10 : .055) + ')';
   a.fillRect(cx + cw * .16, wallTop + 8, cw * .68, wallH - 16);
  }
 }
 line('#c9d5e7', 2, -halfW * .96, wallTop - 7, halfW * .96, wallTop - 7);
 a.save();
 a.globalAlpha = active ? .15 + .28 * pulse : .05 + .16 * cl(phase / 14.154);
 label('STORM', 0, wallTop + 72, tall ? 62 : 86, F, 3, 0, 0);
 a.restore();
 line('#7f91ad', 2, -halfW * .96, wallTop + wallH + 7, halfW * .96, wallTop + wallH + 7);

 // Overhead moving heads are only bright pinpoints; their wash stays localized.
 for (let i = 0; i < (tall ? 4 : 7); i++) {
  const lx = -halfW * .78 + i * (halfW * 1.56 / (tall ? 3 : 6));
  const lr = 4 + (soft ? 1.2 : 2.4 * pulse);
  circle(lx, -309, lr + 5, active ? '#dbe7fb' : '#9eb1ca');
  circle(lx, -309, lr, '#ffffff');
 }

 // Stage risers: six shallow terraces leave a clear central aisle.
 for (let r = 0; r < layout.foot.length; r++) {
  const fy = layout.foot[r];
  const next = r < layout.foot.length - 1 ? layout.foot[r + 1] : 160;
  const ww = halfW * (.79 + .047 * r) + (tall ? 7 : 12);
  poly('#080b12', 3, -ww, fy + 5, ww, fy + 5, ww, next - 5, -ww, next - 5);
  poly(r % 2 ? '#202633' : '#252c3a', 2, -ww, fy - 5, ww, fy - 5, ww, fy + 5, -ww, fy + 5);
  line('#d5e0f0', 2, -ww, fy - 5, ww, fy - 5);
  line('#546176', 1.5, -ww + 10, fy + 4, ww - 10, fy + 4);
  // The centre aisle catches the follow spot.
  poly('#3d4758', 0, -52, fy - 5, 52, fy - 5, 55, fy + 5, -55, fy + 5);
  line('#f1f5fb', 2, -52, fy - 5, 52, fy - 5);
  if (fy > -20) line('#8d9cb2', 1.5, -55, fy + 5, 55, fy + 5);
 }

 // The stage itself is high above the floor; eight bright-edged steps climb to it.
 const bottom = 454;
 poly('#080b12', 4, -halfW * 1.03, 156, halfW * 1.03, 156, halfW * 1.03, 181, -halfW * 1.03, 181);
 line('#d5e0f0', 3, -halfW * 1.03, 156, halfW * 1.03, 156);
 for (let s = 0; s < 8; s++) {
  const sy = 160 + s * 37;
  const sw = (tall ? 51 : 65) + s * (tall ? 3.4 : 4.6);
  poly('#070a10', 2, -sw, sy + 9, sw, sy + 9, sw + 8, min(bottom, sy + 37), -sw - 8, min(bottom, sy + 37));
  poly('#2f3746', 2, -sw, sy, sw, sy, sw + 2, sy + 9, -sw - 2, sy + 9);
  line('#edf2f8', 2, -sw, sy, sw, sy);
  line('#78869b', 1.4, -sw + 8, sy + 9, sw - 8, sy + 9);
  if (!soft && active) {
   a.fillStyle = 'rgba(235,243,255,' + (.03 + .05 * pulse) + ')';
   a.fillRect(-sw + 12, sy + 1, sw * 2 - 24, 3);
  }
 }
 line('#cbd6e6', 3, -halfW * 1.01, 181, -128, bottom);
 line('#cbd6e6', 3, halfW * 1.01, 181, 128, bottom);

 // Footlights sit on the lip, well below the choir.
 for (let i = 0; i < cols; i++) {
  const px = -halfW * .87 + i * (halfW * 1.74 / max(1, cols - 1));
  circle(px, 151, 4.2, active ? '#f6f8fb' : '#c9d5e5', 2, '#425069');
 }
}

function stormStageBackLead(x, y, z, stride, walkAmp, phase) {
 at(x, y, z, 0, () => {
  const strideWave = sin(stride * PI) * walkAmp;
  const liftL = max(0, strideWave), liftR = max(0, -strideWave);
  const bob = 4.5 * walkAmp * abs(cos(stride * PI));

  function leg(side, lift) {
   const footX = side * (30 + 8 * lift), footY = 137 - 29 * lift;
   line(K, 35, side * 20, 55, side * (25 + 9 * lift), 95, footX, footY);
   line('#262b39', 19, side * 20, 55, side * (25 + 9 * lift), 95, footX, footY);
   line(K, 18, footX, footY, footX + side * (19 + 3 * lift), footY + 2);
   line('#d5dce8', 5, footX + side * 3, footY - 4, footX + side * 15, footY - 2);
  }
  leg(-1, liftR);
  leg(1, liftL);

  at(0, -bob, 1, strideWave * .045 + .018 * sin(phase), () => {
   const armSwing = -sin(stride * PI + .7) * walkAmp;

   function arm(side) {
    const sx = side * 42, sy = -23;
    const ex = side * (59 + 6 * walkAmp), ey = 9 + side * armSwing * 18;
    const hx = side * (56 + 5 * walkAmp) + armSwing * 18, hy = 50 + side * armSwing * 39;
    line(K, 30, sx, sy, ex, ey, hx, hy);
    line(F, 19, sx, sy, ex, ey, hx, hy);
    circle(hx, hy, 10.5, '#e7ae86', 4);
   }

   // Clean white shirt, seen from the back, with readable shoulder and fold seams.
   poly(F, 8, -28, -43, -55, -23, -43, 59, 0, 67, 43, 59, 55, -23, 28, -43);
   line('#9eabba', 3, -39, -10, -31, 44);
   line('#c3ccd8', 3, 38, -10, 32, 46);
   line('#b5bfcc', 2.5, 0, -29, 0, 60);
   line('#7d899b', 2, -43, 55, 43, 55);
   arm(-1);
   arm(1);

   // Neck, collar and the shared back-of-head asset.
   poly('#e7ae86', 4, -23, -48, 0, -36, 23, -48, 18, -66, -18, -66);
   pic('stormBack', 0, -72, 1);
   line('#ffffff', 4, -25, -42, 0, -29, 25, -42);
   line('#aeb8c6', 2, -16, -46, 0, -36, 16, -46);
  });
 });
}

// 群演在舞台坐标内分层缓存，主唱、镜头、灯光和判定仍逐帧更新。
let stormCrowd=null
function stormStageRoster(active, phase, pulse, layout, sec) {
 const half=tall?410:650, width=half*2, height=640
 const tick=Math.floor((active?phase*60/tracks[i].bpm:sec)*(active?30:12))
 if(!stormCrowd||stormCrowd.canvas.width!==width){
  const canvas=document.createElement('canvas')
  canvas.width=width;canvas.height=height
  stormCrowd={canvas,ctx:canvas.getContext('2d')}
 }
 const layer=stormCrowd
 if(layer.tick!==tick||layer.active!==active){
  const screenContext=a
  try{
   a=layer.ctx
   a.setTransform(1,0,0,1,half,455)
   a.clearRect(-half,-455,width,height)
   a.lineCap=a.lineJoin='round'
   drawStormCrowd(active,phase,layout,sec)
   layer.tick=tick;layer.active=active
  }finally{a=screenContext}
 }
 a.drawImage(layer.canvas,-half,-455)
}
function drawStormCrowd(active, phase, layout, sec) {
 const build = active ? .58 + .42 * ease(cl(phase / 1.5)) : .018 + .17 * ease(cl((sec - 10.6) / 3.4));
 for (let r = 0; r < layout.counts.length; r++) {
  const n = layout.counts[r], inner = tall ? 61 : 81;
  const outer = (layout.halfW - (tall ? 8 : 12)) * (.80 + .042 * r);
  for (let d of [-1, 1]) {
   for (let j = 0; j < n; j++) {
    const u = n <= 1 ? .5 : j / (n - 1);
    const x = d * (inner + (outer - inner) * u);
    const z = layout.depth[r] * (.965 + .018 * ((j + r) % 3));
    const fy = layout.foot[r] + (j % 2 ? 1.5 : -1.5);
    const y = fy - 137 * z;
    const seed = r * .233 + j * .317 + (d > 0 ? .29 : .07) + ((j * 3 + r) % 4) * .11;
    const off = seed % 1.48;
    let e, ph;
    if (active) {
     ph = phase + off + .06 * sin(r * .9 + j * 1.7);
     const rowBeat = abs(sin(PI * (phase + r * .15 + j * .045)));
     e = (.66 + .45 * (((j * 7 + r * 3 + (d > 0 ? 2 : 0)) % 5) / 4)) * build * (.86 + .20 * rowBeat);
    } else {
     ph = phase * .18 + off * .11;
     e = build;
    }
    oval(x, fy + 4, 53 * z, 11 * z, '#02040a9c');
    const variant = (j * 3 + r + (d > 0 ? 1 : 0)) % 4;
    stormActor(x, y, z, ph, e, false, false, variant, 0);
   }
  }
 }
}

function stormStageActOneCamera(sec, fit) {
 if (sec < 4.7) {
  const u = sec / 4.7;
  return { index: 0, x: 0, y: 132 - 8 * ease(u), zoom: fit * (.945 + .042 * ease(u)), rot: (tall ? 0 : -.012) + .008 * u, shake: 0, phase: sec };
 }
 if (sec < 9.25) {
  const u = (sec - 4.7) / 4.55;
  return { index: 1, x: -8 + 16 * sin(u * PI), y: 242 - 88 * ease(u), zoom: fit * (1.105 + .075 * ease(u)), rot: (tall ? -.012 : -.052) + .024 * u, shake: 0, phase: sec };
 }
 if (sec < 11.18) {
  const u = (sec - 9.25) / 1.93;
  return { index: 2, x: 0, y: 85 - 16 * ease(u), zoom: fit * (1.16 + .035 * ease(u)), rot: (tall ? 0 : -.024) + .010 * u, shake: 0, phase: sec };
 }
 const u = (sec - 11.18) / max(.001, 14.154 - 11.18);
 return { index: 3, x: 0, y: 17 - 5 * ease(u), zoom: fit * (1.205 + .105 * ease(u)), rot: (tall ? 0 : -.018) + .010 * ease(u), shake: 0, phase: sec };
}

function stormStageActTwoCamera(b, fit, pulse) {
 const shot = min(3, Math.floor(b / 8));
 const u = (b - shot * 8) / 8;
 let x = 0, y = 37, zoom = 1.04, rot = 0;
 if (shot === 0) {
  x = 0;
  y = 39 - 15 * ease(u);
  zoom = 1.01 + .065 * ease(u);
  rot = tall ? 0 : -.012 + .020 * sin(u * PI);
 } else if (shot === 1) {
  x = -12 + 24 * ease(u);
  y = 54 - 40 * ease(u);
  zoom = 1.255 + .125 * ease(u);
  rot = (tall ? .016 : -.055) + .040 * ease(u);
 } else if (shot === 2) {
  x = -34 + 68 * ease(u);
  y = 51 - 8 * sin(u * PI);
  zoom = 1.135 + .065 * sin(u * PI);
  rot = (tall ? -.022 : -.078) + .052 * ease(u);
 } else {
  x = 0;
  y = 43 - 29 * ease(u);
  zoom = 1.005 + .225 * ease(u);
  rot = tall ? 0 : -.018 * sin(u * PI);
 }
 return {
  shot, x: soft ? 0 : x, y: soft ? -45 : y-83, zoom: fit * (soft ? 1.05 : zoom), rot:soft ? 0 : rot,
  shake: soft ? 0 : 2.0 * pulse,
  phase: b
 };
}

function stormStageViewMarks(alpha) {
 const m = tall ? 15 : 24, l = tall ? 20 : 28;
 a.save();
 a.strokeStyle = 'rgba(235,241,250,' + alpha + ')';
 a.lineWidth = 1.5;
 for (let sx of [-1, 1]) for (let sy of [-1, 1]) {
  const cx = sx < 0 ? m : W - m, cy = sy < 0 ? m : H - m;
  a.beginPath();
  a.moveTo(cx + sx * l, cy);
  a.lineTo(cx, cy);
  a.lineTo(cx, cy + sy * l);
  a.stroke();
 }
 a.restore();
}

function stormStage(sec, b) {
 const active = b >= 0;
 sec = cl(sec / 14.154) * 14.154;
 const fit = min(W / (tall ? 565 : 1130), H / (tall ? 760 : 790));
 const pulse = soft ? .20 : .28 + .72 * pow(.5 + .5 * cos(tau * max(0, b)), 4);
 const phase = active ? b : sec;
 const layout = stormStageLayout();

 stormStageScreenBg(active, pulse, phase);

 if (!active) {
  const cam = stormStageActOneCamera(sec, fit);
  stormStageCamera(cam, () => {
   stormStageWorldBase(false, phase, pulse, layout);

   // Hero path: climb the exposed staircase, enter the aisle, then turn to face front.
   let footY;
   if (sec < 9.35) footY = 448 - 288 * ease(cl(sec / 9.35));
   else footY = 160 - 44 * ease(cl((sec - 9.35) / 1.65));
   const heroZ = 1.18 + .08 * ease(cl((sec - 8.8) / 4.2));
   const heroY = footY - 137 * heroZ;
   const reveal = ease(cl((sec - 10.95) / 1.85));
   const turnStart = 10.95, turnDur = 1.04, turnT = cl((sec - turnStart) / turnDur);
   const walkAmp = cl((11.0 - sec) / .45);
   const stride = sec * 2.16;

   const backGlow = a.createRadialGradient(0, footY - 42 * heroZ, 0, 0, footY - 42 * heroZ, 155);
   backGlow.addColorStop(0, 'rgba(235,243,255,' + (.055 + .15 * reveal) + ')');
   backGlow.addColorStop(1, 'rgba(235,243,255,0)');
   a.fillStyle = backGlow;
   a.fillRect(-180, footY - 230, 360, 330);
   oval(0, footY + 4, 63, 14, '#010308a8');

   stormStageRoster(false, phase, pulse, layout, sec);

   if (turnT <= 0) {
    stormStageBackLead(0, heroY, heroZ, stride, walkAmp, phase);
   } else if (turnT < .5) {
    const squash = max(.07, abs(cos(turnT * PI)));
    at(0, heroY, heroZ, 0, () => {
     a.scale(squash, 1);
     stormStageBackLead(0, 0, 1, stride, 0, phase);
    });
   } else {
    const squash = max(.07, abs(cos(turnT * PI)));
    at(0, heroY, heroZ, 0, () => {
     a.scale(squash, 1);
     stormActor(0, 0, 1, max(0, sec - 12.15) * 1.05, 0, true, false, 0, 0);
    });
   }
  });
  stormStageLighting(false, phase, pulse);
  stormStageViewMarks(soft ? .10 : .22);
 } else {
  const cam = stormStageActTwoCamera(b, fit, pulse);
  const heroZ = 1.26;
  const heroFoot = 116;
  const heroY = heroFoot - 137 * heroZ;
  const heroEnergy = 0;

  stormStageCamera(cam, () => {
   stormStageWorldBase(true, phase, pulse, layout);

   // Pool of light under the lead singer.
   const pool = a.createRadialGradient(0, heroFoot - 4, 0, 0, heroFoot - 4, 155);
   pool.addColorStop(0, 'rgba(242,247,255,' + (soft ? .11 : .16 + .06 * pulse) + ')');
   pool.addColorStop(.38, 'rgba(221,232,251,.055)');
   pool.addColorStop(1, 'rgba(221,232,251,0)');
   a.fillStyle = pool;
   a.fillRect(-175, heroFoot - 51, 350, 100);

   stormStageRoster(true, phase, pulse, layout, sec);

   // Lead singer remains the largest, clearest figure in every shot.
   oval(0, heroFoot + 4, 70, 16, '#010308ad');
   stormActor(0, heroY, heroZ, phase, heroEnergy, true, false, 0, 0);

   // A restrained suspended ring punctuates the downbeats without washing the frame.
   if (!soft) {
    const ring = cl((b % 1) / .72);
    a.save();
    a.globalAlpha = (1 - ring) * .16;
    oval(0, heroFoot + 2, 92 + 70 * ring, 18 + 15 * ring, null, 3, 0);
    a.restore();
   }
  });
  stormStageLighting(true, phase, pulse);
  stormStageViewMarks(soft ? .11 : .26);
 }

 const stageMonth = showMonth;
 showMonth = false;
 hud(max(0, b), 0, 0);
 if (b < 0) showMonth = stageMonth;
}




// Joint coordinates in performer space. The origin is at the waist.
for(let tang of [true,false]){
 const skin='#ffbd87'
 asset(tang?'tjHead':'lyHead',`<g stroke-width="5">
 <path fill="#10121b" d="M-105 -56Q-86 -161 0 -153Q106 -166 100 -43L85 41H-77Z"/>
 <path fill="${skin}" d="M-75 -65Q0 -131 76 -68L77 1Q109 -20 93 18L74 30L62 69L21 103L-17 104L-62 74L-75 37Q-106 20 -94 0L-77 1Z"/>
 <path stroke="none" fill="#ce7654" d="M-74 -24L-49 34L-24 53L-42 60L-15 95L-57 69Z M72 -20L51 30L28 49L46 55L23 95L60 65Z M-9 -6L-19 28L9 34L16 25L-4 21Z"/>
 <path fill="#ffe1af" stroke="none" d="M-50 -42L55 -57L40 -35L-13 -25Z M-22 78L20 77L12 94H-8Z"/>
 <path fill="white" d="M-58 -8Q-38 ${tang?-41:-16} -14 -4Q-34 ${tang?28:6} -58 -8M14 -5Q35 ${tang?-45:-21} 59 -14Q39 ${tang?26:5} 14 -5"/>
 <g fill="#17131e"><circle cx="-32" cy="-7" r="${tang?10:5}"/><circle cx="38" cy="-10" r="${tang?10:5}"/>
 <path d="M-66 -23Q-54 -45 -14 -22L-12 -14L-49 -27ZM13 -26Q44 -59 65 -34L43 -37L15 -19Z"/></g>
 <path d="M-4 2L-11 22L1 27M9 25L15 22M-51 32L-31 43M49 27L34 38" stroke="#753837" stroke-width="3" fill="none"/>
 <path d="M-29 49Q-16 58 -6 49Q1 46 7 50L31 42Q3 81 -29 49" fill="#b74946" stroke="#692f35" stroke-width="3"/>
 <path d="M-25 51Q0 57 30 43" fill="none" stroke-width="3"/>
 ${tang?'<path fill="#84c8ff" fill-opacity=".14" d="M-77 -26L-10 -25Q-4 29 -51 18Q-76 17 -77 -26M9 -26L76 -32Q79 16 45 16Q8 20 9 -26M-10 -19L9 -19"/><path stroke="white" d="M-66 -15L-61 -4M54 -21L60 -13"/>':''}
 <path fill="#11131c" d="M-155 -69Q-124 -83 -99 -90L-71 -147Q-58 -169 6 -154Q74 -171 85 -134L103 -97L158 -89Q170 -58 74 -56L-55 -46Q-154 -39 -155 -69"/>
 <path fill="#414156" stroke="none" d="M-92 -95Q-17 -74 97 -104L102 -91Q-5 -61 -101 -81M-67 -137L-26 -143L-70 -119Z"/>
 ${tang?'<path fill="none" stroke="#10111a" stroke-width="13" d="M-79 -58Q-48 -13 -38 -55Q-41 -21 -6 -38Q10 -55 -14 -62Q-16 -30 9 -16M28 -59Q62 -23 52 -54Q100 -6 75 -60"/>':''}</g>`)
 asset(tang?'tjCoat':'lyCoat',`<g stroke-width="5"><path fill="#171920" d="M-27 -134H26L30 -109L69 -90L51 29L-54 29L-68 -88L-31 -109Z"/>
 <path fill="#303242" d="M-27 -111L-15 -61L-32 21L-69 31L-58 -24L-73 -91ZM27 -111L37 21L66 31L58 -32L73 -91Z"/>
 <path fill="none" stroke="#abb7cd" stroke-width="3" d="M-27 -107L-13 -65L-30 23M26 -109L38 21M-55 -26L-40 -41"/>
 <path fill="#101117" d="M-48 9H49V26H-48Z"/><rect x="-12" y="11" width="24" height="13" stroke="#d9dce6" fill="none" stroke-width="3"/>
 ${tang?'':'<path fill="#bab9b5" d="M-42 -118Q-6 -87 46 -116L58 -92L48 -89L52 -81Q-2 -52 -54 -94L-46 -101Z"/><path fill="none" stroke="#f9ebce" stroke-width="4" d="M-39 -106Q4 -76 46 -102M-38 -95Q-4 -66 39 -88"/>'}</g>`)
}
asset('filmFist','<path stroke-width="9" fill="#ffc28d" d="M-33 32L-43 -14Q-45 -46 -24 -40Q-13 -55 1 -44Q16 -51 21 -37Q42 -37 38 -12L42 6L26 39Z"/><path fill="#ffcd9b" stroke-width="6" d="M31 18Q58 -28 24 -22L-7 -12Q-16 2 10 5L18 5M-22 -38L-19 -20M1 -42L3 -24"/>')
function filmMan(kind,x,y,z,o={}){
 const j=kind==='tang',ink='#11121d',cloth='#292b3a',skin='#ffbc87'
 at(x,y,z,o.rot||0,()=>{
 for(let [k,d] of [-1,1].entries()){
 let [u,v,m,n]=o.legs?.[k]||[d*42,97,d*50,183]
 line(ink,50,d*26,20,u,v,m,n);line(cloth,39,d*26,20,u,v,m,n)
 line('#4a4c5b',5,d*32,46,u+7*d,v-14,u-9*d,v)
 line(ink,26,m,n,m+d*18,n+5);line('#999aaa',3,m,n+14,m+d*22,n+15)
 }
 at(0,0,1,o.lean||0,()=>{
 if(!j){line('#a6a49f',21,-41,-96,-67,9,-94,77);line(F,3,-40,-97,-69,9,-99,81)}
 pic(j?'tjCoat':'lyCoat',0,0,1)
 at(0,-111,1,o.head||0,()=>pic(j?'tjHead':'lyHead',0,-34,.41))
 for(let [k,d] of [-1,1].entries()){
 let [u,v,m,n]=o.arms?.[k]||[d*82,-27,d*38,0]
 line(ink,38,d*56,-81,u,v,m,n);line(j?cloth:skin,29,d*56,-81,u,v,m,n)
 line(j?'#525464':'#ffdea7',5,d*59,-76,u,v)
 if(!j)line(ink,39,d*56,-81,d*43+u*.25,-61+v*.25)
 let r=Math.atan2(n-v,m-u)+PI/2
 if(o.point===k)at(m,n,1,r,()=>{line(K,14,0,0,0,-41);line(skin,9,0,0,0,-41)})
 pic('filmFist',m,n,.39,r)
 }
 })
 })
}


// Showroom cast. Chin keeps her wrist at the jaw throughout the orbit.
for(let role of ['lead','chin','side','man','back']){
 const guy=role==='man',back=role==='back',chin=role==='chin',side=role==='side'
 const hair=chin||back?'#482b2b':side?'#32212b':'#181822',coat='#192742',lit='#334260',skin=guy?'#edb78e':'#ffe0cb'
 asset('sales'+role,`<defs>
 <linearGradient id="suit" x2=".9" y2=".4"><stop stop-color="#344565"/><stop offset=".54" stop-color="#202f4c"/><stop offset="1" stop-color="#101b32"/></linearGradient>
 <radialGradient id="face" cx=".48" cy=".45" r=".55"><stop stop-color="#fff2e6"/><stop offset=".75" stop-color="#ffdfce"/><stop offset="1" stop-color="#efb39e"/></radialGradient>
 <linearGradient id="locks"><stop stop-color="#151524"/><stop offset=".4" stop-color="${chin?'#62413a':'#353044'}"/><stop offset=".7" stop-color="#181624"/><stop offset="1" stop-color="#302330"/></linearGradient>
 </defs><g stroke-width="3.1">
 <path fill="${guy?coat:skin}" d="M-34 25L-11 199H3L7 74L24 201H40L36 25Z"/>
 <path fill="#161625" d="M-12 195L4 195L3 214H-26Q-31 205 -12 195M24 196H40L55 213H25Z"/>
 ${guy?'':'<path fill="#202d47" d="M-41 11H41L42 111H-37Z"/>'}
 ${guy?'':`<path fill="${hair}" d="M-34 -164Q-60 -52 -41 -30L43 -54Q63 -89 30 -168Z"/>`}
 <path fill="url(#suit)" d="M-19 -110L-53 -98L-40 -17L-49 42L8 45L16 35L44 45L41 -19L56 -97L17 -113Z"/>
 ${back?'<path d="M-43 -90Q5 -68 47 -88M3 -77V34" stroke="#384763" fill="none"/>':`
 <path fill="#fffaf2" d="M-26 -108L-15 -119H17L27 -108L6 -34Z"/>
 <path fill="${skin}" d="M-14 -131V-108L4 -85L16 -108V-132Z"/>
 <path fill="${lit}" d="M-21 -113L5 -34L-35 -79L-27 -85L-42 -91ZM23 -111L4 -35L36 -79L28 -86L40 -94Z"/>
 <path stroke="#50617c" stroke-width="2" d="M-40 15L-17 11M19 11L37 14"/>
 <g fill="#ebc27f">${[-19,5].map(y=>`<circle cx="-9" cy="${y}" r="4.4"/><circle cx="12" cy="${y}" r="4.4"/>`).join('')}</g>`}
 <g transform="translate(0 -149) rotate(${side?7:chin?4:-4}) scale(.45)">
 ${guy?`<path fill="#1a1623" d="M-79 20L-92 -62L-74 -57Q-71 -114 -16 -102Q59 -138 87 -64L100 -70L79 24Z"/>
 <path fill="#eaba98" d="M-70 -61L69 -61L73 0Q93 -9 83 22L68 32L58 56L24 84H-18L-62 55L-70 30Q-94 19 -86 1L-72 0Z"/>
 <path fill="#241f29" d="M-81 -11L-86 -66Q-26 -128 36 -99L84 -84L74 0L49 -58L22 -32L30 -65L-11 -37L-2 -62L-59 -36Z"/>
 <path fill="none" stroke="#51404b" stroke-width="6" d="M-68 -62L-39 -82M6 -86L-26 -64M41 -81L61 -64"/>
 <path fill="none" stroke-width="8" d="M-52 -23L-15 -17M15 -17L52 -23"/>
 <path fill="none" stroke-width="4" d="M-49 -2L-21 -3M20 -3L49 -2M-3 0L-9 21L2 25M-21 44L21 44"/>
 <circle cx="-33" cy="0" r="4"/><circle cx="33" cy="0" r="4"/>
 <path stroke-width="6" fill="#bfe9ff" fill-opacity=".15" d="M-70 -17H-8V3Q-9 20 -39 20Q-68 20 -68 4ZM8 -17H70L68 4Q68 20 39 20Q8 20 8 3ZM-8 -9H8"/>
 <path stroke="#ffffff" stroke-width="3" d="M-57 -9L-50 2M51 -9L58 2"/>`:`
 <path fill="url(#locks)" d="M-86 -5Q-106 -106 -5 -111Q92 -115 88 -3L70 73L-62 63Z"/>
 <path fill="url(#face)" d="M-68 -54Q-12 -118 69 -52L70 4Q96 -9 81 25L67 34Q56 65 8 86L-7 85Q-56 64 -65 29Q-88 22 -83 -1L-68 4Z"/>
 <path fill="#ee9787" opacity=".25" stroke="none" d="M-62 6Q-31 1 -24 25L-52 32ZM57 1Q30 8 25 24L54 26Z"/>
 ${[-1,1].map(d=>`<g transform="scale(${d} 1)">
 <path d="M14 -28Q36 -42 56 -28" stroke="#603935" stroke-width="5" fill="none"/>
 ${chin?'<path d="M15 -4Q36 12 56 -6" stroke-width="6" fill="none"/>':`<path fill="white" d="M13 -3Q31 -22 55 -10Q40 11 13 -3"/>
 <ellipse cx="32" cy="-8" rx="9" ry="9" fill="#633e32"/><circle stroke="none" fill="white" cx="29" cy="-11" r="3.4"/>
 <path d="M13 -4Q27 -20 56 -12L60 -16" fill="none" stroke-width="5"/>`}
 <circle cx="74" cy="27" r="4" fill="#ffe8a6" stroke="none"/></g>`).join('')}
 <path d="M0 1L-4 18L4 20" stroke="#cc806e" fill="none"/>
 <path d="M-19 38L-5 35L1 36L7 35L20 37Q3 50 -19 38" fill="#d15461" stroke="#a33f4d" stroke-width="2"/>
 <path fill="url(#locks)" d="M-84 27Q-116 -87 -34 -99Q29 -131 75 -74Q108 -34 75 46Q70 -26 7 -80Q11 -54 32 -38Q1 -52 -10 -79Q-56 -62 -84 27"/>
 <path stroke="#ffffff" opacity=".16" stroke-width="7" fill="none" d="M-29 -88Q-68 -72 -80 -42M20 -91Q53 -83 66 -53"/>
 <path fill="none" stroke="#412f35" stroke-width="2.5" d="M-18 -88Q-77 -56 -62 12Q-58 36 -75 48M8 -80Q45 -23 58 -33M62 -47Q83 -8 63 37"/>
 <path fill="none" stroke="#f4c584" stroke-width="2" d="M-34 92Q0 132 34 92"/><circle cx="0" cy="112" r="5" fill="#ffcc75" stroke="none"/>`}</g>
 ${guy?'<path fill="#2e435c" d="M-6 -98L8 -98L4 -90L10 -62L4 -49L-3 -66L0 -90Z"/>':''}
 ${side?`<path fill="${skin}" d="M-114 16L-140 26L-115 30L-105 22M73 31L90 56L82 58L66 39"/>
 <path fill="${lit}" d="M-49 -98L-118 14L-104 24L-31 -56M54 -97L79 32L64 40L35 -56"/>`:back?`<path fill="${coat}" d="M-51 -99Q-68 -78 -66 -28L-46 7L-39 -18L-42 -79M52 -98Q69 -90 66 -27L43 -3L39 -66"/>
 <path fill="${hair}" d="M-39 -154Q-36 -215 14 -195Q60 -177 31 -120L10 -102Q27 -84 20 -21L2 -53L0 -24Q-20 -57 -12 -108Q-43 -130 -39 -154"/>
 <path d="M-28 -150Q-9 -116 26 -132M-9 -100L8 -102" fill="none" stroke="#915d48"/><path fill="${skin}" d="M-48 -29Q-80 -26 -62 -12L-41 -5L-25 -6Z"/><path fill="#ffceae" d="M-46 -81L-43 -126Q-33 -142 -30 -124L-31 -83Z"/><path fill="#334260" d="M-51 -22Q-76 -31 -50 -89L-30 -86L-36 -34Z"/><rect x="-50" y="-96" width="20" height="10" rx="3" fill="#b6c7cc"/>`:`
 <path fill="${skin}" d="M18 -49L39 -67Q61 -65 47 -56L28 -36M-19 -37L-42 -56Q-57 -51 -42 -39L-18 -27"/>
 <path fill="${coat}" d="M-50 -99Q-70 -85 -50 -21Q-42 -6 30 -42L23 -56L-27 -43L-31 -76"/>
 <path fill="${lit}" d="M53 -97Q74 -87 56 -24Q48 -10 -26 -27L-21 -44L35 -44L37 -79"/>
 ${chin?`<path fill="${skin}" d="M21 -74L16 -102L-7 -106L-12 -114Q-10 -124 14 -120L28 -111L37 -76Z"/>
 <path fill="#9bb0bb" d="M15 -87L36 -93L39 -82L18 -76Z"/><rect x="19" y="-94" width="16" height="15" rx="4" fill="#13212e"/>
 <path fill="${coat}" d="M15 -75L41 -82L56 -32Q47 -12 26 -30Z"/>`:''}
 <g fill="#ffe3a2" stroke="none"><circle cx="-15" cy="-31" r="2"/><circle cx="-9" cy="-30" r="2"/></g>`}</g>`)
}
function dealerPerson(kind,x,y,z,turn=0){
 at(x,y,z*(kind==="man"?1.16:1),0,()=>{
 if(kind!=='chin')return pic('sales'+kind,0,0,1,0,kind==="man"?1/1.16:1)
 let q=sin(PI*turn)
 pic(turn<.5?'saleschin':'salesback',0,0,1-.38*q,0,1)
 if(q>.35){oval(-23*q,-148,12*q,28,'#452b2a');line('#43282a',14,-18*q,-134,-26*q,-100,-17*q,-64)}
 })
}


/* 唐嘉祺：前 6 拍霓虹夜街轻舞，后 10 拍切入高反差黑白卡点。 */
function tgRound(x,y,w,h,r,fill,sw=0,stroke='#000'){
 a.beginPath();r=min(r,w*.5,h*.5)
 a.moveTo(x+r,y);a.lineTo(x+w-r,y);a.quadraticCurveTo(x+w,y,x+w,y+r)
 a.lineTo(x+w,y+h-r);a.quadraticCurveTo(x+w,y+h,x+w-r,y+h)
 a.lineTo(x+r,y+h);a.quadraticCurveTo(x,y+h,x,y+h-r)
 a.lineTo(x,y+r);a.quadraticCurveTo(x,y,x+r,y);a.closePath()
 if(fill){a.fillStyle=fill;a.fill()}if(sw){a.strokeStyle=stroke;a.lineWidth=sw;a.stroke()}
}
function tgOval(x,y,rx,ry,fill,sw=0,stroke=K,rot=0){a.beginPath();a.ellipse(x,y,abs(rx),abs(ry),rot,0,tau);if(fill){a.fillStyle=fill;a.fill()}if(sw){a.strokeStyle=stroke;a.lineWidth=sw;a.stroke()}}
function tgGlow(x,y,r,col,mix='screen'){
 a.save();a.globalCompositeOperation=mix
 let g=a.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,col);g.addColorStop(.34,col);g.addColorStop(1,'rgba(0,0,0,0)')
 a.fillStyle=g;a.beginPath();a.arc(x,y,r,0,tau);a.fill();a.restore()
}
function tgStroke(fn,color,w,alpha=1){
 a.save();a.globalAlpha*=alpha;a.strokeStyle=color;a.lineWidth=w;a.lineCap='round';a.lineJoin='round';fn();a.restore()
}
function tgNeonBoard(x,y,w,h,color,mono,vertical,phase){
 let pr=tall?W/430:W/1080, pulse=.92+.08*sin(phase*PI*2+.7)
 let c=mono?'#eeeeee':color
 tgGlow(x+w*.5,y+h*.5,max(w,h)*1.9*(mono?.58:.82),mono?'rgba(240,240,240,.22)':'rgba(255,66,164,.27)')
 tgRound(x,y,w,h,min(9,h*.16),mono?'#0b0b0b':'#12112f',3*pr,mono?'#bcbcbc':'#5b5d9c')
 a.save();a.strokeStyle=c;a.lineWidth=3.1*pr;a.lineCap='round';a.globalAlpha*=pulse
 if(vertical){
  for(let n=0;n<4;n++){
   let yy=y+h*(.16+n*.19)
   if(n===1)a.beginPath(),a.arc(x+w*.5,yy,w*.22,0,tau),a.stroke()
   else if(n===2)a.strokeRect(x+w*.28,yy-w*.18,w*.44,w*.36)
   else tgStroke(()=>{a.beginPath();a.moveTo(x+w*.28,yy);a.lineTo(x+w*.72,yy)},c,3.1*pr,pulse)
  }
 }else{
  for(let n=0;n<5;n++){
   let xx=x+w*(.14+n*.18)
   if(n===2)a.beginPath(),a.arc(xx,y+h*.5,min(w,h)*.22,0,tau),a.stroke()
   else tgStroke(()=>{a.beginPath();a.moveTo(xx,y+h*.28);a.lineTo(xx+(n%2?3:-3)*pr,y+h*.72)},c,3.1*pr,pulse)
  }
 }
 a.restore()
}
function tgCity(phase,mono,pan,zoom,hit){
 const pr=tall?W/430:W/1080, horizon=tall?H*.48:H*.505
 const vpX=tall?W*.5:W*.51, spread=tall?W*.465:W*.49
 const sky=a.createLinearGradient(0,0,0,horizon+H*.055)
 if(mono){sky.addColorStop(0,'#040404');sky.addColorStop(.45,'#111111');sky.addColorStop(.78,'#383838');sky.addColorStop(1,'#9a9a9a')}
 else{sky.addColorStop(0,'#05061c');sky.addColorStop(.38,'#10113d');sky.addColorStop(.72,'#3b266a');sky.addColorStop(.9,'#b74786');sky.addColorStop(1,'#ff8b78')}
 a.fillStyle=sky;a.fillRect(0,0,W,horizon+H*.075)
 const baseG=a.createLinearGradient(0,horizon,0,H)
 if(mono){baseG.addColorStop(0,'#858585');baseG.addColorStop(.28,'#363636');baseG.addColorStop(1,'#050505')}
 else{baseG.addColorStop(0,'#3a285e');baseG.addColorStop(.27,'#212653');baseG.addColorStop(1,'#07091e')}
 a.fillStyle=baseG;a.fillRect(0,horizon-1,W,H-horizon+1)

 a.save()
 a.translate(W*.5,H*.5);a.scale(max(1.025,zoom),max(1.025,zoom));a.translate(-W*.5+(pan||0)*W*.085,-H*.5)

 // 月晕、薄云和星点提供天空纵深。
 let mx=W*(tall?.73:.78)-pan*W*.07,my=H*(tall?.18:.19)
 tgGlow(mx,my,min(W,H)*(tall?.25:.30),mono?'rgba(245,245,245,.22)':'rgba(255,160,142,.33)')
 tgOval(mx,my,min(W,H)*(tall?.047:.052),min(W,H)*(tall?.047:.052),mono?'#d8d8d8':'#ffe4bf',0,'#000',0)
 a.save();a.globalAlpha*=mono?.42:.55
 for(let n=0;n<34;n++){
  let sx=((n*157+31)%997)/997*W, sy=((n*83+17)%401)/401*horizon*.78, sr=(.6+(n%4)*.42)*pr
  a.fillStyle=n%5===0?(mono?'#ffffff':'#88ecff'):(mono?'#bcbcbc':'#ffe6b8')
  a.beginPath();a.arc(sx,sy,sr,0,tau);a.fill()
 }
 a.restore()
 for(let n=0;n<3;n++){
  let cy=horizon-H*(.16+n*.07),cx=W*(.2+n*.27)-pan*W*.045
  tgOval(cx,cy,W*(.15+n*.025),H*.018,mono?`rgba(255,255,255,${.035+n*.01})`:`rgba(206,156,255,${.05+n*.012})`,0,'#000',-.06+n*.04)
 }

 // 远、中两层楼宇，窗灯为城市打节奏。
 for(let n=0;n<19;n++){
  let x=-W*.16+((n*.073+.01)%1.08)*W*1.28-pan*W*.035
  let bw=W*(.035+((n*7)%9)*.006),bh=H*(.105+((n*13)%9)*.018)
  let top=horizon-bh
  poly(mono?(n%2?'#171717':'#222222'):(n%2?'#171a48':'#22215a'),0,x,top,x+bw,top,x+bw,horizon+14,x,horizon+14)
  if(n%4===1){poly(mono?'#292929':'#29275f',0,x+bw*.25,top,x+bw*.7,top-H*.018,x+bw*.75,top)}
  if(n%5===2)line(mono?'#6e6e6e':'#6b64b8',2*pr,x+bw*.5,top-1,x+bw*.5,top-H*.035)
  a.save()
  for(let r=0;r<4;r++)for(let c=0;c<3;c++){
   if(((n*5+r*7+c*3)%4)===0)continue
   a.fillStyle=mono?(n%3?'rgba(245,245,245,.64)':'rgba(175,175,175,.5)'):(n%3?'rgba(255,207,119,.68)':'rgba(92,227,255,.52)')
   a.fillRect(x+bw*(.16+c*.27),top+bh*(.13+r*.19),bw*.12,max(2,bh*.065))
  }a.restore()
 }
 for(let n=0;n<13;n++){
  let x=-W*.13+((n*.101+.035)%1.18)*W*1.21-pan*W*.07
  let bw=W*(.064+((n*11)%5)*.011),bh=H*(.15+((n*17)%7)*.028)
  let top=horizon-bh
  let col=mono?(n%2?'#0b0b0b':'#1c1c1c'):(n%3===0?'#121234':n%3===1?'#1a1742':'#231b4c')
  poly(col,2*pr,mono?'#555555':'#4e4d93',x,top,x+bw,top,x+bw,horizon+18,x,horizon+18)
  poly(mono?'#303030':'#302761',0,x+bw*.08,top,x+bw*.9,top,x+bw,top-H*.022,x+bw*.08,top-H*.022)
  let rows=max(2,min(6,Math.round(bh/(H*.072)))),cols=max(2,min(5,Math.round(bw/(W*.029))))
  a.save()
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
   let seed=(n*17+r*11+c*7)%9
   if(seed===0||seed===1)continue
   a.globalAlpha=seed===2?.38:.72
   a.fillStyle=mono?(seed%2?'#f1f1f1':'#bdbdbd'):(seed%3===0?'#ff6b9e':seed%3===1?'#ffd370':'#65e9ff')
   a.fillRect(x+bw*(.12+c*.78/cols),top+bh*(.11+r*.72/rows),bw*.78/cols*.52,bh*.72/rows*.38)
  }a.restore()
  if(n===3||n===9){
   let c=mono?'#f5f5f5':n===3?'#ff4c9d':'#49e8ff'
   let sy=top+bh*.28,sw=min(bw*.6,74*pr)
   tgRound(x+bw*.5-sw*.5,sy-sw*.2,sw,sw*.4,5*pr,mono?'#090909':'#12112d',2.5*pr,c)
   line(c,3.4*pr,x+bw*.5-sw*.31,sy,x+bw*.5+sw*.31,sy)
  }
 }

 // 两侧霓虹招牌，保留中央视野给舞者。
 let nw=tall?W*.075:W*.062,nh=tall?H*.125:H*.18
 tgNeonBoard(-W*.05+pan*W*.025,horizon-H*(tall?.27:.29),nw,nh,mono?'#eeeeee':'#ff4b9e',mono,true,phase)
 let hw=tall?W*.17:W*.14,hh=tall?H*.036:H*.044
 tgNeonBoard(W*.84-pan*W*.02,horizon-H*(tall?.21:.23),hw,hh,mono?'#f4f4f4':'#45e8ff',mono,false,phase+.7)

 // 透视人行道与发光地砖。
 const botSpread=spread*2.02,botY=H+H*.12
 poly(mono?'rgba(18,18,18,.92)':'rgba(11,13,42,.88)',0,vpX,horizon,vpX+spread*.2,horizon+8,vpX+botSpread*.5,botY,vpX-botSpread*.5,botY,vpX-spread*.2,horizon+8)
 a.save()
 a.beginPath();a.moveTo(vpX,horizon);a.lineTo(vpX+spread*.22,horizon+8);a.lineTo(vpX+botSpread*.5,botY);a.lineTo(vpX-botSpread*.5,botY);a.lineTo(vpX-spread*.22,horizon+8);a.closePath();a.clip()
 let pg=a.createLinearGradient(0,horizon,0,H)
 if(mono){pg.addColorStop(0,'#6d6d6d');pg.addColorStop(.35,'#3d3d3d');pg.addColorStop(1,'#121212')}
 else{pg.addColorStop(0,'#51408a');pg.addColorStop(.28,'#323876');pg.addColorStop(1,'#121633')}
 a.fillStyle=pg;a.fillRect(0,horizon,W,H-horizon+10)
 // 纵向砖缝汇聚到灭点。
 for(let i=-13;i<=13;i++){
  let xb=vpX+i*W*(tall?.095:.074)
  let cc=mono?(i%3?'rgba(235,235,235,.27)':'rgba(0,0,0,.55)'):(i%3===0?'rgba(111,234,255,.42)':i%3===1?'rgba(255,113,184,.32)':'rgba(15,15,48,.72)')
  line(cc,(i%3===0?2.5:1.25)*pr,vpX,horizon+2,xb,botY)
 }
 // 横向砖缝由密到疏，叠加近景宽线强化透视。
 for(let r=1;r<=14;r++){
  let q=r/14,yy=horizon+(H-horizon+H*.15)*q*q+.015*H,cc=mono?(r%3?'rgba(240,240,240,.35)':'rgba(0,0,0,.6)'):(r%3===0?'rgba(255,203,124,.40)':'rgba(130,132,231,.33)')
  line(cc,(1.1+2.8*q)*pr,-W*.3,yy,W*1.3,yy)
 }
 // 霓虹倒影与微湿反光。
 for(let n=0;n<7;n++){
  let xx=vpX+[-.42,-.24,-.08,.3,.47,.14,-.57][n]*spread
  let y0=horizon+(H-horizon)*(.28+n*.062)
  let cc=mono?`rgba(255,255,255,${.13+(n%3)*.05})`:(n%3===0?'rgba(255,82,170,.31)':n%3===1?'rgba(62,226,255,.29)':'rgba(255,206,112,.28)')
  line(cc,(3+n%3*2.4)*pr,xp0(xx,y0),y0,xx+sin(n+phase)*W*.035,H*.99)
 }
 for(let n=0;n<5;n++){
  let xx=vpX+(n-2)*spread*.38,yy=horizon+(H-horizon)*(.66+(n%2)*.11)
  tgOval(xx,yy,W*(.06+(n%2)*.035),H*(.009+n%3*.002),mono?`rgba(245,245,245,${.08+n*.018})`:`rgba(158,222,255,${.07+n*.015})`,0,'#000',-.06)
 }
 a.restore()
 function xp0(xx,yy){return vpX+(xx-vpX)*(.22+.78*cl((yy-horizon)/(H-horizon)))}

 // 透视护栏：越近越高、线越粗。
 const railTs=[.2,.285,.385,.505,.645,.805,.965]
 function edgePoint(side,t){
  return [vpX+side*spread*t,horizon+(H-horizon+H*.07)*t]
 }
 for(let side of [-1,1]){
  let pts=railTs.map(t=>({t,p:edgePoint(side,t),h:(8+74*t)*pr}))
  for(let j=0;j<pts.length;j++){
   let o=pts[j],x=o.p[0],y=o.p[1],hh=o.h
   line(mono?'#080808':'#11132e',(4.5+6*o.t)*pr,x,y,x,y-hh)
   line(mono?'#cccccc':'#8a8ee7',(1.1+1.7*o.t)*pr,x-(1+o.t)*pr,y,x-(1+o.t)*pr,y-hh)
   if(j<pts.length-1){
    let q=pts[j+1],top0=y-hh,top1=q.p[1]-q.h,mid0=y-hh*.52,mid1=q.p[1]-q.h*.52
    line(mono?'#0b0b0b':'#141631',(4+5*q.t)*pr,x,top0,q.p[0],top1)
    line(mono?'#e2e2e2':'#72e7ff',(1.4+1.6*q.t)*pr,x,top0,q.p[0],top1)
    line(mono?'#9d9d9d':'#ff68ba',(1+1.5*q.t)*pr,x,mid0,q.p[0],mid1)
   }
  }
 }

 // 行道树，用成组叶冠形成侧向框景。
 function drawTree(side,t){
  let p=edgePoint(side,t),baseX=p[0]-side*28*t*pr,baseY=p[1],tr=(106+120*t)*pr
  let wind=soft?0:sin(phase*PI*.7+side)*5*pr
  line(mono?'#050505':'#0c1023',(12+9*t)*pr,baseX,baseY,baseX-side*4*pr,baseY-tr*.45,baseX+wind,baseY-tr)
  line(mono?'#777777':'#282e59',(3+2*t)*pr,baseX+4*pr,baseY-8*pr,baseX+wind+3*pr,baseY-tr+8*pr)
  let cx=baseX+wind-side*10*pr,cy=baseY-tr
  let leaf=mono?(side<0?'#171717':'#242424'):(side<0?'#0d5f65':'#16446f')
  let rim=mono?'#bdbdbd':(side<0?'#4be4b3':'#5de4ff')
  tgOval(cx-side*28*pr,cy+8*pr,45*pr+(11*t)*pr,33*pr,leaf,3*pr,mono?'#6b6b6b':'#071128',-.2*side)
  tgOval(cx+side*25*pr,cy-11*pr,47*pr,39*pr,leaf,3*pr,mono?'#8a8a8a':'#071128',.16*side)
  tgOval(cx,cy-28*pr,36*pr,30*pr,mono?'#202020':'#0b565f',3*pr,rim,-.1*side)
  for(let k=0;k<4;k++)line(rim,(2+k*.25)*pr,cx-30*pr+k*18*pr,cy-30*pr-(k%2)*9*pr,cx-22*pr+k*18*pr,cy-34*pr-(k%2)*9*pr)
 }
 drawTree(-1,.57);drawTree(1,.67);drawTree(1,.82)

 // 交通灯与两根路灯，暖光把人物从夜景里托出来。
 function drawTraffic(){
  let p=edgePoint(-1,.66),bx=p[0]+12*pr,by=p[1]+5*pr,top=by-245*pr
  line(mono?'#050505':'#0e1027',10*pr,bx,by,bx,top)
  line(mono?'#d0d0d0':'#8088e7',2.4*pr,bx-2*pr,by,bx-2*pr,top)
  let arm=48*pr,hx=bx+arm*.72,tx=hx,ty=top+15*pr
  line(mono?'#0a0a0a':'#12142f',8*pr,bx,top,hx,ty)
  tgRound(tx-18*pr,ty-13*pr,36*pr,86*pr,11*pr,mono?'#0b0b0b':'#11132d',3*pr,mono?'#cfcfcf':'#7d84d5')
  let active=tall?0:Math.floor(abs(phase)/2)%3, cols=mono?['#f5f5f5','#bdbdbd','#8c8c8c']:['#ff4f68','#ffd15d','#4ce6b6']
  for(let k=0;k<3;k++){
   let cy=ty+3*pr+k*27*pr
   if(k===active)tgGlow(tx,cy,26*pr*(.82+.18*hit),mono?'rgba(255,255,255,.48)':'rgba(255,93,103,.5)')
   tgOval(tx,cy,8.5*pr,8.5*pr,k===active?cols[k]:(mono?'#303030':'#282a46'),2*pr,mono?'#777':'#090b1c',0)
  }
 }
 function drawLamp(side,t){
  let p=edgePoint(side,t),bx=p[0]-side*6*pr,by=p[1]+8*pr,hh=(125+215*t)*pr,top=by-hh
  let hx=bx-side*(34+24*t)*pr,hy=top+(8+5*t)*pr
  poly(mono?'rgba(255,255,255,.06)':'rgba(255,211,125,.075)',0,hx-9*pr,hy,hx+9*pr,hy,bx-side*16*pr,by+20*pr,bx-side*63*pr,by+20*pr)
  tgGlow(hx,hy,(92+82*t)*pr,mono?'rgba(255,255,255,.38)':'rgba(255,198,102,.48)')
  tgOval(bx-side*32*pr,by+2*pr,75*t*pr,13*t*pr,mono?'rgba(255,255,255,.12)':'rgba(255,190,99,.15)',0,'#000',0)
  tgStroke(()=>{a.beginPath();a.moveTo(bx,by);a.lineTo(bx,top+hh*.12);a.quadraticCurveTo(bx,top-12*pr,hx,hy)},mono?'#060606':'#0c0f25',(7+5*t)*pr)
  tgStroke(()=>{a.beginPath();a.moveTo(bx-2*pr,by);a.lineTo(bx-2*pr,top+hh*.13);a.quadraticCurveTo(bx-2*pr,top-9*pr,hx-2*pr,hy)},mono?'#bcbcbc':'#6d77ce',2.2*pr,.78)
  tgOval(hx,hy,18*pr,(7+2*t)*pr,mono?'#f5f5f5':'#ffe4a6',2.4*pr,mono?'#999':'#6a4a31',side*.12)
 }
 drawTraffic();drawLamp(-1,.48);drawLamp(1,.4)

 // 侧边浅景深光斑。
 let bokeh=mono?['rgba(255,255,255,.06)','rgba(210,210,210,.055)']:['rgba(255,79,166,.10)','rgba(67,226,255,.09)','rgba(255,211,112,.09)']
 for(let n=0;n<(mono?4:6);n++){
  let bx=(n%2?W*(.9+(n%3)*.035):W*(-.02+(n%3)*.035)),by=horizon+H*(.08+n*.075)+sin(phase+n)*8*pr
  tgOval(bx,by,(22+n%3*15)*pr,(25+n%2*17)*pr,bokeh[n%bokeh.length],0,'#000',0)
 }
 a.restore()

 if(mono){
  // 黑白的几何速度线与淡颗粒；强度克制，不做刺眼频闪。
  a.save();a.globalAlpha*=soft?.10:.19
  for(let n=0;n<8;n++){
   let side=n%4,o=18+n*21*pr+hit*12*pr
   if(side===0)line(n%2?'#ffffff':'#a8a8a8',(1.2+n%3*.5)*pr,0,o,W*.22+hit*24*pr,0)
   if(side===1)line(n%2?'#ffffff':'#a8a8a8',(1.2+n%3*.5)*pr,W,o,W*.78-hit*24*pr,0)
   if(side===2)line(n%2?'#ffffff':'#a8a8a8',(1.2+n%3*.5)*pr,0,H-o,W*.22+hit*24*pr,H)
   if(side===3)line(n%2?'#ffffff':'#a8a8a8',(1.2+n%3*.5)*pr,W,H-o,W*.78-hit*24*pr,H)
  }
  a.restore()
 }
}
function tgVignette(mono){
 let g=a.createRadialGradient(W*.5,H*.47,min(W,H)*.24,W*.5,H*.5,max(W,H)*.72)
 g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.7,mono?'rgba(0,0,0,.16)':'rgba(5,4,24,.12)');g.addColorStop(1,mono?'rgba(0,0,0,.68)':'rgba(3,3,20,.5)')
 a.fillStyle=g;a.fillRect(0,0,W,H)
}
function tgShadow(x,y,s,mono=false){
 tgOval(x,y,105*s,21*s,mono?'rgba(0,0,0,.42)':'rgba(3,4,20,.38)',0,'#000',0)
 tgOval(x,y-2,66*s,10*s,mono?'rgba(0,0,0,.34)':'rgba(0,0,0,.31)',0,'#000',0)
}
function tgActor(px,py,sc,rot,pose,alpha=1){
 if(alpha<1)a.save(),a.globalAlpha*=alpha
 filmMan('tang',px,py,sc,{rot,...pose})
 if(alpha<1)a.restore()
}
function tgIntroPose(b,softMode){
 let v=sin(b*PI),hit=abs(cos(b*PI)),l=max(0,v),r=max(0,-v),q=softMode?.35:1
 return {
  lean:.07*v*q,head:.09*sin(b*PI+.35)*q,point:-1,
  legs:[[-42-17*l*q,92-12*l*q,-48-39*l*q,181-15*l*q],[42+17*r*q,92-12*r*q,48+39*r*q,181-15*r*q]],
  arms:[[-74-14*v*q,-38+10*v*q,-31-24*v*q,-2+27*v*q],[74-14*v*q,-38-10*v*q,31-24*v*q,-2-27*v*q]]
 }
}
let tgGrayCanvas,tgGrayCtx,tgGrayW,tgGrayH
function tgMonoFilter(){
 if(!('filter' in a))return
 let src=a.canvas
 if(!tgGrayCanvas){tgGrayCanvas=document.createElement('canvas');tgGrayCtx=tgGrayCanvas.getContext('2d')}
 if(tgGrayW!==src.width||tgGrayH!==src.height){tgGrayCanvas.width=tgGrayW=src.width;tgGrayCanvas.height=tgGrayH=src.height}
 tgGrayCtx.setTransform(1,0,0,1,0,0);tgGrayCtx.globalAlpha=1;tgGrayCtx.globalCompositeOperation='copy';tgGrayCtx.drawImage(src,0,0)
 a.save();a.setTransform(1,0,0,1,0,0);a.globalAlpha=1;a.globalCompositeOperation='source-over';a.filter='grayscale(1) contrast(1.13) brightness(1.015)'
 a.clearRect(0,0,src.width,src.height);a.drawImage(tgGrayCanvas,0,0);a.restore()
}
function tangScene(b){
 if(b<0){
  b+=5.135*130/60
  const t=cl(b/(5.135*130/60)),hit=abs(cos(b*PI)),pan=(soft?0:sin(t*PI))* .08,zoom=(tall?.1:.085)+ease(t)*.045+hit*(soft?0:.008)
  tgCity(b,false,pan,1.04+zoom,hit)
  let cx=(tall?W*.5:W*.43)+(soft?0:sin(t*PI*2)*W*.028)
  let cy=tall?H*.575:H*.565,sc=U*(tall?.88:.92)*(.96+.08*ease(t)+ (soft?0:hit*.016))
  // 霓虹舞台背光只托轮廓，不遮住人物。
  tgGlow(cx,cy-26*sc,min(W,H)*(tall?.36:.31),'rgba(83,224,255,.17)')
  tgGlow(cx+32*sc,cy+10*sc,min(W,H)*.24,'rgba(255,89,157,.17)')
  tgShadow(cx,cy+194*sc,sc,false)
  tgActor(cx,cy-(soft?0:hit*8*sc),sc,.03*sin(b*PI/2),tgIntroPose(b,soft))
  tgVignette(false)
  return
 }
 // Six hard cuts and six reverse angles. Each silhouette has its own line of action.
 const poses=[
 [-.15,-.1,0,[-90,-146,-100,-211],[76,-20,41,6],[-59,95,-81,184],[46,90,67,184]],
 [.09,.22,-1,[-84,-19,-36,12],[82,-19,33,14],[-59,102,-82,185],[32,86,48,185]],
 [-.36,.22,1,[-91,-22,-68,36],[120,-116,177,-153],[-23,98,-72,182],[57,103,102,182]],
 [.18,-.21,-1,[-117,-47,-154,-96],[111,-52,63,-116],[-66,72,-37,136],[29,99,35,184]],
 [-.08,-.26,-1,[-84,-40,-19,-69],[84,-52,15,-28],[-48,88,-66,183],[56,95,91,185]],
 [.27,-.27,1,[-118,-70,-181,-69],[86,-150,77,-217],[-68,92,-92,183],[39,90,33,184]],
 [-.17,.25,-1,[-110,-126,-58,-175],[113,-123,55,-175],[-66,73,-84,169],[65,74,87,169]],
 [.3,-.19,0,[-112,-115,-176,-127],[88,-25,37,0],[-61,90,-97,182],[68,62,107,103]],
 [-.26,.15,-1,[-120,-80,-181,-102],[120,-70,178,-47],[-38,99,-55,185],[60,98,92,182]],
 [.08,-.24,-1,[-108,-119,-57,-150],[96,-31,48,15],[-48,78,-103,143],[36,102,53,183]],
 [.2,.16,-1,[-92,-144,-57,-203],[108,-132,66,-196],[-64,78,-98,179],[50,88,86,184]],
 [-.29,-.13,0,[-68,-149,-52,-218],[86,-19,108,44],[-60,83,-105,181],[49,88,64,186]]
 ]
 // Local onset times in seconds after the first kick. Short pickups split the grid.
 const accents=[0,.25,.46,.705,.92,1.16,1.385,1.635,1.845,2.095,2.31,2.525,2.77,2.99,3.14,3.23,3.475,3.69,3.95,4.155,4.4,4.615,4.85,5.075,5.325,5.54,5.79,6,6.23,6.46,6.685,6.825,6.925,7.18]
 const now=b*60/130,pulseIndex=soft?Math.floor(b):accents.findLastIndex(t=>t<=now)
 const shot=(pulseIndex*5+Math.floor(pulseIndex/12)*2)%12,impact=soft?0:(1-cl((now-accents[pulseIndex])*9))**3
 const [lean,head,point,l,r,ll,rr]=poses[shot]
 const pose={lean,head,point,arms:[l,r],legs:[ll,rr]}
 const close=[1,4,9].includes(shot),wide=[2,5,7,8].includes(shot)
 const size=min(H/655,W/(wide?433:380)), sc=size*(close?(tall?1.85:1.92):1)*(1+impact*.065)
 const cx=W*(.5-(close?lean*.04:0)),cy=close?H*.47+sc*116:H*.537
 tgCity(b,true,soft?0:(shot%2?1:-1)*(.06+.025*impact),close?1.27:1.09+impact*.11,impact)
 if(!close)tgShadow(cx,cy+186*sc,sc,true)
 if(!soft&&pulseIndex%4>=2){a.translate(W,0);a.scale(-1,1)}
 if(impact>.03)for(let k of [1,2,3])tgActor(cx,cy+sc*8*k,sc*(1+.085*k),0,pose,.14*impact)
 tgActor(cx,cy,sc,0,pose)
 tgVignette(true)
 tgMonoFilter()
}


function liuScene(b){
  const pre=min(0,b)
  b=max(0,min(15.999,b))
  // Onsets measured relative to 16.195s. Hold each framing, travel only into the next accent.
  const keys=[
   [0,1,0],[1,.86,-.105],[2.5,.87,.125],[3.5,.85,-.14],
   [4,1.93,0],[5,.89,.12],[6.5,.88,-.155],[7.5,.86,.13],
   [8,2.35,-.02],[9,.86,-.145],[10.5,.89,.15],[11.5,.85,-.12],
   [12,2.1,0],[13,.89,.12],[14,.86,-.14],[14.5,1.26,.07],[15,2.45,0],[16,2.45,0]]
  const n=keys.findLastIndex(k=>k[0]<=b),[start,zoom,tilt]=keys[n],[end,to,roll]=keys[n+1]
  const t=cl(1-(end-b)/min(.53,(end-start)*.62)),q=t*t*(3-2*t)
  b=pre||start+(end-start)*q
  const motion=soft?.28:1
  const lens=1+(pre<0?.92*cl(-pre/10)+.08*sin(pre*PI/2):zoom+(to-zoom)*q-1)*motion
  const angle=(tilt+(roll-tilt)*q)*motion
  const closeShot=lens>1.48
  const pulse=pow(.5+.5*cos(tau*b),2.2)
  const sway=sin(PI*b),halfSway=sin(PI*b/2)
  const distance=1+(.42*cos(PI*b/2)+.23*(lens-1))*motion,dolly=distance*5/(distance+4)
  a.save()
  a.translate(W/2,H/2);a.rotate(angle)
  let cover=1+abs(sin(angle))*max(W/H,H/W)
  a.scale(cover,cover);a.translate(-W/2,-H/2)
  const vx=W*.5
  const horizon=H*(tall?.51:.485)
  const mix=(x,y,t)=>x+(y-x)*t

  // Blue-hour sky with a low warm campus glow.
  let sky=a.createLinearGradient(0,0,0,horizon+H*.16)
  sky.addColorStop(0,'#07162f')
  sky.addColorStop(.34,'#17446a')
  sky.addColorStop(.69,'#4a8293')
  sky.addColorStop(.89,'#c48f88')
  sky.addColorStop(1,'#f0aa87')
  a.fillStyle=sky
  a.fillRect(0,0,W,H)

  // Sparse early stars.
  for(let j=0;j<22;j++){
    let x=(j*173+37)%W,y=(j*67+29)%max(1,horizon*.56)
    a.globalAlpha=.25+.55*(.5+.5*sin(j*2.1+b*.8))
    a.fillStyle=j%5===0?'#ffdca7':'#cbeeff'
    a.beginPath();a.arc(x,y,1.1+(j%3)*.55,0,tau);a.fill()
  }
  a.globalAlpha=1

  // Sunset halo sits behind the right-hand faculty buildings.
  let sx=vx+W*.21,sy=horizon-H*.06
  let sun=a.createRadialGradient(sx,sy,0,sx,sy,H*.31)
  sun.addColorStop(0,'rgba(255,224,160,.75)')
  sun.addColorStop(.24,'rgba(255,171,112,.34)')
  sun.addColorStop(.62,'rgba(243,127,109,.11)')
  sun.addColorStop(1,'rgba(243,127,109,0)')
  a.fillStyle=sun;a.fillRect(0,0,W,H)

  function cloud(x,y,s,col,alpha){
    a.save();a.globalAlpha=alpha;let g=a.createLinearGradient(0,y-s*.25,0,y+s*.2)
    g.addColorStop(0,col);g.addColorStop(1,'rgba(115,88,118,0)')
    a.fillStyle=g
    a.beginPath();a.ellipse(x,y,s*1.25,s*.16,0,0,tau);a.fill()
    a.beginPath();a.ellipse(x-s*.35,y-s*.08,s*.68,s*.13,0,0,tau);a.fill()
    a.beginPath();a.ellipse(x+s*.47,y+s*.01,s*.57,s*.11,0,0,tau);a.fill()
    a.restore()
  }
  cloud(vx-W*.34,horizon-H*.19,W*.16,'#ffc49a',.43)
  cloud(vx+W*.23,horizon-H*.24,W*.20,'#ffb392',.34)
  cloud(vx+W*.02,horizon-H*.11,W*.12,'#ffd1a0',.25)

  // Broad ground fill guarantees coverage during the dolly zoom.
  let ground=a.createLinearGradient(0,horizon,0,H)
  ground.addColorStop(0,'#355b63')
  ground.addColorStop(.36,'#204346')
  ground.addColorStop(1,'#0a1e2d')
  a.fillStyle=ground;a.fillRect(0,horizon,W,H-horizon)

  function quad(x1,y1,x2,y2,x3,y3,x4,y4,fill,stroke=0,col=''){
    a.beginPath();a.moveTo(x1,y1);a.lineTo(x2,y2);a.lineTo(x3,y3);a.lineTo(x4,y4);a.closePath()
    if(fill){a.fillStyle=fill;a.fill()}
    if(stroke){a.strokeStyle=col;a.lineWidth=stroke;a.stroke()}
  }

  // Perspective world: the vanishing point stays fixed while scale snaps on the beat.
  at(vx,horizon,1,0,()=>{
    a.scale(.6+.4*dolly,.8+.2*dolly)

    // Terracotta running track and the green infield.
    let tr=a.createLinearGradient(0,0,0,H)
    tr.addColorStop(0,'#8d5a57');tr.addColorStop(.48,'#9a5149');tr.addColorStop(1,'#602f3f')
    a.beginPath();a.moveTo(-W*.61,9);a.lineTo(W*.61,9);a.lineTo(W*1.04,H*1.12);a.lineTo(-W*1.04,H*1.12);a.closePath();a.fillStyle=tr;a.fill()

    let fg=a.createLinearGradient(0,0,0,H)
    fg.addColorStop(0,'#2d7257');fg.addColorStop(.48,'#1e6146');fg.addColorStop(1,'#123d38')
    let fieldPath=new Path2D();fieldPath.moveTo(-W*.15,7);fieldPath.lineTo(W*.15,7);fieldPath.lineTo(W*.66,H*1.12);fieldPath.lineTo(-W*.66,H*1.12);fieldPath.closePath()
    a.fillStyle=fg;a.fill(fieldPath)
    a.save();a.clip(fieldPath)
    for(let j=-4;j<4;j++){
      a.fillStyle=j%2?'rgba(190,235,170,.045)':'rgba(4,34,32,.07)'
      a.beginPath();a.moveTo(j*W*.034,6);a.lineTo((j+1)*W*.034,6);a.lineTo((j+1)*W*.185,H*1.1);a.lineTo(j*W*.185,H*1.1);a.closePath();a.fill()
    }
    a.restore()

    // Track lane dividers fan out toward both lower corners.
    for(let j=0;j<7;j++){
      let bx=W*(.64+j*.070)
      line('rgba(255,239,220,.72)',1.4+j*.15,-W*.165,9,-bx,H*1.1)
      line('rgba(255,239,220,.62)',1.4+j*.15,W*.165,9,bx,H*1.1)
    }
    for(let y of [H*.075,H*.14,H*.235,H*.37,H*.57,H*.83]){
      let u=y/H,trackOuter=W*(.61+u*.43),fieldOuter=W*(.15+u*.51)
      line('rgba(255,235,213,.45)',1.2+u*2.2,-trackOuter,y,-fieldOuter,y)
      line('rgba(255,235,213,.45)',1.2+u*2.2,trackOuter,y,fieldOuter,y)
    }

    // Infield markings and a distant goal.
    a.beginPath();a.ellipse(0,H*.205,W*.135,H*.052,0,0,tau);a.strokeStyle='rgba(255,242,220,.75)';a.lineWidth=3;a.stroke()
    line('rgba(255,242,220,.7)',3,-W*.30,H*.27,W*.30,H*.27)
    quad(-W*.058,H*.064,W*.058,H*.064,W*.079,H*.116,-W*.079,H*.116,null,3,'rgba(255,242,220,.72)')
    line('rgba(255,244,224,.92)',4,-W*.043,H*.062,-W*.043,H*.034)
    line('rgba(255,244,224,.92)',4,W*.043,H*.062,W*.043,H*.034)
    line('rgba(255,244,224,.92)',4,-W*.043,H*.034,W*.043,H*.034)

    function facade(cx,width,height,cols,rows,base,seed){
      let side=cx<0?-1:1
      let outerX=cx+side*width*.54,innerX=cx-side*width*.46
      let topOuter=-height,topInner=-height*.68,botOuter=17,botInner=8
      quad(outerX,botOuter,innerX,botInner,innerX,topInner,outerX,topOuter,base,2,'rgba(7,21,38,.55)')
      // Roof plane catches the last blue light.
      quad(outerX-side*width*.05,topOuter-height*.035,innerX+side*width*.03,topInner-height*.055,innerX,topInner,outerX,topOuter,'#284f69',1.5,'rgba(126,183,191,.24)')
      line('rgba(124,179,191,.27)',2.1,outerX,topOuter,innerX,topInner)
      line('rgba(4,14,29,.34)',2,innerX,botInner,innerX,topInner)

      const P=(u,v)=>{
        let x=mix(outerX,innerX,u)
        let top=mix(topOuter,topInner,u),bot=mix(botOuter,botInner,u)
        return [x,mix(top,bot,v)]
      }
      for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
        let u0=(c+.16)/cols,u1=(c+.82)/cols,v0=(r+.16)/rows,v1=(r+.80)/rows
        let [x1,y1]=P(u0,v0),[x2,y2]=P(u1,v0),[x3,y3]=P(u1,v1),[x4,y4]=P(u0,v1)
        let lit=(r*11+c*7+seed*5)%13<8
        if(lit&&(r+c+seed)%3===0){
          let [gx,gy]=P((u0+u1)*.5,(v0+v1)*.5)
          oval(gx,gy,W*.022,H*.025,'rgba(255,192,104,.12)')
        }
        let wc=lit?((r+c+seed)%4===0?'#ffbb68':(r+c+seed)%4===1?'#ffe2a3':'#ffd084'):'#102b45'
        quad(x1,y1,x2,y2,x3,y3,x4,y4,wc)
        if(lit){
          let [hx,hy]=P((u0+u1)*.5,(v0+v1)*.5)
          line('rgba(255,248,218,.52)',max(.8,width*.008),hx,hy,hx,hy+max(1.4,height*.012))
        }
      }
    }

    a.scale(dolly/(.6+.4*dolly),dolly/(.8+.2*dolly))
    // Campus wings step inward toward the horizon.
    facade(-W*.90,W*.48,H*.31,5,6,'#0d2945',2)
    facade(-W*.48,W*.35,H*.405,5,7,'#153757',4)
    facade(-W*.19,W*.225,H*.255,4,5,'#193f5e',6)
    facade(W*.90,W*.48,H*.33,5,7,'#102b49',3)
    facade(W*.48,W*.36,H*.425,5,8,'#173b5a',5)
    facade(W*.19,W*.235,H*.275,4,6,'#19415f',8)

    // Central clock tower anchors the campus axis.
    let tw=W*(tall?.105:.068),th=H*.325
    quad(-tw*.58,10,tw*.58,10,tw*.46,-th*.83,-tw*.46,-th*.83,'#173a57',2,'rgba(7,21,38,.6)')
    quad(-tw*.46,-th*.83,tw*.46,-th*.83,tw*.34,-th, -tw*.34,-th,'#204967',2,'rgba(8,25,43,.55)')
    poly('#173a55',2,-tw*.36,-th,-tw*.08,-th-H*.055,0,-th-H*.085,tw*.08,-th-H*.055,tw*.36,-th)
    for(let r=0;r<4;r++)for(let c=0;c<3;c++){
      let x=(c-1)*tw*.26,y=-th*.70+r*th*.155
      quad(x-tw*.07,y,x+tw*.07,y,x+tw*.07,y+th*.085,x-tw*.07,y+th*.085,'#ffda86')
    }
    oval(0,-th*.86,tw*.22,tw*.22,'#f8e8c3',3,'#0e263d')
    let hand=sin(b*PI*.22)*.26
    line('#1a3143',max(2,tw*.035),0,-th*.86,sin(hand)*tw*.15,-th*.86-cos(hand)*tw*.15)
    line('#1a3143',max(1.5,tw*.028),0,-th*.86,cos(hand*.6)*tw*.10,-th*.86-sin(hand*.6)*tw*.10)

    // Trees frame the track and give clear parallax layers.
    function tree(x,h,scale,phase){
      let lean=sin(phase+b*.7)*W*.008*motion
      line('#10232e',max(5,W*.009),x,14,x+lean,-h*.48)
      line('#254d50',max(2,W*.003),x+W*.01,10,x+lean+W*.008,-h*.46)
      let cx=x+lean,cy=-h*.63
      let r=min(W*.075,H*.09)*scale
      oval(cx-r*.38,cy+r*.18,r*.88,r*.72,'#11383c')
      oval(cx+r*.42,cy,r*.82,r*.76,'#174849')
      oval(cx-r*.05,cy-r*.42,r*.80,r*.72,'#1e5953')
      oval(cx-r*.12,cy-r*.64,r*.53,r*.38,'#39756a')
      oval(cx+r*.34,cy-r*.45,r*.38,r*.29,'rgba(232,174,121,.24)')
    }
    tree(-W*.69,H*.26,1.15,.4)
    tree(W*.70,H*.27,1.2,1.5)
    tree(-W*.37,H*.205,.76,2.2)
    tree(W*.38,H*.21,.80,3.0)

    // Warm path lamps echo the lit windows without harsh flashing.
    function lamp(x,h){
      line('#0b2436',max(3,W*.004),x,13,x,-h)
      line('rgba(86,145,164,.55)',max(1,W*.0016),x-max(1,W*.002),10,x-max(1,W*.002),-h*.96)
      line('#153f56',max(3,W*.005),x,-h,x+W*.018,-h-W*.012)
      oval(x+W*.018,-h-W*.012,W*.016,W*.015,'rgba(255,193,105,.19)',0,0,.18)
      oval(x+W*.018,-h-W*.012,W*.006,W*.006,'#ffe0a0')
    }
    lamp(-W*.56,H*.225);lamp(W*.58,H*.23);lamp(-W*.29,H*.175);lamp(W*.30,H*.18)

    // Slim track rails at the far bend.
    line('rgba(194,227,228,.36)',1.4,-W*.39,-H*.015,W*.39,-H*.015)
    for(let j=-5;j<=5;j++)line('rgba(199,229,231,.32)',1.2,W*.075*j,-H*.012,W*.075*j,H*.015)
  })

  // Low atmospheric haze joins the buildings to the horizon.
  let haze=a.createLinearGradient(0,horizon-H*.08,0,horizon+H*.12)
  haze.addColorStop(0,'rgba(255,191,139,0)');haze.addColorStop(.48,'rgba(255,198,153,.13)');haze.addColorStop(1,'rgba(57,125,137,0)')
  a.fillStyle=haze;a.fillRect(0,horizon-H*.08,W,H*.20)

  // Soft optical veil varies with each dolly snap.
  if(closeShot){
    a.fillStyle='rgba(7,23,44,.14)';a.fillRect(0,0,W,H)
    for(let j=0;j<15;j++){
      let x=(j*163+sin(j*8.7+b*.7)*54+W)%W,y=(j*97+cos(j*4.3)*32+H*.12)%(H*.75)
      let r=(tall?W*.035:H*.035)*(1.1+(j%4)*.52)
      let g=a.createRadialGradient(x,y,0,x,y,r)
      g.addColorStop(0,j%3?'rgba(255,210,137,.17)':'rgba(146,219,236,.16)');g.addColorStop(1,'rgba(255,210,137,0)')
      a.fillStyle=g;a.beginPath();a.arc(x,y,r,0,tau);a.fill()
    }
  }

  // Subject scale is held steady while the world expands and compresses behind it.
  const zFull=min((H*(tall?.49:.50))/(358*U),(W*(tall?.76:.48))/(218*U))
  const z=zFull*lens/cover
  let px=W*.5+halfSway*W*.014*motion
  let py=H*.5+(H*.042+(1-pulse)*6*motion+137*zFull*U*(lens-1))/cover
  // Backlight halo separates the dark uniform from the dusk campus.
  let haloY=closeShot?H*(tall?.43:.44):py-H*.06
  let hg=a.createRadialGradient(px,haloY,H*.02,px,haloY,H*(closeShot?.34:.31))
  hg.addColorStop(0,'rgba(152,225,242,.30)');hg.addColorStop(.42,'rgba(99,183,220,.12)');hg.addColorStop(1,'rgba(99,183,220,0)')
  a.fillStyle=hg;a.fillRect(px-H*.45,haloY-H*.45,H*.9,H*.9)

  if(!closeShot){
    let footY=py+187*z*U
    oval(px+26*z*U,footY+3*z*U,112*z*U,18*z*U,'rgba(1,8,20,.38)',0,0,-.08)
    oval(px+48*z*U,footY+2*z*U,65*z*U,10*z*U,'rgba(1,8,20,.22)',0,0,-.08)
  }

  // One fist punches skyward, the other locks across the chest and pumps on the beat.
  let pumpY=26*pulse*motion
  let armR=[
    98+8*halfSway*motion,-148-9*pulse*motion,
    108+9*halfSway*motion,-201-pumpY
  ]
  let armL=[
    -89-5*sway*motion,-38+8*sway*motion,
    -34+7*pulse*motion,-48-10*pulse*motion
  ]
  let legL=[-46,86+11*pulse*motion,-56+4*sway*motion,181-6*pulse*motion]
  let legR=[49,95-9*pulse*motion,62+3*sway*motion,185-2*pulse*motion]
  let lean=-.045+.055*sin(PI*b/2)*motion+(closeShot?.018*sin(PI*b):0)
  let headTilt=.035*sin(PI*b+.5)*motion+(closeShot?.028*sin(PI*b/2):0)
  filmMan('liu',px+(closeShot?2*z*U:0),py,z*U,{
    arms:[armR.map((v,i)=>i%2?v:-v),armL.map((v,i)=>i%2?v:-v)],legs:[legL,legR],lean,head:headTilt
  })

  // Close-up emphasis arcs stay outside the face and never cover the expression.
  if(closeShot){
    let hx=px,hy=py-100*z*U,headHalf=66.5*z*U
    a.save();a.globalAlpha=.28+.34*pulse; a.strokeStyle='#ffe3ac';a.lineWidth=max(2,3*U);a.lineCap='round'
    for(let d of [-1,1])for(let j=0;j<3;j++){
      let ang=(d===1?0:PI)+(j-1)*.20
      let r0=headHalf*(1.28+.025*pulse),r1=headHalf*(1.55+.08*pulse)
      let cx=hx+cos(ang)*r0,cy=hy+sin(ang)*r0*.68
      a.beginPath();a.moveTo(cx,cy);a.lineTo(hx+cos(ang)*r1,hy+sin(ang)*r1*.68);a.stroke()
    }
    a.restore()
  }

  // Restrained foreground bokeh/streaks keep the depth alive without touching the face.
  a.save();a.globalAlpha=(closeShot?.16:.11)*motion
  for(let j=0;j<7;j++){
    let y=H*(.76+j*.036)+sin(b*PI+j)*4
    let len=W*(.08+.025*(j%3));let x=j%2?W*.04:W*.96-len
    let g=a.createLinearGradient(x,0,x+len,0)
    g.addColorStop(0,'rgba(183,231,235,0)');g.addColorStop(.5,'rgba(224,245,235,.75)');g.addColorStop(1,'rgba(183,231,235,0)')
    a.fillStyle=g;a.fillRect(x,y,len,max(1.2,2.2*U))
  }
  a.restore()

  // Gentle vignette and palette grain finish the frame.
  let vig=a.createRadialGradient(W*.5,H*.49,min(W,H)*.25,W*.5,H*.5,max(W,H)*.67)
  vig.addColorStop(0,'rgba(3,12,29,0)');vig.addColorStop(.76,'rgba(3,12,29,.10)');vig.addColorStop(1,'rgba(2,8,22,.43)')
  a.fillStyle=vig;a.fillRect(0,0,W,H)
  a.save();a.globalAlpha=.17;a.fillStyle=dots;a.fillRect(0,0,W,H);a.restore()
  a.restore()
}


// 豆志刚 · 一镜到底的白色汽车展厅。所有透视都由同一台环绕摄影机计算。
let douCam={tx:0,ty:0,tz:0,ax:0,ay:0,f:1,dist:1,fx:0,fy:1,rx:1,ry:0,cx:0,cy:0,cz:0};
function douMix(p,q,t){return p+(q-p)*t}
function douSmooth(x){x=cl(x);return x*x*(3-2*x)}
function douProject(x,y,z){
 let dx=x-douCam.tx,dy=y-douCam.ty,dep=douCam.dist+dx*douCam.fx+dy*douCam.fy
 if(dep<22)dep=22
 let side=dx*douCam.rx+dy*douCam.ry,sc=douCam.f/dep
 return {x:douCam.ax+side*sc,y:douCam.ay-(z-douCam.tz)*sc,s:sc,d:dep}
}
function douTrace(ps){
 a.beginPath()
 for(let i=0;i<ps.length;i++){let p=ps[i];if(i)a.lineTo(p.x,p.y);else a.moveTo(p.x,p.y)}
 a.closePath()
}
function douPoly(ps,fill,stroke,sw){
 if(!ps||ps.length<3)return
 for(let i=0;i<ps.length;i++)if(!ps[i]||ps[i].d<8)return
 douTrace(ps)
 if(fill){a.fillStyle=fill;a.fill()}
 if(stroke&&sw){a.strokeStyle=stroke;a.lineWidth=sw;a.stroke()}
}
function douPoly3(v,fill,stroke,sw){
 let ps=[];for(let i=0;i<v.length;i+=3)ps.push(douProject(v[i],v[i+1],v[i+2]))
 douPoly(ps,fill,stroke,sw);return ps
}
function douSeg3(x1,y1,z1,x2,y2,z2,color,w,noNear){
 let p=douProject(x1,y1,z1),q=douProject(x2,y2,z2),lim=noNear?18:7
 if(p.d<lim||q.d<lim)return null
 a.strokeStyle=color;a.lineWidth=w;a.beginPath();a.moveTo(p.x,p.y);a.lineTo(q.x,q.y);a.stroke()
 return [p,q]
}
function douGrad(ps,c0,c1,c2){
 let lo=1e9,hi=-1e9
 for(let p of ps){lo=Math.min(lo,p.y);hi=Math.max(hi,p.y)}
 let g=a.createLinearGradient(0,lo,0,Math.max(hi,lo+1))
 g.addColorStop(0,c0);g.addColorStop(.48,c1);g.addColorStop(1,c2);return g
}
function douRing(cx,cy,rx,ry,fill,stroke,sw,rot=0){
 let ps=[],c=cos(rot),s=sin(rot)
 for(let i=0;i<28;i++){
  let t=tau*i/28,lx=cos(t)*rx,ly=sin(t)*ry
  ps.push(douProject(cx+lx*c-ly*s,cy+lx*s+ly*c,1.5))
 }
 for(let p of ps)if(p.d<12)return
 douPoly(ps,fill,stroke,sw)
}
function douColumn(x,y,w,h){
 let p=douProject(x,y,0),q=douProject(x,y,h)
 if(p.d<20||q.d<20)return
 let wd=Math.max(4,w*p.s)
 a.strokeStyle='rgba(78,89,99,.24)';a.lineWidth=wd+5;a.beginPath();a.moveTo(p.x+3,p.y);a.lineTo(q.x+3,q.y);a.stroke()
 a.strokeStyle='#f7f6f1';a.lineWidth=wd;a.beginPath();a.moveTo(p.x,p.y);a.lineTo(q.x,q.y);a.stroke()
 a.strokeStyle='rgba(255,255,255,.9)';a.lineWidth=Math.max(1,wd*.18);a.beginPath();a.moveTo(p.x-wd*.28,p.y);a.lineTo(q.x-wd*.28,q.y);a.stroke()
 a.strokeStyle='rgba(60,72,83,.22)';a.lineWidth=Math.max(1,wd*.12);a.beginPath();a.moveTo(p.x+wd*.38,p.y);a.lineTo(q.x+wd*.38,q.y);a.stroke()
}
function douCirclePlaneXZ(cx,y,cz,r,fill,stroke,sw){
 let ps=[];for(let i=0;i<32;i++){let t=tau*i/32;ps.push(douProject(cx+cos(t)*r,y,cz+sin(t)*r))}
 douPoly(ps,fill,stroke,sw)
}
function douGlassWall(){
 douPoly3([-690,28,0,-690,545,0,-690,545,510,-690,28,510],'rgba(177,221,244,.25)','rgba(62,83,97,.35)',2)
 for(let y=60;y<545;y+=118)douSeg3(-690,y,3,-690,y,510,'rgba(52,73,86,.45)',2.3,true)
 douSeg3(-690,28,172,-690,545,172,'rgba(255,255,255,.7)',2.2,true)
 douSeg3(-690,28,350,-690,545,350,'rgba(255,255,255,.7)',2.2,true)
 let top=douProject(0,548,530),bot=douProject(0,548,0)
 let sky=a.createLinearGradient(0,top.y,0,bot.y)
 sky.addColorStop(0,'#83c7ee');sky.addColorStop(.48,'#c6ecfa');sky.addColorStop(.78,'#fff3d9');sky.addColorStop(1,'#e9ece8')
 douPoly3([-690,548,0,1540,548,0,1540,548,530,-690,548,530],sky,'rgba(43,62,77,.42)',3)
 let city=[[-650,120,188,'#b9d6e4'],[-505,112,262,'#aacbdc'],[-375,128,212,'#bfdbe7'],[-228,152,306,'#9fc5d8'],[-55,124,242,'#b2d3e1'],[96,142,336,'#a4c9db'],[258,122,228,'#bdd9e5'],[412,136,288,'#a7cada'] ,[570,142,196,'#b6d4e1'],[730,132,248,'#afd0df'],[895,150,316,'#a3c8da'],[1070,126,218,'#bdd9e5'],[1245,144,286,'#a8cbdc'],[1420,148,214,'#b8d5e2']]
 for(let k=0;k<city.length;k++){
  let b=city[k],x=b[0],wd=b[1],h=b[2],y=556
  douPoly3([x-wd/2,y,0,x+wd/2,y,0,x+wd/2,y,h,x-wd/2,y,h],b[3],'rgba(70,101,122,.18)',1)
  for(let r=0;r<5;r++)for(let c=0;c<3;c++){
   let wx=x-wd*.28+c*wd*.27,wz=30+r*Math.min(42,h*.15)
   if(wz+13<h)douPoly3([wx-5,y-1,wz,wx+5,y-1,wz,wx+5,y-1,wz+13,wx-5,y-1,wz+13],(r+c+k)%4===0?'rgba(255,244,190,.85)':'rgba(238,250,255,.58)')
  }
 }
 douPoly3([-560,546,210,-420,546,425,-390,546,515,-520,546,515],'rgba(255,255,255,.2)')
 douPoly3([110,546,150,235,546,405,274,546,485,141,546,485],'rgba(255,255,255,.15)');
 douPoly3([760,546,170,960,546,410,1002,546,494,792,546,494],'rgba(255,255,255,.16)')
 douPoly3([-610,546,0,610,546,0,610,546,92,-610,546,92],'rgba(255,255,255,.14)')
 let vx=[-690,-520,-350,-180,-10,160,330,500,690,860,1030,1200,1370,1540]
 for(let x of vx){
  let p=douProject(x,545,5);douSeg3(x,545,5,x,545,518,'rgba(30,42,52,.78)',Math.max(3,7*p.s),true)
  douSeg3(x-4,545,8,x-4,545,514,'rgba(255,255,255,.65)',Math.max(1,1.8*p.s),true)
 }
 for(let z of [132,300,456]){
  let p=douProject(0,545,z);douSeg3(-690,545,z,1540,545,z,'rgba(35,48,58,.72)',Math.max(2.5,5.5*p.s),true)
  douSeg3(-690,545,z-4,1540,545,z-4,'rgba(255,255,255,.62)',Math.max(1,1.5*p.s),true)
 }
 douPoly3([-705,540,515,1555,540,515,1555,582,568,-705,582,568],'#f8f6ee','rgba(83,94,102,.3)',2)
 for(let x of [-690,-360,-30,300,630,960,1290]){
  let p=douProject(x,525,503);if(p.d>30){a.fillStyle='rgba(255,246,207,.95)';a.beginPath();a.ellipse(p.x,p.y,Math.max(5,18*p.s),Math.max(2,5*p.s),0,0,tau);a.fill()}
 }
 for(let x of [-690,-344,0,344,688,1032,1376])douColumn(x,522,17,520)
 douCirclePlaneXZ(0,540,372,67,'rgba(244,246,244,.25)','rgba(48,62,73,.55)',4)
 douCirclePlaneXZ(0,539,372,52,'rgba(255,255,255,.18)','rgba(255,255,255,.72)',2)
 douPoly3([-36,538,376,-17,538,398,20,538,398,39,538,376,24,538,371,16,538,384,-15,538,384,-22,538,371],'rgba(34,49,61,.42)')
}
function douFloor(){
 let bp=douProject(0,520,0),hor=min(H*.94,max(-H*.1,bp.d>10?bp.y:H*.62))
 let g=a.createLinearGradient(0,hor,0,H)
 g.addColorStop(0,'#e4e7e5');g.addColorStop(.32,'#d7dcda');g.addColorStop(.72,'#c7cece');g.addColorStop(1,'#eef0ec')
 a.fillStyle=g;a.fillRect(0,Math.max(0,hor),W,H-Math.max(0,hor)+2)
 for(let x=-720;x<=720;x+=120)douSeg3(x,-170,1,x,645,1,'rgba(72,88,99,.16)',1.4,true)
 for(let y=-120;y<=650;y+=105)douSeg3(-760,y,1,760,y,1,'rgba(72,88,99,.14)',1.4,true)
 for(let x=-630;x<=630;x+=210){
  let p=douProject(x,260,1)
  if(p.d>25){a.strokeStyle='rgba(255,255,255,.22)';a.lineWidth=Math.max(1,2.2*p.s);a.beginPath();a.moveTo(p.x,p.y);a.lineTo(p.x-8*p.s,p.y+95*p.s);a.stroke()}
 }
 for(let q of [[-560,430,-220,90,.22],[-310,650,25,240,.17],[60,655,330,315,.2],[372,610,650,210,.14]])
  douPoly3([q[0],q[1],2,q[2],q[1],2,q[2],q[3],2,q[0],q[3],2],'rgba(255,248,218,'+q[4]+')')
 for(let k=0;k<6;k++){
  let x=-480+k*175
  douPoly3([x,75,2,x+26,75,2,x+160,360,2,x+116,360,2],'rgba(255,255,255,.085)')
 }
 douRing(0,240,360,250,null,'rgba(37,53,66,.13)',2.5)
 douRing(0,240,328,224,null,'rgba(255,255,255,.48)',2)
 douRing(130,185,188,112,null,'rgba(45,61,74,.12)',2)
}
function douCarGrad(ps,hi,mid,lo){
 let top=1e9,bot=-1e9;for(let p of ps){top=Math.min(top,p.y);bot=Math.max(bot,p.y)}
 let g=a.createLinearGradient(0,top,0,Math.max(bot,top+1))
 g.addColorStop(0,hi);g.addColorStop(.42,mid);g.addColorStop(1,lo);return g
}
function douWheel(P,l,t,z,r,rim){
 let ps=[];for(let i=0;i<24;i++){let q=tau*i/24;ps.push(P(l+cos(q)*r,t,z+sin(q)*r))}
 douPoly(ps,'#11161d','#05080c',Math.max(1,2*ps[0].s))
 let qs=[];for(let i=0;i<20;i++){let q=tau*i/20;qs.push(P(l+cos(q)*r*.58,t+1,z+sin(q)*r*.58))}
 douPoly(qs,rim,'#8da0ad',Math.max(.8,1.2*qs[0].s))
 let hub=P(l,t+2,z)
 for(let i=0;i<6;i++){
  let q=tau*i/6+PI/6,p=P(l+cos(q)*r*.45,t+2,z+sin(q)*r*.45)
  a.strokeStyle='rgba(32,42,51,.78)';a.lineWidth=Math.max(1,1.7*hub.s);a.beginPath();a.moveTo(hub.x,hub.y);a.lineTo(p.x,p.y);a.stroke()
 }
 a.fillStyle='#202c37';a.beginPath();a.arc(hub.x,hub.y,Math.max(2,r*.17*hub.s),0,tau);a.fill()
}
function douCar(car){
 if(douProject(car.x,car.y,0).d<185)return
 let x=car.x,y=car.y,ang=car.ang||0,k=(car.L||250)/250,hw=(car.W||110)*.5,hl=(car.L||250)*.5
 let ca=cos(ang),sa=sin(ang),vx=-sa,vy=ca
 let sign=((douCam.cx-x)*vx+(douCam.cy-y)*vy)>=0?1:-1,ts=sign*(hw+1)
 function P(l,t,z,scaleK=1){return douProject(x+l*ca-t*sa,y+l*sa+t*ca,z*scaleK*.77)}
 douRing(x,y,hl*1.18,hw*1.38,car.shadow||'rgba(22,31,40,.2)','rgba(17,25,33,.18)',2)
 let prof=[[-125,28],[-127,48],[-116,63],[-78,74],[-57,79],[-37,108],[-10,126],[31,129],[54,120],[69,100],[83,80],[119,72],[128,55],[128,35],[117,22],[-104,22]],rp=[]
 for(let q of prof)rp.push(P(q[0]*k,ts,q[1]*k,-.55))
 douPoly(rp,car.reflect||'rgba(58,72,84,.11)')
 let roof=[[-8*k,-hw*.9,126.5*k],[29*k,-hw*.9,129*k],[31*k,hw*.9,128*k],[-7*k,hw*.9,126.5*k]].map(q=>P(q[0],q[1],q[2]))
 let wind=[[29*k,-hw*.9,129*k],[31*k,hw*.9,128*k],[72*k,hw*.78,82*k],[68*k,-hw*.78,82*k]].map(q=>P(q[0],q[1],q[2]))
 let windGrad=douGrad(wind,'#a9d6e8','#315775','#101d2c')
 let streak=[[33*k,-hw*.5,125*k],[42*k,-hw*.2,124*k],[76*k,hw*.02,84*k],[70*k,-hw*.08,84*k]].map(q=>P(q[0],q[1],q[2]))
 let hood=[[72*k,-hw*.82,82*k],[122*k,-hw*.62,70*k],[124*k,hw*.62,70*k],[72*k,hw*.82,82*k]].map(q=>P(q[0],q[1],q[2]))
 let hoodLight=[[85*k,-hw*.35,80*k],[116*k,-hw*.14,73*k],[118*k,hw*.16,73*k],[85*k,hw*.34,80*k]].map(q=>P(q[0],q[1],q[2]))
 let body=[];for(let q of prof)body.push(P(q[0]*k,ts,q[1]*k))
 douPoly(body,douCarGrad(body,car.hi,car.mid,car.lo),'rgba(21,29,37,.82)',Math.max(1.2,2.1*body[0].s))
 douPoly(roof,car.hi,'rgba(32,43,52,.72)',Math.max(1.2,1.8*roof[0].s))
 douPoly(wind,windGrad,'rgba(16,29,40,.76)',Math.max(1.2,1.8*wind[0].s))
 douPoly(streak,'rgba(255,255,255,.34)')
 douPoly(hood,douGrad(hood,car.hi,car.mid,car.lo),'rgba(35,46,56,.62)',Math.max(1.2,1.5*hood[0].s))
 douPoly(hoodLight,'rgba(255,255,255,.28)')
 let skirt=[[-116*k,ts+sign,26*k],[-99*k,ts+sign,18*k],[99*k,ts+sign,18*k],[120*k,ts+sign,27*k],[118*k,ts+sign,34*k],[-119*k,ts+sign,35*k]].map(q=>P(q[0],q[1],q[2]))
 douPoly(skirt,car.lo,'rgba(15,21,28,.74)',Math.max(1,1.3*skirt[0].s))
 for(let l of [-77*k,75*k]){
  let arch=[];for(let i=0;i<20;i++){let q=PI+PI*i/19;arch.push(P(l+cos(q)*35*k,ts+sign,29*k+sin(q)*35*k))}
  arch.push(P(l+35*k,ts+sign,20*k));arch.push(P(l-35*k,ts+sign,20*k));douPoly(arch,'#11171e','rgba(5,8,12,.8)',1)
  douWheel(P,l,ts+sign*2,29*k,29*k,car.rim)
 }
 let win=[];for(let q of [[-55,81],[-29,116],[-5,124],[32,123],[56,86],[18,81]])win.push(P(q[0]*k,ts-sign*2.2,q[1]*k))
 douPoly(win,douGrad(win,'#a8d2e4','#25425d','#0d1723'),'rgba(12,21,30,.9)',Math.max(1.2,2*win[0].s))
 douPoly([P(-35*k,ts-sign*3,108*k),P(-18*k,ts-sign*3,122*k),P(16*k,ts-sign*3,119*k),P(2*k,ts-sign*3,92*k)],'rgba(206,237,248,.3)')
 let bp1=P(3*k,ts-sign*3,83*k),bp2=P(8*k,ts-sign*3,122*k)
 a.strokeStyle='rgba(9,16,23,.8)';a.lineWidth=Math.max(1.2,2.5*bp1.s);a.beginPath();a.moveTo(bp1.x,bp1.y);a.lineTo(bp2.x,bp2.y);a.stroke()
 for(let l of [-40,36]){
  let a1=P(l*k,ts-sign*3,29*k),a2=P((l+5)*k,ts-sign*3,82*k)
  a.strokeStyle='rgba(16,25,34,.5)';a.lineWidth=Math.max(.8,1.25*a1.s);a.beginPath();a.moveTo(a1.x,a1.y);a.lineTo(a2.x,a2.y);a.stroke()
 }
 douPoly([P(45*k,ts-sign*3,47*k),P(73*k,ts-sign*3,50*k),P(75*k,ts-sign*3,61*k),P(48*k,ts-sign*3,57*k)],'rgba(10,17,24,.7)')
 let h1=P(13*k,ts-sign*3,75*k),h2=P(24*k,ts-sign*3,76*k)
 a.strokeStyle=car.hi;a.lineWidth=Math.max(1,2.2*h1.s);a.beginPath();a.moveTo(h1.x,h1.y);a.lineTo(h2.x,h2.y);a.stroke()
 let shine=[];for(let q of [[-108,66],[-68,76],[-24,79],[28,79],[78,72],[112,68]])shine.push(P(q[0]*k,ts-sign*4,q[1]*k))
 a.strokeStyle='rgba(255,255,255,.72)';a.lineWidth=Math.max(1,2.3*shine[0].s);a.beginPath();a.moveTo(shine[0].x,shine[0].y);for(let i=1;i<shine.length;i++)a.lineTo(shine[i].x,shine[i].y);a.stroke()
 let mirror=P(49*k,sign*(hw+8),88*k)
 a.fillStyle=car.mid;a.beginPath();a.ellipse(mirror.x,mirror.y,Math.max(3,9*mirror.s),Math.max(2,5*mirror.s),ang,0,tau);a.fill()
 a.strokeStyle='rgba(17,24,31,.8)';a.lineWidth=Math.max(1,1.3*mirror.s);a.stroke()
 let lamp=P(hl-12,ts,59*k)
 let glow=a.createRadialGradient(lamp.x,lamp.y,1,lamp.x,lamp.y,Math.max(10,34*lamp.s))
 glow.addColorStop(0,'rgba(255,251,210,.75)');glow.addColorStop(.3,'rgba(255,239,172,.28)');glow.addColorStop(1,'rgba(255,239,172,0)')
 a.fillStyle=glow;a.fillRect(lamp.x-38*lamp.s,lamp.y-30*lamp.s,76*lamp.s,60*lamp.s)
 douPoly([P(hl-16,ts,57*k),P(hl-3,ts,55*k),P(hl-3,ts,67*k),P(hl-16,ts,68*k)],'#fff6c9','rgba(110,99,61,.8)',1)
 douPoly([P(-hl+16,ts,58*k),P(-hl+4,ts,56*k),P(-hl+4,ts,67*k),P(-hl+16,ts,68*k)],'#ff514a','rgba(111,20,22,.8)',1)
 let cap1=P(-25*k,ts-sign*2,129*k),cap2=P(32*k,ts-sign*2,128*k)
 a.strokeStyle='rgba(255,255,255,.6)';a.lineWidth=Math.max(1,1.8*cap1.s);a.beginPath();a.moveTo(cap1.x,cap1.y);a.lineTo(cap2.x,cap2.y);a.stroke()
}
function douCast(kind,x,y,waist,o={}){
 let p=douProject(x,y,waist),alpha=o.alpha==null?1:o.alpha
 if(alpha<=.01||p.d<24||p.x<-160*p.s||p.x>W+160*p.s||p.y<-220||p.y>H+200*p.s)return
 let sc=p.s*.78*(o.scale||1),foot=douProject(x,y,0)
 let rx=Math.max(18,42*p.s),ry=Math.max(5,12*p.s)
 a.fillStyle='rgba(25,34,43,.18)';a.beginPath();a.ellipse(foot.x,foot.y+2,rx*1.38,ry*1.15,0,0,tau);a.fill()
 a.fillStyle='rgba(18,28,38,.11)';a.beginPath();a.ellipse(foot.x,foot.y+14,rx*.85,ry*1.8,0,0,tau);a.fill()
 a.save();a.globalAlpha=alpha
 if(o.rot){a.translate(p.x,p.y);a.rotate(o.rot);a.translate(-p.x,-p.y)}
 dealerPerson(kind,p.x,p.y+(o.dy||0),sc,o.turn||0)
 a.restore()
}
function douDust(b){
 let n=soft?8:20,motion=soft?.35:1
 for(let k=0;k<n;k++){
  let x=(k*127.3+sin(b*.31+k)*22)%W
  let y=55+((k*89.7+b*(6+k%5)*motion)%(H*.68))
  let r=1+(k%3)*.55
  a.fillStyle='rgba(255,250,224,'+(.12+(k%4)*.045)+')';a.beginPath();a.arc(x,y,r,0,tau);a.fill()
 }
}

function douScene(b){
 b=min(16,max(0,b))
 const ramp=(start,len)=>douSmooth((b-start)/len)
 const focus=ramp(1.6,2),orbit=ramp(4.2,10.8),pull=ramp(4,11),enter=ramp(1.3,2.1)
 const yaw=-.68+1.15*orbit
 const fi=-sin(yaw),fj=cos(yaw),ri=fj,rj=-fi
 const chinP=[308,175,175],sideP=[-426,100,175],manP=[-35,315,175]
 const grayP=[147,202,0],whiteP=[219,375,0],redP=[-574,136,0]
 const walk=ramp(3.4,7.8),leadX=douMix(285,-124,walk),leadY=douMix(42,85,walk)
 const chinTurn=ramp(5,6)
 const focal=min(W*1.44,H*1.26)
 const first=focal/min(W/175,H/193),close=focal/min(W/113,H/103)
 const last=focal/min(W/1010,H/485)
 const dist=douMix(first*(1+.4*ramp(0,2)),close,focus)*pow(last/close,pull)
 const tx=douMix(chinP[0],leadX,focus)*(1-pull)-25*pull
 const ty=douMix(chinP[1],leadY,focus)*(1-pull)+174*pull
 const tz=douMix(278+12*focus,161,pull)
 const anchorX=W*douMix(.36,.5,focus),anchorY=H*douMix(.42+.06*focus,.50,pull)
 const camx=tx+sin(yaw)*dist,camy=ty-cos(yaw)*dist,camz=tz
 douCam={tx,ty,tz,ax:anchorX,ay:anchorY,f:focal,dist,fx:fi,fy:fj,rx:ri,ry:rj,cx:camx,cy:camy,cz:camz}
 let bg=a.createLinearGradient(0,0,0,H)
 bg.addColorStop(0,'#d8edf7');bg.addColorStop(.5,'#f8f5ec');bg.addColorStop(1,'#e8ebe7')
 a.fillStyle=bg;a.fillRect(0,0,W,H)
 douGlassWall();douFloor()
 let sun=douProject(-190,545,390)
 if(sun.d>20){
  let sr=Math.min(W,H)*(.3+.08*(1-focus)),sg=a.createRadialGradient(sun.x,sun.y,0,sun.x,sun.y,sr)
  sg.addColorStop(0,'rgba(255,249,211,.42)');sg.addColorStop(.28,'rgba(255,247,219,.17)');sg.addColorStop(1,'rgba(255,248,225,0)')
  a.fillStyle=sg;a.fillRect(sun.x-sr,sun.y-sr,sr*2,sr*2)
 }
 douCar({x:whiteP[0],y:whiteP[1],ang:.07,L:263,W:108,hi:'#ffffff',mid:'#eef2f3',lo:'#9ca8b1',rim:'#d7e2e9',reflect:'rgba(233,239,241,.2)'})
 douCast('man',manP[0],manP[1],manP[2],{alpha:1})
 a.save()
 if(!soft&&focus>.02&&pull<.68&&'filter' in a)a.filter='blur('+min(5,5*focus*(1-cl(pull/.68)))+'px)'
 douCast('chin',...chinP,{turn:chinTurn})
 a.restore()
 douCar({x:grayP[0],y:grayP[1],ang:-.035,L:312,W:112,hi:'#c1ccd4',mid:'#65717d',lo:'#26313d',rim:'#e1ebf1',reflect:'rgba(79,93,105,.16)'})
 douCar({x:redP[0],y:redP[1],ang:.20,L:315,W:115,hi:'#ff6d67',mid:'#dc2934',lo:'#7d1721',rim:'#f1e9df',reflect:'rgba(191,33,43,.17)'})
 douCast('side',sideP[0],sideP[1],sideP[2],{rot:-.105,dy:1})
 if(enter>0){
  const pos=douProject(leadX,leadY,175)
  const slide=(1-enter)*(H+180*pos.s)
  douCast('lead',leadX,leadY,175,{dy:slide})
 }
 let vig=a.createRadialGradient(W*.5,H*.46,min(W,H)*.26,W*.5,H*.5,max(W,H)*.72)
 vig.addColorStop(0,'rgba(20,29,39,0)');vig.addColorStop(.7,'rgba(20,29,39,.025)');vig.addColorStop(1,'rgba(17,25,34,.16)')
 a.fillStyle=vig;a.fillRect(0,0,W,H)
 let haze=(1-focus)*.12
 if(haze>.002){a.fillStyle='rgba(255,248,231,'+haze+')';a.fillRect(0,0,W,H)}
 douDust(b)
 if(focus>.08&&focus<.96&&!soft){
  let k=sin(PI*focus)*.25,fg=a.createLinearGradient(0,0,W,H)
  fg.addColorStop(0,'rgba(255,247,220,0)');fg.addColorStop(.48,'rgba(255,250,232,'+(k*.16)+')');fg.addColorStop(1,'rgba(255,255,255,0)')
  a.fillStyle=fg;a.fillRect(0,0,W,H)
 }
}


// November cast, coordinates relative to shoes.
for(const back of [false,true]){
 asset('guCoat'+back,`<g stroke-width="3">
 <path fill="#111723" d="M-24 2L-36 187L-57 197Q-51 205 -18 200L0 42L14 191L8 202H46L32 187L29 0Z"/>
 <path fill="#101d26" d="M-17 -104L-54 -77Q-37 10 -86 109Q-31 131 20 96L61 118L46 -80L15 -100Z"/>
 <path fill="#233443" stroke="none" d="M-51 -68L-31 -78L-47 71L-75 108Q-39 28 -51 -68"/>
 <path fill="#c87656" d="M-13 -137L-10 -98L13 -96L9 -143Z"/>
 ${back?'<path fill="#faf2dd" d="M-19 -97L-13 -110H12L19 -96Z"/>':'<path fill="#fff6ec" d="M-19 -101L0 -91L16 -103L29 38L-1 29L-5 12L-10 32L-35 25Z"/><path fill="#0a101c" d="M-6 -91H6L2 -79L5 5L-4 16L-11 1L-3 -78Z"/><path fill="#273442" d="M-21 -99L-39 -72L-29 -68L-42 -62L-35 17ZM19 -99L38 -67L31 -61L43 -55L30 29Z"/>'}
 </g>`)
 asset('guHead'+back,`<g stroke-width="4"><path fill="#0b1019" d="M-63 5L-92 0L-50 -37L-83 -28Q-75 -56 -30 -66L-9 -100L11 -76L69 -75L50 -61L94 -44L61 -40L92 -16L47 0L21 57L-9 45L-23 71L-34 29Z"/>
 <path fill="#db8967" d="M-44 10Q-75 -11 -59 20L-39 29M43 9Q76 -17 60 16L41 30"/>
 ${back?'':'<path fill="#ec9974" d="M-47 -21L-28 32L-2 57L28 46L47 -27L9 -52L-3 -29L-19 -49Z"/><path fill="#10121b" d="M-67 9L-15 -61L-14 -28L18 10L5 -30L54 -7L49 -50L-21 -69Z"/><path fill="#653b40" fill-opacity=".38" d="M-51 -10H-5Q-5 26 -30 19Q-45 17 -51 -10M-5 -8L4 -10L47 -15Q45 18 20 16Q4 14 4 -10"/><path fill="none" d="M-40 0Q-30 8 -18 1M12 -2Q20 5 32 -3M-3 6L-8 18L0 20M-8 32L9 30"/>'}</g>`)
}
function guHero(x,y,s,back,tx,ty,drink=0,reach=0){
 at(x,y,s,0,()=>{
 pic('guCoat'+back,0,-204,1)
 pic('guHead'+back,-7,-348,.49,-.15)
 const d=tx<x?-1:1
 function arm(side,u,v){
 line('#101823',33,side*40,-274,side*67,-214,u,v)
 line('#253543',6,side*52,-271,side*78,-218,u,v)
 oval(u,v,14,10,'#e99870',2)
 }
 let u=-d*(83+reach*70),v=-233-drink*88
 if(drink)u=-d*(83-drink*76)
 arm(-d,u,v)
 if(reach===0){poly('#faf0df',2,u-17,v-21,u+17,v-21,u+12,v+13,u-11,v+13);line('#94604b',7,u-12,v-4,u+12,v-4);line('#fff6e2',6,u-18,v-21,u+18,v-21)}
 if(tx==null)return
 let X=(tx-x)/s,Y=(ty-y)/s
 let hx=d*min(132,76+abs(X)*.14),hy=-202+max(-50,min(35,(Y+202)*.22))
 arm(d,hx,hy)
 let L=Math.hypot(X-hx,Y-hy)
 at(hx,hy,L/205,Math.atan2(Y-hy,X-hx),()=>{
 line('#ad673c',7,-12,10,-15,0,30,0)
 poly('#0a1721',2,20,0,40,-18,54,-9,185,-2,185,2,53,10,40,18)
 line('#44545b',2,44,-5,150,-1);line('#c5c1ba',4,185,0,205,0)
 })
 })
}
for(const red of [true,false]){
 asset('guLady'+red,`<g stroke-width="3">
 <path fill="#27303a" d="M-29 14L-20 149L-31 164H-8L0 54L17 157L35 165L28 16Z"/>
 <path fill="#10141e" d="M-47 -90Q-57 -174 3 -171Q56 -166 50 -92Z"/>
 <path fill="#f3a380" d="M-35 -138Q-35 -92 -9 -97L-12 -74H19L13 -107Q38 -121 28 -144L-3 -160Z"/>
 <path fill="#111723" d="M-42 -133L-19 -154Q-4 -129 34 -126L46 -135Q12 -198 -42 -151Z"/>
 <path fill="none" d="M-31 -124L-18 -120M-7 -121L6 -126M-22 -108Q-14 -103 -8 -110"/>
 ${red?'<path d="M-30 -122L-17 -120M-8 -121L5 -124" stroke="#fff3de" stroke-width="5"/><circle cx="-27" cy="-122" r="2"/><circle cx="-5" cy="-122" r="2"/>':''}
 <path fill="${red?'#bd1938':'#e1ba91'}" d="M-13 -86Q2 -70 14 -87L35 -78Q49 -36 26 -25L59 101Q1 115 -57 100L-28 -19L-39 -73Z"/>
 <path stroke="none" fill="${red?'#8d1530':'#bd957f'}" d="M26 -26L51 99L14 106L-6 22Z"/>
 ${red?'<path stroke="#eb9775" fill="none" stroke-width="14" d="M29 -67L41 -13L7 15M-31 -64L-49 -23L-74 -39"/>':'<path fill="#bc3021" d="M-37 -101L0 -80L34 -100L27 -71L-13 -57L-7 17H-29L-26 -65Z"/><path fill="#1a202c" d="M-21 -60H8L6 -20H-23Z"/><path stroke="#e9a07b" stroke-width="12" fill="none" d="M-37 -34L-19 -40M30 -36L5 -39"/>'}</g>`)
}
function guLady(x,y,s,red){pic('guLady'+red,x,y-165*s,s)}



// 巴黎冬暮街景两拍：guStreet / guTaxi。所有坐标以 960×540 舞台为准。

function guStreet(b){
  const TAU = Math.PI * 2, k = cl(b / 8), drift = Math.sin(k * Math.PI * 2);
  const close = ease(cl((b - 3) / 1.45));
  function roundRect(x, y, w, h, r, fill, stroke, sw) {
    r = Math.min(r, Math.abs(w) * .5, Math.abs(h) * .5);
    a.beginPath(); a.moveTo(x + r, y); a.lineTo(x + w - r, y); a.quadraticCurveTo(x + w, y, x + w, y + r);
    a.lineTo(x + w, y + h - r); a.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    a.lineTo(x + r, y + h); a.quadraticCurveTo(x, y + h, x, y + h - r); a.lineTo(x, y + r);
    a.quadraticCurveTo(x, y, x + r, y); a.closePath();
    if (fill) { a.fillStyle = fill; a.fill(); } if (stroke && sw) { a.strokeStyle = stroke; a.lineWidth = sw; a.stroke(); }
  }
  function glow(x, y, r, color) {
    a.save(); a.globalCompositeOperation = 'screen';
    const g = a.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color); g.addColorStop(.38, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    a.fillStyle = g; a.beginPath(); a.arc(x, y, r, 0, TAU); a.fill(); a.restore();
  }
  function softEllipse(x, y, rx, ry, color) {
    a.save(); a.translate(x, y); a.scale(1, ry / rx);
    const g = a.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    a.fillStyle = g; a.beginPath(); a.arc(0, 0, rx, 0, TAU); a.fill(); a.restore();
  }
  function windowPane(x, y, w, h, lit, arch) {
    roundRect(x - 2, y - 2, w + 4, h + 4, arch ? w * .45 : 2, '#182534', '#111a26', 2);
    if (lit) {
      const g = a.createLinearGradient(x, y, x, y + h);
      g.addColorStop(0, '#ffe5a6'); g.addColorStop(.55, '#f5bd63'); g.addColorStop(1, '#cc743d');
      roundRect(x, y, w, h, arch ? w * .4 : 1, g, '#233348', 1.5);
      a.fillStyle = 'rgba(92,54,43,.28)'; a.fillRect(x + w * .48, y + 3, 1.5, h - 6); a.fillRect(x + 3, y + h * .52, w - 6, 1.5);
      a.fillStyle = 'rgba(255,241,203,.28)'; a.fillRect(x + 3, y + 4, w * .26, h - 8);
    } else {
      const g = a.createLinearGradient(x, y, x, y + h); g.addColorStop(0, '#465b73'); g.addColorStop(1, '#263b50');
      roundRect(x, y, w, h, arch ? w * .4 : 1.5, g, '#233348', 1.5);
      a.fillStyle = 'rgba(143,180,203,.16)'; a.beginPath(); a.moveTo(x + 2, y + h * .5); a.lineTo(x + w - 2, y + 2); a.lineTo(x + w - 2, y + h * .34); a.lineTo(x + 2, y + h * .82); a.fill();
      a.fillStyle = '#182838'; a.fillRect(x + w * .48, y + 3, 1.4, h - 6); a.fillRect(x + 3, y + h * .52, w - 6, 1.4);
    }
    a.fillStyle = '#111a27'; a.fillRect(x - 3, y + h + 1, w + 6, 3);
  }
  function balcony(x, y, w, col) {
    poly(col, 2.2, x, y, x + w, y, x + w + 6, y + 7, x - 6, y + 7);
    line('#172434', 2, x - 4, y - 15, x + w + 4, y - 15);
    for (let i = 0; i <= 12; i++) { const xx = x + w * i / 12; line('#172434', 1.5, xx, y - 14, xx, y); }
    line('#7d8c99', 1, x, y - 13, x + w, y - 13);
    poly('#101b29', 2, x - 4, y + 7, x + w + 4, y + 7, x + w - 2, y + 24, x + 2, y + 24);
  }
  function lamppost(x, y, s, flip) {
    at(x, y, s, 0, () => {
      oval(0, 2, 20, 5, 'rgba(8,13,22,.35)');
      poly('#152231', 2.4, -10, 0, -6, -8, -3, -160, -8, -169, -4, -177, -10, -185, 0, -195, 10, -185, 4, -177, 8, -169, 3, -160, 6, -8, 10, 0);
      line('#6a7984', 2, -2, -18, -1, -157); poly('#172634', 2, -17, -185, 17, -185, 23, -197, -23, -197);
      oval(0, -183, 12, 18, '#ffd98b', 1.5); line('#fff1c2', 2, -7, -179, -5, -169);
      line('#172634', 3, -22, -195, 0, -209, 22, -195);
      poly('#172634', 2, 0, -209, 0, -220, flip ? 17 : -17, -219, flip ? 18 : -11, -215, 0, -214); oval(0, -220, 4, 4, '#263746', 1.5);
    });
  }
  function distantWalker(x, y, s, phase, flip, cold) {
    at(x, y + Math.sin(phase) * .8, s, Math.sin(phase) * .035 * flip, () => {
      oval(0, 0, 14, 4, 'rgba(14,21,32,.22)'); line('#1b2b3d', 5, 0, -30, -7 - Math.sin(phase) * 5, 0); line('#1b2b3d', 5, 1, -30, 8 + Math.sin(phase) * 5, 0);
      poly(cold ? '#b9a58d' : '#33495f', 1.6, -13, -56, 0, -61, 14, -56, 10, -25, 0, -20, -10, -26);
      oval(0, -68, 8, 10, '#d9916c', 1.3); poly('#172331', 0, -10, -70, -6, -82, 8, -78, 10, -67);
      line('#162432', 2, 3, -52, 12, -103);
      at(12, -103, 1, -.13, () => { a.beginPath(); a.moveTo(-19, 4); a.quadraticCurveTo(0, -12, 19, 4); a.closePath(); a.fillStyle = cold ? '#8f3d46' : '#203449'; a.fill(); a.strokeStyle = '#111b29'; a.lineWidth = 1.5; a.stroke(); });
    });
  }

  // 灰蓝天幕、低处雾光与云层。
  const sky = a.createLinearGradient(0, 0, 0, 350);
  sky.addColorStop(0, '#61738b'); sky.addColorStop(.42, '#8d9dad'); sky.addColorStop(.78, '#b9b6ad'); sky.addColorStop(1, '#d8bd98');
  a.fillStyle = sky; a.fillRect(0, 0, 960, 540);
  softEllipse(540 + drift * 8, 274, 300, 88, 'rgba(255,221,164,.34)'); softEllipse(140 - drift * 5, 112, 250, 62, 'rgba(224,232,238,.16)'); softEllipse(790 + drift * 5, 92, 220, 48, 'rgba(240,224,202,.15)');
  for (let i = 0; i < 4; i++) softEllipse(155 + i * 212 + drift * (3 + i), 88 + (i % 2) * 28, 130, 28, i % 2 ? 'rgba(242,235,226,.12)' : 'rgba(35,50,70,.12)');

  // 远景蒙马特式屋顶与烟囱。
  a.save(); a.translate(drift * 2.5, 0);
  for (let i = 0; i < 16; i++) {
    const x = -35 + i * 67, bh = 55 + ((i * 17) % 38), top = 300 - bh, col = i % 3 === 0 ? '#68798b' : i % 3 === 1 ? '#748191' : '#5f7185';
    poly(col, 0, x, top, x + 52, top, x + 57, 318, x - 2, 318); poly('#4d6075', 0, x - 4, top, x + 24, top - 19, x + 57, top);
    if (i % 4 === 0) { a.fillStyle = '#4d5e72'; a.fillRect(x + 15, top - 28, 8, 18); a.fillRect(x + 34, top - 23, 6, 15); }
    a.fillStyle = 'rgba(239,201,132,.44)'; a.fillRect(x + 14, top + 18, 4, 6); a.fillRect(x + 36, top + 28, 4, 5);
  }
  a.fillStyle = 'rgba(215,223,228,.26)'; a.fillRect(0, 284, 960, 37); a.restore();

  // 街道、湿润石面与两组透视铺装线。
  a.beginPath(); a.moveTo(0, 342); a.lineTo(332, 306); a.lineTo(644, 306); a.lineTo(960, 347); a.lineTo(960, 540); a.lineTo(0, 540); a.closePath();
  const road = a.createLinearGradient(0, 306, 0, 540);
  road.addColorStop(0, '#85929e'); road.addColorStop(.3, '#617185'); road.addColorStop(.68, '#3b4c61'); road.addColorStop(1, '#263649');
  a.fillStyle = road; a.fill();
  poly('#758594', 2.5, 0, 360, 352, 311, 393, 318, 42, 540, 0, 540); poly('#6d7d8d', 2.5, 960, 360, 622, 311, 586, 318, 920, 540, 960, 540);
  line('#afbac0', 2, 42, 538, 392, 318); line('#a6b2ba', 2, 919, 538, 586, 318);
  for (let i = 0; i < 11; i++) { const yy = 334 + i * i * 1.82; a.save(); a.globalAlpha = .16 + i * .016; line(i % 2 ? '#d5d7d1' : '#152639', 1.2 + i * .08, 392 - i * 27, yy, 588 + i * 27, yy + 3); a.restore(); }
  for (let i = 0; i < 12; i++) { const x = 120 + i * 69; line('rgba(22,36,52,.21)', 1.5 + (i % 3) * .8, 480 + (i - 5) * 34, 322, 480 + (i - 5) * 74, 538); }

  // 左侧立面与灯窗。
  poly('#52667b', 3, 0, 42, 292, 132, 292, 319, 0, 395); poly('#65798c', 2, 0, 42, 292, 132, 272, 149, 0, 82); poly('#34495e', 3, 0, 82, 272, 149, 292, 151, 292, 132, 0, 42); poly('#445a6e', 2, 0, 26, 244, 124, 244, 131, 0, 40);
  for (let i = 0; i < 3; i++) { a.fillStyle = '#31465b'; a.fillRect(30 + i * 68, 43 - i * 9, 16, 29); }
  windowPane(25, 117, 38, 65, true, true); windowPane(99, 142, 31, 58, false, true); windowPane(173, 160, 26, 51, true, true); windowPane(226, 175, 21, 44, false, true);
  windowPane(24, 211, 38, 66, false, true); windowPane(98, 214, 31, 57, true, true); windowPane(171, 218, 25, 50, false, true); balcony(12, 190, 242, '#40566b');
  roundRect(17, 287, 112, 73, 3, '#26384a', '#142334', 3); roundRect(28, 297, 63, 49, 2, '#e3a85f', '#122131', 2.5); a.fillStyle = 'rgba(255,238,184,.5)'; a.fillRect(33, 302, 24, 39);
  line('#152435', 2.2, 59, 298, 59, 346); line('#152435', 2.2, 29, 322, 91, 322); poly('#a75248', 3, 15, 284, 128, 284, 145, 299, 29, 299);
  for (let i = 0; i < 5; i++) line(i % 2 ? '#e8b07d' : '#f0d0a1', 7, 27 + i * 24, 287, 39 + i * 24, 297);
  line('#172638', 3, 119, 274, 119, 295); oval(122, 311, 30, 30, '#e4bc6b', 3); oval(122, 311, 23, 23, '#26384a', 2);
  at(122, 312, 1, -.35, () => { oval(0, 0, 15, 8, '#e7b35d', 2); oval(0, 0, 8, 3, '#26384a', 0); });

  // 右侧立面与灯窗。
  poly('#4f6379', 3, 960, 38, 675, 132, 675, 321, 960, 402); poly('#64798d', 2, 960, 38, 675, 132, 696, 151, 960, 79); poly('#3d5268', 3, 960, 79, 696, 151, 675, 153, 675, 132, 960, 38); poly('#465c72', 2, 960, 22, 713, 126, 713, 134, 960, 37);
  for (let i = 0; i < 3; i++) { a.fillStyle = '#30455b'; a.fillRect(735 + i * 67, 63 - i * 11, 16, 30); }
  windowPane(898, 117, 39, 68, false, true); windowPane(823, 143, 32, 59, true, true); windowPane(750, 164, 26, 52, false, true); windowPane(700, 180, 21, 45, true, true);
  windowPane(898, 216, 39, 70, true, true); windowPane(822, 218, 32, 60, false, true); windowPane(750, 221, 26, 52, true, true); balcony(704, 192, 246, '#3f566c');
  roundRect(853, 290, 101, 72, 3, '#26384b', '#142334', 3); roundRect(865, 300, 70, 48, 2, '#d8a45b', '#122131', 2.5); a.fillStyle = 'rgba(255,240,195,.4)'; a.fillRect(870, 305, 23, 37);
  line('#152435', 2.2, 901, 300, 901, 349); line('#152435', 2.2, 865, 324, 936, 324); poly('#2f5362', 3, 850, 286, 960, 286, 960, 302, 840, 300);
  for (let i = 0; i < 5; i++) line(i % 2 ? '#b8c3bb' : '#e1d4b5', 7, 848 + i * 24, 289, 852 + i * 24, 300);
  line('#172638', 3, 843, 274, 843, 294); oval(839, 310, 29, 29, '#e7c578', 3); oval(839, 310, 22, 22, '#22374c', 2);
  a.save(); a.translate(839, 309); a.fillStyle = '#e9c579'; a.beginPath(); a.arc(0, 0, 13, Math.PI, 0); a.closePath(); a.fill(); a.strokeStyle = '#e9c579'; a.lineWidth = 2.5; a.lineCap = 'round'; a.beginPath(); a.moveTo(0, 0); a.lineTo(0, 12); a.quadraticCurveTo(0, 18, -7, 14); a.stroke(); a.restore();

  // 中央远景、斜屋顶与街道纵深。
  poly('#6f8192', 2, 337, 312, 337, 204, 421, 154, 525, 154, 595, 199, 595, 311); poly('#40556a', 2, 327, 205, 418, 142, 531, 142, 603, 195, 595, 199, 525, 154, 421, 154, 337, 204); poly('#8a98a5', 0, 399, 151, 463, 106, 530, 150); poly('#4a5f75', 2, 453, 103, 474, 111, 477, 149, 449, 144);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 7; c++) { const xx = 352 + c * 34 + r * 5, yy = 216 + r * 39 - c * 3, lit = (r + c) % 3 === 0; a.fillStyle = lit ? '#e7b15f' : '#34495e'; a.fillRect(xx, yy, 15, 22); if (lit) { a.fillStyle = 'rgba(255,235,178,.44)'; a.fillRect(xx + 2, yy + 2, 5, 17); } }
  distantWalker(402, 320, .44, b * 2.1, 1, false); distantWalker(574, 323, .46, b * 1.8 + 1.2, -1, true); distantWalker(475, 314, .36, b * 1.5 + .4, 1, false);
  lamppost(252, 336, .58, false); lamppost(699, 338, .55, true); glow(252, 224, 108, 'rgba(255,196,102,.32)'); glow(699, 226, 104, 'rgba(255,196,102,.30)');
  // 梧桐疏枝
  a.save(); a.strokeStyle = '#273747'; a.lineCap = 'round'; a.lineJoin = 'round'; a.lineWidth = 6; a.beginPath(); a.moveTo(337, 346); a.quadraticCurveTo(335, 257, 309, 190); a.stroke(); a.lineWidth = 3.3;
  [[328,272,281,225],[321,244,350,186],[314,215,290,166],[316,224,337,160],[329,270,371,236]].forEach(v => { a.beginPath(); a.moveTo(v[0],v[1]); a.quadraticCurveTo((v[0]+v[2])*.5, (v[1]+v[3])*.5-12, v[2],v[3]); a.stroke(); }); a.restore();

  // 前景双灯与斜光。
  lamppost(58, 486, 1.18, true); glow(58, 271, 170, 'rgba(255,190,92,.34)'); lamppost(914, 482, 1.12, false); glow(914, 276, 156, 'rgba(255,190,92,.28)');
  a.save(); a.globalCompositeOperation = 'screen'; const cone = a.createLinearGradient(58, 270, 240, 535); cone.addColorStop(0, 'rgba(255,215,144,.20)'); cone.addColorStop(.65, 'rgba(255,205,126,.06)'); cone.addColorStop(1, 'rgba(255,205,126,0)'); a.fillStyle = cone; a.beginPath(); a.moveTo(38, 289); a.lineTo(82, 289); a.lineTo(340, 538); a.lineTo(70, 538); a.closePath(); a.fill(); a.restore();

  // 水洼与暖色倒影。
  softEllipse(516, 474, 235, 38, 'rgba(249,201,117,.22)'); softEllipse(172, 473, 98, 19, 'rgba(236,170,89,.18)'); softEllipse(742, 475, 110, 20, 'rgba(186,214,229,.19)');
  for (let i = 0; i < 18; i++) { const yy = 430 + (i % 6) * 13, xx = 470 + (i * 37 % 190) - 30 + Math.sin(b + i) * 2; line(i % 3 ? 'rgba(255,218,152,.34)' : 'rgba(201,225,237,.27)', 1.3, xx, yy, xx + 26 + (i % 4) * 7, yy - 1); }

  // 雨丝。
  a.save(); for (let i = 0; i < 46; i++) { const rx = ((i * 137 + 29) % 1019) - 28 + drift * 3, ry = ((i * 73 + b * 48 * (1 + i % 3 * .22)) % 568) - 18; line(i % 5 === 0 ? 'rgba(238,244,246,.33)' : 'rgba(208,226,235,.22)', i % 6 === 0 ? 1.8 : 1.05, rx, ry, rx - 8, ry + 24 + i % 4 * 4); } a.restore();

  // 井盖与透视开合：q=0 竖立，q=1 水平闭合。
  const HX = 620, HY = 420, RX = 68, RY = 19, angle = close * Math.PI * .5, sinA = Math.sin(angle), cosA = Math.cos(angle);
  const hingeX = HX - RX, hingeY = HY, coverX = hingeX + RX * sinA, coverY = hingeY - (RX - 6) * cosA, coverRX = 59 + 9 * sinA, coverRY = 62 - 43 * sinA, coverRot = -.055 * cosA;
  const tipX = coverX + coverRX * .30 * (1 - sinA) + 2, tipY = coverY - coverRY * .82;
  function ladyX() { return 848 - 158 * ease(cl(b / 3.05)) - 171 * cl((b - 4.5) / 4.5); }
  function heroX() { return 139 + 166 * ease(cl(b / 2.55)) + 26 * ease(cl((b - 5.1) / 1.45)); }
  oval(heroX(), 458, 69, 14, 'rgba(12,21,34,.28)'); oval(ladyX(), 454, 48, 10, 'rgba(12,21,34,.22)'); oval(HX + 5, HY + 6, RX + 11, RY + 7, 'rgba(7,13,22,.42)');
  oval(HX, HY, RX + 7, RY + 5, '#1e2d3d', 2.8); oval(HX, HY, RX, RY, '#0c1420', 1.8);
  if (close < .995) {
    oval(HX + 2, HY + 2, RX - 11, RY - 5, '#070d16', 1.2); oval(HX + 7, HY + 1, RX - 29, RY - 8, '#03070d', 0);
    line('rgba(111,138,158,.34)', 1.5, HX - 39, HY - 7, HX + 23, HY - 10); line('rgba(109,128,142,.18)', 1.5, HX - 47, HY + 5, HX + 44, HY + 5);
    if (close < .3) line('rgba(137,190,212,.38)', 1.2, HX - 37, HY - 4, HX - 18, HY - 10);
  }
  roundRect(hingeX - 10, hingeY - 5, 24, 10, 4, '#263747', '#101c29', 2); oval(hingeX - 4, hingeY, 3, 2, '#91a1ad', 0); oval(hingeX + 7, hingeY, 3, 2, '#91a1ad', 0);
  a.save(); a.globalAlpha = .34; oval(coverX + 4 + 7 * cosA, coverY + 5 + 4 * cosA, coverRX, coverRY, '#0b131f', 0, coverRot); a.restore();
  at(coverX + 2, coverY + 4, 1, coverRot, () => oval(0, 0, coverRX, coverRY, '#1c2937', 2.2));
  at(coverX, coverY, 1, coverRot, () => {
    oval(0, 0, coverRX + 2.5, coverRY + 2.5, '#394958', 2.2);
    const iron = a.createLinearGradient(-coverRX, -coverRY, coverRX, coverRY); iron.addColorStop(0, '#657584'); iron.addColorStop(.5, '#455666'); iron.addColorStop(1, '#2d3f50');
    oval(0, 0, coverRX, coverRY, iron, 2.2); oval(0, 0, coverRX * .82, coverRY * .82, null, 1.5); oval(0, 0, coverRX * .55, coverRY * .55, null, 1.2); oval(0, 0, coverRX * .24, coverRY * .24, '#263847', 1.2);
    for (let i = 0; i < 12; i++) { const th = i * TAU / 12 + .14, x1 = Math.cos(th) * coverRX * .30, y1 = Math.sin(th) * coverRY * .30, x2 = Math.cos(th) * coverRX * .78, y2 = Math.sin(th) * coverRY * .78; line('rgba(18,31,44,.74)', 1.5 + .35 * sinA, x1, y1, x2, y2); line('rgba(183,199,208,.28)', 1, x1 + 1, y1 + .8, x2 + 1, y2 + .8); }
    a.save(); a.strokeStyle = 'rgba(230,238,236,.46)'; a.lineWidth = 2; a.lineCap = 'round'; a.beginPath(); a.ellipse(0, 0, coverRX - 5, Math.max(4, coverRY - 5), 0, Math.PI * 1.04, Math.PI * 1.72); a.stroke(); a.restore();
    a.save(); a.globalAlpha = .28 + .22 * sinA; oval(-coverRX * .2, -coverRY * .34, coverRX * .34, Math.max(2, coverRY * .15), '#d9e6e8', 0); a.restore();
  });
  if (close > .72) { const splash = Math.sin(cl((close - .72) / .28) * Math.PI); a.save(); a.globalAlpha = splash * .7; for (let i = 0; i < 9; i++) { const ang = Math.PI + i * Math.PI / 8, rr = 32 + (i % 3) * 13; oval(HX + Math.cos(ang) * rr * 1.5, HY - 4 - Math.abs(Math.sin(ang)) * rr * .45, 2 + i % 2, 4 + i % 3, 'rgba(210,232,240,.7)', 0); } a.restore(); }

  // 看手机路人：先逼近井口，合盖后后仰回到安全位置。
  const lx = ladyX(), recoil = ease(cl((b - 4.5) / 1.2)), dangerLean = Math.sin(cl((b - 1.75) / 1.95) * Math.PI);
  const ly = 452 - Math.abs(Math.sin(b * Math.PI * 1.5)) * 4 * (1 - recoil), lean = -.075 * dangerLean + .055 * recoil + .012 * Math.sin(b * Math.PI * 3) * (1 - recoil);
  at(lx, ly, .625, lean, () => guLady(0, 0, 1, false));
  const phx = lx - 4, phy = ly - 104 * .625; glow(phx, phy, 27, 'rgba(167,223,244,.22)'); oval(phx, phy + 2, 3.6, 5.2, 'rgba(186,236,255,.82)', 1.4);

  // 左侧绅士背影与伸缩伞，伞尖持续追踪井盖受力点。
  const hx = heroX(), pushing = ease(cl((b - .45) / 1.0)), heroWalk = b < 2.5 ? 1 : b > 5.1 && b < 6.65 ? 1 : 0, hy = 455 - Math.abs(Math.sin(b * Math.PI * 2)) * 4.5 * heroWalk, heroTilt = -.025 * Math.sin(b * Math.PI * 2) * heroWalk + .018 * Math.sin(b * Math.PI * .5);
  oval(hx, 458, 54, 10, 'rgba(9,17,29,.28)'); at(hx, hy, 1, heroTilt, () => guHero(0, 0, .82, true, tipX - hx, tipY - hy, 0, 0));

  // 近景栏杆、金屑、暗角与纸纹。
  a.save(); line('#152536', 3, 0, 382, 118, 366); line('#172738', 2, 0, 410, 122, 396); for (let i = 0; i < 8; i++) line('#1c2e41', 2.2, 8 + i * 15, 381 - i * 1.9, 8 + i * 15, 410 - i * 1.9); a.restore();
  for (let i = 0; i < 24; i++) { const px = (i * 193 + 47 + Math.sin(b * .7 + i) * 8) % 960, py = 80 + (i * 47) % 390 + Math.cos(b * .9 + i * 1.7) * 5; a.save(); a.globalAlpha = .12 + (i % 4) * .045; oval(px, py, 1.2 + (i % 3) * .55, 1.2 + (i % 3) * .55, i % 3 === 0 ? '#ffe1a1' : '#d4e2e7', 0); a.restore(); }
  const vig = a.createRadialGradient(500, 300, 190, 500, 300, 620); vig.addColorStop(0, 'rgba(7,15,26,0)'); vig.addColorStop(.72, 'rgba(7,15,26,.08)'); vig.addColorStop(1, 'rgba(6,13,24,.43)'); a.fillStyle = vig; a.fillRect(0, 0, 960, 540);
  a.save(); a.globalAlpha = .055; for (let i = 0; i < 180; i++) { a.fillStyle = i % 3 ? '#fff3d7' : '#1a2b3e'; a.fillRect((i * 79 + 13) % 960, (i * 43 + 17) % 540, 1.2, 1.2); } a.restore();
}

function guTaxi(b){
  const TAU = Math.PI * 2, k = cl(b / 8), drift = Math.sin(k * Math.PI * 2), RELEASE = 2.34, since = b - RELEASE;
  const pulled = ease(cl(since / .22)), after = ease(cl((b - RELEASE) / 1.6)), settled = ease(cl((b - 4.15) / 1.3));
  function glow(x, y, r, color) {
    a.save(); a.globalCompositeOperation = 'screen'; const g = a.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color); g.addColorStop(.34, color); g.addColorStop(1, 'rgba(0,0,0,0)'); a.fillStyle = g; a.beginPath(); a.arc(x, y, r, 0, TAU); a.fill(); a.restore();
  }
  function softEllipse(x, y, rx, ry, color) {
    a.save(); a.translate(x, y); a.scale(1, ry / rx); const g = a.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)'); a.fillStyle = g; a.beginPath(); a.arc(0, 0, rx, 0, TAU); a.fill(); a.restore();
  }
  function roundRect(x, y, w, h, r, fill, stroke, sw) {
    r = Math.min(r, Math.abs(w) * .5, Math.abs(h) * .5); a.beginPath(); a.moveTo(x + r, y); a.lineTo(x + w - r, y); a.quadraticCurveTo(x + w, y, x + w, y + r);
    a.lineTo(x + w, y + h - r); a.quadraticCurveTo(x + w, y + h, x + w - r, y + h); a.lineTo(x + r, y + h); a.quadraticCurveTo(x, y + h, x, y + h - r); a.lineTo(x, y + r); a.quadraticCurveTo(x, y, x + r, y); a.closePath();
    if (fill) { a.fillStyle = fill; a.fill(); } if (stroke && sw) { a.strokeStyle = stroke; a.lineWidth = sw; a.stroke(); }
  }
  function windowPane(x, y, w, h, lit, arch) {
    roundRect(x - 2, y - 2, w + 4, h + 4, arch ? w * .43 : 2, '#182635', '#101924', 2);
    const g = a.createLinearGradient(x, y, x, y + h);
    if (lit) { g.addColorStop(0, '#ffe8af'); g.addColorStop(.58, '#f5bd63'); g.addColorStop(1, '#c8713a'); } else { g.addColorStop(0, '#536b83'); g.addColorStop(1, '#24374c'); }
    roundRect(x, y, w, h, arch ? w * .4 : 1.5, g, '#22354a', 1.5);
    a.fillStyle = '#162536'; a.fillRect(x + w * .48, y + 3, 1.5, h - 6); a.fillRect(x + 3, y + h * .52, w - 6, 1.5);
    if (lit) { a.fillStyle = 'rgba(255,245,208,.28)'; a.fillRect(x + 3, y + 4, w * .25, h - 8); } else { a.fillStyle = 'rgba(181,211,226,.16)'; a.beginPath(); a.moveTo(x + 2, y + h * .48); a.lineTo(x + w - 2, y + 2); a.lineTo(x + w - 2, y + h * .32); a.lineTo(x + 2, y + h * .8); a.fill(); }
    a.fillStyle = '#101b29'; a.fillRect(x - 3, y + h + 1, w + 6, 3);
  }
  function distantPerson(x, y, s, phase, flip, coat) {
    at(x, y, s, Math.sin(phase) * .03 * flip, () => {
      oval(0, 0, 13, 4, 'rgba(11,20,32,.22)'); line('#1d2d40', 4.5, 0, -32, -7 - Math.sin(phase) * 5, 0); line('#1d2d40', 4.5, 2, -32, 8 + Math.sin(phase) * 5, 0);
      poly(coat, 1.4, -13, -61, 0, -67, 13, -61, 10, -27, 0, -21, -10, -28); oval(0, -74, 8, 10, '#d7926f', 1.2); poly('#172433', 0, -10, -76, -5, -87, 8, -84, 10, -73);
      line('#172433', 1.8, 2, -56, 13, -109); at(13, -109, 1, -.13, () => { a.beginPath(); a.quadraticCurveTo(0, -13, 20, 4); a.lineTo(-19, 4); a.closePath(); a.fillStyle = coat; a.fill(); a.strokeStyle = '#111c29'; a.lineWidth = 1.4; a.stroke(); });
    });
  }
  function tree(x, y, s, flip) {
    at(x, y, s, 0, () => {
      oval(0, 0, 32, 7, 'rgba(12,21,32,.24)'); a.save(); a.strokeStyle = '#243545'; a.lineCap = 'round'; a.lineJoin = 'round'; a.lineWidth = 8; a.beginPath(); a.moveTo(0, 0); a.quadraticCurveTo(-5, -88, 3, -154); a.stroke(); a.lineWidth = 4.5;
      [[-1,-98,-48,-148],[-2,-116,53,-169],[2,-137,-28,-202],[3,-145,28,-214],[-1,-82,46,-115]].forEach((v, i) => { a.beginPath(); a.moveTo(v[0],v[1]); a.quadraticCurveTo((v[0]+v[2])*.5 + flip*10, (v[1]+v[3])*.5-17, v[2],v[3]); a.stroke(); a.beginPath(); a.moveTo((v[0]+v[2])*.55, (v[1]+v[3])*.55); a.lineTo(v[2]+flip*(i%2?17:-14), v[3]-13); a.stroke(); }); a.restore();
    });
  }
  function lamp(x, y, s, flip) {
    at(x, y, s, 0, () => {
      poly('#142334', 2.2, -8, 0, -4, -7, -2, -139, -6, -150, 0, -165, 6, -150, 2, -139, 4, -7, 8, 0); poly('#172637', 2, -16, -159, 16, -159, 22, -171, -22, -171); oval(0, -159, 12, 15, '#ffd583', 1.5);
      line('#172637', 3, -20, -169, 0, -185, 20, -169); poly('#172637', 2, 0, -185, 0, -198, flip ? 16 : -16, -196, flip ? 17 : -10, -192, 0, -192);
    });
  }

  // 冷灰蓝天空、街心暖金落日。
  const sky = a.createLinearGradient(0, 0, 0, 360); sky.addColorStop(0, '#5c718a'); sky.addColorStop(.42, '#8c9dac'); sky.addColorStop(.76, '#c2b8a7'); sky.addColorStop(1, '#edc186');
  a.fillStyle = sky; a.fillRect(0, 0, 960, 540); softEllipse(493 + drift * 6, 260, 280, 112, 'rgba(255,207,126,.38)'); oval(493 + drift * 6, 254, 42, 42, 'rgba(255,230,170,.62)', 0);
  for (let i = 0; i < 4; i++) softEllipse(158 + i * 230 + drift * 4, 72 + i % 2 * 34, 160, 22, i % 2 ? 'rgba(241,236,225,.15)' : 'rgba(39,56,76,.15)');
  for (let i = 0; i < 15; i++) {
    const x = -42 + i * 70, bh = 72 + ((i * 23) % 54), top = 322 - bh, col = i % 3 === 0 ? '#65788b' : i % 3 === 1 ? '#758594' : '#5a6e83';
    poly(col, 0, x, top, x + 55, top, x + 60, 338, x - 4, 338); poly('#445a70', 0, x - 5, top, x + 25, top - 20, x + 60, top);
    if (i % 4 === 0) { a.fillStyle = '#465c72'; a.fillRect(x + 15, top - 30, 9, 21); a.fillRect(x + 36, top - 25, 7, 18); }
    a.fillStyle = 'rgba(244,205,135,.45)'; a.fillRect(x + 12, top + 18, 5, 7); a.fillRect(x + 38, top + 32, 4, 6);
  }
  a.fillStyle = 'rgba(228,230,222,.24)'; a.fillRect(0, 315, 960, 31);

  // 街面、人行道、透视铺装。
  a.beginPath(); a.moveTo(0, 358); a.lineTo(328, 326); a.lineTo(632, 326); a.lineTo(960, 359); a.lineTo(960, 540); a.lineTo(0, 540); a.closePath();
  const road = a.createLinearGradient(0, 326, 0, 540); road.addColorStop(0, '#8c989f'); road.addColorStop(.36, '#657487'); road.addColorStop(.73, '#3d5065'); road.addColorStop(1, '#26384d'); a.fillStyle = road; a.fill();
  poly('#788895', 2.2, 0, 381, 336, 329, 391, 339, 55, 540, 0, 540); poly('#707f8d', 2.2, 960, 380, 625, 329, 580, 339, 906, 540, 960, 540);
  line('#bbc3c5', 2, 54, 538, 390, 339); line('#b3bdc0', 2, 906, 538, 580, 339);
  for (let i = 0; i < 10; i++) { const yy = 350 + i * i * 2.02; line(i % 2 ? 'rgba(222,224,215,.22)' : 'rgba(17,31,46,.22)', 1.2 + i * .08, 390 - i * 29, yy, 582 + i * 28, yy + 2); }

  // 两侧楼体与暖窗。
  poly('#53687d', 3, 0, 44, 297, 145, 297, 338, 0, 402); poly('#667b8f', 2, 0, 44, 297, 145, 276, 161, 0, 81); poly('#374d63', 3, 0, 81, 276, 161, 297, 163, 297, 145, 0, 44);
  for (let i = 0; i < 3; i++) { a.fillStyle = '#30465b'; a.fillRect(28 + i * 72, 55 - i * 8, 17, 31); }
  windowPane(24, 126, 38, 65, true, true); windowPane(100, 149, 31, 58, false, true); windowPane(171, 169, 27, 52, true, true); windowPane(226, 184, 21, 45, false, true); windowPane(23, 214, 38, 65, false, true); windowPane(99, 222, 31, 57, true, true); windowPane(171, 225, 26, 51, false, true);
  line('#172536', 2.5, 8, 200, 274, 201); for (let i = 0; i <= 13; i++) line('#172536', 1.4, 9 + i * 20, 185, 9 + i * 20, 201); line('#8b999f', 1.2, 8, 184, 274, 185);
  roundRect(18, 301, 124, 84, 3, '#26384b', '#122234', 3); roundRect(30, 313, 74, 55, 2, '#e4af63', '#112031', 2.5); a.fillStyle = 'rgba(255,243,193,.43)'; a.fillRect(35, 318, 28, 44); line('#172637', 2, 67, 313, 67, 368); line('#172637', 2, 31, 341, 103, 341);
  poly('#a64c42', 3, 11, 298, 145, 298, 164, 313, 30, 313); for (let i = 0; i < 6; i++) line(i % 2 ? '#edbf88' : '#f1d4a6', 7, 27 + i * 22, 300, 38 + i * 22, 311);
  poly('#50657b', 3, 960, 41, 665, 145, 665, 340, 960, 405); poly('#647a8f', 2, 960, 41, 665, 145, 687, 162, 960, 80); poly('#3a5067', 3, 960, 80, 687, 162, 665, 164, 665, 145, 960, 41);
  windowPane(897, 126, 39, 66, false, true); windowPane(821, 151, 32, 59, true, true); windowPane(748, 171, 26, 52, false, true); windowPane(700, 187, 21, 45, true, true); windowPane(897, 215, 39, 68, true, true); windowPane(820, 223, 32, 60, false, true); windowPane(748, 228, 26, 52, true, true);
  line('#172536', 2.5, 698, 204, 954, 203); for (let i = 0; i <= 13; i++) line('#172536', 1.4, 700 + i * 19, 186 + (i < 6 ? 0 : 1), 700 + i * 19, 204); line('#8b999f', 1.2, 698, 185, 954, 184);
  roundRect(842, 304, 108, 80, 3, '#26394c', '#122234', 3); roundRect(853, 315, 76, 52, 2, '#dca65f', '#112031', 2.5); a.fillStyle = 'rgba(255,242,196,.4)'; a.fillRect(858, 320, 26, 41); line('#172637', 2, 892, 315, 892, 368); line('#172637', 2, 854, 341, 929, 341);
  poly('#315465', 3, 839, 301, 960, 300, 960, 315, 830, 314); for (let i = 0; i < 6; i++) line(i % 2 ? '#b9c6bf' : '#e7d9ba', 7, 839 + i * 22, 302, 843 + i * 22, 313);

  // 中央小楼与钟面意象。
  poly('#708294', 2, 338, 340, 338, 223, 414, 169, 520, 162, 593, 211, 593, 338); poly('#43596f', 2, 326, 224, 410, 157, 526, 151, 604, 205, 593, 211, 520, 162, 414, 169, 338, 223); poly('#8e9da9', 0, 394, 160, 462, 118, 532, 156); poly('#435a71', 2, 439, 104, 503, 108, 520, 154, 423, 156);
  oval(471, 128, 18, 18, '#d9b56e', 2.5); oval(471, 128, 12, 12, '#3a5066', 1.5); line('#d9b56e', 2, 471, 128, 471, 119); line('#d9b56e', 2, 471, 128, 480, 131);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) { const xx = 358 + c * 36 + r * 4, yy = 241 + r * 38 - c * 3, lit = (r + c) % 3 === 0; a.fillStyle = lit ? '#e9b15e' : '#344b61'; a.fillRect(xx, yy, 16, 22); if (lit) { a.fillStyle = 'rgba(255,241,183,.42)'; a.fillRect(xx + 2, yy + 2, 6, 17); } }
  distantPerson(398, 343, .42, b * 2.0, 1, '#314b61'); distantPerson(585, 345, .45, b * 1.7 + 1.1, -1, '#b5a18a'); distantPerson(469, 337, .34, b * 1.4 + .5, 1, '#30475c');
  lamp(308, 349, .58, false); glow(308, 256, 96, 'rgba(255,199,110,.32)'); lamp(650, 350, .57, true); glow(650, 259, 94, 'rgba(255,199,110,.30)'); tree(244, 360, .85, 1); tree(730, 362, .86, -1);
  lamp(70, 490, 1.08, true); glow(70, 303, 158, 'rgba(255,189,94,.32)'); lamp(908, 493, 1.05, false); glow(908, 308, 145, 'rgba(255,189,94,.27)');
  a.save(); a.globalCompositeOperation = 'screen'; const cone = a.createLinearGradient(70, 305, 260, 538); cone.addColorStop(0, 'rgba(255,214,143,.18)'); cone.addColorStop(.7, 'rgba(255,199,119,.05)'); cone.addColorStop(1, 'rgba(255,199,119,0)'); a.fillStyle = cone; a.beginPath(); a.moveTo(49, 322); a.lineTo(91, 322); a.lineTo(350, 538); a.lineTo(88, 538); a.closePath(); a.fill(); a.restore();

  // 水光、雨丝。
  softEllipse(510, 476, 252, 36, 'rgba(247,196,107,.24)'); softEllipse(228, 478, 126, 21, 'rgba(238,169,79,.20)'); softEllipse(742, 477, 116, 20, 'rgba(188,214,229,.18)');
  for (let i = 0; i < 16; i++) { const yy = 431 + i % 6 * 13, xx = 432 + (i * 41 % 208) + Math.sin(b + i) * 2; line(i % 3 ? 'rgba(255,217,146,.35)' : 'rgba(201,225,238,.28)', 1.3, xx, yy, xx + 24 + i % 4 * 8, yy - 1); }
  for (let i = 0; i < 42; i++) { const rx = ((i * 149 + 19) % 1015) - 22 + drift * 2, ry = ((i * 79 + b * 42 * (1 + i % 3 * .18)) % 570) - 18; line(i % 5 === 0 ? 'rgba(239,244,244,.32)' : 'rgba(205,225,234,.21)', i % 6 === 0 ? 1.7 : 1, rx, ry, rx - 8, ry + 24 + i % 4 * 3); }

  // 出租车动态与夹住点。
  const carMove = 15 * ease(cl((b - RELEASE) / .55)) - 12 * ease(cl((b - 3.0) / .95)), carX = 42 + carMove + 1.5 * Math.sin(b * Math.PI * 2) * (1 - pulled);
  const carBob = -2.4 * Math.abs(Math.sin(b * Math.PI * 1.5)) * (1 - pulled) - 7 * Math.sin(cl((b - RELEASE) / .75) * Math.PI), carTilt = .012 * Math.sin(b * Math.PI * 1.5) * (1 - pulled) - .028 * Math.sin(cl((b - RELEASE) / .8) * Math.PI);
  const carPivotX = carX + 170, carPivotY = 445 + carBob, catchX = carPivotX + 170 * Math.cos(carTilt) + 106 * Math.sin(carTilt), catchY = carPivotY + 170 * Math.sin(carTilt) - 106 * Math.cos(carTilt);
  oval(carX + 172, 457, 190, 15, 'rgba(8,15,27,.36)');
  if (b > RELEASE) { a.save(); a.globalAlpha = .24 * (1 - settled * .55); line('#101b29', 4, 104, 463, 186, 461); line('#101b29', 2, 114, 470, 189, 468); a.restore(); }

  // 黄色出租车：圆润漫画车身、棋盘腰线、暖灯和轮毂。
  at(carPivotX, carPivotY, 1, carTilt, () => {
    oval(-6, 9, 185, 12, 'rgba(6,13,22,.3)'); roundRect(-168, -43, 32, 17, 6, '#792f31', '#111b28', 3); roundRect(154, -51, 36, 17, 6, '#7b3032', '#111b28', 3);
    const body = a.createLinearGradient(0, -152, 0, -30); body.addColorStop(0, '#ffd85b'); body.addColorStop(.44, '#f4bd2e'); body.addColorStop(1, '#d88f1b');
    a.beginPath(); a.moveTo(-166, -43); a.quadraticCurveTo(-178, -72, -157, -98); a.lineTo(-120, -111); a.quadraticCurveTo(-92, -164, -35, -169); a.lineTo(51, -171); a.quadraticCurveTo(99, -165, 128, -121); a.lineTo(172, -111); a.quadraticCurveTo(199, -100, 194, -69); a.quadraticCurveTo(189, -43, 162, -39); a.lineTo(-145, -35); a.closePath(); a.fillStyle = body; a.fill(); a.strokeStyle = '#132132'; a.lineWidth = 4.2; a.lineJoin = 'round'; a.stroke();
    a.save(); a.globalAlpha = .46; a.strokeStyle = '#fff0a2'; a.lineWidth = 5; a.lineCap = 'round'; a.beginPath(); a.moveTo(-128, -111); a.quadraticCurveTo(-92, -158, -35, -162); a.lineTo(48, -164); a.stroke(); a.restore();
    poly('rgba(145,86,15,.36)', 0, -159, -47, 185, -51, 161, -40, -145, -36);
    a.fillStyle = '#172434'; a.fillRect(-141, -82, 303, 12);
    for (let i = 0; i < 20; i++) { a.fillStyle = i % 2 ? '#f5e8c8' : '#192838'; a.fillRect(-139 + i * 15, -82, 15, 6); a.fillStyle = i % 2 ? '#192838' : '#f5e8c8'; a.fillRect(-139 + i * 15, -76, 15, 6); }
    a.save(); a.strokeStyle = '#805314'; a.lineWidth = 2.2; a.beginPath(); a.moveTo(-45, -113); a.lineTo(-48, -42); a.moveTo(61, -115); a.lineTo(67, -42); a.stroke(); a.restore();
    roundRect(-21, -69, 24, 6, 3, '#263747', '#111d2c', 1.5); roundRect(74, -69, 24, 6, 3, '#263747', '#111d2c', 1.5);
    const glass = a.createLinearGradient(0, -158, 0, -112); glass.addColorStop(0, '#c9e0df'); glass.addColorStop(.5, '#7395a2'); glass.addColorStop(1, '#374f62');
    a.beginPath(); a.moveTo(-91, -114); a.quadraticCurveTo(-73, -153, -34, -158); a.lineTo(-28, -114); a.closePath(); a.fillStyle = glass; a.fill(); a.strokeStyle = '#142333'; a.lineWidth = 3; a.stroke();
    a.beginPath(); a.moveTo(-19, -114); a.lineTo(-23, -159); a.lineTo(43, -160); a.quadraticCurveTo(77, -154, 101, -115); a.closePath(); a.fillStyle = glass; a.fill(); a.strokeStyle = '#142333'; a.lineWidth = 3; a.stroke();
    a.save(); a.globalAlpha = .38; a.fillStyle = '#eff8ed'; a.beginPath(); a.moveTo(-69, -145); a.lineTo(-48, -151); a.lineTo(-57, -118); a.lineTo(-79, -118); a.closePath(); a.fill(); a.beginPath(); a.moveTo(-4, -150); a.lineTo(17, -151); a.lineTo(-7, -118); a.lineTo(-29, -118); a.closePath(); a.fill(); a.restore();
    line('#7c2f35', 5, -5, -153, -8, -119); line('#7c2f35', 5, 7, -153, 4, -119); roundRect(104, -120, 16, 10, 4, '#e2a729', '#132132', 2.2); line('#132132', 3, 108, -116, 101, -112);
    oval(178, -76, 14, 10, '#fff1bd', 2.5); oval(179, -76, 8, 6, '#ffffff', 0); oval(-159, -68, 7, 12, '#e74439', 2); oval(-160, -68, 3, 7, '#ffb08d', 0);
    roundRect(164, -58, 29, 13, 5, '#1a2a3a', '#0f1b28', 2.2); for (let i = 0; i < 4; i++) line('#8e9a9d', 1.3, 169 + i * 6, -56, 169 + i * 6, -47);
    line('#101b27', 3.2, 167, -106, 185, -96); oval(184, -95, 4, 3.5, '#8b999f', 1.5);
    poly('#162738', 3, -50, -169, -43, -188, 37, -189, 45, -169); roundRect(-35, -185, 67, 18, 7, '#fff0bd', '#192737', 2.2); oval(0, -176, 7, 7, '#d59325', 1.4); line('#192737', 1.7, -8, -176, 8, -176);
    oval(-8, -99, 11, 11, '#1c2d3f', 2); line('#f7d466', 2, -13, -99, 13, -99); line('#f7d466', 2, -8, -103, -8, -95);
    a.save(); a.fillStyle = '#1b2b3d'; a.beginPath(); a.arc(-76, 0, 43, Math.PI, 0); a.closePath(); a.fill(); a.beginPath(); a.arc(107, 0, 43, Math.PI, 0); a.closePath(); a.fill(); a.restore();
    function wheel(wx) { oval(wx, 0, 34, 34, '#172432', 3.5); oval(wx, 0, 25, 25, '#c9d0d0', 2); oval(wx, 0, 17, 17, '#7c8e9d', 1.8); oval(wx, 0, 8, 8, '#e7c263', 1.2); for (let i = 0; i < 5; i++) { const th = i * TAU / 5 + b * .5; oval(wx + Math.cos(th) * 12, Math.sin(th) * 12, 2.5, 2.5, '#1b2a3a', 0); } }
    wheel(-76); wheel(107); poly('rgba(14,25,37,.48)', 0, -142, -31, 158, -35, 143, -28, -132, -27);
  });
  glow(catchX + 10, catchY + 20, 62, 'rgba(255,218,136,.34)');
  a.save(); a.globalAlpha = .22; for (let i = 0; i < 4; i++) { const puff = ease(cl((b - i * .18) / 2.4)); oval(carX - 10 - puff * 42 - i * 5, 425 - i * 7 - Math.sin(b + i) * 3, 18 + puff * 16, 10 + i * 1.5, '#b7c7cf', 0); } a.restore();

  // 西服男节奏：领带被夹、蓄力、腾空、落地回弹。
  const manX = 524, manFoot = 449, ms = 1.03, pre = Math.sin(cl((b - 2.03) / .31) * Math.PI), jp = cl((b - 2.26) / 1.68);
  const air = cl(Math.sin(jp * Math.PI)), jump = jp > 0 && jp < 1 ? Math.sin(jp * Math.PI) * 74 : 0;
  const hop2 = (() => { const q = cl((b - 4.06) / .62); return q > 0 && q < 1 ? Math.sin(q * Math.PI) * 11 : 0; })();
  const land = Math.sin(cl((b - 3.91) / .32) * Math.PI), squash = 1 - .09 * pre + .08 * land - .055 * Math.sin(cl((b - 4.08) / .55) * Math.PI), wide = 1 + .035 * land;
  const manTilt = -.055 * (1 - pulled) * (1 - after) + .055 * Math.sin(jp * Math.PI) * Math.sin(b * Math.PI * 2) + .018 * Math.sin(b * Math.PI * .5) * settled;
  oval(manX, manFoot + 7, 54 - air * 15, 10 - air * 3, `rgba(8,16,28,${.30 - air * .10})`);

  // 伞尖先从领带下方探入，再向上挑起；脱险后收回绅士身侧。
  const flick = ease(cl((b - .58) / 1.76)), flickArc = Math.sin(flick * Math.PI), rest = ease(cl((b - 3.15) / 1.20));
  const targetX = (466 - 34 * flick) * (1 - rest) + (700 + 20 * Math.sin(b * Math.PI * .5)) * rest;
  const targetY = (341 - 34 * flick - 8 * flickArc) * (1 - rest) + (445 + 9 * Math.sin(b * Math.PI * .5)) * rest;
  const heroBaseX = 812 + 6 * Math.sin(b * Math.PI * .25) * settled, heroBaseY = 454, heroScale = .77;
  oval(heroBaseX, 459, 53, 10, 'rgba(9,17,29,.28)');


  if (b > RELEASE && b < RELEASE + .9) {
    const s = Math.sin(cl((b - RELEASE) / .9) * Math.PI); a.save(); a.globalAlpha = s * .65;
    for (let i = 0; i < 5; i++) { const ang = -.8 + i * .38; line('#ffd77c', 3, carX + 352 + Math.cos(ang) * 12, 370 + Math.sin(ang) * 12, carX + 352 + Math.cos(ang) * 31, 370 + Math.sin(ang) * 31); }
    a.restore();
  }

  function drawSuitMan() {
    const baseX = manX + Math.sin(jp * Math.PI) * 10 + Math.sin(b * Math.PI * .5) * settled * 2;
    const baseY = manFoot - jump - hop2 + Math.sin(cl((b - 3.9) / .5) * Math.PI) * 3;
    a.save(); a.translate(baseX, baseY); a.rotate(manTilt); a.scale(ms * wide, ms * squash);
    // 裤腿与皮鞋：腾空时膝盖收起、左右错开。
    const tuck = air * (1 - land), legKick = Math.sin(jp * Math.PI * 2), footLx = -21 - 9 * tuck, footLy = -2 - 29 * tuck + legKick * 4, footRx = 22 + 11 * tuck, footRy = -2 - 20 * tuck - legKick * 4;
    line('#172738', 25, -17, -85, footLx, footLy); line('#172738', 25, 17, -85, footRx, footRy); line('#2c4056', 18, -16, -84, footLx + 1, footLy - 4); line('#2c4056', 18, 18, -84, footRx - 1, footRy - 4);
    line('#0e1927', 2, footLx - 8, footLy, footLx + 10, footLy); line('#0e1927', 2, footRx - 9, footRy, footRx + 9, footRy);
    a.save(); a.translate(footLx - 2, footLy + 2); a.rotate(-.09 - .26 * tuck); roundRect(-17, -8, 32, 13, 7, '#101925', '#080e18', 2.4); a.fillStyle = '#4a5968'; a.fillRect(-9, -5, 12, 2); a.restore();
    a.save(); a.translate(footRx + 2, footRy + 2); a.rotate(.09 + .26 * tuck); roundRect(-14, -8, 32, 13, 7, '#101925', '#080e18', 2.4); a.fillStyle = '#4a5968'; a.fillRect(-6, -5, 12, 2); a.restore();

    // 双臂：先向出租车慌张伸手，腾空时张开保持平衡。
    const armRaise = ease(cl((b - 2.20) / .22)) * (1 - settled * .74), armFlap = Math.sin(b * Math.PI * 2.6) * .10 * armRaise;
    const lElbowX = -42 - 10 * armRaise, lElbowY = -142 - 20 * armRaise, lHandX = -55 - 24 * armRaise - 8 * (1 - pulled), lHandY = -108 - 92 * armRaise + armFlap * 35;
    line('#182837', 27, -35, -158, lElbowX, lElbowY, lHandX, lHandY); line('#31465b', 19, -35, -158, lElbowX - 1, lElbowY, lHandX, lHandY); oval(lHandX - 2, lHandY - 1, 10, 10, '#f1c1a1', 2); line('#f7f3e7', 8, lHandX + 5, lHandY + 6, lHandX + 11, lHandY + 11);
    const rElbowX = 42 + 12 * armRaise, rElbowY = -140 - 20 * armRaise, rHandX = 56 + 27 * armRaise + 4 * Math.sin(b * 2.2) * settled, rHandY = -104 - 96 * armRaise - armFlap * 35;
    line('#182837', 27, 35, -158, rElbowX, rElbowY, rHandX, rHandY); line('#31465b', 19, 35, -158, rElbowX + 1, rElbowY, rHandX, rHandY); oval(rHandX + 2, rHandY - 1, 10, 10, '#f1c1a1', 2); line('#f7f3e7', 8, rHandX - 5, rHandY + 6, rHandX - 11, rHandY + 11);

    // 深蓝西装外套与白衬衫。
    const jacket = a.createLinearGradient(-45, -175, 45, -86); jacket.addColorStop(0, '#334b62'); jacket.addColorStop(.48, '#263b50'); jacket.addColorStop(1, '#182b3e');
    poly(jacket, 3.2, -42, -169, 0, -177, 42, -169, 39, -139, 31, -92, 25, -82, 0, -89, -25, -82, -31, -92, -39, -139);
    line('rgba(128,157,179,.44)', 2.2, -34, -163, -27, -96); line('rgba(8,19,31,.5)', 2.1, 33, -156, 25, -88);
    poly('#fff8ec', 2.6, -16, -177, 16, -177, 7, -134, 0, -118, -7, -134); line('#b7c3c3', 1.5, -2, -169, 0, -126);
    poly('#49637b', 2.4, -18, -176, -31, -156, -12, -137, -2, -116, -6, -151); poly('#3b566f', 2.4, 18, -176, 31, -155, 12, -136, 1, -116, 6, -151);
    oval(0, -107, 2.7, 2.7, '#101d2c', 0); oval(0, -96, 2.7, 2.7, '#101d2c', 0); poly('#f6e4b5', 1.4, 14, -133, 22, -139, 27, -131, 17, -130); line('rgba(14,27,41,.5)', 2, 13, -123, 26, -123);

    // 脖颈、耳朵与脸。
    poly('#d89170', 2.3, -9, -184, 9, -184, 11, -168, 0, -161, -11, -168); oval(-22, -205, 5, 8, '#d58d6e', 1.5); oval(22, -205, 5, 8, '#d58d6e', 1.5);
    const skin = a.createLinearGradient(-20, -230, 20, -180); skin.addColorStop(0, '#f3c3a2'); skin.addColorStop(1, '#d99270'); oval(0, -205, 22, 27, skin, 2.8);
    poly('#172334', 2.6, -23, -211, -21, -228, -8, -235, 3, -230, 19, -229, 24, -213, 20, -221, 8, -221, 2, -228, -6, -221, -18, -218); line('#526c83', 2, -14, -226, -4, -222); line('#526c83', 2, 8, -224, 17, -221);
    const shocked = Math.max(air, ease(cl((b - 2.16) / .25)) * (1 - settled));
    line('#2c2830', 2.5, -14, -214 - 2 * shocked, -5, -217 + 3 * shocked); line('#2c2830', 2.5, 5, -217 + 3 * shocked, 14, -214 - 2 * shocked);
    oval(-8, -209 - shocked * 1.5, 3.1, 4.4 + shocked, '#fff9ed', 1.1); oval(8, -209 - shocked * 1.5, 3.1, 4.4 + shocked, '#fff9ed', 1.1); oval(-7, -209, 1.5, 2.1, '#172434', 0); oval(8, -209, 1.5, 2.1, '#172434', 0);
    line('#b87361', 1.8, 0, -204, -2, -196, 3, -195); oval(0, -188 - shocked * 2, 5 + shocked * 2, 2.6 + shocked * 2, shocked > .35 ? '#682f32' : '#985856', 1.2);
    if (b > 4.0) { const smile = ease(cl((b - 4.05) / .5)); line('#7d4648', 2, -5 * smile, -186, 0, -183 - smile * 2, 5 * smile, -186); }
    line('rgba(194,95,88,.35)', 3, -18, -196, -13, -196); line('rgba(194,95,88,.35)', 3, 13, -196, 18, -196);

    // 红领带：夹住时像红色飘带拉向引擎盖；挑开后甩起、回落并随呼吸微摆。
    const knotX = 0, knotY = -172, tailBlend = ease(cl(since / .16)), freeT = Math.max(0, since), freeDecay = Math.exp(-freeT * .72), swing = Math.sin(freeT * 7.2) * freeDecay;
    const freeX = 3 + 16 * swing + (b > 4.0 ? 2 * Math.sin(b * Math.PI * .5) : 0), freeY = knotY + 49 - 17 * freeDecay * Math.cos(freeT * 7.2), tiedX = (catchX - baseX) / ms, tiedY = (catchY - baseY) / ms;
    const tailX = since < 0 ? tiedX : tiedX * (1 - tailBlend) + freeX * tailBlend, tailY = since < 0 ? tiedY : tiedY * (1 - tailBlend) + freeY * tailBlend;
    const ctrlX = (knotX + tailX) * .5 + Math.sin(b * 2.2) * Math.min(9, Math.hypot(tailX - knotX, tailY - knotY) * .08), ctrlY = (knotY + tailY) * .5 + (since < 0 ? 10 : -10 * freeDecay) - air * 7;
    const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12, u = 1 - t; pts.push(u * u * knotX + 2 * u * t * ctrlX + t * t * tailX, u * u * knotY + 2 * u * t * ctrlY + t * t * tailY); }
    a.save(); a.lineCap = 'round'; a.lineJoin = 'round';
    a.beginPath(); a.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) a.lineTo(pts[i], pts[i + 1]); a.strokeStyle = '#591a2a'; a.lineWidth = 12; a.stroke();
    a.beginPath(); a.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) a.lineTo(pts[i], pts[i + 1]); a.strokeStyle = '#d52e42'; a.lineWidth = 8.3; a.stroke();
    a.beginPath(); a.moveTo(pts[0] - 1, pts[1] - 1); for (let i = 2; i < pts.length; i += 2) a.lineTo(pts[i] - 1, pts[i + 1] - 1); a.strokeStyle = '#ff786c'; a.lineWidth = 2; a.stroke();
    for (let i = 3; i < 11; i += 2) { const xx = pts[i * 2], yy = pts[i * 2 + 1]; line('rgba(102,20,38,.58)', 1.5, xx - 3, yy - 2, xx + 3, yy + 3); }
    const endAng = Math.atan2(pts[pts.length - 1] - pts[pts.length - 3], pts[pts.length - 2] - pts[pts.length - 4]); a.save(); a.translate(pts[pts.length - 2], pts[pts.length - 1]); a.rotate(endAng); poly('#d52e42', 2, 2, 0, -8, -6, -8, 6); a.restore();
    poly('#c1283d', 2, knotX - 8, knotY - 8, knotX + 8, knotY - 8, knotX + 5, knotY + 3, knotX - 5, knotY + 3); line('#ff8174', 1.5, knotX - 4, knotY - 5, knotX + 3, knotY - 5);
    a.restore(); a.restore();
  }
  drawSuitMan();

  // 松脱瞬间的红金碎屑、失重线与弹跳速度线。
  const burst = since >= 0 && since < 1.05 ? Math.sin(cl(since / 1.05) * Math.PI) : 0;
  if (burst > 0) { a.save(); a.globalAlpha = burst * .9; for (let i = 0; i < 8; i++) { const ang = -.95 + i * .27, r1 = 28 + since * 26 + (i % 3) * 7, r2 = r1 + 11 + (i % 2) * 7; line(i % 2 ? '#ffce62' : '#e74352', 2.4, 480 + Math.cos(ang) * r1, 321 + Math.sin(ang) * r1 * .82, 480 + Math.cos(ang) * r2, 321 + Math.sin(ang) * r2 * .82); } a.restore(); }
  if (jp > .04 && jp < .92) { a.save(); a.globalAlpha = Math.sin(jp * Math.PI) * .35; for (let i = 0; i < 3; i++) { line('#e2e9e8', 2, manX - 68 - i * 5, 390 + i * 18, manX - 85 - i * 7, 376 + i * 18); line('#e2e9e8', 2, manX + 65 + i * 5, 390 + i * 18, manX + 82 + i * 7, 376 + i * 18); } a.restore(); }

  at(heroBaseX, heroBaseY, 1, .016 * Math.sin(b * Math.PI * .5) * settled, () => guHero(0, 0, heroScale, true, targetX - heroBaseX, targetY - heroBaseY, 0, 0));
  // 前景栏杆、光屑、暗角与手绘纸纹。
  a.save(); line('#152536', 3, 960, 386, 846, 369); line('#172738', 2, 960, 416, 842, 401); for (let i = 0; i < 8; i++) line('#1c2e41', 2.2, 956 - i * 15, 385 - i * 2, 956 - i * 15, 415 - i * 2); a.restore();
  for (let i = 0; i < 24; i++) { const px = (i * 193 + 47 + Math.sin(b * .7 + i) * 8) % 960, py = 78 + (i * 47) % 392 + Math.cos(b * .9 + i * 1.7) * 5; a.save(); a.globalAlpha = .11 + (i % 4) * .045; oval(px, py, 1.2 + (i % 3) * .55, 1.2 + (i % 3) * .55, i % 3 === 0 ? '#ffe1a1' : '#d4e2e7', 0); a.restore(); }
  const vig = a.createRadialGradient(500, 300, 190, 500, 300, 620); vig.addColorStop(0, 'rgba(7,15,26,0)'); vig.addColorStop(.72, 'rgba(7,15,26,.08)'); vig.addColorStop(1, 'rgba(6,13,24,.43)'); a.fillStyle = vig; a.fillRect(0, 0, 960, 540);
  a.save(); a.globalAlpha = .055; for (let i = 0; i < 180; i++) { a.fillStyle = i % 3 ? '#fff3d7' : '#1a2b3e'; a.fillRect((i * 79 + 13) % 960, (i * 43 + 17) % 500, 1.2, 1.2); } a.restore();
}


function guStairs(b){
  const beat=b*PI,p=cl(b/8),flow=(b*.095)%1,ladyP=ease(cl((b-.35)/6.35));
  const reach=cl(.04+.79*ease(cl((ladyP-.12)/.88)));
  const sway=sin(beat*.5),breath=sin(beat)*.65;
  const lx=327+98*ladyP,ly=308+57*ladyP,ls=.92;
  const hx=605+sin(beat*.5)*1.2,hy=437+breath,hs=1.01;
  const touch=cl((ladyP-.78)/.22),grain=sin(b*2.3)*.5+.5;
  let g=a.createLinearGradient(0,0,0,540);
  g.addColorStop(0,'#13202e');g.addColorStop(.42,'#26323a');g.addColorStop(1,'#5b3b32');
  a.fillStyle=g;a.fillRect(0,0,960,540);
  // far vault and warm depth
  g=a.createRadialGradient(595,185,8,595,210,390);
  g.addColorStop(0,'#ffd68c88');g.addColorStop(.38,'#c9874e38');g.addColorStop(1,'#13202e00');
  a.fillStyle=g;a.fillRect(0,0,960,470);
  a.save();a.globalAlpha=.7;
  for(let i=0;i<7;i++){
    const r=170+i*55,cx=654,cy=330;
    a.beginPath();a.ellipse(cx,cy,r,r*1.22,0,PI,PI*2);a.strokeStyle=i%2?'#d5a66a52':'#0d1722aa';a.lineWidth=10-i*.45;a.stroke();
    a.beginPath();a.ellipse(cx,cy,r-4,r*1.22-4,0,PI,PI*2);a.strokeStyle='#ffe0a743';a.lineWidth=2;a.stroke();
  }a.restore();
  // tiled station walls, receding toward the right-hand hall
  for(let r=0;r<12;r++){
    const y=102+r*24;
    for(let c=0;c<17;c++){
      const x=42+c*58+(r%2)*29,shade=((r*7+c*11)%5);
      poly(shade===0?'#36505b8c':shade===1?'#2d4652a8':'#203a48b8',1,x-19,y+2,x+19,y+2,x+18,y+20,x-20,y+20);
      line('#74a2a72b',1,x-18,y+3,x+18,y+3);
    }
  }
  poly('#172834bb',0,470,86,960,177,960,540,580,540);
  // train indicator and station clock, ornament only
  at(866,148,1,-.04,()=>{
    oval(0,0,58,58,'#10202b',7);oval(0,0,49,49,'#f5dfb0',4);oval(0,0,42,42,null,2,'#81603d');
    for(let k=0;k<12;k++){let r=k*PI/6;line('#3d342d',3,sin(r)*34, -cos(r)*34,sin(r)*30,-cos(r)*30)}
    line('#2b2423',5,0,0,-3,-25);line('#2b2423',4,0,0,22,11);oval(0,0,5,5,'#8e2832',2);
  });
  at(854,77,.74,-.05,()=>{poly('#101d28',5,-56,-21,56,-21,50,21,-50,21);poly('#213d48',2,-47,-14,46,-14,42,12,-41,12);oval(-28,-2,7,7,'#ffcf70',3);oval(0,-2,7,7,'#ffcf70',3);oval(28,-2,7,7,'#ff9d62',3)});
  // warm wall sconces and their floating halos
  function sconce(x,y,s){a.save();let q=a.createRadialGradient(x,y,2,x,y,75*s);q.addColorStop(0,'#ffe2a184');q.addColorStop(.38,'#f3a74c40');q.addColorStop(1,'#f3a74c00');a.fillStyle=q;a.fillRect(x-80*s,y-80*s,160*s,160*s);a.restore();at(x,y,s,0,()=>{poly('#6d472c',4,-13,22,13,22,8,7,-8,7);poly('#ffdc91',4,-16,-13,16,-13,23,7,-23,7);line('#fff0c3',3,-12,-8,12,-8);oval(0,-3,7,11,'#fff8d7',0)});}
  sconce(484,142,.95);sconce(906,264,1.0);
  // escalator frame: diagonal down toward the lovers
  const lane=y=>372+(y-174.6)*.82, width=y=>46+cl((y-55)/380)*55;
  poly('#111d28',7,lane(56)-width(56)-19,56,lane(56)+width(56)+19,56,lane(438)+width(438)+24,438,lane(438)-width(438)-24,438);
  poly('#263b45',4,lane(64)-width(64),64,lane(431)-width(431),431,lane(431)+width(431),431,lane(64)+width(64),64);
  // moving treads give the descending escalator its persistent parallax
  for(let i=-2;i<20;i++){
    let u=(i+flow)/18,y=68+u*356;if(y<68||y>424)continue;
    let x=lane(y),w=width(y);let nextY=y+19.4,nextX=lane(nextY),nextW=width(nextY)+2;
    poly(i%2?'#25242b':'#332c31',2,x-w,y,nextX-nextW,nextY,nextX+nextW,nextY,x+w,y);
    line('#bb7b4759',3,x-w+3,y+2,x+w-3,y+2);
    for(let k=-2;k<=2;k++){line('#0b141d44',2,x+k*w*.36,y+4,nextX+k*nextW*.36,nextY-2)}
  }
  // side balustrades, rubber handrail and fine brass trim
  for(const side of [-1,1]){
    let x1=lane(51)+side*(width(51)+13),x2=lane(448)+side*(width(448)+19);
    line('#0a141d',19,x1,51,x2,448);
    line('#324954',8,x1-1,51,x2-1,448);
    line(side<0?'#d9a44c':'#f2c675',3,x1+side*2,53,x2+side*2,445);
    line('#ffe3a46b',1.5,x1+side*7,60,x2+side*7,436);
    for(let i=0;i<7;i++){let u=i/6,xx=x1+(x2-x1)*u,y=51+397*u;line('#0a141d',4,xx,y,xx+side*22,y+9)}
  }
  // lit glass side rail catches the station lamps
  a.save();a.globalAlpha=.26;poly('#82b2b9',1,lane(128)-width(128),128,lane(264)-width(264),264,lane(264)-width(264)-18,273,lane(128)-width(128)-14,139);poly('#ffd890',1,lane(289)+width(289),289,lane(397)+width(397),397,lane(397)+width(397)+18,405,lane(289)+width(289)+15,298);a.restore();
  // arched brass portal mouth behind escalator head
  a.save();a.lineCap='round';for(let k=0;k<3;k++){let off=k*11;a.beginPath();a.moveTo(229-off,88);a.quadraticCurveTo(309-off,8,405+off,70);a.strokeStyle=k===1?'#e7b462':'#0e1a24';a.lineWidth=k===1?4:11;a.stroke()}a.restore();
  // polished stone floor and perspective inlays
  g=a.createLinearGradient(0,370,0,540);g.addColorStop(0,'#3b3c3c');g.addColorStop(.34,'#5a483b');g.addColorStop(1,'#211d24');a.fillStyle=g;a.fillRect(0,372,960,168);
  a.save();a.globalAlpha=.3;
  for(let i=-6;i<=9;i++){line('#dcb47a',1.5,480+i*28,374,480+i*92,540)}
  for(let j=0;j<5;j++){let y=382+j*j*7.2;line('#e8c58c',1.4,0,y,960,y);}
  a.restore();
  // pooled reflections from the warm lamps
  for(const q of [[470,122,115,.26],[895,164,100,.2],[755,120,85,.16]]){g=a.createRadialGradient(q[0],405,2,q[0],405,q[2]);g.addColorStop(0,'rgba(255,206,120,'+q[3]+')');g.addColorStop(1,'rgba(255,206,120,0)');a.save();a.translate(0,405);a.scale(1,.22);a.translate(0,-405);a.fillStyle=g;a.beginPath();a.arc(q[0],405,q[2],0,PI*2);a.fill();a.restore();}
  // amber backglow separates the dark umbrella from the slate vault
  g=a.createRadialGradient(758,151,5,758,151,126);g.addColorStop(0,'rgba(255,206,122,.34)');g.addColorStop(.42,'rgba(238,154,77,.15)');g.addColorStop(1,'rgba(238,154,77,0)');a.fillStyle=g;a.beginPath();a.arc(758,151,126,0,PI*2);a.fill();
  // front railing shadow and reflections anchor the performers
  oval(476,452,108,19,'#0b121b77',0);oval(610,443,104,18,'#0b121b88',0);
  guLady(lx,ly,ls,true);
  const handX=hx-(83+70*reach)*hs,handY=hy-233*hs
  line('#ef9f7e',12,lx+40*ls,ly-178*ls,lx+40*ls+(handX-lx-40*ls)*touch,ly-178*ls+(handY-ly+178*ls)*touch)
  // hero opens the umbrella on the right while reaching left toward her hand
  guHero(hx,hy,hs,false,790+sway*5,435+sway*3,0,reach);
  // touch glow and tiny rising sparks only bloom once the hands meet
  if(touch>0){
    const tx=lx+41*ls,ty=ly-13*ls-165*ls;
    g=a.createRadialGradient(tx,ty,1,tx,ty,48+10*sin(b*PI));
    g.addColorStop(0,'rgba(255,242,188,'+(.85*touch)+')');g.addColorStop(.26,'rgba(255,184,102,'+(.48*touch)+')');g.addColorStop(1,'rgba(255,160,80,0)');
    a.fillStyle=g;a.beginPath();a.arc(tx,ty,52,0,PI*2);a.fill();
    for(let k=0;k<6;k++){let q=(b*.19+k/6)%1;oval(tx+(k-2.5)*9+sin(k*4+b)*9,ty-q*(32+9*sin(k)),2.4*(1-q)+1,2.4*(1-q)+1,'rgba(255,224,151,'+((1-q)*touch)+')',0)}
  }
  // swinging station lamp in the foreground ties the layered movement together
  const swing=sin(beat*.55)*.03;
  line('#0c141e',3,142+sin(beat*.55)*8,0,142+sin(beat*.55)*23,64);
  at(142+sin(beat*.55)*23,64,.88,swing,()=>{let q=a.createRadialGradient(0,23,2,0,23,70);q.addColorStop(0,'#ffe6a67a');q.addColorStop(1,'#f3ad4c00');a.fillStyle=q;a.fillRect(-90,-30,180,150);poly('#5c3a28',4,-14,8,14,8,29,36,-29,36);poly('#ffd889',4,-23,29,23,29,29,36,-29,36);oval(0,33,8,15,'#fff8d9');poly('#18232c',3,-10,7,10,7,9,-5,-9,-5)});
  // dust motes, soft vignette and film-like edge wash
  for(let k=0;k<18;k++){let px=(k*157+sin(b*.32+k)*27)%960,py=(70+k*71+cos(b*.27+k)*18)%430;oval(px,py,1+(k%3)*.55,1+(k%3)*.55,'rgba(255,226,174,'+(.16+.12*grain)+')',0)}
  g=a.createRadialGradient(480,270,160,480,270,610);g.addColorStop(.56,'rgba(8,14,24,0)');g.addColorStop(1,'rgba(8,14,24,.55)');a.fillStyle=g;a.fillRect(0,0,960,540);
}

function guDate(b){
  const beat=b*PI,p=cl(b/8),bloom=ease(cl((b-1.4)/5.6)),rain=(b*.07)%1,bob=sin(beat)*.5;
  const hx=402+sin(beat*.5)*1.7,hy=446+bob,hs=.93;
  const lx=554-27*ease(b/6)+sin(beat*.5)*1.7,ly=445+sin(beat+PI*.3)*.45,ls=.99;
  const rh=.052+sin(beat*.5)*.003,rl=-.064-sin(beat*.5)*.004,reach=.16;
  function rotatePoint(px,py,dx,dy,r){return [px+dx*cos(r)-dy*sin(r),py+dx*sin(r)+dy*cos(r)]}
  const heroHand=rotatePoint(hx,hy,(83+70*reach)*hs,-233*hs,rh);
  const shoulder=rotatePoint(lx,ly,-34*ls,-232*ls,rl);
  function heart(x,y,s,r,col,alpha){
    a.save();a.translate(x,y);a.rotate(r);a.scale(s,s);a.globalAlpha=alpha;a.beginPath();a.moveTo(0,15);a.bezierCurveTo(-7,8,-26,-3,-21,-17);a.bezierCurveTo(-17,-29,-3,-26,0,-12);a.bezierCurveTo(4,-27,19,-28,22,-15);a.bezierCurveTo(27,0,9,10,0,15);a.closePath();a.fillStyle=col;a.fill();a.restore();
  }
  function pendant(x,len,scale){
    const sw=sin(beat*.48+x*.02)*.025;line('#4c2c1d',3,x,0,x+sin(sw)*len,len);
    at(x+sin(sw)*len,len,scale,sw,()=>{
      let q=a.createRadialGradient(0,22,2,0,22,105);q.addColorStop(0,'#fff0b58c');q.addColorStop(.28,'#ffbd5c4d');q.addColorStop(1,'#ffae4700');a.fillStyle=q;a.fillRect(-120,-50,240,220);
      poly('#613b24',4,-18,4,18,4,25,19,-25,19);oval(0,24,25,20,'#ffd47e',4);oval(-6,19,9,10,'#fff5c8',0);line('#7c4d2a',2,-22,17,22,17);
    });
  }
  function hangingOpen(x,y,s,r,color,dark){
    at(x,y,s,r,()=>{
      line(dark,5,0,-8,0,72);oval(0,75,5,5,'#d5a450',2);
      a.beginPath();a.moveTo(-72,0);a.bezierCurveTo(-60,-47,-30,-72,0,-72);a.bezierCurveTo(30,-72,60,-47,72,0);a.quadraticCurveTo(57,12,45,0);a.quadraticCurveTo(31,13,18,0);a.quadraticCurveTo(5,13,-8,0);a.quadraticCurveTo(-22,13,-35,0);a.quadraticCurveTo(-48,13,-61,0);a.quadraticCurveTo(-67,9,-72,0);a.closePath();a.fillStyle=color;a.fill();a.strokeStyle=dark;a.lineWidth=4;a.stroke();
      a.save();a.globalAlpha=.25;poly('#fff1c4',0,-53,-5,-25,-45,0,-66,15,-46,34,-8,0,-11);a.restore();
      line(dark,2.5,0,-69,-49,-7);line(dark,2.5,0,-69,-25,-2);line(dark,2.5,0,-69,0,-2);line(dark,2.5,0,-69,25,-2);line(dark,2.5,0,-69,49,-7);
      line('#e3b35f',2.5,0,-71,0,-78);oval(0,-80,3,3,'#ffe4a1',1);
    });
  }
  function hangingClosed(x,y,len,tilt,color,dark){
    at(x,y,1,tilt,()=>{
      line(dark,4,0,0,0,len);line('#dba954',3,0,-3,0,16);line('#e6b45d',3,0,len-18,0,len+3);line('#603b27',4,0,len+3,7,len+14,17,len+6,17,len-4);
      poly(color,3,-8,18,8,18,12,len-15,2,len-2,-8,len-13,-12,48);
      line(dark,2,-5,42,-6,len-18);line('#fff2c44d',2,-3,25,3,len-20);poly('#e1b35d',2,-13,60,13,60,12,70,-12,70);
    });
  }
  // glowing plaster shop interior
  let g=a.createLinearGradient(0,0,0,540);g.addColorStop(0,'#5e3b28');g.addColorStop(.22,'#b56b35');g.addColorStop(.63,'#dc9a50');g.addColorStop(1,'#6e422a');a.fillStyle=g;a.fillRect(0,0,960,540);
  g=a.createRadialGradient(470,220,20,470,230,500);g.addColorStop(0,'#ffe4a0a6');g.addColorStop(.42,'#efaa5455');g.addColorStop(1,'#673a2800');a.fillStyle=g;a.fillRect(0,0,960,520);
  // ceiling beams and tiny gilded rosettes
  for(let i=0;i<5;i++){let y=8+i*18;poly(i%2?'#5e3624':'#74442a',2,0,y,960,y,960,y+17,0,y+17);line('#dca55755',2,0,y+2,960,y+2)}
  poly('#351f1d',3,0,72,960,72,960,91,0,91);line('#e1aa5c66',3,0,78,960,78);
  // two rain streaked shop windows flank the umbrella wall
  function windowPane(x,y,w,h){
    a.save();a.shadowColor='#ffcf6e88';a.shadowBlur=30;
    a.beginPath();a.moveTo(x,y+h);a.lineTo(x,y+42);a.quadraticCurveTo(x+w*.5,y-24,x+w,y+42);a.lineTo(x+w,y+h);a.closePath();g=a.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#20394a');g.addColorStop(.56,'#426674');g.addColorStop(1,'#b97847');a.fillStyle=g;a.fill();a.fill();a.restore();
    a.save();a.beginPath();a.moveTo(x+7,y+h-7);a.lineTo(x+7,y+47);a.quadraticCurveTo(x+w*.5,y-10,x+w-7,y+47);a.lineTo(x+w-7,y+h-7);a.closePath();a.clip();
    for(let k=0;k<12;k++){let bx=x+18+(k*53)%(w-36),by=y+58+(k*67)%(h-90),rr=15+(k%4)*9;oval(bx,by,rr,rr,(k%2?'#ffd27a55':'#ff9d5255'),0);oval(bx,by,rr*.48,rr*.48,'#ffe9b166',0)}
    for(let k=0;k<16;k++){let rx=x+8+(k*41)%(w-16),ry=y+32+((k*79+rain*120)%(h-18));line('#c2e4e666',1.4,rx,ry,rx-4,ry+23+k%3*6)}
    // tiny paper umbrellas in the window display
    hangingClosed(x+w*.25,y+72,77,.16,'#9e263e','#251a22');hangingClosed(x+w*.7,y+85,82,-.19,'#d1a044','#783c63');
    line('#ffe3a7',2,x+7,y+h*.46,x+w-7,y+h*.46);line('#ffe3a7',2,x+w*.5,y+15,x+w*.5,y+h-7);a.restore();
    a.beginPath();a.moveTo(x,y+h);a.lineTo(x,y+42);a.quadraticCurveTo(x+w*.5,y-24,x+w,y+42);a.lineTo(x+w,y+h);a.strokeStyle='#4a281d';a.lineWidth=12;a.stroke();
    a.beginPath();a.moveTo(x+5,y+h-5);a.lineTo(x+5,y+44);a.quadraticCurveTo(x+w*.5,y-16,x+w-5,y+44);a.lineTo(x+w-5,y+h-5);a.strokeStyle='#d7a54e';a.lineWidth=3;a.stroke();
    poly('#4d2d22',3,x-9,y+h,x+w+9,y+h,x+w+13,y+h+13,x-13,y+h+13);
  }
  windowPane(42,98,247,270);windowPane(675,98,242,270);
  // central recessed umbrella gallery
  a.save();a.shadowColor='#24120eaa';a.shadowBlur=22;a.fillStyle='#633b2d';a.beginPath();a.moveTo(308,365);a.lineTo(308,131);a.quadraticCurveTo(480,46,652,131);a.lineTo(652,365);a.closePath();a.fill();a.strokeStyle='#3d241c';a.lineWidth=8;a.stroke();a.restore();
  g=a.createLinearGradient(0,82,0,365);g.addColorStop(0,'#f2c373');g.addColorStop(.5,'#c77b3f');g.addColorStop(1,'#70402d');a.fillStyle=g;a.beginPath();a.moveTo(321,357);a.lineTo(321,137);a.quadraticCurveTo(480,65,639,137);a.lineTo(639,357);a.closePath();a.fill();
  // brass display rail and row of open heirloom umbrellas
  line('#42251c',7,48,104,912,104);line('#e6b35c',3,48,100,912,100);
  for(let k=0;k<11;k++)oval(70+k*79,112,5,5,'#e8b65d',2);
  hangingOpen(104,141,.66,-.18,'#315b65','#182d36');
  hangingOpen(180,128,.76,.09,'#a62942','#431724');
  hangingOpen(265,137,.63,-.08,'#d4a13f','#5e351d');
  hangingOpen(342,132,.79,.14,'#723d66','#32192e');
  hangingOpen(436,120,.88,-.07,'#b52c44','#491a25');
  hangingOpen(534,131,.76,.12,'#d7a343','#5b351e');
  hangingOpen(620,132,.66,-.11,'#295966','#142d36');
  hangingOpen(712,137,.71,.18,'#a42b43','#431824');
  hangingOpen(806,137,.68,-.15,'#d19a3d','#5d341e');
  // hanging closed umbrellas on upper hooks
  hangingClosed(70,122,126,-.12,'#a62a42','#431824');hangingClosed(894,122,126,.11,'#2c5c69','#152d36');
  hangingClosed(300,137,116,.12,'#d0a046','#5b371f');hangingClosed(660,137,116,-.12,'#9a2e4b','#431824');
  hangingClosed(382,105,92,-.08,'#2f5d69','#162e38');hangingClosed(486,102,96,.06,'#d7a34a','#5c381f');hangingClosed(579,108,92,-.07,'#783c65','#311a2d');
  // wainscot panels, brass details and leather sample boxes
  poly('#553224',4,0,367,960,367,960,473,0,473);line('#e1aa5955',3,0,371,960,371);
  for(let i=0;i<8;i++){let x=18+i*120;poly(i%2?'#6a3e29':'#5f3725',3,x,381,x+101,381,x+101,456,x,456);line('#c88c4d66',2,x+9,390,x+9,446,x+92,446);oval(x+50,412,7,7,'#d7a657',2)}
  // counter and ceramic umbrella crock on the right, slender parcel table on left
  poly('#3c231d',4,798,391,928,399,917,466,787,452);poly('#f0b85d',3,802,393,924,401,921,418,799,410);poly('#25191c',5,787,452,917,466,913,480,783,464);
  at(868,394,1,0,()=>{poly('#244d5b',4,-31,-66,29,-66,35,8,-35,8);poly('#366b74',0,-22,-65,25,-65,26,-19,-26,-19);poly('#d2a14b',3,-33,-16,34,-16,34,4,-33,4);oval(3,-70,9,4,'#d7a653',2);line('#5c3926',5,-8,-70,-15,-116);line('#edbd69',4,-15,-126,-15,-110)});
  poly('#47281e',4,29,406,160,388,164,445,36,462);poly('#dda653',3,35,405,155,390,157,404,39,418);
  // floor of warm worn parquet and broad woven rug
  g=a.createLinearGradient(0,442,0,540);g.addColorStop(0,'#8d552f');g.addColorStop(1,'#32211f');a.fillStyle=g;a.fillRect(0,442,960,98);
  for(let i=0;i<10;i++){let y=443+i*10;line('#e0a45833',1.4,0,y,960,y)}
  for(let i=-8;i<=16;i++)line('#25191d55',1.5,480,443,480+i*39,540);
  oval(475,469,304,43,'#4d2030',0);oval(475,469,288,36,'#7f263d',4);oval(475,469,273,29,null,2,'#d6a25388');
  for(let k=0;k<20;k++){let r=k*PI/10;oval(475+cos(r)*254,469+sin(r)*25,4,4,'#e5b766bb',0)}
  line('#dba657',3,211,469,739,469);line('#dba657',2,250,488,700,488);
  // ceramics and little wrapped parcels at the far edges
  at(104,457,1,0,()=>{oval(0,0,37,9,'#1e151a66',0);poly('#274e5a',4,-23,-47,22,-47,28,0,-29,0);line('#e0af59',3,-27,-13,26,-13);at(0,-57,1,.1,()=>{hangingClosed(0,0,72,-.1,'#b42a43','#4b1826')})});
  poly('#e9c98e',3,878,459,922,466,918,481,873,473);
  // atmospheric pendant lamps
  pendant(147,56,.96);pendant(480,40,1.04);pendant(811,64,.99);
  // amber dust and warm film grain
  for(let k=0;k<28;k++){let px=(k*137+sin(b*.31+k)*22+960)%960,py=(62+k*71+cos(b*.43+k)*19)%410,rr=1+(k%4)*.7;oval(px,py,rr,rr,'rgba(255,222,151,'+(.13+.11*(k%3===0))+')',0)}
  // contact shadows
  oval(hx,hy+1,92,16,'#29170f77',0);oval(lx,ly+1,92,16,'#29170f77',0);
  // hero is left, holding his umbrella toward the shop window while offering his other arm
  at(hx,hy,1,rh,()=>{guHero(0,0,hs,false,-110+sin(beat*.43)*4,-10,0,reach)});
  // the red-dress woman leans in to meet him
  at(lx,ly,1,rl,()=>{guLady(0,0,ls,true)});
  // complete the arm link: sleeve over the gap, then cuff, palm and three curled fingers over his sleeve
  const elbow=rotatePoint(lx,ly,-52*ls,-198*ls,rl),ex=elbow[0]+sin(beat*.5)*.6,ey=elbow[1]+cos(beat*.5)*.6;
  const wx=heroHand[0]-8,wy=heroHand[1]+5;
  line('#6d172b',27*ls,shoulder[0],shoulder[1],ex,ey,wx,wy);
  line('#b5203e',21*ls,shoulder[0],shoulder[1],ex,ey,wx,wy);
  line('#d84a60',4*ls,shoulder[0]-3,shoulder[1]+3,ex-3,ey-3,wx-2,wy-3);
  at(wx,wy,1,-.42,()=>{poly('#f5dfb3',2,-7,-10,4,-12,9,8,-3,11);line('#b8833e',2,-3,-9,3,-7)});
  const palmX=heroHand[0]-17,palmY=heroHand[1]+3;
  oval(palmX,palmY,14,11,'#e5a080',2);
  line('#a45c4d',2,palmX+3,palmY-8,palmX+12,palmY-1,palmX+8,palmY+7);
  line('#a45c4d',2,palmX-1,palmY-10,palmX+8,palmY-4,palmX+14,palmY+1);
  line('#a45c4d',2,palmX-4,palmY-5,palmX+3,palmY+2,palmX+9,palmY+8);
  // clasp glow and tiny hearts rise gently in the final warmth
  g=a.createRadialGradient(heroHand[0],heroHand[1],1,heroHand[0],heroHand[1],58);
  g.addColorStop(0,'rgba(255,241,178,'+(.48+.32*bloom)+')');g.addColorStop(.35,'rgba(255,174,83,'+(.20+.16*bloom)+')');g.addColorStop(1,'rgba(255,160,70,0)');a.fillStyle=g;a.beginPath();a.arc(heroHand[0],heroHand[1],59,0,PI*2);a.fill();
  for(let k=0;k<5;k++){
    let q=(b*.075+k*.19)%1,hh=sin(q*PI),xb=heroHand[0]+(k-2)*21+sin(b*.7+k*2.1)*16,yb=heroHand[1]-38-q*96;
    heart(xb,yb,(.34+.18*hh)*(0.35+.65*bloom),sin(k*2.1+b*.31)*.24,k%2?'#d73953':'#ffd274',hh*(.25+.55*bloom));
  }
  for(let k=0;k<8;k++){let a0=k*PI/4+b*.18,r=21+8*sin(b*.8+k);oval(heroHand[0]+cos(a0)*r,heroHand[1]+sin(a0)*r*.7,2.1,2.1,'rgba(255,238,180,'+(.25+.45*bloom)+')',0)}
  // soft golden vignette rather than a dark frame
  g=a.createRadialGradient(475,260,190,475,260,610);g.addColorStop(.58,'rgba(55,24,17,0)');g.addColorStop(1,'rgba(35,15,16,.44)');a.fillStyle=g;a.fillRect(0,0,960,540);
}





asset('guKid',`<g stroke-width="4">
 <path fill="#2d6796" d="M-57 90L-49 20Q0 -1 47 20L56 92Z"/>
 <path fill="#141523" d="M-39 -29Q-83 -85 -86 -9L-48 -23M40 -26Q85 -84 86 -8L40 -19"/>
 <ellipse rx="55" ry="46" cy="-10" fill="#efad88"/>
 <path fill="#181a25" d="M-55 -6Q-60 -57 1 -60Q56 -56 55 -4Q23 -11 5 -46Q-9 -19 -55 -6"/>
 <path fill="#448aba" d="M0 54Q-66 62 -54 11L0 44L56 9Q57 61 0 54Z"/>
 </g>`)
function guPool(b){
 let sky=a.createLinearGradient(0,0,0,430)
 sky.addColorStop(0,'#b8b5bf');sky.addColorStop(.84,'#ffead2');sky.addColorStop(1,'#d5baa5')
 a.fillStyle=sky;a.fillRect(0,0,960,540)
 for(let i=0;i<16;i++){
 let x=i*65,y=117+sin(i*8)*39
 a.fillStyle='#998a8e40';a.fillRect(x,y,63,200)
 for(let k=0;k<4;k++)line('#fff1d844',6,x+10+k*14,y+16,x+10+k*14,y+42)
 }
 at(452,292,1,0,()=>{
 a.fillStyle='#b69f94';a.fill(new Path2D('M-111 16V-176H111V16H60V-54A60 60 0 0 0 -60 -54V16Z'))
 for(let y of [-176,-170,-146,-129,-60,6])line('#88777a',4,-115,y,-62,y, ...(y<-64?[115,y]:[-62,y]))
 for(let d of [-1,1])for(let x of [69,95,105])line('#e3ccba',3,d*x,-123,d*x,4)
 })
 for(let x of [58,143,636,830,925]){
 oval(x,158,72,93,'#a8956877');line('#665759',6,x,325,x+4,103)
 for(let k=0;k<13;k++)line('#67545799',2,x,239-k*9,x+sin(k*12+x)*53,150-k*6)
 }
 const cheer=ease((b-5.25)*2),cy=277-25*cheer-10*cheer*abs(sin(b*PI))
 at(261,cy,.83,0,()=>{
 pic('guKid',0,0,1)
 for(let d of [-1,1]){
 let x=d*(8+60*cheer),y=47-85*cheer
 line('#30648d',24,d*40,63,x,y);circle(x,y,10,'#efac86',2)
 if(b>3&&b<5.35){circle(19*d,-6,9,'#fff',1);circle(19*d+3,-4,5,K)}
 else line(K,4,25*d,-5,18*d,-9,11*d,-5)
 }
 oval(0,15,10+7*cheer,3+11*cheer,'#932431',2)
 })
 guHero(772,453,1,false,null,null,1-cl((b-1)*1.4))
 oval(144,469,486,151,'#554748',4);oval(144,443,486,137,'#cbb099',3)
 oval(130,445,428,110,'#4c4540',3);oval(130,460,414,101,'#437078',3)
 for(let k=0;k<15;k++){
 let t=(b*.4+k*.19)%1
 line('#fffbec66',3,40+sin(k)*17,23+360*t,35+sin(k)*33,85+342*t)
 }
 let hit=ease((b-1.6)/1.36),fly=cl((b-3)/2.25),splash=cl((b-5.25)/2.25)
 // The tip meets the coin exactly on beat three.
 let tipX=714-260*hit+275*ease((b-3.4)/2.7),tipY=430-113*hit-85*sin(fly*PI)+110*ease((b-4)/3)
 // Redraw the reaching arm above the stone rim.
 line('#111c28',34,729,188,691,233,648,246)
 let len=Math.hypot(tipX-648,tipY-246)
 at(648,246,len/205,Math.atan2(tipY-246,tipX-648),()=>{
 line('#c28551',7,-3,0,31,0);poly('#0c1920',2,24,0,43,-17,59,-9,184,-2,184,2,50,12,42,17);line('#cfcbc7',5,184,0,205,0)
 })
 oval(648,246,14,10,'#e59972',2)
 if(fly<1){
 let x=449-195*fly,y=313+119*fly-119*sin(PI*fly)
 oval(x,y,4+11*abs(cos(fly*15)),18,'#ffca43',3);line('#fff7af',3,x-2,y-11,x-2,y+4)
 }else{
 for(let j=0;j<3;j++){let r=max(0,splash-.16*j);a.beginPath();a.ellipse(254,432,128*r,29*r,0,0,tau);a.strokeStyle='#ffffffaa';a.lineWidth=3;a.stroke()}
 for(let k=-3;k<=3;k++)circle(254+k*28*splash,432-(95-abs(k)*14)*sin(PI*splash),5*(1-splash),F)
 }
}
function guSequence(b){
 const index=min(4,Math.floor(b/8)),local=b-index*8
 const actors=[guStreet,guPool,guTaxi,guStairs,guDate]
 const unit=min(W/960,H/540),zoom=soft?1:1+[.06,.04,.055,.13,.26][index]*ease(local/7)+.015*(1-b%1)**4
 const bg=a.createLinearGradient(0,0,0,H)
 bg.addColorStop(0,'#151923');bg.addColorStop(.52,index<3?'#687682':'#a56a40');bg.addColorStop(1,'#111726')
 a.fillStyle=bg;a.fillRect(0,0,W,H)
 for(let k=0;k<72;k++){
 let x=(k*151)%W,y=(k*97+b*49)%H
 line('#e4d9be35',1.4,x,y,x-6,y+16)
 }
 const top=(H-540*unit)/2
 a.save();a.beginPath();a.rect(0,top,W,540*unit);a.clip()
 at(W/2,H/2,unit*zoom,0,()=>{a.translate(-480,-270+max(0,zoom-1)*155);actors[index](local)})
 a.restore()
 if(tall){
 label('雨 伞 绅 士',W/2,top*.65,min(36,W*.072),'#ffe2ab',0)
 label(['脚下当心','愿望入水','解开领带','这边请','并肩'][index],W/2,H-top*.76,min(21,W*.046),F)
 }
 if(!soft&&index&&local<.45){a.fillStyle='rgba(35,24,28,'+(.6*(1-local/.45))+')';a.fillRect(0,0,W,H)}
 hud(b,(1-b%1)**4,auto?cuePower(b):cl(1-(b-hit)*2.4))
}


// Each wipe closes over the outgoing frame and opens over the next live shot.
const featureWipes=new Set(['montagem','funkmira','anthem','pipa','storm','gentle'])
function featureWipe(id,coverage){
 if(coverage<=0)return
 a.save()
 const q=cl(coverage),t=q*q*(3-2*q),r=Math.hypot(W,H)*.5
 a.translate(W/2,H/2)
 if(soft){
   a.globalAlpha=t;a.fillStyle=K;a.fillRect(-r,-r,r*2,r*2)
 }else if(id==='gentle'){
   // Overhead canopy. The eight fabric panels spread from a brass ferrule.
   a.rotate(-.65*t)
   const radius=r*1.22*t
   for(let k=0;k<8;k++){
     a.rotate(PI/4)
     let g=a.createRadialGradient(0,0,0,0,0,max(1,radius))
     g.addColorStop(0,'#f26050');g.addColorStop(.73,k%2?'#932338':'#b92d45');g.addColorStop(1,'#541228')
     a.beginPath();a.moveTo(0,0);a.lineTo(radius,0);a.quadraticCurveTo(radius*.76,radius*.315,radius*.7072,radius*.7072);a.closePath()
     a.fillStyle=g;a.fill();a.strokeStyle='#511d32';a.lineWidth=2;a.stroke()
     line('#ffb485',1,0,0,radius,0)
   }
   circle(0,0,14*t,'#ffc77a',3)
 }else if(id==='montagem'){
   // Staggered neon streaks cross the night street.
   a.rotate(-.34)
   const h=r/5
   for(let j=-5;j<5;j++){
     let edge=-r+2*r*cl(1.35*t-.35*((j+5)*7%10)/9)
     a.fillStyle=j%2?'#111028':'#21183c'
     a.fillRect(-r,j*h,edge+r,h+1)
     for(let k=0;k<3;k++)line(['#e14b99','#7357fc','#50f2ff'][k],(3-k)*3,edge-11*k,j*h,edge-11*k,(j+1)*h)
   }
 }else if(id==='funkmira'){
   // Rotating lens iris with an illuminated focus ring.
   const radius=(1-t)*r
   a.fillStyle='#081729';a.beginPath();a.rect(-r,-r,2*r,2*r);a.arc(0,0,radius,0,tau);a.fill('evenodd')
   a.rotate(t*1.3)
   for(let j=0;j<12;j++){
     a.rotate(PI/6)
     line('#27425c',3,radius,0,r,r*.52)
     line('#a7ebed',3,radius+4,0,radius+(j%3?14:31),0)
   }
   a.beginPath();a.arc(0,0,radius,0,tau);a.strokeStyle='#f8d29b';a.lineWidth=3;a.stroke()
 }else if(id==='anthem'){
   // Two sliding showroom doors with reflections.
   for(let d of [-1,1])at(0,0,d,0,()=>{
     let x=W*(.5-.51*t)
     const glass=a.createLinearGradient(x,0,x+W*.5,0)
     glass.addColorStop(0,'#eaf7ff');glass.addColorStop(.56,'#bad4e6');glass.addColorStop(1,'#fbf9ed')
     a.fillStyle=glass;a.fillRect(x,-r,W*.55,2*r)
     a.beginPath();a.rect(x,-r,W*.55,2*r);a.clip()
     line('#ffffff94',W*.075,x+W*.46,-r,x-W*.15,r)
     line('#faffff',6,x+W*.38,-r,x-W*.23,r)
     line('#495872',5,x+3,-r,x+3,r)
     line('#243348',9,x+25,-H*.09,x+25,H*.09)
     line('#ffce86',2,x+22,-H*.09,x+22,H*.09)
   },1)
 }else if(id==='pipa'){
   a.rotate(-.47)
   let x=(1-t)*r
   for(let d of [-1,1])at(0,0,d,0,()=>{
     a.fillStyle='#351523';a.fillRect(x-1,-r,r+1,2*r)
     for(let k=0;k<5;k++){
       let u=x+10+k*15
       a.beginPath();a.moveTo(u,-r);a.quadraticCurveTo(u+sin(19*t+k)*32,0,u,r)
       a.strokeStyle=k%2?'#bb5824':'#ffd582';a.lineWidth=k===0?5:2;a.stroke()
     }
   },1)
 }else if(id==='storm'){
   for(let d of [-1,1])at(0,0,d,0,()=>{
     const edge=W*(.5-.51*t)
     for(let k=0;k<11;k++){
       let w=W/20,x=edge+k*w,g=a.createLinearGradient(x,0,x+w,0)
       g.addColorStop(0,'#080915');g.addColorStop(.5,'#383649');g.addColorStop(1,'#10101a')
       a.fillStyle=g;a.fillRect(x,-r,w+1,2*r)
     }
     line('#c7b288',3,edge+4,-r,edge+4,r)
   },1)
 }
 a.restore()
}
function update(){
 const current=i, tr=tracks[i], id=tr.id, sec=clock.time()/1000
 playScene()
 if(current!==i||mode!=='run')return
 const nextId=tracks[gpNext]?.id,prev=tracks[gpPrevious]?.id
 const remain=(tr.beatDelaySec||0)+limit*60/tr.bpm+(id==='zhuan'?1:0)-sec
 const open=featureWipes.has(id)?id:(prev==='gentle'||prev==='storm'||prev==='pipa'?prev:null)
 if(open)featureWipe(open,1-sec/(id==='storm'?1.55:open==='pipa'||open==='storm'||(open==='gentle'&&id!=='gentle')?.53:.94))
 if(filmScenes[id]){
   const distance=beat()-16
   featureWipe(id,1-abs(distance)/1.12)
 }
 if(featureWipes.has(nextId))featureWipe(nextId,1-remain/.7)
 else if(id==='gentle'||id==='storm'||id==='pipa')featureWipe(id,1-remain/.64)
}


const monthNames=['疯狂的鸽子','雪山救狐狸','唐嘉祺摇','误闯天家','来杯好茶摇一摇','背手负鼠','中国人能飞','梦的翅膀','专升本','雨伞绅士','司凤版雨爱','这一年，有你']
const [jan,feb,mar]=spring
const mount=['mount','弥渡山歌','#8bdfb6'],bass=['bass','重低音炮','#ff9566'],choir=['chorus','山歌大合唱','#9ad9ff']
const discAct=['vinylMix','PHONK','#bdacff'],winterAct=['snowflake','弗雷尔卓德','#93cdff']
const layouts={
 pigeon:jan,midu:[mount,choir,discAct,jan[0],mount],
 jingwei:[feb[0],feb[1],['ice','冰刀滑雪','#a3ddff'],feb[1]],
 yongchun:[feb[2],feb[3],aprilActs[2]],
 montagem:[mar[0],mar[1]],
 funkmira:[mar[4],mar[2],mar[3]],
 jiahao:aprilActs.slice(0,2).concat(extraActs.jiahao.slice(1,2)),
 tea:[extraActs.tea[0],extraActs.tea[1],extraActs.tea[0]],
 rainlove:[...extraActs.rainlove.slice(0,2),extraActs.october[0],...extraActs.rainlove.slice(2)],
 five20:[...extraActs.five20.slice(0,2),extraActs.october[3],...extraActs.five20.slice(2)],
 gentle:[['gentle','雨伞绅士','#ab2831']],
 pipa:[['pipa','琵琶曲 DJ','#e6b05c']],
 storm:[['storm','STORM','#303039']],
 freyr:[winterAct,['chatEnd','懂你意思','#ffd17c'],['endBird','还记得吗','#63ded3']],
 call:[jan[0]]
}
const omit=new Set(['loleiGraduationCourt','anthemBeachStage','wingsSeaTrain','wingsEclipse','octoberDualSource'])
const acts=tracks.map(tr=>(layouts[tr.id]||extraActs[tr.id]).filter(([id])=>!omit.has(id)))
const memories=[jan[0],feb[1],mar[0],acts[7][0],acts[8][0],acts[9][0],acts[11][0],acts[12][2],acts[14][2],acts[16][0],['flashDuo','闪身步 × 狗熊哆嗦毛','#ffbc6b'],winterAct]
asset('yrmic',mic)
for(let key of ['vinyl','choir','snow','chat','dash'])asset('yr'+key,prop(key))
function bonusShot(id,t,l,b,dx,kick,amp,rank){
 let v=sin(l*PI),p=max(kick,amp),u=abs(v)
 switch(id){
 case 'mount':case 'chorus':
 for(let d of [-1,1]){
 at(d*dx*.64,24,.95,0,()=>{poly('#4ab698',6,-190,103,-23,-139,164,102);poly(F,5,-73,-65,-23,-139,31,-68,-4,-84,-25,-60,-45,-84)})
 label('♪',d*dx*.8,-97+44*v*d,66+18*p,Y,6,d*.3)
 }
 if(id==='chorus')pic('yrchoir',0,25-34*u,1+.14*p,.13*v)
 else{pigeon(-25,15,.8,.12*v,p,23*u,1,l);pic('yrmic',103,19,.72,.28)}
 break
 case 'bass':
 for(let d of [-1,1])at(d*dx*.55,0,tall?.76:1,-.13*d,()=>{
 plate(0,0,212,296,K);for(let y of [-87,47]){circle(0,y,y<0?44:79,F);circle(0,y,(y<0?24:48)+19*p,P,9);circle(0,y,19,Y,5)}
 })
 break
 case 'vinylMix':pic('yrvinyl',0,4-20*u,1.17+.2*p,.24*v);break
 case 'ice':line(F,12,-320,115,320,115);pic('yrdash',dx*1.8*(t-.5),-6-35*u,1.02,.22*v);break
 case 'snowflake':for(let k=0;k<17;k++)circle((k*89%660)-330,(k*131+45*l)%410-205,5,F);pic('yrsnow',0,0,1.22+.1*p,l*.23);break
 case 'chatEnd':pic('yrchat',0,0,1.15+.13*p,.08*v);break
 case 'endBird':pigeon(0,0,1,.09*v,p,9*u,1,l);break
 default:extraShot(id,t,l,b,dx,kick,amp,rank)
 }
}
const charts=tracks.map((tr,n)=>{
 let arr=baseCharts[[0,1,1,0,2,1,0,2,1,2,0,1,0,2,2,1,0,1,2,0,1][n]]
 if(tr.id==="gentle")return [2,3,4,5.5,6,8,10,11,12,13.25,14,16,17,18,19,20,21.5,22,24,26,27,28,30,32,34,36,38]
 if(n===5)return [2,2.5,3.5,4,5,6.5,7.5,8,9,10.5,11.5,12,13,14,14.5,15,...arr.filter(x=>x>=16)]
 if(n===4)return [...arr.filter(x=>x<4),...Array.from({length:12},(_,k)=>k+4),...arr.filter(x=>x>=16)]
 if(n>=6&&n<19){
 let notes=[]
 for(let bar=0;bar<8;bar++){
 let pattern=baseCharts[(n+bar*(n%2+1)+Math.floor(bar/3))%3]
 notes.push(...pattern.filter(x=>Math.floor(x/4)===bar))
 }
 return notes
 }
 return n===1?arr.concat(baseCharts[2].map(x=>32+x)):arr
})
let photo=null
let cuts=[],showMonth=true,intro=false,visited=new Set(),heard=new Set(),lastTime=0
function monthEnd(){return i<20&&tracks[i].month!==tracks[i+1].month}
function ui(){
 let home=mode==='cover',play=mode==='run'
 $('logo').hidden=$('actions').hidden=$('list').hidden=!home
 $('yearShare').hidden=mode!=='end'
 $('last').hidden=mode!=='last'
 $('track').hidden=$('pause').hidden=!play
 $('next').hidden=!play||i===20
 $('next').textContent='下一首'
 $('track').textContent=tracks[i].month+' 月 / '+songs[i]
 $('modal').hidden=!['paused','error'].includes(mode)
}

const stepCues=[.4,3.4]
function flashTime(local){return stepCues.findLast(x=>x<=local)??-1}
const filmScenes={montagem:tangScene,funkmira:liuScene,anthem:douScene}
function init(direct=false){
 hits.clear();checked=combo=level=0;attempt=hit=-10;locked=false;mode='run'
 showMonth=direct||!i||tracks[i].month!==tracks[i-1].month
 let tr=tracks[i],n=acts[i].length
 limit=tr.id==='gentle'?40:i===1?(tr.fixedSeconds-tr.beatDelaySec)*tr.bpm/60:i===19?10.2*tr.bpm/60:auto?24:32
 cuts=Array.from({length:n+1},(_,k)=>k===n?min(24,limit):Math.round(k*min(24,limit)/n/2)*2)
 if(tr.month===11)cuts=[0,4,8,14,20,24]
 if(i===1)cuts=[0,6,12,18,24,limit]
 else {
 if(filmScenes[tr.id])cuts=n===2?[0,16,24]:[0,16,20,24]
 if(limit>24)cuts.push(28,32)
 }
 ui()
 if(document.hidden)toggle()
}
let start, toggle
function dialog(type){
 mode=type
 let p=type==='paused',e=type==='error'
 if(p)clock.pause(true);else{token++;clock.reset()}
 if(type==='end'){openAnnual();ui();return}
 $('heading').textContent=p?'暂停一下':'原片加载超时'
 $('summary').textContent=e?'请检查网络后重试':visited.size+' 个月 · '+heard.size+' 段音乐'+(' · 命中 '+score+' 拍 · 最高连击 ×'+best)
 $('resume').textContent=p?'开始':'重试';ui()
}
function home(){recapLayer=null;token++;clock.reset();mode='cover';i=0;ui()}
function next(){if(mode==='run'&&!gpEndless&&i<20)start(i+1,auto,false)}
function beat(){return (clock.time()/1000-(tracks[i].beatDelaySec||0))*bpm[i]/60}
function settle(b){
 let notes=charts[i]
 while(checked<notes.length&&notes[checked]+windowB<b){
 if(!hits.has(notes[checked]))combo=0
 checked++
 }
}
function tap(){
 if(mode==='last'){clock.reset();lastTime=performance.now();mode='wish';ui();return}
 if(mode!=='run'||auto||i===20)return
 let b=beat()
 if(b<1.7||b-attempt<.17)return
 settle(b)
 let n=charts[i].find(x=>x<limit&&abs(x-b)<=windowB)
 if(n!=null&&hits.has(n))return
 attempt=b;good=n!=null
 if(good){hits.add(n);hit=b;score++;combo++;best=max(best,combo);level=max(level,combo>=8?2:combo>=4?1:0)}
 else combo=0
}
// 回顾页先合成整帧，再交给主画布，局部绘制失败不能留下半帧或污染后续月份。
let recapLayer=null, recapFailure=null
function renderRecap(sec){
 const screen=a
 const scale=min(cv.width/W,cv.height/H,1920/max(W,H))
 const width=Math.ceil(W*scale),height=Math.ceil(H*scale)
 if(!recapLayer||recapLayer.width!==width||recapLayer.height!==height){
  recapLayer=document.createElement('canvas')
  recapLayer.width=width;recapLayer.height=height
 }
 const layer=recapLayer
 try{
  a=layer.getContext('2d')
  a.setTransform(scale,0,0,scale,0,0)
  december(sec)
  if(a.isContextLost?.())throw Error('回顾画布失效')
  screen.drawImage(layer,0,0,W,H)
  recapFailure=null
 }catch(error){
  recapLayer=null
  const month=max(0,min(11,Math.floor((sec-decScene.monthStart)/decScene.monthLen)))
  if(recapFailure!==month)console.warn('回顾绘制异常',month+1,error)
  recapFailure=month
  a=screen
  const [,title,color]=memories[month]
  a.fillStyle=color;a.fillRect(0,0,W,H)
  label((month+1)+' 月',W/2,H*.30,min(W*.07,H*.09),F,5)
  label(title,W/2,H*.53,min(W*.065,H*.10),Y,6)
 }finally{a=screen}
}
function playScene(){
 let sec=clock.time()/1000,b=beat(),tr=tracks[i]
 if(sec>.55){heard.add(i);visited.add(tr.month)}
 if(i===20){
 if(!photo&&sec>=48){renderRecap(49);photo=cv.toDataURL('image/png')}
 renderRecap(min(sec,65.2))
 if(sec>=65.2){recapLayer=null;mode='last';ui()}
 return
 }
 if((tr.id==='montagem'||tr.id==='funkmira')&&b<0){
   filmScenes[tr.id](b)
   if(showMonth&&sec>=.84)calendar((sec-.84)*2)
   return
 }
 if(tr.id==='montagem'||tr.id==='funkmira')showMonth=false
 intro=tr.id==="storm"&&b<0
 if(intro){stormStage(sec,b);if(showMonth&&sec<.95)calendar(sec*2.1);return}
 b=max(0,b);settle(b)
 if(mode!=='run')return
 if(!auto&&!locked&&tr.kind==='normal'&&b>=15&&b<24){
 let count=charts[i].filter(x=>x<15).length
 if(charts[i].slice(max(0,checked-count),checked).filter(x=>hits.has(x)).length>=Math.ceil(count*.75)){
 locked=true;if(b<16){limit=24;cuts=cuts.filter(x=>x<=24)}level=2
 }
 }
 const tail=tr.id==='zhuan'?1:0
 const end=(tr.beatDelaySec||0)+limit*60/tr.bpm+tail
 if(sec>=end)return gpAdvance()
 if(tr.id==='storm')return stormStage(sec,b)
 if(tr.id==='gentle')return guSequence(b)
 if(tr.id==='pipa')return pipaScene(b)
 if(filmScenes[tr.id]&&b<16){
 a.save()
 filmScenes[tr.id](b)
 a.restore()
 return hud(b,(1-b%1)**4,auto?cuePower(b):cl(1-(b-hit)*2.4))
 }
 scene(min(b,limit-(tail?.95:.001)))
}
function wish(t){
 a.fillStyle='#191729';a.fillRect(0,0,W,H)
 at(W/2,H*.45,min(W/450,H/600),0,()=>{
 for(let n=0;n<36;n++){let r=30+ease(t-.47)*(106+n*11);sparkle(r*cos(n*2.4),r*sin(n*2.4),.32+.18*sin(n+t),t,n%2?Y:P)}
 label(t<.5?'2026':'2027',0,-47,125,t<.5?F:Y,5)
 circle(0,-290+280*cl(t*2)**2-65*abs(sin(8*max(0,t-.5)))*Math.exp(-3*max(0,t-.5)),14,P)
 if(t>.6){label('明 年 见',0,62,48,F);pigeon(0,169,.37,.1*sin(t*4),0)}
 })
 if(t>3.3)dialog('end')
}
function frame(t){
 // 单帧绘制错误不能中止后续月份和结算页。
 requestAnimationFrame(frame)
 a.lineJoin=a.lineCap='round'
 if(mode==='cover')cover(soft?0:t*.0016)
 else if(mode==='run')update()
 else if(mode==='wish')wish((t-lastTime)/1000)
 
}
$('go').onclick=()=>start(0)
$('choose').onclick=()=>$('catalog').showModal()
$('close').onclick=()=>$('catalog').close()
tracks.forEach((tr,k)=>{
 let el=document.createElement('button')
 el.innerHTML='<b>'+tr.month+' 月</b>'+tr.title
 el.onclick=()=>{$('catalog').close();start(k)}
 $('tracks').append(el)
})
$('winter').onclick=()=>start(19)
$('last').onclick=tap
$('next').onclick=next
$('again').onclick=()=>{if(!gpEndless)start(i,false,false)}
document.addEventListener('pointerdown',e=>{
 if(e.button===0&&(e.target===cv||e.target===document.body||e.target===document.documentElement))tap()
})
addEventListener('keydown',e=>{
 if(e.repeat||document.querySelector('dialog[open]'))return
 if(e.code==='Space'){e.preventDefault();if(mode==='cover'){if(e.target.closest('button'))e.target.click();else start(0)}else if(mode==='paused')toggle();else tap()}
 if(['Escape','KeyP'].includes(e.code))toggle()
})
document.onvisibilitychange=()=>{if(document.hidden&&mode==='run')toggle();else if(mode==='last')clock.pause(document.hidden)}
addEventListener('resize',ui);ui();requestAnimationFrame(frame)



let gpSoundOn=true,gpShareQrUrl='',gpNext=-1,gpPrevious=-1,gpBag=[]
function gpDrawNext(){
 if(!gpEndless)return i+1<tracks.length?i+1:-1
 if(!gpBag.length){
  gpBag=Array.from({length:GP_ENDLESS_LAST+1},(_,n)=>n)
  if(!gpEndlessCleared)gpBag.shift()
 }
 const choices=gpBag.filter(n=>n!==i)
 const chosen=choices[Math.floor(Math.random()*choices.length)]
 gpBag.splice(gpBag.indexOf(chosen),1)
 return chosen
}
function gpMediaStop(){stormCrowd=null;GPMedia.stop()}
function gpStart(k,unused=false,reset=true){
 gpEndless=gpEndlessRequested
 gpEndlessRequested=gpEndlessLive=false
 gpEndlessResult=gpRankState=null
 gpShareAttempt++
 gpBag=[];gpPrevious=-1;gpEndlessCleared=0
 auto=false
 i=gpEndless?0:k
 if(reset||gpEndless){photo=null;score=best=combo=level=0;visited.clear();heard.clear()}
 gpNext=gpDrawNext()
 return gpLoad(false,reset)
}
function gpAdvance(){
 if(gpEndless)gpEndlessCleared++
 gpPrevious=i
 i=gpNext
 gpNext=gpDrawNext()
 return gpLoad(false,false)
}
function gpCurtain(text){
 $('cue').textContent=text
 $('cueSong').textContent=songs[i]
 $('loadTools').hidden=true
}
async function gpLoad(resuming,direct){
 const id=++token
 if(tracks[i].id!=='storm')stormCrowd=null
 if(!resuming)clock.reset()
 else clock.pause(true)
 mode='load'
 gpCurtain(resuming?'继续这一拍':'准备开拍')
 gpUI()
 const ready=await GPMedia.playTrack(i,clock.time()/1000,!gpSoundOn)
 if(id!==token)return
 if(document.hidden||!ready){
  GPMedia.pause()
  gpCurtain(navigator.onLine?'原片未就绪':'网络已断开')
  $('loadTools').hidden=false
  $('retryVideo').onclick=()=>gpLoad(resuming,direct)
  return
 }
 GPMedia.preload(gpNext)
 if(!resuming){
  const carry=combo,rank=level
  gpEndlessLive=gpEndless
  gpBaseInit(direct)
  if(gpEndless){
   combo=carry;level=rank
   showMonth=gpPrevious<0||tracks[gpPrevious].month!==tracks[i].month
  }
 }else mode='run'
 if(document.hidden&&mode==='run')return gpDialog('paused')
 if(mode==='run')clock.pause(false)
 gpUI()
}
function gpDialog(type){
 ++token
 if(type==='paused')GPMedia.pause()
 else gpMediaStop()
 gpBaseDialog(type)
 if(type==='end')$('copyYear').textContent='复制游戏链接'
 gpUI()
}
async function gpToggle(){
 if(mode==='run')return gpDialog('paused')
 if(mode!=='paused')return
 const id=++token
 mode='countdown';gpUI()
 for(let n=3;n>0;n--){
  gpCurtain(n)
  await gpSleep(1000)
  if(id!==token)return
 }
 return gpLoad(true,false)
}
function gpHome(){
 gpEndlessRequested=gpEndless=gpEndlessLive=false
 gpEndlessResult=gpRankState=null
 gpShareAttempt++
 gpMediaStop()
 gpBaseHome()
 GPMedia.home()
 gpRefreshCoverBest()
}
function gpUI(){
 gpBaseUi()
 const active=gpEndless&&gpEndlessLive&&mode==='run'
 $('endlessHud').hidden=!active
 $('mediaDock').hidden=mode!=='run'&&mode!=='load'
 $('mediaDock').inert=mode!=='run'
 $('curtain').hidden=mode!=='load'&&mode!=='countdown'
 $('again').hidden=gpEndless||mode==='end'
 if(active){
  gpLiveHud()
  $('next').hidden=true
  $('track').textContent='∞ 第 '+(gpEndlessCleared+1)+' 首 · '+songs[i]
 }
 $('endlessShare').hidden=mode!=='endlessEnd'
 $('mute').textContent=gpSoundOn?'♫ 有声':'已静音'
 document.body.dataset.mode=mode
}
function gpToggleSound(){
 gpSoundOn=!gpSoundOn
 if(mode==='run')return gpLoad(true,false)
 gpUI()
}
async function gpYearLink(){
 if(gpInToyHost()){
  try{
   const data=await gpWithTimeout(window.toy.getQrCode({path:'index.html',size:360}),8000)
   if(/^https?:\/\//.test(data?.url))return data.url
  }catch{}
 }
 return gpPublicPageUrl()
}
$('mediaDock').onclick=e=>{
 if(mode!=='run'){e.preventDefault();return}
 gpDialog('paused')
}
$('leaveVideo').onclick=gpHome
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&mode==='cover')GPMedia.home()
 if(document.hidden&&mode==='countdown')gpDialog('paused')
 if(document.hidden&&mode==='load')GPMedia.pause()
 if(document.hidden&&mode==='last')gpMediaStop()
})

window.addEventListener('offline',()=>{
 if(mode==='run')gpDialog('paused')
 else if(mode==='load')GPMedia.pause()
 else if(mode==='cover')gpMediaStop()
})
window.addEventListener('online',()=>{if(mode==='cover')GPMedia.home()})


/* ═══════════════════════════════════════════════════════════════════════
 * 梗拍！2026 · 无尽模式 / 关注验证 / 无尽榜 / 结算分享存图与复制链接
 *
 * 分工：
 *   · playback.js：曲目随机顺序、轮次切换、加载幕、播放器与暂停恢复；
 *   · 本文件只处理无尽判定、入口关注验证、排名入口、结算分享/存图/复制链接；
 *   · 所有 B 站交互均以官方 toy-sdk.js 的当前 API 为准，本地自动降级。
 * ═══════════════════════════════════════════════════════════════════════ */

const gpBaseInit=init,gpBaseDialog=dialog,gpBaseHome=home,gpBaseUi=ui
const gpBaseSettle=settle,gpBaseTap=tap

const GP_ENDLESS_LAST=19
const GP_BOARD=1
const GP_LOCAL_KEY='gengpai.endless.history.v2'
const GP_BEST_KEY='gengpai.endless.best.v1'
const GP_SHORT_NAMES=['疯狂的鸽子','弥渡山歌','精卫 DJ','咏春 DJ','MONTAGEM','FUNK NA MIRA','拿破仑','威龙嘉豪','来杯好茶','落泪 DJ','中国人能飞','爱的主打歌','梦的翅膀','琵琶曲 DJ','专升本','STORM','雨伞绅士','司凤版雨爱','司凤版5:20AM','弗雷尔卓德']

let gpEndlessRequested=false,gpEndless=false,gpEndlessLive=false,gpEndlessCleared=0
let gpEndlessResult=null,gpEndlessAttempt=0,gpShareAttempt=0,gpRankState=null
let gpFollowBusy=0,gpFollowSerial=0,gpRankModalToken=0

/* ───────────────────────────── 通用小工具 ───────────────────────────────── */
function gpEl(id){return document.getElementById(id)}
function gpSleep(ms){return new Promise(resolve=>setTimeout(resolve,ms))}
function gpWithTimeout(promise,ms){
 return new Promise((resolve,reject)=>{
  let done=false
  const timer=setTimeout(()=>{
   if(done)return
   done=true
   const err=new Error('Toy request timed out')
   err.type='timeout'
   reject(err)
  },ms)
  Promise.resolve(promise).then(value=>{
   if(done)return
   done=true;clearTimeout(timer);resolve(value)
  },err=>{
   if(done)return
   done=true;clearTimeout(timer);reject(err)
  })
 })
}
function gpErrorType(err){
 if(!err)return ''
 return String(err.type||err.name||'')
}
function gpCopyText(text){
 return (async()=>{
  try{
   if(navigator.clipboard&&window.isSecureContext){
    await navigator.clipboard.writeText(text)
    return true
   }
  }catch(e){}
  try{
   const ta=document.createElement('textarea')
   ta.value=text;ta.setAttribute('readonly','')
   ta.style.cssText='position:fixed;left:-9999px;top:0;opacity:0'
   document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,text.length)
   const ok=document.execCommand('copy')
   ta.remove();return ok
  }catch(e){return false}
 })()
}

/* ───────────────────────────── 本地战绩 ─────────────────────────────────── */
function gpReadBest(){
 try{
  const n=Number(localStorage.getItem(GP_BEST_KEY))
  return Number.isFinite(n)&&n>0?Math.floor(n):0
 }catch(e){return 0}
}
function gpReadHistory(){
 try{
  const arr=JSON.parse(localStorage.getItem(GP_LOCAL_KEY)||'[]')
  if(!Array.isArray(arr))return []
  return arr.filter(x=>x&&Number.isFinite(Number(x.score))).map(x=>({
   score:Math.max(0,Math.floor(Number(x.score))),at:Number(x.at)||0
  }))
 }catch(e){return []}
}
function gpRecordLocal(result){
 const old=gpReadBest()
 result.isNew=result.score>0&&result.score>old
 result.localBest=Math.max(old,result.score)
 try{if(result.localBest>0)localStorage.setItem(GP_BEST_KEY,String(result.localBest))}catch(e){}
 const hist=gpReadHistory()
 hist.push({score:result.score,at:result.at})
 hist.sort((a,b)=>b.score-a.score||b.at-a.at)
 try{localStorage.setItem(GP_LOCAL_KEY,JSON.stringify(hist.slice(0,20)))}catch(e){}
 gpRefreshCoverBest()
}
function gpRefreshCoverBest(){
 const el=gpEl('endlessBest');if(!el)return
 const best=gpReadBest()
 el.hidden=!(best>0)
 el.textContent=best>0?'最佳 '+best+' 拍':''
}

/* ───────────────────────────── 无尽判定 ─────────────────────────────────── */
function gpLiveHud(){
 const s=gpEl('endlessLiveScore'),c=gpEl('endlessLiveCombo')
 if(s)s.textContent=String(score)
 if(c)c.textContent='×'+combo
}
function gpEndlessFail(reason){
 if(!gpEndless||!gpEndlessLive||mode!=='run')return
 gpEndlessLive=false
 const result={attempt:++gpEndlessAttempt,score:Math.max(0,Math.floor(score)),combo:Math.max(0,Math.floor(best)),cleared:gpEndlessCleared,stopped:i,reason:reason||'miss',at:Date.now()}
 gpEndlessResult=result
 mode='endlessEnd'
 clock.reset()
 gpMediaStop()
 gpRecordLocal(result)
 gpOpenShare(result)
 gpUI()
}
function gpSettle(b){
 if(!(gpEndless&&gpEndlessLive)||mode!=='run')return gpBaseSettle(b)
 const notes=charts[i]
 while(checked<notes.length&&notes[checked]<limit&&notes[checked]+windowB<b){
  if(!hits.has(notes[checked])){combo=0;gpEndlessFail('miss');return}
  checked++
 }
}
function gpTap(){
 if(mode==='last'){gpMediaStop();return gpBaseTap()}
 if(mode!=='run'||auto||i===20)return
 if(!gpEndless)return gpBaseTap()
 if(!gpEndlessLive)return
 const b=beat()
 if(b<1.7||b-attempt<.17)return
 settle(b)
 if(mode!=='run'||!gpEndlessLive)return
 const n=charts[i].find(x=>x<limit&&!hits.has(x)&&abs(x-b)<=windowB)
 attempt=b
 if(n==null){good=false;combo=0;gpEndlessFail('empty');return}
 good=true;hits.add(n);hit=b;score++;combo++;best=max(best,combo)
 level=max(level,combo>=8?2:combo>=4?1:0)
 gpLiveHud()
}


/* ───────────────────────────── B 站 Toy 适配 ────────────────────────────── */
function gpToy(){const toy=window.toy;return toy&&typeof toy==='object'?toy:null}
function gpInToyHost(){
 const host=location.hostname.toLowerCase(),path=location.pathname
 if(/(^|\.)bilibilitoy\.com$/.test(host))return true
 return /(^|\.)bilibili\.com$/.test(host)&&path.indexOf('/toy/')===0&&path.indexOf('/toy/preview')!==0
}
async function gpWaitToy(){
 for(let n=0;n<40;n++){
  const toy=gpToy();if(toy)return toy
  if(n===0&&!gpInToyHost())return null
  await gpSleep(100)
 }
 return gpToy()
}
function gpPublicPageUrl(){
 if(!/^https?:$/.test(location.protocol))return ''
 if(location.pathname.startsWith('/toy/preview'))return ''
 return location.origin+location.pathname.replace(/\/$/,'/index.html')
}
let gpCoolUntil=0,gpBackoff=0
function gpToyErrorText(err,fallback){
 if(Number(err?.code)===307044){
  gpBackoff=Math.min(60000,gpBackoff?gpBackoff*2:3000)
  gpCoolUntil=Date.now()+gpBackoff
  return '请求过于频繁，请稍后重试。'
 }
 const type=gpErrorType(err),code=err&&err.code
 if(type==='not_logged_in'||type==='unauthorized'||code===-101)return '请先登录 B 站，再刷新榜单或提交成绩。'
 if(type==='user_denied'||type==='denied'||type==='permission_denied'||type==='NotAllowedError')return '未授权榜单所需信息，本次操作未完成。'
 if(type==='unsupported'||code===1001)return '当前容器版本暂不支持此 Toy 能力，请更新 B 站 App 后再试。'
 if(type==='timeout')return 'Toy 服务响应超时，请稍后重试。'
 if(type==='network_error'||type==='http_error')return '网络开小差了，请稍后重试。'
 if(type==='unavailable'||type==='toy_context_unavailable')return 'Toy 服务暂时不可用，请稍后重试。'
 if(type==='no_permission')return '此 Toy 暂未开通排行榜权限。'
 if(type==='invalid_param')return '请求参数未被 Toy 接受，请更新页面后重试。'
 return fallback||'Toy 服务暂时不可用，请稍后重试。'
}
function gpTemporarilyRetryable(err){
 const type=gpErrorType(err)
 return !['not_logged_in','unauthorized','user_denied','denied','permission_denied','NotAllowedError','unsupported','no_permission','invalid_param'].includes(type)
}
function gpToyDataErrorText(status){
 if(status==='unauthorized')return '请先登录 B 站账号。'
 if(status==='denied')return '未同意 Toy 所需授权，请重新验证。'
 if(status==='unsupported')return '请打开 B 站 App 进入当前 Toy 后再试。'
 if(status==='unavailable'||status==='toy_context_unavailable')return 'Toy 服务暂时不可用，请稍后重试。'
 return '关注状态验证未通过，请稍后重试。'
}function gpSetShareNote(text,ok){
 const el=$('endlessShareNote')
 el.textContent=text||''
 el.classList.toggle('is-ok',ok===true)
}
function gpRenderResult(result){
 const scoreEl=$('endlessScore')
 scoreEl.textContent=String(result.score)
 scoreEl.classList.toggle('is-long',String(result.score).length>=4)
 scoreEl.classList.toggle('is-very-long',String(result.score).length>=5)
 $('endlessCombo').textContent='×'+result.combo
 $('endlessCleared').textContent=result.cleared+' 首'
 $('endlessStopped').textContent=GP_SHORT_NAMES[result.stopped]||(tracks[result.stopped]?tracks[result.stopped].title:'—')
 $('endlessStopped').title=tracks[result.stopped]?tracks[result.stopped].title:''
 const rec=$('endlessRecord')
 rec.classList.toggle('is-new',!!result.isNew)
 rec.textContent=result.isNew?'新纪录！个人最佳 '+result.localBest+' 拍':'个人最佳 '+result.localBest+' 拍'
}
function gpResetRankView(){
 $('rankBadge').textContent='连接中'
 $('rankMeta').textContent=''
 $('rankRetry').hidden=true
 const me=$('rankMe');me.className='rank-me';me.textContent='正在同步我的名次…'
 const list=$('rankList');list.replaceChildren()
 const li=document.createElement('li');li.className='rank-empty is-loading';li.textContent='正在连接排行榜…';list.appendChild(li)
}
function gpOpenShare(result){
 gpShareAttempt++
 const attempt=gpShareAttempt
 gpShareQrUrl=''
 gpRenderResult(result)
 gpSetShareNote(result.reason==='empty'?'这拍落空了，下一局把它拍回来。':'只差这一拍，下一局补回来。',false)
 gpResetRankView()
 $('shareQr').removeAttribute('src');$('qrBadge').textContent='生成中';$('qrCaption').textContent='正在生成二维码…'
 const overlay=$('endlessShare');overlay.hidden=false;overlay.scrollTop=0
 setTimeout(()=>{if(mode==='endlessEnd'&&attempt===gpShareAttempt)$('endlessAgain').focus({preventScroll:true})},60)
 gpLoadQr(result,attempt)
 gpStartLeaderboard(result,attempt)
}
function gpSharePath(result){
 return 'index.html?from=endless&score='+result.score+'&combo='+result.combo
}
function gpLocalShareUrl(result){
 const base=gpPublicPageUrl()
 if(base)return base+'?from=endless&score='+result.score+'&combo='+result.combo
 return '梗拍！2026 · 无尽模式｜我拍到了 '+result.score+' 分，最高连击 ×'+result.combo+'。来挑战我！'
}
function gpQrDataUrl(text){
 if(typeof window.qrcode!=='function')throw new Error('qrcode unavailable')
 const qr=window.qrcode(0,'M')
 qr.addData(text);qr.make()
 return qr.createDataURL(6,4)
}
async function gpLoadQr(result,attempt){
 const img=$('shareQr'),badge=$('qrBadge'),caption=$('qrCaption')
 let src='',label='',text='',officialUrl=''
 const toyHost=gpInToyHost()
 if(toyHost){
  const toy=await gpWaitToy()
  if(toy){
   try{
    const qr=await gpWithTimeout(toy.getQrCode({path:gpSharePath(result),size:360}),8000)
    if(qr&&typeof qr.base64==='string'&&qr.base64){src=qr.base64;label='B站 Toy';text='扫码直达无尽模式 · 长按保存';officialUrl=typeof qr.url==='string'?qr.url:''}
   }catch(e){}
  }
 }
 if(!src){
  try{
   src=gpQrDataUrl(gpLocalShareUrl(result))
   if(gpPublicPageUrl()){label='游戏链接';text='扫码打开游戏'}
   else{label='战绩卡片';text='本地预览码 · 发布到 Toy 后自动换站内码'}
  }catch(e){}
 }
 if(attempt!==gpShareAttempt||mode!=='endlessEnd')return
 if(src){
  if(/^https?:\/\//.test(officialUrl))gpShareQrUrl=officialUrl
  img.src=src;badge.textContent=label;caption.textContent=text
 }else{
  badge.textContent='生成失败';caption.textContent='二维码暂时没生成，仍可用分享按钮发送战绩。'
 }
}

/* ───────────────────────────── bilibili Toy 接入 ─────────────────────────── */
function gpCreateRankRow(item,index){
 const li=document.createElement('li')
 const rank=Number(item.rank)||index+1
 if(rank<=3)li.className='r'+rank
 const no=document.createElement('span');no.className='rank-no';no.textContent=String(rank)
 const avatar=document.createElement('span');avatar.className='rank-avatar'
 const nick=String(item.nickname||'B站玩家')
 avatar.textContent=Array.from(nick)[0]||'玩'
 if(item.avatar&&/^https:\/\//.test(item.avatar)){
  const im=document.createElement('img');im.alt='';im.loading='lazy';im.referrerPolicy='no-referrer';im.src=item.avatar
  im.onerror=()=>im.remove();avatar.appendChild(im)
 }
 const name=document.createElement('span');name.className='rank-name';name.textContent=nick;name.title=nick
 const score=document.createElement('span');score.className='rank-score';score.textContent=String(Number(item.score)||0)
 const unit=document.createElement('small');unit.textContent='分';score.appendChild(unit)
 li.append(no,avatar,name,score)
 return li
}
function gpRenderRankList(items){
 const list=$('rankList');list.replaceChildren()
 if(!items||!items.length){
  const li=document.createElement('li');li.className='rank-empty';li.textContent='榜单还是空的，快来抢占第 1 名！';list.appendChild(li);return
 }
 const frag=document.createDocumentFragment()
 items.slice(0,10).forEach((item,index)=>frag.appendChild(gpCreateRankRow(item,index)))
 list.appendChild(frag)
}
function gpSetRankMe(parts,strong,cls){
 const me=$('rankMe');me.className='rank-me'+(cls?' '+cls:'');me.replaceChildren()
 if(parts)me.append(document.createTextNode(parts))
 if(strong){const b=document.createElement('strong');b.textContent=strong;me.appendChild(b)}
 if(arguments.length>3&&arguments[3])me.append(document.createTextNode(arguments[3]))
}
function gpSetRankMeText(text,warn){const me=$('rankMe');me.className='rank-me'+(warn?' is-warn':'');me.textContent=text}
function gpRenderLocalLeaderboard(result,attempt,officialHost){
 if(attempt!==gpShareAttempt||mode!=='endlessEnd')return
 gpRankState={kind:'local',result,attempt,toy:null,infoLoaded:false,submitted:false,submitRetryable:!!officialHost}
 $('rankBadge').textContent=officialHost?'服务未就绪':'本地试玩'
 gpSetRankMe('本地最佳 ',String(result.localBest)+' 拍','')
 const rows=gpReadHistory().sort((a,b)=>b.score-a.score||b.at-a.at).slice(0,10).map((x,index)=>({rank:index+1,nickname:'我（本地）',score:x.score,avatar:''}))
 gpRenderRankList(rows)
 $('rankMeta').textContent=officialHost?'B站 Toy 服务未就绪 · 暂存本地':'未连接 B 站 Toy · 仅保存在此设备'
 $('rankRetry').textContent=officialHost?'重新连接':'重试上榜'
 $('rankRetry').hidden=!officialHost
}
async function gpStartLeaderboard(result,attempt){
 gpRankState={kind:'pending',result,attempt,toy:null,infoLoaded:false,submitted:false,submitRetryable:false}
 const officialHost=gpInToyHost()
 const toy=officialHost?await gpWaitToy():null
 if(attempt!==gpShareAttempt||mode!=='endlessEnd')return
 if(!toy){
  gpRenderLocalLeaderboard(result,attempt,officialHost)
  return
 }
 gpRankState.kind='toy';gpRankState.toy=toy
 await gpSubmitToyScore(result,attempt,toy)
 if(attempt===gpShareAttempt&&mode==='endlessEnd')gpLoadToyRanks(result,attempt,toy)
}
async function gpLoadToyRanks(result,attempt,toy){
 let info=null,err=null
 try{
  info=await gpWithTimeout(toy.getRankInfo({board:GP_BOARD,period:'all',limit:10}),9000)
  if(!info||!Array.isArray(info.list))throw Object.assign(new Error('rank info unsupported'),{type:'unsupported'})
 }catch(e1){
  err=e1
  info=null
  if(typeof toy.getRankInfo!=='function'||gpErrorType(e1)==='unsupported'||e1&&e1.code===1001){
   try{
    const list=await gpWithTimeout(toy.getRankList({board:GP_BOARD,period:'all',limit:10}),9000)
    if(Array.isArray(list)){info={list,total:null};err=null}
   }catch(e2){err=e2}
  }
 }
 if(attempt!==gpShareAttempt||mode!=='endlessEnd'||!gpRankState||gpRankState.attempt!==attempt)return
 gpRankState.infoLoaded=!!info
 if(!info){
  gpRankState.infoFailed=true
  gpRankState.infoRetryable=gpTemporarilyRetryable(err)
  $('rankBadge').textContent='暂不可用'
  const list=$('rankList');list.replaceChildren()
  const li=document.createElement('li');li.className='rank-empty';li.textContent='榜单暂时没连上。'+gpToyErrorText(err,'稍后再试试。');list.appendChild(li)
  $('rankMeta').textContent='B站 Toy 无尽榜 · 总榜'
  if(!gpRankState.submitRetryable)$('rankRetry').textContent='重试连接'
  $('rankRetry').hidden=!(gpRankState.submitRetryable||gpRankState.infoRetryable)
  return
 }
 gpRankState.infoFailed=false
 $('rankBadge').textContent='B站 Toy'
 $('rankMeta').textContent=(info.total!=null?info.total+' 人参与 · ':'')+'总榜 Top 10'
 gpRenderRankList(info.list)
 $('rankRetry').hidden=!(gpRankState.submitRetryable&&!gpRankState.submitted)
}
async function gpSubmitToyScore(result,attempt,toy){
 if(attempt!==gpShareAttempt||mode!=='endlessEnd'||!gpRankState||gpRankState.kind!=='toy')return
 if(gpRankState.submitting)return
 gpRankState.submitting=true;gpRankState.submitFailed=false;gpRankState.submitRetryable=false
 $('rankRetry').hidden=true
 gpSetRankMeText('正在提交本局成绩…',false)
 try{
  const resp=await gpWithTimeout(toy.submitScore({board:GP_BOARD,score:result.score,scoreNote:'无尽模式 · 连击 ×'+result.combo+' · 闯过 '+result.cleared+' 首'}),18000)
  if(attempt!==gpShareAttempt||mode!=='endlessEnd'||!gpRankState||gpRankState.attempt!==attempt)return
  gpRankState.submitted=true;gpRankState.submitting=false;gpRankState.serverBest=resp&&Number.isFinite(resp.score)?resp.score:null
  if(gpRankState.infoFailed&&gpRankState.infoRetryable){$('rankRetry').textContent='重试连接';$('rankRetry').hidden=false}
  else if(gpRankState.infoLoaded)$('rankRetry').hidden=true
  gpSetRankMeText('成绩已上榜，正在查询我的名次…',false)
  try{
   const me=await gpWithTimeout(toy.getMyRank({board:GP_BOARD,period:'all'}),8000)
   if(attempt!==gpShareAttempt||mode!=='endlessEnd'||!gpRankState||gpRankState.attempt!==attempt)return
   if(me&&me.ranked===true&&me.rank>0){
    gpSetRankMe('我的名次  第 ',String(me.rank)+' 名 · 最高 '+Number(me.score||gpRankState.serverBest||0)+' 分','')
   }else{
    const best=gpRankState.serverBest!=null?gpRankState.serverBest:result.score
    gpSetRankMe('成绩已上榜 · 历史最高 ',String(best)+' 分','')
   }
  }catch(e){
   if(attempt!==gpShareAttempt||mode!=='endlessEnd')return
   gpSetRankMe('成绩已上榜 · 历史最高 ',String(gpRankState.serverBest!=null?gpRankState.serverBest:result.score)+' 分','')
   // 名次查询失败不影响已成功的上榜；榜单列表仍可在上方查看。
   if(!(gpRankState.infoFailed&&gpRankState.infoRetryable))$('rankRetry').hidden=true
  }
 }catch(err){
  if(attempt!==gpShareAttempt||mode!=='endlessEnd'||!gpRankState||gpRankState.attempt!==attempt)return
  gpRankState.submitting=false;gpRankState.submitFailed=true;gpRankState.submitRetryable=gpTemporarilyRetryable(err)
  gpSetRankMeText(gpToyErrorText(err,'成绩没有提交成功，请稍后再试。'),true)
  $('rankRetry').textContent=gpRankState.submitRetryable?'重试上榜':'重试连接'
  $('rankRetry').hidden=!(gpRankState.submitRetryable||(gpRankState.infoFailed&&gpRankState.infoRetryable))
 }
}

/* ───────────────────────────── 分享按钮 ─────────────────────────────────── */
function gpPublicShareLink(result){
 if(gpShareQrUrl)return gpShareQrUrl
 const base=gpPublicPageUrl()
 return base?base+'?'+gpSharePath(result).split('?')[1]:''
}
async function gpBrowserShare(result){
 const text='我在《梗拍！2026》无尽模式拍到了 '+result.score+' 分（最高连击 ×'+result.combo+'）！漏一拍就收工，来挑战我！'
 const link=gpPublicShareLink(result)
 const full=link?text+'\n'+link:text
 if(typeof navigator.share==='function'){
  try{
   const payload={title:'梗拍！2026 · 无尽模式',text}
   if(link)payload.url=link
   await navigator.share(payload)
   return {ok:true,message:'分享成功！'}
  }catch(e){
   if(e&&e.name==='AbortError')return {ok:false,message:'已取消分享，可以再试一次。'}
  }
 }
 const copied=await gpCopyText(full)
 return copied?{ok:true,message:link?'分享文案和链接已复制，去发给朋友吧！':'分享文案已复制，去发给朋友吧！'}:{ok:false,message:'未能自动复制，请长按或截图二维码手动分享。'}
}
async function gpShareResult(){
 const result=gpEndlessResult
 if(!result||mode!=='endlessEnd')return
 const btn=$('endlessShareBtn')
 if(btn.disabled)return
 btn.disabled=true
 const original=btn.textContent
 btn.textContent='分享中…'
 gpSetShareNote('正在唤起分享…',false)
 let finished=false
 try{
  if(gpInToyHost()){
   const toy=await gpWaitToy()
   if(toy&&typeof toy.share==='function'){
    try{
     await gpWithTimeout(toy.share({path:gpSharePath(result)}),15000)
     if(gpEndlessResult===result){gpSetShareNote('已唤起 B 站分享面板，去发给朋友挑战吧！',true);finished=true}
    }catch(e){
     // 原生分享未完成（取消、Web 端、未登录、接口暂不可用）时，
     // 一律降级到系统分享 / 复制文案，保证“分享”按钮始终有可带走的战绩。
    }
   }
  }
  if(!finished&&gpEndlessResult===result){
   const out=await gpBrowserShare(result)
   if(gpEndlessResult===result)gpSetShareNote(out.message,out.ok)
  }
 }finally{
  btn.disabled=false
  if(gpEndlessResult===result)btn.textContent=original
 }
}

/* ───────────────────────────── 绑定与启动 ───────────────────────────────── */
start=gpStart
dialog=gpDialog
toggle=gpToggle
home=gpHome
settle=gpSettle
tap=gpTap
ui=gpUI

$('go').onclick=()=>{gpEndlessRequested=false;start(0)}
$('endless').onclick=gpVerifyFollow
$('pause').onclick=gpToggle
$('mute').onclick=gpToggleSound
$('last').onclick=gpTap
$('endlessAgain').onclick=gpVerifyFollow
$('endlessHome').onclick=gpHome
$('endlessShareBtn').onclick=gpShareResult
$('home').onclick=$('logo').onclick=gpHome
$('rankRetry').onclick=()=>{
 if(Date.now()<gpCoolUntil)return gpSetShareNote('请求过于频繁，请稍后重试。',false)
 const state=gpRankState
 if(!state||!gpEndlessResult||state.attempt!==gpShareAttempt||mode!=='endlessEnd')return
 if(state.kind==='toy'&&state.toy){
  if(!state.infoLoaded)gpLoadToyRanks(state.result,state.attempt,state.toy)
  if(state.submitRetryable&&!state.submitted&&!state.submitting)gpSubmitToyScore(state.result,state.attempt,state.toy)
 }else{
  gpStartLeaderboard(state.result,state.attempt)
 }
}
$('resume').onclick=()=>{
 if(mode==='paused')return gpToggle()
 if(mode==='error'){
  if(gpEndless)return gpVerifyFollow()
  return start(i,auto,false)
 }
 gpEndlessRequested=false;start(0,auto)
}
// 分享界面键盘可达：Esc 返回首页，避免误触空格立即重开。
addEventListener('keydown',e=>{
 if(!document.querySelector('dialog[open]')&&mode==='endlessEnd'&&!e.repeat&&e.code==='Escape'){e.preventDefault();gpHome()}
})
gpRefreshCoverBest()
gpUI()
async function gpVerifyFollow(){
 const gate=$('followGate')
 if(gpFollowBusy||!['cover','endlessEnd','error'].includes(mode))return
 if(!gate.open)gate.showModal()
 const entry=mode, check=++gpFollowSerial
 gpFollowBusy=check
 $('checkAgain').disabled=true
 $('followNote').textContent='正在核对关注状态…'
 try{
  const api=gpInToyHost()?await gpWaitToy():null
  if(!gate.open||mode!==entry||check!==gpFollowBusy)return
  if(!api?.getAuthorRelation){
   $('followNote').textContent='请在 B 站正式版游戏里登录并关注 UP 主，才能解锁无尽模式。'
   return
  }
  const result=await gpWithTimeout(api.getAuthorRelation(),8500)
  if(!gate.open||mode!==entry||check!==gpFollowBusy)return
  if(result?.status==='ok'&&result.data?.isFollowing===true){
   gate.close()
   gpEndlessRequested=true
   return start(0)
  }
  $('followNote').textContent=result?.status==='ok'?'关注 UP 主后，回到这里重新验证。':gpToyDataErrorText(result?.status)
 }catch(err){
  if(check===gpFollowBusy)$('followNote').textContent=gpToyErrorText(err)
 }finally{
  if(check===gpFollowBusy){gpFollowBusy=0;$('checkAgain').disabled=false}
 }
}
$('followGate').onclose=()=>{gpFollowBusy=0}
$('checkAgain').onclick=gpVerifyFollow
$('openRanks').onclick=async()=>{
 const id=++gpRankModalToken,me=$('boardMe'),list=$('boardList')
 $('board').showModal()
 me.textContent='正在查询总榜…'
 list.replaceChildren()
 if(Date.now()<gpCoolUntil){me.textContent='请求过于频繁，请稍后重试。';return}
 try{
  let rows,text
  if(!gpInToyHost()){
   rows=gpReadHistory().map(x=>({...x,nickname:'我（本机）'}))
   text='本机记录 · 个人最佳 '+gpReadBest()+' 分'
  }else{
   const api=await gpWaitToy(),query={board:GP_BOARD,period:'all',limit:10}
   if(!api)throw Error()
   try{rows=(await gpWithTimeout(api.getRankInfo(query),8000)).list}
   catch(err){
    if(api.getRankInfo&&err.type!=='unsupported'&&err.code!==1001)throw err
    rows=await gpWithTimeout(api.getRankList(query),8000)
   }
   if(id!==gpRankModalToken||!$('board').open)return
   try{
    const mine=await gpWithTimeout(api.getMyRank({board:GP_BOARD,period:'all'}),8000)
    text=mine.ranked===true&&mine.rank>0?'我的排名 · 第 '+mine.rank+' 名 · '+mine.score+' 分':'暂无个人名次'
   }catch{ text='总榜 · 暂时查不到个人名次' }
  }
  if(id!==gpRankModalToken)return
  me.textContent=text
  list.replaceChildren(...rows.slice(0,10).map(gpCreateRankRow))
  if(!rows.length)list.textContent='暂无记录'
 }catch(err){if(id===gpRankModalToken)me.textContent=gpToyErrorText(err)}
}
async function gpSavePng(data,name){
 if(gpInToyHost()&&window.toy?.saveImageToAlbum){
  try{await gpWithTimeout(toy.saveImageToAlbum({base64Data:data,hintMsg:'保存梗拍战绩'}),12000);return}
  catch(e){if(e.type==='user_cancelled')return}
 }
 const link=$('downloadPng')
 link.href=data;link.download=name
 if(matchMedia('(pointer:coarse)').matches){
  $('savePreview').src=data
  $('imageSave').showModal()
 }else link.click()
}
$('copyScore').onclick=async()=>{
 const result=gpEndlessResult
 if(!result)return
 const link=gpPublicShareLink(result)
 const copied=link&&await gpCopyText(link)
 if(result===gpEndlessResult)gpSetShareNote(copied?'游戏链接已复制':link?'复制失败，请使用二维码':'尚无公开链接，请在正式版打开',!!copied)
}
$('saveScore').onclick=()=>{
 if(gpEndlessResult)gpSavePng(gpPoster(gpEndlessResult),'梗拍2026-无尽战绩.png')
}
function gpPoster(result,yearImage=null){
 const annual=!!yearImage
 const poster=document.createElement('canvas')
 poster.width=900;poster.height=1120
 const ctx=poster.getContext('2d')
 function box(x,y,w,h,c,r=0){ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
 function title(text,y,size,c=K){ctx.fillStyle=c;ctx.textAlign='center';ctx.font='900 '+size+'px "Microsoft YaHei",sans-serif';ctx.fillText(text,450,y,735)}
 box(0,0,900,1120,T)
 box(56,61,800,1020,K,52);box(44,45,800,1020,F,52)
 box(90,91,720,118,K,30);title('梗拍！2026   /   '+(annual?'跟拍全年':'∞ 无尽挑战'),168,44,Y)
 title(annual?'这一年，我拍中了':'这一局，我拍到了',310,42)
 title(String(result.score)+(annual?' 拍':''),526,annual?184:230,P)
 title('最高连击 ×'+result.combo+'    ·    '+(annual?'听过 '+result.tracks+' 段音乐':'闯过 '+result.cleared+' 首'),620,40)
 title(annual?'走过 '+result.months+' 个月，2027 明年见！':'止步于《'+GP_SHORT_NAMES[result.stopped]+'》',698,34)
 const link=annual?result.link:gpPublicShareLink(result)
 if(annual&&yearImage.naturalWidth){
  const width=link?437:700
  const factor=Math.min(width/yearImage.naturalWidth,247/yearImage.naturalHeight)
  const w=yearImage.naturalWidth*factor,h=yearImage.naturalHeight*factor
  const x=(link?316:450)-w/2,y=856-h/2
  box(x-5,y-5,w+10,h+10,K,6)
  ctx.drawImage(yearImage,x,y,w,h)
 }
 if(link){
  const qr=window.qrcode(0,'M');qr.addData(link);qr.make()
  const n=qr.getModuleCount(),u=Math.floor(210/n),cx=annual?683:450
  box(cx-120,736,240,240,'white')
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))box(Math.floor(cx-n*u/2)+x*u,Math.floor(856-n*u/2)+y*u,u,u,K)
 }
 title(link?'扫码挑战我的纪录':annual?'梗拍！2026 · 年度留念':'下一局，能连击多少拍？',1029,32)
 return poster.toDataURL()
}


let annualResult=null
async function openAnnual(){
 const result=annualResult={score,combo:best,months:visited.size,tracks:heard.size,link:gpPublicPageUrl(),photo}
 $('yearHits').textContent=result.score
 $('yearHits').classList.toggle('is-long',score>=1000)
 $('yearCombo').textContent='×'+result.combo
 $('yearMonths').textContent=result.months+' 个月'
 $('yearTracks').textContent=result.tracks+' 段'
 $('yearNote').textContent=''
 $('yearPhoto').src=photo
 $('yearQrPanel').hidden=true
 $('yearShare').scrollTop=0
 const link=await gpYearLink()
 if(result!==annualResult||mode!=='end'||!link)return
 result.link=link
 try{
  $('yearQr').src=gpQrDataUrl(link)
  $('yearQrPanel').hidden=false
 }catch{}
}
$('yearHome').onclick=()=>home()
$('yearAgain').onclick=()=>start(0)
$('savePhoto').onclick=()=>{if(photo)gpSavePng(photo,'梗拍2026-年度合照.png')}
$('copyYear').onclick=async()=>{
 const result=annualResult
 const copied=result.link&&await gpCopyText(result.link)
 if(mode==='end'&&annualResult===result)$('yearNote').textContent=copied?'游戏链接已复制':result.link?'复制失败，请重试':'本地试玩暂无公开链接'
}
$('save').onclick=async()=>{
 const result=annualResult
 if(!result||mode!=='end')return
 const image=$('yearPhoto')
 try{await image.decode()}catch{}
 if(result!==annualResult||mode!=='end')return
 gpSavePng(gpPoster(result,image),'梗拍2026-全年战绩.png')
}


})()
