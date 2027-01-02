function Hu(){let r=[];function t(n,i,s,o,a,l,c=0){r.push({x:n,y:i,z:s,a:o/2,b:l/2,c:a/2,co:Math.cos(c),si:Math.sin(c)})}function e(n,i,s=.11,o=.34){let a=i.x-n.x,l=i.y-n.y,c=i.z-n.z;for(let h of r){let x=function(M,L,A){if(Math.abs(M)>=A&&(y=!1),M*L>0&&Math.abs(M)>A-.045&&(m=!0),Math.abs(L)<1e-9)return Math.abs(M)<A;let R=(-A-M)/L,E=(A-M)/L;return p=Math.max(p,Math.min(R,E)),g=Math.min(g,Math.max(R,E)),p<g};if(Math.min(n.y,i.y)>=h.y+h.b-.002||Math.max(n.y,i.y)+o<=h.y-h.b)continue;let f=n.x-h.x,u=n.z-h.z,p=0,g=1,y=!0,m=!1;if(x(n.y-h.y+o/2+.001,l,h.b+o/2-.001)&&x(f*h.co-u*h.si,a*h.co-c*h.si,h.a+s)&&x(f*h.si+u*h.co,a*h.si+c*h.co,h.c+s)&&!(y&&m))return!1}return!0}return{agregar:t,pasa:e}}var Md=0,th=1,bd=2;var uo=1,Sd=2,Er=3,Ss=0,Xn=1,Nn=2,Ws=0,Tr=1,eh=2,nh=3,ih=4,wd=5;var qs=100,Ad=101,Ed=102,Td=103,Cd=104,Rd=200,Id=201,Pd=202,Ld=203,sh=204,rh=205,Nd=206,Fd=207,Dd=208,Ud=209,Bd=210,Od=211,zd=212,Vd=213,kd=214,va=0,_a=1,ya=2,gr=3,Ma=4,ba=5,Sa=6,wa=7,oh=0,Gd=1,Hd=2,mi=0,ah=1,lh=2,ch=3,hh=4,uh=5,dh=6,fh=7;var ph=300,ss=301,ws=302,fo=303,po=304,xr=1e3,Ni=1001,Aa=1002,Xe=1003,Ya=1004;var mh=1005;var vn=1006,Wd=1007;var Ai=1008;var oi=1009,gh=1010,xh=1011,Cr=1012,ja=1013,ai=1014,li=1015,Ei=1016,Za=1017,$a=1018,Xs=1020,vh=35902,_h=35899,yh=1021,Mh=1022,Ti=1023,Di=1026,zi=1027,Ja=1028,Ka=1029,As=1030,Qa=1031;var tl=1033,mo=33776,go=33777,xo=33778,vo=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,ll=37488,cl=37489,_o=37490,hl=37491,ul=37808,dl=37809,fl=37810,pl=37811,ml=37812,gl=37813,xl=37814,vl=37815,_l=37816,yl=37817,Ml=37818,bl=37819,Sl=37820,wl=37821,Al=36492,El=36494,Tl=36495,Cl=36283,Rl=36284,yo=36285,Il=36286;var jr=2300,Ea=2301,ma=2302,Yc=2303,jc=2400,Zc=2401,$c=2402;var qd=3200;var bh=0,Xd=1,rs="",Hn="srgb",Zr="srgb-linear",$r="linear",Ue="srgb";var ga=7680;var Yd=519,jd=512,Zd=513,$d=514,Sh=515,Jd=516,Kd=517,wh=518,Ah=519,Qd=35044,Rr=35048;var Eh="300 es",di=2e3,Jr=2001;function Wp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var qp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qp.Float16Array=Float16Array);function Xp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function vr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function tf(){let r=vr("canvas");return r.style.display="block",r}var Wu={},_r=null;function Th(...r){let t="THREE."+r.shift();_r?_r("log",t,...r):console.log(t,...r)}function ef(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ne(...r){r=ef(r);let t="THREE."+r.shift();if(_r)_r("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function te(...r){r=ef(r);let t="THREE."+r.shift();if(_r)_r("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Fi(...r){let t=r.join(" ");t in Wu||(Wu[t]=!0,ne(...r))}function nf(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var sf={[va]:va,[ya]:Sa,[Ma]:Ma,[gr]:ba,[_a]:_a,[Sa]:ya,[wa]:wa,[ba]:gr},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,Ta=180/Math.PI;function Mo(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[r&255]+Un[r>>8&255]+Un[r>>16&255]+Un[r>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function ve(r,t,e){return Math.max(t,Math.min(e,r))}function Yp(r,t){return(r%t+t)%t}function bc(r,t,e){return(1-e)*r+e*t}function Pl(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Ch(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jp(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Zp(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var de=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=s[o+0],p=s[o+1],g=s[o+2],y=s[o+3];if(f!==y||l!==u||c!==p||h!==g){let m=l*u+c*p+h*g+f*y;m<0&&(u=-u,p=-p,g=-g,y=-y,m=-m);let x=1-a;if(m<.9995){let M=Math.acos(m),L=Math.sin(M);x=Math.sin(x*M)/L,a=Math.sin(a*M)/L,l=l*x+u*a,c=c*x+p*a,h=h*x+g*a,f=f*x+y*a}else{l=l*x+u*a,c=c*x+p*a,h=h*x+g*a,f=f*x+y*a;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=s[o],u=s[o+1],p=s[o+2],g=s[o+3];return t[e]=a*g+h*f+l*p-c*u,t[e+1]=l*g+h*u+c*f-a*p,t[e+2]=c*g+h*p+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(s/2),u=l(n/2),p=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-i)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(s-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),f=2*(s*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-s*f,this.z=i+l*f+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sc.copy(this).projectOnVector(t),this.sub(Sc)}reflect(t){return this.sub(Sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new J,qu=new en,oe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],y=i[0],m=i[3],x=i[6],M=i[1],L=i[4],A=i[7],R=i[2],E=i[5],v=i[8];return s[0]=o*y+a*M+l*R,s[3]=o*m+a*L+l*E,s[6]=o*x+a*A+l*v,s[1]=c*y+h*M+f*R,s[4]=c*m+h*L+f*E,s[7]=c*x+h*A+f*v,s[2]=u*y+p*M+g*R,s[5]=u*m+p*L+g*E,s[8]=u*x+p*A+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*s,p=c*s-o*l,g=e*f+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(i*c-h*n)*y,t[2]=(a*n-i*o)*y,t[3]=u*y,t[4]=(h*e-i*l)*y,t[5]=(i*s-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wc.makeScale(t,e)),this}rotate(t){return Fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wc.makeRotation(-t)),this}translate(t,e){return Fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wc=new oe,Xu=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $p(){let r={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ue&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(i.r=mr(i.r),i.g=mr(i.g),i.b=mr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===rs?$r:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Zr]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:Xu,fromXYZ:Yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:Xu,fromXYZ:Yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),r}var we=$p();function ts(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function mr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var tr,Ca=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{tr===void 0&&(tr=vr("canvas")),tr.width=t.width,tr.height=t.height;let i=tr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ts(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ts(e[n]/255)*255):e[n]=ts(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jp=0,yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Mo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ac(i[o].image)):s.push(Ac(i[o]))}else s=Ac(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Ac(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ca.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var Kp=0,Ec=new J,On=class r extends Ui{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Ni,i=Ni,s=vn,o=Ai,a=Ti,l=oi,c=r.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Mo(),this.name="",this.source=new yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xr:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xr:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=ph;On.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],y=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(c+1)/2,A=(p+1)/2,R=(x+1)/2,E=(h+u)/4,v=(f+y)/4,C=(g+m)/4;return L>A&&L>R?L<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(L),i=E/n,s=v/n):A>R?A<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(A),n=E/i,s=C/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=v/s,i=C/s),this.set(n,i,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ra=class extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new On({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new yr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Kr=class extends On{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends On{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ee=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,o,a,l,c,h,f,u,p,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,f,u,p,g,y,m)}set(t,e,n,i,s,o,a,l,c,h,f,u,p,g,y,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=s,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=p,x[7]=g,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/er.setFromMatrixColumn(t,0).length(),s=1/er.setFromMatrixColumn(t,1).length(),o=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=o*h,p=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,g=c*h,y=c*f;e[0]=u+y*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,g=c*h,y=c*f;e[0]=u-y*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,g=a*h,y=a*f;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-u*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*l,p=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qp,t,tm)}lookAt(t,e,n){let i=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),fs.crossVectors(n,ei),fs.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),fs.crossVectors(n,ei)),fs.normalize(),Ho.crossVectors(ei,fs),i[0]=fs.x,i[4]=Ho.x,i[8]=ei.x,i[1]=fs.y,i[5]=Ho.y,i[9]=ei.y,i[2]=fs.z,i[6]=Ho.z,i[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],y=n[6],m=n[10],x=n[14],M=n[3],L=n[7],A=n[11],R=n[15],E=i[0],v=i[4],C=i[8],d=i[12],U=i[1],X=i[5],K=i[9],D=i[13],F=i[2],W=i[6],O=i[10],k=i[14],nt=i[3],$=i[7],ct=i[11],Mt=i[15];return s[0]=o*E+a*U+l*F+c*nt,s[4]=o*v+a*X+l*W+c*$,s[8]=o*C+a*K+l*O+c*ct,s[12]=o*d+a*D+l*k+c*Mt,s[1]=h*E+f*U+u*F+p*nt,s[5]=h*v+f*X+u*W+p*$,s[9]=h*C+f*K+u*O+p*ct,s[13]=h*d+f*D+u*k+p*Mt,s[2]=g*E+y*U+m*F+x*nt,s[6]=g*v+y*X+m*W+x*$,s[10]=g*C+y*K+m*O+x*ct,s[14]=g*d+y*D+m*k+x*Mt,s[3]=M*E+L*U+A*F+R*nt,s[7]=M*v+L*X+A*W+R*$,s[11]=M*C+L*K+A*O+R*ct,s[15]=M*d+L*D+A*k+R*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],y=t[7],m=t[11],x=t[15],M=l*p-c*u,L=a*p-c*f,A=a*u-l*f,R=o*p-c*h,E=o*u-l*h,v=o*f-a*h;return e*(y*M-m*L+x*A)-n*(g*M-m*R+x*E)+i*(g*L-y*R+x*v)-s*(g*A-y*E+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(s*h-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],y=t[13],m=t[14],x=t[15],M=e*a-n*o,L=e*l-i*o,A=e*c-s*o,R=n*l-i*a,E=n*c-s*a,v=i*c-s*l,C=h*y-f*g,d=h*m-u*g,U=h*x-p*g,X=f*m-u*y,K=f*x-p*y,D=u*x-p*m,F=M*D-L*K+A*X+R*U-E*d+v*C;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/F;return t[0]=(a*D-l*K+c*X)*W,t[1]=(i*K-n*D-s*X)*W,t[2]=(y*v-m*E+x*R)*W,t[3]=(u*E-f*v-p*R)*W,t[4]=(l*U-o*D-c*d)*W,t[5]=(e*D-i*U+s*d)*W,t[6]=(m*A-g*v-x*L)*W,t[7]=(h*v-u*A+p*L)*W,t[8]=(o*K-a*U+c*C)*W,t[9]=(n*U-e*K-s*C)*W,t[10]=(g*E-y*A+x*M)*W,t[11]=(f*A-h*E-p*M)*W,t[12]=(a*d-o*X-l*C)*W,t[13]=(e*X-n*d+i*C)*W,t[14]=(y*L-g*R-m*M)*W,t[15]=(h*R-f*L+u*M)*W,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,f=a+a,u=s*c,p=s*h,g=s*f,y=o*h,m=o*f,x=a*f,M=l*c,L=l*h,A=l*f,R=n.x,E=n.y,v=n.z;return i[0]=(1-(y+x))*R,i[1]=(p+A)*R,i[2]=(g-L)*R,i[3]=0,i[4]=(p-A)*E,i[5]=(1-(u+x))*E,i[6]=(m+M)*E,i[7]=0,i[8]=(g+L)*v,i[9]=(m-M)*v,i[10]=(1-(u+y))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=er.set(i[0],i[1],i[2]).length(),a=er.set(i[4],i[5],i[6]).length(),l=er.set(i[8],i[9],i[10]).length();s<0&&(o=-o),_i.copy(this);let c=1/o,h=1/a,f=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=f,_i.elements[9]*=f,_i.elements[10]*=f,e.setFromRotationMatrix(_i),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=di,l=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(n-i),u=(e+t)/(e-t),p=(n+i)/(n-i),g,y;if(l)g=s/(o-s),y=o*s/(o-s);else if(a===di)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Jr)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=di,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),p=-(n+i)/(n-i),g,y;if(l)g=1/(o-s),y=o/(o-s);else if(a===di)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===Jr)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},er=new J,_i=new Ee,Qp=new J(0,0,0),tm=new J(1,1,1),fs=new J,Ho=new J,ei=new J,ju=new Ee,Zu=new en,ii=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ju,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},em=0,$u=new J,nr=new en,Zi=new Ee,Wo=new J,Gr=new J,nm=new J,im=new en,Ju=new J(1,0,0),Ku=new J(0,1,0),Qu=new J(0,0,1),td={type:"added"},sm={type:"removed"},ir={type:"childadded",child:null},Tc={type:"childremoved",child:null},Cc=!0,Rc=!0,Bi=class r extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new J,e=new ii,n=new en,i=new J(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new oe}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Cc,this.matrixWorldAutoUpdate=Rc,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Ju,t)}rotateY(t){return this.rotateOnAxis(Ku,t)}rotateZ(t){return this.rotateOnAxis(Qu,t)}translateOnAxis(t,e){return $u.copy(t).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ju,t)}translateY(t){return this.translateOnAxis(Ku,t)}translateZ(t){return this.translateOnAxis(Qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wo.copy(t):Wo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Gr,Wo,this.up):Zi.lookAt(Wo,Gr,this.up),this.quaternion.setFromRotationMatrix(Zi),i&&(Zi.extractRotation(i.matrixWorld),nr.setFromRotationMatrix(Zi),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),ir.child=t,this.dispatchEvent(ir),ir.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sm),Tc.child=t,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,nm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,im,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc=t}};Bi.DEFAULT_UP=new J(0,1,0);var fi=class extends Bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},rm={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),x=this._getHandJoint(c,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function Ic(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=we.workingColorSpace){if(t=Yp(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Ic(o,s,t+1/3),this.g=Ic(o,s,t),this.b=Ic(o,s,t-1/3)}return we.colorSpaceToWorking(this,i),this}setStyle(t,e=Hn){function n(s){s!==void 0&&parseFloat(s)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){let n=rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return we.workingToColorSpace(Bn.copy(this),t),Math.round(ve(Bn.r*255,0,255))*65536+Math.round(ve(Bn.g*255,0,255))*256+Math.round(ve(Bn.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Bn.copy(this),e);let n=Bn.r,i=Bn.g,s=Bn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=Hn){we.workingToColorSpace(Bn.copy(this),t);let e=Bn.r,n=Bn.g,i=Bn.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(Fs),yi.s===0&&(yi.h=Fs.h),Fs.s===0&&(Fs.h=yi.h);let n=bc(yi.h,Fs.h,e),i=bc(yi.s,Fs.s,e),s=bc(yi.l,Fs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Pe;Pe.NAMES=rf;var xs=class extends Bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mi=new J,$i=new J,Pc=new J,Ji=new J,sr=new J,rr=new J,ed=new J,Lc=new J,Nc=new J,Fc=new J,Dc=new Ie,Uc=new Ie,Bc=new Ie,Qr=class r{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Mi.subVectors(t,e),i.cross(Mi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Mi.subVectors(i,e),$i.subVectors(n,e),Pc.subVectors(t,e);let o=Mi.dot(Mi),a=Mi.dot($i),l=Mi.dot(Pc),c=$i.dot($i),h=$i.dot(Pc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Dc.setScalar(0),Uc.setScalar(0),Bc.setScalar(0),Dc.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,n),Bc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Dc,s.x),o.addScaledVector(Uc,s.y),o.addScaledVector(Bc,s.z),o}static isFrontFacing(t,e,n,i){return Mi.subVectors(n,e),$i.subVectors(t,e),Mi.cross($i).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Mi.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;sr.subVectors(i,n),rr.subVectors(s,n),Lc.subVectors(t,n);let l=sr.dot(Lc),c=rr.dot(Lc);if(l<=0&&c<=0)return e.copy(n);Nc.subVectors(t,i);let h=sr.dot(Nc),f=rr.dot(Nc);if(h>=0&&f<=h)return e.copy(i);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(sr,o);Fc.subVectors(t,s);let p=sr.dot(Fc),g=rr.dot(Fc);if(g>=0&&p<=g)return e.copy(s);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(rr,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return ed.subVectors(s,i),a=(f-h)/(f-h+(p-g)),e.copy(i).addScaledVector(ed,a);let x=1/(m+y+u);return o=y*x,a=u*x,e.copy(n).addScaledVector(sr,o).addScaledVector(rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bi):bi.fromBufferAttribute(s,o),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(t.matrixWorld),this.union(qo)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Hr),Xo.subVectors(this.max,Hr),or.subVectors(t.a,Hr),ar.subVectors(t.b,Hr),lr.subVectors(t.c,Hr),!Oc(om,or,ar,lr,Xo)))return!1;ps.subVectors(ar,or),ms.subVectors(lr,ar),Ds.subVectors(or,lr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Ds.z,Ds.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Ds.z,0,-Ds.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Ds.y,Ds.x,0];return Oc(e,or,ar,lr,Xo)?(Yo.crossVectors(ps,ms),e=[Yo.x,Yo.y,Yo.z],Oc(e,or,ar,lr,Xo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ki=[new J,new J,new J,new J,new J,new J,new J,new J],bi=new J,qo=new Oi,or=new J,ar=new J,lr=new J,ps=new J,ms=new J,Ds=new J,Hr=new J,Xo=new J,Yo=new J,Us=new J,om=[1,0,0,0,1,0,0,0,1];function Oc(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Us.fromArray(r,s);let a=i.x*Math.abs(Us.x)+i.y*Math.abs(Us.y)+i.z*Math.abs(Us.z),l=t.dot(Us),c=e.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var gn=new J,jo=new de,am=0,xn=class extends Ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:am++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qd,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?Ch(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zp(t,this.array)}};var to=class extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var eo=class extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qn=class extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},lm=new Oi,Wr=new J,zc=new J,vs=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lm.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Wr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(zc)),this.expandByPoint(Wr.copy(t.center).sub(zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cm=0,ui=new Ee,Vc=new Bi,cr=new J,ni=new Oi,qr=new Oi,Pi=new J,Zo=new J,$o=new J,si=class r extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wp(t)?eo:to)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new oe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,n){return ui.makeTranslation(t,e,n),this.applyMatrix4(ui),this}scale(t,e,n){return ui.makeScale(t,e,n),this.applyMatrix4(ui),this}lookAt(t){return Vc.lookAt(t),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qn(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(Zo.addVectors(this.boundingBox.min,ni.min),$o.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Zo),this.boundingBox.expandByPoint($o)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(Zo.addVectors(ni.min,qr.min),$o.addVectors(ni.max,qr.max),ni.expandByPoint(Zo),ni.expandByPoint($o)):(ni.expandByPoint(qr.min),ni.expandByPoint(qr.max))}ni.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Pi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Pi));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pi.fromBufferAttribute(a,c),l&&(cr.fromBufferAttribute(t,c),Pi.add(cr)),i=Math.max(i,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let d=0;d<n.count;d++)a[d]=new J,l[d]=new J;let h=new J,f=new J,u=new J,p=new de,g=new de,y=new de,m=new J,x=new J;function M(d,U,X){c[d]=c[U]=c[X]=1,h.fromBufferAttribute(n,d),f.fromBufferAttribute(n,U),u.fromBufferAttribute(n,X),p.fromBufferAttribute(s,d),g.fromBufferAttribute(s,U),y.fromBufferAttribute(s,X),f.sub(h),u.sub(h),g.sub(p),y.sub(p);let K=1/(g.x*y.y-y.x*g.y);isFinite(K)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(K),x.copy(u).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(K),a[d].add(m),a[U].add(m),a[X].add(m),l[d].add(x),l[U].add(x),l[X].add(x))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let d=0,U=L.length;d<U;++d){let X=L[d],K=X.start,D=X.count;for(let F=K,W=Math.min(t.count,K+D);F<W;F+=3)M(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let A=new J,R=new J,E=new J,v=new J;function C(d){E.fromBufferAttribute(i,d),v.copy(E);let U=a[d];A.copy(U),A.sub(E.multiplyScalar(E.dot(U))).normalize(),A.lengthSq()===0&&(Math.abs(v.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(v,A).normalize()),R.crossVectors(v,U);let K=R.dot(l[d])<0?-1:1;o.setXYZW(d,A.x,A.y,A.z,K)}for(let d=0,U=n.count;d<U;++d)c[d]&&C(d);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new J,s=new J,o=new J,a=new J,l=new J,c=new J,h=new J,f=new J;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let x=0;x<h;x++)u[g++]=c[p++]}return new xn(u,h,f)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kc=new J,hm=new J,um=new oe,Si=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=kc.subVectors(n,e).cross(hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(kc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||um.getNormalMatrix(t),i=this.coplanarPoint(kc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},dm=0,zs=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Mo(),this.name="",this.type="Material",this.blending=Tr,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Qi=new J,Gc=new J,Jo=new J,Ko=new J,no=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Gc.copy(t).add(e).multiplyScalar(.5),Jo.copy(e).sub(t).normalize(),Ko.copy(this.origin).sub(Gc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Jo),a=Ko.dot(this.direction),l=-Ko.dot(Jo),c=Ko.lengthSq(),h=Math.abs(1-o*o),f,u,p,g;if(h>0)if(f=o*l-a,u=o*a-l,g=s*h,f>=0)if(u>=-g)if(u<=g){let y=1/h;f*=y,u*=y,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Gc).addScaledVector(Jo,u),p}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),i=Qi.dot(Qi)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,g=e.x-o.x,y=e.y-o.y,m=e.z-o.z,x=n.x-o.x,M=n.y-o.y,L=n.z-o.z,A=Math.abs(l),R=Math.abs(c),E=Math.abs(h),v,C,d,U,X,K,D,F,W,O,k,nt;if(A>=R&&A>=E?(d=l,K=f,W=g,nt=x,l>=0?(v=c,C=h,U=u,X=p,D=y,F=m,O=M,k=L):(v=h,C=c,U=p,X=u,D=m,F=y,O=L,k=M)):R>=E?(d=c,K=u,W=y,nt=M,c>=0?(v=h,C=l,U=p,X=f,D=m,F=g,O=L,k=x):(v=l,C=h,U=f,X=p,D=g,F=m,O=x,k=L)):(d=h,K=p,W=m,nt=L,h>=0?(v=l,C=c,U=f,X=u,D=g,F=y,O=x,k=M):(v=c,C=l,U=u,X=f,D=y,F=g,O=M,k=x)),d===0)return null;let $=v/d,ct=C/d,Mt=1/d,gt=U-$*K,ee=X-ct*K,ht=D-$*W,Rt=F-ct*W,Bt=O-$*nt,Vt=k-ct*nt,At=Bt*Rt-Vt*ht,ie=gt*Vt-ee*Bt,We=ht*ee-Rt*gt;if(i){if(At<0||ie<0||We<0)return null}else if((At<0||ie<0||We<0)&&(At>0||ie>0||We>0))return null;let Dt=At+ie+We;if(Dt===0)return null;let ce=Mt*(At*K+ie*W+We*nt);return(Dt>0?ce<0:ce>0)?null:this.at(ce/Dt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},es=class extends zs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nd=new Ee,Bs=new no,Qo=new vs,id=new J,ta=new J,ea=new J,na=new J,sd=new J,rd=new J,od=new J,ia=new de,sa=new de,ra=new de,Hc=new Ie,oa=new Ie,ad=new J,aa=new J,nn=class extends Bi{constructor(t=new si,e=new es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){oa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Hc.fromBufferAttribute(o[c],e),a?oa.addScaledVector(Hc,f):oa.addScaledVector(Hc.sub(n),f))}n.add(oa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Bs.copy(t.ray).recast(t.near),!(Qo.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Qo,id)===null||Bs.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(nd.copy(s).invert(),Bs.copy(t.ray).applyMatrix4(nd),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],x=o[m.materialIndex],M=Math.max(m.start,p.start),L=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let A=M,R=L;A<R;A+=3){let E=a.getX(A),v=a.getX(A+1),C=a.getX(A+2);i=la(this,x,t,n,c,h,f,E,v,C),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,x=y;m<x;m+=3){let M=a.getX(m),L=a.getX(m+1),A=a.getX(m+2);i=la(this,o,t,n,c,h,f,M,L,A),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],x=o[m.materialIndex],M=Math.max(m.start,p.start),L=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let A=M,R=L;A<R;A+=3){let E=A,v=A+1,C=A+2;i=la(this,x,t,n,c,h,f,E,v,C),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,x=y;m<x;m+=3){let M=m,L=m+1,A=m+2;i=la(this,o,t,n,c,h,f,M,L,A),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function fm(r,t,e,n,i,s,o,a){let l;if(t.side===Xn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Ss,a),l===null)return null;aa.copy(a),aa.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:r}}function la(r,t,e,n,i,s,o,a,l,c){r.getVertexAttribute("position",a,ta),r.getVertexAttribute("position",l,ea),r.getVertexAttribute("position",c,na);let h=fm(r,t,e,n,ta,ea,na,ad);if(h){let f=new J;Qr.getBarycoord(ad,ta,ea,na,f),i&&(r.getVertexAttribute("uv",a,ia),r.getVertexAttribute("uv",l,sa),r.getVertexAttribute("uv",c,ra),h.uv=new de().addScaledVector(ia,f.x).addScaledVector(sa,f.y).addScaledVector(ra,f.z)),s&&(r.getVertexAttribute("uv1",a,ia),r.getVertexAttribute("uv1",l,sa),r.getVertexAttribute("uv1",c,ra),h.uv1=new de().addScaledVector(ia,f.x).addScaledVector(sa,f.y).addScaledVector(ra,f.z)),o&&(r.getVertexAttribute("normal",a,sd),r.getVertexAttribute("normal",l,rd),r.getVertexAttribute("normal",c,od),h.normal=new J().addScaledVector(sd,f.x).addScaledVector(rd,f.y).addScaledVector(od,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new J,materialIndex:0};Qr.getNormal(ta,ea,na,u.normal),h.face=u,h.barycoord=f}return h}var ns=class extends On{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Xe,h=Xe,f,u){super(null,o,a,l,c,h,i,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class extends xn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hr=new Ee,ld=new Ee,ca=[],cd=new Oi,pm=new Ee,Xr=new nn,Yr=new vs,ks=class extends nn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,pm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),cd.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),Yr.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),t.ray.intersectsSphere(Yr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,hr),ld.multiplyMatrices(n,hr),Xr.matrixWorld=ld,Xr.raycast(t,ca);for(let o=0,a=ca.length;o<a;o++){let l=ca[o];l.instanceId=s,l.object=this,e.push(l)}ca.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ns(new Float32Array(i*this.count),i,this.count,Ja,li));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Os=new vs,mm=new de(.5,.5),ha=new J,Gs=class{constructor(t=new Si,e=new Si,n=new Si,i=new Si,s=new Si,o=new Si){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],p=s[7],g=s[8],y=s[9],m=s[10],x=s[11],M=s[12],L=s[13],A=s[14],R=s[15];if(i[0].setComponents(c-o,p-h,x-g,R-M).normalize(),i[1].setComponents(c+o,p+h,x+g,R+M).normalize(),i[2].setComponents(c+a,p+f,x+y,R+L).normalize(),i[3].setComponents(c-a,p-f,x-y,R-L).normalize(),n)i[4].setComponents(l,u,m,A).normalize(),i[5].setComponents(c-l,p-u,x-m,R-A).normalize();else if(i[4].setComponents(c-l,p-u,x-m,R-A).normalize(),e===di)i[5].setComponents(c+l,p+u,x+m,R+A).normalize();else if(e===Jr)i[5].setComponents(l,u,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=mm.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ha.x=i.normal.x>0?t.max.x:t.min.x,ha.y=i.normal.y>0?t.max.y:t.min.y,ha.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hd=new Ee,Pa=class r{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];hd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Gs),n[i].setFromProjectionMatrix(hd,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Gs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var io=class extends On{constructor(t=[],e=ss,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sr=class extends On{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends On{constructor(t,e,n=ai,i,s,o,a=Xe,l=Xe,c,h=Di,f=1){if(h!==Di&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},so=class extends wi{constructor(t,e=ai,n=ss,i,s,o=Xe,a=Xe,l,c=Di){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ro=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},is=class r extends si{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new qn(c,3)),this.setAttribute("normal",new qn(h,3)),this.setAttribute("uv",new qn(f,2));function g(y,m,x,M,L,A,R,E,v,C,d){let U=A/v,X=R/C,K=A/2,D=R/2,F=E/2,W=v+1,O=C+1,k=0,nt=0,$=new J;for(let ct=0;ct<O;ct++){let Mt=ct*X-D;for(let gt=0;gt<W;gt++){let ee=gt*U-K;$[y]=ee*M,$[m]=Mt*L,$[x]=F,c.push($.x,$.y,$.z),$[y]=0,$[m]=0,$[x]=E>0?1:-1,h.push($.x,$.y,$.z),f.push(gt/v),f.push(1-ct/C),k+=1}}for(let ct=0;ct<C;ct++)for(let Mt=0;Mt<v;Mt++){let gt=u+Mt+W*ct,ee=u+Mt+W*(ct+1),ht=u+(Mt+1)+W*(ct+1),Rt=u+(Mt+1)+W*ct;l.push(gt,ee,Rt),l.push(ee,ht,Rt),nt+=6}a.addGroup(p,nt,d),p+=nt,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var oo=class r extends si{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new J,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new qn(o,3)),this.setAttribute("normal",new qn(a,3)),this.setAttribute("uv",new qn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var La=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],u=n[i+1]-h,p=(o-h)/u;return(i+p)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new de:new J);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new J,i=[],s=[],o=[],a=new J,l=new Ee;for(let p=0;p<=t;p++){let g=p/t;i[p]=this.getTangentAt(g,new J)}s[0]=new J,o[0]=new J;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ve(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],s[p])}if(e===!0){let p=Math.acos(ve(s[0].dot(s[t]),-1,1));p/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Rh(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,i(o,a,u,p)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var ud=new J,dd=new J,Wc=new Rh,qc=new Rh,Xc=new Rh,_s=class extends La{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new J){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(dd.subVectors(i[0],i[1]).add(i[0]),c=dd);let f=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(ud.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ud),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Wc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,y,m),qc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,y,m),Xc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),qc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Xc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Wc.calc(l),qc.calc(l),Xc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new J().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var pi=class r extends si{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=t/a,u=e/l,p=[],g=[],y=[],m=[];for(let x=0;x<h;x++){let M=x*u-o;for(let L=0;L<c;L++){let A=L*f-s;g.push(A,-M,0),y.push(0,0,1),m.push(L/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let L=M+c*x,A=M+c*(x+1),R=M+1+c*(x+1),E=M+1+c*x;p.push(L,A,E),p.push(A,R,E)}this.setIndex(p),this.setAttribute("position",new qn(g,3)),this.setAttribute("normal",new qn(y,3)),this.setAttribute("uv",new qn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ys(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(fd(i))i.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(fd(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Vn(r){let t={};for(let e=0;e<r.length;e++){let n=Ys(r[e]);for(let i in n)t[i]=n[i]}return t}function fd(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function gm(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ih(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var of={clone:Ys,merge:Vn},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends zs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(i.value);break;case"v2":this.uniforms[n].value=new de().fromArray(i.value);break;case"v3":this.uniforms[n].value=new J().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(i.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Na=class extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Fa=class extends zs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Da=class extends zs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ur(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ua(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var ys=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends ys{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zc:s=t,a=2*e-n;break;case $c:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zc:o=t,l=2*n-e;break;case $c:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(i-e),y=g*g,m=y*g,x=-u*m+2*u*y-u*g,M=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,L=(-1-p)*m+(1.5+p)*y+.5*g,A=p*m-p*y;for(let R=0;R!==a;++R)s[R]=x*o[h+R]+M*o[c+R]+L*o[l+R]+A*o[f+R];return s}},Ba=class extends ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*f+o[l+u]*h;return s}},Oa=class extends ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},za=class extends ys{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(i-e),y=1-g;for(let m=0;m!==a;++m)s[m]=o[c+m]*y+o[l+m]*g;return s}let u=a*2,p=t-1;for(let g=0;g!==a;++g){let y=o[c+g],m=o[l+g],x=p*u+g*2,M=f[x],L=f[x+1],A=t*u+g*2,R=h[A],E=h[A+1],v=ym(n,e,M,R,i);s[g]=af(v,y,L,E,m)}return s}};function af(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function _m(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function ym(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=af(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=_m(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ri=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ur(e,this.TimeBufferType),this.values=ur(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ur(t.times,Array),values:ur(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ua(t.settings)&&(n.settings={inTangents:ur(t.settings.inTangents,Array),outTangents:ur(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ea:e=this.InterpolantFactoryMethodLinear;break;case ma:e=this.InterpolantFactoryMethodSmooth;break;case Yc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return ma;case this.InterpolantFactoryMethodBezier:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ua(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ua(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Xp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ma,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let y=e[f+g];if(y!==e[u+g]||y!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ua(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function pd(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function md(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Ea;var Ms=class extends ri{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=jr;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}};Va.prototype.ValueTypeName="color";var ka=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}};ka.prototype.ValueTypeName="number";var Ga=class extends ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)en.slerpFlat(s,0,o,c-a,o,c,l);return s}},ao=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends ri{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=jr;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}};Ha.prototype.ValueTypeName="vector";var xa={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(gd(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!gd(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function gd(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Wa=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lf=new Wa,wr=class{constructor(t){this.manager=t!==void 0?t:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=new WeakMap,qa=class extends wr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=xa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=dr.get(o);f===void 0&&(f=[],dr.set(o,f)),f.push({onLoad:e,onError:i})}return o}let a=vr("img");function l(){h(),e&&e(this);let f=dr.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}dr.delete(this),s.manager.itemEnd(t)}function c(f){h(),i&&i(f),xa.remove(`image:${t}`);let u=dr.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(f)}dr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),xa.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var lo=class extends wr{constructor(t){super(t)}load(t,e,n,i){let s=new On,o=new qa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}};var da=new J,fa=new en,Li=new J,co=class extends Bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(da,fa,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,fa,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(da,fa,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,fa,Li.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},gs=new J,xd=new de,vd=new de,Wn=class extends co{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,xd,vd),e.subVectors(vd,xd)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hs=class extends co{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var fr=-90,pr=1,Ar=class extends Bi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wn(fr,pr,t,e);i.layers=this.layers,this.add(i);let s=new Wn(fr,pr,t,e);s.layers=this.layers,this.add(s);let o=new Wn(fr,pr,t,e);o.layers=this.layers,this.add(o);let a=new Wn(fr,pr,t,e);a.layers=this.layers,this.add(a);let l=new Wn(fr,pr,t,e);l.layers=this.layers,this.add(l);let c=new Wn(fr,pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xa=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ph="\\[\\]\\.:\\/",Mm=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",bm="[^"+Ph.replace("\\.","")+"]",Sm=/((?:WC+[\/:])*)/.source.replace("WC",Lh),wm=/(WCOD+)?/.source.replace("WCOD",bm),Am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),Em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),Tm=new RegExp("^"+Sm+wm+Am+Em+"$"),Cm=["material","materials","bones","map"],pa=["__proto__","constructor","prototype"],Jc=class{constructor(t,e,n){let i=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mm,"")}static parseTrackName(t){let e=Tm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Cm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(pa.includes(n)||pa.includes(e.objectIndex)||pa.includes(i)||pa.includes(s)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=Jc;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QM=new Float32Array(1);var _d=new Ee,ho=class{constructor(t,e,n=0,i=1/0){this.ray=new no(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _d.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_d),this}intersectObject(t,e=!0,n=[]){return Kc(t,this,n,e),n.sort(yd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Kc(t[i],this,n,e);return n.sort(yd),n}};function yd(r,t){return r.distance-t.distance}function Kc(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)Kc(s[o],t,e,!0)}}var Qc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};function Nh(r,t,e,n){let i=Rm(n);switch(e){case yh:return r*t;case Ja:return r*t/i.components*i.byteLength;case Ka:return r*t/i.components*i.byteLength;case As:return r*t*2/i.components*i.byteLength;case Qa:return r*t*2/i.components*i.byteLength;case Mh:return r*t*3/i.components*i.byteLength;case Ti:return r*t*4/i.components*i.byteLength;case tl:return r*t*4/i.components*i.byteLength;case mo:case go:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case xo:case vo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(r,16)*Math.max(t,8)/4;case el:case il:return Math.max(r,8)*Math.max(t,8)/2;case rl:case ol:case ll:case cl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case al:case _o:case hl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case yl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Al:case El:case Tl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Cl:case Rl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case yo:case Il:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rm(r){switch(r){case oi:case gh:return{byteLength:1,components:1};case Cr:case xh:case Ei:return{byteLength:2,components:1};case Za:case $a:return{byteLength:2,components:4};case ai:case ja:case li:return{byteLength:4,components:1};case vh:case _h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function If(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Pm(r){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=r.createBuffer();r.bindBuffer(c,p),r.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=r.HALF_FLOAT;else if(h instanceof Uint16Array)g=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=r.SHORT;else if(h instanceof Uint32Array)g=r.UNSIGNED_INT;else if(h instanceof Int32Array)g=r.INT;else if(h instanceof Int8Array)g=r.BYTE;else if(h instanceof Uint8Array)g=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,f);else{u.sort(i);let p=0;for(let g=1;g<u.length;g++){let y=u[p],m=u[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,u[p]=m)}u.length=p+1;for(let g=0,y=u.length;g<y;g++){let m=u[g];r.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:o,update:a}}var Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Xm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,ng=`vec3 transformedNormal = objectNormal;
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
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sg=`#ifdef USE_ANISOTROPY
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Rg=`uniform sampler2D dfgLUT;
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
}`,Ig=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,x0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,_0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform float backgroundBlurriness;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`#include <common>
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
}`,O0=`#if DEPTH_PACKING == 3200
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
}`,z0=`#define DISTANCE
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
}`,V0=`#define DISTANCE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,X0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,j0=`#define LAMBERT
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
}`,Z0=`#define MATCAP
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
}`,$0=`#define MATCAP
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
}`,J0=`#define NORMAL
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
}`,K0=`#define NORMAL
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
}`,Q0=`#define PHONG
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
}`,tx=`#define PHONG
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
}`,ex=`#define STANDARD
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
}`,nx=`#define STANDARD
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
}`,ix=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,lx=`uniform vec3 color;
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
}`,cx=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Lm,alphahash_pars_fragment:Nm,alphamap_fragment:Fm,alphamap_pars_fragment:Dm,alphatest_fragment:Um,alphatest_pars_fragment:Bm,aomap_fragment:Om,aomap_pars_fragment:zm,batching_pars_vertex:Vm,batching_vertex:km,begin_vertex:Gm,beginnormal_vertex:Hm,bsdfs:Wm,iridescence_fragment:qm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:$m,color_fragment:Jm,color_pars_fragment:Km,color_pars_vertex:Qm,color_vertex:tg,common:eg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:og,colorspace_fragment:ag,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:hg,envmap_pars_fragment:ug,envmap_pars_vertex:dg,envmap_physical_pars_fragment:Sg,envmap_vertex:fg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:xg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:_g,lights_lambert_fragment:yg,lights_lambert_pars_fragment:Mg,lights_pars_begin:bg,lights_toon_fragment:wg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Eg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Rg,lights_fragment_begin:Ig,lights_fragment_maps:Pg,lights_fragment_end:Lg,lightprobes_pars_fragment:Ng,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Bg,map_fragment:Og,map_pars_fragment:zg,map_particle_fragment:Vg,map_particle_pars_fragment:kg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Wg,morphcolor_vertex:qg,morphnormal_vertex:Xg,morphtarget_pars_vertex:Yg,morphtarget_vertex:jg,normal_fragment_begin:Zg,normal_fragment_maps:$g,normal_pars_fragment:Jg,normal_pars_vertex:Kg,normal_vertex:Qg,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:o0,premultiplied_alpha_fragment:a0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:x0,skinning_pars_vertex:v0,skinning_vertex:_0,skinnormal_vertex:y0,specularmap_fragment:M0,specularmap_pars_fragment:b0,tonemapping_fragment:S0,tonemapping_pars_fragment:w0,transmission_fragment:A0,transmission_pars_fragment:E0,uv_pars_fragment:T0,uv_pars_vertex:C0,uv_vertex:R0,worldpos_vertex:I0,background_vert:P0,background_frag:L0,backgroundCube_vert:N0,backgroundCube_frag:F0,cube_vert:D0,cube_frag:U0,depth_vert:B0,depth_frag:O0,distance_vert:z0,distance_frag:V0,equirect_vert:k0,equirect_frag:G0,linedashed_vert:H0,linedashed_frag:W0,meshbasic_vert:q0,meshbasic_frag:X0,meshlambert_vert:Y0,meshlambert_frag:j0,meshmatcap_vert:Z0,meshmatcap_frag:$0,meshnormal_vert:J0,meshnormal_frag:K0,meshphong_vert:Q0,meshphong_frag:tx,meshphysical_vert:ex,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ox,shadow_vert:ax,shadow_frag:lx,sprite_vert:cx,sprite_frag:hx},wo=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new io(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new is(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:Ws});s.uniforms.tEquirect.value=e;let o=new nn(i,s),a=e.minFilter;return e.minFilter===Ai&&(e.minFilter=vn),new Ar(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Fl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new nn(new is(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ss||t.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dl(r,t,e){return new wo(r,{minFilter:Ai,generateMipmaps:t,type:Ei,colorSpace:Zr,depthBuffer:e})}function Pr(r,t,e){return new _n({name:r,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:Xn,blending:Ws,depthTest:!1,depthWrite:!1})}function cf(r){return Pr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hf(r){return Pr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ux=256,uf=256,dx=512,Uh=class{constructor(t){this._cubeMapGenerator=new Fl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Pl(6/s),16),ux),a=Math.min(2*o,uf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Dl(o,!1,!1),n.texture.minFilter=vn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=fx());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===ss||t.mapping===ws?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Pl(i),uf),dx);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dl(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function fx(){return Pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},ki={basic:{uniforms:Vn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Vn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Vn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Vn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Vn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Pe(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Vn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Vn([Ut.points,Ut.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Vn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Vn([Ut.common,Ut.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Vn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Vn([Ut.sprite,Ut.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:Vn([Ut.common,Ut.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:Vn([Ut.lights,Ut.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};ki.physical={uniforms:Vn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Ll={r:0,b:0,g:0},px=new Ee,Pf=new oe;Pf.set(-1,0,0,0,1,0,0,0,1);function mx(r,t,e,n,i,s){let o=new Pe(0),a=i===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,g=null;function y(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture){let v=E.mapping;(v===ss||v===ws||v===fo||v===po)&&R.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(R):E=t.get(E)}return E}function m(R){let E=R.background,v=p.get(R);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(R,v));let C=R.backgroundBlurriness;if(v.texture!==E||v.version!==E.pmremVersion||v.blurriness!==C){let d=E.image;if(!(d&&(E.isCubeTexture===!0?d.length===6&&d.includes(void 0)===!1:d.height>0)))return null;g===null&&(g=new Uh(r)),v.renderTarget=g.fromTexture(E,C,v.renderTarget),v.texture!==E&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),E.addEventListener("dispose",v.onTextureDispose),v.texture=E),v.version=E.pmremVersion,v.blurriness=C}return v.renderTarget.texture}function x(R){let E=!1,v=y(R);v===null?L(o,a):v&&v.isColor&&(L(v,1),E=!0);let C=r.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(R,E){let v=y(E);v&&v.isCubeTexture?(c===void 0&&(c=new nn(new is(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Ys(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,d,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pf),c.material.toneMapped=we.getTransfer(v.colorSpace)!==Ue,(h!==v||f!==v.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=r.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new nn(new pi(2,2),new _n({name:"BackgroundMaterial",uniforms:Ys(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=we.getTransfer(v.colorSpace)!==Ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=r.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function L(R,E){R.getRGB(Ll,Ih(r)),e.buffers.color.setClear(Ll.r,Ll.g,Ll.b,E,s)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(R,E=1){o.set(R),a=E,L(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,L(o,a)},render:x,addToRenderList:M,dispose:A}}function gx(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,o=!1;function a(X,K,D,F,W){let O=!1,k=f(X,F,D,K);s!==k&&(s=k,c(s.object)),O=p(X,F,D,W),O&&g(X,F,D,W),W!==null&&t.update(W,r.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,A(X,K,D,F),W!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return r.createVertexArray()}function c(X){return r.bindVertexArray(X)}function h(X){return r.deleteVertexArray(X)}function f(X,K,D,F){let W=F.wireframe===!0,O=n[K.id];O===void 0&&(O={},n[K.id]=O);let k=X.isInstancedMesh===!0?X.id:0,nt=O[k];nt===void 0&&(nt={},O[k]=nt);let $=nt[D.id];$===void 0&&($={},nt[D.id]=$);let ct=$[W];return ct===void 0&&(ct=u(l()),$[W]=ct),ct}function u(X){let K=[],D=[],F=[];for(let W=0;W<e;W++)K[W]=0,D[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:D,attributeDivisors:F,object:X,attributes:{},index:null}}function p(X,K,D,F){let W=s.attributes,O=K.attributes,k=0,nt=D.getAttributes();for(let $ in nt)if(nt[$].location>=0){let Mt=W[$],gt=O[$];if(gt===void 0&&($==="instanceMatrix"&&X.instanceMatrix&&(gt=X.instanceMatrix),$==="instanceColor"&&X.instanceColor&&(gt=X.instanceColor)),Mt===void 0||Mt.attribute!==gt||gt&&Mt.data!==gt.data)return!0;k++}return s.attributesNum!==k||s.index!==F}function g(X,K,D,F){let W={},O=K.attributes,k=0,nt=D.getAttributes();for(let $ in nt)if(nt[$].location>=0){let Mt=O[$];Mt===void 0&&($==="instanceMatrix"&&X.instanceMatrix&&(Mt=X.instanceMatrix),$==="instanceColor"&&X.instanceColor&&(Mt=X.instanceColor));let gt={};gt.attribute=Mt,Mt&&Mt.data&&(gt.data=Mt.data),W[$]=gt,k++}s.attributes=W,s.attributesNum=k,s.index=F}function y(){let X=s.newAttributes;for(let K=0,D=X.length;K<D;K++)X[K]=0}function m(X){x(X,0)}function x(X,K){let D=s.newAttributes,F=s.enabledAttributes,W=s.attributeDivisors;D[X]=1,F[X]===0&&(r.enableVertexAttribArray(X),F[X]=1),W[X]!==K&&(r.vertexAttribDivisor(X,K),W[X]=K)}function M(){let X=s.newAttributes,K=s.enabledAttributes;for(let D=0,F=K.length;D<F;D++)K[D]!==X[D]&&(r.disableVertexAttribArray(D),K[D]=0)}function L(X,K,D,F,W,O,k){k===!0?r.vertexAttribIPointer(X,K,D,W,O):r.vertexAttribPointer(X,K,D,F,W,O)}function A(X,K,D,F){y();let W=F.attributes,O=D.getAttributes(),k=K.defaultAttributeValues;for(let nt in O){let $=O[nt];if($.location>=0){let ct=W[nt];if(ct===void 0&&(nt==="instanceMatrix"&&X.instanceMatrix&&(ct=X.instanceMatrix),nt==="instanceColor"&&X.instanceColor&&(ct=X.instanceColor)),ct!==void 0){let Mt=ct.normalized,gt=ct.itemSize,ee=t.get(ct);if(ee===void 0)continue;let ht=ee.buffer,Rt=ee.type,Bt=ee.bytesPerElement,Vt=Rt===r.INT||Rt===r.UNSIGNED_INT||ct.gpuType===ja;if(ct.isInterleavedBufferAttribute){let At=ct.data,ie=At.isInterleavedBuffer===!0?At.stride:At.itemSize,We=ct.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Dt=0;Dt<$.locationSize;Dt++)x($.location+Dt,At.meshPerAttribute);X.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Dt=0;Dt<$.locationSize;Dt++)m($.location+Dt);r.bindBuffer(r.ARRAY_BUFFER,ht);for(let Dt=0;Dt<$.locationSize;Dt++)L($.location+Dt,gt/$.locationSize,Rt,Mt,ie*Bt,(We+gt/$.locationSize*Dt)*Bt,Vt)}else{if(ct.isInstancedBufferAttribute){for(let At=0;At<$.locationSize;At++)x($.location+At,ct.meshPerAttribute);X.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let At=0;At<$.locationSize;At++)m($.location+At);r.bindBuffer(r.ARRAY_BUFFER,ht);for(let At=0;At<$.locationSize;At++)L($.location+At,gt/$.locationSize,Rt,Mt,gt*Bt,gt/$.locationSize*At*Bt,Vt)}}else if(k!==void 0){let Mt=k[nt];if(Mt!==void 0)switch(Mt.length){case 2:r.vertexAttrib2fv($.location,Mt);break;case 3:r.vertexAttrib3fv($.location,Mt);break;case 4:r.vertexAttrib4fv($.location,Mt);break;default:r.vertexAttrib1fv($.location,Mt)}}}}M()}function R(){d();for(let X in n){let K=n[X];for(let D in K){let F=K[D];for(let W in F){let O=F[W];for(let k in O)h(O[k].object),delete O[k];delete F[W]}}delete n[X]}}function E(X){if(n[X.id]===void 0)return;let K=n[X.id];for(let D in K){let F=K[D];for(let W in F){let O=F[W];for(let k in O)h(O[k].object),delete O[k];delete F[W]}}delete n[X.id]}function v(X){for(let K in n){let D=n[K];for(let F in D){let W=D[F];if(W[X.id]===void 0)continue;let O=W[X.id];for(let k in O)h(O[k].object),delete O[k];delete W[X.id]}}}function C(X){for(let K in n){let D=n[K],F=X.isInstancedMesh===!0?X.id:0,W=D[F];if(W!==void 0){for(let O in W){let k=W[O];for(let nt in k)h(k[nt].object),delete k[nt];delete W[O]}delete D[F],Object.keys(D).length===0&&delete n[K]}}}function d(){U(),o=!0,s!==i&&(s=i,c(s.object))}function U(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:d,resetDefaultState:U,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:C,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function xx(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function vx(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==Ti&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let C=v===Ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==oi&&v!==li&&!C&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),L=r.getParameter(r.MAX_VARYING_VECTORS),A=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:L,maxFragmentUniforms:A,maxSamples:R,samples:E}}function _x(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Si,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||i;return i=u,n=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,x=r.get(f);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let M=s?0:n,L=M*4,A=x.clippingState||null;l.value=A,A=h(g,u,L,p);for(let R=0;R!==L;++R)A[R]=e[R];x.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let x=p+y*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let L=0,A=p;L!==y;++L,A+=4)o.copy(f[L]).applyMatrix4(M,a),o.normal.toArray(m,A),m[A+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var df=256,yx=3,Mx=20,Lf=256,Nf=16,bx=3,Sx=new J,wx=new Pe,Ul=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=Sx}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(wx));let m=new Ar(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(df,Pl(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===ws?this._setSize(t.image.length===0?df:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Dl(t,!1,!1),n=Math.log2(t)-yx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ax(),this._integrationMaterial=Ex());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Nf);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-bx)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Lf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Tx());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function Ax(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lf}u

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
	`)}function Ex(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nf}},`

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
	`)}function Tx(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mx}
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
	`)}function Cx(r){let t=new WeakMap,e=new WeakMap,n=null;function i(u,p=!1){return u==null?null:p?o(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===fo||p===po)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new wo(g.height);return y.fromEquirectangularTexture(r,u),t.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===fo||p===po,y=p===ss||p===ws;if(g||y){let m=e.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Ul(r)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Ul(r)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===fo?u.mapping=ss:p===po&&(u.mapping=ws),u}function l(u){let p=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Rx(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Fi("WebGLRenderer: "+n+" extension not supported."),i}}}function Ix(r,t,e,n){let i={},s=new WeakMap,o=new FinalizationRegistry(g=>delete i[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete i[g.id],o.unregister(g);let y=s.get(g);y&&(t.remove(y),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return i[y.id]!==void 0||(y.addEventListener("dispose",a),i[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],r.ARRAY_BUFFER)}function f(g){let y=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let M=y!==null?y.count:m.count-1,L=m.count>=65535?eo:to,A=new L(Math.ceil(M/3)*6,1),R=A.array;if(y!==null){let v=y.array;x=y.version;for(let C=0,d=0;C<M;C+=3){let U=v[C+0],X=v[C+1],K=v[C+2];R[d++]=U,R[d++]=X,R[d++]=X,R[d++]=K,R[d++]=K,R[d++]=U}}else{x=m.version;for(let v=0,C=0;v<M;v+=3){let d=v+0,U=v+1,X=v+2;R[C++]=d,R[C++]=U,R[C++]=U,R[C++]=X,R[C++]=X,R[C++]=d}}A.version=x;let E=s.get(g);E&&t.remove(E),s.set(g,A)}function u(g){let y=s.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&f(g)}else f(g);return s.get(g)}function p(){for(let g in i){let y=i[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Px(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,u){r.drawElements(n,u,s,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(r.drawElementsInstanced(n,u,s,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,f,0,p);let y=0;for(let m=0;m<p;m++)y+=u[m];e.update(y,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Lx(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Nx(r,t,e){let n=new WeakMap,i=new Ie;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let d=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",d)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],L=0;p===!0&&(L=1),g===!0&&(L=2),y===!0&&(L=3);let A=a.attributes.position.count*L,R=1;A>t.maxTextureSize&&(R=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let E=new Float32Array(A*R*4*f),v=new Kr(E,A,R,f);v.type=li,v.needsUpdate=!0;let C=L*4;for(let U=0;U<f;U++){let X=m[U],K=x[U],D=M[U],F=A*R*4*U;for(let W=0;W<X.count;W++){let O=W*C;p===!0&&(i.fromBufferAttribute(X,W),E[F+O+0]=i.x,E[F+O+1]=i.y,E[F+O+2]=i.z,E[F+O+3]=0),g===!0&&(i.fromBufferAttribute(K,W),E[F+O+4]=i.x,E[F+O+5]=i.y,E[F+O+6]=i.z,E[F+O+7]=0),y===!0&&(i.fromBufferAttribute(D,W),E[F+O+8]=i.x,E[F+O+9]=i.y,E[F+O+10]=i.z,E[F+O+11]=D.itemSize===4?i.w:1)}}u={count:f,texture:v,size:new de(A,R)},n.set(a,u),a.addEventListener("dispose",d)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Fx(r,t,e,n,i){let s=new WeakMap;function o(c){let h=i.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Dx={[ah]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[hh]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function Ux(r,t,e,n,i,s){let o=new zn(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new si;h.setAttribute("position",new qn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qn([0,2,0,0,2,0],2));let f=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new nn(h,f),p=new Hs(-1,1,1,-1,0,1),g=null,y=null,m=!1,x,M=null,L=[],A=!1,R=performance.now();this.setSize=function(E,v){o.setSize(E,v),a!==null&&a.setSize(E,v),l!==null&&l.setSize(E,v);for(let C=0;C<L.length;C++){let d=L[C];d.setSize&&d.setSize(E,v)}},this.setEffects=function(E){L=E,A=L.length>0&&L[0].isRenderPass===!0;let v=o.width,C=o.height;L.length>0&&a===null&&(a=new zn(v,C,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),l=new zn(v,C,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let d=i===!0&&L.some(U=>U.needsDepthTexture===!0);d!==(o.depthTexture!==null)&&(d===!0&&c===null&&(c=new wi(v,C),s===!0&&(c.format=zi,c.type=Xs)),o.dispose(),o.depthTexture=d?c:null,o.resolveDepthBuffer=d,o.storeMultisampledDepthBuffer=d);for(let U=0;U<L.length;U++){let X=L[U];X.setSize&&X.setSize(v,C),d&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(c)}},this.begin=function(E,v){if(m||E.toneMapping===mi&&L.length===0)return!1;if(M=v,v!==null){let C=v.width,d=v.height;(o.width!==C||o.height!==d)&&this.setSize(C,d)}return A===!1&&E.setRenderTarget(o),x=E.toneMapping,E.toneMapping=mi,!0},this.hasRenderPass=function(){return A},this.end=function(E){E.toneMapping=x,m=!0;let v=performance.now(),C=(v-R)/1e3;R=v;let d=o,U=a;for(let X=0;X<L.length;X++){let K=L[X];K.enabled!==!1&&(K.render(E,U,d,C),K.needsSwap!==!1&&(d=U,U=U===a?l:a))}if(g!==E.outputColorSpace||y!==E.toneMapping){g=E.outputColorSpace,y=E.toneMapping,f.defines={},we.getTransfer(g)===Ue&&(f.defines.SRGB_TRANSFER="");let X=Dx[y];X&&(f.defines[X]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=d.texture,E.setRenderTarget(M),E.render(u,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ff=new On,Df=new wi(1,1),Uf=new so(1),Bf=new Kr,Of=new Ia,zf=new io,ff=[],pf=[],mf=new Float32Array(16),gf=new Float32Array(9),xf=new Float32Array(4);function Lr(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=ff[i];if(s===void 0&&(s=new Float32Array(i),ff[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function An(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function En(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Ol(r,t){let e=pf[t];e===void 0&&(e=new Int32Array(t),pf[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Bx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Ox(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;r.uniform2fv(this.addr,t),En(e,t)}}function zx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(An(e,t))return;r.uniform3fv(this.addr,t),En(e,t)}}function Vx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;r.uniform4fv(this.addr,t),En(e,t)}}function kx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),En(e,t)}else{if(An(e,n))return;xf.set(n),r.uniformMatrix2fv(this.addr,!1,xf),En(e,n)}}function Gx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),En(e,t)}else{if(An(e,n))return;gf.set(n),r.uniformMatrix3fv(this.addr,!1,gf),En(e,n)}}function Hx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),En(e,t)}else{if(An(e,n))return;mf.set(n),r.uniformMatrix4fv(this.addr,!1,mf),En(e,n)}}function Wx(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function qx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;r.uniform2iv(this.addr,t),En(e,t)}}function Xx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;r.uniform3iv(this.addr,t),En(e,t)}}function Yx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;r.uniform4iv(this.addr,t),En(e,t)}}function jx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Zx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;r.uniform2uiv(this.addr,t),En(e,t)}}function $x(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;r.uniform3uiv(this.addr,t),En(e,t)}}function Jx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;r.uniform4uiv(this.addr,t),En(e,t)}}function zl(r){return r.version===0&&(r.compareFunction=Ah,r.needsUpdate=!0),r}function Kx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=zl(Df):s=Ff,e.setTexture2D(t||s,i)}function Qx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Of,i)}function tv(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=zl(Uf):s=zf,e.setTextureCube(t||s,i)}function ev(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bf,i)}function nv(r){switch(r){case 5126:return Bx;case 35664:return Ox;case 35665:return zx;case 35666:return Vx;case 35674:return kx;case 35675:return Gx;case 35676:return Hx;case 5124:case 35670:return Wx;case 35667:case 35671:return qx;case 35668:case 35672:return Xx;case 35669:case 35673:return Yx;case 5125:return jx;case 36294:return Zx;case 36295:return $x;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return ev}}function iv(r,t){r.uniform1fv(this.addr,t)}function sv(r,t){let e=Lr(t,this.size,2);r.uniform2fv(this.addr,e)}function rv(r,t){let e=Lr(t,this.size,3);r.uniform3fv(this.addr,e)}function ov(r,t){let e=Lr(t,this.size,4);r.uniform4fv(this.addr,e)}function av(r,t){let e=Lr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function lv(r,t){let e=Lr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function cv(r,t){let e=Lr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function hv(r,t){r.uniform1iv(this.addr,t)}function uv(r,t){r.uniform2iv(this.addr,t)}function dv(r,t){r.uniform3iv(this.addr,t)}function fv(r,t){r.uniform4iv(this.addr,t)}function pv(r,t){r.uniform1uiv(this.addr,t)}function mv(r,t){r.uniform2uiv(this.addr,t)}function gv(r,t){r.uniform3uiv(this.addr,t)}function xv(r,t){r.uniform4uiv(this.addr,t)}function vv(r,t,e){let n=this.cache,i=t.length,s=Ol(e,i);An(n,s)||(r.uniform1iv(this.addr,s),En(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=zl(Df):o=Ff;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function _v(r,t,e){let n=this.cache,i=t.length,s=Ol(e,i);An(n,s)||(r.uniform1iv(this.addr,s),En(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Of,s[o])}function yv(r,t,e){let n=this.cache,i=t.length,s=Ol(e,i);An(n,s)||(r.uniform1iv(this.addr,s),En(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=zl(Uf):o=zf;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,s[a])}function Mv(r,t,e){let n=this.cache,i=t.length,s=Ol(e,i);An(n,s)||(r.uniform1iv(this.addr,s),En(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Bf,s[o])}function bv(r){switch(r){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return ov;case 35674:return av;case 35675:return lv;case 35676:return cv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return dv;case 35669:case 35673:return fv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return Mv}}var Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nv(e.type)}},Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bv(e.type)}},zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function vf(r,t){r.seq.push(t),r.map[t.id]=t}function Sv(r,t,e){let n=r.name,i=n.length;for(Fh.lastIndex=0;;){let s=Fh.exec(n),o=Fh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){vf(e,c===void 0?new Bh(a,r,t):new Oh(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new zh(a),vf(e,f)),e=f}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Sv(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function _f(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var wv=37297,Av=0;function Ev(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var yf=new oe;function Tv(r){we._getMatrix(yf,we.workingColorSpace,r);let t=`mat3( ${yf.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(r)){case $r:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Mf(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Ev(r.getShaderSource(t),a)}else return s}function Cv(r,t){let e=Tv(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rv={[ah]:"Linear",[lh]:"Reinhard",[ch]:"Cineon",[hh]:"ACESFilmic",[dh]:"AgX",[fh]:"Neutral",[uh]:"Custom"};function Iv(r,t){let e=Rv[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nl=new J;function Pv(){we.getLuminanceCoefficients(Nl);let r=Nl.x.toFixed(4),t=Nl.y.toFixed(4),e=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function Nv(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fv(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function So(r){return r!==""}function bf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(r){return r.replace(Dv,Uv)}function Uv(r,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vh(e)}var Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(r){return r.replace(Bv,Ov)}function Ov(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Af(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var zv={[uo]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function Vv(r){return zv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kv={[ws]:"ENVMAP_MODE_REFRACTION"};function Gv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":kv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hv={[oh]:"ENVMAP_BLENDING_MULTIPLY",[Gd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function Wv(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Hv[r.combine]||"ENVMAP_BLENDING_NONE"}function qv(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Vv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Gv(e),f=Wv(e),u=Lv(e),p=Nv(s),g=i.createProgram(),y,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(So).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(So).join(`
`),m.length>0&&(m+=`
`)):(y=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),m=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?fe.tonemapping_pars_fragment:"",e.toneMapping!==mi?Iv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Cv("linearToOutputTexel",e.outputColorSpace),Pv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),o=Vh(o),o=bf(o,e),o=Sf(o,e),a=Vh(a),a=bf(a,e),a=Sf(a,e),o=wf(o),a=wf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+y+o,L=x+m+a,A=_f(i,i.VERTEX_SHADER,M),R=_f(i,i.FRAGMENT_SHADER,L);i.attachShader(g,A),i.attachShader(g,R),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(U){if(r.debug.checkShaderErrors){let X=i.getProgramInfoLog(g)||"",K=i.getShaderInfoLog(A)||"",D=i.getShaderInfoLog(R)||"",F=X.trim(),W=K.trim(),O=D.trim(),k=!0,nt=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,A,R);else{let $=Mf(i,A,"vertex"),ct=Mf(i,R,"fragment");te("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+F+`
`+$+`
`+ct)}else F!==""?ne("WebGLProgram: Program Info Log:",F):(W===""||O==="")&&(nt=!1);nt&&(U.diagnostics={runnable:k,programLog:F,vertexShader:{log:W,prefix:y},fragmentShader:{log:O,prefix:m}})}i.deleteShader(A),i.deleteShader(R),v=new Ir(i,g),C=Fv(i,g)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let C;this.getAttributes=function(){return C===void 0&&E(this),C};let d=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return d===!1&&(d=i.getProgramParameter(g,wv)),d},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Av++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=R,this}var Xv=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gh(t),e.set(t,n)),n}},Gh=class{constructor(t){this.id=Xv++,this.code=t,this.usedTimes=0}};function Yv(r){return r===As||r===_o||r===yo}function jv(r,t,e,n,i,s){let o=new Mr,a=new kh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,C,d,U,X,K){let D=U.fog,F=X.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||W,O),nt=u[v.type],$=n.precision;v.precision!==null&&($=n.getMaxPrecision(v.precision),$!==v.precision&&ne("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));let ct=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Mt=ct!==void 0?ct.length:0,gt=0;F.morphAttributes.position!==void 0&&(gt=1),F.morphAttributes.normal!==void 0&&(gt=2),F.morphAttributes.color!==void 0&&(gt=3);let ee,ht,Rt,Bt;if(nt){let Y=ki[nt];ee=Y.vertexShader,ht=Y.fragmentShader}else{ee=v.vertexShader,ht=v.fragmentShader;let Y=a.getVertexShaderStage(v),it=a.getFragmentShaderStage(v);a.update(v,Y,it),Rt=Y.id,Bt=it.id}let Vt=r.getRenderTarget(),At=r.state.buffers.depth.getReversed(),ie=X.isInstancedMesh===!0,We=X.isBatchedMesh===!0,Dt=!!v.map,ce=!!v.matcap,Le=!!k,ae=Le&&k.isPMREMTexture===!0,Ye=!!v.aoMap,De=!!v.lightMap,je=!!v.bumpMap&&v.wireframe===!1,le=!!v.normalMap,hn=!!v.displacementMap,Ze=!!v.emissiveMap,Ve=!!v.metalnessMap,Mn=!!v.roughnessMap,Pn=v.anisotropy>0,j=v.clearcoat>0,fn=v.diffuseRoughness>0,Ce=v.dispersion>0,Ne=v.retroreflectivity>0,yt=v.iridescence>0,ke=v.sheen>0,Jt=v.transmission>0,Kt=Pn&&!!v.anisotropyMap,N=j&&!!v.clearcoatMap,w=j&&!!v.clearcoatNormalMap,Q=j&&!!v.clearcoatRoughnessMap,vt=fn&&!!v.diffuseRoughnessMap,pt=yt&&!!v.iridescenceMap,Tt=yt&&!!v.iridescenceThicknessMap,Ct=ke&&!!v.sheenColorMap,ot=ke&&!!v.sheenRoughnessMap,ut=!!v.specularMap,wt=!!v.specularColorMap,Ot=!!v.specularIntensityMap,z=Jt&&!!v.transmissionMap,at=Jt&&!!v.thicknessMap,mt=!!v.gradientMap,_t=!!v.alphaMap,It=v.alphaTest>0,ft=!!v.alphaHash,B=!!v.extensions,P=mi;v.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(P=r.toneMapping);let G=ae?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,H={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:ee,fragmentShader:ht,defines:v.defines,customVertexShaderID:Rt,customFragmentShaderID:Bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:We,batchingColor:We&&X._colorsTexture!==null,instancing:ie,instancingColor:ie&&X.instanceColor!==null,instancingMorph:ie&&X.morphTexture!==null,outputColorSpace:Vt===null?r.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Dt,matcap:ce,envMap:Le,envMapMode:Le&&k.mapping,envMapPMREM:ae,envMapMaxLod:ae?G.length-1:null,envMapSize:ae?G[0].width:null,aoMap:Ye,lightMap:De,bumpMap:je,normalMap:le,displacementMap:hn,emissiveMap:Ze,normalMapObjectSpace:le&&v.normalMapType===Xd,normalMapTangentSpace:le&&v.normalMapType===bh,packedNormalMap:le&&v.normalMapType===bh&&Yv(v.normalMap.format),metalnessMap:Ve,roughnessMap:Mn,anisotropy:Pn,anisotropyMap:Kt,clearcoat:j,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:Q,diffuseRoughness:fn,diffuseRoughnessMap:vt,dispersion:Ce,retroreflection:Ne,iridescence:yt,iridescenceMap:pt,iridescenceThicknessMap:Tt,sheen:ke,sheenColorMap:Ct,sheenRoughnessMap:ot,specularMap:ut,specularColorMap:wt,specularIntensityMap:Ot,transmission:Jt,transmissionMap:z,thicknessMap:at,gradientMap:mt,opaque:v.transparent===!1&&v.blending===Tr&&v.alphaToCoverage===!1,alphaMap:_t,alphaTest:It,alphaHash:ft,combine:v.combine,mapUv:Dt&&p(v.map.channel),aoMapUv:Ye&&p(v.aoMap.channel),lightMapUv:De&&p(v.lightMap.channel),bumpMapUv:je&&p(v.bumpMap.channel),normalMapUv:le&&p(v.normalMap.channel),displacementMapUv:hn&&p(v.displacementMap.channel),emissiveMapUv:Ze&&p(v.emissiveMap.channel),metalnessMapUv:Ve&&p(v.metalnessMap.channel),roughnessMapUv:Mn&&p(v.roughnessMap.channel),anisotropyMapUv:Kt&&p(v.anisotropyMap.channel),clearcoatMapUv:N&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(v.sheenRoughnessMap.channel),specularMapUv:ut&&p(v.specularMap.channel),specularColorMapUv:wt&&p(v.specularColorMap.channel),specularIntensityMapUv:Ot&&p(v.specularIntensityMap.channel),transmissionMapUv:z&&p(v.transmissionMap.channel),thicknessMapUv:at&&p(v.thicknessMap.channel),alphaMapUv:_t&&p(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(le||Pn),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!F.attributes.uv&&(Dt||_t),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&le===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:At,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:gt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:K.filter(Y=>Y.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&d.length>0,shadowMapType:r.shadowMap.type,toneMapping:P,decodeVideoTexture:Dt&&v.map.isVideoTexture===!0&&we.getTransfer(v.map.colorSpace)===Ue,decodeVideoTextureEmissive:Ze&&v.emissiveMap.isVideoTexture===!0&&we.getTransfer(v.emissiveMap.colorSpace)===Ue,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nn,flipSided:v.side===Xn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:B&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(B&&v.extensions.multiDraw===!0||We)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return H.vertexUv1s=l.has(1),H.vertexUv2s=l.has(2),H.vertexUv3s=l.has(3),l.clear(),H}function y(v){let C=[];if(v.shaderID?C.push(v.shaderID):(C.push(v.customVertexShaderID),C.push(v.customFragmentShaderID)),v.defines!==void 0)for(let d in v.defines)C.push(d),C.push(v.defines[d]);return v.isRawShaderMaterial===!1&&(m(C,v),x(C,v)),C.push(v.customProgramCacheKey),C.join()}function m(v,C){v.push(C.precision),v.push(C.outputColorSpace),v.push(C.envMapMode),v.push(C.envMapPMREM),v.push(C.envMapMaxLod),v.push(C.envMapSize),v.push(C.mapUv),v.push(C.alphaMapUv),v.push(C.lightMapUv),v.push(C.aoMapUv),v.push(C.bumpMapUv),v.push(C.normalMapUv),v.push(C.displacementMapUv),v.push(C.emissiveMapUv),v.push(C.metalnessMapUv),v.push(C.roughnessMapUv),v.push(C.anisotropyMapUv),v.push(C.clearcoatMapUv),v.push(C.clearcoatNormalMapUv),v.push(C.clearcoatRoughnessMapUv),v.push(C.diffuseRoughnessMapUv),v.push(C.iridescenceMapUv),v.push(C.iridescenceThicknessMapUv),v.push(C.sheenColorMapUv),v.push(C.sheenRoughnessMapUv),v.push(C.specularMapUv),v.push(C.specularColorMapUv),v.push(C.specularIntensityMapUv),v.push(C.transmissionMapUv),v.push(C.thicknessMapUv),v.push(C.combine),v.push(C.fogExp2),v.push(C.sizeAttenuation),v.push(C.morphTargetsCount),v.push(C.numSunLights),v.push(C.numDirLights),v.push(C.numPointLights),v.push(C.numSpotLights),v.push(C.numSpotLightMaps),v.push(C.numHemiLights),v.push(C.numRectAreaLights),v.push(C.numSunLightShadows),v.push(C.numDirLightShadows),v.push(C.numPointLightShadows),v.push(C.numSpotLightShadows),v.push(C.numSpotLightShadowsWithMaps),v.push(C.numLightProbeGrids),v.push(C.shadowMapType),v.push(C.toneMapping),v.push(C.numClippingPlanes),v.push(C.numClipIntersection),v.push(C.depthPacking)}function x(v,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function M(v){let C=u[v.type],d;if(C){let U=ki[C];d=of.clone(U.uniforms)}else d=v.uniforms;return d}function L(v,C){let d=h.get(C);return d!==void 0?++d.usedTimes:(d=new qv(r,C,v,i),c.push(d),h.set(C,d)),d}function A(v){if(--v.usedTimes===0){let C=c.indexOf(v);c[C]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function R(v){a.remove(v)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:L,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:E}}function Zv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function $v(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Ef(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Tf(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,g,y,m,x){let M=r[t];return M===void 0?(M={id:u.id,object:u,geometry:p,material:g,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:x},r[t]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=g,M.materialVariant=o(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=m,M.group=x),t++,M}function l(u,p,g,y,m,x,M){M.reversedDepth===!0&&(m=-m);let L=a(u,p,g,y,m,x);g.transmission>0?n.push(L):g.transparent===!0?i.push(L):e.push(L)}function c(u,p,g,y,m,x){let M=a(u,p,g,y,m,x);g.transmission>0?n.unshift(M):g.transparent===!0?i.unshift(M):e.unshift(M)}function h(u,p){e.length>1&&e.sort(u||$v),n.length>1&&n.sort(p||Ef),i.length>1&&i.sort(p||Ef)}function f(){for(let u=t,p=r.length;u<p;u++){let g=r[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:f,sort:h}}function Jv(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new Tf,r.set(n,[o])):i>=s.length?(o=new Tf,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Kv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new Pe};break;case"SpotLight":e={position:new J,direction:new J,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":e={color:new Pe,position:new J,halfWidth:new J,halfHeight:new J};break}return r[t.id]=e,e}}}function Qv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var t_=0;function e_(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function n_(r){let t=new Kv,e=Qv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,s=new Ee,o=new Ee;function a(c){let h=0,f=0,u=0,p=0,g=0,y=0,m=0,x=0,M=0,L=0,A=0,R=0,E=0,v=0,C=0,d=0;c.sort(e_);for(let X=0,K=c.length;X<K;X++){let D=c[X],F=D.color,W=D.intensity,O=D.distance,k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===As?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*W,f+=F.g*W,u+=F.b*W;else if(D.isSunLight){let nt=t.get(D);if(nt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,ct=e.get(D);ct.shadowIntensity=$.intensity,ct.shadowBias=$.bias,ct.shadowNormalBias=$.normalBias,ct.shadowRadius=$.radius,ct.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=ct,n.sunShadowMap[g]=k;let Mt=$.getViewportCount();for(let gt=0;gt<Mt;gt++)n.sunShadowMatrix[y+gt]=$.getMatrix(gt),n.sunShadowCascade[y+gt]=$._cascadeData[gt];y+=Mt,g++}n.sun[p]=nt,p++}else if(D.isDirectionalLight){let nt=t.get(D);if(nt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,ct=e.get(D);ct.shadowIntensity=$.intensity,ct.shadowBias=$.bias,ct.shadowNormalBias=$.normalBias,ct.shadowRadius=$.radius,ct.shadowMapSize=$.mapSize,n.directionalShadow[m]=ct,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=D.shadow.matrix,R++}n.directional[m]=nt,m++}else if(D.isSpotLight){let nt=t.get(D);nt.position.setFromMatrixPosition(D.matrixWorld),nt.color.copy(F).multiplyScalar(W),nt.distance=O,nt.coneCos=Math.cos(D.angle),nt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),nt.decay=D.decay,n.spot[M]=nt;let $=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,$.updateMatrices(D),D.castShadow&&d++),n.spotLightMatrix[M]=$.matrix,D.castShadow){let ct=e.get(D);ct.shadowIntensity=$.intensity,ct.shadowBias=$.bias,ct.shadowNormalBias=$.normalBias,ct.shadowRadius=$.radius,ct.shadowMapSize=$.mapSize,n.spotShadow[M]=ct,n.spotShadowMap[M]=k,v++}M++}else if(D.isRectAreaLight){let nt=t.get(D);nt.color.copy(F).multiplyScalar(W),nt.halfWidth.set(D.width*.5,0,0),nt.halfHeight.set(0,D.height*.5,0),n.rectArea[L]=nt,L++}else if(D.isPointLight){let nt=t.get(D);if(nt.color.copy(D.color).multiplyScalar(D.intensity),nt.distance=D.distance,nt.decay=D.decay,D.castShadow){let $=D.shadow,ct=e.get(D);ct.shadowIntensity=$.intensity,ct.shadowBias=$.bias,ct.shadowNormalBias=$.normalBias,ct.shadowRadius=$.radius,ct.shadowMapSize=$.mapSize,ct.shadowCameraNear=$.camera.near,ct.shadowCameraFar=$.camera.far,n.pointShadow[x]=ct,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=D.shadow.matrix,E++}n.point[x]=nt,x++}else if(D.isHemisphereLight){let nt=t.get(D);nt.skyColor.copy(D.color).multiplyScalar(W),nt.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[A]=nt,A++}}L>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let U=n.hash;(U.sunLength!==p||U.directionalLength!==m||U.pointLength!==x||U.spotLength!==M||U.rectAreaLength!==L||U.hemiLength!==A||U.numSunShadows!==g||U.numDirectionalShadows!==R||U.numPointShadows!==E||U.numSpotShadows!==v||U.numSpotMaps!==C)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=L,n.point.length=x,n.hemi.length=A,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+C-d,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=d,U.sunLength=p,U.directionalLength=m,U.pointLength=x,U.spotLength=M,U.rectAreaLength=L,U.hemiLength=A,U.numSunShadows=g,U.numDirectionalShadows=R,U.numPointShadows=E,U.numSpotShadows=v,U.numSpotMaps=C,n.version=t_++)}function l(c,h){let f=0,u=0,p=0,g=0,y=0,m=0,x=h.matrixWorldInverse;for(let M=0,L=c.length;M<L;M++){let A=c[M];if(A.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(A.matrixWorld),R.direction.transformDirection(x),f++}else if(A.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(x),u++}else if(A.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(x),g++}else if(A.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(x),o.identity(),s.copy(A.matrixWorld),s.premultiply(x),o.extractRotation(s),R.halfWidth.set(A.width*.5,0,0),R.halfHeight.set(0,A.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),y++}else if(A.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(x),p++}else if(A.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(A.matrixWorld),R.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function Cf(r){let t=new n_(r),e=[],n=[],i=[];function s(f){h.camera=f,e.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function i_(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Cf(r),t.set(i,[a])):s>=o.length?(a=new Cf(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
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
}`,o_=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],a_=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Rf=new Ee,bo=new J,Dh=new J;function l_(r,t,e){let n=new Gs,i=new de,s=new de,o=new Ie,a=new Fa,l=new Da,c={},h=e.maxTextureSize,f={[Ss]:Xn,[Xn]:Ss,[Nn]:Nn},u=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:s_,fragmentShader:r_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new si;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new nn(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uo;let x=this.type;this.render=function(E,v,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Sd&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=uo);let d=r.getRenderTarget(),U=r.getActiveCubeFace(),X=r.getActiveMipmapLevel(),K=r.state;K.setBlending(Ws),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let D=x!==this.type;D&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(W=>W.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,W=E.length;F<W;F++){let O=E[F],k=O.shadow;if(k===void 0){ne("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let nt=k.getFrameExtents();i.multiply(nt),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/nt.x),i.x=s.x*nt.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/nt.y),i.y=s.y*nt.y,k.mapSize.y=s.y));let $=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=$,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Er){if(O.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new zn(i.x,i.y,{format:As,type:Ei,minFilter:vn,magFilter:vn,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new wi(i.x,i.y,li),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=Di,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Xe,k.map.depthTexture.magFilter=Xe}else O.isPointLight?(k.map=new wo(i.x),k.map.depthTexture=new so(i.x,ai)):(k.map=new zn(i.x,i.y),k.map.depthTexture=new wi(i.x,i.y,ai)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=Di,this.type===uo?(k.map.depthTexture.compareFunction=$?wh:Sh,k.map.depthTexture.minFilter=vn,k.map.depthTexture.magFilter=vn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Xe,k.map.depthTexture.magFilter=Xe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let ct=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();O.isPointLight!==!0&&k.updateMatrices(O,C);let Mt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:C.layers;for(let gt=0;gt<ct;gt++){let ee=k.getCamera(gt);if(O.isPointLight){let ht=k.camera,Rt=k.matrix,Bt=O.distance||ht.far;Bt!==ht.far&&(ht.far=Bt,ht.updateProjectionMatrix()),bo.setFromMatrixPosition(O.matrixWorld),ht.position.copy(bo),Dh.copy(ht.position),Dh.add(o_[gt]),ht.up.copy(a_[gt]),ht.lookAt(Dh),ht.updateMatrixWorld(),Rt.makeTranslation(-bo.x,-bo.y,-bo.z),Rf.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Rf,ht.coordinateSystem,ht.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,gt),r.clear();else{gt===0&&(r.setRenderTarget(k.map),r.clear());let ht=k.getViewport(gt);o.set(s.x*ht.x,s.y*ht.y,s.x*ht.z,s.y*ht.w),K.viewport(o)}n=k.getFrustum(gt),A(v,C,ee,O,Mt,this.type)}k.isPointLightShadow!==!0&&this.type===Er&&M(k,C),k.needsUpdate=!1}x=this.type,m.needsUpdate=!1,r.setRenderTarget(d,U,X)};function M(E,v){let C=t.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new zn(i.x,i.y,{format:As,type:Ei}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(v,null,C,u,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(v,null,C,p,y,null)}function L(E,v,C,d){let U=null,X=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(X!==void 0)U=X;else if(U=C.isPointLight===!0?l:a,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let K=U.uuid,D=v.uuid,F=c[K];F===void 0&&(F={},c[K]=F);let W=F[D];W===void 0&&(W=U.clone(),F[D]=W,v.addEventListener("dispose",R)),U=W}if(U.visible=v.visible,U.wireframe=v.wireframe,d===Er?U.side=v.shadowSide!==null?v.shadowSide:v.side:U.side=v.shadowSide!==null?v.shadowSide:f[v.side],U.alphaMap=v.alphaMap,U.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,U.map=v.map,U.clipShadows=v.clipShadows,U.clippingPlanes=v.clippingPlanes,U.clipIntersection=v.clipIntersection,U.displacementMap=v.displacementMap,U.displacementScale=v.displacementScale,U.displacementBias=v.displacementBias,U.wireframeLinewidth=v.wireframeLinewidth,U.linewidth=v.linewidth,C.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let K=r.properties.get(U);K.light=C}return U}function A(E,v,C,d,U,X){if(E.visible===!1)return;if(E.layers.test(U)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&X===Er)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let F=t.update(E),W=E.material;if(Array.isArray(W)){let O=F.groups;for(let k=0,nt=O.length;k<nt;k++){let $=O[k],ct=W[$.materialIndex];if(ct&&ct.visible){let Mt=L(E,ct,d,X);E.onBeforeShadow(r,E,v,C,F,Mt,$),r.renderBufferDirect(C,null,F,Mt,E,$),E.onAfterShadow(r,E,v,C,F,Mt,$)}}}else if(W.visible){let O=L(E,W,d,X);E.onBeforeShadow(r,E,v,C,F,O,null),r.renderBufferDirect(C,null,F,O,E,null),E.onAfterShadow(r,E,v,C,F,O,null)}}let D=E.children;for(let F=0,W=D.length;F<W;F++)A(D[F],v,C,d,U,X)}function R(E){E.target.removeEventListener("dispose",R);for(let C in c){let d=c[C],U=E.target.uuid;U in d&&(d[U].dispose(),delete d[U])}}}function c_(r,t){function e(){let z=!1,at=new Ie,mt=null,_t=new Ie(0,0,0,0);return{setMask:function(It){mt!==It&&!z&&(r.colorMask(It,It,It,It),mt=It)},setLocked:function(It){z=It},setClear:function(It,ft,B,P,G){G===!0&&(It*=P,ft*=P,B*=P),at.set(It,ft,B,P),_t.equals(at)===!1&&(r.clearColor(It,ft,B,P),_t.copy(at))},reset:function(){z=!1,mt=null,_t.set(-1,0,0,0)}}}function n(){let z=!1,at=!1,mt=null,_t=null,It=null;return{setReversed:function(ft){if(at!==ft){let B=t.get("EXT_clip_control");ft?B.clipControlEXT(B.LOWER_LEFT_EXT,B.ZERO_TO_ONE_EXT):B.clipControlEXT(B.LOWER_LEFT_EXT,B.NEGATIVE_ONE_TO_ONE_EXT),at=ft;let P=It;It=null,this.setClear(P)}},getReversed:function(){return at},setTest:function(ft){ft?At(r.DEPTH_TEST):ie(r.DEPTH_TEST)},setMask:function(ft){mt!==ft&&!z&&(r.depthMask(ft),mt=ft)},setFunc:function(ft){if(at&&(ft=sf[ft]),_t!==ft){switch(ft){case va:r.depthFunc(r.NEVER);break;case _a:r.depthFunc(r.ALWAYS);break;case ya:r.depthFunc(r.LESS);break;case gr:r.depthFunc(r.LEQUAL);break;case Ma:r.depthFunc(r.EQUAL);break;case ba:r.depthFunc(r.GEQUAL);break;case Sa:r.depthFunc(r.GREATER);break;case wa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}_t=ft}},setLocked:function(ft){z=ft},setClear:function(ft){It!==ft&&(It=ft,at&&(ft=1-ft),r.clearDepth(ft))},reset:function(){z=!1,mt=null,_t=null,It=null,at=!1}}}function i(){let z=!1,at=null,mt=null,_t=null,It=null,ft=null,B=null,P=null,G=null;return{setTest:function(H){z||(H?At(r.STENCIL_TEST):ie(r.STENCIL_TEST))},setMask:function(H){at!==H&&!z&&(r.stencilMask(H),at=H)},setFunc:function(H,Y,it){(mt!==H||_t!==Y||It!==it)&&(r.stencilFunc(H,Y,it),mt=H,_t=Y,It=it)},setOp:function(H,Y,it){(ft!==H||B!==Y||P!==it)&&(r.stencilOp(H,Y,it),ft=H,B=Y,P=it)},setLocked:function(H){z=H},setClear:function(H){G!==H&&(r.clearStencil(H),G=H)},reset:function(){z=!1,at=null,mt=null,_t=null,It=null,ft=null,B=null,P=null,G=null}}}let s=new e,o=new n,a=new i,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],y=null,m=!1,x=null,M=null,L=null,A=null,R=null,E=null,v=null,C=new Pe(0,0,0),d=0,U=!1,X=null,K=null,D=null,F=null,W=null,O=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,nt=0,$=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec($)[1]),k=nt>=1):$.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),k=nt>=2);let ct=null,Mt={},gt=r.getParameter(r.SCISSOR_BOX),ee=r.getParameter(r.VIEWPORT),ht=new Ie().fromArray(gt),Rt=new Ie().fromArray(ee);function Bt(z,at,mt,_t){let It=new Uint8Array(4),ft=r.createTexture();r.bindTexture(z,ft),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let B=0;B<mt;B++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(at,0,r.RGBA,1,1,_t,0,r.RGBA,r.UNSIGNED_BYTE,It):r.texImage2D(at+B,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,It);return ft}let Vt={};Vt[r.TEXTURE_2D]=Bt(r.TEXTURE_2D,r.TEXTURE_2D,1),Vt[r.TEXTURE_CUBE_MAP]=Bt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[r.TEXTURE_2D_ARRAY]=Bt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Vt[r.TEXTURE_3D]=Bt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),At(r.DEPTH_TEST),o.setFunc(gr),le(!1),hn(th),At(r.CULL_FACE),De(Ws);function At(z){h[z]!==!0&&(r.enable(z),h[z]=!0)}function ie(z){h[z]!==!1&&(r.disable(z),h[z]=!1)}function We(z,at){return z===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===at&&u[r.READ_FRAMEBUFFER]===at?!1:(r.bindFramebuffer(r.FRAMEBUFFER,at),u[r.DRAW_FRAMEBUFFER]=at,u[r.READ_FRAMEBUFFER]=at,!0):u[z]===at?!1:(r.bindFramebuffer(z,at),u[z]=at,!0)}function Dt(z){return z===r.FRAMEBUFFER&&(z=r.DRAW_FRAMEBUFFER),u[z]||null}function ce(z,at){let mt=g,_t=!1;if(z){mt=p.get(at),mt===void 0&&(mt=[],p.set(at,mt));let It=z.textures;if(mt.length!==It.length||mt[0]!==r.COLOR_ATTACHMENT0){for(let ft=0,B=It.length;ft<B;ft++)mt[ft]=r.COLOR_ATTACHMENT0+ft;mt.length=It.length,_t=!0}}else mt[0]!==r.BACK&&(mt[0]=r.BACK,_t=!0);_t&&r.drawBuffers(mt)}function Le(z){return y!==z?(r.useProgram(z),y=z,!0):!1}let ae={[qs]:r.FUNC_ADD,[Ad]:r.FUNC_SUBTRACT,[Ed]:r.FUNC_REVERSE_SUBTRACT};ae[Td]=r.MIN,ae[Cd]=r.MAX;let Ye={[Rd]:r.ZERO,[Id]:r.ONE,[Pd]:r.SRC_COLOR,[sh]:r.SRC_ALPHA,[Bd]:r.SRC_ALPHA_SATURATE,[Dd]:r.DST_COLOR,[Nd]:r.DST_ALPHA,[Ld]:r.ONE_MINUS_SRC_COLOR,[rh]:r.ONE_MINUS_SRC_ALPHA,[Ud]:r.ONE_MINUS_DST_COLOR,[Fd]:r.ONE_MINUS_DST_ALPHA,[Od]:r.CONSTANT_COLOR,[zd]:r.ONE_MINUS_CONSTANT_COLOR,[Vd]:r.CONSTANT_ALPHA,[kd]:r.ONE_MINUS_CONSTANT_ALPHA};function De(z,at,mt,_t,It,ft,B,P,G,H){if(z===Ws){m===!0&&(ie(r.BLEND),m=!1);return}if(m===!1&&(At(r.BLEND),m=!0),z!==wd){if(z!==x||H!==U){if((M!==qs||R!==qs)&&(r.blendEquation(r.FUNC_ADD),M=qs,R=qs),H)switch(z){case Tr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case eh:r.blendFunc(r.ONE,r.ONE);break;case nh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ih:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:te("WebGLState: Invalid blending: ",z);break}else switch(z){case Tr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case eh:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case nh:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",z);break}L=null,A=null,E=null,v=null,C.set(0,0,0),d=0,x=z,U=H}return}It=It||at,ft=ft||mt,B=B||_t,(at!==M||It!==R)&&(r.blendEquationSeparate(ae[at],ae[It]),M=at,R=It),(mt!==L||_t!==A||ft!==E||B!==v)&&(r.blendFuncSeparate(Ye[mt],Ye[_t],Ye[ft],Ye[B]),L=mt,A=_t,E=ft,v=B),(P.equals(C)===!1||G!==d)&&(r.blendColor(P.r,P.g,P.b,G),C.copy(P),d=G),x=z,U=!1}function je(z,at){z.side===Nn?ie(r.CULL_FACE):At(r.CULL_FACE);let mt=z.side===Xn;at&&(mt=!mt),le(mt),z.blending===Tr&&z.transparent===!1?De(Ws):De(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let _t=z.stencilWrite;a.setTest(_t),_t&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ve(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?At(r.SAMPLE_ALPHA_TO_COVERAGE):ie(r.SAMPLE_ALPHA_TO_COVERAGE)}function le(z){X!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),X=z)}function hn(z){z!==Md?(At(r.CULL_FACE),z!==K&&(z===th?r.cullFace(r.BACK):z===bd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ie(r.CULL_FACE),K=z}function Ze(z){z!==D&&(k&&r.lineWidth(z),D=z)}function Ve(z,at,mt){z?(At(r.POLYGON_OFFSET_FILL),(F!==at||W!==mt)&&(F=at,W=mt,o.getReversed()&&(at=-at,mt=-mt),r.polygonOffset(at,mt))):ie(r.POLYGON_OFFSET_FILL)}function Mn(z){z?At(r.SCISSOR_TEST):ie(r.SCISSOR_TEST)}function Pn(z){z===void 0&&(z=r.TEXTURE0+O-1),ct!==z&&(r.activeTexture(z),ct=z)}function j(z,at,mt){mt===void 0&&(ct===null?mt=r.TEXTURE0+O-1:mt=ct);let _t=Mt[mt];_t===void 0&&(_t={type:void 0,texture:void 0},Mt[mt]=_t),(_t.type!==z||_t.texture!==at)&&(ct!==mt&&(r.activeTexture(mt),ct=mt),r.bindTexture(z,at||Vt[z]),_t.type=z,_t.texture=at)}function fn(){let z=Mt[ct];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Ce(){try{r.compressedTexImage2D(...arguments)}catch(z){te("WebGLState:",z)}}function Ne(){try{r.compressedTexImage3D(...arguments)}catch(z){te("WebGLState:",z)}}function yt(){try{r.texSubImage2D(...arguments)}catch(z){te("WebGLState:",z)}}function ke(){try{r.texSubImage3D(...arguments)}catch(z){te("WebGLState:",z)}}function Jt(){try{r.compressedTexSubImage2D(...arguments)}catch(z){te("WebGLState:",z)}}function Kt(){try{r.compressedTexSubImage3D(...arguments)}catch(z){te("WebGLState:",z)}}function N(){try{r.texStorage2D(...arguments)}catch(z){te("WebGLState:",z)}}function w(){try{r.texStorage3D(...arguments)}catch(z){te("WebGLState:",z)}}function Q(){try{r.texImage2D(...arguments)}catch(z){te("WebGLState:",z)}}function vt(){try{r.texImage3D(...arguments)}catch(z){te("WebGLState:",z)}}function pt(z){return f[z]!==void 0?f[z]:r.getParameter(z)}function Tt(z,at){f[z]!==at&&(r.pixelStorei(z,at),f[z]=at)}function Ct(z){ht.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),ht.copy(z))}function ot(z){Rt.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),Rt.copy(z))}function ut(z,at){let mt=c.get(at);mt===void 0&&(mt=new WeakMap,c.set(at,mt));let _t=mt.get(z);_t===void 0&&(_t=r.getUniformBlockIndex(at,z.name),r.uniformBlockBinding(at,_t,_t),mt.set(z,_t))}function wt(z,at,mt){let It=c.get(at).get(z);l[It]!==mt&&(r.bindBufferBase(r.UNIFORM_BUFFER,It,mt),l[It]=mt)}function Ot(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},f={},ct=null,Mt={},u={},l={},p=new WeakMap,g=[],y=null,m=!1,x=null,M=null,L=null,A=null,R=null,E=null,v=null,C=new Pe(0,0,0),d=0,U=!1,X=null,K=null,D=null,F=null,W=null,ht.set(0,0,r.canvas.width,r.canvas.height),Rt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:At,disable:ie,bindFramebuffer:We,getBoundFramebuffer:Dt,drawBuffers:ce,useProgram:Le,setBlending:De,setMaterial:je,setFlipSided:le,setCullFace:hn,setLineWidth:Ze,setPolygonOffset:Ve,setScissorTest:Mn,activeTexture:Pn,bindTexture:j,unbindTexture:fn,compressedTexImage2D:Ce,compressedTexImage3D:Ne,texImage2D:Q,texImage3D:vt,pixelStorei:Tt,getParameter:pt,updateUBOMapping:ut,uniformBlockBinding:wt,texStorage2D:N,texStorage3D:w,texSubImage2D:yt,texSubImage3D:ke,compressedTexSubImage2D:Jt,compressedTexSubImage3D:Kt,scissor:Ct,viewport:ot,reset:Ot}}function h_(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,y=new FinalizationRegistry(N=>g.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,w){return m?new OffscreenCanvas(N,w):vr("canvas")}function M(N,w,Q){let vt=1,pt=Kt(N);if((pt.width>Q||pt.height>Q)&&(vt=Q/Math.max(pt.width,pt.height)),vt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Tt=Math.floor(vt*pt.width),Ct=Math.floor(vt*pt.height);u===void 0&&(u=x(Tt,Ct));let ot=w?x(Tt,Ct):u;return ot.width=Tt,ot.height=Ct,ot.getContext("2d").drawImage(N,0,0,Tt,Ct),ne("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Tt+"x"+Ct+")."),ot}else return"data"in N&&ne("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),N;return N}function L(N){return N.type===li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function A(N){r.generateMipmap(N)}function R(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(N,w,Q,vt,pt,Tt=!1){if(N!==null){if(r[N]!==void 0)return r[N];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ct;vt&&(Ct=t.get("EXT_texture_norm16"),Ct||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=w;if(w===r.RED&&(Q===r.FLOAT&&(ot=r.R32F),Q===r.HALF_FLOAT&&(ot=r.R16F),Q===r.UNSIGNED_BYTE&&(ot=r.R8),Q===r.UNSIGNED_SHORT&&Ct&&(ot=Ct.R16_EXT),Q===r.SHORT&&Ct&&(ot=Ct.R16_SNORM_EXT)),w===r.RED_INTEGER&&(Q===r.UNSIGNED_BYTE&&(ot=r.R8UI),Q===r.UNSIGNED_SHORT&&(ot=r.R16UI),Q===r.UNSIGNED_INT&&(ot=r.R32UI),Q===r.BYTE&&(ot=r.R8I),Q===r.SHORT&&(ot=r.R16I),Q===r.INT&&(ot=r.R32I)),w===r.RG&&(Q===r.FLOAT&&(ot=r.RG32F),Q===r.HALF_FLOAT&&(ot=r.RG16F),Q===r.UNSIGNED_BYTE&&(ot=r.RG8),Q===r.UNSIGNED_SHORT&&Ct&&(ot=Ct.RG16_EXT),Q===r.SHORT&&Ct&&(ot=Ct.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(Q===r.UNSIGNED_BYTE&&(ot=r.RG8UI),Q===r.UNSIGNED_SHORT&&(ot=r.RG16UI),Q===r.UNSIGNED_INT&&(ot=r.RG32UI),Q===r.BYTE&&(ot=r.RG8I),Q===r.SHORT&&(ot=r.RG16I),Q===r.INT&&(ot=r.RG32I)),w===r.RGB_INTEGER&&(Q===r.UNSIGNED_BYTE&&(ot=r.RGB8UI),Q===r.UNSIGNED_SHORT&&(ot=r.RGB16UI),Q===r.UNSIGNED_INT&&(ot=r.RGB32UI),Q===r.BYTE&&(ot=r.RGB8I),Q===r.SHORT&&(ot=r.RGB16I),Q===r.INT&&(ot=r.RGB32I)),w===r.RGBA_INTEGER&&(Q===r.UNSIGNED_BYTE&&(ot=r.RGBA8UI),Q===r.UNSIGNED_SHORT&&(ot=r.RGBA16UI),Q===r.UNSIGNED_INT&&(ot=r.RGBA32UI),Q===r.BYTE&&(ot=r.RGBA8I),Q===r.SHORT&&(ot=r.RGBA16I),Q===r.INT&&(ot=r.RGBA32I)),w===r.RGB&&(Q===r.UNSIGNED_SHORT&&Ct&&(ot=Ct.RGB16_EXT),Q===r.SHORT&&Ct&&(ot=Ct.RGB16_SNORM_EXT),Q===r.UNSIGNED_INT_5_9_9_9_REV&&(ot=r.RGB9_E5),Q===r.UNSIGNED_INT_10F_11F_11F_REV&&(ot=r.R11F_G11F_B10F)),w===r.RGBA){let ut=Tt?$r:we.getTransfer(pt);Q===r.FLOAT&&(ot=r.RGBA32F),Q===r.HALF_FLOAT&&(ot=r.RGBA16F),Q===r.UNSIGNED_BYTE&&(ot=ut===Ue?r.SRGB8_ALPHA8:r.RGBA8),Q===r.UNSIGNED_SHORT&&Ct&&(ot=Ct.RGBA16_EXT),Q===r.SHORT&&Ct&&(ot=Ct.RGBA16_SNORM_EXT),Q===r.UNSIGNED_SHORT_4_4_4_4&&(ot=r.RGBA4),Q===r.UNSIGNED_SHORT_5_5_5_1&&(ot=r.RGB5_A1)}return(ot===r.R16F||ot===r.R32F||ot===r.RG16F||ot===r.RG32F||ot===r.RGBA16F||ot===r.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(N,w){let Q;return N?w===null||w===ai||w===Xs?Q=r.DEPTH24_STENCIL8:w===li?Q=r.DEPTH32F_STENCIL8:w===Cr&&(Q=r.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ai||w===Xs?Q=r.DEPTH_COMPONENT24:w===li?Q=r.DEPTH_COMPONENT32F:w===Cr&&(Q=r.DEPTH_COMPONENT16),Q}function C(N,w){return L(N)===!0||N.isFramebufferTexture&&N.minFilter!==Xe&&N.minFilter!==vn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function d(N){let w=new WeakRef(N);n.get(N).__ref=w,g.add(w),y.register(N,w,w)}function U(N){let w=n.get(N).__ref;w!==void 0&&(g.delete(w),y.unregister(w))}function X(N){D(N.target)}function K(N){F(N.target)}function D(N){N.removeEventListener("dispose",X),U(N),O(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&f.delete(N)}function F(N){N.removeEventListener("dispose",K),U(N),nt(N)}function W(){for(let N of g){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?F(w):D(w))}g.clear(),f.clear()}function O(N){let w=n.get(N);if(w.__webglInit===void 0)return;let Q=N.source,vt=p.get(Q);if(vt){let pt=vt[w.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&k(N),Object.keys(vt).length===0&&p.delete(Q)}n.remove(N)}function k(N){let w=n.get(N);r.deleteTexture(w.__webglTexture);let Q=N.source,vt=p.get(Q);delete vt[w.__cacheKey],o.memory.textures--}function nt(N){let w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Q=N.depthTexture;if(Q&&Q.renderTarget===N&&D(Q),N.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(w.__webglFramebuffer[pt]))for(let Tt=0;Tt<w.__webglFramebuffer[pt].length;Tt++)r.deleteFramebuffer(w.__webglFramebuffer[pt][Tt]);else r.deleteFramebuffer(w.__webglFramebuffer[pt]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[pt])}else{if(Array.isArray(w.__webglFramebuffer))for(let pt=0;pt<w.__webglFramebuffer.length;pt++)r.deleteFramebuffer(w.__webglFramebuffer[pt]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let pt=0;pt<w.__webglColorRenderbuffer.length;pt++)w.__webglColorRenderbuffer[pt]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[pt]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let vt=N.textures;for(let pt=0,Tt=vt.length;pt<Tt;pt++){let Ct=n.get(vt[pt]);Ct.__webglTexture&&(r.deleteTexture(Ct.__webglTexture),o.memory.textures--),n.remove(vt[pt])}n.remove(N)}let $=0;function ct(){$=0}function Mt(){return $}function gt(N){$=N}function ee(){let N=$;return N>=i.maxTextures&&ne("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),$+=1,N}function ht(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function Rt(N,w){let Q=n.get(N);if(N.isVideoTexture&&ke(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Q.__version!==N.version){let vt=N.image;if(vt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{De(Q,N,w);return}}else N.isExternalTexture&&(Q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,Q.__webglTexture,r.TEXTURE0+w)}function Bt(N,w){let Q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){De(Q,N,w);return}else N.isExternalTexture&&(Q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,Q.__webglTexture,r.TEXTURE0+w)}function Vt(N,w){let Q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){De(Q,N,w);return}e.bindTexture(r.TEXTURE_3D,Q.__webglTexture,r.TEXTURE0+w)}function At(N,w){let Q=n.get(N);if(N.version>0&&Q.__version!==N.version){je(Q,N,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture,r.TEXTURE0+w)}let ie={[xr]:r.REPEAT,[Ni]:r.CLAMP_TO_EDGE,[Aa]:r.MIRRORED_REPEAT},We={[Xe]:r.NEAREST,[Ya]:r.NEAREST_MIPMAP_NEAREST,[mh]:r.NEAREST_MIPMAP_LINEAR,[vn]:r.LINEAR,[Wd]:r.LINEAR_MIPMAP_NEAREST,[Ai]:r.LINEAR_MIPMAP_LINEAR},Dt={[jd]:r.NEVER,[Ah]:r.ALWAYS,[Zd]:r.LESS,[Sh]:r.LEQUAL,[$d]:r.EQUAL,[wh]:r.GEQUAL,[Jd]:r.GREATER,[Kd]:r.NOTEQUAL};function ce(N,w){let Q=w.magFilter,vt=w.minFilter;if(w.type===li&&w.format!==Di&&w.format!==zi&&t.has("OES_texture_float_linear")===!1&&((Q!==Xe||vt!==Xe&&vt!==Ya)&&Fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Xe,vt=vt!==Xe&&vt!==vn&&w.mipmaps.length>0?Ya:Xe),r.texParameteri(N,r.TEXTURE_WRAP_S,ie[w.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,ie[w.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,ie[w.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,We[Q]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,We[vt]),w.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,Dt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Xe||w.minFilter!==mh&&w.minFilter!==Ai||w.type===li&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(N,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Le(N,w){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",X),d(w));let vt=w.source,pt=p.get(vt);pt===void 0&&(pt={},p.set(vt,pt));let Tt=ht(w);if(Tt!==N.__cacheKey){pt[Tt]===void 0&&(pt[Tt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),pt[Tt].usedTimes++;let Ct=pt[N.__cacheKey];Ct!==void 0&&(pt[N.__cacheKey].usedTimes--,Ct.usedTimes===0&&k(w)),N.__cacheKey=Tt,N.__webglTexture=pt[Tt].texture}return Q}function ae(N,w,Q){return Math.floor(Math.floor(N/Q)/w)}function Ye(N,w,Q,vt){let Tt=N.updateRanges;if(Tt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,Q,vt,w.data);else{Tt.sort((Ot,z)=>Ot.start-z.start);let Ct=0;for(let Ot=1;Ot<Tt.length;Ot++){let z=Tt[Ct],at=Tt[Ot],mt=z.start+z.count,_t=ae(at.start,w.width,4),It=ae(z.start,w.width,4);at.start<=mt+1&&_t===It&&ae(at.start+at.count-1,w.width,4)===_t?z.count=Math.max(z.count,at.start+at.count-z.start):(++Ct,Tt[Ct]=at)}Tt.length=Ct+1;let ot=e.getParameter(r.UNPACK_ROW_LENGTH),ut=e.getParameter(r.UNPACK_SKIP_PIXELS),wt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let Ot=0,z=Tt.length;Ot<z;Ot++){let at=Tt[Ot],mt=Math.floor(at.start/4),_t=Math.ceil(at.count/4),It=mt%w.width,ft=Math.floor(mt/w.width),B=_t,P=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,It),e.pixelStorei(r.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(r.TEXTURE_2D,0,It,ft,B,P,Q,vt,w.data)}N.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,ot),e.pixelStorei(r.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(r.UNPACK_SKIP_ROWS,wt)}}function De(N,w,Q){let vt=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(vt=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(vt=r.TEXTURE_3D);let pt=Le(N,w),Tt=w.source;e.bindTexture(vt,N.__webglTexture,r.TEXTURE0+Q);let Ct=n.get(Tt);if(Tt.version!==Ct.__version||pt===!0){if(e.activeTexture(r.TEXTURE0+Q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let P=we.getPrimaries(we.workingColorSpace),G=w.colorSpace===rs?null:we.getPrimaries(w.colorSpace),H=w.colorSpace===rs||P===G?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,H)}e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let ut=M(w.image,!1,i.maxTextureSize);ut=Jt(w,ut);let wt=s.convert(w.format,w.colorSpace),Ot=s.convert(w.type),z=E(w.internalFormat,wt,Ot,w.normalized,w.colorSpace,w.isVideoTexture);ce(vt,w);let at,mt=w.mipmaps,_t=w.isVideoTexture!==!0,It=Ct.__version===void 0||pt===!0,ft=Tt.dataReady,B=C(w,ut);if(w.isDepthTexture)z=v(w.format===zi,w.type),It&&(_t?e.texStorage2D(r.TEXTURE_2D,1,z,ut.width,ut.height):e.texImage2D(r.TEXTURE_2D,0,z,ut.width,ut.height,0,wt,Ot,null));else if(w.isDataTexture)if(mt.length>0){_t&&It&&e.texStorage2D(r.TEXTURE_2D,B,z,mt[0].width,mt[0].height);for(let P=0,G=mt.length;P<G;P++)at=mt[P],_t?ft&&e.texSubImage2D(r.TEXTURE_2D,P,0,0,at.width,at.height,wt,Ot,at.data):e.texImage2D(r.TEXTURE_2D,P,z,at.width,at.height,0,wt,Ot,at.data);w.generateMipmaps=!1}else _t?(It&&e.texStorage2D(r.TEXTURE_2D,B,z,ut.width,ut.height),ft&&Ye(w,ut,wt,Ot)):e.texImage2D(r.TEXTURE_2D,0,z,ut.width,ut.height,0,wt,Ot,ut.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_t&&It&&e.texStorage3D(r.TEXTURE_2D_ARRAY,B,z,mt[0].width,mt[0].height,ut.depth);for(let P=0,G=mt.length;P<G;P++)if(at=mt[P],w.format!==Ti)if(wt!==null)if(_t){if(ft)if(w.layerUpdates.size>0){let H=Nh(at.width,at.height,w.format,w.type);for(let Y of w.layerUpdates){let it=at.data.subarray(Y*H/at.data.BYTES_PER_ELEMENT,(Y+1)*H/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,P,0,0,Y,at.width,at.height,1,wt,it)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,P,0,0,0,at.width,at.height,ut.depth,wt,at.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,P,z,at.width,at.height,ut.depth,0,at.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?ft&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,P,0,0,0,at.width,at.height,ut.depth,wt,Ot,at.data):e.texImage3D(r.TEXTURE_2D_ARRAY,P,z,at.width,at.height,ut.depth,0,wt,Ot,at.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{_t&&It&&e.texStorage2D(r.TEXTURE_2D,B,z,mt[0].width,mt[0].height);for(let P=0,G=mt.length;P<G;P++)at=mt[P],w.format!==Ti?wt!==null?_t?ft&&e.compressedTexSubImage2D(r.TEXTURE_2D,P,0,0,at.width,at.height,wt,at.data):e.compressedTexImage2D(r.TEXTURE_2D,P,z,at.width,at.height,0,at.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?ft&&e.texSubImage2D(r.TEXTURE_2D,P,0,0,at.width,at.height,wt,Ot,at.data):e.texImage2D(r.TEXTURE_2D,P,z,at.width,at.height,0,wt,Ot,at.data)}else if(w.isDataArrayTexture)if(_t){if(It&&e.texStorage3D(r.TEXTURE_2D_ARRAY,B,z,ut.width,ut.height,ut.depth),ft)if(w.layerUpdates.size>0){let P=Nh(ut.width,ut.height,w.format,w.type);for(let G of w.layerUpdates){let H=ut.data.subarray(G*P/ut.data.BYTES_PER_ELEMENT,(G+1)*P/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,G,ut.width,ut.height,1,wt,Ot,H)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,wt,Ot,ut.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,z,ut.width,ut.height,ut.depth,0,wt,Ot,ut.data);else if(w.isData3DTexture)_t?(It&&e.texStorage3D(r.TEXTURE_3D,B,z,ut.width,ut.height,ut.depth),ft&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,wt,Ot,ut.data)):e.texImage3D(r.TEXTURE_3D,0,z,ut.width,ut.height,ut.depth,0,wt,Ot,ut.data);else if(w.isFramebufferTexture){if(It)if(_t)e.texStorage2D(r.TEXTURE_2D,B,z,ut.width,ut.height);else{let P=ut.width,G=ut.height;for(let H=0;H<B;H++)e.texImage2D(r.TEXTURE_2D,H,z,P,G,0,wt,Ot,null),P>>=1,G>>=1}}else if(w.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let P=r.canvas;if(P.getAttribute("content")!=="drawable"&&P.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==P){P.appendChild(ut),f.add(w),P.onpaint=it=>{let rt=it.changedElements;for(let bt of f)rt.includes(bt.image)&&(bt.needsUpdate=!0)},P.requestPaint();return}let G;try{G=P.getElementImageDefaultSize(ut)}catch(it){if(it.name!=="InvalidStateError")throw it;P.requestPaint();return}let H=Math.ceil(G.width),Y=Math.ceil(G.height);if(H===0||Y===0)return;(It||N.__width!==H||N.__height!==Y)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,H,Y,0,r.RGBA,r.UNSIGNED_BYTE,null),N.__width=H,N.__height=Y),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,ut,{width:H,height:Y}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(mt.length>0){if(_t&&It){let P=Kt(mt[0]);e.texStorage2D(r.TEXTURE_2D,B,z,P.width,P.height)}for(let P=0,G=mt.length;P<G;P++)at=mt[P],_t?ft&&e.texSubImage2D(r.TEXTURE_2D,P,0,0,wt,Ot,at):e.texImage2D(r.TEXTURE_2D,P,z,wt,Ot,at);w.generateMipmaps=!1}else if(_t){if(It){let P=Kt(ut);e.texStorage2D(r.TEXTURE_2D,B,z,P.width,P.height)}ft&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,wt,Ot,ut)}else e.texImage2D(r.TEXTURE_2D,0,z,wt,Ot,ut);L(w)&&w.mipmapsAutoUpdate===!0&&A(vt),Ct.__version=Tt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function je(N,w,Q){if(w.image.length!==6)return;let vt=Le(N,w),pt=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+Q);let Tt=n.get(pt);if(pt.version!==Tt.__version||vt===!0){e.activeTexture(r.TEXTURE0+Q);let Ct=we.getPrimaries(we.workingColorSpace),ot=w.colorSpace===rs?null:we.getPrimaries(w.colorSpace),ut=w.colorSpace===rs||Ct===ot?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let wt=w.isCompressedTexture||w.image[0].isCompressedTexture,Ot=w.image[0]&&w.image[0].isDataTexture,z=[];for(let Y=0;Y<6;Y++)!wt&&!Ot?z[Y]=M(w.image[Y],!0,i.maxCubemapSize):z[Y]=Ot?w.image[Y].image:w.image[Y],z[Y]=Jt(w,z[Y]);let at=z[0],mt=s.convert(w.format,w.colorSpace),_t=s.convert(w.type),It=E(w.internalFormat,mt,_t,w.normalized,w.colorSpace),ft=w.isVideoTexture!==!0,B=Tt.__version===void 0||vt===!0,P=pt.dataReady,G=C(w,at);ce(r.TEXTURE_CUBE_MAP,w);let H;if(w.isDepthTexture){if(It=v(w.format===zi,w.type),B)if(ft)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,It,at.width,at.height);else for(let Y=0;Y<6;Y++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,It,at.width,at.height,0,mt,_t,null)}else if(wt){ft&&B&&e.texStorage2D(r.TEXTURE_CUBE_MAP,G,It,at.width,at.height);for(let Y=0;Y<6;Y++){H=z[Y].mipmaps;for(let it=0;it<H.length;it++){let rt=H[it];w.format!==Ti?mt!==null?ft?P&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it,0,0,rt.width,rt.height,mt,rt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it,It,rt.width,rt.height,0,rt.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?P&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it,0,0,rt.width,rt.height,mt,_t,rt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it,It,rt.width,rt.height,0,mt,_t,rt.data)}}}else{if(H=w.mipmaps,ft&&B){H.length>0&&G++;let Y=Kt(z[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,G,It,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(Ot){ft?P&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,z[Y].width,z[Y].height,mt,_t,z[Y].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,It,z[Y].width,z[Y].height,0,mt,_t,z[Y].data);for(let it=0;it<H.length;it++){let bt=H[it].image[Y].image;ft?P&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it+1,0,0,bt.width,bt.height,mt,_t,bt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it+1,It,bt.width,bt.height,0,mt,_t,bt.data)}}else{ft?P&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,mt,_t,z[Y]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,It,mt,_t,z[Y]);for(let it=0;it<H.length;it++){let rt=H[it];ft?P&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it+1,0,0,mt,_t,rt.image[Y]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it+1,It,mt,_t,rt.image[Y])}}}L(w)&&w.mipmapsAutoUpdate===!0&&A(r.TEXTURE_CUBE_MAP),Tt.__version=pt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function le(N,w,Q,vt,pt,Tt){let Ct=s.convert(Q.format,Q.colorSpace),ot=s.convert(Q.type),ut=E(Q.internalFormat,Ct,ot,Q.normalized,Q.colorSpace),wt=n.get(w),Ot=n.get(Q);if(Ot.__renderTarget=w,!wt.__hasExternalTextures){let z=Math.max(1,w.width>>Tt),at=Math.max(1,w.height>>Tt);pt===r.TEXTURE_3D||pt===r.TEXTURE_2D_ARRAY?e.texImage3D(pt,Tt,ut,z,at,w.depth,0,Ct,ot,null):e.texImage2D(pt,Tt,ut,z,at,0,Ct,ot,null)}e.bindFramebuffer(r.FRAMEBUFFER,N),yt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,vt,pt,Ot.__webglTexture,0,Ne(w)):(pt===r.TEXTURE_2D||pt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,vt,pt,Ot.__webglTexture,Tt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function hn(N,w,Q){if(r.bindRenderbuffer(r.RENDERBUFFER,N),w.depthBuffer){let vt=w.depthTexture,pt=vt&&vt.isDepthTexture?vt.type:null,Tt=v(w.stencilBuffer,pt),Ct=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;yt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ne(w),Tt,w.width,w.height):Q?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ne(w),Tt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Tt,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ct,r.RENDERBUFFER,N)}else{let vt=w.textures;for(let pt=0;pt<vt.length;pt++){let Tt=vt[pt],Ct=s.convert(Tt.format,Tt.colorSpace),ot=s.convert(Tt.type),ut=E(Tt.internalFormat,Ct,ot,Tt.normalized,Tt.colorSpace);yt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ne(w),ut,w.width,w.height):Q?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ne(w),ut,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ut,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ze(N,w,Q){let vt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(w.depthTexture);pt.__renderTarget=w;let Tt=vt?w.depthTexture.image[0]:w.depthTexture.image;(!pt.__webglTexture||Tt.width!==w.width||Tt.height!==w.height)&&(Tt.width=w.width,Tt.height=w.height,w.depthTexture.needsUpdate=!0),vt?At(w.depthTexture,0):Rt(w.depthTexture,0);let Ct=pt.__webglTexture,ot=Ne(w),ut=vt?r.TEXTURE_CUBE_MAP_POSITIVE_X+Q:r.TEXTURE_2D,wt=w.depthTexture.format===zi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Di)yt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,wt,ut,Ct,0,ot):r.framebufferTexture2D(r.FRAMEBUFFER,wt,ut,Ct,0);else if(w.depthTexture.format===zi)yt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,wt,ut,Ct,0,ot):r.framebufferTexture2D(r.FRAMEBUFFER,wt,ut,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(N){let w=n.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let vt=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),vt){let pt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,vt.removeEventListener("dispose",pt)};vt.addEventListener("dispose",pt),w.__depthDisposeCallback=pt}w.__boundDepthTexture=vt}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(Q)for(let vt=0;vt<6;vt++)Ze(w.__webglFramebuffer[vt],N,vt);else N.texture.mipmaps.length>0?Ze(w.__webglFramebuffer[0],N,0):Ze(w.__webglFramebuffer,N,0);else if(Q){w.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[vt]),w.__webglDepthbuffer[vt]===void 0)w.__webglDepthbuffer[vt]=r.createRenderbuffer(),hn(w.__webglDepthbuffer[vt],N,!1);else{let pt=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=w.__webglDepthbuffer[vt];r.bindRenderbuffer(r.RENDERBUFFER,Tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,pt,r.RENDERBUFFER,Tt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),hn(w.__webglDepthbuffer,N,!1);else{let pt=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,pt,r.RENDERBUFFER,Tt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Mn(N,w,Q){let vt=n.get(N);w!==void 0&&le(vt.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Q!==void 0&&Ve(N)}function Pn(N){let w=N.texture,Q=n.get(N),vt=n.get(w);N.addEventListener("dispose",K),d(N);let pt=N.textures,Tt=N.isWebGLCubeRenderTarget===!0,Ct=pt.length>1;if(Ct||(vt.__webglTexture===void 0&&(vt.__webglTexture=r.createTexture()),vt.__version=w.version,o.memory.textures++),Tt){Q.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(w.mipmaps.length>0){Q.__webglFramebuffer[ot]=[];for(let ut=0;ut<w.mipmaps.length;ut++)Q.__webglFramebuffer[ot][ut]=r.createFramebuffer()}else Q.__webglFramebuffer[ot]=r.createFramebuffer()}else{if(w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ot=0;ot<w.mipmaps.length;ot++)Q.__webglFramebuffer[ot]=r.createFramebuffer()}else Q.__webglFramebuffer=r.createFramebuffer();if(Ct)for(let ot=0,ut=pt.length;ot<ut;ot++){let wt=n.get(pt[ot]);wt.__webglTexture===void 0&&(wt.__webglTexture=r.createTexture(),o.memory.textures++)}if(N.samples>0&&yt(N)===!1){Q.__webglMultisampledFramebuffer=r.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ot=0;ot<pt.length;ot++){let ut=pt[ot];Q.__webglColorRenderbuffer[ot]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Q.__webglColorRenderbuffer[ot]);let wt=s.convert(ut.format,ut.colorSpace),Ot=s.convert(ut.type),z=E(ut.internalFormat,wt,Ot,ut.normalized,ut.colorSpace,N.isXRRenderTarget===!0),at=Ne(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,at,z,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ot,r.RENDERBUFFER,Q.__webglColorRenderbuffer[ot])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=r.createRenderbuffer(),hn(Q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(r.TEXTURE_CUBE_MAP,vt.__webglTexture),ce(r.TEXTURE_CUBE_MAP,w);for(let ot=0;ot<6;ot++)if(w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)le(Q.__webglFramebuffer[ot][ut],N,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ut);else le(Q.__webglFramebuffer[ot],N,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);L(w)?A(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let ot=0,ut=pt.length;ot<ut;ot++){let wt=pt[ot],Ot=n.get(wt),z=r.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(z,Ot.__webglTexture),ce(z,wt),le(Q.__webglFramebuffer,N,wt,r.COLOR_ATTACHMENT0+ot,z,0),L(wt)&&A(z)}e.unbindTexture()}else{let ot=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ot=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ot,vt.__webglTexture),ce(ot,w),w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)le(Q.__webglFramebuffer[ut],N,w,r.COLOR_ATTACHMENT0,ot,ut);else le(Q.__webglFramebuffer,N,w,r.COLOR_ATTACHMENT0,ot,0);L(w)?A(ot):w.mipmaps.length>0&&r.texParameteri(ot,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Ve(N)}function j(N){let w=N.textures;for(let Q=0,vt=w.length;Q<vt;Q++){let pt=w[Q];if(L(pt)&&pt.mipmapsAutoUpdate===!0){let Tt=R(N),Ct=n.get(pt).__webglTexture;e.bindTexture(Tt,Ct),A(Tt),e.unbindTexture()}}}let fn=[];function Ce(N){if(N.samples>0){if(yt(N)===!1){let w=N.textures,Q=N.width,vt=N.height,pt=r.COLOR_BUFFER_BIT,Tt=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ct=n.get(N),ot=w.length>1;if(ot)for(let wt=0;wt<w.length;wt++)e.bindFramebuffer(r.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Ct.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let wt=0;wt<w.length;wt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(pt|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(pt|=r.STENCIL_BUFFER_BIT)),ot){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ct.__webglColorRenderbuffer[wt]);let Ot=n.get(w[wt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ot,0)}r.blitFramebuffer(0,0,Q,vt,0,0,Q,vt,pt,r.NEAREST),l===!0&&(fn.length=0,fn.push(r.COLOR_ATTACHMENT0+wt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&fn.push(Tt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,fn))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ot)for(let wt=0;wt<w.length;wt++){e.bindFramebuffer(r.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.RENDERBUFFER,Ct.__webglColorRenderbuffer[wt]);let Ot=n.get(w[wt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Ct.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.TEXTURE_2D,Ot,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Ne(N){return Math.min(i.maxSamples,N.samples)}function yt(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ke(N){let w=o.render.frame;h.get(N)!==w&&(h.set(N,w),N.update())}function Jt(N,w){let Q=N.colorSpace,vt=N.format,pt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==Zr&&Q!==rs&&(we.getTransfer(Q)===Ue?(vt!==Ti||pt!==oi)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",Q)),w}function Kt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=ct,this.getTextureUnits=Mt,this.setTextureUnits=gt,this.setTexture2D=Rt,this.setTexture2DArray=Bt,this.setTexture3D=Vt,this.setTextureCube=At,this.rebindTextures=Mn,this.setupRenderTarget=Pn,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=le,this.useMultisampledRTT=yt,this.dispose=W}function u_(r,t){function e(n,i=rs){let s,o=we.getTransfer(i);if(n===oi)return r.UNSIGNED_BYTE;if(n===Za)return r.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return r.UNSIGNED_SHORT_5_5_5_1;if(n===vh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===_h)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return r.BYTE;if(n===xh)return r.SHORT;if(n===Cr)return r.UNSIGNED_SHORT;if(n===ja)return r.INT;if(n===ai)return r.UNSIGNED_INT;if(n===li)return r.FLOAT;if(n===Ei)return r.HALF_FLOAT;if(n===yh)return r.ALPHA;if(n===Mh)return r.RGB;if(n===Ti)return r.RGBA;if(n===Di)return r.DEPTH_COMPONENT;if(n===zi)return r.DEPTH_STENCIL;if(n===Ja)return r.RED;if(n===Ka)return r.RED_INTEGER;if(n===As)return r.RG;if(n===Qa)return r.RG_INTEGER;if(n===tl)return r.RGBA_INTEGER;if(n===mo||n===go||n===xo||n===vo)if(o===Ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===mo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===mo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===el)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===ol||n===al||n===ll||n===cl||n===_o||n===hl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===rl||n===ol)return o===Ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===al)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ll)return s.COMPRESSED_R11_EAC;if(n===cl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===_o)return s.COMPRESSED_RG11_EAC;if(n===hl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml||n===bl||n===Sl||n===wl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ul)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===El||n===Tl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Al)return o===Ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===El)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Rl||n===yo||n===Il)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Cl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f_=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ro(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _n({vertexShader:d_,fragmentShader:f_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nn(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends Ui{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new Hh,x={},M=e.getContextAttributes(),L=null,A=null,R=[],E=[],v=new de,C=null,d=null,U=new Wn;U.viewport=new Ie;let X=new Wn;X.viewport=new Ie;let K=[U,X],D=new Xa,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let Rt=R[ht];return Rt===void 0&&(Rt=new br,R[ht]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(ht){let Rt=R[ht];return Rt===void 0&&(Rt=new br,R[ht]=Rt),Rt.getGripSpace()},this.getHand=function(ht){let Rt=R[ht];return Rt===void 0&&(Rt=new br,R[ht]=Rt),Rt.getHandSpace()};function O(ht){let Rt=E.indexOf(ht.inputSource);if(Rt===-1)return;let Bt=R[Rt];Bt!==void 0&&(Bt.update(ht.inputSource,ht.frame,c||o),Bt.dispatchEvent({type:ht.type,data:ht.inputSource}))}function k(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",nt);for(let ht=0;ht<R.length;ht++){let Rt=E[ht];Rt!==null&&(E[ht]=null,R[ht].disconnect(Rt))}F=null,W=null,m.reset();for(let ht in x)delete x[ht];if(t.setRenderTarget(L),p=null,u=null,f=null,i=null,A=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(v.width,v.height,!1),d!==null){let ht=d.camera;ht.fov=d.fov,ht.zoom=d.zoom,ht.updateProjectionMatrix(),d=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){s=ht,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){a=ht,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ht){c=ht},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ht){if(i=ht,i!==null){if(L=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",k),i.addEventListener("inputsourceschange",nt),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,Vt=null,At=null;M.depth&&(At=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=M.stencil?zi:Di,Vt=M.stencil?Xs:ai);let ie={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(ie),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new zn(u.textureWidth,u.textureHeight,{format:Ti,type:oi,depthTexture:new wi(u.textureWidth,u.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Bt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,e,Bt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new zn(p.framebufferWidth,p.framebufferHeight,{format:Ti,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(ht){for(let Rt=0;Rt<ht.removed.length;Rt++){let Bt=ht.removed[Rt],Vt=E.indexOf(Bt);Vt>=0&&(E[Vt]=null,R[Vt].disconnect(Bt))}for(let Rt=0;Rt<ht.added.length;Rt++){let Bt=ht.added[Rt],Vt=E.indexOf(Bt);if(Vt===-1){for(let ie=0;ie<R.length;ie++)if(ie>=E.length){E.push(Bt),Vt=ie;break}else if(E[ie]===null){E[ie]=Bt,Vt=ie;break}if(Vt===-1)break}let At=R[Vt];At&&At.connect(Bt)}}function $(ht,Rt){Rt===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(Rt.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(i===null)return;let Rt=ht.near,Bt=ht.far;m.texture!==null&&(m.depthNear>0&&(Rt=m.depthNear),m.depthFar>0&&(Bt=m.depthFar)),D.near=X.near=U.near=Rt,D.far=X.far=U.far=Bt,(F!==D.near||W!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,W=D.far),D.layers.mask=ht.layers.mask|6,U.layers.mask=D.layers.mask&-5,X.layers.mask=D.layers.mask&-3;let Vt=ht.parent,At=D.cameras;$(D,Vt);for(let ie=0;ie<At.length;ie++)$(At[ie],Vt);D.projectionMatrix.copy(U.projectionMatrix),D.projectionMatrixInverse.copy(U.projectionMatrixInverse),d===null&&ht.isPerspectiveCamera&&(d={camera:ht,fov:ht.fov,zoom:ht.zoom}),ct(ht,D,Vt)};function ct(ht,Rt,Bt){Bt===null?ht.matrix.copy(Rt.matrixWorld):(ht.matrix.copy(Bt.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(Rt.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(Rt.projectionMatrix),ht.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=Ta*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ht){l=ht,u!==null&&(u.fixedFoveation=ht),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ht)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(ht){return x[ht]};let Mt=null;function gt(ht,Rt){if(h=Rt.getViewerPose(c||o),g=Rt,h!==null){let Bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let Vt=!1;Bt.length!==D.cameras.length&&(D.cameras.length=0,Vt=!0);for(let Dt=0;Dt<Bt.length;Dt++){let ce=Bt[Dt],Le=null;if(p!==null)Le=p.getViewport(ce);else{let Ye=f.getViewSubImage(u,ce);Le=Ye.viewport,Dt===0&&(t.setRenderTargetTextures(A,Ye.colorTexture,Ye.depthStencilTexture),t.setRenderTarget(A))}let ae=K[Dt];ae===void 0&&(ae=new Wn,ae.layers.enable(Dt),ae.viewport=new Ie,K[Dt]=ae),ae.matrix.fromArray(ce.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ce.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Le.x,Le.y,Le.width,Le.height),Dt===0&&(D.matrix.copy(ae.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Vt===!0&&D.cameras.push(ae)}let At=i.enabledFeatures;if(At&&At.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Dt=f.getDepthInformation(Bt[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(Dt,i.renderState)}if(At&&At.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Dt=0;Dt<Bt.length;Dt++){let ce=Bt[Dt].camera;if(ce){let Le=x[ce];Le||(Le=new ro,x[ce]=Le);let ae=f.getCameraImage(ce);Le.sourceTexture=ae}}}}for(let Bt=0;Bt<R.length;Bt++){let Vt=E[Bt],At=R[Bt];Vt!==null&&At!==void 0&&At.update(Vt,Rt,c||o)}Mt&&Mt(ht,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),g=null}let ee=new If;ee.setAnimationLoop(gt),this.setAnimationLoop=function(ht){Mt=ht},this.dispose=function(){}}},p_=new Ee,Vf=new oe;Vf.set(-1,0,0,0,1,0,0,0,1);function m_(r,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Ih(r)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,M,L,A){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(m,x):x.isMeshLambertMaterial?(s(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(m,x),f(m,x)):x.isMeshPhongMaterial?(s(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(m,x),u(m,x),x.isMeshPhysicalMaterial&&p(m,x,A)):x.isMeshMatcapMaterial?(s(m,x),g(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),y(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,M,L):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Xn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Xn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=t.get(x),L=M.envMap,A=M.envMapRotation;L&&(m.envMap.value=L,m.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(A)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vf),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,M,L){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=L*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Xn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let M=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function g_(r,t,e,n){let i={},s={};function o(M,L){let A=L.program;n.uniformBlockBinding(M,A,i[M.id])}function a(M,L){let A=i[M.id];A===void 0&&(g(M),A=l(M),i[M.id]=A,M.addEventListener("dispose",m));let R=L.program;n.updateUBOMapping(M,R);let E=t.render.frame;s[M.id]!==E&&(c(M),s[M.id]=E)}function l(M){let L=r.createBuffer(),A=M.__size,R=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,L),r.bufferData(r.UNIFORM_BUFFER,A,R),r.bindBuffer(r.UNIFORM_BUFFER,null),L}function c(M){let L=i[M.id],A=M.uniforms,R=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,L);for(let E=0,v=A.length;E<v;E++){let C=A[E];if(Array.isArray(C))for(let d=0,U=C.length;d<U;d++)h(C[d],E,d,R);else h(C,E,0,R)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(M,L,A,R){if(u(M,L,A,R)===!0){let E=M.__offset,v=M.value;if(Array.isArray(v)){let C=0;for(let d=0;d<v.length;d++){let U=v[d],X=y(U,!0);f(U,M.__data,C),C+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,M.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,M.__data)}}function f(M,L,A){typeof M=="number"||typeof M=="boolean"?L[A]=M:M.isMatrix3?(L[A]=M.elements[0],L[A+1]=M.elements[1],L[A+2]=M.elements[2],L[A+3]=0,L[A+4]=M.elements[3],L[A+5]=M.elements[4],L[A+6]=M.elements[5],L[A+7]=0,L[A+8]=M.elements[6],L[A+9]=M.elements[7],L[A+10]=M.elements[8],L[A+11]=0):ArrayBuffer.isView(M)?L.set(M.subarray(0,L.length-A),A):M.toArray(L,A)}function u(M,L,A,R){let E=M.value,v=L+"_"+A;if(Array.isArray(E)){R[v]===void 0&&(R[v]=[]);let C=R[v],d=!1;for(let U=0;U<E.length;U++)p(E[U],C,U)===!0&&(d=!0);return d}return p(E,R,v)}function p(M,L,A){if(L[A]===void 0)return typeof M=="number"||typeof M=="boolean"?L[A]=M:ArrayBuffer.isView(M)?L[A]=M.slice():L[A]=M.clone(),!0;{let R=L[A];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return L[A]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function g(M){let L=M.uniforms,A=0,R=16;for(let v=0,C=L.length;v<C;v++){let d=Array.isArray(L[v])?L[v]:[L[v]];for(let U=0,X=d.length;U<X;U++){let K=d[U],D=Array.isArray(K.value)?K.value:[K.value],F=Array.isArray(L[v])||Array.isArray(K.value),W=A;for(let k=0,nt=D.length;k<nt;k++){let $=D[k],ct=y($,F),Mt=A%R,gt=Mt%ct.boundary,ee=Mt+gt;A+=gt,ee!==0&&R-ee<ct.storage&&(A+=R-ee),k===0&&(W=A),A+=ct.storage}let O=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new O((A-W)/Float32Array.BYTES_PER_ELEMENT),K.__offset=W}}let E=A%R;return E>0&&(A+=R-E),M.__size=A,M.__cache={},this}function y(M,L){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=16,A.storage=48):M.isMatrix4?(A.boundary=16,A.storage=64):M.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",M),L===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(M){let L=M.target;L.removeEventListener("dispose",m),r.deleteBuffer(i[L.id]),delete i[L.id],delete s[L.id]}function x(){for(let M in i)r.deleteBuffer(i[M]);i={},s={}}return{bind:o,update:a,dispose:x}}var x_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function v_(){return Vi===null&&(Vi=new ns(x_,16,16,As,Ei),Vi.name="DFG_LUT",Vi.minFilter=vn,Vi.magFilter=vn,Vi.wrapS=Ni,Vi.wrapT=Ni,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var Bl=class{constructor(t={}){let{canvas:e=tf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=oi}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=p,m=new Set([tl,Qa,Ka]),x=new Set([oi,ai,Cr,Xs,Za,$a]),M=new Uint32Array(4),L=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,E=null,v=[],C=[],d=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,X=!1,K=null,D=null,F=null,W=null;this._outputColorSpace=Hn;let O=0,k=0,nt=null,$=-1,ct=null,Mt=new Ie,gt=new Ie,ee=null,ht=new Pe(0),Rt=0,Bt=e.width,Vt=e.height,At=1,ie=null,We=null,Dt=new Ie(0,0,Bt,Vt),ce=new Ie(0,0,Bt,Vt),Le=!1,ae=new Gs,Ye=new Pa,De=!1,je=!1,le=new Ee,hn=new J,Ze=new Ie,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mn=!1;function Pn(){return nt===null?At:1}let j=n;function fn(S,q){return e.getContext(S,q)}let Ce,Ne,yt,ke,Jt,Kt,N,w,Q,vt,pt,Tt,Ct,ot,ut,wt,Ot,z,at,mt,_t,It,ft;try{let S={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",G,!1),e.addEventListener("webglcontextrestored",H,!1),e.addEventListener("webglcontextcreationerror",Y,!1),j===null){let q="webgl2";if(j=fn(q,S),j===null)throw fn(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}B()}catch(S){throw e.removeEventListener("webglcontextlost",G,!1),e.removeEventListener("webglcontextrestored",H,!1),e.removeEventListener("webglcontextcreationerror",Y,!1),te("WebGLRenderer: "+S.message),S}function B(){Ce=new Rx(j),Ce.init(),_t=new u_(j,Ce),Ne=new vx(j,Ce,t,_t),yt=new c_(j,Ce),Ne.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),D=j.createFramebuffer(),F=j.createFramebuffer(),W=j.createFramebuffer(),ke=new Lx(j),Jt=new Zv,Kt=new h_(j,Ce,yt,Jt,Ne,_t,ke),N=new Cx(U),w=new Pm(j),It=new gx(j,w),Q=new Ix(j,w,ke,It),vt=new Fx(j,Q,w,It,ke),z=new Nx(j,Ne,Kt),ut=new _x(Jt),pt=new jv(U,N,Ce,Ne,It,ut),Tt=new m_(U,Jt),Ct=new Jv,ot=new i_(Ce),Ot=new mx(U,N,yt,vt,g,l),wt=new l_(U,vt,Ne),ft=new g_(j,ke,Ne,yt),at=new xx(j,Ce,ke),mt=new Px(j,Ce,ke),ke.programs=pt.programs,U.capabilities=Ne,U.extensions=Ce,U.properties=Jt,U.renderLists=Ct,U.shadowMap=wt,U.state=yt,U.info=ke}y!==oi&&(d=new Ux(y,e.width,e.height,a,i,s));let P=new Wh(U,j);this.xr=P,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let S=Ce.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ce.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(S){S===void 0||S===At||(At=S,this.setSize(Bt,Vt,!1))},this.getSize=function(S){return S.set(Bt,Vt)},this.setSize=function(S,q,st=!0){if(P.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Bt=S,Vt=q,e.width=Math.floor(S*At),e.height=Math.floor(q*At),st===!0&&(e.style.width=S+"px",e.style.height=q+"px"),d!==null&&d.setSize(e.width,e.height),this.setViewport(0,0,S,q)},this.getDrawingBufferSize=function(S){return S.set(Bt*At,Vt*At).floor()},this.setDrawingBufferSize=function(S,q,st){Bt=S,Vt=q,At=st,e.width=Math.floor(S*st),e.height=Math.floor(q*st),d!==null&&d.setSize(e.width,e.height),this.setViewport(0,0,S,q)},this.setEffects=function(S){if(y===oi){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let q=0;q<S.length;q++)if(S[q].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}d.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Mt)},this.getViewport=function(S){return S.copy(Dt)},this.setViewport=function(S,q,st,tt){S.isVector4?Dt.set(S.x,S.y,S.z,S.w):Dt.set(S,q,st,tt),yt.viewport(Mt.copy(Dt).multiplyScalar(Pn()).round())},this.getScissor=function(S){return S.copy(ce)},this.setScissor=function(S,q,st,tt){S.isVector4?ce.set(S.x,S.y,S.z,S.w):ce.set(S,q,st,tt),yt.scissor(gt.copy(ce).multiplyScalar(Pn()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(S){yt.setScissorTest(Le=S)},this.setOpaqueSort=function(S){ie=S},this.setTransparentSort=function(S){We=S},this.getClearColor=function(S){return S.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(S=!0,q=!0,st=!0){let tt=0;if(S){let et=!1;if(nt!==null){let St=nt.texture.format;et=m.has(St)}if(et){let St=nt.texture.type,kt=x.has(St),Et=Ot.getClearColor(),Nt=Ot.getClearAlpha(),Zt=Et.r,Qt=Et.g,xe=Et.b;kt?(M[0]=Zt,M[1]=Qt,M[2]=xe,M[3]=Nt,j.clearBufferuiv(j.COLOR,0,M)):(L[0]=Zt,L[1]=Qt,L[2]=xe,L[3]=Nt,j.clearBufferiv(j.COLOR,0,L))}else tt|=j.COLOR_BUFFER_BIT}q&&(tt|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(tt|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&j.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),K=S},this.dispose=function(){e.removeEventListener("webglcontextlost",G,!1),e.removeEventListener("webglcontextrestored",H,!1),e.removeEventListener("webglcontextcreationerror",Y,!1),d!==null&&d.dispose(),Ot.dispose(),Ct.dispose(),ot.dispose(),Kt.dispose(),Jt.dispose(),N.dispose(),vt.dispose(),Q.dispose(),It.dispose(),ft.dispose(),pt.dispose(),P.dispose(),P.removeEventListener("sessionstart",jt),P.removeEventListener("sessionend",ye),Ae.stop()};function G(S){S.preventDefault(),Th("WebGLRenderer: Context Lost."),X=!0}function H(){Th("WebGLRenderer: Context Restored."),X=!1;let S=ke.autoReset,q=wt.enabled,st=wt.autoUpdate,tt=wt.needsUpdate,et=wt.type;B(),ke.autoReset=S,wt.enabled=q,wt.autoUpdate=st,wt.needsUpdate=tt,wt.type=et}function Y(S){te("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function it(S){let q=S.target;q.removeEventListener("dispose",it),rt(q)}function rt(S){bt(S),Jt.remove(S)}function bt(S){let q=Jt.get(S).programs;q!==void 0&&(q.forEach(function(st){pt.releaseProgram(st)}),(S.isShaderMaterial||S.isNodeMaterial)&&pt.releaseShaderCache(S))}this.renderBufferDirect=function(S,q,st,tt,et,St){q===null&&(q=Ve);let kt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Et=xi(S,q,st,tt,et);yt.setMaterial(tt,kt);let Nt=st.index,Zt=1;if(tt.wireframe===!0){if(Nt=Q.getWireframeAttribute(st),Nt===void 0)return;Zt=2}let Qt=st.drawRange,xe=st.attributes.position,Gt=Qt.start*Zt,ue=(Qt.start+Qt.count)*Zt;St!==null&&(Gt=Math.max(Gt,St.start*Zt),ue=Math.min(ue,(St.start+St.count)*Zt)),Nt!==null?(Gt=Math.max(Gt,0),ue=Math.min(ue,Nt.count)):xe!=null&&(Gt=Math.max(Gt,0),ue=Math.min(ue,xe.count));let $e=ue-Gt;if($e<0||$e===1/0)return;It.setup(et,tt,Et,st,Nt);let Oe,Fe=at;if(Nt!==null&&(Oe=w.get(Nt),Fe=mt,Fe.setIndex(Oe)),et.isMesh)tt.wireframe===!0?(yt.setLineWidth(tt.wireframeLinewidth*Pn()),Fe.setMode(j.LINES)):Fe.setMode(j.TRIANGLES);else if(et.isLine){let Qe=tt.linewidth;Qe===void 0&&(Qe=1),yt.setLineWidth(Qe*Pn()),et.isLineSegments?Fe.setMode(j.LINES):et.isLineLoop?Fe.setMode(j.LINE_LOOP):Fe.setMode(j.LINE_STRIP)}else et.isPoints?Fe.setMode(j.POINTS):et.isSprite&&Fe.setMode(j.TRIANGLES);if(et.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Fe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Qe=et._multiDrawStarts,Ht=et._multiDrawCounts,Cn=et._multiDrawCount,Re=Nt?w.get(Nt).bytesPerElement:1,Qn=Jt.get(tt).currentProgram.getUniforms();for(let an=0;an<Cn;an++)Qn.setValue(j,"_gl_DrawID",an),Fe.render(Qe[an]/Re,Ht[an])}else if(et.isInstancedMesh)Fe.renderInstances(Gt,$e,et.count);else if(st.isInstancedBufferGeometry){let Qe=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Ht=Math.min(st.instanceCount,Qe);Fe.renderInstances(Gt,$e,Ht)}else Fe.render(Gt,$e)};function Pt(S,q,st,tt){K!==null&&S.isNodeMaterial&&K.setObject(tt,S),De===!0&&ut.setState(S,st,!1),S.transparent===!0&&S.side===Nn&&S.forceSinglePass===!1?(S.side=Xn,S.needsUpdate=!0,pe(S,q,tt),S.side=Ss,S.needsUpdate=!0,pe(S,q,tt),S.side=Nn):pe(S,q,tt)}this.compile=function(S,q,st=null){st===null&&(st=S),K!==null&&K.renderStart(S,q,st),E=ot.get(st),E.init(q),C.push(E),st.traverseVisible(function(et){et.isLight&&et.layers.test(q.layers)&&(E.pushLight(et),et.castShadow&&E.pushShadow(et))}),S!==st&&S.traverseVisible(function(et){et.isLight&&et.layers.test(q.layers)&&(E.pushLight(et),et.castShadow&&E.pushShadow(et))}),E.setupLights(),K!==null&&K.updateLights(E.state.lightsArray),je=this.localClippingEnabled,De=ut.init(this.clippingPlanes,je),De===!0&&ut.setGlobalState(this.clippingPlanes,q),K!==null&&wt.render(E.state.shadowsArray,st,q);let tt=new Set;return S.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let St=et.material;if(St)if(Array.isArray(St))for(let kt=0;kt<St.length;kt++){let Et=St[kt];Pt(Et,st,q,et),tt.add(Et)}else Pt(St,st,q,et),tt.add(St)}),E=C.pop(),K!==null&&K.renderEnd(),tt},this.compileAsync=function(S,q,st=null){let tt=this.compile(S,q,st);return new Promise(et=>{function St(){if(tt.forEach(function(kt){let Nt=Jt.get(kt).currentProgram;(Nt===void 0||Nt.isReady())&&tt.delete(kt)}),tt.size===0){et(S);return}setTimeout(St,10)}Ce.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Yt=null;function se(S){Yt&&Yt(S)}function jt(){Ae.stop()}function ye(){Ae.start()}let Ae=new If;Ae.setAnimationLoop(se),typeof self<"u"&&Ae.setContext(self),this.setAnimationLoop=function(S){Yt=S,P.setAnimationLoop(S),S===null?Ae.stop():Ae.start()},P.addEventListener("sessionstart",jt),P.addEventListener("sessionend",ye),this.render=function(S,q){if(q!==void 0&&q.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;K!==null&&K.renderStart(S,q);let st=P.enabled===!0&&P.isPresenting===!0,tt=d!==null&&(nt===null||st)&&d.begin(U,nt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),P.enabled===!0&&P.isPresenting===!0&&(d===null||d.isCompositing()===!1)&&(P.cameraAutoUpdate===!0&&P.updateCamera(q),q=P.getCamera()),S.isScene===!0&&S.onBeforeRender(U,S,q,nt),E=ot.get(S,C.length),E.init(q),E.state.textureUnits=Kt.getTextureUnits(),C.push(E),le.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Ye.setFromArrayCamera(q):ae.setFromProjectionMatrix(le,di,q.reversedDepth),je=this.localClippingEnabled,De=ut.init(this.clippingPlanes,je),R=Ct.get(S,v.length),R.init(),v.push(R),this.info.render.frame++,P.enabled===!0&&P.isPresenting===!0){let kt=U.xr.getDepthSensingMesh();kt!==null&&on(kt,q,-1/0,U.sortObjects)}on(S,q,0,U.sortObjects),R.finish(),K!==null&&K.updateLights(E.state.lightsArray),U.sortObjects===!0&&R.sort(ie,We),Mn=P.enabled===!1||P.isPresenting===!1||P.hasDepthSensing()===!1,Mn&&Ot.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),De===!0&&ut.beginShadows();let et=E.state.shadowsArray;if(wt.render(et,S,q),De===!0&&ut.endShadows(),(tt&&d.hasRenderPass())===!1){let kt=R.opaque,Et=R.transmissive;if(E.setupLights(),q.isArrayCamera){let Nt=q.cameras;if(Et.length>0)for(let Zt=0,Qt=Nt.length;Zt<Qt;Zt++){let xe=Nt[Zt];Me(kt,Et,S,xe)}Mn&&Ot.render(S);for(let Zt=0,Qt=Nt.length;Zt<Qt;Zt++){let xe=Nt[Zt];Kn(R,S,xe,xe.viewport)}}else Et.length>0&&Me(kt,Et,S,q),Mn&&Ot.render(S),Kn(R,S,q)}nt!==null&&k===0&&(Kt.updateMultisampleRenderTarget(nt),Kt.updateRenderTargetMipmap(nt)),tt&&d.end(U),S.isScene===!0&&S.onAfterRender(U,S,q),It.resetDefaultState(),$=-1,ct=null,C.pop(),C.length>0?(E=C[C.length-1],Kt.setTextureUnits(E.state.textureUnits),De===!0&&ut.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,K!==null&&K.renderEnd()};function on(S,q,st,tt){if(S.visible===!1)return;if(S.layers.test(q.layers)){if(S.isGroup)st=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(q);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let kt=q.isArrayCamera?Ye:ae;if(!S.frustumCulled||S.intersectsFrustum(kt)){tt&&Ze.setFromMatrixPosition(S.matrixWorld).applyMatrix4(le);let Et=vt.update(S),Nt=S.material;Nt.visible&&R.push(S,Et,Nt,st,Ze.z,null,q)}}else if(S.isMesh||S.isLine||S.isPoints){let kt=q.isArrayCamera?Ye:ae;if(!S.frustumCulled||S.intersectsFrustum(kt)){let Et=vt.update(S),Nt=S.material;if(tt&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ze.copy(S.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Ze.copy(Et.boundingSphere.center)),Ze.applyMatrix4(S.matrixWorld).applyMatrix4(le)),Array.isArray(Nt)){let Zt=Et.groups;for(let Qt=0,xe=Zt.length;Qt<xe;Qt++){let Gt=Zt[Qt],ue=Nt[Gt.materialIndex];ue&&ue.visible&&R.push(S,Et,ue,st,Ze.z,Gt,q)}}else Nt.visible&&R.push(S,Et,Nt,st,Ze.z,null,q)}}}let St=S.children;for(let kt=0,Et=St.length;kt<Et;kt++)on(St[kt],q,st,tt)}function Kn(S,q,st,tt){let{opaque:et,transmissive:St,transparent:kt}=S;E.setupLightsView(st),De===!0&&ut.setGlobalState(U.clippingPlanes,st),tt&&yt.viewport(Mt.copy(tt)),et.length>0&&he(et,q,st),St.length>0&&he(St,q,st),kt.length>0&&he(kt,q,st),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Me(S,q,st,tt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[tt.id]===void 0){let Gt=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[tt.id]=new zn(1,1,{generateMipmaps:!0,type:Gt?Ei:oi,minFilter:Ai,samples:Math.max(4,Ne.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let St=E.state.transmissionRenderTarget[tt.id],kt=tt.viewport||Mt;St.setSize(kt.z*U.transmissionResolutionScale,kt.w*U.transmissionResolutionScale);let Et=U.getRenderTarget(),Nt=U.getActiveCubeFace(),Zt=U.getActiveMipmapLevel();U.setRenderTarget(St),U.getClearColor(ht),Rt=U.getClearAlpha(),Rt<1&&U.setClearColor(16777215,.5),U.clear(),Mn&&Ot.render(st);let Qt=U.toneMapping;U.toneMapping=mi;let xe=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),E.setupLightsView(tt),De===!0&&ut.setGlobalState(U.clippingPlanes,tt),he(S,st,tt),Kt.updateMultisampleRenderTarget(St),Kt.updateRenderTargetMipmap(St),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let ue=0,$e=q.length;ue<$e;ue++){let Oe=q[ue],{object:Fe,geometry:Qe,material:Ht,group:Cn}=Oe;if(Ht.side===Nn&&Fe.layers.test(tt.layers)){let Re=Ht.side;Ht.side=Xn,Ht.needsUpdate=!0,ge(Fe,st,tt,Qe,Ht,Cn),Ht.side=Re,Ht.needsUpdate=!0,Gt=!0}}Gt===!0&&(Kt.updateMultisampleRenderTarget(St),Kt.updateRenderTargetMipmap(St))}U.setRenderTarget(Et,Nt,Zt),U.setClearColor(ht,Rt),xe!==void 0&&(tt.viewport=xe),U.toneMapping=Qt}function he(S,q,st){let tt=q.isScene===!0?q.overrideMaterial:null;for(let et=0,St=S.length;et<St;et++){let kt=S[et],{object:Et,geometry:Nt,group:Zt}=kt,Qt=kt.material;Qt.allowOverride===!0&&tt!==null&&(Qt=tt),Et.layers.test(st.layers)&&ge(Et,q,st,Nt,Qt,Zt)}}function ge(S,q,st,tt,et,St){K!==null&&et.isNodeMaterial&&K.setObject(S,et),S.onBeforeRender(U,q,st,tt,et,St),S.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),et.onBeforeRender(U,q,st,tt,S,St),et.transparent===!0&&et.side===Nn&&et.forceSinglePass===!1?(et.side=Xn,et.needsUpdate=!0,U.renderBufferDirect(st,q,tt,et,S,St),et.side=Ss,et.needsUpdate=!0,U.renderBufferDirect(st,q,tt,et,S,St),et.side=Nn):U.renderBufferDirect(st,q,tt,et,S,St),S.onAfterRender(U,q,st,tt,et,St)}function pn(S){let q=0;for(let st of S)st.texture!==null&&q++;return q}function pe(S,q,st){q.isScene!==!0&&(q=Ve);let tt=Jt.get(S),et=E.state.lights,St=E.state.shadowsArray,kt=et.state.version,Et=pt.getParameters(S,et.state,St,q,st,E.state.lightProbeGridArray),Nt=pt.getProgramCacheKey(Et),Zt=tt.programs;tt.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?q.environment:null,tt.fog=q.fog;let Qt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;tt.envMap=N.get(S.envMap||tt.environment,Qt),tt.envMapRotation=tt.environment!==null&&S.envMap===null?q.environmentRotation:S.envMapRotation,Zt===void 0&&(S.addEventListener("dispose",it),Zt=new Map,tt.programs=Zt,tt.programVariants=new Map);let xe=Zt.get(Nt);if(xe!==void 0){if(tt.currentProgram===xe&&tt.lightsStateVersion===kt)return Sn(S,Et),xe}else Et.uniforms=pt.getUniforms(S),K!==null&&S.isNodeMaterial&&K.build(S,st,Et),S.onBeforeCompile(Et,U),xe=pt.acquireProgram(Et,Nt),Zt.set(Nt,xe),tt.uniforms=Et.uniforms;let Gt=tt.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Gt.clippingPlanes=ut.uniform),Sn(S,Et),tt.needsLights=be(S),tt.lightsStateVersion=kt,tt.needsLights&&(Gt.ambientLightColor.value=et.state.ambient,Gt.sunLights.value=et.state.sun,Gt.sunLightShadows.value=et.state.sunShadow,Gt.directionalLights.value=et.state.directional,Gt.directionalLightShadows.value=et.state.directionalShadow,Gt.spotLights.value=et.state.spot,Gt.spotLightShadows.value=et.state.spotShadow,Gt.rectAreaLights.value=et.state.rectArea,Gt.ltc_1.value=et.state.rectAreaLTC1,Gt.ltc_2.value=et.state.rectAreaLTC2,Gt.pointLights.value=et.state.point,Gt.pointLightShadows.value=et.state.pointShadow,Gt.hemisphereLights.value=et.state.hemi,Gt.sunShadowMatrix.value=et.state.sunShadowMatrix,Gt.sunShadowCascade.value=et.state.sunShadowCascade,Gt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Gt.spotLightMatrix.value=et.state.spotLightMatrix,Gt.spotLightMap.value=et.state.spotLightMap,Gt.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=pn(E.state.lightProbeGridArray),tt.currentProgram=xe,tt.uniformsList=null,xe}function bn(S,q,st,tt,et){let St=Jt.get(S),kt=St.currentProgram.id+","+tt+","+et,Et=St.programVariants.get(kt);return Et===void 0?(Et=pe(S,q,st),St.programVariants.set(kt,Et)):(St.currentProgram=Et,St.uniformsList=null,St.outputColorSpace=tt,St.toneMapping=et),Et}function Ge(S){if(S.uniformsList===null){let q=S.currentProgram.getUniforms();S.uniformsList=Ir.seqWithValue(q.seq,S.uniforms)}return S.uniformsList}function Sn(S,q){let st=Jt.get(S);st.outputColorSpace=q.outputColorSpace,st.batching=q.batching,st.batchingColor=q.batchingColor,st.instancing=q.instancing,st.instancingColor=q.instancingColor,st.instancingMorph=q.instancingMorph,st.skinning=q.skinning,st.morphTargets=q.morphTargets,st.morphNormals=q.morphNormals,st.morphColors=q.morphColors,st.morphTargetsCount=q.morphTargetsCount,st.numClippingPlanes=q.numClippingPlanes,st.numIntersection=q.numClipIntersection,st.vertexAlphas=q.vertexAlphas,st.vertexTangents=q.vertexTangents,st.toneMapping=q.toneMapping}function xi(S,q,st,tt,et){q.isScene!==!0&&(q=Ve),Kt.resetTextureUnits();let St=q.fog,kt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?q.environment:null,Et=nt===null?U.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:we.workingColorSpace,Nt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Zt=N.get(tt.envMap||kt,Nt),Qt=tt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,xe=!!st.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Gt=!!st.morphAttributes.position,ue=!!st.morphAttributes.normal,$e=!!st.morphAttributes.color,Oe=mi;tt.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Oe=U.toneMapping);let Fe=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Qe=Fe!==void 0?Fe.length:0,Ht=Jt.get(tt),Cn=E.state.lights;if(De===!0&&(je===!0||S!==ct)){let He=S===ct&&tt.id===$;ut.setState(tt,S,He)}let Re=!1,Qn=!1;tt.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Cn.state.version||et.isBatchedMesh&&Ht.batching===!1||!et.isBatchedMesh&&Ht.batching===!0||et.isBatchedMesh&&Ht.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Ht.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Ht.instancing===!1||!et.isInstancedMesh&&Ht.instancing===!0||et.isSkinnedMesh&&Ht.skinning===!1||!et.isSkinnedMesh&&Ht.skinning===!0||et.isInstancedMesh&&Ht.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Ht.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Ht.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Ht.instancingMorph===!1&&et.morphTexture!==null||Ht.envMap!==Zt||tt.fog===!0&&Ht.fog!==St||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ut.numPlanes||Ht.numIntersection!==ut.numIntersection)||Ht.vertexAlphas!==Qt||Ht.vertexTangents!==xe||Ht.morphTargets!==Gt||Ht.morphNormals!==ue||Ht.morphColors!==$e||Ht.morphTargetsCount!==Qe||Ht.numLightProbeGrids!==pn(E.state.lightProbeGridArray)?Re=!0:(Ht.outputColorSpace!==Et||Ht.toneMapping!==Oe)&&(Qn=!0):(Re=!0,Ht.__version=tt.version);let an=Ht.currentProgram;(Re===!0||Qn===!0)&&(an=Qn===!0?bn(tt,q,et,Et,Oe):pe(tt,q,et),K&&tt.isNodeMaterial&&K.onUpdateProgram(tt,an,Ht));let Br=!1,Ri=!1,Yn=!1,Se=an.getUniforms(),un=Ht.uniforms;if(yt.useProgram(an.program)&&(Br=!0,Ri=!0,Yn=!0),tt.id!==$&&($=tt.id,Ri=!0),Br||ct!==S){yt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Se.setValue(j,"projectionMatrix",S.projectionMatrix),Se.setValue(j,"viewMatrix",S.matrixWorldInverse);let ln=Se.map.cameraPosition;ln!==void 0&&ln.setValue(j,hn.setFromMatrixPosition(S.matrixWorld)),Ne.logarithmicDepthBuffer&&Se.setValue(j,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Se.setValue(j,"isOrthographic",S.isOrthographicCamera===!0),ct!==S&&(ct=S,Ri=!0,Yn=!0)}if(Ht.needsLights&&(Cn.state.sunShadowMap.length>0&&Se.setValue(j,"sunShadowMap",Cn.state.sunShadowMap,Kt),Cn.state.directionalShadowMap.length>0&&Se.setValue(j,"directionalShadowMap",Cn.state.directionalShadowMap,Kt),Cn.state.spotShadowMap.length>0&&Se.setValue(j,"spotShadowMap",Cn.state.spotShadowMap,Kt),Cn.state.pointShadowMap.length>0&&Se.setValue(j,"pointShadowMap",Cn.state.pointShadowMap,Kt)),et.isSkinnedMesh){Se.setOptional(j,et,"bindMatrix"),Se.setOptional(j,et,"bindMatrixInverse");let He=et.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Se.setValue(j,"boneTexture",He.boneTexture,Kt))}et.isBatchedMesh&&(Se.setOptional(j,et,"batchingTexture"),Se.setValue(j,"batchingTexture",et._matricesTexture,Kt),Se.setOptional(j,et,"batchingIdTexture"),Se.setValue(j,"batchingIdTexture",et._indirectTexture,Kt),Se.setOptional(j,et,"batchingColorTexture"),et._colorsTexture!==null&&Se.setValue(j,"batchingColorTexture",et._colorsTexture,Kt));let Gn=st.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&z.update(et,st,an),(Ri||Ht.receiveShadow!==et.receiveShadow)&&(Ht.receiveShadow=et.receiveShadow,Se.setValue(j,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&q.environment!==null&&(un.envMapIntensity.value=q.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=v_()),Ri){if(Se.setValue(j,"toneMappingExposure",U.toneMappingExposure),Ht.needsLights&&qt(un,Yn),St&&tt.fog===!0&&Tt.refreshFogUniforms(un,St),Tt.refreshMaterialUniforms(un,tt,At,Vt,E.state.transmissionRenderTarget[S.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let He=A,ln=0;for(let Rn of E.state.lightProbeGridArray)Rn.texture!==null&&(He.textures[ln]=Rn.texture,He.min[ln]=Rn.boundingBox.min,He.max[ln]=Rn.boundingBox.max,He.resolution[ln]=Rn.resolution,He.intensity[ln]=Rn.intensity,ln++);for(let Rn in He)He[Rn].length=ln;un.probesSH.value=He.textures,un.probesMin.value=He.min,un.probesMax.value=He.max,un.probesResolution.value=He.resolution,un.probesIntensity.value=He.intensity}Ir.upload(j,Ge(Ht),un,Kt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ir.upload(j,Ge(Ht),un,Kt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Se.setValue(j,"center",et.center),Se.setValue(j,"modelViewMatrix",et.modelViewMatrix),Se.setValue(j,"normalMatrix",et.normalMatrix),Se.setValue(j,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let He=tt.uniformsGroups;for(let ln=0,Rn=He.length;ln<Rn;ln++){let ds=He[ln];ft.update(ds,an),ft.bind(ds,an)}}return an}function qt(S,q){S.ambientLightColor.needsUpdate=q,S.sunLights.needsUpdate=q,S.sunLightShadows.needsUpdate=q,S.directionalLights.needsUpdate=q,S.directionalLightShadows.needsUpdate=q,S.pointLights.needsUpdate=q,S.pointLightShadows.needsUpdate=q,S.spotLights.needsUpdate=q,S.spotLightShadows.needsUpdate=q,S.rectAreaLights.needsUpdate=q,S.hemisphereLights.needsUpdate=q}function be(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(S,q,st){let tt=Jt.get(S);tt.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Jt.get(S.texture).__webglTexture=q,Jt.get(S.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:st,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,q){let st=Jt.get(S);st.__webglFramebuffer=q,st.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(S,q=0,st=0){nt=S,O=q,k=st;let tt=null,et=!1,St=!1;if(S){let Et=Jt.get(S);if(Et.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(j.FRAMEBUFFER,Et.__webglFramebuffer),Mt.copy(S.viewport),gt.copy(S.scissor),ee=S.scissorTest,yt.viewport(Mt),yt.scissor(gt),yt.setScissorTest(ee),$=-1;return}else if(Et.__webglFramebuffer===void 0)Kt.setupRenderTarget(S);else if(Et.__hasExternalTextures)Kt.rebindTextures(S,Jt.get(S.texture).__webglTexture,Jt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Qt=S.depthTexture;if(Et.__boundDepthTexture!==Qt){if(Qt!==null&&Jt.has(Qt)&&(S.width!==Qt.image.width||S.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(S)}}let Nt=S.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(St=!0);let Zt=Jt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Zt[q])?tt=Zt[q][st]:tt=Zt[q],et=!0):S.samples>0&&Kt.useMultisampledRTT(S)===!1?tt=Jt.get(S).__webglMultisampledFramebuffer:Array.isArray(Zt)?tt=Zt[st]:tt=Zt,Mt.copy(S.viewport),gt.copy(S.scissor),ee=S.scissorTest}else Mt.copy(Dt).multiplyScalar(At).round(),gt.copy(ce).multiplyScalar(At).round(),ee=Le;if(st!==0&&(tt=D),yt.bindFramebuffer(j.FRAMEBUFFER,tt)&&yt.drawBuffers(S,tt),yt.viewport(Mt),yt.scissor(gt),yt.setScissorTest(ee),et){let Et=Jt.get(S.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+q,Et.__webglTexture,st)}else if(St){let Et=q;for(let Nt=0;Nt<S.textures.length;Nt++){let Zt=Jt.get(S.textures[Nt]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Nt,Zt.__webglTexture,st,Et)}}else if(S!==null&&st!==0){let Et=Jt.get(S.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Et.__webglTexture,st)}$=-1};function Ke(S){let q=Jt.get(S);return(q.__readFormat!==S.format||q.__readType!==S.type)&&(q.__readFormat=S.format,q.__readType=S.type,q.__formatReadable=Ne.textureFormatReadable(S.format),q.__typeReadable=Ne.textureTypeReadable(S.type)),q}this.readRenderTargetPixels=function(S,q,st,tt,et,St,kt,Et=0){if(!(S&&S.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Jt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&kt!==void 0&&(Nt=Nt[kt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Zt=yt.getBoundFramebuffer(j.READ_FRAMEBUFFER);yt.bindFramebuffer(j.READ_FRAMEBUFFER,Nt);try{let Qt=S.textures[Et],xe=Qt.format,Gt=Qt.type;S.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Et);let ue=Ke(Qt);if(ue.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=S.width-tt&&st>=0&&st<=S.height-et&&j.readPixels(q,st,tt,et,_t.convert(xe),_t.convert(Gt),St)}finally{yt.bindFramebuffer(j.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(S,q,st,tt,et,St,kt,Et=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Jt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&kt!==void 0&&(Nt=Nt[kt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(q>=0&&q<=S.width-tt&&st>=0&&st<=S.height-et){let Zt=yt.getBoundFramebuffer(j.READ_FRAMEBUFFER);yt.bindFramebuffer(j.READ_FRAMEBUFFER,Nt);let Qt=S.textures[Et],xe=Qt.format,Gt=Qt.type;S.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Et);let ue=Ke(Qt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,$e),j.bufferData(j.PIXEL_PACK_BUFFER,St.byteLength,j.STREAM_READ),j.readPixels(q,st,tt,et,_t.convert(xe),_t.convert(Gt),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(j.READ_FRAMEBUFFER,Zt);let Oe=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await nf(j,Oe,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,$e),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,St),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer($e),j.deleteSync(Oe),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,q=null,st=0){let tt=Math.pow(2,-st),et=Math.floor(S.image.width*tt),St=Math.floor(S.image.height*tt),kt=q!==null?q.x:0,Et=q!==null?q.y:0;Kt.setTexture2D(S,0),yt.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,st,0,0,kt,Et,et,St),yt.unbindTexture()},this.copyTextureToTexture=function(S,q,st=null,tt=null,et=0,St=0){let kt,Et,Nt,Zt,Qt,xe,Gt,ue,$e,Oe=S.isCompressedTexture?S.mipmaps[St]:S.image;if(st!==null)kt=st.max.x-st.min.x,Et=st.max.y-st.min.y,Nt=st.isBox3?st.max.z-st.min.z:1,Zt=st.min.x,Qt=st.min.y,xe=st.isBox3?st.min.z:0;else{let Se=Math.pow(2,-et);kt=Math.floor(S.width*Se),Et=Math.floor(S.height*Se),S.isDataArrayTexture?Nt=Oe.depth:S.isData3DTexture?Nt=Math.floor(Oe.depth*Se):Nt=1,Zt=0,Qt=0,xe=0}tt!==null?(Gt=tt.x,ue=tt.y,$e=tt.z):(Gt=0,ue=0,$e=0);let Fe=_t.convert(q.format),Qe=_t.convert(q.type),Ht;q.isData3DTexture?(Kt.setTexture3D(q,0),Ht=j.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Kt.setTexture2DArray(q,0),Ht=j.TEXTURE_2D_ARRAY):(Kt.setTexture2D(q,0),Ht=j.TEXTURE_2D),yt.activeTexture(j.TEXTURE0),yt.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,q.flipY),yt.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),yt.pixelStorei(j.UNPACK_ALIGNMENT,q.unpackAlignment);let Cn=yt.getParameter(j.UNPACK_ROW_LENGTH),Re=yt.getParameter(j.UNPACK_IMAGE_HEIGHT),Qn=yt.getParameter(j.UNPACK_SKIP_PIXELS),an=yt.getParameter(j.UNPACK_SKIP_ROWS),Br=yt.getParameter(j.UNPACK_SKIP_IMAGES);yt.pixelStorei(j.UNPACK_ROW_LENGTH,Oe.width),yt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Oe.height),yt.pixelStorei(j.UNPACK_SKIP_PIXELS,Zt),yt.pixelStorei(j.UNPACK_SKIP_ROWS,Qt),yt.pixelStorei(j.UNPACK_SKIP_IMAGES,xe);let Ri=S.isDataArrayTexture||S.isData3DTexture,Yn=q.isDataArrayTexture||q.isData3DTexture;if(S.isDepthTexture){let Se=Jt.get(S),un=Jt.get(q),Gn=Jt.get(Se.__renderTarget),He=Jt.get(un.__renderTarget);yt.bindFramebuffer(j.READ_FRAMEBUFFER,Gn.__webglFramebuffer),yt.bindFramebuffer(j.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let ln=0;ln<Nt;ln++)Ri&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Jt.get(S).__webglTexture,et,xe+ln),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Jt.get(q).__webglTexture,St,$e+ln)),j.blitFramebuffer(Zt,Qt,Zt+kt,Qt+Et,Gt,ue,Gt+kt,ue+Et,j.DEPTH_BUFFER_BIT,j.NEAREST);yt.bindFramebuffer(j.READ_FRAMEBUFFER,null),yt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(et!==0||S.isRenderTargetTexture||Jt.has(S)){let Se=Jt.get(S),un=Jt.get(q);yt.bindFramebuffer(j.READ_FRAMEBUFFER,F),yt.bindFramebuffer(j.DRAW_FRAMEBUFFER,W);for(let Gn=0;Gn<Nt;Gn++)Ri?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Se.__webglTexture,et,xe+Gn):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Se.__webglTexture,et),Yn?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,un.__webglTexture,St,$e+Gn):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,un.__webglTexture,St),et!==0?j.blitFramebuffer(Zt,Qt,Zt+kt,Qt+Et,Gt,ue,Gt+kt,ue+Et,j.COLOR_BUFFER_BIT,j.NEAREST):Yn?j.copyTexSubImage3D(Ht,St,Gt,ue,$e+Gn,Zt,Qt,kt,Et):j.copyTexSubImage2D(Ht,St,Gt,ue,Zt,Qt,kt,Et);yt.bindFramebuffer(j.READ_FRAMEBUFFER,null),yt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Yn?S.isDataTexture||S.isData3DTexture?j.texSubImage3D(Ht,St,Gt,ue,$e,kt,Et,Nt,Fe,Qe,Oe.data):q.isCompressedArrayTexture?j.compressedTexSubImage3D(Ht,St,Gt,ue,$e,Oe.width,Oe.height,Nt,Fe,Oe.data):j.texSubImage3D(Ht,St,Gt,ue,$e,kt,Et,Nt,Fe,Qe,Oe):S.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,St,Gt,ue,kt,Et,Fe,Qe,Oe.data):S.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,St,Gt,ue,Oe.width,Oe.height,Fe,Oe.data):j.texSubImage2D(j.TEXTURE_2D,St,Gt,ue,kt,Et,Fe,Qe,Oe);yt.pixelStorei(j.UNPACK_ROW_LENGTH,Cn),yt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Re),yt.pixelStorei(j.UNPACK_SKIP_PIXELS,Qn),yt.pixelStorei(j.UNPACK_SKIP_ROWS,an),yt.pixelStorei(j.UNPACK_SKIP_IMAGES,Br),St===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&j.generateMipmap(Ht),yt.unbindTexture()},this.initRenderTarget=function(S){Jt.get(S).__webglFramebuffer===void 0&&Kt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Kt.setTextureCube(S,0):S.isData3DTexture?Kt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Kt.setTexture2DArray(S,0):Kt.setTexture2D(S,0),yt.unbindTexture()},this.resetState=function(){O=0,k=0,nt=null,yt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Te=(r,t,e)=>new J(r,t,e),__=Math.PI*2,ze=(r,t,e)=>r+(t-r)*e,dn=(r,t,e)=>Math.min(e,Math.max(t,r)),os=r=>r*r*(3-2*r),Vl=(r,t)=>Math.atan2(Math.sin(t-r),Math.cos(t-r)),js=.34,Xh={frente:[[0,.53,.09],[0,.27,.1],[0,.5,.07]],nuca:[[0,.55,-.12],[0,.29,-.1],[0,.53,-.09]],solapa:[[0,.535,.128],[0,.275,.135],[0,.505,.1]],pico:[[0,.17,.186],[0,.07,.262],[0,.16,.1]],hombroL:[[-.25,.5,-.03],[-.31,.19,-.06],[-.24,.5,-.03]],cuelloL:[[-.215,.5,.022],[-.25,.205,.03],[-.2,.495,.01]],baseL:[[-.33,0,.05],[-.46,0,.03],[-.17,-.04,-.01]],proa:[[0,0,.215],[0,0,.3],[0,-.1,.07]],popa:[[0,0,-.2],[0,0,-.3],[0,-.1,-.08]],manoL:[[-.47,.27,.13],[-.56,.012,.17],[-.8,.43,-.1]],codoL:[[-.27,.24,.06],[-.37,.03,.11],[-.27,.17,-.05]]},Ao={cima:[0,.4,-.08],sienL:[-.215,.155,-.03],barba:[0,-.03,.085],nariz:[0,.2,.105],atras:[0,.1,-.2],puntaA:[-.045,.335,-.05],puntaB:[.05,.315,-.045],punta:[.1,.45,.05]},y_=["baseL","baseR","proa","popa"],kf=[.8,.755,.655],Gf=[.5,.035,.022],M_=[["cima","sienL","nariz",0,[1,1,1],1],["sienL","barba","nariz",0,[1,.88,1],1],["cima","atras","sienL",0],["sienL","atras","barba",0,[.9,.6,.6]],["frente","hombroL","baseL",0,[.5,.8,1]],["frente","baseL","proa",0,[.55,1,1]],["nuca","baseL","hombroL",0],["nuca","popa","baseL",0],["frente","nuca","hombroL",1,[.4,.5,.6]],["solapa","cuelloL","pico",1,[.5,.8,1]],["hombroL","manoL","codoL",0,[.8,1,.9]]],qh=r=>r.endsWith("L")?r.slice(0,-1)+"R":r,kl=[...M_.flatMap(([r,t,e,n,i=[1,1,1],s=0])=>[[r,t,e,n,i,s],[qh(r),qh(e),qh(t),n,[i[0],i[2],i[1]],s]]),["puntaA","puntaB","punta",1,[.8,.8,1],0]],Hf=[...new Set(kl.flatMap(r=>r.slice(0,3)))];function Wf({TONO:r,SOMBRA:t,uniformes:e}){let n=kl.length*3,i=Object.fromEntries(Hf.map(y=>[y,Te(0,0,0)])),s={},o=new si;for(let y of Hf){let m=y.endsWith("R")?y.slice(0,-1)+"L":y,x=Xh[m]?.[0]||[Ao[m][0],Ao[m][1]+.5,Ao[m][2]+.05];s[y]=Te(y===m?x[0]:-x[0],x[1],x[2])}let a=(y,m,x)=>o.setAttribute(y,new xn(new Float32Array(m),x)),l={h:[],b:[],q:[],a:[],d:[]};for(let[y,m,x,M,L,A]of kl){let R=[y,m,x].map(v=>s[v]),E=Te(0,0,0).crossVectors(R[1].clone().sub(R[0]),R[2].clone().sub(R[0])).length();R.forEach((v,C)=>{l.h.push(v.x,v.y,v.z),l.a.push(...M?Gf:kf),l.d.push(...M?kf:Gf),l.q.push(L[C],A),l.b.push(...[0,1,2].map(d=>d===C?E/R[(C+1)%3].distanceTo(R[(C+2)%3]):0))})}let c=new xn(new Float32Array(n*3),3);c.setUsage(Rr),o.setAttribute("position",c),a("hoja",l.h,3),a("fuera",l.a,3),a("dentro",l.d,3),a("doblez",l.b,3),a("marca",l.q,2);let h={...e,vr:{value:new Ie},vg:{value:new Ie},vb:{value:new Ie},mirada:{value:new J},apoyo:{value:1}},f=new nn(o,new _n({side:Nn,uniforms:h,vertexShader:"attribute vec3 hoja, fuera, dentro, doblez; attribute vec2 marca; varying vec3 w, h, a1, b1, d; varying vec2 m; void main(){ w = position; h = hoja; a1 = fuera; b1 = dentro; d = doblez; m = marca; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 w, h, a1, b1, d; varying vec2 m; uniform vec4 vr, vg, vb; uniform float apoyo; uniform vec3 mirada, aLuz, kSol, kLam, focos[3]; uniform float fuerza[3], conSol; ${r} ${t}
    float az(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); } float ru(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(az(i), az(i + vec3(1,0,0)), f.x), mix(az(i + vec3(0,1,0)), az(i + vec3(1,1,0)), f.x), f.y), mix(mix(az(i + vec3(0,0,1)), az(i + vec3(1,0,1)), f.x), mix(az(i + vec3(0,1,1)), az(i + vec3(1,1,1)), f.x), f.y), f.z); }
    vec3 cielo(vec3 N){ vec4 q = vec4(1., N); return max(vec3(dot(vr, q), dot(vg, q), dot(vb, q)), 0.); }
    vec3 lamparas(vec3 N){ vec3 e = vec3(0.); for (int i = 0; i < 3; i++) { vec3 l = focos[i] - w; float l2 = dot(l, l); l /= sqrt(l2); e += kLam * vec3(1., .74, .5) * min(6., fuerza[i] / l2) * smoothstep(.3, .75, l.y) * max(0., (dot(N, l) + .12) / 1.12); } return e; }
    void main(){
      // Cada cara es plana: la direcci\xF3n sale de la propia superficie.
      vec3 N = normalize(cross(dFdx(w), dFdy(w))); if (dot(N, cameraPosition - w) < 0.) N = -N;
      vec3 a = gl_FrontFacing ? a1 : b1; float g = ru(h * 60.) * .5 + ru(h * 170.) * .5, fibra = smoothstep(.80, .97, ru(vec3(h.x * 14. + h.y * 60., h.y * 9. - h.x * 40., h.z * 50.)));
      a *= .93 + .10 * g + .05 * fibra; a = mix(a, a * 1.12 + .02, smoothstep(.012, .002, min(d.x, min(d.y, d.z))) * .8);
      N = normalize(N + (vec3(ru(h * 40.), ru(h * 40. + 9.), ru(h * 40. + 17.)) - .5) * .10);
      float sol = 0.; if (conSol > 0.) { vec3 s = (aSol * vec4(w, 1.)).xyz * .5 + .5; sol = tapa(fija, s, .012) * mix(.25, 1., tapa(viva, s, .0045)); }
      // El papel es delgado: parte de la luz lo atraviesa y sale m\xE1s c\xE1lida.
      vec3 x = ((cielo(N) + lamparas(N) + kSol * sol * max(0., (dot(N, aLuz) + .12) / 1.12)) * m.x + (cielo(-N) + lamparas(-N) + kSol * sol * max(0., (dot(-N, aLuz) + .2) / 1.2)) * .22 * vec3(1., .86, .66)) * a * mix(1., mix(.58, 1., smoothstep(-.02, .30, h.y)), apoyo);
      if (m.y > .5 && gl_FrontFacing) {
        vec2 p = vec2(abs(h.x - mirada.x) - .085, h.y - mirada.y - .665); float r = .030, aa = fwidth(h.y) + .0015, c = mirada.z;
        float abierto = smoothstep(r + aa, r - aa, length(p / vec2(.72, max(.12, 1. - c)))), arco = smoothstep(r * .20 + aa, r * .20 - aa, abs(p.y + r * .55 - p.x * p.x / r * .9)) * smoothstep(r * 1.05 + aa, r * 1.05 - aa, abs(p.x));
        x = mix(x, x * .015, mix(abierto, arco, smoothstep(.75, .95, c)) * .97);
      }
      gl_FragColor = vec4(tono(x / 3.14159), 1.); }`}));f.frustumCulled=!1;let u=new nn(o,new _n({side:Nn,vertexShader:"void main(){ gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:"void main(){ gl_FragColor = vec4(1.); }"}));u.frustumCulled=!1;let p=new fi;p.add(f),p.visible=u.visible=!1;function g(){let y=0;for(let m of kl)for(let x=0;x<3;x++){let M=i[m[x]];c.setXYZ(y++,M.x,M.y,M.z)}c.needsUpdate=!0}return{todo:p,eco:u,pies:e.pies.value,planta:e.planta.value,alto:e.altoP,donde:i,doblar:g,luz:h,mirada:h.mirada.value}}function qf(r,t,e,{quieto:n=!1,azar:i=Math.random}={}){let s=(B,P)=>ze(B,P,i()),o=B=>B[Math.floor(i()*B.length)],l=js*.45,c=-2.35,h=.09,f=53,u=36,p=-1.15,g=(B,P)=>[Math.round((B-c)/h),Math.round((P-p)/h)],y=(B,P)=>[c+B*h,p+P*h],m=[],x=0,M=0,L=0,A=()=>[...t.ocupado,...m.filter(B=>B.y<.25).map(B=>[B.x,B.z,B.h*.43])],R=(B,P,G,H)=>B>c&&B<2.4&&P>p&&P<1.95&&G.every(Y=>Y.length===4?Math.abs(B-Y[0])>Y[2]+H||Math.abs(P-Y[1])>Y[3]+H:Math.hypot(B-Y[0],P-Y[1])>Y[2]+H);function E(B,P,G,H){let Y=A(),it=.11*.85,[rt,bt]=g(B,P),[Pt,Yt]=g(G,H),se=(he,ge)=>ge*f+he;if(rt<0||bt<0||rt>=f||bt>=u||Pt<0||Yt<0||Pt>=f||Yt>=u)return null;let jt=new Float32Array(f*u).fill(1/0),ye=new Int32Array(f*u).fill(-1),Ae=[[0,rt,bt]];for(jt[se(rt,bt)]=0;Ae.length;){let he=0;for(let pe=1;pe<Ae.length;pe++)Ae[pe][0]<Ae[he][0]&&(he=pe);let[,ge,pn]=Ae.splice(he,1)[0];if(ge===Pt&&pn===Yt)break;for(let pe=-1;pe<2;pe++)for(let bn=-1;bn<2;bn++){let Ge=ge+pe,Sn=pn+bn;if(!pe&&!bn||Ge<0||Sn<0||Ge>=f||Sn>=u)continue;let[xi,qt]=y(Ge,Sn);if(!R(xi,qt,Y,it)||pe&&bn&&(!R(xi-pe*h,qt,Y,it)||!R(xi,qt-bn*h,Y,it)))continue;let be=jt[se(ge,pn)]+Math.hypot(pe,bn);be<jt[se(Ge,Sn)]-1e-4&&(jt[se(Ge,Sn)]=be,ye[se(Ge,Sn)]=se(ge,pn),Ae.push([be+Math.hypot(Ge-Pt,Sn-Yt),Ge,Sn]))}}if(ye[se(Pt,Yt)]<0)return null;let on=[[G,H]];for(let he=ye[se(Pt,Yt)];he>=0&&he!==se(rt,bt);he=ye[he])on.push(y(he%f,Math.floor(he/f)));on.push([B,P]),on.reverse();let Kn=(he,ge)=>{if(!t.tramo(Te(he[0],0,he[1]),Te(ge[0],0,ge[1])))return!1;let pn=Math.ceil(Math.hypot(ge[0]-he[0],ge[1]-he[1])/.04);for(let pe=1;pe<=pn;pe++)if(!R(ze(he[0],ge[0],pe/pn),ze(he[1],ge[1],pe/pn),Y,it))return!1;return!0},Me=[on[0]];for(let he=0;he<on.length-1;){let ge=on.length-1;for(;ge>he+1&&!Kn(on[he],on[ge]);)ge--;Me.push(on[ge]),he=ge}return Me}let v={duerme:0,vuela:0,agacha:0,inclina:0,cae:0,manoL:0,manoR:0,mx:0,my:0,ladea:0},C={duerme:[3.6,.82],vuela:[9,.8],agacha:[13,.62],inclina:[7.5,.72],cae:[8,.78],manoL:[14,.5],manoR:[14,.5],mx:[8.5,.85],my:[8.5,.85],ladea:[7,.62]},d={R:.15,c:Te(0,0,0),p:Te(0,0,0),rumbo:0,omega:0,v:0,meta:0,fase:0,anda:0,alza:0,va:0,chata:0,vchata:0,plan:null,pausa:4,mira:null,quiere:{...v},esta:{...v},va_:{...v},guia:null,brisa:0,atento:0,aletea:0,pest:0,parpadeo:2,cierra:0,rabo:Te(0,0,0),vrabo:Te(0,0,0),antes:Te(0,0,0),cambia:0,nuevo:!0,hizo:"",suelo:0,fis:null,sube:null,sobre:null,empuja:null,interes:null,decide:null,alerta:!1,golpes:0,monte:0,aire:!1,cae_:{baseL:0,baseR:0,proa:0,popa:0},baja:{baseL:0,baseR:0,proa:0,popa:0},centro:Te(0,l,0),gq:new en},U=t.cuerpo,X=()=>d.p.y<.05,K=(B,P,G)=>m.every(H=>Math.abs(H.y-G)>.34||Math.hypot(H.x-B,H.z-P)>H.h*.43+.11),D=(B,P,G)=>[[0,0],[.07,0],[-.07,0],[0,.07],[0,-.07]].every(([H,Y])=>Math.abs(t.alto(B+H,G+.12,P+Y)-G)<.03),F=B=>{let P=0;return G=>(P+=G)>=B},W=B=>()=>(B(),!0),O=B=>W(()=>{d.mira=B}),k=B=>W(()=>Object.assign(d.quiere,B)),nt=(B,P)=>{let G=Vl(d.rumbo,B);return d.omega=ze(d.omega,dn(G*7,-4.5,4.5),1-Math.exp(-P*10)),d.rumbo+=d.omega*P,Math.abs(G)},$=B=>{let P=0;return G=>{let H=B();return P+=G,d.fase+=G*1.5,d.anda=ze(d.anda,.55,1-Math.exp(-G*8)),!H||nt(Math.atan2(H.x-d.p.x,H.z-d.p.z),G)<.1||P>2}},ct=(B,P,G=.26)=>{let H=null,Y=1,it=0;return rt=>{if(!H&&(H=d.p.y>.05?[[d.p.x,d.p.z],[B,P]]:E(d.p.x,d.p.z,B,P),!H))return"no";it+=rt;let[bt,Pt]=H[Y],Yt=bt-d.p.x,se=Pt-d.p.z,jt=Math.hypot(Yt,se),ye=Y===H.length-1;if(jt<(ye?.03:.035))return ye?!0:(Y++,!1);if(it>14)return"no";let Ae=nt(Math.atan2(Yt,se),rt);return d.guia=Te(bt,d.p.y+.12,Pt),d.meta=G*dn(1.2-Ae,.05,1)*(ye?dn(jt/.14,.3,1):1),!1}},Mt=(B=1.2)=>{let P=1;return()=>d.alza>.002||d.va>0?!1:P-- >0?(d.va=B,d.vchata+=3,!1):!0};function gt(B,P,G){let H=d.p.clone(),Y=Te(B,P+t.relieve(B,P,G),G);H.y+=d.monte;let it=Math.max(H.y,Y.y);for(let rt of[.35,.55,.8,1.05,1.3]){let bt=H.clone().lerp(Y,.22).setY(it+rt),Pt=H.clone().lerp(Y,.72).setY(ze(it+rt,Y.y,.35)),Yt=new _s([H,bt,Pt,Y],!1,"catmullrom",.5),se=Yt.getPoints(18).map(jt=>jt.setY(jt.y+.15));if(se.every((jt,ye)=>!ye||t.pasa(se[ye-1],jt)&&t.tramo(Yt.getPoint((ye-1)/18),Yt.getPoint(ye/18),.11+.15*Math.sin(Math.PI*(ye-1)/17)))&&se.every((jt,ye)=>ye<2||ye>16||m.every(Ae=>Math.hypot(Ae.x-jt.x,Ae.y+Ae.h*.5-jt.y,Ae.z-jt.z)>Ae.h*.5+.13)))return Yt}return null}let ee=(B,P,G)=>{let H=null,Y=0,it=1;return rt=>{if(!H){if(H=gt(B,P,G),!H)return"no";it=H.getLength(),d.vchata+=2,d.sobre=null,d.monte=0,d.aire=!0}let bt=ze(.16,.62,os(dn(Math.sin(Math.PI*Math.min(1,Y*1.02))*1.6,0,1)));Y=Math.min(1,Y+bt*rt/it),d.p.copy(H.getPointAt(Y));let Pt=H.getTangentAt(Math.min(.97,Math.max(.02,Y))),Yt=Vl(d.rumbo,Math.atan2(Pt.x,Pt.z)),se=os(dn(Math.min(Y*6,(1-Y)*5),0,1));Math.hypot(Pt.x,Pt.z)>.2&&Y<.9&&(d.rumbo+=dn(Yt*3,-2.4,2.4)*rt);let jt=os(dn((Y-.8)/.14,0,1));return Object.assign(d.quiere,{vuela:se*(1-jt*.6),cae:ze(se*dn(.75-Pt.y*.9,.18,1.25),-.22,jt),inclina:dn(-Yt*.55,-.45,.45)*se*(1-jt),manoL:jt*.7,manoR:jt*.7,agacha:0}),d.aletea=ze(d.aletea,Math.max(se*dn(Pt.y*1.8,.05,1),jt*.35),1-Math.exp(-rt*6)),Y<1?!1:(d.p.y=P,d.monte=t.relieve(B,P,G),d.aire=!1,d.aletea=0,d.vchata-=1.9,Object.assign(d.quiere,{vuela:0,cae:0,inclina:0,manoL:0,manoR:0}),!0)}},ht=(B,P,G=.7)=>{let H=0;return Y=>{let it=os(Math.min(1,H/G));H+=Y;let rt=os(Math.min(1,H/G));return d.p.x+=B*(rt-it),d.p.z+=P*(rt-it),d.fase+=Y*2.2,d.anda=ze(d.anda,H<G?.5:0,1-Math.exp(-Y*10)),H>=G}},Rt=()=>{let B=0;return P=>(B+=P,d.quiere.manoR=B<1.7?.75+Math.sin(B*9)*.25:0,B>2)},Bt=()=>[k({cae:.42}),F(1),k({cae:0}),F(.7)],Vt=()=>t.camara.position,At=(B=0)=>()=>{let P=Vt(),G=Math.atan2(P.x-d.p.x,P.z-d.p.z)+B;return{x:d.p.x+Math.sin(G),z:d.p.z+Math.cos(G)}},ie=()=>[O(null),k({duerme:1}),F(s(18,34)),k({duerme:0}),F(1.4),k({ladea:.25}),F(.7),k({ladea:0})],We=()=>{let B=A();for(let P=0;P<40;P++){let G=s(-1.7,1.5),H=s(-.7,1.2),Y=Math.hypot(G-d.p.x,H-d.p.z);if(R(G,H,B,.11*1.1)&&Y>.4&&(Y<1.5||d.nuevo||!X()))return[G,H]}return null},Dt=(B,P,G)=>[O(()=>Te(B,P+.3,G)),F(.7),$(()=>({x:B,z:G})),k({agacha:.9,manoL:-.25,manoR:-.25}),F(.42),O(null),k({agacha:0,manoL:.5,manoR:.5}),ee(B,P,G),k({agacha:.45}),F(.16),k({agacha:0}),F(.6)];function ce([B,P,G=0],H){return!t.tramo(Te(B,G,P),Te(B,G,P))||!K(B,P,G)||!D(B,P,G)?null:Math.hypot(B-d.p.x,P-d.p.z,G-d.p.y)<.08?[]:!G&&X()&&Math.hypot(B-d.p.x,P-d.p.z)<1.7&&E(d.p.x,d.p.z,B,P)?[O(null),ct(B,P,H)]:gt(B,G,P)?Dt(B,G,P):null}function Le(){let B=[...Array.from({length:8},We).filter(Boolean).map(([P,G])=>[P,G,0]),...[...t.sitios.mesa,...t.sitios.ventana].sort(()=>i()-.5)];for(let[P,G,H]of B)if(K(P,G,H)&&(!H||D(P,G,H))&&gt(P,H,G))return Dt(P,H,G);return[Mt(2),F(1)]}function ae(B,P=1.25){let G=A(),H=[];for(let Y of m)if(Y.y<.2&&!Y.preso&&B(Y))for(let it=0;it<8;it++){let rt=it*__/8,bt=Y.h*.43+.11*P,Pt=Y.x+Math.sin(rt)*bt,Yt=Y.z+Math.cos(rt)*bt;R(Pt,Yt,Ye(G,Y),.11*.8)&&H.push([Y,Pt,Yt,Math.hypot(Pt-d.p.x,Yt-d.p.z)*.4+i()+(Math.cos(rt)>-.3?1.2:0),rt])}return H.sort((Y,it)=>Y[3]-it[3])}let Ye=(B,P)=>B.filter(G=>Math.hypot(G[0]-P.x,G[1]-P.z)>.01),De=()=>{let B=0;return P=>(B+=P,d.quiere.ladea=Math.sin(B*19)*.5*Math.max(0,1-B/.8),B>.8)},je=B=>{for(let P of[...B].sort(()=>i()-.5)){let G=ce(P);if(G)return G}return null},le,hn=!1,Ze,Ve={pintura(){let B=je([[-.31,-.28],[-.57,-.35],[-.1,-.54]]),P=()=>Te(-.36,.12,-.55),G=()=>Te(-.55,.15,-.62);return B&&[...B,$(P),O(P),k({agacha:.48,manoL:.45}),F(1.6),O(G),j(),k({agacha:0,manoL:0}),F(.8),O(null)]},libros(){let B=je([[1.07,-.35,.745],[1.22,-.27,.745],[1.28,-.49,.745]]),P=()=>Te(1.45,.88,-.07);return B&&[...B,$(P),O(P),k({cae:.32}),F(2),k({cae:0}),O(()=>Te(.85,.95,0)),j(),F(1),O(null)]},flexo(){let B=je([[-1.04,.48,.745],[-1.16,.4,.745],[-1.38,.45,.745]]),P=()=>Te(-1.23,1.26,-.19);return B&&[...B,$(P),O(P),F(.8),k({manoR:.8,ladea:-.25}),F(1.8),k({manoR:0,ladea:0}),O(()=>Te(-1.34,.82,.7)),F(2),O(null)]},pasea(){let B=We(),P=B&&ce(B);return P&&[...P,$(At(s(-.9,.9))),F(.4),k({ladea:s(-.3,.3)}),F(1.6),k({ladea:0})]},ventana(){let B=je(t.sitios.ventana);return B&&[...B,$(()=>({x:d.p.x-1,z:d.p.z+.55})),O(()=>Te(d.p.x-3,d.p.y+.5,d.p.z-.6)),W(()=>{d.brisa=1}),F(s(6,10)),k({ladea:-.3}),F(2.5),k({ladea:0}),W(()=>{d.brisa=0}),O(null)]},afiches(){let B=je(t.sitios.vista);if(!B)return null;let P=[[-.55,1.95],[-.1,2.3],[.5,2.05],[-.15,1.95]].sort(()=>i()-.5).slice(0,2);return[...B,...P.flatMap(([G,H])=>[$(()=>({x:d.p.x+Math.sign(G-d.p.x)*1,z:d.p.z+.12})),O(()=>Te(G,H,-2.45)),F(1.5),k({ladea:s(.2,.35)*(i()<.5?-1:1)}),F(s(2.4,4)),k({ladea:0})]),O(null),$(At(s(-.5,.5)))]},duerme(){let B=Ze&&i()<.65&&ce(Ze)||je(t.sitios.mesa);return B&&[...B,W(()=>{Ze=[d.p.x,d.p.z,d.p.y]}),$(At(s(-.5,.3))),F(.8),...ie()]},papeles(){let B=je(t.sitios.papeles);return B&&[...B,$(At(.25)),O("yo"),F(.9),O(null),k({duerme:1}),F(s(5,8)),k({duerme:0,manoL:1,manoR:1}),O("yo"),F(.12),Mt(1.7),F(.9),k({manoL:0,manoR:0,ladea:.25}),F(1.3),k({ladea:0}),O(null)]},asoma(){let B=A(),P=[],G=Vt();for(let H of m)if(H.y<.2&&H.h>.22&&!H.preso)for(let Y of[-1,1]){let it=Math.hypot(H.x-G.x,H.z-G.z),rt=(H.x-G.x)/it,bt=(H.z-G.z)/it,Pt=H.h*.43+.11*1.02,Yt=H.x+rt*Pt*.95-bt*Y*Pt*.3,se=H.z+bt*Pt*.95+rt*Y*Pt*.3,jt=-bt*Y,ye=rt*Y;R(Yt,se,Ye(B,H),.11*.8)&&P.push({s:[Yt,se,0],lado:Math.sign(jt),dx:jt*H.h*.2,dz:ye*H.h*.2})}for(let[H,Y,it]of t.sitios.escondite)P.push({s:[H,Y,it],lado:it?Math.sign(H):0,dx:it?Math.sign(H)*.07:0,dz:0});for(let H of P.sort(()=>i()-.5)){let Y=ce(H.s);if(!Y)continue;let it=H.lado>0?"manoR":"manoL",rt=()=>H.lado?[ht(H.dx,H.dz),k({inclina:-.26*H.lado,agacha:0,ladea:.16*H.lado,[it]:.45})]:[k({agacha:0})],bt=()=>H.lado?[k({inclina:.06*H.lado,agacha:.55,ladea:0,[it]:0}),ht(-H.dx,-H.dz,.32)]:[k({agacha:1})];return[...Y,$(At()),...H.lado?[k({agacha:.55})]:bt(),F(1.5),O("yo"),...rt(),F(1.9),...bt(),F(1.1),...rt(),F(2.4),k({inclina:0,agacha:0,ladea:0,[it]:0}),F(.6),...i()<.5?[Rt()]:[],O(null),F(.4)]}return null},daruma(B){for(let[P,G,H]of ae(Y=>Y.h<.3&&(!B||Y.d===B)).slice(0,4)){let Y=ce([G,H,0]);if(!Y)continue;let it=P.d.b.position,rt=0,bt=null;return[...Y,$(()=>it),O(()=>it),F(.8),...Bt(),()=>{let Pt=Math.max(0,Math.hypot(it.x-d.p.x,it.z-d.p.z)-P.h*.43-.0825);return bt=ht(Math.sin(d.rumbo)*Pt,Math.cos(d.rumbo)*Pt,.5),!0},Pt=>bt(Pt),k({cae:.62,manoL:.35,manoR:.35}),F(.24),W(()=>{let Pt=it.x-d.p.x,Yt=it.z-d.p.z,se=Math.hypot(Pt,Yt)||1;se<P.h*.43+.11*2.4&&t.toque(P.d,Pt/se,Yt/se)}),k({cae:-.08,manoL:0,manoR:0}),F(.45),Pt=>(rt+=Pt,d.quiere.cae=0,d.quiere.inclina=Math.sin(rt*6)*.2*Math.exp(-rt*.7),rt>2.8),k({inclina:0}),F(.6),O(null)]}return null},empuja(B){let P=A();for(let[G,H,Y,,it]of ae(rt=>rt.h<.2&&rt.y<.05&&rt.v<.05&&(!B||rt.d===B)).slice(0,10)){let rt=G.d.b.position,bt=G.d.corrido?.p,Pt=-Math.sin(it),Yt=-Math.cos(it),se=s(.09,.16);if(bt){let Me=bt.x-rt.x,he=bt.z-rt.z,ge=Math.hypot(Me,he);if(ge>.03){if((Me*Pt+he*Yt)/ge<.6)continue;se=Math.min(ge,.25),Pt=Me/ge,Yt=he/ge}}if(!R(G.x+Pt*(se+.05),G.z+Yt*(se+.05),Ye(P,G),G.h*.43+.02))continue;let jt=ce([H,Y,0]);if(!jt)continue;let ye=0,Ae,on,Kn=Me=>{ye||(Ae=rt.x,on=rt.z,t.corre(G.d)),d.empuja=G.d,G.d.b.wakeUp(),ye+=Me;let he=(rt.x-Ae)*Pt+(rt.z-on)*Yt,ge=.13*os(Math.min(1,ye*2)),pn=rt.x-d.p.x,pe=rt.z-d.p.z,bn=pn*Yt-pe*Pt;return d.p.x+=(Pt*ge+Yt*dn(bn*3,-.06,.06))*Me,d.p.z+=(Yt*ge-Pt*dn(bn*3,-.06,.06))*Me,nt(Math.atan2(Pt,Yt),Me),d.fase+=ge*Me/.1,d.anda=ze(d.anda,.9,1-Math.exp(-Me*8)),he<se&&ye<4&&Math.hypot(pn,pe)<G.h*.43+.11*3?!1:(d.empuja=null,bt&&t.corre(G.d,!0),!0)};return[...jt,$(()=>rt),O(()=>rt),F(.8),k({agacha:.3,cae:.26,manoL:.35,manoR:.35}),F(.35),Kn,k({agacha:0,cae:-.08,manoL:0,manoR:0}),F(.3),k({cae:0}),F(.8),k({ladea:s(.2,.3)*o([-1,1])}),F(1.3),k({ladea:0}),O(null)]}return null},monta(B){for(let P of m.filter(G=>G.h>.25&&G.y<1.5&&!G.preso&&G.v<.05&&(!B||G.d===B)&&t.cima(G.d).uy>.96).sort(()=>i()-.5).slice(0,4)){let G=t.cima(P.d);if(gt(G.x,G.y,G.z))return[...Dt(G.x,G.y,G.z).slice(0,-3),W(()=>{d.sobre=P.d,t.toque(P.d,Math.sin(d.rumbo)*.5,Math.cos(d.rumbo)*.5)}),k({agacha:.5,manoL:.8,manoR:.8}),F(.7),k({agacha:0,manoL:0,manoR:0}),F(.6),$(At(s(-.4,.4))),O(()=>Te(P.d.b.position.x,P.d.b.position.y-.3,P.d.b.position.z+.3)),F(1.6),O("yo"),F(1.2),...i()<.5?[Rt()]:[],O(null),F(s(5,9))]}return null},banco(){let B=ce([.545,1.05,.491]);return B&&[...B,$(()=>({x:.1,z:1.28})),O(()=>Te(.1,.01,1.28)),k({cae:.28,ladea:.17}),F(2),k({cae:0,ladea:0}),O(null),F(.5)]},saluda:()=>[O("yo"),$(At()),F(.7),Rt(),F(1),O(null)]};function Mn(){if(hn){hn=!1,d.plan=Ve.saluda(),d.hizo="saluda";return}if(le){let H=le;if(le=null,H()){d.plan=[$(H),O(H),j(),k({manoL:.65}),F(1.2),k({manoL:0}),O(null)];return}}let B=new Date().getHours(),P=B>=22||B<6,G=[["pintura",1],["libros",1],["flexo",1],["ventana",2.4],["afiches",2],["asoma",2],["duerme",P?4:1.4],["daruma",1.5],["empuja",1.5],["monta",1.7],["papeles",1.3],["banco",1],["pasea",1.2],["saluda",.6]].filter(([H])=>H!==d.hizo).map(([H,Y])=>[H,i()**(1/Y)]).sort((H,Y)=>Y[1]-H[1]);if(d.interes){let H=d.interes;d.interes=null;let Y=o(["daruma","empuja"]),it=Ve[Y](H)||Ve.daruma(H);if(it){d.plan=it,d.hizo=Y;return}}for(let[H]of G){let Y=Ve[H]();if(Y?.length){d.plan=Y,d.hizo=H;return}}d.pausa=s(3,6)}function Pn(B,P,G){if(d.quiere.vuela||d.fis||d.sube)return;let H=d.esta.duerme>.5;if(Object.assign(d.quiere,v),d.aletea=d.brisa=0,H){d.plan=[O("yo"),F(1.1),j(),...Ve.saluda()],d.pausa=6;return}let Y=[...t.sitios.ventana,...t.sitios.mesa,...t.sitios.vista].filter(([bt,Pt,Yt])=>Math.hypot(bt-d.p.x,Pt-d.p.z,Yt-d.p.y)>.7),it=G&&je(Y),rt=!it&&X()&&We();d.plan=[O(G?"yo":()=>Te(B,.1,P)),k({manoL:1,manoR:1}),Mt(G?1.5:1),F(.3),k({manoL:0,manoR:0}),...it?it.slice(-9):rt?ce(rt,.45)||[]:[],$(At()),O("yo"),F(1.6),O(null)]}let j=()=>{let B=0;return P=>(B+=P,d.quiere.ladea=B<1?.3:0,B>1.3)},fn=new en,Ce=Te(0,1,0),Ne=new en,yt=Te(0,0,0);function ke(B,P){let G=U.b;d.fis||(d.sube||(d.centro.set(d.p.x,d.p.y+d.alza+l,d.p.z),d.gq.identity()),G.position.set(d.centro.x,d.centro.y,d.centro.z),G.quaternion.set(d.gq.x,d.gq.y,d.gq.z,d.gq.w),G.angularVelocity.setZero()),d.dormia=d.esta.duerme>.5,d.plan=d.sube=d.sobre=d.empuja=null,d.alza=d.va=d.brisa=d.meta=d.v=0,Object.assign(d.quiere,v),d.fis={modo:B,t:0,quieto:0,o:P,fuerza:0},U.soltar(B!=="empujado")}function Jt(B,P,G,H,Y){if(n||d.nuevo||d.empuja===B||d.sobre===B||d.fis?.modo==="mano"||G<.05&&!d.fis)return;let it=P*Math.sqrt(Math.min(4,B.b.mass/U.b.mass)),rt=it>1.15||d.esta.vuela>.3;if(d.fis?.modo==="rueda"||d.fis&&!rt){d.fis.quieto=0;return}if(ke(rt?"rueda":"empujado",B),d.fis.fuerza=it,d.mira=()=>B.b.position,rt){let bt=Math.min(3,it);d.golpes++,U.b.velocity.y+=bt*.32,U.b.angularVelocity.x+=Y*bt*3,U.b.angularVelocity.z-=H*bt*3,d.vchata+=2}}function Kt({modo:B,o:P,fuerza:G}){let H=P?.b.position,Y=d.p.y>.05&&!D(d.p.x,d.p.z,d.p.y)||!K(d.p.x,d.p.z,d.p.y);if(P&&(d.interes=null),B==="planea")return[O("yo"),F(.5),...Y?Le():[k({ladea:.28}),F(1.2),k({ladea:0}),...i()<.5?[Rt()]:[]],O(null)];if(B==="empujado")return[O(()=>H),F(.6),k({ladea:.25}),F(1),k({ladea:0}),...Y?Le():i()<.4&&!P.fijo&&Ve.empuja(P)||[],O(null)];if(d.golpes>2){d.golpes=0;let it=je([...t.sitios.ventana,...t.sitios.vista]);return[De(),O("yo"),F(1),...it||Le(),$(At()),O("yo"),F(2.5),O(null)]}return[De(),F(.3),...H?[$(()=>H),O(()=>H),F(.7)]:[],...Y?Le():G>2?[O("yo"),k({manoL:1,manoR:1}),F(.35),Mt(.9),F(.25),k({manoL:0,manoR:0}),F(.8)]:P&&Ve.empuja(P)||[k({ladea:.3}),F(1),k({ladea:0})],O(null)]}function N(){let B=d.fis;U.tomar(),d.fis=null,Ne.setFromAxisAngle(Ce,d.rumbo),d.gq.multiply(Ne),yt.set(0,0,1).applyQuaternion(d.gq),Math.hypot(yt.x,yt.z)<.35&&yt.set(0,yt.y>0?-1:1,0).applyQuaternion(d.gq),d.rumbo=Math.atan2(yt.x,yt.z),d.gq.multiply(Ne.setFromAxisAngle(Ce,d.rumbo).invert()),d.omega=0;let P=t.alto(d.centro.x,d.centro.y+.05,d.centro.z),G=d.centro.y-P>.24?d.centro.y-.1:P;d.sube={k:0,F:B,y:G,c:d.centro.clone(),q:d.gq.clone(),dura:d.gq.angleTo(fn)>.3?.62:.16},d.quiere.agacha=d.sube.dura>.3?.6:0}function w(B){let P=d.fis,G=U.b,H=G.velocity,Y=G.angularVelocity,it=H.length();if(P.t+=B,!(G.position.y>-.5)||Math.abs(G.position.x)>3||Math.abs(G.position.z)>3)return U.tomar(),d.fis=null,ft();d.centro.set(G.position.x,G.position.y,G.position.z),d.gq.set(G.quaternion.x,G.quaternion.y,G.quaternion.z,G.quaternion.w),d.p.set(d.centro.x,d.centro.y-l,d.centro.z);let rt=d.quiere;if(P.modo==="empujado"){let bt=Vl(d.rumbo,Math.atan2(H.x,H.z)),Pt=Math.min(.42,it*.7);rt.cae=-Math.cos(bt)*Pt,rt.inclina=Math.sin(bt)*Pt,rt.manoL=rt.manoR=Math.min(.8,it*2),d.fase+=it*B/.11,d.anda=ze(d.anda,it>.05?.9:0,1-Math.exp(-B*9)),P.quieto=it<.07?P.quieto+B:0,P.quieto>.3&&N();return}if(d.anda*=Math.exp(-B*9),P.modo==="mano"){yt.copy(Ce).applyQuaternion(d.gq),Y.x-=yt.z*B*45,Y.z+=yt.x*B*45,Y.scale(Math.exp(-B*9),Y),d.mira="yo";let bt=Math.sin(x*13)*.35+.55;rt.manoL=bt,rt.manoR=1.1-bt,d.fase+=B*3,d.anda=.5;return}if(P.modo==="planea"){H.y=Math.max(H.y,-.55),yt.copy(Ce).applyQuaternion(d.gq),Y.x-=yt.z*B*40,Y.z+=yt.x*B*40,Y.scale(Math.exp(-B*7),Y),H.x=H.x*Math.exp(-B*1.5)+Math.cos(P.t*4)*.5*B,rt.vuela=.75,rt.cae=.12,rt.inclina=Math.sin(P.t*4)*.2,d.aletea=.12,P.quieto=Math.abs(H.y)<.06&&P.t>.12?P.quieto+B:0,P.quieto>.07&&(Object.assign(rt,{vuela:0,cae:0,inclina:0}),d.aletea=0,N(),d.vchata-=1.7);return}P.t>.5&&(Y.scale(Math.exp(-B*3),Y),H.x*=Math.exp(-B*2),H.z*=Math.exp(-B*2)),H.y=Math.max(H.y,-2.2),rt.manoL=rt.manoR=Math.min(1,it*.9),P.quieto=it<.2&&Y.length()<1.2?P.quieto+B:0,(P.quieto>.6||P.t>4)&&N()}function Q(B){let P=d.sube;P.k=Math.min(1,P.k+B/P.dura);let G=os(P.k);d.gq.copy(P.q).slerp(fn,G),d.p.set(P.c.x,P.y,P.c.z),d.centro.set(P.c.x,ze(P.c.y,P.y+l,G)+Math.sin(Math.PI*G)*(P.dura>.3?.035:0),P.c.z),!(P.k<1)&&(d.sube=null,d.quiere.agacha=0,P.dura>.3&&(d.vchata-=1.4),d.plan=Kt(P.F))}function vt(){let B=t.cima(d.sobre);if(!B)return ke("planea");let P=d.sobre.b,G=P.sleepState===2?0:P.velocity.length(),H=Math.hypot(B.ux,B.uz);d.p.set(B.x,B.y,B.z);let Y=m.some(bt=>bt.d===d.sobre&&bt.preso);if(B.uy<(Y?.3:.8)||G>(Y?4:1.7)){let bt=d.sobre;ke(G>1.7?"rueda":"planea",bt),U.b.velocity.set(P.velocity.x*.7,Math.max(.6,P.velocity.y+.5),P.velocity.z*.7);return}let it=Math.sin(d.rumbo),rt=Math.cos(d.rumbo);H>.02||G>.1?(d.quiere.cae=(B.uz*rt+B.ux*it)*.9,d.quiere.inclina=-(B.ux*rt-B.uz*it)*.9,d.quiere.manoL=d.quiere.manoR=Math.min(1,H*5+G*.9),d.vaiven=!0):d.vaiven&&(d.vaiven=!1,Object.assign(d.quiere,{cae:0,inclina:0,manoL:0,manoR:0}))}function pt(B){d.fis?w(B):d.sube?Q(B):Tt(B);for(let P=0;P<2;P++){let G=B/2;d.vchata=(d.vchata-d.chata*260*G)*Math.exp(-11*G),d.chata=dn(d.chata+d.vchata*G,-.22,.16)}d.parpadeo-=B,d.parpadeo<0&&(d.pest=.17,d.parpadeo=s(2,6)),d.pest=Math.max(0,d.pest-B),d.golpes=Math.max(0,d.golpes-B/25),d.fis||U.seguir(d.p.x,d.p.y+(d.sube?d.centro.y-d.p.y:d.alza+l),d.p.z,d.nuevo?0:B),U.tapa(!d.sobre,d.esta.duerme<.5)}function Tt(B){let P=d.p.clone();d.meta=0,d.guia=null;let G=L&&!d.plan;if(d.plan){let it=d.plan[0](B);it==="no"?(d.plan=null,Object.assign(d.quiere,v),d.mira=null,d.brisa=d.aletea=0,d.pausa=1):it&&(d.plan.shift(),d.plan.length||(d.plan=null,d.pausa=le||hn?.3:s(8,18)))}else G?d.quiere.duerme=1:(d.quiere.duerme&&(d.quiere.duerme=0),(d.pausa-=B)<0&&Mn());if(!d.plan&&!G&&!d.quiere.duerme){let it=null;for(let rt of m)rt.v>.12&&(!it||rt.v>it.v)&&(it=rt);if(it){d.atento=1.6;let rt=it.d.b.position;d.mira=()=>rt,d.pausa=Math.max(d.pausa,1.5)}else d.atento>0&&(d.atento-=B)<=0&&(d.mira=null)}let H=!1,Y=!1;for(let it of m){let rt=d.p.x-it.x,bt=d.p.z-it.z,Pt=Math.hypot(rt,bt)||1,Yt=Math.abs(it.y-d.p.y);if(it.preso)Pt<.55&&Yt<.6&&(H=!0);else if(it.v>.6&&Yt<.4){if(d.interes=it.d,Pt>it.h*.5+.55)continue;Y=!0;let se=it.d.b.velocity;d.decide!==it.d&&d.esta.duerme<.3&&!d.alza&&!d.sobre&&(se.x*rt+se.z*bt)/Pt>.6&&(d.decide=it.d,i()<.35&&Pn(it.x,it.z,!1))}}if(Y||(d.decide=null),!d.plan&&H!==d.alerta&&!d.quiere.duerme&&!d.sobre&&(d.alerta=H,Object.assign(d.quiere,{agacha:H?.32:0,manoL:H?.3:0,manoR:H?.3:0})),d.interes&&!d.plan&&(d.pausa=Math.min(d.pausa,2.2)),!(d.sobre&&(vt(),d.fis))){if(d.v=ze(d.v,d.meta,1-Math.exp(-B*9)),d.v<.008&&(d.v=0),d.meta||(d.omega*=Math.exp(-B*10)),d.v&&!d.quiere.vuela){if(d.p.x+=Math.sin(d.rumbo)*d.v*B,d.p.z+=Math.cos(d.rumbo)*d.v*B,X()){for(let it of m)if(it.y<.25&&it.d!==d.empuja){let rt=d.p.x-it.x,bt=d.p.z-it.z,Pt=Math.hypot(rt,bt)||1,Yt=it.h*.43+.11*.8-Pt;Yt>0&&(d.p.x+=rt/Pt*Yt,d.p.z+=bt/Pt*Yt)}}}else if(!d.v&&!d.quiere.vuela&&!d.sobre&&!d.empuja&&!d.alza)for(let it of m){let rt=d.p.x-it.x,bt=d.p.z-it.z,Pt=Math.hypot(rt,bt),Yt=it.h*.43+.11*.5-Pt;if(Yt<.002||Math.abs(it.y-d.p.y)>.2)continue;let se=Math.min(Yt,.16*B),jt=Pt>.01?rt/Pt:1,ye=Pt>.01?bt/Pt:0;d.p.y>.05&&!D(d.p.x+jt*.05,d.p.z+ye*.05,d.p.y)||(d.p.x+=jt*se,d.p.z+=ye*se,d.fase+=se/.06,d.anda=Math.max(d.anda,.45))}!d.sobre&&!d.p.equals(P)&&(!t.tramo(P,d.p)||P.y>.05&&P.y===d.p.y&&!d.quiere.vuela&&!D(d.p.x,d.p.z,d.p.y))&&(d.p.copy(P),d.v=d.meta=d.aletea=0,d.plan=d.empuja=d.mira=null,Object.assign(d.quiere,v),d.pausa=.4,d.p.y>.05&&!D(d.p.x,d.p.z,d.p.y)&&(d.plan=Le())),d.fase+=d.v*B/.17,d.anda=ze(d.anda,d.v>.03?1:0,1-Math.exp(-B*8)),d.anda<.004&&(d.anda=0),(d.va||d.alza)&&(d.va-=7*B,d.alza+=d.va*B,d.alza<=0&&(d.vchata-=2,d.alza=d.va=0))}}let Ct=new ii,ot=new en,ut=new Ee,wt=new Ee,Ot=new en,z=Te(0,0,0),at=Te(0,0,0),mt=Te(1,1,1);function _t(B){let P=d.mira==="yo"?Vt():d.mira?.()||d.guia,G=d.quiere,H=d.esta;if(P){let qt=Vl(d.rumbo,Math.atan2(P.x-d.p.x,P.z-d.p.z)),be=Math.hypot(P.x-d.p.x,P.z-d.p.z);G.mx=dn(qt,-1.15,1.15),G.my=dn(Math.atan2(P.y-d.p.y-js*.68,be),-.5,.6)}else G.mx=Math.sin(x*.23)*Math.sin(x*.11+2)*.5,G.my=Math.sin(x*.17+1)*.06;d.cambia=0;for(let qt in H){if(d.nuevo){H[qt]=G[qt],d.va_[qt]=0;continue}let[be,Ke]=C[qt],S=B/3;for(let q=0;q<3;q++)d.va_[qt]+=(be*be*(G[qt]-H[qt])-2*Ke*be*d.va_[qt])*S,H[qt]+=d.va_[qt]*S;d.cambia=Math.max(d.cambia,Math.abs(d.va_[qt]))}d.aire&&!d.quiere.vuela&&(d.aire=!1);let Y=d.sobre||d.fis||d.aire?0:t.relieve(d.p.x,d.p.y,d.p.z);d.monte=d.nuevo?Y:d.monte+(Y-d.monte)*(1-Math.exp(-B*(Y>d.monte?22:9)));let it=d.fase*Math.PI,rt=d.anda,bt=os(dn(H.duerme,0,1)),Pt=dn(H.vuela,0,1),Yt=dn(H.agacha,0,1)*(1-bt),se=Math.sin(x*ze(1.9,1.1,bt))*ze(.006,.02,bt),jt=Math.sin(it)*.17*rt+H.inclina,ye=Math.abs(Math.sin(jt))*.3*(1-Pt),Ae=js,on=(1-Yt*.38)*(1+d.chata+se),Kn=1+Yt*.12-d.chata*.4;ot.setFromEuler(Ct.set(H.cae*ze(.8,1,Pt),d.rumbo+Math.cos(it)*.16*rt,jt,"YXZ")),ut.compose(z.set(0,.4*Pt,0).applyQuaternion(ot).multiplyScalar(-Ae).add(at.set(d.p.x,d.p.y+d.monte+d.alza+(ye+.4*Pt+Math.sin(x*2.1)*.02*Pt)*Ae,d.p.z)),ot,mt),(d.fis||d.sube)&&(ot.premultiply(d.gq),ut.compose(z.set(0,-l,0).applyQuaternion(ot).add(d.centro),ot,mt));let Me=r.donde,he=Math.sin(x*17)*d.aletea;for(let qt in Xh)for(let be of qt.endsWith("L")?[1,-1]:[1]){let[Ke,S,q]=Xh[qt],st=Me[be<0?qt.slice(0,-1)+"R":qt],tt=ze(ze(Ke[0],S[0],bt),q[0],Pt),et=ze(ze(Ke[1],S[1],bt),q[1],Pt),St=ze(ze(Ke[2],S[2],bt),q[2],Pt);if(qt==="manoL"){let kt=be>0?H.manoL:H.manoR;et+=kt*.34+he*.24+Math.sin(it)*be*.07*rt+Math.sin(x*7.3+be)*.016*d.brisa,tt-=kt*.02+Math.abs(he)*.05,St+=Math.cos(it)*be*.06*rt}qt==="codoL"&&(et+=he*.05),st.set(tt*be*Kn,et*on,St*Kn).multiplyScalar(Ae).applyMatrix4(ut)}Ot.setFromEuler(Ct.set(-H.my*(1-bt)-H.cae*.55*Pt+bt*.1,H.mx*(1-bt)*(1-Pt*.6)-bt*.25,-H.ladea-jt*.62-bt*.18,"YXZ")),wt.compose(z.set(ze(0,-.22,bt),ze(.5*on,.045,bt)+se*.4,ze(.05,.24,bt)),Ot,mt);let ge=d.antes;if(B>0&&!d.nuevo){at.copy(Me.cima),d.brisa>.01&&(d.vrabo.x+=Math.sin(x*5.1)*Math.sin(x*1.7)*.9*d.brisa*B);for(let qt=0;qt<2;qt++){let be=B/2;d.vrabo.addScaledVector(d.rabo,-190*be).multiplyScalar(Math.exp(-7*be)),d.rabo.addScaledVector(d.vrabo,be).clampLength(0,.035)}}for(let qt in Ao)for(let be of qt.endsWith("L")?[1,-1]:[1]){let Ke=Ao[qt];Me[be<0?qt.slice(0,-1)+"R":qt].set(Ke[0]*be,Ke[1],Ke[2]).applyMatrix4(wt).multiplyScalar(Ae).applyMatrix4(ut)}if(d.nuevo?(ge.copy(Me.cima),d.rabo.set(0,0,0),d.vrabo.set(0,0,0)):B>0&&(d.vrabo.addScaledVector(z.copy(Me.cima).sub(ge).clampLength(0,.05),-14),ge.copy(Me.cima)),Me.punta.add(d.rabo),Pt<.5){let qt=(d.fis||d.sube?Math.min(d.suelo,d.centro.y):d.p.y+d.monte+d.alza)-(d.sobre?.012:0)+.002,be=1/0;for(let S in Me)Me[S].y<be&&(be=Me[S].y);let Ke=(qt-be)*(1-Pt*2);if(Ke>0)for(let S in Me)Me[S].y+=Ke}let pn=d.sobre||d.fis||d.sube||d.aire||d.alza?0:(1-Pt)*(1-rt);for(let qt of y_){let be=Me[qt];pn&&(d.nuevo||M%4===0)&&(d.cae_[qt]=Math.min(0,Math.max(-.035,t.relieve(be.x,d.p.y,be.z,.03)-d.monte)));let Ke=pn*d.cae_[qt];d.baja[qt]=d.nuevo?Ke:d.baja[qt]+(Ke-d.baja[qt])*(1-Math.exp(-B*12)),be.y+=d.baja[qt]}d.cierra=Math.max(d.pest?Math.sin(Math.PI*d.pest/.17):0,os(dn(bt*1.3-.2,0,1))),r.mirada.set(dn(H.mx,-1,1)*.022,dn(H.my,-.6,.6)*.02,d.cierra),r.doblar(),d.fis||d.sube?d.c.copy(d.centro):d.c.set(d.p.x,d.p.y+d.alza+Ae*ze(.45,.2,bt),d.p.z),(d.fis||d.sube)&&(d.suelo=t.alto(d.p.x,d.c.y,d.p.z));let{baseL:pe,baseR:bn,proa:Ge,popa:Sn}=Me,xi=1/0;for(let qt in Me)xi=Math.min(xi,Me[qt].y-(d.baja[qt]||0));if(r.pies.set((pe.x+bn.x+Ge.x+Sn.x)/4,xi,(pe.z+bn.z+Ge.z+Sn.z)/4,1),r.planta.set(Math.max(.04,pe.distanceTo(bn)*.5),Math.max(.04,Ge.distanceTo(Sn)*.55),Math.cos(d.rumbo),Math.sin(d.rumbo)),r.luz.apoyo.value=d.fis||d.sube?.3:1-Pt*.8,r.alto&&(r.alto.value=Ae*ze(.42,.16,bt)),d.nuevo||M%5===0){let qt=e(d.c);r.luz.vr.value.set(qt[0],qt[1],qt[2],qt[3]),r.luz.vg.value.set(qt[4],qt[5],qt[6],qt[7]),r.luz.vb.value.set(qt[8],qt[9],qt[10],qt[11])}d.nuevo=!1,M++}function It(B){if(n)return!1;let P=t.solo();return P&&L&&!d.plan&&!d.fis&&!d.sube&&d.esta.duerme>.995?(U.seguir(d.p.x,d.p.y+l,d.p.z,0),!1):(L=P?1:0,x+=B,m=t.darumas(),pt(B),_t(B),!0)}function ft(){m=t.darumas();let B=[...t.sitios.mesa,...t.sitios.ventana].sort(()=>i()-.5).find(([G,H,Y])=>t.tramo(Te(G,Y,H),Te(G,Y,H))&&K(G,H,Y)&&D(G,H,Y))||[...We()||[-.5,.9],0];d.p.set(B[0],B[2],B[1]);let P=At(s(-.4,.4))();d.rumbo=Math.atan2(P.x-d.p.x,P.z-d.p.z),d.nuevo=!0,d.plan=d.sobre=d.empuja=d.sube=null,Object.assign(d.quiere,v),r.todo.visible=r.eco.visible=!0,_t(0)}return{grupo:[d],paso:It,empezar:ft,planes:Ve,llegar:ce,observar(B){n||(le=B,d.pausa=.3)},bienvenida(){n||(hn=!0,d.pausa=.2)},calma:()=>!d.fis&&!d.sube&&!d.empuja&&!d.v&&!d.alza&&!d.quiere.vuela&&d.cambia<.12&&d.anda<.05,volverALuz(){d.nuevo=!0,_t(0)},dormidos:()=>L===1&&!d.plan&&!d.fis&&!d.sube&&d.esta.duerme>.995,asustar(){Pn(d.p.x,d.p.z+.1,!0)},golpe:Jt,fisico:()=>!!(d.fis||d.sube||d.empuja),agarrar(){ke("mano"),d.vchata+=2},soltar(B){d.fis?.modo==="mano"&&(ke(B>1.7?"rueda":"planea"),d.mira=null)}}}var Ts=class r{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new T);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new T);let n=this.elements,i=t.x,s=t.y,o=t.z;return e.x=n[0]*i+n[1]*s+n[2]*o,e.y=n[3]*i+n[4]*s+n[5]*o,e.z=n[6]*i+n[7]*s+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new r);let n=this.elements,i=t.elements,s=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],f=n[5],u=n[6],p=n[7],g=n[8],y=i[0],m=i[1],x=i[2],M=i[3],L=i[4],A=i[5],R=i[6],E=i[7],v=i[8];return s[0]=o*y+a*M+l*R,s[1]=o*m+a*L+l*E,s[2]=o*x+a*A+l*v,s[3]=c*y+h*M+f*R,s[4]=c*m+h*L+f*E,s[5]=c*x+h*A+f*v,s[6]=u*y+p*M+g*R,s[7]=u*m+p*L+g*E,s[8]=u*x+p*A+g*v,e}scale(t,e){e===void 0&&(e=new r);let n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new T);let n=3,i=4,s=[],o,a;for(o=0;o<n*i;o++)s.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)s[o+i*a]=this.elements[o+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3,c=l,h,f=4,u;do{if(o=c-l,s[o+i*o]===0){for(a=o+1;a<c;a++)if(s[o+i*a]!==0){h=f;do u=f-h,s[u+i*o]+=s[u+i*a];while(--h);break}}if(s[o+i*o]!==0)for(a=o+1;a<c;a++){let p=s[o+i*a]/s[o+i*o];h=f;do u=f-h,s[u+i*a]=u<=o?0:s[u+i*a]-s[u+i*o]*p;while(--h)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new r);let e=3,n=6,i=b_,s,o;for(s=0;s<3;s++)for(o=0;o<3;o++)i[s+n*o]=this.elements[s+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,l=a,c,h=n,f;do{if(s=l-a,i[s+n*s]===0){for(o=s+1;o<l;o++)if(i[s+n*o]!==0){c=h;do f=h-c,i[f+n*s]+=i[f+n*o];while(--c);break}}if(i[s+n*s]!==0)for(o=s+1;o<l;o++){let u=i[s+n*o]/i[s+n*s];c=h;do f=h-c,i[f+n*o]=f<=s?0:i[f+n*o]-i[f+n*s]*u;while(--c)}}while(--a);s=2;do{o=s-1;do{let u=i[s+n*o]/i[s+n*s];c=n;do f=n-c,i[f+n*o]=i[f+n*o]-i[f+n*s]*u;while(--c)}while(o--)}while(--s);s=2;do{let u=1/i[s+n*s];c=n;do f=n-c,i[f+n*s]=i[f+n*s]*u;while(--c)}while(s--);s=2;do{o=2;do{if(f=i[e+o+n*s],isNaN(f)||f===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,o,f)}while(o--)}while(s--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,s=t.w,o=e+e,a=n+n,l=i+i,c=e*o,h=e*a,f=e*l,u=n*a,p=n*l,g=i*l,y=s*o,m=s*a,x=s*l,M=this.elements;return M[0]=1-(u+g),M[1]=h-x,M[2]=f+m,M[3]=h+x,M[4]=1-(c+g),M[5]=p-y,M[6]=f-m,M[7]=p+y,M[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new r);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},b_=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],T=class r{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new r);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*s-l*i,e.y=l*n-o*s,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new r(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new r(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Ts([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return(s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new r),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new r),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=S_,s=1/n;i.set(this.x*s,this.y*s,this.z*s);let o=w_;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,s=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Xf),Xf.almostEquals(t,e)}clone(){return new r(this.x,this.y,this.z)}};T.ZERO=new T(0,0,0);T.UNIT_X=new T(1,0,0);T.UNIT_Y=new T(0,1,0);T.UNIT_Z=new T(0,0,1);var S_=new T,w_=new T,Xf=new T,ci=class r{constructor(t){t===void 0&&(t={}),this.lowerBound=new T,this.upperBound=new T,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let s=this.lowerBound,o=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),o.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Yf),c=Yf),c.x>o.x&&(o.x=c.x),c.x<s.x&&(s.x=c.x),c.y>o.y&&(o.y=c.y),c.y<s.y&&(s.y=c.y),c.z>o.z&&(o.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(o,o)),i&&(s.x-=i,s.y-=i,s.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new r().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,o=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,o,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let n=jf,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],f=n[7];this.getCorners(i,s,o,a,l,c,h,f);for(let u=0;u!==8;u++){let p=n[u];t.pointToLocal(p,p)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=jf,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],f=n[7];this.getCorners(i,s,o,a,l,c,h,f);for(let u=0;u!==8;u++){let p=n[u];t.pointToWorld(p,p)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,s=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,f=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,p=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(f,u)),g=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(f,u));return!(g<0||p>g)}},Yf=new T,jf=[new T,new T,new T,new T,new T,new T,new T,new T],Yl=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){let o=s;s=i,i=o}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},jl=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}},Fn=class r{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new T),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=A_,i=E_;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+i*c-s*l,e.y=i*h+o*l+s*a-n*c,e.z=s*h+o*c+n*l-i*a,e.w=o*h-n*a-i*l-s*c,e}inverse(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+s*s);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new T);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*s-l*i,f=c*i+l*n-o*s,u=c*s+o*i-a*n,p=-o*n-a*i-l*s;return e.x=h*c+p*-o+f*-l-u*-a,e.y=f*c+p*-a+u*-o-h*-l,e.z=u*c+p*-l+h*-a-f*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,s=0),n===void 0){let f=o*o,u=a*a,p=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*u-2*p),i=Math.asin(2*h),s=Math.atan2(2*o*c-2*a*l,1-2*f-2*p)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let s=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="YXZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="ZXY"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="ZYX"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="YZX"?(this.x=l*o*a+s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a-l*c*h):i==="XZY"&&(this.x=l*o*a-s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a+l*c*h),this}clone(){return new r(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new r);let i=this.x,s=this.y,o=this.z,a=this.w,l=t.x,c=t.y,h=t.z,f=t.w,u,p,g,y,m;return p=i*l+s*c+o*h+a*f,p<0&&(p=-p,l=-l,c=-c,h=-h,f=-f),1-p>1e-6?(u=Math.acos(p),g=Math.sin(u),y=Math.sin((1-e)*u)/g,m=Math.sin(e*u)/g):(y=1-e,m=e),n.x=y*i+m*l,n.y=y*s+m*c,n.z=y*o+m*h,n.w=y*a+m*f,n}integrate(t,e,n,i){i===void 0&&(i=new r);let s=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,f=this.w,u=e*.5;return i.x+=u*(s*f+o*h-a*c),i.y+=u*(o*f+a*l-s*h),i.z+=u*(a*f+s*c-o*l),i.w+=u*(-s*l-o*c-a*h),i}},A_=new T,E_=new T,T_={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Wt=class r{constructor(t){t===void 0&&(t={}),this.id=r.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Wt.idCounter=0;Wt.types=T_;var Be=class r{constructor(t){t===void 0&&(t={}),this.position=new T,this.quaternion=new Fn,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return r.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return r.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new T),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new T),n.vsub(t,i),e.conjugate(Zf),Zf.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new T),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new T),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new T),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},Zf=new Fn,Qh=class r extends Wt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:o}=t;super({type:Wt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new T;for(let s=0;s!==t.length;s++){let o=t[s],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let h=!1;for(let f=0;f!==n.length;f++)if(n[f].almostEquals(i)||n[f].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new T;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],o=this.vertices[n[2]];r.computeNormal(i,s,o,e)}static computeNormal(t,e,n,i){let s=new T,o=new T;e.vsub(t,o),n.vsub(e,s),s.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,o,a,l,c){let h=new T,f=-1,u=-Number.MAX_VALUE;for(let g=0;g<n.faces.length;g++){h.copy(n.faceNormals[g]),s.vmult(h,h);let y=h.dot(o);y>u&&(u=y,f=g)}let p=[];for(let g=0;g<n.faces[f].length;g++){let y=n.vertices[n.faces[f][g]],m=new T;m.copy(y),s.vmult(m,m),i.vadd(m,m),p.push(m)}f>=0&&this.clipFaceAgainstHull(o,t,e,p,a,l,c)}findSeparatingAxis(t,e,n,i,s,o,a,l){let c=new T,h=new T,f=new T,u=new T,p=new T,g=new T,y=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let x=0;x!==m.uniqueAxes.length;x++){n.vmult(m.uniqueAxes[x],c);let M=m.testSepAxis(c,t,e,n,i,s);if(M===!1)return!1;M<y&&(y=M,o.copy(c))}else{let x=a?a.length:m.faces.length;for(let M=0;M<x;M++){let L=a?a[M]:M;c.copy(m.faceNormals[L]),n.vmult(c,c);let A=m.testSepAxis(c,t,e,n,i,s);if(A===!1)return!1;A<y&&(y=A,o.copy(c))}}if(t.uniqueAxes)for(let x=0;x!==t.uniqueAxes.length;x++){s.vmult(t.uniqueAxes[x],h);let M=m.testSepAxis(h,t,e,n,i,s);if(M===!1)return!1;M<y&&(y=M,o.copy(h))}else{let x=l?l.length:t.faces.length;for(let M=0;M<x;M++){let L=l?l[M]:M;h.copy(t.faceNormals[L]),s.vmult(h,h);let A=m.testSepAxis(h,t,e,n,i,s);if(A===!1)return!1;A<y&&(y=A,o.copy(h))}}for(let x=0;x!==m.uniqueEdges.length;x++){n.vmult(m.uniqueEdges[x],u);for(let M=0;M!==t.uniqueEdges.length;M++)if(s.vmult(t.uniqueEdges[M],p),u.cross(p,g),!g.almostZero()){g.normalize();let L=m.testSepAxis(g,t,e,n,i,s);if(L===!1)return!1;L<y&&(y=L,o.copy(g))}}return i.vsub(e,f),f.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,s,o){let a=this;r.project(a,t,n,i,Yh),r.project(e,t,s,o,jh);let l=Yh[0],c=Yh[1],h=jh[0],f=jh[1];if(l<f||h<c)return!1;let u=l-f,p=h-c;return u<p?u:p}calculateLocalInertia(t,e){let n=new T,i=new T;this.computeLocalAABB(i,n);let s=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*s*2*s)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,o,a){let l=new T,c=new T,h=new T,f=new T,u=new T,p=new T,g=new T,y=new T,m=this,x=[],M=i,L=x,A=-1,R=Number.MAX_VALUE;for(let U=0;U<m.faces.length;U++){l.copy(m.faceNormals[U]),n.vmult(l,l);let X=l.dot(t);X<R&&(R=X,A=U)}if(A<0)return;let E=m.faces[A];E.connectedFaces=[];for(let U=0;U<m.faces.length;U++)for(let X=0;X<m.faces[U].length;X++)E.indexOf(m.faces[U][X])!==-1&&U!==A&&E.connectedFaces.indexOf(U)===-1&&E.connectedFaces.push(U);let v=E.length;for(let U=0;U<v;U++){let X=m.vertices[E[U]],K=m.vertices[E[(U+1)%v]];X.vsub(K,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),f.copy(this.faceNormals[A]),n.vmult(f,f),e.vadd(f,f),h.cross(f,u),u.negate(u),p.copy(X),n.vmult(p,p),e.vadd(p,p);let D=E.connectedFaces[U];g.copy(this.faceNormals[D]);let F=this.getPlaneConstantOfFace(D);y.copy(g),n.vmult(y,y);let W=F-y.dot(e);for(this.clipFaceAgainstPlane(M,L,y,W);M.length;)M.shift();for(;L.length;)M.push(L.shift())}g.copy(this.faceNormals[A]);let C=this.getPlaneConstantOfFace(A);y.copy(g),n.vmult(y,y);let d=C-y.dot(e);for(let U=0;U<M.length;U++){let X=y.dot(M[U])+d;if(X<=s&&(console.log(`clamped: depth=${X} to minDist=${s}`),X=s),X<=o){let K=M[U];if(X<=1e-6){let D={point:K,normal:y,depth:X};a.push(D)}}}}clipFaceAgainstPlane(t,e,n,i){let s,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+i,s<0)if(o<0){let f=new T;f.copy(c),e.push(f)}else{let f=new T;l.lerp(c,s/(s-o),f),e.push(f)}else if(o<0){let f=new T;l.lerp(c,s/(s-o),f),e.push(f),e.push(c)}l=c,s=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new T);let n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new T);let n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let s=this.vertices,o,a,l,c,h,f,u=new T;for(let p=0;p<s.length;p++){u.copy(s[p]),e.vmult(u,u),t.vadd(u,u);let g=u;(o===void 0||g.x<o)&&(o=g.x),(c===void 0||g.x>c)&&(c=g.x),(a===void 0||g.y<a)&&(a=g.y),(h===void 0||g.y>h)&&(h=g.y),(l===void 0||g.z<l)&&(l=g.z),(f===void 0||g.z>f)&&(f=g.z)}n.set(o,a,l),i.set(c,h,f)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new T);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){let o=i[s];e.vmult(o,o)}for(let s=0;s<this.faceNormals.length;s++){let o=this.faceNormals[s];e.vmult(o,o)}}if(t)for(let s=0;s<n;s++){let o=i[s];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,s=null,o=new T;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=i[a],c=e[n[a][0]],h=new T;t.vsub(c,h);let f=l.dot(h),u=new T;o.vsub(c,u);let p=l.dot(u);if(f<0&&p>0||f>0&&p<0)return!1}return s?1:-1}static project(t,e,n,i,s){let o=t.vertices.length,a=R_,l=0,c=0,h=I_,f=t.vertices;h.setZero(),Be.vectorToLocalFrame(n,i,e,a),Be.pointToLocalFrame(n,i,h,h);let u=h.dot(a);c=l=f[0].dot(a);for(let p=1;p<o;p++){let g=f[p].dot(a);g>l&&(l=g),g<c&&(c=g)}if(c-=u,l-=u,c>l){let p=c;c=l,l=p}s[0]=l,s[1]=c}},Yh=[],jh=[],C_=new T,R_=new T,I_=new T,Dr=class r extends Wt{constructor(t){super({type:Wt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=T,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new Qh({vertices:s,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new T),r.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<s.length;o++)Es.set(s[o][0],s[o][1],s[o][2]),e.vmult(Es,Es),t.vadd(Es,Es),n(Es.x,Es.y,Es.z)}calculateWorldAABB(t,e,n,i){let s=this.halfExtents;Gi[0].set(s.x,s.y,s.z),Gi[1].set(-s.x,s.y,s.z),Gi[2].set(-s.x,-s.y,s.z),Gi[3].set(-s.x,-s.y,-s.z),Gi[4].set(s.x,-s.y,-s.z),Gi[5].set(s.x,s.y,-s.z),Gi[6].set(-s.x,s.y,-s.z),Gi[7].set(s.x,-s.y,s.z);let o=Gi[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=Gi[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,f=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),f>i.z&&(i.z=f),c<n.x&&(n.x=c),h<n.y&&(n.y=h),f<n.z&&(n.z=f)}}},Es=new T,Gi=[new T,new T,new T,new T,new T,new T,new T,new T],cu={DYNAMIC:1,STATIC:2,KINEMATIC:4},hu={AWAKE:0,SLEEPY:1,SLEEPING:2},$t=class r extends jl{constructor(t){t===void 0&&(t={}),super(),this.id=r.idCounter++,this.index=-1,this.world=null,this.vlambda=new T,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new T,this.previousPosition=new T,this.interpolatedPosition=new T,this.initPosition=new T,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new T,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new T,this.force=new T;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?r.STATIC:r.DYNAMIC,typeof t.type==typeof r.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=r.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new T,this.quaternion=new Fn,this.initQuaternion=new Fn,this.previousQuaternion=new Fn,this.interpolatedQuaternion=new Fn,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new T,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new T,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new T,this.invInertia=new T,this.invInertiaWorld=new Ts,this.invMassSolve=0,this.invInertiaSolve=new T,this.invInertiaWorldSolve=new Ts,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new T(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new T(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new ci,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new T,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=r.AWAKE,this.wakeUpAfterNarrowphase=!1,t===r.SLEEPING&&this.dispatchEvent(r.wakeupEvent)}sleep(){this.sleepState=r.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===r.AWAKE&&n<i?(this.sleepState=r.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(r.sleepyEvent)):e===r.SLEEPY&&n>i?this.wakeUp():e===r.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(r.sleepEvent))}}updateSolveMassProperties(){this.sleepState===r.SLEEPING||this.type===r.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new T),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new T),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new T),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new T),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new T,s=new Fn;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let s=0;s!==n;s++){let o=t[s];o.updateBoundingSphereRadius();let a=e[s].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=P_,o=L_,a=this.quaternion,l=this.aabb,c=N_;for(let h=0;h!==i;h++){let f=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(n[h],o),f.calculateWorldAABB(s,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=F_,i=D_;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new T),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=B_;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new T),this.type!==r.DYNAMIC)return;let n=O_,i=z_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===r.DYNAMIC&&(this.sleepState===r.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new T),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=e,i=V_;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let s=k_;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new T),this.type!==r.DYNAMIC)return;let n=G_,i=H_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=W_;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Dr.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new T;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===r.DYNAMIC||this.type===r.KINEMATIC)||this.sleepState===r.SLEEPING)return;let i=this.velocity,s=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,f=this.invInertiaWorld,u=this.linearFactor,p=h*t;i.x+=a.x*p*u.x,i.y+=a.y*p*u.y,i.z+=a.z*p*u.z;let g=f.elements,y=this.angularFactor,m=l.x*y.x,x=l.y*y.y,M=l.z*y.z;s.x+=t*(g[0]*m+g[1]*x+g[2]*M),s.y+=t*(g[3]*m+g[4]*x+g[5]*M),s.z+=t*(g[6]*m+g[7]*x+g[8]*M),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};$t.idCounter=0;$t.COLLIDE_EVENT_NAME="collide";$t.DYNAMIC=cu.DYNAMIC;$t.STATIC=cu.STATIC;$t.KINEMATIC=cu.KINEMATIC;$t.AWAKE=hu.AWAKE;$t.SLEEPY=hu.SLEEPY;$t.SLEEPING=hu.SLEEPING;$t.wakeupEvent={type:"wakeup"};$t.sleepyEvent={type:"sleepy"};$t.sleepEvent={type:"sleep"};var P_=new T,L_=new Fn,N_=new ci,F_=new Ts,D_=new Ts,U_=new Ts,B_=new T,O_=new T,z_=new T,V_=new T,k_=new T,G_=new T,H_=new T,W_=new T,Zl=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&$t.STATIC)!==0||t.sleepState===$t.SLEEPING)&&((e.type&$t.STATIC)!==0||e.sleepState===$t.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let s=q_;e.position.vsub(t.position,s);let o=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=X_,i=Y_,s=j_,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=i[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new T;t.position.vsub(e.position,n);let i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},q_=new T;new T;new Fn;new T;var X_={keys:[]},Y_=[],j_=[];new T;var Dw=new T;new T;var tu=class extends Zl{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,s=i.length,o,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}},Ur=class{constructor(){this.rayFromWorld=new T,this.rayToWorld=new T,this.hitNormalWorld=new T,this.hitPointWorld=new T,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=o,this.distance=a}},ap,lp,cp,hp,up,dp,fp,uu={CLOSEST:1,ANY:2,ALL:4};ap=Wt.types.SPHERE;lp=Wt.types.PLANE;cp=Wt.types.BOX;hp=Wt.types.CYLINDER;up=Wt.types.CONVEXPOLYHEDRON;dp=Wt.types.HEIGHTFIELD;fp=Wt.types.TRIMESH;var gi=class r{get[ap](){return this._intersectSphere}get[lp](){return this._intersectPlane}get[cp](){return this._intersectBox}get[hp](){return this._intersectConvex}get[up](){return this._intersectConvex}get[dp](){return this._intersectHeightfield}get[fp](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new T),e===void 0&&(e=new T),this.from=t.clone(),this.to=e.clone(),this.direction=new T,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=r.ANY,this.result=new Ur,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||r.ANY,this.result=e.result||new Ur,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB($f),Zh.length=0,t.broadphase.aabbQuery(t,$f,Zh),this.intersectBodies(Zh),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=Z_,s=$_;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],s),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let s=this.from;if(dy(s,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){let o=this.from,a=this.to,l=this.direction,c=new T(0,0,1);e.vmult(c,c);let h=new T;o.vsub(n,h);let f=h.dot(c);a.vsub(n,h);let u=h.dot(c);if(f*u>0||o.distanceTo(a)<f)return;let p=c.dot(l);if(Math.abs(p)<this.precision)return;let g=new T,y=new T,m=new T;o.vsub(n,g);let x=-c.dot(g)/p;l.scale(x,y),o.vadd(y,m),this.reportIntersection(c,m,s,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;let o=J_;o.from.copy(this.from),o.to.copy(this.to),Be.pointToLocalFrame(n,e,o.from,o.from),Be.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=K_,l,c,h,f;l=c=0,h=f=t.data.length-1;let u=new ci;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),f=Math.min(f,a[1]+1);for(let p=l;p<h;p++)for(let g=c;g<f;g++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(p,g,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(p,g,!1),Be.pointToWorldFrame(n,e,t.pillarOffset,Gl),this._intersectConvex(t.pillarConvex,e,Gl,i,s,Jf),this.result.shouldStop)return;t.getConvexTrianglePillar(p,g,!0),Be.pointToWorldFrame(n,e,t.pillarOffset,Gl),this._intersectConvex(t.pillarConvex,e,Gl,i,s,Jf)}}}_intersectSphere(t,e,n,i,s){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),f=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,u=h**2-4*c*f,p=Q_,g=ty;if(!(u<0))if(u===0)o.lerp(a,u,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,s,i,-1);else{let y=(-h-Math.sqrt(u))/(2*c),m=(-h+Math.sqrt(u))/(2*c);if(y>=0&&y<=1&&(o.lerp(a,y,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,s,i,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,s,i,-1))}}_intersectConvex(t,e,n,i,s,o){let a=ey,l=Kf,c=o&&o.faceList||null,h=t.faces,f=t.vertices,u=t.faceNormals,p=this.direction,g=this.from,y=this.to,m=g.distanceTo(y),x=c?c.length:h.length,M=this.result;for(let L=0;!M.shouldStop&&L<x;L++){let A=c?c[L]:L,R=h[A],E=u[A],v=e,C=n;l.copy(f[R[0]]),v.vmult(l,l),l.vadd(C,l),l.vsub(g,l),v.vmult(E,a);let d=p.dot(a);if(Math.abs(d)<this.precision)continue;let U=a.dot(l)/d;if(!(U<0)){p.scale(U,Zn),Zn.vadd(g,Zn),Ci.copy(f[R[0]]),v.vmult(Ci,Ci),C.vadd(Ci,Ci);for(let X=1;!M.shouldStop&&X<R.length-1;X++){Hi.copy(f[R[X]]),Wi.copy(f[R[X+1]]),v.vmult(Hi,Hi),v.vmult(Wi,Wi),C.vadd(Hi,Hi),C.vadd(Wi,Wi);let K=Zn.distanceTo(g);!(r.pointInTriangle(Zn,Ci,Hi,Wi)||r.pointInTriangle(Zn,Hi,Ci,Wi))||K>m||this.reportIntersection(a,Zn,s,i,A)}}}}_intersectTrimesh(t,e,n,i,s,o){let a=sy,l=hy,c=uy,h=Kf,f=ry,u=oy,p=ay,g=cy,y=ly,m=t.indices;t.vertices;let x=this.from,M=this.to,L=this.direction;c.position.copy(n),c.quaternion.copy(e),Be.vectorToLocalFrame(n,e,L,f),Be.pointToLocalFrame(n,e,x,u),Be.pointToLocalFrame(n,e,M,p),p.x*=t.scale.x,p.y*=t.scale.y,p.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,p.vsub(u,f),f.normalize();let A=u.distanceSquared(p);t.tree.rayQuery(this,c,l);for(let R=0,E=l.length;!this.result.shouldStop&&R!==E;R++){let v=l[R];t.getNormal(v,a),t.getVertex(m[v*3],Ci),Ci.vsub(u,h);let C=f.dot(a),d=a.dot(h)/C;if(d<0)continue;f.scale(d,Zn),Zn.vadd(u,Zn),t.getVertex(m[v*3+1],Hi),t.getVertex(m[v*3+2],Wi);let U=Zn.distanceSquared(u);!(r.pointInTriangle(Zn,Hi,Ci,Wi)||r.pointInTriangle(Zn,Ci,Hi,Wi))||U>A||(Be.vectorToWorldFrame(e,a,y),Be.pointToWorldFrame(n,e,Zn,g),this.reportIntersection(y,g,s,i,v))}l.length=0}reportIntersection(t,e,n,i,s){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case r.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case r.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case r.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,$s),n.vsub(e,Eo),t.vsub(e,$h);let s=$s.dot($s),o=$s.dot(Eo),a=$s.dot($h),l=Eo.dot(Eo),c=Eo.dot($h),h,f;return(h=l*a-o*c)>=0&&(f=s*c-o*a)>=0&&h+f<s*l-o*o}};gi.CLOSEST=uu.CLOSEST;gi.ANY=uu.ANY;gi.ALL=uu.ALL;var $f=new ci,Zh=[],Eo=new T,$h=new T,Z_=new T,$_=new Fn,Zn=new T,Ci=new T,Hi=new T,Wi=new T;new T;new Ur;var Jf={faceList:[0]},Gl=new T,J_=new gi,K_=[],Q_=new T,ty=new T,ey=new T,ny=new T,iy=new T,Kf=new T,sy=new T,ry=new T,oy=new T,ay=new T,ly=new T,cy=new T;new ci;var hy=[],uy=new Be,$s=new T,Hl=new T;function dy(r,t,e){e.vsub(r,$s);let n=$s.dot(t);return t.scale(n,Hl),Hl.vadd(r,Hl),e.distanceTo(Hl)}var $l=class r extends Zl{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=i+o;return s-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,s=i.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){let c=i[a];for(l=a+1;l<s;l++){let h=i[l];if(this.needBroadphaseCollision(c,h)){if(!r.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?r.insertionSortX(t):e===1?r.insertionSortY(t):e===2&&r.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let p=0;p!==l;p++){let g=a[p],y=g.position.x;t+=y,e+=y*y;let m=g.position.y;n+=m,i+=m*m;let x=g.position.z;s+=x,o+=x*x}let h=e-t*t*c,f=i-n*n*c,u=o-s*s*c;h>f?h>u?this.axisIndex=0:this.axisIndex=2:f>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,s="x";i===1&&(s="y"),i===2&&(s="z");let o=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},Jl=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},eu=class r{constructor(t,e,n){n===void 0&&(n={}),n=Jl.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=r.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};eu.idCounter=0;var Kl=class{constructor(){this.spatial=new T,this.rotational=new T}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},Io=class r{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=r.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Kl,this.jacobianElementB=new Kl,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,s=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*s*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),s=this.computeGq(),o=this.computeGiMf();return-s*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,o=i.position;return t.spatial.dot(s)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return s.scale(c,Qf),a.scale(h,tp),n.invInertiaWorldSolve.vmult(o,ep),i.invInertiaWorldSolve.vmult(l,np),t.multiplyVectors(Qf,ep)+e.multiplyVectors(tp,np)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve,c=s+o;return a.vmult(t.rotational,Wl),c+=Wl.dot(t.rotational),l.vmult(e.rotational,Wl),c+=Wl.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,o=fy;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Io.idCounter=0;var Qf=new T,tp=new T,ep=new T,np=new T,Wl=new T,fy=new T,nu=class extends Io{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new T,this.rj=new T,this.ni=new T}computeB(t){let e=this.a,n=this.b,i=this.bi,s=this.bj,o=this.ri,a=this.rj,l=py,c=my,h=i.velocity,f=i.angularVelocity;i.force,i.torque;let u=s.velocity,p=s.angularVelocity;s.force,s.torque;let g=gy,y=this.jacobianElementA,m=this.jacobianElementB,x=this.ni;o.cross(x,l),a.cross(x,c),x.negate(y.spatial),l.negate(y.rotational),m.spatial.copy(x),m.rotational.copy(c),g.copy(s.position),g.vadd(a,g),g.vsub(i.position,g),g.vsub(o,g);let M=x.dot(g),L=this.restitution+1,A=L*u.dot(x)-L*h.dot(x)+p.dot(c)-f.dot(l),R=this.computeGiMf();return-M*e-A*n-t*R}getImpactVelocityAlongNormal(){let t=xy,e=vy,n=_y,i=yy,s=My;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}},py=new T,my=new T,gy=new T,xy=new T,vy=new T,_y=new T,yy=new T,My=new T;var Uw=new T,Bw=new T;var Ow=new T,zw=new T;new T;new T;var Vw=new T,kw=new T;var Gw=new T,Hw=new T,Ql=class extends Io{constructor(t,e,n){super(t,e,-n,n),this.ri=new T,this.rj=new T,this.t=new T}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,s=by,o=Sy,a=this.t;n.cross(a,s),i.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),f=this.computeGiMf();return-h*e-t*f}},by=new T,Sy=new T,tc=class r{constructor(t,e,n){n=Jl.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=r.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};tc.idCounter=0;var ec=class r{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=r.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};ec.idCounter=0;var Ww=new T,qw=new T,Xw=new T,Yw=new T,jw=new T,Zw=new T,$w=new T,Jw=new T,Kw=new T,Qw=new T,tA=new T;var eA=new T,nA=new T;new T;new T;new T;var iA=new T,sA=new T,rA=new T;new gi;new T;var oA=new T,aA=new T,lA=[new T(1,0,0),new T(0,1,0),new T(0,0,1)],cA=new T;var hA=new T,uA=new T,dA=new T;var fA=new T,pA=new T,mA=new T,gA=new T;var xA=new T,vA=new T,_A=new T;var qi=class extends Wt{constructor(t){if(super({type:Wt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new T);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let s=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=t[l]-s,i[l]=t[l]+s}}};var yA=new T,MA=new T;var bA=new T,SA=new T,wA=new T,AA=new T,EA=new T,TA=new T,CA=new T;var RA=new T;var IA=new T,PA=new T,LA=new T,NA=new T,FA=new T,DA=new T,UA=new T,BA=new T,OA=new T;var zA=new T,VA=new ci;var kA=new T,GA=new ci,HA=new T,WA=new T,qA=new T,XA=new T,YA=new T,jA=new T,ZA=new T,$A=new ci,JA=new T,KA=new Be,QA=new ci,iu=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},su=class extends iu{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,s=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t,f,u,p,g,y,m;if(a!==0)for(let A=0;A!==c;A++)l[A].updateSolveMassProperties();let x=Ay,M=Ey,L=wy;x.length=a,M.length=a,L.length=a;for(let A=0;A!==a;A++){let R=o[A];L[A]=0,M[A]=R.computeB(h),x[A]=1/R.computeC()}if(a!==0){for(let E=0;E!==c;E++){let v=l[E],C=v.vlambda,d=v.wlambda;C.set(0,0,0),d.set(0,0,0)}for(n=0;n!==i;n++){g=0;for(let E=0;E!==a;E++){let v=o[E];f=M[E],u=x[E],m=L[E],y=v.computeGWlambda(),p=u*(f-y-v.eps*m),m+p<v.minForce?p=v.minForce-m:m+p>v.maxForce&&(p=v.maxForce-m),L[E]+=p,g+=p>0?p:-p,v.addToWlambda(p)}if(g*g<s)break}for(let E=0;E!==c;E++){let v=l[E],C=v.velocity,d=v.angularVelocity;v.vlambda.vmul(v.linearFactor,v.vlambda),C.vadd(v.vlambda,C),v.wlambda.vmul(v.angularFactor,v.wlambda),d.vadd(v.wlambda,d)}let A=o.length,R=1/h;for(;A--;)o[A].multiplier=L[A]*R}return n}},wy=[],Ay=[],Ey=[];var tE=$t.STATIC;var ru=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},ou=class extends ru{constructor(){super(...arguments),this.type=T}constructObject(){return new T}},sn={sphereSphere:Wt.types.SPHERE,spherePlane:Wt.types.SPHERE|Wt.types.PLANE,boxBox:Wt.types.BOX|Wt.types.BOX,sphereBox:Wt.types.SPHERE|Wt.types.BOX,planeBox:Wt.types.PLANE|Wt.types.BOX,convexConvex:Wt.types.CONVEXPOLYHEDRON,sphereConvex:Wt.types.SPHERE|Wt.types.CONVEXPOLYHEDRON,planeConvex:Wt.types.PLANE|Wt.types.CONVEXPOLYHEDRON,boxConvex:Wt.types.BOX|Wt.types.CONVEXPOLYHEDRON,sphereHeightfield:Wt.types.SPHERE|Wt.types.HEIGHTFIELD,boxHeightfield:Wt.types.BOX|Wt.types.HEIGHTFIELD,convexHeightfield:Wt.types.CONVEXPOLYHEDRON|Wt.types.HEIGHTFIELD,sphereParticle:Wt.types.PARTICLE|Wt.types.SPHERE,planeParticle:Wt.types.PLANE|Wt.types.PARTICLE,boxParticle:Wt.types.BOX|Wt.types.PARTICLE,convexParticle:Wt.types.PARTICLE|Wt.types.CONVEXPOLYHEDRON,cylinderCylinder:Wt.types.CYLINDER,sphereCylinder:Wt.types.SPHERE|Wt.types.CYLINDER,planeCylinder:Wt.types.PLANE|Wt.types.CYLINDER,boxCylinder:Wt.types.BOX|Wt.types.CYLINDER,convexCylinder:Wt.types.CONVEXPOLYHEDRON|Wt.types.CYLINDER,heightfieldCylinder:Wt.types.HEIGHTFIELD|Wt.types.CYLINDER,particleCylinder:Wt.types.PARTICLE|Wt.types.CYLINDER,sphereTrimesh:Wt.types.SPHERE|Wt.types.TRIMESH,planeTrimesh:Wt.types.PLANE|Wt.types.TRIMESH},au=class{get[sn.sphereSphere](){return this.sphereSphere}get[sn.spherePlane](){return this.spherePlane}get[sn.boxBox](){return this.boxBox}get[sn.sphereBox](){return this.sphereBox}get[sn.planeBox](){return this.planeBox}get[sn.convexConvex](){return this.convexConvex}get[sn.sphereConvex](){return this.sphereConvex}get[sn.planeConvex](){return this.planeConvex}get[sn.boxConvex](){return this.boxConvex}get[sn.sphereHeightfield](){return this.sphereHeightfield}get[sn.boxHeightfield](){return this.boxHeightfield}get[sn.convexHeightfield](){return this.convexHeightfield}get[sn.sphereParticle](){return this.sphereParticle}get[sn.planeParticle](){return this.planeParticle}get[sn.boxParticle](){return this.boxParticle}get[sn.convexParticle](){return this.convexParticle}get[sn.cylinderCylinder](){return this.convexConvex}get[sn.sphereCylinder](){return this.sphereConvex}get[sn.planeCylinder](){return this.planeConvex}get[sn.boxCylinder](){return this.boxConvex}get[sn.convexCylinder](){return this.convexConvex}get[sn.heightfieldCylinder](){return this.heightfieldCylinder}get[sn.particleCylinder](){return this.particleCylinder}get[sn.sphereTrimesh](){return this.sphereTrimesh}get[sn.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new ou,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new nu(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,s=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=s.material||n.material,f=o.material||i.material;if(h&&f&&h.friction>=0&&f.friction>=0&&(c=h.friction*f.friction),c>0){let u=c*(a.frictionGravity||a.gravity).length(),p=n.invMass+i.invMass;p>0&&(p=1/p);let g=this.frictionEquationPool,y=g.length?g.pop():new Ql(n,i,u*p),m=g.length?g.pop():new Ql(n,i,u*p);return y.bi=m.bi=n,y.bj=m.bj=i,y.minForce=m.minForce=-u*p,y.maxForce=m.maxForce=u*p,y.ri.copy(t.ri),y.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(y.t,m.t),y.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),y.enabled=m.enabled=t.enabled,e.push(y,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Zs.setZero(),Nr.setZero(),Fr.setZero();let s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(Zs.vadd(e.ni,Zs),Nr.vadd(e.ri,Nr),Fr.vadd(e.rj,Fr)):(Zs.vsub(e.ni,Zs),Nr.vadd(e.rj,Nr),Fr.vadd(e.ri,Fr));let o=1/t;Nr.scale(o,n.ri),Fr.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Zs.normalize(),Zs.tangents(n.t,i.t)}getContacts(t,e,n,i,s,o,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let l=Ry,c=Iy,h=Ty,f=Cy;for(let u=0,p=t.length;u!==p;u++){let g=t[u],y=e[u],m=null;g.material&&y.material&&(m=n.getContactMaterial(g.material,y.material)||null);let x=g.type&$t.KINEMATIC&&y.type&$t.STATIC||g.type&$t.STATIC&&y.type&$t.KINEMATIC||g.type&$t.KINEMATIC&&y.type&$t.KINEMATIC;for(let M=0;M<g.shapes.length;M++){g.quaternion.mult(g.shapeOrientations[M],l),g.quaternion.vmult(g.shapeOffsets[M],h),h.vadd(g.position,h);let L=g.shapes[M];for(let A=0;A<y.shapes.length;A++){y.quaternion.mult(y.shapeOrientations[A],c),y.quaternion.vmult(y.shapeOffsets[A],f),f.vadd(y.position,f);let R=y.shapes[A];if(!(L.collisionFilterMask&R.collisionFilterGroup&&R.collisionFilterMask&L.collisionFilterGroup)||h.distanceTo(f)>L.boundingSphereRadius+R.boundingSphereRadius)continue;let E=null;L.material&&R.material&&(E=n.getContactMaterial(L.material,R.material)||null),this.currentContactMaterial=E||m||n.defaultContactMaterial;let v=L.type|R.type,C=this[v];if(C){let d=!1;L.type<R.type?d=C.call(this,L,R,h,f,l,c,g,y,L,R,x):d=C.call(this,R,L,f,h,c,l,y,g,L,R,x),d&&x&&(n.shapeOverlapKeeper.set(L.id,R.id),n.bodyOverlapKeeper.set(g.id,y.id))}}}}}sphereSphere(t,e,n,i,s,o,a,l,c,h,f){if(f)return n.distanceSquared(i)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,s,o,a,l,c,h,f){let u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,ql),u.ni.scale(u.ni.dot(ql),ip),ql.vsub(ip,u.rj),-ql.dot(u.ni)<=t.radius){if(f)return!0;let p=u.ri,g=u.rj;p.vadd(n,p),p.vsub(a.position,p),g.vadd(i,g),g.vsub(l.position,g),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,s,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,f)}sphereBox(t,e,n,i,s,o,a,l,c,h,f){let u=this.v3pool,p=nM;n.vsub(i,Xl),e.getSideNormals(p,o);let g=t.radius,y=!1,m=sM,x=rM,M=oM,L=null,A=0,R=0,E=0,v=null;for(let O=0,k=p.length;O!==k&&y===!1;O++){let nt=Qy;nt.copy(p[O]);let $=nt.length();nt.normalize();let ct=Xl.dot(nt);if(ct<$+g&&ct>0){let Mt=tM,gt=eM;Mt.copy(p[(O+1)%3]),gt.copy(p[(O+2)%3]);let ee=Mt.length(),ht=gt.length();Mt.normalize(),gt.normalize();let Rt=Xl.dot(Mt),Bt=Xl.dot(gt);if(Rt<ee&&Rt>-ee&&Bt<ht&&Bt>-ht){let Vt=Math.abs(ct-$-g);if((v===null||Vt<v)&&(v=Vt,R=Rt,E=Bt,L=$,m.copy(nt),x.copy(Mt),M.copy(gt),A++,f))return!0}}}if(A){y=!0;let O=this.createContactEquation(a,l,t,e,c,h);m.scale(-g,O.ri),O.ni.copy(m),O.ni.negate(O.ni),m.scale(L,m),x.scale(R,x),m.vadd(x,m),M.scale(E,M),m.vadd(M,O.rj),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),O.rj.vadd(i,O.rj),O.rj.vsub(l.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}let C=u.get(),d=iM;for(let O=0;O!==2&&!y;O++)for(let k=0;k!==2&&!y;k++)for(let nt=0;nt!==2&&!y;nt++)if(C.set(0,0,0),O?C.vadd(p[0],C):C.vsub(p[0],C),k?C.vadd(p[1],C):C.vsub(p[1],C),nt?C.vadd(p[2],C):C.vsub(p[2],C),i.vadd(C,d),d.vsub(n,d),d.lengthSquared()<g*g){if(f)return!0;y=!0;let $=this.createContactEquation(a,l,t,e,c,h);$.ri.copy(d),$.ri.normalize(),$.ni.copy($.ri),$.ri.scale(g,$.ri),$.rj.copy(C),$.ri.vadd(n,$.ri),$.ri.vsub(a.position,$.ri),$.rj.vadd(i,$.rj),$.rj.vsub(l.position,$.rj),this.result.push($),this.createFrictionEquationsFromContact($,this.frictionResult)}u.release(C),C=null;let U=u.get(),X=u.get(),K=u.get(),D=u.get(),F=u.get(),W=p.length;for(let O=0;O!==W&&!y;O++)for(let k=0;k!==W&&!y;k++)if(O%3!==k%3){p[k].cross(p[O],U),U.normalize(),p[O].vadd(p[k],X),K.copy(n),K.vsub(X,K),K.vsub(i,K);let nt=K.dot(U);U.scale(nt,D);let $=0;for(;$===O%3||$===k%3;)$++;F.copy(n),F.vsub(D,F),F.vsub(X,F),F.vsub(i,F);let ct=Math.abs(nt),Mt=F.length();if(ct<p[$].length()&&Mt<g){if(f)return!0;y=!0;let gt=this.createContactEquation(a,l,t,e,c,h);X.vadd(D,gt.rj),gt.rj.copy(gt.rj),F.negate(gt.ni),gt.ni.normalize(),gt.ri.copy(gt.rj),gt.ri.vadd(i,gt.ri),gt.ri.vsub(n,gt.ri),gt.ri.normalize(),gt.ri.scale(g,gt.ri),gt.ri.vadd(n,gt.ri),gt.ri.vsub(a.position,gt.ri),gt.rj.vadd(i,gt.rj),gt.rj.vsub(l.position,gt.rj),this.result.push(gt),this.createFrictionEquationsFromContact(gt,this.frictionResult)}}u.release(U,X,K,D,F)}planeBox(t,e,n,i,s,o,a,l,c,h,f){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,f)}convexConvex(t,e,n,i,s,o,a,l,c,h,f,u,p){let g=MM;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,o,g,u,p)){let y=[],m=bM;t.clipAgainstHull(n,s,e,i,o,g,-100,100,y);let x=0;for(let M=0;M!==y.length;M++){if(f)return!0;let L=this.createContactEquation(a,l,t,e,c,h),A=L.ri,R=L.rj;g.negate(L.ni),y[M].normal.negate(m),m.scale(y[M].depth,m),y[M].point.vadd(m,A),R.copy(y[M].point),A.vsub(n,A),R.vsub(i,R),A.vadd(n,A),A.vsub(a.position,A),R.vadd(i,R),R.vsub(l.position,R),this.result.push(L),x++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(L,this.frictionResult)}this.enableFrictionReduction&&x&&this.createFrictionFromAverage(x)}}sphereConvex(t,e,n,i,s,o,a,l,c,h,f){let u=this.v3pool;n.vsub(i,aM);let p=e.faceNormals,g=e.faces,y=e.vertices,m=t.radius,x=!1;for(let M=0;M!==y.length;M++){let L=y[M],A=uM;o.vmult(L,A),i.vadd(A,A);let R=hM;if(A.vsub(n,R),R.lengthSquared()<m*m){if(f)return!0;x=!0;let E=this.createContactEquation(a,l,t,e,c,h);E.ri.copy(R),E.ri.normalize(),E.ni.copy(E.ri),E.ri.scale(m,E.ri),A.vsub(i,E.rj),E.ri.vadd(n,E.ri),E.ri.vsub(a.position,E.ri),E.rj.vadd(i,E.rj),E.rj.vsub(l.position,E.rj),this.result.push(E),this.createFrictionEquationsFromContact(E,this.frictionResult);return}}for(let M=0,L=g.length;M!==L&&x===!1;M++){let A=p[M],R=g[M],E=dM;o.vmult(A,E);let v=fM;o.vmult(y[R[0]],v),v.vadd(i,v);let C=pM;E.scale(-m,C),n.vadd(C,C);let d=mM;C.vsub(v,d);let U=d.dot(E),X=gM;if(n.vsub(v,X),U<0&&X.dot(E)>0){let K=[];for(let D=0,F=R.length;D!==F;D++){let W=u.get();o.vmult(y[R[D]],W),i.vadd(W,W),K.push(W)}if(Ky(K,E,n)){if(f)return!0;x=!0;let D=this.createContactEquation(a,l,t,e,c,h);E.scale(-m,D.ri),E.negate(D.ni);let F=u.get();E.scale(-U,F);let W=u.get();E.scale(-m,W),n.vsub(i,D.rj),D.rj.vadd(W,D.rj),D.rj.vadd(F,D.rj),D.rj.vadd(i,D.rj),D.rj.vsub(l.position,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),u.release(F),u.release(W),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult);for(let O=0,k=K.length;O!==k;O++)u.release(K[O]);return}else for(let D=0;D!==R.length;D++){let F=u.get(),W=u.get();o.vmult(y[R[(D+1)%R.length]],F),o.vmult(y[R[(D+2)%R.length]],W),i.vadd(F,F),i.vadd(W,W);let O=lM;W.vsub(F,O);let k=cM;O.unit(k);let nt=u.get(),$=u.get();n.vsub(F,$);let ct=$.dot(k);k.scale(ct,nt),nt.vadd(F,nt);let Mt=u.get();if(nt.vsub(n,Mt),ct>0&&ct*ct<O.lengthSquared()&&Mt.lengthSquared()<m*m){if(f)return!0;let gt=this.createContactEquation(a,l,t,e,c,h);nt.vsub(i,gt.rj),nt.vsub(n,gt.ni),gt.ni.normalize(),gt.ni.scale(m,gt.ri),gt.rj.vadd(i,gt.rj),gt.rj.vsub(l.position,gt.rj),gt.ri.vadd(n,gt.ri),gt.ri.vsub(a.position,gt.ri),this.result.push(gt),this.createFrictionEquationsFromContact(gt,this.frictionResult);for(let ee=0,ht=K.length;ee!==ht;ee++)u.release(K[ee]);u.release(F),u.release(W),u.release(nt),u.release(Mt),u.release($);return}u.release(F),u.release(W),u.release(nt),u.release(Mt),u.release($)}for(let D=0,F=K.length;D!==F;D++)u.release(K[D])}}}planeConvex(t,e,n,i,s,o,a,l,c,h,f){let u=xM,p=vM;p.set(0,0,1),s.vmult(p,p);let g=0,y=_M;for(let m=0;m!==e.vertices.length;m++)if(u.copy(e.vertices[m]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,y),p.dot(y)<=0){if(f)return!0;let M=this.createContactEquation(a,l,t,e,c,h),L=yM;p.scale(p.dot(y),L),u.vsub(L,L),L.vsub(n,M.ri),M.ni.copy(p),u.vsub(i,M.rj),M.ri.vadd(n,M.ri),M.ri.vsub(a.position,M.ri),M.rj.vadd(i,M.rj),M.rj.vsub(l.position,M.rj),this.result.push(M),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(M,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(t,e,n,i,s,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,f)}sphereHeightfield(t,e,n,i,s,o,a,l,c,h,f){let u=e.data,p=t.radius,g=e.elementSize,y=FM,m=NM;Be.pointToLocalFrame(i,o,n,m);let x=Math.floor((m.x-p)/g)-1,M=Math.ceil((m.x+p)/g)+1,L=Math.floor((m.y-p)/g)-1,A=Math.ceil((m.y+p)/g)+1;if(M<0||A<0||x>u.length||L>u[0].length)return;x<0&&(x=0),M<0&&(M=0),L<0&&(L=0),A<0&&(A=0),x>=u.length&&(x=u.length-1),M>=u.length&&(M=u.length-1),A>=u[0].length&&(A=u[0].length-1),L>=u[0].length&&(L=u[0].length-1);let R=[];e.getRectMinMax(x,L,M,A,R);let E=R[0],v=R[1];if(m.z-p>v||m.z+p<E)return;let C=this.result;for(let d=x;d<M;d++)for(let U=L;U<A;U++){let X=C.length,K=!1;if(e.getConvexTrianglePillar(d,U,!1),Be.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(K=this.sphereConvex(t,e.pillarConvex,n,y,s,o,a,l,t,e,f)),f&&K||(e.getConvexTrianglePillar(d,U,!0),Be.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(K=this.sphereConvex(t,e.pillarConvex,n,y,s,o,a,l,t,e,f)),f&&K))return!0;if(C.length-X>2)return}}boxHeightfield(t,e,n,i,s,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,f)}convexHeightfield(t,e,n,i,s,o,a,l,c,h,f){let u=e.data,p=e.elementSize,g=t.boundingSphereRadius,y=PM,m=LM,x=IM;Be.pointToLocalFrame(i,o,n,x);let M=Math.floor((x.x-g)/p)-1,L=Math.ceil((x.x+g)/p)+1,A=Math.floor((x.y-g)/p)-1,R=Math.ceil((x.y+g)/p)+1;if(L<0||R<0||M>u.length||A>u[0].length)return;M<0&&(M=0),L<0&&(L=0),A<0&&(A=0),R<0&&(R=0),M>=u.length&&(M=u.length-1),L>=u.length&&(L=u.length-1),R>=u[0].length&&(R=u[0].length-1),A>=u[0].length&&(A=u[0].length-1);let E=[];e.getRectMinMax(M,A,L,R,E);let v=E[0],C=E[1];if(!(x.z-g>C||x.z+g<v))for(let d=M;d<L;d++)for(let U=A;U<R;U++){let X=!1;if(e.getConvexTrianglePillar(d,U,!1),Be.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(X=this.convexConvex(t,e.pillarConvex,n,y,s,o,a,l,null,null,f,m,null)),f&&X||(e.getConvexTrianglePillar(d,U,!0),Be.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(X=this.convexConvex(t,e.pillarConvex,n,y,s,o,a,l,null,null,f,m,null)),f&&X))return!0}}sphereParticle(t,e,n,i,s,o,a,l,c,h,f){let u=EM;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(f)return!0;let g=this.createContactEquation(l,a,e,t,c,h);u.normalize(),g.rj.copy(u),g.rj.scale(t.radius,g.rj),g.ni.copy(u),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(t,e,n,i,s,o,a,l,c,h,f){let u=SM;u.set(0,0,1),a.quaternion.vmult(u,u);let p=wM;if(i.vsub(a.position,p),u.dot(p)<=0){if(f)return!0;let y=this.createContactEquation(l,a,e,t,c,h);y.ni.copy(u),y.ni.negate(y.ni),y.ri.set(0,0,0);let m=AM;u.scale(u.dot(i),m),i.vsub(m,m),y.rj.copy(m),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}boxParticle(t,e,n,i,s,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,f)}convexParticle(t,e,n,i,s,o,a,l,c,h,f){let u=-1,p=CM,g=RM,y=null,m=TM;if(m.copy(i),m.vsub(n,m),s.conjugate(sp),sp.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let x=0,M=t.faces.length;x!==M;x++){let L=[t.worldVertices[t.faces[x][0]]],A=t.worldFaceNormals[x];i.vsub(L[0],rp);let R=-A.dot(rp);if(y===null||Math.abs(R)<Math.abs(y)){if(f)return!0;y=R,u=x,p.copy(A)}}if(u!==-1){let x=this.createContactEquation(l,a,e,t,c,h);p.scale(y,g),g.vadd(i,g),g.vsub(n,g),x.rj.copy(g),p.negate(x.ni),x.ri.set(0,0,0);let M=x.ri,L=x.rj;M.vadd(i,M),M.vsub(l.position,M),L.vadd(n,L),L.vsub(a.position,L),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,o,a,l,c,h,f){return this.convexHeightfield(e,t,i,n,o,s,l,a,c,h,f)}particleCylinder(t,e,n,i,s,o,a,l,c,h,f){return this.convexParticle(e,t,i,n,o,s,l,a,c,h,f)}sphereTrimesh(t,e,n,i,s,o,a,l,c,h,f){let u=Oy,p=zy,g=Vy,y=ky,m=Gy,x=Hy,M=Yy,L=By,A=Dy,R=jy;Be.pointToLocalFrame(i,o,n,m);let E=t.radius;M.lowerBound.set(m.x-E,m.y-E,m.z-E),M.upperBound.set(m.x+E,m.y+E,m.z+E),e.getTrianglesInAABB(M,R);let v=Uy,C=t.radius*t.radius;for(let D=0;D<R.length;D++)for(let F=0;F<3;F++)if(e.getVertex(e.indices[R[D]*3+F],v),v.vsub(m,A),A.lengthSquared()<=C){if(L.copy(v),Be.pointToWorldFrame(i,o,L,v),v.vsub(n,A),f)return!0;let W=this.createContactEquation(a,l,t,e,c,h);W.ni.copy(A),W.ni.normalize(),W.ri.copy(W.ni),W.ri.scale(t.radius,W.ri),W.ri.vadd(n,W.ri),W.ri.vsub(a.position,W.ri),W.rj.copy(v),W.rj.vsub(l.position,W.rj),this.result.push(W),this.createFrictionEquationsFromContact(W,this.frictionResult)}for(let D=0;D<R.length;D++)for(let F=0;F<3;F++){e.getVertex(e.indices[R[D]*3+F],u),e.getVertex(e.indices[R[D]*3+(F+1)%3],p),p.vsub(u,g),m.vsub(p,x);let W=x.dot(g);m.vsub(u,x);let O=x.dot(g);if(O>0&&W<0&&(m.vsub(u,x),y.copy(g),y.normalize(),O=x.dot(y),y.scale(O,x),x.vadd(u,x),x.distanceTo(m)<t.radius)){if(f)return!0;let nt=this.createContactEquation(a,l,t,e,c,h);x.vsub(m,nt.ni),nt.ni.normalize(),nt.ni.scale(t.radius,nt.ri),nt.ri.vadd(n,nt.ri),nt.ri.vsub(a.position,nt.ri),Be.pointToWorldFrame(i,o,x,x),x.vsub(l.position,nt.rj),Be.vectorToWorldFrame(o,nt.ni,nt.ni),Be.vectorToWorldFrame(o,nt.ri,nt.ri),this.result.push(nt),this.createFrictionEquationsFromContact(nt,this.frictionResult)}}let d=Wy,U=qy,X=Xy,K=Fy;for(let D=0,F=R.length;D!==F;D++){e.getTriangleVertices(R[D],d,U,X),e.getNormal(R[D],K),m.vsub(d,x);let W=x.dot(K);if(K.scale(W,x),m.vsub(x,x),W=x.distanceTo(m),gi.pointInTriangle(x,d,U,X)&&W<t.radius){if(f)return!0;let O=this.createContactEquation(a,l,t,e,c,h);x.vsub(m,O.ni),O.ni.normalize(),O.ni.scale(t.radius,O.ri),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),Be.pointToWorldFrame(i,o,x,x),x.vsub(l.position,O.rj),Be.vectorToWorldFrame(o,O.ni,O.ni),Be.vectorToWorldFrame(o,O.ri,O.ri),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}}R.length=0}planeTrimesh(t,e,n,i,s,o,a,l,c,h,f){let u=new T,p=Py;p.set(0,0,1),s.vmult(p,p);for(let g=0;g<e.vertices.length/3;g++){e.getVertex(g,u);let y=new T;y.copy(u),Be.pointToWorldFrame(i,o,y,u);let m=Ly;if(u.vsub(n,m),p.dot(m)<=0){if(f)return!0;let M=this.createContactEquation(a,l,t,e,c,h);M.ni.copy(p);let L=Ny;p.scale(m.dot(p),L),u.vsub(L,L),M.ri.copy(L),M.ri.vsub(a.position,M.ri),M.rj.copy(u),M.rj.vsub(l.position,M.rj),this.result.push(M),this.createFrictionEquationsFromContact(M,this.frictionResult)}}}},Zs=new T,Nr=new T,Fr=new T,Ty=new T,Cy=new T,Ry=new Fn,Iy=new Fn,Py=new T,Ly=new T,Ny=new T,Fy=new T,Dy=new T;new T;var Uy=new T,By=new T,Oy=new T,zy=new T,Vy=new T,ky=new T,Gy=new T,Hy=new T,Wy=new T,qy=new T,Xy=new T,Yy=new ci,jy=[],ql=new T,ip=new T,Zy=new T,$y=new T,Jy=new T;function Ky(r,t,e){let n=null,i=r.length;for(let s=0;s!==i;s++){let o=r[s],a=Zy;r[(s+1)%i].vsub(o,a);let l=$y;a.cross(t,l);let c=Jy;e.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Xl=new T,Qy=new T,tM=new T,eM=new T,nM=[new T,new T,new T,new T,new T,new T],iM=new T,sM=new T,rM=new T,oM=new T,aM=new T,lM=new T,cM=new T,hM=new T,uM=new T,dM=new T,fM=new T,pM=new T,mM=new T,gM=new T;new T;new T;var xM=new T,vM=new T,_M=new T,yM=new T,MM=new T,bM=new T,SM=new T,wM=new T,AM=new T,EM=new T,sp=new Fn,TM=new T;new T;var CM=new T,rp=new T,RM=new T,IM=new T,PM=new T,LM=[0],NM=new T,FM=new T,nc=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let o=i.length-1;o>=s;o--)i[o+1]=i[o];i[s]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,s=n.length,o=i.length,a=0;for(let l=0;l<s;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=h===i[a],c||op(t,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||op(e,h)}}};function op(r,t){r.push((t&4294901760)>>16,t&65535)}var Jh=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`,lu=class{constructor(){this.data={keys:[]}}get(t,e){let n=Jh(t,e);return this.data[n]}set(t,e,n){let i=Jh(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=Jh(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},ic=class extends jl{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new T,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new T,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new tu,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new su,this.constraints=[],this.narrowphase=new au(this),this.collisionMatrix=new Yl,this.collisionMatrixPrevious=new Yl,this.bodyOverlapKeeper=new nc,this.shapeOverlapKeeper=new nc,this.contactmaterials=[],this.contactMaterialTable=new lu,this.defaultMaterial=new ec("default"),this.defaultContactMaterial=new tc(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Ur?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=gi.ALL,n.from=t,n.to=e,n.callback=i,Kh.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=gi.ANY,n.from=t,n.to=e,n.result=i,Kh.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=gi.CLOSEST,n.from=t,n.to=e,n.result=i,Kh.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof $t&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let s=0;s<i.length;s++){let o=i[s];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Tn.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=Tn.now(),s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(Tn.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=zM,i=VM,s=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,f=$t.DYNAMIC,u=-1/0,p=this.constraints,g=OM;l.length();let y=l.x,m=l.y,x=l.z,M=0;for(c&&(u=Tn.now()),M=0;M!==s;M++){let D=o[M];if(D.type===f){let F=D.force,W=D.mass;F.x+=W*y,F.y+=W*m,F.z+=W*x}}for(let D=0,F=this.subsystems.length;D!==F;D++)this.subsystems[D].update();c&&(u=Tn.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=Tn.now()-u);let L=p.length;for(M=0;M!==L;M++){let D=p[M];if(!D.collideConnected)for(let F=n.length-1;F>=0;F-=1)(D.bodyA===n[F]&&D.bodyB===i[F]||D.bodyB===n[F]&&D.bodyA===i[F])&&(n.splice(F,1),i.splice(F,1))}this.collisionMatrixTick(),c&&(u=Tn.now());let A=BM,R=e.length;for(M=0;M!==R;M++)A.push(e[M]);e.length=0;let E=this.frictionEquations.length;for(M=0;M!==E;M++)g.push(this.frictionEquations[M]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,A,this.frictionEquations,g),c&&(h.narrowphase=Tn.now()-u),c&&(u=Tn.now()),M=0;M<this.frictionEquations.length;M++)a.addEquation(this.frictionEquations[M]);let v=e.length;for(let D=0;D!==v;D++){let F=e[D],W=F.bi,O=F.bj,k=F.si,nt=F.sj,$;if(W.material&&O.material?$=this.getContactMaterial(W.material,O.material)||this.defaultContactMaterial:$=this.defaultContactMaterial,$.friction,W.material&&O.material&&(W.material.friction>=0&&O.material.friction>=0&&W.material.friction*O.material.friction,W.material.restitution>=0&&O.material.restitution>=0&&(F.restitution=W.material.restitution*O.material.restitution)),a.addEquation(F),W.allowSleep&&W.type===$t.DYNAMIC&&W.sleepState===$t.SLEEPING&&O.sleepState===$t.AWAKE&&O.type!==$t.STATIC){let ct=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),Mt=O.sleepSpeedLimit**2;ct>=Mt*2&&(W.wakeUpAfterNarrowphase=!0)}if(O.allowSleep&&O.type===$t.DYNAMIC&&O.sleepState===$t.SLEEPING&&W.sleepState===$t.AWAKE&&W.type!==$t.STATIC){let ct=W.velocity.lengthSquared()+W.angularVelocity.lengthSquared(),Mt=W.sleepSpeedLimit**2;ct>=Mt*2&&(O.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(W,O,!0),this.collisionMatrixPrevious.get(W,O)||(To.body=O,To.contact=F,W.dispatchEvent(To),To.body=W,O.dispatchEvent(To)),this.bodyOverlapKeeper.set(W.id,O.id),this.shapeOverlapKeeper.set(k.id,nt.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Tn.now()-u,u=Tn.now()),M=0;M!==s;M++){let D=o[M];D.wakeUpAfterNarrowphase&&(D.wakeUp(),D.wakeUpAfterNarrowphase=!1)}for(L=p.length,M=0;M!==L;M++){let D=p[M];D.update();for(let F=0,W=D.equations.length;F!==W;F++){let O=D.equations[F];a.addEquation(O)}}a.solve(t,this),c&&(h.solve=Tn.now()-u),a.removeAllEquations();let C=Math.pow;for(M=0;M!==s;M++){let D=o[M];if(D.type&f){let F=C(1-D.linearDamping,t),W=D.velocity;W.scale(F,W);let O=D.angularVelocity;if(O){let k=C(1-D.angularDamping,t);O.scale(k,O)}}}this.dispatchEvent(UM),c&&(u=Tn.now());let U=this.stepnumber%(this.quatNormalizeSkip+1)===0,X=this.quatNormalizeFast;for(M=0;M!==s;M++)o[M].integrate(t,U,X);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Tn.now()-u),this.stepnumber+=1,this.dispatchEvent(DM);let K=!0;if(this.allowSleep)for(K=!1,M=0;M!==s;M++){let D=o[M];D.sleepTick(this.time),D.sleepState!==$t.SLEEPING&&(K=!0)}this.hasActiveBodies=K}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(as,ls),t){for(let s=0,o=as.length;s<o;s+=2)Co.bodyA=this.getBodyById(as[s]),Co.bodyB=this.getBodyById(as[s+1]),this.dispatchEvent(Co);Co.bodyA=Co.bodyB=null}if(e){for(let s=0,o=ls.length;s<o;s+=2)Ro.bodyA=this.getBodyById(ls[s]),Ro.bodyB=this.getBodyById(ls[s+1]),this.dispatchEvent(Ro);Ro.bodyA=Ro.bodyB=null}as.length=ls.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(as,ls),n){for(let s=0,o=as.length;s<o;s+=2){let a=this.getShapeById(as[s]),l=this.getShapeById(as[s+1]);cs.shapeA=a,cs.shapeB=l,a&&(cs.bodyA=a.body),l&&(cs.bodyB=l.body),this.dispatchEvent(cs)}cs.bodyA=cs.bodyB=cs.shapeA=cs.shapeB=null}if(i){for(let s=0,o=ls.length;s<o;s+=2){let a=this.getShapeById(ls[s]),l=this.getShapeById(ls[s+1]);hs.shapeA=a,hs.shapeB=l,a&&(hs.bodyA=a.body),l&&(hs.bodyB=l.body),this.dispatchEvent(hs)}hs.bodyA=hs.bodyB=hs.shapeA=hs.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new ci;var Kh=new gi,Tn=globalThis.performance||{};if(!Tn.now){let r=Date.now();Tn.timing&&Tn.timing.navigationStart&&(r=Tn.timing.navigationStart),Tn.now=()=>Date.now()-r}new T;var DM={type:"postStep"},UM={type:"preStep"},To={type:$t.COLLIDE_EVENT_NAME,body:null,contact:null},BM=[],OM=[],zM=[],VM=[],as=[],ls=[],Co={type:"beginContact",bodyA:null,bodyB:null},Ro={type:"endContact",bodyA:null,bodyB:null},cs={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},hs={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var us=new URL("modelo/",import.meta.url).href,Jn=(r,t,e)=>new J(r,e,-t),Cs=Jn(0,-4.35,1.62),kM=Jn(0,1.5,1.3),du=2.45,Xi=2.75,Js=[-1.13,-.28,.03],Rs=[1.16,-.34,-.045],Yi=matchMedia("(prefers-reduced-motion:reduce)").matches,sc=r=>r*r*(3-2*r),$n=(r,t,e)=>Math.min(e,Math.max(t,r)),GM="#15110f",pp=.86,yn=.2,HM={g:2.2,m:.5,p:.1},fu={g:.47,m:.28,p:.127},WM=[{x:-.165,y:.672,r:.06},{x:.1562,y:.6791,r:.0625}],kn={p:Jn(0,1.62,.182),h:1.42},mp=Jn(.8,.5,-.36).normalize(),qM=[7.5,5.2,3.15],rc=[[Jn(-1.05,-.35,2.2),4.8],[Jn(1.12,-.45,2.28),4.8],[Jn(-1.24,.3,1.24),1.6]],pu=[[0,[.05,.07,.14],[0,0,0],1.5],[5.2,[.05,.07,.14],[0,0,0],1.5],[6.4,[.3,.36,.55],[.12,.05,.03],1.05],[7.6,[.8,.88,1.05],[.55,.5,.5],.6],[10,[1.35,1.35,1.38],[.8,.95,1.25],.4],[14,[1.3,1.3,1.3],[.95,1.05,1.25],.5],[16.4,[1,1,1],[1,1,1],1],[17.8,[.62,.55,.66],[.9,.55,.32],1.15],[18.8,[.2,.22,.44],[.1,.03,.012],1.35],[20,[.05,.07,.14],[0,0,0],1.5],[24,[.05,.07,.14],[0,0,0],1.5]];function gp(r){let t=r.getHours()+r.getMinutes()/60,e=pu.findIndex(l=>l[0]>t),[n,i]=[pu[e-1],pu[e]],s=(t-n[0])/(i[0]-n[0]),o=(l,c)=>l+(c-l)*s,a=o(n[3],i[3]);return{cielo:n[1].map((l,c)=>o(l,i[1][c])),sol:n[2].map((l,c)=>o(l,i[2][c])),lampara:[a,a,a]}}var Po=`uniform sampler2D color;
  vec3 corte(vec3 p, float b){ return texture2D(color, vec2((b * 32. + p.r * 31. + .5) / 1024., (p.g * 31. + .5) / 32.)).rgb; }
  vec3 tono(vec3 x){ vec3 p = clamp((log2(max(x, 0.) + 1. / 1024.) + 10.) / 16., 0., 1.); float b = p.b * 31., i = min(floor(b), 30.); return mix(corte(p, i), corte(p, i + 1.), b - i); }`,mu=`uniform sampler2D fija, viva; uniform mat4 aSol; uniform vec2 paso;
  float tapa(sampler2D m, vec3 s, float e){ float r = 0.; for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) r += step(s.z - e, texture2D(m, s.xy + vec2(i, j) * paso * 1.3).r); return r / 9.; }`,xp=`uniform vec4 pies, planta; uniform vec3 focoP[3], lamP; uniform float fuerzaP[3], altoP;
  float pisa(vec3 w, float cara){ vec3 d = w - pies.xyz; float h = max(-d.y, 0.); if (pies.w < .01 || h > .7 || d.y > .09) return 1.;
    vec2 q = vec2(planta.z * d.x - planta.w * d.z, planta.w * d.x + planta.z * d.z) / planta.xy; q = abs(q); float l = mix(length(q), q.x + q.y, .55), a = h * 9.;
    float nucleo = 1. - smoothstep(.8, 1.5 + a * .5, l), halo = 1. - smoothstep(.5, 2.9 + a, l);
    float som = 1. - pies.w * cara * smoothstep(.09, .03, d.y) * (1. - (1. - nucleo * .8 * exp(-h * 22.)) * (1. - halo * .5 * exp(-h * 5.)));
    // Y la que le hace cada l\xE1mpara, del lado contrario, como a las dem\xE1s cosas de la mesa.
    vec3 c = pies.xyz + vec3(0., altoP, 0.) - w, t = vec3(planta.x * .95, altoP * 1.05, planta.x * .8);
    for (int i = 0; i < 3; i++) { vec3 L = focoP[i] - w; float l2 = dot(L, L); L /= sqrt(l2); float k = dot(c, L); if (k < 0. || L.y < .3) continue;
      float e = length((c - L * k) / t); som *= 1. - pies.w * cara * lamP.r * min(.6, fuerzaP[i] / l2 * .34) * smoothstep(.3, .75, L.y) * (1. - smoothstep(.7, 1.35 + k * .8, e)); }
    return som; }`,XM="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",YM="uniform mat4 vista; varying vec4 q; varying vec3 w; varying vec2 v; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; v = uv; q = vista * p; gl_Position = projectionMatrix * viewMatrix * p; }",jM=`varying vec4 q; varying vec3 w; varying vec2 v; uniform sampler2D base, sol, mascara, mapa, tabla, tablaSol; uniform vec4 recorte; uniform vec3 tinte; uniform float escala, conSol; ${Po} ${mu} ${xp}
  void main(){
    vec2 u = (q.xy / q.w * .5 + .5 - recorte.xy) / recorte.zw;
    #ifdef MASCARA
      if (texture2D(mascara, u).r < .5) discard;
    #endif
    vec3 x = texture2D(base, u).rgb, xs = texture2D(sol, u).rgb;
    #ifdef MESAS
      // Las mesas se hornearon desde arriba: vistas desde la entrada, lo que tienen encima quedaba impreso en la madera.
      bool der = w.x > 0.; vec3 c = der ? vec3(${Rs.join(", ")}) : vec3(${Js.join(", ")}); vec2 d = vec2(w.x, -w.z) - c.xy;
      vec2 t = vec2(((cos(c.z) * d.x + sin(c.z) * d.y) + .5) * .5 + (der ? .5 : 0.), (cos(c.z) * d.y - sin(c.z) * d.x) / 2.1 + .5);
      vec3 y = texture2D(tabla, t).rgb, ys = texture2D(tablaSol, t).rgb, n = normalize(cross(dFdx(w), dFdy(w)));
      if (abs(n.y) > .6 && t.y >= 0. && t.y <= 1. && abs(t.x - (der ? .75 : .25)) < .25) { x = y; xs = ys; }
    #endif
    x = pow(x, vec3(2.2)) * escala;
    if (conSol > 0.) { vec4 s = aSol * vec4(w, 1.); x += pow(xs, vec3(2.2)) * escala * mix(.18, 1., tapa(viva, s.xyz * .5 + .5, .004)); }
    #ifdef MAPA
      x *= pow(texture2D(mapa, v).rgb, vec3(2.2)) * tinte * .94;
    #endif
    x *= pisa(w, mix(.3, 1., smoothstep(.2, .8, abs(normalize(cross(dFdx(w), dFdy(w))).y))));
    gl_FragColor = vec4(tono(x), 1.);
  }`,ZM=`attribute vec4 rr, gg, bb; varying vec3 n, w; varying vec2 v; varying vec4 r4, g4, b4; varying float alto;
  void main(){ mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    vec4 p = m * vec4(position, 1.); w = p.xyz; n = normalize(mat3(m) * normal); v = uv; r4 = rr; g4 = gg; b4 = bb; alto = position.y + ${yn.toFixed(2)}; gl_Position = projectionMatrix * viewMatrix * p; }`,$M=`varying vec3 n, w; varying vec2 v; varying vec4 r4, g4, b4; varying float alto; uniform sampler2D mapa, ambiente; uniform vec3 aLuz, kSol, kLam, focos[3]; uniform float fuerza[3], rango, conSol; ${Po} ${mu} ${xp}
  vec3 mira(vec3 d, float l){ vec3 c = textureLod(ambiente, vec2(atan(d.x, -d.z) / 6.28318 + .5, asin(clamp(d.y, -1., 1.)) / 3.14159 + .5), l).rgb; return c * c * rango; }
  void main(){
    vec3 N = normalize(n), V = normalize(cameraPosition - w), a = pow(texture2D(mapa, v).rgb, vec3(2.2));
    float oro = smoothstep(.42, .28, a.b / (a.r + .001)) * smoothstep(.22, .36, a.g / (a.r + .001)) * smoothstep(.12, .3, a.r);
    vec4 k = vec4(1., N); vec3 e = max(vec3(dot(r4, k), dot(g4, k), dot(b4, k)), 0.) * mix(.55, 1., smoothstep(0., .3, alto));
    for (int i = 0; i < 3; i++) { vec3 d = focos[i] - w; float l2 = dot(d, d); d /= sqrt(l2); e += kLam * vec3(1., .72, .44) * min(6., fuerza[i] / l2) * max(0., dot(N, d)) * smoothstep(.5, .8, d.y); }
    float s = 0.;
    if (conSol > 0.) { vec4 z = aSol * vec4(w + N * .012, 1.); vec3 c = z.xyz * .5 + .5; s = tapa(fija, c, .003) * tapa(viva, c, .006); e += kSol * max(0., dot(N, aLuz)) * s; }
    vec3 R = reflect(-V, N); float nv = max(0., dot(N, V)), f = .04 + .96 * pow(1. - nv, 5.);
    vec3 laca = mira(R, 2.6), opaca = mira(R, 4.6), x = a * e / 3.14159 * mix(1., .45, oro);
    x += a * opaca * oro * .75 + laca * f * .5 * mix(1., .4, oro) + opaca * f * .4;
    if (s > 0.) { vec3 H = normalize(aLuz + V); float g = pow(max(0., dot(N, H)), 420.) * 6. + pow(max(0., dot(N, H)), 60.) * .22; x += kSol * g * s * .16 * max(0., dot(N, aLuz)); }
    gl_FragColor = vec4(tono(x * pisa(w, 1.)), 1.);
  }`,JM=`void main(){ mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.); }`;async function oE(r,{alTocar:t,alPintar:e,alAcercar:n,alDesordenar:i,alAvanzar:s}){let o=document.createElement("canvas"),a=document.createElement("div");o.setAttribute("aria-hidden","true"),a.className="letreros";let l=new Bl({canvas:o,antialias:!0,powerPreference:"high-performance"});l.toneMapping=mi,l.autoClear=!0,l.setClearColor("#0d0d0e");let c=new xs,h=new Wn(62,1,.05,30),f=new ho,u=new lo,p=0,g=null,y=1,m=1,x=!0,M=null,L=!1,A={x:0,y:0,tx:0,ty:0},R=async _=>{let b=await fetch(us+_);if(!b.ok)throw new Error("No est\xE1 "+_);return b},[E,v,C]=await Promise.all([R("taller.json").then(_=>_.json()),R("formas.bin").then(_=>_.arrayBuffer()),u.loadAsync(us+"tono.png")]);C.generateMipmaps=!1,C.minFilter=C.magFilter=vn;let d=new Uint32Array(v,0,1)[0],U=JSON.parse(new TextDecoder().decode(new Uint8Array(v,4,d))),X={u2:Uint16Array,u4:Uint32Array,f4:Float32Array},K=([_,b,I])=>new X[I](v,4+d+_,b);function D(_){let b=U[_],I=new si,V=K(b.p);if(b.s){let Z=new Float32Array(V.length);for(let dt=0;dt<V.length;dt++)Z[dt]=V[dt]/65535*b.s[dt%3]+b.a[dt%3];I.setAttribute("position",new xn(Z,3))}else{let Z=new Float32Array(V);for(let dt=1;dt<Z.length;dt+=3)Z[dt]-=yn;I.setAttribute("position",new xn(Z,3)),I.setAttribute("normal",new xn(K(b.n),3)),I.setAttribute("uv",new xn(K(b.u),2))}return I.setIndex(new xn(K(b.i),1)),I}let F=_=>new Ee().set(..._.flat()).multiply(new Ee().set(1,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,1)),W=F(E.entrada),O=F(E.cara),k=new ns(new Uint8Array([255,255,255,255]),1,1),nt=new ns(new Uint8Array([0,0,0,255]),1,1);k.needsUpdate=nt.needsUpdate=!0;let $=2048,ct=new Hs(-4.2,4.2,4.2,-4.2,.1,16),Mt=Jn(0,.2,1.2);ct.position.copy(Mt).addScaledVector(mp,-8),ct.lookAt(Mt),ct.updateMatrixWorld(),ct.updateProjectionMatrix();let gt=new Ee().multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),ee=_=>{let b=new zn(_,_,{depthTexture:new wi(_,_,ai),minFilter:Xe,magFilter:Xe});return b.depthTexture.minFilter=b.depthTexture.magFilter=Xe,b},ht=ee($),Rt=ee($),Bt=new _n({vertexShader:JM,fragmentShader:"void main(){ gl_FragColor = vec4(1.); }",side:Nn}),Vt={pies:{value:new Ie(0,-9,0,0)},planta:{value:new Ie(.1,.07,1,0)},altoP:{value:.15},focoP:{value:rc.map(_=>_[0])},fuerzaP:{value:rc.map(_=>_[1])},lamP:{value:new J},color:{value:C},fija:{value:ht.depthTexture},viva:{value:Rt.depthTexture},aSol:{value:gt},paso:{value:new de(1/$,1/$)},conSol:{value:0}},At=new nn(new pi(2,2),new _n({vertexShader:XM,depthTest:!1,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},c:{value:null},ka:{value:new J},kb:{value:new J},kc:{value:new J},e:{value:1},raiz:{value:1/2.2}},fragmentShader:"varying vec2 v; uniform sampler2D a, b, c; uniform vec3 ka, kb, kc; uniform float e, raiz; vec3 l(sampler2D t){ return pow(texture2D(t, v).rgb, vec3(2.2)); } void main(){ gl_FragColor = vec4(pow(min((l(a) * ka + l(b) * kb + l(c) * kc) / e, 1.), vec3(raiz)), 1.); }"}));At.frustumCulled=!1;let ie=new xs,We=new Hs(-1,1,1,-1,0,1);ie.add(At);let Dt=gp(new Date),ce=Date.now(),Le=_=>Math.max(...Dt[_])>=.2,ae=()=>Math.max(...Dt.sol)>.02,Ye=async(_,b)=>{let I=!Le(b)&&_!=="papel"&&_!=="ambiente",V=dt=>u.loadAsync(`${us}${_}-${b}${dt?"-s":""}.jpg`),Z=await V(I).catch(()=>V(!I));return Z.generateMipmaps=!1,Z.minFilter=vn,Z};function De(_,b,I,V=1/2.2){let Z=At.material.uniforms;["a","b","c"].forEach((dt,lt)=>{Z[dt].value=b[lt]?.[0]||nt,Z["k"+dt].value.set(...b[lt]?.[1]||[0,0,0])}),Z.e.value=I,Z.raiz.value=V,l.setRenderTarget(_),l.render(ie,We),l.setRenderTarget(null)}let je=5,le={},hn=(_,b,I={})=>new zn(_,b,{depthBuffer:!1,minFilter:vn,magFilter:vn,...I});async function Ze(_){let b=E.capas[_].k,I=_e=>Dt[_e].map(Je=>Je*b[_e]),V=le[_],[Z,dt,lt]=await Promise.all([Ye(_,"cielo"),Ye(_,"lampara"),ae()?Ye(_,"sol"):null]),Ft=Math.max(Z.image.width,dt.image.width),xt=Math.max(Z.image.height,dt.image.height),Xt=V.mat.uniforms;V.base?.dispose(),V.sol?.dispose();let re=["mesas","capa2","capa4","papel"].includes(_)?{generateMipmaps:!0,minFilter:Ai,anisotropy:_==="mesas"?8:4}:{};V.base=hn(Ft,xt,re),De(V.base,[[Z,I("cielo")],[dt,I("lampara")]],je),Xt.base.value=V.base.texture,lt?(V.sol=hn(lt.image.width,lt.image.height,re),De(V.sol,[[lt,I("sol")]],je),Xt.sol.value=V.sol.texture):(V.sol=null,Xt.sol.value=nt);for(let _e of[Z,dt,lt])_e?.dispose()}let Ve=(_,b,I={},V={})=>new _n({vertexShader:YM,fragmentShader:jM,side:Nn,defines:V,uniforms:{...Vt,vista:{value:b},recorte:{value:new Ie(...E.capas[_].r)},base:{value:nt},sol:{value:nt},escala:{value:je},tinte:{value:new J(1,1,1)},...I}}),Mn=[],Pn=0,j=8,fn=()=>s(Math.min(1,++Pn/j)),Ce=[["capa0",W],["capa1",W],["capa2",W],["capa4",W],["cara",O]].map(async([_,b])=>{let I=_==="capa1"||_==="capa2",V=I&&await u.loadAsync(us+_+"-m.png");le[_]={mat:Ve(_,b,V?{mascara:{value:V}}:{},V?{MASCARA:1}:{})},await Ze(_);let Z=new nn(D(_==="cara"?"capa3":_),le[_].mat);Z.frustumCulled=!1,c.add(Z),Mn.push(Z),fn()});le.papel={mat:Ve("papel",W,{},{MAPA:1})};let Ne=hn(1024,512,{generateMipmaps:!0,minFilter:Ai,wrapS:xr}),yt=12;async function ke(){let[_,b,I]=await Promise.all(["cielo","lampara","sol"].map(Z=>Ye("ambiente",Z))),V=E.capas.ambiente.k;De(Ne,[[_,Dt.cielo.map(Z=>Z*V.cielo)],[b,Dt.lampara.map(Z=>Z*V.lampara)],[I,Dt.sol.map(Z=>Z*V.sol)]],yt,.5);for(let Z of[_,b,I])Z.dispose()}le.mesas={mat:Ve("mesas",W)},Ce.push(Promise.all([Ze("mesas"),Ce[3]]).then(()=>{let _=le.capa4.mat.uniforms,b=new nn(D("capa5"),Ve("capa4",W,{base:_.base,sol:_.sol,tabla:le.mesas.mat.uniforms.base,tablaSol:le.mesas.mat.uniforms.sol},{MESAS:1}));b.frustumCulled=!1,c.add(b),Mn.push(b),fn()})),await Promise.all([...Ce,Ze("papel").then(fn),ke().then(fn)]),Vt.conSol.value=ae()?1:0;let Jt=new xs;for(let _ of Mn){let b=new nn(_.geometry,Bt);b.frustumCulled=!1,Jt.add(b)}l.setRenderTarget(ht),l.render(Jt,ct),l.setRenderTarget(Rt),l.clear(),l.setRenderTarget(null);let Kt={g:D("dg"),m:D("dm"),p:D("dp")},N={...Vt,ambiente:{value:Ne.texture},rango:{value:yt},aLuz:{value:mp.clone().negate()},kSol:{value:new J},kLam:{value:new J},focos:{value:rc.map(_=>_[0])},fuerza:{value:rc.map(_=>_[1])}},w=E.sondas.map(_=>({p:Jn(..._.p),c:_.c})),Q=new Float32Array(12);function vt(_){let b=0;Q.fill(0);for(let I of w){let V=1/(I.p.distanceToSquared(_)+.06)**2;b+=V;for(let Z of["cielo","sol","lampara"])for(let dt=0;dt<3;dt++)for(let lt=0;lt<4;lt++)Q[dt*4+lt]+=V*Dt[Z][dt]*I.c[Z][dt][lt]}for(let I=0;I<12;I++)Q[I]/=b;return Q}let pt=new Map,Tt="abcdefgh",Ct=new Map,ot=(_,b)=>{let I=`d-${Tt[_%8]}-${b==="g"?"0":b==="m"?"2m":"2"}.jpg`;if(!Ct.has(I)){let V=u.load(us+I,()=>rn());V.anisotropy=4,V.flipY=!0,Ct.set(I,V)}return Ct.get(I)};function ut(_,b,I){let V=_+b,Z=pt.get(V);if(Z&&Z.malla.instanceMatrix.count>=I)return Z;let dt=Math.max(8,Math.ceil(I*1.5)),lt=Kt[_].clone(),Ft={};for(let re of["rr","gg","bb"])Ft[re]=new Vs(new Float32Array(dt*4),4),Ft[re].setUsage(Rr),lt.setAttribute(re,Ft[re]);let xt=new ks(lt,Z?.malla.material||new _n({vertexShader:ZM,fragmentShader:$M,uniforms:{...N,mapa:{value:ot(b,_)}}}),dt);xt.frustumCulled=!1,xt.count=0,xt.instanceMatrix.setUsage(Rr);let Xt=new ks(Kt[_==="g"?"m":_],Bt,dt);return Xt.instanceMatrix=xt.instanceMatrix,Xt.frustumCulled=!1,Xt.count=0,Z&&(c.remove(Z.malla),wt.remove(Z.eco),Z.malla.dispose()),Z={malla:xt,eco:Xt,at:Ft,lista:[]},c.add(xt),wt.add(Xt),pt.set(V,Z),Z}let wt=new xs,Ot=(()=>{let _=document.createElement("canvas");_.width=_.height=64;let b=_.getContext("2d"),I=b.createRadialGradient(32,32,0,32,32,32);return I.addColorStop(0,"rgba(0,0,0,.8)"),I.addColorStop(.35,"rgba(0,0,0,.55)"),I.addColorStop(.7,"rgba(0,0,0,.16)"),I.addColorStop(1,"rgba(0,0,0,0)"),b.fillStyle=I,b.fillRect(0,0,64,64),new Sr(_)})(),z=null,at=new pi(1,1).rotateX(-Math.PI/2),mt=new ic({gravity:new T(0,-9.8,0)});mt.broadphase=new $l(mt),mt.allowSleep=!0,mt.solver.iterations=10,mt.defaultContactMaterial.friction=.5,mt.defaultContactMaterial.restitution=.18,mt.defaultContactMaterial.contactEquationStiffness=5e6;let _t=new $t({mass:0}),It=Hu(),ft=(_,b,I,V,Z,dt,lt=0)=>{It.agregar(_,I,-b,V,Z,dt,lt),_t.addShape(new Dr(new T(V/2,dt/2,Z/2)),new T(_,I,-b),new Fn().setFromEuler(0,lt,0))};ft(0,0,-.5,9,14,1),ft(0,0,4.05,9,14,1),ft(0,du+.5,2,9,1,6),ft(-Xi-.5,0,2,1,14,6),ft(Xi+.5,0,2,1,14,6);let B=new $t({mass:0});B.addShape(new Dr(new T(4.5,3,.5)),new T(0,2,3.5)),mt.addBody(B);for(let[_,b,I]of[Js,Rs]){ft(_,b,.724,.92,2.05,.042,I);for(let V of[-1,1])ft(_-Math.sin(I)*V*.82,b+V*.82,.35,.74,.06,.7,I)}ft(-.55,.62,.089,.175,.175,.178),ft(-.36,.55,.069,.144,.144,.138);for(let[_,b,I]of[[-1.05,-.35,2.2],[1.12,-.45,2.28]])ft(_,b,I+.08,.34,.34,.16),ft(_,b,(I+.16+3.55)/2,.006,.006,3.55-I-.16);ft(-2.12,.95,.36,.32,.32,.72),ft(-2.12,.95,1.17,.69,.77,.92),ft(-2.02,2.22,.56,.8,.08,1.05),ft(-1.49,.33,.76,.17,.17,.03),ft(-1.54,.36,.96,.14,.11,.38),ft(-1.39,.29,1.24,.39,.08,.22,-.52),ft(-1.23,.19,1.26,.17,.17,.17),ft(-.87,.06,.86,.1,.1,.23),ft(-1.26,.1,.86,.1,.1,.23),ft(-.82,-.15,.8,.1,.1,.11),ft(.85,.005,.86,.1,.1,.23),ft(1.4,-1.07,.8,.1,.1,.11),ft(.08,1.632,.09,1.62,1.14,.182);for(let _ of[.12,.52,.92,1.36,1.8,2.2])ft(1.47,2.25,_,1.04,.34,.03);ft(1.47,2.3,.3,1,.28,.33),ft(1.32,2.3,.7,.68,.28,.33),ft(1.24,2.33,1.07,.54,.2,.27),ft(1.72,2.33,1.51,.46,.2,.27),ft(1.65,2.25,2.26,.42,.32,.1);for(let _ of[.28,.58,.88,1.18,1.48,1.78,2.08])ft(Xi-.155,.535,_,.3,2.97,.026),ft(Xi-.31,.535,_+.02,.012,2.97,.03);for(let[_,b,I]of[[1.45,1.95,.293],[-.92,-.62,.893],[1.5,1.98,1.193],[1.38,1.95,1.793],[1.55,1.9,.593],[1.6,1.9,1.493]])ft(Xi-.14,(_+b)/2,I+.12,.22,b-_,.24);ft(Xi-.16,-.72,2.17,.2,.2,.17),ft(-.99,2.05,.4,.5,.44,.82),ft(-2.67,-.5,.5,.26,4.2,.1),ft(.62,-1.05,.245,.3,.3,.49),ft(-1.43,-.17,.83,.22,.28,.165),ft(-1.42,-1,.775,.22,.28,.06),ft(1.45,.07,.82,.22,.28,.15),ft(1.11,-.36,.82,.5,.36,.15,.06),ft(.85,-.83,.83,.15,.15,.17),ft(-.9,-.7,.82,.09,.09,.15),ft(-1.35,-.7,.8,.16,.22,.1),ft(.84,-.83,.97,.34,.3,.12),ft(-1.53,.6,1.04,.4,.42,.32),ft(-1.24,-.78,.785,.08,.08,.08),ft(1.5,-.4,.785,.1,.22,.08),ft(1.61,.14,.82,.08,.1,.15),_t.addShape(new qi(.44*kn.h),new T(0,kn.p.y+.56*kn.h,kn.p.z)),_t.addShape(new qi(.3*kn.h),new T(0,kn.p.y+.3*kn.h,kn.p.z)),mt.addBody(_t);let P=new Map,G=[];function H(_,b){let I=new $t({mass:HM[_]*(b/fu[_])**3,linearDamping:.2,angularDamping:.5,sleepSpeedLimit:.2,sleepTimeLimit:.45});I.addShape(new qi(.425*b),new T(0,(.565-yn)*b,0)),I.addShape(new qi(.32*b),new T(0,(.36-yn)*b,0));for(let[V,Z]of[[1,1],[1,-1],[-1,1],[-1,-1]])I.addShape(new qi(.05*b),new T(V*.13*b,(.05-yn)*b,Z*.13*b));return I}let Y=new T(0,1,0),it=new T;mt.addEventListener("preStep",()=>{for(let _ of G){let b=_.b;b.sleepState!==$t.SLEEPING&&(b.quaternion.vmult(Y,it),it.y<.985?(b.angularVelocity.x-=it.z*.11,b.angularVelocity.z+=it.x*.11,b.sleepState&&it.y<.95&&(_.terco=(_.terco||0)+1)<600&&b.wakeUp(),b.velocity.lengthSquared()>.09&&(_.terco=0)):_.terco=0)}});let rt=new $t({mass:.16,linearDamping:.3,angularDamping:.55,allowSleep:!1,type:$t.KINEMATIC}),bt={id:"espiritu",b:rt,h:js};rt.addShape(new qi(.085),new T(0,.085-js*.45,0)),rt.addShape(new qi(.065),new T(0,.225-js*.45,0)),rt.addEventListener("collide",_=>{let b=G.find(_e=>_e.b===_.body);if(!b)return;let I=b.b.position,V=rt.position,Z=V.x-I.x,dt=V.y-I.y,lt=V.z-I.z,Ft=Math.hypot(Z,dt,lt)||1,xt=b.b.velocity,Xt=rt.velocity,re=(xt.x*Z+xt.y*dt+xt.z*lt)/Ft;Dn.golpe(b,re-(Xt.x*Z+Xt.y*dt+Xt.z*lt)/Ft,re,Z/Ft,lt/Ft)});let Pt={b:rt,soltar(_){rt.type=$t.DYNAMIC,rt.fixedRotation=!_,rt.updateMassProperties()},tomar(){rt.type=$t.KINEMATIC,rt.velocity.setZero(),rt.angularVelocity.setZero(),rt.quaternion.set(0,0,0,1)},seguir(_,b,I,V){let Z=rt.position,dt=V?1/V:0;rt.velocity.set($n((_-Z.x)*dt,-1,1),$n((b-Z.y)*dt,-1,1),$n((I-Z.z)*dt,-1,1)),Z.set(_,b,I),rt.aabbNeedsUpdate=!0},tapa(_,b){rt.shapes[0].collisionFilterMask=_?-1:0,rt.shapes[1].collisionFilterMask=_&&b?-1:0}};function Yt(_){_.b.velocity.setZero(),_.b.angularVelocity.setZero(),_.b.position.set(_.casa.x,_.casa.y+yn*_.h+.001,_.casa.z),_.b.quaternion.setFromEuler(0,_.vuelta,0),_.b.sleep()}let se=E.sitios,jt=(_,b,I,V=0)=>({p:Jn(_,b,I),r:V}),ye=[jt(-1.155,.54,.745,.31),jt(1.216,.458,.745,-.345),jt(.2,-.02,0,-.12),jt(.62,-1.05,.491,-.2),jt(1.95,.95,0,-.6),jt(-2.15,-.55,0,.75),jt(1.95,-.2,0,-.7),jt(-2.1,-1.4,0,.8)],Ae=[jt(1.2,2.23,2.215,0),jt(2.555,1.75,2.093,-.9),jt(2.555,1.25,2.093,-.95),jt(2.555,.75,2.093,-1),jt(2.555,.25,2.093,-1.1),jt(-2.1,1.75,0,.4),jt(-1.75,-2,0,.6),jt(1.85,1.7,0,-.5)],on=41,Kn=(_,b)=>(on=on*16807%2147483647,_+(b-_)*on/2147483647),Me=([_,b,I],V,Z)=>[_+V*Math.cos(I)-Z*Math.sin(I),b+V*Math.sin(I)+Z*Math.cos(I)],he=Js,ge=Rs,pn={piso:[[-.55,.62,.13],[-.36,.55,.11],[.62,-1.05,.24],[.2,-.02,.3],[-.22,-.75,.2],[-2.12,.95,.3],[-1.05,.95,.2],...[.54,-1.1].flatMap(_=>[-1.5,-1.3,-1.1,-.9,-.75].map(b=>[b,_,.1])),...[.48,-1.16].flatMap(_=>[.78,.95,1.15,1.35,1.54].map(b=>[b,_,.1])),[1.35,1.75,.2]],m1:[[-.3,.12,.19],[-.31,-.72,.19],[.27,.33,.08],[-.12,.38,.08],[.24,-.42,.1],[-.22,-.42,.17],[.31,.12,.1],[-.34,.62,.14],[.02,-.9,.08],[.02,-.68,.1],[0,.82,.29]],m2:[[-.2,.06,.21],[.1,.06,.21],[-.2,-.12,.2],[.1,-.12,.2],[-.29,-.5,.15],[.29,.42,.19],[-.33,.36,.08],[.27,-.72,.1],[0,-.72,.17],[.33,-.04,.12],[.02,.8,.29]]},pe=[],bn={piso:[],m1:[],m2:[]};function Ge(_,b,I,V,Z,dt){for(let lt=0,Ft=0;lt<b*40&&Ft<b;lt++){let xt=Kn(I,V),Xt=Kn(Z,dt);if(pn[_].some(wn=>Math.hypot(xt-wn[0],Xt-wn[1])<wn[2]+.055)||bn[_].some(wn=>Math.hypot(xt-wn[0],Xt-wn[1])<.142))continue;bn[_].push([xt,Xt]),Ft++;let[re,_e,Je]=_==="piso"?[xt,Xt,0]:[...Me(_==="m1"?he:ge,xt,Xt),.746];pe.push(jt(re,_e,Je,Math.atan2(-re,_e+4.35)*.75+Kn(-.45,.45)))}}let Sn=_=>_.forEach(b=>pe.push(jt(...b)));Ge("piso",5,-.62,.72,-.7,1),Ge("m1",2,0,.38,-.9,.9),Ge("m2",2,-.38,.1,-.9,.9),Sn([[-.42,1.18,.182,.3],[.42,1.12,.182,-.2],[-2.65,1.05,.55,.9]]),Ge("piso",7,-.7,.75,-1.35,1),Ge("m1",3,-.38,.38,-.92,.92),Ge("m2",3,-.38,.38,-.92,.92),Sn([[-2.65,.5,.55,1.1],[1.1,2.17,1.815,.05],[1.3,2.17,1.815,-.25],[.6,1.62,.182,-.4]]),Ge("piso",14,-.75,.8,-1.7,1),Ge("m1",4,-.38,.38,-.92,.92),Ge("m2",4,-.38,.38,-.92,.92),Sn([[-2.65,-.15,.55,1.2],[-.64,1.62,.182,.4],[1.5,2.17,1.815,-.5],[1.77,2.17,.535,-.4],[1.61,2.17,.935,-.1],[1.35,2.17,1.375,0],[-2.65,-.7,.55,1.2]]),Ge("piso",34,-1.6,1.75,-1.9,1),Ge("piso",26,-2.35,2.2,-2.1,1.5);let xi=[[1.4,2.02,.293],[-.96,-.56,.893],[1.45,2.02,1.193],[1.33,2.02,1.793],[1.5,2.02,.593],[1.55,2.02,1.493]];for(let _ of[2.53,2.665])for(let b of[1.193,.893,1.493,.593,1.793,.293])for(let I=-.86,V=0;I<1.98;I+=.149,V++)xi.some(Z=>Z[2]===b&&I>Z[0]-.05&&I<Z[1]+.05)||pe.push(jt(_,I,b,-1.25+(V*37%9-4)*.06));Ge("piso",90,-2.4,2.35,-2.5,1.9);let qt=[[-.61,1.3,.182,.35],[.73,1.3,.182,-.4],[1.81,2.23,1.815,-.4],[-1.05,.95,0,.4],[2.58,-.3,2.093,-1.1],[-1.05,-1.9,0,.4],[.95,-1.75,0,-.35],[1.35,1.75,0,-.2],[-1.6,1.2,0,.5],[2.05,.4,0,-.8],[-2.2,.1,0,.9],[2.05,-.75,0,-.8],[-2.2,-1.05,0,.9],[1.7,-1.75,0,-.6],[-1.7,-1.9,0,.6]].map(_=>jt(..._)),be="kiri.studio.sitios",Ke=!1;function S(){try{let _=JSON.parse(localStorage.getItem(be))||{};for(let b in _){let I=_[b];(!Array.isArray(I)||I.length!==8||!I.every(Number.isFinite)||Math.abs(I[0])>3||I[1]<0||I[1]>3.2||Math.abs(I[2])>3.2)&&delete _[b]}return _}catch{return{}}}function q(){Ke=!1;let _={},b=I=>Math.round(I*1e4)/1e4;for(let I of G)if(!I.seVa){let{p:V,q:Z}=I.corrido||{p:I.b.position,q:I.b.quaternion};_[I.id]=[b(V.x),b(V.y),b(V.z),b(Z.x),b(Z.y),b(Z.z),b(Z.w),(I.terminado?1:0)+(I.b.sleepState===$t.SLEEPING?0:2)]}try{localStorage.setItem(be,JSON.stringify(_))}catch{}}function st(_,b){for(let I of P.values()){let V=I.b.position;if(Math.hypot(V.x-_.p.x,V.y-yn*I.h-_.p.y,V.z-_.p.z)<(b+I.h)*.43)return!1}return!0}function tt(_,b=new Set([_])){for(let I of G)!b.has(I)&&I.b.position.y-_.b.position.y>_.h*.35&&I.b.position.distanceTo(_.b.position)<(I.h+_.h)*.56&&(b.add(I),tt(I,b));return b}let et=[],St=null;function kt(_){Et(),_.corrido=null;let b=tt(_);for(let I of G)!b.has(I)&&I.b.sleepState===$t.SLEEPING?(I.b.type=$t.KINEMATIC,et.push(I)):I!==_&&b.has(I)&&I.b.wakeUp()}function Et(){for(let _ of et)_.b.type=$t.DYNAMIC,_.b.velocity.setZero(),_.b.angularVelocity.setZero();et=[],St=null}let Nt=new Map,Zt=new Map;function Qt(_){if(_==null)return[];if(!Zt.has(_)){let b=ye[_].p;Zt.set(_,pe.filter(I=>I.p.distanceTo(b)<.95).sort((I,V)=>I.p.distanceTo(b)-V.p.distanceTo(b)))}return Zt.get(_)}function xe({grandes:_,hechos:b,viejo:I},V){let Z=S(),dt=new Map,lt=new Set,Ft=(Lt,zt)=>{for(let me of Lt)if(!lt.has(me))return lt.add(me),me;return null},xt=0,Xt=0,re=new Map;for(let Lt of _){let zt=Lt.terminado?Xt++:xt++,me=(Lt.terminado?Ae:ye)[zt];me&&(Lt.terminado||re.set(Lt.id,zt),dt.set(Lt.id,{...Lt,tam:"g",h:Lt.terminado?.42:fu.g,s:me,otros:Lt.terminado?Ae:ye}))}let _e=0;for(let Lt of b){let zt=fu[Lt.tam]*(.96+Lt.id.charCodeAt(Lt.id.length-1)%9/100),me=Qt(re.get(Lt.proyecto)),ti=Lt.tam==="p"?Ft(me)||Ft(pe):Ft(qt);if(!ti){let Ii=pe[pe.length-1-_e%100];ti={p:Ii.p.clone().setY(.13*(1+Math.floor(_e/100))),r:Ii.r},_e++}dt.set(Lt.id,{...Lt,h:zt,s:ti,otros:Lt.tam==="p"?[...me,...pe]:qt})}for(let[Lt,zt]of P)!dt.has(Lt)&&!zt.seVa&&$e(zt);let Je=[];for(let[Lt,zt]of dt){let me=P.get(Lt),ti=me&&(me.tam!==zt.tam||!!me.terminado!=!!zt.terminado);ti&&($e(me),me=null),me||(me={id:Lt,tam:zt.tam,h:zt.h,b:H(zt.tam,zt.h),crece:1},zt.tam==="g"&&(me.ojos=He()),Je.push({d:me,q:zt,cambia:ti})),me.kanji=zt.kanji||0,me.nombre=zt.nombre,me.titulo=zt.titulo,me.terminado=zt.terminado,me.ideal=zt.s,me.ojos&&Ln?.d!==me&&gu(me.ojos,zt.trazos||[])}let wn=Lt=>{mt.addBody(Lt.b),P.set(Lt.id,Lt)};for(let Lt of Je){let zt=!Lt.cambia&&Z[Lt.d.id];!zt||!!(zt[7]&1)!=!!Lt.d.terminado||(Lt.listo=!0,Lt.d.casa=Lt.q.s.p,Lt.d.vuelta=Lt.q.s.r,wn(Lt.d),Yt(Lt.d),Lt.d.b.position.set(zt[0],zt[1],zt[2]),Lt.d.b.quaternion.set(zt[3],zt[4],zt[5],zt[6]),Lt.d.b.quaternion.normalize(),zt[7]&2&&Lt.d.b.wakeUp())}for(let{d:Lt,q:zt,cambia:me,listo:ti}of Je){if(ti)continue;let Ii=st(zt.s,Lt.h)?zt.s:zt.otros.find(Qs=>st(Qs,Lt.h))||zt.s;Lt.casa=Ii.p,Lt.vuelta=Ii.r,wn(Lt),Yt(Lt),(Lt.id===V||me)&&!Yi&&(Lt.b.position.y+=.55,Lt.crece=me?1:.02,Lt.b.wakeUp(),Lt.b.angularVelocity.set(Math.random()*5-2.5,0,Math.random()*5-2.5))}Ln?.d!==Rn&&gu(Rn.ojos,I||[]),G=[...P.values()];for(let[Lt,zt]of Nt)(!P.has(Lt)||P.get(Lt).terminado)&&(zt.remove(),Nt.delete(Lt));for(let Lt of G)if(Lt.tam==="g"&&!Lt.terminado){let zt=Nt.get(Lt.id);zt||(zt=document.createElement("button"),zt.type="button",zt.append(document.createElement("span")),zt.onclick=()=>yc(P.get(Lt.id)),a.append(zt),Nt.set(Lt.id,zt)),zt.firstChild.textContent=Lt.nombre}Oe(),Yn(!0),Fo||(Fo=!0,Rp(),Dn.empezar(),Du(),mt.addBody(rt)),Go(),Je.length&&(Ke=!0),rn(),P.has(V)&&!g&&(ue(P.get(V)),Dn.observar(()=>P.get(V)?.b.position))}let Gt=null;function ue(_){if(_.tam==="g")return;let b=Math.atan2(_.casa.x-Cs.x,Cs.z-_.casa.z),I=Math.atan(Math.tan(h.fov*Math.PI/360)*h.aspect);A.tx=Math.abs(b)>I*.72?$n((b-Math.sign(b)*I*.25)/pc,-1,1):0,A.ty=0,Gt?.b.remove();let V=document.createElement("span");V.className="recien",V.textContent=_.titulo,a.append(V),Gt={d:_,b:V},setTimeout(()=>{Gt?.b===V&&(Gt=null),V.remove()},5e3)}function $e(_){for(let b of tt(_))b!==_&&b.b.wakeUp();if(et.length&&Et(),mt.removeBody(_.b),P.delete(_.id),G=G.filter(b=>b!==_),_.ojos)for(let b of _.ojos.ojos)c.remove(b.disco),b.t.dispose()}function Oe(){for(let b of pt.values())b.lista=[];let _=new Map;for(let b of G){let I=b.tam+b.kanji;_.set(I,(_.get(I)||0)+1)}for(let[b,I]of _)ut(b[0],+b.slice(1),I).lista=[];for(let b of G)b.g=pt.get(b.tam+b.kanji),b.n=b.g.lista.push(b)-1;for(let b of pt.values())b.malla.count=b.eco.count=b.lista.length;(!z||z.instanceMatrix.count<G.length)&&(z&&c.remove(z),z=new ks(at,new es({map:Ot,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Math.max(40,G.length*2)),z.frustumCulled=!1,z.renderOrder=1,c.add(z)),z.count=G.length}let Fe=new Ee,Qe=new J,Ht=new en,Cn=new J,Re=new en,Qn=new T,an=new T,Br={hit:null};function Ri(_,b,I){Qn.set(_,b,I),an.set(_,b-3.2,I);let V=0,Z=1/0;return mt.raycastAll(Qn,an,{skipBackfaces:!0},dt=>{dt.body===_t&&dt.distance<Z&&(Z=dt.distance,V=dt.hitPointWorld.y)}),V}function Yn(_){G.forEach((b,I)=>{if(!_&&b.b.sleepState===$t.SLEEPING&&b.puesto&&b.crece===1)return;b.puesto=b.b.sleepState===$t.SLEEPING;let V=b.h*b.crece;Qe.copy(b.b.position),Ht.copy(b.b.quaternion),Fe.compose(Qe,Ht,Cn.setScalar(V)),b.g.malla.setMatrixAt(b.n,Fe),b.g.malla.instanceMatrix.needsUpdate=!0;let Z=vt(Qe);b.g.at.rr.setXYZW(b.n,Z[0],Z[1],Z[2],Z[3]),b.g.at.gg.setXYZW(b.n,Z[4],Z[5],Z[6],Z[7]),b.g.at.bb.setXYZW(b.n,Z[8],Z[9],Z[10],Z[11]),b.g.at.rr.needsUpdate=b.g.at.gg.needsUpdate=b.g.at.bb.needsUpdate=!0;let dt=Ri(Qe.x,Qe.y,Qe.z),lt=Math.max(0,Qe.y-yn*b.h-dt),Ft=b.h*b.crece*(.82+lt*1.4)*Math.max(0,1-lt*1.6);z.setMatrixAt(I,Fe.compose(Qe.setY(dt+.003),Re,Cn.set(Ft,1,Ft))),b.ojos&&ln(b.ojos,b.b.position,b.b.quaternion,V)}),z&&(z.instanceMatrix.needsUpdate=!0),Vt.conSol.value&&Se()}function Se(){l.setRenderTarget(Rt),l.clear(),l.render(wt,ct),l.setRenderTarget(null)}let un=new nn(Kt.g,new es({side:Nn}));un.updateMatrixWorld();let Gn=WM.map(_=>{let b=(lt,Ft)=>(f.set(new J(_.x+lt,_.y+Ft-yn,3),new J(0,0,-1)),f.intersectObject(un)[0]?.point.clone()||new J(_.x+lt,_.y+Ft-yn,.4)),I=_.r*.9,V=b(-I,-I/2),Z=b(I,-I/2).sub(V).cross(b(0,I).sub(V)).normalize();return{p:b(0,0).addScaledVector(Z,.006),q:new en().setFromUnitVectors(new J(0,0,1),Z),r:_.r}});function He(){return{trazos:[],ojos:Gn.map(_=>{let b=document.createElement("canvas");b.width=b.height=192;let I=new Sr(b);I.colorSpace=Hn;let V=new nn(new oo(_.r,36),new es({map:I,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));return V.renderOrder=2,V.visible=!1,c.add(V),{hoja:b,t:I,disco:V}})}}function ln(_,b,I,V){_.ojos.forEach((Z,dt)=>{Z.disco.position.copy(Gn[dt].p).multiplyScalar(V).applyQuaternion(I).add(b),Z.disco.quaternion.copy(I).multiply(Gn[dt].q),Z.disco.scale.setScalar(V),Z.disco.updateMatrixWorld()})}let Rn={id:"daruma",tam:"g",h:kn.h,ojos:He(),b:{position:kn.p.clone().setY(kn.p.y+yn*kn.h),quaternion:new en},vuelta:0,fijo:!0};ln(Rn.ojos,Rn.b.position,Rn.b.quaternion,kn.h);function ds(_,b,I=1){let{hoja:V,t:Z,disco:dt}=_.ojos[b],lt=V.getContext("2d"),Ft=_.trazos.filter(xt=>xt.ojo===b);lt.setTransform(1,0,0,1,0,0),lt.clearRect(0,0,192,192),lt.translate(96,96),lt.scale(96,96),lt.save(),lt.beginPath(),lt.arc(0,0,pp+.02,0,7),lt.clip(),lt.fillStyle=lt.strokeStyle=GM,lt.lineCap=lt.lineJoin="round",Ft.forEach((xt,Xt)=>{let re=Xt===Ft.length-1?I:1;if(lt.beginPath(),xt.puntos.length<2){for(let _e=0;_e<=48;_e++){let Je=_e/48*Math.PI*2,wn=re*(pp-.03+.013*Math.sin(Je*3+1)+.009*Math.sin(Je*7));lt.lineTo(Math.cos(Je)*wn,Math.sin(Je)*wn)}lt.fill()}else lt.lineWidth=.36,xt.puntos.forEach(([_e,Je])=>lt.lineTo(_e/100,Je/100)),lt.stroke()}),lt.restore(),Z.needsUpdate=!0,dt.visible=Ft.length>0,rn()}function gu(_,b){JSON.stringify(b)!==JSON.stringify(_.trazos)&&(_.trazos=structuredClone(b),_.ojos.forEach((I,V)=>ds(_,V)))}function vp(_,b){if(Yi)return ds(_,b);let I=performance.now(),V=()=>{let Z=Math.min(1,(performance.now()-I)/450);ds(_,b,.15+.85*(1-(1-Z)**3)),Z<1&&requestAnimationFrame(V)};V()}let Is=new Map,xu=new ns(new Uint8Array([214,198,158,255]),1,1);xu.needsUpdate=!0;let _p=[...se.afiches.map((_,b)=>({..._,n:b})),{n:24,f:"p_atkins.jpg",w:.5,z:2.88,y:1.35,muro:1},{n:25,f:"q_senal.jpg",w:.6,z:2.86,y:.55,muro:1},{n:26,f:"q_ventana.jpg",w:.5,z:2.88,y:-.25,muro:1}],oc=(_,b=1)=>{let I=Ve("papel",W,{},{MAPA:1});return I.uniforms={...le.papel.mat.uniforms,mapa:{value:_},tinte:{value:new J(b,b,b)}},I},yp=oc(xu),Mp=oc(k,.012),bp=new es({map:Ot,transparent:!0,depthWrite:!1,opacity:.5});async function Sp(_){for(let b of _p){let I=_.get(b.n),V=I?.vacio?"vacio":I?.src||b.f,Z=Is.get(b.n);if(Z?.clave===V)continue;if(Z){c.remove(Z.grupo);for(let lt of Z.grupo.children)lt.geometry.dispose();Z.imagen?.dispose(),Z.t?.dispose()}let dt={clave:V,grupo:new fi,a:b,cuando:I?.src?I.cuando||"0":""};if(Is.set(b.n,dt),V==="vacio"){dt.w=b.w,dt.h=b.w*1.3,vu(),rn();continue}u.loadAsync(I?.src||new URL("afiches/"+b.f,import.meta.url).href).then(lt=>{if(Is.get(b.n)!==dt)return lt.dispose();let Ft=lt.image.naturalHeight/lt.image.naturalWidth,xt=b.w*b.w*(I?1.35:Ft),Xt=I?Math.sqrt(xt/Ft):b.w,re=Xt*Ft,_e=b.marco&&!I;dt.t=lt,lt.anisotropy=4,dt.w=Xt,dt.h=re,dt.grueso=_e?.026:wp;let Je=(Lt,zt,me,ti,Ii,Qs=0)=>{let Ns=new nn(Lt,zt);return Ns.position.set(me,ti,Ii),Ns.rotation.z=Qs,dt.grupo.add(Ns),Ns},wn=Je(new pi(Xt*1.16,re*1.12),bp,.012,-.018,.001);if(wn.renderOrder=0,_e&&Je(new is(Xt+.05,re+.05,.02),Mp,0,0,.012),dt.imagen=oc(lt),Je(new pi(Xt,re),dt.imagen,0,0,_e?.0235:.0025),!_e)for(let[Lt,zt]of[[-1,1],[1,1],[-1,-1],[1,-1]])(zt>0||(b.n*7+Lt)%5>1)&&Je(new pi(.056,.02),yp,Lt*(Xt/2-.012),zt*(re/2-.008),.0037,-Lt*zt*(.55+b.n*13%7*.08));vu(),c.add(dt.grupo),rn(),Z&&I?.src&&Dn.observar(()=>Is.get(b.n)===dt?dt.p:null)}).catch(()=>{})}}let wp=.005;function vu(){let _=[];for(let b of[...Is.values()].filter(I=>I.w).sort((I,V)=>(I.cuando?1:0)-(V.cuando?1:0)||(I.cuando<V.cuando?-1:I.cuando>V.cuando?1:0)||(V.a.y||0)*!V.a.muro-(I.a.y||0)*!I.a.muro||I.a.n-V.a.n)){let I=b.a,V=Math.abs(Math.sin(I.r||0)),Z=Math.cos(I.r||0),dt=(b.w*Z+b.h*V)/2+.03,lt=(b.h*Z+b.w*V)/2+.03,Ft=I.muro?I.y:I.x,xt=0;if(b.clave!=="vacio"){for(let Xt of _)!Xt.muro==!I.muro&&Math.abs(Xt.x-Ft)<Xt.an+dt&&Math.abs(Xt.z-I.z)<Xt.al+lt&&(xt=Math.max(xt,Xt.sale+Xt.grueso));_.push({muro:I.muro,x:Ft,z:I.z,an:dt,al:lt,sale:xt,grueso:b.grueso})}Ap(b,xt)}}function Ap(_,b){let I=_.a,V=.004+b;_.p=I.muro?Jn(Xi-V,I.y,I.z):Jn(I.x,du-V,I.z),_.q=new en().setFromEuler(new ii(0,I.muro?-Math.PI/2:0,-(I.r||0),"YXZ")),_.grupo.position.copy(_.p),_.grupo.quaternion.copy(_.q)}let Ep={cielo:[.4089,.5839,.4384],sol:[.6534,.7216,.5954],luces:[.1817,3.146,1.1823]},_u=2.4,yu=[null,null,null],Mu=await u.loadAsync(us+"afuera-m.webp");Mu.anisotropy=4;let bu=()=>$n((.62-Dt.cielo[0])/.5,0,1);async function Su(){let _=bu();await Promise.all(yu.map(async(b,I)=>{let[V,Z,dt]=await Promise.all([u.loadAsync(`${us}afuera-cielo${I}.webp`),ae()?u.loadAsync(`${us}afuera-sol${I}.webp`):null,_>0?u.loadAsync(`${us}afuera-luces${I}.webp`):null]),lt=hn(V.image.width,V.image.height,{generateMipmaps:!0,minFilter:Ai,anisotropy:4}),Ft=(xt,Xt)=>xt.map(re=>re*Ep[Xt][I]);De(lt,[[V,Ft(Dt.cielo.map(xt=>xt*.58),"cielo")],Z&&[Z,Ft(Dt.sol,"sol").map(xt=>xt*2.1)],dt&&[dt,Ft([.85*_,.85*_,.85*_],"luces")]].map(xt=>xt||void 0),_u);for(let xt of[V,Z,dt])xt?.dispose();b?.dispose(),yu[I]=lt,zr.material.uniforms["f"+I].value=lt.texture}))}let Or=[33.5,5].map(_=>_*Math.PI/180),ac=new J(-Math.sin(Or[0])*Math.cos(Or[1]),Math.sin(Or[1]),-Math.cos(Or[0])*Math.cos(Or[1])),wu=new J().crossVectors(ac,new J(0,1,0)).normalize(),Tp=new J().crossVectors(wu,ac),zr=new nn(new pi(14,9),new _n({uniforms:{color:Vt.color,f0:{value:nt},f1:{value:nt},f2:{value:nt},m:{value:Mu},ojo:{value:Cs},fr:{value:ac},de:{value:wu},ar:{value:Tp},alto:{value:new J},bajo:{value:new J},n:{value:0},lam:{value:new J}},vertexShader:"varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 w; uniform sampler2D f0, f1, f2, m; uniform vec3 ojo, fr, de, ar, alto, bajo, lam; uniform float n; ${Po}
      float az(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float ru(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(az(i), az(i + vec2(1, 0)), f.x), mix(az(i + vec2(0, 1)), az(i + vec2(1, 1)), f.x), f.y); }
      float nube(vec2 p){ return ru(p) * .5 + ru(p * 2.1 + 3.) * .27 + ru(p * 4.3 + 7.) * .15 + ru(p * 9. + 1.) * .08; }
      vec2 en(vec3 d, float D){ vec3 q = cameraPosition - ojo, p = q + d * ((D - dot(q, fr)) / dot(d, fr)); return .5 + .5 * vec2(dot(p, de), dot(p, ar)) / (D * vec2(.36397, .42463)); }
      vec3 l(sampler2D t, vec2 u){ return pow(texture2D(t, u).rgb, vec3(2.2)) * ${_u.toFixed(1)}; }
      void main(){
        vec3 d = normalize(w - cameraPosition); float e = clamp(d.y / .42, 0., 1.);
        vec2 c = vec2(atan(-d.x, -d.z) * 3.2, 0.) + vec2(d.y * 1.5, d.y * 11.); float nu = smoothstep(.48, .78, nube(c)) * smoothstep(.02, .2, d.y);
        vec3 x = mix(bajo, alto, pow(e, .62)); x = mix(x, bajo * mix(1.12, .8, n), nu * .55);
        vec2 u2 = en(d, 400.), u1 = en(d, 18.), u0 = en(d, 13.);
        x = x * (1. - texture2D(m, u2).b) + l(f2, u2); x = x * (1. - texture2D(m, u1).g) + l(f1, u1); x = x * (1. - texture2D(m, u0).r) + l(f0, u0);
        x = max(mix(vec3(dot(x, vec3(.3, .6, .1))), x, 1.28), 0.);
        // El vidrio devuelve un poco del cuarto.
        x = x * .93 + lam * vec3(.011, .008, .0055) * (.5 + .5 * smoothstep(.6, 2.9, w.y));
        gl_FragColor = vec4(tono(x), 1.);
      }`}));zr.position.copy(Jn(-3.1,.5,2.4)),zr.rotation.y=Math.PI/2,c.add(zr);let Au=new fi,lc=new _n({uniforms:{color:Vt.color,cie:{value:new J},lam:{value:new J}},vertexShader:"varying vec3 n; void main(){ n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 n; uniform vec3 cie, lam; ${Po} void main(){ gl_FragColor = vec4(tono(.0015 + cie * (abs(n.z) > .5 ? .014 : .003) + lam * vec3(.0025, .0017, .001)), 1.); }`}),Eu=(_,b,I,V)=>{let Z=new nn(new is(.058,V,I),lc);Z.position.copy(Jn(-2.78,_,b)),Au.add(Z)};for(let _=0;_<6;_++)Eu(-2.6+4.15*_/5,1.825,.04,2.55);for(let _ of[.565,1.75,3.085])Eu(-.525,_,4.15,.04);c.add(Au);function Tu(){N.kSol.value.set(...qM.map((xt,Xt)=>xt*Dt.sol[Xt])),N.kLam.value.set(...Dt.lampara);{let xt=Dt.lampara[0],Xt=Dt.cielo[1]*.6+Dt.sol[1]*.25;Vt.lamP.value.setScalar(xt/(xt+Xt))}let _=zr.material.uniforms,b=bu(),I=Dt.sol[0],V=$n(1.15-Math.abs(Dt.cielo[0]-.8)*1.9,0,1)*(I>.02?1:.3),[Z,dt,lt]=Dt.cielo,Ft=1-.55*b;_.alto.value.set(Ft*Z*(.13+.12*V),Ft*dt*(.31+.02*V),Ft*lt*.74),_.bajo.value.set(Z*(.6+.7*V)+b*.05,dt*(.86-.02*V)+b*.034,lt*(1.08-.62*V)+b*.032),_.n.value=b,_.lam.value.set(...Dt.lampara),lc.uniforms.cie.value.set(...Dt.cielo),lc.uniforms.lam.value.set(...Dt.lampara)}Tu(),await Su();let Lo=Wf({TONO:Po,SOMBRA:mu,uniformes:N});c.add(Lo.todo),wt.add(Lo.eco);let Cp=[...pn.piso.filter(_=>_[2]!==.3||_[0]<0).map(([_,b,I])=>[_,-b,I]),...[Js,Rs].flatMap(([_,b,I])=>[-1,1].map(V=>[_-Math.sin(I)*V*.82,-(b+V*.82),.37,.04])),[.08,-1.632,.81,.57],[1.47,-2.25,.55,.2],[Xi-.2,-.535,.2,1.5]],Ps=(_,b,I)=>{let[V,Z]=Me(_,b,I);return[V,-Z,.745]},cc=[.588,1.05,.491],Cu=_=>_.y>.45&&_.y<.9&&Math.hypot(_.x-cc[0],_.z-cc[1])<.2,Ru={ventana:[-.3,.2,.75,1.3].map(_=>[-2.61,_,.55]),mesa:[Ps(Js,.1,-.2),Ps(Js,.38,-.55),Ps(Js,.36,.55),Ps(Rs,-.36,-.72),Ps(Rs,-.1,.42),Ps(Rs,.24,-.45),Ps(Rs,-.06,.69),cc],vista:[[0,kn.p.z+.06,kn.p.y+kn.h],[1.3,-2.17,1.815]],escondite:[[.55,-1.98,.182],[-.55,-1.98,.182],[-.45,-.86,0]],papeles:[[-.28,1.12,0],[.1,1.28,0],[-.42,.92,0]]},vi=.025,No=[0,.49,.55,.745],hc=No.map(()=>new Map);function Rp(){let _=new J,b=new J,I=new J;for(let V of Mn){let Z=V.geometry?.attributes.position,dt=V.geometry?.index;if(!Z)continue;V.updateMatrixWorld();let lt=dt?dt.count:Z.count,Ft=xt=>dt?dt.getX(xt):xt;for(let xt=0;xt<lt;xt+=3){_.fromBufferAttribute(Z,Ft(xt)).applyMatrix4(V.matrixWorld);let Xt=No.findIndex(zt=>_.y>zt-.012&&_.y<zt+.075);if(Xt<0)continue;b.fromBufferAttribute(Z,Ft(xt+1)).applyMatrix4(V.matrixWorld),I.fromBufferAttribute(Z,Ft(xt+2)).applyMatrix4(V.matrixWorld);let re=No[Xt],_e=Math.max(_.y,b.y,I.y)-re;if(_e<.003||_e>.075||Math.min(_.y,b.y,I.y)<re-.02)continue;let Je=(b.z-I.z)*(_.x-I.x)+(I.x-b.x)*(_.z-I.z),wn=hc[Xt],Lt=vi*.75;for(let zt=Math.floor((Math.min(_.x,b.x,I.x)-Lt)/vi);zt<=(Math.max(_.x,b.x,I.x)+Lt)/vi;zt++)for(let me=Math.floor((Math.min(_.z,b.z,I.z)-Lt)/vi);me<=(Math.max(_.z,b.z,I.z)+Lt)/vi;me++){let ti=zt*vi,Ii=me*vi;if(Math.abs(Je)>1e-9&&Math.max(_.x,b.x,I.x)-Math.min(_.x,b.x,I.x)>vi*2){let Ns=((b.z-I.z)*(ti-I.x)+(I.x-b.x)*(Ii-I.z))/Je,Gu=((I.z-_.z)*(ti-I.x)+(_.x-I.x)*(Ii-I.z))/Je;if(Ns<-.15||Gu<-.15||Ns+Gu>1.15)continue}let Qs=zt*4096+me;wn.get(Qs)>=_e||wn.set(Qs,_e)}}}}let Iu=(_,b,I,V=.085)=>{let Z=No.findIndex(re=>Math.abs(re-b)<.03);if(Z<0)return 0;let dt=0,lt=hc[Z],Ft=Math.ceil(V/vi),xt=Math.round(_/vi),Xt=Math.round(I/vi);for(let re=-Ft;re<=Ft;re++)for(let _e=-Ft;_e<=Ft;_e++)re*re+_e*_e<=Ft*Ft&&(dt=Math.max(dt,lt.get((xt+re)*4096+Xt+_e)||0));return dt},Pu=(_,b)=>{let I=null;return mt.raycastAll(Qn.copy(_),an.copy(b),{},V=>{V.body===_t&&(!I||V.distance<I.distance)&&(I={distance:V.distance,y:V.hitPointWorld.y})}),I},ji=new Map;function Ip(_,b,I){if(!P.has(_.id)||cn===_)return;let V=_.b;ji.has(_)||ji.set(_,{p:V.position.clone(),q:V.quaternion.clone(),t:0}),ji.get(_).t=0,V.wakeUp(),V.angularVelocity.x+=I*6,V.angularVelocity.z-=b*6,V.velocity.x+=b*.1,V.velocity.z+=I*.1}function Pp(_){for(let[b,I]of ji){if(!P.has(b.id)||cn===b||b.b.position.distanceTo(I.p)>.3){ji.delete(b);continue}if(I.t+=_,I.t<1.5)continue;let V=Math.min(1,(I.t-1.5)/.8),Z=b.b.position;Z.x+=(I.p.x-Z.x)*V*.2,Z.z+=(I.p.z-Z.z)*V*.2,b.b.quaternion.slerp(I.q,V*.2,b.b.quaternion),V===1&&(Z.copy(I.p),b.b.quaternion.copy(I.q),b.b.velocity.setZero(),b.b.angularVelocity.setZero(),b.b.sleep(),b.puesto=!1,ji.delete(b),Yn(!1))}}let Lp=new J,Np=new J,Dn=qf(Lo,{tramo:(_,b,I=.11,V)=>It.pasa(_,b,Cu(b)||Cu(_)?Math.min(I,.06):I,V),ocupado:Cp,sitios:Ru,camara:h,toque:Ip,cuerpo:Pt,cima(_){if(!P.has(_.id))return null;let b=_.b.position,I=(1-yn)*_.h;return _.b.quaternion.vmult(Y,it),{x:b.x+it.x*I,y:b.y+it.y*I,z:b.z+it.z*I,ux:it.x,uy:it.y,uz:it.z}},corre(_,b){b?_.corrido=null:_.corrido||={p:_.b.position.clone(),q:_.b.quaternion.clone()}},solo:()=>Ls>150,relieve:Iu,darumas:()=>G.map(_=>({d:_,x:_.b.position.x,y:_.b.position.y-yn*_.h,z:_.b.position.z,h:_.h,v:_.b.sleepState===$t.SLEEPING||ji.has(_)?0:_.b.velocity.length(),preso:_===cn})),alto:(_,b,I)=>Pu(Lp.set(_,b,I),Np.set(_,-.2,I))?.y??0,pasa:(_,b)=>!Pu(_,b)},vt,{quieto:Yi}),uc=0,Fo=!1;async function Lu(){if(!(Date.now()-ce<15*6e4)){ce=Date.now(),Dt=gp(new Date),Vt.conSol.value=ae()?1:0,Tu();for(let _ of Object.keys(le))await Ze(_).catch(()=>{});for(let _ of Is.values())for(let b of _.grupo.children)b.material.uniforms?.base&&(b.material.uniforms.base=le.papel.mat.uniforms.base,b.material.uniforms.sol=le.papel.mat.uniforms.sol);await Su().catch(()=>{}),await ke().catch(()=>{}),Yn(!0),Fo&&Dn.volverALuz(),rn()}}document.addEventListener("visibilitychange",()=>{!document.hidden&&x&&Lu()}),r.append(o,a);let Do=2,Vr=Do,Uo=Do,dc=0,Nu=!0,fc=0,Bo=[],hi=0,Oo=0,pc=.4,Fu=.05;function Du(){if(!(Yi||!Fo))try{let _=Date.now(),b=Number(localStorage.getItem("kiri.studio.visita"));b&&_-b>=4*36e5&&Dn.bienvenida(),localStorage.setItem("kiri.studio.visita",String(_))}catch{}}function Uu(_){Uo=_,l.setPixelRatio(Math.min(devicePixelRatio,_)),l.setSize(y,m,!1)}function mc(){y=r.clientWidth||1,m=r.clientHeight||1,Uu(Uo),h.aspect=y/m;let _=y<m?62:Math.min(58,2*Math.atan(Math.tan(31*Math.PI/180)/h.aspect)*180/Math.PI+4);h.fov=_,h.updateProjectionMatrix();let b=Math.atan(Math.tan(_*Math.PI/360)*h.aspect),I=_*Math.PI/360;pc=Math.max(.04,41.3*Math.PI/180-b),Fu=Math.max(.01,34.4*Math.PI/180-I),rn()}function Fp(_){if(hi&&_-hi<400&&Bo.push(_-hi),Bo.length<50)return;let b=Bo.sort((I,V)=>I-V)[25];Bo=[],!(b<=26||!Nu||devicePixelRatio<=1)&&(dc&&b>dc*.85?(Vr=Math.min(Do,Vr+.5),Nu=!1):Vr>1.5&&(dc=b,Vr-=.5))}let zo=new J,qe=new J,Bu=kM.clone().sub(Cs),Dp=Math.atan2(Bu.y,-Bu.z);function Up(){if(g)g.camino.getPoint(sc(g.t),h.position),zo.lerpVectors(g.desde,g.hasta,sc(Math.min(1,g.t*1.25)));else{let _=A.x*pc,b=Dp-A.y*Fu;h.position.set(Cs.x+A.x*.2,Cs.y+A.y*.06,Cs.z),zo.set(Math.sin(_)*Math.cos(b),Math.sin(b),-Math.cos(_)*Math.cos(b)).multiplyScalar(4).add(h.position)}h.lookAt(zo),h.updateMatrixWorld()}function Bp(){for(let[_,b]of Nt){let I=P.get(_);if(!I)continue;qe.copy(I.b.position),qe.y+=(1.02-yn)*I.h,qe.project(h);let V=b.offsetWidth/2,Z=Math.abs(qe.x)>1.25||qe.z>1,dt=$n((qe.x+1)/2*y,V+10,y-V-10);b.style.visibility=Z?"hidden":"",b.style.transform=`translate(${dt-V}px,${(1-qe.y)/2*m-b.offsetHeight-5}px)`}}function Op(){if(!Gt)return;let{d:_,b}=Gt;qe.copy(_.b.position),qe.y+=(1.05-yn)*_.h,qe.project(h);let I=b.offsetWidth/2,V=$n((qe.x+1)/2*y,I+10,y-I-10);b.style.transform=`translate(${V-I}px,${(1-qe.y)/2*m-b.offsetHeight-6}px)`}let gc=1/120,xc=0,vc=!1,Ks=!1,Ls=0,_c=16;function Ou(_){if(p=0,!x)return;if(Ks&&!In&&!g&&hi&&_-hi<(Dn.calma()?46:_c>21||Ls>60?30:12))return rn();Ks&&Ls<60&&!Dn.calma()&&hi&&_-hi<200&&(_c+=(_-hi-_c)*.03),(In||g)&&(Ls=0);let b=Math.min(.05,(_-(hi||_-16))/1e3);Ks||Fp(_),hi=_;let I=1-Math.exp(-b*9);A.x+=(A.tx-A.x)*I,A.y+=(A.ty-A.y)*I;let V=Math.abs(A.tx-A.x)+Math.abs(A.ty-A.y)>8e-4||!!In,Z=g&&g.t<1&&g;Z&&(Z.t=Yi?1:Math.min(1,Z.t+b/Z.dura),V=!0);let dt=cn||Dn.fisico()||G.some(xt=>xt.b.sleepState!==$t.SLEEPING||xt.crece!==1||xt.seVa);if(dt){for(Oo=Math.min(Oo+b,.034);Oo>=gc;)cn&&Hp(),mt.step(gc),Oo-=gc;for(let xt of[...G])xt.seVa?(xt.seVa.t+=b/1.3,xt.crece=Math.max(.001,1-sc(Math.min(1,xt.seVa.t))),xt.seVa.t>=1&&($e(xt),Oe(),Yn(!0),xt.seVa.fin())):xt.crece<1&&(xt.crece=Math.min(1,xt.crece+b*3.4)),(xt.b.position.y<-1||Math.abs(xt.b.position.x)>3.2)&&Yt(xt),xt.b.sleepState===$t.SLEEPING||xt===cn||ji.has(xt)||!xt.ancla||xt.ancla.p.distanceTo(xt.b.position)>.012?xt.ancla={p:xt.b.position.clone(),t:0}:(xt.ancla.t+=b)>6&&(xt.b.sleep(),xt.ancla=null);St&&(St.b.sleepState===$t.SLEEPING||!P.has(St.id)||_-St.cuando>5e3)&&Et(),Yn(!1),V=!0,Ke=!0}else Ke&&(q(),Go());let lt=Dn.paso(uc?Math.min(.05,(_-uc)/1e3):.016);uc=_,lt&&(Ls+=b,Vt.conSol.value&&!dt&&Se()),ji.size&&(Pp(b),V=!0),Ks=lt&&!V,V||=lt,fc=Ks?fc+b:0;let Ft=!V||fc>.25?Do:V&&!Ks?Vr:Uo;Ft!==Uo&&Uu(Ft),Up(),Bp(),Op(),l.render(c,h),Z&&Z.t===1&&Z.fin?.(),V?rn():hi=0}function rn(){p||=requestAnimationFrame(Ou)}function zp(_,b,I,V){r.classList.add("yendo"),g={t:0,dura:I,desde:zo.clone(),hasta:b,fin:V,camino:new _s([h.position.clone(),..._])},rn()}function yc(_){if(g||!_)return;_.fijo||Yt(_);let b=new J().copy(_.b.position);b.y+=(.52-yn)*_.h;let I=Math.tan(h.fov/2*Math.PI/180),V=Math.max(_.h*.86/I,_.h*.62/(I*Math.min(1,h.aspect))),Z=new J(Math.sin(_.vuelta),0,Math.cos(_.vuelta)),dt=Cs.clone().sub(b).setY(0).normalize(),lt=Z.multiplyScalar(.55).add(dt).normalize(),Ft=b.clone().addScaledVector(lt,V);Ft.y+=_.h*.16;let xt=h.position.clone().lerp(Ft,.55);xt.y+=.12,b.y-=_.h*.1,zp([xt,Ft],b,1.4,()=>{M=_,r.classList.add("cerca"),n(_.id)})}function zu(){if(!g)return;M&&(M=null,r.classList.remove("cerca"),n(null));let _=g;g={t:0,dura:1.1,desde:_.hasta,hasta:_.desde,camino:new _s([..._.camino.points].reverse()),fin:()=>{g=null,r.classList.remove("yendo"),rn()}},rn()}let Vu=new de,jn=new J,In=null,Ln=null,cn=null;function kr(_){let b=o.getBoundingClientRect();Vu.set((_.clientX-b.left)/b.width*2-1,1-(_.clientY-b.top)/b.height*2),f.setFromCamera(Vu,h)}let mn=f.ray;function Vo(){Qn.copy(mn.origin),an.copy(mn.origin).vadd(new T(mn.direction.x*9,mn.direction.y*9,mn.direction.z*9),an);let _=null;return mt.raycastAll(Qn,an,{skipBackfaces:!0},b=>{b.body===_t&&(!_||b.distance<_.d)&&(_={d:b.distance,p:b.hitPointWorld.clone(),n:b.hitNormalWorld.clone()})}),_}function ko(_=!0){let b=null,I=1/0,V=Vo()?.d??99;for(let Z of[...G,Rn]){qe.copy(Z.b.position),qe.y+=(.53-yn)*Z.h;let dt=qe.distanceTo(mn.origin),lt=mn.distanceToPoint(qe)-Z.h*.47,Ft=_&&!Z.fijo?dt*.012:0;if(lt>Ft||dt>V+Z.h*(Z.fijo?1:.9))continue;let xt=dt+Math.max(0,lt)*20;xt<I&&(I=xt,b=Z)}return b}function Vp(){let _=null,b=1/0,I=Vo()?.d??99,V=ko(!1),Z=V?V.b.position.distanceTo(mn.origin):99;for(let dt of Dn.grupo){let lt=dt.c.distanceTo(mn.origin),Ft=mn.distanceToPoint(dt.c)-dt.R*1.3;Ft>lt*.012||lt>I+.15||lt>Z||lt+Ft*20<b&&(b=lt+Ft*20,_=dt)}return _}function kp(){let _=null,b=1/0;for(let[I,V]of Is){if(!V.p)continue;let Z=qe.set(0,0,1).applyQuaternion(V.q),dt=V.p.clone().sub(mn.origin).dot(Z)/mn.direction.dot(Z);if(dt<=0||dt>=b)continue;let lt=mn.origin.clone().addScaledVector(mn.direction,dt).sub(V.p).applyQuaternion(V.q.clone().invert());Math.abs(lt.x)<V.w/2&&Math.abs(lt.y)<V.h/2&&(b=dt,_={n:I,vacio:V.clave==="vacio",mio:V.clave!==V.a.f})}return _}function ku(_,b){kr(_);for(let I=0;I<2;I++){let V=b.ojos.ojos[I].disco,Z=V.visible;V.visible=!0;let dt=f.intersectObject(V)[0]?.uv;if(V.visible=Z,dt)return{i:I,p:[Math.round((dt.x*2-1)*100),Math.round((1-dt.y*2)*100)]}}return null}function Gp(){let _=Vo(),b=cn.h;if(_){if(jn.set(_.p.x,_.p.y,_.p.z),_.n.y>.6?jn.y+=b*.3+.06:jn.addScaledVector(qe.set(_.n.x,_.n.y,_.n.z),b*.5),cn!==bt){let I=Dn.grupo[0].c,V=mn.direction.dot(qe.copy(I).sub(mn.origin)),Z=sc($n(1.6-mn.distanceToPoint(I)/(b*.43+.12),0,1));Z&&V>0&&V<_.d&&(mn.at(V,qe),jn.lerp(qe,Z))}jn.x=$n(jn.x,-Xi+b*.5,Xi-b*.5),jn.y=$n(jn.y,b*.3,3),jn.z=$n(jn.z,-du+b*.5,2.6)}}function Hp(){let _=cn.b,b=jn.x-_.position.x,I=jn.z-_.position.z,V=Math.hypot(b,I),Z=Math.min(V,.16)/(V||1),dt=jn.y,lt=!1;for(let Ft of et){let xt=Ft.b.position,Xt=(Ft.h+cn.h)*.45,re=xt.y+(1-yn)*Ft.h+cn.h*.3;xt.y>_.position.y+Ft.h||re<jn.y||Math.min(Math.hypot(xt.x-_.position.x,xt.z-_.position.z),Math.hypot(xt.x-_.position.x-b*Z,xt.z-_.position.z-I*Z))<Xt&&(dt=Math.max(dt,re),_.position.y<re-.04&&(lt=!0))}qe.set(lt?b*.12:b,dt-_.position.y,lt?I*.12:I).multiplyScalar(12).clampLength(0,3.4),cn!==bt&&(_.angularVelocity.x+=(qe.z-_.velocity.z)*.1,_.angularVelocity.z-=(qe.x-_.velocity.x)*.1),_.angularVelocity.scale(.985,_.angularVelocity),_.quaternion.vmult(Y,it),_.angularVelocity.x-=it.z*.4,_.angularVelocity.z+=it.x*.4,_.velocity.set(qe.x,qe.y,qe.z),_.wakeUp()}function Go(){let _=G.some(b=>!b.corrido&&Math.hypot(b.b.position.x-b.ideal.p.x,b.b.position.z-b.ideal.p.z)>.06);_!==vc&&(vc=_,i(_))}return o.onpointerdown=_=>{if(In)return;if(o.setPointerCapture(_.pointerId),M){let I=M.terminado?null:ku(_,M);I&&(In={ojo:!0},Ln={d:M,ojo:I.i,puntos:[I.p]});return}if(g)return;kr(_);let b=Vp();In={x:_.clientX,y:_.clientY,gx:A.tx,gy:A.ty,d:b?null:ko(),tocado:b,movido:!1},rn()},o.onpointermove=_=>{if(!In)return;if(Ln){let Z=ku(_,Ln.d),dt=Ln.puntos.at(-1);if(Z?.i!==Ln.ojo||Math.hypot(Z.p[0]-dt[0],Z.p[1]-dt[1])<7)return;Ln.puntos.length===1&&Ln.d.ojos.trazos.push({ojo:Ln.ojo,puntos:Ln.puntos}),Ln.puntos.push(Z.p),ds(Ln.d.ojos,Ln.ojo);return}let b=_.clientX-In.x,I=_.clientY-In.y;if(!In.movido&&Math.hypot(b,I)<8)return;In.movido=!0;let V=In.tocado&&!Yi?bt:In.d;if(V&&!V.fijo)cn!==V&&(cn=V,kt(cn),V===bt&&Dn.agarrar()),kr(_),Gp(),cn.b.wakeUp();else{let Z=Math.min(y,520);A.tx=$n(In.gx-b/Z*1.5,-1,1),A.ty=$n(In.gy+I/Z*1.6,-1,1)}rn()},o.onpointerup=o.onpointercancel=_=>{if(!In)return;let b=In;if(In=null,Ln){let V=Ln;if(Ln=null,V.puntos.length===1){if(_.type!=="pointerup")return;V.d.ojos.trazos.push({ojo:V.ojo,puntos:V.puntos}),vp(V.d.ojos,V.ojo)}e(V.d.id,structuredClone(V.d.ojos.trazos));return}if(cn===bt){let V=rt.velocity;return cn=null,Et(),Dn.soltar(Math.hypot(V.x,V.z)),rn()}if(cn){let V=cn.b;return Math.hypot(V.velocity.x,V.velocity.z)>1.3?Et():(St=cn,St.cuando=performance.now()),cn=null,setTimeout(Go,60),setTimeout(()=>{Go(),q()},2500),rn()}if(b.movido||_.type!=="pointerup")return;if(b.tocado)return Ls=0,Yi||Dn.asustar(),rn();if(b.d){if(b.d.tam==="g")return yc(b.d);et.length&&Et();let V=b.d.b;return V.wakeUp(),V.angularVelocity.x+=mn.direction.z*6,V.angularVelocity.z-=mn.direction.x*6+Math.random()*2-1,rn(),t({id:b.d.id})}kr(_);let I=kp();t(I&&{afiche:I})},document.addEventListener("visibilitychange",()=>{document.hidden&&Ke&&q()}),new ResizeObserver(()=>{x&&r.clientWidth&&mc()}).observe(r),mc(),Yi||(A.x=-.6,A.y=.4),{lienzo:o,poner:xe,afiches:Sp,regresar:zu,acercar:_=>yc(_==="daruma"?Rn:P.get(_)),ordenar(){Et();let _=()=>{for(let lt of G)lt.b.type=$t.DYNAMIC,lt.corrido=null,lt.casa=lt.ideal.p,lt.vuelta=lt.ideal.r,Yt(lt);q(),Yn(!0),vc=!1,i(!1),rn(),xc=0},b=G.filter(lt=>!lt.seVa&&Math.hypot(lt.b.position.x-lt.ideal.p.x,lt.b.position.y-lt.ideal.p.y-yn*lt.h,lt.b.position.z-lt.ideal.p.z)>.03).map((lt,Ft)=>{lt.corrido=null,lt.b.type=$t.KINEMATIC,lt.b.velocity.setZero(),lt.b.angularVelocity.setZero();let xt=lt.b.quaternion,Xt=new en().setFromEuler(new ii(0,lt.ideal.r,0));return{d:lt,a:lt.b.position.clone(),b:{x:lt.ideal.p.x,y:lt.ideal.p.y+yn*lt.h+.001,z:lt.ideal.p.z},qa:new en(xt.x,xt.y,xt.z,xt.w),m:Xt,sale:Math.min(900,Ft*70)}});if(!b.length||matchMedia("(prefers-reduced-motion:reduce)").matches)return _();let I=xc=performance.now(),V=Math.max(...b.map(lt=>lt.sale))+720,Z=new en,dt=lt=>{if(xc!==I)return;let Ft=lt-I;for(let{d:xt,a:Xt,b:re,qa:_e,m:Je,sale:wn}of b){let Lt=Math.min(1,Math.max(0,(Ft-wn)/720)),zt=Lt*Lt*(3-2*Lt),me=Math.hypot(Xt.x-re.x,Xt.z-re.z);xt.b.position.set(Xt.x+(re.x-Xt.x)*zt,Xt.y+(re.y-Xt.y)*zt+Math.sin(Math.PI*Lt)*Math.min(.5,.12+me*.3),Xt.z+(re.z-Xt.z)*zt),Z.copy(_e).slerp(Je,zt),xt.b.quaternion.set(Z.x,Z.y,Z.z,Z.w),xt.b.wakeUp()}rn(),Ft<V?requestAnimationFrame(dt):_()};requestAnimationFrame(dt)},borrarUltimo(){if(!M)return;let _=M.ojos,b=_.trazos.pop();b&&(ds(_,b.ojo),e(M.id,structuredClone(_.trazos)))},despedir(_){let b=P.get(_);return new Promise(I=>{if(!b||Yi)return I();b.b.wakeUp(),b.b.angularVelocity.set(4.5,0,0),setTimeout(()=>{b.seVa={t:0,fin:I},b.b.wakeUp(),rn()},900),rn()})},brincar(_){let b=P.get(_);!b||Yi||(b.b.wakeUp(),b.b.velocity.y=1.6,b.b.angularVelocity.set(0,0,1.5),rn())},mostrar(_){!_&&Ke&&q(),x!==_&&_&&Du(),x=_,hi=0,_&&(Ls=0,mc(),Lu(),g?.t===1&&zu())},pruebas:{relieve:Iu,relieve_:hc,volumen:It,sitios:Ru,espiritu:Dn,arte:Lo,cuadro:Ou,escena:c,rayo(_,b){return kr({clientX:_,clientY:b}),[Vo()?.d,ko()?.id,ko()?.tam]},mundo:mt,lista:()=>G,giro:A,camara:h,pintor:l,todos:P,despertar:rn}}}export{oE as montar};
