const bird="<ellipse cx=\"300\" cy=\"371\" rx=\"168\" ry=\"32\" fill=\"#dfc8a6\" opacity=\".5\" stroke=\"none\"/>\n<path d=\"M124 346a176 42 0 0 0 352 0v13a176 42 0 0 1-352 0Z\" fill=\"#605963\"/>\n<g transform=\"translate(0 261.96) scale(1 .24)\">\n<circle cx=\"300\" cy=\"354\" r=\"176\" stroke-width=\"10\"/>\n<g id=\"disc\"><path d=\"M300 354l-163-45 28-63Zm0 0 163 45-28 63Z\" fill=\"#67616c\" stroke=\"none\"/>\n<g stroke=\"#514b55\" fill=\"none\" stroke-width=\"3\"><circle cx=\"300\" cy=\"354\" r=\"149\"/><circle cx=\"300\" cy=\"354\" r=\"123\"/><circle cx=\"300\" cy=\"354\" r=\"100\"/></g>\n<circle cx=\"300\" cy=\"354\" r=\"76\" fill=\"#ff7056\"/><circle cx=\"300\" cy=\"354\" r=\"20\" fill=\"#fff8ec\"/></g></g>\n<g id=\"tap\"><g id=\"bird\">\n<path d=\"M271 292l-3 43q-19 5-16 14h51q3-10-21-14l7-41M344 292l5 40q-13 3-13 13h52q-3-12-25-13l-4-43\" fill=\"#ffb23e\"/>\n<path d=\"M223 264l-77 14q-15 14 14 20l-7 8q2 14 99-7\" fill=\"#9b98b0\"/>\n<path d=\"M357 224q73-73 85-38 7 11-9 30 18-2 9 17-17 35-69 45\" fill=\"#aaa8be\"/>\n<path d=\"M237 147C232 64 334 35 379 100C399 129 381 171 390 194C439 294 356 329 278 316Q219 311 184 264Q177 254 195 242Q244 216 237 147Z\" fill=\"#fffdf6\"/>\n<path d=\"M236 175Q290 232 388 183L396 211Q321 269 223 205Z\" fill=\"#68d0b8\" stroke-width=\"5\"/>\n<path d=\"M283 218l14 10 9-8 15 7 10-10\" fill=\"none\" stroke-width=\"4\"/>\n<path id=\"wing\" d=\"M264 222C243 189 170 167 156 181Q145 193 170 217C146 216 151 235 179 245Q164 250 181 262Q247 298 275 253\" fill=\"#bcbacf\"/>\n<path d=\"M211 214l-16 22m35-13-14 23\" fill=\"none\" stroke-width=\"6\"/>\n<path d=\"M362 148l52 12-38 21Z\" fill=\"#ffb433\"/>\n<path id=\"beak\" d=\"M362 148q26-26 55 8l-46 5Z\" fill=\"#ffd451\"/>\n<circle cx=\"339\" cy=\"136\" r=\"20\" fill=\"white\" stroke-width=\"5\"/><circle cx=\"345\" cy=\"135\" r=\"8\" stroke=\"none\"/>\n<ellipse cx=\"331\" cy=\"169\" rx=\"16\" ry=\"8\" fill=\"#ff9682\" stroke=\"none\"/>\n<path d=\"M223 146C193 31 356 3 383 105L369 103C338 45 246 57 245 143Z\" fill=\"#ff644d\"/>\n<rect x=\"211\" y=\"115\" width=\"76\" height=\"91\" rx=\"33\" fill=\"#da4c3f\" transform=\"rotate(-13 249 160)\"/>\n<rect x=\"200\" y=\"119\" width=\"66\" height=\"87\" rx=\"29\" fill=\"#ff7056\" transform=\"rotate(-13 233 162)\"/>\n<path d=\"M235 138l-19 28 15-2-2 20 19-29-15 3Z\" fill=\"#ffe16d\" stroke-width=\"3\"/>\n<path d=\"M230 207C168 293 348 266 258 317S100 341 140 311\" stroke-width=\"4\" fill=\"none\"/>\n</g></g>"
const red='#ff5944',sun='#ffcf44',mint='#59d7bb',blue='#92b8ff',ink='#211f28',pink='#ffadbc',skin='#ffd7ae',white='#fffaf1'
const g=(x,y,s,a,k='')=>'<g transform="translate('+x+' '+y+') scale('+s+')"><g class="'+k+'">'+a+'</g></g>'
const c=(x,y,r,f=white)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'
const r=(x,y,w,h,f=white,b=12)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+b+'" fill="'+f+'"/>'
const p=(d,f='none')=>'<path d="'+d+'" fill="'+f+'"/>'
const txt=(x,y,s,t,f=ink)=>'<text x="'+x+'" y="'+y+'" font-family="Arial,Microsoft YaHei" font-weight="1000" fill="'+f+'" stroke="none" text-anchor="middle" font-size="'+s+'">'+t+'</text>'
const eyes=(x=0,y=0)=>g(x,y,1,c(-26,0,4,ink)+c(26,0,4,ink)+p('M-9 13Q0 24 9 13'))
const star=p('M0-34Q3-4 27 0Q3 4 0 34Q-4 4-27 0Q-4-4 0-34Z',sun)
const boots=p('M-32 57l-19 58h-30M34 58l30 57h28')
const glasses=p('M-70-17H70L54 17H16L0-7-14 17H-55Z',ink)+p('M-48-10l-9 13m104-13L38 3','none').replace('<path','<path stroke="white"')
const robot=r(-80,-66,160,116,white,34)+p('M0-66v-22')+c(0,-94,9,red)+r(-64,-46,128,71,ink,24)+r(-38,-24,12,25,mint)+r(26,-24,12,25,mint)
const heart=p('M0 72Q-125-7-67-56Q-36-83 0-39Q40-85 69-53Q120-5 0 72Z',red)
const cup=p('M32-33Q105-43 77-4Q65 9 33 13',white)+p('M-60-40H60L44 40Q0 64-44 40Z',mint)+p('M-72 48H70M-23-56q-14-11 0-28M17-56q-14-11 0-28')+eyes(0,-13)
const laptop=r(-115,25,230,105,blue)+p('M-130 124H130L116 139H-113Z',white)
const limb=p('M0 0Q-47-4-66-48')+c(-68,-52,15,skin)
function person(kind){
 let girl=['tea','dress','dance'].includes(kind),cool=kind==='cool',hair=girl?'#38415e':ink
 let face=c(0,0,76,skin)+p('M-76 1Q-106-91 0-85Q88-90 76 0L45-43 18-21 8-40-20-26-17-45Z',hair)+(cool?glasses:eyes(0,4))
 if(girl)face=c(-61,-55,30,hair)+c(61,-55,30,hair)+face+g(-57,-67,.48,star)
 if(kind==='genius')face+=c(-26,3,21,'none')+c(26,3,21,'none')+p('M-5 3h10')
 return boots+g(-37,8,1,limb,'wave')+g(40,8,1,'<g transform="scale(-1 1)">'+limb+'</g>','shake')+p('M-37-7Q0-22 37-7L60 73H-60Z',girl?mint:cool?ink:blue)+p('M-29 0L0 28 28 0',white)+g(0,-68,1,face,'wave')+(kind==='tea'?g(73,28,.9,cup,'shake'):'')
}
const hen=p('M-43 97Q-87 51-35 21L-34-66H34L35 21Q88 51 43 97Z',sun)+p('M-30-93q-26-60 4-39 12-32 28 0 44-39 25 42Z',red)+c(0,-64,52,sun)+c(-21,-77,12)+c(21,-77,12)+c(-21,-76,2,ink)+c(21,-76,2,ink)+g(0,-34,1,c(0,0,24,red)+c(0,0,14,ink),'beat')+p('M-30 97v21h-20m80-21v21h20')
const ball=c(0,0,80)+p('M0-31L31-8 19 26H-19L-31-8Z',ink)+p('M0-31V-80M31-8L75-25M19 26L48 63M-19 26L-48 63M-31-8L-75-25')
const bear=c(-72,-62,37,'#c48150')+c(72,-62,37,'#c48150')+c(0,0,95,'#c48150')+c(0,30,41,skin)+eyes(0,-14)+c(0,14,11,ink)
const mic=c(0,-60,46,'#a8a6ba')+p('M-36-35H36L18 83H-18Z',ink)+r(-30,-35,60,19,red)+p('M-25-61h50M-22-78h44')
const claw=p('M0 0L-45-56Q-82-91-41-123L-20-87 5-122Q48-67-15-52Z',red)
function prop(k){
 switch(k){
 case'vinyl':return boots+c(0,0,97,'#393548')+c(0,0,79,'#645976')+c(0,0,65,sun)+glasses+p('M-15 24Q0 43 17 21')+p('M-60 62L-7 112 64 60Q0 85-60 62Z',red)+g(0,-58,1,p('M-69-9L-52-78Q-48-94-18-81Q0-74 24-84Q51-96 57-67L71-10Z','#d68d49')+p('M-63-33Q0-13 64-33L70-8H-68Z',red)+p('M-120-30Q0 9 120-30Q106 21 0 14Q-106 21-120-30Z','#f0ad5c')+g(0,-20,.38,star),'wave')
 case'horse':return p('M-73-51Q-126-155-54-113L0-96 54-113Q126-155 73-51',red)+r(-85,-92,170,185,red,70)+eyes(0,-36)+r(-93,1,186,94,skin,47)+p('M-40 68Q0 17 40 68','none')+g(54,1,1,p('M0-20Q-30 19 0 20Q30 19 0-20',blue),'wave')
 case'snow':return Array.from({length:6},(_,i)=>'<g transform="rotate('+60*i+')">'+p('M0 0V-122M-32-100L0-70 32-100','none')+'</g>').join('')+c(0,0,49,white)+eyes()
 case'medal':return p('M-110-115H-36L50 31H-24Z',red)+p('M110-115H36L-50 31H24Z',blue)+c(0,32,86,sun)+c(0,32,68,sun)+g(0,32,1.4,star,'wave')
 case'moon':return c(0,0,100,white)+c(-44,-38,24,skin)+c(23,56,15,skin)+g(0,0,1,c(119,0,21,blue)+r(83,-8,74,16,mint,3),'spin')
 case'case':return r(-48,-110,96,68,white,18)+r(-119,-66,238,160,sun,18)+r(-72,-66,20,160,red)+r(52,-66,20,160,red)+eyes()
 case'cupwin':return p('M-66-68H-119Q-114 30 0 30Q114 30 119-68H66',sun)+p('M-87-94H87Q83 8 19 20V76H65V107H-65V76H-19V20Q-83 8-87-94',sun)+g(0,-43,1,star,'beat')
 case'eclipse':return c(0,0,110,sun)+c(0,0,98,white)+g(9,0,1,c(0,0,96,ink),'wave')
 case'flame':return p('M-41 29Q-114-10-5-138Q-10-68 30-55L61-89Q103-12 41 29Z',red)+p('M-45 21H45L15 129H-15Z',white)+r(-59,11,118,22,sun,8)
 case'stars':return [-1,0,1].map(i=>g(i*74,-i*42,i?.72:1.1,p('M-8 0L94-95 17 8',white)+star,'wave')).join('')
 case'book':return p('M0-70Q-69-112-117-80V85Q-51 59 0 96Q51 59 117 85V-80Q69-112 0-70V96',white)+txt(-56,20,66,'F',red)+txt(55,20,66,5)
 case'six':return r(-108,-98,216,196,ink,49)+txt(0,57,155,'6',white)+g(93,-85,1,star,'beat')
 case'down':case'up':return p('M64 0Q104-66 139-57L119-22 143 1Q99 44 71 34Q35 113-82 68Q-155 32-103-43Q-23-117 64 0',blue)+eyes(-49,0)+p(k==='up'?'M-83 28Q-52 62-21 28':'M-83 44Q-52 10-21 44','none')+g(15,-92,.8,r(-76,-36,152,72,k==='up'?mint:red,12)+txt(0,15,46,k==='up'?'1014':'0813'),'beat')
 case'bird':return g(-300,-202,1,'<g fill="#211f28">'+bird+'</g>')
 case'pig':return boots+p('M-84-14L-113-96-24-69M84-14L113-96 24-69',pink)+c(0,0,98,pink)+eyes(0,-28)+r(-44,-3,88,54,'#ff838d',26)+c(-16,24,5,ink)+c(16,24,5,ink)
 case'camera':case'film':return (k==='film'?g(-52,-70,1,c(0,0,46,blue)+eyes(),'spin')+c(46,-70,41,sun):r(-49,-93,98,36,red))+r(-116,-60,232,155,sun,24)+c(0,19,62)+c(0,19,45,ink)+c(-16,9,13,white)+g(101,-71,1,star,'beat')
 case'shield':return g(76,5,1,p('M-14 96V-65L0-136 21-68 17 96Z',blue)+r(-44,52,92,18,sun)+r(-10,70,23,43,red),'wave')+g(-32,0,1,p('M-93-75L0-116 93-75Q102 55 0 115Q-102 55-93-75Z',red)+p('M-70-54L0-90 70-54Q76 46 0 87Q-76 46-70-54Z',blue)+g(0,-10,1.6,star),'hop')
 case'bot':case'capture':return boots+g(-54,31,1,limb,'shake')+g(52,28,1,p('M0 0l48 23 35-60')+c(86,-42,15,red),'wave')+r(-54,-6,108,82,red)+g(0,-50,.9,robot,'wave')+txt(0,52,28,'BOT',white)
 case'scroll':return g(-90,0,1,r(-35,-120,70,240,red)+txt(0,-44,38,'开')+txt(0,12,38,'工')+txt(0,69,38,'啦'),'wave')+g(45,0,1,robot,'hop')
 case'fox':return p('M-222 86L-112-95 0 86M0 86L96-121 219 86',blue)+p('M55-52L96-121 139-52 111-65 95-44 75-64Z',white)+p('M-90-103L-22-61H22L90-103 86 32 0 105-86 32Z','#ff8342')+p('M-86 32Q-30 14 0 67Q30 14 86 32L0 105Z',white)+eyes()+c(0,70,11,ink)
 case'duck':return g(0,17,1,r(-126,-25,252,116,red,33)+r(-110,-38,220,69,white,26),'wave')+p('M-70 20Q-147-90-45-26Q-1-49 19-36Q4-122 65-118Q113-110 90-50L68-27Q97 46-70 20Z','#c86e34')+c(69,-88,6,ink)+p('M86-81l56 14-53 13Z',sun)+txt(0,89,34,'酱 板 鸭')
 case'claw':return p('M0-29Q-28-116-65-117M0-29Q28-116 65-117')+c(0,-7,72,red)+c(-28,-60,17)+c(28,-60,17)+eyes(0,-58)+g(-100,38,1,claw,'shake')+g(136,32,1,claw,'wave')+laptop+txt(0,90,32,'OpenClaw')
 case'cool':return person('cool')+g(0,-97,.85,p('M-80-6Q-77-85 0-75Q74-78 82-6Z','#667a63')+r(-92,-21,184,21,'#98a380')+r(-28,-45,56,23,sun)+r(-97,-7,22,56,ink)+r(76,-7,22,56,ink),'wave')+g(0,-28,.9,r(-70,-14,140,31,white,5)+Array.from({length:10},(_,j)=>r(-62+13*j,-6,7,12,ink,1)).join(''),'shake')+g(111,-37,.7,p('M0 0v-67l34 9v13L9-49V0Z',ink)+c(-8,0,13,ink),'beat')
 case'dance':case'genius':case'tea':return person(k)
 case'test':return g(0,-24,1,robot,'shake')+r(-122,30,244,74,sun)+txt(0,85,52,'SBTI ?')
 case'cup':return g(0,25,1.7,cup)
 case'dress':return person(k)+g(110,0,.66,prop('shield'),'wave')
 case'heart':return g(0,8,1.28,heart,'beat')+g(0,-57,.6,glasses)+txt(0,22,28,'Emily',white)
 case'shirt':return p('M-46-112q46 54 92 0L151-46 108 8 80-8V112H-80V-8L-108 8-151-46Z',white)+txt(0,27,34,'进城办事')
 case'fly':return p('M-188 40H-66M-155 77H-51M-145-9H-89')+g(30,0,.88,'<g transform="rotate(48)">'+person('cool')+'</g>','float')
 case'ball':return g(0,0,1.4,ball,'spin')
 case'mic':case'singer':return g(-30,-35,1.03,robot,'wave')+g(62,58,.83,mic,'shake')
 case'chick':return hen
 case'choir':return g(-122,26,.73,hen,'wave')+g(122,26,.73,hen,'shake')+hen
 case'keys':return g(0,-48,.9,robot,'wave')+Array.from({length:8},(_,i)=>r(i*31-124,10,31,95,i===3?red:white,4)+(i%3!==2?r(i*31-104,10,21,50,ink,3):'')).join('')
 case'dash':return g(0,0,1,person('dance'),'dash')
 case'bear':return g(0,0,1.15,bear,'shake')
 case'rain':return g(0,-34,1,p('M-148 0Q-116-151 0-114Q116-151 148 0Q107-22 78 0Q44-24 0 0Q-42-24-78 0Q-107-22-148 0Z',red)+p('M0 0V113q0 43 35 16'),'wave')+g(-65,52,.76,mic)
 case'ring':return c(0,28,80,sun)+c(0,28,54,white)+p('M0-29L-68-87-38-118H38L68-87Z',mint)+g(70,-90,1,star,'beat')
 case'clock':return p('M-50 72L-81 126M50 72L81 126')+g(0,-30,1,c(-85,-51,44,red)+c(85,-51,44,red),'shake')+c(0,0,110,sun)+c(0,0,91)+txt(0,17,55,'5:20')+txt(0,54,22,'AM')
 case'pan':return g(0,0,1,p('M-132 32H77Q58 134-80 98Z',ink)+p('M61 60L157-10')+g(-22,-46,1,c(0,0,66,sun)+eyes(),'float'),'wave')
 case'tape':return r(-144,-92,288,184,red,24)+r(-124,-68,248,106,sun)+[-66,66].map(x=>g(x,-10,1,c(0,0,41)+p('M-28 0H28M0-28V28'),'spin')).join('')+txt(0,74,28,'2026',white)
 case'chat':return p('M-137-90H137V54H7L-56 106V54H-137Z',mint)+txt(0,8,52,'懂你意思')
 case'all':return g(-149,0,.65,hen,'wave')+g(149,0,.67,bear,'shake')+g(0,6,.76,prop('claw'),'hop')+g(-59,-122,.44,robot)
 }
}
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const turn=(a,s)=>'<g transform="rotate('+a+')">'+s+'</g>'
