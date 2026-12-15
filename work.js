const bundleMap={"A01.jpg":0,"A02.jpg":0,"A03.jpg":0,"A04.jpg":0,"A05.jpg":0,"A06.jpg":0,"A07.jpg":0,"A08.jpg":0,"A09.jpg":0,"A10.jpg":0,"A11.jpg":0,"A12.jpg":0,"A13.jpg":0,"B01.jpg":0,"B02.jpg":0,"B03.jpg":0,"B04.jpg":0,"B05.jpg":0,"B06.jpg":0,"B07.jpg":0,"B08.jpg":0,"B09.jpg":0,"books/film-1-tn.jpg":0,"books/film-1.jpg":1,"books/film-10-tn.jpg":0,"books/film-10.jpg":1,"books/film-11-tn.jpg":0,"books/film-11.jpg":1,"books/film-12-tn.jpg":0,"books/film-2-tn.jpg":0,"books/film-2.jpg":1,"books/film-3-tn.jpg":0,"books/film-3.jpg":1,"books/film-4-tn.jpg":0,"books/film-4.jpg":1,"books/film-5-tn.jpg":0,"books/film-5.jpg":1,"books/film-6-tn.jpg":0,"books/film-7-tn.jpg":0,"books/film-7.jpg":1,"books/film-8-tn.jpg":0,"books/film-9-tn.jpg":0,"books/nj-1-tn.jpg":0,"books/nj-1.jpg":1,"books/nj-10-tn.jpg":0,"books/nj-10.jpg":1,"books/nj-11-tn.jpg":0,"books/nj-11.jpg":1,"books/nj-12-tn.jpg":0,"books/nj-12.jpg":1,"books/nj-13-tn.jpg":0,"books/nj-13.jpg":1,"books/nj-14-tn.jpg":0,"books/nj-14.jpg":1,"books/nj-15-tn.jpg":0,"books/nj-15.jpg":1,"books/nj-16-tn.jpg":0,"books/nj-16.jpg":1,"books/nj-17-tn.jpg":0,"books/nj-17.jpg":1,"books/nj-18-tn.jpg":0,"books/nj-18.jpg":1,"books/nj-19-tn.jpg":0,"books/nj-19.jpg":1,"books/nj-2-tn.jpg":0,"books/nj-2.jpg":1,"books/nj-3-tn.jpg":0,"books/nj-3.jpg":1,"books/nj-4-tn.jpg":0,"books/nj-4.jpg":1,"books/nj-5-tn.jpg":0,"books/nj-5.jpg":1,"books/nj-6-tn.jpg":0,"books/nj-6.jpg":1,"books/nj-7-tn.jpg":0,"books/nj-7.jpg":1,"books/nj-8-tn.jpg":0,"books/nj-8.jpg":1,"books/nj-9-tn.jpg":0,"books/nj-9.jpg":1,"books/paw-1-tn.jpg":0,"books/paw-2-tn.jpg":0,"books/pet-1-tn.jpg":0,"books/pet-10-tn.jpg":0,"books/pet-10.jpg":2,"books/pet-11-tn.jpg":0,"books/pet-12-tn.jpg":0,"books/pet-12.jpg":2,"books/pet-13-tn.jpg":0,"books/pet-13.jpg":2,"books/pet-14-tn.jpg":0,"books/pet-14.jpg":2,"books/pet-15-tn.jpg":0,"books/pet-15.jpg":2,"books/pet-2-tn.jpg":0,"books/pet-3-tn.jpg":0,"books/pet-4-tn.jpg":0,"books/pet-5-tn.jpg":0,"books/pet-6-tn.jpg":0,"books/pet-6.jpg":2,"books/pet-7-tn.jpg":0,"books/pet-7.jpg":2,"books/pet-8-tn.jpg":0,"books/pet-8.jpg":2,"books/pet-9-tn.jpg":0,"books/pet-9.jpg":2,"books/visual-10-tn.jpg":0,"books/visual-10.jpg":2,"books/visual-11-tn.jpg":0,"books/visual-11.jpg":2,"books/visual-4-tn.jpg":0,"books/visual-4.jpg":2,"books/visual-5-tn.jpg":0,"books/visual-5.jpg":2,"books/visual-6-tn.jpg":0,"books/visual-6.jpg":2,"books/visual-7-tn.jpg":0,"books/visual-7.jpg":2,"books/visual-8-tn.jpg":0,"books/visual-8.jpg":2,"books/visual-9-tn.jpg":0,"books/visual-9.jpg":2,"city.webp":0,"gallery/image-5-1.jpg":0,"gallery/image-5-2.jpg":0,"gallery/image-5-3.jpg":0,"gallery/image-5-4.jpg":0,"gallery/image-5-5.jpg":0,"gallery/image2.png":0,"gallery/image3.png":0,"gallery/v180.jpeg":0,"gallery/v218.jpeg":0,"gallery/v227.jpeg":0,"gallery/v236.jpeg":0,"gallery/v245.jpeg":0,"gallery/v254.jpeg":0,"gallery/v400.jpeg":0,"gallery/v402.jpeg":0,"gallery/v404.jpeg":0,"gallery/v463.jpeg":0,"gallery/v465.jpeg":0,"gallery/v467.jpeg":0,"gallery/v498.jpeg":0,"soda.webp":0};
const jobs={};
function loadGroup(i){
 if(!jobs[i])jobs[i]=new Promise((done,fail)=>{const t=document.createElement('script');t.src='gallery-'+i+'.js';t.onload=done;t.onerror=()=>{delete jobs[i];fail()};document.head.appendChild(t)});
 return jobs[i];
}
'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const g=s=>'gallery/'+s, v=n=>g('v'+n+'.jpeg'), still=(k,n)=>k+String(n).padStart(2,'0')+'.jpg';
const allWorks=[
 {id:'zero',title:'零号协议',en:'ZERO|PROTOCOL',group:'影像',type:'科幻预告片',credit:'分镜 · 剪辑 · 声音设计',cover:'city.webp',tile:'iron.webp',video:'zero.mp4',preview:'city-preview.mp4',time:'01:05',text:'从蓝色都市到红色警报，我把观众知道的信息压在一张机密档案里。两边阵营依次出现，声音逐渐抬高，再留一小段空白，最后让冲突爆发。我独立完成故事设定、分镜、AI 画面生成和剪映后期。',shots:[.65,8.7,15.9,22.8,28.87,36.55,44.5,53.36,60.35],captions:['城市远景','研究中心','意识觉醒','绝密档案','街头警报','红色军团','蓝色列阵','双方交锋','片名'],prefix:'B'},
 {id:'pop',title:'PULP POP',en:'PULP|POP',group:'影像',type:'气泡水广告',credit:'脚本 · 分镜 · 剪辑',cover:'soda.webp',tile:'sun.webp',video:'pop.mp4',preview:'soda-preview.mp4',time:'00:55',text:'我用拉环弹开的声音，把安静的办公桌切换到橙汁翻涌的世界。气泡隧道、城市和海浪连续推进，最后放慢节奏，让视线回到罐身。从包装概念、脚本、AI 素材筛选到剪映成片，我始终用同一组橙蓝配色串起镜头。',shots:[.1,4.5,6.94,8.82,12.4,17.82,22.54,26.67,32.02,37.17,41.64,45.12,49.63],captions:['办公桌','开罐特写','果汁飞溅','气泡涌出','光线扩散','气泡隧道','橙子与冰块','橙色城市','海浪升起','冲浪者','旋涡','罐身出水','产品定帧'],prefix:'A'},
 {id:'midnight',title:'午夜便利店',en:'MIDNIGHT|STORE',group:'影像',type:'短片分镜',credit:'故事设定 · 分镜概念',cover:v(180),tile:v(218),time:'6 帧',text:'深夜结账，收据上多出了一件叫作「记忆」的商品。我把这个故事拆成六个镜头，让观众先注意到收据，再从监控中发现异常。最后放慢节奏，把答案留在清晨。这组画面是 30 秒短片的分镜提案。',frames:[180,218,227,236,245,254].map(v),captions:['雨夜外景 · 5 秒','穿过货架 · 5 秒','收据特写 · 4 秒','监控异常 · 5 秒','天台清晨 · 6 秒','城市远景 · 5 秒']},
 {id:'nanjing',title:'一口南京',group:'视觉设计',type:'文创与包装',credit:'毕业设计 · 角色与礼盒概念',text:'如果能带走一口南京，你会选哪种小吃？我从食物的轮廓、盛放它的器皿和食用方式中找特征，把它们转成可以摆在一起的角色，再设计成礼盒。图中为 AI 辅助概念效果，尚未打样。',frames:[1,2,3,4].map(i=>g('image'+i+'.png')),captions:['南京小吃礼盒','造型元素','角色与比例','应用设想']},
 {id:'mood',title:'情绪天气局',group:'视觉设计',type:'系列海报',credit:'海报系列 · 社交媒体视觉',text:'把一天里说不清的情绪翻译成一则天气预报。我用蓝调、橘红和薄荷绿区分三种心情，再让同一套玻璃质感、文字和天气符号贯穿每一张海报。',frames:[400,402,404].map(v),captions:['蓝色时刻','晴日噪声','薄荷雾'],mix:'poster'},
 {id:'beta',title:'日常测试版',group:'视觉设计',type:'角色设计',credit:'角色设定 · 场景延展',text:'给一台小机器人安排了一天的日程。保留黑色头部、荧光眼睛和胸前圆点，只通过姿势、光线和所处环境，区分清晨的困意、通勤和夜晚创作时的状态。',tile:v(465),frames:[463,465,467,498].map(v),captions:['早起','通勤','创作','角色设定']},
 {id:'paw',title:'爪爪签',group:'视觉设计',type:'宠物纪念卡',credit:'纸品结构 · 纪念物收纳概念',text:'爪印是宠物留下的签名。正面放可替换的爪印卡，背面收进一小撮毛发，折出纸尾巴就能站立。图中以 AI 效果图演示折叠结构和使用场景，实物仍待打样验证。',frames:[g('tags.png')],captions:['正面、折叠支架与印台']},
 {id:'care',title:'银龄社区助手',group:'交互',type:'移动端 UI',credit:'Figma AI · 原型界面展示',text:'为老年人重排社区服务首页，让用药提醒与紧急求助更容易找到。我用 Figma AI 搭出初稿，再调整字号、对比度和按钮层级，并补充操作反馈。下方可以按任务查看原型画面。',frames:[1,2,5,3,4].map(i=>g('image-5-'+i+'.jpg')),captions:['服务首页','用药记录','防诈查询','风险提示','紧急求助'],mix:'phone'}
];
const playIcon='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 3 21 12 6 21Z"/></svg>';
const pauseIcon='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>';
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const path=n=>window.gallery[n]||(bundleMap[n]&&window.gallery[n.replace('.jpg','-tn.jpg')])||'assets/'+n;
const img=(n,alt='',lazy=true)=>'<img '+(lazy?'loading="lazy" ':'')+'src="'+path(n)+'" alt="'+alt+'">';
const viewer=$('#viewer'),ins=$('#inside'),loop=$('#loop'),feature=$('#feature');
let hero=0,doMotion=!reduce && !navigator.connection?.saveData,active=null,frame=0,playingHero=true,until=0,raf,visibleList=allWorks;
const books=[
 ['film','交互与商业影像','银龄社区助手、PULP POP 与零号协议','care','概念封面|项目概览|交互界面|信息层级|原型流程|广告概念|产品一致性|镜头节奏|关键画面|预告片设定|世界观设计|色彩与声音',1,'sun.webp'],
 ['visual','AI 视觉实验','分镜、海报与角色设定','beta','短片设定|叙事分镜|画面规则|运镜规划|海报系统|多尺寸适配|机器人角色|角色一致性',4,v(465)],
 ['nj','金陵食趣','南京小吃文创毕业设计提案','nanjing','概念封面|目录|设计命题|问题梳理|设计机会|用户定位|创意来源|形态推导|视觉系统|角色矩阵|主视觉|产品规格|材料与成本|包装与开箱|信息层级|应用场景|方案验证|设计反思|项目小结',1,g('image1.png')],
 ['paw','爪爪签','免洗爪印纪念卡与纸品结构','paw','概念与结构|材料与测算',1,g('tags.png')]
];
const caseMap={care:[0,2],pop:[0,5],zero:[0,9],midnight:[1,0],mood:[1,4],beta:[1,6],nanjing:[2,0],paw:[3,0]};
allWorks.push({id:'pastry',title:'粉樱江南',type:'糕点文创',group:'品牌文创',credit:'江南糕点 · 地域视觉',text:'把糕点和江南园林放在同一张展板上。我从窗格、花瓣和水岸提取纹样，让糕点的外形、书签和纸品使用同一组色彩。这两张 AI 辅助概念展板保留了不同的版式探索。',frames:[1,2].map(i=>g('pastry-'+i+'.jpg')),captions:['文创与纸品','糕点与园林']});
function getWork(id){return allWorks.find(w=>w.id===id)}
getWork('nanjing').title='金陵食趣';getWork('nanjing').type='南京小吃文创';
['nanjing','paw'].forEach(id=>getWork(id).group='品牌文创');
Object.assign(getWork('beta'),{en:'EVERYDAY|BETA',cover:v(465),time:'角色 IP'});
Object.assign(getWork('nanjing'),{en:'TASTE OF|NANJING',cover:g('image1.png'),time:'毕业设计'});
allWorks.push({id:'bay',title:'湾区经纬',type:'信息可视化',credit:'广州塔 · 港珠澳大桥',group:'视觉设计',text:'用两张展板讲两种尺度。广州塔一张从垂直高度切入，把观景平台和城市天际线连起来。港珠澳大桥一张沿着跨海路线展开，把桥、岛、隧道的关系拆开，让读者跟着路线理解结构。',frames:[g('tower.jpg'),g('bridge.jpg')],captions:['塔映羊城','跨海连城']});
allWorks.push({id:'home',title:'宠爱有方 · 一平方米',type:'宠物家居品牌',credit:'品牌架构 · 包装 · 传播',group:'品牌文创',tile:'books/pet-1.jpg',frames:[1,9,10,11,12,13].map(n=>'books/pet-'+n+'.jpg'),captions:['品牌概念','产品包装','宠物窝垫','应用系统','主视觉','推广方案'],text:'我把「宠爱有方」的宠物生活理念延伸到家居子品牌「一平方米」。从开放方框里的猫狗侧影到窝垫包装，着重表现人与宠物共享的生活空间。图中为品牌策划与设计提案。'});
books.push(['pet','宠爱有方 · 一平方米','宠物家居品牌策划','home','品牌封面|市场与用户|品牌定位|命名与故事|双品牌关系|标志规范|色彩与字体|辅助图形|产品包装|窝垫包装|应用系统|品牌海报|推广方案|社交平台传播|品牌展望',1,'books/pet-1.jpg']);caseMap.home=[4,0];
const highlights=['pop','beta','zero','nanjing'].map(getWork);
const collections=books.map(([k,title,credit,back,names,start,tile])=>{
 const captions=names.split('|');return {id:'book-'+k,title,credit,back,tile,type:'项目手册',book:true,captions,text:'',frames:captions.map((_,i)=>'books/'+k+'-'+(i+start)+'.jpg')};
});
const findItem=id=>getWork(id)||collections.find(w=>w.id===id);
const thumbOf=(w,j)=>(w.book||w.id==='home')?w.frames[j].replace('.jpg','-tn.jpg'):w.frames[j];
const detailsToggle='<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="16" rx="1"/><path d="M12 4v16"/></g></svg>';
$('#shelf').innerHTML=collections.map(b=>'<button class="volume"><span class="jacket">'+img(b.tile,'')+'</span><span class="spine"><strong>'+b.title+'</strong><small>'+b.credit+'</small></span><span class="pages">'+b.frames.length+' 页</span>'+detailsToggle+'</button>').join('');
all('.volume').forEach((e,i)=>e.onclick=()=>{collections[i].back=books[i][3];openWork(collections[i])});
const shopCases=[
 {id:'taobao',title:'淘宝店铺',type:'女装 · 独立经营',group:'电商',credit:'选款 / 商品主图 / 详情页 / 发货',text:'我独立开设淘宝店，从挑选款式、制作主图与详情页，到联系供应商、跟进发货，都由我负责。以这套通勤装为例，先用全身照交代裙长和腰线，再把领口、纽扣和面料放大给顾客看。',captions:['通勤女装','上身比例','领口与面料'],copy:['一套搭配，两种看法','先看短上衣与半裙的比例，再看腰带落在什么位置。','把方领、袖褶和纽扣放在同一张图里，方便比较细节。']},
 {id:'pdd',title:'拼多多店铺',type:'宠物用品 · 独立经营',group:'电商',credit:'选品 / 上架 / 供应商沟通 / 售后',text:'我独立经营拼多多店铺，负责宠物用品选品、整理商品信息、上架和售后。以智能猫砂盆和饮水机为例，买家关心的细节不同。前者需要看清入口和占地，后者更适合用猫喝水的近景展示。',captions:['宠物用品','智能猫砂盆','智能饮水机'],copy:['从猫的视角看两件日用品','让猫坐在旁边，直观看出入口的相对大小和踏板位置。','用近景呈现水流落点、接水盘与猫低头饮水的姿势。']}
];
shopCases.forEach(w=>{w.tile=w.id+'.jpg';w.frames=w.captions.map(()=>w.tile);allWorks.push(w)});
function shopView(w,j){
 const focus=['both','left','right'][j],scene=$('.screen');
 scene.dataset.view=focus;
 $('#caption').textContent=w.copy[j];
}
const cardOrder=['taobao','pdd','pop','nanjing','zero','beta','care','home','mood','bay','pastry','midnight','paw'];
allWorks.sort((a,b)=>cardOrder.indexOf(a.id)-cardOrder.indexOf(b.id));
function quickLink(w){
 let ref=caseMap[w.id];
 if(!ref&&!w.book)return '';
 return '<button class="readcase">'+detailsToggle+(w.book?'查看作品':'翻阅设计过程')+'</button>';
}
const slide=(el,frames,params)=>{if(typeof el.animate==='function')el.animate(frames,params)};

