(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var lr=`attached`,os=1e3,ou=1001,tp=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,ee=1033,M=33776,N=33777,te=33778,ne=33779,P=35840,F=35841,re=35842,ie=35843,ae=36196,oe=37492,se=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,et=36494,tt=36495,nt=36283,rt=36284,it=36285,at=36286,ot=2300,st=2301,ct=2302,I=2303,lt=2400,ut=2401,dt=2402,L=2500,ft=3200,pt=`srgb`,R=`srgb-linear`,mt=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=35048,yt=`300 es`,bt=2e3;function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in St||(St[t]=!0,z(...e))}var Et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nn=1234567,rn=Math.PI/180,an=180/Math.PI;function on(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+`-`+tn[t&255]+tn[t>>8&255]+`-`+tn[t>>16&15|64]+tn[t>>24&255]+`-`+tn[n&63|128]+tn[n>>8&255]+`-`+tn[n>>16&255]+tn[n>>24&255]+tn[r&255]+tn[r>>8&255]+tn[r>>16&255]+tn[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function sn(e,t){return(e%t+t)%t}function cn(e,t,n){return(1-n)*e+n*t}function ln(e){return 2**Math.floor(Math.log2(e))}function un(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var pn={DEG2RAD:rn,RAD2DEG:an,generateUUID:on,clamp:V,euclideanModulo:sn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:cn,damp:function(e,t,n,r){return cn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(sn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(nn=e);let t=nn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*rn},radToDeg:function(e){return e*an},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ln,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:fn,denormalize:dn},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hn.copy(this).projectOnVector(e),this.sub(hn)}reflect(e){return this.sub(hn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hn=new U,gn=new mn,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_n.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_n.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_n=new W,vn=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yn=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bn=function(){let e={enabled:!0,workingColorSpace:R,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[R]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=xt(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(er(r[t].image)):e.push(er(r[t]))}else e=er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var tr=0,nr=new U,rr=class e extends en{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ou,i=ou,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=on(),this.name=``,this.source=new En(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case os:e.x-=Math.floor(e.x);break;case ou:e.x=e.x<0?0:1;break;case tp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case os:e.y-=Math.floor(e.y);break;case ou:e.y=e.y<0?0:1;break;case tp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rr.DEFAULT_IMAGE=null,rr.DEFAULT_MAPPING=300,rr.DEFAULT_ANISOTROPY=1;var ir=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ar=class extends en{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ir(0,0,e,t),this.scissorTest=!1,this.viewport=new ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ou,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cr=class extends or{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new sr(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},e=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ou,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},G=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),i=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fr,e,pr)}lookAt(e,t,n){let r=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),mr.crossVectors(n,gr),mr.lengthSq()===0&&(Math.abs(n.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),mr.crossVectors(n,gr)),mr.normalize(),hr.crossVectors(gr,mr),r[0]=mr.x,r[4]=hr.x,r[8]=gr.x,r[1]=mr.y,r[5]=hr.y,r[9]=gr.y,r[2]=mr.z,r[6]=hr.z,r[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),s=ur.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dr.copy(this);let c=1/a,l=1/o,u=1/s;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=l,dr.elements[5]*=l,dr.elements[6]*=l,dr.elements[8]*=u,dr.elements[9]*=u,dr.elements[10]*=u,t.setFromRotationMatrix(dr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new U,dr=new G,fr=new U(0,0,0),pr=new U(1,1,1),mr=new U,hr=new U,gr=new U,_r=new G,vr=new mn,yr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _r.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_r,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vr.setFromEuler(this),this.setFromQuaternion(vr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yr.DEFAULT_ORDER=`XYZ`;var br=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xr=0,Sr=new U,Cr=new mn,wr=new G,Tr=new U,Er=new U,ei=new U,ti=new mn,ni=new U(1,0,0),ri=new U(0,1,0),ii=new U(0,0,1),ai={type:`added`},oi={type:`removed`},si={type:`childadded`,child:null},ci={type:`childremoved`,child:null},li=!0,ui=!0,di=class e extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=on(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new yr,r=new mn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new W}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=li,this.matrixWorldAutoUpdate=ui,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ni,e)}rotateY(e){return this.rotateOnAxis(ri,e)}rotateZ(e){return this.rotateOnAxis(ii,e)}translateOnAxis(e,t){return Sr.copy(e).applyQuaternion(this.quaternion),this.position.add(Sr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ni,e)}translateY(e){return this.translateOnAxis(ri,e)}translateZ(e){return this.translateOnAxis(ii,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Er,Tr,this.up):wr.lookAt(Tr,Er,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(wr),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ei),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui=e}};di.DEFAULT_UP=new U(0,1,0);var fi=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=sn(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=hi[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return bn.workingToColorSpace(yi.copy(this),e),Math.round(V(yi.r*255,0,255))*65536+Math.round(V(yi.g*255,0,255))*256+Math.round(V(yi.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(yi.copy(this),t);let n=yi.r,r=yi.g,i=yi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=pt){bn.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,r=yi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i),gi.s===0&&(gi.h=_i.h),_i.s===0&&(_i.h=gi.h);let n=cn(gi.h,_i.h,t),r=cn(gi.s,_i.s,t),i=cn(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new K;K.NAMES=hi;var bi=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yr,this.environmentIntensity=1,this.environmentRotation=new yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new U,Si=new U,Ci=new U,wi=new U,Ti=new U,Ei=new U,ea=new U,ta=new U,na=new U,ra=new U,ia=new ir,aa=new ir,oa=new ir,sa=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xi.subVectors(e,t),r.cross(xi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xi.subVectors(r,t),Si.subVectors(n,t),Ci.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(Si),s=xi.dot(Ci),c=Si.dot(Si),l=Si.dot(Ci),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wi)!==null&&wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wi.x),s.addScaledVector(a,wi.y),s.addScaledVector(o,wi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ia.setScalar(0),aa.setScalar(0),oa.setScalar(0),ia.fromBufferAttribute(e,t),aa.fromBufferAttribute(e,n),oa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ia,i.x),a.addScaledVector(aa,i.y),a.addScaledVector(oa,i.z),a}static isFrontFacing(e,t,n,r){return xi.subVectors(n,t),Si.subVectors(e,t),xi.cross(Si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),xi.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ti.subVectors(r,n),Ei.subVectors(i,n),ta.subVectors(e,n);let s=Ti.dot(ta),c=Ei.dot(ta);if(s<=0&&c<=0)return t.copy(n);na.subVectors(e,r);let l=Ti.dot(na),u=Ei.dot(na);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ti,a);ra.subVectors(e,i);let f=Ti.dot(ra),p=Ei.dot(ra);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ei,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ea.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ea,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ti,a).addScaledVector(Ei,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ca=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ua.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ua.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ua.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ua):ua.fromBufferAttribute(r,t),ua.applyMatrix4(e.matrixWorld),this.expandByPoint(ua);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ua),ua.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(va),ya.subVectors(this.max,va),fa.subVectors(e.a,va),pa.subVectors(e.b,va),ma.subVectors(e.c,va),!Ca(Sa,fa,pa,ma,ya)))return!1;ha.subVectors(pa,fa),ga.subVectors(ma,pa),_a.subVectors(fa,ma);let t=[0,-ha.z,ha.y,0,-ga.z,ga.y,0,-_a.z,_a.y,ha.z,0,-ha.x,ga.z,0,-ga.x,_a.z,0,-_a.x,-ha.y,ha.x,0,-ga.y,ga.x,0,-_a.y,_a.x,0];return Ca(t,fa,pa,ma,ya)?(ba.crossVectors(ha,ga),t=[ba.x,ba.y,ba.z],Ca(t,fa,pa,ma,ya)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ua).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ua).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(la[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),la[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),la[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),la[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),la[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),la[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),la[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),la[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(la)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},la=[new U,new U,new U,new U,new U,new U,new U,new U],ua=new U,da=new ca,fa=new U,pa=new U,ma=new U,ha=new U,ga=new U,_a=new U,va=new U,ya=new U,ba=new U,xa=new U,Sa=[1,0,0,0,1,0,0,0,1];function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xa.fromArray(e,a);let o=i.x*Math.abs(xa.x)+i.y*Math.abs(xa.y)+i.z*Math.abs(xa.z),s=t.dot(xa),c=n.dot(xa),l=r.dot(xa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=new U,Ta=new H,Ea=0,eo=class extends en{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ea++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:un(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix4(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyNormalMatrix(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.transformDirection(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.round(e*t)}},to=class extends eo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},no=class extends eo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ro=class extends eo{constructor(e,t,n){super(new Float32Array(e),t,n)}},io=new ca,ao=new U,oo=new U,so=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?io.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ao,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(oo)),this.expandByPoint(ao.copy(e.center).sub(oo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},co=0,lo=new G,uo=new di,fo=new U,po=new ca,mo=new ca,ho=new U,go=new U,_o=new U,vo=class e extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=on(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?no:to)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lo.makeRotationFromQuaternion(e),this.applyMatrix4(lo),this}rotateX(e){return lo.makeRotationX(e),this.applyMatrix4(lo),this}rotateY(e){return lo.makeRotationY(e),this.applyMatrix4(lo),this}rotateZ(e){return lo.makeRotationZ(e),this.applyMatrix4(lo),this}translate(e,t,n){return lo.makeTranslation(e,t,n),this.applyMatrix4(lo),this}scale(e,t,n){return lo.makeScale(e,t,n),this.applyMatrix4(lo),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ro(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,po.min),_o.addVectors(this.boundingBox.max,po.max),this.boundingBox.expandByPoint(go),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(po.min),this.boundingBox.expandByPoint(po.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(po.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(po.min,mo.min),_o.addVectors(po.max,mo.max),po.expandByPoint(go),po.expandByPoint(_o)):(po.expandByPoint(mo.min),po.expandByPoint(mo.max))}po.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ho.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ho));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ho.fromBufferAttribute(a,t),o&&(fo.fromBufferAttribute(e,t),ho.add(fo)),r=Math.max(r,n.distanceToSquared(ho))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ho.fromBufferAttribute(e,t),ho.normalize(),e.setXYZ(t,ho.x,ho.y,ho.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eo(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=_t,this.updateRanges=[],this.version=0,this.uuid=on()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=on()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var xo=new U,So=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:un(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix4(e),this.setXYZ(t,xo.x,xo.y,xo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyNormalMatrix(e),this.setXYZ(t,xo.x,xo.y,xo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.transformDirection(e),this.setXYZ(t,xo.x,xo.y,xo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ct(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new eo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ct(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.round(e*t)}},Co=new U,wo=new U,To=new W,Eo=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Co.subVectors(n,t).cross(wo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Co),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||To.getNormalMatrix(e),r=this.coplanarPoint(Co).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},es=0,ts=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:es++}),this.uuid=on(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Eo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ns=new U,rs=new U,is=new U,as=new U,t=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rs.copy(e).add(t).multiplyScalar(.5),is.copy(t).sub(e).normalize(),as.copy(this.origin).sub(rs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(is),o=as.dot(this.direction),s=-as.dot(is),c=as.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(rs).addScaledVector(is,d),f}intersectSphere(e,t){if(e.radius<0)return null;ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),r=ns.dot(ns)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,P=T-N*D,F=E-te*D,re=O-N*A,ie=k-te*A,ae=j-N*M,oe=ee-te*M,se=ae*ie-oe*re,ce=P*oe-F*ae,le=re*F-ie*P;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=ne*(se*D+ce*A+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ss=class extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cs=new G,ls=new t,us=new so,ds=new U,fs=new U,ps=new U,ms=new U,hs=new U,gs=new U,_s=new U,vs=new H,ys=new H,bs=new H,xs=new ir,Ss=new ir,Cs=new U,ws=new U,Ts=class extends di{constructor(e=new vo,t=new ss){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Ss.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(xs.fromBufferAttribute(a[e],t),o?Ss.addScaledVector(xs,r):Ss.addScaledVector(xs.sub(n),r))}n.add(Ss)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),us.copy(n.boundingSphere),us.applyMatrix4(i),ls.copy(e.ray).recast(e.near),us.containsPoint(ls.origin)===!1&&(ls.intersectSphere(us,ds)===null||ls.origin.distanceToSquared(ds)>(e.far-e.near)**2)||(cs.copy(i).invert(),ls.copy(e.ray).applyMatrix4(cs),(n.boundingBox===null||ls.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Es(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Es(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Es(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Es(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Es(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,fs),e.getVertexAttribute(`position`,c,ps),e.getVertexAttribute(`position`,l,ms);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ws.copy(s),ws.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ws);return c<n.near||c>n.far?null:{distance:c,point:ws.clone(),object:e}}(e,t,n,r,fs,ps,ms,Cs);if(u){let t=new U;sa.getBarycoord(Cs,fs,ps,ms,t),i&&(e.getVertexAttribute(`uv`,s,vs),e.getVertexAttribute(`uv`,c,ys),e.getVertexAttribute(`uv`,l,bs),u.uv=new H().addScaledVector(vs,t.x).addScaledVector(ys,t.y).addScaledVector(bs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,vs),e.getVertexAttribute(`uv1`,c,ys),e.getVertexAttribute(`uv1`,l,bs),u.uv1=new H().addScaledVector(vs,t.x).addScaledVector(ys,t.y).addScaledVector(bs,t.z)),o&&(e.getVertexAttribute(`normal`,s,hs),e.getVertexAttribute(`normal`,c,gs),e.getVertexAttribute(`normal`,l,_s),u.normal=new U().addScaledVector(hs,t.x).addScaledVector(gs,t.y).addScaledVector(_s,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};sa.getNormal(fs,ps,ms,n.normal),u.face=n,u.barycoord=t}return u}var ec=new ir,tc=new ir,nc=new ir,rc=new ir,ic=new ir,ac=new U,oc=new so,sc=new G,cc=new t,lc=class extends Ts{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=lr,this.bindMatrix=new G,this.bindMatrixInverse=new G,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ca),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ac),this.boundingBox.expandByPoint(ac)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new so),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ac),this.boundingSphere.expandByPoint(ac)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(r),e.ray.intersectsSphere(oc)!==!1&&(sc.copy(r).invert(),cc.copy(e.ray).applyMatrix4(sc),this.boundingBox===null||cc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,cc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(ic.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ic),n.x=ic.x,n.y=ic.y,n.z=ic.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ir,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;tc.fromBufferAttribute(r.attributes.skinIndex,e),nc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ec.copy(t),t.set(0,0,0,0)):(ec.set(t.x,t.y,t.z,1),t.set(0,0,0)),ec.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=nc.getComponent(e);if(r!==0){let i=tc.getComponent(e);rc.copy(ec).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(rc,r)}}return t.isVector4&&(t.w=ec.w),t.applyMatrix4(this.bindMatrixInverse)}},uc=class extends di{constructor(){super(),this.isBone=!0,this.type=`Bone`}},dc=class extends rr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fc=new G,pc=new G,mc=class e{constructor(e=[],t=[]){this.uuid=on(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new G)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new G;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:pc;fc.multiplyMatrices(i,t[r]),fc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new dc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new uc),this.bones.push(i),this.boneInverses.push(new G().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},hc=class extends eo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gc=new G,_c=new G,vc=[],yc=new ca,bc=new G,xc=new Ts,Sc=new so,Cc=class extends Ts{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,bc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ca),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gc),yc.copy(e.boundingBox).applyMatrix4(gc),this.boundingBox.union(yc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new so),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gc),Sc.copy(e.boundingSphere).applyMatrix4(gc),this.boundingSphere.union(Sc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xc.geometry=this.geometry,xc.material=this.material,xc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(n),e.ray.intersectsSphere(Sc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,gc),_c.multiplyMatrices(n,gc),xc.matrixWorld=_c,xc.raycast(e,vc);for(let e=0,n=vc.length;e<n;e++){let n=vc[e];n.instanceId=i,n.object=this,t.push(n)}vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new dc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wc=new so,Tc=new H(.5,.5),Ec=new U,el=class{constructor(e=new Eo,t=new Eo,n=new Eo,r=new Eo,i=new Eo,a=new Eo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wc)}intersectsSprite(e){return wc.center.set(0,0,0),wc.radius=.7071067811865476+Tc.distanceTo(e.center),wc.applyMatrix4(e.matrixWorld),this.intersectsSphere(wc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ec.x=r.normal.x>0?e.max.x:e.min.x,Ec.y=r.normal.y>0?e.max.y:e.min.y,Ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tl=new G,nl=class e{constructor(){this.coordinateSystem=bt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new el),n[e].setFromProjectionMatrix(tl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new el),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rl=class extends ts{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},il=new U,al=new U,ol=new G,sl=new t,cl=new so,ll=new U,ul=new U,dl=class extends di{constructor(e=new vo,t=new rl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)il.fromBufferAttribute(t,e-1),al.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=il.distanceTo(al);e.setAttribute(`lineDistance`,new ro(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(r),cl.radius+=i,e.ray.intersectsSphere(cl)===!1)return;ol.copy(r).invert(),sl.copy(e.ray).applyMatrix4(ol);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=fl(this,e,sl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=fl(this,e,sl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=fl(this,e,sl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=fl(this,e,sl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(il.fromBufferAttribute(s,i),al.fromBufferAttribute(s,a),n.distanceSqToSegment(il,al,ll,ul)>r)return;ll.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ll);if(!(c<t.near||c>t.far))return{distance:c,point:ul.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var pl=new U,ml=new U,hl=class extends dl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)pl.fromBufferAttribute(t,e),ml.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+pl.distanceTo(ml);e.setAttribute(`lineDistance`,new ro(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},gl=class extends dl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},_l=class extends ts{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vl=new G,yl=new t,bl=new so,xl=new U,Sl=class extends di{constructor(e=new vo,t=new _l){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),bl.radius+=i,e.ray.intersectsSphere(bl)===!1)return;vl.copy(r).invert(),yl.copy(e.ray).applyMatrix4(vl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);xl.fromBufferAttribute(l,n),Cl(xl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)xl.fromBufferAttribute(l,a),Cl(xl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cl(e,t,n,r,i,a,o){let s=yl.distanceSqToPoint(e);if(s<n){let n=new U;yl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wl=class extends rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tl=class extends rr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},El=class extends rr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eu=class extends El{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tu=class extends rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nu=class e extends vo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ro(c,3)),this.setAttribute(`normal`,new ro(l,3)),this.setAttribute(`uv`,new ro(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ru=class e extends vo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},iu=class e extends vo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ro(p,3)),this.setAttribute(`normal`,new ro(m,3)),this.setAttribute(`uv`,new ro(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function au(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(su(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(su(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=au(e[n]);for(let e in r)t[e]=r[e]}return t}function su(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var lu={clone:au,merge:n},uu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fu=class extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uu,this.fragmentShader=du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=au(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new G().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pu=class extends fu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},mu=class extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hu=class extends mu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},gu=class extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_u=class extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function yu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function bu(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function xu(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var Su=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Cu=class extends Su{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lt,endingEnd:lt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ut:i=e,o=2*t-n;break;case dt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ut:a=e,s=2*n-t;break;case dt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wu=class extends Su{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Tu=class extends Su{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Eu=class extends Su{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=nd(n,t,g,y,r);i[p]=ed(x,o,_,b,m)}return i}};function ed(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function td(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function nd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ed(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=td(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vu(t,this.TimeBufferType),this.values=vu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vu(e.times,Array),values:vu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),yu(e.settings)&&(n.settings={inTangents:vu(e.settings.inTangents,Array),outTangents:vu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Eu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case st:t=this.InterpolantFactoryMethodLinear;break;case ct:t=this.InterpolantFactoryMethodSmooth;break;case I:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return st;case this.InterpolantFactoryMethodSmooth:return ct;case this.InterpolantFactoryMethodBezier:return I}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;yu(this.settings)&&(id(this.settings.inTangents,e),id(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;yu(this.settings)&&(ad(this.settings.inTangents,e),ad(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ct,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,yu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function id(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ad(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rd.prototype.ValueTypeName=``,rd.prototype.TimeBufferType=Float32Array,rd.prototype.ValueBufferType=Float32Array,rd.prototype.DefaultInterpolation=st;var od=class extends rd{constructor(e,t,n){super(e,t,n)}};od.prototype.ValueTypeName=`bool`,od.prototype.ValueBufferType=Array,od.prototype.DefaultInterpolation=ot,od.prototype.InterpolantFactoryMethodLinear=void 0,od.prototype.InterpolantFactoryMethodSmooth=void 0;var sd=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}};sd.prototype.ValueTypeName=`color`;var cd=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}};cd.prototype.ValueTypeName=`number`;var ld=class extends Su{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ud=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ld(this.times,this.values,this.getValueSize(),e)}};ud.prototype.ValueTypeName=`quaternion`,ud.prototype.InterpolantFactoryMethodSmooth=void 0;var dd=class extends rd{constructor(e,t,n){super(e,t,n)}};dd.prototype.ValueTypeName=`string`,dd.prototype.ValueBufferType=Array,dd.prototype.DefaultInterpolation=ot,dd.prototype.InterpolantFactoryMethodLinear=void 0,dd.prototype.InterpolantFactoryMethodSmooth=void 0;var fd=class extends rd{constructor(e,t,n,r){super(e,t,n,r)}};fd.prototype.ValueTypeName=`vector`;var pd=class{constructor(e=``,t=-1,n=[],r=L){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=on(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(md(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(rd.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=bu(o);o=xu(o,1,c),s=xu(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new cd(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function md(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return cd;case`vector`:case`vector2`:case`vector3`:case`vector4`:return fd;case`color`:return sd;case`quaternion`:return ud;case`bool`:case`boolean`:return od;case`string`:return dd}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),yu(e.settings)&&(n.settings={inTangents:vu(e.settings.inTangents,Float32Array),outTangents:vu(e.settings.outTangents,Float32Array)}),n}var hd={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(gd(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!gd(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function gd(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var _d=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},vd=class{constructor(e){this.manager=e===void 0?_d:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vd.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var yd={},bd=class extends Error{constructor(e,t){super(e),this.response=t}},xd=class extends vd{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=hd.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(yd[e]!==void 0){yd[e].push({onLoad:t,onProgress:n,onError:r});return}yd[e]=[],yd[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&z(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=yd[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new bd(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{hd.add(`file:${e}`,t);let n=yd[e];delete yd[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=yd[e];if(n===void 0)throw this.manager.itemError(e),t;delete yd[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Sd=new WeakMap,Cd=class extends vd{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=hd.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Sd.get(a);e===void 0&&(e=[],Sd.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xt(`img`);function s(){l(),t&&t(this);let n=Sd.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Sd.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),hd.remove(`image:${e}`);let n=Sd.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Sd.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),hd.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},wd=class extends vd{constructor(e){super(e)}load(e,t,n,r){let i=new rr,a=new Cd(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Td=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ed=new G,ef=new U,tf=new U,nf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new G,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new ir(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(ef),tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ed.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ed,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ed)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rf=new U,af=new mn,of=new U,sf=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=bt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rf,af,of),of.x===1&&of.y===1&&of.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rf,af,of.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(rf,af,of),of.x===1&&of.y===1&&of.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rf,af,of.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},cf=new U,lf=new H,uf=new H,df=class extends sf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=an*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return an*2*Math.atan(Math.tan(rn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cf.x,cf.y).multiplyScalar(-e/cf.z),cf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cf.x,cf.y).multiplyScalar(-e/cf.z)}getViewSize(e,t){return this.getViewBounds(e,lf,uf),t.subVectors(uf,lf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ff=class extends nf{constructor(){super(new df(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=an*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},pf=class extends Td{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ff}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},mf=class extends nf{constructor(){super(new df(90,1,.5,500)),this.isPointLightShadow=!0}},hf=class extends Td{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new mf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gf=class extends sf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_f=class extends nf{constructor(){super(new gf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vf=class extends Td{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new _f}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},yf=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},bf=class extends vo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},xf=new WeakMap,Sf=class extends vd{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&z(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&z(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=hd.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{xf.has(a)===!0?(r&&r(xf.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return hd.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),xf.set(s,t),hd.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});hd.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Cf=-90,wf=1,Tf=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new df(Cf,wf,e,t);r.layers=this.layers,this.add(r);let i=new df(Cf,wf,e,t);i.layers=this.layers,this.add(i);let a=new df(Cf,wf,e,t);a.layers=this.layers,this.add(a);let o=new df(Cf,wf,e,t);o.layers=this.layers,this.add(o);let s=new df(Cf,wf,e,t);s.layers=this.layers,this.add(s);let c=new df(Cf,wf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ef=class extends df{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ep=RegExp(`[\\[\\]\\.:\\/]`,`g`),r=`[^\\[\\]\\.:\\/]`,np=`((?:WC+[\\/:])*)`.replace(`WC`,r),rp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,r),ip=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,r),ap=RegExp(`^`+np+`([^\\[\\]:\\/]+)?`+rp+ip+`$`),op=[`material`,`materials`,`bones`,`map`],sp=[`__proto__`,`constructor`,`prototype`],cp=class{constructor(e,t,n){let r=n||lp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ep,``)}static parseTrackName(e){let t=ap.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);op.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(sp.includes(r)||sp.includes(n.objectIndex)||sp.includes(i)||sp.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function up(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ee:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case te:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case ie:return Math.max(e,16)*Math.max(t,8)/4;case P:case re:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}lp.Composite=cp,lp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lp.prototype.GetterByBindingType=[lp.prototype._getValue_direct,lp.prototype._getValue_array,lp.prototype._getValue_arrayElement,lp.prototype._getValue_toArray],lp.prototype.SetterByBindingTypeAndVersioning=[[lp.prototype._setValue_direct,lp.prototype._setValue_direct_setNeedsUpdate,lp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lp.prototype._setValue_array,lp.prototype._setValue_array_setNeedsUpdate,lp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lp.prototype._setValue_arrayElement,lp.prototype._setValue_arrayElement_setNeedsUpdate,lp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lp.prototype._setValue_fromArray,lp.prototype._setValue_fromArray_setNeedsUpdate,lp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function dp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var pp={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},mp=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nu(5,5,5),i=new fu({name:`CubemapFromEquirect`,uniforms:au(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ts(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Tf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},hp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tf(1,10,null),this._boxMesh=new Ts(new nu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=yp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gp(e,t,n){return new mp(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:R,depthBuffer:n})}function _p(e,t,n){return new fu({name:e,uniforms:t,vertexShader:pp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function vp(e){return _p(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function yp(e){return _p(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bp=256,xp=256,Sp=512,Cp=class{constructor(e){this._cubeMapGenerator=new hp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ln(6/i),16),bp),o=Math.min(2*a,xp),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=gp(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_p(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ln(n),xp),Sp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},wp={basic:{uniforms:n([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:pp.meshbasic_vert,fragmentShader:pp.meshbasic_frag},lambert:{uniforms:n([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:pp.meshlambert_vert,fragmentShader:pp.meshlambert_frag},phong:{uniforms:n([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pp.meshphong_vert,fragmentShader:pp.meshphong_frag},standard:{uniforms:n([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pp.meshphysical_vert,fragmentShader:pp.meshphysical_frag},toon:{uniforms:n([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new K(0)}}]),vertexShader:pp.meshtoon_vert,fragmentShader:pp.meshtoon_frag},matcap:{uniforms:n([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:pp.meshmatcap_vert,fragmentShader:pp.meshmatcap_frag},points:{uniforms:n([q.points,q.fog]),vertexShader:pp.points_vert,fragmentShader:pp.points_frag},dashed:{uniforms:n([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pp.linedashed_vert,fragmentShader:pp.linedashed_frag},depth:{uniforms:n([q.common,q.displacementmap]),vertexShader:pp.depth_vert,fragmentShader:pp.depth_frag},normal:{uniforms:n([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:pp.meshnormal_vert,fragmentShader:pp.meshnormal_frag},sprite:{uniforms:n([q.sprite,q.fog]),vertexShader:pp.sprite_vert,fragmentShader:pp.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pp.background_vert,fragmentShader:pp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:pp.backgroundCube_vert,fragmentShader:pp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pp.cube_vert,fragmentShader:pp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pp.equirect_vert,fragmentShader:pp.equirect_frag},distance:{uniforms:n([q.common,q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pp.distance_vert,fragmentShader:pp.distance_frag},shadow:{uniforms:n([q.lights,q.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:pp.shadow_vert,fragmentShader:pp.shadow_frag}};wp.physical={uniforms:n([wp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:pp.meshphysical_vert,fragmentShader:pp.meshphysical_frag};var Tp={r:0,b:0,g:0},Ep=new G,em=new W;em.set(-1,0,0,0,1,0,0,0,1);function tm(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Cp(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Tp,cu(e)),n.buffers.color.setClear(Tp.r,Tp.g,Tp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ts(new nu(1,1,1),new fu({name:`BackgroundCubeMaterial`,uniforms:au(wp.backgroundCube.uniforms),vertexShader:wp.backgroundCube.vertexShader,fragmentShader:wp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ep.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(em),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ts(new ru(2,2),new fu({name:`BackgroundMaterial`,uniforms:au(wp.background.uniforms),vertexShader:wp.background.vertexShader,fragmentShader:wp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function nm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function rm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function im(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function am(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Eo,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var om=256,sm=3,cm=20,lm=256,um=16,dm=3,fm=new U,pm=new K,mm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(pm));let h=new Tf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(om,ln(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?om:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gp(e,!1,!1),n=Math.log2(e)-sm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_p(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lm}u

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
	`),this._integrationMaterial=_p(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:um}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/um);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-dm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(lm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_p(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cm}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function hm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new mm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new mm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new mp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function gm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _m(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?no:to)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function vm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ym(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function bm(e,t,n){let r=new WeakMap,i=new ir;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new sr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function xm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Sm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Cm(e,t,n,r,i,a){let o=new or(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new vo;u.setAttribute(`position`,new ro([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ro([0,2,0,0,2,0],2));let d=new pu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ts(u,d),p=new gf(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new or(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new or(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new El(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Sm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var wm=new rr,Tm=new El(1,1),Em=new eu(1),eh=new sr,th=new e,nh=new wl,rh=[],ih=[],ah=new Float32Array(16),oh=new Float32Array(9),sh=new Float32Array(4);function ch(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=rh[i];if(a===void 0&&(a=new Float32Array(i),rh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function lh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function uh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function dh(e,t){let n=ih[t];n===void 0&&(n=new Int32Array(t),ih[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function fh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ph(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lh(n,t))return;e.uniform2fv(this.addr,t),uh(n,t)}}function mh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(lh(n,t))return;e.uniform3fv(this.addr,t),uh(n,t)}}function hh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lh(n,t))return;e.uniform4fv(this.addr,t),uh(n,t)}}function gh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),uh(n,t)}else{if(lh(n,r))return;sh.set(r),e.uniformMatrix2fv(this.addr,!1,sh),uh(n,r)}}function _h(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),uh(n,t)}else{if(lh(n,r))return;oh.set(r),e.uniformMatrix3fv(this.addr,!1,oh),uh(n,r)}}function vh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),uh(n,t)}else{if(lh(n,r))return;ah.set(r),e.uniformMatrix4fv(this.addr,!1,ah),uh(n,r)}}function yh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lh(n,t))return;e.uniform2iv(this.addr,t),uh(n,t)}}function xh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lh(n,t))return;e.uniform3iv(this.addr,t),uh(n,t)}}function Sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lh(n,t))return;e.uniform4iv(this.addr,t),uh(n,t)}}function Ch(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lh(n,t))return;e.uniform2uiv(this.addr,t),uh(n,t)}}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lh(n,t))return;e.uniform3uiv(this.addr,t),uh(n,t)}}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lh(n,t))return;e.uniform4uiv(this.addr,t),uh(n,t)}}function eg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function tg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?eg(Tm):wm,n.setTexture2D(t||a,i)}function ng(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||th,i)}function rg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?eg(Em):nh,n.setTextureCube(t||a,i)}function ig(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||eh,i)}function ag(e,t){e.uniform1fv(this.addr,t)}function og(e,t){let n=ch(t,this.size,2);e.uniform2fv(this.addr,n)}function sg(e,t){let n=ch(t,this.size,3);e.uniform3fv(this.addr,n)}function cg(e,t){let n=ch(t,this.size,4);e.uniform4fv(this.addr,n)}function lg(e,t){let n=ch(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ug(e,t){let n=ch(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function dg(e,t){let n=ch(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fg(e,t){e.uniform1iv(this.addr,t)}function pg(e,t){e.uniform2iv(this.addr,t)}function mg(e,t){e.uniform3iv(this.addr,t)}function hg(e,t){e.uniform4iv(this.addr,t)}function gg(e,t){e.uniform1uiv(this.addr,t)}function _g(e,t){e.uniform2uiv(this.addr,t)}function vg(e,t){e.uniform3uiv(this.addr,t)}function yg(e,t){e.uniform4uiv(this.addr,t)}function bg(e,t,n){let r=this.cache,i=t.length,a=dh(n,i),o;lh(r,a)||(e.uniform1iv(this.addr,a),uh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?eg(Tm):wm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function xg(e,t,n){let r=this.cache,i=t.length,a=dh(n,i);lh(r,a)||(e.uniform1iv(this.addr,a),uh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||th,a[e])}function Sg(e,t,n){let r=this.cache,i=t.length,a=dh(n,i),o;lh(r,a)||(e.uniform1iv(this.addr,a),uh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?eg(Em):nh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Cg(e,t,n){let r=this.cache,i=t.length,a=dh(n,i);lh(r,a)||(e.uniform1iv(this.addr,a),uh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||eh,a[e])}var wg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return fh;case 35664:return ph;case 35665:return mh;case 35666:return hh;case 35674:return gh;case 35675:return _h;case 35676:return vh;case 5124:case 35670:return yh;case 35667:case 35671:return bh;case 35668:case 35672:return xh;case 35669:case 35673:return Sh;case 5125:return Ch;case 36294:return wh;case 36295:return Th;case 36296:return Eh;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ig}}(t.type)}},Tg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ag;case 35664:return og;case 35665:return sg;case 35666:return cg;case 35674:return lg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return hg;case 5125:return gg;case 36294:return _g;case 36295:return vg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return Cg}}(t.type)}},Eg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},e_=/(\w+)(\])?(\[|\.)?/g;function t_(e,t){e.seq.push(t),e.map[t.id]=t}function n_(e,t,n){let r=e.name,i=r.length;for(e_.lastIndex=0;;){let a=e_.exec(r),o=e_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){t_(n,l===void 0?new wg(s,e,t):new Tg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Eg(s),t_(n,e)),n=e}}}var r_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);n_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function i_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var a_=37297,o_=0,s_=new W;function c_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var l_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},u_=new U;function d_(e){return e!==``}function f_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function p_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m_=/^[ \t]*#include +<([\w\d./]+)>/gm;function h_(e){return e.replace(m_,g_)}function g_(e,t){let n=pp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return h_(n)}var __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v_(e){return e.replace(__,y_)}function y_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function b_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var x_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},S_={302:`ENVMAP_MODE_REFRACTION`},C_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function w_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return x_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:S_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:C_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(d_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(d_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(d_).join(`
`)).length>0&&(g+=`
`)):(h=[b_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(d_).join(`
`),g=[b_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:pp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=l_[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,pp.colorspace_pars_fragment,function(e,t){let n=function(e){bn._getMatrix(s_,bn.workingColorSpace,e);let t=`mat3( ${s_.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bn.getLuminanceCoefficients(u_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${u_.x.toFixed(4)}, ${u_.y.toFixed(4)}, ${u_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(d_).join(`
`)),o=h_(o),o=f_(o,n),o=p_(o,n),s=h_(s),s=f_(s,n),s=p_(s,n),o=v_(o),s=v_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=i_(i,i.VERTEX_SHADER,v),x=i_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=c_(i,b,`vertex`),n=c_(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new r_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,a_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=o_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var T_=0,E_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new e1(e),t.set(e,n)),n}},e1=class{constructor(e){this.id=T_++,this.code=e,this.usedTimes=0}};function t1(e,t,n,r,i,a){let o=new br,s=new E_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=wp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,P=!!x,F=P&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,I=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,L={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:P,envMapMode:P&&x.mapping,envMapPMREM:F,envMapMaxLod:F?dt.length-1:null,envMapSize:F?dt[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:I,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return L.vertexUv1s=c.has(1),L.vertexUv2s=c.has(2),L.vertexUv3s=c.has(3),c.clear(),L},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=wp[t];n=lu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new w_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function n1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function r1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function i1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function a1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||r1),r.length>1&&r.sort(t||i1),i.length>1&&i.sort(t||i1)}}}function o1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new a1,e.set(t,[i])):n>=r.length?(i=new a1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function s1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var c1=0;function l1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function u1(e){let t=new s1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new G,o=new G;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(l1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=c1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function d1(e){let t=new u1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function f1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new d1(e),t.set(n,[a])):r>=i.length?(a=new d1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var p1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m1=`uniform sampler2D shadow_pass;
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
}`,h1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],g1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],_1=new G,v1=new U,y1=new U;function b1(e,t,n){let r=new el,a=new H,o=new H,c=new ir,l=new gu,u=new _u,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new fu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:p1,fragmentShader:m1}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new vo;y.setAttribute(`position`,new eo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ts(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new or(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new El(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new mp(a.x),p.map.depthTexture=new eu(a.x,h)):(p.map=new or(a.x,a.y),p.map.depthTexture=new El(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),v1.setFromMatrixPosition(d.matrixWorld),e.position.copy(v1),y1.copy(e.position),y1.add(h1[t]),e.up.copy(g1[t]),e.lookAt(y1),e.updateMatrixWorld(),n.makeTranslation(-v1.x,-v1.y,-v1.z),_1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(_1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new or(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function x1(e,t){let n=new function(){let t=!1,n=new ir,r=null,i=new ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),P=new ir().fromArray(te),F=new ir().fromArray(ne);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,P.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function S1(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new H,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):xt(`canvas`)}function w(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mt:bn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function N(e){ne(e.target)}function te(e){P(e.target)}function ne(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function P(t){t.removeEventListener(`dispose`,te),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let re=0;function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ue(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=be(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=k(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=j(i,h),C;if(le(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=A(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let oe={[os]:e.REPEAT,[ou]:e.CLAMP_TO_EDGE,[tp]:e.MIRRORED_REPEAT},se={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),ee(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ue(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=be(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=k(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);le(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=j(i,r);if(i.isDepthTexture)m=A(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=up(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=up(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=xe(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=xe(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function pe(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=k(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ve(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);ye(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ae(i.depthTexture,0):ie(i.depthTexture,0);let l=s.__webglTexture,u=ve(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ye(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(u.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=re;return e>=u.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),re+=1,e},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(e){re=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ae,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,te),ee(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&ye(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),me(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),le(l,o),pe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?P(t):ne(t))}b.clear(),_.clear()}}function C1(e,t){return{convert:function(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T1=`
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

}`,E1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fu({vertexShader:w1,fragmentShader:T1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ts(new ru(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},e0=class extends en{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new E1,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new H,k=null,A=null,j=new df;j.viewport=new ir;let ee=new df;ee.viewport=new ir;let M=[j,ee],N=new Ef,te=null,ne=null;function P(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}te=null,ne=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new or(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new El(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new or(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(te!==N.near||ne!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,ne=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ie(N,i);for(let e=0;e<a.length;e++)ie(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=an*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ae=null,oe=new dp;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new df,o.layers.enable(n),o.viewport=new ir,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},t0=new G,n0=new W;n0.set(-1,0,0,0,1,0,0,0,1);function r0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(t0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(n0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function i0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var a0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),o0=null,s0=class{constructor(e={}){let{canvas:t=function(){let e=xt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([ee,j,k]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,N=null,te=[],ne=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=pt;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new ir,me=new ir,he=null,ge=new K(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new ir(0,0,ve,ye),we=new ir(0,0,ve,ye),Te=!1,Ee=new el,et=new nl,tt=!1,nt=!1,rt=new G,it=new U,at=new ir,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let I=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,L,ft,R,mt,ht,gt,_t,vt,yt,St,wt,Tt,Et,en,tn,nn,rn,an,on,V,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),I===null){let t=`webgl2`;if((I=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),B(`WebGLRenderer: `+e.message),e}function cn(){ut=new gm(I),ut.init(),on=new C1(I,ut),dt=new im(I,ut,e,on),L=new x1(I,ut),dt.reversedDepthBuffer&&g&&L.buffers.depth.setReversed(!0),ae=I.createFramebuffer(),oe=I.createFramebuffer(),se=I.createFramebuffer(),ft=new ym(I),R=new n1,mt=new S1(I,ut,L,R,dt,on,ft),ht=new hm(F),gt=new fp(I),V=new nm(I,gt),_t=new _m(I,gt,ft,V),vt=new xm(I,_t,gt,V,ft),nn=new bm(I,dt,mt),Et=new am(R),yt=new t1(F,ht,ut,dt,V,Et),St=new r0(F,R),wt=new o1,Tt=new f1(ut),tn=new tm(F,ht,L,vt,S,c),en=new b1(F,vt,dt),sn=new i0(I,ft,dt,L),rn=new rm(I,ut,ft),an=new vm(I,ut,ft),ft.programs=yt.programs,F.capabilities=dt,F.extensions=ut,F.properties=R,F.renderLists=wt,F.shadowMap=en,F.state=L,F.info=ft}C!==1009&&(P=new Cm(C,t.width,t.height,o,r,i));let ln=new e0(F,I);function un(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),re=!0}function dn(){Ct(`WebGLRenderer: Context Restored.`),re=!1;let e=ft.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;cn(),ft.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function fn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),R.remove(e)}(t)}function H(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),tt===!0&&Et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.xr=ln,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){ln.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),L.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),L.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){L.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor(...arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=w.has(t)}if(e){let e=ue.texture.type,t=T.has(e),n=tn.getClearColor(),r=tn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferuiv(I.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,I.clearBufferiv(I.COLOR,0,D))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),P!==null&&P.dispose(),tn.dispose(),wt.dispose(),Tt.dispose(),mt.dispose(),R.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),V.dispose(),sn.dispose(),yt.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,hn),ln.removeEventListener(`sessionend`,gn),W.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ot),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ue===null?F.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:bn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ht.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(g=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=R.get(r),x=N.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;Et.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Et.numPlanes||b.numIntersection!==Et.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Cn(N.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):wn(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=b.uniforms;if(L.useProgram(w.program)&&(D=E=T=!0),r.id!==de&&(de=r.id,E=!0),T||fe!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(I,`projectionMatrix`,e.projectionMatrix),k.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(I,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&k.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(I,`sunShadowMap`,x.state.sunShadowMap,mt),x.state.directionalShadowMap.length>0&&k.setValue(I,`directionalShadowMap`,x.state.directionalShadowMap,mt),x.state.spotShadowMap.length>0&&k.setValue(I,`spotShadowMap`,x.state.spotShadowMap,mt),x.state.pointShadowMap.length>0&&k.setValue(I,`pointShadowMap`,x.state.pointShadowMap,mt)),i.isSkinnedMesh){k.setOptional(I,i,`bindMatrix`),k.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(I,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(k.setOptional(I,i,`batchingTexture`),k.setValue(I,`batchingTexture`,i._matricesTexture,mt),k.setOptional(I,i,`batchingIdTexture`),k.setValue(I,`batchingIdTexture`,i._indirectTexture,mt),k.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(I,`batchingColorTexture`,i._colorsTexture,mt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&nn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(o0===null&&(o0=new dc(a0,16,16,A,_),o0.name=`DFG_LUT`,o0.minFilter=s,o0.magFilter=s,o0.wrapS=ou,o0.wrapT=ou,o0.generateMipmaps=!1,o0.needsUpdate=!0),o0)),E){if(k.setValue(I,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,D),a&&r.fog===!0&&St.refreshFogUniforms(j,a),St.refreshMaterialUniforms(j,r,be,ye,N.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}r_.upload(I,Tn(b),j,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(r_.upload(I,Tn(b),j,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(I,`center`,i.center),k.setValue(I,`modelViewMatrix`,i.modelViewMatrix),k.setValue(I,`normalMatrix`,i.normalMatrix),k.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,w),sn.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=_t.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;V.setup(i,r,c,n,l);let g,v=rn;if(l!==null&&(g=gt.get(l),(v=an).setIndex(g)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ct()),v.setMode(I.LINES)):v.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ct()),i.isLineSegments?v.setMode(I.LINES):i.isLineLoop?v.setMode(I.LINE_LOOP):v.setMode(I.LINE_STRIP)}else i.isPoints?v.setMode(I.POINTS):i.isSprite&&v.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?gt.get(l).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),N=Tt.get(n),N.init(t),ne.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),ie!==null&&ie.updateLights(N.state.lightsArray),nt=this.localClippingEnabled,(tt=Et.init(this.clippingPlanes,nt))===!0&&Et.setGlobalState(this.clippingPlanes,t),ie!==null&&en.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];H(o,n,t,e),r.add(o)}else H(i,n,t,e),r.add(i)}}),N=ne.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){W.stop()}function gn(){W.start()}let W=new dp;function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=vt.update(e),a=e.material;a.visible&&M.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,at.z,s,t)}}else a.visible&&M.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),tt===!0&&Et.setGlobalState(F.clippingPlanes,n),r&&L.viewport(pe.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new or(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=N.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(ge),(_e=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),st&&tn.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),tt===!0&&Et.setGlobalState(F.clippingPlanes,r),xn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,d),F.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),F.toneMapping=f}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=ot);let r=R.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=yt.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,F),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Et.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=r_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}W.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&W.setContext(self),this.setAnimationLoop=function(e){mn=e,ln.setAnimationLoop(e),e===null?W.stop():W.start()},ln.addEventListener(`sessionstart`,hn),ln.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=P!==null&&(ue===null||n)&&P.begin(F,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ue),N=Tt.get(e,ne.length),N.init(t),N.state.textureUnits=mt.getTextureUnits(),ne.push(N),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,bt,t.reversedDepth),nt=this.localClippingEnabled,tt=Et.init(this.clippingPlanes,nt),M=wt.get(e,te.length),M.init(),te.push(M),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,F.sortObjects)}_n(e,t,0,F.sortObjects),M.finish(),ie!==null&&ie.updateLights(N.state.lightsArray),F.sortObjects===!0&&M.sort(xe,Se),(st=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&tn.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Et.beginShadows();let i=N.state.shadowsArray;if(en.render(i,e,t),tt===!0&&Et.endShadows(),(r&&P.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);st&&tn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(M,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),st&&tn.render(e),vn(M,e,t)}ue!==null&&le===0&&(mt.updateMultisampleRenderTarget(ue),mt.updateRenderTargetMipmap(ue)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),V.resetDefaultState(),de=-1,fe=null,ne.pop(),ne.length>0?(N=ne[ne.length-1],mt.setTextureUnits(N.state.textureUnits),tt===!0&&Et.setGlobalState(F.clippingPlanes,N.state.camera)):N=null,te.pop(),M=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()},this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,L.viewport(pe),L.scissor(me),L.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ae),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(pe),L.scissor(me),L.setScissorTest(he),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=R.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}de=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,on.convert(c),on.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=er(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,on.convert(u),on.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=on.convert(t.format),_=on.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,oe),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,L.reset(),V.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}},c0=Math.PI*2,l0=Math.PI/180,J=(e,t,n)=>e<t?t:e>n?n:e,u0=e=>e<0?0:e>1?1:e,d0=(e,t,n)=>e+(t-e)*n,f0=(e,t,n)=>{let r=u0((n-e)/(t-e));return r*r*(3-2*r)},p0=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),m0=(e,t)=>(e%t+t)%t,h0=(e,t,n)=>{let r=(t-e)%n;return r>n/2&&(r-=n),r<-n/2&&(r+=n),r},g0=e=>e<0?-1:1,_0=class{a;constructor(e){this.a=e*0x9e3779b1>>>0,this.next()}next(){let e=this.a+=0x6d2b79f5;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}pick(e){return e[Math.min(e.length-1,Math.floor(this.next()*e.length))]}chance(e){return this.next()<e}gauss(){let e=0;for(;e===0;)e=this.next();return Math.sqrt(-2*Math.log(e))*Math.cos(c0*this.next())}},v0=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},y0=()=>({x:0,y:0,z:0,tx:0,ty:0,tz:1,rx:1,ry:0,rz:0,ux:0,uy:1,uz:0,kappa:0,kv:0,half:5}),b0=e=>{let t=1-e;return[t*t*t/6,(3*e*e*e-6*e*e+4)/6,(-3*e*e*e+3*e*e+3*e+1)/6,e*e*e/6]},x0=class e{closed;n;ds;length;px;py;pz;tx;ty;tz;rx;ry;rz;ux;uy;uz;kappa;kv;half;cp;cpCount;static fromCourse(t){return new e({points:t.points,width:t.road.width,maxBank:t.road.maxBank,start:t.start,closed:!0})}constructor(e){let t=e.points,n=t.length;this.cpCount=n,this.closed=e.closed;let r=e.closed,i=(r?n:n-1)*64,a=new Float64Array(i+1),o=new Float64Array(i+1),s=new Float64Array(i+1),c=new Float64Array(i+1),l=new Float64Array(i+1),u=new Float64Array(i+1),d=e.start;for(let f=0;f<=i;f++){let i=d+f/64,p=Math.floor(i),m=b0(i-p),h=0,g=0,_=0,v=0;for(let i=0;i<4;i++){let a=t[r?m0(p-1+i,n):J(p-1+i,0,n-1)];h+=a[0]*m[i],_+=a[1]*m[i],g+=a[2]*m[i],v+=(a[3]??e.width)*m[i]}a[f]=h,o[f]=g,s[f]=_,c[f]=v,l[f]=i,f>0&&(u[f]=u[f-1]+Math.hypot(h-a[f-1],g-o[f-1],_-s[f-1]))}let f=u[i],p=Math.round(f)+ +!r;this.n=p,this.length=f,this.ds=f/(r?p:p-1);let m=()=>new Float32Array(p);this.px=m(),this.py=m(),this.pz=m(),this.tx=m(),this.ty=m(),this.tz=m(),this.rx=m(),this.ry=m(),this.rz=m(),this.ux=m(),this.uy=m(),this.uz=m(),this.kappa=m(),this.kv=m(),this.half=m(),this.cp=m();let h=0;for(let e=0;e<p;e++){let t=e*this.ds;for(;h<i-1&&u[h+1]<t;)h++;let n=(t-u[h])/Math.max(1e-9,u[h+1]-u[h]);this.px[e]=d0(a[h],a[h+1],n),this.py[e]=d0(o[h],o[h+1],n),this.pz[e]=d0(s[h],s[h+1],n),this.half[e]=d0(c[h],c[h+1],n)/2,this.cp[e]=d0(l[h],l[h+1],n)}let g=r?e=>m0(e,p):e=>J(e,0,p-1);S0(this.px,3,2,g),S0(this.pz,3,2,g),S0(this.py,8,3,g);let _=(e,t)=>e[g(t)];for(let e=0;e<p;e++){let t=_(this.px,e+1)-_(this.px,e-1),n=_(this.py,e+1)-_(this.py,e-1),r=_(this.pz,e+1)-_(this.pz,e-1),i=Math.hypot(t,n,r);this.tx[e]=t/i,this.ty[e]=n/i,this.tz[e]=r/i}for(let e=0;e<p;e++){let t=this.tx[e],n=this.tz[e],r=Math.hypot(t,n),i=-n/r,a=t/r,o=(_(this.tx,e+1)-_(this.tx,e-1))/(2*this.ds),s=(_(this.tz,e+1)-_(this.tz,e-1))/(2*this.ds);this.kappa[e]=o*i+s*a,this.kv[e]=(_(this.ty,e+1)-_(this.ty,e-1))/(2*this.ds)}S0(this.kappa,6,2,g),S0(this.kv,6,2,g);for(let t=0;t<p;t++){let n=this.tx[t],r=this.ty[t],i=this.tz[t],a=Math.hypot(n,i),o=-i/a,s=n/a,c=J(this.kappa[t]*5.2,-e.maxBank,e.maxBank),l=Math.cos(c),u=Math.sin(c),d=0*i-s*r,f=s*n-o*i,p=o*r-0*n;this.rx[t]=o*l-d*u,this.ry[t]=-f*u,this.rz[t]=s*l-p*u,this.ux[t]=d*l+o*u,this.uy[t]=f*l,this.uz[t]=p*l+s*u}}cpToS(e){let t=this.cpCount,n=e;for(;n<this.cp[0];)n+=t;for(;n>=this.cp[0]+t;)n-=t;let r=0,i=this.n-1;for(;r<i;){let e=r+i>>1;this.cp[e]<n?r=e+1:i=e}return r*this.ds}sample(e,t){let n=this.n,r=this.closed?m0(e/this.ds,n):J(e/this.ds,0,n-1.0001),i=Math.floor(r)%n,a=(i+1)%n,o=r-Math.floor(r),s=e=>e[i]+(e[a]-e[i])*o;return t.x=s(this.px),t.y=s(this.py),t.z=s(this.pz),t.tx=s(this.tx),t.ty=s(this.ty),t.tz=s(this.tz),t.rx=s(this.rx),t.ry=s(this.ry),t.rz=s(this.rz),t.ux=s(this.ux),t.uy=s(this.uy),t.uz=s(this.uz),t.kappa=s(this.kappa),t.kv=s(this.kv),t.half=s(this.half),t}kappaAt(e){let t=m0(e/this.ds,this.n),n=Math.floor(t)%this.n,r=(n+1)%this.n;return d0(this.kappa[n],this.kappa[r],t-Math.floor(t))}halfAt(e){let t=m0(e/this.ds,this.n),n=Math.floor(t)%this.n,r=(n+1)%this.n;return d0(this.half[n],this.half[r],t-Math.floor(t))}project(e,t,n,r){let i=n;for(let n=0;n<4;n++){let n=m0(i/this.ds,this.n),a=Math.floor(n)%this.n,o=(a+1)%this.n,s=n-Math.floor(n),c=d0(this.px[a],this.px[o],s),l=d0(this.pz[a],this.pz[o],s),u=d0(this.tx[a],this.tx[o],s),d=d0(this.tz[a],this.tz[o],s),f=Math.hypot(u,d),p=e-c,m=t-l,h=(p*u+m*d)/f,g=(p*-d+m*u)/f,_=d0(this.kappa[a],this.kappa[o],s);if(i+=h/Math.max(.3,1-_*g),r.t=g,Math.abs(h)<.002)break}return r.s=m0(i,this.length),r}nearest(e,t,n){let r=0,i=1/0;for(let a=0;a<this.n;a+=3){let o=this.px[a]-e,s=this.pz[a]-t,c=n===void 0?0:(this.py[a]-n)*3,l=o*o+s*s+c*c;l<i&&(i=l,r=a)}return r*this.ds}position(e,t,n,r,i=y0()){let a=this.sample(e,i);return r.x=a.x+a.rx*t+a.ux*n,r.y=a.y+a.ry*t+a.uy*n,r.z=a.z+a.rz*t+a.uz*n,r}};function S0(e,t,n,r){let i=e.length,a=new Float32Array(i),o=[],s=0;for(let e=-t;e<=t;e++){let n=Math.exp(-2*e*e/(t*t));o.push(n),s+=n}for(let c=0;c<n;c++){for(let n=0;n<i;n++){let i=0;for(let a=-t;a<=t;a++)i+=e[r(n+a)]*o[a+t];a[n]=i/s}e.set(a)}}function C0(e,t,n){let r=e.cpToS(t),i=e.cpToS(n),a=i-r;return a<=0&&(a+=e.length),{from:r,to:i,len:a}}function w0(e,t,n,r=0){return m0(n-t.from+r,e.length)<=t.len+r*2}function T0(e,t,n,r){let i=m0(n-t.from,e.length);return i>e.length-r&&(i-=e.length),f0(-r,0,i)*(1-f0(t.len,t.len+r,i))}var E0=[{id:`easy`,name:`やさしい`,title:`若葉マーク`,description:`ブレーキは早め、譲り合いの精神。初めての首都高に。`,grip:.6,power:.88,mistakes:1.6,reaction:.75,band:.16,aggression:.3},{id:`normal`,name:`ふつう`,title:`通勤快速`,description:`毎晩ここを走って帰る人たち。ミスをすれば抜かれる。`,grip:.79,power:.96,mistakes:.8,reaction:.45,band:.07,aggression:.6},{id:`hard`,name:`むずかしい`,title:`走り屋`,description:`ラインもブレーキも正確。立ち上がり勝負になる。`,grip:.9,power:1,mistakes:.3,reaction:.25,band:.03,aggression:.85},{id:`extreme`,name:`鬼`,title:`零号の主`,description:`64馬力の限界を知り尽くした相手。手加減なし。`,grip:.985,power:1.02,mistakes:.05,reaction:.12,band:0,aggression:1}],ev=class{car;line;diff;speed;rng;shift=0;shiftTarget=0;side=0;sideHold=0;slack=0;slackT=0;nextMistake;tp=y0();skill;pace=1;constructor(e,t,n,r,i=1){this.car=e,this.line=t,this.diff=n,this.skill=i,this.rng=new _0(r*977+3),this.speed=t.speedProfile(e.spec,n.grip*i,n.power),e.powerScale=n.power*(.985+.03*this.rng.next()),this.nextMistake=this.rng.range(8,40),e.assist={auto:!0,tcs:!0,abs:!0,stability:.75}}update(e,t,n,r,i){let a=this.car,o=Math.max(4,a.vx),s=this.line,c=0,l=1,u=null,d=1e9;this.sideHold=Math.max(0,this.sideHold-e);let f=10+o*.75;for(let e of n){let t=h0(a.s,e.s,i);t>0&&t<f&&t<d&&(d=t,u=e)}if(u){let e=o-u.vx,t=s.offset(a.s+d),n=this.half(a.s+d)-.95,r=Math.abs(u.t-(t+this.shift));if(r<2&&(e>-.8||d<9)){if(this.sideHold<=0){let e=s.curvature(a.s+d+25),t=n-u.t,r=u.t+n;this.side=t+e*60>r-e*60?1:-1,this.sideHold=1.2}let i=J(u.t+this.side*1.95,-n,n);Math.abs(i-u.t)>1.65?c=i-t:l=Math.min(l,J((u.vx+(d-6.5)*.45)/o,.55,1)),d<7&&r<1.55&&e>0&&(l=Math.min(l,J((u.vx-.5)/o,.5,1)))}}for(let e of n){let t=h0(a.s,e.s,i);if(Math.abs(t)>4.6)continue;let n=e.t-a.t;Math.abs(n)<2.3&&(c+=-Math.sign(n||1)*(2.3-Math.abs(n))*1.4)}let p=this.half(a.s)-.95,m=s.offset(a.s);this.shiftTarget=J(m+c,-p,p)-m,this.shift+=J(this.shiftTarget-this.shift,-3.6*e,3.6*e),c||(this.shift=p0(this.shift,0,.35,e)),this.nextMistake-=e,this.nextMistake<0&&(this.slack=this.rng.range(.6,1),this.slackT=this.rng.range(.5,1.2),this.nextMistake=this.rng.range(20,70)/Math.max(.05,this.diff.mistakes)),this.slackT>0&&(this.slackT-=e,l*=1-.13*this.slack);let h=this.diff.band,g=J(r/90,-1,1);this.pace=p0(this.pace,1-h*Math.max(0,g)+h*.35*Math.max(0,-g),.5,e);let _=4.2+o*.4,v=a.s+_,y=this.half(v)-.9,b=J(s.offset(v)+this.shift,-y,y),x=this.track.sample(v,this.tp),S=x.x+x.rx*b-a.x,C=x.z+x.rz*b-a.z,w=S*a.fx+C*a.fz,T=S*-a.fz+C*a.fx,E=w*w+T*T,D=2*T/Math.max(1,E),O=a.spec.body.wheelbase,k=1+.0021*o*o,A=Math.atan(O*D*k);A+=a.vy/o*.55-(a.r-o*D)*.055,t.direct=!0,t.steer=J(A,-.5,.5);let j=s.sampleArray(this.speed,a.s+o*.1)*this.pace*l,ee=Math.abs(a.t-m),M=Math.abs(s.curvature(a.s+o*.5));ee>1.2&&(j*=1-J((ee-1.2)*M*2.4,0,.16));let N=j-o,te=Math.max(a.slip[0],a.slip[1]);N>0?(t.throttle=J(.35+N*.55,0,1)*(1-.5*f0(1.15,1.9,te)),t.brake=0):N>-.7?(t.throttle=J(.35+N*.5,0,1),t.brake=0):(t.throttle=0,t.brake=J((-N-.7)*.32,0,1)),t.handbrake=0}get track(){return this.car.track}half(e){return this.car.track.halfAt(e)}},tv={quality:`auto`,motionBlur:!0,cameraShake:!0,transmission:`auto`,assist:!0,master:.8,engine:.8,effects:.8,music:.5,fps60:!0,car:``,colors:{},course:``,difficulty:`normal`,rivals:5,laps:0,view:0},nv=`initial-k/v1`,rv=(()=>{try{let e=JSON.parse(localStorage.getItem(nv)??`null`);if(e&&e.v===1)return{v:1,settings:e.settings??{},laps:e.laps??{},wins:e.wins??{}}}catch{}return{v:1,settings:{},laps:{},wins:{}}})(),iv=()=>{try{localStorage.setItem(nv,JSON.stringify(rv))}catch{}},Y={...tv,...rv.settings,colors:{...rv.settings.colors??{}}};function av(e){Object.assign(Y,e),rv.settings={...Y},iv()}var ov={best(e,t){return rv.laps[`${e}/${t}`]},bestOfCourse(e){let t;for(let[n,r]of Object.entries(rv.laps)){let[i,a]=n.split(`/`);i===e&&(!t||r.time<t.time)&&(t={...r,car:a})}return t},submit(e,t,n){let r=`${e}/${t}`,i=rv.laps[r];return i&&i.time<=n?!1:(rv.laps[r]={time:n,date:new Date().toISOString().slice(0,10)},iv(),!0)},win(e,t){let n=`${e}/${t}`;rv.wins[n]=(rv.wins[n]??0)+1,iv()},wins(e,t){return rv.wins[`${e}/${t}`]??0}},sv=(e,t=3)=>{if(e==null||!Number.isFinite(e))return`-:--.---`.slice(0,5+t);let n=Math.floor(e/60),r=e-n*60,i=10**t;return`${n}:${(Math.floor(r*i+1e-6)/i).toFixed(t).padStart(3+t,`0`)}`},cv={c:0,d:2,e:4,f:5,g:7,a:9,b:11},lv=e=>{let t=/^([a-g])([#b]?)(-?\d)$/.exec(e);if(!t)throw Error(`音名が読めません: ${e}`);return 12*(Number(t[3])+1)+cv[t[1]]+(t[2]===`#`?1:t[2]===`b`?-1:0)};function uv(e,t,n=.85,r=.92,i=0){let a=[],o=e;for(let e of t.split(/\s+/)){if(!e||e===`|`)continue;let[t,s]=e.split(`/`),c=Number(s??2),l=t.replace(/[!~]/g,``);l!==`.`&&a.push({at:o,n:lv(l)+i,len:c*r,v:t.includes(`!`)?Math.min(1,n*1.2):t.includes(`~`)?n*.7:n}),o+=c}return a}function X(e,t,n,r=60,i=1){let a=[],o=n.replace(/\s/g,``),s=o.length/16;for(let n=0;n<t;n+=s)[...o].forEach((t,o)=>{t!==`.`&&a.push({at:(e+n)*16+o,n:r,len:i,v:t===`X`?1:t===`x`?.78:.45})});return a}function dv(e,t,n,r,i=.7){let a=[];return t.forEach((t,o)=>{let s=t.split(` `).map(lv);if(n)[...n].forEach((t,n)=>{if(t!==`.`)for(let c of s)a.push({at:(e+o)*16+n,n:c,len:t===`X`?r*1.6:r,v:t===`o`?i*.6:t===`X`?Math.min(1,i*1.15):i})});else for(let t of s)a.push({at:(e+o)*16,n:t,len:r,v:i})}),a}function fv(e,t,n,r=1.7,i=.9){let a=[];return t.forEach((t,o)=>{let s=lv(t);[...n].forEach((t,n)=>{t!==`.`&&a.push({at:(e+o)*16+n,n:s+(t===`R`?12:t===`5`?7:t===`3`?3:0),len:r,v:n%4==0?i*.86:i})})}),a}function pv(e,t,n,r,i,a=1){let o=[];return t.forEach((t,s)=>{let c=t.split(` `).map(lv);[...n].forEach((t,n)=>{if(t!==`.`){let l=parseInt(t,36);o.push({at:(e+s)*16+n*a,n:c[l%c.length]+12*Math.floor(l/c.length),len:r,v:i*(n%4==0?1.1:n%2?.8:.95)})}})}),o}var mv={kick:.78,clap:1.9,snare:1.2,rim:1.6,hat:1.65,open:1.3,shaker:1.7,bass:1.4,sub:1.25,brass:1.45,stab:1.55,pluck:1.7,pad:1.05,ep:.74,bell:1.4,acid:1.35,sing:1.05},Z=(e,t,n,r={})=>({voice:e,gain:t*(mv[e]??1),notes:n.flat().sort((e,t)=>e.at-t.at),...r}),hv=[{id:`window`,title:`環状線の窓`,race:!1,score:()=>{let e=[`ab3 c4 eb4 g4`,`ab3 c4 d4 g4`,`g3 bb3 d4 f4`,`g3 bb3 eb4 g4`,`ab3 c4 eb4 g4`,`ab3 b3 d4 f4`,`bb3 d4 eb4 g4`,`bb3 c4 e4 g4`],t=[`ab3 c4 eb4 g4`,`ab3 c4 f4 g4`,`g3 c4 d4 f4`,`g3 bb3 eb4 f4`,`f3 ab3 c4 eb4`,`f3 ab3 b3 eb4`,`g3 bb3 c4 eb4`,`g3 bb3 c4 eb4`];return{bpm:92,bars:16,swing:.16,drive:1.05,echo16:3,parts:[Z(`kick`,.62,[X(0,16,`X.....x...x.....X.....x..o..x...`)]),Z(`snare`,.3,[X(0,16,`....X.......X..o`)],{rev:.35}),Z(`rim`,.12,[X(0,16,`...o......o.....`)],{pan:.3,rev:.3}),Z(`hat`,.13,[X(0,16,`x.xoX.xox.xoX.xo`)],{pan:-.2}),Z(`shaker`,.09,[X(0,16,`xoXoxoXoxoXoxoXo`)],{pan:.35}),Z(`open`,.08,[X(3,1,`..............x.`),X(7,1,`..............x.`),X(11,1,`..............x.`),X(15,1,`..............x.`)],{pan:-.2}),Z(`bass`,.44,[fv(0,[`f2`,`bb1`,`eb2`,`c2`,`f2`,`g1`,`c2`,`c2`],`r..r..R...r.5.R.`,1.9,.82),fv(8,[`f2`,`bb1`,`eb2`,`ab1`,`d2`,`g1`,`c2`,`c2`],`r..r..R...r.5.R.`,1.9,.82)]),Z(`ep`,.21,[dv(0,e,`X..x......x..o..`,2.4,.62),dv(8,t,`X..x......x..o..`,2.4,.62)],{rev:.25,pan:-.12}),Z(`pad`,.085,[dv(0,e,null,15.6,.6),dv(8,t,null,15.6,.6)],{rev:.5,duck:.25}),Z(`bell`,.17,[uv(0,`./4 c6/3 bb5/3 g5/6 | ./2 f5/2 g5/4 bb5/6 ./2 | g5/10 ./6 | ./4 eb5/3 f5/3 g5/6 | c6/6 bb5/2 ab5/4 g5/4 | f5/6 d5/4 b4/6 | c5/12 ./4 | ./16`,.7),uv(128,`./4 c6/3 bb5/3 g5/6 | ./2 f5/2 g5/4 bb5/4 c6/4 | d6/8 c6/3 bb5/5 | c6/10 ./6 | f5/4 ab5/4 c6/4 eb6/4 | d6/6 b5/4 g5/6 | c6/14 ./2 | ./16`,.7)],{rev:.5,echo:.35,pan:.15}),Z(`sing`,.06,[uv(64,`./16 | ./16 | ./8 g4/3 bb4/3 c5/2 | d5/4 eb5/4 d5/4 c5/4`,.7),uv(192,`ab4/8 c5/8 | b4/8 d5/8 | eb5/14 ./2 | ./16`,.7)],{rev:.5,echo:.3})]}}},{id:`ramp`,title:`午前零時のランプウェイ`,race:!0,score:()=>{let e=[`f#3 a3 c#4`,`f#3 a3 d4`,`e3 g#3 b3`,`e3 g#3 c#4`,`f#3 a3 d4`,`e3 g#3 b3`,`f#3 a3 c#4`,`f#3 a3 c#4`],t=[`f#1`,`d2`,`e2`,`c#2`,`d2`,`e2`,`f#1`,`f#1`],n=[`f#3 a3 c#4`,`f#3 a3 c#4`,`f#3 a3 d4`,`e3 g#3 b3`,`f#3 a3 c#4`,`f#3 a3 c#4`,`f#3 a3 d4`,`f3 g#3 c#4`],r=[`f#1`,`f#1`,`d2`,`e2`,`f#1`,`f#1`,`d2`,`c#2`],i=[`f#3 b3 d4`,`g#3 c#4 e4`,`a3 d4 f#4`,`b3 e4 g#4`],a=[`b1`,`c#2`,`d2`,`e2`],o=[`f#3 a3 d4`,`g#3 b3 e4`,`g#3 c#4 e4`,`a3 c#4 f#4`,`f#3 a3 d4`,`g#3 b3 e4`,`a3 c#4 f#4`,`a3 c#4 f#4`],s=[`d2`,`e2`,`c#2`,`f#1`,`d2`,`e2`,`f#1`,`f#1`],c=`a5!/6 g#5/2 f#5/4 a5/4 | b5!/6 a5/2 g#5/4 e5/4 | g#5!/6 f#5/2 e5/4 g#5/4 | a5/3 g#5/3 f#5/6 c#5/4 | d5/4 e5/4 f#5/4 a5/4 | g#5/6 a5/2 b5/4 g#5/4 | a5!/12 ./4 | ./4 c#6/4 b5/4 a5/4 | a5!/6 g#5/2 f#5/4 a5/4 | b5!/6 c#6/2 b5/4 g#5/4 | c#6!/6 b5/2 g#5/4 e5/4 | a5/3 b5/3 c#6/6 a5/4 | b5/4 a5/4 g#5/4 f#5/4 | g#5/4 a5/4 b5/4 e6!/4 | c#6!/14 ./2 | ./4 f#5/2 g#5/2 a5/2 b5/2 c#6/4`,l=`r.R.r.R.r.R.r.RR`;return{bpm:155,bars:36,drive:1.35,echo16:3,parts:[Z(`kick`,.74,[X(0,19,`X...X...X...X...`),X(19,1,`X...X...X.X.XXXX`),X(20,16,`X...X...X...X...`)]),Z(`clap`,.3,[X(0,19,`....X.......X...`),X(20,16,`....X.......X...`)],{rev:.25}),Z(`snare`,.26,[X(7,1,`............o.xX`),X(15,1,`..........x.xxXX`),X(18,1,`x...x...x.x.x.x.`),X(19,1,`xxxxxxxxXXXXXXXX`),X(27,1,`............x.xX`),X(35,1,`..........x.xxXX`)],{rev:.2}),Z(`hat`,.12,[X(0,36,`xoxoxoxoxoxoxoxo`)],{pan:-.25}),Z(`open`,.15,[X(0,8,`..x...x...x...x.`),X(20,16,`..x...x...x...x.`)],{pan:.2}),Z(`crash`,.17,[X(0,1,`X...............`),X(8,1,`x...............`),X(20,1,`X...............`),X(28,1,`X...............`)],{rev:.2}),Z(`tom`,.3,[uv(248,`a2/2 a2/2 f2/2 d2/2`,.9),uv(568,`a2/2 f2/2 f2/2 d2/2`,.9)],{rev:.2}),Z(`bass`,.4,[fv(0,t,l,1.5),fv(8,r,`..R...R...R...R.`,1.7),fv(16,a,`r.R.r.R.r.R.r.R.`,1.4),fv(20,[...s,...s],l,1.5)],{duck:.35}),Z(`sub`,.2,[fv(8,r,`r.......r.......`,7.5,.8)],{duck:.5}),Z(`brass`,.115,[dv(0,e,`X..x..x.....x...`,1.6,.72),dv(20,[...o,...o],`X..x..x...x.....`,1.6,.66)],{rev:.28,duck:.2}),Z(`stab`,.1,[dv(8,n,`..x...x...x...x.`,1.1,.7),dv(16,i,`x.x.x.x.x.x.x.x.`,1,.72)],{rev:.25,pan:.15}),Z(`pad`,.085,[dv(8,n,null,15.6,.7),dv(16,i,null,15.6,.8),dv(20,[...o,...o],null,15.6,.75)],{rev:.45,duck:.55}),Z(`pluck`,.11,[pv(8,n,`0121343121213431`,.9,.62),pv(20,[...o,...o],`0123432101234321`,.9,.6)],{rev:.25,echo:.3,pan:-.3,duck:.3}),Z(`lead`,.175,[uv(0,`f#5!/3 e5/3 c#5/2 f#5/3 a5/3 g#5/2 | f#5!/3 d5/3 a4/2 d5/2 e5/2 f#5/4 | g#5!/3 f#5/3 e5/2 g#5/3 b5/3 a5/2 | g#5/4 e5/2 c#5/2 ./2 c#5/2 e5/2 g#5/2 | a5!/3 f#5/3 d5/2 a5/3 c#6/3 b5/2 | a5/3 g#5/3 e5/2 b4/2 e5/2 g#5/4 | f#5/2 g#5/2 a5/2 c#6!/4 b5/2 a5/2 g#5/2 | f#5/6 ./2 f#4/2 a4/2 c#5/2 e5/2`,.86)],{rev:.28,echo:.28}),Z(`sing`,.2,[uv(128,`c#5/2 c#5/2 ./2 c#5/2 b4/2 a4/2 b4/4 | c#5/2 a4/4 f#4/6 ./4 | a4/2 a4/2 ./2 a4/2 b4/2 c#5/2 d5/4 | b4/2 g#4/4 e4/6 ./4 | c#5/2 c#5/2 ./2 e5/2 d5/2 c#5/2 b4/4 | c#5/2 f#5/4 c#5/6 ./4 | d5/2 c#5/2 b4/2 a4/2 b4/4 d5/4 | c#5/4 f5/4 g#5/8`,.78),uv(256,`b4/4 d5/4 f#5/4 e5/4 | c#5/4 e5/4 g#5/4 f#5/4 | d5/4 f#5/4 a5/4 g#5/4 | e5/4 g#5/4 b5/2 b5/2 b5/2 b5/2`,.86),uv(320,c,.92)],{rev:.32,echo:.26}),Z(`lead`,.085,[uv(320,c,.7,.85,12)],{rev:.35,echo:.2,pan:.25})]}}},{id:`bay`,title:`潮風バイパス`,race:!0,score:()=>{let e=[`g3 b3 d4 f#4`,`a3 c#4 e4 b4`,`f#3 a3 c#4 e4`,`b3 d4 f#4 a4`,`g3 b3 d4 f#4`,`a3 c#4 e4 b4`,`a3 d4 e4 f#4`,`a3 d4 e4 f#4`],t=[`g1`,`a1`,`f#1`,`b1`,`g1`,`a1`,`d2`,`d2`],n=[`e3 g3 b3 d4`,`f#3 a3 c#4 e4`,`g3 b3 d4 f#4`,`a3 c#4 e4 g4`],r=[`e2`,`f#1`,`g1`,`a1`],i=`d6!/8 b5/4 a5/4 | c#6!/8 a5/4 e5/4 | a5!/6 c#6/6 b5/4 | f#5/12 a5/4 | b5!/8 d6/4 f#6/4 | e6!/8 c#6/4 a5/4 | d6!/14 ./2 | ./4 a5/4 b5/4 c#6/4 | d6!/8 b5/4 a5/4 | c#6!/8 e6/4 c#6/4 | a5/6 c#6/6 b5/4 | d6/12 c#6/4 | b5/8 a5/4 g5/4 | a5/8 b5/4 c#6/4 | d6!/16 | ./16`;return{bpm:126,bars:32,drive:1.25,echo16:3,parts:[Z(`kick`,.72,[X(0,11,`X...X...X...X...`),X(12,20,`X...X...X...X...`)]),Z(`clap`,.27,[X(0,11,`....X.......X...`),X(12,20,`....X.......X...`)],{rev:.35}),Z(`hat`,.11,[X(0,32,`xoXoxoXoxoXoxoXo`)],{pan:-.3}),Z(`open`,.14,[X(0,11,`..x...x...x...x.`),X(12,20,`..x...x...x...x.`)],{pan:.15}),Z(`shaker`,.07,[X(12,20,`xoXoxoXoxoXoxoXo`)],{pan:.4}),Z(`snare`,.22,[X(11,1,`x...x...x.x.xxXX`),X(31,1,`........x.x.xxxX`)],{rev:.3}),Z(`crash`,.17,[X(0,1,`x...............`),X(12,1,`X...............`),X(20,1,`x...............`)],{rev:.3}),Z(`bass`,.42,[fv(0,t,`r..r..r.r..r..R.`,1.8),fv(8,r,`r.r.r.r.r.r.r.r.`,1.4),fv(12,[...t,...t],`r..r..r.r..r..R.`,1.8),fv(28,r,`r..r..r.r..r..R.`,1.8)],{duck:.5}),Z(`pad`,.12,[dv(0,e,null,15.7,.7),dv(8,n,null,15.7,.75),dv(12,[...e,...e],null,15.7,.8),dv(28,n,null,15.7,.75)],{rev:.55,duck:.7}),Z(`pluck`,.15,[pv(0,e,`0214035214021403`,.9,.66),pv(8,n,`0214035214021403`,.9,.7),pv(12,[...e,...e],`0214035214021403`,.9,.7),pv(28,n,`0214035214021403`,.9,.7)],{rev:.35,echo:.42,pan:-.25,duck:.35}),Z(`stab`,.085,[dv(12,[...e,...e],`...x..x....x..x.`,1.2,.66)],{rev:.35,echo:.2,pan:.3}),Z(`sing`,.17,[uv(0,`./4 f#4/4 a4/4 b4/4 | c#5/10 b4/2 a4/4 | a4/6 f#4/6 e4/4 | f#4/12 ./4 | ./4 f#4/4 a4/4 b4/4 | c#5/6 d5/2 e5/4 c#5/4 | d5/14 ./2 | ./16`,.78),uv(192,i,.9)],{rev:.42,echo:.34}),Z(`lead`,.075,[uv(192,i,.7,.9,-12)],{rev:.3,pan:-.2}),Z(`bell`,.1,[uv(128,`b5/4 d6/4 g6/8 | c#6/4 e6/4 a6/8 | d6/4 f#6/4 b6/8 | c#6/4 e6/4 g6/4 a6/4`,.7),uv(448,`b5/4 d6/4 g6/8 | c#6/4 e6/4 a6/8 | d6/4 f#6/4 b6/8 | c#6/4 e6/4 g6/4 a6/4`,.7)],{rev:.6,echo:.4})]}}},{id:`deep`,title:`地下九層`,race:!0,score:()=>{let e=[`e2`,`e2`,`g2`,`f2`],t=[`r.Rr..r.Rr.r.R.r`,`rr.R.r.rR..r.Rr.`,`r.Rr.3r.Rr.r5.R.`,`r..Rr.r.R.rrR.r5`],n=[];for(let r=0;r<32;r++){let i=lv(e[Math.floor(r/2)%4]),a=t[(r*5+Math.floor(r/8))%4];[...a].forEach((e,t)=>{e!==`.`&&n.push({at:r*16+t,n:i+(e===`R`?12:e===`5`?7:e===`3`?3:0),len:a[(t+1)%16]!==`.`&&(t+r)%3==0?1:.72,v:e===`R`||t%8==0?1:.72})})}let r=[`e3 g3 b3`,`e3 g3 b3`,`d3 g3 b3`,`d3 g3 b3`,`e3 g3 b3`,`e3 g3 b3`,`c3 f3 a3`,`c3 f3 a3`],i=`b4/10 ./2 c5/2 b4/2 | g4/12 ./4 | d5/10 ./2 e5/2 d5/2 | b4/12 ./4 | e5/8 d5/4 b4/4 | g4/6 a4/6 b4/4 | c5/14 ./2 | a4/6 c5/6 e5/4`;return{bpm:138,bars:32,drive:1.4,echo16:3,parts:[Z(`kick`,.78,[X(0,15,`X...X...X...X...`),X(15,1,`X...X...X.......`),X(16,15,`X...X...X...X...`),X(31,1,`X...X...X.X.X.XX`)]),Z(`clap`,.26,[X(8,7,`....X.......X...`),X(16,16,`....X.......X..o`)],{rev:.4}),Z(`rim`,.16,[X(0,32,`...x..x....x..x.`)],{pan:.4,echo:.35,rev:.3}),Z(`hat`,.11,[X(0,32,`xoxoXoxoxoxoXoxo`)],{pan:-.3}),Z(`open`,.17,[X(4,11,`..x...x...x...x.`),X(16,16,`..x...x...x...x.`)],{pan:.1}),Z(`snare`,.2,[X(15,1,`........x.x.xxXX`)],{rev:.5}),Z(`crash`,.16,[X(0,1,`x...............`),X(16,1,`X...............`)],{rev:.4}),Z(`tom`,.26,[uv(120,`e2/3 e2/3 g2/2`,.9),uv(376,`g2/3 e2/3 e2/2`,.9)],{rev:.4,pan:-.2}),Z(`acid`,.2,[n],{rev:.16,echo:.16,duck:.45}),Z(`sub`,.34,[fv(0,[`e1`,`e1`,`g1`,`f1`].flatMap(e=>[e,e]).concat([`e1`,`e1`,`g1`,`f1`].flatMap(e=>[e,e])).concat([`e1`,`e1`,`g1`,`f1`].flatMap(e=>[e,e])).concat([`e1`,`e1`,`g1`,`f1`].flatMap(e=>[e,e])),`..r...r...r...r.`,1.8,.9)],{duck:.6}),Z(`pad`,.11,[dv(0,[...r,...r,...r,...r],null,15.7,.72)],{rev:.7,duck:.65}),Z(`stab`,.1,[dv(8,r,`......x.........`,1,.8),dv(16,[...r,...r],`x.....x....x....`,1,.8)],{rev:.5,echo:.45,pan:.2}),Z(`sing`,.12,[uv(256,i,.8),uv(384,i,.85)],{rev:.6,echo:.42}),Z(`bell`,.085,[uv(128,i,.7,.9,12),uv(384,i,.6,.9,12)],{rev:.7,echo:.4,pan:-.25})]}}}],gv=e=>hv.find(t=>t.id===e),_v=44100,vv=[1100,1900,2800,3800,4900,6100,7400];function yv(e,t,n){let r=120/e,i=Math.max(6,Math.round(.9/r)),a=Math.round(i*r*_v),o=new Float32Array(a),s=n*7919+1,c=()=>(s=s*16807%0x7fffffff)/0x7fffffff,l=new Float32Array(a),u=a/i,d=[1,.86,.94],f=[0,.012,-.009];for(let e=0;e<i;e++)for(let n=0;n<3;n++){let r=(c()-.5)*(.012+.012*(1-t)),i=(e+(n+f[n]+r)/3)*u,o=d[n]*(.85+.3*c())*d0(.35,1,t),s=u/3,p=Math.floor(s*1.6);for(let e=0;e<p;e++){let n=e/s,r=Math.exp(-n*7)*Math.sin(Math.min(1,n*9)*Math.PI*.5)-.42*Math.exp(-(((n-.42)/.2)**2)),u=(c()-.5)*Math.exp(-n*5)*.55*t,d=(Math.floor(i)+e)%a;l[(d+a)%a]+=o*(r+u)}}let p=[[92,5,.9],[178,6,.75],[310,7,.55],[540,6,.42+.25*t],[960,5,.3*t+.08],[1750,4,.2*t],[3100,3,.1*t]];for(let[e,t,n]of p){let r=2*Math.PI*e/_v,i=Math.sin(r)/(2*t),s=1+i,c=i/s,u=-2*Math.cos(r)/s,d=(1-i)/s,f=0,p=0,m=0,h=0;for(let e=0;e<2;e++)for(let t=0;t<a;t++){let r=l[t],i=c*r-c*p-u*m-d*h;p=f,f=r,h=m,m=i,e&&(o[t]+=i*n*3.2)}}let m=0;for(let e=0;e<a;e++){let n=o[e]+l[e]*.16;o[e]=Math.tanh(n*d0(1.1,2.1,t)),m=Math.max(m,Math.abs(o[e]))}for(let e=0;e<a;e++)o[e]*=.85/m;return o}function bv(e,t){let n=Math.floor(e*_v),r=new Float32Array(n),i=0,a=0,o=0,s=0;for(let e=0;e<n;e++){let n=Math.random()*2-1;t===`white`?r[e]=n*.5:t===`pink`?(i=.99765*i+n*.099046,a=.963*a+n*.2965164,o=.57*o+n*1.0526913,r[e]=(i+a+o+n*.1848)*.14):(s=(s+.02*n)/1.02,r[e]=s*3.2)}let c=Math.floor(_v*.05);for(let e=0;e<c;e++){let t=e/c;r[e]=r[e]*t+r[n-c+e]*(1-t)}return r.subarray(0,n-c)}var xv=class{ctx=null;master;bus;reverb;dryTun=0;bufs=null;me=null;rivals=[];wind;road;squeal;scrape;turbo;lastJoint=-1;smooth={load:0,sq:0};muted=!1;running=!1;get ready(){return!!this.ctx&&this.ctx.state===`running`}get context(){return this.ctx}worker;pcm=new Map;songs=new Map;now=null;want=null;level=1;analyser=null;bins=new Uint8Array(128);bars=new Float32Array(10);prepare(e){if(!(this.pcm.has(e)||this.songs.has(e))){if(this.worker===void 0)try{this.worker=new Worker(new URL(new URL(`music.worker-uCuslatY.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),this.worker.onmessage=e=>{this.pcm.set(e.data.id,e.data),this.want===e.data.id&&this.swap(.4)}}catch{this.worker=null}this.worker&&(this.pcm.set(e,null),this.worker.postMessage(e))}}music(e,t=.8){this.want=e,e&&this.prepare(e),this.swap(t)}replay(e){this.now&&this.fadeOut(.05),this.music(e,.02)}duckMusic(e){this.level=e,this.applyVolumes()}get title(){return this.now?gv(this.now.id)?.title??``:``}fadeOut(e){let t=this.now,n=this.ctx.currentTime;t.g.gain.cancelScheduledValues(n),t.g.gain.setTargetAtTime(0,n,e/3),t.src.stop(n+e*1.6+.05),this.now=null}swap(e){let t=this.ctx;if(!t||!this.bus||(this.now&&this.now.id!==this.want&&this.fadeOut(e),!this.want||this.now))return;let n=this.songs.get(this.want),r=this.pcm.get(this.want);if(!n&&r&&((n=t.createBuffer(2,r.l.length,_v)).copyToChannel(r.l,0),n.copyToChannel(r.r,1),this.songs.set(this.want,n),this.pcm.delete(this.want)),!n)return;let i=t.createBufferSource(),a=t.createGain(),o=t.currentTime;i.buffer=n,i.loop=!0,a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(1,o+Math.max(.01,e)),i.connect(a),a.connect(this.bus.music),i.start(),this.now={id:this.want,src:i,g:a}}spectrum(){if(!this.analyser||!this.now)return null;this.analyser.getByteFrequencyData(this.bins);let e=0;for(let t=0;t<10;t++){let n=Math.max(e+1,Math.round(1.55**(t+1.2))),r=0;for(;e<n&&e<128;e++)r=Math.max(r,this.bins[e]);this.bars[t]=Math.max(0,r/255-.12)*1.15}return this.bars}unlock(){if(this.ctx){this.ctx.state!==`running`&&this.ctx.resume();return}let e=globalThis.AudioContext??globalThis.webkitAudioContext;if(!e)return;let t=this.ctx=new e({latencyHint:`interactive`}),n=t.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=4,n.attack.value=.004,n.release.value=.16,this.master=t.createGain(),this.master.connect(n),n.connect(t.destination);let r=e=>{let n=t.createGain();return n.gain.value=e,n.connect(this.master),n};this.bus={engine:r(1),fx:r(1),ui:r(.7),music:r(1)},this.analyser=t.createAnalyser(),this.analyser.fftSize=256,this.analyser.smoothingTimeConstant=.72,this.bus.music.connect(this.analyser);let i=Math.floor(t.sampleRate*2.4),a=t.createBuffer(2,i,t.sampleRate);for(let e=0;e<2;e++){let n=a.getChannelData(e),r=0;for(let e=0;e<i;e++){let i=e/t.sampleRate;r+=(Math.random()*2-1-r)*d0(.55,.12,Math.min(1,i)),n[e]=r*Math.exp(-i*2.6)*(i<.012?i/.012:1)}}let o=t.createConvolver();o.buffer=a,this.reverb=t.createGain(),this.reverb.gain.value=0,this.bus.engine.connect(o),this.bus.fx.connect(o),o.connect(this.reverb),this.reverb.connect(this.master);let s=e=>{let n=t.createBuffer(1,e.length,_v);return n.copyToChannel(e,0),n};this.bufs={on:vv.map((e,t)=>s(yv(e,1,t+1))),off:vv.map((e,t)=>s(yv(e,.12,t+20))),white:s(bv(2,`white`)),pink:s(bv(3,`pink`)),brown:s(bv(3,`brown`))};let c=e=>{let n=t.createBufferSource();return n.buffer=e,n.loop=!0,n.start(0,Math.random()*e.duration),n},l=(e,n,r,i)=>{let a=c(e),o=t.createBiquadFilter(),s=t.createGain();return o.type=n,o.frequency.value=r,o.Q.value=i,s.gain.value=0,a.connect(o),o.connect(s),s.connect(this.bus.fx),{g:s,f:o}};this.wind=l(this.bufs.pink,`bandpass`,500,.5),this.road=l(this.bufs.brown,`lowpass`,260,.7);let u=l(this.bufs.white,`bandpass`,1150,7),d=t.createOscillator(),f=t.createGain();d.type=`sawtooth`,d.frequency.value=820,f.gain.value=0;let p=t.createBiquadFilter();p.type=`bandpass`,p.frequency.value=1300,p.Q.value=3,d.connect(p),p.connect(f),f.connect(this.bus.fx),d.start(),this.squeal={...u,o:d,og:f},this.scrape=l(this.bufs.white,`bandpass`,2400,.8);let m=t.createOscillator(),h=t.createGain();m.type=`sine`,m.frequency.value=6e3,h.gain.value=0,m.connect(h),h.connect(this.bus.engine),m.start();let g=l(this.bufs.white,`highpass`,4200,.5);this.turbo={o:m,g:h,hiss:g.g},this.me=this.voice(),this.rivals=Array.from({length:3},()=>this.voice()),this.applyVolumes(),this.swap(1.2),t.resume()}voice(){let e=this.ctx,t=e.createGain(),n=e.createBiquadFilter(),r=e.createStereoPanner();t.gain.value=0,n.type=`lowpass`,n.frequency.value=6e3,n.connect(r),r.connect(t),t.connect(this.bus.engine);let i=t=>t.map((t,r)=>{let i=e.createBufferSource(),a=e.createGain();return i.buffer=t,i.loop=!0,a.gain.value=0,i.connect(a),a.connect(n),i.start(0,Math.random()*t.duration),{src:i,g:a,rpm:vv[r]}});return{on:i(this.bufs.on),off:i(this.bufs.off),out:t,lp:n,pan:r}}applyVolumes(){if(!this.ctx)return;let e=this.ctx.currentTime,t=(t,n)=>t.setTargetAtTime(n,e,.03);t(this.master.gain,this.muted?0:Y.master),t(this.bus.engine.gain,Y.engine*1.15),t(this.bus.fx.gain,Y.effects),t(this.bus.ui.gain,.6*Y.effects+.1),t(this.bus.music.gain,Y.music*.42*this.level)}toggleMute(){return this.muted=!this.muted,this.applyVolumes(),this.muted}drive(e,t,n,r,i,a,o=1){let s=this.ctx.currentTime;t=J(t,700,9e3);let c=0;for(;c<vv.length-2&&t>vv[c+1];)c++;let l=J((t-vv[c])/(vv[c+1]-vv[c]),0,1);for(let[r,i]of[[e.on,n],[e.off,1-n]])r.forEach((n,a)=>{let u=a===c?Math.cos(l*Math.PI/2):a===c+1?Math.sin(l*Math.PI/2):0;n.g.gain.setTargetAtTime(u*Math.sqrt(i)*(r===e.on?1:.62),s,.018),(u>0||a===c||a===c+1)&&n.src.playbackRate.setTargetAtTime(t/n.rpm*o,s,.018)});e.out.gain.setTargetAtTime(r,s,.03),e.lp.frequency.setTargetAtTime(i,s,.05),e.pan.pan.setTargetAtTime(J(a,-.9,.9),s,.05)}update(e,t,n,r,i,a){if(!this.ready||!this.running)return;let o=this.ctx.currentTime,s=t.speed,c=J(s/42,0,1.2),l=this.smooth;l.load=p0(l.load,t.throttle*(t.clutch>.5?1:.2),18,e);let u=J(t.rpm/t.spec.engine.limiter,0,1.1);this.drive(this.me,t.rpm,J(l.load,.02,.98),.42+.3*u*(.4+.6*l.load),(r?1500:2600)+5200*u*(.35+.65*l.load),0);let d=this.turbo;d.o.frequency.setTargetAtTime(3800+7200*t.boost*u,o,.06),d.g.gain.setTargetAtTime(.012*t.boost*t.boost*u,o,.05),t.blowoff>.9&&this.blowOff(),this.wind.g.gain.setTargetAtTime(.55*c*c*(r?.45:1),o,.08),this.wind.f.frequency.setTargetAtTime(260+900*c,o,.1),this.road.g.gain.setTargetAtTime(.42*Math.sqrt(c)*(r?1.2:.8),o,.08),this.road.f.frequency.setTargetAtTime(120+420*c,o,.1);let f=0;for(let e=0;e<4;e++)f=Math.max(f,f0(.92,1.9,t.slip[e])*Math.min(1,t.load[e]/1500));l.sq=p0(l.sq,s>3||Math.abs(t.slipRatio[0])>.4?f:0,14,e),this.squeal.g.gain.setTargetAtTime(.16*l.sq,o,.03),this.squeal.og.gain.setTargetAtTime(.085*l.sq*l.sq,o,.03);let p=700+260*l.sq+4*s+40*Math.sin(o*23)*l.sq;if(this.squeal.o.frequency.setTargetAtTime(p,o,.03),this.squeal.f.frequency.setTargetAtTime(p*1.4,o,.04),this.scrape.g.gain.setTargetAtTime(.5*t.scrape,o,.02),this.dryTun=p0(this.dryTun,n,4,e),this.reverb.gain.setTargetAtTime(.05+.6*this.dryTun,o,.1),a&&s>4){let e=Math.floor((t.s+t.a+20)/40);e!==this.lastJoint&&(this.lastJoint>=0&&(this.thump(.2+.25*c,95,0),this.thump(.16+.2*c,85,t.spec.body.wheelbase/s)),this.lastJoint=e)}for(let e of t.contacts)e.impulse>.4&&this.crash(J(e.impulse/6,.05,1),e.kind);this.rivals.forEach((e,t)=>{let n=i[t];if(!n){e.out.gain.setTargetAtTime(0,o,.05);return}let r=.55/(1+(n.dist/7)**1.5);this.drive(e,n.p.rpm,J(n.p.throttle,.05,.95),r,5200/(1+n.dist/25),n.pan,1+J(n.approach/340,-.08,.08))})}silence(){if(this.running=!1,!this.ctx)return;let e=this.ctx.currentTime;for(let t of[this.me,...this.rivals])t?.out.gain.setTargetAtTime(0,e,.12);for(let t of[this.wind.g,this.road.g,this.squeal.g,this.squeal.og,this.scrape.g,this.turbo.g,this.turbo.hiss])t.gain.setTargetAtTime(0,e,.08);this.reverb.gain.setTargetAtTime(0,e,.3),this.lastJoint=-1}burst(e,t,n,r,i,a,o,s,c=0){let l=this.ctx,u=l.currentTime+c,d=l.createBufferSource(),f=l.createBiquadFilter(),p=l.createGain();d.buffer=e,f.type=t,f.Q.value=i,f.frequency.setValueAtTime(n,u),f.frequency.exponentialRampToValueAtTime(Math.max(30,r),u+o),p.gain.setValueAtTime(0,u),p.gain.linearRampToValueAtTime(a,u+.004),p.gain.exponentialRampToValueAtTime(8e-4,u+o),d.connect(f),f.connect(p),p.connect(s),d.start(u,Math.random()*1.2,o+.05)}tone(e,t,n,r,i,a,o=0){let s=this.ctx,c=s.currentTime+o,l=s.createOscillator(),u=s.createGain();l.type=i,l.frequency.setValueAtTime(e,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),c+r),u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(n,c+.004),u.gain.exponentialRampToValueAtTime(8e-4,c+r),l.connect(u),u.connect(a),l.start(c),l.stop(c+r+.05)}thump(e,t,n){this.tone(t,t*.45,e,.12,`sine`,this.bus.fx,n),this.burst(this.bufs.brown,`lowpass`,700,160,.7,e*.8,.08,this.bus.fx,n)}blowOff(){this.burst(this.bufs.white,`bandpass`,5200,1500,1.2,.16,.26,this.bus.engine),this.burst(this.bufs.pink,`highpass`,2600,900,.7,.1,.18,this.bus.engine,.02)}lastCrash=0;crash(e,t){let n=this.ctx.currentTime;n-this.lastCrash<.07||(this.lastCrash=n,this.tone(t===`car`?150:110,42,.7*e,.2,`triangle`,this.bus.fx),this.burst(this.bufs.white,`bandpass`,2600,500,.9,.55*e,.24,this.bus.fx),this.burst(this.bufs.white,`bandpass`,5200,3e3,4,.18*e,.32,this.bus.fx,.03))}ui(e){if(!this.ready)return;let t=this.bus.ui;switch(e){case`move`:this.tone(1450,1380,.1,.045,`triangle`,t);break;case`ok`:this.tone(880,880,.16,.09,`triangle`,t),this.tone(1318,1318,.16,.16,`triangle`,t,.06);break;case`back`:this.tone(760,520,.12,.1,`triangle`,t);break;case`count`:this.tone(523,523,.3,.26,`square`,t);break;case`go`:this.tone(1046,1046,.32,.75,`square`,t);break;case`lap`:this.tone(988,988,.16,.12,`triangle`,t),this.tone(1318,1318,.16,.22,`triangle`,t,.1);break;case`best`:[1046,1318,1568,2093].forEach((e,n)=>this.tone(e,e,.16,.22,`triangle`,t,n*.085));break;case`shift`:this.burst(this.bufs.brown,`bandpass`,420,180,1.4,.35,.06,this.bus.fx)}}};new Int32Array(new Float64Array(1).buffer);function Sv(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function Cv(e){let t=new Map,n=new Map,r=e.clone();return wv(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function wv(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)wv(e.children[r],t.children[r],n)}var Tv=class extends vd{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ay(e)}),this.register(function(e){return new oy(e)}),this.register(function(e){return new sy(e)}),this.register(function(e){return new gy(e)}),this.register(function(e){return new _y(e)}),this.register(function(e){return new vy(e)}),this.register(function(e){return new ly(e)}),this.register(function(e){return new uy(e)}),this.register(function(e){return new dy(e)}),this.register(function(e){return new fy(e)}),this.register(function(e){return new iy(e)}),this.register(function(e){return new py(e)}),this.register(function(e){return new cy(e)}),this.register(function(e){return new hy(e)}),this.register(function(e){return new my(e)}),this.register(function(e){return new ny(e)}),this.register(function(e){return new yy(e,ty.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new yy(e,ty.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new by(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=yf.extractUrlBase(e);a=yf.resolveURL(t,this.path)}else a=yf.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new xd(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===xy){try{a[ty.KHR_BINARY_GLTF]=new wy(e)}catch(e){r&&r(e);return}i=JSON.parse(a[ty.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new x2(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case ty.KHR_MATERIALS_UNLIT:a[t]=new ry;break;case ty.KHR_DRACO_MESH_COMPRESSION:a[t]=new Ty(i,this.dracoLoader);break;case ty.KHR_TEXTURE_TRANSFORM:a[t]=new Ey;break;case ty.KHR_MESH_QUANTIZATION:a[t]=new e2;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Ev(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function ey(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var ty={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},ny=class{constructor(e){this.parser=e,this.name=ty.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new K(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],R);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new vf(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new hf(s),o.distance=c;break;case`spot`:o=new pf(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),h2(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},ry=class{constructor(){this.name=ty.KHR_MATERIALS_UNLIT}getMaterialType(){return ss}extendParams(e,t,n){let r=[];e.color=new K(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],R),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,pt))}return Promise.all(r)}},iy=class{constructor(e){this.parser=e,this.name=ty.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=ey(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ay=class{constructor(e){this.parser=e,this.name=ty.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ey(this.parser,e,this.name)===null?null:hu}extendMaterialParams(e,t){let n=ey(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new H(e,e)}return Promise.all(r)}},oy=class{constructor(e){this.parser=e,this.name=ty.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return ey(this.parser,e,this.name)===null?null:hu}extendMaterialParams(e,t){let n=ey(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},sy=class{constructor(e){this.parser=e,this.name=ty.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ey(this.parser,e,this.name)===null?null:hu}extendMaterialParams(e,t){let n=ey(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},cy=class{constructor(e){this.parser=e,this.name=ty.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ey(this.parser,e,this.name)===null?null:hu}extendMaterialParams(e,t){let n=ey(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},ly=class{constructor(e){this.parser=e,this.name=ty.KHR_MATERIALS_SHEEN}getMaterialType(e){return ey(this.parser,e,this.name)===null?null:hu}extendMaterialParams(e,t){let n=ey(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new K(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],R)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,pt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},uy=class{constructor(e){this.parser=e,this.name=ty.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ey(this.parser,e,this.name)===null?null:hu}extendMaterialParams(e,t){let n=ey(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},dy=class{constructor(e){this.parser=e,this.name=ty.KHR_MATERIALS_VOLUME}getMaterialType(e){return ey(this.parser,e,this.name)===null?null:hu}extendMaterialParams(e,t){let n=ey(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new K().setRGB(i[0],i[1],i[2],R),Promise.all(r)}},fy=class{constructor(e){this.parser=e,this.name=ty.KHR_MATERIALS_IOR}getMaterialType(e){return ey(this.parser,e,this.name)===null?null:hu}extendMaterialParams(e,t){let n=ey(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},py=class{constructor(e){this.parser=e,this.name=ty.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ey(this.parser,e,this.name)===null?null:hu}extendMaterialParams(e,t){let n=ey(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new K().setRGB(i[0],i[1],i[2],R),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,pt)),Promise.all(r)}},my=class{constructor(e){this.parser=e,this.name=ty.EXT_MATERIALS_BUMP}getMaterialType(e){return ey(this.parser,e,this.name)===null?null:hu}extendMaterialParams(e,t){let n=ey(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},hy=class{constructor(e){this.parser=e,this.name=ty.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ey(this.parser,e,this.name)===null?null:hu}extendMaterialParams(e,t){let n=ey(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},gy=class{constructor(e){this.parser=e,this.name=ty.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},_y=class{constructor(e){this.parser=e,this.name=ty.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},vy=class{constructor(e){this.parser=e,this.name=ty.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},yy=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},by=class{constructor(e){this.name=ty.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==i2.TRIANGLES&&e.mode!==i2.TRIANGLE_STRIP&&e.mode!==i2.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new G,n=new U,a=new mn,s=new U(1,1,1),c=new Cc(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new hc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new vo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new hc(t.array,t.itemSize,t.normalized))}di.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},xy=`glTF`,Sy=12,Cy={JSON:0x4e4f534a,BIN:5130562},wy=class{constructor(e){this.name=ty.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Sy),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xy)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Sy,i=new DataView(e,Sy),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Cy.JSON){let r=new Uint8Array(e,Sy+a,t);this.content=n.decode(r)}else if(r===Cy.BIN){let n=Sy+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Ty=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=ty.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=l2[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=l2[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=a2[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,R,n)})})}},Ey=class{constructor(){this.name=ty.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},e2=class{constructor(){this.name=ty.KHR_MESH_QUANTIZATION}},t2=class extends Su{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},n2=new mn,r2=class extends t2{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return n2.fromArray(i).normalize().toArray(i),i}},i2={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},a2={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},o2={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},s2={33071:ou,33648:tp,10497:os},c2={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},l2={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},u2={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},d2={CUBICSPLINE:void 0,LINEAR:st,STEP:ot},f2={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function p2(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new mu({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function m2(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function h2(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function g2(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function _2(e){let t,n=e.extensions&&e.extensions[ty.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+v2(n.attributes):e.indices+`:`+v2(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+v2(e.targets[n]);return t}function v2(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function y2(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var b2=new G,x2=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ev,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new wd(this.options.manager):new Sf(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xd(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return m2(i,a,r),h2(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ty.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(yf.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=c2[r.type],t=a2[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new eo(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=c2[r.type],o=a2[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new yo(f,u/s),t.cache.add(n,c)),p=new So(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new eo(f,a,d);if(r.sparse!==void 0){let t=c2.SCALAR,n=a2[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new eo(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=o2[n.magFilter]||1006,t.minFilter=o2[n.minFilter]||1008,t.wrapS=s2[n.wrapS]||1e3,t.wrapT=s2[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new rr(e);t.needsUpdate=!0,n(t)}),t.load(yf.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),h2(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[ty.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[ty.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[ty.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new _l,ts.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new rl,ts.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return mu}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[ty.KHR_MATERIALS_UNLIT]){let e=r[ty.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new K(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],R),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,pt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||f2.OPAQUE;if(l===f2.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===f2.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ss&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new H(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ss&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ss){let e=i.emissiveFactor;o.emissive=new K().setRGB(e[0],e[1],e[2],R)}return i.emissiveTexture!==void 0&&a!==ss&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,pt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),h2(n,i),t.associations.set(n,{materials:e}),i.extensions&&m2(r,n,i),n})}createUniqueName(e){let t=lp.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[ty.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return S2(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=_2(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[ty.KHR_DRACO_MESH_COMPRESSION]?i(o):S2(new vo,o,t),o.mode===i2.TRIANGLE_STRIP?e=e.then(e=>Sv(e,1)):o.mode===i2.TRIANGLE_FAN&&(e=e.then(e=>Sv(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?p2(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===i2.TRIANGLES||u.mode===i2.TRIANGLE_STRIP||u.mode===i2.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new lc(l,f):new Ts(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===i2.LINES)d=new hl(l,f);else if(u.mode===i2.LINE_STRIP)d=new dl(l,f);else if(u.mode===i2.LINE_LOOP)d=new gl(l,f);else if(u.mode===i2.POINTS)d=new Sl(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&g2(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),h2(d,i),u.extensions&&m2(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&m2(r,c[0],i),c[0];let l=new fi;i.extensions&&m2(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new df(pn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new gf(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),h2(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new G;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new mc(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new pd(i,void 0,l);return h2(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,b2)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new U().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new uc:t.length>1?new fi:t.length===1?t[0]:new di)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),h2(o,i),i.extensions&&m2(n,o,i),i.matrix!==void 0){let e=new G;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new fi;n.name&&(i.name=r.createUniqueName(n.name)),h2(i,n),n.extensions&&m2(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(Cv(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ts||e instanceof rr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(u2[i.path]===u2.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),u2[i.path]){case u2.weights:c=cd;break;case u2.rotation:c=ud;break;case u2.translation:case u2.scale:c=fd;break;default:c=n.itemSize===1?cd:fd}let u=r.interpolation===void 0?st:d2[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+u2[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=y2(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof ud?r2:t2)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function S2(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=l2[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return bn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bn.workingColorSpace}" not supported.`),h2(e,t),function(e,t,n){let r=t.attributes,i=new ca;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new U(t[0],t[1],t[2]),new U(a[0],a[1],a[2])),e.normalized){let t=y2(a2[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new U,t=new U;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=y2(a2[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new so;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var C2=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){(function(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+f.name+`;`+o.toString()+f.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)})(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,d){return l.length>0?function(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}(e,t,n,c[a],s[d]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[d]]),i})}}})(),w2=`
#ifndef PI
#define PI 3.14159265359
#endif
#define sat(x) clamp(x,0.,1.)
float sq(float x){return x*x;}
float hash11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float hash21(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
vec2 hash22(vec2 p){vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.xx+p3.yz)*p3.zy);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x),f.y);}
float fbm2(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vnoise(p);p=p*2.03+17.1;a*=.5;}return s;}
`,T2=`
uniform highp sampler2D uLampTex;
uniform float uLampCount;
uniform vec4 uCarPos[NCARS];   // xyz=車体中心(接地面) w=有効
uniform vec4 uCarFwd[NCARS];   // xyz=前 w=前照灯の強さ
uniform vec4 uCarRight[NCARS]; // xyz=右 w=尾灯の強さ
uniform vec3 uAmbSky;
uniform vec3 uAmbGround;
uniform vec3 uFogHorizon;
uniform vec3 uFogZenith;
uniform vec3 uFogGlow;
uniform float uFogDensity;
uniform float uLampGain;
uniform float uBounce;

struct Surf{vec3 P;vec3 N;vec3 V;vec3 albedo;float rough;vec3 F0;float ao;
#ifdef COAT
vec3 Nc;float coat;float coatRough;
#endif
};
struct Lit{vec3 diff;vec3 spec;vec3 amb;float occ;
#ifdef COAT
vec3 coat;
#endif
};

float D_GGX(float a,float nh){float a2=a*a;float d=(nh*a2-nh)*nh+1.;return a2/(PI*d*d+1e-7);}
float V_Smith(float a,float nv,float nl){float a2=a*a;
  float gv=nl*sqrt((nv-a2*nv)*nv+a2);float gl=nv*sqrt((nl-a2*nl)*nl+a2);return .5/max(gv+gl,1e-5);}
vec3 F_Schlick(vec3 f0,float vh){float f=pow(1.-vh,5.);return f0+(1.-f0)*f;}

// 街灯の配光。真下より60度前後が強いバットウィング形
float lampProfile(float c){return smoothstep(.02,.34,c)*pow(max(c,.40),-.85);}

// 車体を2つの箱（下半身と屋根）で近似した影
float carShadow(vec3 P,vec3 L,int k){
  vec3 d=P-uCarPos[k].xyz;
  vec3 F=uCarFwd[k].xyz,Rr=uCarRight[k].xyz,Uu=cross(Rr,F);
  vec3 ro=vec3(dot(d,Rr),dot(d,Uu),dot(d,F));
  vec3 rd=vec3(dot(L,Rr),dot(L,Uu),dot(L,F));
  vec3 a=(ro-vec3(0,.48,0))/vec3(.75,.36,1.70),b=rd/vec3(.75,.36,1.70);
  float t=max(0.,-dot(a,b)/dot(b,b));vec3 p=a+b*t;p*=p;float e=sqrt(sqrt(dot(p,p)));
  float soft=.10+.05*t;
  float s=smoothstep(1.-soft,1.+soft*2.2,e);
  a=(ro-vec3(0,1.0,-.25))/vec3(.62,.34,1.05);b=rd/vec3(.62,.34,1.05);
  t=max(0.,-dot(a,b)/dot(b,b));p=a+b*t;p*=p;e=sqrt(sqrt(dot(p,p)));soft=.14+.05*t;
  return s*smoothstep(1.-soft,1.+soft*2.2,e);
}
// 車体下の接地の暗さ
float carContact(vec3 P,int k){
  vec3 d=P-uCarPos[k].xyz;
  vec2 q=abs(vec2(dot(d,uCarRight[k].xyz),dot(d,uCarFwd[k].xyz)))-vec2(.52,1.42);
  float e=length(max(q,0.))+min(max(q.x,q.y),0.);
  return mix(.03,1.,smoothstep(-.30,.75,e));
}

#ifdef COAT
// クリア層のハイライト。size は光源の見かけの大きさ
void addCoat(in Surf s,vec3 L,vec3 E,float size,inout Lit o){
  float nl=dot(s.Nc,L);if(nl<=0.)return;
  float nv=max(dot(s.Nc,s.V),.02);vec3 H=normalize(L+s.V);
  float nh=sat(dot(s.Nc,H)),vh=sat(dot(s.V,H));
  float a=max(s.coatRough*s.coatRough,.0006),aw=min(1.,a+size);
  o.coat+=E*(nl*sq(a/aw)*D_GGX(aw,nh)*V_Smith(aw,nv,nl)*s.coat*(.04+.96*pow(1.-vh,5.)));
}
#endif
void addLight(in Surf s,vec3 L,vec3 E,inout Lit o){
  #ifdef COAT
  addCoat(s,L,E,.012,o);
  #endif
  float nl=dot(s.N,L);if(nl<=0.)return;
  float nv=max(dot(s.N,s.V),.02);
  vec3 H=normalize(L+s.V);float nh=sat(dot(s.N,H)),vh=sat(dot(s.V,H));
  float a=max(s.rough*s.rough,.0025);
  o.diff+=E*nl;
  o.spec+=E*nl*D_GGX(a,nh)*V_Smith(a,nv,nl)*F_Schlick(s.F0,vh);
}

uniform sampler2D uCookie;
void addCars(in Surf s,inout Lit o,int self){
  for(int i=0;i<NCARS;i++){
    if(uCarPos[i].w<.5||i==self)continue;
    vec3 F=uCarFwd[i].xyz,Rr=uCarRight[i].xyz,Uu=cross(Rr,F);
    vec3 d=s.P-uCarPos[i].xyz;
    float z=dot(d,F);
    if(z>1.4&&z<120.&&uCarFwd[i].w>0.){
      for(int h=0;h<HEADS;h++){
        float side=HEADS==1?0.:(h==0?-.52:.52);
        vec3 l=d-F*1.55-Uu*.62-Rr*side;
        float lz=dot(l,F);
        if(lz>.02){
          vec2 q=vec2(dot(l,Rr),dot(l,Uu))/lz;
          vec2 uv=vec2(q.x*.5+.5,q.y*1.25+.75);
          if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){
            vec3 ck=texture(uCookie,uv).rgb;
            float d2=dot(l,l);
            vec3 E=ck*(uCarFwd[i].w*(HEADS==1?2.:1.)/(d2+1.6))*exp(-sqrt(d2)*.006);
            E/=1.+max(E.r,max(E.g,E.b))*.03;
            addLight(s,normalize(-l),E,o);
          }
        }
      }
    }
    // 尾灯（赤い面光源）
    vec3 l=d+F*1.72-Uu*.72;
    float d2=dot(l,l);
    if(d2<150.){
      float w=sq(sat(1.-d2/150.));
      float back=sat(-dot(l,F)/sqrt(d2)*.8+.35);
      addLight(s,normalize(-l+Rr*clamp(dot(l,Rr),-.55,.55)),vec3(1.,.035,.012)*(uCarRight[i].w*back*w/(d2+.6)),o);
    }
  }
}

/**
 * 路上の街灯。lampIdx は路上距離から求めた街灯番号（小数）、fwd は進行方向。
 * 視線の奥側を長めに見て、路面に伸びる光の筋を作る。
 */
void addLamps(in Surf s,float lampIdx,vec3 fwd,bool shadows,inout Lit o){
  if(lampIdx<-500.)return;
  bool direct=lampIdx>uLampCount+4.;      // 背景の高架は専用の灯具番号を直接指す
  float base=floor(lampIdx);
  float dirS=dot(s.V,fwd)<0.?1.:-1.;
  int near0=-1,near1=-1;
  if(shadows){
    float b0=1e9,b1=1e9;
    for(int i=0;i<NCARS;i++){
      if(uCarPos[i].w<.5)continue;
      vec3 d=s.P-uCarPos[i].xyz;float e=dot(d,d);
      if(e<b0){b1=b0;near1=near0;b0=e;near0=i;}else if(e<b1){b1=e;near1=i;}
    }
    if(b0>150.)near0=-1;if(b1>150.)near1=-1;
  }
  float edgeA=float(NLA)-.5,edgeB=float(NLB)-.5;
  for(int k=-NLA;k<=NLB;k++){
    float id=base+float(k)*dirS;
    float off=(id-lampIdx)*dirS;
    float w=off<0.?1.-smoothstep(edgeA-1.,edgeA,-off):1.-smoothstep(edgeB-1.2,edgeB,off);
    if(w<=0.)continue;
    int ix=int(direct?id:mod(id,uLampCount));
    vec4 A=texelFetch(uLampTex,ivec2(ix,0),0);
    vec4 C=texelFetch(uLampTex,ivec2(ix,1),0);
    vec4 X=texelFetch(uLampTex,ivec2(ix,2),0);
    vec3 l=A.xyz-s.P;
    float t=clamp(-dot(l,X.xyz),-X.w,X.w);
    l+=X.xyz*t;
    float d2=dot(l,l);float d=sqrt(d2);vec3 L=l/d;
    float win=sq(sat(1.-sq(d2/(A.w*A.w))));
    float prof=C.w<.5?lampProfile(L.y):(C.w<1.5?sat(L.y*.75+.42):1.);
    if(prof<=0.)continue;
    vec3 E=C.rgb*(uLampGain*prof*w/(d2+.12));
    float sh=1.;
    if(near0>=0)sh=carShadow(s.P,L,near0);
    if(near1>=0)sh=min(sh,carShadow(s.P,L,near1));
    // 拡散は届く範囲で窓をかけ、鏡面は遠くまで残す
    float nl=dot(s.N,L);
    o.amb+=E*win*uBounce*mix(.55,1.,sh);
    #ifdef COAT
    addCoat(s,L,E,.085/d,o);
    #endif
    if(nl>0.){
      float nv=max(dot(s.N,s.V),.02);
      vec3 H=normalize(L+s.V);float nh=sat(dot(s.N,H)),vh=sat(dot(s.V,H));
      float a=max(s.rough*s.rough,.0025);
      float aw=min(1.,a+.22/d);           // 灯具の大きさぶん鏡面を広げる
      float norm=sq(a/aw);
      o.diff+=E*(win*nl*sh);
      o.spec+=E*(nl*sh*norm*D_GGX(aw,nh)*V_Smith(a,nv,nl))*F_Schlick(s.F0,vh)*mix(win,1.,.75);
    }
  }
  if(near0>=0)o.occ*=carContact(s.P,near0);
  if(near1>=0)o.occ*=carContact(s.P,near1);
}

vec3 skyColor(vec3 d){
  float h=d.y;
  float g=exp(-max(h,0.)*5.5);
  vec3 c=mix(uFogZenith,uFogHorizon,exp(-max(h,0.)*2.6));
  c+=uFogGlow*g*.55;
  return c;
}
vec3 envApprox(vec3 R,float rough){
  vec3 up=skyColor(vec3(R.x,max(R.y,0.)+rough*.25,R.z));
  float band=exp(-sq((R.y-.06)*6./(1.+rough*4.)))/(1.+rough*4.);
  up+=uFogGlow*band*.9;
  return mix(uAmbGround*.7,up,smoothstep(-.18-rough*.4,.05+rough*.4,R.y));
}
vec3 envBRDF(vec3 F0,float rough,float nv){
  vec4 c0=vec4(-1.,-.0275,-.572,.022),c1=vec4(1.,.0425,1.04,-.04);
  vec4 r=rough*c0+c1;float a004=min(r.x*r.x,exp2(-9.28*nv))*r.x+r.y;
  vec2 ab=vec2(-1.04,1.04)*a004+r.zw;return F0*ab.x+ab.y;
}
vec3 ambientLight(vec3 N){return mix(uAmbGround,uAmbSky,N.y*.5+.5);}

vec3 applyFog(vec3 c,vec3 P,vec3 V){
  float d=length(P-cameraPosition);
  float h=max(P.y,0.);
  float f=1.-exp(-d*uFogDensity*mix(1.,.55,sat(h/120.)));
  vec3 fc=skyColor(normalize(vec3(-V.x,max(-V.y,.0)*.5,-V.z)));
  return clamp(mix(c,fc,f),0.,400.);
}
`,E2=`
uniform highp sampler2D uLampIdx;
uniform float uTrackLen;
uniform float uLampCount;
float lampIndexOf(float s){
  if(s<0.)return -s;                       // 負の値は灯具番号そのもの
  float w=float(textureSize(uLampIdx,0).x);
  float laps=floor(s/uTrackLen);
  float f=(s/uTrackLen-laps)*(w-1.);
  float i=floor(f);
  float a=texelFetch(uLampIdx,ivec2(int(i),0),0).r;
  float b=texelFetch(uLampIdx,ivec2(int(min(i+1.,w-1.)),0),0).r;
  return mix(a,b,f-i)+laps*uLampCount;
}
`,e4=()=>Array.from({length:8},()=>new ir),Q={uTime:{value:0},uLampTex:{value:(()=>{let e=new dc(new Float32Array(48),4,3,T,g);return e.needsUpdate=!0,e})()},uLampIdx:{value:(()=>{let e=new dc(new Float32Array(8),8,1,O,g);return e.needsUpdate=!0,e})()},uLampCount:{value:1},uTrackLen:{value:1e3},uLampGain:{value:1},uBounce:{value:.1},uCarPos:{value:e4()},uCarFwd:{value:e4()},uCarRight:{value:e4()},uAmbSky:{value:new U(.02,.022,.034)},uAmbGround:{value:new U(.022,.018,.016)},uFogHorizon:{value:new U(.02,.02,.035)},uFogZenith:{value:new U(.002,.003,.008)},uFogGlow:{value:new U(.06,.035,.022)},uFogDensity:{value:.0016},uCookie:{value:null},uDetail:{value:null},uAsphalt:{value:null},uCarEnv:{value:null},uEnvPass:{value:0},uPixel:{value:new H(1/1280,1/720)}},t4=e=>({NCARS:8,NLA:e.nla,NLB:e.nlb,HEADS:e.heads}),n4=`
vec3 shade(in Surf s,float lampIdx,vec3 fwd,bool shadows,int self,float interior){
  Lit o;o.diff=vec3(0.);o.spec=vec3(0.);o.amb=vec3(0.);o.occ=1.;
  addLamps(s,lampIdx,fwd,shadows,o);
  addCars(s,o,self);
  float nv=max(dot(s.N,s.V),.02);
  vec3 R=reflect(-s.V,s.N);
  vec3 amb=ambientLight(s.N)*(1.-interior)+o.amb*(1.+1.6*interior);
  vec3 env=envApprox(R,s.rough)*(1.-interior)+o.amb*(.35+.9*interior);
  float so=sat(pow(nv+s.ao,exp2(-16.*s.rough-1.))-1.+s.ao);
  return s.albedo*(o.diff/PI*mix(.25,1.,o.occ)+amb*s.ao*o.occ)+o.spec*mix(.2,1.,o.occ)+env*envBRDF(s.F0,s.rough,nv)*so*o.occ;
}
// 自車の前照灯に対する再帰反射（標識・白線・視線誘導標）
vec3 retroHead(vec3 P){
  vec3 F=uCarFwd[0].xyz,Rr=uCarRight[0].xyz,Uu=cross(Rr,F);
  vec3 l=P-uCarPos[0].xyz-F*1.55-Uu*.62;float z=dot(l,F);
  if(z<.5||uCarPos[0].w<.5)return vec3(0.);
  vec2 q=vec2(dot(l,Rr),dot(l,Uu))/z;
  // 標識はすそ野の弱い光でも光るので、広めの配光を足す
  float w=exp(-dot(q*vec2(1.6,2.6),q*vec2(1.6,2.6)));
  vec2 uv=vec2(q.x*.5+.5,q.y*1.25+.75);
  vec3 ck=(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.)?texture(uCookie,uv).rgb:vec3(0.);
  float d2=dot(l,l);
  return (ck+w*.018)*(uCarFwd[0].w*2./(d2+6.));
}
mat3 cotangent(vec3 N,vec3 p,vec2 uv){
  vec3 dp1=dFdx(p),dp2=dFdy(p);vec2 du1=dFdx(uv),du2=dFdy(uv);
  vec3 p2=cross(dp2,N),p1=cross(N,dp1);
  vec3 T=p2*du1.x+p1*du2.x,B=p2*du1.y+p1*du2.y;
  float m=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12));return mat3(T*m,B*m,N);
}
`,r4=(...e)=>Object.fromEntries(e.map(e=>[e,Q[e]])),i4=()=>r4(`uTime`,`uLampTex`,`uLampIdx`,`uLampCount`,`uTrackLen`,`uLampGain`,`uBounce`,`uCarPos`,`uCarFwd`,`uCarRight`,`uAmbSky`,`uAmbGround`,`uFogHorizon`,`uFogZenith`,`uFogGlow`,`uFogDensity`,`uCookie`,`uDetail`,`uAsphalt`,`uCarEnv`,`uPixel`,`uEnvPass`);function a4(e,t=[]){return new fu({name:`road`,glslVersion:yt,defines:{...t4(e),NCROSS:Math.min(4,t.length)},uniforms:{...i4(),uCross:{value:[0,1,2,3].map(e=>t[e]??-1e6)}},vertexShader:`
      in vec2 aTrack;in vec4 aRoad;in vec4 aMark;in vec3 aFwd;in float aLamp;
      out vec3 vP;out vec3 vN;out vec3 vF;out vec2 vTr;out vec4 vRoad;out vec4 vMark;out float vLamp;
      ${E2}
      void main(){
        vP=(modelMatrix*vec4(position,1.)).xyz;vN=normal;vF=aFwd;vTr=aTrack;vRoad=aRoad;vMark=aMark;
        vLamp=aLamp>.5?aLamp:lampIndexOf(aTrack.x);
        gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
      }`,fragmentShader:`
      precision highp float;
      precision highp sampler2DArray;
      in vec3 vP;in vec3 vN;in vec3 vF;in vec2 vTr;in vec4 vRoad;in vec4 vMark;in float vLamp;
      out vec4 outColor;
      uniform sampler2D uAsphalt;uniform float uTrackLen;
      #if NCROSS>0
      uniform float uCross[4];
      #endif
      ${w2}${T2}${n4}
      float line(float x,float hw,float w){return smoothstep(hw+w,hw-w*.2,abs(x));}
      void main(){
        float s=vTr.x,t=vTr.y,hw=vRoad.x;
        // 車線の数は区間で変わる。切り替わりの途中では区画線を消す
        float uLanes=max(1.,floor(vMark.z+.5)),uShoulder=vMark.w,laneOn=smoothstep(.0,.5,abs(fract(vMark.z)-.5)*2.);
        vec3 V=normalize(cameraPosition-vP);
        float dist=length(cameraPosition-vP);
        vec2 uv=vec2(t,s)*.5;
        vec4 tx=texture(uAsphalt,uv);
        vec4 t2=texture(uAsphalt,uv*.271+vec2(.13,.41));
        vec2 fw=fwidth(vTr);
        float ws=max(fw.x,.012),wt=max(fw.y,.006);
        // 大きなむら
        float n1=fbm2(vec2(t*.55,s*.09)+3.),n2=fbm2(vec2(t*1.7,s*.55)),n3=vnoise(vec2(t*6.,s*3.5));
        float lw=2.*(hw-uShoulder)/uLanes;
        float lp=(t+hw-uShoulder)/lw;           // 車線番号
        float inLane=step(0.,lp)*step(lp,uLanes);
        float lx=(fract(lp)-.5)*lw;
        float track=exp(-sq((abs(lx)-.74)/.27))*inLane;   // わだち
        float oil=exp(-sq(lx/.34))*inLane;
        float alb=.112*(.52+.95*tx.a);
        alb*=.80+.42*n1;alb*=.90+.22*n2;alb*=.88+.25*t2.a;
        alb*=1.-.13*track*(.6+.6*n1);
        alb*=1.-.17*oil*smoothstep(.3,.75,n2+.2*n1);
        alb*=mix(1.12,1.,smoothstep(hw,hw-uShoulder-.4,abs(t)));
        float dirt=smoothstep(uShoulder+.35,0.,hw-abs(t));
        alb=mix(alb,alb*.72+.012,dirt*(.4+.6*n2));
        float rough=mix(.74,.60,track)+.10*(1.-tx.b)+.10*(n2-.5);
        float bump=mix(1.,.62,track);
        // 打ち替え跡
        float cell=floor(s/43.);float ln=floor(lp);
        float hp=hash21(vec2(cell,ln+11.));
        float ps=43.*(cell+.1+.35*hash21(vec2(cell,ln+3.))),pe=ps+5.+16.*hash21(vec2(cell,ln+7.));
        float pm=step(.80,hp)*inLane;
        float ed=min(min(s-ps,pe-s),(.5-abs(fract(lp)-.5))*lw-.06);
        float patchM=pm*smoothstep(-.02,.02,ed);
        alb=mix(alb,alb*(.60+.5*hash21(vec2(cell,ln+19.))),patchM);
        rough=mix(rough,rough+.07,patchM);
        float seal=pm*smoothstep(.045+wt,.012,abs(ed+.0));
        // 施工目地とひび
        float jl=inLane*smoothstep(.022+wt,.0,abs(abs(fract(lp)-.5)-.5)*lw-.10+.05*n3);
        float ck=abs(fbm2(vec2(t*1.3,s*.42)+40.)-.5);float cz=smoothstep(.66,.80,fbm2(vec2(t*.13,s*.021)+9.));
        float crack=.6*smoothstep(.007+.02*ws,.001,ck)*cz*smoothstep(40.,8.,dist);
        float tar=max(max(seal*.9,jl*.55),crack);
        alb=mix(alb,.016,tar*.85);rough=mix(rough,.42,tar*.7);bump*=1.-tar*.7;
        // 色つき舗装
        float red=vRoad.y*smoothstep(hw-uShoulder*.4+.06,hw-uShoulder*.4,abs(t))*smoothstep(.18,.34,tx.b+.25*n2+.12);
        vec3 col=vec3(alb)*vec3(1.,.985,.965);
        col=mix(col,vec3(.128,.040,.027)*(.45+.95*tx.a)*(.60+.75*n1),red*(.72+.25*n2)*(1.-.25*track));
        // 伸縮継手（高架のみ40mごと）
        float js=abs(fract(s/40.+.5)-.5)*40.;
        float jv=vRoad.w;
        float jc=jv*smoothstep(.50+ws,.50-ws*.2,js);
        vec3 N=normalize(vN);
        vec3 F0=vec3(.04);
        if(jc>0.){
          float g=hash21(floor(vec2(t*3.,s/40.+.5)));
          col=mix(col,vec3(.16)*(.7+.5*n2),jc);rough=mix(rough,.82,jc);
          float st=jv*smoothstep(.13+ws,.13-ws*.2,js);
          // くし形の継手: 左右の鋼板の歯がかみ合い、すき間が四角い波になる
          float jd=s-floor(s/40.+.5)*40.;
          float ph=fract(t*5.5);float sq2=ph<.5?.055:-.055;
          float gapL=1.-smoothstep(.010+ws*.5,.016+ws,abs(jd-sq2));
          float gapS=(1.-smoothstep(.03+wt*5.5,.06+wt*5.5,min(abs(ph-.5),min(ph,1.-ph))))*step(abs(jd),.055);
          float fa=1.-max(gapL,gapS)*(1.-sat(ws*3.));
          col=mix(col,mix(vec3(.008),vec3(.20,.195,.185)*(.6+.6*n2),fa),st);rough=mix(rough,.46,st);
          F0=mix(F0,vec3(.30),st*fa);bump*=1.-st;
        }
        // 白線
        float paint=0.;vec3 pc=vec3(.66,.67,.65);
        float e0=hw-uShoulder;
        float worn=smoothstep(.22,.62,fbm2(vec2(t*5.,s*1.1)+70.)+.30*tx.b+.10);
        float edge=line(abs(t)-e0,.10,wt);
        float a=abs(lp-floor(lp+.5))*lw;
        float isIn=step(.5,floor(lp+.5))*step(floor(lp+.5),uLanes-.5);
        float dashAA=ws*.7;
        float dp=mod(s,15.);
        float dash=smoothstep(-dashAA,dashAA,dp)*smoothstep(6.+dashAA,6.-dashAA,dp);
        dash=mix(dash,.4,sat(ws/6.));
        float lane=isIn*line(a,.075,wt)*laneOn;
        paint=max(edge,lane*mix(dash,1.,vMark.x));
        pc=mix(pc,vec3(.62,.36,.045),vMark.x*lane);
        // 減速マーク（車線両脇の短い破線）
        float dm=mod(s,2.4);
        float dots=vMark.y*inLane*line((.5-abs(fract(lp)-.5))*lw-.36,.14,wt)*smoothstep(-dashAA,dashAA,dm)*smoothstep(.9+dashAA,.9-dashAA,dm);
        paint=max(paint,mix(dots,vMark.y*.37*line((.5-abs(fract(lp)-.5))*lw-.36,.14,wt)*inLane,sat(ws/1.2)));
        paint*=mix(.45,1.,worn)*(1.-jc);
        #if NCROSS>0
        for(int i=0;i<NCROSS;i++){
          // 横断歩道と停止線
          float d=s-uCross[i];if(abs(d)>9.)continue;
          float sa=max(ws*.7,.01),ta=max(wt*.7,.008);
          float zone=smoothstep(-2.-sa,-2.+sa,d)*smoothstep(2.+sa,2.-sa,d);
          float bar=mix(smoothstep(.225+ta,.225-ta,abs(fract(t/.9)-.5)*.9),.5,sat(wt*2.));
          float wide=smoothstep(ta,-ta,abs(t)-hw+.25);
          float clr=smoothstep(-5.4-sa,-5.4+sa,d)*smoothstep(3.4+sa,3.4-sa,d);
          float stop=smoothstep(.225+sa,.225-sa,abs(d+4.6))*smoothstep(ta,-ta,abs(t)-e0+.1);
          paint=max(paint*(1.-clr),max(zone*bar*wide,stop)*mix(.55,.95,worn));pc=mix(pc,vec3(.68,.69,.67),clr);
        }
        #endif
        // スタートラインの市松模様と、発進位置の枠
        float sl=s>uTrackLen*.5?s-uTrackLen:s;
        if(sl>-46.&&sl<1.){
          float sa=max(ws*.7,.01),ta=max(wt*.7,.008);
          float on=smoothstep(-sa,sa,sl+1.)*smoothstep(sa,-sa,sl)*smoothstep(ta,-ta,abs(t)-e0+.02);
          vec2 cq=vec2(t,sl)*2.;vec2 tri=abs(fract(cq*.5)-.5)*2.-.5;vec2 cs=clamp(tri*vec2(1./max(wt*2.,.02),1./max(ws*2.,.02)),-.5,.5);
          float chk=.5-2.*cs.x*cs.y;
          paint=max(paint*(1.-on),on*chk*mix(.72,1.,worn));col=mix(col,vec3(.018),on*(1.-chk)*.8);
          pc=mix(pc,vec3(.70,.70,.68),on);
          float u=-sl-6.95,k=floor(u/6.5+.15),du=u-6.5*k,dt=abs(t-(mod(k,2.)>.5?1.75:-1.75));
          float slot=step(-.5,k)*step(k,5.5)*max(smoothstep(.06+sa,.06-sa,abs(du))*smoothstep(1.05+ta,1.05-ta,dt),smoothstep(-sa,sa,du)*smoothstep(.95+sa,.95-sa,du)*smoothstep(.05+ta,.05-ta,abs(dt-1.)));
          paint=max(paint,slot*mix(.6,.95,worn));
        }
        col=mix(col,pc*(.72+.35*tx.a),paint);
        rough=mix(rough,.58,paint);bump*=1.-.55*paint;
        // 法線
        vec3 F=normalize(vF);vec3 Rr=normalize(cross(F,N));
        vec2 nm=(tx.xy*2.-1.)*bump*1.05+(t2.xy*2.-1.)*.25;
        nm+=vec2(n3-.5,vnoise(vec2(t*2.2,s*1.6)+8.)-.5)*.035;
        float farK=smoothstep(6.,60.,dist);
        rough=clamp(sqrt(rough*rough+.05*bump*farK),.2,.95);
        nm*=1.-.55*farK;
        vec3 Nn=normalize(N+Rr*nm.x+F*nm.y);
        // 壁ぎわの暗さ
        float wallD=hw+.05-abs(t);
        float ao=mix(.42,1.,smoothstep(0.,.9,wallD))*mix(.62,1.,tx.b);
        Surf sf;sf.P=vP;sf.N=Nn;sf.V=V;sf.albedo=col;sf.rough=rough;sf.F0=F0;sf.ao=ao;
        vec3 c=shade(sf,vLamp,F,true,-1,vRoad.z);
        c+=pc*paint*retroHead(vP)*1.6;
        c=applyFog(c,vP,V);
        outColor=vec4(c,1.);
      }`})}var o4=e=>`
  in vec4 aCol;in vec4 aMat;in vec4 aFx;in float aS;in vec3 aFwd;
  ${e?`in vec4 iCol;in float iS;in vec3 iFwd;`:``}
  out vec3 vP;out vec3 vN;out vec3 vF;out vec2 vUv2;out vec4 vCol;out vec4 vFx;out float vLamp;flat out vec4 vMat;
  ${E2}
  void main(){
    ${e?`vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);vCol=vec4(aCol.rgb*iCol.rgb,aCol.a);vLamp=iS<0.&&iS>-.9?-1000.:lampIndexOf(iS);vF=iFwd;`:`vec4 w=modelMatrix*vec4(position,1.);vN=normal;vCol=aCol;vLamp=aS<0.&&aS>-.9?-1000.:lampIndexOf(aS);vF=aFwd;`}
    vP=w.xyz;vUv2=uv;vMat=aMat;vFx=aFx;
    gl_Position=projectionMatrix*viewMatrix*w;
  }`;function s4(e,t={}){let n={...i4()};return t.map&&(n.uMap={value:t.map}),new fu({name:`world`,glslVersion:yt,defines:{...t4(e),...t.map?{USE_SIGN_MAP:1}:{},...t.leaf?{LEAF:1}:{}},uniforms:n,side:t.double||t.leaf?2:0,transparent:!!t.transparent,vertexShader:o4(!!t.instanced),fragmentShader:`
      precision highp float;precision highp sampler2DArray;
      in vec3 vP;in vec3 vN;in vec3 vF;in vec2 vUv2;in vec4 vCol;in vec4 vFx;in float vLamp;flat in vec4 vMat;
      out vec4 outColor;
      uniform sampler2DArray uDetail;uniform float uTime,uEnvPass;
      #ifdef USE_SIGN_MAP
      uniform sampler2D uMap;
      #endif
      ${w2}${T2}${n4}
      void main(){
        vec3 V=normalize(cameraPosition-vP);
        vec3 N=normalize(vN);
        #ifndef LEAF
        if(!gl_FrontFacing)N=-N;
        #endif
        vec3 alb=vCol.rgb*vCol.rgb;float rough=vMat.y,metal=vMat.z,ao=vCol.a;
        float emis=vMat.w*vMat.w*60.;
        if(uEnvPass>.5&&vMat.w>.55)emis*=.03;
        #ifdef USE_SIGN_MAP
          vec4 mp=texture(uMap,vUv2);
          #ifdef LEAF
          vec2 lz=fwidth(vUv2)*256.;float lv=log2(max(max(lz.x,lz.y),1.));
          if(mp.a<mix(.5,.22,sat(lv/3.5)))discard;
          alb*=mp.rgb/max(mp.a,.35);
          #else
          alb*=mp.rgb;if(mp.a<.5)discard;
          #endif
        #else
          float layer=floor(vMat.x*255.+.5);
          vec4 tx=texture(uDetail,vec3(vUv2*.5,layer));
          float big=texture(uDetail,vec3(vUv2*.093+.37,layer)).a;
          alb*=(.30+1.40*tx.a)*(.62+.76*big);
          ao*=tx.b;
          rough=clamp(rough+(.5-tx.a)*.35,.12,1.);
          mat3 tb=cotangent(N,vP,vUv2);
          vec2 nm=(tx.xy*2.-1.)*vFx.y*2.;
          N=normalize(tb*vec3(nm,1.));
        #endif
        #ifdef LEAF
        // 葉は重なりが多いので、近い街灯3本と空の明るさだけで陰影をつける
        vec3 E=vec3(0.);
        if(vLamp>-500.){
          bool direct=vLamp>uLampCount+4.;float b=floor(vLamp+.5);
          for(int k=-1;k<=1;k++){
            int ix=int(direct?b+float(k):mod(b+float(k),uLampCount));
            vec4 A=texelFetch(uLampTex,ivec2(ix,0),0);vec3 l=A.xyz-vP;float d2=dot(l,l);if(d2>A.w*A.w)continue;
            vec4 C=texelFetch(uLampTex,ivec2(ix,1),0);vec3 L=l/sqrt(d2);
            float win=sq(sat(1.-sq(d2/(A.w*A.w)))),prof=C.w<.5?lampProfile(L.y):1.;
            // 薄い葉は裏からの光も少し通す
            E+=C.rgb*(uLampGain*prof*win/(d2+.5)*(max(dot(N,L),0.)*.85+.10));
          }
        }
        vec3 c=alb*(E/PI+(ambientLight(N)+E*uBounce*.5)*ao+uFogGlow*.10*ao)+E*.0035*ao;
        #else
        Surf s;s.P=vP;s.N=N;s.V=V;s.albedo=alb*(1.-metal);s.rough=rough;s.F0=mix(vec3(.04),alb,metal);s.ao=ao;
        vec3 c=shade(s,vLamp,normalize(vF),false,-1,vFx.z);
        #endif
        float bl=1.;
        if(vFx.w>.01){float k=floor(vFx.w*255.+.5);
          bl=k<1.5?smoothstep(-.2,.7,sin(uTime*2.4+hash21(floor(vP.xz*.05))*6.28)):(k<2.5?step(.5,fract(uTime*1.1)):step(.5,fract(uTime*1.6+vLamp*.5)));}
        c+=alb*emis*bl;
        c+=alb*retroHead(vP)*vFx.x*34.;
        c=applyFog(c,vP,V);
        outColor=vec4(c,1.);
      }`})}function c4(e){return new fu({name:`panel-glass`,glslVersion:yt,defines:{...t4({nla:1,nlb:Math.min(4,e.nlb),heads:1})},uniforms:i4(),side:2,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:o4(!1),fragmentShader:`precision highp float;in vec3 vP;in vec3 vN;in vec3 vF;in vec2 vUv2;in vec4 vCol;in vec4 vFx;in float vLamp;flat in vec4 vMat;out vec4 outColor;
      ${w2}${T2}${n4}
      void main(){vec3 V=normalize(cameraPosition-vP),N=normalize(vN);if(dot(N,V)<0.)N=-N;
        float dirt=fbm2(vUv2*vec2(1.3,2.1));float edge=smoothstep(.10,.0,min(fract(vUv2.y),1.-fract(vUv2.y)));
        Surf s;s.P=vP;s.N=N;s.V=V;s.albedo=vec3(.10)*(.3+dirt);s.rough=.10+.18*dirt;s.F0=vec3(.045);s.ao=1.;
        vec3 c=shade(s,vLamp,normalize(vF),false,-1,0.);
        float nv=max(dot(N,V),.02);float a=.16+.16*dirt+.5*pow(1.-nv,4.);
        outColor=vec4(applyFog(c,vP,V),clamp(a,0.,.85));}`})}var l4={paint:{rough:.42,paint:!0,coat:1,coatRough:.045},roof:{rough:.42,paint:!0,coat:1,coatRough:.045},glass:{c:`#05080a`,rough:.04,mode:`glass`,coat:1,coatRough:.03},rubber:{c:`#0b0b0c`,rough:.62},plastic:{c:`#121315`,rough:.52},trim:{c:`#060708`,rough:.3,coat:1,coatRough:.06},black:{c:`#030303`,rough:.85},under:{c:`#070707`,rough:.95},liner:{c:`#1b1b1d`,rough:.95},gap:{c:`#020202`,rough:.95},frit:{c:`#040404`,rough:.35},chrome:{c:`#d9dcdf`,rough:.12,metal:1},steel:{c:`#7e8083`,rough:.38,metal:.9},mirror:{c:`#aeb6ba`,rough:.03,metal:1},housing:{c:`#6a6d72`,rough:.24,metal:.95},tailhousing:{c:`#3a0506`,rough:.22,metal:.3},lens:{c:`#ffffff`,rough:.05,mode:`lens`,coat:1,coatRough:.03},lensred:{c:`#7a0407`,rough:.06,mode:`lensred`,coat:1,coatRough:.035},projector:{c:`#1a2026`,rough:.05,coat:1,coatRough:.03,emit:`uHead`,ec:`#e9f1ff`,ek:26},foglens:{c:`#8b9094`,rough:.08,metal:.6,coat:1,coatRough:.04},drl:{c:`#c8ced4`,rough:.3,emit:`uHead`,ec:`#dfeaff`,ek:6},tail:{c:`#4a0406`,rough:.25,emit:`uTail`,ec:`#ff0f07`,ek:3},brake:{c:`#5a0508`,rough:.2,emit:`uBrake`,ec:`#ff1008`,ek:9},brake3:{c:`#5a0508`,rough:.2,emit:`uBrake`,ec:`#ff1008`,ek:11},turn:{c:`#cc7a10`,rough:.2,emit:`uTurn`,ec:`#ff7a10`,ek:9},reverse:{c:`#b8b8b8`,rough:.18,emit:`uReverse`,ec:`#ffffff`,ek:7},reflector:{c:`#7a0608`,rough:.15,coat:1,coatRough:.05},copper:{c:`#3a1c0c`,rough:.5},mesh:{c:`#1a1b1e`,rough:.45,metal:.5},antenna:{c:`#080808`,rough:.5},platelamp:{c:`#ffffff`,rough:.4,emit:`uTail`,ec:`#fff2dc`,ek:5},dash:{c:`#17181a`,rough:.78},seat:{c:`#141518`,rough:.92},meter:{c:`#020202`,rough:.4},screen:{c:`#04060a`,rough:.25,emit:`one`,ec:`#2d4f74`,ek:.35},knob:{c:`#c6c8ca`,rough:.2,metal:.9},rearview:{c:`#8e979c`,rough:.03,metal:1},leather:{c:`#0d0d0e`,rough:.55},red:{c:`#8e0c0c`,rough:.5},card:{c:`#5a4026`,rough:.9},tape:{c:`#86704a`,rough:.35},suit:{c:`#1c2333`,rough:.85},visor:{c:`#050505`,rough:.1,coat:1,coatRough:.05},rim:{c:`#b9bcc0`,rough:.3,metal:.85,coat:.6,coatRough:.1},tire:{c:`#0a0a0a`,rough:.86},disc:{c:`#83868a`,rough:.32,metal:.95},caliper:{c:`#8f0f10`,rough:.4,coat:.6,coatRough:.15},cap:{c:`#101113`,rough:.35,metal:.4}},u4=`
  #ifdef USE_VC
  in vec4 color;
  #endif
  out vec3 vP;out vec3 vN;out float vAO;out vec3 vL;out vec2 vU;
  void main(){
    vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vL=position;
    vN=normalize(mat3(modelMatrix)*normal);
    #ifdef USE_VC
    vAO=color.r;
    #else
    vAO=1.;
    #endif
    #ifdef USE_MAP
    vU=uv;
    #endif
    gl_Position=projectionMatrix*viewMatrix*w;
  }`,d4=`
  precision highp float;
  in vec3 vP;in vec3 vN;in float vAO;in vec3 vL;in vec2 vU;out vec4 outColor;
  uniform samplerCube uCarEnv;uniform float uTime;
  uniform vec3 uColor,uBody,uFlip,uFwd,uEmitC;uniform float uRough,uMetal,uCoat,uCoatRough,uFlake,uLampAt,uInterior,uEmitK,uEnvGain;uniform int uSelf;
  #ifdef EMIT
  uniform float EMIT;
  #endif
  #ifdef USE_MAP
  uniform sampler2D uMap;uniform float uMapEmit;
  #endif
  ${w2}
  #define COAT 1
  ${T2}
  vec3 env(vec3 R,float lod){return textureLod(uCarEnv,vec3(-R.x,R.yz),lod).rgb*uEnvGain;}
  void main(){
    vec3 V=normalize(cameraPosition-vP),N=normalize(vN);
    if(!gl_FrontFacing)N=-N;
    float ao=vAO*vAO*.35+vAO*.65;
    vec3 Ng=N;
    #ifdef PAINT
      vec3 base=uBody;
      float fz=pow(1.-max(dot(N,V),0.),2.2);
      base=mix(base,uFlip,fz*.75);
      // メタリックの粒。近くでだけ見える
      float dist=length(cameraPosition-vP);
      float sp=smoothstep(5.5,1.2,dist)*uFlake;
      if(sp>0.){vec2 h=hash22(floor(vL.xz*900.)+floor(vL.y*900.)*17.3)-.5;N=normalize(N+vec3(h.x,hash21(floor(vL.xy*900.))-.5,h.y)*.075*sp);}
      float metal=.18+uFlake*.62;float rough=mix(.50,uRough,uFlake);base*=.80;
    #else
      vec3 base=uColor;float metal=uMetal,rough=uRough;
    #endif
    #ifdef GRILLE
      vec2 hq=vec2(vL.x,vL.y)*62.;hq=vec2(hq.x*1.1547,hq.y+mod(floor(hq.x*1.1547),2.)*.5);vec2 hf=abs(fract(hq)-.5);
      float he=abs(max(hf.x*1.5+hf.y,hf.y*2.)-1.);float hw=fwidth(hq.x)*1.6;
      if(he>.26+hw*.0&&hw<.8)discard;
    #endif
    #ifdef USE_MAP
      vec4 mp=texture(uMap,vU);if(mp.a<.4)discard;base*=mp.rgb;
    #endif
    // 画素より細い面取りで反射がちらつかないよう、法線が急に変わるところだけ粗くする
    vec3 nx=dFdx(vN),ny=dFdy(vN);float ks=clamp(.5*(dot(nx,nx)+dot(ny,ny))-.002,0.,.2);
    float coatRough=uCoatRough,edge=1.;
    if(ks>0.){rough=pow(min(pow(rough,4.)+ks,1.),.25);coatRough=pow(min(pow(coatRough,4.)+ks,1.),.25);edge=1.-4.*ks;}
    Surf s;s.P=vP;s.N=N;s.V=V;s.albedo=base*(1.-metal);s.rough=rough;s.F0=mix(vec3(.04),base,metal);s.ao=ao;s.Nc=Ng;s.coat=uCoat;s.coatRough=coatRough;
    Lit o;o.diff=vec3(0.);o.spec=vec3(0.);o.amb=vec3(0.);o.coat=vec3(0.);o.occ=1.;
    addLamps(s,uLampAt,uFwd,false,o);
    addCars(s,o,uSelf);
    float nv=max(dot(Ng,V),.02);
    vec3 R=reflect(-V,Ng);
    float so=sat(pow(nv+ao,1.5)-1.+ao);
    // 路面の照り返し
    float down=sat(-N.y*.6+.4);
    vec3 irr=env(N,6.)*.55+o.amb*(.22+1.1*down)*(1.+uInterior);
    vec3 c=s.albedo*(o.diff/PI+irr*ao)+o.spec*mix(.4,1.,ao);
    c+=env(reflect(-V,N),1.+rough*5.5)*envBRDF(s.F0,rough,nv)*so;
    float Fc=uCoat*(.04+.96*edge*pow(1.-nv,5.));
    c=c*(1.-Fc)+o.coat*mix(.25,1.,so)+env(R,coatRough*9.)*Fc*so;
    #ifdef EMIT
      float ndv=pow(max(dot(Ng,V),0.),.35);
      c+=uEmitC*(uEmitK*EMIT*mix(.35,1.,ndv));
    #endif
    #ifdef USE_MAP
      c+=mp.rgb*uMapEmit;
    #endif
    vec3 fogged=applyFog(c,vP,V);
    #if MODE==1
      // 窓: 反射だけを足し、奥は少し暗くする
      vec3 g=o.coat+env(R,.4)*(.045+.955*pow(1.-nv,5.))*so;
      float a=.60+.36*pow(1.-nv,3.);
      outColor=vec4(applyFog(g,vP,V)+uColor*.05,a);
    #elif MODE==2
      vec3 g=o.coat+env(R,.4)*(.04+.96*pow(1.-nv,5.))*so;
      outColor=vec4(min(g,vec3(300.)),.04);
    #elif MODE==3
      vec3 g=o.coat+env(R,.4)*(.045+.955*pow(1.-nv,5.))*so+uColor*(o.diff/PI+irr)*.35;
      outColor=vec4(min(g,vec3(300.)),.42);
    #else
      outColor=vec4(fogged,0.);
    #endif
  }`,f4={opaque:0,glass:1,lens:2,lensred:3};function p4(e,t,n,r=!0,i={}){let a={...l4[e]??{c:`#ff00ff`,rough:.5},...i},o=new K(a.c??`#ffffff`),s={...t4({nla:Math.min(2,n.nla),nlb:Math.max(2,Math.min(5,n.nlb-2)),heads:1}),MODE:f4[a.mode??`opaque`]};r&&(s.USE_VC=1),a.paint&&(s.PAINT=1),e===`mesh`&&(s.GRILLE=1),a.emit&&a.emit!==`one`&&(s.EMIT=a.emit),a.emit===`one`&&(s.EMIT=`uOne`);let c=new fu({name:`car-${e}`,glslVersion:yt,defines:s,vertexShader:u4,fragmentShader:d4,side:a.double?2:0,uniforms:{...i4(),...t,uOne:{value:1},uColor:{value:o},uRough:{value:a.rough},uMetal:{value:a.metal??0},uCoat:{value:a.coat??0},uCoatRough:{value:a.coatRough??.1},uEmitC:{value:new K(a.ec??`#000`)},uEmitK:{value:a.ek??0}}});return a.mode&&a.mode!==`opaque`&&(c.transparent=!0,c.depthWrite=!1,c.blending=5,c.blendSrc=201,c.blendDst=205,c.blendSrcAlpha=200,c.blendDstAlpha=201),c}function m4(e,t,n,r={}){let i=p4(`plastic`,t,n,!1,{c:`#ffffff`,rough:r.rough??.4,metal:r.metal??0,coat:r.coat??.4,coatRough:.12});return i.defines={...i.defines,USE_MAP:1},i.uniforms.uMap={value:e},i.uniforms.uMapEmit={value:r.emit??0},i.polygonOffset=!0,i.polygonOffsetFactor=-2,i.polygonOffsetUnits=-2,i}function h4(e,t){e.uBody.value.set(t.base),e.uFlip.value.set(t.flip??t.base),t.flip||e.uFlip.value.multiplyScalar(.72),e.uFlake.value=t.metallic??.5}var g4={jp:`"KNoto","Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans JP",sans-serif`,en:`"KBarlow","Helvetica Neue",Arial,sans-serif`,led:`"KDot","KNoto",monospace`,dela:`"KDela","KNoto","Hiragino Kaku Gothic ProN",sans-serif`,yuji:`"KYuji","Hiragino Mincho ProN","Yu Mincho",serif`,rock:`"KRock","KNoto",sans-serif`},_4=[{k:`h`,t:`瀬凪工業`,s:`SENAGI`,bg:`#e9f3f7`,fg:`#0b4f86`,a:3.2,f:`jp`,c:`#bcd9ea`},{k:`h`,t:`暁野自動車`,s:`AKENO MOTOR`,bg:`#a8101c`,fg:`#fff4ea`,a:3.6,f:`jp`,c:`#ff5a48`},{k:`h`,t:`ほしぞら銀行`,bg:`#0c2a6a`,fg:`#ffffff`,a:3.8,f:`rock`,c:`#6a8dff`},{k:`h`,t:`月光製薬`,bg:`#07140f`,fg:`#7dffbf`,a:2.9,f:`dela`,st:`tube`,c:`#5dffb0`},{k:`h`,t:`夜鳴き珈琲`,bg:`#2a1408`,fg:`#ffc27a`,a:3.3,f:`yuji`,st:`tube`,c:`#ffab5e`},{k:`h`,t:`ラジオ深夜便 88.0`,bg:`#12021c`,fg:`#ff6adf`,a:4.2,f:`rock`,st:`tube`,c:`#ff58d8`},{k:`h`,t:`零式タイヤ`,s:`ZEROSHIKI TIRE`,bg:`#ffd21a`,fg:`#141414`,a:3.2,f:`dela`,c:`#ffd75a`},{k:`h`,t:`東湾倉庫`,bg:`#f1ede2`,fg:`#123c2c`,a:3,f:`jp`,c:`#f1ead6`},{k:`h`,t:`KEI-64`,s:`六十四馬力`,bg:`#04060c`,fg:`#6fe3ff`,a:2.6,f:`en`,st:`tube`,c:`#5fd8ff`},{k:`h`,t:`雷光電池`,bg:`#f4f4ee`,fg:`#d3161c`,a:2.8,f:`dela`,c:`#ffe9e0`},{k:`h`,t:`オキノ石油`,bg:`#e6541a`,fg:`#fff8ee`,a:3.4,f:`jp`,c:`#ff8446`},{k:`h`,t:`夜の牛乳`,bg:`#0c1b3a`,fg:`#eef6ff`,a:2.7,f:`rock`,c:`#a9c9ff`},{k:`v`,t:`ホテル`,s:`満`,bg:`#2a0620`,fg:`#ff7ac4`,a:.3,f:`rock`,st:`tube`,c:`#ff66b8`},{k:`v`,t:`カラオケ`,bg:`#e21b2d`,fg:`#ffffff`,a:.27,f:`dela`,c:`#ff5a5a`},{k:`v`,t:`居酒屋`,bg:`#fff3da`,fg:`#a3150f`,a:.32,f:`yuji`,c:`#ffe2b4`},{k:`v`,t:`焼肉`,bg:`#1a0503`,fg:`#ff5a2a`,a:.42,f:`dela`,st:`tube`,c:`#ff5426`},{k:`v`,t:`薬`,bg:`#f2f7f4`,fg:`#0a7a3c`,a:.62,f:`jp`,c:`#d8ffe6`},{k:`v`,t:`歯科`,bg:`#eef7fb`,fg:`#136a9a`,a:.42,f:`jp`,c:`#cfeeff`},{k:`v`,t:`麺処`,bg:`#c41414`,fg:`#ffe9b0`,a:.42,f:`yuji`,c:`#ff6a4a`},{k:`v`,t:`質`,bg:`#10307c`,fg:`#ffffff`,a:.62,f:`jp`,c:`#6c8cff`},{k:`v`,t:`サウナ`,bg:`#03140f`,fg:`#62ffd8`,a:.32,f:`rock`,st:`tube`,c:`#54ffd0`},{k:`v`,t:`囲碁将棋`,bg:`#fbf6e8`,fg:`#1c1c1c`,a:.25,f:`jp`,c:`#fff0cc`},{k:`v`,t:`学習塾`,bg:`#ffffff`,fg:`#0d49a8`,a:.32,f:`jp`,c:`#e2ecff`},{k:`v`,t:`珈琲`,bg:`#2b1609`,fg:`#ffd9a4`,a:.42,f:`yuji`,c:`#d99a5c`},{k:`v`,t:`寿司`,bg:`#0b2a55`,fg:`#ffffff`,a:.42,f:`yuji`,c:`#7ba4ff`},{k:`v`,t:`不動産`,bg:`#f7d917`,fg:`#101010`,a:.32,f:`jp`,c:`#ffe45a`}],v4=_4.map(e=>e.t+(e.s??``)).join(``);async function y4(e){typeof document<`u`&&document.fonts&&await Promise.all([[`700 40px KNoto`,e],[`900 40px KNoto`,e],[`600 40px KBarlow`,`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`],[`400 40px KDot`,e],[`400 40px KDela`,e],[`400 40px KYuji`,e],[`400 40px KRock`,e]].map(([e,t])=>document.fonts.load(e,t).catch(()=>[])))}var b4=(e,t,n,r,i,a)=>{e.font=`${n} ${i}px ${r}`;let o=e.measureText(t).width,s=o>a?i*a/o:i;return e.font=`${n} ${s}px ${r}`,s};function x4(e,t,n,r,i,a){e.save(),e.beginPath(),e.rect(n,r,i,a),e.clip(),e.fillStyle=t.bg,e.fillRect(n,r,i,a);let o=t.st===`tube`;if(!o){let o=t.k===`v`?3:Math.round(i/a*3);for(let s=0;s<o;s++){let c=(t.k,e.createLinearGradient(n+i*s/o,0,n+i*(s+1)/o,0));c.addColorStop(0,`rgba(0,0,0,.16)`),c.addColorStop(.5,`rgba(255,255,255,.10)`),c.addColorStop(1,`rgba(0,0,0,.16)`),e.fillStyle=c,e.fillRect(n+i*s/o,r,i/o+1,a)}}let s=g4[t.f??`jp`],c=t.f===`jp`?`900`:t.f===`en`?`700`:`400`;e.textAlign=`center`,e.textBaseline=`middle`;let l=(n,r,i)=>{if(o){e.shadowColor=t.fg,e.lineJoin=`round`,e.lineWidth=3,e.strokeStyle=t.fg;for(let t of[26,12])e.shadowBlur=t,e.strokeText(n,r,i);e.shadowBlur=0,e.globalAlpha=.28,e.fillStyle=t.fg,e.fillText(n,r,i),e.globalAlpha=1,e.lineWidth=1.6,e.strokeStyle=`#fff`,e.strokeText(n,r,i)}else e.fillStyle=t.fg,e.fillText(n,r,i)};if(t.k===`h`){let o=t.s?a*.56:a*.62;b4(e,t.t,c,s,o,i*.88),l(t.t,n+i/2,r+a*(t.s?.42:.52)),t.s&&(b4(e,t.s,`700`,t.s.match(/[A-Z]/)?g4.en:g4.jp,a*.19,i*.8),l(t.s,n+i/2,r+a*.83))}else{let o=[...t.t],u=Math.min(a*(t.s?.8:.92)/o.length,i*.98);e.font=`${c} ${u*.84}px ${s}`;let d=r+(a*(t.s?.84:1)-u*o.length)/2+u/2;o.forEach((t,r)=>{t===`ー`?(e.save(),e.translate(n+i/2,d+r*u),e.rotate(Math.PI/2),l(t,0,0),e.restore()):l(t,n+i/2,d+r*u)}),t.s&&(e.font=`900 ${i*.5}px ${g4.jp}`,e.fillStyle=`#ff3a2a`,e.fillText(t.s,n+i/2,r+a*.91))}e.lineWidth=Math.max(3,i*.012),e.strokeStyle=o?t.fg:`rgba(255,255,255,.55)`,e.strokeRect(n+3,r+3,i-6,a-6),e.restore()}var S4={green:`#00693c`,blue:`#0a4aa0`,white:`#eef0ee`,yellow:`#f2b90f`},C4=(e,t,n,r,i,a)=>{e.beginPath(),e.roundRect(t,n,r,i,a)};function w4(e,t,n,r,i,a=S4.green){let o=r*(i.length>2?1.18:1),s=i=>{e.beginPath(),e.moveTo(t+i+r*.12,n+i),e.lineTo(t+o-i-r*.12,n+i),e.quadraticCurveTo(t+o-i,n+i,t+o-i,n+i+r*.12),e.lineTo(t+o-i,n+r*.56),e.quadraticCurveTo(t+o-i,n+r*.84,t+o/2,n+r-i),e.quadraticCurveTo(t+i,n+r*.84,t+i,n+r*.56),e.lineTo(t+i,n+i+r*.12),e.quadraticCurveTo(t+i,n+i,t+i+r*.12,n+i),e.closePath()};return s(0),e.fillStyle=`#f4f6f3`,e.fill(),s(r*.065),e.fillStyle=a,e.fill(),e.fillStyle=`#f4f6f3`,e.textAlign=`center`,e.textBaseline=`middle`,b4(e,i,`700`,g4.en,r*.66,o*.78),e.fillText(i,t+o/2,n+r*.47),o}function T4(e){let t=Math.max([...e.name??``].length,(e.nameEn?.length??0)*.3),n=.65+(e.route?1.35:0)+(e.arrow&&e.arrow!==`none`?1.05:0)+Math.max(1.7,t*.86);return[Math.min(5.8,Math.max(e.exit?4.2:2.6,n)),2.25+(e.dist?.5:0)]}var E4=e=>{let t=new Tl(e);return t.colorSpace=pt,t.anisotropy=8,t},e3=(e,t)=>{let n=document.createElement(`canvas`);return n.width=Math.round(e),n.height=Math.round(t),[n,n.getContext(`2d`)]};function t3(e,t,n){let[r,i]=e3(t*200,n*200);return function(e,t,n,r,i,a){let o=t.color??`green`,s=o===`white`||o===`yellow`?`#10231a`:`#f4f6f3`;e.fillStyle=o===`green`?`#00693c`:S4[o],e.fillRect(n,r,i,a),e.lineWidth=a*.028,e.strokeStyle=s,C4(e,n+a*.04,r+a*.04,i-a*.08,a-a*.08,a*.09),e.stroke();let c=a*.13,l=n+c,u=a*.42,d=t.arrow&&t.arrow!==`none`,f=t.dist?a*.24:0,p=a-f;if(t.route){let n=p*.62,i=w4(e,l,r+(p-n)/2+a*.02,n,t.route,S4[o===`white`||o===`yellow`?`green`:o]);l+=i+c*.8}let m=n+i-c-(d?u+c*.4:0);if(e.fillStyle=s,e.textBaseline=`middle`,t.name){e.textAlign=`center`;let n=(l+m)/2;b4(e,t.name,`700`,g4.jp,p*(t.nameEn?.42:.5),m-l),e.fillText(t.name,n,r+p*(t.nameEn?.4:.52)),t.nameEn&&(b4(e,t.nameEn,`600`,g4.en,p*.23,m-l),e.fillText(t.nameEn,n,r+p*.77))}if(d&&function(e,t,n,r,i,a){if(i===`none`)return;let o={up:0,upright:45,right:90,down:180,left:-90,upleft:-45}[i];e.save(),e.translate(t,n),e.rotate(o*Math.PI/180),e.scale(r,r),e.fillStyle=a,e.beginPath(),e.moveTo(0,-.5),e.lineTo(.42,.02),e.lineTo(.42,.2),e.lineTo(.12,-.08),e.lineTo(.12,.5),e.lineTo(-.12,.5),e.lineTo(-.12,-.08),e.lineTo(-.42,.2),e.lineTo(-.42,.02),e.closePath(),e.fill(),e.restore()}(e,n+i-c-u/2,r+p/2,u,t.arrow,s),t.dist&&(e.textAlign=`center`,b4(e,t.dist,`700`,g4.jp,f*.86,i*.8),e.fillText(t.dist,n+i/2,r+a-f*.68)),t.exit){let o=a*.62,s=a*.24;e.fillStyle=`#f2b90f`,e.fillRect(n+i-o-c*.6,r+c*.6,o,s),e.fillStyle=`#10231a`,e.textAlign=`center`,b4(e,t.exit,`700`,g4.jp,s*.7,o*.9),e.fillText(t.exit,n+i-o/2-c*.6,r+c*.6+s*.52)}}(i,e,0,0,r.width,r.height),E4(r)}function n3(e,t,n,r,i){let a=Math.round(128*i/r),[o,s]=e3(128,a);s.fillStyle=`#000`,s.fillRect(0,0,128,a),s.fillStyle=`#fff`,s.textAlign=`center`,s.textBaseline=`middle`,(t?[e,t]:[e]).forEach((e,n)=>{let r=t?n===0?20:14:30;for(s.font=`400 ${r}px ${g4.led}`;s.measureText(e).width>124&&r>10;)r-=2,s.font=`400 ${r}px ${g4.led}`;s.fillText(e,64,t?a*(n===0?.31:.77):a/2)});let c=s.getImageData(0,0,128,a).data,[l,u]=e3(1024,a*8);u.fillStyle=`#030303`,u.fillRect(0,0,l.width,l.height);for(let e=0;e<a;e++)for(let t=0;t<128;t++){let r=c[(e*128+t)*4];u.fillStyle=r>90?n:`#0c0b09`,u.beginPath(),u.arc(t*8+4,e*8+4,r>90?3.5:2.2,0,7),u.fill()}return E4(l)}function r3(e){let[t,n]=e3(256,256);return n.clearRect(0,0,256,256),n.beginPath(),n.arc(128,128,126,0,7),n.fillStyle=`#d5141c`,n.fill(),n.beginPath(),n.arc(128,128,98,0,7),n.fillStyle=`#f3f4f2`,n.fill(),n.fillStyle=`#12337f`,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`700 130px ${g4.en}`,n.fillText(String(e),128,136),E4(t)}function i3(e){let t=e.k??Math.min(200,1024/e.w),[n,r]=e3(e.w*t,e.h*t),i=n.width,a=n.height;r.fillStyle=e.bg,r.fillRect(0,0,i,a),e.bar&&(r.fillStyle=e.bar,r.fillRect(0,a*.86,i,a*.14)),r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=e.fg;let o=0;e.icon&&(o=a*.92,r.fillStyle=e.bar??e.fg,C4(r,a*.14,a*.16,a*.62,a*.62,a*.12),r.fill(),r.fillStyle=e.bg,r.font=`700 ${a*.46}px ${g4.en}`,r.fillText(e.icon,a*.45,a*.49),r.fillStyle=e.fg);let s=(o+i)/2,c=(i-o)*.9,l=e.bar?.86:1;return b4(r,e.jp,`900`,g4[e.font??`jp`],a*l*(e.en?.52:.68),c),r.fillText(e.jp,s,a*l*(e.en?.4:.53)),e.en&&(b4(r,e.en,`600`,g4.en,a*l*.24,c),r.fillText(e.en,s,a*l*.8)),E4(n)}function a3(){let[e,t]=e3(256,256);return t.clearRect(0,0,256,256),t.beginPath(),t.arc(128,128,126,0,7),t.fillStyle=`#f3f4f2`,t.fill(),t.beginPath(),t.arc(128,128,118,0,7),t.fillStyle=`#cf1019`,t.fill(),t.fillStyle=`#f3f4f2`,t.fillRect(38,104,180,48),E4(e)}function o3(e,t,n,r){let[i,a]=e3(n*80,r*80),o=i.width,s=i.height;a.clearRect(0,0,o,s);let c=e*7919+13,l=()=>(c=c*16807%0x7fffffff)/0x7fffffff,u=n/t,d=(e,t,n)=>{let r=e*80,i=t*80,o=n?s*.02:s*.06,c=s*.96;a.save(),C4(a,r,o,i,c-o,s*.07),a.clip();let u=a.createLinearGradient(0,o,0,c);u.addColorStop(0,`#fffaf0`),u.addColorStop(.2,`#f7ead2`),u.addColorStop(.62,`#cdb592`),u.addColorStop(1,`#6f5d48`),a.fillStyle=u,a.fillRect(r,o,i,c-o),a.fillStyle=`rgba(30,36,52,.55)`,a.fillRect(r+i*.1,o+s*.24,i*.8,s*.34),a.fillStyle=`rgba(255,255,255,.9)`,a.fillRect(r,o+s*.05,i,s*.035),a.strokeStyle=`rgba(60,50,40,.7)`,a.lineWidth=2;for(let e=r+8;e<r+i;e+=25.6)a.beginPath(),a.moveTo(e,o+s*.12),a.lineTo(e,o+s*.25),a.stroke(),a.beginPath(),a.arc(e,o+s*.285,s*.03,0,7),a.stroke();let d=Math.round(t*(.4+l()*1.1));for(let e=0;e<d;e++){let e=r+i*(.1+.8*l()),t=l()<.55&&!n,o=c-s*(t?.36:.62)-s*.05*l(),u=s*.075;a.fillStyle=[`#1d1a1c`,`#2a2430`,`#241d18`,`#1b2230`,`#33241e`][Math.floor(l()*5)],a.beginPath(),a.arc(e,o,u,0,7),a.fill(),a.beginPath(),a.moveTo(e-u*1.9,c),a.quadraticCurveTo(e-u*2,o+u*1.3,e,o+u*1.05),a.quadraticCurveTo(e+u*2,o+u*1.3,e+u*1.9,c),a.fill()}n&&(a.fillStyle=`#20242a`,a.fillRect(r+i/2-3,o,6,c-o)),a.restore()};for(let e=0;e<t;e++){let n=(e+.5)*u;d(n-.65+.12,1.06,!0);let r=n+.65+.16,i=n+u-.65-.16;if(e<t-1){let e=(r+i)/2;d(r,e-r-.05,!1),d(e+.05,i-e-.05,!1)}}return d(.35,.5*u-.65-.51,!1),d(n-.5*u+.65+.16,.5*u-.65-.51,!1),E4(i)}var s3=[{t:`夜鳴き珈琲`,bg:`#2b1609`,fg:`#ffd9a4`,wall:`#6d4a2f`,items:[`#c98a4b`,`#f1e3c8`,`#5b3a22`,`#e7c28a`,`#8f5a33`],f:`yuji`},{t:`月光薬局`,bg:`#f3f8f5`,fg:`#0a7a3c`,wall:`#e9efea`,items:[`#ffffff`,`#e23b4a`,`#2f8fd8`,`#ffd23f`,`#3aa66b`,`#f28fb0`],f:`jp`},{t:`星のパン屋`,bg:`#f6e7c9`,fg:`#7a3b12`,wall:`#e8cfa2`,items:[`#d79a4e`,`#b8712e`,`#f0c98a`,`#8a4d1f`,`#fff3dc`],f:`rock`},{t:`ほしぞら書房`,bg:`#0f2450`,fg:`#ffffff`,wall:`#caa77a`,items:[`#d23c32`,`#2b5aa0`,`#efe9dc`,`#2f8a5b`,`#e0a62e`,`#5a3d7a`,`#222831`],f:`jp`},{t:`駅そば 星阪`,bg:`#7d0f12`,fg:`#ffe9b0`,wall:`#8a6a48`,items:[`#f7efe0`,`#b5342b`,`#3d2a1d`,`#d9b27a`],f:`yuji`},{t:`よりみち商店`,s:`24H`,bg:`#0b6fae`,fg:`#ffffff`,wall:`#eef3f5`,items:[`#ff8a1c`,`#e8313a`,`#2ea65a`,`#ffd53a`,`#2a7bd0`,`#ffffff`,`#8b5cc4`],f:`jp`},{t:`花と緑 ひなた`,bg:`#1f5b38`,fg:`#fff4e4`,wall:`#d8ddc8`,items:[`#e0567f`,`#f7b7c8`,`#3b7d3f`,`#f3d04e`,`#ffffff`,`#9a5fb8`,`#5fa35a`],f:`rock`},{t:`おみやげ処 梅`,bg:`#4b1b52`,fg:`#ffd98a`,wall:`#ead7b8`,items:[`#b0303c`,`#e8c25a`,`#f3efe6`,`#5a2f6b`,`#2f6b62`,`#d9783a`],f:`yuji`}],c3=s3.length,l3=(e,t)=>{let n=e%4/4,r=1-Math.floor(e/4)/2,i=1.5/2048;return t===`sign`?[n+i,r-.095,n+.25-i,r-i]:[n+i,r-.5+i,n+.25-i,r-.1]};s3.map(e=>e.t).join(``);var u3=e=>{let t=new Tl(e);return t.colorSpace=pt,t.anisotropy=8,t};function d3(e,t=`け`,n=`580`,r=`首都`){let[i,a]=e3(512,256);a.fillStyle=`#e9b800`,a.fillRect(0,0,512,256);let o=a.createLinearGradient(0,0,0,256);o.addColorStop(0,`rgba(255,255,255,.12)`),o.addColorStop(1,`rgba(0,0,0,.10)`),a.fillStyle=o,a.fillRect(0,0,512,256),a.strokeStyle=`rgba(80,60,0,.35)`,a.lineWidth=5,a.beginPath(),a.roundRect(7,7,498,242,16),a.stroke(),a.fillStyle=`#141414`,a.textAlign=`center`,a.textBaseline=`middle`,a.font=`700 62px ${g4.jp}`,a.fillText(r,188,54),a.font=`600 74px ${g4.en}`,a.fillText(n,318,57),a.font=`700 58px ${g4.jp}`,a.fillText(t,50,166),a.font=`700 160px ${g4.en}`;let s=e.length===4?`${e.slice(0,2)}-${e.slice(2)}`:e;a.save(),a.translate(292,170),a.scale(1.12,1),a.fillText(s,0,0),a.restore();for(let e of[118,394])a.beginPath(),a.arc(e,26,9,0,7),a.fillStyle=`#8d8f91`,a.fill(),a.beginPath(),a.arc(e,26,4,0,7),a.fillStyle=`#4c4e50`,a.fill();return u3(i)}var f3=(e,t)=>{let n=e.createLinearGradient(0,0,0,t);return n.addColorStop(0,`#ffffff`),n.addColorStop(.45,`#c3c9ce`),n.addColorStop(.55,`#7f868c`),n.addColorStop(1,`#dfe3e6`),n};function p3(e,t,n,r=`c`){let[i,a]=e3(t*3200,n*3200);a.clearRect(0,0,i.width,i.height),a.textBaseline=`middle`,a.textAlign=r===`l`?`left`:r===`r`?`right`:`center`,a.font=`italic 700 ${i.height*.86}px ${g4.en}`;let o=r===`l`?4:r===`r`?i.width-4:i.width/2;return a.fillStyle=f3(a,i.height),a.fillText(e,o,i.height*.54,i.width-8),u3(i)}var m3=new Tv().setMeshoptDecoder(C2),h3=new Map,g3=e=>{let t=h3.get(e);return t||(t=m3.loadAsync(e).then(e=>e.scene),h3.set(e,t),t.catch(()=>h3.delete(e))),t};async function _3(e,t,n=``){let r=e.model,[i,a,o,s]=await Promise.all([r.body,r.bodyLod??r.body,r.wheel,r.wheelLod??r.wheel].map(e=>g3(t+e+n)));return{body:i,bodyLod:a,wheel:o,wheelLod:s}}async function v3(e,t,n=``){let r=e.model,[i,a]=await Promise.all([g3(t+(r.bodyLod??r.body)+n),g3(t+(r.wheelLod??r.wheel)+n)]);return{body:i,bodyLod:i,wheel:a,wheelLod:a}}function y3(e){let t=e.wheelbase/2+e.frontOverhang;return e.lamps??{front:[e.width*.375,e.height*.485,t-.13],rear:[e.width*.42,e.height*.575,t-e.length+.02]}}var b3=class{root=new fi;chassis=new fi;u={uSelf:{value:-1},uLampAt:{value:0},uInterior:{value:0},uFwd:{value:new U(0,0,1)},uBody:{value:new K(`#aa1111`)},uFlip:{value:new K(`#aa1111`)},uFlake:{value:.5},uHead:{value:1},uTail:{value:1},uBrake:{value:0},uTurn:{value:0},uReverse:{value:0},uEnvGain:{value:1}};spec;wheels=[];steer=null;steerRest=new mn;driver=null;interior=null;exterior=[];mats=new Map;own=[];meterMesh=null;mirrorMesh=null;constructor(e,t,n){this.spec=t,this.u.uSelf.value=n.self,h4(this.u,n.color);let r={...this.u,uBody:{value:new K(n.color.roof??n.color.base)},uFlip:{value:new K(n.color.roof??n.color.flip??n.color.base).multiplyScalar(n.color.roof?.8:1)}},i=e=>{let t=this.mats.get(e);if(!t){let i=e===`rim`&&n.color.rim?{c:n.color.rim}:e===`caliper`&&n.color.accent?{c:n.color.accent}:{};t=p4(e,e===`roof`?r:this.u,n.quality,!0,i),this.mats.set(e,t),this.own.push(t)}return t},a=(n.lod?e.bodyLod:e.body).clone(!0),o={glass:23,lensred:22,lens:22};a.traverse(e=>{if(!e.isMesh)return;let t=e.material.name;e.material=i(t),e.renderOrder=o[t]??-2,t===`meter`&&(this.meterMesh=e),t===`rearview`&&(this.mirrorMesh=e)}),this.chassis.add(a),this.steer=a.getObjectByName(`steer`)??null,this.steer&&this.steerRest.copy(this.steer.quaternion);let s=a.getObjectByName(`emblem_steer`);this.steer&&s&&(a.updateMatrixWorld(!0),this.steer.attach(s)),this.driver=a.getObjectByName(`driver`)??null,this.interior=a.getObjectByName(`interior`)??null;let c=a.getObjectByName(`body`);c&&this.exterior.push(c);let l=d3(n.plate),u=function(e){let[t,n]=e3(256,256);if(n.clearRect(0,0,256,256),n.beginPath(),n.arc(128,128,120,0,7),n.fillStyle=f3(n,256),n.fill(),n.beginPath(),n.arc(128,128,102,0,7),n.fillStyle=e===`AKENO`?`#5a0c12`:`#0a2340`,n.fill(),n.save(),n.beginPath(),n.arc(128,128,102,0,7),n.clip(),n.fillStyle=n.strokeStyle=f3(n,256),e===`SENAGI`){n.lineWidth=13;for(let e=0;e<4;e++){n.beginPath();for(let t=20;t<=236;t+=4){let r=74+e*36+Math.sin(t/256*Math.PI*2+e*.5)*(22-e*6.5);t===20?n.moveTo(t,r):n.lineTo(t,r)}n.stroke()}}else if(e===`AKENO`){n.beginPath(),n.arc(128,150,46,Math.PI,0),n.fill();for(let e=-3;e<=3;e++)n.save(),n.translate(128,150),n.rotate(e*24*Math.PI/180),n.fillRect(-4.5,-96,9,38),n.restore();for(let e=0;e<3;e++)n.fillRect(38+e*18,160+e*19,180-e*36,9)}else n.font=`700 150px ${g4.en}`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e.slice(0,1),128,136);return n.restore(),u3(t)}(t.makerEn),d=(e,t,r)=>{let i=a.getObjectByName(e);if(!i)return;let o=new ru(i.userData.w,i.userData.h),s=m4(t,this.u,n.quality,r),c=new Ts(o,s);c.renderOrder=-1,i.add(c),this.own.push(o,s,t)};d(`plate_rear`,l,{rough:.45,emit:.1}),d(`plate_front`,l,{rough:.45}),d(`emblem_front`,u,{rough:.2,metal:.55,coat:1}),d(`emblem_rear`,u,{rough:.2,metal:.55,coat:1}),n.lod||d(`emblem_steer`,u,{rough:.3,metal:.55,coat:1});let f=a.getObjectByName(`name_rear`),p=a.getObjectByName(`maker_rear`);f&&d(`name_rear`,p3(t.nameEn,f.userData.w,f.userData.h,p?`l`:`c`),{rough:.2,metal:.8}),p&&d(`maker_rear`,p3(t.makerEn,p.userData.w,p.userData.h,`r`),{rough:.2,metal:.8}),this.root.add(this.chassis);let m=n.lod?e.wheelLod:e.wheel,h=t.body;for(let e of[!0,!1])for(let n of[1,-1]){let r=new fi;r.position.set(n*(e?h.trackFront:h.trackRear)/2,t.tires.radius,(e?1:-1)*(h.wheelbase/2));let a=new fi;n<0&&(a.rotation.y=Math.PI),r.add(a);let o=m.getObjectByName(`wheel`).clone(!0),s=[e?`caliper_front`:`caliper_rear`],c=[e?`disc_front`:`disc_rear`],l=new fi;l.add(o);for(let e of c){let t=m.getObjectByName(e);t&&l.add(t.clone(!0))}a.add(l);for(let e of s){let t=m.getObjectByName(e);t&&a.add(t.clone(!0))}a.traverse(e=>{e.isMesh&&(e.material=i(e.material.name),e.renderOrder=-2)}),this.root.add(r),this.wheels.push({hub:r,spin:l,front:e,side:n})}}setColor(e){h4(this.u,e);let t=this.mats.get(`roof`);t&&(t.uniforms.uBody.value.set(e.roof??e.base),t.uniforms.uFlip.value.set(e.roof??e.flip??e.base).multiplyScalar(e.roof?.8:e.flip?1:.72),t.uniforms.uFlake={value:e.roof?.1:e.metallic??.5}),(this.mats.get(`rim`)?.uniforms.uColor.value)?.set(e.rim??`#b9bcc0`),(this.mats.get(`caliper`)?.uniforms.uColor.value)?.set(e.accent??`#8f0f10`)}setPose(e,t,n,r){let i=this.root.matrix;i.set(-r.x,n.x,t.x,e.x,-r.y,n.y,t.y,e.y,-r.z,n.z,t.z,e.z,0,0,0,1),this.root.matrixAutoUpdate=!1,i.decompose(this.root.position,this.root.quaternion,this.root.scale),this.root.matrixWorldNeedsUpdate=!0,this.u.uFwd.value.copy(t)}setBody(e,t,n){this.chassis.rotation.set(t,0,e),this.chassis.position.y=n}setWheels(e,t,n){this.wheels.forEach((r,i)=>{r.hub.rotation.y=r.front?-e:0,r.spin.rotation.x=r.side>0?t[i]:-t[i],r.hub.position.y=this.spec.tires.radius+n[i]}),this.steer&&this.steer.quaternion.copy(this.steerRest).multiply(new mn().setFromAxisAngle(new U(0,0,1),e*this.spec.steering.ratio*.55))}setCockpit(e){this.driver&&(this.driver.visible=!e)}dispose(){this.own.forEach(e=>e.dispose())}},x3=Math.PI*2,S3=Math.PI*.75,C3=Math.PI*1.5,w3=1024,T3=300,E3=class{spec;car;own=[];gauge=null;screen=null;mirror=null;tach;speed;boost={x:186,y:160,r:104,min:-1,max:1.2};n={rpm:0,kmh:0,boost:-.6};slow=0;red;white;constructor(e,t,n,r){this.car=e,this.spec=t;let i=Math.ceil((t.engine.limiter+600)/1e3)*1e3;this.tach={x:512,y:160,r:138,min:0,max:i},this.speed={x:838,y:160,r:120,min:0,max:180},this.red=t.engine.redline,this.white=t.cockpit?.face===`white`;let a=(t,r,i)=>{let a=e.chassis.getObjectByName(t);if(!a)return null;let o=new ru(a.userData.w,a.userData.h),s=m4(r,e.u,n,{rough:.5,coat:0,emit:i}),c=new Ts(o,s);return c.renderOrder=-1,c.visible=!1,a.add(c),this.faces.push(c),this.own.push(o,s,r),c},o=(e,t)=>{let[n,r]=e3(e,t),i=new Tl(n);return i.colorSpace=pt,i.generateMipmaps=!0,i.minFilter=l,i.anisotropy=4,{c:r,t:i}},s=o(w3,T3);a(`meter_face`,s.t,.62)?this.gauge={...s,base:this.drawBase()}:s.t.dispose();let c=o(512,172);a(`screen_face`,c.t,.7)?this.screen=c:c.t.dispose();let u=e.chassis.getObjectByName(`mirror_face`);if(u){let e=u.userData.w,t=u.userData.h,n=new or(640,Math.round(640*t/e),{type:_,samples:r,generateMipmaps:!1}),i=new ru(e,t),a=new fu({name:`rearview`,glslVersion:yt,uniforms:{t:{value:n.texture},asp:{value:e/t}},vertexShader:`out vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;in vec2 v;out vec4 o;uniform sampler2D t;uniform float asp;
          void main(){vec3 c=min(texture(t,vec2(1.-v.x,v.y)).rgb,vec3(60.))*vec3(.62,.68,.72);
          vec2 p=(v-.5)*vec2(asp,1.);vec2 q=abs(p)-vec2(asp*.5-.20,.30);float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.10;
          c*=mix(1.,.05,smoothstep(-.02,.03,d));o=vec4(c+vec3(.0016),0.);}`}),o=new Ts(i,a);o.renderOrder=-1,o.visible=!1,u.add(o),this.faces.push(o);let s=new df(14.5,e/t,.2,1600);this.mirror={rt:n,cam:s},this.own.push(n,i,a)}}faces=[];on=!1;show(e){if(e!==this.on){this.on=e;for(let t of this.faces)t.visible=e}}ang(e,t){return S3+J((t-e.min)/(e.max-e.min),-.02,1.02)*C3}drawBase(){let[e,t]=e3(w3,T3),n=this.white,r=n?`#15181a`:`#eef1ee`,i=n?`#c8150d`:`#ff3a26`,a=t.createLinearGradient(0,0,0,T3);a.addColorStop(0,`#030405`),a.addColorStop(1,`#0a0c0e`),t.fillStyle=a,t.fillRect(0,0,w3,T3);let o=(e,a,o,s,c,l,u)=>{let d=t.createLinearGradient(0,e.y-e.r,0,e.y+e.r);d.addColorStop(0,`#8b9296`),d.addColorStop(.5,`#23272a`),d.addColorStop(1,`#5c6266`),t.fillStyle=d,t.beginPath(),t.arc(e.x,e.y,e.r,0,x3),t.fill();let f=t.createRadialGradient(e.x,e.y,e.r*.1,e.x,e.y,e.r*.96);n?(f.addColorStop(0,`#dfe9ea`),f.addColorStop(.75,`#cfdcdf`),f.addColorStop(1,`#8fa3a8`)):(f.addColorStop(0,`#0b0e10`),f.addColorStop(1,`#050607`)),t.fillStyle=f,t.beginPath(),t.arc(e.x,e.y,e.r*.955,0,x3),t.fill(),u!==void 0&&(t.strokeStyle=i,t.lineWidth=e.r*.075,t.beginPath(),t.arc(e.x,e.y,e.r*.87,this.ang(e,u),this.ang(e,e.max)),t.stroke());let p=Math.round((e.max-e.min)/o);for(let c=0;c<=p;c++){let d=e.min+c*o,f=Math.abs(d/a-Math.round(d/a))<1e-6,p=this.ang(e,d),m=f?.15:.075;t.strokeStyle=u!==void 0&&d>=u-1e-6&&!n?`#fff`:r,t.lineWidth=f?e.r*.03:e.r*.014,t.beginPath(),t.moveTo(e.x+Math.cos(p)*e.r*.91,e.y+Math.sin(p)*e.r*.91),t.lineTo(e.x+Math.cos(p)*e.r*(.91-m),e.y+Math.sin(p)*e.r*(.91-m)),t.stroke(),f&&(t.fillStyle=u!==void 0&&d>=u-1e-6?i:r,t.font=`italic 600 ${l}px ${g4.en}`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(s(d),e.x+Math.cos(p)*e.r*.625,e.y+Math.sin(p)*e.r*.625+1))}t.fillStyle=r,t.globalAlpha=.75,t.font=`500 ${Math.round(l*.62)}px ${g4.en}`,t.fillText(c,e.x,e.y+e.r*.36),t.globalAlpha=1};o(this.tach,1e3,200,e=>String(e/1e3),`x1000r/min`,33,this.red),o(this.speed,20,10,e=>String(e),`km/h`,23),o(this.boost,.5,.1,e=>e===0?`0`:e.toFixed(1).replace(`0.`,`.`),`x100kPa`,21),t.fillStyle=n?`#c8150d`:`#ff5a22`,t.font=`600 17px ${g4.en}`,t.fillText(this.spec.engine.turbo===!1?`VACUUM`:`TURBO`,this.boost.x,this.boost.y-this.boost.r*.3),t.strokeStyle=`#2bd66a`,t.fillStyle=`#2bd66a`,t.lineWidth=3,t.beginPath(),t.arc(346,54,9,Math.PI*.5,Math.PI*1.5,!0),t.closePath(),t.fill();for(let e=0;e<3;e++)t.beginPath(),t.moveTo(338,47+e*7),t.lineTo(326,50+e*7),t.stroke();return e}needle(e,t,n,r){e.save(),e.translate(t.x,t.y),e.rotate(this.ang(t,n)),e.fillStyle=`rgba(0,0,0,.35)`,e.beginPath(),e.moveTo(-t.r*.2,5),e.lineTo(t.r*.84,4),e.lineTo(t.r*.84,6),e.lineTo(-t.r*.2,11),e.fill(),e.fillStyle=r,e.shadowColor=r,e.shadowBlur=this.white?0:9,e.beginPath(),e.moveTo(-t.r*.2,-t.r*.032),e.lineTo(t.r*.85,-t.r*.01),e.lineTo(t.r*.85,t.r*.01),e.lineTo(-t.r*.2,t.r*.032),e.closePath(),e.fill(),e.restore();let i=e.createRadialGradient(t.x-3,t.y-4,1,t.x,t.y,t.r*.15);i.addColorStop(0,`#4a4f53`),i.addColorStop(1,`#0a0b0c`),e.fillStyle=i,e.beginPath(),e.arc(t.x,t.y,t.r*.14,0,x3),e.fill()}update(e,t,n){if(!this.on)return;let r=this.n,i=1-Math.exp(-22*t);if(r.rpm+=(e.rpm-r.rpm)*i,r.kmh+=(e.kmh-r.kmh)*i,r.boost+=((e.boost>.02?e.boost*.92:-.68*(1-e.throttle))-r.boost)*(1-Math.exp(-14*t)),this.gauge){let{c:t,t:n,base:i}=this.gauge,a=this.tach,o=this.white?`#d0200f`:`#ff5a22`,s=e.rpm>this.red-250;t.drawImage(i,0,0),t.fillStyle=`#050607`,t.beginPath(),t.roundRect(a.x-23,a.y+62,46,54,5),t.fill(),t.fillStyle=`#ffb52e`,t.font=`700 52px ${g4.en}`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e.gear<0?`R`:String(e.gear),a.x,a.y+91),t.fillStyle=s?`#ff2a14`:`#2a0906`,t.shadowColor=`#ff2a14`,t.shadowBlur=s?26:0,t.beginPath(),t.arc(672,48,13,0,x3),t.fill(),t.shadowBlur=0,this.needle(t,this.boost,r.boost,o),this.needle(t,this.speed,r.kmh,o),this.needle(t,a,r.rpm,o),n.needsUpdate=!0}if(this.slow-=t,this.screen&&this.slow<=0){this.slow=1/15;let{c:e,t}=this.screen;e.fillStyle=`#020606`,e.fillRect(0,0,512,172),e.fillStyle=`#7ff2d2`,e.textBaseline=`middle`,e.font=`34px ${g4.led}`,e.textAlign=`left`;let r=e.measureText(n.title).width,i=r>480?16-performance.now()/22%(r+80):16;if(e.fillText(n.title,i,36),r>480&&e.fillText(n.title,i+r+80,36),e.textAlign=`right`,e.font=`52px ${g4.led}`,e.fillText(n.clock,498,122),n.bars)for(let t=0;t<n.bars.length;t++){let r=Math.round(n.bars[t]*9);for(let n=0;n<9;n++)e.globalAlpha=n<r?1:.1,e.fillRect(16+t*24,152-n*9,20,6)}e.globalAlpha=1,t.needsUpdate=!0}}renderMirror(e,t,n,r,i){if(!this.on||!this.mirror)return;let{rt:a,cam:o}=this.mirror,s=this.spec.body,c=s.length-s.frontOverhang-s.wheelbase/2;o.position.copy(n).addScaledVector(r,-c+.35).addScaledVector(i,s.height*.78),o.up.copy(i),o.lookAt(e6.copy(o.position).addScaledVector(r,-10).addScaledVector(i,-.42)),o.updateMatrixWorld();let l=e.getRenderTarget(),u=Q.uPixel.value.x,d=Q.uPixel.value.y,f=this.car.root.visible;this.car.root.visible=!1,Q.uPixel.value.set(1/a.width,1/a.height),e.setRenderTarget(a),e.clear(),e.render(t,o),e.setRenderTarget(l),this.car.root.visible=f,Q.uPixel.value.set(u,d)}dispose(){this.own.forEach(e=>e.dispose())}},e6=new U,t6=()=>({throttle:0,brake:0,steer:0,handbrake:0}),n6=9.81,r6=1.2,i6=1/240,a6=e=>{let t=1.62*e;return Math.sin(1.42*Math.atan(t-.28*(t-Math.atan(t))))/.9985},o6=.115,s6=Math.tan(7.2*l0),c6=class{spec;track;assist={auto:!0,tcs:!0,abs:!0,stability:.6};x=0;y=0;z=0;s=0;t=0;fx=0;fz=1;vx=0;vy=0;r=0;w=[0,0,0,0];wheelAngle=[0,0,0,0];load=[0,0,0,0];slip=[0,0,0,0];slipRatio=[0,0,0,0];slipAngle=[0,0,0,0];alphaLag=[0,0,0,0];steer=0;rpm=950;gear=1;boost=0;clutch=1;throttle=0;brake=0;shiftT=0;nextGear=1;cut=0;shiftHold=0;locked=!1;roll=0;pitch=0;heave=0;vr=0;vp=0;vh=0;ax=0;ay=0;axF=0;ayF=0;draft=0;powerScale=1;gripScale=1;contacts=[];scrape=0;shifted=0;blowoff=0;a;b;Iz;tp=y0();pj={s:0,t:0};halfL;halfW;awd;centerOff;up={x:0,y:1,z:0};constructor(e,t){this.spec=e,this.track=t;let n=e.body;this.a=n.wheelbase*(1-n.frontWeight),this.b=n.wheelbase*n.frontWeight,this.Iz=n.mass*n.wheelbase*n.wheelbase*n.yawInertia,this.awd=e.drive===`4WD`,this.halfL=n.length/2,this.halfW=n.width/2,this.centerOff=this.a+n.frontOverhang-n.length/2}get driveW(){let e=(this.w[0]+this.w[1])/2;return this.awd?(e+(this.w[2]+this.w[3])/2)/2:e}driveSlip(e){let t=this.slipRatio,n=Math.max(t[0]*e,t[1]*e);return this.awd?Math.max(n,t[2]*e,t[3]*e):n}get speed(){return Math.hypot(this.vx,this.vy)}get kmh(){return Math.abs(this.vx)*3.6}get ratio(){let e=this.spec.transmission;return(this.gear>0?e.gears[this.gear-1]:this.gear<0?-e.reverse:0)*e.final}reset(e,t,n=0){let r=this.track.sample(e,this.tp);this.s=r===this.tp?(e%this.track.length+this.track.length)%this.track.length:e,this.t=t,this.x=r.x+r.rx*t,this.y=r.y+r.ry*t,this.z=r.z+r.rz*t;let i=Math.hypot(r.tx,r.tz);this.fx=r.tx/i,this.fz=r.tz/i,this.vx=n,this.vy=0,this.r=0,this.steer=0;for(let e=0;e<4;e++)this.w[e]=n/this.spec.tires.radius,this.alphaLag[e]=0,this.slip[e]=0;this.gear=1,this.rpm=this.spec.engine.idle,this.boost=0,this.shiftT=0,this.locked=!1,this.clutch=1,this.roll=this.pitch=this.heave=this.vr=this.vp=this.vh=0,this.axF=this.ayF=this.ax=this.ay=0,this.contacts.length=0,this.scrape=0,n>8&&(this.gear=this.bestGear(),this.rpm=this.wheelRpm(this.gear),this.locked=!0),this.updateSurface()}torqueAt(e){let t=this.spec.engine.torque;if(e<=t[0][0])return t[0][1];for(let n=1;n<t.length;n++)if(e<=t[n][0])return d0(t[n-1][1],t[n][1],(e-t[n-1][0])/(t[n][0]-t[n-1][0]));return 0}wheelRpm(e){let t=this.spec.transmission;return this.vx/this.spec.tires.radius*t.gears[e-1]*t.final*60/(Math.PI*2)}bestGear(){let e=this.spec.transmission,t=1,n=-1;for(let r=1;r<=e.gears.length;r++){let i=this.wheelRpm(r);if(i>this.spec.engine.redline)continue;let a=this.torqueAt(Math.max(i,1500))*e.gears[r-1];a>n&&(n=a,t=r)}return n<0?e.gears.length:t}shift(e){if(this.shiftT>0)return;let t=this.gear+e;t>this.spec.transmission.gears.length||t<-1||e<0&&this.gear===1&&Math.abs(this.vx)>2||e<0&&t>=1&&this.wheelRpm(t)>this.spec.engine.limiter+250||(this.nextGear=t===0?e>0?1:-1:t,this.shiftT=this.spec.transmission.shiftTime,this.shifted=e,e>0&&this.throttle>.5&&this.boost>.5&&(this.blowoff=1),this.locked=!1)}idle(e,t){let n=this.spec.engine,r=e>.05?d0(n.idle,n.limiter*.96,e):n.idle;this.gear=1,this.throttle=e,this.brake=1,this.clutch=0,this.locked=!1,this.shiftT=0,this.rpm=p0(this.rpm,r,r>this.rpm?4.2:2.6,t),this.boost=p0(this.boost,n.turbo===!1?0:.25*e,3,t),this.vx=this.vy=this.r=0,this.steer=p0(this.steer,0,6,t),this.w.fill(0),this.slip.fill(0),this.slipRatio.fill(0),this.roll=p0(this.roll,-.012*e*(this.rpm/n.limiter),9,t)}stopT=0;autoShift(e,t){if(this.shiftHold=Math.max(0,this.shiftHold-e),this.shiftT>0)return;let n=this.spec.engine,r=this.spec.transmission.gears.length;if(this.gear<0){t.throttle>.1&&t.brake<.1&&(this.nextGear=1,this.shiftT=.12,this.locked=!1);return}if(this.stopT=t.brake>.5&&this.vx<.5&&t.throttle<.1?this.stopT+e:0,this.stopT>.45){this.stopT=0,this.nextGear=-1,this.shiftT=.25,this.locked=!1;return}if(this.shiftHold>0||this.gear<1)return;let i=Math.max(this.driveSlip(1),this.driveSlip(-1)),a=this.wheelRpm(this.gear),o=d0(3600,n.redline-350,f0(.15,.85,t.throttle));this.gear<r&&a>o&&i<.5?(this.shift(1),this.shiftHold=.55):this.gear>1&&(this.wheelRpm(this.gear-1)<(t.brake>.2?n.redline-900:d0(2300,5150,f0(.4,.95,t.throttle)))&&a<(t.brake>.2?5600:4300)||a<1700)&&(this.shift(-1),this.shiftHold=t.brake>.2?.28:.5)}step(e,t=i6){let n=this.spec,r=n.body,i=n.tires,a=n.engine,o=n.transmission,s=this.tp,c=r.mass,l=r.wheelbase,u=i.radius,d=Math.max(0,this.vx);this.assist.auto&&this.autoShift(t,e);let f=this.gear<0,p=J(f&&this.assist.auto?e.brake:e.throttle,0,1),m=J(f&&this.assist.auto?e.throttle:e.brake,0,1);this.throttle=p,this.brake=m,this.updateSteer(e,t);let h=s.tx*this.fx+s.tz*this.fz,g=s.uy,_=this.vx*this.vx*(s.kv+s.kappa*(s.ux*-s.tz+s.uz*s.tx)/Math.max(.5,Math.hypot(s.tx,s.tz))),v=.5*r6*n.aero.clA*d*d,y=Math.max(c*2,c*(n6*g+_*h*h)+v);this.axF=p0(this.axF,this.ax,16,t),this.ayF=p0(this.ayF,this.ay,16,t);let b=c*this.axF*r.cgHeight/l,x=c*this.ayF*r.cgHeight/r.trackFront*n.suspension.rollFront,S=c*this.ayF*r.cgHeight/r.trackRear*(1-n.suspension.rollFront),C=y*r.frontWeight-b,w=y*(1-r.frontWeight)+b;if(this.load[0]=Math.max(0,C/2+x),this.load[1]=Math.max(0,C/2-x),this.load[2]=Math.max(0,w/2+S),this.load[3]=Math.max(0,w/2-S),this.shiftT>0){let e=o.shiftTime*.5,n=this.shiftT;this.shiftT-=t,n>e&&this.shiftT<=e&&(this.gear=this.nextGear),this.shiftT<=0&&(this.shiftT=0,this.gear=this.nextGear),p=0,this.clutch=0}else this.clutch=Math.min(1,this.clutch+t/.1);let T=this.ratio,E=this.rpm*Math.PI*2/60,D=this.driveW,O=a.turbo===!1,k=O?0:p*f0(1400,3100,this.rpm);this.boost=p0(this.boost,k,k>this.boost?1/a.turboLag:3.2,t),this.cut>0?this.cut-=t:this.rpm>a.limiter&&(this.cut=.045);let A=this.cut>0?0:p,j=e=>{let t=e*60/(Math.PI*2),n=this.torqueAt(t)*(O?1:.66+.34*this.boost)*this.powerScale,r=a.braking*(.25+.75*u0(t/a.redline));return n*A-r*(1-A)},ee=this.rpm<a.idle?(a.idle-this.rpm)*.12:0,M=n.brakes.maxG*c*n6*u,N=Math.cos(this.steer),te=Math.sin(this.steer),ne=0,P=0,F=0,re=[0,0,0,0],ie=[0,0,0,0],ae=[0,0,0,0];for(let a=0;a<4;a++){let o=a<2,s=a%2==1,l=o?this.a:-this.b,f=(o?r.trackFront:r.trackRear)/2*(s?1:-1),p=this.vx-this.r*f,h=this.vy+this.r*l,g=o?p*N+h*te:p,_=o?h*N-p*te:h,v=Math.max(Math.abs(g),2.2),y=_/v;this.alphaLag[a]=this.alphaLag[a]+(y-this.alphaLag[a])*(1-Math.exp(-(Math.abs(g)+3)/.28*t));let b=this.alphaLag[a],x=(this.w[a]*u-g)/v,S=this.load[a],C=c*n6/4,w=i.mu*this.gripScale*(1.02-.13*(S/C-1)),T=i.stiffness/12,E=x/o6,D=b/s6*T,O=Math.hypot(E,D)+1e-6,k=Math.max(0,w)*S*a6(O),A=k*E/O,j=-k*D/O;re[a]=A,ie[a]=k/O*u/(o6*v)+1,this.slip[a]=O,this.slipRatio[a]=x,this.slipAngle[a]=b;let ee=o?A*N-j*te:A,oe=o?A*te+j*N:j;ne+=ee,P+=oe,F+=l*oe-f*ee;let se=m*M*(o?n.brakes.front:1-n.brakes.front)*.5;this.assist.abs&&x<-.1&&d>2&&(se*=J(1-(-x-.1)*9,.12,1)),o||(se+=e.handbrake*M*.34),se+=S*.012*u,ae[a]=se}let oe=(e,n,r)=>{let i=this.w[e],a=.62+r+t*u*ie[e],o=i+t*(n-u*re[e])/a,s=t*ae[e]/a;o=Math.abs(o)<=s?0:o-g0(o)*s,this.w[e]=o,this.wheelAngle[e]=(this.wheelAngle[e]+o*t)%(Math.PI*200)},se=0;if(T!==0&&this.clutch>0){let e=D*T;if(this.locked&&this.rpm>a.idle*.9){if(se=j(E)*T*o.efficiency,this.assist.tcs&&se*g0(T)>0){let e=this.driveSlip(g0(T));e>.13&&(se*=J(1-(e-.13)*5.5,.08,1))}let e=a.inertia*T*T,t=n.lsd*(60+Math.abs(se)*.55),r=this.awd?4:2;for(let i=0;i<r;i+=2){let a=J((this.w[i+1]-this.w[i])*95*n.lsd,-t,t);oe(i,se/r+a,e/r),oe(i+1,se/r-a,e/r)}let i=this.driveW*T*60/(Math.PI*2);this.rpm=Math.max(i,0),i<a.idle*1.05&&(this.locked=!1)}else{let n=165*this.clutch,r=E-e,i=J(r*2.6,-n,n)*(Math.abs(this.vx)<.5&&p<.05?0:1);if(Math.abs(this.gear)===1&&p>.05&&r>0){let t=(1500+2e3*p)*Math.PI*2/60;e<t&&(i=J(Math.max(0,j(E))*.96+(E-t)*.9,0,Math.min(n,Math.abs(i))))}let s=i*T*o.efficiency;if(this.assist.tcs){let e=this.driveSlip(g0(T));e>.2&&s*T>0&&(s*=J(1-(e-.2)*3,.15,1))}se=s;let c=this.awd?4:2;for(let e=0;e<c;e++)oe(e,s/c,0);let l=E+t*(j(E)+ee-i)/a.inertia;this.rpm=Math.max(300,l*60/(Math.PI*2)),Math.abs(l-this.driveW*T)<9&&e>a.idle*1.15*Math.PI*2/60&&(this.locked=!0)}}else{for(let e=0;e<(this.awd?4:2);e++)oe(e,0,0);let e=this.rpm;if(this.shiftT>0){let n=o.gears[Math.max(1,this.nextGear)-1]*o.final,r=J(Math.abs(D*n*60)/(Math.PI*2),a.idle,a.limiter);e=p0(e,r,r>e?26:15,t)}else e+=(j(E)+ee)/a.inertia*t*(60/(Math.PI*2));this.rpm=J(e,300,a.limiter+300),this.locked=!1}this.awd||(oe(2,0,0),oe(3,0,0));let ce=.5*r6*n.aero.cdA*(1-.42*this.draft)*this.vx*Math.abs(this.vx);ne-=ce;let le=n6*s.uy*s.ux,ue=n6*s.uy*s.uz,de=-this.fz,fe=this.fx,pe=le*this.fx+ue*this.fz,me=le*de+ue*fe,he=ne/c+pe,ge=P/c+me;if(this.assist.stability>0&&d>6){let t=this.vx*Math.tan(this.steer)/(l*(1+.0024*d*d)),n=i.mu*n6*1.05/d,r=this.r-J(t,-n,n),a=Math.atan2(this.vy,d);F-=this.Iz*this.assist.stability*(r*1.6+this.r*.35)*f0(6,16,d)*(1-.85*e.handbrake),Math.abs(a)>.1&&e.handbrake<.1&&(F+=this.Iz*this.assist.stability*9*(a-.1*g0(a)))}this.vx+=(he+this.r*this.vy)*t,this.vy+=(ge-this.r*this.vx)*t,this.r+=F/this.Iz*t,this.ax=he-pe,this.ay=ge-me,Math.abs(this.vx)<.35&&p<.03&&(m>.1||this.clutch<1||!this.locked)&&(this.vx*=.9,this.vy*=.9,this.r*=.9),Math.abs(this.vx)<1.5&&(this.vy*=1-6*t,this.r*=1-3*t);let _e=this.r*t,ve=Math.cos(_e),ye=Math.sin(_e),be=this.fx*ve+de*ye,xe=this.fz*ve+fe*ye,Se=Math.hypot(be,xe);this.fx=be/Se,this.fz=xe/Se,this.x+=(this.vx*this.fx+this.vy*-this.fz)*t,this.z+=(this.vx*this.fz+this.vy*this.fx)*t;let Ce=n.suspension,we=Ce.freq*Math.PI*2,Te=Ce.damping,Ee=-this.ay/n6*Ce.rollDeg*l0,et=-this.ax/n6*Ce.pitchDeg*l0;this.vr+=(we*we*(Ee-this.roll)-2*Te*we*this.vr)*t,this.roll+=this.vr*t,this.vp+=(we*we*(et-this.pitch)-2*Te*we*this.vp)*t,this.pitch+=this.vp*t;let tt=-J((y/(c*n6)-1)*.055,-.06,.06);this.vh+=(we*we*(tt-this.heave)-2*Te*we*this.vh)*t,this.heave+=this.vh*t,this.updateSurface(),this.walls(t),this.blowoff=Math.max(0,this.blowoff-t*4)}updateSteer(e,t){let n=this.spec.steering.maxDeg*l0;if(e.direct){let r=J(e.steer,-n,n)-this.steer;this.steer+=J(r,-4.5*t,4.5*t);return}let r=Math.max(3,Math.abs(this.vx)),i=this.spec.body.wheelbase,a=this.spec.tires.mu*n6,o=Math.min(n,Math.atan(i*a/(r*r))+(7+14/(1+r*.12))*l0*.86),s=this.vx>5?Math.atan2(this.vy+this.a*this.r*.55,this.vx):0,c=J(e.steer*o+s*(.35+.5*this.assist.stability)*(1-.35*Math.abs(e.steer)),-n,n),l=(Math.abs(c)<Math.abs(this.steer)||c*this.steer<0?3.2:2)/(1+r*.018);this.steer+=J(c-this.steer,-l*t,l*t)}updateSurface(){let e=this.track.project(this.x,this.z,this.s,this.pj);this.s=e.s,this.t=e.t;let t=this.track.sample(this.s,this.tp),n=t.rx*t.rx+t.rz*t.rz;this.y=t.y+t.ry*this.t/Math.sqrt(n),this.up.x=t.ux,this.up.y=t.uy,this.up.z=t.uz}walls(e){let t=this.tp,n=t.half-.02,r=Math.hypot(t.tx,t.tz),i=t.tx/r,a=t.tz/r,o=-a;this.scrape=Math.max(0,this.scrape-e*5);let s=Math.abs(this.halfL*(this.fx*o+this.fz*i))+this.halfW;if(Math.abs(this.t)+s+.4<n)return;let c=this.spec.body.mass;for(let r=0;r<4;r++){let s=this.centerOff+(r<2?this.halfL-.06:-this.halfL+.06),l=r%2?this.halfW:-this.halfW,u=this.fx*s-this.fz*l,d=this.fz*s+this.fx*l,f=u*i+d*a,p=this.t+u*o+d*i-.5*t.kappa*f*f,m=p>0?1:-1,h=Math.abs(p)-n;if(h<=0)continue;let g=-o*m,_=-i*m;this.x+=g*h,this.z+=_*h,this.t-=m*h;let v=this.vx*this.fx-this.vy*this.fz-this.r*d,y=this.vx*this.fz+this.vy*this.fx+this.r*u,b=v*g+y*_,x=u*_-d*g;if(b<0){let e=-1.18*b/(1/c+x*x/this.Iz),t=v*i+y*a,n=u*a-d*i,r=J(-t/(1/c+n*n/this.Iz),-.16*e,.16*e);this.impulse(g*e+i*r,_*e+a*r,u,d),e>c*.25&&this.contacts.push({t:0,impulse:e/c,x:this.x+u,z:this.z+d,kind:`wall`})}let S=Math.abs(this.vx*(this.fx*i+this.fz*a));this.vx-=this.vx*Math.min(.5,.11*e),this.scrape=Math.min(1,Math.max(this.scrape,S/30)),this.scrapeSide=m,this.scrapeFront=r<2}}scrapeSide=1;scrapeFront=!0;impulse(e,t,n,r){let i=this.spec.body.mass,a=e/i,o=t/i;this.vx+=a*this.fx+o*this.fz,this.vy+=a*-this.fz+o*this.fx,this.r+=(n*t-r*e)/this.Iz,this.r=J(this.r,-3.2,3.2)}};function l6(e,t,n){let r=t.s-e.s;if(r>n/2&&(r-=n),r<-n/2&&(r+=n),Math.abs(r)>6)return!1;let i=[e.x+e.fx*e.centerOff,e.z+e.fz*e.centerOff],a=[t.x+t.fx*t.centerOff,t.z+t.fz*t.centerOff],o=a[0]-i[0],s=a[1]-i[1];if(o*o+s*s>16)return!1;let c=[[e.fx,e.fz],[-e.fz,e.fx],[t.fx,t.fz],[-t.fz,t.fx]],l=1/0,u=0,d=0;for(let[n,r]of c){let i=e.halfL*Math.abs(e.fx*n+e.fz*r)+e.halfW*Math.abs(-e.fz*n+e.fx*r),a=t.halfL*Math.abs(t.fx*n+t.fz*r)+t.halfW*Math.abs(-t.fz*n+t.fx*r),c=o*n+s*r,f=i+a-Math.abs(c);if(f<=0)return!1;if(f<l){l=f;let e=c<0?-1:1;u=n*e,d=r*e}}let f=0,p=0,m=0,h=(e,t)=>{let n=e.x+e.fx*e.centerOff,r=e.z+e.fz*e.centerOff,i=t.x+t.fx*t.centerOff,a=t.z+t.fz*t.centerOff;for(let o of[-1,1])for(let s of[-1,1]){let c=n+e.fx*e.halfL*o-e.fz*e.halfW*s,l=r+e.fz*e.halfL*o+e.fx*e.halfW*s,u=(c-i)*t.fx+(l-a)*t.fz,d=(c-i)*-t.fz+(l-a)*t.fx;Math.abs(u)<=t.halfL+.05&&Math.abs(d)<=t.halfW+.05&&(f+=c,p+=l,m++)}};h(e,t),h(t,e),m?(f/=m,p/=m):(f=(i[0]+a[0])/2,p=(i[1]+a[1])/2);let g=e.spec.body.mass,_=t.spec.body.mass,v=_/(g+_);e.x-=u*l*v,e.z-=d*l*v,t.x+=u*l*(1-v),t.z+=d*l*(1-v);let y=f-e.x,b=p-e.z,x=f-t.x,S=p-t.z,C=(e,t,n)=>[e.vx*e.fx-e.vy*e.fz-e.r*n,e.vx*e.fz+e.vy*e.fx+e.r*t],w=C(e,y,b),T=C(t,x,S),E=T[0]-w[0],D=T[1]-w[1],O=E*u+D*d;if(O>=0)return!0;let k=y*d-b*u,A=x*d-S*u,j=-1.12*O/(1/g+1/_+k*k/e.Iz+A*A/t.Iz),ee=-d,M=u,N=J(-(E*ee+D*M)*.3/(1/g+1/_),-.12*j,.12*j),te=u*j+ee*N,ne=d*j+M*N;e.impulse(-te,-ne,y*.55,b*.55),t.impulse(te,ne,x*.55,S*.55);let P=j/Math.min(g,_);return P>.25&&(e.contacts.push({t:0,impulse:P,x:f,z:p,kind:`car`}),t.contacts.push({t:0,impulse:P,x:f,z:p,kind:`car`})),!0}var u6={ArrowUp:[`up`],KeyW:[`up`],ArrowDown:[`down`],KeyS:[`down`],ArrowLeft:[`left`],KeyA:[`left`],ArrowRight:[`right`],KeyD:[`right`],Enter:[`ok`],NumpadEnter:[`ok`],Escape:[`back`,`pause`],Backspace:[`back`],KeyP:[`pause`],KeyE:[`shiftUp`],KeyQ:[`shiftDown`],KeyC:[`view`],KeyR:[`restart`],KeyM:[`mute`]},d6=class{down=new Set;pad={steer:0,throttle:0,brake:0,hand:0,buttons:[]};touch={steer:0,throttle:0,brake:0,used:!1};onAction=null;capture=!1;lastDevice=`key`;constructor(){addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let t=e.target;if(t?.tagName===`INPUT`&&t.type!==`range`)return;this.lastDevice=`key`,this.down.add(e.code),this.capture&&(e.code.startsWith(`Arrow`)||e.code===`Space`)&&e.preventDefault();let n=u6[e.code];if(n)for(let t of n)this.onAction?.(t,e.repeat,`key`)}),addEventListener(`keyup`,e=>this.down.delete(e.code));let e=()=>this.down.clear();addEventListener(`blur`,e),document.addEventListener(`visibilitychange`,()=>{document.hidden&&e()})}is(...e){return e.some(e=>this.down.has(e))}poll(){let e=typeof navigator<`u`&&navigator.getGamepads?[...navigator.getGamepads()].find(e=>e&&e.connected&&e.mapping===`standard`):null,t=this.pad;if(!e){t.steer=t.throttle=t.brake=t.hand=0,t.buttons=[];return}t.steer=J((e=>Math.abs(e)<.12?0:(e-Math.sign(e)*.12)/.88)(e.axes[0]??0),-1,1),t.throttle=e.buttons[7]?.value??0,t.brake=e.buttons[6]?.value??0,t.hand=+!!e.buttons[0]?.pressed;let n=e.buttons.map(e=>e.pressed);for(let[e,r]of[[12,`up`],[13,`down`],[14,`left`],[15,`right`],[0,`ok`],[1,`back`],[9,`pause`],[5,`shiftUp`],[4,`shiftDown`],[3,`view`],[8,`restart`]])n[e]&&!t.buttons[e]&&(this.lastDevice=`pad`,this.onAction?.(r,!1,`pad`));(t.throttle>.1||Math.abs(t.steer)>.3)&&(this.lastDevice=`pad`),t.buttons=n}drive(){let e=+!!this.is(`ArrowLeft`,`KeyA`),t=+!!this.is(`ArrowRight`,`KeyD`),n=this.touch,r=this.pad;return{steer:J(t-e+r.steer+n.steer,-1,1),throttle:Math.max(+!!this.is(`ArrowUp`,`KeyW`),r.throttle,n.throttle),brake:Math.max(+!!this.is(`ArrowDown`,`KeyS`),r.brake,n.brake),handbrake:Math.max(+!!this.is(`Space`),r.hand),lookBack:this.is(`KeyB`)}}};function f6(e){let t={};for(let[n,r]of Object.entries(e))!Array.isArray(r)&&r!==void 0&&(t[n]=r);return t}var p6=[`後方`,`後方・遠め`,`運転席`,`ボンネット`],m6=new U,h6=new U,g6=new U(0,1,0),_6=class{cam;view=0;shakeOn=!0;dir=new U(0,0,1);y=0;fov=58;yaw=0;shake=0;t=0;lat=0;bump=0;fresh=!0;constructor(e){this.cam=e}cut(){this.fresh=!0}hit(e){this.shake=Math.min(1,this.shake+e)}update(e,t,n,r){let i=this.cam,a=e.phys,o=e.init.spec,s=a.speed,c=f0(8,42,s);this.t+=n,this.shake=Math.max(0,this.shake-n*2.8);let l=Math.abs((a.s/40+.5)%1-.5)*40;this.bump=p0(this.bump,+(l<s*.02&&a.y>2.5),26,n);let u=this.shakeOn?.0035*c+.03*this.shake+.006*this.bump*c+.012*a.scrape:0,d=(e,t)=>Math.sin(this.t*e+t)*.6+Math.sin(this.t*e*2.31+t*1.7)*.4;e.visual.setCockpit(this.view===2);let f=this.view===2;if(this.view<2){let l=this.view===1,u=o.camera.chaseDistance*(l?1.32:1)*(1+.05*c-.05*J(a.ax/6,-1,1)),d=o.camera.chaseHeight*(l?1.22:1);if(m6.copy(e.fwd),s>4){let t=J(Math.atan2(a.vy,Math.max(4,a.vx)),-.6,.6);m6.addScaledVector(e.right,t*.65).normalize()}this.fresh&&=(this.dir.copy(m6),this.y=e.pos.y,this.lat=0,!1);let f=d0(5.2,8.5,c);this.dir.lerp(m6,1-Math.exp(-f*n)),this.dir.y=d0(this.dir.y,e.fwd.y,1-Math.exp(-4*n)),this.dir.normalize(),this.y=p0(this.y,e.pos.y,14,n);let p=r?-1:1;i.position.copy(e.pos).addScaledVector(this.dir,-u*p),i.position.y=this.y-this.dir.y*u*p+d;let m=t.project(i.position.x,i.position.z,a.s,y6),h=t.halfAt(m.s)-.35;if(Math.abs(m.t)>h){let e=t.sample(m.s,v6),n=J(m.t,-h,h)-m.t;i.position.x+=e.rx*n,i.position.z+=e.rz*n}let g=t.sample(m.s,v6).y;i.position.y<g+.7&&(i.position.y=g+.7),this.lat=p0(this.lat,J(a.r*.55,-.6,.6),3,n),h6.copy(e.pos).addScaledVector(this.dir,5.5*p).addScaledVector(e.right,this.lat*1.6*p),h6.y=this.y+this.dir.y*5.5*p+.92,this.fov=p0(this.fov,d0(56,70,c)+(a.draft>.3?2:0),3,n),i.up.copy(g6).addScaledVector(e.right,-a.ay*.0022)}else{let t=o.camera.cockpit,s=e.visual.chassis.matrixWorld;f?m6.set(t[0],t[1],t[2]):m6.set(0,o.body.height*.72,o.body.wheelbase*.27),f&&this.shakeOn&&(m6.x+=J(a.ay*.0035,-.04,.04),m6.z+=J(-a.ax*.004,-.04,.05)),i.position.copy(m6).applyMatrix4(s),this.yaw=p0(this.yaw,r?Math.PI:J(a.steer*.55+a.r*.1,-.42,.42),r?30:7,n);let l=Math.cos(this.yaw),u=Math.sin(this.yaw),d=s.elements;h6.set(d[8]*l-d[0]*u,d[9]*l-d[1]*u,d[10]*l-d[2]*u),h6.multiplyScalar(10).add(i.position),h6.y-=f?.55:.45,i.up.set(d[4],d[5],d[6]),this.fov=p0(this.fov,f?d0(66,74,c):d0(62,76,c),3,n),this.fresh=!0}i.position.x+=d(47,0)*u,i.position.y+=d(53,2)*u,h6.x+=d(41,4)*u*1.5,h6.y+=d(37,1)*u*1.5,i.near=f?.06:.12,i.fov=this.fov,i.updateProjectionMatrix(),i.lookAt(h6),i.updateMatrixWorld()}},v6=y0(),y6={s:0,t:0},b6=class{cam;shot=-1;t=0;len=0;fixed=new U;target=0;seed=.37;side=1;onCut=null;constructor(e){this.cam=e}rnd(){return this.seed=(this.seed*9301+.49297)%1,this.seed}restart(){this.t=this.len=0,this.shot=-1}update(e,t,n){let r=this.cam,i=e.world.track;if(this.t+=t,this.t>=this.len){this.shot=(this.shot+1)%6,this.t=0,this.len=5.2+this.rnd()*2.6,this.target=n?e.entrants.indexOf(n):Math.floor(this.rnd()*e.entrants.length),this.side=this.rnd()>.5?1:-1;let t=e.entrants[this.target];if(this.shot===1||this.shot===4){let e=Math.max(12,t.phys.vx),n=t.phys.s+e*this.len*.55,r=i.sample(n,v6),a=this.side*(r.half-.45),o=this.shot===1?.55:2.6;this.fixed.set(r.x+r.rx*a+r.ux*o,r.y+r.ry*a+r.uy*o,r.z+r.rz*a+r.uz*o)}this.onCut?.()}let a=e.entrants[this.target],o=this.t/this.len;a.init.spec.body;let s=a.pos,c=a.fwd,l=a.right;r.up.set(0,1,0),r.near=.12;let u=(e,t,n)=>r.position.copy(s).addScaledVector(c,e).addScaledVector(l,t).addScaledVector(a.up,n),d=(e,t,n)=>h6.copy(s).addScaledVector(c,e).addScaledVector(l,t).addScaledVector(a.up,n);switch(this.shot){case 0:u(d0(4.6,3.7,o),this.side*d0(2.2,1.7,o),d0(.72,.95,o)),d(.2,0,.62),r.fov=40;break;case 1:r.position.copy(this.fixed),d(0,0,.6),r.fov=d0(30,52,f0(.2,.55,o));break;case 2:u(-5.4,this.side*d0(-.9,.9,o),.85),d(4,0,.75),r.fov=46;break;case 3:u(d0(-1.6,1.4,o),this.side*2.45,.62),d(d0(-.2,.6,o),0,.5),r.fov=48;break;case 4:r.position.copy(this.fixed),d(0,0,.6),r.fov=38;break;default:u(d0(-9,-6.5,o),this.side*1.5,d0(5.6,3.6,o)),d(6,0,.6),r.fov=50}let f=i.project(r.position.x,r.position.z,a.phys.s,y6),p=i.halfAt(f.s)-.3;if(this.shot!==1&&this.shot!==4&&Math.abs(f.t)>p){let e=i.sample(f.s,v6),t=J(f.t,-p,p)-f.t;r.position.x+=e.rx*t,r.position.z+=e.rz*t}r.updateProjectionMatrix(),r.lookAt(h6),r.updateMatrixWorld(),a.visual.setCockpit(!1)}},x6=9.81,S6=class{n;step;track;t;kappa;constructor(e,t=1.25){this.track=e;let n=this.n=Math.max(64,Math.round(e.length/6));this.step=e.length/n;let r=new Float64Array(n),i=new Float64Array(n),a=new Float64Array(n),o=new Float64Array(n),s=new Float64Array(n),c=y0();for(let l=0;l<n;l++){e.sample(l*this.step,c);let n=Math.hypot(c.rx,c.rz);r[l]=c.x,i[l]=c.z,a[l]=c.rx/n,o[l]=c.rz/n,s[l]=c.half-t}let l=new Float64Array(n),u=e=>r[e]+a[e]*l[e],d=e=>i[e]+o[e]*l[e],f=e=>(e+n)%n;for(let e of[8,4,2,1]){let t=e===1?260:420;for(let c=0;c<t;c++)for(let t=0;t<n;t++){let n=f(t-2*e),c=f(t-e),p=f(t+e),m=f(t+2*e),h=u(n)-4*u(c)-4*u(p)+u(m)-.012*(u(c)+u(p)),g=d(n)-4*d(c)-4*d(p)+d(m)-.012*(d(c)+d(p)),_=-(a[t]*(h+6.024*r[t])+o[t]*(g+6.024*i[t]))/6.024;l[t]=J(l[t]+(_-l[t])*1.25,-s[t],s[t])}}this.t=Float32Array.from(l);let p=new Float32Array(n);for(let e=0;e<n;e++){let t=f(e-1),n=f(e+1),r=u(e)-u(t),i=d(e)-d(t),a=u(n)-u(e),o=d(n)-d(e),s=Math.hypot(r,i),c=Math.hypot(a,o);p[e]=2*(r*o-i*a)/(s*c*(s+c))}this.kappa=new Float32Array(n);for(let e=0;e<n;e++)this.kappa[e]=(p[f(e-1)]+2*p[e]+p[f(e+1)])/4}at(e,t){let n=m0(t/this.step,this.n),r=Math.floor(n)%this.n;return d0(e[r],e[(r+1)%this.n],n-Math.floor(n))}offset(e){return this.at(this.t,e)}curvature(e){return this.at(this.kappa,e)}speedProfile(e,t,n=1){let r=this.n,i=this.step,a=new Float32Array(r),o=y0(),s=e.tires.mu*t*.93,c=new Float32Array(r),l=new Float32Array(r),u=new Float32Array(r);for(let e=0;e<r;e++){this.track.sample(e*i,o),c[e]=o.kv,u[e]=o.ty,l[e]=-o.ry*Math.sign(this.kappa[e]);let t=Math.abs(this.kappa[e])+1e-5;a[e]=Math.min(62,Math.sqrt(Math.max(9,x6*(s+l[e])/Math.max(1e-4,t-s*c[e]))))}let d=e.body.mass,f=e.engine.powerPs*735.5*.88*n;for(let t=0;t<2;t++){for(let e=2*r;e>0;e--){let t=e%r,n=(e+1)%r,o=a[n]*a[n]*Math.abs(this.kappa[n])/(s*x6),c=s*x6*.8*Math.sqrt(Math.max(.04,1-o*o))+x6*u[t];a[t]=Math.min(a[t],Math.sqrt(a[n]*a[n]+2*Math.max(1,c)*i))}for(let t=0;t<2*r;t++){let n=t%r,o=(t+1)%r,c=Math.max(8,a[n]),l=.6*e.aero.cdA*c*c,p=Math.min((f/c-l)/d,s*x6*.5)-x6*u[n]-.12;a[o]=Math.min(a[o],Math.sqrt(Math.max(36,c*c+2*p*i)))}}return a}lapTime(e){let t=0;for(let n=0;n<this.n;n++)t+=this.step/e[n];return t}sampleArray(e,t){return this.at(e,t)}},C6={blending:5,blendSrcAlpha:200,blendDstAlpha:201},w6=class{smoke;sparks;sp;kp;sA;sB;kA;kB;constructor(){let e=()=>{let e=new bf;return e.setAttribute(`position`,new eo(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e};this.sp={p:new Float32Array(660),v:new Float32Array(660),life:new Float32Array(220),max:new Float32Array(220).fill(1),size:new Float32Array(220),n:220,i:0},this.kp={p:new Float32Array(780),v:new Float32Array(780),life:new Float32Array(260),n:260,i:0};let t=(e,t)=>{let n=new hc(new Float32Array(e*t),t);return n.setUsage(vt),n};this.sA=t(220,4),this.sB=t(220,2),this.kA=t(260,4),this.kB=t(260,3);let n=e();n.setAttribute(`iA`,this.sA),n.setAttribute(`iB`,this.sB),n.instanceCount=220;let r=new fu({name:`smoke`,glslVersion:yt,transparent:!0,depthWrite:!1,...C6,blendSrc:201,blendDst:205,uniforms:{uCol:{value:new U(.1,.1,.105)},uFogHorizon:Q.uFogHorizon},vertexShader:`in vec4 iA;in vec2 iB;out vec2 vQ;out float vO;out float vR;void main(){vQ=position.xy;vO=iB.x;vR=iB.y;vec4 v=viewMatrix*vec4(iA.xyz,1.);float c=cos(iB.y*6.28),s=sin(iB.y*6.28);v.xy+=mat2(c,s,-s,c)*position.xy*iA.w;gl_Position=projectionMatrix*v;if(vO<=0.)gl_Position=vec4(2.);}`,fragmentShader:`precision highp float;in vec2 vQ;in float vO;in float vR;out vec4 o;uniform vec3 uCol;
        float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        void main(){float d=length(vQ);float t=n(vQ*2.2+vR*40.)*.6+n(vQ*5.+vR*17.)*.4;float a=smoothstep(1.,.15,d+(t-.5)*.7)*vO;o=vec4(uCol*a,a);}`});this.smoke=new Ts(n,r),this.smoke.frustumCulled=!1,this.smoke.renderOrder=28;let i=e();i.setAttribute(`iA`,this.kA),i.setAttribute(`iB`,this.kB),i.instanceCount=260;let a=new fu({name:`spark`,glslVersion:yt,transparent:!0,depthWrite:!1,...C6,blendSrc:201,blendDst:201,vertexShader:`in vec4 iA;in vec3 iB;out float vL;out vec2 vQ;void main(){vL=iA.w;vQ=position.xy;vec4 a=viewMatrix*vec4(iA.xyz,1.),b=viewMatrix*vec4(iA.xyz-iB*.022,1.);vec2 d=normalize((b.xy/-b.z)-(a.xy/-a.z)+1e-5);vec2 q=vec2(-d.y,d.x);vec4 v=mix(a,b,position.y*.5+.5);v.xy+=q*position.x*.010;gl_Position=projectionMatrix*v;if(vL<=0.)gl_Position=vec4(2.);}`,fragmentShader:`precision highp float;in float vL;in vec2 vQ;out vec4 o;void main(){float k=1.-abs(vQ.x);o=vec4(mix(vec3(9.,2.2,.3),vec3(16.,10.,5.),vL)*vL*k,0.);}`});this.sparks=new Ts(i,a),this.sparks.frustumCulled=!1,this.sparks.renderOrder=32}puff(e,t,n,r,i,a){let o=this.sp,s=o.i=(o.i+1)%o.n;o.p.set([e+(Math.random()-.5)*.2,t+.08,n+(Math.random()-.5)*.2],s*3),o.v.set([r*.25+(Math.random()-.5),.5+Math.random()*.6,i*.25+(Math.random()-.5)],s*3),o.max[s]=o.life[s]=.7+Math.random()*.7,o.size[s]=.22+.25*a,this.sB.array[s*2+1]=Math.random(),this.sB.array[s*2]=0,this.str[s]=a}str=new Float32Array(220);spark(e,t,n,r,i,a){let o=this.kp,s=o.i=(o.i+1)%o.n;o.p.set([e,t,n],s*3),o.v.set([r,i,a],s*3),o.life[s]=1}update(e){let t=this.sp,n=this.sA.array,r=this.sB.array;for(let i=0;i<t.n;i++){if(t.life[i]<=0){r[i*2]=0;continue}t.life[i]-=e;let a=1-t.life[i]/t.max[i];for(let r=0;r<3;r++)t.v[i*3+r]*=1-1.6*e,t.p[i*3+r]+=t.v[i*3+r]*e,n[i*4+r]=t.p[i*3+r];n[i*4+3]=t.size[i]*(1+a*5),r[i*2]=Math.min(1,a*8)*Math.max(0,1-a)**1.6*.34*this.str[i]}this.sA.needsUpdate=this.sB.needsUpdate=!0;let i=this.kp,a=this.kA.array,o=this.kB.array;for(let t=0;t<i.n;t++)if(i.life[t]<=0)a[t*4+3]=0;else{i.life[t]-=e*2.2,i.v[t*3+1]-=9.8*e;for(let n=0;n<3;n++)i.p[t*3+n]+=i.v[t*3+n]*e,a[t*4+n]=i.p[t*3+n],o[t*3+n]=i.v[t*3+n];a[t*4+3]=Math.max(0,i.life[t])}this.kA.needsUpdate=this.kB.needsUpdate=!0}clear(){this.sp.life.fill(0),this.kp.life.fill(0),this.update(0)}dispose(){for(let e of[this.smoke,this.sparks])e.geometry.dispose(),e.material.dispose()}},T6=class{mesh;N=1400;i=0;pos;al;last=new Map;gp;ga;constructor(){let e=new vo;this.pos=new Float32Array(this.N*12),this.al=new Float32Array(this.N*4);let t=new Uint32Array(this.N*6),n=new Float32Array(this.N*8);for(let e=0;e<this.N;e++)t.set([e*4,e*4+2,e*4+1,e*4+1,e*4+2,e*4+3],e*6),n.set([0,0,1,0,0,1,1,1],e*8);this.gp=new eo(this.pos,3),this.ga=new eo(this.al,1),this.gp.setUsage(vt),this.ga.setUsage(vt),e.setAttribute(`position`,this.gp),e.setAttribute(`aA`,this.ga),e.setAttribute(`uv`,new eo(n,2)),e.setIndex(new eo(t,1));let r=new fu({name:`skid`,glslVersion:yt,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,...C6,blendSrc:200,blendDst:205,vertexShader:`in float aA;out float vA;out vec2 vU;void main(){vA=aA;vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;in float vA;in vec2 vU;out vec4 o;void main(){float e=smoothstep(0.,.14,vU.x)*smoothstep(1.,.86,vU.x);float r=.75+.25*step(.12,abs(fract(vU.x*4.)-.5));o=vec4(0.,0.,0.,vA*e*r);}`});this.mesh=new Ts(e,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6.5}add(e,t,n,r,i,a,o,s){let c=this.last.get(e);if(s<=.02){this.last.set(e,null);return}if(!c){this.last.set(e,{x:t,y:n,z:r,nx:i,nz:a,a:0});return}let l=Math.hypot(t-c.x,r-c.z);if(!(l<.28)){if(l<4){let e=this.i;this.i=(e+1)%this.N;let l=o/2;this.pos.set([c.x-c.nx*l,c.y,c.z-c.nz*l,c.x+c.nx*l,c.y,c.z+c.nz*l,t-i*l,n,r-a*l,t+i*l,n,r+a*l],e*12),this.al.set([c.a,c.a,s,s],e*4),this.gp.needsUpdate=this.ga.needsUpdate=!0}this.last.set(e,{x:t,y:n,z:r,nx:i,nz:a,a:s})}}clear(){this.al.fill(0),this.ga.needsUpdate=!0,this.last.clear()}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},E6=class{mesh;a;c;d;max;constructor(e){this.max=e;let t=new bf;t.setAttribute(`position`,new eo(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let n=()=>{let t=new hc(new Float32Array(e*4*4),4);return t.setUsage(vt),t};this.a=n(),this.c=n(),this.d=n(),t.setAttribute(`iPos`,this.a),t.setAttribute(`iCol`,this.c),t.setAttribute(`iDir`,this.d),t.instanceCount=e*4;let r=new fu({name:`carglow`,glslVersion:yt,transparent:!0,depthWrite:!1,...C6,blendSrc:201,blendDst:201,uniforms:{...i4()},vertexShader:`in vec4 iPos,iCol,iDir;out vec2 vQ;out vec3 vC;out float vS;uniform vec2 uPixel;uniform float uFogDensity;
        void main(){vec4 v=viewMatrix*vec4(iPos.xyz,1.);float dist=length(v.xyz);v.xyz*=1.-min(.35/dist,.5);
        float c=dot(normalize(cameraPosition-iPos.xyz),iDir.xyz);float b=iDir.w>1.5?pow(max(c,0.),3.)*1.4+smoothstep(.0,.6,c)*.05:smoothstep(-.05,.7,c);
        float r=iPos.w*(1.+dist*.012);b*=mix(.05,1.,smoothstep(3.,26.,dist));float mn=1.6*uPixel.y*(-v.z)/projectionMatrix[1][1]*2.;r=max(r,mn);
        vC=iCol.rgb*b*exp(-dist*uFogDensity*.5);vS=iDir.w;v.xy+=position.xy*r;vQ=position.xy;gl_Position=projectionMatrix*v;if(b<.004||iCol.r+iCol.g<=0.)gl_Position=vec4(2.);}`,fragmentShader:`precision highp float;in vec2 vQ;in vec3 vC;in float vS;out vec4 o;void main(){float d=length(vQ);if(d>1.)discard;float f=pow(1.-d,3.2)*.30+exp(-d*d*70.)*1.3;
        if(vS>1.5){float s=exp(-abs(vQ.y)*46.)*pow(1.-abs(vQ.x),3.)*.22+exp(-abs(vQ.x)*60.)*pow(1.-abs(vQ.y),4.)*.08;f+=s;}o=vec4(vC*f,0.);}`});this.mesh=new Ts(t,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=33}q=new U;set(e,t,n,r,i,a){let o=t.elements,s=this.a.array,c=this.c.array,l=this.d.array;for(let u=0;u<4;u++){let d=u<2,f=d?n:r,p=u%2?-1:1,m=(e*4+u)*4;this.q.set(f[0]*p,f[1],f[2]).applyMatrix4(t),s.set([this.q.x,this.q.y,this.q.z,d?1.15:.62],m),c.set(d?[4.2*i,4.5*i,4.9*i,0]:[1.5*a,.045*a,.02*a,0],m);let h=d?1:-1;l.set([o[8]*h,o[9]*h,o[10]*h,d?2:1],m)}}hide(e){this.c.array.fill(0,e*16,e*16+16)}flush(){this.a.needsUpdate=this.c.needsUpdate=this.d.needsUpdate=!0}hideAll(){for(let e=0;e<this.max;e++)this.hide(e);this.flush()}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function eb(e,t,n,r,i,a){let o=e.spec.body,s=e.speed;for(let c=0;c<4;c++){let l=c<2,u=c%2?1:-1,d=l?e.a:-e.b,f=u*(l?o.trackFront:o.trackRear)/2,p=e.x+e.fx*d-e.fz*f,m=e.z+e.fz*d+e.fx*f,h=e.y+(e.up.y?-((e.up.x*(p-e.x)+e.up.z*(m-e.z))/e.up.y):0)+.012,g=e.load[c]>100?Math.max(0,e.slip[c]-1.35):0,_=Math.abs(e.slipRatio[c]*Math.max(2.2,s))+Math.abs(e.slipAngle[c]*s),v=Math.min(1,g*.8)*Math.min(1,_/4);r.add(`${t}-${c}`,p,h,m,-e.fz,e.fx,o.width*.1+.02,v*.62),a&&v>.25&&Math.random()<v*i*46&&n.puff(p,h,m,e.vx*e.fx,e.vx*e.fz,Math.min(1,v*(.4+_/14)))}let c=e.contacts.reduce((e,t)=>Math.max(e,t.impulse),0);if(e.scrape>.15||c>1.2){let t=Math.min(8,Math.round(e.scrape*s*i*14+c*2)),r=e.centerOff+(e.scrapeFront?1.5:-1.5),a=e.scrapeSide*o.width/2,l=e.contacts[0],u=l?l.x:e.x+e.fx*r-e.fz*a,d=l?l.z:e.z+e.fz*r+e.fx*a;for(let r=0;r<t;r++){let t=()=>Math.random()-.5;n.spark(u+t()*.3,e.y+.35+Math.random()*.4,d+t()*.3,e.vx*e.fx*.55+t()*5+e.fz*e.scrapeSide*2,1.5+Math.random()*3.5,e.vx*e.fz*.55+t()*5-e.fx*e.scrapeSide*2)}}}var tb=()=>({x:0,y:0,z:0,fx:0,fz:1,ux:0,uy:1,uz:0,roll:0,pitch:0,heave:0,steer:0,w:[0,0,0,0]}),nb=new U,rb=new U,ib=new U,ab=new U,ob=class{init;phys;visual;controls=t6();driver=null;index;isPlayer;lap=-1;lapStart=0;lapTimes=[];best=1/0;finished=!1;finishTime=0;place=1;progress=0;prevS=0;a=tb();b=tb();pos=new U;fwd=new U(0,0,1);right=new U(-1,0,0);up=new U(0,1,0);brakeLight=0;constructor(e,t,n,r){this.init=e,this.index=t,this.isPlayer=e.difficulty===null,this.phys=new c6(e.spec,n.track),this.visual=new b3(e.assets,e.spec,{color:e.color,plate:e.plate,lod:e.lod,quality:r,self:t})}place0(e,t,n=0){this.phys.reset(e,t,n),this.prevS=this.phys.s,this.snap(),this.snap()}snap(){let e=this.a;this.a=this.b,this.b=e;let t=this.phys;e.x=t.x,e.y=t.y,e.z=t.z,e.fx=t.fx,e.fz=t.fz,e.ux=t.up.x,e.uy=t.up.y,e.uz=t.up.z,e.roll=t.roll,e.pitch=t.pitch,e.heave=t.heave,e.steer=t.steer;for(let n=0;n<4;n++)e.w[n]=t.wheelAngle[n]}crossed(e){let t=this.phys.s,n=this.prevS;return this.prevS=t,n>e*.75&&t<e*.25?1:n<e*.25&&t>e*.75?-1:0}apply(e,t,n){let r=this.a,i=this.b,a=this.phys,o=this.visual,s=(t,n)=>d0(t,n,e);nb.set(s(r.fx,i.fx),0,s(r.fz,i.fz)).normalize(),ib.set(s(r.ux,i.ux),s(r.uy,i.uy),s(r.uz,i.uz)).normalize(),nb.addScaledVector(ib,-nb.dot(ib)).normalize(),rb.crossVectors(nb,ib).normalize();let c=(a.a-a.b)/2;ab.set(s(r.x,i.x),s(r.y,i.y),s(r.z,i.z)).addScaledVector(nb,c),this.pos.copy(ab),this.fwd.copy(nb),this.right.copy(rb),this.up.copy(ib),o.setPose(ab,nb,ib,rb),o.setBody(s(r.roll,i.roll),s(r.pitch,i.pitch),s(r.heave,i.heave));let l=[0,1,2,3].map(t=>{let n=i.w[t]-r.w[t];return Math.abs(n)>100&&(n=0),r.w[t]+n*e});o.setWheels(s(r.steer,i.steer),l,[0,0,0,0]);let u=+(a.brake>.05||this.controls.handbrake>.5);this.brakeLight+=(u-this.brakeLight)*.45,o.u.uBrake.value=this.brakeLight,o.u.uHead.value=n,o.u.uTail.value=1,o.u.uReverse.value=+(a.gear<0),o.u.uLampAt.value=t.lampIndex(a.s),o.u.uInterior.value=t.layout.tunnelWeight(a.s);let d=this.index;d<8&&(Q.uCarPos.value[d].set(ab.x,ab.y,ab.z,1),Q.uCarFwd.value[d].set(nb.x,nb.y,nb.z,780*n),Q.uCarRight.value[d].set(rb.x,rb.y,rb.z,.9+this.brakeLight*4.6))}},sb=class{world;mode;laps;entrants=[];group=new fi;line;particles=new w6;skids=new T6;glows;state=`grid`;time=0;acc=0;onLap=null;onFinish=null;wrongWay=0;stuck=0;headlights=1;constructor(e,t,n,r,i){this.world=e,this.mode=t,this.laps=n,this.line=ub(e),r.slice(0,8).forEach((t,n)=>{let r=new ob(t,n,e,i);t.difficulty&&(r.driver=new ev(r.phys,this.line,t.difficulty,n*31+e.course.seed+Math.floor(Math.random()*999),t.skill??1)),this.entrants.push(r),this.group.add(r.visual.root)}),this.glows=new E6(this.entrants.length),this.group.add(this.particles.smoke,this.particles.sparks,this.skids.mesh,this.glows.mesh),e.scene.add(this.group),this.reset()}get player(){return this.entrants.find(e=>e.isPlayer)??this.entrants[0]}reset(){this.state=`grid`,this.time=0,this.acc=0,this.wrongWay=this.stuck=0;let e=this.world.track.length;[...this.entrants].sort((e,t)=>Number(e.isPlayer)-Number(t.isPlayer)).forEach((t,n)=>{t.lap=-1,t.lapTimes=[],t.best=1/0,t.finished=!1,t.finishTime=0,t.lapStart=0,this.mode===`time`?t.place0(e-120,0):this.mode===`demo`?t.place0(e*.02+n*11,this.line.offset(e*.02+n*11),22):t.place0(e-9-n*6.5,(n%2?1:-1)*1.75),this.mode===`demo`&&(t.lap=0),Object.assign(t.controls,t6()),t.place=n+1,t.progress=t.lap*e+t.phys.s}),this.rank(),this.particles.clear(),this.skids.clear(),this.apply(1)}start(){this.state=`running`,this.time=0;for(let e of this.entrants)e.lapStart=0}update(e,t){let n=this.world.track.length,r=this.entrants,i=this.player,a=this.state!==`grid`;a&&this.state===`running`&&(this.time+=e);for(let o of r)if(o.driver){if(!a){o.controls.throttle=.25+.2*Math.sin(performance.now()*.004+o.index),o.controls.brake=1,o.controls.steer=0,o.controls.direct=!0;continue}if(this.time<o.driver.diff.reaction*(.7+.12*o.index)&&this.mode===`race`){o.controls.throttle=.4,o.controls.brake=.6;continue}o.driver.update(e,o.controls,r.filter(e=>e!==o).map(e=>e.phys),this.mode===`race`?J(o.progress-i.progress,-400,400):0,n)}else t&&(Object.assign(o.controls,t),a||(o.controls.brake=1,o.controls.steer=0));for(let t of r){let i=0;for(let e of r){if(e===t)continue;let r=h0(t.phys.s,e.phys.s,n),a=Math.abs(e.phys.t-t.phys.t);r>2.5&&r<24&&a<1.5&&(i=Math.max(i,(1-r/24)*(1-a/1.5)*J(e.phys.vx/25,0,1)))}t.phys.draft+=(Math.min(1,i*1.5)-t.phys.draft)*Math.min(1,e*5)}this.acc=Math.min(this.acc+e,.1);for(let e of r)e.phys.contacts.length=0;for(;this.acc>=i6;){this.acc-=i6;let e=this.acc<i6;if(e)for(let e of r)e.snap();if(a)for(let e of r)e.phys.step(e.controls,i6);else for(let e of r)e.phys.idle(e.controls.throttle,i6);if(a)for(let e=0;e<r.length;e++)for(let t=e+1;t<r.length;t++)l6(r[e].phys,r[t].phys,n);if(e)for(let e of r)e.snap();if(a)for(let e of r)this.track(e,n)}if(this.rank(),a&&!i.driver){let t=i.phys,n=t.track.sample(t.s,cb),r=t.fx*n.tx+t.fz*n.tz;this.wrongWay=r<-.25&&t.vx>1.5?this.wrongWay+e:Math.max(0,this.wrongWay-e*3),this.stuck=i.controls.throttle>.5&&t.speed<1&&this.time>4?this.stuck+e:Math.max(0,this.stuck-e*2)}this.apply(this.acc/i6);for(let t of r)eb(t.phys,t.index,this.particles,this.skids,e,!0);this.particles.update(e)}track(e,t){let n=e.crossed(t);if(n>0){let t=this.time-(this.acc>0?this.acc:0);if(e.lap>=0||this.mode===`race`){if(e.lap<0)e.lap=0;else{let n=t-e.lapStart;e.lapTimes.push(n);let r=n<e.best;r&&(e.best=n),e.lapStart=t,e.lap++,this.onLap?.({entrant:e,lap:e.lap,time:n,best:r}),this.mode===`race`&&e.lap>=this.laps&&!e.finished&&(e.finished=!0,e.finishTime=t,this.onFinish?.(e))}}else e.lap=0,e.lapStart=t}else n<0&&e.lap--;e.progress=e.lap*t+e.phys.s}rank(){let e=[...this.entrants].sort((e,t)=>e.finished&&t.finished?e.finishTime-t.finishTime:e.finished?-1:t.finished?1:t.progress-e.progress);e.forEach((e,t)=>{e.place=t+1}),this.order=e}order=[];rescue(){let e=this.player.phys;e.reset(e.s,this.line.offset(e.s)*.5,0),this.player.snap(),this.player.snap(),this.wrongWay=this.stuck=0}gap(e,t){return(e.progress-t.progress)/Math.max(8,t.phys.vx)}apply(e){for(let t of this.entrants){t.apply(e,this.world,this.headlights);let n=t.init.spec.body,r=t.visual.chassis.matrixWorld;t.visual.root.updateMatrixWorld(!0);let i=y3(n);this.glows.set(t.index,r,i.front,i.rear,this.headlights,.8+t.brakeLight*4.2)}for(let e=this.entrants.length;e<8;e++)Q.uCarPos.value[e].w=0;this.glows.flush()}dispose(){this.world.scene.remove(this.group),this.entrants.forEach(e=>e.visual.dispose()),this.particles.dispose(),this.skids.dispose(),this.glows.dispose();for(let e=0;e<8;e++)Q.uCarPos.value[e].w=0}},cb=y0(),lb=new WeakMap;function ub(e){let t=lb.get(e);return t||(t=new S6(e.track),lb.set(e,t)),t}var db={office:0,punched:1,corridor:2,balcony:3,warehouse:4,roof:5,tower:6},fb=new gf(-1,1,1,-1,0,1),pb=new class extends vo{constructor(){super(),this.setAttribute(`position`,new ro([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new ro([0,2,0,0,2,0],2))}},mb=class{constructor(e){this._mesh=new Ts(pb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},hb=`
precision highp float;
#define sat(x) clamp(x,0.,1.)
float h21(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
vec2 h22(vec2 p){vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.xx+p3.yz)*p3.zy);}
// 周期pで継ぎ目なく並ぶノイズ
float vn(vec2 x,vec2 p){vec2 i=floor(x),f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);
  #define H(o) h21(mod(i+o,p)+.5)
  return mix(mix(H(vec2(0,0)),H(vec2(1,0)),f.x),mix(H(vec2(0,1)),H(vec2(1,1)),f.x),f.y);}
float fbm(vec2 uv,vec2 p,int oct){float a=.5,s=0.,n=0.;for(int i=0;i<oct;i++){s+=a*vn(uv*p,p);n+=a;p*=2.;uv+=.37;a*=.5;}return s/n;}
// 最近点までの距離・2番目・セルid
vec3 voro(vec2 uv,vec2 p,float jit){vec2 x=uv*p,i=floor(x),f=fract(x);float a=9.,b=9.,id=0.;
  for(int y=-1;y<=1;y++)for(int k=-1;k<=1;k++){vec2 g=vec2(k,y);vec2 c=mod(i+g,p);vec2 o=h22(c+3.7)*jit+(1.-jit)*.5;
    vec2 r=g+o-f;float d=dot(r,r);if(d<a){b=a;a=d;id=h21(c+9.1);}else if(d<b)b=d;}
  return vec3(sqrt(a),sqrt(b),id);}
`,gb=`out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,_b={concrete:{strength:.5,body:`
    float n=fbm(uv,vec2(8.),6),m=fbm(uv+.31,vec2(3.),5);
    vec3 v=voro(uv,vec2(70.),1.);float pit=smoothstep(.10+.16*fract(v.z*37.),.04,v.x)*step(.90,v.z);
    vec3 v2=voro(uv+.13,vec2(190.),1.);float pit2=smoothstep(.26,.08,v2.x)*step(.90,v2.z);
    float grain=vn(uv*512.,vec2(512.));
    h=n*.35+grain*.05-pit*.40-pit2*.2;
    float streak=fbm(vec2(uv.x,uv.y*.12),vec2(38.,6.),4);
    alb=.5+(m-.5)*.34+(n-.5)*.22+(grain-.5)*.07-pit*.18-pit2*.12-(1.-smoothstep(.36,.55,streak))*.10;
    cav=1.-pit*.7-pit2*.5;`},paint:{strength:.12,body:`
    float n=fbm(uv,vec2(60.),3),m=fbm(uv,vec2(5.),5);
    vec3 v=voro(uv,vec2(30.),1.);float chip=smoothstep(.16,.10,v.x)*step(.965,v.z);
    h=n*.3-chip*.5;alb=.5+(m-.5)*.16-chip*.25;
    float drip=fbm(vec2(uv.x,uv.y*.08),vec2(64.,4.),3);alb-=smoothstep(.58,.8,drip)*.12;cav=1.-chip*.6;`},zinc:{strength:.1,body:`
    vec3 v=voro(uv,vec2(34.),1.);float n=fbm(uv,vec2(9.),5);
    h=v.z*.10+n*.1;alb=.5+(v.z-.5)*.13+(n-.5)*.22;cav=1.;`},rubber:{strength:.25,body:`
    float n=vn(uv*190.,vec2(190.)),m=fbm(uv,vec2(6.),4);
    h=n*.35;alb=.5+(m-.5)*.12;cav=1.;`},louver:{strength:1,body:`
    float y=uv.y*10.;float f=fract(y);
    float lip=smoothstep(.0,.18,f)*(1.-smoothstep(.62,1.,f));
    vec2 q=vec2(uv.x*100.+step(1.,mod(floor(uv.y*100.),2.))*.5,uv.y*100.);vec2 g=fract(q)-.5;
    float hole=smoothstep(.30,.22,length(g))*step(.22,f)*step(f,.60);
    float n=fbm(uv,vec2(5.),5);
    h=lip*1.2-hole*.7;alb=.5+(n-.5)*.24-hole*.30-(1.-lip)*.12;cav=mix(.45,1.,lip)*(1.-hole*.75);`},tile:{strength:.7,body:`
    vec2 q=uv*vec2(2.,4.);vec2 g=abs(fract(q)-.5);vec2 w=vec2(.006,.012);
    float jx=smoothstep(.5-w.x*1.6,.5-w.x*.6,g.x),jy=smoothstep(.5-w.y*1.6,.5-w.y*.6,g.y);float j=max(jx,jy);
    vec2 id=floor(q);float r=h21(mod(id,vec2(2.,4.))+5.3);
    float n=fbm(uv,vec2(6.),5),wv=fbm(uv,vec2(3.),2);
    h=-j*.8+wv*.5+(r-.5)*.05;
    float grime=fbm(vec2(uv.x,uv.y*.3),vec2(20.,5.),4);
    alb=.5+(r-.5)*.05+(n-.5)*.10-j*.30-smoothstep(.5,.8,grime)*.08;cav=1.-j*.7;`},corrugated:{strength:1.2,body:`
    float x=fract(uv.x*10.);float r=smoothstep(.05,.2,x)*(1.-smoothstep(.55,.7,x));
    float n=fbm(uv,vec2(4.),5);float rust=smoothstep(.62,.8,fbm(vec2(uv.x,uv.y*.2)+.2,vec2(24.,5.),5));
    h=r*1.0;alb=.5+(n-.5)*.2-rust*.16;cav=mix(.6,1.,r);`},tar:{strength:.7,body:`
    vec3 v=voro(uv,vec2(90.),1.);float n=fbm(uv,vec2(6.),5);
    h=(1.-v.x)*.6;alb=.5+(v.z-.5)*.35+(n-.5)*.2;cav=smoothstep(.0,.45,v.y-v.x)*.6+.4;`},paver:{strength:.6,body:`
    vec2 q=uv*vec2(10.,20.);q.x+=.5*step(1.,mod(floor(q.y),2.));vec2 id=vec2(mod(floor(q.x),10.),mod(floor(q.y),20.));vec2 g=abs(fract(q)-.5);
    float j=max(smoothstep(.455,.49,g.x),smoothstep(.41,.48,g.y));float r=h21(id+2.7);
    float n=fbm(uv,vec2(7.),5),gr=vn(uv*380.,vec2(380.));
    h=-j*.55+(r-.5)*.10+gr*.05;alb=.5+(r-.5)*.26+(n-.5)*.30+(gr-.5)*.08-j*.22;cav=1.-j*.6;`}},vb=Object.fromEntries(Object.keys(_b).map((e,t)=>[e,t])),yb=`
  vec3 a=voro(uv,vec2(185.),1.),b=voro(uv+.217,vec2(300.),1.),c=voro(uv+.51,vec2(132.),1.);
  float ea=a.y-a.x,eb=b.y-b.x,ec=c.y-c.x;
  float big=step(.66,c.z);
  float sa=smoothstep(.02,.30,ea)*(.55+.45*a.z),sb=smoothstep(.02,.3,eb)*(.35+.35*b.z),sc=smoothstep(.03,.22,ec)*(.8+.2*c.z)*big;
  float hh=max(max(sa,sb),sc);
  float n=fbm(uv,vec2(5.),5),m=fbm(uv+.7,vec2(17.),4);
  h=hh*.9+(n-.5)*.25;
  float tone=sc>=max(sa,sb)?c.z*7.-4.6:(sa>sb?a.z:b.z);
  tone=fract(tone*3.7);
  alb=mix(.20,.34+.42*tone*tone,smoothstep(.12,.55,hh))+(n-.5)*.10+(m-.5)*.12;
  cav=smoothstep(.0,.55,hh);
`;function bb(e,t,n,r,a,o,s=1){let c=new or(r,r,{type:_,format:T,depthBuffer:!1,minFilter:i,magFilter:i,wrapS:os,wrapT:os}),l=new fu({glslVersion:yt,vertexShader:gb,depthTest:!1,depthWrite:!1,fragmentShader:`${hb}in vec2 vUv;out vec4 o;void main(){vec2 uv=vUv;float h=0.,alb=.5,cav=1.;${t}o=vec4(h,alb,cav,1.);}`}),u=new fu({glslVersion:yt,vertexShader:gb,depthTest:!1,depthWrite:!1,uniforms:{t:{value:c.texture},k:{value:n*4*(r/1024)}},fragmentShader:`precision highp float;uniform sampler2D t;uniform float k;in vec2 vUv;out vec4 o;
      void main(){ivec2 s=textureSize(t,0),p=ivec2(gl_FragCoord.xy);
      #define T(I,J) texelFetch(t,ivec2((p.x+(I)+s.x)%s.x,(p.y+(J)+s.y)%s.y),0).x
      float dx=(T(1,0)-T(-1,0))*2.+(T(1,1)-T(-1,1))+(T(1,-1)-T(-1,-1));
      float dy=(T(0,1)-T(0,-1))*2.+(T(1,1)-T(1,-1))+(T(-1,1)-T(-1,-1));
      vec3 n=normalize(vec3(-dx*k*.25,-dy*k*.25,1.));vec4 c=texelFetch(t,p,0);
      o=vec4(n.xy*.5+.5,clamp(c.z,0.,1.),clamp(c.y,0.,1.));}`}),d=new mb(l),f=e.getRenderTarget();e.setRenderTarget(c),d.render(e),d.material=u,e.setRenderTarget(a,o),d.render(e),e.setRenderTarget(f),c.dispose(),l.dispose(),u.dispose(),d.dispose()}function xb(e,t=1024){let n=Object.keys(_b),r={format:T,type:u,depthBuffer:!1,generateMipmaps:!0,minFilter:l,magFilter:s,wrapS:os,wrapT:os,anisotropy:Math.min(8,e.capabilities.getMaxAnisotropy()),colorSpace:``},i=new cr(t,t,n.length,r);n.forEach((r,a)=>{i.texture.generateMipmaps=a===n.length-1,bb(e,_b[r].body,_b[r].strength,t,i,a)});let a=new or(t,t,r);return bb(e,yb,.42,t,a,0),{detail:i.texture,asphalt:a.texture}}var Sb=class{pos=[];nor=[];uv=[];col=[];mat=[];fx=[];s=[];fwd=[];idx=[];curS=-1;curF=[0,0,1];interior=0;sMap=null;get count(){return this.pos.length/3}vert(e,t,n,r,i,a,o,s,c,l=1,u=this.curS,d=this.curF){return this.pos.push(e,t,n),this.nor.push(r,i,a),this.uv.push(o,s),this.col.push(Math.sqrt(Math.max(0,c.c[0])),Math.sqrt(Math.max(0,c.c[1])),Math.sqrt(Math.max(0,c.c[2])),l),this.mat.push(vb[c.layer??`paint`]/255,c.rough??.7,c.metal??0,c.emis??0),this.fx.push(c.retro??0,c.bump??.5,this.interior,(c.blink??0)/255),this.s.push(this.sMap&&u>=0?this.sMap(u):u<0?-.75:u),this.fwd.push(d[0],d[1],d[2]),this.count-1}quadIdx(e,t,n,r){this.idx.push(e,t,n,e,n,r)}quad(e,t,n,r=[1,1,1,1]){let[i,a,o,s]=e,c=[a[0]-i[0],a[1]-i[1],a[2]-i[2]],l=[s[0]-i[0],s[1]-i[1],s[2]-i[2]],u=c[1]*l[2]-c[2]*l[1],d=c[2]*l[0]-c[0]*l[2],f=c[0]*l[1]-c[1]*l[0],p=Math.hypot(u,d,f)||1;u/=p,d/=p,f/=p;let m=Math.hypot(c[0],c[1],c[2]),h=Math.hypot(l[0],l[1],l[2]),[g,_,v,y]=n??[0,0,m,h],b=this.vert(...i,u,d,f,g,_,t,r[0]);this.vert(...a,u,d,f,v,_,t,r[1]),this.vert(...o,u,d,f,v,y,t,r[2]),this.vert(...s,u,d,f,g,y,t,r[3]),this.quadIdx(b,b+1,b+2,b+3)}box(e,t,n,r,i,a,o={}){let s=(a,o,s)=>[e[0]+n[0]*t[0]*a+r[0]*t[1]*o+i[0]*t[2]*s,e[1]+n[1]*t[0]*a+r[1]*t[1]*o+i[1]*t[2]*s,e[2]+n[2]*t[0]*a+r[2]*t[1]*o+i[2]*t[2]*s],c=(n[1]*r[2]-n[2]*r[1])*i[0]+(n[2]*r[0]-n[0]*r[2])*i[1]+(n[0]*r[1]-n[1]*r[0])*i[2],l=(e,t,n,r)=>c>0?this.quad([e,t,n,r],a):this.quad([t,e,r,n],a);l(s(-1,-1,1),s(1,-1,1),s(1,1,1),s(-1,1,1)),l(s(1,-1,-1),s(-1,-1,-1),s(-1,1,-1),s(1,1,-1)),l(s(1,-1,1),s(1,-1,-1),s(1,1,-1),s(1,1,1)),l(s(-1,-1,-1),s(-1,-1,1),s(-1,1,1),s(-1,1,-1)),o.top||l(s(-1,1,1),s(1,1,1),s(1,1,-1),s(-1,1,-1)),o.bottom||l(s(-1,-1,-1),s(1,-1,-1),s(1,-1,1),s(-1,-1,1))}abox(e,t,n,r,i,a,o,s=0,c={}){let l=Math.cos(s),u=Math.sin(s);this.box([e,t,n],[r,i,a],[l,0,-u],[0,1,0],[u,0,l],o,c)}tube(e,t,n,r,i,a=8,o=!1){let s=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],c=Math.hypot(...s)||1;s[0]/=c,s[1]/=c,s[2]/=c;let l=Math.abs(s[1])<.9?[0,1,0]:[1,0,0],u=s[1]*l[2]-s[2]*l[1],d=s[2]*l[0]-s[0]*l[2],f=s[0]*l[1]-s[1]*l[0],p=Math.hypot(u,d,f);u/=p,d/=p,f/=p;let m=s[1]*f-s[2]*d,h=s[2]*u-s[0]*f,g=s[0]*d-s[1]*u,_=this.count;for(let o=0;o<=a;o++){let s=o/a*Math.PI*2,l=Math.cos(s),p=Math.sin(s),_=u*l+m*p,v=d*l+h*p,y=f*l+g*p,b=o/a*Math.PI*2*Math.max(n,r);this.vert(e[0]+_*n,e[1]+v*n,e[2]+y*n,_,v,y,b,0,i),this.vert(t[0]+_*r,t[1]+v*r,t[2]+y*r,_,v,y,b,c,i)}for(let e=0;e<a;e++){let t=_+e*2;this.idx.push(t,t+2,t+1,t+1,t+2,t+3)}if(o)for(let[o,c,l]of[[t,r,1],[e,n,-1]]){let e=this.vert(o[0],o[1],o[2],s[0]*l,s[1]*l,s[2]*l,0,0,i);for(let e=0;e<=a;e++){let t=e/a*Math.PI*2,n=Math.cos(t),r=Math.sin(t);this.vert(o[0]+(u*n+m*r)*c,o[1]+(d*n+h*r)*c,o[2]+(f*n+g*r)*c,s[0]*l,s[1]*l,s[2]*l,n*c,r*c,i)}for(let t=0;t<a;t++)l>0?this.idx.push(e,e+1+t,e+2+t):this.idx.push(e,e+2+t,e+1+t)}}strip(e,t,n,r,i,a,o,s={}){let c=n-t;if(c<=0)return;let l=Math.max(1,Math.round(c/r)),u=y0(),d=this.count;for(let n=0;n<=l;n++){let r=t+c*n/l;e.sample(r,u);let d=Cb(i[0],r,u),f=Cb(i[1],r,u),p=Cb(a[0],r,u),m=Cb(a[1],r,u),h=p-d,g=m-f,_=Math.hypot(h,g)||1,v=-g/_,y=h/_;s.n&&(v=s.n[0],y=s.n[1]);let b=u.rx*v+u.ux*y,x=u.ry*v+u.uy*y,S=u.rz*v+u.uz*y,C=[u.tx,u.ty,u.tz],w=s.uvOffset??0;this.vert(u.x+u.rx*d+u.ux*f,u.y+u.ry*d+u.uy*f,u.z+u.rz*d+u.uz*f,b,x,S,r,w,o,s.ao0??1,r,C),this.vert(u.x+u.rx*p+u.ux*m,u.y+u.ry*p+u.uy*m,u.z+u.rz*p+u.uz*m,b,x,S,r,w+_,o,s.ao1??1,r,C)}for(let e=0;e<l;e++){let t=d+e*2;this.idx.push(t,t+1,t+2,t+2,t+1,t+3)}}profile(e,t,n,r,i,a,o={}){let s=i.length-+!o.closed,c=0;for(let l=0;l<s;l++){let s=i[l],u=i[(l+1)%i.length];this.strip(e,t,n,r,s,u,Array.isArray(a)?a[l]:a,{ao0:o.ao?.[l]??1,ao1:o.ao?.[(l+1)%i.length]??1,uvOffset:c}),typeof s[0]==`number`&&typeof u[0]==`number`&&typeof s[1]==`number`&&typeof u[1]==`number`?c+=Math.hypot(u[0]-s[0],u[1]-s[1]):c+=1}}frame(e,t,n=0,r=0){let i=e.sample(t,y0());return this.curS=t,this.curF=[i.tx,i.ty,i.tz],new wb([i.x+i.rx*n+i.ux*r,i.y+i.ry*n+i.uy*r,i.z+i.rz*n+i.uz*r],[i.rx,i.ry,i.rz],[i.ux,i.uy,i.uz],[i.tx,i.ty,i.tz],i)}build(){if(!this.idx.length)return null;let e=new vo,t=this.count,n=(e,n)=>{let r=new Int16Array(t*n);for(let t=0;t<r.length;t++)r[t]=Math.max(-1,Math.min(1,e[t]))*32767;return new eo(r,n,!0)},r=(e,n)=>{let r=new Uint8Array(t*n);for(let t=0;t<r.length;t++)r[t]=Math.round(Math.max(0,Math.min(1,e[t]))*255);return new eo(r,n,!0)},i=e=>{let n=[];for(let r=0;r<t;r++)n.push(e[r*3],e[r*3+1],e[r*3+2],0);return n};return e.setAttribute(`position`,new eo(new Float32Array(this.pos),3)),e.setAttribute(`normal`,n(i(this.nor),4)),e.setAttribute(`uv`,new eo(new Float32Array(this.uv),2)),e.setAttribute(`aCol`,r(this.col,4)),e.setAttribute(`aMat`,r(this.mat,4)),e.setAttribute(`aFx`,r(this.fx,4)),e.setAttribute(`aS`,new eo(new Float32Array(this.s),1)),e.setAttribute(`aFwd`,n(i(this.fwd),4)),e.setIndex(new eo(t>65535?new Uint32Array(this.idx):new Uint16Array(this.idx),1)),e.computeBoundingSphere(),e}},Cb=(e,t,n)=>typeof e==`number`?e:e(t,n),wb=class e{o;r;u;f;p;constructor(e,t,n,r,i){this.o=e,this.r=t,this.u=n,this.f=r,this.p=i}at(e,t,n){let{o:r,r:i,u:a,f:o}=this;return[r[0]+i[0]*e+a[0]*t+o[0]*n,r[1]+i[1]*e+a[1]*t+o[1]*n,r[2]+i[2]*e+a[2]*t+o[2]*n]}upright(){let t=Math.hypot(this.f[0],this.f[2]),n=[this.f[0]/t,0,this.f[2]/t];return new e(this.o,[-n[2],0,n[0]],[0,1,0],n,this.p)}flip(){return new e(this.o,[-this.r[0],-this.r[1],-this.r[2]],this.u,[-this.f[0],-this.f[1],-this.f[2]],this.p)}},Tb=class{track;course;tunnels=[];walls=[];pavements=[];bridges=[];lampSecs=[];cities=[];laneSecs=[];grades=[];verges=[];trees=[];crossings=[];lamps=[];tp=y0();constructor(e,t){this.course=e,this.track=t;for(let n of e.sections){let e={...n,span:C0(t,n.from,n.to)};n.type===`tunnel`?this.tunnels.push(e):n.type===`wall`?this.walls.push(e):n.type===`pavement`?this.pavements.push(e):n.type===`bridge`?this.bridges.push(e):n.type===`lamps`?this.lampSecs.push(e):n.type===`city`?this.cities.push(e):n.type===`lanes`?this.laneSecs.push(e):n.type===`grade`?this.grades.push(e):n.type===`verge`?this.verges.push(e):n.type===`trees`&&this.trees.push(e)}for(let n of e.signs)n.kind===`crosswalk`&&this.crossings.push({s:t.cpToS(n.at),...n.name?{name:n.name}:{}})}tunnelAt(e,t=0){return this.tunnels.find(n=>w0(this.track,n.span,e,t))}bridgeAt(e,t=0){return this.bridges.find(n=>w0(this.track,n.span,e,t))}tunnelWeight(e,t=10){let n=0;for(let r of this.tunnels)n=Math.max(n,T0(this.track,r.span,e,t));return n}pavementWeight(e,t){let n=0;for(let r of this.pavements)(r.style??`red`)===t&&(n=Math.max(n,T0(this.track,r.span,e,t===`red`?.6:.5)));return n}wallAt(e,t){if(this.tunnelAt(e))return`tunnel`;for(let n of this.walls){let r=n.side??`both`;if((r===`both`||r===`left`&&t<0||r===`right`&&t>0)&&w0(this.track,n.span,e))return n.style??`noise`}return this.bridgeAt(e)?`rail`:`parapet`}lanesAt(e){let t=this.course.road,n=t.lanes,r=t.shoulder;for(let i of this.laneSecs){let a=T0(this.track,i.span,e,12);n+=(i.count-n)*a,r+=((i.shoulder??t.shoulder)-r)*a}return[n,r]}gradeAt(e){return this.grades.some(t=>w0(this.track,t.span,e))}heightAt(e){return this.track.sample(e,this.tp).y}viaductAt(e){return!this.tunnelAt(e,6)&&this.heightAt(e)>2.5}wallTop(e,t=!1){return e>1||t?1:1+(1-e)+.2*f0(1,0,e)}makeLamps(){let{track:e,course:t}=this,n=e.length,r={white:[1,.93,.84],warm:[1,.8,.56],sodium:[1,.55,.17]},i=[],a=t.lamps.spacing*.5,o=0;for(;a<n-t.lamps.spacing*.4;){let n=this.lampSecs.find(t=>w0(e,t.span,a)),s=n?.spacing??t.lamps.spacing,c=n?.side??t.lamps.side,l=n?.style??t.lamps.style;if(!this.tunnelAt(a,6)){let n=c===`left`?[-1]:c===`right`?[1]:c===`both`?[-1,1]:[o%2?1:-1];for(let s of n){let n=e.sample(a,this.tp),c=s*(n.half-1),u=t.lamps.height,d=r[l],f=235*t.lamps.power*(u/8.5)**2*(.93+.14*Math.abs(Math.sin(o*12.9898)));i.push({s:a,pos:[n.x+n.rx*c+n.ux*u,n.y+n.ry*c+n.uy*u,n.z+n.rz*c+n.uz*u],color:[d[0]*f,d[1]*f,d[2]*f],range:46,type:0,axis:[n.tx,n.ty,n.tz],half:.05})}}a+=s,o++}for(let t of this.tunnels){let r=Math.max(1,Math.round(t.span.len/12)),a=t.span.len/r,o=t.lamp===`white`?[1,.95,.86]:[1,.56,.18];for(let s=0;s<r;s++)for(let r of[-1,1]){let c=t.span.from+(s+.5)*a,l=e.sample(c,this.tp),u=r*(l.half-.55);i.push({s:m0(c,n)+r*.01,pos:[l.x+l.rx*u+l.ux*4.72,l.y+l.ry*u+l.uy*4.72,l.z+l.rz*u+l.uz*4.72],color:[o[0]*26,o[1]*26,o[2]*26],range:24,type:1,axis:[l.tx,l.ty,l.tz],half:a*.5-.4})}}return i.sort((e,t)=>e.s-t.s),this.lamps.push(...i),i}runs(e,t,n){let r=this.track.length,i=[],a=Math.ceil(r/t),o=0,s=e(t*.5);for(let c=1;c<=a;c++){let l=Math.min(r,c*t),u=c===a?void 0:e(l+t*.5),d=Math.floor((l+1e-6)/n)!==Math.floor((l-t+1e-6)/n)||c===a;(u!==s||d)&&(l-o>.001&&i.push({a:o,b:l,key:s}),o=l,s=u)}return i}},Eb=(e,t,n=[],r=16,i=2048)=>{let a=Math.max(1,e.length),o=a+r+n.length+r,s=new Float32Array(o*3*4),c=(e,t)=>{s.set([...t.pos,t.range],e*4),s.set([...t.color,t.type],(o+e)*4),s.set([...t.axis,t.half],(2*o+e)*4)};for(let e=0;e<o;e++)s[e*4+1]=-1e4,s[e*4+3]=1,s[(2*o+e)*4]=1;e.forEach((e,t)=>c(t,e)),n.forEach((e,t)=>c(a+r+t,e));let l=new Float32Array(i);if(e.length){let n=0,r=n=>e[m0(n,a)].s+Math.floor(n/a)*t;n=-1;for(let e=0;e<i;e++){let a=e/(i-1)*t;for(;r(n+1)<=a;)n++;let o=r(n),s=r(n+1);l[e]=n+J((a-o)/Math.max(.001,s-o),0,1)}}return{data:s,W:o,N:a,idx:l,extraStart:a+r}},e8={c:[.3,.292,.275],layer:`concrete`,rough:.86,bump:.7},t8={c:[.17,.165,.158],layer:`concrete`,rough:.9,bump:.8},n8={c:[.4,.42,.43],layer:`zinc`,rough:.46,metal:.55,bump:.3},r8={c:[.3,.31,.32],layer:`paint`,rough:.42,bump:.4},i8={c:[.2,.235,.225],layer:`paint`,rough:.55,bump:.5},a8={c:[.33,.36,.345],layer:`louver`,rough:.5,metal:.15,bump:.9},o8={c:[.035,.036,.04],layer:`rubber`,rough:.7,bump:.3},s8={c:[.55,.545,.5],layer:`tile`,rough:.24,bump:.35},c8={c:[.4,.39,.37],layer:`concrete`,rough:.85,bump:.6},l8={c:[.255,.238,.215],layer:`paver`,rough:.8,bump:.7},u8={c:[.62,.42,.04],layer:`paver`,rough:.7,bump:.9},d8={c:[.56,.575,.57],layer:`zinc`,rough:.42,metal:.2,bump:.25},f8={c:[.095,.08,.066],layer:`paint`,rough:.45,bump:.3},p8={c:[.055,.045,.034],layer:`tar`,rough:.95,bump:.8},m8={c:[.05,.06,.03],layer:`tar`,rough:.9,bump:1},h8={c:[.085,.082,.08],layer:`concrete`,rough:.9,bump:.8};function g8(e,t,n,r,i=0){let a=Math.max(1,Math.round((n-t)/2)),o=[],s=[],c=[],l=[],u=[],d=[],f=[],p=[],m=y0();for(let p=0;p<=a;p++){let h=t+(n-t)*p/a;e.sample(h,m);let g=r(h,m),_=g.tL??-(m.half+.03),v=m.half+.03;for(let e=0;e<=2;e++){let t=_+(v-_)*e/2;o.push(m.x+m.rx*t,m.y+m.ry*t,m.z+m.rz*t),s.push(m.ux,m.uy,m.uz),d.push(m.tx,m.ty,m.tz),c.push(h+i,t),l.push(m.half,g.red,g.tun,g.via),u.push(g.yellow,g.dots,g.lanes,g.shoulder),f.push(g.lamp)}}for(let e=0;e<a;e++)for(let t=0;t<2;t++){let n=e*3+t;p.push(n,n+1,n+3,n+3,n+1,n+3+1)}let h=new vo,g=(e,t)=>new eo(new Float32Array(e),t);return h.setAttribute(`position`,g(o,3)),h.setAttribute(`normal`,g(s,3)),h.setAttribute(`aTrack`,g(c,2)),h.setAttribute(`aRoad`,g(l,4)),h.setAttribute(`aMark`,g(u,4)),h.setAttribute(`aFwd`,g(d,3)),h.setAttribute(`aLamp`,g(f,1)),h.setIndex(p),h.computeBoundingSphere(),h}function _8(e,t,n){return g8(e.track,t,n,(t,n)=>{let r=e.tunnelWeight(t,9),[i,a]=e.lanesAt(t);return{red:e.pavementWeight(t,`red`),dots:e.pavementWeight(t,`dots`),tun:r,via:+!!e.viaductAt(t),yellow:+(r>.5||Math.abs(n.kappa)>1/95&&!e.gradeAt(t)),lanes:i,shoulder:a,lamp:0}})}function v8(e,t,n,r,i,a,o,s=!1){let c=(e,t)=>{for(let i=Math.ceil(n/e-1e-6)*e;i<r-.01;i+=e)t(i)};if(e===`open`){c(2,e=>{let n=t.frame(o,e),r=i*(n.p.half-.12);t.tube(n.at(r,0,0),n.at(r,.035,0),.12,.1,o8,10,!0),t.tube(n.at(r,.03,0),n.at(r,.8,0),.04,.036,{c:[.72,.15,.02],rough:.45,emis:.02},8,!0);for(let e of[.42,.62])t.tube(n.at(r,e,0),n.at(r,e+.1,0),.043,.043,{c:[.85,.86,.84],retro:.9,rough:.3},8)});return}let l=e===`beam`?.12:.17,u=s?10:2.5;if(a(t,n,r,u,[[0,0],[.01,l],[.17,l+.01],[.18,l-.06]],c8,[.55,.95,1,.8]),e===`beam`)s?a(t,n,r,u,[[.26,.44],[.21,.52],[.26,.6],[.21,.68],[.26,.76]],d8,[.7,1,.75,1,.9]):a(t,n,r,u,[[.27,.44],[.21,.48],[.21,.53],[.27,.585],[.27,.615],[.21,.67],[.21,.72],[.27,.76]],d8,[.7,.9,1,.75,.75,1,1,.9]),a(t,n,r,s?u:5,[[.285,.76],[.285,.44]],d8,[.8,.6]),s?c(4,e=>{let n=t.frame(o,e),r=i*(n.p.half+.35);t.box(n.at(r,.4,0),[.05,.4,.05],n.r,n.u,n.f,d8,{bottom:!0})}):c(2,e=>{let n=t.frame(o,e),r=i*(n.p.half+.35);t.tube(n.at(r,0,0),n.at(r,.8,0),.057,.057,d8,8,!0),t.box(n.at(r-i*.05,.6,0),[.03,.05,.05],n.r,n.u,n.f,n8)});else if(e===`guard`){for(let[e,i]of[[.8,.03],[.52,.019],[.28,.019]]){let o=[];for(let t=0;t<=6;t++){let n=Math.PI-t/6*Math.PI*2;o.push([.32+Math.cos(n)*i,l+e+Math.sin(n)*i])}a(t,n,r,2.5,o,f8)}c(2,e=>{let n=t.frame(o,e),r=i*(n.p.half+.32);t.tube(n.at(r,l-.02,0),n.at(r,l+.86,0),.036,.036,f8,8,!0)})}else e===`gap`&&c(1.5,e=>{let n=t.frame(o,e),r=i*(n.p.half+.45);t.tube(n.at(r,0,0),n.at(r,.85,0),.057,.057,{...n8,c:[.5,.51,.52],metal:.8,rough:.3},10,!0),t.tube(n.at(r,.66,0),n.at(r,.74,0),.059,.059,{c:[.85,.6,.05],retro:.8,rough:.35},10)})}function y8(e,t,n){let{track:r}=e,i=r.length,a=t.side===`right`?1:-1,o=t.style??`pave`,s=t.span.from,c=t.span.len;for(;c>.01;){let e=Math.min(c,10-s%10||10,i-s),l=s,u=s+e;s=m0(s+e,i),c-=e;let d=n((l+u)/2),f=(e,t,n)=>{let i=e.map(([e,t])=>[(t,n)=>a*(n.half+e),t]),o=n??e.map(()=>1);a<0?d.profile(r,l,u,5,i.reverse(),Array.isArray(t)?[...t].reverse():t,{ao:[...o].reverse()}):d.profile(r,l,u,5,i,t,{ao:o})},p=(e,t,n,i,o=1,s=1)=>d.strip(r,l,u,5,a>0?[(t,n)=>n.half+e,n]:[(e,n)=>-(n.half+t),n],a>0?[(e,n)=>n.half+t,n]:[(t,n)=>-(n.half+e),n],i,a>0?{ao0:o,ao1:s}:{ao0:s,ao1:o});if(o===`pave`){let e=t.far-t.near;p(t.near,t.far,.165,l8,.95,.85),e>3&&p(t.near+1.5,t.near+1.8,.171,u8),f([[t.far,.165],[t.far,-.4]],c8)}else if(o===`grass`)p(t.near,t.far,.09,m8,.9,.9),f([[t.far,.09],[t.far,-.4]],p8);else{let e=t.near,n=t.far,r=n-e,i=Math.min(.35,r*.18),a=Math.min(.85,.35+r*.16);f([[e,0],[e+.01,.16],[e+.13,.17],[e+.14,.1]],c8,[.6,.95,1,.7]),p(e+.13,n-.13,.1,p8,.6,.6),f([[n-.14,.1],[n-.13,.17],[n-.01,.16],[n,-.3]],c8,[.7,1,.95,.6]),f([[e+i,.1],[e+i-.05,a*.55],[e+i+.12,a*.94],[e+r*.5,a],[n-i-.12,a*.94],[n-i+.05,a*.55],[n-i,.1]],m8,[.3,.7,.95,1,.95,.7,.3])}}}function b8(e,t,n){let{track:r}=e,i=r.length,a=t.wall===`concrete`?{...e8,c:[.26,.255,.245]}:t.wall===`panel`?{...s8,c:[.44,.46,.46],layer:`paint`,rough:.3}:s8,o=e=>(t,n)=>n.half+e,s=e=>(t,n)=>-(n.half+e),c=[],l=t.span.from,u=t.span.len;for(;u>.01;){let e=Math.min(u,120-l%120||120,i-l);c.push([l,l+e]),l=m0(l+e,i),u-=e}let d={c:t.lamp===`white`?[.06,.3,.2]:[.5,.24,.05],layer:`paint`,rough:.35,bump:.1};for(let[e,i]of c){let c=n((e+i)/2);c.interior=1;let l=[[o(0),0],[o(.02),.14],[o(.09),.26],[o(.12),.95],[o(.36),.97],[o(.37),1.12],[o(.375),1.24],[o(.42),3.7],[o(.4),3.72],[o(.44),4.55],[o(-.75),5.35],[0,5.369999999999999]],u=[e8,e8,e8,t8,d,a,a,n8,h8,h8,h8];u[4]=a,u[5]=d;let f=[.45,.6,.85,1,.75,.9,.95,1,.9,.75,.7,.75];c.profile(r,e,i,2.5,l,u,{ao:f});let p=l.map(([e,t])=>[typeof e==`number`?e:(t,n)=>-e(t,n),t]).reverse();c.profile(r,e,i,2.5,p,[...u].reverse(),{ao:[...f].reverse()});for(let t of[-1,1]){let n=t>0?o:s,a=(a,o,s,l)=>{let u=[];for(let e=0;e<=6;e++){let r=Math.PI-e/6*Math.PI*2;u.push([n(a+t*Math.cos(r)*s*1),o+Math.sin(r)*s])}c.profile(r,e,i,5,u,l)};a(.3,4.12,.05,n8),t<0&&a(.3,4.28,.035,{...n8,c:[.45,.08,.05],metal:0})}let m=t.lamp===`white`?[1,.95,.86]:[1,.56,.18];for(let t=Math.ceil(e/6)*6;t<i-.5;t+=6)for(let e of[-1,1]){let n=c.frame(r,t),i=e*(n.p.half-.5);c.box(n.at(i,4.86,1.5),[.13,.07,1.15],n.r,n.u,n.f,r8),c.box(n.at(i-e*.02,4.785,1.5),[.1,.012,1.08],n.r,n.u,n.f,{c:[m[0],m[1],m[2]],emis:.62,rough:.3}),c.box(n.at(i+e*.1,5,.9),[.012,.12,.02],n.r,n.u,n.f,n8),c.box(n.at(i+e*.1,5,2.1),[.012,.12,.02],n.r,n.u,n.f,n8)}for(let t=Math.ceil(e/12)*12;t<i-.5;t+=12){let e=c.frame(r,t);for(let t of[-1,1])c.box(e.at(t*(e.p.half+.395),2.4,0),[.012,1.4,.018],e.r,e.u,e.f,o8)}for(let t=Math.ceil(e/110)*110+30;t<i-6;t+=110){let e=c.frame(r,t);for(let t of[-1.15,1.15]){c.tube(e.at(t,4.62,-1.9),e.at(t,4.62,1.9),.52,.52,{...n8,c:[.33,.34,.34]},18);for(let n of[-1.9,1.9])c.tube(e.at(t,4.62,n-.06),e.at(t,4.62,n+.06),.57,.57,r8,18,!0),c.tube(e.at(t,4.62,n+Math.sign(n)*.061),e.at(t,4.62,n+Math.sign(n)*.066),.46,.46,o8,18,!0);for(let n of[-1.2,1.2])for(let r of[-.45,.45])c.box(e.at(t+r,5.12,n),[.02,.25,.02],e.r,e.u,e.f,n8)}}for(let t=Math.ceil(e/50)*50+10;t<i-2;t+=50){let e=c.frame(r,t),n=-(e.p.half+.33);Math.round(t/50)%3==0?(c.box(e.at(n,1.95,0),[.04,1,.55],e.r,e.u,e.f,{c:[.03,.26,.13],rough:.4}),c.box(e.at(n+.05,3.3,0),[.05,.22,.75],e.r,e.u,e.f,{c:[.04,.85,.35],emis:.17,rough:.3}),c.box(e.at(n+.105,3.3,0),[.006,.12,.12],e.r,e.u,e.f,{c:[.9,1,.92],emis:.22})):(c.box(e.at(n,1.65,0),[.05,.42,.6],e.r,e.u,e.f,{c:[.42,.03,.022],rough:.35}),c.box(e.at(n+.055,1.72,0),[.004,.12,.45],e.r,e.u,e.f,{c:[.75,.75,.72],rough:.4}),c.box(e.at(n+.05,2.28,0),[.05,.06,.06],e.r,e.u,e.f,{c:[1,.05,.02],emis:.55,rough:.3}))}}{let r=5.35,{track:i}=e;for(let e of[0,1]){let a=m0(t.span.from+(e?t.span.len:0),i.length),o=n(a);o.interior=0;let s=o.frame(i,a),c=e?s:s.flip(),l=s.p.half+.42,u=Math.max(6.949999999999999,1.4-s.p.y),d=e8;o.quad([c.at(l+1.4,r,.02),c.at(-l-1.4,r,.02),c.at(-l-1.4,u,.02),c.at(l+1.4,u,.02)],d);for(let e of[-1,1]){let t=e<0?-l-1.4:l-.02,n=e<0?-l+.02:l+1.4;o.quad([c.at(n,-1,.02),c.at(t,-1,.02),c.at(t,r,.02),c.at(n,r,.02)],d)}o.box(c.at(0,u+.15,.1),[l+1.6,.2,.4],c.r,c.u,c.f,t8);for(let e=0;e<26;e++){let t=-l+2*l*e/26,n=-l+2*l*(e+1)/26;o.quad([c.at(n,5.33,.07),c.at(t,5.33,.07),c.at(t+.12,5.69,.07),c.at(n+.12,5.69,.07)],e%2?{c:[.02,.02,.02],rough:.6}:{c:[.72,.46,.02],rough:.5,retro:.6})}for(let e of[-l*.6,0,l*.6])o.box(c.at(e,5.97,.35),[.18,.09,.22],c.r,c.u,c.f,r8)}let a=i.length,o=t.span.from,s=t.span.len;for(;s>.01;){let e=Math.min(s,120-o%120||120,a-o),t=n(o+e/2);t.interior=0;let r=(e,t)=>-(t.half+1.8),c=(e,t)=>t.half+1.8;t.profile(i,o,o+e,5,[[r,-1.2],[r,6.85],[c,6.85],[c,-1.2]],t8),o=m0(o+e,a),s-=e}}}var x8=[[.3,.29,.27],[.36,.34,.31],[.22,.225,.235],[.42,.41,.385],[.25,.2,.165],[.165,.17,.18],[.31,.27,.235],[.38,.385,.39],[.21,.155,.125]],S8=(e,t,n)=>t+(n-t)*e.next()**1.7,C8=(e,t,n)=>t>-14&&!!n.sky.water;function w8(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){e.pos.push(...t),e.nor.push(...n),e.uv.push(r,i),e.col.push(Math.sqrt(l[0]),Math.sqrt(l[1]),Math.sqrt(l[2]),p),e.mat.push(a/255,o,s,c),e.fx.push(u[0],u[1],d/8,f/8),e.s.push(m<0?-.75:m),e.fwd.push(n[2],0,-n[0])}var T8=class{pos=[];uv=[];pw=[];idx=[];add(e,t,n,r,i,a,o,s,c=!1){let l=Math.abs(r),u=n[1]*s[2]-n[2]*s[1],d=n[2]*s[0]-n[0]*s[2],f=n[0]*s[1]-n[1]*s[0];for(let t of c?[1]:[1,-1]){let r=this.pos.length/3,c=(r,a)=>this.pos.push(e[0]+s[0]*.17*t+u*r*l*t+n[0]*a*i,e[1]+s[1]*.17*t+d*r*l*t+n[1]*a*i,e[2]+s[2]*.17*t+f*r*l*t+n[2]*a*i);c(-1,-1),c(1,-1),c(1,1),c(-1,1);let[p,m,h,g]=a.uv;this.uv.push(p,m,h,m,h,g,p,g),this.pw.push(o,o,o,o),this.idx.push(r,r+1,r+2,r,r+2,r+3)}}build(){if(!this.idx.length)return null;let e=new vo;return e.setAttribute(`position`,new eo(new Float32Array(this.pos),3)),e.setAttribute(`uv`,new eo(new Float32Array(this.uv),2)),e.setAttribute(`aPow`,new eo(new Float32Array(this.pw),1)),e.setIndex(this.idx),e.computeBoundingSphere(),e}};function E8(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=[[e.c,e.s],[-e.s,e.c],[t.c,t.s],[-t.s,t.c]];for(let[o,s]of a)if(Math.abs(r*o+i*s)>e.hw*Math.abs(e.c*o+e.s*s)+e.hd*Math.abs(-e.s*o+e.c*s)+(t.hw*Math.abs(t.c*o+t.s*s)+t.hd*Math.abs(-t.s*o+t.c*s))+n)return!1;return!0}var ex=class{A;B;U=[0,1,0];x;z;constructor(e,t,n){let r=Math.cos(n),i=Math.sin(n);this.x=e,this.z=t,this.A=[r,0,i],this.B=[-i,0,r]}at(e,t,n){return[this.x+this.A[0]*e+this.B[0]*n,t,this.z+this.A[2]*e+this.B[2]*n]}box(e,t,n,r,i,a,o,s){e.box(this.at(t,n,r),[i,a,o],this.A,this.U,this.B,s)}wall(e,t,n,r,i,a,o,s,c){e.quad([this.at(t,a,n),this.at(r,a,i),this.at(r,o,i),this.at(t,o,n)],s,c)}};function tx(e,t,n,r,i=[0,0,1,1]){let a=new Sb;a.curS=-1,a.quad(n,{c:[1,1,1],emis:r,rough:.4},i);let o=a.build(),s=s4(e.q,{map:t}),c=new Ts(o,s);c.matrixAutoUpdate=!1,c.renderOrder=4,c.layers.enable(1),e.signs.push(c),e.disp.push(o,s,t)}function nx(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v=0){let y=Math.round(l/8*255)/255*8,b=Math.round(u/8*255)/255*8/u,x=y/l,S=e.count;w8(e,[t[0],r,t[2]],a,s*b,(r-v)*x,d,f,p,m,h,g,l,u,1,_),w8(e,[n[0],r,n[2]],o,(s+c)*b,(r-v)*x,d,f,p,m,h,g,l,u,1,_),w8(e,[n[0],i,n[2]],o,(s+c)*b,(i-v)*x,d,f,p,m,h,g,l,u,1,_),w8(e,[t[0],i,t[2]],a,s*b,(i-v)*x,d,f,p,m,h,g,l,u,1,_),e.quadIdx(S,S+1,S+2,S+3)}var rx={c:[.52,.545,.57],layer:`zinc`,rough:.36,metal:.35,bump:.15},ix={c:[.64,.65,.64],layer:`paint`,rough:.42,bump:.12},ax={c:[1,.97,.9],emis:.6,rough:.3},ox={c:[.55,.88,1],emis:.34,rough:.3};function sx(e,t){let n=new ex(e.x,e.z,e.rot??0),r=e.size??104,i=29.4,a=t.solid,o=t.facade,s=t.lay.track.nearest(e.x,e.z),c=t.lay.heightAt(s),l=Math.floor((c-2.4)/3.8)*3.8,u=Math.ceil((c+7.6)/3.8)*3.8;a.curS=s,a.curF=n.A,o.curS=s;let d=(e,t)=>{let n=e/60*Math.PI*2;return[Math.sin(n)*t,Math.cos(n)*t]},f=e=>{let t=e/60*Math.PI*2,r=Math.sin(t),i=Math.cos(t);return[n.A[0]*r+n.B[0]*i,0,n.A[2]*r+n.B[2]*i]},p=2*Math.PI*i/60,m=[.37,.61],h=[.36,.38,.41],g=e=>Math.abs(d(e+.5,i)[1])<9.3,_=(e,t,r,i,o,s=t)=>{let c=d(e,t),l=d(e+1,t),u=d(e,s),f=d(e+1,s);a.quad([n.at(c[0],r,c[1]),n.at(l[0],r,l[1]),n.at(f[0],i,f[1]),n.at(u[0],i,u[1])],o)},v=(e,t,r,i,o,s)=>{let c=d(e,t),l=d(e+1,t),u=d(e,r),f=d(e+1,r),p=[n.at(u[0],i,u[1]),n.at(f[0],i,f[1]),n.at(l[0],i,l[1]),n.at(c[0],i,c[1])];a.quad(o?p:[p[1],p[0],p[3],p[2]],s)};for(let e=0;e<60;e++){let c=d(e,i),y=d(e+1,i),b=n.at(c[0],0,c[1]),x=n.at(y[0],0,y[1]),S=g(e),C=(t,n)=>nx(o,b,x,t,n,f(e),f(e+1),e*p,p,3.8,p,db.tower,.62,.34,.46,h,m,s);S?(C(9.5,l),C(u,r)):C(9.5,r);for(let t=3;t*3.8<r;t++){let n=t*3.8;if(S&&n>l-.1&&n<u-.1)continue;let a=.045+.055*Math.exp(-Math.abs(n-u)/14)+.05*Math.exp(-(r-n)/9),o={...rx,emis:a};_(e,29.68,n-.14,n+.66,o),v(e,i,29.68,n+.66,!0,o),v(e,i,29.68,n-.14,!1,{...rx,emis:.02})}if(e%5==0){let t=d(e,29.82),i=f(e),o=[-i[2],0,i[0]];for(let[e,s]of Math.abs(t[1])<9.3?[[9.5,l],[u,r+2.4]]:[[9.5,r+2.4]])a.box(n.at(t[0],(e+s)/2,t[1]),[.42,(s-e)/2,.09],i,[0,1,0],o,{...rx,emis:.055})}let w=d(e+.5,26);if(_(e,26,0,8.3,{c:[1,.9,.74],layer:`tile`,rough:.35,emis:.105,bump:.1}),v(e,26,30.599999999999998,8.3,!1,{...ix,emis:.085}),_(e,30.599999999999998,8.3,9.5,{...rx,emis:.05}),v(e,i,30.599999999999998,9.5,!0,rx),e%3==0){let t=d(e,29.599999999999998);a.tube(n.at(t[0],0,t[1]),n.at(t[0],8.4,t[1]),.42,.42,{...rx,emis:.03},12)}e%2==0&&t.glows.push({p:n.at(w[0]*1.08,7.9,w[1]*1.08),c:[.5,.42,.3],r:.7}),_(e,29.95,r,r+.45,ox),v(e,i,29.95,r,!1,rx),v(e,i,29.95,r+.45,!0,rx),_(e,29.299999999999997,r+.45,r+3.2,{...rx,emis:.09},28),v(e,0,28,r+3.2,!0,{c:[.1,.1,.1],layer:`tar`,rough:.9}),S&&(_(e,29.95,u-.45,u,ox),v(e,i,29.95,u-.45,!1,ox),_(e,29.9,l-.35,l,ox),v(e,i,29.9,l,!0,rx))}let y={c:[.1,.108,.12],layer:`louver`,rough:.5,metal:.3,bump:.8,emis:.012},b=Math.sqrt(i*i-9.3*9.3),x=(e,t,r,i)=>n.at(e*t,r,i);for(let r of[-1,1]){let o=b-3.2,d=t.lay.track.halfAt(s)+1.82,f=c+6.86,p=c-1.2;for(let[e,t,n,i]of[[-9.9,-d,l,u],[d,9.9,l,u],[-d,d,f,u],[-d,d,l,p]]){let s=[x(r,o,n,t),x(r,o,n,e),x(r,o,i,e),x(r,o,i,t)];a.quad(r>0?s:[s[1],s[0],s[3],s[2]],y)}for(let e of[-1,1]){let t=[x(r,o,l,e*9.9),x(r,i,l,e*9.9),x(r,i,u,e*9.9),x(r,o,u,e*9.9)];a.quad(r*e>0?[t[1],t[0],t[3],t[2]]:t,{...rx,emis:.05})}let m=[x(r,o,u,-9.9),x(r,i,u,-9.9),x(r,i,u,9.9),x(r,o,u,9.9)];a.quad(r>0?m:[m[1],m[0],m[3],m[2]],{...ix,emis:.07});let h=[x(r,o,l,9.9),x(r,i,l,9.9),x(r,i,l,-9.9),x(r,o,l,-9.9)];a.quad(r>0?h:[h[1],h[0],h[3],h[2]],{...rx,c:[.2,.21,.22]});for(let e of[-9.4,9.4])n.box(a,r*(o+1.4),u-.05,e,1.6,.05,.1,ax);let g=13.6,_=u+2.6,v=30.15;(e.nameEn||e.name)&&(tx(t,i3({jp:e.nameEn??e.name,bg:`#0a1018`,fg:`#dff4ff`,w:g,h:1.7,font:`en`}),r>0?[n.at(v,_-.85,g/2),n.at(v,_-.85,-6.8),n.at(v,_+.85,-6.8),n.at(v,_+.85,g/2)]:[n.at(-30.15,_-.85,-6.8),n.at(-30.15,_-.85,g/2),n.at(-30.15,_+.85,g/2),n.at(-30.15,_+.85,-6.8)],.26),n.box(a,r*29.93,_,0,.18,.95,6.8999999999999995,o8))}a.tube(n.at(0,r+3.2,0),n.at(0,r+7.4,0),10.5,10.5,{...rx,emis:.03},40,!0),a.tube(n.at(0,r+7.4,0),n.at(0,r+7.75,0),12.4,12.4,ix,40,!0),a.tube(n.at(4,r+7.7,3),n.at(4,r+19,3),.22,.06,n8,8),t.glows.push({p:n.at(4,r+19.3,3),c:[3.4,.12,.05],r:1.3,blink:1});for(let e=0;e<6;e++){let i=e/6*6.283+.4;if(t.glows.push({p:n.at(Math.sin(i)*12.6,r+8,Math.cos(i)*12.6),c:[.5,2.4,1.2],r:.45}),e%2==0)for(let e of[r+3.6,r*.52])t.glows.push({p:n.at(Math.sin(i)*30.299999999999997,e,Math.cos(i)*30.299999999999997),c:[2.8,.1,.04],r:1,blink:1})}t.glows.push({p:n.at(0,r+2,0),c:[.022,.032,.045],r:r*.5})}function cx(e,t){let n=new ex(e.x,e.z,e.rot??0),r=(e.size??250)/2,i=t.solid,a=t.facade,o=new _0(77),s=e=>{let r=n.at(e,0,41);return t.lay.track.nearest(r[0],r[2])};i.curF=n.A;let c=e=>{i.curS=s(e)},l=e=>28.2+3.7*Math.cos(e/62*Math.PI),u=[.21,.83],d=[.34,.35,.36],f=n.B,p=[-n.B[0],0,-n.B[2]],m=n.A,h=[-n.A[0],0,-n.A[2]];for(let e=-r;e<r-.1;e+=25){let t=s(e+12.5),o=n.at(e,0,21),l=n.at(e+25,0,21),m=n.at(e,0,-21),h=n.at(e+25,0,-21);nx(a,o,l,6.6,16.6,f,f,e+r,25,5,3.125,db.tower,1,.22,.6,d,u,t,6.6),nx(a,h,m,0,16.6,p,p,0,25,5,3.125,db.office,.5,.2,.4,d,u,-1),c(e+12.5),n.box(i,e+12.5,6.18,21.12,12.5,.42,.16,{...ix,emis:.05}),n.box(i,e+12.5,5.68,21.18,12.5,.05,.1,ax),n.box(i,e+12.5,11.6,21.1,12.5,.22,.12,{...rx,emis:.03}),n.box(i,e+12.5,16.8,21.1,12.5,.3,.22,{...ix,emis:.05});for(let t=0;t<8;t++)n.box(i,e+t*25/8,11.600000000000001,21.16,.045,5.000000000000001,.18,rx)}for(let e of[-1,1])nx(a,n.at(e*r,0,e<0?-21:21),n.at(e*r,0,e<0?21:-21),0,16.6,e<0?h:m,e<0?h:m,0,42,5,3.5,db.tower,.9,.25,.55,d,u,s(e*r),-3.4000000000000004);let g=[28,62],_=new Sb;_.curS=-1;let v=2;for(let e=-r;e<r-.1;e+=6.25){c(e+3);let a=e+3.125,s=a>g[0]&&a<g[1],l=s?4:15.5,u={c:[.46,.44,.4],layer:`tile`,rough:.22,emis:.06,bump:.12};i.quad([n.at(e,.47,21),n.at(e+6.25,.47,21),n.at(e+6.25,.47,l),n.at(e,.47,l)],u),i.quad([n.at(e,5.65,l),n.at(e+6.25,5.65,l),n.at(e+6.25,5.65,21),n.at(e,5.65,21)],{...ix,emis:.1});for(let e=19.6;e>l;e-=3.2)n.box(i,a,5.62,e,1.7,.02,.09,ax);if(s){n.wall(i,e,l,e+6.25,l,.47,5.65,{c:[.92,.9,.84],layer:`tile`,rough:.4,emis:.135,bump:.12});for(let t=0;t<4;t++)n.box(i,e+.9+t*1.56,1,10.4,.13,.53,.85,{...rx,emis:.05}),n.box(i,e+.9+t*1.56,1.56,11.1,.1,.02,.1,{c:[.1,1,.45],emis:.36});n.box(i,a,4.35,11.2,2.7,.42,.08,o8),n.box(i,a,4.35,11.29,2.6,.34,.012,{c:[.03,.3,.2],emis:.14}),n.box(i,a-.4,4.42,11.305,1.6,.09,.006,{c:[1,1,.95],emis:.2}),n.box(i,a-.4,4.18,11.305,1.2,.04,.006,{c:[1,.75,.2],emis:.2})}else{let r=v=(v*5+3)%c3,s=l-5.2,c=[1,.88,.7];_.quad([n.at(e+.08,.47,s),n.at(e+6.17,.47,s),n.at(e+6.17,4.2,s),n.at(e+.08,4.2,s)],{c:[1,1,1],emis:.15,rough:.6},l3(r,`wall`)),_.quad([n.at(e+.1,4.24,l+.15),n.at(e+6.15,4.24,l+.15),n.at(e+6.15,5.4,l+.15),n.at(e+.1,5.4,l+.15)],{c:[1,1,1],emis:.165,rough:.4},l3(r,`sign`)),n.box(i,a,4.82,l+.05,3.08,.62,.08,o8),i.quad([n.at(e,.48,l),n.at(e+6.25,.48,l),n.at(e+6.25,.48,s),n.at(e,.48,s)],{...u,emis:.085}),i.quad([n.at(e,4.2,s),n.at(e+6.25,4.2,s),n.at(e+6.25,4.2,l),n.at(e,4.2,l)],{c,emis:.12});for(let t=0;t<3;t++)n.box(i,e+1.2+t*1.95,4.16,l-2.4,.09,.02,1.9,ax);for(let t of[e+.06,e+6.19])i.quad([n.at(t,.47,l),n.at(t,.47,s),n.at(t,4.2,s),n.at(t,4.2,l)],{c,emis:.085}),i.quad([n.at(t,.47,s),n.at(t,.47,l),n.at(t,4.2,l),n.at(t,4.2,s)],{c,emis:.085});for(let t=0;t<2;t++){let r=e+1.7+t*2.6,a=l-1.5-t*.7;n.box(i,r,.86,a,.72,.38,.36,{c:[.34,.24,.16],rough:.6,emis:.035});for(let e=0;e<7;e++)n.box(i,r-.6+e*.2,1.24+.1*o.range(.6,1.4),a+o.range(-.2,.2),.085,.13,.1,{c:[o.range(.2,.9),o.range(.15,.7),o.range(.1,.6)],rough:.5,emis:.065})}n.box(i,e,2.4,l,.06,2,.07,rx),n.box(i,a,4.2,l,3.1,.05,.06,rx),t.glass.curS=-1,n.wall(t.glass,e,l,e+6.25,l,.5,4.2,{c:[.5,.55,.56],layer:`paint`,rough:.12}),t.glows.push({p:n.at(a,2.6,l+1),c:[c[0]*.035,c[1]*.035,c[2]*.035],r:5.5})}Math.round((e+r)/6.25)%2==0&&(i.tube(n.at(e,.4,20.1),n.at(e,5.7,20.1),.4,.4,{...ix,emis:.055},16),i.tube(n.at(e,.4,20.1),n.at(e,.75,20.1),.46,.46,rx,16))}for(let e=0;e<9;e++)t.glows.push({p:n.at(g[0]+4*e,5.2,18),c:[.6,.57,.5],r:.8});{let e=_.build(),n=function(){let[e,t]=e3(2048,1024),n=4711,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff,i=e=>e[Math.floor(r()*e.length)];return s3.forEach((e,n)=>{let a=n%4*512,o=Math.floor(n/4)*512,s=o+102;t.fillStyle=e.bg,t.fillRect(a,o,512,97),t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=e.fg;let c=`s`in e?e.s:``;b4(t,e.t,e.f===`jp`?`900`:`400`,g4[e.f],62,512*(c?.62:.8)),t.fillText(e.t,a+512*(c?.42:.5),o+50),c&&(t.font=`700 52px ${g4.en}`,t.fillText(c,a+440.32,o+52));let l=t.createLinearGradient(0,s,0,s+410);l.addColorStop(0,`#ffffff`),l.addColorStop(.18,e.wall),l.addColorStop(1,`#3a2f26`),t.fillStyle=l,t.fillRect(a,s,512,410);for(let n=0;n<3;n++){let o=a+16+n*164,c=r()<.18;t.fillStyle=`rgba(20,14,10,.45)`,t.fillRect(o,s+60,150,332),c&&(t.fillStyle=i(e.items),t.fillRect(o+8,s+70,134,190),t.fillStyle=`rgba(255,255,255,.85)`,t.fillRect(o+24,s+96,102,70),t.fillRect(o+24,s+186,80,14),t.fillRect(o+24,s+210,102,10));for(let n=c?3:0;n<5;n++){let a=s+66+n*64,c=t.createLinearGradient(0,a,0,a+58);c.addColorStop(0,`rgba(255,246,224,.75)`),c.addColorStop(1,`rgba(255,240,210,.12)`),t.fillStyle=c,t.fillRect(o+3,a,144,56);for(let n=o+5;n<o+150-8;){let s=7+r()*15,c=18+r()*30;t.fillStyle=i(e.items),t.fillRect(n,a+55-c,Math.min(s,o+150-6-n),c),t.fillStyle=`rgba(255,255,255,.35)`,t.fillRect(n+1,a+55-c,2,c),r()<.5&&(t.fillStyle=`rgba(255,255,255,.7)`,t.fillRect(n+2,a+55-c*.6,Math.max(2,s-5),4)),n+=s+1.5}t.fillStyle=`#d9d2c4`,t.fillRect(o,a+55,150,5),t.fillStyle=`#ffe36a`;for(let e=0;e<4;e++)t.fillRect(o+10+e*36,a+56,16,4)}}let u=a+60+r()*250;t.fillStyle=`#2a221c`,t.fillRect(u,s+410-118,170,118),t.fillStyle=e.bg,t.fillRect(u,s+410-118,170,12);for(let e=0;e<3;e++){let e=a+40+r()*430,n=s+410-212-r()*20,o=i([`#1c1a1e`,`#2a2632`,`#33261f`,`#1e2838`,`#e9e6de`]);t.fillStyle=`#c99c7c`,t.beginPath(),t.arc(e,n,17,0,7),t.fill(),t.fillStyle=`#17120f`,t.beginPath(),t.arc(e,n-5,18,Math.PI,0),t.fill(),t.fillStyle=o,t.beginPath(),t.moveTo(e-36,s+410),t.lineTo(e-34,n+48),t.quadraticCurveTo(e-28,n+22,e,n+20),t.quadraticCurveTo(e+28,n+22,e+34,n+48),t.lineTo(e+36,s+410),t.fill()}}),E4(e)}(),r=s4(t.q,{map:n}),i=new Ts(e,r);i.matrixAutoUpdate=!1,i.renderOrder=3,i.layers.enable(1),t.signs.push(i),t.disp.push(e,r,n)}let y=17.1;i.quad([n.at(-r,y,21),n.at(r,y,21),n.at(r,y,-21),n.at(-r,y,-21)],{c:[.3,.3,.29],layer:`tar`,rough:.8,emis:.02});for(let e=-r;e<r-.1;e+=12.5){c(e+6),n.box(i,e+6.25,17.700000000000003,20.9,6.25,.6,.06,{...ix,emis:.055}),n.box(i,e+6.25,18.34,20.9,6.25,.04,.09,n8);for(let t of[17.4,6.8,-3.8])n.box(i,e+6.25,17.6,t,6.25,.5,2.2,{c:[.4,.395,.38],layer:`tile`,rough:.5,emis:.055}),n.box(i,e+6.25,18.112000000000002,t+1.7,6.25,.008,.16,{c:[.62,.42,.04],emis:.07}),n.box(i,e+6.25,21.700000000000003,t,5.6,.05,.22,ix),n.box(i,e+6.25,21.64,t,5.4,.012,.15,ax),o.chance(.5)&&n.box(i,e+o.range(2,10),21,t,1.5,.3,.07,{c:[.05,.22,.42],emis:.15})}let b=o3(9,4,19.4,1.1),x=new Sb;x.curS=-1,[[12.1,-88,9,[.52,.1,.03]],[1.5,-60,8,[.02,.2,.44]],[-9,-104,10,[.03,.3,.16]]].forEach(([e,t,a,o])=>{for(let s=0;s<a;s++){let a=t+s*20.1;if(a>r-11)break;c(a),n.box(i,a,19.35,e,9.75,1.45,1.42,{c:[.6,.61,.61],layer:`corrugated`,rough:.35,metal:.4,bump:.12,emis:.03}),n.box(i,a,20.87,e,9.6,.14,1.2,{...rx,c:[.3,.31,.32]}),n.box(i,a,18.57,e,9.76,.12,1.435,{c:o,rough:.3,emis:.06});let l=e+1.445;x.quad([n.at(a-9.7,18.75,l),n.at(a+9.7,18.75,l),n.at(a+9.7,20.2,l),n.at(a-9.7,20.2,l)],{c:[1,1,1],emis:.19,rough:.15},[0,0,1,1])}});{let e=x.build(),n=s4(t.q,{map:b}),r=new Ts(e,n);r.matrixAutoUpdate=!1,r.renderOrder=3,r.layers.enable(1),t.signs.push(r),t.disp.push(e,n,b)}let S=[-25,-14,-2,10,20,31];for(let e=-r-3;e<r+3-.01;e+=3.125){c(e);let t=Math.min(e+3.125,r+3),a=l(e),o=l(t);for(let r=0;r<S.length-1;r++){let s=S[r],c=S[r+1],l=e=>(e- -25)*.055;i.quad([n.at(e,a+l(c)+.35,c),n.at(t,o+l(c)+.35,c),n.at(t,o+l(s)+.35,s),n.at(e,a+l(s)+.35,s)],{c:[.17,.185,.2],layer:`corrugated`,rough:.4,metal:.4,bump:.35}),i.quad([n.at(e,a+l(s),s),n.at(t,o+l(s),s),n.at(t,o+l(c),c),n.at(e,a+l(c),c)],{c:[.66,.6,.5],layer:`corrugated`,rough:.55,emis:[.075,.098,.1,.08,.06][r],bump:.25})}let s=3.08;i.quad([n.at(e,a+s,31),n.at(t,o+s,31),n.at(t,o+s+.35,31),n.at(e,a+s+.35,31)],{...ox,emis:.4})}for(let e of[-1,1])for(let t=0;t<S.length-1;t++){let a=e*(r+3),o=l(a),s=e=>(e- -25)*.055,c=S[t],u=S[t+1],d=[n.at(a,o+s(c),c),n.at(a,o+s(u),u),n.at(a,o+s(u)+.35,u),n.at(a,o+s(c)+.35,c)];i.quad(e<0?d:[d[1],d[0],d[3],d[2]],ox)}let C={...ix,emis:.105};for(let e=-r;e<=r+.1;e+=12.5){c(e);let a=l(e),o=e=>(e- -25)*.055,s=-25,u=!1;for(let t=-25;t<=31;t+=3.5)t>-25&&i.tube(n.at(e,a+o(s)-(u?.25:1.7),s),n.at(e,a+o(t)-(u?1.7:.25),t),.075,.075,C,6),s=t,u=!u;if(i.tube(n.at(e,a-1.7,-25),n.at(e,a+o(31)-1.7,31),.13,.13,C,8),i.tube(n.at(e,a-.2,-25),n.at(e,a+o(31)-.2,31),.11,.11,C,8),Math.round((e+r)/12.5)%2==0)for(let r of[20.2,-14]){let a=r>0?.4:y;i.tube(n.at(e,a,r),n.at(e,20.6,r),.42,.34,C,14);for(let[t,a]of[[-6,-5],[6,-5],[-6,6],[6,6]])i.tube(n.at(e,20.4,r),n.at(e+t,l(e+t)+o(r+a)-.3,r+a),.2,.13,C,8);t.glows.push({p:n.at(e,20.8,r+.6),c:[.9,.85,.72],r:.55})}}for(let e of[-19.5,-8,4,15,25.5])for(let t=-r-3;t<r+2.9;t+=6.25){c(t);let a=Math.min(t+6.25,r+3),o=(e- -25)*.055;i.tube(n.at(t,l(t)+o-.12,e),n.at(a,l(a)+o-.12,e),.09,.09,C,5)}for(let e=-r;e<=r;e+=25)t.glows.push({p:n.at(e,22,12),c:[.028,.026,.022],r:17});{c(-12),n.box(i,-12,10.9,22.6,3.9,10.6,.65,{c:[.17,.175,.185],layer:`tile`,rough:.35,bump:.3});for(let e of[-3.98,3.98])n.box(i,-12+e,10.9,22.6,.07,10.6,.7,{...ox,emis:.24});let r=23.3,a=[n.at(-14.9,14.299999999999999,r),n.at(-9.1,14.299999999999999,r),n.at(-9.1,20.099999999999998,r),n.at(-14.9,20.099999999999998,r)];tx(t,function(){let[e,t]=e3(512,512),n=new Date;t.clearRect(0,0,512,512),t.translate(256,256),t.beginPath(),t.arc(0,0,250,0,7),t.fillStyle=`#fff6e2`,t.fill(),t.fillStyle=`#17202c`;for(let e=0;e<60;e++){t.save(),t.rotate(e*Math.PI/30);let n=e%5==0;t.fillRect(n?-7:-2.5,-236,n?14:5,n?44:18),t.restore()}let r=(e,n,r)=>{t.save(),t.rotate(e),t.fillRect(-r/2,-n,r,n+34),t.restore()},i=n.getMinutes();return r((n.getHours()%12+i/60)*(Math.PI/6),130,20),r(i*Math.PI/30,200,13),t.beginPath(),t.arc(0,0,17,0,7),t.fill(),E4(e)}(),a,.2),e.name&&tx(t,i3({jp:e.name,...e.nameEn?{en:e.nameEn}:{},bg:`#10151b`,fg:`#eef8ff`,w:6.4,h:2}),[n.at(-15.2,10.9,r),n.at(-8.8,10.9,r),n.at(-8.8,12.9,r),n.at(-15.2,12.9,r)],.24)}if(e.name){let a=e.nameEn?`${e.nameEn} STATION`:void 0;{let o=-r-.6;tx(t,i3({jp:e.name,...a?{en:a}:{},bg:`#0d1626`,fg:`#f4faff`,bar:`#2a8fb8`,w:27,h:6.2}),[n.at(o,18.5,-9.5),n.at(o,18.5,17.5),n.at(o,24.700000000000003,17.5),n.at(o,24.700000000000003,-9.5)],.21),c(-r),n.box(i,o+.4,21.6,4,.34,3.35,13.75,o8);for(let e of[-.4,0,.4])n.box(i,o+.9,17.5,4+27*e,.12,1.4,.12,n8)}{let r=(g[0]+g[1])/2,a=21.62;tx(t,i3({jp:`${e.name}　南口`,...e.nameEn?{en:`${e.nameEn}  SOUTH GATE`}:{},bg:`#f6f8f6`,fg:`#10212c`,bar:`#1f8f6a`,w:15,h:2.5}),[n.at(r-7.5,7.85,a),n.at(r+7.5,7.85,a),n.at(r+7.5,10.35,a),n.at(r-7.5,10.35,a)],.23),c(r),n.box(i,r,9.1,21.42,7.62,1.37,.16,o8)}}for(let e=-r;e<r-.1;e+=12.5)c(e+6),i.quad([n.at(e,.2,37.4),n.at(e+12.5,.2,37.4),n.at(e+12.5,.2,20.98),n.at(e,.2,20.98)],{...l8,c:[.3,.285,.26]})}var lx=220,ux=34;function dx(e,t){let n=e.def.gore;if(!n)return;let r=e.track,i=y0();for(let e=0;e<r.n&&e*r.ds<n+40;e++){let a=e*r.ds,o=1-f0(n*.8,n+40,a),s=r.px[e],c=r.pz[e];t.project(s,c,t.nearest(s,c,r.py[e]),mx),t.sample(mx.s,i);let l=Math.hypot(i.rx,i.rz),u=Math.hypot(r.rx[e],r.rz[e]),d=r.ry[e]/u,f=d+(i.ry/l-d)*o,p=Math.hypot(1,f);r.py[e]=r.py[e]+(i.y+i.ry/l*mx.t-r.py[e])*o,r.rx[e]=r.rx[e]/u/p,r.rz[e]=r.rz[e]/u/p,r.ry[e]=f/p;let m=r.ty[e]+(i.ty-r.ty[e])*o,h=Math.hypot(r.tx[e],m,r.tz[e]);r.tx[e]=r.tx[e]/h,r.ty[e]=m/h,r.tz[e]=r.tz[e]/h,r.ux[e]=r.ry[e]*r.tz[e]-r.rz[e]*r.ty[e],r.uy[e]=r.rz[e]*r.tx[e]-r.rx[e]*r.tz[e],r.uz[e]=r.rx[e]*r.ty[e]-r.ry[e]*r.tx[e]}}var fx=(e,t)=>e.lamps.length?e.lampStart+J(t/ux-.5,0,e.lamps.length-1):-1;function px(e,t,n){let{track:r,def:i}=e,a=[],o=[],s=r.length,c=!!i.lanes,l=e=>(t,n)=>n.half+e,u=e=>(t,n)=>-(n.half+e),d=i.walls??[`parapet`,`parapet`],f=i.gore??0;for(let p=0;p<s;p+=lx){let m=Math.min(s,p+lx),h=new Sb;if(a.push(h),h.sMap=t=>{let n=fx(e,t);return n<0?-.75:-n},c)o.push(g8(r,p,m,(n,r)=>({red:0,tun:0,dots:0,yellow:0,via:+(!i.grade&&r.y>2.5),lanes:i.lanes,shoulder:.75,lamp:Math.max(0,fx(e,n)),...n<f?{tL:-r.half+hx(t,r)}:{}}),200));else if(i.rail){h.strip(r,p,m,5,[u(0),0],[l(0),0],{c:[.13,.115,.1],layer:`tar`,rough:.95,bump:1});let e=Math.max(1,Math.round((i.width??9)/4.6)),t=(i.width??9)/2;for(let n=0;n<e;n++)for(let i of[-.55,.55]){let a=-t+(n+.5)/e*2*t+i;h.profile(r,p,m,5,[[a-.035,.02],[a-.035,.17],[a+.035,.17],[a+.035,.02]],{c:[.42,.4,.38],rough:.25,metal:.8})}for(let n=Math.ceil(p/44)*44;n<m;n+=44){let i=h.frame(r,n);for(let e of[-1,1])h.box(i.at(e*(t+.1),3.4,0),[.14,3.4,.14],i.r,i.u,i.f,r8);for(let e of[6.2,6.8])h.box(i.at(0,e,0),[t+.1,.05,.05],i.r,i.u,i.f,r8);for(let n=0;n<e;n++)h.tube(i.at(-t+(n+.5)/e*2*t,6.2,0),i.at(-t+(n+.5)/e*2*t,5.2,0),.03,.03,r8,5)}for(let n=0;n<e;n++){let i=-t+(n+.5)/e*2*t;for(let e of[5.2,6.1])h.profile(r,p,m,11,[[i-.012,e],[i,e+.02],[i+.012,e],[i-.012,e]],o8)}}else h.strip(r,p,m,5,[u(0),0],[l(0),0],{c:[.075,.075,.075],layer:`tar`,rough:.72}),h.strip(r,p,m,5,[u(-.85),.02],[u(-1.05),.02],{c:[.5,.5,.48]}),h.strip(r,p,m,5,[l(-1.05),.02],[l(-.85),.02],{c:[.5,.5,.48]});for(let e of[-1,1]){let t=d[e<0?0:1],n=e<0?Math.max(p,f):p;if(n>=m||t===`none`)continue;let a=e>0?l:u,o=(t,n,i,o,s,c,l)=>{let u=s.map(([e,t])=>[a(e),t]),d=l??s.map(()=>1);e>0?t.profile(r,n,i,o,u,c,{ao:d}):t.profile(r,n,i,o,u.reverse(),Array.isArray(c)?[...c].reverse():c,{ao:[...d].reverse()})};if(t===`beam`||t===`curb`){v8(t,h,n,m,e,o,r,!f);let a=i.walk?.[e<0?0:1]??0,s=t===`beam`?.09:.165;a&&(o(h,n,m,f?5:10,[[.17,s],[.17+a,s],[.17+a,-.4]],[l8,c8]),a>3&&o(h,n,m,f?5:10,[[1.6,s+.006],[1.9,s+.006]],{c:[.62,.42,.04],layer:`paver`,rough:.7,bump:.9}))}else{if(o(h,n,m,c?2.5:5,[[0,0],[.12,1],[.36,1],[.4,-.2],[.6,-.25],[.6,(e,t)=>t.y>4.4?-1:-(t.y+.3)]],e8,[.5,1,1,.9,.8,.7]),c){let t=[];for(let e=0;e<=6;e++){let n=Math.PI-e/6*Math.PI*2;t.push([.24+Math.cos(n)*.045,1.33+Math.sin(n)*.045])}o(h,n,m,2.5,t,n8);for(let t=Math.ceil(n/2.5)*2.5;t<m-.01;t+=2.5){let n=h.frame(r,t);h.box(n.at(e*(n.p.half+.24),1.165,0),[.03,.165,.022],n.r,n.u,n.f,n8,{top:!0,bottom:!0})}}i.grade||o(h,n,m,5,[[.6,-1],[-1.2,-1.1],[-1.6,-2.2],[-3,-2.2]],[t8,i8,i8])}}if(!i.grade){h.strip(r,p,m,5,[l(-1.6),-2.2],[u(-1.6),-2.2],i8);for(let e=Math.ceil(p/40)*40;e<m-1;e+=40){let t=h.frame(r,e),i=t.upright();if(t.p.y<5||n(t.p.x,t.p.z))continue;h.box(i.at(0,-3,0),[t.p.half*.9,.75,.9],i.r,i.u,i.f,t8);let a=(t.p.y-3.7)/2;h.box(i.at(0,-3.7-a,0),[1.1,a,1.1],i.r,i.u,i.f,t8,{top:!0,bottom:!0})}}for(let t of e.lamps){if(t.s<p||t.s>=m)continue;let e=h.frame(r,t.s),n=Math.sign((t.pos[0]-e.p.x)*e.p.rx+(t.pos[2]-e.p.z)*e.p.rz)||1,a=n*(e.p.half+(i.grade?.5:.3));h.tube(e.at(a,i.grade?0:.9,0),e.at(a,7.7,0),.08,.06,r8,6),h.tube(e.at(a,7.7,0),e.at(n*(e.p.half-.6),8.05,0),.05,.05,r8,5);let o=Math.max(...t.color);h.box(e.at(n*(e.p.half-.9),8.03,0),[.32,.03,.12],e.r,e.u,e.f,{c:[t.color[0]/o,t.color[1]/o,t.color[2]/o],emis:.9})}}return f&&a.push(function(e,t){let n=new Sb,{track:r,def:i}=e,a=i.gore,o=y0(),s=y0(),c=-1,l=e=>{r.sample(e,o);let n=o.x-o.rx*o.half,i=o.y-o.ry*o.half,a=o.z-o.rz*o.half;c<0&&(c=t.track.nearest(n,a,o.y)),t.track.project(n,a,c,mx),c=mx.s,t.track.sample(mx.s,s);let l=mx.t-s.half;return{s:mx.s,gap:l,at:(e,t)=>{let r=[s.x+s.rx*s.half,s.y+s.ry*s.half,s.z+s.rz*s.half];return[r[0]+(n-r[0])*e,r[1]+(i-r[1])*e+t,r[2]+(a-r[2])*e]}}},u=Math.ceil(a/2),d=l(0);for(let e=1;e<=u;e++){let t=l(Math.min(a,e*2));if(t.gap>.02){n.curS=t.s,n.curF=[s.tx,s.ty,s.tz];let r=d.gap>.02?d:{...d,at:(e,t)=>d.at(0,t)};if(n.quad([r.at(0,0),r.at(1,0),t.at(1,0),t.at(0,0)],_x),d.gap>.7&&e%2==0){let e=.16/t.gap;n.quad([d.at(e,.012),d.at(e+.02,.012),t.at(1-e,.012),t.at(.9-e,.012)],gx),n.quad([d.at(e,.012),t.at(.9-e,.012),t.at(.55,.012),d.at(e,.012)],gx)}}d=t}let f=n.frame(r,a);n.curS=d.s;let p=(e,t)=>{let n=d.at(.5,t);return[n[0]+f.f[0]*e,n[1]+f.f[1]*e,n[2]+f.f[2]*e]},m=Math.max(.5,d.gap/2);n.box(p(.6,.5),[m,.5,.35],f.r,f.u,f.f,e8);for(let[e,t]of[[-2.3,0],[-1.35,-.42],[-1.35,.42]]){let r=p(e,0),i=e=>[r[0]+f.r[0]*t,r[1]+e,r[2]+f.r[2]*t];n.tube(i(0),i(.95),.42,.42,{c:[.8,.5,.02],rough:.4,retro:.55},16,!0);for(let e of[.2,.55])n.tube(i(e),i(e+.17),.425,.425,{c:[.015,.015,.015],rough:.5},16)}let h=e=>p(-.1,e);n.tube(h(.9),h(2.5),.05,.05,r8,8),n.box(h(1.9),[.42,.62,.02],f.r,f.u,f.f,o8);for(let e=0;e<3;e++)for(let t of[-1,1]){let r=p(-.13,1.5+e*.4),i=(e,t)=>[r[0]+f.r[0]*e,r[1]+t,r[2]+f.r[2]*e],a={c:[1,.62,.04],emis:.26,blink:2,retro:.6},o=[i(t*.04,.13),i(t*.34,-.02),i(t*.34,-.14),i(t*.04,.01)];n.quad(t>0?[o[3],o[2],o[1],o[0]]:o,a)}return n}(e,t)),i.barrier&&a.push(function(e,t){let n=new Sb,{track:r}=e;n.sMap=t=>{let n=fx(e,t);return n<0?-.75:-n};let i=(e,t)=>{let i=n.frame(r,e);n.box(i.at(t,.025,0),[.19,.025,.19],i.r,i.u,i.f,o8),n.tube(i.at(t,.05,0),i.at(t,.72,0),.145,.03,{c:[.78,.13,.015],rough:.5,emis:.02},10,!0);for(let[e,r]of[[.3,.42],[.5,.6]]){let a=e=>.145-(e-.05)/.67*.115+.004;n.tube(i.at(t,e,0),i.at(t,r,0),a(e),a(r),{c:[.86,.87,.85],retro:.9,rough:.3},10)}},a=y0(),o=r.sample(t,a).half;for(let e=0;e<9;e++)i(t-26+e/8*24,-o+.4+e/8*(2*o-.8));let s=Math.max(4,Math.floor(2*o/1.35));for(let e=0;e<s;e++){let i=-o+(e+.5)/s*2*o,a=n.frame(r,t+e%2*.35);for(let e of[-1,1])for(let t of[-.22,.22])n.tube(a.at(i+e*.58,0,t),a.at(i+e*.58,.92,0),.022,.022,n8,6);for(let e of[.78,.44])for(let t=0;t<7;t++){let r=i-.58+t/7*2*.58,o=i-.58+(t+1)/7*2*.58,s=-.05-(.92-e)*.2,c=t%2?{c:[.015,.015,.015],rough:.5}:{c:[.85,.52,.02],rough:.4,retro:.7};n.quad([a.at(r,e-.1,s),a.at(o,e-.1,s),a.at(o,e+.1,s),a.at(r,e+.1,s)],c)}let c=a.at(i,1,0);n.tube(a.at(i,.9,0),c,.045,.045,o8,8),n.tube(c,a.at(i,1.12,0),.05,.045,{c:[1,.12,.03],emis:.5,blink:2,rough:.3},10,!0)}return n}(e,i.barrier)),{solid:a,road:o}}var mx={s:0,t:0};function hx(e,t){let n=t.x-t.rx*t.half,r=t.z-t.rz*t.half;return e.track.project(n,r,e.track.nearest(n,r,t.y),mx),Math.max(0,e.track.halfAt(mx.s)+.02-mx.t)}var gx={c:[.62,.63,.61],layer:`tar`,rough:.55,retro:.25,bump:.2},_x={c:[.085,.084,.082],layer:`tar`,rough:.72,bump:.7},vx=class{meshes=[];disp=[];q;constructor(e){this.q=e}board(e,t,n,r,i,a,o,s,c,l=!1){let u=new Sb;u.curS=Math.max(t,-1),u.curF=e.f,l&&(u.interior=1),t<-1&&(u.sMap=()=>t,u.curS=0),u.quad([e.at(n-i/2,r-a/2,o),e.at(n+i/2,r-a/2,o),e.at(n+i/2,r+a/2,o),e.at(n-i/2,r+a/2,o)],s,[0,0,1,1]);let d=u.build();if(!d)return;let f=s4(this.q,{map:c}),p=new Ts(d,f);p.matrixAutoUpdate=!1,p.renderOrder=2,this.meshes.push(p),this.disp.push(d,f,c)}gantry(e,t,n,r,i,a=!1){let o=a?0:6.3,s=i.reduce((e,t)=>e+t.w+.25,-.25);if(!a){for(let n of[-1,1]){let i=n*(r+.55);e.tube(t.at(i,.1,0),t.at(i,o+1.9,0),.17,.15,r8,12),e.box(t.at(i,.95,0),[.28,.05,.28],t.r,t.u,t.f,n8)}for(let n of[o+.55,o+1.75])e.tube(t.at(-r-.55,n,0),t.at(r+.55,n,0),.09,.09,r8,8);for(let n=0;n<9;n++){let i=-r-.55+(2*r+1.1)*n/9,a=-r-.55+(2*r+1.1)*(n+1)/9;e.tube(t.at(i,n%2?o+1.75:o+.55,0),t.at(a,n%2?o+.55:o+1.75,0),.04,.04,r8,5)}}let c=-s/2,l=a?.72:1;a&&(c*=l);for(let r of i){let i=r.w*l,s=r.h*l,u=c+i/2,d=a?4.35:o+1.15;e.box(t.at(u,d,-.24),[i/2+.03,s/2+.03,.06],t.r,t.u,t.f,o8),this.board(t,n,u,d,i,s,-.31,r.m,r.tex(),a);for(let n of[-.3,.3])e.box(t.at(u+i*n,d,-.13),[.04,s/2,.06],t.r,t.u,t.f,n8);c+=i+.25}}dispose(){this.disp.forEach(e=>e.dispose())}},yx=e=>{let[t,n]=T4(e);return{w:t,h:n,tex:()=>t3(e,t,n),m:{c:[1,1,1],emis:.085,rough:.45,retro:.55}}};function bx(e,t){let n=new Sb,r=new vx(t),{track:i,def:a}=e,o=a.barrier,s=t=>{let n=fx(e,t);return n<0?-1:-n};if(n.sMap=t=>{let n=fx(e,t);return n<0?-.75:-n},o){let e=n.frame(i,o+1.6),t=e.p.half;for(let i of[-t*.55,t*.55])n.tube(e.at(i,0,0),e.at(i,2.5,0),.035,.035,n8,8),n.box(e.at(i,.05,0),[.35,.05,.3],e.r,e.u,e.f,o8),r.board(e,s(o),i,2.15,.95,.95,-.05,{c:[1,1,1],emis:.05,retro:.8,rough:.35},a3());let a=n.frame(i,o+13),c=t*.12,l=(e,t,r,i,o,s,l)=>n.box(a.at(c+e,t,r),[i,o,s],a.r,a.u,a.f,l),u={c:[.72,.42,.02],layer:`paint`,rough:.4};l(0,.78,0,.95,.12,2.6,o8),l(0,1.05,-.7,1,.16,1.85,u),l(0,1.35,2,.96,.75,.72,u),l(0,2.02,1.9,.86,.14,.6,u),l(0,1.62,1.27,.75,.32,.02,{c:[.012,.014,.017],rough:.1});for(let e of[-.86,.86])for(let t of[-1.6,1.9])n.tube(a.at(c+e-.13,.4,t),a.at(c+e+.13,.4,t),.4,.4,{c:[.014,.014,.014],rough:.85},14,!0);for(let e of[-.78,.78])l(e,.78,-2.58,.14,.07,.03,{c:[1,.05,.02],emis:.34}),l(e*.72,.78,-2.58,.06,.07,.03,{c:[1,.5,.05],emis:.45,blink:2});for(let e of[-.9,.9])l(e,1.9,-1.2,.05,.75,.05,n8);l(0,3.05,-1.2,1.32,.86,.09,o8),r.board(a,s(o),c,3.05,2.5,1.6,-1.31,{c:[1,1,1],emis:.34,rough:.5},n3(`通行止`,`← 左へ`,`#ff8a1c`,2.5,1.6));for(let e of[-1.1,1.1])n.tube(a.at(c+e,3.95,-1.2),a.at(c+e,4.18,-1.2),.11,.1,{c:[1,.55,.05],emis:.6,blink:2},12,!0)}if(a.sign){let e=(o??30)+24,t=n.frame(i,e);r.gantry(n,t,s(e),t.p.half,[yx(a.sign)])}return{solid:n,meshes:r.meshes,dispose:()=>r.dispose()}}var xx=1.95,Sx=14.65,Cx={c:[.4,.395,.38],layer:`concrete`,rough:.8,bump:.35,emis:.03},wx={c:[.6,.62,.63],layer:`paint`,rough:.4,bump:.15},Tx={c:[.8,.8,.76],layer:`paint`,rough:.6,emis:.075,bump:.1},Ex={c:[1,.97,.9],emis:.62,rough:.3},e5={c:[.42,.41,.39],layer:`tile`,rough:.5,emis:.05,bump:.2},t5={c:[.5,.55,.56],layer:`paint`,rough:.12,bump:.05},n5=class{group=new fi;solid=[];glass=new Sb;track;lay;def;p=y0();q=y0();toCourse;runs=[];mid;end;win;disp=[];constructor(e,t,n,r,i){this.def=e,this.lay=t;let a=this.track=new x0({points:e.points,width:2,maxBank:0,start:0,closed:!1}),o=Math.ceil(a.length/10)+1;this.toCourse=new Float32Array(o);for(let e=0;e<o;e++)a.sample(e*10,this.p),this.toCourse[e]=t.track.nearest(this.p.x,this.p.z);this.guideway(r);for(let t of e.stations??[])this.station(t,n,r,i);this.trains(n)}cs(e){return this.toCourse[J(Math.round(e/10),0,this.toCourse.length-1)]}guideway(e){let t=this.track,n=t.length,r=this.def.stations??[];for(let i=0;i<n;i+=120){let a=Math.min(n,i+120),o=new Sb;this.solid.push(o),o.sMap=e=>this.cs(e);for(let e of[-1.95,xx]){o.profile(t,i,a,6,[[e-.4,0],[e+.4,0],[e+.42,-.12],[e+.34,-.2],[e+.34,-1.25],[e+.42,-1.33],[e+.42,-1.5],[e-.42,-1.5],[e-.42,-1.33],[e-.34,-1.25],[e-.34,-.2],[e-.42,-.12]],Cx,{closed:!0});for(let n of[-1,1])for(let r of[-.55,-.85])o.strip(t,i,a,12,n>0?[e+.37,r+.05]:[e-.37,r-.05],n>0?[e+.37,r-.05]:[e-.37,r+.05],o8)}for(let s=Math.ceil(i/30)*30;s<a;s+=30){if(r.some(e=>Math.abs(e.at-s)<e.length/2+6))continue;let i=-1;for(let r of[0,3,-3,6,-6,9,-9]){let a=t.sample(J(s+r,0,n-1),this.p);if(e(a.x,a.z,.7)){i=s+r;break}}i<0||this.pier(o,i)}}}pier(e,t){let n=e.frame(this.track,J(t,0,this.track.length-1)).upright(),r=-n.p.y,i=-1.5,a=(t,r,a,o)=>{let s=(e,t,r)=>n.at(e,t,r);e.quad([s(t,i-a,-.62),s(r,i-o,-.62),s(r,i,-.62),s(t,i,-.62)],e8),e.quad([s(r,i-o,.62),s(t,i-a,.62),s(t,i,.62),s(r,i,.62)],e8),e.quad([s(t,i-a,-.62),s(t,i-a,.62),s(r,i-o,.62),s(r,i-o,-.62)],t8),e.quad([s(t,i,-.62),s(r,i,-.62),s(r,i,.62),s(t,i,.62)],e8),Math.abs(r)>2.4&&e.quad([s(r,i-o,-.62),s(r,i-o,.62),s(r,i,.62),s(r,i,-.62)],e8),Math.abs(t)>2.4&&e.quad([s(t,i-a,.62),s(t,i-a,-.62),s(t,i,-.62),s(t,i,.62)],e8)};a(-2.65,-.65,.55,1.55),a(-.65,.65,1.55,1.55),a(.65,2.65,1.55,.55);let o=(-3-r)/2;e.box(n.at(0,r+o,0),[.62,o,.72],n.r,n.u,n.f,e8,{top:!0,bottom:!0});for(let t of[-.735,.735])e.quad(t<0?[n.at(-.45,r,t),n.at(.45,r,t),n.at(.45,r+1.5,t),n.at(-.45,r+1.5,t)]:[n.at(.45,r,t),n.at(-.45,r,t),n.at(-.45,r+1.5,t),n.at(.45,r+1.5,t)],{c:[.62,.42,.03],rough:.5,retro:.4});e.tube(n.at(.7,-3,.3),n.at(.7,r,.3),.06,.06,r8,6);for(let t of[-1.95,xx])e.box(n.at(t,-1.46,0),[.36,.05,.4],n.r,n.u,n.f,o8)}station(e,t,n,r){let i=this.track,a=e.at-e.length/2,o=e.at+e.length/2,s=new Sb;this.solid.push(s),s.sMap=e=>this.cs(e);let c=3.5700000000000003,l=7.3500000000000005,u=1.08;for(let e of[-1,1]){let t=(t,n,r)=>{let c=t.map(([t,n])=>[e*t,n]);e>0?s.profile(i,a,o,6,c,n,r?{ao:r}:{}):s.profile(i,a,o,6,c.reverse(),Array.isArray(n)?[...n].reverse():n,r?{ao:[...r].reverse()}:{})};t([[c,.5800000000000001],[c,u],[3.9200000000000004,u],[3.93,1.084],[4.29,1.084],[4.300000000000001,u],[l,u]],[wx,e5,o8,{c:[.62,.42,.04],rough:.6,emis:.05},o8,e5]),t([[7.470000000000001,2.13],[7.470000000000001,.53],[c,.53]],[wx,t8]),t([[l,u],[l,2.13],[7.470000000000001,2.13]],{...wx,emis:.03});let n=this.glass;n.sMap=s.sMap;let d=[[7.41,2.13],[7.41,4.68]];n.profile(i,a,o,6,e>0?d.map(([e,t])=>[e,t]):d.map(([e,t])=>[-e,t]).reverse(),t5),t([[7.478000000000001,1.7000000000000002],[7.478000000000001,1.44]],{c:[.02,.3,.36],rough:.35,emis:.07});for(let t=a+.6;t<o-1;t+=3.05){let n=s.frame(i,t+.9);s.box(n.at(e*3.6900000000000004,1.7000000000000002,0),[.09,.62,.88],n.r,n.u,n.f,{...wx,emis:.05}),s.box(n.at(e*3.5900000000000003,2.24,0),[.012,.03,.8],n.r,n.u,n.f,{c:[.1,.7,.5],emis:.18})}for(let e of[4.17,6.3500000000000005])t([[e+.07,4.800000000000001],[e-.07,4.800000000000001]],Ex);for(let t=a+2;t<o;t+=6)r.push({p:s.frame(i,t).at(e*5.17,4.48,0),c:[.16,.15,.13],r:3.4})}let d=8.450000000000001,f=e=>{let t=-8.450000000000001+2*d*e/14;return[t,4.83+1.7*(1-(t/d)**2)]},p=Array.from({length:15},(e,t)=>f(t));s.profile(i,a-1.5,o+1.5,6,p.map(([e,t])=>[e,t+.22]),{c:[.2,.22,.24],layer:`corrugated`,rough:.5,metal:.3,bump:.5}),s.profile(i,a-1.5,o+1.5,6,[...p].reverse(),Tx);for(let e of[-8.450000000000001,d])s.profile(i,a-1.5,o+1.5,6,e>0?[[e,5.050000000000001],[e+.03,5.050000000000001],[e+.03,4.78],[e,4.78]]:[[e,4.78],[e-.03,4.78],[e-.03,5.050000000000001],[e,5.050000000000001]],{c:[.72,.9,1],emis:.2});for(let t=a;t<=o+.1;t+=e.length/Math.round(e.length/6)){let e=s.frame(i,t);for(let t of[-1,1])s.box(e.at(t*l,2.93,0),[.07,1.95,.09],e.r,e.u,e.f,wx),s.tube(e.at(t*l,4.78,0),e.at(t*5.15,5.43,0),.06,.06,wx,6);for(let t=0;t<14;t++){let[n,r]=f(t),[i,a]=f(t+1);s.tube(e.at(n,r-.1,0),e.at(i,a-.1,0),.07,.07,{...wx,emis:.05},5)}}let m=Math.max(2,Math.round(e.length/20)+1);for(let t=0;t<m;t++){let r=a+3+(e.length-6)*t/(m-1),o=s.frame(i,r).upright(),c=-o.p.y,u=e=>{for(let t=7.750000000000001;t<21.35;t+=.1){let r=o.at(e*t,0,0);if(n(r[0],r[2],.42))return t}return 0},d=u(-1),f=u(1),p=[];d&&p.push(-d),f&&p.push(f);let h=o.at(0,0,0);n(h[0],h[2],.6)&&p.push(0);let g=Math.min(-7.3500000000000005,...p)-.5,_=Math.max(l,...p)+.5;s.box(o.at((g+_)/2,-2.25,0),[(_-g)/2,.72,.75],o.r,o.u,o.f,e8);for(let e of p){let t=(-2.95-c)/2;s.box(o.at(e,c+t,0),[e===0?.62:.45,t,.7],o.r,o.u,o.f,e8,{top:!0,bottom:!0})}for(let e of[-1,1])s.box(o.at(e*10.920000000000002/2,-.55,0),[1.9900000000000002,1,.35],o.r,o.u,o.f,t8)}let h=(n,r,i,a,o)=>{let c=new Sb;c.curS=-1;let l=(e,t)=>[n[0]+r[0]*e+i[0]*.09,n[1]+t,n[2]+r[2]*e+i[2]*.09];c.quad([l(-a/2,-o/2),l(a/2,-o/2),l(a/2,o/2),l(-a/2,o/2)],{c:[1,1,1],emis:.17,rough:.4},[0,0,1,1]);let u=i3({jp:e.name,en:e.nameEn,bg:`#f4f7f6`,fg:`#12242c`,bar:`#0b7f92`,icon:`M`,w:a,h:o}),d=s4(t,{map:u}),f=c.build(),p=new Ts(f,d);p.renderOrder=2,this.group.add(p),this.disp.push(f,d,u),s.box(n,[a/2+.06,o/2+.06,.07],r,[0,1,0],i,o8)};for(let t of[-1,1])for(let n of[-e.length*.27,e.length*.27]){let r=s.frame(i,e.at+n),a=[r.r[0]*t,0,r.r[2]*t],o=[a[2],0,-a[0]];h(r.at(t*7.57,1.06,0),o,a,6.2,1.15)}for(let t of[-1,1]){let n=s.frame(i,e.at+t*e.length/2+t*1.55),r=[n.f[0]*t,0,n.f[2]*t],a=[r[2],0,-r[0]];h(n.at(0,5.63,0),a,r,7.4,1.25);for(let e=0;e<14;e++){let[r,i]=f(e),[a,o]=f(e+1),c=[n.at(r,4.800000000000001,0),n.at(a,4.800000000000001,0),n.at(a,o+.1,0),n.at(r,i+.1,0)];s.quad(t>0?[c[1],c[0],c[3],c[2]]:c,{...wx,emis:.035})}}for(let t of[-1,1]){let a=s.frame(i,e.at+6).upright(),o=-a.p.y,c=0;for(let e=11.350000000000001;e<29.35;e+=.25){let r=a.at(t*e,0,0),i=a.at(t*(e+3),0,0);if(n(r[0],r[2],1)&&n(i[0],i[2],1)){c=e;break}}if(!c)continue;let u=t*(c+1.2),d=4.68;for(let e of[-5.2,5.2])s.box(a.at(u,(o+d)/2,e),[2.1,(d-o)/2,.12],a.r,a.u,a.f,wx);s.box(a.at(u,4.8,0),[2.4,.14,5.6000000000000005],a.r,a.u,a.f,wx);for(let e of[-1,1])r5(this.glass,a,u+e*2.1,o+.2,d,5.2);for(let e=0;e<4;e++)s.box(a.at(u,o+.1+e*(d-o)/4,0),[2.0500000000000003,.1,5.1000000000000005],a.r,a.u,a.f,{...e5,emis:.09});for(let e=1;e<=4;e++)s.box(a.at(u,o-.18+e*(d-o)/4,0),[.08,.03,4.6000000000000005],a.r,a.u,a.f,Ex);for(let e=-5.2;e<=5.21;e+=5.2/3)for(let t of[-1,1])s.box(a.at(u+t*2.1,(o+d)/2,e),[.06,(d-o)/2,.06],a.r,a.u,a.f,wx);let f=t*l,p=(f+u-t*2.1)/2,m=Math.abs(u-t*2.1-f)/2;s.box(a.at(p,.8300000000000001,0),[m,.25,1.7],a.r,a.u,a.f,wx),s.box(a.at(p,3.83,0),[m,.1,1.9],a.r,a.u,a.f,{...wx,emis:.03});for(let e of[-1.7,1.7])s.box(a.at(p,1.6300000000000001,e),[m,.55,.05],a.r,a.u,a.f,wx);s.box(a.at(p,3.7,0),[m-.3,.025,.07],a.r,a.u,a.f,Ex),r.push({p:a.at(u,o+3,0),c:[.09,.085,.07],r:6})}}trains(e){let t=this.def.trains??[];if(!t.length)return;let n=0,r=0,i=0;for(let e of t)this.runs.push({def:e,x:e.from,v:0,state:e.enter===void 0?`run`:`wait`,t:0,cars:[]}),n+=Math.max(0,e.cars-2),r+=2,i+=e.cars;let a=s4(e,{instanced:!0}),o=o3(5,3,14.15,1.22),s=s4(e,{instanced:!0,map:o});this.disp.push(a,s,o),this.mid=new i5(l5(!1),a,Math.max(1,n)),this.end=new i5(l5(!0),a,r),this.win=new i5(function(){let e=new Sb;for(let t of[-1,1]){let n=[[t*1.482,1.15,7.075],[t*1.482,1.15,-7.075],[t*1.482,2.37,-7.075],[t*1.482,2.37,7.075]];e.quad(t>0?n:[n[1],n[0],n[3],n[2]],{c:[1,1,1],emis:.185,rough:.12,bump:0},[0,0,1,1])}return e.build()}(),s,i);for(let e of[this.mid,this.end,this.win])this.group.add(e.mesh),this.disp.push(e);this.win.mesh.renderOrder=2,this.place()}place(){let e=this.track,t=0,n=0,r=0;for(let i of this.runs){let a=Math.sign(i.def.to-i.def.from)||1,o=i.def.track===`near`?this.nearSide():-this.nearSide();for(let s=0;s<i.def.cars;s++){let c=i.x-a*(s+.5)*Sx,l=c>0&&c<e.length-1&&i.state!==`gone`,u=e.sample(J(c,0,e.length-1),this.p),d=s===i.def.cars-1&&s>0,f=(d?-1:1)*a,p=this.cs(J(c,0,e.length-1)),m=(e,t,n)=>e.set(t,u,o,l?n:0,p);s===0||d?m(this.end,n++,f):m(this.mid,t++,f),m(this.win,r++,f)}}for(let e of[this.mid,this.end,this.win])e.flush()}near=0;nearSide(){if(!this.near){let e=this.track.length/2,t=this.track.sample(e,this.p),n=e=>{let n=t.x+t.rx*e,r=t.z+t.rz*e;return this.lay.track.sample(this.lay.track.nearest(n,r),this.q),Math.hypot(this.q.x-n,this.q.z-r)};this.near=n(xx)<n(-1.95)?xx:-1.95}return this.near}update(e,t){if(!this.runs.length)return;let n=this.lay.track.length;for(let r of this.runs){let i=r.def,a=Math.sign(i.to-i.from)||1;if(i.enter!==void 0){let e=this.lay.track.cpToS(i.enter),a=t===null?1e9:h0(e,t,n);r.state===`wait`&&a>0&&a<160?r.state=`run`:r.state===`gone`&&(a<-300||a>1700)&&(r.state=`wait`,r.x=i.from,r.v=0)}else r.state===`gone`&&(r.t+=e,r.t>(i.every??40)&&(r.t=0,r.x=i.from,r.state=`run`));r.state===`run`&&(r.v=i.enter===void 0?i.speed:Math.min(i.speed,r.v+2.3*e),r.x+=a*r.v*e,(i.to-r.x)*a<0&&(r.state=`gone`,r.t=0))}this.place()}reset(){for(let e of this.runs)e.def.enter!==void 0&&(e.state=`wait`,e.x=e.def.from,e.v=0)}dispose(){for(let e of this.disp)e.dispose()}};function r5(e,t,n,r,i,a){e.curS=0,e.quad([t.at(n,r,-a),t.at(n,r,a),t.at(n,i,a),t.at(n,i,-a)],t5)}var i5=class{mesh;lamp;fwd;m=new G;constructor(e,t,n){this.lamp=new hc(new Float32Array(n).fill(-.75),1),this.fwd=new hc(new Float32Array(n*3).fill(1),3),e.setAttribute(`iCol`,new hc(new Float32Array(n*4).fill(1),4)),e.setAttribute(`iS`,this.lamp),e.setAttribute(`iFwd`,this.fwd),this.mesh=new Cc(e,t,n),this.mesh.frustumCulled=!1,this.mesh.layers.enable(1),this.mesh.renderOrder=1}set(e,t,n,r,i){let a=this.m.elements;a[0]=-t.rx*r,a[1]=-t.ry*r,a[2]=-t.rz*r,a[3]=0,a[4]=t.ux*Math.abs(r),a[5]=t.uy*Math.abs(r),a[6]=t.uz*Math.abs(r),a[7]=0,a[8]=t.tx*r,a[9]=t.ty*r,a[10]=t.tz*r,a[11]=0,a[12]=t.x+t.rx*n,a[13]=t.y,a[14]=t.z+t.rz*n,a[15]=1,this.mesh.setMatrixAt(e,this.m),this.lamp.array[e]=m0(i,1e9),this.fwd.setXYZ(e,t.tx,t.ty,t.tz)}flush(){this.mesh.instanceMatrix.needsUpdate=!0,this.lamp.needsUpdate=!0,this.fwd.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.dispose()}},a5=[[.98,-1.42],[1.3,-1.4],[1.42,-1.15],[1.475,-.2],[1.475,2.35],[1.42,2.95],[1.2,3.32],[.72,3.5],[0,3.55]],o5={c:[.58,.6,.62],layer:`paint`,rough:.26,metal:.25,bump:.05,emis:.034},s5={c:[.01,.24,.32],layer:`paint`,rough:.25,emis:.03,bump:.05},c5={c:[.72,.36,.05],layer:`paint`,rough:.3,emis:.03};function l5(e){let t=new Sb,n=Sx/2-.22,r=t=>e?n-Math.max(0,(t-.4)*.34)-(t<-.4?.25:0):n,i=(e,t,n,i=0)=>{let[a,o]=a5[e];return[t*Math.max(0,a-i),o,n??r(o)]};for(let e of[-1,1])for(let n=0;n<a5.length-1;n++){let r=[i(n,e,null),i(n,e,-7.105),i(n+1,e,-7.105),i(n+1,e,null)],a=n<3?{...o5,c:[.16,.17,.18]}:n>=5?{...o5,c:[.3,.31,.32]}:o5;t.quad(e>0?r:[r[1],r[0],r[3],r[2]],a)}for(let n of[-1,1])for(let r of[-1,1])for(let a=0;a<a5.length-1;a++){let o=n>0?null:-7.105,s=i(a,r,o),c=i(a+1,r,o),l=[0,s[1],s[2]],u=[0,c[1],c[2]],d=e&&n>0?a===3||a===4?{c:[.01,.012,.015],rough:.08,bump:0}:o5:o8;t.quad(r*n>0?[l,s,c,u]:[s,l,u,c],d)}let a=(e,n,r,i,a,o,s)=>t.box([e,n,r],[i,a,o],[1,0,0],[0,1,0],[0,0,1],s);for(let e of[-1,1]){a(e*1.478,.72,0,.006,.16,7.085000000000001,s5),a(e*1.478,.5,0,.006,.035,7.085000000000001,c5),a(e*1.46,2.52,0,.012,.05,7.085000000000001,s5);for(let t of[-1,0,1])for(let n of[-.67,.67])a(e*1.478,1.35,t*14.15/3+n,.006,1.12,.012,o8)}if(a(0,3.66,-2.6,.95,.16,1.5,{...o5,c:[.22,.23,.24]}),a(0,3.66,2.4,.95,.16,1.5,{...o5,c:[.22,.23,.24]}),e){for(let e of[-1,1])a(+e,.42,r(.42)+.015,.24,.075,.02,{c:[1,.96,.88],emis:.55}),a(+e,.2,r(.2)+.015,.24,.05,.02,{c:[.9,.03,.02],emis:.18});a(0,2.62,r(2.62)+.02,.62,.13,.02,{c:[1,.55,.12],emis:.17}),a(0,.75,r(.75)+.01,1.42,.1,.012,s5)}return t.build()}var u5={c:[.04,1,.62],emis:.62,rough:.3},d5={c:[1,.05,.02],emis:.5,rough:.3},f5=e=>({c:e,rough:.25,bump:0});function p5(e,t,n,r,i,a,o,s=!1){let c=o.range(.9,1.06),l=o.range(.92,1.1),u=Math.cos(a),d=Math.sin(a),f=(e,a,o)=>t.at(n+e*l*u+o*d,r+a*c,i-e*l*d+o*u),p=o.pick([[.022,.022,.026],[.07,.062,.055],[.03,.04,.075],[.13,.115,.095],[.1,.03,.028],[.2,.2,.19],[.045,.06,.045],[.03,.03,.03]]),m=o.pick([[.022,.025,.036],[.018,.018,.018],[.08,.072,.06],[.03,.042,.07]]),h={c:p,layer:`rubber`,rough:.88},g={c:m,layer:`rubber`,rough:.88},_={c:[.36,.22,.155],rough:.6},v=s?.24:o.range(-.04,.05),y=o.chance(.45),b=(t,n,r=1,i=0,a=9)=>{for(let o=0;o<t.length-1;o++)e.tube(f(0,t[o][0],i),f(0,t[o+1][0],i),t[o][1]*r,t[o+1][1]*r,n,a)};for(let t of[-1,1])e.tube(f(t*.085,.05,t*v),f(t*.088,.46,t*v*.45),.048,.062,g,7),e.tube(f(t*.088,.46,t*v*.45),f(t*.085,.86,0),.062,.088,g,7),e.tube(f(t*.085,.025,t*v-.03),f(t*.09,.03,t*v+.13),.042,.035,{c:[.02,.018,.016],rough:.6},6,!0),e.tube(f(t*.245,.86,-t*v*.7+.03),f(t*.235,1.12,-t*v*.3),.036,.046,h,6),e.tube(f(t*.235,1.12,-t*v*.3),f(t*.175,1.4,0),.046,.058,h,6),e.tube(f(t*.245,.79,-t*v*.75+.04),f(t*.245,.87,-t*v*.7+.03),.03,.034,_,6);b(y?[[.66,.175],[.95,.155],[1.12,.158],[1.3,.165],[1.4,.13],[1.455,.062]]:[[.84,.14],[.95,.138],[1.12,.15],[1.3,.165],[1.4,.13],[1.455,.062]],h,1,0,10),b([[1.44,.046],[1.505,.048]],_),b([[1.495,.045],[1.53,.074],[1.58,.09],[1.64,.092],[1.68,.08]],_,1,.012);let x={c:o.pick([[.01,.009,.008],[.028,.017,.011],[.01,.009,.008],[.12,.115,.11]]),rough:.7},S=o.chance(.4);b([[S?1.44:1.56,S?.088:.092],[1.64,.101],[1.7,.092],[1.74,.062],[1.755,.012]],x,1,-.014)}function m5(e,t,n,r,i,a,o){e.box(t.at(n,r+.92,i),[.36,.92,.5],t.r,t.u,t.f,{c:o,layer:`paint`,rough:.35}),e.box(t.at(n+a*.365,r+1.28,i),[.008,.46,.42],t.r,t.u,t.f,{c:[.95,.97,1],emis:.2});for(let o=0;o<3;o++)for(let s=0;s<6;s++){let c=(o*7+s*3)%5;e.box(t.at(n+a*.38,r+1.02+o*.28,i-.33+s*.132),[.01,.085,.035],t.r,t.u,t.f,{c:[[.7,.05,.04],[.05,.25,.1],[.05,.12,.45],[.6,.4,.05],[.1,.06,.04]][c],emis:.06,rough:.3})}e.box(t.at(n+a*.366,r+.36,i),[.012,.13,.36],t.r,t.u,t.f,o8)}var h5={c:[1,1,1],layer:`paint`,rough:.28,bump:.05},g5={c:[.012,.014,.017],rough:.1,bump:0},_5={c:[.014,.014,.014],layer:`rubber`,rough:.85},v5={c:[.3,.31,.32],rough:.35,metal:.7},y5={c:[.03,.03,.033],layer:`rubber`,rough:.6},b5={c:[1,.94,.84],emis:.42,rough:.2},x5={c:[.9,.03,.015],emis:.26,rough:.3},S5={c:[.8,.28,.02],emis:.05,rough:.3};function C5(e,t,n,r,i=[1,1,1,1]){let[a,o,,s]=t,c=[(o[1]-a[1])*(s[2]-a[2])-(o[2]-a[2])*(s[1]-a[1]),(o[2]-a[2])*(s[0]-a[0])-(o[0]-a[0])*(s[2]-a[2]),(o[0]-a[0])*(s[1]-a[1])-(o[1]-a[1])*(s[0]-a[0])];c[0]*(a[0]-r[0])+c[1]*(a[1]-r[1])+c[2]*(a[2]-r[2])>=0?e.quad(t,n,void 0,i):e.quad([t[1],t[0],t[3],t[2]],n,void 0,[i[1],i[0],i[3],i[2]])}function w5(e,t,n,r,i=n){let a=(e,t)=>[[t*e[4]*.93,e[1],e[0]],[t*e[4],e[1]+(e[2]-e[1])*.35,e[0]],[t*e[4],e[2],e[0]],[t*e[5],e[3],e[0]]];for(let i=0;i<t.length-1;i++){let o=t[i],s=t[i+1],c=[0,(o[1]+o[3])/2,(o[0]+s[0])/2];for(let t of[-1,1]){let i=a(o,t),l=a(s,t);for(let t=0;t<3;t++)C5(e,[i[t],l[t],l[t+1],i[t+1]],t===2&&r!==n?r:n,c,t===0?[.45,.45,.8,.8]:[.9,.9,1,1])}C5(e,[a(o,-1)[3],a(o,1)[3],a(s,1)[3],a(s,-1)[3]],r,[0,-9,c[2]])}for(let[n,r]of[[t[0],9],[t[t.length-1],-9]]){let t=a(n,-1),o=a(n,1);for(let a=0;a<3;a++)C5(e,[t[a],o[a],o[a+1],t[a+1]],i,[0,n[2],n[0]+r])}}var T5=(e,t,n,r,i=.19)=>{for(let a of t)for(let t of[-1,1])e.tube([t*(r-i),n,a],[t*r,n,a],n,n,_5,14,!0),e.tube([t*(r-.02),n,a],[t*(r+.008),n,a],n*.62,n*.56,v5,12,!0)},E5=(e,t,n,r,i,a,o)=>{for(let s of[-1,1])e.box([s*t,n,r],[i,a,.03],[1,0,0],[0,1,0],[0,0,1],o)},e7=(e,t,n,r,i,a,o,s)=>e.box([t,n,r],[i,a,o],[1,0,0],[0,1,0],[0,0,1],s),t7=(e,t,n)=>{for(let r of[-1,1])C5(e,t.map(([e,t,n])=>[r*n,t,e]),n,[0,1,0])},n7=[[.62,.63,.63],[.62,.63,.63],[.3,.31,.33],[.018,.019,.022],[.05,.07,.14],[.3,.03,.03],[.34,.3,.24],[.1,.11,.12]],r7=[[.62,.63,.62],[.07,.17,.36],[.6,.61,.6],[.1,.28,.2],[.4,.41,.42]],i7=[{len:4.6,w:.87,head:[2.3,.66],tail:[-2.3,.8],colors:n7,share:5,build(e){w5(e,[[-2.3,.42,.74,.86,.76,.66],[-2.18,.26,.86,1,.85,.74],[-1.45,.2,.88,1.03,.87,.8],[.95,.2,.84,.99,.87,.8],[1.75,.2,.76,.9,.86,.74],[2.2,.26,.66,.76,.8,.66],[2.3,.36,.56,.64,.7,.58]],h5,h5),w5(e,[[-1.72,.98,1.01,1.03,.78,.7],[-1.08,.98,1.03,1.46,.79,.6],[.2,.98,1.03,1.49,.79,.61],[1.08,.96,.98,1,.78,.68]],g5,g5),C5(e,[[-.61,1.475,-1.1],[.61,1.475,-1.1],[.62,1.5,.22],[-.62,1.5,.22]],h5,[0,0,0]),t7(e,[[-.42,1.02,.8],[-.34,1.02,.8],[-.34,1.48,.625],[-.42,1.48,.625]],h5),T5(e,[-1.35,1.38],.315,.875),E5(e,.6,.66,2.24,.15,.07,b5),E5(e,.64,.8,-2.27,.13,.07,x5),E5(e,.78,.62,2.1,.05,.05,S5),e7(e,0,.42,2.31,.5,.09,.02,y5),e7(e,0,.62,-2.32,.17,.08,.01,{c:[.6,.6,.57],emis:.05});for(let t of[-1,1])e7(e,t*.95,1.02,.78,.09,.07,.05,h5)}},{len:4.75,w:.87,head:[2.36,.82],tail:[-2.36,1.1],colors:n7,share:4,build(e){w5(e,[[-2.37,.4,.95,1.05,.8,.76],[-2.3,.24,1,1.08,.86,.8],[1.35,.2,.96,1.06,.87,.8],[2.05,.2,.86,.98,.86,.74],[2.36,.32,.66,.74,.76,.62]],h5,h5),w5(e,[[-2.3,1.02,1.06,1.66,.8,.68],[-2.12,1.02,1.07,1.84,.8,.66],[.4,1.02,1.07,1.87,.8,.66],[1.62,.98,1,1.03,.79,.7]],g5,g5),C5(e,[[-.67,1.85,-2.14],[.67,1.85,-2.14],[.67,1.885,.42],[-.67,1.885,.42]],h5,[0,0,0]);for(let[t,n]of[[-.98,-.88],[.3,.4]])t7(e,[[t,1.06,.812],[n,1.06,.812],[n,1.86,.672],[t,1.86,.672]],h5);T5(e,[-1.38,1.42],.32,.875),E5(e,.62,.82,2.24,.15,.09,b5),E5(e,.74,1.1,-2.34,.06,.24,x5),e7(e,0,.55,2.35,.5,.12,.02,y5),e7(e,0,.78,-2.39,.17,.08,.01,{c:[.6,.6,.57],emis:.05})}},{len:6.2,w:1,head:[3.1,.72],tail:[-3.1,.85],colors:r7,share:3,build(e){w5(e,[[1.55,.45,1.25,2.15,.98,.9],[2.75,.45,1.25,2.12,.98,.88],[3.08,.4,1.2,1.28,.97,.94],[3.1,.42,.8,1.2,.94,.94]],h5,h5),C5(e,[[-.86,1.27,3.1],[.86,1.27,3.1],[.8,2.04,2.8],[-.8,2.04,2.8]],g5,[0,1,0]),t7(e,[[1.85,1.28,.99],[2.85,1.28,.99],[2.68,2,.925],[1.85,2.02,.925]],g5),e7(e,0,1.95,-.85,1.04,1.15,2.25,{c:[.92,.93,.92],layer:`corrugated`,rough:.5,metal:.1,bump:.12});for(let t of[-1.045,1.045])for(let n of[.82,3.08])e7(e,t,n,-.85,.015,.04,2.27,v5);e7(e,0,.62,-.6,.42,.14,2.5,y5),T5(e,[-1.75,2.35],.38,.97,.3),E5(e,.72,.72,3.1,.14,.09,b5),E5(e,.76,.66,-3.12,.17,.07,x5),e7(e,0,.5,-3.08,.95,.06,.05,y5)}},{len:11.8,w:1.24,head:[5.9,.85],tail:[-5.9,.8],colors:r7,share:2,build(e){w5(e,[[4.05,.55,1.6,3.35,1.22,1.08],[5.55,.55,1.6,2.95,1.22,1.12],[5.88,.45,1.5,1.55,1.21,1.2],[5.9,.45,1,1.5,1.18,1.18]],h5,h5),C5(e,[[-1.1,1.6,5.91],[1.1,1.6,5.91],[1.05,2.72,5.66],[-1.05,2.72,5.66]],g5,[0,1,0]),t7(e,[[4.5,1.6,1.232],[5.6,1.6,1.232],[5.45,2.55,1.16],[4.5,2.6,1.16]],g5),e7(e,0,2.38,-.95,1.245,1.38,4.9,{c:[.8,.82,.83],layer:`corrugated`,rough:.45,metal:.2,bump:.16});for(let t of[-1.25,1.25])for(let n of[1.02,3.74])e7(e,t,n,-.95,.02,.05,4.92,v5);for(let t=-5.2;t<3.6;t+=1.45)for(let n of[-1.27,1.27])e7(e,n,.98,t,.012,.035,.06,{c:[1,.5,.05],emis:.22});e7(e,0,.72,-.5,.5,.2,5.2,y5),T5(e,[-4.3,-3.1,3.05,4.65],.5,1.2,.32),E5(e,.95,.8,5.92,.18,.09,b5),E5(e,.92,.72,-5.9,.24,.08,x5),e7(e,0,.55,-5.85,1.18,.07,.05,y5);for(let t of[-.5,0,.5])e7(e,t,3.36,4.4,.06,.04,.03,{c:[1,.6,.15],emis:.3})}},{len:10.6,w:1.24,head:[5.3,.75],tail:[-5.3,1.1],colors:[[.62,.62,.58],[.55,.57,.6]],share:1.2,build(e){let t={c:[.1,.38,.3],layer:`paint`,rough:.3};w5(e,[[-5.3,.38,2.45,2.85,1.18,1.05],[-5.15,.32,2.55,2.98,1.235,1.08],[5,.32,2.55,2.98,1.235,1.08],[5.28,.36,2.4,2.8,1.18,1.04]],h5,h5);for(let t=0;t<9;t++){let n=-4.7+t*1.02;t7(e,[[n,1.25,1.242],[n+.94,1.25,1.242],[n+.94,2.32,1.242],[n,2.32,1.242]],{c:[1,.93,.8],emis:.115+t%3*.012,rough:.15})}for(let n of[-1.243,1.243])e7(e,n,.98,0,.006,.1,5,t),e7(e,n,.8,0,.006,.03,5,{...t,c:[.6,.36,.05]});C5(e,[[-1.08,.98,5.3],[1.08,.98,5.3],[1.05,2.25,5.29],[-1.05,2.25,5.29]],{c:[.5,.47,.42],emis:.05,rough:.1},[0,1,0]),e7(e,0,2.46,5.27,.72,.13,.03,{c:[1,.5,.08],emis:.16}),e7(e,0,2.4,-5.31,.5,.12,.02,{c:[1,.5,.08],emis:.14}),C5(e,[[-.95,1.4,-5.305],[.95,1.4,-5.305],[.95,2.2,-5.3],[-.95,2.2,-5.3]],{c:[.6,.55,.47],emis:.07,rough:.1},[0,1,0]),T5(e,[-2.9,3],.48,1.22,.3),E5(e,.9,.72,5.29,.17,.09,b5),E5(e,1,1.05,-5.31,.09,.22,x5)}}],a7=class{group=new fi;a;dir;items=[];bodies=[];p=y0();m=new G;disp=[];constructor(e,t,n,r){let i=new _0(t*7+3),a=i7.map(()=>[]);for(let t of e){for(let e=0;e<(t.def.traffic??0);e++){let e=i.chance(.5);this.items.push({d:t,s:i.range(0,t.track.length),v:i.range(17,27),t:(e?1:-1)*i.range(1.2,2.8),rev:e,kind:-1,slot:0})}let e=t.def.vehicles??0,n=t.def.lanes??2,r=t.track.length,o=Math.ceil(e/n),s=t.track.sample(r/2,this.p).half-.75;for(let e=0;e<n;e++){let c=(t.def.speed??15)*(1+.13*e),l=-s+(e+.5)*2*s/n;for(let e=0;e<o;e++){let n=i.next()*i7.reduce((e,t)=>e+t.share,0),s=0;for(;n>i7[s].share&&s<i7.length-1;)n-=i7[s++].share;let u=i7[s];this.items.push({d:t,s:(e+i.range(.15,.6))/o*r,v:c,t:l+i.range(-.2,.2),rev:t.def.dir===-1,kind:s,slot:a[s].length}),a[s].push(i.pick(u.colors))}}}let o=this.items.length*4,s=new bf;s.setAttribute(`position`,new eo(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]),this.a=new hc(new Float32Array(o*4),4),this.a.setUsage(vt);let c=new Float32Array(o*4);this.dir=new hc(new Float32Array(o*4),4);for(let e=0;e<o;e++)c.set(e%4<2?[5.5,5,4.3,0]:[2.2,.06,.03,0],e*4);s.setAttribute(`iPos`,this.a),s.setAttribute(`iCol`,new hc(c,4)),s.setAttribute(`iDir`,this.dir),s.instanceCount=o;let l=new Ts(s,n);l.frustumCulled=!1,l.renderOrder=31,this.group.add(l),this.disp.push(s);let u=a.some(e=>e.length)?s4(r,{instanced:!0}):null;u&&this.disp.push(u),i7.forEach((e,t)=>{let n=a[t];if(!n.length||!u){this.bodies.push(null);return}let r=new Sb;e.build(r);let i=r.build(),o=new Float32Array(n.length*4),s=new Float32Array(n.length*3);n.forEach((e,t)=>o.set([Math.sqrt(e[0]),Math.sqrt(e[1]),Math.sqrt(e[2]),1],t*4));let c=new hc(new Float32Array(n.length).fill(-.75),1);i.setAttribute(`iCol`,new hc(o,4)),i.setAttribute(`iS`,c),i.setAttribute(`iFwd`,new hc(s.fill(1),3));let l=new Cc(i,u,n.length);l.frustumCulled=!1,l.renderOrder=1,l.layers.enable(1),this.bodies.push({mesh:l,lamp:c}),this.group.add(l),this.disp.push(i,l)}),this.update(0)}update(e){let t=this.a.array,n=this.dir.array;this.items.forEach((r,i)=>{let a=r.d.track.length;r.s=m0(r.s+r.v*e*(r.rev?-1:1),a);let o=r.d.track.sample(r.s,this.p),s=r.rev?-1:1,c=r.kind<0?null:i7[r.kind],l=c?c.head:[2.1,.68],u=c?c.tail:[-2.1,.85],d=c?c.w*.72:.62;for(let e=0;e<4;e++){let a=e<2,f=e%2?d:-d,p=(a?l[0]+.06:u[0]-.06)*s,m=(i*4+e)*4,h=r.t+f;t[m]=o.x+o.rx*h+o.tx*p,t[m+1]=o.y+o.ry*h+o.ty*p+(a?l[1]:u[1]),t[m+2]=o.z+o.rz*h+o.tz*p,t[m+3]=a?c?.42:.34:.2;let g=a?s:-s;n[m]=o.tx*g,n[m+1]=0,n[m+2]=o.tz*g,n[m+3]=1}if(!c)return;let f=this.bodies[r.kind],p=this.m.elements;p[0]=-o.rx*s,p[1]=-o.ry*s,p[2]=-o.rz*s,p[4]=o.ux,p[5]=o.uy,p[6]=o.uz,p[8]=o.tx*s,p[9]=o.ty*s,p[10]=o.tz*s,p[12]=o.x+o.rx*r.t,p[13]=o.y+o.ry*r.t,p[14]=o.z+o.rz*r.t,p[3]=p[7]=p[11]=0,p[15]=1,f.mesh.setMatrixAt(r.slot,this.m);let m=fx(r.d,r.s);f.lamp.array[r.slot]=m<0?-.75:-m,f.mesh.geometry.getAttribute(`iFwd`).setXYZ(r.slot,o.tx,o.ty,o.tz)}),this.a.needsUpdate=!0,this.dir.needsUpdate=!0;for(let e of this.bodies)e&&(e.mesh.instanceMatrix.needsUpdate=!0,e.lamp.needsUpdate=!0,e.mesh.geometry.getAttribute(`iFwd`).needsUpdate=!0)}dispose(){for(let e of this.disp)e.dispose()}};function o7(e){let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`),r=new _0(e===`ginkgo`?41:17);n.clearRect(0,0,512,512);let i=()=>{let t=r.next();return e===`shrub`?`hsl(${78+24*r.next()},${24+14*r.next()}%,${13+15*t}%)`:e===`ginkgo`?`hsl(${44+12*r.next()},${62+20*r.next()}%,${28+26*t}%)`:`hsl(${80+24*r.next()},${22+16*r.next()}%,${11+16*t}%)`};n.strokeStyle=e===`ginkgo`?`#4a3a24`:`#2c2418`,n.lineCap=`round`;for(let e=0;e<9;e++){let e=r.next()*6.28,t=512*r.range(.22,.44);n.lineWidth=r.range(2,5),n.beginPath(),n.moveTo(256,256),n.quadraticCurveTo(256+Math.cos(e+.4)*t*.5,256+Math.sin(e+.4)*t*.5,256+Math.cos(e)*t,256+Math.sin(e)*t),n.stroke()}for(let t=0;t<300;t++){let t=r.next()*6.283,a=230.4*Math.sqrt(r.next())*(.72+.28*Math.sin(t*5+1)*Math.sin(t*3)),o=512*r.range(.04,.064);n.save(),n.translate(256+Math.cos(t)*a,256+Math.sin(t)*a),n.rotate(r.next()*6.283),n.scale(1,r.range(.45,1)),n.fillStyle=i(),n.beginPath(),e===`ginkgo`?(n.moveTo(0,o*.7),n.quadraticCurveTo(-o*.35,0,-o,-o*.35),n.quadraticCurveTo(-o*.55,-o*.95,-o*.08,-o*.72),n.lineTo(0,-o*.45),n.lineTo(o*.08,-o*.72),n.quadraticCurveTo(o*.55,-o*.95,o,-o*.35),n.quadraticCurveTo(o*.35,0,0,o*.7)):(n.moveTo(0,-o),n.quadraticCurveTo(o*.62,-o*.15,0,o),n.quadraticCurveTo(-o*.62,-o*.15,0,-o)),n.fill(),n.strokeStyle=`rgba(255,250,200,.18)`,n.lineWidth=1.2,n.beginPath(),n.moveTo(0,o*.7),n.lineTo(0,-o*.7),n.stroke(),n.restore()}let a=new Tl(t);return a.colorSpace=pt,a.anisotropy=4,a.generateMipmaps=!0,a.minFilter=l,a.premultiplyAlpha=!1,a}function s7(){let e=new _0(303),t=new Sb;for(let n=0;n<11;n++){let n=e.next()*6.283,r=Math.acos(1-e.next()*.95),i=[Math.cos(n)*Math.sin(r)*.62,.12+Math.cos(r)*.52,Math.sin(n)*Math.sin(r)*.62],a=new U(i[0]*.8,i[1]+.25,i[2]*.8).normalize(),o=new U(e.range(-1,1),e.range(0,1),e.range(-1,1)).normalize().addScaledVector(a,.7).normalize(),s=new U().crossVectors(new U(e.range(-.3,.3),1,e.range(-.3,.3)),o).normalize(),c=new U().crossVectors(o,s),l=e.range(.38,.54),u=e.range(.7,1),d={c:[u,u,u*.95],rough:.65,bump:0},f=t.count;for(let[e,n,r,o]of[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]])t.vert(i[0]+(s.x*e+c.x*n)*l,Math.max(.02,i[1]+(s.y*e+c.y*n)*l),i[2]+(s.z*e+c.z*n)*l,a.x,a.y,a.z,r,o,d,.45+.55*Math.min(1,i[1]/.5));t.quadIdx(f,f+1,f+2,f+3)}return t.build()}function c7(e,t,n,r=!1){let i=new _0(t*97+5),a=new Sb,o=new Sb,s=e===`ginkgo`,c=s?8.4:8.2,l=s?2.5:2.9,u={c:s?[.13,.11,.09]:[.115,.1,.085],layer:`tar`,rough:.9,bump:1},d=s?c*.86:c*.42,f=s?.15:.17,p=0,m=0;for(let e=0;e<5;e++){let t=d*e/5,n=d*(e+1)/5,a=p+i.range(-.06,.06),s=m+i.range(-.06,.06);o.tube([p,t,m],[a,n,s],f*(1-e/5*.65)+(e===0?.05:0),f*(1-.65*((e+1)/5)),u,r?5:8),p=a,m=s}let h=s?11:9;for(let e=0;e<h;e++){let t=e/h*6.283*(s?2.6:1)+i.range(-.3,.3),n=s?l+e/h*(c*.62):d-i.range(0,.5),a=s?(1-(n-l)/(c-l))*2+.5:i.range(2.3,3.3),f=s?.35:i.range(.9,1.5),p=[Math.cos(t)*a*.45,n+f*a*.55,Math.sin(t)*a*.45],m=[Math.cos(t)*a,n+f*a*(s?.6:1),Math.sin(t)*a];r&&e%2!=0||o.tube([0,n,0],r?m:p,.075,.05,u,r?3:5),r||o.tube(p,m,.05,.018,u,4)}let g=s?l+(c-l)*.45:c*.72,_=[0,g,0];for(let e=0;e<n;e++){let e=i.next()*6.283,n=i.next(),o=.45+.55*Math.sqrt(i.next()),u,d;if(s)u=l+(c+.5-l)*n**1.15,d=(.35+2.15*(1-n)**.72)*(n<.08?.75:1);else{let r=Math.acos(1-1.72*n);u=g+Math.cos(r)*c*.31,d=Math.sin(r)*(3+.35*Math.sin(e*3+t))}let f=[Math.cos(e)*d*o,u+i.range(-.25,.25),Math.sin(e)*d*o],p=new U(f[0],(f[1]-_[1])*.9+.5,f[2]).normalize(),m=new U(i.range(-1,1),i.range(-.6,.9),i.range(-1,1)).normalize().addScaledVector(p,.5).normalize(),h=new U().crossVectors(new U(i.range(-.3,.3),1,i.range(-.3,.3)),m).normalize(),v=new U().crossVectors(m,h),y=i.range(.78,1.12)*(s?.8:1)*(r?1.42:1),b=Math.min(1,.32+.68*o*o)*(.72+.28*Math.min(1,Math.max(0,(f[1]-l)/(c*.5)))),x=i.range(.75,1.12),S={c:[x,x*i.range(.94,1.04),x*i.range(.85,1)],rough:.62,bump:0},C=a.count;for(let[e,t,n,r]of[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]])a.vert(f[0]+(h.x*e+v.x*t)*y,f[1]+(h.y*e+v.y*t)*y,f[2]+(h.z*e+v.z*t)*y,p.x,p.y,p.z,n,r,S,b);a.quadIdx(C,C+1,C+2,C+3)}return{leaf:a.build(),wood:o.build()}}var l7=null,u7=(e,t=1)=>{let n=new K(e);return new U(n.r*t,n.g*t,n.b*t)},d7=class{scene=new bi;course;track;layout;disposables=[];traffic=null;rails=[];constructor(e,t){this.course=e,this.track=x0.fromCourse(e);let n=this.layout=new Tb(e,this.track);n.makeLamps();let r=e.decks.map((e,t)=>{let n=new x0({points:e.points,width:e.width??9,maxBank:.04,start:0,closed:!!e.closed}),r=[],i=y0(),a=!e.lanes&&t%2?[1,.62,.26]:[1,.93,.84],o=e.lamps??`alt`;if(o!==`none`)for(let e=ux/2;e<n.length;e+=ux){n.sample(e,i);let t=(o===`left`?-1:o===`right`||Math.round(e/ux)%2?1:-1)*(i.half-.9);r.push({s:e,pos:[i.x+i.rx*t,i.y+8,i.z+i.rz*t],color:[a[0]*200,a[1]*200,a[2]*200],range:44,type:0,axis:[i.tx,i.ty,i.tz],half:.05})}return{track:n,def:e,lamps:r,lampStart:0}});for(let e of r)dx(e,this.track);this.applyLights(r.flatMap(e=>e.lamps));let i=[],a=(e,t)=>{for(let n=0;n<this.track.n;n+=3)if(Math.hypot(this.track.px[n]-e,this.track.pz[n]-t)<this.track.half[n]+3.4)return!0;return!1},o=n.lamps.length+16;for(let e of r)e.lampStart=o,o+=e.lamps.length;let c=[this.track,...r.map(e=>e.track)],d=(e,t,n)=>{for(let r of c)for(let i=0;i<r.n;i+=2)if(Math.hypot(r.px[i]-e,r.pz[i]-t)<r.half[i]+n+.62)return!1;return!0},f=null,p=null,m=new Sb,h=function(e,t){let{track:n}=e,r=n.length,i=Math.ceil(r/120),a=Array.from({length:i},()=>new Sb),o=Array.from({length:i},()=>new Sb),s=e=>a[J(Math.floor(e/120),0,i-1)],c=e=>o[J(Math.floor(e/120),0,i-1)],l=new _0(e.course.seed*13+5),u=[];for(let t=0;t<i;t++)u.push(_8(e,t*120,Math.min(r,(t+1)*120)));let d=e=>(t,n)=>n.half+e,f=e=>(t,n)=>-(n.half+e);for(let t of[-1,1]){let i=t>0?d:f,a=(e,r,a,o,s,c,l)=>{let u=s.map(([e,t])=>[i(e),t]),d=l??s.map(()=>1);t>0?e.profile(n,r,a,o,u,c,{ao:d}):e.profile(n,r,a,o,u.reverse(),Array.isArray(c)?[...c].reverse():c,{ao:[...d].reverse()})},o=t=>e.crossings.some(e=>Math.abs(e.s-t)<3);for(let r of e.runs(n=>e.wallAt(n,t)===`guard`&&o(n)?`gap`:e.wallAt(n,t),2,10)){if(r.key===`tunnel`)continue;let i=s((r.a+r.b)/2);if(r.key===`beam`||r.key===`guard`||r.key===`gap`||r.key===`open`){v8(r.key,i,r.a,r.b,t,a,n);let o=(r.a+r.b)/2;if(r.key!==`open`&&!e.verges.some(e=>(e.side===`right`?1:-1)===t&&e.near<1&&w0(n,e.span,o,5))){let e=[[(e,n)=>t*(n.half+.17),.1],[(e,n)=>t*(n.half+.75),.06],[(e,n)=>t*(n.half+.75+(n.y+.3)*1.6),(e,t)=>-(t.y+.3)]];i.profile(n,r.a,r.b,2.5,t>0?e:e.reverse(),m8,{ao:[.8,.95,.8]})}continue}let o=.86+.28*v0(Math.floor(r.a/10)*3.1+t),l={...e8,c:[e8.c[0]*o,e8.c[1]*o,e8.c[2]*o*(.97+.05*v0(r.a))]},u=(t,n)=>e.wallTop(n.y,e.gradeAt(t)),d=(e,t)=>t.y>4.4?-.98:t.y>.15?-(t.y+.3):-.2;if(a(i,r.a,r.b,2.5,[[0,0],[.02,.14],[.1,.28],[.14,u],[.36,u],[.38,-.12],[.62,-.16],[.62,d],[.3,d]],[l,l,l,l,l,l,l,t8],[.5,.72,.9,1,1,.9,.9,.8,.6]),e.heightAt((r.a+r.b)/2)<1&&!e.gradeAt((r.a+r.b)/2))continue;let f=r.key,p=f===`noise`?3:f===`noise-low`?2:f===`glass`?2.7:0;if(p){let e=f===`glass`,s=e?1:p===3?2.5:p;e||(a(i,r.a,r.b,2.5,[[.22,1],[.22,s]],{...a8,c:[a8.c[0]*o,a8.c[1]*o,a8.c[2]*o]},[.8,1]),a(i,r.a,r.b,5,[[.3,s],[.3,1]],r8)),s<p&&a(c(r.a),r.a,r.b,2.5,[[.24,s],[.24,p]],{c:[.5,.55,.56],layer:`paint`,rough:.12,bump:.05}),a(i,r.a,r.b,2.5,[[.18,p],[.17,p+.07],[.33,p+.07],[.33,p],[.18,p]],r8);for(let e=Math.ceil(r.a/2)*2;e<r.b-.01;e+=2){let r=i.frame(n,e),a=t*(r.p.half+.24),o=r8;i.box(r.at(a-t*.085,1+(p-1)/2,0),[.012,(p-1)/2+.02,.065],r.r,r.u,r.f,o),i.box(r.at(a-t*.01,1+(p-1)/2,0),[.07,(p-1)/2,.012],r.r,r.u,r.f,o),i.box(r.at(a-t*.03,1.02,0),[.13,.02,.13],r.r,r.u,r.f,n8)}}else{let e=f===`rail`?1.62:1.33;for(let t of f===`rail`?[1.3,1.62]:[e]){let e=[];for(let n=0;n<=6;n++){let r=Math.PI-n/6*Math.PI*2;e.push([.24+Math.cos(r)*.045,t+Math.sin(r)*.045])}a(i,r.a,r.b,2.5,e,n8)}for(let a=Math.ceil(r.a/2.5)*2.5;a<r.b-.01;a+=2.5){let r=i.frame(n,a),o=t*(r.p.half+.24);i.box(r.at(o,1+(e-1)/2,0),[.03,(e-1)/2,.022],r.r,r.u,r.f,n8,{bottom:!0,top:!0}),i.box(r.at(o,1.012,0),[.08,.012,.08],r.r,r.u,r.f,n8,{bottom:!0})}}}for(let i=4;i<r;i+=8){if(e.tunnelAt(i))continue;let r=e.wallAt(i,t);if(r===`guard`||r===`open`)continue;let a=s(i),o=a.frame(n,i),c=t*(o.p.half+(r===`beam`?.42:.1)),l=r===`beam`?.92:.8;r===`beam`&&a.box(o.at(c-t*.02,.84,0),[.012,.06,.012],o.r,o.u,o.f,n8),a.box(o.at(c-t*.03,l,0),[.018,.05,.045],o.r,o.u,o.f,o8),a.box(o.at(c-t*.045,l,-.012),[.012,.038,.038],o.r,o.u,o.f,{c:t>0?[.9,.36,.03]:[.85,.86,.85],retro:1,rough:.25,emis:.035})}}for(let t of e.runs(t=>e.tunnelAt(t)?0:+(e.heightAt(t)>4.2),4,120)){if(!t.key)continue;let e=s((t.a+t.b)/2),r=(e,t=0)=>(n,r)=>r.half*e+t,i=(e,t)=>-Math.min(2.3,Math.max(1.2,t.y-.4));e.profile(n,t.a,t.b,5,[[r(1,.3),-.98],[r(.66),-1.12],[r(.6),i],[r(.16),i],[r(.1),-1.12],[r(-.1),-1.12],[r(-.16),i],[r(-.6),i],[r(-.66),-1.12],[r(-1,-.3),-.98]],i8,{ao:[.7,.5,.8,.8,.4,.4,.8,.8,.5,.7]})}for(let t=0;t<r-10;t+=40){let r=e.heightAt(t);if(e.tunnelAt(t,4)||r<5||e.bridgeAt(t))continue;let i=s(t),a=i.frame(n,t),o=a.upright(),c=a.p.half;i.box(o.at(0,-3.1500000000000004,0),[c*.92,.8,1],o.r,o.u,o.f,t8);let l=(r+-2.35-1.6)/2;l>.2&&i.box(o.at(0,-3.95-l,0),[1.15,l,1.15],o.r,o.u,o.f,t8,{top:!0,bottom:!0}),i.tube(o.at(1.27,-3.95,.3),o.at(1.27,-3.95-l*2,.3),.08,.08,r8,6)}for(let t of e.lamps){if(t.type!==0)continue;let r=s(t.s),i=r.frame(n,t.s),a=e.course.lamps.height,o=Math.sign((t.pos[0]-i.p.x)*i.p.rx+(t.pos[2]-i.p.z)*i.p.rz)||1,c=o*(i.p.half+.5),l=[`beam`,`guard`,`open`].includes(e.wallAt(t.s,o<0?-1:1))?.05:e.heightAt(t.s)<1?e.wallTop(e.heightAt(t.s),e.gradeAt(t.s)):.7;r.tube(i.at(c,l,0),i.at(c,a-1.1,0),.085,.06,r8,8),r.box(i.at(c,l+.1,0),[.14,.12,.14],i.r,i.u,i.f,r8);let u=c,d=a-1.1;for(let e=1;e<=5;e++){let t=e/5*Math.PI*.5,n=c-o*(1-Math.cos(t))*1.1,s=a-1.1+Math.sin(t)*1.05;r.tube(i.at(u,d,0),i.at(n,s,0),.055,.05,r8,6),u=n,d=s}r.tube(i.at(u,d,0),i.at(o*(i.p.half-.75),a+.02,0),.05,.045,r8,6);let f=o*(i.p.half-1);r.box(i.at(f,a+.03,0),[.4,.045,.15],i.r,i.u,i.f,r8);let p=Math.max(...t.color),m={c:[t.color[0]/p,t.color[1]/p,t.color[2]/p],emis:1,rough:.3};r.box(i.at(f,a-.022,0),[.32,.01,.11],i.r,i.u,i.f,m)}for(let t of e.tunnels)b8(e,t,s);for(let t of e.verges)y8(e,t,s);{let{track:t}=e;for(let n=60;n<t.length-20;n+=l.range(28,75)){if(e.tunnelAt(n,8))continue;let r=l.chance(.55)?-1:1;if(e.heightAt(n)<1.2)continue;let i=e.wallAt(n,r);if(i===`beam`||i===`guard`||i===`open`)continue;let a=s(n),o=a.frame(t,n),c=r*(o.p.half+.62),u=l.next();if(u<.35){let e=l.range(.5,.8);a.box(o.at(c+r*.05,1.05+e,0),[.2,e,l.range(.3,.6)],o.r,o.u,o.f,{...r8,c:[.42,.42,.38]}),a.tube(o.at(c,.2,.2),o.at(c,1.2,.2),.04,.04,n8,6)}else u<.55&&i!==`noise`?(a.tube(o.at(c,.4,0),o.at(c,6.2,0),.07,.05,r8,8),a.tube(o.at(c,6,0),o.at(c-r*.7,6.15,0),.03,.03,r8,6),a.box(o.at(c-r*.75,6,.1),[.08,.08,.2],o.r,o.u,o.f,{...r8,c:[.6,.6,.58]}),a.box(o.at(c-r*.02,2.4,0),[.14,.3,.12],o.r,o.u,o.f,r8)):u<.72&&r<0?(a.box(o.at(-(o.p.half+.02),1.55,0),[.16,.42,.22],o.r,o.u,o.f,{c:[.75,.6,.05],rough:.4,retro:.3}),a.box(o.at(-(o.p.half-.02),2.25,0),[.06,.18,.18],o.r,o.u,o.f,{c:[.05,.6,.28],emis:.13})):a.tube(o.at(r*(o.p.half+.02),.55,0),o.at(r*(o.p.half+.04),.55,l.range(3,9)),.025,.025,n8,6)}}for(let e of a)e.interior=0;return t?.(s),{road:u,solid:a.map(e=>e.build()),glass:o.map(e=>e.build())}}(n,e=>{f=function(e,t,n){let{track:r,course:i}=e,a=new vx(t),o=t=>{if(t.kind===`crosswalk`)return;let i=r.cpToS(t.at),o=n(i),s=o.frame(r,i),c=s.p.half,l=!!e.tunnelAt(i);if(t.kind===`gantry`)a.gantry(o,s,i,c,t.panels.map(yx),l);else if(t.kind===`start`)a.gantry(o,s,i,c,[{w:8.4,h:1.2,tex:()=>function(e,t){let[n,r]=e3(e*96,t*96),i=n.width,a=n.height,o=a/4;r.fillStyle=`#030303`,r.fillRect(0,0,i,a),r.fillStyle=`#e9ece6`;for(let e=0;e<6;e++)for(let t=0;t<4;t++)(e+t)%2==0&&(r.fillRect(e*o,t*o,o,o),r.fillRect(i-(e+1)*o,t*o,o,o));r.fillStyle=`#ffa127`,r.textAlign=`center`,r.textBaseline=`middle`,r.font=`${a*.6}px ${g4.led}`,r.fillText(`スタート／ゴール`,i/2,a*.53,i-o*13.5),r.fillStyle=`rgba(0,0,0,.30)`;let s=a/26;for(let e=o*6;e<i-o*6;e+=s)r.fillRect(e,0,s*.22,a);for(let e=0;e<a;e+=s)r.fillRect(o*6,e,i-o*12,s*.22);let c=new Tl(n);return c.colorSpace=pt,c.anisotropy=8,c}(8.4,1.2),m:{c:[1,1,1],emis:.22,rough:.5}}],l);else if(t.kind===`led`){let e={amber:`#ff9a1c`,red:`#ff3a22`,green:`#3dff7a`}[t.color??`amber`];a.gantry(o,s,i,c,[{w:5.4,h:1.7,tex:()=>n3(t.text,t.sub,e,5.4,1.7),m:{c:[1,1,1],emis:.27,rough:.5}}],l)}else if(t.kind===`limit`)for(let e of[-1,1]){let n=e*(c+.42);o.tube(s.at(n,.6,0),s.at(n,3.4,0),.05,.05,r8,8),o.box(s.at(n-e*.1,2.9,.03),[.44,.44,.02],s.r,s.u,s.f,n8),a.board(s,i,n-e*.1,2.9,.9,.9,0,{c:[1,1,1],rough:.4,retro:.7,emis:.03},r3(t.value),l)}else{let e=t.side===`right`?1:-1,[n,r]=T4(t.panel),u=e*(c+.55);for(let e of[-.3,.3])o.tube(s.at(u+n*.8*e,.5,0),s.at(u+n*.8*e,2.2+r*.8,0),.06,.06,r8,8);a.board(s,i,u,2.2+r*.8/2,n*.8,r*.8,-.12,{c:[1,1,1],rough:.4,retro:.6,emis:.05},t3(t.panel,n*.8,r*.8),l),o.box(s.at(u,2.2+r*.8/2,-.08),[n*.8/2,r*.8/2,.02],s.r,s.u,s.f,n8)}};return i.signs.forEach(o),o({at:i.start,kind:`start`}),a}(n,t.light,e),p=function(e,t,n,r,i){let{track:a}=e,o=[],s=[],c=new _0(e.course.seed*53+11),l=(e,n,r,i,a,c,l,u,d,f=!1)=>{let p=new Sb;p.curS=d,p.curF=e.f;let m=[e.at(n-a/2,r-c/2,i),e.at(n+a/2,r-c/2,i),e.at(n+a/2,r+c/2,i),e.at(n-a/2,r+c/2,i)];p.quad(f?[m[1],m[0],m[3],m[2]]:m,{c:[1,1,1],emis:u,rough:.4,retro:.4},[0,0,1,1]);let h=p.build(),g=s4(t,{map:l}),_=new Ts(h,g);_.matrixAutoUpdate=!1,_.renderOrder=2,o.push(_),s.push(h,g,l)};for(let t of e.crossings){let e=m0(t.s+3.2,a.length),r=n(e),o=r.frame(a,e).upright(),s=o.p.half;for(let n of[-1,1]){let a=n*(s+.85),u=n*(s-2.7);r.tube(o.at(a,.16,0),o.at(a,6.25,0),.105,.085,r8,12),r.box(o.at(a,.26,0),[.2,.1,.2],o.r,o.u,o.f,r8),r.tube(o.at(a,5.9,0),o.at(u,6.0200000000000005,0),.06,.045,r8,8),r.tube(o.at(a,5.15,0),o.at(a-n*1.6,5.92,0),.03,.03,r8,6);let d=u+n*.72,f=5.62;r.box(o.at(d,f,-.02),[.64,.225,.1],o.r,o.u,o.f,{c:[.42,.43,.42],layer:`paint`,rough:.45});for(let[e,t]of[[-.41,u5],[0,f5([.07,.04,.008])],[.41,f5([.08,.012,.01])]]){r.tube(o.at(d+e,f,-.13),o.at(d+e,f,-.145),.15,.15,t,16,!0);for(let t=0;t<7;t++){let n=t/7*Math.PI,i=Math.PI*((t+1)/7),a=(t,n)=>o.at(d+e+Math.cos(t)*.175,f+Math.sin(t)*.175,n);r.quad([a(n,-.12),a(i,-.12),a(i,-.36),a(n,-.36)],o8),r.quad([a(i,-.12),a(n,-.12),a(n,-.36),a(i,-.36)],o8)}}i.push({p:o.at(d-.41,f,-.2),c:[.16,3.4,2.1],r:.42,dir:[-o.f[0],0,-o.f[2]]}),n<0&&t.name&&(l(o,d+.1,5.1,-.08,1.9,.5,i3({jp:t.name,bg:`#0d4a94`,fg:`#f3f6f4`,w:1.9,h:.5}),.07,e),r.box(o.at(d+.1,5.1,-.05),[.97,.27,.015],o.r,o.u,o.f,n8));for(let e of[-5.4]){let t=n*(s+1),a=-n;r.tube(o.at(t,.16,e),o.at(t,3.3,e),.055,.05,r8,8),r.box(o.at(t+a*.16,2.85,e),[.1,.36,.17],o.r,o.u,o.f,{c:[.4,.41,.4],rough:.5}),r.box(o.at(t+a*.265,3.02,e),[.008,.13,.13],o.r,o.u,o.f,d5),r.box(o.at(t+a*.265,2.69,e),[.008,.13,.13],o.r,o.u,o.f,f5([.01,.05,.035])),i.push({p:o.at(t+a*.3,3.02,e),c:[1.5,.06,.03],r:.22,dir:[o.r[0]*a,0,o.r[2]*a]}),r.box(o.at(t+a*.06,1.1,e),[.06,.12,.08],o.r,o.u,o.f,{c:[.7,.5,.03],rough:.4})}let p=c.int(4,7);for(let e=0;e<p;e++)p5(r,o,n*(s+c.range(1.3,4.6)),.16,-3.2+c.range(-2.3,2.3),(n<0?0:Math.PI)+c.range(-.5,.5),c)}}for(let t of e.verges){if((t.style??`pave`)!==`pave`||t.far-t.near<6)continue;let o=t.side===`right`?1:-1,s=(t,n)=>e.crossings.some(e=>Math.abs(e.s-t)<6+n),l=0;for(let e=7;e<t.span.len-7;l++){let u=m0(t.span.from+e,a.length),d=[0,3,1,4,2,3,5,4][l%8];if(e+=[15,7.5,9,6.5,8,7][d],s(u,3))continue;let f=n(u),p=f.frame(a,u).upright(),m=e=>o*(p.p.half+e),h=.165;if(d===0){for(let e of[-2.6,0,2.6])f.tube(p.at(m(3.3),h,e),p.at(m(3.3),2.75,e),.05,.05,n8,8);f.box(p.at(m(2.45),2.8,0),[1.15,.05,3.1],p.r,p.u,p.f,{c:[.24,.25,.26],rough:.35,metal:.4}),f.box(p.at(m(2.45),2.735,0),[.05,.015,2.7],p.r,p.u,p.f,{c:[1,.95,.85],emis:.55}),r.curS=u,r.quad([p.at(m(3.3),.5,-2.6),p.at(m(3.3),.5,2.6),p.at(m(3.3),2.6,2.6),p.at(m(3.3),2.6,-2.6)],{c:[.5,.55,.56],layer:`paint`,rough:.12}),f.box(p.at(m(2.4),1.35,3),[.68,1,.09],p.r,p.u,p.f,o8);let e=c.int(0,3),t=[[.9,.42,.12],[.12,.42,.85],[.85,.12,.28],[.12,.62,.42]];for(let n of[-1,1])f.box(p.at(m(2.4),1.35,3+n*.095),[.6,.9,.006],p.r,p.u,p.f,{c:t[e],emis:.155}),f.box(p.at(m(2.4),1.62,3+n*.104),[.38,.28,.005],p.r,p.u,p.f,{c:[1,.96,.88],emis:.19}),f.box(p.at(m(2.4),.85,3+n*.104),[.44,.06,.005],p.r,p.u,p.f,{c:[1,.96,.88],emis:.17});for(let e of[-1.4,.6]){f.box(p.at(m(2.95),.6,e),[.2,.03,.8],p.r,p.u,p.f,{c:[.3,.19,.1],rough:.6});for(let t of[-.6,.6])f.box(p.at(m(2.95),.37,e+t),[.16,.21,.03],p.r,p.u,p.f,n8)}f.tube(p.at(m(1.05),h,-3.6),p.at(m(1.05),2.5,-3.6),.04,.04,r8,8),f.tube(p.at(m(1.05),2.62,-3.64),p.at(m(1.05),2.62,-3.56),.3,.3,{c:[.85,.86,.84],emis:.06,retro:.3},20,!0),f.box(p.at(m(1.05),1.55,-3.6),[.24,.36,.03],p.r,p.u,p.f,{c:[.75,.76,.74],emis:.04}),i.push({p:p.at(m(2.3),2.3,0),c:[.07,.065,.055],r:3.2});for(let e=0;e<c.int(2,5);e++)p5(f,p,m(c.range(1.4,2.6)),h,c.range(-2.4,2.2),o<0?0:Math.PI,c)}else if(d===1){for(let e=0;e<3;e++){let n=-1.1+e*1.08,r=[[.55,.03,.03],[.6,.61,.6],[.03,.12,.42]][(e+l)%3];m5(f,p,m(t.far-1),h,n,-o,r)}i.push({p:p.at(m(t.far-1.8),1.3,0),c:[.1,.105,.11],r:2.6})}else if(d===2){f.box(p.at(m(5.2),.405,0),[.75,.24,2.3],p.r,p.u,p.f,c8),f.box(p.at(m(5.2),.8250000000000001,0),[.62,.22,2.15],p.r,p.u,p.f,{c:[.04,.066,.026],layer:`tar`,rough:.85,bump:1}),f.box(p.at(m(4.15),.585,0),[.22,.035,1.1],p.r,p.u,p.f,{c:[.3,.19,.1],rough:.6});for(let e of[-.8,.8])f.box(p.at(m(4.15),.365,e),[.18,.2,.04],p.r,p.u,p.f,n8)}else if(d===3)for(let e=0;e<c.int(1,3);e++)p5(f,p,m(c.range(2.4,Math.min(8,t.far-1))),h,c.range(-2.5,2.5),c.chance(.5)?Math.PI/2:-Math.PI/2,c,!0);else if(d===4)f.tube(p.at(m(4.6),h,0),p.at(m(4.6),3.3,0),.05,.045,{c:[.06,.06,.065],rough:.4},8),f.tube(p.at(m(4.6),3.3,0),p.at(m(4.6),3.62,0),.17,.2,{c:[1,.82,.56],emis:.5},12,!0),f.tube(p.at(m(4.6),3.62,0),p.at(m(4.6),3.68,0),.24,.22,o8,12,!0),i.push({p:p.at(m(4.6),3.46,0),c:[2.6,2,1.25],r:.34},{p:p.at(m(4.6),2.6,0),c:[.05,.038,.024],r:3});else{f.box(p.at(m(8.2),1.55,0),[.08,1.4,2.8],p.r,p.u,p.f,{c:[.3,.31,.32],layer:`tile`,rough:.4}),f.box(p.at(m(7),3,0),[1.5,.08,3.1],p.r,p.u,p.f,{c:[.22,.23,.24],rough:.4,metal:.4}),f.box(p.at(m(7),2.9,0),[.06,.015,2.6],p.r,p.u,p.f,{c:[1,.97,.9],emis:.55});for(let e of[-2.8,2.8])f.box(p.at(m(5.7),1.5,e),[.06,1.45,.06],p.r,p.u,p.f,n8);f.box(p.at(m(7),.75,2.8),[1.3,.6,.05],p.r,p.u,p.f,{c:[.3,.31,.32],layer:`tile`,rough:.4}),f.box(p.at(m(5.6),2.62,0),[.05,.24,1.9],p.r,p.u,p.f,{c:[.04,.17,.5],emis:.15}),f.box(p.at(m(5.54),2.62,-1.2),[.012,.16,.16],p.r,p.u,p.f,{c:[1,1,1],emis:.2}),i.push({p:p.at(m(7),1.6,0),c:[.08,.075,.065],r:2.8})}}}return{meshes:o,dispose:()=>s.forEach(e=>e.dispose())}}(n,t.light,e,m,i),function(e,t){let{track:n}=e,r=n.length,i=0;for(;i<r;){let r=n.kappaAt(i);if(Math.abs(r)<1/118||e.tunnelAt(i,2)===void 0&&Math.abs(r)<1/105){i+=4;continue}let a=r>0?-1:1,o=e.wallAt(i,a);if(o===`open`){i+=6;continue}let s=o===`beam`||o===`guard`,c=t(i),l=c.frame(n,i),u=!!e.tunnelAt(i);c.interior=+!!u;let d=a*(l.p.half+(u?.12:.2)),f=u?1.55:o===`parapet`||o===`rail`?1.78:s?1.42:1.62,p=a*.62,m=Math.cos(p),h=Math.sin(p),g=[l.r[0]*m+l.f[0]*h,l.r[1]*m+l.f[1]*h,l.r[2]*m+l.f[2]*h],_=[l.f[0]*m-l.r[0]*h,l.f[1]*m-l.r[1]*h,l.f[2]*m-l.r[2]*h],v=l.at(d-a*(u?.32:.05),f,0),y=(e,t,n)=>[v[0]+g[0]*e+l.u[0]*t+_[0]*n,v[1]+g[1]*e+l.u[1]*t+_[1]*n,v[2]+g[2]*e+l.u[2]*t+_[2]*n];c.box(v,[.34,.27,.025],g,l.u,_,o8),u||c.tube(l.at(a*(l.p.half+.24),s?.05:.98,0),l.at(a*(l.p.half+.24),f-.2,0),.03,.03,n8,6);let b=r>0?1:-1,x={c:[1,.3,.03],emis:.34,rough:.3,blink:3,retro:.8};for(let[e,t,n,r]of[[-.2,0,-.12,.1],[0,.2,.1,-.12]]){let i=[y((n-.13)*b,e,-.03),y((n+.13)*b,e,-.03),y((r+.13)*b,t,-.03),y((r-.13)*b,t,-.03)];c.quad(b>0?i:[i[1],i[0],i[3],i[2]],x)}i+=u?7:6}}(n,e),function(e,t,n){let{track:r}=e;for(let i of e.bridges){let{from:e,len:a}=i.span,o=t=>m0(e+t,r.length),s=[a*.24,a*.76],c=J(a*.085,24,52),l={c:[.62,.64,.66],rough:.45,layer:`paint`,emis:.045},u={c:[.5,.52,.54],rough:.5,emis:.03};for(let e of s){let i=t(o(e)),a=i.frame(r,o(e)),s=a.upright(),u=a.p.half+1.5,d=-a.p.y-1;for(let e of[-1,1]){for(let t=0;t<8;t++){let n=d+(c-d)*t/8,r=d+(c-d)*(t+1)/8,a=t=>e*(u+1.2*(1-(t-d)/(c-d))),o=(n+r)/2,f={...l,emis:.1*Math.exp(-Math.max(0,o)/(c*.6))+.03};i.box(s.at(a(o),o,0),[.85,(r-n)/2+.02,1.35],s.r,s.u,s.f,f)}n.push({p:s.at(e*u,c+1.5,0),c:[3.4,.12,.05],r:1.2,blink:1}),n.push({p:s.at(e*(u+1.5),2,-2),c:[2.4,2.6,3],r:.7})}for(let e of[c-2,c*.62,-2.6])i.box(s.at(0,e,0),[u,1,.95],s.r,s.u,s.f,l);for(let e of[-1,1]){let t=(c-2+c*.62)/2,n=(c-2-c*.62)/2;i.tube(s.at(-u*e,t-n,0),s.at(u*e,t+n,0),.4,.4,l,6)}}let d=e=>{let[t,n]=s;if(e<t){let n=e/t;return 1.2+(c-1.2)*n**1.35}if(e>n){let t=(a-e)/(a-n);return 1.2+(c-1.2)*t**1.35}let r=(e-t)/(n-t)*2-1;return 2.6+(c-2.6)*r*r},f=Math.floor(a/9);for(let e=0;e<=f;e++){let i=e/f*a,s=(e+1)/f*a,c=t(o(i)),l=c.frame(r,o(i));for(let t of[-1,1]){let a=t*(l.p.half+1.35),p=d(i);if(e<f){let e=c.frame(r,o(s));c.curS=o(i),c.tube(l.at(a,p,0),e.at(t*(e.p.half+1.35),d(s),0),.27,.27,u,7),c.frame(r,o(i))}p>2.2&&c.tube(l.at(a,.2,0),l.at(a,p,0),.05,.05,u,4);let m=e%2?[1.4,2.2,3.4]:[2.9,3,3.2];n.push({p:l.at(a,p+.34,0),c:[m[0]*2.2,m[1]*2.2,m[2]*2.2],r:.17})}}for(let e=0;e<a-8;e+=8){let n=t(o(e)),i=n.frame(r,o(e)),a=n.frame(r,o(e+8));n.curS=o(e);for(let t of[-1,1]){let r=t*(i.p.half+.9);n.tube(i.at(r,-1,0),a.at(r,-1,0),.2,.2,l,5),n.tube(i.at(r,-5,0),a.at(r,-5,0),.2,.2,l,5),n.tube(i.at(r,e/8%2?-1:-5,0),a.at(r,e/8%2?-5:-1,0),.14,.14,l,5)}}}}(n,e,i)}),g=a4(t.light,n.crossings.map(e=>e.s));this.addAll(h.road,g,0);let _=s4(t.light);this.addAll(h.solid,_,1);for(let e of[...f.meshes,...p.meshes])this.scene.add(e);this.disposables.push(f,p);for(let e of r){let r=px(e,n,a);this.addAll(r.road,g,0),this.addAll(r.solid.map(e=>e.build()),_,1);let i=bx(e,t.light);this.addAll([i.solid.build()],_,1);for(let e of i.meshes)this.scene.add(e);this.disposables.push(i)}for(let r of e.rails){let e=new n5(r,n,t.light,d,i);this.rails.push(e),this.disposables.push(e),this.scene.add(e.group),this.addAll(e.solid.map(e=>e.build()),_,1),this.addAll([e.glass.build()],c4(t.light),20)}if(n.trees.length){let e=function(e,t,n,r,i){let{track:a}=e,o=new _0(e.course.seed*29+3),s=y0(),c=[...e.lamps.map((e,t)=>({pos:e.pos,id:t})),...i],l=(e,t,n)=>{let r=2025,i=-1;for(let n of c){let a=(n.pos[0]-e)**2+(n.pos[2]-t)**2;a<r&&(r=a,i=n.id)}return i>=1?-i:n},u=new Map;for(let t of e.trees){let n=t.side===`right`?1:-1,i=t.spacing??9,c=t.kind??`zelkova`;for(let d=0;d<(t.rows??1);d++)for(let f=i*(.5+.4*d);f<t.span.len;f+=i){let i=m0(t.span.from+f+(d?o.range(-2.5,2.5):0),a.length);if(e.crossings.some(e=>Math.abs(e.s-i)<7))continue;a.sample(i,s);let p=n*(s.half+t.offset+d*6.8+(d?o.range(-1.6,1.6):0)),m=Math.hypot(s.rx,s.rz),h=s.x+s.rx/m*p,g=s.z+s.rz/m*p;if(!r(h,g,.4)||e.lamps.some(e=>e.type===0&&Math.hypot(e.pos[0]-h,e.pos[2]-g)<2.2))continue;let _=s.y>2.2?0:s.y+.02,v=o.range(.86,1.14)*(d?1.08:1),y=`${c}|${o.int(0,2)}|${d?`far`:`near`}|${Math.floor(i/260)}`;u.has(y)||u.set(y,[]),u.get(y).push({m:new G().makeRotationY(o.next()*6.283).scale(new U(v,v*o.range(.94,1.08),v)).setPosition(h,_,g),s:l(h,g,i),f:[s.tx,s.ty,s.tz],c:o.range(.82,1.1)})}}let d=[];for(let t of e.verges){if(t.style!==`hedge`)continue;let e=t.side===`right`?1:-1,r=t.far-t.near,i=Math.max(1,Math.round((r-.5)/1.15));for(let c=.7;c<t.span.len;c+=1.25/n)for(let n=0;n<i;n++){let l=m0(t.span.from+c+o.range(-.3,.3),a.length);a.sample(l,s);let u=e*(s.half+t.near+.25+(n+.5)/i*(r-.5)+o.range(-.15,.15)),f=o.range(.85,1.15)*(r>2.5&&n>0&&n<i-1?1.15:1);d.push({m:new G().makeRotationY(o.next()*6.283).scale(new U(f,f*o.range(.85,1.1),f)).setPosition(s.x+s.rx*u,s.y+s.ry*u+.1,s.z+s.rz*u),s:l,f:[s.tx,s.ty,s.tz],c:o.range(.75,1.1)})}}for(let e of d){let t=`shrub|0|near|${Math.floor(e.s/260)}`;u.has(t)||u.set(t,[]),u.get(t).push(e)}let f=[],p=[],m=new Map,h=new Map,g=null;for(let[e,r]of u){let[i,a,o]=e.split(`|`),s=Number(a),c=o===`far`;if(!m.has(i)){let e=o7(i),n=s4(t,{instanced:!0,map:e,leaf:!0});m.set(i,n),p.push(e,n)}g||(g=s4(t,{instanced:!0}),p.push(g));let l=`${i}|${a}|${o}`;h.has(l)||h.set(l,i===`shrub`?{leaf:s7(),wood:null}:c7(i,s+(i===`ginkgo`?10:0),Math.round((c?62:120)*n),c));let u=h.get(l),d=new Float32Array(r.length*4),_=new Float32Array(r.length),v=new Float32Array(r.length*3);r.forEach((e,t)=>{d.set([Math.sqrt(e.c),Math.sqrt(e.c),Math.sqrt(e.c*.96),1],t*4),_[t]=e.s,v.set(e.f,t*3)});for(let[e,t,n]of[[u.leaf,m.get(i),3],[u.wood,g,2]]){if(!e)continue;let i=new vo;for(let[t,n]of Object.entries(e.attributes))i.setAttribute(t,n);i.setIndex(e.index),i.setAttribute(`iCol`,new hc(d,4)),i.setAttribute(`iS`,new hc(_,1)),i.setAttribute(`iFwd`,new hc(v,3));let a=new Cc(i,t,r.length);r.forEach((e,t)=>a.setMatrixAt(t,e.m)),a.instanceMatrix.needsUpdate=!0,a.computeBoundingSphere(),a.boundingSphere.radius+=6,a.renderOrder=n,a.layers.enable(1),f.push(a),p.push(i,a)}}return{meshes:f,dispose:()=>p.forEach(e=>e.dispose())}}(n,t.light,.55+.45*t.cityDensity,d,r.flatMap(e=>e.lamps.map((t,n)=>({pos:t.pos,id:e.lampStart+n}))));for(let t of e.meshes)this.scene.add(t);this.disposables.push(e)}let v=l7??=function(){let e=2048,t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`);n.fillStyle=`#000`,n.fillRect(0,0,e,e);let r=[],i=0,a=0,o=0,s=_4.map((e,t)=>({d:e,i:t})).sort((e,t)=>e.d.k===t.d.k?0:e.d.k===`h`?-1:1);for(let{d:t,i:c}of s){let s=t.k===`h`?196:432,l=Math.round(s*t.a);i+l+8>e&&(i=0,a+=o+8,o=0),x4(n,t,i,a,l,s);let u=new K(t.c??t.fg);r.push({id:c,kind:t.k,aspect:t.a,uv:[(i+1)/e,1-(a+s-1)/e,(i+l-1)/e,1-(a+1)/e],color:[u.r,u.g,u.b]}),i+=l+8,o=Math.max(o,s)}let c=new Tl(t);return c.colorSpace=pt,c.anisotropy=8,c.generateMipmaps=!0,c.minFilter=l,{texture:c,arts:r}}(),y=function(e,t,n,r){let{track:i,course:a}=e,o=new _0(a.seed*101+17),s=i.length,c=Math.ceil(s/120),l=Array.from({length:c+16},()=>new Sb),u=Array.from({length:c},()=>new Sb),d=new T8,f=[],p=new Map,m=(e,t)=>`${Math.floor(e/24)},${Math.floor(t/24)}`,h=(e,t)=>{for(let n=0;n<e.n;n+=4){if(t(n*e.ds))continue;let r={x:e.px[n],z:e.pz[n],r:e.half[n],y:e.py[n]},i=m(r.x,r.z);p.has(i)||p.set(i,[]),p.get(i).push(r)}};h(i,t=>!!e.tunnelAt(t)&&e.heightAt(t)<-3);for(let e of t)h(e,()=>!1);let g=a.landmarks.filter(e=>e.type!==`gate-tower`&&e.type!==`station`).map(e=>({x:e.x,z:e.z,r:(e.size??40)*.6})),_=(e,t)=>{let n=Math.hypot(e.hw,e.hd)+12;for(let r=Math.floor((e.x-n)/24);r<=Math.floor((e.x+n)/24);r++)for(let i=Math.floor((e.z-n)/24);i<=Math.floor((e.z+n)/24);i++)for(let n of p.get(`${r},${i}`)??[]){let r=n.x-e.x,i=n.z-e.z,a=Math.abs(r*e.c+i*e.s),o=Math.abs(-r*e.s+i*e.c),s=n.r+t;if(a<e.hw+s&&o<e.hd+s)return!0}for(let t of g)if(Math.hypot(t.x-e.x,t.z-e.z)<t.r+Math.max(e.hw,e.hd))return!0;return!1},v=new Map,y=(e,t)=>{let n=Math.floor(e.x/60),r=Math.floor(e.z/60);for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++)for(let o of v.get(`${n+i},${r+a}`)??[])if(E8(e,o,t))return!0;return!1},b=e=>{let t=((e,t)=>`${Math.floor(e/60)},${Math.floor(t/60)}`)(e.x,e.z);v.has(t)||v.set(t,[]),v.get(t).push(e)};for(let e of r.taken??[])b(e);let x=(t,n)=>{for(let r of e.cities){let e=r.side??`both`;if((e===`both`||(e===`left`?n<0:n>0))&&w0(i,r.span,t))return{style:r.style??a.city.style,density:r.density??a.city.density}}return{style:a.city.style,density:a.city.density}},S=y0(),[C,w]=a.city.heights;for(let t of[{gap:0,w:[11,26],d:[12,24],h:[0,.62],near:!0,step:1},{gap:34,w:[16,34],d:[16,30],h:[.25,1],near:!1,step:1.35},{gap:78,w:[20,42],d:[20,38],h:[.35,1.25],near:!1,step:1.7}])for(let n of[-1,1]){let d=o.range(0,10);for(;d<s;){let f=o.range(t.w[0],t.w[1]),p=o.range(t.d[0],t.d[1]),m=d+f/2;d+=f*t.step+(t.near?o.chance(.18)?o.range(5,14):o.range(.6,2.6):o.range(3,18));let h=x(m,n);if(h.style===`none`||!o.chance(h.density*r.density+.02))continue;if(e.tunnelAt(m)&&e.heightAt(m)<-2&&e.tunnelWeight(m,1)>.99){let t=e.tunnelAt(m),n=m0(m-t.span.from,s),r=t.span.len-n;if(Math.min(n,r)>110)continue}i.sample(m,S);let g=n*(S.half+a.city.near+t.gap+p/2+o.range(0,t.near?3:14)),v=Math.hypot(S.rx,S.rz),T=S.x+S.rx/v*g,E=S.z+S.rz/v*g,D=Math.atan2(S.tz,S.tx)+(t.near?0:o.range(-.12,.12)),O={x:T,z:E,hw:f/2,hd:p/2,c:Math.cos(D),s:Math.sin(D)};if(_(O,3.2)||y(O,.5))continue;b(O);let k=S8(o,t.h[0],t.h[1]),A=C+(w-C)*k;t.near&&(A=Math.max(A,J(S.y,0,20)*o.range(.7,1.7)+4)),N(O,A,h.style,m,n,t.near,l[J(Math.floor(m/120),0,c-1)],u[J(Math.floor(m/120),0,c-1)],S.y)}}let T=1/0,E=-1/0,D=1/0,O=-1/0;for(let e=0;e<i.n;e+=8)T=Math.min(T,i.px[e]),E=Math.max(E,i.px[e]),D=Math.min(D,i.pz[e]),O=Math.max(O,i.pz[e]);let k=(T+E)/2,A=(D+O)/2,j=r.radius,ee=Array.from({length:6},()=>({x:k+o.range(-j,j)*.85,z:A+o.range(-j,j)*.85,r:o.range(150,340),h:o.range(60,190)})),M=a.city.style;if(M!==`none`){let e=Math.max(E-T,O-D)/2+j;for(let t=-Math.ceil(e/62);t<=e/62;t++)for(let n=-Math.ceil(e/62);n<=e/62;n++){let e=k+(t+o.range(-.3,.3))*62,i=A+(n+o.range(-.3,.3))*62;if(Math.hypot(Math.max(T-e,0,e-E),Math.max(D-i,0,i-O))>j||a.sky.water&&C8(e,i,a)||!o.chance((M===`port`?.4:.78)*r.density))continue;let s=0;for(let t of ee)s=Math.max(s,t.h*Math.exp(-((e-t.x)**2+(i-t.z)**2)/(2*t.r*t.r)));let u=(M===`port`?9:C)+o.next()**2.2*w*.55+s*o.range(.35,1.1),d=o.range(18,40),f=o.range(18,40),p=Math.round(o.range(0,3))*.35+o.range(-.08,.08),m={x:e,z:i,hw:d/2,hd:f/2,c:Math.cos(p),s:Math.sin(p)};if(_(m,9)||y(m,2))continue;b(m);let h=Math.floor((Math.atan2(i-A,e-k)/(Math.PI*2)+1)*16)%16;N(m,u,M===`port`?o.chance(.6)?`port`:`office`:M,-1,1,!1,l[c+h],null,0)}}if(a.sky.water&&M!==`none`){for(let e=k-2300;e<k+2300;e+=o.range(24,60))for(let t=0;t<3;t++){if(!o.chance(.72))continue;let n=1275+t*95+o.range(0,60),r=0;for(let t of[-900,150,1250])r=Math.max(r,120*Math.exp(-(((e-k-t)/260)**2)));let i=14+o.next()**2*60+r*o.range(.4,1.15),a=o.range(20,46),s=o.range(18,30),u={x:e+o.range(-10,10),z:n,hw:a/2,hd:s/2,c:1,s:0};if(y(u,1))continue;b(u);let d=Math.floor((Math.atan2(n-A,e-k)/(Math.PI*2)+1)*16)%16;N(u,i,i>60?`office`:o.chance(.3)?`residential`:`office`,-1,1,!1,l[c+d],null,0)}for(let e=k-2300;e<k+2300;e+=46)f.push({p:[e,8,1258],c:e%92<46?[5.5,3.8,2]:[4.6,4.8,5],r:.6})}function N(e,t,r,i,s,c,l,u,p){let m=o.pick(x8).map(e=>e*o.range(.75,1.15)),h,g,_,v,y,b,x=o.next();switch(r===`port`?(h=x<.75?db.warehouse:db.punched)===db.warehouse&&(t=Math.min(t,o.range(8,17))):h=r===`residential`?x<.5?db.corridor:x<.85?db.balcony:db.punched:t>75?x<.8?db.tower:db.office:r===`downtown`?x<.42?db.punched:x<.74?db.office:x<.9?db.corridor:db.balcony:x<.52?db.office:x<.78?db.punched:x<.92?db.corridor:db.balcony,h){case db.office:g=o.range(3.6,4.1),_=o.range(2.6,3.6),v=o.next()**1.6*.55+.05,y=o.chance(.75)?o.range(0,.3):o.range(.4,.7),b=o.range(.28,.6);break;case db.tower:g=o.range(3.8,4.2),_=o.range(3,4.4),v=o.next()**1.2*.45+.08,y=o.range(.05,.45),b=o.range(.25,.5);break;case db.punched:g=o.range(3.2,3.7),_=o.range(2.3,3.6),v=o.range(.05,.38),y=o.range(.15,.75),b=o.range(.22,.5);break;case db.corridor:g=2.9,_=o.range(6,7.2),v=o.range(.1,.4),y=o.range(.3,.8),b=o.range(.25,.42);break;case db.balcony:g=2.95,_=o.range(5.4,6.8),v=o.range(.12,.45),y=o.range(.4,.9),b=o.range(.18,.36);break;default:g=4,_=6,v=.3,y=.5,b=.3}let S=Math.max(2,Math.round(t/g));t=S*g;let C=[e.c,0,e.s],w=[-e.s,0,e.c],T=[o.next(),o.next()],E=(t,n,r,a,o=0,s=0)=>{let c=(t,n,r)=>[e.x+C[0]*(t+o)+w[0]*(r+s),n,e.z+C[2]*(t+o)+w[2]*(r+s)];[[c(t,r,-n),c(-t,r,-n),[-w[0],0,-w[2]],t*2],[c(-t,r,n),c(t,r,n),[w[0],0,w[2]],t*2],[c(-t,r,-n),c(-t,r,n),[-C[0],0,-C[2]],n*2],[c(t,r,n),c(t,r,-n),[C[0],0,C[2]],n*2]].forEach(([e,t,n,o],s)=>{let c=h;(h===db.corridor||h===db.balcony)&&s>=2&&(c=db.punched),h===db.corridor&&s===1&&(c=db.balcony);let u=c!==h&&s>=2?v*.25:v;{let d=l,f=a,p=r,v=c,x=g,S=c===db.punched&&c!==h?4.5:_,C=y,w=b,E=m,D=T,O=i;{let r=Math.round(x/8*255)/255*8,i=Math.round(S/8*255)/255*8,a=Math.max(1,Math.round(o/i)),c=Math.round(p/x),l=Math.round(f/x),m=[(D[0]+s*.217)%1,D[1]],h=a*i,g=c*r,_=l*r,y=d.count;w8(d,e,n,0,g,v,u,C,w,E,m,r,i,p<1?.6:1,O),w8(d,t,n,h,g,v,u,C,w,E,m,r,i,p<1?.6:1,O),w8(d,[t[0],f,t[2]],n,h,_,v,u,C,w,E,m,r,i,1,O),w8(d,[e[0],f,e[2]],n,0,_,v,u,C,w,E,m,r,i,1,O),d.quadIdx(y,y+1,y+2,y+3)}}});let u=l.count;for(let e of[c(-t,a,n),c(t,a,n),c(t,a,-n),c(-t,a,-n)])w8(l,e,[0,1,0],e[0],e[2],db.roof,0,0,0,m,T,4,4,1,i);l.quadIdx(u,u+1,u+2,u+3)};if(t>60&&o.chance(.55)){let n=Math.round(S*o.range(.2,.5))*g;E(e.hw,e.hd,0,n),E(e.hw*o.range(.6,.85),e.hd*o.range(.6,.85),n,t)}else E(e.hw,e.hd,0,t);if(t>58){for(let[n,r]of[[1,1],[-1,-1]])f.push({p:[e.x+C[0]*e.hw*.7*n+w[0]*e.hd*.7*r,t+2.5,e.z+C[2]*e.hw*.7*n+w[2]*e.hd*.7*r],c:[2.6,.1,.05],r:.9,blink:1});t>120&&f.push({p:[e.x+C[0]*e.hw,t*.55,e.z+C[2]*e.hw],c:[2.2,.08,.04],r:.8,blink:1})}if(!u)return;u.curS=i,u.interior=0,u.curF=[Math.cos(Math.atan2(C[2],C[0])),0,Math.sin(Math.atan2(C[2],C[0]))];let D=(t,n,r)=>[e.x+C[0]*t+w[0]*r,n,e.z+C[2]*t+w[2]*r],O=(e,t,n,r,i,a,o)=>u.box(D(e,t,n),[r,i,a],C,[0,1,0],[-w[0],0,-w[2]],o),k={c:m,layer:`concrete`,rough:.85,bump:.4};if((c||t<45)&&h!==db.warehouse){for(let n of[-1,1])O(0,t+.5,n*(e.hd-.12),e.hw,.5,.12,k),O(n*(e.hw-.12),t+.5,0,.12,.5,e.hd,k);if(O(o.range(-.4,.4)*e.hw,t+1.6,o.range(-.3,.3)*e.hd,o.range(1.6,3),1.6,o.range(1.6,3),k),o.chance(.5)){let n=D(o.range(-.6,.6)*e.hw,t+1.2,o.range(-.6,.6)*e.hd);u.tube(n,[n[0],n[1]+2.4,n[2]],1.2,1.2,{c:[.45,.46,.44],rough:.5,layer:`paint`},12,!0)}let n=o.int(2,6);for(let r=0;r<n;r++)O(o.range(-.8,.8)*e.hw,t+.9,o.range(-.8,.8)*e.hd,.55,.9,.4,{c:[.4,.41,.39],rough:.55,layer:`paint`});if(o.chance(.4)){let n=D(o.range(-.5,.5)*e.hw,t,o.range(-.5,.5)*e.hd);u.tube(n,[n[0],n[1]+o.range(5,12),n[2]],.09,.03,n8,6)}}let A=-s,j=A*e.hd,ee=[w[0]*A,0,w[2]*A];if(c&&h!==db.warehouse&&n.length){let i=a.city.neon*(r===`downtown`?1.25:.7),s=n.filter(e=>e.kind===`v`),c=n.filter(e=>e.kind===`h`);if(o.chance(i*.8)){let n=o.int(1,2);for(let r=0;r<n;r++){let n=o.pick(s),i=o.range(5,9),a=i*n.aspect,c=J(p+o.range(1,8),i/2+3,Math.max(i/2+3,t-i/2-.5)),l=(o.chance(.5)?-1:1)*(e.hw-.4-r*3),u=D(l,c,j+A*(a/2+.25)),m=o.range(.9,1.7);d.add(u,ee,[0,1,0],a/2*A,i/2,n,m,C),O(l,c,j+A*(a/2+.25),.14,i/2+.06,a/2+.06,o8);for(let e of[-.35,.35])O(l,c+i*e,j+A*.13,.05,.05,.2,n8);f.push({p:D(l,c,j+A*(a+.5)),c:n.color.map(e=>e*.05*m),r:i*1.2})}}if(t>p+2&&t<p+34&&o.chance(i*.62)){let n=o.pick(c),r=Math.min(e.hw*1.8,o.range(9,17)),i=Math.min(5,r/n.aspect);r=i*n.aspect;let a=t+1.6+i/2,s=o.range(1,2),l=D(0,a,j-A*.8);d.add(l,C,[0,1,0],r/2*-A,i/2,n,s,ee,!0),O(0,a,j-+A,r/2+.12,i/2+.12,.12,o8);for(let e=-2;e<=2;e++){O(e/2*(r/2-.3),t+(i+1.6)/2,j-A*1.3,.06,(i+1.6)/2,.06,n8);let n=D(e/2*(r/2-.3),t+i+1,j-A*1.3),a=D(e/2*(r/2-.3),t,j-A*3.6);u.tube(n,a,.05,.05,n8,5)}}}if(h===db.warehouse&&c)for(let n=-1;n<=1;n++)f.push({p:D(n*e.hw*.7,Math.min(t,7.2),j+A*.5),c:[2.4,1.8,1.1],r:.6})}return{facade:l.map(e=>e.build()),detail:u.map(e=>e.build()),neon:d.build(),glows:f}}(n,r.map(e=>e.track),v.arts,{density:t.cityDensity,radius:t.cityRadius,taken:function(e){let t=[];for(let n of e){let e=Math.cos(n.rot??0),r=Math.sin(n.rot??0);if(n.type===`gate-tower`&&t.push({x:n.x,z:n.z,hw:32,hd:32,c:e,s:r}),n.type===`station`){let i=(n.size??250)/2,a=Math.ceil(i/20);for(let o=0;o<a;o++){let s=-i+(o+.5)*2*i/a;t.push({x:n.x+e*s-r*3,z:n.z+r*s+e*3,hw:i/a+2,hd:29,c:e,s:r})}}}return t}(e.landmarks)}),b=function(e){return new fu({name:`facade`,glslVersion:yt,defines:{...t4({nla:1,nlb:2,heads:1}),ROOMS:+(e.nlb>5)},uniforms:i4(),vertexShader:`
      in vec4 aCol;in vec4 aMat;in vec4 aFx;in float aS;in vec3 aFwd;
      out vec3 vP;out vec3 vN;out vec3 vF;out vec2 vUv2;out vec4 vCol;out float vLamp;flat out vec4 vA;flat out vec4 vB;
      ${E2}
      void main(){vP=position;vN=normal;vF=aFwd;vUv2=uv;vCol=aCol;vA=aMat;vB=aFx;vLamp=aS<-.5?-1000.:lampIndexOf(aS);
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`
      precision highp float;precision highp sampler2DArray;
      in vec3 vP;in vec3 vN;in vec3 vF;in vec2 vUv2;in vec4 vCol;in float vLamp;flat in vec4 vA;flat in vec4 vB;
      out vec4 outColor;uniform sampler2DArray uDetail;uniform float uTime;
      ${w2}${T2}${n4}
      // 端をぼかした区間 [a,b]
      float band(float x,float a,float b,float w){return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}
      vec3 warmth(float k){return mix(vec3(.82,.93,1.),mix(vec3(1.,.86,.64),vec3(1.,.66,.34),sat(k*2.-1.)),sat(k*2.));}
      void main(){
        vec3 V=normalize(cameraPosition-vP),N=normalize(vN);
        float dist=length(cameraPosition-vP);
        float style=floor(vA.x*255.+.5),lit=vA.y,warm=vA.z,bright=vA.w*4.;
        float seed=floor(vB.x*255.+.5)+floor(vB.y*255.+.5)*256.;
        float fh=vB.z*8.,bw=vB.w*8.;
        vec3 wall=vCol.rgb*vCol.rgb;float ao=vCol.a;
        vec3 emit=vec3(0.);float glass=0.;float rough=.8;
        vec2 uv=vUv2;
        vec4 tx=texture(uDetail,vec3(uv*.18,style>3.5&&style<4.5?6.:0.));
        float big=texture(uDetail,vec3(uv*.031+hash11(seed)*7.,0.)).a;
        wall=mix(vec3(dot(wall,vec3(.30,.55,.15))),wall,.62);
        wall*=(.45+1.1*tx.a)*(.55+.9*big);
        if(style>4.5&&style<5.5){wall=vec3(.05)*(.6+.8*tx.a);}
        else if(style>3.5&&style<4.5){
          // 倉庫: 壁面照明と小さな高窓
          float y=uv.y;vec2 c=vec2(uv.x/9.,0.);float cx=floor(c.x),fx=(fract(c.x)-.5)*9.;
          float on=step(.45,hash21(vec2(cx,seed)));
          float dy=(fh*8.*.0+7.2)-y;
          emit+=wall*warmth(.55)*on*5.*exp(-abs(fx)*.55)*step(0.,dy)*exp(-dy*.34)*smoothstep(-.1,.5,dy);
          emit+=vec3(1.,.9,.75)*on*4.*exp(-(fx*fx*22.+sq(y-7.2)*40.));
        }else{
          vec2 g=vec2(uv.x/bw,uv.y/fh);vec2 id=floor(g),f=fract(g);vec2 fw=fwidth(g);
          float lod=max(fw.x,fw.y);
          float aa=max(fw.y,.004),ax=max(fw.x,.004);
          float r1=hash21(id+seed*.37),r2=hash21(id*1.7+seed*.11+5.),r3=hash21(id*2.3+seed*.19+9.);
          float fl=hash21(vec2(id.y,seed*.73)),zone=hash21(vec2(floor(id.x/3.+fl*3.),id.y+seed*1.3));
          float isGround=step(id.y,.5);
          vec4 w; // x0,x1,y0,y1
          float isLit;float curtain=0.;
          if(style<.5){ // 横連窓のオフィス
            w=vec4(.03,.97,.28,.88);
            isLit=step(1.-lit*1.5,fl)*step(.22,zone)+step(1.-lit*.35,zone)*step(.25,r1);
            curtain=step(.62,r2)*(.25+.75*r3);
          }else if(style<1.5){ // ポツ窓
            w=vec4(.17,.83,.27,.80);
            isLit=step(1.-lit*.8,r1);curtain=step(.35,r2)*(.45+.55*r3);
          }else if(style<2.5){ // 外廊下のマンション
            w=vec4(.62,.86,.30,.62);isLit=step(1.-lit*.35,r1);curtain=1.;
          }else if(style<3.5){ // ベランダ側
            w=vec4(.10,.90,.10,.76);isLit=step(1.-lit*.55,r1);curtain=step(.12,r2);
          }else{ // 超高層
            w=vec4(.05,.95,.18,.95);
            isLit=step(1.-lit*1.3,fl)*step(.3,zone)+step(1.-lit*.25,zone)*step(.3,r1);curtain=step(.75,r2)*r3;
          }
          isLit=min(isLit,1.);
          float mx=band(f.x,w.x,w.y,ax*.7),my=band(f.y,w.z,w.w,aa*.7);
          float win=mix(mx*my,(w.y-w.x)*(w.w-w.z),sat(lod*1.6-.5));
          // 方立
          if(style<.5||style>5.5){float mu=abs(fract(f.x*2.)-.5);win*=mix(1.-smoothstep(.47-ax,.485,mu),.95,sat(ax*8.));}
          vec3 T=normalize(cross(vec3(0,1,0),N));
          vec3 rd=vec3(dot(-V,T),-V.y,max(dot(-V,-N),.02));
          vec3 tint=warmth(clamp(warm+(r3-.5)*.35,0.,1.));
          float lv=bright*(.55+.9*r2);
          vec3 room=vec3(0.);
          #if ROOMS
          if(lod<.35){
            // 部屋: 幅は3スパン、奥行6m
            float span=style<.5||style>5.5?3.:1.;
            float ox=style<.5||style>5.5?floor(id.x/3.+fl*3.)*3.-fl*9.:id.x;
            vec3 ro=vec3((g.x-ox)*bw,(f.y)*fh,0.);vec3 sz=vec3(span*bw,fh*.93,style<.5?7.5:4.);
            ro.x=clamp(ro.x,.01,sz.x-.01);
            rd.xy=vec2(abs(rd.x)<1e-3?1e-3:rd.x,abs(rd.y)<1e-3?1e-3:rd.y);vec3 inv=1./rd;
            vec3 far=(mix(vec3(0.),sz,step(0.,rd))-ro)*inv;
            float tz=far.z,t=max(min(min(far.x,far.y),tz),0.);vec3 h=ro+rd*t;
            if(t==far.y&&rd.y>0.){ // 天井と照明器具
              vec2 cg=vec2(h.x/1.8,h.z/2.4);vec2 cf=abs(fract(cg)-.5);
              float lamp=style<.5||style>5.5?smoothstep(.16,.10,cf.x)*smoothstep(.44,.38,cf.y):smoothstep(.30,.1,length((h.xz-sz.xz*.5)/vec2(1.2)));
              room=tint*(.42+lamp*3.6);
            }else if(t==far.y){room=tint*vec3(.20,.18,.16)*(.7+.6*hash21(floor(h.xz*1.3)+seed));}
            else{
              vec2 q=t==tz?vec2(h.x,h.y):vec2(h.z+3.7,h.y);
              float yy=h.y/sz.y;
              room=tint*(.30+.32*yy);
              // 棚・机・人影のような塊
              float bx=hash21(vec2(floor(q.x*1.1),seed+id.y*3.));float hgt=.18+.5*bx*bx;
              if(yy<hgt)room*=.28+.45*hash21(floor(q*vec2(2.6,3.1))+seed);
              room*=t==tz?1.:.8;
            }
            room*=mix(1.,.72,h.z/sz.z);
          }else
          #endif
          room=tint*(.52+.35*f.y);
          // カーテン・ブラインド
          float cy=1.-(f.y-w.z)/max(.01,w.w-w.z);
          float cov=curtain>.98?1.:smoothstep(-.01,.01,curtain-cy);
          vec3 cc=mix(tint,mix(vec3(1.,.62,.34),vec3(.70,.82,.62),step(.72,r1)),style>.5&&style<5.5?.45*r3:.0);
          float fold=style<.5||style>5.5?.90+.10*step(.5,fract(f.y*fh*14.)):.80+.20*sin(f.x*bw*19.+r1*30.);
          vec3 cur=cc*(.42+.22*f.y)*mix(fold,.92,sat(lod*4.));
          room=mix(room,cur,cov);
          vec3 inner=room*lv*isLit;
          // 消えている窓にもかすかな残光
          inner+=vec3(.010,.012,.016)*(1.-isLit)*(.4+r1);
          emit+=inner*win;
          glass=win;
          // 柱型は通しで明るく、腰壁は一段奥まって暗く見せる。窓の上端には庇の影
          float near=1.-sat(lod*3.);
          wall*=1.-.24*mx*(1.-my)*near;
          wall*=1.-.45*mx*band(f.y,w.z-.055,w.z,aa*.7)*near;
          if(style<.5||style>5.5){float sp=1.-my;wall*=mix(1.,.72,sp);rough=.45;}
          if(style>1.5&&style<2.5){
            // 外廊下: 各戸の前の灯りと腰壁
            float x=(f.x-.30)*bw,y=(f.y-.80)*fh;
            float on=step(.06,r3);
            float back=step(.36,f.y);
            float lampE=exp(-(x*x*.55+y*y*.9))*1.15+exp(-(x*x+y*y)*60.)*9.;
            vec3 lc=mix(vec3(1.,.95,.86),vec3(1.,.74,.45),step(.55,hash11(seed*.013)));
            emit+=mix(wall*.9+.02,vec3(1.),exp(-(x*x+y*y)*50.))*lc*lampE*on*mix(back,.8,sat(lod*2.))*bright*.8;
            float door=band(f.x,.12,.34,ax)*step(f.y,.74);wall*=1.-.45*door*back;
            wall*=mix(1.,.82,1.-back);
          }
          if(style>2.5&&style<3.5){
            // ベランダの手すり壁と仕切り
            float rail=1.-smoothstep(.34-aa,.34+aa,f.y);
            emit*=1.-rail*.92;glass*=1.-rail;
            float slab=band(f.y,.0,.07,aa);wall*=1.+.35*slab;
            wall*=mix(.42,1.,max(rail,slab));
          }
          if(isGround>.5&&style<4.){
            // 1階の店舗の明かり
            float shop=hash21(vec2(floor(uv.x/7.),seed+3.));
            float sm=band(fract(uv.x/7.),.05,.95,.01)*band(f.y,.06,.72,.02);
            emit=mix(emit,warmth(.15+.5*shop)*(.5+1.2*shop)*step(.42,shop)*(.6+.4*vnoise(uv*2.5)),sm);glass*=1.-sm;
          }
        }
        // 街路の明かりが下から当たる
        float up=exp(-max(uv.y,0.)/13.);
        vec3 street=(uFogGlow*2.4+vec3(.10,.075,.050))*up*(.55+.7*hash21(floor(vP.xz*.03)))+uFogGlow*.42+uFogHorizon*.55;
        Surf s;s.P=vP;s.N=N;s.V=V;s.albedo=wall*(1.-glass);s.rough=mix(rough,.08,glass);s.F0=vec3(.045);s.ao=ao;
        vec3 c;
        if(vLamp>-500.)c=shade(s,vLamp,normalize(vF),false,0,0.);
        else{
          float nv=max(dot(N,V),.02);vec3 R=reflect(-V,N);
          c=s.albedo*ambientLight(N)*ao+envApprox(R,s.rough)*envBRDF(s.F0,s.rough,nv);
        }
        c+=s.albedo*street;
        c+=emit;
        c=applyFog(c,vP,V);
        outColor=vec4(c,1.);
      }`})}(t.light);this.addAll(y.facade,b,3),this.addAll(y.detail,_,2),y.neon&&this.addAll([y.neon],function(e){return new fu({name:`neon`,glslVersion:yt,uniforms:{...i4(),uMap:{value:e}},vertexShader:`in float aPow;out vec3 vP;out vec2 vU;out float vW;void main(){vP=position;vU=uv;vW=aPow;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;in vec3 vP;in vec2 vU;in float vW;out vec4 o;uniform sampler2D uMap;
      uniform vec3 uFogHorizon,uFogZenith,uFogGlow;uniform float uFogDensity;
      void main(){vec3 c=texture(uMap,vU).rgb;c=c*c*.6+c*.4;c*=vW;float f=exp(-length(vP-cameraPosition)*uFogDensity);
      o=vec4(mix(uFogHorizon+uFogGlow*.4,c,f),1.);}`})}(v.texture),4),i.push(...y.glows);let x=new Sb;(function(e,t,n){t.curS=-1;for(let r of e.landmarks){if(r.type===`gate-tower`||r.type===`station`)continue;let e=r.size??60,i=r.rot??0,a=Math.cos(i),o=Math.sin(i),s=(e,t,n)=>[r.x+a*e-o*n,t,r.z+o*e+a*n];if(r.type===`tower`){let r=e*3.6,i=e*.22,a={c:[.62,.66,.72],rough:.4,emis:.05},o=e=>({c:e<r*.45?[.35,.62,1]:[.62,.52,1],emis:.085+.05*(1-e/r),rough:.5});for(let e=0;e<26;e++){let n=r*e/26,a=r*(e+1)/26,c=e=>i*(1-e/r)**2.4+1.1;for(let e=0;e<3;e++){let i=e/3*Math.PI*2+n/r*1.3,l=e/3*Math.PI*2+a/r*1.3,u=s(Math.cos(i)*c(n),n,Math.sin(i)*c(n)),d=s(Math.cos(l)*c(a),a,Math.sin(l)*c(a));t.tube(u,d,.8,.7,o(n),7);let f=(e+1)/3*Math.PI*2+a/r*1.3;t.tube(u,s(Math.cos(f)*c(a),a,Math.sin(f)*c(a)),.32,.32,o(n),5)}}for(let[e,n]of[[r*.42,9],[r*.66,6]])t.tube(s(0,e-3,0),s(0,e+2,0),n*.7,n,a,24,!0),t.tube(s(0,e+2,0),s(0,e+2.6,0),n+.2,n+.2,{c:[1,.78,.42],emis:.26},24),t.tube(s(0,e-.6,0),s(0,e+1.2,0),n+.02,n+.05,{c:[1,.9,.7],emis:.15},24);t.tube(s(0,r,0),s(0,r*1.16,0),.9,.25,o(r),6);for(let e of[r*.45,r*.7,r,r*1.16])n.push({p:s(0,e+1,0),c:[3.6,.12,.05],r:1.6,blink:1});n.push({p:s(0,r*.4,0),c:[.03,.045,.085],r:r*.55})}else if(r.type===`ferris`){let r=e+9;for(let n=0;n<40;n++){let a=n/40*Math.PI*2,o=(n+1)/40*Math.PI*2,c=n/40,l=new K().setHSL((.52+c*.45)%1,.95,.55),u={c:[l.r,l.g,l.b],emis:.17,blink:0};for(let n of[-1.4,1.4])t.tube(s(Math.cos(a)*e,r+Math.sin(a)*e,n),s(Math.cos(o)*e,r+Math.sin(o)*e,n),.24,.24,u,5);n%2==0&&(t.tube(s(0,r,0),s(Math.cos(a)*e,r+Math.sin(a)*e,0),.12,.12,{...u,emis:.12},4),t.abox(...s(Math.cos(a)*(e+1.6),r+Math.sin(a)*(e+1.6),0),1,1.1,1,{c:[.8,.85,.9],emis:.06,rough:.3},i))}for(let n of[-3,3])for(let i of[-e*.42,e*.42])t.tube(s(i,0,n*1.6),s(0,r,n*.5),.6,.5,{c:[.7,.72,.75],rough:.4,emis:.03},8);t.tube(s(0,r,-3),s(0,r,3),1.6,1.6,{c:[1,.95,.85],emis:.17},16,!0),n.push({p:s(0,r,0),c:[.05,.035,.07],r:e*1.5})}else if(r.type===`crane`){let r={c:[.55,.13,.08],rough:.5,emis:.012};for(let n of[-9,9])for(let i of[-7,7])t.box(s(n,e*.4,i),[.7,e*.4,.7],[a,0,o],[0,1,0],[-o,0,a],r);for(let n of[-7,7])t.tube(s(-9,e*.8,n),s(9,e*.8,n),.6,.6,r,6),t.tube(s(-9,e*.35,n),s(9,e*.35,n),.5,.5,r,6),t.tube(s(-9,e*.35,n),s(9,e*.8,n),.35,.35,r,5);t.box(s(6,e*.82,0),[e*.62,1.1,1.6],[a,0,o],[0,1,0],[-o,0,a],r),t.tube(s(-4,e*.82,0),s(0,e*1.12,0),.5,.4,r,6),t.tube(s(0,e*1.12,0),s(e*.62,e*.84,0),.18,.18,r,4),t.tube(s(0,e*1.12,0),s(-e*.4,e*.84,0),.18,.18,r,4);for(let t of[.15,.45,.75,1])n.push({p:s(6+e*.6*(t*2-1),e*.79,0),c:[3.2,2.7,1.9],r:.9});n.push({p:s(0,e*1.13,0),c:[3,.1,.05],r:1,blink:1}),n.push({p:s(0,6,0),c:[.12,.095,.06],r:22})}else if(r.type===`chimney`){for(let n=0;n<7;n++)t.tube(s(0,e*n/7,0),s(0,e*(n+1)/7,0),3.4-n/7*1.5,3.4-1.5*((n+1)/7),n%2?{c:[.5,.06,.04],emis:.02}:{c:[.6,.6,.58],emis:.025},18);for(let t of[e*.5,e])for(let e=0;e<3;e++)n.push({p:s(Math.cos(e*2.1)*3,t+.5,Math.sin(e*2.1)*3),c:[4,.14,.06],r:1.2,blink:1});n.push({p:s(0,e+6,0),c:[.06,.05,.045],r:14})}else if(r.type===`tank`){let r=e*.45,i=e*.5;t.tube(s(0,0,0),s(0,i,0),r,r,{c:[.55,.56,.54],layer:`paint`,rough:.4,emis:.02},32,!0);for(let e=0;e<12;e++){let t=e/12*Math.PI*2;e%2==0&&n.push({p:s(Math.cos(t)*(r+.5),i+1,Math.sin(t)*(r+.5)),c:[2.6,2,1.2],r:.6})}t.tube(s(0,i,0),s(0,i+.3,0),r+.3,r+.3,n8,32)}else t.tube(s(0,0,0),s(0,e,0),e*.03+.6,.2,{...n8,emis:.02},8),n.push({p:s(0,e,0),c:[3,.1,.05],r:1.1,blink:1})}})(e,x,i),this.addAll([x.build()],_,4);for(let r of e.landmarks){let e=r.type===`gate-tower`?sx:r.type===`station`?cx:null;if(!e)continue;let a={facade:new Sb,solid:new Sb,glass:m,signs:[],glows:i,disp:this.disposables,q:t.light,lay:n};e(r,a),this.addAll([a.facade.build()],b,3),this.addAll([a.solid.build()],_,2);for(let e of a.signs)this.scene.add(e)}let S=function(e,t,n){let{track:r}=e,i=1e9,a=-1e9,o=1e9,c=-1e9;for(let e=0;e<r.n;e++)i=Math.min(i,r.px[e]),a=Math.max(a,r.px[e]),o=Math.min(o,r.pz[e]),c=Math.max(c,r.pz[e]);i-=30,a+=30,o-=30,c+=30;let l=2048,d=new Uint8Array(l*l),f=l/(a-i),p=l/(c-o);for(let t=0;t<r.n;t++){let n=r.py[t],a=e.tunnelAt(t*r.ds);if(n>.12||a&&n<-7.2)continue;let s=r.half[t]+(a?1.7:.45),c=(r.px[t]-i)*f,u=(r.pz[t]-o)*p,m=Math.ceil(s*f),h=Math.ceil(s*p);for(let e=-h;e<=h;e++)for(let t=-m;t<=m;t++){if((e/h)**2+(t/m)**2>1)continue;let n=Math.round(c+t),r=Math.round(u+e);n>=0&&r>=0&&n<l&&r<l&&(d[r*l+n]=255)}}let m=new dc(d,l,l,O,u);m.minFilter=m.magFilter=s,m.needsUpdate=!0;let h=new fu({name:`ground`,glslVersion:yt,defines:{...t4({nla:1,nlb:1,heads:1}),WATER:+!!t,SHORE:`1250.`},uniforms:{...i4(),uMask:{value:m},uBox:{value:new ir(i,o,a-i,c-o)}},vertexShader:`out vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:`
      precision highp float;precision highp sampler2DArray;in vec3 vP;out vec4 outColor;uniform sampler2D uMask;uniform vec4 uBox;uniform sampler2DArray uDetail;uniform float uTime;
      ${w2}${T2}${n4}
      void main(){
        vec2 mu=(vP.xz-uBox.xy)/uBox.zw;
        if(mu.x>0.&&mu.y>0.&&mu.x<1.&&mu.y<1.&&texture(uMask,mu).r>.5)discard;
        vec3 V=normalize(cameraPosition-vP);float dist=length(cameraPosition-vP);
        vec3 c;
        #if WATER
        if(vP.z>0.&&vP.z<SHORE){
          vec2 q=vP.xz;float t=uTime;
          vec2 n=vec2(0.);float a=.5;vec2 w=q*.22;
          for(int i=0;i<4;i++){n+=a*vec2(vnoise(w+t*vec2(.5,.3))-.5,vnoise(w+31.7-t*vec2(.35,.45))-.5);w=w*2.1+5.3;a*=.62;}
          float k=1./(1.+dist*.010);
          vec3 N=normalize(vec3(n.x*.30*k,1.,n.y*.30*k));
          vec3 R=reflect(-V,N);R.y=abs(R.y);
          float f=.02+.98*pow(1.-max(dot(N,V),0.),5.);
          // 対岸の明かりの帯が縦に伸びて映る
          float az=atan(R.x,R.z)*38.;float col=pow(vnoise(vec2(az,3.)),4.)*2.4;
          vec3 city=mix(vec3(1.,.72,.42),vec3(.62,.80,1.),vnoise(vec2(az*.7,9.)))*col*exp(-R.y*13.)*.75;
          c=vec3(.0012,.0022,.0032)+f*(skyColor(R)+city+uFogGlow*exp(-R.y*7.)*.8);
          c=applyFog(c,vP,V);outColor=vec4(c,1.);return;
        }
        #endif
        // 街路の格子
        vec2 g=vP.xz*mat2(.985,.174,-.174,.985);
        vec2 cell=vec2(104.,86.);vec2 r=abs(fract(g/cell)-.5)*cell;
        float road=max(smoothstep(8.2,7.6,r.x),smoothstep(6.2,5.6,r.y));
        float walk=max(smoothstep(12.,11.6,r.x),smoothstep(9.5,9.1,r.y))-road;
        vec4 tx=texture(uDetail,vec3(vP.xz*.11,7.));
        vec3 alb=mix(vec3(.055),vec3(.045),road)*(.6+.8*tx.a)+walk*.06;
        // 歩道の街灯だまり
        vec2 lp=vec2(r.x-10.,mod(g.y,26.)-13.),lq=vec2(r.y-8.,mod(g.x,24.)-12.);
        float e=exp(-dot(lp,lp)*.018)+exp(-dot(lq,lq)*.020);
        vec3 E=vec3(1.,.80,.56)*e*1.7+uFogGlow*2.2;
        c=alb*E;
        // 店の明かりの照り返し
        float sh=hash21(floor(g/vec2(9.,9.)));c+=walk*vec3(1.,.78,.5)*step(.72,sh)*.11;
        c+=alb*ambientLight(vec3(0,1,0));
        c=applyFog(c,vP,V);
        outColor=vec4(c,1.);
      }`}),g=new ru(9e3,9e3);g.rotateX(-Math.PI/2);let _=new Ts(g,h);return _.position.set((i+a)/2,0,(o+c)/2),_.updateMatrixWorld(),_.matrixAutoUpdate=!1,_.renderOrder=5,{mesh:_,dispose:()=>{g.dispose(),h.dispose(),m.dispose()}}}(n,!!e.sky.water,t.light);S.mesh.layers.enable(1),this.scene.add(S.mesh),this.disposables.push(S),this.addAll([...h.glass,m.build()],c4(t.light),20);for(let e of[...n.lamps,...r.flatMap(e=>e.lamps)]){if(e.type!==0)continue;let t=Math.max(...e.color);i.push({p:[e.pos[0],e.pos[1]-.05,e.pos[2]],c:[e.color[0]/t*5,e.color[1]/t*5,e.color[2]/t*5],r:.42}),i.push({p:[e.pos[0],e.pos[1]-.3,e.pos[2]],c:[e.color[0]/t*.075,e.color[1]/t*.075,e.color[2]/t*.075],r:2.6})}let C=function(e){if(!e.length)return null;let t=e.length,n=new bf;n.setAttribute(`position`,new eo(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]);let r=new Float32Array(t*4),i=new Float32Array(t*4),a=new Float32Array(t*4);e.forEach((e,t)=>{r.set([...e.p,e.r],t*4),i.set([...e.c,e.blink??0],t*4),a.set(e.dir?[...e.dir,1]:[0,0,0,0],t*4)}),n.setAttribute(`iPos`,new hc(r,4)),n.setAttribute(`iCol`,new hc(i,4)),n.setAttribute(`iDir`,new hc(a,4)),n.instanceCount=t;let o=new Ts(n,new fu({name:`glow`,glslVersion:yt,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{uPixel:Q.uPixel,uTime:Q.uTime,uFogDensity:Q.uFogDensity},vertexShader:`
      in vec4 iPos,iCol,iDir;out vec2 vQ;out vec3 vC;uniform vec2 uPixel;uniform float uTime,uFogDensity;
      void main(){
        vec4 v=viewMatrix*vec4(iPos.xyz,1.);float dist=length(v.xyz);
        // 灯具そのものに埋まらないよう少し手前へ
        v.xyz*=1.-min(.6/dist,.5);
        float r=iPos.w;
        float minR=1.5*uPixel.y*(-v.z)/projectionMatrix[1][1]*2.;
        float k=1.;if(r<minR){k=r/minR;k*=k;r=minR;}
        float b=1.;
        if(iCol.w>1.5)b=step(.5,fract(uTime*.9+iPos.x*.013));else if(iCol.w>.5)b=smoothstep(-.35,.6,sin(uTime*2.3+iPos.x*.7+iPos.z*.3));
        if(iDir.w>.5){float c=dot(normalize(cameraPosition-iPos.xyz),iDir.xyz);b*=smoothstep(.05,.95,c)*1.2+.02;}
        vC=iCol.rgb*k*b*exp(-dist*uFogDensity*.55);
        v.xy+=position.xy*r;vQ=position.xy;gl_Position=projectionMatrix*v;
        if(b<=.001)gl_Position=vec4(2.,2.,2.,1.);
      }`,fragmentShader:`precision highp float;in vec2 vQ;in vec3 vC;out vec4 o;
      void main(){float d=dot(vQ,vQ);if(d>1.)discard;float f=1.-d;o=vec4(vC*(f*f*f*f*.5+exp(-d*18.)*1.2),0.);}`}));return o.frustumCulled=!1,o.renderOrder=30,o}(i);C&&(this.scene.add(C),this.disposables.push(C.geometry,C.material),r.some(e=>e.def.traffic||e.def.vehicles)&&(this.traffic=new a7(r,e.seed,C.material,t.light),this.scene.add(this.traffic.group),this.disposables.push(this.traffic)));let w=function(){let e=new fu({name:`sky`,glslVersion:yt,side:1,depthWrite:!1,uniforms:{uFogHorizon:Q.uFogHorizon,uFogZenith:Q.uFogZenith,uFogGlow:Q.uFogGlow,uTime:Q.uTime},vertexShader:`out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*1000.,1.);gl_Position=p.xyww;}`,fragmentShader:`
      precision highp float;in vec3 vD;out vec4 o;uniform vec3 uFogHorizon,uFogZenith,uFogGlow;uniform float uTime;
      ${w2}
      void main(){
        vec3 d=normalize(vD);float h=max(d.y,0.);
        vec3 c=mix(uFogZenith,uFogHorizon,exp(-h*2.6))+uFogGlow*exp(-h*5.5)*.55;
        // 低い雲。地平に近いほど街の色を拾う
        if(d.y>.02){
          vec2 p=d.xz/(d.y+.16)*1.25+vec2(uTime*.0022,0.);
          float n=fbm2(p*1.3)*.62+fbm2(p*3.9+7.)*.38;
          float cl=smoothstep(.44,.74,n)*smoothstep(.02,.16,d.y);
          vec3 lit=mix(uFogGlow*.62+uFogHorizon*.5,uFogHorizon*.75,sat(h*1.7));
          c=mix(c,c*.72+lit*(.55+.6*n),cl*.72);
          // 星
          vec2 q=d.xz/(d.y+.35)*210.;vec2 id=floor(q);float r=hash21(id);
          if(r>.991){vec2 f=fract(q)-.5-(hash22(id)-.5)*.6;float st=exp(-dot(f,f)*60.)*(r-.991)*110.;c+=vec3(.75,.85,1.)*st*.06*(1.-cl)*smoothstep(.15,.5,d.y)*(.8+.2*sin(uTime*3.+r*900.));}
        }
        o=vec4(c,1.);
      }`}),t=new Ts(new iu(1,48,24),e);return t.frustumCulled=!1,t.renderOrder=10,t}();w.layers.enable(1),this.scene.add(w),this.disposables.push(w.geometry,w.material),this.update(0)}lampIndex(e){let t=this.lampIdx,n=t.length,r=this.track.length,i=(e%r+r)%r/r*(n-1),a=Math.floor(i);return t[a]+(t[Math.min(n-1,a+1)]-t[a])*(i-a)}lampIdx=new Float32Array(2);update(e,t=null){this.traffic?.update(e);for(let n of this.rails)n.update(e,t)}reset(){for(let e of this.rails)e.reset()}addAll(e,t,n){for(let r of e){if(!r)continue;let e=new Ts(r,t);e.matrixAutoUpdate=!1,e.renderOrder=n,e.layers.enable(1),this.scene.add(e),this.disposables.push(r)}this.disposables.includes(t)||this.disposables.push(t)}applyLights(e){let t=Eb(this.layout.lamps,this.track.length,e),n=new dc(t.data,t.W,3,T,g);n.needsUpdate=!0;let r=new dc(t.idx,t.idx.length,1,O,g);r.needsUpdate=!0,this.disposables.push(n,r),this.lampIdx=t.idx,this.lamp={tex:n,idx:r,n:t.N},this.activate()}lamp;activate(){Q.uLampTex.value=this.lamp.tex,Q.uLampIdx.value=this.lamp.idx,Q.uLampCount.value=this.lamp.n,Q.uTrackLen.value=this.track.length;let e=this.course.sky;Q.uFogZenith.value.copy(u7(e.zenith)),Q.uFogHorizon.value.copy(u7(e.horizon)),Q.uFogGlow.value.copy(u7(e.glow)),Q.uFogDensity.value=e.fog,Q.uAmbSky.value.copy(u7(e.horizon,.55)).add(u7(e.zenith,.8)).add(u7(e.glow,.06)),Q.uAmbGround.value.copy(u7(e.glow,.14))}dispose(){for(let e of this.disposables)e.dispose()}},f7=class{rt;cube;next=0;constructor(e,t){this.rt=new mp(t,{type:_,generateMipmaps:!0,minFilter:l,magFilter:s}),this.cube=new Tf(.4,420,this.rt),this.cube.coordinateSystem=e.coordinateSystem,this.cube.updateCoordinateSystem();for(let e of this.cube.children)e.layers.set(1);Q.uCarEnv.value=this.rt.texture}update(e,t,n,r,i,a){if(a<=0)return;this.cube.position.set(n,r,i),this.cube.updateMatrixWorld(!0);let o=e.getRenderTarget();Q.uEnvPass.value=1;for(let n=0;n<a;n++){let r=(this.next+n)%6;this.rt.texture.generateMipmaps=n===a-1,e.setRenderTarget(this.rt,r),e.clear(),e.render(t,this.cube.children[r])}this.next=(this.next+a)%6,Q.uEnvPass.value=0,e.setRenderTarget(o)}dispose(){this.rt.dispose()}},p7=`out vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,m7=`
precision highp float;uniform sampler2D t;uniform vec2 px;uniform float first;in vec2 vUv;out vec4 o;
// 壊れた画素（NaN）がにじみで広がらないようにする
vec3 S(float x,float y){vec3 c=texture(t,vUv+px*vec2(x,y)).rgb;if(!(c.r+c.g+c.b<1e7))c=vec3(0.);return clamp(c,0.,220.);}
float K(vec3 c){return 1./(1.+max(c.r,max(c.g,c.b))*.25);}
void main(){
  vec3 a=S(-2.,2.),b=S(0.,2.),c=S(2.,2.),d=S(-2.,0.),e=S(0.,0.),f=S(2.,0.),g=S(-2.,-2.),h=S(0.,-2.),i=S(2.,-2.);
  vec3 j=S(-1.,1.),k=S(1.,1.),l=S(-1.,-1.),m=S(1.,-1.);
  if(first>.5){
    vec3 g0=(a+b+d+e)*.25,g1=(b+c+e+f)*.25,g2=(d+e+g+h)*.25,g3=(e+f+h+i)*.25,g4=(j+k+l+m)*.25;
    float w0=K(g0)*.125,w1=K(g1)*.125,w2=K(g2)*.125,w3=K(g3)*.125,w4=K(g4)*.5;
    o=vec4((g0*w0+g1*w1+g2*w2+g3*w3+g4*w4)/(w0+w1+w2+w3+w4),1.);
  }else o=vec4(e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+k+l+m)*.125,1.);
}`,h7=`
precision highp float;uniform sampler2D t,base;uniform vec2 px;uniform float mixK;in vec2 vUv;out vec4 o;
void main(){vec3 c=vec3(0.);
  c+=texture(t,vUv+px*vec2(-1,1)).rgb+texture(t,vUv+px*vec2(1,1)).rgb+texture(t,vUv+px*vec2(-1,-1)).rgb+texture(t,vUv+px*vec2(1,-1)).rgb;
  c+=2.*(texture(t,vUv+px*vec2(0,1)).rgb+texture(t,vUv+px*vec2(0,-1)).rgb+texture(t,vUv+px*vec2(1,0)).rgb+texture(t,vUv+px*vec2(-1,0)).rgb);
  c+=4.*texture(t,vUv).rgb;c/=16.;
  o=vec4(mix(texture(base,vUv).rgb,c,mixK),1.);}`,g7=`
precision highp float;precision highp sampler2D;
uniform sampler2D tScene,tBloom,tDepth;uniform mat4 uReproj;uniform float uBlur,uExposure,uBloom,uTime,uVignette,uGrain,uCA,uFade,uSat,uFlash;uniform vec2 uRes;uniform vec3 uTint;
in vec2 vUv;out vec4 o;
float h12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
// AgX（Troy Sobotka）の近似に、夜景向けのコントラストを足したもの
vec3 agx(vec3 v){
  const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
  v=M*max(v,1e-8);v=clamp((log2(v)+12.47393)/(4.026069+12.47393),0.,1.);
  vec3 x2=v*v,x4=x2*x2;
  return 15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
}
vec3 agxEotf(vec3 v){
  const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
  return I*v;
}
vec3 look(vec3 c){
  float l=dot(c,vec3(.2126,.7152,.0722));
  c=pow(max(c,0.),vec3(1.36));l=pow(l,1.36);
  return l+(c-l)*uSat;
}
void main(){
  vec2 uv=vUv;
  vec4 c0=texture(tScene,uv);
  float d=texture(tDepth,uv).r;
  vec2 vel=vec2(0.);
  if(uBlur>0.){
    vec4 p=uReproj*vec4(vec3(uv,d)*2.-1.,1.);
    vec2 prev=p.xy/p.w*.5+.5;
    vel=(uv-prev)*uBlur;
    float l=length(vel*uRes);float mx=.045*uRes.y;
    if(l>mx)vel*=mx/l;
    vel*=c0.a;
  }
  vec2 cd=(uv-.5);float r2=dot(cd,cd);
  vec2 ca=cd*r2*uCA;
  vec3 col;
  float vl=length(vel*uRes);
  float j=h12(gl_FragCoord.xy+fract(uTime)*61.7);
  if(vl>1.2){
    vec3 s=vec3(0.);float wsum=0.;
    for(int i=0;i<BLUR_N;i++){
      float f=(float(i)+j)/float(BLUR_N)-.5;
      vec4 q=texture(tScene,uv+vel*f);
      // 車（a=0）の色が背景へにじまないようにする
      float w=mix(.02,1.,q.a);s+=min(q.rgb,vec3(60.))*w;wsum+=w;
    }
    col=s/wsum;
  }else{
    col=c0.rgb;
    if(uCA>0.){col.r=texture(tScene,uv+ca).r;col.b=texture(tScene,uv-ca).b;}
  }
  if(!(col.r+col.g+col.b<1e7))col=vec3(0.);
  col=mix(col,texture(tBloom,uv).rgb,uBloom);
  col*=uExposure*uTint;
  float vg=1.-uVignette*smoothstep(.12,.95,r2*1.9);
  col*=vg;
  col=agxEotf(look(agx(col)));
  col=pow(clamp(col,0.,1.),vec3(1.));
  float g=(h12(gl_FragCoord.xy+vec2(fract(uTime*7.13)*311.,fract(uTime*3.7)*173.))-.5);
  float lum=dot(col,vec3(.3,.6,.1));
  col+=g*uGrain*(1.-.6*lum);
  col=mix(col,vec3(1.),uFlash);
  o=vec4(col*uFade,1.);
}`,_7=class{renderer;scene;bloom=[];bloomUp=[];q=new mb;mDown;mUp;mFinal;prevVP=new G;vp=new G;hasPrev=!1;settings;w=1;h=1;exposure=1;bloomAmount=.075;vignette=.42;grain=.028;ca=.0014;fade=1;saturation=1.1;flash=0;tint=new U(1,1,1);blurScale=1;constructor(e,t){this.renderer=e,this.settings=t;let n=(e,t,n={})=>new fu({glslVersion:yt,vertexShader:p7,fragmentShader:e,uniforms:t,defines:n,depthTest:!1,depthWrite:!1,toneMapped:!1});this.mDown=n(m7,{t:{value:null},px:{value:new H},first:{value:0}}),this.mUp=n(h7,{t:{value:null},base:{value:null},px:{value:new H},mixK:{value:.5}}),this.mFinal=n(g7,{tScene:{value:null},tBloom:{value:null},tDepth:{value:null},uReproj:{value:new G},uBlur:{value:0},uExposure:{value:1},uBloom:{value:.06},uTime:{value:0},uVignette:{value:.4},uGrain:{value:.03},uCA:{value:.01},uFade:{value:1},uSat:{value:1.1},uFlash:{value:0},uRes:{value:new H},uTint:{value:this.tint}},{BLUR_N:t.blurSamples})}setSize(e,t){if(e=Math.max(16,Math.round(e)),t=Math.max(16,Math.round(t)),e===this.w&&t===this.h&&this.scene)return;this.w=e,this.h=t,this.scene?.dispose(),this.bloom.forEach(e=>e.dispose()),this.bloomUp.forEach(e=>e.dispose());let n=new El(e,t,h);this.scene=new or(e,t,{type:_,samples:this.settings.samples,depthTexture:n,minFilter:s,magFilter:s,generateMipmaps:!1}),this.bloom=[],this.bloomUp=[];let r=e,i=t;for(let e=0;e<this.settings.bloomLevels;e++){r=Math.max(2,r>>1),i=Math.max(2,i>>1);let e=()=>new or(r,i,{type:_,depthBuffer:!1,minFilter:s,magFilter:s,generateMipmaps:!1});this.bloom.push(e()),this.bloomUp.push(e())}this.hasPrev=!1}cut(){this.hasPrev=!1}render(e,t,n,r=null){let i=this.renderer,a=this.scene.texture,o=this.w,s=this.h;this.q.material=this.mDown,this.bloom.forEach((e,t)=>{this.mDown.uniforms.t.value=a,this.mDown.uniforms.px.value.set(1/o,1/s),this.mDown.uniforms.first.value=+(t===0),i.setRenderTarget(e),this.q.render(i),a=e.texture,o=e.width,s=e.height}),this.q.material=this.mUp;let c=this.bloom[this.bloom.length-1].texture,l=o,u=s;for(let e=this.bloom.length-2;e>=0;e--){let t=this.mUp.uniforms;t.t.value=c,t.base.value=this.bloom[e].texture,t.mixK.value=e<1?.62:.6,t.px.value.set(1/l,1/u),i.setRenderTarget(this.bloomUp[e]),this.q.render(i),c=this.bloomUp[e].texture,l=this.bloomUp[e].width,u=this.bloomUp[e].height}this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let d=this.mFinal.uniforms;this.hasPrev&&this.settings.motionBlur>0&&this.blurScale>0?(d.uReproj.value.copy(this.vp).invert().premultiply(this.prevVP),d.uBlur.value=this.settings.motionBlur*this.blurScale*Math.min(2,1/60/Math.max(n,1/240))):d.uBlur.value=0,this.prevVP.copy(this.vp),this.hasPrev=!0,d.tScene.value=this.scene.texture,d.tDepth.value=this.scene.depthTexture,d.tBloom.value=c,d.uExposure.value=this.exposure,d.uBloom.value=this.bloomAmount,d.uTime.value=t,d.uVignette.value=this.vignette,d.uGrain.value=this.grain,d.uCA.value=this.ca,d.uFade.value=this.fade,d.uSat.value=this.saturation,d.uFlash.value=this.flash,d.uRes.value.set(this.w,this.h),this.q.material=this.mFinal,i.setRenderTarget(r),this.q.render(i)}dispose(){this.scene?.dispose(),this.bloom.forEach(e=>e.dispose()),this.bloomUp.forEach(e=>e.dispose()),this.mDown.dispose(),this.mUp.dispose(),this.mFinal.dispose(),this.q.dispose()}},v7={high:{light:{nla:3,nlb:8,heads:2},samples:4,env:192,envFaces:2,city:1,radius:1100,maxDpr:1.5,maxMp:3.3,tex:1024,blur:10,bloom:7,minScale:.6},mid:{light:{nla:3,nlb:6,heads:1},samples:4,env:128,envFaces:1,city:.9,radius:850,maxDpr:1.25,maxMp:2.2,tex:1024,blur:8,bloom:6,minScale:.55},low:{light:{nla:2,nlb:4,heads:1},samples:0,env:64,envFaces:1,city:.6,radius:550,maxDpr:1,maxMp:1.4,tex:512,blur:6,bloom:5,minScale:.5}},y7=class{renderer;canvas;gpu;preset;level=`high`;post;probe;textures=null;texSize=0;scale=1;ema=16;frames=0;cool=0;time=0;fps=60;constructor(e){this.canvas=e,this.renderer=new s0({canvas:e,antialias:!1,alpha:!1,stencil:!1,depth:!1,powerPreference:`high-performance`});let t=this.renderer;t.toneMapping=0,t.outputColorSpace=R,t.info.autoReset=!1,t.debug.checkShaderErrors=location.search.includes(`debug`),t.debug.onShaderError=(e,t,n,r)=>console.error(`[shader] `+e.getProgramInfoLog(t)+`
`+e.getShaderInfoLog(n)+`
`+e.getShaderInfoLog(r));let n=t.getContext(),r=n.getExtension(`WEBGL_debug_renderer_info`);this.gpu=String(r?n.getParameter(r.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER)),Q.uCookie.value=function(){let e=new Uint8Array(131072);for(let t=0;t<128;t++)for(let n=0;n<256;n++){let r=((n+.5)/256-.5)*2,i=((t+.5)/128-.75)/1.25,a=-.012+(r<0?Math.min(.05,-r*.27):0),o=1/(1+Math.exp((i-a)*210)),s=Math.exp(-(r*r)/.18),c=Math.exp(-((r+.03)**2)/(.17*.085))*Math.exp(-((i+.035)**2)/.0018),l=s*Math.exp(-((i+.09)**2)/(.17*.085)),u=Math.exp(-(r*r)/.405)*Math.exp(-((i+.26)**2)/(.28*.14))*.16,d=1+.05*Math.sin(r*46)*Math.exp(-Math.abs(i)*6),f=1-Math.min(1,Math.max(0,(Math.abs(r)-.82)/.18)),p=Math.min(1,Math.max(0,(i+.6)/.15)),m=(+c+l*.34+u)*o*d*f*p+.004*s*f*p*Math.exp(-Math.max(0,i)*16),h=(t*256+n)*4,g=Math.exp(-(((i-a)*60)**2))*.35;e[h]=Math.min(255,m*255*(1-g*.35)),e[h+1]=Math.min(255,m*255),e[h+2]=Math.min(255,m*255*(1+g)),e[h+3]=255}let t=new dc(e,256,128,T,u);return t.minFilter=s,t.magFilter=s,t.wrapS=t.wrapT=ou,t.needsUpdate=!0,t}(),this.applyQuality(Y.quality)}pick(e){if(e!==`auto`)return e;let t=this.gpu;return/SwiftShader|llvmpipe|Software|Basic Render/i.test(t)||/Mali|Adreno|PowerVR|Apple GPU/i.test(t)&&/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?`low`:/Intel/i.test(t)&&!/Arc/i.test(t)?/Iris|Xe/i.test(t)?`mid`:`low`:`high`}applyQuality(e){let t=this.pick(e),n=!this.preset||t!==this.level;return this.level=t,this.preset=v7[t],n&&(this.post?.dispose(),this.probe?.dispose(),this.post=new _7(this.renderer,{samples:this.preset.samples,motionBlur:Y.motionBlur?.55:0,bloomLevels:this.preset.bloom,blurSamples:this.preset.blur}),this.probe=new f7(this.renderer,this.preset.env),this.texSize!==this.preset.tex&&(this.textures?.detail.dispose(),this.textures?.asphalt.dispose(),this.textures=xb(this.renderer,this.preset.tex),this.texSize=this.preset.tex,Q.uDetail.value=this.textures.detail,Q.uAsphalt.value=this.textures.asphalt),this.scale=1),this.post.settings.motionBlur=Y.motionBlur?.55:0,this.resize(),n}get worldQuality(){return{light:this.preset.light,cityDensity:this.preset.city,cityRadius:this.preset.radius}}resize(){let e=Math.max(320,innerWidth),t=Math.max(200,innerHeight),n=Math.min(devicePixelRatio||1,this.preset.maxDpr,Math.sqrt(this.preset.maxMp*1e6/(e*t)))*this.scale;this.renderer.setPixelRatio(1),this.renderer.setSize(Math.round(e*n),Math.round(t*n),!1),this.canvas.style.width=`100%`,this.canvas.style.height=`100%`,this.post.setSize(Math.round(e*n),Math.round(t*n)),Q.uPixel.value.set(1/(e*n),1/(t*n))}adapt(e){let t=e*1e3;if(t>250||(this.ema+=(t-this.ema)*.06,this.fps=1e3/this.ema,this.frames++,this.cool--,Y.quality!==`auto`&&Y.quality!==`high`&&Y.quality!==`mid`)||this.frames<90||this.cool>0)return;let n=this.scale;this.ema>19.5?n=Math.max(this.preset.minScale,n*(this.ema>28?.8:.9)):this.ema<17.3&&n<1&&this.headroom>0&&(n=Math.min(1,n*1.05)),Math.abs(n-this.scale)>.01?(n>this.scale?this.headroom--:this.raised&&(this.headroom=Math.max(0,this.headroom-1)),this.raised=n>this.scale,this.scale=n,this.cool=75,this.resize()):this.cool=60}headroom=4;raised=!1;aspect(){return innerWidth/Math.max(1,innerHeight)}skip=!1;render(e,t,n,r,i=this.preset.envFaces){let a=this.renderer;this.time+=n,Q.uTime.value=this.time,this.skip||(this.adapt(n),a.info.reset(),r&&this.probe.update(a,e,r.x,r.y,r.z,i),a.setRenderTarget(this.post.scene),a.clear(),a.render(e,t),this.post.render(t,this.time,J(n,1/240,.05)))}};function $(e,t,...n){let r=document.createElement(e);if(t){for(let[e,n]of Object.entries(t))if(n!=null&&n!==!1){if(e===`class`)r.className=String(n);else if(e===`on`)for(let[e,t]of Object.entries(n))r.addEventListener(e,t);else e in r&&typeof n!=`string`?r[e]=n:r.setAttribute(e,n===!0?``:String(n))}}return b7(r,n),r}function b7(e,t){for(let n of t)n!=null&&n!==!1&&(Array.isArray(n)?b7(e,n):e.append(n instanceof Node?n:String(n)))}var x7=`http://www.w3.org/2000/svg`;function S7(e,t,...n){let r=document.createElementNS(x7,e);for(let[e,n]of Object.entries(t))r.setAttribute(e,String(n));return r.append(...n),r}var C7=(e=`right`)=>S7(`svg`,{viewBox:`-50 -50 100 100`,class:`arrow`,"aria-hidden":`true`},S7(`path`,{d:`M0-46 40 2v18L12-6v52h-24V-6L-40 20V2z`,transform:`rotate(${{up:0,right:90,down:180,left:-90}[e]})`})),w7=Math.PI*2,T7=Math.PI*.75,E7=Math.PI*1.5,e9=class{el;place=$(`b`);placeOf=$(`small`);lap=$(`b`);lapOf=$(`small`);lapBox;placeBox;now=$(`b`,{class:`now`});best=$(`b`);last=$(`b`);bestLabel=$(`span`,null,`自己ベスト`);board=$(`div`,{class:`led board`,role:`status`});gaps=$(`div`,{class:`gaps`});meter=$(`canvas`,{class:`meter`});mini=$(`canvas`,{class:`mini`});dial=null;mapBase=null;mapK={s:1,x:0,z:0};count=$(`div`,{class:`count`,"aria-hidden":`true`},$(`i`),$(`i`),$(`i`));big=$(`div`,{class:`big`});hold=$(`div`,{class:`hold`},`やり直す`,$(`i`));boardUntil=0;boardPri=0;t=0;slow=0;text=new Map;constructor(){this.placeBox=$(`div`,null,$(`span`,null,`順位`),this.place,this.placeOf),this.lapBox=$(`div`,null,$(`span`,null,`周回`),this.lap,this.lapOf),this.el=$(`div`,{class:`hud`},$(`div`,{class:`pos`},this.placeBox,this.lapBox),$(`div`,{class:`times`},$(`span`,null,`この周`),this.now,$(`span`,null,`前の周`),this.last,this.bestLabel,this.best),this.board,this.gaps,this.mini,this.meter,this.count,this.big,this.hold)}set(e,t){this.text.get(e)!==t&&(this.text.set(e,t),e.textContent=t)}show(e){this.el.classList.toggle(`on`,e)}setup(e){this.text.clear();let t=e.mode===`race`;this.placeBox.style.display=t?``:`none`,this.gaps.style.display=t?``:`none`,this.set(this.placeOf,`/${e.entrants.length}`),this.set(this.lapOf,t?`/${e.laps}`:``),this.board.classList.remove(`on`),this.boardUntil=0,this.boardPri=0,this.big.classList.remove(`on`),this.count.classList.remove(`on`),this.drawDial(e.player),this.drawMap(e.world.track,e.world.layout.tunnels.map(e=>e.span))}message(e,t=2.4,n=``,r=1){this.t<this.boardUntil&&r<this.boardPri||(this.board.className=`led board on ${n}`,this.board.textContent=e,this.boardUntil=this.t+t,this.boardPri=r)}lights(e){this.count.classList.toggle(`on`,e>=0),[...this.count.children].forEach((t,n)=>{t.className=e===4?`g`:n<e?`r`:``})}bigText(e){e&&(this.big.textContent=e),this.big.classList.toggle(`on`,!!e)}holdBar(e){this.hold.style.display=e>.05?`block`:`none`,this.hold.lastElementChild.style.width=`${J(e,0,1)*100}%`}update(e,t,n){this.t+=t,this.boardUntil&&this.t>this.boardUntil&&(this.board.classList.remove(`on`),this.boardPri=0,this.boardUntil=0);let r=e.player;this.set(this.place,String(r.place)),this.set(this.lap,e.mode===`race`?String(J(r.lap+1,1,e.laps)):r.lap<0?`–`:String(r.lap+1));let i=e.state===`grid`||e.mode===`time`&&r.lap<0?0:r.finished?r.lapTimes[r.lapTimes.length-1]??0:e.time-r.lapStart;this.set(this.now,sv(i,2)),this.set(this.last,sv(r.lapTimes[r.lapTimes.length-1],2)),this.set(this.best,sv(Math.min(r.best,n??1/0),2)),this.slow-=t,this.slow<=0&&e.mode===`race`&&(this.slow=.12,this.drawGaps(e,r)),this.drawMeter(r),this.drawDots(e)}drawGaps(e,t){let n=e.order.indexOf(t),r=[n-2,n-1,n,n+1,n+2].filter(t=>t>=0&&t<e.order.length);for(;this.gaps.children.length<r.length;)this.gaps.append($(`div`,null,$(`i`),$(`span`),$(`i`)));for(;this.gaps.children.length>r.length;)this.gaps.lastChild.remove();r.forEach((n,r)=>{let i=e.order[n],a=this.gaps.children[r];a.className=i===t?`me`:``;let o=i===t?``:i.finished?`ゴール`:`${i.progress>t.progress?`−`:`+`}${Math.abs(i.progress>t.progress?e.gap(i,t):e.gap(t,i)).toFixed(1)}`;this.set(a.children[0],String(i.place)),this.set(a.children[1],i.init.name),this.set(a.children[2],o)})}maxRpm=9e3;red=7600;S=600;drawDial(e){let t=e.init.spec.engine,n=this.S;this.maxRpm=Math.ceil((t.limiter+600)/1e3)*1e3,this.red=t.redline;let r=this.dial=document.createElement(`canvas`);r.width=r.height=n,this.meter.width=this.meter.height=n;let i=r.getContext(`2d`),a=n/2,o=n*.43,s=i.createRadialGradient(a,a,n*.05,a,a,n*.48);s.addColorStop(0,`rgba(4,7,10,.78)`),s.addColorStop(.86,`rgba(4,7,10,.60)`),s.addColorStop(1,`rgba(4,7,10,0)`),i.fillStyle=s,i.beginPath(),i.arc(a,a,n*.48,0,w7),i.fill();let c=e=>T7+e/this.maxRpm*E7;i.lineCap=`butt`,i.strokeStyle=`#e0261c`,i.lineWidth=n*.026,i.beginPath(),i.arc(a,a,o-n*.013,c(this.red),c(this.maxRpm)),i.stroke();for(let e=0;e<=this.maxRpm;e+=200){let t=e%1e3==0,r=e%500==0,s=c(e),l=t?n*.052:r?n*.034:n*.02;i.strokeStyle=e>=this.red?`#ff6a58`:`#eef3ee`,i.lineWidth=t?n*.0105:n*.0052,i.beginPath(),i.moveTo(a+Math.cos(s)*o,a+Math.sin(s)*o),i.lineTo(a+Math.cos(s)*(o-l),a+Math.sin(s)*(o-l)),i.stroke(),t&&(i.fillStyle=e>=this.red?`#ff6a58`:`#eef3ee`,i.font=`600 ${n*.072}px KBarlow,sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(String(e/1e3),a+Math.cos(s)*(o-n*.098),a+Math.sin(s)*(o-n*.098)))}i.fillStyle=`rgba(238,243,238,.85)`,i.font=`500 ${n*.036}px KNoto,sans-serif`,i.textAlign=`center`,i.fillText(`×1000回転`,a,a-n*.205),i.fillText(`km/h`,a+n*.02,a+n*.135)}rpmS=0;drawMeter(e){let t=this.meter.getContext(`2d`),n=this.S,r=n/2,i=e.phys;if(!this.dial)return;t.clearRect(0,0,n,n),t.drawImage(this.dial,0,0),this.rpmS+=(i.rpm-this.rpmS)*.6;let a=T7+J(this.rpmS,0,this.maxRpm)/this.maxRpm*E7,o=n*.43,s=i.rpm>this.red-250;t.lineWidth=n*.014,t.strokeStyle=`rgba(238,243,238,.22)`,t.beginPath(),t.arc(r,r,n*.265,T7,T7+E7),t.stroke(),t.strokeStyle=`#ffa127`,t.beginPath(),t.arc(r,r,n*.265,T7,T7+E7*J(i.boost,0,1)),t.stroke(),t.save(),t.translate(r,r),t.rotate(a),t.fillStyle=`#ff5a22`,t.shadowColor=`rgba(255,90,30,.8)`,t.shadowBlur=n*.02,t.beginPath(),t.moveTo(n*.285,-n*.0095),t.lineTo(o-n*.006,-n*.0032),t.lineTo(o-n*.006,n*.0032),t.lineTo(n*.285,n*.0095),t.closePath(),t.fill(),t.restore(),t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#eef3ee`,t.font=`700 ${n*.232}px KBarlow,sans-serif`,t.fillText(String(Math.round(i.kmh)),r,r+n*.008);let c=i.gear<0?`R`:String(i.gear),l=r+n*.265,u=n*.135;t.fillStyle=s?`#e0261c`:`#f2c200`,t.beginPath(),t.roundRect(r-u/2,l-u*.52,u,u*1.04,n*.018),t.fill(),t.fillStyle=s?`#fff`:`#101513`,t.font=`700 ${n*.128}px KBarlow,sans-serif`,t.fillText(c,r,l+n*.007)}drawMap(e,t){let n=1e9,r=-1e9,i=1e9,a=-1e9;for(let t=0;t<e.n;t++)n=Math.min(n,e.px[t]),r=Math.max(r,e.px[t]),i=Math.min(i,e.pz[t]),a=Math.max(a,e.pz[t]);let o=368/Math.max(r-n,a-i),s=(r-n)*o+52,c=(a-i)*o+52;this.mapK={s:o,x:26-n*o,z:26-i*o};let l=this.mapBase=document.createElement(`canvas`);l.width=s,l.height=c,this.mini.width=s,this.mini.height=c;let u=l.getContext(`2d`);u.lineJoin=`round`,u.lineCap=`round`;let d=(t,n)=>{u.beginPath();for(let r=t;r<=n;r+=4){let t=r%e.n;u.lineTo(e.px[t]*o+this.mapK.x,e.pz[t]*o+this.mapK.z)}};d(0,e.n+4),u.strokeStyle=`rgba(0,0,0,.65)`,u.lineWidth=15,u.stroke(),u.strokeStyle=`#eef3ee`,u.lineWidth=8,u.stroke();for(let n of t)d(Math.round(n.from/e.ds),Math.round((n.from+n.len)/e.ds)),u.strokeStyle=`#7e8a86`,u.lineWidth=8,u.stroke();u.save(),u.translate(e.px[0]*o+this.mapK.x,e.pz[0]*o+this.mapK.z),u.rotate(Math.atan2(e.tz[0],e.tx[0])),u.fillStyle=`#e0261c`,u.fillRect(-3,-13,6,26),u.restore()}drawDots(e){let t=this.mini.getContext(`2d`);if(this.mapBase){t.clearRect(0,0,this.mini.width,this.mini.height),t.drawImage(this.mapBase,0,0);for(let n of[...e.entrants].sort((e,t)=>Number(e.isPlayer)-Number(t.isPlayer))){let e=n.pos.x*this.mapK.s+this.mapK.x,r=n.pos.z*this.mapK.s+this.mapK.z;t.beginPath(),t.arc(e,r,n.isPlayer?13:9,0,w7),t.fillStyle=n.isPlayer?`#f2c200`:`#e0261c`,t.fill(),t.lineWidth=3,t.strokeStyle=`#0a0f0d`,t.stroke()}}}},t9=new WeakMap;function n9(e,t={}){return e.dataset.nav=``,!(`disabled`in e)&&!e.hasAttribute(`tabindex`)&&(e.tabIndex=0),t9.set(e,t),e}var r9=class{root=null;onLR=null;onMove=null;current=null;px=-1;py=-1;constructor(){addEventListener(`pointermove`,e=>{this.px=e.clientX,this.py=e.clientY},{passive:!0})}attach(e,t,n=null){this.root=e,this.onLR=n,this.current=null;let r=this.items();for(let t of r)t.addEventListener(`pointerenter`,n=>{this.root===e&&(n.clientX!==this.px||n.clientY!==this.py)&&this.select(t,!1)});let i=t??r[0];i&&this.select(i,!1)}detach(){this.root=null,this.current=null,this.onLR=null}items(){return this.root?[...this.root.querySelectorAll(`[data-nav]`)].filter(e=>e.offsetParent!==null&&!e.disabled):[]}select(e,t=!0){this.current!==e&&(this.current?.classList.remove(`sel`),this.current=e,e.classList.add(`sel`),e.focus({preventScroll:!0}),e.scrollIntoView({block:`nearest`}),t&&this.onMove?.(),t9.get(e)?.focus?.())}move(e){if(!this.root)return;let t=this.current&&this.root.contains(this.current)?this.current:null,n=e===`left`?-1:+(e===`right`);if(n&&t){let e=t9.get(t)?.lr;if(e){e(n),this.onMove?.();return}}if(n&&this.onLR){this.onLR(n);return}let r=this.items();if(!t){r[0]&&this.select(r[0]);return}let i=t.getBoundingClientRect(),a=(i.left+i.right)/2,o=(i.top+i.bottom)/2,s=null,c=1/0;for(let n of r){if(n===t)continue;let r=n.getBoundingClientRect(),l=(r.left+r.right)/2-a,u=(r.top+r.bottom)/2-o,d=e===`up`?-u:e===`down`?u:e===`left`?-l:l;if(d<6)continue;let f=e===`up`||e===`down`?Math.max(0,Math.max(r.left-i.right,i.left-r.right))+Math.abs(r.left-i.left)*.05:Math.abs(u)*2.5;if((e===`left`||e===`right`)&&Math.abs(u)>i.height)continue;let p=d+f*1.6;p<c&&(c=p,s=n)}s&&this.select(s)}ok(){this.current&&this.root?.contains(this.current)&&this.current.click()}};function i9(e,t,n){let r=[[`car`,`車`],[`course`,`コース`],[`rival`,t?`走り方`:`相手`],[`go`,`出走`]],i=r.findIndex(t=>t[0]===e);return $(`nav`,{class:`route`,"aria-label":`準備の順番`},r.map(([e,t],r)=>$(`button`,{class:r===i?`on`:r<i?`done`:``,disabled:r>=i,on:{click:()=>n(e)},"aria-current":r===i?`step`:void 0},t)))}function a9(e,t,n){return n9($(`button`,{on:{click:n}},C7(`right`),e,t?$(`small`,null,t):null))}var o9=(e,t)=>n9($(`button`,{class:`go`,on:{click:t}},e,C7(`right`))),s9=(e,t)=>n9($(`button`,{class:`sub`,on:{click:t}},e));function c9(e,t,n,r,i){let a=$(`output`,null,i(e())),o=o=>{let s=Math.max(n,Math.min(r,e()+o));s!==e()&&(t(s),a.textContent=i(e()))},s=e=>$(`button`,{tabindex:`-1`,"aria-label":e<0?`減らす`:`増やす`,on:{click:t=>{t.stopPropagation(),o(e)}}},C7(e<0?`left`:`right`));return n9($(`div`,{class:`step`,tabindex:`0`,role:`group`},s(-1),a,s(1)),{lr:o})}function l9(e,t,n){let r=$(`div`,{class:`seg`,tabindex:`0`,role:`group`}),i=e.map(([e,t])=>$(`button`,{tabindex:`-1`,on:{click:()=>{n(e),a()}}},t)),a=()=>i.forEach((n,r)=>n.setAttribute(`aria-pressed`,String(e[r][0]===t())));return r.append(...i),a(),n9(r,{lr:r=>{let i=e.findIndex(e=>e[0]===t());n(e[Math.max(0,Math.min(e.length-1,i+r))][0]),a()}})}var u9=(e,t,n)=>{let r=$(`input`,{type:`range`,min:`0`,max:`100`,step:`5`,"aria-label":e});return r.value=String(Math.round(t()*100)),r.addEventListener(`input`,()=>n(Number(r.value)/100)),n9(r,{lr:e=>{r.value=String(Number(r.value)+e*5),n(Number(r.value)/100)}})},d9=e=>$(`span`,{class:`dash`,role:`img`,"aria-label":`5段階の${e}`},[1,2,3,4,5].map(t=>$(`i`,{class:t<=e?`f`:``}))),f9=class{world;q;car=null;spec=null;glows=new E6(1);az=215;azT=215;idle=0;drag=!1;lift=1;pos=new U;f=new U;r=new U;u=new U;s;look=new U;constructor(e,t){this.world=e,this.q=t;let n=e.layout.lamps.filter(t=>t.type===0&&Math.abs(e.track.kappaAt(t.s))<.004&&e.layout.heightAt(t.s)>6);this.s=(n[Math.min(n.length-1,3)]?.s??40)-5,e.scene.add(this.glows.mesh),this.place()}place(){let e=this.world.track.sample(this.s,y0());this.u.set(e.ux,e.uy,e.uz),this.f.set(e.tx,e.ty,e.tz).multiplyScalar(Math.cos(.1)).addScaledVector(new U(e.rx,e.ry,e.rz),-Math.sin(.1)).normalize(),this.r.crossVectors(this.f,this.u).normalize(),this.pos.set(e.x+e.rx*-.6,e.y+e.ry*-.6,e.z+e.rz*-.6)}set(e,t,n){if(this.spec?.id!==t.id){this.car&&(this.world.scene.remove(this.car.root),this.car.dispose()),this.car=new b3(e,t,{color:n,plate:`6064`,lod:!1,quality:this.q,self:0}),this.spec=t,this.world.scene.add(this.car.root),this.car.setPose(this.pos,this.f,this.u,this.r),this.car.setWheels(-.32,[0,0,0,0],[0,0,0,0]),this.car.u.uLampAt.value=this.world.lampIndex(this.s),this.car.u.uHead.value=1,this.car.u.uTail.value=1,this.car.root.updateMatrixWorld(!0);let r=y3(t.body);this.glows.set(0,this.car.chassis.matrixWorld,r.front,r.rear,.6,.8),this.glows.flush()}else this.car.setColor(n);Q.uCarPos.value[0].set(this.pos.x,this.pos.y,this.pos.z,1),Q.uCarFwd.value[0].set(this.f.x,this.f.y,this.f.z,700),Q.uCarRight.value[0].set(this.r.x,this.r.y,this.r.z,.9);for(let e=1;e<8;e++)Q.uCarPos.value[e].w=0}spinTo(e){this.azT=e,this.idle=0}dragStart(){this.drag=!0}dragMove(e,t){this.drag&&(this.azT-=e*.35,this.lift=Math.max(.35,Math.min(2.2,this.lift+t*.006)),this.idle=-4)}dragEnd(){this.drag=!1}update(e,t,n){this.idle+=t,this.idle>2.5&&(this.azT+=t*5.5),this.az=p0(this.az,this.azT,5,t);let r=this.az*Math.PI/180,i=Math.max(0,(this.spec?.body.height??1.44)-1.44),a=(n?6.4:5.1*Math.max(1,1.62/e.aspect))*(1+i*.55),o=this.lift;e.up.set(0,1,0),e.fov=38,e.near=.12,e.position.copy(this.pos).addScaledVector(this.f,-Math.cos(r)*a).addScaledVector(this.r,Math.sin(r)*a*.88).addScaledVector(this.u,o),this.look.copy(this.pos).addScaledVector(this.u,.58+i*.5);let s=1600,c=s/e.aspect;n?e.setViewOffset(s,c,0,c*.2,s,c):e.setViewOffset(s,c,-1600*(.17+i*.06),0,s,c),e.updateProjectionMatrix(),e.lookAt(this.look),e.updateMatrixWorld()}dispose(){this.car&&(this.world.scene.remove(this.car.root),this.car.dispose()),this.world.scene.remove(this.glows.mesh),this.glows.dispose(),Q.uCarPos.value[0].w=0}},p9=class{s;p=y0();look=new U;pos=new U;first=!0;at=new U;world;constructor(e){this.world=e,this.s=0;for(let e=0;e<8;e++)Q.uCarPos.value[e].w=0}update(e,t){let n=this.world.track,r=n.length;this.s=(this.s+t*27)%r;let i=7.5-5.2*this.world.layout.tunnelWeight(this.s,60),a=n.sample(this.s,this.p);this.at.set(a.x+a.ux*i,a.y+i,a.z);let o=n.sample(this.s+34,this.p),s=o.x,c=o.y+1.2+i*.18,l=o.z;this.first&&=(this.pos.copy(this.at),this.look.set(s,c,l),!1),this.pos.lerp(this.at,1-Math.exp(-6*t)),this.look.lerp(this.at.set(s,c,l),1-Math.exp(-4*t)),this.at.copy(this.pos),e.clearViewOffset(),e.up.set(0,1,0),e.fov=60,e.near=.2,e.position.copy(this.pos),e.updateProjectionMatrix(),e.lookAt(this.look),e.updateMatrixWorld()}},m9=[`ヨゾラ`,`ナナホシ`,`シオカゼ`,`コハク`,`ミナト`,`カガリ`,`テンマ`,`ウタゲ`,`クロガネ`,`イザヨイ`,`ハヤテ`,`トバリ`],h9=[`直線で前の車の真後ろにつくと、空気抵抗が減って伸びる。`,`ブレーキはまっすぐのうちに。曲がりながら踏むと前輪が逃げる。`,`アクセルを少し抜くと、前輪に荷重が乗って内側へ向く。`,`矢印板が光っていたら、その先は曲がりがきつい。`,`軽のナンバーは黄色。夜でもよく見える。`],g9=e=>new Promise(t=>setTimeout(t,e)),_9=()=>new Promise(e=>requestAnimationFrame(()=>e())),v9=class{engine;input=new d6;sound=new xv;hud=new e9;navi=new r9;camera=new df(56,16/9,.12,3600);drive=new _6(this.camera);cine=new b6(this.camera);cars=[];courses=[];lens=new Map;assets=new Map;worlds=new Map;world;session=null;cockpit=null;showroom=null;fly=null;mode=`boot`;time=!1;paused=!1;busy=!1;ui;layer=$(`div`);overlay=$(`div`);fadeEl=$(`div`,{class:`fade`});load;back=null;last=0;exposure=1;phase=`intro`;phaseT=0;countN=-1;holdR=0;ended=!1;viewMsg=0;autopilot=null;touchEl;at=new U;base=`./`;ver=`?v=my8xmn9h`;constructor(e,t){this.ui=t,this.engine=new y7(e);let n=$(`i`),r=$(`div`,{class:`led`},`読み込んでいます`),i=$(`p`);this.load={el:$(`div`,{class:`load on`,role:`status`},r,$(`div`,{class:`bar`},n),i),bar:n,text:r,tip:i},this.touchEl=this.makeTouch(),t.append(this.touchEl,this.hud.el,this.layer,this.overlay,this.fadeEl,this.load.el),this.input.onAction=(e,t,n)=>this.action(e,t,n),this.navi.onMove=()=>this.sound.ui(`move`);let a=()=>this.sound.unlock();addEventListener(`pointerdown`,a),addEventListener(`keydown`,a),addEventListener(`touchend`,a),addEventListener(`resize`,()=>{this.engine.resize(),this.camera.aspect=this.engine.aspect(),this.camera.updateProjectionMatrix()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.mode===`race`&&!this.paused&&this.phase===`run`&&this.pause()});let o=0,s=0;e.addEventListener(`pointerdown`,t=>{o=t.clientX,s=t.clientY,this.showroom?.dragStart(),e.setPointerCapture(t.pointerId)}),e.addEventListener(`pointermove`,e=>{this.showroom?.dragMove(e.clientX-o,e.clientY-s),o=e.clientX,s=e.clientY});for(let t of[`pointerup`,`pointercancel`])e.addEventListener(t,()=>this.showroom?.dragEnd());this.camera.aspect=this.engine.aspect()}progress(e,t){this.load.bar.style.width=`${Math.round(e*100)}%`,t&&(this.load.text.textContent=t)}async json(e){let t=await fetch(this.base+e+this.ver);if(!t.ok)throw Error(`${e} を読み込めませんでした（${t.status}）`);return await t.json()}async boot(){this.load.tip.textContent=h9[Math.floor(Math.random()*h9.length)],this.progress(.05);let[e,t]=await Promise.all([this.json(`data/cars/index.json`),this.json(`data/courses/index.json`)]);[this.cars,this.courses]=await Promise.all([Promise.all(e.map(async e=>function(e){let t=e.body??{},n=e.engine??{};return{id:e.id,name:e.name,nameEn:e.nameEn??e.id.toUpperCase(),maker:e.maker??``,makerEn:e.makerEn??``,catch:e.catch??``,description:e.description??``,model:e.model,colors:e.colors??[{id:`white`,name:`ホワイト`,base:`#e9ebee`}],body:{length:3.395,width:1.475,height:1.45,wheelbase:2.42,trackFront:1.3,trackRear:1.29,frontOverhang:.54,cgHeight:.5,mass:780,frontWeight:.61,yawInertia:.21,...t},engine:{torque:n.torque??[[1e3,60],[2e3,84],[3e3,98],[4e3,98],[5e3,90],[6e3,75],[7e3,62],[8e3,48]],idle:950,redline:7600,limiter:8e3,inertia:.09,braking:22,turboLag:.35,cylinders:3,powerPs:64,torqueKgm:10,displacement:658,...f6(n)},transmission:{final:4.9,reverse:3.2,shiftTime:.22,efficiency:.92,...f6(e.transmission??{}),gears:e.transmission?.gears??[3.4,2.05,1.39,1.03,.81]},drive:e.drive??`FF`,lsd:e.lsd??.25,tires:{radius:.281,width:.165,label:`165/55R15`,mu:1.05,stiffness:11.5,...e.tires},suspension:{rollFront:.54,rollDeg:3.2,pitchDeg:2,freq:1.9,damping:.42,...e.suspension},brakes:{maxG:1.05,front:.68,...e.brakes},aero:{cdA:.62,clA:.04,...e.aero},steering:{maxDeg:34,ratio:14,...e.steering},camera:{chaseDistance:4.9,chaseHeight:1.75,...f6(e.camera??{}),cockpit:e.camera?.cockpit??[-.33,1.13,.02]},cockpit:{face:`black`,...e.cockpit},rating:{accel:3,topSpeed:3,corner:3,stability:3,brake:3,...e.rating}}}(await this.json(`data/cars/${e}.json`)))),Promise.all(t.map(async e=>function(e){if(!Array.isArray(e.points)||e.points.length<6)throw Error(`コース「${e.id}」には制御点(points)が6つ以上必要です`);return{id:e.id,name:e.name,nameEn:e.nameEn??e.id.toUpperCase(),routeNo:e.routeNo??`K`,area:e.area??``,catch:e.catch??``,description:e.description??``,level:e.level??3,laps:e.laps??3,seed:e.seed??1,start:e.start??0,road:{width:10.5,lanes:3,shoulder:.9,maxBank:.075,...e.road},points:e.points,sections:e.sections??[],lamps:{style:`white`,spacing:35,side:`alt`,height:8.5,power:1.1,...e.lamps},signs:e.signs??[],city:{style:`office`,density:.85,near:13,neon:.6,...e.city,heights:e.city?.heights??[16,80]},decks:e.decks??[],rails:e.rails??[],landmarks:e.landmarks??[],sky:{zenith:`#06080f`,horizon:`#1a1f2c`,glow:`#54423a`,fog:.0015,...e.sky},...e.music?{music:e.music}:{}}}(await this.json(`data/courses/${e}.json`))))]),this.cars.some(e=>e.id===Y.car)||(Y.car=this.cars[0].id),this.courses.some(e=>e.id===Y.course)||(Y.course=this.courses[0].id),this.progress(.15);let n=0,r=this.cars.find(e=>e.id===Y.car),i=this.cars.filter(e=>e!==r).sort(()=>Math.random()-.5).slice(0,2),a=()=>this.progress(.15+.5*++n/(1+i.length),`車を運んでいます`);await Promise.all([y4(v4+JSON.stringify(this.courses.map(e=>e.signs))+this.cars.map(e=>e.name+e.nameEn).join(``)+`首都け0123456789自己ベスト×1000回転`),this.fetchCar(r).then(a),...i.map(e=>this.fetchFar(e).then(a))]),this.progress(.7,`コースを組み立てています`),await _9(),await _9(),await this.useWorld(Y.course),this.progress(1,`まもなく開通します`),this.startDemo(),await this.warm(),requestAnimationFrame(e=>{this.last=e,this.loop(e)}),this.sound.music(`window`),this.showTitle(),this.load.el.classList.remove(`on`),this.fetchAllCars().catch(()=>{})}far=new Map;fetching=new Map;assetsOf(e){return this.assets.get(e)??this.far.get(e)}fetchOnce(e,t){let n=this.fetching.get(e);return n||(n=t(),this.fetching.set(e,n),n.catch(()=>this.fetching.delete(e))),n}fetchCar(e){return this.fetchOnce(e.id,async()=>{this.assets.set(e.id,await _3(e,this.base,this.ver))})}fetchFar(e){return this.fetchOnce(`${e.id}/far`,async()=>{this.far.set(e.id,await v3(e,this.base,this.ver))})}async fetchAllCars(){await Promise.all(this.cars.map(e=>this.fetchFar(e)));for(let e of this.cars)await this.fetchCar(e).catch(()=>{})}songOf(e){let t=hv.filter(e=>e.race);return e.music&&gv(e.music)?e.music:t[e.seed%t.length].id}trackOf(e){let t=this.lens.get(e.id);return t||(t={track:x0.fromCourse(e)},this.lens.set(e.id,t)),t.track}async useWorld(e){let t=this.worlds.get(e);if(!t){t=new d7(this.courses.find(t=>t.id===e),this.engine.worldQuality),this.worlds.set(e,t);for(let[e,n]of this.worlds)this.worlds.size>3&&n!==t&&n!==this.world&&(n.dispose(),this.worlds.delete(e))}this.world=t,t.activate(),this.engine.post.cut()}async warm(){let e=this.engine.renderer;e.setRenderTarget(this.engine.post.scene),this.camera.updateMatrixWorld();try{await Promise.race([e.compileAsync(this.world.scene,this.camera),g9(15e3)])}catch{}e.setRenderTarget(null),this.engine.render(this.world.scene,this.camera,1/60,this.at.copy(this.camera.position),6),this.engine.post.cut(),await _9()}clearStage(){this.cockpit?.dispose(),this.cockpit=null,this.session?.dispose(),this.session=null,this.showroom?.dispose(),this.showroom=null,this.fly=null,this.autopilot=null,this.camera.clearViewOffset(),this.sound.silence()}async withFade(e,t=!1){if(!this.busy){this.busy=!0;try{this.fadeEl.classList.add(`on`),await g9(230),t&&(this.progress(.4,`コースを組み立てています`),this.load.tip.textContent=h9[Math.floor(Math.random()*h9.length)],this.load.el.classList.add(`on`),await g9(60),await _9(),await _9()),await e(),t&&(this.progress(1),this.load.el.classList.remove(`on`)),this.last=performance.now(),this.fadeEl.classList.remove(`on`)}finally{this.busy=!1}}}playerInit(){let e=this.cars.find(e=>e.id===Y.car);return{spec:e,color:e.colors.find(t=>t.id===Y.colors[e.id])??e.colors[0],assets:this.assets.get(e.id),name:`あなた`,plate:`6064`,difficulty:null,lod:!1}}rivalInits(e,t,n){let r=[...m9].sort(()=>Math.random()-.5),i=new Set(n?[`${n.spec.id}/${n.color.id}`]:[]),a=this.cars.filter(e=>this.assetsOf(e.id)).sort(()=>Math.random()-.5);return Array.from({length:e},(e,n)=>{let o=a[n%a.length],s=o.colors.filter(e=>!i.has(`${o.id}/${e.id}`)),c=(s.length?s:o.colors)[Math.floor(Math.random()*(s.length||o.colors.length))];return i.add(`${o.id}/${c.id}`),{spec:o,color:c,assets:this.assetsOf(o.id),name:r[n%r.length],plate:String(1e3+Math.floor(Math.random()*8999)),difficulty:t,skill:1-.014*n-Math.random()*.008,lod:!0}})}startDemo(){this.clearStage(),this.mode=`title`;let e=this.rivalInits(3,E0[2],null).map(e=>({...e,lod:!this.assets.has(e.spec.id)}));this.session=new sb(this.world,`demo`,99,e,this.engine.preset.light),this.session.start(),this.cine.restart(),this.cine.onCut=()=>this.engine.post.cut();for(let e=0;e<30;e++)this.session.update(1/30,null);this.cine.update(this.session,.01)}show(e,t={}){this.navi.detach();let n=[...this.layer.children];for(let e of n)e.classList.remove(`on`),setTimeout(()=>e.remove(),230);this.back=t.back??null,e&&(this.layer.append(e),e.offsetWidth,e.classList.add(`on`),this.navi.attach(e,t.first,t.lr))}popup(e,t){let n={root:this.navi.root,cur:this.navi.current,lr:this.navi.onLR,back:this.back},r=$(`div`,{class:`screen on`},$(`div`,{class:`dim hit`}),e);this.overlay.append(r),this.navi.detach(),this.navi.attach(r);let i=()=>{r.remove(),this.back=n.back,this.navi.root=n.root,this.navi.onLR=n.lr,this.navi.current=null,n.cur&&this.navi.select(n.cur,!1),t()};return this.back=i,i}keysHint(e){return $(`div`,{class:`keys`},e.map(([e,t])=>$(`span`,null,e.map(e=>$(`kbd`,null,e)),t)))}showTitle(){this.mode=`title`;let e=$(`div`,{class:`screen`},$(`div`,{class:`veil`}),$(`div`,{class:`title`},$(`h1`,{class:`logo`,"aria-label":`文字頭・K`},$(`b`,{"aria-hidden":`true`},`文字頭`),$(`span`,{class:`dot`,"aria-hidden":`true`},`・`),$(`span`,{class:`k`,"aria-hidden":`true`},$(`small`,null,`軽 660`),$(`strong`,null,`K`))),$(`p`,{class:`led`},`深夜の首都高ドライバーズ`),$(`div`,{class:`menu`},a9(`CPUと競う`,`最大5台と順位を争う`,()=>{this.time=!1,this.toGarage()}),a9(`ひとりで走る`,`自己ベストに挑む`,()=>{this.time=!0,this.toGarage()}),a9(`遊びかた`,``,()=>this.openHelp()),a9(`設定`,``,()=>this.openSettings()))),this.keysHint([[[`↑`,`↓`],`選ぶ`],[[`Enter`],`決定`]]));this.show(e)}openHelp(){this.sound.ui(`ok`);let e=()=>{};e=this.popup(function(e){let t=(...e)=>e.map(e=>$(`kbd`,null,e)),n=(e,t)=>[$(`dt`,null,e),$(`dd`,null,t)];return $(`section`,{class:`panel`},$(`h2`,null,`遊びかた`),$(`div`,{class:`scroll`},$(`dl`,{class:`help`},...n([...t(`W`),`か`,...t(`↑`)],`アクセル`),...n([...t(`S`),`か`,...t(`↓`)],`ブレーキ。止まってから押し続けるとバック`),...n([...t(`A`),...t(`D`),`か`,...t(`←`),...t(`→`)],`ハンドル`),...n(t(`Space`),`サイドブレーキ`),...n([...t(`E`),...t(`Q`)],`シフトアップ・シフトダウン（変速が手動のとき）`),...n(t(`C`),`視点を切り替える`),...n(t(`B`),`押している間だけ後ろを見る`),...n(t(`T`),`コースの向きに置き直す`),...n(t(`R`),`長押しで最初からやり直す`),...n(t(`Esc`),`一時停止`),...n(t(`M`),`音を消す`)),$(`p`,{style:`margin-top:1em`},`64馬力しかないので、コーナーで速度を落としすぎないことがいちばんの近道。前の車のすぐ後ろにつくと空気抵抗が減って伸びる。`),$(`p`,{style:`margin-top:.8em;font-size:.85em;opacity:.75`},$(`a`,{href:`./licenses.txt`,target:`_blank`,rel:`noopener`,style:`color:inherit`},`使っているライブラリと書体`))),$(`div`,{class:`row`},s9(`閉じる`,e)))}(()=>e()),()=>this.sound.ui(`back`))}openSettings(){this.sound.ui(`ok`);let e=()=>{},t=!1;e=this.popup(function(e){let t=[[`on`,`あり`],[`off`,`なし`]],n=(e,n)=>l9(t,()=>Y[e]?`on`:`off`,t=>{av({[e]:t===`on`}),n?.()}),r={high:`高`,mid:`中`,low:`低`}[e.level]??``;return $(`section`,{class:`panel`},$(`h2`,null,`設定`),$(`div`,{class:`scroll`},$(`div`,{class:`opts`},$(`span`,null,`画質`),l9([[`auto`,`自動（${r}）`],[`high`,`高`],[`mid`,`中`],[`low`,`低`]],()=>Y.quality,t=>{av({quality:t}),e.quality(t)}),$(`span`,null,`モーションブラー`),n(`motionBlur`,()=>e.quality(Y.quality)),$(`span`,null,`カメラの揺れ`),n(`cameraShake`),$(`span`,null,`変速`),l9([[`auto`,`自動`],[`manual`,`手動（E・Q）`]],()=>Y.transmission,e=>av({transmission:e})),$(`span`,null,`運転アシスト`),n(`assist`),$(`span`,null,`全体の音量`),u9(`全体の音量`,()=>Y.master,t=>{av({master:t}),e.volume()}),$(`span`,null,`エンジン音`),u9(`エンジン音`,()=>Y.engine,t=>{av({engine:t}),e.volume()}),$(`span`,null,`効果音`),u9(`効果音`,()=>Y.effects,t=>{av({effects:t}),e.volume()}),$(`span`,null,`音楽`),u9(`音楽`,()=>Y.music,t=>{av({music:t}),e.volume()}))),$(`div`,{class:`row`},s9(`閉じる`,e.close)))}({close:()=>e(),gpu:this.engine.gpu,level:this.engine.level,volume:()=>this.sound.applyVolumes(),quality:e=>{this.engine.applyQuality(e)&&(t=!0)}}),()=>{this.sound.ui(`back`),t&&this.rebuild()})}async rebuild(){this.mode===`race`?this.worldsStale=!0:await this.withFade(async()=>{this.clearStage();for(let e of this.worlds.values())e.dispose();this.worlds.clear();let e=this.mode;await this.useWorld(Y.course),e===`garage`?this.stageGarage():e===`course`||e===`rival`?(this.fly=new p9(this.world),this.mode=e):this.startDemo(),await this.warm()},!0)}worldsStale=!1;toTitle(){this.sound.ui(`back`),this.sound.duckMusic(1),this.sound.music(`window`),this.withFade(async()=>{if(this.worldsStale){this.worldsStale=!1,this.clearStage();for(let e of this.worlds.values())e.dispose();this.worlds.clear(),await this.useWorld(Y.course)}this.startDemo(),this.showTitle()})}stageGarage(){this.clearStage(),this.mode=`garage`,this.showroom=new f9(this.world,this.engine.preset.light),this.refreshCar()}refreshCar(){let e=this.playerInit();e.assets?this.showroom?.set(e.assets,e.spec,e.color):this.fetchCar(e.spec).then(()=>{this.mode===`garage`&&Y.car===e.spec.id&&this.refreshCar()},()=>{})}toGarage(e=!0){e&&this.sound.ui(`ok`),this.withFade(async()=>{this.stageGarage(),this.showCar(),await _9()})}showCar(){let e=this.cars.find(e=>e.id===Y.car),t=e=>{let t=this.cars.findIndex(e=>e.id===Y.car);av({car:this.cars[(t+e+this.cars.length)%this.cars.length].id}),this.sound.ui(`move`),this.refreshCar(),this.showroom?.spinTo(215),this.showCar()},n=o9(`この車で走る`,()=>void this.leaveGarage(e)),r=this.assets.has(e.id)?null:$(`p`,{class:`lead`,role:`status`},`この車を運んでいます…`);r&&this.fetchCar(e).then(()=>r.remove(),()=>{r.textContent=`車を読み込めませんでした。通信を確かめて、もう一度押してください。`});let i=$(`div`,{class:`screen`},$(`div`,{class:`veil`}),i9(`car`,this.time,()=>{}),$(`div`,{class:`side`},$(`div`,{class:`tabs`,role:`group`,"aria-label":`車種`},this.cars.map(n=>$(`button`,{"aria-pressed":String(n===e),on:{click:()=>{n!==e&&t(this.cars.indexOf(n)-this.cars.indexOf(e))}}},n.name))),$(`div`,{class:`scroll`,style:`display:grid;gap:clamp(8px,1.5vh,16px)`},function(e){let t=e.body.mass-68,n=(e,t,n)=>$(`div`,null,$(`dt`,null,e),$(`dd`,null,t,$(`small`,null,n)));return[$(`div`,{class:`name`},$(`p`,null,e.maker),$(`h2`,null,e.name),$(`strong`,null,e.catch)),$(`p`,{class:`lead`},e.description),$(`div`,{class:`rate`},[[`加速`,e.rating.accel],[`最高速`,e.rating.topSpeed],[`曲がりやすさ`,e.rating.corner],[`安定感`,e.rating.stability],[`ブレーキ`,e.rating.brake]].flatMap(([e,t])=>[$(`span`,null,e),d9(t)])),$(`dl`,{class:`spec`},n(`最高出力`,String(e.engine.powerPs),`PS`),n(`最大トルク`,e.engine.torqueKgm.toFixed(1),`kgm`),n(`車両重量`,String(t),`kg`),n(`排気量`,String(e.engine.displacement),`cc`),n(`駆動・変速`,e.drive,`${e.transmission.gears.length}速MT`),n(`全高`,String(Math.round(e.body.height*1e3)),`mm`))]}(e),function(e,t,n){let r=$(`span`),i=e.colors.map(e=>$(`button`,{tabindex:`-1`,title:e.name,"aria-label":e.name,style:`background:${e.base}`,on:{click:()=>{n(e.id),a()}}},e.roof?$(`i`,{style:`background:${e.roof}`}):null)),a=()=>{i.forEach((n,r)=>n.setAttribute(`aria-pressed`,String(e.colors[r].id===t()))),r.textContent=e.colors.find(e=>e.id===t())?.name??``};return a(),n9($(`div`,{class:`colors`,tabindex:`0`,role:`group`,"aria-label":`車体色`},i,r),{lr:r=>{let i=e.colors.findIndex(e=>e.id===t());n(e.colors[(i+r+e.colors.length)%e.colors.length].id),a()}})}(e,()=>Y.colors[e.id]??e.colors[0].id,t=>{av({colors:{...Y.colors,[e.id]:t}}),this.refreshCar()})),r,$(`div`,{class:`row`},n,s9(`タイトルへ`,()=>this.toTitle()))),this.keysHint([[[`←`,`→`],`車を替える`],[[`↑`],`車体色へ`],[[`Enter`],`決定`],[[`Esc`],`戻る`]]));this.show(i,{first:n,lr:t,back:()=>this.toTitle()})}async leaveGarage(e){if(!this.assets.has(e.id)){if(this.busy)return;this.busy=!0,this.progress(.5,`車を運んでいます`),this.load.el.classList.add(`on`);let t=await this.fetchCar(e).then(()=>!0,()=>!1);if(this.load.el.classList.remove(`on`),this.busy=!1,!t||this.mode!==`garage`)return}this.toCourse()}toCourse(){this.sound.ui(`ok`),this.withFade(async()=>{this.clearStage(),this.mode=`course`,await this.useWorld(Y.course),this.fly=new p9(this.world),this.showCourse(),await this.warm()})}mapSlot=$(`div`);pickT=0;showCourse(){let e=$(`div`,{class:`list`}),t=()=>[...e.children].forEach((e,t)=>e.setAttribute(`aria-pressed`,String(this.courses[t].id===Y.course))),n=$(`p`,{class:`lead`}),r=e=>{av({course:e.id}),t(),n.textContent=e.description,this.drawMap(e),clearTimeout(this.pickT),this.world.course.id!==e.id&&(this.pickT=window.setTimeout(()=>void this.previewCourse(),260))},i=this.courses.map(e=>function(e,t,n,r,i){let a=ov.bestOfCourse(e.id);return n9($(`button`,{class:`item`,"aria-pressed":String(n),on:{click:i}},(e=>S7(`svg`,{viewBox:`0 0 100 100`,class:`shield`,role:`img`,"aria-label":e},S7(`path`,{d:`M12 1h76q11 0 11 11v44q0 28-49 43Q1 84 1 56V12Q1 1 12 1z`,fill:`#eef3ee`}),S7(`path`,{d:`M13 7h74q6 0 6 6v42q0 24-43 37Q7 79 7 55V13q0-6 6-6z`,fill:`#00663a`}),Object.assign(S7(`text`,{x:50,y:63,"text-anchor":`middle`,"font-size":e.length>2?40:52,"font-weight":700,fill:`#eef3ee`,"font-family":`KBarlow,sans-serif`}),{textContent:e})))(e.routeNo),$(`b`,null,e.name),$(`em`,null,(t/1e3).toFixed(1),$(`small`,null,`km`)),$(`span`,null,e.catch,a?`　自己ベスト ${sv(a.time,2)}`:``)),{focus:r})}(e,this.trackOf(e).length,e.id===Y.course,()=>r(e),()=>{r(e),this.toRival()}));e.append(...i);let a=$(`div`,{class:`screen`},$(`div`,{class:`veil`}),i9(`course`,this.time,e=>{e===`car`&&this.toGarage()}),$(`div`,{class:`side`},$(`div`,{class:`scroll`},e),n,$(`div`,{class:`row`},o9(`このコースにする`,()=>this.toRival()),s9(`車へ戻る`,()=>this.toGarage()))),this.mapSlot,this.keysHint([]));this.show(a,{first:i[Math.max(0,this.courses.findIndex(e=>e.id===Y.course))],back:()=>this.toGarage()})}drawMap(e){let t=this.trackOf(e),n=function(e,t){let n=1e9,r=-1e9,i=1e9,a=-1e9,o=1e9,s=-1e9,c=1e9;for(let t=0;t<e.n;t++)n=Math.min(n,e.px[t]),r=Math.max(r,e.px[t]),i=Math.min(i,e.pz[t]),a=Math.max(a,e.pz[t]),o=Math.min(o,e.py[t]),s=Math.max(s,e.py[t]),c=Math.min(c,1/Math.max(1e-5,Math.abs(e.kappa[t])));let l=Math.min(372/(r-n),182/(a-i)),u=t=>(e.px[t%e.n]-(n+r)/2)*l+200,d=t=>(e.pz[t%e.n]-(i+a)/2)*l+105,f=(e,t)=>{let n=``;for(let r=e;r<=t;r+=6)n+=`${n?`L`:`M`}${u(r).toFixed(1)} ${d(r).toFixed(1)}`;return n},p=[S7(`path`,{d:f(0,e.n)+`Z`,fill:`none`,stroke:`#eef3ee`,"stroke-width":6,"stroke-linejoin":`round`})];for(let n of t)p.push(S7(`path`,{d:f(Math.round(n.from/e.ds),Math.round((n.from+n.len)/e.ds)),fill:`none`,stroke:`#0b1310`,"stroke-width":3,"stroke-dasharray":`7 5`}));let m=Math.atan2(e.tz[0],e.tx[0])*180/Math.PI;p.push(S7(`g`,{transform:`translate(${u(0)} ${d(0)}) rotate(${m})`},S7(`rect`,{x:-2.5,y:-10,width:5,height:20,fill:`#f2c200`}),S7(`path`,{d:`M9-6 20 0 9 6z`,fill:`#f2c200`})));let h=`M0 46`;for(let t=0;t<=100;t++){let n=e.py[Math.floor(t/100*(e.n-1))];h+=`L${t*4} ${(42-(n-o)/Math.max(8,s-o)*34).toFixed(1)}`}h+=`L400 46Z`;let g=(e,t)=>$(`div`,null,$(`dt`,null,e),$(`dd`,null,t));return $(`div`,{class:`map`},S7(`svg`,{viewBox:`0 0 400 210`,role:`img`,"aria-label":`コースの形`},...p),S7(`svg`,{viewBox:`0 0 400 46`,role:`img`,"aria-label":`高低差`},S7(`path`,{d:h,fill:`rgba(238,243,238,.28)`,stroke:`#eef3ee`,"stroke-width":1.5})),$(`dl`,null,g(`全長`,`${(e.length/1e3).toFixed(2)} km`),g(`高低差`,`${(s-o).toFixed(0)} m`),g(`最小半径`,`${c.toFixed(0)} m`),g(`自己ベスト`,sv(void 0,2))))}(t,e.sections.filter(e=>e.type===`tunnel`).map(e=>{let n=t.cpToS(e.from),r=t.cpToS(e.to)-n;return r<=0&&(r+=t.length),{from:n,len:r}})),r=ov.best(e.id,Y.car);n.querySelector(`dl`).lastElementChild.querySelector(`dd`).textContent=sv(r?.time,2),this.mapSlot.replaceChildren(n)}async previewCourse(){this.busy?this.pickT=window.setTimeout(()=>void this.previewCourse(),200):this.mode===`course`&&this.world.course.id!==Y.course&&(this.dimTo=0,await g9(200),this.mode===`course`?(await this.useWorld(Y.course),this.fly=new p9(this.world),this.fly.update(this.camera,.01),await this.warm(),this.dimTo=1,this.last=performance.now()):this.dimTo=1)}dimTo=1;dimV=1;async toRival(){this.sound.ui(`ok`),clearTimeout(this.pickT),this.world.course.id!==Y.course&&await this.previewCourse(),this.sound.prepare(this.songOf(this.courses.find(e=>e.id===Y.course))),this.mode=`rival`,this.showRival()}showRival(){let e=this.courses.find(e=>e.id===Y.course),t=this.cars.find(e=>e.id===Y.car),n=ub(this.world),r=$(`div`,{class:`list`}),i=()=>[...r.children].forEach((e,t)=>e.setAttribute(`aria-pressed`,String(E0[t].id===Y.difficulty))),a=o9(this.time?`走りはじめる`:`レースを始める`,()=>this.toRace());this.time||r.append(...E0.map(r=>function(e,t,n,r,i,a){return n9($(`button`,{class:`item rank`,"aria-pressed":String(r),on:{click:a}},$(`b`,null,`${e.name}（${e.title}）`),$(`em`,null,sv(t,1),$(`small`,null,`目安の1周`)),$(`span`,null,e.description,n?`　勝利 ${n}回`:``)),{focus:i})}(r,n.lapTime(n.speedProfile(t,r.grip,r.power))*1.012,ov.wins(e.id,r.id),r.id===Y.difficulty,()=>{av({difficulty:r.id}),i()},()=>{av({difficulty:r.id}),i(),this.navi.select(a)})));let o=$(`div`,{class:`opts`},...this.time?[]:[$(`span`,null,`相手の台数`),c9(()=>Y.rivals,e=>av({rivals:e}),1,5,e=>`${e}台`),$(`span`,null,`周回数`),c9(()=>Y.laps||e.laps,e=>av({laps:e}),1,10,e=>`${e}周`)],$(`span`,null,`変速`),l9([[`auto`,`自動`],[`manual`,`手動（E・Q）`]],()=>Y.transmission,e=>av({transmission:e})),$(`span`,null,`運転アシスト`),l9([[`on`,`あり`],[`off`,`なし`]],()=>Y.assist?`on`:`off`,e=>av({assist:e===`on`}))),s=$(`div`,{class:`screen`},$(`div`,{class:`veil`}),i9(`rival`,this.time,e=>e===`car`?this.toGarage():this.toCourse()),$(`div`,{class:`side`},this.time?$(`p`,{class:`lead`},`${e.name}を${t.name}で走ります。自己ベストは ${sv(ov.best(e.id,t.id)?.time)}。スタートラインを通過したところから計測します。`):$(`div`,{class:`scroll`},r),o,$(`div`,{class:`row`},a,s9(`コースへ戻る`,()=>{this.sound.ui(`back`),this.mode=`course`,this.showCourse()}))),this.mapSlot);this.drawMap(e),this.show(s,{first:this.time?a:r.children[Math.max(0,E0.findIndex(e=>e.id===Y.difficulty))],back:()=>{this.sound.ui(`back`),this.mode=`course`,this.showCourse()}})}toRace(){this.sound.ui(`ok`),this.withFade(async()=>{this.clearStage(),this.show(null),await Promise.race([Promise.all(this.cars.map(e=>this.fetchFar(e))).catch(()=>{}),g9(12e3)]);let e=this.playerInit(),t=this.courses.find(e=>e.id===Y.course),n=E0.find(e=>e.id===Y.difficulty)??E0[1],r=this.time?[e]:[e,...this.rivalInits(Y.rivals,n,e)];this.session=new sb(this.world,this.time?`time`:`race`,Y.laps||t.laps,r,this.engine.preset.light),this.session.onLap=e=>this.onLap(e.entrant.isPlayer,e.time,e.lap),this.session.onFinish=e=>{e.isPlayer&&this.onGoal()},this.cockpit=new E3(this.session.player.visual,e.spec,this.engine.preset.light,this.engine.preset.samples),this.mode=`race`,this.hud.setup(this.session),this.applyAssist(),this.beginRun(),this.drive.view=Y.view,this.drive.shakeOn=Y.cameraShake,this.cine.onCut=()=>this.engine.post.cut(),this.session.update(1/60,t6()),this.cine.restart(),this.cine.update(this.session,.01,this.session.player),await this.warm()},!0)}applyAssist(){let e=this.session.player.phys;e.assist={auto:Y.transmission===`auto`,tcs:Y.assist,abs:Y.assist,stability:Y.assist?.65:.15}}beginRun(){this.world.reset(),this.phase=`intro`,this.phaseT=0,this.countN=-1,this.ended=!1,this.paused=!1,this.holdR=0,this.hud.show(!1),this.hud.lights(-1),this.hud.bigText(null),this.input.capture=!0,this.sound.running=!0,this.touchEl.classList.toggle(`on`,matchMedia(`(pointer:coarse)`).matches),this.sound.duckMusic(1),this.sound.music(null,.5),this.sound.prepare(this.songOf(this.world.course)),this.cine.restart(),this.drive.cut(),this.back=null}toCount(){this.phase=`count`,this.phaseT=0,this.hud.show(!0),this.drive.cut(),this.engine.post.cut(),this.hud.message(this.world.course.name,2.6,``,1)}restart(){this.session&&!this.busy&&this.withFade(async()=>{let e=this.session;e.reset(),this.autopilot=null,e.player.driver=null,this.applyAssist(),this.overlay.replaceChildren(),this.show(null),this.hud.setup(e),this.beginRun(),this.toCount()})}onLap(e,t,n){if(!e||!this.session)return;let r=this.session,i=r.world.course.id,a=r.player.init.spec.id;(!this.autopilot||this.isTest)&&(ov.submit(i,a,t)?(this.sound.ui(`best`),this.hud.message(`自己ベスト ${sv(t,2)}`,3.4,`green`,3)):(this.sound.ui(`lap`),this.hud.message(`${n}周目 ${sv(t,2)}`,2.8,``,2)),r.mode===`race`&&n===r.laps-1&&setTimeout(()=>{this.session===r&&r.state===`running`&&this.hud.message(`最終周`,2.6,`red`,3)},2900))}isTest=!1;onGoal(){let e=this.session,t=e.player;this.phase=`end`,this.phaseT=0,this.hud.bigText(t.place===1?`優勝`:`${t.place}位`),this.sound.ui(t.place===1?`best`:`go`),t.place===1&&ov.win(e.world.course.id,Y.difficulty),this.autopilot=new ev(t.phys,e.line,{...E0[0],mistakes:0,band:0},1),t.phys.powerScale=1,t.driver=this.autopilot}showResult(){if(this.ended||!this.session)return;this.ended=!0,this.sound.duckMusic(.6);let e=this.session,t=e.player;this.hud.show(!1),this.hud.bigText(null),this.input.capture=!1,this.touchEl.classList.remove(`on`);for(let t of e.entrants)if(!t.finished&&e.mode===`race`){let n=e.laps*e.world.track.length-t.progress;t.finishTime=e.time+n/Math.max(15,t.progress/Math.max(1,e.time)),t.finished=!0}e.update(0,null);let n=e.mode===`race`,r=n?t.place===1?`おめでとうございます`:`1位との差 ${(t.finishTime-e.order[0].finishTime).toFixed(2)}秒`:t.lapTimes.length?`ベストラップ ${sv(t.best)}`:`計測なし`,i=o9(`もう一度走る`,()=>{this.sound.ui(`ok`),this.restart()}),a=function(e,t){let n=e.player,r=e.order[0],i=e.mode===`race`?$(`table`,null,$(`thead`,null,$(`tr`,null,$(`th`,null,`順位`),$(`th`,null,`名前`),$(`th`,null,`車`),$(`th`,{class:`n`},`タイム`),$(`th`,{class:`n`},`ベストラップ`))),$(`tbody`,null,e.order.map((e,t)=>$(`tr`,{class:e===n?`me`:``},$(`td`,null,`${t+1}`),$(`td`,null,e.init.name),$(`td`,null,e.init.spec.name),$(`td`,{class:`n`},e.finished?t===0?sv(e.finishTime,2):`+${(e.finishTime-r.finishTime).toFixed(2)}`:`走行中`),$(`td`,{class:`n`},sv(e.best,2)))))):$(`table`,null,$(`thead`,null,$(`tr`,null,$(`th`,null,`周`),$(`th`,{class:`n`},`タイム`),$(`th`,{class:`n`},`ベストとの差`))),$(`tbody`,null,n.lapTimes.length?n.lapTimes.map((e,t)=>$(`tr`,{class:e===n.best?`me`:``},$(`td`,null,`${t+1}周目`),$(`td`,{class:`n`},sv(e)),$(`td`,{class:`n`},e===n.best?`ベスト`:`+${(e-n.best).toFixed(3)}`))):$(`tr`,null,$(`td`,{colspan:`3`},`まだ1周も計測していません。スタートラインを通過すると計測が始まります。`))));return $(`section`,{class:`panel`},$(`h2`,null,t.title),$(`div`,{class:`led ${t.ledClass}`},t.led),$(`div`,{class:`scroll`},i),$(`div`,{class:`row`},t.buttons))}(e,{title:n?`${t.place}位でゴール`:`タイムアタックの記録`,led:r,ledClass:n&&t.place===1?`green`:``,buttons:[i,...n?[s9(`相手を変える`,()=>this.leaveTo(`rival`))]:[],s9(`コースを変える`,()=>this.leaveTo(`course`)),s9(`タイトルへ`,()=>this.toTitle())]});this.show($(`div`,{class:`screen`},a),{first:i,back:()=>this.toTitle()})}leaveTo(e){this.sound.ui(`ok`),this.sound.duckMusic(1),this.sound.music(`window`),this.withFade(async()=>{this.clearStage(),this.overlay.replaceChildren(),this.paused=!1,this.hud.show(!1),this.fly=new p9(this.world),this.mode=e,e===`course`?this.showCourse():this.showRival()})}pause(){if(this.mode!==`race`||this.paused||this.phase===`end`||this.busy)return;this.paused=!0,this.sound.silence(),this.sound.duckMusic(.35),this.sound.ui(`back`),this.input.capture=!1,this.touchEl.classList.remove(`on`);let e=()=>{i()},t=this.session.mode===`time`,n=[o9(`続ける`,()=>e()),s9(`最初からやり直す`,()=>{a(),this.restart()}),s9(`設定`,()=>this.openSettings()),s9(`遊びかた`,()=>this.openHelp()),t?s9(`走行を終える`,()=>{a(),this.session.state=`over`,this.phase=`end`,this.phaseT=9,this.showResult()}):s9(`レースをやめる`,()=>{a(),this.leaveTo(`rival`)})],r=!1,i=this.popup($(`section`,{class:`panel`,style:`width:min(560px,92vw)`},$(`h2`,null,`一時停止`),$(`div`,{class:`row`},n)),()=>{this.paused=!1,r||(this.sound.running=!0,this.sound.duckMusic(1),this.input.capture=!0,this.last=performance.now(),this.applyAssist(),this.drive.shakeOn=Y.cameraShake,this.engine.post.cut(),this.touchEl.classList.toggle(`on`,matchMedia(`(pointer:coarse)`).matches))}),a=()=>{r=!0,i()}}action(e,t,n){if(this.sound.unlock(),e===`mute`&&!t)this.sound.toggleMute();else if(this.navi.root!==null)e===`up`||e===`down`||e===`left`||e===`right`?this.busy||this.navi.move(e):e===`ok`&&!t?(n===`pad`||document.activeElement!==this.navi.current)&&this.navi.ok():e===`back`&&!t&&!this.busy&&this.back?.();else if(this.mode===`race`&&this.session&&!t){if(e===`pause`)this.pause();else if(this.phase===`intro`&&e===`ok`)this.toCount();else if(this.phase===`end`&&e===`ok`&&this.phaseT>.8)this.showResult();else if(e===`view`&&(this.drive.view=(this.drive.view+1)%p6.length,av({view:this.drive.view}),this.engine.post.cut(),this.hud.message(`視点 ${p6[this.drive.view]}`,1.2,``,0)),e===`shiftUp`||e===`shiftDown`){let t=this.session.player.phys;!t.assist.auto&&this.phase===`run`&&t.shift(e===`shiftUp`?1:-1)}}}makeTouch(){let e=this.input.touch,t=(t,n,r,i)=>{let a=$(`div`,{class:t},n),o=()=>{a.classList.remove(`p`),i()};a.addEventListener(`pointerdown`,t=>{t.preventDefault(),a.setPointerCapture(t.pointerId),a.classList.add(`p`),e.used=!0,r()});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])a.addEventListener(e,o);return a};return $(`div`,{class:`touch`},t(`tl`,`◀`,()=>{e.steer=-1},()=>{e.steer<0&&(e.steer=0)}),t(`tr`,`▶`,()=>{e.steer=1},()=>{e.steer>0&&(e.steer=0)}),t(`tg`,`加速`,()=>{e.throttle=1},()=>{e.throttle=0}),t(`tb`,`減速`,()=>{e.brake=1},()=>{e.brake=0}),t(`tp`,`停止`,()=>this.pause(),()=>{}))}loop=e=>{requestAnimationFrame(this.loop);let t=(e-this.last)/1e3;Y.fps60&&t<1/60-.0035||(this.last=e,t>.25&&(t=1/60),document.hidden||this.frame(J(t,.001,.05)))};frame(e){this.input.poll();let t=null,n=0,r=0,i=this.session;if(this.world.update(this.mode===`race`&&this.paused?0:e,i&&(this.mode===`race`||this.mode===`title`)?i.player.phys.s:this.fly?this.fly.s:null),this.mode===`race`&&i){this.paused||this.raceFrame(i,e);let a=i.player;t=this.at.copy(a.pos),t.y+=.75,n=i.world.layout.tunnelWeight(a.phys.s,25),r=+!this.paused}else if(this.mode===`title`&&i){i.update(e,null),this.cine.update(i,e),t=this.at.copy(this.camera.position).lerp(i.entrants[0].pos,.5),n=i.world.layout.tunnelWeight(i.entrants[0].phys.s,25),r=.8;let a=i.entrants.reduce((e,t)=>e.pos.distanceTo(this.camera.position)<t.pos.distanceTo(this.camera.position)?e:t);t.copy(a.pos),t.y+=.75}else this.showroom?(this.showroom.update(this.camera,e,innerWidth<=820),t=this.at.copy(this.showroom.pos),t.y+=.75):this.fly&&(this.fly.update(this.camera,e),n=this.world.layout.tunnelWeight(this.world.track.nearest(this.camera.position.x,this.camera.position.z,this.camera.position.y),30),r=.5);this.exposure=p0(this.exposure,1-.3*n,2.2,e),this.dimV=p0(this.dimV,this.dimTo,14,e);let a=this.engine.post;if(a.exposure=this.exposure*(this.mode===`garage`?1.45:1.16),a.fade=this.dimV<.02?0:this.dimV,a.blurScale=r,a.vignette=this.mode===`race`&&this.drive.view===2?.25:.42,i&&this.cockpit&&!this.engine.skip){let e=i.player;this.cockpit.renderMirror(this.engine.renderer,this.world.scene,e.pos,e.fwd,e.up)}this.engine.render(this.world.scene,this.camera,e,t)}raceFrame(e,t){let n=e.player,r=this.input.drive();if(this.phaseT+=t,this.phase===`intro`)e.update(t,{throttle:0,brake:1,steer:0,handbrake:0}),this.cine.update(e,t,n),this.phaseT>3.4&&this.toCount();else if(this.phase===`count`){e.update(t,{...r,direct:!1});let i=Math.floor((this.phaseT-.9)/.95);i!==this.countN&&i>=0&&(this.countN=i,i<3?(this.hud.lights(i+1),this.sound.ui(`count`)):(this.hud.lights(4),this.sound.ui(`go`),this.sound.replay(this.songOf(this.world.course)),this.phase=`run`,this.phaseT=0,e.start(),this.autopilotWanted&&(n.driver=this.autopilot=new ev(n.phys,e.line,this.autopilotWanted,9)),setTimeout(()=>this.hud.lights(-1),1100)))}else if(e.update(t,{...r,direct:!1}),this.phase===`run`){let r=this.isHeld(`KeyR`);this.holdR=r?this.holdR+t/.7:0,this.hud.holdBar(this.holdR),this.holdR>=1&&(this.holdR=0,this.hud.holdBar(0),this.restart()),this.isHeld(`KeyT`)&&n.phys.speed<14&&this.phaseT>1&&(e.rescue(),this.drive.cut(),this.engine.post.cut()),e.wrongWay>1.1?this.hud.message(`逆走しています　Tで向きを直す`,1.2,`red`,5):e.stuck>1.6?this.hud.message(`Tで路上に戻る`,1.2,`red`,4):(this.draftT=Math.max(0,this.draftT-t),n.phys.draft>.5&&(this.draftT<=0&&this.hud.message(`スリップストリーム`,1.4,`green`,0),this.draftT=7))}let i=n.phys;if(this.phase!==`intro`){let a=this.phase!==`end`&&this.drive.view===2;this.phase===`end`?this.cine.update(e,t,n):this.drive.update(n,e.world.track,t,r.lookBack);let o=134+Math.floor(e.time/60);this.hud.el.classList.toggle(`inside`,a),this.cockpit?.show(a),this.cockpit?.update(i,t,{title:this.sound.title?`♪ ${this.sound.title}`:e.world.course.name,bars:this.sound.spectrum(),clock:`${Math.floor(o/60)}:${String(o%60).padStart(2,`0`)}`}),this.hud.update(e,t,ov.best(e.world.course.id,n.init.spec.id)?.time);for(let e of i.contacts)this.drive.hit(J(e.impulse*.16,0,.8));this.phase===`end`&&this.phaseT>4.2&&this.showResult()}i.shifted&&=(this.sound.ui(`shift`),0),this.viewMsg=Math.max(0,this.viewMsg-t);let a=this.camera,o=new U().setFromMatrixColumn(a.matrixWorld,0),s=e.entrants.filter(e=>e!==n).map(e=>{let t=e.pos.clone().sub(a.position),r=t.length();return{p:e.phys,dist:r,pan:t.dot(o)/Math.max(1,r),approach:-(e.fwd.dot(t)/Math.max(1,r))*e.phys.vx+n.fwd.dot(t)/Math.max(1,r)*i.vx}}).sort((e,t)=>e.dist-t.dist).slice(0,3);this.sound.update(t,i,e.world.layout.tunnelWeight(i.s,12),this.drive.view===2,s,e.world.layout.viaductAt(i.s))}draftT=0;autopilotWanted=null;held=new Set;isHeld(e){return this.heldInit||(this.heldInit=!0,addEventListener(`keydown`,e=>this.held.add(e.code)),addEventListener(`keyup`,e=>this.held.delete(e.code)),addEventListener(`blur`,()=>this.held.clear())),this.held.has(e)}heldInit=!1;fail(e){console.error(e),this.load.el.classList.add(`on`),this.load.text.className=`led red`,this.load.text.textContent=`読み込みに失敗しました`,this.load.tip.textContent=e instanceof Error?e.message:String(e),this.load.el.append($(`button`,{class:`go`,style:`justify-self:center`,on:{click:()=>location.reload()}},`読み込み直す`))}},y9=document.getElementById(`view`),b9=document.getElementById(`ui`);function x9(e){b9.innerHTML=``;let t=document.createElement(`div`);t.className=`load on`;let n=document.createElement(`div`);n.className=`led red`,n.textContent=`このブラウザでは動きません`;let r=document.createElement(`p`);r.textContent=e,t.append(n,r),b9.append(t)}var S9=document.createElement(`canvas`).getContext(`webgl2`);if(!S9)x9(`3D表示（WebGL 2）が使えません。パソコンの新しいChrome・Edge・Safari・Firefoxで開くか、ブラウザの設定でハードウェアアクセラレーションを有効にしてください。`);else if(!S9.getExtension(`EXT_color_buffer_float`)&&!S9.getExtension(`EXT_color_buffer_half_float`))x9(`お使いのグラフィックスが必要な描画機能に対応していません。`);else{S9.getExtension(`WEBGL_lose_context`)?.loseContext();let e=null;try{e=new v9(y9,b9);let t=e;t.boot().catch(e=>t.fail(e)),location.search.includes(`debug`)&&Object.assign(globalThis,{__game:t})}catch(e){console.error(e),x9(e instanceof Error?e.message:String(e))}}