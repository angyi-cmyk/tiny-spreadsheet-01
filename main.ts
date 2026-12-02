import*as f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=x=>({e:x}),K=v=>typeof v?.e=='string',F=x=>isFinite(x)?x:Z,W=v=>K(v)?v:Math.trunc(v),J=E('#VALUE!'),X=E('#N/A'),Z=E('#NUM!'),EP=Date.UTC(1899,11,30),
NT=/^\s*([+-]?(?:\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/,
N=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(K(v))return v;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v);return m?m[4]=='%'?+m[1]/100:+m[1]:J;},
T=v=>{if(typeof v=='string')return v;if(v==null)return '';if(K(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15);},
B=v=>{if(typeof v=='boolean')return v;if(K(v))return v;if(v==null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:J;},
nz=(v,t)=>v===null?(typeof t=='number'?0:typeof t=='string'?'':false):v,
rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,
Q=(a,b)=>{a=nz(a,b);b=nz(b,a);const r=rk(a),s=rk(b);if(r!==s)return r<s?-1:1;if(r===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}return a<b?-1:a>b?1:0;},
L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||K(x)||typeof x!=typeof v)continue;const o=Q(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;},
AC=(a,l,h)=>a.length<l||a.length>h,
TR=/(?:(\d+(\.\d+)?)|("([^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(:\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g,
tk=x=>{const c=x[0];if(c=='"')return[1,x.slice(1,-1).replaceAll('""','"')];if(c>='0'&&c<='9')return[0,+x];if(c=='$'||c>='A'&&c<='Z'||c>='a'&&c<='z'||c=='_')return/^\$?[A-Z]\$?[1-9]\d{0,2}(:\$?[A-Z]\$?[1-9]\d{0,2})?$/.test(x)?[2,x.replaceAll('$','')]:[3,x.toUpperCase()];return[4,x];},
rc=s=>[s.charCodeAt(0)-64,+s.slice(1)],
P=s=>{const t=s.match(TR).map(tk);let i=0;const op=v=>t[i]&&t[i][0]===4&&t[i][1]===v;
const bn=(n,o)=>()=>{let a=n();while(t[i]&&t[i][0]===4&&o.includes(t[i][1])){const p=t[i++][1];a=[7,p,a,n()];}return a;};
const pr=()=>{const u=t[i++];if(!u)throw 0;
if(u[0]<2)return[0,u[1]];
if(u[0]===2){const q=u[1].split(':'),a=rc(q[0]),b=rc(q[1]||q[0]);return q[1]?[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]];}
if(u[0]===3){if(op('(')){i++;const a=[];if(!op(')'))do{a.push(cm());}while(op(',')&&i++);if(!op(')'))throw 0;i++;return[4,u[1],a];}if(u[1]==='TRUE'||u[1]==='FALSE')return[0,u[1]==='TRUE'];return[3,u[1]];}
if(u[0]===4&&u[1]==='('){const e=cm();if(!op(')'))throw 0;i++;return e;}
throw 0;};
const un=()=>op('-')||op('+')?[5,t[i++][1],un()]:pr();
const pc=()=>{let a=un();while(op('%')){i++;a=[6,a];}return a;};
const cm=bn(bn(bn(bn(bn(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
const r=cm();if(t[i])throw 0;return r;},
walk=(n,q)=>{const k=n[0];if(k>0&&k<3)q.push([n[1],n[2],n[3]??n[1],n[4]??n[2]]);else if(k===4)for(const a of n[2])walk(a,q);else if(k>4){walk(n[k===6?1:2],q);if(k===7)walk(n[3],q);}},
bin=(o,a,b)=>{if(o==='&'){const s=T(a),t=T(b);return K(s)?s:K(t)?t:s+t;}
if('<=>'.includes(o[0])){if(K(a))return a;if(K(b))return b;const r=Q(a,b);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0;}
const x=N(a),q=N(b);if(K(x))return x;if(K(q))return q;
if(o==='+')return F(x+q);if(o==='-')return F(x-q);if(o==='*')return F(x*q);if(o==='/')return q===0?E('#DIV/0!'):F(x/q);
if(x===0&&q===0)return Z;if(x===0&&q<0)return E('#DIV/0!');
const p=Math.pow(x,q);return p!==p?Z:F(p);};
const wb=s=>{const m=new Map(),d=[];
for(const l of s.split('\n')){if(!l)continue;const[r,u]=l.split('\t'),c=r.charCodeAt(0)-64,v=+r.slice(1),x={c,r:v,f:r};if(u[0]==='='){x.a=P(u.slice(1));d.push(x);}else x.v=u[0]==="'"?u.slice(1):u==='TRUE'?true:u==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(u)?+u:u;m.set(v*32+c,x);}
const f=[];for(const x of m.values())if(x.a){x.i=f.length;f.push(x);}
const dp=f.map(x=>{const q=[];walk(x.a,q);const s=new Set();for(const n of q)f.forEach((e,j)=>{if(e.c>=n[0]&&e.c<=n[2]&&e.r>=n[1]&&e.r<=n[3])s.add(j);});return[...s];});
const h=new Set();f.forEach((_,i)=>{const v=[i],t=[...dp[i]];
while(t.length){const j=t.pop();if(j===i){h.add(i);break;}if(!v.includes(j)){v.push(j);t.push(...dp[j]);}}});
const R=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;const C=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
const A=(a,fn)=>{const o=[];for(const x of a){const q=R(x);for(const v of q?C(q):[N(y(x))]){if(K(v))return v;if(typeof v=='number')o.push(v);}}return fn(o);};const H=x=>W(N(y(x))),S=x=>x.reduce((s,v)=>s+v,0);
const sd=(a,l)=>{if(AC(a,1,2))return J;const t=T(y(a[0]));if(K(t))return t;const n=a.length===2?H(a[1]):1;if(K(n))return n;if(n<0)return J;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{if(AC(a,1,1))return J;let n=N(y(a[0]));if(K(n))return n;n=W(n);if(n<61||n>2958465)return Z;const q=new Date(EP+n*864e5);return[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()][k];};
const U={
SUM:a=>A(a,x=>F(S(x))),
AVERAGE:a=>A(a,x=>x.length?F(S(x)/x.length):E('#DIV/0!')),
MIN:a=>A(a,x=>x.reduce((p,v)=>v<p?v:p,x[0]||0)),
MAX:a=>A(a,x=>x.reduce((p,v)=>v>p?v:p,x[0]||0)),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of C(q))if(typeof v=='number')n++;continue;}const v=y(x);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!K(N(v)))n++;}return n;},
IF:a=>{if(AC(a,2,3))return J;const c=B(y(a[0]));if(K(c))return c;return c?y(a[1]):a.length===3?y(a[2]):false;},
VLOOKUP:a=>{if(AC(a,3,4))return J;const v=y(a[0]);if(K(v))return v;if(v==null)return X;
const q=R(a[1]);if(!q)return J;const col=H(a[2]);if(K(col))return col;
const ap=a.length===4?B(y(a[3])):true;if(K(ap))return ap;
if(col<1)return J;if(col>q[3]-q[1]+1)return E('#REF!');
const k=L(v,C([2,q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return X;return V(q[1]+col-1,q[2]+k);},
INDEX:a=>{if(AC(a,2,3))return J;const q=R(a[0]);if(!q)return J;
let row=H(a[1]);if(K(row))return row;let col=1;if(a.length===3){col=H(a[2]);if(K(col))return col;}
else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}
if(row<1||col<1)return J;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return E('#REF!');
return V(q[1]+col-1,q[2]+row-1);},
MATCH:a=>{if(AC(a,2,3))return J;const v=y(a[0]);if(K(v))return v;if(v==null)return X;
const q=R(a[1]);if(!q)return J;let t=1;if(a.length===3){t=H(a[2]);if(K(t))return t;t=Math.sign(t);}
if(q[2]!==q[4]&&q[1]!==q[3])return X;
const k=L(v,C(q),t);return k<0?X:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?C(q):[y(x)]){const t=T(v);if(K(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(AC(a,1,1))return J;const t=T(y(a[0]));return K(t)?t:t.length;},
DATE:a=>{if(AC(a,3,3))return J;const p=[];for(const x of a){const n=H(x);if(K(n))return n;p.push(n);}
if(p[0]<1900||p[0]>9999)return Z;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;if(!(s>=61&&s<=2958465))return Z;return s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const Y={0:n=>n[1],1:n=>V(n[1],n[2]),2:()=>J,3:()=>E('#NAME?'),5:n=>{const a=y(n[2]);if(n[1]==='+')return a;const x=N(a);return K(x)?x:x?-x:0;},6:n=>{const x=N(y(n[1]));return K(x)?x:x/100;},4:n=>{const fn=U[n[1]];return fn?fn(n[2]):E('#NAME?');},7:n=>bin(n[1],y(n[2]),y(n[3]))};const y=n=>Y[n[0]](n);
const V=(c,r)=>{const x=m.get(r*32+c);if(!x||!x.a)return x?x.v:null;if(h.has(x.i))return E('#CIRC!');return x.v??=y(x.a)??0;};
let t='';for(const x of d){const v=V(x.c,x.r);t+=x.f+'\t'+(K(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0))+'\n';}
return t;};
for(const id of f.readdirSync(I))f.mkdirSync(O+'/'+id,{recursive:true}),f.writeFileSync(O+'/'+id+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
