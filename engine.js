/* Nexo 1.1.0 — GPL-3.0-or-later. Motor independiente de la interfaz. */
(function(root){
'use strict';
const AZ='abcdefghijklmnopqrstuvwxyz', ES='abcdefghijklmnñopqrstuvwxyz';
const HEB='אבגדהוזחטיכלמנסעפצקרשת', GREEK='αβγδεϛζηθικλμνξοπϟρστυφχψωϡ';
const finals={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};
const digital=n=>{n=BigInt(n);return n===0n?0n:1n+(n<0n?-n-1n:n-1n)%9n;};
const sumDigits=n=>[...String(n).replace('-','')].reduce((s,x)=>s+Number(x),0);
const zipMap=(letters,values)=>Object.fromEntries([...letters].map((l,i)=>[l,String(typeof values==='function'?values(i):values[i])]));
const standard=i=>i<9?i+1:i<18?(i-8)*10:(i-17)*100;
const primes=[];for(let n=2;primes.length<52;n++)if(!primes.some(p=>p*p<=n&&n%p===0))primes.push(n);
const fib=[1,1];while(fib.length<52)fib.push(fib.at(-1)+fib.at(-2));
const ciphers=[];
function add(id,name,alphabet,values,group,description,extra={}){const c={id,name,map:zipMap(alphabet,values),group,description,operation:'sum',...extra};ciphers.push(c);return c;}
for(const [id,name,alpha] of [['en','Inglés',AZ],['es','Español · Ñ',ES]]){
 const N=alpha.length, group=id==='es'?'Español':'Básicos';
 add(id+'-ordinal',id==='en'?'Ordinal':'Ordinal español',alpha,i=>i+1,group,`${N} letras. A=1; ${id==='es'?'Ñ=15; ':''}Z=${N}.`);
 add(id+'-reduction',id==='en'?'Reducción':'Reducción española',alpha,i=>Number(digital(i+1)),group,'Se reduce cada letra a 1–9 y después se suman sus valores.');
 add(id+'-reverse',id==='en'?'Inverso':'Inverso español',alpha,i=>N-i,group,`Alfabeto de ${N} letras invertido. A=${N}; Z=1.`);
 add(id+'-reverse-reduction',id==='en'?'Reducción inversa':'Reducción inversa española',alpha,i=>Number(digital(N-i)),group,'Se reduce el valor ordinal inverso de cada letra.');
}
add('standard','Standard / Extended',AZ,standard,'Extendidos','Unidades 1–9, decenas 10–90 y centenas 100–800.');
add('reverse-standard','Standard inverso',AZ,i=>standard(25-i),'Extendidos','Tabla Standard recorrida en orden inverso.');
add('latin','Latin / Jewish',AZ,[1,2,3,4,5,6,7,8,9,600,10,20,30,40,50,60,70,80,90,100,200,700,900,300,400,500],'Tradiciones','Tabla latina: J=600, V=700, W=900. No es el alfabeto hebreo.');
for(const [id,name,fn] of [
 ['sumerian','Sumerian ×6',i=>(i+1)*6],['reverse-sumerian','Sumerian inverso',i=>(26-i)*6],
 ['satanic','Satanic',i=>i+36],['reverse-satanic','Satanic inverso',i=>61-i],
 ['primes','Primos',i=>primes[i]],['reverse-primes','Primos inversos',i=>primes[25-i]],
 ['squares','Cuadrados',i=>(i+1)**2],['reverse-squares','Cuadrados inversos',i=>(26-i)**2],
 ['triangular','Triangulares',i=>(i+1)*(i+2)/2],['reverse-triangular','Triangulares inversos',i=>(26-i)*(27-i)/2],
 ['fibonacci','Fibonacci',i=>fib[i]],['single-reduction','Reducción simple',i=>sumDigits(i+1)]
])add(id,name,AZ,fn,'Matemáticos',id==='fibonacci'?'F₁=1, F₂=1; valores sucesivos por letra.':id==='single-reduction'?'Una sola suma de dígitos por letra; S=10.':`${name}. Consulta la tabla exacta de letras y valores.`);
add('chaldean','Chaldean',AZ,i=>{const l=AZ[i];return ['aijqy','bkr','cgls','dmt','ehnx','uvw','oz','fp'].findIndex(s=>s.includes(l))+1;},'Tradiciones','Grupos caldeos 1–8. No se asigna 9 a ninguna letra.');
add('septenary','Septenary',AZ,i=>{const k=i%13;return k<7?k+1:13-k;},'Tradiciones','Dos series simétricas 1,2,3,4,5,6,7,6,5,4,3,2,1.');
add('alw','English Qaballa · ALW','alwhsdozkvgrcnyjufqbmxitep',i=>i+1,'Tradiciones','Orden ALWHSDOZKVGRCNYJUFQBMXITEP; valores 1–26.');
add('trigrammaton','Trigrammaton Qabalah','ilchpaxjwtogfersqkyzbmv dnu'.replace(/ /g,''),i=>i,'Tradiciones','Correspondencias ternarias: I=0, L=1…U=25. &=26.',{map:{...zipMap('ilchpaxjwtogfersqkyzbmv dnu'.replace(/ /g,''),i=>i),'&':'26'}});
add('alphanumeric','Alfanumérico · base 36','0123456789'+AZ,i=>i,'Extendidos','0–9=0–9 y A–Z=10–35.');
add('caps-added','Capitales añadidas',AZ+AZ.toUpperCase(),i=>i+1,'Extendidos','a–z=1–26 y A–Z=27–52. Distingue mayúsculas.',{caseSensitive:true});
add('caps-mixed','Capitales alternadas',[...AZ].map(l=>l+l.toUpperCase()).join(''),i=>i+1,'Extendidos','a=1, A=2, b=3, B=4…z=51, Z=52.',{caseSensitive:true});
for(const [id,label,letters] of [['kv','KV','kv'],['skv','SKV','skv']])add('exception-'+id,label+' Exception',AZ,i=>letters.includes(AZ[i])?([11,22].includes(i+1)?i+1:sumDigits(i+1)):Number(digital(i+1)),'Extendidos',`Excepciones: K=11, V=22${id==='skv'?', S=10':''}; reduce el resto completamente.`);
for(const [id,label,letters] of [['ep','EP','ep'],['ehp','EHP','ehp']])add('exception-'+id,label+' Exception inversa',AZ,i=>letters.includes(AZ[i])?([11,22].includes(26-i)?26-i:sumDigits(26-i)):Number(digital(26-i)),'Extendidos',`Excepciones inversas: E=22, P=11${id==='ehp'?', H=10':''}; reducción completa para las demás.`);
for(const [id,name,fn] of [['hebrew','Hebreo · estándar',standard],['hebrew-gadol','Hebreo · Gadol',standard],['hebrew-katan','Hebreo · Katan',i=>Number(digital(standard(i)))],['hebrew-ordinal','Hebreo · Siduri',i=>i+1]]){
 const c=add(id,name,HEB,fn,'Hebreo',id==='hebrew-gadol'?'Finales ך ם ן ף ץ = 500,600,700,800,900.':'22 letras; se omiten niqqud y cantilación. Las finales conservan el valor de su letra.');
 for(const [j,[f,b]] of Object.entries(Object.entries(finals)))c.map[f]=id==='hebrew-gadol'?String(500+Number(j)*100):c.map[b];
}
for(const [id,name,fn] of [['greek','Griego · Isopsefía',standard],['greek-ordinal','Griego · Ordinal histórico',i=>i+1],['greek-reduction','Griego · Reducción',i=>Number(digital(standard(i)))]]){
 const c=add(id,name,GREEK,fn,'Griego','27 posiciones históricas, con stigma/digamma, koppa y sampi. σ=ς. Se omiten acentos y espíritus.');c.map['ς']=c.map['σ'];c.map['ϝ']=c.map['ϛ'];
}
function normalize(text,cipher,opts={}){
 let s=String(text).normalize('NFC');
 // La ñ se preserva antes de descomponer los demás signos en el modo español.
 const keepEnye=Object.hasOwn(cipher.map,'ñ')||Object.hasOwn(cipher.map,'Ñ');
 if(opts.accents!==false)s=s.replace(/ñ/g,keepEnye?'\uE000':'n').replace(/Ñ/g,keepEnye?'\uE001':'N').normalize('NFD').replace(/\p{M}/gu,'').replace(/\uE000/g,'ñ').replace(/\uE001/g,'Ñ');
 if(!cipher.caseSensitive)s=s.toLowerCase();
 return s.replace(/ß/g,'ss').replace(/æ/g,'ae').replace(/œ/g,'oe').replace(/ײ/g,'יי').replace(/ױ/g,'וי').replace(/װ/g,'וו');
}
function calculate(text,cipher,opts={}){
 if(typeof cipher==='string')cipher=ciphers.find(c=>c.id===cipher);
 if(!cipher)throw Error('Cifrado desconocido.');
 if(String(text).length>200000)throw Error('El límite por texto es de 200.000 caracteres.');
 const normalized=normalize(text,cipher,opts),words=[],letters=[],ignored=new Set(),details=opts.details!==false;
 let word=[],wordText='',wordCount=0,wordLength=0,position=0,running=0n,total=0n,wordTotal=0n;
 const op=opts.operation||cipher.operation||'sum',power=Number(opts.power||cipher.power||2);
 if(!['sum','product','squares','power','cumulative','position'].includes(op))throw Error('Operación no válida.');
 if(!Number.isInteger(power)||power<1||power>12)throw Error('La potencia debe estar entre 1 y 12.');
 if(op==='product'){total=1n;wordTotal=1n;}
 function flush(){if(wordLength){wordCount++;if(details)words.push({text:wordText,letters:word,total:wordTotal});word=[];wordText='';wordLength=0;wordTotal=op==='product'?1n:0n;}}
 for(const letter of normalized){
  let raw=cipher.map[letter];
  if(raw===undefined&&/\d/u.test(letter)&&opts.numbers==='digits')raw=letter;
  if(raw===undefined){if(/\s/u.test(letter))flush();else if(/[\p{L}\p{N}]/u.test(letter))ignored.add(letter);continue;}
  position++;wordLength++;const value=BigInt(raw);running+=value;
  let contribution=value;if(op==='squares')contribution=value*value;if(op==='power')contribution=value**BigInt(power);if(op==='position')contribution=value*BigInt(position);if(op==='cumulative')contribution=running;
  if(op==='product'){total*=value;wordTotal*=value;if(position%64===0&&total.toString().length>12000)throw Error('El producto supera 12.000 dígitos; utiliza un texto más corto.');}else{total+=contribution;wordTotal+=contribution;}
  if(details){const item={letter,value,contribution,position};word.push(item);letters.push(item);wordText+=letter;}
 }
 flush();if(!position)total=null;if(op==='product'&&total!==null&&total.toString().length>12000)throw Error('El producto supera 12.000 dígitos; utiliza un texto más corto.');
 return {total,letters,words,letterCount:position,wordCount,normalized,ignored:[...ignored],root:total===null?null:digital(total),operation:op};
}
function validateCustom(o){
 if(!o||typeof o.name!=='string'||!o.name.trim()||o.name.length>80)throw Error('Escribe un nombre de hasta 80 caracteres.');
 if(!o.map||typeof o.map!=='object'||Array.isArray(o.map))throw Error('La tabla debe ser un objeto de letras y valores.');
 const entries=Object.entries(o.map);if(entries.length<1||entries.length>300)throw Error('La tabla debe tener entre 1 y 300 caracteres.');
 const map={};for(const [l,v]of entries){if([...l.normalize('NFC')].length!==1||!/^\d{1,15}$/.test(String(v)))throw Error('Usa un carácter y un entero no negativo de hasta 15 dígitos por entrada.');const key=o.caseSensitive?l.normalize('NFC'):l.normalize('NFC').toLowerCase();if(Object.hasOwn(map,key))throw Error('Hay caracteres equivalentes duplicados; activa la distinción de mayúsculas.');map[key]=String(v);}
 return {id:String(o.id?.startsWith('custom-')?o.id:'custom-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8)).replace(/[^a-zA-Z0-9_-]/g,''),name:o.name.trim(),map,group:'Personales',description:String(o.description||'Cifrado definido por ti.').slice(0,300),caseSensitive:!!o.caseSensitive,operation:'sum',custom:true};
}
function parseDate(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s))throw Error('Introduce una fecha AAAA-MM-DD.');const [y,m,d]=s.split('-').map(Number);if(y<1||y>9999)throw Error('Años admitidos: 0001–9999.');const x=new Date(0);x.setUTCHours(0,0,0,0);x.setUTCFullYear(y,m-1,d);if(x.getUTCFullYear()!==y||x.getUTCMonth()!==m-1||x.getUTCDate()!==d)throw Error('La fecha no existe.');return x;}
const iso=d=>d.toISOString().slice(0,10);
function shiftDate(s,{years=0,months=0,weeks=0,days=0}={}){
 const d=parseDate(s),y=d.getUTCFullYear(),m=d.getUTCMonth(),day=d.getUTCDate();
 if(![years,months,weeks,days].every(Number.isInteger))throw Error('Los intervalos deben ser enteros.');
 const target=new Date(0);target.setUTCHours(0,0,0,0);target.setUTCFullYear(y+years,m+months+1,0);const end=target.getUTCDate();target.setUTCDate(Math.min(day,end));target.setUTCDate(target.getUTCDate()+weeks*7+days);if(target.getUTCFullYear()<1||target.getUTCFullYear()>9999)throw Error('El resultado queda fuera de 0001–9999.');return iso(target);
}
function dateDiff(a,b,inclusive=false){
 const da=parseDate(a),db=parseDate(b),sign=db<da?-1:1,start=sign===1?a:b,end=sign===1?b:a;
 const total=Math.round((db-da)/86400000),startD=parseDate(start),endD=parseDate(end);
 let months=(endD.getUTCFullYear()-startD.getUTCFullYear())*12+endD.getUTCMonth()-startD.getUTCMonth();
 if(parseDate(shiftDate(start,{months}))>endD)months--;
 const rest=Math.round((endD-parseDate(shiftDate(start,{months})))/86400000);
 const counted=total+(inclusive?sign:0);
 return {days:counted,elapsedDays:total,weeks:Math.trunc(counted/7),weekDays:Math.abs(counted)%7,years:sign*Math.floor(months/12),months:sign*(months%12),totalMonths:sign*months,remainingDays:sign*rest,sign};
}
function dateNumerology(s){const d=parseDate(s),y=d.getUTCFullYear(),m=d.getUTCMonth()+1,day=d.getUTCDate();return {digits:sumDigits(String(y)+String(m)+String(day)),root:Number(digital(sumDigits(String(y)+String(m)+String(day)))),components:day+m+y,shortYear:day+m+(y%100),dayOfYear:Math.round((d-parseDate(String(y).padStart(4,'0')+'-01-01'))/86400000)+1,daysLeft:Math.round((parseDate(String(y).padStart(4,'0')+'-12-31')-d)/86400000)};}
function gregJdn(y,m,d){const a=Math.floor((14-m)/12);y+=4800-a;m+=12*a-3;return d+Math.floor((153*m+2)/5)+365*y+Math.floor(y/4)-Math.floor(y/100)+Math.floor(y/400)-32045;}
function julianJdn(y,m,d){const a=Math.floor((14-m)/12);y+=4800-a;m+=12*a-3;return d+Math.floor((153*m+2)/5)+365*y+Math.floor(y/4)-32083;}
function fromJdn(j,julian=false){let b,c;if(julian){b=0;c=j+32082;}else{const a=j+32044;b=Math.floor((4*a+3)/146097);c=a-Math.floor(146097*b/4);}const d=Math.floor((4*c+3)/1461),e=c-Math.floor(1461*d/4),m=Math.floor((5*e+2)/153);return {year:100*b+d-4800+Math.floor(m/10),month:m+3-12*Math.floor(m/10),day:e-Math.floor((153*m+2)/5)+1};}
const objIso=o=>`${String(o.year).padStart(4,'0')}-${String(o.month).padStart(2,'0')}-${String(o.day).padStart(2,'0')}`;
function islamicJdn(y,m,d){return d+Math.ceil(29.5*(m-1))+(y-1)*354+Math.floor((3+11*y)/30)+1948439;}
function fromIslamicJdn(j){let y=Math.floor((30*(j-1948440)+10646)/10631);while(islamicJdn(y+1,1,1)<=j)y++;while(islamicJdn(y,1,1)>j)y--;let m=1;while(m<12&&islamicJdn(y,m+1,1)<=j)m++;return {year:y,month:m,day:j-islamicJdn(y,m,1)+1};}
function calendars(s){const [y,m,d]=s.split('-').map(Number);parseDate(s);const j=gregJdn(y,m,d);let hebrew='No disponible';try{hebrew=new Intl.DateTimeFormat('es-u-ca-hebrew',{dateStyle:'long',timeZone:'UTC'}).format(parseDate(s));}catch{}
 return {gregorian:s,julian:objIso(fromJdn(j,true)),islamic:objIso(fromIslamicJdn(j)),hebrew,jdn:j};}
function convertCalendar(y,m,d,calendar){if(![y,m,d].every(Number.isInteger)||y<1||m<1||d<1)throw Error('Introduce año, mes y día válidos.');const j=calendar==='julian'?julianJdn(y,m,d):islamicJdn(y,m,d);const back=calendar==='julian'?fromJdn(j,true):fromIslamicJdn(j);if(back.year!==y||back.month!==m||back.day!==d)throw Error('Fecha no válida para ese calendario.');const result=objIso(fromJdn(j));parseDate(result);return result;}
function integer(n){if(!/^-?\d{1,100}$/.test(String(n).trim()))throw Error('Introduce un entero de hasta 100 dígitos.');return BigInt(n);}
function sqrt(n){if(n<0n)throw Error('Raíz de un negativo.');if(n<2n)return n;let x=n,y=(x+1n)/2n;while(y<x){x=y;y=(x+n/x)/2n;}return x;}
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a;};
function modPow(a,b,m){let r=1n;while(b){if(b&1n)r=r*a%m;a=a*a%m;b>>=1n;}return r;}
function isPrime(n){n=BigInt(n);if(n<2n)return false;for(const p of [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n]){if(n===p)return true;if(n%p===0n)return false;}let d=n-1n,s=0;while(!(d&1n)){d>>=1n;s++;}for(const a of [2n,325n,9375n,28178n,450775n,9780504n,1795265022n]){if(a%n===0n)continue;let x=modPow(a%n,d,n);if(x===1n||x===n-1n)continue;let ok=false;for(let r=1;r<s;r++){x=x*x%n;if(x===n-1n){ok=true;break;}}if(!ok)return false;}return true;}
function factor(n){n=n<0n?-n:n;if(n>18446744073709551615n)throw Error('La factorización exacta de esta versión admite enteros de 64 bits.');if(n<2n)return [];
 let budget=200000;const result=[];
 function rho(n){if(n%2n===0n)return 2n;for(let c=1n;c<30n;c++){let x=2n,y=2n,d=1n;while(d===1n){if(--budget<=0)throw Error('Factorización demasiado costosa para este navegador.');x=(x*x+c)%n;y=(y*y+c)%n;y=(y*y+c)%n;d=gcd(x-y,n);}if(d!==n)return d;}throw Error('No se ha completado la factorización.');}
 function split(v){if(v===1n)return;if(isPrime(v)){result.push(v);return;}const d=rho(v);split(d);split(v/d);}split(n);return result.sort((a,b)=>a<b?-1:a>b?1:0);
}
function numberProperties(input){const n=integer(input),a=n<0n?-n:n,s=sqrt(a),t=sqrt(8n*a+1n);let fs=null,factorError='';try{fs=factor(a);}catch(e){factorError=e.message;}
 let divisors=[],count=null,sum=null;if(fs&&a>0n){const powers=new Map();fs.forEach(p=>powers.set(p,(powers.get(p)||0)+1));count=1n;sum=1n;divisors=[1n];for(const [p,k]of powers){count*=BigInt(k+1);sum*=(p**BigInt(k+1)-1n)/(p-1n);const prev=[...divisors];let q=1n;for(let j=1;j<=k;j++){q*=p;for(const d of prev){if(divisors.length<5000)divisors.push(d*q);}}}divisors.sort((a,b)=>a<b?-1:1);}
 const isSquare=s*s===a,triangular=t*t===8n*a+1n,f1=sqrt(5n*a*a+4n),f2=a?sqrt(5n*a*a-4n):0n;
 return {n,root:digital(a),prime:a<=18446744073709551615n?isPrime(n):null,factors:fs,factorError,divisors,divisorCount:count,divisorSum:sum,square:n>=0n&&isSquare?s:null,triangular:n>=0n&&triangular?(t-1n)/2n:null,fibonacci:n>=0n&&(f1*f1===5n*a*a+4n||(a>0n&&f2*f2===5n*a*a-4n)),binary:n.toString(2),hex:n.toString(16),octal:n.toString(8)};
}
function fromBase(text,base){base=Number(base);if(!Number.isInteger(base)||base<2||base>36)throw Error('Bases admitidas: 2–36.');text=text.trim().toLowerCase();let sign=1n;if(text[0]==='-'){sign=-1n;text=text.slice(1);}if(!text||text.length>500)throw Error('Escribe entre 1 y 500 dígitos.');let n=0n;for(const c of text){const d='0123456789abcdefghijklmnopqrstuvwxyz'.indexOf(c);if(d<0||d>=base)throw Error(`El carácter ${c} no pertenece a la base ${base}.`);n=n*BigInt(base)+BigInt(d);}return sign*n;}
function sequence(kind,k){k=Number(k);if(!Number.isInteger(k)||k<0||k>100000)throw Error('Índice admitido: 0–100.000.');const n=BigInt(k);if(kind==='square')return n*n;if(kind==='cube')return n*n*n;if(kind==='triangular')return n*(n+1n)/2n;if(kind==='tetrahedral')return n*(n+1n)*(n+2n)/6n;if(kind==='pentagonal')return n*(3n*n-1n)/2n;if(kind==='hexagonal')return n*(2n*n-1n);if(kind==='fibonacci'){if(k>10000)throw Error('Fibonacci admite índices hasta 10.000.');let a=0n,b=1n;for(let i=0;i<k;i++)[a,b]=[b,a+b];return a;}if(kind==='prime'){if(!k)throw Error('El primer primo tiene índice 1.');const bound=k<6?16:Math.ceil(k*(Math.log(k)+Math.log(Math.log(k))))+10,sieve=new Uint8Array(bound+1);for(let p=2;p*p<=bound;p++)if(!sieve[p])for(let q=p*p;q<=bound;q+=p)sieve[q]=1;let count=0;for(let p=2;p<=bound;p++)if(!sieve[p]&&++count===k)return BigInt(p);}throw Error('Secuencia desconocida.');}
function numberWords(input,lang='es'){
 let n=integer(input);if(n<0n)return(lang==='es'?'menos ':'minus ')+numberWords(-n,lang);if(n>999999999999n)throw Error('La escritura en letras admite hasta 999.999.999.999.');n=Number(n);
 if(lang==='en'){const u=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],t=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];function f(x){if(x<20)return u[x];if(x<100)return t[Math.floor(x/10)]+(x%10?' '+u[x%10]:'');if(x<1000)return u[Math.floor(x/100)]+' hundred'+(x%100?' '+f(x%100):'');for(const [v,w]of [[1e9,'billion'],[1e6,'million'],[1000,'thousand']])if(x>=v)return f(Math.floor(x/v))+' '+w+(x%v?' '+f(x%v):'');}return f(n);}
 const u=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'],t=['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'],h=['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];
 const ap=s=>s.replace(/veintiuno$/,'veintiún').replace(/ y uno$/,' y un').replace(/(^| )uno$/,'$1un');
 function f(x){if(x<30)return u[x];if(x<100)return t[Math.floor(x/10)]+(x%10?' y '+u[x%10]:'');if(x===100)return'cien';if(x<1000)return h[Math.floor(x/100)]+(x%100?' '+f(x%100):'');if(x<1e6)return(Math.floor(x/1000)===1?'mil':ap(f(Math.floor(x/1000)))+' mil')+(x%1000?' '+f(x%1000):'');return(Math.floor(x/1e6)===1?'un millón':ap(f(Math.floor(x/1e6)))+' millones')+(x%1e6?' '+f(x%1e6):'');}return f(n);
}
function dateWords(s,lang='es'){const d=parseDate(s);return lang==='en'?`${new Intl.DateTimeFormat('en',{month:'long',timeZone:'UTC'}).format(d)} ${numberWords(d.getUTCDate(),'en')} ${numberWords(d.getUTCFullYear(),'en')}`:`${numberWords(d.getUTCDate())} de ${new Intl.DateTimeFormat('es',{month:'long',timeZone:'UTC'}).format(d)} de ${numberWords(d.getUTCFullYear())}`;}
const api={AZ,ES,HEB,GREEK,ciphers,digital,normalize,calculate,validateCustom,parseDate,iso,shiftDate,dateDiff,dateNumerology,calendars,convertCalendar,gregJdn,julianJdn,fromJdn,fromIslamicJdn,islamicJdn,integer,sqrt,gcd,isPrime,factor,numberProperties,fromBase,sequence,numberWords,dateWords};
if(typeof module!=='undefined'&&module.exports)module.exports=api;root.Nexo=api;
})(typeof globalThis!=='undefined'?globalThis:this);
