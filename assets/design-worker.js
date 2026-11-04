(()=>{var iT=Object.create;var sl=Object.defineProperty;var oT=Object.getOwnPropertyDescriptor;var sT=Object.getOwnPropertyNames;var aT=Object.getPrototypeOf,lT=Object.prototype.hasOwnProperty;var uT=(e,t,n)=>t in e?sl(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var al=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var hn=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var cT=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of sT(t))!lT.call(e,i)&&i!==n&&sl(e,i,{get:()=>t[i],enumerable:!(r=oT(t,i))||r.enumerable});return e};var ur=(e,t,n)=>(n=e!=null?iT(aT(e)):{},cT(t||!e||!e.__esModule?sl(n,"default",{value:e,enumerable:!0}):n,e));var le=(e,t,n)=>uT(e,typeof t!="symbol"?t+"":t,n);var Jd=hn((l2,qd)=>{"use strict";var Po={a:7,c:6,h:1,l:2,m:2,r:4,q:4,s:4,t:2,v:1,z:0},DT=[5760,6158,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288,65279];function MT(e){return e===10||e===13||e===8232||e===8233||e===32||e===9||e===11||e===12||e===160||e>=5760&&DT.indexOf(e)>=0}function PT(e){switch(e|32){case 109:case 122:case 108:case 104:case 118:case 99:case 115:case 113:case 116:case 97:case 114:return!0}return!1}function wT(e){return(e|32)===97}function pr(e){return e>=48&&e<=57}function kT(e){return e>=48&&e<=57||e===43||e===45||e===46}function LT(e){this.index=0,this.path=e,this.max=e.length,this.result=[],this.param=0,this.err="",this.segmentStart=0,this.data=[]}function wo(e){for(;e.index<e.max&&MT(e.path.charCodeAt(e.index));)e.index++}function _T(e){var t=e.path.charCodeAt(e.index);if(t===48){e.param=0,e.index++;return}if(t===49){e.param=1,e.index++;return}e.err="SvgPath: arc flag can be 0 or 1 only (at pos "+e.index+")"}function VT(e){var t=e.index,n=t,r=e.max,i=!1,o=!1,s=!1,a=!1,l;if(n>=r){e.err="SvgPath: missed param (at pos "+n+")";return}if(l=e.path.charCodeAt(n),(l===43||l===45)&&(n++,l=n<r?e.path.charCodeAt(n):0),!pr(l)&&l!==46){e.err="SvgPath: param should start with 0..9 or `.` (at pos "+n+")";return}if(l!==46){if(i=l===48,n++,l=n<r?e.path.charCodeAt(n):0,i&&n<r&&l&&pr(l)){e.err="SvgPath: numbers started with `0` such as `09` are illegal (at pos "+t+")";return}for(;n<r&&pr(e.path.charCodeAt(n));)n++,o=!0;l=n<r?e.path.charCodeAt(n):0}if(l===46){for(a=!0,n++;pr(e.path.charCodeAt(n));)n++,s=!0;l=n<r?e.path.charCodeAt(n):0}if(l===101||l===69){if(a&&!o&&!s){e.err="SvgPath: invalid float exponent (at pos "+n+")";return}if(n++,l=n<r?e.path.charCodeAt(n):0,(l===43||l===45)&&n++,n<r&&pr(e.path.charCodeAt(n)))for(;n<r&&pr(e.path.charCodeAt(n));)n++;else{e.err="SvgPath: invalid float exponent (at pos "+n+")";return}}e.index=n,e.param=parseFloat(e.path.slice(t,n))+0}function Sl(e){var t,n;t=e.path[e.segmentStart],n=t.toLowerCase();var r=e.data;if(n==="m"&&r.length>2&&(e.result.push([t,r[0],r[1]]),r=r.slice(2),n="l",t=t==="m"?"l":"L"),n==="r")e.result.push([t].concat(r));else for(;r.length>=Po[n]&&(e.result.push([t].concat(r.splice(0,Po[n]))),!!Po[n]););}function FT(e){var t=e.max,n,r,i,o,s;if(e.segmentStart=e.index,n=e.path.charCodeAt(e.index),r=wT(n),!PT(n)){e.err="SvgPath: bad command "+e.path[e.index]+" (at pos "+e.index+")";return}if(o=Po[e.path[e.index].toLowerCase()],e.index++,wo(e),e.data=[],!o){Sl(e);return}for(i=!1;;){for(s=o;s>0;s--){if(r&&(s===3||s===4)?_T(e):VT(e),e.err.length){Sl(e);return}e.data.push(e.param),wo(e),i=!1,e.index<t&&e.path.charCodeAt(e.index)===44&&(e.index++,wo(e),i=!0)}if(!i&&(e.index>=e.max||!kT(e.path.charCodeAt(e.index))))break}Sl(e)}qd.exports=function(t){var n=new LT(t),r=n.max;for(wo(n);n.index<r&&!n.err.length;)FT(n);return n.result.length&&("mM".indexOf(n.result[0][0])<0?(n.err="SvgPath: string should start with `M` or `m`",n.result=[]):n.result[0][0]="M"),{err:n.err,segments:n.result}}});var bl=hn((u2,Zd)=>{"use strict";function GT(e,t){return[e[0]*t[0]+e[2]*t[1],e[1]*t[0]+e[3]*t[1],e[0]*t[2]+e[2]*t[3],e[1]*t[2]+e[3]*t[3],e[0]*t[4]+e[2]*t[5]+e[4],e[1]*t[4]+e[3]*t[5]+e[5]]}function Rt(){if(!(this instanceof Rt))return new Rt;this.queue=[],this.cache=null}Rt.prototype.matrix=function(e){return e[0]===1&&e[1]===0&&e[2]===0&&e[3]===1&&e[4]===0&&e[5]===0?this:(this.cache=null,this.queue.push(e),this)};Rt.prototype.translate=function(e,t){return(e!==0||t!==0)&&(this.cache=null,this.queue.push([1,0,0,1,e,t])),this};Rt.prototype.scale=function(e,t){return(e!==1||t!==1)&&(this.cache=null,this.queue.push([e,0,0,t,0,0])),this};Rt.prototype.rotate=function(e,t,n){var r,i,o;return e!==0&&(this.translate(t,n),r=e*Math.PI/180,i=Math.cos(r),o=Math.sin(r),this.queue.push([i,o,-o,i,0,0]),this.cache=null,this.translate(-t,-n)),this};Rt.prototype.skewX=function(e){return e!==0&&(this.cache=null,this.queue.push([1,0,Math.tan(e*Math.PI/180),1,0,0])),this};Rt.prototype.skewY=function(e){return e!==0&&(this.cache=null,this.queue.push([1,Math.tan(e*Math.PI/180),0,1,0,0])),this};Rt.prototype.toArray=function(){if(this.cache)return this.cache;if(!this.queue.length)return this.cache=[1,0,0,1,0,0],this.cache;if(this.cache=this.queue[0],this.queue.length===1)return this.cache;for(var e=1;e<this.queue.length;e++)this.cache=GT(this.cache,this.queue[e]);return this.cache};Rt.prototype.calc=function(e,t,n){var r;return this.queue.length?(this.cache||(this.cache=this.toArray()),r=this.cache,[e*r[0]+t*r[2]+(n?0:r[4]),e*r[1]+t*r[3]+(n?0:r[5])]):[e,t]};Zd.exports=Rt});var ep=hn((c2,Qd)=>{"use strict";var BT=bl(),UT={matrix:!0,scale:!0,rotate:!0,translate:!0,skewX:!0,skewY:!0},zT=/\s*(matrix|translate|scale|rotate|skewX|skewY)\s*\(\s*(.+?)\s*\)[\s,]*/,HT=/[\s,]+/;Qd.exports=function(t){var n=new BT,r,i;return t.split(zT).forEach(function(o){if(o.length){if(typeof UT[o]<"u"){r=o;return}switch(i=o.split(HT).map(function(s){return+s||0}),r){case"matrix":i.length===6&&n.matrix(i);return;case"scale":i.length===1?n.scale(i[0],i[0]):i.length===2&&n.scale(i[0],i[1]);return;case"rotate":i.length===1?n.rotate(i[0],0,0):i.length===3&&n.rotate(i[0],i[1],i[2]);return;case"translate":i.length===1?n.translate(i[0],0):i.length===2&&n.translate(i[0],i[1]);return;case"skewX":i.length===1&&n.skewX(i[0]);return;case"skewY":i.length===1&&n.skewY(i[0]);return}}}),n}});var rp=hn((f2,np)=>{"use strict";var li=Math.PI*2;function tp(e,t,n,r){var i=e*r-t*n<0?-1:1,o=e*n+t*r;return o>1&&(o=1),o<-1&&(o=-1),i*Math.acos(o)}function WT(e,t,n,r,i,o,s,a,l,u){var c=u*(e-n)/2+l*(t-r)/2,f=-l*(e-n)/2+u*(t-r)/2,m=s*s,I=a*a,y=c*c,g=f*f,S=m*I-m*g-I*y;S<0&&(S=0),S/=m*g+I*y,S=Math.sqrt(S)*(i===o?-1:1);var A=S*s/a*f,h=S*-a/s*c,x=u*A-l*h+(e+n)/2,N=l*A+u*h+(t+r)/2,O=(c-A)/s,E=(f-h)/a,R=(-c-A)/s,_=(-f-h)/a,G=tp(1,0,O,E),H=tp(O,E,R,_);return o===0&&H>0&&(H-=li),o===1&&H<0&&(H+=li),[x,N,G,H]}function jT(e,t){var n=1.3333333333333333*Math.tan(t/4),r=Math.cos(e),i=Math.sin(e),o=Math.cos(e+t),s=Math.sin(e+t);return[r,i,r-i*n,i+r*n,o+s*n,s-o*n,o,s]}np.exports=function(t,n,r,i,o,s,a,l,u){var c=Math.sin(u*li/360),f=Math.cos(u*li/360),m=f*(t-r)/2+c*(n-i)/2,I=-c*(t-r)/2+f*(n-i)/2;if(m===0&&I===0)return[];if(a===0||l===0)return[];a=Math.abs(a),l=Math.abs(l);var y=m*m/(a*a)+I*I/(l*l);y>1&&(a*=Math.sqrt(y),l*=Math.sqrt(y));var g=WT(t,n,r,i,o,s,a,l,c,f),S=[],A=g[2],h=g[3],x=Math.max(Math.ceil(Math.abs(h)/(li/4)),1);h/=x;for(var N=0;N<x;N++)S.push(jT(A,h)),A+=h;return S.map(function(O){for(var E=0;E<O.length;E+=2){var R=O[E+0],_=O[E+1];R*=a,_*=l;var G=f*R-c*_,H=c*R+f*_;O[E+0]=G+g[0],O[E+1]=H+g[1]}return O})}});var sp=hn((d2,op)=>{"use strict";var ui=1e-10,ip=Math.PI/180;function ci(e,t,n){if(!(this instanceof ci))return new ci(e,t,n);this.rx=e,this.ry=t,this.ax=n}ci.prototype.transform=function(e){var t=Math.cos(this.ax*ip),n=Math.sin(this.ax*ip),r=[this.rx*(e[0]*t+e[2]*n),this.rx*(e[1]*t+e[3]*n),this.ry*(-e[0]*n+e[2]*t),this.ry*(-e[1]*n+e[3]*t)],i=r[0]*r[0]+r[2]*r[2],o=r[1]*r[1]+r[3]*r[3],s=((r[0]-r[3])*(r[0]-r[3])+(r[2]+r[1])*(r[2]+r[1]))*((r[0]+r[3])*(r[0]+r[3])+(r[2]-r[1])*(r[2]-r[1])),a=(i+o)/2;if(s<ui*a)return this.rx=this.ry=Math.sqrt(a),this.ax=0,this;var l=r[0]*r[1]+r[2]*r[3];s=Math.sqrt(s);var u=a+s/2,c=a-s/2;return this.ax=Math.abs(l)<ui&&Math.abs(u-o)<ui?90:Math.atan(Math.abs(l)>Math.abs(u-o)?(u-i)/l:l/(u-o))*180/Math.PI,this.ax>=0?(this.rx=Math.sqrt(u),this.ry=Math.sqrt(c)):(this.ax+=90,this.rx=Math.sqrt(c),this.ry=Math.sqrt(u)),this};ci.prototype.isDegenerate=function(){return this.rx<ui*this.ry||this.ry<ui*this.rx};op.exports=ci});var lp=hn((p2,ap)=>{"use strict";var $T=Jd(),XT=ep(),yn=bl(),KT=rp(),YT=sp();function _e(e){if(!(this instanceof _e))return new _e(e);var t=$T(e);this.segments=t.segments,this.err=t.err,this.__stack=[]}_e.from=function(e){if(typeof e=="string")return new _e(e);if(e instanceof _e){var t=new _e("");return t.err=e.err,t.segments=e.segments.map(function(n){return n.slice()}),t.__stack=e.__stack.map(function(n){return yn().matrix(n.toArray())}),t}throw new Error("SvgPath.from: invalid param type "+e)};_e.prototype.__matrix=function(e){var t=this,n;e.queue.length&&this.iterate(function(r,i,o,s){var a,l,u,c;switch(r[0]){case"v":a=e.calc(0,r[1],!0),l=a[0]===0?["v",a[1]]:["l",a[0],a[1]];break;case"V":a=e.calc(o,r[1],!1),l=a[0]===e.calc(o,s,!1)[0]?["V",a[1]]:["L",a[0],a[1]];break;case"h":a=e.calc(r[1],0,!0),l=a[1]===0?["h",a[0]]:["l",a[0],a[1]];break;case"H":a=e.calc(r[1],s,!1),l=a[1]===e.calc(o,s,!1)[1]?["H",a[0]]:["L",a[0],a[1]];break;case"a":case"A":var f=e.toArray(),m=YT(r[1],r[2],r[3]).transform(f);if(f[0]*f[3]-f[1]*f[2]<0&&(r[5]=r[5]?"0":"1"),a=e.calc(r[6],r[7],r[0]==="a"),r[0]==="A"&&r[6]===o&&r[7]===s||r[0]==="a"&&r[6]===0&&r[7]===0){l=[r[0]==="a"?"l":"L",a[0],a[1]];break}m.isDegenerate()?l=[r[0]==="a"?"l":"L",a[0],a[1]]:l=[r[0],m.rx,m.ry,m.ax,r[4],r[5],a[0],a[1]];break;case"m":c=i>0,a=e.calc(r[1],r[2],c),l=["m",a[0],a[1]];break;default:for(u=r[0],l=[u],c=u.toLowerCase()===u,n=1;n<r.length;n+=2)a=e.calc(r[n],r[n+1],c),l.push(a[0],a[1])}t.segments[i]=l},!0)};_e.prototype.__evaluateStack=function(){var e,t;if(this.__stack.length){if(this.__stack.length===1){this.__matrix(this.__stack[0]),this.__stack=[];return}for(e=yn(),t=this.__stack.length;--t>=0;)e.matrix(this.__stack[t].toArray());this.__matrix(e),this.__stack=[]}};_e.prototype.toString=function(){var e="",t="",n=!1;this.__evaluateStack();for(var r=0,i=this.segments.length;r<i;r++){var o=this.segments[r],s=o[0];s!==t||s==="m"||s==="M"?(s==="m"&&t==="z"&&(e+=" "),e+=s,n=!1):n=!0;for(var a=1;a<o.length;a++){var l=o[a];a===1?n&&l>=0&&(e+=" "):l>=0&&(e+=" "),e+=l}t=s}return e};_e.prototype.translate=function(e,t){return this.__stack.push(yn().translate(e,t||0)),this};_e.prototype.scale=function(e,t){return this.__stack.push(yn().scale(e,!t&&t!==0?e:t)),this};_e.prototype.rotate=function(e,t,n){return this.__stack.push(yn().rotate(e,t||0,n||0)),this};_e.prototype.skewX=function(e){return this.__stack.push(yn().skewX(e)),this};_e.prototype.skewY=function(e){return this.__stack.push(yn().skewY(e)),this};_e.prototype.matrix=function(e){return this.__stack.push(yn().matrix(e)),this};_e.prototype.transform=function(e){return e.trim()?(this.__stack.push(XT(e)),this):this};_e.prototype.round=function(e){var t=0,n=0,r=0,i=0,o;return e=e||0,this.__evaluateStack(),this.segments.forEach(function(s){var a=s[0].toLowerCase()===s[0];switch(s[0]){case"H":case"h":a&&(s[1]+=r),r=s[1]-s[1].toFixed(e),s[1]=+s[1].toFixed(e);return;case"V":case"v":a&&(s[1]+=i),i=s[1]-s[1].toFixed(e),s[1]=+s[1].toFixed(e);return;case"Z":case"z":r=t,i=n;return;case"M":case"m":a&&(s[1]+=r,s[2]+=i),r=s[1]-s[1].toFixed(e),i=s[2]-s[2].toFixed(e),t=r,n=i,s[1]=+s[1].toFixed(e),s[2]=+s[2].toFixed(e);return;case"A":case"a":a&&(s[6]+=r,s[7]+=i),r=s[6]-s[6].toFixed(e),i=s[7]-s[7].toFixed(e),s[1]=+s[1].toFixed(e),s[2]=+s[2].toFixed(e),s[3]=+s[3].toFixed(e+2),s[6]=+s[6].toFixed(e),s[7]=+s[7].toFixed(e);return;default:o=s.length,a&&(s[o-2]+=r,s[o-1]+=i),r=s[o-2]-s[o-2].toFixed(e),i=s[o-1]-s[o-1].toFixed(e),s.forEach(function(l,u){u&&(s[u]=+s[u].toFixed(e))});return}}),this};_e.prototype.iterate=function(e,t){var n=this.segments,r={},i=!1,o=0,s=0,a=0,l=0,u,c,f;if(t||this.__evaluateStack(),n.forEach(function(m,I){var y=e(m,I,o,s);Array.isArray(y)&&(r[I]=y,i=!0);var g=m[0]===m[0].toLowerCase();switch(m[0]){case"m":case"M":o=m[1]+(g?o:0),s=m[2]+(g?s:0),a=o,l=s;return;case"h":case"H":o=m[1]+(g?o:0);return;case"v":case"V":s=m[1]+(g?s:0);return;case"z":case"Z":o=a,s=l;return;default:o=m[m.length-2]+(g?o:0),s=m[m.length-1]+(g?s:0)}}),!i)return this;for(f=[],u=0;u<n.length;u++)if(typeof r[u]<"u")for(c=0;c<r[u].length;c++)f.push(r[u][c]);else f.push(n[u]);return this.segments=f,this};_e.prototype.abs=function(){return this.iterate(function(e,t,n,r){var i=e[0],o=i.toUpperCase(),s;if(i!==o)switch(e[0]=o,i){case"v":e[1]+=r;return;case"a":e[6]+=n,e[7]+=r;return;default:for(s=1;s<e.length;s++)e[s]+=s%2?n:r}},!0),this};_e.prototype.rel=function(){return this.iterate(function(e,t,n,r){var i=e[0],o=i.toLowerCase(),s;if(i!==o&&!(t===0&&i==="M"))switch(e[0]=o,i){case"V":e[1]-=r;return;case"A":e[6]-=n,e[7]-=r;return;default:for(s=1;s<e.length;s++)e[s]-=s%2?n:r}},!0),this};_e.prototype.unarc=function(){return this.iterate(function(e,t,n,r){var i,o,s,a=[],l=e[0];return l!=="A"&&l!=="a"?null:(l==="a"?(o=n+e[6],s=r+e[7]):(o=e[6],s=e[7]),i=KT(n,r,o,s,e[4],e[5],e[1],e[2],e[3]),i.length===0?[[e[0]==="a"?"l":"L",e[6],e[7]]]:(i.forEach(function(u){a.push(["C",u[2],u[3],u[4],u[5],u[6],u[7]])}),a))}),this};_e.prototype.unshort=function(){var e=this.segments,t,n,r,i,o;return this.iterate(function(s,a,l,u){var c=s[0],f=c.toUpperCase(),m;a&&(f==="T"?(m=c==="t",r=e[a-1],r[0]==="Q"?(t=r[1]-l,n=r[2]-u):r[0]==="q"?(t=r[1]-r[3],n=r[2]-r[4]):(t=0,n=0),i=-t,o=-n,m||(i+=l,o+=u),e[a]=[m?"q":"Q",i,o,s[1],s[2]]):f==="S"&&(m=c==="s",r=e[a-1],r[0]==="C"?(t=r[3]-l,n=r[4]-u):r[0]==="c"?(t=r[3]-r[5],n=r[4]-r[6]):(t=0,n=0),i=-t,o=-n,m||(i+=l,o+=u),e[a]=[m?"c":"C",i,o,s[1],s[2],s[3],s[4]]))}),this};ap.exports=_e});var mr=hn((m2,up)=>{"use strict";up.exports=lp()});var gI=hn((Pa,ud)=>{var ld=(()=>{var e=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(e=e||__filename),(function(t){t=t||{};var n;n||(n=typeof t<"u"?t:{});var r=Object.assign,i,o;n.ready=new Promise(function(p,d){i=p,o=d}),(function(p){var d={};p.loadCmdsTypedArray=function(z){for(var X=0,J=0;J<z.length;J++)X+=z[J].length;if(d[X])var Q=d[X];else Q=new Float32Array(X),d[X]=Q;var ie=0;for(J=0;J<z.length;J++)for(var Ie=0;Ie<z[J].length;Ie++){var Ne=z[J][Ie];typeof Ne=="string"&&(Ne=p.SkBits2FloatUnsigned(parseInt(Ne))),Q[ie]=Ne,ie++}return z=p._malloc(Q.length*Q.BYTES_PER_ELEMENT),p.HEAPF32.set(Q,z/Q.BYTES_PER_ELEMENT),[z,X]},p.FromCmds=function(z){z=p.loadCmdsTypedArray(z);var X=p._FromCmds(z[0],z[1]);return p._free(z[0]),X};var T,b,C,P,$;p.cubicYFromX=function(z,X,J,Q,ie){return T&&b===z&&C===X&&P===J&&$===Q||(T&&T.delete(),T=new p._SkCubicMap([z,X],[J,Q]),b=z,C=X,P=J,$=Q),T.computeYFromX(ie)},p.cubicPtFromT=function(z,X,J,Q,ie){return T&&b===z&&C===X&&P===J&&$===Q||(T&&T.delete(),T=new p._SkCubicMap([z,X],[J,Q]),b=z,C=X,P=J,$=Q),T.computePtFromT(ie)}})(n),(function(p){p.onRuntimeInitialized=function(){p.SkPath.prototype.addPath=function(){var d=arguments[0];if(arguments.length===1)this._addPath(d,1,0,0,0,1,0,0,0,1);else if(arguments.length===2){var T=arguments[1];this._addPath(d,T.a,T.c,T.e,T.b,T.d,T.f,0,0,1)}else if(arguments.length===7)T=arguments,this._addPath(d,T[1],T[3],T[5],T[2],T[4],T[6],0,0,1);else if(arguments.length===10)T=arguments,this._addPath(d,T[1],T[2],T[3],T[4],T[5],T[6],T[7],T[8],T[9]);else return console.Ma("addPath expected to take 1, 2, 7, or 10 args. Got "+arguments.length),null;return this},p.SkPath.prototype.arc=function(d,T,b,C,P,$){return this._arc(d,T,b,C,P,!!$),this},p.SkPath.prototype.arcTo=function(d,T,b,C,P){return this._arcTo(d,T,b,C,P),this},p.SkPath.prototype.bezierCurveTo=function(d,T,b,C,P,$){return this._cubicTo(d,T,b,C,P,$),this},p.SkPath.prototype.close=function(){return this._close(),this},p.SkPath.prototype.closePath=function(){return this._close(),this},p.SkPath.prototype.conicTo=function(d,T,b,C,P){return this._conicTo(d,T,b,C,P),this},p.SkPath.prototype.cubicTo=function(d,T,b,C,P,$){return this._cubicTo(d,T,b,C,P,$),this},p.SkPath.prototype.dash=function(d,T,b){return this._dash(d,T,b)?this:null},p.SkPath.prototype.ellipse=function(d,T,b,C,P,$,z,X){return this._ellipse(d,T,b,C,P,$,z,!!X),this},p.SkPath.prototype.lineTo=function(d,T){return this._lineTo(d,T),this},p.SkPath.prototype.moveTo=function(d,T){return this._moveTo(d,T),this},p.SkPath.prototype.op=function(d,T){return this._op(d,T)?this:null},p.SkPath.prototype.quadraticCurveTo=function(d,T,b,C){return this._quadTo(d,T,b,C),this},p.SkPath.prototype.quadTo=function(d,T,b,C){return this._quadTo(d,T,b,C),this},p.SkPath.prototype.rect=function(d,T,b,C){return this._rect(d,T,b,C),this},p.SkPath.prototype.simplify=function(){return this._simplify()?this:null},p.SkPath.prototype.stroke=function(d){return d=d||{},d.width=d.width||1,d.miter_limit=d.miter_limit||4,d.cap=d.cap||p.StrokeCap.BUTT,d.join=d.join||p.StrokeJoin.MITER,this._stroke(d)?this:null},p.SkPath.prototype.transform=function(){if(arguments.length===1)this._transform(arguments[0]);else if(arguments.length===9){var d=arguments;this._transform(d[0],d[1],d[2],d[3],d[4],d[5],d[6],d[7],d[8])}else return console.Ma("transform expected to take 1 or 9 arguments. Got "+arguments.length),null;return this},p.SkPath.prototype.trim=function(d,T,b){return this._trim(d,T,!!b)?this:null}}})(n);var s=r({},n),a=typeof window=="object",l=typeof importScripts=="function",u="",c,f,m,I,y,g;typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string"?(u=l?al("path").dirname(u)+"/":__dirname+"/",g=()=>{y||(I=al("fs"),y=al("path"))},c=function(p,d){return g(),p=y.normalize(p),I.readFileSync(p,d?null:"utf8")},m=p=>(p=c(p,!0),p.buffer||(p=new Uint8Array(p)),p),f=(p,d,T)=>{g(),p=y.normalize(p),I.readFile(p,function(b,C){b?T(b):d(C.buffer)})},1<process.argv.length&&process.argv[1].replace(/\\/g,"/"),process.argv.slice(2),process.on("uncaughtException",function(p){throw p}),process.on("unhandledRejection",function(p){throw p}),n.inspect=function(){return"[Emscripten Module object]"}):(a||l)&&(l?u=self.location.href:typeof document<"u"&&document.currentScript&&(u=document.currentScript.src),e&&(u=e),u.indexOf("blob:")!==0?u=u.substr(0,u.replace(/[?#].*/,"").lastIndexOf("/")+1):u="",c=p=>{var d=new XMLHttpRequest;return d.open("GET",p,!1),d.send(null),d.responseText},l&&(m=p=>{var d=new XMLHttpRequest;return d.open("GET",p,!1),d.responseType="arraybuffer",d.send(null),new Uint8Array(d.response)}),f=(p,d,T)=>{var b=new XMLHttpRequest;b.open("GET",p,!0),b.responseType="arraybuffer",b.onload=()=>{b.status==200||b.status==0&&b.response?d(b.response):T()},b.onerror=T,b.send(null)});var S=n.print||console.log.bind(console),A=n.printErr||console.warn.bind(console);r(n,s),s=null;var h;n.wasmBinary&&(h=n.wasmBinary);var x=n.noExitRuntime||!0;typeof WebAssembly!="object"&&q("no native wasm support detected");var N,O=!1,E=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function R(p,d,T){var b=d+T;for(T=d;p[T]&&!(T>=b);)++T;if(16<T-d&&p.subarray&&E)return E.decode(p.subarray(d,T));for(b="";d<T;){var C=p[d++];if(C&128){var P=p[d++]&63;if((C&224)==192)b+=String.fromCharCode((C&31)<<6|P);else{var $=p[d++]&63;C=(C&240)==224?(C&15)<<12|P<<6|$:(C&7)<<18|P<<12|$<<6|p[d++]&63,65536>C?b+=String.fromCharCode(C):(C-=65536,b+=String.fromCharCode(55296|C>>10,56320|C&1023))}}else b+=String.fromCharCode(C)}return b}function _(p,d,T){var b=k;if(0<T){T=d+T-1;for(var C=0;C<p.length;++C){var P=p.charCodeAt(C);if(55296<=P&&57343>=P){var $=p.charCodeAt(++C);P=65536+((P&1023)<<10)|$&1023}if(127>=P){if(d>=T)break;b[d++]=P}else{if(2047>=P){if(d+1>=T)break;b[d++]=192|P>>6}else{if(65535>=P){if(d+2>=T)break;b[d++]=224|P>>12}else{if(d+3>=T)break;b[d++]=240|P>>18,b[d++]=128|P>>12&63}b[d++]=128|P>>6&63}b[d++]=128|P&63}}b[d]=0}}var G=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0;function H(p,d){for(var T=p>>1,b=T+d/2;!(T>=b)&&F[T];)++T;if(T<<=1,32<T-p&&G)return G.decode(k.subarray(p,T));for(T="",b=0;!(b>=d/2);++b){var C=B[p+2*b>>1];if(C==0)break;T+=String.fromCharCode(C)}return T}function te(p,d,T){if(T===void 0&&(T=2147483647),2>T)return 0;T-=2;var b=d;T=T<2*p.length?T/2:p.length;for(var C=0;C<T;++C)B[d>>1]=p.charCodeAt(C),d+=2;return B[d>>1]=0,d-b}function se(p){return 2*p.length}function w(p,d){for(var T=0,b="";!(T>=d/4);){var C=U[p+4*T>>2];if(C==0)break;++T,65536<=C?(C-=65536,b+=String.fromCharCode(55296|C>>10,56320|C&1023)):b+=String.fromCharCode(C)}return b}function D(p,d,T){if(T===void 0&&(T=2147483647),4>T)return 0;var b=d;T=b+T-4;for(var C=0;C<p.length;++C){var P=p.charCodeAt(C);if(55296<=P&&57343>=P){var $=p.charCodeAt(++C);P=65536+((P&1023)<<10)|$&1023}if(U[d>>2]=P,d+=4,d+4>T)break}return U[d>>2]=0,d-b}function v(p){for(var d=0,T=0;T<p.length;++T){var b=p.charCodeAt(T);55296<=b&&57343>=b&&++T,d+=4}return d}var M,L,k,B,F,U,Y,W,Z;function V(){var p=N.buffer;M=p,n.HEAP8=L=new Int8Array(p),n.HEAP16=B=new Int16Array(p),n.HEAP32=U=new Int32Array(p),n.HEAPU8=k=new Uint8Array(p),n.HEAPU16=F=new Uint16Array(p),n.HEAPU32=Y=new Uint32Array(p),n.HEAPF32=W=new Float32Array(p),n.HEAPF64=Z=new Float64Array(p)}var ee,ae=[],ce=[],Ee=[];function ke(){var p=n.preRun.shift();ae.unshift(p)}var ge=0,me=null,pe=null;n.preloadedImages={},n.preloadedAudios={};function q(p){throw n.onAbort&&n.onAbort(p),p="Aborted("+p+")",A(p),O=!0,p=new WebAssembly.RuntimeError(p+". Build with -s ASSERTIONS=1 for more info."),o(p),p}function ue(){return ne.startsWith("data:application/octet-stream;base64,")}var ne;if(ne="pathkit.wasm",!ue()){var Le=ne;ne=n.locateFile?n.locateFile(Le,u):u+Le}function Vt(){var p=ne;try{if(p==ne&&h)return new Uint8Array(h);if(m)return m(p);throw"both async and sync fetching of the wasm failed"}catch(d){q(d)}}function zI(){if(!h&&(a||l)){if(typeof fetch=="function"&&!ne.startsWith("file://"))return fetch(ne,{credentials:"same-origin"}).then(function(p){if(!p.ok)throw"failed to load wasm binary file at '"+ne+"'";return p.arrayBuffer()}).catch(function(){return Vt()});if(f)return new Promise(function(p,d){f(ne,function(T){p(new Uint8Array(T))},d)})}return Promise.resolve().then(function(){return Vt()})}function za(p){for(;0<p.length;){var d=p.shift();if(typeof d=="function")d(n);else{var T=d.Wa;typeof T=="number"?d.xa===void 0?ee.get(T)():ee.get(T)(d.xa):T(d.xa===void 0?null:d.xa)}}}var Io={};function Ha(p){for(;p.length;){var d=p.pop();p.pop()(d)}}function sr(p){return this.fromWireType(Y[p>>2])}var ar={},kn={},To={};function vd(p){if(p===void 0)return"_unknown";p=p.replace(/[^a-zA-Z0-9_]/g,"$");var d=p.charCodeAt(0);return 48<=d&&57>=d?"_"+p:p}function Wa(p,d){return p=vd(p),function(){return d.apply(this,arguments)}}function ja(p){var d=Error,T=Wa(p,function(b){this.name=p,this.message=b,b=Error(b).stack,b!==void 0&&(this.stack=this.toString()+`
`+b.replace(/^Error(:[^\n]*)?\n/,""))});return T.prototype=Object.create(d.prototype),T.prototype.constructor=T,T.prototype.toString=function(){return this.message===void 0?this.name:this.name+": "+this.message},T}var Id=void 0;function So(p){throw new Id(p)}function Yt(p,d,T){function b(z){z=T(z),z.length!==p.length&&So("Mismatched type converter count");for(var X=0;X<p.length;++X)Ft(p[X],z[X])}p.forEach(function(z){To[z]=d});var C=Array(d.length),P=[],$=0;d.forEach(function(z,X){kn.hasOwnProperty(z)?C[X]=kn[z]:(P.push(z),ar.hasOwnProperty(z)||(ar[z]=[]),ar[z].push(function(){C[X]=kn[z],++$,$===P.length&&b(C)}))}),P.length===0&&b(C)}var bo={};function Eo(p){switch(p){case 1:return 0;case 2:return 1;case 4:return 2;case 8:return 3;default:throw new TypeError("Unknown type size: "+p)}}var Td=void 0;function Be(p){for(var d="";k[p];)d+=Td[k[p++]];return d}var lr=void 0;function ye(p){throw new lr(p)}function Ft(p,d,T={}){if(!("argPackAdvance"in d))throw new TypeError("registerType registeredInstance requires argPackAdvance");var b=d.name;if(p||ye('type "'+b+'" must have a positive integer typeid pointer'),kn.hasOwnProperty(p)){if(T.Qa)return;ye("Cannot register type '"+b+"' twice")}kn[p]=d,delete To[p],ar.hasOwnProperty(p)&&(d=ar[p],delete ar[p],d.forEach(function(C){C()}))}function $a(p){ye(p.ea.ha.fa.name+" instance already deleted")}var Xa=!1;function Sd(){}function bd(p){--p.count.value,p.count.value===0&&(p.ka?p.ma.la(p.ka):p.ha.fa.la(p.ga))}function Qr(p){return typeof FinalizationGroup>"u"?(Qr=d=>d,p):(Xa=new FinalizationGroup(function(d){for(var T=d.next();!T.done;T=d.next())T=T.value,T.ga?bd(T):console.warn("object already deleted: "+T.ga)}),Qr=d=>(Xa.register(d,d.ea,d.ea),d),Sd=d=>{Xa.unregister(d.ea)},Qr(p))}var ei=void 0,ti=[];function Ka(){for(;ti.length;){var p=ti.pop();p.ea.pa=!1,p.delete()}}function pn(){}var Ed={};function xd(p,d,T){if(p[d].ia===void 0){var b=p[d];p[d]=function(){return p[d].ia.hasOwnProperty(arguments.length)||ye("Function '"+T+"' called with an invalid number of arguments ("+arguments.length+") - expects one of ("+p[d].ia+")!"),p[d].ia[arguments.length].apply(this,arguments)},p[d].ia=[],p[d].ia[b.ua]=b}}function Ya(p,d,T){n.hasOwnProperty(p)?((T===void 0||n[p].ia!==void 0&&n[p].ia[T]!==void 0)&&ye("Cannot register public name '"+p+"' twice"),xd(n,p,p),n.hasOwnProperty(T)&&ye("Cannot register multiple overloads of a function with the same number of arguments ("+T+")!"),n[p].ia[T]=d):(n[p]=d,T!==void 0&&(n[p].Xa=T))}function HI(p,d,T,b,C,P,$,z){this.name=p,this.constructor=d,this.qa=T,this.la=b,this.na=C,this.Oa=P,this.ta=$,this.La=z,this.Ta=[]}function qa(p,d,T){for(;d!==T;)d.ta||ye("Expected null or instance of "+T.name+", got an instance of "+d.name),p=d.ta(p),d=d.na;return p}function WI(p,d){return d===null?(this.Ba&&ye("null is not a valid "+this.name),0):(d.ea||ye('Cannot pass "'+tl(d)+'" as a '+this.name),d.ea.ga||ye("Cannot pass deleted object as a pointer of type "+this.name),qa(d.ea.ga,d.ea.ha.fa,this.fa))}function jI(p,d){if(d===null){if(this.Ba&&ye("null is not a valid "+this.name),this.wa){var T=this.sa();return p!==null&&p.push(this.la,T),T}return 0}if(d.ea||ye('Cannot pass "'+tl(d)+'" as a '+this.name),d.ea.ga||ye("Cannot pass deleted object as a pointer of type "+this.name),!this.va&&d.ea.ha.va&&ye("Cannot convert argument of type "+(d.ea.ma?d.ea.ma.name:d.ea.ha.name)+" to parameter type "+this.name),T=qa(d.ea.ga,d.ea.ha.fa,this.fa),this.wa)switch(d.ea.ka===void 0&&ye("Passing raw pointer to smart pointer is illegal"),this.Va){case 0:d.ea.ma===this?T=d.ea.ka:ye("Cannot convert argument of type "+(d.ea.ma?d.ea.ma.name:d.ea.ha.name)+" to parameter type "+this.name);break;case 1:T=d.ea.ka;break;case 2:if(d.ea.ma===this)T=d.ea.ka;else{var b=d.clone();T=this.Ua(T,mn(function(){b.delete()})),p!==null&&p.push(this.la,T)}break;default:ye("Unsupporting sharing policy")}return T}function $I(p,d){return d===null?(this.Ba&&ye("null is not a valid "+this.name),0):(d.ea||ye('Cannot pass "'+tl(d)+'" as a '+this.name),d.ea.ga||ye("Cannot pass deleted object as a pointer of type "+this.name),d.ea.ha.va&&ye("Cannot convert argument of type "+d.ea.ha.name+" to parameter type "+this.name),qa(d.ea.ga,d.ea.ha.fa,this.fa))}function Ad(p,d,T){return d===T?p:T.na===void 0?null:(p=Ad(p,d,T.na),p===null?null:T.La(p))}var ni={};function XI(p,d){for(d===void 0&&ye("ptr should not be undefined");p.na;)d=p.ta(d),p=p.na;return ni[d]}function xo(p,d){return d.ha&&d.ga||So("makeClassHandle requires ptr and ptrType"),!!d.ma!=!!d.ka&&So("Both smartPtrType and smartPtr must be specified"),d.count={value:1},Qr(Object.create(p,{ea:{value:d}}))}function qt(p,d,T,b){this.name=p,this.fa=d,this.Ba=T,this.va=b,this.wa=!1,this.la=this.Ua=this.sa=this.Ia=this.Va=this.Sa=void 0,d.na!==void 0?this.toWireType=jI:(this.toWireType=b?WI:$I,this.ja=null)}function Nd(p,d,T){n.hasOwnProperty(p)||So("Replacing nonexistant public symbol"),n[p].ia!==void 0&&T!==void 0?n[p].ia[T]=d:(n[p]=d,n[p].ua=T)}function KI(p,d){var T=[];return function(){T.length=arguments.length;for(var b=0;b<arguments.length;b++)T[b]=arguments[b];return p.includes("j")?(b=n["dynCall_"+p],b=T&&T.length?b.apply(null,[d].concat(T)):b.call(null,d)):b=ee.get(d).apply(null,T),b}}function Qe(p,d){p=Be(p);var T=p.includes("j")?KI(p,d):ee.get(d);return typeof T!="function"&&ye("unknown function pointer with signature "+p+": "+d),T}var Cd=void 0;function Od(p){p=kd(p);var d=Be(p);return Jt(p),d}function Ao(p,d){function T(P){C[P]||kn[P]||(To[P]?To[P].forEach(T):(b.push(P),C[P]=!0))}var b=[],C={};throw d.forEach(T),new Cd(p+": "+b.map(Od).join([", "]))}function Ja(p,d){for(var T=[],b=0;b<p;b++)T.push(U[(d>>2)+b]);return T}function Za(p,d,T,b,C){var P=d.length;2>P&&ye("argTypes array size mismatch! Must at least get return value and 'this' types!");var $=d[1]!==null&&T!==null,z=!1;for(T=1;T<d.length;++T)if(d[T]!==null&&d[T].ja===void 0){z=!0;break}var X=d[0].name!=="void",J=P-2,Q=Array(J),ie=[],Ie=[];return function(){if(arguments.length!==J&&ye("function "+p+" called with "+arguments.length+" arguments, expected "+J+" args!"),Ie.length=0,ie.length=$?2:1,ie[0]=C,$){var Ne=d[1].toWireType(Ie,this);ie[1]=Ne}for(var Te=0;Te<J;++Te)Q[Te]=d[Te+2].toWireType(Ie,arguments[Te]),ie.push(Q[Te]);if(Te=b.apply(null,ie),z)Ha(Ie);else for(var et=$?1:2;et<d.length;et++){var tt=et===1?Ne:Q[et-2];d[et].ja!==null&&d[et].ja(tt)}return Ne=X?d[0].fromWireType(Te):void 0,Ne}}var Qa=[],Ct=[{},{value:void 0},{value:null},{value:!0},{value:!1}];function Rd(p){4<p&&--Ct[p].Ca===0&&(Ct[p]=void 0,Qa.push(p))}function el(p){return p||ye("Cannot use deleted val. handle = "+p),Ct[p].value}function mn(p){switch(p){case void 0:return 1;case null:return 2;case!0:return 3;case!1:return 4;default:var d=Qa.length?Qa.pop():Ct.length;return Ct[d]={Ca:1,value:p},d}}function YI(p,d,T){switch(d){case 0:return function(b){return this.fromWireType((T?L:k)[b])};case 1:return function(b){return this.fromWireType((T?B:F)[b>>1])};case 2:return function(b){return this.fromWireType((T?U:Y)[b>>2])};default:throw new TypeError("Unknown integer type: "+p)}}function No(p,d){var T=kn[p];return T===void 0&&ye(d+" has unknown type "+Od(p)),T}function tl(p){if(p===null)return"null";var d=typeof p;return d==="object"||d==="array"||d==="function"?p.toString():""+p}function qI(p,d){switch(d){case 2:return function(T){return this.fromWireType(W[T>>2])};case 3:return function(T){return this.fromWireType(Z[T>>3])};default:throw new TypeError("Unknown float type: "+p)}}function JI(p,d,T){switch(d){case 0:return T?function(b){return L[b]}:function(b){return k[b]};case 1:return T?function(b){return B[b>>1]}:function(b){return F[b>>1]};case 2:return T?function(b){return U[b>>2]}:function(b){return Y[b>>2]};default:throw new TypeError("Unknown integer type: "+p)}}var ZI={};function nl(p){var d=ZI[p];return d===void 0?Be(p):d}var rl=[];function Dd(){function p(d){d.$$$embind_global$$$=d;var T=typeof $$$embind_global$$$=="object"&&d.$$$embind_global$$$===d;return T||delete d.$$$embind_global$$$,T}if(typeof globalThis=="object")return globalThis;if(typeof $$$embind_global$$$=="object"||(typeof global=="object"&&p(global)?$$$embind_global$$$=global:typeof self=="object"&&p(self)&&($$$embind_global$$$=self),typeof $$$embind_global$$$=="object"))return $$$embind_global$$$;throw Error("unable to get global object.")}function QI(p){var d=rl.length;return rl.push(p),d}function eT(p,d){for(var T=Array(p),b=0;b<p;++b)T[b]=No(U[(d>>2)+b],"parameter "+b);return T}var Md=[];function tT(p){var d=Array(p+1);return function(T,b,C){d[0]=T;for(var P=0;P<p;++P){var $=No(U[(b>>2)+P],"parameter "+P);d[P+1]=$.readValueFromPointer(C),C+=$.argPackAdvance}return T=new(T.bind.apply(T,d)),mn(T)}}var Pd={},nT=[null,[],[]];Id=n.InternalError=ja("InternalError");for(var wd=Array(256),Co=0;256>Co;++Co)wd[Co]=String.fromCharCode(Co);Td=wd,lr=n.BindingError=ja("BindingError"),pn.prototype.isAliasOf=function(p){if(!(this instanceof pn&&p instanceof pn))return!1;var d=this.ea.ha.fa,T=this.ea.ga,b=p.ea.ha.fa;for(p=p.ea.ga;d.na;)T=d.ta(T),d=d.na;for(;b.na;)p=b.ta(p),b=b.na;return d===b&&T===p},pn.prototype.clone=function(){if(this.ea.ga||$a(this),this.ea.ra)return this.ea.count.value+=1,this;var p=Qr,d=Object,T=d.create,b=Object.getPrototypeOf(this),C=this.ea;return p=p(T.call(d,b,{ea:{value:{count:C.count,pa:C.pa,ra:C.ra,ga:C.ga,ha:C.ha,ka:C.ka,ma:C.ma}}})),p.ea.count.value+=1,p.ea.pa=!1,p},pn.prototype.delete=function(){this.ea.ga||$a(this),this.ea.pa&&!this.ea.ra&&ye("Object already scheduled for deletion"),Sd(this),bd(this.ea),this.ea.ra||(this.ea.ka=void 0,this.ea.ga=void 0)},pn.prototype.isDeleted=function(){return!this.ea.ga},pn.prototype.deleteLater=function(){return this.ea.ga||$a(this),this.ea.pa&&!this.ea.ra&&ye("Object already scheduled for deletion"),ti.push(this),ti.length===1&&ei&&ei(Ka),this.ea.pa=!0,this},qt.prototype.Pa=function(p){return this.Ia&&(p=this.Ia(p)),p},qt.prototype.Ga=function(p){this.la&&this.la(p)},qt.prototype.argPackAdvance=8,qt.prototype.readValueFromPointer=sr,qt.prototype.deleteObject=function(p){p!==null&&p.delete()},qt.prototype.fromWireType=function(p){function d(){return this.wa?xo(this.fa.qa,{ha:this.Sa,ga:T,ma:this,ka:p}):xo(this.fa.qa,{ha:this,ga:p})}var T=this.Pa(p);if(!T)return this.Ga(p),null;var b=XI(this.fa,T);if(b!==void 0)return b.ea.count.value===0?(b.ea.ga=T,b.ea.ka=p,b.clone()):(b=b.clone(),this.Ga(p),b);if(b=this.fa.Oa(T),b=Ed[b],!b)return d.call(this);b=this.va?b.Ja:b.pointerType;var C=Ad(T,this.fa,b.fa);return C===null?d.call(this):this.wa?xo(b.fa.qa,{ha:b,ga:C,ma:this,ka:p}):xo(b.fa.qa,{ha:b,ga:C})},n.getInheritedInstanceCount=function(){return Object.keys(ni).length},n.getLiveInheritedInstances=function(){var p=[],d;for(d in ni)ni.hasOwnProperty(d)&&p.push(ni[d]);return p},n.flushPendingDeletes=Ka,n.setDelayFunction=function(p){ei=p,ti.length&&ei&&ei(Ka)},Cd=n.UnboundTypeError=ja("UnboundTypeError"),n.count_emval_handles=function(){for(var p=0,d=5;d<Ct.length;++d)Ct[d]!==void 0&&++p;return p},n.get_first_emval=function(){for(var p=5;p<Ct.length;++p)if(Ct[p]!==void 0)return Ct[p];return null};var rT={r:function(p){var d=Io[p];delete Io[p];var T=d.elements,b=T.length,C=T.map(function(z){return z.Aa}).concat(T.map(function(z){return z.Ea})),P=d.sa,$=d.la;Yt([p],C,function(z){return T.forEach(function(X,J){var Q=z[J],ie=X.ya,Ie=X.za,Ne=z[J+b],Te=X.Da,et=X.Fa;X.read=tt=>Q.fromWireType(ie(Ie,tt)),X.write=(tt,Ln)=>{var gt=[];Te(et,tt,Ne.toWireType(gt,Ln)),Ha(gt)}}),[{name:d.name,fromWireType:function(X){for(var J=Array(b),Q=0;Q<b;++Q)J[Q]=T[Q].read(X);return $(X),J},toWireType:function(X,J){if(b!==J.length)throw new TypeError("Incorrect number of tuple elements for "+d.name+": expected="+b+", actual="+J.length);for(var Q=P(),ie=0;ie<b;++ie)T[ie].write(Q,J[ie]);return X!==null&&X.push($,Q),Q},argPackAdvance:8,readValueFromPointer:sr,ja:$}]})},u:function(p){var d=bo[p];delete bo[p];var T=d.sa,b=d.la,C=d.Ha,P=C.map(function($){return $.Aa}).concat(C.map(function($){return $.Ea}));Yt([p],P,function($){var z={};return C.forEach(function(X,J){var Q=$[J],ie=X.ya,Ie=X.za,Ne=$[J+C.length],Te=X.Da,et=X.Fa;z[X.Na]={read:function(tt){return Q.fromWireType(ie(Ie,tt))},write:function(tt,Ln){var gt=[];Te(et,tt,Ne.toWireType(gt,Ln)),Ha(gt)}}}),[{name:d.name,fromWireType:function(X){var J={},Q;for(Q in z)J[Q]=z[Q].read(X);return b(X),J},toWireType:function(X,J){for(var Q in z)if(!(Q in J))throw new TypeError('Missing field:  "'+Q+'"');var ie=T();for(Q in z)z[Q].write(ie,J[Q]);return X!==null&&X.push(b,ie),ie},argPackAdvance:8,readValueFromPointer:sr,ja:b}]})},z:function(){},F:function(p,d,T,b,C){var P=Eo(T);d=Be(d),Ft(p,{name:d,fromWireType:function($){return!!$},toWireType:function($,z){return z?b:C},argPackAdvance:8,readValueFromPointer:function($){if(T===1)var z=L;else if(T===2)z=B;else if(T===4)z=U;else throw new TypeError("Unknown boolean type size: "+d);return this.fromWireType(z[$>>P])},ja:null})},l:function(p,d,T,b,C,P,$,z,X,J,Q,ie,Ie){Q=Be(Q),P=Qe(C,P),z&&(z=Qe($,z)),J&&(J=Qe(X,J)),Ie=Qe(ie,Ie);var Ne=vd(Q);Ya(Ne,function(){Ao("Cannot construct "+Q+" due to unbound types",[b])}),Yt([p,d,T],b?[b]:[],function(Te){if(Te=Te[0],b)var et=Te.fa,tt=et.qa;else tt=pn.prototype;Te=Wa(Ne,function(){if(Object.getPrototypeOf(this)!==Ln)throw new lr("Use 'new' to construct "+Q);if(gt.oa===void 0)throw new lr(Q+" has no accessible constructor");var _d=gt.oa[arguments.length];if(_d===void 0)throw new lr("Tried to invoke ctor of "+Q+" with invalid number of parameters ("+arguments.length+") - expected ("+Object.keys(gt.oa).toString()+") parameters instead!");return _d.apply(this,arguments)});var Ln=Object.create(tt,{constructor:{value:Te}});Te.prototype=Ln;var gt=new HI(Q,Te,Ln,Ie,et,P,z,J);et=new qt(Q,gt,!0,!1),tt=new qt(Q+"*",gt,!1,!1);var Ld=new qt(Q+" const*",gt,!1,!0);return Ed[p]={pointerType:tt,Ja:Ld},Nd(Ne,Te),[et,tt,Ld]})},i:function(p,d,T,b,C,P){0<d||q(void 0);var $=Ja(d,T);C=Qe(b,C),Yt([],[p],function(z){z=z[0];var X="constructor "+z.name;if(z.fa.oa===void 0&&(z.fa.oa=[]),z.fa.oa[d-1]!==void 0)throw new lr("Cannot register multiple constructors with identical number of parameters ("+(d-1)+") for class '"+z.name+"'! Overload resolution is currently only performed using the parameter count, not actual type info!");return z.fa.oa[d-1]=()=>{Ao("Cannot construct "+z.name+" due to unbound types",$)},Yt([],$,function(J){return J.splice(1,0,null),z.fa.oa[d-1]=Za(X,J,null,C,P),[]}),[]})},a:function(p,d,T,b,C,P,$,z){var X=Ja(T,b);d=Be(d),P=Qe(C,P),Yt([],[p],function(J){function Q(){Ao("Cannot call "+ie+" due to unbound types",X)}J=J[0];var ie=J.name+"."+d;d.startsWith("@@")&&(d=Symbol[d.substring(2)]),z&&J.fa.Ta.push(d);var Ie=J.fa.qa,Ne=Ie[d];return Ne===void 0||Ne.ia===void 0&&Ne.className!==J.name&&Ne.ua===T-2?(Q.ua=T-2,Q.className=J.name,Ie[d]=Q):(xd(Ie,d,ie),Ie[d].ia[T-2]=Q),Yt([],X,function(Te){return Te=Za(ie,Te,J,P,$),Ie[d].ia===void 0?(Te.ua=T-2,Ie[d]=Te):Ie[d].ia[T-2]=Te,[]}),[]})},I:function(p,d,T){p=Be(p),Yt([],[d],function(b){return b=b[0],n[p]=b.fromWireType(T),[]})},E:function(p,d){d=Be(d),Ft(p,{name:d,fromWireType:function(T){var b=el(T);return Rd(T),b},toWireType:function(T,b){return mn(b)},argPackAdvance:8,readValueFromPointer:sr,ja:null})},h:function(p,d,T,b){function C(){}T=Eo(T),d=Be(d),C.values={},Ft(p,{name:d,constructor:C,fromWireType:function(P){return this.constructor.values[P]},toWireType:function(P,$){return $.value},argPackAdvance:8,readValueFromPointer:YI(d,T,b),ja:null}),Ya(d,C)},k:function(p,d,T){var b=No(p,"enum");d=Be(d),p=b.constructor,b=Object.create(b.constructor.prototype,{value:{value:T},constructor:{value:Wa(b.name+"_"+d,function(){})}}),p.values[T]=b,p[d]=b},q:function(p,d,T){T=Eo(T),d=Be(d),Ft(p,{name:d,fromWireType:function(b){return b},toWireType:function(b,C){return C},argPackAdvance:8,readValueFromPointer:qI(d,T),ja:null})},f:function(p,d,T,b,C,P){var $=Ja(d,T);p=Be(p),C=Qe(b,C),Ya(p,function(){Ao("Cannot call "+p+" due to unbound types",$)},d-1),Yt([],$,function(z){return z=[z[0],null].concat(z.slice(1)),Nd(p,Za(p,z,null,C,P),d-1),[]})},e:function(p,d,T,b,C){d=Be(d),C===-1&&(C=4294967295),C=Eo(T);var P=z=>z;if(b===0){var $=32-8*T;P=z=>z<<$>>>$}T=d.includes("unsigned")?function(z,X){return X>>>0}:function(z,X){return X},Ft(p,{name:d,fromWireType:P,toWireType:T,argPackAdvance:8,readValueFromPointer:JI(d,C,b!==0),ja:null})},b:function(p,d,T){function b(P){P>>=2;var $=Y;return new C(M,$[P+1],$[P])}var C=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array][d];T=Be(T),Ft(p,{name:T,fromWireType:b,argPackAdvance:8,readValueFromPointer:b},{Qa:!0})},p:function(p,d){d=Be(d);var T=d==="std::string";Ft(p,{name:d,fromWireType:function(b){var C=Y[b>>2];if(T)for(var P=b+4,$=0;$<=C;++$){var z=b+4+$;if($==C||k[z]==0){if(P=P?R(k,P,z-P):"",X===void 0)var X=P;else X+="\0",X+=P;P=z+1}}else{for(X=Array(C),$=0;$<C;++$)X[$]=String.fromCharCode(k[b+4+$]);X=X.join("")}return Jt(b),X},toWireType:function(b,C){C instanceof ArrayBuffer&&(C=new Uint8Array(C));var P=typeof C=="string";P||C instanceof Uint8Array||C instanceof Uint8ClampedArray||C instanceof Int8Array||ye("Cannot pass non-string to std::string");var $=(T&&P?()=>{for(var J=0,Q=0;Q<C.length;++Q){var ie=C.charCodeAt(Q);55296<=ie&&57343>=ie&&(ie=65536+((ie&1023)<<10)|C.charCodeAt(++Q)&1023),127>=ie?++J:J=2047>=ie?J+2:65535>=ie?J+3:J+4}return J}:()=>C.length)(),z=il(4+$+1);if(Y[z>>2]=$,T&&P)_(C,z+4,$+1);else if(P)for(P=0;P<$;++P){var X=C.charCodeAt(P);255<X&&(Jt(z),ye("String has UTF-16 code units that do not fit in 8 bits")),k[z+4+P]=X}else for(P=0;P<$;++P)k[z+4+P]=C[P];return b!==null&&b.push(Jt,z),z},argPackAdvance:8,readValueFromPointer:sr,ja:function(b){Jt(b)}})},m:function(p,d,T){if(T=Be(T),d===2)var b=H,C=te,P=se,$=()=>F,z=1;else d===4&&(b=w,C=D,P=v,$=()=>Y,z=2);Ft(p,{name:T,fromWireType:function(X){for(var J=Y[X>>2],Q=$(),ie,Ie=X+4,Ne=0;Ne<=J;++Ne){var Te=X+4+Ne*d;(Ne==J||Q[Te>>z]==0)&&(Ie=b(Ie,Te-Ie),ie===void 0?ie=Ie:(ie+="\0",ie+=Ie),Ie=Te+d)}return Jt(X),ie},toWireType:function(X,J){typeof J!="string"&&ye("Cannot pass non-string to C++ string type "+T);var Q=P(J),ie=il(4+Q+d);return Y[ie>>2]=Q>>z,C(J,ie+4,Q+d),X!==null&&X.push(Jt,ie),ie},argPackAdvance:8,readValueFromPointer:sr,ja:function(X){Jt(X)}})},t:function(p,d,T,b,C,P){Io[p]={name:Be(d),sa:Qe(T,b),la:Qe(C,P),elements:[]}},s:function(p,d,T,b,C,P,$,z,X){Io[p].elements.push({Aa:d,ya:Qe(T,b),za:C,Ea:P,Da:Qe($,z),Fa:X})},v:function(p,d,T,b,C,P){bo[p]={name:Be(d),sa:Qe(T,b),la:Qe(C,P),Ha:[]}},j:function(p,d,T,b,C,P,$,z,X,J){bo[p].Ha.push({Na:Be(d),Aa:T,ya:Qe(b,C),za:P,Ea:$,Da:Qe(z,X),Fa:J})},G:function(p,d){d=Be(d),Ft(p,{Ra:!0,name:d,argPackAdvance:0,fromWireType:function(){},toWireType:function(){}})},d:function(p,d,T,b){p=rl[p],d=el(d),T=nl(T),p(d,T,null,b)},J:Rd,x:function(p){return p===0?mn(Dd()):(p=nl(p),mn(Dd()[p]))},c:function(p,d){var T=eT(p,d),b=T[0];d=b.name+"_$"+T.slice(1).map(function($){return $.name}).join("_")+"$";var C=Md[d];if(C!==void 0)return C;var P=Array(p-1);return C=QI(($,z,X,J)=>{for(var Q=0,ie=0;ie<p-1;++ie)P[ie]=T[ie+1].readValueFromPointer(J+Q),Q+=T[ie+1].argPackAdvance;for($=$[z].apply($,P),ie=0;ie<p-1;++ie)T[ie+1].Ka&&T[ie+1].Ka(P[ie]);if(!b.Ra)return b.toWireType(X,$)}),Md[d]=C},n:function(p){4<p&&(Ct[p].Ca+=1)},w:function(p,d,T,b){p=el(p);var C=Pd[d];return C||(C=tT(d),Pd[d]=C),C(p,T,b)},K:function(){return mn([])},D:function(p){return mn(nl(p))},H:function(p,d){return p=No(p,"_emval_take_value"),p=p.readValueFromPointer(d),mn(p)},g:function(){q("")},B:function(p){var d=k.length;if(p>>>=0,2147483648<p)return!1;for(var T=1;4>=T;T*=2){var b=d*(1+.2/T);b=Math.min(b,p+100663296),b=Math.max(p,b),0<b%65536&&(b+=65536-b%65536);e:{try{N.grow(Math.min(2147483648,b)-M.byteLength+65535>>>16),V();var C=1;break e}catch{}C=void 0}if(C)return!0}return!1},C:function(){return 0},y:function(){},o:function(p,d,T,b){for(var C=0,P=0;P<T;P++){var $=U[d>>2],z=U[d+4>>2];d+=8;for(var X=0;X<z;X++){var J=k[$+X],Q=nT[p];J===0||J===10?((p===1?S:A)(R(Q,0)),Q.length=0):Q.push(J)}C+=z}return U[b>>2]=C,0},A:function(){}};(function(){function p(C){n.asm=C.exports,N=n.asm.L,V(),ee=n.asm._,ce.unshift(n.asm.M),ge--,n.monitorRunDependencies&&n.monitorRunDependencies(ge),ge==0&&(me!==null&&(clearInterval(me),me=null),pe&&(C=pe,pe=null,C()))}function d(C){p(C.instance)}function T(C){return zI().then(function(P){return WebAssembly.instantiate(P,b)}).then(function(P){return P}).then(C,function(P){A("failed to asynchronously prepare wasm: "+P),q(P)})}var b={a:rT};if(ge++,n.monitorRunDependencies&&n.monitorRunDependencies(ge),n.instantiateWasm)try{return n.instantiateWasm(b,p)}catch(C){return A("Module.instantiateWasm callback failed with error: "+C),!1}return(function(){return h||typeof WebAssembly.instantiateStreaming!="function"||ue()||ne.startsWith("file://")||typeof fetch!="function"?T(d):fetch(ne,{credentials:"same-origin"}).then(function(C){return WebAssembly.instantiateStreaming(C,b).then(d,function(P){return A("wasm streaming compile failed: "+P),A("falling back to ArrayBuffer instantiation"),T(d)})})})().catch(o),{}})(),n.___wasm_call_ctors=function(){return(n.___wasm_call_ctors=n.asm.M).apply(null,arguments)},n.__Z6ToCmdsRK6SkPath=function(){return(n.__Z6ToCmdsRK6SkPath=n.asm.N).apply(null,arguments)},n.__Z8FromCmdsmi=function(){return(n.__Z8FromCmdsmi=n.asm.O).apply(null,arguments)},n.__Z7NewPathv=function(){return(n.__Z7NewPathv=n.asm.P).apply(null,arguments)},n.__Z8CopyPathRK6SkPath=function(){return(n.__Z8CopyPathRK6SkPath=n.asm.Q).apply(null,arguments)},n.__Z6EqualsRK6SkPathS1_=function(){return(n.__Z6EqualsRK6SkPathS1_=n.asm.R).apply(null,arguments)},n.__Z11ToSVGStringRK6SkPath=function(){return(n.__Z11ToSVGStringRK6SkPath=n.asm.S).apply(null,arguments)},n.__Z13FromSVGStringNSt3__212basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE=function(){return(n.__Z13FromSVGStringNSt3__212basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE=n.asm.T).apply(null,arguments)},n.__Z13ApplySimplifyR6SkPath=function(){return(n.__Z13ApplySimplifyR6SkPath=n.asm.U).apply(null,arguments)},n.__Z11ApplyPathOpR6SkPathRKS_8SkPathOp=function(){return(n.__Z11ApplyPathOpR6SkPathRKS_8SkPathOp=n.asm.V).apply(null,arguments)},n.__Z10MakeFromOpRK6SkPathS1_8SkPathOp=function(){return(n.__Z10MakeFromOpRK6SkPathS1_8SkPathOp=n.asm.W).apply(null,arguments)},n.__Z14ResolveBuilderR11SkOpBuilder=function(){return(n.__Z14ResolveBuilderR11SkOpBuilder=n.asm.X).apply(null,arguments)},n.__Z8ToCanvasRK6SkPathN10emscripten3valE=function(){return(n.__Z8ToCanvasRK6SkPathN10emscripten3valE=n.asm.Y).apply(null,arguments)},n.__Z8ToPath2DRK6SkPath=function(){return(n.__Z8ToPath2DRK6SkPath=n.asm.Z).apply(null,arguments)};var Jt=n._free=function(){return(Jt=n._free=n.asm.$).apply(null,arguments)},il=n._malloc=function(){return(il=n._malloc=n.asm.aa).apply(null,arguments)},kd=n.___getTypeName=function(){return(kd=n.___getTypeName=n.asm.ba).apply(null,arguments)};n.___embind_register_native_and_builtin_types=function(){return(n.___embind_register_native_and_builtin_types=n.asm.ca).apply(null,arguments)},n.dynCall_jiji=function(){return(n.dynCall_jiji=n.asm.da).apply(null,arguments)};var Oo;pe=function p(){Oo||ol(),Oo||(pe=p)};function ol(){function p(){if(!Oo&&(Oo=!0,n.calledRun=!0,!O)){if(za(ce),i(n),n.onRuntimeInitialized&&n.onRuntimeInitialized(),n.postRun)for(typeof n.postRun=="function"&&(n.postRun=[n.postRun]);n.postRun.length;){var d=n.postRun.shift();Ee.unshift(d)}za(Ee)}}if(!(0<ge)){if(n.preRun)for(typeof n.preRun=="function"&&(n.preRun=[n.preRun]);n.preRun.length;)ke();za(ae),0<ge||(n.setStatus?(n.setStatus("Running..."),setTimeout(function(){setTimeout(function(){n.setStatus("")},1),p()},1)):p())}}if(n.run=ol,n.preInit)for(typeof n.preInit=="function"&&(n.preInit=[n.preInit]);0<n.preInit.length;)n.preInit.pop()();return ol(),t.ready})})();typeof Pa=="object"&&typeof ud=="object"?ud.exports=ld:typeof define=="function"&&define.amd?define([],function(){return ld}):typeof Pa=="object"&&(Pa.PathKitInit=ld)});var fT={toSorted(e){"use strict";if(e!==void 0&&typeof e!="function")throw new TypeError("Array comparator must be a function.");if(this==null)throw new TypeError("Cannot sort a null or undefined value.");return Array.from({length:this.length},(t,n)=>this[n]).sort(e)},toReversed(){"use strict";if(this==null)throw new TypeError("Cannot reverse a null or undefined value.");let e=Array.from({length:this.length});for(let t=0;t<e.length;t++)e[t]=this[e.length-t-1];return e}};for(let[e,t]of Object.entries(fT))typeof Array.prototype[e]!="function"&&Object.defineProperty(Array.prototype,e,{value:t,configurable:!0,writable:!0});var Ve=Uint8Array,ct=Uint16Array,vl=Int32Array,Do=new Ve([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Mo=new Ve([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),dl=new Ve([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),zd=function(e,t){for(var n=new ct(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new vl(n[30]),r=1;r<30;++r)for(var o=n[r];o<n[r+1];++o)i[o]=o-n[r]<<5|r;return{b:n,r:i}},Hd=zd(Do,2),Wd=Hd.b,pl=Hd.r;Wd[28]=258,pl[258]=28;var jd=zd(Mo,0),dT=jd.b,Vd=jd.r,ml=new ct(32768);for(Se=0;Se<32768;++Se)Zt=(Se&43690)>>1|(Se&21845)<<1,Zt=(Zt&52428)>>2|(Zt&13107)<<2,Zt=(Zt&61680)>>4|(Zt&3855)<<4,ml[Se]=((Zt&65280)>>8|(Zt&255)<<8)>>1;var Zt,Se,Bt=(function(e,t,n){for(var r=e.length,i=0,o=new ct(t);i<r;++i)e[i]&&++o[e[i]-1];var s=new ct(t);for(i=1;i<t;++i)s[i]=s[i-1]+o[i-1]<<1;var a;if(n){a=new ct(1<<t);var l=15-t;for(i=0;i<r;++i)if(e[i])for(var u=i<<4|e[i],c=t-e[i],f=s[e[i]-1]++<<c,m=f|(1<<c)-1;f<=m;++f)a[ml[f]>>l]=u}else for(a=new ct(r),i=0;i<r;++i)e[i]&&(a[i]=ml[s[e[i]-1]++]>>15-e[i]);return a}),gn=new Ve(288);for(Se=0;Se<144;++Se)gn[Se]=8;var Se;for(Se=144;Se<256;++Se)gn[Se]=9;var Se;for(Se=256;Se<280;++Se)gn[Se]=7;var Se;for(Se=280;Se<288;++Se)gn[Se]=8;var Se,oi=new Ve(32);for(Se=0;Se<32;++Se)oi[Se]=5;var Se,pT=Bt(gn,9,0),mT=Bt(gn,9,1),hT=Bt(oi,5,0),gT=Bt(oi,5,1),ll=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},Ot=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},ul=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},Il=function(e){return(e+7)/8|0},si=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new Ve(e.subarray(t,n))};var yT=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ye=function(e,t,n){var r=new Error(t||yT[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,Ye),!n)throw r;return r},vT=function(e,t,n,r){var i=e.length,o=r?r.length:0;if(!i||t.f&&!t.l)return n||new Ve(0);var s=!n,a=s||t.i!=2,l=t.i;s&&(n=new Ve(i*3));var u=function(ge){var me=n.length;if(ge>me){var pe=new Ve(Math.max(me*2,ge));pe.set(n),n=pe}},c=t.f||0,f=t.p||0,m=t.b||0,I=t.l,y=t.d,g=t.m,S=t.n,A=i*8;do{if(!I){c=Ot(e,f,1);var h=Ot(e,f+1,3);if(f+=3,h)if(h==1)I=mT,y=gT,g=9,S=5;else if(h==2){var E=Ot(e,f,31)+257,R=Ot(e,f+10,15)+4,_=E+Ot(e,f+5,31)+1;f+=14;for(var G=new Ve(_),H=new Ve(19),te=0;te<R;++te)H[dl[te]]=Ot(e,f+te*3,7);f+=R*3;for(var se=ll(H),w=(1<<se)-1,D=Bt(H,se,1),te=0;te<_;){var v=D[Ot(e,f,w)];f+=v&15;var x=v>>4;if(x<16)G[te++]=x;else{var M=0,L=0;for(x==16?(L=3+Ot(e,f,3),f+=2,M=G[te-1]):x==17?(L=3+Ot(e,f,7),f+=3):x==18&&(L=11+Ot(e,f,127),f+=7);L--;)G[te++]=M}}var k=G.subarray(0,E),B=G.subarray(E);g=ll(k),S=ll(B),I=Bt(k,g,1),y=Bt(B,S,1)}else Ye(1);else{var x=Il(f)+4,N=e[x-4]|e[x-3]<<8,O=x+N;if(O>i){l&&Ye(0);break}a&&u(m+N),n.set(e.subarray(x,O),m),t.b=m+=N,t.p=f=O*8,t.f=c;continue}if(f>A){l&&Ye(0);break}}a&&u(m+131072);for(var F=(1<<g)-1,U=(1<<S)-1,Y=f;;Y=f){var M=I[ul(e,f)&F],W=M>>4;if(f+=M&15,f>A){l&&Ye(0);break}if(M||Ye(2),W<256)n[m++]=W;else if(W==256){Y=f,I=null;break}else{var Z=W-254;if(W>264){var te=W-257,V=Do[te];Z=Ot(e,f,(1<<V)-1)+Wd[te],f+=V}var ee=y[ul(e,f)&U],ae=ee>>4;ee||Ye(3),f+=ee&15;var B=dT[ae];if(ae>3){var V=Mo[ae];B+=ul(e,f)&(1<<V)-1,f+=V}if(f>A){l&&Ye(0);break}a&&u(m+131072);var ce=m+Z;if(m<B){var Ee=o-B,ke=Math.min(B,ce);for(Ee+m<0&&Ye(3);m<ke;++m)n[m]=r[Ee+m]}for(;m<ce;++m)n[m]=n[m-B]}}t.l=I,t.p=Y,t.b=m,t.f=c,I&&(c=1,t.m=g,t.d=y,t.n=S)}while(!c);return m!=n.length&&s?si(n,0,m):n.subarray(0,m)},Qt=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},ri=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},cl=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,o=n.slice();if(!i)return{t:Xd,l:0};if(i==1){var s=new Ve(n[0].s+1);return s[n[0].s]=1,{t:s,l:1}}n.sort(function(O,E){return O.f-E.f}),n.push({s:-1,f:25001});var a=n[0],l=n[1],u=0,c=1,f=2;for(n[0]={s:-1,f:a.f+l.f,l:a,r:l};c!=i-1;)a=n[n[u].f<n[f].f?u++:f++],l=n[u!=c&&n[u].f<n[f].f?u++:f++],n[c++]={s:-1,f:a.f+l.f,l:a,r:l};for(var m=o[0].s,r=1;r<i;++r)o[r].s>m&&(m=o[r].s);var I=new ct(m+1),y=hl(n[c-1],I,0);if(y>t){var r=0,g=0,S=y-t,A=1<<S;for(o.sort(function(E,R){return I[R.s]-I[E.s]||E.f-R.f});r<i;++r){var h=o[r].s;if(I[h]>t)g+=A-(1<<y-I[h]),I[h]=t;else break}for(g>>=S;g>0;){var x=o[r].s;I[x]<t?g-=1<<t-I[x]++-1:++r}for(;r>=0&&g;--r){var N=o[r].s;I[N]==t&&(--I[N],++g)}y=t}return{t:new Ve(I),l:y}},hl=function(e,t,n){return e.s==-1?Math.max(hl(e.l,t,n+1),hl(e.r,t,n+1)):t[e.s]=n},Fd=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new ct(++t),r=0,i=e[0],o=1,s=function(l){n[r++]=l},a=1;a<=t;++a)if(e[a]==i&&a!=t)++o;else{if(!i&&o>2){for(;o>138;o-=138)s(32754);o>2&&(s(o>10?o-11<<5|28690:o-3<<5|12305),o=0)}else if(o>3){for(s(i),--o;o>6;o-=6)s(8304);o>2&&(s(o-3<<5|8208),o=0)}for(;o--;)s(i);o=1,i=e[a]}return{c:n.subarray(0,r),n:t}},ii=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},$d=function(e,t,n){var r=n.length,i=Il(t+2);e[i]=r&255,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var o=0;o<r;++o)e[i+o+4]=n[o];return(i+4+r)*8},Gd=function(e,t,n,r,i,o,s,a,l,u,c){Qt(t,c++,n),++i[256];for(var f=cl(i,15),m=f.t,I=f.l,y=cl(o,15),g=y.t,S=y.l,A=Fd(m),h=A.c,x=A.n,N=Fd(g),O=N.c,E=N.n,R=new ct(19),_=0;_<h.length;++_)++R[h[_]&31];for(var _=0;_<O.length;++_)++R[O[_]&31];for(var G=cl(R,7),H=G.t,te=G.l,se=19;se>4&&!H[dl[se-1]];--se);var w=u+5<<3,D=ii(i,gn)+ii(o,oi)+s,v=ii(i,m)+ii(o,g)+s+14+3*se+ii(R,H)+2*R[16]+3*R[17]+7*R[18];if(l>=0&&w<=D&&w<=v)return $d(t,c,e.subarray(l,l+u));var M,L,k,B;if(Qt(t,c,1+(v<D)),c+=2,v<D){M=Bt(m,I,0),L=m,k=Bt(g,S,0),B=g;var F=Bt(H,te,0);Qt(t,c,x-257),Qt(t,c+5,E-1),Qt(t,c+10,se-4),c+=14;for(var _=0;_<se;++_)Qt(t,c+3*_,H[dl[_]]);c+=3*se;for(var U=[h,O],Y=0;Y<2;++Y)for(var W=U[Y],_=0;_<W.length;++_){var Z=W[_]&31;Qt(t,c,F[Z]),c+=H[Z],Z>15&&(Qt(t,c,W[_]>>5&127),c+=W[_]>>12)}}else M=pT,L=gn,k=hT,B=oi;for(var _=0;_<a;++_){var V=r[_];if(V>255){var Z=V>>18&31;ri(t,c,M[Z+257]),c+=L[Z+257],Z>7&&(Qt(t,c,V>>23&31),c+=Do[Z]);var ee=V&31;ri(t,c,k[ee]),c+=B[ee],ee>3&&(ri(t,c,V>>5&8191),c+=Mo[ee])}else ri(t,c,M[V]),c+=L[V]}return ri(t,c,M[256]),c+L[256]},IT=new vl([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Xd=new Ve(0),TT=function(e,t,n,r,i,o){var s=o.z||e.length,a=new Ve(r+s+5*(1+Math.ceil(s/7e3))+i),l=a.subarray(r,a.length-i),u=o.l,c=(o.r||0)&7;if(t){c&&(l[0]=o.r>>3);for(var f=IT[t-1],m=f>>13,I=f&8191,y=(1<<n)-1,g=o.p||new ct(32768),S=o.h||new ct(y+1),A=Math.ceil(n/3),h=2*A,x=function(q){return(e[q]^e[q+1]<<A^e[q+2]<<h)&y},N=new vl(25e3),O=new ct(288),E=new ct(32),R=0,_=0,G=o.i||0,H=0,te=o.w||0,se=0;G+2<s;++G){var w=x(G),D=G&32767,v=S[w];if(g[D]=v,S[w]=D,te<=G){var M=s-G;if((R>7e3||H>24576)&&(M>423||!u)){c=Gd(e,l,0,N,O,E,_,H,se,G-se,c),H=R=_=0,se=G;for(var L=0;L<286;++L)O[L]=0;for(var L=0;L<30;++L)E[L]=0}var k=2,B=0,F=I,U=D-v&32767;if(M>2&&w==x(G-U))for(var Y=Math.min(m,M)-1,W=Math.min(32767,G),Z=Math.min(258,M);U<=W&&--F&&D!=v;){if(e[G+k]==e[G+k-U]){for(var V=0;V<Z&&e[G+V]==e[G+V-U];++V);if(V>k){if(k=V,B=U,V>Y)break;for(var ee=Math.min(U,V-2),ae=0,L=0;L<ee;++L){var ce=G-U+L&32767,Ee=g[ce],ke=ce-Ee&32767;ke>ae&&(ae=ke,v=ce)}}}D=v,v=g[D],U+=D-v&32767}if(B){N[H++]=268435456|pl[k]<<18|Vd[B];var ge=pl[k]&31,me=Vd[B]&31;_+=Do[ge]+Mo[me],++O[257+ge],++E[me],te=G+k,++R}else N[H++]=e[G],++O[e[G]]}}for(G=Math.max(G,te);G<s;++G)N[H++]=e[G],++O[e[G]];c=Gd(e,l,u,N,O,E,_,H,se,G-se,c),u||(o.r=c&7|l[c/8|0]<<3,c-=7,o.h=S,o.p=g,o.i=G,o.w=te)}else{for(var G=o.w||0;G<s+u;G+=65535){var pe=G+65535;pe>=s&&(l[c/8|0]=u,pe=s),c=$d(l,c+1,e.subarray(G,pe))}o.i=s}return si(a,0,r+Il(c)+i)},ST=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),bT=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=ST[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}};var ET=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var o=t.dictionary.subarray(-32768),s=new Ve(o.length+e.length);s.set(o),s.set(e,o.length),e=s,i.w=o.length}return TT(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},Kd=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n};var Gt=function(e,t){return e[t]|e[t+1]<<8},yt=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},fl=function(e,t){return yt(e,t)+yt(e,t+4)*4294967296},Ke=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8};function ai(e,t){return ET(e,t||{},0,0)}function cr(e,t){return vT(e,{i:2},t&&t.out,t&&t.dictionary)}var Yd=function(e,t,n,r){for(var i in e){var o=e[i],s=t+i,a=r;Array.isArray(o)&&(a=Kd(r,o[1]),o=o[0]),ArrayBuffer.isView(o)?n[s]=[o,a]:(n[s+="/"]=[new Ve(0),a],Yd(o,s,n,r))}},Bd=typeof TextEncoder<"u"&&new TextEncoder,gl=typeof TextDecoder<"u"&&new TextDecoder,xT=0;try{gl.decode(Xd,{stream:!0}),xT=1}catch{}var AT=function(e){for(var t="",n=0;;){var r=e[n++],i=(r>127)+(r>223)+(r>239);if(n+i>e.length)return{s:t,r:si(e,n-1)};i?i==3?(r=((r&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|r>>10,56320|r&1023)):i&1?t+=String.fromCharCode((r&31)<<6|e[n++]&63):t+=String.fromCharCode((r&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(r)}};function Ro(e,t){if(t){for(var n=new Ve(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(Bd)return Bd.encode(e);for(var i=e.length,o=new Ve(e.length+(e.length>>1)),s=0,a=function(c){o[s++]=c},r=0;r<i;++r){if(s+5>o.length){var l=new Ve(s+8+(i-r<<1));l.set(o),o=l}var u=e.charCodeAt(r);u<128||t?a(u):u<2048?(a(192|u>>6),a(128|u&63)):u>55295&&u<57344?(u=65536+(u&1047552)|e.charCodeAt(++r)&1023,a(240|u>>18),a(128|u>>12&63),a(128|u>>6&63),a(128|u&63)):(a(224|u>>12),a(128|u>>6&63),a(128|u&63))}return si(o,0,s)}function Tl(e,t){if(t){for(var n="",r=0;r<e.length;r+=16384)n+=String.fromCharCode.apply(null,e.subarray(r,r+16384));return n}else{if(gl)return gl.decode(e);var i=AT(e),o=i.s,n=i.r;return n.length&&Ye(8),o}}var NT=function(e,t){return t+30+Gt(e,t+26)+Gt(e,t+28)},CT=function(e,t,n){var r=Gt(e,t+28),i=Gt(e,t+30),o=Tl(e.subarray(t+46,t+46+r),!(Gt(e,t+8)&2048)),s=t+46+r,a=OT(e,s,i,n,yt(e,t+20),yt(e,t+24),yt(e,t+42)),l=a[0],u=a[1],c=a[2];return[Gt(e,t+10),l,u,o,s+i+Gt(e,t+32),c]},OT=function(e,t,n,r,i,o,s){var a=i==4294967295,l=o==4294967295,u=s==4294967295,c=t+n,f=a+l+u;if(r&&f){for(;t+4<c;t+=4+Gt(e,t+2))if(Gt(e,t)==1)return[a?fl(e,t+4+8*l):i,l?fl(e,t+4):o,u?fl(e,t+4+8*(l+a)):s,1];r<2&&Ye(13)}return[i,o,s,0]},yl=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;r>65535&&Ye(9),t+=r+4}return t},Ud=function(e,t,n,r,i,o,s,a){var l=r.length,u=n.extra,c=a&&a.length,f=yl(u);Ke(e,t,s!=null?33639248:67324752),t+=4,s!=null&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(o<0&&8),e[t++]=i&&8,e[t++]=n.compression&255,e[t++]=n.compression>>8;var m=new Date(n.mtime==null?Date.now():n.mtime),I=m.getFullYear()-1980;if((I<0||I>119)&&Ye(10),Ke(e,t,I<<25|m.getMonth()+1<<21|m.getDate()<<16|m.getHours()<<11|m.getMinutes()<<5|m.getSeconds()>>1),t+=4,o!=-1&&(Ke(e,t,n.crc),Ke(e,t+4,o<0?-o-2:o),Ke(e,t+8,n.size)),Ke(e,t+12,l),Ke(e,t+14,f),t+=16,s!=null&&(Ke(e,t,c),Ke(e,t+6,n.attrs),Ke(e,t+10,s),t+=14),e.set(r,t),t+=l,f)for(var y in u){var g=u[y],S=g.length;Ke(e,t,+y),Ke(e,t+2,S),e.set(g,t+4),t+=4+S}return c&&(e.set(a,t),t+=c),t},RT=function(e,t,n,r,i){Ke(e,t,101010256),Ke(e,t+8,n),Ke(e,t+10,n),Ke(e,t+12,r),Ke(e,t+16,i)};function fr(e,t){t||(t={});var n={},r=[];Yd(e,"",n,t);var i=0,o=0;for(var s in n){var a=n[s],l=a[0],u=a[1],c=u.level==0?0:8,f=Ro(s),m=f.length,I=u.comment,y=I&&Ro(I),g=y&&y.length,S=yl(u.extra);m>65535&&Ye(11);var A=c?ai(l,u):l,h=A.length,x=bT();x.p(l),r.push(Kd(u,{size:l.length,crc:x.d(),c:A,f,m:y,u:m!=s.length||y&&I.length!=g,o:i,compression:c})),i+=30+m+S+h,o+=76+2*(m+S)+(g||0)+h}for(var N=new Ve(o+22),O=i,E=o-i,R=0;R<r.length;++R){var f=r[R];Ud(N,f.o,f,f.f,f.u,f.c.length);var _=30+f.f.length+yl(f.extra);N.set(f.c,f.o+_),Ud(N,i,f,f.f,f.u,f.c.length,f.o,f.m),i+=16+_+(f.m?f.m.length:0)}return RT(N,i,r.length,E,O),N}function dr(e,t){for(var n={},r=e.length-22;yt(e,r)!=101010256;--r)(!r||e.length-r>65558)&&Ye(13);var i=Gt(e,r+8);if(!i)return{};var o=yt(e,r+16),s=yt(e,r-20)==117853008;if(s){var a=yt(e,r-12);s=yt(e,a)==101075792,s&&(i=yt(e,a+32),o=yt(e,a+48))}for(var l=t&&t.filter,u=0;u<i;++u){var c=CT(e,o,s),f=c[0],m=c[1],I=c[2],y=c[3],g=c[4],S=c[5],A=NT(e,S);o=g,(!l||l({name:y,size:m,originalSize:I,compression:f}))&&(f?f==8?n[y]=cr(e.subarray(A,A+m),{out:new Ve(I)}):Ye(14,"unknown compression type "+f):n[y]=si(e,A,A+m))}return n}var ya=ur(mr(),1);var qT=(e,t)=>{if(typeof e=="number"){if(t===3)return{mode:"rgb",r:(e>>8&15|e>>4&240)/255,g:(e>>4&15|e&240)/255,b:(e&15|e<<4&240)/255};if(t===4)return{mode:"rgb",r:(e>>12&15|e>>8&240)/255,g:(e>>8&15|e>>4&240)/255,b:(e>>4&15|e&240)/255,alpha:(e&15|e<<4&240)/255};if(t===6)return{mode:"rgb",r:(e>>16&255)/255,g:(e>>8&255)/255,b:(e&255)/255};if(t===8)return{mode:"rgb",r:(e>>24&255)/255,g:(e>>16&255)/255,b:(e>>8&255)/255,alpha:(e&255)/255}}},ko=qT;var JT={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cp=JT;var ZT=e=>ko(cp[e.toLowerCase()],6),fp=ZT;var QT=/^#?([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})$/i,eS=e=>{let t;return(t=e.match(QT))?ko(parseInt(t[1],16),t[1].length):void 0},dp=eS;var nt="([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)",b2=`(?:${nt}|none)`,_n=`${nt}%`,E2=`(?:${nt}%|none)`,fi=`(?:${nt}%|${nt})`,tS=`(?:${nt}%|${nt}|none)`,pp=`(?:${nt}(deg|grad|rad|turn)|${nt})`,x2=`(?:${nt}(deg|grad|rad|turn)|${nt}|none)`,vn="\\s*,\\s*";var A2=new RegExp("^"+tS+"$");var nS=new RegExp(`^rgba?\\(\\s*${nt}${vn}${nt}${vn}${nt}\\s*(?:,\\s*${fi}\\s*)?\\)$`),rS=new RegExp(`^rgba?\\(\\s*${_n}${vn}${_n}${vn}${_n}\\s*(?:,\\s*${fi}\\s*)?\\)$`),iS=e=>{let t={mode:"rgb"},n;if(n=e.match(nS))n[1]!==void 0&&(t.r=n[1]/255),n[2]!==void 0&&(t.g=n[2]/255),n[3]!==void 0&&(t.b=n[3]/255);else if(n=e.match(rS))n[1]!==void 0&&(t.r=n[1]/100),n[2]!==void 0&&(t.g=n[2]/100),n[3]!==void 0&&(t.b=n[3]/100);else return;return n[4]!==void 0?t.alpha=Math.max(0,Math.min(1,n[4]/100)):n[5]!==void 0&&(t.alpha=Math.max(0,Math.min(1,+n[5]))),t},mp=iS;var oS=(e,t)=>e===void 0?void 0:typeof e!="object"?El(e):e.mode!==void 0?e:t?{...e,mode:t}:void 0,hr=oS;var sS=(e="rgb")=>t=>(t=hr(t,e))!==void 0?t.mode===e?t:Dt[t.mode][e]?Dt[t.mode][e](t):e==="rgb"?Dt[t.mode].rgb(t):Dt.rgb[e](Dt[t.mode].rgb(t)):void 0,He=sS;var Dt={},hp={},di=[],xl={},aS=e=>e,be=e=>(Dt[e.mode]={...Dt[e.mode],...e.toMode},Object.keys(e.fromMode||{}).forEach(t=>{Dt[t]||(Dt[t]={}),Dt[t][e.mode]=e.fromMode[t]}),e.ranges||(e.ranges={}),e.difference||(e.difference={}),e.channels.forEach(t=>{if(e.ranges[t]===void 0&&(e.ranges[t]=[0,1]),!e.interpolate[t])throw new Error(`Missing interpolator for: ${t}`);typeof e.interpolate[t]=="function"&&(e.interpolate[t]={use:e.interpolate[t]}),e.interpolate[t].fixup||(e.interpolate[t].fixup=aS)}),hp[e.mode]=e,(e.parse||[]).forEach(t=>{lS(t,e.mode)}),He(e.mode)),en=e=>hp[e],lS=(e,t)=>{if(typeof e=="string"){if(!t)throw new Error("'mode' required when 'parser' is a string");xl[e]=t}else typeof e=="function"&&di.indexOf(e)<0&&di.push(e)};var Al=/[^\x00-\x7F]|[a-zA-Z_]/,uS=/[^\x00-\x7F]|[-\w]/,j={Function:"function",Ident:"ident",Number:"number",Percentage:"percentage",ParenClose:")",None:"none",Hue:"hue",Alpha:"alpha"},fe=0;function Lo(e){let t=e[fe],n=e[fe+1];return t==="-"||t==="+"?/\d/.test(n)||n==="."&&/\d/.test(e[fe+2]):t==="."?/\d/.test(n):/\d/.test(t)}function Nl(e){if(fe>=e.length)return!1;let t=e[fe];if(Al.test(t))return!0;if(t==="-"){if(e.length-fe<2)return!1;let n=e[fe+1];return!!(n==="-"||Al.test(n))}return!1}var cS={deg:1,rad:180/Math.PI,grad:9/10,turn:360};function pi(e){let t="";if((e[fe]==="-"||e[fe]==="+")&&(t+=e[fe++]),t+=_o(e),e[fe]==="."&&/\d/.test(e[fe+1])&&(t+=e[fe++]+_o(e)),(e[fe]==="e"||e[fe]==="E")&&((e[fe+1]==="-"||e[fe+1]==="+")&&/\d/.test(e[fe+2])?t+=e[fe++]+e[fe++]+_o(e):/\d/.test(e[fe+1])&&(t+=e[fe++]+_o(e))),Nl(e)){let n=Vo(e);return n==="deg"||n==="rad"||n==="turn"||n==="grad"?{type:j.Hue,value:t*cS[n]}:void 0}return e[fe]==="%"?(fe++,{type:j.Percentage,value:+t}):{type:j.Number,value:+t}}function _o(e){let t="";for(;/\d/.test(e[fe]);)t+=e[fe++];return t}function Vo(e){let t="";for(;fe<e.length&&uS.test(e[fe]);)t+=e[fe++];return t}function fS(e){let t=Vo(e);return e[fe]==="("?(fe++,{type:j.Function,value:t}):t==="none"?{type:j.None,value:void 0}:{type:j.Ident,value:t}}function dS(e=""){let t=e.trim(),n=[],r;for(fe=0;fe<t.length;){if(r=t[fe++],r===`
`||r==="	"||r===" "){for(;fe<t.length&&(t[fe]===`
`||t[fe]==="	"||t[fe]===" ");)fe++;continue}if(r===",")return;if(r===")"){n.push({type:j.ParenClose});continue}if(r==="+"){if(fe--,Lo(t)){n.push(pi(t));continue}return}if(r==="-"){if(fe--,Lo(t)){n.push(pi(t));continue}if(Nl(t)){n.push({type:j.Ident,value:Vo(t)});continue}return}if(r==="."){if(fe--,Lo(t)){n.push(pi(t));continue}return}if(r==="/"){for(;fe<t.length&&(t[fe]===`
`||t[fe]==="	"||t[fe]===" ");)fe++;let i;if(Lo(t)&&(i=pi(t),i.type!==j.Hue)){n.push({type:j.Alpha,value:i});continue}if(Nl(t)&&Vo(t)==="none"){n.push({type:j.Alpha,value:{type:j.None,value:void 0}});continue}return}if(/\d/.test(r)){fe--,n.push(pi(t));continue}if(Al.test(r)){fe--,n.push(fS(t));continue}return}return n}function pS(e){e._i=0;let t=e[e._i++];if(!t||t.type!==j.Function||t.value!=="color"||(t=e[e._i++],t.type!==j.Ident))return;let n=xl[t.value];if(!n)return;let r={mode:n},i=gp(e,!1);if(!i)return;let o=en(n).channels;for(let s=0,a,l;s<o.length;s++)a=i[s],l=o[s],a.type!==j.None&&(r[l]=a.type===j.Number?a.value:a.value/100,l==="alpha"&&(r[l]=Math.max(0,Math.min(1,r[l]))));return r}function gp(e,t){let n=[],r;for(;e._i<e.length;){if(r=e[e._i++],r.type===j.None||r.type===j.Number||r.type===j.Alpha||r.type===j.Percentage||t&&r.type===j.Hue){n.push(r);continue}if(r.type===j.ParenClose){if(e._i<e.length)return;continue}return}if(!(n.length<3||n.length>4)){if(n.length===4){if(n[3].type!==j.Alpha)return;n[3]=n[3].value}return n.length===3&&n.push({type:j.None,value:void 0}),n.every(i=>i.type!==j.Alpha)?n:void 0}}function mS(e,t){e._i=0;let n=e[e._i++];if(!n||n.type!==j.Function)return;let r=gp(e,t);if(r)return r.unshift(n.value),r}var hS=e=>{if(typeof e!="string")return;let t=dS(e),n=t?mS(t,!0):void 0,r,i=0,o=di.length;for(;i<o;)if((r=di[i++](e,n))!==void 0)return r;return t?pS(t):void 0},El=hS;function gS(e,t){if(!t||t[0]!=="rgb"&&t[0]!=="rgba")return;let n={mode:"rgb"},[,r,i,o,s]=t;if(!(r.type===j.Hue||i.type===j.Hue||o.type===j.Hue))return r.type!==j.None&&(n.r=r.type===j.Number?r.value/255:r.value/100),i.type!==j.None&&(n.g=i.type===j.Number?i.value/255:i.value/100),o.type!==j.None&&(n.b=o.type===j.Number?o.value/255:o.value/100),s.type!==j.None&&(n.alpha=Math.min(1,Math.max(0,s.type===j.Number?s.value:s.value/100))),n}var yp=gS;var yS=e=>e==="transparent"?{mode:"rgb",r:0,g:0,b:0,alpha:0}:void 0,vp=yS;var Ip=(e,t,n)=>e+n*(t-e);var vS=e=>{let t=[];for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1];r===void 0&&i===void 0?t.push(void 0):r!==void 0&&i!==void 0?t.push([r,i]):t.push(r!==void 0?[r,r]:[i,i])}return t},Tp=e=>t=>{let n=vS(t);return r=>{let i=r*n.length,o=r>=1?n.length-1:Math.max(Math.floor(i),0),s=n[o];return s===void 0?void 0:e(s[0],s[1],i-o)}};var K=Tp(Ip);var he=e=>{let t=!1,n=e.map(r=>r!==void 0?(t=!0,r):1);return t?n:e};var IS={mode:"rgb",channels:["r","g","b","alpha"],parse:[yp,dp,mp,fp,vp,"srgb"],serialize:"srgb",interpolate:{r:K,g:K,b:K,alpha:{use:K,fixup:he}},gamut:!0,white:{r:1,g:1,b:1},black:{r:0,g:0,b:0}},vt=IS;var Cl=(e=0)=>Math.pow(Math.abs(e),2.19921875)*Math.sign(e),TS=e=>{let t=Cl(e.r),n=Cl(e.g),r=Cl(e.b),i={mode:"xyz65",x:.5766690429101305*t+.1855582379065463*n+.1882286462349947*r,y:.297344975250536*t+.6273635662554661*n+.0752914584939979*r,z:.0270313613864123*t+.0706888525358272*n+.9913375368376386*r};return e.alpha!==void 0&&(i.alpha=e.alpha),i},Ol=TS;var Rl=e=>Math.pow(Math.abs(e),.4547069271758437)*Math.sign(e),SS=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:"a98",r:Rl(e*2.0415879038107465-t*.5650069742788597-.3447313507783297*n),g:Rl(e*-.9692436362808798+t*1.8759675015077206+.0415550574071756*n),b:Rl(e*.0134442806320312-t*.1183623922310184+1.0151749943912058*n)};return r!==void 0&&(i.alpha=r),i},Dl=SS;var Ml=(e=0)=>{let t=Math.abs(e);return t<=.04045?e/12.92:(Math.sign(e)||1)*Math.pow((t+.055)/1.055,2.4)},bS=({r:e,g:t,b:n,alpha:r})=>{let i={mode:"lrgb",r:Ml(e),g:Ml(t),b:Ml(n)};return r!==void 0&&(i.alpha=r),i},It=bS;var ES=e=>{let{r:t,g:n,b:r,alpha:i}=It(e),o={mode:"xyz65",x:.4123907992659593*t+.357584339383878*n+.1804807884018343*r,y:.2126390058715102*t+.715168678767756*n+.0721923153607337*r,z:.0193308187155918*t+.119194779794626*n+.9505321522496607*r};return i!==void 0&&(o.alpha=i),o},st=ES;var Pl=(e=0)=>{let t=Math.abs(e);return t>.0031308?(Math.sign(e)||1)*(1.055*Math.pow(t,.4166666666666667)-.055):e*12.92},xS=({r:e,g:t,b:n,alpha:r},i="rgb")=>{let o={mode:i,r:Pl(e),g:Pl(t),b:Pl(n)};return r!==void 0&&(o.alpha=r),o},Tt=xS;var AS=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Tt({r:e*3.2409699419045226-t*1.537383177570094-.4986107602930034*n,g:e*-.9692436362808796+t*1.8759675015077204+.0415550574071756*n,b:e*.0556300796969936-t*.2039769588889765+1.0569715142428784*n});return r!==void 0&&(i.alpha=r),i},at=AS;var NS={...vt,mode:"a98",parse:["a98-rgb"],serialize:"a98-rgb",fromMode:{rgb:e=>Dl(st(e)),xyz65:Dl},toMode:{rgb:e=>at(Ol(e)),xyz65:Ol}},Sp=NS;var CS=e=>(e=e%360)<0?e+360:e,xe=CS;var OS=(e,t)=>e.map((n,r,i)=>{if(n===void 0)return n;let o=xe(n);return r===0||e[r-1]===void 0?o:t(o-xe(i[r-1]))}).reduce((n,r)=>!n.length||r===void 0||n[n.length-1]===void 0?(n.push(r),n):(n.push(r+n[n.length-1]),n),[]),je=e=>OS(e,t=>Math.abs(t)<=180?t:t-360*Math.sign(t));var Ue=[-.14861,1.78277,-.29227,-.90649,1.97294,0],bp=Math.PI/180,Ep=180/Math.PI;var xp=Ue[3]*Ue[4],Ap=Ue[1]*Ue[4],Np=Ue[1]*Ue[2]-Ue[0]*Ue[3],RS=({r:e,g:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(Np*n+e*xp-t*Ap)/(Np+xp-Ap),o=n-i,s=(Ue[4]*(t-i)-Ue[2]*o)/Ue[3],a={mode:"cubehelix",l:i,s:i===0||i===1?void 0:Math.sqrt(o*o+s*s)/(Ue[4]*i*(1-i))};return a.s&&(a.h=Math.atan2(s,o)*Ep-120),r!==void 0&&(a.alpha=r),a},Cp=RS;var DS=({h:e,s:t,l:n,alpha:r})=>{let i={mode:"rgb"};e=(e===void 0?0:e+120)*bp,n===void 0&&(n=0);let o=t===void 0?0:t*n*(1-n),s=Math.cos(e),a=Math.sin(e);return i.r=n+o*(Ue[0]*s+Ue[1]*a),i.g=n+o*(Ue[2]*s+Ue[3]*a),i.b=n+o*(Ue[4]*s+Ue[5]*a),r!==void 0&&(i.alpha=r),i},Op=DS;var tn=(e,t)=>{if(e.h===void 0||t.h===void 0||!e.s||!t.s)return 0;let n=xe(e.h),r=xe(t.h),i=Math.sin((r-n+360)/2*Math.PI/180);return 2*Math.sqrt(e.s*t.s)*i},wl=(e,t)=>{if(e.h===void 0||t.h===void 0)return 0;let n=xe(e.h),r=xe(t.h);return Math.abs(r-n)>180?n-(r-360*Math.sign(r-n)):r-n},nn=(e,t)=>{if(e.h===void 0||t.h===void 0||!e.c||!t.c)return 0;let n=xe(e.h),r=xe(t.h),i=Math.sin((r-n+360)/2*Math.PI/180);return 2*Math.sqrt(e.c*t.c)*i},mi=(e="rgb",t=[1,1,1,0])=>{let n=en(e),r=n.channels,i=n.difference,o=He(e);return(s,a)=>{let l=o(s),u=o(a);return Math.sqrt(r.reduce((c,f,m)=>{let I=i[f]?i[f](l,u):l[f]-u[f];return c+(t[m]||0)*Math.pow(isNaN(I)?0:I,2)},0))}};var $e=e=>{let t=e.reduce((r,i)=>{if(i!==void 0){let o=i*Math.PI/180;r.sin+=Math.sin(o),r.cos+=Math.cos(o)}return r},{sin:0,cos:0}),n=Math.atan2(t.sin,t.cos)*180/Math.PI;return n<0?360+n:n};var MS={mode:"cubehelix",channels:["h","s","l","alpha"],parse:["--cubehelix"],serialize:"--cubehelix",ranges:{h:[0,360],s:[0,4.614],l:[0,1]},fromMode:{rgb:Cp},toMode:{rgb:Op},interpolate:{h:{use:K,fixup:je},s:K,l:K,alpha:{use:K,fixup:he}},difference:{h:tn},average:{h:$e}},Rp=MS;var PS=({l:e,a:t,b:n,alpha:r},i="lch")=>{t===void 0&&(t=0),n===void 0&&(n=0);let o=Math.sqrt(t*t+n*n),s={mode:i,l:e,c:o};return o&&(s.h=xe(Math.atan2(n,t)*180/Math.PI)),r!==void 0&&(s.alpha=r),s},ft=PS;var wS=({l:e,c:t,h:n,alpha:r},i="lab")=>{n===void 0&&(n=0);let o={mode:i,l:e,a:t?t*Math.cos(n/180*Math.PI):0,b:t?t*Math.sin(n/180*Math.PI):0};return r!==void 0&&(o.alpha=r),o},dt=wS;var Fo=Math.pow(29,3)/Math.pow(3,3),Go=Math.pow(6,3)/Math.pow(29,3);var Me={X:.9642956764295677,Y:1,Z:.8251046025104602},In={X:.3127/.329,Y:1,Z:(1-.3127-.329)/.329},BM=Math.pow(29,3)/Math.pow(3,3),UM=Math.pow(6,3)/Math.pow(29,3);var kl=e=>Math.pow(e,3)>Go?Math.pow(e,3):(116*e-16)/Fo,kS=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(e+16)/116,o=t/500+i,s=i-n/200,a={mode:"xyz65",x:kl(o)*In.X,y:kl(i)*In.Y,z:kl(s)*In.Z};return r!==void 0&&(a.alpha=r),a},Bo=kS;var LS=e=>at(Bo(e)),Tn=LS;var Ll=e=>e>Go?Math.cbrt(e):(Fo*e+16)/116,_S=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Ll(e/In.X),o=Ll(t/In.Y),s=Ll(n/In.Z),a={mode:"lab65",l:116*o-16,a:500*(i-o),b:200*(o-s)};return r!==void 0&&(a.alpha=r),a},Uo=_S;var VS=e=>{let t=Uo(st(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t},Sn=VS;var Vn=.14444444444444443*Math.PI,gr=Math.cos(Vn),yr=Math.sin(Vn),zo=100/Math.log(139/100);var FS=({l:e,c:t,h:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:"lab65",l:(Math.exp(e*1/zo)-1)/.0039},o=(Math.exp(.0435*t*1*1)-1)/.075,s=o*Math.cos(n/180*Math.PI-Vn),a=o*Math.sin(n/180*Math.PI-Vn);return i.a=s*gr-a/.83*yr,i.b=s*yr+a/.83*gr,r!==void 0&&(i.alpha=r),i},gi=FS;var GS=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=t*gr+n*yr,o=.83*(n*gr-t*yr),s=Math.sqrt(i*i+o*o),a={mode:"dlch",l:zo/1*Math.log(1+.0039*e),c:Math.log(1+.075*s)/(.0435*1*1)};return a.c&&(a.h=xe((Math.atan2(o,i)+Vn)/Math.PI*180)),r!==void 0&&(a.alpha=r),a},yi=GS;var Dp=e=>gi(ft(e,"dlch")),Mp=e=>dt(yi(e),"dlab"),BS={mode:"dlab",parse:["--din99o-lab"],serialize:"--din99o-lab",toMode:{lab65:Dp,rgb:e=>Tn(Dp(e))},fromMode:{lab65:Mp,rgb:e=>Mp(Sn(e))},channels:["l","a","b","alpha"],ranges:{l:[0,100],a:[-40.09,45.501],b:[-40.469,44.344]},interpolate:{l:K,a:K,b:K,alpha:{use:K,fixup:he}}},Pp=BS;var US={mode:"dlch",parse:["--din99o-lch"],serialize:"--din99o-lch",toMode:{lab65:gi,dlab:e=>dt(e,"dlab"),rgb:e=>Tn(gi(e))},fromMode:{lab65:yi,dlab:e=>ft(e,"dlch"),rgb:e=>yi(Sn(e))},channels:["l","c","h","alpha"],ranges:{l:[0,100],c:[0,51.484],h:[0,360]},interpolate:{l:K,c:K,h:{use:K,fixup:je},alpha:{use:K,fixup:he}},difference:{h:nn},average:{h:$e}},wp=US;function Vl({h:e,s:t,i:n,alpha:r}){e=xe(e!==void 0?e:0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.abs(e/60%2-1),o;switch(Math.floor(e/60)){case 0:o={r:n*(1+t*(3/(2-i)-1)),g:n*(1+t*(3*(1-i)/(2-i)-1)),b:n*(1-t)};break;case 1:o={r:n*(1+t*(3*(1-i)/(2-i)-1)),g:n*(1+t*(3/(2-i)-1)),b:n*(1-t)};break;case 2:o={r:n*(1-t),g:n*(1+t*(3/(2-i)-1)),b:n*(1+t*(3*(1-i)/(2-i)-1))};break;case 3:o={r:n*(1-t),g:n*(1+t*(3*(1-i)/(2-i)-1)),b:n*(1+t*(3/(2-i)-1))};break;case 4:o={r:n*(1+t*(3*(1-i)/(2-i)-1)),g:n*(1-t),b:n*(1+t*(3/(2-i)-1))};break;case 5:o={r:n*(1+t*(3/(2-i)-1)),g:n*(1-t),b:n*(1+t*(3*(1-i)/(2-i)-1))};break;default:o={r:n*(1-t),g:n*(1-t),b:n*(1-t)}}return o.mode="rgb",r!==void 0&&(o.alpha=r),o}function Fl({r:e,g:t,b:n,alpha:r}){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.max(e,t,n),o=Math.min(e,t,n),s={mode:"hsi",s:e+t+n===0?0:1-3*o/(e+t+n),i:(e+t+n)/3};return i-o!==0&&(s.h=(i===e?(t-n)/(i-o)+(t<n)*6:i===t?(n-e)/(i-o)+2:(e-t)/(i-o)+4)*60),r!==void 0&&(s.alpha=r),s}var zS={mode:"hsi",toMode:{rgb:Vl},parse:["--hsi"],serialize:"--hsi",fromMode:{rgb:Fl},channels:["h","s","i","alpha"],ranges:{h:[0,360]},gamut:"rgb",interpolate:{h:{use:K,fixup:je},s:K,i:K,alpha:{use:K,fixup:he}},difference:{h:tn},average:{h:$e}},kp=zS;function Gl({h:e,s:t,l:n,alpha:r}){e=xe(e!==void 0?e:0),t===void 0&&(t=0),n===void 0&&(n=0);let i=n+t*(n<.5?n:1-n),o=i-(i-n)*2*Math.abs(e/60%2-1),s;switch(Math.floor(e/60)){case 0:s={r:i,g:o,b:2*n-i};break;case 1:s={r:o,g:i,b:2*n-i};break;case 2:s={r:2*n-i,g:i,b:o};break;case 3:s={r:2*n-i,g:o,b:i};break;case 4:s={r:o,g:2*n-i,b:i};break;case 5:s={r:i,g:2*n-i,b:o};break;default:s={r:2*n-i,g:2*n-i,b:2*n-i}}return s.mode="rgb",r!==void 0&&(s.alpha=r),s}function Bl({r:e,g:t,b:n,alpha:r}){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.max(e,t,n),o=Math.min(e,t,n),s={mode:"hsl",s:i===o?0:(i-o)/(1-Math.abs(i+o-1)),l:.5*(i+o)};return i-o!==0&&(s.h=(i===e?(t-n)/(i-o)+(t<n)*6:i===t?(n-e)/(i-o)+2:(e-t)/(i-o)+4)*60),r!==void 0&&(s.alpha=r),s}var HS=(e,t)=>{switch(t){case"deg":return+e;case"rad":return e/Math.PI*180;case"grad":return e/10*9;case"turn":return e*360}},Lp=HS;var WS=new RegExp(`^hsla?\\(\\s*${pp}${vn}${_n}${vn}${_n}\\s*(?:,\\s*${fi}\\s*)?\\)$`),jS=e=>{let t=e.match(WS);if(!t)return;let n={mode:"hsl"};return t[3]!==void 0?n.h=+t[3]:t[1]!==void 0&&t[2]!==void 0&&(n.h=Lp(t[1],t[2])),t[4]!==void 0&&(n.s=Math.min(Math.max(0,t[4]/100),1)),t[5]!==void 0&&(n.l=Math.min(Math.max(0,t[5]/100),1)),t[6]!==void 0?n.alpha=Math.max(0,Math.min(1,t[6]/100)):t[7]!==void 0&&(n.alpha=Math.max(0,Math.min(1,+t[7]))),n},_p=jS;function $S(e,t){if(!t||t[0]!=="hsl"&&t[0]!=="hsla")return;let n={mode:"hsl"},[,r,i,o,s]=t;if(r.type!==j.None){if(r.type===j.Percentage)return;n.h=r.value}if(i.type!==j.None){if(i.type===j.Hue)return;n.s=i.value/100}if(o.type!==j.None){if(o.type===j.Hue)return;n.l=o.value/100}return s.type!==j.None&&(n.alpha=Math.min(1,Math.max(0,s.type===j.Number?s.value:s.value/100))),n}var Vp=$S;var XS={mode:"hsl",toMode:{rgb:Gl},fromMode:{rgb:Bl},channels:["h","s","l","alpha"],ranges:{h:[0,360]},gamut:"rgb",parse:[Vp,_p],serialize:e=>`hsl(${e.h!==void 0?e.h:"none"} ${e.s!==void 0?e.s*100+"%":"none"} ${e.l!==void 0?e.l*100+"%":"none"}${e.alpha<1?` / ${e.alpha}`:""})`,interpolate:{h:{use:K,fixup:je},s:K,l:K,alpha:{use:K,fixup:he}},difference:{h:tn},average:{h:$e}},Ho=XS;function vi({h:e,s:t,v:n,alpha:r}){e=xe(e!==void 0?e:0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.abs(e/60%2-1),o;switch(Math.floor(e/60)){case 0:o={r:n,g:n*(1-t*i),b:n*(1-t)};break;case 1:o={r:n*(1-t*i),g:n,b:n*(1-t)};break;case 2:o={r:n*(1-t),g:n,b:n*(1-t*i)};break;case 3:o={r:n*(1-t),g:n*(1-t*i),b:n};break;case 4:o={r:n*(1-t*i),g:n*(1-t),b:n};break;case 5:o={r:n,g:n*(1-t),b:n*(1-t*i)};break;default:o={r:n*(1-t),g:n*(1-t),b:n*(1-t)}}return o.mode="rgb",r!==void 0&&(o.alpha=r),o}function Ii({r:e,g:t,b:n,alpha:r}){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.max(e,t,n),o=Math.min(e,t,n),s={mode:"hsv",s:i===0?0:1-o/i,v:i};return i-o!==0&&(s.h=(i===e?(t-n)/(i-o)+(t<n)*6:i===t?(n-e)/(i-o)+2:(e-t)/(i-o)+4)*60),r!==void 0&&(s.alpha=r),s}var KS={mode:"hsv",toMode:{rgb:vi},parse:["--hsv"],serialize:"--hsv",fromMode:{rgb:Ii},channels:["h","s","v","alpha"],ranges:{h:[0,360]},gamut:"rgb",interpolate:{h:{use:K,fixup:je},s:K,v:K,alpha:{use:K,fixup:he}},difference:{h:tn},average:{h:$e}},Wo=KS;function Ul({h:e,w:t,b:n,alpha:r}){if(t===void 0&&(t=0),n===void 0&&(n=0),t+n>1){let i=t+n;t/=i,n/=i}return vi({h:e,s:n===1?1:1-t/(1-n),v:1-n,alpha:r})}function zl(e){let t=Ii(e);if(t===void 0)return;let n=t.s!==void 0?t.s:0,r=t.v!==void 0?t.v:0,i={mode:"hwb",w:(1-n)*r,b:1-r};return t.h!==void 0&&(i.h=t.h),t.alpha!==void 0&&(i.alpha=t.alpha),i}function YS(e,t){if(!t||t[0]!=="hwb")return;let n={mode:"hwb"},[,r,i,o,s]=t;if(r.type!==j.None){if(r.type===j.Percentage)return;n.h=r.value}if(i.type!==j.None){if(i.type===j.Hue)return;n.w=i.value/100}if(o.type!==j.None){if(o.type===j.Hue)return;n.b=o.value/100}return s.type!==j.None&&(n.alpha=Math.min(1,Math.max(0,s.type===j.Number?s.value:s.value/100))),n}var Fp=YS;var qS={mode:"hwb",toMode:{rgb:Ul},fromMode:{rgb:zl},channels:["h","w","b","alpha"],ranges:{h:[0,360]},gamut:"rgb",parse:[Fp],serialize:e=>`hwb(${e.h!==void 0?e.h:"none"} ${e.w!==void 0?e.w*100+"%":"none"} ${e.b!==void 0?e.b*100+"%":"none"}${e.alpha<1?` / ${e.alpha}`:""})`,interpolate:{h:{use:K,fixup:je},w:K,b:K,alpha:{use:K,fixup:he}},difference:{h:wl},average:{h:$e}},Gp=qS;var vr=.1593017578125,Bp=78.84375,Ir=.8359375,Tr=18.8515625,Sr=18.6875;function jo(e){if(e<0)return 0;let t=Math.pow(e,1/Bp);return 1e4*Math.pow(Math.max(0,t-Ir)/(Tr-Sr*t),1/vr)}function $o(e){if(e<0)return 0;let t=Math.pow(e/1e4,vr);return Math.pow((Ir+Tr*t)/(1+Sr*t),Bp)}var Hl=e=>Math.max(e/203,0),ZS=({i:e,t,p:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=jo(e+.008609037037932761*t+.11102962500302593*n),o=jo(e-.00860903703793275*t-.11102962500302599*n),s=jo(e+.5600313357106791*t-.32062717498731885*n),a={mode:"xyz65",x:Hl(2.070152218389422*i-1.3263473389671556*o+.2066510476294051*s),y:Hl(.3647385209748074*i+.680566024947227*o-.0453045459220346*s),z:Hl(-.049747207535812*i-.0492609666966138*o+1.1880659249923042*s)};return r!==void 0&&(a.alpha=r),a},Wl=ZS;var jl=(e=0)=>Math.max(e*203,0),QS=({x:e,y:t,z:n,alpha:r})=>{let i=jl(e),o=jl(t),s=jl(n),a=$o(.3592832590121217*i+.6976051147779502*o-.0358915932320289*s),l=$o(-.1920808463704995*i+1.1004767970374323*o+.0753748658519118*s),u=$o(.0070797844607477*i+.0748396662186366*o+.8433265453898765*s),c=.5*a+.5*l,f=1.61376953125*a-3.323486328125*l+1.709716796875*u,m=4.378173828125*a-4.24560546875*l-.132568359375*u,I={mode:"itp",i:c,t:f,p:m};return r!==void 0&&(I.alpha=r),I},$l=QS;var eb={mode:"itp",channels:["i","t","p","alpha"],parse:["--ictcp"],serialize:"--ictcp",toMode:{xyz65:Wl,rgb:e=>at(Wl(e))},fromMode:{xyz65:$l,rgb:e=>$l(st(e))},ranges:{i:[0,.581],t:[-.369,.272],p:[-.164,.331]},interpolate:{i:K,t:K,p:K,alpha:{use:K,fixup:he}}},Up=eb;var tb=134.03437499999998,nb=16295499532821565e-27,Xl=e=>{if(e<0)return 0;let t=Math.pow(e/1e4,vr);return Math.pow((Ir+Tr*t)/(1+Sr*t),tb)},Kl=(e=0)=>Math.max(e*203,0),rb=({x:e,y:t,z:n,alpha:r})=>{e=Kl(e),t=Kl(t),n=Kl(n);let i=1.15*e-.15*n,o=.66*t+.34*e,s=Xl(.41478972*i+.579999*o+.014648*n),a=Xl(-.20151*i+1.120649*o+.0531008*n),l=Xl(-.0166008*i+.2648*o+.6684799*n),u=(s+a)/2,c={mode:"jab",j:.44*u/(1-.56*u)-nb,a:3.524*s-4.066708*a+.542708*l,b:.199076*s+1.096799*a-1.295875*l};return r!==void 0&&(c.alpha=r),c},Xo=rb;var ib=134.03437499999998,zp=16295499532821565e-27,Yl=e=>{if(e<0)return 0;let t=Math.pow(e,1/ib);return 1e4*Math.pow((Ir-t)/(Sr*t-Tr),1/vr)},ql=e=>e/203,ob=({j:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(e+zp)/(.44+.56*(e+zp)),o=Yl(i+.13860504*t+.058047316*n),s=Yl(i-.13860504*t-.058047316*n),a=Yl(i-.096019242*t-.8118919*n),l={mode:"xyz65",x:ql(1.661373024652174*o-.914523081304348*s+.23136208173913045*a),y:ql(-.3250758611844533*o+1.571847026732543*s-.21825383453227928*a),z:ql(-.090982811*o-.31272829*s+1.5227666*a)};return r!==void 0&&(l.alpha=r),l},Ko=ob;var sb=e=>{let t=Xo(st(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t},Yo=sb;var ab=e=>at(Ko(e)),qo=ab;var lb={mode:"jab",channels:["j","a","b","alpha"],parse:["--jzazbz"],serialize:"--jzazbz",fromMode:{rgb:Yo,xyz65:Xo},toMode:{rgb:qo,xyz65:Ko},ranges:{j:[0,.222],a:[-.109,.129],b:[-.185,.134]},interpolate:{j:K,a:K,b:K,alpha:{use:K,fixup:he}}},Hp=lb;var ub=({j:e,a:t,b:n,alpha:r})=>{t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.sqrt(t*t+n*n),o={mode:"jch",j:e,c:i};return i&&(o.h=xe(Math.atan2(n,t)*180/Math.PI)),r!==void 0&&(o.alpha=r),o},Jl=ub;var cb=({j:e,c:t,h:n,alpha:r})=>{n===void 0&&(n=0);let i={mode:"jab",j:e,a:t?t*Math.cos(n/180*Math.PI):0,b:t?t*Math.sin(n/180*Math.PI):0};return r!==void 0&&(i.alpha=r),i},Zl=cb;var fb={mode:"jch",parse:["--jzczhz"],serialize:"--jzczhz",toMode:{jab:Zl,rgb:e=>qo(Zl(e))},fromMode:{rgb:e=>Jl(Yo(e)),jab:Jl},channels:["j","c","h","alpha"],ranges:{j:[0,.221],c:[0,.19],h:[0,360]},interpolate:{h:{use:K,fixup:je},c:K,j:K,alpha:{use:K,fixup:he}},difference:{h:nn},average:{h:$e}},Wp=fb;var bn=Math.pow(29,3)/Math.pow(3,3),br=Math.pow(6,3)/Math.pow(29,3);var Ql=e=>Math.pow(e,3)>br?Math.pow(e,3):(116*e-16)/bn,db=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=(e+16)/116,o=t/500+i,s=i-n/200,a={mode:"xyz50",x:Ql(o)*Me.X,y:Ql(i)*Me.Y,z:Ql(s)*Me.Z};return r!==void 0&&(a.alpha=r),a},Er=db;var pb=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Tt({r:e*3.1341359569958707-t*1.6173863321612538-.4906619460083532*n,g:e*-.978795502912089+t*1.916254567259524+.03344273116131949*n,b:e*.07195537988411677-t*.2289768264158322+1.405386058324125*n});return r!==void 0&&(i.alpha=r),i},Ut=pb;var mb=e=>Ut(Er(e)),Jo=mb;var hb=e=>{let{r:t,g:n,b:r,alpha:i}=It(e),o={mode:"xyz50",x:.436065742824811*t+.3851514688337912*n+.14307845442264197*r,y:.22249319175623702*t+.7168870538238823*n+.06061979053616537*r,z:.013923904500943465*t+.09708128566574634*n+.7140993584005155*r};return i!==void 0&&(o.alpha=i),o},zt=hb;var eu=e=>e>br?Math.cbrt(e):(bn*e+16)/116,gb=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=eu(e/Me.X),o=eu(t/Me.Y),s=eu(n/Me.Z),a={mode:"lab",l:116*o-16,a:500*(i-o),b:200*(o-s)};return r!==void 0&&(a.alpha=r),a},xr=gb;var yb=e=>{let t=xr(zt(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t},Zo=yb;function vb(e,t){if(!t||t[0]!=="lab")return;let n={mode:"lab"},[,r,i,o,s]=t;if(!(r.type===j.Hue||i.type===j.Hue||o.type===j.Hue))return r.type!==j.None&&(n.l=Math.min(Math.max(0,r.value),100)),i.type!==j.None&&(n.a=i.type===j.Number?i.value:i.value*125/100),o.type!==j.None&&(n.b=o.type===j.Number?o.value:o.value*125/100),s.type!==j.None&&(n.alpha=Math.min(1,Math.max(0,s.type===j.Number?s.value:s.value/100))),n}var jp=vb;var Ib={mode:"lab",toMode:{xyz50:Er,rgb:Jo},fromMode:{xyz50:xr,rgb:Zo},channels:["l","a","b","alpha"],ranges:{l:[0,100],a:[-125,125],b:[-125,125]},parse:[jp],serialize:e=>`lab(${e.l!==void 0?e.l:"none"} ${e.a!==void 0?e.a:"none"} ${e.b!==void 0?e.b:"none"}${e.alpha<1?` / ${e.alpha}`:""})`,interpolate:{l:K,a:K,b:K,alpha:{use:K,fixup:he}}},Ar=Ib;var Tb={...Ar,mode:"lab65",parse:["--lab-d65"],serialize:"--lab-d65",toMode:{xyz65:Bo,rgb:Tn},fromMode:{xyz65:Uo,rgb:Sn},ranges:{l:[0,100],a:[-125,125],b:[-125,125]}},$p=Tb;function Sb(e,t){if(!t||t[0]!=="lch")return;let n={mode:"lch"},[,r,i,o,s]=t;if(r.type!==j.None){if(r.type===j.Hue)return;n.l=Math.min(Math.max(0,r.value),100)}if(i.type!==j.None&&(n.c=Math.max(0,i.type===j.Number?i.value:i.value*150/100)),o.type!==j.None){if(o.type===j.Percentage)return;n.h=o.value}return s.type!==j.None&&(n.alpha=Math.min(1,Math.max(0,s.type===j.Number?s.value:s.value/100))),n}var Xp=Sb;var bb={mode:"lch",toMode:{lab:dt,rgb:e=>Jo(dt(e))},fromMode:{rgb:e=>ft(Zo(e)),lab:ft},channels:["l","c","h","alpha"],ranges:{l:[0,100],c:[0,150],h:[0,360]},parse:[Xp],serialize:e=>`lch(${e.l!==void 0?e.l:"none"} ${e.c!==void 0?e.c:"none"} ${e.h!==void 0?e.h:"none"}${e.alpha<1?` / ${e.alpha}`:""})`,interpolate:{h:{use:K,fixup:je},c:K,l:K,alpha:{use:K,fixup:he}},difference:{h:nn},average:{h:$e}},Nr=bb;var Eb={...Nr,mode:"lch65",parse:["--lch-d65"],serialize:"--lch-d65",toMode:{lab65:e=>dt(e,"lab65"),rgb:e=>Tn(dt(e,"lab65"))},fromMode:{rgb:e=>ft(Sn(e),"lch65"),lab65:e=>ft(e,"lch65")},ranges:{l:[0,100],c:[0,150],h:[0,360]}},Kp=Eb;var xb=({l:e,u:t,v:n,alpha:r})=>{t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.sqrt(t*t+n*n),o={mode:"lchuv",l:e,c:i};return i&&(o.h=xe(Math.atan2(n,t)*180/Math.PI)),r!==void 0&&(o.alpha=r),o},tu=xb;var Ab=({l:e,c:t,h:n,alpha:r})=>{n===void 0&&(n=0);let i={mode:"luv",l:e,u:t?t*Math.cos(n/180*Math.PI):0,v:t?t*Math.sin(n/180*Math.PI):0};return r!==void 0&&(i.alpha=r),i},nu=Ab;var Yp=(e,t,n)=>4*e/(e+15*t+3*n),qp=(e,t,n)=>9*t/(e+15*t+3*n),Nb=Yp(Me.X,Me.Y,Me.Z),Cb=qp(Me.X,Me.Y,Me.Z),Ob=e=>e<=br?bn*e:116*Math.cbrt(e)-16,Rb=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Ob(t/Me.Y),o=Yp(e,t,n),s=qp(e,t,n);!isFinite(o)||!isFinite(s)?i=o=s=0:(o=13*i*(o-Nb),s=13*i*(s-Cb));let a={mode:"luv",l:i,u:o,v:s};return r!==void 0&&(a.alpha=r),a},Ti=Rb;var Db=(e,t,n)=>4*e/(e+15*t+3*n),Mb=(e,t,n)=>9*t/(e+15*t+3*n),Pb=Db(Me.X,Me.Y,Me.Z),wb=Mb(Me.X,Me.Y,Me.Z),kb=({l:e,u:t,v:n,alpha:r})=>{if(e===void 0&&(e=0),e===0)return{mode:"xyz50",x:0,y:0,z:0};t===void 0&&(t=0),n===void 0&&(n=0);let i=t/(13*e)+Pb,o=n/(13*e)+wb,s=Me.Y*(e<=8?e/bn:Math.pow((e+16)/116,3)),a=s*(9*i)/(4*o),l=s*(12-3*i-20*o)/(4*o),u={mode:"xyz50",x:a,y:s,z:l};return r!==void 0&&(u.alpha=r),u},Si=kb;var Lb=e=>tu(Ti(zt(e))),_b=e=>Ut(Si(nu(e))),Vb={mode:"lchuv",toMode:{luv:nu,rgb:_b},fromMode:{rgb:Lb,luv:tu},channels:["l","c","h","alpha"],parse:["--lchuv"],serialize:"--lchuv",ranges:{l:[0,100],c:[0,176.956],h:[0,360]},interpolate:{h:{use:K,fixup:je},c:K,l:K,alpha:{use:K,fixup:he}},difference:{h:nn},average:{h:$e}},Jp=Vb;var Fb={...vt,mode:"lrgb",toMode:{rgb:Tt},fromMode:{rgb:It},parse:["srgb-linear"],serialize:"srgb-linear"},Zp=Fb;var Gb={mode:"luv",toMode:{xyz50:Si,rgb:e=>Ut(Si(e))},fromMode:{xyz50:Ti,rgb:e=>Ti(zt(e))},channels:["l","u","v","alpha"],parse:["--luv"],serialize:"--luv",ranges:{l:[0,100],u:[-84.936,175.042],v:[-125.882,87.243]},interpolate:{l:K,u:K,v:K,alpha:{use:K,fixup:he}}},Qp=Gb;var Bb=({r:e,g:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.cbrt(.412221469470763*e+.5363325372617348*t+.0514459932675022*n),o=Math.cbrt(.2119034958178252*e+.6806995506452344*t+.1073969535369406*n),s=Math.cbrt(.0883024591900564*e+.2817188391361215*t+.6299787016738222*n),a={mode:"oklab",l:.210454268309314*i+.7936177747023054*o-.0040720430116193*s,a:1.9779985324311684*i-2.42859224204858*o+.450593709617411*s,b:.0259040424655478*i+.7827717124575296*o-.8086757549230774*s};return r!==void 0&&(a.alpha=r),a},Qo=Bb;var Ub=e=>{let t=Qo(It(e));return e.r===e.b&&e.b===e.g&&(t.a=t.b=0),t},En=Ub;var zb=({l:e,a:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Math.pow(e+.3963377773761749*t+.2158037573099136*n,3),o=Math.pow(e-.1055613458156586*t-.0638541728258133*n,3),s=Math.pow(e-.0894841775298119*t-1.2914855480194092*n,3),a={mode:"lrgb",r:4.076741636075957*i-3.3077115392580616*o+.2309699031821044*s,g:-1.2684379732850317*i+2.6097573492876887*o-.3413193760026573*s,b:-.0041960761386756*i-.7034186179359362*o+1.7076146940746117*s};return r!==void 0&&(a.alpha=r),a},Ht=zb;var Hb=e=>Tt(Ht(e)),xn=Hb;function bi(e){let r=1.170873786407767;return .5*(r*e-.206+Math.sqrt((r*e-.206)*(r*e-.206)+4*.03*r*e))}function Fn(e){return(e*e+.206*e)/(1.170873786407767*(e+.03))}function Wb(e,t){let n,r,i,o,s,a,l,u;-1.88170328*e-.80936493*t>1?(n=1.19086277,r=1.76576728,i=.59662641,o=.75515197,s=.56771245,a=4.0767416621,l=-3.3077115913,u=.2309699292):1.81444104*e-1.19445276*t>1?(n=.73956515,r=-.45954404,i=.08285427,o=.1254107,s=.14503204,a=-1.2684380046,l=2.6097574011,u=-.3413193965):(n=1.35733652,r=-.00915799,i=-1.1513021,o=-.50559606,s=.00692167,a=-.0041960863,l=-.7034186147,u=1.707614701);let c=n+r*e+i*t+o*e*e+s*e*t,f=.3963377774*e+.2158037573*t,m=-.1055613458*e-.0638541728*t,I=-.0894841775*e-1.291485548*t;{let y=1+c*f,g=1+c*m,S=1+c*I,A=y*y*y,h=g*g*g,x=S*S*S,N=3*f*y*y,O=3*m*g*g,E=3*I*S*S,R=6*f*f*y,_=6*m*m*g,G=6*I*I*S,H=a*A+l*h+u*x,te=a*N+l*O+u*E,se=a*R+l*_+u*G;c=c-H*te/(te*te-.5*H*se)}return c}function ru(e,t){let n=Wb(e,t),r=Ht({l:1,a:n*e,b:n*t}),i=Math.cbrt(1/Math.max(r.r,r.g,r.b)),o=i*n;return[i,o]}function jb(e,t,n,r,i,o=null){o||(o=ru(e,t));let s;if((n-i)*o[1]-(o[0]-i)*r<=0)s=o[1]*i/(r*o[0]+o[1]*(i-n));else{s=o[1]*(i-1)/(r*(o[0]-1)+o[1]*(i-n));{let a=n-i,l=r,u=.3963377774*e+.2158037573*t,c=-.1055613458*e-.0638541728*t,f=-.0894841775*e-1.291485548*t,m=a+l*u,I=a+l*c,y=a+l*f;{let g=i*(1-s)+s*n,S=s*r,A=g+S*u,h=g+S*c,x=g+S*f,N=A*A*A,O=h*h*h,E=x*x*x,R=3*m*A*A,_=3*I*h*h,G=3*y*x*x,H=6*m*m*A,te=6*I*I*h,se=6*y*y*x,w=4.0767416621*N-3.3077115913*O+.2309699292*E-1,D=4.0767416621*R-3.3077115913*_+.2309699292*G,v=4.0767416621*H-3.3077115913*te+.2309699292*se,M=D/(D*D-.5*w*v),L=-w*M,k=-1.2684380046*N+2.6097574011*O-.3413193965*E-1,B=-1.2684380046*R+2.6097574011*_-.3413193965*G,F=-1.2684380046*H+2.6097574011*te-.3413193965*se,U=B/(B*B-.5*k*F),Y=-k*U,W=-.0041960863*N-.7034186147*O+1.707614701*E-1,Z=-.0041960863*R-.7034186147*_+1.707614701*G,V=-.0041960863*H-.7034186147*te+1.707614701*se,ee=Z/(Z*Z-.5*W*V),ae=-W*ee;L=M>=0?L:1e6,Y=U>=0?Y:1e6,ae=ee>=0?ae:1e6,s+=Math.min(L,Math.min(Y,ae))}}}return s}function Ei(e,t,n=null){n||(n=ru(e,t));let r=n[0],i=n[1];return[i/r,i/(1-r)]}function es(e,t,n){let r=ru(t,n),i=jb(t,n,e,1,e,r),o=Ei(t,n,r),s=.11516993+1/(7.4477897+4.1590124*n+t*(-2.19557347+1.75198401*n+t*(-2.13704948-10.02301043*n+t*(-4.24894561+5.38770819*n+4.69891013*t)))),a=.11239642+1/(1.6132032-.68124379*n+t*(.40370612+.90148123*n+t*(-.27087943+.6122399*n+t*(.00299215-.45399568*n-.14661872*t)))),l=i/Math.min(e*o[0],(1-e)*o[1]),u=e*s,c=(1-e)*a,f=.9*l*Math.sqrt(Math.sqrt(1/(1/(u*u*u*u)+1/(c*c*c*c))));return u=e*.4,c=(1-e)*.8,[Math.sqrt(1/(1/(u*u)+1/(c*c))),f,i]}function ts(e){let t=e.l!==void 0?e.l:0,n=e.a!==void 0?e.a:0,r=e.b!==void 0?e.b:0,i={mode:"okhsl",l:bi(t)};e.alpha!==void 0&&(i.alpha=e.alpha);let o=Math.sqrt(n*n+r*r);if(!o)return i.s=0,i;let[s,a,l]=es(t,n/o,r/o),u;if(o<a){let c=0,f=.8*s,m=1-f/a;u=(o-c)/(f+m*(o-c))*.8}else{let c=a,f=.2*a*a*1.25*1.25/s,m=1-f/(l-a);u=.8+.2*((o-c)/(f+m*(o-c)))}return u&&(i.s=u,i.h=xe(Math.atan2(r,n)*180/Math.PI)),i}function ns(e){let t=e.h!==void 0?e.h:0,n=e.s!==void 0?e.s:0,r=e.l!==void 0?e.l:0,i={mode:"oklab",l:Fn(r)};if(e.alpha!==void 0&&(i.alpha=e.alpha),!n||r===1)return i.a=i.b=0,i;let o=Math.cos(t/180*Math.PI),s=Math.sin(t/180*Math.PI),[a,l,u]=es(i.l,o,s),c,f,m,I;n<.8?(c=1.25*n,f=0,m=.8*a,I=1-m/l):(c=5*(n-.8),f=l,m=.2*l*l*1.25*1.25/a,I=1-m/(u-l));let y=f+c*m/(1-I*c);return i.a=y*o,i.b=y*s,i}var $b={...Ho,mode:"okhsl",channels:["h","s","l","alpha"],parse:["--okhsl"],serialize:"--okhsl",fromMode:{oklab:ts,rgb:e=>ts(En(e))},toMode:{oklab:ns,rgb:e=>xn(ns(e))}},em=$b;function rs(e){let t=e.l!==void 0?e.l:0,n=e.a!==void 0?e.a:0,r=e.b!==void 0?e.b:0,i=Math.sqrt(n*n+r*r),o=i?n/i:1,s=i?r/i:1,[a,l]=Ei(o,s),u=.5,c=1-u/a,f=l/(i+t*l),m=f*t,I=f*i,y=Fn(m),g=I*y/m,S=Ht({l:y,a:o*g,b:s*g}),A=Math.cbrt(1/Math.max(S.r,S.g,S.b,0));t=t/A,i=i/A*bi(t)/t,t=bi(t);let h={mode:"okhsv",s:i?(u+l)*I/(l*u+l*c*I):0,v:t?t/m:0};return h.s&&(h.h=xe(Math.atan2(r,n)*180/Math.PI)),e.alpha!==void 0&&(h.alpha=e.alpha),h}function is(e){let t={mode:"oklab"};e.alpha!==void 0&&(t.alpha=e.alpha);let n=e.h!==void 0?e.h:0,r=e.s!==void 0?e.s:0,i=e.v!==void 0?e.v:0,o=Math.cos(n/180*Math.PI),s=Math.sin(n/180*Math.PI),[a,l]=Ei(o,s),u=.5,c=1-u/a,f=1-r*u/(u+l-l*c*r),m=r*l*u/(u+l-l*c*r),I=Fn(f),y=m*I/f,g=Ht({l:I,a:o*y,b:s*y}),S=Math.cbrt(1/Math.max(g.r,g.g,g.b,0)),A=Fn(i*f),h=m*A/f;return t.l=A*S,t.a=h*o*S,t.b=h*s*S,t}var Xb={...Wo,mode:"okhsv",channels:["h","s","v","alpha"],parse:["--okhsv"],serialize:"--okhsv",fromMode:{oklab:rs,rgb:e=>rs(En(e))},toMode:{oklab:is,rgb:e=>xn(is(e))}},tm=Xb;function Kb(e,t){if(!t||t[0]!=="oklab")return;let n={mode:"oklab"},[,r,i,o,s]=t;if(!(r.type===j.Hue||i.type===j.Hue||o.type===j.Hue))return r.type!==j.None&&(n.l=Math.min(Math.max(0,r.type===j.Number?r.value:r.value/100),1)),i.type!==j.None&&(n.a=i.type===j.Number?i.value:i.value*.4/100),o.type!==j.None&&(n.b=o.type===j.Number?o.value:o.value*.4/100),s.type!==j.None&&(n.alpha=Math.min(1,Math.max(0,s.type===j.Number?s.value:s.value/100))),n}var nm=Kb;var Yb={...Ar,mode:"oklab",toMode:{lrgb:Ht,rgb:xn},fromMode:{lrgb:Qo,rgb:En},ranges:{l:[0,1],a:[-.4,.4],b:[-.4,.4]},parse:[nm],serialize:e=>`oklab(${e.l!==void 0?e.l:"none"} ${e.a!==void 0?e.a:"none"} ${e.b!==void 0?e.b:"none"}${e.alpha<1?` / ${e.alpha}`:""})`},rm=Yb;function qb(e,t){if(!t||t[0]!=="oklch")return;let n={mode:"oklch"},[,r,i,o,s]=t;if(r.type!==j.None){if(r.type===j.Hue)return;n.l=Math.min(Math.max(0,r.type===j.Number?r.value:r.value/100),1)}if(i.type!==j.None&&(n.c=Math.max(0,i.type===j.Number?i.value:i.value*.4/100)),o.type!==j.None){if(o.type===j.Percentage)return;n.h=o.value}return s.type!==j.None&&(n.alpha=Math.min(1,Math.max(0,s.type===j.Number?s.value:s.value/100))),n}var im=qb;var Jb={...Nr,mode:"oklch",toMode:{oklab:e=>dt(e,"oklab"),rgb:e=>xn(dt(e,"oklab"))},fromMode:{rgb:e=>ft(En(e),"oklch"),oklab:e=>ft(e,"oklch")},parse:[im],serialize:e=>`oklch(${e.l!==void 0?e.l:"none"} ${e.c!==void 0?e.c:"none"} ${e.h!==void 0?e.h:"none"}${e.alpha<1?` / ${e.alpha}`:""})`,ranges:{l:[0,1],c:[0,.4],h:[0,360]}},om=Jb;var Zb=e=>{let{r:t,g:n,b:r,alpha:i}=It(e),o={mode:"xyz65",x:.486570948648216*t+.265667693169093*n+.1982172852343625*r,y:.2289745640697487*t+.6917385218365062*n+.079286914093745*r,z:0*t+.0451133818589026*n+1.043944368900976*r};return i!==void 0&&(o.alpha=i),o},iu=Zb;var Qb=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=Tt({r:e*2.4934969119414263-t*.9313836179191242-.402710784450717*n,g:e*-.8294889695615749+t*1.7626640603183465+.0236246858419436*n,b:e*.0358458302437845-t*.0761723892680418+.9568845240076871*n},"p3");return r!==void 0&&(i.alpha=r),i},ou=Qb;var e1={...vt,mode:"p3",parse:["display-p3"],serialize:"display-p3",fromMode:{rgb:e=>ou(st(e)),xyz65:ou},toMode:{rgb:e=>at(iu(e)),xyz65:iu}},sm=e1;var su=e=>{let t=Math.abs(e);return t>=.001953125?Math.sign(e)*Math.pow(t,.5555555555555556):16*e},t1=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:"prophoto",r:su(e*1.3457868816471585-t*.2555720873797946-.0511018649755453*n),g:su(e*-.5446307051249019+t*1.5082477428451466+.0205274474364214*n),b:su(e*0+t*0+1.2119675456389452*n)};return r!==void 0&&(i.alpha=r),i},au=t1;var lu=(e=0)=>{let t=Math.abs(e);return t>=.03125?Math.sign(e)*Math.pow(t,1.8):e/16},n1=e=>{let t=lu(e.r),n=lu(e.g),r=lu(e.b),i={mode:"xyz50",x:.7977666449006423*t+.1351812974005331*n+.0313477341283922*r,y:.2880748288194013*t+.7118352342418731*n+899369387256e-16*r,z:0*t+0*n+.8251046025104602*r};return e.alpha!==void 0&&(i.alpha=e.alpha),i},uu=n1;var r1={...vt,mode:"prophoto",parse:["prophoto-rgb"],serialize:"prophoto-rgb",fromMode:{xyz50:au,rgb:e=>au(zt(e))},toMode:{xyz50:uu,rgb:e=>Ut(uu(e))}},am=r1;var lm=1.09929682680944,i1=.018053968510807,cu=e=>{let t=Math.abs(e);return t>i1?(Math.sign(e)||1)*(lm*Math.pow(t,.45)-(lm-1)):4.5*e},o1=({x:e,y:t,z:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:"rec2020",r:cu(e*1.7166511879712683-t*.3556707837763925-.2533662813736599*n),g:cu(e*-.6666843518324893+t*1.6164812366349395+.0157685458139111*n),b:cu(e*.0176398574453108-t*.0427706132578085+.9421031212354739*n)};return r!==void 0&&(i.alpha=r),i},fu=o1;var um=1.09929682680944,s1=.018053968510807,du=(e=0)=>{let t=Math.abs(e);return t<s1*4.5?e/4.5:(Math.sign(e)||1)*Math.pow((t+um-1)/um,1/.45)},a1=e=>{let t=du(e.r),n=du(e.g),r=du(e.b),i={mode:"xyz65",x:.6369580483012911*t+.1446169035862083*n+.1688809751641721*r,y:.262700212011267*t+.6779980715188708*n+.059301716469862*r,z:0*t+.0280726930490874*n+1.0609850577107909*r};return e.alpha!==void 0&&(i.alpha=e.alpha),i},pu=a1;var l1={...vt,mode:"rec2020",fromMode:{xyz65:fu,rgb:e=>fu(st(e))},toMode:{xyz65:pu,rgb:e=>at(pu(e))},parse:["rec2020"],serialize:"rec2020"},cm=l1;var rn=.0037930732552754493,os=Math.cbrt(rn);var mu=e=>Math.cbrt(e)-os,u1=e=>{let{r:t,g:n,b:r,alpha:i}=It(e),o=mu(.3*t+.622*n+.078*r+rn),s=mu(.23*t+.692*n+.078*r+rn),a=mu(.2434226892454782*t+.2047674442449682*n+.5518098665095535*r+rn),l={mode:"xyb",x:(o-s)/2,y:(o+s)/2,b:a-(o+s)/2};return i!==void 0&&(l.alpha=i),l},fm=u1;var hu=e=>Math.pow(e+os,3),c1=({x:e,y:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i=hu(e+t)-rn,o=hu(t-e)-rn,s=hu(n+t)-rn,a=Tt({r:11.031566904639861*i-9.866943908131562*o-.16462299650829934*s,g:-3.2541473810744237*i+4.418770377582723*o-.16462299650829934*s,b:-3.6588512867136815*i+2.7129230459360922*o+1.9459282407775895*s});return r!==void 0&&(a.alpha=r),a},dm=c1;var f1={mode:"xyb",channels:["x","y","b","alpha"],parse:["--xyb"],serialize:"--xyb",toMode:{rgb:dm},fromMode:{rgb:fm},ranges:{x:[-.0154,.0281],y:[0,.8453],b:[-.2778,.388]},interpolate:{x:K,y:K,b:K,alpha:{use:K,fixup:he}}},pm=f1;var d1={mode:"xyz50",parse:["xyz-d50"],serialize:"xyz-d50",toMode:{rgb:Ut,lab:xr},fromMode:{rgb:zt,lab:Er},channels:["x","y","z","alpha"],ranges:{x:[0,.964],y:[0,.999],z:[0,.825]},interpolate:{x:K,y:K,z:K,alpha:{use:K,fixup:he}}},mm=d1;var p1=e=>{let{x:t,y:n,z:r,alpha:i}=e;t===void 0&&(t=0),n===void 0&&(n=0),r===void 0&&(r=0);let o={mode:"xyz50",x:1.0479298208405488*t+.0229467933410191*n-.0501922295431356*r,y:.0296278156881593*t+.990434484573249*n-.0170738250293851*r,z:-.0092430581525912*t+.0150551448965779*n+.7518742899580008*r};return i!==void 0&&(o.alpha=i),o},hm=p1;var m1=e=>{let{x:t,y:n,z:r,alpha:i}=e;t===void 0&&(t=0),n===void 0&&(n=0),r===void 0&&(r=0);let o={mode:"xyz65",x:.9554734527042182*t-.0230985368742614*n+.0632593086610217*r,y:-.0283697069632081*t+1.0099954580058226*n+.021041398966943*r,z:.0123140016883199*t-.0205076964334779*n+1.3303659366080753*r};return i!==void 0&&(o.alpha=i),o},gm=m1;var h1={mode:"xyz65",toMode:{rgb:at,xyz50:hm},fromMode:{rgb:st,xyz50:gm},ranges:{x:[0,.95],y:[0,1],z:[0,1.088]},channels:["x","y","z","alpha"],parse:["xyz","xyz-d65"],serialize:"xyz-d65",interpolate:{x:K,y:K,z:K,alpha:{use:K,fixup:he}}},ym=h1;var g1=({r:e,g:t,b:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:"yiq",y:.29889531*e+.58662247*t+.11448223*n,i:.59597799*e-.2741761*t-.32180189*n,q:.21147017*e-.52261711*t+.31114694*n};return r!==void 0&&(i.alpha=r),i},vm=g1;var y1=({y:e,i:t,q:n,alpha:r})=>{e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0);let i={mode:"rgb",r:e+.95608445*t+.6208885*n,g:e-.27137664*t-.6486059*n,b:e-1.10561724*t+1.70250126*n};return r!==void 0&&(i.alpha=r),i},Im=y1;var v1={mode:"yiq",toMode:{rgb:Im},fromMode:{rgb:vm},channels:["y","i","q","alpha"],parse:["--yiq"],serialize:"--yiq",ranges:{i:[-.595,.595],q:[-.522,.522]},interpolate:{y:K,i:K,q:K,alpha:{use:K,fixup:he}}},Tm=v1;var r5=He("rgb"),I1=e=>{let t={mode:e.mode,r:Math.max(0,Math.min(e.r!==void 0?e.r:0,1)),g:Math.max(0,Math.min(e.g!==void 0?e.g:0,1)),b:Math.max(0,Math.min(e.b!==void 0?e.b:0,1))};return e.alpha!==void 0&&(t.alpha=e.alpha),t};var T1=e=>e!==void 0&&(e.r===void 0||e.r>=0&&e.r<=1)&&(e.g===void 0||e.g>=0&&e.g<=1)&&(e.b===void 0||e.b>=0&&e.b<=1);function Cr(e="rgb"){let{gamut:t}=en(e);if(!t)return r=>!0;let n=He(typeof t=="string"?t:e);return r=>T1(n(r))}function Sm(e="rgb"){let{gamut:t}=en(e);if(!t)return o=>hr(o);let n=typeof t=="string"?t:e,r=He(n),i=Cr(n);return o=>{let s=hr(o);if(!s)return;let a=r(s);if(i(a))return s;let l=I1(a);return s.mode===l.mode?l:He(s.mode)(l)}}function Or(e="rgb",t="oklch",n=mi("oklch"),r=.02){let i=He(e),o=en(e);if(!o.gamut)return c=>i(c);let s=Cr(e),a=Sm(e),l=He(t),{ranges:u}=en(t);if(!u.l||!u.c)throw new Error("LCH-like space expected");return c=>{if(c=hr(c),c===void 0)return;let f={...l(c)};if(f.l===void 0&&(f.l=0),f.c===void 0&&(f.c=0),f.l>=u.l[1]){let S={...o.white,mode:e};return c.alpha!==void 0&&(S.alpha=c.alpha),S}if(f.l<=u.l[0]){let S={...o.black,mode:e};return c.alpha!==void 0&&(S.alpha=c.alpha),S}if(s(f))return i(f);let m=0,I=f.c,y=(u.c[1]-u.c[0])/4e3,g=a(f);for(;I-m>y;)f.c=(m+I)*.5,g=a(f),s(f)||n&&r>0&&n(f,g)<=r?m=f.c:I=f.c;return i(s(f)?f:g)}}var $5=be(Sp),X5=be(Rp),K5=be(Pp),Y5=be(wp),q5=be(kp),J5=be(Ho),Z5=be(Wo),Q5=be(Gp),e4=be(Up),t4=be(Hp),n4=be(Wp),r4=be(Ar),i4=be($p),o4=be(Nr),s4=be(Kp),a4=be(Jp),l4=be(Zp),u4=be(Qp),c4=be(em),f4=be(tm),d4=be(rm),p4=be(om),m4=be(sm),h4=be(am),g4=be(cm),y4=be(vt),v4=be(pm),I4=be(mm),T4=be(ym),S4=be(Tm);var An={r:0,g:0,b:0,a:1};var Rr="Inter",xi=4,Gn=1;var bm=["button","textField","textarea","numberField","toggle","switch","checkbox","radio","radioGroup","toggleGroup","slider","progress","tabs","collapsible","accordion"];var ss,S1={lang:void 0,message:void 0,abortEarly:void 0,abortPipeEarly:void 0};function Em(e){return!e&&!ss?S1:{lang:e?.lang??ss?.lang,message:e?.message,abortEarly:e?.abortEarly??ss?.abortEarly,abortPipeEarly:e?.abortPipeEarly??ss?.abortPipeEarly}}var b1;function E1(e){return b1?.get(e)}var x1;function A1(e){return x1?.get(e)}var N1;function C1(e,t){return N1?.get(e)?.get(t)}function Ai(e){let t=typeof e;return t==="string"?`"${e}"`:t==="number"||t==="bigint"||t==="boolean"?`${e}`:t==="object"||t==="function"?(e&&Object.getPrototypeOf(e)?.constructor?.name)??"null":t}function Xe(e,t,n,r,i){let o=i&&"input"in i?i.input:n.value,s=i?.expected??e.expects??null,a=i?.received??Ai(o),l={kind:e.kind,type:e.type,input:o,expected:s,received:a,message:`Invalid ${t}: ${s?`Expected ${s} but r`:"R"}eceived ${a}`,requirement:e.requirement,path:i?.path,issues:i?.issues,lang:r.lang,abortEarly:r.abortEarly,abortPipeEarly:r.abortPipeEarly},u=e.kind==="schema",c=i?.message??e.message??C1(e.reference,l.lang)??(u?A1(l.lang):null)??r.message??E1(l.lang);c!==void 0&&(l.message=typeof c=="function"?c(l):c),u&&(n.typed=!1),n.issues?n.issues.push(l):n.issues=[l]}function O1(e,t){return e===t||Number.isNaN(e)&&Number.isNaN(t)}function R1(e,t){return Object.prototype.hasOwnProperty.call(e,t)&&t!=="__proto__"&&t!=="prototype"&&t!=="constructor"}function D1(e,t){let n=[...new Set(e)];return n.length>1?`(${n.join(` ${t} `)})`:n[0]??"never"}function rt(e){return e["~standard"]={version:1,vendor:"valibot",validate:t=>e["~run"]({value:t},Em())},e}function as(e,t){return{kind:"validation",type:"check",reference:as,async:!1,expects:null,requirement:e,message:t,"~run"(n,r){return n.typed&&!this.requirement(n.value)&&Xe(this,"input",n,r),n}}}function Wt(e){return{kind:"validation",type:"finite",reference:Wt,async:!1,expects:null,requirement:Number.isFinite,message:e,"~run"(t,n){return t.typed&&!this.requirement(t.value)&&Xe(this,"finite",t,n),t}}}function Ni(e,t){return{kind:"validation",type:"max_length",reference:Ni,async:!1,expects:`<=${e}`,requirement:e,message:t,"~run"(n,r){return n.typed&&n.value.length>this.requirement&&Xe(this,"length",n,r,{received:`${n.value.length}`}),n}}}function ls(e,t){return{kind:"validation",type:"min_length",reference:ls,async:!1,expects:`>=${e}`,requirement:e,message:t,"~run"(n,r){return n.typed&&n.value.length<this.requirement&&Xe(this,"length",n,r,{received:`${n.value.length}`}),n}}}function us(e,t){return{kind:"validation",type:"min_value",reference:us,async:!1,expects:`>=${e instanceof Date?e.toJSON():Ai(e)}`,requirement:e,message:t,"~run"(n,r){return n.typed&&!(n.value>=this.requirement)&&Xe(this,"value",n,r,{received:n.value instanceof Date?n.value.toJSON():Ai(n.value)}),n}}}function Dr(e){return{kind:"validation",type:"non_empty",reference:Dr,async:!1,expects:"!0",message:e,"~run"(t,n){return t.typed&&t.value.length===0&&Xe(this,"length",t,n,{received:"0"}),t}}}function gu(e,t){return{kind:"transformation",type:"parse_json",reference:gu,config:e,message:t,async:!1,"~run"(n,r){try{n.value=JSON.parse(n.value,this.config?.reviver)}catch(i){if(i instanceof Error)Xe(this,"JSON",n,r,{received:`"${i.message}"`}),n.typed=!1;else throw i}return n}}}function cs(e,t){return{kind:"validation",type:"regex",reference:cs,async:!1,expects:`${e}`,requirement:e,message:t,"~run"(n,r){return n.typed&&!this.requirement.test(n.value)&&Xe(this,"format",n,r),n}}}function Bn(e){return{kind:"transformation",type:"transform",reference:Bn,async:!1,operation:e,"~run"(t){return t.value=this.operation(t.value),t}}}function fs(){return{kind:"transformation",type:"trim",reference:fs,async:!1,"~run"(e){return e.value=e.value.trim(),e}}}function xm(e,t,n){return typeof e.fallback=="function"?e.fallback(t,n):e.fallback}function Mt(e,t){return rt({...e,fallback:t,"~run"(n,r){let i=e["~run"](n,r);return i.issues?{typed:!0,value:xm(this,i,r)}:i}})}function yu(e,t,n){return typeof e.default=="function"?e.default(t,n):e.default}function on(e,t){return rt({kind:"schema",type:"array",reference:on,expects:"Array",async:!1,item:e,message:t,"~run"(n,r){let i=n.value;if(Array.isArray(i)){n.typed=!0,n.value=[];for(let o=0;o<i.length;o++){let s=i[o],a=this.item["~run"]({value:s},r);if(a.issues){let l={type:"array",origin:"value",input:i,key:o,value:s};for(let u of a.issues)u.path?u.path.unshift(l):u.path=[l],n.issues?.push(u);if(n.issues||(n.issues=a.issues),r.abortEarly){n.typed=!1;break}}a.typed||(n.typed=!1),n.value.push(a.value)}}else Xe(this,"type",n,r);return n}})}function ds(e){return rt({kind:"schema",type:"boolean",reference:ds,expects:"boolean",async:!1,message:e,"~run"(t,n){return typeof t.value=="boolean"?t.typed=!0:Xe(this,"type",t,n),t}})}function ps(e,t){return rt({kind:"schema",type:"custom",reference:ps,expects:"unknown",async:!1,check:e,message:t,"~run"(n,r){return this.check(n.value)?n.typed=!0:Xe(this,"type",n,r),n}})}function vu(e){return rt({kind:"schema",type:"lazy",reference:vu,expects:"unknown",async:!1,getter:e,"~run"(t,n){return this.getter(t.value)["~run"](t,n)}})}function Iu(e,t){return rt({kind:"schema",type:"literal",reference:Iu,expects:Ai(e),async:!1,literal:e,message:t,"~run"(n,r){return O1(n.value,this.literal)?n.typed=!0:Xe(this,"type",n,r),n}})}function Ci(e,t){return rt({kind:"schema",type:"nullable",reference:Ci,expects:`(${e.expects} | null)`,async:!1,wrapped:e,default:t,"~run"(n,r){return n.value===null&&(this.default!==void 0&&(n.value=yu(this,n,r)),n.value===null)?(n.typed=!0,n):this.wrapped["~run"](n,r)}})}function Ae(e){return rt({kind:"schema",type:"number",reference:Ae,expects:"number",async:!1,message:e,"~run"(t,n){return typeof t.value=="number"&&!isNaN(t.value)?t.typed=!0:Xe(this,"type",t,n),t}})}function Oe(e,t){return rt({kind:"schema",type:"object",reference:Oe,expects:"Object",async:!1,entries:e,message:t,"~run"(n,r){let i=n.value;if(i&&typeof i=="object"){n.typed=!0,n.value={};for(let o in this.entries){let s=this.entries[o];if(o in i||(s.type==="exact_optional"||s.type==="optional"||s.type==="nullish")&&s.default!==void 0){let a=o in i?i[o]:yu(s),l=s["~run"]({value:a},r);if(l.issues){let u={type:"object",origin:"value",input:i,key:o,value:a};for(let c of l.issues)c.path?c.path.unshift(u):c.path=[u],n.issues?.push(c);if(n.issues||(n.issues=l.issues),r.abortEarly){n.typed=!1;break}}l.typed||(n.typed=!1),n.value[o]=l.value}else if(s.fallback!==void 0)n.value[o]=xm(s);else if(s.type!=="exact_optional"&&s.type!=="optional"&&s.type!=="nullish"&&(Xe(this,"key",n,r,{input:void 0,expected:`"${o}"`,path:[{type:"object",origin:"key",input:i,key:o,value:i[o]}]}),r.abortEarly))break}}else Xe(this,"type",n,r);return n}})}function ve(e,t){return rt({kind:"schema",type:"optional",reference:ve,expects:`(${e.expects} | undefined)`,async:!1,wrapped:e,default:t,"~run"(n,r){return n.value===void 0&&(this.default!==void 0&&(n.value=yu(this,n,r)),n.value===void 0)?(n.typed=!0,n):this.wrapped["~run"](n,r)}})}function Un(e,t){return rt({kind:"schema",type:"picklist",reference:Un,expects:D1(e.map(Ai),"|"),async:!1,options:e,message:t,"~run"(n,r){return this.options.includes(n.value)?n.typed=!0:Xe(this,"type",n,r),n}})}function sn(e,t,n){return rt({kind:"schema",type:"record",reference:sn,expects:"Object",async:!1,key:e,value:t,message:n,"~run"(r,i){let o=r.value;if(o&&typeof o=="object"){r.typed=!0,r.value={};for(let s in o)if(R1(o,s)){let a=o[s],l=this.key["~run"]({value:s},i);if(l.issues){let c={type:"object",origin:"key",input:o,key:s,value:a};for(let f of l.issues)f.path=[c],r.issues?.push(f);if(r.issues||(r.issues=l.issues),i.abortEarly){r.typed=!1;break}}let u=this.value["~run"]({value:a},i);if(u.issues){let c={type:"object",origin:"value",input:o,key:s,value:a};for(let f of u.issues)f.path?f.path.unshift(c):f.path=[c],r.issues?.push(f);if(r.issues||(r.issues=u.issues),i.abortEarly){r.typed=!1;break}}(!l.typed||!u.typed)&&(r.typed=!1),l.typed&&(r.value[l.value]=u.value)}}else Xe(this,"type",r,i);return r}})}function de(e){return rt({kind:"schema",type:"string",reference:de,expects:"string",async:!1,message:e,"~run"(t,n){return typeof t.value=="string"?t.typed=!0:Xe(this,"type",t,n),t}})}function Nn(){return rt({kind:"schema",type:"unknown",reference:Nn,expects:"unknown",async:!1,"~run"(e){return e.typed=!0,e}})}function Re(...e){return rt({...e[0],pipe:e,"~run"(t,n){for(let r of e)if(r.kind!=="metadata"){if(t.issues&&(r.kind==="schema"||r.kind==="transformation")){t.typed=!1;break}(!t.issues||!n.abortEarly&&!n.abortPipeEarly)&&(t=r["~run"](t,n))}return t}})}function Oi(e,t,n){let r=e["~run"]({value:t},Em(n));return{typed:r.typed,success:!r.issues,output:r.value,issues:r.issues}}var Ri="open-pencil";function qe(e,t,n){let r=Re(de(),gu(),n);return{key:e,role:t,decode(i){let o=Oi(r,i);return o.success?o.output:void 0},encode:i=>JSON.stringify(i)}}function ms(e,t,n){let r=Un(n);return{key:e,role:t,decode(i){let o=Oi(r,i);return o.success?o.output:void 0},encode:i=>i}}function Tu(e,t){return e.pluginId==="open-pencil"&&e.key===t.key}function Su(e,t){return e?.some(n=>Tu(n,t))??!1}function bu(e,t){return{pluginId:Ri,key:e.key,value:e.encode(t)}}function hs(e,t){return e.filter(n=>!t.some(r=>Tu(n,r)))}function an(e,t,n){return Nm(e,t,n===void 0?[]:[n])}function Nm(e,t,n){return[...hs(e,[t]),...n.map(r=>bu(t,r))]}var P1=Oe({propertyId:de(),on:ve(de()),off:ve(de())});function Cm(e){return e.max>e.min&&e.step>0}var w1=Re(Oe({min:Re(Ae(),Wt()),max:Re(Ae(),Wt()),step:Re(Ae(),Wt()),default:Re(Ae(),Wt())}),as(e=>Cm(e),"A number value needs max above min and a positive step")),k1={rest:ve(de()),hover:ve(de()),pressed:ve(de()),focus:ve(de()),disabled:ve(de())},L1=Oe({propertyId:de(),...k1}),_1=Oe({kind:Un(bm),booleans:sn(de(),P1),texts:ve(sn(de(),Oe({propertyId:de()})),{}),numbers:sn(de(),w1),parts:sn(de(),de()),states:ve(L1)}),Om=["png","jpg","webp","svg","pdf","pptx"];function Rm(e){return Om.some(t=>t===e)}var Dm=.01,Mm=1024;function gs(e){return Math.min(Mm,Math.max(Dm,e))}var Pm=/^[a-z0-9]+(?:-[a-z0-9]+)*:[a-z0-9]+(?:[-_][a-z0-9]+)*$/,wm=Oe({name:Re(de(),cs(Pm)),glyph:ve(de())}),km=["fill","stroke"],Lm=Re(on(Un(km)),ls(1)),_m=Oe({type:Re(de(),Dr(),Ni(100)),id:ve(de()),props:ve(sn(de(),Nn())),children:ve(on(vu(()=>_m)))}),Vm=Oe({components:Re(on(_m),ls(1)),structureVersion:ve(Ae())}),Fm=Oe({image:Re(de(),Dr()),preset:Vm,frame:ve(Oe({width:Re(Ae(),Wt(),us(0)),height:Re(Ae(),Wt(),us(0)),preset:Re(de(),Dr())}))});var Eu=["ALL_SCOPES","TEXT_CONTENT","CORNER_RADIUS","WIDTH_HEIGHT","GAP","ALL_FILLS","FRAME_FILL","SHAPE_FILL","TEXT_FILL","STROKE","STROKE_FLOAT","EFFECT_FLOAT","EFFECT_COLOR","OPACITY","FONT_STYLE","FONT_FAMILY","FONT_SIZE","LINE_HEIGHT","LETTER_SPACING","PARAGRAPH_SPACING","PARAGRAPH_INDENT","FONT_VARIATIONS","TRANSFORM"],xu=["WEB","ANDROID","iOS"],Gm=["none","px","rem","%","ms","s","deg"];var Bm=/^[A-Za-z_][\w-]*$/;var Am=["AUTO","LTR","RTL"],V1=Re(Oe({x:Ae(),y:Ae(),width:Ae(),height:Ae()}),as(({x:e,y:t,width:n,height:r})=>Number.isFinite(e+t+n+r)&&n>0&&r>0)),F1=Re(ps(e=>typeof e=="object"&&e!==null&&!Array.isArray(e)),Bn(e=>Object.fromEntries(Object.entries(e).filter(t=>typeof t[1]=="string")))),G1=on(Re(Oe({scale:Re(Ae(),Wt()),format:ps(Rm)}),Bn(({scale:e,format:t})=>({scale:gs(e),format:t})))),B1=Re(Oe({identity:Oe({libraryId:de(),assetKey:de(),revisionId:de()}),sourceNodeId:ve(Nn()),readOnly:ve(Nn())}),Bn(({identity:e,sourceNodeId:t,readOnly:n})=>({identity:e,sourceNodeId:typeof t=="string"?t:null,readOnly:n===!0}))),U1=Oe({libraryId:de(),revisionId:de(),enabled:ve(Nn())}),z1=Re(on(Nn()),Bn(e=>e.flatMap(t=>{let n=Oi(U1,t);if(!n.success)return[];let{libraryId:r,revisionId:i,enabled:o}=n.output;return[{libraryId:r,revisionId:i,enabled:o===!0}]}))),Um=Re(de(),fs(),Dr(),Ni(1e3)),H1=Oe({unit:ve(Un(Gm)),expressions:ve(sn(de(),Oe({css:Um,resolved:Re(Ae(),Wt())})))}),W1=Oe({version:Iu(1),kind:Un(["fill","stroke"]),index:Ae(),color:Oe({h:Ae(),c:Ae(),l:Ae(),a:Mt(ve(Ae()),void 0)})}),j1=Oe({libraryId:de(),revisionId:de(),name:de(),catalogSource:ve(de())}),$1=Mt(ve(Oe({r:Ae(),g:Ae(),b:Ae(),a:Ae()})),void 0),zm={author:Mt(de(),""),authorColor:$1,text:Mt(de(),""),createdAt:Mt(de(),""),deleted:ve(ds())},X1=Oe({id:de(),...zm}),K1=Oe({id:de(),pageId:de(),pageName:ve(de()),nodeId:ve(Ci(de())),nodeName:ve(Ci(de())),offsetX:ve(Ae()),offsetY:ve(Ae()),x:Mt(Ae(),0),y:Mt(Ae(),0),...zm,updatedAt:Mt(de(),""),resolved:Mt(ds(),!1),resolvedAt:ve(Ci(de())),replies:Mt(on(X1),[])}),Y1=Re(on(Nn()),Bn(e=>e.flatMap(t=>{let n=Oi(K1,t);if(!n.success)return[];let r=n.output;return[{...r,updatedAt:r.updatedAt||r.createdAt}]}))),it={textDirection:ms("textDirection","format",Am),layoutDirection:ms("layoutDirection","format",Am),nodeType:ms("nodeType","format",["COMPONENT_SET"]),boundVariables:qe("boundVariables","format",F1),exportSettings:qe("exportSettings","format",G1),textPathBox:qe("textPathBox","format",V1),librarySource:qe("librarySource","bookkeeping",B1),enabledLibraries:qe("enabledLibraries","bookkeeping",z1),sourceLibraryPublication:qe("sourceLibraryPublication","bookkeeping",j1),comments:qe("comments","bookkeeping",Y1),token:qe("token","format",H1),modeConditions:qe("modeConditions","format",sn(de(),Um)),modeAttribute:qe("modeAttribute","format",Re(de(),fs(),Ni(100),cs(Bm))),okhcl:qe("okhcl","content",W1),behaviour:qe("behaviour","content",_1),icon:qe("icon","content",wm),iconTint:qe("iconTint","content",Lm),shader:qe("shader","content",Fm)},w4=Object.values(it).filter(e=>e.role!=="content");var Au=typeof globalThis=="object"&&globalThis||typeof window=="object"&&window||typeof self=="object"&&self||typeof global=="object"&&global||(function(){return this})();function Nu(e){return typeof Au.Buffer<"u"&&Au.Buffer.isBuffer(e)}function Di(e){if(!e||typeof e!="object")return!1;let t=Object.getPrototypeOf(e);return t===null||t===Object.prototype||Object.getPrototypeOf(t)===null?Object.prototype.toString.call(e)==="[object Object]":!1}function Mi(e){return Di(e)&&Object.keys(e).length===0}function Cu(e){return Object.getOwnPropertySymbols(e).filter(t=>Object.prototype.propertyIsEnumerable.call(e,t))}function Ou(e){return e==null?e===void 0?"[object Undefined]":"[object Null]":Object.prototype.toString.call(e)}var Hm="[object RegExp]",Wm="[object String]",jm="[object Number]",$m="[object Boolean]";var Xm="[object Symbol]",Km="[object Date]",Ym="[object Map]",qm="[object Set]",Jm="[object Array]",Zm="[object Function]",Qm="[object ArrayBuffer]",ys="[object Object]",eh="[object Error]",th="[object DataView]",nh="[object Uint8Array]",rh="[object Uint8ClampedArray]",ih="[object Uint16Array]",oh="[object Uint32Array]",sh="[object BigUint64Array]",ah="[object Int8Array]",lh="[object Int16Array]",uh="[object Int32Array]",ch="[object BigInt64Array]",fh="[object Float32Array]",dh="[object Float64Array]";function ph(e,t){return e===t||Number.isNaN(e)&&Number.isNaN(t)}function mh(e,t,n){return Pi(e,t,void 0,void 0,void 0,void 0,n)}function Pi(e,t,n,r,i,o,s){let a=s(e,t,n,r,i,o);if(a!==void 0)return a;if(typeof e==typeof t)switch(typeof e){case"bigint":case"string":case"boolean":case"symbol":case"undefined":return e===t;case"number":return e===t||Object.is(e,t);case"function":return e===t;case"object":return wi(e,t,o,s)}return wi(e,t,o,s)}function wi(e,t,n,r){if(Object.is(e,t))return!0;let i=Ou(e),o=Ou(t);if(i==="[object Arguments]"&&(i=ys),o==="[object Arguments]"&&(o=ys),i!==o)return!1;switch(i){case Wm:return e.toString()===t.toString();case jm:return ph(e.valueOf(),t.valueOf());case $m:case Km:case Xm:return Object.is(e.valueOf(),t.valueOf());case Hm:return e.source===t.source&&e.flags===t.flags;case Zm:return e===t}n=n??new Map;let s=n.get(e),a=n.get(t);if(s!=null&&a!=null)return s===t;n.set(e,t),n.set(t,e);try{switch(i){case Ym:if(e.size!==t.size)return!1;for(let[l,u]of e.entries())if(!t.has(l)||!Pi(u,t.get(l),l,e,t,n,r))return!1;return!0;case qm:{if(e.size!==t.size)return!1;let l=Array.from(e.values()),u=Array.from(t.values());for(let c=0;c<l.length;c++){let f=l[c],m=u.findIndex(I=>Pi(f,I,void 0,e,t,n,r));if(m===-1)return!1;u.splice(m,1)}return!0}case Jm:case nh:case rh:case ih:case oh:case sh:case ah:case lh:case uh:case ch:case fh:case dh:if(Nu(e)!==Nu(t)||e.length!==t.length)return!1;for(let l=0;l<e.length;l++)if(!Pi(e[l],t[l],l,e,t,n,r))return!1;return!0;case Qm:return e.byteLength!==t.byteLength?!1:wi(new Uint8Array(e),new Uint8Array(t),n,r);case th:return e.byteLength!==t.byteLength||e.byteOffset!==t.byteOffset?!1:wi(new Uint8Array(e),new Uint8Array(t),n,r);case eh:return e.name===t.name&&e.message===t.message;case ys:{if(!(wi(e.constructor,t.constructor,n,r)||Di(e)&&Di(t)))return!1;let l=[...Object.keys(e),...Cu(e)],u=[...Object.keys(t),...Cu(t)];if(l.length!==u.length)return!1;for(let c=0;c<l.length;c++){let f=l[c],m=e[f];if(!Object.hasOwn(t,f))return!1;let I=t[f];if(!Pi(m,I,f,e,t,n,r))return!1}return!0}default:return!1}}finally{n.delete(e),n.delete(t)}}function hh(){}function lt(e,t){return mh(e,t,hh)}function q1(){return{minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0}}function J1(e,t,n){e.minX=Math.min(e.minX,t),e.minY=Math.min(e.minY,n),e.maxX=Math.max(e.maxX,t),e.maxY=Math.max(e.maxY,n)}function Z1(e){return e.minX===1/0?{x:0,y:0,width:0,height:0}:{x:e.minX,y:e.minY,width:e.maxX-e.minX,height:e.maxY-e.minY}}function vs(e){return e===0?0:e===1||e===2?1:e===3?2:e===4?3:null}function Is(e){let t=q1();for(let n of e){let r=n.commandsBlob,i=new DataView(r.buffer,r.byteOffset,r.byteLength),o=0;for(;o<r.length;){let s=r[o++],a=vs(s);if(a==null)break;for(let l=0;l<a&&!(o+8>r.length);l++)J1(t,i.getFloat32(o,!0),i.getFloat32(o+4,!0)),o+=8}}return t.minX===1/0?null:Z1(t)}function yh(){return{self:new Map,descendants:new Map}}function Ru(e){return{self:new Map([...e.self].map(([t,n])=>[t,structuredClone(n)])),descendants:new Map([...e.descendants].map(([t,n])=>[t,new Map([...n].map(([r,i])=>[r,structuredClone(i)]))]))}}function wt(e,t,n,r){return n===t?e.self.get(r):e.descendants.get(n)?.get(r)}function ki(e,t,n,r){return(n===t?e.self:e.descendants.get(n))?.has(r)??!1}function Pe(e,t,n,r,i=!0){if(n===t){e.self.set(r,i);return}let o=e.descendants.get(n)??new Map;o.set(r,i),e.descendants.set(n,o)}function Du(e){e.self.clear(),e.descendants.clear()}function Li(e,t){for(let[n,r]of e.self)t("",n,r);for(let[n,r]of e.descendants)for(let[i,o]of r)t(n,i,o)}function On(){return{format:null,id:null,orderKey:null,editedFields:[],fig:{rawSize:null,rawTransform:null,rawNodeFields:{},layout:null,symbolOverrides:[],componentPropAssignments:[],derivedSymbolData:[],derivedSymbolDataLayoutVersion:null,uniformScaleFactor:null}}}function Mu(e){return e==="LINE"||e==="VECTOR"?"CENTER":e==="TEXT"?"OUTSIDE":"INSIDE"}function Pr(e,t,n={}){return{id:e(),type:t,name:t.charAt(0)+t.slice(1).toLowerCase(),parentId:null,childIds:[],x:0,y:0,width:100,height:100,rotation:0,source:On(),derivedLayout:null,fills:t==="TEXT"?[{type:"SOLID",color:An,opacity:1,visible:!0}]:[],strokes:[],effects:[],layoutGrids:[],guides:[],fillStyleId:null,strokeStyleId:null,textStyleId:null,effectStyleId:null,gridStyleId:null,sharedStyleType:null,opacity:1,cornerRadius:0,topLeftRadius:0,topRightRadius:0,bottomRightRadius:0,bottomLeftRadius:0,independentCorners:!1,cornerSmoothing:0,visible:!0,locked:!1,clipsContent:!1,text:"",fontSize:14,fontFamily:Rr,fontWeight:400,italic:!1,textAlignHorizontal:"LEFT",textDirection:"AUTO",textLanguage:null,leadingTrim:"NONE",lineHeight:null,letterSpacing:0,layoutMode:"NONE",layoutDirection:"AUTO",layoutWrap:"NO_WRAP",primaryAxisAlign:"MIN",counterAxisAlign:"MIN",primaryAxisSizing:"FIXED",counterAxisSizing:"FIXED",itemSpacing:0,counterAxisSpacing:0,paddingTop:0,paddingRight:0,paddingBottom:0,paddingLeft:0,blendMode:"PASS_THROUGH",layoutPositioning:"AUTO",layoutGrow:0,layoutAlignSelf:"AUTO",vectorNetwork:null,handleMirroring:"NONE",fillGeometry:[],strokeGeometry:[],arcData:null,textAlignVertical:"TOP",textAutoResize:"NONE",textCase:"ORIGINAL",textDecoration:"NONE",textDecorationStyle:"SOLID",textDecorationThickness:null,textDecorationFills:[],textDecorationSkipInk:!0,textUnderlineOffset:null,maxLines:null,textParagraphs:[],listSpacing:0,paragraphSpacing:0,paragraphIndent:0,hangingList:!1,styleRuns:[],fontVariations:[],fontFeatures:[],horizontalConstraint:"MIN",verticalConstraint:"MIN",strokeCap:"NONE",strokeJoin:"MITER",dashPattern:[],borderTopWeight:0,borderRightWeight:0,borderBottomWeight:0,borderLeftWeight:0,independentStrokeWeights:!1,strokeWeight:1,strokeAlign:Mu(t),strokeMiterLimit:4,minWidth:null,maxWidth:null,minHeight:null,maxHeight:null,targetAspectRatio:null,isMask:!1,maskType:"ALPHA",maskIsOutline:!1,gridTemplateColumns:[],gridTemplateRows:[],gridColumnGap:0,gridRowGap:0,gridPosition:null,counterAxisAlignContent:"AUTO",itemReverseZIndex:!1,strokesIncludedInLayout:!1,expanded:!0,textTruncation:"DISABLED",autoRename:!0,pointCount:5,starInnerRadius:.38,componentId:null,instanceOverrides:yh(),componentPropertyDefinitions:[],componentPropertyReferences:[],componentPropertyAssignments:{},componentPropertyValues:{},componentKey:null,sourceLibraryKey:null,publishId:null,overrideKey:null,sharedSymbolVersion:null,publishedVersion:null,librarySource:null,isPublishable:!1,isSymbolPublishable:!1,isExposedInstance:!1,symbolDescription:"",symbolLinks:[],variantPropSpecs:[],boundVariables:{},variableBindingScales:{},variableAssignmentScales:{},componentScale:1,variableModes:{},exportSettings:[],pluginData:[],pluginRelaunchData:[],internalOnly:!1,flipX:!1,flipY:!1,textPicture:null,derivedTextGlyphs:null,textPathData:null,textPathBox:null,booleanOperation:void 0,...n}}var Pu=new Set(["CANVAS","FRAME","GROUP","BOOLEAN_OPERATION","SECTION","COMPONENT","COMPONENT_SET","INSTANCE"]);function wu(e,t){let n=r=>({x:e[0]*r.x+e[1]*r.y,y:e[3]*r.x+e[4]*r.y});return{vertices:t.vertices.map(r=>({...r,x:e[0]*r.x+e[1]*r.y+e[2],y:e[3]*r.x+e[4]*r.y+e[5]})),segments:t.segments.map(r=>({...r,tangentStart:n(r.tangentStart),tangentEnd:n(r.tangentEnd)})),regions:t.regions.map(r=>({windingRule:r.windingRule,loops:r.loops.map(i=>[...i])}))}}function _i(e){return{vertices:e.vertices.map(t=>({...t})),segments:e.segments.map(t=>({...t,tangentStart:{...t.tangentStart},tangentEnd:{...t.tangentEnd}})),regions:e.regions.map(t=>({windingRule:t.windingRule,loops:t.loops.map(n=>[...n])}))}}function Ts(e){let t={x:0,y:0};return{vertices:e.vertices,segments:e.segments.map(n=>({start:n.start,end:n.end,tangentStart:n.tangentStart??{...t},tangentEnd:n.tangentEnd??{...t}})),regions:e.regions??[]}}function Mr(e){let t={...e,color:{...e.color}};return e.gradientStops&&(t.gradientStops=e.gradientStops.map(Q1)),e.gradientTransform&&(t.gradientTransform={...e.gradientTransform}),e.imageTransform&&(t.imageTransform={...e.imageTransform}),e.patternSpacing&&(t.patternSpacing={...e.patternSpacing}),e.noiseSize&&(t.noiseSize={...e.noiseSize}),t}function Ss(e){let t=Mr(e);return e.dashPattern&&(t.dashPattern=[...e.dashPattern]),t}function ku(e){return{...e,color:{...e.color},offset:{...e.offset}}}function Lu(e){let t={...e,style:{...e.style,fills:e.style.fills?e.style.fills.map(Mr):void 0,textDecorationFills:e.style.textDecorationFills?e.style.textDecorationFills.map(Mr):void 0,fontVariations:e.style.fontVariations?e.style.fontVariations.map(n=>({...n})):void 0,fontFeatures:e.style.fontFeatures?e.style.fontFeatures.map(n=>({...n})):void 0}};return e.style.hyperlink&&(t.style.hyperlink={...e.style.hyperlink}),e.style.boundVariables&&(t.style.boundVariables={...e.style.boundVariables}),t}var gh=new WeakMap;function zn(e,t){return gh.set(t,gh.get(e)??e),t}function Pt(e){return e.map(Mr)}function Wn(e){return e.map(Ss)}function Vi(e){return e.map(ku)}function _u(e){return e.map(t=>({...t,color:t.color?{...t.color}:void 0}))}function Fi(e){return e.map(Lu)}function vh(e,t){return{windingRule:e.windingRule,commandsBlob:t,...e.fills?{fills:Pt(e.fills)}:{}}}function Hn(e){return e.map(t=>vh(t,t.commandsBlob.slice()))}function Gi(e,t,n,r,i,o=0,s=0){let a=e.slice(),l=new DataView(a.buffer,a.byteOffset,a.byteLength),u=0;for(;u<a.length;){let c=a[u++],f=vs(c);if(f==null)break;for(let m=0;m<f&&!(u+8>a.length);m++){let I=l.getFloat32(u,!0),y=l.getFloat32(u+4,!0);l.setFloat32(u,t*I+n*y+o,!0),l.setFloat32(u+4,r*I+i*y+s,!0),u+=8}}return a}function Bi(e,t,n,r,i,o=0,s=0){return e.map(a=>vh(a,Gi(a.commandsBlob,t,n,r,i,o,s)))}function wr(e,t,n){return t===1&&n===1?Hn(e):Bi(e,t,0,0,n)}function pt(e,t){if(e!==void 0)return e.length>0?t(e):[]}function Q1(e){return{color:{...e.color},position:e.position}}function Cn(e){return e?.map(t=>({...t}))??[]}function eE(e){return e?.map(t=>({...t,variantOptions:t.variantOptions?[...t.variantOptions]:void 0,preferredValues:t.preferredValues?[...t.preferredValues]:void 0,slotSettings:t.slotSettings?{...t.slotSettings}:void 0}))??[]}function bs(e){return e?e.map(t=>({...t,commandsBlob:new Uint8Array(t.commandsBlob)})):null}function tE(e){return{startingAngle:e.startingAngle,endingAngle:e.endingAngle,innerRadius:e.innerRadius}}function kr(e,t,n="deep"){let{id:r,parentId:i,childIds:o,...s}=e;return n==="fig-import"?{...s,...t!==null?{componentId:t}:{},source:On(),boundVariables:{...e.boundVariables},variableBindingScales:{...e.variableBindingScales},variableAssignmentScales:{...e.variableAssignmentScales},variableModes:{...e.variableModes},instanceOverrides:Ru(e.instanceOverrides),componentPropertyAssignments:{...e.componentPropertyAssignments},componentPropertyValues:{...e.componentPropertyValues}}:{...s,...t!==null?{componentId:t}:{},boundVariables:{...e.boundVariables},variableBindingScales:{...e.variableBindingScales},variableAssignmentScales:{...e.variableAssignmentScales},variableModes:{...e.variableModes},instanceOverrides:Ru(e.instanceOverrides),fills:pt(e.fills,a=>zn(a,Pt(a))),strokes:pt(e.strokes,a=>zn(a,Wn(a))),effects:pt(e.effects,a=>zn(a,Vi(a))),layoutGrids:pt(e.layoutGrids,_u),guides:pt(e.guides,a=>a.map(l=>({...l}))),styleRuns:pt(e.styleRuns,a=>zn(a,Fi(a))),source:t===null?structuredClone(e.source):On(),dashPattern:pt(e.dashPattern,a=>[...a]),fontVariations:pt(e.fontVariations,a=>a.map(l=>({...l}))),fontFeatures:pt(e.fontFeatures,a=>a.map(l=>({...l}))),textParagraphs:pt(e.textParagraphs,a=>a.map(l=>({...l}))),textDecorationFills:pt(e.textDecorationFills,Pt),fillGeometry:pt(e.fillGeometry,Hn),strokeGeometry:pt(e.strokeGeometry,Hn),gridTemplateColumns:Cn(e.gridTemplateColumns),gridTemplateRows:Cn(e.gridTemplateRows),componentPropertyDefinitions:eE(e.componentPropertyDefinitions),componentPropertyReferences:Cn(e.componentPropertyReferences),componentPropertyAssignments:{...e.componentPropertyAssignments},symbolLinks:Cn(e.symbolLinks),variantPropSpecs:Cn(e.variantPropSpecs),pluginData:Cn(e.pluginData),pluginRelaunchData:Cn(e.pluginRelaunchData),exportSettings:Cn(e.exportSettings),componentPropertyValues:{...e.componentPropertyValues},derivedLayout:e.derivedLayout?{...e.derivedLayout}:null,arcData:e.arcData?tE(e.arcData):null,vectorNetwork:e.vectorNetwork?_i(e.vectorNetwork):null,textPicture:e.textPicture?new Uint8Array(e.textPicture):null,derivedTextGlyphs:e.derivedTextGlyphs?zn(e.derivedTextGlyphs,bs(e.derivedTextGlyphs)??[]):null,textPathData:e.textPathData?structuredClone(e.textPathData):null,textPathBox:e.textPathBox?{...e.textPathBox}:null,gridPosition:e.gridPosition?{...e.gridPosition}:null,targetAspectRatio:e.targetAspectRatio?{...e.targetAspectRatio}:null}}var f6=He("rgb"),d6=He("p3"),p6=He("oklch"),m6=Or("rgb","oklch"),h6=Or("p3","oklch");var g6=He("rgb"),y6=He("p3"),v6=Or("rgb","oklch"),I6=Or("p3","oklch"),T6=Cr("rgb"),S6=Cr("p3");var b6=He("rgb");var E6=mi("rgb");function Ih(e){if(!Number.isInteger(e)||e<=0)throw new RangeError("length must be a positive integer");let t=4294967296,n=t-t%e,r=new Uint32Array(1);do crypto.getRandomValues(r);while(r[0]>=n);return r[0]%e}var Fu=["text","fontSize","fontFamily","fontWeight","italic","letterSpacing","styleRuns","fontVariations","fontFeatures","textParagraphs","listSpacing","paragraphSpacing","paragraphIndent","hangingList"],Ui=[...Fu,"lineHeight","textCase","textDirection","textAlignHorizontal","textAlignVertical"],Gu=["width","height","textAutoResize","maxLines"];function Nh(e){return e==="VERTICAL"?"VERTICAL":"HORIZONTAL"}function nE(e,t){if(!(!e||e.layoutMode==="NONE"||t.layoutPositioning==="ABSOLUTE"))return e}function rE(e,t){return t.parentId?e.getNode(t.parentId):void 0}function iE(e,t,n){return e.layoutMode==="NONE"?!1:n===Nh(e.layoutMode)?t.layoutGrow>0:t.layoutAlignSelf==="STRETCH"?!0:t.layoutAlignSelf==="AUTO"&&e.layoutMode!=="GRID"&&e.counterAxisAlign==="STRETCH"}function oE(e,t){if(e.layoutMode!=="NONE")return t===Nh(e.layoutMode)?"primaryAxisSizing":"counterAxisSizing"}function sE(e,t){return e==="WIDTH_AND_HEIGHT"?!0:t==="VERTICAL"&&e==="HEIGHT"}function aE(e,t){if(e.type==="TEXT")return sE(e.textAutoResize,t);let n=oE(e,t);return n!==void 0&&e[n]==="HUG"}function Es(e,t,n){return Ch(rE(e,t),t,n)}function Ch(e,t,n){let r=nE(e,t);return r&&iE(r,t,n)?"FILL":aE(t,n)&&(r||t.layoutMode!=="NONE")?"HUG":"FIXED"}var lE=new Set(Fu);function uE(e,t,n,r){let i={...t,...r};if(i.type==="TEXT"){if(Ui.every(a=>lt(i[a],n[a])))return{width:!1,height:!1};let s=i.textAutoResize;return{width:s==="WIDTH_AND_HEIGHT",height:s==="WIDTH_AND_HEIGHT"||s==="HEIGHT"}}let o=s=>{let a=Es(e,i,s);return a==="FILL"||a==="HUG"&&i.layoutMode!=="NONE"};return{width:o("HORIZONTAL"),height:o("VERTICAL")}}function Oh(e,t,n,r){let i=uE(e,n,r,t);i.width&&Reflect.deleteProperty(t,"width"),i.height&&Reflect.deleteProperty(t,"height")}function cE(e,t){t.type!=="TEXT"||!t.derivedLayout||Object.keys(e).some(n=>lE.has(n))&&(e.derivedLayout=null)}function Bu(e,t){let n=new Set,r=t.componentId?e.getNode(t.componentId):void 0;for(;r?.type==="INSTANCE"&&r.componentId&&!n.has(r.id);)n.add(r.id),r=e.getNode(r.componentId);return r?.type==="COMPONENT"?r:void 0}function St(e){return e.componentPropertyReferences.find(t=>t.field==="SLOT_CONTENT")?.propertyId}function Rn(e,t,n=St(t)){if(!n)return!1;let r=t.parentId?e.nodes.get(t.parentId):void 0;for(;r&&r.type!=="INSTANCE";)r=r.parentId?e.nodes.get(r.parentId):void 0;return!!r&&Object.hasOwn(r.componentPropertyAssignments,n)}function Rh(e,t,n){let r=Bu(e,t);return[r,r?.parentId?e.nodes.get(r.parentId):void 0].flatMap(i=>i?.componentPropertyDefinitions??[]).find(i=>i.id===n&&i.type==="SLOT")?.name}function Uu(e,t){let n=[],r=i=>{for(let o of i.childIds){let s=e.nodes.get(o);s&&(St(s)?n.push(s):s.type!=="INSTANCE"&&r(s))}};return r(t),n}function Dh(e,t){let n=[],r=i=>{for(let o of i.childIds){let s=e.nodes.get(o);!s||St(s)||(s.type==="INSTANCE"?n.push(s):r(s))}};return r(t),n}function fE(e,t,n){let r=t;for(let i of n)r=r&&Dh(e,r).find(o=>o.name===i);return r}function Mh(e,t){let n={slots:[],propertyIds:[]},r=(i,o)=>{for(let s of Dh(e,i))r(s,[...o,s.name]);for(let s of Uu(e,i)){let a=St(s);if(!a||!Object.hasOwn(i.componentPropertyAssignments,a))continue;i.id===t.id&&n.propertyIds.push(a);let l=Rh(e,i,a),u=[...o,l].join("\0");if(!l||n.slots.some(f=>[...f.path,f.name].join("\0")===u))continue;let c=[...s.childIds];for(let f of c)e.reorderChild(f,t.id,t.childIds.length);n.slots.push({path:o,name:l,content:c})}};return r(t,[]),n}function Ph(e,t,n){if(!(n.slots.length===0&&n.propertyIds.length===0)){e.updateNode(t.id,{componentPropertyAssignments:Object.fromEntries(Object.entries(t.componentPropertyAssignments).filter(([r])=>!n.propertyIds.includes(r)))});for(let r of n.slots){let i=fE(e,t,r.path),o=i&&Uu(e,i).find(a=>{let l=St(a);return!!l&&Rh(e,i,l)===r.name}),s=o&&St(o);if(!i||!o||!s||Object.hasOwn(i.componentPropertyAssignments,s)){for(let a of r.content)e.deleteNode(a);continue}for(let a of Array.from(o.childIds))e.deleteNode(a);for(let[a,l]of r.content.entries())e.reorderChild(l,o.id,a);e.updateNode(i.id,{componentPropertyAssignments:{...i.componentPropertyAssignments,[s]:""}})}}}function wh(e,t){return{instanceId:e,overrides:t,matched:new Set,leftovers:new Set}}function kh(e,t){let n=e.type==="INSTANCE"?wt(t.overrides,t.instanceId,e.id,"sourceComponentId"):void 0;return typeof n=="string"?n:e.componentId??void 0}function dE(e,t,n){if(t.type==="INSTANCE"||ki(n.overrides,n.instanceId,t.id,"componentId"))return!1;let r=t.componentId?e.nodes.get(t.componentId):void 0;return!r||!Rn(e,t,St(r))}function Lh(e,t){if(t.copies)return t.copies;let n=new Map,r=o=>{for(let s of o.childIds){let a=e.nodes.get(s);if(!a)continue;let l=kh(a,t);l&&n.set(l,[...n.get(l)??[],a]),dE(e,a,t)&&r(a)}},i=e.nodes.get(t.instanceId);return i&&r(i),t.copies=n,n}function pE(e,t,n,r){return Lh(e,t).get(n)?.find(i=>!t.matched.has(i.id)&&e.nodes.has(i.id)&&i.id!==r&&!e.isDescendant(r,i.id))}function _h(e,t,n){let r=Lh(e,t);return r.size===0?!1:(e.nodes.get(n)?.childIds??[]).some(i=>r.get(i)?.some(o=>!t.matched.has(o.id))||_h(e,t,i))}var Th=new WeakMap;function zu(e){let t=Th.get(e);return t||(t={byInstance:new Map,removals:[]},Th.set(e,t)),t}function mE(e,t){if(t.keys.length===0)return;let n=zu(e);for(n.removals.push(t);n.removals.length>200;){let r=n.removals.shift();for(let[i,o]of r?.keys??[]){let s=n.byInstance.get(i);!s||s.get(o)?.removals!==r||(s.delete(o),s.size===0&&n.byInstance.delete(i))}}}var Vu=new WeakMap;function Vh(e,t){let n=Vu.get(e);if(n)return t(n);let r={keys:[]};Vu.set(e,r);try{return t(r)}finally{Vu.delete(e),mE(e,r)}}function hE(e,t,n,r){let i=zu(e),o=i.byInstance.get(t.instanceId),s=o?.get(n);if(!o||!s)return;o.delete(n),o.size===0&&i.byInstance.delete(t.instanceId);let a=s.nodes.at(0);if(!(!a||s.nodes.some(l=>e.nodes.has(l.id)))){for(let l of s.nodes){let{id:u,type:c,parentId:f,childIds:m,...I}=structuredClone(l);e.createNodeWithId(u,c,u===a.id?r:f,I)}for(let[l,u]of s.overrides)t.overrides.descendants.set(l,new Map(u));return e.nodes.get(a.id)}}function gE(e,t,n){let r=zu(e);for(let i of t.leftovers){let o=e.nodes.get(i),s=o?kh(o,t):void 0;if(!o||!s||t.matched.has(i))continue;let a=[],l=f=>{a.push(structuredClone(f));for(let m of f.childIds){let I=e.nodes.get(m);I&&l(I)}};l(o);let u=new Map;for(let f of a){let m=t.overrides.descendants.get(f.id);m&&u.set(f.id,new Map(m)),t.overrides.descendants.delete(f.id)}let c=r.byInstance.get(t.instanceId);c||(c=new Map,r.byInstance.set(t.instanceId,c)),c.set(s,{nodes:a,overrides:u,removals:n}),n.keys.push([t.instanceId,s]),e.deleteNode(i)}t.leftovers.clear()}function yE(e,t){let n=new Set;return e.closest(t,r=>{if(r.type==="COMPONENT"&&n.add(r.id),r.type==="INSTANCE"){let i=Bu(e,r);i&&n.add(i.id)}return!1}),n}function Fh(e,t,n){let r=yE(e,n);if(r.size===0)return!1;let i=new Set;function o(s){if(r.has(s))return!0;if(i.has(s))return!1;i.add(s);let a=e.getNode(s);return a?a.type==="INSTANCE"&&a.componentId&&o(a.componentId)?!0:a.childIds.some(o):!1}return o(t)}function Hu(e,t,n){return e.getNode(t)?.type!=="COMPONENT"?!1:!Fh(e,t,n)}var Gh=["name","text","fontSize","fontWeight","fontFamily","italic","textDirection","letterSpacing","lineHeight","textCase","textDecoration","textDecorationStyle","textDecorationThickness","textUnderlineOffset","textDecorationFills","textDecorationSkipInk","textAlignHorizontal","textAlignVertical","textAutoResize","textTruncation","maxLines","leadingTrim","paragraphSpacing","paragraphIndent","listSpacing","hangingList","fontVariations","fontFeatures","styleRuns","textParagraphs"],vE={styleRuns:"text",textParagraphs:"text"},zi=["width","height","minWidth","maxWidth","minHeight","maxHeight","targetAspectRatio","fills","strokes","effects","opacity","cornerRadius","topLeftRadius","topRightRadius","bottomRightRadius","bottomLeftRadius","independentCorners","layoutMode","layoutDirection","layoutWrap","primaryAxisAlign","counterAxisAlign","primaryAxisSizing","counterAxisSizing","itemSpacing","counterAxisSpacing","paddingTop","paddingRight","paddingBottom","paddingLeft","gridTemplateColumns","gridTemplateRows","gridColumnGap","gridRowGap","gridPosition","clipsContent","itemReverseZIndex","strokesIncludedInLayout","layoutGrids","blendMode","cornerSmoothing","strokeWeight","strokeAlign","strokeCap","strokeJoin","strokeMiterLimit","dashPattern","independentStrokeWeights","borderTopWeight","borderRightWeight","borderBottomWeight","borderLeftWeight","boundVariables","variableModes","fillStyleId","strokeStyleId","textStyleId","effectStyleId","gridStyleId"],IE=["layoutGrow","layoutAlignSelf","locked"],Bh=["x","y","rotation","flipX","flipY","horizontalConstraint","verticalConstraint","layoutPositioning","counterAxisAlignContent","isMask","maskType","arcData","pointCount","starInnerRadius"],_r=[...zi,...Gh,...IE,"visible"],xs=[..._r,...Bh],Uh=Object.freeze({listType:"NONE",indentation:0});function Vr(e){let t=[],n=0;for(let r=e.indexOf(`
`);r!==-1;r=e.indexOf(`
`,n))t.push({start:n,end:r}),n=r+1;return t.push({start:n,end:e.length}),t}function Wu(e,t){let n=0,r=Math.min(t,e.length);for(let i=e.indexOf(`
`);i!==-1&&i<r;i=e.indexOf(`
`,i+1))n++;return n}function Hi(e,t){return e[t]??Uh}var Fr=["listSpacing","paragraphSpacing","paragraphIndent"];function zh(e){return Fr.some(t=>e[t]!==void 0)}function ju(e,t,n){let{[t]:r,...i}=e;return n===void 0?i:{...i,[t]:n}}function $u(e){return e.textParagraphs.some(t=>t.listType!=="NONE")}function Xu(e,t){let n=e.slice(0,t).map(r=>({...r}));for(;n.length>0;){let r=n[n.length-1];if(r.listType!=="NONE"||r.indentation!==0||zh(r))break;n.pop()}return n}function Ku(e,t){return e.listType==="NONE"?{...e,indentation:Math.max(0,Math.min(5,Math.round(t)))}:{...e,indentation:TE(t)}}function TE(e){return Math.max(1,Math.min(5,Math.round(e)))}function $t(e,t){return e==null?null:e*t}function SE(e,t){return e.map(n=>({...structuredClone(n),weight:n.weight*t,dashPattern:n.dashPattern?.map(r=>r*t)}))}function bE(e,t){return e.map(n=>({...structuredClone(n),offset:{x:n.offset.x*t,y:n.offset.y*t},radius:n.radius*t,spread:n.spread*t}))}function EE(e,t){return e.map(n=>({...structuredClone(n),scale:n.scale==null?void 0:n.scale*t,spacing:n.spacing==null?void 0:n.spacing*t,patternSpacing:n.patternSpacing?{x:n.patternSpacing.x*t,y:n.patternSpacing.y*t}:void 0,noiseSize:n.noiseSize?{x:n.noiseSize.x*t,y:n.noiseSize.y*t}:void 0}))}function xE(e,t){return e.map(n=>({...structuredClone(n),style:{...structuredClone(n.style),fontSize:n.style.fontSize==null?void 0:n.style.fontSize*t,letterSpacing:n.style.letterSpacing==null?void 0:n.style.letterSpacing*t,lineHeight:$t(n.style.lineHeight??null,t),textDecorationThickness:$t(n.style.textDecorationThickness??null,t),textUnderlineOffset:$t(n.style.textUnderlineOffset??null,t)}}))}function AE(e,t){return e.map(n=>{let r={...n};for(let i of Fr){let o=n[i];o!==void 0&&(r[i]=o*t)}return r})}function NE(e,t){return e.map(n=>({...structuredClone(n),offset:n.offset==null?void 0:n.offset*t,sectionSize:n.sectionSize==null?void 0:n.sectionSize*t,gutterSize:n.gutterSize==null?void 0:n.gutterSize*t}))}function Sh(e,t){return e.map(n=>({...n,value:n.sizing==="FIXED"?n.value*t:n.value}))}function CE(e,t){if(!e.vectorNetwork)return null;let n=_i(e.vectorNetwork);for(let r of n.vertices)r.x*=t,r.y*=t;for(let r of n.segments)r.tangentStart.x*=t,r.tangentStart.y*=t,r.tangentEnd.x*=t,r.tangentEnd.y*=t;return n}function Wi(e,t,n){return{x:n?e.x*t:e.x,y:n?e.y*t:e.y,width:e.width*t,height:e.height*t,minWidth:$t(e.minWidth,t),maxWidth:$t(e.maxWidth,t),minHeight:$t(e.minHeight,t),maxHeight:$t(e.maxHeight,t),cornerRadius:e.cornerRadius*t,topLeftRadius:e.topLeftRadius*t,topRightRadius:e.topRightRadius*t,bottomRightRadius:e.bottomRightRadius*t,bottomLeftRadius:e.bottomLeftRadius*t,fontSize:e.fontSize*t,letterSpacing:e.letterSpacing*t,lineHeight:$t(e.lineHeight,t),textDecorationThickness:$t(e.textDecorationThickness,t),textUnderlineOffset:$t(e.textUnderlineOffset,t),styleRuns:xE(e.styleRuns,t),listSpacing:e.listSpacing*t,paragraphSpacing:e.paragraphSpacing*t,paragraphIndent:e.paragraphIndent*t,textParagraphs:AE(e.textParagraphs,t),itemSpacing:e.itemSpacing*t,counterAxisSpacing:e.counterAxisSpacing*t,paddingTop:e.paddingTop*t,paddingRight:e.paddingRight*t,paddingBottom:e.paddingBottom*t,paddingLeft:e.paddingLeft*t,gridColumnGap:e.gridColumnGap*t,gridRowGap:e.gridRowGap*t,gridTemplateColumns:Sh(e.gridTemplateColumns,t),gridTemplateRows:Sh(e.gridTemplateRows,t),strokes:SE(e.strokes,t),strokeWeight:e.strokeWeight*t,dashPattern:e.dashPattern.map(r=>r*t),borderTopWeight:e.borderTopWeight*t,borderRightWeight:e.borderRightWeight*t,borderBottomWeight:e.borderBottomWeight*t,borderLeftWeight:e.borderLeftWeight*t,strokeMiterLimit:e.strokeMiterLimit,effects:bE(e.effects,t),fills:EE(e.fills,t),layoutGrids:NE(e.layoutGrids,t),vectorNetwork:CE(e,t),fillGeometry:wr(e.fillGeometry,t,t),strokeGeometry:wr(e.strokeGeometry,t,t)}}var As=new Set(["opacity","width","height","minWidth","maxWidth","minHeight","maxHeight","x","y","rotation","cornerRadius","topLeftRadius","topRightRadius","bottomLeftRadius","bottomRightRadius","strokeWeight","borderTopWeight","borderBottomWeight","borderLeftWeight","borderRightWeight","fontSize","letterSpacing","lineHeight","paddingLeft","paddingRight","paddingTop","paddingBottom","itemSpacing","counterAxisSpacing","gridRowGap","gridColumnGap"]);function ln(e){return As.has(e)}var Yu=new Set(["text","fontFamily"]),qu=new Set(["visible"]);function Hh(e,t){let n={...e.variableBindingScales},r={...e.variableAssignmentScales};for(let i of As)i==="opacity"||i==="rotation"||(i in e.boundVariables&&(n[i]=(n[i]??1)*t),e.type==="INSTANCE"&&(r[i]=(r[i]??1)*t));return{variableBindingScales:n,variableAssignmentScales:r}}function Wh(e){let t=e.targetAspectRatio;return!t||!(t.x>0)||!(t.y>0)||e.type==="TEXT"&&e.textAutoResize!=="NONE"?null:t.x/t.y}var bh=new Set(["STRETCH","SCALE"]);function Eh(e,t,n){return n==="MAX"?{position:e.position+e.size-t,size:t}:n==="CENTER"?{position:e.position+(e.size-t)/2,size:t}:{position:e.position,size:t}}function OE(e,t,n,r,i){let o=bh.has(n);return i===null||o===bh.has(r)?{x:e,y:t}:o?{x:e,y:Eh(t,e.size/i,r)}:{x:Eh(e,t.size*i,n),y:t}}function xh(e,t,n,r,i){let o=Math.round(r)-Math.round(n);if(i==="MAX")return{position:e+o,size:t};if(i==="CENTER")return{position:e+Math.round(r/2)-Math.round(n/2),size:t};if(i==="STRETCH")return{position:e,size:Math.abs(t+o)};if(i==="SCALE"&&n>0){let s=r/n;return{position:Math.round(e*s*128)/128,size:t*s}}return{position:e,size:t}}function RE(e,t,n,r,i,o=null){let s=OE(xh(e.x,e.width,t.width,n.width,r),xh(e.y,e.height,t.height,n.height,i),r,i,o);return{x:s.x.position,y:s.y.position,width:s.x.size,height:s.y.size}}var DE=new Set(["x","y","width","height"]);function ME(e,t,n,r){let i={width:t.width*r,height:t.height*r};if(i.width===n.width&&i.height===n.height)return e;let o=RE(e,i,n,e.horizontalConstraint,e.verticalConstraint,Wh(e));return{...e,...o}}var PE=.001,wE=["strokes","strokeWeight","strokeAlign","strokeCap","strokeJoin","strokeMiterLimit","dashPattern"],Lr=(e,t)=>Math.abs(e-t)<=PE;function kE(e,t){if(!e||!t)return e===t;if(e.vertices.length!==t.vertices.length||e.segments.length!==t.segments.length)return!1;let n=e.vertices.every((i,o)=>{let{x:s,y:a,...l}=i,{x:u,y:c,...f}=t.vertices[o];return Lr(s,u)&&Lr(a,c)&&lt(l,f)}),r=e.segments.every((i,o)=>{let s=t.segments[o];return i.start===s.start&&i.end===s.end&&Lr(i.tangentStart.x,s.tangentStart.x)&&Lr(i.tangentStart.y,s.tangentStart.y)&&Lr(i.tangentEnd.x,s.tangentEnd.x)&&Lr(i.tangentEnd.y,s.tangentEnd.y)});return n&&r&&lt(e.regions,t.regions)}function LE(e,t,n){if(n.type!=="VECTOR")return;let r=e.width??t.width,i=e.height??t.height,o=n.width>0?r/n.width:1,s=n.height>0?i/n.height:1,a=o!==1||s!==1,l=m=>a?wu([o,0,0,0,s,0,0,0,1],m):_i(m),u=n.vectorNetwork?l(n.vectorNetwork):null;if(kE(t.vectorNetwork,u))return;let c=m=>a?wr(m,o,s):Hn(m),f=wE.every(m=>lt(e[m]??t[m],n[m]));e.vectorNetwork=u,e.fillGeometry=c(n.fillGeometry),e.strokeGeometry=f?c(n.strokeGeometry):[]}function jt(e,t,n){e[t]=n}function Ns(e,t,n){if(n==="fills")jt(e,n,Pt(t.fills));else if(n==="strokes")jt(e,n,Wn(t.strokes));else if(n==="effects")jt(e,n,Vi(t.effects));else if(n==="styleRuns")jt(e,n,Fi(t.styleRuns));else if(n==="boundVariables")jt(e,n,{...t.boundVariables}),jt(e,"variableBindingScales",{...t.variableBindingScales});else if(n==="variableModes")jt(e,n,{...t.variableModes});else if(n==="gridPosition")jt(e,n,t.gridPosition?{...t.gridPosition}:null);else if(n==="targetAspectRatio")jt(e,n,t.targetAspectRatio?{...t.targetAspectRatio}:null);else{let r=t[n];jt(e,n,Array.isArray(r)?structuredClone(r):r)}}function jh(e){let t=new Set;for(let n of e){let r=[...n].some(i=>i.startsWith("boundVariables/"));for(let i of n)(i!=="boundVariables"||!r)&&t.add(i)}return n=>t.has(n)}function $h(e,t,n,r){if(r("boundVariables"))return;let i={...t.boundVariables},o={...t.variableBindingScales};for(let s of new Set([...Object.keys(t.boundVariables),...Object.keys(e.boundVariables),...Object.keys(e.variableBindingScales)]))r(`boundVariables/${s}`)&&(Object.hasOwn(e.boundVariables,s)?i[s]=e.boundVariables[s]:Reflect.deleteProperty(i,s),e.variableBindingScales[s]===void 0?Reflect.deleteProperty(o,s):o[s]=e.variableBindingScales[s]);n.boundVariables=i,n.variableBindingScales=o}function Xh(e,t,n){return n(t)||t in e.boundVariables&&(n("boundVariables")||n(`boundVariables/${t}`))}function Cs(e,t){let n=t/e.componentScale;if(!Number.isFinite(n)||n<=0)throw new Error("Invalid component coordinate scale");return n===1?e:{...e,...Wi(e,n,!0),...Hh(e,n)}}function _E(e,t,n,{compParent:r,instParent:i,factor:o,skip:s}){let a=i.layoutMode!=="NONE"&&n.layoutPositioning!=="ABSOLUTE",l=a?n:ME(n,r,i,o);for(let u of xs){if(u==="boundVariables"||a&&(u==="x"||u==="y")||s(u))continue;let c=vE[u];if(c&&s(c))continue;let f=DE.has(u)?l:n;lt(t[u],f[u])||Ns(e,f,u)}LE(e,t,n),cE(e,t)}function Kh(e,t,n){let r=Object.fromEntries(Object.entries(n).filter(([i,o])=>!lt(t[i],o)));Object.keys(r).length&&e.updateNode(t.id,r)}function Yh(e,t,n,r,i="deep"){let o=t.componentScale*r.componentScale/n.componentScale;return e.createNode(t.type,r.id,{...kr(Cs(t,o),t.id,i),componentScale:o})}function Gr(e,t,n,r="deep"){if(t===n||e.isDescendant(n,t))return;let i=e.nodes.get(t),o=e.nodes.get(n);if(!(!i||!o))for(let s of i.childIds){let a=e.nodes.get(s);if(!a)continue;let l=Yh(e,a,i,o,r);a.childIds.length>0&&Gr(e,s,l.id,r)}}function qh(e,t){let n=[],r=t.parentId?e.nodes.get(t.parentId):void 0;for(;r;)r.type==="INSTANCE"&&n.push(new Set(r.instanceOverrides.descendants.get(t.id)?.keys())),r=r.parentId?e.nodes.get(r.parentId):void 0;return n}var Jh={VISIBLE:"visible",TEXT:"text",INSTANCE_SWAP:"componentId"},VE=16;function FE(e,t,n){let r=t.componentId?e.nodes.get(t.componentId):void 0;for(let s=0;r?.type==="INSTANCE"&&s<VE;s++)r=r.componentId?e.nodes.get(r.componentId):void 0;let i=r?.parentId?e.nodes.get(r.parentId):void 0,o=i?.type==="COMPONENT_SET"?i:void 0;return[r,o].flatMap(s=>s?.componentPropertyDefinitions??[]).some(s=>s.id===n)}function Ju(e,t,n){let r=t;for(;r;){if(r.type==="INSTANCE"){if(Object.hasOwn(r.componentPropertyAssignments,n))return r.componentPropertyAssignments[n];if(FE(e,r,n))return}r=r.parentId?e.nodes.get(r.parentId):void 0}}function GE(e,t,n){return Ju(e,t,n)!==void 0}function Zh(e,t){for(let n of t.componentPropertyReferences){let r=Jh[n.field];if(!r)continue;let i=Ju(e,t,n.propertyId);i!==void 0&&(r==="visible"?e.updateNode(t.id,{visible:i==="true"}):r==="text"?e.updateNode(t.id,{text:i}):r==="componentId"&&t.type==="INSTANCE"&&e.nodes.has(i)&&e.swapInstanceComponent(t.id,i))}for(let n of e.getChildren(t.id))Zh(e,n)}function BE(e,t,n){let r=new Set;for(let i of n.componentPropertyReferences){let o=Jh[i.field];o&&GE(e,t,i.propertyId)&&r.add(o)}return r}function UE(e,t,n){let r={};for(let i of n.componentPropertyReferences){let o=Ju(e,t,i.propertyId);o!==void 0&&(i.field==="TEXT"&&t.type==="TEXT"?r.text=o:i.field==="VISIBLE"&&(r.visible=o==="true"))}return r}function zE(e,t,n){let r=qh(e,t);return r.push(new Set(n.descendants.get(t.id)?.keys())),jh(r)}function HE(e,t,n,r){n.type==="INSTANCE"?Pe(e,t,n.id,"sourceComponentId",r):n.componentId=r}function WE(e,t,n,r,i,o,s){let a=new Map,l=new Map,u=new Map;for(let c of t.childIds){if(o.has(c))continue;let f=e.nodes.get(c);f&&u.set(f.type,(u.get(f.type)??0)+1)}for(let c of n.childIds){let f=e.nodes.get(c);if(!f||s.has(f.id))continue;l.set(f.type,(l.get(f.type)??0)+1);let m=a.get(f.type);m||(m=new Map,a.set(f.type,m));let I=m.get(f.name);I?I.push(f):m.set(f.name,[f])}for(let c of t.childIds){if(o.has(c))continue;let f=e.nodes.get(c);if(!f)continue;let m=a.get(f.type),I=l.get(f.type)??0;if(I>(u.get(f.type)??0))continue;let y=m?.get(f.name)?.shift();y&&(l.set(f.type,I-1),o.set(c,y),s.add(y.id),HE(i,r,y,c))}}function jE(e,t,n,r,i){let o=new Map;for(let a=0;a<r.length;a++)o.set(r[a],a);let s=new Map;for(let a=0;a<t.childIds.length;a++){let l=t.childIds[a],u=e.nodes.get(l),c=u?wt(i,n,u.id,"sourceComponentId"):void 0,f=typeof c=="string"?c:u?.componentId,m=f?o.get(f):void 0;s.set(l,m??r.length+a)}t.childIds.toSorted((a,l)=>(s.get(a)??0)-(s.get(l)??0)).forEach((a,l)=>{t.childIds[l]!==a&&e.insertChildAt(a,n,l)})}function $E(e,t,n){return t===n||e.isDescendant(n,t)}function XE(e,t,n,r,i,o,s){for(let a of t.childIds){let l=e.nodes.get(a);if(!l)continue;let u=wt(r,n,l.id,"sourceComponentId"),c=typeof u=="string"?u:l.componentId;c&&i.has(c)&&(o.set(c,l),s.add(l.id))}}function KE(e,t,n,r,i,o){for(let s of r.values())o.matched.add(s.id);for(let s of t.childIds){if(r.has(s))continue;let a=pE(e,o,s,n.id)??hE(e,o,s,n.id);if(a){e.insertChildAt(a.id,n.id,n.childIds.length),r.set(s,a),i.add(a.id),o.matched.add(a.id);continue}let l=e.nodes.get(s);if(!l)continue;let u=Yh(e,l,t,n);l.childIds.length>0&&!_h(e,o,s)&&Gr(e,s,u.id),Zh(e,u),r.set(s,u),i.add(u.id),o.matched.add(u.id)}for(let s of n.childIds)i.has(s)||o.leftovers.add(s)}function Qh(e,t,n,r,i=wh(n,r)){if($E(e,t,n))return;let o=e.nodes.get(t),s=e.nodes.get(n);if(!o||!s)return;let a=new Map,l=new Set;XE(e,s,n,r,new Set(o.childIds),a,l),WE(e,o,s,n,r,a,l),KE(e,o,s,a,l,i);for(let u of o.childIds){let c=e.nodes.get(u),f=a.get(u);if(!c||!f)continue;let m=zE(e,f,r),I=BE(e,f,c),y=c.componentScale*s.componentScale/o.componentScale,g=Cs(c,y),S={componentScale:y,componentPropertyReferences:structuredClone(c.componentPropertyReferences)};$h(f,g,S,m),_E(S,f,g,{compParent:o,instParent:s,factor:y/c.componentScale,skip:A=>I.has(A)||Xh(f,A,m)}),Object.assign(S,UE(e,f,c)),Oh(e,S,f,g),Kh(e,f,S),c.childIds.length>0&&!ki(r,n,f.id,"componentId")&&!Rn(e,f,St(c))&&Qh(e,u,f.id,r,i)}jE(e,s,n,o.childIds,r)}function eg(e){let t={};for(let n of zi)Ns(t,e,n);return t}function tg(e,t,n,r={}){let i=e.nodes.get(t);if(i?.type!=="COMPONENT"||!Hu(e,t,n))return null;let o={...eg(i),name:i.name},s=e.createNode("INSTANCE",n,{...o,...r,componentId:t});return Gr(e,i.id,s.id),s}function ng(e,t,n,r="deep"){let i=e.nodes.get(t),o=e.nodes.get(n);!i||!o||i.type!=="INSTANCE"||Gr(e,n,t,r)}function YE(e,t,n){let r=t.parentId?Dn(e,t.parentId):void 0;r&&(typeof wt(r.instanceOverrides,r.id,t.id,"sourceComponentId")!="string"&&t.componentId&&Pe(r.instanceOverrides,r.id,t.id,"sourceComponentId",t.componentId),Pe(r.instanceOverrides,r.id,t.id,"componentId",n),e.updateNode(r.id,{instanceOverrides:r.instanceOverrides}))}function rg(e,t,n,{keepName:r=!1}={}){let i=e.nodes.get(t),o=e.nodes.get(n);if(!i||o?.type!=="COMPONENT"||i.type!=="INSTANCE"||i.parentId&&!Hu(e,n,i.parentId))return;let s=i.componentId?e.nodes.get(i.componentId):void 0;YE(e,i,n);let a={componentId:n},l=Cs(o,i.componentScale);for(let f of zi)ki(i.instanceOverrides,i.id,i.id,f)||Ns(a,l,f);!r&&(!s||i.name===s.name)&&(a.name=o.name);let u=Array.from(i.childIds),c=Mh(e,i);for(let f of u)e.deleteNode(f);e.updateNode(t,a),Gr(e,n,t),Ph(e,i,c)}var Ah=new WeakMap;function Zu(e,t){sg(e,t,Qu(e,t))}function ig(e,t){Vh(e,()=>{for(let n of t)Zu(e,n)})}function og(e,t){let n=e.nodes.get(t);n?.type!=="INSTANCE"||!n.componentId||sg(e,n.componentId,[n])}function sg(e,t,n){let r=e.nodes.get(t);if(r?.type!=="COMPONENT")return;let i=Ah.get(e);if(i||(i=new Set,Ah.set(e,i)),!i.has(t)){i.add(t);try{Vh(e,o=>{for(let s of n){let a=qh(e,s);a.push(new Set(s.instanceOverrides.self.keys()));let l=jh(a),u=Cs(r,s.componentScale),c={};$h(s,u,c,l);for(let m of zi)m!=="boundVariables"&&(Xh(s,m,l)||Ns(c,u,m));Oh(e,c,s,u),Kh(e,s,c);let f=wh(s.id,s.instanceOverrides);Qh(e,r.id,s.id,s.instanceOverrides,f),gE(e,f,o)}})}finally{i.delete(t)}}}function ag(e,t){let n=e.nodes.get(t);n?.type==="INSTANCE"&&(n.componentId&&e.instanceIndex.get(n.componentId)?.delete(t),n.type="FRAME",n.componentId=null,Du(n.instanceOverrides))}function lg(e,t){let n=e.nodes.get(t);if(n?.componentId)return e.nodes.get(n.componentId)}function Qu(e,t){let n=e.instanceIndex.get(t);if(!n)return[];let r=[];for(let i of n){let o=e.nodes.get(i);o&&r.push(o)}return r}function Dn(e,t){let n=e.nodes.get(t);for(;n;){if(n.type==="INSTANCE")return n;n=n.parentId?e.nodes.get(n.parentId):void 0}}function Os(e,t,n){let r=Dn(e,t);return r?ki(r.instanceOverrides,r.id,t,n):!1}function Rs(e,t,n){let r=Dn(e,t);if(!r)return;let i=[...n].filter(o=>_r.includes(o));if(i.length!==0){for(let o of i)Pe(r.instanceOverrides,r.id,t,o);e.updateNode(r.id,{instanceOverrides:r.instanceOverrides})}}var ug=["x","y","rotation","flipX","flipY"],cg=["width","height"];var fg=()=>[1,0,0,0,1,0,0,0,1],qE=(e,t)=>[e[0]*t[0]+e[1]*t[3]+e[2]*t[6],e[0]*t[1]+e[1]*t[4]+e[2]*t[7],e[0]*t[2]+e[1]*t[5]+e[2]*t[8],e[3]*t[0]+e[4]*t[3]+e[5]*t[6],e[3]*t[1]+e[4]*t[4]+e[5]*t[7],e[3]*t[2]+e[4]*t[5]+e[5]*t[8],e[6]*t[0]+e[7]*t[3]+e[8]*t[6],e[6]*t[1]+e[7]*t[4]+e[8]*t[7],e[6]*t[2]+e[7]*t[5]+e[8]*t[8]],JE=(...e)=>{if(e.length===0)return fg();let t=e[0].slice();for(let n=1;n<e.length;n++)t=qE(t,e[n]);return t},ZE=(e,t)=>[1,0,e,0,1,t,0,0,1],QE=(e,t=0,n=0)=>{let r=Math.sin(e),i=Math.cos(e);return[i,-r,r*n+(1-i)*t,r,i,-r*t+(1-i)*n,0,0,1]},ex=(e,t,n=0,r=0)=>[e,0,n-e*n,0,t,r-t*r,0,0,1],tx=e=>{let t=e[0]*e[4]*e[8]+e[1]*e[5]*e[6]+e[2]*e[3]*e[7]-e[2]*e[4]*e[6]-e[1]*e[3]*e[8]-e[0]*e[5]*e[7];return t?[(e[4]*e[8]-e[5]*e[7])/t,(e[2]*e[7]-e[1]*e[8])/t,(e[1]*e[5]-e[2]*e[4])/t,(e[5]*e[6]-e[3]*e[8])/t,(e[0]*e[8]-e[2]*e[6])/t,(e[2]*e[3]-e[0]*e[5])/t,(e[3]*e[7]-e[4]*e[6])/t,(e[1]*e[6]-e[0]*e[7])/t,(e[0]*e[4]-e[1]*e[3])/t]:null},dg=(e,t)=>{if(t.length%2)throw new Error("mapPoints requires even length [x,y,...].");let n=t.slice();for(let r=0;r<n.length;r+=2){let i=n[r],o=n[r+1],s=e[6]*i+e[7]*o+e[8],a=e[0]*i+e[1]*o+e[2],l=e[3]*i+e[4]*o+e[5];n[r]=a/s,n[r+1]=l/s}return n},nx=(e,t)=>{let n=dg(e,[t.x,t.y]);return{x:n[0],y:n[1]}},Je={identity:fg,multiply:JE,translated:ZE,rotated:QE,scaled:ex,invert:tx,mapPoints:dg,mapPoint:nx};function Ds(e,t){let n=[],r=e;for(;r&&(n.unshift(r),!!r.parentId);)r=t.getNode(r.parentId);let i=Je.identity();for(let o of n){let s=Ms(o);i=Je.multiply(i,s)}return i}function pg(e,t){return!e||e.id===t.rootId?Je.identity():Ds(e,t)}function mg(e,t){let n=Ds(e,t),r=Je.mapPoints(n,[0,0]);return{x:r[0],y:r[1]}}function rx(e){return e.type==="LINE"?{x:0,y:0}:{x:e.width/2,y:e.height/2}}function Ms(e,t=e){let n=Je.translated(t.x,t.y);if((e.flipX||e.flipY)&&(n=Je.multiply(n,Je.scaled(e.flipX?-1:1,e.flipY?-1:1,e.width/2,e.height/2))),e.rotation){let r=rx(e);n=Je.multiply(n,Je.rotated(e.rotation*Math.PI/180,r.x,r.y))}return n}function hg(e,t,n){let r=Je.invert(n);if(!r)return null;let i=Je.multiply(r,t),[o,s,,a,l]=i,u=e.flipX?-1:1,c=o*l-s*a<0?-u:u,f=Math.atan2(c*a,u*o)*180/Math.PI;Math.abs(f)<1e-9&&(f=0);let m={rotation:f,flipX:u<0,flipY:c<0},I=Ms({...e,...m},{x:0,y:0});return{...m,x:i[2]-I[2],y:i[5]-I[5]}}function ec(e){return e[0]===1&&e[1]===0&&e[3]===0&&e[4]===1}function tc(e){let t={},n=Object.keys(e);for(let r=0;r<n.length;r++){let i=n[r],o=e[i];t[o]=i}return t}function nc(e,t){let n={},r=Object.keys(e);for(let i=0;i<r.length;i++){let o=r[i],s=e[o];n[o]=t(s,o,e)}return n}function bt(e,t){let n={...e};for(let r=0;r<t.length;r++){let i=t[r];delete n[i]}return n}function Ps(e,t){let n={},r=Object.keys(e);for(let i=0;i<r.length;i++){let o=r[i],s=o,a=e[s];t(a,o)||(n[s]=a)}return n}function rc(e,t,n){let r=e[t].length,i=Object.keys(e.boundVariables).filter(o=>{if(o===t)return!0;if(!o.startsWith(`${t}/`))return!1;let s=Number.parseInt(o.split("/")[1]??"",10);return Number.isNaN(s)||s<0||s>=r});i.length!==0&&(e.boundVariables=bt(e.boundVariables,i),n.boundVariables={...e.boundVariables})}var gg=()=>({emit(e,...t){for(let n=this.events[e]||[],r=0,i=n.length;r<i;r++)n[r](...t)},events:{},on(e,t){var n;return((n=this.events)[e]||(n[e]=[])).push(t),()=>{this.events[e]=this.events[e]?.filter(r=>t!==r)}}});var ix=class extends AggregateError{constructor(t){super(t,"Committed graph event delivery failed");le(this,"committed",!0);this.name="CommittedGraphEventError"}},yg=class{constructor(){le(this,"delegate",gg());le(this,"buffers",[])}get events(){return this.delegate.events}set events(e){this.delegate.events=e}on(e,t){return this.delegate.on(e,t)}emit(e,...t){let n=this.buffers.at(-1);n?n.push(()=>this.delegate.emit(e,...t)):this.delegate.emit(e,...t)}batch(e){let t=[];this.buffers.push(t);let n;try{n=e()}catch(i){throw this.buffers.pop(),i}this.buffers.pop();let r=this.buffers.at(-1);if(r)r.push(...t);else{let i=[];for(let o of t)try{o()}catch(s){i.push(s)}if(i.length)throw new ix(i)}return n}};function vg(e,t){let n=[t.created?e.on("node:created",t.created):null,t.updated?e.on("node:updated",t.updated):null,t.previewUpdated?e.on("node:previewUpdated",t.previewUpdated):null,t.deleted?e.on("node:deleted",t.deleted):null,t.reparented?e.on("node:reparented",t.reparented):null,t.reordered?e.on("node:reordered",t.reordered):null].filter(r=>!!r);return()=>{for(let r of n)r()}}var ox=new Set(["CANVAS","FRAME","GROUP","SECTION","COMPONENT","COMPONENT_SET","INSTANCE"]),sx=new Set(["COMPONENT","INSTANCE"]);function Tg(e){return e.fills.some(t=>t.visible)||e.strokes.some(t=>t.visible)}function Sg(e,t){let n=t.parentId?e.nodes.get(t.parentId):void 0;return n?.type==="CANVAS"||n?.type==="SECTION"}function ws(e,t){return t.type==="FRAME"&&t.layoutMode!=="NONE"&&Sg(e,t)}function bg(e,t,n){let r=n.get(e.id);if(r!==void 0)return r;let i=e.parentId?t.getNode(e.parentId):void 0,o=e.rotation!==0||e.flipX||e.flipY||(i?bg(i,t,n):!1);return n.set(e.id,o),o}function Xt(e,t,n,r,i,o=0){if(!bg(n,r,i)){let c=r.getAbsolutePosition(n.id);return e>=c.x-o&&e<=c.x+n.width+o&&t>=c.y-o&&t<=c.y+n.height+o}let s=Ds(n,r),a=Je.invert(s);if(!a)return!1;let[l,u]=Je.mapPoints(a,[e,t]);return l>=-o&&l<=n.width+o&&u>=-o&&u<=n.height+o}function ax(e,t,n,r,i,o,s,a){return Xt(t,n,r,e,s)&&(jn(e,t,n,i,o,s,a)||Tg(r))?r:null}function lx(e,t,n,r,i,o,s,a){if(r.type==="GROUP"){if(!Xt(t,n,r,e,s,a))return null;let u=jn(e,t,n,i,o,s,a);return u?o?u:r:Xt(t,n,r,e,s)?r:null}let l=jn(e,t,n,i,o,s,a);return l?r.locked?r:l:Xt(t,n,r,e,s)&&(Tg(r)||ws(e,r))?r:null}function jn(e,t,n,r,i=!1,o=new Map,s=0){let a=e.nodes.get(r);if(!a||a.clipsContent&&!Xt(t,n,a,e,o))return null;for(let l=a.childIds.length-1;l>=0;l--){let u=a.childIds[l],c=e.nodes.get(u);if(!(!c||c.internalOnly||!c.visible)){if(ox.has(c.type)){if(sx.has(c.type)&&!i){let m=ax(e,t,n,c,u,i,o,s);if(m)return m;continue}let f=lx(e,t,n,c,u,i,o,s);if(f)return f;continue}if(Xt(t,n,c,e,o,s))return c}}return null}function Eg(e,t,n,r){return jn(e,t,n,r??e.rootId,!1)}function xg(e,t,n,r,i=0){return jn(e,t,n,r??e.rootId,!0,new Map,i)}function ji(e,t){return t.type==="COMPONENT_SET"?!0:t.childIds.length===0?!1:t.type==="SECTION"?!0:t.type==="FRAME"&&Sg(e,t)}function Ig(e,t,n,r){let i=new Map;for(let o=t.childIds.length-1;o>=0;o--){let s=e.nodes.get(t.childIds[o]);if(!(!s||s.internalOnly||!s.visible||s.type!=="FRAME")&&!(ji(e,s)&&!ws(e,s))&&Xt(n,r,s,e,i))return s}return null}function ux(e,t,n){let r=new Set;for(let i of t){let o=e.nodes.get(i);o&&o.childIds.length>0&&o.type!=="GROUP"&&o.type!=="BOOLEAN_OPERATION"&&r.add(i);let s=o?.parentId;for(;s&&s!==n&&!r.has(s);)r.add(s),s=e.nodes.get(s)?.parentId}return r}function Ag(e,t,n,r,i,o=0){let s=jn(e,t,n,r,!0,new Map,o);if(!s){let f=e.nodes.get(r);return f?Ig(e,f,t,n):null}let a=[];for(let f=s;f&&f.id!==r;)a.unshift(f),f=f.parentId?e.nodes.get(f.parentId):void 0;let l=ux(e,i,r);for(let f of a)if(f.locked||!l.has(f.id)&&!ji(e,f))return f;let u=a.at(-1);if(!u)return null;let c=Ig(e,u,t,n);return c||(ws(e,u)||l.has(u.id)&&!ji(e,u)?u:null)}function Ng(e,t){let n=e.nodes.get(t);return n!==void 0&&ji(e,n)}function Cg(e,t,n,r){let i=jn(e,t,n,r,!0);for(let o=i??void 0;o&&o.id!==r;){if(!ji(e,o)||ws(e,o))return null;o=o.parentId?e.nodes.get(o.parentId):void 0}return i}function Og(e,t,n,r){let i=e.nodes.get(t);return i!==void 0&&Xt(n,r,i,e,new Map)}var cx=new Set(["FRAME","SECTION","COMPONENT","INSTANCE"]),fx=new Set(["FRAME","SECTION","INSTANCE"]);function dx(e){let{componentSetIds:t}=e;return t?{takes:n=>fx.has(n.type)||n.type==="COMPONENT_SET"&&t.has(n.id),passThrough:new Set(["GROUP"])}:{takes:n=>cx.has(n.type),passThrough:new Set(["GROUP","COMPONENT_SET"])}}function Rg(e,t,n,r,i,o,s){if(r.type!=="CANVAS"&&r.clipsContent&&!Xt(t,n,r,e,s))return null;for(let a=r.childIds.length-1;a>=0;a--){let l=r.childIds[a];if(i.has(l))continue;let u=e.nodes.get(l);if(!u||u.internalOnly||!u.visible||u.locked)continue;let c=o.takes(u);if(!c&&!o.passThrough.has(u.type))continue;let f=Rg(e,t,n,u,i,o,s);if(f)return f;if(c&&Xt(t,n,u,e,s))return u}return null}function Dg(e,t,n,r,i,o={}){let s=e.nodes.get(i??e.rootId);return s?Rg(e,t,n,s,r,dx(o),new Map):null}function ic(e){let t=[];for(let n=0;n<e.length;n++){let r=e[n];r&&t.push(r)}return t}function $n(e,t){let n={};for(let r=0;r<e.length;r++){let i=e[r],o=t(i,r,e);Object.hasOwn(n,o)||(n[o]=[]),n[o].push(i)}return n}function oc(e,t){let n=[],r=[];for(let i=0;i<e.length;i++){let o=e[i];t(o,i,e)?n.push(o):r.push(o)}return[n,r]}var px=e=>e/2**32|0,mx=e=>e>>>0;function Mg(e,t,n,r){let i=px(n),o=mx(n);e.setUint32(t,r?o:i,r),e.setUint32(t+4,r?i:o,r)}function Pg(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var sc=e=>e?`"${e}" `:"";function hx(e,t=""){if(typeof e!="number")throw new TypeError(sc(t)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw new RangeError(sc(t)+"expected integer >= 0, got "+e);return e}function ks(e,t,n=""){if(Pg(e)&&(t===void 0||e.length===t))return e;t!==void 0&&hx(t,"length");let r=Pg(e),i=t!==void 0?` of length ${t}`:"",o=r?`length=${e.length}`:`type=${typeof e}`,s=sc(n)+"expected Uint8Array"+i+", got "+o;throw r?new RangeError(s):new TypeError(s)}var gx=(e,t)=>{if(e===null||typeof e!="object"||Array.isArray(e))throw new TypeError((t==="object"?"":`"${t}" `)+"expected object, got type="+typeof e)},wg=(e,t)=>{gx(e,t);let n=Object.getPrototypeOf(e);if(n!==Object.prototype&&n!==null)throw new TypeError(`"${t}" expected plain object`);if(Object.hasOwn(e,"__proto__"))throw new TypeError(`"${t}.__proto__" is not allowed`)};function ac(e,t=!0){if(e.destroyed)throw new Error("hash was destroyed");if(t&&e.finished)throw new Error("digest() was already called")}function kg(e,t){ks(e,void 0,"output");let n=t.outputLen;if(!(e.length>=n))throw new RangeError('"output" expected length >= '+n)}function lc(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function Ls(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function _s(e,t){return e<<t|e>>>32-t>>>0}var yx=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",vx=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,"0"));function Lg(e){if(ks(e),yx)return e.toHex();let t="";for(let n=0;n<e.length;n++)t+=vx[e[n]];return t}function Ix(e,t,n="opts"){return wg(e,"defaults"),t!==void 0&&wg(t,n),Object.assign(Object.create(null),e,t)}function _g(e,t={}){if(typeof e!="function")throw new TypeError('"hashCons" expected function, got type='+typeof e);t=Ix({},t,"info");let n=(i,o)=>e(o).update(i).digest(),r=e(void 0);return n.outputLen=r.outputLen,n.blockLen=r.blockLen,n.canXOF=r.canXOF,n.create=i=>e(i),Object.assign(n,t),Object.freeze(n)}function Vg(e,t,n){return e&t^~e&n}function Fg(e,t,n){return e&t^e&n^t&n}var Vs=class{constructor(t,n,r,i){le(this,"blockLen");le(this,"outputLen");le(this,"canXOF",!1);le(this,"padOffset");le(this,"isLE");le(this,"buffer");le(this,"view");le(this,"finished",!1);le(this,"length",0);le(this,"pos",0);le(this,"destroyed",!1);this.blockLen=t,this.outputLen=n,this.padOffset=r,this.isLE=i,this.buffer=new Uint8Array(t),this.view=Ls(this.buffer)}update(t){ac(this),ks(t);let{view:n,buffer:r,blockLen:i}=this,o=t.length,s=!1;for(let a=0;a<o;){let l=Math.min(i-this.pos,o-a);if(l===i){let u=Ls(t);for(;i<=o-a;a+=i)this.process(u,a);s=!0;continue}r.set(a===0&&l===o?t:t.subarray(a,a+l),this.pos),this.pos+=l,a+=l,this.pos===i&&(this.process(n,0),this.pos=0,s=!0)}return this.length+=t.length,s&&this.roundClean(),this}digestInto(t){ac(this),kg(t,this),this.finished=!0;let{buffer:n,view:r,blockLen:i,isLE:o}=this,{pos:s}=this;n[s++]=128,n.fill(0,s),this.padOffset>i-s&&(this.process(r,0),n.fill(0)),Mg(r,i-8,this.length*8,o),this.process(r,0),this.roundClean();let a=t===n?r:Ls(t),l=this.outputLen,u=l/4,c=this.get();if(l%4||u>c.length)throw new Error("invalid outputLen");for(let f=0;f<u;f++)a.setUint32(4*f,c[f],o)}digest(){let{buffer:t,outputLen:n}=this;this.digestInto(t);let r=t.slice(0,n);return this.destroy(),r}_cloneIntoMeta(t){let{buffer:n,length:r,finished:i,destroyed:o,pos:s}=this;return t.destroyed=o,t.finished=i,t.length=r,t.pos=s,s&&t.buffer.set(n),t}clone(){return this._cloneInto()}};var $i=Uint32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]),Mn=new Uint32Array(80),uc=class extends Vs{constructor(){super(64,20,8,!1);le(this,"A",$i[0]|0);le(this,"B",$i[1]|0);le(this,"C",$i[2]|0);le(this,"D",$i[3]|0);le(this,"E",$i[4]|0)}get(){let{A:n,B:r,C:i,D:o,E:s}=this;return[n,r,i,o,s]}set(n,r,i,o,s){this.A=n|0,this.B=r|0,this.C=i|0,this.D=o|0,this.E=s|0}_cloneInto(n){return(n||(n=new this.constructor)).set(...this.get()),this._cloneIntoMeta(n)}process(n,r){for(let u=0;u<16;u++,r+=4)Mn[u]=n.getUint32(r,!1);for(let u=16;u<80;u++)Mn[u]=_s(Mn[u-3]^Mn[u-8]^Mn[u-14]^Mn[u-16],1);let{A:i,B:o,C:s,D:a,E:l}=this;for(let u=0;u<80;u++){let c,f;u<20?(c=Vg(o,s,a),f=1518500249):u<40?(c=o^s^a,f=1859775393):u<60?(c=Fg(o,s,a),f=2400959708):(c=o^s^a,f=3395469782);let m=_s(i,5)+c+l+f+Mn[u]|0;l=a,a=s,s=_s(o,30),o=i,i=m}i=i+this.A|0,o=o+this.B|0,s=s+this.C|0,a=a+this.D|0,l=l+this.E|0,this.set(i,o,s,a,l)}roundClean(){lc(Mn)}destroy(){this.destroyed=!0,this.set(0,0,0,0,0),lc(this.buffer)}},Gg=_g(()=>new uc);function cc(e,t){let n=t,r=t;for(;r&&!(r.type==="COMPONENT"||r.type==="COMPONENT_SET");)r.type==="INSTANCE"&&(n=r),r=r.parentId?e.getNode(r.parentId):void 0;return n}function jg(e,t,n){if(!ln(n))return;let r=cc(e,t);t.variableBindingScales={...t.variableBindingScales,[n]:r.variableAssignmentScales[n]??1}}function fc(e,t,n="active"){let r={};for(let[i,o]of Object.entries(t.boundVariables)){if(!As.has(i)||(i==="width"||i==="height")&&Os(e,t.id,i))continue;let s=e.resolveNumberVariableForNode(t.id,o,n);if(s===void 0||!Number.isFinite(s))continue;let a=s*(t.variableBindingScales[i]??1);if(!Number.isFinite(a))continue;let l=i==="opacity"?Math.max(0,Math.min(1,a)):a;t[i]!==l&&Object.assign(r,{[i]:l})}return r}function Fs(e){if(typeof e=="string")return e;if(typeof e=="boolean")return String(e);if(typeof e=="number"&&Number.isFinite(e))return xx(e)}var Sx=-2147483648,bx=2147483647,Ex=1e-6;function xx(e){let t=Math.round(e);if(Math.abs(e-t)<Ex)return String(Math.min(bx,Math.max(Sx,t))||0);let n=Math.abs(e)*100,r=Math.floor(n),i=n-r===.5?r+r%2:Math.round(n);return`${e<0?"-":""}${Math.floor(i/100)}.${String(i%100).padStart(2,"0")}`}function dc(e,t,n="active"){let r={},i=a=>{let l=t.boundVariables[a];if(!(!l||Os(e,t.id,a)))return e.resolveVariableForNode(t.id,l,n)},o=t.type==="TEXT"?Fs(i("text")):void 0;o!==void 0&&o!==t.text&&(r.text=o);let s=i("visible");return typeof s=="boolean"&&s!==t.visible&&(r.visible=s),r}var Ax=["fontSize","fontWeight","letterSpacing","lineHeight"];function pc(e,t,n="active"){let r=t.styleRuns.map(i=>{let o=i.style.boundVariables;if(!o)return i;let s=i.style;for(let a of Ax){let l=o[a];if(!l)continue;let u=e.resolveNumberVariableForNode(t.id,l,n);u===void 0||!Number.isFinite(u)||s[a]===u||(s={...s,[a]:u})}return s===i.style?i:{...i,style:s}});return r.some((i,o)=>i!==t.styleRuns[o])?{styleRuns:r}:{}}function Bg(e,t){e.color={...t,a:1},e.opacity=t.a}function Xi(e,t,n="active"){let r={};for(let i in t.boundVariables){if(!i.endsWith("/color"))continue;let o=/^(fills|strokes)\/(\d+)\/color$/.exec(i);if(!o)continue;let s=e.resolveColorVariableForNode(t.id,t.boundVariables[i],n),a=Number(o[2]);if(s)if(o[1]==="fills"){if(!t.fills[a])continue;r.fills??(r.fills=Pt(t.fills)),Bg(r.fills[a],s)}else{if(!t.strokes[a])continue;r.strokes??(r.strokes=Wn(t.strokes)),Bg(r.strokes[a],s)}}return r}function $g(e,t){e.variables.set(t.id,t);let n=e.variableCollections.get(t.collectionId);n&&!n.variableIds.includes(t.id)&&n.variableIds.push(t.id)}function Xg(e,t){let n=e.variables.get(t);if(!n)return;e.variables.delete(t);let r=e.variableCollections.get(n.collectionId);r&&(r.variableIds=r.variableIds.filter(i=>i!==t));for(let i of e.nodes.values())Object.values(i.boundVariables).includes(t)&&(e.willChangeNode(i),i.boundVariables=Ps(i.boundVariables,o=>o===t),i.variableBindingScales=Ps(i.variableBindingScales,(o,s)=>!(s in i.boundVariables)),e.emitter.emit("node:updated",i.id,{boundVariables:{...i.boundVariables},variableBindingScales:{...i.variableBindingScales}}),hc(e,i.id))}function Kg(e,t){e.variableCollections.set(t.id,t),e.activeMode.has(t.id)||e.activeMode.set(t.id,t.defaultModeId)}function Nx(e,t){return t!==void 0?t:e==="COLOR"?{...An}:e==="FLOAT"?0:e==="BOOLEAN"?!1:""}function Cx(e,t,n,r,i,o){let s=e.variableCollections.get(i);if(!s)throw new Error(`Collection "${i}" not found`);let a=t(),l=Nx(r,o),u={};for(let f of s.modes)u[f.modeId]=structuredClone(l);let c={id:a,name:n,type:r,collectionId:i,valuesByMode:u,description:"",hiddenFromPublishing:!1};return $g(e,c),c}function Ox(e,t,n){let r=t(),i=t(),o={id:r,name:n,modes:[{modeId:i,name:"Mode 1"}],defaultModeId:i,variableIds:[]};return Kg(e,o),o}function Rx(e,t){let n=e.variableCollections.get(t);if(n)for(let r of Array.from(n.variableIds))Xg(e,r);e.variableCollections.delete(t),e.activeMode.delete(t)}function mc(e,t){let n=e.activeMode.get(t);return n||(e.variableCollections.get(t)?.defaultModeId??"")}function Gs(e,t,n,r="active"){let i=e.nodes.get(t);for(;i;){let o=i.variableModes[n];if(o)return o;i=i.parentId?e.nodes.get(i.parentId):void 0}return r==="default"?e.variableCollections.get(n)?.defaultModeId??"":mc(e,n)}function Dx(e,t,n){e.activeMode.set(t,n)}function Yg(e,t,n,r,i){let o=e.variableCollections.get(t);if(!o)return;o.modes.push({modeId:n,name:r});let s=i??o.defaultModeId;for(let a of o.variableIds){let l=e.variables.get(a);l&&(l.valuesByMode[n]=structuredClone(l.valuesByMode[s]??Object.values(l.valuesByMode)[0]))}}function Mx(e,t,n,r,i){if(!e.variableCollections.has(n))return;let o=t();return Yg(e,n,o,r,i),o}function Px(e,t,n){let r=e.variableCollections.get(t);if(!(!r||r.modes.length<=1)){r.modes=r.modes.filter(i=>i.modeId!==n),r.defaultModeId===n&&(r.defaultModeId=r.modes[0].modeId);for(let i of r.variableIds){let o=e.variables.get(i);o&&(o.valuesByMode=bt(o.valuesByMode,[n]))}e.activeMode.get(t)===n&&e.activeMode.set(t,r.defaultModeId)}}function wx(e,t,n,r){let i=e.variableCollections.get(t);if(!i)return;let o=i.modes.find(s=>s.modeId===n);o&&(o.name=r)}function kx(e,t,n){let r=e.variableCollections.get(t);r&&r.modes.some(i=>i.modeId===n)&&(r.defaultModeId=n,r.modes=qg(r))}function qg(e){let[t,n]=oc(e.modes,r=>r.modeId===e.defaultModeId);return[...t,...n]}function Xn(e,t,n,r){if(r?.has(t))return;let i=e.variables.get(t);if(!i)return;let o=e.variableCollections.get(i.collectionId),s=n??mc(e,i.collectionId),a=o?.defaultModeId,l=Object.hasOwn(i.valuesByMode,s)?i.valuesByMode[s]:void 0;if(l===void 0&&a&&Object.hasOwn(i.valuesByMode,a)&&(l=i.valuesByMode[a]),l??(l=Object.values(i.valuesByMode)[0]),l&&typeof l=="object"&&"aliasId"in l){let u=r??new Set;return u.add(t),Xn(e,l.aliasId,s,u)}return l}function Lx(e,t){let n=Xn(e,t);if(n&&typeof n=="object"&&"r"in n)return n}function _x(e,t){let n=Xn(e,t);return typeof n=="number"?n:void 0}function Vx(e,t,n,r="active"){let i=e.variables.get(n);if(!i)return;let o=Xn(e,n,Gs(e,t,i.collectionId,r));if(o&&typeof o=="object"&&"r"in o)return o}function Fx(e,t,n,r="active"){let i=e.variables.get(n);if(!i)return;let o=Xn(e,n,Gs(e,t,i.collectionId,r));return typeof o=="number"?o:void 0}function Jg(e,t,n,r="active"){let i=e.variables.get(n);if(i)return Xn(e,n,Gs(e,t,i.collectionId,r))}function Gx(e,t,n,r="active"){let i=Jg(e,t,n,r);return typeof i=="string"?i:void 0}function Bx(e,t){let n=e.variableCollections.get(t);return n?n.variableIds.map(r=>e.variables.get(r)).filter(r=>r!==void 0):[]}function Ux(e,t){return[...e.variables.values()].filter(n=>n.type===t)}function zx(e,t,n,r){let i=e.nodes.get(t);if(!i)return;let o=e.variables.get(r);if(!o)throw new Error(`Variable "${r}" not found`);let s=n.match(/^(fills|strokes)\/(\d+)\/color$/);if(s){if(o.type!=="COLOR")throw new Error(`Cannot bind ${o.type} variable to color field "${n}"`);let a=s[1],l=Number.parseInt(s[2],10),u=i[a]?.length??0;if(l>=u)throw new Error(`Index ${l} out of range for ${a} (length ${u})`);let c=s[1];c in i.boundVariables&&(i.boundVariables=bt(i.boundVariables,[c]))}if(ln(n)&&o.type!=="FLOAT")throw new Error(`Cannot bind ${o.type} variable to scalar field "${n}"`);if(Yu.has(n)&&o.type!=="STRING")throw new Error(`Cannot bind ${o.type} variable to string field "${n}"`);if(qu.has(n)&&o.type!=="BOOLEAN")throw new Error(`Cannot bind ${o.type} variable to boolean field "${n}"`);if(!(ln(n)||Yu.has(n)||qu.has(n)||s))throw new Error(`Unknown binding field "${n}"`);e.willChangeNode(i),i.boundVariables={...i.boundVariables,[n]:r},jg(e,i,n),hc(e,t,n),e.emitter.emit("node:updated",t,{boundVariables:{...i.boundVariables},variableBindingScales:{...i.variableBindingScales}})}function Hx(e,t,n){let r=e.nodes.get(t);r&&n in r.boundVariables&&(e.willChangeNode(r),r.boundVariables=bt(r.boundVariables,[n]),r.variableBindingScales=bt(r.variableBindingScales,[n]),hc(e,t,n),e.emitter.emit("node:updated",t,{boundVariables:{...r.boundVariables},variableBindingScales:{...r.variableBindingScales}}))}function hc(e,t,n){let r=e.nodes.get(t);if(!r)return;let i=cc(e,r);if(i.type!=="INSTANCE")return;let o=Dn(e,t);o&&Pe(o.instanceOverrides,o.id,t,"boundVariables"),Pe(i.instanceOverrides,i.id,t,"boundVariables"),n&&Pe(i.instanceOverrides,i.id,t,`boundVariables/${n}`,r.boundVariables[n]??null)}function gc(e,t){return e.map(n=>{let{boundVariables:r,textStyleId:i,fillStyleId:o,hyperlink:s}=n.style,a=s?.type==="NODE"&&t.node!==void 0;if(!r&&!i&&!o&&!a)return n;let l={...n.style};return s?.type==="NODE"&&t.node&&(l.hyperlink={type:"NODE",value:t.node(s.value)}),r&&(l.boundVariables=nc(r,u=>u&&t.variable(u))),i&&(l.textStyleId=t.style(i)),o&&(l.fillStyleId=t.style(o)),{...n,style:l}})}var yc=2147483647;function vc(e){return e===null||e===1/0||(e??0)>=2147483647}function Bs(e){let t=e.count===void 0?e.numSections:e.count;return vc(t)?yc:t??1}var Ug=["DECIMAL","LOWER_ALPHA","LOWER_ROMAN"];function Zg(e){return Ug[(Math.max(1,e)-1)%Ug.length]}function Wx(e){let t="";for(let n=e;n>0;n=Math.floor((n-1)/26))t=String.fromCharCode(97+(n-1)%26)+t;return t}var jx=[[1e3,"m"],[900,"cm"],[500,"d"],[400,"cd"],[100,"c"],[90,"xc"],[50,"l"],[40,"xl"],[10,"x"],[9,"ix"],[5,"v"],[4,"iv"],[1,"i"]];function $x(e){let t=e,n="";for(let[r,i]of jx)for(;t>=r;t-=r)n+=i;return n}function Qg(e,t){return t==="LOWER_ALPHA"?Wx(e):t==="LOWER_ROMAN"?$x(e):String(e)}function Ic(e,t){if(!t.some(o=>o.listType!=="NONE"))return[];let n=[],r=[],i=-1;for(let[o,s]of Vr(e).entries()){let a=Hi(t,o);if(a.listType==="NONE"){r.length=0,i=-1;continue}let l=Math.max(1,a.indentation);r.length=Math.min(r.length,l);let u=r[l-1],c=u?.listType===a.listType,f=c?u.count+1:1;r[l-1]={listType:a.listType,count:f};let m=r.slice(0,l-1).some(y=>y!==void 0);(i===-1||!c&&!m)&&(i=o);let I=a.listType==="UNORDERED"?"\u2022":`${Qg(f,Zg(l))}.`;n.push({...s,paragraph:o,listType:a.listType,level:l,ordinal:f,marker:I,startsList:!c,groupStart:i})}return n}var ey=["fontFamily","fontWeight","italic","fontSize","lineHeight","letterSpacing","textDecoration","textCase","fontFeatures"],Xx=new Set(ey);function ty(e,t){let n={...t};return"fills"in t&&!("fillStyleId"in t)&&e.fillStyleId&&(n.fillStyleId=null),"strokes"in t&&!("strokeStyleId"in t)&&e.strokeStyleId&&(n.strokeStyleId=null),"effects"in t&&!("effectStyleId"in t)&&e.effectStyleId&&(n.effectStyleId=null),"layoutGrids"in t&&!("gridStyleId"in t)&&e.gridStyleId&&(n.gridStyleId=null),Object.keys(t).some(r=>Xx.has(r))&&!("textStyleId"in t)&&e.textStyleId&&(n.textStyleId=null),n}var ny=new Set([...Ui,"textDecoration","fills","width","height"]),ry=new Set(Ui);function iy(e,t){let n={},r=Object.keys(t).filter(o=>!lt(e[o],t[o]));e.textPicture&&r.some(o=>ny.has(o))&&(n.textPicture=null);let i=r.some(o=>ry.has(o))||Gu.some(o=>r.includes(o));return i&&!("derivedLayout"in t)&&(n.derivedLayout=null),e.derivedTextGlyphs&&i&&!t.derivedTextGlyphs&&(e.textPathData&&r.every(o=>o==="width"||o==="height")||(n.derivedTextGlyphs=null,n.textPathData=null)),n}function Kx(e,t){Object.assign(e,iy(e,t))}var Yx=new Set(["x","y","width","height","rotation","flipX","flipY","parentId","childIds","layoutMode","layoutDirection","layoutWrap","primaryAxisSizing","counterAxisSizing","itemSpacing","counterAxisSpacing","paddingTop","paddingRight","paddingBottom","paddingLeft","layoutGrow","layoutAlignSelf","layoutPositioning","minWidth","maxWidth","minHeight","maxHeight","visible","text","fontSize","lineHeight","letterSpacing","styleRuns","textAutoResize"]);function qx(e,t,n,r){let i=e.nodes.get(t);if(!i||(n=Object.fromEntries(Object.entries(n).filter(([,s])=>s!==void 0)),Object.keys(n).every(s=>i[s]===n[s])))return null;Object.keys(n).some(s=>Yx.has(s))&&e.clearAbsPosCache();let o=n;return i.type==="TEXT"&&(o={...iy(i,n),...n}),n.vectorNetwork&&(o={...o,vectorNetwork:Ts(n.vectorNetwork)}),r?.(i,o),e.positionPreviewVersion++,Object.assign(i,o),o}function Jx(e,t){if(t.length===0)return;let n=new Set(e.source.editedFields);for(let r of t)n.add(r);e.source.editedFields=[...n]}var Zx=2;function Qx(){return Zx+Ih(2147483646)}var eA=Qx(),tA=1;function Us(){return`${eA}:${tA++}`}function zg(e){let t={};for(let n of Object.keys(e)){let r=e[n];r!==void 0&&(t[n]=r)}return t}var un,Ki=(un=class{constructor(t=Us){le(this,"idGenerator");le(this,"nodes",new Map);le(this,"images",new Map);le(this,"variables",new Map);le(this,"variableCollections",new Map);le(this,"activeMode",new Map);le(this,"rootId");le(this,"figKiwiVersion",null);le(this,"figSchemaDeflated",null);le(this,"documentColorSpace","srgb");le(this,"enabledLibraries",new Map);le(this,"emitter",new yg);le(this,"absPosCache",new Map);le(this,"previewMutationDepth",0);le(this,"previewObservers",[]);le(this,"changeObservers",new Set);le(this,"sourceMetadataPreservationDepth",0);le(this,"importedStateApplicationDepth",0);le(this,"importedIdGenerator");le(this,"layoutMutationDepth",0);le(this,"derivedLayoutDepth",0);le(this,"positionPreviewVersion",0);le(this,"instanceIndex",new Map);this.idGenerator=t;let n=Pr(this.idGenerator,"FRAME",{name:"Document",width:0,height:0});this.rootId=n.id,this.nodes.set(n.id,n),this.addPage("Page 1")}addPage(t){return this.createNode("CANVAS",this.rootId,{name:t,width:0,height:0})}getPages(t=!1){return this.getChildren(this.rootId).filter(n=>n.type==="CANVAS"&&(t||!n.internalOnly))}getAllNodes(){return this.nodes.values()}getNode(t){return this.nodes.get(t)}onNodeEvents(t){return vg(this.emitter,t)}observeNodeChanges(t){return this.changeObservers.add(t),()=>this.changeObservers.delete(t)}willChangeNode(t){if(t)for(let n of this.changeObservers)n.before(t)}countDescendants(t){let n=this.nodes.get(t);if(!n)return 0;let r=0,i=[...n.childIds];for(;i.length>0;){let o=i.pop();if(o===void 0)break;r++;let s=this.nodes.get(o);if(s)for(let a of s.childIds)i.push(a)}return r}addVariable(t){$g(this,t)}removeVariable(t){Xg(this,t)}addCollection(t){Kg(this,t)}createVariable(t,n,r,i){return Cx(this,()=>this.generateEntityId(),t,n,r,i)}createCollection(t){let n=new Set;return Ox(this,()=>this.generateEntityId(n),t)}createMode(t,n,r){return Mx(this,()=>this.generateEntityId(),t,n,r)}removeCollection(t){Rx(this,t)}getActiveModeId(t){return mc(this,t)}getNodeVariableModeId(t,n){return Gs(this,t,n)}setActiveMode(t,n){Dx(this,t,n)}addMode(t,n,r,i){Yg(this,t,n,r,i)}removeMode(t,n){Px(this,t,n)}renameMode(t,n,r){wx(this,t,n,r)}setDefaultMode(t,n){kx(this,t,n)}resolveVariable(t,n,r){return Xn(this,t,n,r)}resolveColorVariable(t){return Lx(this,t)}resolveNumberVariable(t){return _x(this,t)}resolveColorVariableForNode(t,n,r){return Vx(this,t,n,r)}resolveNumberVariableForNode(t,n,r){return Fx(this,t,n,r)}resolveVariableForNode(t,n,r){return Jg(this,t,n,r)}resolveStringVariableForNode(t,n,r){return Gx(this,t,n,r)}getVariablesForCollection(t){return Bx(this,t)}getVariablesByType(t){return Ux(this,t)}bindVariable(t,n,r){zx(this,t,n,r)}unbindVariable(t,n){Hx(this,t,n)}getChildren(t){let n=this.nodes.get(t);return n?n.childIds.map(r=>this.nodes.get(r)).filter(r=>r!==void 0):[]}isContainer(t){let n=this.nodes.get(t);return n?Pu.has(n.type):!1}isDescendant(t,n){return this.closest(t,r=>r.id===n)!==void 0}closest(t,n){let r=this.nodes.get(t);for(let i=0;r&&i<this.nodes.size;i++){if(n(r))return r;r=r.parentId?this.nodes.get(r.parentId):void 0}}pageOf(t){return this.closest(t,n=>n.type==="CANVAS")?.id??null}clearAbsPosCache(){this.absPosCache.clear()}getAbsolutePosition(t){let n=this.absPosCache.get(t);if(n)return n;let r=this.getNode(t);if(!r)return{x:0,y:0};let i=mg(r,this);return this.absPosCache.set(t,i),i}getAbsoluteBounds(t){let n=this.getAbsolutePosition(t),r=this.nodes.get(t);return{x:n.x,y:n.y,width:r?.width??0,height:r?.height??0}}generateEntityId(t){let n=1/0;for(let r=0;r<n;r++){let i=(this.importedIdGenerator??this.idGenerator)();if(this.isEntityIdTaken(i)||t?.has(i)){n===1/0&&(n=this.entityIdCount()+(t?.size??0)+1);continue}return t?.add(i),i}throw new Error("The ID generator only returned IDs that are in use")}entityIdCount(){let t=this.nodes.size+this.variables.size+this.variableCollections.size;for(let n of this.variableCollections.values())t+=n.modes.length;return t}isEntityIdTaken(t){if(this.nodes.has(t)||this.variables.has(t)||this.variableCollections.has(t))return!0;for(let n of this.variableCollections.values())for(let r of n.modes)if(r.modeId===t)return!0;return!1}registerNode(t,n){t.parentId=n,this.nodes.set(t.id,t);for(let r of this.changeObservers)r.created(t);if(t.type==="INSTANCE"&&t.componentId){let r=this.instanceIndex.get(t.componentId);r||(r=new Set,this.instanceIndex.set(t.componentId,r)),r.add(t.id)}return this.emitter.emit("node:created",t),t}withBufferedEvents(t){return this.emitter.batch(t)}createNode(t,n,r={}){let i=Pr(()=>this.generateEntityId(),t,r),o=this.nodes.get(n);return this.willChangeNode(o),o?.childIds.push(i.id),this.registerNode(i,n)}createNodeWithId(t,n,r,i={}){let o=Pr(()=>t,n,i);o.id=t;let s=r?this.nodes.get(r):void 0;return s&&!s.childIds.includes(t)&&(this.willChangeNode(s),s.childIds.push(t)),this.registerNode(o,r)}runPreviewUpdates(t,n){this.previewMutationDepth++,n&&this.previewObservers.push(n);try{t()}finally{n&&this.previewObservers.pop(),this.previewMutationDepth--}}preserveSourceMetadataDuring(t){this.sourceMetadataPreservationDepth++;try{return t()}finally{this.sourceMetadataPreservationDepth--}}get isPreservingSourceMetadata(){return this.sourceMetadataPreservationDepth>0}applyImportedStateDuring(t,n){let r=this.importedIdGenerator;this.importedIdGenerator=n??r,this.importedStateApplicationDepth++;try{return this.preserveSourceMetadataDuring(t)}finally{this.importedStateApplicationDepth--,this.importedIdGenerator=r}}get isApplyingImportedState(){return this.importedStateApplicationDepth>0}applyDerivedLayoutDuring(t){this.derivedLayoutDepth++;try{t()}finally{this.derivedLayoutDepth--}}get isApplyingDerivedLayout(){return this.derivedLayoutDepth>0}withLayoutMutations(t){this.layoutMutationDepth++;try{t()}finally{this.layoutMutationDepth--}}get isApplyingLayout(){return this.layoutMutationDepth>0}updateNodePositionPreview(t,n,r){this.updateNodePreview(t,{x:n,y:r})}updateNodePreview(t,n){let r=qx(this,t,n,(i,o)=>{for(let s of this.previewObservers)s(i,o)});r&&this.emitter.emit("node:previewUpdated",t,r)}updateNode(t,n){if(this.previewMutationDepth>0){this.updateNodePreview(t,n);return}let r=this.nodes.get(t);r&&(n=zg(ty(r,zg(n))),this.applyNodeChanges(r,n))}restoreNodeProperties(t,n,r){let i=this.nodes.get(t);i&&this.applyNodeChanges(i,n,r)}applyNodeChanges(t,n,r=[]){let{id:i}=t;if(this.willChangeNode(t),r.length){n={...n};for(let o of r)Reflect.set(n,o,void 0)}if(Object.keys(n).some(o=>un.LAYOUT_AFFECTING_KEYS.has(o))&&this.absPosCache.clear(),t.type==="INSTANCE"&&"componentId"in n&&n.componentId!==t.componentId&&(t.componentId&&this.instanceIndex.get(t.componentId)?.delete(i),n.componentId)){let o=this.instanceIndex.get(n.componentId);o||(o=new Set,this.instanceIndex.set(n.componentId,o)),o.add(i)}t.type==="TEXT"&&Kx(t,n),this.sourceMetadataPreservationDepth===0&&!this.isApplyingLayout&&Jx(t,Object.keys(n)),n.vectorNetwork&&(n={...n,vectorNetwork:Ts(n.vectorNetwork)}),Object.assign(t,n),n.fills&&rc(t,"fills",n),n.strokes&&rc(t,"strokes",n);for(let o of r)Reflect.deleteProperty(t,o);this.emitter.emit("node:updated",i,n)}reparentNode(t,n){let r=this.nodes.get(t);if(!r||t===this.rootId||this.isDescendant(n,t))return;let i=r.parentId?this.nodes.get(r.parentId):void 0,o=this.nodes.get(n);if(!o||r.parentId===n)return;let s=r.parentId;this.willChangeNode(r),this.willChangeNode(i),this.willChangeNode(o),this.absPosCache.clear();let a=this.parentWorldMatrix(i),l=this.parentWorldMatrix(o);if(i&&(i.childIds=i.childIds.filter(u=>u!==t)),r.parentId=n,o.childIds.push(t),ec(a)&&ec(l))r.x+=a[2]-l[2],r.y+=a[5]-l[5];else{let u=Je.multiply(a,Ms(r)),c=hg(r,u,l);c&&Object.assign(r,c)}this.emitter.emit("node:reparented",t,s,n)}parentWorldMatrix(t){return pg(t,this)}reorderChild(t,n,r){let i=this.nodes.get(t);if(!i)return;let o=i.parentId,s=o?this.nodes.get(o):void 0,a=this.nodes.get(n);if(!a||this.isDescendant(n,t))return;this.willChangeNode(i),this.willChangeNode(s),this.willChangeNode(a),s&&(s.childIds=s.childIds.filter(u=>u!==t));let l=r;s===a&&l>(s.childIds.includes(t)?s.childIds.length:l),i.parentId=n,this.absPosCache.clear(),l=Math.min(l,a.childIds.length),a.childIds.splice(l,0,t),this.emitter.emit("node:reordered",t,n,l,o)}insertChildAt(t,n,r){let i=this.getNode(t),o=this.getNode(n);if(!i||!o||t===n||this.isDescendant(n,t))return;let s=i.parentId,a=s?this.getNode(s):void 0;this.willChangeNode(i),this.willChangeNode(a),this.willChangeNode(o),a&&(a.childIds=a.childIds.filter(l=>l!==t)),o.childIds=o.childIds.filter(l=>l!==t),o.childIds.splice(r,0,t),i.parentId=n,this.clearAbsPosCache(),this.emitter.emit("node:reordered",t,n,r,s)}deleteNode(t){let n=this.nodes.get(t);if(!(!n||t===this.rootId)){if(this.willChangeNode(n),n.parentId){let r=this.nodes.get(n.parentId);this.willChangeNode(r),r&&(r.childIds=r.childIds.filter(i=>i!==t))}for(let r of Array.from(n.childIds))this.deleteNode(r);n.type==="INSTANCE"&&n.componentId&&this.instanceIndex.get(n.componentId)?.delete(t),this.nodes.delete(t),this.emitter.emit("node:deleted",t,n.parentId)}}hitTest(t,n,r){return Eg(this,t,n,r)}hitTestDeep(t,n,r,i=0){return xg(this,t,n,r,i)}hitTestSelectable(t,n,r,i,o=0){return Ag(this,t,n,r,i,o)}hitTestOpenContainer(t,n,r){return Cg(this,t,n,r)}isOpenContainer(t){return Ng(this,t)}isPointInNode(t,n,r){return Og(this,t,n,r)}hitTestDropTarget(t,n,r,i,o){return Dg(this,t,n,r,i,o)}cloneTree(t,n,r={}){let i=this.nodes.get(t);if(!i)return null;let o=kr(i,null);o.source={...o.source,id:null,orderKey:null};let s=this.createNode(i.type,n,{...o,...r});for(let a of i.childIds)this.cloneTree(a,s.id);return s}createInstance(t,n,r={}){return tg(this,t,n,r)}populateInstanceChildren(t,n,r="deep"){ng(this,t,n,r)}swapInstanceComponent(t,n,r){rg(this,t,n,r)}syncInstances(t){Zu(this,t)}syncInstancesTogether(t){ig(this,t)}syncInstance(t){og(this,t)}detachInstance(t){ag(this,t)}getMainComponent(t){return lg(this,t)}getInstances(t){return Qu(this,t)}flattenTree(t,n=0){let r=t??this.rootId,i=this.nodes.get(r);if(!i)return[];let o=[];for(let s of i.childIds){let a=this.nodes.get(s);a&&(o.push({node:a,depth:n}),a.childIds.length>0&&o.push(...this.flattenTree(s,n+1)))}return o}},le(un,"TEXT_PICTURE_KEYS",ny),le(un,"GLYPH_AFFECTING_KEYS",ry),le(un,"LAYOUT_AFFECTING_KEYS",new Set([...ug,...cg,"layoutMode","layoutDirection","itemSpacing","counterAxisSpacing","paddingLeft","paddingRight","paddingTop","paddingBottom","primaryAxisAlign","counterAxisAlign","counterAxisAlignContent","layoutWrap","primaryAxisSizing","counterAxisSizing","layoutPositioning","layoutGrow","layoutAlignSelf","strokesIncludedInLayout","horizontalConstraint","verticalConstraint","gridTemplateColumns","gridTemplateRows","gridColumnGap","gridRowGap","gridPosition","minWidth","maxWidth","minHeight","maxHeight","targetAspectRatio"])),un);function zs(e){return Lg(Gg(e))}function Hs(e,t,n){return n==null?Math.min(e,t):Math.min(Math.max(e,t),n)}var Ws={100:"Thin",200:"Extra Light",300:"Light",400:"Regular",500:"Medium",600:"Semi Bold",700:"Bold",800:"Extra Bold",900:"Black"},nA=new Map([{weight:100,names:["thin","hairline","extrathin","ultrathin"]},{weight:200,names:["extralight","ultralight"]},{weight:300,names:["light"]},{weight:400,names:["regular","normal","book","roman","plain"]},{weight:500,names:["medium"]},{weight:600,names:["semibold","demibold"]},{weight:700,names:["bold"]},{weight:800,names:["extrabold","ultrabold"]},{weight:900,names:["black","heavy"]}].flatMap(({names:e,weight:t})=>e.map(n=>[n,t])));function oy(e){return e.toLowerCase().replace(/italic|oblique/u,"").replace(/[^a-z0-9]+/gu,"")}function sy(e){let t=e??"",n=/(?:italic|oblique)/iu.test(t),r=oy(t),i=r.match(/(?:^|[^0-9])([1-9]00)(?:[^0-9]|$)/u)?.[1];return{weight:i?Number(i):nA.get(r)??400,italic:n}}function js(e){return sy(e).weight}function Yi(e){return e.replace(/\s+(Variable|\d+(?:pt|px|em))$/i,"")}function Tc(e,t=!1){let n=Math.round(e/100)*100,r=(Ws[n]??"Regular").replace(/ /g,"");return t?`${r} Italic`:r}var ay=ur(mr(),1);function ly(e,t="NONZERO",n={}){let r=AA(e,t,{includeOpenRegions:n.includeOpenRegions??!1,strictCommands:!1});return r.ok?r.network:{vertices:[],segments:[],regions:[]}}function AA(e,t,n){let r=[],i=[],o=[],s=null,a=0,l=0,u=new Map;function c(h,x){let N=`${h},${x}`,O=u.get(N);if(O!==void 0)return O;let E=r.length;return r.push({x:h,y:x}),u.set(N,E),E}function f(h,x,N,O,E,R,_,G){let H=c(h,x),te=c(N,O),se=i.length;i.push({start:H,end:te,tangentStart:{x:E-h,y:R-x},tangentEnd:{x:_-N,y:G-O}}),s&&s.segmentIndices.push(se)}function m(h,x,N,O){f(h,x,N,O,h,x,N,O)}function I(h,x,N,O,E,R,_,G){f(h,x,_,G,N,O,E,R)}let y=(0,ay.default)(e),g="err"in y&&typeof y.err=="string"?y.err:null;if(g)return{ok:!1,error:g};if(n.strictCommands){let h=new Set;y.iterate(N=>{["M","L","Q","C","Z"].includes(N[0])||h.add(N[0])});let x=h.values().next().value;if(x!==void 0)return{ok:!1,error:`Unsupported path command ${x}`}}y.abs().unshort().unarc().iterate(h=>{let x=h[0];if(x==="M")a=h[1],l=h[2],s={startVertexIndex:c(a,l),segmentIndices:[],closed:!1},o.push(s);else if(x==="L")m(a,l,h[1],h[2]),a=h[1],l=h[2];else if(x==="H")m(a,l,h[1],l),a=h[1];else if(x==="V")m(a,l,a,h[1]),l=h[1];else if(x==="C")I(a,l,h[1],h[2],h[3],h[4],h[5],h[6]),a=h[5],l=h[6];else if(x==="Q"){let N=h[1],O=h[2],E=h[3],R=h[4],_=a+2/3*(N-a),G=l+2/3*(O-l),H=E+2/3*(N-E),te=R+2/3*(O-R);I(a,l,_,G,H,te,E,R),a=E,l=R}else if((x==="Z"||x==="z")&&s){let N=r[s.startVertexIndex];(Math.abs(a-N.x)>.001||Math.abs(l-N.y)>.001)&&m(a,l,N.x,N.y),s.closed=!0,a=N.x,l=N.y}});let S=[],A=o.filter(h=>t!=="NONE"&&h.segmentIndices.length>0&&(h.closed||n.includeOpenRegions));return A.length>0&&t!=="NONE"&&S.push({windingRule:t,loops:A.map(h=>h.segmentIndices)}),{ok:!0,network:{vertices:r,segments:i,regions:S}}}var Kn={sessionID:4294967295,localID:4294967295};function Yn(e){return e.sessionID===Kn.sessionID&&e.localID===Kn.localID}function oe(e){return`${e.sessionID}:${e.localID}`}function mt(e){let t=e.match(/^(?:VariableID:|VariableCollectionId:)?(\d+):(\d+)$/);if(t)return{sessionID:Number.parseInt(t[1],10),localID:Number.parseInt(t[2],10)};let[n,r]=e.split(":");return{sessionID:Number.parseInt(n,10),localID:Number.parseInt(r,10)}}var Sc={min:3,max:60};function uy(e){let t={};for(let n of e.split(",").map(r=>r.trim())){let r=n.indexOf("=");r!==-1&&(t[n.slice(0,r).trim()]=n.slice(r+1).trim())}return t}var NA=ArrayBuffer,Ge=Uint8Array,$s=Uint16Array,CA=Int16Array;var Xs=Int32Array,bc=function(e,t,n){if(Ge.prototype.slice)return Ge.prototype.slice.call(e,t,n);(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length);var r=new Ge(n-t);return r.set(e.subarray(t,n)),r},Ji=function(e,t,n,r){if(Ge.prototype.fill)return Ge.prototype.fill.call(e,t,n,r);for((n==null||n<0)&&(n=0),(r==null||r>e.length)&&(r=e.length);n<r;++n)e[n]=t;return e},OA=function(e,t,n,r){if(Ge.prototype.copyWithin)return Ge.prototype.copyWithin.call(e,t,n,r);for((n==null||n<0)&&(n=0),(r==null||r>e.length)&&(r=e.length);n<r;)e[t++]=e[n++]};var RA=["invalid zstd data","window size too large (>2046MB)","invalid block type","FSE accuracy too high","match distance too far back","unexpected EOF"],ze=function(e,t,n){var r=new Error(t||RA[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,ze),!n)throw r;return r},cy=function(e,t,n){for(var r=0,i=0;r<n;++r)i|=e[t++]<<(r<<3);return i},DA=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},MA=function(e,t){var n=e[0]|e[1]<<8|e[2]<<16;if(n==3126568&&e[3]==253){var r=e[4],i=r>>5&1,o=r>>2&1,s=r&3,a=r>>6;r&8&&ze(0);var l=6-i,u=s==3?4:s,c=cy(e,l,u);l+=u;var f=a?1<<a:i,m=cy(e,l,f)+(a==1&&256),I=m;if(!i){var y=1<<10+(e[5]>>3);I=y+(y>>3)*(e[5]&7)}I>2145386496&&ze(1);var g=new Ge((t==1?m||I:t?0:I)+12);return g[0]=1,g[4]=4,g[8]=8,{b:l+f,y:0,l:0,d:c,w:t&&t!=1?t:g.subarray(12),e:I,o:new Xs(g.buffer,0,3),u:m,c:o,m:Math.min(131072,I)}}else if((n>>4|e[3]<<20)==25481893)return DA(e,4)+8;ze(0)},qn=function(e){for(var t=0;1<<t<=e;++t);return t-1},Zi=function(e,t,n){var r=(t<<3)+4,i=(e[t]&15)+5;i>n&&ze(3);for(var o=1<<i,s=o,a=-1,l=-1,u=-1,c=o,f=new NA(512+(o<<2)),m=new CA(f,0,256),I=new $s(f,0,256),y=new $s(f,512,o),g=512+(o<<1),S=new Ge(f,g,o),A=new Ge(f,g+o);a<255&&s>0;){var h=qn(s+1),x=r>>3,N=(1<<h+1)-1,O=(e[x]|e[x+1]<<8|e[x+2]<<16)>>(r&7)&N,E=(1<<h)-1,R=N-s-1,_=O&E;if(_<R?(r+=h,O=_):(r+=h+1,O>E&&(O-=R)),m[++a]=--O,O==-1?(s+=O,S[--c]=a):s-=O,!O)do{var G=r>>3;l=(e[G]|e[G+1]<<8)>>(r&7)&3,r+=2,a+=l}while(l==3)}(a>255||s)&&ze(0);for(var H=0,te=(o>>1)+(o>>3)+3,se=o-1,w=0;w<=a;++w){var D=m[w];if(D<1){I[w]=-D;continue}for(u=0;u<D;++u){S[H]=w;do H=H+te&se;while(H>=c)}}for(H&&ze(0),u=0;u<o;++u){var v=I[S[u]]++,M=A[u]=i-qn(v);y[u]=(v<<M)-o}return[r+7>>3,{b:i,s:S,n:A,t:y}]},PA=function(e,t){var n=0,r=-1,i=new Ge(292),o=e[t],s=i.subarray(0,256),a=i.subarray(256,268),l=new $s(i.buffer,268);if(o<128){var u=Zi(e,t+1,6),c=u[0],f=u[1];t+=o;var m=c<<3,I=e[t];I||ze(0);for(var y=0,g=0,S=f.b,A=S,h=(++t<<3)-8+qn(I);h-=S,!(h<m);){var x=h>>3;if(y+=(e[x]|e[x+1]<<8)>>(h&7)&(1<<S)-1,s[++r]=f.s[y],h-=A,h<m)break;x=h>>3,g+=(e[x]|e[x+1]<<8)>>(h&7)&(1<<A)-1,s[++r]=f.s[g],S=f.n[y],y=f.t[y],A=f.n[g],g=f.t[g]}++r>255&&ze(0)}else{for(r=o-127;n<r;n+=2){var N=e[++t];s[n]=N>>4,s[n+1]=N&15}++t}var O=0;for(n=0;n<r;++n){var E=s[n];E>11&&ze(0),O+=E&&1<<E-1}var R=qn(O)+1,_=1<<R,G=_-O;for(G&G-1&&ze(0),s[r++]=qn(G)+1,n=0;n<r;++n){var E=s[n];++a[s[n]=E&&R+1-E]}var H=new Ge(_<<1),te=H.subarray(0,_),se=H.subarray(_);for(l[R]=0,n=R;n>0;--n){var w=l[n];Ji(se,n,w,l[n-1]=w+a[n]*(1<<R-n))}for(l[0]!=_&&ze(0),n=0;n<r;++n){var D=s[n];if(D){var v=l[D];Ji(te,n,v,l[D]=v+(1<<R-D))}}return[t,{n:se,b:R,s:te}]},wA=Zi(new Ge([81,16,99,140,49,198,24,99,12,33,196,24,99,102,102,134,70,146,4]),0,6)[1],kA=Zi(new Ge([33,20,196,24,99,140,33,132,16,66,8,33,132,16,66,8,33,68,68,68,68,68,68,68,68,36,9]),0,6)[1],LA=Zi(new Ge([32,132,16,66,102,70,68,68,68,68,36,73,2]),0,5)[1],fy=function(e,t){for(var n=e.length,r=new Xs(n),i=0;i<n;++i)r[i]=t,t+=1<<e[i];return r},Ec=new Ge(new Xs([0,0,0,0,16843009,50528770,134678020,202050057,269422093]).buffer,0,36),_A=fy(Ec,0),xc=new Ge(new Xs([0,0,0,0,0,0,0,0,16843009,50528770,117769220,185207048,252579084,16]).buffer,0,53),VA=fy(xc,3),qi=function(e,t,n){var r=e.length,i=t.length,o=e[r-1],s=(1<<n.b)-1,a=-n.b;o||ze(0);for(var l=0,u=n.b,c=(r<<3)-8+qn(o)-u,f=-1;c>a&&f<i;){var m=c>>3,I=(e[m]|e[m+1]<<8|e[m+2]<<16)>>(c&7);l=(l<<u|I)&s,t[++f]=n.s[l],c-=u=n.n[l]}(c!=a||f+1!=i)&&ze(0)},FA=function(e,t,n){var r=6,i=t.length,o=i+3>>2,s=o<<1,a=o+s;qi(e.subarray(r,r+=e[0]|e[1]<<8),t.subarray(0,o),n),qi(e.subarray(r,r+=e[2]|e[3]<<8),t.subarray(o,s),n),qi(e.subarray(r,r+=e[4]|e[5]<<8),t.subarray(s,a),n),qi(e.subarray(r),t.subarray(a),n)},GA=function(e,t,n){var r,i=t.b,o=e[i],s=o>>1&3;t.l=o&1;var a=o>>3|e[i+1]<<5|e[i+2]<<13,l=(i+=3)+a;if(s==1)return i>=e.length?void 0:(t.b=i+1,n?(Ji(n,e[i],t.y,t.y+=a),n):Ji(new Ge(a),e[i]));if(!(l>e.length)){if(s==0)return t.b=l,n?(n.set(e.subarray(i,l),t.y),t.y+=a,n):bc(e,i,l);if(s==2){var u=e[i],c=u&3,f=u>>2&3,m=u>>4,I=0,y=0;c<2?f&1?m|=e[++i]<<4|(f&2&&e[++i]<<12):m=u>>3:(y=f,f<2?(m|=(e[++i]&63)<<4,I=e[i]>>6|e[++i]<<2):f==2?(m|=e[++i]<<4|(e[++i]&3)<<12,I=e[i]>>2|e[++i]<<6):(m|=e[++i]<<4|(e[++i]&63)<<12,I=e[i]>>6|e[++i]<<2|e[++i]<<10)),++i;var g=n?n.subarray(t.y,t.y+t.m):new Ge(t.m),S=g.length-m;if(c==0)g.set(e.subarray(i,i+=m),S);else if(c==1)Ji(g,e[i++],S);else{var A=t.h;if(c==2){var h=PA(e,i);I+=i-(i=h[0]),t.h=A=h[1]}else A||ze(0);(y?FA:qi)(e.subarray(i,i+=I),g.subarray(S),A)}var x=e[i++];if(x){x==255?x=(e[i++]|e[i++]<<8)+32512:x>127&&(x=x-128<<8|e[i++]);var N=e[i++];N&3&&ze(0);for(var O=[kA,LA,wA],E=2;E>-1;--E){var R=N>>(E<<1)+2&3;if(R==1){var _=new Ge([0,0,e[i++]]);O[E]={s:_.subarray(2,3),n:_.subarray(0,1),t:new $s(_.buffer,0,1),b:0}}else R==2?(r=Zi(e,i,9-(E&1)),i=r[0],O[E]=r[1]):R==3&&(t.t||ze(0),O[E]=t.t[E])}var G=t.t=O,H=G[0],te=G[1],se=G[2],w=e[l-1];w||ze(0);var D=(l<<3)-8+qn(w)-se.b,v=D>>3,M=0,L=(e[v]|e[v+1]<<8)>>(D&7)&(1<<se.b)-1;v=(D-=te.b)>>3;var k=(e[v]|e[v+1]<<8)>>(D&7)&(1<<te.b)-1;v=(D-=H.b)>>3;var B=(e[v]|e[v+1]<<8)>>(D&7)&(1<<H.b)-1;for(++x;--x;){var F=se.s[L],U=se.n[L],Y=H.s[B],W=H.n[B],Z=te.s[k],V=te.n[k];v=(D-=Z)>>3;var ee=1<<Z,ae=ee+((e[v]|e[v+1]<<8|e[v+2]<<16|e[v+3]<<24)>>>(D&7)&ee-1);v=(D-=xc[Y])>>3;var ce=VA[Y]+((e[v]|e[v+1]<<8|e[v+2]<<16)>>(D&7)&(1<<xc[Y])-1);v=(D-=Ec[F])>>3;var Ee=_A[F]+((e[v]|e[v+1]<<8|e[v+2]<<16)>>(D&7)&(1<<Ec[F])-1);if(v=(D-=U)>>3,L=se.t[L]+((e[v]|e[v+1]<<8)>>(D&7)&(1<<U)-1),v=(D-=W)>>3,B=H.t[B]+((e[v]|e[v+1]<<8)>>(D&7)&(1<<W)-1),v=(D-=V)>>3,k=te.t[k]+((e[v]|e[v+1]<<8)>>(D&7)&(1<<V)-1),ae>3)t.o[2]=t.o[1],t.o[1]=t.o[0],t.o[0]=ae-=3;else{var ke=ae-(Ee!=0);ke?(ae=ke==3?t.o[0]-1:t.o[ke],ke>1&&(t.o[2]=t.o[1]),t.o[1]=t.o[0],t.o[0]=ae):ae=t.o[0]}for(var E=0;E<Ee;++E)g[M+E]=g[S+E];M+=Ee,S+=Ee;var ge=M-ae;if(ge<0){var me=-ge,pe=t.e+ge;me>ce&&(me=ce);for(var E=0;E<me;++E)g[M+E]=t.w[pe+E];M+=me,ce-=me,ge=0}for(var E=0;E<ce;++E)g[M+E]=g[ge+E];M+=ce}if(M!=S)for(;S<g.length;)g[M++]=g[S++];else M=g.length;n?t.y+=M:g=bc(g,0,M)}else if(n){if(t.y+=m,S)for(var E=0;E<m;++E)g[E]=g[S+E]}else S&&(g=bc(g,S));return t.b=l,g}ze(2)}},BA=function(e,t){if(e.length==1)return e[0];for(var n=new Ge(t),r=0,i=0;r<e.length;++r){var o=e[r];n.set(o,i),i+=o.length}return n};function dy(e,t){for(var n=[],r=+!t,i=0,o=0;e.length;){var s=MA(e,r||t);if(typeof s=="object"){for(r?(t=null,s.w.length==s.u&&(n.push(t=s.w),o+=s.u)):(n.push(t),s.e=0);!s.l;){var a=GA(e,s,t);a||ze(5),t?s.e=s.y:(n.push(a),o+=a.length,OA(s.w,0,a.length),s.w.set(a,s.w.length-a.length))}i=s.b+s.c*4}else i=s;e=e.subarray(i)}return BA(n,o)}var Nc=new Int32Array(1),py=new Float32Array(Nc.buffer),UA=new TextDecoder,kt=class{constructor(e){le(this,"_data");le(this,"_index");le(this,"length");if(e&&!(e instanceof Uint8Array))throw new Error("Must initialize a ByteBuffer with a Uint8Array");this._data=e||new Uint8Array(256),this._index=0,this.length=e?e.length:0}get offset(){return this._index}set offset(e){this._index=e}get bytes(){return this._data}toUint8Array(){return this._data.subarray(0,this.length)}readByte(){return this._data[this._index++]}readByteArray(){let e=this.readVarUint(),t=this._index;return this._index=t+e,this._data.slice(t,t+e)}skipByteArray(){let e=this.readVarUint();this._index+=e}readVarFloat(){let e=this._index,t=this._data,n=t[e];if(n===0)return this._index=e+1,0;let r=n|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24;return this._index=e+4,r=r<<23|r>>>9,Nc[0]=r,py[0]}readVarUint(){let e=this._data,t=this._index,n=e[t++],r=n&127;return n<128?(this._index=t,r):(n=e[t++],r|=(n&127)<<7,n<128?(this._index=t,r):(n=e[t++],r|=(n&127)<<14,n<128?(this._index=t,r):(n=e[t++],r|=(n&127)<<21,n<128?(this._index=t,r):(n=e[t++],r|=(n&127)<<28,this._index=t,r>>>0))))}readVarInt(){let e=this.readVarUint()|0;return e&1?~(e>>>1):e>>>1}readVarUint64(){let e=BigInt(0),t=BigInt(0),n=BigInt(7),r=this.readByte();for(;r&128&&t<56;)e|=BigInt(r&127)<<t,t+=n,r=this.readByte();return e|=BigInt(r)<<t,e}readVarInt64(){let e=this.readVarUint64(),t=BigInt(1),n=e&t;return e>>=t,n?~e:e}readString(){let e=this._index,t=this.findStringTerminator(e);return this._index=t+1,UA.decode(this._data.subarray(e,t))}skipString(){this._index=this.findStringTerminator(this._index)+1}findStringTerminator(e){let t=this._data,n=e;for(;n<t.length&&t[n]!==0;)n++;if(n>=t.length)throw new Error("Unterminated string in Kiwi message");return n}_growBy(e){if(this.length+e>this._data.length){let t=new Uint8Array(this.length+e<<1);t.set(this._data),this._data=t}this.length+=e}writeByte(e){let t=this.length;this._growBy(1),this._data[t]=e}writeByteArray(e){if(!(e instanceof Uint8Array)&&!Array.isArray(e))throw new Error("Expected byte array");this.writeVarUint(e.length);let t=this.length;this._growBy(e.length),this._data.set(e,t)}writeVarFloat(e){let t=this.length;py[0]=e;let n=Nc[0];if(n=n>>>23|n<<9,(n&255)===0){this.writeByte(0);return}this._growBy(4);let r=this._data;r[t]=n,r[t+1]=n>>8,r[t+2]=n>>16,r[t+3]=n>>24}writeVarUint(e){if(e<0||e>4294967295)throw new Error("Outside uint range: "+e);do{let t=e&127;e>>>=7,this.writeByte(e?t|128:t)}while(e)}writeVarInt(e){if(e<-2147483648||e>2147483647)throw new Error("Outside int range: "+e);this.writeVarUint((e<<1^e>>31)>>>0)}writeVarUint64(e){if(typeof e=="string")e=BigInt(e);else if(typeof e!="bigint")throw new Error(`Expected bigint but got ${typeof e}: ${String(e)}`);if(e<0||e>BigInt("0xFFFFFFFFFFFFFFFF"))throw new Error("Outside uint64 range: "+e);let t=BigInt(127),n=BigInt(7);for(let r=0;e>t&&r<8;r++)this.writeByte(Number(e&t)|128),e>>=n;this.writeByte(Number(e))}writeVarInt64(e){if(typeof e=="string")e=BigInt(e);else if(typeof e!="bigint")throw new Error(`Expected bigint but got ${typeof e}: ${String(e)}`);if(e<-BigInt("0x8000000000000000")||e>BigInt("0x7FFFFFFFFFFFFFFF"))throw new Error("Outside int64 range: "+e);let t=BigInt(1);this.writeVarUint64(e<0?~(e<<t):e<<t)}writeString(e){let t;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);if(n+1===e.length||r<55296||r>=56320)t=r;else{let i=e.charCodeAt(++n);t=(r<<10)+i+-56613888}if(t===0)throw new Error("Cannot encode a string containing the null character");t<128?this.writeByte(t):(t<2048?this.writeByte(t>>6&31|192):(t<65536?this.writeByte(t>>12&15|224):(this.writeByte(t>>18&7|240),this.writeByte(t>>12&63|128)),this.writeByte(t>>6&63|128)),this.writeByte(t&63|128))}this.writeByte(0)}};function Ce(e){return JSON.stringify(e)}function Fe(e,t,n){var r=new Error(e);throw r.line=t,r.column=n,r}var vy=["bool","byte","float","int","int64","string","uint","uint64"],zA=["ByteBuffer","package"],HA=/((?:-|\b)\d+\b|[=;{}]|\[\]|\[deprecated\]|\b[A-Za-z_][A-Za-z0-9_]*\b|\/\/.*|\s+)/g,Ks=/^[A-Za-z_][A-Za-z0-9_]*$/,WA=/^\/\/.*|\s+$/,jA=/^=$/,$A=/^$/,my=/^;$/,XA=/^-?\d+$/,KA=/^\{$/,YA=/^\}$/,qA=/^\[\]$/,JA=/^enum$/,ZA=/^struct$/,QA=/^message$/,eN=/^package$/,tN=/^\[deprecated\]$/;function nN(e){let t=e.split(HA),n=[],r=0,i=0;for(let o=0;o<t.length;o++){let s=t[o];o&1?WA.test(s)||n.push({text:s,line:i+1,column:r+1}):s!==""&&Fe("Syntax error "+Ce(s),i+1,r+1);let a=s.split(`
`);a.length>1&&(r=0),i+=a.length-1,r+=a[a.length-1].length}return n.push({text:"",line:i,column:r}),n}function rN(e){function t(){return e[a]}function n(l){return l.test(t().text)?(a++,!0):!1}function r(l,u){if(!n(l)){let c=t();Fe("Expected "+u+" but found "+Ce(c.text),c.line,c.column)}}function i(){let l=t();Fe("Unexpected token "+Ce(l.text),l.line,l.column)}let o=[],s=null,a=0;for(n(eN)&&(s=t().text,r(Ks,"identifier"),r(my,'";"'));a<e.length&&!n($A);){let l=[],u;n(JA)?u="ENUM":n(ZA)?u="STRUCT":n(QA)?u="MESSAGE":i();let c=t();for(r(Ks,"identifier"),r(KA,'"{"');!n(YA);){let f=null,m=!1,I=!1;u!=="ENUM"&&(f=t().text,r(Ks,"identifier"),m=n(qA));let y=t();r(Ks,"identifier");let g=null;u!=="STRUCT"&&(r(jA,'"="'),g=t(),r(XA,"integer"),(+g.text|0)+""!==g.text&&Fe("Invalid integer "+Ce(g.text),g.line,g.column));let S=t();n(tN)&&(u!=="MESSAGE"&&Fe("Cannot deprecate this field",S.line,S.column),I=!0),r(my,'";"'),l.push({name:y.text,line:y.line,column:y.column,type:f,isArray:m,isDeprecated:I,value:g!==null?+g.text|0:l.length+1})}o.push({name:c.text,line:c.line,column:c.column,kind:u,fields:l})}return{package:s,definitions:o}}function iN(e){let t=vy.slice(),n={};for(let o=0;o<e.definitions.length;o++){let s=e.definitions[o];t.includes(s.name)&&Fe("The type "+Ce(s.name)+" is defined twice",s.line,s.column),zA.includes(s.name)&&Fe("The type name "+Ce(s.name)+" is reserved",s.line,s.column),t.push(s.name),n[s.name]=s}for(let o=0;o<e.definitions.length;o++){let s=e.definitions[o],a=s.fields;if(s.kind==="ENUM"||a.length===0)continue;for(let u=0;u<a.length;u++){let c=a[u];t.includes(c.type)||Fe("The type "+Ce(c.type)+" is not defined for field "+Ce(c.name),c.line,c.column)}let l=[];for(let u=0;u<a.length;u++){let c=a[u];l.includes(c.value)&&Fe("The id for field "+Ce(c.name)+" is used twice",c.line,c.column),c.value<=0&&Fe("The id for field "+Ce(c.name)+" must be positive",c.line,c.column),l.push(c.value)}}let r={},i=o=>{let s=n[o];if(s&&s.kind==="STRUCT"&&(r[o]===1&&Fe("Recursive nesting of "+Ce(o)+" is not allowed",s.line,s.column),r[o]!==2&&s)){r[o]=1;let a=s.fields;for(let l=0;l<a.length;l++){let u=a[l];u.isArray||i(u.type)}r[o]=2}return!0};for(let o=0;o<e.definitions.length;o++)i(e.definitions[o].name)}function Iy(e){let t=rN(nN(e));return iN(t),t}function Dc(e){let t=new Map(e.definitions.map(a=>[a.name,a])),n=new Map,r=a=>{let l=t.get(a);return l||Fe("Invalid type "+Ce(a),0,0),l},i=a=>{let l=n.get(a.name);return l||(l=new Map(a.fields.map(u=>[u.value,u])),n.set(a.name,l)),l},o=(a,l)=>{switch(a){case"bool":case"byte":l.readByte();return;case"int":case"uint":l.readVarUint();return;case"float":l.readVarFloat();return;case"string":l.skipString();return;case"int64":case"uint64":l.readVarUint64();return}let u=r(a);if(u.kind==="ENUM"){l.readVarUint();return}if(u.kind==="STRUCT"){for(let f of u.fields)s(f,l);return}let c=i(u);for(let f=l.readVarUint();f!==0;f=l.readVarUint()){let m=c.get(f);if(!m)throw new Error("Attempted to parse invalid message");s(m,l)}},s=(a,l)=>{let u=a.type;if(u===null&&Fe("Invalid type null for field "+Ce(a.name),a.line,a.column),!a.isArray){o(u,l);return}if(u==="byte"){l.skipByteArray();return}for(let c=l.readVarUint();c>0;c--)o(u,l)};return{definition:r,fieldsById:a=>i(r(a)),skipField:s,skipValue:o}}var Ty=Symbol("header bytes"),Sy=Symbol("header start"),by=Symbol("header whole decoder"),Cc=0;function Mc(e){let t=Reflect.get(e,Ty),n=Reflect.get(e,Sy),r=Reflect.get(e,by);if(!(t instanceof Uint8Array)||typeof n!="number"||typeof r!="function")return;let i=new kt(t);return i.offset=n,r(i)}function Ac(e,t,n){Reflect.defineProperty(e,t,{value:n,enumerable:!1})}function oN(e){return t=>{Cc++;try{return e(t)}finally{Cc--}}}function sN(e,t){return Object.hasOwn(e,t)}function aN(e){let t=Object.values(e);for(let n=0;n<t.length;n++){let r=t[n];if(r.kind!=="ENUM")for(let i=0;i<r.fields.length;i++){let o=r.fields[i],s=o.type;s===null&&Fe("Invalid type null for field "+Ce(o.name),o.line,o.column),!vy.includes(s)&&!sN(e,s)&&Fe("Invalid type "+Ce(s)+" for field "+Ce(o.name),o.line,o.column)}}}function Ys(e,t,n,r){switch(n){case"bool":return!!r.readByte();case"byte":return r.readByte();case"int":return r.readVarInt();case"uint":return r.readVarUint();case"float":return r.readVarFloat();case"string":return r.readString();case"int64":return r.readVarInt64();case"uint64":return r.readVarUint64();default:{let i=t[n];return i||Fe("Invalid type "+Ce(n),0,0),i.kind==="ENUM"?e[i.name][r.readVarUint()]:(0,e["decode"+i.name])(r)}}}function hy(e,t,n,r,i){switch(n){case"bool":case"byte":i.writeByte(r);return;case"int":i.writeVarInt(r);return;case"uint":i.writeVarUint(r);return;case"float":i.writeVarFloat(r);return;case"string":i.writeString(r);return;case"int64":i.writeVarInt64(r);return;case"uint64":i.writeVarUint64(r);return;default:{let o=t[n];if(o||Fe("Invalid type "+Ce(n),0,0),o.kind==="ENUM"){let s=e[o.name][r];if(s===void 0)throw new Error("Invalid value "+JSON.stringify(r)+" for enum "+Ce(o.name));i.writeVarUint(s)}else(0,e["encode"+o.name])(r,i)}}}function gy(e,t,n,r,i){let o=n.type;if(o===null&&Fe("Invalid type null for field "+Ce(n.name),n.line,n.column),n.isArray){if(n.isDeprecated){if(o==="byte")r.readByteArray();else{let l=r.readVarUint();for(;l-- >0;)Ys(e,t,o,r)}return}if(o==="byte"){i[n.name]=r.readByteArray();return}let s=r.readVarUint(),a=Array.from({length:s});i[n.name]=a;for(let l=0;l<s;l++)a[l]=Ys(e,t,o,r);return}if(n.isDeprecated){Ys(e,t,o,r);return}i[n.name]=Ys(e,t,o,r)}function lN(e,t,n,r,i){let o=n.type;if(o===null&&Fe("Invalid type null for field "+Ce(n.name),n.line,n.column),n.isArray){if(o==="byte"){i.writeByteArray(r);return}let s=r;i.writeVarUint(s.length);for(let a=0;a<s.length;a++)hy(e,t,o,s[a],i);return}hy(e,t,o,r,i)}function yy(e,t,n,r){let i=new Map;for(let o=0;o<n.fields.length;o++)i.set(n.fields[o].value,n.fields[o]);return function(o){let s=o instanceof e.ByteBuffer?o:new e.ByteBuffer(o),a={};if(n.kind==="MESSAGE"){let l=r&&Cc===0?r:void 0;for(l&&(Ac(a,Ty,s.bytes),Ac(a,Sy,s.offset),Ac(a,by,l.whole));;){let u=s.readVarUint();if(u===0)return a;let c=i.get(u);if(!c)throw new Error("Attempted to parse invalid message");l&&!l.keep.has(c.name)?l.skipper.skipField(c,s):gy(e,t,c,s,a)}}else{for(let l=0;l<n.fields.length;l++)gy(e,t,n.fields[l],s,a);return a}}}function uN(e,t,n){return function(r,i){let o=!i,s=i||new e.ByteBuffer;for(let a=0;a<n.fields.length;a++){let l=n.fields[a];if(l.isDeprecated)continue;let u=r[l.name];if(u!=null)n.kind==="MESSAGE"&&s.writeVarUint(l.value),lN(e,t,l,u,s);else if(n.kind==="STRUCT")throw new Error("Missing required field "+Ce(l.name))}if(n.kind==="MESSAGE"&&s.writeVarUint(0),o)return s.toUint8Array()}}function Qi(e,t){let n=Object.create(null);for(let o=0;o<e.definitions.length;o++)n[e.definitions[o].name]=e.definitions[o];aN(n);let r={ByteBuffer:kt},i;for(let o=0;o<e.definitions.length;o++){let s=e.definitions[o];switch(s.kind){case"ENUM":{let a={};for(let l=0;l<s.fields.length;l++){let u=s.fields[l];a[u.name]=u.value,a[u.value]=u.name}r[s.name]=a;break}case"STRUCT":case"MESSAGE":{let a=s.kind==="MESSAGE"?t?.[s.name]:void 0,l=a&&{keep:new Set(a),skipper:i??(i=Dc(e)),whole:oN(yy(r,n,s))};r["decode"+s.name]=yy(r,n,s,l),r["encode"+s.name]=uN(r,n,s);break}default:Fe("Invalid definition kind "+Ce(s.kind),s.line,s.column)}}return r}var Oc=["bool","byte","int","uint","float","string","int64","uint64"],Rc=["ENUM","STRUCT","MESSAGE"];function Js(e){let t=e instanceof kt?e:new kt(e),n=t.readVarUint(),r=[];for(let i=0;i<n;i++){let o=t.readString(),s=t.readByte(),a=t.readVarUint(),l=[];for(let u=0;u<a;u++){let c=t.readString(),f=t.readVarInt(),m=!!(t.readByte()&1),I=t.readVarUint();l.push({name:c,line:0,column:0,type:Rc[s]==="ENUM"?null:f,isArray:m,isDeprecated:!1,value:I})}r.push({name:o,line:0,column:0,kind:Rc[s],fields:l})}for(let i=0;i<n;i++){let o=r[i].fields;for(let s=0;s<o.length;s++){let a=o[s],l=a.type;if(l!==null&&l<0){if(~l>=Oc.length)throw new Error("Invalid type "+l);a.type=Oc[~l]}else{if(l!==null&&l>=r.length)throw new Error("Invalid type "+l);a.type=l===null?null:r[l].name}}}return{package:null,definitions:r}}function Ey(e){let t=new kt,n=e.definitions,r={};t.writeVarUint(n.length);for(let i=0;i<n.length;i++)r[n[i].name]=i;for(let i=0;i<n.length;i++){let o=n[i];t.writeString(o.name),t.writeByte(Rc.indexOf(o.kind)),t.writeVarUint(o.fields.length);for(let s=0;s<o.fields.length;s++){let a=o.fields[s],l=Oc.indexOf(a.type);t.writeString(a.name),t.writeVarInt(l===-1?r[a.type]:~l),t.writeByte(a.isArray?1:0),t.writeVarUint(a.value)}}return t.toUint8Array()}function xy(e){for(let t of e.definitions)cN(t),t.kind==="ENUM"&&fN(t)}function cN(e){let t=new Set;for(let n of e.fields)t.has(n.name)&&Fe(`The field ${Ce(n.name)} is defined twice in ${Ce(e.name)}`,n.line,n.column),t.add(n.name)}function fN(e){let t=new Set;for(let n of e.fields)t.has(n.value)&&Fe(`The enum value ${n.value} is used twice in ${Ce(e.name)}`,n.line,n.column),t.add(n.value)}var Br=Iy(`enum MessageType {
  JOIN_START = 0;
  NODE_CHANGES = 1;
  USER_CHANGES = 2;
  JOIN_END = 3;
  SIGNAL = 4;
  STYLE = 5;
  STYLE_SET = 6;
  JOIN_START_SKIP_RELOAD = 7;
  NOTIFY_SHOULD_UPGRADE = 8;
  UPGRADE_DONE = 9;
  UPGRADE_REFRESH = 10;
  SCENE_GRAPH_QUERY = 11;
  SCENE_GRAPH_REPLY = 12;
  DIFF = 13;
  CLIENT_BROADCAST = 14;
  JOIN_START_JOURNALED = 15;
  STREAM_START = 16;
  STREAM_END = 17;
  INTERACTIVE_SLIDE_CHANGE = 18;
  RECONNECT_SCENE_GRAPH_QUERY = 19;
  RECONNECT_SCENE_GRAPH_REPLY = 20;
  JOIN_END_INCREMENTAL_RECONNECT = 21;
  NODE_STATUS_CHANGE = 22;
  CLIENT_RENDERED = 23;
  BUZZ_APPROVAL_CHANGE = 24;
}

enum Axis {
  X = 0;
  Y = 1;
}

enum Access {
  READ_ONLY = 0;
  READ_WRITE = 1;
}

enum NodePhase {
  CREATED = 0;
  REMOVED = 1;
}

enum WindingRule {
  NONZERO = 0;
  ODD = 1;
}

enum NodeType {
  NONE = 0;
  DOCUMENT = 1;
  CANVAS = 2;
  GROUP = 3;
  FRAME = 4;
  BOOLEAN_OPERATION = 5;
  VECTOR = 6;
  STAR = 7;
  LINE = 8;
  ELLIPSE = 9;
  RECTANGLE = 10;
  REGULAR_POLYGON = 11;
  ROUNDED_RECTANGLE = 12;
  TEXT = 13;
  SLICE = 14;
  SYMBOL = 15;
  INSTANCE = 16;
  STICKY = 17;
  SHAPE_WITH_TEXT = 18;
  CONNECTOR = 19;
  CODE_BLOCK = 20;
  WIDGET = 21;
  STAMP = 22;
  MEDIA = 23;
  HIGHLIGHT = 24;
  SECTION = 25;
  SECTION_OVERLAY = 26;
  WASHI_TAPE = 27;
  VARIABLE = 28;
  TABLE = 29;
  TABLE_CELL = 30;
  VARIABLE_SET = 31;
  SLIDE = 32;
  ASSISTED_LAYOUT = 33;
  INTERACTIVE_SLIDE_ELEMENT = 34;
  VARIABLE_OVERRIDE = 35;
  MODULE = 36;
  SLIDE_GRID = 37;
  SLIDE_ROW = 38;
  RESPONSIVE_SET = 39;
  CODE_COMPONENT = 40;
  TEXT_PATH = 41;
  CODE_INSTANCE = 42;
  CODE_LIBRARY = 43;
  CODE_FILE = 44;
  CODE_LAYER = 45;
  BRUSH = 46;
  MANAGED_STRING = 47;
  TRANSFORM = 48;
  CMS_RICH_TEXT = 49;
  REPEATER = 50;
  JSX = 51;
  EMBEDDED_PROTOTYPE = 52;
  REACT_FIBER = 53;
  RESPONSIVE_NODE_SET = 54;
  WEBPAGE = 55;
  KEYFRAME = 56;
  KEYFRAME_TRACK = 57;
  ANIMATION_PRESET_INSTANCE = 58;
  CODE_EMBED = 59;
  BINARY_FILE = 60;
  SPEC_BLOCK = 61;
  TOOL_INSTANCE = 62;
  CUSTOM_EFFECT_INSTANCE = 63;
  NATIVE_CODE_LAYER_INSTANCE = 64;
}

enum ShapeWithTextType {
  SQUARE = 0;
  ELLIPSE = 1;
  DIAMOND = 2;
  TRIANGLE_UP = 3;
  TRIANGLE_DOWN = 4;
  ROUNDED_RECTANGLE = 5;
  PARALLELOGRAM_RIGHT = 6;
  PARALLELOGRAM_LEFT = 7;
  ENG_DATABASE = 8;
  ENG_QUEUE = 9;
  ENG_FILE = 10;
  ENG_FOLDER = 11;
  TRAPEZOID = 12;
  PREDEFINED_PROCESS = 13;
  SHIELD = 14;
  DOCUMENT_SINGLE = 15;
  DOCUMENT_MULTIPLE = 16;
  MANUAL_INPUT = 17;
  HEXAGON = 18;
  CHEVRON = 19;
  PENTAGON = 20;
  OCTAGON = 21;
  STAR = 22;
  PLUS = 23;
  ARROW_LEFT = 24;
  ARROW_RIGHT = 25;
  SUMMING_JUNCTION = 26;
  OR = 27;
  SPEECH_BUBBLE = 28;
  INTERNAL_STORAGE = 29;
}

enum BlendMode {
  PASS_THROUGH = 0;
  NORMAL = 1;
  DARKEN = 2;
  MULTIPLY = 3;
  LINEAR_BURN = 4;
  COLOR_BURN = 5;
  LIGHTEN = 6;
  SCREEN = 7;
  LINEAR_DODGE = 8;
  COLOR_DODGE = 9;
  OVERLAY = 10;
  SOFT_LIGHT = 11;
  HARD_LIGHT = 12;
  DIFFERENCE = 13;
  EXCLUSION = 14;
  HUE = 15;
  SATURATION = 16;
  COLOR = 17;
  LUMINOSITY = 18;
}

enum PaintType {
  SOLID = 0;
  GRADIENT_LINEAR = 1;
  GRADIENT_RADIAL = 2;
  GRADIENT_ANGULAR = 3;
  GRADIENT_DIAMOND = 4;
  IMAGE = 5;
  EMOJI = 6;
  VIDEO = 7;
  PATTERN = 8;
  NOISE = 9;
  CUSTOM = 10;
}

enum ImageScaleMode {
  STRETCH = 0;
  FIT = 1;
  FILL = 2;
  TILE = 3;
}

enum EffectType {
  INNER_SHADOW = 0;
  DROP_SHADOW = 1;
  FOREGROUND_BLUR = 2;
  BACKGROUND_BLUR = 3;
  REPEAT = 4;
  SYMMETRY = 5;
  GRAIN = 6;
  NOISE = 7;
  GLASS = 8;
  CUSTOM = 9;
}

enum TextCase {
  ORIGINAL = 0;
  UPPER = 1;
  LOWER = 2;
  TITLE = 3;
  SMALL_CAPS = 4;
  SMALL_CAPS_FORCED = 5;
}

enum TextDecoration {
  NONE = 0;
  UNDERLINE = 1;
  STRIKETHROUGH = 2;
}

enum TextDecorationStyle {
  SOLID = 0;
  DOTTED = 1;
  WAVY = 2;
}

enum LeadingTrim {
  NONE = 0;
  CAP_HEIGHT = 1;
}

enum NumberUnits {
  RAW = 0;
  PIXELS = 1;
  PERCENT = 2;
}

enum ConstraintType {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  STRETCH = 3;
  SCALE = 4;
  FIXED_MIN = 5;
  FIXED_MAX = 6;
}

enum StrokeAlign {
  CENTER = 0;
  INSIDE = 1;
  OUTSIDE = 2;
  OFFSET = 3;
}

enum StrokeCap {
  NONE = 0;
  ROUND = 1;
  SQUARE = 2;
  ARROW_LINES = 3;
  ARROW_EQUILATERAL = 4;
  DIAMOND_FILLED = 5;
  TRIANGLE_FILLED = 6;
  HIGHLIGHT = 7;
  WASHI_TAPE_1 = 8;
  WASHI_TAPE_2 = 9;
  WASHI_TAPE_3 = 10;
  WASHI_TAPE_4 = 11;
  WASHI_TAPE_5 = 12;
  WASHI_TAPE_6 = 13;
  CIRCLE_FILLED = 14;
  ERD_ZERO_OR_ONE = 15;
  ERD_EXACTLY_ONE = 16;
  ERD_ZERO_OR_MORE = 17;
  ERD_ONE_OR_MORE = 18;
  ERD_ONE = 19;
  ERD_MANY = 20;
}

enum StrokeJoin {
  MITER = 0;
  BEVEL = 1;
  ROUND = 2;
}

enum BooleanOperation {
  UNION = 0;
  INTERSECT = 1;
  SUBTRACT = 2;
  XOR = 3;
}

enum TextAlignHorizontal {
  LEFT = 0;
  CENTER = 1;
  RIGHT = 2;
  JUSTIFIED = 3;
}

enum TextAlignVertical {
  TOP = 0;
  CENTER = 1;
  BOTTOM = 2;
}

enum MouseCursor {
  DEFAULT = 0;
  CROSSHAIR = 1;
  EYEDROPPER = 2;
  HAND = 3;
  PAINT_BUCKET = 4;
  PEN = 5;
  PENCIL = 6;
  MARKER = 7;
  ERASER = 8;
  HIGHLIGHTER = 9;
  LASSO = 10;
}

enum VectorMirror {
  NONE = 0;
  ANGLE = 1;
  ANGLE_AND_LENGTH = 2;
}

enum DashMode {
  CLIP = 0;
  STRETCH = 1;
}

enum ImageType {
  PNG = 0;
  JPEG = 1;
  SVG = 2;
  PDF = 3;
  MP4 = 4;
  GIF = 5;
}

enum ExportConstraintType {
  CONTENT_SCALE = 0;
  CONTENT_WIDTH = 1;
  CONTENT_HEIGHT = 2;
}

enum LayoutGridType {
  MIN = 0;
  CENTER = 1;
  STRETCH = 2;
  MAX = 3;
}

enum LayoutGridPattern {
  STRIPES = 0;
  GRID = 1;
}

enum TextAutoResize {
  NONE = 0;
  WIDTH_AND_HEIGHT = 1;
  HEIGHT = 2;
}

enum TextTruncation {
  DISABLED = 0;
  ENDING = 1;
}

enum StyleSetType {
  PERSONAL = 0;
  TEAM = 1;
  CUSTOM = 2;
  FREQUENCY = 3;
  TEMPORARY = 4;
}

enum StyleSetContentType {
  SOLID = 0;
  GRADIENT = 1;
  IMAGE = 2;
}

enum StackMode {
  NONE = 0;
  HORIZONTAL = 1;
  VERTICAL = 2;
  GRID = 3;
}

enum StackAlign {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  BASELINE = 3;
}

enum StackCounterAlign {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  STRETCH = 3;
  AUTO = 4;
  BASELINE = 5;
}

enum StackJustify {
  MIN = 0;
  CENTER = 1;
  MAX = 2;
  SPACE_EVENLY = 3;
  SPACE_BETWEEN = 4;
}

enum GridChildAlign {
  AUTO = 0;
  MIN = 1;
  CENTER = 2;
  MAX = 3;
}

enum GridAutoTracks {
  NONE = 0;
  ROWS = 1;
}

enum StackSize {
  FIXED = 0;
  RESIZE_TO_FIT = 1;
  RESIZE_TO_FIT_WITH_IMPLICIT_SIZE = 2;
}

enum StackPositioning {
  AUTO = 0;
  ABSOLUTE = 1;
}

enum StackWrap {
  NO_WRAP = 0;
  WRAP = 1;
}

enum StackCounterAlignContent {
  AUTO = 0;
  SPACE_BETWEEN = 1;
}

enum ConnectionType {
  NONE = 0;
  INTERNAL_NODE = 1;
  URL = 2;
  BACK = 3;
  CLOSE = 4;
  SET_VARIABLE = 5;
  UPDATE_MEDIA_RUNTIME = 6;
  CONDITIONAL = 7;
  SET_VARIABLE_MODE = 8;
  OBJECT_ANIMATION = 9;
  UPDATE_ANIMATION_TIMELINE_STATE = 10;
}

enum InteractionType {
  ON_CLICK = 0;
  AFTER_TIMEOUT = 1;
  MOUSE_IN = 2;
  MOUSE_OUT = 3;
  ON_HOVER = 4;
  MOUSE_DOWN = 5;
  MOUSE_UP = 6;
  ON_PRESS = 7;
  NONE = 8;
  DRAG = 9;
  ON_KEY_DOWN = 10;
  ON_VOICE = 11;
  ON_MEDIA_HIT = 12;
  ON_MEDIA_END = 13;
  MOUSE_ENTER = 14;
  MOUSE_LEAVE = 15;
}

enum TransitionType {
  INSTANT_TRANSITION = 0;
  DISSOLVE = 1;
  FADE = 2;
  SLIDE_FROM_LEFT = 3;
  SLIDE_FROM_RIGHT = 4;
  SLIDE_FROM_TOP = 5;
  SLIDE_FROM_BOTTOM = 6;
  PUSH_FROM_LEFT = 7;
  PUSH_FROM_RIGHT = 8;
  PUSH_FROM_TOP = 9;
  PUSH_FROM_BOTTOM = 10;
  MOVE_FROM_LEFT = 11;
  MOVE_FROM_RIGHT = 12;
  MOVE_FROM_TOP = 13;
  MOVE_FROM_BOTTOM = 14;
  SLIDE_OUT_TO_LEFT = 15;
  SLIDE_OUT_TO_RIGHT = 16;
  SLIDE_OUT_TO_TOP = 17;
  SLIDE_OUT_TO_BOTTOM = 18;
  MOVE_OUT_TO_LEFT = 19;
  MOVE_OUT_TO_RIGHT = 20;
  MOVE_OUT_TO_TOP = 21;
  MOVE_OUT_TO_BOTTOM = 22;
  MAGIC_MOVE = 23;
  SMART_ANIMATE = 24;
  SCROLL_ANIMATE = 25;
}

enum EasingType {
  IN_CUBIC = 0;
  OUT_CUBIC = 1;
  INOUT_CUBIC = 2;
  LINEAR = 3;
  IN_BACK_CUBIC = 4;
  OUT_BACK_CUBIC = 5;
  INOUT_BACK_CUBIC = 6;
  CUSTOM_CUBIC = 7;
  SPRING = 8;
  GENTLE_SPRING = 9;
  CUSTOM_SPRING = 10;
  SPRING_PRESET_ONE = 11;
  SPRING_PRESET_TWO = 12;
  SPRING_PRESET_THREE = 13;
  HOLD = 14;
}

enum ScrollDirection {
  NONE = 0;
  HORIZONTAL = 1;
  VERTICAL = 2;
  BOTH = 3;
}

enum ScrollContractedState {
  EXPANDED = 0;
  CONTRACTED = 1;
}

struct GUID {
  uint sessionID;
  uint localID;
}

struct Color {
  float r;
  float g;
  float b;
  float a;
}

struct Vector {
  float x;
  float y;
}

struct Rect {
  float x;
  float y;
  float w;
  float h;
}

struct ColorStop {
  Color color;
  float position;
}

message ColorStopVar {
  Color color = 1;
  VariableData colorVar = 2;
  float position = 3;
}

struct Matrix {
  float m00;
  float m01;
  float m02;
  float m10;
  float m11;
  float m12;
}

struct ParentIndex {
  GUID guid;
  string position;
}

struct Number {
  float value;
  NumberUnits units;
}

struct FontName {
  string family;
  string style;
  string postscript;
}

enum FontVariantNumericFigure {
  NORMAL = 0;
  LINING = 1;
  OLDSTYLE = 2;
}

enum FontVariantNumericSpacing {
  NORMAL = 0;
  PROPORTIONAL = 1;
  TABULAR = 2;
}

enum FontVariantNumericFraction {
  NORMAL = 0;
  DIAGONAL = 1;
  STACKED = 2;
}

enum FontVariantCaps {
  NORMAL = 0;
  SMALL = 1;
  ALL_SMALL = 2;
  PETITE = 3;
  ALL_PETITE = 4;
  UNICASE = 5;
  TITLING = 6;
}

enum FontVariantPosition {
  NORMAL = 0;
  SUB = 1;
  SUPER = 2;
}

enum FontStyle {
  NORMAL = 0;
  ITALIC = 1;
}

enum SemanticWeight {
  NORMAL = 0;
  BOLD = 1;
}

enum SemanticItalic {
  NORMAL = 0;
  ITALIC = 1;
}

enum CodeSnapshotState {
  INITIAL = 0;
  SNAPSHOTTING = 1;
  OK = 2;
  SNAPSHOT_ERROR = 3;
  LLM_IN_PROGRESS = 4;
}

enum SnapshotCaptureMode {
  FULL = 0;
  PARTIAL = 1;
}

message CodeSourceInfo {
  string originReferenceId = 1;
  GUID originNodeId = 2;
  GUID linkedSnapshotId = 3;
  SnapshotCaptureMode captureMode = 4;
  string sourceBlobRef = 5;
  string sourceElementId = 6;
}

enum CodeObjectType {
  WEB_LAYER = 0;
  WEB_INTERACTION = 1;
  NATIVE_LAYER = 2;
  ANIMATION_PRESET = 3;
  TOOL = 4;
  CUSTOM_EFFECT = 5;
  PLUGIN = 6;
  WEB_LAYER_GENERIC = 7;
  CUSTOM_FILL = 8;
}

message CustomToolArtifactRef {
  string customToolId = 1;
  string customToolVersion = 2;
  string publishedCustomToolId = 3;
  string publishedCustomToolVersionId = 4;
}

enum LockMode {
  NONE = 0;
  ALL = 1;
  BACKGROUND_ONLY = 2;
}

enum OpenTypeFeature {
  PCAP = 0;
  C2PC = 1;
  CASE = 2;
  CPSP = 3;
  TITL = 4;
  UNIC = 5;
  ZERO = 6;
  SINF = 7;
  ORDN = 8;
  AFRC = 9;
  DNOM = 10;
  NUMR = 11;
  LIGA = 12;
  CLIG = 13;
  DLIG = 14;
  HLIG = 15;
  RLIG = 16;
  AALT = 17;
  CALT = 18;
  RCLT = 19;
  SALT = 20;
  RVRN = 21;
  VERT = 22;
  SWSH = 23;
  CSWH = 24;
  NALT = 25;
  CCMP = 26;
  STCH = 27;
  HIST = 28;
  SIZE = 29;
  ORNM = 30;
  ITAL = 31;
  RAND = 32;
  DTLS = 33;
  FLAC = 34;
  MGRK = 35;
  SSTY = 36;
  KERN = 37;
  FWID = 38;
  HWID = 39;
  HALT = 40;
  TWID = 41;
  QWID = 42;
  PWID = 43;
  JUST = 44;
  LFBD = 45;
  OPBD = 46;
  RTBD = 47;
  PALT = 48;
  PKNA = 49;
  LTRA = 50;
  LTRM = 51;
  RTLA = 52;
  RTLM = 53;
  ABRV = 54;
  ABVM = 55;
  ABVS = 56;
  VALT = 57;
  VHAL = 58;
  BLWF = 59;
  BLWM = 60;
  BLWS = 61;
  AKHN = 62;
  CJCT = 63;
  CFAR = 64;
  CPCT = 65;
  CURS = 66;
  DIST = 67;
  EXPT = 68;
  FALT = 69;
  FINA = 70;
  FIN2 = 71;
  FIN3 = 72;
  HALF = 73;
  HALN = 74;
  HKNA = 75;
  HNGL = 76;
  HOJO = 77;
  INIT = 78;
  ISOL = 79;
  JP78 = 80;
  JP83 = 81;
  JP90 = 82;
  JP04 = 83;
  LJMO = 84;
  LOCL = 85;
  MARK = 86;
  MEDI = 87;
  MED2 = 88;
  MKMK = 89;
  NLCK = 90;
  NUKT = 91;
  PREF = 92;
  PRES = 93;
  VPAL = 94;
  PSTF = 95;
  PSTS = 96;
  RKRF = 97;
  RPHF = 98;
  RUBY = 99;
  SMPL = 100;
  TJMO = 101;
  TNAM = 102;
  TRAD = 103;
  VATU = 104;
  VJMO = 105;
  VKNA = 106;
  VKRN = 107;
  VRTR = 108;
  VRT2 = 109;
  SS01 = 110;
  SS02 = 111;
  SS03 = 112;
  SS04 = 113;
  SS05 = 114;
  SS06 = 115;
  SS07 = 116;
  SS08 = 117;
  SS09 = 118;
  SS10 = 119;
  SS11 = 120;
  SS12 = 121;
  SS13 = 122;
  SS14 = 123;
  SS15 = 124;
  SS16 = 125;
  SS17 = 126;
  SS18 = 127;
  SS19 = 128;
  SS20 = 129;
  CV01 = 130;
  CV02 = 131;
  CV03 = 132;
  CV04 = 133;
  CV05 = 134;
  CV06 = 135;
  CV07 = 136;
  CV08 = 137;
  CV09 = 138;
  CV10 = 139;
  CV11 = 140;
  CV12 = 141;
  CV13 = 142;
  CV14 = 143;
  CV15 = 144;
  CV16 = 145;
  CV17 = 146;
  CV18 = 147;
  CV19 = 148;
  CV20 = 149;
  CV21 = 150;
  CV22 = 151;
  CV23 = 152;
  CV24 = 153;
  CV25 = 154;
  CV26 = 155;
  CV27 = 156;
  CV28 = 157;
  CV29 = 158;
  CV30 = 159;
  CV31 = 160;
  CV32 = 161;
  CV33 = 162;
  CV34 = 163;
  CV35 = 164;
  CV36 = 165;
  CV37 = 166;
  CV38 = 167;
  CV39 = 168;
  CV40 = 169;
  CV41 = 170;
  CV42 = 171;
  CV43 = 172;
  CV44 = 173;
  CV45 = 174;
  CV46 = 175;
  CV47 = 176;
  CV48 = 177;
  CV49 = 178;
  CV50 = 179;
  CV51 = 180;
  CV52 = 181;
  CV53 = 182;
  CV54 = 183;
  CV55 = 184;
  CV56 = 185;
  CV57 = 186;
  CV58 = 187;
  CV59 = 188;
  CV60 = 189;
  CV61 = 190;
  CV62 = 191;
  CV63 = 192;
  CV64 = 193;
  CV65 = 194;
  CV66 = 195;
  CV67 = 196;
  CV68 = 197;
  CV69 = 198;
  CV70 = 199;
  CV71 = 200;
  CV72 = 201;
  CV73 = 202;
  CV74 = 203;
  CV75 = 204;
  CV76 = 205;
  CV77 = 206;
  CV78 = 207;
  CV79 = 208;
  CV80 = 209;
  CV81 = 210;
  CV82 = 211;
  CV83 = 212;
  CV84 = 213;
  CV85 = 214;
  CV86 = 215;
  CV87 = 216;
  CV88 = 217;
  CV89 = 218;
  CV90 = 219;
  CV91 = 220;
  CV92 = 221;
  CV93 = 222;
  CV94 = 223;
  CV95 = 224;
  CV96 = 225;
  CV97 = 226;
  CV98 = 227;
  CV99 = 228;
}

struct ExportConstraint {
  ExportConstraintType type;
  float value;
}

struct GUIDMapping {
  GUID from;
  GUID to;
}

struct Blob {
  byte[] bytes;
}

message Image {
  byte[] hash = 1;
  string name = 2;
  uint dataBlob = 3;
}

message Video {
  byte[] hash = 1;
  string s3Url = 2;
}

message PasteSource {
  string srcFile = 1;
  GUID srcNode = 2;
}

struct FilterColorAdjust {
  float tint;
  float shadows;
  float highlights;
  float detail;
  float exposure;
  float vignette;
  float temperature;
  float vibrance;
}

message PaintFilterMessage {
  float tint = 1;
  float shadows = 2;
  float highlights = 3;
  float detail = 4;
  float exposure = 5;
  float vignette = 6;
  float temperature = 7;
  float vibrance = 8;
  float contrast = 9;
  float brightness = 10;
}

message Paint {
  PaintType type = 1;
  Color color = 2;
  float opacity = 3;
  bool visible = 4;
  BlendMode blendMode = 5;
  ColorStop[] stops = 6;
  Matrix transform = 7;
  Image image = 8;
  Image imageThumbnail = 9;
  Image animatedImage = 16;
  uint animationFrame = 17;
  ImageScaleMode imageScaleMode = 10;
  bool imageShouldColorManage = 22;
  float rotation = 11;
  float scale = 12;
  FilterColorAdjust filterColorAdjust = 13;
  PaintFilterMessage paintFilter = 14;
  uint[] emojiCodePoints = 15;
  Video video = 18;
  uint originalImageWidth = 19;
  uint originalImageHeight = 20;
  VariableData opacityVar = 38;
  VariableData colorVar = 21;
  VariableData imageVar = 31;
  ColorStopVar[] stopsVar = 23;
  string thumbHashBase64 = 24;
  byte[] thumbHash = 25;
  GUID sourceNodeId = 26;
  float spacing = 27;
  Vector patternSpacing = 37;
  PatternTileType patternTileType = 28;
  PatternAlignment verticalAlignment = 29;
  PatternAlignment horizontalAlignment = 30;
  GUID id = 32;
  string altText = 33;
  NoiseType noiseType = 34;
  float density = 35;
  Vector noiseSize = 36;
  CodeComponentId customEffectId = 39;
  ComponentPropAssignment[] componentPropAssignments = 40;
}

enum NoiseType {
  MULTITONE = 0;
  MONOTONE = 1;
  DUOTONE = 2;
}

enum PatternTileType {
  RECTANGULAR = 0;
  HORIZONTAL_HEXAGONAL = 1;
  VERTICAL_HEXAGONAL = 2;
}

enum PatternAlignment {
  START = 0;
  CENTER = 1;
  END = 2;
}

message FontMetaData {
  FontName key = 1;
  float fontLineHeight = 2;
  byte[] fontDigest = 3;
  FontStyle fontStyle = 4;
  int fontWeight = 5;
}

message FontVariation {
  uint axisTag = 1;
  string axisName = 2;
  float value = 3;
}

message TextData {
  string characters = 1;
  uint[] characterStyleIDs = 2;
  NodeChange[] styleOverrideTable = 3;
  TextLineData[] lines = 12;
  uint layoutVersion = 8;
  FontName[] fallbackFonts = 10;
  float minContentHeight = 17;
  Vector layoutSize = 4;
  Baseline[] baselines = 5;
  Glyph[] glyphs = 6;
  Decoration[] decorations = 7;
  Blockquote[] blockquotes = 16;
  FontMetaData[] fontMetaData = 9;
  HyperlinkBox[] hyperlinkBoxes = 11;
  int truncationStartIndex = 13;
  float truncatedHeight = 14;
  float[] logicalIndexToCharacterOffsetMap = 15;
  MentionBox[] mentionBoxes = 18;
  DerivedTextLineData[] derivedLines = 19;
}

message DerivedTextData {
  Vector layoutSize = 1;
  Baseline[] baselines = 2;
  Glyph[] glyphs = 3;
  Decoration[] decorations = 4;
  Blockquote[] blockquotes = 5;
  FontMetaData[] fontMetaData = 6;
  HyperlinkBox[] hyperlinkBoxes = 7;
  int truncationStartIndex = 8;
  float truncatedHeight = 9;
  float[] logicalIndexToCharacterOffsetMap = 10;
  MentionBox[] mentionBoxes = 11;
  DerivedTextLineData[] derivedLines = 12;
}

message HyperlinkBox {
  Rect bounds = 1;
  string url = 2;
  GUID guid = 3;
  CMSItemPageTarget cmsTarget = 5;
  bool openInNewTab = 6;
  int hyperlinkID = 4;
}

message MentionBox {
  Rect bounds = 1;
  uint startIndex = 2;
  uint endIndex = 3;
  bool isValid = 4;
  uint mentionKey = 5;
}

message Baseline {
  Vector position = 1;
  float width = 2;
  float lineY = 3;
  float lineHeight = 4;
  float lineAscent = 7;
  float ignoreLeadingTrim = 8;
  uint firstCharacter = 5;
  uint endCharacter = 6;
}

message Glyph {
  uint commandsBlob = 1;
  Vector position = 2;
  uint styleID = 3;
  float fontSize = 4;
  uint firstCharacter = 5;
  float advance = 6;
  uint[] emojiCodePoints = 7;
  EmojiImageSet emojiImageSet = 8;
  float rotation = 9;
}

message Decoration {
  Rect[] rects = 1;
  uint styleID = 2;
}

message Blockquote {
  Rect verticalBar = 1;
  Rect quoteMarkBounds = 2;
  uint styleID = 3;
}

message VectorData {
  uint vectorNetworkBlob = 1;
  Vector normalizedSize = 2;
  NodeChange[] styleOverrideTable = 3;
}

message TextPathStart {
  float tValue = 1;
  bool forward = 2;
}

message GUIDPath {
  GUID[] guids = 1;
}

message SymbolData {
  GUID symbolID = 1;
  NodeChange[] symbolOverrides = 2;
  float uniformScaleFactor = 3;
}

message GUIDPathMapping {
  GUID id = 1;
  GUIDPath path = 2;
}

message DerivedBreakpointData {
  NodeChange[] overrides = 1;
}

message NodeGenerationData {
  NodeChange[] overrides = 1;
  bool useFineGrainedSyncing = 2;
  NodeChange[] diffOnlyRemovals = 3;
}

message DerivedImmutableFrameData {
  NodeChange[] overrides = 1;
  uint version = 2;
}

message JsxData {
  NodeChange[] overrides = 1;
}

message DerivedJsxData {
  NodeChange[] overrides = 1;
}

message AssetIdMap {
  AssetIdEntry[] entries = 1;
}

message AssetIdEntry {
  string assetKey = 1;
  AssetId assetId = 2;
}

message AssetRef {
  string key = 1;
  string version = 2;
}

message AssetId {
  GUID guid = 1;
  AssetRef assetRef = 2;
  StateGroupId stateGroupId = 3;
  StyleId styleId = 4;
  SymbolId symbolId = 5;
  VariableID variableId = 6;
  VariableSetID variableSetId = 7;
}

message StateGroupId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message StyleId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message SymbolId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message VariableID {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message VariableOverrideId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message VariableSetID {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ModuleId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ResponsiveSetId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message WebpageId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ThemeID {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CodeLibraryId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CodeFileId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CodeComponentId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CanvasNodeId {
  GUID guid = 1;
  SymbolId symbolId = 2;
  StateGroupId stateGroupId = 3;
}

struct IndexRange {
  uint startIndex;
  uint endIndexExclusive;
}

struct CollaborativeTextOpID {
  uint sessionID;
  uint counterID;
}

enum CollaborativeTextOpType {
  INSERT = 0;
  DELETE = 1;
}

message CollaborativeTextStrippedOpRunWithIDs {
  CollaborativeTextOpID firstId = 1;
  uint runLength = 2;
  CollaborativeTextOpID[] parentIds = 3;
  CollaborativeTextOpID[] rebasedOnOpIds = 4;
}

message CollaborativeTextStrippedOpRunWithLoc {
  CollaborativeTextOpType type = 1;
  IndexRange range = 2;
  bool rangeShouldBeIteratedInReverse = 3;
  IndexRange contentBytesInBuffer = 4;
  IndexRange rebasedRange = 5;
}

message CollaborativeTextOpRun {
  CollaborativeTextOpID id = 1;
  CollaborativeTextOpID[] parentIds = 2;
  CollaborativeTextOpType type = 3;
  IndexRange range = 4;
  bool rangeShouldBeIteratedInReverse = 5;
  string content = 6;
  CollaborativeTextOpID[] rebasedOnOpIds = 7;
  IndexRange rebasedRange = 8;
}

message CollaborativePlainText {
  CollaborativeTextStrippedOpRunWithIDs[] historyOpsWithIds = 1;
  CollaborativeTextStrippedOpRunWithLoc[] historyOpsWithLoc = 2;
  byte[] historyStringContentBuffer = 3;
  CollaborativeTextOpRun[] changesToAppend = 4;
}

message CollaborativeTextSelection {
  GUID node = 1;
  uint field = 2;
  IndexRange selectedRange = 3;
  bool caretAtFront = 4;
  CollaborativeTextOpID[] textVersion = 5;
}

message ResponsiveTextStyleVariant {
  float minWidth = 1;
  NodeChange fields = 2;
  VariableData variableFontSize = 3;
  VariableData variableLineHeight = 4;
  VariableData variableLetterSpacing = 5;
  VariableData variableParagraphSpacing = 6;
  string name = 7;
}

enum FlappType {
  POLL = 0;
  EMBED = 1;
  FACEPILE = 2;
  ALIGNMENT = 3;
  YOUTUBE = 4;
}

message SlideThemeProps {
  string themeVersion = 1;
  VariableSetID variableSetId = 2;
  StyleId[] textStyleIds = 3;
  bool isTextColorManuallySelected = 4;
  bool isBorderColorManuallySelected = 5;
  AssetRef subscribedThemeRef = 6;
  uint schemaVersion = 7;
  bool isGeneratedFromDesign = 8;
}

message SlideThemeMap {
  SlideThemeMapEntry[] entries = 1;
}

message SlideThemeMapEntry {
  ThemeID themeId = 1;
  SlideThemeProps themeProps = 2;
}

message SharedSymbolReference {
  string fileKey = 1;
  GUID symbolID = 2;
  string versionHash = 3;
  GUIDPathMapping[] guidPathMappings = 4;
  byte[] bytes = 5;
  GUIDMapping[] libraryGUIDToSubscribingGUID = 6;
  string componentKey = 7;
  GUIDPathMapping[] unflatteningMappings = 8;
  bool isUnflattened = 9;
}

message SharedComponentMasterData {
  string componentKey = 1;
  GUIDPathMapping[] publishingGUIDPathToTeamLibraryGUID = 2;
  bool isUnflattened = 3;
}

message InstanceOverrideStash {
  GUIDPath overridePathOfSwappedInstance = 1;
  string componentKey = 2;
  NodeChange[] overrides = 3;
}

message InstanceOverrideStashV2 {
  GUIDPath overridePathOfSwappedInstance = 1;
  GUID localSymbolID = 2;
  NodeChange[] overrides = 3;
}

message ImportedCodeFileEntry {
  CodeFileId codeFileId = 1;
}

message ImportedCodeFiles {
  ImportedCodeFileEntry[] entries = 1;
}

enum BlurOpType {
  NORMAL = 0;
  PROGRESSIVE = 1;
}

enum RepeatType {
  LINEAR = 0;
  RADIAL = 1;
}

enum UnitType {
  PIXELS = 0;
  RELATIVE = 1;
}

enum RepeatOrder {
  FORWARD = 0;
  REVERSE = 1;
}

enum EffectAxis {
  X = 0;
  Y = 1;
  X_AND_Y = 2;
}

message Effect {
  EffectType type = 1;
  Vector offset = 3;
  float radius = 4;
  bool visible = 5;
  BlendMode blendMode = 6;
  float spread = 7;
  bool showShadowBehindNode = 8;
  VariableData radiusVar = 9;
  VariableData colorVar = 10;
  VariableData spreadVar = 11;
  VariableData xVar = 12;
  VariableData yVar = 13;
  uint count = 14;
  RepeatType repeatType = 15;
  EffectAxis axis = 16;
  UnitType unitType = 17;
  RepeatOrder order = 18;
  BlurOpType blurOpType = 19;
  Vector startOffset = 20;
  Vector endOffset = 28;
  float startRadius = 21;
  Color color = 2;
  Color secondaryColor = 24;
  Vector noiseSize = 22;
  uint seed = 29;
  bool clipToShape = 23;
  float density = 25;
  NoiseType noiseType = 26;
  float opacity = 27;
  float refractionRadius = 30;
  float specularAngle = 31;
  float specularIntensity = 32;
  float bevelSize = 33;
  float chromaticAberration = 34;
  float reflectionDistance = 35;
  float refractionIntensity = 36;
  VariableData refractionRadiusVar = 37;
  VariableData specularAngleVar = 38;
  VariableData specularIntensityVar = 39;
  VariableData chromaticAberrationVar = 40;
  VariableData splayVar = 41;
  VariableData refractionIntensityVar = 42;
  CodeComponentId customEffectId = 43;
  ComponentPropAssignment[] componentPropAssignments = 44;
  VariableData startRadiusVar = 45;
  VariableData startOffsetXVar = 46;
  VariableData startOffsetYVar = 47;
  VariableData endOffsetXVar = 48;
  VariableData endOffsetYVar = 49;
  VariableData noiseSizeXVar = 50;
  VariableData noiseSizeYVar = 51;
  VariableData densityVar = 52;
  VariableData effectOpacityVar = 53;
  VariableData secondaryColorVar = 54;
  GUID id = 55;
}

enum TransformModifierType {
  REPEAT = 0;
  SYMMETRY = 1;
  SKEW = 2;
}

message TransformModifier {
  TransformModifierType type = 1;
  Vector offset = 2;
  bool visible = 3;
  uint count = 4;
  RepeatType repeatType = 5;
  EffectAxis axis = 6;
  UnitType unitType = 7;
  RepeatOrder order = 8;
  float skewX = 9;
  float skewY = 10;
}

enum TransformSchemaType {
  NONE = 0;
  FIXED_ORDER = 1;
  FREEFORM = 2;
}

struct Matrix4f {
  float m00;
  float m01;
  float m02;
  float m03;
  float m10;
  float m11;
  float m12;
  float m13;
  float m20;
  float m21;
  float m22;
  float m23;
  float m30;
  float m31;
  float m32;
  float m33;
}

message FixedOrderTransform3d {
  float perspective = 1;
  float translateZ = 2;
  float rotateX = 3;
  float rotateY = 4;
  float rotateZ = 5;
}

enum TransformFnType {
  NONE = 0;
  MATRIX_3D = 1;
  PERSPECTIVE = 2;
  TRANSLATE_Z = 3;
  ROTATE_X = 4;
  ROTATE_Y = 5;
  ROTATE_Z = 6;
}

message TransformFnValue {
  Matrix4f matrix3d = 1;
  float perspective = 2;
  float rotateAngle = 3;
  float translateValue = 4;
}

message TransformFn {
  TransformFnType type = 1;
  TransformFnValue value = 2;
}

message TransformSchemaValue {
  FixedOrderTransform3d fixedOrderTransform3d = 1;
  TransformFn[] transformFunctions = 2;
}

message Transform3d {
  TransformSchemaType type = 1;
  TransformSchemaValue value = 2;
  bool backfaceHidden = 3;
}

struct NumberVector2D {
  Number x;
  Number y;
}

message Scene3d {
  float perspective = 1;
  NumberVector2D perspectiveOrigin = 2;
  bool preserve3d = 3;
}

message TransformOrigin {
  Number x = 1;
  Number y = 2;
}

message TransitionInfo {
  TransitionType type = 1;
  float duration = 2;
}

enum PrototypeDeviceType {
  NONE = 0;
  PRESET = 1;
  CUSTOM = 2;
  PRESENTATION = 3;
}

enum DeviceRotation {
  NONE = 0;
  CCW_90 = 1;
}

message PrototypeDevice {
  PrototypeDeviceType type = 1;
  Vector size = 2;
  string presetIdentifier = 3;
  DeviceRotation rotation = 4;
}

enum OverlayPositionType {
  CENTER = 0;
  TOP_LEFT = 1;
  TOP_CENTER = 2;
  TOP_RIGHT = 3;
  BOTTOM_LEFT = 4;
  BOTTOM_CENTER = 5;
  BOTTOM_RIGHT = 6;
  MANUAL = 7;
}

enum OverlayBackgroundInteraction {
  NONE = 0;
  CLOSE_ON_CLICK_OUTSIDE = 1;
}

enum OverlayBackgroundType {
  NONE = 0;
  SOLID_COLOR = 1;
}

message OverlayBackgroundAppearance {
  OverlayBackgroundType backgroundType = 1;
  Color backgroundColor = 2;
}

enum NavigationType {
  NAVIGATE = 0;
  OVERLAY = 1;
  SWAP = 2;
  SWAP_STATE = 3;
  SCROLL_TO = 4;
}

enum ExportColorProfile {
  DOCUMENT = 0;
  SRGB = 1;
  DISPLAY_P3_V4 = 2;
  CMYK = 3;
}

enum ExportBackgroundType {
  SOLID = 0;
  TRANSPARENT = 1;
  GRID = 2;
}

message ExportSettings {
  string suffix = 1;
  ImageType imageType = 2;
  ExportConstraint constraint = 3;
  bool svgDataName = 4;
  ExportSVGIDMode svgIDMode = 5;
  bool svgOutlineText = 6;
  bool contentsOnly = 7;
  bool svgForceStrokeMasks = 8;
  bool useAbsoluteBounds = 9;
  ExportColorProfile colorProfile = 10;
  float quality = 11;
  bool useBicubicSampler = 12;
  int frameRate = 13;
  int loopCount = 14;
  ExportBackgroundType backgroundType = 15;
}

enum ExportSVGIDMode {
  IF_NEEDED = 0;
  ALWAYS = 1;
}

message LayoutGrid {
  LayoutGridType type = 1;
  Axis axis = 2;
  bool visible = 3;
  int numSections = 4;
  float offset = 5;
  float sectionSize = 6;
  float gutterSize = 7;
  Color color = 8;
  LayoutGridPattern pattern = 9;
  VariableData numSectionsVar = 10;
  VariableData offsetVar = 11;
  VariableData sectionSizeVar = 12;
  VariableData gutterSizeVar = 13;
}

message Guide {
  Axis axis = 1;
  float offset = 2;
  GUID guid = 3;
}

message Path {
  WindingRule windingRule = 1;
  uint commandsBlob = 2;
  uint styleID = 3;
}

enum StyleType {
  NONE = 0;
  FILL = 1;
  STROKE = 2;
  TEXT = 3;
  EFFECT = 4;
  EXPORT = 5;
  GRID = 6;
  ANIMATION = 7;
}

enum BrushOrientation {
  FORWARD = 0;
  REVERSE = 1;
}

enum BrushType {
  STRETCH = 0;
  SCATTER = 1;
}

message DynamicStrokeSettings {
  float frequency = 1;
  float wiggle = 2;
  float smoothen = 3;
}

message ScatterStrokeSettings {
  float gap = 1;
  float wiggle = 2;
  float angularJitter = 3;
  float rotation = 4;
  float sizeJitter = 5;
}

message StretchStrokeSettings {
  BrushOrientation orientation = 1;
}

message StrokeData {
  Stroke[] strokes = 1;
  uint version = 2;
}

message Stroke {
  int strokeId = 1;
  float strokeWeight = 2;
  VariableData strokeWeightVar = 3;
  Paint[] strokePaint = 4;
  StyleId styleIdForStrokeFill = 5;
  StrokeAlign strokeAlign = 6;
  StrokeCap strokeCap = 7;
  Number strokeCapSize = 8;
  StrokeJoin strokeJoin = 9;
  float miterLimit = 10;
  float[] dashPattern = 11;
  OptionalVector pathTrim = 12;
  float strokeOffset = 13;
  bool isDeleted = 14;
}

message VariableWidthPoint {
  float position = 1;
  float ascent = 2;
  float descent = 3;
  int segmentId = 4;
}

message SharedStyleReference {
  string styleKey = 1;
  string versionHash = 2;
}

message SharedStyleMasterData {
  string styleKey = 1;
  string sortPosition = 2;
  string fileKey = 3;
}

enum ScrollBehavior {
  SCROLLS = 0;
  FIXED_WHEN_CHILD_OF_SCROLLING_FRAME = 1;
  STICKY_SCROLLS = 2;
}

message ArcData {
  float startingAngle = 1;
  float endingAngle = 2;
  float innerRadius = 3;
}

message SymbolLink {
  string uri = 1;
  string displayName = 2;
  string displayText = 3;
}

message PluginData {
  string pluginID = 1;
  string value = 2;
  string key = 3;
}

message PluginRelaunchData {
  string pluginID = 1;
  string message = 2;
  string command = 3;
  bool isDeleted = 4;
  CodeComponentId customToolId = 5;
}

message MultiplayerFieldVersion {
  uint counter = 1;
  uint sessionID = 2;
}

enum ConnectorMagnet {
  NONE = 0;
  AUTO = 1;
  TOP = 2;
  LEFT = 3;
  BOTTOM = 4;
  RIGHT = 5;
  CENTER = 6;
  AUTO_HORIZONTAL = 7;
  EDGE = 8;
  ABSOLUTE = 9;
}

message ConnectorEndpoint {
  GUID endpointNodeID = 1;
  Vector position = 2;
  ConnectorMagnet magnet = 3;
  Vector relativePosition = 4;
}

message ConnectorControlPoint {
  Vector position = 1;
  Vector axis = 2;
}

enum ConnectorTextSection {
  MIDDLE_TO_START = 0;
  MIDDLE_TO_END = 1;
}

enum ConnectorOffAxisOffset {
  NONE = 0;
  ABOVE = 1;
  BELOW = 2;
}

message ConnectorTextMidpoint {
  ConnectorTextSection section = 1;
  float offset = 2;
  ConnectorOffAxisOffset offAxisOffset = 3;
}

enum ConnectorLineStyle {
  ELBOWED = 0;
  STRAIGHT = 1;
  CURVED = 2;
}

enum ConnectorType {
  MANUAL = 0;
  DIAGRAM = 1;
}

enum AnnotationPropertyType {
  FILL = 0;
  STROKE = 1;
  WIDTH = 2;
  HEIGHT = 3;
  MIN_WIDTH = 4;
  MIN_HEIGHT = 5;
  MAX_WIDTH = 6;
  MAX_HEIGHT = 7;
  STROKE_WIDTH = 8;
  CORNER_RADIUS = 9;
  EFFECT = 10;
  TEXT_STYLE = 11;
  TEXT_ALIGN_HORIZONTAL = 12;
  FONT_FAMILY = 13;
  FONT_SIZE = 14;
  FONT_WEIGHT = 15;
  LINE_HEIGHT = 16;
  LETTER_SPACING = 17;
  STACK_SPACING = 18;
  STACK_PADDING = 19;
  STACK_MODE = 20;
  STACK_ALIGNMENT = 21;
  OPACITY = 22;
  COMPONENT = 23;
  FONT_STYLE = 24;
  GRID_ROW_GAP = 25;
  GRID_COLUMN_GAP = 26;
  GRID_ROW_COUNT = 27;
  GRID_COLUMN_COUNT = 28;
  GRID_ROW_ANCHOR_INDEX = 29;
  GRID_COLUMN_ANCHOR_INDEX = 30;
  GRID_ROW_SPAN = 31;
  GRID_COLUMN_SPAN = 32;
}

message AnnotationProperty {
  AnnotationPropertyType type = 1;
}

enum AnnotationCategoryPreset {
  NONE = 0;
  ACCESSIBILITY = 1;
  BEHAVIOR = 2;
  CONTENT = 3;
  DEVELOPMENT = 4;
  INTERACTION = 5;
}

enum AnnotationCategoryColor {
  YELLOW = 0;
  ORANGE = 1;
  RED = 2;
  PINK = 3;
  VIOLET = 4;
  BLUE = 5;
  TEAL = 6;
  GREEN = 7;
}

message AnnotationCategoryCustom {
  AnnotationCategoryColor color = 1;
  Color customColor = 2;
  string label = 3;
}

message AnnotationCategory {
  GUID id = 1;
  AnnotationCategoryPreset preset = 2;
  AnnotationCategoryCustom custom = 3;
}

message AnnotationCategories {
  uint version = 1;
  AnnotationCategory[] items = 2;
}

message Annotation {
  string label = 1;
  AnnotationProperty[] properties = 2;
  string labelV2 = 3;
  GUID categoryId = 4;
}

enum AnnotationMeasurementNodeSide {
  TOP = 0;
  BOTTOM = 1;
  LEFT = 2;
  RIGHT = 3;
}

message AnnotationMeasurement {
  GUID id = 1;
  GUID fromNode = 2;
  GUID toNode = 3;
  AnnotationMeasurementNodeSide fromNodeSide = 4;
  bool toSameSide = 5;
  float innerOffsetRelative = 6;
  float outerOffsetFixed = 7;
  GUIDPath toNodeStablePath = 8;
  string freeText = 9;
}

message LibraryMoveInfo {
  string oldKey = 1;
  string pasteFileKey = 2;
}

message LibraryMoveHistoryItem {
  GUID sourceNodeId = 1;
  string sourceComponentKey = 2;
}

message DeveloperRelatedLink {
  string nodeId = 1;
  string fileKey = 2;
  string linkName = 3;
  string linkUrl = 4;
}

message WidgetPointer {
  GUID nodeId = 1;
}

message EditInfo {
  string timestampIso8601 = 1;
  string userId = 2;
  uint lastEditedAt = 3;
  uint createdAt = 4;
}

enum EditorType {
  DESIGN = 0;
  WHITEBOARD = 1;
  SLIDES = 2;
  DEV_HANDOFF = 3;
  SITES = 4;
  COOPER = 5;
  ILLUSTRATION = 6;
  FIGMAKE = 7;
  FIGSPEC = 8;
}

enum MaskType {
  ALPHA = 0;
  OUTLINE = 1;
  LUMINANCE = 2;
}

enum ModuleType {
  NONE = 0;
  SINGLE_NODE = 1;
  MULTI_NODE = 2;
}

enum SectionStatus {
  NONE = 0;
  BUILD = 1;
  COMPLETED = 2;
}

message SectionStatusInfo {
  SectionStatus status = 1;
  uint lastUpdateUnixTimestamp = 2;
  string description = 3;
  string userId = 4;
  SectionStatus prevStatus = 5;
}

message BuzzApprovalRequestInfo {
  string requestId = 1;
  string requesterUserId = 2;
  uint requestedAt = 3;
  string[] reviewerUserIds = 4;
  string title = 5;
  string note = 6;
  GUID[] assetsInRequest = 7;
}

message BuzzApprovalRequests {
  BuzzApprovalRequestInfo[] requests = 1;
}

enum BuzzApprovalNodeStatus {
  NONE = 0;
  IN_REVIEW = 1;
  APPROVED = 2;
  CHANGES_REQUESTED = 3;
}

message BuzzApprovalNodeStatusInfo {
  BuzzApprovalNodeStatus currentStatus = 1;
  bool wasPreviouslyApproved = 2;
  uint[] approvalRevokedAtHistory = 3;
}

message CodeEmbedInfo {
  string url = 1;
  string srcUrl = 2;
  string title = 3;
  string thumbnailImageHash = 4;
  bool isPublishedSite = 5;
}

enum VariableTimingDisplayUnit {
  MILLISECONDS = 0;
  SECONDS = 1;
}

message NodeChange {
  GUID guid = 1;
  uint guidTag = 53;
  NodePhase phase = 2;
  uint phaseTag = 54;
  ParentIndex parentIndex = 3;
  uint parentIndexTag = 55;
  NodeType type = 4;
  uint typeTag = 56;
  string name = 5;
  uint nameTag = 57;
  bool isPublishable = 174;
  string description = 318;
  LibraryMoveInfo libraryMoveInfo = 256;
  LibraryMoveHistoryItem[] libraryMoveHistory = 281;
  string key = 319;
  AssetIdMap fileAssetIds = 383;
  uint styleID = 49;
  uint styleIDTag = 101;
  bool isFillStyle = 157;
  bool isStrokeStyle = 161;
  bool isOverrideOverTextStyle = 376;
  StyleType styleType = 163;
  string styleDescription = 191;
  string version = 171;
  string userFacingVersion = 399;
  string sortPosition = 320;
  SharedStyleMasterData ojansSuperSecretNodeField = 345;
  SharedStyleMasterData sevMoonlitLilyData = 348;
  bool isSoftDeletedStyle = 176;
  bool isNonUpdateable = 177;
  SharedStyleMasterData sharedStyleMasterData = 172;
  SharedStyleReference sharedStyleReference = 173;
  GUID inheritFillStyleID = 158;
  GUID inheritStrokeStyleID = 162;
  GUID inheritTextStyleID = 167;
  GUID inheritExportStyleID = 168;
  GUID inheritEffectStyleID = 169;
  GUID inheritGridStyleID = 170;
  GUID inheritFillStyleIDForStroke = 185;
  StyleId styleIdForFill = 332;
  StyleId styleIdForStrokeFill = 333;
  StyleId styleIdForText = 334;
  StyleId styleIdForEffect = 335;
  StyleId styleIdForGrid = 336;
  StyleAnimation[] styleAnimations = 580;
  Paint[] backgroundPaints = 193;
  GUID inheritFillStyleIDForBackground = 194;
  bool isStateGroup = 225;
  StateGroupPropertyValueOrder[] stateGroupPropertyValueOrders = 238;
  PartialPasteAnnotation partialPasteAnnotation = 581;
  SharedSymbolReference sharedSymbolReference = 122;
  bool isSymbolPublishable = 123;
  GUIDPathMapping[] sharedSymbolMappings = 124;
  string sharedSymbolVersion = 126;
  SharedComponentMasterData sharedComponentMasterData = 152;
  string symbolDescription = 144;
  GUIDPathMapping[] unflatteningMappings = 164;
  GUIDPathMapping[] forceUnflatteningMappings = 228;
  string publishFile = 214;
  string sourceLibraryKey = 395;
  GUID publishID = 215;
  string componentKey = 216;
  bool isC2 = 217;
  string publishedVersion = 218;
  string originComponentKey = 252;
  ComponentPropDef[] componentPropDefs = 266;
  ComponentPropRef[] componentPropRefs = 267;
  VariantPropSpec[] variantPropSpecs = 483;
  SymbolData symbolData = 113;
  uint symbolDataTag = 114;
  NodeChange[] derivedSymbolData = 125;
  bool nestedInstanceResizeEnabled = 394;
  GUID overriddenSymbolID = 143;
  ComponentPropAssignment[] componentPropAssignments = 268;
  bool propsAreBubbled = 305;
  InstanceOverrideStash[] overrideStash = 248;
  InstanceOverrideStashV2[] overrideStashV2 = 250;
  GUIDPath guidPath = 111;
  uint guidPathTag = 112;
  int overrideLevel = 321;
  ModuleType moduleType = 382;
  bool isSlot = 463;
  bool isSlotContent = 495;
  float fontSize = 21;
  uint fontSizeTag = 73;
  float paragraphIndent = 22;
  uint paragraphIndentTag = 74;
  float paragraphSpacing = 23;
  uint paragraphSpacingTag = 75;
  TextAlignHorizontal textAlignHorizontal = 32;
  uint textAlignHorizontalTag = 84;
  TextAlignVertical textAlignVertical = 33;
  uint textAlignVerticalTag = 85;
  TextCase textCase = 34;
  uint textCaseTag = 86;
  TextDecoration textDecoration = 35;
  uint textDecorationTag = 87;
  Number lineHeight = 40;
  uint lineHeightTag = 92;
  FontName fontName = 41;
  uint fontNameTag = 93;
  TextData textData = 42;
  uint textDataTag = 94;
  DerivedTextData derivedTextData = 359;
  bool fontVariantCommonLigatures = 127;
  bool fontVariantContextualLigatures = 128;
  bool fontVariantDiscretionaryLigatures = 129;
  bool fontVariantHistoricalLigatures = 130;
  bool fontVariantOrdinal = 131;
  bool fontVariantSlashedZero = 132;
  FontVariantNumericFigure fontVariantNumericFigure = 133;
  FontVariantNumericSpacing fontVariantNumericSpacing = 134;
  FontVariantNumericFraction fontVariantNumericFraction = 135;
  FontVariantCaps fontVariantCaps = 136;
  FontVariantPosition fontVariantPosition = 137;
  Number letterSpacing = 165;
  string fontVersion = 202;
  LeadingTrim leadingTrim = 322;
  bool hangingPunctuation = 337;
  bool hangingList = 339;
  bool fallbackGlyphs = 550;
  int maxLines = 351;
  ResponsiveTextStyleVariant[] responsiveTextStyleVariants = 417;
  SectionStatus sectionStatus = 352;
  SectionStatusInfo sectionStatusInfo = 355;
  uint textUserLayoutVersion = 203;
  uint textExplicitLayoutVersion = 396;
  OpenTypeFeature[] toggledOnOTFeatures = 205;
  OpenTypeFeature[] toggledOffOTFeatures = 206;
  Hyperlink hyperlink = 223;
  Mention mention = 340;
  FontVariation[] fontVariations = 260;
  uint textBidiVersion = 279;
  TextTruncation textTruncation = 280;
  bool hasHadRTLText = 292;
  EmojiImageSet emojiImageSet = 391;
  string slideThumbnailHash = 392;
  bool visible = 6;
  uint visibleTag = 58;
  bool locked = 7;
  uint lockedTag = 59;
  LockMode lockMode = 434;
  float opacity = 8;
  uint opacityTag = 60;
  BlendMode blendMode = 9;
  uint blendModeTag = 61;
  Vector size = 11;
  uint sizeTag = 63;
  Matrix transform = 12;
  uint transformTag = 64;
  float[] dashPattern = 13;
  uint dashPatternTag = 65;
  bool mask = 16;
  uint maskTag = 68;
  Vector rotationOrigin = 424;
  bool maskIsOutline = 18;
  uint maskIsOutlineTag = 70;
  MaskType maskType = 317;
  float backgroundOpacity = 19;
  uint backgroundOpacityTag = 71;
  float cornerRadius = 20;
  uint cornerRadiusTag = 72;
  float strokeWeight = 26;
  uint strokeWeightTag = 78;
  StrokeAlign strokeAlign = 29;
  uint strokeAlignTag = 81;
  StrokeCap strokeCap = 30;
  uint strokeCapTag = 82;
  Number strokeCapSize = 497;
  StrokeJoin strokeJoin = 31;
  uint strokeJoinTag = 83;
  Paint[] fillPaints = 38;
  uint fillPaintsTag = 90;
  Paint[] strokePaints = 39;
  uint strokePaintsTag = 91;
  Effect[] effects = 43;
  uint effectsTag = 95;
  Color backgroundColor = 50;
  uint backgroundColorTag = 102;
  Path[] fillGeometry = 51;
  uint fillGeometryTag = 103;
  Path[] strokeGeometry = 52;
  uint strokeGeometryTag = 104;
  Path[] offsetFillMaskGeometry = 564;
  Paint[] textDecorationFillPaints = 411;
  bool textDecorationSkipInk = 412;
  Number textUnderlineOffset = 413;
  Number textDecorationThickness = 415;
  TextDecorationStyle textDecorationStyle = 416;
  TransformModifier[] transformModifiers = 455;
  Transform3d transform3d = 570;
  StrokeData strokeData = 571;
  Scene3d scene3d = 572;
  TransformOrigin transformOrigin = 587;
  float rectangleTopLeftCornerRadius = 145;
  float rectangleTopRightCornerRadius = 146;
  float rectangleBottomLeftCornerRadius = 147;
  float rectangleBottomRightCornerRadius = 148;
  bool rectangleCornerRadiiIndependent = 149;
  bool rectangleCornerToolIndependent = 150;
  bool proportionsConstrained = 151;
  OptionalVector targetAspectRatio = 423;
  bool useAbsoluteBounds = 258;
  bool borderTopHidden = 287;
  bool borderBottomHidden = 288;
  bool borderLeftHidden = 289;
  bool borderRightHidden = 290;
  bool bordersTakeSpace = 294;
  float borderTopWeight = 295;
  float borderBottomWeight = 296;
  float borderLeftWeight = 297;
  float borderRightWeight = 298;
  bool borderStrokeWeightsIndependent = 299;
  ConstraintType horizontalConstraint = 28;
  uint horizontalConstraintTag = 80;
  StackMode stackMode = 105;
  uint stackModeTag = 106;
  float stackSpacing = 107;
  uint stackSpacingTag = 108;
  float stackPadding = 109;
  uint stackPaddingTag = 110;
  StackCounterAlign stackCounterAlign = 120;
  StackJustify stackJustify = 121;
  StackAlign stackAlign = 208;
  float stackHorizontalPadding = 209;
  float stackVerticalPadding = 210;
  StackSize stackWidth = 211;
  StackSize stackHeight = 212;
  StackSize stackPrimarySizing = 229;
  StackJustify stackPrimaryAlignItems = 230;
  StackAlign stackCounterAlignItems = 231;
  float stackChildPrimaryGrow = 232;
  float stackPaddingRight = 233;
  float stackPaddingBottom = 234;
  StackCounterAlign stackChildAlignSelf = 236;
  StackPositioning stackPositioning = 269;
  bool stackReverseZIndex = 271;
  StackWrap stackWrap = 323;
  float stackCounterSpacing = 324;
  OptionalVector minSize = 325;
  OptionalVector maxSize = 326;
  StackCounterAlignContent stackCounterAlignContent = 343;
  int[] sortedMovingChildIndices = 406;
  uint stackLayoutVersion = 574;
  GUIDPositionMap gridRows = 435;
  GUIDPositionMap gridColumns = 436;
  float gridRowGap = 437;
  float gridColumnGap = 438;
  GUID gridRowAnchor = 439;
  GUID gridColumnAnchor = 440;
  uint gridRowSpan = 441;
  uint gridColumnSpan = 442;
  GUIDGridTrackSizeMap gridColumnsSizing = 474;
  GUIDGridTrackSizeMap gridRowsSizing = 475;
  GridChildAlign gridChildVerticalAlign = 476;
  GridChildAlign gridChildHorizontalAlign = 477;
  GridAutoTracks gridAutoTracks = 555;
  bool gridReflowEnabled = 556;
  bool isSnakeGameBoard = 344;
  GUID transitionNodeID = 139;
  GUID prototypeStartNodeID = 140;
  Color prototypeBackgroundColor = 141;
  TransitionInfo transitionInfo = 153;
  TransitionType transitionType = 154;
  float transitionDuration = 155;
  EasingType easingType = 156;
  bool transitionPreserveScroll = 181;
  ConnectionType connectionType = 182;
  string connectionURL = 183;
  PrototypeDevice prototypeDevice = 184;
  InteractionType interactionType = 187;
  float transitionTimeout = 188;
  bool interactionMaintained = 189;
  float interactionDuration = 190;
  bool destinationIsOverlay = 192;
  bool transitionShouldSmartAnimate = 207;
  PrototypeInteraction[] prototypeInteractions = 226;
  PrototypeInteraction[] objectAnimations = 426;
  PrototypeStartingPoint prototypeStartingPoint = 249;
  PluginData[] pluginData = 204;
  PluginRelaunchData[] pluginRelaunchData = 219;
  ConnectorEndpoint connectorStart = 242;
  ConnectorEndpoint connectorEnd = 243;
  ConnectorLineStyle connectorLineStyle = 244;
  StrokeCap connectorStartCap = 245;
  StrokeCap connectorEndCap = 246;
  ConnectorControlPoint[] connectorControlPoints = 253;
  ConnectorControlPoint[] connectorBezierControlPoints = 479;
  ConnectorTextMidpoint connectorTextMidpoint = 255;
  ConnectorType connectorType = 373;
  int connectorVersion = 533;
  Annotation[] annotations = 369;
  AnnotationMeasurement[] measurements = 384;
  AnnotationCategories annotationCategories = 453;
  ShapeWithTextType shapeWithTextType = 241;
  float shapeUserHeight = 247;
  bool isStrokePaintDerived = 530;
  DerivedImmutableFrameData derivedImmutableFrameData = 254;
  MultiplayerFieldVersion derivedImmutableFrameDataVersion = 338;
  NodeGenerationData nodeGenerationData = 240;
  JsxData jsxData = 491;
  DerivedJsxData derivedJsxData = 492;
  string stableKey = 493;
  CodeBlockLanguage codeBlockLanguage = 259;
  CodeBlockTheme codeBlockTheme = 433;
  LinkPreviewData linkPreviewData = 278;
  bool shapeTruncates = 282;
  bool sectionContentsHidden = 283;
  VideoPlayback videoPlayback = 300;
  StampData stampData = 301;
  SectionPresetInfo sectionPresetInfo = 370;
  PlatformShapeDefinition platformShapeDefinition = 409;
  MultiplayerMap widgetSyncedState = 273;
  uint widgetSyncCursor = 274;
  WidgetDerivedSubtreeCursor widgetDerivedSubtreeCursor = 275;
  WidgetPointer widgetCachedAncestor = 276;
  WidgetInputBehavior widgetInputBehavior = 285;
  string widgetTooltip = 286;
  WidgetHoverStyle widgetHoverStyle = 291;
  bool isWidgetStickable = 293;
  bool shouldHideCursorsOnWidgetHover = 360;
  WidgetMetadata widgetMetadata = 262;
  WidgetEvent[] widgetEvents = 263;
  WidgetPropertyMenuItem[] widgetPropertyMenuItems = 265;
  WidgetInputTextNodeType widgetInputTextNodeType = 401;
  MultiplayerMap jsxProps = 489;
  TableRowColumnPositionMap tableRowPositions = 308;
  TableRowColumnPositionMap tableColumnPositions = 309;
  TableRowColumnSizeMap tableRowHeights = 310;
  TableRowColumnSizeMap tableColumnWidths = 311;
  TableMergedCellMap tableMergedCells = 538;
  MultiplayerMap interactiveSlideConfigData = 371;
  MultiplayerMap interactiveSlideParticipantData = 372;
  FlappType flappType = 402;
  bool isEmbeddedPrototype = 486;
  string slideSpeakerNotes = 389;
  bool isSkippedSlide = 410;
  MultiplayerMap presentationOutlines = 573;
  ThemeID themeID = 379;
  SlideThemeData slideThemeData = 381;
  SlideThemeMap slideThemeMap = 390;
  string slideTemplateFileKey = 393;
  SlideNumber slideNumber = 443;
  string slideNumberSeparator = 456;
  GUID diagramParentId = 363;
  GUID layoutRoot = 362;
  string layoutPosition = 364;
  DiagramLayoutRuleType diagramLayoutRuleType = 366;
  DiagramParentIndex diagramParentIndex = 367;
  DiagramLayoutPaused diagramLayoutPaused = 368;
  bool isPageDivider = 380;
  InternalEnumForTest internalEnumForTest = 251;
  InternalDataForTest internalDataForTest = 257;
  bool autoRename = 14;
  uint autoRenameTag = 66;
  bool backgroundEnabled = 15;
  uint backgroundEnabledTag = 67;
  bool exportContentsOnly = 17;
  uint exportContentsOnlyTag = 69;
  float miterLimit = 25;
  uint miterLimitTag = 77;
  float textTracking = 27;
  uint textTrackingTag = 79;
  ConstraintType verticalConstraint = 37;
  uint verticalConstraintTag = 89;
  ExportSettings[] exportSettings = 45;
  uint exportSettingsTag = 97;
  TextAutoResize textAutoResize = 46;
  uint textAutoResizeTag = 98;
  LayoutGrid[] layoutGrids = 47;
  uint layoutGridsTag = 99;
  bool frameMaskDisabled = 115;
  uint frameMaskDisabledTag = 116;
  bool resizeToFit = 117;
  uint resizeToFitTag = 118;
  BooleanOperation booleanOperation = 36;
  uint booleanOperationTag = 88;
  VectorMirror handleMirroring = 44;
  uint handleMirroringTag = 96;
  uint count = 10;
  uint countTag = 62;
  float starInnerScale = 24;
  uint starInnerScaleTag = 76;
  ArcData arcData = 195;
  VectorData vectorData = 48;
  uint vectorDataTag = 100;
  uint vectorOperationVersion = 425;
  TextPathStart textPathStart = 432;
  bool exportBackgroundDisabled = 119;
  Guide[] guides = 138;
  bool internalOnly = 142;
  ScrollDirection scrollDirection = 159;
  float cornerSmoothing = 160;
  Vector scrollOffset = 166;
  bool exportTextAsSVGText = 175;
  ScrollContractedState scrollContractedState = 178;
  Vector contractedSize = 179;
  string fixedChildrenDivider = 180;
  ScrollBehavior scrollBehavior = 186;
  int derivedSymbolDataLayoutVersion = 196;
  NavigationType navigationType = 197;
  OverlayPositionType overlayPositionType = 198;
  Vector overlayRelativePosition = 199;
  OverlayBackgroundInteraction overlayBackgroundInteraction = 200;
  OverlayBackgroundAppearance overlayBackgroundAppearance = 201;
  GUID overrideKey = 213;
  bool containerSupportsFillStrokeAndCorners = 220;
  StackSize stackCounterSizing = 221;
  bool containersSupportFillStrokeAndCorners = 222;
  KeyTrigger keyTrigger = 224;
  string voiceEventPhrase = 227;
  GUID[] ancestorPathBeforeDeletion = 235;
  SymbolLink[] symbolLinks = 237;
  TextListData textListData = 239;
  bool detachOpticalSizeFromFontSize = 261;
  float listSpacing = 264;
  EmbedData embedData = 270;
  RichMediaData richMediaData = 272;
  MultiplayerMap renderedSyncedState = 277;
  bool simplifyInstancePanels = 284;
  HTMLTag accessibleHTMLTag = 302;
  ARIARole ariaRole = 303;
  ARIAAttributesMap ariaAttributes = 357;
  string accessibleLabel = 304;
  bool isDecorativeImage = 490;
  VariableData variableData = 306;
  VariableDataMap variableConsumptionMap = 307;
  VariableModeBySetMap variableModeBySetMap = 316;
  VariableSetMode[] variableSetModes = 312;
  VariableSetID variableSetID = 313;
  VariableResolvedDataType variableResolvedType = 314;
  VariableDataValues variableDataValues = 315;
  string variableTokenName = 350;
  VariableTimingDisplayUnit timingDisplayUnit = 566;
  VariableScope[] variableScopes = 353;
  VariableDataMap parameterConsumptionMap = 445;
  CodeSyntaxMap codeSyntax = 358;
  PasteSource pasteSource = 388;
  EditorType pageType = 397;
  GUID strokeBrushGuid = 446;
  uint64 strokeSeed = 482;
  VariableWidthPoint[] variableWidthPoints = 447;
  DynamicStrokeSettings dynamicStrokeSettings = 448;
  ScatterStrokeSettings scatterStrokeSettings = 449;
  StretchStrokeSettings stretchStrokeSettings = 450;
  Matrix[] scatterBrushTransforms = 488;
  BrushType brushType = 452;
  OptionalVector pathTrim = 542;
  float strokeOffset = 554;
  VariableSetID backingVariableSetId = 377;
  VariableID overriddenVariableId = 464;
  VariableIdOrVariableOverrideId backingVariableId = 378;
  bool isCollectionExtendable = 385;
  string rootVariableKey = 386;
  InheritedVariablesData inheritedVariableIds = 517;
  HandoffStatusMap handoffStatusMap = 361;
  AgendaPositionMap agendaPositionMap = 327;
  AgendaMetadataMap agendaMetadataMap = 328;
  MigrationStatus migrationStatus = 329;
  bool isSoftDeleted = 330;
  EditInfo editInfo = 331;
  ColorProfile colorProfile = 341;
  SymbolId detachedSymbolId = 342;
  ChildReadingDirection childReadingDirection = 346;
  string readingIndex = 347;
  DocumentColorProfile documentColorProfile = 349;
  DeveloperRelatedLink[] developerRelatedLinks = 354;
  string slideActiveThemeLibKey = 356;
  EditScopeInfo editScopeInfo = 365;
  SemanticWeight semanticWeight = 374;
  SemanticItalic semanticItalic = 375;
  bool areSlidesManuallyIndented = 403;
  bool isResponsiveSet = 387;
  DerivedBreakpointData derivedBreakpointData = 500;
  GUID defaultResponsiveSetId = 398;
  bool isPrimaryBreakpoint = 458;
  GUID primaryResponsiveNodeId = 457;
  GUID multiEditGlueId = 462;
  float breakpointMinWidth = 501;
  bool isBreakpointInFocus = 522;
  ResponsiveSetSettings responsiveSetSettings = 400;
  NodeBehaviors behaviors = 404;
  string sourceCode = 414;
  CollaborativeTextOpID[] sourceCodeCollaborativeTextVersion = 534;
  CollaborativePlainText collaborativeSourceCode = 444;
  CodeLibraryId belongsToCodeLibraryId = 427;
  ImportedCodeFiles importedCodeFiles = 467;
  CanvasNodeId codeFileCanvasNodeId = 468;
  bool isEntrypointCodeFile = 498;
  string componentOrStateGroupKey = 502;
  uint componentOrStateGroupVersion = 503;
  string sourceCodeLibraryKey = 504;
  string[] sourceCodeLibraryKeys = 515;
  UsedMakeLibrary[] usedMakeLibraries = 524;
  string makeLibraryComponentId = 518;
  bool shouldHidePreviewForMakeKitCreation = 520;
  bool isMakeKit = 551;
  PrototypeDevice codePreviewSettings = 531;
  CodeExample[] codeExamples = 525;
  CodeFileId exportedFromCodeFileId = 428;
  string codeExportName = 430;
  string codeComponentDescription = 547;
  CodeComponentId backingCodeComponentId = 429;
  bool isMainCodeComponent = 487;
  CodeSnapshotState codeSnapshotState = 431;
  NodeChatMessage[] chatMessages = 451;
  NodeChatCompressionState chatCompressionState = 485;
  AIChatThread aiChatThread = 496;
  string codeChatMessagesKey = 484;
  CodeSnapshot codeSnapshot = 459;
  CodeSnapshotLayers codeSnapshotLayers = 589;
  uint codeSnapshotInvalidatedAt = 480;
  bool isCodeBehavior = 465;
  bool autoForkCode = 469;
  bool hasBeenManuallyRenamed = 470;
  bool codeCreatedFromDesign = 471;
  CanvasNodeId codeCreatedFromDesignNodeId = 481;
  ImageImportMap imageImports = 473;
  CodeObjectType codeObjectType = 516;
  string codeFilePath = 472;
  CodeBehaviorData codeBehaviorData = 478;
  uint codeLibraryFormat = 519;
  bool isCodePreviewPlayingOnCanvas = 527;
  CodeEmbedInfo codeEmbedInfo = 532;
  bool isEmbedCodeLayer = 546;
  CodeSourceInfo codeSourceInfo = 558;
  string mimeType = 536;
  byte[] blobRef = 537;
  CMSSelector cmsSelector = 419;
  CMSConsumptionMap cmsConsumptionMap = 420;
  CMSRichTextStyleMap cmsRichTextStyleMap = 460;
  SymbolId repeaterSymbolId = 539;
  RepeaterCmsOverrideData repeaterCmsOverrideData = 540;
  RepeaterSymbolOverrideData repeaterSymbolOverrideData = 549;
  RepeaterOverrideData repeaterOverrideData = 541;
  uint[] aiEditedNodeChangeFieldNumbers = 405;
  string aiEditScopeLabel = 408;
  FirstDraftData firstDraftData = 407;
  FirstDraftKitElementData firstDraftKitElementData = 418;
  CooperRevertData cooperRevertData = 421;
  CooperTemplateData cooperTemplateData = 461;
  BuzzApprovalRequests buzzApprovalRequests = 528;
  BuzzApprovalNodeStatusInfo buzzApprovalNodeStatusInfo = 529;
  HubFileAttribution hubFileAttribution = 422;
  ManagedStringData managedStringData = 454;
  ThumbnailInfo thumbnailInfo = 466;
  AiCanvasPrompt aiCanvasPrompt = 494;
  CanvasNodeId backingNodeId = 499;
  string pageStatus = 548;
  TRSSTransform2D motionTransform = 523;
  int64 timelinePosition = 506;
  KeyframeValueData keyframeValue = 507;
  VariableData keyframeValueRef = 586;
  InterpolationType interpolationType = 505;
  BezierHandles bezierHandles = 508;
  EasingData easingData = 535;
  KeyframeOperation keyframeOperation = 509;
  TimelinePositionType timelinePositionType = 510;
  bool isClip = 545;
  GUID clipId = 511;
  uint64 timelineDuration = 512;
  int64 timelineOffset = 513;
  bool timelineDisabled = 543;
  PlaybackStyle playbackStyle = 514;
  TimelineDefinitionsMap timelineDefinitions = 552;
  TimelineAssignmentsMap timelineAssignments = 553;
  AnimationPresets animationPresets = 521;
  StyleIdForAnimation[] styleIdsForAnimation = 582;
  AnimationPresetId backingAnimationPresetId = 583;
  Tools tools = 568;
  CustomEffects customEffects = 569;
  TransitionOverrideData transitionOverrides = 526;
  bool useLegacySmartAnimate = 544;
  SourceControlConfig sourceControlConfig = 557;
  SpecBlockType specBlockType = 559;
  CollaborativePlainText specBlockContent = 560;
  string specCodeBlockLanguage = 561;
  string specBlockTableAlignment = 562;
  int specBlockIndentLevel = 563;
  string specImageHash = 575;
  int specWidth = 576;
  int specHeight = 577;
  TableRowColumnSizeMap specBlockTableRowHeights = 578;
  TableRowColumnSizeMap specBlockTableColumnWidths = 579;
  string specEmbedUrl = 590;
  bool placeholder = 565;
  string placeholderClientLifecycleId = 584;
  int placeholderInvalidateAt = 585;
  bool disableJitDst = 567;
  CustomToolArtifactRef customToolArtifactRef = 588;
}

enum GitRepoRefProvider {
  UGIT = 0;
  GITHUB = 1;
  OTHER = 2;
}

message GitRepoRef {
  GitRepoRefProvider provider = 1;
  string gitRepo = 2;
  string gitRef = 3;
}

message SourceControlConfig {
  GitRepoRef origin = 1;
  GitRepoRef upstream = 2;
}

message CodeSnapshot {
  CodeSnapshotState state = 6;
  uint invalidatedAt = 7;
  Paint[] paints = 1;
  Vector offset = 2;
  Vector layoutSize = 3;
  Vector canvasSize = 5;
  uint devicePixelRatio = 4;
}

message CodeOutputLayer {
  NodeChange node = 1;
}

message CodeSnapshotLayers {
  CodeSnapshotState state = 1;
  uint invalidatedAt = 2;
  CodeOutputLayer[] layers = 3;
}

message CodeBehaviorData {
  string name = 1;
  string icon = 2;
  string[] nodeTypes = 3;
  string category = 4;
  uint apiVersion = 5;
}

message CodeExample {
  string exampleName = 1;
  string codeExportName = 2;
}

message UsedMakeLibrary {
  string makeLibraryId = 1;
}

message CookieBannerText {
  string bannerHeader = 1;
  string bannerDisclaimerExplicit = 2;
  string bannerDisclaimerImplicit = 3;
  string policyLabel = 4;
  string acceptText = 5;
  string acknowledgeText = 6;
  string manageText = 7;
  string rejectText = 8;
  string necessaryText = 9;
  string necessaryDescription = 10;
  string analyticsText = 11;
  string analyticsDescription = 12;
  string preferencesText = 13;
  string preferencesDescription = 14;
  string marketingText = 15;
  string marketingDescription = 16;
  string saveLabel = 17;
  string triggerLabel = 18;
}

message CookieBannerSettings {
  bool enabled = 1;
  CookieBannerComponentType componentType = 2;
  CookieXAlignment xAlignment = 3;
  CookieYAlignment yAlignment = 4;
  CookieXAlignment triggerXAlignment = 5;
  CookieYAlignment triggerYAlignment = 6;
  TriggerComponentType triggerComponentType = 7;
  string policyUrl = 8;
  CookieBannerText text = 9;
  GUID policyLink = 10;
  string locale = 11;
}

enum CookieBannerComponentType {
  BANNER = 0;
  MODAL = 1;
}

enum TriggerComponentType {
  BANNER = 0;
  TAG = 1;
}

enum CookieXAlignment {
  LEFT = 0;
  CENTER = 1;
  RIGHT = 2;
}

enum CookieYAlignment {
  TOP = 0;
  CENTER = 1;
  BOTTOM = 2;
}

message ResponsiveSetSettings {
  string title = 1;
  string description = 2;
  ResponsiveScalingMode scalingMode = 3;
  float scalingMinFontSize = 4;
  float scalingMaxFontSize = 5;
  float scalingMinLayoutWidth = 6;
  float scalingMaxLayoutWidth = 7;
  string lang = 8;
  string faviconHash = 9;
  string socialImageHash = 10;
  string googleAnalyticsID = 11;
  bool blockSearchIndexing = 12;
  string customCodeHeadStart = 13;
  string customCodeHeadEnd = 14;
  string customCodeBodyStart = 15;
  string customCodeBodyEnd = 16;
  GUID faviconID = 17;
  GUID socialImageID = 18;
  bool addBypassLinks = 19;
  bool ignoreReducedMotion = 20;
  CookieBannerSettings cookieBanner = 21;
}

enum ResponsiveScalingMode {
  REFLOW = 0;
  SCALE = 1;
}

message CMSSelector {
  string cmsCollectionId = 1;
  CMSFilterCritera filterCriteria = 2;
  CMSSelectorSort[] sorts = 3;
  uint limit = 4;
}

message CMSFilterCritera {
  CMSFilterCriteriaMatchType matchType = 1;
  CMSSelectorFilter[] filters = 2;
}

enum CMSFilterCriteriaMatchType {
  MATCH_ALL = 0;
  MATCH_ANY = 1;
}

message CMSSelectorFilter {
  string cmsFieldId = 1;
  CMSSelectorFilterOperator op = 2;
  string comparisonValue = 3;
}

enum CMSSelectorFilterOperator {
  EQUALS = 0;
}

message CMSSelectorSort {
  string cmsFieldId = 1;
  CMSFieldOrderBy orderBy = 2;
}

enum CMSFieldOrderBy {
  ASCENDING = 0;
  DESCENDING = 1;
}

message CMSConsumptionMap {
  CMSConsumptionMapEntry[] entries = 1;
}

message CMSConsumptionMapEntry {
  CMSConsumptionField consumptionField = 1;
  string cmsFieldId = 2;
}

enum CMSConsumptionField {
  MISSING = 0;
  TEXT_DATA = 1;
}

message CMSRichTextStyleMap {
  CMSRichTextStyleEntry[] entries = 1;
}

message CMSRichTextStyleEntry {
  CMSRichTextStyleClass styleClass = 1;
  CMSRichTextDescriptor textDescriptor = 2;
}

enum CMSRichTextStyleClass {
  HEADING1 = 0;
  HEADING2 = 1;
  HEADING3 = 2;
  HEADING4 = 3;
  HEADING5 = 4;
  HEADING6 = 5;
  PARAGRAPH = 6;
  LINK = 7;
  BLOCKQUOTE = 8;
}

message CMSRichTextDescriptor {
  StyleId textStyleId = 1;
  FontName[] fontNameVariants = 2;
}

message RepeaterCmsOverrideData {
  NodeChange[] overrides = 1;
}

message RepeaterOverrideData {
  NodeChange[] parentIndexOverrides = 1;
}

message RepeaterSymbolOverrideData {
  RepeaterPositionOverrides[] overridesByPosition = 1;
}

message RepeaterPositionOverrides {
  ParentIndex position = 1;
  NodeChange[] overrides = 2;
}

message InheritedVariablesData {
  InheritedVariableEntry[] variableIds = 1;
}

message InheritedVariableEntry {
  VariableID variableId = 1;
}

message HubFileAttribution {
  string hubFileId = 1;
  string hubFileName = 2;
}

message ManagedStringData {
  string key = 1;
  string context = 2;
  string locale = 3;
  ManagedStringNode content = 4;
  ManagedStringContentSchema contentSchema = 5;
}

enum ManagedStringContentSchema {
  V0 = 0;
}

enum ManagedStringNodeType {
  TEXT = 0;
  CONCATENATE = 1;
  PLURAL = 2;
  PLACEHOLDER = 3;
}

message ManagedStringNode {
  ManagedStringNodeType type = 1;
  ManagedStringTextNodeData textNodeData = 2;
  ManagedStringConcatenateAstNodeData concatenateNodeData = 3;
  ManagedStringPluralAstNodeData pluralNodeData = 4;
  ManagedStringPlaceholderAstNodeData placeholderNodeData = 5;
}

message ManagedStringTextNodeData {
  string value = 1;
}

message ManagedStringConcatenateAstNodeData {
  ManagedStringNode[] values = 1;
}

enum ManagedStringPluralType {
  ZERO = 0;
  ONE = 1;
  TWO = 2;
  FEW = 3;
  MANY = 4;
  OTHER = 5;
}

message ManagedStringPluralAstNodeData {
  string identifier = 1;
  ManagedStringPluralTypeMapEntry[] conditions = 2;
}

message ManagedStringPluralTypeMapEntry {
  ManagedStringPluralType key = 1;
  ManagedStringNode value = 2;
}

enum ManagedStringFormatType {
  TEXT = 0;
  DATE = 1;
  TIME = 2;
  NUMBER = 3;
}

message ManagedStringPlaceholderAstNodeData {
  string identifier = 1;
  ManagedStringFormatType formatType = 2;
  string formatPattern = 3;
}

message CooperRevertData {
  NodeChange originalValues = 1;
}

message VideoPlayback {
  bool autoplay = 1;
  bool mediaLoop = 2;
  bool muted = 3;
  bool showControls = 4;
  uint startTimeMs = 5;
  uint endTimeMs = 6;
}

enum MediaAction {
  PLAY = 0;
  PAUSE = 1;
  TOGGLE_PLAY_PAUSE = 2;
  MUTE = 3;
  UNMUTE = 4;
  TOGGLE_MUTE_UNMUTE = 5;
  SKIP_FORWARD = 6;
  SKIP_BACKWARD = 7;
  SKIP_TO = 8;
  SET_PLAYBACK_RATE = 9;
}

enum AnimationTimelineAction {
  PLAY = 0;
  PAUSE = 1;
  TOGGLE_PLAY_PAUSE = 2;
  SET_PLAYHEAD = 3;
}

message WidgetHoverStyle {
  Paint[] fillPaints = 1;
  Paint[] strokePaints = 2;
  float opacity = 3;
  bool areFillPaintsSet = 4;
  bool areStrokePaintsSet = 5;
  bool isOpacitySet = 6;
}

message WidgetDerivedSubtreeCursor {
  uint sessionID = 1;
  uint counter = 2;
}

message MultiplayerMap {
  MultiplayerMapEntry[] entries = 1;
}

message MultiplayerMapEntry {
  string key = 1;
  string value = 2;
}

message VariableDataMap {
  VariableDataMapEntry[] entries = 1;
}

message VariableDataMapEntry {
  uint nodeField = 1;
  VariableData variableData = 2;
  VariableField variableField = 3;
}

enum VariableField {
  MISSING = 0;
  CORNER_RADIUS = 1;
  PARAGRAPH_SPACING = 2;
  PARAGRAPH_INDENT = 3;
  STROKE_WEIGHT = 4;
  STACK_SPACING = 5;
  STACK_PADDING_LEFT = 6;
  STACK_PADDING_TOP = 7;
  STACK_PADDING_RIGHT = 8;
  STACK_PADDING_BOTTOM = 9;
  VISIBLE = 10;
  TEXT_DATA = 11;
  WIDTH = 12;
  HEIGHT = 13;
  RECTANGLE_TOP_LEFT_CORNER_RADIUS = 14;
  RECTANGLE_TOP_RIGHT_CORNER_RADIUS = 15;
  RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS = 16;
  RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS = 17;
  BORDER_TOP_WEIGHT = 18;
  BORDER_BOTTOM_WEIGHT = 19;
  BORDER_LEFT_WEIGHT = 20;
  BORDER_RIGHT_WEIGHT = 21;
  VARIANT_PROPERTIES = 22;
  STACK_COUNTER_SPACING = 23;
  MIN_WIDTH = 24;
  MAX_WIDTH = 25;
  MIN_HEIGHT = 26;
  MAX_HEIGHT = 27;
  FONT_FAMILY = 28;
  FONT_STYLE = 29;
  FONT_VARIATIONS = 30;
  OPACITY = 31;
  FONT_SIZE = 32;
  LETTER_SPACING = 34;
  LINE_HEIGHT = 36;
  OVERRIDDEN_SYMBOL_ID = 37;
  HYPERLINK = 38;
  CMS_SERIALIZED_RICH_TEXT_DATA = 39;
  SLOT_CONTENT_ID = 40;
  GRID_ROW_GAP = 41;
  GRID_COLUMN_GAP = 42;
  X_POSITION = 43;
  Y_POSITION = 44;
  ROTATION = 45;
  MOTION_TRANSLATION_X = 46;
  MOTION_TRANSLATION_Y = 47;
  MOTION_ROTATION = 48;
  MOTION_SCALE_X = 49;
  MOTION_SCALE_Y = 50;
  MOTION_SHEAR = 51;
  SCROLL_OFFSET_X = 52;
  SCROLL_OFFSET_Y = 53;
  PATH_TRIM_START = 54;
  PATH_TRIM_END = 55;
  DISSOLVE_PROGRESS = 56;
  EASING_DATA = 57;
  MEDIA_CURRENT_TIME = 58;
  TRANSFORM_3D_PERSPECTIVE = 59;
  TRANSFORM_3D_TRANSLATION_Z = 60;
  TRANSFORM_3D_ROTATION_X = 61;
  TRANSFORM_3D_ROTATION_Y = 62;
  TRANSFORM_3D_ROTATION_Z = 63;
  POLYGON_COUNT = 64;
  ARC_DATA_STARTING_ANGLE = 65;
  ARC_DATA_ENDING_ANGLE = 66;
  ARC_DATA_INNER_RADIUS = 67;
}

message VariableModeBySetMap {
  VariableModeBySetMapEntry[] entries = 1;
}

message VariableModeBySetMapEntry {
  VariableSetID variableSetID = 1;
  GUID variableModeID = 2;
  VariableSetID variableSetExtensionID = 3;
}

message CodeSyntaxMap {
  CodeSyntaxMapEntry[] entries = 1;
}

message CodeSyntaxMapEntry {
  CodeSyntaxPlatform platform = 1;
  string value = 2;
}

message TableMergedCellMap {
  TableMergedCellMapEntry[] entries = 1;
}

message TableMergedCellMapEntry {
  GUID rowId = 1;
  GUID colId = 2;
  int rowSpan = 3;
  int colSpan = 4;
}

message TableRowColumnPositionMap {
  TableRowColumnPositionMapEntry[] entries = 1;
}

message TableRowColumnPositionMapEntry {
  GUID id = 1;
  string position = 2;
}

message GUIDPositionMap {
  GUIDPositionMapEntry[] entries = 1;
}

message GUIDPositionMapEntry {
  GUID id = 1;
  string position = 2;
}

message GUIDGridTrackSizeMap {
  GUIDGridTrackSizeMapEntry[] entries = 1;
}

message GUIDGridTrackSizeMapEntry {
  GUID id = 1;
  GridTrackSize trackSize = 2;
}

message ObjectAnimationList {
  ObjectAnimationListItem[] entries = 1;
}

message ObjectAnimationListItem {
  GUID targetNodeId = 1;
  PrototypeAction animation = 2;
}

message GridTrackSize {
  GridTrackSizingFunction minSizing = 1;
  GridTrackSizingFunction maxSizing = 2;
}

message GridTrackSizingFunction {
  GridTrackSizingType type = 1;
  float value = 2;
}

enum GridTrackSizingType {
  FLEX = 0;
  FIXED = 1;
  HUG = 2;
}

message TableRowColumnSizeMap {
  TableRowColumnSizeMapEntry[] entries = 1;
}

message TableRowColumnSizeMapEntry {
  GUID id = 1;
  float size = 2;
}

message AgendaPositionMap {
  AgendaPositionMapEntry[] entries = 1;
}

message AgendaPositionMapEntry {
  GUID id = 1;
  string position = 2;
}

enum AgendaItemType {
  NODE = 0;
  BLOCK = 1;
}

message AgendaMetadataMap {
  AgendaMetadataMapEntry[] entries = 1;
}

message AgendaMetadataMapEntry {
  GUID id = 1;
  AgendaMetadata data = 2;
}

message AgendaMetadata {
  string name = 1;
  AgendaItemType type = 2;
  GUID targetNodeID = 3;
  AgendaTimerInfo timerInfo = 4;
  AgendaVoteInfo voteInfo = 5;
  AgendaMusicInfo musicInfo = 6;
}

message AgendaTimerInfo {
  uint timerLength = 1;
}

message AgendaVoteInfo {
  uint voteCount = 1;
}

message AgendaMusicInfo {
  string songID = 1;
  uint startTimeMs = 2;
}

enum DiagramLayoutRuleType {
  NONE = 0;
  TREE = 1;
}

struct DiagramParentIndex {
  GUID guid;
  string position;
}

enum DiagramLayoutPaused {
  NO = 0;
  YES = 1;
}

message ComponentPropRef {
  uint nodeField = 1;
  GUID defID = 2;
  string zombieFallbackName = 3;
  ComponentPropNodeField componentPropNodeField = 4;
  bool isDeleted = 5;
}

enum ComponentPropNodeField {
  VISIBLE = 0;
  TEXT_DATA = 1;
  OVERRIDDEN_SYMBOL_ID = 2;
  INHERIT_FILL_STYLE_ID = 3;
  SLOT_CONTENT_ID = 4;
}

message ComponentPropAssignment {
  GUID defID = 1;
  ComponentPropValue value = 2;
  VariableData varValue = 3;
  DerivedTextData legacyDerivedTextData = 4;
}

message ComponentPropDef {
  GUID id = 1;
  string name = 2;
  ComponentPropValue initialValue = 3;
  string sortPosition = 4;
  GUID parentPropDefId = 5;
  ComponentPropType type = 6;
  bool isDeleted = 7;
  ComponentPropPreferredValues preferredValues = 8;
  VariableData varValue = 9;
  ParameterConfig parameterConfig = 10;
  string description = 11;
  SlotPropConfig slotPropConfig = 12;
  ColorArrayConfig colorArrayConfig = 13;
}

message ComponentPropValue {
  bool boolValue = 1;
  TextData textValue = 2;
  GUID guidValue = 3;
  float floatValue = 4;
  EasingData easingData = 5;
  Vector vectorValue = 6;
  Line lineValue = 7;
  Circle circleValue = 8;
  Rotation3D rotation3DValue = 9;
  CirclePoint circlePointValue = 10;
  Gradient gradientValue = 11;
  ColorPoint colorPointValue = 12;
}

message TimelineData {
  uint64 durationUs = 1;
  bool defaultTimeline = 2;
  GUID parentTimelineDefId = 3;
  PlaybackStyle playbackStyle = 4;
}

message TimelineDefinitionsMap {
  TimelineDefinitionsMapEntry[] entries = 1;
}

message TimelineDefinitionsMapEntry {
  GUID id = 1;
  TimelineData data = 2;
}

message TimelineAssignmentKey {
  GUID assignedTimelineId = 1;
  GUID containingTimelineId = 2;
}

message TimelineBindingData {
  int64 offsetUs = 1;
  bool disabled = 2;
}

message TimelineAssignmentsMap {
  TimelineAssignmentsMapEntry[] entries = 1;
}

message TimelineAssignmentsMapEntry {
  TimelineAssignmentKey key = 1;
  TimelineBindingData value = 2;
}

enum ComponentPropType {
  BOOL = 0;
  TEXT = 1;
  COLOR = 2;
  INSTANCE_SWAP = 3;
  VARIANT = 4;
  NUMBER = 5;
  IMAGE = 6;
  SLOT = 7;
  EASING = 8;
  COLOR_ARRAY = 9;
  VECTOR = 10;
  LINE = 11;
  CIRCLE = 12;
  ROTATION_3D = 13;
  CIRCLE_POINT = 14;
  GRADIENT = 15;
  COLOR_POINT = 16;
}

message ComponentPropPreferredValues {
  string[] stringValues = 1;
  InstanceSwapPreferredValue[] instanceSwapValues = 2;
}

message ParameterConfig {
  NumberPropConfig numberPropConfig = 1;
  ParameterConfigControl control = 2;
  SliderConfig sliderConfig = 3;
  VariableData label = 4;
  InputConfig inputConfig = 5;
  SelectConfig selectConfig = 6;
  PointConfig pointConfig = 7;
  LineConfig lineConfig = 8;
  PointRadiusConfig pointRadiusConfig = 9;
  Rotation3DConfig rotation3DConfig = 10;
  CirclePointConfig circlePointConfig = 11;
  ColorPointConfig colorPointConfig = 12;
  bool showDividerAbove = 13;
}

enum ParameterConfigControl {
  DEFAULT = 0;
  SLIDER = 1;
  INPUT = 2;
  SELECT = 3;
}

message InputConfig {
  VariableData unit = 1;
  VariableData min = 2;
  VariableData max = 3;
}

message SliderConfig {
  VariableData min = 1;
  VariableData max = 2;
  VariableData step = 3;
  VariableData unit = 4;
}

enum PointMode {
  CANVAS_AND_UI = 0;
  CANVAS = 1;
  UI = 2;
}

message PointConfig {
  PointMode mode = 1;
  NumberUnits unit = 2;
}

message Line {
  Vector a = 1;
  Vector b = 2;
}

message LineConfig {
  PointMode mode = 1;
  NumberUnits unit = 2;
}

message Circle {
  Vector center = 1;
  float radius = 2;
}

message PointRadiusConfig {
  PointMode mode = 1;
  NumberUnits positionUnit = 2;
  NumberUnits radiusUnit = 3;
  float minRadius = 4;
  float maxRadius = 5;
}

message Rotation3D {
  float x = 1;
  float y = 2;
  float z = 3;
  float translateZ = 4;
}

message Rotation3DConfig {
  PointMode mode = 1;
}

message CirclePoint {
  Vector center = 1;
  float radius = 2;
  float angle = 3;
}

message CirclePointConfig {
  PointMode mode = 1;
  NumberUnits positionUnit = 2;
  NumberUnits radiusUnit = 3;
  float minRadius = 4;
  float maxRadius = 5;
}

message ColorPoint {
  Vector point = 1;
  VariableData color = 2;
}

message ColorPointConfig {
  PointMode mode = 1;
  NumberUnits unit = 2;
}

message Gradient {
  GradientStop[] stops = 1;
}

message GradientStop {
  float position = 1;
  VariableData color = 2;
}

message SelectOption {
  VariableData value = 1;
  string label = 2;
}

message SelectConfig {
  SelectOption[] options = 1;
}

message ColorArrayConfig {
  uint minLength = 1;
  uint maxLength = 2;
}

message SlotPropConfig {
  bool stretchChildOnInsert = 1;
  bool displayByDefault = 2;
  uint minChildren = 3;
  uint maxChildren = 4;
  bool allowPreferredValuesOnly = 5;
}

message NumberPropConfig {
  ParameterConfigControl control = 1;
  VariableData min = 2;
  VariableData max = 3;
  VariableData step = 4;
}

message InstanceSwapPreferredValue {
  InstanceSwapPreferredValueType type = 1;
  string key = 2;
}

enum InstanceSwapPreferredValueType {
  COMPONENT = 0;
  STATE_GROUP = 1;
}

enum WidgetEvent {
  MOUSE_DOWN = 0;
  CLICK = 1;
  TEXT_EDIT_END = 2;
  ATTACHED_STICKABLES_CHANGED = 3;
  STUCK_STATUS_CHANGED = 4;
}

enum WidgetInputBehavior {
  WRAP = 0;
  TRUNCATE = 1;
  MULTILINE = 2;
}

message WidgetMetadata {
  string pluginID = 1;
  string pluginVersionID = 2;
  string widgetName = 3;
  bool isResizable = 4;
  bool isRotatable = 5;
}

enum WidgetPropertyMenuItemType {
  ACTION = 0;
  SEPARATOR = 1;
  COLOR = 2;
  DROPDOWN = 3;
  COLOR_SELECTOR = 4;
  TOGGLE = 5;
  LINK = 6;
}

message WidgetPropertyMenuSelectorOption {
  string option = 1;
  string tooltip = 2;
}

enum WidgetInputTextNodeType {
  WIDGET_CONTROLLED = 0;
  RICH_TEXT = 1;
}

message WidgetPropertyMenuItem {
  string propertyName = 1;
  string tooltip = 2;
  WidgetPropertyMenuItemType itemType = 3;
  string icon = 4;
  WidgetPropertyMenuSelectorOption[] options = 5;
  string selectedOption = 6;
  bool isToggled = 7;
  string href = 8;
  bool allowCustomColor = 9;
}

enum CodeBlockLanguage {
  TYPESCRIPT = 0;
  CPP = 1;
  RUBY = 2;
  CSS = 3;
  JAVASCRIPT = 4;
  HTML = 5;
  JSON = 6;
  GRAPHQL = 7;
  PYTHON = 8;
  GO = 9;
  SQL = 10;
  SWIFT = 11;
  KOTLIN = 12;
  RUST = 13;
  BASH = 14;
  PLAINTEXT = 15;
  MARKDOWN = 16;
}

enum CodeBlockTheme {
  FIGJAM_DARK = 0;
  DRACULA = 1;
  DUOTONE_SEA = 2;
  DUOTONE_SPACE = 3;
  DUOTONE_EARTH = 4;
  DUOTONE_FOREST = 5;
  DUOTONE_LIGHT = 6;
}

enum SpecBlockType {
  DEFAULT = 0;
  PARAGRAPH = 1;
  HEADING_1 = 2;
  HEADING_2 = 3;
  HEADING_3 = 4;
  HEADING_4 = 5;
  HEADING_5 = 6;
  HEADING_6 = 7;
  CODE_BLOCK = 8;
  BLOCK_QUOTE = 9;
  HORIZONTAL_RULE = 10;
  ORDERED_LIST_ITEM = 11;
  UNORDERED_LIST_ITEM = 12;
  DOCUMENT = 13;
  TABLE = 14;
  TABLE_ROW = 15;
  TABLE_CELL = 16;
  TODO_LIST_ITEM_UNCHECKED = 17;
  TODO_LIST_ITEM_CHECKED = 18;
  IMAGE = 19;
  EMBED = 20;
}

enum InternalEnumForTest {
  OLD = 1;
}

message InternalDataForTest {
  int testFieldA = 1;
}

message StateGroupPropertyValueOrder {
  string property = 1;
  string[] values = 2;
}

enum BackfillError {
  NONE = 0;
  TRANSIENT_RETRYING = 1;
  PERMANENTLY_FAILED = 2;
  PASTE_FAILED = 3;
}

message PartialPasteAnnotation {
  bool isPartial = 1;
  uint64 annotatedAt = 2;
  BackfillError errorState = 3;
}

message VariantPropSpec {
  GUID propDefId = 1;
  string value = 2;
}

message TextListData {
  int listID = 1;
  BulletType bulletType = 2;
  int indentationLevel = 3;
  int lineNumber = 4;
}

enum BulletType {
  ORDERED = 0;
  UNORDERED = 1;
  INDENT = 2;
  NO_LIST = 3;
}

message TextLineData {
  LineType lineType = 1;
  int styleId = 10;
  int indentationLevel = 2;
  SourceDirectionality sourceDirectionality = 9;
  Directionality directionality = 3;
  DirectionalityIntent directionalityIntent = 4;
  int downgradeStyleId = 5;
  int consistencyStyleId = 6;
  int listStartOffset = 7;
  bool isFirstLineOfList = 8;
}

message DerivedTextLineData {
  Directionality directionality = 1;
}

enum LineType {
  PLAIN = 0;
  ORDERED_LIST = 1;
  UNORDERED_LIST = 2;
  BLOCKQUOTE = 3;
  HEADER = 4;
}

enum SourceDirectionality {
  AUTO = 0;
  LTR = 1;
  RTL = 2;
}

enum Directionality {
  LTR = 0;
  RTL = 1;
}

enum DirectionalityIntent {
  IMPLICIT = 0;
  EXPLICIT = 1;
}

message PrototypeInteraction {
  GUID id = 1;
  PrototypeEvent event = 2;
  PrototypeAction[] actions = 3;
  bool isDeleted = 4;
  int stateManagementVersion = 5;
}

message PrototypeEvent {
  InteractionType interactionType = 1;
  bool interactionMaintained = 2;
  float interactionDuration = 3;
  KeyTrigger keyTrigger = 4;
  string voiceEventPhrase = 5;
  float transitionTimeout = 6;
  float mediaHitTime = 7;
}

message PrototypeVariableTarget {
  VariableID id = 1;
  NodeFieldAlias nodeFieldAlias = 2;
}

message ConditionalActions {
  PrototypeAction[] actions = 1;
  VariableData condition = 2;
}

message PrototypeAction {
  GUID transitionNodeID = 1;
  TransitionType transitionType = 2;
  float transitionDuration = 3;
  EasingType easingType = 4;
  float transitionTimeout = 5;
  bool transitionShouldSmartAnimate = 6;
  ConnectionType connectionType = 7;
  Vector overlayRelativePosition = 9;
  NavigationType navigationType = 10;
  bool transitionPreserveScroll = 11;
  float[] easingFunction = 12;
  Vector extraScrollOffset = 13;
  bool transitionResetScrollPosition = 25;
  bool transitionResetInteractiveComponents = 26;
  bool transitionOverridesEnabled = 42;
  string connectionURL = 8;
  bool openUrlInNewTab = 18;
  VariableData linkParam = 34;
  CMSItemPageTarget cmsTarget = 35;
  GUID targetVariableID = 14;
  VariableAnyValue targetVariableValue = 15;
  PrototypeVariableTarget targetVariable = 19;
  VariableData targetVariableData = 20;
  MediaAction mediaAction = 16;
  bool transitionResetVideoPosition = 17;
  float mediaSkipToTime = 21;
  float mediaSkipByAmount = 22;
  float mediaPlaybackRate = 36;
  VariableData[] conditions = 23;
  ConditionalActions[] conditionalActions = 24;
  VariableSetID targetVariableSetID = 27;
  GUID targetVariableModeID = 28;
  string targetVariableSetKey = 29;
  VariableSetID variableSetTargetExtensionId = 38;
  AnimationType animationType = 30;
  GUID animationTargetId = 31;
  AnimationPhase animationPhase = 32;
  AnimationState animationState = 33;
  bool simpleLink = 37;
  AnimationTimelineAction animationTimelineAction = 39;
  GUID animationTimelineDefId = 41;
  float animationSkipToTime = 40;
}

enum AnimationPhase {
  IN = 0;
  OUT = 1;
}

enum AnimationType {
  NONE = 0;
  FADE = 1;
  SLIDE_FROM_LEFT = 2;
  SLIDE_FROM_RIGHT = 3;
  SLIDE_FROM_TOP = 4;
  SLIDE_FROM_BOTTOM = 5;
}

message AnimationState {
  float opacity = 1;
  Matrix transform = 2;
}

message PrototypeStartingPoint {
  string name = 1;
  string description = 2;
  string position = 3;
}

enum TriggerDevice {
  KEYBOARD = 0;
  UNKNOWN_CONTROLLER = 1;
  XBOX_ONE = 2;
  PS4 = 3;
  SWITCH_PRO = 4;
}

message KeyTrigger {
  int[] keyCodes = 1;
  TriggerDevice triggerDevice = 2;
}

message Hyperlink {
  string url = 1;
  GUID guid = 2;
  CMSItemPageTarget cmsTarget = 4;
  bool openInNewTab = 3;
}

message CMSItemPageTarget {
  GUID nodeId = 1;
  string cmsItemId = 2;
  string fieldSchemaId = 3;
}

enum MentionSource {
  DEFAULT = 0;
  COPY_DUPLICATE = 1;
  SILENT_INSERT = 2;
}

message Mention {
  GUID id = 1;
  string mentionedUserId = 2;
  string mentionedByUserId = 3;
  string fileKey = 4;
  MentionSource source = 5;
  uint64 mentionedUserIdInt = 6;
  uint64 mentionedByUserIdInt = 7;
  string mentionedUserGroupId = 8;
}

message EmbedData {
  string url = 1;
  string srcUrl = 2;
  string title = 3;
  string thumbnailUrl = 4;
  float width = 5;
  float height = 6;
  string embedType = 7;
  string thumbnailImageHash = 8;
  string faviconImageHash = 9;
  string provider = 10;
  string originalText = 11;
  string description = 12;
  string embedVersionId = 13;
  bool isPublishedSite = 14;
}

message StampData {
  string userId = 1;
  string votingSessionId = 2;
  string stampedByUserId = 3;
}

message LinkPreviewData {
  string url = 1;
  string title = 2;
  string provider = 3;
  string description = 4;
  string thumbnailImageHash = 5;
  string faviconImageHash = 6;
  float thumbnailImageWidth = 7;
  float thumbnailImageHeight = 8;
}

message Viewport {
  Rect canvasSpaceBounds = 1;
  bool pixelPreview = 2;
  float pixelDensity = 3;
  GUID canvasGuid = 4;
}

message Mouse {
  MouseCursor cursor = 1;
  Vector canvasSpaceLocation = 2;
  Rect canvasSpaceSelectionBox = 3;
  GUID canvasGuid = 4;
  uint cursorHiddenReason = 5;
}

struct Click {
  uint id;
  Vector point;
}

struct ScrollPosition {
  GUID node;
  Vector scrollOffset;
}

struct TriggeredOverlay {
  GUID overlayGuid;
  GUID hotspotGuid;
  GUID swapGuid;
}

message TriggeredOverlayData {
  GUID overlayGuid = 1;
  GUID hotspotGuid = 2;
  GUID swapGuid = 3;
  GUID prototypeInteractionGuid = 4;
  GUIDPath hotspotBlueprintId = 5;
}

message TriggeredSetVariableActionData {
  GUID nodeForFindingTopmostScreenId = 1;
  string targetVariableId = 2;
  string targetVariableData = 3;
  string resolvedVariableModes = 4;
}

message TriggeredSetVariableModeActionData {
  GUID nodeForFindingTopmostScreenId = 1;
  string targetVariableSetKey = 2;
  string targetVariableModeId = 3;
  VariableSetID targetVariableSetId = 4;
}

message VideoStateChangeData {
  GUID targetNodeId = 1;
  bool isPlaying = 2;
  bool isPlayingSound = 3;
  uint[] currentTimes = 4;
  uint actionTakenTimestamp = 5;
}

message EmbeddedPrototypeData {
  GUID nodeId = 1;
  uint sessionId = 2;
}

message PresentedState {
  GUID baseScreenID = 1;
  TriggeredOverlayData[] overlays = 2;
}

enum TransitionDirection {
  FORWARD = 0;
  REVERSE = 1;
}

message TopLevelPlaybackChange {
  PresentedState oldState = 1;
  PresentedState newState = 2;
  GUIDPath hotspotBlueprintID = 3;
  GUID interactionID = 4;
  bool isHotspotInNewPresentedState = 5;
  TransitionDirection direction = 6;
  GUIDPath instanceStablePath = 7;
}

message InstanceStateChange {
  GUID stateID = 1;
  GUID interactionID = 2;
  GUIDPath hotspotStablePath = 3;
  GUIDPath instanceStablePath = 4;
  PlaybackChangePhase phase = 5;
}

message TextCursor {
  Rect selectionBox = 1;
  GUID canvasGuid = 2;
  GUID textNodeGuid = 3;
}

message TextSelection {
  Rect[] selectionBoxes = 1;
  GUID canvasGuid = 2;
  GUID textNodeGuid = 3;
  Vector textSelectionRange = 4;
  GUID textNodeOrContainingIfGuid = 5;
  GUID tableCellRowId = 6;
  GUID tableCellColId = 7;
}

enum PlaybackChangePhase {
  INITIATED = 0;
  ABORTED = 1;
  COMMITTED = 2;
}

message PlaybackChangeKeyframe {
  PlaybackChangePhase phase = 1;
  float progress = 2;
  float timestamp = 3;
}

message StateMapping {
  GUIDPath stablePath = 1;
  TopLevelPlaybackChange lastTopLevelChange = 2;
  PlaybackChangeKeyframe lastTopLevelChangeStatus = 3;
  float timestamp = 4;
}

message ScrollMapping {
  GUIDPath blueprintID = 1;
  uint overlayIndex = 2;
  Vector scrollOffset = 3;
}

message PlaybackUpdate {
  TopLevelPlaybackChange lastTopLevelChange = 1;
  PlaybackChangeKeyframe lastTopLevelChangeStatus = 2;
  ScrollMapping[] scrollMappings = 3;
  float timestamp = 4;
  Vector pointerLocation = 5;
  bool isTopLevelFrameChange = 6;
  StateMapping[] stateMappings = 7;
}

message ChatMessage {
  string text = 1;
  string previousText = 2;
}

message VoiceMetadata {
  string connectedCallId = 1;
}

message AprilFunCursor {
  string id = 1;
  bool trailEnabled = 2;
}

message AprilFunFigPal {
  string customization = 1;
  string name = 2;
}

enum Heartbeat {
  FOREGROUND = 0;
  BACKGROUND = 1;
}

enum SitesViewState {
  FILE = 0;
  CODE = 1;
  DAKOTA = 2;
  SETTINGS = 3;
  INSERT = 4;
  VARIABLES = 5;
}

enum DesignFullPageViewState {
  NONE = 0;
  DESIGN_SYSTEM = 1;
  VARIABLES = 2;
}

message AgentInfo {
  string name = 1;
  string logo = 2;
  string oauthClientId = 3;
}

message UserChange {
  uint sessionID = 1;
  string stableSessionID = 44;
  bool connected = 2;
  string name = 3;
  Color color = 4;
  string imageURL = 5;
  Viewport viewport = 6;
  Mouse mouse = 7;
  GUID[] selection = 8;
  uint[] observing = 9;
  string deviceName = 10;
  Click[] recentClicks = 11;
  ScrollPosition[] scrollPositions = 12;
  TriggeredOverlay[] triggeredOverlays = 13;
  string userID = 14;
  GUID lastTriggeredHotspot = 15;
  GUID lastTriggeredPrototypeInteractionID = 16;
  uint lastTriggeredObjectAnimationIndex = 38;
  TriggeredOverlayData[] triggeredOverlaysData = 17;
  PlaybackUpdate[] playbackUpdates = 18;
  ChatMessage chatMessage = 19;
  VoiceMetadata voiceMetadata = 20;
  bool canWrite = 21;
  bool highFiveStatus = 22;
  InstanceStateChange[] instanceStateChanges = 23;
  TextCursor textCursor = 24;
  TextSelection textSelection = 25;
  uint connectedAtTimeS = 26;
  bool focusOnTextCursor = 27;
  Heartbeat heartbeat = 28;
  TriggeredSetVariableActionData[] triggeredSetVariableActionData = 29;
  VideoStateChangeData[] videoStateChangeData = 30;
  string clientID = 31;
  GUID focusedSlideId = 32;
  TriggeredSetVariableModeActionData[] triggeredSetVariableModeActionData = 33;
  AprilFunCursor aprilFunCursor = 34;
  EmbeddedPrototypeData[] embeddedPrototypeData = 35;
  GUID activeSlidesEmbeddablePrototype = 36;
  GUID[] activeEmbeddedPrototypes = 43;
  GUID activeCodeComponentId = 37;
  AprilFunFigPal aprilFunFigPal = 39;
  CollaborativeTextSelection collaborativeTextSelection = 40;
  SitesViewState sitesViewState = 41;
  NodeChatExchange[] nodeChatExchanges = 42;
  DesignFullPageViewState designFullPageViewState = 45;
  AgentInfo agentInfo = 46;
}

message InteractiveSlideElementChange {
  string userID = 1;
  string anonymousUserID = 2;
  GUID nodeID = 3;
  string responseData = 4;
}

message NodeStatusChange {
  GUID[] nodeIds = 1;
  SectionStatusInfo statusInfo = 2;
}

message BuzzApprovalAssetEntry {
  GUID assetNodeId = 1;
  bool approved = 2;
}

message BuzzApprovalChange {
  BuzzApprovalAssetEntry[] assetEntries = 1;
  GUID canvasGridNodeId = 2;
  string requestId = 3;
}

enum SceneGraphQueryBehavior {
  DEFAULT = 0;
  CONTAINING_PAGE = 1;
  PLUGIN = 2;
}

enum SceneGraphQueryMode {
  ADD = 0;
  SET = 1;
}

message SceneGraphQuery {
  GUID startingNode = 1;
  uint depth = 2;
  SceneGraphQueryBehavior behavior = 3;
}

message NodeChangesMetadata {
  uint blobsFieldOffset = 1;
}

message CursorReaction {
  string imageUrl = 1;
}

message TimerInfo {
  bool isPaused = 1;
  uint timeRemainingMs = 2;
  uint totalTimeMs = 3;
  uint timerID = 4;
  string setBy = 5;
  uint songID = 6;
  uint lastReceivedSongTimestampMs = 7;
  string songUUID = 8;
}

message MusicInfo {
  bool isPaused = 1;
  uint messageID = 2;
  string songID = 3;
  uint lastReceivedSongTimestampMs = 4;
  bool isStopped = 5;
}

message PresenterNomination {
  uint sessionID = 1;
  bool isCancelled = 2;
}

message PresenterInfo {
  uint sessionID = 1;
  PresenterNomination nomination = 2;
  bool isReconnected = 3;
}

message ClientBroadcast {
  uint sessionID = 1;
  CursorReaction cursorReaction = 2;
  TimerInfo timer = 3;
  PresenterInfo presenter = 4;
  PresenterInfo prototypePresenter = 5;
  MusicInfo music = 6;
}

enum PasteAssetType {
  UNKNOWN = 0;
  VARIABLE = 1;
}

message Message {
  MessageType type = 1;
  uint sessionID = 2;
  string stableSessionID = 42;
  uint ackID = 3;
  bool isRetransmission = 37;
  NodeChange[] nodeChanges = 4;
  UserChange[] userChanges = 5;
  InteractiveSlideElementChange interactiveSlideElementChange = 32;
  NodeStatusChange nodeStatusChange = 36;
  BuzzApprovalChange buzzApprovalChange = 44;
  Blob[] blobs = 6;
  uint blobBaseIndex = 30;
  string signalName = 7;
  Access access = 8;
  string styleSetName = 9;
  StyleSetType styleSetType = 10;
  StyleSetContentType styleSetContentType = 11;
  int pasteID = 12;
  Vector pasteOffset = 13;
  string pasteFileKey = 14;
  string signalPayload = 15;
  SceneGraphQuery[] sceneGraphQueries = 16;
  NodeChangesMetadata nodeChangesMetadata = 17;
  uint fileVersion = 18;
  bool pasteIsPartiallyOutsideEnclosingFrame = 19;
  GUID pastePageId = 20;
  bool isCut = 21;
  Message[] localUndoStack = 22;
  Message[] localRedoStack = 23;
  ClientBroadcast[] broadcasts = 24;
  uint reconnectSequenceNumber = 25;
  string pasteBranchSourceFileKey = 26;
  EditorType pasteEditorType = 27;
  string postSyncActions = 28;
  GUID[] publishedAssetGuids = 29;
  bool dirtyFromInitialLoad = 31;
  ClipboardSelectionRegion[] clipboardSelectionRegions = 33;
  EncodedOffsetsIndex encodedOffsetsIndex = 34;
  bool hasRepeatingContent = 35;
  uint64 sentTimestamp = 38;
  AnnotationCategory[] annotationCategories = 39;
  ClientRenderedMetadata clientRenderedMetadata = 40;
  PasteAssetType pasteAssetType = 41;
  ObjectAnimationList objectAnimations = 43;
  SceneGraphQueryMode sceneGraphQueryMode = 45;
}

message EncodedOffsetsIndex {
  uint nodeChangesFieldOffset = 1;
  uint nodeChangesFieldLength = 2;
  uint blobsFieldOffset = 3;
  GUIDAndEncodedOffset[] nodeChangeOffsets = 4;
}

struct GUIDAndEncodedOffset {
  GUID guid;
  uint offset;
}

message DiffChunk {
  uint[] nodeChanges = 1;
  NodePhase phase = 2;
  NodeChange displayNode = 3;
  GUID canvasId = 4;
  string canvasName = 5;
  bool canvasIsInternal = 6;
  uint[] chunksAffectingThisChunk = 7;
  NodeChange[] basisParentHierarchy = 8;
  NodeChange[] parentHierarchy = 9;
  GUID[] basisParentHierarchyGuids = 10;
  GUID[] parentHierarchyGuids = 11;
}

enum DiffType {
  BRANCHING = 0;
  NODE_CHANGES_ONLY = 1;
}

message DiffPayload {
  NodeChange[] nodeChanges = 1;
  Blob[] blobs = 2;
  DiffChunk[] diffChunks = 3;
  NodeChange[] diffBasis = 4;
  NodeChange[] basisParentNodeChanges = 5;
  NodeChange[] parentNodeChanges = 6;
  DiffType diffType = 7;
}

enum RichMediaType {
  ANIMATED_IMAGE = 0;
  VIDEO = 1;
}

message RichMediaData {
  string mediaHash = 1;
  RichMediaType richMediaType = 2;
}

enum VariableDataType {
  BOOLEAN = 0;
  FLOAT = 1;
  STRING = 2;
  ALIAS = 3;
  COLOR = 4;
  EXPRESSION = 5;
  MAP = 6;
  SYMBOL_ID = 7;
  FONT_STYLE = 8;
  TEXT_DATA = 9;
  INVALID = 10;
  NODE_FIELD_ALIAS = 11;
  CMS_ALIAS = 12;
  PROP_REF = 13;
  IMAGE = 14;
  MANAGED_STRING_ALIAS = 15;
  LINK = 16;
  JS_RUNTIME_ALIAS = 17;
  SLOT_CONTENT_ID = 18;
  DATE = 19;
  KEYFRAME_TRACK_ID = 20;
  KEYFRAME_TRACK_PARAMETER_DATA = 21;
  EASING = 22;
  TIMING = 23;
  VECTOR = 24;
  COLOR_ARRAY = 25;
  LINE = 26;
  CIRCLE = 27;
  ROTATION_3D = 28;
  CIRCLE_POINT = 29;
  GRADIENT = 30;
  COLOR_POINT = 31;
}

enum VariableResolvedDataType {
  BOOLEAN = 0;
  FLOAT = 1;
  STRING = 2;
  COLOR = 4;
  MAP = 5;
  SYMBOL_ID = 6;
  FONT_STYLE = 7;
  TEXT_DATA = 8;
  IMAGE = 9;
  LINK = 10;
  JS_RUNTIME_ALIAS = 11;
  SLOT_CONTENT_ID = 12;
  KEYFRAME_TRACK_ID = 13;
  KEYFRAME_TRACK_PARAMETER_DATA = 14;
  EASING = 15;
  TIMING = 16;
  VECTOR = 17;
  COLOR_ARRAY = 18;
  LINE = 19;
  CIRCLE = 20;
  ROTATION_3D = 21;
  CIRCLE_POINT = 22;
  GRADIENT = 23;
  COLOR_POINT = 24;
}

message VariableAnyValue {
  bool boolValue = 1;
  string textValue = 2;
  float floatValue = 3;
  VariableID alias = 4;
  Color colorValue = 5;
  Expression expressionValue = 6;
  VariableMap mapValue = 7;
  SymbolId symbolIdValue = 8;
  VariableFontStyle fontStyleValue = 9;
  TextData textDataValue = 10;
  NodeFieldAlias nodeFieldAliasValue = 11;
  CMSAlias cmsAliasValue = 12;
  PropRefValue propRefValue = 13;
  ImageParameterValue imageValue = 14;
  ManagedStringAlias managedStringAliasValue = 15;
  Hyperlink linkValue = 16;
  JsRuntimeAlias jsRuntimeAliasValue = 17;
  SlotContentId slotContentIdValue = 18;
  KeyframeTrackId keyframeTrackIdValue = 19;
  KeyframeTrackParameterValue keyframeTrackParameterValue = 20;
  EasingData easingValue = 21;
  Vector vectorValue = 22;
  ColorArray colorArrayValue = 23;
  Line lineValue = 24;
  Circle circleValue = 25;
  Rotation3D rotation3DValue = 26;
  CirclePoint circlePointValue = 27;
  Gradient gradientValue = 28;
  ColorPoint colorPointValue = 29;
}

enum ExpressionFunction {
  ADDITION = 0;
  SUBTRACTION = 1;
  RESOLVE_VARIANT = 2;
  MULTIPLY = 3;
  DIVIDE = 4;
  EQUALS = 5;
  NOT_EQUAL = 6;
  LESS_THAN = 7;
  LESS_THAN_OR_EQUAL = 8;
  GREATER_THAN = 9;
  GREATER_THAN_OR_EQUAL = 10;
  AND = 11;
  OR = 12;
  NOT = 13;
  STRINGIFY = 14;
  TERNARY = 15;
  VAR_MODE_LOOKUP = 16;
  NEGATE = 17;
  IS_TRUTHY = 18;
  KEYFRAME = 19;
}

message Expression {
  ExpressionFunction expressionFunction = 1;
  VariableData[] expressionArguments = 2;
}

message VariableMapValue {
  string key = 1;
  VariableData value = 2;
  GUID guidKey = 3;
}

message VariableMap {
  VariableMapValue[] values = 1;
}

message ColorArray {
  VariableData[] colors = 1;
}

message VariableFontStyle {
  VariableData asString = 1;
  VariableData asFloat = 2;
  VariableData asVariations = 3;
}

message ImageParameterValue {
  Image image = 1;
  Image imageThumbnail = 2;
  Image animatedImage = 6;
  string altText = 3;
  uint originalImageHeight = 4;
  uint originalImageWidth = 5;
  uint animationFrame = 7;
}

message ThumbnailInfo {
  GUID nodeID = 1;
  string thumbnailVersion = 2;
}

message AiCanvasPrompt {
  string userPrompt = 1;
  string authorId = 2;
  GUID[] parentNodeIds = 3;
}

message NodeFieldAlias {
  GUIDPath stablePathToNode = 1;
  NodeFieldAliasType nodeField = 2;
  string indexOrKey = 3;
}

enum NodeFieldAliasType {
  MISSING = 0;
  COMPONENT_PROP_ASSIGNMENTS = 1;
}

message CMSAlias {
  string collectionId = 1;
  string itemId = 2;
  string fieldId = 3;
  VariableDataType type = 4;
}

message JsRuntimeAlias {
  string lookupKey = 1;
}

message PropRefValue {
  GUID defId = 1;
}

message ManagedStringId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ManagedStringPlaceholderMapEntry {
  string key = 1;
  string value = 2;
}

message SlotContentId {
  GUID guid = 1;
}

message ManagedStringAlias {
  ManagedStringId managedStringId = 1;
  ManagedStringPlaceholderMapEntry[] placeholderValues = 2;
}

message KeyframeTrackId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message AnimationPresetId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message ToolId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message CustomEffectId {
  GUID guid = 1;
  AssetRef assetRef = 2;
}

message TRSSTransform2D {
  Vector translation = 1;
  float rotation = 2;
  Vector scale = 3;
  float shearX = 4;
}

message VariableData {
  VariableAnyValue value = 1;
  VariableDataType dataType = 2;
  VariableResolvedDataType resolvedDataType = 3;
}

message VariableSetMode {
  GUID id = 1;
  string name = 2;
  string sortPosition = 3;
  VariableSetID parentVariableSetId = 4;
  GUID parentModeId = 5;
}

message VariableDataValues {
  VariableDataValuesEntry[] entries = 1;
}

message VariableDataValuesEntry {
  GUID modeID = 1;
  VariableData variableData = 2;
}

enum VariableScope {
  ALL_SCOPES = 0;
  TEXT_CONTENT = 1;
  CORNER_RADIUS = 2;
  WIDTH_HEIGHT = 3;
  GAP = 4;
  ALL_FILLS = 5;
  FRAME_FILL = 6;
  SHAPE_FILL = 7;
  TEXT_FILL = 8;
  STROKE = 9;
  STROKE_FLOAT = 10;
  EFFECT_FLOAT = 11;
  EFFECT_COLOR = 12;
  OPACITY = 13;
  FONT_STYLE = 14;
  FONT_FAMILY = 15;
  FONT_SIZE = 16;
  LINE_HEIGHT = 17;
  LETTER_SPACING = 18;
  PARAGRAPH_SPACING = 19;
  PARAGRAPH_INDENT = 20;
  FONT_VARIATIONS = 21;
  TRANSFORM = 22;
}

message KeyframeAnyValue {
  float floatValue = 1;
  Color colorValue = 2;
  TextData textDataValue = 3;
  Vector vectorValue = 4;
}

enum KeyframeValueType {
  FLOAT = 0;
  INVALID = 1;
  COLOR = 2;
  TEXT_DATA = 3;
  VECTOR = 4;
}

message KeyframeValueData {
  KeyframeAnyValue value = 1;
  KeyframeValueType valueType = 2;
}

enum KeyframeTrackParameterType {
  INVALID = 0;
  MANUAL = 1;
  ANIMATION_PRESET = 2;
}

message ManualKeyframeTrackParameter {
  KeyframeTrackId keyframeTrackId = 1;
  GUID timelineDefId = 2;
}

message AnimationPresetKeyframeTrackParameter {
  AnimationPresetId animationPresetId = 1;
  KeyframeTrackId keyframeTrackId = 2;
  GUID timelineDefId = 3;
}

message KeyframeTrackAnyParameter {
  ManualKeyframeTrackParameter manual = 1;
  AnimationPresetKeyframeTrackParameter animationPreset = 2;
  GUID animationStyleBindingId = 3;
}

message KeyframeTrackParameter {
  KeyframeTrackAnyParameter value = 1;
  KeyframeTrackParameterType type = 2;
}

message KeyframeTrackParameterValue {
  KeyframeTrackParameter[] parameters = 1;
}

message AnimationPresets {
  AnimationPresetData[] presets = 1;
}

message AnimationPresetData {
  AnimationPresetId animationPresetId = 1;
  GUID timelineDefId = 2;
}

message StyleAnimation {
  AnimationPresetId animationPresetId = 1;
}

message StyleIdForAnimation {
  GUID id = 1;
  GUID timelineDefId = 2;
  StyleId animationStyleId = 3;
  int64 timelineOffset = 4;
}

message Tools {
  ToolData[] tools = 1;
}

message ToolData {
  ToolId toolId = 1;
  CodeComponentId backingCodeComponentId = 2;
  ComponentPropAssignment[] componentPropAssignments = 3;
}

message CustomEffects {
  CustomEffectData[] customEffects = 1;
}

message CustomEffectData {
  CustomEffectId customEffectId = 1;
}

message SpringParams {
  float stiffness = 1;
  float damping = 2;
  float mass = 3;
}

message TransitionEasingAnyValue {
  SpringParams springEasing = 1;
  BezierHandles bezierEasing = 2;
}

message EasingData {
  EasingType easingType = 1;
  TransitionEasingAnyValue easingValue = 2;
}

message TransitionOverride {
  GUID id = 1;
  float duration = 2;
  VariableData durationVar = 3;
  float delay = 4;
  VariableData delayVar = 5;
  EasingData easing = 6;
  VariableData easingVar = 7;
  uint64 createdAtMs = 8;
  GUID[] interactionIDs = 9;
  bool disabled = 10;
}

message TransitionOverrideData {
  TransitionOverride[] all = 1;
  TransitionOverridePropMap propertyOverrides = 2;
}

enum TransitionOverrideProp {
  ALL = 0;
  OPACITY = 1;
  TRANSLATION = 2;
  ROTATION = 3;
  SCALE = 4;
}

enum TransitionOverrideBindingTopLevelField {
  MISSING = 0;
  PARAMETER_CONSUMPTION_MAP = 1;
  EFFECT_DATA = 2;
  FILL_PAINT_DATA = 3;
  STROKE_PAINT_DATA = 4;
}

message TransitionOverrideBindingLocation {
  TransitionOverrideBindingTopLevelField topLevelField = 1;
  int parameterFieldValue = 2;
  int index = 3;
  int effectParametrizedFieldValue = 4;
}

enum KeyframeBindingEffectParametrizedField {
  MISSING = 0;
  OFFSET_X = 1;
  OFFSET_Y = 2;
  RADIUS = 3;
  SPREAD = 4;
  COLOR = 5;
  REFRACTION_RADIUS = 6;
  SPECULAR_ANGLE = 7;
  SPECULAR_INTENSITY = 8;
  CHROMATIC_ABERRATION = 9;
  SPLAY = 10;
  REFRACTION_INTENSITY = 11;
  START_RADIUS = 12;
  START_OFFSET_X = 13;
  START_OFFSET_Y = 14;
  END_OFFSET_X = 15;
  END_OFFSET_Y = 16;
  NOISE_SIZE_X = 17;
  NOISE_SIZE_Y = 18;
  DENSITY = 19;
  EFFECT_OPACITY = 20;
  SECONDARY_COLOR = 21;
}

message NodeContentsKeyframeBindingLocation {
  TransitionOverrideBindingTopLevelField topLevelField = 1;
  VariableField parameterFieldValue = 2;
  int index = 3;
  KeyframeBindingEffectParametrizedField effectParametrizedFieldValue = 4;
}

message TransitionOverridePropMap {
  TransitionOverridePropMapEntry[] entries = 1;
}

message TransitionOverridePropMapEntry {
  TransitionOverrideProp prop = 1;
  TransitionOverride[] overrides = 2;
  TransitionOverrideBindingLocation bindingLocation = 3;
  NodeContentsKeyframeBindingLocation nodeContentsBindingLocation = 4;
}

enum CodeSyntaxPlatform {
  WEB = 0;
  ANDROID = 1;
  iOS = 2;
}

message OptionalVector {
  Vector value = 1;
}

enum HTMLTag {
  AUTO = 0;
  ARTICLE = 1;
  SECTION = 2;
  NAV = 3;
  ASIDE = 4;
  H1 = 5;
  H2 = 6;
  H3 = 7;
  H4 = 8;
  H5 = 9;
  H6 = 10;
  HGROUP = 11;
  HEADER = 12;
  FOOTER = 13;
  ADDRESS = 14;
  P = 15;
  HR = 16;
  PRE = 17;
  BLOCKQUOTE = 18;
  OL = 19;
  UL = 20;
  MENU = 21;
  LI = 22;
  DL = 23;
  DT = 24;
  DD = 25;
  FIGURE = 26;
  FIGCAPTION = 27;
  MAIN = 28;
  DIV = 29;
  A = 30;
  EM = 31;
  STRONG = 32;
  SMALL = 33;
  S = 34;
  CITE = 35;
  Q = 36;
  DFN = 37;
  ABBR = 38;
  RUBY = 39;
  RT = 40;
  RP = 41;
  DATA = 42;
  TIME = 43;
  CODE = 44;
  VAR = 45;
  SAMP = 46;
  KBD = 47;
  SUB = 48;
  SUP = 49;
  I = 50;
  B = 51;
  U = 52;
  MARK = 53;
  BDI = 54;
  BDO = 55;
  SPAN = 56;
  BR = 57;
  WBR = 58;
  PICTURE = 59;
  SOURCE = 60;
  IMG = 61;
  FORM = 62;
  LABEL = 63;
  INPUT = 64;
  BUTTON = 65;
  SELECT = 66;
  DATALIST = 67;
  OPTGROUP = 68;
  OPTION = 69;
  TEXTAREA = 70;
  OUTPUT = 71;
  PROGRESS = 72;
  METER = 73;
  FIELDSET = 74;
  LEGEND = 75;
  VIDEO = 76;
}

enum ARIARole {
  AUTO = 0;
  NONE = 52;
  APPLICATION = 30;
  BANNER = 67;
  COMPLEMENTARY = 68;
  CONTENTINFO = 69;
  FORM = 70;
  MAIN = 71;
  NAVIGATION = 72;
  REGION = 73;
  SEARCH = 74;
  SEPARATOR = 13;
  ARTICLE = 31;
  COLUMNHEADER = 35;
  DEFINITION = 36;
  DIRECTORY = 38;
  DOCUMENT = 39;
  GROUP = 44;
  HEADING = 45;
  IMG = 46;
  LIST = 48;
  LISTITEM = 49;
  MATH = 50;
  NOTE = 53;
  PRESENTATION = 55;
  ROW = 56;
  ROWGROUP = 57;
  ROWHEADER = 58;
  TABLE = 62;
  TOOLBAR = 65;
  BUTTON = 1;
  CHECKBOX = 2;
  GRIDCELL = 3;
  LINK = 4;
  MENUITEM = 5;
  MENUITEMCHECKBOX = 6;
  MENUITEMRADIO = 7;
  OPTION = 8;
  PROGRESSBAR = 9;
  RADIO = 10;
  SCROLLBAR = 11;
  SLIDER = 14;
  SPINBUTTON = 15;
  TAB = 17;
  TABPANEL = 18;
  TEXTBOX = 19;
  TREEITEM = 20;
  COMBOBOX = 21;
  GRID = 22;
  LISTBOX = 23;
  MENU = 24;
  MENUBAR = 25;
  RADIOGROUP = 26;
  TABLIST = 27;
  TREE = 28;
  TREEGRID = 29;
  TOOLTIP = 66;
  ALERT = 75;
  LOG = 76;
  MARQUEE = 77;
  STATUS = 78;
  TIMER = 79;
  ALERTDIALOG = 80;
  DIALOG = 81;
  SEARCHBOX = 12;
  SWITCH = 16;
  BLOCKQUOTE = 32;
  CAPTION = 33;
  CELL = 34;
  DELETION = 37;
  EMPHASIS = 40;
  FEED = 41;
  FIGURE = 42;
  GENERIC = 43;
  INSERTION = 47;
  METER = 51;
  PARAGRAPH = 54;
  STRONG = 59;
  SUBSCRIPT = 60;
  SUPERSCRIPT = 61;
  TERM = 63;
  TIME = 64;
  IMAGE = 82;
  HEADING_1 = 83;
  HEADING_2 = 84;
  HEADING_3 = 85;
  HEADING_4 = 86;
  HEADING_5 = 87;
  HEADING_6 = 88;
  HEADER = 89;
  FOOTER = 90;
  SIDEBAR = 91;
  SECTION = 92;
  MAINCONTENT = 93;
  TABLE_CELL = 94;
  WIDGET = 95;
}

message MigrationStatus {
  bool dsdCleanup = 1;
}

message NodeFieldMap {
  NodeFieldMapEntry[] entries = 1;
}

message NodeFieldMapEntry {
  GUID guid = 1;
  uint field = 2;
  uint lastModifiedSequenceNumber = 3;
}

enum ColorProfile {
  SRGB = 0;
  DISPLAY_P3 = 1;
}

enum DocumentColorProfile {
  LEGACY = 0;
  SRGB = 1;
  DISPLAY_P3 = 2;
}

enum ChildReadingDirection {
  NONE = 0;
  LEFT_TO_RIGHT = 1;
  RIGHT_TO_LEFT = 2;
}

message ARIAAttributeAnyValue {
  bool boolValue = 1;
  string stringValue = 2;
  float floatValue = 3;
  int intValue = 4;
  string[] stringArrayValue = 5;
}

enum ARIAAttributeDataType {
  BOOLEAN = 0;
  STRING = 1;
  FLOAT = 2;
  INT = 3;
  STRING_LIST = 4;
}

message ARIAAttributeData {
  ARIAAttributeDataType type = 1;
  ARIAAttributeAnyValue value = 2;
}

message ARIAAttributesMap {
  ARIAAttributesMapEntry[] entries = 1;
}

message ARIAAttributesMapEntry {
  string attribute = 1;
  ARIAAttributeData value = 2;
}

message HandoffStatusMapEntry {
  GUID guid = 1;
  SectionStatusInfo handoffStatus = 2;
}

message HandoffStatusMap {
  HandoffStatusMapEntry[] entries = 1;
}

message EditScopeInfo {
  EditScopeStack[] editScopeStacks = 1;
  EditScopeSnapshot[] snapshots = 2;
}

message EditScopeSnapshot {
  EditScopeStack[] frames = 1;
  uint[] nodeChangeFieldNumbers = 2;
}

message EditScopeStack {
  EditScope[] stack = 1;
}

message EditScope {
  EditScopeType type = 1;
  string label = 2;
  EditorType editorType = 3;
}

enum EditScopeType {
  INVALID = 0;
  TEST_SETUP = 1;
  USER = 2;
  PLUGIN = 3;
  SYSTEM = 4;
  REST_API = 5;
  ONBOARDING = 6;
  AUTOSAVE = 7;
  AI = 8;
}

enum SectionPresetState {
  INSERTED = 0;
  USER_EDITED = 1;
}

enum EmojiImageSet {
  APPLE = 0;
  NOTO = 1;
}

enum SelectionRegionFocusType {
  NONE = 0;
  PRIMARY = 1;
  SECONDARY = 2;
}

message SectionPresetInfo {
  uint64 shelfId = 1;
  uint64 templateId = 2;
  string templateName = 3;
  SectionPresetState state = 4;
}

message ClipboardSelectionRegion {
  GUID parent = 1;
  GUID[] nodes = 2;
  Vector enclosingFrameOffset = 3;
  bool pasteIsPartiallyOutsideEnclosingFrame = 4;
  SelectionRegionFocusType focusType = 5;
}

enum FirstDraftKitType {
  LOCAL = 0;
  LIBRARY = 1;
  NONE = 2;
}

message FirstDraftKit {
  string key = 1;
  FirstDraftKitType type = 2;
}

message FirstDraftData {
  string generationId = 1;
  FirstDraftKit kit = 2;
}

enum FirstDraftKitElementType {
  NONE = 0;
  BUILDING_BLOCK = 1;
  GROUPED_COMPONENT = 2;
}

message FirstDraftKitElementData {
  FirstDraftKitElementType type = 1;
}

enum PlatformShapeProperty {
  FILL = 0;
  STROKE = 1;
  TEXT = 2;
  STROKE_COLOR = 3;
}

enum PlatformShapeBehaviorType {
  SHAPE = 0;
  CONTAINER = 1;
  ADVANCED_CONTAINER = 2;
}

message PlatformShapePropertyMapEntry {
  PlatformShapeProperty property = 1;
  GUIDPath[] nodePaths = 2;
}

message PlatformShapeDefinition {
  PlatformShapePropertyMapEntry[] propertyMapEntries = 1;
  PlatformShapeBehaviorType behaviorType = 2;
  GUIDPath thumbnailNode = 3;
}

message NodeBehaviors {
  LinkBehavior link = 1;
  AppearBehavior appear = 2;
  HoverBehavior hover = 3;
  PressBehavior press = 4;
  FocusBehavior focus = 5;
  ScrollParallaxBehavior scrollParallax = 6;
  ScrollTransformBehavior scrollTransform = 7;
  CursorBehavior cursor = 8;
  MarqueeBehavior marquee = 9;
  CodeBehavior[] code = 10;
}

message BehaviorTransition {
  EasingType easingType = 1;
  float[] easingFunction = 2;
  float transitionDuration = 3;
  float delay = 4;
  VariableData transitionDurationVar = 5;
  VariableData delayVar = 6;
}

enum AppearBehaviorTrigger {
  PAGE_LOAD = 1;
  THIS_LAYER_IN_VIEW = 2;
  OTHER_LAYER_IN_VIEW = 3;
  SCROLL_DIRECTION = 4;
}

enum RelativeDirection {
  UP = 1;
  DOWN = 2;
  LEFT = 3;
  RIGHT = 4;
}

message AppearBehavior {
  AppearBehaviorTrigger trigger = 1;
  RelativeDirection direction = 2;
  GUID otherLayer = 3;
  BehaviorTransition enterTransition = 4;
  NodeChange enterState = 5;
  BehaviorTransition exitTransition = 6;
  NodeChange exitState = 7;
  bool playsOnce = 8;
  VariableData playsOnceVar = 9;
  bool isDeleted = 10;
}

message HoverBehavior {
  BehaviorTransition transition = 1;
  NodeChange state = 2;
  bool isDeleted = 3;
}

message PressBehavior {
  BehaviorTransition transition = 1;
  NodeChange state = 2;
  bool isDeleted = 3;
}

message FocusBehavior {
  BehaviorTransition transition = 1;
  NodeChange state = 2;
  bool isDeleted = 3;
}

message ScrollParallaxBehavior {
  ScrollDirection axis = 1;
  float speed = 2;
  bool relativeToPage = 3;
  VariableData speedVar = 4;
  bool isDeleted = 5;
}

enum ScrollTransformBehaviorTrigger {
  PAGE_HEIGHT = 1;
  THIS_LAYER_IN_VIEW = 2;
  OTHER_LAYER_IN_VIEW = 3;
}

message ScrollTransformBehavior {
  ScrollTransformBehaviorTrigger trigger = 1;
  GUID otherLayer = 2;
  BehaviorTransition transition = 3;
  NodeChange fromState = 4;
  NodeChange toState = 5;
  bool playsOnce = 6;
  bool playsOnceVar = 7;
  VariableData playsOnceVar2 = 8;
  bool isDeleted = 9;
}

message CursorBehavior {
  float hotspotX = 1;
  float hotspotY = 2;
  GUID cursorGuid = 3;
  bool isDeleted = 4;
}

message MarqueeBehavior {
  RelativeDirection direction = 1;
  float speed = 2;
  bool shouldLoopInfinitely = 3;
  VariableData speedVar = 4;
  VariableData shouldLoopInfinitelyVar = 5;
  VariableData pauseOnHover = 6;
  bool isDeleted = 7;
}

message CodeBehavior {
  CodeComponentId codeComponentId = 1;
  ComponentPropAssignment[] componentPropAssignments = 2;
  bool isDeleted = 3;
}

message ClientRenderedMetadata {
  string loadID = 1;
  string trackingSessionId = 2;
  uint trackingSessionSequenceId = 3;
  string reconnectID = 4;
}

enum LinkBehaviorType {
  URL = 1;
  PAGE = 2;
}

message LinkBehavior {
  LinkBehaviorType type = 1;
  string url = 2;
  GUID page = 3;
  bool openInNewWindow = 4;
}

message VariableIdOrVariableOverrideId {
  VariableID variableId = 1;
  VariableOverrideId variableOverrideId = 2;
}

struct IndexFontVariationAxis {
  string tag;
  string name;
  float min;
  float max;
  float defaultValue;
}

struct IndexFontVariationAxisValue {
  string tag;
  float value;
}

message IndexFontStyle {
  string name = 1;
  string postscript = 2;
  float weight = 3;
  bool italic = 4;
  float stretch = 5;
  IndexFontVariationAxisValue[] variationAxisValues = 6;
}

message IndexFontFile {
  string filename = 1;
  uint version = 2;
  string family = 3;
  IndexFontStyle[] styles = 4;
  IndexFontVariationAxis[] variationAxes = 5;
  bool useFontOpticalSize = 6;
}

struct IndexFamilyRename {
  string oldFamily;
  string newFamily;
}

struct IndexStyleRename {
  string oldStyle;
  string newStyle;
}

struct IndexFamilyStylesRename {
  string familyName;
  IndexStyleRename[] styleRenames;
}

struct IndexRenames {
  IndexFamilyRename[] family;
  IndexFamilyStylesRename[] style;
}

struct IndexEmojiSequence {
  uint[] codepoints;
}

struct IndexEmojis {
  uint revision;
  uint[] sizes;
  IndexEmojiSequence[] sequences;
}

message FontIndex {
  uint schemaVersion = 1;
  IndexFontFile[] files = 2;
  IndexRenames renames = 3;
  IndexEmojis emojis = 4;
}

message SlideThemeData {
  ThemeID themeID = 1;
  string version = 2;
}

enum SlideNumber {
  NONE = 0;
  SLIDE = 1;
  SECTION = 2;
  SUBSECTION = 3;
  TOTAL_WITHIN_DECK = 4;
  TOTAL_WITHIN_SECTION = 5;
}

enum NodeChatMessageType {
  USER_MESSAGE = 0;
  ASSISTANT_MESSAGE = 1;
  TOOL_MESSAGE = 2;
  SYSTEM_MESSAGE = 3;
}

message NodeChatMessage {
  GUID id = 1;
  NodeChatMessageType type = 2;
  string userId = 3;
  string textContent = 4;
  uint sentAt = 5;
  NodeChatToolCall[] toolCalls = 6;
  NodeChatToolResult[] toolResults = 7;
  uint64 sentAt64 = 8;
}

message NodeChatToolCall {
  string toolCallId = 1;
  string toolName = 2;
  string argsJson = 3;
}

message NodeChatToolResult {
  string toolCallId = 1;
  string toolName = 2;
  string resultJson = 3;
}

message NodeChatExchange {
  GUID node = 1;
  NodeChatMessage[] messages = 2;
  bool isTyping = 3;
  FileUpdate[] fileUpdates = 4;
}

message NodeChatCompressionState {
  uint startIndex = 1;
  string summary = 2;
}

message FileUpdate {
  string name = 1;
  string contents = 2;
  bool isDeleted = 3;
}

message AIChatContentPart {
  AIChatContentPartType type = 1;
  AIChatContentPartAnyValue value = 2;
}

enum AIChatContentPartType {
  INVALID = 0;
  TEXT = 1;
  SELECTED_NODE_IDS = 2;
}

message AIChatContentPartAnyValue {
  string textValue = 1;
  string[] selectedNodeIds = 2;
}

enum AIChatMessageRole {
  USER = 0;
  ASSISTANT = 1;
  TOOL = 2;
  SYSTEM = 3;
}

message AIChatMessage {
  uint createdAtMs = 1;
  AIChatMessageRole role = 2;
  AIChatContentPart[] content = 3;
  string clientId = 4;
  uint64 createdAtMs64 = 5;
}

message AIChatThread {
  AIChatMessage[] messages = 1;
}

enum CooperTemplateType {
  CUSTOM = 0;
  TWITTER_POST = 1;
  LINKEDIN_POST = 2;
  INSTA_POST_SQUARE = 3;
  INSTA_POST_PORTRAIT = 4;
  INSTA_STORY = 5;
  INSTA_AD = 6;
  FACEBOOK_POST = 7;
  FACEBOOK_COVER_PHOTO = 8;
  FACEBOOK_EVENT_COVER = 9;
  FACEBOOK_AD_PORTRAIT = 10;
  FACEBOOK_AD_SQUARE = 11;
  PINTEREST_AD_PIN = 12;
  TWITTER_BANNER = 13;
  LINKEDIN_POST_SQUARE = 15;
  LINKEDIN_POST_PORTRAIT = 16;
  LINKEDIN_POST_LANDSCAPE = 17;
  LINKEDIN_PROFILE_BANNER = 18;
  LINKEDIN_ARTICLE_BANNER = 19;
  LINKEDIN_AD_LANDSCAPE = 20;
  LINKEDIN_AD_SQUARE = 21;
  LINKEDIN_AD_VERTICAL = 22;
  YOUTUBE_THUMBNAIL = 23;
  YOUTUBE_BANNER = 24;
  YOUTUBE_AD = 25;
  TWITCH_BANNER = 26;
  GOOGLE_LEADERBOARD_AD = 27;
  GOOGLE_LARGE_AD = 28;
  GOOGLE_MED_AD = 29;
  GOOGLE_MOBILE_BANNER_AD = 30;
  GOOGLE_SKYSCRAPER_AD = 31;
  CARD_HORIZONTAL = 32;
  CARD_VERTICAL = 33;
  PRINT_US_LETTER = 34;
  POSTER = 35;
  BANNER_STANDARD = 36;
  BANNER_WIDE = 37;
  BANNER_ULTRAWIDE = 38;
  NAME_TAG_PORTRAIT = 39;
  NAME_TAG_LANDSCAPE = 40;
  INSTA_REEL_COVER = 41;
  ZOOM_BACKGROUND = 42;
  TIKTOK_POST = 43;
  INSTA_AD_PORTRAIT = 44;
  INSTA_POST_TALL_PORTRAIT = 45;
  TWITTER_POST_SQUARE = 46;
  FACEBOOK_POST_SQUARE = 47;
  FACEBOOK_POST_PORTRAIT = 48;
  FACEBOOK_STORY = 49;
  GOOGLE_SQUARE_AD = 50;
  GOOGLE_SMALL_SQUARE_AD = 51;
  GOOGLE_NARROW_SKYSCRAPER_AD = 52;
  GOOGLE_HALF_PAGE_AD = 53;
  GOOGLE_LARGE_LEADERBOARD_AD = 54;
  GOOGLE_BILLBOARD_AD = 55;
  GOOGLE_BANNER_LEADERBOARD_AD = 56;
  GOOGLE_TOP_BANNER_AD = 57;
  GOOGLE_MOBILE_LEADERBOARD_BANNER_AD = 58;
  GOOGLE_LARGE_MOBILE_BANNER_AD = 59;
  GOOGLE_MOBILE_INTERSTITIAL_AD = 60;
  GOOGLE_MOBILE_MED_RECTANGLE_AD = 61;
  PINTEREST_PIN_STANDARD = 62;
  PINTEREST_PIN_SQUARE = 63;
  PINTEREST_AD_SQUARE = 64;
  PRINT_A4 = 65;
}

message CooperTemplateData {
  CooperTemplateType type = 1;
}

message ImageImportMap {
  ImageImport[] imports = 1;
}

message ImageImport {
  string name = 1;
  Image image = 2;
}

enum InterpolationType {
  HOLD = 0;
  BEZIER = 1;
  SPRING = 2;
}

message BezierHandles {
  float p1x = 1;
  float p1y = 2;
  float p2x = 3;
  float p2y = 4;
}

enum KeyframeOperation {
  SET = 0;
  SCALE = 1;
  OFFSET = 2;
}

enum TimelinePositionType {
  ABSOLUTE = 0;
  RELATIVE = 1;
}

enum PlaybackStyle {
  ONCE = 0;
  LOOP = 1;
  BOOMERANG = 2;
}
`);xy(Br);var dN=new Uint8Array([40,181,47,253]);function Pc(e){return e.length>=4&&e[0]===40&&e[1]===181&&e[2]===47&&e[3]===253}var qs=null;async function wc(){qs||(qs=Qi(Br))}function kc(){return Ey(Br)}function Lc(e){if(!qs)throw new Error("Codec not initialized. Call initCodec() first.");return qs.encodeMessage(e)}function mN(e){return new Map(e.fields.map(t=>[t.value,t]))}function _c(e,t){let n=e.fields.get(t.name);return n||(n=mN(t),e.fields.set(t.name,n)),n}function Ay(e,t,n){switch(t.type){case"bool":case"byte":e.readByte();return;case"int":e.readVarInt();return;case"uint":e.readVarUint();return;case"float":e.readVarFloat();return;case"string":e.skipString();return;case"int64":e.readVarInt64();return;case"uint64":e.readVarUint64();return}let r=t.type?n.definitions.get(t.type):void 0;if(!r)throw new Error(`Invalid Kiwi field type: ${String(t.type)}`);if(r.kind==="ENUM"){e.readVarUint();return}hN(e,r,n)}function Zs(e,t,n){if(!t.isArray){Ay(e,t,n);return}if(t.type==="byte"){e.skipByteArray();return}let r=e.readVarUint();for(;r-- >0;)Ay(e,t,n)}function hN(e,t,n){if(t.kind==="STRUCT"){for(let i of t.fields)Zs(e,i,n);return}let r=_c(n,t);for(;;){let i=e.readVarUint();if(i===0)return;let o=r.get(i);if(!o)throw new Error(`Invalid field ${i} in Kiwi ${t.name}`);Zs(e,o,n)}}function Ny(e,t,n){let r=e.readVarUint(),i=t.type?n.definitions.get(t.type):void 0;return i?.kind==="ENUM"?i.fields.find(o=>o.value===r)?.name??null:null}function gN(e,t,n){let r=_c(n,t),i=null,o=null,s=null,a=null,l=null,u=null,c=null,f=null,m=!1;for(;;){let g=e.readVarUint();if(g===0)break;let S=r.get(g);if(!S)throw new Error(`Invalid field ${g} in Kiwi NodeChange`);switch(S.name){case"guid":i=e.readVarUint(),o=e.readVarUint();break;case"parentIndex":s=e.readVarUint(),a=e.readVarUint(),l=e.offset,e.skipString();break;case"phase":u=Ny(e,S,n);break;case"type":c=Ny(e,S,n);break;case"name":c==="DOCUMENT"||c==="CANVAS"?f=e.readString():e.skipString();break;case"internalOnly":m=!!e.readByte();break;default:Zs(e,S,n)}}if(c!=="DOCUMENT"&&c!=="CANVAS"||i===null||o===null)return null;let I=null;if(l!==null){let g=e.offset;e.offset=l,I=e.readString(),e.offset=g}let y=s===null||a===null?null:`${s}:${a}`;return{sourceId:`${i}:${o}`,parentId:y,position:I,phase:u,type:c,name:f??"Page",internalOnly:m}}function Cy(e,t){let n=new Map(e.definitions.map(c=>[c.name,c])),r={definitions:n,fields:new Map},i=n.get("Message"),o=n.get("NodeChange");if(i?.kind!=="MESSAGE"||o?.kind!=="MESSAGE")return[];let s=new kt(t),a=_c(r,i),l=[];for(;;){let c=s.readVarUint();if(c===0)break;let f=a.get(c);if(!f)throw new Error(`Invalid field ${c} in Kiwi Message`);if(f.name!=="nodeChanges"||!f.isArray){Zs(s,f,r);continue}let m=s.readVarUint();for(;m-- >0;){let I=gN(s,o,r);I&&l.push(I)}break}let u=l.find(c=>c.type==="DOCUMENT"&&c.phase!=="REMOVED")?.sourceId;return l.filter(c=>c.type==="CANVAS"&&c.phase!=="REMOVED"&&(!u||c.parentId===u)).sort((c,f)=>{let m=c.position??"",I=f.position??"";return m<I?-1:m>I?1:0}).map(({sourceId:c,name:f,position:m,internalOnly:I})=>({sourceId:c,name:f,position:m,internalOnly:I}))}function Vc(e){let t=Math.floor(e/94),n=String.fromCharCode(33+e%94);return"~".repeat(t)+n}function Pn(e,t){if(e!==null&&t!==null&&e>=t)return null;let n=e??"",r=t??"",i=0;for(;i<n.length&&i<r.length&&n[i]===r[i];)i++;let o=i<n.length?n.charCodeAt(i):32,s=t!==null&&i<t.length?t.charCodeAt(i):127;if(s-o>1)return n.slice(0,i)+String.fromCharCode(Math.floor((o+s)/2));if(i<n.length)return n.slice(0,i+1)+(Pn(n.slice(i+1),null)??"O");let a=t?.slice(i+1)??"";return!t||a===""?null:t.slice(0,i+1)+(Pn(null,a)??"")}function yN(e,t,n){for(let r=Pn(e,t);r!==null;r=Pn(r,t)){if(r+n<t)return r+n;if(!t.startsWith(r))return null}return null}function vN(e,t,n=""){let r=Pn(e,t);return r===null?(Pn(e,null)??"O")+n:n?t===null?r+n:yN(e,t,n)??r:r}function IN(e,t){return Pn(e,t)!==null}function TN(e){let t=[],n=new Map;for(let i=0;i<e.length;i++){let o=e[i];if(!o)continue;let s=0,a=t.length;for(;s<a;){let l=s+a>>1;(e[t[l]]??"")<o?s=l+1:a=l}s===0&&i>0&&!IN(null,o)||(s>0&&n.set(i,t[s-1]),t[s]=i)}let r=new Set;for(let i=t.at(-1);i!==void 0;i=n.get(i))r.add(i);return r}function Oy(e,t={}){let n=[],r=null,i=[],o=(u,c,f)=>{if(t.suffix){let I=vN(c,f,t.suffix());return f===null||I<f?I:null}let m=Vc(u);return(c===null||m>c)&&(f===null||m<f)?m:Pn(c,f)},s=u=>{let c=[],f=r;for(let m of i){let I=o(m,f,u);if(I===null)return null;c.push(I),f=I}return c},a=TN(e);for(let u=0;u<e.length;u++){let c=e[u],f=c&&a.has(u)?s(c):null;c&&f?(i.forEach((m,I)=>n[m]=f[I]),n[u]=c,r=c,i=[]):i.push(u)}let l=s(null)??[];return i.forEach((u,c)=>n[u]=l[c]),n}function Fc(e){if(new TextDecoder().decode(e.slice(0,8))!=="fig-kiwi")return null;let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=12,r=[];for(;n<e.length;){let i=t.getUint32(n,!0);n+=4,r.push(e.slice(n,n+i)),n+=i}return r.length>=2?r:null}function Gc(e,t,n=101){let r,i=globalThis.Bun?.zstdCompressSync;i?r=i(t):r=ai(t);let o=16+e.length+4+r.length,s=new Uint8Array(o),a=new DataView(s.buffer);s.set(new TextEncoder().encode("fig-kiwi"),0),a.setUint32(8,n,!0);let l=12;return a.setUint32(l,e.length,!0),l+=4,s.set(e,l),l+=e.length,a.setUint32(l,r.length,!0),l+=4,s.set(r,l),s}function Ky(e){switch(e){case"FRAME":return"FRAME";case"RECTANGLE":return"RECTANGLE";case"ROUNDED_RECTANGLE":return"ROUNDED_RECTANGLE";case"ELLIPSE":return"ELLIPSE";case"TEXT":return"TEXT";case"LINE":return"LINE";case"STAR":return"STAR";case"POLYGON":return"REGULAR_POLYGON";case"VECTOR":return"VECTOR";case"BOOLEAN_OPERATION":return"BOOLEAN_OPERATION";case"GROUP":return"FRAME";case"SECTION":return"SECTION";case"COMPONENT":return"SYMBOL";case"COMPONENT_SET":return"FRAME";case"INSTANCE":return"INSTANCE";case"CONNECTOR":return"CONNECTOR";case"SHAPE_WITH_TEXT":return"SHAPE_WITH_TEXT";default:return"RECTANGLE"}}function Yy(e){let t=e.flipX?-1:1,n=Math.cos(e.rotation*Math.PI/180),r=Math.sin(e.rotation*Math.PI/180),i=n*t,o=-r*t,s=r,a=n,l=e.width/2,u=e.height/2;return{m00:i,m01:o,m02:e.x+l-i*l-o*u,m10:s,m11:a,m12:e.y+u-s*l-a*u}}function SN(e){if(!e||typeof e!="object")return!1;let t=e;return Number.isFinite(t.sessionID)&&Number.isFinite(t.localID)}function Ry(e,t){return e?`fig-guide:${e.sessionID}:${e.localID}`:`guide:${t}`}function qy(e){if(!Array.isArray(e))return[];let t=[];for(let[n,r]of e.entries()){if(!r||typeof r!="object")continue;let i=r;if(typeof i.offset!="number"||!Number.isFinite(i.offset))continue;let o=SN(i.guid)?i.guid:void 0;i.axis==="X"?t.push({id:Ry(o,n),axis:"x",position:i.offset,...o?{figGuid:o}:{}}):i.axis==="Y"&&t.push({id:Ry(o,n),axis:"y",position:i.offset,...o?{figGuid:o}:{}})}return t}function Jy(e){return e.map(t=>({axis:t.axis==="x"?"X":"Y",offset:t.position,...t.figGuid?{guid:t.figGuid}:{}}))}function bN(e,t){let n=e.baselines??[];if(e.logicalIndexToCharacterOffsetMap?.length!==t.length+1||n.length!==1)return!1;let r=n[0].position.y;return(e.glyphs??[]).every(i=>(i.rotation??0)===0&&i.position.y===r)}function Zy(e,t,n){if(!e||bN(e,n))return[];let r=[],i=e.truncationStartIndex??-1,o=e.glyphs??[];for(let s of i>=0?o.slice(0,i):o){let a=s.commandsBlob===void 0?void 0:t[s.commandsBlob];if(!a)return[];let l=s.advance*s.fontSize;r.push({commandsBlob:a,x:s.position.x,y:s.position.y,fontSize:s.fontSize,firstCharacter:s.firstCharacter,rotation:s.rotation,advance:Number.isFinite(l)?l:void 0})}return r}var EN=new Set((Br.definitions.find(e=>e.name==="OpenTypeFeature")?.fields??[]).map(e=>e.name)),Qy=[["fontVariantCommonLigatures","LIGA"],["fontVariantContextualLigatures","CALT"],["fontVariantDiscretionaryLigatures","DLIG"],["fontVariantHistoricalLigatures","HLIG"],["fontVariantOrdinal","ORDN"],["fontVariantSlashedZero","ZERO"]],xN=[["fontVariantNumericFigure",{LINING:"LNUM",OLDSTYLE:"ONUM"}],["fontVariantNumericSpacing",{PROPORTIONAL:"PNUM",TABULAR:"TNUM"}],["fontVariantNumericFraction",{DIAGONAL:"FRAC",STACKED:"AFRC"}],["fontVariantCaps",{SMALL:"SMCP",PETITE:"PCAP",ALL_SMALL:["SMCP","C2SC"],ALL_PETITE:["PCAP","C2PC"],UNICASE:"UNIC",TITLING:"TITL"}]],AN=Object.fromEntries(Qy.map(([e,t])=>[t,e])),NN={LNUM:{field:"fontVariantNumericFigure",value:"LINING"},ONUM:{field:"fontVariantNumericFigure",value:"OLDSTYLE"},PNUM:{field:"fontVariantNumericSpacing",value:"PROPORTIONAL"},TNUM:{field:"fontVariantNumericSpacing",value:"TABULAR"},FRAC:{field:"fontVariantNumericFraction",value:"DIAGONAL"},AFRC:{field:"fontVariantNumericFraction",value:"STACKED"},SMCP:{field:"fontVariantCaps",value:"SMALL"},PCAP:{field:"fontVariantCaps",value:"PETITE"},C2SC:{field:"fontVariantCaps",value:"ALL_SMALL"},C2PC:{field:"fontVariantCaps",value:"ALL_PETITE"},UNIC:{field:"fontVariantCaps",value:"UNICASE"},TITL:{field:"fontVariantCaps",value:"TITLING"}};function eo(e,t,n){let r=t.toUpperCase();e.some(i=>i.tag===r)||e.push({tag:r,enabled:n})}function Qc(e){let t=[];for(let[n,r]of Qy){let i=e[n];i!==void 0&&eo(t,r,i)}for(let[n,r]of xN){let i=r[String(e[n])];if(Array.isArray(i))for(let o of i)eo(t,o,!0);else i&&eo(t,i,!0)}for(let n of e.toggledOnOTFeatures??[])eo(t,n,!0);for(let n of e.toggledOffOTFeatures??[])eo(t,n,!1);return t}function CN(e,t,n,r,i,o){let s=AN[t];if(s){e[s]=n;return}let a=NN[t];if(a){n?(e[a.field]=a.value,o.delete(a.field)):e[a.field]===void 0&&o.set(a.field,"NORMAL");return}EN.has(t)&&(n?r.push(t):i.push(t))}function ef(e,t){let n=[],r=[],i=new Map;for(let o of t)CN(e,o.tag.toUpperCase(),o.enabled,n,r,i);for(let o of i.keys())e[o]="NORMAL";n.length>0&&(e.toggledOnOTFeatures=n),r.length>0&&(e.toggledOffOTFeatures=r)}function e0(e){return String.fromCharCode(e>>24&255,e>>16&255,e>>8&255,e&255)}function t0(e){if(e.length===4)return(e.charCodeAt(0)<<24|e.charCodeAt(1)<<16|e.charCodeAt(2)<<8|e.charCodeAt(3))>>>0}function tf(e){let t=[];for(let n of e.fontVariations??[]){if(typeof n.value!="number")continue;let r=typeof n.axisTag=="number"?e0(n.axisTag):n.axisName||"";r&&t.push({axis:r,value:n.value})}return t}function n0(e){if(e.length%2!==0)throw new Error("Hex string must contain an even number of characters");let t=new Uint8Array(e.length/2);for(let n=0;n<t.length;n++){let r=Number.parseInt(e.slice(n*2,n*2+2),16);if(Number.isNaN(r))throw new Error("Hex string contains invalid characters");t[n]=r}return t}var ON=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,"0"));function nf(e){if(typeof e.toHex=="function")return e.toHex();let t=Array.from({length:e.length},()=>"");for(let n=0;n<e.length;n++)t[n]=ON[e[n]];return t.join("")}function ia(e){return{r:e.r,g:e.g,b:e.b,a:"a"in e?e.a:1}}function no(e){let t={type:e.type,color:ia(e.color),opacity:e.opacity,visible:e.visible,blendMode:e.blendMode??"NORMAL"};return e.gradientStops&&(t.stops=e.gradientStops.map(n=>({color:ia(n.color),position:n.position}))),e.gradientTransform&&(t.transform=e.gradientTransform),e.imageHash&&(t.image={hash:n0(e.imageHash)}),e.imageScaleMode&&(t.imageScaleMode=e.imageScaleMode),e.imageTransform&&(t.transform=e.imageTransform),e.sourceNodeId&&(t.sourceNodeId=mt(e.sourceNodeId)),e.scale&&(t.scale=e.scale),e.spacing&&(t.spacing=e.spacing),e.patternSpacing&&(t.patternSpacing=e.patternSpacing),e.patternTileType&&(t.patternTileType=e.patternTileType),e.verticalAlignment&&(t.verticalAlignment=e.verticalAlignment),e.horizontalAlignment&&(t.horizontalAlignment=e.horizontalAlignment),e.noiseType&&(t.noiseType=e.noiseType),e.density!==void 0&&(t.density=e.density),e.noiseSize&&(t.noiseSize=e.noiseSize),e.customEffectId&&(t.customEffectId={guid:mt(e.customEffectId)}),t}function rf(e){return e?{r:e.r??0,g:e.g??0,b:e.b??0,a:e.a??1}:{...An}}function RN(e){return Object.keys(e).sort((t,n)=>Number(t)-Number(n)).map(t=>e[Number(t)]).map(t=>t.toString(16).padStart(2,"0")).join("")}function r0(e){if(e)return{m00:e.m00,m01:e.m01,m02:e.m02,m10:e.m10,m11:e.m11,m12:e.m12}}var Dy=null;function DN(e){let t=e.colorVar?.value?.alias;if(!(!t||!Dy))return Dy(t)??void 0}function MN(e){let t=DN(e);return t?{color:{...t,a:e.color?.a??1},opacity:e.opacity??t.a}:{color:rf(e.color),opacity:e.opacity??1}}function PN(e){let{color:t,opacity:n}=MN(e);return{type:e.type,color:t,opacity:n,visible:e.visible??!0,blendMode:e.blendMode??"NORMAL"}}function wN(e,t){!t.type.startsWith("GRADIENT")||!t.stops||(e.gradientStops=t.stops.map(n=>({color:rf(n.color),position:n.position})),t.transform&&(e.gradientTransform=r0(t.transform)))}function kN(e,t){if(t.type==="IMAGE"){if(t.image&&typeof t.image=="object"){let n=t.image;typeof n.hash=="object"?e.imageHash=RN(n.hash):typeof n.hash=="string"&&(e.imageHash=n.hash)}e.imageScaleMode=t.imageScaleMode??"FILL",t.transform&&(e.imageTransform=r0(t.transform))}}function LN(e,t){t.sourceNodeId&&(e.sourceNodeId=oe(t.sourceNodeId)),t.scale&&(e.scale=t.scale),t.spacing&&(e.spacing=t.spacing),t.patternSpacing&&(e.patternSpacing=t.patternSpacing),t.patternTileType&&(e.patternTileType=t.patternTileType),t.verticalAlignment&&(e.verticalAlignment=t.verticalAlignment),t.horizontalAlignment&&(e.horizontalAlignment=t.horizontalAlignment),t.noiseType&&(e.noiseType=t.noiseType),t.density!==void 0&&(e.density=t.density),t.noiseSize&&(e.noiseSize=t.noiseSize),t.customEffectId?.guid&&(e.customEffectId=oe(t.customEffectId.guid))}function i0(e){let t=PN(e);return wN(t,e),kN(t,e),LN(t,e),t}function zr(e){return e?e.map(i0):[]}function of(e){return e==="INSIDE"||e==="OUTSIDE"?e:"CENTER"}function o0(e,t,n,r,i,o){if(!e)return[];let s=of(n);return e.map(a=>({...i0(a),weight:t??1,align:s,cap:r??"NONE",join:i??"MITER",dashPattern:o??[]}))}function s0(e){return e?e.map(t=>({type:t.type,color:rf(t.color),offset:t.offset??{x:0,y:0},radius:t.radius??0,spread:t.spread??0,visible:t.visible??!0,blendMode:t.blendMode??"NORMAL",showShadowBehindNode:t.showShadowBehindNode??!0})):[]}function My(e,t,n){return t===0&&n===0?e:Bi(e,1,0,0,1,t,n)}function _N(e,t,n){let r=[...e.fillGeometry??[],...e.strokeGeometry??[]],i=r.length>0?Is(r):null,o=i?.x??0,s=i?.y??0,a=i?i.x+i.width:t,l=i?i.y+i.height:n;for(let c of e.derivedTextGlyphs??[]){let f=c.fontSize||0;o=Math.min(o,c.x-f*.25),s=Math.min(s,c.y-f),a=Math.max(a,c.x+f),l=Math.max(l,c.y+f*.35)}let u=1;return{left:Math.max(0,-o+(o<0?u:0)),top:Math.max(0,-s+(s<0?u:0)),right:Math.max(0,a-t+(a>t?u:0)),bottom:Math.max(0,l-n+(l>n?u:0))}}function VN(e,t,n){e.strokeGeometry&&e.strokeGeometry.length>0&&(e.strokeGeometry=My(e.strokeGeometry,t,n)),e.fillGeometry&&e.fillGeometry.length>0&&(e.fillGeometry=My(e.fillGeometry,t,n)),e.derivedTextGlyphs?.length&&(e.derivedTextGlyphs=e.derivedTextGlyphs.map(r=>({...r,x:r.x+t,y:r.y+n})))}function FN(e,t){if(e.nodeType!=="TEXT"||!t)return;e.textPathData=t;let n=e.width??0,r=e.height??0;e.textPathBox={x:0,y:0,width:n,height:r};let i=_N(e,n,r);if(i.left===0&&i.top===0&&i.right===0&&i.bottom===0)return;let o=i.left,s=i.top;e.x=(e.x??0)-o,e.y=(e.y??0)-s,e.width=n+i.left+i.right,e.height=r+i.top+i.bottom,(o!==0||s!==0)&&(e.textPathBox={x:o,y:s,width:n,height:r},VN(e,o,s))}var GN=new Set(["width","height"]),BN=new Set(["x","y","rotation","flipX","flipY"]),we=["textData","derivedTextData","textUserLayoutVersion","textExplicitLayoutVersion"],Lt=["strokeGeometry","vectorData"],UN={fillStyleId:["styleIdForFill"],strokeStyleId:["styleIdForStrokeFill"],textStyleId:["styleIdForText"],effectStyleId:["styleIdForEffect"],gridStyleId:["styleIdForGrid"],fills:["fillPaints","backgroundPaints","backgroundColor"],strokes:["strokePaints"],effects:["effects"],blendMode:["blendMode"],layoutGrids:["layoutGrids"],guides:["guides"],exportSettings:["exportSettings"],cornerRadius:["cornerRadius"],independentCorners:["rectangleCornerRadiiIndependent"],topLeftRadius:["rectangleTopLeftCornerRadius","rectangleCornerRadiiIndependent"],topRightRadius:["rectangleTopRightCornerRadius","rectangleCornerRadiiIndependent"],bottomLeftRadius:["rectangleBottomLeftCornerRadius","rectangleCornerRadiiIndependent"],bottomRightRadius:["rectangleBottomRightCornerRadius","rectangleCornerRadiiIndependent"],cornerSmoothing:["cornerSmoothing"],borderTopWeight:["borderTopWeight",...Lt],borderRightWeight:["borderRightWeight",...Lt],borderBottomWeight:["borderBottomWeight",...Lt],borderLeftWeight:["borderLeftWeight",...Lt],independentStrokeWeights:["borderStrokeWeightsIndependent","borderTopWeight","borderRightWeight","borderBottomWeight","borderLeftWeight",...Lt],strokeWeight:["strokeWeight",...Lt],strokeAlign:["strokeAlign",...Lt],strokeJoin:["strokeJoin",...Lt],strokeMiterLimit:["miterLimit",...Lt],strokeCap:[...Lt],dashPattern:[...Lt],text:[...we],styleRuns:[...we],fontSize:["fontSize",...we],fontFamily:["fontName","fontVersion",...we],fontWeight:["semanticWeight",...we],italic:["semanticItalic",...we],textAlignHorizontal:["textAlignHorizontal",...we],textAlignVertical:["textAlignVertical",...we],lineHeight:["lineHeight",...we],letterSpacing:["letterSpacing","textTracking",...we],textAutoResize:["textAutoResize",...we],textDecorationStyle:["textDecorationStyle",...we],textDecorationThickness:["textDecorationThickness",...we],textDecorationFills:["textDecorationFillPaints",...we],textUnderlineOffset:["textUnderlineOffset",...we],leadingTrim:["leadingTrim",...we],maxLines:["maxLines",...we],textParagraphs:[...we],listSpacing:["listSpacing",...we],paragraphSpacing:["paragraphSpacing",...we],paragraphIndent:["paragraphIndent",...we],hangingList:["hangingList",...we],fontVariations:["fontVariations",...we],fontFeatures:["fontVariantCommonLigatures","fontVariantContextualLigatures","toggledOnOTFeatures","toggledOffOTFeatures",...we],minWidth:["minSize"],minHeight:["minSize"],maxWidth:["maxSize"],maxHeight:["maxSize"],vectorNetwork:["vectorData","fillGeometry","strokeGeometry"],fillGeometry:["fillGeometry","vectorData"],strokeGeometry:["strokeGeometry","vectorData"],isMask:["mask"],maskType:["maskType"],maskIsOutline:["maskIsOutline"],componentPropertyDefinitions:["componentPropDefs"],componentPropertyReferences:["componentPropRefs"],componentPropertyAssignments:["componentPropAssignments"],variantPropSpecs:["variantPropSpecs"]};function sf(e=[]){return new Set(e.flatMap(t=>UN[t]??[]))}function ot(e){let t=sf(e.source.editedFields??[]);return t.size===0?e.source.fig.rawNodeFields:Object.fromEntries(Object.entries(e.source.fig.rawNodeFields).filter(([n])=>!t.has(n)))}function aa(e){let t=e.source.editedFields??[];return{...e.source.fig,rawNodeFields:ot(e),rawSize:t.some(n=>GN.has(n))?null:e.source.fig.rawSize,rawTransform:t.some(n=>BN.has(n))?null:e.source.fig.rawTransform}}function a0(e,t){if(!sf(e.source.editedFields??[]).has(t))return e.source.fig.rawNodeFields[t]}function zN(e){return Object.getPrototypeOf(e)===Object.prototype}function Hc(e){if(e===null||typeof e!="object")return e;if(Array.isArray(e))return e.map(n=>Hc(n));if(!zN(e))return structuredClone(e);let t={};for(let n of Object.keys(e))t[n]=Hc(e[n]);return t}function ro(e){return Hc(e)}var l0=64;function so(e,t=0){if(t>l0)throw new Error("Variable expression exceeds maximum depth");let n=e?.value;if(e?.dataType==="EXPRESSION"&&!n?.expressionValue)throw new Error("Missing variable expression value");if(!n)return;if(n.alias)return{multiplier:1,reference:n.alias};if(typeof n.floatValue=="number"&&Number.isFinite(n.floatValue))return{multiplier:n.floatValue};let r=n.expressionValue;if(r){if(r.expressionFunction==="STRINGIFY")return HN(r);if(r.expressionFunction!=="MULTIPLY"||!r.expressionArguments?.length)throw new Error(`Unsupported variable expression ${r.expressionFunction}`);return WN(r.expressionArguments,t)}}function HN(e){let t=e.expressionArguments??[],n=t.length===1?t[0].value?.alias:void 0;if(!n)throw new Error("Variable expression STRINGIFY must wrap one alias");return{multiplier:1,reference:n}}function WN(e,t){let n={multiplier:1};for(let r of e){let i=so(r,t+1);if(!i||n.reference&&i.reference)throw new Error("Variable expression is not a constant multiplied by one alias");n.multiplier*=i.multiplier,i.reference&&(n.reference=i.reference)}if(!Number.isFinite(n.multiplier))throw new Error("Variable expression has a non-finite multiplier");return n}function af(e,t,n=0){if(n>l0)throw new Error("Variable expression exceeds maximum depth");e?.value?.alias&&t(e.value.alias);for(let r of e?.value?.expressionValue?.expressionArguments??[])af(r,t,n+1)}var la={cornerRadius:"CORNER_RADIUS",topLeftRadius:"RECTANGLE_TOP_LEFT_CORNER_RADIUS",topRightRadius:"RECTANGLE_TOP_RIGHT_CORNER_RADIUS",bottomLeftRadius:"RECTANGLE_BOTTOM_LEFT_CORNER_RADIUS",bottomRightRadius:"RECTANGLE_BOTTOM_RIGHT_CORNER_RADIUS",strokeWeight:"STROKE_WEIGHT",borderTopWeight:"BORDER_TOP_WEIGHT",borderBottomWeight:"BORDER_BOTTOM_WEIGHT",borderLeftWeight:"BORDER_LEFT_WEIGHT",borderRightWeight:"BORDER_RIGHT_WEIGHT",itemSpacing:"STACK_SPACING",paddingLeft:"STACK_PADDING_LEFT",paddingTop:"STACK_PADDING_TOP",paddingRight:"STACK_PADDING_RIGHT",paddingBottom:"STACK_PADDING_BOTTOM",counterAxisSpacing:"STACK_COUNTER_SPACING",gridRowGap:"GRID_ROW_GAP",gridColumnGap:"GRID_COLUMN_GAP",text:"TEXT_DATA",visible:"VISIBLE",opacity:"OPACITY",width:"WIDTH",height:"HEIGHT",minWidth:"MIN_WIDTH",maxWidth:"MAX_WIDTH",minHeight:"MIN_HEIGHT",maxHeight:"MAX_HEIGHT",x:"X_POSITION",y:"Y_POSITION",rotation:"ROTATION",fontSize:"FONT_SIZE",letterSpacing:"LETTER_SPACING",lineHeight:"LINE_HEIGHT",fontFamily:"FONT_FAMILY"},Qn=Object.fromEntries(Object.entries(la).map(([e,t])=>[t,e])),ua=.01;function lf(e){return e==="ALIAS"||e==="EXPRESSION"}function Et(e){let t=e.parameterConsumptionMap,n=new Map,r=[];for(let i of[...e.variableConsumptionMap?.entries??[],...t?.entries??[]])i.variableField?n.set(i.variableField,i):r.push(i);return[...r,...n.values()]}function Zn(e,t){let n=Et(t);if(n.length===0)return{};let r=[];for(let i of[...Et(e),...n]){let o=i.variableField?r.findIndex(s=>s.variableField===i.variableField):-1;o<0?r.push(ro(i)):r[o]=ro(i)}return{parameterConsumptionMap:{entries:r}}}function uf(e,t,n,r,i=1,o=!1){let s=la[e];if(s)return f0(s,t,n,r,i,o)}var cf={fontFamily:"FONT_FAMILY",fontStyle:"FONT_STYLE",fontSize:"FONT_SIZE",letterSpacing:"LETTER_SPACING",lineHeight:"LINE_HEIGHT",paragraphSpacing:"PARAGRAPH_SPACING",paragraphIndent:"PARAGRAPH_INDENT"},jN=tc(cf);function u0(e,t,n){return Object.entries(e).flatMap(([r,i])=>{let o=cf[r];return!o||!i||!t.variables.has(i)?[]:[f0(o,i,t,n)]})}function c0(e){let t={};for(let n of Et(e)){let r=n.variableField&&jN[n.variableField],i=r?so(n.variableData)?.reference?.guid:void 0;r&&i&&(t[r]=oe(i))}return t}function ff(e,t,n){let r=e.variables.get(t);return r?.key?{assetRef:{key:r.key,...r.version?{version:r.version}:{}}}:{guid:n?.get(t)??mt(t)}}function f0(e,t,n,r,i=1,o=!1){if(!t)return{variableField:e};let s=n.variables.get(t);if(!s)throw new Error(`Missing bound variable ${t}`);if(!Number.isFinite(i))throw new Error("Non-finite variable binding multiplier");let a={dataType:"ALIAS",resolvedDataType:s.type,value:{alias:ff(n,t,r)}};return e==="TEXT_DATA"&&s.type!=="STRING"?{variableField:e,variableData:{dataType:"EXPRESSION",resolvedDataType:"STRING",value:{expressionValue:{expressionFunction:"STRINGIFY",expressionArguments:[a]}}}}:s.type!=="FLOAT"||!o&&i===1?{variableField:e,variableData:a}:{variableField:e,variableData:{dataType:"EXPRESSION",resolvedDataType:"FLOAT",value:{expressionValue:{expressionFunction:"MULTIPLY",expressionArguments:[{dataType:"FLOAT",resolvedDataType:"FLOAT",value:{floatValue:i}},a]}}}}}function d0(e,t){return e==="opacity"?ua:e==="rotation"?1:t}function p0(e,t,n,r,i){let o=d0(e,n.componentScale),s=t.variableBindingScales[e]===void 0?1:t.variableBindingScales[e]/o;return uf(e,t.boundVariables[e],r,i,s)}function m0(e,t,n){let r=new Set(Object.keys(e.boundVariables));for(let i of Et(ot(e))){if(!lf(i.variableData?.dataType))continue;let o=i.variableField&&Qn[i.variableField];o&&r.add(o)}return[...r].flatMap(i=>{let o=(e.variableBindingScales[i]??1)/(i==="opacity"?ua:1),s=uf(i,e.boundVariables[i],t,n,o,e.type==="INSTANCE"&&e.componentScale!==1);return s?[s]:[]})}function df(e){let t=e.variableField?Qn[e.variableField]:void 0;if(!t)return;let n=so(e.variableData);if(e.variableData?.value?.expressionValue&&!n?.reference)throw new Error("Variable expression must contain one alias");let r=n?.reference?.guid;return r?{field:t,variableId:oe(r),multiplier:n.multiplier}:void 0}function h0(e){let t={};for(let n of Et(e)){let r=df(n);r&&ln(r.field)&&(t[r.field]=r.multiplier*(r.field==="opacity"?ua:1))}return t}function ca(e=1){return e===1?{}:Object.fromEntries(Object.entries(Hr(la,e)).filter(([,t])=>t!==1))}function Hr(e,t,n={}){let r={};for(let i of Object.keys(e))ln(i)&&(r[i]=n[i]??d0(i,t));return r}function pf(e,t){return e==="opacity"?{opacity:Math.max(0,Math.min(1,t*ua))}:ln(e)?{[e]:t}:void 0}var{boundVariables:$N,exportSettings:Wc,librarySource:g0,textPathBox:y0}=it,XN={PNG:"png",JPEG:"jpg",SVG:"svg",PDF:"pdf"};function ht(e,t){return t.decode(e.pluginData?.find(n=>n.pluginID===Ri&&n.key===t.key)?.value)}function v0(e){e.exportSettings.length!==0&&(!Su(e.pluginData,Wc)&&Array.isArray(a0(e,"exportSettings"))||(e.pluginData=an(e.pluginData,Wc,e.exportSettings)))}function I0(e){e.textPathBox&&(e.pluginData=an(e.pluginData,y0,e.textPathBox))}function T0(e){return ht(e,y0)??null}function S0(e){let t=ht(e,$N)??{};for(let n of Et(e)){let r=df(n);if(r)t[r.field]=r.variableId;else if(n.variableField&&!lf(n.variableData?.dataType)){let i=Qn[n.variableField];i&&(t=bt(t,[i]))}}return e.fillPaints?.forEach((n,r)=>{let i=n.colorVar?.value?.alias?.guid;i&&(t[`fills/${r}/color`]=oe(i))}),e.strokePaints?.forEach((n,r)=>{let i=n.colorVar?.value?.alias?.guid;i&&(t[`strokes/${r}/color`]=oe(i))}),t}function KN(e){return typeof e=="string"?XN[e]??null:e===0?"png":e===1?"jpg":e===2?"svg":e===3?"pdf":null}function YN(e){if(!e||typeof e!="object"||Array.isArray(e))return 1;let t=e.type;if(t!=="CONTENT_SCALE"&&t!==0)return 1;let n=e.value;return typeof n=="number"&&Number.isFinite(n)?gs(n):1}function b0(e){let t=ht(e,Wc);return t||(e.exportSettings??[]).flatMap(n=>{if(!n||typeof n!="object"||Array.isArray(n))return[];let r=KN(n.imageType);return r?[{scale:YN(n.constraint),format:r}]:[]})}function ao(e){return(e.pluginData??[]).map(t=>({pluginId:t.pluginID,key:t.key,value:t.value}))}function E0(e){return ht(e,g0)??null}function x0(e){e.pluginData=an(e.pluginData,g0,e.librarySource??void 0)}function A0(e){return(e.pluginRelaunchData??[]).map(t=>({pluginId:t.pluginID,command:t.command,message:t.message,isDeleted:t.isDeleted}))}function N0(e){return e.map(t=>({pluginID:t.pluginId,key:t.key,value:t.value}))}function C0(e){return e.map(t=>({pluginID:t.pluginId,command:t.command,message:t.message,isDeleted:t.isDeleted}))}var qN=["fontSize","fontName","lineHeight","letterSpacing","textDecoration","textCase"];function io(e,t,n){if(t?.guid)return e.get(oe(t.guid));if(!t?.assetRef||!n)return;let{key:r,version:i}=t.assetRef,o=(i?n.get(`${r}@${i}`):void 0)??n.get(r);return o?e.get(o):void 0}function JN(e,t,n){let r=io(e,t.styleIdForFill,n);r?.styleType==="FILL"&&r.fillPaints&&(t.fillPaints=r.fillPaints);let i=io(e,t.styleIdForStrokeFill,n);i?.styleType==="FILL"&&i.fillPaints&&(t.strokePaints=i.fillPaints)}function ZN(e,t,n){let r=io(e,t.styleIdForEffect,n);r?.styleType==="EFFECT"&&r.effects&&(t.effects=r.effects);let i=io(e,t.styleIdForGrid,n);i?.styleType==="GRID"&&i.layoutGrids&&(t.layoutGrids=i.layoutGrids)}function QN(e,t,n){let r=io(e,t.styleIdForText,n);if(!(r?.type!=="TEXT"||r.styleType!=="TEXT"))for(let i of qN)i==="textDecoration"?t.textDecoration=r.textDecoration:r[i]!==void 0&&Object.assign(t,{[i]:r[i]})}function mf(e,t,n){JN(e,t,n),ZN(e,t,n),QN(e,t,n)}function wn(e){if(!e||typeof e!="object"||!("guid"in e))return null;let t=e.guid;return!t||typeof t!="object"||Yn(t)?null:oe(t)}function hf(e){switch(e){case"UNDERLINE":return"UNDERLINE";case"STRIKETHROUGH":return"STRIKETHROUGH";default:return"NONE"}}var oo={value:100,units:"PERCENT"};function gf(e){return e?.units===oo.units&&e.value===oo.value}function yf(e,t){return!e||gf(e)?null:e.units==="PIXELS"?e.value:e.units==="PERCENT"?e.value/100*(t??14):e.units==="RAW"?e.value*(t??14):null}function vf(e,t){return e?e.units==="PIXELS"?e.value:e.units==="PERCENT"?e.value/100*(t??14):e.value:0}var eC=new Set(["ORIGINAL","UPPER","LOWER","TITLE"]);function If(e){if(!e||typeof e!="object")return;let t=e;if(typeof t.url=="string"&&t.url!=="")return{type:"URL",value:t.url};if(t.guid&&!Yn(t.guid))return{type:"NODE",value:oe(t.guid)}}function tC(e,t,n){eC.has(t.textCase)&&(e.textCase=t.textCase);let r=If(t.hyperlink);r&&(e.hyperlink=r);for(let[o,s]of[["textStyleId","styleIdForText"],["fillStyleId","styleIdForFill"]]){if(t[s]===void 0)continue;let a=wn(t[s]);a!==wn(n[s])&&(e[o]=a)}let i=c0(t);Mi(i)||(e.boundVariables=i)}function nC(e,t){let n=t.textDecoration;if(n&&(e.textDecoration=hf(n)),t.textDecorationStyle&&(e.textDecorationStyle=t.textDecorationStyle),t.textDecorationThickness&&(e.textDecorationThickness=t.textDecorationThickness.value??null),t.textDecorationSkipInk!==void 0&&(e.textDecorationSkipInk=t.textDecorationSkipInk),t.textUnderlineOffset&&(e.textUnderlineOffset=t.textUnderlineOffset.value??null),t.textDecorationFillPaints){let r=zr(t.textDecorationFillPaints);r.length>0&&(e.textDecorationFills=r)}}function rC(e,t){let n=t.fontSize,r={};e.fontName&&(r.fontFamily=e.fontName.family,r.fontWeight=js(e.fontName.style),r.italic=e.fontName.style.toLowerCase().includes("italic")),e.fontSize!==void 0&&(r.fontSize=e.fontSize);let i=tf(e);i.length>0&&(r.fontVariations=i);let o=Qc(e);if(o.length>0&&(r.fontFeatures=o),e.letterSpacing&&(r.letterSpacing=vf(e.letterSpacing,e.fontSize??n)),e.lineHeight&&(r.lineHeight=yf(e.lineHeight,e.fontSize??n)),nC(r,e),e.fillPaints){let s=zr(e.fillPaints);s.length>0&&(r.fills=s)}return tC(r,e,t),r}function iC(e,t){let n=new Map;for(let r of e){let i=r.styleID;if(i===void 0||i===0)continue;let o=rC(r,t);Object.keys(o).length>0&&n.set(i,o)}return n}function oC(e,t){let n=[],r=e[0],i=0;for(let o=1;o<=e.length;o++)if(o===e.length||e[o]!==r){let s=t.get(r);s&&n.push({start:i,length:o-i,style:s}),o<e.length&&(r=e[o],i=o)}return n}function sC(e,t,n,r){for(let i of n.values())i.hyperlink??(i.hyperlink=r);return n.set(0,{hyperlink:r}),Array.from({length:t},(i,o)=>e[o]??0)}function O0(e){let t=e.textData,n=If(e.hyperlink),r=t?.characters.length??0,i=iC(t?.styleOverrideTable??[],e),o=n?sC(t?.characterStyleIDs??[],r,i,n):t?.characterStyleIDs??[];return o.length===0||i.size===0?[]:oC(o,i)}var aC={NONE:"PLAIN",ORDERED:"ORDERED_LIST",UNORDERED:"UNORDERED_LIST"};function lC(e){return e.lineType==="ORDERED_LIST"?"ORDERED":e.lineType==="UNORDERED_LIST"?"UNORDERED":"NONE"}function uC(e,t=[]){if(!e)return[];let n=new Map(t.map(i=>[i.styleID,i])),r=e.map(i=>{let o={listType:lC(i),indentation:i.indentationLevel??0};o.listType!=="NONE"&&(o=Ku(o,o.indentation));let s=i.styleId?n.get(i.styleId):void 0;for(let a of Fr){let l=s?.[a];l!==void 0&&(o=ju(o,a,l))}return o});return Xu(r,r.length)}function cC(e,t=1){let n=new Set(Ic(e.text,e.textParagraphs).filter(s=>s.startsList).map(s=>s.paragraph)),r=[],i=new Map,o=s=>{let a={};for(let c of Fr){let f=s[c];f!==void 0&&(a[c]=f)}if(Mi(a))return 0;let l=JSON.stringify(a),u=i.get(l);return u===void 0&&(u=t+r.length,i.set(l,u),r.push({styleID:u,...a})),u};return{lines:Vr(e.text).map((s,a)=>{let l=Hi(e.textParagraphs,a);return{lineType:aC[l.listType],styleId:o(l),indentationLevel:l.indentation,sourceDirectionality:"AUTO",listStartOffset:0,isFirstLineOfList:n.has(a)}}),overrides:r}}function Tf(e,t){let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=0,i=n.getUint32(r,!0);r+=4;let o=n.getUint32(r,!0);r+=4;let s=n.getUint32(r,!0);r+=4;let a=new Map;for(let f of t??[])a.set(f.styleID,f);let l=[];for(let f=0;f<i;f++){let m=n.getUint32(r,!0);r+=4;let I=n.getFloat32(r,!0);r+=4;let y=n.getFloat32(r,!0);r+=4;let g=a.get(m),S={x:I,y,handleMirroring:g?.handleMirroring??"NONE"};g?.strokeCap&&(S.strokeCap=g.strokeCap),g?.strokeJoin&&(S.strokeJoin=g.strokeJoin),g?.cornerRadius!==void 0&&(S.cornerRadius=g.cornerRadius),l.push(S)}let u=[];for(let f=0;f<o;f++){r+=4;let m=n.getUint32(r,!0);r+=4;let I=n.getFloat32(r,!0);r+=4;let y=n.getFloat32(r,!0);r+=4;let g=n.getUint32(r,!0);r+=4;let S=n.getFloat32(r,!0);r+=4;let A=n.getFloat32(r,!0);r+=4,u.push({start:m,end:g,tangentStart:{x:I,y},tangentEnd:{x:S,y:A}})}let c=[];for(let f=0;f<s;f++){let m=(n.getUint32(r,!0)&1)===1?"NONZERO":"EVENODD";r+=4;let I=n.getUint32(r,!0);r+=4;let y=[];for(let g=0;g<I;g++){let S=n.getUint32(r,!0);r+=4;let A=[];for(let h=0;h<S;h++)A.push(n.getUint32(r,!0)),r+=4;y.push(A)}c.push({windingRule:m,loops:y})}return{vertices:l,segments:u,regions:c}}function R0(e){return[e.handleMirroring??"NONE",e.strokeCap??"",e.strokeJoin??"",e.cornerRadius??""].join("|")}function D0(e){let t=new Map,n=[],r=1;for(let i of e.vertices){let o=i.handleMirroring??"NONE";if(o==="NONE"&&!i.strokeCap&&!i.strokeJoin&&i.cornerRadius===void 0)continue;let s=R0(i);if(t.has(s))continue;t.set(s,r);let a={styleID:r};o!=="NONE"&&(a.handleMirroring=o),i.strokeCap&&(a.strokeCap=i.strokeCap),i.strokeJoin&&(a.strokeJoin=i.strokeJoin),i.cornerRadius!==void 0&&(a.cornerRadius=i.cornerRadius),n.push(a),r++}return{table:n,styleToId:t}}function M0(e,t){let n=0;for(let s of e.regions){n+=8;for(let a of s.loops)n+=4+a.length*4}let r=new ArrayBuffer(12+e.vertices.length*12+e.segments.length*28+n),i=new DataView(r),o=0;i.setUint32(o,e.vertices.length,!0),o+=4,i.setUint32(o,e.segments.length,!0),o+=4,i.setUint32(o,e.regions.length,!0),o+=4;for(let s of e.vertices)i.setUint32(o,t?.get(R0(s))??0,!0),o+=4,i.setFloat32(o,s.x,!0),o+=4,i.setFloat32(o,s.y,!0),o+=4;for(let s of e.segments)i.setUint32(o,0,!0),o+=4,i.setUint32(o,s.start,!0),o+=4,i.setFloat32(o,s.tangentStart.x,!0),o+=4,i.setFloat32(o,s.tangentStart.y,!0),o+=4,i.setUint32(o,s.end,!0),o+=4,i.setFloat32(o,s.tangentEnd.x,!0),o+=4,i.setFloat32(o,s.tangentEnd.y,!0),o+=4;for(let s of e.regions){i.setUint32(o,s.windingRule==="EVENODD"?0:1,!0),o+=4,i.setUint32(o,s.loops.length,!0),o+=4;for(let a of s.loops){i.setUint32(o,a.length,!0),o+=4;for(let l of a)i.setUint32(o,l,!0),o+=4}}return new Uint8Array(r)}function ta(e){return e==="EVENODD"?"ODD":"NONZERO"}function P0(e){return e==="ODD"||e==="EVENODD"?"EVENODD":"NONZERO"}function w0(e,t){let n=t?.regions??[];return e.length===n.length?e.map((r,i)=>({...r,windingRule:n[i].windingRule})):e.length===1&&n.length>0&&n.every(r=>r.windingRule===n[0].windingRule)?[{...e[0],windingRule:n[0].windingRule}]:e}function k0(e,t){let n=e.vectorData;if(n?.vectorNetworkBlob===void 0)return null;let r=n.vectorNetworkBlob;if(r<0||r>=t.length)return null;try{let i=Tf(t[r],n.styleOverrideTable),o=n.normalizedSize,s=e.size?.x??0,a=e.size?.y??0,l=o&&o.x>0&&s>0?s/o.x:1,u=o&&o.y>0&&a>0?a/o.y:1;if(l!==1||u!==1){for(let c of i.vertices)c.x*=l,c.y*=u;for(let c of i.segments)c.tangentStart={x:c.tangentStart.x*l,y:c.tangentStart.y*u},c.tangentEnd={x:c.tangentEnd.x*l,y:c.tangentEnd.y*u}}return i}catch{return null}}function L0(e){let t=new Map;for(let n of e??[])n.fillPaints&&n.fillPaints.length>0&&t.set(n.styleID,zr(n.fillPaints));return t}function _0(e){let t=e.vectorData;return L0(t?.styleOverrideTable)}function jc(e,t,n){if(!e||e.length===0)return[];let r=[];for(let i of e){if(i.commandsBlob===void 0||i.commandsBlob<0||i.commandsBlob>=t.length)continue;let o=t[i.commandsBlob];if(o.length===0)continue;let s=i.styleID?n?.get(i.styleID):void 0;r.push({windingRule:P0(i.windingRule),commandsBlob:o,fills:s&&s.length>0?Pt(s):void 0})}return r}function fC(e){let t={},n=e.variableModeBySetMap;for(let r of n?.entries??[]){let i=r.variableSetID?.guid,o=r.variableModeID;!i||!o||(t[oe(i)]=oe(o))}return t}var dC={DOCUMENT:"DOCUMENT",VARIABLE:"VARIABLE",CANVAS:"CANVAS",FRAME:"FRAME",RECTANGLE:"RECTANGLE",ROUNDED_RECTANGLE:"ROUNDED_RECTANGLE",ELLIPSE:"ELLIPSE",TEXT:"TEXT",LINE:"LINE",STAR:"STAR",REGULAR_POLYGON:"POLYGON",VECTOR:"VECTOR",BOOLEAN_OPERATION:"BOOLEAN_OPERATION",GROUP:"GROUP",SECTION:"SECTION",COMPONENT:"COMPONENT",COMPONENT_SET:"COMPONENT_SET",INSTANCE:"INSTANCE",SYMBOL:"COMPONENT",CONNECTOR:"CONNECTOR",SHAPE_WITH_TEXT:"SHAPE_WITH_TEXT",TEXT_PATH:"TEXT"};function pC(e){return e?dC[e]??"RECTANGLE":"RECTANGLE"}function mC(e){if(e.type!=="BOOLEAN_OPERATION")return;let t=e.booleanOperation;switch(t){case"SUBTRACT":case"INTERSECT":return t;case"EXCLUDE":case"XOR":return"EXCLUDE";default:return"UNION"}}function hC(e){switch(e){case"HORIZONTAL":return"HORIZONTAL";case"VERTICAL":return"VERTICAL";default:return"NONE"}}function $c(e){switch(e){case"RESIZE_TO_FIT":case"RESIZE_TO_FIT_WITH_IMPLICIT_SIZE":return"HUG";default:return"FIXED"}}function V0(e){switch(e){case"CENTER":return"CENTER";case"MAX":return"MAX";case"SPACE_BETWEEN":case"SPACE_EVENLY":return"SPACE_BETWEEN";default:return"MIN"}}function F0(e){switch(e){case"CENTER":return"CENTER";case"MAX":return"MAX";case"STRETCH":return"STRETCH";case"BASELINE":return"BASELINE";default:return"MIN"}}function G0(e){switch(e){case"MIN":return"MIN";case"CENTER":return"CENTER";case"MAX":return"MAX";case"STRETCH":return"STRETCH";case"BASELINE":return"BASELINE";default:return"AUTO"}}function Py(e){switch(e){case"CENTER":return"CENTER";case"MAX":return"MAX";case"STRETCH":return"STRETCH";case"SCALE":return"SCALE";default:return"MIN"}}function B0(e){return e?{startingAngle:e.startingAngle??0,endingAngle:e.endingAngle??2*Math.PI,innerRadius:e.innerRadius??0}:null}function U0(e){let t=e.size?.x??100,n=e.size?.y??100,r=e.transform?.m02??0,i=e.transform?.m12??0,o=0,s=!1;if(e.transform){let a=e.transform;a.m00*a.m11-a.m01*a.m10<0&&(s=!0),o=Math.atan2(a.m10,s?a.m11:a.m00)*(180/Math.PI);let l=o*Math.PI/180,u=Math.cos(l),c=Math.sin(l),f=t/2,m=n/2,I=s?-u:u,y=s?c:-c,g=c,S=u;r=a.m02-f+I*f+y*m,i=a.m12-m+g*f+S*m}return{x:r,y:i,width:t,height:n,rotation:o,flipX:s,flipY:!1}}function gC(e){return{cornerRadius:e.cornerRadius??0,topLeftRadius:e.rectangleTopLeftCornerRadius??e.cornerRadius??0,topRightRadius:e.rectangleTopRightCornerRadius??e.cornerRadius??0,bottomRightRadius:e.rectangleBottomRightCornerRadius??e.cornerRadius??0,bottomLeftRadius:e.rectangleBottomLeftCornerRadius??e.cornerRadius??0,independentCorners:e.rectangleCornerRadiiIndependent??!1,cornerSmoothing:e.cornerSmoothing??0}}function yC(e){let t={};return e.count!==void 0&&(t.pointCount=Hs(e.count,Sc.min,Sc.max)),e.starInnerScale!==void 0&&Number.isFinite(e.starInnerScale)&&(t.starInnerRadius=Hs(e.starInnerScale,0,1)),t}function vC(e){if(!e.lineHeight||gf(e.lineHeight))return null;let t=e.derivedTextData?.baselines?.[0]?.lineHeight;return e.lineHeight.units==="PIXELS"&&t!==void 0&&Number.isFinite(t)&&t<e.lineHeight.value?t:yf(e.lineHeight,e.fontSize)}function IC(e){return{textDecoration:hf(e.textDecoration),textDecorationStyle:e.textDecorationStyle??"SOLID",textDecorationThickness:e.textDecorationThickness?.value??null,textDecorationFills:zr(e.textDecorationFillPaints),textDecorationSkipInk:e.textDecorationSkipInk??!0,textUnderlineOffset:e.textUnderlineOffset?.value??null}}function TC(e){return{textParagraphs:uC(e.textData?.lines,e.textData?.styleOverrideTable),listSpacing:e.listSpacing??0,paragraphSpacing:e.paragraphSpacing??0,paragraphIndent:e.paragraphIndent??0,hangingList:e.hangingList??!1}}function SC(e,t){return{text:e.textData?.characters??"",fontSize:e.fontSize??14,fontFamily:e.fontName?.family??Rr,fontWeight:js(e.fontName?.style??""),italic:e.fontName?.style.toLowerCase().includes("italic")??!1,textAlignHorizontal:e.textAlignHorizontal??"LEFT",textAlignVertical:e.textAlignVertical??"TOP",textAutoResize:e.textAutoResize??"NONE",textCase:e.textCase??"ORIGINAL",...IC(e),leadingTrim:e.leadingTrim??"NONE",lineHeight:vC(e),letterSpacing:vf(e.letterSpacing,e.fontSize),maxLines:e.maxLines??null,...TC(e),styleRuns:O0(e),fontVariations:tf(e),fontFeatures:Qc(e),textTruncation:e.textTruncation==="ENDING"?"ENDING":"DISABLED",textDirection:ht(e,it.textDirection)??"AUTO",...bC(e,t)}}function bC(e,t){let n=e.derivedTextData?.layoutSize;return{derivedLayout:n?{width:n.x,height:n.y}:null,derivedTextGlyphs:Zy(e.derivedTextData,t,e.textData?.characters??"")}}function EC(e){let t=e.stackPadding??0;return{paddingTop:e.stackVerticalPadding??t,paddingBottom:e.stackPaddingBottom??t,paddingLeft:e.stackHorizontalPadding??t,paddingRight:e.stackPaddingRight??t}}function xC(e,t,n,r){let i=n==="HUG"||r==="HUG",o=(e.fillPaints?.some(s=>s.visible!==!1)??!1)||(e.strokePaints?.some(s=>s.visible!==!1)??!1);if(!(t==="NONE"||!i||!o))return{x:e.transform?.m02??0,y:e.transform?.m12??0,width:e.size?.x??100,height:e.size?.y??100}}function wy(e,t){let n=e?.value?.[t];return typeof n=="number"&&Number.isFinite(n)&&n>0?n:null}function ky(e,t){let n=e?.value?.[t];return typeof n=="number"&&Number.isFinite(n)&&n>=0?n:null}function AC(e){let t=e.targetAspectRatio?.value;return!t||!Number.isFinite(t.x)||!Number.isFinite(t.y)?null:{x:t.x,y:t.y}}function NC(e){let t=hC(e.stackMode),n=e.stackPrimarySizing===void 0&&(t==="HORIZONTAL"||t==="VERTICAL")?"HUG":$c(e.stackPrimarySizing),r=$c(e.stackCounterSizing),i=xC(e,t,n,r);return{layoutMode:t,itemSpacing:e.stackSpacing??0,...EC(e),primaryAxisSizing:n,counterAxisSizing:r,primaryAxisAlign:V0(e.stackPrimaryAlignItems??e.stackJustify),counterAxisAlign:F0(e.stackCounterAlignItems??e.stackCounterAlign),layoutWrap:e.stackWrap==="WRAP"?"WRAP":"NO_WRAP",counterAxisSpacing:e.stackCounterSpacing??0,layoutPositioning:e.stackPositioning==="ABSOLUTE"?"ABSOLUTE":"AUTO",layoutGrow:e.stackChildPrimaryGrow??0,layoutAlignSelf:G0(e.stackChildAlignSelf),counterAxisAlignContent:e.stackCounterAlignContent==="SPACE_BETWEEN"?"SPACE_BETWEEN":"AUTO",itemReverseZIndex:e.stackReverseZIndex??!1,strokesIncludedInLayout:e.strokesIncludedInLayout??!1,layoutDirection:ht(e,it.layoutDirection)??"AUTO",...i?{derivedLayout:i}:{}}}function CC(e){return e.strokeCap??"NONE"}function OC(e,t){return e.strokeJoin??t?.vertices.find(n=>n.strokeJoin)?.strokeJoin??"MITER"}function Ly(e){return e==="FILL"||e==="TEXT"||e==="EFFECT"||e==="GRID"?e:null}function RC(e){return Array.isArray(e)?structuredClone(e):[]}function DC(e,t){if(e.type!=="TEXT_PATH")return null;let n=e.vectorData,r=n?.vectorNetworkBlob,i=n?.normalizedSize;if(typeof r!="number"||!i||i.x<=0||i.y<=0)return null;let o=t[r],s=e.textPathStart;try{return{network:Tf(o,n.styleOverrideTable),normalizedSize:{x:i.x,y:i.y},tValue:s?.tValue??0,forward:s?.forward??!0}}catch{return null}}function MC(e,t){let n=k0(e,t),r=CC(e),i=OC(e,n);return{vectorNetwork:n,fillGeometry:w0(jc(e.fillGeometry,t,_0(e)),n),strokeGeometry:jc(e.strokeGeometry,t),arcData:B0(e.arcData),strokeCap:r,strokeJoin:i,dashPattern:e.dashPattern??[],borderTopWeight:e.borderTopWeight??0,borderRightWeight:e.borderRightWeight??0,borderBottomWeight:e.borderBottomWeight??0,borderLeftWeight:e.borderLeftWeight??0,independentStrokeWeights:e.borderStrokeWeightsIndependent??!1,strokeMiterLimit:e.miterLimit??xi}}function PC(e){let t=pC(e.type);return t==="FRAME"&&UC(e)||ht(e,it.nodeType)==="COMPONENT_SET"?"COMPONENT_SET":t==="FRAME"&&e.resizeToFit===!0&&(e.stackMode===void 0||e.stackMode==="NONE")?"GROUP":t}function lo(e,t,n="source"){let r=PC(e),i=MC(e,t),o=DC(e,t),s={nodeType:r,name:e.name??r,source:n==="source"?HC(e,t):zC(e),...U0(e),opacity:e.opacity??1,visible:e.visible??!0,locked:e.locked??!1,internalOnly:e.internalOnly===!0||Ly(e.styleType)!==null,blendMode:e.blendMode??"PASS_THROUGH",booleanOperation:mC(e),fills:zr(e.fillPaints),strokes:o0(e.strokePaints,e.strokeWeight,e.strokeAlign,i.strokeCap,i.strokeJoin,e.dashPattern??[]),strokeWeight:e.strokeWeight??Gn,strokeAlign:of(e.strokeAlign),effects:s0(e.effects),layoutGrids:RC(e.layoutGrids),guides:qy(e.guides),fillStyleId:wn(e.styleIdForFill),strokeStyleId:wn(e.styleIdForStrokeFill),textStyleId:wn(e.styleIdForText),effectStyleId:wn(e.styleIdForEffect),gridStyleId:wn(e.styleIdForGrid),sharedStyleType:Ly(e.styleType),...gC(e),...yC(e),...SC(e,t),horizontalConstraint:Py(e.horizontalConstraint),verticalConstraint:Py(e.verticalConstraint),...NC(e),...i,minWidth:wy(e.minSize,"x"),maxWidth:ky(e.maxSize,"x"),minHeight:wy(e.minSize,"y"),maxHeight:ky(e.maxSize,"y"),targetAspectRatio:AC(e),isMask:e.mask??!1,maskType:e.maskType??"ALPHA",maskIsOutline:e.maskIsOutline??!1,expanded:!0,autoRename:e.autoRename??!0,boundVariables:S0(e),variableAssignmentScales:ca(),variableBindingScales:h0(e),variableModes:fC(e),exportSettings:b0(e),pluginData:ao(e),librarySource:E0(e),pluginRelaunchData:A0(e),clipsContent:e.frameMaskDisabled===!1&&e.resizeToFit!==!0,componentId:$C(e),componentPropertyDefinitions:r==="INSTANCE"?[]:H0(e),componentPropertyReferences:LC(e),componentPropertyAssignments:VC(e),componentPropertyValues:FC(e),...BC(e)};FN(s,o);let a=T0(e);return a&&s.textPathBox&&(s.textPathBox={x:a.x+s.textPathBox.x,y:a.y+s.textPathBox.y,width:a.width,height:a.height}),s}var wC={VARIANT:"VARIANT",TEXT:"TEXT",BOOL:"BOOLEAN",BOOLEAN:"BOOLEAN",INSTANCE_SWAP:"INSTANCE_SWAP",SLOT:"SLOT"};function z0(e){if(!e||typeof e!="object")return"";let t=e;return typeof t.boolValue=="boolean"?String(t.boolValue):typeof t.textValue=="string"?t.textValue:t.textValue&&typeof t.textValue=="object"?t.textValue.characters??"":t.guidValue?oe(t.guidValue):""}function kC(e){let t={allowPreferredValuesOnly:e.allowPreferredValuesOnly??!1,displayEmptyByDefault:e.displayByDefault??!1,stretchChildOnInsert:e.stretchChildOnInsert??!1};return e.minChildren!==void 0&&(t.minChildren=e.minChildren),e.maxChildren!==void 0&&(t.maxChildren=e.maxChildren),t}function H0(e){let t=e.componentPropDefs;if(!t?.length)return[];let n=[];for(let r of t){if(!r.id||!r.name)continue;let i=wC[r.type??""]??"VARIANT",o={id:oe(r.id),name:r.name,type:i,defaultValue:z0(r.initialValue),variantOptions:i==="VARIANT"?r.preferredValues?.stringValues:void 0,preferredValues:i==="INSTANCE_SWAP"||i==="SLOT"?r.preferredValues?.instanceSwapValues?.map(s=>s.key).filter(s=>s!==void 0):void 0};r.description&&(o.description=r.description),i==="SLOT"&&r.slotPropConfig&&(o.slotSettings=kC(r.slotPropConfig)),n.push(o)}return n}function LC(e){let t=e.componentPropRefs;if(!t?.length)return[];let n={0:"VISIBLE",1:"TEXT",2:"INSTANCE_SWAP",4:"SLOT_CONTENT",VISIBLE:"VISIBLE",TEXT_DATA:"TEXT",OVERRIDDEN_SYMBOL_ID:"INSTANCE_SWAP",SLOT_CONTENT_ID:"SLOT_CONTENT"};return t.flatMap(r=>{let i=n[String(r.componentPropNodeField)];return r.defID&&i&&!r.isDeleted?[{propertyId:oe(r.defID),field:i}]:[]})}function _C(e){if(e.value&&(e.value.boolValue!==void 0||e.value.textValue!==void 0||e.value.guidValue!==void 0))return z0(e.value);let t=e.varValue?.value;return t?.symbolIdValue?.guid?oe(t.symbolIdValue.guid):t?.boolValue!==void 0?String(t.boolValue):t?.textValue!==void 0?t.textValue:t?.textDataValue?.characters??""}function VC(e){let t=e.componentPropAssignments;return t?.length?Object.fromEntries(t.flatMap(n=>n.defID?[[oe(n.defID),_C(n)]]:[])):{}}function W0(e){let t=e.variantPropSpecs;return t?.length?t.filter(n=>!!n.propDefId).map(n=>({propDefId:oe(n.propDefId),value:n.value??""})):[]}function FC(e){let t=W0(e),n=new Map(H0(e).map(i=>[i.id,i.name]));if(t.length>0&&n.size>0){let i={};for(let o of t)i[n.get(o.propDefId)??o.propDefId]=o.value;return i}let r=e.name;return r?.includes("=")?uy(r):{}}function _y(e){if(!e||typeof e!="object")return null;let t=e;if(typeof t.sessionID!="number"||typeof t.localID!="number")return null;let n={sessionID:t.sessionID,localID:t.localID};return Yn(n)?null:oe(n)}function Qs(e){return typeof e=="string"?e:null}function GC(e){return typeof e=="string"?e:""}function Bc(e){return typeof e=="boolean"?e:!1}function BC(e){let t=e.symbolLinks??[];return{componentKey:Qs(e.componentKey),sourceLibraryKey:Qs(e.sourceLibraryKey),publishId:_y(e.publishID),overrideKey:_y(e.overrideKey),sharedSymbolVersion:Qs(e.sharedSymbolVersion),publishedVersion:Qs(e.publishedVersion),isPublishable:Bc(e.isPublishable),isSymbolPublishable:Bc(e.isSymbolPublishable),isExposedInstance:Bc(e.propsAreBubbled),symbolDescription:GC(e.symbolDescription),symbolLinks:t.filter(n=>typeof n.uri=="string").map(n=>({uri:n.uri,displayName:n.displayName,displayText:n.displayText})),variantPropSpecs:W0(e)}}function UC(e){let t=e.componentPropDefs;return t?.length?t.some(n=>n.type==="VARIANT"):!1}function j0(e){return{stackMode:e.stackMode,stackSpacing:e.stackSpacing,stackPadding:e.stackPadding,stackPaddingRight:e.stackPaddingRight,stackPaddingBottom:e.stackPaddingBottom,stackCounterAlign:e.stackCounterAlign,stackJustify:e.stackJustify,stackCounterAlignItems:e.stackCounterAlignItems,stackPrimaryAlignItems:e.stackPrimaryAlignItems,stackPrimarySizing:e.stackPrimarySizing,stackCounterSizing:e.stackCounterSizing,stackVerticalPadding:e.stackVerticalPadding,stackHorizontalPadding:e.stackHorizontalPadding,stackWrap:e.stackWrap,stackPositioning:e.stackPositioning,stackChildPrimaryGrow:e.stackChildPrimaryGrow,stackChildAlignSelf:e.stackChildAlignSelf,stackCounterSpacing:e.stackCounterSpacing,bordersTakeSpace:e.bordersTakeSpace,stackReverseZIndex:e.stackReverseZIndex}}function zC(e){let t=On();return t.fig.layout=j0(e),t}function HC(e,t){return{format:"fig",id:e.guid?oe(e.guid):null,orderKey:e.parentIndex?.position??null,editedFields:[],fig:{...WC(e,t),...jC(e,t),layout:j0(e)}}}function Ur(e,t){if(e instanceof Uint8Array)return e;if(Array.isArray(e))return e.map(r=>Ur(r,t));if(!e||typeof e!="object")return e;let n={};for(let[r,i]of Object.entries(e))if((r==="commandsBlob"||r==="vectorNetworkBlob")&&typeof i=="number"){let o=t[i];o==null?n[r]=i:n[r]={__openPencilFigmaBlob:o instanceof Uint8Array?o:new Uint8Array(Object.values(o))}}else n[r]=Ur(i,t);return n}var $0=["styleIdForFill","styleIdForStrokeFill","styleIdForText","styleIdForEffect","styleIdForGrid","styleType","componentPropAssignments","backgroundPaints","layoutGrids","exportSettings","componentPropDefs","componentPropRefs","variantPropSpecs","stateGroupPropertyValueOrders","isStateGroup","version","sourceLibraryKey","userFacingVersion","description","key","sortPosition","detachedSymbolId","documentColorProfile","variableConsumptionMap","variableModeBySetMap","parameterConsumptionMap","editInfo","backgroundColor","blendMode","pageType","isPageDivider","guides","handoffStatusMap","annotationCategories","miterLimit","mask","maskType","maskIsOutline","strokeWeight","strokeJoin","borderStrokeWeightsIndependent","borderTopWeight","borderRightWeight","borderBottomWeight","borderLeftWeight","minSize","maxSize","gridRows","gridColumns","gridRowAnchor","gridColumnAnchor","gridColumnsSizing","gridRowsSizing","gridChildVerticalAlign","gridChildHorizontalAlign","textAutoResize","textAlignHorizontal","textAlignVertical","textData","lineHeight","fontName","fontSize","letterSpacing","textTracking","fontVersion","textUserLayoutVersion","textExplicitLayoutVersion","fontVariations","fontVariantCommonLigatures","fontVariantContextualLigatures","toggledOnOTFeatures","toggledOffOTFeatures","leadingTrim","textDecorationFillPaints","textUnderlineOffset","textDecorationThickness","textDecorationStyle","semanticWeight","semanticItalic","maxLines","textPathStart","derivedTextData","fillPaints","strokePaints","effects","sectionStatusInfo","prototypeStartNodeID","prototypeInteractions","transitionInfo","codeSyntax","lockMode","slideThemeMap","isSoftDeleted","brushType","scatterStrokeSettings","vectorOperationVersion","vectorData","fillGeometry","strokeGeometry"];function WC(e,t){let n={};for(let r of $0){let i=e[r];i!==void 0&&(n[r]=Ur(i,t))}return{rawSize:e.size?{...e.size}:null,rawTransform:e.transform?{...e.transform}:null,rawNodeFields:n}}function jC(e,t){let n=e.symbolData;return{symbolOverrides:Ur(n?.symbolOverrides??[],t),componentPropAssignments:Ur(e.componentPropAssignments??[],t),derivedSymbolData:Ur(e.derivedSymbolData??[],t),derivedSymbolDataLayoutVersion:typeof e.derivedSymbolDataLayoutVersion=="number"?e.derivedSymbolDataLayoutVersion:null,uniformScaleFactor:typeof n?.uniformScaleFactor=="number"?n.uniformScaleFactor:null}}function $C(e){let t=e.symbolData;return t?.symbolID?oe(t.symbolID):""}function fa(e,t=!1){let n=Math.round(e/100)*100,r=Ws[n]??"Regular";return t?`${r} Italic`:r}var XC=0,KC=1,YC=2,Vy=4;function qC(e){switch(e){case"M":case"L":return 1+2*Float32Array.BYTES_PER_ELEMENT;case"C":case"Q":return 1+6*Float32Array.BYTES_PER_ELEMENT;case"Z":return 1;default:return 0}}function da(e,t=1){let n=e.reduce((c,f)=>c+qC(f.type),0),r=new Uint8Array(n),i=new DataView(r.buffer),o=0,s=c=>{i.setFloat32(o,(c??0)/t,!0),o+=Float32Array.BYTES_PER_ELEMENT},a=c=>c===void 0?void 0:-c,l=0,u=0;for(let c of e)switch(c.type){case"M":r[o++]=KC,s(c.x),s(a(c.y)),l=c.x??0,u=c.y??0;break;case"L":r[o++]=YC,s(c.x),s(a(c.y)),l=c.x??0,u=c.y??0;break;case"C":r[o++]=Vy,s(c.x1),s(a(c.y1)),s(c.x2),s(a(c.y2)),s(c.x),s(a(c.y)),l=c.x??0,u=c.y??0;break;case"Q":{let f=c.x1??0,m=c.y1??0,I=c.x??0,y=c.y??0;r[o++]=Vy,s(l+2/3*(f-l)),s(a(u+2/3*(m-u))),s(I+2/3*(f-I)),s(a(y+2/3*(m-y))),s(I),s(a(y)),l=I,u=y;break}case"Z":r[o++]=XC}return r}function X0(e,t,n,r){if(t===1&&n===1)return e;let i=Math.cos(r),o=Math.sin(r),s=t*i*i+n*o*o,a=(n-t)*o*i,l=t*o*o+n*i*i;return Gi(e,s,a,a,l)}function Sf(e){let t=t0(e.axis);return t===void 0?{axisName:e.axis,value:e.value}:{axisTag:t,axisName:e.axis,value:e.value}}function JC(e,t,n){t.textDecoration&&(e.textDecoration=t.textDecoration),t.textDecorationStyle&&(e.textDecorationStyle=t.textDecorationStyle),t.textDecorationThickness!=null&&(e.textDecorationThickness={value:t.textDecorationThickness,units:"PIXELS"}),t.textDecorationSkipInk!==void 0&&(e.textDecorationSkipInk=t.textDecorationSkipInk),t.textUnderlineOffset!=null&&(e.textUnderlineOffset={value:t.textUnderlineOffset,units:"PIXELS"}),t.textDecorationFills&&t.textDecorationFills.length>0&&(e.textDecorationFillPaints=t.textDecorationFills.map(n))}function ZC(e,t,n,r){let i={styleID:e},o=t.fontWeight??n.fontWeight,s=t.italic??n.italic;return i.fontName={family:Yi(t.fontFamily??n.fontFamily),style:fa(o,s),postscript:""},t.fontSize!==void 0&&(i.fontSize=t.fontSize),t.fontVariations&&t.fontVariations.length>0&&(i.fontVariations=t.fontVariations.map(Sf)),t.fontFeatures&&t.fontFeatures.length>0&&ef(i,t.fontFeatures),t.letterSpacing!==void 0&&(i.letterSpacing={value:t.letterSpacing,units:"PIXELS"}),t.lineHeight!==void 0&&(i.lineHeight=t.lineHeight===null?{...oo}:{value:t.lineHeight,units:"PIXELS"}),JC(i,t,r),t.textCase&&(i.textCase=t.textCase),t.fills&&t.fills.length>0&&(i.fillPaints=t.fills.map(r)),i}function bf(e){let t=Array.from({length:e.text.length}).fill(0),n=new Map,r=1;for(let i of e.styleRuns){let o=JSON.stringify(i.style),s=n.get(o);s||(s={id:r++,style:i.style},n.set(o,s));for(let a=i.start;a<i.start+i.length&&a<t.length;a++)t[a]=s.id}return{charIds:t,styleMap:n}}function K0(e){return[...bf(e).styleMap.values()]}function Y0(e){return bf(e).charIds}function q0(e,t){let{charIds:n,styleMap:r}=bf(e),i=[...r.values()].map(({id:l,style:u})=>ZC(l,u,e,t)),o=cC(e,r.size+1),s=[...i,...o.overrides],a={characters:e.text,lines:o.lines};return e.styleRuns.length>0&&(a.characterStyleIDs=n),s.length>0&&(a.styleOverrideTable=s),a}function Xc(e){return{layoutSize:{x:e.node.width,y:e.node.height},baselines:e.baselines,glyphs:e.glyphs,...e.decorations?{decorations:e.decorations}:{},fontMetaData:e.fontMetaData,logicalIndexToCharacterOffsetMap:e.logicalIndexToCharacterOffsetMap,derivedLines:[{directionality:"LTR"}],truncationStartIndex:-1,truncatedHeight:-1}}var QC=[{type:"Z"}];function J0(e,t){let n=nf(t),r=e.glyphBlobMap.get(n);if(r!==void 0)return r;let i=e.blobs.push(t)-1;return e.glyphBlobMap.set(n,i),i}function eO(e,t){let n=[],r=new Set,i=(o,s,a)=>{let l=Yi(o),u=`${l}|${Tc(s,a)}`;r.has(u)||(r.add(u),n.push({key:{family:l,style:fa(s,a),postscript:""},fontLineHeight:1.2,fontDigest:t.get(u),fontStyle:a?"ITALIC":"NORMAL",fontWeight:s}))};i(e.fontFamily,e.fontWeight,e.italic);for(let o of e.styleRuns)i(o.style.fontFamily??e.fontFamily,o.style.fontWeight??e.fontWeight,o.style.italic??e.italic);return n}function tO(e,t){return e.glyphs.map(n=>({commandsBlob:n.commands?J0(t,da(n.commands.length>0?n.commands:QC,n.fontSize)):void 0,position:{x:n.x,y:n.y},fontSize:n.fontSize,firstCharacter:n.firstCharacter,advance:n.fontSize>0?n.advance/n.fontSize:0,rotation:0}))}function nO(e){return e.some(({glyph:t})=>(t.rotation??0)!==0)?[e]:Object.values($n(e,({glyph:t})=>String(t.y))).sort((t,n)=>t[0].glyph.y-n[0].glyph.y)}function Z0(e,t){let n=$u(e)||t.some(r=>r.firstCharacter!==void 0);return t.map((r,i)=>r.firstCharacter??(n?void 0:i))}function rO(e,t,n){let r=t.flatMap(({character:i})=>i===void 0?[]:[i]);return r.length>0?Math.min(...r):n===void 0?0:Vr(e.text)[Wu(e.text,n)+1]?.start??e.text.length}function iO(e,t){let n=e.lineHeight??Math.ceil(e.fontSize*1.2),r=Array.from({length:e.text.length},()=>0),i=Z0(e,t),o=nO(t.map((l,u)=>({glyph:l,character:i[u]}))),s=[],a;for(let l of o){s.push(rO(e,l,a));for(let{character:u}of l)u!==void 0&&(a=Math.max(a??0,u));l.every(({character:u})=>u===void 0)&&(a=s.at(-1))}return{baselines:o.map((l,u)=>{let c=l.filter(({character:m})=>m!==void 0),f=c.length?Math.min(...c.map(({glyph:m})=>m.x)):Math.max(...l.map(({glyph:m})=>m.x+(m.advance??0)));for(let{glyph:m,character:I}of c)I!==void 0&&I<r.length&&(r[I]=m.x-f);return{firstCharacter:s[u],endCharacter:s[u+1]??e.text.length,position:{x:f,y:l[0].glyph.y},width:e.width,lineY:u*n,lineHeight:n,lineAscent:Math.max(n-e.fontSize*.2,0)}}),logicalIndexToCharacterOffsetMap:r}}function oO(e,t){return e.fontSize<=0?0:e.advance!==void 0?e.advance*(e.scaleX??1)/e.fontSize:t?Math.max(t.x-e.x,0)/e.fontSize:0}function sO(e,t,n){let r=Z0(e,t);return t.map((i,o)=>{let s=t[o+1],a=o+1<t.length&&s.y===i.y&&(s.rotation??0)===(i.rotation??0);return{commandsBlob:J0(n,X0(i.commandsBlob,i.scaleX??1,i.scaleY??1,i.rotation??0)),position:{x:i.x,y:i.y},fontSize:i.fontSize,firstCharacter:r[o],advance:oO(i,a?s:void 0),rotation:i.rotation??0}})}function Fy(e,t,n){let r=n.textDecorations(e,t);if(r.length===0)return;let i=Y0(e),o=$n(r,s=>String(i[s.firstCharacter]??0));return Object.entries(o).map(([s,a])=>({rects:a.map(({x:l,y:u,width:c,height:f})=>({x:l,y:u,w:c,h:f})),styleID:Number(s)}))}function aO(e,t){try{return t.shapeText(e)}catch(n){return console.warn(`Writing "${e.name}" without glyphs; text shaping failed:`,n),null}}function Q0(e,t){let n=eO(e,t.digestMap),r=e.derivedTextGlyphs??[];if(r.length>0)return Xc({node:e,glyphs:sO(e,r,t),decorations:e.textPathData?void 0:Fy(e,r,t),fontMetaData:n,...iO(e,r)});let i=e.textPathData?null:aO(e,t);return Xc({node:e,glyphs:i?tO(i,t):[],decorations:i?Fy(e,i.glyphs,t):void 0,fontMetaData:n,baselines:i?.baselines??[],logicalIndexToCharacterOffsetMap:i?.logicalIndexToCharacterOffsetMap??[]})}function lO(e){let t=new Map;for(let n of e.getAllNodes()){if(n.sharedStyleType===null||!n.source.id)continue;let r=ot(n);typeof r.key=="string"&&t.set(n.source.id,{assetRef:{key:r.key,...typeof r.version=="string"?{version:r.version}:{}}})}return t}function uO(e,t){if(!e.styleNodeIds){let r=new Map;for(let i of e.graph.getAllNodes())i.sharedStyleType!==null&&i.source.id&&r.set(i.source.id,i.id);e.styleNodeIds=r}let n=e.styleNodeIds.get(t);return(n?e.nodeIdToGuid?.get(n):void 0)??e.nodeIdToGuid?.get(t)??mt(t)}function oa(e,t){return e.styleReferences??(e.styleReferences=lO(e.graph)),e.styleReferences.get(t)??{guid:uO(e,t)}}var Gy=2147483647;function cn(e){if(!/^\d+:\d+$/.test(e))return null;let t=mt(e);return t.sessionID<=Gy&&t.localID<=Gy?t:null}function cO(e,t){let n=new Set,r=t;for(;!n.has(r);){n.add(r);let i=e.graph.getNode(r);if(i?.type!=="INSTANCE"||!i.componentId)return r;r=i.componentId}return t}function uo(e,t,n){let r=e.graph.getNode(t);if(!r)return;let i=e.nodeIdToGuid?.get(t);if(i)return i;let o=!r.source.id||!e.recordOwners||e.recordOwners.get(r.source.id)===t,s=r.source.id&&o?cn(r.source.id):null;if(s&&e.assignedGuidValues){let l=`${s.sessionID}:${s.localID}`;if(e.assignedGuidValues.has(l)){let u={sessionID:1,localID:n.value++};return e.nodeIdToGuid?.set(t,u),e.assignedGuidValues.add(`${u.sessionID}:${u.localID}`),u}}let a=s??{sessionID:1,localID:n.value++};return e.nodeIdToGuid?.set(t,a),e.assignedGuidValues?.add(`${a.sessionID}:${a.localID}`),a}function to(e,t,n){let r=e.propertyIdToGuid.get(t);if(r)return r;let i=cn(t);if(i)return i;let o={sessionID:1,localID:n.value++};return e.propertyIdToGuid.set(t,o),e.assignedGuidValues?.add(`${o.sessionID}:${o.localID}`),o}function fO(e,t,n){let r=e.graph.getNode(t);for(;r?.parentId;){if(r.parentId===n)return!0;r=e.graph.getNode(r.parentId)}return!1}function Ef(e,t,n,r){let i=t.boundVariables[r];if(!i){if(!n.colorVar)return n;let{colorVar:o,...s}=n;return s}return{...n,colorVar:{dataType:"ALIAS",resolvedDataType:"COLOR",value:{alias:ff(e.graph,i,e.varIdToGuid)}}}}function xf(e,t){return t.fills.map((n,r)=>Ef(e,t,e.fillToKiwiPaint(n),`fills/${r}/color`))}function Af(e,t){return t.strokes.map((n,r)=>Ef(e,t,e.fillToKiwiPaint(n),`strokes/${r}/color`))}function ev(e,t){return n=>{let r=e.graph.getNode(n);return(r?.overrideKey?cn(r.overrideKey):null)??uo(e,n,t)}}function tv(e,t,n,r){if(n.id===t.id&&t.componentId){let l=r(t.componentId);return l?[l]:void 0}let i=[],o=n.parentId?e.getNode(n.parentId):void 0;for(;o&&o.id!==t.id;)o.type==="INSTANCE"&&i.unshift(o),o=o.parentId?e.getNode(o.parentId):void 0;if(!o)return;let s=[],a=t;for(let l of[...i,n]){let u=dO(e,nv(a,l));if(!u)return;let c=r(u);if(!c)return;s.push(c),a=l}return s}function nv(e,t){let n=wt(e.instanceOverrides,e.id,t.id,"sourceComponentId");return typeof n=="string"?n:t.componentId}function dO(e,t){let n=new Set,r=t?e.getNode(t):void 0;for(;r;){let i=r.parentId?Dn(e,r.parentId):void 0;if(!i)return r.id;if(n.has(r.id))return;n.add(r.id);let o=nv(i,r);r=o?e.getNode(o):void 0}}function pO(e,t,n,r,i){let o=c=>c.map(f=>`${f.sessionID}:${f.localID}`).join("/"),s=new Map,a=[];for(let c of r){if(!c.guidPath?.guids?.length){a.push(c);continue}let f=o(c.guidPath.guids);s.set(f,{...s.get(f),...c})}let l=new Set,u=c=>{for(let f of e.getChildren(c.id)){let m=tv(e,t,f,n);if(!m)throw new Error(`Missing instance geometry address for ${f.id} under ${t.id}`);let I=o(m);if(l.has(I))throw new Error(`Ambiguous instance geometry address ${I} under ${t.id}`);l.add(I),s.set(I,{...s.get(I),guidPath:{guids:m},...i(f)}),Rn(e,f)||u(f)}};return u(t),[...a,...s.values()]}function mO(e,t,n){let r=s=>e.nodeIdToGuid?.get(s)??mt(s),i=n.hyperlink;i&&(t.hyperlink=i.type==="URL"?{url:i.value}:{guid:r(i.value)}),n.textStyleId!==void 0&&(t.styleIdForText=n.textStyleId?oa(e,n.textStyleId):{guid:{...Kn}}),n.fillStyleId!==void 0&&(t.styleIdForFill=n.fillStyleId?oa(e,n.fillStyleId):{guid:{...Kn}});let o=u0(n.boundVariables??{},e.graph,e.varIdToGuid);o.length>0&&(t.parameterConsumptionMap={entries:o})}function hO(e,t,n){let r=n.styleOverrideTable;if(!r)return;let i=new Map(K0(t).map(({id:o,style:s})=>[o,s]));for(let o of r){let s=i.get(o.styleID);s&&mO(e,o,s)}}var na={guid:{...Kn}},co={name:{scene:["name"],kind:"scalar"},opacity:{scene:["opacity"],kind:"scalar"},fontSize:{scene:["fontSize"],kind:"scalar",length:!0},visible:{scene:["visible"],kind:"visible"},textData:{scene:["text","styleRuns","textParagraphs"],kind:"text"},styleIdForText:{scene:["textStyleId"],kind:"text-style"},fillPaints:{scene:["fills"],kind:"paint"},strokePaints:{scene:["strokes"],kind:"paint"},size:{scene:["width","height"],kind:"size",length:!0},stackSpacing:{scene:["itemSpacing"],kind:"layout-distance",length:!0},stackCounterSpacing:{scene:["counterAxisSpacing"],kind:"layout-distance",length:!0},stackHorizontalPadding:{scene:["paddingLeft"],kind:"layout-distance",length:!0},stackVerticalPadding:{scene:["paddingTop"],kind:"layout-distance",length:!0},stackPaddingRight:{scene:["paddingRight"],kind:"layout-distance",length:!0},stackPaddingBottom:{scene:["paddingBottom"],kind:"layout-distance",length:!0},textAutoResize:{scene:["textAutoResize"],kind:"layout-mode"},stackChildPrimaryGrow:{scene:["layoutGrow"],kind:"layout-mode"},stackPrimarySizing:{scene:["primaryAxisSizing"],kind:"layout-mode"},stackCounterSizing:{scene:["counterAxisSizing"],kind:"layout-mode"},stackChildAlignSelf:{scene:["layoutAlignSelf"],kind:"layout-mode"},cornerRadius:{scene:["cornerRadius"],kind:"node",length:!0,absent:0},rectangleTopLeftCornerRadius:{scene:["topLeftRadius"],kind:"node",length:!0,absent:0},rectangleTopRightCornerRadius:{scene:["topRightRadius"],kind:"node",length:!0,absent:0},rectangleBottomRightCornerRadius:{scene:["bottomRightRadius"],kind:"node",length:!0,absent:0},rectangleBottomLeftCornerRadius:{scene:["bottomLeftRadius"],kind:"node",length:!0,absent:0},rectangleCornerRadiiIndependent:{scene:["independentCorners"],kind:"node",absent:!1},cornerSmoothing:{scene:["cornerSmoothing"],kind:"node",absent:0},strokeWeight:{scene:["strokeWeight"],kind:"node",length:!0},strokeAlign:{scene:["strokeAlign"],kind:"node",absent:"CENTER"},borderTopWeight:{scene:["borderTopWeight"],kind:"node",length:!0},borderRightWeight:{scene:["borderRightWeight"],kind:"node",length:!0},borderBottomWeight:{scene:["borderBottomWeight"],kind:"node",length:!0},borderLeftWeight:{scene:["borderLeftWeight"],kind:"node",length:!0},borderStrokeWeightsIndependent:{scene:["independentStrokeWeights"],kind:"node",absent:!1},strokeCap:{scene:["strokeCap"],kind:"node",absent:"NONE"},strokeJoin:{scene:["strokeJoin"],kind:"node",absent:"MITER"},miterLimit:{scene:["strokeMiterLimit"],kind:"node"},dashPattern:{scene:["dashPattern"],kind:"node",length:!0,absent:[]},blendMode:{scene:["blendMode"],kind:"node",absent:"PASS_THROUGH"},effects:{scene:["effects"],kind:"node",absent:[]},locked:{scene:["locked"],kind:"node",absent:!1},layoutGrids:{scene:["layoutGrids"],kind:"node",absent:[]},styleIdForFill:{scene:["fillStyleId"],kind:"node",absent:na},styleIdForStrokeFill:{scene:["strokeStyleId"],kind:"node",absent:na},styleIdForEffect:{scene:["effectStyleId"],kind:"node",absent:na},stackPrimaryAlignItems:{scene:["primaryAxisAlign"],kind:"node"},stackCounterAlignItems:{scene:["counterAxisAlign"],kind:"node"},stackPositioning:{scene:["layoutPositioning"],kind:"node"},fontName:{scene:["fontFamily","fontWeight","italic"],kind:"node"},fontVariations:{scene:["fontVariations"],kind:"node",absent:[]},lineHeight:{scene:["lineHeight"],kind:"node",absent:{value:100,units:"PERCENT"}},letterSpacing:{scene:["letterSpacing"],kind:"node"},paragraphSpacing:{scene:["paragraphSpacing"],kind:"node",length:!0,absent:0},textCase:{scene:["textCase"],kind:"node",absent:"ORIGINAL"},textDecoration:{scene:["textDecoration"],kind:"node",absent:"NONE"},textAlignHorizontal:{scene:["textAlignHorizontal"],kind:"node"},textAlignVertical:{scene:["textAlignVertical"],kind:"node"},textTruncation:{scene:["textTruncation"],kind:"node",absent:"DISABLED"},maxLines:{scene:["maxLines"],kind:"node"}},rv=Object.entries(co),gO=new Map(Object.entries($n(rv.flatMap(([e,t])=>t.scene.map(n=>({scene:n,raw:e,field:t}))),e=>e.scene)).map(([e,t])=>[e,t.map(({raw:n,field:r})=>({raw:n,field:r}))]));function iv(e){return rv.flatMap(([t,n])=>n.kind===e?[t]:[])}iv("scalar");var ov=Object.fromEntries(iv("layout-distance").map(e=>[co[e].scene[0],e])),sv=["componentKey","sourceLibraryKey","publishID","publishedVersion","sharedSymbolVersion","isSymbolPublishable","variantPropSpecs","componentPropDefs","overrideKey"];function Kc(e,t,n){if(t.layoutMode!=="HORIZONTAL"&&t.layoutMode!=="VERTICAL")return!1;let r=t.layoutMode==="HORIZONTAL"?"VERTICAL":"HORIZONTAL",i=n==="stackPrimarySizing"?t.layoutMode:r;return Es(e,t,i)==="FILL"}function yO(e,t){let n={...fc(e,t,"default"),...Xi(e,t,"default"),...dc(e,t,"default"),...pc(e,t,"default")};return Object.keys(n).length>0?{...t,...n}:t}function av(e,t){e.resolvedNodes??(e.resolvedNodes=new WeakMap);let n=e.resolvedNodes.get(t);return n||(n=yO(e.graph,t),e.resolvedNodes.set(t,n)),n}function vO(e,t){let n=e.componentScale;if(!Number.isFinite(n)||n<=0)throw new Error("Invalid instance uniform scale");return{x:t.width/n,y:t.height/n}}function IO(e,t,n,r){if(!n||t.type!=="INSTANCE"||!t.componentId)return;let i=uo(e,t.componentId,r);return i?{guidPath:{guids:n},overriddenSymbolID:i}:void 0}function TO(e,t,n,r){if(!(typeof t!="string"&&typeof t!="number")){if(e==="stackPrimarySizing"||e==="stackCounterSizing"){let i=t==="HUG"&&!Kc(n,r,e);return{[e]:i?"RESIZE_TO_FIT_WITH_IMPLICIT_SIZE":"FIXED"}}return{[e]:t}}}function SO(e,t,n){if(typeof t!="number")return;let r=n.componentScale;if(!Number.isFinite(r)||r<=0)throw new Error("Invalid instance uniform scale");return{[e]:t/r}}function bO(e,t){let n=gO.get(e);if(!n)return;let r=ic(n.map(({raw:i,field:o})=>xO(i,o,e,t)));return r.length>0?Object.assign({},...r):void 0}function EO(e,t,n){let r=t.componentScale;if(!Number.isFinite(r)||r<=0)throw new Error("Invalid instance uniform scale");return e(r===1?n:{...n,...Wi(n,1/r,!1)})}function xO(e,t,n,{context:r,instance:i,target:o,value:s,nodeFields:a}){switch(t.kind){case"node":{let l=a(),u=e in l?l[e]:t.absent;return u===void 0?void 0:{[e]:u}}case"scalar":return{[e]:o[n]};case"visible":return{visible:o.visible};case"text":{let l=n==="text"&&typeof s=="string"?s:o.text;return{textData:{...a().textData,characters:l}}}case"text-style":return{styleIdForText:o.textStyleId?oa(r,o.textStyleId):structuredClone(na)};case"paint":return e==="fillPaints"?{fillPaints:xf(r,o)}:{strokePaints:Af(r,o)};case"size":return{size:vO(i,o)};case"layout-distance":return SO(e,o[n],i);case"layout-mode":return TO(e,o[n],r.graph,o);default:return}}function AO(e,t,n){if(/^fills\/\d+\/color$/.test(n))return{fillPaints:xf(e,t)};if(/^strokes\/\d+\/color$/.test(n))return{strokePaints:Af(e,t)}}function NO({context:e,instance:t,target:n},r){let i=r.slice(15),o=AO(e,n,i);if(o)return o;let s=p0(i,n,t,e.graph,e.varIdToGuid);return s?{parameterConsumptionMap:{entries:[s]}}:void 0}function CO(e,t,n,r){let i=av(e.context,e.target),s={...e,target:i,nodeFields:()=>{let l=e.records.get(i.id);return l||(l=EO(e.writeNodeFields,e.instance,i),e.records.set(i.id,l)),l}};if(t==="componentId")return IO(s.context,s.target,n,r);let a=t.startsWith("boundVariables/")?NO(s,t):bO(t,s);return a&&{guidPath:{guids:n},...a}}function OO(e,t,n,r){let i=[],o=ev(e,n),s=new Map,a=new Map,l=f=>{let m=e.graph.getNode(f);if(!m||m.id!==t.id&&!fO(e,f,t.id))return;let I=tv(e.graph,t,m,o);return I?{target:m,path:I}:void 0},u=(f,m)=>{let I=m||f.id;s.has(I)||s.set(I,l(I));let y=s.get(I);return y&&{target:y.target,path:[...y.path]}},c=f=>{if(f.type==="INSTANCE"&&Li(f.instanceOverrides,(m,I,y)=>{let g=u(f,m);if(!g)return;let S=CO({context:e,instance:t,target:g.target,value:y,records:a,writeNodeFields:r},I,g.path,n);S&&i.push(S)}),!Rn(e.graph,f))for(let m of e.graph.getChildren(f.id))c(m)};return c(t),i}function By(e){let t=e.guidPath?.guids;return t?.length?t.map(({sessionID:n,localID:r})=>`${n}:${r}`).join("/"):null}function RO(e,t){let n=new Map;e.forEach((r,i)=>{let o=By(r);o&&n.set(o,i)});for(let r of t){let i=By(r),o=i?n.get(i)??-1:-1;o<0?(i&&n.set(i,e.length),e.push(r)):e[o]={...e[o],...r,...Zn(e[o],r)}}}function Wr(e){return e.symbolData}function jr(e){return Wr(e)?.symbolOverrides??[]}function pa(e){return Wr(e)?.uniformScaleFactor??1}function $r(e,t,n){t(e,n);for(let r of jr(e))$r(r,t,r)}var lv=Kn;function ma(e){let t=e?.slotContentIdValue?.guid;if(t)return Yn(t)?void 0:t}function uv(e){return{value:{slotContentIdValue:{guid:e}},dataType:"SLOT_CONTENT_ID",resolvedDataType:"SLOT_CONTENT_ID"}}function DO(e){let t={varValue:uv({...lv})},n=e.slotSettings;if(!n)return t;let r={stretchChildOnInsert:n.stretchChildOnInsert,displayByDefault:n.displayEmptyByDefault,allowPreferredValuesOnly:n.allowPreferredValuesOnly};return n.minChildren!==void 0&&(r.minChildren=n.minChildren),n.maxChildren!==void 0&&(r.maxChildren=n.maxChildren),t.slotPropConfig=r,t}function MO(e,t,n){let r=i=>{for(let o of e.graph.getChildren(i.id)){if(St(o)===n&&Rn(e.graph,o))return o;if(o.type==="INSTANCE")continue;let s=r(o);if(s)return s}};return r(t)}function PO(e,t,n,r,i){let o=e.slotContentRecords,s=MO(e,t,n);if(!o||!s)return null;let a=e.sceneNodeToKiwi(s,{...lv},0,i,e),l=a.at(0);return l?.guid?(wO(l),o.push(...a),{defID:r,varValue:uv(l.guid)}):null}function wO(e){e.isSlotContent=!0,Reflect.deleteProperty(e,"componentPropRefs");let t=e.parameterConsumptionMap?.entries?.filter(n=>n.variableField!=="SLOT_CONTENT_ID");t?.length?e.parameterConsumptionMap={entries:t}:Reflect.deleteProperty(e,"parameterConsumptionMap")}var Uy=new WeakMap;function kO(e,t,n){let r=e.orderKeys?.get(t.id);if(r)return r;let i=t.parentId;if(!i)return e.fractionalPosition(n);let o=e.graph.getNode(i);if(!o||o.type==="CANVAS")return e.fractionalPosition(n);let s=Uy.get(e);s||(s=new Map,Uy.set(e,s));let a=s.get(i);if(!a){let l=e.graph.getChildren(i).filter(c=>!c.internalOnly),u=Oy(l.map(c=>c.source.orderKey));a={keyById:new Map(l.map((c,f)=>[c.id,u[f]]))},s.set(i,a)}return a.keyById.get(t.id)??e.fractionalPosition(n)}function LO(e){return e==="EXCLUDE"?"XOR":e??"UNION"}function cv(e,t){let n=new Map;for(let[r,i]of e.variables){if(!i.key)continue;let o=t.get(r)??mt(r);n.set(i.key,o),i.version&&n.set(`${i.key}@${i.version}`,o)}return n}function _O(e){return e==="BOOLEAN"?"BOOL":e}function Yc(e,t,n,r){if(e==="BOOLEAN")return{boolValue:t==="true"};if(e==="INSTANCE_SWAP"){let i=n.graph.getNode(t),o=i?uo(n,i.id,r):cn(t);return o?{guidValue:o}:{textValue:{characters:t}}}return{textValue:{characters:t}}}function zy(e,t,n,r){let i=Yc(e,t,n,r);return e==="BOOLEAN"?{value:{boolValue:t==="true"},dataType:"BOOLEAN",resolvedDataType:"BOOLEAN"}:e==="INSTANCE_SWAP"&&"guidValue"in i?{value:{symbolIdValue:{guid:i.guidValue}},dataType:"SYMBOL_ID",resolvedDataType:"SYMBOL_ID"}:{value:{textValue:t},dataType:"STRING",resolvedDataType:"STRING"}}function VO(e,t,n){let r=Object.entries(e.variableModes).flatMap(([i,o])=>{let s=t?.get(i)??cn(i),a=n?.get(o)??cn(o);return!s||!a?[]:[{variableSetID:{guid:s},variableModeID:a}]});return r.length>0?{entries:r}:void 0}var FO=new Set(["variableConsumptionMap","parameterConsumptionMap"]),GO=new Set(["colorVar","opacityVar"]),BO=new Set(["BOOLEAN","FLOAT","STRING","ALIAS","COLOR","SYMBOL_ID","TEXT_DATA","PROP_REF"]);function UO(e){return!!e&&typeof e=="object"&&!Array.isArray(e)&&"entries"in e}function fv(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function zO(e){if(!fv(e))return!1;let t=e,n=t.variableData?.dataType;return typeof n=="string"&&BO.has(n)||!!t.variableData?.value?.propRefValue}function HO(e){if(!fv(e))return!1;let t=e;return t.variableData?.dataType==="PROP_REF"||!!t.variableData?.value?.propRefValue}function WO(e,t,n,r){if(!UO(e))return;let i=e.entries?.filter(r)??[];if(i.length!==0)return{entries:i.map(o=>Jn(o,t,n))}}function jO(e,t,n){let r=e.__openPencilFigmaBlob,i=r instanceof Uint8Array?r:new Uint8Array(Object.values(r??{})),o=nf(i),s=n.blobIndexByHex?.get(o);if(s!==void 0)return s;let a=t.length;return t.push(i),n.blobIndexByHex?.set(o,a),a}function $O(e,t){return e==="stackCounterAlignItems"&&t==="STRETCH"?"MIN":(e==="stackJustify"||e==="stackPrimaryAlignItems"||e==="stackCounterAlign"||e==="stackCounterAlignItems")&&t==="SPACE_EVENLY"?"SPACE_BETWEEN":t}function Jn(e,t,n={}){if(e instanceof Uint8Array)return e;if(Array.isArray(e))return e.map(i=>Jn(i,t,n));if(!e||typeof e!="object")return e;if("__openPencilFigmaBlob"in e)return jO(e,t,n);let r={};for(let[i,o]of Object.entries(e))if(!(GO.has(i)&&!n.includePaintVariables)){if(FO.has(i)){let s=WO(o,t,n,n.includeVariableMaps?zO:HO);s!==void 0&&(r[i]=s);continue}r[i]=$O(i,Jn(o,t,n))}return r}var XO=new Set(["pageType","derivedSymbolData","derivedSymbolDataLayoutVersion","sourceLibraryKey","minSize","maxSize","variableConsumptionMap","parameterConsumptionMap"]);function KO(e){return e.type!=="TEXT"||e.textPathData===null||(e.derivedTextGlyphs?.length??0)===0||e.textPathBox===null||e.strokeGeometry.length!==0?!1:e.strokes.length>0}function YO(e){return e.type==="TEXT"&&e.textPathData!==null&&aa(e).rawTransform===null&&(e.derivedTextGlyphs?.length??0)>0}function qO(e,t,n){let r=ot(t);(KO(t)||YO(t))&&(r={...r},delete r.strokeGeometry,delete r.derivedTextData);let i=Jn(r,e.blobs,{blobIndexByHex:e.blobIndexByHex,includePaintVariables:!0,includeVariableMaps:!0});for(let o of Object.keys(i))if(!XO.has(String(o))){if((o==="fillPaints"||o==="strokePaints")&&t.source.id){let s=i[o],a=o==="fillPaints"?t.fills:t.strokes;n[o]=s?.map((l,u)=>{let c=`${o==="fillPaints"?"fills":"strokes"}/${u}/color`,f=Ef(e,t,l,c),m=t.boundVariables[c]?a[u]:void 0;return m?{...f,color:e.safeColor(m.color),opacity:m.opacity}:f});continue}if(o==="effects"&&t.source.id&&e.assetRefToVarGuid&&e.assetRefToVarGuid.size>0){n[o]=JO(i[o],e.assetRefToVarGuid);continue}if(o==="derivedTextData"&&t.source.id){n.derivedTextData=i.derivedTextData;continue}if(o==="textDecorationFillPaints"&&t.source.id){n.textDecorationFillPaints=i.textDecorationFillPaints;continue}o in n||(n[o]=i[o])}}function JO(e,t){if(!Array.isArray(e))return e;let n=e.map(r=>{let i=r.colorVar,o=i?.value?.alias;if(!i||!o||o.guid||!o.assetRef?.key)return r;let s=o.assetRef,a=s.version?`${s.key}@${s.version}`:s.key,l=t.get(a)??t.get(s.key);return l?{...r,colorVar:{...i,value:{...i.value,alias:{guid:l}}}}:r});return n.some((r,i)=>r!==e[i])?n:e}function ZO(e,t,n,r){if(t.type!=="INSTANCE"||!t.componentId)return;let i=uo(e,cO(e,t.componentId),r);if(i){let s={symbolID:i},a=[];if(t.source.fig.symbolOverrides.length>0&&a.push(...Jn(t.source.fig.symbolOverrides,e.blobs,{blobIndexByHex:e.blobIndexByHex,includePaintVariables:!0,includeVariableMaps:!0})),RO(a,OO(e,t,r,l=>vv(e,l))),a.length>0&&(s.symbolOverrides=a),!Number.isFinite(t.componentScale)||t.componentScale<=0)throw new Error("Invalid instance uniform scale");(t.componentScale!==1||t.source.fig.uniformScaleFactor!=null)&&(s.uniformScaleFactor=t.componentScale),n.symbolData=s}t.source.fig.componentPropAssignments.length>0&&!t.source.editedFields.includes("componentPropertyAssignments")&&(n.componentPropAssignments=Jn(t.source.fig.componentPropAssignments,e.blobs,{blobIndexByHex:e.blobIndexByHex,includePaintVariables:!0,includeVariableMaps:!0}));let o=Jn(t.source.fig.derivedSymbolData,e.blobs,{blobIndexByHex:e.blobIndexByHex,includePaintVariables:!0,includeVariableMaps:!0});n.derivedSymbolData=pO(e.graph,t,ev(e,r),o,s=>({size:pv(s),transform:mv(e,s)})),t.source.fig.derivedSymbolDataLayoutVersion!=null&&(n.derivedSymbolDataLayoutVersion=t.source.fig.derivedSymbolDataLayoutVersion)}function QO(e,t){if((e.type==="INSTANCE_SWAP"||e.type==="SLOT")&&e.preferredValues?.length)return{instanceSwapValues:e.preferredValues.map(n=>{let r=t.graph.getNode(n);return{type:"COMPONENT",key:r?.componentKey||r?.sourceLibraryKey||n}})};if(e.type==="VARIANT"&&e.variantOptions?.length)return{stringValues:[...e.variantOptions]}}function eR(e){return e==="TEXT"?"TEXT_DATA":e==="INSTANCE_SWAP"?"OVERRIDDEN_SYMBOL_ID":e==="SLOT_CONTENT"?"SLOT_CONTENT_ID":"VISIBLE"}function dv(e){let t=new Map;for(let n of e.getAllNodes())for(let r of n.componentPropertyDefinitions)t.has(r.id)||t.set(r.id,r);return t}function ea(e,t,n,r=!1){return n&&!(t in ot(e))&&!r}function tR(e){let t=e.parameterConsumptionMap?.entries??[],n=new Set(t.map(i=>i.variableField)),r=e.variableConsumptionMap?.entries??[];r.length&&(e.parameterConsumptionMap={entries:[...r.filter(i=>!n.has(i.variableField)),...t]})}function nR(e,t){if(!t.length)return;let n=e.parameterConsumptionMap,r=new Set(t.map(s=>s.componentPropNodeField)),i=(n?.entries??[]).filter(s=>!r.has(s.variableField??"")),o={VISIBLE:"BOOLEAN",TEXT_DATA:"STRING",OVERRIDDEN_SYMBOL_ID:"SYMBOL_ID",SLOT_CONTENT_ID:"SLOT_CONTENT_ID"};for(let s of t)i.push({variableField:s.componentPropNodeField,variableData:{value:{propRefValue:{defId:s.defID}},dataType:"PROP_REF",resolvedDataType:o[s.componentPropNodeField]}});e.parameterConsumptionMap={entries:i}}function rR(e,t,n,r){t.componentKey&&(n.componentKey=t.componentKey),t.sourceLibraryKey&&(n.sourceLibraryKey=t.sourceLibraryKey);let i=t.publishId?cn(t.publishId):null,o=t.overrideKey?cn(t.overrideKey):null;i&&(n.publishID=i),o&&(n.overrideKey=o),t.sharedSymbolVersion&&(n.sharedSymbolVersion=t.sharedSymbolVersion),t.publishedVersion&&(n.publishedVersion=t.publishedVersion),(t.type==="COMPONENT_SET"||t.isPublishable)&&(n.isPublishable=t.isPublishable),(t.type==="COMPONENT"||t.isSymbolPublishable)&&(n.isSymbolPublishable=t.isSymbolPublishable),t.isExposedInstance&&(n.propsAreBubbled=!0),t.symbolDescription&&(n.symbolDescription=t.symbolDescription),t.symbolLinks.length>0&&(n.symbolLinks=structuredClone(t.symbolLinks));let s=t.componentPropertyDefinitions.map(f=>{let m={id:to(e,f.id,r),name:f.name,type:_O(f.type),preferredValues:QO(f,e)};return f.type==="SLOT"?Object.assign(m,DO(f)):(m.initialValue=Yc(f.type,f.defaultValue,e,r),m.varValue=zy(f.type,f.defaultValue,e,r)),f.description&&(m.description=f.description),m});ea(t,"componentPropDefs",s.length>0)&&(n.componentPropDefs=s);let a=t.componentPropertyReferences.map(f=>({defID:to(e,f.propertyId,r),componentPropNodeField:eR(f.field)})),l=a.filter(f=>f.componentPropNodeField!=="SLOT_CONTENT_ID");ea(t,"componentPropRefs",l.length>0)&&(n.componentPropRefs=l),nR(n,a);let u=Object.entries(t.componentPropertyAssignments).map(([f,m])=>{let I=e.componentPropertyDefinitionsById.get(f);return I?I.type==="SLOT"?PO(e,t,f,to(e,f,r),r):{defID:to(e,f,r),value:Yc(I.type,m,e,r),varValue:zy(I.type,m,e,r)}:null}).filter(f=>f!==null);ea(t,"componentPropAssignments",u.length>0,!!n.componentPropAssignments)&&(n.componentPropAssignments=u);let c=t.variantPropSpecs.map(f=>({propDefId:to(e,f.propDefId,r),value:f.value}));ea(t,"variantPropSpecs",c.length>0)&&(n.variantPropSpecs=c)}function pv(e){let t=aa(e);return t.rawSize&&t.rawTransform?{...t.rawSize}:{x:e.width,y:e.height}}function mv(e,t){let n=aa(t).rawTransform;return n?{...n}:e.computeExportTransform(t)}function Uc(e){let t=ot(e);return"fillGeometry"in t||"strokeGeometry"in t}function Hy(e){return"vectorData"in ot(e)}var iR=new Set(["DROP_SHADOW","INNER_SHADOW","LAYER_BLUR","BACKGROUND_BLUR","FOREGROUND_BLUR"]);function oR(e){let t=ot(e).effects;return Array.isArray(t)&&t.some(n=>n&&typeof n=="object"&&"type"in n&&!iR.has(String(n.type)))}function sR(e){return!Uc(e)&&!Hy(e)?e:{...e,fillGeometry:Uc(e)?[]:e.fillGeometry,strokeGeometry:Uc(e)?[]:e.strokeGeometry,vectorNetwork:Hy(e)?null:e.vectorNetwork}}function aR(e){let t=e.pattern==="ROWS"||e.pattern!=="COLUMNS"&&e.axis==="Y";return{type:e.type??e.alignment??"STRETCH",axis:t?"Y":"X",visible:e.visible??!0,numSections:Bs(e),offset:e.offset??0,sectionSize:e.sectionSize??(e.pattern==="GRID"?10:0),gutterSize:e.gutterSize??0,color:e.color??{r:1,g:0,b:0,a:.1},pattern:e.pattern==="GRID"?"GRID":"STRIPES"}}function lR(e,t,n){let r=i=>oa(e,i);t.fillStyleId&&(n.styleIdForFill=r(t.fillStyleId)),t.strokeStyleId&&(n.styleIdForStrokeFill=r(t.strokeStyleId)),t.textStyleId&&(n.styleIdForText=r(t.textStyleId)),t.effectStyleId&&(n.styleIdForEffect=r(t.effectStyleId)),t.gridStyleId&&(n.styleIdForGrid=r(t.gridStyleId)),t.layoutGrids.length>0&&(n.layoutGrids=t.layoutGrids.map(aR)),t.guides.length>0&&(n.guides=Jy(t.guides))}function uR(e,t,n){e.serializeTextProps(t,n,e.graph,e.fontDigestMap,e.blobs,e.glyphBlobMap),n.textData&&hO(e,t,n.textData)}function hv(e,t,n){t.independentStrokeWeights&&(n.borderStrokeWeightsIndependent=!0,n.borderTopWeight=t.borderTopWeight,n.borderRightWeight=t.borderRightWeight,n.borderBottomWeight=t.borderBottomWeight,n.borderLeftWeight=t.borderLeftWeight),t.fills.length>0&&(n.fillPaints=xf(e,t)),e.serializeCornerRadii(t,n),(t.type==="POLYGON"||t.type==="STAR")&&(n.count=t.pointCount),t.type==="STAR"&&(n.starInnerScale=t.starInnerRadius),t.effects.length>0&&!oR(t)&&(n.effects=t.effects.map(i=>({type:i.type==="LAYER_BLUR"?"FOREGROUND_BLUR":i.type,color:e.safeColor(i.color),offset:i.offset,radius:i.radius,spread:i.spread,visible:i.visible,blendMode:i.blendMode??"NORMAL",showShadowBehindNode:i.showShadowBehindNode}))),t.type==="TEXT"&&uR(e,t,n),t.type!=="VECTOR"&&(n.frameMaskDisabled=!t.clipsContent),lR(e,t,n),t.horizontalConstraint!=="MIN"&&(n.horizontalConstraint=t.horizontalConstraint),t.verticalConstraint!=="MIN"&&(n.verticalConstraint=t.verticalConstraint),t.strokeCap!=="NONE"&&(n.strokeCap=t.strokeCap);let r=ot(t);(t.strokeJoin!=="MITER"||"strokeJoin"in r)&&(n.strokeJoin=t.strokeJoin),(t.strokeMiterLimit!==xi||"miterLimit"in r)&&(n.miterLimit=t.strokeMiterLimit),t.dashPattern.length>0&&(n.dashPattern=t.dashPattern),t.arcData&&(n.arcData={startingAngle:t.arcData.startingAngle,endingAngle:t.arcData.endingAngle,innerRadius:t.arcData.innerRadius}),t.autoRename||(n.autoRename=!1)}function cR(e,t){return e.textPathData!==null&&e.type==="TEXT"&&(e.derivedTextGlyphs?.length??0)>0?"TEXT_PATH":t.mapToFigmaType(e.type)}function gv(e,t){let n=av(e,t);return{...n,pluginData:e.pluginDataOverrides?.get(t.id)??n.pluginData}}function fR(e,t){return e.type==="INSTANCE"||t.writeChildren===!1?[]:t.graph.getChildren(e.id).filter(n=>!n.internalOnly&&n.sharedStyleType===null)}function yv(e,t){if(e.strokes.length>0)t.strokeWeight=e.strokes[0].weight,t.strokeAlign=e.strokes[0].align;else{let n=ot(e);(e.strokeWeight!==Gn||"strokeWeight"in n)&&(t.strokeWeight=e.strokeWeight),(e.strokeAlign!=="CENTER"||"strokeAlign"in n)&&(t.strokeAlign=e.strokeAlign)}e.locked&&(t.locked=!0)}function vv(e,t){let n=gv(e,t),r={};return n.blendMode!=="PASS_THROUGH"&&(r.blendMode=n.blendMode),yv(n,r),hv({...e,fontDigestMap:void 0},n,r),e.serializeLayoutProps(n,r),r}function qc(e,t,n,r,i){let o=gv(i,e),s=uo(i,o.id,r)??{sessionID:1,localID:r.value++},a=Af(i,o),l=cR(o,i),u={guid:s,parentIndex:{guid:t,position:kO(i,o,n)},type:l,name:o.name,visible:o.visible,opacity:o.opacity,phase:"CREATED",size:pv(o),transform:mv(i,o)};o.sharedStyleType&&(u.styleType=o.sharedStyleType),o.blendMode!=="PASS_THROUGH"&&(u.blendMode=o.blendMode),o.type==="GROUP"&&(u.resizeToFit=!0),yv(o,u),hv(i,o,u),rR(i,o,u,r),ZO(i,o,u,r),o.type==="COMPONENT_SET"&&(o.pluginData=an(o.pluginData,it.nodeType,o.type)),u.type==="CANVAS"&&(u.pageType="DESIGN"),o.type==="BOOLEAN_OPERATION"&&(u.booleanOperation=LO(o.booleanOperation)),a.length>0&&(u.strokePaints=a),i.serializeLayoutProps(o,u),i.serializeGeometry(sR(o),u,i.blobs),i.serializeVariableBindings(o,u,i.graph,i.varIdToGuid),tR(u),qO(i,o,u);let c=VO(o,i.varIdToGuid,i.modeIdToGuid);c&&(u.variableModeBySetMap=c),v0(o),x0(o),I0(o);let f=N0(o.pluginData);f.length>0&&(u.pluginData=f),o.pluginRelaunchData.length>0&&(u.pluginRelaunchData=C0(o.pluginRelaunchData));let m=[u],I=fR(o,i);for(let y=0;y<I.length;y++)m.push(...i.sceneNodeToKiwi(I[y],s,y,r,i));return m}var Iv={shapeText:()=>null,textDecorations:()=>[]},dR=["image","imageThumbnail","animatedImage"],{shader:zc}=it;function Nf(e){return typeof e=="object"&&e!==null&&!ArrayBuffer.isView(e)}function pR(e){return Nf(e)&&"hash"in e}function mR(e){return Nf(e)&&"pluginID"in e&&"key"in e}function Jc(e,t){if(Array.isArray(e)){for(let n of e)Jc(n,t);return}if(Nf(e)){if(mR(e)){t.pluginData(e);return}for(let n of dR){let r=e[n];pR(r)&&t.image(r)}for(let n of Object.values(e))Jc(n,t)}}function hR(e){return e.hash===void 0?null:typeof e.hash=="string"?e.hash:nf(e.hash)}function Cf(e,t){let n=new Map,r=i=>{let o=n.get(i);if(o)return o;let s=t.get(i);if(!s)return null;let a=zs(s);return n.set(i,a),a};return Jc(e,{image(i){let o=hR(i),s=o?r(o):null;!s||s===o||(i.hash=typeof i.hash=="string"?s:n0(s))},pluginData(i){if(i.pluginID!==Ri||i.key!==zc.key)return;let o=zc.decode(i.value),s=o?r(o.image):null;!o||!s||s===o.image||(i.value=zc.encode({...o,image:s}))}}),n}function Of(e,t){let n=new Map;for(let[r,i]of e)n.set(t.get(r)??zs(i),i);return[...n].map(([r,i])=>({name:`images/${r}`,data:i}))}function gR(e,t){let n=e.topLeftRadius>0||e.topRightRadius>0||e.bottomLeftRadius>0||e.bottomRightRadius>0;if(e.cornerRadius>0&&(t.cornerRadius=e.cornerRadius),n||e.independentCorners){let r=e.source.id?ot(e)?.rectangleCornerRadiiIndependent:void 0;t.rectangleCornerRadiiIndependent=typeof r=="boolean"?r:e.independentCorners,t.rectangleTopLeftCornerRadius=e.topLeftRadius,t.rectangleTopRightCornerRadius=e.topRightRadius,t.rectangleBottomLeftCornerRadius=e.bottomLeftRadius,t.rectangleBottomRightCornerRadius=e.bottomRightRadius}(e.cornerSmoothing>0||"cornerSmoothing"in ot(e))&&(t.cornerSmoothing=e.cornerSmoothing)}function yR(e,t){e.paragraphSpacing!==0&&(t.paragraphSpacing=e.paragraphSpacing),e.paragraphIndent!==0&&(t.paragraphIndent=e.paragraphIndent),e.listSpacing!==0&&(t.listSpacing=e.listSpacing),e.hangingList&&(t.hangingList=!0)}function vR(e,t,n,r,i,o,s){e.pluginData=an(e.pluginData,it.textDirection,e.textDirection),t.fontSize=e.fontSize,t.fontName={family:Yi(e.fontFamily),style:fa(e.fontWeight,e.italic),postscript:""},t.textData=q0(e,no),e.fontVariations.length>0&&(t.fontVariations=e.fontVariations.map(Sf));let a=e.textAutoResize,l=ot(e);(!e.source.id||a!=="NONE"||"textAutoResize"in l)&&(t.textAutoResize=a),t.textAlignHorizontal=e.textAlignHorizontal,t.textAlignVertical=e.textAlignVertical,t.textUserLayoutVersion=4,t.textExplicitLayoutVersion=1,t.textBidiVersion=1,t.textDecorationSkipInk=e.textDecorationSkipInk,t.fontVariantCommonLigatures=!0,t.fontVariantContextualLigatures=!0,ef(t,e.fontFeatures),t.fontVersion="",t.emojiImageSet="APPLE",e.textCase!=="ORIGINAL"&&(t.textCase=e.textCase),e.textTruncation==="ENDING"&&(t.textTruncation="ENDING"),e.maxLines!=null&&(t.maxLines=e.maxLines),yR(e,t),r&&(t.derivedTextData=Q0(e,{digestMap:r,blobs:i,glyphBlobMap:o??new Map,shapeText:u=>s.shapeText(u),textDecorations:(u,c)=>s.textDecorations(u,c)})),e.leadingTrim!=="NONE"&&(t.leadingTrim=e.leadingTrim),t.lineHeight=e.lineHeight===null?{...oo}:{value:e.lineHeight,units:"PIXELS"},t.letterSpacing={value:e.letterSpacing,units:"PIXELS"},e.textDecoration!=="NONE"&&(t.textDecoration=e.textDecoration==="UNDERLINE"?"UNDERLINE":"STRIKETHROUGH"),e.textDecorationStyle!=="SOLID"&&(t.textDecorationStyle=e.textDecorationStyle),e.textDecorationThickness!=null&&(t.textDecorationThickness={value:e.textDecorationThickness,units:"PIXELS"}),e.textUnderlineOffset!=null&&(t.textUnderlineOffset={value:e.textUnderlineOffset,units:"PIXELS"}),e.textDecorationFills.length>0&&(t.textDecorationFillPaints=e.textDecorationFills.map(no))}function Tv(e){return e==="HORIZONTAL"||e==="VERTICAL"||e==="NONE"?e:void 0}function Wy(e){return e==="FIXED"||e==="RESIZE_TO_FIT"||e==="RESIZE_TO_FIT_WITH_IMPLICIT_SIZE"?e:void 0}function ra(e){return e==="SPACE_EVENLY"?"SPACE_BETWEEN":e}function Sv(e){return e==="SPACE_EVENLY"?"SPACE_BETWEEN":e}function Zc(e){let t=Sv(e);return t==="STRETCH"?"MIN":t}function jy(e,t,n){if(!e.parentId||e.layoutAlignSelf!=="AUTO"||e.layoutPositioning==="ABSOLUTE")return;let r=n.getNode(e.parentId);r?.counterAxisAlign==="STRETCH"&&(r.layoutMode==="HORIZONTAL"||r.layoutMode==="VERTICAL")&&(t.stackChildAlignSelf="STRETCH")}function $y(e,t,n,r){return e!==void 0?e:r!==(t??n??r)?r:void 0}function IR(e,t){e.targetAspectRatio&&(t.targetAspectRatio={value:{...e.targetAspectRatio}}),(e.minWidth!=null||e.minHeight!=null)&&(t.minSize={value:{x:e.minWidth??0,y:e.minHeight??0}}),(e.maxWidth!=null||e.maxHeight!=null)&&(t.maxSize={value:{x:e.maxWidth??Number.POSITIVE_INFINITY,y:e.maxHeight??Number.POSITIVE_INFINITY}})}function sa(e){return e==="HUG"?"RESIZE_TO_FIT_WITH_IMPLICIT_SIZE":"FIXED"}var TR=new Set(["layoutMode","primaryAxisSizing","counterAxisSizing","layoutGrow","layoutAlignSelf","layoutPositioning"]);function Xy(e,t,n){e.source.fig.layout&&!e.source.editedFields.some(r=>TR.has(r))||(Kc(n,e,"stackPrimarySizing")&&(t.stackPrimarySizing="FIXED"),Kc(n,e,"stackCounterSizing")&&(t.stackCounterSizing="FIXED"))}function SR(e,t){let n={layoutMode:{stackMode:Tv(e.layoutMode)},itemSpacing:{stackSpacing:e.itemSpacing},paddingLeft:{stackHorizontalPadding:e.paddingLeft},paddingRight:{stackPaddingRight:e.paddingRight},paddingTop:{stackVerticalPadding:e.paddingTop},paddingBottom:{stackPaddingBottom:e.paddingBottom},primaryAxisSizing:{stackPrimarySizing:sa(e.primaryAxisSizing)},counterAxisSizing:{stackCounterSizing:sa(e.counterAxisSizing)},primaryAxisAlign:{stackPrimaryAlignItems:ra(e.primaryAxisAlign)},counterAxisAlign:{stackCounterAlignItems:Zc(e.counterAxisAlign)},layoutGrow:{stackChildPrimaryGrow:e.layoutGrow},layoutAlignSelf:{stackChildAlignSelf:e.layoutAlignSelf},layoutPositioning:{stackPositioning:e.layoutPositioning},layoutWrap:{stackWrap:e.layoutWrap},counterAxisSpacing:{stackCounterSpacing:e.counterAxisSpacing},strokesIncludedInLayout:{bordersTakeSpace:e.strokesIncludedInLayout},itemReverseZIndex:{stackReverseZIndex:e.itemReverseZIndex}};for(let r of e.source.editedFields)r in n&&Object.assign(t,n[r]);e.source.editedFields.includes("layoutDirection")&&bv(e)}function bv(e){e.pluginData=an(e.pluginData,it.layoutDirection,e.layoutDirection)}function bR(e,t,n){e.source.id||bv(e),IR(e,t);let r=e.source.fig.layout;if(r){t.stackMode=Tv(r.stackMode),t.stackSpacing=r.stackSpacing,t.stackPadding=r.stackPadding,t.stackPaddingRight=$y(r.stackPaddingRight,r.stackHorizontalPadding,r.stackPadding,e.paddingRight),t.stackPaddingBottom=$y(r.stackPaddingBottom,r.stackVerticalPadding,r.stackPadding,e.paddingBottom),t.stackCounterAlign=Sv(r.stackCounterAlign),t.stackJustify=ra(r.stackJustify),t.stackCounterAlignItems=Zc(r.stackCounterAlignItems),t.stackPrimaryAlignItems=ra(r.stackPrimaryAlignItems);let i=Wy(r.stackPrimarySizing);i&&(t.stackPrimarySizing=i);let o=Wy(r.stackCounterSizing);o&&(t.stackCounterSizing=o),t.stackVerticalPadding=r.stackVerticalPadding,t.stackHorizontalPadding=r.stackHorizontalPadding,t.stackWrap=r.stackWrap,t.stackPositioning=r.stackPositioning,t.stackChildPrimaryGrow=r.stackChildPrimaryGrow,t.stackChildAlignSelf=r.stackChildAlignSelf,t.stackCounterSpacing=r.stackCounterSpacing,t.bordersTakeSpace=r.bordersTakeSpace,r.stackReverseZIndex&&(t.stackReverseZIndex=!0),jy(e,t,n),SR(e,t),Xy(e,t,n);return}e.layoutMode!=="NONE"&&e.layoutMode!=="GRID"&&(t.stackMode=e.layoutMode,t.stackSpacing=e.itemSpacing,t.stackVerticalPadding=e.paddingTop,t.stackHorizontalPadding=e.paddingLeft,t.stackPaddingBottom=e.paddingBottom,t.stackPaddingRight=e.paddingRight,t.stackPrimarySizing=sa(e.primaryAxisSizing),t.stackCounterSizing=sa(e.counterAxisSizing),t.stackPrimaryAlignItems=ra(e.primaryAxisAlign),t.stackCounterAlignItems=Zc(e.counterAxisAlign),e.layoutWrap==="WRAP"&&(t.stackWrap="WRAP"),e.counterAxisSpacing>0&&(t.stackCounterSpacing=e.counterAxisSpacing),t.bordersTakeSpace=e.strokesIncludedInLayout),e.itemReverseZIndex&&(t.stackReverseZIndex=!0),e.layoutPositioning==="ABSOLUTE"&&(t.stackPositioning="ABSOLUTE"),e.layoutGrow>0&&(t.stackChildPrimaryGrow=e.layoutGrow),e.layoutAlignSelf!=="AUTO"?t.stackChildAlignSelf=e.layoutAlignSelf:jy(e,t,n),Xy(e,t,n)}function ER(e,t,n){e.isMask&&(t.mask=!0,t.maskType=e.maskType,e.maskIsOutline&&(t.maskIsOutline=!0));let r=[],i={};if(e.vectorNetwork&&e.type==="VECTOR"){let{table:o,styleToId:s}=D0(e.vectorNetwork);r=o;let a=n.length;n.push(M0(e.vectorNetwork,s)),i.vectorNetworkBlob=a,i.normalizedSize={x:e.width,y:e.height}}e.fillGeometry.length>0&&(t.fillGeometry=e.fillGeometry.map(o=>{let s=n.length;if(n.push(o.commandsBlob),!o.fills||o.fills.length===0)return{windingRule:ta(o.windingRule),commandsBlob:s};let a=r.length+1;return r.push({styleID:a,fillPaints:o.fills.map(no)}),{windingRule:ta(o.windingRule),commandsBlob:s,styleID:a}})),r.length>0&&(i.styleOverrideTable=r),Object.keys(i).length>0&&(t.vectorData=i),e.strokeGeometry.length>0&&(t.strokeGeometry=e.strokeGeometry.map(o=>{let s=n.length;return n.push(o.commandsBlob),{windingRule:ta(o.windingRule),commandsBlob:s}}))}function xR(e,t,n,r){let i=m0(e,n,r),o={};for(let[s,a]of Object.entries(e.boundVariables)){if(!n.variables.get(a))continue;let l=r?.get(a)??mt(a);o[s]=oe(l)}if(e.pluginData=an(e.pluginData,it.boundVariables,Object.keys(o).length>0?o:void 0),i.length>0){t.variableConsumptionMap={entries:i};let s=Zn(ot(e),{parameterConsumptionMap:{entries:i}}),a=t.parameterConsumptionMap;Object.assign(t,a?Zn(s,{parameterConsumptionMap:a}):s)}}function Rf(e,t,n,r,i,o,s={}){let{nodeIdToGuid:a,fontDigestMap:l,varIdToGuid:u,glyphBlobMap:c=new Map,blobIndexByHex:f,assignedGuidValues:m,runtime:I=Iv,componentPropertyDefinitionsById:y=dv(i),modeIdToGuid:g,propertyIdToGuid:S=new Map,slotContentRecords:A,pluginDataOverrides:h,recordOwners:x,orderKeys:N,writeChildren:O}=s;return qc(e,t,n,r,{graph:i,blobs:o,blobIndexByHex:f,nodeIdToGuid:a,assignedGuidValues:m,fontDigestMap:l,glyphBlobMap:c,varIdToGuid:u,modeIdToGuid:g,assetRefToVarGuid:u?cv(i,u):void 0,componentPropertyDefinitionsById:y,propertyIdToGuid:S,slotContentRecords:A,pluginDataOverrides:h,recordOwners:x,orderKeys:N,writeChildren:O,fractionalPosition:Vc,mapToFigmaType:Ky,fillToKiwiPaint:no,safeColor:ia,computeExportTransform:Yy,serializeCornerRadii:gR,serializeTextProps:(E,R,_,G,H,te)=>vR(E,R,_,G,H,te,I),serializeLayoutProps:(E,R)=>bR(E,R,i),serializeGeometry:ER,serializeVariableBindings:xR,sceneNodeToKiwi:qc})}var Ev={m00:1,m01:0,m02:0,m10:0,m11:1,m12:0};function Df(e,t="display-p3"){return{guid:e,type:"DOCUMENT",name:"Document",visible:!0,opacity:1,phase:"CREATED",transform:{...Ev},strokeWeight:Gn,strokeAlign:"CENTER",strokeJoin:"MITER",documentColorProfile:t==="display-p3"?"DISPLAY_P3":"SRGB"}}function Mf(e,t,n,r,i){return{guid:e,parentIndex:{guid:t,position:n},type:"CANVAS",name:r,visible:!0,opacity:1,phase:"CREATED",transform:{...Ev},strokeWeight:Gn,strokeAlign:"CENTER",strokeJoin:"MITER",pageType:"DESIGN",...i}}var{token:xv,modeConditions:Av,modeAttribute:Nv}=it;function ha(e){return hs(e,[xv,Av,Nv])}function AR(e){return Mi(e)?void 0:e}function NR(e,t){return typeof e=="number"&&Math.fround(e)===Math.fround(t)}function Pf(e,t){let n=ht(e,xv)??{},r=Object.entries(n.expressions??{}).filter(([i,o])=>NR(t[i],o.resolved));return{unit:n.unit,expressions:AR(Object.fromEntries(r))}}function wf(e){return ht(e,Av)??{}}function kf(e){return ht(e,Nv)}var CR=e=>Eu.includes(e),OR=e=>xu.includes(e);function RR(e){let t=(e.codeSyntax?.entries??[]).flatMap(({platform:n,value:r})=>OR(n)&&r?[[n,r]]:[]);return t.length>0?Object.fromEntries(t):void 0}function Lf(e){let t=e.variableScopes?.filter(CR),n=ha(ao(e)),r={description:e.description??e.symbolDescription??"",hiddenFromPublishing:e.isPublishable===!1,scopes:t?.length?t:void 0,codeSyntax:RR(e),pluginData:n.length>0?n:void 0};return typeof e.key=="string"&&(r.key=e.key),typeof e.version=="string"&&(r.version=e.version),r}var MR=400*1024*1024,_f=5e4,ut=Ro,Cv=Tl,De=()=>crypto.randomUUID().toUpperCase(),re=(e,t=0)=>Number.isFinite(Number(e))?Number(e):t,fo=(e,t=0,n=1)=>Math.max(t,Math.min(n,re(e))),er=(e,t=[0,0])=>{let n=typeof e=="string"?e.match(/[-+]?(?:\d*\.)?\d+(?:e[-+]?\d+)?/gi)?.map(Number):null;return n?.length>=2?n:t},Ze=(e=0,t=0,n=0,r=1)=>({r:fo(e),g:fo(t),b:fo(n),a:fo(r)}),xt=(e,t=1)=>({type:"SOLID",color:e,opacity:fo(t),visible:!0}),tr=Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII="),e=>e.charCodeAt(0));function Xr(e){let t=0,n=0;return dr(e,{filter(r){if(t+=r.originalSize,++n>5e4||t>MR)throw new Error("\u89E3\u538B\u540E\u5185\u5BB9\u8FC7\u5927\uFF0C\u8BF7\u62C6\u5206\u8BBE\u8BA1\u6587\u4EF6\u3002");return!0}})}function Kr(e,t,n){let r=e[t];if(!r){if(n!==void 0)return n;throw new Error(`\u6587\u4EF6\u7F3A\u5C11\u5FC5\u8981\u5185\u5BB9\uFF1A${t}`)}try{return JSON.parse(Cv(r))}catch{throw new Error(`\u8BBE\u8BA1\u6570\u636E\u635F\u574F\uFF1A${t}`)}}function va(){let e=new Ki;return e.getPages().forEach(t=>e.deleteNode(t.id)),e}function Vf(){let e=new Map;return{add(t,n,r="",i="warning",o="implementation"){let s=`${t}:${o}`,a=e.get(s)||{code:t,message:n,count:0,examples:[],severity:i,category:o};i!=="info"&&(a.severity=i),a.count++,r&&a.examples.length<3&&!a.examples.includes(r)&&a.examples.push(r.slice(0,100)),e.set(s,a)},list(){return[...e.values()]}}}function Yr(e,t,n){for(let r of e.nodes.values())r.type!=="CANVAS"&&r.id!==e.rootId&&!t.has(r.id)&&n.add("missing-layer","\u5BFC\u51FA\u5668\u672A\u80FD\u5199\u5165\u6B64\u6E90\u56FE\u5C42\uFF0C\u4E0D\u80FD\u4F5C\u4E3A\u5B8C\u6574\u7ED3\u679C\u4F7F\u7528\u3002",r.name)}function PR(e){let t=new Set(["fontFamily","fontSize","fontWeight","italic","letterSpacing","textDecoration","textCase","fills"]);return e.styleRuns.every(n=>Object.entries(n.style).every(([r,i])=>i===void 0||JSON.stringify(i)===JSON.stringify(e[r])?!0:t.has(r)?r==="fills"?e.fills.length===1&&e.fills[0].opacity===1&&i.length===1&&i[0].type==="SOLID"&&i[0].visible!==!1&&(!i[0].blendMode||i[0].blendMode==="NORMAL"):r==="textCase"?["ORIGINAL","UPPER","LOWER","TITLE"].includes(i):r!=="textDecoration"||["NONE","UNDERLINE","STRIKETHROUGH"].includes(i):!1))}function qr(e,t,n,r={}){if(e.nodes.size>_f)throw new Error("\u56FE\u5C42\u8D85\u8FC7 50,000 \u4E2A\uFF0C\u8BF7\u6309\u9875\u9762\u62C6\u5206\u540E\u8F6C\u6362\u3002");return e.createNode(t,n,r)}function Ia(e){let t=[...e.nodes.values()].filter(n=>n.id!==e.rootId&&n.type!=="CANVAS");return{pages:e.getPages().length,layers:t.length,images:e.images.size,text:t.filter(n=>n.type==="TEXT").length,artboards:t.filter(n=>n.type==="FRAME"&&e.getNode(n.parentId)?.type==="CANVAS").length}}async function Ta(e,t){let n=[...new Uint8Array(await crypto.subtle.digest("SHA-1",t))].map(r=>r.toString(16).padStart(2,"0")).join("");return e.images.set(n,t),n}function Ff(e){return e?.[0]===137&&e[1]===80?"png":e?.[0]===255&&e[1]===216?"jpg":e?.[0]===71&&e[1]===73?"gif":e?.[8]===87&&e[9]===69?"webp":"bin"}function nr(e){if(!e)return null;let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=Ff(e),r=0,i=0;if(n==="png"&&e.length>=24)r=t.getUint32(16),i=t.getUint32(20);else if(n==="gif"&&e.length>=10)r=t.getUint16(6,!0),i=t.getUint16(8,!0);else if(n==="jpg"){let o=2;for(;o<e.length&&e[o++]===255;){for(;o<e.length&&e[o]===255;)o++;let s=e[o++];if(s===217||s===218)break;if(s===1||s>=208&&s<=216)continue;if(o+2>e.length)break;let a=t.getUint16(o);if(a<2||o+a>e.length)break;if(s>=192&&s<=207&&![196,200,204].includes(s)&&a>=8){i=t.getUint16(o+3),r=t.getUint16(o+5);break}o+=a}}else if(n==="webp"&&e.length>=30){let o=Cv(e.subarray(12,16));if(o==="VP8X")r=1+(t.getUint32(24,!0)&16777215),i=1+(t.getUint32(26,!0)>>>8);else if(o==="VP8 "&&e[23]===157&&e[24]===1&&e[25]===42)r=t.getUint16(26,!0)&16383,i=t.getUint16(28,!0)&16383;else if(o==="VP8L"&&e[20]===47){let s=t.getUint32(21,!0);r=1+(s&16383),i=1+(s>>>14&16383)}}return r>0&&i>0?{width:r,height:i}:null}function Gf(e){let t=e.imageTransform;return t&&Object.entries({m00:1,m01:0,m02:0,m10:0,m11:1,m12:0}).some(([n,r])=>Math.abs(re(t[n],r)-r)>1e-6)}function rr(e,t,n){if(!n||!["RECTANGLE","ROUNDED_RECTANGLE","ELLIPSE","VECTOR","BOOLEAN_OPERATION","STAR","POLYGON"].includes(e.type))return null;let r={m00:1,m01:0,m02:0,m10:0,m11:1,m12:0,...t.imageTransform},i=r.m00*r.m11-r.m01*r.m10;return!Object.values(r).every(Number.isFinite)||Math.abs(i)<1e-12?null:{a:e.width*r.m11/i/n.width,b:-e.height*r.m10/i/n.width,c:-e.width*r.m01/i/n.height,d:e.height*r.m00/i/n.height,tx:e.width*(r.m01*r.m12-r.m11*r.m02)/i,ty:e.height*(r.m10*r.m02-r.m00*r.m12)/i}}function Bf(e,t){if(t.type!=="FRAME"||!["HORIZONTAL","VERTICAL"].includes(t.layoutMode)||t.layoutWrap!=="NO_WRAP"||t.primaryAxisAlign!=="SPACE_BETWEEN"||t.counterAxisAlign!=="CENTER"||t.primaryAxisSizing!=="FIXED"||t.counterAxisSizing!=="FIXED"||t.clipsContent||t.fills.length||t.strokes.length||t.effects.length||t.rotation||t.flipX||t.flipY||[t.paddingTop,t.paddingRight,t.paddingBottom,t.paddingLeft].some(Boolean))return null;let n=e.getChildren(t.id);if(n.length!==2||n.some(u=>!u.visible||u.isMask||u.rotation||u.flipX||u.flipY||u.layoutGrow||u.layoutAlignSelf!=="AUTO"||u.layoutPositioning!=="AUTO"))return null;let r=t.layoutMode==="HORIZONTAL",i=r?"x":"y",o=r?"width":"height",s=r?"y":"x",a=r?"height":"width",l=(u,c)=>Math.abs(u-c)<.01;return!l(n[0][i],0)||!l(n[1][i]+n[1][o],t[o])||n.some(u=>!l(u[s]+u[a]/2,t[a]/2))?null:{horizontal:r,children:n}}function Sa(e,t){if(t.type!=="COMPONENT"||e.getNode(t.parentId)?.type!=="CANVAS"||t.componentPropertyDefinitions?.length)return!1;for(let r of e.nodes.values())if(r.type==="INSTANCE"&&r.componentId===t.id)return!1;function n(r){return r!==t&&["COMPONENT","COMPONENT_SET","INSTANCE"].includes(r.type)||r.isMask||r.layoutMode!=="NONE"||r.effects.length?!1:e.getChildren(r.id).every(n)}return n(t)}function po(e,t,n=t.maskType){if(Uf(e,t,n))return!0;if(!t.visible||t.opacity!==1||t.effects.some(i=>i.visible)||t.fills.length>1||t.strokes.length>1||[...t.fills,...t.strokes].some(i=>!i.visible||i.opacity!==1||i.blendMode&&!["NORMAL","PASS_THROUGH"].includes(i.blendMode))||["GROUP","FRAME"].includes(t.type)||!["RECTANGLE","ROUNDED_RECTANGLE","ELLIPSE","VECTOR","BOOLEAN_OPERATION","STAR","POLYGON"].includes(t.type)||["VECTOR","BOOLEAN_OPERATION"].includes(t.type)&&!We(t))return!1;if(n==="VECTOR")return!0;if(t.strokes.some(i=>i.visible))return!1;let r=t.fills.filter(i=>i.visible);return r.length>0&&r.every(i=>{let o=i.type==="SOLID"?[i.color]:i.type.startsWith("GRADIENT")?(i.gradientStops||[]).map(s=>s.color):[];return i.opacity===1&&o.length>0&&o.every(s=>s.a===1&&(n!=="LUMINANCE"||s.r===1&&s.g===1&&s.b===1))})}function Uf(e,t,n=t.maskType){if(!["ALPHA","LUMINANCE"].includes(n)||!t.visible)return null;let r=[];function i(o,s){if(!o.visible)return!0;if(o.opacity!==1||o.effects.some(u=>u.visible)||o.isMask&&o!==t||!["NORMAL","PASS_THROUGH"].includes(o.blendMode))return!1;let a=o===t?{a:1,b:0,c:0,d:1,tx:0,ty:0}:At(o),l={a:s.a*a.a+s.c*a.b,b:s.b*a.a+s.d*a.b,c:s.a*a.c+s.c*a.d,d:s.b*a.c+s.d*a.d,tx:s.a*a.tx+s.c*a.ty+s.tx,ty:s.b*a.tx+s.d*a.ty+s.ty};if(o.type==="GROUP")return!o.fills.length&&!o.strokes.length&&e.getChildren(o.id).every(u=>i(u,l));if(!["VECTOR","RECTANGLE","ROUNDED_RECTANGLE","ELLIPSE","LINE","STAR","POLYGON"].includes(o.type)||o.type==="VECTOR"&&(!We(o)||o.fillGeometry.some(u=>u.windingRule!==(o.fillGeometry[0]?.windingRule||"NONZERO"))))return!1;for(let[u,c]of[[!1,o.fills],[!0,o.strokes]])for(let f of c.filter(m=>m.visible)){if(f.opacity!==1||f.blendMode&&!["NORMAL","PASS_THROUGH"].includes(f.blendMode))return!1;let m=f.type==="SOLID"?[f.color]:f.type.startsWith("GRADIENT")?f.gradientStops?.map(y=>y.color)||[]:[];if(!m.length||m.some(y=>y.a!==1))return!1;let I=m.map(y=>n==="ALPHA"||y.r===1&&y.g===1&&y.b===1?1:y.r===0&&y.g===0&&y.b===0?0:-1);if(I.some(y=>y<0||y!==I[0])||u&&((f.dashPattern||o.dashPattern).length||!["NONE","ROUND","SQUARE"].includes(f.cap||o.strokeCap)||!["MITER","ROUND","BEVEL"].includes(f.join||o.strokeJoin)||!["CENTER","INSIDE","OUTSIDE"].includes(f.align)))return!1;r.push({node:o,matrix:l,stroke:u?f:null,include:I[0]===1})}return e.getChildren(o.id).length===0}return i(t,{a:1,b:0,c:0,d:1,tx:0,ty:0})&&r.length?r:null}function Ov(e,t,n=t.maskType){if(t.opacity<1)return!0;let r=t.type==="GROUP"?[]:[...t.fills,...t.strokes].filter(i=>i.visible);for(let i of r){if(i.opacity<1)return!0;let o=i.type==="SOLID"?[i.color]:i.gradientStops?.map(s=>s.color)||[];if(o.some(s=>s.a<1))return!0;if(n==="LUMINANCE"){let s=o.map(a=>.2126*a.r+.7152*a.g+.0722*a.b);if(s.some(a=>a>1e-6&&a<1-1e-6)||i.type.startsWith("GRADIENT")&&s.some(a=>Math.abs(a-s[0])>1e-6))return!0}}return e.getChildren(t.id).filter(i=>i.visible).some(i=>Ov(e,i,n))}function fn(e){let t=(0,ya.default)(e).abs().unshort().unarc();if(t.err)throw new Error("\u65E0\u6CD5\u8BFB\u53D6\u77E2\u91CF\u8DEF\u5F84\u3002");let n=0,r=0,i=[];return t.iterate(o=>{o[0]==="H"&&(o=["L",o[1],r]),o[0]==="V"&&(o=["L",n,o[1]]);let s=o[0].toUpperCase();s==="M"||s==="L"?(n=o[1],r=o[2],i.push({type:s,x:n,y:r})):s==="C"?(n=o[5],r=o[6],i.push({type:s,x1:o[1],y1:o[2],x2:o[3],y2:o[4],x:n,y:r})):s==="Q"?(n=o[3],r=o[4],i.push({type:s,x1:o[1],y1:o[2],x:n,y:r})):s==="Z"&&i.push({type:"Z"})}),i}function zf(e){let t=fn(e).flatMap(i=>[[i.x,i.y],[i.x1,i.y1],[i.x2,i.y2]].filter(o=>o.every(Number.isFinite)));if(!t.length)return{x:0,y:0,width:0,height:0};let n=t.map(i=>i[0]),r=t.map(i=>i[1]);return{x:Math.min(...n),y:Math.min(...r),width:Math.max(...n)-Math.min(...n),height:Math.max(...r)-Math.min(...r)}}function Kt(e,t="NONZERO"){return{vectorNetwork:ly(e,t,{includeOpenRegions:!0}),fillGeometry:[{windingRule:t,commandsBlob:da(fn(e))}]}}function ga(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=0,r=[];for(;n<e.length;){let i=e[n++];if(i===0){r.length&&r.push("Z");continue}let o={1:2,2:2,3:4,4:6}[i];if(!o||n+o*4>e.length)throw new Error("\u65E0\u6CD5\u8BFB\u53D6\u77E2\u91CF\u8F6E\u5ED3\u3002");let s=Array.from({length:o},(a,l)=>t.getFloat32(n+l*4,!0)*(l%2?-1:1));n+=o*4,r.push({1:"M",2:"L",3:"Q",4:"C"}[i]+s.join(" "))}return r.join(" ")}function We(e){if(e.fillGeometry.length){let s=e.fillGeometry.map(a=>ga(a.commandsBlob)).join(" ");if(e.source?.format==="fig"&&e.height>0){let a=zf(s);if(a.y<-.01&&a.y+a.height<=.01)return ga(Kt((0,ya.default)(s).scale(1,-1).toString()).fillGeometry[0].commandsBlob)}return s}if(e.type==="STAR"||e.type==="POLYGON"){let s=Math.max(3,Math.min(1e3,e.pointCount||5)),a=e.type==="STAR"?s*2:s;return`M${Array.from({length:a},(u,c)=>{let f=-Math.PI/2+c*Math.PI*2/a,m=e.type==="STAR"&&c%2?e.starInnerRadius||.5:1;return`${e.width/2+Math.cos(f)*e.width/2*m} ${e.height/2+Math.sin(f)*e.height/2*m}`}).join(" L")} Z`}let t=e.vectorNetwork;if(!t?.segments.length)return"";let n=new Set,r=[],o=[...t.regions.flatMap(s=>s.loops),...t.segments.map((s,a)=>[a])];for(let s of o){let a=null,l=null;for(let u of s){if(n.has(u))continue;n.add(u);let c=t.segments[u],f=a!==null&&a===c.end,m=t.vertices[f?c.end:c.start],I=t.vertices[f?c.start:c.end],y=f?c.tangentEnd:c.tangentStart,g=f?c.tangentStart:c.tangentEnd;(a===null||a!==(f?c.end:c.start))&&(r.push(`M${m.x} ${m.y}`),l=f?c.end:c.start),r.push(`C${m.x+y.x} ${m.y+y.y} ${I.x+g.x} ${I.y+g.y} ${I.x} ${I.y}`),a=f?c.start:c.end}a!==null&&a===l&&r.push("Z")}return r.join(" ")}function Hf(e,t,n,r,i){let o=re(e.a,1),s=re(e.b),a=re(e.c),l=re(e.d,1),u=Math.hypot(o,s)||1,c=(o*l-s*a)/u,f=Math.atan2(s,o),m=Math.abs(t*u),I=Math.abs(n*c),y=Math.cos(f),g=Math.sin(f);Math.abs(o*a+s*l)>.001&&r.add("skew","\u503E\u659C\u53D8\u6362\u5DF2\u8FD1\u4F3C\u4E3A\u65CB\u8F6C\u548C\u7F29\u653E\u3002",i);let S=c<0?-1:1;return{x:re(e.tx)-m/2+y*m/2-g*S*I/2,y:re(e.ty)-I/2+g*m/2+y*S*I/2,width:m,height:I,rotation:f*180/Math.PI,flipY:c<0}}function At(e){let t=e.rotation*Math.PI/180,n=Math.cos(t),r=Math.sin(t),i=e.flipX?-1:1,o=e.flipY?-1:1,s=n*i,a=r*i,l=-r*o,u=n*o;return{a:s,b:a,c:l,d:u,tx:e.x+e.width/2-s*e.width/2-l*e.height/2,ty:e.y+e.height/2-a*e.width/2-u*e.height/2}}function ba(e=""){return/black|heavy/i.test(e)?900:/extra.?bold/i.test(e)?800:/semi.?bold|demi/i.test(e)?600:/bold/i.test(e)?700:/medium/i.test(e)?500:/thin/i.test(e)?100:/extra.?light/i.test(e)?200:/light/i.test(e)?300:400}var Ea=(e,t)=>`${e>=800?"Heavy":e>=700?"Bold":e>=600?"Semibold":e>=500?"Medium":e<=300?"Light":"Regular"}${t?" Italic":""}`;function Rv(e,t,n,r={}){for(let i of e.nodes.values())if(!(i.type==="CANVAS"||i.id===e.rootId)){if(i.source.nativeSlice&&t==="xd"&&n.add("slice","XD \u5BFC\u51FA\u5C1A\u672A\u9002\u914D\u6B64\u5207\u7247\u7684\u539F\u751F\u5BFC\u51FA\u8BBE\u7F6E\u3002",i.name),t==="fig"){let o=i.strokes.filter(s=>s.visible);o.some(s=>s.weight!==o[0].weight||s.align!==o[0].align)&&n.add("fig-multiple-strokes","\u6B64\u56FE\u5C42\u6709\u4E0D\u540C\u5BBD\u5EA6\u6216\u5BF9\u9F50\u65B9\u5F0F\u7684\u591A\u6761\u53EF\u89C1\u63CF\u8FB9\uFF0C\u5C1A\u4E0D\u80FD\u5728 Figma \u7684\u540C\u4E00\u56FE\u5C42\u4E0A\u7B49\u4EF7\u4FDD\u7559\u3002",i.name)}["COMPONENT","COMPONENT_SET","INSTANCE"].includes(i.type)&&t!=="fig"&&(t!=="xd"||!Sa(e,i))&&n.add("component-expanded","\u5C1A\u672A\u5B9E\u73B0\u6B64\u7EC4\u4EF6\u3001\u72B6\u6001\u6216\u5B9E\u4F8B\u5173\u8054\u7684\u7B49\u4EF7\u6620\u5C04\u3002",i.name),i.layoutMode!=="NONE"&&t!=="fig"&&(t!=="xd"||!Bf(e,i))&&n.add("layout-fixed","\u5C1A\u672A\u5B9E\u73B0\u6B64\u81EA\u52A8\u5E03\u5C40\u7684\u7B49\u4EF7\u6620\u5C04\uFF1B\u56FA\u5B9A\u4F4D\u7F6E\u4E0D\u80FD\u4FDD\u7559\u539F\u6709\u81EA\u52A8\u6392\u7248\u89C4\u5219\u3002",i.name);for(let o of[...i.fills,...i.strokes])t!=="fig"&&!["SOLID","IMAGE","GRADIENT_LINEAR","GRADIENT_RADIAL"].includes(o.type)&&n.add("paint-approximation","\u76EE\u6807\u683C\u5F0F\u5C1A\u672A\u5B9E\u73B0\u6B64\u586B\u5145\u7C7B\u578B\u7684\u7B49\u4EF7\u8F6C\u6362\u3002",i.name),t==="xd"&&o.type==="GRADIENT_RADIAL"&&n.add("xd-radial-gradient","\u5F84\u5411\u6E10\u53D8\u5C1A\u4E0D\u80FD\u7B49\u4EF7\u5BFC\u51FA\u5230 XD\u3002",i.name),t!=="fig"&&o.type==="IMAGE"&&(Gf(o)||["CROP","STRETCH"].includes(o.imageScaleMode))&&(t!=="xd"||!rr(i,o,nr(e.images.get(o.imageHash))))&&n.add("image-crop","\u6B64\u56FE\u7247\u88C1\u526A\u6216\u5C40\u90E8\u53D8\u6362\u5C1A\u4E0D\u80FD\u7B49\u4EF7\u8F6C\u6362\u3002",i.name);t!=="fig"&&i.isMask&&(t!=="xd"||!po(e,i))&&(t==="xd"&&r.mask?.(e,i)?n.add("xd-compatible-mask","\u900F\u660E\u8499\u7248\u5C06\u5199\u5165\u5404\u56FE\u7247\u900F\u660E\u901A\u9053\uFF1B\u539F\u56FE\u3001\u539F\u59CB\u56FE\u5C42\u548C\u8499\u7248\u53C2\u6570\u4FDD\u7559\u5907\u4EFD\uFF0C\u4E0D\u5408\u6210\u6574\u9875\u3002",i.name,"info","compatibility"):t==="xd"&&i.maskType!=="VECTOR"&&Ov(e,i)?n.add("mask","\u6B64\u8499\u7248\u4F7F\u7528\u900F\u660E\u5EA6\u6216\u660E\u6697\u53D8\u5316\uFF1BXD \u7684\u5F62\u72B6\u88C1\u5207\u4E0D\u80FD\u76F4\u63A5\u4FDD\u7559\u6B64\u900F\u660E\u8499\u7248\u884C\u4E3A\u3002",i.name,"warning","format"):n.add("mask","\u5C1A\u672A\u5B9E\u73B0\u6B64\u5206\u7EC4\u3001\u63CF\u8FB9\u6216\u7279\u6B8A\u8499\u7248\u7684\u7B49\u4EF7\u6620\u5C04\u3002",i.name)),i.clipsContent&&e.getNode(i.parentId)?.type!=="CANVAS"&&t!=="fig"&&t!=="xd"&&n.add("nested-clip","\u5D4C\u5957\u753B\u6846\u7684\u88C1\u5207\u8303\u56F4\u53EF\u80FD\u53D1\u751F\u53D8\u5316\uFF0C\u8BF7\u68C0\u67E5\u6EA2\u51FA\u5185\u5BB9\u3002",i.name),t==="xd"&&i.type==="BOOLEAN_OPERATION"&&!We(i)&&n.add("boolean","\u6B64\u5E03\u5C14\u8FD0\u7B97\u7F3A\u5C11\u53EF\u5BFC\u51FA\u7684\u5408\u6210\u8F6E\u5ED3\uFF0C\u4E0D\u80FD\u4FDD\u8BC1\u5916\u89C2\u3002",i.name),["CONNECTOR","SHAPE_WITH_TEXT"].includes(i.type)&&n.add("special-node","\u90E8\u5206\u7279\u6B8A\u56FE\u5C42\u4EC5\u4FDD\u7559\u53EF\u8BFB\u53D6\u7684\u5B50\u56FE\u5C42\u548C\u57FA\u7840\u5916\u89C2\u3002",i.name),t!=="fig"&&i.arcData&&(i.arcData.innerRadius||Math.abs(i.arcData.endingAngle-i.arcData.startingAngle-Math.PI*2)>.001)&&n.add("arc-shape","\u5706\u5F27\u6216\u73AF\u5F62\u7684\u53C2\u6570\u5C1A\u4E0D\u80FD\u7B49\u4EF7\u8F6C\u6362\u3002",i.name),t!=="fig"&&i.strokes.some(o=>String(o.cap||i.strokeCap).startsWith("ARROW"))&&n.add("arrow-cap","\u7BAD\u5934\u7AEF\u70B9\u5C1A\u4E0D\u80FD\u7B49\u4EF7\u8F6C\u6362\u3002",i.name),t==="sketch"&&i.effects.filter(o=>o.type.includes("BLUR")).length>1&&n.add("multiple-blurs","Sketch \u5BFC\u51FA\u76EE\u524D\u53EA\u80FD\u4FDD\u7559\u4E00\u4E2A\u6A21\u7CCA\u6548\u679C\u3002",i.name),t==="xd"&&i.effects.some(o=>o.blendMode&&o.blendMode!=="NORMAL")&&n.add("xd-effect-blend","\u6B64\u6548\u679C\u7684\u6DF7\u5408\u6A21\u5F0F\u5C1A\u4E0D\u80FD\u7B49\u4EF7\u5BFC\u51FA\u5230 XD\u3002",i.name),t==="xd"&&i.effects.some(o=>o.spread)&&(r.shadow?.(i)?n.add("xd-compatible-shadow","\u9634\u5F71\u6269\u5C55\u5C06\u91CD\u5EFA\u4E3A\u5C40\u90E8\u900F\u660E\u6548\u679C\u56FE\u5C42\uFF0C\u4FDD\u7559\u53EF\u7F16\u8F91\u539F\u5F62\u72B6\u3001\u539F\u59CB\u56FE\u5C42\u53CA\u6548\u679C\u53C2\u6570\u5907\u4EFD\u3002",i.name,"info","compatibility"):n.add("xd-shadow-spread","XD \u539F\u751F\u9634\u5F71\u6CA1\u6709\u53EF\u7B49\u4EF7\u627F\u63A5\u7684\u6269\u5C55\u53C2\u6570\u3002",i.name,"warning","format")),t==="xd"&&i.type==="TEXT"&&i.fills.some(o=>o.type!=="SOLID")&&(r.text?.(i)?n.add("xd-compatible-text","\u590D\u6742\u6587\u5B57\u586B\u5145\u6309\u539F\u7A3F\u5B57\u5F62\u91CD\u5EFA\u4E3A\u53EF\u7F16\u8F91\u77E2\u91CF\u5916\u89C2\uFF0C\u540C\u65F6\u4FDD\u7559\u53EF\u7F16\u8F91\u6587\u5B57\u548C\u586B\u5145\u53C2\u6570\u5907\u4EFD\uFF1B\u4FEE\u6539\u6587\u5B57\u540E\u9700\u91CD\u65B0\u8F6C\u6362\u5916\u89C2\u3002",i.name,"info","compatibility"):n.add("xd-text-paint","XD \u53EF\u7F16\u8F91\u6587\u5B57\u53EA\u652F\u6301\u7EAF\u8272\u586B\u5145\uFF0C\u65E0\u6CD5\u540C\u65F6\u4FDD\u7559\u6587\u5B57\u7F16\u8F91\u80FD\u529B\u548C\u6B64\u56FE\u7247\u6216\u6E10\u53D8\u586B\u5145\u3002",i.name,"warning","format")),t==="xd"&&i.type==="TEXT"&&!PR(i)&&n.add("xd-text-runs","\u6B64\u6587\u5B57\u5305\u542B\u5C1A\u4E0D\u80FD\u7B49\u4EF7\u4FDD\u7559\u7684\u5C40\u90E8\u6837\u5F0F\uFF0C\u4F8B\u5982\u5C40\u90E8\u884C\u9AD8\u3001\u5B57\u4F53\u7279\u6027\u6216\u590D\u6742\u586B\u5145\u3002",i.name)}}function Wf(e,t,n,r,i){let o=t.type==="VECTOR"?We(t):"";o&&Object.assign(t,Kt((0,ya.default)(o).scale(n,r).toString())),t.x*=n,t.y*=r,t.width*=n,t.height*=r,t.fontSize*=r,t.lineHeight&&(t.lineHeight*=r),t.letterSpacing*=n,t.cornerRadius*=Math.min(n,r),t.strokes.forEach(s=>{s.weight*=(n+r)/2}),t.rotation&&Math.abs(n-r)>.001&&i.add("scaled-rotation","\u975E\u7B49\u6BD4\u7F29\u653E\u4E0E\u65CB\u8F6C\u7684\u7EC4\u5408\u9700\u8981\u68C0\u67E5\u3002",t.name),e.getChildren(t.id).forEach(s=>Wf(e,s,n,r,i))}function kv(e){return e.layoutScale??1}function wR(e){return ca(e.mainComponentId!==null?kv(e):1)}function kR(e,t,n){for(let r of Et(n)){if(r.variableData&&!["ALIAS","EXPRESSION"].includes(r.variableData.dataType??""))continue;let i=r.variableField&&Qn[r.variableField];i&&(Pe(e.instanceOverrides,e.id,t.id,`boundVariables/${i}`,t.boundVariables[i]??null),Pe(e.instanceOverrides,e.id,t.id,"boundVariables"))}}function LR(e,t){Lv(e,t,pa(t))}function Lv(e,t,n=1){for(let r of Et(t)){let i=r.variableField&&Qn[r.variableField];if(!i)continue;e.variableBindingScales??(e.variableBindingScales={});let o=so(r.variableData),s=o?.reference?o.multiplier:1,a=i==="opacity"?.01:1,l=r.variableData?.value?.expressionValue&&i!=="opacity"&&i!=="rotation";e.variableBindingScales[i]=s*a/(l?n:1)}}function _v(e,t,n){let r=[],i=(o,s)=>{if(n(o)){r.push({match:o,top:s});return}if(!t.isInstance(o))for(let a of t.childrenOf(o))i(a,s)};for(let o of e)i(o,o);return r.length===1?{count:1,...r[0]}:{count:r.length}}function*Vv(e,t){yield e;for(let n of t(e))yield*Vv(n,t)}function ir(e){return e.guid?oe(e.guid):void 0}function or(e){return e.parentIndex?.guid?oe(e.parentIndex.guid):void 0}function Yf(e,t){let n=e.parentIndex?.position??"",r=t.parentIndex?.position??"";return n===r?0:n<r?-1:1}function Aa(e){let t=new Map,n=new Map;for(let r of e){let i=ir(r);if(i===void 0)continue;if(t.has(i))throw new Error(`Duplicate source node ${i}`);t.set(i,r);let o=or(r);if(o===void 0)continue;let s=n.get(o);s?s.push(r):n.set(o,[r])}for(let r of n.values())r.sort(Yf);return{sources:t,children:n}}function Nt(e,t){return e?.sessionID===t.sessionID&&e.localID===t.localID}function Xf(e){if(!e||typeof e!="object"||!("sessionID"in e)||!("localID"in e)||typeof e.sessionID!="number"||typeof e.localID!="number")return;let t={sessionID:e.sessionID,localID:e.localID};return Yn(t)?void 0:t}function qf(e,t){return Nt(e.guid,t)||Nt(Xf(e.overrideKey),t)}function _R({children:e}){return{childrenOf:t=>e.get(ir(t)??"")??[],isInstance:t=>t.symbolData?.symbolID!==void 0}}function Fv(e,t,n){let{count:r,match:i,top:o}=_v(e.children.get(t)??[],_R(e),s=>qf(s,n));return{count:r,record:i,topChild:o}}function Dv(e,t,n){let r=oe(t);for(let[i,o]of n.entries()){let s=e.sources.get(r);if(!s)return!1;if(i===0&&qf(s,o))continue;let{record:a}=Fv(e,r,o);if(!a)return!1;if(i===n.length-1)return!0;if(!a.symbolData?.symbolID)return!1;r=oe(a.symbolData.symbolID)}return!1}function VR(e,t){let n=t,r=new Set;for(;!r.has(n);){r.add(n);let i=e.sources.get(n);if(i?.type!=="INSTANCE"||!i.symbolData?.symbolID)return n;n=oe(i.symbolData.symbolID)}return n}function FR(e){let t=e.value;if(t&&(t.boolValue!==void 0||t.textValue!==void 0||t.guidValue!==void 0||t.textDataValue!==void 0))return t;let n=e.varValue?.value;if(n?.symbolIdValue?.guid)return{guidValue:n.symbolIdValue.guid};if(n?.boolValue!==void 0)return{boolValue:n.boolValue};if(n?.textValue!==void 0)return{textValue:n.textValue};if(n?.textDataValue!==void 0)return{textDataValue:n.textDataValue};if(n?.slotContentIdValue)return{slotContentIdValue:n.slotContentIdValue}}function GR(e,t,n){let r=structuredClone([...e]);for(let i of t){let o=FR(i);if(!i.defID||!o)continue;let s={id:i.defID,value:structuredClone(o),origin:"assignment",...n===void 0?{}:{rank:n}},a=r.findIndex(u=>Nt(u.id,s.id));if(a===-1){r.push(s);continue}let l=r[a];r[a]={...s,superseded:[...l.superseded??[],structuredClone(l.value)]}}return r}function BR(e){return(e.componentPropDefs??[]).flatMap(t=>t.id&&t.initialValue?[{id:t.id,value:structuredClone(t.initialValue),origin:"default"}]:[])}function UR(e,t,n){let r=ro(e),i=e.componentPropRefs;for(let o of i??[]){if(!o.defID||o.isDeleted)continue;let s=t.find(c=>Nt(c.id,o.defID));if(!s)continue;let{value:a,origin:l}=s,u=c=>{n?.({definitionId:structuredClone(s.id),field:c,origin:l},s)};if(o.componentPropNodeField==="VISIBLE"&&a.boolValue!==void 0)r.visible=a.boolValue,u("visible");else if(o.componentPropNodeField==="TEXT_DATA"){let c=typeof a.textValue=="string"?a.textValue:a.textValue?.characters??a.textDataValue?.characters;c!==void 0&&(c!==r.textData?.characters&&(r.derivedTextData=void 0),r.textData={...r.textData,characters:c},u("textData"))}else o.componentPropNodeField==="OVERRIDDEN_SYMBOL_ID"&&a.guidValue?(r.symbolData={...r.symbolData,symbolID:a.guidValue},u("symbolData")):o.componentPropNodeField==="SLOT_CONTENT_ID"&&a.slotContentIdValue&&u("slotContent")}return r}function zR(e,t){let n=e.properties;t.derivedTextData&&(n.derivedTextData=structuredClone(t.derivedTextData)),t.fontSize!==void 0&&(n.fontSize=t.fontSize),t.lineHeight!==void 0&&(n.lineHeight=structuredClone(t.lineHeight)),t.letterSpacing!==void 0&&(n.letterSpacing=structuredClone(t.letterSpacing)),t.size&&(n.size=structuredClone(t.size),e.derivedSize=structuredClone(t.size)),t.transform&&(n.transform=structuredClone(t.transform));let{fillGeometry:r,strokeGeometry:i,vectorData:o}=t;r&&(n.fillGeometry=structuredClone(r)),i&&(n.strokeGeometry=structuredClone(i)),o&&(n.vectorData=structuredClone(o))}function HR(e,t){let n=[],r=[];for(let i of jr(e)){let{guidPath:o,overriddenSymbolID:s,componentPropAssignments:a,...l}=i,u=o?.guids??[];if(!u.length)continue;let c=a??[];(s||c.length)&&n.push({owner:t,declaredPath:u,path:u,swap:s,assignments:c}),Object.keys(l).length&&r.push({path:u,props:l})}return{structural:n,claims:r}}var WR={childrenOf:e=>e.children,isInstance:e=>e.mainComponentId!==null};function Na(e){return Vv(e,t=>t.children)}var jR=class extends Error{constructor(t,n){super(n);le(this,"diagnostic");this.diagnostic=t,this.name="InstancePathError"}},xa=class extends Error{constructor(t,n){super(`Expected one instance-path target for ${oe(n)}; found ${t}`);le(this,"count");this.count=t,this.name="SegmentError"}};function Mv(e,t,n,r){return new jR({ownerId:e,mainComponentId:t,path:structuredClone(n),reason:r.count===0?"missing-target":"ambiguous-target"},`Override declared by ${e}, path [${n.map(oe).join(", ")}]: ${r.message}`)}function Gv(e,t){let n=oe(t),{count:r,match:i}=_v(e.children,WR,o=>Nt(o.overrideKey,t)||o.sourceId===n);if(!i)throw new xa(r,t);return i}function Kf(e,t){return Nt(e.properties.symbolData?.symbolID,t)||Nt(e.mainComponentOverrideKey,t)||Nt(e.sourceComponentOverrideKey,t)||Nt(e.sourceComponentId,t)}function Bv(e,t){let n=e;for(let[r,i]of t.entries())r===0&&Kf(e,i)||(n=Gv(n,i));return n}function $R(e,t,n){if(!t?.properties.size||!n.size)return;let r=pa(n);Uv(e,{x:t.properties.size.x*r,y:t.properties.size.y*r},n.size)}function Pv(e,t,n,r,i){let o=r-n;if(i==="SCALE"&&n>0){let s=r/n;return{position:e*s,size:t*s}}return i==="MAX"?{position:e+o,size:t}:i==="CENTER"?{position:e+o/2,size:t}:i==="STRETCH"?{position:e,size:Math.max(0,t+o)}:{position:e,size:t}}function Uv(e,t,n){if(t.x===n.x&&t.y===n.y)return;let r=e.properties.stackMode&&e.properties.stackMode!=="NONE";for(let i of e.children){let o=i.properties;if(r&&o.stackPositioning!=="ABSOLUTE"||!o.size)continue;let s=o.transform??{m00:1,m01:0,m02:0,m10:0,m11:1,m12:0},a=Pv(s.m02,o.size.x,t.x,n.x,o.horizontalConstraint),l=Pv(s.m12,o.size.y,t.y,n.y,o.verticalConstraint),u={x:a.size,y:l.size};Uv(i,o.size,u),o.size=u,o.transform={...s,m02:a.position,m12:l.position}}}var jf=(e,t)=>({x:e.x*t,y:e.y*t});function zv(e,t){e.fontSize!==void 0&&(e.fontSize*=t);for(let r of["lineHeight","letterSpacing"]){let i=e[r];i?.units==="PIXELS"&&(e[r]={...i,value:i.value*t})}if(e.textData?.styleOverrideTable){e.textData=structuredClone(e.textData);for(let r of e.textData.styleOverrideTable??[])zv(r,t)}if(!e.derivedTextData)return;let n=structuredClone(e.derivedTextData);n.layoutSize&&(n.layoutSize=jf(n.layoutSize,t)),n.truncatedHeight!==void 0&&(n.truncatedHeight*=t);for(let r of n.glyphs??[])r.position=jf(r.position,t),r.fontSize*=t;for(let r of n.baselines??[])r.position=jf(r.position,t),r.width*=t,r.lineHeight*=t,r.lineAscent*=t,r.lineY!==void 0&&(r.lineY*=t);e.derivedTextData=n}var Hv=["stackPadding",...Object.values(ov)],Wv=["strokeWeight","cornerRadius","rectangleTopLeftCornerRadius","rectangleTopRightCornerRadius","rectangleBottomLeftCornerRadius","rectangleBottomRightCornerRadius"],XR=["fontSize","lineHeight","letterSpacing","textData","derivedTextData"],KR=[...Hv,...Wv,...XR,"dashPattern","effects","size","transform"];function YR(e,t){for(let n of Wv){let r=e[n];typeof r=="number"&&(e[n]=r*t)}e.dashPattern&&(e.dashPattern=e.dashPattern.map(n=>n*t)),e.effects&&(e.effects=e.effects.map(n=>({...n,offset:n.offset?{x:n.offset.x*t,y:n.offset.y*t}:n.offset,radius:typeof n.radius=="number"?n.radius*t:n.radius,spread:typeof n.spread=="number"?n.spread*t:n.spread})))}function qR(e,t){let n=pa(t);if(!Number.isFinite(n)||n<=0)throw new Error("Invalid instance uniform scale");if(n!==1){for(let r of Na(e)){r.layoutScale=(r.layoutScale??1)*n;for(let o of Object.keys(r.variableBindingScales??{}))r.variableBindingScales&&o!=="opacity"&&o!=="rotation"&&(r.variableBindingScales[o]*=n);let i=r.properties;zv(i,n),YR(i,n);for(let o of Hv){let s=i[o];typeof s=="number"&&(i[o]=s*n)}i.size&&(i.size={x:i.size.x*n,y:i.size.y*n}),i.transform&&(i.transform={...i.transform,m02:i.transform.m02*n,m12:i.transform.m12*n}),r.derivedSize&&(r.derivedSize={x:r.derivedSize.x*n,y:r.derivedSize.y*n})}for(let r of KR){let i=t[r];i!==void 0&&Object.assign(e.properties,{[r]:structuredClone(i)})}}}var JR=["fontSize","fontName","fontVariations","letterSpacing","lineHeight","textCase","textAlignHorizontal","textAlignVertical","textAutoResize","styleIdForText","fontVariantCommonLigatures","fontVariantContextualLigatures"];function ZR(e,t){if("derivedTextData"in t)return;let n=t.textData;(n!==void 0&&Object.entries(n).some(([r,i])=>!lt(i,e.textData?.[r]))||JR.some(r=>r in t&&!lt(e[r],t[r])))&&(e.derivedTextData=void 0)}function Jf(e){return{instance:(t,n={})=>$f(e,t,"INSTANCE",n),component:(t,n={})=>$f(e,t,"SYMBOL",n),page:(t,n={})=>$f(e,t,"CANVAS",n)}}function $f(e,t,n,r){let{sources:i,children:o}=e,s=new Set,a=new WeakMap,l=new WeakMap,u=w=>{let D=i.get(w.sourceId);if(D?.type==="INSTANCE")return w.properties.name;let v=D?.parentIndex?.guid,M=v?i.get(oe(v)):void 0;return M?.isStateGroup===!0?M.name:w.properties.name},c=w=>{if(!w)return[];let D=Xf(i.get(oe(w))?.overrideKey);return D?[w,D]:[w]},f=({boundary:w})=>w?.replaced.some(D=>Dv(e,D,w.path))??!1,m=(w,D)=>{if(D.count===0&&f(w))return;let v=Mv(w.owner.id,w.owner.mainComponentId,w.declaredPath,D);if(D.count!==0||!r.onUnresolvedAssignment)throw v;w.owner.unresolved.push({...v.diagnostic,assignments:structuredClone(w.assignments)})},I=(w,D)=>{let v=new Map;for(let M of D){let[L]=M.path,{count:k,topChild:B}=Fv(e,w,L);if(!B?.guid){m(M,new xa(k,L));continue}let F=oe(B.guid),U=qf(B,L),Y={...M,path:U?M.path.slice(1):M.path},W=v.get(F);W?W.push(Y):v.set(F,[Y])}return v},y=(w,D,v)=>{let M=w.symbolData?.symbolID;return D?[...M?[M]:[],...v].filter(L=>!Nt(L,D)):[]},g=(w,D,v,M,L)=>{let k=D.symbolData?.symbolID,B=y(w,k,v),F=[...c(w.symbolData?.symbolID),...c(k)],U=V=>F.some(ee=>Nt(ee,V)),Y=[{assignments:D.componentPropAssignments??[],rank:L}],W=[],Z=V=>{if(!k)throw new Error("Swap target is not an instance");Nt(k,V)||B.push(k),k=V;for(let ee of c(k))U(ee)||F.push(ee)};for(let V of M){let ee=V.path.length===0||U(V.path[0]);if(!ee||V.path.length>1){W.push(ee?{...V,path:V.path.slice(1)}:V);continue}V.swap&&Z(V.swap),V.assignments.length&&Y.push({assignments:V.assignments,rank:V.owner.rank})}return{effective:k,replaced:B,groups:Y,descendant:W}},S=(w,D,v,M)=>{let L=a.get(v),k=Object.fromEntries(Object.entries(M.props).filter(([B])=>{let F=L?.get(B);return F===void 0||F>=D}));Object.keys(k).length!==0&&(Lv(v,k),ZR(v.properties,k),Object.assign(v.properties,ro(k),Zn(v.properties,k)),"name"in k&&(v.hasOwnName=!0),w.propertyClaims.push({declaredBy:w.sourceId,path:structuredClone(M.path),properties:structuredClone(k)}))},A=(w,D)=>{let v=w;for(let[M,L]of D.entries()){let k=D.slice(M);if((l.get(v)??[]).some(B=>Dv(e,B,k)))return!0;if(!(M===0&&Kf(v,L)))try{v=Gv(v,L)}catch(B){if(!(B instanceof xa))throw B;return!1}}return!1},h=(w,D)=>{try{return Bv(w,D)}catch(v){if(!(v instanceof xa))throw v;let M=Mv(w.sourceId,w.mainComponentId,D,v);if(M.diagnostic.reason==="missing-target"&&A(w,D))return;if(!r.onUnresolvedProperty)throw M;r.onUnresolvedProperty(M.diagnostic);return}},x=(w,D)=>{if(!r.derivedBounds)return;let v=D.derivedSymbolData;for(let M of v??[]){let L=M.guidPath?.guids;if(!L?.length)continue;let k=h(w,L);!k||k===w||zR(k,M)}},N=(w,D)=>{let v=[],M=new Map,L=[],k,B=UR(w,D,(F,U)=>{if(v.push(F),U.origin==="assignment"&&U.rank!==void 0&&M.set(F.field,U.rank),F.field==="symbolData")for(let Y of U.superseded??[])Y.guidValue&&L.push(Y.guidValue);if(F.field==="slotContent"){let Y=ma(U.value);k=Y?oe(Y):void 0}});if(k&&!i.has(k)){if(!r.onMissingSlotContent)throw new Error(`Missing slot content ${k}`);r.onMissingSlotContent({slotId:ir(w)??"",slotContentId:k}),k=void 0}return{source:B,claims:v,bound:M,superseded:L,slotContent:k}},O=(w,D,v,M)=>{if(s.has(w))throw new Error(`Cyclic component expansion at ${w}`);let L=i.get(w);if(!L)throw new Error(`Missing source node ${w}`);let k=N(L,D),{source:B}=k;s.add(w);try{let F={id:w,rank:M,mainComponentId:null,unresolved:[]},U=HR(B,F),Y=[...U.structural,...v].sort((ae,ce)=>ce.owner.rank-ae.owner.rank),W=g(L,B,k.superseded,Y,M),Z;W.effective?Z=E(F,{...W,effective:W.effective},M):k.slotContent?Z=_(k.slotContent,W.descendant,M):Z=R(w,B,D,W.groups,W.descendant,M);let V=te(w,L,B,W,Z,k.claims);k.slotContent&&(V.slotContentId=k.slotContent),a.set(V,k.bound),Z.base&&W.replaced.length&&l.set(V,W.replaced),LR(V,B);let ee=Z.dangling?U.claims.filter(({path:ae})=>ae.length===1&&Kf(V,ae[0])):U.claims;se(V,Z.base,B,ee,M,!Z.dangling);for(let ae of F.unresolved)r.onUnresolvedAssignment?.({...ae,mainComponentId:V.mainComponentId});return V}finally{s.delete(w)}},E=(w,{effective:D,replaced:v,groups:M,descendant:L},k)=>{let B=oe(D);if(!i.has(B)){if(!r.onMissingComponent)throw new Error(`Missing source node ${B}`);return r.onMissingComponent({ownerId:w.id,componentId:B}),{base:null,children:[],dangling:!0}}w.mainComponentId=VR(e,B);let F=L.map(W=>v.length?{...W,boundary:{replaced:v,path:W.path}}:W),U=M.filter(W=>W.assignments.length).map(W=>({owner:{...w,rank:W.rank},declaredPath:[],path:[],assignments:W.assignments})),Y=O(oe(D),[],[...U,...F],k+1);return{base:Y,children:Y.children}},R=(w,D,v,M,L,k)=>{let B=D.type==="SYMBOL"?M.reduce((U,Y)=>GR(U,Y.assignments,Y.rank),BR(D)):v,F=I(w,L);return{base:null,children:(o.get(w)??[]).map(U=>{if(!U.guid)throw new Error("Indexed child has no GUID");let Y=oe(U.guid);return O(Y,B,F.get(Y)??[],k+1)})}},_=(w,D,v)=>{let M=I(w,D);return{base:null,children:(o.get(w)??[]).map(L=>{if(!L.guid)throw new Error("Indexed child has no GUID");let k=oe(L.guid);return O(k,[],M.get(k)??[],v+1)})}},G=w=>{let D=ma(w.varValue?.value);return!!D&&!i.has(oe(D))},H=w=>w?{mainComponentId:w.mainComponentId??w.sourceId,mainComponentOverrideKey:w.mainComponentOverrideKey??w.overrideKey,propertyClaims:structuredClone(w.propertyClaims),variableBindingScales:{...w.variableBindingScales},hasOwnName:i.get(w.sourceId)?.type==="INSTANCE"&&w.hasOwnName}:{mainComponentId:null,mainComponentOverrideKey:void 0,propertyClaims:[],variableBindingScales:{},hasOwnName:!1},te=(w,D,v,{effective:M,replaced:L,groups:k},{base:B,children:F},U)=>{let Y=D.symbolData?.symbolID,[,W]=c(Y),Z={sourceId:w,sourceComponentId:Y,sourceComponentOverrideKey:W,...H(B),bindingClaims:U,overrideKey:Xf(v.overrideKey),properties:{...B&&bt(B.properties,sv),...v,...M&&v.symbolData?{symbolData:{...v.symbolData,symbolID:M}}:{},...Zn(B?.properties??{},v)},children:F};return v.type==="INSTANCE"&&(Z.properties.componentPropAssignments=k.flatMap(V=>V.assignments).filter(V=>!G(V))),B&&L.length&&!Z.hasOwnName&&(Z.properties.name=B.defaultInstanceName??B.properties.name),Z.defaultInstanceName=u(Z),Z},se=(w,D,v,M,L,k)=>{for(let B of M){let F=h(w,B.path);F&&S(w,L,F,B)}qR(w,v),$R(w,D,v),v.type==="INSTANCE"&&v.size&&(w.properties.size=structuredClone(v.size),w.derivedSize=structuredClone(v.size)),k&&x(w,v)};if(i.get(t)?.type!==n){let w={INSTANCE:"an instance",SYMBOL:"a component",CANVAS:"a page"}[n];throw new Error(`Expected ${w} source`)}return O(t,[],[],0)}function QR(e,t){let n=On();return n.orderKey=e.properties.parentIndex?.position??null,n.fig.layout=t.source?.fig.layout??null,n.fig.uniformScaleFactor=Wr(e.properties)?.uniformScaleFactor??null,n}var eD=new Set(["childIds","source","instanceOverrides"]);function jv(e){return e instanceof Map||e instanceof Set?!0:e===null||typeof e!="object"||ArrayBuffer.isView(e)?!1:Object.values(e).some(jv)}function tD(e,t){for(let n of Object.keys(e)){if(eD.has(n))continue;let r=Reflect.get(e,n),i=Reflect.get(t,n);r===i||r===null||typeof r!="object"||jv(r)||!lt(r,i)||Reflect.set(e,n,i)}}function wv(e){if(e==="DOCUMENT"||e==="VARIABLE")throw new Error(`Cannot materialize ${e} as an instance descendant`)}function Zf(e,t,n,r,i={}){let{blobs:o=[],sourceChildren:s=new Map,existingNodes:a=new Map}=i;if(!e.getNode(t))throw new Error("Missing materialization parent");let l=new Map,u=y=>{if(l.has(y))throw new Error("Repeated or cyclic instance occurrence");let g=lo(y.properties,o,"occurrence");g.nodeType==="TEXT"&&y.derivedSize&&(g.derivedLayout={width:y.derivedSize.x,height:y.derivedSize.y}),wv(g.nodeType);let S=a.get(y);if(S&&(e.getNode(S.id)!==S||S.type!==g.nodeType))throw new Error(`Invalid preallocated occurrence ${y.sourceId}`);l.set(y,g);let A=s.get(y);if(A&&e.getNode(A)?.type!==g.nodeType)throw new Error(`Invalid source child for ${y.sourceId}`);if(y.mainComponentId!==null){let h=r.get(y.mainComponentId);if(!h||e.getNode(h)?.type!=="COMPONENT")throw new Error(`Missing materialized component ${y.mainComponentId}`)}for(let h of y.children)u(h)};u(n);let c=new Map(a),f=(y,g,S)=>{if(S)for(let A of y.bindingClaims)A.origin==="assignment"&&A.field==="visible"&&Pe(S.instanceOverrides,S.id,g.id,"visible",g.visible)},m=(y,g,S)=>{let A=l.get(y);if(!A)throw new Error("Missing prepared occurrence");let{nodeType:h,...x}=A;wv(h);let N=QR(y,A),O={...x,variableAssignmentScales:wR(y),componentScale:kv(y),variableBindingScales:Hr(x.boundVariables??{},y.layoutScale??1,y.variableBindingScales),componentId:y.mainComponentId===null?s.get(y)??null:r.get(y.mainComponentId),source:N},E=a.get(y);if(E&&E.parentId!==g)throw new Error(`Preallocated occurrence has wrong parent ${y.sourceId}`);let R=E??e.createNode(h,g,O);E&&e.updateNode(E.id,O);let _=e.getNode(s.get(y)??"");if(_&&tD(R,_),c.set(y,R),E&&y!==n&&R.type==="COMPONENT")return R;f(y,R,S);let G=s.get(y);return S&&y.mainComponentId!==null&&G&&(Pe(S.instanceOverrides,S.id,R.id,"sourceComponentId",G),e.getNode(G)?.componentId!==R.componentId&&Pe(S.instanceOverrides,S.id,R.id,"componentId",R.componentId)),R.childIds=y.children.map(H=>m(H,R.id,R.type==="INSTANCE"?R:S).id),R},I=m(n,t);return iD(c),{root:I,nodes:c}}function nD(e,t,n){return e.kind==="text"?typeof t=="object"&&t!==null&&"characters"in t:e.kind==="text-style"?!!n.textStyleId:!0}function rD(e,t,n,r){if(!Array.isArray(r))return;let i=!1;for(let[o,s]of r.entries()){if(!s.colorVar?.value?.alias)continue;let a=`boundVariables/${n}/${o}/color`;Pe(e.instanceOverrides,e.id,t.id,a,t.boundVariables[`${n}/${o}/color`]??null),i=!0}i&&Pe(e.instanceOverrides,e.id,t.id,"boundVariables")}function iD(e){for(let[t,n]of e)if(n.type==="INSTANCE")for(let r of t.propertyClaims){let i=Bv(t,r.path),o=e.get(i);if(!o)throw new Error("Unmaterialized property claim target");for(let s of Object.keys(co)){if(!(s in r.properties))continue;let a=co[s];if(nD(a,r.properties[s],o)){for(let l of a.scene){let u=o[l];Pe(n.instanceOverrides,n.id,o.id,l,structuredClone(u))}a.kind==="paint"&&rD(n,o,a.scene[0],r.properties[s])}}kR(n,o,r.properties)}}function Qf(e,t,n){if(e.mainComponentId!==null){let r=n.get(e.mainComponentId);if(!r)throw new Error(`Missing component occurrence ${e.mainComponentId}`);let i=new Map(t.getChildren(r.materialized.root.id).map((s,a)=>[s.id,a])),o=new Map(r.occurrence.children.map(s=>[s.sourceId,s]));e.children=e.children.filter(s=>{let a=o.get(s.sourceId),l=a&&r.materialized.nodes.get(a);return!!l&&i.has(l.id)}).toSorted((s,a)=>{let l=o.get(s.sourceId),u=o.get(a.sourceId),c=l&&r.materialized.nodes.get(l),f=u&&r.materialized.nodes.get(u);return(c?i.get(c.id)??0:0)-(f?i.get(f.id)??0:0)})}for(let r of e.children)Qf(r,t,n)}function*$v(e,t){let n=new Map;for(let r of t.children){if(n.has(r.sourceId))throw new Error(`Ambiguous source child ${r.sourceId}`);n.set(r.sourceId,r)}for(let r of e.children){let i=n.get(r.sourceId);if(!i)throw new Error(`Missing source child ${r.sourceId}`);yield[r,i]}}function ed(e,t,n){let r=[],i=(o,s,a,l)=>{for(let[u,c]of $v(o,s)){let f=t.nodes.get(u),m=l.get(c);if(!f||!m)throw new Error(`Missing materialized correspondence for ${u.sourceId}`);r.push({owner:a,target:f,source:m}),!u.slotContentId&&u.mainComponentId===c.mainComponentId&&i(u,c,a,l)}};for(let o of Na(e)){if(o.mainComponentId===null)continue;let s=n.get(o.mainComponentId),a=t.nodes.get(o);if(!s||!a)throw new Error(`Missing component ${o.mainComponentId}`);i(o,s.occurrence,a,s.materialized.nodes)}for(let{owner:o,target:s,source:a}of r)Pe(o.instanceOverrides,o.id,s.id,"sourceComponentId",a.id),s.type==="INSTANCE"&&s.componentId!==a.componentId&&Pe(o.instanceOverrides,o.id,s.id,"componentId",s.componentId)}function td(e,t){let n=new Map,r=(s,a,l)=>{for(let[u,c]of $v(s,a)){let f=l.get(c);if(!f)throw new Error(`Unmaterialized source child ${c.sourceId}`);if(n.set(u,f.id),u.mainComponentId!==null)i(u);else if(u.slotContentId)for(let m of u.children)o(m);else r(u,c,l)}},i=s=>{if(s.mainComponentId===null)throw new Error("Expected instance occurrence");let a=t.get(s.mainComponentId);if(!a)throw new Error(`Missing component occurrence ${s.mainComponentId}`);r(s,a.occurrence,a.materialized.nodes)},o=s=>{if(s.mainComponentId!==null)i(s);else for(let a of s.children)o(a)};return o(e),n}function Xv(e,t,n,r){let i=r??new Map;if(!r)for(let o of e.getAllNodes())for(let s of o.componentPropertyDefinitions)i.set(s.id,s.type);for(let o of n){let s;o.componentPropertyDefinitions.forEach((a,l)=>{if(i.set(a.id,a.type),a.type!=="INSTANCE_SWAP")return;let u=t.get(a.defaultValue);u&&(s??(s=[...o.componentPropertyDefinitions]),s[l]={...a,defaultValue:u})}),s&&(o.componentPropertyDefinitions=s)}for(let o of n){let s;for(let a in o.componentPropertyAssignments){if(i.get(a)!=="INSTANCE_SWAP")continue;let l=t.get(o.componentPropertyAssignments[a]);l&&(s??(s={...o.componentPropertyAssignments}),s[a]=l)}s&&(o.componentPropertyAssignments=s)}}function Kv(e,t){for(let n of t){if(n.type!=="COMPONENT"||!n.parentId||n.variantPropSpecs.length===0)continue;let r=e.getNode(n.parentId);if(r?.type!=="COMPONENT_SET")continue;let i=new Map(r.componentPropertyDefinitions.map(s=>[s.id,s.name])),o={};for(let s of n.variantPropSpecs)o[i.get(s.propDefId)??s.propDefId]=s.value;e.updateNode(n.id,{componentPropertyValues:o})}}function Ca(e){let t=new Map;for(let n of e){if(!n.guid||typeof n.key!="string")continue;let r=t.get(n.key)??new Map,i=typeof n.version=="string"?n.version:"",o=oe(n.guid);if(r.has(i)&&r.get(i)!==o)throw new Error(`Ambiguous resource ${n.key} version ${i}`);r.set(i,o),t.set(n.key,r)}return n=>{if(n?.guid)return oe(n.guid);let r=n?.assetRef;if(!r)return;let i=t.get(r.key);return r.version?i?.get(r.version):i?.has("")?i.get(""):i?.size===1?i.values().next().value:void 0}}function Yv(e,t,n){let r=new Set,i=s=>{s&&r.add(oe(s))},o=s=>{i(s.value?.guidValue),i(s.varValue?.value?.symbolIdValue?.guid)};return $r(e,(s,a)=>{i(Wr(s)?.symbolID),i(a?.overriddenSymbolID);for(let l of s.componentPropDefs??[])if(l.type==="INSTANCE_SWAP"&&o({value:l.initialValue,varValue:l.varValue}),l.type==="INSTANCE_SWAP"||l.type==="SLOT")for(let u of l.preferredValues?.instanceSwapValues??[]){if(!u.key)continue;let c=t?.({assetRef:{key:u.key,version:u.version}});if(!c){if(!n)throw new Error(`Unresolved preferred component ${u.key}`);n(u.key);continue}r.add(c)}for(let l of s.componentPropAssignments??[])o(l)}),r}function qv(e){let t=new Set;return $r(e,n=>{for(let r of n.componentPropAssignments??[]){let i=ma(r.varValue?.value);i&&t.add(oe(i))}}),t}function nd(e){for(let t of e){if(t.pluginData&&t.pluginData.length>1){let n=new Map;for(let r of t.pluginData)n.set(`${r.pluginID}\0${r.key}\0${r.value}`,r);n.size<t.pluginData.length&&(t.pluginData=[...n.values()])}if(t.pluginRelaunchData&&t.pluginRelaunchData.length>1){let n=new Map;for(let r of t.pluginRelaunchData)n.set(`${r.pluginID}\0${r.command}\0${r.message}\0${r.isDeleted}`,r);n.size<t.pluginRelaunchData.length&&(t.pluginRelaunchData=[...n.values()])}}}function Jv(e){if(new TextDecoder().decode(e.slice(0,8))!=="fig-kiwi")return null;let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=t.getUint32(8,!0),r=12,i=[];for(;r<e.length&&!(r+4>e.length);){let a=t.getUint32(r,!0);if(r+=4,r+a>e.length)throw new Error(`Corrupted .fig file: chunk at offset ${r-4} declares length ${a} but only ${e.length-r} bytes remain`);i.push(e.slice(r,r+a)),r+=a}if(i.length<2)return null;let o=i[1],s;if(Pc(o))s=dy(o);else try{s=cr(o)}catch{throw new Error("Failed to decompress fig-kiwi data chunk")}return{schemaDeflated:i[0],dataRaw:s,version:n}}function Oa(e,t,n){let r=Jv(e);if(!r)throw new Error("Invalid fig-kiwi container");let i=cr(r.schemaDeflated),o=Js(new kt(i));if(t)try{let l=Cy(o,r.dataRaw);l.length>0&&t(l)}catch(l){console.warn("Failed to scan FIG page manifest; continuing with full decode:",l)}let s=Qi(o,n).decodeMessage(r.dataRaw),a=s.nodeChanges;if(!a||a.length===0)throw new Error("No nodes found in .fig file");return nd(a),{nodeChanges:a,blobs:(s.blobs??[]).map(l=>l.bytes instanceof Uint8Array?l.bytes:new Uint8Array(Object.values(l.bytes))),figKiwiVersion:r.version,figSchemaDeflated:r.schemaDeflated}}function tI(e,t){let n=[],r=t.parentId?e.getNode(t.parentId):void 0;for(;r;)r.type==="INSTANCE"&&n.push(r),r=r.parentId?e.getNode(r.parentId):void 0;return t.type==="INSTANCE"&&n.unshift(t),n}function nI(e,t){let n=[];for(let r of tI(e,t)){let i=wt(r.instanceOverrides,r.id,t.id,"sourceComponentId"),o=typeof i=="string"?i:t.componentId,s=o?e.getNode(o):void 0;s&&n.push(s)}return n}function oD(e,t){e.preserveSourceMetadataDuring(()=>{for(let n of t.nodes.values()){let r=tI(e,n),i=new Set;for(let s of r){let a=s.id===n.id?s.instanceOverrides.self:s.instanceOverrides.descendants.get(n.id);for(let l of a?.keys()??[])i.add(l)}let o={};for(let s of nI(e,n))for(let a of xs)!s.source.editedFields.includes(a)||i.has(a)||Object.assign(o,{[a]:structuredClone(s[a])});Object.keys(o).length&&e.updateNode(n.id,o)}})}var sD=new Uint8Array([137,80,78,71,13,10,26,10]);function aD(e){return sD.every((t,n)=>e[n]===t)}function lD(e){let t=e.toLowerCase();return t.endsWith(".png")||t.endsWith(".jpg")||t.endsWith(".json")}function Zv(e){let t=e["canvas.fig"]??e.canvas;if(t)return t;let n=null;for(let[r,i]of Object.entries(e))!i||lD(r)||(!n||i.byteLength>n.byteLength)&&(n=i);return n}function Qv(e){return e==="canvas.fig"||e==="canvas"}function uD(e,t,n){let r=Fc(e);if(!r)return null;let i=Oa(e,t,n),o=r.slice(2).find(aD)??null;return{...i,images:[],thumbnailPNG:o,metaJSON:null}}function od(e,t,n){let r=new Uint8Array(e),i=uD(r,t,n);if(i)return i;let o=Zv(dr(r,{filter:({name:c})=>Qv(c)})),s,a;if(o)a=Oa(o,t,n),s=dr(r,{filter:({name:c})=>!Qv(c)});else{if(s=dr(r),o=Zv(s),!o)throw new Error(`No canvas data found in .fig file. Entries: ${Object.keys(s).join(", ")}`);a=Oa(o,t,n)}let l=s["meta.json"],u=Object.entries(s).filter(([c])=>c.startsWith("images/")&&c!=="images/").map(([c,f])=>[c.slice(7),f]);return{...a,images:u,thumbnailPNG:s["thumbnail.png"]??null,metaJSON:Object.hasOwn(s,"meta.json")?new TextDecoder().decode(l):null}}function rI(e){let t={"canvas.fig":[Gc(e.schemaDeflated,e.kiwiData,e.figKiwiVersion),{level:0}],"thumbnail.png":[e.thumbnailPNG,{level:0}],"meta.json":new TextEncoder().encode(e.metaJSON)};for(let n of e.images??[])t[n.name]=[n.data,{level:0}];return fr(t)}function cD(e,t,n,r=new Map){let i=new Map;for(let o of n)o.type==="INSTANCE"&&Li(o.instanceOverrides,(s,a)=>{if(a!=="width"&&a!=="height")return;let l=s||o.id,u=i.get(l)??new Set;u.add(a),i.set(l,u)});for(let o of n){let s=Hr(o.boundVariables,r.get(o.id)??1,o.variableBindingScales);e.updateNode(o.id,{variableBindingScales:s});for(let a in o.boundVariables){if((a==="width"||a==="height")&&t.has(o.id)||i.get(o.id)?.has(a))continue;let l=o.boundVariables[a],u=e.variables.get(l);if(!u)continue;let c=e.getNodeVariableModeId(o.id,u.collectionId),f=e.resolveVariable(l,c);if(typeof f!="number")continue;let m=a==="opacity"?f:f*(s[a]??1),I=pf(a,m);I&&e.updateNode(o.id,I)}}}function fD(e,t){for(let n of t){let r=Xi(e,n);(r.fills||r.strokes)&&e.updateNode(n.id,r)}}function dD(e,t){for(let n of t){if(n.type!=="TEXT")continue;let r=n.boundVariables.text;if(!r)continue;let i=Fs(e.resolveVariableForNode(n.id,r));i===void 0||i===n.text||e.updateNode(n.id,{text:i})}}function pD(e,t){let n=e.getNode(e.rootId);if(!n||!t)return;n.source.format="fig",n.pluginData=t.pluginData?.map(i=>({pluginId:i.pluginID,key:i.key,value:i.value}))??[],n.source.fig.rawNodeFields.strokeJoin=t.strokeJoin,n.source.fig.rawNodeFields.strokeWeight=t.strokeWeight;let r=ht(t,it.enabledLibraries);for(let i of r??[])e.enabledLibraries.set(i.libraryId,i)}var mD=new Set(["VISIBLE","TEXT_DATA","OVERRIDDEN_SYMBOL_ID","SLOT_CONTENT_ID"]);function hD(e){for(let t of e.componentPropDefs??[]){let n=t.varValue?.value;t.initialValue||!n||(t.initialValue=n.symbolIdValue?.guid?{guidValue:structuredClone(n.symbolIdValue.guid)}:structuredClone(n))}}function gD(e){hD(e);let t=e.parameterConsumptionMap,n=structuredClone(e.componentPropRefs??[]);for(let r of t?.entries??[]){let i=r.variableData?.value?.propRefValue?.defId;if(r.variableData?.dataType!=="PROP_REF"||!i||!r.variableField||!mD.has(r.variableField))continue;let o={defID:structuredClone(i),componentPropNodeField:r.variableField},s=n.findIndex(a=>a.componentPropNodeField===r.variableField);s===-1?n.push(o):n[s]=o}n.length&&(e.componentPropRefs=n)}var iI=["styleIdForFill","styleIdForStrokeFill","styleIdForText","styleIdForEffect","styleIdForGrid"];function yD(e,t,n){let r=new Set;return $r(e,i=>{for(let o of[i,...i.textData?.styleOverrideTable??[]])for(let s of iI){let a=o[s];if(!a)continue;let l=a.guid?oe(a.guid):t(a);l&&n.has(l)&&r.add(l)}}),r}function vD(e,t,n){for(let r of jr(e))n(r,[...t,...r.guidPath?.guids??[]]);for(let r of e.derivedSymbolData??[])n(r,[...t,...r.guidPath?.guids??[]])}function ID(e){return(t,n,r)=>{let i=(s,a,l)=>{if(!s?.assetRef||s.guid)return;let u=e(s);if(!u){r?.({sourceId:n,field:a,key:s.assetRef.key,path:structuredClone(l)});return}s.guid=mt(u)},o=(s,a)=>{gD(s);for(let u of Et(s))af(u.variableData,c=>i(c,u.variableField??"unknown",a));for(let[u,c]of[["fillPaints",s.fillPaints],["strokePaints",s.strokePaints]])for(let f of c??[])i(f.colorVar?.value?.alias,u,a);let l=s.variableModeBySetMap;for(let u of l?.entries??[])i(u.variableSetID,"variableModeBySetMap",a);for(let u of iI)i(s[u],u,a);for(let u of s.textData?.styleOverrideTable??[])o(u,a);vD(s,a,o)};o(t,[])}}function TD(e){let t=ID(Ca(e));return(n,r)=>t(n,n.guid?oe(n.guid):"unknown",r)}function SD(e,t,n,r=()=>!1){let i=n,o=new Map,s=I=>{if(I.mainComponentId===null){I.properties.type==="SYMBOL"&&o.set(I.sourceId,I);for(let y of I.children)s(y)}};for(let I of e)s(I);let a=[],l=new Set,u=new Set,c=I=>{let y=new Set,g=I;for(;g;){if(y.has(g))throw new Error(`Cyclic source hierarchy at ${g}`);y.add(g);let S=i.get(g);if(!S)throw new Error(`Missing source ancestor ${g}`);if(S.type==="CANVAS")return g;g=or(S)}throw new Error(`Component ${I} has no source page`)},f=I=>{for(let y of Na(I))y.mainComponentId!==null&&m(y.mainComponentId),y.properties.type==="SYMBOL"&&m(y.sourceId)},m=I=>{if(l.has(I))return;if(r(I)){l.add(I);return}if(u.has(I))throw new Error(`Cyclic component dependency ${I}`);u.add(I);let y=i.get(I);if(!y?.parentIndex?.guid)throw new Error(`Missing component parent ${I}`);let g=c(I),S=o.get(I)??t(I);for(let A of S.children)f(A);a.push({sourceId:I,parentSourceId:oe(y.parentIndex.guid),pageSourceId:g,occurrence:S}),l.add(I),u.delete(I)};for(let I of e)f(I);return a}var rd=class{constructor(e,t){le(this,"source");le(this,"decode");this.source=e,this.decode=t}get size(){return this.source.size}get(e){let t=this.source.get(e);return t===void 0?void 0:this.decode(t)}has(e){return this.source.has(e)}keys(){return this.source.keys()}*values(){for(let e of this.source.values())yield this.decode(e)}*entries(){for(let[e,t]of this.source)yield[e,this.decode(t)]}forEach(e){for(let[t,n]of this.entries())e(n,t,this)}[Symbol.iterator](){return this.entries()}};function bD(e,t){if(t){for(let n of t)if(e.get(n)?.type!=="CANVAS")throw new Error(`Unknown page ${n}`)}}function ED(e,t,n,r){for(let i of t){let o=new Set([i]),s=e.get(i),a=s?or(s):void 0;for(;a!==void 0;){if(o.has(a))throw new Error(`Cyclic source hierarchy at ${a}`);if(o.add(a),n.has(a))break;if(n.add(a),s=e.get(a),!s){r.add(a);break}a=or(s)}}}function xD(e,t,n,r=i=>i){let i=Ca(e),{sources:o,children:s}=n,a=new Set(o.keys()),l=new Set,u=new Set,c=new Set,f=new Set,m=new Set,I=new Set,y=new Set,g=new Set;bD(o,t);let S=e.filter(A=>A.type==="CANVAS"&&(t?t.has(ir(A)??""):A.internalOnly!==!0)).flatMap(A=>ir(A)??[]);for(;S.length;){let A=S.pop();if(!A||l.has(A))continue;let h=o.get(A);if(!h){I.has(A)?m.add(A):y.has(A)?g.add(A):f.add(A);continue}l.add(A);let x=r(h),N=Yv(x,i,E=>c.add(E));for(let E of N)I.add(E);let O=qv(x);for(let E of O)y.add(E);S.push(...(s.get(A)??[]).flatMap(E=>ir(E)??[]),...yD(x,i,a),...N,...O)}return ED(o,l,u,f),{contentIds:l,ancestorIds:u,missingIds:f,missingComponentIds:m,missingSlotContentIds:g,externalPreferredKeys:c}}function AD(e,t){let n=e.componentPropDefs;n&&(e.componentPropDefs=n.map(r=>{if(!r.parentPropDefId)return r;let i=oe(r.parentPropDefId);for(let o of t){let s=(o.componentPropDefs??[]).filter(a=>a.id&&oe(a.id)===i);if(s.length>1)throw new Error(`Ambiguous parent property ${i}`);if(s.length===1)return{...structuredClone(s[0]),...r}}throw new Error(`Missing parent property ${i}`)}))}var ND=["guid","parentIndex","type","phase","name","internalOnly","key","version","styleType","overrideKey"];function CD(e,t){let n=od(e,void 0,{NodeChange:ND});return{figKiwiVersion:n.figKiwiVersion,figSchemaDeflated:n.figSchemaDeflated,reader:oI(RD(n.nodeChanges),t),blobs:n.blobs,images:n.images,records:n.nodeChanges}}function OD(e){let t=new Map;for(let n of e)if(n.guid&&typeof n.key=="string"){let r=oe(n.guid);t.set(n.key,r),typeof n.version=="string"&&t.set(`${n.key}@${n.version}`,r)}return t}function id(e){return e.type==="VARIABLE"||e.type==="VARIABLE_SET"}function eI(e){let t=Mc(e);if(!t)throw new Error("Record header has no archive bytes to read it whole");return nd([t]),t}function RD(e){let t=e.filter(m=>m.phase!=="REMOVED"),n=Aa(t),r=TD(t),i=OD(t),o=[];for(let m of t)r(eI(m),I=>o.push(I));let s=new Map,a=new rd(n.sources,m=>m.styleType?c(m):m),l=new Set,u=(m,I)=>{if(l.has(m))throw new Error("Cyclic component-property ancestry");l.add(m);try{let y=eI(m);r(y);let g=[];for(let A=n.sources.get(or(m)??"");A;A=n.sources.get(or(A)??""))g.push(I(A));AD(y,g);let S=A=>{mf(a,A,i);for(let h of jr(A))S(h)};return S(y),y}finally{l.delete(m)}},c=m=>{let I=s.get(m);return I||(I=u(m,c),s.set(m,I)),I};return{records:t,index:n,bindingDiagnostics:o,scope:()=>{let m=new Map,I=y=>{let g=s.get(y)??m.get(y);if(g)return g;let S=u(y,I);return m.set(y,S),S};return I},shared:c,interpreterIndex:()=>{let{sources:m,children:I}=Aa(t.filter(g=>!id(g))),y=new WeakMap;return{sources:new rd(m,c),children:new rd(I,g=>{let S=y.get(g);return S||(S=g.map(c),y.set(g,S)),S})}}}}function DD(e){let t;return{records:e,get sourceInterpreter(){return t??(t=Jf(e.interpreterIndex())),t}}}function oI(e,t){let n="sourceInterpreter"in e?e:DD(e),{records:r,index:i,bindingDiagnostics:o}=n.records,s=r,a=n.records.scope(),l=s.filter(id),u=xD(s,t,i,a);if(u.missingIds.size)throw new Error(`Missing reachable sources: ${[...u.missingIds].join(", ")}`);let c=s.filter(g=>!id(g)&&(g.type==="CANVAS"||g.guid&&(u.contentIds.has(oe(g.guid))||u.ancestorIds.has(oe(g.guid))))).map(a),f=n.sourceInterpreter,m=Jf(Aa(c)),I=s.filter(g=>g.type==="CANVAS").toSorted(Yf).map(g=>{if(!g.guid)throw new Error("Page has no GUID");return{id:oe(g.guid),name:g.name??"",position:g.parentIndex?.position??null,internalOnly:g.internalOnly===!0}}),y=new Set(I.map(g=>g.id));return{selectPages(g){return oI(n,g)},get sourceRecords(){return structuredClone(s.map(a))},get documentRecord(){let g=s.find(S=>S.type==="DOCUMENT");return structuredClone(g&&a(g))},dependencyClosure:u,pages:I,get resources(){return structuredClone(l.map(a))},bindingDiagnostics:o,readPage(g,S={}){if(!y.has(g))throw new Error(`Unknown page ${g}`);let A=m.page(g,S);return A.children=A.children.filter(h=>h.properties.isSlotContent!==!0),A},planComponents(g,S={},A){return SD(g,h=>f.component(h,S),i.sources,A)},readComponent:f.component}}function MD(e,t){let{value:n,dataType:r,resolvedDataType:i}=e.variableData;if(!n)throw new Error("Missing variable value");let o=r??i;if(o==="ALIAS"){let s=t(n.alias);if(!s)throw new Error("Unresolved variable alias");return{aliasId:s}}if(o==="COLOR"&&n.colorValue)return structuredClone(n.colorValue);if(o==="BOOLEAN"&&n.boolValue!==void 0)return n.boolValue;if(o==="STRING"&&n.textValue!==void 0)return n.textValue;if(o==="FLOAT"&&n.floatValue!==void 0)return n.floatValue;throw new Error(`Unsupported variable value ${o}`)}function PD(e,t,n){let r=e.variableDataValues?.entries??[];if(!r.length)throw new Error("Missing mode values");let i={};for(let o of r){let s=oe(o.modeID);if(!t.includes(s))throw new Error("Unknown mode");i[s]=MD(o,n)}return i}function wD(e,t,n){let r=(i,o)=>{if(!n)throw new Error(`Unsupported document resource ${i.type}: ${o}`);n(structuredClone(i))};for(let i of t){if(i.type!=="VARIABLE_SET")continue;let o=i.variableSetModes??[];if(!i.guid||o.length===0){r(i,"missing collection identity or modes");continue}let s=ha(ao(i)),a=wf(i);e.addCollection({id:oe(i.guid),name:i.name??"Variables",modes:o.map(l=>{let u=oe(l.id);return{modeId:u,name:l.name,condition:a[u],...l.sortPosition?{sortPosition:l.sortPosition}:{}}}),defaultModeId:oe(o[0].id),variableIds:[],modeAttribute:kf(i),pluginData:s.length>0?s:void 0,key:typeof i.key=="string"?i.key:void 0,version:typeof i.version=="string"?i.version:void 0})}kD(e,t,r)}function kD(e,t,n){let r=Ca(t);for(let i of t){if(i.type!=="VARIABLE")continue;let o=i.variableResolvedType,s=i.variableSetID?r(i.variableSetID):i.parentIndex?.guid&&oe(i.parentIndex.guid),a=s&&e.variableCollections.get(s);if(!i.guid||!a||!s||o!=="COLOR"&&o!=="BOOLEAN"&&o!=="STRING"&&o!=="FLOAT"){n(i,"unresolved collection, identity or type");continue}let l={};try{Object.assign(l,PD(i,a.modes.map(c=>c.modeId),r))}catch(c){n(i,c instanceof Error?c.message:"Invalid mode value");continue}let u=Lf(i);e.addVariable({id:oe(i.guid),name:i.name??"Variable",type:o,collectionId:s,valuesByMode:l,...u,...Pf(i,l)})}}function sI(e,t={}){let{reader:n,blobs:r,images:i}=CD(e,t.pageIds);return FD(n,r,{...t,images:t.images??new Map(i)})}function LD(e){let t=new Map;for(let n of e.getAllNodes())for(let r of n.componentPropertyDefinitions)t.set(r.id,r.type);return t}function _D(e,t){let n=!0,r=1,i=new Ki(()=>n?`0:${r++}`:Us());n=!1,pD(i,e.documentRecord);for(let[o,s]of t.images??[])i.images.set(o,s.slice());i.applyImportedStateDuring(()=>wD(i,e.resources,t.onUnsupportedResource),()=>`0:${r++}`);for(let o of i.getPages())i.deleteNode(o.id);return{graph:i,nextImportedId:r,sources:new Map,components:new Map,componentIds:new Map,savedSizeNodes:new Set}}function VD(e,t){e.preserveSourceMetadataDuring(()=>{for(let[n,r]of t){let i=e.getNode(n);if(!i)continue;let o=new Set(nI(e,i).flatMap(a=>a.source.editedFields)),s={};i.width!==r.width&&!o.has("width")&&(s.width=r.width),i.height!==r.height&&!o.has("height")&&(s.height=r.height),Object.keys(s).length>0&&e.updateNode(n,s)}})}function FD(e,t,n,r){for(let a of e.bindingDiagnostics){if(!n.onUnresolvedBinding)throw new Error(`Unresolved binding ${a.sourceId}: ${a.field}`);n.onUnresolvedBinding(a)}let i=e.pages.map(a=>e.readPage(a.id,n)),o=r??_D(e,n),s=e.planComponents(i,n,a=>o.components.has(a));return o.graph.applyImportedStateDuring(()=>GD(i,s,t,o,r!==void 0),()=>`0:${o.nextImportedId++}`)}function GD(e,t,n,r,i){let{graph:o,sources:s,components:a,savedSizeNodes:l,componentIds:u}=r,c=new Set(o.nodes.keys()),f=new Map,m=new Map,I=h=>{for(let[x,N]of h)x.derivedSize&&(l.add(N.id),m.set(N.id,{width:N.width,height:N.height})),x.layoutScale!==void 0&&f.set(N.id,x.layoutScale)},y=(h,x)=>{if(h.mainComponentId!==null)return;let N=s.get(h.sourceId);if(N){for(let _ of h.children)y(_,N);return}let{nodeType:O,...E}=lo(h.properties,n);if(O==="DOCUMENT"||O==="VARIABLE")throw new Error(`Unsupported scene type ${O}`);let R=o.createNode(O,x,E);s.set(h.sourceId,R.id),R.type==="COMPONENT"&&u.set(h.sourceId,R.id);for(let _ of h.children)y(_,R.id)};for(let h of e)y(h,o.rootId);for(let h of t){if(a.has(h.sourceId))continue;let x=s.get(h.parentSourceId);if(!x)throw new Error(`Unmaterialized component parent ${h.parentSourceId}`);let N=new Map,O=R=>{let _=s.get(R.sourceId),G=_?o.getNode(_):void 0;G&&N.set(R,G),R.mainComponentId===null&&R.children.forEach(O)};O(h.occurrence);let E=Zf(o,x,h.occurrence,u,{blobs:n,sourceChildren:td(h.occurrence,a),existingNodes:N});I(E.nodes),ed(h.occurrence,E,a),a.set(h.sourceId,{occurrence:h.occurrence,materialized:E}),u.set(h.sourceId,E.root.id),s.set(h.sourceId,E.root.id)}let g=new Set,S=h=>{if(h.properties.type==="SYMBOL")return;let x=s.get(h.sourceId);if(!x)throw new Error(`Missing source container ${h.sourceId}`);let N=[];for(let E of h.children){if(i&&Qf(E,o,a),E.mainComponentId!==null&&!s.has(E.sourceId)){let _=Zf(o,x,E,u,{blobs:n,sourceChildren:td(E,a)});I(_.nodes),ed(E,_,a),i&&(oD(o,_),_.root.componentId&&g.add(_.root.id)),s.set(E.sourceId,_.root.id)}else E.mainComponentId===null&&E.properties.type!=="SYMBOL"&&S(E);let R=s.get(E.sourceId);if(!R)throw new Error(`Missing assembled child ${E.sourceId}`);N.push(R)}let O=o.getNode(x);O&&(O.childIds=[...N,...O.childIds.filter(E=>!N.includes(E))])};for(let h of e)S(h);for(let h of g)o.syncInstance(h);g.size>0&&VD(o,m);for(let h of o.getAllNodes())c.has(h.id)||h.styleRuns.length===0||(h.styleRuns=gc(h.styleRuns,{variable:x=>x,style:x=>x,node:x=>s.get(x)??x}));let A=[...o.nodes.values()].filter(h=>!c.has(h.id));return r.definitionTypes??(r.definitionTypes=LD(o)),Xv(o,s,A,r.definitionTypes),o.preserveSourceMetadataDuring(()=>{Kv(o,A),cD(o,l,A,f),fD(o,A),dD(o,A)}),r}var BD=e=>e.children||e.artboard?.children||e.group?.children||e.shape?.children||[],Ra=e=>[e.id,e.guid,e.syncSourceGuid].filter(Boolean),aI=e=>e&&typeof e=="object"&&!Array.isArray(e);function sd(e,t){let n=structuredClone(e);for(let[r,i]of Object.entries(t))Object.defineProperty(n,r,{value:aI(i)&&Object.prototype.hasOwnProperty.call(n,r)&&aI(n[r])?sd(n[r],i):structuredClone(i),enumerable:!0,writable:!0,configurable:!0});return n}function lI(e,t,n){let r=sd(e,t);r.type=e.type;let i=r.state||r.meta?.ux?.state,o=e.states||e.meta?.ux?.states||[],s=a=>!a||["default","default state","main","\u9ED8\u8BA4\u72B6\u6001"].includes(String(a.name||a).toLowerCase());if((!s(i)||(Array.isArray(o)?o:Object.values(o)).some(a=>!s(a)))&&n.add("xd-component-state","\u6B64 XD \u7EC4\u4EF6\u5305\u542B\u5C1A\u672A\u6620\u5C04\u5230 Figma \u53D8\u4F53\u7684\u72B6\u6001\uFF0C\u4E0D\u80FD\u4E22\u5F03\u72B6\u6001\u540E\u5BFC\u51FA\u3002",t.name||e.name),t.overrides){let l=function(c){for(let f of Ra(c))a.set(f,c);BD(c).forEach(l)},a=new Map;l(r);for(let c of Ra(e))a.set(c,r);let u=Array.isArray(t.overrides)?t.overrides:[];Array.isArray(t.overrides)||n.add("xd-component-override","\u6B64 XD \u5B9E\u4F8B\u7684\u8986\u76D6\u5C5E\u6027\u7ED3\u6784\u5C1A\u672A\u9002\u914D\u3002",t.name);for(let c of u){let f=typeof c.target=="string"?c.target:c.target?.id,m=a.get(f),I=Object.keys(c).filter(y=>y!=="target");if(!m||I.some(y=>!["name","style","text","transform","visible","opacity","shape","meta"].includes(y))){n.add("xd-component-override","\u6B64 XD \u5B9E\u4F8B\u6709\u65E0\u6CD5\u5B9A\u4F4D\u6216\u5C1A\u672A\u652F\u6301\u7684\u8986\u76D6\u5C5E\u6027\uFF0C\u672A\u5FFD\u7565\u8BE5\u5C5E\u6027\u3002",t.name);continue}Object.assign(m,sd(m,Object.fromEntries(I.map(y=>[y,c[y]]))))}}return r}function uI(e,t,n,r){t.componentId=n.id;function i(o,s){let a=e.getChildren(o.id),l=e.getChildren(s.id),u=new Set;a.length!==l.length&&r.add("xd-component-structure","\u6B64 XD \u5B9E\u4F8B\u6539\u53D8\u4E86\u7EC4\u4EF6\u5B50\u56FE\u5C42\u7ED3\u6784\uFF0C\u5C1A\u4E0D\u80FD\u5B8C\u6574\u4FDD\u7559\u5B9E\u4F8B\u5173\u8054\u3002",t.name),a.forEach((c,f)=>{let m=c.source.xdNodeKeys||[],I=l.find(y=>!u.has(y.id)&&m.some(g=>y.source.xdNodeKeys?.includes(g)));if(!I&&a.length===l.length&&c.type===l[f]?.type&&(I=l[f]),!I||I.type!==c.type||u.has(I.id)){r.add("xd-component-structure","\u6B64 XD \u5B9E\u4F8B\u7684\u5B50\u56FE\u5C42\u65E0\u6CD5\u4E0E\u4E3B\u7EC4\u4EF6\u4E00\u4E00\u5BF9\u5E94\u3002",c.name);return}u.add(I.id),I!==l[f]&&r.add("xd-component-structure","\u6B64 XD \u5B9E\u4F8B\u8986\u76D6\u4E86\u5B50\u56FE\u5C42\u5806\u53E0\u987A\u5E8F\uFF0C\u5C1A\u4E0D\u80FD\u4FDD\u7559\u539F\u751F\u5B9E\u4F8B\u4E2D\u7684\u8BE5\u8986\u76D6\u3002",t.name),c.type==="VECTOR"&&We(c)!==We(I)&&r.add("xd-component-geometry","\u6B64 XD \u5B9E\u4F8B\u8986\u76D6\u4E86\u77E2\u91CF\u8DEF\u5F84\uFF0C\u5C1A\u4E0D\u80FD\u5728\u4E0D\u5206\u79BB\u7EC4\u4EF6\u7684\u60C5\u51B5\u4E0B\u4FDD\u7559\u6B64\u8986\u76D6\u3002",c.name),c.type==="INSTANCE"?Pe(t.instanceOverrides,t.id,c.id,"sourceComponentId",I.id):c.componentId=I.id,Rs(e,c.id,_r.filter(y=>JSON.stringify(c[y])!==JSON.stringify(I[y]))),c.type!=="INSTANCE"&&i(c,I)})}i(t,n),Rs(e,t.id,_r.filter(o=>!["name"].includes(o)&&JSON.stringify(t[o])!==JSON.stringify(n[o])))}function cI(e,t,n,r){let i=r.get(t.componentId);if(!i||n.symbolData?.symbolID?.sessionID!==i.sessionID||n.symbolData.symbolID.localID!==i.localID)return[];let o=[];function s(a){for(let l of e.getChildren(a.id))o.push(l),s(l)}return s(t),!Array.isArray(n.derivedSymbolData)||n.derivedSymbolData.length!==o.length?[]:o.some(a=>!a.componentId||!e.getNode(a.componentId))?[]:o.map(a=>a.id)}function fI(e,t,n){let r=e.exportOptions||{},i=[];(r.shouldTrim||r.includedLayerIds?.length)&&n.add("sketch-slice-options","\u6B64\u5207\u7247\u5305\u542B\u5C1A\u672A\u6620\u5C04\u7684\u900F\u660E\u88C1\u8FB9\u6216\u6307\u5B9A\u56FE\u5C42\u5BFC\u51FA\u8303\u56F4\u3002",e.name);for(let o of r.exportFormats||[]){let s={png:"PNG",jpg:"JPEG",jpeg:"JPEG",svg:"SVG",pdf:"PDF"}[String(o.fileFormat).toLowerCase()],a=["CONTENT_SCALE","CONTENT_WIDTH","CONTENT_HEIGHT"][o.visibleScaleType??0],l=a==="CONTENT_SCALE"?o.scale??1:o.absoluteSize;if(!s||!a||!Number.isFinite(l)||l<=0||o.namingScheme&&o.namingScheme!==0){n.add("sketch-slice-format","\u6B64\u5207\u7247\u7684\u683C\u5F0F\u3001\u5C3A\u5BF8\u6216\u6587\u4EF6\u540D\u524D\u7F00\u5C1A\u4E0D\u80FD\u7B49\u4EF7\u5BFC\u51FA\u5230 Figma\u3002",e.name);continue}i.push({imageType:s,constraint:{type:a,value:l},suffix:o.name||"",contentsOnly:!1,useAbsoluteBounds:!0,backgroundType:e.hasBackgroundColor?"SOLID":"TRANSPARENT"})}return{exportSettings:i,backgroundEnabled:!!e.hasBackgroundColor,backgroundColor:t(e.backgroundColor),exportBackgroundDisabled:!e.hasBackgroundColor,sketch:structuredClone({exportOptions:r,hasBackgroundColor:e.hasBackgroundColor,backgroundColor:e.backgroundColor})}}function dI(e,t){if(!t.source.nativeSlice)return;let{sketch:n,...r}=t.source.nativeSlice;Object.assign(e,structuredClone(r),{type:"SLICE"}),delete e.fillPaints,delete e.strokePaints,delete e.effects,delete e.resizeToFit,n&&(e.pluginData=[...(e.pluginData||[]).filter(i=>i.pluginID!=="orbit-workbench"||i.key!=="sketch-slice"),{pluginID:"orbit-workbench",key:"sketch-slice",value:JSON.stringify(n)}])}function pI(e,t){if(e.type!=="SLICE"||!t)return;t.type="FRAME",t.fills=[],t.strokes=[],t.effects=[],t.clipsContent=!1;let n={exportSettings:e.exportSettings||[],backgroundEnabled:!!e.backgroundEnabled,backgroundColor:e.backgroundColor,exportBackgroundDisabled:e.exportBackgroundDisabled!==!1},r=e.pluginData?.find(i=>i.pluginID==="orbit-workbench"&&i.key==="sketch-slice");if(r)try{n.sketch=JSON.parse(r.value)}catch{}t.source.nativeSlice=n}async function mI(e,t){e[0]===80&&e[1]===75&&Xr(e);let n=e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength),r=od(n);if(r.nodeChanges.length>_f)throw new Error("\u56FE\u5C42\u8D85\u8FC7 50,000 \u4E2A\uFF0C\u8BF7\u62C6\u5206 Figma \u6587\u4EF6\u3002");let{graph:i}=sI(n,{pageIds:new Set(r.nodeChanges.filter(s=>s.type==="CANVAS"&&s.guid).map(s=>`${s.guid.sessionID}:${s.guid.localID}`)),onUnsupportedResource:()=>t.add("fig-resource","\u90E8\u5206 Figma \u4E13\u5C5E\u8D44\u6E90\u6CA1\u6709\u5BF9\u5E94\u7684\u76EE\u6807\u683C\u5F0F\u3002"),onUnsupportedVariableExpression:()=>t.add("variable","\u53D8\u91CF\u8868\u8FBE\u5F0F\u6309\u5F53\u524D\u5916\u89C2\u8F6C\u6362\u3002"),onUnresolvedBinding:()=>t.add("binding","\u672A\u80FD\u89E3\u6790\u7684\u53D8\u91CF\u7ED1\u5B9A\u6309\u4FDD\u5B58\u503C\u8F6C\u6362\u3002")});for(let s of i.nodes.values()){s.maskType==="OUTLINE"&&(s.maskType="VECTOR");for(let a of s.effects)a.type==="FOREGROUND_BLUR"&&(a.type="LAYER_BLUR")}let o=new Map([...i.nodes.values()].map(s=>[s.source.id,s]));for(let s of r.nodeChanges){let a=s.guid&&o.get(`${s.guid.sessionID}:${s.guid.localID}`);pI(s,a),a?.type==="TEXT"&&s.fontName?.postscript&&(a.fontPostscript=s.fontName.postscript);let l=a?.pluginData.find(u=>u.pluginId==="orbit-workbench"&&u.key==="inactive-strokes");if(l)try{let u=JSON.parse(l.value);if(Array.isArray(u))for(let c of u){let f=a.strokes[c.index];f&&!f.visible&&Number.isFinite(c.weight)&&["CENTER","INSIDE","OUTSIDE"].includes(c.align)&&Object.assign(f,{weight:c.weight,align:c.align})}}catch{}(s.prototypeInteractions?.length||s.reactions?.length)&&t.add("prototype","\u539F\u578B\u4EA4\u4E92\u6682\u4E0D\u53C2\u4E0E\u683C\u5F0F\u8F6C\u6362\u3002",s.name)}return{graph:i,thumbnail:r.thumbnailPNG||tr}}async function hI(e,t,n=tr,r){await wc();let i=new Map([[e.rootId,{sessionID:0,localID:0}]]),o=1;for(let h of e.nodes.values())h.id!==e.rootId&&i.set(h.id,{sessionID:1,localID:o++});let s=i.get(e.rootId),a=[Df(s,"srgb")],l=[],u={value:o};e.getPages(!0).forEach((h,x)=>{let N=i.get(h.id);a.push({...Mf(N,s,String.fromCharCode(33+x),h.name),internalOnly:!!h.internalOnly}),e.getChildren(h.id).forEach((O,E)=>{a.push(...Rf(O,N,E,u,e,l,{nodeIdToGuid:i}))})});let c=new Map([...i].map(([h,x])=>[`${x.sessionID}:${x.localID}`,e.getNode(h)])),f=new Set;for(let h of a){h.maskType==="VECTOR"&&(h.maskType="OUTLINE");let x=c.get(`${h.guid.sessionID}:${h.guid.localID}`);if(!x||x.id===e.rootId||x.type==="CANVAS")continue;f.add(x.id);let N=At(x);h.transform={m00:N.a,m01:N.c,m02:N.tx,m10:N.b,m11:N.d,m12:N.ty},h.fontName&&x.fontPostscript&&(h.fontName.postscript=x.fontPostscript);let O=x.strokes.find(E=>E.visible)||x.strokes[0];if(O){h.strokeWeight=O.weight,h.strokeAlign=O.align;let E=x.strokes.flatMap((R,_)=>!R.visible&&(R.weight!==O.weight||R.align!==O.align)?[{index:_,weight:R.weight,align:R.align}]:[]);h.pluginData=(h.pluginData||[]).filter(R=>R.pluginID!=="orbit-workbench"||R.key!=="inactive-strokes"),E.length&&h.pluginData.push({pluginID:"orbit-workbench",key:"inactive-strokes",value:JSON.stringify(E)})}dI(h,x)}for(let h of a){let x=c.get(`${h.guid.sessionID}:${h.guid.localID}`);if(x?.type==="INSTANCE")for(let N of cI(e,x,h,i))f.add(N)}r&&Yr(e,f,r);let m=Cf(a,e.images),I=Lc({type:"NODE_CHANGES",sessionID:0,ackID:0,nodeChanges:a,blobs:l.map(h=>({bytes:h}))}),y=n.length>24?new DataView(n.buffer,n.byteOffset,n.byteLength):null,g=y?.getUint32(16)||1,S=y?.getUint32(20)||1,A=JSON.stringify({client_meta:{background_color:{r:1,g:1,b:1,a:1},thumbnail_size:{width:g,height:S},render_coordinates:{x:0,y:0,width:g,height:S}},file_name:t,developer_related_links:[],exported_at:new Date().toISOString()});return rI({schemaDeflated:ai(kc()),kiwiData:I,thumbnailPNG:n,images:Of(e.images,m),metaJSON:A})}var UD={m00:1,m01:0,m02:0,m10:0,m11:1,m12:0};function ad(e){let t=e.m00*e.m11-e.m01*e.m10;if(Math.abs(t)<1e-12)return UD;let n=e.m11/t,r=-e.m01/t,i=-e.m10/t,o=e.m00/t;return{m00:n,m01:r,m02:-(n*e.m02+r*e.m12),m10:i,m11:o,m12:-(i*e.m02+o*e.m12)}}function zD(e,t){return{x:e.m00*t.x+e.m01*t.y+e.m02,y:e.m10*t.x+e.m11*t.y+e.m12}}function dn(e,t){return zD(ad(e),t)}function HD(e,t,n){return ad({m00:t.x-e.x,m01:n.x,m02:e.x-n.x/2,m10:t.y-e.y,m11:n.y,m12:e.y-n.y/2})}function Da(e,t,n=1,r=1,i=r/n){let o={x:t.x-e.x,y:t.y-e.y};return HD(e,t,{x:-o.y*r*i/n,y:o.x*n*i/r})}function Ma(e,t,n){let r={x:2*(t.x-e.x),y:2*(t.y-e.y)},i={x:2*(n.x-e.x),y:2*(n.y-e.y)};return ad({m00:r.x,m01:i.x,m02:e.x-(r.x+i.x)/2,m10:r.y,m11:i.y,m12:e.y-(r.y+i.y)/2})}var SI=ur(mr(),1);var vI=ur(gI(),1);var yI=()=>({locateFile:e=>new URL(`${e}?v=1.0.0`,globalThis.location.href).href});var wa;function ka(){return wa||(wa=(0,vI.default)(yI()).catch(e=>{throw wa=null,e})),wa}async function II(e){let t=await ka(),n=t.FromSVGString(e);if(!n)throw new Error("\u65E0\u6CD5\u8BFB\u53D6\u5B57\u5F62\u8F6E\u5ED3\u3002");try{let r=n.computeTightBounds();return{x:r.fLeft,y:r.fTop,width:r.fRight-r.fLeft,height:r.fBottom-r.fTop}}finally{n.delete()}}function cd(e){if(e.type==="ELLIPSE")return`M${e.width/2} 0 A${e.width/2} ${e.height/2} 0 1 1 ${e.width/2} ${e.height} A${e.width/2} ${e.height/2} 0 1 1 ${e.width/2} 0 Z`;if(e.type==="LINE")return`M0 0 L${e.width} ${e.height}`;if(!["RECTANGLE","ROUNDED_RECTANGLE"].includes(e.type))return We(e);let t=e.width,n=e.height,[r,i,o,s]=(e.independentCorners?[e.topLeftRadius,e.topRightRadius,e.bottomRightRadius,e.bottomLeftRadius]:Array(4).fill(e.cornerRadius)).map(l=>Math.max(0,Math.min(l,t/2,n/2))),a=(l,u,c)=>l?`A${l} ${l} 0 0 1 ${u} ${c}`:`L${u} ${c}`;return`M${r} 0 L${t-i} 0 ${a(i,t,i)} L${t} ${n-o} ${a(o,t-o,n)} L${s} ${n} ${a(s,0,n-s)} L0 ${r} ${a(r,r,0)} Z`}function WD(e,t){let n=[],r,i,o;for(let u of fn(t.toSVGString())){let c={x:u.x,y:u.y};u.type==="M"?(r=i=c,o=[],n.push(o)):u.type==="Z"?((r.x!==i.x||r.y!==i.y)&&o.push({type:"L",from:r,to:i}),r=i):(o.push({...u,from:r,to:c}),r=c)}if(n.length>512)throw new Error("\u8499\u7248\u8F6E\u5ED3\u8FC7\u4E8E\u590D\u6742\u3002");let s=(u,c=!1)=>{if(!u.length)return"";let f=c?u.at(-1).to:u[0].from;return`M${f.x} ${f.y} `+(c?[...u].reverse():u).map(m=>{let I=c?m.from:m.to;return m.type==="C"?`C${c?m.x2:m.x1} ${c?m.y2:m.y1} ${c?m.x1:m.x2} ${c?m.y1:m.y2} ${I.x} ${I.y}`:m.type==="Q"?`Q${m.x1} ${m.y1} ${I.x} ${I.y}`:`L${I.x} ${I.y}`}).join(" ")+" Z"},a=u=>u.reduce((c,f)=>{let m=g=>{let S=f.from[g],A=f.to[g],h=f[g+"1"],x=f[g+"2"];return f.type==="C"?[S,3*(h-S),3*(S-2*h+x),-S+3*h-3*x+A]:f.type==="Q"?[S,2*(h-S),S-2*h+A]:[S,A-S]},I=m("x"),y=m("y");for(let g=0;g<I.length;g++)for(let S=1;S<y.length;S++)c+=(I[g]*S*y[S]-y[g]*S*I[S])/(g+S);return c},0),l=n.map(u=>e.FromSVGString(s(u)));try{let u=l.map(c=>c.computeTightBounds());return n.map((c,f)=>{let m=0;for(let I=0;I<l.length;I++){if(I===f)continue;let y=u[f],g=u[I];if(g.fLeft>y.fLeft||g.fTop>y.fTop||g.fRight<y.fRight||g.fBottom<y.fBottom)continue;let S=e.MakeFromOp(l[f],l[I],e.PathOp.DIFFERENCE);if(!S)throw new Error("\u65E0\u6CD5\u786E\u5B9A\u8499\u7248\u5B54\u6D1E\u65B9\u5411\u3002");try{S.toCmds().length||m++}finally{S.delete()}}return s(c,a(c)>0!=(m%2===0))}).join(" ")}finally{l.forEach(u=>u?.delete())}}async function TI(e){let t=await ka(),n=t.NewPath();try{for(let{node:r,stroke:i,matrix:o,include:s}of e){let a=t.FromSVGString(cd(r));if(!a)throw new Error("\u65E0\u6CD5\u8BFB\u53D6\u8499\u7248\u7684\u77E2\u91CF\u8F6E\u5ED3\u3002");let l;try{if(a.setFillType(r.fillGeometry[0]?.windingRule==="EVENODD"?t.FillType.EVENODD:t.FillType.WINDING),l=a.copy(),i){if(i.weight<=0)continue;let u={NONE:t.StrokeCap.BUTT,ROUND:t.StrokeCap.ROUND,SQUARE:t.StrokeCap.SQUARE}[i.cap||r.strokeCap],c={MITER:t.StrokeJoin.MITER,ROUND:t.StrokeJoin.ROUND,BEVEL:t.StrokeJoin.BEVEL}[i.join||r.strokeJoin];if(!l.stroke({width:i.weight*(i.align==="CENTER"?1:2),cap:u,join:c,miter_limit:4}))throw new Error("\u65E0\u6CD5\u8BA1\u7B97\u8499\u7248\u63CF\u8FB9\u8F6E\u5ED3\u3002");if(i.align!=="CENTER"&&!l.op(a,i.align==="INSIDE"?t.PathOp.INTERSECT:t.PathOp.DIFFERENCE))throw new Error("\u65E0\u6CD5\u8BA1\u7B97\u8499\u7248\u63CF\u8FB9\u5BF9\u9F50\u3002")}if(l.transform(o.a,o.c,o.tx,o.b,o.d,o.ty,0,0,1),!n.op(l,s?t.PathOp.UNION:t.PathOp.DIFFERENCE))throw new Error("\u65E0\u6CD5\u8BA1\u7B97\u8499\u7248\u7684\u77E2\u91CF\u5E03\u5C14\u8F6E\u5ED3\u3002")}finally{l?.delete(),a.delete()}}return WD(t,n)}finally{n.delete()}}function jD(e){let t=0,n,r;for(let i of fn(e)){if(i.type==="M"){n=r=i;continue}let o=i.type==="Z"?r:i,s=u=>{let c=n[u],f=o[u],m=i[u+"1"],I=i[u+"2"];return i.type==="C"?[c,3*(m-c),3*(c-2*m+I),-c+3*m-3*I+f]:i.type==="Q"?[c,2*(m-c),c-2*m+f]:[c,f-c]},a=s("x"),l=s("y");for(let u=0;u<a.length;u++)for(let c=1;c<l.length;c++)t+=(a[u]*c*l[c]-l[u]*c*a[c])/(u+c);n=o}return t}async function bI(e,t,n,r){let i=e.getChildren(t.id),o=(n.layers||[]).slice(1).map(c=>c.booleanOperation??-1);if(!i.length||i.length>256){r.add("sketch-compound","\u6B64\u590D\u5408\u8DEF\u5F84\u4E3A\u7A7A\u6216\u5B50\u8DEF\u5F84\u8FC7\u591A\uFF0C\u5C1A\u4E0D\u80FD\u5B89\u5168\u91CD\u5EFA\u3002",t.name);return}if(i.some(c=>!["VECTOR","RECTANGLE","ROUNDED_RECTANGLE","ELLIPSE","BOOLEAN_OPERATION"].includes(c.type))){r.add("sketch-compound","\u6B64\u590D\u5408\u8DEF\u5F84\u542B\u6709\u5C1A\u4E0D\u80FD\u53C2\u4E0E\u77E2\u91CF\u5E03\u5C14\u8FD0\u7B97\u7684\u5B50\u56FE\u5C42\u3002",t.name);return}let s=o.every(c=>c===-1),a=o.length&&o.every(c=>c===o[0])&&o[0]>=0&&o[0]<=3;if(!s&&!a){r.add("sketch-boolean-mixed","\u6B64\u590D\u5408\u8DEF\u5F84\u6DF7\u5408\u4E86\u5C1A\u672A\u652F\u6301\u7684\u8FD0\u7B97\u7EC4\u5408\u3002",t.name);return}let l=await ka(),u=[];try{let c=i.filter(N=>!N.visible),f=(n.windingRule??n.style?.windingRule??1)===0?"NONZERO":"EVENODD";if(c.length===i.length){t.type="BOOLEAN_OPERATION",t.booleanOperation="UNION",r.add("sketch-compound-native","\u590D\u5408\u8DEF\u5F84\u5DF2\u4FDD\u7559\u4E3A\u53EF\u7F16\u8F91\u5E03\u5C14\u56FE\u5F62\uFF1B\u5168\u90E8\u5B50\u8DEF\u5F84\u4FDD\u6301\u9690\u85CF\u3002",t.name,"info");return}for(let N of i.filter(O=>O.visible)){let O=At(N),E=cd(N);if(!E)throw new Error("\u5B50\u8DEF\u5F84\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u77E2\u91CF\u8F6E\u5ED3");let R=(0,SI.default)(E).matrix([O.a,O.b,O.c,O.d,O.tx,O.ty]).toString(),_=l.FromSVGString(R);if(!_)throw new Error("\u65E0\u6CD5\u89E3\u6790\u5B50\u8DEF\u5F84\u8F6E\u5ED3");_.setFillType((s?f:N.fillGeometry[0]?.windingRule)==="EVENODD"?l.FillType.EVENODD:l.FillType.WINDING),u.push({node:N,path:_,d:R,area:jD(R),parent:-1})}let m=a?["UNION","SUBTRACT","INTERSECT","EXCLUDE"][o[0]]:f==="EVENODD"?"EXCLUDE":"UNION",I=!1;if(s&&f==="NONZERO"&&new Set(u.map(N=>Math.sign(N.area)).filter(Boolean)).size>1){if(u.some(N=>fn(N.d).filter(O=>O.type==="M").length!==1))throw new Error("\u6DF7\u5408\u65B9\u5411\u7684\u591A\u8F6E\u5ED3\u5B50\u8DEF\u5F84\u5C1A\u672A\u9002\u914D");for(let N=0;N<u.length;N++)for(let O=N+1;O<u.length;O++){let E=l.MakeFromOp(u[N].path,u[O].path,l.PathOp.INTERSECT),R=l.MakeFromOp(u[N].path,u[O].path,l.PathOp.DIFFERENCE),_=l.MakeFromOp(u[O].path,u[N].path,l.PathOp.DIFFERENCE);try{if(!E||!R||!_)throw new Error("\u65E0\u6CD5\u6838\u5BF9\u8F6E\u5ED3\u5305\u542B\u5173\u7CFB");let G=!R.toCmds().length,H=!_.toCmds().length;if(G&&H)throw new Error("\u65B9\u5411\u76F8\u53CD\u7684\u91CD\u5408\u8F6E\u5ED3\u5C1A\u672A\u9002\u914D");let te=G?N:H?O:-1,se=G?O:N;if(te>=0){let w=u[te].parent;(w<0||Math.abs(u[se].area)<Math.abs(u[w].area))&&(u[te].parent=se)}else if(E.toCmds().length)throw new Error("\u6DF7\u5408\u65B9\u5411\u4E14\u4EA4\u53C9\u91CD\u53E0\u7684\u8F6E\u5ED3\u5C1A\u672A\u9002\u914D")}finally{E?.delete(),R?.delete(),_?.delete()}}if(u.some(N=>N.parent>=0&&Math.sign(N.area)===Math.sign(u[N.parent].area)))throw new Error("\u6DF7\u5408\u65B9\u5411\u4E2D\u7684\u540C\u5411\u5D4C\u5957\u8F6E\u5ED3\u5C1A\u672A\u9002\u914D");I=!0}let y=(N,O)=>{let E=N[0].copy();try{for(let R of N.slice(1))if(!E.op(R,{UNION:l.PathOp.UNION,SUBTRACT:l.PathOp.DIFFERENCE,INTERSECT:l.PathOp.INTERSECT,EXCLUDE:l.PathOp.XOR}[O]))throw new Error("\u65E0\u6CD5\u751F\u6210\u5E03\u5C14\u8F6E\u5ED3");return E.toSVGString()}finally{E.delete()}},g=u.map((N,O)=>({...N,children:u.flatMap((E,R)=>E.parent===O?[R]:[])})),S=N=>{let O=g[N];if(!I||!O.children.length)return O.path.copy();let E=O.children.map(S),R=O.path.copy();try{for(let _ of E)if(!R.op(_,l.PathOp.DIFFERENCE))throw new Error("\u65E0\u6CD5\u4FDD\u7559\u5B54\u6D1E\u8F6E\u5ED3");return R}catch(_){throw R.delete(),_}finally{E.forEach(_=>_.delete())}},A=I?g.flatMap((N,O)=>N.parent<0?[O]:[]):g.map((N,O)=>O),h=A.map(S),x;try{x=y(h,m)}finally{h.forEach(N=>N.delete())}if(t.type="BOOLEAN_OPERATION",t.booleanOperation=m,Object.assign(t,Kt(x,"EVENODD")),s)for(let{node:N}of u){for(let O of N.fillGeometry)O.windingRule=f;for(let O of N.vectorNetwork?.regions||[])O.windingRule=f}if(I){let N=E=>{let R=g[E];if(!R.children.length)return R.node;let _=qr(e,"BOOLEAN_OPERATION",t.id,{name:`${t.name} / \u5B54\u6D1E ${E+1}`,width:t.width,height:t.height,booleanOperation:"SUBTRACT"}),G=S(E);try{Object.assign(_,Kt(G.toSVGString(),"EVENODD"))}finally{G.delete()}e.reparentNode(R.node.id,_.id);for(let H of R.children)e.reparentNode(N(H).id,_.id);return _},O=A.map(N);for(let E of O)e.reparentNode(E.id,t.id);t.childIds=[...O,...c].map(E=>E.id)}r.add("sketch-compound-native","\u590D\u5408\u8DEF\u5F84\u5DF2\u91CD\u5EFA\u4E3A\u53EF\u7F16\u8F91\u7684\u539F\u751F\u5E03\u5C14\u56FE\u5F62\uFF0C\u4FDD\u7559\u539F\u59CB\u5B50\u8DEF\u5F84\u3001\u5B54\u6D1E\u548C\u7236\u7EA7\u6837\u5F0F\uFF0C\u4E0D\u5408\u6210\u4E3A\u56FE\u7247\u3002",t.name,"info")}catch(c){r.add("sketch-compound",`\u590D\u5408\u8DEF\u5F84\u672A\u5B8C\u6210\u9002\u914D\uFF1A${c.message}\u3002`,t.name)}finally{u.forEach(c=>c.path.delete())}}var Jr=(e={})=>Ze(e.red,e.green,e.blue,e.alpha??1),Zr=e=>({_class:"color",red:e.r,green:e.g,blue:e.b,alpha:e.a}),mo=e=>`{${e[0]}, ${e[1]}}`,EI=["NORMAL","DARKEN","MULTIPLY","COLOR_BURN","LIGHTEN","SCREEN","COLOR_DODGE","OVERLAY","SOFT_LIGHT","HARD_LIGHT","DIFFERENCE","EXCLUSION","HUE","SATURATION","COLOR","LUMINOSITY","PLUS_DARKER","PLUS_LIGHTER"],fd=e=>EI[e]||"NORMAL",dd=e=>Math.max(0,EI.indexOf(e)),xI=["UNION","SUBTRACT","INTERSECT","EXCLUDE"];function $D(e,t,n){let r=(e.points||[]).map(o=>({...o,p:er(o.point).map((s,a)=>s*(a?n:t)),from:er(o.curveFrom).map((s,a)=>s*(a?n:t)),to:er(o.curveTo).map((s,a)=>s*(a?n:t))}));if(!r.length)return"";let i=`M${r[0].p.join(" ")}`;for(let o=1;o<=r.length-(e.isClosed?0:1);o++){let s=r[o-1],a=r[o%r.length];i+=s.hasCurveFrom||a.hasCurveTo?` C${(s.hasCurveFrom?s.from:s.p).join(" ")} ${(a.hasCurveTo?a.to:a.p).join(" ")} ${a.p.join(" ")}`:` L${a.p.join(" ")}`}return i+(e.isClosed?" Z":"")}async function AI(e,t){let n=Xr(e),r=Kr(n,"document.json"),i=(r.pages||[]).map(g=>g._ref?Kr(n,`${g._ref}.json`):g);if(!i.length)throw new Error("Sketch \u6587\u4EF6\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u9875\u9762\u3002");let o=va(),s=new Map;for(let[g,S]of Object.entries(n))g.startsWith("images/")&&S.length&&s.set(g,await Ta(o,S));let a=new Map,l=[];function u(g){g.symbolID&&g._class==="symbolMaster"&&a.set(g.symbolID,g),(g.layers||[]).forEach(u)}i.forEach(u),(r.foreignSymbols||[]).forEach(g=>g.symbolMaster&&u(g.symbolMaster));function c(g,S,A,h){let x=xt(Jr(g.color),g.contextSettings?.opacity??1);if(x.blendMode=fd(g.contextSettings?.blendMode),x.visible=g.isEnabled!==!1,g.fillType===1){let N=g.gradient||{},O=er(N.from,[0,.5]),E=er(N.to,[1,.5]);x={...x,type:N.gradientType===1?"GRADIENT_RADIAL":"GRADIENT_LINEAR",gradientStops:(N.stops||[]).map(R=>({position:re(R.position),color:Jr(R.color)})),gradientTransform:N.gradientType===1?Ma({x:O[0],y:O[1]},{x:E[0],y:E[1]},{x:O[0]-(E[1]-O[1]),y:O[1]+(E[0]-O[0])}):Da({x:O[0],y:O[1]},{x:E[0],y:E[1]},S||1,A||1)}}else if(g.fillType===4){let N=s.get(g.image?._ref);N?x={...x,type:"IMAGE",imageHash:N,imageScaleMode:g.patternFillType===2?"FIT":g.patternFillType===0?"TILE":"FILL"}:t.add("missing-image","\u6587\u4EF6\u4E2D\u7684\u90E8\u5206\u56FE\u7247\u8D44\u6E90\u7F3A\u5931\u3002",h)}else g.fillType&&g.fillType!==0&&t.add("sketch-fill","\u90E8\u5206 Sketch \u4E13\u5C5E\u586B\u5145\u6309\u57FA\u7840\u989C\u8272\u8F6C\u6362\u3002",h);return x}function f(g,S,A){let h=g.style||{},x=(h.fills||[]).map(E=>c(E,S,A,g.name)),N=(h.borders||[]).map(E=>({...c(E,S,A,g.name),weight:re(E.thickness,1),align:["CENTER","INSIDE","OUTSIDE"][E.position]||"CENTER"})),O=[...(h.shadows||[]).map(E=>({...E,kind:"DROP_SHADOW"})),...(h.innerShadows||[]).map(E=>({...E,kind:"INNER_SHADOW"}))].map(E=>({type:E.kind,color:Jr({...E.color,alpha:(E.color?.alpha??1)*(E.contextSettings?.opacity??1)}),radius:re(E.blurRadius),spread:re(E.spread),offset:{x:re(E.offsetX),y:re(E.offsetY)},visible:E.isEnabled!==!1,blendMode:fd(E.contextSettings?.blendMode)}));return h.blur&&(O.push({type:h.blur.type===3?"BACKGROUND_BLUR":"LAYER_BLUR",color:Ze(),radius:re(h.blur.radius),spread:0,offset:{x:0,y:0},visible:h.blur.isEnabled!==!1}),[0,3].includes(h.blur.type??0)||t.add("sketch-blur","\u8FD0\u52A8\u6216\u7F29\u653E\u6A21\u7CCA\u76EE\u524D\u53EA\u80FD\u6309\u666E\u901A\u6A21\u7CCA\u8F6C\u6362\u3002",g.name)),{fills:x,strokes:N,effects:O,opacity:h.contextSettings?.opacity??1,blendMode:fd(h.contextSettings?.blendMode),dashPattern:h.borderOptions?.dashPattern||[],strokeCap:["NONE","ROUND","SQUARE"][h.borderOptions?.lineCapStyle]||"NONE",strokeJoin:["MITER","ROUND","BEVEL"][h.borderOptions?.lineJoinStyle]||"MITER"}}function m(g={}){let S=g.MSAttributedStringFontAttribute?.attributes||{},A=S.name||"ArialMT",h=g.paragraphStyle||{};return{fontFamily:/^Arial(?:MT|-)/.test(A)?"Arial":A.replace(/[-_](Regular|Medium|Semibold|Bold|Light|Heavy|Italic|Black).*$/i,"").replace(/^(PingFang)(SC|TC|HK)/,"$1 $2"),fontWeight:ba(A),italic:/italic|oblique/i.test(A),fontSize:re(S.size,14),fills:g.MSAttributedStringColorAttribute?[xt(Jr(g.MSAttributedStringColorAttribute))]:void 0,letterSpacing:re(g.kerning),lineHeight:h.maximumLineHeight||h.minimumLineHeight||null,textDecoration:g.underlineStyle?"UNDERLINE":g.strikethroughStyle?"STRIKETHROUGH":"NONE"}}function I(g,S,A=0,h=1,x=1,N=[]){if(A>128)throw new Error("\u56FE\u5C42\u5D4C\u5957\u8FC7\u6DF1\u3002");let O=g.frame||{},E=re(O.width)*h,R=re(O.height)*x,_={page:"CANVAS",artboard:"FRAME",slice:"FRAME",symbolMaster:"FRAME",group:"GROUP",shapeGroup:"GROUP",rectangle:"RECTANGLE",oval:"ELLIPSE",text:"TEXT",bitmap:"RECTANGLE",shapePath:"VECTOR",triangle:"VECTOR",star:"VECTOR",polygon:"VECTOR",symbolInstance:"GROUP"}[g._class];_||(_=g.layers?"GROUP":"RECTANGLE",t.add("sketch-node","\u90E8\u5206 Sketch \u56FE\u5C42\u6309\u57FA\u7840\u56FE\u5F62\u6216\u5206\u7EC4\u8F6C\u6362\u3002",g.name));let G={name:g.name||g._class,x:re(O.x)*h,y:re(O.y)*x,width:E,height:R,rotation:-re(g.rotation),flipX:!!g.isFlippedHorizontal,flipY:!!g.isFlippedVertical,visible:g.isVisible!==!1,locked:!!g.isLocked,isMask:!!g.hasClippingMask,clipsContent:g._class==="artboard",...f(g,E,R)};if(g._class==="shapeGroup"){let D=[...new Set((g.layers||[]).slice(1).map(v=>v.booleanOperation).filter(v=>v>=0))];D.length===1&&(_="BOOLEAN_OPERATION",G.booleanOperation=xI[D[0]])}if(g._class==="group"&&(G.fills=[]),g.hasBackgroundColor&&(G.fills=[xt(Jr(g.backgroundColor))]),_==="RECTANGLE"){if(G.cornerRadius=re(g.fixedRadius||g.points?.[0]?.cornerRadius)*h,g.points?.length===4){let D=g.points.map(v=>re(v.cornerRadius,re(g.fixedRadius))*h);Object.assign(G,{independentCorners:D.some(v=>v!==D[0]),topLeftRadius:D[0],topRightRadius:D[1],bottomRightRadius:D[2],bottomLeftRadius:D[3]})}if(g._class==="bitmap"){let D=s.get(g.image?._ref);D?G.fills=[{...xt(Ze(1,1,1)),type:"IMAGE",imageHash:D,imageScaleMode:"FILL"}]:t.add("missing-image","\u6587\u4EF6\u4E2D\u7684\u90E8\u5206\u56FE\u7247\u8D44\u6E90\u7F3A\u5931\u3002",g.name)}}if(_==="VECTOR"){let D=$D(g,E,R);D&&Object.assign(G,Kt(D,g.style?.windingRule===0?"NONZERO":"EVENODD"))}if(_==="TEXT"){let D=g.attributedString||{},v=g.style?.textStyle?.encodedAttributes||D.attributes?.[0]?.attributes||{},M=m(v);(!M.fills||G.fills.length)&&delete M.fills,Object.assign(G,M,{text:D.string||"",textAutoResize:g.textBehaviour===0?"WIDTH_AND_HEIGHT":g.textBehaviour===1?"HEIGHT":"NONE",textAlignHorizontal:["LEFT","RIGHT","CENTER","JUSTIFIED"][v.paragraphStyle?.alignment]||"LEFT",fontPostscript:v.MSAttributedStringFontAttribute?.attributes?.name}),G.fontSize*=x,G.letterSpacing*=h,G.lineHeight&&(G.lineHeight*=x),G.styleRuns=(D.attributes||[]).map(L=>({start:re(L.location),length:re(L.length),style:m(L.attributes)})),G.styleRuns.forEach(L=>{L.style.fontSize*=x,L.style.letterSpacing*=h,L.style.lineHeight&&(L.style.lineHeight*=x)})}let H=qr(o,_,S,G);g.do_objectID&&(H.source.sketchLayerId=g.do_objectID,H.pluginData.push({pluginId:"orbit-workbench",key:"sketch-layer-id",value:g.do_objectID})),g._class==="slice"&&(H.fills=[],H.strokes=[],H.effects=[],H.clipsContent=!1,H.source.nativeSlice=fI(g,Jr,t),t.add("sketch-slice-native","\u5207\u7247\u4FDD\u7559\u4E3A Figma \u539F\u751F\u5207\u7247\uFF0C\u6620\u5C04\u5BFC\u51FA\u683C\u5F0F\u3001\u500D\u7387\u6216\u56FA\u5B9A\u5C3A\u5BF8\u53CA\u6587\u4EF6\u540D\u540E\u7F00\uFF1B\u539F\u59CB\u5207\u7247\u8BBE\u7F6E\u540C\u65F6\u4FDD\u7559\u5907\u4EFD\u3002",g.name,"info")),g._class==="shapeGroup"&&l.push({node:H,raw:g}),(g._class==="symbolMaster"||g._class==="symbolInstance")&&t.add("sketch-symbol","Sketch \u7B26\u53F7\u8F6C\u6362\u4E3A\u53EF\u7F16\u8F91\u56FE\u5C42\uFF0C\u7B26\u53F7\u5173\u8054\u4E0D\u4FDD\u7559\u3002",g.name),g.flow?.destinationArtboardID&&t.add("prototype","\u539F\u578B\u4EA4\u4E92\u6682\u4E0D\u53C2\u4E0E\u683C\u5F0F\u8F6C\u6362\u3002",g.name);let te=g.layers||[],se=h,w=x;if(g._class==="symbolInstance"){let M=function(L){for(let k of v)k.overrideName?.startsWith(L.do_objectID+"_")&&(k.overrideName.endsWith("_stringValue")&&L.attributedString&&(L.attributedString.string=String(k.value)),k.overrideName.endsWith("_image")&&(L.image=k.value),k.overrideName.endsWith("_symbolID")&&(L.symbolID=k.value));(L.layers||[]).forEach(M)};if(N.includes(g.symbolID)){t.add("symbol-cycle","\u5FAA\u73AF\u7B26\u53F7\u5F15\u7528\u5DF2\u505C\u6B62\u5C55\u5F00\u3002",g.name);return}let D=a.get(g.symbolID);if(!D){t.add("missing-symbol","\u90E8\u5206\u7B26\u53F7\u5B9A\u4E49\u672A\u5305\u542B\u5728\u6587\u4EF6\u4E2D\uFF0C\u65E0\u6CD5\u5C55\u5F00\u3002",g.name);return}te=structuredClone(D.layers||[]);let v=g.overrideValues||[];te.forEach(M),se=E/(D.frame?.width||E||1),w=R/(D.frame?.height||R||1),N=[...N,g.symbolID]}te.forEach(D=>I(D,H.id,A+1,se,w,N))}i.forEach(g=>I(g,o.rootId));let y=Ia(o);for(let{node:g,raw:S}of l.reverse())await bI(o,g,S,t);return{graph:o,sourceStats:y,thumbnail:n["previews/preview.png"]}}function NI(e,t){return{_class:t,do_objectID:De(),booleanOperation:-1,isFixedToViewport:!1,isFlippedHorizontal:!!e.flipX,isFlippedVertical:!!e.flipY,isLocked:e.locked,isVisible:e.visible,layerListExpandedType:1,name:e.name,nameIsFixed:!0,resizingConstraint:63,resizingType:0,rotation:-e.rotation,shouldBreakMaskChain:!1,exportOptions:{_class:"exportOptions",includedLayerIds:[],layerOptions:0,shouldTrim:!1,exportFormats:[]},frame:{_class:"rect",constrainProportions:!1,height:e.height,width:e.width,x:e.x,y:e.y},clippingMaskMode:0,hasClippingMask:!!e.isMask}}function pd(e,t,n,r){let i=mo([e/(n||1),t/(r||1)]);return{_class:"curvePoint",cornerRadius:0,curveFrom:i,curveTo:i,point:i,hasCurveFrom:!1,hasCurveTo:!1,curveMode:1}}function XD(e,t){let n=fn(t),r=[],i;for(let o of n)if(o.type==="M")i={points:[pd(o.x,o.y,e.width,e.height)],isClosed:!1},r.push(i);else if(o.type==="Z")i&&(i.isClosed=!0);else if(i){let s=o;if(o.type==="Q"){let l=er(i.points.at(-1).point).map((u,c)=>u*(c?e.height:e.width));s={type:"C",x:o.x,y:o.y,x1:l[0]+2/3*(o.x1-l[0]),y1:l[1]+2/3*(o.y1-l[1]),x2:o.x+2/3*(o.x1-o.x),y2:o.y+2/3*(o.y1-o.y)}}let a=pd(s.x,s.y,e.width,e.height);s.type==="C"&&(Object.assign(i.points.at(-1),{hasCurveFrom:!0,curveMode:4,curveFrom:mo([s.x1/(e.width||1),s.y1/(e.height||1)])}),Object.assign(a,{hasCurveTo:!0,curveMode:4,curveTo:mo([s.x2/(e.width||1),s.y2/(e.height||1)])})),i.points.push(a)}return r.map(o=>({...NI({...e,x:0,y:0,rotation:0,flipX:!1,flipY:!1},"shapePath"),...o,edited:!0,pointRadiusBehaviour:1}))}function CI(e,t,n,r){let i={},o=new Set,s=new Map;for(let[y,g]of e.images){let S=`images/${y}.${Ff(g)}`;i[S]=[g,{level:0}],s.set(y,{_class:"MSJSONFileReference",_ref_class:"MSImageData",_ref:S})}function a(y,g=!1){let S=y.gradientTransform?dn(y.gradientTransform,{x:0,y:.5}):{x:0,y:.5},A=y.gradientTransform?dn(y.gradientTransform,{x:1,y:.5}):{x:1,y:.5};return{_class:g?"border":"fill",isEnabled:y.visible,fillType:y.type==="IMAGE"?4:y.type.startsWith("GRADIENT")?1:0,color:Zr(y.color),contextSettings:{_class:"graphicsContextSettings",opacity:y.opacity,blendMode:dd(y.blendMode)},gradient:{_class:"gradient",elipseLength:1,from:mo([S.x,S.y]),to:mo([A.x,A.y]),gradientType:y.type==="GRADIENT_RADIAL"?1:0,stops:(y.gradientStops||[]).map(h=>({_class:"gradientStop",color:Zr(h.color),position:h.position}))},image:s.get(y.imageHash),patternFillType:y.imageScaleMode==="FIT"?2:y.imageScaleMode==="TILE"?0:1,patternTileScale:1,noiseIndex:0,noiseIntensity:0,...g?{thickness:y.weight,position:{CENTER:0,INSIDE:1,OUTSIDE:2}[y.align]||0}:{}}}function l(y){let g=h=>({_class:h.type==="INNER_SHADOW"?"innerShadow":"shadow",isEnabled:h.visible,blurRadius:h.radius,spread:h.spread,offsetX:h.offset.x,offsetY:h.offset.y,color:Zr(h.color),contextSettings:{_class:"graphicsContextSettings",opacity:1,blendMode:dd(h.blendMode)}}),S={_class:"style",do_objectID:De(),endMarkerType:0,startMarkerType:0,miterLimit:10,windingRule:1,fills:y.fills.map(h=>a(h)),borders:y.strokes.map(h=>a(h,!0)),shadows:y.effects.filter(h=>h.type==="DROP_SHADOW").map(g),innerShadows:y.effects.filter(h=>h.type==="INNER_SHADOW").map(g),contextSettings:{_class:"graphicsContextSettings",opacity:y.opacity,blendMode:dd(y.blendMode)},borderOptions:{_class:"borderOptions",isEnabled:!0,dashPattern:y.dashPattern,lineCapStyle:{NONE:0,ROUND:1,SQUARE:2}[y.strokeCap]||0,lineJoinStyle:{MITER:0,ROUND:1,BEVEL:2}[y.strokeJoin]||0}},A=y.effects.find(h=>h.type.includes("BLUR"));return A&&(S.blur={_class:"blur",isEnabled:A.visible,type:A.type==="BACKGROUND_BLUR"?3:0,radius:A.radius,center:"{0.5, 0.5}",motionAngle:0,saturation:1}),S}let u=y=>({MSAttributedStringFontAttribute:{_class:"fontDescriptor",attributes:{name:y.fontPostscript||(y.fontFamily==="Arial"?y.fontWeight>=700?"Arial-BoldMT":"ArialMT":`${y.fontFamily.replace(/\s+/g,"")}-${Ea(y.fontWeight,y.italic).replace(/\s+/g,"")}`),size:y.fontSize}},MSAttributedStringColorAttribute:Zr(y.fills.find(g=>g.visible)?.color||Ze()),kerning:y.letterSpacing||0,paragraphStyle:{_class:"paragraphStyle",alignment:{LEFT:0,RIGHT:1,CENTER:2,JUSTIFIED:3}[y.textAlignHorizontal]||0,...y.lineHeight?{minimumLineHeight:y.lineHeight,maximumLineHeight:y.lineHeight}:{}},underlineStyle:y.textDecoration==="UNDERLINE"?1:0,strikethroughStyle:y.textDecoration==="STRIKETHROUGH"?1:0});function c(y){o.add(y.id);let g={CANVAS:"page",FRAME:"artboard",RECTANGLE:"rectangle",ROUNDED_RECTANGLE:"rectangle",ELLIPSE:"oval",TEXT:"text",LINE:"shapePath",VECTOR:"shapeGroup",STAR:"shapeGroup",POLYGON:"shapeGroup",BOOLEAN_OPERATION:"group",GROUP:"group",COMPONENT:"group",INSTANCE:"group",COMPONENT_SET:"group",SECTION:"group"}[y.type]||"group";g==="artboard"&&e.getNode(y.parentId)?.type!=="CANVAS"&&(g="group");let S={...NI(y,g),style:l(y)};if(y.source.nativeSlice)return S._class="slice",S.exportOptions=y.source.nativeSlice.sketch?.exportOptions||{...S.exportOptions,exportFormats:y.source.nativeSlice.exportSettings.map(A=>({_class:"exportFormat",fileFormat:String(A.imageType).toLowerCase().replace("jpeg","jpg"),name:A.suffix||"",namingScheme:0,visibleScaleType:["CONTENT_SCALE","CONTENT_WIDTH","CONTENT_HEIGHT"].indexOf(A.constraint?.type),scale:A.constraint?.type==="CONTENT_SCALE"?A.constraint.value:1,absoluteSize:A.constraint?.type==="CONTENT_SCALE"?0:A.constraint?.value||0}))},S.hasBackgroundColor=!!y.source.nativeSlice.backgroundEnabled,S.backgroundColor=Zr(y.source.nativeSlice.backgroundColor||Ze(1,1,1)),S;if(g==="text"){let A=y.styleRuns.length?y.styleRuns.map(h=>({_class:"stringAttribute",location:h.start,length:h.length,attributes:u({...y,...h.style})})):[{_class:"stringAttribute",location:0,length:y.text.length,attributes:u(y)}];S.attributedString={_class:"attributedString",string:y.text,attributes:A},S.style.textStyle={_class:"textStyle",encodedAttributes:u(y),verticalAlignment:{TOP:0,CENTER:1,BOTTOM:2}[y.textAlignVertical]||0},S.textBehaviour=y.textAutoResize==="WIDTH_AND_HEIGHT"?0:y.textAutoResize==="HEIGHT"?1:2,S.automaticallyDrawOnUnderlyingPath=!1,S.dontSynchroniseWithSymbol=!1,S.lineSpacingBehaviour=2,S.glyphBounds="{{0, 0}, {0, 0}}"}else if(g==="rectangle")S.fixedRadius=y.cornerRadius,S.points=[[0,0],[1,0],[1,1],[0,1]].map(([A,h],x)=>({...pd(A*y.width,h*y.height,y.width,y.height),cornerRadius:y.independentCorners?[y.topLeftRadius,y.topRightRadius,y.bottomRightRadius,y.bottomLeftRadius][x]:y.cornerRadius})),S.isClosed=!0,S.edited=!1,S.pointRadiusBehaviour=1;else if(g==="oval")S.isClosed=!0,S.edited=!1;else if(y.type==="BOOLEAN_OPERATION")S._class="shapeGroup",S.layers=e.getChildren(y.id).map((A,h)=>({...c(A),booleanOperation:h===0?-1:Math.max(0,xI.indexOf(y.booleanOperation))})),S.windingRule=1;else if(g==="shapePath"||g==="shapeGroup"){let A=y.type==="LINE"?`M0 0 L${y.width} ${y.height}`:We(y),h=XD(y,A);h.length||r.add("vector-empty","\u90E8\u5206\u77E2\u91CF\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u8F6E\u5ED3\u3002",y.name),S._class="shapeGroup",S.layers=h,S.windingRule=1}if(["group","artboard","page"].includes(g)&&y.type!=="BOOLEAN_OPERATION"){if(S.layers=e.getChildren(y.id).map(c),g==="group"&&y.fills.some(A=>A.visible)&&(S.layers.unshift(c({...y,type:"RECTANGLE",name:`${y.name} \u80CC\u666F`,x:0,y:0,rotation:0,flipX:!1,flipY:!1,strokes:[],effects:[],opacity:1})),S.style.fills=[]),S.hasClickThrough=!0,S.groupLayout={_class:"MSImmutableFreeformGroupLayout"},g==="artboard"){let A=y.fills.filter(x=>x.visible),h=A.length===1&&A[0].type==="SOLID"?A[0]:null;Object.assign(S,{hasBackgroundColor:!!h,backgroundColor:Zr(h?{...h.color,a:h.color.a*h.opacity}:Ze(1,1,1)),includeBackgroundColorInExport:!0,resizesContent:!1}),S.style.fills=[],!h&&A.length&&S.layers.unshift(c({...y,type:"RECTANGLE",name:`${y.name} \u80CC\u666F`,x:0,y:0,rotation:0,flipX:!1,flipY:!1,strokes:[],effects:[],opacity:1}))}g==="page"&&Object.assign(S,{horizontalRulerData:{_class:"rulerData",base:0,guides:[]},verticalRulerData:{_class:"rulerData",base:0,guides:[]}})}return S}let f=e.getPages(!0).map(c),m={};for(let y of f)i[`pages/${y.do_objectID}.json`]=ut(JSON.stringify(y)),m[y.do_objectID]={name:y.name,artboards:Object.fromEntries(y.layers.filter(g=>g._class==="artboard").map(g=>[g.do_objectID,{name:g.name}]))};let I={_class:"document",do_objectID:De(),assets:{_class:"assetCollection",colors:[],gradients:[],images:[],colorAssets:[],gradientAssets:[]},colorSpace:0,currentPageIndex:0,foreignLayerStyles:[],foreignSymbols:[],foreignTextStyles:[],layerStyles:{_class:"sharedStyleContainer",objects:[]},layerTextStyles:{_class:"sharedTextStyleContainer",objects:[]},pages:f.map(y=>({_class:"MSJSONFileReference",_ref_class:"MSImmutablePage",_ref:`pages/${y.do_objectID}`}))};return i["document.json"]=ut(JSON.stringify(I)),i["meta.json"]=ut(JSON.stringify({version:136,compatibilityVersion:99,app:"com.bohemiancoding.sketch3",variant:"NONAPPSTORE",appVersion:"97",build:1,pagesAndArtboards:m,fonts:[...new Set([...e.nodes.values()].filter(y=>y.type==="TEXT").map(y=>y.fontFamily))]})),i["user.json"]=ut("{}"),n&&(i["previews/preview.png"]=[n,{level:0}]),Yr(e,o,r),fr(i)}var gd=ur(mr(),1);function La(e,t){let n=new OffscreenCanvas(e,t);return{canvas:n,ctx:n.getContext("2d",{willReadFrequently:!0}),path:r=>new Path2D(r),png:async()=>new Uint8Array(await(await n.convertToBlob({type:"image/png"})).arrayBuffer())}}var OI=e=>createImageBitmap(new Blob([e]));var PI=ur(mr(),1);var RI=new Set(["RECTANGLE","ROUNDED_RECTANGLE","ELLIPSE","VECTOR"]),ho=e=>!e||["NORMAL","PASS_THROUGH"].includes(e),KD=e=>["SOLID","GRADIENT_LINEAR"].includes(e.type)&&ho(e.blendMode)&&(e.type==="SOLID"||e.gradientStops?.length>0);function _a(e,t){if(!t.isMask||t.maskType!=="ALPHA"||!RI.has(t.type)||!t.visible||t.effects.some(o=>o.visible)||!ho(t.blendMode)||po(e,t)||t.type==="VECTOR"&&!We(t)||![...t.fills,...t.strokes].every(KD)||t.dashPattern.length||t.strokes.some(o=>o.dashPattern?.length||!["CENTER","INSIDE","OUTSIDE"].includes(o.align)))return null;let n=e.getChildren(t.parentId),r=n.indexOf(t),i=[];for(let o of n.slice(r+1)){if(o.isMask)break;if(!RI.has(o.type)||e.getChildren(o.id).length||o.fills.length!==1||o.fills[0].type!=="IMAGE"||o.effects.length||o.strokes.length)return null;let s=o.fills[0],a=nr(e.images.get(s.imageHash));if(!a||a.width*a.height>16*1024*1024||!["FILL","FIT","CROP","STRETCH"].includes(s.imageScaleMode)||["CROP","STRETCH"].includes(s.imageScaleMode)&&!rr(o,s,a))return null;i.push(o)}return i.length?i:null}function Va(e){return e.type==="TEXT"&&e.textDecoration==="NONE"&&e.derivedTextGlyphs?.length>0&&!e.styleRuns.length&&e.fills.length===1&&e.fills[0].type==="GRADIENT_LINEAR"&&ho(e.fills[0].blendMode)&&e.strokes.length<=1&&e.strokes.every(t=>t.type==="SOLID"&&t.opacity===1&&ho(t.blendMode))}function Fa(e){return["RECTANGLE","ROUNDED_RECTANGLE","ELLIPSE"].includes(e.type)&&!e.cornerSmoothing&&!e.strokes.length&&e.fills.length>0&&e.effects.length===1&&e.effects.every(t=>t.type==="INNER_SHADOW"&&t.radius>=0&&t.spread>=0&&ho(t.blendMode))}function go(e){if(e.type==="VECTOR")return We(e);if(e.type==="ELLIPSE")return`M${e.width/2} 0 A${e.width/2} ${e.height/2} 0 1 1 ${e.width/2} ${e.height} A${e.width/2} ${e.height/2} 0 1 1 ${e.width/2} 0 Z`;let t=e.width,n=e.height,r=e.independentCorners?[e.topLeftRadius,e.topRightRadius,e.bottomRightRadius,e.bottomLeftRadius]:Array(4).fill(e.cornerRadius),[i,o,s,a]=r.map(u=>Math.max(0,Math.min(u,t/2,n/2))),l=(u,c,f)=>u?`A${u} ${u} 0 0 1 ${c} ${f}`:`L${c} ${f}`;return`M${i} 0 L${t-o} 0 ${l(o,t,o)} L${t} ${n-s} ${l(s,t-s,n)} L${a} ${n} ${l(a,0,n-a)} L0 ${i} ${l(i,i,0)} Z`}var DI=(e,t)=>({a:e.a*t.a+e.c*t.b,b:e.b*t.a+e.d*t.b,c:e.a*t.c+e.c*t.d,d:e.b*t.c+e.d*t.d,tx:e.a*t.tx+e.c*t.ty+e.tx,ty:e.b*t.tx+e.d*t.ty+e.ty});function YD(e){let t=e.a*e.d-e.b*e.c;if(Math.abs(t)<1e-12)throw new Error("\u56FE\u7247\u6216\u8499\u7248\u53D8\u6362\u4E0D\u53EF\u9006\u3002");return{a:e.d/t,b:-e.b/t,c:-e.c/t,d:e.a/t,tx:(e.c*e.ty-e.d*e.tx)/t,ty:(e.b*e.tx-e.a*e.ty)/t}}function qD(e,t,n){if(["CROP","STRETCH"].includes(t.imageScaleMode)||t.imageTransform&&Object.entries({m00:1,m01:0,m02:0,m10:0,m11:1,m12:0}).some(([i,o])=>Math.abs((t.imageTransform[i]??o)-o)>1e-6))return rr(e,t,n);let r=Math[t.imageScaleMode==="FIT"?"min":"max"](e.width/n.width,e.height/n.height);return{a:r,b:0,c:0,d:r,tx:(e.width-n.width*r)/2,ty:(e.height-n.height*r)/2}}function MI(e,t,n){if(t.type==="SOLID")return`rgba(255,255,255,${t.color.a})`;let r=t.gradientTransform?dn(t.gradientTransform,{x:0,y:.5}):{x:0,y:0},i=t.gradientTransform?dn(t.gradientTransform,{x:1,y:.5}):{x:1,y:0},o=e.createLinearGradient(r.x*n.width,r.y*n.height,i.x*n.width,i.y*n.height);for(let s of t.gradientStops)o.addColorStop(Math.max(0,Math.min(1,s.position)),`rgba(255,255,255,${s.color.a})`);return o}async function JD(e,t,n,r){let i=n.fills[0],o=e.images.get(i.imageHash),s=nr(o),a=DI(YD(DI(At(n),qD(n,i,s))),At(t)),l=JSON.stringify({image:i.imageHash,path:go(t),fills:t.fills,strokes:t.strokes,opacity:t.opacity,m:a});if(r.has(l))return r.get(l);let u=La(s.width,s.height),{ctx:c}=u;c.setTransform(a.a,a.b,a.c,a.d,a.tx,a.ty);let f=u.path(go(t));for(let S of t.fills.filter(A=>A.visible))c.globalAlpha=S.opacity,c.fillStyle=MI(c,S,t),c.fill(f,t.fillGeometry[0]?.windingRule==="EVENODD"?"evenodd":"nonzero");for(let S of t.strokes.filter(A=>A.visible&&A.weight>0)){if(c.save(),c.globalAlpha=S.opacity,c.strokeStyle=MI(c,S,t),c.lineWidth=S.weight*(S.align==="CENTER"?1:2),c.lineJoin=(S.join||t.strokeJoin).toLowerCase(),c.lineCap=(S.cap||t.strokeCap)==="NONE"?"butt":(S.cap||t.strokeCap).toLowerCase(),c.miterLimit=t.strokeMiterLimit||4,S.align==="INSIDE"&&c.clip(f),S.align==="OUTSIDE"){let h=u.path(`M-100000 -100000 H100000 V100000 H-100000 Z ${go(t)}`);c.clip(h,"evenodd")}c.stroke(f),c.restore()}c.resetTransform(),c.globalAlpha=1;let m=c.getImageData(0,0,s.width,s.height).data;c.clearRect(0,0,s.width,s.height);let I=await OI(o);try{c.drawImage(I,0,0)}finally{I.close?.()}let y=c.getImageData(0,0,s.width,s.height);for(let S=3;S<y.data.length;S+=4)y.data[S]=Math.round(y.data[S]*m[S]/255*t.opacity);c.putImageData(y,0,0);let g=await u.png();return r.set(l,g),g}async function ZD(e,t){let r=Math.max(1,Math.ceil(e.width*3)),i=Math.max(1,Math.ceil(e.height*3));if(r*i>16*1024*1024)throw new Error("\u9634\u5F71\u533A\u57DF\u8FC7\u5927\uFF0C\u8BF7\u7F29\u5C0F\u7D20\u6750\u540E\u91CD\u8BD5\u3002");let o=Math.ceil((t.radius*3+t.spread+Math.abs(t.offset.x)+Math.abs(t.offset.y)+2)*3);if(!Number.isFinite(o)||(r+o*2)*(i+o*2)>16*1024*1024)throw new Error("\u9634\u5F71\u6269\u5C55\u8303\u56F4\u8FC7\u5927\uFF0C\u8BF7\u51CF\u5C0F\u6A21\u7CCA\u6216\u6269\u5C55\u503C\u540E\u91CD\u8BD5\u3002");let s=La(r,i),a=La(r+o*2,i+o*2),{ctx:l}=a,u=t.spread,c={...e,width:Math.max(0,e.width-u*2),height:Math.max(0,e.height-u*2),cornerRadius:Math.max(0,e.cornerRadius-u),topLeftRadius:Math.max(0,e.topLeftRadius-u),topRightRadius:Math.max(0,e.topRightRadius-u),bottomLeftRadius:Math.max(0,e.bottomLeftRadius-u),bottomRightRadius:Math.max(0,e.bottomRightRadius-u)};l.scale(3,3),l.fillStyle="white",l.fillRect(0,0,a.canvas.width/3,a.canvas.height/3),l.globalCompositeOperation="destination-out",l.translate(o/3+u+t.offset.x,o/3+u+t.offset.y),l.fill(a.path(go(c)));let f=s.ctx;f.filter=`blur(${t.radius/2*3}px)`,f.drawImage(a.canvas,-o,-o),f.filter="none";let m=f.getImageData(0,0,r,i),I=t.color;for(let y=0;y<m.data.length;y+=4)m.data[y]=Math.round(I.r*255),m.data[y+1]=Math.round(I.g*255),m.data[y+2]=Math.round(I.b*255),m.data[y+3]=Math.round(m.data[y+3]*I.a);return f.putImageData(m,0,0),f.globalCompositeOperation="destination-in",f.scale(3,3),f.fillStyle="white",f.fill(s.path(go(e))),s.png()}async function wI(e){let t=new Map,n=new Map,r=new Map,i=new Map,o=new Map,s=new Map;async function a(l){let u=[...new Uint8Array(await crypto.subtle.digest("SHA-1",l))].map(c=>c.toString(16).padStart(2,"0")).join("");return o.set(u,l),u}for(let l of e.nodes.values()){let u=_a(e,l);if(u){t.set(l.id,u.map(c=>c.id));for(let c of u)n.set(c.id,await a(await JD(e,l,c,s)))}if(Va(l)){let c=l.derivedTextGlyphs.map(m=>(0,PI.default)(ga(m.commandsBlob)).scale(m.fontSize).rotate((m.rotation||0)*180/Math.PI).scale(m.scaleX??1,m.scaleY??1).translate(m.x,m.y).toString()).join(" "),f=c.trim()?await II(c):null;if(!f||!Number.isFinite(f.width)||!Number.isFinite(f.height)||f.width<=0||f.height<=0)throw new Error(`\u6587\u5B57\u201C${l.name}\u201D\u7684\u5B57\u5F62\u7F13\u5B58\u65E0\u6709\u6548\u8F6E\u5ED3\uFF0C\u4E0D\u80FD\u751F\u6210\u7F3A\u5931\u6587\u5B57\u7684\u7ED3\u679C\u3002`);i.set(l.id,{path:c,bounds:f})}if(l.effects.some(c=>c.spread)&&Fa(l)){let c=[];for(let f of l.effects.filter(m=>m.spread))c.push({effect:f,hash:await a(await ZD(l,f))});r.set(l.id,c)}}return{masks:t,images:n,shadows:r,texts:i,resources:o}}var QD=new Set(["text","styleRuns","width","height","fontSize","fontFamily","fontWeight","italic","lineHeight","letterSpacing","textAlignHorizontal","textAlignVertical","paragraphSpacing","paragraphIndent","textAutoResize"]),Ga=(e,t)=>Number.isFinite(e)&&Math.abs(e-t)<.01;function e2(e){let t=e.source;if(t?.format!=="fig"||t.editedFields?.some(a=>QD.has(a))||e.textPathData)return null;let n=t.fig?.rawNodeFields,r=n?.derivedTextData;if(n?.textData?.characters!==e.text||!Ga(t.fig.rawSize?.x,e.width)||!Ga(t.fig.rawSize?.y,e.height)||!r?.baselines?.length)return null;let i=[],o=0;for(let a of r.baselines){let{firstCharacter:l,endCharacter:u,position:c}=a;if(!Number.isInteger(l)||!Number.isInteger(u)||l<o||u<l||u>e.text.length||!Number.isFinite(c?.x)||!Number.isFinite(c?.y)||/[^\r\n]/.test(e.text.slice(o,l)))return null;let f=u;for(;f>l&&/[\r\n]/.test(e.text[f-1]);)f--;if(/[\r\n]/.test(e.text.slice(l,f)))return null;i.push({from:l,to:f,x:c.x,y:c.y,width:a.width}),o=u}if(/[^\r\n]/.test(e.text.slice(o)))return null;let s=[];for(let a of i){let l=s.at(-1)?.lines.at(-1);(!l||/[\r\n]/.test(e.text.slice(l.to,a.from)))&&s.push({lines:[]}),s.at(-1).lines.push(a)}return{paragraphs:s,lineHeight:r.baselines[0].lineHeight||e.lineHeight||e.fontSize*1.2,characterOffsets:r.logicalIndexToCharacterOffsetMap,origin:"fig-baselines"}}function kI(e){let t=e.source?.xdTextLayout;if(t?.text===e.text&&Ga(t.width,e.width)&&Ga(t.height,e.height))return structuredClone(t.layout);let n=e2(e);if(n)return n;let r=e.lineHeight||e.fontSize*1.2,i=0;return{paragraphs:e.text.split(`
`).map((s,a)=>{let l=i;return i+=s.length+1,{lines:[{from:l,to:l+s.length,x:0,y:e.fontSize*.8+a*(r+e.paragraphSpacing)}]}}),lineHeight:r,origin:"estimated"}}function Ba(e={}){return typeof e.value=="number"?Ze((e.value>>>16&255)/255,(e.value>>>8&255)/255,(e.value&255)/255,(e.value>>>24)/255):Ze((e.value?.r??e.r??0)/255,(e.value?.g??e.g??0)/255,(e.value?.b??e.b??0)/255,e.alpha??1)}var yo=e=>({mode:"RGB",value:{r:Math.round(e.r*255),g:Math.round(e.g*255),b:Math.round(e.b*255)},alpha:e.a}),t2=e=>({value:(Math.round(e.a*255)<<24|Math.round(e.r*255)<<16|Math.round(e.g*255)<<8|Math.round(e.b*255))>>>0}),Ua=e=>e.children||e.artboard?.children||e.group?.children||e.shape?.children||[],n2=e=>String(e||"normal").replace(/-/g,"_").toUpperCase(),r2=e=>String(e==="PASS_THROUGH"?"normal":e||"normal").toLowerCase().replace(/_/g,"-"),LI={add:"UNION",union:"UNION",subtract:"SUBTRACT",intersect:"INTERSECT",exclude:"EXCLUDE",xor:"EXCLUDE"},_I={ORIGINAL:"none",UPPER:"uppercase",LOWER:"lowercase",TITLE:"titlecase"},i2=Object.fromEntries(Object.entries(_I).map(([e,t])=>[t,e]));function md(e={},t={}){return{fontFamily:e.family||"Arial",fontWeight:ba(e.style),italic:/italic|oblique/i.test(e.style||""),fontSize:re(e.size,14),letterSpacing:re(t.letterSpacing)*re(e.size,14)/1e3,textDecoration:t.decoration?.includes("underline")?"UNDERLINE":t.decoration?.includes("line-through")?"STRIKETHROUGH":"NONE",textCase:i2[t.textTransform]||"ORIGINAL"}}function hd(e){let t=Ea(e.fontWeight,e.italic).replace(/^Regular Italic$/,"Italic"),n=e.fontFamily==="Arial"?`Arial${e.fontWeight>=700?e.italic?"-BoldItalic":"-Bold":e.italic?"-Italic":""}MT`:`${e.fontFamily.replace(/\s+/g,"")}-${t.replace(/\s+/g,"")}`;return{font:{family:e.fontFamily,style:t,postscriptName:e.fontPostscript||n,size:e.fontSize},textAttributes:{letterSpacing:e.fontSize?e.letterSpacing/e.fontSize*1e3:0,decoration:e.textDecoration==="UNDERLINE"?["underline"]:e.textDecoration==="STRIKETHROUGH"?["line-through"]:[],textTransform:_I[e.textCase]||"none"}}}function o2(e){let t=e.text.length,n=new Set([0,t]);for(let o of e.styleRuns)n.add(Math.max(0,Math.min(t,o.start))),n.add(Math.max(0,Math.min(t,o.start+o.length)));let r=[...n].sort((o,s)=>o-s),i=[];for(let o=0;o<r.length-1;o++){let s=r[o],a=r[o+1],l={...e};for(let u of e.styleRuns)u.start<=s&&u.start+u.length>=a&&(["fontFamily","fontWeight","italic"].some(c=>u.style[c]!==void 0&&u.style[c]!==l[c])&&delete l.fontPostscript,Object.assign(l,u.style));i.push({from:s,to:a,node:l})}return i}async function VI(e,t){let n=Xr(e),r=Kr(n,"manifest");if(!String(r.type||"").includes("sparkler"))throw new Error("\u4E0D\u662F\u53D7\u652F\u6301\u7684 Adobe XD \u8BBE\u8BA1\u6587\u4EF6\u3002");let i=Object.entries(n).filter(([h])=>h.endsWith("graphicContent.agc")).map(([h,x])=>({path:h,data:JSON.parse(new TextDecoder().decode(x))})),o=i.find(h=>h.path==="resources/graphics/graphicContent.agc")?.data||{},s=va(),a=s.addPage(r.name||"XD \u8BBE\u8BA1"),l=new Map;for(let[h,x]of Object.entries(n))/^resources\/[^/]+$/.test(h)&&x.length&&l.set(h.slice(10),await Ta(s,x));let u=new Map;function c(h,x=0){if(!(!h||typeof h!="object"||x>128)){if(h.type&&h.type!=="syncRef")for(let N of[h.id,h.guid,h.syncSourceGuid,h.meta?.ux?.symbolId])N&&!u.has(N)&&u.set(N,h);for(let N of Object.values(h))N&&typeof N=="object"&&c(N,x+1)}}c(o),i.forEach(h=>c(h.data));let f=new Map,m=new Set,I;function y(h,x,N){if(f.has(h))return f.get(h);if(m.has(h))return t.add("xd-symbol-cycle","\u5FAA\u73AF\u7EC4\u4EF6\u5F15\u7528\u4E0D\u80FD\u8F6C\u6362\u4E3A\u6709\u6548\u4E3B\u7EC4\u4EF6\u3002",u.get(h)?.name),null;let O=u.get(h);if(!O)return null;I||(I=s.addPage("XD \u7EC4\u4EF6\u5E93")),m.add(h);try{let E=S(O,I.id,{x:0,y:0},x+1,N,!0,!0);return E&&(E.x=f.size%6*260,E.y=Math.floor(f.size/6)*260,f.set(h,E)),E}finally{m.delete(h)}}function g(h,x,N,O){if(!h||h.type==="none")return[];let E=xt(Ba(h.color),h.opacity??1);if(E.visible=h.visible!==!1,h.type==="pattern"){let R=h.pattern||{},_=l.get(R.meta?.ux?.uid||R.uid||R.href?.replace(/^.*\//,""));if(!_)return t.add("missing-image","XD \u6587\u4EF6\u4E2D\u7684\u90E8\u5206\u56FE\u7247\u8D44\u6E90\u7F3A\u5931\u3002",x),[];E={...E,type:"IMAGE",imageHash:_,imageScaleMode:R.meta?.ux?.scaleBehavior==="fit"?"FIT":"FILL"}}else if(h.type==="gradient"){let R=h.gradient?.ref?o.resources?.gradients?.[h.gradient.ref]:h.gradient||h,_=R?.meta?.ux?.gradientResources||R||{},G=_.from||{x:h.gradient?.x1??R?.x1??h.x1??_.x1??0,y:h.gradient?.y1??R?.y1??h.y1??_.y1??0},H=_.to||{x:h.gradient?.x2??R?.x2??h.x2??_.x2??1,y:h.gradient?.y2??R?.y2??h.y2??_.y2??0},te=_.type==="radial",se=h.cx??.5,w=h.cy??.5,D=h.r??.5;E={...E,type:te?"GRADIENT_RADIAL":"GRADIENT_LINEAR",gradientStops:(_.stops||[]).map(v=>({color:Ba(v.color),position:v.offset??v.position??0})),gradientTransform:te?Ma({x:se,y:w},{x:se+D,y:w},{x:se,y:w+D}):Da(G,H,N||1,O||1)},_.type&&!["linear","linearGradient","radial"].includes(_.type)&&t.add("xd-gradient","\u90E8\u5206 XD \u6E10\u53D8\u6309\u7EBF\u6027\u6E10\u53D8\u8F6C\u6362\u3002",x),te&&(h.fx!==void 0&&h.fx!==se||h.fy!==void 0&&h.fy!==w)&&t.add("xd-gradient-focus","\u504F\u5FC3\u5F84\u5411\u6E10\u53D8\u7684\u7126\u70B9\u5C1A\u4E0D\u80FD\u7B49\u4EF7\u8F6C\u6362\u3002",x)}return[E]}function S(h,x,N={x:0,y:0},O=0,E=[],R=!1,_=!1){if(O>128)throw new Error("XD \u56FE\u5C42\u5D4C\u5957\u8FC7\u6DF1\u3002");if(h.meta?.ux?.orbitLayoutBounds)return;let G;if(h.type==="syncRef"){let q=h.ref||h.syncSourceGuid;if(E.includes(q)){t.add("xd-symbol-cycle","\u5FAA\u73AF\u7EC4\u4EF6\u5F15\u7528\u5DF2\u505C\u6B62\u5C55\u5F00\u3002");return}let ue=u.get(q);if(!ue){t.add("missing-symbol","\u90E8\u5206 XD \u7EC4\u4EF6\u5B9A\u4E49\u7F3A\u5931\uFF0C\u65E0\u6CD5\u5C55\u5F00\u3002",h.name);return}E=[...E,q];let ne=!h.ref&&!ue.meta?.ux?.symbolId&&!h.meta?.ux?.symbolId;if(!ne){if(!["group","artboard"].includes(ue.type)){t.add("xd-component-root","\u6B64 XD \u7EC4\u4EF6\u7684\u6839\u8282\u70B9\u4E0D\u662F\u5BB9\u5668\uFF0C\u5C1A\u4E0D\u80FD\u5728\u4FDD\u7559\u539F\u59CB\u5F62\u72B6\u7684\u540C\u65F6\u5EFA\u7ACB\u539F\u751F\u5B9E\u4F8B\u3002",ue.name);return}if(G=y(q,O,E),!G)return}h=lI(ue,h,t),ne?t.add("xd-shared-node","XD \u5171\u4EAB\u56FE\u5C42\u5F15\u7528\u5DF2\u8FD8\u539F\u4E3A\u539F\u7C7B\u578B\u7684\u53EF\u7F16\u8F91\u56FE\u5C42\uFF0C\u4FDD\u7559\u5F62\u72B6\u3001\u77E2\u91CF\u8DEF\u5F84\u3001\u6587\u5B57\u548C\u6837\u5F0F\uFF1B\u6B64\u5F15\u7528\u4E0D\u662F\u7EC4\u4EF6\u72B6\u6001\u3002",h.name,"info"):t.add("xd-component-native","XD \u666E\u901A\u7EC4\u4EF6\u5DF2\u6620\u5C04\u4E3A\u53EF\u7F16\u8F91\u4E3B\u7EC4\u4EF6\u4E0E\u5B9E\u4F8B\uFF0C\u4FDD\u7559\u652F\u6301\u7684\u8986\u76D6\u5C5E\u6027\uFF1B\u4E3B\u7EC4\u4EF6\u4F4D\u4E8E\u201CXD \u7EC4\u4EF6\u5E93\u201D\u3002",h.name,"info")}let H=h.shape||{},te=h.text||{},se=o.artboards?.[h.artboard?.ref||h.id]||{},w=h.type==="artboard"?"FRAME":h.type==="text"?"TEXT":h.type==="group"?"GROUP":"RECTANGLE";h.meta?.ux?.orbitStandaloneComponent&&h.meta.ux.isMaster&&(w="COMPONENT",R=!0);let D=re(H.width??se.width??h.width??h.meta?.ux?.width),v=re(H.height??se.height??h.height??h.meta?.ux?.height),M=re(H.x),L=re(H.y),k="";if(["circle","ellipse"].includes(H.type)&&(w="ELLIPSE",D=2*re(H.rx??H.r),v=2*re(H.ry??H.r),M=re(H.cx)-D/2,L=re(H.cy)-v/2),["path","compound","polygon","line"].includes(H.type)&&(w="VECTOR",k=H.path||(H.type==="line"?`M${H.x1||0} ${H.y1||0} L${H.x2||0} ${H.y2||0}`:H.points?.length?`M${H.points.map(q=>`${q.x} ${q.y}`).join(" L")} Z`:""),k)){let q=zf(k);D=q.width,v=q.height,M=q.x,L=q.y,k=(0,gd.default)(k).translate(-M,-L).toString()}let B=h.style||{},F=B.font||{};if(w==="TEXT"){let q=(te.paragraphs||[]).flatMap(Vt=>Vt.lines||[]).flat(),ue=re(F.size,14),ne=q[0]||{},Le=h.meta?.ux?.orbitTextLayout?.anchor;M=Le?-Le.x:h.meta?.ux?.orbitTextLayout?0:re(ne.x),L=Le?-Le.y:h.meta?.ux?.orbitTextLayout?0:re(ne.y)-ue*.8,D=re(te.frame?.width,Math.max(1,...String(te.rawText||"").split(`
`).map(Vt=>Vt.length*ue*.6))),v=re(te.frame?.height,Math.max(1,(te.paragraphs||[]).flatMap(Vt=>Vt.lines||[]).length)*ue*1.2)}let U={a:1,b:0,c:0,d:1,tx:0,ty:0,...h.transform};U.tx+=U.a*M+U.c*L-N.x,U.ty+=U.b*M+U.d*L-N.y;let Y={name:h.name||se.name||h.type,...Hf(U,D,v,t,h.name),fills:g(B.fill,h.name,D,v),strokes:g(B.stroke,h.name,D,v).map(q=>({...q,weight:re(B.stroke.width,1),align:String(B.stroke.align||"center").toUpperCase()})),visible:h.visible!==!1,opacity:B.opacity??h.opacity??1,blendMode:B.isolation==="auto"?"PASS_THROUGH":n2(B.blendMode),locked:!!h.meta?.ux?.locked,clipsContent:h.type==="artboard",dashPattern:B.stroke?.dash||[],strokeCap:B.stroke?.cap==="butt"?"NONE":String(B.stroke?.cap||"none").toUpperCase(),strokeJoin:String(B.stroke?.join||"miter").toUpperCase()},W=Ua(h).find(q=>q.meta?.ux?.orbitLayoutBounds)?.shape;W&&Object.assign(Y,{width:re(W.width,D),height:re(W.height,v)});let Z=h.meta?.ux?.orbitResponsivePair;if(Z&&["HORIZONTAL","VERTICAL"].includes(Z.layoutMode)&&(w="FRAME",Object.assign(Y,{layoutMode:Z.layoutMode,layoutWrap:"NO_WRAP",primaryAxisAlign:"SPACE_BETWEEN",counterAxisAlign:"CENTER",primaryAxisSizing:"FIXED",counterAxisSizing:"FIXED",width:re(W?.width??h.meta.ux.width,D),height:re(W?.height??h.meta.ux.height,v)})),H.type==="compound"&&H.children?.length&&(w="BOOLEAN_OPERATION",Y.booleanOperation=LI[String(H.operation||"add").toLowerCase()]||"UNION",LI[String(H.operation||"add").toLowerCase()]||t.add("xd-boolean","\u6B64 XD \u5E03\u5C14\u56FE\u5F62\u8FD0\u7B97\u5C1A\u4E0D\u80FD\u7B49\u4EF7\u8F6C\u6362\u3002",h.name)),h.type==="artboard"&&Object.assign(Y,{x:re(se.x),y:re(se.y),width:D,height:v}),_&&(w="COMPONENT"),G&&(w="INSTANCE"),k&&Object.assign(Y,Kt((0,gd.default)(k).scale(D?Y.width/D:1,v?Y.height/v:1).toString())),H.r!==void 0){let q=Array.isArray(H.r)?H.r.map(ue=>re(ue)):Array(4).fill(re(H.r));Object.assign(Y,{cornerRadius:q[0],independentCorners:q.some(ue=>ue!==q[0]),topLeftRadius:q[0],topRightRadius:q[1]??q[0],bottomRightRadius:q[2]??q[0],bottomLeftRadius:q[3]??q[0]})}if(w==="TEXT"){Object.assign(Y,md(F,B.textAttributes),{text:te.rawText||"",textAutoResize:"NONE",textAlignHorizontal:String(B.textAttributes?.textAlign||te.textAlign||"left").toUpperCase(),lineHeight:B.textAttributes?.lineHeight||null});let q=h.meta?.ux?.rangedStyles;if(q?.length){let ue=0;Y.styleRuns=q.map(ne=>{let Le=Math.min(re(ne.length),Math.max(0,Y.text.length-ue)),Vt={start:ue,length:Le,style:{...md({family:ne.fontFamily,style:ne.fontStyle,size:ne.fontSize},{letterSpacing:ne.charSpacing,decoration:ne.underline?["underline"]:ne.strikethrough?["line-through"]:[],textTransform:ne.textTransform}),fills:[xt(Ba(ne.fill))]}};return ue+=Le,Vt}).filter(ne=>ne.length>0)}else Y.styleRuns=(te.paragraphs||[]).flatMap(ue=>ue.lines||[]).flat().filter(ue=>ue.style&&ue.to>ue.from).map(ue=>({start:ue.from,length:ue.to-ue.from,style:{...md({...F,...ue.style.font},{...B.textAttributes,...ue.style.textAttributes}),fills:g(ue.style.fill||B.fill,h.name,D,v)}}))}Y.effects=(B.filters||B.effects||[]).flatMap(q=>{let ue=q.params?.dropShadows||q.params?.innerShadows;return(ue||[q.params||{}]).map(ne=>({type:q.type==="dropShadow"?"DROP_SHADOW":q.type==="uxdesign#innerShadow"?"INNER_SHADOW":ne.backgroundEffect?"BACKGROUND_BLUR":"LAYER_BLUR",color:Ba(ne.color),radius:ue?re(ne.r)*2:re(ne.blurAmount??ne.r??ne.blur),spread:re(ne.spread),offset:{x:re(ne.dx??ne.x),y:re(ne.dy??ne.y)},visible:q.visible!==!1}))});let V=qr(s,w,x,Y);if(V.source.xdNodeKeys=Ra(h),w==="TEXT"&&h.meta?.ux?.orbitTextLayout){let q=h.meta.ux.orbitTextLayout;Object.assign(V,{textAlignVertical:q.textAlignVertical||"TOP",textAutoResize:q.textAutoResize||"NONE",paragraphSpacing:re(q.paragraphSpacing)}),V.source.xdTextLayout={text:V.text,width:V.width,height:V.height,layout:{lineHeight:V.lineHeight,origin:q.origin,paragraphs:q.paragraphs||te.paragraphs.map(ue=>({lines:ue.lines.map(ne=>({from:ne[0]?.from||0,to:ne.at(-1)?.to||0,x:re(ne[0]?.x),y:re(ne[0]?.y)}))}))}}}["artboard","group","shape","text"].includes(h.type)||t.add("xd-node","\u90E8\u5206 XD \u4E13\u5C5E\u56FE\u5C42\u6309\u57FA\u7840\u56FE\u5F62\u8F6C\u6362\u3002",h.name),h.meta?.ux?.interactions?.length&&t.add("prototype","\u539F\u578B\u4EA4\u4E92\u6682\u4E0D\u53C2\u4E0E\u683C\u5F0F\u8F6C\u6362\u3002",h.name);let ee=h.meta?.ux?.orbitVectorMaskSource,ae=ee?Ua(h).find(q=>q.id===ee):null,ce=h.meta?.ux?.orbitVectorMaskGeometry,Ee=h.meta?.ux?.clipPathResources?.children?.[0],ke=ae&&(!ce||JSON.stringify({shape:Ee?.shape,transform:Ee?.transform})===JSON.stringify(ce)),ge=ke?ae.id:null;ae&&!ke&&t.add("xd-mask-edited","\u4F7F\u7528 XD \u4E2D\u4FEE\u6539\u540E\u7684\u77E2\u91CF\u88C1\u5207\uFF1B\u539F\u59CB\u8499\u7248\u6E90\u56FE\u5C42\u4ECD\u4FDD\u7559\uFF0C\u4E0D\u4F1A\u8986\u76D6\u5F53\u524D\u88C1\u5207\u3002",h.name,"info");let me=ge?[]:h.meta?.ux?.clipPathResources?.children||[];if(me.length){let q=me.length===1?me[0]:{type:"group",name:"\u88C1\u5207\u5F62\u72B6",group:{children:me}},ue=S(q,V.id,{x:0,y:0},O+1,E,R);ue&&(ue.isMask=!0,ue.maskType=ae&&!ke?"VECTOR":h.meta.ux.orbitMaskType||"VECTOR")}let pe=Ua(h);if(pe.forEach(q=>{let ue=ge&&q.id===ge,ne=S(ue?{...q,visible:q.meta?.ux?.orbitMaskSourceVisible!==!1}:q,V.id,h.type==="artboard"?{x:se.x||0,y:se.y||0}:H.type==="compound"?{x:M,y:L}:{x:0,y:0},O+1,E,R);ue&&ne&&(ne.isMask=!0,ne.maskType=h.meta.ux.orbitMaskType)}),["GROUP","COMPONENT","INSTANCE"].includes(w)&&pe.length){V.width=W?re(W.width):Math.max(0,...s.getChildren(V.id).map(ne=>ne.x+ne.width)),V.height=W?re(W.height):Math.max(0,...s.getChildren(V.id).map(ne=>ne.y+ne.height));let q=Math.hypot(U.a,U.b)||1,ue=Math.abs(U.a*U.d-U.b*U.c)/q;(Math.abs(q-1)>.001||Math.abs(ue-1)>.001)&&s.getChildren(V.id).forEach(ne=>Wf(s,ne,q,ue,t)),Object.assign(V,Hf(U,V.width,V.height,t,h.name))}return G&&uI(s,V,G,t),V}if(i.filter(h=>h.path.startsWith("artwork/")).forEach(h=>(h.data.children||[]).forEach(x=>{x.meta?.ux?.orbitComponentCanvas?Ua(x).forEach(N=>S(N,a.id)):S(x,a.id)})),!s.getChildren(a.id).length)throw new Error("XD \u6587\u4EF6\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u753B\u677F\u6216\u56FE\u5C42\u3002");let A=Kr(n,"interactions/interactions.json",{});return Object.entries(A).some(([h,x])=>h!=="version"&&x&&typeof x=="object"&&Object.keys(x).length)&&t.add("prototype","XD \u539F\u578B\u4EA4\u4E92\u6682\u4E0D\u53C2\u4E0E\u683C\u5F0F\u8F6C\u6362\u3002"),{graph:s,thumbnail:n["preview.png"]||n["thumbnail.png"]}}async function FI(e,t,n,r,i={}){n||(n=tr);let o={mimetype:[ut("application/vnd.adobe.sparkler.project+dcxucf"),{level:0}]},s=De(),a={},l=[],u=[],c=[],f=new Set,m=new Map,I=i.mode==="compatible"?await wI(e):{masks:new Map,images:new Map,shadows:new Map,texts:new Map,resources:new Map},y=new Map;for(let v of e.nodes.values())if(v.isMask&&(v.type==="GROUP"||v.strokes.some(M=>M.visible))){let M=Uf(e,v);if(M)try{let L=await TI(M);if(!L)throw new Error("empty mask");y.set(v.id,L)}catch{r.add("xd-mask-path","\u6B64\u8499\u7248\u7684\u77E2\u91CF\u8F6E\u5ED3\u8BA1\u7B97\u5931\u8D25\uFF0C\u672A\u5BFC\u51FA\u4E0D\u5B8C\u6574\u7ED3\u679C\u3002",v.name)}}let g=(v,M,L="primary",k={})=>({rel:L,type:M,id:De(),state:"unmodified",name:v,path:v,...k}),S=(v,M=[],L=[],k={})=>({id:De(),name:v,path:v,children:M,components:L,...k});for(let[v,M]of[...e.images,...I.resources])m.set(v,nr(M)),o[`resources/${v}`]=[M,{level:0}],u.push(g(v,M[0]===137?"image/png":M[0]===255?"image/jpeg":"application/octet-stream"));function A(v,M){if(!v||!v.visible)return{type:"none"};if(v.type==="IMAGE"){let L=m.get(v.imageHash);return L||r.add("image-dimensions","\u65E0\u6CD5\u8BFB\u53D6\u6B64\u56FE\u7247\u7684\u539F\u59CB\u5C3A\u5BF8\uFF0C\u586B\u5145\u6BD4\u4F8B\u4E0D\u80FD\u4FDD\u8BC1\u4E00\u81F4\u3002",M.name),{type:"pattern",pattern:{width:L?.width||M.width,height:L?.height||M.height,href:"",meta:{ux:{scaleBehavior:v.imageScaleMode==="FIT"?"fit":"fill",uid:v.imageHash}}},opacity:v.opacity}}if(v.type.startsWith("GRADIENT")){let L=v.gradientTransform?dn(v.gradientTransform,{x:0,y:.5}):{x:0,y:0},k=v.gradientTransform?dn(v.gradientTransform,{x:1,y:.5}):{x:1,y:0};return{type:"gradient",gradient:{meta:{ux:{gradientResources:{type:"linear",stops:(v.gradientStops||[]).map(B=>({offset:B.position,color:yo(B.color)}))}}},x1:L.x,y1:L.y,x2:k.x,y2:k.y,units:"objectBoundingBox"}}}return{type:"solid",color:yo({...v.color,a:v.color.a*v.opacity})}}function h(v){let M=v.fills.at(-1),L=v.strokes.at(-1),k=[];for(let[B,F,U]of[["DROP_SHADOW","dropShadow","dropShadows"],["INNER_SHADOW","uxdesign#innerShadow","innerShadows"]])for(let Y of[!0,!1]){let W=v.effects.filter(Z=>Z.type===B&&Z.visible!==!1===Y);W.length&&k.push({type:F,global:!0,visible:Y,params:{[U]:W.map(Z=>({color:yo(Z.color),dx:Z.offset.x,dy:Z.offset.y,r:Z.radius/2,spread:Z.spread}))}})}for(let B of v.effects.filter(F=>F.type.includes("BLUR")))k.push({type:"uxdesign#blur",global:!0,visible:B.visible,params:{blurAmount:B.radius,brightnessAmount:0,fillOpacity:0,backgroundEffect:B.type==="BACKGROUND_BLUR"}});return{opacity:v.opacity,blendMode:r2(v.blendMode),isolation:v.blendMode==="PASS_THROUGH"?"auto":"isolate",fill:A(M,v),stroke:L&&L.visible?{...A(L,v),width:L.weight,align:L.align.toLowerCase(),cap:(L.cap||v.strokeCap)==="NONE"?"butt":(L.cap||v.strokeCap).toLowerCase(),join:(L.join||v.strokeJoin).toLowerCase(),dash:L.dashPattern||v.dashPattern}:{type:"none"},filters:k}}function x(v,M,L,k){return{...v,id:De(),name:M,x:0,y:0,rotation:0,flipX:!1,flipY:!1,opacity:1,visible:!0,locked:!1,fills:L,strokes:k,effects:[],blendMode:"NORMAL"}}function N(v,M){if(v.type!=="group")return;let L={type:"shape",name:`${M.name} / \u5E03\u5C40\u5C3A\u5BF8`,id:De(),meta:{ux:{orbitLayoutBounds:!0,customConstraints:!0,constraintLeft:!0,constraintRight:!0,constraintTop:!0,constraintBottom:!0}},shape:{type:"rect",x:0,y:0,width:M.width,height:M.height},style:{fill:{type:"solid",color:yo(Ze(0,0,0,0))},stroke:{type:"none"}}};v.group.children.unshift(L)}function O(v,M){let L=De(),k=structuredClone(v),B={};k.id=De(),delete k.transform,Object.assign(k.meta.ux,{symbolId:L,width:M.width,height:M.height,componentType:"componentNoBounds"});function F(U){let Y=De();B[U.id]=Y;let W={type:"syncRef",syncSourceGuid:U.id,guid:Y};return U.group&&(W.group={children:U.group.children.map(F)}),W}v.group.children=k.group.children.map(F),Object.assign(v.meta.ux,{symbolId:L,isMaster:!0,componentType:"componentNoBounds",orbitStandaloneComponent:!0,syncMap:B}),c.push(k),r.add("xd-component-master","\u72EC\u7ACB\u7EC4\u4EF6\u5DF2\u4FDD\u7559\u4E3A XD \u539F\u751F\u4E3B\u7EC4\u4EF6\uFF0C\u53EF\u7EE7\u7EED\u7F16\u8F91\u5E76\u521B\u5EFA\u5173\u8054\u5B9E\u4F8B\u3002",M.name,"info")}function E(v,M,L,k={a:1,b:0,c:0,d:1,tx:0,ty:0},B="VECTOR"){return{type:"group",name:v,id:De(),transform:k,meta:{ux:{hasCustomName:!0,orbitMaskType:B,clipPathResources:{type:"clipPath",children:[M]}}},group:{children:L}}}function R(v,M=0,L=0){let k=[],B=k,F=M,U=L,Y;for(let W of v)if(I.masks.has(W.id)){let Z=G(W);Z.meta.ux.orbitSourceProperties={kind:"alpha-mask",maskType:W.maskType,opacity:W.opacity,fills:W.fills,strokes:W.strokes,effects:W.effects};let V={type:"group",name:`${W.name} / \u539F\u59CB\u56FE\u5C42\u5907\u4EFD\uFF08\u9690\u85CF\uFF09`,id:De(),visible:!1,group:{children:[Z]}},ee={type:"group",name:`${W.name} / \u517C\u5BB9\u900F\u660E\u8499\u7248`,id:De(),transform:{a:1,b:0,c:0,d:1,tx:F,ty:U},meta:{ux:{hasCustomName:!0,orbitCompatibleMask:!0,orbitSourceProperties:Z.meta.ux.orbitSourceProperties}},group:{children:[V]}};B.push(ee),B=ee.group.children,Y=V.group.children,F=U=0}else if(I.images.has(W.id)){let Z=G(W);Z.name=`${W.name} / \u539F\u59CB\u56FE\u5C42`,Z.meta.ux.orbitSourceProperties={fills:W.fills,opacity:W.opacity},Y.push(Z);let V=G({...W,fills:[{...W.fills[0],imageHash:I.images.get(W.id)}]},F,U);V.meta.ux.orbitCompatibleImage={originalImageHash:W.fills[0].imageHash},B.push(V)}else if(W.isMask&&po(e,W)){let Z=G(W),V=Z,ee=[];y.has(W.id)&&(V={type:"shape",name:`${W.name} / \u77E2\u91CF\u88C1\u5207`,id:De(),transform:At(W),shape:{type:"path",path:y.get(W.id)},style:{fill:{type:"solid",color:yo(Ze())},stroke:{type:"none"}}},Z.visible=!1,Z.meta.ux.orbitMaskSourceVisible=W.visible,ee=[Z],r.add("xd-vector-mask","\u9ED1\u767D\u6216\u5E26\u63CF\u8FB9\u8499\u7248\u5DF2\u6620\u5C04\u4E3A\u53EF\u7F16\u8F91\u77E2\u91CF\u88C1\u5207\uFF1B\u539F\u59CB\u8499\u7248\u56FE\u5C42\u548C\u63CF\u8FB9\u53C2\u6570\u4FDD\u7559\u5728\u9690\u85CF\u7684\u53EF\u7F16\u8F91\u6E90\u56FE\u5C42\u4E2D\u3002",W.name,"info"));let ae=E(`${W.name} / \u8499\u7248`,V,ee,{a:1,b:0,c:0,d:1,tx:F,ty:U},W.maskType);ee.length&&Object.assign(ae.meta.ux,{orbitVectorMaskSource:Z.id,orbitVectorMaskGeometry:{shape:V.shape,transform:V.transform}}),B.push(ae),B=ae.group.children,F=U=0}else B.push(G(W,F,U));return k}let _=v=>v.type==="IMAGE"&&(Gf(v)||["CROP","STRETCH"].includes(v.imageScaleMode));function G(v,M=0,L=0){f.add(v.id);let k=De(),B=At(v);B.tx+=M,B.ty+=L;let F={type:"shape",name:v.name,id:k,transform:B,visible:v.visible,meta:{ux:{hasCustomName:!0,locked:!!v.locked}},style:h(v)};if(I.shadows.has(v.id)){let V=G({...x(v,`${v.name} / \u539F\u59CB\u6548\u679C\u5907\u4EFD\uFF08\u9690\u85CF\uFF09`,v.fills,v.strokes),effects:v.effects});V.visible=!1,V.meta.ux.orbitSourceProperties={effects:v.effects};let ee=G({...x(v,`${v.name} / \u53EF\u7F16\u8F91\u5F62\u72B6`,v.fills,v.strokes),effects:v.effects.filter(ce=>!ce.spread)}),ae=I.shadows.get(v.id).filter(({effect:ce})=>ce.visible!==!1).map(({hash:ce},Ee)=>G({...x(v,`${v.name} / \u9634\u5F71\u517C\u5BB9\u6548\u679C ${Ee+1}`,[{...xt(Ze()),type:"IMAGE",imageHash:ce,imageScaleMode:"STRETCH"}],[]),type:"RECTANGLE",cornerRadius:0,independentCorners:!1}));return F.type="group",F.style.fill=F.style.stroke={type:"none"},F.style.filters=[],F.meta.ux.orbitSourceProperties={kind:"shadow-spread",effects:v.effects},F.group={children:[V,ee,...ae]},F}if(I.texts.has(v.id)){let V=G(x(v,`${v.name} / \u539F\u59CB\u6587\u5B57\u5907\u4EFD\uFF08\u9690\u85CF\uFF09`,[xt(Ze())],[]));V.visible=!1,V.meta.ux.orbitSourceProperties={fills:v.fills,strokes:v.strokes,effects:v.effects};let{path:ee,bounds:ae}=I.texts.get(v.id),ce={...h(v),opacity:v.fills[0].opacity,blendMode:"normal",filters:[]};for(let[ge,me]of[["x","width"],["y","height"]])for(let pe of[1,2])ce.fill.gradient[`${ge}${pe}`]=(ce.fill.gradient[`${ge}${pe}`]*v[me]-ae[ge])/(ae[me]||1);let Ee=We({...v,...Kt(ee)}),ke={type:"shape",name:`${v.name} / \u6E10\u53D8\u6587\u5B57\u77E2\u91CF\u5916\u89C2`,id:De(),transform:{a:1,b:0,c:0,d:1,tx:0,ty:0},visible:!0,meta:{ux:{hasCustomName:!0}},shape:{type:"path",path:Ee},style:ce};return F.type="group",F.style.fill=F.style.stroke={type:"none"},F.group={children:[V,ke]},N(F,v),F.meta.ux.orbitSourceProperties={kind:"text-fill",fills:v.fills,strokes:v.strokes,text:v.text},F}if(["TEXT","ELLIPSE","RECTANGLE","ROUNDED_RECTANGLE","LINE","VECTOR","STAR","POLYGON","BOOLEAN_OPERATION"].includes(v.type)&&(v.fills.length>1||v.strokes.length>1||v.strokes.length&&v.fills.some(_)||[...v.fills,...v.strokes].some(V=>!V.visible||V.opacity!==1||V.blendMode&&!["NORMAL","PASS_THROUGH"].includes(V.blendMode)))){let V=[...v.fills.map((ee,ae)=>({node:{...x(v,`${v.name} / \u586B\u5145 ${ae+1}`,[{...ee,opacity:1,blendMode:"NORMAL"}],[]),opacity:ee.opacity,blendMode:ee.blendMode||"NORMAL"},visible:ee.visible})),...v.strokes.map((ee,ae)=>({node:{...x(v,`${v.name} / \u63CF\u8FB9 ${ae+1}`,[],[{...ee,opacity:1,blendMode:"NORMAL"}]),opacity:ee.opacity,blendMode:ee.blendMode||"NORMAL"},visible:ee.visible}))];return F.type="group",F.style.fill=F.style.stroke={type:"none"},F.meta.ux.width=v.width,F.meta.ux.height=v.height,F.group={children:V.map(({node:ee,visible:ae})=>{let ce=G({...ee,fills:ee.fills.map(Ee=>({...Ee,visible:!0})),strokes:ee.strokes.map(Ee=>({...Ee,visible:!0}))});return ce.visible=ae,ce})},r.add("xd-paint-layers","\u591A\u91CD\u586B\u5145\u3001\u63CF\u8FB9\u6216\u9690\u85CF\u7684\u7ED8\u5236\u5C5E\u6027\u5DF2\u62C6\u4E3A\u53EF\u7F16\u8F91\u5B50\u56FE\u5C42\u4FDD\u7559\u3002",v.name,"info"),F}let Y=v.fills[0],W=Y&&m.get(Y.imageHash),Z=Y&&_(Y)&&rr(v,Y,W);if(Z){let V=G(x(v,`${v.name} / \u88C1\u5207\u5F62\u72B6`,[xt(Ze())],[])),ee={type:"shape",name:`${v.name} / \u539F\u56FE`,id:De(),transform:Z,shape:{type:"rect",x:0,y:0,width:W.width,height:W.height},style:{fill:A({...Y,imageScaleMode:"FILL"},v)}},ae=E(`${v.name} / \u56FE\u7247\u88C1\u526A`,V,[ee]);F.type="group",F.group={children:[ae]},F.meta.ux.width=v.width,F.meta.ux.height=v.height,F.style.fill=F.style.stroke={type:"none"},r.add("xd-image-crop","\u56FE\u7247\u539F\u59CB\u8D44\u6E90\u4E0E\u88C1\u526A\u53D8\u6362\u5DF2\u4FDD\u7559\u4E3A\u53EF\u7F16\u8F91\u7684\u56FE\u7247\u548C\u88C1\u5207\u5F62\u72B6\u3002",v.name,"info")}else if(v.type==="TEXT"){F.type="text";let V=kI(v),ee=V.paragraphs[0]?.lines[0]||{x:0,y:0},ae=v.textAlignHorizontal==="CENTER"?.5:v.textAlignHorizontal==="RIGHT"?1:0,ce={x:ee.x+ae*(ee.width??v.width),y:ee.y};F.transform.tx+=B.a*ce.x+B.c*ce.y,F.transform.ty+=B.b*ce.x+B.d*ce.y,Object.assign(F.style,hd(v)),Object.assign(F.style.textAttributes,{textAlign:v.textAlignHorizontal.toLowerCase(),paragraphAfterSpacing:v.paragraphSpacing,lineHeight:V.lineHeight}),F.meta.ux.orbitTextLayout={origin:V.origin,anchor:ce,paragraphs:V.paragraphs,textAlignVertical:v.textAlignVertical,textAutoResize:v.textAutoResize,paragraphSpacing:v.paragraphSpacing};let Ee=o2(v);F.meta.ux.singleTextObject=!0,F.meta.ux.rangedStyles=Ee.map(({from:ge,to:me,node:pe})=>{let q=hd(pe),ue=pe.fills.at(-1);return{length:me-ge,fontFamily:pe.fontFamily,fontStyle:q.font.style,fontSize:pe.fontSize,charSpacing:q.textAttributes.letterSpacing,underline:pe.textDecoration==="UNDERLINE",strikethrough:pe.textDecoration==="STRIKETHROUGH",textTransform:q.textAttributes.textTransform,textScript:"none",fill:t2(ue?.color?{...ue.color,a:ue.color.a*ue.opacity}:{r:0,g:0,b:0,a:1})}}),F.text={frame:{type:"positioned",width:v.width,height:v.height},rawText:v.text,paragraphs:V.paragraphs.map(ge=>({lines:ge.lines.map(me=>{let pe=Ee.filter(q=>q.from<me.to&&q.to>me.from).map((q,ue)=>{let ne=Math.max(me.from,q.from),Le=V.characterOffsets?.[ne];return{from:ne,to:Math.min(me.to,q.to),...ue===0?{x:me.x-ce.x}:Number.isFinite(Le)?{x:me.x+Le-ce.x}:{},y:me.y-ce.y,style:{...hd(q.node),fill:A(q.node.fills.at(-1),q.node)}}});return pe.length?pe:[{from:me.from,to:me.to,x:me.x-ce.x,y:me.y-ce.y}]})}))};let ke=V.paragraphs.flatMap(ge=>ge.lines);if(V.origin!=="estimated"&&ke.length>1){let ge={...F,id:De(),name:`${v.name} / \u5B8C\u6574\u539F\u6587\u5907\u4EFD\uFF08\u9690\u85CF\uFF09`,visible:!1,transform:{a:1,b:0,c:0,d:1,tx:ce.x,ty:ce.y},style:{...F.style,opacity:1,blendMode:"normal",filters:[]}},me=ke.map((pe,q)=>{let ue=v.text.slice(pe.from,pe.to),ne={...x(v,`${v.name} / \u7B2C ${q+1} \u884C`,v.fills,v.strokes),text:ue,textAlignHorizontal:"LEFT",styleRuns:v.styleRuns.filter(Le=>Le.start<pe.to&&Le.start+Le.length>pe.from).map(Le=>({...Le,start:Math.max(pe.from,Le.start)-pe.from,length:Math.min(pe.to,Le.start+Le.length)-Math.max(pe.from,Le.start)}))};return ne.source={...v.source,xdTextLayout:{text:ue,width:ne.width,height:ne.height,layout:{origin:"saved-line",lineHeight:V.lineHeight,paragraphs:[{lines:[{...pe,from:0,to:ue.length}]}]}}},G(ne)});F.type="group",F.transform=At(v),F.transform.tx+=M,F.transform.ty+=L,F.style=h(v),F.style.fill=F.style.stroke={type:"none"},F.meta.ux.orbitTextLines=!0,F.group={children:[ge,...me]},delete F.text,N(F,v),r.add("xd-text-lines","\u591A\u884C\u6587\u5B57\u6309\u539F\u7A3F\u9010\u884C\u4F4D\u7F6E\u4FDD\u7559\u4E3A\u53EF\u7F16\u8F91\u6587\u5B57\u5206\u7EC4\uFF0C\u907F\u514D XD \u91CD\u65B0\u6392\u7248\u6539\u53D8\u6362\u884C\u548C\u57FA\u7EBF\uFF1B\u5B8C\u6574\u539F\u6587\u4FDD\u7559\u5728\u9690\u85CF\u5907\u4EFD\u4E2D\u3002",v.name,"info")}}else if(v.type==="BOOLEAN_OPERATION")F.shape={type:"compound",path:We(v),operation:String(v.booleanOperation||"UNION").toLowerCase(),children:e.getChildren(v.id).map(V=>G(V))};else if(["ELLIPSE"].includes(v.type))F.shape={type:"ellipse",cx:v.width/2,cy:v.height/2,rx:v.width/2,ry:v.height/2};else if(["RECTANGLE","ROUNDED_RECTANGLE"].includes(v.type))F.shape={type:"rect",x:0,y:0,width:v.width,height:v.height,r:v.independentCorners?[v.topLeftRadius,v.topRightRadius,v.bottomRightRadius,v.bottomLeftRadius]:Array(4).fill(v.cornerRadius)};else if(v.type==="LINE")F.shape={type:"line",x1:0,y1:0,x2:v.width,y2:v.height};else if(["VECTOR","STAR","POLYGON"].includes(v.type)){let V=We(v);F.shape={type:"path",path:V},V||r.add("vector-empty","\u90E8\u5206\u77E2\u91CF\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u8F6E\u5ED3\u3002",v.name)}else{F.type="group";let V=Bf(e,v),ee=R(e.getChildren(v.id));if(V&&(ee.forEach((ae,ce)=>{N(ae,V.children[ce]),Object.assign(ae.meta.ux,{customConstraints:!0,constraintWidth:!0,constraintHeight:!0,constraintLeft:V.horizontal&&ce===0,constraintRight:V.horizontal&&ce===1,constraintTop:!V.horizontal&&ce===0,constraintBottom:!V.horizontal&&ce===1})}),F.meta.ux.orbitResponsivePair={layoutMode:v.layoutMode},r.add("xd-responsive-pair","\u4E24\u7AEF\u5206\u5E03\u3001\u5C45\u4E2D\u5BF9\u9F50\u548C\u56FA\u5B9A\u5B50\u5143\u7D20\u5C3A\u5BF8\u5DF2\u6620\u5C04\u4E3A XD \u539F\u751F\u54CD\u5E94\u5F0F\u7EA6\u675F\u3002",v.name,"info")),v.clipsContent){let ae=G({...x(v,`${v.name} / \u753B\u6846\u88C1\u5207`,[xt(Ze())],[]),type:"RECTANGLE"});ee=[E(`${v.name} / \u88C1\u5207\u5185\u5BB9`,ae,ee)]}F.group={children:ee},F.meta.ux.width=v.width,F.meta.ux.height=v.height,v.fills.length&&F.group.children.unshift(G({...x(v,`${v.name} \u80CC\u666F`,v.fills,[]),type:"RECTANGLE"})),v.strokes.length&&F.group.children.push(G({...x(v,`${v.name} \u63CF\u8FB9`,[],v.strokes),type:"RECTANGLE"})),V&&N(F,v),F.style.fill=F.style.stroke={type:"none"}}return Sa(e,v)&&O(F,v),F}let H=e.getPages(!0);H.length>1&&r.add("xd-pages","XD \u4E0D\u652F\u6301\u591A\u9875\uFF0C\u6240\u6709\u9875\u9762\u53CA\u5185\u90E8\u8D44\u6E90\u9875\u7684\u56FE\u5C42\u5DF2\u5206\u533A\u6392\u653E\u3002","","info");let te=0;for(let v of H){let M=e.getChildren(v.id),L=M.filter(U=>U.type==="FRAME"||U.type==="COMPONENT"),k=M.filter(U=>!L.includes(U)),B=[...L.map(U=>Sa(e,U)?{componentCanvas:!0,node:{...U,name:`${U.name} / \u7EC4\u4EF6\u753B\u5E03`,opacity:1,fills:[],strokes:[],effects:[]},items:[{...U,x:0,y:0}]}:{node:U,items:e.getChildren(U.id)}),...k.length?[{node:{...v,name:`${v.name} / \u753B\u5E03`,x:0,y:0,width:Math.max(1,...k.map(U=>U.x+U.width)),height:Math.max(1,...k.map(U=>U.y+U.height))},items:k}]:[]],F=0;for(let{node:U,items:Y,componentCanvas:W}of B){f.add(U.id);let Z=De(),V=U.x+te,ee=U.y;a[Z]={width:U.width||1,height:U.height||1,name:U.name,x:V,y:ee},F=Math.max(F,U.x+U.width);let ae=h(U),ce=R(Y,V,ee);(U.fills.length>1||U.strokes.length||U.independentCorners||U.cornerRadius)&&(ce.unshift(G({...x(U,`${U.name} \u80CC\u666F`,U.fills,U.strokes),type:"RECTANGLE",x:V,y:ee})),ae.fill=ae.stroke={type:"none"});let Ee={version:"1.5.0",children:[{type:"artboard",id:Z,name:U.name,visible:U.visible,meta:{ux:{hasCustomName:!0,locked:!!U.locked,...W?{orbitComponentCanvas:!0}:{}}},style:ae,artboard:{children:ce,ref:Z,meta:{ux:{path:Z}}}}],resources:{href:"/resources/graphics/graphicContent.agc"},artboards:{href:"/resources/graphics/graphicContent.agc"}},ke=`artboard-${Z}`;o[`artwork/${ke}/graphics/graphicContent.agc`]=ut(JSON.stringify(Ee)),l.push(S(ke,[S("graphics",[],[g("graphicContent.agc","application/vnd.adobe.agc.graphicsTree+json")])],[],{"uxdesign#bounds":a[Z]}))}te+=F+300}o["resources/graphics/graphicContent.agc"]=ut(JSON.stringify({version:"1.5.0",children:[],resources:{gradients:{},clipPaths:{},meta:{ux:{symbols:c,symbolsMetadata:{usingNestedSymbolSyncing:!0},colorSwatches:[],documentLibrary:{version:5,isStickerSheet:!1,hashedMetadata:{publishedDocLibId:null},elements:[],groupData:{groups:[]}},gridDefaults:{defaultGrid:null,layoutOverrides:null},colorProfile:"srgb"}}},artboards:a})),o["artwork/pasteboard/graphics/graphicContent.agc"]=ut(JSON.stringify({version:"1.5.0",children:[],resources:{href:"/resources/graphics/graphicContent.agc"},artboards:{href:"/resources/graphics/graphicContent.agc"}})),l.unshift(S("pasteboard",[S("graphics",[],[g("graphicContent.agc","application/vnd.adobe.agc.graphicsTree+json")])])),o["interactions/interactions.json"]=ut('{"version":"0.24"}'),o["sharing/sharing.json"]=ut('{"version":"0.3","selectedLink":-1}');let se=De(),w=new Date().toISOString();o["META-INF/metadata.xml"]=ut(`<?xml version="1.0" encoding="UTF-8"?><x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:xmp="http://ns.adobe.com/xap/1.0/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xmpMM="http://ns.adobe.com/xap/1.0/mm/" xmp:CreatorTool="Orbit" xmp:CreateDate="${w}" xmp:ModifyDate="${w}" dc:format="application/vnd.adobe.sparkler.project+dcx" xmpMM:DocumentID="${s}" xmpMM:InstanceID="${De()}"/></rdf:RDF></x:xmpmeta>`);let D=[g("META-INF/metadata.xml","application/rdf+xml","metadata")];if(n){o["thumbnail.png"]=[n,{level:0}],o["preview.png"]=[n,{level:0}];let v=new DataView(n.buffer,n.byteOffset,n.byteLength),M={width:v.getUint32(16),height:v.getUint32(20)};D.push(g("thumbnail.png","image/png","thumbnail",M),g("preview.png","image/png","preview",M))}return o.manifest=ut(JSON.stringify({state:"unmodified","manifest-format-version":6,name:t,"uxdesign#applicationVersion":"57.1.12.2",type:"application/vnd.adobe.sparkler.project+dcx","uxdesign#serializationId":De(),"uxdesign#id":se,"uxdesign#parentDocId":se,id:s,"uxdesign#compositeID":s,"uxdesign#version":"2.33",components:D,children:[S("artwork",l),S("resources",[S("graphics",[],[g("graphicContent.agc","application/vnd.adobe.agc.graphicsTree+json")])],u),S("interactions",[],[g("interactions.json","application/vnd.adobe.uxdesign.interactions+json")]),S("sharing",[],[g("sharing.json","application/vnd.adobe.uxdesign.sharing+json")])]})),Yr(e,f,r),fr(o)}var vo={fig:"Figma",sketch:"Sketch",xd:"Adobe XD"};async function GI(e,t){let n=t.split(".").at(-1).toLowerCase();if(!vo[n])throw new Error("\u8BF7\u9009\u62E9 .fig\u3001.sketch \u6216 .xd \u6587\u4EF6\u3002");if(!e.length)throw new Error("\u6587\u4EF6\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u3002");let r=Vf(),i=await{fig:mI,sketch:AI,xd:VI}[n](e,r),o=i.thumbnail?.[0]===137?i.thumbnail:tr;return{...i,thumbnail:o,source:n,filename:t,issues:r.list(),stats:i.sourceStats||Ia(i.graph)}}function BI(e,t,n={}){if(!vo[t]||t===e.source)throw new Error("\u8BF7\u9009\u62E9\u4E0D\u540C\u4E8E\u539F\u6587\u4EF6\u7684\u76EE\u6807\u683C\u5F0F\u3002");let r=Vf();for(let i of e.issues)for(let o=0;o<i.count;o++)r.add(i.code,i.message,i.examples[o%(i.examples.length||1)],i.severity,i.category);return Rv(e.graph,t,r,t==="xd"&&n.mode==="compatible"?{mask:_a,text:Va,shadow:Fa}:{}),r}function yd(e,t,n){return BI(e,t,n).list()}async function UI(e,t,n={}){let r=BI(e,t,n);function i(){let a=r.list();if(a.some(l=>l.severity!=="info")){let l=new Error(t==="xd"&&n.mode==="compatible"?"\u6B64\u6587\u4EF6\u4ECD\u6709\u5C1A\u672A\u5B9E\u73B0\u517C\u5BB9\u91CD\u5EFA\u7684\u5185\u5BB9\uFF0C\u8BF7\u67E5\u770B\u4E0B\u65B9\u5177\u4F53\u56FE\u5C42\uFF1B\u4E0D\u4F1A\u901A\u8FC7\u5FFD\u7565\u95EE\u9898\u6765\u751F\u6210\u6587\u4EF6\u3002":`\u5F53\u524D\u6587\u4EF6\u5C1A\u4E0D\u80FD\u5B8C\u6574\u8F6C\u6362\u4E3A ${vo[t]}\u3002\u4E0B\u65B9\u5DF2\u533A\u5206\u8F6C\u6362\u5668\u672A\u9002\u914D\u9879\u76EE\u4E0E\u76EE\u6807\u683C\u5F0F\u9650\u5236\uFF1B\u4E0D\u4F1A\u4E22\u5F03\u5C5E\u6027\u3001\u5408\u6210\u56FE\u7247\u6216\u751F\u6210\u4E0D\u5B8C\u6574\u7ED3\u679C\u3002`);throw l.code="PRESERVATION_REQUIRED",l.issues=a,l}}i();let o=e.filename.replace(/\.(fig|xd|sketch)$/i,""),s=await{fig:hI,sketch:CI,xd:FI}[t](e.graph,o,e.thumbnail,r,n);return i(),{bytes:s,filename:`${o}.${t}`,source:e.source,target:t,mode:t==="xd"&&n.mode==="compatible"?"compatible":"strict",stats:e.stats,issues:r.list()}}var _t=null;self.onmessage=async({data:e})=>{try{if(e.type==="read"){_t=null,self.postMessage({type:"progress",message:"\u6B63\u5728\u89E3\u6790\u9875\u9762\u3001\u56FE\u5C42\u4E0E\u56FE\u7247\u8D44\u6E90\u2026"}),_t=await GI(new Uint8Array(e.buffer),e.filename);let t=_t.thumbnail.slice(),n=Object.fromEntries(Object.keys(vo).filter(i=>i!==_t.source).map(i=>[i,yd(_t,i)])),r=_t.source==="xd"?{}:{xd:yd(_t,"xd",{mode:"compatible"})};self.postMessage({type:"ready",source:_t.source,stats:_t.stats,compatibility:n,compatible:r,preview:t},[t.buffer])}else if(e.type==="convert"){if(!_t)throw new Error("\u8BF7\u5148\u9009\u62E9\u8BBE\u8BA1\u6587\u4EF6\u3002");self.postMessage({type:"progress",message:"\u6B63\u5728\u6620\u5C04\u56FE\u5C42\u5E76\u751F\u6210\u76EE\u6807\u8BBE\u8BA1\u6587\u4EF6\u2026"});let t=await UI(_t,e.target,{mode:e.mode==="compatible"?"compatible":"strict"});self.postMessage({type:"done",...t},[t.bytes.buffer])}}catch(t){self.postMessage({type:"error",code:t.code,issues:t.issues,message:t.message||"\u8F6C\u6362\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u662F\u5426\u635F\u574F\u6216\u7248\u672C\u662F\u5426\u53D7\u652F\u6301\u3002"})}};})();
