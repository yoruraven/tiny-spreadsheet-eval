import{mkdirSync as M,readdirSync as R,readFileSync as F,writeFileSync as W}from'node:fs';
import{join as J}from'node:path';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,EP=Date.UTC(1899,11,30),NR=/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?%?$/;
const eV={e:'#VALUE!'},eD={e:'#DIV/0!'},eR={e:'#REF!'},eN={e:'#NAME?'},eA={e:'#N/A'},eU={e:'#NUM!'},eC={e:'#CIRC!'};
const tn=v=>{if(v==null)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v?.e)return v;const s=v.trim();if(!NR.test(s))return eV;return Number(s.replace('%',''))/(s.endsWith('%')?100:1)};
const tt=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':v?.e?v:''+Number(v.toPrecision(15));
const tb=v=>typeof v=='boolean'?v:typeof v=='number'?v!=0:v==null?false:v?.e?v:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:eV;
const ti=v=>{const n=tn(v);return n?.e?n:Math.trunc(n)};
const fn=x=>isFinite(x)?x||0:eU;
const rk=v=>v==null?-1:typeof v=='number'?0:typeof v=='string'?1:2;
const rw=(a,b)=>typeof a=='number'?Math.sign(a-b):typeof a=='string'?((a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:a>b?1:0):(a?1:0)-(b?1:0);
const cp=(a,b,o)=>{const z=(v,t)=>v==null?(t==null||typeof t=='number'?0:typeof t=='string'?'':false):v;a=z(a,b);b=z(b,a);const c=rk(a)-rk(b)||rw(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0};
const lk=(v,L,t)=>{let f=-1;for(let i=0;i<L.length;i++){const c=L[i];if(c==null||c?.e||typeof c!=typeof v)continue;const d=rw(c,v);if(t==0){if(d==0)return i}else{if(d>0)break;f=i}}return f};
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
const P=s=>{const t=[];let m,i=0;TR.lastIndex=0;while(TR.lastIndex<s.length&&(m=TR.exec(s)))t.push(m);const op=v=>t[i]?.[5]===v;const bn=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};const pr=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const q=x[3].replaceAll('$','').split(':').map(at);const[a,b=a]=q;return a[0]==b[0]&&a[1]==b[1]?['c',a[0],a[1]]:['r',a[0],a[1],b[0],b[1]]}if(x[4]){const w=x[4].toUpperCase(),A=[];if(!op('('))return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['w',w];for(i++;!op(')');op(',')&&i++)A.push(cm());return i++,['f',w,A]}const e=cm();return i++,e};const un=()=>op('-')||op('+')?['u',t[i++][5],un()]:pr();const pc=()=>{let a=un();for(;op('%');i++)a=['%',a];return a};const cm=bn(bn(bn(bn(bn(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cm()};
const rf=(n,o)=>{const k=n[0];if(k=='c')o.add(n[2]*32+n[1]);else if(k=='r')for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.add(r*32+c);else if(k=='b'){rf(n[2],o);rf(n[3],o)}else if(k=='u')rf(n[2],o);else if(k=='%')rf(n[1],o);else if(k=='f')for(const a of n[2])rf(a,o)};
const fv=v=>v==null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?.e||(v?'TRUE':'FALSE');
const WB=t=>{
const C=new Map(),Q=[];
for(const L of t.split('\n')){if(!L)continue;const y=L.indexOf('\t'),T=L.slice(0,y),S=L.slice(y+1),c=T.charCodeAt(0)-64,r=+T.slice(1),k=r*32+c;if(S[0]=='='){C.set(k,{a:P(S.slice(1))});Q.push([T,c,r])}else C.set(k,{v:S[0]=="'"?S.slice(1):{TRUE:true,FALSE:false}[S]??(/^-?\d+(\.\d+)?$/.test(S)?+S:S)})}
const Fk=[...C].flatMap(([k,x])=>x.a?[k]:[]),Aj=new Map();
for(const k of Fk){const s=new Set();rf(C.get(k).a,s);Aj.set(k,[...s].filter(x=>C.get(x)?.a))}
let Y=new Set();for(const k of Fk){const s=new Set(),q=[...Aj.get(k)];while(q.length){const x=q.pop();if(x==k){Y.add(k);break}if(s.has(x))continue;s.add(x);q.push(...Aj.get(x))}}
const V=(c,r)=>{const k=r*32+c,x=C.get(k);if(!x)return null;if('v'in x)return x.v;if(Y.has(k))return eC;return'm'in x?x.m:x.m=E(x.a)};
const cl=n=>{const o=[];if(n[0]=='c')return[V(n[1],n[2])];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(V(c,r));return o};
const H=x=>x[0]=='c'||x[0]=='r';
const cn=A=>{const o=[];for(const x of A){if(H(x)){for(const v of cl(x)){if(v?.e)return v;if(typeof v=='number')o.push(v)}}else{const v=E(x);if(v?.e)return v;const n=tn(v);if(n?.e)return n;o.push(n)}}return o};
const sd=(A,l)=>{const x=tt(E(A[0]));if(x?.e)return x;let n=1;if(A.length>1){const z=ti(E(A[1]));if(z?.e)return z;n=z}if(n<0)return eV;return l?x.slice(0,n):x.slice(-n)};
const dp=(A,k)=>{const v=E(A[0]);if(v?.e)return v;const n=tn(v);if(n?.e)return n;const s=Math.floor(n);if(!(s>=61&&s<=2958465))return eU;const d=new Date(EP+s*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const E=n=>{const k=n[0];if(k=='l')return n[1];if(k=='w')return eN;if(k=='c')return V(n[1],n[2]);if(k=='r')return eV;if(k=='u'){const v=E(n[2]);if(v?.e)return v;if(n[1]=='+')return v;const x=tn(v);return x?.e?x:-x||0}if(k=='%'){const v=E(n[1]);if(v?.e)return v;const x=tn(v);return x?.e?x:x/100}if(k=='b'){const l=E(n[2]);if(l?.e)return l;const r=E(n[3]);if(r?.e)return r;const o=n[1];if(o=='&')return tt(l)+tt(r);if('=<>'.includes(o[0]))return cp(l,r,o);const a=tn(l),b=tn(r);if(a?.e)return a;if(b?.e)return b;if(o=='/')return b?fn(a/b):eD;if(o=='^'){if(a==0)return b==0?eU:b<0?eD:0;const p=Math.pow(a,b);return isNaN(p)?eU:fn(p)}return fn({'+':a+b,'-':a-b,'*':a*b}[o])}const g=G[n[1]];return g?g(n[2]):eN};
const G={
SUM(A){const N=cn(A);return N?.e?N:fn(N.reduce((s,x)=>s+x,0))},
AVERAGE(A){const N=cn(A);return N?.e?N:N.length?fn(N.reduce((s,x)=>s+x,0)/N.length):eD},
MIN(A){const N=cn(A);return N?.e?N:N.length?Math.min(...N):0},
MAX(A){const N=cn(A);return N?.e?N:N.length?Math.max(...N):0},
COUNT(A){let n=0;for(const x of A){if(H(x)){for(const v of cl(x))n+=typeof v=='number'}else{const v=E(x);n+=typeof v=='number'||typeof v=='boolean'?1:typeof v=='string'&&!tn(v)?.e?1:0}}return n},
IF(A){const c=tb(E(A[0]));if(c?.e)return c;return c?E(A[1]):A[2]?E(A[2]):false},
VLOOKUP(A){const v=E(A[0]);if(v?.e)return v;if(v==null)return eA;const t=A[1];const c=ti(E(A[2]));if(c?.e)return c;const p=A.length>3?tb(E(A[3])):true;if(p?.e)return p;if(c>t[3]-t[1]+1)return eR;const i=lk(v,cl(['r',t[1],t[2],t[1],t[4]]),p?1:0);return i<0?eA:V(t[1]+c-1,t[2]+i)},
INDEX(A){const t=A[0];const h=t[4]-t[2]+1,w=t[3]-t[1]+1;let r,c;if(A.length>2){r=ti(E(A[1]));if(r?.e)return r;c=ti(E(A[2]));if(c?.e)return c}else{const a=ti(E(A[1]));if(a?.e)return a;if(h==1&&w>1){r=1;c=a}else{r=a;c=1}}if(r<1||c<1)return eV;if(r>h||c>w)return eR;return V(t[1]+c-1,t[2]+r-1)},
MATCH(A){const v=E(A[0]);if(v?.e)return v;if(v==null)return eA;const t=A[1];let y=1;if(A.length>2){const z=ti(E(A[2]));if(z?.e)return z;y=Math.sign(z)}const i=lk(v,cl(t),y);return i<0?eA:i+1},
CONCAT(A){let s='';for(const x of A){if(H(x)){for(const v of cl(x)){if(v?.e)return v;s+=tt(v)}}else{const v=E(x);if(v?.e)return v;s+=tt(v)}}return s},
LEFT(A){return sd(A,1)},
RIGHT(A){return sd(A,0)},
LEN(A){const x=tt(E(A[0]));return x?.e?x:x.length},
DATE(A){const y=ti(E(A[0]));if(y?.e)return y;const m=ti(E(A[1]));if(m?.e)return m;const d=ti(E(A[2]));if(d?.e)return d;if(y<1900||y>9999)return eU;const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s>=61&&s<=2958465?s:eU},
YEAR(A){return dp(A,0)},
MONTH(A){return dp(A,1)},
DAY(A){return dp(A,2)}};
return Q.map(([T,c,r])=>T+'\t'+fv(V(c,r))).join('\n')+'\n'};
for(const d of R(I).sort()){M(J(O,d),{recursive:true});W(J(O,d,'values.txt'),WB(F(J(I,d,'workbook.txt'),'utf8')))}
