!function(f){typeof module!='undefined'&&typeof exports=='object'?module.exports=f():typeof define!='undefined'&&define.amd?define(f):(typeof self!='undefined'?self:this).fflate=f()}(function(){var _e={};"use strict";_e.deflate=zt,_e.deflateSync=kt,_e.inflate=At,_e.inflateSync=Tt,_e.gzip=It,_e.compress=It,_e.gzipSync=Ut,_e.compressSync=Ut,_e.gunzip=Zt,_e.gunzipSync=qt,_e.zlib=Lt,_e.zlibSync=Bt,_e.unzlib=Nt,_e.unzlibSync=Pt,_e.gzip=It,_e.compress=It,_e.decompress=Jt,_e.decompressSync=Kt,_e.strToU8=nn,_e.strFromU8=rn,_e.zip=dn,_e.zipSync=gn,_e.unzip=zn,_e.unzipSync=kn;var t=(typeof module!='undefined'&&typeof exports=='object'?function(_f){"use strict";var e,r,t,n=";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";try{e=require("worker_threads"),r=e.Worker,t=e.isMarkedAsUntransferable}catch(e){}exports.default=r?function(e,o,a,s,u){var i=!1,l=new r(e+n,{eval:!0}).on("error",function(e){return u(e,null)}).on("message",function(e){return u(null,e)}).on("exit",function(e){e&&!i&&u(Error("exited with code "+e),null)});return t&&(s=s.filter(function(e){return!t(e)})),l.postMessage(a,s),l.terminate=function(){return i=!0,r.prototype.terminate.call(l)},l}:function(e,r,t,n,o){setImmediate(function(){return o(Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"),null)});var a=function(){};return{terminate:a,postMessage:a}};return _f}:function(_f){"use strict";var e={};_f.default=function(r,t,s,a,n){var o=new Worker(e[t]||(e[t]=URL.createObjectURL(new Blob([r+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return o.onmessage=function(e){var r=e.data,t=r.$e$;if(t){var s=Error(t[0]);s.code=t[1],s.stack=t[2],n(s,null)}else n(null,r)},o.postMessage(s,a),o};return _f})({}),n=Uint8Array,r=Uint16Array,i=Int32Array,e=new n([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),o=new n([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),s=new n([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a=function(t,n){for(var e=new r(31),o=0;o<31;++o)e[o]=n+=1<<t[o-1];var s=new i(e[30]);for(o=1;o<30;++o)for(var a=e[o];a<e[o+1];++a)s[a]=a-e[o]<<5|o;return{b:e,r:s}},u=a(e,2),h=u.b,f=u.r;h[28]=258,f[258]=28;for(var c=a(o,0),l=c.b,p=c.r,v=new r(32768),d=0;d<32768;++d){var g=(43690&d)>>1|(21845&d)<<1;v[d]=((65280&(g=(61680&(g=(52428&g)>>2|(13107&g)<<2))>>4|(3855&g)<<4))>>8|(255&g)<<8)>>1}var y=function(t,n,i){for(var e=t.length,o=0,s=new r(n);o<e;++o)t[o]&&++s[t[o]-1];var a,u=new r(n);for(o=1;o<n;++o)u[o]=u[o-1]+s[o-1]<<1;if(i){a=new r(1<<n);var h=15-n;for(o=0;o<e;++o)if(t[o])for(var f=o<<4|t[o],c=n-t[o],l=u[t[o]-1]++<<c,p=l|(1<<c)-1;l<=p;++l)a[v[l]>>h]=f}else for(a=new r(e),o=0;o<e;++o)t[o]&&(a[o]=v[u[t[o]-1]++]>>15-t[o]);return a},m=new n(288);for(d=0;d<144;++d)m[d]=8;for(d=144;d<256;++d)m[d]=9;for(d=256;d<280;++d)m[d]=7;for(d=280;d<288;++d)m[d]=8;var b=new n(32);for(d=0;d<32;++d)b[d]=5;var w=y(m,9,0),x=y(m,9,1),z=y(b,5,0),k=y(b,5,1),M=function(t){for(var n=t[0],r=1;r<t.length;++r)t[r]>n&&(n=t[r]);return n},S=function(t,n,r){var i=n/8|0;return(t[i]|t[i+1]<<8)>>(7&n)&r},A=function(t,n){var r=n/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(7&n)},T=function(t){return(t+7)/8|0},D=function(t,r,i){return(null==r||r<0)&&(r=0),(null==i||i>t.length)&&(i=t.length),new n(t.subarray(r,i))};_e.FlateErrorCode={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,ExtraFieldTooLong:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14};var C=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],I=function(t,n,r){var i=Error(n||C[t]);if(i.code=t,Error.captureStackTrace&&Error.captureStackTrace(i,I),!r)throw i;return i},U=function(t,r,i,a){var u=t.length,f=a?a.length:0;if(!u||r.f&&!r.l)return i||new n(0);var c=!i,p=c||2!=r.i,v=r.i;c&&(i=new n(3*u));var d=function(t){var r=i.length;if(t>r){var e=new n(Math.max(2*r,t));e.set(i),i=e}},g=r.f||0,m=r.p||0,b=r.b||0,w=r.l,z=r.d,C=r.m,U=r.n,F=8*u;do{if(!w){g=S(t,m,1);var E=S(t,m+1,3);if(m+=3,!E){var Z=t[(Y=T(m)+4)-4]|t[Y-3]<<8,q=Y+Z;if(q>u){v&&I(0);break}p&&d(b+Z),i.set(t.subarray(Y,q),b),r.b=b+=Z,r.p=m=8*q,r.f=g;continue}if(1==E)w=x,z=k,C=9,U=5;else if(2==E){var O=S(t,m,31)+257,G=S(t,m+10,15)+4,L=O+S(t,m+5,31)+1;m+=14;for(var B=new n(L),H=new n(19),j=0;j<G;++j)H[s[j]]=S(t,m+3*j,7);m+=3*G;var N=M(H),P=(1<<N)-1,V=y(H,N,1);for(j=0;j<L;){var Y,J=V[S(t,m,P)];if(m+=15&J,(Y=J>>4)<16)B[j++]=Y;else{var K=0,Q=0;for(16==Y?(Q=3+S(t,m,3),m+=2,K=B[j-1]):17==Y?(Q=3+S(t,m,7),m+=3):18==Y&&(Q=11+S(t,m,127),m+=7);Q--;)B[j++]=K}}var R=B.subarray(0,O),W=B.subarray(O);C=M(R),U=M(W),w=y(R,C,1),z=y(W,U,1)}else I(1);if(m>F){v&&I(0);break}}p&&d(b+131072);for(var X=(1<<C)-1,$=(1<<U)-1,_=m;;_=m){var tt=(K=w[A(t,m)&X])>>4;if((m+=15&K)>F){v&&I(0);break}if(K||I(2),tt<256)i[b++]=tt;else{if(256==tt){_=m,w=null;break}var nt=tt-254;tt>264&&(nt=S(t,m,(1<<(et=e[j=tt-257]))-1)+h[j],m+=et);var rt=z[A(t,m)&$],it=rt>>4;if(rt||I(3),m+=15&rt,W=l[it],it>3){var et=o[it];W+=A(t,m)&(1<<et)-1,m+=et}if(m>F){v&&I(0);break}p&&d(b+131072);var ot=b+nt;if(b<W){var st=f-W,at=Math.min(W,ot);for(st+b<0&&I(3);b<at;++b)i[b]=a[st+b]}for(;b<ot;++b)i[b]=i[b-W]}}r.l=w,r.p=_,r.b=b,r.f=g,w&&(g=1,r.m=C,r.d=z,r.n=U)}while(!g);return b!=i.length&&c?D(i,0,b):i.subarray(0,b)},F=function(t,n,r){var i=n/8|0;t[i]|=r<<=7&n,t[i+1]|=r>>8},E=function(t,n,r){var i=n/8|0;t[i]|=r<<=7&n,t[i+1]|=r>>8,t[i+2]|=r>>16},Z=function(t,i){for(var e=[],o=0;o<t.length;++o)t[o]&&e.push({s:o,f:t[o]});var s=e.length,a=e.slice();if(!s)return{t:j,l:0};if(1==s){var u=new n(e[0].s+1);return u[e[0].s]=1,{t:u,l:1}}e.sort(function(t,n){return t.f-n.f}),e.push({s:-1,f:25001});var h=e[0],f=e[1],c=0,l=1,p=2;for(e[0]={s:-1,f:h.f+f.f,l:h,r:f};l!=s-1;)h=e[e[c].f<e[p].f?c++:p++],f=e[c!=l&&e[c].f<e[p].f?c++:p++],e[l++]={s:-1,f:h.f+f.f,l:h,r:f};var v=a[0].s;for(o=1;o<s;++o)a[o].s>v&&(v=a[o].s);var d=new r(v+1),g=q(e[l-1],d,0);if(g>i){o=0;var y=0,m=g-i,b=1<<m;for(a.sort(function(t,n){return d[n.s]-d[t.s]||t.f-n.f});o<s;++o){var w=a[o].s;if(!(d[w]>i))break;y+=b-(1<<g-d[w]),d[w]=i}for(y>>=m;y>0;){var x=a[o].s;d[x]<i?y-=1<<i-d[x]++-1:++o}for(;o>=0&&y;--o){var z=a[o].s;d[z]==i&&(--d[z],++y)}g=i}return{t:new n(d),l:g}},q=function(t,n,r){return-1==t.s?Math.max(q(t.l,n,r+1),q(t.r,n,r+1)):n[t.s]=r},O=function(t){for(var n=t.length;n&&!t[--n];);for(var i=new r(++n),e=0,o=t[0],s=1,a=function(t){i[e++]=t},u=1;u<=n;++u)if(t[u]==o&&u!=n)++s;else{if(!o&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(o),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(o);s=1,o=t[u]}return{c:i.subarray(0,e),n:n}},G=function(t,n){for(var r=0,i=0;i<n.length;++i)r+=t[i]*n[i];return r},L=function(t,n,r){var i=r.length,e=T(n+2);t[e]=255&i,t[e+1]=i>>8,t[e+2]=255^t[e],t[e+3]=255^t[e+1];for(var o=0;o<i;++o)t[e+o+4]=r[o];return 8*(e+4+i)},B=function(t,n,i,a,u,h,f,c,l,p,v){F(n,v++,i),++u[256];for(var d=Z(u,15),g=d.t,x=d.l,k=Z(h,15),M=k.t,S=k.l,A=O(g),T=A.c,D=A.n,C=O(M),I=C.c,U=C.n,q=new r(19),B=0;B<T.length;++B)++q[31&T[B]];for(B=0;B<I.length;++B)++q[31&I[B]];for(var H=Z(q,7),j=H.t,N=H.l,P=19;P>4&&!j[s[P-1]];--P);var V,Y,J,K,Q=p+5<<3,R=G(u,m)+G(h,b)+f,W=G(u,g)+G(h,M)+f+14+3*P+G(q,j)+2*q[16]+3*q[17]+7*q[18];if(l>=0&&Q<=R&&Q<=W)return L(n,v,t.subarray(l,l+p));if(F(n,v,1+(W<R)),v+=2,W<R){V=y(g,x,0),Y=g,J=y(M,S,0),K=M;var X=y(j,N,0);for(F(n,v,D-257),F(n,v+5,U-1),F(n,v+10,P-4),v+=14,B=0;B<P;++B)F(n,v+3*B,j[s[B]]);v+=3*P;for(var $=[T,I],_=0;_<2;++_){var tt=$[_];for(B=0;B<tt.length;++B)F(n,v,X[rt=31&tt[B]]),v+=j[rt],rt>15&&(F(n,v,tt[B]>>5&127),v+=tt[B]>>12)}}else V=w,Y=m,J=z,K=b;for(B=0;B<c;++B){var nt=a[B];if(nt>255){var rt;E(n,v,V[257+(rt=nt>>18&31)]),v+=Y[rt+257],rt>7&&(F(n,v,nt>>23&31),v+=e[rt]);var it=31&nt;E(n,v,J[it]),v+=K[it],it>3&&(E(n,v,nt>>5&8191),v+=o[it])}else E(n,v,V[nt]),v+=Y[nt]}return E(n,v,V[256]),v+Y[256]},H=new i([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),j=new n(0),N=function(t,s,a,u,h,c){var l=c.z||t.length,v=new n(u+l+5*(1+Math.ceil(l/7e3))+h),d=v.subarray(u,v.length-h),g=c.l,y=7&(c.r||0);if(s){y&&(d[0]=c.r>>3);for(var m=H[s-1],b=m>>13,w=8191&m,x=(1<<a)-1,z=c.p||new r(32768),k=c.h||new r(x+1),M=Math.ceil(a/3),S=2*M,A=function(n){return(t[n]^t[n+1]<<M^t[n+2]<<S)&x},C=new i(25e3),I=new r(288),U=new r(32),F=0,E=0,Z=c.i||0,q=0,O=c.w||0,G=0;Z+2<l;++Z){var j=A(Z),N=32767&Z,P=k[j];if(z[N]=P,k[j]=N,O<=Z){var V=l-Z;if((F>7e3||q>24576)&&(V>423||!g)){y=B(t,d,0,C,I,U,E,q,G,Z-G,y),q=F=E=0,G=Z;for(var Y=0;Y<286;++Y)I[Y]=0;for(Y=0;Y<30;++Y)U[Y]=0}var J=2,K=0,Q=w,R=N-P&32767;if(V>2&&j==A(Z-R))for(var W=Math.min(b,V)-1,X=Math.min(32767,Z),$=Math.min(258,V);R<=X&&--Q&&N!=P;){if(t[Z+J]==t[Z+J-R]){for(var _=0;_<$&&t[Z+_]==t[Z+_-R];++_);if(_>J){if(J=_,K=R,_>W)break;var tt=Math.min(R,_-2),nt=0;for(Y=0;Y<tt;++Y){var rt=Z-R+Y&32767,it=rt-z[rt]&32767;it>nt&&(nt=it,P=rt)}}}R+=(N=P)-(P=z[N])&32767}if(K){C[q++]=268435456|f[J]<<18|p[K];var et=31&f[J],ot=31&p[K];E+=e[et]+o[ot],++I[257+et],++U[ot],O=Z+J,++F}else C[q++]=t[Z],++I[t[Z]]}}for(Z=Math.max(Z,O);Z<l;++Z)C[q++]=t[Z],++I[t[Z]];y=B(t,d,g,C,I,U,E,q,G,Z-G,y),g||(c.r=7&y|d[y/8|0]<<3,y-=7,c.h=k,c.p=z,c.i=Z,c.w=O)}else{for(Z=c.w||0;Z<l+g;Z+=65535){var st=Z+65535;st>=l&&(d[y/8|0]=g,st=l),y=L(d,y+1,t.subarray(Z,st))}c.i=l}return D(v,0,u+T(y)+h)},P=function(){for(var t=new Int32Array(256),n=0;n<256;++n){for(var r=n,i=9;--i;)r=(1&r&&-306674912)^r>>>1;t[n]=r}return t}(),V=function(){var t=-1;return{p:function(n){for(var r=t,i=0;i<n.length;++i)r=P[255&r^n[i]]^r>>>8;t=r},d:function(){return~t}}},Y=function(){var t=1,n=0;return{p:function(r){for(var i=t,e=n,o=0|r.length,s=0;s!=o;){for(var a=Math.min(s+2655,o);s<a;++s)e+=i+=r[s];i=(65535&i)+15*(i>>16),e=(65535&e)+15*(e>>16)}t=i,n=e},d:function(){return(255&(t%=65521))<<24|(65280&t)<<8|(255&(n%=65521))<<8|n>>8}}},J=function(t,r,i,e,o){if(!o&&(o={l:1},r.dictionary)){var s=r.dictionary.subarray(-32768),a=new n(s.length+t.length);a.set(s),a.set(t,s.length),t=a,o.w=s.length}return N(t,null==r.level?6:r.level,null==r.mem?o.l?Math.ceil(1.5*Math.max(8,Math.min(13,Math.log(t.length)))):20:12+r.mem,i,e,o)},K=function(t,n){var r={};for(var i in t)r[i]=t[i];for(var i in n)r[i]=n[i];return r},Q=function(t,n,r){for(var i=t(),e=""+t,o=e.slice(e.indexOf("[")+1,e.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<i.length;++s){var a=i[s],u=o[s];if("function"==typeof a){n+=";"+u+"=";var h=""+a;if(a.prototype)if(-1!=h.indexOf("[native code]")){var f=h.indexOf(" ",8)+1;n+=h.slice(f,h.indexOf("(",f))}else for(var c in n+=h,a.prototype)n+=";"+u+".prototype."+c+"="+a.prototype[c];else n+=h}else r[u]=a}return n},R=[],W=function(t){var n=[];for(var r in t)t[r].buffer&&n.push((t[r]=new t[r].constructor(t[r])).buffer);return n},X=function(n,r,i,e){if(!R[i]){for(var o="",s={},a=n.length-1,u=0;u<a;++u)o=Q(n[u],o,s);R[i]={c:Q(n[a],o,s),e:s}}var h=K({},R[i].e);return(0,t.default)(R[i].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+r+"}",i,h,W(h),e)},$=function(){return[n,r,i,e,o,s,h,l,x,k,v,C,y,M,S,A,T,D,I,U,Tt,et,ot]},_=function(){return[n,r,i,e,o,s,f,p,w,m,z,b,v,H,j,y,F,E,Z,q,O,G,L,B,T,D,N,J,kt,et]},tt=function(){return[pt,gt,lt,V,P]},nt=function(){return[vt,dt]},rt=function(){return[yt,lt,Y]},it=function(){return[mt]},et=function(t){return postMessage(t,[t.buffer])},ot=function(t){return t&&{out:t.size&&new n(t.size),dictionary:t.dictionary}},st=function(t,n,r,i,e,o){var s=X(r,i,e,function(t,n){s.terminate(),o(t,n)});return s.postMessage([t,n],n.consume?[t.buffer]:[]),function(){s.terminate()}},at=function(t){return t.ondata=function(t,n){return postMessage([t,n],[t.buffer])},function(n){n.data[0]?(t.push(n.data[0],n.data[1]),postMessage([n.data[0].length])):t.flush(n.data[1])}},ut=function(t,n,r,i,e,o,s){var a,u=X(t,i,e,function(t,r){t?(u.terminate(),n.ondata.call(n,t)):Array.isArray(r)?1==r.length?(n.queuedSize-=r[0],n.ondrain&&n.ondrain(r[0])):(r[1]&&u.terminate(),n.ondata.call(n,t,r[0],r[1])):s(r)});u.postMessage(r),n.queuedSize=0,n.push=function(t,r){n.ondata||I(5),a&&n.ondata(I(4,0,1),null,!!r),n.queuedSize+=t.length,u.postMessage([t,a=r],t.buffer instanceof ArrayBuffer?[t.buffer]:[])},n.terminate=function(){u.terminate()},o&&(n.flush=function(t){u.postMessage([0,t])})},ht=function(t,n){return t[n]|t[n+1]<<8},ft=function(t,n){return(t[n]|t[n+1]<<8|t[n+2]<<16|t[n+3]<<24)>>>0},ct=function(t,n){return ft(t,n)+4294967296*ft(t,n+4)},lt=function(t,n,r){for(;r;++n)t[n]=r,r>>>=8},pt=function(t,n){var r=n.filename;if(t[0]=31,t[1]=139,t[2]=8,t[8]=n.level<2?4:9==n.level?2:0,t[9]=3,0!=n.mtime&&lt(t,4,Math.floor(new Date(n.mtime||Date.now())/1e3)),r){t[3]=8;for(var i=0;i<=r.length;++i)t[i+10]=r.charCodeAt(i)}},vt=function(t){31==t[0]&&139==t[1]&&8==t[2]||I(6,"invalid gzip data");var n=t[3],r=10;4&n&&(r+=2+(t[10]|t[11]<<8));for(var i=(n>>3&1)+(n>>4&1);i>0;i-=!t[r++]);return r+(2&n)},dt=function(t){var n=t.length;return(t[n-4]|t[n-3]<<8|t[n-2]<<16|t[n-1]<<24)>>>0},gt=function(t){return 10+(t.filename?t.filename.length+1:0)},yt=function(t,n){var r=n.level,i=0==r?0:r<6?1:9==r?3:2;if(t[0]=120,t[1]=i<<6|(n.dictionary&&32),t[1]|=31-(t[0]<<8|t[1])%31,n.dictionary){var e=Y();e.p(n.dictionary),lt(t,2,e.d())}},mt=function(t,n){return(8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31)&&I(6,"invalid zlib data"),(t[1]>>5&1)==+!n&&I(6,"invalid zlib data: "+(32&t[1]?"need":"unexpected")+" dictionary"),2+(t[1]>>3&4)};function bt(t,n){return"function"==typeof t&&(n=t,t={}),this.ondata=n,t}var wt=function(){function t(t,r){if("function"==typeof t&&(r=t,t={}),this.ondata=r,this.o=t||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new n(98304),this.o.dictionary){var i=this.o.dictionary.subarray(-32768);this.b.set(i,32768-i.length),this.s.i=32768-i.length}}return t.prototype.p=function(t,n){this.ondata(J(t,this.o,0,0,this.s),n)},t.prototype.push=function(t,r){this.ondata||I(5),this.s.l&&I(4);var i=t.length+this.s.z;if(i>this.b.length){if(i>2*this.b.length-32768){var e=new n(-32768&i);e.set(this.b.subarray(0,this.s.z)),this.b=e}var o=this.b.length-this.s.z;this.b.set(t.subarray(0,o),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(t.subarray(o),32768),this.s.z=t.length-o+32768,this.s.i=32766,this.s.w=32768}else this.b.set(t,this.s.z),this.s.z+=t.length;this.s.l=1&r,(this.s.z>this.s.w+8191||r)&&(this.p(this.b,r||!1),this.s.w=this.s.i,this.s.i-=2),r&&(this.s=this.o={},this.b=j)},t.prototype.flush=function(t){if(this.ondata||I(5),this.s.l&&I(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,t){var r=new n(6);r[0]=this.s.r>>3;var i=L(r,this.s.r,j);this.s.r=0,this.ondata(r.subarray(0,i>>3),!1)}},t}();_e.Deflate=wt;var xt=function(){return function(t,n){ut([_,function(){return[at,wt]}],this,bt.call(this,t,n),function(t){var n=new wt(t.data);onmessage=at(n)},6,1)}}();function zt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[_],function(t){return et(kt(t.data[0],t.data[1]))},0,r)}function kt(t,n){return J(t,n||{},0,0)}_e.AsyncDeflate=xt;var Mt=function(){function t(t,r){"function"==typeof t&&(r=t,t={}),this.ondata=r;var i=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:i?i.length:0},this.o=new n(32768),this.p=new n(0),i&&this.o.set(i)}return t.prototype.e=function(t){if(this.ondata||I(5),this.d&&I(4),this.p.length){if(t.length){var r=new n(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}}else this.p=t},t.prototype.c=function(t){this.s.i=+(this.d=t||!1);var n=this.s.b,r=U(this.p,this.s,this.o);this.ondata(D(r,n,this.s.b),this.d),this.o=D(r,this.s.b-32768),this.s.b=this.o.length,this.p=D(this.p,this.s.p/8|0),this.s.p&=7},t.prototype.push=function(t,n){this.e(t),this.c(n)},t}();_e.Inflate=Mt;var St=function(){return function(t,n){ut([$,function(){return[at,Mt]}],this,bt.call(this,t,n),function(t){var n=new Mt(t.data);onmessage=at(n)},7,0)}}();function At(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[$],function(t){return et(Tt(t.data[0],ot(t.data[1])))},1,r)}function Tt(t,n){return U(t,{i:2},n&&n.out,n&&n.dictionary)}_e.AsyncInflate=St;var Dt=function(){function t(t,n){this.c=V(),this.l=0,this.v=1,wt.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),this.l+=t.length,wt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=J(t,this.o,this.v&&gt(this.o),n&&8,this.s);this.v&&(pt(r,this.o),this.v=0),n&&(lt(r,r.length-8,this.c.d()),lt(r,r.length-4,this.l)),this.ondata(r,n)},t.prototype.flush=function(t){wt.prototype.flush.call(this,t)},t}();_e.Gzip=Dt,_e.Compress=Dt;var Ct=function(){return function(t,n){ut([_,tt,function(){return[at,wt,Dt]}],this,bt.call(this,t,n),function(t){var n=new Dt(t.data);onmessage=at(n)},8,1)}}();function It(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[_,tt,function(){return[Ut]}],function(t){return et(Ut(t.data[0],t.data[1]))},2,r)}function Ut(t,n){n||(n={});var r=V(),i=t.length;r.p(t);var e=J(t,n,gt(n),8),o=e.length;return pt(e,n),lt(e,o-8,r.d()),lt(e,o-4,i),e}_e.AsyncGzip=Ct,_e.AsyncCompress=Ct;var Ft=function(){function t(t,n){this.v=1,this.r=0,Mt.call(this,t,n)}return t.prototype.push=function(t,r){if(Mt.prototype.e.call(this,t),this.r+=t.length,this.v){var i=this.p.subarray(this.v-1),e=i.length>3?vt(i):4;if(e>i.length){if(!r)return}else this.v>1&&this.onmember&&this.onmember(this.r-i.length);this.p=i.subarray(e),this.v=0}Mt.prototype.c.call(this,0),this.s.f&&!this.s.l?(this.v=T(this.s.p)+9,this.s={i:0},this.o=new n(0),this.push(new n(0),r)):r&&Mt.prototype.c.call(this,r)},t}();_e.Gunzip=Ft;var Et=function(){return function(t,n){var r=this;ut([$,nt,function(){return[at,Mt,Ft]}],this,bt.call(this,t,n),function(t){var n=new Ft(t.data);n.onmember=function(t){return postMessage(t)},onmessage=at(n)},9,0,function(t){return r.onmember&&r.onmember(t)})}}();function Zt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[$,nt,function(){return[qt]}],function(t){return et(qt(t.data[0],t.data[1]))},3,r)}function qt(t,r){var i=vt(t);return i+8>t.length&&I(6,"invalid gzip data"),U(t.subarray(i,-8),{i:2},r&&r.out||new n(dt(t)),r&&r.dictionary)}_e.AsyncGunzip=Et;var Ot=function(){function t(t,n){this.c=Y(),this.v=1,wt.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),wt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=J(t,this.o,this.v&&(this.o.dictionary?6:2),n&&4,this.s);this.v&&(yt(r,this.o),this.v=0),n&&lt(r,r.length-4,this.c.d()),this.ondata(r,n)},t.prototype.flush=function(t){wt.prototype.flush.call(this,t)},t}();_e.Zlib=Ot;var Gt=function(){return function(t,n){ut([_,rt,function(){return[at,wt,Ot]}],this,bt.call(this,t,n),function(t){var n=new Ot(t.data);onmessage=at(n)},10,1)}}();function Lt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[_,rt,function(){return[Bt]}],function(t){return et(Bt(t.data[0],t.data[1]))},4,r)}function Bt(t,n){n||(n={});var r=Y();r.p(t);var i=J(t,n,n.dictionary?6:2,4);return yt(i,n),lt(i,i.length-4,r.d()),i}_e.AsyncZlib=Gt;var Ht=function(){function t(t,n){Mt.call(this,t,n),this.v=t&&t.dictionary?2:1}return t.prototype.push=function(t,n){if(Mt.prototype.e.call(this,t),this.v){if(this.p.length<6&&!n)return;this.p=this.p.subarray(mt(this.p,this.v-1)),this.v=0}n&&(this.p.length<4&&I(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),Mt.prototype.c.call(this,n)},t}();_e.Unzlib=Ht;var jt=function(){return function(t,n){ut([$,it,function(){return[at,Mt,Ht]}],this,bt.call(this,t,n),function(t){var n=new Ht(t.data);onmessage=at(n)},11,0)}}();function Nt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),st(t,n,[$,it,function(){return[Pt]}],function(t){return et(Pt(t.data[0],ot(t.data[1])))},5,r)}function Pt(t,n){return U(t.subarray(mt(t,n&&n.dictionary),-4),{i:2},n&&n.out,n&&n.dictionary)}_e.AsyncUnzlib=jt;var Vt=function(){function t(t,n){this.o=bt.call(this,t,n)||{},this.G=Ft,this.I=Mt,this.Z=Ht}return t.prototype.i=function(){var t=this;this.s.ondata=function(n,r){t.ondata(n,r)}},t.prototype.push=function(t,r){if(this.ondata||I(5),this.s)this.s.push(t,r);else{if(this.p&&this.p.length){var i=new n(this.p.length+t.length);i.set(this.p),i.set(t,this.p.length)}else this.p=t;this.p.length>2&&(this.s=31==this.p[0]&&139==this.p[1]&&8==this.p[2]?new this.G(this.o):8!=(15&this.p[0])||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,r),this.p=null)}},t}();_e.Decompress=Vt;var Yt=function(){function t(t,n){Vt.call(this,t,n),this.queuedSize=0,this.G=Et,this.I=St,this.Z=jt}return t.prototype.i=function(){var t=this;this.s.ondata=function(n,r,i){t.ondata(n,r,i)},this.s.ondrain=function(n){t.queuedSize-=n,t.ondrain&&t.ondrain(n)}},t.prototype.push=function(t,n){this.queuedSize+=t.length,Vt.prototype.push.call(this,t,n)},t}();function Jt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),31==t[0]&&139==t[1]&&8==t[2]?Zt(t,n,r):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?At(t,n,r):Nt(t,n,r)}function Kt(t,n){return 31==t[0]&&139==t[1]&&8==t[2]?qt(t,n):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?Tt(t,n):Pt(t,n)}_e.AsyncDecompress=Yt;var Qt=function(t,r,i,e){for(var o in t){var s=t[o],a=r+o,u=e;Array.isArray(s)&&(u=K(e,s[1]),s=s[0]),ArrayBuffer.isView(s)?i[a]=[s,u]:(i[a+="/"]=[new n(0),u],Qt(s,a,i,e))}},Rt="undefined"!=typeof TextEncoder&&new TextEncoder,Wt="undefined"!=typeof TextDecoder&&new TextDecoder,Xt=0;try{Wt.decode(j,{stream:!0}),Xt=1}catch(t){}var $t=function(t){for(var n="",r=0;;){var i=t[r++],e=(i>127)+(i>223)+(i>239);if(r+e>t.length)return{s:n,r:D(t,r-1)};e?3==e?(i=((15&i)<<18|(63&t[r++])<<12|(63&t[r++])<<6|63&t[r++])-65536,n+=String.fromCharCode(55296|i>>10,56320|1023&i)):n+=String.fromCharCode(1&e?(31&i)<<6|63&t[r++]:(15&i)<<12|(63&t[r++])<<6|63&t[r++]):n+=String.fromCharCode(i)}},_t=function(){function t(t){this.ondata=t,Xt?this.t=new TextDecoder:this.p=j}return t.prototype.push=function(t,r){if(this.ondata||I(5),r=!!r,this.t)return this.ondata(this.t.decode(t,{stream:!0}),r),void(r&&(this.t.decode().length&&I(8),this.t=null));this.p||I(4);var i=new n(this.p.length+t.length);i.set(this.p),i.set(t,this.p.length);var e=$t(i),o=e.s,s=e.r;r?(s.length&&I(8),this.p=null):this.p=s,this.ondata(o,r)},t}();_e.DecodeUTF8=_t;var tn=function(){function t(t){this.ondata=t}return t.prototype.push=function(t,n){this.ondata||I(5),this.d&&I(4),this.ondata(nn(t),this.d=n||!1)},t}();function nn(t,r){if(r){for(var i=new n(t.length),e=0;e<t.length;++e)i[e]=t.charCodeAt(e);return i}if(Rt)return Rt.encode(t);var o=t.length,s=new n(t.length+(t.length>>1)),a=0,u=function(t){s[a++]=t};for(e=0;e<o;++e){if(a+5>s.length){var h=new n(a+8+(o-e<<1));h.set(s),s=h}var f=t.charCodeAt(e);f<128||r?u(f):f<2048?(u(192|f>>6),u(128|63&f)):f>55295&&f<57344?(u(240|(f=65536+(1047552&f)|1023&t.charCodeAt(++e))>>18),u(128|f>>12&63),u(128|f>>6&63),u(128|63&f)):(u(224|f>>12),u(128|f>>6&63),u(128|63&f))}return D(s,0,a)}function rn(t,n){if(n){for(var r="",i=0;i<t.length;i+=16384)r+=String.fromCharCode.apply(null,t.subarray(i,i+16384));return r}if(Wt)return Wt.decode(t);var e=$t(t),o=e.s;return(r=e.r).length&&I(8),o}_e.EncodeUTF8=tn;var en=function(t){return 1==t?3:t<6?2:9==t?1:0},on=function(t,n){return n+30+ht(t,n+26)+ht(t,n+28)},sn=function(t,n,r){var i=ht(t,n+28),e=ht(t,n+30),o=rn(t.subarray(n+46,n+46+i),!(2048&ht(t,n+8))),s=n+46+i,a=an(t,s,e,r,ft(t,n+20),ft(t,n+24),ft(t,n+42)),u=a[0],h=a[1],f=a[2];return[ht(t,n+10),u,h,o,s+e+ht(t,n+32),f]},an=function(t,n,r,i,e,o,s){var a=4294967295==e,u=4294967295==o,h=4294967295==s,f=n+r;if(i&&a+u+h){for(;n+4<f;n+=4+ht(t,n+2))if(1==ht(t,n))return[a?ct(t,n+4+8*u):e,u?ct(t,n+4):o,h?ct(t,n+4+8*(u+a)):s,1];i<2&&I(13)}return[e,o,s,0]},un=function(t){var n=0;if(t)for(var r in t){var i=t[r].length;i>65535&&I(9),n+=i+4}return n},hn=function(t,n,r,i,e,o,s,a){var u=i.length,h=r.extra,f=a&&a.length,c=un(h);lt(t,n,null!=s?33639248:67324752),n+=4,null!=s&&(t[n++]=20,t[n++]=r.os),t[n]=20,n+=2,t[n++]=r.flag<<1|(o<0&&8),t[n++]=e&&8,t[n++]=255&r.compression,t[n++]=r.compression>>8;var l=new Date(null==r.mtime?Date.now():r.mtime),p=l.getFullYear()-1980;if((p<0||p>119)&&I(10),lt(t,n,p<<25|l.getMonth()+1<<21|l.getDate()<<16|l.getHours()<<11|l.getMinutes()<<5|l.getSeconds()>>1),n+=4,-1!=o&&(lt(t,n,r.crc),lt(t,n+4,o<0?-o-2:o),lt(t,n+8,r.size)),lt(t,n+12,u),lt(t,n+14,c),n+=16,null!=s&&(lt(t,n,f),lt(t,n+6,r.attrs),lt(t,n+10,s),n+=14),t.set(i,n),n+=u,c)for(var v in h){var d=h[v],g=d.length;lt(t,n,+v),lt(t,n+2,g),t.set(d,n+4),n+=4+g}return f&&(t.set(a,n),n+=f),n},fn=function(t,n,r,i,e){lt(t,n,101010256),lt(t,n+8,r),lt(t,n+10,r),lt(t,n+12,i),lt(t,n+16,e)},cn=function(){function t(t){this.filename=t,this.c=V(),this.size=0,this.compression=0}return t.prototype.process=function(t,n){this.ondata(null,t,n)},t.prototype.push=function(t,n){this.ondata||I(5),this.c.p(t),this.size+=t.length,n&&(this.crc=this.c.d()),this.process(t,n||!1)},t}();_e.ZipPassThrough=cn;var ln=function(){function t(t,n){var r=this;n||(n={}),cn.call(this,t),this.d=new wt(n,function(t,n){r.ondata(null,t,n)}),this.compression=8,this.flag=en(n.level)}return t.prototype.process=function(t,n){try{this.d.push(t,n)}catch(t){this.ondata(t,null,n)}},t.prototype.push=function(t,n){cn.prototype.push.call(this,t,n)},t}();_e.ZipDeflate=ln;var pn=function(){function t(t,n){var r=this;n||(n={}),cn.call(this,t),this.d=new xt(n,function(t,n,i){r.ondata(t,n,i)}),this.compression=8,this.flag=en(n.level),this.terminate=this.d.terminate}return t.prototype.process=function(t,n){this.d.push(t,n)},t.prototype.push=function(t,n){cn.prototype.push.call(this,t,n)},t}();_e.AsyncZipDeflate=pn;var vn=function(){function t(t){this.ondata=t,this.u=[],this.d=1}return t.prototype.add=function(t){var r=this;if(this.ondata||I(5),2&this.d)this.ondata(I(4+8*(1&this.d),0,1),null,!1);else{var i=nn(t.filename),e=i.length,o=t.comment,s=o&&nn(o),a=e!=t.filename.length||s&&o.length!=s.length,u=e+un(t.extra)+30;e>65535&&this.ondata(I(11,0,1),null,!1);var h=new n(u);hn(h,0,t,i,a,-1);var f=[h],c=function(){for(var t=0,n=f;t<n.length;t++)r.ondata(null,n[t],!1);f=[]},l=this.d;this.d=0;var p=this.u.length,v=K(t,{f:i,u:a,o:s,t:function(){t.terminate&&t.terminate()},r:function(){if(c(),l){var t=r.u[p+1];t?t.r():r.d=1}l=1}}),d=0;t.ondata=function(i,e,o){if(i)r.ondata(i,e,o),r.terminate();else if(d+=e.length,f.push(e),o){var s=new n(16);lt(s,0,134695760),lt(s,4,t.crc),lt(s,8,d),lt(s,12,t.size),f.push(s),v.c=d,v.b=u+d+16,v.crc=t.crc,v.size=t.size,l&&v.r(),l=1}else l&&c()},this.u.push(v)}},t.prototype.end=function(){var t=this;2&this.d?this.ondata(I(4+8*(1&this.d),0,1),null,!0):(this.d?this.e():this.u.push({r:function(){1&t.d&&(t.u.splice(-1,1),t.e())},t:function(){}}),this.d=3)},t.prototype.e=function(){for(var t=0,r=0,i=0,e=0,o=this.u;e<o.length;e++)i+=46+(h=o[e]).f.length+un(h.extra)+(h.o?h.o.length:0);for(var s=new n(i+22),a=0,u=this.u;a<u.length;a++){var h;hn(s,t,h=u[a],h.f,h.u,-h.c-2,r,h.o),t+=46+h.f.length+un(h.extra)+(h.o?h.o.length:0),r+=h.b}fn(s,t,this.u.length,i,r),this.ondata(null,s,!0),this.d=2},t.prototype.terminate=function(){for(var t=0,n=this.u;t<n.length;t++)n[t].t();this.d=2},t}();function dn(t,r,i){i||(i=r,r={}),"function"!=typeof i&&I(7);var e={};Qt(t,"",e,r);var o=Object.keys(e),s=o.length,a=0,u=0,h=s,f=Array(s),c=[],l=function(){for(var t=0;t<c.length;++t)c[t]()},p=function(t,n){xn(function(){i(t,n)})};xn(function(){p=i});var v=function(){var t=new n(u+22),r=a,i=u-a;u=0;for(var e=0;e<h;++e){var o=f[e];try{var s=o.c.length;hn(t,u,o,o.f,o.u,s);var c=30+o.f.length+un(o.extra),l=u+c;t.set(o.c,l),hn(t,a,o,o.f,o.u,s,u,o.m),a+=16+c+(o.m?o.m.length:0),u=l+s}catch(t){return p(t,null)}}fn(t,a,f.length,i,r),p(null,t)};s||v();for(var d=function(t){var n=o[t],r=e[n],i=r[0],h=r[1],d=V(),g=i.length;d.p(i);var y=nn(n),m=y.length,b=h.comment,w=b&&nn(b),x=w&&w.length,z=un(h.extra),k=0==h.level?0:8,M=function(r,i){if(r)l(),p(r,null);else{var e=i.length;f[t]=K(h,{size:g,crc:d.d(),c:i,f:y,m:w,u:m!=n.length||w&&b.length!=x,compression:k}),a+=30+m+z+e,u+=76+2*(m+z)+(x||0)+e,--s||v()}};if(m>65535&&M(I(11,0,1),null),k)if(g<16e4)try{M(null,kt(i,h))}catch(t){M(t,null)}else c.push(zt(i,h,M));else M(null,i)},g=0;g<h;++g)d(g);return l}function gn(t,r){r||(r={});var i={},e=[];Qt(t,"",i,r);var o=0,s=0;for(var a in i){var u=i[a],h=u[0],f=u[1],c=0==f.level?0:8,l=(M=nn(a)).length,p=f.comment,v=p&&nn(p),d=v&&v.length,g=un(f.extra);l>65535&&I(11);var y=c?kt(h,f):h,m=y.length,b=V();b.p(h),e.push(K(f,{size:h.length,crc:b.d(),c:y,f:M,m:v,u:l!=a.length||v&&p.length!=d,o:o,compression:c})),o+=30+l+g+m,s+=76+2*(l+g)+(d||0)+m}for(var w=new n(s+22),x=o,z=s-o,k=0;k<e.length;++k){var M;hn(w,(M=e[k]).o,M,M.f,M.u,M.c.length);var S=30+M.f.length+un(M.extra);w.set(M.c,M.o+S),hn(w,o,M,M.f,M.u,M.c.length,M.o,M.m),o+=16+S+(M.m?M.m.length:0)}return fn(w,o,e.length,z,x),w}_e.Zip=vn;var yn=function(){function t(){}return t.prototype.push=function(t,n){this.ondata(null,t,n)},t.compression=0,t}();_e.UnzipPassThrough=yn;var mn=function(){function t(){var t=this;this.i=new Mt(function(n,r){t.ondata(null,n,r)})}return t.prototype.push=function(t,n){try{this.i.push(t,n)}catch(t){this.ondata(t,null,n)}},t.compression=8,t}();_e.UnzipInflate=mn;var bn=function(){function t(t,n){var r=this;n<32e4?this.i=new Mt(function(t,n){r.ondata(null,t,n)}):(this.i=new St(function(t,n,i){r.ondata(t,n,i)}),this.terminate=this.i.terminate)}return t.prototype.push=function(t,n){this.i.terminate&&(t=D(t,0)),this.i.push(t,n)},t.compression=8,t}();_e.AsyncUnzipInflate=bn;var wn=function(){function t(t){this.onfile=t,this.k=[],this.o={0:yn},this.p=j}return t.prototype.push=function(t,r){var i=this;if(this.onfile||I(5),this.p||I(4),this.c>0){var e=Math.min(this.c,t.length),o=t.subarray(0,e);if(this.c-=e,this.d?this.d.push(o,!this.c):this.k[0].push(o),(t=t.subarray(e)).length)return this.push(t,r)}else{var s=0,a=0,u=void 0,h=void 0;this.p.length?t.length?((h=new n(this.p.length+t.length)).set(this.p),h.set(t,this.p.length)):h=this.p:h=t;for(var f=h.length,c=this.c,l=c&&this.d,p=function(){var t=ft(h,a);if(67324752==t){s=1,u=a,v.d=null,v.c=0;var n=ht(h,a+6),r=ht(h,a+8),e=2048&n,o=8&n,l=ht(h,a+26),p=ht(h,a+28);if(f>a+30+l+p){var d=[];v.k.unshift(d),s=2;var g,y=ft(h,a+18),m=ft(h,a+22),b=rn(h.subarray(a+30,a+=30+l),!e),w=an(h,a,p,2,y,m,0),x=w[0],z=w[1];o&&(x=-1-w[3]),a+=p,v.c=x;var k={name:b,compression:r,start:function(){if(k.ondata||I(5),x){var t=i.o[r];t||k.ondata(I(14,"unknown compression type "+r,1),null,!1),(g=x<0?new t(b):new t(b,x,z)).ondata=function(t,n,r){k.ondata(t,n,r)};for(var n=0,e=d;n<e.length;n++)g.push(e[n],!1);i.k[0]==d&&i.c?i.d=g:g.push(j,!0)}else k.ondata(null,j,!0)},terminate:function(){g&&g.terminate&&g.terminate()}};x>=0&&(k.size=x,k.originalSize=z),v.onfile(k)}return"break"}if(c){if(134695760==t)return u=a+=12+(-2==c&&8),s=3,v.c=0,"break";if(33639248==t)return u=a-=4,s=3,v.c=0,"break"}},v=this;a<f-4&&"break"!==p();++a);if(this.p=j,c<0){var d=h.subarray(0,s?u-12-(-2==c&&8)-(134695760==ft(h,u-16)&&4):a);l?l.push(d,!!s):this.k[+(2==s)].push(d)}if(2&s)return this.push(h.subarray(a),r);this.p=h.subarray(a)}r&&(this.c&&I(13),this.p=null)},t.prototype.register=function(t){this.o[t.compression]=t},t}();_e.Unzip=wn;var xn="function"==typeof queueMicrotask?queueMicrotask:"function"==typeof setTimeout?setTimeout:function(t){t()};function zn(t,r,i){i||(i=r,r={}),"function"!=typeof i&&I(7);var e=[],o=function(){for(var t=0;t<e.length;++t)e[t]()},s={},a=function(t,n){xn(function(){i(t,n)})};xn(function(){a=i});for(var u=t.length-22;101010256!=ft(t,u);--u)if(!u||t.length-u>65558)return a(I(13,0,1),null),o;var h=ht(t,u+8);if(h){var f=h,c=ft(t,u+16),l=117853008==ft(t,u-20);if(l){var p=ft(t,u-12);(l=101075792==ft(t,p))&&(f=h=ft(t,p+32),c=ft(t,p+48))}for(var v=r&&r.filter,d=function(r){var i=sn(t,c,l),u=i[0],f=i[1],p=i[2],d=i[3],g=i[4],y=on(t,i[5]);c=g;var m=function(t,n){t?(o(),a(t,null)):(n&&(s[d]=n),--h||a(null,s))};if(!v||v({name:d,size:f,originalSize:p,compression:u}))if(u)if(8==u){var b=t.subarray(y,y+f);if(p<524288||f>.8*p)try{m(null,Tt(b,{out:new n(p)}))}catch(t){m(t,null)}else e.push(At(b,{size:p},m))}else m(I(14,"unknown compression type "+u,1),null);else m(null,D(t,y,y+f));else m(null,null)},g=0;g<f;++g)d()}else a(null,{});return o}function kn(t,r){for(var i={},e=t.length-22;101010256!=ft(t,e);--e)(!e||t.length-e>65558)&&I(13);var o=ht(t,e+8);if(!o)return{};var s=ft(t,e+16),a=117853008==ft(t,e-20);if(a){var u=ft(t,e-12);(a=101075792==ft(t,u))&&(o=ft(t,u+32),s=ft(t,u+48))}for(var h=r&&r.filter,f=0;f<o;++f){var c=sn(t,s,a),l=c[0],p=c[1],v=c[2],d=c[3],g=c[4],y=on(t,c[5]);s=g,h&&!h({name:d,size:p,originalSize:v,compression:l})||(l?8==l?i[d]=Tt(t.subarray(y,y+p),{out:new n(v)}):I(14,"unknown compression type "+l):i[d]=D(t,y,y+p))}return i}return _e});
;
/* ==========================================================================
   REYDEV TOOLS — VANILLA JS ENGINE (109 TOOLS, LIVE DASHBOARD, AI CHAT, PWA)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    THEME: "reydev_theme_v3",
    BLUR: "reydev_blur_v3",
    FONT: "reydev_font_v3",
    FAVORITES: "reydev_favorites_v3",
    HISTORY: "reydev_history_v3",
    HOTBAR: "reydev_hotbar_v3",
    AI_SESSIONS: "reydev_ai_sessions_v3",
    AI_ACTIVE: "reydev_ai_active_v3",
    AI_MODEL: "reydev_ai_model_v3",
    NOTES: "reydev_notes_v3",
    TODOS: "reydev_todos_v3",
    KOMIK_BM: "reydev_komik_bm_v3",
  };

  const DEFAULT_HOTBAR = ["base64", "to-qr", "text-to-pdf", "json-formatter", "password-generator", "ai-chat-shortcut"];

  /* Clean iOS / Lucide 1.5px stroke SVGs (Zero emojis) */
  const ICONS = {
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    generator: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    downloader: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    komik: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    tools: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    news: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/></svg>',
    bot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 4v4"/><circle cx="9.5" cy="14" r="1"/><circle cx="14.5" cy="14" r="1"/></svg>',
  };

  const CATEGORIES = [
    { id: "Generator", label: "Generator", icon: "generator" },
    { id: "Downloader", label: "Downloader", icon: "downloader" },
    { id: "Search", label: "Search", icon: "search" },
    { id: "Info", label: "Info", icon: "info" },
    { id: "Komik", label: "Komik", icon: "komik" },
    { id: "Tools", label: "Tools", icon: "tools" },
  ];

  /* Exact 109 Tools: Generator (25) + Downloader (20) + Search (15) + Info (18) + Komik (5) + Tools (26) */
  const TOOLS = [
    // GENERATOR (25)
    { id: "fake-ff-duo", name: "Fake FF Duo", cat: "Generator", desc: "Buat kartu profil duo Free Fire kustom lengkap dengan rank.", icon: "generator" },
    { id: "fake-ff-solo", name: "Fake FF Solo", cat: "Generator", desc: "Buat tampilan kartu profil solo Free Fire & guild.", icon: "generator" },
    { id: "qc-whatsapp", name: "QC WhatsApp", cat: "Generator", desc: "Generator stiker bubble chat WhatsApp dengan avatar.", icon: "generator" },
    { id: "ig-story", name: "Instagram Story", cat: "Generator", desc: "Mockup tampilan Instagram Story lengkap siap unduh.", icon: "image" },
    { id: "fake-call", name: "Fake Call", cat: "Generator", desc: "Simulasi layar panggilan suara kustom interaktif.", icon: "generator" },
    { id: "brat-canvas", name: "Brat Canvas", cat: "Generator", desc: "Buat stiker teks bergaya album Brat hijau limau.", icon: "image" },
    { id: "brat-video", name: "Brat Video", cat: "Generator", desc: "Generator video animasi teks Brat kata per kata.", icon: "generator" },
    { id: "brat-video-v2", name: "Brat Video v2", cat: "Generator", desc: "Generator animasi teks Brat versi terbaru dengan efek.", icon: "generator" },
    { id: "to-qr", name: "To QR", cat: "Generator", desc: "Konversi tautan atau teks menjadi gambar QR Code.", icon: "qr" },
    { id: "random-anime", name: "Random Anime", cat: "Generator", desc: "Ambil ilustrasi anime & karakter acak HD.", icon: "image" },
    { id: "carbon-code", name: "Carbon Code", cat: "Generator", desc: "Ubah potongan kode menjadi gambar jendela macOS.", icon: "code" },
    { id: "quote-card", name: "Quote Card Aesthetic", cat: "Generator", desc: "Buat kartu kutipan tipografi siap unduh PNG.", icon: "image" },
    { id: "fake-tweet", name: "Fake Tweet Card", cat: "Generator", desc: "Buat gambar mockup postingan X / Twitter kustom.", icon: "generator" },
    { id: "github-repo-card", name: "GitHub Repo Card", cat: "Generator", desc: "Render kartu profil repository GitHub secara live.", icon: "code" },
    { id: "ai-text-to-image", name: "AI Text to Image", cat: "Generator", desc: "Buat gambar ilustrasi langsung dari prompt teks.", icon: "image" },
    { id: "qr-generator", name: "QR Code Generator", cat: "Generator", desc: "Buat QR Code warna kustom & unduh resolusi tinggi.", icon: "qr" },
    { id: "password-generator", name: "Password Generator", cat: "Generator", desc: "Buat kata sandi acak kriptografis aman dengan simbol.", icon: "shield" },
    { id: "uuid-generator", name: "UUID v4 Generator", cat: "Generator", desc: "Generate UUID v4 unik secara massal untuk developer.", icon: "code" },
    { id: "lorem-ipsum", name: "Lorem Ipsum Generator", cat: "Generator", desc: "Buat teks dummy paragraf atau kalimat untuk mockup.", icon: "file" },
    { id: "username-generator", name: "Username Generator", cat: "Generator", desc: "Rangkai ide username unik untuk game & media sosial.", icon: "generator" },
    { id: "fake-data", name: "Fake Data Generator", cat: "Generator", desc: "Buat data profil dummy JSON & CSV untuk pengujian.", icon: "code" },
    { id: "bio-generator", name: "Bio Generator", cat: "Generator", desc: "Susun bio profil singkat untuk akun kreator & dev.", icon: "generator" },
    { id: "hashtag-generator", name: "Hashtag Generator", cat: "Generator", desc: "Kombinasikan tagar relevan sesuai topik konten.", icon: "generator" },
    { id: "captcha-generator", name: "Captcha Generator", cat: "Generator", desc: "Buat tantangan captcha kanvas dan uji verifikasinya.", icon: "shield" },
    { id: "svg-blob-generator", name: "SVG Wave & Blob", cat: "Generator", desc: "Hasilkan bentuk vektor SVG organik siap salin.", icon: "image" },

    // DOWNLOADER (20)
    { id: "tiktok-downloader", name: "TikTok", cat: "Downloader", desc: "Unduh video tanpa watermark & audio TikTok.", icon: "downloader" },
    { id: "ig-reels", name: "Instagram Reels & Post", cat: "Downloader", desc: "Unduh reels, video, foto, dan audio Instagram.", icon: "downloader" },
    { id: "ig-all-post", name: "Instagram All Post", cat: "Downloader", desc: "Unduh semua jenis postingan carousel Instagram.", icon: "downloader" },
    { id: "yt-mp4-mp3", name: "YouTube MP4 / MP3", cat: "Downloader", desc: "Ekstrak video atau audio dari tautan YouTube.", icon: "downloader" },
    { id: "yt-play-audio", name: "YouTube Play Audio", cat: "Downloader", desc: "Cari dan putar pratinjau audio lagu lewat judul.", icon: "music" },
    { id: "spotify-track", name: "Spotify Track", cat: "Downloader", desc: "Ambil metadata lagu dan info track Spotify.", icon: "music" },
    { id: "spotify-search", name: "Spotify Play Search", cat: "Downloader", desc: "Cari dan putar audio track berdasarkan artis.", icon: "music" },
    { id: "apple-music", name: "Apple Music", cat: "Downloader", desc: "Putar preview & info track langsung Apple Music.", icon: "music" },
    { id: "mediafire-dl", name: "MediaFire", cat: "Downloader", desc: "Ekstrak tautan unduhan & detail berkas MediaFire.", icon: "downloader" },
    { id: "pinterest-pin", name: "Pinterest Pin", cat: "Downloader", desc: "Ambil gambar HD dan info video pin Pinterest.", icon: "image" },
    { id: "quran-full-audio", name: "Quran Full Audio", cat: "Downloader", desc: "Putar bacaan Al-Quran lengkap terjemah & audio.", icon: "music" },
    { id: "aio-downloader", name: "All-in-One Downloader", cat: "Downloader", desc: "Deteksi tautan video/foto dari berbagai platform.", icon: "downloader" },
    { id: "yt-thumbnail", name: "YouTube Thumbnail", cat: "Downloader", desc: "Ambil & unduh gambar thumbnail YouTube HD/4K.", icon: "image" },
    { id: "fb-downloader", name: "Facebook Video", cat: "Downloader", desc: "Ekstrak informasi dan pratinjau video Facebook.", icon: "downloader" },
    { id: "x-video-dl", name: "Twitter / X Media", cat: "Downloader", desc: "Ambil metadata media video & foto dari tautan X.", icon: "downloader" },
    { id: "soundcloud-dl", name: "SoundCloud Audio", cat: "Downloader", desc: "Cek info track dan embed player SoundCloud.", icon: "music" },
    { id: "threads-dl", name: "Threads Media", cat: "Downloader", desc: "Ekstrak foto dan video dari postingan Threads.", icon: "downloader" },
    { id: "capcut-template", name: "CapCut Template", cat: "Downloader", desc: "Inspeksi info template CapCut dari tautan berbagi.", icon: "downloader" },
    { id: "bilibili-dl", name: "Bilibili Video", cat: "Downloader", desc: "Ambil informasi video & thumbnail Bilibili.", icon: "downloader" },
    { id: "terabox-dl", name: "Terabox Link Info", cat: "Downloader", desc: "Periksa tautan berbagi berkas Terabox.", icon: "downloader" },

    // SEARCH (15)
    { id: "yt-search", name: "YouTube Search", cat: "Search", desc: "Cari video YouTube lengkap dengan durasi & info.", icon: "search" },
    { id: "pinterest-search", name: "Pinterest Search", cat: "Search", desc: "Cari kumpulan gambar & inspirasi visual kreatif.", icon: "search" },
    { id: "lirik-lagu", name: "Lirik Lagu", cat: "Search", desc: "Cari lirik lagu lengkap berdasarkan judul & artis.", icon: "music" },
    { id: "kbbi-search", name: "KBBI Kamus Bahasa", cat: "Search", desc: "Cari arti kata bahasa Indonesia beserta definisi.", icon: "search" },
    { id: "anime-populer", name: "Anime Populer", cat: "Search", desc: "Lihat daftar anime populer yang sedang tayang.", icon: "search" },
    { id: "cari-info-anime", name: "Cari Info Anime", cat: "Search", desc: "Cari rating, jumlah episode, genre, & sinopsis.", icon: "search" },
    { id: "cari-manga-novel", name: "Cari Manga & Novel", cat: "Search", desc: "Cari info manga, manhwa, & light novel lengkap.", icon: "komik" },
    { id: "lirik-lengkap", name: "Lirik Lagu Lengkap", cat: "Search", desc: "Ambil lirik lengkap beserta struktur bait lagu.", icon: "music" },
    { id: "top-tangga-lagu", name: "Top Tangga Lagu ID", cat: "Search", desc: "Lihat daftar lagu teratas yang sedang hits di ID.", icon: "music" },
    { id: "github-user-search", name: "GitHub User Search", cat: "Search", desc: "Cari profil developer GitHub, repo, & followers.", icon: "code" },
    { id: "npm-search", name: "NPM Package Search", cat: "Search", desc: "Cari paket JavaScript langsung dari NPM Registry.", icon: "code" },
    { id: "wikipedia-search", name: "Wikipedia Indonesia", cat: "Search", desc: "Cari ringkasan artikel langsung dari Wikipedia ID.", icon: "globe" },
    { id: "resep-masakan", name: "Cari Resep Masakan", cat: "Search", desc: "Temukan bahan dan cara membuat hidangan populer.", icon: "search" },
    { id: "itunes-music-search", name: "Cari Lagu & Artis", cat: "Search", desc: "Cari katalog lagu & dengarkan preview audio.", icon: "music" },
    { id: "country-search", name: "Cari Info Negara", cat: "Search", desc: "Cari ibu kota, mata uang, populasi, & kode negara.", icon: "globe" },

    // INFO (18)
    { id: "quran-reader", name: "Al-Quran Digital", cat: "Info", desc: "Baca 114 surah Al-Quran Arab, latin, & terjemahan.", icon: "info" },
    { id: "doa-harian", name: "Doa Harian", cat: "Info", desc: "Kumpulan doa harian Arab, latin, arti, & sumber.", icon: "info" },
    { id: "quran-per-ayat", name: "Al-Quran Per Ayat", cat: "Info", desc: "Baca ayat spesifik Al-Quran lengkap terjemah ID.", icon: "info" },
    { id: "jadwal-sholat", name: "Jadwal Sholat", cat: "Info", desc: "Cek jadwal sholat resmi harian kota Indonesia.", icon: "info" },
    { id: "asmaul-husna", name: "99 Asmaul Husna", cat: "Info", desc: "Daftar lengkap 99 Nama Allah Arab, latin, & arti.", icon: "info" },
    { id: "kalender-hijriah", name: "Kalender Hijriah", cat: "Info", desc: "Konversi tanggal Masehi ke Hijriah secara presisi.", icon: "info" },
    { id: "harga-kripto", name: "Harga Kripto Live", cat: "Info", desc: "Pantau harga koin kripto BTC, ETH, SOL, BNB live.", icon: "info" },
    { id: "dns-lookup", name: "DNS Lookup", cat: "Info", desc: "Cek record DNS domain A, AAAA, MX, TXT, & NS.", icon: "globe" },
    { id: "kisah-25-nabi", name: "Kisah 25 Nabi", cat: "Info", desc: "Baca sejarah, wilayah dakwah, dan keteladanan.", icon: "info" },
    { id: "berita-terkini", name: "Berita Terkini Global", cat: "Info", desc: "Baca headline berita terbaru pilihan terkini.", icon: "news" },
    { id: "gempa-bmkg", name: "Info Gempa BMKG", cat: "Info", desc: "Pantau data gempa terbaru langsung dari BMKG.", icon: "info" },
    { id: "weather-checker", name: "Prakiraan Cuaca", cat: "Info", desc: "Cek suhu udara, angin, dan cuaca kota real-time.", icon: "globe" },
    { id: "currency-converter", name: "Kurs Mata Uang", cat: "Info", desc: "Konversi kurs IDR, USD, EUR, JPY, & SGD terkini.", icon: "info" },
    { id: "libur-nasional", name: "Hari Libur Nasional", cat: "Info", desc: "Daftar lengkap tanggal merah resmi Indonesia.", icon: "info" },
    { id: "kode-pos-id", name: "Info Kode Pos ID", cat: "Info", desc: "Cari kode pos kecamatan & kota di Indonesia.", icon: "info" },
    { id: "http-status-guide", name: "Daftar Kode HTTP", cat: "Info", desc: "Referensi arti kode status HTTP 1xx hingga 5xx.", icon: "code" },
    { id: "cek-nik-parser", name: "Parser Info NIK", cat: "Info", desc: "Baca kode provinsi, tanggal lahir, & gender NIK.", icon: "shield" },
    { id: "fakta-sains", name: "Fakta Sains & Dunia", cat: "Info", desc: "Eksplorasi ringkasan fakta astronomi & sains.", icon: "info" },

    // KOMIK (5)
    { id: "komiku-reader", name: "Komiku Reader", cat: "Komik", desc: "Baca komik populer, update terbaru & cari chapter.", icon: "komik" },
    { id: "komik-populer", name: "Komik Populer", cat: "Komik", desc: "Daftar manga, manhwa, & manhua rating tertinggi.", icon: "komik" },
    { id: "komik-genre", name: "Genre Komik", cat: "Komik", desc: "Jelajahi komik Action, Fantasy, & Slice of Life.", icon: "komik" },
    { id: "jadwal-komik", name: "Jadwal Rilis Komik", cat: "Komik", desc: "Pantau jadwal update chapter mingguan favorit.", icon: "komik" },
    { id: "komik-bookmark", name: "Bookmark Komik", cat: "Komik", desc: "Simpan koleksi & lanjutkan halaman baca terakhir.", icon: "komik" },

    // TOOLS (26)
    { id: "remove-background", name: "Remove Background", cat: "Tools", desc: "Hapus latar belakang foto polos jadi PNG transparan.", icon: "image" },
    { id: "upscale-image", name: "Upscale Gambar", cat: "Tools", desc: "Perbesar resolusi & kejernihan gambar 2x lokal.", icon: "image" },
    { id: "screenshot-web", name: "Screenshot Web", cat: "Tools", desc: "Simulasi & pratinjau tangkapan layar web responsif.", icon: "tools" },
    { id: "cek-username", name: "Cek Username Multi", cat: "Tools", desc: "Lacak format & profil username di GitHub, IG, X.", icon: "search" },
    { id: "ip-lookup", name: "IP & Domain Lookup", cat: "Tools", desc: "Cek IP, lokasi negara/kota, ISP, & ASN real-time.", icon: "globe" },
    { id: "hash-base64", name: "Hash & Base64 Gen", cat: "Tools", desc: "Buat hash MD5, SHA-1, SHA-256, SHA-512, & Base64.", icon: "code" },
    { id: "short-url", name: "Perpendek URL", cat: "Tools", desc: "Buat tautan pendek & QR Code instan di browser.", icon: "tools" },
    { id: "jarak-kota", name: "Hitung Jarak Kota", cat: "Tools", desc: "Hitung jarak km & estimasi waktu tempuh antar kota.", icon: "globe" },
    { id: "uploader-berkas", name: "Uploader Berkas", cat: "Tools", desc: "Inspeksi gambar, audio, ZIP, & buat Data URI instan.", icon: "tools" },
    { id: "base64", name: "Base64 File & ZIP", cat: "Tools", desc: "Encode/decode teks atau drag-drop file ZIP lokal.", icon: "code" },
    { id: "json-formatter", name: "JSON Formatter", cat: "Tools", desc: "Format, validasi sintaks, dan minify data JSON.", icon: "code" },
    { id: "image-converter", name: "Image Converter", cat: "Tools", desc: "Konversi gambar antara PNG, JPEG, dan WebP cepat.", icon: "image" },
    { id: "image-compressor", name: "Image Compressor", cat: "Tools", desc: "Perkecil ukuran berkas gambar dengan kontrol kualitas.", icon: "image" },
    { id: "image-resizer", name: "Image Resizer", cat: "Tools", desc: "Ubah dimensi piksel gambar dengan kunci rasio aspek.", icon: "image" },
    { id: "text-to-pdf", name: "Text to PDF", cat: "Tools", desc: "Buat file .pdf asli dari teks dan unduh seketika.", icon: "file" },
    { id: "pdf-merger", name: "PDF Merger", cat: "Tools", desc: "Gabungkan beberapa berkas PDF secara aman di browser.", icon: "file" },
    { id: "pdf-to-text", name: "PDF to Text", cat: "Tools", desc: "Ekstrak konten teks yang terbaca dari file PDF.", icon: "file" },
    { id: "word-counter", name: "Word & Char Counter", cat: "Tools", desc: "Hitung kata, karakter, kalimat, & estimasi baca.", icon: "file" },
    { id: "case-converter", name: "Case Converter", cat: "Tools", desc: "Ubah huruf ke UPPER, lower, Title, camel, snake.", icon: "file" },
    { id: "regex-tester", name: "Regex Tester", cat: "Tools", desc: "Uji pola Regular Expression dengan sorotan teks.", icon: "code" },
    { id: "jwt-decoder", name: "JWT Decoder", cat: "Tools", desc: "Decode token JWT untuk inspeksi Header & Payload.", icon: "shield" },
    { id: "color-picker", name: "Color Picker & CSS", cat: "Tools", desc: "Pilih warna HEX/RGB/HSL & rancang CSS Gradient.", icon: "tools" },
    { id: "bmi-age-calc", name: "Kalkulator BMI & Usia", cat: "Tools", desc: "Hitung indeks massa tubuh ideal & usia presisi.", icon: "tools" },
    { id: "scientific-calculator", name: "Kalkulator Ilmiah", cat: "Tools", desc: "Kalkulator sains lengkap trigonometri & logaritma.", icon: "tools" },
    { id: "aes-encrypt", name: "AES-256 Encryptor", cat: "Tools", desc: "Enkripsi & dekripsi pesan teks AES-GCM 256-bit.", icon: "shield" },
    { id: "pomodoro-stopwatch", name: "Pomodoro & Translator", cat: "Tools", desc: "Timer fokus, stopwatch presisi, & penerjemah cepat.", icon: "tools" },
  ];

  TOOLS.forEach((t, i) => {
    t.num = `#${String(i + 1).padStart(2, "0")}`;
    t.tint = i % 5;
  });

  const state = {
    view: "home", // home | tools | favorites | history | tool | ai
    activeCategory: "ALL",
    searchQuery: "",
    activeToolId: null,
    theme: loadJSON(STORAGE_KEYS.THEME, "light"),
    blur: loadJSON(STORAGE_KEYS.BLUR, "glass"),
    font: loadJSON(STORAGE_KEYS.FONT, "normal"),
    favorites: loadJSON(STORAGE_KEYS.FAVORITES, []),
    history: loadJSON(STORAGE_KEYS.HISTORY, []),
    hotbar: loadJSON(STORAGE_KEYS.HOTBAR, DEFAULT_HOTBAR),
    aiSessions: loadJSON(STORAGE_KEYS.AI_SESSIONS, []),
    aiActiveId: loadJSON(STORAGE_KEYS.AI_ACTIVE, null),
    aiModel: loadJSON(STORAGE_KEYS.AI_MODEL, "Auto (REYDEV AI)"),
    aiTtsEnabled: false,
    pendingFiles: [],
    ctxToolId: null,
    cmdIndex: 0,
    activeCleanup: null,
    deferredPwaPrompt: null,
  };

  const runtimeFileUrls = new Map();

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore quota
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlightMatch(text, query) {
    const safe = escapeHtml(text);
    const q = query.trim();
    if (!q) return safe;
    const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(`(${escapedQ})`, "gi"), '<mark class="hl">$1</mark>');
  }

  function getToolById(id) {
    return TOOLS.find((t) => t.id === id) || null;
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1048576).toFixed(2)} MB`;
  }

  function showToast(message) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `${ICONS.check}<span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 220);
    }, 2200);
  }

  function copyText(text, label) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(label || "Berhasil disalin"),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(label || "Berhasil disalin");
    } finally {
      ta.remove();
    }
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  /* ========================================================================
     1. HOME DASHBOARD FUNCTIONS: greeting(), jamRealtime(), baterai(), getIP(), checkStatus(), loadBreakingNews()
     ======================================================================== */
  function greeting() {
    const now = new Date();
    const hour = now.getHours();
    let sapa = "Selamat Malam";
    if (hour >= 4 && hour <= 10) sapa = "Selamat Pagi";
    else if (hour >= 11 && hour <= 14) sapa = "Selamat Siang";
    else if (hour >= 15 && hour <= 17) sapa = "Selamat Sore";

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Jakarta";
    const offsetMin = -now.getTimezoneOffset();
    const gmtSign = offsetMin >= 0 ? "+" : "-";
    const gmtHours = Math.floor(Math.abs(offsetMin) / 60);
    const idLabel = offsetMin === 420 ? "WIB, " : offsetMin === 480 ? "WITA, " : offsetMin === 540 ? "WIT, " : "";

    const greetEl = document.getElementById("home-greeting-tz");
    if (greetEl) greetEl.textContent = `${sapa} · ${tz} (${idLabel}GMT${gmtSign}${gmtHours})`;
  }

  function jamRealtime() {
    const updateClock = () => {
      const now = new Date();
      const pad = (n) => String(n).padStart(2, "0");
      const hms = `${pad(now.getHours())}.${pad(now.getMinutes())}.${pad(now.getSeconds())}`;
      const hari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"][now.getDay()];
      const bulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"][now.getMonth()];
      const dateStr = `${hari}, ${now.getDate()} ${bulan} ${now.getFullYear()}`;

      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const fmtZone = (hOff) => {
        const d = new Date(utcMs + hOff * 3600000);
        return `${pad(d.getHours())}.${pad(d.getMinutes())}`;
      };

      const hmsEl = document.getElementById("home-clock-hms");
      const dateEl = document.getElementById("home-clock-date");
      const cmpEl = document.getElementById("home-tz-compare");
      if (hmsEl) hmsEl.textContent = hms;
      if (dateEl) dateEl.textContent = dateStr;
      if (cmpEl) cmpEl.textContent = `WIB ${fmtZone(7)} · WITA ${fmtZone(8)} · WIT ${fmtZone(9)}`;
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  function baterai() {
    const pctEl = document.getElementById("home-battery-pct");
    const statusEl = document.getElementById("home-battery-status");
    const boltEl = document.getElementById("home-battery-bolt");
    const barEl = document.getElementById("home-battery-bar");

    if (!navigator.getBattery) {
      if (pctEl) pctEl.textContent = "N/A";
      if (statusEl) statusEl.textContent = "Tidak terdeteksi di perangkat ini";
      if (boltEl) boltEl.classList.add("hidden");
      return;
    }

    navigator
      .getBattery()
      .then((bat) => {
        const render = () => {
          const pct = Math.round(bat.level * 100);
          if (pctEl) pctEl.textContent = `${pct}%`;
          if (statusEl) statusEl.textContent = bat.charging ? "Sedang mengisi daya" : "Tidak mengisi";
          if (boltEl) boltEl.classList.toggle("hidden", !bat.charging);
          if (barEl) {
            barEl.style.width = `${pct}%`;
            barEl.style.background = pct > 50 ? "var(--green)" : pct >= 20 ? "var(--amber)" : "var(--red)";
          }
        };
        render();
        bat.addEventListener("levelchange", render);
        bat.addEventListener("chargingchange", render);
      })
      .catch(() => {
        if (pctEl) pctEl.textContent = "N/A";
        if (statusEl) statusEl.textContent = "Tidak terdeteksi di perangkat ini";
      });
  }

  async function getIP() {
    const ipEl = document.getElementById("home-ip-addr");
    const locEl = document.getElementById("home-ip-loc");
    const ispEl = document.getElementById("home-ip-isp");
    if (ipEl) ipEl.textContent = "Memuat...";

    const applyGeo = (d) => {
      const city = d.city || "-";
      const region = d.region || d.regionName || "-";
      const country = d.country_name || d.country || "Indonesia";
      const isp = d.org || d.isp || "Jaringan Lokal";
      if (ipEl) ipEl.textContent = d.ip || "Tidak terdeteksi";
      if (locEl) locEl.textContent = `${city}, ${country}`;
      if (ispEl) ispEl.textContent = `Provinsi ${region} · ISP ${isp}`;
    };

    try {
      const r1 = await fetch("https://ipapi.co/json/", { signal: AbortSignal.timeout(4000) });
      if (r1.ok) {
        const d1 = await r1.json();
        if (d1 && d1.ip) {
          applyGeo(d1);
          return d1;
        }
      }
    } catch { /* next */ }

    try {
      const r2 = await fetch("https://api.ipify.org?format=json", { signal: AbortSignal.timeout(3500) });
      if (r2.ok) {
        const d2 = await r2.json();
        if (d2 && d2.ip) {
          const fallbackGeo = { ip: d2.ip, city: "Indonesia", region: "-", country_name: "Indonesia", org: "Public IP" };
          applyGeo(fallbackGeo);
          return fallbackGeo;
        }
      }
    } catch { /* next */ }

    try {
      const r3 = await fetch("/api/ip");
      if (r3.ok) {
        const d3 = await r3.json();
        applyGeo(d3);
        return d3;
      }
    } catch { /* next */ }

    const offlineGeo = { ip: "Offline", city: "Tidak terdeteksi", region: "-", country_name: "-", org: "Offline" };
    applyGeo(offlineGeo);
    return offlineGeo;
  }

  async function checkStatus() {
    const dot = document.getElementById("web-status-dot");
    const val = document.getElementById("web-status-val");
    if (!dot || !val) return;
    try {
      const res = await fetch("/api/health", { signal: AbortSignal.timeout(3500) });
      if (res.ok && navigator.onLine) {
        dot.className = "live-dot online";
        val.textContent = "ONLINE";
        return;
      }
    } catch { /* offline */ }
    dot.className = "live-dot offline";
    val.textContent = navigator.onLine ? "ONLINE" : "OFFLINE";
    dot.className = `live-dot ${navigator.onLine ? "online" : "offline"}`;
  }

  async function loadBreakingNews() {
    const list = document.getElementById("home-news-list");
    if (!list) return;
    list.innerHTML = `<p class="news-loading">Memuat berita terkini Indonesia...</p>`;

    const renderItems = (items) => {
      if (!items || !items.length) {
        list.innerHTML = `<p class="news-error">Gagal memuat berita terkini. Periksa koneksi internet Anda.</p>`;
        return;
      }
      list.innerHTML = items
        .slice(0, 4)
        .map((n) => {
          const timeLabel = n.pubDate ? new Date(n.pubDate).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : "Baru saja";
          const thumb = n.thumbnail
            ? `<img src="${escapeHtml(n.thumbnail)}" alt="${escapeHtml(n.title)}" class="news-thumb" referrerpolicy="no-referrer">`
            : `<div class="news-thumb-fallback" aria-hidden="true">${ICONS.news}</div>`;
          return `
            <a href="${escapeHtml(n.link || "#")}" target="_blank" rel="noopener noreferrer" class="news-item">
              ${thumb}
              <div class="news-item-body">
                <h3 class="news-item-title">${escapeHtml(n.title)}</h3>
                <div class="news-item-meta">${escapeHtml(n.source || "Berita ID")} · ${escapeHtml(timeLabel)}</div>
              </div>
            </a>
          `;
        })
        .join("");
    };

    try {
      const r1 = await fetch("/api/news", { signal: AbortSignal.timeout(5000) });
      if (r1.ok) {
        const d1 = await r1.json();
        if (d1 && Array.isArray(d1.items) && d1.items.length) {
          renderItems(d1.items);
          return d1.items;
        }
      }
    } catch { /* next */ }

    try {
      const r2 = await fetch("https://api.rss2json.com/v1/api.json?rss_url=https://www.antaranews.com/rss/terkini.xml", { signal: AbortSignal.timeout(5000) });
      if (r2.ok) {
        const d2 = await r2.json();
        if (d2 && Array.isArray(d2.items) && d2.items.length) {
          const mapped = d2.items.slice(0, 4).map((it) => ({
            title: it.title,
            link: it.link,
            pubDate: it.pubDate,
            thumbnail: it.thumbnail || it.enclosure?.link || "",
            source: "Antara News",
          }));
          renderItems(mapped);
          return mapped;
        }
      }
    } catch { /* fail */ }

    list.innerHTML = `<p class="news-error">Gagal memuat berita terkini. Periksa koneksi internet Anda.</p>`;
    return [];
  }

  /* ========================================================================
     2. THEME, BLUR, FONT, SIDEBAR, HOTBAR, TOOLS GRID (109 FITUR)
     ======================================================================== */
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    saveJSON(STORAGE_KEYS.THEME, state.theme);
    document.documentElement.setAttribute("data-theme", state.theme);
    const lbl = document.getElementById("sidebar-theme-label");
    if (lbl) lbl.textContent = state.theme === "dark" ? "Ganti ke Mode Terang" : "Ganti ke Mode Gelap";
    document.querySelectorAll("[data-theme-set]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-theme-set") === state.theme);
    });
  }

  function applyBlur(blur) {
    state.blur = ["glass", "clear", "solid"].includes(blur) ? blur : "glass";
    saveJSON(STORAGE_KEYS.BLUR, state.blur);
    document.documentElement.setAttribute("data-blur", state.blur);
    const mapLabel = { glass: "Manga Tebal", clear: "Garis Tipis", solid: "Polos" };
    const lbl = document.getElementById("sidebar-blur-label");
    if (lbl) lbl.textContent = mapLabel[state.blur];
    document.querySelectorAll("[data-blur-set]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-blur-set") === state.blur);
    });
  }

  function applyFont(font) {
    state.font = ["small", "normal", "large", "xlarge"].includes(font) ? font : "normal";
    saveJSON(STORAGE_KEYS.FONT, state.font);
    document.documentElement.setAttribute("data-font", state.font);
    document.querySelectorAll("[data-font-set]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-font-set") === state.font);
    });
  }

  function renderSidebarCategories() {
    const box = document.getElementById("sidebar-categories");
    if (!box) return;
    const allActive = state.view === "tools" && state.activeCategory === "ALL";
    const items = [
      `<button type="button" class="sidebar-row-btn ${allActive ? "active" : ""}" data-cat="ALL">
        <span class="sidebar-row-btn-left">${ICONS.layers}<span>Semua</span></span>
        <span class="sidebar-cat-count tabular-nums">${TOOLS.length}</span>
      </button>`,
      ...CATEGORIES.map((c) => {
        const count = TOOLS.filter((t) => t.cat === c.id).length;
        const active = state.view === "tools" && state.activeCategory === c.id;
        return `<button type="button" class="sidebar-row-btn ${active ? "active" : ""}" data-cat="${escapeHtml(c.id)}">
          <span class="sidebar-row-btn-left">${ICONS[c.icon] || ICONS.layers}<span>${escapeHtml(c.label)}</span></span>
          <span class="sidebar-cat-count tabular-nums">${count}</span>
        </button>`;
      }),
    ];
    box.innerHTML = items.join("");
  }

  function renderCategoryPills() {
    const box = document.getElementById("category-pills");
    if (!box) return;
    const pills = [
      `<button type="button" class="cat-pill ${state.activeCategory === "ALL" ? "active" : ""}" data-cat="ALL">Semua <span class="cat-pill-num tabular-nums">${TOOLS.length}</span></button>`,
      ...CATEGORIES.map((c) => {
        const count = TOOLS.filter((t) => t.cat === c.id).length;
        return `<button type="button" class="cat-pill ${state.activeCategory === c.id ? "active" : ""}" data-cat="${escapeHtml(c.id)}">${escapeHtml(c.label)} <span class="cat-pill-num tabular-nums">${count}</span></button>`;
      }),
      `<button type="button" class="cat-pill" data-nav="favorites">Favorit <span class="cat-pill-num tabular-nums">${state.favorites.length}</span></button>`,
      `<button type="button" class="cat-pill" data-nav="history">Riwayat <span class="cat-pill-num tabular-nums">${state.history.length}</span></button>`,
    ];
    box.innerHTML = pills.join("");
  }

  function renderHotbar() {
    const box = document.getElementById("hotbar-list");
    if (!box) return;
    const shortLabels = {
      base64: "Base64",
      "to-qr": "QR Code",
      "text-to-pdf": "PDF",
      "json-formatter": "JSON",
      "password-generator": "Password",
    };
    box.innerHTML = state.hotbar
      .map((id) => {
        if (id === "ai-chat-shortcut") {
          return `<button type="button" class="hotbar-pill" data-nav="ai" data-hotbar-id="ai-chat-shortcut">${ICONS.bot}<span>AI Chat</span></button>`;
        }
        const t = getToolById(id);
        if (!t) return "";
        return `<button type="button" class="hotbar-pill" data-open-tool="${t.id}" data-hotbar-id="${t.id}">${ICONS[t.icon] || ICONS.tools}<span>${escapeHtml(shortLabels[t.id] || t.name)}</span></button>`;
      })
      .join("");
  }

  function toolCardHTML(t, query = "") {
    const isFav = state.favorites.includes(t.id);
    return `
      <article class="tool-card" data-open-tool="${t.id}" tabindex="0" role="button" aria-label="${escapeHtml(t.name)}">
        <div>
          <div class="tool-card-top">
            <div class="tool-pastel-icon tint-${t.tint}" aria-hidden="true">${ICONS[t.icon] || ICONS.tools}</div>
            <div class="tool-card-right-top">
              <span class="tool-num-badge tabular-nums">${t.num}</span>
              <button type="button" class="tool-fav-btn ${isFav ? "is-fav" : ""}" data-fav-tool="${t.id}" aria-label="Favorit ${escapeHtml(t.name)}" title="Favorit">
                ${ICONS.star}
              </button>
            </div>
          </div>
          <h3 class="tool-card-title">${highlightMatch(t.name, query)}</h3>
          <p class="tool-card-desc">${highlightMatch(t.desc, query)}</p>
        </div>
        <div class="tool-card-footer">
          <span>${escapeHtml(t.cat)}</span>
          ${ICONS.arrowUpRight}
        </div>
      </article>
    `;
  }

  function renderTools(withSkeleton = false) {
    const grid = document.getElementById("tools-grid");
    const skel = document.getElementById("tools-skeleton");
    const empty = document.getElementById("tools-empty-state");
    const titleEl = document.getElementById("tools-grid-title");
    const countEl = document.getElementById("tools-grid-count");
    if (!grid) return;

    const q = state.searchQuery.trim().toLowerCase();
    const filtered = TOOLS.filter((t) => {
      const catOk = state.activeCategory === "ALL" || t.cat === state.activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.desc.toLowerCase().includes(q) ||
        t.cat.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q)
      );
    });

    if (titleEl) titleEl.textContent = state.activeCategory === "ALL" ? "Semua Fitur" : state.activeCategory;
    if (countEl) countEl.textContent = `${filtered.length} tools`;

    const paint = () => {
      if (skel) skel.classList.add("hidden");
      if (!filtered.length) {
        grid.innerHTML = "";
        empty.classList.remove("hidden");
      } else {
        empty.classList.add("hidden");
        grid.innerHTML = filtered.map((t) => toolCardHTML(t, state.searchQuery)).join("");
      }
    };

    if (withSkeleton && skel) {
      grid.innerHTML = "";
      empty.classList.add("hidden");
      skel.classList.remove("hidden");
      requestAnimationFrame(() => setTimeout(paint, 110));
    } else {
      paint();
    }
  }

  function renderCollectionView(mode) {
    const title = document.getElementById("collection-title");
    const sub = document.getElementById("collection-subtitle");
    const clearBtn = document.getElementById("clear-collection-btn");
    const grid = document.getElementById("collection-grid");
    const empty = document.getElementById("collection-empty");
    const emptyTitle = document.getElementById("collection-empty-title");
    const emptyDesc = document.getElementById("collection-empty-desc");

    const ids = mode === "favorites" ? state.favorites : state.history;
    const list = ids.map((id) => getToolById(id)).filter(Boolean);

    if (mode === "favorites") {
      title.textContent = "Tools Favorit";
      sub.textContent = "Daftar fitur yang Anda tandai untuk akses cepat.";
      clearBtn.classList.add("hidden");
      emptyTitle.textContent = "Belum ada favorit";
      emptyDesc.textContent = "Klik ikon bintang pada kartu fitur untuk menyimpannya.";
    } else {
      title.textContent = "Riwayat Terakhir Dibuka";
      sub.textContent = "Fitur yang baru saja Anda buka di browser ini.";
      clearBtn.classList.toggle("hidden", !list.length);
      emptyTitle.textContent = "Riwayat kosong";
      emptyDesc.textContent = "Buka fitur mana saja dari halaman Tools.";
    }

    if (!list.length) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
    } else {
      empty.classList.add("hidden");
      grid.innerHTML = list.map((t) => toolCardHTML(t)).join("");
    }
  }

  const scrollMemo = {};
  let navDepth = 0;

  function scrollToToolsGrid() {
    const title = document.getElementById("tools-grid-title");
    if (!title) return;
    const header = document.getElementById("top-header");
    const offset = (header ? header.offsetHeight : 0) + 16;
    const anchor = title.parentElement || title;
    window.scrollTo({ top: Math.max(0, anchor.getBoundingClientRect().top + window.scrollY - offset), behavior: "auto" });
  }

  /* opts.scrollTo "grid" jumps to the tools list; opts.fromHistory marks a back/forward move. */
  function setView(viewName, opts = {}) {
    const R = window.__reydev;
    const prev = state.view;
    scrollMemo[prev] = window.scrollY;
    if (state.activeCleanup) {
      try { state.activeCleanup(); } catch { /* noop */ }
      state.activeCleanup = null;
    }
    state.view = viewName;

    document.getElementById("view-home").classList.toggle("hidden", viewName !== "home");
    document.getElementById("view-tools").classList.toggle("hidden", viewName !== "tools");
    document.getElementById("view-collection").classList.toggle("hidden", viewName !== "favorites" && viewName !== "history");
    document.getElementById("view-tool").classList.toggle("hidden", viewName !== "tool");
    document.getElementById("view-ai").classList.toggle("hidden", viewName !== "ai");

    // Hide standard top header & footer inside full AI chat view to match reference cleanly
    const topHeader = document.getElementById("top-header");
    const siteFooter = document.getElementById("site-footer");
    if (topHeader) topHeader.classList.toggle("hidden", viewName === "ai");
    if (siteFooter) siteFooter.classList.toggle("hidden", viewName === "ai");

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      const target = btn.getAttribute("data-nav");
      const active = target === viewName || (target === "tools" && viewName === "tool");
      btn.classList.toggle("active", active);
    });

    if (viewName === "tools") {
      renderHotbar();
      renderCategoryPills();
      renderTools(false);
    } else if (viewName === "favorites" || viewName === "history") {
      renderCollectionView(viewName);
    } else if (viewName === "ai") {
      R.ensureActiveAiSession();
      R.renderAiSessions();
      R.renderAiMessages();
    }

    renderSidebarCategories();
    closeSidebar();

    // Lists keep the place the visitor left them at; a tool or the chat opens from its top.
    if (opts.scrollTo === "grid" && viewName === "tools") {
      scrollToToolsGrid();
    } else if (viewName === "ai") {
      R.scrollAiToEnd();
    } else {
      const keep = viewName !== "tool" && (opts.fromHistory || viewName !== prev);
      window.scrollTo({ top: keep ? scrollMemo[viewName] || 0 : 0, behavior: "auto" });
    }

    if (!opts.fromHistory && (viewName !== prev || viewName === "tool")) {
      navDepth += 1;
      rawHistory.pushState.call(history, navState(), "");
    }
  }

  // The page router also watches the browser history and would jump the page to the top on every
  // entry, so these entries are written and read behind its back (it only has the one route).
  const rawHistory = { pushState: History.prototype.pushState, replaceState: History.prototype.replaceState };
  const navState = () => ({ rv: state.view, tool: state.activeToolId, cat: state.activeCategory });
  /* Call after changing something the current entry should remember, such as the category. */
  function syncHistory() {
    rawHistory.replaceState.call(history, navState(), "");
  }

  /* The in-page back buttons and the phone's back button take the same path. */
  function goBack(fallbackView) {
    if (navDepth > 0) history.back();
    else setView(fallbackView, { fromHistory: true });
  }

  function initHistory() {
    // The browser would otherwise put back its own remembered position after a back move.
    history.scrollRestoration = "manual";
    syncHistory();
    window.addEventListener(
      "popstate",
      (e) => {
        e.stopImmediatePropagation();
        navDepth = Math.max(0, navDepth - 1);
        const s = e.state;
        if (!s || !s.rv) return setView("home", { fromHistory: true });
        if (s.rv === "tool" && s.tool) return openTool(s.tool, { fromHistory: true });
        if (s.cat) state.activeCategory = s.cat;
        setView(s.rv === "tool" ? "tools" : s.rv, { fromHistory: true });
      },
      true
    );
  }

  function openTool(toolId, opts = {}) {
    const tool = getToolById(toolId);
    if (!tool) return;
    if (state.activeCleanup) {
      try { state.activeCleanup(); } catch { /* noop */ }
      state.activeCleanup = null;
    }
    state.activeToolId = tool.id;
    state.history = [tool.id, ...state.history.filter((id) => id !== tool.id)].slice(0, 30);
    saveJSON(STORAGE_KEYS.HISTORY, state.history);

    document.getElementById("active-tool-num").textContent = tool.num;
    document.getElementById("active-tool-name").textContent = tool.name;
    document.getElementById("active-tool-cat").textContent = tool.cat;
    updateActiveToolButtons();

    setView("tool", opts);

    const ws = document.getElementById("tool-workspace");
    if (typeof window.__reydevRenderTool === "function") {
      window.__reydevRenderTool(tool, ws);
    }

    const related = TOOLS.filter((t) => t.cat === tool.cat && t.id !== tool.id).slice(0, 4);
    document.getElementById("related-tools-grid").innerHTML = related.map((t) => toolCardHTML(t)).join("");
  }

  function updateActiveToolButtons() {
    if (!state.activeToolId) return;
    const isFav = state.favorites.includes(state.activeToolId);
    const isPin = state.hotbar.includes(state.activeToolId);
    const favBtn = document.getElementById("active-tool-fav-btn");
    const pinBtn = document.getElementById("active-tool-pin-btn");
    if (favBtn) favBtn.style.color = isFav ? "var(--amber)" : "";
    if (pinBtn) pinBtn.style.color = isPin ? "var(--blue)" : "";
  }

  function toggleFavorite(toolId) {
    if (state.favorites.includes(toolId)) {
      state.favorites = state.favorites.filter((id) => id !== toolId);
      showToast("Dihapus dari favorit");
    } else {
      state.favorites = [toolId, ...state.favorites];
      showToast("Disimpan ke favorit");
    }
    saveJSON(STORAGE_KEYS.FAVORITES, state.favorites);
    updateActiveToolButtons();
    if (state.view === "favorites") renderCollectionView("favorites");
    if (state.view === "tools") {
      renderCategoryPills();
      renderTools(false);
    }
  }

  function toggleHotbarPin(toolId) {
    if (state.hotbar.includes(toolId)) {
      state.hotbar = state.hotbar.filter((id) => id !== toolId);
      showToast("Dihapus dari Pintasan");
    } else {
      state.hotbar = [...state.hotbar, toolId].slice(0, 12);
      showToast("Disematkan ke Pintasan");
    }
    saveJSON(STORAGE_KEYS.HOTBAR, state.hotbar);
    renderHotbar();
    updateActiveToolButtons();
  }

  function openSidebar() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("mobile-backdrop").classList.remove("hidden");
  }

  function closeSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("mobile-backdrop").classList.add("hidden");
  }

  /* ========================================================================
     3. PURE-JS ZIP PARSER & UNIVERSAL FILE HANDLER FOR AI CHAT
     ======================================================================== */
  /* ========================================================================
     5. COMMAND PALETTE & PURE-JS CRYPTO / QR / PDF ENGINES
     ======================================================================== */
  function openCommandPalette() {
    const backdrop = document.getElementById("cmd-backdrop");
    const input = document.getElementById("cmd-input");
    backdrop.classList.remove("hidden");
    input.value = "";
    state.cmdIndex = 0;
    renderCommandResults("");
    setTimeout(() => input.focus(), 30);
  }

  function closeCommandPalette() {
    document.getElementById("cmd-backdrop").classList.add("hidden");
  }

  function renderCommandResults(query) {
    const box = document.getElementById("cmd-results");
    const q = query.trim().toLowerCase();
    const matches = TOOLS.filter(
      (t) => !q || t.name.toLowerCase().includes(q) || t.cat.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q)
    ).slice(0, 12);

    if (!matches.length) {
      box.innerHTML = `<div style="padding:18px;text-align:center;color:var(--ink-muted);font-size:calc(13px * var(--fs,1));">Tidak ada fitur yang cocok.</div>`;
      return;
    }

    if (state.cmdIndex >= matches.length) state.cmdIndex = 0;
    box.innerHTML = matches
      .map(
        (t, idx) => `
      <button type="button" class="cmd-item ${idx === state.cmdIndex ? "selected" : ""}" data-cmd-tool="${t.id}">
        <span>${t.num} · ${highlightMatch(t.name, query)}</span>
        <span class="cmd-item-cat">${escapeHtml(t.cat)}</span>
      </button>
    `
      )
      .join("");
  }

  function generateCryptoPassword(len = 16, upper = true, lower = true, nums = true, syms = true) {
    let pool = "";
    if (upper) pool += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lower) pool += "abcdefghijklmnopqrstuvwxyz";
    if (nums) pool += "0123456789";
    if (syms) pool += "!@#$%^&*()-_=+[]{}";
    if (!pool) pool = "abcdefghijklmnopqrstuvwxyz0123456789";
    const arr = new Uint32Array(len);
    crypto.getRandomValues(arr);
    let out = "";
    for (let i = 0; i < len; i++) out += pool[arr[i] % pool.length];
    return out;
  }

  function md5(str) {
    const cmn = (q, a, b, x, s, t) => (((a + q + x + t) << s) | ((a + q + x + t) >>> (32 - s))) + b | 0;
    const ff = (a, b, c, d, x, s, t) => cmn((b & c) | (~b & d), a, b, x, s, t);
    const gg = (a, b, c, d, x, s, t) => cmn((b & d) | (c & ~d), a, b, x, s, t);
    const hh = (a, b, c, d, x, s, t) => cmn(b ^ c ^ d, a, b, x, s, t);
    const ii = (a, b, c, d, x, s, t) => cmn(c ^ (b | ~d), a, b, x, s, t);
    const add32 = (a, b) => (a + b) & 0xffffffff;
    function cycle(x, k) {
      let a = x[0], b = x[1], c = x[2], d = x[3];
      a = ff(a, b, c, d, k[0], 7, -680876936); d = ff(d, a, b, c, k[1], 12, -389564586); c = ff(c, d, a, b, k[2], 17, 606105819); b = ff(b, c, d, a, k[3], 22, -1044525330);
      a = ff(a, b, c, d, k[4], 7, -176418897); d = ff(d, a, b, c, k[5], 12, 1200080426); c = ff(c, d, a, b, k[6], 17, -1473231341); b = ff(b, c, d, a, k[7], 22, -45705983);
      a = ff(a, b, c, d, k[8], 7, 1770035416); d = ff(d, a, b, c, k[9], 12, -1958414417); c = ff(c, d, a, b, k[10], 17, -42063); b = ff(b, c, d, a, k[11], 22, -1990404162);
      a = ff(a, b, c, d, k[12], 7, 1804603682); d = ff(d, a, b, c, k[13], 12, -40341101); c = ff(c, d, a, b, k[14], 17, -1502002290); b = ff(b, c, d, a, k[15], 22, 1236535329);
      a = gg(a, b, c, d, k[1], 5, -165796510); d = gg(d, a, b, c, k[6], 9, -1069501632); c = gg(c, d, a, b, k[11], 14, 643717713); b = gg(b, c, d, a, k[0], 20, -373897302);
      a = gg(a, b, c, d, k[5], 5, -701558691); d = gg(d, a, b, c, k[10], 9, 38016083); c = gg(c, d, a, b, k[15], 14, -660478335); b = gg(b, c, d, a, k[4], 20, -405537848);
      a = gg(a, b, c, d, k[9], 5, 568446438); d = gg(d, a, b, c, k[14], 9, -1019803690); c = gg(c, d, a, b, k[3], 14, -187363961); b = gg(b, c, d, a, k[8], 20, 1163531501);
      a = gg(a, b, c, d, k[13], 5, -1444681467); d = gg(d, a, b, c, k[2], 9, -51403784); c = gg(c, d, a, b, k[7], 14, 1735328473); b = gg(b, c, d, a, k[12], 20, -1926607734);
      a = hh(a, b, c, d, k[5], 4, -378558); d = hh(d, a, b, c, k[8], 11, -2022574463); c = hh(c, d, a, b, k[11], 16, 1839030562); b = hh(b, c, d, a, k[14], 23, -35309556);
      a = hh(a, b, c, d, k[1], 4, -1530992060); d = hh(d, a, b, c, k[4], 11, 1272893353); c = hh(c, d, a, b, k[7], 16, -155497632); b = hh(b, c, d, a, k[10], 23, -1094730640);
      a = hh(a, b, c, d, k[13], 4, 681279174); d = hh(d, a, b, c, k[0], 11, -358537222); c = hh(c, d, a, b, k[3], 16, -722521979); b = hh(b, c, d, a, k[6], 23, 76029189);
      a = hh(a, b, c, d, k[9], 4, -640364487); d = hh(d, a, b, c, k[12], 11, -421815835); c = hh(c, d, a, b, k[15], 16, 530742520); b = hh(b, c, d, a, k[2], 23, -995338651);
      a = ii(a, b, c, d, k[0], 6, -198630844); d = ii(d, a, b, c, k[7], 10, 1126891415); c = ii(c, d, a, b, k[14], 15, -1416354905); b = ii(b, c, d, a, k[5], 21, -57434055);
      a = ii(a, b, c, d, k[12], 6, 1700485571); d = ii(d, a, b, c, k[3], 10, -1894986606); c = ii(c, d, a, b, k[10], 15, -1051523); b = ii(b, c, d, a, k[1], 21, -2054922799);
      a = ii(a, b, c, d, k[8], 6, 1873313359); d = ii(d, a, b, c, k[15], 10, -30611744); c = ii(c, d, a, b, k[6], 15, -1560198380); b = ii(b, c, d, a, k[13], 21, 1309151649);
      a = ii(a, b, c, d, k[4], 6, -145523070); d = ii(d, a, b, c, k[11], 10, -1120210379); c = ii(c, d, a, b, k[2], 15, 718787259); b = ii(b, c, d, a, k[9], 21, -343485551);
      x[0] = add32(a, x[0]); x[1] = add32(b, x[1]); x[2] = add32(c, x[2]); x[3] = add32(d, x[3]);
    }
    const bytes = new TextEncoder().encode(str);
    const n = bytes.length;
    const st = [1732584193, -271733879, -1732584194, 271733878];
    const tail = new Uint8Array(((n + 8) >> 6) * 64 + 64);
    tail.set(bytes);
    tail[n] = 0x80;
    const view = new DataView(tail.buffer);
    view.setUint32(tail.length - 8, (n * 8) >>> 0, true);
    view.setUint32(tail.length - 4, Math.floor((n * 8) / 0x100000000), true);
    for (let i = 0; i < tail.length; i += 64) {
      const k = new Array(16);
      for (let j = 0; j < 16; j++) k[j] = view.getInt32(i + j * 4, true);
      cycle(st, k);
    }
    return st
      .map((v) => {
        let s = "";
        for (let i = 0; i < 4; i++) s += ((v >>> (i * 8)) & 0xff).toString(16).padStart(2, "0");
        return s;
      })
      .join("");
  }

  async function shaDigest(alg, buf) {
    const hash = await crypto.subtle.digest(alg, buf);
    return Array.from(new Uint8Array(hash))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function generateQRMatrix(text) {
    const bytes = new TextEncoder().encode(text || "https://reydev-tools.app/");
    const specs = [
      { v: 1, size: 21, totalCW: 26, dataCW: 19, eccCW: 7 },
      { v: 2, size: 25, totalCW: 44, dataCW: 34, eccCW: 10 },
      { v: 3, size: 29, totalCW: 70, dataCW: 55, eccCW: 15 },
      { v: 4, size: 33, totalCW: 100, dataCW: 80, eccCW: 20 },
    ];
    let spec = specs.find((s) => bytes.length + 2 <= s.dataCW) || specs[specs.length - 1];
    const maxBytes = Math.min(bytes.length, spec.dataCW - 2);

    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
    const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);
    const rsEncode = (data, eccLen) => {
      let poly = [1];
      for (let i = 0; i < eccLen; i++) {
        const next = new Array(poly.length + 1).fill(0);
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], EXP[i]);
        }
        poly = next;
      }
      const res = new Uint8Array(data.length + eccLen);
      res.set(data);
      for (let i = 0; i < data.length; i++) {
        const factor = res[i];
        if (factor !== 0) for (let j = 0; j < poly.length; j++) res[i + j] ^= gfMul(poly[j], factor);
      }
      return res.slice(data.length);
    };

    const bits = [];
    const pushBits = (v, len) => { for (let i = len - 1; i >= 0; i--) bits.push((v >> i) & 1); };
    pushBits(0b0100, 4);
    pushBits(maxBytes, 8);
    for (let i = 0; i < maxBytes; i++) pushBits(bytes[i], 8);
    for (let i = 0; i < 4 && bits.length < spec.dataCW * 8; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    const pads = [0xec, 0x11];
    for (let p = 0; bits.length < spec.dataCW * 8; p++) pushBits(pads[p % 2], 8);

    const dataCW = new Uint8Array(spec.dataCW);
    for (let i = 0; i < spec.dataCW; i++) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i * 8 + j];
      dataCW[i] = b;
    }
    const ecc = rsEncode(dataCW, spec.eccCW);
    const codewords = new Uint8Array(spec.totalCW);
    codewords.set(dataCW);
    codewords.set(ecc, dataCW.length);

    const N = spec.size;
    const mat = Array.from({ length: N }, () => new Int8Array(N).fill(-1));
    const func = Array.from({ length: N }, () => new Uint8Array(N));
    const placeFinder = (r0, c0) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r, cc = c0 + c;
          if (rr < 0 || rr >= N || cc < 0 || cc >= N) continue;
          const dark = (r >= 0 && r <= 6 && (c === 0 || c === 6)) || (c >= 0 && c <= 6 && (r === 0 || r === 6)) || (r >= 2 && r <= 4 && c >= 2 && c <= 4);
          mat[rr][cc] = dark ? 1 : 0;
          func[rr][cc] = 1;
        }
      }
    };
    placeFinder(0, 0);
    placeFinder(0, N - 7);
    placeFinder(N - 7, 0);
    for (let i = 8; i < N - 8; i++) {
      mat[6][i] = i % 2 === 0 ? 1 : 0; func[6][i] = 1;
      mat[i][6] = i % 2 === 0 ? 1 : 0; func[i][6] = 1;
    }
    if (spec.v >= 2) {
      const p = N - 7;
      for (let r = -2; r <= 2; r++) {
        for (let c = -2; c <= 2; c++) {
          mat[p + r][p + c] = Math.max(Math.abs(r), Math.abs(c)) === 2 || (r === 0 && c === 0) ? 1 : 0;
          func[p + r][p + c] = 1;
        }
      }
    }
    mat[4 * spec.v + 9][8] = 1;
    func[4 * spec.v + 9][8] = 1;
    for (let i = 0; i < 9; i++) {
      if (i !== 6) { func[8][i] = 1; func[i][8] = 1; }
    }
    for (let i = N - 8; i < N; i++) { func[8][i] = 1; func[i][8] = 1; }

    const allBits = [];
    for (let i = 0; i < codewords.length; i++) for (let b = 7; b >= 0; b--) allBits.push((codewords[i] >> b) & 1);
    let bitIdx = 0;
    let dir = -1;
    for (let col = N - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let rowStep = 0; rowStep < N; rowStep++) {
        const r = dir === -1 ? N - 1 - rowStep : rowStep;
        for (let cOff = 0; cOff < 2; cOff++) {
          const c = col - cOff;
          if (func[r][c]) continue;
          const bit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
          mat[r][c] = bit ^ ((r + c) % 2 === 0 ? 1 : 0);
        }
      }
      dir *= -1;
    }
    const fmt = 0b111011111000100;
    for (let i = 0; i < 6; i++) { mat[8][i] = (fmt >> (14 - i)) & 1; mat[i][8] = (fmt >> i) & 1; }
    mat[8][7] = (fmt >> 8) & 1; mat[8][8] = (fmt >> 7) & 1; mat[7][8] = (fmt >> 6) & 1;
    for (let i = 0; i < 8; i++) mat[8][N - 1 - i] = (fmt >> i) & 1;
    for (let i = 0; i < 7; i++) mat[N - 1 - i][8] = (fmt >> (14 - i)) & 1;
    return mat;
  }

  function drawQRToCanvas(canvas, text, fg = "#1C1C1E", bg = "#FFFFFF", size = 260) {
    const mat = generateQRMatrix(text);
    const n = mat.length;
    const quiet = 3;
    const cell = Math.floor(size / (n + quiet * 2));
    const dim = cell * (n + quiet * 2);
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, dim, dim);
    ctx.fillStyle = fg;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (mat[r][c] === 1) ctx.fillRect((c + quiet) * cell, (r + quiet) * cell, cell, cell);
      }
    }
  }

  function buildSimplePdfBlob(title, bodyText) {
    const esc = (s) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
    const rawLines = [`${title}`, "", ...bodyText.split(/\r?\n/)];
    const wrapped = [];
    rawLines.forEach((line) => {
      if (!line) { wrapped.push(""); return; }
      for (let i = 0; i < line.length; i += 78) wrapped.push(line.slice(i, i + 78));
    });
    const stream = ["BT", "/F1 11 Tf", "50 760 Td", "15 TL"];
    wrapped.slice(0, 44).forEach((l) => stream.push(`(${esc(l)}) Tj T*`));
    stream.push("ET");
    const content = stream.join("\n");
    const objs = [
      "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
      "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
      "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj",
      `4 0 obj << /Length ${content.length} >> stream\n${content}\nendstream endobj`,
      "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    ];
    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    objs.forEach((o) => {
      offsets.push(pdf.length);
      pdf += o + "\n";
    });
    const xrefStart = pdf.length;
    pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i <= objs.length; i++) pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
    pdf += `trailer << /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
    return new Blob([pdf], { type: "application/pdf" });
  }

  window.__reydev = {
    TOOLS,
    CATEGORIES,
    ICONS,
    STORAGE_KEYS,
    state,
    loadJSON,
    saveJSON,
    escapeHtml,
    showToast,
    copyText,
    downloadBlob,
    formatBytes,
    greeting,
    jamRealtime,
    baterai,
    getIP,
    checkStatus,
    loadBreakingNews,
    applyTheme,
    applyBlur,
    applyFont,
    renderSidebarCategories,
    renderCategoryPills,
    renderHotbar,
    renderTools,
    setView,
    goBack,
    initHistory,
    syncHistory,
    scrollToToolsGrid,
    openTool,
    toggleFavorite,
    toggleHotbarPin,
    openSidebar,
    closeSidebar,
    openCommandPalette,
    closeCommandPalette,
    renderCommandResults,
    generateCryptoPassword,
    md5,
    shaDigest,
    drawQRToCanvas,
    buildSimplePdfBlob,
    renderers: {},
  };
})();


/* ==========================================================================
   PART 2: TOOLS RENDERERS — GENERATOR (25), DOWNLOADER (20), SEARCH (15)
   ========================================================================== */
(function () {
  "use strict";
  const R = window.__reydev;
  const { renderers, escapeHtml, copyText, downloadBlob, showToast, state } = R;

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  /* ------------------------------------------------------------------------
     CATEGORY 1: GENERATOR (25 TOOLS)
     ------------------------------------------------------------------------ */
  /* Fake FF Duo / Solo: the picture (random HD character, nickname drawn in) comes from the NexaDev API. */
  function buildFFCard(ws, isDuo) {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label" for="ff-n1">Nickname${isDuo ? " 1" : ""}</label><input id="ff-n1" class="tool-input" maxlength="24" value="${isDuo ? "hanz" : "Hanx"}"></div>
        ${isDuo ? '<div class="field-group"><label class="field-label" for="ff-n2">Nickname 2</label><input id="ff-n2" class="tool-input" maxlength="24" value="hanzaa"></div>' : ""}
      </div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ff-gen">Buat Gambar</button><button type="button" class="btn btn-glass" id="ff-dl" disabled>Unduh HD</button></div>
      <p class="ff-note">Karakternya diacak dari banyak pilihan. Tekan tombolnya lagi untuk ganti karakter, namanya tetap.</p>
      <div class="result-panel ff-out" id="ff-out" aria-live="polite">Isi nickname lalu tekan "Buat Gambar".</div>`;
    const out = ws.querySelector("#ff-out");
    const gen = ws.querySelector("#ff-gen");
    const dl = ws.querySelector("#ff-dl");
    let blob = null;
    let url = "";
    const run = async () => {
      const n1 = ws.querySelector("#ff-n1").value.trim();
      const n2 = isDuo ? ws.querySelector("#ff-n2").value.trim() : "";
      if (!n1 || (isDuo && !n2)) { showToast("Isi nickname dulu"); return; }
      const qs = new URLSearchParams(isDuo ? { nickname1: n1, nickname2: n2 } : { usn: n1 });
      gen.disabled = true;
      out.innerHTML = '<div><div class="ff-spin"></div>Lagi bikin gambar HD...</div>';
      try {
        const res = await fetch(`https://api.nexadev.my.id/${isDuo ? "fakeffduo" : "fakeff"}/?${qs}`, { cache: "no-store", signal: AbortSignal.timeout(45000) });
        const got = await res.blob();
        if (!res.ok || !got.type.startsWith("image/")) throw new Error("bukan gambar");
        if (url) URL.revokeObjectURL(url);
        blob = got;
        url = URL.createObjectURL(got);
        out.innerHTML = `<img src="${url}" alt="Lobby Free Fire ${isDuo ? "duo" : "solo"} dengan nickname ${escapeHtml(isDuo ? `${n1} dan ${n2}` : n1)}">`;
        dl.disabled = false;
        gen.textContent = "Ganti Karakter";
      } catch {
        out.textContent = "Server gambar FF lagi sibuk atau tidak bisa dihubungi. Coba tekan lagi sebentar lagi.";
      }
      gen.disabled = false;
    };
    gen.onclick = run;
    dl.onclick = () => blob && downloadBlob(blob, `${isDuo ? "ff-duo" : "ff-solo"}-${Date.now()}.jpg`);
    state.activeCleanup = () => { if (url) URL.revokeObjectURL(url); };
  }
  renderers["fake-ff-duo"] = (ws) => buildFFCard(ws, true);
  renderers["fake-ff-solo"] = (ws) => buildFFCard(ws, false);

  renderers["qc-whatsapp"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Nama Pengirim</label><input id="qc-name" class="tool-input" value="ReyDev"></div>
        <div class="field-group"><label class="field-label">Jam</label><input id="qc-time" class="tool-input" value="16.05"></div>
      </div>
      <div class="field-group"><label class="field-label">Isi Pesan Bubble</label><textarea id="qc-msg" class="tool-textarea">Desain Manga Doodle iOS sekarang super halus dan cepat.</textarea></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="qc-gen">Render Stiker</button><button type="button" class="btn btn-glass" id="qc-dl">Unduh PNG</button></div>
      <canvas id="qc-cv" class="tool-canvas-preview" width="600" height="240"></canvas>`;
    const cv = ws.querySelector("#qc-cv");
    const draw = () => {
      const ctx = cv.getContext("2d");
      ctx.clearRect(0, 0, 600, 240);
      ctx.fillStyle = "#E5DDD5";
      ctx.fillRect(0, 0, 600, 240);
      const name = ws.querySelector("#qc-name").value || "User";
      ctx.fillStyle = "#007AFF";
      ctx.beginPath(); ctx.arc(54, 72, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 20px Poppins, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(name.slice(0, 2).toUpperCase(), 54, 79);
      ctx.textAlign = "left";
      ctx.fillStyle = "#FFFFFF";
      drawRoundedRect(ctx, 94, 40, 466, 152, 20);
      ctx.fill();
      ctx.fillStyle = "#007AFF";
      ctx.font = "bold 15px Poppins, sans-serif";
      ctx.fillText(name, 114, 68);
      ctx.fillStyle = "#1C1C1E";
      ctx.font = "16px Poppins, sans-serif";
      const txt = ws.querySelector("#qc-msg").value || "";
      for (let i = 0; i < 3; i++) {
        const slice = txt.slice(i * 42, (i + 1) * 42);
        if (slice) ctx.fillText(slice, 114, 98 + i * 24);
      }
      ctx.fillStyle = "#8E8E93";
      ctx.font = "12px Poppins, sans-serif";
      ctx.fillText(ws.querySelector("#qc-time").value || "16.00", 506, 176);
    };
    draw();
    ws.querySelector("#qc-gen").onclick = draw;
    ws.querySelector("#qc-dl").onclick = () => cv.toBlob((b) => b && downloadBlob(b, "qc-whatsapp.png"));
  };

  renderers["ig-story"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Username IG</label><input id="igs-user" class="tool-input" value="reydev.tools"></div>
        <div class="field-group"><label class="field-label">Tema Warna</label><select id="igs-theme" class="tool-select"><option value="blue">Ocean Liquid Blue</option><option value="pastel">Pastel Rose</option><option value="dark">Midnight Dark</option></select></div>
      </div>
      <div class="field-group"><label class="field-label">Teks Story</label><textarea id="igs-txt" class="tool-textarea">Lagi ngerjain project web baru pakai REYDEV TOOLS.</textarea></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="igs-gen">Buat Story</button><button type="button" class="btn btn-glass" id="igs-dl">Unduh PNG</button></div>
      <canvas id="igs-cv" class="tool-canvas-preview" width="360" height="600"></canvas>`;
    const cv = ws.querySelector("#igs-cv");
    const draw = () => {
      const ctx = cv.getContext("2d");
      const th = ws.querySelector("#igs-theme").value;
      const g = ctx.createLinearGradient(0, 0, 360, 600);
      if (th === "pastel") { g.addColorStop(0, "#DBEAFE"); g.addColorStop(1, "#FCE7F3"); }
      else if (th === "dark") { g.addColorStop(0, "#0F172A"); g.addColorStop(1, "#1E293B"); }
      else { g.addColorStop(0, "#007AFF"); g.addColorStop(1, "#60A5FA"); }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 360, 600);
      ctx.fillStyle = th === "pastel" ? "#1C1C1E" : "#FFFFFF";
      ctx.fillRect(16, 18, 328, 3);
      ctx.font = "bold 15px Poppins, sans-serif";
      ctx.fillText(`@${ws.querySelector("#igs-user").value}`, 20, 48);
      ctx.font = "bold 22px Poppins, sans-serif";
      const txt = ws.querySelector("#igs-txt").value || "";
      for (let i = 0; i < 6; i++) {
        const line = txt.slice(i * 22, (i + 1) * 22);
        if (line) ctx.fillText(line, 28, 240 + i * 32);
      }
    };
    draw();
    ws.querySelector("#igs-gen").onclick = draw;
    ws.querySelector("#igs-dl").onclick = () => cv.toBlob((b) => b && downloadBlob(b, "ig-story-mockup.png"));
  };

  renderers["fake-call"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Nama Penelepon</label><input id="fc-name" class="tool-input" value="Tim REYDEV"></div>
        <div class="field-group"><label class="field-label">Label Status</label><input id="fc-sub" class="tool-input" value="Panggilan Suara HD"></div>
      </div>
      <div class="result-panel" style="text-align:center;padding:28px 16px;">
        <div style="font-size:calc(12px * var(--fs,1));color:var(--ink-muted);margin-bottom:6px;" id="fc-state">Panggilan Masuk...</div>
        <div style="font-size:calc(24px * var(--fs,1));font-weight:700;margin-bottom:4px;" id="fc-display-name">Tim REYDEV</div>
        <div style="font-size:calc(14px * var(--fs,1));color:var(--blue);font-family:var(--font-mono);" id="fc-timer">00:00</div>
        <div class="tool-actions-row" style="justify-content:center;margin-top:18px;">
          <button type="button" class="btn btn-blue" id="fc-accept">Angkat &amp; Bunyi</button>
          <button type="button" class="btn btn-danger" id="fc-end">Tutup</button>
        </div>
      </div>`;
    let iv = null, sec = 0;
    const stop = () => { clearInterval(iv); iv = null; sec = 0; ws.querySelector("#fc-timer").textContent = "00:00"; ws.querySelector("#fc-state").textContent = "Panggilan Berakhir"; };
    ws.querySelector("#fc-accept").onclick = () => {
      ws.querySelector("#fc-display-name").textContent = ws.querySelector("#fc-name").value || "Anonim";
      ws.querySelector("#fc-state").textContent = ws.querySelector("#fc-sub").value || "Terhubung";
      try {
        const ac = new (window.AudioContext || window.webkitAudioContext)();
        const o = ac.createOscillator();
        o.frequency.value = 520; o.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.18);
      } catch { /* noop */ }
      clearInterval(iv);
      sec = 0;
      iv = setInterval(() => {
        sec++;
        const m = String(Math.floor(sec / 60)).padStart(2, "0");
        const s = String(sec % 60).padStart(2, "0");
        ws.querySelector("#fc-timer").textContent = `${m}:${s}`;
      }, 1000);
    };
    ws.querySelector("#fc-end").onclick = stop;
    state.activeCleanup = () => clearInterval(iv);
  };

  renderers["brat-canvas"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Teks Brat</label><textarea id="br-txt" class="tool-textarea">reydev tools super clean</textarea></div>
      <div class="field-group"><label class="field-label">Warna Latar</label><select id="br-bg" class="tool-select"><option value="#8ACE00">Brat Lime (#8ACE00)</option><option value="#FFFFFF">Putih Minimal (#FFFFFF)</option></select></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="br-gen">Buat Stiker</button><button type="button" class="btn btn-glass" id="br-dl">Unduh PNG</button></div>
      <canvas id="br-cv" class="tool-canvas-preview" width="420" height="420"></canvas>`;
    const cv = ws.querySelector("#br-cv");
    const draw = () => {
      const ctx = cv.getContext("2d");
      ctx.fillStyle = ws.querySelector("#br-bg").value;
      ctx.fillRect(0, 0, 420, 420);
      ctx.filter = "blur(0.7px)";
      ctx.fillStyle = "#111111";
      ctx.font = "600 42px Arial Narrow, Arial, sans-serif";
      ctx.textAlign = "center";
      const words = (ws.querySelector("#br-txt").value || "brat").split(/\s+/);
      let line = "", y = 140;
      words.forEach((w) => {
        const test = line ? `${line} ${w}` : w;
        if (ctx.measureText(test).width > 340) {
          ctx.fillText(line, 210, y);
          line = w;
          y += 52;
        } else line = test;
      });
      if (line) ctx.fillText(line, 210, y);
      ctx.filter = "none";
    };
    draw();
    ws.querySelector("#br-gen").onclick = draw;
    ws.querySelector("#br-dl").onclick = () => cv.toBlob((b) => b && downloadBlob(b, "brat-sticker.png"));
  };

  function buildBratVideo(ws, v2) {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Kalimat Animasi Brat ${v2 ? "v2 (Efek Fade)" : ""}</label><input id="bv-txt" class="tool-input" value="reydev tools bikin kerjaan cepat selesai"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="bv-play">Putar Animasi</button><button type="button" class="btn btn-glass" id="bv-rec">Rekam &amp; Unduh WebM</button></div>
      <canvas id="bv-cv" class="tool-canvas-preview" width="400" height="400"></canvas>`;
    const cv = ws.querySelector("#bv-cv");
    let iv = null;
    const play = (record = false) => {
      clearInterval(iv);
      const words = (ws.querySelector("#bv-txt").value || "reydev tools").trim().split(/\s+/);
      let i = 0;
      let recorder = null;
      const chunks = [];
      if (record && typeof MediaRecorder !== "undefined" && cv.captureStream) {
        recorder = new MediaRecorder(cv.captureStream(24));
        recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
        recorder.onstop = () => downloadBlob(new Blob(chunks, { type: "video/webm" }), `brat-${v2 ? "v2" : "v1"}.webm`);
        recorder.start();
      }
      const step = () => {
        const ctx = cv.getContext("2d");
        ctx.fillStyle = v2 && i % 2 === 1 ? "#FFFFFF" : "#8ACE00";
        ctx.fillRect(0, 0, 400, 400);
        ctx.fillStyle = "#111111";
        ctx.font = "700 44px Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(words.slice(0, i + 1).join(" "), 200, 210, 340);
        i++;
        if (i >= words.length) {
          clearInterval(iv);
          if (recorder && recorder.state === "recording") setTimeout(() => recorder.stop(), 450);
        }
      };
      step();
      iv = setInterval(step, 420);
    };
    play(false);
    ws.querySelector("#bv-play").onclick = () => play(false);
    ws.querySelector("#bv-rec").onclick = () => play(true);
    state.activeCleanup = () => clearInterval(iv);
  }
  renderers["brat-video"] = (ws) => buildBratVideo(ws, false);
  renderers["brat-video-v2"] = (ws) => buildBratVideo(ws, true);

  function buildQRUI(ws, customColors) {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Teks / Tautan URL</label><input id="qr-in" class="tool-input" value="https://reydev-tools.app/"></div>
      ${customColors ? '<div class="tool-grid-2"><div class="field-group"><label class="field-label">Warna QR</label><input type="color" id="qr-fg" class="tool-input" value="#1C1C1E" style="height:46px;"></div><div class="field-group"><label class="field-label">Warna Latar</label><input type="color" id="qr-bg" class="tool-input" value="#FFFFFF" style="height:46px;"></div></div>' : ""}
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="qr-gen">Buat QR Code</button><button type="button" class="btn btn-glass" id="qr-dl">Unduh PNG</button></div>
      <canvas id="qr-cv" class="tool-canvas-preview"></canvas>`;
    const cv = ws.querySelector("#qr-cv");
    const draw = () => {
      const fg = customColors ? ws.querySelector("#qr-fg").value : "#1C1C1E";
      const bg = customColors ? ws.querySelector("#qr-bg").value : "#FFFFFF";
      R.drawQRToCanvas(cv, ws.querySelector("#qr-in").value, fg, bg, 260);
    };
    draw();
    ws.querySelector("#qr-gen").onclick = draw;
    ws.querySelector("#qr-dl").onclick = () => cv.toBlob((b) => b && downloadBlob(b, "reydev-qr.png"));
  }
  renderers["to-qr"] = (ws) => buildQRUI(ws, false);
  renderers["qr-generator"] = (ws) => buildQRUI(ws, true);

  renderers["random-anime"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ra-go">Ambil Anime Acak</button></div>
      <div class="result-panel" id="ra-out">Klik tombol di atas untuk mengambil karakter &amp; ilustrasi anime acak.</div>`;
    const run = async () => {
      const out = ws.querySelector("#ra-out");
      out.textContent = "Memuat ilustrasi anime acak...";
      try {
        const res = await fetch("https://api.jikan.moe/v4/random/characters", { signal: AbortSignal.timeout(5000) });
        if (res.ok) {
          const d = await res.json();
          const c = d.data;
          out.innerHTML = `
            <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;">
              <img src="${escapeHtml(c.images?.jpg?.image_url || "")}" alt="${escapeHtml(c.name)}" style="width:120px;border-radius:16px;" referrerpolicy="no-referrer">
              <div><strong>${escapeHtml(c.name)}</strong><p style="font-size:calc(12.5px * var(--fs,1));color:var(--ink-secondary);margin:6px 0 0;">${escapeHtml((c.about || "Karakter anime populer.").slice(0, 220))}...</p></div>
            </div>`;
          return;
        }
      } catch { /* fallback */ }
      out.innerHTML = `<strong>Sora Takahashi (Mode Offline)</strong><p style="margin:6px 0 0;color:var(--ink-secondary);">Karakter ilustrasi hoodie &amp; headphone dari koleksi REYDEV Doodle.</p>`;
    };
    ws.querySelector("#ra-go").onclick = run;
    run();
  };

  renderers["carbon-code"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Potongan Kode</label><textarea id="cc-code" class="tool-textarea">const greet = (name) => {\n  return \`Halo, \${name}!\`;\n};\nconsole.log(greet("REYDEV"));</textarea></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="cc-gen">Render Carbon</button><button type="button" class="btn btn-glass" id="cc-dl">Unduh PNG</button></div>
      <canvas id="cc-cv" class="tool-canvas-preview" width="640" height="320"></canvas>`;
    const cv = ws.querySelector("#cc-cv");
    const draw = () => {
      const ctx = cv.getContext("2d");
      const g = ctx.createLinearGradient(0, 0, 640, 320);
      g.addColorStop(0, "#E0F2FE"); g.addColorStop(1, "#FCE7F3");
      ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 320);
      ctx.fillStyle = "#181C26";
      drawRoundedRect(ctx, 36, 32, 568, 256, 18); ctx.fill();
      ["#FF5F56", "#FFBD2E", "#27C93F"].forEach((col, i) => {
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(62 + i * 20, 56, 6, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#E2E8F0";
      ctx.font = "15px monospace";
      (ws.querySelector("#cc-code").value || "").split(/\r?\n/).slice(0, 8).forEach((ln, idx) => {
        ctx.fillText(ln.slice(0, 56), 56, 98 + idx * 24);
      });
    };
    draw();
    ws.querySelector("#cc-gen").onclick = draw;
    ws.querySelector("#cc-dl").onclick = () => cv.toBlob((b) => b && downloadBlob(b, "carbon-code.png"));
  };

  renderers["quote-card"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Kutipan</label><textarea id="qtc-txt" class="tool-textarea">Konsistensi kecil setiap hari mengalahkan niat besar yang cuma sesekali.</textarea></div>
      <div class="field-group"><label class="field-label">Penulis</label><input id="qtc-auth" class="tool-input" value="REYDEV Notes"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="qtc-gen">Buat Kartu</button><button type="button" class="btn btn-glass" id="qtc-dl">Unduh PNG</button></div>
      <canvas id="qtc-cv" class="tool-canvas-preview" width="600" height="320"></canvas>`;
    const cv = ws.querySelector("#qtc-cv");
    const draw = () => {
      const ctx = cv.getContext("2d");
      const g = ctx.createLinearGradient(0, 0, 600, 320);
      g.addColorStop(0, "#E8F2FF"); g.addColorStop(1, "#FFE8F2");
      ctx.fillStyle = g; ctx.fillRect(0, 0, 600, 320);
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      drawRoundedRect(ctx, 28, 28, 544, 264, 26); ctx.fill();
      ctx.fillStyle = "#1C1C1E";
      ctx.font = "bold 22px Poppins, sans-serif";
      const txt = ws.querySelector("#qtc-txt").value || "";
      for (let i = 0; i < 4; i++) {
        const line = txt.slice(i * 36, (i + 1) * 36);
        if (line) ctx.fillText(line, 56, 108 + i * 34);
      }
      ctx.fillStyle = "#007AFF";
      ctx.font = "600 15px Poppins, sans-serif";
      ctx.fillText(`— ${ws.querySelector("#qtc-auth").value}`, 56, 256);
    };
    draw();
    ws.querySelector("#qtc-gen").onclick = draw;
    ws.querySelector("#qtc-dl").onclick = () => cv.toBlob((b) => b && downloadBlob(b, "quote-card.png"));
  };

  renderers["fake-tweet"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Nama Tampilan</label><input id="ft-name" class="tool-input" value="ReyDev"></div>
        <div class="field-group"><label class="field-label">Handle (@)</label><input id="ft-user" class="tool-input" value="@reydev_id"></div>
      </div>
      <div class="field-group"><label class="field-label">Isi Postingan</label><textarea id="ft-msg" class="tool-textarea">Hari ini resmi pakai REYDEV TOOLS v3.0 — 109 fitur dalam satu panel Manga Doodle.</textarea></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ft-gen">Render Tweet</button><button type="button" class="btn btn-glass" id="ft-dl">Unduh PNG</button></div>
      <canvas id="ft-cv" class="tool-canvas-preview" width="600" height="280"></canvas>`;
    const cv = ws.querySelector("#ft-cv");
    const draw = () => {
      const ctx = cv.getContext("2d");
      ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, 600, 280);
      ctx.fillStyle = "#007AFF"; ctx.beginPath(); ctx.arc(54, 58, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1C1C1E"; ctx.font = "bold 17px Poppins, sans-serif";
      ctx.fillText(ws.querySelector("#ft-name").value, 90, 54);
      ctx.fillStyle = "#64748B"; ctx.font = "14px Poppins, sans-serif";
      ctx.fillText(ws.querySelector("#ft-user").value, 90, 74);
      ctx.fillStyle = "#1C1C1E"; ctx.font = "18px Poppins, sans-serif";
      const txt = ws.querySelector("#ft-msg").value || "";
      for (let i = 0; i < 4; i++) {
        const ln = txt.slice(i * 44, (i + 1) * 44);
        if (ln) ctx.fillText(ln, 32, 122 + i * 28);
      }
      ctx.fillStyle = "#64748B"; ctx.font = "13px Poppins, sans-serif";
      ctx.fillText("16.03 · 3 Des 2026 · 1.2K Reposts · 9.4K Likes", 32, 248);
    };
    draw();
    ws.querySelector("#ft-gen").onclick = draw;
    ws.querySelector("#ft-dl").onclick = () => cv.toBlob((b) => b && downloadBlob(b, "fake-tweet.png"));
  };

  renderers["github-repo-card"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Repository GitHub (owner/repo)</label><input id="ghr-in" class="tool-input" value="vitejs/vite"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ghr-go">Render Repo Card</button><button type="button" class="btn btn-glass" id="ghr-dl">Unduh PNG</button></div>
      <canvas id="ghr-cv" class="tool-canvas-preview" width="600" height="220"></canvas>`;
    const cv = ws.querySelector("#ghr-cv");
    const render = async () => {
      const repo = ws.querySelector("#ghr-in").value.trim() || "vitejs/vite";
      let info = { full_name: repo, description: "Next generation frontend tooling.", stargazers_count: 72000, forks_count: 6500, language: "TypeScript" };
      try {
        const res = await fetch(`https://api.github.com/repos/${repo}`, { signal: AbortSignal.timeout(4500) });
        if (res.ok) info = await res.json();
      } catch { /* fallback */ }
      const ctx = cv.getContext("2d");
      ctx.fillStyle = "#0F172A"; ctx.fillRect(0, 0, 600, 220);
      ctx.fillStyle = "#38BDF8"; ctx.font = "bold 20px Poppins, sans-serif";
      ctx.fillText(info.full_name || repo, 32, 56);
      ctx.fillStyle = "#CBD5E1"; ctx.font = "14px Poppins, sans-serif";
      ctx.fillText((info.description || "GitHub Repository").slice(0, 66), 32, 98);
      ctx.fillStyle = "#F8FAFC"; ctx.font = "bold 15px monospace";
      ctx.fillText(`Stars: ${info.stargazers_count ?? 0}   Forks: ${info.forks_count ?? 0}   Lang: ${info.language || "-"}`, 32, 168);
    };
    render();
    ws.querySelector("#ghr-go").onclick = render;
    ws.querySelector("#ghr-dl").onclick = () => cv.toBlob((b) => b && downloadBlob(b, "github-repo.png"));
  };

  renderers["ai-text-to-image"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Prompt Gambar</label><input id="tti-in" class="tool-input" value="minimalist pastel liquid glass desk setup, soft blue aesthetic"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="tti-go">Generate Gambar</button></div>
      <div class="result-panel" id="tti-out" style="text-align:center;">Masukkan prompt lalu klik Generate Gambar.</div>`;
    ws.querySelector("#tti-go").onclick = () => {
      const p = ws.querySelector("#tti-in").value.trim();
      if (!p) return;
      const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(p)}?width=640&height=640&nologo=true`;
      ws.querySelector("#tti-out").innerHTML = `<img src="${url}" alt="${escapeHtml(p)}" style="max-width:100%;border-radius:18px;" referrerpolicy="no-referrer"><div class="tool-actions-row" style="justify-content:center;"><a href="${url}" target="_blank" rel="noopener noreferrer" class="btn btn-glass">Buka Gambar Full</a></div>`;
    };
  };

  renderers["password-generator"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Panjang (<span id="pg-lv">16</span>)</label><input type="range" id="pg-len" min="8" max="64" value="16" class="tool-input"></div>
        <div class="field-group"><label class="field-label">Karakter</label><div style="display:flex;gap:12px;flex-wrap:wrap;padding-top:8px;"><label><input type="checkbox" id="pg-up" checked> A-Z</label><label><input type="checkbox" id="pg-num" checked> 0-9</label><label><input type="checkbox" id="pg-sym" checked> Simbol</label></div></div>
      </div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="pg-gen">Generate Sandi</button><button type="button" class="btn btn-glass" id="pg-cp">Salin</button></div>
      <div class="result-panel" style="font-family:var(--font-mono);font-size:calc(17px * var(--fs,1));" id="pg-out"></div>`;
    const run = () => {
      ws.querySelector("#pg-lv").textContent = ws.querySelector("#pg-len").value;
      ws.querySelector("#pg-out").textContent = R.generateCryptoPassword(Number(ws.querySelector("#pg-len").value), ws.querySelector("#pg-up").checked, true, ws.querySelector("#pg-num").checked, ws.querySelector("#pg-sym").checked);
    };
    run();
    ws.querySelector("#pg-gen").onclick = run;
    ws.querySelector("#pg-len").oninput = run;
    ws.querySelector("#pg-cp").onclick = () => copyText(ws.querySelector("#pg-out").textContent);
  };

  renderers["uuid-generator"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Jumlah UUID</label><input type="number" id="ug-c" class="tool-input" value="5" min="1" max="50"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ug-go">Generate</button><button type="button" class="btn btn-glass" id="ug-cp">Salin</button></div>
      <textarea id="ug-out" class="tool-textarea" style="font-family:var(--font-mono);" readonly></textarea>`;
    const gen = () => {
      const n = Math.min(50, Math.max(1, Number(ws.querySelector("#ug-c").value) || 5));
      const list = Array.from({ length: n }, () => (crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => ((c === "x" ? (Math.random() * 16) | 0 : ((Math.random() * 4) | 8)).toString(16)))));
      ws.querySelector("#ug-out").value = list.join("\n");
    };
    gen();
    ws.querySelector("#ug-go").onclick = gen;
    ws.querySelector("#ug-cp").onclick = () => copyText(ws.querySelector("#ug-out").value);
  };

  renderers["lorem-ipsum"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Jumlah Paragraf</label><input type="number" id="li-n" class="tool-input" value="3" min="1" max="15"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="li-go">Buat Lorem Ipsum</button><button type="button" class="btn btn-glass" id="li-cp">Salin</button></div>
      <textarea id="li-out" class="tool-textarea" readonly></textarea>`;
    const gen = () => {
      const p = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";
      const n = Math.min(15, Math.max(1, Number(ws.querySelector("#li-n").value) || 3));
      ws.querySelector("#li-out").value = Array.from({ length: n }, () => p).join("\n\n");
    };
    gen();
    ws.querySelector("#li-go").onclick = gen;
    ws.querySelector("#li-cp").onclick = () => copyText(ws.querySelector("#li-out").value);
  };

  renderers["username-generator"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Kata Dasar</label><input id="un-base" class="tool-input" value="reydev"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="un-go">Buat Ide Username</button></div>
      <div class="result-panel" id="un-out" style="white-space:pre-line;font-family:var(--font-mono);"></div>`;
    const run = () => {
      const b = (ws.querySelector("#un-base").value.trim() || "rey").toLowerCase().replace(/\s+/g, "");
      const sfx = ["_id", ".dev", "hq", "_studio", "99", ".ui", "_core", "x"];
      ws.querySelector("#un-out").textContent = sfx.map((s) => `${b}${s}`).join("\n");
    };
    run();
    ws.querySelector("#un-go").onclick = run;
  };

  renderers["fake-data"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Jumlah Record JSON</label><input type="number" id="fd-n" class="tool-input" value="4" min="1" max="25"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="fd-go">Generate JSON</button><button type="button" class="btn btn-glass" id="fd-cp">Salin</button></div>
      <textarea id="fd-out" class="tool-textarea" style="font-family:var(--font-mono);" readonly></textarea>`;
    const names = ["Reyhan Pratama", "Nadia Putri", "Sora Wijaya", "Alya Kusuma", "Dimas Aditya"];
    const cities = ["Jakarta", "Bandar Lampung", "Bandung", "Surabaya", "Yogyakarta"];
    const gen = () => {
      const n = Math.min(25, Math.max(1, Number(ws.querySelector("#fd-n").value) || 4));
      const arr = Array.from({ length: n }, (_, i) => {
        const name = names[i % names.length];
        return { id: i + 1, name, email: `${name.toLowerCase().replace(/\s+/g, ".")}@example.id`, city: cities[i % cities.length] };
      });
      ws.querySelector("#fd-out").value = JSON.stringify(arr, null, 2);
    };
    gen();
    ws.querySelector("#fd-go").onclick = gen;
    ws.querySelector("#fd-cp").onclick = () => copyText(ws.querySelector("#fd-out").value);
  };

  renderers["bio-generator"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Peran</label><input id="bg-role" class="tool-input" value="Frontend Developer"></div>
        <div class="field-group"><label class="field-label">Minat</label><input id="bg-int" class="tool-input" value="UI Design &amp; AI"></div>
      </div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="bg-go">Buat Bio</button></div>
      <textarea id="bg-out" class="tool-textarea" readonly></textarea>`;
    const gen = () => {
      const r = ws.querySelector("#bg-role").value, i = ws.querySelector("#bg-int").value;
      ws.querySelector("#bg-out").value = `1. ${r} · Eksplorasi ${i} setiap hari.\n2. Membangun produk digital yang cepat & rapi | Fokus di ${i}.\n3. ${r} — suka hal minimalis, kopi, dan ${i}.`;
    };
    gen();
    ws.querySelector("#bg-go").onclick = gen;
  };

  renderers["hashtag-generator"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Topik Konten</label><input id="hg-top" class="tool-input" value="desain web"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="hg-go">Buat Tagar</button><button type="button" class="btn btn-glass" id="hg-cp">Salin</button></div>
      <div class="result-panel" id="hg-out"></div>`;
    const run = () => {
      const k = (ws.querySelector("#hg-top").value || "kreatif").toLowerCase().replace(/[^a-z0-9]/g, "");
      ws.querySelector("#hg-out").textContent = [`#${k}`, `#${k}indonesia`, `#tips${k}`, `#inspirasi${k}`, `#kreator`, `#teknologi`, `#reydevtools`].join(" ");
    };
    run();
    ws.querySelector("#hg-go").onclick = run;
    ws.querySelector("#hg-cp").onclick = () => copyText(ws.querySelector("#hg-out").textContent);
  };

  renderers["captcha-generator"] = (ws) => {
    ws.innerHTML = `
      <canvas id="cap-cv" class="tool-canvas-preview" width="240" height="72" style="margin:0 0 12px;"></canvas>
      <div class="field-group"><label class="field-label">Ketik Kode di Atas</label><input id="cap-in" class="tool-input" placeholder="Masukkan 6 karakter..."></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="cap-chk">Verifikasi</button><button type="button" class="btn btn-glass" id="cap-new">Acak Ulang</button></div>
      <div class="result-panel" id="cap-res">Menunggu verifikasi...</div>`;
    let code = "";
    const draw = () => {
      const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      code = Array.from({ length: 6 }, () => chars[(Math.random() * chars.length) | 0]).join("");
      const ctx = ws.querySelector("#cap-cv").getContext("2d");
      ctx.fillStyle = "#F2F4F8"; ctx.fillRect(0, 0, 240, 72);
      ctx.strokeStyle = "#93C5FD";
      for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(Math.random() * 240, Math.random() * 72); ctx.lineTo(Math.random() * 240, Math.random() * 72); ctx.stroke(); }
      ctx.fillStyle = "#1C1C1E"; ctx.font = "bold 28px monospace";
      code.split("").forEach((c, idx) => ctx.fillText(c, 22 + idx * 34, 46));
    };
    draw();
    ws.querySelector("#cap-new").onclick = draw;
    ws.querySelector("#cap-chk").onclick = () => {
      const ok = ws.querySelector("#cap-in").value.trim().toUpperCase() === code;
      ws.querySelector("#cap-res").textContent = ok ? "Cocok! Verifikasi berhasil." : `Belum cocok (kode aktif: ${code})`;
    };
  };

  renderers["svg-blob-generator"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Warna Blob</label><input type="color" id="sb-col" class="tool-input" value="#007AFF" style="height:46px;"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="sb-go">Acak Bentuk</button><button type="button" class="btn btn-glass" id="sb-cp">Salin SVG</button></div>
      <div id="sb-prev" style="text-align:center;"></div>
      <textarea id="sb-out" class="tool-textarea" style="font-family:var(--font-mono);" readonly></textarea>`;
    const gen = () => {
      const col = ws.querySelector("#sb-col").value;
      const r = (a, b) => Math.round(a + Math.random() * (b - a));
      const d = `M${r(40,65)},${r(10,30)} C${r(75,95)},${r(15,40)} ${r(80,98)},${r(65,90)} ${r(45,65)},${r(75,92)} C${r(15,35)},${r(85,95)} ${r(5,25)},${r(45,65)} ${r(12,28)},${r(25,40)} Z`;
      const svg = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="${d}" fill="${col}"/></svg>`;
      ws.querySelector("#sb-prev").innerHTML = `<div style="width:150px;margin:0 auto;">${svg}</div>`;
      ws.querySelector("#sb-out").value = svg;
    };
    gen();
    ws.querySelector("#sb-go").onclick = gen;
    ws.querySelector("#sb-cp").onclick = () => copyText(ws.querySelector("#sb-out").value);
  };

  /* ------------------------------------------------------------------------
     CATEGORY 2: DOWNLOADER (20 TOOLS)
     ------------------------------------------------------------------------ */
  function extractYtId(url) {
    const m = (url || "").match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : "";
  }

  renderers["tiktok-downloader"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Tautan Video TikTok</label><input id="tt-url" class="tool-input" placeholder="https://www.tiktok.com/@username/video/..."></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="tt-go">Ambil Video</button></div>
      <div class="result-panel" id="tt-out">Tempel tautan video TikTok lalu klik Ambil Video.</div>`;
    ws.querySelector("#tt-go").onclick = async () => {
      const url = ws.querySelector("#tt-url").value.trim();
      if (!url) return showToast("Masukkan tautan TikTok");
      const out = ws.querySelector("#tt-out");
      out.textContent = "Memeriksa tautan TikTok...";
      try {
        const res = await fetch(`https://www.tikwm.com/api/?url=${encodeURIComponent(url)}`, { signal: AbortSignal.timeout(6000) });
        if (res.ok) {
          const d = await res.json();
          if (d && d.data && d.data.play) {
            out.innerHTML = `<strong>${escapeHtml(d.data.title || "Video TikTok")}</strong><div class="tool-actions-row"><a href="${escapeHtml(d.data.play)}" target="_blank" rel="noopener noreferrer" class="btn btn-blue">Unduh Video (No Watermark)</a>${d.data.music ? `<a href="${escapeHtml(d.data.music)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass">Audio MP3</a>` : ""}</div>`;
            return;
          }
        }
      } catch { /* fallback */ }
      try {
        const oe = await fetch(`https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`);
        if (oe.ok) {
          const d = await oe.json();
          out.innerHTML = `<strong>${escapeHtml(d.title || "Postingan TikTok")}</strong><p>Kreator: ${escapeHtml(d.author_name || "-")}</p>`;
          return;
        }
      } catch { /* next */ }
      out.textContent = `Tautan terbaca (${url}). Beberapa video privat atau limit jaringan memblokir akses langsung dari browser.`;
    };
  };

  renderers["yt-thumbnail"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Tautan / ID YouTube</label><input id="ytt-url" class="tool-input" value="https://www.youtube.com/watch?v=dQw4w9WgXcQ"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ytt-go">Ambil Thumbnail</button></div>
      <div class="result-panel" id="ytt-out"></div>`;
    const run = () => {
      const id = extractYtId(ws.querySelector("#ytt-url").value) || "dQw4w9WgXcQ";
      const maxUrl = `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
      const hqUrl = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
      ws.querySelector("#ytt-out").innerHTML = `<img src="${hqUrl}" alt="Thumbnail ${id}" style="width:100%;max-width:440px;border-radius:16px;display:block;" referrerpolicy="no-referrer"><div class="tool-actions-row"><a href="${maxUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-blue">Buka HD MaxRes</a><a href="${hqUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-glass">Buka HQ</a></div>`;
    };
    run();
    ws.querySelector("#ytt-go").onclick = run;
  };

  renderers["yt-mp4-mp3"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Tautan Video YouTube</label><input id="ytm-url" class="tool-input" placeholder="https://www.youtube.com/watch?v=..."></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ytm-go">Proses Tautan</button></div>
      <div class="result-panel" id="ytm-out">Masukkan tautan YouTube untuk inspeksi video &amp; thumbnail.</div>`;
    ws.querySelector("#ytm-go").onclick = () => {
      const url = ws.querySelector("#ytm-url").value.trim();
      const id = extractYtId(url);
      if (!id) return (ws.querySelector("#ytm-out").textContent = "ID video YouTube tidak terdeteksi. Pastikan format URL valid.");
      ws.querySelector("#ytm-out").innerHTML = `<strong>Video ID: ${escapeHtml(id)}</strong><div style="margin-top:10px;"><iframe width="100%" height="240" style="border:0;border-radius:14px;" src="https://www.youtube.com/embed/${escapeHtml(id)}" allowfullscreen></iframe></div>`;
    };
  };

  function buildAudioSearchPlayer(ws, title, defaultQuery) {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">${escapeHtml(title)}</label><input id="ap-q" class="tool-input" value="${escapeHtml(defaultQuery)}"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ap-go">Cari &amp; Putar Audio</button></div>
      <div class="result-panel" id="ap-out">Klik Cari untuk memutar pratinjau audio track.</div>`;
    const run = async () => {
      const q = ws.querySelector("#ap-q").value.trim();
      const out = ws.querySelector("#ap-out");
      out.textContent = "Mencari katalog lagu...";
      try {
        const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&limit=5`, { signal: AbortSignal.timeout(5000) });
        if (res.ok) {
          const d = await res.json();
          if (d.results && d.results.length) {
            out.innerHTML = d.results
              .map((r) => `<div style="padding:10px 0;border-bottom:1px solid var(--hairline);"><strong>${escapeHtml(r.trackName)}</strong> — ${escapeHtml(r.artistName)}<br>${r.previewUrl ? `<audio controls src="${escapeHtml(r.previewUrl)}" style="width:100%;margin-top:6px;"></audio>` : ""}</div>`)
              .join("");
            return;
          }
        }
      } catch { /* fallback */ }
      out.textContent = "Tidak dapat menjangkau katalog audio saat ini. Periksa koneksi internet Anda.";
    };
    ws.querySelector("#ap-go").onclick = run;
  }
  renderers["yt-play-audio"] = (ws) => buildAudioSearchPlayer(ws, "Judul Lagu / Artis", "Tulus Hati Hati di Jalan");
  renderers["spotify-search"] = (ws) => buildAudioSearchPlayer(ws, "Cari Track Spotify / Artis", "Hindia Evaluasi");
  renderers["apple-music"] = (ws) => buildAudioSearchPlayer(ws, "Cari Lagu Apple Music", "Bernadya Satu Bulan");

  renderers["quran-full-audio"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Pilih Surah (1–114)</label><input type="number" id="qfa-num" class="tool-input" value="1" min="1" max="114"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="qfa-go">Muat Audio Surah</button></div>
      <div class="result-panel" id="qfa-out">Klik Muat Audio Surah untuk mendengarkan murottal resmi.</div>`;
    const run = async () => {
      const n = Math.min(114, Math.max(1, Number(ws.querySelector("#qfa-num").value) || 1));
      const out = ws.querySelector("#qfa-out");
      out.textContent = "Memuat surah...";
      try {
        const res = await fetch(`https://equran.id/api/v2/surat/${n}`, { signal: AbortSignal.timeout(5000) });
        if (res.ok) {
          const d = await res.json();
          const s = d.data;
          const audioUrl = s.audioFull?.["05"] || s.audioFull?.["01"] || "";
          out.innerHTML = `<strong>${escapeHtml(s.namaLatin)} (${escapeHtml(s.nama)})</strong><p style="margin:4px 0 8px;color:var(--ink-secondary);">${escapeHtml(s.arti)} · ${s.jumlahAyat} Ayat</p>${audioUrl ? `<audio controls src="${escapeHtml(audioUrl)}" style="width:100%;"></audio>` : ""}`;
          return;
        }
      } catch { /* fallback */ }
      out.textContent = "Gagal memuat audio murottal. Periksa koneksi internet Anda.";
    };
    ws.querySelector("#qfa-go").onclick = run;
  };

  function buildLinkInspectorTool(ws, platform, placeholder) {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Tautan ${escapeHtml(platform)}</label><input id="dl-u" class="tool-input" placeholder="${escapeHtml(placeholder)}"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="dl-go">Periksa Tautan</button><button type="button" class="btn btn-glass" id="dl-cp">Salin Info</button></div>
      <div class="result-panel" id="dl-out">Tempel tautan ${escapeHtml(platform)} untuk inspeksi metadata &amp; tautan langsung.</div>`;
    ws.querySelector("#dl-go").onclick = () => {
      const raw = ws.querySelector("#dl-u").value.trim();
      if (!raw) return showToast("Masukkan URL terlebih dahulu");
      try {
        const u = new URL(raw);
        ws.querySelector("#dl-out").innerHTML = `<strong>Platform:</strong> ${escapeHtml(platform)}<br><strong>Host:</strong> ${escapeHtml(u.hostname)}<br><strong>Path:</strong> ${escapeHtml(u.pathname)}<div class="tool-actions-row"><a href="${escapeHtml(u.href)}" target="_blank" rel="noopener noreferrer" class="btn btn-blue">Buka Media Asli</a></div>`;
      } catch {
        ws.querySelector("#dl-out").textContent = "Format URL tidak valid. Sertakan https:// di depan tautan.";
      }
    };
    ws.querySelector("#dl-cp").onclick = () => copyText(ws.querySelector("#dl-u").value);
  }
  renderers["ig-reels"] = (ws) => buildLinkInspectorTool(ws, "Instagram Reels", "https://www.instagram.com/reel/...");
  renderers["ig-all-post"] = (ws) => buildLinkInspectorTool(ws, "Instagram Post", "https://www.instagram.com/p/...");
  renderers["spotify-track"] = (ws) => buildLinkInspectorTool(ws, "Spotify Track", "https://open.spotify.com/track/...");
  renderers["mediafire-dl"] = (ws) => buildLinkInspectorTool(ws, "MediaFire", "https://www.mediafire.com/file/...");
  renderers["pinterest-pin"] = (ws) => buildLinkInspectorTool(ws, "Pinterest Pin", "https://www.pinterest.com/pin/...");
  renderers["aio-downloader"] = (ws) => buildLinkInspectorTool(ws, "All-in-One URL", "https://...");
  renderers["fb-downloader"] = (ws) => buildLinkInspectorTool(ws, "Facebook Video", "https://www.facebook.com/watch/...");
  renderers["x-video-dl"] = (ws) => buildLinkInspectorTool(ws, "Twitter / X", "https://x.com/user/status/...");
  renderers["soundcloud-dl"] = (ws) => buildLinkInspectorTool(ws, "SoundCloud", "https://soundcloud.com/...");
  renderers["threads-dl"] = (ws) => buildLinkInspectorTool(ws, "Threads", "https://www.threads.net/...");
  renderers["capcut-template"] = (ws) => buildLinkInspectorTool(ws, "CapCut Template", "https://www.capcut.com/t/...");
  renderers["bilibili-dl"] = (ws) => buildLinkInspectorTool(ws, "Bilibili", "https://www.bilibili.tv/...");
  renderers["terabox-dl"] = (ws) => buildLinkInspectorTool(ws, "Terabox", "https://terabox.com/s/...");

  /* ------------------------------------------------------------------------
     CATEGORY 3: SEARCH (15 TOOLS)
     ------------------------------------------------------------------------ */
  function buildAnimeJikanTool(ws, mode) {
    const label = mode === "popular" ? "Filter / Halaman" : mode === "manga" ? "Judul Manga / Novel" : "Judul Anime";
    ws.innerHTML = `
      ${mode === "popular" ? "" : `<div class="field-group"><label class="field-label">${label}</label><input id="jk-q" class="tool-input" value="${mode === "manga" ? "Solo Leveling" : "Frieren"}"></div>`}
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="jk-go">${mode === "popular" ? "Muat Top Anime" : "Cari Sekarang"}</button></div>
      <div class="result-panel" id="jk-out">Memuat data...</div>`;
    const run = async () => {
      const out = ws.querySelector("#jk-out");
      out.textContent = "Menghubungi katalog anime...";
      const q = ws.querySelector("#jk-q")?.value.trim() || "Frieren";
      const ep = mode === "popular" ? "https://api.jikan.moe/v4/top/anime?limit=6" : mode === "manga" ? `https://api.jikan.moe/v4/manga?q=${encodeURIComponent(q)}&limit=5` : `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(q)}&limit=5`;
      try {
        const res = await fetch(ep, { signal: AbortSignal.timeout(5500) });
        if (res.ok) {
          const d = await res.json();
          if (d.data && d.data.length) {
            out.innerHTML = d.data
              .map((it) => `<div style="display:flex;gap:12px;padding:8px 0;border-bottom:1px solid var(--hairline);"><img src="${escapeHtml(it.images?.jpg?.image_url || "")}" alt="${escapeHtml(it.title)}" style="width:52px;height:72px;object-fit:cover;border-radius:10px;" referrerpolicy="no-referrer"><div><strong>${escapeHtml(it.title)}</strong><div style="font-size:calc(12px * var(--fs,1));color:var(--ink-muted);">Skor: ${it.score || "-"} · ${it.episodes || it.chapters || "?"} ep/ch</div></div></div>`)
              .join("");
            return;
          }
        }
      } catch { /* fallback */ }
      out.textContent = "Katalog offline saat ini. Coba lagi saat koneksi internet aktif.";
    };
    ws.querySelector("#jk-go").onclick = run;
    run();
  }
  renderers["anime-populer"] = (ws) => buildAnimeJikanTool(ws, "popular");
  renderers["cari-info-anime"] = (ws) => buildAnimeJikanTool(ws, "anime");
  renderers["cari-manga-novel"] = (ws) => buildAnimeJikanTool(ws, "manga");

  renderers["github-user-search"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Username GitHub</label><input id="ghu-q" class="tool-input" value="torvalds"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ghu-go">Cari Profil</button></div>
      <div class="result-panel" id="ghu-out"></div>`;
    const run = async () => {
      const u = ws.querySelector("#ghu-q").value.trim() || "torvalds";
      const out = ws.querySelector("#ghu-out");
      out.textContent = "Mencari GitHub...";
      try {
        const res = await fetch(`https://api.github.com/users/${encodeURIComponent(u)}`, { signal: AbortSignal.timeout(4500) });
        if (res.ok) {
          const d = await res.json();
          out.innerHTML = `<div style="display:flex;gap:14px;align-items:center;"><img src="${escapeHtml(d.avatar_url)}" alt="${escapeHtml(d.login)}" style="width:64px;height:64px;border-radius:50%;" referrerpolicy="no-referrer"><div><strong>${escapeHtml(d.name || d.login)}</strong> (@${escapeHtml(d.login)})<div style="font-size:calc(12.5px * var(--fs,1));color:var(--ink-secondary);">${escapeHtml(d.bio || "-")}</div><div style="font-size:calc(12px * var(--fs,1));color:var(--blue);margin-top:4px;">Repos: ${d.public_repos} · Followers: ${d.followers}</div></div></div>`;
          return;
        }
      } catch { /* fallback */ }
      out.textContent = "Profil GitHub tidak ditemukan atau koneksi dibatasi.";
    };
    run();
    ws.querySelector("#ghu-go").onclick = run;
  };

  renderers["npm-search"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Nama Paket NPM</label><input id="npm-q" class="tool-input" value="axios"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="npm-go">Cari di Registry</button></div>
      <div class="result-panel" id="npm-out"></div>`;
    const run = async () => {
      const q = ws.querySelector("#npm-q").value.trim() || "axios";
      const out = ws.querySelector("#npm-out");
      out.textContent = "Mencari NPM Registry...";
      try {
        const res = await fetch(`https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(q)}&size=5`, { signal: AbortSignal.timeout(5000) });
        if (res.ok) {
          const d = await res.json();
          out.innerHTML = d.objects.map((o) => `<div style="padding:8px 0;border-bottom:1px solid var(--hairline);"><strong>${escapeHtml(o.package.name)}</strong> <span style="font-size:calc(12px * var(--fs,1));color:var(--blue);">v${escapeHtml(o.package.version)}</span><div style="font-size:calc(12px * var(--fs,1));color:var(--ink-muted);">${escapeHtml(o.package.description || "-")}</div></div>`).join("");
          return;
        }
      } catch { /* fallback */ }
      out.textContent = "Gagal menghubungi NPM Registry.";
    };
    run();
    ws.querySelector("#npm-go").onclick = run;
  };

  renderers["wikipedia-search"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Topik Wikipedia Indonesia</label><input id="wk-q" class="tool-input" value="Indonesia"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="wk-go">Cari Artikel</button></div>
      <div class="result-panel" id="wk-out"></div>`;
    const run = async () => {
      const q = ws.querySelector("#wk-q").value.trim() || "Indonesia";
      const out = ws.querySelector("#wk-out");
      out.textContent = "Memuat Wikipedia...";
      try {
        const res = await fetch(`https://id.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(5000) });
        if (res.ok) {
          const d = await res.json();
          out.innerHTML = `<strong>${escapeHtml(d.title)}</strong><p style="margin:6px 0 0;">${escapeHtml(d.extract || "Tidak ada ringkasan.")}</p>`;
          return;
        }
      } catch { /* fallback */ }
      out.textContent = "Artikel Wikipedia tidak ditemukan.";
    };
    run();
    ws.querySelector("#wk-go").onclick = run;
  };

  renderers["country-search"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Nama Negara (English)</label><input id="cs-q" class="tool-input" value="Indonesia"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="cs-go">Cari Negara</button></div>
      <div class="result-panel" id="cs-out"></div>`;
    const run = async () => {
      const q = ws.querySelector("#cs-q").value.trim() || "Indonesia";
      const out = ws.querySelector("#cs-out");
      out.textContent = "Memuat data negara...";
      try {
        const res = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(5000) });
        if (res.ok) {
          const d = await res.json();
          const c = d[0];
          out.innerHTML = `<strong>${escapeHtml(c.name.common)}</strong> (${escapeHtml(c.region)})<br>Ibu Kota: ${escapeHtml((c.capital || ["-"])[0])}<br>Populasi: ${Number(c.population).toLocaleString("id-ID")}`;
          return;
        }
      } catch { /* fallback */ }
      out.textContent = "Data negara tidak ditemukan.";
    };
    run();
    ws.querySelector("#cs-go").onclick = run;
  };

  function buildLyricsSearch(ws, label) {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Artis</label><input id="ly-art" class="tool-input" value="Coldplay"></div>
        <div class="field-group"><label class="field-label">${escapeHtml(label)}</label><input id="ly-ttl" class="tool-input" value="Yellow"></div>
      </div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ly-go">Cari Lirik</button></div>
      <div class="result-panel" id="ly-out" style="white-space:pre-line;"></div>`;
    ws.querySelector("#ly-go").onclick = async () => {
      const a = ws.querySelector("#ly-art").value.trim(), t = ws.querySelector("#ly-ttl").value.trim();
      const out = ws.querySelector("#ly-out");
      out.textContent = "Mencari lirik...";
      try {
        const res = await fetch(`https://api.lyrics.ovh/v1/${encodeURIComponent(a)}/${encodeURIComponent(t)}`, { signal: AbortSignal.timeout(5500) });
        if (res.ok) {
          const d = await res.json();
          if (d.lyrics) { out.textContent = d.lyrics; return; }
        }
      } catch { /* fallback */ }
      out.textContent = `Lirik untuk "${t}" oleh ${a} tidak ditemukan atau server lirik sedang sibuk.`;
    };
  }
  renderers["lirik-lagu"] = (ws) => buildLyricsSearch(ws, "Judul Lagu");
  renderers["lirik-lengkap"] = (ws) => buildLyricsSearch(ws, "Judul Lagu Lengkap");
  renderers["itunes-music-search"] = (ws) => buildAudioSearchPlayer(ws, "Cari Lagu / Artis", "Nadin Amizah Bertaut");

  renderers["kbbi-search"] = (ws) => {
    const dict = {
      algoritma: "(n) Prosedur sistematis untuk memecahkan masalah dalam langkah terhingga.",
      efisien: "(a) Tepat atau sesuai untuk mengerjakan sesuatu dengan tidak membuang waktu, tenaga, atau biaya.",
      kolaborasi: "(n) Kerja sama untuk membuat sesuatu.",
      inovasi: "(n) Pemasukan atau pengenalan hal-hal yang baru; pembaruan.",
      utilitas: "(n) Manfaat atau kegunaan suatu alat atau layanan.",
    };
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Kata Baku Indonesia</label><input id="kb-q" class="tool-input" value="algoritma"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="kb-go">Cari Definisi</button></div>
      <div class="result-panel" id="kb-out"></div>`;
    const run = () => {
      const q = ws.querySelector("#kb-q").value.trim().toLowerCase();
      ws.querySelector("#kb-out").innerHTML = `<strong>${escapeHtml(q)}</strong><p style="margin:6px 0 0;">${escapeHtml(dict[q] || "Kata belum ada di kamus mini lokal. Contoh tersedia: algoritma, efisien, kolaborasi, inovasi, utilitas.")}</p>`;
    };
    run();
    ws.querySelector("#kb-go").onclick = run;
  };

  renderers["top-tangga-lagu"] = (ws) => buildAudioSearchPlayer(ws, "Filter Tangga Lagu Indonesia", "Top Hits Indonesia 2026");

  renderers["yt-search"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Kata Kunci Video</label><input id="yts-q" class="tool-input" value="tutorial javascript modern"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="yts-go">Buka Hasil YouTube</button></div>
      <div class="result-panel" id="yts-out"></div>`;
    const run = () => {
      const q = ws.querySelector("#yts-q").value.trim();
      const link = `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
      ws.querySelector("#yts-out").innerHTML = `<p>Tautan pencarian siap untuk kata kunci <strong>${escapeHtml(q)}</strong>:</p><a href="${link}" target="_blank" rel="noopener noreferrer" class="btn btn-blue">Lihat di YouTube</a>`;
    };
    run();
    ws.querySelector("#yts-go").onclick = run;
  };

  renderers["pinterest-search"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Kata Kunci Inspirasi Visual</label><input id="ps-q" class="tool-input" value="modern doodle minimalist wallpaper"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ps-go">Cari Ide Visual</button></div>
      <div class="result-panel" id="ps-out"></div>`;
    const run = () => {
      const q = ws.querySelector("#ps-q").value.trim();
      const link = `https://www.pinterest.com/search/pins/?q=${encodeURIComponent(q)}`;
      ws.querySelector("#ps-out").innerHTML = `<p>Inspirasi visual untuk <strong>${escapeHtml(q)}</strong>:</p><a href="${link}" target="_blank" rel="noopener noreferrer" class="btn btn-blue">Buka Pinterest Search</a>`;
    };
    run();
    ws.querySelector("#ps-go").onclick = run;
  };

  renderers["resep-masakan"] = (ws) => {
    const recipes = {
      "nasi goreng": "Bahan: Nasi putih dingin, bawang merah, bawang putih, kecap manis, telur, garam. Tumis bumbu halus, masukkan telur orak-arik, aduk nasi dan kecap di api besar 3 menit.",
      "ayam geprek": "Bahan: Dada ayam marinasi, tepung bumbu, cabai rawit, bawang putih, garam. Goreng ayam krispi, ulek cabai & bawang dengan minyak panas, geprek ayam di atas sambal.",
      "rendang": "Bahan: Daging sapi, santan kental, serai, lengkuas, daun jeruk, bumbu halus. Masak api kecil sambil diaduk hingga santan mengering dan berminyak.",
    };
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Nama Masakan</label><input id="rm-q" class="tool-input" value="Nasi Goreng"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="rm-go">Cari Resep</button></div>
      <div class="result-panel" id="rm-out"></div>`;
    const run = () => {
      const q = ws.querySelector("#rm-q").value.trim().toLowerCase();
      const match = Object.keys(recipes).find((k) => q.includes(k));
      ws.querySelector("#rm-out").textContent = match ? recipes[match] : "Coba ketik: Nasi Goreng, Ayam Geprek, atau Rendang.";
    };
    run();
    ws.querySelector("#rm-go").onclick = run;
  };
})();


/* ==========================================================================
   PART 3: RENDERERS FOR INFO (18), KOMIK (5), TOOLS (26), GLOBAL EVENTS & PWA
   ========================================================================== */
(function () {
  "use strict";
  const R = window.__reydev;
  const {
    TOOLS,
    STORAGE_KEYS,
    ICONS,
    state,
    loadJSON,
    saveJSON,
    escapeHtml,
    showToast,
    copyText,
    downloadBlob,
    formatBytes,
    renderers,
  } = R;

  /* ------------------------------------------------------------------------
     CATEGORY 4: INFO (18 TOOLS)
     ------------------------------------------------------------------------ */
  const OFFLINE_SURAHS = [
    { nomor: 1, nama: "الفاتحة", namaLatin: "Al-Fatihah", arti: "Pembukaan", jumlahAyat: 7 },
    { nomor: 36, nama: "يس", namaLatin: "Yasin", arti: "Yasin", jumlahAyat: 83 },
    { nomor: 55, nama: "الرحمن", namaLatin: "Ar-Rahman", arti: "Yang Maha Pemurah", jumlahAyat: 78 },
    { nomor: 67, nama: "الملك", namaLatin: "Al-Mulk", arti: "Kerajaan", jumlahAyat: 30 },
    { nomor: 112, nama: "الإخلاص", namaLatin: "Al-Ikhlas", arti: "Ikhlas", jumlahAyat: 4 },
    { nomor: 113, nama: "الفلق", namaLatin: "Al-Falaq", arti: "Waktu Subuh", jumlahAyat: 5 },
    { nomor: 114, nama: "الناس", namaLatin: "An-Nas", arti: "Manusia", jumlahAyat: 6 },
  ];

  renderers["quran-reader"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Pilih Nomor Surah (1–114)</label><input type="number" id="qr-surah" class="tool-input" value="1" min="1" max="114"></div>
        <div class="field-group"><label class="field-label">Cari Nama Surah</label><input id="qr-find" class="tool-input" placeholder="Contoh: Al-Mulk, Yasin..."></div>
      </div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="qr-load">Baca Surah</button></div>
      <div class="result-panel" id="qr-out">Memuat daftar surah Al-Quran...</div>`;
    let surahList = OFFLINE_SURAHS;

    const loadSurah = async (num) => {
      const out = ws.querySelector("#qr-out");
      out.textContent = `Memuat surah #${num}...`;
      try {
        const res = await fetch(`https://equran.id/api/v2/surat/${num}`, { signal: AbortSignal.timeout(6000) });
        if (res.ok) {
          const d = await res.json();
          const s = d.data;
          const ayatHtml = (s.ayat || [])
            .slice(0, 30)
            .map(
              (a) => `<div style="padding:10px 0;border-bottom:1px solid var(--hairline);">
                <div style="text-align:right;font-size:calc(21px * var(--fs,1));line-height:1.9;direction:rtl;">${escapeHtml(a.teksArab)}</div>
                <div style="font-size:calc(12.5px * var(--fs,1));color:var(--blue);margin-top:4px;">${a.nomorAyat}. ${escapeHtml(a.teksLatin)}</div>
                <div style="font-size:calc(13px * var(--fs,1));color:var(--ink-secondary);margin-top:2px;">${escapeHtml(a.teksIndonesia)}</div>
              </div>`
            )
            .join("");
          out.innerHTML = `<strong>${escapeHtml(s.namaLatin)} (${escapeHtml(s.nama)})</strong> — ${escapeHtml(s.arti)} (${s.jumlahAyat} Ayat)${ayatHtml}`;
          return;
        }
      } catch { /* fallback */ }
      const item = surahList.find((x) => x.nomor === Number(num)) || surahList[0];
      out.innerHTML = `<strong>${escapeHtml(item.namaLatin)} (${escapeHtml(item.nama)})</strong> — ${escapeHtml(item.arti)} (${item.jumlahAyat} Ayat)<p style="margin-top:8px;color:var(--ink-secondary);">Periksa koneksi internet untuk memuat teks ayat lengkap dari server Equran.</p>`;
    };

    fetch("https://equran.id/api/v2/surat", { signal: AbortSignal.timeout(5000) })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && Array.isArray(d.data)) surahList = d.data;
      })
      .catch(() => {});

    ws.querySelector("#qr-find").oninput = (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (!q) return;
      const found = surahList.find((s) => s.namaLatin.toLowerCase().includes(q));
      if (found) ws.querySelector("#qr-surah").value = found.nomor;
    };
    ws.querySelector("#qr-load").onclick = () => loadSurah(Math.min(114, Math.max(1, Number(ws.querySelector("#qr-surah").value) || 1)));
    loadSurah(1);
  };

  renderers["quran-per-ayat"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Nomor Surah (1–114)</label><input type="number" id="qpa-s" class="tool-input" value="2" min="1" max="114"></div>
        <div class="field-group"><label class="field-label">Nomor Ayat</label><input type="number" id="qpa-a" class="tool-input" value="255" min="1"></div>
      </div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="qpa-go">Tampilkan Ayat</button></div>
      <div class="result-panel" id="qpa-out"></div>`;
    const run = async () => {
      const sNum = Math.min(114, Math.max(1, Number(ws.querySelector("#qpa-s").value) || 1));
      const aNum = Math.max(1, Number(ws.querySelector("#qpa-a").value) || 1);
      const out = ws.querySelector("#qpa-out");
      out.textContent = "Mengambil ayat...";
      try {
        const res = await fetch(`https://equran.id/api/v2/surat/${sNum}`, { signal: AbortSignal.timeout(6000) });
        if (res.ok) {
          const d = await res.json();
          const a = (d.data.ayat || []).find((x) => x.nomorAyat === aNum) || d.data.ayat?.[0];
          if (a) {
            out.innerHTML = `<strong>QS. ${escapeHtml(d.data.namaLatin)} Ayat ${a.nomorAyat}</strong>
              <div style="text-align:right;font-size:calc(22px * var(--fs,1));line-height:2;direction:rtl;margin:10px 0;">${escapeHtml(a.teksArab)}</div>
              <div style="color:var(--blue);font-size:calc(13px * var(--fs,1));">${escapeHtml(a.teksLatin)}</div>
              <div style="margin-top:6px;">${escapeHtml(a.teksIndonesia)}</div>`;
            return;
          }
        }
      } catch { /* fallback */ }
      out.textContent = "Gagal mengambil ayat spesifik. Pastikan surah, nomor ayat, dan koneksi internet valid.";
    };
    run();
    ws.querySelector("#qpa-go").onclick = run;
  };

  renderers["doa-harian"] = (ws) => {
    const doas = [
      { judul: "Doa Sebelum Belajar", arab: "رَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا", latin: "Rabbi zidni 'ilman warzuqni fahman.", arti: "Ya Allah, tambahkanlah aku ilmu dan berikanlah aku karunia untuk memahaminya." },
      { judul: "Doa Kebaikan Dunia & Akhirat", arab: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", latin: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adzaban-nar.", arti: "Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat serta lindungilah kami dari siksa neraka." },
      { judul: "Doa Sebelum Tidur", arab: "بِاسْمِكَ اللَّهُمَّ أَحْيَا وَبِاسْمِكَ أَمُوتُ", latin: "Bismikallahumma ahya wa bismika amut.", arti: "Dengan menyebut nama-Mu ya Allah, aku hidup dan dengan nama-Mu aku mati." },
      { judul: "Doa Keluar Rumah", arab: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", latin: "Bismillahi tawakkaltu 'alallahi la haula wa la quwwata illa billah.", arti: "Dengan menyebut nama Allah, aku bertawakal kepada Allah. Tiada daya dan kekuatan melainkan dengan pertolongan Allah." },
      { judul: "Doa Naik Kendaraan", arab: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ", latin: "Subhanalladzi sakhkhara lana hadza wa ma kunna lahu muqrinin.", arti: "Maha Suci Allah yang telah menundukkan semua ini bagi kami padahal kami sebelumnya tidak mampu menguasainya." },
    ];
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Cari Doa Harian</label><input id="doa-q" class="tool-input" placeholder="Ketik: belajar, tidur, rumah, kendaraan..."></div>
      <div id="doa-list" style="display:grid;gap:10px;"></div>`;
    const paint = () => {
      const q = ws.querySelector("#doa-q").value.trim().toLowerCase();
      const filtered = doas.filter((d) => !q || d.judul.toLowerCase().includes(q) || d.arti.toLowerCase().includes(q));
      ws.querySelector("#doa-list").innerHTML = filtered
        .map(
          (d) => `<div class="result-panel">
            <strong>${escapeHtml(d.judul)}</strong>
            <div style="text-align:right;font-size:calc(20px * var(--fs,1));line-height:1.9;direction:rtl;margin:8px 0;">${escapeHtml(d.arab)}</div>
            <div style="font-size:calc(12.5px * var(--fs,1));color:var(--blue);">${escapeHtml(d.latin)}</div>
            <div style="font-size:calc(13px * var(--fs,1));color:var(--ink-secondary);margin-top:4px;">${escapeHtml(d.arti)}</div>
          </div>`
        )
        .join("");
    };
    paint();
    ws.querySelector("#doa-q").oninput = paint;
  };

  renderers["jadwal-sholat"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Nama Kota (Indonesia)</label><input id="js-city" class="tool-input" value="Jakarta"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="js-go">Cek Jadwal Sholat</button></div>
      <div class="result-panel" id="js-out"></div>`;
    const run = async () => {
      const city = ws.querySelector("#js-city").value.trim() || "Jakarta";
      const out = ws.querySelector("#js-out");
      out.textContent = `Memuat jadwal sholat ${city}...`;
      try {
        const res = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=Indonesia&method=20`, { signal: AbortSignal.timeout(5500) });
        if (res.ok) {
          const d = await res.json();
          const t = d.data.timings;
          out.innerHTML = `<strong>Jadwal Sholat — ${escapeHtml(city)}, Indonesia</strong>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px;">
              <div>Subuh: <strong>${escapeHtml(t.Fajr)}</strong></div>
              <div>Dzuhur: <strong>${escapeHtml(t.Dhuhr)}</strong></div>
              <div>Ashar: <strong>${escapeHtml(t.Asr)}</strong></div>
              <div>Maghrib: <strong>${escapeHtml(t.Maghrib)}</strong></div>
              <div>Isya: <strong>${escapeHtml(t.Isha)}</strong></div>
              <div>Terbit: <strong>${escapeHtml(t.Sunrise)}</strong></div>
            </div>`;
          return;
        }
      } catch { /* fallback */ }
      out.textContent = "Tidak dapat menjangkau server jadwal sholat saat ini.";
    };
    run();
    ws.querySelector("#js-go").onclick = run;
  };

  renderers["asmaul-husna"] = (ws) => {
    const names = [
      ["Ar-Rahman", "الرحمن", "Yang Maha Pengasih"], ["Ar-Rahim", "الرحيم", "Yang Maha Penyayang"], ["Al-Malik", "الملك", "Yang Maha Merajai"],
      ["Al-Quddus", "القدوس", "Yang Maha Suci"], ["As-Salam", "السلام", "Yang Maha Memberi Kesejahteraan"], ["Al-Mu'min", "المؤمن", "Yang Maha Memberi Keamanan"],
      ["Al-Muhaimin", "المهيمن", "Yang Maha Mengatur"], ["Al-Aziz", "العزيز", "Yang Maha Perkasa"], ["Al-Jabbar", "الجبار", "Yang Memiliki Mutlak Kegagahan"],
      ["Al-Mutakabbir", "المتكبر", "Yang Maha Megah"], ["Al-Khaliq", "الخالق", "Yang Maha Pencipta"], ["Al-Bari'", "البارئ", "Yang Maha Melepaskan"],
      ["Al-Mushawwir", "المصور", "Yang Maha Membentuk Rupa"], ["Al-Ghaffar", "الغفار", "Yang Maha Pengampun"], ["Al-Qahhar", "القهار", "Yang Maha Memaksa"],
      ["Al-Wahhab", "الوهاب", "Yang Maha Pemberi Karunia"], ["Ar-Razzaq", "الرزاق", "Yang Maha Pemberi Rezeki"], ["Al-Fattah", "الفتاح", "Yang Maha Pembuka Rahmat"],
      ["Al-'Alim", "العليم", "Yang Maha Mengetahui"], ["Al-Qabidh", "القابض", "Yang Maha Menyempitkan"], ["Al-Basith", "الباسط", "Yang Maha Melapangkan"],
      ["Al-Khafidh", "الخافض", "Yang Maha Merendahkan"], ["Ar-Rafi'", "الرافع", "Yang Maha Meninggikan"], ["Al-Mu'izz", "المعز", "Yang Maha Memuliakan"],
      ["Al-Mudzil", "المذل", "Yang Maha Menghinakan"], ["As-Sami'", "السميع", "Yang Maha Mendengar"], ["Al-Bashir", "البصير", "Yang Maha Melihat"],
      ["Al-Hakam", "الحكم", "Yang Maha Menetapkan"], ["Al-'Adl", "العدل", "Yang Maha Adil"], ["Al-Lathif", "اللطيف", "Yang Maha Lembut"],
      ["Al-Khabir", "الخبير", "Yang Maha Mengenal"], ["Al-Halim", "الحليم", "Yang Maha Penyantun"], ["Al-'Azhim", "العظيم", "Yang Maha Agung"],
      ["Al-Ghafur", "الغفور", "Yang Maha Memberi Pengampunan"], ["Asy-Syakur", "الشكور", "Yang Maha Pembalas Budi"], ["Al-'Aliy", "العلي", "Yang Maha Tinggi"],
      ["Al-Kabir", "الكبير", "Yang Maha Besar"], ["Al-Hafizh", "الحفيظ", "Yang Maha Memelihara"], ["Al-Muqit", "المقيت", "Yang Maha Pemberi Kecukupan"],
      ["Al-Hasib", "الحسيب", "Yang Maha Membuat Perhitungan"], ["Al-Jalil", "الجليل", "Yang Maha Luhur"], ["Al-Karim", "الكريم", "Yang Maha Pemurah"],
      ["Ar-Raqib", "الرقيب", "Yang Maha Mengawasi"], ["Al-Mujib", "المجيب", "Yang Maha Mengabulkan"], ["Al-Wasi'", "الواسع", "Yang Maha Luas"],
      ["Al-Hakim", "الحكيم", "Yang Maha Bijaksana"], ["Al-Wadud", "الودود", "Yang Maha Mengasihi"], ["Al-Majid", "المجيد", "Yang Maha Mulia"],
      ["Al-Ba'its", "الباعث", "Yang Maha Membangkitkan"], ["Asy-Syahid", "الشهيد", "Yang Maha Menyaksikan"], ["Al-Haqq", "الحق", "Yang Maha Benar"],
      ["Al-Wakil", "الوكيل", "Yang Maha Memelihara"], ["Al-Qawiyyu", "القوي", "Yang Maha Kuat"], ["Al-Matin", "المتين", "Yang Maha Kokoh"],
      ["Al-Waliyy", "الولي", "Yang Maha Melindungi"], ["Al-Hamid", "الحميد", "Yang Maha Terpuji"], ["Al-Muhshi", "المحصي", "Yang Maha Mengkalkulasi"],
      ["Al-Mubdi'", "المبدئ", "Yang Maha Memulai"], ["Al-Mu'id", "المعيد", "Yang Maha Mengembalikan Kehidupan"], ["Al-Muhyi", "المحيي", "Yang Maha Menghidupkan"],
      ["Al-Mumit", "المميت", "Yang Maha Mematikan"], ["Al-Hayyu", "الحي", "Yang Maha Hidup"], ["Al-Qayyum", "القيوم", "Yang Maha Mandiri"],
      ["Al-Wajid", "الواجد", "Yang Maha Penemu"], ["Al-Majid", "الماجد", "Yang Maha Mulia"], ["Al-Wahid", "الواحد", "Yang Maha Tunggal"],
      ["Al-Ahad", "الأحد", "Yang Maha Esa"], ["Ash-Shamad", "الصمد", "Yang Maha Dibutuhkan"], ["Al-Qadir", "القادر", "Yang Maha Menentukan"],
      ["Al-Muqtadir", "المقتدر", "Yang Maha Berkuasa"], ["Al-Muqaddim", "المقدم", "Yang Maha Mendahulukan"], ["Al-Mu'akhkhir", "المؤخر", "Yang Maha Mengakhirkan"],
      ["Al-Awwal", "الأول", "Yang Maha Awal"], ["Al-Akhir", "الآخر", "Yang Maha Akhir"], ["Azh-Zhahir", "الظاهر", "Yang Maha Nyata"],
      ["Al-Bathin", "الباطن", "Yang Maha Ghaib"], ["Al-Wali", "الوالي", "Yang Maha Memerintah"], ["Al-Muta'ali", "المتعالي", "Yang Maha Tinggi"],
      ["Al-Barr", "البر", "Yang Maha Penderma"], ["At-Tawwab", "التواب", "Yang Maha Penerima Tobat"], ["Al-Muntaqim", "المنتقم", "Yang Maha Pemberi Balasan"],
      ["Al-'Afuww", "العفو", "Yang Maha Pemaaf"], ["Ar-Ra'uf", "الرؤوف", "Yang Maha Pengasuh"], ["Malikul Mulk", "مالك الملك", "Yang Maha Penguasa Kerajaan"],
      ["Dzul Jalali wal Ikram", "ذو الجلال والإكرام", "Pemilik Kebesaran dan Kemuliaan"], ["Al-Muqsith", "المقسط", "Yang Maha Pemberi Keadilan"], ["Al-Jami'", "الجامع", "Yang Maha Mengumpulkan"],
      ["Al-Ghaniyy", "الغني", "Yang Maha Kaya"], ["Al-Mughni", "المغني", "Yang Maha Pemberi Kekayaan"], ["Al-Mani'", "المانع", "Yang Maha Mencegah"],
      ["Adh-Dharr", "الضار", "Yang Maha Penimpa Kemudaratan"], ["An-Nafi'", "النافع", "Yang Maha Memberi Manfaat"], ["An-Nur", "النور", "Yang Maha Bercahaya"],
      ["Al-Hadi", "الهادي", "Yang Maha Pemberi Petunjuk"], ["Al-Badi'", "البديع", "Yang Maha Pencipta Indah"], ["Al-Baqi", "الباقي", "Yang Maha Kekal"],
      ["Al-Warits", "الوارث", "Yang Maha Pewaris"], ["Ar-Rasyid", "الرشيد", "Yang Maha Pandai"], ["Ash-Shabur", "الصبور", "Yang Maha Sabar"],
    ];
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Cari Asmaul Husna (1–99)</label><input id="ah-q" class="tool-input" placeholder="Ketik nama atau arti..."></div>
      <div id="ah-list" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;"></div>`;
    const paint = () => {
      const q = ws.querySelector("#ah-q").value.trim().toLowerCase();
      const filtered = names.map((n, i) => ({ num: i + 1, latin: n[0], arab: n[1], arti: n[2] }))
        .filter((x) => !q || x.latin.toLowerCase().includes(q) || x.arti.toLowerCase().includes(q));
      ws.querySelector("#ah-list").innerHTML = filtered
        .map((x) => `<div class="result-panel"><div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:calc(11px * var(--fs,1));color:var(--blue);font-weight:700;">#${x.num}</span><span style="font-size:calc(18px * var(--fs,1));direction:rtl;">${x.arab}</span></div><strong>${escapeHtml(x.latin)}</strong><div style="font-size:calc(12px * var(--fs,1));color:var(--ink-secondary);">${escapeHtml(x.arti)}</div></div>`)
        .join("");
    };
    paint();
    ws.querySelector("#ah-q").oninput = paint;
  };

  renderers["kalender-hijriah"] = (ws) => {
    const todayIso = new Date().toISOString().slice(0, 10);
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Pilih Tanggal Masehi</label><input type="date" id="kh-date" class="tool-input" value="${todayIso}"></div>
      <div class="result-panel" id="kh-out"></div>`;
    const update = () => {
      const val = ws.querySelector("#kh-date").value;
      const d = val ? new Date(`${val}T12:00:00`) : new Date();
      const masehi = d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      let hijri = "-";
      try {
        hijri = new Intl.DateTimeFormat("id-ID-u-ca-islamic", { day: "numeric", month: "long", year: "numeric" }).format(d);
      } catch {
        hijri = "Kalender Hijriah tidak didukung browser ini.";
      }
      ws.querySelector("#kh-out").innerHTML = `<div>Masehi: <strong>${escapeHtml(masehi)}</strong></div><div style="margin-top:6px;">Hijriah: <strong style="color:var(--blue);font-size:calc(18px * var(--fs,1));">${escapeHtml(hijri)}</strong></div>`;
    };
    update();
    ws.querySelector("#kh-date").onchange = update;
  };

  renderers["harga-kripto"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="hk-go">Refresh Harga Live</button></div>
      <div class="result-panel" id="hk-out">Memuat kurs kripto...</div>`;
    const run = async () => {
      const out = ws.querySelector("#hk-out");
      out.textContent = "Menghubungi CoinGecko...";
      try {
        const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,binancecoin,ripple&vs_currencies=idr,usd&include_24hr_change=true", { signal: AbortSignal.timeout(5500) });
        if (res.ok) {
          const d = await res.json();
          const coins = [
            ["Bitcoin (BTC)", d.bitcoin],
            ["Ethereum (ETH)", d.ethereum],
            ["Solana (SOL)", d.solana],
            ["BNB (BNB)", d.binancecoin],
            ["XRP (XRP)", d.ripple],
          ];
          out.innerHTML = coins
            .map(([label, v]) => {
              if (!v) return "";
              const chg = (v.idr_24h_change || 0).toFixed(2);
              const col = Number(chg) >= 0 ? "var(--green)" : "var(--red)";
              return `<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--hairline);">
                <strong>${label}</strong>
                <span>Rp ${Number(v.idr).toLocaleString("id-ID")} <small style="color:${col};">(${chg}%)</small></span>
              </div>`;
            })
            .join("");
          return;
        }
      } catch { /* fallback */ }
      out.textContent = "Gagal mengambil harga kripto live. Periksa koneksi internet Anda.";
    };
    run();
    ws.querySelector("#hk-go").onclick = run;
  };

  renderers["dns-lookup"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Nama Domain</label><input id="dns-d" class="tool-input" value="google.com"></div>
        <div class="field-group"><label class="field-label">Tipe Record</label><select id="dns-t" class="tool-select"><option>A</option><option>AAAA</option><option>MX</option><option>TXT</option><option>NS</option></select></div>
      </div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="dns-go">Cek DNS</button></div>
      <div class="result-panel" id="dns-out" style="font-family:var(--font-mono);white-space:pre-wrap;"></div>`;
    const run = async () => {
      const d = ws.querySelector("#dns-d").value.trim(), t = ws.querySelector("#dns-t").value;
      const out = ws.querySelector("#dns-out");
      out.textContent = "Query Google DNS...";
      try {
        const res = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(d)}&type=${encodeURIComponent(t)}`, { signal: AbortSignal.timeout(5000) });
        if (res.ok) {
          const data = await res.json();
          const ans = data.Answer || [];
          out.textContent = ans.length ? ans.map((a) => `${a.name}  TTL:${a.TTL}  ${a.data}`).join("\n") : "Tidak ada record ditemukan.";
          return;
        }
      } catch { /* fallback */ }
      out.textContent = "Gagal menghubungi Google DNS API.";
    };
    run();
    ws.querySelector("#dns-go").onclick = run;
  };

  renderers["kisah-25-nabi"] = (ws) => {
    const nabiList = [
      "1. Adam AS — Manusia & nabi pertama yang diciptakan Allah SWT.",
      "2. Idris AS — Dikenal pandai membaca, menulis, dan ilmu perbintangan.",
      "3. Nuh AS — Membangun bahtera besar menghadapi banjir bandang kaumnya.",
      "4. Hud AS — Berdakwah kepada Kaum 'Ad yang menyombongkan kekuatan.",
      "5. Shalih AS — Diutus kepada Kaum Tsamud dengan mukjizat unta betina.",
      "6. Ibrahim AS — Bapak para nabi; membangun Ka'bah bersama Ismail AS.",
      "7. Luth AS — Diutus kepada penduduk Sodom agar meninggalkan maksiat.",
      "8. Ismail AS — Teladan kesabaran dan ketaatan dalam peristiwa kurban.",
      "9. Ishaq AS — Putra Nabi Ibrahim AS yang diutus bagi Bani Israil.",
      "10. Ya'qub AS — Keturunannya dikenal sebagai 12 suku Bani Israil.",
      "11. Yusuf AS — Dianugerahi ketampanan dan kemampuan menafsirkan mimpi.",
      "12. Ayyub AS — Teladan ketabahan menghadapi ujian sakit bertahun-tahun.",
      "13. Syu'aib AS — Berdakwah kepada penduduk Madyan tentang kejujuran timbangan.",
      "14. Musa AS — Penerima Taurat dan mukjizat membelah Laut Merah.",
      "15. Harun AS — Pendamping setia dakwah Nabi Musa AS di Mesir.",
      "16. Dzulkifli AS — Pemimpin adil yang menepati janji serta sangat sabar.",
      "17. Daud AS — Penerima kitab Zabur dan penguasa yang bijaksana.",
      "18. Sulaiman AS — Nabi raja yang memahami bahasa hewan dan jin.",
      "19. Ilyas AS — Berdakwah agar kaum Bani Israil menjauhi berhala Ba'al.",
      "20. Ilyasa' AS — Penerus perjuangan dakwah Nabi Ilyas AS.",
      "21. Yunus AS — Selamat dari perut ikan paus berkat tasbih dan taubat.",
      "22. Zakariya AS — Berdoa tulus hingga dikaruniai putra di usia senja.",
      "23. Yahya AS — Dikenal menjaga kesucian hati dan tegas dalam kebenaran.",
      "24. Isa AS — Penerima kitab Injil dengan mukjizat menyembuhkan penyakit.",
      "25. Muhammad SAW — Penutup para nabi & rasul, penerima Al-Quran.",
    ];
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Cari Nabi / Rasul</label><input id="kn-q" class="tool-input" placeholder="Ketik nama..."></div>
      <div class="result-panel" id="kn-out" style="display:grid;gap:8px;"></div>`;
    const paint = () => {
      const q = ws.querySelector("#kn-q").value.trim().toLowerCase();
      ws.querySelector("#kn-out").innerHTML = nabiList
        .filter((x) => !q || x.toLowerCase().includes(q))
        .map((x) => `<div style="padding-bottom:6px;border-bottom:1px solid var(--hairline);">${escapeHtml(x)}</div>`)
        .join("");
    };
    paint();
    ws.querySelector("#kn-q").oninput = paint;
  };

  renderers["berita-terkini"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="bt-go">Muat Ulang Berita</button></div>
      <div class="result-panel" id="bt-out">Memuat berita terkini...</div>`;
    const run = async () => {
      const out = ws.querySelector("#bt-out");
      out.textContent = "Mengambil berita terkini...";
      try {
        const res = await fetch("/api/news", { signal: AbortSignal.timeout(5500) });
        if (res.ok) {
          const d = await res.json();
          if (d.items && d.items.length) {
            out.innerHTML = d.items
              .map((n) => `<div style="padding:8px 0;border-bottom:1px solid var(--hairline);"><a href="${escapeHtml(n.link)}" target="_blank" rel="noopener noreferrer" style="font-weight:600;color:var(--blue);text-decoration:none;">${escapeHtml(n.title)}</a><div style="font-size:calc(11.5px * var(--fs,1));color:var(--ink-muted);">${escapeHtml(n.source || "Berita ID")}</div></div>`)
              .join("");
            return;
          }
        }
      } catch { /* fallback */ }
      out.textContent = "Gagal memuat berita terkini. Periksa koneksi internet Anda.";
    };
    run();
    ws.querySelector("#bt-go").onclick = run;
  };

  renderers["gempa-bmkg"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="bm-go">Cek Gempa BMKG Terbaru</button></div>
      <div class="result-panel" id="bm-out">Memuat data BMKG...</div>`;
    const run = async () => {
      const out = ws.querySelector("#bm-out");
      out.textContent = "Menghubungi data.bmkg.go.id...";
      try {
        const res = await fetch("https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json", { signal: AbortSignal.timeout(5500) });
        if (res.ok) {
          const d = await res.json();
          const g = d.Infogempa?.gempa;
          if (g) {
            out.innerHTML = `<strong>${escapeHtml(g.Wilayah)}</strong><br>Magnitudo: <strong>${escapeHtml(g.Magnitude)}</strong> · Kedalaman: ${escapeHtml(g.Kedalaman)}<br>Waktu: ${escapeHtml(g.Tanggal)} ${escapeHtml(g.Jam)}<br>Potensi: ${escapeHtml(g.Potensi)}`;
            return;
          }
        }
      } catch { /* fallback */ }
      out.textContent = "Tidak dapat menjangkau feed BMKG langsung saat ini.";
    };
    run();
    ws.querySelector("#bm-go").onclick = run;
  };

  renderers["weather-checker"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Nama Kota</label><input id="wc-city" class="tool-input" value="Bandar Lampung"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="wc-go">Cek Cuaca</button></div>
      <div class="result-panel" id="wc-out"></div>`;
    const run = async () => {
      const city = ws.querySelector("#wc-city").value.trim() || "Jakarta";
      const out = ws.querySelector("#wc-out");
      out.textContent = `Mencari koordinat ${city}...`;
      try {
        const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=id`, { signal: AbortSignal.timeout(5000) });
        const gd = await geo.json();
        const loc = gd.results?.[0];
        if (!loc) return (out.textContent = "Kota tidak ditemukan.");
        const wx = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`, { signal: AbortSignal.timeout(5000) });
        const wd = await wx.json();
        const c = wd.current;
        out.innerHTML = `<strong>${escapeHtml(loc.name)}, ${escapeHtml(loc.country || "")}</strong><div style="font-size:calc(28px * var(--fs,1));font-weight:700;color:var(--blue);margin:6px 0;">${c.temperature_2m}°C</div>Kelembapan: ${c.relative_humidity_2m}% · Kecepatan Angin: ${c.wind_speed_10m} km/jam`;
        return;
      } catch { /* fallback */ }
      out.textContent = "Gagal memuat data cuaca. Periksa koneksi internet Anda.";
    };
    run();
    ws.querySelector("#wc-go").onclick = run;
  };

  renderers["currency-converter"] = (ws) => {
    const fallbackRates = { USD: 1, IDR: 15950, EUR: 0.92, JPY: 152, SGD: 1.34, MYR: 4.45 };
    ws.innerHTML = `
      <div class="tool-grid-3">
        <div class="field-group"><label class="field-label">Jumlah</label><input type="number" id="ccv-amt" class="tool-input" value="100"></div>
        <div class="field-group"><label class="field-label">Dari</label><select id="ccv-from" class="tool-select"><option>USD</option><option>IDR</option><option>EUR</option><option>JPY</option><option>SGD</option></select></div>
        <div class="field-group"><label class="field-label">Ke</label><select id="ccv-to" class="tool-select"><option selected>IDR</option><option>USD</option><option>EUR</option><option>JPY</option><option>SGD</option></select></div>
      </div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ccv-go">Konversi</button></div>
      <div class="result-panel" id="ccv-out"></div>`;
    let rates = fallbackRates;
    const calc = () => {
      const amt = Number(ws.querySelector("#ccv-amt").value) || 0;
      const f = ws.querySelector("#ccv-from").value, t = ws.querySelector("#ccv-to").value;
      const inUsd = amt / (rates[f] || 1);
      const val = inUsd * (rates[t] || 1);
      ws.querySelector("#ccv-out").innerHTML = `<strong>${amt.toLocaleString("id-ID")} ${f}</strong> = <span style="color:var(--blue);font-weight:700;font-size:calc(20px * var(--fs,1));">${val.toLocaleString("id-ID", { maximumFractionDigits: 2 })} ${t}</span>`;
    };
    fetch("https://open.er-api.com/v6/latest/USD", { signal: AbortSignal.timeout(4500) })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d && d.rates) { rates = d.rates; calc(); } })
      .catch(() => {});
    calc();
    ws.querySelector("#ccv-go").onclick = calc;
    ws.querySelector("#ccv-amt").oninput = calc;
  };

  renderers["libur-nasional"] = (ws) => {
    const holidays = [
      ["1 Januari 2026", "Tahun Baru 2026 Masehi"],
      ["16 Januari 2026", "Isra Mikraj Nabi Muhammad SAW"],
      ["17 Februari 2026", "Tahun Baru Imlek 2577"],
      ["19 Maret 2026", "Hari Suci Nyepi"],
      ["20-21 Maret 2026", "Hari Raya Idul Fitri 1447 H"],
      ["3 April 2026", "Wafat Yesus Kristus"],
      ["1 Mei 2026", "Hari Buruh Internasional"],
      ["14 Mei 2026", "Kenaikan Yesus Kristus"],
      ["27 Mei 2026", "Hari Raya Idul Adha 1447 H"],
      ["31 Mei 2026", "Hari Raya Waisak 2570 BE"],
      ["1 Juni 2026", "Hari Lahir Pancasila"],
      ["16 Juni 2026", "Tahun Baru Islam 1448 H"],
      ["17 Agustus 2026", "Hari Kemerdekaan RI ke-81"],
      ["25 Agustus 2026", "Maulid Nabi Muhammad SAW"],
      ["25 Desember 2026", "Hari Raya Natal"],
    ];
    ws.innerHTML = `<div class="result-panel">${holidays.map(([d, n]) => `<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--hairline);gap:12px;"><strong>${d}</strong><span style="color:var(--ink-secondary);text-align:right;">${n}</span></div>`).join("")}</div>`;
  };

  renderers["kode-pos-id"] = (ws) => {
    const data = [
      ["Jakarta Pusat (Gambir)", "10110"], ["Jakarta Selatan (Kebayoran Baru)", "12110"], ["Bandar Lampung (Tanjung Karang)", "35111"],
      ["Bandung (Sumur Bandung)", "40111"], ["Surabaya (Genteng)", "60275"], ["Yogyakarta (Gondokusuman)", "55221"],
      ["Medan (Medan Kota)", "20212"], ["Makassar (Ujung Pandang)", "90111"], ["Denpasar (Denpasar Barat)", "80112"], ["Semarang (Semarang Tengah)", "50131"],
    ];
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Cari Kota / Kecamatan</label><input id="kp-q" class="tool-input" placeholder="Ketik kota atau kode pos..."></div>
      <div class="result-panel" id="kp-out"></div>`;
    const paint = () => {
      const q = ws.querySelector("#kp-q").value.trim().toLowerCase();
      ws.querySelector("#kp-out").innerHTML = data
        .filter(([wil, kp]) => !q || wil.toLowerCase().includes(q) || kp.includes(q))
        .map(([wil, kp]) => `<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--hairline);"><span>${escapeHtml(wil)}</span><strong style="color:var(--blue);">${kp}</strong></div>`)
        .join("");
    };
    paint();
    ws.querySelector("#kp-q").oninput = paint;
  };

  renderers["http-status-guide"] = (ws) => {
    const codes = [
      ["200 OK", "Permintaan berhasil diproses oleh server."],
      ["201 Created", "Sumber daya baru berhasil dibuat."],
      ["301 Moved Permanently", "URL berpindah permanen ke alamat baru."],
      ["400 Bad Request", "Format permintaan atau parameter tidak valid."],
      ["401 Unauthorized", "Membutuhkan autentikasi token / login."],
      ["403 Forbidden", "Akses ditolak meski sudah terautentikasi."],
      ["404 Not Found", "Halaman atau endpoint tidak ditemukan."],
      ["429 Too Many Requests", "Melebihi batas rate limit permintaan."],
      ["500 Internal Server Error", "Terjadi kesalahan internal pada server."],
      ["502 Bad Gateway", "Gateway menerima respons tidak valid dari server hulu."],
    ];
    ws.innerHTML = `<div class="result-panel">${codes.map(([c, d]) => `<div style="padding:7px 0;border-bottom:1px solid var(--hairline);"><strong style="color:var(--blue);font-family:var(--font-mono);">${c}</strong> — ${d}</div>`).join("")}</div>`;
  };

  renderers["cek-nik-parser"] = (ws) => {
    const provMap = {
      "11": "Aceh", "12": "Sumatera Utara", "13": "Sumatera Barat", "14": "Riau", "15": "Jambi",
      "16": "Sumatera Selatan", "17": "Bengkulu", "18": "Lampung", "19": "Kep. Bangka Belitung", "21": "Kep. Riau",
      "31": "DKI Jakarta", "32": "Jawa Barat", "33": "Jawa Tengah", "34": "DI Yogyakarta", "35": "Jawa Timur", "36": "Banten",
      "51": "Bali", "52": "NTB", "53": "NTT", "61": "Kalimantan Barat", "64": "Kalimantan Timur", "73": "Sulawesi Selatan", "91": "Papua",
    };
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">16 Digit NIK (Hanya diproses lokal di browser)</label><input id="nik-in" class="tool-input" value="1871011508020001" maxlength="16"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="nik-go">Parse NIK</button></div>
      <div class="result-panel" id="nik-out"></div>`;
    const run = () => {
      const v = ws.querySelector("#nik-in").value.replace(/\D/g, "");
      if (v.length !== 16) return (ws.querySelector("#nik-out").textContent = "Masukkan tepat 16 digit angka NIK.");
      const prov = provMap[v.slice(0, 2)] || `Kode Provinsi ${v.slice(0, 2)}`;
      let day = parseInt(v.slice(6, 8), 10);
      const month = parseInt(v.slice(8, 10), 10);
      const yy = parseInt(v.slice(10, 12), 10);
      const gender = day > 40 ? "Perempuan" : "Laki-laki";
      if (day > 40) day -= 40;
      const year = yy <= 26 ? 2000 + yy : 1900 + yy;
      ws.querySelector("#nik-out").innerHTML = `<strong>Provinsi:</strong> ${escapeHtml(prov)}<br><strong>Kode Kab/Kec:</strong> ${v.slice(2, 6)}<br><strong>Jenis Kelamin:</strong> ${gender}<br><strong>Tanggal Lahir:</strong> ${String(day).padStart(2, "0")}-${String(month).padStart(2, "0")}-${year}`;
    };
    run();
    ws.querySelector("#nik-go").onclick = run;
  };

  renderers["fakta-sains"] = (ws) => {
    const facts = [
      "Cahaya Matahari membutuhkan sekitar 8 menit 20 detik untuk sampai ke Bumi.",
      "Satu hari di planet Venus lebih lama daripada satu tahunnya karena rotasinya sangat lambat.",
      "Tubuh manusia dewasa mengandung sekitar 37,2 triliun sel yang saling bekerja sama.",
      "Suara merambat sekitar 4 kali lebih cepat di dalam air dibanding di udara.",
      "Gunung Olympus Mons di Mars tingginya hampir tiga kali lipat Gunung Everest.",
    ];
    let i = 0;
    ws.innerHTML = `<div class="result-panel" id="fs-out" style="font-size:calc(15px * var(--fs,1));">${facts[0]}</div><div class="tool-actions-row"><button type="button" class="btn btn-blue" id="fs-next">Fakta Berikutnya</button></div>`;
    ws.querySelector("#fs-next").onclick = () => {
      i = (i + 1) % facts.length;
      ws.querySelector("#fs-out").textContent = facts[i];
    };
  };

  /* ------------------------------------------------------------------------
     CATEGORY 5: KOMIK (5 TOOLS)
     ------------------------------------------------------------------------ */
  const KOMIK_CATALOG = [
    {
      id: "solo-leveling",
      title: "Solo Leveling: Arise",
      genre: "Action",
      day: "Senin",
      rating: "9.8",
      chapters: [
        { no: 1, title: "Hunter Terlemah", pages: ["Panel 1: Sung Jin-Woo memasuki gate peringkat-E dengan belati tua.", "Panel 2: Di dalam dungeon ganda, para hunter menghadapi patung raksasa di altar kuno.", "Panel 3: Sistem misterius muncul: [Anda memenuhi syarat menjadi Player]."] },
        { no: 2, title: "Quest Harian Sistem", pages: ["Panel 1: Lari 10 km, push-up 100 kali setiap hari tanpa gagal.", "Panel 2: Atribut kekuatan meningkat drastis dalam seminggu."] },
      ],
    },
    {
      id: "one-piece",
      title: "One Piece: Egghead Arc",
      genre: "Fantasy",
      day: "Jumat",
      rating: "9.7",
      chapters: [
        { no: 1120, title: "Pulau Masa Depan", pages: ["Panel 1: Kru Topi Jerami berlabuh di laboratorium Vegapunk berteknologi canggih.", "Panel 2: Rahasia Abad Kekosongan mulai terungkap ke seluruh dunia."] },
      ],
    },
    {
      id: "blue-box",
      title: "Ao no Hako (Blue Box)",
      genre: "Romance",
      day: "Kamis",
      rating: "9.4",
      chapters: [
        { no: 140, title: "Latihan Pagi di Gym", pages: ["Panel 1: Taiki berlatih bulutangkis lebih awal sebelum jam sekolah dimulai.", "Panel 2: Chinatsu datang berlatih basket di lapangan sebelah."] },
      ],
    },
    {
      id: "kaiju-8",
      title: "Kaiju No. 8",
      genre: "Sci-Fi",
      day: "Kamis",
      rating: "9.3",
      chapters: [
        { no: 105, title: "Divisi Pertahanan Ketiga", pages: ["Panel 1: Sirene peringatan Kaiju berbunyi di sektor tengah kota.", "Panel 2: Pasukan menggunakan senjata bernomor untuk mempertahankan garis depan."] },
      ],
    },
    {
      id: "horimiya",
      title: "Horimiya: Piece of Days",
      genre: "Slice of Life",
      day: "Sabtu",
      rating: "9.2",
      chapters: [
        { no: 50, title: "Sore di Toko Roti", pages: ["Panel 1: Suasana hangat sepulang sekolah bersama teman sekelas.", "Panel 2: Obrolan santai menjelang ujian semester."] },
      ],
    },
  ];

  function toggleKomikBookmark(id) {
    let bm = loadJSON(STORAGE_KEYS.KOMIK_BM, []);
    if (bm.includes(id)) {
      bm = bm.filter((x) => x !== id);
      showToast("Dihapus dari Bookmark Komik");
    } else {
      bm = [id, ...bm];
      showToast("Disimpan ke Bookmark Komik");
    }
    saveJSON(STORAGE_KEYS.KOMIK_BM, bm);
  }

  renderers["komiku-reader"] = (ws) => {
    let selected = KOMIK_CATALOG[0];
    let chIdx = 0;
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Cari Judul Komik</label><input id="km-q" class="tool-input" placeholder="Cari komik..."></div>
        <div class="field-group"><label class="field-label">Pilih Judul</label><select id="km-sel" class="tool-select">${KOMIK_CATALOG.map((k, i) => `<option value="${i}">${escapeHtml(k.title)} (${k.genre})</option>`).join("")}</select></div>
      </div>
      <div class="tool-actions-row">
        <button type="button" class="btn btn-blue" id="km-bm">Simpan Bookmark</button>
      </div>
      <div class="result-panel" id="km-reader"></div>`;

    const drawReader = () => {
      const ch = selected.chapters[chIdx] || selected.chapters[0];
      ws.querySelector("#km-reader").innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <strong>${escapeHtml(selected.title)} — Chapter ${ch.no}: ${escapeHtml(ch.title)}</strong>
          <select id="km-ch" class="tool-select" style="width:auto;min-width:160px;">${selected.chapters.map((c, idx) => `<option value="${idx}" ${idx === chIdx ? "selected" : ""}>Chapter ${c.no}</option>`).join("")}</select>
        </div>
        <div style="display:grid;gap:10px;">
          ${ch.pages.map((p, idx) => `<div style="padding:18px;border-radius:16px;background:rgba(255,255,255,0.65);border:1px solid var(--hairline);"><div style="font-size:calc(11px * var(--fs,1));font-weight:700;color:var(--blue);margin-bottom:4px;">HALAMAN ${idx + 1}</div><p style="margin:0;">${escapeHtml(p)}</p></div>`).join("")}
        </div>`;
      ws.querySelector("#km-ch").onchange = (e) => { chIdx = Number(e.target.value); drawReader(); };
    };
    drawReader();
    ws.querySelector("#km-sel").onchange = (e) => { selected = KOMIK_CATALOG[Number(e.target.value)]; chIdx = 0; drawReader(); };
    ws.querySelector("#km-q").oninput = (e) => {
      const q = e.target.value.trim().toLowerCase();
      const idx = KOMIK_CATALOG.findIndex((k) => k.title.toLowerCase().includes(q));
      if (idx >= 0) { ws.querySelector("#km-sel").value = String(idx); selected = KOMIK_CATALOG[idx]; chIdx = 0; drawReader(); }
    };
    ws.querySelector("#km-bm").onclick = () => toggleKomikBookmark(selected.id);
  };

  renderers["komik-populer"] = (ws) => {
    ws.innerHTML = `<div style="display:grid;gap:10px;">${KOMIK_CATALOG.map((k, idx) => `<div class="result-panel" style="display:flex;justify-content:space-between;align-items:center;gap:10px;"><div><strong>#${idx + 1} ${escapeHtml(k.title)}</strong><div style="font-size:calc(12px * var(--fs,1));color:var(--ink-secondary);">${k.genre} · Rating ${k.rating}</div></div><button type="button" class="btn btn-blue" data-open-tool="komiku-reader">Baca</button></div>`).join("")}</div>`;
  };

  renderers["komik-genre"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Filter Genre</label><select id="kg-sel" class="tool-select"><option value="ALL">Semua Genre</option><option>Action</option><option>Fantasy</option><option>Romance</option><option>Sci-Fi</option><option>Slice of Life</option></select></div>
      <div id="kg-out" style="display:grid;gap:10px;"></div>`;
    const paint = () => {
      const g = ws.querySelector("#kg-sel").value;
      const list = KOMIK_CATALOG.filter((k) => g === "ALL" || k.genre === g);
      ws.querySelector("#kg-out").innerHTML = list.map((k) => `<div class="result-panel"><strong>${escapeHtml(k.title)}</strong> — ${k.genre} (Rating ${k.rating})</div>`).join("");
    };
    paint();
    ws.querySelector("#kg-sel").onchange = paint;
  };

  renderers["jadwal-komik"] = (ws) => {
    ws.innerHTML = `<div class="result-panel">${KOMIK_CATALOG.map((k) => `<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--hairline);"><strong>${escapeHtml(k.day)}</strong><span>${escapeHtml(k.title)}</span></div>`).join("")}</div>`;
  };

  renderers["komik-bookmark"] = (ws) => {
    const paint = () => {
      const bm = loadJSON(STORAGE_KEYS.KOMIK_BM, []);
      if (!bm.length) {
        ws.innerHTML = `<div class="result-panel">Belum ada bookmark komik. Buka <strong>Komiku Reader</strong> lalu klik Simpan Bookmark.</div>`;
        return;
      }
      ws.innerHTML = `<div style="display:grid;gap:10px;">${bm.map((id) => {
        const k = KOMIK_CATALOG.find((x) => x.id === id);
        if (!k) return "";
        return `<div class="result-panel" style="display:flex;justify-content:space-between;align-items:center;"><strong>${escapeHtml(k.title)}</strong><div style="display:flex;gap:8px;"><button type="button" class="btn btn-blue" data-open-tool="komiku-reader">Baca</button><button type="button" class="btn btn-glass" data-rm-bm="${k.id}">Hapus</button></div></div>`;
      }).join("")}</div>`;
      ws.querySelectorAll("[data-rm-bm]").forEach((b) => {
        b.onclick = () => { toggleKomikBookmark(b.getAttribute("data-rm-bm")); paint(); };
      });
    };
    paint();
  };

  /* ------------------------------------------------------------------------
     CATEGORY 6: TOOLS (26 TOOLS)
     ------------------------------------------------------------------------ */
  function loadImageFileToElement(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = URL.createObjectURL(file);
    });
  }

  renderers["remove-background"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Pilih Gambar</label><input type="file" id="rb-file" accept="image/*" class="tool-input"></div>
        <div class="field-group"><label class="field-label">Toleransi Latar (<span id="rb-tv">38</span>)</label><input type="range" id="rb-tol" min="10" max="120" value="38" class="tool-input"></div>
      </div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="rb-go">Hapus Latar</button><button type="button" class="btn btn-glass" id="rb-dl">Unduh PNG Transparan</button></div>
      <canvas id="rb-cv" class="tool-canvas-preview" width="320" height="200" style="background:repeating-conic-gradient(#e5e7eb 0% 25%,#ffffff 0% 50%) 50% / 16px 16px;"></canvas>`;
    let loadedImg = null;
    const process = () => {
      if (!loadedImg) return;
      const cv = ws.querySelector("#rb-cv");
      cv.width = loadedImg.width; cv.height = loadedImg.height;
      const ctx = cv.getContext("2d");
      ctx.drawImage(loadedImg, 0, 0);
      const idata = ctx.getImageData(0, 0, cv.width, cv.height);
      const d = idata.data;
      const r0 = d[0], g0 = d[1], b0 = d[2];
      const tol = Number(ws.querySelector("#rb-tol").value);
      for (let i = 0; i < d.length; i += 4) {
        const dist = Math.hypot(d[i] - r0, d[i + 1] - g0, d[i + 2] - b0);
        if (dist <= tol) d[i + 3] = 0;
      }
      ctx.putImageData(idata, 0, 0);
    };
    ws.querySelector("#rb-file").onchange = async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      loadedImg = await loadImageFileToElement(f);
      process();
    };
    ws.querySelector("#rb-tol").oninput = (e) => { ws.querySelector("#rb-tv").textContent = e.target.value; process(); };
    ws.querySelector("#rb-go").onclick = process;
    ws.querySelector("#rb-dl").onclick = () => ws.querySelector("#rb-cv").toBlob((b) => b && downloadBlob(b, "no-background.png"));
  };

  renderers["upscale-image"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Pilih Gambar untuk Diperbesar 2x</label><input type="file" id="up-file" accept="image/*" class="tool-input"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-glass" id="up-dl">Unduh Hasil 2x</button></div>
      <div class="result-panel" id="up-info">Unggah gambar untuk upscale 2x dengan smoothing tinggi.</div>
      <canvas id="up-cv" class="tool-canvas-preview"></canvas>`;
    ws.querySelector("#up-file").onchange = async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const img = await loadImageFileToElement(f);
      const cv = ws.querySelector("#up-cv");
      cv.width = img.width * 2; cv.height = img.height * 2;
      const ctx = cv.getContext("2d");
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, cv.width, cv.height);
      ws.querySelector("#up-info").textContent = `Diperbesar dari ${img.width}x${img.height} menjadi ${cv.width}x${cv.height} px.`;
    };
    ws.querySelector("#up-dl").onclick = () => ws.querySelector("#up-cv").toBlob((b) => b && downloadBlob(b, "upscaled-2x.png"));
  };

  renderers["screenshot-web"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">URL Website</label><input id="sw-url" class="tool-input" value="https://reydev-tools.app"></div>
        <div class="field-group"><label class="field-label">Ukuran Layar</label><select id="sw-mode" class="tool-select"><option value="390">Mobile (390px)</option><option value="768">Tablet (768px)</option><option value="1200">Desktop (1200px)</option></select></div>
      </div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="sw-go">Pratinjau Mockup</button><button type="button" class="btn btn-glass" id="sw-dl">Unduh Frame PNG</button></div>
      <canvas id="sw-cv" class="tool-canvas-preview" width="600" height="320"></canvas>`;
    const cv = ws.querySelector("#sw-cv");
    const draw = () => {
      const url = ws.querySelector("#sw-url").value.trim() || "https://example.com";
      const wMode = ws.querySelector("#sw-mode").value;
      const ctx = cv.getContext("2d");
      ctx.fillStyle = "#E8F2FF"; ctx.fillRect(0, 0, 600, 320);
      const fw = wMode === "390" ? 210 : wMode === "768" ? 380 : 520;
      const x = (600 - fw) / 2;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(x, 26, fw, 268);
      ctx.fillStyle = "#F1F5F9";
      ctx.fillRect(x, 26, fw, 32);
      ctx.fillStyle = "#334155";
      ctx.font = "12px monospace";
      ctx.fillText(url.slice(0, 34), x + 14, 47);
      ctx.fillStyle = "#007AFF";
      ctx.font = "bold 18px Poppins, sans-serif";
      ctx.fillText(`Viewport ${wMode}px`, x + 16, 120);
      ctx.fillStyle = "#64748B";
      ctx.font = "13px Poppins, sans-serif";
      ctx.fillText("REYDEV Responsive Capture Card", x + 16, 150);
    };
    draw();
    ws.querySelector("#sw-go").onclick = draw;
    ws.querySelector("#sw-dl").onclick = () => cv.toBlob((b) => b && downloadBlob(b, "web-mockup.png"));
  };

  renderers["cek-username"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Username Target</label><input id="cu-u" class="tool-input" value="octocat"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="cu-go">Periksa Ketersediaan &amp; Tautan</button></div>
      <div class="result-panel" id="cu-out"></div>`;
    const run = async () => {
      const u = ws.querySelector("#cu-u").value.trim().replace(/^@/, "");
      if (!u) return;
      const out = ws.querySelector("#cu-out");
      out.textContent = "Memeriksa...";
      let ghStatus = "Tidak dicek";
      try {
        const res = await fetch(`https://api.github.com/users/${encodeURIComponent(u)}`, { signal: AbortSignal.timeout(4500) });
        ghStatus = res.status === 200 ? "Terdaftar (Aktif)" : "Tersedia";
      } catch { ghStatus = "Gagal dicek"; }
      const links = [
        ["GitHub", `https://github.com/${u}`, ghStatus],
        ["Instagram", `https://instagram.com/${u}`, "Cek tautan profil"],
        ["TikTok", `https://www.tiktok.com/@${u}`, "Cek tautan profil"],
        ["X / Twitter", `https://x.com/${u}`, "Cek tautan profil"],
      ];
      out.innerHTML = links.map(([p, l, s]) => `<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--hairline);"><strong>${p}</strong><span>${escapeHtml(s)} · <a href="${escapeHtml(l)}" target="_blank" rel="noopener noreferrer" style="color:var(--blue);">Buka</a></span></div>`).join("");
    };
    run();
    ws.querySelector("#cu-go").onclick = run;
  };

  renderers["ip-lookup"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Alamat IP (kosongkan untuk IP sendiri)</label><input id="ipl-in" class="tool-input" placeholder="Contoh: 8.8.8.8"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ipl-go">Lookup IP</button></div>
      <div class="result-panel" id="ipl-out"></div>`;
    const run = async () => {
      const ip = ws.querySelector("#ipl-in").value.trim();
      const out = ws.querySelector("#ipl-out");
      out.textContent = "Melakukan lookup IP...";
      try {
        const url = ip ? `https://ipapi.co/${encodeURIComponent(ip)}/json/` : "https://ipapi.co/json/";
        const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
        if (res.ok) {
          const d = await res.json();
          out.innerHTML = `<strong>IP:</strong> ${escapeHtml(d.ip || ip)}<br><strong>Lokasi:</strong> ${escapeHtml(d.city || "-")}, ${escapeHtml(d.region || "-")}, ${escapeHtml(d.country_name || "-")}<br><strong>ISP / Org:</strong> ${escapeHtml(d.org || "-")}<br><strong>ASN:</strong> ${escapeHtml(d.asn || "-")}`;
          return;
        }
      } catch { /* fallback */ }
      const localGeo = await R.getIP();
      out.textContent = `IP aktif: ${localGeo.ip} (${localGeo.city || "-"})`;
    };
    run();
    ws.querySelector("#ipl-go").onclick = run;
  };

  renderers["hash-base64"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Teks Input</label><textarea id="hb-in" class="tool-textarea">REYDEV TOOLS 2026</textarea></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="hb-go">Hitung Semua Hash</button></div>
      <div class="result-panel" id="hb-out" style="font-family:var(--font-mono);white-space:pre-wrap;"></div>`;
    const run = async () => {
      const txt = ws.querySelector("#hb-in").value;
      const buf = new TextEncoder().encode(txt);
      const md5Val = R.md5(txt);
      const s1 = await R.shaDigest("SHA-1", buf);
      const s256 = await R.shaDigest("SHA-256", buf);
      const s512 = await R.shaDigest("SHA-512", buf);
      const b64 = btoa(unescape(encodeURIComponent(txt)));
      ws.querySelector("#hb-out").textContent = `MD5:     ${md5Val}\nSHA-1:   ${s1}\nSHA-256: ${s256}\nSHA-512: ${s512}\nBase64:  ${b64}`;
    };
    run();
    ws.querySelector("#hb-go").onclick = run;
    ws.querySelector("#hb-in").oninput = run;
  };

  renderers["short-url"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Tautan Panjang</label><input id="su-url" class="tool-input" value="https://reydev-tools.app/fitur/liquid-glass-109"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="su-go">Buat Tautan Pendek &amp; QR</button><button type="button" class="btn btn-glass" id="su-cp">Salin</button></div>
      <div class="result-panel" id="su-out" style="font-family:var(--font-mono);"></div>
      <canvas id="su-cv" class="tool-canvas-preview"></canvas>`;
    const run = () => {
      const raw = ws.querySelector("#su-url").value.trim() || "https://reydev-tools.app";
      const code = R.md5(raw).slice(0, 6);
      const shortLink = `${location.origin}/?r=${code}`;
      ws.querySelector("#su-out").textContent = shortLink;
      R.drawQRToCanvas(ws.querySelector("#su-cv"), raw, "#1C1C1E", "#FFFFFF", 200);
    };
    run();
    ws.querySelector("#su-go").onclick = run;
    ws.querySelector("#su-cp").onclick = () => copyText(ws.querySelector("#su-out").textContent);
  };

  renderers["jarak-kota"] = (ws) => {
    const cities = {
      Jakarta: [-6.2088, 106.8456],
      "Bandar Lampung": [-5.4292, 105.261],
      Bandung: [-6.9175, 107.6191],
      Surabaya: [-7.2575, 112.7521],
      Yogyakarta: [-7.7956, 110.3695],
      Medan: [3.5952, 98.6722],
      Makassar: [-5.1477, 119.4327],
      Denpasar: [-8.6705, 115.2126],
      Singapura: [1.3521, 103.8198],
    };
    const opts = Object.keys(cities).map((c) => `<option>${c}</option>`).join("");
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Kota Asal</label><select id="jk-a" class="tool-select">${opts}</select></div>
        <div class="field-group"><label class="field-label">Kota Tujuan</label><select id="jk-b" class="tool-select">${opts}</select></div>
      </div>
      <div class="result-panel" id="jk-out"></div>`;
    ws.querySelector("#jk-b").selectedIndex = 1;
    const calc = () => {
      const [lat1, lon1] = cities[ws.querySelector("#jk-a").value];
      const [lat2, lon2] = cities[ws.querySelector("#jk-b").value];
      const toRad = (x) => (x * Math.PI) / 180;
      const R_earth = 6371;
      const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
      const km = R_earth * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      const flightMin = Math.round((km / 750) * 60 + 25);
      ws.querySelector("#jk-out").innerHTML = `Jarak garis lurus: <strong style="color:var(--blue);font-size:calc(20px * var(--fs,1));">${km.toFixed(1)} km</strong><br>Estimasi penerbangan: ~${flightMin} menit · Estimasi darat: ~${(km / 60).toFixed(1)} jam`;
    };
    calc();
    ws.querySelector("#jk-a").onchange = calc;
    ws.querySelector("#jk-b").onchange = calc;
  };

  renderers["uploader-berkas"] = (ws) => {
    ws.innerHTML = `
      <div class="drop-zone" id="ub-dz">
        <input type="file" id="ub-file" accept="*/*" style="display:none;">
        <div><strong>Klik atau seret berkas apa saja ke sini</strong></div>
        <div style="font-size:calc(12px * var(--fs,1));color:var(--ink-muted);margin-top:4px;">Mendukung Foto, Video, Audio, PDF, ZIP, HTML, JS, JSON</div>
      </div>
      <div class="result-panel" id="ub-out" style="margin-top:12px;">Belum ada berkas dipilih.</div>`;
    const handle = async (file) => {
      if (!file) return;
      const out = ws.querySelector("#ub-out");
      const meta = await R.processUploadedFile(file);
      let extra = "";
      if (meta.kind === "zip" && meta.zipEntries) {
        extra = `<div style="margin-top:8px;"><strong>Isi ZIP (${meta.zipEntries.length} entri):</strong><pre style="font-size:calc(11.5px * var(--fs,1));max-height:180px;overflow:auto;">${escapeHtml(meta.zipEntries.map((e) => `${e.name} (${formatBytes(e.uncompSize)})`).join("\n"))}</pre></div>`;
      } else if (meta.textContent) {
        extra = `<pre style="font-size:calc(12px * var(--fs,1));max-height:180px;overflow:auto;margin-top:8px;">${escapeHtml(meta.textContent.slice(0, 2000))}</pre>`;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const uri = String(reader.result);
        out.innerHTML = `<strong>${escapeHtml(file.name)}</strong> (${formatBytes(file.size)}, ${escapeHtml(meta.type)})
          <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ub-cp">Salin Data URI</button></div>${extra}`;
        out.querySelector("#ub-cp").onclick = () => copyText(uri, "Data URI tersalin");
      };
      reader.readAsDataURL(file);
    };
    ws.querySelector("#ub-dz").onclick = () => ws.querySelector("#ub-file").click();
    ws.querySelector("#ub-file").onchange = (e) => handle(e.target.files?.[0]);
  };

  renderers["base64"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Teks / Kode Base64</label><textarea id="b64-in" class="tool-textarea">Halo REYDEV TOOLS!</textarea></div>
      <div class="tool-actions-row">
        <button type="button" class="btn btn-blue" id="b64-enc">Encode Base64</button>
        <button type="button" class="btn btn-glass" id="b64-dec">Decode Base64</button>
        <button type="button" class="btn btn-glass" id="b64-cp">Salin</button>
      </div>
      <div class="drop-zone" id="b64-dz" style="margin-bottom:12px;"><input type="file" id="b64-file" style="display:none;"><span>Atau pilih/seret file apa saja (termasuk .ZIP) ke sini untuk Encode + cek isi ZIP</span></div>
      <textarea id="b64-out" class="tool-textarea" style="font-family:var(--font-mono);" readonly></textarea>
      <div class="result-panel hidden" id="b64-zip"></div>`;
    ws.querySelector("#b64-enc").onclick = () => {
      try { ws.querySelector("#b64-out").value = btoa(unescape(encodeURIComponent(ws.querySelector("#b64-in").value))); } catch { showToast("Gagal encode"); }
    };
    ws.querySelector("#b64-dec").onclick = () => {
      try { ws.querySelector("#b64-out").value = decodeURIComponent(escape(atob(ws.querySelector("#b64-in").value.trim()))); } catch { showToast("Base64 tidak valid"); }
    };
    ws.querySelector("#b64-cp").onclick = () => copyText(ws.querySelector("#b64-out").value);
    const loadFile = async (f) => {
      if (!f) return;
      if (f.name.toLowerCase().endsWith(".zip")) {
        const entries = R.parseZipDirectory(await f.arrayBuffer());
        const zb = ws.querySelector("#b64-zip");
        zb.classList.remove("hidden");
        zb.textContent = entries ? `ZIP "${f.name}" berisi ${entries.length} file:\n` + entries.slice(0, 30).map((e) => `- ${e.name}`).join("\n") : "Struktur ZIP tidak terbaca";
      }
      const r = new FileReader();
      r.onload = () => { ws.querySelector("#b64-out").value = String(r.result).split(",")[1] || ""; };
      r.readAsDataURL(f);
    };
    ws.querySelector("#b64-dz").onclick = () => ws.querySelector("#b64-file").click();
    ws.querySelector("#b64-file").onchange = (e) => loadFile(e.target.files?.[0]);
  };

  renderers["json-formatter"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Input JSON</label><textarea id="jf-in" class="tool-textarea" style="font-family:var(--font-mono);">{"app":"REYDEV TOOLS","tools":109,"glass":true}</textarea></div>
      <div class="tool-actions-row">
        <button type="button" class="btn btn-blue" id="jf-fmt">Format Rapi</button>
        <button type="button" class="btn btn-glass" id="jf-min">Minify</button>
        <button type="button" class="btn btn-glass" id="jf-cp">Salin</button>
      </div>
      <textarea id="jf-out" class="tool-textarea" style="font-family:var(--font-mono);" readonly></textarea>`;
    const run = (space) => {
      try {
        const obj = JSON.parse(ws.querySelector("#jf-in").value);
        ws.querySelector("#jf-out").value = JSON.stringify(obj, null, space);
      } catch (e) {
        ws.querySelector("#jf-out").value = `Error JSON: ${e.message}`;
      }
    };
    run(2);
    ws.querySelector("#jf-fmt").onclick = () => run(2);
    ws.querySelector("#jf-min").onclick = () => run(0);
    ws.querySelector("#jf-cp").onclick = () => copyText(ws.querySelector("#jf-out").value);
  };

  renderers["image-converter"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Pilih Gambar</label><input type="file" id="ic-file" accept="image/*" class="tool-input"></div>
        <div class="field-group"><label class="field-label">Format Tujuan</label><select id="ic-fmt" class="tool-select"><option value="image/png">PNG</option><option value="image/jpeg">JPEG</option><option value="image/webp">WebP</option></select></div>
      </div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ic-dl">Konversi &amp; Unduh</button></div>
      <canvas id="ic-cv" class="tool-canvas-preview"></canvas>`;
    let img = null;
    ws.querySelector("#ic-file").onchange = async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      img = await loadImageFileToElement(f);
      const cv = ws.querySelector("#ic-cv");
      cv.width = img.width; cv.height = img.height;
      cv.getContext("2d").drawImage(img, 0, 0);
    };
    ws.querySelector("#ic-dl").onclick = () => {
      if (!img) return showToast("Pilih gambar dahulu");
      const mime = ws.querySelector("#ic-fmt").value;
      const ext = mime.split("/")[1];
      ws.querySelector("#ic-cv").toBlob((b) => b && downloadBlob(b, `converted.${ext}`), mime, 0.92);
    };
  };

  renderers["image-compressor"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Pilih Gambar</label><input type="file" id="icm-file" accept="image/*" class="tool-input"></div>
        <div class="field-group"><label class="field-label">Kualitas (<span id="icm-qv">70</span>%)</label><input type="range" id="icm-q" min="15" max="95" value="70" class="tool-input"></div>
      </div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="icm-dl">Unduh Gambar Terkompresi</button></div>
      <div class="result-panel" id="icm-info">Pilih gambar untuk melihat perbandingan ukuran.</div>`;
    let img = null, origSize = 0, outBlob = null;
    const compress = () => {
      if (!img) return;
      const cv = document.createElement("canvas");
      cv.width = img.width; cv.height = img.height;
      cv.getContext("2d").drawImage(img, 0, 0);
      const q = Number(ws.querySelector("#icm-q").value) / 100;
      cv.toBlob((b) => {
        if (!b) return;
        outBlob = b;
        ws.querySelector("#icm-info").textContent = `Asli: ${formatBytes(origSize)} -> Hasil: ${formatBytes(b.size)} (Hemat ${Math.max(0, Math.round((1 - b.size / origSize) * 100))}%)`;
      }, "image/jpeg", q);
    };
    ws.querySelector("#icm-file").onchange = async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      origSize = f.size;
      img = await loadImageFileToElement(f);
      compress();
    };
    ws.querySelector("#icm-q").oninput = (e) => { ws.querySelector("#icm-qv").textContent = e.target.value; compress(); };
    ws.querySelector("#icm-dl").onclick = () => (outBlob ? downloadBlob(outBlob, "compressed.jpg") : showToast("Pilih gambar dahulu"));
  };

  renderers["image-resizer"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Pilih Gambar</label><input type="file" id="ir-file" accept="image/*" class="tool-input"></div>
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Lebar (px)</label><input type="number" id="ir-w" class="tool-input" value="800"></div>
        <div class="field-group"><label class="field-label">Tinggi (px)</label><input type="number" id="ir-h" class="tool-input" value="600"></div>
      </div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ir-go">Resize &amp; Pratinjau</button><button type="button" class="btn btn-glass" id="ir-dl">Unduh PNG</button></div>
      <canvas id="ir-cv" class="tool-canvas-preview"></canvas>`;
    let img = null;
    const draw = () => {
      if (!img) return;
      const cv = ws.querySelector("#ir-cv");
      cv.width = Math.max(10, Number(ws.querySelector("#ir-w").value) || img.width);
      cv.height = Math.max(10, Number(ws.querySelector("#ir-h").value) || img.height);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
    };
    ws.querySelector("#ir-file").onchange = async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      img = await loadImageFileToElement(f);
      ws.querySelector("#ir-w").value = img.width;
      ws.querySelector("#ir-h").value = img.height;
      draw();
    };
    ws.querySelector("#ir-go").onclick = draw;
    ws.querySelector("#ir-dl").onclick = () => ws.querySelector("#ir-cv").toBlob((b) => b && downloadBlob(b, "resized.png"));
  };

  renderers["text-to-pdf"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Judul Dokumen</label><input id="tp-title" class="tool-input" value="Dokumen REYDEV TOOLS"></div>
      <div class="field-group"><label class="field-label">Isi Teks</label><textarea id="tp-body" class="tool-textarea">Dokumen PDF ini dibuat langsung di browser menggunakan engine PDF murni REYDEV TOOLS tanpa server.</textarea></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="tp-dl">Buat &amp; Unduh PDF</button></div>`;
    ws.querySelector("#tp-dl").onclick = () => {
      const blob = R.buildSimplePdfBlob(ws.querySelector("#tp-title").value || "Dokumen", ws.querySelector("#tp-body").value || "");
      downloadBlob(blob, "reydev-document.pdf");
      showToast("PDF berhasil diunduh");
    };
  };

  renderers["pdf-merger"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Pilih 2 atau Lebih File PDF / Teks</label><input type="file" id="pm-files" multiple accept=".pdf,.txt" class="tool-input"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="pm-go">Gabungkan &amp; Unduh PDF</button></div>
      <div class="result-panel" id="pm-out">Pilih beberapa file untuk diekstrak kontennya menjadi satu PDF gabungan.</div>`;
    ws.querySelector("#pm-go").onclick = async () => {
      const files = Array.from(ws.querySelector("#pm-files").files || []);
      if (files.length < 2) return showToast("Pilih minimal 2 file");
      const parts = [];
      for (const f of files) {
        const raw = new TextDecoder("latin1").decode(await f.arrayBuffer());
        const txt = f.name.endsWith(".pdf") ? (raw.match(/\(([^()\\]{2,120})\)/g) || []).map((s) => s.slice(1, -1)).join(" ") || `[File PDF: ${f.name}]` : raw;
        parts.push(`--- ${f.name} ---\n${txt}`);
      }
      const blob = R.buildSimplePdfBlob("PDF Gabungan REYDEV", parts.join("\n\n"));
      downloadBlob(blob, "merged-reydev.pdf");
      ws.querySelector("#pm-out").textContent = `Berhasil menggabungkan ${files.length} berkas menjadi merged-reydev.pdf.`;
    };
  };

  renderers["pdf-to-text"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Pilih File PDF</label><input type="file" id="ptt-file" accept=".pdf" class="tool-input"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ptt-cp">Salin Teks</button></div>
      <textarea id="ptt-out" class="tool-textarea" placeholder="Hasil ekstraksi teks PDF akan muncul di sini..." readonly></textarea>`;
    ws.querySelector("#ptt-file").onchange = async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const raw = new TextDecoder("latin1").decode(await f.arrayBuffer());
      const matches = (raw.match(/\(([^()\\]{2,140})\)/g) || []).map((s) => s.slice(1, -1)).join(" ");
      ws.querySelector("#ptt-out").value = matches || "Teks terkompresi/gambar di PDF ini. Coba PDF berbasis teks atau lampirkan ke AI Chat.";
    };
    ws.querySelector("#ptt-cp").onclick = () => copyText(ws.querySelector("#ptt-out").value);
  };

  renderers["word-counter"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Teks Dokumen</label><textarea id="wcc-in" class="tool-textarea">REYDEV TOOLS menghadirkan 109 utilitas web modern berbasis iOS Manga Doodle.</textarea></div>
      <div class="result-panel" id="wcc-out"></div>`;
    const run = () => {
      const t = ws.querySelector("#wcc-in").value;
      const words = t.trim() ? t.trim().split(/\s+/).length : 0;
      const chars = t.length;
      const noSp = t.replace(/\s/g, "").length;
      const sent = t.trim() ? t.split(/[.!?]+/).filter((x) => x.trim()).length : 0;
      ws.querySelector("#wcc-out").innerHTML = `Kata: <strong>${words}</strong> · Karakter: <strong>${chars}</strong> · Tanpa Spasi: <strong>${noSp}</strong> · Kalimat: <strong>${sent}</strong> · Estimasi Baca: <strong>${Math.max(1, Math.ceil(words / 200))} mnt</strong>`;
    };
    run();
    ws.querySelector("#wcc-in").oninput = run;
  };

  renderers["case-converter"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Teks Input</label><textarea id="cc2-in" class="tool-textarea">reydev tools liquid glass</textarea></div>
      <div class="tool-actions-row">
        <button type="button" class="btn btn-blue" data-cc="upper">UPPERCASE</button>
        <button type="button" class="btn btn-glass" data-cc="lower">lowercase</button>
        <button type="button" class="btn btn-glass" data-cc="title">Title Case</button>
        <button type="button" class="btn btn-glass" data-cc="snake">snake_case</button>
        <button type="button" class="btn btn-glass" data-cc="camel">camelCase</button>
      </div>`;
    ws.querySelectorAll("[data-cc]").forEach((b) => {
      b.onclick = () => {
        const inp = ws.querySelector("#cc2-in");
        const v = inp.value;
        const m = b.getAttribute("data-cc");
        if (m === "upper") inp.value = v.toUpperCase();
        else if (m === "lower") inp.value = v.toLowerCase();
        else if (m === "title") inp.value = v.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
        else if (m === "snake") inp.value = v.trim().toLowerCase().replace(/\s+/g, "_");
        else if (m === "camel") inp.value = v.trim().toLowerCase().replace(/\s+(.)/g, (_, c) => c.toUpperCase());
      };
    });
  };

  renderers["regex-tester"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="field-group"><label class="field-label">Pola Regex</label><input id="rx-pat" class="tool-input" value="\\b\\w{6,}\\b"></div>
        <div class="field-group"><label class="field-label">Flags</label><input id="rx-flg" class="tool-input" value="gi"></div>
      </div>
      <div class="field-group"><label class="field-label">Teks Uji</label><textarea id="rx-txt" class="tool-textarea">REYDEV TOOLS menyatukan fitur modern dan Manga Doodle.</textarea></div>
      <div class="result-panel" id="rx-out"></div>`;
    const run = () => {
      try {
        const re = new RegExp(ws.querySelector("#rx-pat").value, ws.querySelector("#rx-flg").value);
        const matches = ws.querySelector("#rx-txt").value.match(re) || [];
        ws.querySelector("#rx-out").textContent = matches.length ? `Ditemukan ${matches.length} cocok: ${matches.join(", ")}` : "Tidak ada yang cocok.";
      } catch (e) {
        ws.querySelector("#rx-out").textContent = `Regex Error: ${e.message}`;
      }
    };
    run();
    ws.querySelector("#rx-pat").oninput = run;
    ws.querySelector("#rx-flg").oninput = run;
    ws.querySelector("#rx-txt").oninput = run;
  };

  renderers["jwt-decoder"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Token JWT</label><textarea id="jw-in" class="tool-textarea" style="font-family:var(--font-mono);">eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhcHAiOiJSRVlERVYgVE9PTFMiLCJyb2xlIjoiYWRtaW4ifQ.signature</textarea></div>
      <div class="result-panel" id="jw-out" style="font-family:var(--font-mono);white-space:pre-wrap;"></div>`;
    const run = () => {
      try {
        const parts = ws.querySelector("#jw-in").value.trim().split(".");
        if (parts.length < 2) throw new Error("Token harus memiliki Header.Payload");
        const dec = (s) => JSON.parse(atob(s.replace(/-/g, "+").replace(/_/g, "/")));
        ws.querySelector("#jw-out").textContent = `HEADER:\n${JSON.stringify(dec(parts[0]), null, 2)}\n\nPAYLOAD:\n${JSON.stringify(dec(parts[1]), null, 2)}`;
      } catch (e) {
        ws.querySelector("#jw-out").textContent = `Token tidak valid: ${e.message}`;
      }
    };
    run();
    ws.querySelector("#jw-in").oninput = run;
  };

  renderers["color-picker"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-3">
        <div class="field-group"><label class="field-label">Warna 1</label><input type="color" id="cp-c1" class="tool-input" value="#007AFF" style="height:46px;"></div>
        <div class="field-group"><label class="field-label">Warna 2</label><input type="color" id="cp-c2" class="tool-input" value="#EC4899" style="height:46px;"></div>
        <div class="field-group"><label class="field-label">Sudut (${"<span id='cp-dv'>135</span>deg"})</label><input type="range" id="cp-deg" min="0" max="360" value="135" class="tool-input"></div>
      </div>
      <div id="cp-prev" style="height:110px;border-radius:18px;margin:10px 0;"></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="cp-copy">Salin CSS Gradient</button></div>
      <div class="result-panel" id="cp-css" style="font-family:var(--font-mono);"></div>`;
    const draw = () => {
      const c1 = ws.querySelector("#cp-c1").value, c2 = ws.querySelector("#cp-c2").value, deg = ws.querySelector("#cp-deg").value;
      ws.querySelector("#cp-dv").textContent = deg;
      const css = `background: linear-gradient(${deg}deg, ${c1}, ${c2});`;
      ws.querySelector("#cp-prev").style.background = `linear-gradient(${deg}deg, ${c1}, ${c2})`;
      ws.querySelector("#cp-css").textContent = css;
    };
    draw();
    ws.querySelector("#cp-c1").oninput = draw;
    ws.querySelector("#cp-c2").oninput = draw;
    ws.querySelector("#cp-deg").oninput = draw;
    ws.querySelector("#cp-copy").onclick = () => copyText(ws.querySelector("#cp-css").textContent);
  };

  renderers["bmi-age-calc"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-3">
        <div class="field-group"><label class="field-label">Berat (kg)</label><input type="number" id="ba-w" class="tool-input" value="62"></div>
        <div class="field-group"><label class="field-label">Tinggi (cm)</label><input type="number" id="ba-h" class="tool-input" value="170"></div>
        <div class="field-group"><label class="field-label">Tanggal Lahir</label><input type="date" id="ba-dob" class="tool-input" value="2002-08-15"></div>
      </div>
      <div class="result-panel" id="ba-out"></div>`;
    const run = () => {
      const w = Number(ws.querySelector("#ba-w").value) || 0;
      const h = (Number(ws.querySelector("#ba-h").value) || 1) / 100;
      const bmi = w / (h * h);
      const cat = bmi < 18.5 ? "Kurus" : bmi < 25 ? "Ideal" : bmi < 30 ? "Berlebih" : "Obesitas";
      const dob = new Date(ws.querySelector("#ba-dob").value);
      let ageStr = "-";
      if (!isNaN(dob.getTime())) {
        const diff = new Date(Date.now() - dob.getTime());
        ageStr = `${Math.max(0, diff.getUTCFullYear() - 1970)} tahun`;
      }
      ws.querySelector("#ba-out").innerHTML = `BMI: <strong style="color:var(--blue);font-size:calc(18px * var(--fs,1));">${bmi.toFixed(1)}</strong> (${cat})<br>Usia Saat Ini: <strong>${ageStr}</strong>`;
    };
    run();
    ws.querySelector("#ba-w").oninput = run;
    ws.querySelector("#ba-h").oninput = run;
    ws.querySelector("#ba-dob").onchange = run;
  };

  renderers["scientific-calculator"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Ekspresi Matematika</label><input id="sc-in" class="tool-input" style="font-family:var(--font-mono);font-size:calc(18px * var(--fs,1));" value="sin(30 * pi / 180) + sqrt(144)"></div>
      <div class="tool-actions-row">
        <button type="button" class="btn btn-blue" id="sc-eq">Hitung (=)</button>
        <button type="button" class="btn btn-glass" data-sc-ins="sin(">sin</button>
        <button type="button" class="btn btn-glass" data-sc-ins="cos(">cos</button>
        <button type="button" class="btn btn-glass" data-sc-ins="sqrt(">sqrt</button>
        <button type="button" class="btn btn-glass" data-sc-ins="log(">log10</button>
      </div>
      <div class="result-panel" id="sc-out" style="font-family:var(--font-mono);font-size:calc(20px * var(--fs,1));font-weight:700;"></div>`;
    const calc = () => {
      const raw = ws.querySelector("#sc-in").value.trim();
      if (!/^[0-9+\-*/().,\sA-Za-z]+$/.test(raw)) return (ws.querySelector("#sc-out").textContent = "Karakter tidak diizinkan.");
      try {
        const expr = raw
          .replace(/\bpi\b/gi, "Math.PI")
          .replace(/\be\b/g, "Math.E")
          .replace(/\bsqrt\(/gi, "Math.sqrt(")
          .replace(/\bsin\(/gi, "Math.sin(")
          .replace(/\bcos\(/gi, "Math.cos(")
          .replace(/\btan\(/gi, "Math.tan(")
          .replace(/\blog\(/gi, "Math.log10(")
          .replace(/\bpow\(/gi, "Math.pow(");
        const val = Function(`"use strict"; return (${expr});`)();
        ws.querySelector("#sc-out").textContent = String(val);
      } catch {
        ws.querySelector("#sc-out").textContent = "Ekspresi tidak valid";
      }
    };
    calc();
    ws.querySelector("#sc-eq").onclick = calc;
    ws.querySelectorAll("[data-sc-ins]").forEach((b) => {
      b.onclick = () => { ws.querySelector("#sc-in").value += b.getAttribute("data-sc-ins"); ws.querySelector("#sc-in").focus(); };
    });
  };

  renderers["aes-encrypt"] = (ws) => {
    ws.innerHTML = `
      <div class="field-group"><label class="field-label">Kata Sandi Enkripsi</label><input id="ae-key" class="tool-input" value="kunci-rahasia-reydev"></div>
      <div class="field-group"><label class="field-label">Pesan / Ciphertext Base64</label><textarea id="ae-txt" class="tool-textarea">Pesan rahasia terenkripsi AES-GCM 256-bit.</textarea></div>
      <div class="tool-actions-row"><button type="button" class="btn btn-blue" id="ae-enc">Enkripsi</button><button type="button" class="btn btn-glass" id="ae-dec">Dekripsi</button></div>
      <textarea id="ae-out" class="tool-textarea" style="font-family:var(--font-mono);" readonly></textarea>`;
    const getKey = async (pass, salt) => {
      const km = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveKey"]);
      return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, km, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    };
    ws.querySelector("#ae-enc").onclick = async () => {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await getKey(ws.querySelector("#ae-key").value, salt);
      const enc = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(ws.querySelector("#ae-txt").value));
      const joined = new Uint8Array(28 + enc.byteLength);
      joined.set(salt, 0); joined.set(iv, 16); joined.set(new Uint8Array(enc), 28);
      ws.querySelector("#ae-out").value = btoa(String.fromCharCode(...joined));
    };
    ws.querySelector("#ae-dec").onclick = async () => {
      try {
        const bin = Uint8Array.from(atob(ws.querySelector("#ae-txt").value.trim()), (c) => c.charCodeAt(0));
        const key = await getKey(ws.querySelector("#ae-key").value, bin.slice(0, 16));
        const dec = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bin.slice(16, 28) }, key, bin.slice(28));
        ws.querySelector("#ae-out").value = new TextDecoder().decode(dec);
      } catch {
        ws.querySelector("#ae-out").value = "Gagal mendekripsi. Periksa kata sandi atau ciphertext.";
      }
    };
  };

  renderers["pomodoro-stopwatch"] = (ws) => {
    ws.innerHTML = `
      <div class="tool-grid-2">
        <div class="result-panel" style="text-align:center;">
          <div style="font-size:calc(11px * var(--fs,1));font-weight:700;color:var(--blue);">POMODORO FOKUS</div>
          <div id="pm-clock" style="font-size:calc(36px * var(--fs,1));font-weight:800;font-family:var(--font-mono);margin:8px 0;">25:00</div>
          <div class="tool-actions-row" style="justify-content:center;">
            <button type="button" class="btn btn-blue" id="pm-start">Mulai</button>
            <button type="button" class="btn btn-glass" id="pm-reset">Reset</button>
          </div>
        </div>
        <div class="result-panel" style="text-align:center;">
          <div style="font-size:calc(11px * var(--fs,1));font-weight:700;color:var(--green);">STOPWATCH</div>
          <div id="sw-clock" style="font-size:calc(36px * var(--fs,1));font-weight:800;font-family:var(--font-mono);margin:8px 0;">00:00.0</div>
          <div class="tool-actions-row" style="justify-content:center;">
            <button type="button" class="btn btn-blue" id="sw-toggle">Start / Pause</button>
            <button type="button" class="btn btn-glass" id="sw-reset">Reset</button>
          </div>
        </div>
      </div>`;
    let pSec = 1500, pIv = null, sMs = 0, sIv = null;
    const drawP = () => { ws.querySelector("#pm-clock").textContent = `${String(Math.floor(pSec / 60)).padStart(2, "0")}:${String(pSec % 60).padStart(2, "0")}`; };
    ws.querySelector("#pm-start").onclick = () => {
      if (pIv) { clearInterval(pIv); pIv = null; return; }
      pIv = setInterval(() => { if (pSec > 0) { pSec--; drawP(); } else clearInterval(pIv); }, 1000);
    };
    ws.querySelector("#pm-reset").onclick = () => { clearInterval(pIv); pIv = null; pSec = 1500; drawP(); };
    ws.querySelector("#sw-toggle").onclick = () => {
      if (sIv) { clearInterval(sIv); sIv = null; return; }
      const start = Date.now() - sMs;
      sIv = setInterval(() => {
        sMs = Date.now() - start;
        const m = String(Math.floor(sMs / 60000)).padStart(2, "0");
        const s = String(Math.floor((sMs % 60000) / 1000)).padStart(2, "0");
        const d = Math.floor((sMs % 1000) / 100);
        ws.querySelector("#sw-clock").textContent = `${m}:${s}.${d}`;
      }, 100);
    };
    ws.querySelector("#sw-reset").onclick = () => { clearInterval(sIv); sIv = null; sMs = 0; ws.querySelector("#sw-clock").textContent = "00:00.0"; };
    state.activeCleanup = () => { clearInterval(pIv); clearInterval(sIv); };
  };

  /* ------------------------------------------------------------------------
     DISPATCHER FOR ALL 109 TOOLS
     ------------------------------------------------------------------------ */
  window.__reydevRenderTool = function (tool, ws) {
    ws.innerHTML = "";
    const fn = renderers[tool.id];
    if (typeof fn === "function") {
      fn(ws, tool);
    } else {
      ws.innerHTML = `<div class="result-panel"><strong>${escapeHtml(tool.name)}</strong><p>${escapeHtml(tool.desc)}</p></div>`;
    }
  };

  /* ------------------------------------------------------------------------
     GLOBAL EVENT LISTENERS & PWA LIFECYCLE
     ------------------------------------------------------------------------ */
  function openSettingsModal() {
    document.getElementById("settings-backdrop").classList.remove("hidden");
  }
  function closeSettingsModal() {
    document.getElementById("settings-backdrop").classList.add("hidden");
  }
  function openShareModal() {
    const tool = TOOLS.find((t) => t.id === state.activeToolId);
    const url = `${location.origin}${location.pathname}#${tool ? tool.id : "home"}`;
    const text = `Coba ${tool ? tool.name : "REYDEV TOOLS"} — 109 utilitas web & AI Chat di REYDEV TOOLS!`;
    document.getElementById("share-wa-link").href = `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`;
    document.getElementById("share-tg-link").href = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
    document.getElementById("share-copy-btn").onclick = () => copyText(url, "Tautan disalin");
    document.getElementById("share-backdrop").classList.remove("hidden");
  }
  function closeShareModal() {
    document.getElementById("share-backdrop").classList.add("hidden");
  }

  function setupPWA() {
    // No offline worker: it served stale pages. Remove one left by an older version.
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => r.unregister())).catch(() => {});
    }
    const row = document.getElementById("pwa-install-row");
    const btn = document.getElementById("pwa-install-btn");
    const desc = document.getElementById("pwa-install-desc");
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;

    if (isIos && !isStandalone && row && desc && btn) {
      row.classList.remove("hidden");
      desc.textContent = "Di Safari iOS, ketuk tombol Share lalu pilih Add to Home Screen.";
      btn.textContent = "Panduan iOS";
      btn.onclick = () => showToast("Ketuk ikon Bagikan di Safari -> Tambah ke Layar Utama");
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      state.deferredPwaPrompt = e;
      if (row) row.classList.remove("hidden");
      if (btn) {
        btn.textContent = "Install App";
        btn.onclick = async () => {
          if (!state.deferredPwaPrompt) return;
          state.deferredPwaPrompt.prompt();
          await state.deferredPwaPrompt.userChoice;
          state.deferredPwaPrompt = null;
          row.classList.add("hidden");
        };
      }
    });
  }

  function bindGlobalEvents() {
    // Sidebar open/close
    document.getElementById("header-menu-btn")?.addEventListener("click", R.openSidebar);
    document.getElementById("ai-menu-btn")?.addEventListener("click", R.openSidebar);
    document.getElementById("sidebar-close-mobile")?.addEventListener("click", R.closeSidebar);
    document.getElementById("mobile-backdrop")?.addEventListener("click", R.closeSidebar);

    // Header & Brand actions
    document.getElementById("sidebar-brand-btn")?.addEventListener("click", () => R.setView("home"));
    document.getElementById("header-brand-btn")?.addEventListener("click", () => R.setView("home"));
    document.getElementById("header-settings-btn")?.addEventListener("click", openSettingsModal);
    document.getElementById("open-ui-settings-btn")?.addEventListener("click", openSettingsModal);
    document.getElementById("toggle-theme-btn")?.addEventListener("click", () => R.applyTheme(state.theme === "dark" ? "light" : "dark"));

    // Home refresh IP
    document.getElementById("refresh-ip-btn")?.addEventListener("click", () => {
      R.getIP();
      showToast("Memperbarui IP & Lokasi...");
    });

    // Search inputs (Sidebar & Tools page ONLY)
    document.getElementById("sidebar-search-input")?.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      const ti = document.getElementById("tools-search-input");
      if (ti) ti.value = state.searchQuery;
      document.getElementById("clear-search-btn")?.classList.toggle("hidden", !state.searchQuery);
      if (state.view !== "tools") R.setView("tools");
      else R.renderTools(false);
    });

    document.getElementById("tools-search-input")?.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      const si = document.getElementById("sidebar-search-input");
      if (si) si.value = state.searchQuery;
      document.getElementById("clear-search-btn")?.classList.toggle("hidden", !state.searchQuery);
      R.renderTools(false);
    });

    document.getElementById("clear-search-btn")?.addEventListener("click", () => {
      state.searchQuery = "";
      document.getElementById("tools-search-input").value = "";
      document.getElementById("sidebar-search-input").value = "";
      document.getElementById("clear-search-btn").classList.add("hidden");
      R.renderTools(false);
    });

    document.getElementById("reset-filter-btn")?.addEventListener("click", () => {
      state.searchQuery = "";
      state.activeCategory = "ALL";
      document.getElementById("tools-search-input").value = "";
      document.getElementById("sidebar-search-input").value = "";
      document.getElementById("clear-search-btn").classList.add("hidden");
      R.renderCategoryPills();
      R.renderSidebarCategories();
      R.renderTools(false);
    });

    // Tool workspace buttons
    document.getElementById("tool-back-btn")?.addEventListener("click", () => R.goBack("tools"));
    document.getElementById("active-tool-fav-btn")?.addEventListener("click", () => state.activeToolId && R.toggleFavorite(state.activeToolId));
    document.getElementById("active-tool-pin-btn")?.addEventListener("click", () => state.activeToolId && R.toggleHotbarPin(state.activeToolId));
    document.getElementById("active-tool-share-btn")?.addEventListener("click", openShareModal);
    document.getElementById("clear-collection-btn")?.addEventListener("click", () => {
      state.history = [];
      saveJSON(STORAGE_KEYS.HISTORY, []);
      R.setView("history");
      showToast("Riwayat dibersihkan");
    });

    // Settings Modal
    document.getElementById("settings-close-btn")?.addEventListener("click", closeSettingsModal);
    document.getElementById("settings-backdrop")?.addEventListener("click", (e) => { if (e.target.id === "settings-backdrop") closeSettingsModal(); });
    document.getElementById("share-close-btn")?.addEventListener("click", closeShareModal);
    document.getElementById("share-backdrop")?.addEventListener("click", (e) => { if (e.target.id === "share-backdrop") closeShareModal(); });

    document.getElementById("reset-all-data-btn")?.addEventListener("click", () => {
      Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
      location.reload();
    });

    // Hotbar context menu
    const ctx = document.getElementById("hotbar-context-menu");
    document.getElementById("hotbar-list")?.addEventListener("contextmenu", (e) => {
      const pill = e.target.closest("[data-hotbar-id]");
      if (!pill) return;
      const id = pill.getAttribute("data-hotbar-id");
      if (id === "ai-chat-shortcut") return;
      e.preventDefault();
      state.ctxToolId = id;
      ctx.style.left = `${Math.min(e.clientX, window.innerWidth - 190)}px`;
      ctx.style.top = `${Math.min(e.clientY, window.innerHeight - 100)}px`;
      ctx.classList.remove("hidden");
    });
    document.getElementById("ctx-open-tool")?.addEventListener("click", () => {
      ctx.classList.add("hidden");
      if (state.ctxToolId) R.openTool(state.ctxToolId);
    });
    document.getElementById("ctx-unpin-tool")?.addEventListener("click", () => {
      ctx.classList.add("hidden");
      if (state.ctxToolId) R.toggleHotbarPin(state.ctxToolId);
    });

    // AI chat controls live in ai.js
    if (R.bindAi) R.bindAi();

    // Command Palette
    document.getElementById("cmd-backdrop")?.addEventListener("click", (e) => { if (e.target.id === "cmd-backdrop") R.closeCommandPalette(); });
    document.getElementById("cmd-input")?.addEventListener("input", (e) => {
      state.cmdIndex = 0;
      R.renderCommandResults(e.target.value);
    });
    document.getElementById("cmd-input")?.addEventListener("keydown", (e) => {
      const items = document.querySelectorAll("#cmd-results [data-cmd-tool]");
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.cmdIndex = (state.cmdIndex + 1) % items.length;
        R.renderCommandResults(e.target.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.cmdIndex = (state.cmdIndex - 1 + items.length) % items.length;
        R.renderCommandResults(e.target.value);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = items[state.cmdIndex]?.getAttribute("data-cmd-tool");
        if (chosen) { R.closeCommandPalette(); R.openTool(chosen); }
      }
    });

    // Global Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        R.openCommandPalette();
      } else if (e.key === "Escape") {
        R.closeCommandPalette();
        closeSettingsModal();
        closeShareModal();
        ctx?.classList.add("hidden");
      }
    });

    // Delegated Clicks across App
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#hotbar-context-menu")) ctx?.classList.add("hidden");

      const favBtn = e.target.closest("[data-fav-tool]");
      if (favBtn) {
        e.stopPropagation();
        R.toggleFavorite(favBtn.getAttribute("data-fav-tool"));
        return;
      }

      const openBtn = e.target.closest("[data-open-tool]");
      if (openBtn) {
        R.openTool(openBtn.getAttribute("data-open-tool"));
        return;
      }

      const navBtn = e.target.closest("[data-nav]");
      if (navBtn) {
        const target = navBtn.getAttribute("data-nav");
        closeSettingsModal();
        R.setView(target);
        return;
      }

      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        state.activeCategory = catBtn.getAttribute("data-cat");
        // Picking a category in the side menu lands on that category's list, not the top of Tools.
        const fromSidebar = Boolean(catBtn.closest("#sidebar"));
        if (state.view !== "tools") R.setView("tools", { scrollTo: "grid" });
        else {
          R.renderCategoryPills();
          R.renderSidebarCategories();
          R.renderTools(false);
          if (fromSidebar) R.scrollToToolsGrid();
        }
        R.syncHistory();
        R.closeSidebar();
        return;
      }

      const blurBtn = e.target.closest("[data-blur-set]");
      if (blurBtn) { R.applyBlur(blurBtn.getAttribute("data-blur-set")); return; }
      const themeBtn = e.target.closest("[data-theme-set]");
      if (themeBtn) { R.applyTheme(themeBtn.getAttribute("data-theme-set")); return; }
      const fontBtn = e.target.closest("[data-font-set]");
      if (fontBtn) { R.applyFont(fontBtn.getAttribute("data-font-set")); return; }

      const aiPrompt = e.target.closest("[data-ai-prompt]");
      if (aiPrompt) { R.handleAiSubmit(aiPrompt.getAttribute("data-ai-prompt")); return; }

      const aiSelect = e.target.closest("[data-ai-select]");
      if (aiSelect) {
        state.aiActiveId = aiSelect.getAttribute("data-ai-select");
        R.persistAiSessions();
        R.renderAiSessions();
        R.renderAiMessages();
        document.getElementById("ai-history-drawer").classList.add("hidden");
        return;
      }

      const aiDel = e.target.closest("[data-ai-del]");
      if (aiDel) {
        const id = aiDel.getAttribute("data-ai-del");
        state.aiSessions = state.aiSessions.filter((s) => s.id !== id);
        if (state.aiActiveId === id) state.aiActiveId = state.aiSessions[0]?.id || null;
        R.ensureActiveAiSession();
        R.persistAiSessions();
        R.renderAiSessions();
        R.renderAiMessages();
        return;
      }

      const aiCopy = e.target.closest("[data-ai-copy]");
      if (aiCopy) {
        const idx = Number(aiCopy.getAttribute("data-ai-copy"));
        const s = R.ensureActiveAiSession();
        if (s.messages[idx]) copyText(s.messages[idx].text, "Jawaban AI disalin");
        return;
      }

      const aiRegen = e.target.closest("[data-ai-regen]");
      if (aiRegen) { R.regenerateAiAt(); return; }

      const rmPending = e.target.closest("[data-remove-pending]");
      if (rmPending) {
        state.pendingFiles.splice(Number(rmPending.getAttribute("data-remove-pending")), 1);
        R.renderPendingFiles();
        return;
      }

      const cmdTool = e.target.closest("[data-cmd-tool]");
      if (cmdTool) {
        R.closeCommandPalette();
        R.openTool(cmdTool.getAttribute("data-cmd-tool"));
      }
    });

    // Keyboard support for .tool-card
    document.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.classList?.contains("tool-card")) {
        e.preventDefault();
        R.openTool(e.target.getAttribute("data-open-tool"));
      }
    });
  }

  function init() {
    R.applyTheme(state.theme);
    R.applyBlur(state.blur);
    R.applyFont(state.font);
    R.renderSidebarCategories();
    R.renderHotbar();

    // Home status widgets
    R.greeting();
    R.jamRealtime();
    R.baterai();
    R.getIP();
    R.checkStatus();
    R.loadBreakingNews();

    bindGlobalEvents();
    R.initHistory();
    setupPWA();

    window.addEventListener("online", R.checkStatus);
    window.addEventListener("offline", R.checkStatus);
  }

  // Started by src/routes/index.tsx once every script file has loaded.
  window.__reydevInit = () => {
    if (window.__reydevStarted) return;
    window.__reydevStarted = true;
    init();
  };
})();
;
/* ==========================================================================
   MANGA UI — replaces the browser's own pick lists, colour pickers and date
   pickers with manga-panel versions, everywhere in the app (tools included).
   window.__mangaUI.openPicker() is also used by the AI model picker.
   ========================================================================== */
(function () {
  "use strict";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const CHEVRON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>';
  let open = null;

  function closePanel() {
    if (!open) return;
    const { root, anchor, onKey } = open;
    open = null;
    document.removeEventListener("keydown", onKey, true);
    root.remove();
    if (anchor && anchor.isConnected) anchor.focus({ preventScroll: true });
  }

  // Shows a manga panel next to its anchor (a bottom sheet on phones). build(body, close) fills it.
  function openPanel({ anchor, title, build, wide }) {
    closePanel();
    const root = document.createElement("div");
    const sheet = window.innerWidth < 640;
    root.className = `mg-layer${sheet ? " mg-sheet" : ""}`;
    root.innerHTML = `<div class="mg-pop mg-panel${wide ? " mg-wide" : ""}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="mg-head"><span class="mg-title">${esc(title)}</span><button type="button" class="mg-x" aria-label="Tutup">&#10005;</button></div>
      <div class="mg-body"></div></div>`;
    const pop = root.firstElementChild;
    const onKey = (e) => {
      if (e.key === "Escape") { e.stopPropagation(); closePanel(); }
    };
    open = { root, anchor, onKey };
    root.addEventListener("pointerdown", (e) => { if (e.target === root) closePanel(); });
    pop.querySelector(".mg-x").addEventListener("click", closePanel);
    document.addEventListener("keydown", onKey, true);
    document.body.appendChild(root);
    build(pop.querySelector(".mg-body"), closePanel);

    if (!sheet && anchor) {
      const r = anchor.getBoundingClientRect();
      const width = Math.max(r.width, wide ? 300 : 230);
      pop.style.width = `${Math.min(width, window.innerWidth - 24)}px`;
      const h = pop.offsetHeight;
      const below = window.innerHeight - r.bottom - 16;
      const top = below >= Math.min(h, 260) || below > r.top ? r.bottom + 8 : Math.max(12, r.top - 8 - h);
      pop.style.maxHeight = `${Math.max(180, window.innerHeight - top - 14)}px`;
      pop.style.top = `${top}px`;
      pop.style.left = `${Math.max(12, Math.min(r.left, window.innerWidth - pop.offsetWidth - 18))}px`;
    }
    return pop;
  }

  // groups: [{ label, options: [{ value, label, hint, disabled }] }], or pass options for a flat list.
  function openPicker({ anchor, title, groups, options, value, onPick }) {
    const sets = groups || [{ label: "", options: options || [] }];
    const total = sets.reduce((n, g) => n + g.options.length, 0);
    openPanel({
      anchor,
      title,
      build(body, close) {
        body.innerHTML = `${total > 12 ? '<input type="search" class="mg-search" placeholder="Cari..." aria-label="Cari pilihan">' : ""}<div class="mg-list" role="listbox">${sets
          .map((g) => `${g.label ? `<div class="mg-group">${esc(g.label)}</div>` : ""}${g.options
            .map((o) => `<button type="button" class="mg-opt" role="option" data-v="${esc(o.value)}" aria-selected="${String(o.value) === String(value)}"${o.disabled ? " disabled" : ""}><span class="mg-opt-label">${esc(o.label)}</span>${o.hint ? `<span class="mg-opt-hint">${esc(o.hint)}</span>` : ""}</button>`)
            .join("")}`)
          .join("")}</div>`;
        const list = body.querySelector(".mg-list");
        const visible = () => Array.from(list.querySelectorAll(".mg-opt:not([hidden]):not([disabled])"));
        list.addEventListener("click", (e) => {
          const opt = e.target.closest(".mg-opt");
          if (!opt) return;
          close();
          onPick(opt.dataset.v);
        });
        body.addEventListener("keydown", (e) => {
          if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
          e.preventDefault();
          const items = visible();
          const i = items.indexOf(document.activeElement);
          const next = items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length] || items[0];
          if (next) next.focus();
        });
        const search = body.querySelector(".mg-search");
        if (search) {
          search.addEventListener("input", () => {
            const q = search.value.trim().toLowerCase();
            list.querySelectorAll(".mg-opt").forEach((o) => { o.hidden = Boolean(q) && !o.textContent.toLowerCase().includes(q); });
          });
        }
        const current = list.querySelector('[aria-selected="true"]') || list.querySelector(".mg-opt");
        requestAnimationFrame(() => {
          if (!current) return;
          current.scrollIntoView({ block: "nearest" });
          current.focus({ preventScroll: true });
        });
      },
    });
  }

  const fire = (el) => {
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  };
  const labelOf = (el) => {
    const own = el.getAttribute("aria-label");
    if (own) return own;
    const lab = (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)) || el.closest("label") || (el.closest(".field-group") || document).querySelector(".field-label");
    return lab && el.closest(".field-group, label") ? lab.textContent.trim() : "";
  };

  // Hides the browser control and puts a manga button in its place; the original keeps holding the value.
  function proxy(el, cls, refresh, onOpen) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `mg-field ${cls}`;
    const label = labelOf(el);
    if (label) btn.setAttribute("aria-label", label);
    el.classList.add("mg-native");
    el.tabIndex = -1;
    el.setAttribute("aria-hidden", "true");
    el.after(btn);
    const sync = () => {
      btn.disabled = el.disabled;
      btn.hidden = el.hidden || el.classList.contains("hidden") || el.style.display === "none";
      refresh(btn);
    };
    el.__mg = sync;
    el.addEventListener("change", sync);
    el.addEventListener("input", sync);
    new MutationObserver(sync).observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ["disabled", "class", "style", "hidden"] });
    btn.addEventListener("click", () => onOpen(btn, label));
    sync();
  }

  function enhanceSelect(sel) {
    proxy(
      sel,
      "mg-select",
      (btn) => {
        const o = sel.options[sel.selectedIndex];
        btn.innerHTML = `<span class="mg-field-text">${esc(o ? o.textContent.trim() : "Pilih")}</span>${CHEVRON}`;
      },
      (btn, label) => {
        const toOpt = (o) => ({ value: o.value, label: o.textContent.trim(), disabled: o.disabled });
        const groups = [];
        let loose = null;
        Array.from(sel.children).forEach((c) => {
          if (c.tagName === "OPTGROUP") { groups.push({ label: c.label, options: Array.from(c.children).map(toOpt) }); loose = null; }
          else { if (!loose) groups.push((loose = { label: "", options: [] })); loose.options.push(toOpt(c)); }
        });
        openPicker({ anchor: btn, title: (label || "Pilih").toUpperCase(), groups, value: sel.value, onPick: (v) => { sel.value = v; fire(sel); } });
      }
    );
  }

  const SWATCHES = ["#000000", "#1c1c1e", "#525560", "#8e8e93", "#d1d5db", "#ffffff", "#ff3b30", "#ff6b6b", "#ff9500", "#f59e0b", "#ffcc00", "#fde68a", "#34c759", "#10b981", "#00c7be", "#06b6d4", "#007aff", "#3b82f6", "#5856d6", "#8b5cf6", "#af52de", "#ec4899", "#ff2d55", "#a16207"];
  function enhanceColor(inp) {
    proxy(
      inp,
      "mg-color",
      (btn) => { btn.innerHTML = `<span class="mg-swatch" style="background:${esc(inp.value)}"></span><span class="mg-field-text">${esc(inp.value.toUpperCase())}</span>`; },
      (btn, label) => {
        openPanel({
          anchor: btn,
          title: (label || "Warna").toUpperCase(),
          wide: true,
          build(body, close) {
            body.innerHTML = `<div class="mg-swatches">${SWATCHES.map((c) => `<button type="button" class="mg-sw" data-c="${c}" style="background:${c}" aria-label="${c}" aria-pressed="${c === inp.value.toLowerCase()}"></button>`).join("")}</div>
              <form class="mg-hex"><span class="mg-swatch mg-hex-prev" style="background:${esc(inp.value)}"></span><input type="text" class="mg-hex-in" value="${esc(inp.value)}" maxlength="7" spellcheck="false" aria-label="Kode warna hex"><button type="submit" class="mg-btn">Pakai</button></form>`;
            const hex = body.querySelector(".mg-hex-in");
            const prev = body.querySelector(".mg-hex-prev");
            const valid = () => /^#[0-9a-fA-F]{6}$/.test(hex.value.trim());
            const pick = (c) => { inp.value = c.toLowerCase(); fire(inp); close(); };
            body.querySelector(".mg-swatches").addEventListener("click", (e) => { const sw = e.target.closest(".mg-sw"); if (sw) pick(sw.dataset.c); });
            hex.addEventListener("input", () => { if (valid()) prev.style.background = hex.value.trim(); });
            body.querySelector(".mg-hex").addEventListener("submit", (e) => { e.preventDefault(); if (valid()) pick(hex.value.trim()); else hex.focus(); });
          },
        });
      }
    );
  }

  const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
  function enhanceDate(inp) {
    proxy(
      inp,
      "mg-date",
      (btn) => {
        const m = inp.value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        btn.innerHTML = `<span class="mg-field-text">${m ? `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}` : "Pilih tanggal"}</span>${CHEVRON}`;
      },
      (btn, label) => {
        const now = new Date();
        const cur = inp.value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        let y = cur ? Number(cur[1]) : now.getFullYear();
        let mo = cur ? Number(cur[2]) - 1 : now.getMonth();
        openPanel({
          anchor: btn,
          title: (label || "Tanggal").toUpperCase(),
          wide: true,
          build(body, close) {
            const pick = (v) => { inp.value = v; fire(inp); close(); };
            const draw = () => {
              const first = (new Date(y, mo, 1).getDay() + 6) % 7;
              const days = new Date(y, mo + 1, 0).getDate();
              const today = iso(now.getFullYear(), now.getMonth(), now.getDate());
              let cells = "";
              for (let i = 0; i < first; i++) cells += "<span></span>";
              for (let d = 1; d <= days; d++) {
                const v = iso(y, mo, d);
                cells += `<button type="button" class="mg-day${v === today ? " is-today" : ""}" data-d="${v}" aria-pressed="${v === inp.value}">${d}</button>`;
              }
              body.innerHTML = `<div class="mg-cal-nav"><button type="button" class="mg-btn" data-step="-1" aria-label="Bulan sebelumnya">&#8249;</button><strong>${MONTHS[mo]} ${y}</strong><button type="button" class="mg-btn" data-step="1" aria-label="Bulan berikutnya">&#8250;</button></div>
                <div class="mg-cal-dow">${["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => `<span>${d}</span>`).join("")}</div>
                <div class="mg-cal">${cells}</div>
                <div class="mg-cal-foot"><button type="button" class="mg-btn" data-set="${today}">Hari ini</button><button type="button" class="mg-btn" data-set="">Hapus</button></div>`;
            };
            body.addEventListener("click", (e) => {
              const step = e.target.closest("[data-step]");
              if (step) {
                mo += Number(step.dataset.step);
                if (mo < 0) { mo = 11; y--; } else if (mo > 11) { mo = 0; y++; }
                return draw();
              }
              const day = e.target.closest("[data-d]");
              if (day) return pick(day.dataset.d);
              const set = e.target.closest("[data-set]");
              if (set) pick(set.dataset.set);
            });
            draw();
          },
        });
      }
    );
  }

  function enhance(root) {
    if (!root.querySelectorAll) return;
    const all = root.matches && root.matches("select, input") ? [root] : [];
    root.querySelectorAll("select, input[type=color], input[type=date]").forEach((el) => all.push(el));
    all.forEach((el) => {
      if (el.__mg || el.hasAttribute("data-native")) return;
      if (el.tagName === "SELECT") { if (!el.multiple) enhanceSelect(el); }
      else if (el.type === "color") enhanceColor(el);
      else if (el.type === "date") enhanceDate(el);
    });
  }

  // A value set from code (not by the visitor) fires no event, so the manga button is told directly.
  [[HTMLSelectElement, "value"], [HTMLSelectElement, "selectedIndex"], [HTMLInputElement, "value"]].forEach(([ctor, prop]) => {
    const d = Object.getOwnPropertyDescriptor(ctor.prototype, prop);
    Object.defineProperty(ctor.prototype, prop, {
      configurable: true,
      enumerable: d.enumerable,
      get() { return d.get.call(this); },
      set(v) { d.set.call(this, v); if (this.__mg) this.__mg(); },
    });
  });

  window.__mangaUI = { openPicker, openPanel, closePanel, enhance };
  enhance(document.body);
  new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) enhance(n); }))).observe(document.body, { childList: true, subtree: true });
})();
;
/* ==========================================================================
   REYDEV AI — real models (OpenAI / Anthropic / Google), streaming replies,
   any-file attachments, dictation, voice chat, spoken replies, terminal.
   Loaded after script.js; fills window.__reydev with the chat functions.
   ========================================================================== */
(function () {
  "use strict";
  const R = window.__reydev;
  const { state, STORAGE_KEYS, ICONS, loadJSON, saveJSON, escapeHtml, showToast, copyText, formatBytes, downloadBlob, TOOLS } = R;
  const $ = (id) => document.getElementById(id);

  STORAGE_KEYS.AI_VOICE = "reydev_ai_voice_v4";

  // Keys match src/lib/reydev-models.ts on the server.
  const MODELS = [
    { key: "auto", name: "Auto (REYDEV AI)", short: "Auto", vendor: "REYDEV", note: "Pilihan bawaan" },
    { key: "gpt-6-astra", name: "GPT-6 Astra", short: "GPT-6 Astra", vendor: "OpenAI" },
    { key: "gpt-6.2-sol", name: "GPT-6.2 Sol", short: "GPT-6.2 Sol", vendor: "OpenAI" },
    { key: "gpt-6-luna", name: "GPT-6 Luna", short: "GPT-6 Luna", vendor: "OpenAI" },
    { key: "claude-opus-5-5", name: "Claude Opus 5.5", short: "Opus 5.5", vendor: "Anthropic" },
    { key: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", short: "Sonnet 5.5", vendor: "Anthropic" },
    { key: "claude-haiku-5-5", name: "Claude Haiku 5.5", short: "Haiku 5.5", vendor: "Anthropic" },
    { key: "gemini-4-hydrogen", name: "Gemini 4 Hydrogen", short: "Gemini 4", vendor: "Google" },
    { key: "gemini-3.8-flash", name: "Gemini 3.8 Flash", short: "Gemini 3.8", vendor: "Google" },
  ];
  const modelByKey = (key) => MODELS.find((m) => m.key === key) || MODELS[0];
  // Choices saved by the old version ("REY GPT", ...) map onto the real models.
  const LEGACY = { "REY GPT": "gpt-6-astra", "REY Claude": "claude-sonnet-5-5", "REY Gemini": "gemini-4-hydrogen" };
  state.aiModel = modelByKey(LEGACY[state.aiModel] || state.aiModel).key;
  state.aiVoice = loadJSON(STORAGE_KEYS.AI_VOICE, "ceria");
  state.aiBusy = false;

  const SVG = {
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>',
    stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2.5" /></svg>',
    wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="10" x2="4" y2="14" /><line x1="8" y1="6" x2="8" y2="18" /><line x1="12" y1="3" x2="12" y2="21" /><line x1="16" y1="7" x2="16" y2="17" /><line x1="20" y1="10" x2="20" y2="14" /></svg>',
    speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></svg>',
    speakerOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" /></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4" /></svg>',
  };

  /* ------------------------------------------------------------------------
     SESSIONS
     ------------------------------------------------------------------------ */
  function createNewAiSession() {
    const s = { id: `chat_${Date.now()}`, title: "Chat Baru", messages: [] };
    state.aiSessions.unshift(s);
    state.aiActiveId = s.id;
    persistAiSessions();
    return s;
  }

  function ensureActiveAiSession() {
    if (!state.aiSessions.length) return createNewAiSession();
    if (!state.aiSessions.some((s) => s.id === state.aiActiveId)) state.aiActiveId = state.aiSessions[0].id;
    return state.aiSessions.find((s) => s.id === state.aiActiveId);
  }

  // Saved chats keep the words and a short excerpt of each file; the file bytes stay in memory only.
  function persistAiSessions() {
    const compact = state.aiSessions.slice(0, 20).map((s) => ({
      id: s.id,
      title: s.title,
      messages: s.messages.slice(-40).map((m) => ({
        id: m.id,
        role: m.role,
        text: m.text,
        source: m.source,
        ctx: m.ctx ? m.ctx.slice(0, 6000) : "",
        attachments: (m.attachments || []).map((a) => ({ id: a.id, name: a.name, size: a.size, type: a.type, ext: a.ext, kind: a.kind })),
      })),
    }));
    saveJSON(STORAGE_KEYS.AI_SESSIONS, compact);
    saveJSON(STORAGE_KEYS.AI_ACTIVE, state.aiActiveId);
  }

  function renderAiSessions() {
    const list = $("ai-session-list");
    if (!list) return;
    list.innerHTML = state.aiSessions
      .map(
        (s) => `<div class="ai-session-item ${s.id === state.aiActiveId ? "active" : ""}">
        <button type="button" class="ai-session-title" data-ai-select="${s.id}">${escapeHtml(s.title)}</button>
        <button type="button" class="ai-session-del" data-ai-del="${s.id}" aria-label="Hapus chat">${ICONS.trash}</button>
      </div>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     FILES — every type is read in the browser and handed to the model as text
     or images: text/code, ZIP (contents), DOCX/PPTX/XLSX, PDF, images, video
     frames, audio (transcript), and a byte summary for anything else.
     ------------------------------------------------------------------------ */
  const runtimeFileUrls = new Map();
  const TEXT_EXTS = new Set("txt html htm js mjs cjs ts tsx jsx css scss sass less json jsonl md mdx xml svg csv tsv py php sql env yaml yml sh bash zsh bat ps1 ini conf cfg toml log c h cpp hpp cc cs java kt kts swift go rs rb lua dart vue svelte astro gradle properties gitignore dockerfile makefile tex srt vtt ics rtf lock".split(" "));
  const FILE_CHARS = 60000;
  const MESSAGE_CHARS = 150000;

  const extOf = (name) => (name.includes(".") ? name.split(".").pop() : name).toLowerCase();
  const isTextName = (name) => TEXT_EXTS.has(extOf(name));

  function looksLikeText(bytes) {
    const n = Math.min(bytes.length, 4096);
    if (!n) return false;
    let odd = 0;
    for (let i = 0; i < n; i++) {
      const b = bytes[i];
      if (b === 0) return false;
      if (b < 9 || (b > 13 && b < 32)) odd++;
    }
    return odd / n < 0.03;
  }

  const xmlText = (xml, tag) =>
    (xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "g")) || [])
      .map((t) => t.replace(/<[^>]+>/g, ""))
      .join(" ")
      .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'");

  // Reads a ZIP-based file: the entry list, plus the text of readable entries.
  function readZip(bytes, ext) {
    const fz = window.fflate;
    const entries = [];
    const texts = {};
    const office = ext === "docx" || ext === "pptx" || ext === "xlsx" || ext === "odt";
    const wanted = (f) => {
      entries.push({ name: f.name, size: f.originalSize });
      if (f.name.endsWith("/") || f.originalSize > 1500000) return false;
      if (ext === "docx") return f.name === "word/document.xml";
      if (ext === "odt") return f.name === "content.xml";
      if (ext === "pptx") return /^ppt\/slides\/slide\d+\.xml$/.test(f.name);
      if (ext === "xlsx") return f.name === "xl/sharedStrings.xml";
      return isTextName(f.name);
    };
    const files = fz.unzipSync(bytes, { filter: wanted });
    let budget = FILE_CHARS;
    let doc = "";
    Object.keys(files).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).forEach((name) => {
      const raw = fz.strFromU8(files[name]);
      if (ext === "docx") doc += raw.replace(/<\/w:p>/g, "\n").replace(/<[^>]+>/g, "");
      else if (ext === "odt") doc += raw.replace(/<\/text:p>/g, "\n").replace(/<[^>]+>/g, "");
      else if (ext === "pptx") doc += `--- ${name.split("/").pop()} ---\n${xmlText(raw, "a:t")}\n`;
      else if (ext === "xlsx") doc += xmlText(raw, "t");
      else if (budget > 0 && looksLikeText(files[name])) {
        texts[name] = raw.slice(0, Math.min(budget, 20000));
        budget -= texts[name].length;
      }
    });
    return { entries, texts, doc: office ? doc.slice(0, FILE_CHARS) : "" };
  }

  let pdfjsPromise = null;
  async function readPdf(buffer) {
    try {
      if (!pdfjsPromise) {
        const base = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/";
        pdfjsPromise = import(`${base}pdf.min.mjs`).then((lib) => {
          lib.GlobalWorkerOptions.workerSrc = `${base}pdf.worker.min.mjs`;
          return lib;
        });
      }
      const lib = await pdfjsPromise;
      const pdf = await lib.getDocument({ data: buffer.slice(0) }).promise;
      let out = "";
      for (let p = 1; p <= Math.min(pdf.numPages, 60) && out.length < FILE_CHARS; p++) {
        const content = await (await pdf.getPage(p)).getTextContent();
        out += `--- Halaman ${p} ---\n${content.items.map((it) => it.str || "").join(" ")}\n`;
      }
      return { text: out.slice(0, FILE_CHARS), pages: pdf.numPages };
    } catch {
      pdfjsPromise = null;
      const raw = new TextDecoder("latin1").decode(buffer);
      return { text: (raw.match(/\(([^()\\]{2,160})\)/g) || []).slice(0, 400).map((s) => s.slice(1, -1)).join(" ").slice(0, FILE_CHARS), pages: 0 };
    }
  }

  function canvasToJpeg(source, w, h, max) {
    const scale = Math.min(1, max / Math.max(w, h));
    const cv = document.createElement("canvas");
    cv.width = Math.max(1, Math.round(w * scale));
    cv.height = Math.max(1, Math.round(h * scale));
    const ctx = cv.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.drawImage(source, 0, 0, cv.width, cv.height);
    return { mimeType: "image/jpeg", data: cv.toDataURL("image/jpeg", 0.85).split(",")[1] };
  }

  async function readImage(file) {
    const bmp = await createImageBitmap(file);
    const out = canvasToJpeg(bmp, bmp.width, bmp.height, 1568);
    out.width = bmp.width;
    out.height = bmp.height;
    if (bmp.close) bmp.close();
    return out;
  }

  // Three still frames stand in for a video, since the models read images, not video.
  function readVideoFrames(url) {
    return new Promise((resolve) => {
      const v = document.createElement("video");
      const frames = [];
      let stops = [];
      const finish = () => { clearTimeout(timer); v.removeAttribute("src"); v.load(); resolve({ frames, duration: v.duration || 0 }); };
      const timer = setTimeout(finish, 9000);
      v.muted = true;
      v.playsInline = true;
      v.preload = "auto";
      v.onerror = finish;
      v.onloadedmetadata = () => {
        const d = Number.isFinite(v.duration) ? v.duration : 0;
        stops = [0.1, 0.5, 0.9].map((f) => d * f);
        v.currentTime = stops.shift();
      };
      v.onseeked = () => {
        try { frames.push(canvasToJpeg(v, v.videoWidth, v.videoHeight, 768)); } catch { /* frame not readable */ }
        if (stops.length) v.currentTime = stops.shift();
        else finish();
      };
      v.src = url;
    });
  }

  async function transcribeBlob(blob, name) {
    const q = new URLSearchParams({ lang: "id" });
    if (name) q.set("name", name);
    const res = await fetch(`/api/ai/transcribe?${q}`, { method: "POST", headers: { "Content-Type": blob.type || "audio/webm" }, body: blob });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Gagal mengenali suara");
    return String(data.text || "");
  }

  function byteSummary(bytes) {
    const head = Array.from(bytes.slice(0, 48)).map((b) => b.toString(16).padStart(2, "0")).join(" ");
    const strings = [];
    let run = "";
    const n = Math.min(bytes.length, 400000);
    for (let i = 0; i < n && strings.join(" ").length < 1500; i++) {
      const b = bytes[i];
      if (b >= 32 && b < 127) run += String.fromCharCode(b);
      else { if (run.length >= 6) strings.push(run); run = ""; }
    }
    return `48 byte pertama (hex): ${head}\nTeks yang terbaca di dalam file: ${strings.join(" | ").slice(0, 1500) || "(tidak ada)"}`;
  }

  async function processUploadedFile(file) {
    const id = `file_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const url = URL.createObjectURL(file);
    runtimeFileUrls.set(id, url);
    const ext = extOf(file.name);
    const type = file.type || "application/octet-stream";
    const meta = { id, name: file.name, size: file.size, type, ext, kind: "binary", textContent: "", note: "", zipEntries: null, zipTexts: null, images: [] };

    try {
      if (type.startsWith("image/") && ext !== "svg") {
        meta.kind = "image";
        const img = await readImage(file);
        meta.images = [{ mimeType: img.mimeType, data: img.data }];
        meta.note = `Gambar ${img.width}x${img.height} piksel, disertakan untuk dilihat.`;
      } else if (type.startsWith("video/")) {
        meta.kind = "video";
        const { frames, duration } = await readVideoFrames(url);
        meta.images = frames;
        meta.note = `Video berdurasi ${duration ? duration.toFixed(1) : "?"} detik. ${frames.length ? `${frames.length} cuplikan frame (awal, tengah, akhir) disertakan sebagai gambar; suaranya tidak disertakan.` : "Frame tidak bisa dibaca di perangkat ini."}`;
      } else if (type.startsWith("audio/")) {
        meta.kind = "audio";
        if (file.size <= 24 * 1024 * 1024) {
          try {
            meta.textContent = await transcribeBlob(file, file.name);
            meta.note = "Transkrip ucapan dari audio:";
          } catch (e) {
            meta.note = `Audio tidak bisa ditranskrip (${e.message}).`;
          }
        } else meta.note = "Audio lebih dari 24 MB, tidak ditranskrip.";
      } else {
        const buffer = await file.arrayBuffer();
        const bytes = new Uint8Array(buffer);
        const isZip = bytes[0] === 0x50 && bytes[1] === 0x4b && (bytes[2] === 0x03 || bytes[2] === 0x05);
        if (ext === "pdf" || type === "application/pdf") {
          meta.kind = "pdf";
          const pdf = await readPdf(buffer);
          meta.textContent = pdf.text;
          meta.note = pdf.text.trim() ? `Teks PDF${pdf.pages ? ` (${pdf.pages} halaman)` : ""}:` : "PDF ini tidak berisi teks yang bisa dibaca (kemungkinan hasil pindai).";
        } else if (isZip && file.size <= 150 * 1024 * 1024) {
          const zip = readZip(bytes, ext);
          meta.kind = zip.doc ? "doc" : "zip";
          meta.zipEntries = zip.entries;
          meta.zipTexts = zip.texts;
          meta.textContent = zip.doc;
        } else if (isTextName(file.name) || type.startsWith("text/") || looksLikeText(bytes)) {
          meta.kind = "text";
          meta.textContent = new TextDecoder("utf-8").decode(bytes.slice(0, FILE_CHARS * 2)).slice(0, FILE_CHARS);
        } else {
          meta.note = byteSummary(bytes);
        }
      }
    } catch (e) {
      meta.note = `Isi file tidak bisa dibaca (${e && e.message ? e.message : "format tidak didukung"}).`;
    }
    return meta;
  }

  function buildFileContextText(attachments) {
    if (!attachments || !attachments.length) return "";
    const fence = "```";
    return attachments
      .map((att) => {
        const head = `[Lampiran: ${att.name} — ${att.type}, ${formatBytes(att.size)}]`;
        if (att.kind === "zip") {
          const all = att.zipEntries || [];
          const list = all.slice(0, 400).map((e) => `  - ${e.name} (${formatBytes(e.size)})`).join("\n");
          const bodies = Object.keys(att.zipTexts || {}).map((n) => `--- ${n} ---\n${fence}${extOf(n)}\n${att.zipTexts[n]}\n${fence}`).join("\n");
          return `${head}\nArsip berisi ${all.length} entri:\n${list || "  (kosong)"}${all.length > 400 ? "\n  ..." : ""}${bodies ? `\n\nIsi file teks di dalam arsip:\n${bodies}` : ""}`;
        }
        if (att.textContent) return `${head}\n${att.note ? `${att.note}\n` : ""}${fence}${att.kind === "text" ? att.ext : ""}\n${att.textContent}\n${fence}`;
        return `${head}\n${att.note}`;
      })
      .join("\n\n")
      .slice(0, MESSAGE_CHARS);
  }

  async function addFiles(files) {
    if (!files.length) return;
    showToast(files.length > 1 ? `Membaca ${files.length} file...` : `Membaca ${files[0].name}...`);
    for (const f of files) {
      state.pendingFiles.push(await processUploadedFile(f));
      renderPendingFiles();
    }
    refreshSendButton();
  }

  function renderPendingFiles() {
    const box = $("ai-pending-files");
    if (!box) return;
    box.classList.toggle("hidden", !state.pendingFiles.length);
    box.innerHTML = state.pendingFiles
      .map((f, i) => `<div class="ai-pending-chip"><span>${escapeHtml(f.name)} (${formatBytes(f.size)})</span><button type="button" data-remove-pending="${i}" aria-label="Hapus ${escapeHtml(f.name)}">${ICONS.close}</button></div>`)
      .join("");
    refreshSendButton();
  }

  /* ------------------------------------------------------------------------
     MARKDOWN (small and safe: everything is escaped before any tag is added)
     ------------------------------------------------------------------------ */
  const RUNNABLE = new Set(["js", "javascript", "mjs", "html"]);

  function inlineMd(text) {
    return escapeHtml(text)
      .replace(/`([^`\n]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/g, "$1<em>$2</em>")
      .replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  }

  function blockMd(text) {
    return text
      .split("\n")
      .map((line) => {
        const h = line.match(/^(#{1,4})\s+(.*)$/);
        if (h) return `<div class="md-h md-h${h[1].length}">${inlineMd(h[2])}</div>`;
        const li = line.match(/^(\s*)([-*•]|\d+[.)])\s+(.*)$/);
        if (li) return `<div class="md-li" style="margin-left:${Math.min(li[1].length, 8) * 6}px"><span class="md-bullet">${/\d/.test(li[2]) ? escapeHtml(li[2]) : "•"}</span><span>${inlineMd(li[3])}</span></div>`;
        if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) return '<hr class="md-hr">';
        if (!line.trim()) return '<div class="md-gap"></div>';
        return `<div>${inlineMd(line)}</div>`;
      })
      .join("");
  }

  function md(src) {
    const parts = String(src || "").split(/```/);
    return parts
      .map((part, i) => {
        if (i % 2 === 0) return blockMd(part.replace(/^\n+|\n+$/g, ""));
        const nl = part.indexOf("\n");
        const lang = (nl === -1 ? "" : part.slice(0, nl)).trim().toLowerCase();
        const code = (nl === -1 ? part : part.slice(nl + 1)).replace(/\n$/, "");
        return `<div class="ai-code"><div class="ai-code-head"><span>${escapeHtml(lang || "kode")}</span><span class="ai-code-btns">${RUNNABLE.has(lang) ? '<button type="button" data-code-run>Jalankan</button>' : ""}<button type="button" data-code-copy>Salin</button></span></div><pre data-lang="${escapeHtml(lang)}"><code>${escapeHtml(code)}</code></pre></div>`;
      })
      .join("");
  }

  function codeBlocksOf(text) {
    const parts = String(text || "").split(/```/);
    const out = [];
    for (let i = 1; i < parts.length; i += 2) {
      const nl = parts[i].indexOf("\n");
      out.push({ lang: (nl === -1 ? "" : parts[i].slice(0, nl)).trim().toLowerCase(), code: nl === -1 ? parts[i] : parts[i].slice(nl + 1) });
    }
    return out;
  }

  /* ------------------------------------------------------------------------
     RENDER
     ------------------------------------------------------------------------ */
  function renderAttachmentsHTML(attachments) {
    if (!attachments || !attachments.length) return "";
    const meta = (a, url) => `<div class="ai-att-meta"><span>${escapeHtml(a.name)}</span>${url ? `<a href="${url}" download="${escapeHtml(a.name)}" class="ai-att-dl">Unduh</a>` : ""}</div>`;
    return `<div class="ai-att-list">${attachments
      .map((a) => {
        const url = runtimeFileUrls.get(a.id);
        if (a.kind === "image" && url) return `<div><img src="${url}" alt="${escapeHtml(a.name)}" class="ai-att-image">${meta(a, url)}</div>`;
        if (a.kind === "video" && url) return `<div><video controls preload="none" src="${url}" class="ai-att-video"></video>${meta(a, url)}</div>`;
        if (a.kind === "audio" && url) return `<div><audio controls preload="none" src="${url}" class="ai-att-audio"></audio>${meta(a)}</div>`;
        return `<div class="ai-att-file-card">${ICONS.file}<div class="ai-att-file-text"><div class="ai-att-file-name">${escapeHtml(a.name)}</div><div class="ai-att-file-size">${formatBytes(a.size)}</div></div>${url ? `<a href="${url}" download="${escapeHtml(a.name)}" class="ai-att-dl">Unduh</a>` : ""}</div>`;
      })
      .join("")}</div>`;
  }

  function nearBottom() {
    return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 160;
  }
  function scrollAiToEnd() {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "auto" });
  }

  const sourceLabel = (m) => m.source || modelByKey(state.aiModel).name;

  function renderAiMessages(isTyping = false) {
    const hero = $("ai-empty-hero");
    const thread = $("ai-messages-thread");
    if (!thread || !hero) return;
    const session = ensureActiveAiSession();
    const hasMsgs = session.messages.length > 0 || isTyping;
    hero.classList.toggle("hidden", hasMsgs);
    thread.classList.toggle("hidden", !hasMsgs);

    thread.innerHTML = session.messages
      .map((m, idx) => {
        const user = m.role === "user";
        return `<div class="ai-bubble-row ${user ? "user" : "bot"}">
        <div class="ai-bubble">${renderAttachmentsHTML(m.attachments)}<div class="md">${user ? escapeHtml(m.text).replace(/\n/g, "<br>") : md(m.text)}</div></div>
        ${user ? "" : `<div class="ai-bubble-actions">
          <span>${escapeHtml(sourceLabel(m))}${m.mood ? ` · Alya lagi ${MOOD_LABELS[m.mood]}` : ""}</span>
          <button type="button" class="ai-mini-btn" data-ai-speak="${idx}">${SVG.play}<span>Dengar</span></button>
          <button type="button" class="ai-mini-btn" data-ai-copy="${idx}">${ICONS.copy}<span>Salin</span></button>
          <button type="button" class="ai-mini-btn" data-ai-regen="${idx}">${ICONS.refresh}<span>Ulang</span></button>
          ${tts.playingIdx === idx ? '<span class="ai-tts-credit">Powered by ElevenLabs</span>' : ""}
        </div>`}
      </div>`;
      })
      .join("");

    if (isTyping) {
      const row = document.createElement("div");
      row.className = "ai-bubble-row bot";
      row.innerHTML = `<div class="ai-bubble"><div class="md" id="ai-live-md"><div class="typing-dots"><span></span><span></span><span></span></div></div></div><div class="ai-bubble-actions"><span>${escapeHtml(modelByKey(state.aiModel).name)} sedang menulis...</span></div>`;
      thread.appendChild(row);
    }
    if (state.view === "ai") scrollAiToEnd();
  }

  /* ------------------------------------------------------------------------
     CHAT — streamed from /api/ai/chat
     ------------------------------------------------------------------------ */
  let abortCtl = null;

  const MOOD_LABELS = { ceria: "ceria", manja: "manja", malu: "malu-malu", marah: "marah", ngambek: "ngambek", sedih: "sedih", kalem: "kalem" };

  // The model opens each reply with [mood:key]; split it off (and hide it while it is still arriving).
  function splitMood(raw) {
    const m = /^\s*\[mood:\s*([a-z]+)\s*\]\s*/i.exec(raw);
    if (m) return { mood: MOOD_LABELS[m[1].toLowerCase()] ? m[1].toLowerCase() : "", text: raw.slice(m[0].length) };
    if (/^\s*\[[^\]]{0,20}$/.test(raw)) return { mood: "", text: "" };
    return { mood: "", text: raw };
  }

  function localDay() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function toApiMessages(session) {
    const recent = session.messages.slice(-20);
    let imageTurns = 0;
    const out = [];
    for (let i = recent.length - 1; i >= 0; i--) {
      const m = recent[i];
      const user = m.role === "user";
      const images = user && imageTurns < 2 ? (m.attachments || []).flatMap((a) => a.images || []).slice(0, 6) : [];
      if (images.length) imageTurns++;
      const text = user && m.ctx ? `${m.ctx}\n\n${m.text}` : m.mood ? `[mood:${m.mood}]\n${m.text}` : m.text;
      if (!text && !images.length) continue;
      out.unshift({ role: user ? "user" : "assistant", text: text.slice(0, 190000), ...(images.length ? { images } : {}) });
    }
    while (out.length && out[0].role !== "user") out.shift();
    return out;
  }

  async function streamChat(payload, onDelta, signal) {
    const res = await fetch("/api/ai/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), signal });
    if (!res.ok || !res.body) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || "Layanan AI sedang bermasalah. Coba lagi.");
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buf = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      let nl;
      while ((nl = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, nl);
        buf = buf.slice(nl + 1);
        if (!line) continue;
        const ev = JSON.parse(line);
        if (ev.t === "d") onDelta(ev.v);
        else if (ev.t === "e") throw new Error(ev.v);
      }
    }
  }

  // Asks the model about the session as it stands and appends its reply. Returns the reply text.
  async function generateReply(session, opts = {}) {
    if (state.aiBusy) return "";
    state.aiBusy = true;
    abortCtl = new AbortController();
    refreshSendButton();
    renderAiMessages(true);

    const model = modelByKey(state.aiModel);
    let raw = "";
    let text = "";
    let mood = "";
    let failed = "";
    let frame = 0;
    const paint = () => {
      frame = 0;
      const live = $("ai-live-md");
      if (!live) return;
      const stick = nearBottom();
      live.innerHTML = md(text);
      if (stick && state.view === "ai") scrollAiToEnd();
    };
    try {
      await streamChat({ model: model.key, voice: Boolean(opts.voice), day: localDay(), messages: toApiMessages(session) }, (delta) => {
        raw += delta;
        ({ mood, text } = splitMood(raw));
        if (opts.onText) opts.onText(text);
        if (!frame) frame = requestAnimationFrame(paint);
      }, abortCtl.signal);
    } catch (e) {
      if (e && e.name !== "AbortError") failed = e.message || "Layanan AI sedang bermasalah. Coba lagi.";
    }
    if (frame) cancelAnimationFrame(frame);
    const stopped = abortCtl.signal.aborted;
    abortCtl = null;
    state.aiBusy = false;

    if (failed && !text) {
      showToast(failed);
      text = `Maaf, jawaban gagal dibuat: ${failed}`;
    } else if (!text) {
      text = stopped ? "(Dihentikan sebelum ada jawaban.)" : "(Model tidak memberikan jawaban. Coba ulangi.)";
    } else if (failed) {
      text += `\n\n(Jawaban terputus: ${failed})`;
    }
    session.messages.push({ id: `msg_${Date.now()}`, role: "bot", text, mood, source: model.name, attachments: [] });
    state.aiMood = mood;
    persistAiSessions();
    renderAiMessages(false);
    refreshSendButton();

    if (state.aiTtsEnabled && !opts.voice && !failed && !stopped) speakMessage(session.messages.length - 1);
    return failed ? "" : text;
  }

  async function handleAiSubmit(promptText, opts = {}) {
    const text = (promptText || "").trim();
    const attachments = [...state.pendingFiles];
    if ((!text && !attachments.length) || state.aiBusy) return "";

    const session = ensureActiveAiSession();
    if (session.title === "Chat Baru") session.title = (text || attachments[0].name || "Percakapan").slice(0, 32);
    session.messages.push({
      id: `msg_${Date.now()}`,
      role: "user",
      text: text || (attachments.length === 1 ? `Tolong analisis file ${attachments[0].name}.` : `Tolong analisis ${attachments.length} file ini.`),
      attachments,
      ctx: buildFileContextText(attachments),
    });
    state.pendingFiles = [];
    renderPendingFiles();
    persistAiSessions();
    renderAiSessions();
    return generateReply(session, opts);
  }

  async function regenerateAiAt() {
    if (state.aiBusy) return;
    const session = ensureActiveAiSession();
    let idx = -1;
    session.messages.forEach((m, i) => { if (m.role === "user") idx = i; });
    if (idx === -1) return showToast("Belum ada pesan untuk diulang");
    session.messages = session.messages.slice(0, idx + 1);
    await generateReply(session);
  }

  function refreshSendButton() {
    const btn = $("ai-send-btn");
    const inp = $("ai-input");
    if (!btn || !inp) return;
    const mode = state.aiBusy ? "stop" : inp.value.trim() || state.pendingFiles.length ? "send" : "voice";
    if (btn.dataset.mode === mode) return;
    btn.dataset.mode = mode;
    btn.innerHTML = mode === "stop" ? SVG.stop : mode === "send" ? SVG.send : SVG.wave;
    btn.setAttribute("aria-label", mode === "stop" ? "Hentikan jawaban" : mode === "send" ? "Kirim pesan" : "Mulai obrolan suara");
    btn.title = mode === "voice" ? "Obrolan Suara" : "";
  }

  /* ------------------------------------------------------------------------
     SPEECH OUT — anime-girl voice from /api/ai/speech
     ------------------------------------------------------------------------ */
  const tts = { audio: null, cache: new Map(), playingIdx: -1, unlocked: false, token: 0 };
  const SILENCE = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=";

  function ttsAudio() {
    if (!tts.audio) tts.audio = new Audio();
    return tts.audio;
  }
  // Phones only allow sound that starts from a tap; one silent play during a tap opens the door for later replies.
  function unlockAudio() {
    if (tts.unlocked) return;
    tts.unlocked = true;
    const a = ttsAudio();
    a.src = SILENCE;
    a.play().catch(() => { tts.unlocked = false; });
  }

  function speechText(text) {
    let t = String(text || "")
      .replace(/```[\s\S]*?(```|$)/g, " (kodenya ada di layar) ")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/https?:\/\/\S+/g, "")
      .replace(/[*_#>|~]+/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (t.length > 900) {
      const cut = t.slice(0, 900);
      const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
      t = stop > 300 ? cut.slice(0, stop + 1) : cut;
    }
    return t;
  }

  function stopSpeaking() {
    tts.token++;
    if (tts.audio) { tts.audio.pause(); tts.audio.onended = null; tts.audio.onerror = null; }
    if (tts.playingIdx !== -1) { tts.playingIdx = -1; if (state.view === "ai" && !state.aiBusy) renderKeepingScroll(); }
  }

  function renderKeepingScroll() {
    const y = window.scrollY;
    renderAiMessages(false);
    window.scrollTo({ top: y, behavior: "auto" });
  }

  // Resolves when the audio finishes (or could not be played).
  async function speak(text, mood = "") {
    const clean = speechText(text);
    stopSpeaking();
    if (!clean) return;
    const token = tts.token;
    const key = `${state.aiVoice}|${mood}|${clean}`;
    let url = tts.cache.get(key);
    if (!url) {
      const res = await fetch("/api/ai/speech", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: clean, voice: state.aiVoice, mood }) });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Suara AI gagal dibuat");
      }
      url = URL.createObjectURL(await res.blob());
      tts.cache.set(key, url);
    }
    if (token !== tts.token) return;
    const a = ttsAudio();
    await new Promise((resolve) => {
      a.onended = resolve;
      a.onerror = resolve;
      a.src = url;
      a.play().catch(() => { showToast("Ketuk tombol Dengar untuk memutar suara"); resolve(); });
    });
  }

  async function speakMessage(idx) {
    const m = ensureActiveAiSession().messages[idx];
    if (!m) return;
    if (tts.playingIdx === idx) return stopSpeaking();
    try {
      const done = speak(m.text, m.mood || "");
      tts.playingIdx = idx;
      renderKeepingScroll();
      await done;
    } catch (e) {
      showToast(e.message);
    }
    if (tts.playingIdx === idx) { tts.playingIdx = -1; renderKeepingScroll(); }
  }

  function applyVoice(voice) {
    state.aiVoice = ["ceria", "lembut", "dewasa"].includes(voice) ? voice : "ceria";
    saveJSON(STORAGE_KEYS.AI_VOICE, state.aiVoice);
    document.querySelectorAll("[data-voice-set]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-voice-set") === state.aiVoice));
  }

  /* ------------------------------------------------------------------------
     SPEECH IN — microphone recording, sent to /api/ai/transcribe
     ------------------------------------------------------------------------ */
  // opts.auto stops by itself after the speaker goes quiet (voice chat); otherwise call stop().
  async function record(opts = {}) {
    if (!navigator.mediaDevices || !window.MediaRecorder) throw new Error("Browser ini belum mendukung perekaman suara");
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch {
      throw new Error("Izin mikrofon ditolak. Izinkan mikrofon untuk situs ini.");
    }
    const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((m) => MediaRecorder.isTypeSupported(m));
    const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
    const chunks = [];
    let spoke = !opts.auto;
    let raf = 0;
    let actx = null;
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    const result = new Promise((resolve) => {
      rec.onstop = () => {
        cancelAnimationFrame(raf);
        stream.getTracks().forEach((t) => t.stop());
        if (actx) actx.close().catch(() => {});
        resolve({ blob: new Blob(chunks, { type: (rec.mimeType || "audio/webm").split(";")[0] }), spoke });
      };
    });
    const stop = () => { if (rec.state !== "inactive") rec.stop(); };
    rec.start();

    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) {
      actx = new AC();
      const analyser = actx.createAnalyser();
      analyser.fftSize = 1024;
      actx.createMediaStreamSource(stream).connect(analyser);
      const data = new Uint8Array(analyser.fftSize);
      const started = performance.now();
      let lastVoice = started;
      const tick = () => {
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) { const v = (data[i] - 128) / 128; sum += v * v; }
        const level = Math.sqrt(sum / data.length);
        const now = performance.now();
        if (opts.onLevel) opts.onLevel(level);
        if (level > 0.045) { spoke = true; lastVoice = now; }
        if (opts.auto) {
          if (spoke && now - lastVoice > 1500) return stop();
          if (!spoke && now - started > 10000) return stop();
        }
        if (now - started > 90000) return stop();
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }
    return { stop, result };
  }

  let dictation = null;
  async function toggleDictation() {
    const btn = $("ai-mic-btn");
    if (dictation) return dictation.stop();
    try {
      dictation = await record();
    } catch (e) {
      return showToast(e.message);
    }
    btn.classList.add("listening");
    btn.setAttribute("aria-pressed", "true");
    showToast("Merekam... ketuk mikrofon lagi jika selesai");
    const { blob } = await dictation.result;
    dictation = null;
    btn.classList.remove("listening");
    btn.setAttribute("aria-pressed", "false");
    if (blob.size < 1200) return showToast("Tidak ada suara yang terekam");
    showToast("Mengubah suara jadi teks...");
    try {
      const said = await transcribeBlob(blob);
      if (!said) return showToast("Suaranya tidak terdengar jelas");
      const inp = $("ai-input");
      inp.value = (inp.value ? `${inp.value.trimEnd()} ` : "") + said;
      autoGrow();
      refreshSendButton();
      inp.focus();
    } catch (e) {
      showToast(e.message);
    }
  }

  /* ------------------------------------------------------------------------
     VOICE CHAT — listen, think, speak, repeat
     ------------------------------------------------------------------------ */
  const vc = { active: false, rec: null, el: null };
  const VC_STATUS = { listen: "Mendengarkan...", think: "Berpikir...", speak: "Berbicara...", idle: "Menyiapkan..." };

  function vcBuild() {
    const el = document.createElement("div");
    el.className = "vc-overlay hidden";
    el.id = "vc-overlay";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Obrolan suara");
    const mascot = (window.__reydevAssets && window.__reydevAssets.mascot) || "";
    el.innerHTML = `<div class="vc-panel mg-panel">
      <div class="vc-title">OBROLAN SUARA</div>
      <div class="vc-avatar" id="vc-avatar" data-state="idle">${mascot ? `<img src="${mascot}" alt="" width="220" height="220">` : ""}</div>
      <div class="vc-status" id="vc-status" aria-live="polite">${VC_STATUS.idle}</div>
      <p class="vc-line vc-you" id="vc-you"></p>
      <p class="vc-line vc-ai" id="vc-ai"></p>
      <button type="button" class="mg-btn vc-end" id="vc-end">Selesai</button>
      <div class="vc-credit">Powered by ElevenLabs</div>
    </div>`;
    document.body.appendChild(el);
    el.querySelector("#vc-end").addEventListener("click", vcStop);
    vc.el = el;
  }

  function vcSet(status) {
    $("vc-avatar").dataset.state = status;
    $("vc-status").textContent = VC_STATUS[status];
  }

  async function vcStart() {
    if (vc.active || state.aiBusy) return;
    unlockAudio();
    stopSpeaking();
    if (!vc.el) vcBuild();
    vc.active = true;
    vc.el.classList.remove("hidden");
    $("vc-you").textContent = "";
    $("vc-ai").textContent = "Silakan bicara, aku dengarkan.";
    const avatar = $("vc-avatar");
    while (vc.active) {
      vcSet("listen");
      try {
        vc.rec = await record({ auto: true, onLevel: (l) => avatar.style.setProperty("--lvl", Math.min(1, l * 6).toFixed(2)) });
      } catch (e) {
        showToast(e.message);
        break;
      }
      const { blob, spoke } = await vc.rec.result;
      vc.rec = null;
      avatar.style.setProperty("--lvl", "0");
      if (!vc.active) break;
      if (!spoke) continue;
      vcSet("think");
      let said = "";
      try { said = await transcribeBlob(blob); } catch (e) { showToast(e.message); continue; }
      if (!vc.active) break;
      if (!said.trim()) continue;
      $("vc-you").textContent = said;
      $("vc-ai").textContent = "";
      const reply = await handleAiSubmit(said, { voice: true, onText: (t) => { $("vc-ai").textContent = t; } });
      if (!vc.active) break;
      if (!reply) { $("vc-ai").textContent = "Maaf, aku gagal menjawab. Coba ulangi."; continue; }
      vcSet("speak");
      try { await speak(reply, state.aiMood || ""); } catch (e) { showToast(e.message); }
    }
    vcStop();
  }

  function vcStop() {
    if (!vc.active) return;
    vc.active = false;
    if (vc.rec) vc.rec.stop();
    if (abortCtl) abortCtl.abort();
    stopSpeaking();
    vc.el.classList.add("hidden");
  }

  /* ------------------------------------------------------------------------
     MODEL PICKER (manga sheet)
     ------------------------------------------------------------------------ */
  function applyModel(key, quiet) {
    state.aiModel = modelByKey(key).key;
    saveJSON(STORAGE_KEYS.AI_MODEL, state.aiModel);
    const lbl = $("ai-model-label");
    const picked = modelByKey(state.aiModel);
    if (lbl) lbl.textContent = picked.short;
    const btn = $("ai-model-btn");
    if (btn) btn.setAttribute("aria-label", `Model AI: ${picked.name}. Ganti model`);
    if (!quiet) showToast(`Model aktif: ${modelByKey(state.aiModel).name}`);
  }

  function openModelPicker() {
    const groups = [];
    MODELS.forEach((m) => {
      let g = groups.find((x) => x.label === m.vendor);
      if (!g) groups.push((g = { label: m.vendor, options: [] }));
      g.options.push({ value: m.key, label: m.name, hint: m.note || "" });
    });
    window.__mangaUI.openPicker({ anchor: $("ai-model-btn"), title: "PILIH MODEL AI", groups, value: state.aiModel, onPick: (v) => applyModel(v) });
  }

  /* ------------------------------------------------------------------------
     TERMINAL
     ------------------------------------------------------------------------ */
  const term = { history: [], pos: 0 };

  function termPrint(text, cls) {
    const out = $("ai-term-out");
    const line = document.createElement("div");
    line.className = `t-line${cls ? ` ${cls}` : ""}`;
    line.textContent = text;
    out.appendChild(line);
    out.scrollTop = out.scrollHeight;
    return line;
  }

  function termOpen(open) {
    const panel = $("ai-terminal");
    const show = open === undefined ? panel.classList.contains("hidden") : open;
    panel.classList.toggle("hidden", !show);
    $("ai-term-btn").setAttribute("aria-expanded", String(show));
    $("ai-term-btn").classList.toggle("is-on", show);
    if (show) {
      if (!$("ai-term-out").childElementCount) termPrint("REY-TERM siap. Ketik help untuk daftar perintah.", "t-dim");
      $("ai-term-in").focus({ preventScroll: true });
    }
  }

  // Runs code in a throwaway sandboxed frame: no access to this page, its storage or its cookies.
  function runJs(code) {
    return new Promise((resolve) => {
      const id = Math.random().toString(36).slice(2);
      const frame = document.createElement("iframe");
      frame.setAttribute("sandbox", "allow-scripts");
      frame.style.display = "none";
      const safe = (v) => JSON.stringify(v).replace(/</g, "\\u003c");
      let done = false;
      const finish = (note) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        window.removeEventListener("message", onMsg);
        frame.remove();
        if (note) termPrint(note, "t-err");
        resolve();
      };
      const onMsg = (e) => {
        const d = e.data;
        if (!d || d.rt !== id || e.source !== frame.contentWindow) return;
        if (d.k === "done") return finish();
        termPrint((d.k === "result" ? "=> " : "") + d.a.join(" "), d.k === "error" ? "t-err" : d.k === "warn" ? "t-warn" : d.k === "result" ? "t-ok" : "");
      };
      const timer = setTimeout(() => finish("Dihentikan: melewati batas 8 detik."), 8000);
      window.addEventListener("message", onMsg);
      frame.srcdoc = `<script>
const send=(k,a)=>parent.postMessage({rt:${safe(id)},k,a:a.map(x=>{if(typeof x==="string")return x;if(x instanceof Error)return String(x);try{const s=JSON.stringify(x,null,2);return s===undefined?String(x):s}catch{return String(x)}})},"*");
["log","info","debug","warn","error"].forEach(k=>{console[k]=(...a)=>send(k==="error"||k==="warn"?k:"log",a)});
window.onerror=(m)=>{send("error",[String(m)])};
window.onunhandledrejection=(e)=>{send("error",[String(e.reason)])};
(async()=>{try{const r=await (0,eval)(${safe(code)});if(r!==undefined)send("result",[r])}catch(e){send("error",[String(e)])}send("done",[])})();
<\/script>`;
      document.body.appendChild(frame);
    });
  }

  function runHtml(code) {
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.className = "t-frame";
    frame.title = "Pratinjau HTML";
    frame.srcdoc = code;
    const out = $("ai-term-out");
    out.appendChild(frame);
    out.scrollTop = out.scrollHeight;
  }

  async function runBlock(lang, code) {
    termOpen(true);
    termPrint(`> menjalankan blok ${lang || "kode"} (${code.split("\n").length} baris)`, "t-dim");
    if (lang === "html") runHtml(code);
    else await runJs(code);
  }

  function sessionFiles() {
    const all = [...state.pendingFiles];
    ensureActiveAiSession().messages.forEach((m) => (m.attachments || []).forEach((a) => all.push(a)));
    return all;
  }

  const HELP = [
    ["help", "daftar perintah"],
    ["ask <pertanyaan>", "tanya AI, jawaban mengalir di sini"],
    ["models", "daftar model AI"],
    ["model <nama>", "ganti model (contoh: model claude-sonnet-5-5)"],
    ["run [n]", "jalankan blok kode ke-n dari jawaban AI terakhir (js / html)"],
    ["js <kode>", "jalankan JavaScript, contoh: js [1,2,3].map(x => x * 2)"],
    ["files", "daftar file yang dilampirkan"],
    ["ls <file.zip>", "lihat isi arsip ZIP"],
    ["cat <nama>", "tampilkan isi file teks atau file di dalam ZIP"],
    ["tools [kata]", "cari tools REYDEV"],
    ["open <id>", "buka sebuah tool"],
    ["tts on|off", "bacakan jawaban AI otomatis"],
    ["voice", "mulai obrolan suara"],
    ["new", "chat baru"],
    ["export", "unduh percakapan sebagai file .md"],
    ["theme dark|light", "ganti tema"],
    ["date / echo / whoami / neofetch / clear / exit", "lain-lain"],
  ];

  async function termExec(raw) {
    const line = raw.trim();
    if (!line) return;
    termPrint(`rey@ai:~$ ${line}`, "t-cmd");
    const sp = line.indexOf(" ");
    const cmd = (sp === -1 ? line : line.slice(0, sp)).toLowerCase();
    const arg = sp === -1 ? "" : line.slice(sp + 1).trim();
    const files = sessionFiles();
    const findFile = (name) => files.find((f) => f.name === name) || files.find((f) => f.name.toLowerCase().includes(name.toLowerCase()));

    switch (cmd) {
      case "help":
        HELP.forEach(([c, d]) => termPrint(`  ${c.padEnd(18)} ${d}`));
        break;
      case "clear":
        $("ai-term-out").innerHTML = "";
        break;
      case "exit":
        termOpen(false);
        break;
      case "echo":
        termPrint(arg);
        break;
      case "date":
        termPrint(new Date().toLocaleString("id-ID", { dateStyle: "full", timeStyle: "medium" }));
        break;
      case "whoami":
        termPrint("rey — pengguna REYDEV TOOLS");
        break;
      case "neofetch":
        ["REYDEV TOOLS", `model   : ${modelByKey(state.aiModel).name}`, `tools   : ${TOOLS.length}`, `tema    : ${state.theme}`, `layar   : ${window.innerWidth}x${window.innerHeight}`, `bahasa  : ${navigator.language}`, `online  : ${navigator.onLine ? "ya" : "tidak"}`].forEach((l) => termPrint(l));
        break;
      case "models":
        MODELS.forEach((m) => termPrint(`${m.key === state.aiModel ? "*" : " "} ${m.key.padEnd(20)} ${m.name} — ${m.vendor}`));
        break;
      case "model": {
        if (!arg) { termPrint(`Model aktif: ${modelByKey(state.aiModel).name} (${state.aiModel})`); break; }
        const q = arg.toLowerCase();
        const hit = MODELS.find((m) => m.key === q) || MODELS.find((m) => `${m.key} ${m.name} ${m.vendor}`.toLowerCase().includes(q));
        if (!hit) { termPrint(`Model "${arg}" tidak ditemukan. Ketik models.`, "t-err"); break; }
        applyModel(hit.key, true);
        termPrint(`Model aktif: ${hit.name}`, "t-ok");
        break;
      }
      case "ask": {
        if (!arg) { termPrint("Pemakaian: ask <pertanyaan>", "t-err"); break; }
        if (state.aiBusy) { termPrint("AI masih menjawab. Tunggu sebentar.", "t-err"); break; }
        const out = termPrint("", "t-ai");
        const box = $("ai-term-out");
        const reply = await handleAiSubmit(arg, { onText: (t) => { out.textContent = t; box.scrollTop = box.scrollHeight; } });
        if (!reply) out.textContent = out.textContent || "(tidak ada jawaban)";
        break;
      }
      case "run": {
        let last = null;
        ensureActiveAiSession().messages.forEach((m) => { if (m.role === "bot" && codeBlocksOf(m.text).length) last = m; });
        const blocks = last ? codeBlocksOf(last.text) : [];
        if (!blocks.length) { termPrint("Belum ada blok kode di jawaban AI.", "t-err"); break; }
        const n = arg ? Number(arg) : blocks.length;
        const b = blocks[n - 1];
        if (!b) { termPrint(`Blok ${arg} tidak ada. Tersedia 1-${blocks.length}.`, "t-err"); break; }
        if (!RUNNABLE.has(b.lang)) { termPrint(`Blok ${n} berbahasa "${b.lang || "?"}". Yang bisa dijalankan di sini: javascript dan html.`, "t-err"); break; }
        await runBlock(b.lang === "html" ? "html" : "js", b.code);
        break;
      }
      case "js":
        if (!arg) termPrint("Pemakaian: js <kode>", "t-err");
        else await runJs(arg);
        break;
      case "files":
        if (!files.length) termPrint("Belum ada file. Lampirkan lewat ikon klip kertas.");
        else files.forEach((f) => termPrint(`${f.kind.padEnd(6)} ${formatBytes(f.size).padStart(9)}  ${f.name}`));
        break;
      case "ls": {
        const f = arg ? findFile(arg) : files.find((x) => x.zipEntries);
        if (!f || !f.zipEntries) { termPrint(arg ? `"${arg}" bukan arsip yang terbaca.` : "Belum ada arsip ZIP yang dilampirkan.", "t-err"); break; }
        f.zipEntries.slice(0, 300).forEach((e) => termPrint(`${formatBytes(e.size).padStart(9)}  ${e.name}`));
        termPrint(`${f.zipEntries.length} entri di ${f.name}`, "t-dim");
        break;
      }
      case "cat": {
        if (!arg) { termPrint("Pemakaian: cat <nama file>", "t-err"); break; }
        let body = "";
        const f = findFile(arg);
        if (f && f.textContent) body = f.textContent;
        else files.forEach((z) => Object.keys(z.zipTexts || {}).forEach((n) => { if (!body && (n === arg || n.endsWith(`/${arg}`) || n.toLowerCase().includes(arg.toLowerCase()))) body = z.zipTexts[n]; }));
        if (!body) termPrint(`"${arg}" tidak ditemukan atau bukan file teks. (File dari chat lama perlu dilampirkan ulang.)`, "t-err");
        else termPrint(body.slice(0, 6000) + (body.length > 6000 ? "\n... (dipotong)" : ""));
        break;
      }
      case "tools": {
        const q = arg.toLowerCase();
        const hits = TOOLS.filter((t) => !q || `${t.id} ${t.name} ${t.cat}`.toLowerCase().includes(q)).slice(0, 25);
        if (!hits.length) termPrint("Tidak ada tool yang cocok.");
        hits.forEach((t) => termPrint(`${t.id.padEnd(24)} ${t.name} [${t.cat}]`));
        break;
      }
      case "open": {
        const t = TOOLS.find((x) => x.id === arg) || TOOLS.find((x) => arg && x.name.toLowerCase().includes(arg.toLowerCase()));
        if (!t) termPrint(`Tool "${arg}" tidak ditemukan. Coba: tools ${arg}`, "t-err");
        else R.openTool(t.id);
        break;
      }
      case "tts":
        setAutoSpeak(arg === "on" ? true : arg === "off" ? false : !state.aiTtsEnabled);
        termPrint(`Bacakan jawaban otomatis: ${state.aiTtsEnabled ? "on" : "off"}`, "t-ok");
        break;
      case "voice":
        vcStart();
        break;
      case "new":
        createNewAiSession();
        renderAiSessions();
        renderAiMessages();
        termPrint("Chat baru dibuat.", "t-ok");
        break;
      case "export": {
        const s = ensureActiveAiSession();
        if (!s.messages.length) { termPrint("Percakapan masih kosong.", "t-err"); break; }
        const body = `# ${s.title}\n\n${s.messages.map((m) => `**${m.role === "user" ? "Kamu" : sourceLabel(m)}:**\n\n${m.text}`).join("\n\n---\n\n")}\n`;
        downloadBlob(new Blob([body], { type: "text/markdown" }), "percakapan-reydev-ai.md");
        termPrint("Percakapan diunduh.", "t-ok");
        break;
      }
      case "theme":
        if (arg !== "dark" && arg !== "light") termPrint("Pemakaian: theme dark|light", "t-err");
        else R.applyTheme(arg);
        break;
      default:
        termPrint(`Perintah "${cmd}" tidak dikenal. Ketik help, atau: ask ${line}`, "t-err");
    }
  }

  /* ------------------------------------------------------------------------
     EVENTS
     ------------------------------------------------------------------------ */
  function setAutoSpeak(on) {
    state.aiTtsEnabled = on;
    const btn = $("ai-tts-btn");
    btn.innerHTML = on ? SVG.speaker : SVG.speakerOff;
    btn.classList.toggle("is-on", on);
    btn.setAttribute("aria-pressed", String(on));
    if (!on) stopSpeaking();
  }

  function autoGrow() {
    const inp = $("ai-input");
    inp.style.height = "auto";
    inp.style.height = `${Math.min(inp.scrollHeight, 130)}px`;
  }

  function bindAi() {
    applyModel(state.aiModel, true);
    applyVoice(state.aiVoice);

    $("ai-back-btn").addEventListener("click", () => R.goBack("home"));
    $("ai-model-btn").addEventListener("click", openModelPicker);
    $("ai-term-btn").addEventListener("click", () => termOpen());
    $("ai-term-close").addEventListener("click", () => termOpen(false));
    $("ai-term-clear").addEventListener("click", () => { $("ai-term-out").innerHTML = ""; $("ai-term-in").focus(); });
    $("ai-term-out").addEventListener("click", () => { if (!String(window.getSelection())) $("ai-term-in").focus({ preventScroll: true }); });
    $("ai-term-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const inp = $("ai-term-in");
      const val = inp.value;
      inp.value = "";
      if (val.trim()) { term.history.push(val); term.pos = term.history.length; }
      termExec(val);
    });
    $("ai-term-in").addEventListener("keydown", (e) => {
      if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
      e.preventDefault();
      term.pos = Math.max(0, Math.min(term.history.length, term.pos + (e.key === "ArrowUp" ? -1 : 1)));
      e.target.value = term.history[term.pos] || "";
    });

    $("ai-tts-btn").addEventListener("click", () => {
      unlockAudio();
      setAutoSpeak(!state.aiTtsEnabled);
      showToast(state.aiTtsEnabled ? "Jawaban AI akan dibacakan" : "Suara jawaban AI dimatikan");
    });
    $("ai-history-btn").addEventListener("click", () => $("ai-history-drawer").classList.toggle("hidden"));
    $("ai-history-close").addEventListener("click", () => $("ai-history-drawer").classList.add("hidden"));
    $("ai-new-chat-btn").addEventListener("click", () => {
      if (state.aiBusy) return showToast("Tunggu jawaban selesai dulu");
      stopSpeaking();
      createNewAiSession();
      renderAiSessions();
      renderAiMessages();
    });

    $("ai-attach-btn").addEventListener("click", () => $("ai-file-input").click());
    $("ai-file-input").addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      e.target.value = "";
      await addFiles(files);
    });
    const shell = $("ai-drop-container");
    const overlay = $("ai-drop-overlay");
    shell.addEventListener("dragover", (e) => { e.preventDefault(); overlay.classList.remove("hidden"); });
    shell.addEventListener("dragleave", (e) => { if (!shell.contains(e.relatedTarget)) overlay.classList.add("hidden"); });
    shell.addEventListener("drop", (e) => { e.preventDefault(); overlay.classList.add("hidden"); addFiles(Array.from((e.dataTransfer && e.dataTransfer.files) || [])); });
    $("ai-input").addEventListener("paste", (e) => {
      const files = Array.from((e.clipboardData && e.clipboardData.files) || []);
      if (files.length) { e.preventDefault(); addFiles(files); }
    });

    $("ai-mic-btn").addEventListener("click", toggleDictation);

    const inp = $("ai-input");
    inp.addEventListener("input", () => { autoGrow(); refreshSendButton(); });
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("ai-input-form").requestSubmit(); }
    });
    $("ai-input-form").addEventListener("submit", (e) => {
      e.preventDefault();
      if (state.aiBusy) { if (abortCtl) abortCtl.abort(); return; }
      const val = inp.value;
      if (!val.trim() && !state.pendingFiles.length) return vcStart();
      if (state.aiTtsEnabled) unlockAudio();
      inp.value = "";
      autoGrow();
      handleAiSubmit(val);
    });
    refreshSendButton();

    document.addEventListener("click", (e) => {
      const voiceBtn = e.target.closest("[data-voice-set]");
      if (voiceBtn) {
        unlockAudio();
        applyVoice(voiceBtn.getAttribute("data-voice-set"));
        speak("Hmph. Ini suaraku. Bukan berarti aku senang ngobrol sama kamu, ya.", "malu").catch((err) => showToast(err.message));
        return;
      }
      const speakBtn = e.target.closest("[data-ai-speak]");
      if (speakBtn) { unlockAudio(); speakMessage(Number(speakBtn.getAttribute("data-ai-speak"))); return; }
      const copyBtn = e.target.closest("[data-code-copy]");
      if (copyBtn) { copyText(copyBtn.closest(".ai-code").querySelector("code").textContent, "Kode disalin"); return; }
      const runBtn = e.target.closest("[data-code-run]");
      if (runBtn) {
        const pre = runBtn.closest(".ai-code").querySelector("pre");
        runBlock(pre.dataset.lang === "html" ? "html" : "js", pre.textContent);
      }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") vcStop(); });
  }

  Object.assign(R, {
    createNewAiSession, ensureActiveAiSession, persistAiSessions, renderAiSessions, renderAiMessages, renderPendingFiles,
    processUploadedFile, handleAiSubmit, regenerateAiAt, scrollAiToEnd, bindAi, md,
  });
})();
