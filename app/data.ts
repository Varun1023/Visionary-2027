export type Photo={id:string; title:string; category:string; tags:string; src:string; credit?:string};
export const categories=[
 {name:'Career & study',emoji:'✷',color:'#b8c9ff',goals:['Land my dream job','Ace my studies','Start a business','Learn a new skill','Build my portfolio']},
 {name:'Money & freedom',emoji:'✦',color:'#d9f76b',goals:['Save more money','Build an emergency fund','Earn more','Invest in my future','Become independent']},
 {name:'Health & fitness',emoji:'✿',color:'#ffc2d8',goals:['Move more','Get stronger','Eat nourishing food','Sleep better','Build a fitness routine']},
 {name:'Travel & adventure',emoji:'☀',color:'#ffb479',goals:['Explore a new country','Take a road trip','See mountains','Visit the ocean','Discover a new city']},
 {name:'Love & connection',emoji:'♡',color:'#e0c7ff',goals:['Make deeper friendships','Spend time with family','Find love','Meet new people','Create memories']},
 {name:'Mind & growth',emoji:'✧',color:'#ffe265',goals:['Find inner peace','Read more books','Journal regularly','Build confidence','Practice mindfulness']},
 {name:'Dream lifestyle',emoji:'⌂',color:'#a8e4cb',goals:['Create my dream home','Build a slow morning routine','Find work-life balance','Make my space beautiful','Enjoy little things']},
 {name:'Creativity & hobbies',emoji:'✎',color:'#f9a7db',goals:['Make more art','Start a creative project','Try new hobbies','Take more photos','Write something']},
];
const rows=[
 ['career','Dream workspace',0,'job work office computer desk portfolio business career'],
 ['study','Study season',0,'study school college notes exams learning writing'],
 ['workspace','Build something',0,'coding software developer computer technology business skill'],
 ['money','Financial freedom',1,'savings money wealth independence earn investing'],
 ['finance','Invest in myself',1,'finance investing stocks market money growth'],
 ['fitness','Stronger every day',2,'gym exercise workout fitness muscle strength'],
 ['run','Keep moving',2,'running sports athletic motion fitness exercise'],
 ['food','Nourish myself',2,'healthy food salad vegetables cooking wellness meals'],
 ['wellness','Mindful moments',5,'peace meditate yoga mental calm sleep wellness'],
 ['travel','Open roads',3,'adventure travel road trip outdoors freedom'],
 ['paris','Paris is calling',3,'paris france europe travel city architecture'],
 ['beach','Ocean days',3,'ocean beach sea holiday sun travel'],
 ['mountains','New heights',3,'mountains hike adventure nature travel'],
 ['city','Big city dreams',3,'new york city skyline career travel'],
 ['friends','My favorite people',4,'friends friendship connection memories social community'],
 ['love','A little more love',4,'love couple relationship connection'],
 ['books','Read and grow',5,'books reading education library knowledge'],
 ['journal','A fresh page',5,'journaling writing goals notes mindset affirmations'],
 ['nature','Room to breathe',5,'nature peaceful outdoor forest mindful calm'],
 ['home','Home of my dreams',6,'home interior furniture apartment living dream'],
 ['interior','Make space for joy',6,'interior design aesthetic room home minimal'],
 ['coffee','Slow mornings',6,'coffee slow living morning cafe ritual'],
 ['art','Create more',7,'art painting creativity hobbies creative canvas'],
 ['flowers','Little beautiful things',7,'flowers garden photography aesthetic color nature'],
] as const;
export const photos:Photo[]=rows.map(([id,title,c,tags])=>({id,title,category:categories[c].name,tags,src:'/photos/'+id+'.jpg',credit:'Unsplash'}));
export type Template={id:string;name:string;description:string;bg:string;ink:string;accent:string;font:string;layout:string};
export const templates:Template[]=[
 {id:'main',name:'Main Character Energy',description:'Bold, bright, maximalist.',bg:'#ffeed2',ink:'#251e29',accent:'#ff68a5',font:'Anton',layout:'scrap'},
 {id:'retro',name:'Retro Dreams',description:'Groovy colors, vintage vibes.',bg:'#f8a96c',ink:'#553016',accent:'#ffe26c',font:'Shrikhand',layout:'mosaic'},
 {id:'soft',name:'Dream Girl Era',description:'Blush, bows and soft dreams.',bg:'#ffe2ee',ink:'#8e315b',accent:'#ceafff',font:'Caveat',layout:'grid'},
 {id:'locked',name:'Locked In',description:'Focused, confident, graphic.',bg:'#202126',ink:'#fff9e9',accent:'#dcf76c',font:'Anton',layout:'mosaic'},
 {id:'future',name:'Future Loading',description:'Lime, lilac and a little chaos.',bg:'#c6bcff',ink:'#231d32',accent:'#d8f873',font:'Bricolage Grotesque',layout:'scrap'},
 {id:'minimal',name:'Less Is More',description:'Clean, calm, editorial.',bg:'#f6f1e5',ink:'#454033',accent:'#d5c6a9',font:'Georgia',layout:'grid'},
];
export const samplePhotos=['paris','career','flowers','beach','fitness','home','journal','friends'].map(id=>photos.find(p=>p.id===id)!);
export type Slot={x:number;y:number;w:number;h:number;angle:number};
export function slots(n:number,layout:string,landscape=false):Slot[]{
 const cols=landscape?Math.min(n,4):n<=4?2:n<=9?3:4;
 const rows=Math.ceil(n/cols); const top=.22,bottom=.89; const pad=.055,gap=.021;
 const result:Slot[]=[];
 for(let i=0;i<n;i++){const ri=Math.floor(i/cols),count=Math.min(cols,n-ri*cols),ci=i%cols,w=(1-2*pad-gap*(count-1))/count,h=(bottom-top-gap*(rows-1))/rows;
 const angle=layout==='scrap'?[ -3,2,-1,3,-2,1][i%6]:0;
 result.push({x:pad+ci*(w+gap),y:top+ri*(h+gap),w,h,angle});}
 if(layout==='mosaic'&&n===3&&!landscape){return [{x:.055,y:.22,w:.89,h:.325,angle:0},{x:.055,y:.565,w:.435,h:.325,angle:0},{x:.51,y:.565,w:.435,h:.325,angle:0}];}
 if(layout==='mosaic'&&n===4&&!landscape){return [{x:.055,y:.22,w:.54,h:.67,angle:0},{x:.615,y:.22,w:.33,h:.21,angle:0},{x:.615,y:.45,w:.33,h:.21,angle:0},{x:.615,y:.68,w:.33,h:.21,angle:0}];}
 if(layout==='mosaic'&&n===6&&!landscape){return [{x:.055,y:.22,w:.52,h:.31,angle:0},{x:.595,y:.22,w:.35,h:.145,angle:0},{x:.595,y:.385,w:.35,h:.145,angle:0},{x:.055,y:.55,w:.28,h:.34,angle:0},{x:.355,y:.55,w:.29,h:.34,angle:0},{x:.665,y:.55,w:.28,h:.34,angle:0}];}
 return result;
}
export const vibes=['Bold & ambitious','Soft & peaceful','Adventurous & free','Creative & colorful','Minimal & focused','Balanced & happy'];
export const words=['Growth','Discipline','Joy','Courage','Abundance','Balance','Confidence','Freedom','Focus','Love'];