if(typeof viewer.showModal!=='function'){
 viewer.classList.add('legacy');
 viewer.showModal=()=>viewer.setAttribute('open','');
 viewer.close=()=>{viewer.removeAttribute('open');viewer.dispatchEvent(new Event('close'))};
 Object.defineProperty(viewer,'open',{get:()=>viewer.hasAttribute('open')});
}
function showHero(i){
  hero=i;
  const w=highlights[i];$(".hero").dataset.id=w.id;$('#cover').src=path(w.cover);
  $('#headline').innerHTML=w.en.replace('|','<br>');$('#cn').textContent=w.title==='PULP POP'?'橙味气泡水':w.title;
  $('#category').textContent=w.type;$('#duration').textContent=w.time;$('#extra').textContent=w.credit;
  feature.innerHTML=playIcon+'<span>'+(w.video?'播放全片':'查看设计')+'</span>';
  $('#count').textContent='0'+(i+1);
  all('.thumb').forEach((t,j)=>{t.setAttribute('aria-pressed',j===i);t.querySelector('b').style.transform='scaleX(0)'});
  if(!reduce&&until)slide($('.hero-copy'),[{opacity:.25,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:360});
  loop.classList.remove('ready');loop.pause();loop.removeAttribute('src');loop.load();
  if(w.preview&&doMotion){loop.src=path(w.preview);loop.muted=true;loop.play().catch(()=>{})}
  until=performance.now();tick();
}
loop.onplaying=()=>{if(doMotion&&loop.getAttribute('src'))loop.classList.add('ready')};
loop.onended=()=>loop.classList.remove('ready');
function tick(){
 cancelAnimationFrame(raf);
 const go=doMotion&&playingHero&&!viewer.open&&!document.hidden;
 const ratio=go?Math.min(1,(performance.now()-until)/9500):0;
 $('.timeline i').style.left=(hero+ratio)/highlights.length*100+'%';
 all('.thumb')[hero].querySelector('b').style.transform='scaleX('+ratio+')';
 if(!go){loop.pause();return}
 if(ratio>=1){showHero((hero+1)%highlights.length);return}
 raf=requestAnimationFrame(tick);
}
function motion(){let label=doMotion?'暂停动态封面':'播放动态封面';$('#motion').setAttribute('aria-label',label);$('#motion').title=label;$('#motion').innerHTML=doMotion?pauseIcon:playIcon}
$('#motion').onclick=()=>{doMotion=!doMotion;motion();if(doMotion)showHero(hero);else tick()};
$('#thumbs').innerHTML=highlights.map(w=>'<button class="thumb" aria-label="切换到'+w.title+'">'+img(w.cover,'',false)+'<b></b></button>').join('');
all('.thumb').forEach((t,i)=>t.onclick=()=>showHero(i));
function unfreeze(){until=performance.now();if(doMotion&&playingHero&&!viewer.open&&!document.hidden&&loop.getAttribute('src')&&!loop.ended)loop.play().catch(()=>{});tick()}
document.addEventListener('visibilitychange',unfreeze);
feature.onclick=()=>openWork(highlights[hero],true);
motion();showHero(0);
if(window.IntersectionObserver)new IntersectionObserver(entries=>{playingHero=entries[0].isIntersecting;unfreeze()}).observe($('.hero'));
function render(filter){
 visibleList=allWorks.filter(w=>filter==='全部'||w.group===filter);
 const grid=$('.grid');grid.className='grid '+(filter==='全部'?'all':visibleList.length<=3?'few':'');
 grid.innerHTML=visibleList.map(w=>{
 const image=w.mix?w.frames.slice(0,3).map(n=>img(n)).join(''):img(w.tile||w.frames[0]);
 return '<button class="card" data-id="'+w.id+'"><span class="art '+(w.mix?'mix '+w.mix:'')+'">'+image+(w.preview?'<video preload="none" muted playsinline loop aria-hidden="true"></video>':'')+(w.video?'<span class="time mono">'+playIcon+w.time+'</span>':'')+'</span><span class="desc"><strong>'+w.title+'</strong><small>'+w.type+'</small></span></button>'
 }).join('');
 all('.card').forEach((c,i)=>{
   const w=visibleList[i];c.onclick=()=>openWork(w,true);
   if(w.group==='电商')c.querySelector('.art').insertAdjacentHTML('beforeend','<span class="time">AI 场景示意</span>');
  const mov=c.querySelector('video');
   if(mov&&!reduce&&matchMedia('(hover:hover)').matches){
     c.onmouseenter=()=>{if(!mov.getAttribute('src'))mov.src=path(w.preview);mov.muted=true;mov.play().catch(()=>{})};
     mov.onplaying=()=>mov.classList.add('visible');
     c.onmouseleave=()=>{mov.pause();mov.classList.remove('visible')};
   }
   if(!reduce)slide(c,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:315,delay:i*35,fill:'backwards'})
 })
}
all('.filters button').forEach(b=>b.onclick=()=>{all('.filters button').forEach(a=>a.setAttribute('aria-pressed',a===b));render(b.textContent)});
render('全部');
function ts(n){return '0'+Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')}
function selectFrame(j,seek=false){
 if(!active)return;
 const w=active;frame=(j+w.captions.length)%w.captions.length;
 const vid=ins.querySelector('video');
 if(vid&&seek){vid.currentTime=w.shots[frame];vid.play().catch(()=>{})}
 if(!vid){
   const pic=$('#picture');const filename=w.frames[frame];
  if(bundleMap[filename]&&!window.gallery[filename]){
    pic.src=path(filename.replace('.jpg','-tn.jpg'));
    loadGroup(bundleMap[filename]).then(()=>{if(pic.isConnected&&w===active&&w.frames[frame]===filename)pic.src=path(filename)}).catch(()=>{$('#caption').textContent='此页加载失败，请重新打开'});
  }else pic.src=path(filename);pic.alt=w.captions[frame];$('.screen').classList.remove('zoom');$('.screen').scrollTop=0;$('.screen').scrollLeft=0;
   $('#enlarge').textContent='放大';$('#caption').textContent=w.captions[frame]+'  ·  '+(frame+1)+' / '+w.frames.length
 }
 if(w.group==='电商')shopView(w,frame);
 const tiles=all('.chapter');tiles.forEach((el,i)=>el.setAttribute('aria-pressed',i===frame));
 if(tiles.length){let r=tiles[frame],row=$('.chapters'),b=r.getBoundingClientRect(),c=row.getBoundingClientRect();if(b.left<c.left||b.right>c.right)row.scrollLeft+=b.left-c.left-8}
}
function stop(){const v=ins.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}}
function openWork(w,auto=false,route=true){
 stop();active=w;frame=-1;viewer.classList.toggle("bookmode",!!w.book);
 all('.card video').forEach(n=>n.pause());
 const movie=!!w.video;
 const mode=movie?'<video controls playsinline preload="metadata" poster="'+path(w.tile)+'" src="'+path(w.video)+'" aria-label="'+w.title+'成片"></video>':'<img id="picture" draggable="false" alt=""><button id="enlarge" type="button">放大</button>';
 const list=w.captions.map((s,j)=>'<button class="chapter">'+img(movie?still(w.prefix,j+1):thumbOf(w,j),'',false)+(movie?'<time>'+ts(w.shots[j])+'</time>':'')+s+'</button>').join('');
 const multi=w.captions.length>1;
 $('#indicator').textContent='YIFAN WU  /  '+w.type+(movie?'  /  '+w.time:'');
 ins.innerHTML='<div class="screen '+(w.mix?'portrait':'')+'">'+mode+'</div><div class="detail-head"><h2 id="worktitle">'+w.title+'</h2><small>'+w.credit+'</small></div><p class="notes">'+w.text+'</p><div class="progressline"><span id="caption">'+(movie?'选取镜头，跳转播放':'')+'</span>'+(multi?'<div class="switches"><button id="prev">上一'+(movie?'镜':'张')+'</button><button id="next">下一'+(movie?'镜':'张')+'</button></div>':'')+'</div>'+(multi?'<div class="chapters">'+list+'</div>':'')+'<button class="next">下一件作品 · '+allWorks[(allWorks.indexOf(w)+1)%allWorks.length].title+'</button>';
 viewer.classList.toggle("commerce",w.group==='电商');
 if(w.group==='电商'){
   $('.notes').insertAdjacentHTML('afterend','<div class="aiLabel">选品展示 · AI 场景示意，非原店截图</div>');
   all('.chapter').forEach((b,i)=>b.querySelector('img').style.objectPosition=['center','left','right'][i]);
 }
 const more=quickLink(w)+(movie?'<a class="raw" href="'+path(w.video)+'" target="_blank" rel="noopener">单独打开视频</a>':'');
 if(more) $('.next').insertAdjacentHTML('beforebegin',more);
 if($('.readcase'))$('.readcase').onclick=()=>{if(w.book){openWork(getWork(w.back));return}const [i,j]=caseMap[w.id];collections[i].back=w.id;openWork(collections[i]);selectFrame(j)};
 if(!viewer.open)viewer.showModal();
 viewer.scrollTop=0;tick();
 if(route){
   const addr='#work/'+w.id;
   if(location.hash.startsWith('#work/'))history.replaceState(history.state,'',addr);
   else history.pushState({fromGallery:true},'',addr)
 }
 if(multi){$('#prev').onclick=()=>selectFrame(frame-1,true);$('#next').onclick=()=>selectFrame(frame+1,true);all('.chapter').forEach((b,j)=>b.onclick=()=>selectFrame(j,true))}
 if(movie){
   const vid=ins.querySelector('video');
   vid.ontimeupdate=()=>{if(w!==active)return;let j=0;w.shots.forEach((n,k)=>{if(vid.currentTime>=n-.02)j=k});if(j!==frame)selectFrame(j)};
   if(auto)vid.play().catch(()=>{});
 }else{
   const zoom=()=>{const el=$('.screen');const state=el.classList.toggle('zoom');el.scrollLeft=0;el.scrollTop=0;$('#enlarge').textContent=state?'还原':'放大'};
   $('#enlarge').className='fullimg';$('#picture').onclick=zoom;$('#enlarge').onclick=zoom;
   let start;$('#picture').ontouchstart=e=>{start=e.touches[0].clientX};$('#picture').ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>50&&!$('.zoom')&&multi)selectFrame(frame-(dx>0?1:-1))}
 }
 selectFrame(0);
 $('.next').onclick=()=>openWork(allWorks[(allWorks.indexOf(w)+1)%allWorks.length],false)
}
function closeWork(){if(viewer.open)viewer.close();if(location.hash.startsWith('#work/')){if(history.state?.fromGallery)history.back();else history.replaceState(null,'','#works')}}
viewer.addEventListener('close',()=>{stop();active=null;ins.replaceChildren();unfreeze()});
viewer.addEventListener('cancel',e=>{e.preventDefault();closeWork()});
viewer.addEventListener('click',e=>{if(e.target===viewer&&e.clientX!==undefined){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeWork()}});
$('#close').onclick=closeWork;
viewer.addEventListener('keydown',e=>{if(active&&!active.video&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();selectFrame(frame+(e.key==='ArrowRight'?1:-1))}});
function route(){let item=allWorks.concat(collections).find(w=>location.hash==='#work/'+w.id);if(item&&item!==active)openWork(item,false,false);else if(!item&&viewer.open)viewer.close()}
window.addEventListener('hashchange',route);route();


let originX=0,originY=0;
const stage=document.querySelector('.hero');
stage.addEventListener('touchstart',e=>{originX=e.touches[0].clientX;originY=e.touches[0].clientY},{passive:true});
stage.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-originX,dy=e.changedTouches[0].clientY-originY;if(Math.abs(dx)>65&&Math.abs(dy)<Math.abs(dx)*.6)showHero((hero+(dx<0?1:highlights.length-1))%highlights.length)},{passive:true});
stage.addEventListener('mousemove',e=>{if(!reduce&&matchMedia('(hover:hover)').matches&&!loop.classList.contains('ready')&&doMotion)$('#cover').style.transform='scale(1.035) translate('+((.5-e.clientX/innerWidth)*2)+'%,'+((.5-e.clientY/innerHeight)*1.8)+'%)'});
stage.addEventListener('mouseleave',()=>$('#cover').style.transform='');
