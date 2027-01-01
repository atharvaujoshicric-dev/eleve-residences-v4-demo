import{B as e,Fn as t,cr as n,ht as r,ir as i,kt as a,m,mt as s,qn as c,rr as l}from"./three.core-m_NS3mEp.js";var u=class u extends r{constructor(r,d={}){super(r),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let f=this,p=d.color===void 0?new m(8355711):new m(d.color),o=d.textureWidth||512,h=d.textureHeight||512,g=d.clipBias||0,_=d.shader||u.ReflectorShader,v=d.multisample===void 0?4:d.multisample,y=new a,b=new l,x=new l,S=new l,C=new s,w=new l(0,0,-1),T=new i,E=new l,D=new l,O=new i,k=new s,A=new n(o,h,{samples:v,type:e}),j=new t({name:_.name===void 0?`unspecified`:_.name,uniforms:c.clone(_.uniforms),fragmentShader:_.fragmentShader,vertexShader:_.vertexShader});j.uniforms.tDiffuse.value=A.texture,j.uniforms.color.value=p,j.uniforms.textureMatrix.value=k,this.material=j,this.onBeforeRender=function(e,t,n){let r=this.getReflectionCamera(n);if(x.setFromMatrixPosition(f.matrixWorld),S.setFromMatrixPosition(n.matrixWorld),C.extractRotation(f.matrixWorld),b.set(0,0,1),b.applyMatrix4(C),E.subVectors(x,S),E.dot(b)>0&&this.forceUpdate===!1)return;E.reflect(b).negate(),E.add(x),C.extractRotation(n.matrixWorld),w.set(0,0,-1),w.applyMatrix4(C),w.add(S),D.subVectors(x,w),D.reflect(b).negate(),D.add(x),r.position.copy(E),r.up.set(0,1,0),r.up.applyMatrix4(C),r.up.reflect(b),r.lookAt(D),r.far=n.far,r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix),r.projectionMatrix.elements[8]*=-1,r.projectionMatrix.elements[12]*=-1,k.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),k.multiply(r.projectionMatrix),k.multiply(r.matrixWorldInverse),k.multiply(f.matrixWorld),y.setFromNormalAndCoplanarPoint(b,x),y.applyMatrix4(r.matrixWorldInverse),T.set(y.normal.x,y.normal.y,y.normal.z,y.constant);let i=r.projectionMatrix;r.isOrthographicCamera?(O.x=(Math.sign(T.x)+i.elements[8])/i.elements[0],O.y=(Math.sign(T.y)+i.elements[9])/i.elements[5],O.z=-n.far,O.w=1):(O.x=(Math.sign(T.x)+i.elements[8])/i.elements[0],O.y=(Math.sign(T.y)+i.elements[9])/i.elements[5],O.z=-1,O.w=(1+i.elements[10])/i.elements[14]),T.multiplyScalar(2/T.dot(O)),i.elements[2]=T.x,i.elements[6]=T.y,r.isOrthographicCamera?(i.elements[10]=T.z-g,i.elements[14]=T.w-1):(i.elements[10]=T.z+1-g,i.elements[14]=T.w),f.visible=!1;let a=e.getRenderTarget(),m=e.xr.enabled,s=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(A),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,r),e.xr.enabled=m,e.shadowMap.autoUpdate=s,e.setRenderTarget(a);let c=n.viewport;c!==void 0&&e.state.viewport(c),f.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),f.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};u.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var d={moveX:{label:`Move left / right`,kind:`axis`},moveY:{label:`Move forward / back`,kind:`axis`},turnX:{label:`Turn`,kind:`axis`},primary:{label:`Primary: open door / go`,kind:`button`},secondary:{label:`Secondary: cancel / back`,kind:`button`},menu:{label:`Menu: exit VR`,kind:`button`},view:{label:`View: recenter`,kind:`button`},prev:{label:`Previous room`,kind:`button`},next:{label:`Next room`,kind:`button`},up:{label:`D-pad up`,kind:`button`},down:{label:`D-pad down`,kind:`button`},left:{label:`D-pad left`,kind:`button`},right:{label:`D-pad right`,kind:`button`}},f={moveX:{axis:0},moveY:{axis:1},turnX:{axis:2},primary:{button:0},secondary:{button:1},menu:{button:9},view:{button:8},prev:{button:4},next:{button:5},up:{button:12},down:{button:13},left:{button:14},right:{button:15}},p=.5;function o(e,t,n){let r=Math.hypot(e,t);if(r<=n)return[0,0];let i=Math.min(1,(r-n)/(1-n))/r;return[e*i,t*i]}var h=class{constructor({getGamepads:e=()=>[],storage:t=null,now:n=()=>performance.now()}={}){this.getGamepads=e,this.storage=t,this.now=n,this.cfg={deadzone:.18,bindings:structuredClone(f),offsets:{}},this.load(),this.reset(),this.listeners=new Set,this.capture=null,this.known=new Set}load(){try{let e=this.storage&&JSON.parse(this.storage.getItem(`flat.pad`)||`null`);e&&(this.cfg={...this.cfg,...e,bindings:{...structuredClone(f),...e.bindings||{}}})}catch{}}save(){try{this.storage&&this.storage.setItem(`flat.pad`,JSON.stringify(this.cfg))}catch{}}resetBindings(){this.cfg.bindings=structuredClone(f),this.save()}setDeadzone(e){this.cfg.deadzone=Math.min(.6,Math.max(.02,e)),this.save()}on(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(e){this.listeners.forEach(t=>t(e))}reset(){this.axes={moveX:0,moveY:0,turnX:0},this.held={},this.releasedAt={},this.pressed=new Set}pads(){return[...this.getGamepads()||[]].filter(e=>e&&e.connected!==!1)}get connected(){return this.pads().length>0}info(){return this.pads().map(e=>({id:e.id,index:e.index,mapping:e.mapping||`non-standard`,buttons:e.buttons.length,axes:e.axes.length}))}startCapture(e,t){let n=this.pads().map(e=>({b:e.buttons.map(e=>e.pressed||e.value>p),a:[...e.axes]}));this.capture={action:e,done:t,base:n,t0:this.now()}}cancelCapture(){this.capture=null}_captureStep(e){let t=this.capture;if(this.now()-t.t0<250)return;let n=d[t.action].kind;for(let[r,i]of e.entries()){let e=t.base[r]||{b:[],a:[]};if(n===`button`){let n=i.buttons.findIndex((t,n)=>(t.pressed||t.value>p)&&!e.b[n]);if(n>=0)return this._bind(t,{button:n})}let a=i.axes.findIndex((t,n)=>Math.abs(t-(e.a[n]||0))>.6);if(a>=0)return this._bind(t,n===`axis`?{axis:a}:{axis:a,sign:Math.sign(i.axes[a])})}}_bind(e,t){this.cfg.bindings[e.action]=t,this.save(),this.capture=null,e.done&&e.done(t)}calibrate(){let e={};for(let t of this.pads())t.axes.forEach((t,n)=>{Math.abs(t)<.35&&Math.abs(t)>=Math.abs(e[n]||0)&&(e[n]=t)});return this.cfg.offsets=e,this.save(),e}_axis(e,t){let n=e.axes[t];if(n===void 0||Number.isNaN(n))return 0;let r=this.cfg.offsets[t]||0;return Math.max(-1,Math.min(1,n-r))}_btn(e,t){if(!t)return!1;if(t.button!==void 0){let n=e.buttons[t.button];return!!n&&(n.pressed||n.value>p)}if(t.axis!==void 0){let n=this._axis(e,t.axis);return t.sign?n*t.sign>p:Math.abs(n)>p}return!1}poll(){let e=this.pads(),t=new Set(e.map(e=>e.index+`:`+e.id));for(let e of t)this.known.has(e)||this.emit({type:`connect`,id:e});for(let e of this.known)t.has(e)||(this.emit({type:`disconnect`,id:e}),this.reset());if(this.known=t,this.pressed=new Set,!e.length)return this.reset(),this.snapshot(!1);if(this.capture)return this._captureStep(e),this.snapshot(!0);let n=this.cfg.bindings,r={moveX:0,moveY:0,turnX:0};for(let t of e)for(let e of[`moveX`,`moveY`,`turnX`]){let i=n[e]&&n[e].axis;if(i===void 0)continue;let a=this._axis(t,i);Math.abs(a)>Math.abs(r[e])&&(r[e]=a)}let[i,a]=o(r.moveX,r.moveY,this.cfg.deadzone),[m]=o(r.turnX,0,this.cfg.deadzone);this.axes={moveX:i,moveY:a,turnX:m};let s=this.now();for(let[t,r]of Object.entries(d)){if(r.kind!==`button`)continue;let i=e.some(e=>this._btn(e,n[t]));i&&!this.held[t]&&s-(this.releasedAt[t]??-1e9)>=60&&this.pressed.add(t),!i&&this.held[t]&&(this.releasedAt[t]=s),this.held[t]=i?this.held[t]||this.pressed.has(t):!1}return this.snapshot(!0)}snapshot(e){return{connected:e,axes:{...this.axes},pressed:this.pressed,held:{...this.held}}}rumble(e=60,t=.5){for(let n of this.pads()){let r=n.vibrationActuator;r&&r.playEffect&&r.playEffect(`dual-rumble`,{duration:e,strongMagnitude:t,weakMagnitude:t}).catch(()=>{})}}};export{h as n,u as r,d as t};