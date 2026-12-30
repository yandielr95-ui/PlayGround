(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();const jr="188",Jc=0,No=1,Qc=2,ta=1,jc=2,ts=3,Zn=0,qe=1,Pe=2,Ii=0,is=1,ve=2,Uo=3,Fo=4,th=5,Pi=100,eh=101,nh=102,ih=103,sh=104,ah=200,rh=201,oh=202,lh=203,Yl=204,Zl=205,ch=206,hh=207,dh=208,fh=209,uh=210,ph=211,mh=212,gh=213,_h=214,or=0,lr=1,cr=2,ss=3,hr=4,dr=5,fr=6,ur=7,Kl=0,xh=1,vh=2,Fn=0,$l=1,Jl=2,Ql=3,to=4,jl=5,tc=6,ec=7,nc=300,Kn=301,oi=302,ea=303,na=304,as=1e3,Dn=1001,pr=1002,ye=1003,Ca=1004,Oo=1005,Ke=1006,Mh=1007,Ui=1008,tn=1009,ic=1010,sc=1011,rs=1012,eo=1013,bn=1014,an=1015,En=1016,no=1017,io=1018,Fi=1020,ac=35902,rc=35899,oc=1021,lc=1022,Sn=1023,zn=1026,Pn=1027,cc=1028,so=1029,li=1030,ao=1031,ro=1033,ia=33776,sa=33777,aa=33778,ra=33779,mr=35840,gr=35841,_r=35842,xr=35843,vr=36196,Mr=37492,Sr=37496,yr=37488,br=37489,ha=37490,Er=37491,wr=37808,Tr=37809,Ar=37810,Rr=37811,Cr=37812,Lr=37813,Pr=37814,Dr=37815,Ir=37816,Nr=37817,Ur=37818,Fr=37819,Or=37820,zr=37821,Br=36492,kr=36494,Gr=36495,Hr=36283,Vr=36284,da=36285,Wr=36286,Sh=3200,Xr=0,yh=1,qn="",Te="srgb",fa="srgb-linear",ua="linear",ne="srgb",La=7680,bh=519,Eh=512,wh=513,Th=514,hc=515,Ah=516,Rh=517,dc=518,fc=519,uc=35044,zo="300 es",fn=2e3,os=2001;function Ch(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Lh(){const s=pa("canvas");return s.style.display="block",s}const Bo={};function ma(...s){const t="THREE."+s.shift();console.log(t,...s)}function pc(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ot(...s){s=pc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function jt(...s){s=pc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function In(...s){const t=s.join(" ");t in Bo||(Bo[t]=!0,Ot(...s))}function Ph(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const Dh={[or]:or,[cr]:fr,[hr]:hr,[ss]:dr,[lr]:lr,[fr]:cr,[ur]:ur,[dr]:ss};class hi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oa=Math.PI/180,qr=180/Math.PI;function di(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[s&255]+Ue[s>>8&255]+Ue[s>>16&255]+Ue[s>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function Ih(s,t){return(s%t+t)%t}function Pa(s,t,e){return(1-e)*s+e*t}function Yr(s){return Math.pow(2,Math.floor(Math.log2(s)))}function ya(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mc(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=ya(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function gc(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=ya(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const vo=class vo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vo.prototype.isVector2=!0;let Nt=vo;class ki{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=a[r+0],d=a[r+1],g=a[r+2],v=a[r+3];if(u!==v||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*v;m<0&&(f=-f,d=-d,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){const x=Math.acos(m),M=Math.sin(x);p=Math.sin(p*x)/M,o=Math.sin(o*x)/M,l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+v*o}else{l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+v*o;const x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=a[r],f=a[r+1],d=a[r+2],g=a[r+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(a/2),f=l(n/2),d=l(i/2),g=l(a/2);switch(r){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(r-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(a+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(a-c)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(r-i)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Mo=class Mo{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ko.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ko.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-a*i),u=2*(a*n-r*e);return this.x=e+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=i+l*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Da.copy(this).projectOnVector(t),this.sub(Da)}reflect(t){return this.sub(Da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mo.prototype.isVector3=!0;let D=Mo;const Da=new D,ko=new ki,So=class So{constructor(t,e,n,i,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=i[0],m=i[3],p=i[6],x=i[1],M=i[4],S=i[7],A=i[2],E=i[5],_=i[8];return a[0]=r*v+o*x+l*A,a[3]=r*m+o*M+l*E,a[6]=r*p+o*S+l*_,a[1]=c*v+h*x+u*A,a[4]=c*m+h*M+u*E,a[7]=c*p+h*S+u*_,a[2]=f*v+d*x+g*A,a[5]=f*m+d*M+g*E,a[8]=f*p+d*S+g*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,f=o*l-h*a,d=c*a-r*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*r)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*a-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ia.makeScale(t,e)),this}rotate(t){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ia.makeRotation(-t)),this}translate(t,e){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};So.prototype.isMatrix3=!0;let Gt=So;const Ia=new Gt,Go=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ho=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nh(){const s={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ne&&(i.r=On(i.r),i.g=On(i.g),i.b=On(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ne&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?ua:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[fa]:{primaries:t,whitePoint:n,transfer:ua,toXYZ:Go,fromXYZ:Ho,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:Go,fromXYZ:Ho,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),s}const $t=Nh();function On(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ni(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let fi;class Uh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fi===void 0&&(fi=pa("canvas")),fi.width=t.width,fi.height=t.height;const i=fi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=pa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=On(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Fh=0;class oo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(Na(i[r].image)):a.push(Na(i[r]))}else a=Na(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function Na(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Uh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}let Oh=0;const Ua=new D;class Oe extends hi{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=Dn,i=Dn,a=Ke,r=Ui,o=Sn,l=tn,c=Oe.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=di(),this.name="",this.source=new oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ua).x}get height(){return this.source.getSize(Ua).y}get depth(){return this.source.getSize(Ua).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case pr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case pr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=nc;Oe.DEFAULT_ANISOTROPY=1;const yo=class yo{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Kt(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,S=(d+1)/2,A=(p+1)/2,E=(h+f)/4,_=(u+v)/4,y=(g+m)/4;return M>S&&M>A?M<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(M),i=E/n,a=_/n):S>A?S<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(S),n=E/i,a=y/i):A<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(A),n=_/a,i=y/a),this.set(n,i,a,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yo.prototype.isVector4=!0;let ge=yo;class zh extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];const i=n.count;for(let a=0;a<i;a++)this.textures[a]=new Oe({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new oo(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends zh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class _c extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ye,this.minFilter=ye,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bh extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ye,this.minFilter=ye,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Sa=class Sa{constructor(t,e,n,i,a,r,o,l,c,h,u,f,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,h,u,f,d,g,v,m)}set(t,e,n,i,a,r,o,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sa().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/ui.setFromMatrixColumn(t,0).length(),a=1/ui.setFromMatrixColumn(t,1).length(),r=1/ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=r*h,d=r*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-r*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=r*h,e[9]=v-f*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,d=r*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=r*l,d=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=r*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kh,t,Gh)}lookAt(t,e,n){const i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Gn.crossVectors(n,Je),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Gn.crossVectors(n,Je)),Gn.normalize(),ms.crossVectors(Je,Gn),i[0]=Gn.x,i[4]=ms.x,i[8]=Je.x,i[1]=Gn.y,i[5]=ms.y,i[9]=Je.y,i[2]=Gn.z,i[6]=ms.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],M=n[7],S=n[11],A=n[15],E=i[0],_=i[4],y=i[8],P=i[12],L=i[1],U=i[5],F=i[9],N=i[13],k=i[2],V=i[6],Z=i[10],B=i[14],J=i[3],Y=i[7],it=i[11],lt=i[15];return a[0]=r*E+o*L+l*k+c*J,a[4]=r*_+o*U+l*V+c*Y,a[8]=r*y+o*F+l*Z+c*it,a[12]=r*P+o*N+l*B+c*lt,a[1]=h*E+u*L+f*k+d*J,a[5]=h*_+u*U+f*V+d*Y,a[9]=h*y+u*F+f*Z+d*it,a[13]=h*P+u*N+f*B+d*lt,a[2]=g*E+v*L+m*k+p*J,a[6]=g*_+v*U+m*V+p*Y,a[10]=g*y+v*F+m*Z+p*it,a[14]=g*P+v*N+m*B+p*lt,a[3]=x*E+M*L+S*k+A*J,a[7]=x*_+M*U+S*V+A*Y,a[11]=x*y+M*F+S*Z+A*it,a[15]=x*P+M*N+S*B+A*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15],x=l*d-c*f,M=o*d-c*u,S=o*f-l*u,A=r*d-c*h,E=r*f-l*h,_=r*u-o*h;return e*(v*x-m*M+p*S)-n*(g*x-m*A+p*E)+i*(g*M-v*A+p*_)-a*(g*S-v*E+m*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-n*(a*h-o*l)+i*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=e*o-n*r,M=e*l-i*r,S=e*c-a*r,A=n*l-i*o,E=n*c-a*o,_=i*c-a*l,y=h*v-u*g,P=h*m-f*g,L=h*p-d*g,U=u*m-f*v,F=u*p-d*v,N=f*p-d*m,k=x*N-M*F+S*U+A*L-E*P+_*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/k;return t[0]=(o*N-l*F+c*U)*V,t[1]=(i*F-n*N-a*U)*V,t[2]=(v*_-m*E+p*A)*V,t[3]=(f*E-u*_-d*A)*V,t[4]=(l*L-r*N-c*P)*V,t[5]=(e*N-i*L+a*P)*V,t[6]=(m*S-g*_-p*M)*V,t[7]=(h*_-f*S+d*M)*V,t[8]=(r*F-o*L+c*y)*V,t[9]=(n*L-e*F-a*y)*V,t[10]=(g*E-v*S+p*x)*V,t[11]=(u*S-h*E-d*x)*V,t[12]=(o*P-r*U-l*y)*V,t[13]=(e*U-n*P+i*y)*V,t[14]=(v*M-g*A-m*x)*V,t[15]=(h*A-u*M+f*x)*V,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,u=o+o,f=a*c,d=a*h,g=a*u,v=r*h,m=r*u,p=o*u,x=l*c,M=l*h,S=l*u,A=n.x,E=n.y,_=n.z;return i[0]=(1-(v+p))*A,i[1]=(d+S)*A,i[2]=(g-M)*A,i[3]=0,i[4]=(d-S)*E,i[5]=(1-(f+p))*E,i[6]=(m+x)*E,i[7]=0,i[8]=(g+M)*_,i[9]=(m-x)*_,i[10]=(1-(f+v))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=ui.set(i[0],i[1],i[2]).length();const o=ui.set(i[4],i[5],i[6]).length(),l=ui.set(i[8],i[9],i[10]).length();a<0&&(r=-r),ln.copy(this);const c=1/r,h=1/o,u=1/l;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=u,ln.elements[9]*=u,ln.elements[10]*=u,e.setFromRotationMatrix(ln),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,i,a,r,o=fn,l=!1){const c=this.elements,h=2*a/(e-t),u=2*a/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let g,v;if(l)g=a/(r-a),v=r*a/(r-a);else if(o===fn)g=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===os)g=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=fn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let g,v;if(l)g=1/(r-a),v=r/(r-a);else if(o===fn)g=-2/(r-a),v=-(r+a)/(r-a);else if(o===os)g=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Sa.prototype.isMatrix4=!0;let de=Sa;const ui=new D,ln=new de,kh=new D(0,0,0),Gh=new D(1,1,1),Gn=new D,ms=new D,Je=new D,Vo=new de,Wo=new ki;class $n{constructor(t=0,e=0,n=0,i=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Kt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wo.setFromEuler(this),this.setFromQuaternion(Wo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class xc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Hh=0;const Xo=new D,pi=new ki,Tn=new de,gs=new D,Wi=new D,Vh=new D,Wh=new ki,qo=new D(1,0,0),Yo=new D(0,1,0),Zo=new D(0,0,1),Ko={type:"added"},Xh={type:"removed"},mi={type:"childadded",child:null},Fa={type:"childremoved",child:null};let Oa=!0,za=!0;class ze extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new D,e=new $n,n=new ki,i=new D(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new de},normalMatrix:{value:new Gt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Oa,this.matrixWorldAutoUpdate=za,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.multiply(pi),this}rotateOnWorldAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.premultiply(pi),this}rotateX(t){return this.rotateOnAxis(qo,t)}rotateY(t){return this.rotateOnAxis(Yo,t)}rotateZ(t){return this.rotateOnAxis(Zo,t)}translateOnAxis(t,e){return Xo.copy(t).applyQuaternion(this.quaternion),this.position.add(Xo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qo,t)}translateY(t){return this.translateOnAxis(Yo,t)}translateZ(t){return this.translateOnAxis(Zo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gs.copy(t):gs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Wi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Wi,gs,this.up):Tn.lookAt(gs,Wi,this.up),this.quaternion.setFromRotationMatrix(Tn),i&&(Tn.extractRotation(i.matrixWorld),pi.setFromRotationMatrix(Tn),this.quaternion.premultiply(pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ko),mi.child=t,this.dispatchEvent(mi),mi.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xh),Fa.child=t,this.dispatchEvent(Fa),Fa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ko),mi.child=t,this.dispatchEvent(mi),mi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,t,Vh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,Wh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*i,a[13]+=n-a[1]*e-a[5]*n-a[9]*i,a[14]+=i-a[2]*e-a[6]*n-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oa}static set DEFAULT_MATRIX_AUTO_UPDATE(t){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oa=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),za}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),za=t}}ze.DEFAULT_UP=new D(0,1,0);class te extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qh={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qh)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const vc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cn={h:0,s:0,l:0},ei={h:0,s:0,l:0};function ka(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=$t.workingColorSpace){if(t=Ih(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=ka(r,a,t+1/3),this.g=ka(r,a,t),this.b=ka(r,a,t-1/3)}return $t.colorSpaceToWorking(this,i),this}setStyle(t,e=Te){function n(a){a!==void 0&&parseFloat(a)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){const n=vc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return $t.workingToColorSpace(Fe.copy(this),t),Math.round(Kt(Fe.r*255,0,255))*65536+Math.round(Kt(Fe.g*255,0,255))*256+Math.round(Kt(Fe.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Fe.copy(this),e);const n=Fe.r,i=Fe.g,a=Fe.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-a)/u+(i<a?6:0);break;case i:l=(a-n)/u+2;break;case a:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Te){$t.workingToColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,i=Fe.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(cn),this.setHSL(cn.h+t,cn.s+e,cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(cn),t.getHSL(ei),cn.s===0&&(cn.h=ei.h),ei.s===0&&(ei.h=cn.h);const n=Pa(cn.h,ei.h,e),i=Pa(cn.s,ei.s,e),a=Pa(cn.l,ei.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Vt;Vt.NAMES=vc;class lo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new lo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Yh extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const hn=new D,An=new D,Ga=new D,Rn=new D,gi=new D,_i=new D,$o=new D,Ha=new D,Va=new D,Wa=new D,Xa=new ge,qa=new ge,Ya=new ge;class Mn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hn.subVectors(t,e),i.cross(hn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){hn.subVectors(i,e),An.subVectors(n,e),Ga.subVectors(t,e);const r=hn.dot(hn),o=hn.dot(An),l=hn.dot(Ga),c=An.dot(An),h=An.dot(Ga),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(r*h-o*l)*f;return a.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Rn.x),l.addScaledVector(r,Rn.y),l.addScaledVector(o,Rn.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return Xa.setScalar(0),qa.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(t,e),qa.fromBufferAttribute(t,n),Ya.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Xa,a.x),r.addScaledVector(qa,a.y),r.addScaledVector(Ya,a.z),r}static isFrontFacing(t,e,n,i){return hn.subVectors(n,e),An.subVectors(t,e),hn.cross(An).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),hn.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return Mn.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return Mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;gi.subVectors(i,n),_i.subVectors(a,n),Ha.subVectors(t,n);const l=gi.dot(Ha),c=_i.dot(Ha);if(l<=0&&c<=0)return e.copy(n);Va.subVectors(t,i);const h=gi.dot(Va),u=_i.dot(Va);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(n).addScaledVector(gi,r);Wa.subVectors(t,a);const d=gi.dot(Wa),g=_i.dot(Wa);if(g>=0&&d<=g)return e.copy(a);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(_i,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return $o.subVectors(a,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector($o,o);const p=1/(m+v+f);return r=v*p,o=f*p,e.copy(n).addScaledVector(gi,r).addScaledVector(_i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class hs{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,dn):dn.fromBufferAttribute(a,r),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_s.copy(n.boundingBox)),_s.applyMatrix4(t.matrixWorld),this.union(_s)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Xi),xs.subVectors(this.max,Xi),xi.subVectors(t.a,Xi),vi.subVectors(t.b,Xi),Mi.subVectors(t.c,Xi),!Za(Zh,xi,vi,Mi,xs)))return!1;Hn.subVectors(vi,xi),Vn.subVectors(Mi,vi),ni.subVectors(xi,Mi);let e=[0,-Hn.z,Hn.y,0,-Vn.z,Vn.y,0,-ni.z,ni.y,Hn.z,0,-Hn.x,Vn.z,0,-Vn.x,ni.z,0,-ni.x,-Hn.y,Hn.x,0,-Vn.y,Vn.x,0,-ni.y,ni.x,0];return Za(e,xi,vi,Mi,xs)?(vs.crossVectors(Hn,Vn),e=[vs.x,vs.y,vs.z],Za(e,xi,vi,Mi,xs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Cn=[new D,new D,new D,new D,new D,new D,new D,new D],dn=new D,_s=new hs,xi=new D,vi=new D,Mi=new D,Hn=new D,Vn=new D,ni=new D,Xi=new D,xs=new D,vs=new D,ii=new D,Zh=[1,0,0,0,1,0,0,0,1];function Za(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){ii.fromArray(s,a);const o=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),l=t.dot(ii),c=e.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const we=new D,Ms=new Nt;let Kh=0;class rn extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=t!==void 0?ya(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ms.fromBufferAttribute(this,e),Ms.applyMatrix3(t),this.setXY(e,Ms.x,Ms.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mc(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):gc(t,this.array)}}class Mc extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Sc extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Bt extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const $h=new hs,qi=new D,Ka=new D;class ds{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$h.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qi.subVectors(t,this.center);const e=qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(qi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qi.copy(t.center).add(Ka)),this.expandByPoint(qi.copy(t.center).sub(Ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Jh=0;const nn=new de,$a=new ze,Si=new D,Qe=new hs,Yi=new hs,pn=new D,Ss=new D,ys=new D;class se extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ch(t)?Sc:Mc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Gt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return $a.lookAt(t),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Bt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];Qe.setFromBufferAttribute(a),this.morphTargetsRelative?(Ss.addVectors(this.boundingBox.min,Qe.min),ys.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ss),this.boundingBox.expandByPoint(ys)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ss.addVectors(Qe.min,Yi.min),ys.addVectors(Qe.max,Yi.max),Qe.expandByPoint(Ss),Qe.expandByPoint(ys)):(Qe.expandByPoint(Yi.min),Qe.expandByPoint(Yi.max))}Qe.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)pn.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(pn));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pn.fromBufferAttribute(o,c),l&&(Si.fromBufferAttribute(t,c),pn.add(Si)),i=Math.max(i,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new D,l[P]=new D;const h=new D,u=new D,f=new D,d=new Nt,g=new Nt,v=new Nt,m=new D,p=new D;function x(P,L,U){c[P]=c[L]=c[U]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,U),d.fromBufferAttribute(a,P),g.fromBufferAttribute(a,L),v.fromBufferAttribute(a,U),u.sub(h),f.sub(h),g.sub(d),v.sub(d);const F=1/(g.x*v.y-v.x*g.y);isFinite(F)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(F),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(F),o[P].add(m),o[L].add(m),o[U].add(m),l[P].add(p),l[L].add(p),l[U].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,L=M.length;P<L;++P){const U=M[P],F=U.start,N=U.count;for(let k=F,V=Math.min(t.count,F+N);k<V;k+=3)x(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const S=new D,A=new D,E=new D,_=new D;function y(P){E.fromBufferAttribute(i,P),_.copy(E);const L=o[P];S.copy(L),S.sub(E.multiplyScalar(E.dot(L))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),A.crossVectors(_,L);const F=A.dot(l[P])<0?-1:1;r.setXYZW(P,S.x,S.y,S.z,F)}for(let P=0,L=n.count;P<L;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new D,a=new D,r=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new rn(f,h,u)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new se,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uc,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Jo(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Jo(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Jo(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=di()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const We=new D;class ga{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?ya(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ga(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mc(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):gc(t,this.data.array)}}const Ja=new D,jh=new D,td=new Gt;class Xn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ja.subVectors(n,e).cross(jh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Ja),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||td.getNormalMatrix(t),i=this.coplanarPoint(Ja).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let ed=0;class Jn extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=di(),this.name="",this.type="Material",this.blending=is,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class yc extends Jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let yi;const Zi=new D,bi=new D,Ei=new D,wi=new Nt,Ki=new Nt,bc=new de,bs=new D,$i=new D,Es=new D,Qo=new Nt,Qa=new Nt,jo=new Nt;class nd extends ze{constructor(t=new yc){if(super(),this.isSprite=!0,this.type="Sprite",yi===void 0){yi=new se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qh(e,5);yi.setIndex([0,1,2,0,2,3]),yi.setAttribute("position",new ga(n,3,0,!1)),yi.setAttribute("uv",new ga(n,2,3,!1))}this.geometry=yi,this.material=t,this.center=new Nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bi.setFromMatrixScale(this.matrixWorld),bc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ei.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bi.multiplyScalar(-Ei.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const r=this.center;ws(bs.set(-.5,-.5,0),Ei,r,bi,i,a),ws($i.set(.5,-.5,0),Ei,r,bi,i,a),ws(Es.set(.5,.5,0),Ei,r,bi,i,a),Qo.set(0,0),Qa.set(1,0),jo.set(1,1);let o=t.ray.intersectTriangle(bs,$i,Es,!1,Zi);if(o===null&&(ws($i.set(-.5,.5,0),Ei,r,bi,i,a),Qa.set(0,1),o=t.ray.intersectTriangle(bs,Es,$i,!1,Zi),o===null))return;const l=t.ray.origin.distanceTo(Zi);l<t.near||l>t.far||e.push({distance:l,point:Zi.clone(),uv:Mn.getInterpolation(Zi,bs,$i,Es,Qo,Qa,jo,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function ws(s,t,e,n,i,a){wi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ki.x=a*wi.x-i*wi.y,Ki.y=i*wi.x+a*wi.y):Ki.copy(wi),s.copy(t),s.x+=Ki.x,s.y+=Ki.y,s.applyMatrix4(bc)}const Ln=new D,ja=new D,Ts=new D,As=new D;class co{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ja.copy(t).add(e).multiplyScalar(.5),Ts.copy(e).sub(t).normalize(),As.copy(this.origin).sub(ja);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Ts),o=As.dot(this.direction),l=-As.dot(Ts),c=As.lengthSq(),h=Math.abs(1-r*r);let u,f,d,g;if(h>0)if(u=r*l-o,f=r*o-l,g=a*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+r*f+2*o)+f*(r*u+f+2*l)+c}else f=a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-a,-l),a),d=f*(f+2*l)+c):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+c);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ja).addScaledVector(Ts,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ln.subVectors(t.center,this.origin);const n=Ln.dot(this.direction),i=Ln.dot(Ln)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,i,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-r.x,f=t.y-r.y,d=t.z-r.z,g=e.x-r.x,v=e.y-r.y,m=e.z-r.z,p=n.x-r.x,x=n.y-r.y,M=n.z-r.z,S=Math.abs(l),A=Math.abs(c),E=Math.abs(h);let _,y,P,L,U,F,N,k,V,Z,B,J;if(S>=A&&S>=E?(P=l,F=u,V=g,J=p,l>=0?(_=c,y=h,L=f,U=d,N=v,k=m,Z=x,B=M):(_=h,y=c,L=d,U=f,N=m,k=v,Z=M,B=x)):A>=E?(P=c,F=f,V=v,J=x,c>=0?(_=h,y=l,L=d,U=u,N=m,k=g,Z=M,B=p):(_=l,y=h,L=u,U=d,N=g,k=m,Z=p,B=M)):(P=h,F=d,V=m,J=M,h>=0?(_=l,y=c,L=u,U=f,N=g,k=v,Z=p,B=x):(_=c,y=l,L=f,U=u,N=v,k=g,Z=x,B=p)),P===0)return null;const Y=_/P,it=y/P,lt=1/P,vt=L-Y*F,kt=U-it*F,tt=N-Y*V,ft=k-it*V,St=Z-Y*J,At=B-it*J,_t=St*ft-At*tt,zt=vt*At-kt*St,xe=tt*kt-ft*vt;if(i){if(_t<0||zt<0||xe<0)return null}else if((_t<0||zt<0||xe<0)&&(_t>0||zt>0||xe>0))return null;const Pt=_t+zt+xe;if(Pt===0)return null;const Jt=lt*(_t*F+zt*V+xe*J);return(Pt>0?Jt<0:Jt>0)?null:this.at(Jt/Pt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yt extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tl=new de,si=new co,Rs=new ds,el=new D,Cs=new D,Ls=new D,Ps=new D,nl=new D,il=new D,sl=new D,Ds=new Nt,Is=new Nt,Ns=new Nt,tr=new ge,Us=new ge,al=new D,Fs=new D;class ht extends ze{constructor(t=new se,e=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const i=this.geometry,a=i.attributes[t],r=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(a,e);const l=this.morphTargetInfluences;if(r&&l){Us.setScalar(0);for(let c=0,h=r.length;c<h;c++){const u=l[c];u!==0&&(tr.fromBufferAttribute(r[c],e),o?Us.addScaledVector(tr,u):Us.addScaledVector(tr.sub(n),u))}n.add(Us)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(a),si.copy(t.ray).recast(t.near),!(Rs.containsPoint(si.origin)===!1&&(si.intersectSphere(Rs,el)===null||si.origin.distanceToSquared(el)>(t.far-t.near)**2))&&(tl.copy(a).invert(),si.copy(t.ray).applyMatrix4(tl),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=x,A=M;S<A;S+=3){const E=o.getX(S),_=o.getX(S+1),y=o.getX(S+2);i=Os(this,p,t,n,c,h,u,E,_,y),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const x=o.getX(m),M=o.getX(m+1),S=o.getX(m+2);i=Os(this,r,t,n,c,h,u,x,M,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=x,A=M;S<A;S+=3){const E=S,_=S+1,y=S+2;i=Os(this,p,t,n,c,h,u,E,_,y),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const x=m,M=m+1,S=m+2;i=Os(this,r,t,n,c,h,u,x,M,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function id(s,t,e,n,i,a,r,o){let l;if(t.side===qe?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===Zn,o),l===null)return null;Fs.copy(o),Fs.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Fs);return c<e.near||c>e.far?null:{distance:c,point:Fs.clone(),object:s}}function Os(s,t,e,n,i,a,r,o,l,c){s.getVertexAttribute("position",o,Cs),s.getVertexAttribute("position",l,Ls),s.getVertexAttribute("position",c,Ps);const h=id(s,t,e,n,Cs,Ls,Ps,al);if(h){const u=new D;Mn.getBarycoord(al,Cs,Ls,Ps,u),i&&(s.getVertexAttribute("uv",o,Ds),s.getVertexAttribute("uv",l,Is),s.getVertexAttribute("uv",c,Ns),h.uv=new Nt().addScaledVector(Ds,u.x).addScaledVector(Is,u.y).addScaledVector(Ns,u.z)),a&&(s.getVertexAttribute("uv1",o,Ds),s.getVertexAttribute("uv1",l,Is),s.getVertexAttribute("uv1",c,Ns),h.uv1=new Nt().addScaledVector(Ds,u.x).addScaledVector(Is,u.y).addScaledVector(Ns,u.z)),r&&(s.getVertexAttribute("normal",o,nl),s.getVertexAttribute("normal",l,il),s.getVertexAttribute("normal",c,sl),h.normal=new D().addScaledVector(nl,u.x).addScaledVector(il,u.y).addScaledVector(sl,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new D,materialIndex:0};Mn.getNormal(Cs,Ls,Ps,f.normal),h.face=f,h.barycoord=u}return h}class sd extends Oe{constructor(t=null,e=1,n=1,i,a,r,o,l,c=ye,h=ye,u,f){super(null,r,o,l,c,h,i,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ai=new ds,ad=new Nt(.5,.5),zs=new D;class ls{constructor(t=new Xn,e=new Xn,n=new Xn,i=new Xn,a=new Xn,r=new Xn){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){const i=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],f=a[6],d=a[7],g=a[8],v=a[9],m=a[10],p=a[11],x=a[12],M=a[13],S=a[14],A=a[15];if(i[0].setComponents(c-r,d-h,p-g,A-x).normalize(),i[1].setComponents(c+r,d+h,p+g,A+x).normalize(),i[2].setComponents(c+o,d+u,p+v,A+M).normalize(),i[3].setComponents(c-o,d-u,p-v,A-M).normalize(),n)i[4].setComponents(l,f,m,S).normalize(),i[5].setComponents(c-l,d-f,p-m,A-S).normalize();else if(i[4].setComponents(c-l,d-f,p-m,A-S).normalize(),e===fn)i[5].setComponents(c+l,d+f,p+m,A+S).normalize();else if(e===os)i[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){ai.center.set(0,0,0);const e=ad.distanceTo(t.center);return ai.radius=.7071067811865476+e,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(zs.x=i.normal.x>0?t.max.x:t.min.x,zs.y=i.normal.y>0?t.max.y:t.min.y,zs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(zs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const rl=new de;class ho{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const a=e[i];rl.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[i]===void 0&&(n[i]=new ls),n[i].setFromProjectionMatrix(rl,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ls),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new ho().copy(this)}}class fo extends Jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const _a=new D,xa=new D,ol=new de,Ji=new co,Bs=new ds,er=new D,ll=new D;class Ec extends ze{constructor(t=new se,e=new fo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,a=e.count;i<a;i++)_a.fromBufferAttribute(e,i-1),xa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=_a.distanceTo(xa);t.setAttribute("lineDistance",new Bt(n,1))}else Ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(i),Bs.radius+=a,t.ray.intersectsSphere(Bs)===!1)return;ol.copy(i).invert(),Ji.copy(t.ray).applyMatrix4(ol);const o=a/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=d,m=g-1;v<m;v+=c){const p=h.getX(v),x=h.getX(v+1),M=ks(this,t,Ji,l,p,x,v);M&&e.push(M)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(d),p=ks(this,t,Ji,l,v,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let v=d,m=g-1;v<m;v+=c){const p=ks(this,t,Ji,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=ks(this,t,Ji,l,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function ks(s,t,e,n,i,a,r){const o=s.geometry.attributes.position;if(_a.fromBufferAttribute(o,i),xa.fromBufferAttribute(o,a),e.distanceSqToSegment(_a,xa,er,ll)>n)return;er.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(er);if(!(c<t.near||c>t.far))return{distance:c,point:ll.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const cl=new D,hl=new D;class rd extends Ec{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,a=e.count;i<a;i+=2)cl.fromBufferAttribute(e,i),hl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+cl.distanceTo(hl);t.setAttribute("lineDistance",new Bt(n,1))}else Ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Di extends Jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const dl=new de,Zr=new co,Gs=new ds,Hs=new D;class es extends ze{constructor(t=new se,e=new Di){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere),Gs.applyMatrix4(i),Gs.radius+=a,t.ray.intersectsSphere(Gs)===!1)return;dl.copy(i).invert(),Zr.copy(t.ray).applyMatrix4(dl);const o=a/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let g=f,v=d;g<v;g++){const m=c.getX(g);Hs.fromBufferAttribute(u,m),fl(Hs,m,l,i,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let g=f,v=d;g<v;g++)Hs.fromBufferAttribute(u,g),fl(Hs,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function fl(s,t,e,n,i,a,r){const o=Zr.distanceSqToPoint(s);if(o<e){const l=new D;Zr.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class wc extends Oe{constructor(t=[],e=Kn,n,i,a,r,o,l,c,h){super(t,e,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wn extends Oe{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Oi extends Oe{constructor(t,e,n=bn,i,a,r,o=ye,l=ye,c,h=zn,u=1){if(h!==zn&&h!==Pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Tc extends Oi{constructor(t,e=bn,n=Kn,i,a,r=ye,o=ye,l,c=zn){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Ac extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class me extends se{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,a,4),g("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function g(v,m,p,x,M,S,A,E,_,y,P){const L=S/_,U=A/y,F=S/2,N=A/2,k=E/2,V=_+1,Z=y+1;let B=0,J=0;const Y=new D;for(let it=0;it<Z;it++){const lt=it*U-N;for(let vt=0;vt<V;vt++){const kt=vt*L-F;Y[v]=kt*x,Y[m]=lt*M,Y[p]=k,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[p]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(vt/_),u.push(1-it/y),B+=1}}for(let it=0;it<y;it++)for(let lt=0;lt<_;lt++){const vt=f+lt+V*it,kt=f+lt+V*(it+1),tt=f+(lt+1)+V*(it+1),ft=f+(lt+1)+V*it;l.push(vt,kt,ft),l.push(kt,tt,ft),J+=6}o.addGroup(d,J,P),d+=J,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ri extends se{constructor(t=1,e=1,n=4,i=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:a},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),a=Math.max(1,Math.floor(a));const r=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+a,v=i+1,m=new D,p=new D;for(let x=0;x<=g;x++){let M=0,S=0,A=0,E=0;if(x<=n){const P=x/n,L=P*Math.PI/2;S=-h-t*Math.cos(L),A=t*Math.sin(L),E=-t*Math.cos(L),M=P*u}else if(x<=n+a){const P=(x-n)/a;S=-h+P*e,A=t,E=0,M=u+P*f}else{const P=(x-n-a)/n,L=P*Math.PI/2;S=h+t*Math.sin(L),A=t*Math.cos(L),E=t*Math.sin(L),M=u+f+P*u}const _=Math.max(0,Math.min(1,M/d));let y=0;x===0?y=-.5/i:x===g&&(y=.5/i);for(let P=0;P<=i;P++){const L=P/i,U=L*Math.PI*2,F=Math.sin(U),N=Math.cos(U);p.x=-A*N,p.y=S,p.z=A*F,o.push(p.x,p.y,p.z),m.set(-A*N,E,A*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(L+y,_)}if(x>0){const P=(x-1)*v;for(let L=0;L<i;L++){const U=P+L,F=P+L+1,N=x*v+L,k=x*v+L+1;r.push(U,F,N),r.push(F,k,N)}}}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class uo extends se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new D,h=new Nt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class en extends se{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;x(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function x(){const S=new D,A=new D;let E=0;const _=(e-t)/n;for(let y=0;y<=a;y++){const P=[],L=y/a,U=L*(e-t)+t;for(let F=0;F<=i;F++){const N=F/i,k=N*l+o,V=Math.sin(k),Z=Math.cos(k);A.x=U*V,A.y=-L*n+m,A.z=U*Z,u.push(A.x,A.y,A.z),S.set(V,_,Z).normalize(),f.push(S.x,S.y,S.z),d.push(N,1-L),P.push(g++)}v.push(P)}for(let y=0;y<i;y++)for(let P=0;P<a;P++){const L=v[P][y],U=v[P+1][y],F=v[P+1][y+1],N=v[P][y+1];(t>0||P!==0)&&(h.push(L,U,N),E+=3),(e>0||P!==a-1)&&(h.push(U,F,N),E+=3)}c.addGroup(p,E,0),p+=E}function M(S){const A=g,E=new Nt,_=new D;let y=0;const P=S===!0?t:e,L=S===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*L,0),f.push(0,L,0),d.push(.5,.5),g++;const U=g;for(let F=0;F<=i;F++){const k=F/i*l+o,V=Math.cos(k),Z=Math.sin(k);_.x=P*Z,_.y=m*L,_.z=P*V,u.push(_.x,_.y,_.z),f.push(0,L,0),E.x=V*.5+.5,E.y=Z*.5*L+.5,d.push(E.x,E.y),g++}for(let F=0;F<i;F++){const N=A+F,k=U+F;S===!0?h.push(k,k+1,N):h.push(k+1,k,N),y+=3}c.addGroup(p,y,S===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class po extends se{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],r=[];o(i),c(n),h(),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(a.slice(),3)),this.setAttribute("uv",new Bt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const M=new D,S=new D,A=new D;for(let E=0;E<e.length;E+=3)d(e[E+0],M),d(e[E+1],S),d(e[E+2],A),l(M,S,A,x)}function l(x,M,S,A){const E=A+1,_=[];for(let y=0;y<=E;y++){_[y]=[];const P=x.clone().lerp(S,y/E),L=M.clone().lerp(S,y/E),U=E-y;for(let F=0;F<=U;F++)F===0&&y===E?_[y][F]=P:_[y][F]=P.clone().lerp(L,F/U)}for(let y=0;y<E;y++)for(let P=0;P<2*(E-y)-1;P++){const L=Math.floor(P/2);P%2===0?(f(_[y][L+1]),f(_[y+1][L]),f(_[y][L])):(f(_[y][L+1]),f(_[y+1][L+1]),f(_[y+1][L]))}}function c(x){const M=new D;for(let S=0;S<a.length;S+=3)M.x=a[S+0],M.y=a[S+1],M.z=a[S+2],M.normalize().multiplyScalar(x),a[S+0]=M.x,a[S+1]=M.y,a[S+2]=M.z}function h(){const x=new D;for(let M=0;M<a.length;M+=3){x.x=a[M+0],x.y=a[M+1],x.z=a[M+2];const S=m(x)/2/Math.PI+.5,A=p(x)/Math.PI+.5;r.push(S,1-A)}g(),u()}function u(){for(let x=0;x<r.length;x+=6){const M=r[x+0],S=r[x+2],A=r[x+4],E=Math.max(M,S,A),_=Math.min(M,S,A);E>.9&&_<.1&&(M<.2&&(r[x+0]+=1),S<.2&&(r[x+2]+=1),A<.2&&(r[x+4]+=1))}}function f(x){a.push(x.x,x.y,x.z)}function d(x,M){const S=x*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function g(){const x=new D,M=new D,S=new D,A=new D,E=new Nt,_=new Nt,y=new Nt;for(let P=0,L=0;P<a.length;P+=9,L+=6){x.set(a[P+0],a[P+1],a[P+2]),M.set(a[P+3],a[P+4],a[P+5]),S.set(a[P+6],a[P+7],a[P+8]),E.set(r[L+0],r[L+1]),_.set(r[L+2],r[L+3]),y.set(r[L+4],r[L+5]),A.copy(x).add(M).add(S).divideScalar(3);const U=m(A);v(E,L+0,x,U),v(_,L+2,M,U),v(y,L+4,S,U)}}function v(x,M,S,A){A<0&&x.x===1&&(r[M]=x.x-1),S.x===0&&S.z===0&&(r[M]=A/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new po(t.vertices,t.indices,t.radius,t.detail)}}const Vs=new D,Ws=new D,nr=new D,Xs=new Mn;class od extends se{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),a=Math.cos(oa*e),r=t.getIndex(),o=t.getAttribute("position"),l=r?r.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let g=0;g<l;g+=3){r?(c[0]=r.getX(g),c[1]=r.getX(g+1),c[2]=r.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:v,b:m,c:p}=Xs;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Xs.getNormal(nr),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){const M=(x+1)%3,S=u[x],A=u[M],E=Xs[h[x]],_=Xs[h[M]],y=`${S}_${A}`,P=`${A}_${S}`,L=f.get(P);L?(nr.dot(L.normal)<=a&&(d.push(E.x,E.y,E.z),d.push(_.x,_.y,_.z)),f.set(P,null)):f.has(y)||f.set(y,{index0:c[x],index1:c[M],normal:nr.clone()})}}for(const g of f.values())if(g){const{index0:v,index1:m}=g;Vs.fromBufferAttribute(o,v),Ws.fromBufferAttribute(o,m),d.push(Vs.x,Vs.y,Vs.z),d.push(Ws.x,Ws.y,Ws.z)}this.setAttribute("position",new Bt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class zi extends po{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zi(t.radius,t.detail)}}class Ye extends se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const x=p*f-r;for(let M=0;M<c;M++){const S=M*u-a;g.push(S,-x,0),v.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const M=x+c*p,S=x+c*(p+1),A=x+1+c*(p+1),E=x+1+c*p;d.push(M,S,E),d.push(S,A,E)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.width,t.height,t.widthSegments,t.heightSegments)}}class cs extends se{constructor(t=.5,e=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new D,g=new Nt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=a+m/n*r;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const x=p+m,M=x,S=x+n+1,A=x+n+2,E=x+1;o.push(M,S,E),o.push(S,A,E)}}this.setIndex(o),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ci extends se{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const x=[],M=p/n,S=r+M*o,A=t*Math.cos(S),E=Math.sqrt(t*t-A*A);let _=0;p===0&&r===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){const P=y/e,L=i+P*a;u.x=-E*Math.cos(L),u.y=A,u.z=E*Math.sin(L),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(P+_,1-M),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const M=h[p][x+1],S=h[p][x],A=h[p+1][x],E=h[p+1][x+1];(p!==0||r>0)&&d.push(M,S,E),(p!==n-1||l<Math.PI)&&d.push(S,A,E)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class fs extends se{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],f=new D,d=new D,g=new D;for(let v=0;v<=n;v++){const m=r+v/n*o;for(let p=0;p<=i;p++){const x=p/i*a;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(p/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){const p=(i+1)*v+m-1,x=(i+1)*(v-1)+m-1,M=(i+1)*(v-1)+m,S=(i+1)*v+m;l.push(p,x,S),l.push(x,M,S)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Bi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(ul(i))i.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(ul(i[0])){const a=[];for(let r=0,o=i.length;r<o;r++)a[r]=i[r].clone();t[e][n]=a}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Xe(s){const t={};for(let e=0;e<s.length;e++){const n=Bi(s[e]);for(const i in n)t[i]=n[i]}return t}function ul(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ld(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Rc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const cd={clone:Bi,merge:Xe};var hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hd,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bi(t.uniforms),this.uniformsGroups=ld(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new de().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class fd extends Bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pe extends Jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ud extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pd extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class mo extends ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class md extends mo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ir=new de,pl=new D,ml=new D;class Cc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;pl.setFromMatrixPosition(t.matrixWorld),e.position.copy(pl),ml.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ml),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){ir.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ir,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=i?i.z/a.x:1,o=i?i.w/a.y:1,l=i?i.x/a.x:0,c=i?i.y/a.y:0;t.coordinateSystem===os||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ir)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const qs=new D,Ys=new ki,mn=new D;class Lc extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qs,Ys,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,Ys,mn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(qs,Ys,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,Ys,mn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}}const Wn=new D,gl=new Nt,_l=new Nt;class sn extends Lc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,gl,_l),e.subVectors(_l,gl)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(oa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class gd extends Cc{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}}class _d extends mo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new gd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Pc extends Lc{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class xd extends Cc{constructor(){super(new Pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xl extends mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new xd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ti=-90,Ai=1;class go extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new sn(Ti,Ai,t,e);i.layers=this.layers,this.add(i);const a=new sn(Ti,Ai,t,e);a.layers=this.layers,this.add(a);const r=new sn(Ti,Ai,t,e);r.layers=this.layers,this.add(r);const o=new sn(Ti,Ai,t,e);o.layers=this.layers,this.add(o);const l=new sn(Ti,Ai,t,e);l.layers=this.layers,this.add(l);const c=new sn(Ti,Ai,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===os)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class vd extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Md{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ot("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function vl(s,t,e,n){const i=Sd(n);switch(e){case oc:return s*t;case cc:return s*t/i.components*i.byteLength;case so:return s*t/i.components*i.byteLength;case li:return s*t*2/i.components*i.byteLength;case ao:return s*t*2/i.components*i.byteLength;case lc:return s*t*3/i.components*i.byteLength;case Sn:return s*t*4/i.components*i.byteLength;case ro:return s*t*4/i.components*i.byteLength;case ia:case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case aa:case ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gr:case xr:return Math.max(s,16)*Math.max(t,8)/4;case mr:case _r:return Math.max(s,8)*Math.max(t,8)/2;case vr:case Mr:case yr:case br:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Sr:case ha:case Er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ar:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Rr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Cr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Lr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Pr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Dr:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ir:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Nr:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ur:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Fr:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Or:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case zr:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Br:case kr:case Gr:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Hr:case Vr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case da:case Wr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sd(s){switch(s){case tn:case ic:return{byteLength:1,components:1};case rs:case sc:case En:return{byteLength:2,components:1};case no:case io:return{byteLength:2,components:4};case bn:case eo:case an:return{byteLength:4,components:1};case ac:case rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jr}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jr);function Dc(){let s=null,t=!1,e=null,n=null;function i(a,r){n=s.requestAnimationFrame(i),e(a,r)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function yd(s){const t=new WeakMap;function e(l,c){const h=l.array,u=l.usage,f=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){const u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(i);let d=0;for(let g=1;g<f.length;g++){const v=f[d],m=f[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,v=f.length;g<v;g++){const m=f[g];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:a,remove:r,update:o}}var bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ed=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Fd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Od=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,qd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Yd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,mf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_f=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,yf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,If=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Of=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,kf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,jf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,su=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,au=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ru=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ou=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,lu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,cu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hu=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,du=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fu=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,uu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gu=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,_u=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xu=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Su=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eu=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tu=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Au=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ru=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Lu=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Pu=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Du=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Iu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uu=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fu=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ou=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zu=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bu=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ku=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gu=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hu=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vu=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Wu=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xu=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qu=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yu=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Zu=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ku=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$u=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ju=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Qu=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ju=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ep=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,np=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xt={alphahash_fragment:bd,alphahash_pars_fragment:Ed,alphamap_fragment:wd,alphamap_pars_fragment:Td,alphatest_fragment:Ad,alphatest_pars_fragment:Rd,aomap_fragment:Cd,aomap_pars_fragment:Ld,batching_pars_vertex:Pd,batching_vertex:Dd,begin_vertex:Id,beginnormal_vertex:Nd,bsdfs:Ud,iridescence_fragment:Fd,bumpmap_pars_fragment:Od,clipping_planes_fragment:zd,clipping_planes_pars_fragment:Bd,clipping_planes_pars_vertex:kd,clipping_planes_vertex:Gd,color_fragment:Hd,color_pars_fragment:Vd,color_pars_vertex:Wd,color_vertex:Xd,common:qd,defaultnormal_vertex:Yd,displacementmap_pars_vertex:Zd,displacementmap_vertex:Kd,emissivemap_fragment:$d,emissivemap_pars_fragment:Jd,colorspace_fragment:Qd,colorspace_pars_fragment:jd,envmap_fragment:tf,envmap_common_pars_fragment:ef,envmap_pars_fragment:nf,envmap_pars_vertex:sf,envmap_physical_pars_fragment:mf,envmap_vertex:af,fog_vertex:rf,fog_pars_vertex:of,fog_fragment:lf,fog_pars_fragment:cf,gradientmap_pars_fragment:hf,lightmap_pars_fragment:df,lights_lambert_fragment:ff,lights_lambert_pars_fragment:uf,lights_pars_begin:pf,lights_toon_fragment:gf,lights_toon_pars_fragment:_f,lights_phong_fragment:xf,lights_phong_pars_fragment:vf,lights_physical_fragment:Mf,lights_physical_pars_fragment:Sf,lights_fragment_begin:yf,lights_fragment_maps:bf,lights_fragment_end:Ef,lightprobes_pars_fragment:wf,logdepthbuf_fragment:Tf,logdepthbuf_pars_fragment:Af,logdepthbuf_pars_vertex:Rf,logdepthbuf_vertex:Cf,map_fragment:Lf,map_pars_fragment:Pf,map_particle_fragment:Df,map_particle_pars_fragment:If,metalnessmap_fragment:Nf,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Ff,morphcolor_vertex:Of,morphnormal_vertex:zf,morphtarget_pars_vertex:Bf,morphtarget_vertex:kf,normal_fragment_begin:Gf,normal_fragment_maps:Hf,normal_pars_fragment:Vf,normal_pars_vertex:Wf,normal_vertex:Xf,normalmap_pars_fragment:qf,clearcoat_normal_fragment_begin:Yf,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:Kf,iridescence_pars_fragment:$f,opaque_fragment:Jf,packing:Qf,premultiplied_alpha_fragment:jf,project_vertex:tu,dithering_fragment:eu,dithering_pars_fragment:nu,roughnessmap_fragment:iu,roughnessmap_pars_fragment:su,shadowmap_pars_fragment:au,shadowmap_pars_vertex:ru,shadowmap_vertex:ou,shadowmask_pars_fragment:lu,skinbase_vertex:cu,skinning_pars_vertex:hu,skinning_vertex:du,skinnormal_vertex:fu,specularmap_fragment:uu,specularmap_pars_fragment:pu,tonemapping_fragment:mu,tonemapping_pars_fragment:gu,transmission_fragment:_u,transmission_pars_fragment:xu,uv_pars_fragment:vu,uv_pars_vertex:Mu,uv_vertex:Su,worldpos_vertex:yu,background_vert:bu,background_frag:Eu,backgroundCube_vert:wu,backgroundCube_frag:Tu,cube_vert:Au,cube_frag:Ru,depth_vert:Cu,depth_frag:Lu,distance_vert:Pu,distance_frag:Du,equirect_vert:Iu,equirect_frag:Nu,linedashed_vert:Uu,linedashed_frag:Fu,meshbasic_vert:Ou,meshbasic_frag:zu,meshlambert_vert:Bu,meshlambert_frag:ku,meshmatcap_vert:Gu,meshmatcap_frag:Hu,meshnormal_vert:Vu,meshnormal_frag:Wu,meshphong_vert:Xu,meshphong_frag:qu,meshphysical_vert:Yu,meshphysical_frag:Zu,meshtoon_vert:Ku,meshtoon_frag:$u,points_vert:Ju,points_frag:Qu,shadow_vert:ju,shadow_frag:tp,sprite_vert:ep,sprite_frag:np};class _o extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new wc(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new me(5,5,5),a=new Bn({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Ii});a.uniforms.tEquirect.value=e;const r=new ht(i,a),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Ke),new go(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}class Ic{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new go(1,10,null),this._boxMesh=new ht(new me(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Kn||t.mapping===oi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sl(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ml(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const i=this._boxMesh,a=this._cubeCamera;i.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ml(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function va(s,t,e){return new _o(s,{minFilter:Ui,generateMipmaps:t,type:En,colorSpace:fa,depthBuffer:e})}function Gi(s,t,e){return new Bn({name:s,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:qe,blending:Ii,depthTest:!1,depthWrite:!1})}function Ml(s){return Gi(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Sl(s){return Gi(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const ip=256,yl=256,sp=512;class ap{constructor(t){this._cubeMapGenerator=new Ic(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const i=e*9-1,a=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Yr(6/a),16),ip),o=Math.min(2*r,yl),l=2/o,c=2/r,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=va(r,!1,!1),n.texture.minFilter=Ke);const u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=rp());const f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,i=t.mapping===Kn||t.mapping===oi?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(Yr(i),yl),sp);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=va(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function rp(){return Gi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const xt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},vn={basic:{uniforms:Xe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Xe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Xe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Xe([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Xe([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Xe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Xe([xt.points,xt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Xe([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Xe([xt.common,xt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Xe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Xe([xt.sprite,xt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:Xe([xt.common,xt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:Xe([xt.lights,xt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};vn.physical={uniforms:Xe([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const Zs={r:0,b:0,g:0},op=new de,Nc=new Gt;Nc.set(-1,0,0,0,1,0,0,0,1);function lp(s,t,e,n,i,a){const r=new Vt(0);let o=i===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function v(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){const _=E.mapping;(_===Kn||_===oi||_===ea||_===na)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(A):E=t.get(E)}return E}function m(A){const E=A.background;let _=d.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(A,_));const y=A.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==y){const P=E.image;if(!(P&&(E.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new ap(s)),_.renderTarget=g.fromTexture(E,y,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=y}return _.renderTarget.texture}function p(A){let E=!1;const _=v(A);_===null?M(r,o):_&&_.isColor&&(M(_,1),E=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(A,E){const _=v(E);_&&_.isCubeTexture?(c===void 0&&(c=new ht(new me(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Bi(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(op.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nc),c.material.toneMapped=$t.getTransfer(_.colorSpace)!==ne,(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ht(new Ye(2,2),new Bn({name:"BackgroundMaterial",uniforms:Bi(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=$t.getTransfer(_.colorSpace)!==ne,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,E){A.getRGB(Zs,Rc(s)),e.buffers.color.setClear(Zs.r,Zs.g,Zs.b,E,a)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return r},setClearColor:function(A,E=1){r.set(A),o=E,M(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(r,o)},render:p,addToRenderList:x,dispose:S}}function cp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let a=i,r=!1;function o(U,F,N,k,V){let Z=!1;const B=u(U,k,N,F);a!==B&&(a=B,c(a.object)),Z=d(U,k,N,V),Z&&g(U,k,N,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,S(U,F,N,k),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function u(U,F,N,k){const V=k.wireframe===!0;let Z=n[F.id];Z===void 0&&(Z={},n[F.id]=Z);const B=U.isInstancedMesh===!0?U.id:0;let J=Z[B];J===void 0&&(J={},Z[B]=J);let Y=J[N.id];Y===void 0&&(Y={},J[N.id]=Y);let it=Y[V];return it===void 0&&(it=f(l()),Y[V]=it),it}function f(U){const F=[],N=[],k=[];for(let V=0;V<e;V++)F[V]=0,N[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:k,object:U,attributes:{},index:null}}function d(U,F,N,k){const V=a.attributes,Z=F.attributes;let B=0;const J=N.getAttributes();for(const Y in J)if(J[Y].location>=0){const lt=V[Y];let vt=Z[Y];if(vt===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(vt=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(vt=U.instanceColor)),lt===void 0||lt.attribute!==vt||vt&&lt.data!==vt.data)return!0;B++}return a.attributesNum!==B||a.index!==k}function g(U,F,N,k){const V={},Z=F.attributes;let B=0;const J=N.getAttributes();for(const Y in J)if(J[Y].location>=0){let lt=Z[Y];lt===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(lt=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(lt=U.instanceColor));const vt={};vt.attribute=lt,lt&&lt.data&&(vt.data=lt.data),V[Y]=vt,B++}a.attributes=V,a.attributesNum=B,a.index=k}function v(){const U=a.newAttributes;for(let F=0,N=U.length;F<N;F++)U[F]=0}function m(U){p(U,0)}function p(U,F){const N=a.newAttributes,k=a.enabledAttributes,V=a.attributeDivisors;N[U]=1,k[U]===0&&(s.enableVertexAttribArray(U),k[U]=1),V[U]!==F&&(s.vertexAttribDivisor(U,F),V[U]=F)}function x(){const U=a.newAttributes,F=a.enabledAttributes;for(let N=0,k=F.length;N<k;N++)F[N]!==U[N]&&(s.disableVertexAttribArray(N),F[N]=0)}function M(U,F,N,k,V,Z,B){B===!0?s.vertexAttribIPointer(U,F,N,V,Z):s.vertexAttribPointer(U,F,N,k,V,Z)}function S(U,F,N,k){v();const V=k.attributes,Z=N.getAttributes(),B=F.defaultAttributeValues;for(const J in Z){const Y=Z[J];if(Y.location>=0){let it=V[J];if(it===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(it=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(it=U.instanceColor)),it!==void 0){const lt=it.normalized,vt=it.itemSize,kt=t.get(it);if(kt===void 0)continue;const tt=kt.buffer,ft=kt.type,St=kt.bytesPerElement,At=ft===s.INT||ft===s.UNSIGNED_INT||it.gpuType===eo;if(it.isInterleavedBufferAttribute){const _t=it.data,zt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,xe=it.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Pt=0;Pt<Y.locationSize;Pt++)p(Y.location+Pt,_t.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Pt=0;Pt<Y.locationSize;Pt++)m(Y.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let Pt=0;Pt<Y.locationSize;Pt++)M(Y.location+Pt,vt/Y.locationSize,ft,lt,zt*St,(xe+vt/Y.locationSize*Pt)*St,At)}else{if(it.isInstancedBufferAttribute){for(let _t=0;_t<Y.locationSize;_t++)p(Y.location+_t,it.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let _t=0;_t<Y.locationSize;_t++)m(Y.location+_t);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let _t=0;_t<Y.locationSize;_t++)M(Y.location+_t,vt/Y.locationSize,ft,lt,vt*St,vt/Y.locationSize*_t*St,At)}}else if(B!==void 0){const lt=B[J];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(Y.location,lt);break;case 3:s.vertexAttrib3fv(Y.location,lt);break;case 4:s.vertexAttrib4fv(Y.location,lt);break;default:s.vertexAttrib1fv(Y.location,lt)}}}}x()}function A(){P();for(const U in n){const F=n[U];for(const N in F){const k=F[N];for(const V in k){const Z=k[V];for(const B in Z)h(Z[B].object),delete Z[B];delete k[V]}}delete n[U]}}function E(U){if(n[U.id]===void 0)return;const F=n[U.id];for(const N in F){const k=F[N];for(const V in k){const Z=k[V];for(const B in Z)h(Z[B].object),delete Z[B];delete k[V]}}delete n[U.id]}function _(U){for(const F in n){const N=n[F];for(const k in N){const V=N[k];if(V[U.id]===void 0)continue;const Z=V[U.id];for(const B in Z)h(Z[B].object),delete Z[B];delete V[U.id]}}}function y(U){for(const F in n){const N=n[F],k=U.isInstancedMesh===!0?U.id:0,V=N[k];if(V!==void 0){for(const Z in V){const B=V[Z];for(const J in B)h(B[J].object),delete B[J];delete V[Z]}delete N[k],Object.keys(N).length===0&&delete n[F]}}}function P(){L(),r=!0,a!==i&&(a=i,c(a.object))}function L(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function hp(s,t,e){let n;function i(l){n=l}function a(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function dp(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(_){return!(_!==Sn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const y=_===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==tn&&_!==an&&!y&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:S,maxSamples:A,samples:E}}function fp(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new Xn,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||a&&!m)a?h(null):c();else{const x=a?0:n,M=x*4;let S=p.clippingState||null;l.value=S,S=h(g,f,M,d);for(let A=0;A!==M;++A)S[A]=e[A];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,S=d;M!==v;++M,S+=4)r.copy(u[M]).applyMatrix4(x,o),r.normal.toArray(m,S),m[S+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}const bl=256,up=3,pp=20,Uc=256,Fc=16,mp=3,gp=new D,_p=new Vt;class Ma{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ic(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,a={}){const{size:r=256,position:o=gp}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(_p));const m=new go(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bl,Yr(t))}_fromTexture(t,e){t.mapping===Kn||t.mapping===oi?this._setSize(t.image.length===0?bl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=va(t,!1,!1),n=Math.log2(t)-up;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=va(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xp(),this._integrationMaterial=vp());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/Fc);for(let r=0;r<=n;r++){const o=Ma.lodToRoughness(r,n);if(r>n-mp)a.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Uc*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Mp());const n=this._blurMaterial,i=n.uniforms,a=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,n)}}function xp(){return Gi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vp(){return Gi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Mp(){return Gi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Sp(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?r(f):a(f)}function a(f){if(f&&f.isTexture){const d=f.mapping;if(d===ea||d===na)if(t.has(f)){const g=t.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const v=new _o(g.height);return v.fromEquirectangularTexture(s,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,g=d===ea||d===na,v=d===Kn||d===oi;if(g||v){let m=e.get(f);const p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Ma(s)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const x=f.image;return g&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Ma(s)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===ea?f.mapping=Kn:d===na&&(f.mapping=oi),f}function l(f){let d=0;const g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function c(f){const d=f.target;d.removeEventListener("dispose",c);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function yp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&In("WebGLRenderer: "+n+" extension not supported."),i}}}function bp(s,t,e,n){const i={},a=new WeakMap,r=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete i[g.id],r.unregister(g);const v=a.get(g);v&&(t.remove(v),a.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),r.register(v,v.id,v),e.memory.geometries++),v}function h(g){const v=g.attributes;for(const m in v)t.update(v[m],s.ARRAY_BUFFER)}function u(g){const v=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const x=v!==null?v.count:m.count-1,M=m.count>=65535?Sc:Mc,S=new M(Math.ceil(x/3)*6,1),A=S.array;if(v!==null){const _=v.array;p=v.version;for(let y=0,P=0;y<x;y+=3){const L=_[y+0],U=_[y+1],F=_[y+2];A[P++]=L,A[P++]=U,A[P++]=U,A[P++]=F,A[P++]=F,A[P++]=L}}else{p=m.version;for(let _=0,y=0;_<x;_+=3){const P=_+0,L=_+1,U=_+2;A[y++]=P,A[y++]=L,A[y++]=L,A[y++]=U,A[y++]=U,A[y++]=P}}S.version=p;const E=a.get(g);E&&t.remove(E),a.set(g,S)}function f(g){const v=a.get(g);if(v){const m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return a.get(g)}function d(){for(const g in i){const v=i[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Ep(s,t,e){let n;function i(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,f){s.drawElements(n,f,a,u*r),e.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,a,u*r,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:jt("WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Tp(s,t,e){const n=new WeakMap,i=new ge;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let L=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",L)};var d=L;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),v===!0&&(S=2),m===!0&&(S=3);let A=o.attributes.position.count*S,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const _=new Float32Array(A*E*4*u),y=new _c(_,A,E,u);y.type=an,y.needsUpdate=!0;const P=S*4;for(let U=0;U<u;U++){const F=p[U],N=x[U],k=M[U],V=A*E*4*U;for(let Z=0;Z<F.count;Z++){const B=Z*P;g===!0&&(i.fromBufferAttribute(F,Z),_[V+B+0]=i.x,_[V+B+1]=i.y,_[V+B+2]=i.z,_[V+B+3]=0),v===!0&&(i.fromBufferAttribute(N,Z),_[V+B+4]=i.x,_[V+B+5]=i.y,_[V+B+6]=i.z,_[V+B+7]=0),m===!0&&(i.fromBufferAttribute(k,Z),_[V+B+8]=i.x,_[V+B+9]=i.y,_[V+B+10]=i.z,_[V+B+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:y,size:new Nt(A,E)},n.set(o,f),o.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:a}}function Ap(s,t,e,n,i){let a=new WeakMap;function r(c){const h=i.render.frame,u=c.geometry,f=t.get(c,u);if(a.get(f)!==h&&(t.update(f),a.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return f}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const Rp={[$l]:"LINEAR_TONE_MAPPING",[Jl]:"REINHARD_TONE_MAPPING",[Ql]:"CINEON_TONE_MAPPING",[to]:"ACES_FILMIC_TONE_MAPPING",[tc]:"AGX_TONE_MAPPING",[ec]:"NEUTRAL_TONE_MAPPING",[jl]:"CUSTOM_TONE_MAPPING"};function Cp(s,t,e,n,i,a){const r=new yn(t,e,{type:s,depthBuffer:i,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new se;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));const u=new fd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ht(h,u),d=new Pc(-1,1,1,-1,0,1);let g=null,v=null,m=!1,p,x=null,M=[],S=!1,A=performance.now();this.setSize=function(E,_){r.setSize(E,_),o!==null&&o.setSize(E,_),l!==null&&l.setSize(E,_);for(let y=0;y<M.length;y++){const P=M[y];P.setSize&&P.setSize(E,_)}},this.setEffects=function(E){M=E,S=M.length>0&&M[0].isRenderPass===!0;const _=r.width,y=r.height;M.length>0&&o===null&&(o=new yn(_,y,{type:En,depthBuffer:!1,stencilBuffer:!1}),l=new yn(_,y,{type:En,depthBuffer:!1,stencilBuffer:!1}));const P=i===!0&&M.some(L=>L.needsDepthTexture===!0);P!==(r.depthTexture!==null)&&(P===!0&&c===null&&(c=new Oi(_,y),a===!0&&(c.format=Pn,c.type=Fi)),r.dispose(),r.depthTexture=P?c:null,r.resolveDepthBuffer=P,r.storeMultisampledDepthBuffer=P);for(let L=0;L<M.length;L++){const U=M[L];U.setSize&&U.setSize(_,y),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(E,_){if(m||E.toneMapping===Fn&&M.length===0)return!1;if(x=_,_!==null){const y=_.width,P=_.height;(r.width!==y||r.height!==P)&&this.setSize(y,P)}return S===!1&&E.setRenderTarget(r),p=E.toneMapping,E.toneMapping=Fn,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=p,m=!0;const _=performance.now(),y=(_-A)/1e3;A=_;let P=r,L=o;for(let U=0;U<M.length;U++){const F=M[U];F.enabled!==!1&&(F.render(E,L,P,y),F.needsSwap!==!1&&(P=L,L=L===o?l:o))}if(g!==E.outputColorSpace||v!==E.toneMapping){g=E.outputColorSpace,v=E.toneMapping,u.defines={},$t.getTransfer(g)===ne&&(u.defines.SRGB_TRANSFER="");const U=Rp[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,E.setRenderTarget(x),E.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Oc=new Oe,zc=new Oi(1,1),Bc=new Tc(1),kc=new _c,Gc=new Bh,Hc=new wc,El=[],wl=[],Tl=new Float32Array(16),Al=new Float32Array(9),Rl=new Float32Array(4);function Hi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=El[i];if(a===void 0&&(a=new Float32Array(i),El[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Re(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ce(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ba(s,t){let e=wl[t];e===void 0&&(e=new Int32Array(t),wl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Lp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Pp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2fv(this.addr,t),Ce(e,t)}}function Dp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;s.uniform3fv(this.addr,t),Ce(e,t)}}function Ip(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4fv(this.addr,t),Ce(e,t)}}function Np(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Rl.set(n),s.uniformMatrix2fv(this.addr,!1,Rl),Ce(e,n)}}function Up(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Al.set(n),s.uniformMatrix3fv(this.addr,!1,Al),Ce(e,n)}}function Fp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Tl.set(n),s.uniformMatrix4fv(this.addr,!1,Tl),Ce(e,n)}}function Op(s,t){const e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2iv(this.addr,t),Ce(e,t)}}function Bp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3iv(this.addr,t),Ce(e,t)}}function kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4iv(this.addr,t),Ce(e,t)}}function Gp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2uiv(this.addr,t),Ce(e,t)}}function Vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3uiv(this.addr,t),Ce(e,t)}}function Wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4uiv(this.addr,t),Ce(e,t)}}function Ea(s){return s.version===0&&(s.compareFunction=fc,s.needsUpdate=!0),s}function Xp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?a=Ea(zc):a=Oc,e.setTexture2D(t||a,i)}function qp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Gc,i)}function Yp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ea(Bc):a=Hc,e.setTextureCube(t||a,i)}function Zp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||kc,i)}function Kp(s){switch(s){case 5126:return Lp;case 35664:return Pp;case 35665:return Dp;case 35666:return Ip;case 35674:return Np;case 35675:return Up;case 35676:return Fp;case 5124:case 35670:return Op;case 35667:case 35671:return zp;case 35668:case 35672:return Bp;case 35669:case 35673:return kp;case 5125:return Gp;case 36294:return Hp;case 36295:return Vp;case 36296:return Wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Xp;case 35679:case 36299:case 36307:return qp;case 35680:case 36300:case 36308:case 36293:return Yp;case 36289:case 36303:case 36311:case 36292:return Zp}}function $p(s,t){s.uniform1fv(this.addr,t)}function Jp(s,t){const e=Hi(t,this.size,2);s.uniform2fv(this.addr,e)}function Qp(s,t){const e=Hi(t,this.size,3);s.uniform3fv(this.addr,e)}function jp(s,t){const e=Hi(t,this.size,4);s.uniform4fv(this.addr,e)}function tm(s,t){const e=Hi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function em(s,t){const e=Hi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function nm(s,t){const e=Hi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function im(s,t){s.uniform1iv(this.addr,t)}function sm(s,t){s.uniform2iv(this.addr,t)}function am(s,t){s.uniform3iv(this.addr,t)}function rm(s,t){s.uniform4iv(this.addr,t)}function om(s,t){s.uniform1uiv(this.addr,t)}function lm(s,t){s.uniform2uiv(this.addr,t)}function cm(s,t){s.uniform3uiv(this.addr,t)}function hm(s,t){s.uniform4uiv(this.addr,t)}function dm(s,t,e){const n=this.cache,i=t.length,a=ba(e,i);Re(n,a)||(s.uniform1iv(this.addr,a),Ce(n,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=Ea(zc):r=Oc;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||r,a[o])}function fm(s,t,e){const n=this.cache,i=t.length,a=ba(e,i);Re(n,a)||(s.uniform1iv(this.addr,a),Ce(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Gc,a[r])}function um(s,t,e){const n=this.cache,i=t.length,a=ba(e,i);Re(n,a)||(s.uniform1iv(this.addr,a),Ce(n,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ea(Bc):r=Hc;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||r,a[o])}function pm(s,t,e){const n=this.cache,i=t.length,a=ba(e,i);Re(n,a)||(s.uniform1iv(this.addr,a),Ce(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||kc,a[r])}function mm(s){switch(s){case 5126:return $p;case 35664:return Jp;case 35665:return Qp;case 35666:return jp;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return am;case 35669:case 35673:return rm;case 5125:return om;case 36294:return lm;case 36295:return cm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return dm;case 35679:case 36299:case 36307:return fm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return pm}}class gm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kp(e.type)}}class _m{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mm(e.type)}}class xm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const sr=/(\w+)(\])?(\[|\.)?/g;function Cl(s,t){s.seq.push(t),s.map[t.id]=t}function vm(s,t,e){const n=s.name,i=n.length;for(sr.lastIndex=0;;){const a=sr.exec(n),r=sr.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){Cl(e,c===void 0?new gm(o,s,t):new _m(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new xm(o),Cl(e,u)),e=u}}}class la{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);vm(o,l,this)}const i=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Ll(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Mm=37297;let Sm=0;function ym(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Pl=new Gt;function bm(s){$t._getMatrix(Pl,$t.workingColorSpace,s);const t=`mat3( ${Pl.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(s)){case ua:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Dl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+ym(s.getShaderSource(t),o)}else return a}function Em(s,t){const e=bm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const wm={[$l]:"Linear",[Jl]:"Reinhard",[Ql]:"Cineon",[to]:"ACESFilmic",[tc]:"AgX",[ec]:"Neutral",[jl]:"Custom"};function Tm(s,t){const e=wm[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ks=new D;function Am(){$t.getLuminanceCoefficients(Ks);const s=Ks.x.toFixed(4),t=Ks.y.toFixed(4),e=Ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ns).join(`
`)}function Cm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function ns(s){return s!==""}function Il(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kr(s){return s.replace(Pm,Dm)}function Dm(s,t){const e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kr(e)}const Im=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ul(s){return s.replace(Im,Nm)}function Nm(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Fl(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Um={[ta]:"SHADOWMAP_TYPE_PCF",[ts]:"SHADOWMAP_TYPE_VSM"};function Fm(s){return Um[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Om={[oi]:"ENVMAP_MODE_REFRACTION"};function zm(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Om[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Bm={[Kl]:"ENVMAP_BLENDING_MULTIPLY",[xh]:"ENVMAP_BLENDING_MIX",[vh]:"ENVMAP_BLENDING_ADD"};function km(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Bm[s.combine]||"ENVMAP_BLENDING_NONE"}function Gm(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Fm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zm(e),u=km(e),f=Rm(e),d=Cm(a),g=i.createProgram();let v,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ns).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ns).join(`
`),m.length>0&&(m+=`
`)):(v=[Fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ns).join(`
`),m=[Fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Fn?Tm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Em("linearToOutputTexel",e.outputColorSpace),Am(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ns).join(`
`)),r=Kr(r),r=Il(r,e),r=Nl(r,e),o=Kr(o),o=Il(o,e),o=Nl(o,e),r=Ul(r),o=Ul(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=p+v+r,M=p+m+o,S=Ll(i,i.VERTEX_SHADER,x),A=Ll(i,i.FRAGMENT_SHADER,M);i.attachShader(g,S),i.attachShader(g,A),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(L){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(g)||"",F=i.getShaderInfoLog(S)||"",N=i.getShaderInfoLog(A)||"",k=U.trim(),V=F.trim(),Z=N.trim();let B=!0,J=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,S,A);else{const Y=Dl(i,S,"vertex"),it=Dl(i,A,"fragment");jt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+Y+`
`+it)}else k!==""?Ot("WebGLProgram: Program Info Log:",k):(V===""||Z==="")&&(J=!1);J&&(L.diagnostics={runnable:B,programLog:k,vertexShader:{log:V,prefix:v},fragmentShader:{log:Z,prefix:m}})}i.deleteShader(S),i.deleteShader(A),_=new la(i,g),y=Lm(i,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(g,Mm)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}let Hm=0;class Vm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Wm(t),e.set(t,n)),n}}class Wm{constructor(t){this.id=Hm++,this.code=t,this.usedTimes=0}}function Xm(s){return s===li||s===ha||s===da}function qm(s,t,e,n,i,a){const r=new xc,o=new Vm,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,y,P,L,U,F){const N=L.fog,k=U.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||V,Z),J=f[_.type];let Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&Ot("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));const it=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,lt=it!==void 0?it.length:0;let vt=0;k.morphAttributes.position!==void 0&&(vt=1),k.morphAttributes.normal!==void 0&&(vt=2),k.morphAttributes.color!==void 0&&(vt=3);let kt,tt,ft,St;if(J){const ct=vn[J];kt=ct.vertexShader,tt=ct.fragmentShader}else{kt=_.vertexShader,tt=_.fragmentShader;const ct=o.getVertexShaderStage(_),Ht=o.getFragmentShaderStage(_);o.update(_,ct,Ht),ft=ct.id,St=Ht.id}const At=s.getRenderTarget(),_t=s.state.buffers.depth.getReversed(),zt=U.isInstancedMesh===!0,xe=U.isBatchedMesh===!0,Pt=!!_.map,Jt=!!_.matcap,ie=!!B,Wt=ie&&B.isPMREMTexture===!0,ae=!!_.aoMap,fe=!!_.lightMap,Be=!!_.bumpMap&&_.wireframe===!1,re=!!_.normalMap,$e=!!_.displacementMap,Ee=!!_.emissiveMap,De=!!_.metalnessMap,Ze=!!_.roughnessMap,ke=_.anisotropy>0,z=_.clearcoat>0,Ge=_.diffuseRoughness>0,le=_.dispersion>0,ce=_.retroreflectivity>0,ut=_.iridescence>0,Me=_.sheen>0,Ct=_.transmission>0,It=ke&&!!_.anisotropyMap,R=z&&!!_.clearcoatMap,b=z&&!!_.clearcoatNormalMap,G=z&&!!_.clearcoatRoughnessMap,nt=Ge&&!!_.diffuseRoughnessMap,et=ut&&!!_.iridescenceMap,dt=ut&&!!_.iridescenceThicknessMap,pt=Me&&!!_.sheenColorMap,T=Me&&!!_.sheenRoughnessMap,I=!!_.specularMap,W=!!_.specularColorMap,Q=!!_.specularIntensityMap,C=Ct&&!!_.transmissionMap,H=Ct&&!!_.thicknessMap,$=!!_.gradientMap,st=!!_.alphaMap,rt=_.alphaTest>0,ot=!!_.alphaHash,yt=!!_.extensions;let j=Fn;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(j=s.toneMapping);const Ut=Wt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,bt={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:kt,fragmentShader:tt,defines:_.defines,customVertexShaderID:ft,customFragmentShaderID:St,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:xe,batchingColor:xe&&U._colorsTexture!==null,instancing:zt,instancingColor:zt&&U.instanceColor!==null,instancingMorph:zt&&U.morphTexture!==null,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Pt,matcap:Jt,envMap:ie,envMapMode:ie&&B.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Ut.length-1:null,envMapSize:Wt?Ut[0].width:null,aoMap:ae,lightMap:fe,bumpMap:Be,normalMap:re,displacementMap:$e,emissiveMap:Ee,normalMapObjectSpace:re&&_.normalMapType===yh,normalMapTangentSpace:re&&_.normalMapType===Xr,packedNormalMap:re&&_.normalMapType===Xr&&Xm(_.normalMap.format),metalnessMap:De,roughnessMap:Ze,anisotropy:ke,anisotropyMap:It,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:Ge,diffuseRoughnessMap:nt,dispersion:le,retroreflection:ce,iridescence:ut,iridescenceMap:et,iridescenceThicknessMap:dt,sheen:Me,sheenColorMap:pt,sheenRoughnessMap:T,specularMap:I,specularColorMap:W,specularIntensityMap:Q,transmission:Ct,transmissionMap:C,thicknessMap:H,gradientMap:$,opaque:_.transparent===!1&&_.blending===is&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:rt,alphaHash:ot,combine:_.combine,mapUv:Pt&&d(_.map.channel),aoMapUv:ae&&d(_.aoMap.channel),lightMapUv:fe&&d(_.lightMap.channel),bumpMapUv:Be&&d(_.bumpMap.channel),normalMapUv:re&&d(_.normalMap.channel),displacementMapUv:$e&&d(_.displacementMap.channel),emissiveMapUv:Ee&&d(_.emissiveMap.channel),metalnessMapUv:De&&d(_.metalnessMap.channel),roughnessMapUv:Ze&&d(_.roughnessMap.channel),anisotropyMapUv:It&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:T&&d(_.sheenRoughnessMap.channel),specularMapUv:I&&d(_.specularMap.channel),specularColorMapUv:W&&d(_.specularColorMap.channel),specularIntensityMapUv:Q&&d(_.specularIntensityMap.channel),transmissionMapUv:C&&d(_.transmissionMap.channel),thicknessMapUv:H&&d(_.thicknessMap.channel),alphaMapUv:st&&d(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(re||ke),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(Pt||st),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&re===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:vt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ct=>ct.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:j,decodeVideoTexture:Pt&&_.map.isVideoTexture===!0&&$t.getTransfer(_.map.colorSpace)===ne,decodeVideoTextureEmissive:Ee&&_.emissiveMap.isVideoTexture===!0&&$t.getTransfer(_.emissiveMap.colorSpace)===ne,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pe,flipSided:_.side===qe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:yt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&_.extensions.multiDraw===!0||xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function v(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)y.push(P),y.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(y,_),p(y,_)),y.push(_.customProgramCacheKey),y.join()}function m(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function p(_,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.diffuseRoughness&&r.enable(25),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function x(_){const y=f[_.type];let P;if(y){const L=vn[y];P=cd.clone(L.uniforms)}else P=_.uniforms;return P}function M(_,y){let P=h.get(y);return P!==void 0?++P.usedTimes:(P=new Gm(s,y,_,i),c.push(P),h.set(y,P)),P}function S(_){if(--_.usedTimes===0){const y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:E}}function Ym(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function Zm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ol(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function zl(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,v,m,p){let x=s[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:g,materialVariant:r(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:p},s[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=g,x.materialVariant=r(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=m,x.group=p),t++,x}function l(f,d,g,v,m,p,x){x.reversedDepth===!0&&(m=-m);const M=o(f,d,g,v,m,p);g.transmission>0?n.push(M):g.transparent===!0?i.push(M):e.push(M)}function c(f,d,g,v,m,p){const x=o(f,d,g,v,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?i.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||Zm),n.length>1&&n.sort(d||Ol),i.length>1&&i.sort(d||Ol)}function u(){for(let f=t,d=s.length;f<d;f++){const g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:l,unshift:c,finish:u,sort:h}}function Km(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new zl,s.set(n,[r])):i>=a.length?(r=new zl,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function $m(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Vt};break;case"SpotLight":e={position:new D,direction:new D,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Jm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Qm=0;function jm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function t0(s){const t=new $m,e=Jm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new D,a=new de,r=new de;function o(c){let h=0,u=0,f=0,d=0,g=0,v=0,m=0,p=0,x=0,M=0,S=0,A=0,E=0,_=0,y=0,P=0;c.sort(jm);for(let U=0,F=c.length;U<F;U++){const N=c[U],k=N.color,V=N.intensity,Z=N.distance;let B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===li?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=k.r*V,u+=k.g*V,f+=k.b*V;else if(N.isSunLight){const J=t.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Y=N.shadow,it=e.get(N);it.shadowIntensity=Y.intensity,it.shadowBias=Y.bias,it.shadowNormalBias=Y.normalBias,it.shadowRadius=Y.radius,it.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=it,n.sunShadowMap[g]=B;const lt=Y.getViewportCount();for(let vt=0;vt<lt;vt++)n.sunShadowMatrix[v+vt]=Y.getMatrix(vt),n.sunShadowCascade[v+vt]=Y._cascadeData[vt];v+=lt,g++}n.sun[d]=J,d++}else if(N.isDirectionalLight){const J=t.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Y=N.shadow,it=e.get(N);it.shadowIntensity=Y.intensity,it.shadowBias=Y.bias,it.shadowNormalBias=Y.normalBias,it.shadowRadius=Y.radius,it.shadowMapSize=Y.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=N.shadow.matrix,A++}n.directional[m]=J,m++}else if(N.isSpotLight){const J=t.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(k).multiplyScalar(V),J.distance=Z,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,n.spot[x]=J;const Y=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,Y.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[x]=Y.matrix,N.castShadow){const it=e.get(N);it.shadowIntensity=Y.intensity,it.shadowBias=Y.bias,it.shadowNormalBias=Y.normalBias,it.shadowRadius=Y.radius,it.shadowMapSize=Y.mapSize,n.spotShadow[x]=it,n.spotShadowMap[x]=B,_++}x++}else if(N.isRectAreaLight){const J=t.get(N);J.color.copy(k).multiplyScalar(V),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=J,M++}else if(N.isPointLight){const J=t.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){const Y=N.shadow,it=e.get(N);it.shadowIntensity=Y.intensity,it.shadowBias=Y.bias,it.shadowNormalBias=Y.normalBias,it.shadowRadius=Y.radius,it.shadowMapSize=Y.mapSize,it.shadowCameraNear=Y.camera.near,it.shadowCameraFar=Y.camera.far,n.pointShadow[p]=it,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=N.shadow.matrix,E++}n.point[p]=J,p++}else if(N.isHemisphereLight){const J=t.get(N);J.skyColor.copy(N.color).multiplyScalar(V),J.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[S]=J,S++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==x||L.rectAreaLength!==M||L.hemiLength!==S||L.numSunShadows!==g||L.numDirectionalShadows!==A||L.numPointShadows!==E||L.numSpotShadows!==_||L.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=M,n.point.length=p,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,L.sunLength=d,L.directionalLength=m,L.pointLength=p,L.spotLength=x,L.rectAreaLength=M,L.hemiLength=S,L.numSunShadows=g,L.numDirectionalShadows=A,L.numPointShadows=E,L.numSpotShadows=_,L.numSpotMaps=y,n.version=Qm++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=0;const p=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){const S=c[x];if(S.isSunLight){const A=n.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(p),u++}else if(S.isDirectionalLight){const A=n.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(p),f++}else if(S.isSpotLight){const A=n.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(p),g++}else if(S.isRectAreaLight){const A=n.rectArea[v];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),r.identity(),a.copy(S.matrixWorld),a.premultiply(p),r.extractRotation(a),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),v++}else if(S.isPointLight){const A=n.point[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){const A=n.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Bl(s){const t=new t0(s),e=[],n=[],i=[];function a(u){h.camera=u,e.length=0,n.length=0,i.length=0}function r(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function e0(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new Bl(s),t.set(i,[o])):a>=r.length?(o=new Bl(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const n0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,s0=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],a0=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],kl=new de,Qi=new D,ar=new D;function r0(s,t,e){let n=new ls;const i=new Nt,a=new Nt,r=new ge,o=new ud,l=new pd,c={},h=e.maxTextureSize,u={[Zn]:qe,[qe]:Zn,[Pe]:Pe},f=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:n0,fragmentShader:i0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new se;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ht(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let p=this.type;this.render=function(E,_,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===jc&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ta);const P=s.getRenderTarget(),L=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Ii),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const N=p!==this.type;N&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=E.length;k<V;k++){const Z=E[k],B=Z.shadow;if(B===void 0){Ot("WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const J=B.getFrameExtents();i.multiply(J),a.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/J.x),i.x=a.x*J.x,B.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/J.y),i.y=a.y*J.y,B.mapSize.y=a.y));const Y=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Y,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ts){if(Z.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new yn(i.x,i.y,{format:li,type:En,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),B.map.texture.name=Z.name+".shadowMap",B.map.depthTexture=new Oi(i.x,i.y,an),B.map.depthTexture.name=Z.name+".shadowMapDepth",B.map.depthTexture.format=zn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ye,B.map.depthTexture.magFilter=ye}else Z.isPointLight?(B.map=new _o(i.x),B.map.depthTexture=new Tc(i.x,bn)):(B.map=new yn(i.x,i.y),B.map.depthTexture=new Oi(i.x,i.y,bn)),B.map.depthTexture.name=Z.name+".shadowMap",B.map.depthTexture.format=zn,this.type===ta?(B.map.depthTexture.compareFunction=Y?dc:hc,B.map.depthTexture.minFilter=Ke,B.map.depthTexture.magFilter=Ke):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ye,B.map.depthTexture.magFilter=ye);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);const it=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Z.isPointLight!==!0&&B.updateMatrices(Z,y);const lt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let vt=0;vt<it;vt++){const kt=B.getCamera(vt);if(Z.isPointLight){const tt=B.camera,ft=B.matrix,St=Z.distance||tt.far;St!==tt.far&&(tt.far=St,tt.updateProjectionMatrix()),Qi.setFromMatrixPosition(Z.matrixWorld),tt.position.copy(Qi),ar.copy(tt.position),ar.add(s0[vt]),tt.up.copy(a0[vt]),tt.lookAt(ar),tt.updateMatrixWorld(),ft.makeTranslation(-Qi.x,-Qi.y,-Qi.z),kl.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),B._frustum.setFromProjectionMatrix(kl,tt.coordinateSystem,tt.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,vt),s.clear();else{vt===0&&(s.setRenderTarget(B.map),s.clear());const tt=B.getViewport(vt);r.set(a.x*tt.x,a.y*tt.y,a.x*tt.z,a.y*tt.w),F.viewport(r)}n=B.getFrustum(vt),S(_,y,kt,Z,lt,this.type)}B.isPointLightShadow!==!0&&this.type===ts&&x(B,y),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(P,L,U)};function x(E,_){const y=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new yn(i.x,i.y,{format:li,type:En}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(_,null,y,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(_,null,y,d,v,null)}function M(E,_,y,P){let L=null;const U=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)L=U;else if(L=y.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const F=L.uuid,N=_.uuid;let k=c[F];k===void 0&&(k={},c[F]=k);let V=k[N];V===void 0&&(V=L.clone(),k[N]=V,_.addEventListener("dispose",A)),L=V}if(L.visible=_.visible,L.wireframe=_.wireframe,P===ts?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:u[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const F=s.properties.get(L);F.light=y}return L}function S(E,_,y,P,L,U){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===ts)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);const k=t.update(E),V=E.material;if(Array.isArray(V)){const Z=k.groups;for(let B=0,J=Z.length;B<J;B++){const Y=Z[B],it=V[Y.materialIndex];if(it&&it.visible){const lt=M(E,it,P,U);E.onBeforeShadow(s,E,_,y,k,lt,Y),s.renderBufferDirect(y,null,k,lt,E,Y),E.onAfterShadow(s,E,_,y,k,lt,Y)}}}else if(V.visible){const Z=M(E,V,P,U);E.onBeforeShadow(s,E,_,y,k,Z,null),s.renderBufferDirect(y,null,k,Z,E,null),E.onAfterShadow(s,E,_,y,k,Z,null)}}const N=E.children;for(let k=0,V=N.length;k<V;k++)S(N[k],_,y,P,L,U)}function A(E){E.target.removeEventListener("dispose",A);for(const y in c){const P=c[y],L=E.target.uuid;L in P&&(P[L].dispose(),delete P[L])}}}function o0(s,t){function e(){let C=!1;const H=new ge;let $=null;const st=new ge(0,0,0,0);return{setMask:function(rt){$!==rt&&!C&&(s.colorMask(rt,rt,rt,rt),$=rt)},setLocked:function(rt){C=rt},setClear:function(rt,ot,yt,j,Ut){Ut===!0&&(rt*=j,ot*=j,yt*=j),H.set(rt,ot,yt,j),st.equals(H)===!1&&(s.clearColor(rt,ot,yt,j),st.copy(H))},reset:function(){C=!1,$=null,st.set(-1,0,0,0)}}}function n(){let C=!1,H=!1,$=null,st=null,rt=null;return{setReversed:function(ot){if(H!==ot){const yt=t.get("EXT_clip_control");ot?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),H=ot;const j=rt;rt=null,this.setClear(j)}},getReversed:function(){return H},setTest:function(ot){ot?_t(s.DEPTH_TEST):zt(s.DEPTH_TEST)},setMask:function(ot){$!==ot&&!C&&(s.depthMask(ot),$=ot)},setFunc:function(ot){if(H&&(ot=Dh[ot]),st!==ot){switch(ot){case or:s.depthFunc(s.NEVER);break;case lr:s.depthFunc(s.ALWAYS);break;case cr:s.depthFunc(s.LESS);break;case ss:s.depthFunc(s.LEQUAL);break;case hr:s.depthFunc(s.EQUAL);break;case dr:s.depthFunc(s.GEQUAL);break;case fr:s.depthFunc(s.GREATER);break;case ur:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=ot}},setLocked:function(ot){C=ot},setClear:function(ot){rt!==ot&&(rt=ot,H&&(ot=1-ot),s.clearDepth(ot))},reset:function(){C=!1,$=null,st=null,rt=null,H=!1}}}function i(){let C=!1,H=null,$=null,st=null,rt=null,ot=null,yt=null,j=null,Ut=null;return{setTest:function(bt){C||(bt?_t(s.STENCIL_TEST):zt(s.STENCIL_TEST))},setMask:function(bt){H!==bt&&!C&&(s.stencilMask(bt),H=bt)},setFunc:function(bt,ct,Ht){($!==bt||st!==ct||rt!==Ht)&&(s.stencilFunc(bt,ct,Ht),$=bt,st=ct,rt=Ht)},setOp:function(bt,ct,Ht){(ot!==bt||yt!==ct||j!==Ht)&&(s.stencilOp(bt,ct,Ht),ot=bt,yt=ct,j=Ht)},setLocked:function(bt){C=bt},setClear:function(bt){Ut!==bt&&(s.clearStencil(bt),Ut=bt)},reset:function(){C=!1,H=null,$=null,st=null,rt=null,ot=null,yt=null,j=null,Ut=null}}}const a=new e,r=new n,o=new i;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,g=[],v=null,m=!1,p=null,x=null,M=null,S=null,A=null,E=null,_=null,y=new Vt(0,0,0),P=0,L=!1,U=null,F=null,N=null,k=null,V=null;const Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,J=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=J>=1):Y.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=J>=2);let it=null,lt={};const vt=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),tt=new ge().fromArray(vt),ft=new ge().fromArray(kt);function St(C,H,$,st){const rt=new Uint8Array(4),ot=s.createTexture();s.bindTexture(C,ot),s.texParameteri(C,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(C,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let yt=0;yt<$;yt++)C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY?s.texImage3D(H,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,rt):s.texImage2D(H+yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,rt);return ot}const At={};At[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),_t(s.DEPTH_TEST),r.setFunc(ss),re(!1),$e(No),_t(s.CULL_FACE),fe(Ii);function _t(C){h[C]!==!0&&(s.enable(C),h[C]=!0)}function zt(C){h[C]!==!1&&(s.disable(C),h[C]=!1)}function xe(C,H){return C===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===H&&f[s.READ_FRAMEBUFFER]===H?!1:(s.bindFramebuffer(s.FRAMEBUFFER,H),f[s.DRAW_FRAMEBUFFER]=H,f[s.READ_FRAMEBUFFER]=H,!0):f[C]===H?!1:(s.bindFramebuffer(C,H),f[C]=H,!0)}function Pt(C){return C===s.FRAMEBUFFER&&(C=s.DRAW_FRAMEBUFFER),f[C]||null}function Jt(C,H){let $=g,st=!1;if(C){$=d.get(H),$===void 0&&($=[],d.set(H,$));const rt=C.textures;if($.length!==rt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,yt=rt.length;ot<yt;ot++)$[ot]=s.COLOR_ATTACHMENT0+ot;$.length=rt.length,st=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,st=!0);st&&s.drawBuffers($)}function ie(C){return v!==C?(s.useProgram(C),v=C,!0):!1}const Wt={[Pi]:s.FUNC_ADD,[eh]:s.FUNC_SUBTRACT,[nh]:s.FUNC_REVERSE_SUBTRACT};Wt[ih]=s.MIN,Wt[sh]=s.MAX;const ae={[ah]:s.ZERO,[rh]:s.ONE,[oh]:s.SRC_COLOR,[Yl]:s.SRC_ALPHA,[uh]:s.SRC_ALPHA_SATURATE,[dh]:s.DST_COLOR,[ch]:s.DST_ALPHA,[lh]:s.ONE_MINUS_SRC_COLOR,[Zl]:s.ONE_MINUS_SRC_ALPHA,[fh]:s.ONE_MINUS_DST_COLOR,[hh]:s.ONE_MINUS_DST_ALPHA,[ph]:s.CONSTANT_COLOR,[mh]:s.ONE_MINUS_CONSTANT_COLOR,[gh]:s.CONSTANT_ALPHA,[_h]:s.ONE_MINUS_CONSTANT_ALPHA};function fe(C,H,$,st,rt,ot,yt,j,Ut,bt){if(C===Ii){m===!0&&(zt(s.BLEND),m=!1);return}if(m===!1&&(_t(s.BLEND),m=!0),C!==th){if(C!==p||bt!==L){if((x!==Pi||A!==Pi)&&(s.blendEquation(s.FUNC_ADD),x=Pi,A=Pi),bt)switch(C){case is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ve:s.blendFunc(s.ONE,s.ONE);break;case Uo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:jt("WebGLState: Invalid blending: ",C);break}else switch(C){case is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ve:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Uo:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fo:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",C);break}M=null,S=null,E=null,_=null,y.set(0,0,0),P=0,p=C,L=bt}return}rt=rt||H,ot=ot||$,yt=yt||st,(H!==x||rt!==A)&&(s.blendEquationSeparate(Wt[H],Wt[rt]),x=H,A=rt),($!==M||st!==S||ot!==E||yt!==_)&&(s.blendFuncSeparate(ae[$],ae[st],ae[ot],ae[yt]),M=$,S=st,E=ot,_=yt),(j.equals(y)===!1||Ut!==P)&&(s.blendColor(j.r,j.g,j.b,Ut),y.copy(j),P=Ut),p=C,L=!1}function Be(C,H){C.side===Pe?zt(s.CULL_FACE):_t(s.CULL_FACE);let $=C.side===qe;H&&($=!$),re($),C.blending===is&&C.transparent===!1?fe(Ii):fe(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),a.setMask(C.colorWrite);const st=C.stencilWrite;o.setTest(st),st&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),De(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?_t(s.SAMPLE_ALPHA_TO_COVERAGE):zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function re(C){U!==C&&(C?s.frontFace(s.CW):s.frontFace(s.CCW),U=C)}function $e(C){C!==Jc?(_t(s.CULL_FACE),C!==F&&(C===No?s.cullFace(s.BACK):C===Qc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):zt(s.CULL_FACE),F=C}function Ee(C){C!==N&&(B&&s.lineWidth(C),N=C)}function De(C,H,$){C?(_t(s.POLYGON_OFFSET_FILL),(k!==H||V!==$)&&(k=H,V=$,r.getReversed()&&(H=-H,$=-$),s.polygonOffset(H,$))):zt(s.POLYGON_OFFSET_FILL)}function Ze(C){C?_t(s.SCISSOR_TEST):zt(s.SCISSOR_TEST)}function ke(C){C===void 0&&(C=s.TEXTURE0+Z-1),it!==C&&(s.activeTexture(C),it=C)}function z(C,H,$){$===void 0&&(it===null?$=s.TEXTURE0+Z-1:$=it);let st=lt[$];st===void 0&&(st={type:void 0,texture:void 0},lt[$]=st),(st.type!==C||st.texture!==H)&&(it!==$&&(s.activeTexture($),it=$),s.bindTexture(C,H||At[C]),st.type=C,st.texture=H)}function Ge(){const C=lt[it];C!==void 0&&C.type!==void 0&&(s.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function le(){try{s.compressedTexImage2D(...arguments)}catch(C){jt("WebGLState:",C)}}function ce(){try{s.compressedTexImage3D(...arguments)}catch(C){jt("WebGLState:",C)}}function ut(){try{s.texSubImage2D(...arguments)}catch(C){jt("WebGLState:",C)}}function Me(){try{s.texSubImage3D(...arguments)}catch(C){jt("WebGLState:",C)}}function Ct(){try{s.compressedTexSubImage2D(...arguments)}catch(C){jt("WebGLState:",C)}}function It(){try{s.compressedTexSubImage3D(...arguments)}catch(C){jt("WebGLState:",C)}}function R(){try{s.texStorage2D(...arguments)}catch(C){jt("WebGLState:",C)}}function b(){try{s.texStorage3D(...arguments)}catch(C){jt("WebGLState:",C)}}function G(){try{s.texImage2D(...arguments)}catch(C){jt("WebGLState:",C)}}function nt(){try{s.texImage3D(...arguments)}catch(C){jt("WebGLState:",C)}}function et(C){return u[C]!==void 0?u[C]:s.getParameter(C)}function dt(C,H){u[C]!==H&&(s.pixelStorei(C,H),u[C]=H)}function pt(C){tt.equals(C)===!1&&(s.scissor(C.x,C.y,C.z,C.w),tt.copy(C))}function T(C){ft.equals(C)===!1&&(s.viewport(C.x,C.y,C.z,C.w),ft.copy(C))}function I(C,H){let $=c.get(H);$===void 0&&($=new WeakMap,c.set(H,$));let st=$.get(C);st===void 0&&(st=s.getUniformBlockIndex(H,C.name),s.uniformBlockBinding(H,st,st),$.set(C,st))}function W(C,H,$){const rt=c.get(H).get(C);l[rt]!==$&&(s.bindBufferBase(s.UNIFORM_BUFFER,rt,$),l[rt]=$)}function Q(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},it=null,lt={},f={},l={},d=new WeakMap,g=[],v=null,m=!1,p=null,x=null,M=null,S=null,A=null,E=null,_=null,y=new Vt(0,0,0),P=0,L=!1,U=null,F=null,N=null,k=null,V=null,tt.set(0,0,s.canvas.width,s.canvas.height),ft.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:_t,disable:zt,bindFramebuffer:xe,getBoundFramebuffer:Pt,drawBuffers:Jt,useProgram:ie,setBlending:fe,setMaterial:Be,setFlipSided:re,setCullFace:$e,setLineWidth:Ee,setPolygonOffset:De,setScissorTest:Ze,activeTexture:ke,bindTexture:z,unbindTexture:Ge,compressedTexImage2D:le,compressedTexImage3D:ce,texImage2D:G,texImage3D:nt,pixelStorei:dt,getParameter:et,updateUBOMapping:I,uniformBlockBinding:W,texStorage2D:R,texStorage3D:b,texSubImage2D:ut,texSubImage3D:Me,compressedTexSubImage2D:Ct,compressedTexSubImage3D:It,scissor:pt,viewport:T,reset:Q}}function l0(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,u=new Set;let f;const d=new WeakMap,g=new Set,v=new FinalizationRegistry(R=>g.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return m?new OffscreenCanvas(R,b):pa("canvas")}function x(R,b,G){let nt=1;const et=It(R);if((et.width>G||et.height>G)&&(nt=G/Math.max(et.width,et.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const dt=Math.floor(nt*et.width),pt=Math.floor(nt*et.height);f===void 0&&(f=p(dt,pt));const T=b?p(dt,pt):f;return T.width=dt,T.height=pt,T.getContext("2d").drawImage(R,0,0,dt,pt),Ot("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+dt+"x"+pt+")."),T}else return"data"in R&&Ot("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function M(R){return R.type===an&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){s.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(R,b,G,nt,et,dt=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pt;nt&&(pt=t.get("EXT_texture_norm16"),pt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let T=b;if(b===s.RED&&(G===s.FLOAT&&(T=s.R32F),G===s.HALF_FLOAT&&(T=s.R16F),G===s.UNSIGNED_BYTE&&(T=s.R8),G===s.UNSIGNED_SHORT&&pt&&(T=pt.R16_EXT),G===s.SHORT&&pt&&(T=pt.R16_SNORM_EXT)),b===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(T=s.R8UI),G===s.UNSIGNED_SHORT&&(T=s.R16UI),G===s.UNSIGNED_INT&&(T=s.R32UI),G===s.BYTE&&(T=s.R8I),G===s.SHORT&&(T=s.R16I),G===s.INT&&(T=s.R32I)),b===s.RG&&(G===s.FLOAT&&(T=s.RG32F),G===s.HALF_FLOAT&&(T=s.RG16F),G===s.UNSIGNED_BYTE&&(T=s.RG8),G===s.UNSIGNED_SHORT&&pt&&(T=pt.RG16_EXT),G===s.SHORT&&pt&&(T=pt.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(T=s.RG8UI),G===s.UNSIGNED_SHORT&&(T=s.RG16UI),G===s.UNSIGNED_INT&&(T=s.RG32UI),G===s.BYTE&&(T=s.RG8I),G===s.SHORT&&(T=s.RG16I),G===s.INT&&(T=s.RG32I)),b===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(T=s.RGB8UI),G===s.UNSIGNED_SHORT&&(T=s.RGB16UI),G===s.UNSIGNED_INT&&(T=s.RGB32UI),G===s.BYTE&&(T=s.RGB8I),G===s.SHORT&&(T=s.RGB16I),G===s.INT&&(T=s.RGB32I)),b===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(T=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(T=s.RGBA16UI),G===s.UNSIGNED_INT&&(T=s.RGBA32UI),G===s.BYTE&&(T=s.RGBA8I),G===s.SHORT&&(T=s.RGBA16I),G===s.INT&&(T=s.RGBA32I)),b===s.RGB&&(G===s.UNSIGNED_SHORT&&pt&&(T=pt.RGB16_EXT),G===s.SHORT&&pt&&(T=pt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(T=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(T=s.R11F_G11F_B10F)),b===s.RGBA){const I=dt?ua:$t.getTransfer(et);G===s.FLOAT&&(T=s.RGBA32F),G===s.HALF_FLOAT&&(T=s.RGBA16F),G===s.UNSIGNED_BYTE&&(T=I===ne?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&pt&&(T=pt.RGBA16_EXT),G===s.SHORT&&pt&&(T=pt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(T=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(T=s.RGB5_A1)}return(T===s.R16F||T===s.R32F||T===s.RG16F||T===s.RG32F||T===s.RGBA16F||T===s.RGBA32F)&&t.get("EXT_color_buffer_float"),T}function _(R,b){let G;return R?b===null||b===bn||b===Fi?G=s.DEPTH24_STENCIL8:b===an?G=s.DEPTH32F_STENCIL8:b===rs&&(G=s.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===bn||b===Fi?G=s.DEPTH_COMPONENT24:b===an?G=s.DEPTH_COMPONENT32F:b===rs&&(G=s.DEPTH_COMPONENT16),G}function y(R,b){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==ye&&R.minFilter!==Ke?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){const b=new WeakRef(R);n.get(R).__ref=b,g.add(b),v.register(R,b,b)}function L(R){const b=n.get(R).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function U(R){N(R.target)}function F(R){k(R.target)}function N(R){R.removeEventListener("dispose",U),L(R),Z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function k(R){R.removeEventListener("dispose",F),L(R),J(R)}function V(){for(const R of g){const b=R.deref();b!==void 0&&(b.isRenderTarget===!0?k(b):N(b))}g.clear(),u.clear()}function Z(R){const b=n.get(R);if(b.__webglInit===void 0)return;const G=R.source,nt=d.get(G);if(nt){const et=nt[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(R),Object.keys(nt).length===0&&d.delete(G)}n.remove(R)}function B(R){const b=n.get(R);s.deleteTexture(b.__webglTexture);const G=R.source,nt=d.get(G);delete nt[b.__cacheKey],r.memory.textures--}function J(R){const b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();const G=R.depthTexture;if(G&&G.renderTarget===R&&N(G),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let dt=0;dt<b.__webglFramebuffer[et].length;dt++)s.deleteFramebuffer(b.__webglFramebuffer[et][dt]);else s.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)s.deleteFramebuffer(b.__webglFramebuffer[et]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const nt=R.textures;for(let et=0,dt=nt.length;et<dt;et++){const pt=n.get(nt[et]);pt.__webglTexture&&(s.deleteTexture(pt.__webglTexture),r.memory.textures--),n.remove(nt[et])}n.remove(R)}let Y=0;function it(){Y=0}function lt(){return Y}function vt(R){Y=R}function kt(){const R=Y;return R>=i.maxTextures&&Ot("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),Y+=1,R}function tt(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ft(R,b){const G=n.get(R);if(R.isVideoTexture&&Me(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){const nt=R.image;if(nt===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(G,R,b);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+b)}function St(R,b){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){fe(G,R,b);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+b)}function At(R,b){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){fe(G,R,b);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+b)}function _t(R,b){const G=n.get(R);if(R.version>0&&G.__version!==R.version){Be(G,R,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+b)}const zt={[as]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[pr]:s.MIRRORED_REPEAT},xe={[ye]:s.NEAREST,[Ca]:s.NEAREST_MIPMAP_NEAREST,[Oo]:s.NEAREST_MIPMAP_LINEAR,[Ke]:s.LINEAR,[Mh]:s.LINEAR_MIPMAP_NEAREST,[Ui]:s.LINEAR_MIPMAP_LINEAR},Pt={[Eh]:s.NEVER,[fc]:s.ALWAYS,[wh]:s.LESS,[hc]:s.LEQUAL,[Th]:s.EQUAL,[dc]:s.GEQUAL,[Ah]:s.GREATER,[Rh]:s.NOTEQUAL};function Jt(R,b){let G=b.magFilter,nt=b.minFilter;if(b.type===an&&b.format!==zn&&b.format!==Pn&&t.has("OES_texture_float_linear")===!1&&((G!==ye||nt!==ye&&nt!==Ca)&&In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ye,nt=nt!==ye&&nt!==Ke&&b.mipmaps.length>0?Ca:ye),s.texParameteri(R,s.TEXTURE_WRAP_S,zt[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,zt[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,zt[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,xe[G]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,xe[nt]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ye||b.minFilter!==Oo&&b.minFilter!==Ui||b.type===an&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const et=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ie(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",U),P(b));const nt=b.source;let et=d.get(nt);et===void 0&&(et={},d.set(nt,et));const dt=tt(b);if(dt!==R.__cacheKey){et[dt]===void 0&&(et[dt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,G=!0),et[dt].usedTimes++;const pt=et[R.__cacheKey];pt!==void 0&&(et[R.__cacheKey].usedTimes--,pt.usedTimes===0&&B(b)),R.__cacheKey=dt,R.__webglTexture=et[dt].texture}return G}function Wt(R,b,G){return Math.floor(Math.floor(R/G)/b)}function ae(R,b,G,nt){const dt=R.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,G,nt,b.data);else{dt.sort((Q,C)=>Q.start-C.start);let pt=0;for(let Q=1;Q<dt.length;Q++){const C=dt[pt],H=dt[Q],$=C.start+C.count,st=Wt(H.start,b.width,4),rt=Wt(C.start,b.width,4);H.start<=$+1&&st===rt&&Wt(H.start+H.count-1,b.width,4)===st?C.count=Math.max(C.count,H.start+H.count-C.start):(++pt,dt[pt]=H)}dt.length=pt+1;const T=e.getParameter(s.UNPACK_ROW_LENGTH),I=e.getParameter(s.UNPACK_SKIP_PIXELS),W=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Q=0,C=dt.length;Q<C;Q++){const H=dt[Q],$=Math.floor(H.start/4),st=Math.ceil(H.count/4),rt=$%b.width,ot=Math.floor($/b.width),yt=st,j=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot),e.texSubImage2D(s.TEXTURE_2D,0,rt,ot,yt,j,G,nt,b.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,T),e.pixelStorei(s.UNPACK_SKIP_PIXELS,I),e.pixelStorei(s.UNPACK_SKIP_ROWS,W)}}function fe(R,b,G){let nt=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=s.TEXTURE_3D);const et=ie(R,b),dt=b.source;e.bindTexture(nt,R.__webglTexture,s.TEXTURE0+G);const pt=n.get(dt);if(dt.version!==pt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const j=$t.getPrimaries($t.workingColorSpace),Ut=b.colorSpace===qn?null:$t.getPrimaries(b.colorSpace),bt=b.colorSpace===qn||j===Ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let I=x(b.image,!1,i.maxTextureSize);I=Ct(b,I);const W=a.convert(b.format,b.colorSpace),Q=a.convert(b.type);let C=E(b.internalFormat,W,Q,b.normalized,b.colorSpace,b.isVideoTexture);Jt(nt,b);let H;const $=b.mipmaps,st=b.isVideoTexture!==!0,rt=pt.__version===void 0||et===!0,ot=dt.dataReady,yt=y(b,I);if(b.isDepthTexture)C=_(b.format===Pn,b.type),rt&&(st?e.texStorage2D(s.TEXTURE_2D,1,C,I.width,I.height):e.texImage2D(s.TEXTURE_2D,0,C,I.width,I.height,0,W,Q,null));else if(b.isDataTexture)if($.length>0){st&&rt&&e.texStorage2D(s.TEXTURE_2D,yt,C,$[0].width,$[0].height);for(let j=0,Ut=$.length;j<Ut;j++)H=$[j],st?ot&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,H.width,H.height,W,Q,H.data):e.texImage2D(s.TEXTURE_2D,j,C,H.width,H.height,0,W,Q,H.data);b.generateMipmaps=!1}else st?(rt&&e.texStorage2D(s.TEXTURE_2D,yt,C,I.width,I.height),ot&&ae(b,I,W,Q)):e.texImage2D(s.TEXTURE_2D,0,C,I.width,I.height,0,W,Q,I.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){st&&rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,C,$[0].width,$[0].height,I.depth);for(let j=0,Ut=$.length;j<Ut;j++)if(H=$[j],b.format!==Sn)if(W!==null)if(st){if(ot)if(b.layerUpdates.size>0){const bt=vl(H.width,H.height,b.format,b.type);for(const ct of b.layerUpdates){const Ht=H.data.subarray(ct*bt/H.data.BYTES_PER_ELEMENT,(ct+1)*bt/H.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,ct,H.width,H.height,1,W,Ht)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,H.width,H.height,I.depth,W,H.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,C,H.width,H.height,I.depth,0,H.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?ot&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,H.width,H.height,I.depth,W,Q,H.data):e.texImage3D(s.TEXTURE_2D_ARRAY,j,C,H.width,H.height,I.depth,0,W,Q,H.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{st&&rt&&e.texStorage2D(s.TEXTURE_2D,yt,C,$[0].width,$[0].height);for(let j=0,Ut=$.length;j<Ut;j++)H=$[j],b.format!==Sn?W!==null?st?ot&&e.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,H.width,H.height,W,H.data):e.compressedTexImage2D(s.TEXTURE_2D,j,C,H.width,H.height,0,H.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?ot&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,H.width,H.height,W,Q,H.data):e.texImage2D(s.TEXTURE_2D,j,C,H.width,H.height,0,W,Q,H.data)}else if(b.isDataArrayTexture)if(st){if(rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,C,I.width,I.height,I.depth),ot)if(b.layerUpdates.size>0){const j=vl(I.width,I.height,b.format,b.type);for(const Ut of b.layerUpdates){const bt=I.data.subarray(Ut*j/I.data.BYTES_PER_ELEMENT,(Ut+1)*j/I.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ut,I.width,I.height,1,W,Q,bt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,W,Q,I.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,C,I.width,I.height,I.depth,0,W,Q,I.data);else if(b.isData3DTexture)st?(rt&&e.texStorage3D(s.TEXTURE_3D,yt,C,I.width,I.height,I.depth),ot&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,W,Q,I.data)):e.texImage3D(s.TEXTURE_3D,0,C,I.width,I.height,I.depth,0,W,Q,I.data);else if(b.isFramebufferTexture){if(rt)if(st)e.texStorage2D(s.TEXTURE_2D,yt,C,I.width,I.height);else{let j=I.width,Ut=I.height;for(let bt=0;bt<yt;bt++)e.texImage2D(s.TEXTURE_2D,bt,C,j,Ut,0,W,Q,null),j>>=1,Ut>>=1}}else if(b.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const j=s.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),I.hasAttribute("drawable")||I.setAttribute("drawable",""),I.parentNode!==j){j.appendChild(I),u.add(b),j.onpaint=Ht=>{const _e=Ht.changedElements;for(const He of u)_e.includes(He.image)&&(He.needsUpdate=!0)},j.requestPaint();return}let Ut;try{Ut=j.getElementImageDefaultSize(I)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;j.requestPaint();return}const bt=Math.ceil(Ut.width),ct=Math.ceil(Ut.height);if(bt===0||ct===0)return;(rt||R.__width!==bt||R.__height!==ct)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,bt,ct,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=bt,R.__height=ct),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,I,{width:bt,height:ct}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if($.length>0){if(st&&rt){const j=It($[0]);e.texStorage2D(s.TEXTURE_2D,yt,C,j.width,j.height)}for(let j=0,Ut=$.length;j<Ut;j++)H=$[j],st?ot&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,W,Q,H):e.texImage2D(s.TEXTURE_2D,j,C,W,Q,H);b.generateMipmaps=!1}else if(st){if(rt){const j=It(I);e.texStorage2D(s.TEXTURE_2D,yt,C,j.width,j.height)}ot&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,W,Q,I)}else e.texImage2D(s.TEXTURE_2D,0,C,W,Q,I);M(b)&&b.mipmapsAutoUpdate===!0&&S(nt),pt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Be(R,b,G){if(b.image.length!==6)return;const nt=ie(R,b),et=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+G);const dt=n.get(et);if(et.version!==dt.__version||nt===!0){e.activeTexture(s.TEXTURE0+G);const pt=$t.getPrimaries($t.workingColorSpace),T=b.colorSpace===qn?null:$t.getPrimaries(b.colorSpace),I=b.colorSpace===qn||pt===T?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,I);const W=b.isCompressedTexture||b.image[0].isCompressedTexture,Q=b.image[0]&&b.image[0].isDataTexture,C=[];for(let ct=0;ct<6;ct++)!W&&!Q?C[ct]=x(b.image[ct],!0,i.maxCubemapSize):C[ct]=Q?b.image[ct].image:b.image[ct],C[ct]=Ct(b,C[ct]);const H=C[0],$=a.convert(b.format,b.colorSpace),st=a.convert(b.type);let rt=E(b.internalFormat,$,st,b.normalized,b.colorSpace);const ot=b.isVideoTexture!==!0,yt=dt.__version===void 0||nt===!0,j=et.dataReady;let Ut=y(b,H);Jt(s.TEXTURE_CUBE_MAP,b);let bt;if(b.isDepthTexture){if(rt=_(b.format===Pn,b.type),yt)if(ot)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,rt,H.width,H.height);else for(let ct=0;ct<6;ct++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,rt,H.width,H.height,0,$,st,null)}else if(W){ot&&yt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,rt,H.width,H.height);for(let ct=0;ct<6;ct++){bt=C[ct].mipmaps;for(let Ht=0;Ht<bt.length;Ht++){const _e=bt[Ht];b.format!==Sn?$!==null?ot?j&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht,0,0,_e.width,_e.height,$,_e.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht,rt,_e.width,_e.height,0,_e.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht,0,0,_e.width,_e.height,$,st,_e.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht,rt,_e.width,_e.height,0,$,st,_e.data)}}}else{if(bt=b.mipmaps,ot&&yt){bt.length>0&&Ut++;const ct=It(C[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,rt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(Q){ot?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,C[ct].width,C[ct].height,$,st,C[ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,rt,C[ct].width,C[ct].height,0,$,st,C[ct].data);for(let Ht=0;Ht<bt.length;Ht++){const He=bt[Ht].image[ct].image;ot?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht+1,0,0,He.width,He.height,$,st,He.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht+1,rt,He.width,He.height,0,$,st,He.data)}}else{ot?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,$,st,C[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,rt,$,st,C[ct]);for(let Ht=0;Ht<bt.length;Ht++){const _e=bt[Ht];ot?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht+1,0,0,$,st,_e.image[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht+1,rt,$,st,_e.image[ct])}}}M(b)&&b.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),dt.__version=et.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function re(R,b,G,nt,et,dt){const pt=a.convert(G.format,G.colorSpace),T=a.convert(G.type),I=E(G.internalFormat,pt,T,G.normalized,G.colorSpace),W=n.get(b),Q=n.get(G);if(Q.__renderTarget=b,!W.__hasExternalTextures){const C=Math.max(1,b.width>>dt),H=Math.max(1,b.height>>dt);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,dt,I,C,H,b.depth,0,pt,T,null):e.texImage2D(et,dt,I,C,H,0,pt,T,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),ut(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,et,Q.__webglTexture,0,ce(b)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,et,Q.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function $e(R,b,G){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){const nt=b.depthTexture,et=nt&&nt.isDepthTexture?nt.type:null,dt=_(b.stencilBuffer,et),pt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ut(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce(b),dt,b.width,b.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce(b),dt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,dt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,R)}else{const nt=b.textures;for(let et=0;et<nt.length;et++){const dt=nt[et],pt=a.convert(dt.format,dt.colorSpace),T=a.convert(dt.type),I=E(dt.internalFormat,pt,T,dt.normalized,dt.colorSpace);ut(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce(b),I,b.width,b.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce(b),I,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,I,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ee(R,b,G){const nt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=n.get(b.depthTexture);et.__renderTarget=b;const dt=nt?b.depthTexture.image[0]:b.depthTexture.image;(!et.__webglTexture||dt.width!==b.width||dt.height!==b.height)&&(dt.width=b.width,dt.height=b.height,b.depthTexture.needsUpdate=!0),nt?_t(b.depthTexture,0):ft(b.depthTexture,0);const pt=et.__webglTexture,T=ce(b),I=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,W=b.depthTexture.format===Pn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===zn)ut(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,I,pt,0,T):s.framebufferTexture2D(s.FRAMEBUFFER,W,I,pt,0);else if(b.depthTexture.format===Pn)ut(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,I,pt,0,T):s.framebufferTexture2D(s.FRAMEBUFFER,W,I,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(R){const b=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const nt=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){const et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",et)};nt.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=nt}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)Ee(b.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?Ee(b.__webglFramebuffer[0],R,0):Ee(b.__webglFramebuffer,R,0);else if(G){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=s.createRenderbuffer(),$e(b.__webglDepthbuffer[nt],R,!1);else{const et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),$e(b.__webglDepthbuffer,R,!1);else{const et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ze(R,b,G){const nt=n.get(R);b!==void 0&&re(nt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&De(R)}function ke(R){const b=R.texture,G=n.get(R),nt=n.get(b);R.addEventListener("dispose",F),P(R);const et=R.textures,dt=R.isWebGLCubeRenderTarget===!0,pt=et.length>1;if(pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=b.version,r.memory.textures++),dt){G.__webglFramebuffer=[];for(let T=0;T<6;T++)if(b.mipmaps.length>0){G.__webglFramebuffer[T]=[];for(let I=0;I<b.mipmaps.length;I++)G.__webglFramebuffer[T][I]=s.createFramebuffer()}else G.__webglFramebuffer[T]=s.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let T=0;T<b.mipmaps.length;T++)G.__webglFramebuffer[T]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(pt)for(let T=0,I=et.length;T<I;T++){const W=n.get(et[T]);W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture(),r.memory.textures++)}if(R.samples>0&&ut(R)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let T=0;T<et.length;T++){const I=et[T];G.__webglColorRenderbuffer[T]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[T]);const W=a.convert(I.format,I.colorSpace),Q=a.convert(I.type),C=E(I.internalFormat,W,Q,I.normalized,I.colorSpace,R.isXRRenderTarget===!0),H=ce(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,H,C,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+T,s.RENDERBUFFER,G.__webglColorRenderbuffer[T])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),$e(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),Jt(s.TEXTURE_CUBE_MAP,b);for(let T=0;T<6;T++)if(b.mipmaps.length>0)for(let I=0;I<b.mipmaps.length;I++)re(G.__webglFramebuffer[T][I],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+T,I);else re(G.__webglFramebuffer[T],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+T,0);M(b)?S(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let T=0,I=et.length;T<I;T++){const W=et[T],Q=n.get(W);let C=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(C=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(C,Q.__webglTexture),Jt(C,W),re(G.__webglFramebuffer,R,W,s.COLOR_ATTACHMENT0+T,C,0),M(W)&&S(C)}e.unbindTexture()}else{let T=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(T=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(T,nt.__webglTexture),Jt(T,b),b.mipmaps.length>0)for(let I=0;I<b.mipmaps.length;I++)re(G.__webglFramebuffer[I],R,b,s.COLOR_ATTACHMENT0,T,I);else re(G.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,T,0);M(b)?S(T):b.mipmaps.length>0&&s.texParameteri(T,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&De(R)}function z(R){const b=R.textures;for(let G=0,nt=b.length;G<nt;G++){const et=b[G];if(M(et)&&et.mipmapsAutoUpdate===!0){const dt=A(R),pt=n.get(et).__webglTexture;e.bindTexture(dt,pt),S(dt),e.unbindTexture()}}}const Ge=[];function le(R){if(R.samples>0){if(ut(R)===!1){const b=R.textures,G=R.width,nt=R.height;let et=s.COLOR_BUFFER_BIT;const dt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=n.get(R),T=b.length>1;if(T)for(let W=0;W<b.length;W++)e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let W=0;W<b.length;W++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),T){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pt.__webglColorRenderbuffer[W]);const Q=n.get(b[W]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Q,0)}s.blitFramebuffer(0,0,G,nt,0,0,G,nt,et,s.NEAREST),l===!0&&(Ge.length=0,Ge.push(s.COLOR_ATTACHMENT0+W),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ge.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),T)for(let W=0;W<b.length;W++){e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.RENDERBUFFER,pt.__webglColorRenderbuffer[W]);const Q=n.get(b[W]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.TEXTURE_2D,Q,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ce(R){return Math.min(i.maxSamples,R.samples)}function ut(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Me(R){const b=r.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ct(R,b){const G=R.colorSpace,nt=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==fa&&G!==qn&&($t.getTransfer(G)===ne?(nt!==Sn||et!==tn)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",G)),b}function It(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=it,this.getTextureUnits=lt,this.setTextureUnits=vt,this.setTexture2D=ft,this.setTexture2DArray=St,this.setTexture3D=At,this.setTextureCube=_t,this.rebindTextures=Ze,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ut,this.dispose=V}function c0(s,t){function e(n,i=qn){let a;const r=$t.getTransfer(i);if(n===tn)return s.UNSIGNED_BYTE;if(n===no)return s.UNSIGNED_SHORT_4_4_4_4;if(n===io)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ac)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===rc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ic)return s.BYTE;if(n===sc)return s.SHORT;if(n===rs)return s.UNSIGNED_SHORT;if(n===eo)return s.INT;if(n===bn)return s.UNSIGNED_INT;if(n===an)return s.FLOAT;if(n===En)return s.HALF_FLOAT;if(n===oc)return s.ALPHA;if(n===lc)return s.RGB;if(n===Sn)return s.RGBA;if(n===zn)return s.DEPTH_COMPONENT;if(n===Pn)return s.DEPTH_STENCIL;if(n===cc)return s.RED;if(n===so)return s.RED_INTEGER;if(n===li)return s.RG;if(n===ao)return s.RG_INTEGER;if(n===ro)return s.RGBA_INTEGER;if(n===ia||n===sa||n===aa||n===ra)if(r===ne)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ia)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ia)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mr||n===gr||n===_r||n===xr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===mr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_r)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vr||n===Mr||n===Sr||n===yr||n===br||n===ha||n===Er)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===vr||n===Mr)return r===ne?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Sr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===yr)return a.COMPRESSED_R11_EAC;if(n===br)return a.COMPRESSED_SIGNED_R11_EAC;if(n===ha)return a.COMPRESSED_RG11_EAC;if(n===Er)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wr||n===Tr||n===Ar||n===Rr||n===Cr||n===Lr||n===Pr||n===Dr||n===Ir||n===Nr||n===Ur||n===Fr||n===Or||n===zr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===wr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ar)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ir)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ur)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Or)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Br||n===kr||n===Gr)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Br)return r===ne?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hr||n===Vr||n===da||n===Wr)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Hr)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Vr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const h0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class f0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ac(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Bn({vertexShader:h0,fragmentShader:d0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ht(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u0 extends hi{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new f0,p={},x=e.getContextAttributes();let M=null,S=null;const A=[],E=[],_=new Nt;let y=null,P=null;const L=new sn;L.viewport=new ge;const U=new sn;U.viewport=new ge;const F=[L,U],N=new vd;let k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ft=A[tt];return ft===void 0&&(ft=new Ba,A[tt]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(tt){let ft=A[tt];return ft===void 0&&(ft=new Ba,A[tt]=ft),ft.getGripSpace()},this.getHand=function(tt){let ft=A[tt];return ft===void 0&&(ft=new Ba,A[tt]=ft),ft.getHandSpace()};function Z(tt){const ft=E.indexOf(tt.inputSource);if(ft===-1)return;const St=A[ft];St!==void 0&&(St.update(tt.inputSource,tt.frame,c||r),St.dispatchEvent({type:tt.type,data:tt.inputSource}))}function B(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",J);for(let tt=0;tt<A.length;tt++){const ft=E[tt];ft!==null&&(E[tt]=null,A[tt].disconnect(ft))}k=null,V=null,m.reset();for(const tt in p)delete p[tt];if(t.setRenderTarget(M),d=null,f=null,u=null,i=null,S=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(_.width,_.height,!1),P!==null){const tt=P.camera;tt.fov=P.fov,tt.zoom=P.zoom,tt.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){a=tt,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(tt){if(i=tt,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",B),i.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,At=null,_t=null;x.depth&&(_t=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=x.stencil?Pn:zn,At=x.stencil?Fi:bn);const zt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(zt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new yn(f.textureWidth,f.textureHeight,{format:Sn,type:tn,depthTexture:new Oi(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const St={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new yn(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),kt.setContext(i),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(tt){for(let ft=0;ft<tt.removed.length;ft++){const St=tt.removed[ft],At=E.indexOf(St);At>=0&&(E[At]=null,A[At].disconnect(St))}for(let ft=0;ft<tt.added.length;ft++){const St=tt.added[ft];let At=E.indexOf(St);if(At===-1){for(let zt=0;zt<A.length;zt++)if(zt>=E.length){E.push(St),At=zt;break}else if(E[zt]===null){E[zt]=St,At=zt;break}if(At===-1)break}const _t=A[At];_t&&_t.connect(St)}}function Y(tt,ft){ft===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ft.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(i===null)return;let ft=tt.near,St=tt.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(St=m.depthFar)),N.near=U.near=L.near=ft,N.far=U.far=L.far=St,(k!==N.near||V!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,V=N.far),N.layers.mask=tt.layers.mask|6,L.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;const At=tt.parent,_t=N.cameras;Y(N,At);for(let zt=0;zt<_t.length;zt++)Y(_t[zt],At);N.projectionMatrix.copy(L.projectionMatrix),N.projectionMatrixInverse.copy(L.projectionMatrixInverse),P===null&&tt.isPerspectiveCamera&&(P={camera:tt,fov:tt.fov,zoom:tt.zoom}),it(tt,N,At)};function it(tt,ft,St){St===null?tt.matrix.copy(ft.matrixWorld):(tt.matrix.copy(St.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ft.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ft.projectionMatrix),tt.projectionMatrixInverse.copy(ft.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=qr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(tt){return p[tt]};let lt=null;function vt(tt,ft){if(h=ft.getViewerPose(c||r),g=ft,h!==null){const St=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let At=!1;St.length!==N.cameras.length&&(N.cameras.length=0,At=!0);for(let Pt=0;Pt<St.length;Pt++){const Jt=St[Pt];let ie=null;if(d!==null)ie=d.getViewport(Jt);else{const ae=u.getViewSubImage(f,Jt);ie=ae.viewport,Pt===0&&(t.setRenderTargetTextures(S,ae.colorTexture,ae.depthStencilTexture),t.setRenderTarget(S))}let Wt=F[Pt];Wt===void 0&&(Wt=new sn,Wt.layers.enable(Pt),Wt.viewport=new ge,F[Pt]=Wt),Wt.matrix.fromArray(Jt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Jt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ie.x,ie.y,ie.width,ie.height),Pt===0&&(N.matrix.copy(Wt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),At===!0&&N.cameras.push(Wt)}const _t=i.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const Pt=u.getDepthInformation(St[0]);Pt&&Pt.isValid&&Pt.texture&&m.init(Pt,i.renderState)}if(_t&&_t.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Pt=0;Pt<St.length;Pt++){const Jt=St[Pt].camera;if(Jt){let ie=p[Jt];ie||(ie=new Ac,p[Jt]=ie);const Wt=u.getCameraImage(Jt);ie.sourceTexture=Wt}}}}for(let St=0;St<A.length;St++){const At=E[St],_t=A[St];At!==null&&_t!==void 0&&_t.update(At,ft,c||r)}lt&&lt(tt,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),g=null}const kt=new Dc;kt.setAnimationLoop(vt),this.setAnimationLoop=function(tt){lt=tt},this.dispose=function(){}}}const p0=new de,Vc=new Gt;Vc.set(-1,0,0,0,1,0,0,0,1);function m0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Rc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,M,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(m,p):p.isMeshLambertMaterial?(a(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(m,p),u(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,S=x.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(p0.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vc),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function g0(s,t,e,n){let i={},a={};function r(x,M){const S=M.program;n.uniformBlockBinding(x,S,i[x.id])}function o(x,M){let S=i[x.id];S===void 0&&(g(x),S=l(x),i[x.id]=S,x.addEventListener("dispose",m));const A=M.program;n.updateUBOMapping(x,A);const E=t.render.frame;a[x.id]!==E&&(c(x),a[x.id]=E)}function l(x){const M=s.createBuffer(),S=x.__size,A=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,S,A),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(x){const M=i[x.id],S=x.uniforms,A=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let E=0,_=S.length;E<_;E++){const y=S[E];if(Array.isArray(y))for(let P=0,L=y.length;P<L;P++)h(y[P],E,P,A);else h(y,E,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,M,S,A){if(f(x,M,S,A)===!0){const E=x.__offset,_=x.value;if(Array.isArray(_)){let y=0;for(let P=0;P<_.length;P++){const L=_[P],U=v(L,!0);u(L,x.__data,y),y+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,x.__data)}}function u(x,M,S){typeof x=="number"||typeof x=="boolean"?M[S]=x:x.isMatrix3?(M[S]=x.elements[0],M[S+1]=x.elements[1],M[S+2]=x.elements[2],M[S+3]=0,M[S+4]=x.elements[3],M[S+5]=x.elements[4],M[S+6]=x.elements[5],M[S+7]=0,M[S+8]=x.elements[6],M[S+9]=x.elements[7],M[S+10]=x.elements[8],M[S+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-S),S):x.toArray(M,S)}function f(x,M,S,A){const E=x.value,_=M+"_"+S;if(Array.isArray(E)){A[_]===void 0&&(A[_]=[]);const y=A[_];let P=!1;for(let L=0;L<E.length;L++)d(E[L],y,L)===!0&&(P=!0);return P}return d(E,A,_)}function d(x,M,S){if(M[S]===void 0)return typeof x=="number"||typeof x=="boolean"?M[S]=x:ArrayBuffer.isView(x)?M[S]=x.slice():M[S]=x.clone(),!0;{const A=M[S];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return M[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function g(x){const M=x.uniforms;let S=0;const A=16;for(let _=0,y=M.length;_<y;_++){const P=Array.isArray(M[_])?M[_]:[M[_]];for(let L=0,U=P.length;L<U;L++){const F=P[L],N=Array.isArray(F.value)?F.value:[F.value],k=Array.isArray(M[_])||Array.isArray(F.value);let V=S;for(let B=0,J=N.length;B<J;B++){const Y=N[B],it=v(Y,k),lt=S%A,vt=lt%it.boundary,kt=lt+vt;S+=vt,kt!==0&&A-kt<it.storage&&(S+=A-kt),B===0&&(V=S),S+=it.storage}const Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((S-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}const E=S%A;return E>0&&(S+=A-E),x.__size=S,x.__cache={},this}function v(x,M){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(x){const M=x.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete a[M.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);i={},a={}}return{bind:r,update:o,dispose:p}}const _0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let gn=null;function x0(){return gn===null&&(gn=new sd(_0,16,16,li,En),gn.name="DFG_LUT",gn.minFilter=Ke,gn.magFilter=Ke,gn.wrapS=Dn,gn.wrapT=Dn,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}class v0{constructor(t={}){const{canvas:e=Lh(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=tn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const v=d,m=new Set([ro,ao,so]),p=new Set([tn,bn,rs,Fi,no,io]),x=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,E=null;const _=[],y=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let U=!1,F=null,N=null,k=null,V=null;this._outputColorSpace=Te;let Z=0,B=0,J=null,Y=-1,it=null;const lt=new ge,vt=new ge;let kt=null;const tt=new Vt(0);let ft=0,St=e.width,At=e.height,_t=1,zt=null,xe=null;const Pt=new ge(0,0,St,At),Jt=new ge(0,0,St,At);let ie=!1;const Wt=new ls,ae=new ho;let fe=!1,Be=!1;const re=new de,$e=new D,Ee=new ge,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function ke(){return J===null?_t:1}let z=n;function Ge(w,O){return e.getContext(w,O)}let le,ce,ut,Me,Ct,It,R,b,G,nt,et,dt,pt,T,I,W,Q,C,H,$,st,rt,ot;try{const w={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jr}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),z===null){const O="webgl2";if(z=Ge(O,w),z===null)throw Ge(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(w){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),jt("WebGLRenderer: "+w.message),w}function yt(){le=new yp(z),le.init(),st=new c0(z,le),ce=new dp(z,le,t,st),ut=new o0(z,le),ce.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),N=z.createFramebuffer(),k=z.createFramebuffer(),V=z.createFramebuffer(),Me=new wp(z),Ct=new Ym,It=new l0(z,le,ut,Ct,ce,st,Me),R=new Sp(L),b=new yd(z),rt=new cp(z,b),G=new bp(z,b,Me,rt),nt=new Ap(z,G,b,rt,Me),C=new Tp(z,ce,It),I=new fp(Ct),et=new qm(L,R,le,ce,rt,I),dt=new m0(L,Ct),pt=new Km,T=new e0(le),Q=new lp(L,R,ut,nt,g,l),W=new r0(L,nt,ce),ot=new g0(z,Me,ce,ut),H=new hp(z,le,Me),$=new Ep(z,le,Me),Me.programs=et.programs,L.capabilities=ce,L.extensions=le,L.properties=Ct,L.renderLists=pt,L.shadowMap=W,L.state=ut,L.info=Me}v!==tn&&(P=new Cp(v,e.width,e.height,o,i,a));const j=new u0(L,z);this.xr=j,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const w=le.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=le.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(w){w===void 0||w===_t||(_t=w,this.setSize(St,At,!1))},this.getSize=function(w){return w.set(St,At)},this.setSize=function(w,O,K=!0){if(j.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}St=w,At=O,e.width=Math.floor(w*_t),e.height=Math.floor(O*_t),K===!0&&(e.style.width=w+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(St*_t,At*_t).floor()},this.setDrawingBufferSize=function(w,O,K){St=w,At=O,_t=K,e.width=Math.floor(w*K),e.height=Math.floor(O*K),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(v===tn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(lt)},this.getViewport=function(w){return w.copy(Pt)},this.setViewport=function(w,O,K,X){w.isVector4?Pt.set(w.x,w.y,w.z,w.w):Pt.set(w,O,K,X),ut.viewport(lt.copy(Pt).multiplyScalar(ke()).round())},this.getScissor=function(w){return w.copy(Jt)},this.setScissor=function(w,O,K,X){w.isVector4?Jt.set(w.x,w.y,w.z,w.w):Jt.set(w,O,K,X),ut.scissor(vt.copy(Jt).multiplyScalar(ke()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(w){ut.setScissorTest(ie=w)},this.setOpaqueSort=function(w){zt=w},this.setTransparentSort=function(w){xe=w},this.getClearColor=function(w){return w.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor(...arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,K=!0){let X=0;if(w){let q=!1;if(J!==null){const mt=J.texture.format;q=m.has(mt)}if(q){const mt=J.texture.type,Et=p.has(mt),gt=Q.getClearColor(),Mt=Q.getClearAlpha(),Rt=gt.r,Ft=gt.g,Zt=gt.b;Et?(x[0]=Rt,x[1]=Ft,x[2]=Zt,x[3]=Mt,z.clearBufferuiv(z.COLOR,0,x)):(M[0]=Rt,M[1]=Ft,M[2]=Zt,M[3]=Mt,z.clearBufferiv(z.COLOR,0,M))}else X|=z.COLOR_BUFFER_BIT}O&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),P!==null&&P.dispose(),Q.dispose(),pt.dispose(),T.dispose(),It.dispose(),Ct.dispose(),R.dispose(),nt.dispose(),G.dispose(),rt.dispose(),ot.dispose(),et.dispose(),j.dispose(),j.removeEventListener("sessionstart",Eo),j.removeEventListener("sessionend",wo),Qn.stop()};function Ut(w){w.preventDefault(),ma("WebGLRenderer: Context Lost."),U=!0}function bt(){ma("WebGLRenderer: Context Restored."),U=!1;const w=Me.autoReset,O=W.enabled,K=W.autoUpdate,X=W.needsUpdate,q=W.type;yt(),Me.autoReset=w,W.enabled=O,W.autoUpdate=K,W.needsUpdate=X,W.type=q}function ct(w){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ht(w){const O=w.target;O.removeEventListener("dispose",Ht),_e(O)}function _e(w){He(w),Ct.remove(w)}function He(w){const O=Ct.get(w).programs;O!==void 0&&(O.forEach(function(K){et.releaseProgram(K)}),(w.isShaderMaterial||w.isNodeMaterial)&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,K,X,q,mt){O===null&&(O=De);const Et=q.isMesh&&q.matrixWorld.determinantAffine()<0,gt=Zc(w,O,K,X,q);ut.setMaterial(X,Et);let Mt=K.index,Rt=1;if(X.wireframe===!0){if(Mt=G.getWireframeAttribute(K),Mt===void 0)return;Rt=2}const Ft=K.drawRange,Zt=K.attributes.position;let Tt=Ft.start*Rt,qt=(Ft.start+Ft.count)*Rt;mt!==null&&(Tt=Math.max(Tt,mt.start*Rt),qt=Math.min(qt,(mt.start+mt.count)*Rt)),Mt!==null?(Tt=Math.max(Tt,0),qt=Math.min(qt,Mt.count)):Zt!=null&&(Tt=Math.max(Tt,0),qt=Math.min(qt,Zt.count));const Se=qt-Tt;if(Se<0||Se===1/0)return;rt.setup(q,X,gt,K,Mt);let he,oe=H;if(Mt!==null&&(he=b.get(Mt),oe=$,oe.setIndex(he)),q.isMesh)X.wireframe===!0?(ut.setLineWidth(X.wireframeLinewidth*ke()),oe.setMode(z.LINES)):oe.setMode(z.TRIANGLES);else if(q.isLine){let Ie=X.linewidth;Ie===void 0&&(Ie=1),ut.setLineWidth(Ie*ke()),q.isLineSegments?oe.setMode(z.LINES):q.isLineLoop?oe.setMode(z.LINE_LOOP):oe.setMode(z.LINE_STRIP)}else q.isPoints?oe.setMode(z.POINTS):q.isSprite&&oe.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(le.get("WEBGL_multi_draw"))oe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ie=q._multiDrawStarts,wt=q._multiDrawCounts,Ve=q._multiDrawCount,ee=Mt?b.get(Mt).bytesPerElement:1,jn=Ct.get(X).currentProgram.getUniforms();for(let Ne=0;Ne<Ve;Ne++)jn.setValue(z,"_gl_DrawID",Ne),oe.render(Ie[Ne]/ee,wt[Ne])}else if(q.isInstancedMesh)oe.renderInstances(Tt,Se,q.count);else if(K.isInstancedBufferGeometry){const Ie=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,wt=Math.min(K.instanceCount,Ie);oe.renderInstances(Tt,Se,wt)}else oe.render(Tt,Se)};function bo(w,O,K,X){F!==null&&w.isNodeMaterial&&F.setObject(X,w),fe===!0&&I.setState(w,K,!1),w.transparent===!0&&w.side===Pe&&w.forceSinglePass===!1?(w.side=qe,w.needsUpdate=!0,Vi(w,O,X),w.side=Zn,w.needsUpdate=!0,Vi(w,O,X),w.side=Pe):Vi(w,O,X)}this.compile=function(w,O,K=null){K===null&&(K=w),F!==null&&F.renderStart(w,O,K),E=T.get(K),E.init(O),y.push(E),K.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),w!==K&&w.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Be=this.localClippingEnabled,fe=I.init(this.clippingPlanes,Be),fe===!0&&I.setGlobalState(this.clippingPlanes,O),F!==null&&W.render(E.state.shadowsArray,K,O);const X=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const mt=q.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){const gt=mt[Et];bo(gt,K,O,q),X.add(gt)}else bo(mt,K,O,q),X.add(mt)}),E=y.pop(),F!==null&&F.renderEnd(),X},this.compileAsync=function(w,O,K=null){const X=this.compile(w,O,K);return new Promise(q=>{function mt(){if(X.forEach(function(Et){const Mt=Ct.get(Et).currentProgram;(Mt===void 0||Mt.isReady())&&X.delete(Et)}),X.size===0){q(w);return}setTimeout(mt,10)}le.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Aa=null;function qc(w){Aa&&Aa(w)}function Eo(){Qn.stop()}function wo(){Qn.start()}const Qn=new Dc;Qn.setAnimationLoop(qc),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(w){Aa=w,j.setAnimationLoop(w),w===null?Qn.stop():Qn.start()},j.addEventListener("sessionstart",Eo),j.addEventListener("sessionend",wo),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(w,O);const K=j.enabled===!0&&j.isPresenting===!0,X=P!==null&&(J===null||K)&&P.begin(L,J);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(O),O=j.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,O,J),E=T.get(w,y.length),E.init(O),E.state.textureUnits=It.getTextureUnits(),y.push(E),re.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ae.setFromArrayCamera(O):Wt.setFromProjectionMatrix(re,fn,O.reversedDepth),Be=this.localClippingEnabled,fe=I.init(this.clippingPlanes,Be),A=pt.get(w,_.length),A.init(),_.push(A),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){const Et=L.xr.getDepthSensingMesh();Et!==null&&Ra(Et,O,-1/0,L.sortObjects)}Ra(w,O,0,L.sortObjects),A.finish(),F!==null&&F.updateLights(E.state.lightsArray),L.sortObjects===!0&&A.sort(zt,xe),Ze=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Ze&&Q.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),fe===!0&&I.beginShadows();const q=E.state.shadowsArray;if(W.render(q,w,O),fe===!0&&I.endShadows(),(X&&P.hasRenderPass())===!1){const Et=A.opaque,gt=A.transmissive;if(E.setupLights(),O.isArrayCamera){const Mt=O.cameras;if(gt.length>0)for(let Rt=0,Ft=Mt.length;Rt<Ft;Rt++){const Zt=Mt[Rt];Ao(Et,gt,w,Zt)}Ze&&Q.render(w);for(let Rt=0,Ft=Mt.length;Rt<Ft;Rt++){const Zt=Mt[Rt];To(A,w,Zt,Zt.viewport)}}else gt.length>0&&Ao(Et,gt,w,O),Ze&&Q.render(w),To(A,w,O)}J!==null&&B===0&&(It.updateMultisampleRenderTarget(J),It.updateRenderTargetMipmap(J)),X&&P.end(L),w.isScene===!0&&w.onAfterRender(L,w,O),rt.resetDefaultState(),Y=-1,it=null,y.pop(),y.length>0?(E=y[y.length-1],It.setTextureUnits(E.state.textureUnits),fe===!0&&I.setGlobalState(L.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,F!==null&&F.renderEnd()};function Ra(w,O,K,X){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){const Et=O.isArrayCamera?ae:Wt;if(!w.frustumCulled||w.intersectsFrustum(Et)){X&&Ee.setFromMatrixPosition(w.matrixWorld).applyMatrix4(re);const gt=nt.update(w),Mt=w.material;Mt.visible&&A.push(w,gt,Mt,K,Ee.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){const Et=O.isArrayCamera?ae:Wt;if(!w.frustumCulled||w.intersectsFrustum(Et)){const gt=nt.update(w),Mt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ee.copy(w.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ee.copy(gt.boundingSphere.center)),Ee.applyMatrix4(w.matrixWorld).applyMatrix4(re)),Array.isArray(Mt)){const Rt=gt.groups;for(let Ft=0,Zt=Rt.length;Ft<Zt;Ft++){const Tt=Rt[Ft],qt=Mt[Tt.materialIndex];qt&&qt.visible&&A.push(w,gt,qt,K,Ee.z,Tt,O)}}else Mt.visible&&A.push(w,gt,Mt,K,Ee.z,null,O)}}}const mt=w.children;for(let Et=0,gt=mt.length;Et<gt;Et++)Ra(mt[Et],O,K,X)}function To(w,O,K,X){const{opaque:q,transmissive:mt,transparent:Et}=w;E.setupLightsView(K),fe===!0&&I.setGlobalState(L.clippingPlanes,K),X&&ut.viewport(lt.copy(X)),q.length>0&&us(q,O,K),mt.length>0&&us(mt,O,K),Et.length>0&&us(Et,O,K),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Ao(w,O,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){const Tt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new yn(1,1,{generateMipmaps:!0,type:Tt?En:tn,minFilter:Ui,samples:Math.max(4,ce.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}const mt=E.state.transmissionRenderTarget[X.id],Et=X.viewport||lt;mt.setSize(Et.z*L.transmissionResolutionScale,Et.w*L.transmissionResolutionScale);const gt=L.getRenderTarget(),Mt=L.getActiveCubeFace(),Rt=L.getActiveMipmapLevel();L.setRenderTarget(mt),L.getClearColor(tt),ft=L.getClearAlpha(),ft<1&&L.setClearColor(16777215,.5),L.clear(),Ze&&Q.render(K);const Ft=L.toneMapping;L.toneMapping=Fn;const Zt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),fe===!0&&I.setGlobalState(L.clippingPlanes,X),us(w,K,X),It.updateMultisampleRenderTarget(mt),It.updateRenderTargetMipmap(mt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let qt=0,Se=O.length;qt<Se;qt++){const he=O[qt],{object:oe,geometry:Ie,material:wt,group:Ve}=he;if(wt.side===Pe&&oe.layers.test(X.layers)){const ee=wt.side;wt.side=qe,wt.needsUpdate=!0,Ro(oe,K,X,Ie,wt,Ve),wt.side=ee,wt.needsUpdate=!0,Tt=!0}}Tt===!0&&(It.updateMultisampleRenderTarget(mt),It.updateRenderTargetMipmap(mt))}L.setRenderTarget(gt,Mt,Rt),L.setClearColor(tt,ft),Zt!==void 0&&(X.viewport=Zt),L.toneMapping=Ft}function us(w,O,K){const X=O.isScene===!0?O.overrideMaterial:null;for(let q=0,mt=w.length;q<mt;q++){const Et=w[q],{object:gt,geometry:Mt,group:Rt}=Et;let Ft=Et.material;Ft.allowOverride===!0&&X!==null&&(Ft=X),gt.layers.test(K.layers)&&Ro(gt,O,K,Mt,Ft,Rt)}}function Ro(w,O,K,X,q,mt){F!==null&&q.isNodeMaterial&&F.setObject(w,q),w.onBeforeRender(L,O,K,X,q,mt),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(L,O,K,X,w,mt),q.transparent===!0&&q.side===Pe&&q.forceSinglePass===!1?(q.side=qe,q.needsUpdate=!0,L.renderBufferDirect(K,O,X,q,w,mt),q.side=Zn,q.needsUpdate=!0,L.renderBufferDirect(K,O,X,q,w,mt),q.side=Pe):L.renderBufferDirect(K,O,X,q,w,mt),w.onAfterRender(L,O,K,X,q,mt)}function Co(w){let O=0;for(const K of w)K.texture!==null&&O++;return O}function Vi(w,O,K){O.isScene!==!0&&(O=De);const X=Ct.get(w),q=E.state.lights,mt=E.state.shadowsArray,Et=q.state.version,gt=et.getParameters(w,q.state,mt,O,K,E.state.lightProbeGridArray),Mt=et.getProgramCacheKey(gt);let Rt=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;const Ft=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=R.get(w.envMap||X.environment,Ft),X.envMapRotation=X.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Rt===void 0&&(w.addEventListener("dispose",Ht),Rt=new Map,X.programs=Rt,X.programVariants=new Map);let Zt=Rt.get(Mt);if(Zt!==void 0){if(X.currentProgram===Zt&&X.lightsStateVersion===Et)return Po(w,gt),Zt}else gt.uniforms=et.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,K,gt),w.onBeforeCompile(gt,L),Zt=et.acquireProgram(gt,Mt),Rt.set(Mt,Zt),X.uniforms=gt.uniforms;const Tt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Tt.clippingPlanes=I.uniform),Po(w,gt),X.needsLights=$c(w),X.lightsStateVersion=Et,X.needsLights&&(Tt.ambientLightColor.value=q.state.ambient,Tt.sunLights.value=q.state.sun,Tt.sunLightShadows.value=q.state.sunShadow,Tt.directionalLights.value=q.state.directional,Tt.directionalLightShadows.value=q.state.directionalShadow,Tt.spotLights.value=q.state.spot,Tt.spotLightShadows.value=q.state.spotShadow,Tt.rectAreaLights.value=q.state.rectArea,Tt.ltc_1.value=q.state.rectAreaLTC1,Tt.ltc_2.value=q.state.rectAreaLTC2,Tt.pointLights.value=q.state.point,Tt.pointLightShadows.value=q.state.pointShadow,Tt.hemisphereLights.value=q.state.hemi,Tt.sunShadowMatrix.value=q.state.sunShadowMatrix,Tt.sunShadowCascade.value=q.state.sunShadowCascade,Tt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Tt.spotLightMatrix.value=q.state.spotLightMatrix,Tt.spotLightMap.value=q.state.spotLightMap,Tt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Co(E.state.lightProbeGridArray),X.currentProgram=Zt,X.uniformsList=null,Zt}function Yc(w,O,K,X,q){const mt=Ct.get(w),Et=mt.currentProgram.id+","+X+","+q;let gt=mt.programVariants.get(Et);return gt===void 0?(gt=Vi(w,O,K),mt.programVariants.set(Et,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=X,mt.toneMapping=q),gt}function Lo(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=la.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Po(w,O){const K=Ct.get(w);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Zc(w,O,K,X,q){O.isScene!==!0&&(O=De),It.resetTextureUnits();const mt=O.fog,Et=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,gt=J===null?L.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:$t.workingColorSpace,Mt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Rt=R.get(X.envMap||Et,Mt),Ft=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Zt=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Tt=!!K.morphAttributes.position,qt=!!K.morphAttributes.normal,Se=!!K.morphAttributes.color;let he=Fn;X.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(he=L.toneMapping);const oe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ie=oe!==void 0?oe.length:0,wt=Ct.get(X),Ve=E.state.lights;if(fe===!0&&(Be===!0||w!==it)){const ue=w===it&&X.id===Y;I.setState(X,w,ue)}let ee=!1,jn=!1;X.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Ve.state.version||q.isBatchedMesh&&wt.batching===!1||!q.isBatchedMesh&&wt.batching===!0||q.isBatchedMesh&&wt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&wt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&wt.instancing===!1||!q.isInstancedMesh&&wt.instancing===!0||q.isSkinnedMesh&&wt.skinning===!1||!q.isSkinnedMesh&&wt.skinning===!0||q.isInstancedMesh&&wt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&wt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&wt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&wt.instancingMorph===!1&&q.morphTexture!==null||wt.envMap!==Rt||X.fog===!0&&wt.fog!==mt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==I.numPlanes||wt.numIntersection!==I.numIntersection)||wt.vertexAlphas!==Ft||wt.vertexTangents!==Zt||wt.morphTargets!==Tt||wt.morphNormals!==qt||wt.morphColors!==Se||wt.morphTargetsCount!==Ie||wt.numLightProbeGrids!==Co(E.state.lightProbeGridArray)?ee=!0:(wt.outputColorSpace!==gt||wt.toneMapping!==he)&&(jn=!0):(ee=!0,wt.__version=X.version);let Ne=wt.currentProgram;(ee===!0||jn===!0)&&(Ne=jn===!0?Yc(X,O,q,gt,he):Vi(X,O,q),F&&X.isNodeMaterial&&F.onUpdateProgram(X,Ne,wt));let ps=!1,kn=!1,ti=!1;const Qt=Ne.getUniforms(),Le=wt.uniforms;if(ut.useProgram(Ne.program)&&(ps=!0,kn=!0,ti=!0),X.id!==Y&&(Y=X.id,kn=!0),ps||it!==w){ut.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Qt.setValue(z,"projectionMatrix",w.projectionMatrix),Qt.setValue(z,"viewMatrix",w.matrixWorldInverse);const Ae=Qt.map.cameraPosition;Ae!==void 0&&Ae.setValue(z,$e.setFromMatrixPosition(w.matrixWorld)),ce.logarithmicDepthBuffer&&Qt.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Qt.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),it!==w&&(it=w,kn=!0,ti=!0)}if(wt.needsLights&&(Ve.state.sunShadowMap.length>0&&Qt.setValue(z,"sunShadowMap",Ve.state.sunShadowMap,It),Ve.state.directionalShadowMap.length>0&&Qt.setValue(z,"directionalShadowMap",Ve.state.directionalShadowMap,It),Ve.state.spotShadowMap.length>0&&Qt.setValue(z,"spotShadowMap",Ve.state.spotShadowMap,It),Ve.state.pointShadowMap.length>0&&Qt.setValue(z,"pointShadowMap",Ve.state.pointShadowMap,It)),q.isSkinnedMesh){Qt.setOptional(z,q,"bindMatrix"),Qt.setOptional(z,q,"bindMatrixInverse");const ue=q.skeleton;ue&&(ue.boneTexture===null&&ue.computeBoneTexture(),Qt.setValue(z,"boneTexture",ue.boneTexture,It))}q.isBatchedMesh&&(Qt.setOptional(z,q,"batchingTexture"),Qt.setValue(z,"batchingTexture",q._matricesTexture,It),Qt.setOptional(z,q,"batchingIdTexture"),Qt.setValue(z,"batchingIdTexture",q._indirectTexture,It),Qt.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&Qt.setValue(z,"batchingColorTexture",q._colorsTexture,It));const on=K.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&C.update(q,K,Ne),(kn||wt.receiveShadow!==q.receiveShadow)&&(wt.receiveShadow=q.receiveShadow,Qt.setValue(z,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(Le.envMapIntensity.value=O.environmentIntensity),Le.dfgLUT!==void 0&&(Le.dfgLUT.value=x0()),kn){if(Qt.setValue(z,"toneMappingExposure",L.toneMappingExposure),wt.needsLights&&Kc(Le,ti),mt&&X.fog===!0&&dt.refreshFogUniforms(Le,mt),dt.refreshMaterialUniforms(Le,X,_t,At,E.state.transmissionRenderTarget[w.id]),wt.needsLights&&wt.numLightProbeGrids>0){const ue=S;let Ae=0;for(const un of E.state.lightProbeGridArray)un.texture!==null&&(ue.textures[Ae]=un.texture,ue.min[Ae]=un.boundingBox.min,ue.max[Ae]=un.boundingBox.max,ue.resolution[Ae]=un.resolution,ue.intensity[Ae]=un.intensity,Ae++);for(const un in ue)ue[un].length=Ae;Le.probesSH.value=ue.textures,Le.probesMin.value=ue.min,Le.probesMax.value=ue.max,Le.probesResolution.value=ue.resolution,Le.probesIntensity.value=ue.intensity}la.upload(z,Lo(wt),Le,It)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(la.upload(z,Lo(wt),Le,It),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Qt.setValue(z,"center",q.center),Qt.setValue(z,"modelViewMatrix",q.modelViewMatrix),Qt.setValue(z,"normalMatrix",q.normalMatrix),Qt.setValue(z,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){const ue=X.uniformsGroups;for(let Ae=0,un=ue.length;Ae<un;Ae++){const Io=ue[Ae];ot.update(Io,Ne),ot.bind(Io,Ne)}}return Ne}function Kc(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function $c(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(w,O,K){const X=Ct.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ct.get(w.texture).__webglTexture=O,Ct.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){const K=Ct.get(w);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,K=0){J=w,Z=O,B=K;let X=null,q=!1,mt=!1;if(w){const gt=Ct.get(w);if(gt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(z.FRAMEBUFFER,gt.__webglFramebuffer),lt.copy(w.viewport),vt.copy(w.scissor),kt=w.scissorTest,ut.viewport(lt),ut.scissor(vt),ut.setScissorTest(kt),Y=-1;return}else if(gt.__webglFramebuffer===void 0)It.setupRenderTarget(w);else if(gt.__hasExternalTextures)It.rebindTextures(w,Ct.get(w.texture).__webglTexture,Ct.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ft=w.depthTexture;if(gt.__boundDepthTexture!==Ft){if(Ft!==null&&Ct.has(Ft)&&(w.width!==Ft.image.width||w.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(w)}}const Mt=w.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(mt=!0);const Rt=Ct.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Rt[O])?X=Rt[O][K]:X=Rt[O],q=!0):w.samples>0&&It.useMultisampledRTT(w)===!1?X=Ct.get(w).__webglMultisampledFramebuffer:Array.isArray(Rt)?X=Rt[K]:X=Rt,lt.copy(w.viewport),vt.copy(w.scissor),kt=w.scissorTest}else lt.copy(Pt).multiplyScalar(_t).round(),vt.copy(Jt).multiplyScalar(_t).round(),kt=ie;if(K!==0&&(X=N),ut.bindFramebuffer(z.FRAMEBUFFER,X)&&ut.drawBuffers(w,X),ut.viewport(lt),ut.scissor(vt),ut.setScissorTest(kt),q){const gt=Ct.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,gt.__webglTexture,K)}else if(mt){const gt=O;for(let Mt=0;Mt<w.textures.length;Mt++){const Rt=Ct.get(w.textures[Mt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Mt,Rt.__webglTexture,K,gt)}}else if(w!==null&&K!==0){const gt=Ct.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gt.__webglTexture,K)}Y=-1};function Do(w){const O=Ct.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=ce.textureFormatReadable(w.format),O.__typeReadable=ce.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,K,X,q,mt,Et,gt=0){if(!(w&&w.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){const Rt=ut.getBoundFramebuffer(z.READ_FRAMEBUFFER);ut.bindFramebuffer(z.READ_FRAMEBUFFER,Mt);try{const Ft=w.textures[gt],Zt=Ft.format,Tt=Ft.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+gt);const qt=Do(Ft);if(qt.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-X&&K>=0&&K<=w.height-q&&z.readPixels(O,K,X,q,st.convert(Zt),st.convert(Tt),mt)}finally{ut.bindFramebuffer(z.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(w,O,K,X,q,mt,Et,gt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(O>=0&&O<=w.width-X&&K>=0&&K<=w.height-q){const Rt=ut.getBoundFramebuffer(z.READ_FRAMEBUFFER);ut.bindFramebuffer(z.READ_FRAMEBUFFER,Mt);const Ft=w.textures[gt],Zt=Ft.format,Tt=Ft.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+gt);const qt=Do(Ft);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Se),z.bufferData(z.PIXEL_PACK_BUFFER,mt.byteLength,z.STREAM_READ),z.readPixels(O,K,X,q,st.convert(Zt),st.convert(Tt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(z.READ_FRAMEBUFFER,Rt);const he=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ph(z,he,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Se),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,mt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Se),z.deleteSync(he),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,K=0){const X=Math.pow(2,-K),q=Math.floor(w.image.width*X),mt=Math.floor(w.image.height*X),Et=O!==null?O.x:0,gt=O!==null?O.y:0;It.setTexture2D(w,0),ut.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,Et,gt,q,mt),ut.unbindTexture()},this.copyTextureToTexture=function(w,O,K=null,X=null,q=0,mt=0){let Et,gt,Mt,Rt,Ft,Zt,Tt,qt,Se;const he=w.isCompressedTexture?w.mipmaps[mt]:w.image;if(K!==null)Et=K.max.x-K.min.x,gt=K.max.y-K.min.y,Mt=K.isBox3?K.max.z-K.min.z:1,Rt=K.min.x,Ft=K.min.y,Zt=K.isBox3?K.min.z:0;else{const Qt=Math.pow(2,-q);Et=Math.floor(w.width*Qt),gt=Math.floor(w.height*Qt),w.isDataArrayTexture?Mt=he.depth:w.isData3DTexture?Mt=Math.floor(he.depth*Qt):Mt=1,Rt=0,Ft=0,Zt=0}X!==null?(Tt=X.x,qt=X.y,Se=X.z):(Tt=0,qt=0,Se=0);const oe=st.convert(O.format),Ie=st.convert(O.type);let wt;O.isData3DTexture?(It.setTexture3D(O,0),wt=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(It.setTexture2DArray(O,0),wt=z.TEXTURE_2D_ARRAY):(It.setTexture2D(O,0),wt=z.TEXTURE_2D),ut.activeTexture(z.TEXTURE0),ut.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),ut.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ut.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);const Ve=ut.getParameter(z.UNPACK_ROW_LENGTH),ee=ut.getParameter(z.UNPACK_IMAGE_HEIGHT),jn=ut.getParameter(z.UNPACK_SKIP_PIXELS),Ne=ut.getParameter(z.UNPACK_SKIP_ROWS),ps=ut.getParameter(z.UNPACK_SKIP_IMAGES);ut.pixelStorei(z.UNPACK_ROW_LENGTH,he.width),ut.pixelStorei(z.UNPACK_IMAGE_HEIGHT,he.height),ut.pixelStorei(z.UNPACK_SKIP_PIXELS,Rt),ut.pixelStorei(z.UNPACK_SKIP_ROWS,Ft),ut.pixelStorei(z.UNPACK_SKIP_IMAGES,Zt);const kn=w.isDataArrayTexture||w.isData3DTexture,ti=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){const Qt=Ct.get(w),Le=Ct.get(O),on=Ct.get(Qt.__renderTarget),ue=Ct.get(Le.__renderTarget);ut.bindFramebuffer(z.READ_FRAMEBUFFER,on.__webglFramebuffer),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Ae=0;Ae<Mt;Ae++)kn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ct.get(w).__webglTexture,q,Zt+Ae),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ct.get(O).__webglTexture,mt,Se+Ae)),z.blitFramebuffer(Rt,Ft,Rt+Et,Ft+gt,Tt,qt,Tt+Et,qt+gt,z.DEPTH_BUFFER_BIT,z.NEAREST);ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Ct.has(w)){const Qt=Ct.get(w),Le=Ct.get(O);ut.bindFramebuffer(z.READ_FRAMEBUFFER,k),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let on=0;on<Mt;on++)kn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qt.__webglTexture,q,Zt+on):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Qt.__webglTexture,q),ti?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Le.__webglTexture,mt,Se+on):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Le.__webglTexture,mt),q!==0?z.blitFramebuffer(Rt,Ft,Rt+Et,Ft+gt,Tt,qt,Tt+Et,qt+gt,z.COLOR_BUFFER_BIT,z.NEAREST):ti?z.copyTexSubImage3D(wt,mt,Tt,qt,Se+on,Rt,Ft,Et,gt):z.copyTexSubImage2D(wt,mt,Tt,qt,Rt,Ft,Et,gt);ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ti?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(wt,mt,Tt,qt,Se,Et,gt,Mt,oe,Ie,he.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(wt,mt,Tt,qt,Se,he.width,he.height,Mt,oe,he.data):z.texSubImage3D(wt,mt,Tt,qt,Se,Et,gt,Mt,oe,Ie,he):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,mt,Tt,qt,Et,gt,oe,Ie,he.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,mt,Tt,qt,he.width,he.height,oe,he.data):z.texSubImage2D(z.TEXTURE_2D,mt,Tt,qt,Et,gt,oe,Ie,he);ut.pixelStorei(z.UNPACK_ROW_LENGTH,Ve),ut.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ee),ut.pixelStorei(z.UNPACK_SKIP_PIXELS,jn),ut.pixelStorei(z.UNPACK_SKIP_ROWS,Ne),ut.pixelStorei(z.UNPACK_SKIP_IMAGES,ps),mt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(wt),ut.unbindTexture()},this.initRenderTarget=function(w){Ct.get(w).__webglFramebuffer===void 0&&It.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?It.setTextureCube(w,0):w.isData3DTexture?It.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?It.setTexture2DArray(w,0):It.setTexture2D(w,0),ut.unbindTexture()},this.resetState=function(){Z=0,B=0,J=null,ut.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}function je(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,l=new se;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in u.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.morphAttributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in a){const u=Gl(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<r[h].length;++v)d.push(r[h][v][f]);const g=Gl(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Gl(s){let t,e,n,i=-1,a=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=h.isInterleavedBufferAttribute?an:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new rn(r,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const v=h.getComponent(f,g);o.setComponent(f+u,g,v)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const M0=new Float64Array(1);new Int32Array(M0.buffer);const Dt=(s,t,e)=>Math.max(t,Math.min(e,s)),rr=(s,t,e)=>s+(t-s)*e,Nn=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),be=Math.PI*2;function Yn(s,t,e,n){let i=((t-s+Math.PI)%be+be)%be-Math.PI;return s+i*(1-Math.exp(-e*n))}function wa(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}let ji=null;function Un(){if(ji)return ji;const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,.85)"),e.addColorStop(.42,"rgba(255,255,255,.30)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),ji=new wn(s),ji.colorSpace=Te,ji}let $s=null;function Wc(){if($s)return $s;const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,64);return e.addColorStop(0,"rgba(4,2,14,.72)"),e.addColorStop(.55,"rgba(4,2,14,.36)"),e.addColorStop(1,"rgba(4,2,14,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),$s=new wn(s),$s}function Ta(s,t=8,e=.8){const n=new yc({map:Un(),color:s,transparent:!0,opacity:e,blending:ve,depthWrite:!1,toneMapped:!1}),i=new nd(n);return i.scale.setScalar(t),i}function Hl(s,t,e,n=null){const i=new D().subVectors(e,t),a=i.length();if(a<1e-4){s.visible=!1;return}s.visible=!0,s.position.copy(t).addScaledVector(i,.5),s.quaternion.setFromUnitVectors(new D(0,1,0),i.multiplyScalar(1/a)),n!==null&&s.scale.set(n,a,n)}const Lt={ROADS:[-144,-96,-48,0,48,96,144],BLOCKS:[-168,-120,-72,-24,24,72,120,168],HALF:214,SPAWN:new D(72,42,72),TOWER:{x:24,z:24},SUN_DIR:new D(-.69,.105,-.7).normalize()},$r={coral:{type:"deco",wall:"#d9776f",trim:"#ffe0c8",glass:"#1d2942",lit:["#ffd486","#ffb15e","#ff9d7a"],ratio:.44,roof:"#6f4c6e",emissive:.95,metal:.08,rough:.72},cream:{type:"deco",wall:"#e6c39a",trim:"#fff0d8",glass:"#1b2a45",lit:["#ffd88b","#ffe7b0","#8fe8ff"],ratio:.42,roof:"#6f4c6e",emissive:.95,metal:.08,rough:.75},mint:{type:"deco",wall:"#7fc4b4",trim:"#e7fff5",glass:"#12263b",lit:["#9ff4ff","#ffe09a","#c7fff2"],ratio:.46,roof:"#4a4768",emissive:1,metal:.08,rough:.7},pink:{type:"deco",wall:"#e59ab1",trim:"#ffe6ee",glass:"#1d2245",lit:["#ffd6a0","#ff9fd0","#9df2ff"],ratio:.45,roof:"#6f4c6e",emissive:1,metal:.08,rough:.7},lavender:{type:"deco",wall:"#a99bd8",trim:"#f1e8ff",glass:"#151d3d",lit:["#ffd898","#b8a6ff","#8ef1ff"],ratio:.43,roof:"#5a4976",emissive:1,metal:.1,rough:.7},glassTeal:{type:"glass",wall:"#123f52",trim:"#2c6f80",glass:"#0d4a63",lit:["#7ff0ff","#d8fbff","#ffd28c","#ff7ec8"],ratio:.3,roof:"#252b4a",emissive:1.15,metal:.55,rough:.25},glassViolet:{type:"glass",wall:"#241a4d",trim:"#4d3a86",glass:"#2a1d63",lit:["#ff7ec8","#a98bff","#7fe9ff","#ffe2a0"],ratio:.32,roof:"#1e1d3a",emissive:1.15,metal:.55,rough:.25}};function S0(s){const t=$r[s],e=512,n=4,i=e/n,a=wa(s.length*7919+s.charCodeAt(0)*131),r=document.createElement("canvas");r.width=r.height=e;const o=r.getContext("2d"),l=document.createElement("canvas");l.width=l.height=e;const c=l.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,e,e),o.fillStyle=t.wall,o.fillRect(0,0,e,e);for(let f=0;f<1400;f++){const d=a()*e,g=a()*e;o.fillStyle=a()>.5?"rgba(255,255,255,.035)":"rgba(0,0,0,.045)",o.fillRect(d,g,2+a()*14,1)}for(let f=0;f<n;f++)for(let d=0;d<n;d++){const g=d*i,v=f*i,m=a()<t.ratio,p=t.lit[Math.floor(a()*t.lit.length)];if(t.type==="deco"){o.fillStyle=t.trim,o.globalAlpha=.55,o.fillRect(g,v+4,i,5),o.globalAlpha=1;const x=g+26,M=v+28,S=i-52,A=i-58;o.fillStyle="rgba(0,0,0,.25)",o.fillRect(x-5,M-5,S+10,A+10),o.fillStyle=t.trim,o.fillRect(x-4,M-4,S+8,A+8);const E=o.createLinearGradient(0,M,0,M+A);m?(E.addColorStop(0,p),E.addColorStop(1,"#ffb469")):(E.addColorStop(0,"#41537a"),E.addColorStop(.45,t.glass),E.addColorStop(1,"#0a1024")),o.fillStyle=E,o.fillRect(x,M,S,A),o.fillStyle="rgba(10,10,25,.75)",o.fillRect(x+S/2-2,M,4,A),o.fillRect(x,M+A*.42,S,3),o.fillStyle=t.trim,o.fillRect(x-10,M+A+6,S+20,5);for(let _=0;_<6;_++)o.fillRect(x-8+_*(S+16)/5,M+A-8,2,16);m&&(c.fillStyle=p,c.globalAlpha=.85,c.fillRect(x+1,M+1,S-2,A-2),c.globalAlpha=.45,c.fillStyle="#fff",c.fillRect(x+4,M+4,S*.35,A*.3),c.globalAlpha=1,c.fillStyle="#000",c.fillRect(x+S/2-2,M,4,A),c.fillRect(x,M+A*.42,S,3))}else{const x=g+3,M=v+3,S=i-6,A=i-6,E=o.createLinearGradient(x,M,x+S,M+A);m?(E.addColorStop(0,p),E.addColorStop(1,"#ff9c6e")):(E.addColorStop(0,"#4d7fa5"),E.addColorStop(.35,t.glass),E.addColorStop(.72,"#1a1a4e"),E.addColorStop(1,"#28154f")),o.fillStyle=E,o.fillRect(x,M,S,A),o.fillStyle=t.trim,o.globalAlpha=.75,o.fillRect(g,v,i,4),o.fillRect(g,v,4,i),o.globalAlpha=1,o.fillStyle="rgba(8,8,24,.55)",o.fillRect(x,v+i*.62,S,2),m?(c.fillStyle=p,c.globalAlpha=.88,c.fillRect(x,M,S,A),c.globalAlpha=.35,c.fillStyle="#fff",c.fillRect(x+6,M+8,S*.35,A*.3),c.globalAlpha=1,c.fillStyle="#000",c.fillRect(x,v+i*.62,S,2)):a()<.35&&(c.fillStyle=p,c.globalAlpha=.16,c.fillRect(x+8,M+A*.35,S-16,A*.4),c.globalAlpha=1)}}const h=new wn(r);h.colorSpace=Te;const u=new wn(l);u.colorSpace=Te;for(const f of[h,u])f.wrapS=f.wrapT=as,f.anisotropy=4;return{map:h,emissiveMap:u}}function y0(s,t,e){const n=s/2,i=e/2,a=Math.max(1,Math.round(s/11)),r=Math.max(1,Math.round(e/11)),o=Math.max(1,Math.round(t/11)),l=[{n:[1,0,0],q:[[n,0,i],[n,0,-i],[n,t,-i],[n,t,i]],u:r},{n:[-1,0,0],q:[[-n,0,-i],[-n,0,i],[-n,t,i],[-n,t,-i]],u:r},{n:[0,0,1],q:[[-n,0,i],[n,0,i],[n,t,i],[-n,t,i]],u:a},{n:[0,0,-1],q:[[n,0,-i],[-n,0,-i],[-n,t,-i],[n,t,-i]],u:a}],c=[],h=[],u=[],f=[];let d=0;for(const v of l){for(let m=0;m<4;m++)c.push(...v.q[m]),h.push(...v.n),u.push(m===0||m===3?0:v.u,m<2?0:o);f.push(d,d+1,d+2,d,d+2,d+3),d+=4}const g=new se;return g.setAttribute("position",new Bt(c,3)),g.setAttribute("normal",new Bt(h,3)),g.setAttribute("uv",new Bt(u,2)),g.setIndex(f),g}function b0(s,t,e,n,i,a=.16){const r=new Ye(n,i);r.rotateX(-Math.PI/2);const o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,o.getX(l)*n*a,o.getY(l)*i*a);return r.translate(s,e,t),r}function _n(s,t,e,n,i,a){const r=new me(s,t,e);return r.translate(n,i,a),r}function Ri({title:s,sub:t="",color:e="#fff",glow:n="#ff2e88",width:i=1024,height:a=384,vertical:r=!1,panel:o=!0,bg:l="rgba(10,5,26,.86)"}){const c=document.createElement("canvas");c.width=i,c.height=a;const h=c.getContext("2d");if(h.clearRect(0,0,i,a),o){const f=h.createLinearGradient(0,0,0,a);f.addColorStop(0,l),f.addColorStop(1,"rgba(24,8,46,.9)"),h.fillStyle=f,h.fillRect(0,0,i,a),h.strokeStyle=n,h.lineWidth=7,h.shadowColor=n,h.shadowBlur=26,h.strokeRect(10,10,i-20,a-20),h.shadowBlur=0,h.strokeStyle="rgba(255,255,255,.25)",h.lineWidth=2,h.strokeRect(22,22,i-44,a-44)}if(h.textAlign="center",h.textBaseline="middle",h.shadowColor=n,h.shadowBlur=34,r){const f=s.split(""),d=(a-70)/f.length,g=Math.min(i*.72,d*1.12);h.font=`${g}px "Bebas Neue", Impact, sans-serif`,f.forEach((v,m)=>{h.fillStyle=e,h.fillText(v,i/2,42+d*(m+.5)),h.shadowBlur=0,h.fillStyle="rgba(255,255,255,.92)",h.fillText(v,i/2,42+d*(m+.5)),h.shadowBlur=34})}else{const f=t?a*.52:a*.7;h.font=`${f}px "Bebas Neue", Impact, sans-serif`,h.fillStyle=e,h.fillText(s,i/2,t?a*.43:a*.52,i-80),h.shadowBlur=12,h.fillStyle="rgba(255,255,255,.9)",h.fillText(s,i/2,t?a*.43:a*.52,i-80),t&&(h.shadowBlur=14,h.shadowColor=n,h.font=`600 ${a*.15}px "Rajdhani", sans-serif`,h.fillStyle="#ffe5ef",h.fillText(t,i/2,a*.78,i-100))}const u=new wn(c);return u.colorSpace=Te,u.anisotropy=4,u}function Ci(s,t,e={}){const n=t*(e.aspect||.375),i=new te,a=new Yt({map:s,transparent:!0,side:Zn,toneMapped:!1,depthWrite:!1}),r=new ht(new Ye(t,n),a);if(i.add(r),e.doubleSided!==!1){const o=new ht(new Ye(t,n),a);o.rotation.y=Math.PI,o.position.z=-.12,i.add(o)}return i.userData.w=t,i.userData.h=n,i}function E0(){return new Bn({uniforms:{uTime:{value:0},uSunDir:{value:Lt.SUN_DIR.clone()},uFog:{value:new Vt("#6a3277")}},vertexShader:`
      varying vec3 vW;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      precision highp float;
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uFog;
      varying vec3 vW;
      float wave(vec2 p, float t) {
        return sin(p.x * 0.22 + t * 0.9) * 0.5 + sin(p.y * 0.31 - t * 0.7) * 0.35
             + sin((p.x + p.y) * 0.17 + t * 0.5) * 0.4 + sin(p.x * 0.61 - p.y * 0.47 + t * 1.4) * 0.18;
      }
      void main() {
        vec2 p = vW.xz;
        float e = 1.2;
        float h0 = wave(p, uTime);
        float hx = wave(p + vec2(e, 0.0), uTime) - h0;
        float hz = wave(p + vec2(0.0, e), uTime) - h0;
        vec3 N = normalize(vec3(-hx * 0.9, 1.0, -hz * 0.9));
        vec3 V = normalize(cameraPosition - vW);
        float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
        vec3 deep = vec3(0.012, 0.022, 0.085);
        vec3 mid = vec3(0.045, 0.12, 0.22);
        vec3 col = mix(deep, mid, clamp(fres * 1.25 + h0 * 0.06, 0.0, 1.0));
        col = mix(col, vec3(0.38, 0.11, 0.31), fres * 0.5);
        vec3 R = reflect(-uSunDir, N);
        float spec = pow(max(dot(R, V), 0.0), 70.0);
        vec2 vdir = normalize(-V.xz + 1e-5);
        vec2 sdir = normalize(uSunDir.xz);
        float toward = pow(max(dot(vdir, sdir), 0.0), 14.0);
        float glint = smoothstep(0.25, 1.4, h0 + 0.75) * (0.55 + 0.45 * sin(p.x * 1.3 + p.y * 0.9 + uTime * 2.0));
        col += vec3(1.0, 0.46, 0.28) * (spec * 2.6 + toward * glint * 0.9);
        col += vec3(0.9, 0.25, 0.5) * pow(max(h0 * 0.25, 0.0), 2.0) * 0.12;
        float d = length(vW.xz - cameraPosition.xz);
        col = mix(col, uFog, smoothstep(210.0, 720.0, d) * 0.86);
        gl_FragColor = vec4(col, 1.0);
      }`})}function w0(){return new Bn({side:qe,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSunDir:{value:Lt.SUN_DIR.clone()}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      precision highp float;
      varying vec3 vDir;
      uniform float uTime;
      uniform vec3 uSunDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(13.1, 7.7); a *= 0.5; }
        return v;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 top = vec3(0.022, 0.012, 0.12);
        vec3 mid = vec3(0.25, 0.08, 0.45);
        vec3 low = vec3(1.0, 0.36, 0.42);
        vec3 horizon = vec3(1.0, 0.62, 0.38);
        vec3 col = mix(horizon, low, smoothstep(0.0, 0.085, h));
        col = mix(col, mid, smoothstep(0.05, 0.28, h));
        col = mix(col, top, smoothstep(0.2, 0.7, h));
        if (h < 0.0) col = mix(horizon * 0.8, vec3(0.35, 0.16, 0.42), smoothstep(0.0, -0.25, h));
        // stars in upper sky
        vec2 sp = d.xz / (abs(d.y) + 0.25) * 26.0;
        float star = step(0.9965, hash(floor(sp))) * smoothstep(0.22, 0.55, h) * (0.5 + 0.5 * sin(uTime * 2.0 + hash(floor(sp)) * 40.0));
        col += vec3(0.9, 0.85, 1.0) * star * 0.9;
        // nebula/cloud bands
        float az = atan(d.z, d.x);
        vec2 cp = vec2(az * 3.0 + uTime * 0.006, h * 15.0);
        float cl = fbm(cp * vec2(1.0, 1.0) + vec2(0.0, 1.7));
        float cloud = smoothstep(0.52, 0.78, cl) * smoothstep(0.01, 0.09, h) * (1.0 - smoothstep(0.24, 0.46, h));
        vec3 cloudCol = mix(vec3(0.24, 0.08, 0.36), vec3(1.0, 0.5, 0.42), smoothstep(0.5, 0.95, cl) * (1.0 - smoothstep(0.08, 0.34, h)));
        col = mix(col, cloudCol, cloud * 0.62);
        // sun
        vec3 sun = normalize(uSunDir);
        float sd = dot(d, sun);
        vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), sun));
        vec3 up2 = cross(sun, right);
        vec2 local = vec2(dot(d, right), dot(d, up2));
        float r = length(local);
        float R = 0.082;
        float disc = smoothstep(R, R - 0.004, r);
        // retro sun slits in lower half
        float slits = 1.0;
        if (local.y < 0.018) {
          float band = fract((local.y - 0.018) * 46.0);
          slits = smoothstep(0.16 + 0.32 * smoothstep(0.0, -0.07, local.y), 0.22 + 0.32 * smoothstep(0.0, -0.07, local.y), band);
        }
        vec3 sunTop = vec3(1.0, 0.93, 0.62);
        vec3 sunBot = vec3(1.0, 0.22, 0.46);
        vec3 sunCol = mix(sunBot, sunTop, smoothstep(-0.07, 0.07, local.y));
        float halo = pow(max(sd, 0.0), 900.0) * 1.6 + pow(max(sd, 0.0), 80.0) * 0.55 + pow(max(sd, 0.0), 12.0) * 0.24;
        col += vec3(1.0, 0.4, 0.3) * halo;
        col = mix(col, sunCol * 1.18, disc * slits * step(-0.005, local.y + 0.04));
        gl_FragColor = vec4(col, 1.0);
      }`})}function T0(s){const e=Lt.HALF,n=document.createElement("canvas");n.width=n.height=2048;const i=n.getContext("2d"),a=m=>(m+e)/(2*e)*2048,r=m=>m/(2*e)*2048,o=wa(4242),l=i.createLinearGradient(0,0,2048,2048);l.addColorStop(0,"#c88f74"),l.addColorStop(.5,"#e2b087"),l.addColorStop(1,"#c98e79"),i.fillStyle=l,i.fillRect(0,0,2048,2048);for(let m=0;m<9e3;m++)i.fillStyle=o()>.5?"rgba(255,230,200,.10)":"rgba(80,40,50,.10)",i.fillRect(o()*2048,o()*2048,1+o()*3,1+o()*2);i.strokeStyle="#5c4258",i.lineWidth=r(2.2),i.strokeRect(a(-188),a(-188),r(376),r(376)),i.strokeStyle="rgba(255,205,170,.35)",i.lineWidth=r(.3),i.strokeRect(a(-188)-r(1.1),a(-188)-r(1.1),r(376)+r(2.2),r(376)+r(2.2)),i.strokeStyle="rgba(255,240,235,.55)",i.lineWidth=r(1.4),i.strokeRect(a(-210),a(-210),r(420),r(420)),i.strokeStyle="rgba(255,240,235,.28)",i.lineWidth=r(.8),i.strokeRect(a(-213),a(-213),r(426),r(426)),i.fillStyle="#8a7b9f",i.fillRect(a(-186),a(-186),r(372),r(372));for(const m of Lt.BLOCKS)for(const p of Lt.BLOCKS){i.fillStyle="#a08fb4",i.fillRect(a(m-16.6),a(p-16.6),r(33.2),r(33.2)),i.fillStyle="#6f6188",i.fillRect(a(m-15.6),a(p-15.6),r(31.2),r(31.2)),i.strokeStyle="rgba(30,18,50,.18)",i.lineWidth=1;for(let x=-15;x<=15;x+=5)i.beginPath(),i.moveTo(a(m+x),a(p-15.6)),i.lineTo(a(m+x),a(p+15.6)),i.stroke(),i.beginPath(),i.moveTo(a(m-15.6),a(p+x)),i.lineTo(a(m+15.6),a(p+x)),i.stroke()}const c=r(11.2),h=r(.22);(()=>{i.fillStyle="#171a2c";for(const m of Lt.ROADS)i.fillRect(a(m)-c/2,a(-151),c,r(302)),i.fillRect(a(-151),a(m)-c/2,r(302),c);for(let m=0;m<4500;m++){const p=a(-150+o()*300),x=a(-150+o()*300);i.fillStyle=o()>.5?"rgba(255,255,255,.025)":"rgba(0,0,0,.10)",i.fillRect(p,x,2+o()*8,1+o()*3)}})();for(const m of Lt.ROADS){const p=a(m);i.fillStyle="rgba(235,205,220,.55)",i.fillRect(p-c/2-3,a(-150),3,r(300)),i.fillRect(p+c/2,a(-150),3,r(300)),i.fillRect(a(-150),p-c/2-3,r(300),3),i.fillRect(a(-150),p+c/2,r(300),3),i.fillStyle="rgba(255,215,150,.30)",i.fillRect(p-c/2+r(.5),a(-150),h,r(300)),i.fillRect(p+c/2-r(.5)-h,a(-150),h,r(300)),i.fillRect(a(-150),p-c/2+r(.5),r(300),h),i.fillRect(a(-150),p+c/2-r(.5)-h,r(300),h)}for(const m of[0])i.fillStyle="rgba(255,44,138,.55)",i.fillRect(a(m)-c/2+r(1),a(-150),r(.75),r(300)),i.fillRect(a(m)+c/2-r(1.75),a(-150),r(.75),r(300)),i.fillRect(a(-150),a(m)-c/2+r(1),r(300),r(.75)),i.fillRect(a(-150),a(m)+c/2-r(1.75),r(300),r(.75));const f=m=>Lt.ROADS.some(p=>Math.abs(m-p)<8.6);i.strokeStyle="rgba(255,216,140,.82)",i.lineWidth=r(.24),i.lineCap="butt";for(const m of Lt.ROADS)for(let p=-150;p<150;p+=5.2)f(p+1.3)||(i.beginPath(),i.moveTo(a(m),a(p)),i.lineTo(a(m),a(p+2.4)),i.stroke(),i.beginPath(),i.moveTo(a(p),a(m)),i.lineTo(a(p+2.4),a(m)),i.stroke());for(const m of Lt.ROADS)for(const p of Lt.ROADS){i.fillStyle="#171a2c",i.fillRect(a(m)-c/2,a(p)-c/2,c,c);const x=i.createRadialGradient(a(m),a(p),0,a(m),a(p),c*.7);x.addColorStop(0,"rgba(90,65,130,.35)"),x.addColorStop(1,"rgba(90,65,130,0)"),i.fillStyle=x,i.fillRect(a(m)-c,a(p)-c,c*2,c*2)}i.fillStyle="rgba(238,224,234,.82)";for(const m of Lt.ROADS)for(const p of Lt.ROADS)for(let x=0;x<5;x++){const M=-r(4.2)+x*r(2.1);i.fillRect(a(m)+M-r(.55),a(p-8.6),r(1.1),r(2.1)),i.fillRect(a(m)+M-r(.55),a(p+6.5),r(1.1),r(2.1)),i.fillRect(a(m-8.6),a(p)+M-r(.55),r(2.1),r(1.1)),i.fillRect(a(m+6.5),a(p)+M-r(.55),r(2.1),r(1.1))}i.save(),i.fillStyle="rgba(255,225,200,.55)",i.font="600 23px Rajdhani, sans-serif",i.textAlign="center";const d=(m,p,x,M,S=14)=>{i.save(),i.translate(p,x),i.rotate(M);const A=m.split("");let _=-(A.length*S)/2;for(const y of A)i.fillText(y,_+S/2,0),_+=S;i.restore()};for(const m of[-96,96])for(const p of[-100,120])d("OCEAN DRIVE",a(m-3),a(p),-Math.PI/2,18);for(const m of[-100,110])for(const p of[-96,96])d("VICE BLVD",a(m),a(p+3),0,18);i.restore();const g=["#ff3d8e","#2ee6df","#ffcf5c","#f5e8ff","#ff7c46"];for(let m=0;m<80;m++){const p=Math.floor(o()*4);let x,M;const S=-196+o()*392,A=192+o()*15;p===0?(x=S,M=-A):p===1?(x=S,M=A):p===2?(x=-A,M=S):(x=A,M=S),!(Math.abs(x)>190&&Math.abs(M)>190)&&(i.save(),i.translate(a(x),a(M)),i.rotate(o()*be),i.fillStyle=g[m%g.length],i.globalAlpha=.85,i.beginPath(),i.arc(0,0,r(1.3+o()),0,be),i.fill(),i.globalAlpha=.35,i.fillStyle="#2a1735",i.fillRect(-r(1.2),-r(.3),r(2.4),r(.6)),i.restore())}const v=new wn(n);return v.colorSpace=Te,v.anisotropy=Math.min(8,s),v}function A0(){const s=[],t=[],e=wa(777);for(let a=0;a<46;a++){let r,o,l=5+e()*3.4;if(a<34){const M=-182+e()*364,S=a%4,A=190.5+e()*4.5;S===0?(r=M,o=-A):S===1?(r=M,o=A):S===2?(r=-A,o=M):(r=A,o=M)}else{const M=Lt.BLOCKS[Math.floor(e()*Lt.BLOCKS.length)],S=Lt.BLOCKS[Math.floor(e()*Lt.BLOCKS.length)];r=M+(e()>.5?16.9:-16.9),o=S+(e()-.5)*14}const c=(e()-.5)*.36,h=e()*be,u=7,f=l/u;let d=0,g=0;for(let M=0;M<u;M++){const S=M/u,A=.32-S*.15,E=new en(A*.88,A,f*1.05,6);E.translate(0,f*.5,0);const _=c*S*f*1.2;E.rotateZ(-Math.cos(h)*_-Math.cos(h)*.04),E.rotateX(Math.sin(h)*_+Math.sin(h)*.04),E.translate(r+d,M*f,o+g),d+=Math.cos(h)*_*.55,g+=Math.sin(h)*_*.55,s.push(E)}const v=r+d,m=o+g,p=l,x=8;for(let M=0;M<x;M++){const S=M/x*be+e()*.35,A=2.8+e()*1.1,E=1.5+e()*.9,_=5,y=.5,P=[],L=[],U=[],F=Math.cos(S),N=Math.sin(S),k=-N,V=F;for(let B=0;B<=_;B++){const J=B/_,Y=J*A,it=p+.35+Math.sin(J*Math.PI*.55)*.75-J*J*E,lt=y*Math.sin(Math.min(1,J*1.25+.08)*Math.PI)*(1-J*.35),vt=v+F*Y,kt=m+N*Y;P.push(vt-k*lt,it-.12*J,kt-V*lt,vt+k*lt,it-.12*J,kt+V*lt);const tt=[.06+J*.1,.32-J*.08,.26-J*.05];if(U.push(...tt,...tt),B<_){const ft=B*2;L.push(ft,ft+1,ft+2,ft+1,ft+3,ft+2)}}const Z=new se;Z.setAttribute("position",new Bt(P,3)),Z.setAttribute("color",new Bt(U,3)),Z.setIndex(L),Z.computeVertexNormals(),t.push(Z)}}const n=je(s.map(a=>(a.deleteAttribute("uv"),a.index?a.toNonIndexed():a)),!1),i=je(t.map(a=>(a.deleteAttribute("uv"),a.index?a.toNonIndexed():a)),!1);return{trunks:n,leaves:i}}function R0(s,t="#fff"){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d"),i=n.createRadialGradient(64,64,0,64,64,64);return i.addColorStop(0,t),i.addColorStop(.45,"rgba(40,20,70,.75)"),i.addColorStop(1,"rgba(20,10,40,0)"),n.fillStyle=i,n.fillRect(0,0,128,128),new wn(e)}function C0(s,t){const e=wa(20261230),n=new te;s.add(n);const i=[],a=[],r=new Map,o=[],l={},c={dark:[],light:[]},h=[],u={};for(const T of Object.keys($r)){const I=$r[T],W=S0(T);u[T]=new pe({map:W.map,emissiveMap:W.emissiveMap,emissive:16777215,emissiveIntensity:I.emissive,roughness:I.rough,metalness:I.metal}),l[T]=[]}function f(T,I,W,Q,C,H,$={}){const st={minX:T-W/2,maxX:T+W/2,minZ:I-Q/2,maxZ:I+Q/2,h:C,x:T,z:I,w:W,d:Q,styleKey:H,landmark:$.landmark||"",roofAccent:$.roofAccent||!1,seed:e()};i.push(st);const rt=y0(W,C,Q);rt.translate(T,0,I),l[H].push(rt);const ot=H==="cream"||H==="coral"||H==="pink"||H==="mint"||H==="lavender";if(!$.noRoof){c[ot?"light":"dark"].push(b0(T,I,C+.02,W,Q));const yt=.36,j=.62;h.push(_n(W+.4,j,yt,T,C+j/2,I-Q/2),_n(W+.4,j,yt,T,C+j/2,I+Q/2),_n(yt,j,Q+.4,T-W/2,C+j/2,I),_n(yt,j,Q+.4,T+W/2,C+j/2,I))}if($.anchors!==!1){const yt=[[T-W/2,I-Q/2,.6,.6],[T+W/2,I-Q/2,-.6,.6],[T-W/2,I+Q/2,.6,-.6],[T+W/2,I+Q/2,-.6,-.6],[T,I-Q/2,0,.7],[T,I+Q/2,0,-.7],[T-W/2,I,.7,0],[T+W/2,I,-.7,0]];for(const[j,Ut,bt,ct]of yt)a.push({pos:new D(j,C,Ut),inX:bt,inZ:ct})}return st}function d(T,I,W,Q,C,H,$){r.has($)||r.set($,[]),r.get($).push(_n(Q,C,H,T,I,W))}const g=["#ff2e88","#22e6ff","#ffc94a","#a35cff","#ff7a3c"];function v(T,I,W,Q,C,H,$,st){f(T,I,W,Q,C+$,H,{noRoof:!1}),d(T,C+$+.25,I-Q/2,W+.12,.16,.16,st),d(T,C+$+.25,I+Q/2,W+.12,.16,.16,st),d(T-W/2,C+$+.25,I,.16,.16,Q+.12,st),d(T+W/2,C+$+.25,I,.16,.16,Q+.12,st)}const m={"-24,-24,-1,-1":{h:72,style:"glassViolet"},"24,-24,1,-1":{h:66,style:"glassTeal"},"-24,24,-1,1":{h:69,style:"glassViolet"},"72,-24,1,-1":{h:58,style:"glassTeal"},"-72,24,-1,1":{h:62,style:"glassViolet"},"24,72,1,1":{h:56,style:"glassTeal"},"-72,-72,-1,-1":{h:54,style:"glassViolet"}},p=["coral","cream","mint","pink","lavender"];for(const T of Lt.BLOCKS)for(const I of Lt.BLOCKS){if(T===Lt.TOWER.x&&I===Lt.TOWER.z){f(T,I,28,28,78,"glassViolet",{landmark:"vice",roofAccent:!0});for(const[C,H]of[["#ff2e88",13.7],["#22e6ff",13.7]])d(T-H,77.4,I,.22,.3,28,C),d(T+H,77.4,I,.22,.3,28,C),d(T,77.4,I-H,28,.3,.22,C),d(T,77.4,I+H,28,.3,.22,C);v(T,I,12,12,78,"glassViolet",8,"#ff2e88"),v(T,I,7,7,86,"glassViolet",7,"#22e6ff"),d(T,96.5,I,.35,10,.35,"#ff2e88"),d(T,99,I,2.4,.18,.18,"#22e6ff");for(let C=0;C<6;C++){const H=-10+C*4;d(T+H,39,I+14.08,.12,70,.12,C%2?"#ff2e88":"#22e6ff"),d(T+14.08,39,I+H,.12,70,.12,C%2?"#22e6ff":"#ff2e88")}continue}if(T===72&&I===72){const C=f(T,I,26,26,42,"pink",{landmark:"avalon",roofAccent:!0});for(const H of["#ff2e88","#ffc94a"])d(T-13.05,41.5,I,.18,.22,26,H),d(T+13.05,41.5,I,.18,.22,26,H),d(T,41.5,I-13.05,26,.22,.18,H),d(T,41.5,I+13.05,26,.22,.18,H);o.push({b:C,text:"HOTEL AVALON",color:"#fff0fa",glow:"#ff2e88",sub:"OCEAN DRIVE · EST. 1986",width:15,yOff:3.4,faces:["+Z","-Z"]});continue}if(Math.abs(T)===168||Math.abs(I)===168){const C=p[Math.floor(e()*p.length)],H=Math.abs(T)===168,$=H?12.5+e()*1.6:27+e()*2.4,st=H?27+e()*2.4:12.5+e()*1.6,rt=11+e()*11+(Math.abs(T)+Math.abs(I)===240?3:0);if(f(T,I,$,st,rt,C,{}),e()<.42){const ot=g[Math.floor(e()*g.length)];d(T,rt-.35,I-st/2-.12,$+.1,.16,.14,ot),d(T,rt-.35,I+st/2+.12,$+.1,.16,.14,ot),H&&(d(T-$/2-.12,rt-.35,I,.14,.16,st+.1,ot),d(T+$/2+.12,rt-.35,I,.14,.16,st+.1,ot))}continue}const Q=Math.hypot(T,I);for(const C of[-1,1])for(const H of[-1,1]){if(e()<.06)continue;const $=T+C*8.15,st=I+H*8.15,rt=m[`${T},${I},${C},${H}`];let ot=11.6+e()*2.2,yt=11.6+e()*2.2,j,Ut;if(rt)j=rt.h,Ut=rt.style,ot=13.4,yt=13.4;else{j=(14+(1-Math.min(1,Q/178))*36)*(.7+e()*.62)+e()*6,j=Math.max(11,Math.min(64,j));const _e=Math.min(.72,.15+j/95);Ut=j>34&&e()<_e?e()>.48?"glassViolet":"glassTeal":p[Math.floor(e()*p.length)]}const bt=f($,st,ot,yt,j,Ut,{}),ct=g[Math.floor(e()*g.length)];if(rt||j>36&&e()<.68){const Ht=ot*(.48+e()*.16),_e=yt*(.48+e()*.16),He=2.6+e()*4.2;v($,st,Ht,_e,j,Ut,He,ct),a.push({pos:new D($,j+He,st),inX:0,inZ:0}),e()<.5&&d($,j+He+2.4,st,.22,5,.22,"#ff2e88"),o.push({b:bt,text:["NEON PALMS","CLUB EROS","SUNSET FM","OCEAN DRIVE","24K","NIGHTSHIFT","VICE CITY","PALMETTO"][Math.floor(e()*8)],color:e()>.5?"#fff1f8":"#dffcff",glow:ct,width:9+e()*3,yOff:2.2,faces:[e()>.5?"+Z":"+X"]})}else j>20&&e()<.5&&(d($,j+.45,st-yt/2,ot+.1,.14,.14,ct),d($,j+.45,st+yt/2,ot+.1,.14,.14,ct),d($-ot/2,j+.45,st,.14,.14,yt+.1,ct),d($+ot/2,j+.45,st,.14,.14,yt+.1,ct));!rt&&j>18&&e()<.24&&d($+(C>0?ot/2+.25:-ot/2-.25),j*.55,st+(H>0?yt/2:-yt/2),.14,j*.82,.14,ct)}}for(const T of Object.keys(l)){if(!l[T].length)continue;const I=je(l[T],!1),W=new ht(I,u[T]);W.frustumCulled=!1,n.add(W)}const x={dark:new pe({color:"#24243c",roughness:.9,metalness:.15}),light:new pe({color:"#6b4a66",roughness:.92,metalness:.05})},M=R0("roof","rgba(255,255,255,.06)");M.wrapS=M.wrapT=as;for(const T of["dark","light"]){if(!c[T].length)continue;x[T].map=M;const I=je(c[T],!1);n.add(new ht(I,x[T]))}if(h.length){const T=new ht(je(h,!1),new pe({color:"#f0dfe6",roughness:.8,metalness:.08}));T.frustumCulled=!1,n.add(T)}const S=[];for(const[T,I]of r){const W=je(I,!1),Q=new Yt({color:T,toneMapped:!1});Q.userData.glowColor=T;const C=new ht(W,Q);C.frustumCulled=!1,n.add(C),S.push({color:T,arr:I})}const A=[];for(const T of o)if(T.text==="HOTEL AVALON"){const I=Ri({title:T.text,sub:T.sub,color:T.color,glow:T.glow,width:1024,height:300}),W=Ci(I,T.width,{aspect:300/1024});W.position.set(T.b.x,T.b.h+T.yOff,T.b.maxZ-.25),n.add(W);for(const Q of[-T.width*.38,T.width*.38])n.add(et(.18,T.yOff+1.2,.18,"#1a1430",T.b.x+Q,T.b.h+(T.yOff+1.2)/2,T.b.maxZ-.32))}else{const I=Ri({title:T.text,color:T.color,glow:T.glow,width:1024,height:320}),W=Ci(I,T.width,{aspect:320/1024}),Q=T.b;let C=Q.x,H=Q.maxZ+.2,$=0;T.faces[0]==="+X"&&(C=Q.maxX+.2,H=Q.z,$=Math.PI/2),W.position.set(C,Q.h+T.yOff,H),W.rotation.y=$,n.add(W);for(const st of[-T.width*.35,T.width*.35]){const rt=$?0:st,ot=$?st:0;n.add(et(.16,T.yOff+1.6,.16,"#1a1430",C+ot,Q.h+(T.yOff+1.6)/2,H+rt))}}{const T=Ri({title:"VICE",sub:"THE CITY NEVER SLEEPS",color:"#fff2fb",glow:"#ff2e88",width:1024,height:320});for(const[Q,C,H]of[[24,24+6.35,0],[24+6.35,24,Math.PI/2]]){const $=Ci(T,12,{aspect:.3125});$.position.set(Q,84.4,C),$.rotation.y=H,n.add($),A.push({p:[Q+(H?2:0),84.4,C+(H?0:2)],c:[1,.25,.55],s:26})}const I=Ri({title:"VICE",vertical:!0,color:"#ffe9f6",glow:"#ff2e88",width:256,height:800}),W=Ci(I,4.2,{aspect:800/256});W.position.set(12.5,48,38.25),n.add(W)}const E=T0(t?.capabilities?.getMaxAnisotropy?.()||4),_=new ht(new Ye(Lt.HALF*2,Lt.HALF*2),new pe({map:E,roughness:.82,metalness:.08}));_.rotation.x=-Math.PI/2,_.position.y=0,n.add(_);const y=w0(),P=new ht(new ci(900,48,24),y);P.frustumCulled=!1,P.renderOrder=-10,s.add(P);const L=E0(),U=new ht(new Ye(3200,3200,1,1),L);U.rotation.x=-Math.PI/2,U.position.y=-.55,s.add(U);const F=new pe({color:"#d6a17c",roughness:.95}),N=new ht(new me(Lt.HALF*2+1,1.6,Lt.HALF*2+1),F);N.position.y=-.8,n.add(N);const k=new md("#ff8dbb","#2a1650",1.15);s.add(k);const V=new xl("#ffb07a",2.6);V.position.copy(Lt.SUN_DIR).multiplyScalar(160),s.add(V);const Z=new xl("#4c7dff",.55);Z.position.set(80,60,100),s.add(Z),s.fog=new lo(new Vt("#6a3277"),120,640);const B=A0(),J=new pe({color:"#5a3a3f",roughness:.95}),Y=new pe({vertexColors:!0,roughness:.8,side:Pe,emissive:"#0a2a26",emissiveIntensity:.45}),it=new ht(B.trunks,J);it.frustumCulled=!1,n.add(it);const lt=new ht(B.leaves,Y);lt.frustumCulled=!1,n.add(lt);const vt=[],kt=[],tt=[];for(const T of Lt.ROADS)for(let I=-138;I<=138;I+=24)for(const W of[-1,1]){const Q=7.2*W;Lt.ROADS.some(C=>Math.abs(C-I)<8)||(vt.push(_n(.14,5.4,.14,T+Q,2.7,I),_n(.9,.1,.1,T+Q-W*.45,5.35,I)),kt.push(T+Q-W*.85,5.2,I),tt.push(1,.72,.42),vt.push(_n(.14,5.4,.14,I,2.7,T+Q),_n(.1,.1,.9,I,5.35,T+Q-W*.45)),kt.push(I,5.2,T+Q-W*.85),tt.push(1,.72,.42))}const ft=new ht(je(vt,!1),new pe({color:"#211a33",roughness:.6,metalness:.6}));ft.frustumCulled=!1,n.add(ft);const St=new se;St.setAttribute("position",new Bt(kt,3)),St.setAttribute("color",new Bt(tt,3));const At=new es(St,new Di({size:3.2,map:Un(),vertexColors:!0,transparent:!0,opacity:.85,blending:ve,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));At.frustumCulled=!1,n.add(At);const _t=[];let zt=0;for(const T of i){if(T.landmark==="vice"){for(const[I,W]of[[-14,-14],[14,-14],[-14,14],[14,14]])_t.push([T.x+I,T.h,T.z+W,[1,.2,.55],18]);continue}if(T.h>38&&zt<46&&e()<.7){const I=S[Math.floor(e()*S.length)].color,W=new Vt(I);_t.push([T.x+(e()>.5?1:-1)*T.w*.45,T.h+.4,T.z+(e()>.5?1:-1)*T.d*.45,[W.r,W.g,W.b],12+e()*12]),zt++}}for(const T of A)_t.push([...T.p,T.c,T.s]);const xe=[],Pt=[];for(const[T,I,W,Q,C]of _t)xe.push(T,I,W),Pt.push(Q[0]*(C/14),Q[1]*(C/14),Q[2]*(C/14));const Jt=new se;Jt.setAttribute("position",new Bt(xe,3)),Jt.setAttribute("color",new Bt(Pt,3));const ie=new es(Jt,new Di({size:16,map:Un(),vertexColors:!0,transparent:!0,opacity:.55,blending:ve,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));ie.frustumCulled=!1,n.add(ie);const Wt=new te;n.add(Wt),Wt.add(et(130,.7,11,"#4a3044",-276,.25,-24));for(let T=0;T<13;T++)Wt.add(et(.5,2.6,.5,"#2c1d33",-216-T*10,-1,-24+(T%2?4:-4)));for(let T=0;T<9;T++)for(const I of[-1,1])Wt.add(et(.16,4.6,.16,"#1a1430",-220-T*14,2.5,-24+I*5)),kt.push(-220-T*14,4.9,-24+I*5);const ae=new te;ae.position.set(-326,19.5,-24),Wt.add(ae);const fe=new Yt({color:"#ff3d9a",toneMapped:!1}),Be=new Yt({color:"#2ee6ff",toneMapped:!1});for(const T of[fe,Be])for(const I of[-.9,.9]){const W=new ht(new fs(16,.22,8,72),T);W.rotation.y=Math.PI/2,W.position.x=I,ae.add(W)}const re=[];for(let T=0;T<16;T++){const I=T/16*be,W=new en(.07,.07,16,5);W.rotateX(I),W.translate(0,Math.sin(I)*8,Math.cos(I)*8),re.push(W.toNonIndexed())}const $e=new ht(je(re,!1),new Yt({color:"#9f7bff",toneMapped:!1}));ae.add($e);const Ee=[],De=[];for(let T=0;T<16;T++){const I=T/16*be,W=Math.sin(I)*16,Q=Math.cos(I)*16;(T%2?Ee:De).push(_n(1.4,1.2,1.5,0,W-1,Q))}ae.add(new ht(je(Ee,!1),fe),new ht(je(De,!1),Be));const Ze=et(1,19.5,1,"#2a1d3a",0,-10.5,0);ae.add(Ze),ae.position.y=20;{const T=Ri({title:"PALMETTO PIER",sub:"NIGHTS · RIDES · SUNSETS",color:"#ffe9f4",glow:"#ff2e88",width:1024,height:300}),I=Ci(T,22,{aspect:300/1024});I.position.set(-228,7.2,-18.4),n.add(I);for(const W of[-8,8])Wt.add(et(.22,7,.22,"#1a1430",-228+W,3.5,-18.6))}const ke=new se;ke.setAttribute("position",new Bt([-326,20,-24],3)),n.add(new es(ke,new Di({size:70,map:Un(),color:"#ff3d9a",transparent:!0,opacity:.4,blending:ve,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1})));const z=new te,Ge=new ht(new ci(14,24,16),new pe({color:"#2c2250",roughness:.45,metalness:.35,emissive:"#1a0f3a",emissiveIntensity:.8}));Ge.scale.set(1,.44,.44),z.add(Ge);const le=new Yt({color:"#ff2e88",toneMapped:!1});for(const[T,I,W]of[[2.6,-10.5,0],[-2.6,-10.5,0],[0,-10.5,0]]){const Q=new ht(new me(4,4.2,.25),le);Q.position.set(0,T,I),Q.rotation.z=T?.2*Math.sign(T):0,z.add(Q)}const ce=et(6,1.6,2.4,"#141027",0,-6.2,0);z.add(ce);{const T=Ri({title:"VICE//WEB",sub:"NIGHTSHIFT 98.7 FM",color:"#fff0fb",glow:"#ff2e88",width:1024,height:320});for(const I of[1,-1]){const W=Ci(T,18,{aspect:.3125,doubleSided:!1});W.position.set(0,.2,I*6.35),I<0&&(W.rotation.y=Math.PI),z.add(W)}}const ut=new _d("#ff4aa5",0,60);z.add(ut),n.add(z);const Me=new se;Me.setAttribute("position",new Bt([24,101,24,-24,78,-24,24,72,-24,-24,75,24],3));const Ct=new es(Me,new Di({size:5,map:Un(),color:"#ff3355",transparent:!0,opacity:.9,blending:ve,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));n.add(Ct);const It=document.createElement("canvas");It.width=It.height=512;const R=It.getContext("2d"),b=210,G=512/(b*2),nt=T=>(T+b)*G;R.fillStyle="#1c2f4a",R.fillRect(0,0,512,512),R.fillStyle="#c79177",R.fillRect(nt(-214),nt(-214),Lt.HALF*2*G,Lt.HALF*2*G),R.fillStyle="#4a3d66",R.fillRect(nt(-190),nt(-190),380*G,380*G),R.fillStyle="#8d6b9a";for(const T of Lt.BLOCKS)for(const I of Lt.BLOCKS)R.fillRect(nt(T-16.5),nt(I-16.5),33*G,33*G);R.fillStyle="#2b2344";for(const T of i)T.landmark==="vice"?R.fillStyle="#ff2e88":T.landmark==="avalon"?R.fillStyle="#22e6ff":R.fillStyle="#5a456f",R.fillRect(nt(T.minX),nt(T.minZ),Math.max(2,T.w*G),Math.max(2,T.d*G));R.strokeStyle="#e9c0d4",R.lineWidth=9.5*G,R.lineCap="round";for(const T of Lt.ROADS)R.beginPath(),R.moveTo(nt(T),nt(-150)),R.lineTo(nt(T),nt(150)),R.stroke(),R.beginPath(),R.moveTo(nt(-150),nt(T)),R.lineTo(nt(150),nt(T)),R.stroke();R.strokeStyle="rgba(255,208,140,.65)",R.lineWidth=1.2,R.setLineDash([5,5]);for(const T of Lt.ROADS)R.beginPath(),R.moveTo(nt(T),nt(-150)),R.lineTo(nt(T),nt(150)),R.stroke(),R.beginPath(),R.moveTo(nt(-150),nt(T)),R.lineTo(nt(150),nt(T)),R.stroke();R.setLineDash([]);function et(T,I,W,Q,C,H,$){const st=new ht(new me(T,I,W),new pe({color:Q,roughness:.7,metalness:.2}));return st.position.set(C,H,$),st}return{group:n,buildings:i,anchors:a,sky:P,skyMat:y,ocean:U,oceanMat:L,blimp:z,ferris:ae,beacon:Ct,mapCanvas:It,roofAt:(T,I,W=1/0)=>{let Q=0;for(const C of i)T>C.minX-.25&&T<C.maxX+.25&&I>C.minZ-.25&&I<C.maxZ+.25&&C.h<=W+.35&&(Q=Math.max(Q,C.h));return Q},topAt:(T,I)=>{let W=0;for(const Q of i)T>Q.minX&&T<Q.maxX&&I>Q.minZ&&I<Q.maxZ&&(W=Math.max(W,Q.h));return W},sunDir:Lt.SUN_DIR,update(T,I){y.uniforms.uTime.value=T,L.uniforms.uTime.value=T,z.position.set(Math.cos(T*.032)*118,68+Math.sin(T*.064)*2.5,Math.sin(T*.032)*118),z.rotation.y=-(T*.032+Math.PI/2),ut.intensity=0,ae.rotation.x=T*.18;const W=.65+.35*Math.pow(Math.max(0,Math.sin(T*2.2)),8);Ct.material.opacity=W,ie.material.opacity=.5+Math.sin(T*1.7)*.07}}}function L0(){const s=document.createElement("canvas");s.width=s.height=256;const t=s.getContext("2d");t.clearRect(0,0,256,256),t.translate(128,128),t.strokeStyle="#7ff6ff",t.fillStyle="#d8fdff",t.shadowColor="#39e6ff",t.shadowBlur=18,t.lineWidth=11,t.lineCap="round";for(const n of[-1,1]){const i=[[[10,-20],[52,-62],[78,-46]],[[12,-8],[66,-26],[92,-8]],[[12,8],[64,26],[88,52]],[[10,20],[46,58],[70,88]]];for(const[a,r,o]of i)t.beginPath(),t.moveTo(a[0]*n,a[1]),t.lineTo(r[0]*n,r[1]),t.lineTo(o[0]*n,o[1]),t.stroke()}t.beginPath(),t.ellipse(0,-34,18,26,0,0,be),t.fill(),t.beginPath(),t.ellipse(0,26,25,42,0,0,be),t.fill();const e=new wn(s);return e.colorSpace=Te,e}function P0(){const s=document.createElement("canvas");s.width=s.height=512;const t=s.getContext("2d");t.clearRect(0,0,512,512);const e=t.createLinearGradient(0,0,512,512);e.addColorStop(0,"rgba(255,70,170,.75)"),e.addColorStop(.5,"rgba(255,60,200,.38)"),e.addColorStop(1,"rgba(70,120,255,.18)"),t.fillStyle=e,t.fillRect(0,0,512,512),t.strokeStyle="rgba(255,235,255,.95)",t.lineWidth=7,t.shadowColor="#ff6ad5",t.shadowBlur=10;const n=20,i=250;for(let r=0;r<=8;r++){const o=-1.25+r/8*1.25;t.beginPath(),t.moveTo(n,i),t.lineTo(n+Math.cos(o)*620,i+Math.sin(o)*620),t.stroke()}for(let r=70;r<520;r+=78)t.beginPath(),t.arc(n,i,r,-1.28,.02),t.stroke();const a=new wn(s);return a.colorSpace=Te,a}function D0(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d");t.clearRect(0,0,128,128),t.strokeStyle="rgba(255,255,255,.9)",t.lineWidth=3;for(let e=0;e<=6;e++)t.beginPath(),t.moveTo(64,64),t.lineTo(64+Math.cos(e/6*be)*70,64+Math.sin(e/6*be)*70),t.stroke();for(let e=18;e<68;e+=15)t.beginPath(),t.arc(64,64,e,0,be),t.stroke();return new wn(s)}function I0(){const s=new pe({color:"#e61e3f",roughness:.42,metalness:.28,emissive:"#5e0618",emissiveIntensity:.55}),t=new pe({color:"#163a9e",roughness:.45,metalness:.35,emissive:"#071447",emissiveIntensity:.55}),e=new pe({color:"#0c0e24",roughness:.5,metalness:.3}),n=new Yt({color:"#f6fbff",toneMapped:!1}),i=new pe({color:"#ffcb5c",roughness:.3,metalness:.8,emissive:"#6b3d00",emissiveIntensity:.5}),a=new ci(1,14,10),r=(U,F)=>new ri(U,F,4,8),o=new te,l=new te;o.add(l);const c=new ht(a,s);c.scale.set(.43,.5,.27),c.position.y=1.28,l.add(c);const h=new ht(a,t);h.scale.set(.32,.26,.24),h.position.y=.97,l.add(h);const u=new ht(new en(.29,.31,.085,12),i);u.position.y=1.05,u.scale.z=.8,l.add(u);const f=new ht(new Ye(.34,.34),new Yt({map:L0(),transparent:!0,depthWrite:!1,toneMapped:!1,blending:ve}));f.position.set(0,1.33,.272),l.add(f);const d=f.clone();d.rotation.y=Math.PI,d.position.set(0,1.34,-.268),l.add(d);const g=new te;g.position.set(0,1.73,0),l.add(g);const v=new ht(a,s);v.scale.set(.225,.255,.235),g.add(v);for(const U of[-1,1]){const F=new ht(a,e);F.scale.set(.085,.122,.026),F.position.set(U*.092,.025,.2),F.rotation.y=U*.32,F.rotation.z=-U*.2,g.add(F);const N=new ht(a,n);N.scale.set(.064,.098,.028),N.position.set(U*.094,.024,.214),N.rotation.y=U*.32,N.rotation.z=-U*.2,g.add(N)}const m=U=>{const F=new te;F.position.set(U*.4,1.5,0),l.add(F);const N=new ht(r(.098,.27),t);N.position.y=-.22,F.add(N);const k=new ht(a,s);k.scale.set(.135,.14,.135),F.add(k);const V=new te;V.position.y=-.45,F.add(V);const Z=new ht(r(.086,.25),s);Z.position.y=-.2,V.add(Z);const B=new ht(new en(.096,.09,.065,10),i);B.position.y=-.37,V.add(B);const J=new te;J.position.y=-.47,V.add(J);const Y=new ht(a,s);return Y.scale.set(.095,.105,.095),J.add(Y),{sh:F,el:V,hand:J}},p=m(-1),x=m(1),M=U=>{const F=new te;F.position.set(U*.17,1.02,0),l.add(F);const N=new ht(r(.128,.3),t);N.position.y=-.26,F.add(N);const k=new te;k.position.y=-.52,F.add(k);const V=new ht(r(.104,.27),t);V.position.y=-.23,k.add(V);const Z=new ht(r(.11,.2),s);Z.position.set(0,-.36,.015),k.add(Z);const B=new ht(new me(.18,.11,.34),s);return B.position.set(0,-.455,.07),k.add(B),{hip:F,knee:k,foot:B}},S=M(-1),A=M(1),E=P0(),_=new Yt({map:E,transparent:!0,opacity:.85,side:Pe,blending:ve,depthWrite:!1,toneMapped:!1}),y=(U,F)=>{const N=new se,[k,V,Z,B]=U;return N.setAttribute("position",new Bt([...k,...V,...Z,...k,...Z,...B],3)),N.setAttribute("uv",new Bt([...F[0],...F[1],...F[2],...F[0],...F[2],...F[3]],2)),N.computeVertexNormals(),N},P=new ht(y([[-1.32,1.38,-.1],[-.36,1.55,-.12],[-.28,.92,-.08],[-.92,1.06,-.1]],[[0,0],[1,0],[1,1],[0,1]]),_),L=new ht(y([[1.32,1.38,-.1],[.36,1.55,-.12],[.28,.92,-.08],[.92,1.06,-.1]],[[0,0],[1,0],[1,1],[0,1]]),_);return P.visible=L.visible=!1,l.add(P,L),o.userData.parts={rig:l,torso:c,pelvis:h,head:g,mask:v,chest:f,armL:p,armR:x,legL:S,legR:A,wingL:P,wingR:L,wingMat:_},{group:o,parts:o.userData.parts}}function Xc(s,t,e){const{rig:n,head:i,armL:a,armR:r,legL:o,legR:l,wingL:c,wingR:h}=s,u=e.dt,f=e.t,d=(S,A,E,_,y=16)=>{S.rotation.x+=(A-S.rotation.x)*Math.min(1,u*y),S.rotation.y+=(E-S.rotation.y)*Math.min(1,u*y),S.rotation.z+=(_-S.rotation.z)*Math.min(1,u*y)};let g=0,v=0,m=0;const p=t==="run",x=e.phase||0;if(t==="idle")v=.02,g=Math.sin(f*1.8)*.018,d(a.sh,.08,0,-.18),d(r.sh,.08,0,.18),d(a.el,-.25,0,0),d(r.el,-.25,0,0),d(o.hip,.02,0,-.05),d(l.hip,.02,0,.05),d(o.knee,.05,0,0),d(l.knee,.05,0,0),d(i,Math.sin(f*.6)*.04,Math.sin(f*.45)*.22,0,6);else if(p){const S=Math.sin(x),A=Math.cos(x);v=.2+Dt(e.speed*.012,0,.16),g=Math.abs(Math.sin(x))*.06,m=S*.04,d(o.hip,S*.95,0,0,22),d(l.hip,-S*.95,0,0,22),d(o.knee,Math.max(0,-A)*1.25+.15,0,0,22),d(l.knee,Math.max(0,A)*1.25+.15,0,0,22),d(a.sh,-S*.8,0,-.18,22),d(r.sh,S*.8,0,.18,22),d(a.el,-.75,0,0,22),d(r.el,-.75,0,0,22),d(i,-.12,0,0)}else if(t==="air"){const S=e.vy>3;v=S?-.1:.22,d(a.sh,S?-.4:.5,0,-.95),d(r.sh,S?-.4:.5,0,.95),d(a.el,-.3,0,0),d(r.el,-.3,0,0),d(o.hip,S?-.5:.25,0,-.14),d(l.hip,S?.3:-.2,0,.14),d(o.knee,S?1:.45,0,0),d(l.knee,S?.6:.65,0,0),d(i,.1,0,0)}else if(t==="swing"){v=.34+Dt(e.speed*.006,0,.22),m=Dt(-(e.lateral||0)*.025,-.45,.45),g=.05;const S=(e.swingSide??1)>0,A=S?r:a,E=S?a:r;d(A.sh,-2.86,0,S?.22:-.22,24),d(A.el,-.12,0,0,24),d(E.sh,.55,0,S?-.95:.95,12),d(E.el,-.5,0,0,12),d(o.hip,.5,0,-.08,9),d(l.hip,-.15,0,.08,9),d(o.knee,.85,0,0,9),d(l.knee,.3,0,0,9),d(i,-.22,0,0,14)}else t==="glide"?(v=1.02,g=.72,m=Dt(-(e.lateral||0)*.03,-.4,.4),d(a.sh,-.1,0,-1.5,14),d(r.sh,-.1,0,1.5,14),d(a.el,-.05,0,0),d(r.el,-.05,0,0),d(o.hip,.08,0,-.12),d(l.hip,.08,0,.12),d(o.knee,.12,0,0),d(l.knee,.12,0,0),d(i,-.62,0,0,12)):(t==="zip"||t==="strike")&&(v=.82,g=.55,m=0,d(a.sh,-2.7,0,-.18,26),d(r.sh,-2.7,0,.18,26),d(a.el,-.1,0,0),d(r.el,-.1,0,0),d(o.hip,.35,0,-.1,18),d(l.hip,.1,0,.1,18),d(o.knee,.45,0,0,18),d(l.knee,.8,0,0,18),d(i,-.5,0,0));const M=e.land||0;n.position.y=g-M*.2,n.rotation.x=v+M*.28,n.rotation.z=m,c.visible=h.visible=t==="glide",t==="glide"&&(s.wingMat.opacity=.72+Math.sin(f*14)*.12,c.scale.setScalar(1+M*0))}function N0(s={}){const t=!!s.boss,e=!!s.brute,n=t?1.42:e?1.22:1,i=s.color||(t?"#3a1d6e":e?"#d05a24":Math.random()>.5?"#5b2bb5":"#127a86"),a=new pe({color:i,roughness:.5,metalness:.25,emissive:i,emissiveIntensity:.16}),r=new pe({color:"#141329",roughness:.75,metalness:.15}),o=new pe({color:t?"#c9c2d8":"#b98570",roughness:.6}),l=new Yt({color:t?"#ffcf4a":"#ff3d9a",toneMapped:!1}),c=new Yt({color:t?"#ffcf4a":"#35f2ff",toneMapped:!1}),h=new ci(1,12,8),u=new te,f=new te;u.add(f);const d=new ht(h,a);d.scale.set(.42,.48,.27),d.position.y=1.27,f.add(d);const g=new ht(h,l);g.scale.set(.16,.16,.05),g.position.set(0,1.36,.26),f.add(g);const v=new ht(new en(.3,.32,.1,10),r);v.position.y=1,f.add(v);const m=new te;m.position.y=1.72,f.add(m);const p=new ht(h,t?o:new pe({color:"#1b1930",roughness:.5}));p.scale.set(.21,.23,.22),m.add(p);const x=new ht(new me(.3,.075,.08),c);if(x.position.set(0,.03,.19),m.add(x),t){const Z=new ht(new en(.12,.22,.22,6),new Yt({color:"#ffcf4a",toneMapped:!1}));Z.position.y=.26,m.add(Z)}const M=Z=>{const B=new te;B.position.set(Z*.4,1.46,0),f.add(B);const J=new ht(new ri(.105,.26,4,8),a);J.position.y=-.21,B.add(J);const Y=new te;Y.position.y=-.44,B.add(Y);const it=new ht(new ri(.09,.24,4,8),r);it.position.y=-.2,Y.add(it);const lt=new te;lt.position.y=-.44,Y.add(lt);const vt=new ht(h,o);return vt.scale.setScalar(.1),lt.add(vt),{sh:B,el:Y,hand:lt}},S=M(-1),A=M(1),E=Z=>{const B=new te;B.position.set(Z*.17,1,0),f.add(B);const J=new ht(new ri(.13,.28,4,8),r);J.position.y=-.26,B.add(J);const Y=new te;Y.position.y=-.51,B.add(Y);const it=new ht(new ri(.105,.26,4,8),r);it.position.y=-.23,Y.add(it);const lt=new ht(new me(.19,.11,.33),new pe({color:"#0c0c1a",roughness:.6}));return lt.position.set(0,-.44,.07),Y.add(lt),{hip:B,knee:Y}},_=E(-1),y=E(1);let P=null;if(t){P=new te;const Z=new ht(new en(.045,.055,1.1,6),new pe({color:"#2a2440",metalness:.8,roughness:.3}));Z.position.y=-.45,P.add(Z);const B=new ht(h,new Yt({color:"#5ff5ff",toneMapped:!1}));B.scale.set(.1,.2,.1),B.position.y=-1,P.add(B),A.hand.add(P)}const L=new ht(new ci(.62,10,8),new Yt({map:D0(),transparent:!0,opacity:.85,depthWrite:!1,side:Pe,blending:ve,toneMapped:!1}));L.position.y=1.18,L.visible=!1,f.add(L);const U=new te,F=new ht(new Ye(1.16,.14),new Yt({color:"#090616",transparent:!0,opacity:.82,depthTest:!1,depthWrite:!1,toneMapped:!1})),N=new Yt({color:t?"#ffcf4a":s.brute?"#ff7b3c":"#ff3d7a",depthTest:!1,depthWrite:!1,toneMapped:!1}),k=new Ye(1.08,.08);k.translate(.54,0,0);const V=new ht(k,N);if(V.position.set(-.54,0,.002),U.add(F,V),F.renderOrder=998,V.renderOrder=999,U.position.y=2.32,f.add(U),u.scale.setScalar(n),t){const Z=Ta("#ffcf4a",6,.45);Z.position.y=1.3,Z.scale.set(5,5,5),u.add(Z)}return{group:u,rig:f,bar:U,barFg:V,barWidth:1.08,cocoon:L,height:2*n,parts:{armL:S,armR:A,legL:_,legR:y,head:m,torso:d,core:g,rig:f,cocoon:L},boss:t,brute:e,scale:n}}function U0(s,t,e,n,i=0,a=.016){const{rig:r,armL:o,armR:l,legL:c,legR:h,head:u}=s,f=Math.min(1,a*16),d=(x,M,S=0)=>{x.rotation.x+=(M-x.rotation.x)*f,x.rotation.z+=(S-x.rotation.z)*f};o.el.rotation.x+=(-.45-o.el.rotation.x)*f,l.el.rotation.x+=(-.45-l.el.rotation.x)*f;let g=.05,v=0,m=Math.sin(e*8.5),p=Math.cos(e*8.5);if(t==="walk"){const x=Dt(n/4.2,.4,1.3);d(c.hip,m*.7*x),d(h.hip,-m*.7*x),d(c.knee,Math.max(0,-p)*.7*x+.1),d(h.knee,Math.max(0,p)*.7*x+.1),d(o.sh,-m*.55),d(l.sh,m*.55),o.el.rotation.x=l.el.rotation.x=-.45,g=.14,v=Math.abs(m)*.04}else if(t==="attack"||i>0){const x=Dt(i,0,1);d(l.sh,-2.4+x*1.7,.2),d(l.el,-.9+x*.8),d(o.sh,-.9,-.3),d(c.hip,.3),d(h.hip,-.3),g=-.06+x*.28,v=.03}else t==="stunned"||t==="webbed"?(d(o.sh,.35,-1),d(l.sh,.35,1),d(o.el,-.2),d(l.el,-.2),g=-.15+Math.sin(e*30)*.03):t==="dead"?(d(o.sh,-.3,-1.2),d(l.sh,-.3,1.2),d(c.hip,.3,-.25),d(h.hip,-.2,.25),g=-.3):(d(o.sh,.05,-.3),d(l.sh,.05,.3),o.el.rotation.x=l.el.rotation.x=-.35,d(c.hip,0),d(h.hip,0),d(c.knee,.04),d(h.knee,.04),g=.03,v=0);r.rotation.x+=(g-r.rotation.x)*.2,r.position.y=v,o.sh.rotation.z+=((t==="attack"?-.25:-.16)-o.sh.rotation.z)*.2,l.sh.rotation.z+=((t==="attack"?.2:.16)-l.sh.rotation.z)*.2}let Js=null;function Qs(s,t,e,n,i,a,r,o,l){const c=new me(s,t,e);c.translate(n,i,a);const h=c.attributes.position.count,u=new Float32Array(h*3);for(let f=0;f<h;f++)u[f*3]=r,u[f*3+1]=o,u[f*3+2]=l;return c.setAttribute("color",new rn(u,3)),c}function F0(){if(Js)return Js;const s=je([new me(1.9,.46,4.2).translate(0,.64,0),new me(1.78,.18,1.2).translate(0,.94,1.46),new me(1.78,.2,.95).translate(0,.95,-1.55),new me(1.46,.09,1.22).translate(0,1.52,-.18),new me(1.72,.06,.34).translate(0,1.12,-2.04),new me(1.96,.16,.34).translate(0,.44,2.1)],!1),t=new me(1.64,.48,1.82).translate(0,1.255,-.14);{const a=t.attributes.position;for(let r=0;r<a.count;r++)a.getY(r)>1.3&&(a.setX(r,a.getX(r)*.88),a.setZ(r,-.18+(a.getZ(r)+.18)*.8));t.computeVertexNormals()}const e=[];for(const a of[-1,1])for(const r of[-1,1]){const o=new en(.38,.38,.3,12);o.rotateZ(Math.PI/2),o.translate(a*.94,.38,r*1.38),e.push(o)}const n=je(e,!1),i=je([Qs(.5,.13,.07,-.6,.86,-2.11,1,.07,.12),Qs(.5,.13,.07,.6,.86,-2.11,1,.07,.12),Qs(.46,.12,.07,-.6,.86,2.11,1,.93,.72),Qs(.46,.12,.07,.6,.86,2.11,1,.93,.72)],!1);return Js={body:s,glass:t,wheels:n,lights:i,shadow:new Ye(3.4,6).rotateX(-Math.PI/2),underglow:new Ye(3.2,5.6).rotateX(-Math.PI/2),lightbar:new me(1.15,.14,.28)},Js}const xn={};function O0(){return xn.glass||(xn.glass=new pe({color:"#0c1228",metalness:.85,roughness:.12,emissive:"#0a1a4a",emissiveIntensity:.55}),xn.wheels=new pe({color:"#0b0b14",roughness:.75,metalness:.2}),xn.lights=new Yt({vertexColors:!0,toneMapped:!1}),xn.shadow=new Yt({map:Wc(),transparent:!0,depthWrite:!1,opacity:.8}),xn.glowR=new Yt({map:Un(),color:"#ff2e88",transparent:!0,opacity:.6,blending:ve,depthWrite:!1,toneMapped:!1}),xn.glowC=new Yt({map:Un(),color:"#22e6ff",transparent:!0,opacity:.6,blending:ve,depthWrite:!1,toneMapped:!1}),xn.glowY=new Yt({map:Un(),color:"#ffc94a",transparent:!0,opacity:.6,blending:ve,depthWrite:!1,toneMapped:!1})),xn}function Jr(s="#ff2e88",t={}){const e=F0(),n=O0(),i=new pe({color:s,metalness:.72,roughness:.28,emissive:s,emissiveIntensity:.08}),a=new te,r=new ht(e.shadow,n.shadow);r.position.y=.03,a.add(r);const o=new ht(e.underglow,(t.police,n.glowC));o.position.y=.09,t.noGlow&&(o.visible=!1),a.add(o);const l=new ht(e.body,i);a.add(l);const c=new ht(e.glass,n.glass);a.add(c);const h=new ht(e.wheels,n.wheels);a.add(h);const u=new ht(e.lights,n.lights);a.add(u);let f=null,d=null;if(t.police){const g=new Yt({color:"#ff2244",toneMapped:!1}),v=new Yt({color:"#2277ff",toneMapped:!1});f=new ht(new me(.55,.12,.26),g),f.position.set(-.3,1.62,-.15),a.add(f),d=new ht(new me(.55,.12,.26),v),d.position.set(.3,1.62,-.15),a.add(d),a.userData.barMats={r:g,b:v},a.userData.underglow=o,i.color.set("#e9edf7"),i.emissive.set("#223366")}return a.userData.paintMat=i,a.userData.sport=!!t.sport,a}function z0(){const s=new te,t=new ht(new zi(.42,0),new Yt({color:"#4ff4ff",toneMapped:!1}));t.scale.set(1,1.55,1),s.add(t);const e=new ht(new zi(.22,0),new Yt({color:"#ffffff",toneMapped:!1}));e.scale.set(1,1.55,1),s.add(e);const n=Ta("#35ecff",3.4,.75);s.add(n);const i=new ht(new fs(.85,.03,6,32),new Yt({color:"#9ffaff",transparent:!0,opacity:.7,blending:ve,depthWrite:!1,toneMapped:!1}));return i.rotation.x=Math.PI/2.4,s.add(i),s.userData.gem=t,s.userData.ring=i,s}function B0(){const s=new te,t=new ht(new me(1.1,1.1,1.1),new pe({color:"#27355e",metalness:.7,roughness:.3,emissive:"#0a2b5c",emissiveIntensity:1.1}));s.add(t);const e=new rd(new od(new me(1.14,1.14,1.14)),new fo({color:"#5ff8ff",toneMapped:!1}));s.add(e);for(let i=0;i<2;i++){const a=new ht(new fs(1.25+i*.26,.045,6,40),new Yt({color:i?"#ff3d9a":"#3ff2ff",transparent:!0,opacity:.85,blending:ve,depthWrite:!1,toneMapped:!1}));a.rotation.x=Math.PI/2+i*.5,s.add(a)}const n=Ta("#38f2ff",5.5,.8);return s.add(n),s.userData.box=t,s}function Vl(s="#ff2e88"){const t=new te,e=new Vt(s),n=new Yt({color:e,transparent:!0,opacity:.13,blending:ve,depthWrite:!1,side:Pe,toneMapped:!1}),i=new ht(new en(1,1.6,110,20,1,!0),n);i.position.y=55,t.add(i);const a=new ht(new en(.16,.16,110,8,1,!0),new Yt({color:"#ffffff",transparent:!0,opacity:.38,blending:ve,depthWrite:!1,toneMapped:!1}));a.position.y=55,t.add(a);const r=new ht(new zi(.85,0),new Yt({color:"#ffffff",toneMapped:!1}));r.scale.set(1,1.45,1),r.position.y=4.2,t.add(r);const o=new Yt({color:e,transparent:!0,opacity:.85,wireframe:!0,toneMapped:!1}),l=new ht(new zi(1.25,0),o);l.scale.set(1,1.45,1),l.position.y=4.2,t.add(l);const c=Ta(s,8,.65);c.position.y=4.2,t.add(c);const h=new ht(new cs(1.7,2.05,44),new Yt({color:e,transparent:!0,opacity:.85,side:Pe,blending:ve,depthWrite:!1,toneMapped:!1}));h.rotation.x=-Math.PI/2,h.position.y=.08,t.add(h);const u=new ht(new cs(2.6,2.7,44),h.material.clone());return u.rotation.x=-Math.PI/2,u.position.y=.09,t.add(u),t.userData={beam:i,inner:a,gem:r,shell:l,glow:c,ring:h,ring2:u,color:e},t}function Wl(s="#f4fbff",t=.04){const e=new en(1,1,1,6,1,!0),n=new Yt({color:s,transparent:!0,opacity:.95,toneMapped:!1}),i=new ht(e,n);return i.visible=!1,i.frustumCulled=!1,i.renderOrder=20,i}class k0{constructor(t){this.scene=t,this.items=[],this.max=420,this.pos=new Float32Array(this.max*3),this.col=new Float32Array(this.max*3),this.parts=[];for(let n=0;n<this.max;n++)this.parts.push({life:0,max:1,vx:0,vy:0,vz:0,grav:0,drag:0,r:0,g:0,b:0});const e=new se;e.setAttribute("position",new rn(this.pos,3)),e.setAttribute("color",new rn(this.col,3)),this.points=new es(e,new Di({size:.7,map:Un(),vertexColors:!0,transparent:!0,opacity:.95,blending:ve,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1})),this.points.frustumCulled=!1,t.add(this.points),this.cursor=0,this.rings=[],this.ringGeo=new cs(.82,1,48),this.hazards=[]}burst(t,e,n=14,i=7,a={}){const r=new Vt(e);for(let o=0;o<n;o++){const l=this.cursor;this.cursor=(this.cursor+1)%this.max;const c=this.parts[l],h=Math.random()*be,u=(Math.random()-.35)*Math.PI,f=i*(.35+Math.random()*.8);c.vx=Math.cos(h)*Math.cos(u)*f,c.vz=Math.sin(h)*Math.cos(u)*f,c.vy=Math.sin(u)*f+(a.up||0),c.life=c.max=(a.life||.7)*(.6+Math.random()*.7),c.grav=a.grav??-14,c.drag=a.drag??1.6;const d=.8+Math.random()*.5;c.r=r.r*d,c.g=r.g*d,c.b=r.b*d,this.pos[l*3]=t.x+(Math.random()-.5)*(a.spread||.4),this.pos[l*3+1]=t.y+(Math.random()-.5)*(a.spread||.4),this.pos[l*3+2]=t.z+(Math.random()-.5)*(a.spread||.4)}}shockwave(t,e="#ff3d9a",n=9,i=.55,a=null){const r=new Yt({color:e,transparent:!0,opacity:.95,blending:ve,depthWrite:!1,side:Pe,toneMapped:!1}),o=new ht(this.ringGeo,r);return o.rotation.x=-Math.PI/2,o.position.copy(t),o.position.y=a??.12,o.scale.setScalar(.2),this.scene.add(o),this.rings.push({mesh:o,age:0,duration:i,maxR:n}),o}bolt(t,e,n="#57f4ff",i=1){const a=[];for(let c=0;c<=9;c++){const h=c/9,u=new D().lerpVectors(t,e,h);c>0&&c<9&&(u.x+=(Math.random()-.5)*i,u.y+=(Math.random()-.5)*i,u.z+=(Math.random()-.5)*i),a.push(u)}const o=new se().setFromPoints(a),l=new Ec(o,new fo({color:n,transparent:!0,opacity:1,blending:ve,depthWrite:!1,toneMapped:!1}));this.scene.add(l),this.items.push({mesh:l,age:0,duration:.22,type:"line"})}hazard(t,e=4.5,n=1.1){const i=new Yt({color:"#ff3355",transparent:!0,opacity:.6,blending:ve,depthWrite:!1,side:Pe,toneMapped:!1}),a=new ht(this.ringGeo,i);a.rotation.x=-Math.PI/2,a.position.copy(t),a.position.y=.15,a.scale.setScalar(e),this.scene.add(a);const r=new ht(new uo(e,36),new Yt({color:"#ff2244",transparent:!0,opacity:.14,blending:ve,depthWrite:!1,side:Pe,toneMapped:!1}));r.rotation.x=-Math.PI/2,r.position.copy(a.position),r.position.y=.13,this.scene.add(r);const o={mesh:a,fill:r,age:0,duration:n,radius:e,pos:t.clone()};return this.hazards.push(o),o}update(t){for(let e=0;e<this.max;e++){const n=this.parts[e];if(n.life>0){n.life-=t,n.vy+=n.grav*t;const i=Math.exp(-n.drag*t);n.vx*=i,n.vy*=i,n.vz*=i,this.pos[e*3]+=n.vx*t,this.pos[e*3+1]+=n.vy*t,this.pos[e*3+2]+=n.vz*t;const a=Math.max(0,n.life/n.max);this.col[e*3]=n.r*a,this.col[e*3+1]=n.g*a,this.col[e*3+2]=n.b*a}else this.col[e*3]=this.col[e*3+1]=this.col[e*3+2]=0,this.pos[e*3+1]=-100}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0;for(let e=this.rings.length-1;e>=0;e--){const n=this.rings[e];n.age+=t;const i=n.age/n.duration;n.mesh.scale.setScalar(.2+i*n.maxR),n.mesh.material.opacity=Math.max(0,1-i)*.95,i>=1&&(this.scene.remove(n.mesh),n.mesh.material.dispose(),this.rings.splice(e,1))}for(let e=this.items.length-1;e>=0;e--){const n=this.items[e];n.age+=t;const i=n.age/n.duration;n.mesh.material.opacity=Math.max(0,1-i),i>=1&&(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.items.splice(e,1))}for(let e=this.scene.children.length-1;e>=0;e--){const n=this.scene.children[e];n.userData.tempFlash&&(n.userData.tempFlash-=t,n.material.opacity=Math.max(0,n.userData.tempFlash/n.userData.tempMax)*.8,n.scale.addScalar(t*n.userData.grow),n.userData.tempFlash<=0&&this.scene.remove(n))}}}class G0{constructor(){this.ctx=null,this.started=!1,this.muted=!1,this.musicOn=!1,this.step=0,this.nextNote=0,this.timer=null,this.masterGain=null,this.targetMusic=.19}start(){if(this.started){this.ctx?.resume?.();return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=1,this.comp=this.ctx.createDynamicsCompressor(),this.comp.threshold.value=-16,this.comp.ratio.value=5,this.master.connect(this.comp),this.comp.connect(this.ctx.destination),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=0,this.musicBus.connect(this.master),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=.55,this.sfxBus.connect(this.master),this.delay=this.ctx.createDelay(1),this.delay.delayTime.value=.33,this.delayFb=this.ctx.createGain(),this.delayFb.gain.value=.34,this.delayGain=this.ctx.createGain(),this.delayGain.gain.value=.35,this.delay.connect(this.delayFb),this.delayFb.connect(this.delay),this.delay.connect(this.delayGain),this.delayGain.connect(this.musicBus);const e=this.ctx.sampleRate*1.2;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);const n=this.noise.getChannelData(0);for(let i=0;i<e;i++)n[i]=Math.random()*2-1;this.started=!0,this.musicOn=!0,this.nextNote=this.ctx.currentTime+.08,this.timer=setInterval(()=>this.schedule(),25),this.fadeMusic(.19,2)}catch(e){console.warn("audio init failed",e)}}fadeMusic(t,e=.4){this.targetMusic=t,this.ctx&&(this.musicBus.gain.cancelScheduledValues(this.ctx.currentTime),this.musicBus.gain.linearRampToValueAtTime(this.muted?0:t,this.ctx.currentTime+e))}toggleMute(){return this.muted=!this.muted,this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.linearRampToValueAtTime(this.muted?0:1,this.ctx.currentTime+.15)),this.muted}schedule(){if(!this.ctx||!this.musicOn)return;const t=60/104/4;for(;this.nextNote<this.ctx.currentTime+.14;)this.playStep(this.step,this.nextNote,t),this.nextNote+=t,this.step=(this.step+1)%256}playStep(t,e,n){const i=t%16,a=Math.floor(t/16)%4,r=[110,87.31,130.81,98],o=[[220,261.63,329.63,440],[174.61,220,261.63,349.23],[261.63,329.63,392,523.25],[196,246.94,293.66,392]],l=r[a],c=o[a];if([0,6,8,11].includes(i)&&this.kick(e,i===0?.85:.6),(i===4||i===12)&&this.snare(e,.42),i%2===0?this.hat(e,i%4===2?.2:.11):(i===7||i===15)&&this.hat(e,.08),[0,2,3,6,8,10,11,14].includes(i)){const f=[0,0,12,0,0,12,0,12][[0,2,3,6,8,10,11,14].indexOf(i)];this.bass(e,l*(f?2:1),n*1.55,i===0?.5:.36)}if(i===0)for(const f of c)this.pad(e,f,n*17,.045);const u=c[[0,1,2,3,2,1,2,3,0,2,1,3,2,3,1,2][i]]*(i%5===0?2:1);this.arp(e,u,n*.9,i%4===0?.15:.095)}env(t,e,n,i,a,r=1e-4){t.gain.cancelScheduledValues(e),t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),e+n),t.gain.exponentialRampToValueAtTime(Math.max(1e-4,r),e+n+i)}kick(t,e){const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(150,t),n.frequency.exponentialRampToValueAtTime(42,t+.13),this.env(i,t,.004,.24,e*.9),n.connect(i),i.connect(this.musicBus),n.start(t),n.stop(t+.3)}snare(t,e){const n=this.ctx.createBufferSource();n.buffer=this.noise;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=1900,i.Q.value=.8;const a=this.ctx.createGain();this.env(a,t,.002,.16,e*.72),n.connect(i),i.connect(a),a.connect(this.musicBus),n.start(t),n.stop(t+.22);const r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(190,t),r.frequency.exponentialRampToValueAtTime(120,t+.08);const o=this.ctx.createGain();this.env(o,t,.002,.09,e*.35),r.connect(o),o.connect(this.musicBus),r.start(t),r.stop(t+.12)}hat(t,e){const n=this.ctx.createBufferSource();n.buffer=this.noise;const i=this.ctx.createBiquadFilter();i.type="highpass",i.frequency.value=7500;const a=this.ctx.createGain();this.env(a,t,.001,.045,e),n.connect(i),i.connect(a),a.connect(this.musicBus),n.start(t,Math.random()),n.stop(t+.06)}bass(t,e,n,i){const a=this.ctx.createOscillator(),r=this.ctx.createGain(),o=this.ctx.createBiquadFilter();a.type="sawtooth",a.frequency.value=e,o.type="lowpass",o.frequency.setValueAtTime(420,t),o.frequency.exponentialRampToValueAtTime(180,t+n),o.Q.value=5,this.env(r,t,.008,n,i),a.connect(o),o.connect(r),r.connect(this.musicBus),a.start(t),a.stop(t+n+.05);const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="triangle",l.frequency.value=e*.5,this.env(c,t,.008,n,i*.55),l.connect(c),c.connect(this.musicBus),l.start(t),l.stop(t+n+.05)}pad(t,e,n,i){for(const a of[-6,6]){const r=this.ctx.createOscillator(),o=this.ctx.createGain(),l=this.ctx.createBiquadFilter();r.type="sawtooth",r.frequency.value=e,r.detune.value=a,l.type="lowpass",l.frequency.value=950,l.Q.value=1,o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(i,t+.8),o.gain.linearRampToValueAtTime(i*.8,t+n*.7),o.gain.linearRampToValueAtTime(1e-4,t+n),r.connect(l),l.connect(o),o.connect(this.musicBus),r.start(t),r.stop(t+n+.1)}}arp(t,e,n,i){const a=this.ctx.createOscillator(),r=this.ctx.createGain(),o=this.ctx.createBiquadFilter();a.type="square",a.frequency.value=e,o.type="lowpass",o.frequency.value=2400,o.Q.value=2,this.env(r,t,.004,n,i),a.connect(o),o.connect(r),r.connect(this.musicBus),r.connect(this.delay),a.start(t),a.stop(t+n+.05)}noiseBurst(t,e,n,i,a,r=0,o=1){if(!this.ctx)return;const l=this.ctx.currentTime+r,c=this.ctx.createBufferSource();c.buffer=this.noise;const h=this.ctx.createBiquadFilter();h.type=e,h.frequency.setValueAtTime(n,l),h.frequency.exponentialRampToValueAtTime(Math.max(40,i),l+t),h.Q.value=o;const u=this.ctx.createGain();this.env(u,l,.006,t,a),c.connect(h),h.connect(u),u.connect(this.sfxBus),c.start(l,Math.random()*.4),c.stop(l+t+.05)}tone(t,e,n,i,a,r=0){if(!this.ctx)return;const o=this.ctx.currentTime+r,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=t,l.frequency.setValueAtTime(e,o),n!==e&&l.frequency.exponentialRampToValueAtTime(Math.max(20,n),o+i),this.env(c,o,.008,i,a),l.connect(c),c.connect(this.sfxBus),l.start(o),l.stop(o+i+.06)}thwip(){this.noiseBurst(.16,"bandpass",3600,900,.32,0,2.5),this.tone("triangle",1300,500,.09,.16)}whoosh(){this.noiseBurst(.34,"bandpass",380,1500,.3,0,1.2)}hit(){this.tone("sine",170,46,.18,.55),this.noiseBurst(.1,"lowpass",2400,300,.35)}blast(){this.tone("sawtooth",720,48,.5,.32),this.noiseBurst(.5,"lowpass",3e3,180,.5),this.tone("sine",90,34,.55,.5)}collect(){[880,1318.5,1760].forEach((t,e)=>this.tone("triangle",t,t,.16,.2,e*.06))}hurt(){this.tone("sawtooth",150,55,.24,.35),this.noiseBurst(.16,"lowpass",900,200,.4)}bomb(){this.noiseBurst(.4,"lowpass",1800,90,.55),this.tone("sine",120,36,.35,.45)}crash(){this.noiseBurst(.35,"lowpass",1400,120,.55),this.tone("square",90,40,.2,.25)}cash(){[659,784,1047,1319].forEach((t,e)=>{this.tone("triangle",t,t,.28,.22,e*.09),this.tone("sine",t*2,t*2,.2,.06,e*.09)})}denied(){this.tone("square",160,110,.12,.14)}ui(){this.tone("triangle",640,940,.1,.2)}siren(){this.tone("sawtooth",780,1180,.35,.07),this.tone("sawtooth",1180,780,.35,.07,.36)}levelup(){[523,659,784,1047,1319].forEach((t,e)=>this.tone("square",t,t,.22,.11,e*.07))}}const at=s=>document.getElementById(s),ca=s=>"$"+Math.max(0,Math.round(s)).toLocaleString("en-US"),Qr=s=>(s=Math.max(0,Math.ceil(s)),`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`),Li=[{title:"SUNSET SHAKEDOWN",tag:"MAIN STORY",reward:750,target:[48,0,48],label:"CARTEL DEAL",brief:"AMBUSH AT 5TH & OCEAN",desc:"Swing down to the cartel deal."},{title:"HOT WHEELS",tag:"MAIN STORY",reward:1200,target:[0,0,0],label:"GETAWAY MEET",brief:"RUN THE GETAWAY DOWN",desc:"Reach the meet, then web the getaway car to a stop."},{title:"SKYLINE HAUL",tag:"MAIN STORY",reward:1600,target:[-48,24,0],label:"SKY-DROP",brief:"GRAB 3 SKY-DROPS",desc:"Swing through the three sky-drop crates before time runs out."},{title:"KINGPIN OF VICE",tag:"FINAL SHOWDOWN",reward:5e3,target:[24,78,34],label:"DON VOLTAGE",brief:"CLIMB THE VICE TOWER",desc:"Get to the VICE tower roof and take down Don Voltage."}],js=[[-48,24,0],[0,28,48],[48,30,-48]],Xl=["#ff2e88","#20e0d0","#ff8a3c","#ffd84a","#a35cff","#f2f0ff","#ff4e5e","#4a8cff"];class xo{constructor(t){this.canvas=t,this.renderer=new v0({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.dpr=Math.min(window.devicePixelRatio||1,1.5),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.toneMapping=to,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=Te,this.scene=new Yh,this.camera=new sn(60,window.innerWidth/window.innerHeight,.1,1800),this.world=C0(this.scene,this.renderer),this.time=0,this.titleTime=0;const e=I0();this.scene.add(e.group),this.hero={group:e.group,parts:e.parts,pos:Lt.SPAWN.clone(),vel:new D,yaw:-2.356,onGround:!0,airTime:0,landTimer:0,runPhase:0,swingActive:!1,swingAnchor:new D,swingLen:0,swingTime:0,swingCooldown:0,swingSide:1,gliding:!1,dash:null,zip:null,webFlash:null,health:100,lastHurt:-99,strikeCd:0,zipCd:0,venomCd:0,bombCd:0,jackCd:0,invuln:0,dead:!1,webCooldown:0},this.heroShadow=new ht(new Ye(2.4,2.4),new Yt({map:Wc(),transparent:!0,depthWrite:!1,opacity:.7})),this.heroShadow.rotation.x=-Math.PI/2,this.scene.add(this.heroShadow),this.webLine=Wl("#f6fbff",.045),this.scene.add(this.webLine),this.webGlow=Wl("#9ff4ff",.11),this.webGlow.material.opacity=.28,this.scene.add(this.webGlow),this.effects=new k0(this.scene),this.audio=new G0,this.marker=Vl("#ff2e88"),this.marker.visible=!1,this.scene.add(this.marker),this.sideMarker=Vl("#2ee6ff"),this.sideMarker.visible=!1,this.scene.add(this.sideMarker),this.crateGroup=new te,this.scene.add(this.crateGroup),this.crates=[],this.shardMeshes=[],this.buildShards(),this.vehicles=[],this.enemies=[],this.cops=[],this.playerCar=null,this.mode="hero",this.cam={yaw:-2.356,pitch:.2,manual:0,shake:0,fov:60,blend:0,fromPos:new D,fromLook:new D},this.keys=new Set,this.joy={x:0,y:0},this.touch={swing:!1,wings:!1},this.pulse={strike:!1,zip:!1,venom:!1,bomb:!1,jack:!1},this.jumpQueued=!1,this.drag=null,this.lookTouch=null,this.dragMoved=0,this.isTouchDevice=window.matchMedia("(pointer: coarse)").matches,this.state="title",this.resetRun(),this.initTraffic(),this.bindInput(),this.bindUI(),this.onResize(),window.addEventListener("resize",()=>this.onResize()),this.clock=new Md,this.loop=this.loop.bind(this),this.updateWorld(.016,.016),this.updateTitleCamera(0),this.renderer.render(this.scene,this.camera),requestAnimationFrame(this.loop)}buildShards(){const t=[[48,3,0],[-48,3,48],[-120,null,24],[120,null,-24],[-72,null,-72],[72,null,-72],[0,19,72],[-96,26,0],[96,24,96],[196,3,96],[-96,3,196],[24,null,16]];this.shardDefs=t.map(([e,n,i])=>{let a=n;return a===null&&(a=this.world.topAt(e,i)+(e===24&&i===16?98:1.6)),new D(e,a,i)});for(const e of this.shardDefs){const n=z0();n.position.copy(e),this.scene.add(n),this.shardMeshes.push(n)}}resetRun(){this.clearMissionActors();for(const e of this.cops)this.scene.remove(e.group);this.cops=[],this.cash=0,this.shards=0,this.takedowns=0,this.heat=0,this.lastCrime=-99,this.heatDecay=0,this.combo=0,this.comboTimer=0,this.playTime=0,this.hostage=0,this.mission={index:0,phase:"travel",target:new D(48,0,48),label:"CARTEL DEAL",timer:0,data:{}},this.side={active:!1,timer:14,data:{}},this.shardCollected=this.shardMeshes.map(()=>!1);for(const e of this.shardMeshes)e.visible=!0;const t=this.hero;t.pos.copy(Lt.SPAWN),t.vel.set(0,0,0),t.yaw=-2.356,t.onGround=!0,t.airTime=0,t.landTimer=0,t.swingActive=!1,t.gliding=!1,t.dash=null,t.zip=null,t.webFlash=null,t.health=100,t.lastHurt=-99,t.strikeCd=t.zipCd=t.venomCd=t.bombCd=t.jackCd=t.invuln=t.swingCooldown=0,t.dead=!1,this.mode="hero",this.playerCar=null,t.group.visible=!0,this.heroShadow.visible=!0;for(const e of this.vehicles)this.scene.remove(e.group);this.vehicles=[],this.cam.yaw=-2.356,this.cam.pitch=.2,this.cam.manual=0,this.cam.shake=0,this.cam.fov=60,this.cam.blend=0,this.hideMarker(),this.hideSideMarker(),at("boss-bar").classList.add("hidden"),at("speedo").classList.add("hidden"),at("hud").classList.remove("driving"),this.resetOverlays(),this.btnSoundUpdate(),this.updateHUD()}resetOverlays(){for(const t of["wasted-screen","ending-screen","pause-menu"])at(t).classList.add("hidden");at("mission-passed").classList.add("hidden"),at("banner").classList.add("hidden"),at("damage-flash").classList.remove("hit"),this.clearTimers("banner"),this.clearTimers("passed"),this.clearTimers("wasted")}clearTimers(t){this["_t_"+t]&&(clearTimeout(this["_t_"+t]),this["_t_"+t]=null)}initTraffic(){const t=Math.random;for(let e=0;e<24;e++){const n=t()>.5?"x":"z",i=Lt.ROADS[Math.floor(t()*Lt.ROADS.length)],a=t()>.5?1:-1,r=Xl[e%Xl.length],o=Jr(r,{sport:e%4===0}),l={group:o,kind:"traffic",color:r,hp:2,maxHp:2,disabled:!1,riding:!1,respawn:0,axis:n,line:i,dir:a,t:-150+t()*300,speed:8.5+t()*5,lane:a>0?2.5:-2.5};this.placeTraffic(l,0),this.scene.add(o),this.vehicles.push(l)}this.spawnCopTimer=0}placeTraffic(t,e){t.t+=t.dir*t.speed*e,t.t>152&&(t.t=-152,Math.random()>.55&&(t.axis=t.axis==="x"?"z":"x",t.line=Lt.ROADS[Math.floor(Math.random()*Lt.ROADS.length)]),t.dir=Math.random()>.5?1:-1,t.lane=t.dir>0?2.5:-2.5),t.t<-152&&(t.t=152,Math.random()>.55&&(t.axis=t.axis==="x"?"z":"x",t.line=Lt.ROADS[Math.floor(Math.random()*Lt.ROADS.length)]),t.dir=Math.random()>.5?1:-1,t.lane=t.dir>0?2.5:-2.5),t.axis==="x"?(t.group.position.set(t.t,0,t.line+t.lane),t.group.rotation.y=t.dir>0?Math.PI/2:-Math.PI/2):(t.group.position.set(t.line+t.lane,0,t.t),t.group.rotation.y=t.dir>0?0:Math.PI)}updateWorld(t,e){if(this.world.update(t,e),this.heroShadow){const a=this.hero,r=this.world.roofAt(a.pos.x,a.pos.z,a.pos.y+.1),o=Math.max(0,a.pos.y-r);this.heroShadow.position.set(a.pos.x,r+.07,a.pos.z);const l=Dt(1+o*.05,1,2.6);this.heroShadow.scale.setScalar(l),this.heroShadow.material.opacity=Dt(.72-o*.025,.12,.72)*(a.group.visible?1:0)}for(let a=0;a<this.shardMeshes.length;a++){const r=this.shardMeshes[a];r.visible&&(r.rotation.y=t*1.8+a,r.position.y=this.shardDefs[a].y+Math.sin(t*2.2+a)*.25,r.userData.gem.rotation.y=t*2.5,r.userData.ring.rotation.z=t*1.2)}for(const a of this.crates)a.group.rotation.y=t*.9,a.group.position.y=a.baseY+Math.sin(t*2+a.i)*.35;const n=this.marker;n.visible&&this.animateMarker(n,t);const i=this.sideMarker;i.visible&&this.animateMarker(i,t)}animateMarker(t,e){const n=t.userData;n.gem.rotation.y=e*1.8,n.shell.rotation.y=-e*1.2,n.gem.position.y=4.2+Math.sin(e*2.4)*.35,n.shell.position.y=n.gem.position.y,n.glow.position.y=n.gem.position.y,n.ring.scale.setScalar(1+Math.sin(e*3)*.08),n.ring2.scale.setScalar(1.35+Math.sin(e*3+1)*.14),n.beam.material.opacity=.1+Math.sin(e*2.2)*.035}updateTitleCamera(t){this.titleTime+=t;const e=this.titleTime,n=Lt.SPAWN,i=82.4+Math.sin(e*.11)*.7,a=45.45+Math.sin(e*.17)*.2,r=84.2+Math.cos(e*.1)*.5;this.camera.fov=58,this.camera.updateProjectionMatrix(),this.camera.position.set(i,a,r),this.camera.lookAt(n.x-10.6,n.y+1.35,n.z-9.6)}bindInput(){window.addEventListener("keydown",h=>{if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(h.code)&&h.preventDefault(),h.code==="Escape"||h.code==="KeyP"){this.state==="playing"?this.openPause():this.state==="paused"&&this.resume();return}if(h.code==="KeyM"){this.toggleSound();return}if(this.state==="playing"){if(h.repeat){this.keys.add(h.code);return}this.keys.add(h.code),h.code==="Space"?this.queueJump():h.code==="KeyQ"?this.pulse.venom=!0:h.code==="KeyE"?this.pulse.bomb=!0:h.code==="KeyF"?this.pulse.jack=!0:h.code==="KeyR"&&(this.pulse.zip=!0)}}),window.addEventListener("keyup",h=>this.keys.delete(h.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.touch.swing=this.touch.wings=!1});const t=this.canvas;t.addEventListener("contextmenu",h=>h.preventDefault()),t.addEventListener("mousedown",h=>{this.state==="playing"&&(h.button===0?(this.pulse.strike=!0,this.drag={x:h.clientX,y:h.clientY},this.dragMoved=0):h.button===2&&(this.pulse.zip=!0))}),window.addEventListener("mouseup",()=>{this.drag=null}),window.addEventListener("mousemove",h=>{if(this.state!=="playing")return;let u=0,f=0;if(document.pointerLockElement===t)u=h.movementX||0,f=h.movementY||0;else if(this.drag)u=h.clientX-this.drag.x,f=h.clientY-this.drag.y,this.drag.x=h.clientX,this.drag.y=h.clientY,this.dragMoved+=Math.abs(u)+Math.abs(f);else return;(u||f)&&this.rotateCam(u,f,1)}),t.addEventListener("click",()=>{if(this.state==="playing"&&!this.isTouchDevice&&document.pointerLockElement!==t&&this.dragMoved<6)try{const h=t.requestPointerLock?.();h?.catch&&h.catch(()=>{})}catch{}}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement!==t&&this.state==="playing"&&this._wasLocked&&this.openPause(),this._wasLocked=document.pointerLockElement===t}),t.addEventListener("pointerdown",h=>{if(!(h.pointerType!=="touch"||this.state!=="playing")&&!this.lookTouch){this.lookTouch={id:h.pointerId,x:h.clientX,y:h.clientY};try{t.setPointerCapture(h.pointerId)}catch{}}}),t.addEventListener("pointermove",h=>{if(!this.lookTouch||h.pointerId!==this.lookTouch.id)return;const u=h.clientX-this.lookTouch.x,f=h.clientY-this.lookTouch.y;this.lookTouch.x=h.clientX,this.lookTouch.y=h.clientY,this.rotateCam(u*1.5,f*1.5,1)});const e=h=>{this.lookTouch&&h.pointerId===this.lookTouch.id&&(this.lookTouch=null)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e);const n=at("joy"),i=at("joy-knob"),a=h=>{const u=n.getBoundingClientRect(),f=u.left+u.width/2,d=u.top+u.height/2;let g=(h.clientX-f)/(u.width*.38),v=(h.clientY-d)/(u.height*.38);const m=Math.hypot(g,v);m>1&&(g/=m,v/=m),this.joy.x=g,this.joy.y=-v,i.style.transform=`translate(${g*34}px, ${v*34}px)`};let r=null;n.addEventListener("pointerdown",h=>{h.preventDefault(),h.stopPropagation(),r=h.pointerId;try{n.setPointerCapture(r)}catch{}this.joy.active=!0,a(h)}),n.addEventListener("pointermove",h=>{h.pointerId===r&&(h.preventDefault(),a(h))});const o=h=>{h.pointerId===r&&(r=null,this.joy.x=this.joy.y=0,i.style.transform="translate(0px, 0px)")};n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o);const l=(h,u,f)=>{const d=at(h);d.addEventListener("pointerdown",v=>{v.preventDefault(),v.stopPropagation(),d.classList.add("down"),u?.()});const g=v=>{v.preventDefault(),d.classList.remove("down"),f?.()};d.addEventListener("pointerup",g),d.addEventListener("pointercancel",g),d.addEventListener("pointerleave",g),d.addEventListener("lostpointercapture",g)};l("m-swing",()=>{this.touch.swing=!0,this.queueJump()},()=>{this.touch.swing=!1}),l("m-wings",()=>{this.touch.wings=!0},()=>{this.touch.wings=!1});const c=(h,u)=>at(h).addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),u()});c("m-strike",()=>{this.pulse.strike=!0}),c("m-zip",()=>{this.pulse.zip=!0}),c("m-venom",()=>{this.pulse.venom=!0}),c("m-bomb",()=>{this.pulse.bomb=!0}),c("m-jack",()=>{this.pulse.jack=!0})}rotateCam(t,e,n){this.cam.yaw+=t*.0024*n,this.cam.pitch=Dt(this.cam.pitch+e*.0021*n,-.22,1.02),this.cam.manual=1.5}queueJump(){this.state!=="playing"||this.mode!=="hero"||this.hero.dash||this.hero.zip||this.hero.onGround&&(this.jumpQueued=!0)}bindUI(){at("btn-play").addEventListener("click",()=>this.start()),at("btn-pause").addEventListener("click",()=>{this.state==="playing"&&this.openPause()}),at("btn-sound").addEventListener("click",()=>this.toggleSound()),at("btn-resume").addEventListener("click",()=>this.resume()),at("btn-restart").addEventListener("click",()=>this.restartRun()),at("btn-respawn").addEventListener("click",()=>this.respawn()),at("btn-endless").addEventListener("click",()=>this.endEnding()),at("btn-end-restart").addEventListener("click",()=>this.restartRun());const t=[["ab-strike",()=>{this.pulse.strike=!0}],["ab-zip",()=>{this.pulse.zip=!0}],["ab-venom",()=>{this.pulse.venom=!0}],["ab-bomb",()=>{this.pulse.bomb=!0}],["ab-jack",()=>{this.pulse.jack=!0}]];for(const[e,n]of t)at(e).addEventListener("click",()=>{this.state==="playing"&&n()})}toggleSound(){const t=this.audio.toggleMute();this.btnSoundUpdate(t),this.state==="playing"&&this.toast(t?"SOUND OFF":"SOUND ON")}btnSoundUpdate(){const t=at("btn-sound");t&&(t.style.opacity=this.audio.muted?.45:1)}start(){if(this.state!=="title")return;this.audio.start(),this.state="playing";const t=at("title-screen");t.classList.add("leaving"),setTimeout(()=>t.classList.add("hidden"),580),at("hud").classList.remove("hidden"),this.cam.fromPos.copy(this.camera.position),this.cam.fromLook.set(Lt.SPAWN.x-10.6,Lt.SPAWN.y+1.35,Lt.SPAWN.z-9.6),this.cam.blend=1,this.cam.yaw=-2.356,this.cam.pitch=.2,this.setMobileVisible(!0),this.startMission(0),this.toast("WELCOME TO PALMETTO BAY","pink"),setTimeout(()=>{this.state==="playing"&&this.toast(this.isTouchDevice?"DRAG THE SCENE TO LOOK — HOLD SWING TO JUMP & WEB":"CLICK THE SCENE TO CAPTURE YOUR MOUSE — OR DRAG TO LOOK")},2400)}openPause(){this.state==="playing"&&(this.state="paused",this.keys.clear(),this.touch.swing=this.touch.wings=!1,this.joy.x=this.joy.y=0,at("pause-menu").classList.remove("hidden"),this.setMobileVisible(!1),this.audio.fadeMusic(.07,.25),document.pointerLockElement&&document.exitPointerLock?.())}resume(){this.state==="paused"&&(this.state="playing",at("pause-menu").classList.add("hidden"),this.setMobileVisible(!0),this.audio.fadeMusic(.19,.35),this.clock.getDelta())}restartRun(){this.resetRun(),this.initTraffic(),this.state="playing",at("pause-menu").classList.add("hidden"),at("wasted-screen").classList.add("hidden"),at("ending-screen").classList.add("hidden"),at("hud").classList.remove("hidden"),at("title-screen").classList.add("hidden"),this.audio.fadeMusic(.19,.4),this.setMobileVisible(!0),this.cam.fromPos.copy(this.camera.position),this.cam.blend=1,this.cam.yaw=-2.356,this.cam.pitch=.2,this.startMission(0)}setMobileVisible(t){const e=t&&(this.isTouchDevice||window.innerWidth<=820||window.matchMedia("(pointer: coarse)").matches&&window.innerWidth<=1100);at("mobile-controls").classList.toggle("hidden",!e),e||(this.joy.x=this.joy.y=0,at("joy-knob").style.transform="translate(0px, 0px)")}onResize(){const t=window.innerWidth,e=window.innerHeight;this.isTouchDevice=window.matchMedia("(pointer: coarse)").matches||t<=820,document.body.classList.toggle("is-touch",this.isTouchDevice),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.state==="playing"&&this.setMobileVisible(!0)}updateCamera(t){const e=this.cam,n=this.hero,i=this.mode==="car"&&this.playerCar,a=i?this.playerCar.group.position:n.pos;let r=i?1.7:1.55;const o=new D(a.x,a.y+r,a.z);if(i&&(o.x+=Math.sin(this.playerCar.heading)*1.6,o.z+=Math.cos(this.playerCar.heading)*1.6),e.manual>0?e.manual-=t:i?e.yaw=Yn(e.yaw,this.playerCar.heading,3.4,t):(n.swingActive||n.gliding||n.zip)&&Math.hypot(n.vel.x,n.vel.z)>3&&(e.yaw=Yn(e.yaw,Math.atan2(n.vel.x,n.vel.z),2,t)),!i){const x=(this.keys.has("ArrowRight")?1:0)-(this.keys.has("ArrowLeft")?1:0),M=(this.keys.has("ArrowDown")?1:0)-(this.keys.has("ArrowUp")?1:0);(x||M)&&(e.yaw+=x*2*t,e.pitch=Dt(e.pitch+M*1.2*t,-.22,1.02),e.manual=Math.max(e.manual,.6))}const l=i?Math.hypot(this.playerCar.vx,this.playerCar.vz):Math.hypot(n.vel.x,n.vel.z),c=Math.hypot(n.vel.x,n.vel.z);let h=7.1+Dt(l*.055,0,2);!i&&(n.swingActive||n.gliding||n.zip)&&(h=8.4+Dt(c*.04,0,1.5)),i&&(h=10.2+Dt(l*.09,0,3.2));const u=i?Dt(e.pitch,.1,.7):e.pitch,f=new D(Math.sin(e.yaw),0,Math.cos(e.yaw)),d=o.clone().addScaledVector(f,-h*Math.cos(u));d.y+=h*Math.sin(u);let g=1;const v=9;for(let x=2;x<=v;x++){const M=x/v,S=o.clone().lerp(d,M);if(this.pointBlocked(S)){g=Math.max(.22,(x-1)/v);break}}const m=o.clone().lerp(d,g);if(m.y=Math.max(m.y,.7),e.shake=Math.max(0,e.shake-t*2.4),e.shake>.001){const x=e.shake*.35;m.x+=(Math.random()-.5)*x,m.y+=(Math.random()-.5)*x,m.z+=(Math.random()-.5)*x}let p=62;if(i?p=66+Dt(l*.42,0,17):n.swingActive||n.gliding||n.zip?p=69+Dt(c*.35,0,13):n.onGround||(p=65),e.fov=Nn(e.fov,p,4,t),this.camera.fov=e.fov,this.camera.updateProjectionMatrix(),e.blend>0){e.blend=Math.max(0,e.blend-t/.85);const x=1-e.blend*e.blend;o.clone().lerp(e.fromLook,0),this.camera.position.lerpVectors(e.fromPos,m,x);const M=new D().lerpVectors(e.fromLook,o,x);this.camera.lookAt(M)}else this.camera.position.copy(m),this.camera.lookAt(o)}pointBlocked(t){if(t.y<.35)return!0;for(const e of this.world.buildings)if(t.x>e.minX-.35&&t.x<e.maxX+.35&&t.z>e.minZ-.35&&t.z<e.maxZ+.35&&t.y<e.h+.3)return!0;return!1}loop(){requestAnimationFrame(this.loop);const t=Math.min(this.clock.getDelta(),.05);if(this.time+=t,this.state==="title"){this.updateTitleCamera(t),this.heroShadow.material.opacity=.7;const e=this.world.roofAt(this.hero.pos.x,this.hero.pos.z,this.hero.pos.y+.1);this.heroShadow.position.set(this.hero.pos.x,e+.07,this.hero.pos.z),this.hero.group.position.copy(this.hero.pos),this.hero.group.rotation.y=this.hero.yaw,Xc(this.hero.parts,"idle",{t:this.time,dt:t,speed:0,vy:0,land:0,phase:0}),this.updateWorld(this.time,t),this.updateTraffic(t),this.updateCratesVisual(t),this.updateEnemyVisuals(t),this.effects.update(t),this.renderer.render(this.scene,this.camera);return}if(this.state!=="paused"){if(this.state==="dead"||this.state==="ending"){this.updateWorld(this.time,t),this.updateTraffic(t),this.updateCratesVisual(t),this.updateEnemyVisuals(t),this.effects.update(t),this.state==="ending"&&(this.cam.yaw+=t*.12,this.updateCamera(t)),this.updateHUDLive(),this.renderer.render(this.scene,this.camera);return}this.playTime+=t,this.updatePlayer(t),this.updateTraffic(t),this.updateCops(t),this.updateGetaway(t),this.updateEnemies(t),this.updateCrates(t),this.updateShards(t),this.updateHeat(t),this.updateMissions(t),this.updateSideCrime(t),this.updateCamera(t),this.updateHeroVisual(t),this.updateEnemyVisuals(t),this.updateCratesVisual(t),this.updateWebVisual(t),this.updateMarkersVisual(t),this.updateTargetUI(),this.effects.update(t),this.updateWorld(this.time,t),this.updateHUDLive(),this.drawMinimap(),this.renderer.render(this.scene,this.camera)}}updatePlayer(t){this.mode==="car"&&this.playerCar?this.updateCar(t):this.updateHero(t)}updateMarkersVisual(t){}setMarker(t,e,n,i="OBJECTIVE",a="#ff2e88",r="!"){const o=new Vt(a),l=this.marker.userData;l.beam.material.color.copy(o),l.shell.material.color.copy(o),l.ring.material.color.copy(o),l.ring2.material.color.copy(o),l.glow.material.color.copy(o),this.marker.position.set(t,e,n),this.marker.visible=!0,this.markerState={label:i,color:a,icon:r};const c=at("waypoint");c.classList.remove("cyan","gold"),a==="#2ee6ff"?c.classList.add("cyan"):(a==="#ffcf5c"||a==="#ffb347")&&c.classList.add("gold"),at("wp-title").textContent=i,at("wp-icon").textContent=r}hideMarker(){this.marker.visible=!1,this.markerState=null,at("waypoint").classList.add("hidden")}setSideMarker(t,e,n,i="STREET CRIME"){this.sideMarker.position.set(t,e,n),this.sideMarker.visible=!0;const a=at("waypoint");a.classList.add("cyan"),a.classList.remove("gold"),at("wp-title").textContent=i,at("wp-icon").textContent="!",this.sideMarkerState={label:i,color:"#2ee6ff"}}hideSideMarker(){this.sideMarker.visible=!1,this.sideMarkerState=null}addCash(t){this.cash+=t;const e=at("cash");e.classList.add("pop"),setTimeout(()=>e.classList.remove("pop"),180),at("cash").textContent=ca(this.cash)}toast(t,e="",n=2600){const i=at("toasts");if(!i)return;const a=document.createElement("div");for(a.className="toast "+e,a.textContent=t,i.appendChild(a);i.children.length>3;)i.firstElementChild.remove();setTimeout(()=>{a.classList.add("out"),setTimeout(()=>a.remove(),360)},n)}floatText(t,e,n=""){const i=new D(t.x,t.y,t.z).project(this.camera);if(i.z>1||i.z<-1)return;const a=(i.x*.5+.5)*window.innerWidth,r=(-i.y*.5+.5)*window.innerHeight;if(a<-60||a>window.innerWidth+60||r<-40||r>window.innerHeight+40)return;const o=document.createElement("div");o.className="float-text "+n,o.textContent=e,o.style.left=a+"px",o.style.top=r+"px",at("float-layer").appendChild(o),setTimeout(()=>o.remove(),980)}flashDamage(){const t=at("damage-flash");t.classList.add("hit"),setTimeout(()=>t.classList.remove("hit"),90)}showBanner(t,e,n,i=3200){const a=at("banner");at("banner-title").textContent=e,at("banner-sub").textContent=n,a.querySelector(".bn-kicker").textContent=t,a.classList.remove("hidden","out"),a.offsetWidth,this.clearTimers("banner"),this._t_banner=setTimeout(()=>{a.classList.add("out"),this._t_banner=setTimeout(()=>a.classList.add("hidden"),480)},i)}showMissionPassed(t,e,n){const i=at("mission-passed");at("mp-title").textContent=t,at("mp-reward").textContent="+"+ca(e),at("mp-sub").textContent=n,i.classList.remove("hidden","out"),i.offsetWidth,this.clearTimers("passed"),this._t_passed=setTimeout(()=>{i.classList.add("out"),this._t_passed=setTimeout(()=>i.classList.add("hidden"),420)},3900)}updateHUD(){at("cash").textContent=ca(this.cash||0),at("shard-num").textContent=this.shards||0,at("hp-num").textContent=Math.max(0,Math.round(this.hero.health)),at("hp-fill").style.width=Math.max(0,this.hero.health)+"%",at("hp-fill").classList.toggle("low",this.hero.health<35),this.updateStars(),this.updateObjectiveHUD()}updateStars(){const t=at("stars").children;for(let e=0;e<5;e++)t[e].classList.toggle("on",e<this.heat);at("stars").classList.toggle("flash",this.heat>0&&this.time-this.lastCrime<10)}updateHUDLive(){const t=this.hero;if(at("hp-num").textContent=Math.max(0,Math.round(t.health)),at("hp-fill").style.width=Math.max(0,t.health)+"%",at("hp-fill").classList.toggle("low",t.health<35),at("shard-num").textContent=this.shards,at("web-fill").style.width=(t.swingActive?100:Dt(100-t.swingCooldown*160,30,100))+"%",at("mode-chip").textContent=this.mode==="car"?"DRIVING":t.swingActive?"SWINGING":t.gliding?"GLIDING":t.onGround?"ON FOOT":"AIRBORNE",this.mission.index===2&&this.mission.timer!==void 0){const e=at("mission-timer");e.textContent=Qr(this.mission.timer),e.classList.toggle("low",this.mission.timer<15)}this.updateStars(),this.updateSpeedo(),this.updateAbilityUI(),this.updateWaypoint(),this.updateHint()}updateAbilityUI(){const t=this.hero,e=[["ab-venom",t.venomCd,7],["ab-bomb",t.bombCd,6],["ab-zip",t.zipCd,.9],["ab-strike",t.strikeCd,.34]];for(const[o,l,c]of e){const h=at(o),u=Dt(l/c,0,1);h.classList.toggle("cooling",u>.04),h.querySelector(".ab-cd").style.setProperty("--cd",(u*100).toFixed(0)+"%")}const n=this.mode==="hero"&&!t.dash&&!t.zip&&this.findNearVehicle(4.8),i=at("ab-jack");i.style.opacity=this.mode==="car"||n?1:.55,at("jack-label").textContent=this.mode==="car"?"EXIT RIDE":"JACK RIDE";const a=at("m-jack"),r=this.mode==="car"||!!n;a.classList.toggle("visible",r),a.textContent=this.mode==="car"?"EXIT":"JACK",at("m-jack").style.display=r?"block":"none"}updateSpeedo(){if(this.mode!=="car"||!this.playerCar)return;const t=this.playerCar,e=Math.round(Math.hypot(t.vx,t.vz)*3.6);at("speed-num").textContent=e,at("speed-fill").style.width=Dt(e/170*100,0,100)+"%"}updateHint(){let t;const e=this.mode==="hero"&&this.findNearVehicle(4.8);this.mode==="car"?t="<kbd>WASD</kbd> DRIVE · <kbd>SPACE</kbd> DRIFT · <kbd>SHIFT</kbd> NITRO · <kbd>F</kbd> EXIT":this.enemies.some(i=>i.alive)&&this.enemies.some(i=>i.pos.distanceTo(this.hero.pos)<40)?t="<kbd>LMB</kbd> WEB STRIKE · <kbd>Q</kbd> VENOM BLAST · <kbd>E</kbd> WEB BOMB · <kbd>SPACE</kbd> SWING":e?t="<kbd>F</kbd> JACK THIS RIDE · <kbd>SPACE</kbd> HOLD TO SWING · <kbd>RMB</kbd> WEB ZIP":this.mission.index===2?t="<kbd>SPACE</kbd> HOLD TO SWING · <kbd>SHIFT</kbd> WEB WINGS · <kbd>RMB</kbd> ZIP · <kbd>LMB</kbd> STRIKE":t="<kbd>WASD</kbd> MOVE · <kbd>SPACE</kbd> JUMP / HOLD TO SWING · <kbd>SHIFT</kbd> WINGS · <kbd>RMB</kbd> ZIP";const n=at("hint-text");n._last!==t&&(n.innerHTML=t,n._last=t)}updateWaypoint(){const t=at("waypoint");let e=null,n=this.markerState;if(this.mission.phase==="side"||this.mission.phase==="sideFight"?(e=this.mission.target,n={label:this.mission.label||"STREET CRIME",color:"#2ee6ff"}):this.mission.phase!=="passed"&&this.mission.phase!=="ending"&&this.mission.phase!=="free"&&this.marker.visible&&(e=this.marker.position),!e||!n){t.classList.add("hidden");return}const i=this.getPlayerPos(),a=e.clone();a.y+=this.mission.index===2&&this.mission.phase==="sky"?0:4.2;const r=a.project(this.camera),o=i.distanceTo(e);if(r.z>1||r.z<-1||Math.abs(r.x)>1.02||Math.abs(r.y)>1.02){t.classList.add("hidden");return}t.classList.remove("hidden"),t.style.left=(r.x*.5+.5)*window.innerWidth+"px",t.style.top=(-r.y*.5+.5)*window.innerHeight-26+"px",at("wp-dist").textContent=Math.round(o)+"m",at("wp-title").textContent=n.label,at("wp-icon").textContent="!",t.classList.toggle("cyan",n.color==="#2ee6ff"),t.classList.toggle("gold",n.color==="#ffcf5c"||n.color==="#ffb347")}drawMinimap(){const t=at("minimap");if(!t)return;const e=t.getContext("2d"),n=360,i=n/2,a=176,r=this.getPlayerPos(),o=this.mode==="car"&&this.playerCar?this.playerCar.heading:this.hero.yaw,l=2.75,c=512/420;e.clearRect(0,0,n,n),e.save(),e.beginPath(),e.arc(i,i,a,0,be),e.clip(),e.fillStyle="#142a45",e.fillRect(0,0,n,n);const h=this.world.mapCanvas,u=512*l/c;e.drawImage(h,i-(210+r.x)*l,i-(210+r.z)*l,u,u);for(let g=0;g<this.shardMeshes.length;g++){if(this.shardCollected[g])continue;const v=this.shardDefs[g],m=i+(v.x-r.x)*l,p=i+(v.z-r.z)*l;Math.hypot(m-i,p-i)>a-10||(e.save(),e.translate(m,p),e.rotate(Math.PI/4),e.fillStyle="#37efff",e.shadowColor="#37efff",e.shadowBlur=8,e.fillRect(-4,-4,8,8),e.restore())}const f=(g,v,m,p=10,x=1)=>{let M=i+(g-r.x)*l,S=i+(v-r.z)*l;const A=M-i,E=S-i,_=Math.hypot(A,E);_>a-16&&(M=i+A/_*(a-16),S=i+E/_*(a-16)),e.save(),e.translate(M,S),e.rotate(Math.PI/4),e.fillStyle=m,e.shadowColor=m,e.shadowBlur=12;const y=p*x;e.fillRect(-y/2,-y/2,y,y),e.strokeStyle="#fff",e.lineWidth=2,e.strokeRect(-y/2,-y/2,y,y),e.restore()};if(this.mode==="car"&&this.playerCar,this.marker.visible&&this.mission.phase!=="passed"){const g=this.mission.phase==="chase";f(this.marker.position.x,this.marker.position.z,g?"#ffcf5c":"#ff2e88",14,1+Math.sin(this.time*5)*.12)}this.sideMarker.visible&&this.mission.phase!=="side"&&this.mission.phase!=="sideFight"&&f(this.sideMarker.position.x,this.sideMarker.position.z,"#2ee6ff",12,1);for(const g of this.enemies)if(g.alive){const v=i+(g.pos.x-r.x)*l,m=i+(g.pos.z-r.z)*l;if(Math.hypot(v-i,m-i)>a-8)continue;e.beginPath(),e.arc(v,m,g.boss?6:4.5,0,be),e.fillStyle=g.boss?"#ffcf4a":"#ff3d5e",e.shadowColor="#ff2244",e.shadowBlur=8,e.fill(),e.shadowBlur=0}for(const g of this.cops){if(g.disabled)continue;const v=i+(g.group.position.x-r.x)*l,m=i+(g.group.position.z-r.z)*l;Math.hypot(v-i,m-i)>a-8||(e.fillStyle=Math.floor(this.time*6)%2?"#ff3355":"#3b8cff",e.beginPath(),e.arc(v,m,5,0,be),e.fill())}const d=this.mission.data?.car;if(this.mission.phase==="chase"&&d&&!d.disabled){const g=i+(d.group.position.x-r.x)*l,v=i+(d.group.position.z-r.z)*l;e.fillStyle="#ffcf5c",e.beginPath(),e.arc(g,v,5,0,be),e.fill()}e.save(),e.translate(i,i),e.rotate(Math.PI-o),e.shadowColor="#ff2e88",e.shadowBlur=12,e.fillStyle="#ffffff",e.strokeStyle="#ff2e88",e.lineWidth=3,e.beginPath(),e.moveTo(0,-15),e.lineTo(10,11),e.lineTo(0,5),e.lineTo(-10,11),e.closePath(),e.fill(),e.stroke(),e.restore(),e.strokeStyle="rgba(255,255,255,.16)",e.lineWidth=2,e.beginPath(),e.arc(i,i,a-5,0,be),e.stroke(),e.restore()}updateTargetUI(){const t=at("lock-reticle");if(this.mode==="car"||this.state!=="playing"){t.classList.add("hidden");return}const e=this.findStrikeTarget();if(!e){t.classList.add("hidden");return}const i=(e.kind==="enemy"?new D(e.ref.pos.x,e.ref.pos.y+1.2*e.ref.scale,e.ref.pos.z):e.ref.group.position.clone().setY(1)).project(this.camera);if(i.z>1||i.z<-1){t.classList.add("hidden");return}const a=(i.x*.5+.5)*window.innerWidth,r=(-i.y*.5+.5)*window.innerHeight;if(a<20||a>window.innerWidth-20||r<20||r>window.innerHeight-20){t.classList.add("hidden");return}t.classList.remove("hidden"),t.style.left=a+"px",t.style.top=r+"px",t.style.transform=e.kind==="enemy"?"scale(1)":"scale(.82)"}getPlayerPos(){return this.mode==="car"&&this.playerCar?this.playerCar.group.position:this.hero.pos}}function H0(s){const t=s.prototype;t.blockedAt=function(n,i,a,r=.45){for(const o of this.world.buildings)if(a<o.h-.5&&n>o.minX-r&&n<o.maxX+r&&i>o.minZ-r&&i<o.maxZ+r)return!0;return!1},t.capSpeed=function(n,i){const a=Math.hypot(n.vel.x,n.vel.z);if(a>i){const r=i/a;n.vel.x*=r,n.vel.z*=r}},t.updateHero=function(n){const i=this.hero,a=this.cam;for(const M of["strikeCd","zipCd","venomCd","bombCd","jackCd","swingCooldown","invuln"])i[M]=Math.max(0,i[M]-n);i.health>0&&this.time-i.lastHurt>5.5&&i.health<100&&(i.health=Math.min(100,i.health+8*n)),i.landTimer>0&&(i.landTimer=Math.max(0,i.landTimer-n*2)),this.pulse.venom&&(this.pulse.venom=!1,this.doVenom()),this.pulse.bomb&&(this.pulse.bomb=!1,this.doBomb()),this.pulse.zip&&(this.pulse.zip=!1,this.doZip()),this.pulse.strike&&(this.pulse.strike=!1,this.doStrike());let r=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0)+this.joy.x,o=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0)+this.joy.y;r=Dt(r,-1,1),o=Dt(o,-1,1);const l=Math.hypot(r,o);l>1&&(r/=l,o/=l);const c=Math.sin(a.yaw),h=Math.cos(a.yaw),u=Math.cos(a.yaw),f=-Math.sin(a.yaw),d={x:c*o+u*r,z:h*o+f*r},g=Math.hypot(d.x,d.z)>.12,v=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),m=this.keys.has("Space")||this.touch.swing,p=v||this.touch.wings;if(i.dash){const M=i.dash;M.elapsed+=n;const S=Dt(M.elapsed/M.duration,0,1),A=1-Math.pow(1-S,3);let E,_,y;if(M.kind==="enemy"){const P=M.ref;E=P.pos.x-M.dirX*1.35,_=P.pos.z-M.dirZ*1.35,y=P.pos.y,M.aim.set(P.pos.x,P.pos.y+1.25*P.scale,P.pos.z)}else{const P=M.ref;E=P.group.position.x-M.dirX*2.7,_=P.group.position.z-M.dirZ*2.7,y=0,M.aim.set(P.group.position.x,.9,P.group.position.z)}i.pos.x=rr(M.from.x,E,A),i.pos.z=rr(M.from.z,_,A),i.pos.y=rr(M.from.y,y,A)+Math.sin(Math.PI*S)*1.5,i.yaw=Yn(i.yaw,Math.atan2(M.dirX,M.dirZ),16,n),S>=1&&(i.dash=null,i.onGround=!1,i.airTime=.27,i.vel.set(0,2.2,0),i.strikeCd=.34,M.kind==="enemy"?M.ref.alive&&this.damageEnemy(M.ref,M.ref.boss?2:1):M.ref.disabled||this.hitCar(M.ref,1,"web"),this.cam.shake+=.22),this.jumpQueued=!1;return}if(i.zip){const M=i.zip;M.elapsed+=n;const S=Dt(M.elapsed/M.duration,0,1),A=S<.5?2*S*S:1-Math.pow(-2*S+2,2)/2;i.pos.lerpVectors(M.from,M.target,A),i.vel.set(0,0,0);const E=M.target.x-M.from.x,_=M.target.z-M.from.z;if(Math.hypot(E,_)>.2&&(i.yaw=Math.atan2(E,_)),S>=1){i.zip=null;const y=Math.sin(a.yaw),P=Math.cos(a.yaw);i.vel.set(y*15,12.6,P*15),i.onGround=!1,i.airTime=.3,i.yaw=Math.atan2(y,P),i.zipCd=.9,this.audio.whoosh(),a.manual=0,a.yaw=i.yaw,i.gliding=!1}this.jumpQueued=!1;return}if(i.swingActive){if(m){this.updateSwingPhysics(n,d,g),this.jumpQueued=!1;return}this.releaseSwing(!0)}if(i.onGround){i.airTime=0,i.gliding=!1;const M=p?10.6:7.4;i.vel.x=Nn(i.vel.x,d.x*M,g?13:10,n),i.vel.z=Nn(i.vel.z,d.z*M,g?13:10,n),i.vel.y=0,this.jumpQueued?(this.jumpQueued=!1,i.vel.y=12.4,i.onGround=!1,i.airTime=.1,i.landTimer=0,this.audio.whoosh(),this.effects.burst(new D(i.pos.x,i.pos.y+.1,i.pos.z),"#d9c9ff",6,2.5,{life:.35,grav:-3,up:1})):this.integrateHero(n)}else{i.airTime+=n,i.gliding=!1;const M=Math.hypot(i.vel.x,i.vel.z),S=m&&i.swingCooldown<=0&&i.airTime>.2&&i.vel.y<10,A=!m&&p&&i.airTime>.16&&i.vel.y<7&&(g||M>3);if(S){const E=g?d.x:M>2?i.vel.x/M:Math.sin(a.yaw),_=g?d.z:M>2?i.vel.z/M:Math.cos(a.yaw);if(this.attachSwing(E,_)){this.jumpQueued=!1,this.updateSwingPhysics(n,d,g);return}}if(A){i.gliding=!0;let E,_;g?(E=d.x,_=d.z):(E=Math.sin(i.yaw),_=Math.cos(i.yaw));const y=i.vel.x*E+i.vel.z*_,P=21,L=Math.min(1,n*2);i.vel.x+=E*(P-y)*L,i.vel.z+=_*(P-y)*L;const U=i.vel.x*-_+i.vel.z*E,F=Math.exp(-3.5*n);i.vel.x+=-_*U*(F-1),i.vel.z+=E*U*(F-1),i.vel.y>0?i.vel.y=Nn(i.vel.y,0,2.8,n):i.vel.y>-2.4?i.vel.y-=26*.34*n:i.vel.y=Nn(i.vel.y,-2.4,3.2,n),this.capSpeed(i,24),this.integrateHero(n)}else i.vel.y-=26*n,i.vel.y<-34&&(i.vel.y=-34),g&&(i.vel.x+=d.x*11*n,i.vel.z+=d.z*11*n),this.capSpeed(i,26),this.integrateHero(n)}const x=Math.hypot(i.vel.x,i.vel.z);i.onGround&&g?i.yaw=Yn(i.yaw,Math.atan2(d.x,d.z),14,n):x>1&&(i.yaw=Yn(i.yaw,Math.atan2(i.vel.x,i.vel.z),i.onGround?14:7,n)),i.pos.y<-8&&(i.pos.copy(V0),i.vel.set(0,0,0)),this.jumpQueued=!1},t.integrateHero=function(n,i=!1){const a=this.hero,r=a.pos,o=a.vel,l=r.x,c=r.z;let h=r.x+o.x*n,u=r.z+o.z*n;Math.abs(h)>205&&(h=Dt(h,-205,205),o.x*=-.2),Math.abs(u)>205&&(u=Dt(u,-205,205),o.z*=-.2);const f=.48;for(const d of this.world.buildings){if(r.y>=d.h-.12)continue;const g=h>d.minX-f&&h<d.maxX+f,v=u>d.minZ-f&&u<d.maxZ+f;if(!g||!v)continue;const m=l>d.minX-f&&l<d.maxX+f,p=c>d.minZ-f&&c<d.maxZ+f;m?p?(h=l,u=c,o.x=0,o.z=0):(u=c>(d.minZ+d.maxZ)/2?d.maxZ+f:d.minZ-f,o.z=0):(h=l>(d.minX+d.maxX)/2?d.maxX+f:d.minX-f,o.x=0)}if(r.x=h,r.z=u,a.onGround){const d=this.world.roofAt(r.x,r.z,r.y);d<r.y-.7?(a.onGround=!1,a.airTime=0,r.y+=.01):(r.y=d,o.y=0)}if(!a.onGround){r.y+=o.y*n;const d=this.world.roofAt(r.x,r.z,r.y);if(r.y<=d+.001&&o.y<=0){const g=-o.y;r.y=d,o.y=0,a.onGround=!0,a.gliding=!1,a.landTimer=Dt(g/28,.16,.55),g>10&&(this.cam.shake+=Dt(g/90,.1,.4),this.effects.burst(new D(r.x,d+.15,r.z),"#d9c3ff",8,4.5,{life:.4,grav:-5,up:1.2})),i&&a.swingActive&&this.releaseSwing(!1)}}},t.findSwingAnchor=function(n,i){const a=this.hero,r=a.pos,o=n,l=i;let c=null,h=-1e9;for(const u of this.world.anchors){const f=u.pos.x-r.x,d=u.pos.z-r.z,g=u.pos.y-r.y,v=Math.hypot(f,d);if(v<7||v>48||g<5.5||g>48)continue;const m=(f*o+d*l)/v;if(m<.12)continue;const p=Math.hypot(v,g);if(p>52)continue;let x=m*3.1-Math.abs(v-24)*.065-Math.abs(g-17)*.03-Math.abs(p-32)*.02;u.pos.y-p*.96<2&&(x-=1.2),u.pos.y>70&&(x+=.25),x>h&&(h=x,c=u.pos)}return c||new D(r.x+o*21+Math.sin(this.cam.yaw)*3,r.y+27,r.z+l*21+Math.cos(this.cam.yaw)*3)},t.attachSwing=function(n,i){const a=this.hero,r=this.findSwingAnchor(n,i);if(!r)return!1;const o=a.pos.distanceTo(r);return o<6?!1:(a.swingAnchor.copy(r),a.swingLen=Math.max(9,o*.96),a.swingActive=!0,a.swingTime=0,a.airTime=.3,a.onGround=!1,a.gliding=!1,a.swingSide=e(),a.yaw=Math.atan2(n,i),a.vel.x+=n*4.8,a.vel.z+=i*4.8,a.vel.y+=1.4,this.audio.thwip(),this.effects.burst(a.swingAnchor,"#c7f6ff",7,2.2,{life:.3,grav:-2,spread:.1}),this.cam.manual=Math.min(this.cam.manual,.25),!0)};function e(n){return 1}t.releaseSwing=function(n){const i=this.hero;if(i.swingActive&&(i.swingActive=!1,i.swingCooldown=.14,n)){const a=Math.hypot(i.vel.x,i.vel.z),r=Dt(1+4.5/Math.max(a,7),1.04,1.16);i.vel.x*=r,i.vel.z*=r,i.vel.y+=4.8,this.audio.whoosh(),this.effects.burst(new D(i.pos.x,i.pos.y+1.2,i.pos.z),"#9ff4ff",5,3.5,{life:.35,grav:0})}},t.updateSwingPhysics=function(n,i,a){const r=this.hero,o=r.swingAnchor;r.swingTime+=n,r.vel.y-=27*n;const l=Math.hypot(r.vel.x,r.vel.z);l>1.5&&(r.vel.x+=r.vel.x/l*4.2*n,r.vel.z+=r.vel.z/l*4.2*n),a&&(r.vel.x+=i.x*10.5*n,r.vel.z+=i.z*10.5*n);const c=1-.03*n;if(r.vel.x*=c,r.vel.z*=c,this.capSpeed(r,46),this.integrateHero(n,!0),r.onGround){r.swingActive&&this.releaseSwing(!1);return}let h=r.pos.x-o.x,u=r.pos.y-o.y,f=r.pos.z-o.z;const d=Math.sqrt(h*h+u*u+f*f);if(d>r.swingLen&&d>1e-4){const p=h/d,x=u/d,M=f/d;r.pos.set(o.x+p*r.swingLen,o.y+x*r.swingLen,o.z+M*r.swingLen);const S=r.vel.x*p+r.vel.y*x+r.vel.z*M;S>0&&(r.vel.x-=p*S,r.vel.y-=x*S,r.vel.z-=M*S)}r.pos.y<2.4&&r.vel.y<0&&(r.vel.y+=26*n);const g=Math.sin(r.yaw),v=Math.cos(r.yaw),m=(r.pos.x-o.x)*g+(r.pos.z-o.z)*v;r.swingTime>.35&&(m>1.8||r.swingTime>3.8||r.pos.y>o.y-1)&&this.releaseSwing(!0)},t.findZipTarget=function(){const n=this.hero,i=n.pos,a=Math.sin(this.cam.yaw),r=Math.cos(this.cam.yaw);let o=null,l=-1e9;for(const c of this.world.anchors){const h=c.pos.x-i.x,u=c.pos.z-i.z,f=c.pos.y-i.y,d=Math.hypot(h,u);if(d<7||d>64||f<2||f>52)continue;const g=(h*a+u*r)/d;if(g<.08)continue;const v=g*2.8-Math.abs(d-32)*.055-Math.abs(f-24)*.02+c.pos.y*.012;v>l&&(l=v,o=c)}if(!o)for(const c of this.world.anchors){const h=Math.hypot(c.pos.x-i.x,c.pos.z-i.z),u=c.pos.y-i.y;if(h>9&&h<40&&u>5&&u<35){const f=-h*.1+u*.06;f>l&&(l=f,o=c)}}return o?new D(o.pos.x+o.inX*1.3,o.pos.y+.15,o.pos.z+o.inZ*1.3):null},t.doZip=function(){const n=this.hero;if(n.zip||n.dash||n.zipCd>0)return;const i=this.findZipTarget();if(!i){n.zipCd=.3,this.audio.denied(),this.toast("NO ANCHOR IN RANGE");return}const a=n.pos.distanceTo(i);n.zip={from:n.pos.clone(),target:i.clone(),elapsed:0,duration:Dt(a/64,.18,.5)},n.swingActive=!1,n.gliding=!1,n.onGround=!1,n.airTime=.3,this.jumpQueued=!1,this.audio.thwip(),this.audio.whoosh()},t.findStrikeTarget=function(){if(this.mode!=="hero")return null;const n=this.hero,i=n.pos,a=Math.sin(this.cam.yaw),r=Math.cos(this.cam.yaw);let o=null,l=1e9;for(const f of this.enemies){if(!f.alive)continue;const d=f.pos.x-i.x,g=f.pos.z-i.z,v=Math.abs(f.pos.y-i.y),m=Math.hypot(d,g);if(m>36||v>14)continue;const p=(d*a+g*r)/Math.max(m,.1),x=m-p*10-(f.boss?1.5:0);x<l&&(l=x,o={kind:"enemy",ref:f,dist:m})}if(o)return o;const c=[];this.mission.phase==="chase"&&this.mission.data?.car&&!this.mission.data.car.disabled&&c.push(this.mission.data.car);for(const f of this.vehicles)f.disabled||f===this.playerCar||f.kind!=="getaway"&&c.push(f);let h=null,u=1e9;for(const f of c){const d=f.group.position,g=d.x-i.x,v=d.z-i.z,m=Math.abs(d.y-i.y),p=Math.hypot(g,v),x=f.kind==="getaway";if(p>(x?48:26)||m>7)continue;const M=(g*a+v*r)/Math.max(p,.1);if(!x&&M<.5||x&&M<-.5&&p>24)continue;const S=p-M*(x?5:9)-(x?8:0);S<u&&(u=S,h={kind:"car",ref:f,dist:p})}return h},t.doStrike=function(){const n=this.hero;if(this.mode!=="hero"||n.dash||n.zip||n.strikeCd>0)return;const i=this.findStrikeTarget();if(!i){const h=Math.sin(this.cam.yaw),u=Math.cos(this.cam.yaw);n.vel.x+=h*8,n.vel.z+=u*8,n.onGround&&(n.onGround=!1,n.airTime=.22,n.vel.y=3.2),n.strikeCd=.36,this.audio.thwip();const f=new D(n.pos.x,n.pos.y+1.6,n.pos.z);this.webFling={to:f.clone().add(new D(h*22,9,u*22)),t:.16},this.effects.burst(new D(n.pos.x,n.pos.y+1.4,n.pos.z),"#c7f6ff",5,3.5,{life:.3,grav:0});return}const a=n.pos;let r,o;i.kind==="enemy"?(r=i.ref.pos.x-a.x,o=i.ref.pos.z-a.z):(r=i.ref.group.position.x-a.x,o=i.ref.group.position.z-a.z);const l=Math.hypot(r,o)||1;r/=l,o/=l;const c=Dt((l-(i.kind==="enemy"?1.35:2.7))/62,.1,.34);n.dash={kind:i.kind,ref:i.ref,dirX:r,dirZ:o,from:n.pos.clone(),elapsed:0,duration:c,aim:new D},n.swingActive=!1,n.gliding=!1,n.onGround=!1,n.airTime=.27,n.zipCd=Math.max(n.zipCd,.1),this.audio.thwip(),this.audio.whoosh()},t.doVenom=function(){const n=this.hero;if(this.mode!=="hero"||n.venomCd>0||n.zip||n.dash)return;n.venomCd=7;const i=new D(n.pos.x,n.pos.y,n.pos.z);this.effects.shockwave(i,"#ffe25c",10.5,.55,i.y+.18),setTimeout(()=>{(this.state==="playing"||this.state==="ending")&&this.effects.shockwave(i.clone(),"#5ff5ff",8.5,.5,i.y+.2)},90),this.effects.burst(new D(i.x,i.y+1,i.z),"#ffe25c",26,12,{life:.55,grav:-4,spread:.6}),this.cam.shake+=.5,this.audio.blast();const a=new D(i.x,i.y+1.6,i.z);let r=0;for(const o of this.enemies){if(!o.alive)continue;if(Math.hypot(o.pos.x-i.x,o.pos.z-i.z)<10.5&&Math.abs(o.pos.y-i.y)<5){r++;const c=new D(o.pos.x,o.pos.y+1.2*o.scale,o.pos.z);this.effects.bolt(a,c,"#ffe25c",1.4),this.effects.burst(c,"#ffe25c",12,7,{life:.5});const h=Math.atan2(o.pos.z-i.z,o.pos.x-i.x);o.pos.x+=Math.cos(h)*1.2,o.pos.z+=Math.sin(h)*1.2,this.damageEnemy(o,2,"venom",{knock:0})}}r&&this.floatText(new D(i.x,i.y+2.4,i.z),"VENOM BLAST!","gold")},t.doBomb=function(){const n=this.hero;if(this.mode!=="hero"||n.bombCd>0||n.zip||n.dash)return;n.bombCd=6;let i=null,a=28;for(const o of this.enemies){if(!o.alive)continue;const l=Math.hypot(o.pos.x-n.pos.x,o.pos.z-n.pos.z);l<a&&Math.abs(o.pos.y-n.pos.y)<8&&(a=l,i=o.pos.clone())}if(!i){const o=Math.sin(this.cam.yaw),l=Math.cos(this.cam.yaw);i=new D(n.pos.x+o*12,n.pos.y,n.pos.z+l*12)}const r=new D(i.x,i.y,i.z);this.effects.shockwave(r,"#c9a3ff",7.5,.5,r.y+.15),this.effects.burst(new D(r.x,r.y+1.2,r.z),"#f5eaff",24,9,{life:.65,grav:-7,up:2,spread:.8}),this.effects.burst(new D(r.x,r.y+1.2,r.z),"#b888ff",12,5,{life:.7,grav:-3,spread:.8}),this.cam.shake+=.3,this.audio.bomb();for(const o of this.enemies){if(!o.alive)continue;Math.hypot(o.pos.x-r.x,o.pos.z-r.z)<7.5&&Math.abs(o.pos.y-r.y)<6&&this.damageEnemy(o,1,"web",{stun:o.boss?1.4:2.8,knock:0})}this.floatText(new D(r.x,r.y+2.2,r.z),"WEB BOMB!","cyan")},t.showCombo=function(){if(this.combo<2)return;const n=document.getElementById("combo-big");n.innerHTML=`x${this.combo}<small>COMBO</small>`,n.classList.add("show")},t.damageEnemy=function(n,i,a="web",r={}){if(!n||!n.alive)return;if(n.hp-=i,n.cocoonT=.32,n.barFg.scale.x=Math.max(0,n.hp/n.maxHp),r.stun&&(n.stunT=Math.max(n.stunT,r.stun)),n.hp<=0){this.killEnemy(n);return}this.combo++,this.comboTimer=3.4,this.showCombo();const o=new D(n.pos.x,n.pos.y+1.3*n.scale,n.pos.z),l=r.knock??5;if(l){const c=n.pos.x-this.hero.pos.x,h=n.pos.z-this.hero.pos.z,u=Math.hypot(c,h)||1,f=n.pos.x+c/u*l*.45,d=n.pos.z+h/u*l*.45;n.bounds?(n.pos.x=Dt(f,n.bounds.minX,n.bounds.maxX),n.pos.z=Dt(d,n.bounds.minZ,n.bounds.maxZ)):this.blockedAt(f,d,n.pos.y,.4)||(n.pos.x=f,n.pos.z=d)}this.effects.burst(o,"#ffffff",11,5.5,{life:.42}),this.effects.burst(o,"#ff6fb5",6,4,{life:.5}),this.cam.shake+=.18,this.audio.hit(),this.floatText(o,i>1?`-${i}`:Math.random()>.5?"POW!":"THWIP!","pink")},t.killEnemy=function(n){if(!n.alive)return;n.alive=!1,n.deadT=0,n.hp=0,n.bar.visible=!1,n.cocoonT=0,n.windup=0,n.state="dead",n.group.rotation.x=0,this.takedowns++,this.combo++,this.comboTimer=3.4,this.showCombo();const i=new D(n.pos.x,n.pos.y+1.2*n.scale,n.pos.z);if(this.effects.burst(i,"#ff3d9a",16,7,{life:.65,up:2}),this.effects.burst(i,"#ffffff",10,5,{life:.5}),this.addCash(n.boss?500:25),this.floatText(i,n.boss?"+$500":"+$25"),n.boss){this.cam.shake+=.85,this.audio.blast(),this.effects.shockwave(new D(n.pos.x,n.pos.y+.2,n.pos.z),"#ffcf4a",16,.8);for(const a of this.enemies)a!==n&&a.alive&&(a.hp=0,this.killEnemy(a))}},t.hurtHero=function(n,i=null){const a=this.hero;if(!(this.state!=="playing"||a.invuln>0)){if(a.health-=n,a.lastHurt=this.time,this.combo=0,document.getElementById("combo-big").classList.remove("show"),this.cam.shake+=.4,this.audio.hurt(),this.flashDamage(),this.floatText(new D(a.pos.x,a.pos.y+2.2,a.pos.z),`-${n}`,"pink"),i&&this.mode==="hero"&&!a.swingActive){const r=a.pos.x-i.x,o=a.pos.z-i.z,l=Math.hypot(r,o)||1;a.vel.x+=r/l*7,a.vel.z+=o/l*7,a.vel.y=Math.max(a.vel.y,4.2),a.onGround=!1,a.airTime=.2}a.health<=0&&(a.health=0,this.startWasted())}},t.startWasted=function(){if(this.state!=="playing")return;const n=this.hero;this.state="dead",n.dash=null,n.zip=null,n.swingActive=!1,n.gliding=!1,this.keys.clear(),this.touch.swing=this.touch.wings=!1,this.joy.x=this.joy.y=0,document.getElementById("combo-big").classList.remove("show"),document.getElementById("wasted-screen").classList.remove("hidden"),this.setMobileVisible(!1),this.audio.fadeMusic(.05,.4),document.pointerLockElement&&document.exitPointerLock?.(),this.clearTimers("wasted"),this._t_wasted=setTimeout(()=>this.respawn(),4500)},t.respawn=function(){if(this.state!=="dead")return;this.clearTimers("wasted"),document.getElementById("wasted-screen").classList.add("hidden");const n=Math.min(this.mission.index,3),i=this.mission.phase==="free",a=this.hero;this.playerCar&&(this.playerCar.riding=!1,this.playerCar=null),this.mode="hero",a.group.visible=!0,this.heroShadow.visible=!0,document.getElementById("hud").classList.remove("driving"),document.getElementById("speedo").classList.add("hidden"),this.clearMissionActors();for(const r of this.cops)this.scene.remove(r.group);this.cops=[],this.heat=0,this.heatDecay=0,this.side.active=!1,this.hideSideMarker(),this.addCash(-Math.min(this.cash,150)),a.health=100,a.lastHurt=-99,a.dead=!1,a.vel.set(0,0,0),a.pos.copy(Lt.SPAWN),a.yaw=-2.356,a.onGround=!0,a.airTime=0,a.swingActive=!1,a.gliding=!1,a.dash=null,a.zip=null,a.webFlash=null,a.invuln=1.5,this.cam.yaw=-2.356,this.cam.pitch=.2,this.cam.manual=0,this.cam.fov=62,this.cam.shake=0,this.cam.blend=0,this.state="playing",this.clock.getDelta(),this.audio.fadeMusic(.19,.5),this.setMobileVisible(!0),i?(this.mission={index:3,phase:"free",target:new D(24,78,34),label:"DON VOLTAGE",timer:0,data:{},nextT:0,mainPhase:"free",mainTarget:null},this.hideMarker(),document.getElementById("boss-bar").classList.add("hidden"),this.updateObjectiveHUD(),this.toast("BACK ON YOUR FEET — FREE ROAM · $150 MEDICAL BILL","gold")):(this.startMission(n,!0),this.toast("BACK ON YOUR FEET — $150 MEDICAL BILL","gold"))},t.spawnEnemy=function(n,i,a,r={}){const o=!!r.boss,l=!!r.brute,c=N0({boss:o,brute:l,color:r.color});c.group.position.set(n,i,a),c.group.rotation.y=Math.random()*be,this.scene.add(c.group);const h=r.hp??(o?24:l?5:3),u={kind:r.kind||"cartel",model:c,group:c.group,parts:c.parts,bar:c.bar,barFg:c.barFg,boss:o,brute:l,scale:c.scale,pos:c.group.position,y:i,hp:h,maxHp:h,alive:!0,speed:o?4.9:l?3.9:4.7,speedNow:0,state:"idle",windup:0,windupMax:1,cool:.6+Math.random()*.9,stunT:0,hitFlash:0,cocoonT:0,deadT:0,sideHitCd:0,bounds:r.bounds||null,seed:Math.random()*10,phaseT:Math.random()*6,shockCd:3.2,specialT:0};return u.group.userData.enemy=u,u.bar.visible=!0,u.barFg.scale.x=1,this.enemies.push(u),u},t.updateEnemies=function(n){this.comboTimer>0&&(this.comboTimer-=n,this.comboTimer<=0&&(this.combo=0,document.getElementById("combo-big").classList.remove("show"))),this.hero;const i=this.getPlayerPos(),a=this.mode==="car"&&this.playerCar?Math.hypot(this.playerCar.vx,this.playerCar.vz):0;this.pendingShocks||(this.pendingShocks=[]);for(let r=this.enemies.length-1;r>=0;r--){const o=this.enemies[r];if(!o.alive){o.deadT+=n,o.deadT>2.2&&(this.scene.remove(o.group),this.enemies.splice(r,1));continue}if(o.cocoonT>0?(o.cocoonT-=n,o.model.cocoon.visible=!0):o.model.cocoon.visible=!1,o.sideHitCd>0&&(o.sideHitCd-=n),o.boss&&(o.shockCd-=n,o.specialT>0&&(o.specialT-=n)),o.stunT>0){o.stunT-=n,o.state="webbed",o.speedNow=0,o.windup=0;continue}const l=i.x-o.pos.x,c=i.z-o.pos.z,h=Math.abs(i.y-o.pos.y),u=Math.hypot(l,c);if(o.cool>0&&(o.cool-=n),u>44||h>12){o.state="idle",o.windup=0,o.speedNow=0;continue}if(o.boss&&o.shockCd<=0&&u<16&&h<3.2&&(o.shockCd=6.2,o.specialT=.6,this.effects.hazard(new D(i.x,o.pos.y,i.z),4.6,1.15),this.pendingShocks.push({t:1.15,pos:new D(i.x,o.pos.y,i.z),radius:4.9,y:o.pos.y}),this.audio.tone?.("sawtooth",220,660,.4,.2),this.toast("DON VOLTAGE IS CHARGING A SHOCK — MOVE!","gold",1500)),o.windup>0){o.windup-=n,o.state="attack",o.speedNow=0,o.windup<=0&&(u<(o.boss?4.5:3.2)&&h<2.5&&this.hurtHero(o.boss?18:9,o.pos),o.cool=o.boss?1.05:1.35,this.effects.shockwave(new D(o.pos.x,o.pos.y+.1,o.pos.z),o.boss?"#ffcf4a":"#ff3d7a",o.boss?4.2:2.4,.32));continue}if(this.mode==="car"&&a>7&&u<2.4&&h<2.5&&o.sideHitCd<=0&&(o.sideHitCd=.65,this.damageEnemy(o,2,"car"),this.cam.shake+=.25,this.audio.crash(),!o.alive))continue;const f=o.boss?3.5:2.65;if(u<f&&h<2.3){o.cool<=0?(o.windup=o.boss?.55:.44,o.windupMax=o.windup,o.state="attack"):o.state="idle",o.speedNow=0;continue}o.phaseT+=n;let d=l/Math.max(u,.001),g=c/Math.max(u,.001);const v=Math.sin(o.phaseT*1.25+o.seed)*.32;d+=-c/Math.max(u,.001)*v,g+=l/Math.max(u,.001)*v;const m=o.speed*(o.specialT>0?.2:1)*(o.brute?.9:1);let p=o.pos.x+d*m*n,x=o.pos.z+g*m*n;if(o.bounds){p=Dt(p,o.bounds.minX,o.bounds.maxX),x=Dt(x,o.bounds.minZ,o.bounds.maxZ);const M=o.bounds.crown;if(M&&p>M.minX-.5&&p<M.maxX+.5&&x>M.minZ-.5&&x<M.maxZ+.5){const S=p-(M.minX-.5),A=M.maxX+.5-p,E=x-(M.minZ-.5),_=M.maxZ+.5-x,y=Math.min(S,A,E,_);y===S?p=M.minX-.5:y===A?p=M.maxX+.5:y===E?x=M.minZ-.5:x=M.maxZ+.5}}else this.blockedAt(p,x,o.pos.y,.5)&&(this.blockedAt(p,o.pos.z,o.pos.y,.5)?this.blockedAt(o.pos.x,x,o.pos.y,.5)?(p=o.pos.x,x=o.pos.z):p=o.pos.x:x=o.pos.z);o.pos.x=p,o.pos.z=x,o.state="walk",o.speedNow=m,o.group.rotation.y=Yn(o.group.rotation.y,Math.atan2(l,c),9,n)}for(let r=this.pendingShocks.length-1;r>=0;r--){const o=this.pendingShocks[r];if(o.t-=n,o.t<=0){this.effects.shockwave(new D(o.pos.x,o.y+.18,o.pos.z),"#ff5a3c",9,.55),this.effects.burst(new D(o.pos.x,o.y+.6,o.pos.z),"#ffcf4a",24,9,{life:.6,up:3}),this.audio.blast(),this.cam.shake+=.65;const l=this.getPlayerPos();Math.hypot(l.x-o.pos.x,l.z-o.pos.z)<o.radius&&Math.abs(l.y-o.y)<2.6&&this.hurtHero(20,o.pos),this.pendingShocks.splice(r,1)}}},t.updateEnemyVisuals=function(n){for(const i of this.enemies)if(i.alive){let a="idle";i.windup>0?a="attack":i.stunT>0?a="webbed":i.state==="walk"&&(a="walk");const r=i.windup>0?1-i.windup/Math.max(.01,i.windupMax):0;U0(i.parts,a,this.time+i.seed,i.speedNow,r,n),i.bar.quaternion.copy(i.group.quaternion).invert().multiply(this.camera.quaternion)}else i.group.rotation.x=-Math.min(1,i.deadT/.45)*1.42,i.deadT>1.2&&(i.group.position.y=i.y-(i.deadT-1.2)*.45),i.bar.visible=!1},t.updateHeroVisual=function(n){const i=this.hero,a=this.time,r=this.mode==="car";if(i.group.visible=!r,r)return;i.group.position.copy(i.pos),i.group.rotation.y=i.yaw;let o="idle";i.dash?o="strike":i.zip?o="zip":i.gliding?o="glide":i.swingActive?o="swing":i.onGround?Math.hypot(i.vel.x,i.vel.z)>.8&&(o="run"):o="air",o==="run"&&(i.runPhase+=Math.hypot(i.vel.x,i.vel.z)*n*1.12);const l=i.vel.x*Math.cos(i.yaw)-i.vel.z*Math.sin(i.yaw);Xc(i.parts,o,{t:a,dt:n,speed:Math.hypot(i.vel.x,i.vel.z),vy:i.vel.y,phase:i.runPhase,land:i.landTimer,lateral:l,swingSide:1}),i.group.updateMatrixWorld(!0)},t.updateWebVisual=function(n){const i=this.hero;let a=!1,r=null;if(this.mode==="hero"&&(i.swingActive?(a=!0,r=i.swingAnchor):i.zip?(a=!0,r=i.zip.target):i.dash&&(a=!0,r=i.dash.aim)),this.webFling&&this.webFling.t>0&&(this.webFling.t-=n,a||(a=!0,r=this.webFling.to)),a&&r){const o=new D;i.parts.armR.hand.getWorldPosition(o),Hl(this.webLine,o,r,.04),Hl(this.webGlow,o,r,.1),this.webLine.visible=!0,this.webGlow.visible=!0}else this.webLine.visible=!1,this.webGlow.visible=!1}}const V0=new D(72,42.1,72);function W0(s){const t=s.prototype;t.clearMissionActors=function(){if(this.enemies)for(const n of this.enemies)this.scene.remove(n.group);if(this.enemies=[],this.crates)for(const n of this.crates)this.scene.remove(n.group);if(this.crates=[],this.pendingShocks=[],this.side&&(this.side.active=!1,this.side.data={}),this.hideSideMarker?.(),this.mission?.data?.car){const n=this.mission.data.car;this.scene.remove(n.group),this.vehicles&&(this.vehicles=this.vehicles.filter(i=>i!==n)),this.playerCar===n&&(this.playerCar=null,this.mode="hero"),this.mission.data.car=null}this.mission?.data?.boss&&(this.mission.data.boss=null);const e=at("boss-bar");e&&e.classList.add("hidden")},t.updateObjectiveHUD=function(){if(!this.mission)return;const e=this.mission,n=Li[e.index]||Li[0],i=at("mission-num"),a=at("mission-tag"),r=at("mission-title"),o=at("mission-obj"),l=at("mission-pips"),c=at("mission-timer");if(!i)return;const h=e.phase==="side"||e.phase==="sideFight",u=!h&&e.phase==="free";i.textContent=u?"∞":String(e.index+1).padStart(2,"0"),a.textContent=h?"STREET CRIME":u?"FREE ROAM":n.tag,r.textContent=h?"STREET CRIME":u?"PALMETTO BAY":n.title;let f=n.desc,d=null,g=0;const v=e.data||{};if(h){f=e.phase==="side"?"Get to the street crime before it gets away.":"Take down the crew.";const p=Math.max(1,v.total||1),x=(this.side?.enemies||[]).filter(M=>M.alive).length;d=p,g=p-x}else if(e.phase==="free")f="Palmetto Bay is yours. Keep swinging, keep causing trouble.";else if(e.phase==="passed")f=e.index===3?"Don Voltage is finished. The city is yours.":"Mission passed. Next job incoming…",d=v.pipTotal||0,g=d;else if(e.index===0){if(e.phase==="travel")f="Swing down to the cartel deal at 5th & Ocean.";else if(e.phase==="fight"){const p=this.enemies.filter(x=>x.alive).length;f=`Take down the cartel crew — ${p} left.`,d=v.total||4,g=d-p}}else if(e.index===1){if(e.phase==="travel")f="Reach the getaway meet downtown.";else if(e.phase==="chase"){const p=v.car,x=p?Math.max(0,p.hp):0,M=p?.maxHp||3;f="Web the getaway car to a stop. Web Strike it until it stalls.",d=M,g=M-x}}else if(e.index===2)if(e.phase==="sky"){const p=this.crates?this.crates.filter(x=>x.collected).length:0;f=`Swing through the sky-drop crates — ${p}/3 collected.`,d=3,g=p}else e.phase==="travel"&&(f="Swing through the three sky-drop crates before time runs out.");else if(e.index===3){if(e.phase==="travel")f="Climb the VICE tower and reach the roof.";else if(e.phase==="boss"){const p=v.boss,x=p&&p.alive?Math.max(0,Math.round(p.hp/p.maxHp*100)):0;f="Take down Don Voltage — watch for his charged shock.",d=4,g=Math.ceil((1-x/100)*4)}}if(o.textContent!==f&&(o.textContent=f),l){const p=d||0;if(p>0){let x="";for(let M=0;M<p;M++)x+=`<i class="${M<g?"done":"on"}"></i>`;x+=`<span>${Math.min(g,p)}/${p}</span>`,l._html!==x&&(l.innerHTML=x,l._html=x)}else l._html!==""&&(l.innerHTML="",l._html="")}const m=e.index===2&&e.phase==="sky";c.classList.toggle("hidden",!m),m&&(c.textContent=Qr(e.timer),c.classList.toggle("low",e.timer<15))},t.startMission=function(e,n=!1){e=Dt(e,0,Li.length-1);const i=Li[e];for(const r of this.enemies)this.scene.remove(r.group);this.enemies=[];for(const r of this.crates)this.scene.remove(r.group);if(this.crates=[],this.pendingShocks=[],this.mission?.data?.car){const r=this.mission.data.car;this.scene.remove(r.group),this.vehicles=this.vehicles.filter(o=>o!==r)}at("boss-bar").classList.add("hidden"),this.hideSideMarker(),this.side&&(this.side.active=!1,this.side.data={});const a=new D(i.target[0],i.target[1],i.target[2]);this.mission={index:e,phase:"travel",target:a,label:i.label,timer:0,data:{},nextT:0,mainPhase:"travel",mainTarget:null},this.side&&(this.side.cooldown=Math.max(this.side.cooldown||0,14)),e===0?this.setMarker(a.x,a.y,a.z,i.label,"#ff2e88","!"):e===1?this.setMarker(a.x,a.y,a.z,i.label,"#ff2e88","!"):e===2?(this.mission.phase="sky",this.mission.timer=80,this.mission.data.total=js.length,this.spawnCrates(),this.updateSkyMarker()):e===3&&this.setMarker(a.x,a.y,a.z,i.label,"#ff2e88","!"),this.updateObjectiveHUD(),this.updateHUD?.(),n?this.toast(`RESUMING · ${i.title}`,"pink"):this.showBanner(`MISSION 0${e+1} · ${i.tag}`,i.title,i.brief,3600)},t.spawnCrates=function(){for(let e=0;e<js.length;e++){const[n,i,a]=js[e],r=B0();r.position.set(n,i,a),r.rotation.y=e*1.1,this.scene.add(r);const o={group:r,baseY:i,i:e,x:n,y:i,z:a,collected:!1,mesh:r};this.crates.push(o)}},t.updateSkyMarker=function(){if(!this.crates)return;const e=this.crates.filter(a=>!a.collected);if(!e.length){this.hideMarker();return}const n=this.getPlayerPos();e.sort((a,r)=>a.group.position.distanceToSquared(n)-r.group.position.distanceToSquared(n));const i=e[0];this.setMarker(i.x,i.y-2.3,i.z,"SKY-DROP","#ffcf5c","◆"),at("waypoint").classList.add("gold")},t.spawnGetaway=function(){const e=Jr("#ffd23f",{sport:!0}),n={kind:"getaway",group:e,color:"#ffd23f",hp:3,maxHp:3,disabled:!1,riding:!1,respawn:0,heading:Math.PI/2,vx:0,vz:0,speed:14.5,wpIndex:0,waypoints:[[48,0],[48,96],[-48,96],[-48,0],[-48,-96],[48,-96]]};return e.position.set(-40,0,0),e.rotation.y=n.heading,this.scene.add(e),this.vehicles.push(n),n},t.updateGetaway=function(e){const n=this.mission?.data?.car;if(!n||n.disabled||this.mission.phase!=="chase")return;const i=n.group.position,a=n.waypoints[n.wpIndex],r=a[0]-i.x,o=a[1]-i.z,l=Math.hypot(r,o);if(l<5){n.wpIndex=(n.wpIndex+1)%n.waypoints.length;return}const c=Math.atan2(r,o);n.heading=Yn(n.heading,c,3.2,e);const h=l<14?Dt(l/14,.62,1):1;n.speed=Nn(n.speed,14.5*h,2.2,e);const u=Math.sin(n.heading),f=Math.cos(n.heading);n.vx=u*n.speed,n.vz=f*n.speed,i.x+=n.vx*e,i.z+=n.vz*e,i.y=0,n.group.rotation.y=n.heading,Math.abs(c-n.heading)>.5&&Math.random()<e*8&&this.effects.burst(new D(i.x,.25,i.z),"#ffd9a0",2,1.6,{life:.4,grav:-1,up:.6})},t.updateMissions=function(e){this.pulse.jack&&(this.pulse.jack=!1,this.handleJack());const n=this.mission;Li[n.index];const i=this.getPlayerPos();if(n.phase==="side"||n.phase==="sideFight"){this.updateSideCrime(e);return}if(n.phase==="passed"){n.nextT-=e,n.nextT<=0&&(n.index===3?this.triggerEnding():this.startMission(n.index+1));return}if(n.phase==="ending"||n.phase==="free"){this.updateSideCrime(e);return}if(n.index===0)if(n.phase==="travel"){if(Math.hypot(i.x-48,i.z-48)<5.2&&Math.abs(i.y)<5){n.phase="fight",n.data.total=4,n.data.pipTotal=4;const r=[[-3.5,-3.5],[3.5,-3.5],[-3.5,3.5],[3.5,3.5]];for(const[o,l]of r)this.spawnEnemy(48+o,0,48+l,{kind:"cartel"});this.updateObjectiveHUD(),this.showBanner("CARTEL DEAL","AMBUSH AT 5TH & OCEAN","TAKE DOWN THE CREW",2600),this.toast("CARTEL CREW INBOUND — WEB THEM UP!","pink"),this.audio.levelup()}}else n.phase==="fight"&&this.enemies.filter(r=>r.alive).length===0&&this.completeMission();else if(n.index===1){if(n.phase==="travel")Math.hypot(i.x,i.z)<6&&Math.abs(i.y)<5&&(n.phase="chase",n.data.car=this.spawnGetaway(),n.data.pipTotal=3,this.setMarker(n.data.car.group.position.x,0,n.data.car.group.position.z,"GETAWAY","#ffcf5c","!"),this.updateObjectiveHUD(),this.showBanner("HOT WHEELS","GETAWAY IN PROGRESS","WEB THE CAR TO STOP IT",2600),this.toast("WEB STRIKE THE GETAWAY CAR TO STALL IT","gold"),this.audio.siren());else if(n.phase==="chase"){const a=n.data.car;if(a&&a.group){const r=a.group.position;this.marker.position.x=r.x,this.marker.position.z=r.z,this.marker.position.y=0,a.disabled&&this.completeMission()}else this.completeMission()}}else if(n.index===2){if(n.phase==="sky"){if(n.timer-=e,(this.crates?this.crates.filter(r=>r.collected).length:0)>=js.length)this.completeMission();else if(n.timer<=0){this.toast("OUT OF TIME — SKY-DROP RESET","pink",2400),this.audio.denied(),n.timer=80;for(const r of this.crates)this.scene.remove(r.group);this.crates=[],this.spawnCrates(),this.updateSkyMarker(),this.updateObjectiveHUD()}}}else if(n.index===3){if(n.phase==="travel"){if(Math.hypot(i.x-24,i.z-34)<6.5&&Math.abs(i.y-78)<4.5){n.phase="boss",n.data.pipTotal=4;const r={minX:10.9,maxX:37.1,minZ:10.9,maxZ:37.1,crown:{minX:17.65,maxX:30.35,minZ:17.65,maxZ:30.35}},o=this.spawnEnemy(33.5,78,33.5,{boss:!0,hp:24,bounds:r,kind:"boss"}),l=this.spawnEnemy(14.5,78,33.5,{brute:!0,hp:5,bounds:r,kind:"cartel"}),c=this.spawnEnemy(33.5,78,14.5,{brute:!0,hp:5,bounds:r,kind:"cartel"});n.data.boss=o,n.data.brutes=[l,c],this.hideMarker(),this.hideSideMarker(),at("boss-bar").classList.remove("hidden"),at("boss-fill").style.width="100%",this.updateObjectiveHUD(),this.showBanner("FINAL SHOWDOWN","DON VOLTAGE","KINGPIN OF VICE — TAKE HIM DOWN",3200),this.toast("DODGE THE RED SHOCK CIRCLES!","gold",2600),this.audio.levelup()}}else if(n.phase==="boss"){const a=n.data.boss;!a||!a.alive?this.completeMission():(at("boss-fill").style.width=Dt(a.hp/a.maxHp*100,0,100)+"%",n.data.hudT=(n.data.hudT||0)-e,n.data.hudT<=0&&(n.data.hudT=.15,this.updateObjectiveHUD()))}}},t.completeMission=function(){const e=this.mission,n=Li[e.index];e.phase!=="passed"&&(e.phase="passed",e.nextT=e.index===3?3:4.6,this.audio.cash(),this.addCash(n.reward),this.showMissionPassed(n.title,n.reward,e.index===3?"Don Voltage is toast. Palmetto Bay is yours.":"Respect + · The cartel is on notice."),this.hideMarker(),at("boss-bar").classList.add("hidden"),this.updateObjectiveHUD())},t.triggerEnding=function(){if(this.state==="ending")return;this.mission.phase="ending",this.state="ending",this.keys.clear(),this.touch.swing=this.touch.wings=!1,this.joy.x=this.joy.y=0,at("ending-screen").classList.remove("hidden"),at("end-cash").textContent=ca(this.cash),at("end-shards").textContent=`${this.shards}/12`,at("end-takedowns").textContent=this.takedowns,at("end-time").textContent=Qr(this.playTime),this.setMobileVisible(!1),this.audio.fadeMusic(.08,.6),document.pointerLockElement&&document.exitPointerLock?.(),this.updateObjectiveHUD()},t.endEnding=function(){at("ending-screen").classList.add("hidden"),this.state="playing",this.mission.phase="free",this.mission.index=3,this.clock.getDelta(),this.audio.fadeMusic(.19,.4),this.setMobileVisible(!0),this.hideMarker(),this.toast("FREE ROAM — PALMETTO BAY IS YOURS","gold",3200),this.updateObjectiveHUD()},t.updateCrates=function(e){if(!this.crates||!this.crates.length)return;const n=this.hero,i=n.pos.x,a=n.pos.y+1.1,r=n.pos.z;for(const o of this.crates){if(o.collected)continue;const l=o.group.position;Math.hypot(i-l.x,a-l.y,r-l.z)<3&&(o.collected=!0,o.group.visible=!1,this.effects.burst(l.clone(),"#5ff5ff",22,8,{life:.55,grav:-3,up:1.2}),this.effects.shockwave(new D(l.x,l.y-1,l.z),"#ffcf5c",5.5,.45),this.audio.collect(),this.addCash(150),this.cam.shake+=.2,this.floatText(l,"+$150 SKY-DROP","cyan"),this.updateSkyMarker(),this.updateObjectiveHUD())}},t.updateCratesVisual=function(e){if(this.crates)for(const n of this.crates)n.group.visible=!n.collected,n.collected||n.group.children.forEach((i,a)=>{i.geometry?.type==="TorusGeometry"&&(i.rotation.z+=e*(.8+a*.5))})},t.updateShards=function(e){const n=this.getPlayerPos(),i=n.y+1.1;for(let a=0;a<this.shardMeshes.length;a++){if(this.shardCollected[a])continue;const r=this.shardMeshes[a];if(!r.visible)continue;const o=r.position;Math.hypot(n.x-o.x,i-o.y,n.z-o.z)<2.1&&(this.shardCollected[a]=!0,r.visible=!1,this.shards++,this.effects.burst(o.clone(),"#4ff4ff",18,7,{life:.5,grav:-2,up:1.4}),this.effects.shockwave(new D(o.x,o.y-.6,o.z),"#4ff4ff",4,.4),this.audio.collect(),this.addCash(100),this.floatText(o,"DATA SHARD +$100","cyan"),this.shards===this.shardDefs.length?(this.addCash(1e3),this.toast("ALL 12 DATA SHARDS RECOVERED — +$1,000","gold",3200),this.audio.cash()):this.toast(`DATA SHARD ${this.shards}/12`,"cyan",1800))}},t.handleJack=function(){if(this.mode==="car"){this.exitCar();return}const e=this.findNearVehicle(4.8);if(!e){this.audio.denied(),this.toast("NO RIDE IN RANGE");return}this.enterCar(e)},t.findNearVehicle=function(e=4.8){if(this.mode!=="hero")return null;const n=this.hero.pos;let i=null,a=e;const r=o=>{if(!o||o.disabled||o===this.playerCar||o.kind==="getaway")return;const l=o.group.position,c=Math.hypot(l.x-n.x,l.z-n.z);c<a&&Math.abs(l.y-n.y)<4&&(a=c,i=o)};for(const o of this.vehicles)r(o);for(const o of this.cops)r(o);return i},t.enterCar=function(e){if(!e||e.disabled)return;const n=this.hero,i=e.kind==="traffic"?e.speed:0,a=e.kind==="traffic"?e.dir:1;e.riding=!0,e.savedKind=e.kind,e.heading=e.group.rotation.y,e.vx=Math.sin(e.heading)*(e.kind==="traffic"?a*4:0),e.vz=Math.cos(e.heading)*(e.kind==="traffic"?a*4:0),e.nitro=100,e.speed=i,this.playerCar=e,this.mode="car",n.swingActive=!1,n.gliding=!1,n.dash=null,n.zip=null,n.vel.set(0,0,0),n.pos.set(e.group.position.x,e.group.position.y,e.group.position.z),n.onGround=!0,n.group.visible=!1,this.heroShadow.visible=!1,at("hud").classList.add("driving"),at("speedo").classList.remove("hidden"),at("car-name").textContent=e.kind==="cop"?"PALMETTO PD CRUISER":e.group.userData.sport?"VICE GT TURBO":"PALMETTO CRUISER",at("radio-name").textContent=["NIGHTSHIFT 98.7 FM","WAVE 106.3","FLAMINGO FM"][Math.floor(Math.random()*3)],this.cam.yaw=e.heading,this.cam.manual=.6,this.audio.ui(),this.audio.tone?.("sawtooth",90,140,.3,.16),this.toast(e.kind==="cop"?"COP CRUISER JACKED — HEAT +1":"RIDE JACKED — HIT THE GAS","pink",2e3),e.kind==="cop"&&this.addHeat(1),this.updateAbilityUI()},t.exitCar=function(e=!1){const n=this.playerCar;if(!n){this.mode="hero";return}const i=this.hero,a=n.group.position,r=n.heading||n.group.rotation.y,o=Math.sin(r),l=Math.cos(r),c=Math.cos(r),h=-Math.sin(r),u=[[c*2.4,h*2.4],[-c*2.4,-h*2.4],[-o*3.6,-l*3.6],[o*3.8,l*3.8]];let f=u[0][0],d=u[0][1];for(const[p,x]of u){const M=a.x+p,S=a.z+x;if(!this.blockedAt(M,S,1,.5)&&Math.abs(M)<203&&Math.abs(S)<203){f=p,d=x;break}}const g=Dt(a.x+f,-203,203),v=Dt(a.z+d,-203,203),m=this.world.roofAt(g,v,a.y+1.2);i.pos.set(g,m+.02,v),i.vel.set(0,0,0),i.onGround=!0,i.airTime=0,i.yaw=r,i.swingActive=!1,i.gliding=!1,i.dash=null,i.zip=null,n.riding=!1,n.vx=0,n.vz=0,(n.kind==="traffic"||n.kind==="cop")&&(n.kind="parked",n.speed=0),this.playerCar=null,this.mode="hero",i.group.visible=!0,this.heroShadow.visible=!0,at("hud").classList.remove("driving"),at("speedo").classList.add("hidden"),this.cam.yaw=r,this.cam.manual=0,this.cam.fov=62,this.audio.whoosh(),e||this.toast("BACK ON FOOT","",1400),this.updateAbilityUI()},t.updateCar=function(e){if(this.pulse.jack){this.pulse.jack=!1,this.exitCar();return}const n=this.playerCar;if(!n){this.mode="hero";return}const i=this.keys,a=i.has("KeyW")||i.has("ArrowUp"),r=i.has("KeyS")||i.has("ArrowDown"),o=i.has("KeyA")||i.has("ArrowLeft"),l=i.has("KeyD")||i.has("ArrowRight"),c=i.has("Space"),h=i.has("ShiftLeft")||i.has("ShiftRight");n.nitro===void 0&&(n.nitro=100);const u=h&&n.nitro>1&&a;n.nitro=Dt(n.nitro+(u?-34:9)*e,0,100);let f=Math.sin(n.heading),d=Math.cos(n.heading),g=n.vx*f+n.vz*d,v=-n.vx*d+n.vz*f;const p=(!!n.group.userData.sport?46:41)+(u?12:0),x=-13;a?g+=(u?46:25)*e:r?g>1.5?g-=44*e:g-=19*e:g*=Math.exp(-.8*e),c&&(g*=Math.exp(-2.4*e)),g=Dt(g,x,p);const M=(o?1:0)-(l?1:0),S=c?1.35:7.8,A=Dt(Math.abs(g)/13,0,1);if(M&&Math.abs(g)>.4){const N=2.35*(c?1.5:1)*(.32+.68*A)*(g>=0?1:-1);n.heading+=M*N*e,f=Math.sin(n.heading),d=Math.cos(n.heading),c&&(v=v*.9+M*g*.12*e*10,g-=Math.abs(M)*1.2*e)}v*=Math.exp(-S*e),c&&Math.abs(g)>8&&M&&(v-=M*Math.abs(g)*.55*e);let E=f*g-d*v,_=d*g+f*v;n.vx=E,n.vz=_;const y=n.group.position;let P=y.x+E*e,L=y.z+_*e,U=!1;Math.abs(P)>202&&(P=Dt(P,-202,202),U=!0),Math.abs(L)>202&&(L=Dt(L,-202,202),U=!0);const F=(N,k)=>this.blockedAt(N,k,.5,1.25);if(F(P,L)&&(F(P,y.z)?F(y.x,L)?(P=y.x,L=y.z,g*=-.28,v=0,U=!0):(P=y.x,v*=.3,g*=.86,U=!0):(L=y.z,v*=.3,g*=.86,U=!0),n.vx=f*g-d*v,n.vz=d*g+f*v),U&&Math.abs(g)>8&&(this.audio.crash(),this.cam.shake+=Dt(Math.abs(g)/50,.15,.5),this.effects.burst(new D(P,.8,L),"#ffe2a8",10,5,{life:.4,grav:-6,up:1.5}),g*=.4),y.x=P,y.z=L,y.y=0,n.group.rotation.y=n.heading,n.group.rotation.z=Nn(n.group.rotation.z,-M*Dt(Math.abs(g)/46,0,1)*(c?.09:.035),7,e),n.group.rotation.x=Nn(n.group.rotation.x,u?-.025:0,5,e),this.hero.pos.set(P,0,L),u){const N=P-f*2.6,k=L-d*2.6;Math.random()<e*45&&this.effects.burst(new D(N,.55,k),Math.random()>.5?"#5ff5ff":"#ff4fb0",2,3.5,{life:.25,grav:0,up:.6})}},t.hitCar=function(e,n=1,i="web"){if(!e||e.disabled)return;e.hp=(e.hp??2)-n;const a=e.group.position,r=new D(a.x,1,a.z);if(this.effects.burst(r,"#ffffff",10,5,{life:.4}),this.effects.burst(r,i==="web"?"#9ff4ff":"#ff8a3c",8,4.5,{life:.45}),this.audio.hit(),this.cam.shake+=.2,e.kind==="getaway"&&!e.disabled){this.floatText(new D(a.x,2.4,a.z),e.hp>0?`ARMOR ${Math.max(0,e.hp)}/${e.maxHp}`:"STALLED!","gold"),e.speed=Math.max(3.5,(e.speed||12)*.62);const o=this.time;(!e._webSlowUntil||o>e._webSlowUntil)&&(e._webSlowUntil=o+2.2,e._slowFactor=.55)}e.hp<=0?(e.hp=0,this.disableVehicle(e)):e.kind!=="getaway"&&(e.kind==="traffic"&&e.speed&&(e.speed*=.55),this.floatText(new D(a.x,2.1,a.z),"CRUNCH!","pink"))},t.disableVehicle=function(e){if(!e||e.disabled)return;e.disabled=!0,e.vx=0,e.vz=0,e.speed=0;const n=e.group.position,i=new D(n.x,n.y+.4,n.z);this.effects.shockwave(i,"#ffb347",e.kind==="getaway"?7:5,.5),this.effects.burst(new D(n.x,1,n.z),"#ffcf5c",22,9,{life:.65,up:3}),this.effects.burst(new D(n.x,1,n.z),"#ff5a3c",14,6,{life:.6,up:2}),this.audio.blast(),this.cam.shake+=.55,e===this.playerCar&&this.exitCar(!0),e.kind==="cop"?e.hp=0:e.kind==="getaway"?this.toast("GETAWAY CAR STALLED!","gold",2e3):(e.kind==="traffic"||e.kind==="parked")&&(this.addCash(75),this.floatText(new D(n.x,2.2,n.z),"+$75","gold"),this.addHeat(1))},t.addHeat=function(e=1){this.heat=Dt((this.heat||0)+e,0,5),this.lastCrime=this.time,this.heatDecay=0,this.updateStars?.()},t.updateTraffic=function(e){const n=this.hero;for(const i of this.vehicles)if(!(i===this.playerCar||i.disabled)&&!(i.kind==="getaway"||i.kind==="cop"||i.kind==="parked")&&i.kind==="traffic"&&(this.placeTraffic(i,e),this.mode==="hero"&&i.t>-145&&i.t<145)){const a=i.group.position,r=a.x-n.pos.x,o=a.z-n.pos.z;r*r+o*o<3&&n.pos.y<1.6&&(n.invuln||0)<=0&&(n.invuln=.9,this.hurtHero(6,a),n.health>0&&this.floatText(new D(n.pos.x,n.pos.y+2.2,n.pos.z),"WATCH THE TRAFFIC!","pink"))}},t.updateHeat=function(e){this.heat>0&&this.time-this.lastCrime>8?(this.heatDecay+=e,this.heatDecay>6.5&&(this.heat=Math.max(0,this.heat-1),this.heatDecay=0,this.updateStars?.(),this.heat===0&&(this.toast("HEAT COOLED OFF","cyan",2e3),this.audio.tone?.("triangle",520,260,.25,.12)))):this.heat>0&&(this.heatDecay=0)},t.spawnCop=function(){const e=this.getPlayerPos(),n=Lt.ROADS;let i=0,a=0,r=0;do{const h=n[Math.floor(Math.random()*n.length)]+2.5,u=n[Math.floor(Math.random()*n.length)]+2.5;if(i=h,a=u,r++,r>20)break}while(Math.hypot(i-e.x,a-e.z)<48||Math.hypot(i-e.x,a-e.z)>120);const o=Jr("#e9edf7",{police:!0}),l=Math.atan2(e.x-i,e.z-a);o.position.set(i,0,a),o.rotation.y=l,this.scene.add(o);const c={kind:"cop",group:o,color:"#e9edf7",hp:3,maxHp:3,disabled:!1,riding:!1,respawn:0,heading:l,vx:0,vz:0,speed:0,attackCd:.8,sirenT:0,deadT:0,target:new D(e.x,0,e.z)};return this.cops.push(c),this.vehicles.push(c),this.audio.siren(),c},t.updateCops=function(e){const n=this.getPlayerPos(),i=this.cops.filter(a=>!a.disabled&&a.kind!=="parked");this.heat>0&&i.length<Math.min(this.heat,4)?(this.spawnCopTimer=(this.spawnCopTimer||0)-e,this.spawnCopTimer<=0&&(this.spawnCopTimer=4.2,this.spawnCop())):this.heat<=0&&(this.spawnCopTimer=Math.max(0,(this.spawnCopTimer||0)-e));for(let a=this.cops.length-1;a>=0;a--){const r=this.cops[a];if(r===this.playerCar)continue;if(r.disabled){r.deadT+=e,r.deadT>1&&(r.group.visible=!1),r.deadT>2.6&&(this.scene.remove(r.group),this.cops.splice(a,1),this.vehicles=this.vehicles.filter(M=>M!==r));continue}if(r.kind==="parked")continue;const o=r.group.position,l=n.x-o.x,c=n.z-o.z,h=Math.hypot(l,c);if(h>190){const M=Math.random()*Math.PI*2;o.x=Dt(n.x+Math.sin(M)*70,-190,190),o.z=Dt(n.z+Math.cos(M)*70,-190,190),r.speed=0}const u=Math.atan2(l,c);r.heading=Yn(r.heading,u,2.4,e);const f=Math.min(this.heat,5),d=h<7?8:15+f*2.2;r.speed=Nn(r.speed||0,d,1.8,e);const g=Math.sin(r.heading),v=Math.cos(r.heading);let m=o.x+g*r.speed*e,p=o.z+v*r.speed*e;(Math.abs(m)>200||Math.abs(p)>200||this.blockedAt(m,p,.5,1.4))&&(this.blockedAt(o.x+g*r.speed*e,o.z,.5,1.4)?this.blockedAt(o.x,o.z+v*r.speed*e,.5,1.4)?(m=o.x,p=o.z):(m=o.x,p=o.z+v*r.speed*e):(m=o.x+g*r.speed*e,p=o.z),r.heading+=(Math.sin(this.time*2.3+a*1.7)>0?1:-1)*1.1*e,r.speed*=.94),o.x=Dt(m,-200,200),o.z=Dt(p,-200,200),o.y=0,r.group.rotation.y=r.heading,r.group.rotation.z=0,r.group.rotation.x=0,r.vx=g*r.speed,r.vz=v*r.speed;const x=r.group.userData.barMats;if(x){const M=Math.floor(this.time*7+a)%2;x.r.color.setHex(M?"#ff2244":"#3a0a12"),x.b.color.setHex(M?"#10204a":"#2a7bff")}if(r.sirenT=(r.sirenT||0)-e,r.sirenT<=0&&h<80&&(r.sirenT=2.6+Math.random()*1.4,this.audio.siren()),r.attackCd=(r.attackCd||0)-e,h<5.2&&Math.abs(n.y-o.y)<3&&r.attackCd<=0){r.attackCd=1.2;const M=this.mode==="car"?7:5;this.mode==="car"&&this.playerCar?(this.cam.shake+=.35,this.audio.crash(),this.effects.burst(new D((n.x+o.x)/2,.9,(n.z+o.z)/2),"#ffe2a8",8,5,{life:.35,grav:-4,up:1.4}),this.hurtHero(M,o)):this.hurtHero(M,o)}}},t.updateSideCrime=function(e){this.side||(this.side={active:!1,timer:14,data:{},cooldown:10});const n=this.side,i=this.mission;if(!n.active){if(n.cooldown=Math.max(0,(n.cooldown??10)-e),n.cooldown>0||!(i.phase==="travel"||i.phase==="free")||this.mode!=="hero"||!this.hero.onGround)return;const a=this.getPlayerPos();let r=0,o=0,l=0;do{const c=Lt.ROADS[Math.floor(Math.random()*Lt.ROADS.length)],h=Lt.ROADS[Math.floor(Math.random()*Lt.ROADS.length)];r=c+2.5,o=h+2.5,l++}while((Math.hypot(r-a.x,o-a.z)<42||Math.hypot(r-a.x,o-a.z)>105)&&l<40);n.active=!0,n.timer=26,n.data={total:0,enemies:[],x:r,z:o},i.mainPhase=i.phase,i.mainTarget=i.target.clone(),i.mainLabel=i.label,i.phase="side",i.target=new D(r,0,o),i.label="STREET CRIME",this.setSideMarker(r,0,o,"STREET CRIME"),this.showBanner("VICE CITY CRIME WATCH","STREET CRIME","MUGGING IN PROGRESS — GET THERE FAST",2800),this.audio.tone?.("triangle",880,660,.2,.16),this.updateObjectiveHUD();return}if(i.phase==="side"){n.timer-=e;const a=this.getPlayerPos();if(Math.hypot(a.x-n.data.x,a.z-n.data.z)<6.5&&Math.abs(a.y)<4){i.phase="sideFight",n.timer=0;const o=[[-2.6,0],[2.2,1.8],[.4,-2.6]],l=3;for(let c=0;c<l;c++){const h=this.spawnEnemy(n.data.x+o[c][0],0,n.data.z+o[c][1],{kind:"thug"});n.data.enemies.push(h)}n.data.total=l,n.data.startX=n.data.x,n.data.startZ=n.data.z,this.sideMarker.position.set(n.data.x,0,n.data.z),this.toast("TAKE DOWN THE CREW!","cyan",1800),this.updateObjectiveHUD()}else n.timer<=0&&this.endSideCrime(!1)}else if(i.phase==="sideFight"){const a=(n.data.enemies||[]).filter(r=>r.alive).length;Math.max(1,n.data.total||1),this.sideMarker.position.set(n.data.startX??n.data.x,0,n.data.startZ??n.data.z),i.target.set(n.data.startX??n.data.x,0,n.data.startZ??n.data.z),this.updateObjectiveHUD(),a===0&&this.endSideCrime(!0)}},t.endSideCrime=function(e){const n=this.side,i=this.mission,a=n.data.startX??n.data.x??0,r=n.data.startZ??n.data.z??0;for(const o of n.data.enemies||[])o.alive&&(o.alive=!1,o.deadT=2.2,o.bar.visible=!1,o.group.visible=!1);e?(this.addCash(250),this.audio.cash(),this.toast("STREET CRIME STOPPED · +$250","cyan",2600),this.floatText(new D(a,2.4,r),"+$250","cyan")):this.toast("STREET CRIME GOT AWAY","",2e3),n.active=!1,n.cooldown=e?38:22,n.data={},this.hideSideMarker(),i.phase=i.mainPhase||"travel",i.mainLabel&&(i.label=i.mainLabel),i.mainTarget&&i.target.copy(i.mainTarget),i.mainPhase=null,i.mainTarget=null,i.mainLabel=null,this.updateObjectiveHUD()}}W0(xo);H0(xo);function ql(){const s=document.getElementById("scene"),t=document.getElementById("loader");try{const e=new xo(s);window.__VICE_GAME__=e,requestAnimationFrame(()=>requestAnimationFrame(()=>{t?.classList.add("gone"),setTimeout(()=>t?.remove(),700)}))}catch(e){console.error("Failed to start VICE//WEB",e);const n=t?.querySelector(".loader-sub");throw n&&(n.textContent="FAILED TO START — CHECK CONSOLE"),e}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ql):ql();
