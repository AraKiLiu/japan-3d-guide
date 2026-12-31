const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./accents-DVyvzAB7.js","./accents-Bn7Q-1ee.js","./parts-C8UbgmU9.js","./three.core-DxYsnfCb.js","./sights-D_h114p7.js","./anime-D3LkP1y7.js","./city--aOBGb6l.js","./fest-scene-CbI7mzQC.js","./classic-build-DrTla4hO.js","./shrine-plan-Dg7Xf35s.js","./shrine-look-q4HVSunV.js","./temple-plan-Dgt3SIyo.js","./meisho-r5-BJjZ02v4.js","./classic-city-CEXrrSqQ.js","./classic-nature-v9WOmsWm.js","./garden-plan-DE2V8oNn.js","./classic-town-Bbkct30c.js","./onsen-plan-Bw9dyZ_f.js","./street-plan-dt4bI9Dj.js","./onsen-street-plan-PTZjfh3H.js","./extra-DmKbg-jB.js","./fest-scene-JuSq5wRL.js","./fest-special-CmZDJvSZ.js","./fire-Cmf3TXYI.js","./floats-COJ8Z43i.js","./garden-plan-BdseFDqd.js","./journey-R0_QNgTr.js","./meibutsu-1kc1e3hL.js","./meisho-r5-DytcAvCL.js","./meisho-r6-WQe4TW8L.js","./museums-B7h4K29r.js","./oldhall-N6p-wbAw.js","./onsen-plan-DyY76Itd.js","./onsen-street-plan-AVxDOhm1.js","./parks-DZXXkceu.js","./parts-CsKwWhsy.js","./people-BmyLNfRH.js","./shrine-look-DdKE6BRK.js","./shrine-plan-D_DQYbqh.js","./sights-BdfKchns.js","./signature-Ccr6Gl4r.js","./signature2-CnTDegX1.js","./signature3-BZU-WxNa.js","./signature4-BhzWGsDM.js","./signature5-DvUbdGpr.js","./signature6-bnRQSlP1.js","./signature7-_jMbsCLX.js","./ski-resort-9Lp3DoJy.js","./sky-B9Lv4T0r.js","./station-kit-o-8EnkXn.js","./station-kit-CbiAUykv.js","./street-plan-C2INojtF.js","./temple-plan-CVbmExv7.js","./transit-city-BfCG_Fxn.js","./transit-city-C3zdoXWT.js","./transit-port-8nw8HpFM.js","./transit-port-DAghVVzJ.js","./transit-Dyp6fVix.js","./winter-lights-eWU6Hqt0.js"])))=>i.map(i=>d[i]);
import{n as e,t}from"./snow-bgexxbwR.js";import{t as n}from"./preload-helper-DclECHGd.js";import{$ as r,$n as i,At as a,B as o,Bn as s,C as c,D as l,E as u,Et as d,F as f,H as p,Hn as m,In as h,Jn as g,K as _,Kn as v,L as y,Ln as b,M as x,Mn as S,O as C,On as w,P as T,Pn as E,Q as D,Qn as O,Rn as k,S as ee,Sn as A,T as te,Vn as j,Wn as ne,Xn as M,Y as N,Yn as re,Z as ie,Zn as P,_ as F,a as ae,ar as I,at as L,b as oe,bt as se,cn as ce,cr as le,ct as R,dr as z,dt as ue,er as de,et as fe,f as pe,fr as me,ft as he,g as ge,gt as _e,h as ve,hn as ye,i as be,ir as xe,it as B,j as Se,jt as Ce,kn as we,ln as Te,lr as Ee,lt as De,m as V,mn as Oe,mt as ke,n as Ae,nr as je,nt as Me,o as Ne,or as Pe,ot as Fe,pn as Ie,pt as H,q as Le,qn as Re,r as ze,rr as Be,rt as Ve,sn as U,sr as He,st as W,tr as G,tt as Ue,u as We,un as Ge,ur as Ke,ut as qe,v as Je,vt as Ye,w as Xe,wn as Ze,wt as Qe,xn as $e,y as et,yt as tt,z as K,zn as nt}from"./three.core-DxYsnfCb.js";function rt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function it(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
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
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
#include <cube_uv_reflection_fragment>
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
#include <cube_uv_reflection_fragment>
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
#include <cube_uv_reflection_fragment>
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
}`},J={common:{diffuse:{value:new V(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new M(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new P},probesMax:{value:new P},probesResolution:{value:new P}},points:{diffuse:{value:new V(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new V(16777215)},opacity:{value:1},center:{value:new M(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},at={basic:{uniforms:Ee([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:Ee([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:Ee([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:Ee([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:Ee([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new V(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:Ee([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:Ee([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:Ee([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:Ee([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:Ee([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:Ee([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:Ee([J.common,J.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:Ee([J.lights,J.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};at.physical={uniforms:Ee([at.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new M(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new M},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new M},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var ot={r:0,b:0,g:0},st=new L,ct=new B;ct.set(-1,0,0,0,1,0,0,0,1);function lt(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new Fe(new be(1,1,1),new Ze({name:`BackgroundCubeMaterial`,uniforms:je(at.backgroundCube.uniforms),vertexShader:at.backgroundCube.vertexShader,fragmentShader:at.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(st.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ct),l.material.toneMapped=ve.getTransfer(i.colorSpace)!==A,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Fe(new se(2,2),new Ze({name:`BackgroundMaterial`,uniforms:je(at.background.uniforms),vertexShader:at.background.vertexShader,fragmentShader:at.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ve.getTransfer(i.colorSpace)!==A,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ot,He(e)),n.buffers.color.setClear(ot.r,ot.g,ot.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ut(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function dt(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function ft(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function pt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new tt,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var mt=4,ht=6,gt=20,_t=256,vt=new _e,yt=new V,bt=null,xt=0,St=0,Ct=!1,wt=new P,Tt=new P,Et=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=wt}=i;bt=this._renderer.getRenderTarget(),xt=this._renderer.getActiveCubeFace(),St=this._renderer.getActiveMipmapLevel(),Ct=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(bt,xt,St),this._renderer.xr.enabled=Ct,e.scissorTest=!1,kt(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bt=this._renderer.getRenderTarget(),xt=this._renderer.getActiveCubeFace(),St=this._renderer.getActiveMipmapLevel(),Ct=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ie,minFilter:ie,generateMipmaps:!1,type:o,format:a,colorSpace:fe,depthBuffer:!1},r=Ot(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ot(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Dt(r)),this._blurMaterial=jt(r,e,t),this._ggxMaterial=At(r,e,t)}return r}_compileMaterial(e){let t=new Fe(new Ne,e);this._renderer.compile(t,vt)}_sceneToCubeUV(e,t,n,r,i){let a=new Ye(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(yt),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Fe(new be,new W({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(yt),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;kt(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nt()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mt());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;kt(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,vt)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-mt?n-d+mt:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,kt(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,vt),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,kt(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,vt)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];kt(t,3*l*(r>this._lodMax-mt?r-this._lodMax+mt:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,vt)}};function Dt(e){let t=[],n=[],r=e,i=e-mt+1+ht;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?Tt.set(1,r,n):e===1?Tt.set(-n,1,-r):e===2?Tt.set(-n,r,1):e===3?Tt.set(-1,r,-n):e===4?Tt.set(-n,-1,r):Tt.set(n,r,-1),Tt.toArray(l,(e*6+t)*3)}}let u=new Ne;u.setAttribute(`position`,new ae(c,3)),u.setAttribute(`outputDirection`,new ae(l,3)),n.push(new Fe(u,null)),r>mt&&r--}return{lodMeshes:n,sizeLods:t}}function Ot(e,t,n){let r=new de(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function kt(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function At(e,t,n){return new Ze({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:_t,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Pt(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function jt(e,t,n){return new Ze({name:`SphericalGaussianBlur`,defines:{SAMPLES:gt,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Pt(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Mt(){return new Ze({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Pt(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Nt(){return new Ze({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pt(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Pt(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ft=class extends de{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new oe(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new be(5,5,5),i=new Ze({name:`CubemapFromEquirect`,uniforms:je(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Fe(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ie),new Je(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function It(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Ft(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Et(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Et(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Lt(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&me(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Rt(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function c(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function l(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function u(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let c=new(i.count>=65535?s:nt)(n,1);c.version=o;let l=a.get(e);l&&t.remove(l),a.set(e,c)}function d(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&u(e)}else u(e);return a.get(e)}return{get:c,update:l,getWireframeAttribute:d}}function zt(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Bt(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:I(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Vt(e,t,n){let r=new WeakMap,i=new O;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new Xe(g,m,h,u);_.type=f,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new M(m,h)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ht(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ut={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Wt(e,t,n,r,i,a){let s=new de(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=new Ne;u.setAttribute(`position`,new T([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new T([0,2,0,0,2,0],2));let d=new Te({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Fe(u,d),p=new _e(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=s.width,n=s.height;y.length>0&&c===null&&(c=new de(t,n,{type:o,depthBuffer:!1,stencilBuffer:!1}),l=new de(t,n,{type:o,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(s),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=s,r=c;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===c?l:c))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ve.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ut[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Gt=new E,Kt=new C(1,1),qt=new Xe,Jt=new c,Yt=new oe,Xt=[],Zt=[],Qt=new Float32Array(16),$t=new Float32Array(9),en=new Float32Array(4);function tn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Xt[i];if(a===void 0&&(a=new Float32Array(i),Xt[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function nn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function rn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function an(e,t){let n=Zt[t];n===void 0&&(n=new Int32Array(t),Zt[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function on(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2fv(this.addr,t),rn(n,t)}}function cn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(nn(n,t))return;e.uniform3fv(this.addr,t),rn(n,t)}}function ln(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4fv(this.addr,t),rn(n,t)}}function un(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),rn(n,t)}else{if(nn(n,r))return;en.set(r),e.uniformMatrix2fv(this.addr,!1,en),rn(n,r)}}function dn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),rn(n,t)}else{if(nn(n,r))return;$t.set(r),e.uniformMatrix3fv(this.addr,!1,$t),rn(n,r)}}function fn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),rn(n,t)}else{if(nn(n,r))return;Qt.set(r),e.uniformMatrix4fv(this.addr,!1,Qt),rn(n,r)}}function pn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2iv(this.addr,t),rn(n,t)}}function hn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nn(n,t))return;e.uniform3iv(this.addr,t),rn(n,t)}}function gn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4iv(this.addr,t),rn(n,t)}}function _n(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2uiv(this.addr,t),rn(n,t)}}function yn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nn(n,t))return;e.uniform3uiv(this.addr,t),rn(n,t)}}function bn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4uiv(this.addr,t),rn(n,t)}}function xn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Kt.compareFunction=n.isReversedDepthBuffer()?518:515,a=Kt):a=Gt,n.setTexture2D(t||a,i)}function Sn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Jt,i)}function Cn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Yt,i)}function wn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||qt,i)}function Tn(e){switch(e){case 5126:return on;case 35664:return sn;case 35665:return cn;case 35666:return ln;case 35674:return un;case 35675:return dn;case 35676:return fn;case 5124:case 35670:return pn;case 35667:case 35671:return mn;case 35668:case 35672:return hn;case 35669:case 35673:return gn;case 5125:return _n;case 36294:return vn;case 36295:return yn;case 36296:return bn;case 35678:case 36198:case 36298:case 36306:case 35682:return xn;case 35679:case 36299:case 36307:return Sn;case 35680:case 36300:case 36308:case 36293:return Cn;case 36289:case 36303:case 36311:case 36292:return wn}}function En(e,t){e.uniform1fv(this.addr,t)}function Dn(e,t){let n=tn(t,this.size,2);e.uniform2fv(this.addr,n)}function On(e,t){let n=tn(t,this.size,3);e.uniform3fv(this.addr,n)}function kn(e,t){let n=tn(t,this.size,4);e.uniform4fv(this.addr,n)}function An(e,t){let n=tn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function jn(e,t){let n=tn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Mn(e,t){let n=tn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Nn(e,t){e.uniform1iv(this.addr,t)}function Pn(e,t){e.uniform2iv(this.addr,t)}function Fn(e,t){e.uniform3iv(this.addr,t)}function In(e,t){e.uniform4iv(this.addr,t)}function Ln(e,t){e.uniform1uiv(this.addr,t)}function Rn(e,t){e.uniform2uiv(this.addr,t)}function zn(e,t){e.uniform3uiv(this.addr,t)}function Bn(e,t){e.uniform4uiv(this.addr,t)}function Vn(e,t,n){let r=this.cache,i=t.length,a=an(n,i);nn(r,a)||(e.uniform1iv(this.addr,a),rn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Kt:Gt;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Hn(e,t,n){let r=this.cache,i=t.length,a=an(n,i);nn(r,a)||(e.uniform1iv(this.addr,a),rn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Jt,a[e])}function Un(e,t,n){let r=this.cache,i=t.length,a=an(n,i);nn(r,a)||(e.uniform1iv(this.addr,a),rn(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Yt,a[e])}function Wn(e,t,n){let r=this.cache,i=t.length,a=an(n,i);nn(r,a)||(e.uniform1iv(this.addr,a),rn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||qt,a[e])}function Gn(e){switch(e){case 5126:return En;case 35664:return Dn;case 35665:return On;case 35666:return kn;case 35674:return An;case 35675:return jn;case 35676:return Mn;case 5124:case 35670:return Nn;case 35667:case 35671:return Pn;case 35668:case 35672:return Fn;case 35669:case 35673:return In;case 5125:return Ln;case 36294:return Rn;case 36295:return zn;case 36296:return Bn;case 35678:case 36198:case 36298:case 36306:case 35682:return Vn;case 35679:case 36299:case 36307:return Hn;case 35680:case 36300:case 36308:case 36293:return Un;case 36289:case 36303:case 36311:case 36292:return Wn}}var Kn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tn(t.type)}},qn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gn(t.type)}},Jn=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Yn=/(\w+)(\])?(\[|\.)?/g;function Xn(e,t){e.seq.push(t),e.map[t.id]=t}function Zn(e,t,n){let r=e.name,i=r.length;for(Yn.lastIndex=0;;){let a=Yn.exec(r),o=Yn.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Xn(n,l===void 0?new Kn(s,e,t):new qn(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Jn(s),Xn(n,e)),n=e}}}var Qn=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Zn(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function $n(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var er=37297,tr=0;function nr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var rr=new B;function ir(e){ve._getMatrix(rr,ve.workingColorSpace,e);let t=`mat3( ${rr.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(e)){case Ue:return[t,`LinearTransferOETF`];case A:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ar(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+nr(e.getShaderSource(t),r)}return i}function or(e,t){let n=ir(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var sr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function cr(e,t){let n=sr[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var lr=new P;function ur(){return ve.getLuminanceCoefficients(lr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${lr.x.toFixed(4)}, ${lr.y.toFixed(4)}, ${lr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function dr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(mr).join(`
`)}function fr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function pr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function mr(e){return e!==``}function hr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _r=/^[ \t]*#include +<([\w\d./]+)>/gm;function vr(e){return e.replace(_r,br)}var yr=new Map;function br(e,t){let n=q[t];if(n===void 0){let e=yr.get(t);if(e!==void 0)n=q[e],z(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return vr(n)}var xr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sr(e){return e.replace(xr,Cr)}function Cr(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function wr(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Tr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Er(e){return Tr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Dr={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Or(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Dr[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var kr={302:`ENVMAP_MODE_REFRACTION`};function Ar(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:kr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var jr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Mr(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:jr[e.combine]||`ENVMAP_BLENDING_NONE`}function Nr(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Pr(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Er(n),l=Or(n),u=Ar(n),d=Mr(n),f=Nr(n),p=dr(n),m=fr(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(mr).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(mr).join(`
`),_.length>0&&(_+=`
`)):(g=[wr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(mr).join(`
`),_=[wr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:cr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,or(`linearToOutputTexel`,n.outputColorSpace),ur(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(mr).join(`
`)),o=vr(o),o=hr(o,n),o=gr(o,n),s=vr(s),s=hr(s,n),s=gr(s,n),o=Sr(o),s=Sr(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=$n(i,i.VERTEX_SHADER,y),S=$n(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=ar(i,x,`vertex`),n=ar(i,S,`fragment`);I(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Qn(i,h),T=pr(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,er)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=tr++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Fr=0,Ir=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lr(e),t.set(e,n)),n}},Lr=class{constructor(e){this.id=Fr++,this.code=e,this.usedTimes=0}};function Rr(e){return e===1030||e===37490||e===36285}function zr(e,t,n,r,i,a){let o=new Le,s=new Ir,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,ee;if(C){let e=at[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,ee=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=h.isInstancedMesh===!0,ne=h.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,re=!!x,ie=!!i.aoMap,P=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,I=!!i.displacementMap,L=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,R=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=ce&&!!i.anisotropyMap,he=le&&!!i.clearcoatMap,ge=le&&!!i.clearcoatNormalMap,_e=le&&!!i.clearcoatRoughnessMap,ye=de&&!!i.iridescenceMap,be=de&&!!i.iridescenceThicknessMap,xe=fe&&!!i.sheenColorMap,B=fe&&!!i.sheenRoughnessMap,Se=!!i.specularMap,Ce=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=pe&&!!i.transmissionMap,Ee=pe&&!!i.thicknessMap,De=!!i.gradientMap,V=!!i.alphaMap,Oe=i.alphaTest>0,ke=!!i.alphaHash,Ae=!!i.extensions,je=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(je=e.toneMapping);let Me={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ne,batchingColor:ne&&h._colorsTexture!==null,instancing:j,instancingColor:j&&h.instanceColor!==null,instancingMorph:j&&h.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapCubeUVHeight:S,aoMap:ie,lightMap:P,bumpMap:F,normalMap:ae,displacementMap:I,emissiveMap:L,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&Rr(i.normalMap.format),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:me,clearcoat:le,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,dispersion:R,retroreflection:ue,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:fe,sheenColorMap:xe,sheenRoughnessMap:B,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:pe,transmissionMap:Te,thicknessMap:Ee,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:V,alphaTest:Oe,alphaHash:ke,combine:i.combine,mapUv:M&&m(i.map.channel),aoMapUv:ie&&m(i.aoMap.channel),lightMapUv:P&&m(i.lightMap.channel),bumpMapUv:F&&m(i.bumpMap.channel),normalMapUv:ae&&m(i.normalMap.channel),displacementMapUv:I&&m(i.displacementMap.channel),emissiveMapUv:L&&m(i.emissiveMap.channel),metalnessMapUv:oe&&m(i.metalnessMap.channel),roughnessMapUv:se&&m(i.roughnessMap.channel),anisotropyMapUv:me&&m(i.anisotropyMap.channel),clearcoatMapUv:he&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:B&&m(i.sheenRoughnessMap.channel),specularMapUv:Se&&m(i.specularMap.channel),specularColorMapUv:Ce&&m(i.specularColorMap.channel),specularIntensityMapUv:we&&m(i.specularIntensityMap.channel),transmissionMapUv:Te&&m(i.transmissionMap.channel),thicknessMapUv:Ee&&m(i.thicknessMap.channel),alphaMapUv:V&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(M||V),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&ve.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&ve.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ae&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=at[t];n=j.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Pr(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Br(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Vr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Hr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ur(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Vr),r.length>1&&r.sort(t||Hr),i.length>1&&i.sort(t||Hr)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Wr(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ur,e.set(t,[i])):n>=r.length?(i=new Ur,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Gr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new P,color:new V};break;case`SpotLight`:n={position:new P,direction:new P,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new P,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new P,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new P,halfWidth:new P,halfHeight:new P}}return e[t.id]=n,n}}}function Kr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new M};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new M};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new M,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var qr=0;function Jr(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Yr(e){let t=new Gr,n=Kr(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new P);let i=new P,a=new L,o=new L;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Jr);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=qr++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Xr(e){let t=new Yr(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Zr(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Xr(e),t.set(n,[a])):r>=i.length?(a=new Xr(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Qr=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$r=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ei=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],ti=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],ni=new L,ri=new P,ii=new P;function ai(e,t,n){let r=new y,i=new M,a=new M,s=new O,c=new R,l=new De,d={},p=n.maxTextureSize,m={0:1,1:0,2:2},h=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new M},radius:{value:4}},vertexShader:Qr,fragmentShader:$r}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new Ne;_.setAttribute(`position`,new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Fe(_,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),h=e.state;h.setBlending(0),h.buffers.depth.getReversed()===!0?h.buffers.color.setClear(0,0,0,0):h.buffers.color.setClear(1,1,1,1),h.buffers.depth.setTest(!0),h.setScissorTest(!1);let g=S!==this.type;g&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,d=t.length;l<d;l++){let d=t[l],m=d.shadow;if(m===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(m.autoUpdate===!1&&m.needsUpdate===!1)continue;i.copy(m.mapSize);let _=m.getFrameExtents();i.multiply(_),a.copy(m.mapSize),(i.x>p||i.y>p)&&(i.x>p&&(a.x=Math.floor(p/_.x),i.x=a.x*_.x,m.mapSize.x=a.x),i.y>p&&(a.y=Math.floor(p/_.y),i.y=a.y*_.y,m.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(m.camera._reversedDepth=y,m.map===null||g===!0){if(m.map!==null&&(m.map.depthTexture!==null&&(m.map.depthTexture.dispose(),m.map.depthTexture=null),m.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}m.map=new de(i.x,i.y,{format:U,type:o,minFilter:ie,magFilter:ie,generateMipmaps:!1}),m.map.texture.name=d.name+`.shadowMap`,m.map.depthTexture=new C(i.x,i.y,f),m.map.depthTexture.name=d.name+`.shadowMapDepth`,m.map.depthTexture.format=u,m.map.depthTexture.compareFunction=null,m.map.depthTexture.minFilter=he,m.map.depthTexture.magFilter=he}else d.isPointLight?(m.map=new Ft(i.x),m.map.depthTexture=new et(i.x,v)):(m.map=new de(i.x,i.y),m.map.depthTexture=new C(i.x,i.y,v)),m.map.depthTexture.name=d.name+`.shadowMap`,m.map.depthTexture.format=u,this.type===1?(m.map.depthTexture.compareFunction=y?518:515,m.map.depthTexture.minFilter=ie,m.map.depthTexture.magFilter=ie):(m.map.depthTexture.compareFunction=null,m.map.depthTexture.minFilter=he,m.map.depthTexture.magFilter=he);m.camera.updateProjectionMatrix()}m.map.isWebGLCubeRenderTarget!==!0&&(m.map.width!==i.x||m.map.height!==i.y)&&m.map.setSize(i.x,i.y);let b=m.map.isWebGLCubeRenderTarget?6:m.getViewportCount();d.isPointLight!==!0&&m.updateMatrices(d,c);for(let t=0;t<b;t++){let i=m.getCamera(t);if(d.isPointLight){let e=m.camera,n=m.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ri.setFromMatrixPosition(d.matrixWorld),e.position.copy(ri),ii.copy(e.position),ii.add(ei[t]),e.up.copy(ti[t]),e.lookAt(ii),e.updateMatrixWorld(),n.makeTranslation(-ri.x,-ri.y,-ri.z),ni.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),m._frustum.setFromProjectionMatrix(ni,e.coordinateSystem,e.reversedDepth)}if(m.map.isWebGLCubeRenderTarget)e.setRenderTarget(m.map,t),e.clear();else{t===0&&(e.setRenderTarget(m.map),e.clear());let n=m.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),h.viewport(s)}r=m.getFrustum(t),E(n,c,i,d,this.type)}m.isPointLightShadow!==!0&&this.type===3&&w(m,c),m.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(l,d,m)};function w(n,r){let a=t.update(b);h.defines.VSM_SAMPLES!==n.blurSamples&&(h.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new de(i.x,i.y,{format:U,type:o}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),h.uniforms.shadow_pass.value=n.map.depthTexture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,h,b,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,g,b,null)}function T(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=T(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=T(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)E(c[e],i,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function oi(e,t){function n(){let t=!1,n=new O,r=null,i=new O(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ye[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,k=null,ee=null,A=null,te=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),ne=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),ne=M>=1);let re=null,ie={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),ae=new O().fromArray(P),L=new O().fromArray(F);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ce(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),ce(e.CULL_FACE),pe(0);function ce(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function R(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function z(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(ce(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:I(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:I(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:I(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:I(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function _e(t){t!==ee&&(ne&&e.lineWidth(t),ee=t)}function ve(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(A!==n||te!==r)&&(A=n,te=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function be(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+j-1),re!==t&&(e.activeTexture(t),re=t)}function B(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+j-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function Se(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Ie(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))}function H(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Le(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,k=null,ee=null,A=null,te=null,ae.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ce,disable:le,bindFramebuffer:R,drawBuffers:z,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:be,activeTexture:xe,bindTexture:B,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:je,texImage3D:Me,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:H,uniformBlockBinding:Le,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Fe,viewport:Ie,reset:Re}}function si(e,t,n,i,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new M,f=new WeakMap,p=new Set,m,h=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):xe(`canvas`)}function v(e,t,n){let r=1,i=Ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=_(n,a));let o=t?_(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ue:ve.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=e.target;t.removeEventListener(`dispose`,T),O(t),t.isVideoTexture&&f.delete(t),t.isHTMLTexture&&p.delete(t)}function E(e){let t=e.target;t.removeEventListener(`dispose`,E),ee(t)}function O(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=h.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&k(e),Object.keys(r).length===0&&h.delete(n)}i.remove(e)}function k(t){let n=i.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,a=h.get(r);delete a[n.__cacheKey],s.memory.textures--}function ee(t){let n=i.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),i.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=i.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),i.remove(r[t])}i.remove(t)}let A=0;function te(){A=0}function j(){return A}function ne(e){A=e}function N(){let e=A;return e>=a.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),A+=1,e}function re(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function P(t,r){let a=i.get(t);if(t.isVideoTexture&&je(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,r);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+r)}function F(t,r){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,r):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+r))}function ae(t,r){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,r):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+r)}function L(t,r){let a=i.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?ge(a,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+r)}let oe={[Oe]:e.REPEAT,[pe]:e.CLAMP_TO_EDGE,[ue]:e.MIRRORED_REPEAT},se={[he]:e.NEAREST,[ke]:e.NEAREST_MIPMAP_NEAREST,[H]:e.NEAREST_MIPMAP_LINEAR,[ie]:e.LINEAR,[r]:e.LINEAR_MIPMAP_NEAREST,[D]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,a.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function R(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,T));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=re(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&k(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function me(t,r,s){let c=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(c=e.TEXTURE_3D);let u=R(t,r),d=r.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=i.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=ve.getPrimaries(ve.workingColorSpace),i=r.colorSpace===``?null:ve.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let t=v(r.image,!1,a.maxTextureSize);t=Me(r,t);let i=o.convert(r.format,r.colorSpace),m=o.convert(r.type),h=S(r.internalFormat,i,m,r.normalized,r.colorSpace,r.isVideoTexture);le(c,r);let g,_=r.mipmaps,x=r.isVideoTexture!==!0,T=f.__version===void 0||u===!0,E=d.dataReady,D=w(r,t);if(r.isDepthTexture)h=C(r.format===l,r.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,i,m,null));else if(r.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,i,m,g.data);r.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height),E&&fe(r,t,i,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,i,m,t.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,t.depth);for(let a=0,o=_.length;a<o;a++)if(g=_[a],r.format!==1023){if(i!==null){if(x){if(E){if(r.layerUpdates.size>0){let t=Pe(g.width,g.height,r.format,r.type);for(let o of r.layerUpdates){let r=g.data.subarray(o*t/g.data.BYTES_PER_ELEMENT,(o+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,g.width,g.height,1,i,r)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,i,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,t.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,i,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,t.depth,0,i,m,g.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,a=_.length;t<a;t++)g=_[t],r.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,i,m,g.data):i===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(r.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,t.width,t.height,t.depth),E){if(r.layerUpdates.size>0){let a=Pe(t.width,t.height,r.format,r.type);for(let o of r.layerUpdates){let r=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,i,m,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,i,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,i,m,t.data)}else if(r.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,t.width,t.height,t.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,i,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,i,m,t.data);else if(r.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height);else{let r=t.width,a=t.height;for(let t=0;t<D;t++)n.texImage2D(e.TEXTURE_2D,t,h,r,a,0,i,m,null),r>>=1,a>>=1}}}else if(r.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),p.add(r),n.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Ne(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,i,m,g):n.texImage2D(e.TEXTURE_2D,t,h,i,m,g);r.generateMipmaps=!1}else if(x){if(T){let r=Ne(t);n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,i,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,i,m,t);y(r)&&b(c),f.__version=d.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function ge(t,r,s){if(r.image.length!==6)return;let c=R(t,r),l=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=i.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ve.getPrimaries(ve.workingColorSpace),i=r.colorSpace===``?null:ve.getPrimaries(r.colorSpace),d=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=r.isCompressedTexture||r.image[0].isCompressedTexture,p=r.image[0]&&r.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(r.image[e],!0,a.maxCubemapSize):m[e]=p?r.image[e].image:r.image[e],m[e]=Me(r,m[e]);let h=m[0],g=o.convert(r.format,r.colorSpace),_=o.convert(r.type),x=S(r.internalFormat,g,_,r.normalized,r.colorSpace),C=r.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=w(r,h);le(e.TEXTURE_CUBE_MAP,r);let O;if(f){C&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,x,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let i=0;i<O.length;i++){let a=O[i];r.format===1023?C?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,x,a.width,a.height,0,g,_,a.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,x,a.width,a.height,0,a.data)}}}else{if(O=r.mipmaps,C&&T){O.length>0&&D++;let t=Ne(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){C?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;C?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{C?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<O.length;r++){let i=O[r];C?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(r)&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function _e(t,r,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=S(a.internalFormat,d,f,a.normalized,a.colorSpace),m=i.get(r),h=i.get(a);if(h.__renderTarget=r,!m.__hasExternalTextures){let t=Math.max(1,r.width>>u),i=Math.max(1,r.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,i,r.depth,0,d,f,null):n.texImage2D(l,u,p,t,i,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ae(r)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,V(r)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ae(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,V(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,V(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=S(a.internalFormat,s,l,a.normalized,a.colorSpace);Ae(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,V(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,V(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,r,a){let s=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=i.get(r.depthTexture);if(l.__renderTarget=r,l.__webglTexture&&r.depthTexture.image.width===r.width&&r.depthTexture.image.height===r.height||(r.depthTexture.image.width=r.width,r.depthTexture.image.height=r.height,r.depthTexture.needsUpdate=!0),s){if(l.__webglInit===void 0&&(l.__webglInit=!0,r.depthTexture.addEventListener(`dispose`,T)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),le(e.TEXTURE_CUBE_MAP,r.depthTexture);let t=o.convert(r.depthTexture.format),i=o.convert(r.depthTexture.type),a;r.depthTexture.format===1026?a=e.DEPTH_COMPONENT24:r.depthTexture.format===1027&&(a=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,a,r.width,r.height,0,t,i,null)}}else P(r.depthTexture,0);let u=l.__webglTexture,d=V(r),f=s?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)Ae(r)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(r.depthTexture.format===1027)Ae(r)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function B(t){let r=i.get(t),a=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(r.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?be(r.__webglFramebuffer[0],t,0):be(r.__webglFramebuffer,t,0)}}else if(a){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),ye(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let i=t.texture.mipmaps;if(i&&i.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),ye(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){let a=i.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&B(t)}function Ce(t){let r=t.texture,a=i.get(t),c=i.get(r);t.addEventListener(`dispose`,E);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=r.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps&&r.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps&&r.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=i.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&Ae(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=S(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=V(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),le(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps&&r.mipmaps.length>0)for(let i=0;i<r.mipmaps.length;i++)_e(a.__webglFramebuffer[n][i],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,i);else _e(a.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(r)&&b(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let r=0,o=l.length;r<o;r++){let o=l[r],s=i.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),le(c,o),_e(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+r,c,0),y(o)&&b(c)}n.unbindTexture()}else{let i=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(i=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(i,c.__webglTexture),le(i,r),r.mipmaps&&r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)_e(a.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,i,n);else _e(a.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,i,0);y(r)&&b(i),n.unbindTexture()}t.depthBuffer&&B(t)}function we(e){let t=e.textures;for(let r=0,a=t.length;r<a;r++){let a=t[r];if(y(a)){let t=x(e),r=i.get(a).__webglTexture;n.bindTexture(t,r),b(t),n.unbindTexture()}}}let Te=[],Ee=[];function De(t){if(t.samples>0){if(Ae(t)===!1){let r=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=i.get(t),d=r.length>1;if(d)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=i.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(Te.length=0,Ee.length=0,Te.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(Te.push(c),Ee.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ee)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=i.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function V(e){return Math.min(a.maxSamples,e.samples)}function Ae(e){let n=i.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function je(e){let t=s.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function Me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ve.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):I(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=N,this.resetTextureUnits=te,this.getTextureUnits=j,this.setTextureUnits=ne,this.setTexture2D=P,this.setTexture2DArray=F,this.setTexture3D=ae,this.setTextureCube=L,this.rebindTextures=Se,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ae,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function ci(e,t){function n(n,r=``){let i,a=ve.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var li=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ui=`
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

}`,di=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new x(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ze({vertexShader:li,fragmentShader:ui,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new se(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fi=class extends Se{constructor(e,t){super();let n=this,r=null,i=1,o=null,s=`local-floor`,c=1,f=null,p=null,h=null,g=null,_=null,y=null,b=typeof XRWebGLBinding<`u`,S=new di,w={},T=t.getContextAttributes(),E=null,D=null,k=[],ee=[],A=new M,te=null,j=null,N=new Ye;N.viewport=new O;let re=new Ye;re.viewport=new O;let ie=[N,re],F=new Ae,ae=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=k[e];return t===void 0&&(t=new G,k[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=k[e];return t===void 0&&(t=new G,k[e]=t),t.getGripSpace()},this.getHand=function(e){let t=k[e];return t===void 0&&(t=new G,k[e]=t),t.getHandSpace()};function L(e){let t=ee.indexOf(e.inputSource);if(t===-1)return;let n=k[t];n!==void 0&&(n.update(e.inputSource,e.frame,f||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,oe),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<k.length;e++){let t=ee[e];t!==null&&(ee[e]=null,k[e].disconnect(t))}ae=null,I=null,S.reset();for(let e in w)delete w[e];if(e.setRenderTarget(E),_=null,g=null,h=null,r=null,D=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(te),e.setSize(A.width,A.height,!1),j!==null){let e=j.camera;e.fov=j.fov,e.zoom=j.zoom,e.updateProjectionMatrix(),j=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(e){f=e},this.getBaseLayer=function(){return g===null?_:g},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(d){if(r=d,r!==null){if(E=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,oe),r.addEventListener(`inputsourceschange`,se),T.xrCompatible!==!0&&await t.makeXRCompatible(),te=e.getPixelRatio(),e.getSize(A),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,o=null,s=null;T.depth&&(s=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=T.stencil?l:u,o=T.stencil?ne:v);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:i};h=this.getBinding(),g=h.createProjectionLayer(c),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),D=new de(g.textureWidth,g.textureHeight,{format:a,type:m,depthTexture:new C(g.textureWidth,g.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let n={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:i};_=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),D=new de(_.framebufferWidth,_.framebufferHeight,{format:a,type:m,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(c),f=null,o=await r.requestReferenceSpace(s),he.setContext(r),he.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=ee.indexOf(n);r>=0&&(ee[r]=null,k[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=ee.indexOf(n);if(r===-1){for(let e=0;e<k.length;e++)if(e>=ee.length){ee.push(n),r=e;break}else if(ee[e]===null){ee[e]=n,r=e;break}if(r===-1)break}let i=k[r];i&&i.connect(n)}}let ce=new P,le=new P;function R(e,t,n){ce.setFromMatrixPosition(t.matrixWorld),le.setFromMatrixPosition(n.matrixWorld);let r=ce.distanceTo(le),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ue(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;S.texture!==null&&(S.depthNear>0&&(t=S.depthNear),S.depthFar>0&&(n=S.depthFar)),F.near=re.near=N.near=t,F.far=re.far=N.far=n,(ae!==F.near||I!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),ae=F.near,I=F.far),F.layers.mask=e.layers.mask|6,N.layers.mask=F.layers.mask&-5,re.layers.mask=F.layers.mask&-3;let i=e.parent,a=F.cameras;ue(F,i);for(let e=0;e<a.length;e++)ue(a[e],i);a.length===2?R(F,N,re):F.projectionMatrix.copy(N.projectionMatrix),j===null&&e.isPerspectiveCamera&&(j={camera:e,fov:e.fov,zoom:e.zoom}),fe(e,F,i)};function fe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=d*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(g!==null||_!==null)return c},this.setFoveation=function(e){c=e,g!==null&&(g.fixedFoveation=e),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=e)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(F)},this.getCameraTexture=function(e){return w[e]};let pe=null;function me(t,i){if(p=i.getViewerPose(f||o),y=i,p!==null){let t=p.views;_!==null&&(e.setRenderTargetFramebuffer(D,_.framebuffer),e.setRenderTarget(D));let i=!1;t.length!==F.cameras.length&&(F.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(_!==null)a=_.getViewport(r);else{let t=h.getViewSubImage(g,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(D,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(D))}let o=ie[n];o===void 0&&(o=new Ye,o.layers.enable(n),o.viewport=new O,ie[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(F.matrix.copy(o.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),i===!0&&F.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){h=n.getBinding();let e=h.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&S.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),h=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=w[n];e||(e=new x,w[n]=e);let t=h.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<k.length;e++){let t=ee[e],n=k[e];t!==null&&n!==void 0&&n.update(t,i,f||o)}pe&&pe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),y=null}let he=new rt;he.setAnimationLoop(me),this.setAnimationLoop=function(e){pe=e},this.dispose=function(){}}},pi=new L,mi=new B;mi.set(-1,0,0,0,1,0,0,0,1);function hi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,He(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(pi.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(mi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function gi(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return I(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var _i=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function yi(){return vi===null&&(vi=new te(_i,16,16,U,o),vi.name=`DFG_LUT`,vi.minFilter=ie,vi.magFilter=ie,vi.wrapS=pe,vi.wrapT=pe,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var bi=class{constructor(e={}){let{canvas:t=Be(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=m}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=s;let b=h,x=new Set([Ce,ce,Ie]),S=new Set([m,v,re,ne,Re,g]),C=new Uint32Array(4),w=new Int32Array(4),T=new P,E=null,k=null,ee=[],A=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,M=!1,N=null,ie=null,F=null,ae=null;this._outputColorSpace=$e;let oe=0,se=0,R=null,ue=-1,fe=null,pe=new O,me=new O,he=null,ge=new V(0),_e=0,ye=t.width,be=t.height,xe=1,B=null,Se=null,we=new O(0,0,ye,be),Te=new O(0,0,ye,be),Ee=!1,De=new y,Oe=!1,ke=!1,Ae=new L,je=new P,Me=new O,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return R===null?xe:1}let H=n;function Le(e,n){return t.getContext(e,n)}let ze,Ve,U,He,W,G,Ue,We,Ge,qe,Je,Ye,Xe,Ze,Qe,et,tt,K,nt,q,J,at,ot;try{let e={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,mt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),H===null){let t=`webgl2`;if(H=Le(t,e),H===null)throw Le(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(e){throw t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),I(`WebGLRenderer: `+e.message),e}function st(){ze=new Lt(H),ze.init(),J=new ci(H,ze),Ve=new ft(H,ze,e,J),U=new oi(H,ze),Ve.reversedDepthBuffer&&p&&U.buffers.depth.setReversed(!0),ie=H.createFramebuffer(),F=H.createFramebuffer(),ae=H.createFramebuffer(),He=new Bt(H),W=new Br,G=new si(H,ze,U,W,Ve,J,He),Ue=new It(j),We=new it(H),at=new ut(H,We),Ge=new Rt(H,We,He,at),qe=new Ht(H,Ge,We,at,He),K=new Vt(H,Ve,G),Qe=new pt(W),Je=new zr(j,Ue,ze,Ve,at,Qe),Ye=new hi(j,W),Xe=new Wr,Ze=new Zr(ze),tt=new lt(j,Ue,U,qe,_,l),et=new ai(j,qe,Ve),ot=new gi(H,He,Ve,U),nt=new dt(H,ze,He),q=new zt(H,ze,He),He.programs=Je.programs,j.capabilities=Ve,j.extensions=ze,j.properties=W,j.renderLists=Xe,j.shadowMap=et,j.state=U,j.info=He}b!==1009&&(te=new Wt(b,t.width,t.height,c,r,a));let ct=new fi(j,H);this.xr=ct,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=ze.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ze.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){ct.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(b===1009)I(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),U.viewport(pe.copy(we).multiplyScalar(xe).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),U.scissor(me.copy(Te).multiplyScalar(xe).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){U.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){B=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=x.has(t)}if(e){let e=R.texture.type,t=S.has(e),n=tt.getClearColor(),r=tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(C[0]=i,C[1]=a,C[2]=o,C[3]=r,H.clearBufferuiv(H.COLOR,0,C)):(w[0]=i,w[1]=a,w[2]=o,w[3]=r,H.clearBufferiv(H.COLOR,0,w))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),tt.dispose(),Xe.dispose(),Ze.dispose(),W.dispose(),Ue.dispose(),qe.dispose(),at.dispose(),ot.dispose(),Je.dispose(),ct.dispose(),ct.removeEventListener(`sessionstart`,Ct),ct.removeEventListener(`sessionend`,wt),Tt.stop()};function mt(e){e.preventDefault(),le(`WebGLRenderer: Context Lost.`),M=!0}function ht(){le(`WebGLRenderer: Context Restored.`),M=!1;let e=He.autoReset,t=et.enabled,n=et.autoUpdate,r=et.needsUpdate,i=et.type;st(),He.autoReset=e,et.enabled=t,et.autoUpdate=n,et.needsUpdate=r,et.type=i}function gt(e){I(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _t(e){let t=e.target;t.removeEventListener(`dispose`,_t),vt(t)}function vt(e){yt(e),W.remove(e)}function yt(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){Je.releaseProgram(e)}),e.isShaderMaterial&&Je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ft(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ge.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;at.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=We.get(c),g=q,g.setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(ze.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?We.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function bt(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),Oe===!0&&Qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,jt(e,t,r),e.side=0,e.needsUpdate=!0,jt(e,t,r),e.side=2):jt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),k=Ze.get(n),k.init(t),A.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),N!==null&&N.updateLights(k.state.lightsArray),ke=this.localClippingEnabled,Oe=Qe.init(this.clippingPlanes,ke),Oe===!0&&Qe.setGlobalState(this.clippingPlanes,t),N!==null&&et.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bt(o,n,t,e),r.add(o)}else bt(i,n,t,e),r.add(i)}}),k=A.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=W.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ze.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(e){xt&&xt(e)}function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new rt;Tt.setAnimationLoop(St),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){xt=e,ct.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},ct.addEventListener(`sessionstart`,Ct),ct.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){I(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(M===!0)return;N!==null&&N.renderStart(e,t);let n=ct.enabled===!0&&ct.isPresenting===!0,r=te!==null&&(R===null||n)&&te.begin(j,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(t),t=ct.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,R),k=Ze.get(e,A.length),k.init(t),k.state.textureUnits=G.getTextureUnits(),A.push(k),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),De.setFromProjectionMatrix(Ae,i,t.reversedDepth),ke=this.localClippingEnabled,Oe=Qe.init(this.clippingPlanes,ke),E=Xe.get(e,ee.length),E.init(),ee.push(E),ct.enabled===!0&&ct.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,j.sortObjects)}Et(e,t,0,j.sortObjects),E.finish(),N!==null&&N.updateLights(k.state.lightsArray),j.sortObjects===!0&&E.sort(B,Se),Pe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Pe&&tt.addToRenderList(E,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Qe.beginShadows();let a=k.state.shadowsArray;if(et.render(a,e,t),Oe===!0&&Qe.endShadows(),(r&&te.hasRenderPass())===!1){let n=E.opaque,r=E.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Ot(n,r,e,a)}Pe&&tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Dt(E,e,n,n.viewport)}}else r.length>0&&Ot(n,r,e,t),Pe&&tt.render(e),Dt(E,e,t)}R!==null&&se===0&&(G.updateMultisampleRenderTarget(R),G.updateRenderTargetMipmap(R)),r&&te.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),at.resetDefaultState(),ue=-1,fe=null,A.pop(),A.length>0?(k=A[A.length-1],G.setTextureUnits(k.state.textureUnits),Oe===!0&&Qe.setGlobalState(j.clippingPlanes,k.state.camera)):k=null,ee.pop(),E=ee.length>0?ee[ee.length-1]:null,N!==null&&N.renderEnd()};function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)k.pushLightProbeGrid(e);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(De)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=qe.update(e),a=e.material;a.visible&&E.push(e,i,a,n,Me.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(De))){let i=qe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&E.push(e,i,c,n,Me.z,s,t)}}else a.visible&&E.push(e,i,a,n,Me.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function Dt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Oe===!0&&Qe.setGlobalState(j.clippingPlanes,n),r&&U.viewport(pe.copy(r)),i.length>0&&kt(i,t,n),a.length>0&&kt(a,t,n),o.length>0&&kt(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Ot(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ze.has(`EXT_color_buffer_half_float`)||ze.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new de(1,1,{generateMipmaps:!0,type:e?o:m,minFilter:D,samples:Math.max(4,Ve.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let i=k.state.transmissionRenderTarget[r.id],s=r.viewport||pe;i.setSize(s.z*j.transmissionResolutionScale,s.w*j.transmissionResolutionScale);let c=j.getRenderTarget(),l=j.getActiveCubeFace(),u=j.getActiveMipmapLevel();j.setRenderTarget(i),j.getClearColor(ge),_e=j.getClearAlpha(),_e<1&&j.setClearColor(16777215,.5),j.clear(),Pe&&tt.render(n);let d=j.toneMapping;j.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Oe===!0&&Qe.setGlobalState(j.clippingPlanes,r),kt(e,n,r),G.updateMultisampleRenderTarget(i),G.updateRenderTargetMipmap(i),ze.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,At(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(G.updateMultisampleRenderTarget(i),G.updateRenderTargetMipmap(i))}j.setRenderTarget(c,l,u),j.setClearColor(ge,_e),f!==void 0&&(r.viewport=f),j.toneMapping=d}function kt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&At(o,t,n,s,l,c)}}function At(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function jt(e,t,n){t.isScene!==!0&&(t=Ne);let r=W.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Je.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ue.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_t),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=Je.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,j),d=Je.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Qe.uniform),Nt(e,s),r.needsLights=Gt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=k.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Qn.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Pt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];T.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(T))return n}return null}function Ft(e,t,n,r,i){t.isScene!==!0&&(t=Ne),G.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=R===null?j.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ve.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ue.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=W.get(r),y=k.state.lights;if(Oe===!0&&(ke===!0||e!==fe)){let t=e===fe&&r.id===ue;Qe.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Qe.numPlanes||v.numIntersection!==Qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=k.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=jt(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(U.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==ue&&(ue=r.id,C=!0),v.needsLights){let e=Pt(k.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||fe!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(H,`projectionMatrix`,e.projectionMatrix),T.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(H,je.setFromMatrixPosition(e.matrixWorld)),Ve.logarithmicDepthBuffer&&T.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,C=!0,w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(H,`sunShadowMap`,y.state.sunShadowMap,G),y.state.directionalShadowMap.length>0&&T.setValue(H,`directionalShadowMap`,y.state.directionalShadowMap,G),y.state.spotShadowMap.length>0&&T.setValue(H,`spotShadowMap`,y.state.spotShadowMap,G),y.state.pointShadowMap.length>0&&T.setValue(H,`pointShadowMap`,y.state.pointShadowMap,G)),i.isSkinnedMesh){T.setOptional(H,i,`bindMatrix`),T.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(H,`boneTexture`,e.boneTexture,G))}i.isBatchedMesh&&(T.setOptional(H,i,`batchingTexture`),T.setValue(H,`batchingTexture`,i._matricesTexture,G),T.setOptional(H,i,`batchingIdTexture`),T.setValue(H,`batchingIdTexture`,i._indirectTexture,G),T.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(H,`batchingColorTexture`,i._colorsTexture,G));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&K.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=yi()),C){if(T.setValue(H,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&Ut(E,w),a&&r.fog===!0&&Ye.refreshFogUniforms(E,a),Ye.refreshMaterialUniforms(E,r,xe,be,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}Qn.upload(H,Mt(v),E,G)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Qn.upload(H,Mt(v),E,G),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(H,`center`,i.center),T.setValue(H,`modelViewMatrix`,i.modelViewMatrix),T.setValue(H,`normalMatrix`,i.normalMatrix),T.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ot.update(n,x),ot.bind(n,x)}}return x}function Ut(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Gt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=W.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,U.viewport(pe),U.scissor(me),U.setScissorTest(he),ue=-1;return}if(o.__webglFramebuffer===void 0)G.setupRenderTarget(e);else if(o.__hasExternalTextures)G.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);G.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&G.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(we).multiplyScalar(xe).floor(),me.copy(Te).multiplyScalar(xe).floor(),he=Ee;if(n!==0&&(r=ie),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(pe),U.scissor(me),U.setScissorTest(he),i){let r=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=W.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Kt(e){let t=W.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ve.textureFormatReadable(e.format),t.__typeReadable=Ve.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){U.bindFramebuffer(H.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=Kt(o);if(u.__formatReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,J.convert(c),J.convert(l),a)}finally{let e=R===null?null:W.get(R).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){U.bindFramebuffer(H.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let d=Kt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,J.convert(l),J.convert(u),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let p=R===null?null:W.get(R).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,p);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Ke(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(f),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;G.setTexture2D(e,0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=J.convert(t.format),_=J.convert(t.type),v;t.isData3DTexture?(G.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(G.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(G.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=W.get(e),r=W.get(t),h=W.get(n.__renderTarget),g=W.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,o,s,f,p,o,s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||W.has(e)){let n=W.get(e),r=W.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,F),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,o,s,f,p,o,s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){W.get(e).__webglFramebuffer===void 0&&G.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?G.setTextureCube(e,0):e.isData3DTexture?G.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?G.setTexture2DArray(e,0):G.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){oe=0,se=0,R=null,U.reset(),at.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=ve._getUnpackColorSpace()}},xi={type:`change`},Si={type:`start`},Ci={type:`end`},wi=new Ge,Ti=new tt,Ei=Math.cos(70*Ve.DEG2RAD),Di=new P,Oi=2*Math.PI,Y={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ki=1e-6,Ai=class extends F{constructor(e,t=null){super(e,t),this.state=Y.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:Me.ROTATE,MIDDLE:Me.DOLLY,RIGHT:Me.PAN},this.touches={ONE:S.ROTATE,TWO:S.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Qe,this._lastTargetPosition=new P,this._quat=new Qe().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new we,this._sphericalDelta=new we,this._scale=1,this._panOffset=new P,this._rotateStart=new M,this._rotateEnd=new M,this._rotateDelta=new M,this._panStart=new M,this._panEnd=new M,this._panDelta=new M,this._dollyStart=new M,this._dollyEnd=new M,this._dollyDelta=new M,this._dollyDirection=new P,this._mouse=new M,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mi.bind(this),this._onPointerDown=ji.bind(this),this._onPointerUp=Ni.bind(this),this._onContextMenu=Bi.bind(this),this._onMouseWheel=Ii.bind(this),this._onKeyDown=Li.bind(this),this._onTouchStart=Ri.bind(this),this._onTouchMove=zi.bind(this),this._onMouseDown=Pi.bind(this),this._onMouseMove=Fi.bind(this),this._interceptControlDown=Vi.bind(this),this._interceptControlUp=Hi.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=Y.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),e.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xi),this.update(),this.state=Y.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Di.copy(t).sub(this.target),Di.applyQuaternion(this._quat),this._spherical.setFromVector3(Di),this.autoRotate&&this.state===Y.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Oi:n>Math.PI&&(n-=Oi),r<-Math.PI?r+=Oi:r>Math.PI&&(r-=Oi),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(Di.setFromSpherical(this._spherical),Di.applyQuaternion(this._quatInverse),t.copy(this.target).add(Di),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=Di.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new P(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new P(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=Di.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(wi.origin.copy(this.object.position),wi.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wi.direction))<Ei?this.object.lookAt(this.target):(Ti.setFromNormalAndCoplanarPoint(this.object.up,this.target),wi.intersectPlane(Ti,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>ki||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ki||this._lastTargetPosition.distanceToSquared(this.target)>ki?(this.dispatchEvent(xi),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Oi/60/60*this.autoRotateSpeed:Oi/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Di.setFromMatrixColumn(t,0),Di.multiplyScalar(-e),this._panOffset.add(Di)}_panUp(e,t){this.screenSpacePanning===!0?Di.setFromMatrixColumn(t,1):(Di.setFromMatrixColumn(t,0),Di.crossVectors(this.object.up,Di)),Di.multiplyScalar(e),this._panOffset.add(Di)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Di.copy(r).sub(this.target);let i=Di.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Oi*this._rotateDelta.x/t.clientHeight),this._rotateUp(Oi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Oi*this._rotateDelta.x/t.clientHeight),this._rotateUp(Oi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new M,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ji(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function Mi(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function Ni(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Ci),this.state=Y.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function Pi(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Y.DOLLY;break;case Me.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Y.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Y.ROTATE}break;case Me.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Y.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Y.PAN}break;default:this.state=Y.NONE}this.state!==Y.NONE&&this.dispatchEvent(Si)}function Fi(e){switch(this.state){case Y.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Y.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Y.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Ii(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===Y.NONE&&(e.preventDefault(),this.dispatchEvent(Si),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Ci))}function Li(e){this.enabled!==!1&&this._handleKeyDown(e)}function Ri(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case S.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=Y.TOUCH_ROTATE;break;case S.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=Y.TOUCH_PAN;break;default:this.state=Y.NONE}break;case 2:switch(this.touches.TWO){case S.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Y.TOUCH_DOLLY_PAN;break;case S.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Y.TOUCH_DOLLY_ROTATE;break;default:this.state=Y.NONE}break;default:this.state=Y.NONE}this.state!==Y.NONE&&this.dispatchEvent(Si)}function zi(e){switch(this._trackPointer(e),this.state){case Y.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Y.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Y.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Y.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Y.NONE}}function Bi(e){this.enabled!==!1&&e.preventDefault()}function Vi(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Hi(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var Ui=0,Wi=1,Gi=new P,Ki=new N,qi=new tt,Ji=new P,Yi=new b,Xi=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new ea,this.unassigned=new ea,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new $i(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let n=e.geometry;if(n!==void 0){let r=n.attributes.position;if(r!==void 0)for(let n=0,i=r.count;n<i;n++){let i=new P;i.fromBufferAttribute(r,n).applyMatrix4(e.matrixWorld),t.push(i)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,Gi)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===Ui){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new P,t=new P,n=[],r=[];for(let e=0;e<3;e++)n[e]=r[e]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let i=0,a=this.vertices.length;i<a;i++){let a=this.vertices[i],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),n[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>t.getComponent(e)&&(t.setComponent(e,o.getComponent(e)),r[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:r}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,Ki.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){Ki.closestPointToPoint(n.point,!0,Ji);let e=Ji.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,qi.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(qi.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(qi.distanceToPoint(l.point)<0){u.push(Zi.create(o,s,c),Zi.create(l,s,o),Zi.create(l,c,s),Zi.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(Zi.create(o,c,s),Zi.create(l,o,s),Zi.create(l,s,c),Zi.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===Ui&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=Wi;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===Ui&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=Zi.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},Zi=class e{constructor(){this.normal=new P,this.midpoint=new P,this.area=0,this.constant=0,this.outside=null,this.mark=Ui,this.edge=null}static create(t,n,r){let i=new e,a=new Qi(t,i),o=new Qi(n,i),s=new Qi(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return Yi.set(e.point,t.point,n.point),Yi.getNormal(this.normal),Yi.getMidpoint(this.midpoint),this.area=Yi.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},Qi=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},$i=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},ea=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},ta=class extends Ne{constructor(e=[]){super();let t=[],n=[],r=new Xi().setFromPoints(e).faces;for(let e=0;e<r.length;e++){let i=r[e],a=i.edge;do{let e=a.head().point;t.push(e.x,e.y,e.z),n.push(i.normal.x,i.normal.y,i.normal.z),a=a.next}while(a!==i.edge)}this.setAttribute(`position`,new T(t,3)),this.setAttribute(`normal`,new T(n,3))}};function na(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ne,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ra(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ra(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ra(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ae(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var ia=new P;function aa(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ia.copy(t),ia[r]=0,ia.normalize();let l=.5*o/(o+s),u=1-ia.angleTo(e)/c;return Math.sign(ia[n])===1?u*l:s/(o+s)+l+l*(1-u)}var oa=class e extends be{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new P,c=new P,l=new P(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new P,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=aa(m,c,`z`,`y`,i,n),f[a+1]=1-aa(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-aa(m,c,`z`,`y`,i,n),f[a+1]=1-aa(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-aa(m,c,`x`,`z`,i,e),f[a+1]=aa(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-aa(m,c,`x`,`z`,i,e),f[a+1]=1-aa(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-aa(m,c,`x`,`y`,i,e),f[a+1]=1-aa(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=aa(m,c,`x`,`y`,i,e),f[a+1]=1-aa(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},sa={proj:{K:12,LON0:136,LAT0:36,COS:.8090169943749475},bounds:{minX:-119.78221338021316,minY:-140.9372317250402,maxX:95.30997648510134,maxY:114.2753184},prefs:JSON.parse(`{"JP-27":{"center":[-4.78,-16.5],"area":21.9,"polygons":[{"outer":[[-5.75,-15.63],[-5.38,-15.38],[-5.36,-15.2],[-5.24,-15.2],[-5.41,-14.51],[-5.6,-14.37],[-5.67,-14.19],[-5.59,-13.95],[-5.66,-13.77],[-5.52,-13.72],[-5.38,-13.23],[-5.53,-13.29],[-5.56,-13.13],[-5.64,-13.09],[-5.44,-12.95],[-5.21,-12.98],[-5.16,-12.89],[-5.42,-12.73],[-5.65,-12.79],[-5.74,-12.65],[-5.9,-12.7],[-5.99,-12.53],[-6.21,-12.55],[-6.35,-12.42],[-6.31,-12.25],[-6.22,-12.21],[-6.29,-12.12],[-6.26,-11.7],[-6.41,-11.69],[-6.5,-11.58],[-6.31,-11.39],[-6.1,-11.46],[-6.02,-11.53],[-6,-11.88],[-5.79,-11.92],[-5.73,-11.86],[-5.62,-11.97],[-5.43,-11.91],[-4.92,-12.13],[-5.02,-12.22],[-4.94,-12.38],[-5.03,-12.42],[-4.98,-12.51],[-5.04,-12.6],[-4.91,-12.71],[-4.71,-12.67],[-4.69,-12.8],[-4.48,-12.9],[-4.45,-13.02],[-4.15,-13],[-4.07,-12.93],[-4.07,-12.76],[-4.24,-12.8],[-4.23,-12.69],[-4.3,-12.78],[-4.24,-12.56],[-4.09,-12.53],[-4.15,-12.35],[-4.05,-12.28],[-3.96,-12.41],[-3.75,-12.35],[-3.7,-12.5],[-3.89,-12.86],[-3.56,-12.78],[-3.4,-12.9],[-3.41,-13.09],[-3.15,-13.21],[-2.96,-13.82],[-2.84,-13.81],[-2.47,-14.36],[-2.63,-14.66],[-2.71,-14.71],[-2.82,-14.64],[-2.81,-14.95],[-2.94,-15.08],[-2.87,-15.31],[-3.17,-15.58],[-3.12,-15.87],[-3.26,-16.18],[-3.31,-16.62],[-3.4,-16.71],[-3.15,-16.78],[-3.09,-16.98],[-3.33,-17.25],[-3.39,-17.47],[-3.31,-17.47],[-3.28,-17.64],[-3.13,-17.7],[-3.17,-17.97],[-3.06,-18.17],[-3.04,-18.58],[-3.12,-18.81],[-3.26,-18.92],[-3.11,-19.09],[-3.14,-19.2],[-3.26,-19.23],[-3.39,-19.4],[-3.69,-19.39],[-3.75,-19.48],[-4.11,-19.49],[-4.78,-19.96],[-5,-19.65],[-5.19,-19.83],[-5.48,-19.82],[-5.58,-19.92],[-5.74,-19.9],[-5.85,-20.04],[-6.19,-20.05],[-6.42,-19.98],[-6.52,-20.11],[-6.5,-20.2],[-6.76,-20.24],[-6.86,-20.41],[-6.96,-20.19],[-7.07,-20.26],[-7.29,-20.23],[-7.52,-20.39],[-7.69,-20.3],[-7.72,-20.54],[-8.22,-20.71],[-8.21,-20.63],[-8.28,-20.59],[-8.38,-20.72],[-8.49,-20.67],[-8.63,-20.74],[-8.77,-20.44],[-8.68,-20.3],[-8.81,-20.25],[-8.5,-20.1],[-8.35,-20.19],[-8.22,-20.03],[-7.96,-19.91],[-7.99,-19.95],[-7.89,-19.96],[-7.59,-19.86],[-7.29,-19.47],[-6.92,-19.25],[-6.85,-19.02],[-6.6,-18.95],[-6.62,-18.83],[-6.57,-18.91],[-6.55,-18.76],[-6.5,-18.8],[-6.29,-18.51],[-6.27,-18.59],[-6.21,-18.46],[-6.27,-18.44],[-6.19,-18.33],[-6.18,-18.41],[-6.1,-18.34],[-6.15,-18.23],[-6.05,-18.31],[-6.11,-18.04],[-6.03,-17.87],[-6.14,-17.79],[-6.04,-17.62],[-6.1,-17.73],[-6.02,-17.77],[-6,-17.69],[-5.98,-17.77],[-5.73,-17.34],[-5.8,-16.8],[-5.67,-16.87],[-5.62,-17.16],[-5.54,-17.15],[-5.57,-16.92],[-5.42,-17.01],[-5.39,-17.19],[-5.31,-17.21],[-5.33,-17.1],[-5.26,-17.09],[-5.34,-17],[-5.18,-16.98],[-5.35,-16.95],[-5.22,-16.95],[-5.24,-16.86],[-5.46,-16.94],[-5.58,-16.88],[-5.6,-16.74],[-5.39,-16.83],[-5.47,-16.74],[-5.37,-16.73],[-5.38,-16.67],[-5.6,-16.67],[-5.6,-16.57],[-5.51,-16.64],[-5.53,-16.54],[-5.42,-16.49],[-5.37,-16.62],[-5.31,-16.38],[-5.6,-16.11],[-5.64,-16.16],[-5.63,-16.08],[-5.69,-16.18],[-5.57,-15.99],[-5.66,-16.04],[-5.65,-15.95],[-5.75,-15.94],[-5.61,-15.85]],"holes":[]},{"outer":[[-7.39,-18.56],[-7.23,-18.6],[-7.44,-18.82],[-7.26,-18.67],[-7.13,-18.75],[-7.5,-19.04],[-7.58,-18.93],[-7.48,-18.83],[-7.56,-18.8],[-7.68,-18.96],[-7.76,-18.86]],"holes":[]},{"outer":[[-5.49,-16.28],[-5.42,-16.46],[-5.51,-16.51],[-5.73,-16.49],[-5.71,-16.35],[-5.86,-16.45],[-5.81,-16.33]],"holes":[]},{"outer":[[-5.98,-16.29],[-6.09,-16.18],[-6.03,-16.08],[-5.78,-16.16],[-5.9,-16.3]],"holes":[]},{"outer":[[-5.92,-15.98],[-5.8,-15.92],[-5.73,-16.09],[-5.95,-16.05]],"holes":[]},{"outer":[[-5.83,-16.57],[-5.93,-16.46],[-5.83,-16.55],[-5.65,-16.56],[-5.64,-16.67],[-5.8,-16.66]],"holes":[]}],"neighbors":["JP-26","JP-28","JP-29","JP-30"]},"JP-44":{"center":[-44.36,-33.57],"area":71.3,"polygons":[{"outer":[[-46.73,-28.58],[-46.51,-28.62],[-46.47,-28.74],[-46.28,-28.78],[-46.04,-28.65],[-46.07,-28.81],[-45.8,-29.04],[-45.41,-29],[-45.3,-29.02],[-45.24,-29.14],[-44.9,-29.04],[-44.36,-29.18],[-44.42,-28.9],[-44.05,-28.57],[-43.98,-28.63],[-43.83,-28.23],[-43.72,-28.27],[-43.73,-28.14],[-43.62,-28.12],[-43.72,-28.03],[-43.69,-27.94],[-43.4,-27.92],[-43.46,-27.79],[-43.26,-27.88],[-43.1,-27.76],[-43.06,-27.94],[-42.95,-27.9],[-42.97,-27.76],[-42.85,-27.69],[-42.64,-27.76],[-42.65,-27.84],[-42.56,-27.9],[-42.52,-27.83],[-42.43,-27.91],[-42.47,-27.97],[-42.37,-27.81],[-42.22,-27.93],[-42.26,-28.05],[-42.12,-27.95],[-41.94,-28.27],[-41.81,-28.32],[-41.71,-28.7],[-41.56,-28.75],[-41.46,-28.95],[-41.31,-29.49],[-41.46,-29.99],[-41.43,-30.14],[-41.37,-30.07],[-41.36,-30.4],[-41.41,-30.42],[-41.41,-30.32],[-41.49,-30.42],[-41.72,-31.12],[-42.12,-31.09],[-42.02,-30.98],[-42.16,-30.92],[-42.26,-30.98],[-42.41,-30.89],[-42.38,-31.01],[-42.44,-31.08],[-42.23,-31.37],[-42.29,-31.5],[-42.75,-31.54],[-42.75,-31.8],[-42.9,-31.76],[-42.84,-31.85],[-43.15,-31.75],[-43.2,-31.8],[-43.31,-31.61],[-43.66,-31.66],[-43.74,-32.06],[-43.66,-32.14],[-43.56,-32.79],[-42.82,-33.05],[-42.65,-32.97],[-42.72,-32.93],[-42.66,-32.89],[-41.93,-32.65],[-41.69,-32.71],[-41.6,-32.78],[-41.64,-32.87],[-41.56,-32.8],[-41.17,-33.12],[-41.21,-32.97],[-41.1,-32.97],[-41.04,-33.06],[-40.98,-32.96],[-41.05,-33.11],[-40.97,-33.05],[-40.72,-33.1],[-40.23,-32.93],[-40.05,-33.01],[-40.12,-32.89],[-39.77,-32.79],[-39.88,-33.05],[-40.04,-33.07],[-40.08,-33.2],[-40.03,-33.31],[-40.19,-33.55],[-40.1,-33.58],[-40.46,-33.83],[-40.57,-34.07],[-40.56,-34.15],[-40.5,-34.07],[-40.5,-34.2],[-40.79,-34.47],[-40.67,-34.47],[-40.69,-34.55],[-40.47,-34.48],[-40.35,-34.63],[-40.1,-34.43],[-40.02,-34.43],[-40.05,-34.52],[-39.97,-34.54],[-39.79,-34.38],[-39.79,-34.47],[-39.65,-34.5],[-39.83,-34.61],[-39.79,-34.68],[-39.99,-34.68],[-40.1,-34.92],[-40.26,-34.94],[-40.12,-35],[-40.2,-35.07],[-39.94,-35.13],[-39.95,-34.99],[-39.79,-35.1],[-39.7,-35.01],[-39.68,-35.2],[-39.61,-35.15],[-39.52,-35.19],[-39.57,-35.11],[-39.48,-35.1],[-39.46,-35],[-39.52,-34.9],[-39.41,-34.84],[-39.45,-35.01],[-39.39,-35.17],[-39.28,-35.21],[-39.16,-35.12],[-39.09,-35.25],[-38.93,-35.17],[-38.95,-34.91],[-38.81,-34.84],[-38.88,-35.04],[-38.78,-35.26],[-38.66,-35.29],[-39.07,-35.45],[-39.52,-35.37],[-39.6,-35.48],[-39.58,-35.68],[-39.79,-35.88],[-39.75,-36.06],[-39.82,-35.92],[-39.91,-36.1],[-39.67,-36.35],[-39.53,-36.3],[-39.59,-36.52],[-39.54,-36.54],[-39.52,-36.44],[-39.43,-36.57],[-39.33,-36.49],[-39.22,-36.65],[-39.22,-36.48],[-39.14,-36.56],[-39.08,-36.44],[-39.11,-36.64],[-39,-36.73],[-38.9,-36.63],[-38.93,-36.55],[-38.81,-36.49],[-38.86,-36.74],[-38.8,-36.81],[-38.5,-36.72],[-38.51,-36.55],[-38.4,-36.64],[-38.34,-36.55],[-38.27,-36.65],[-38.04,-36.67],[-38,-36.8],[-38.31,-36.72],[-38.4,-36.89],[-38.45,-36.78],[-38.57,-36.77],[-38.66,-36.92],[-38.75,-36.9],[-38.74,-37.13],[-38.87,-37.06],[-38.93,-36.91],[-38.96,-36.97],[-39.07,-36.93],[-38.98,-37.05],[-38.97,-37.33],[-38.88,-37.2],[-38.68,-37.31],[-38.82,-37.37],[-38.98,-37.65],[-39.08,-37.59],[-39.07,-37.72],[-39.21,-37.84],[-39.32,-37.74],[-39.25,-37.91],[-39.39,-37.98],[-39.25,-37.96],[-39.19,-38.18],[-39.19,-37.94],[-39,-38.1],[-38.96,-38.01],[-39.08,-37.87],[-38.97,-37.84],[-38.73,-37.98],[-38.76,-38.08],[-39.09,-38.32],[-39.11,-38.5],[-39.19,-38.47],[-39.18,-38.34],[-39.35,-38.33],[-39.34,-38.46],[-39.45,-38.59],[-39.58,-38.47],[-39.56,-38.39],[-39.64,-38.44],[-39.61,-38.58],[-39.73,-38.47],[-39.78,-38.58],[-39.84,-38.55],[-39.81,-38.37],[-39.9,-38.34],[-39.95,-38.51],[-39.83,-38.65],[-39.84,-38.83],[-40,-38.5],[-40.11,-38.71],[-40,-38.81],[-40.07,-38.99],[-39.94,-39.05],[-40.32,-39.17],[-40.34,-38.68],[-40.19,-38.33],[-40.2,-38.15],[-40.44,-38.16],[-40.54,-38.04],[-40.83,-38.14],[-40.9,-38],[-41.09,-37.93],[-41.4,-38.03],[-41.46,-38.42],[-41.59,-38.54],[-41.64,-38.73],[-41.79,-38.7],[-42.05,-38.8],[-42.79,-38.7],[-43.02,-38.95],[-43.33,-38.9],[-43.58,-38.76],[-43.6,-38.59],[-43.52,-38.39],[-43.82,-38.14],[-43.93,-37.95],[-44.3,-38.06],[-44.45,-38.26],[-44.76,-38.26],[-45,-38.36],[-45.16,-38.27],[-45.2,-38.03],[-45.34,-38],[-45.49,-37.79],[-45.68,-37.71],[-45.89,-37.55],[-45.89,-37.42],[-45.98,-37.45],[-46.04,-37.35],[-46.15,-36.72],[-46.09,-36.53],[-46.15,-36.48],[-45.98,-36.28],[-46.14,-36.21],[-46.14,-36.05],[-46.37,-35.79],[-46.44,-35.35],[-46.66,-35.07],[-46.74,-35.11],[-46.85,-35],[-46.98,-34.31],[-47.38,-33.97],[-47.46,-33.8],[-47.96,-33.66],[-48.16,-33.67],[-48.39,-33.87],[-48.62,-33.8],[-48.72,-34.11],[-48.69,-34.29],[-48.75,-34.31],[-48.59,-34.45],[-48.6,-34.56],[-48.31,-34.95],[-48.44,-35.15],[-48.37,-35.24],[-48.4,-35.43],[-48.63,-35.71],[-48.83,-35.71],[-48.98,-35.42],[-49.36,-35.36],[-49.43,-35.23],[-49.54,-35.22],[-49.65,-34.95],[-49.87,-34.86],[-50.04,-34.89],[-50.1,-34.75],[-49.88,-34.59],[-49.8,-34.24],[-49.71,-34.16],[-49.77,-33.98],[-49.63,-33.76],[-50.13,-33.47],[-49.91,-33.25],[-50.23,-33.16],[-50.2,-32.91],[-49.82,-32.83],[-49.98,-32.67],[-49.84,-32.49],[-49.93,-32.08],[-50.14,-31.88],[-49.89,-31.66],[-49.87,-31.48],[-49.64,-31.44],[-49.56,-30.65],[-49.26,-30.51],[-49.1,-30.17],[-48.8,-29.93],[-48.53,-29.85],[-48.39,-29.89],[-48.25,-29.77],[-48.11,-29.88],[-47.81,-29.94],[-47.5,-29.91],[-47.3,-29.98],[-46.82,-29.91],[-46.93,-29.67],[-46.71,-29.43],[-46.7,-29.25],[-46.87,-29]],"holes":[]}],"neighbors":["JP-40","JP-43","JP-45"]},"JP-28":{"center":[-11.41,-10.87],"area":96.2,"polygons":[{"outer":[[-6.1,-11.46],[-6.31,-11.39],[-6.5,-11.58],[-6.41,-11.69],[-6.26,-11.7],[-6.29,-12.12],[-6.22,-12.21],[-6.31,-12.25],[-6.35,-12.42],[-6.21,-12.55],[-5.99,-12.53],[-5.9,-12.7],[-5.74,-12.65],[-5.65,-12.79],[-5.42,-12.73],[-5.16,-12.89],[-5.21,-12.98],[-5.44,-12.95],[-5.64,-13.09],[-5.56,-13.13],[-5.53,-13.29],[-5.38,-13.23],[-5.52,-13.72],[-5.66,-13.77],[-5.59,-13.95],[-5.67,-14.19],[-5.6,-14.37],[-5.41,-14.51],[-5.24,-15.2],[-5.36,-15.2],[-5.38,-15.38],[-5.75,-15.63],[-5.9,-15.84],[-6.06,-15.88],[-5.81,-15.61],[-5.9,-15.58],[-5.93,-15.7],[-5.97,-15.64],[-6.04,-15.69],[-6.1,-15.83],[-6.27,-15.64],[-6.18,-15.54],[-6.37,-15.38],[-6.32,-15.33],[-6.58,-15.29],[-6.56,-15.38],[-6.73,-15.43],[-6.87,-15.35],[-7.09,-15.52],[-7.28,-15.5],[-7.25,-15.6],[-7.5,-15.6],[-7.4,-15.68],[-7.6,-15.67],[-7.52,-15.58],[-7.66,-15.65],[-7.71,-15.71],[-7.59,-15.72],[-7.73,-15.76],[-7.74,-15.86],[-7.76,-15.79],[-7.83,-15.85],[-7.83,-15.77],[-7.88,-15.85],[-7.92,-15.82],[-7.87,-15.93],[-7.98,-15.95],[-7.89,-16],[-7.99,-16.03],[-7.89,-16.17],[-7.93,-16.21],[-8.25,-16.21],[-8.43,-16.33],[-8.59,-16.3],[-9.27,-16.5],[-9.53,-16.28],[-9.82,-16.25],[-9.8,-16.31],[-9.88,-16.32],[-10.03,-16.26],[-10.4,-15.94],[-10.58,-15.92],[-10.77,-15.69],[-11.4,-15.23],[-11.22,-15.33],[-11.29,-15.51],[-11.39,-15.52],[-11.34,-15.62],[-11.56,-15.38],[-11.52,-15.23],[-11.45,-15.26],[-11.66,-15.17],[-11.68,-15.24],[-11.75,-15.04],[-11.79,-15.11],[-11.97,-14.97],[-12.01,-15.02],[-12.06,-14.98],[-11.97,-14.87],[-12.05,-14.9],[-12.04,-14.84],[-12.18,-14.77],[-12.54,-14.68],[-12.59,-14.73],[-12.62,-14.67],[-12.59,-14.73],[-12.69,-14.76],[-12.76,-14.66],[-12.78,-14.73],[-12.88,-14.68],[-12.94,-14.75],[-13.03,-14.71],[-12.91,-14.64],[-12.99,-14.59],[-13.1,-14.75],[-13.05,-14.54],[-13.15,-14.8],[-13.31,-14.83],[-13.28,-14.67],[-13.17,-14.6],[-13.37,-14.59],[-13.31,-14.66],[-13.36,-14.77],[-13.48,-14.79],[-13.46,-14.66],[-13.54,-14.65],[-13.74,-14.75],[-13.72,-14.86],[-13.88,-14.91],[-14,-14.76],[-14.17,-14.76],[-14.3,-14.6],[-14.47,-14.84],[-14.54,-14.86],[-14.56,-14.7],[-14.65,-14.81],[-14.73,-14.79],[-14.81,-14.94],[-14.86,-14.59],[-14.76,-14.56],[-14.87,-14.49],[-14.9,-14.29],[-14.96,-14.36],[-14.87,-14.42],[-14.89,-14.51],[-14.99,-14.6],[-14.91,-14.83],[-15.04,-14.96],[-15,-14.78],[-15.21,-14.81],[-15.28,-14.95],[-15.2,-15.03],[-15.4,-15.25],[-15.65,-15.23],[-15.68,-15.29],[-15.79,-15.23],[-15.73,-15.16],[-15.79,-15.2],[-15.93,-14.9],[-15.99,-15.06],[-15.89,-15.05],[-15.89,-15.11],[-16.12,-15.13],[-16.29,-15.34],[-16.27,-15.21],[-16.38,-15.14],[-16.29,-14.86],[-16.17,-14.77],[-16.35,-14.63],[-16.34,-14.38],[-16.62,-14.14],[-16.63,-14.05],[-16.86,-14.08],[-16.84,-13.91],[-16.96,-13.78],[-16.82,-13.5],[-16.86,-13.39],[-16.55,-13.15],[-16.75,-12.83],[-16.95,-12.75],[-16.95,-12.65],[-16.73,-12.44],[-16.79,-12.19],[-16.63,-12.05],[-16.86,-11.86],[-16.68,-11.55],[-16.34,-11.48],[-16.32,-11],[-16.02,-10.91],[-15.85,-10.24],[-15.42,-10.18],[-15.47,-10.01],[-15.42,-9.77],[-15.7,-9.67],[-15.73,-9.49],[-15.7,-9.34],[-15.56,-9.27],[-15.51,-9.11],[-15.19,-9.25],[-15.07,-9.15],[-14.92,-9.16],[-14.93,-9.07],[-14.41,-8.67],[-14.47,-8.47],[-14.42,-8.31],[-14.54,-8.08],[-14.43,-7.76],[-14.53,-7.61],[-14.83,-7.46],[-14.76,-6.88],[-15.14,-6.69],[-15.23,-5.97],[-15.41,-5.82],[-15.28,-5.5],[-15.32,-5.25],[-15.44,-5.25],[-15.48,-5.15],[-15.45,-4.93],[-15.82,-4.63],[-15.71,-4.66],[-15.59,-4.56],[-15.48,-4.61],[-15.34,-4.5],[-15.21,-4.55],[-15.16,-4.37],[-15.13,-4.46],[-15.02,-4.45],[-14.94,-4.32],[-14.78,-4.32],[-14.51,-4.07],[-14.43,-4.1],[-14.4,-4],[-14.37,-4.05],[-14.18,-3.95],[-13.99,-4.19],[-13.9,-4.11],[-13.81,-4.17],[-13.8,-4.07],[-13.68,-4.13],[-13.61,-4.09],[-13.41,-4.33],[-13.3,-4.29],[-13.32,-4.2],[-13.18,-4.2],[-13.05,-4.02],[-12.95,-4.02],[-13.03,-4.1],[-12.98,-4.22],[-12.88,-4.07],[-12.75,-4.13],[-12.74,-4.01],[-12.66,-4.05],[-12.67,-4.14],[-12.58,-4.16],[-12.47,-4],[-12.37,-4],[-12.3,-4.1],[-12.19,-4.09],[-12.17,-4.01],[-12.14,-4.08],[-12.06,-4.06],[-12,-3.9],[-12.03,-4.03],[-11.96,-4.08],[-11.8,-4.07],[-11.8,-4],[-11.66,-3.95],[-11.44,-4.13],[-11.27,-4.13],[-11.32,-4.21],[-11.27,-4.2],[-11.25,-4.3],[-11.14,-4.09],[-10.99,-4.1],[-10.93,-4.55],[-11.13,-4.93],[-10.54,-5.46],[-10.53,-5.67],[-10.42,-5.85],[-10.09,-5.84],[-9.77,-5.59],[-9.42,-5.52],[-9.35,-5.54],[-9.27,-5.9],[-9.4,-6.03],[-9.29,-6.09],[-9.37,-6.28],[-9.2,-6.69],[-9.23,-7.11],[-9.42,-7.08],[-9.52,-7.27],[-9.79,-7.37],[-9.85,-7.25],[-10.1,-7.09],[-10.23,-7.04],[-10.35,-7.11],[-10.45,-7.27],[-10.41,-7.44],[-10.5,-7.63],[-10.45,-7.75],[-10.51,-7.92],[-10.41,-8.04],[-10.47,-8.22],[-10.1,-8.43],[-9.72,-8.51],[-9.59,-8.63],[-9.6,-8.77],[-9.34,-8.87],[-9.16,-8.83],[-9.05,-9.15],[-8.65,-8.8],[-8.18,-8.87],[-8.09,-9.12],[-8.21,-9.28],[-7.8,-9.56],[-7.78,-9.68],[-7.9,-9.72],[-7.89,-9.92],[-7.71,-10.07],[-7.49,-10.02],[-7.45,-9.87],[-7.05,-9.87],[-6.9,-9.94],[-6.87,-10.07],[-7.01,-10.19],[-6.91,-10.29],[-6.4,-10.2],[-6.38,-10.37],[-5.92,-10.45],[-5.94,-10.83],[-5.78,-10.93],[-5.83,-11.09],[-6.05,-11.21]],"holes":[]},{"outer":[[-13,-20.67],[-12.98,-20.53],[-13.06,-20.48],[-12.74,-20.03],[-12.55,-20.15],[-12.39,-20],[-12.39,-20.06],[-12.33,-20.04],[-12.38,-20.01],[-12.32,-20.02],[-12.09,-19.37],[-11.99,-19.34],[-11.87,-18.97],[-11.85,-19.04],[-11.67,-18.61],[-11.47,-18.37],[-11.27,-18.37],[-10.91,-17.73],[-10.34,-17.41],[-9.94,-16.83],[-9.67,-16.7],[-9.47,-16.93],[-9.47,-17.11],[-9.72,-17.38],[-9.84,-17.86],[-10.73,-19],[-10.74,-19.77],[-10.55,-19.94],[-10.49,-20.25],[-10.26,-20.42],[-10.2,-20.71],[-10.14,-20.69],[-10.17,-20.79],[-11.2,-21.23],[-11.68,-21.63],[-11.88,-21.59],[-12.32,-21.74],[-12.33,-21.51],[-12.62,-21.34],[-12.52,-21.12],[-12.41,-21.1],[-12.4,-20.93],[-12.55,-20.98],[-12.61,-21.1],[-12.8,-21.02],[-13.02,-21.11],[-12.85,-20.94]],"holes":[]},{"outer":[[-7.7,-15.87],[-7.57,-15.81],[-7.52,-15.86],[-7.59,-15.93],[-7.46,-15.92],[-7.56,-15.99],[-7.44,-15.95],[-7.41,-16.02],[-7.49,-16.1],[-7.39,-16.06],[-7.33,-16.19],[-7.6,-16.2],[-7.72,-16.13],[-7.75,-15.89]],"holes":[]},{"outer":[[-7.01,-15.62],[-6.91,-15.64],[-6.9,-15.71],[-7.01,-15.69],[-6.89,-15.82],[-7.24,-15.87],[-7.26,-15.68]],"holes":[]}],"neighbors":["JP-26","JP-27","JP-31","JP-33"]},"JP-18":{"center":[2.18,-1.8],"area":48.8,"polygons":[{"outer":[[-4.98,-5.3],[-5.16,-5.64],[-5.03,-5.58],[-5.05,-5.73],[-4.94,-5.63],[-4.93,-5.72],[-4.81,-5.73],[-4.83,-5.6],[-4.76,-5.58],[-4.9,-5.52],[-4.83,-5.49],[-4.86,-5.36],[-4.69,-5.39],[-4.69,-5.68],[-4.78,-5.92],[-4.6,-6.1],[-4.46,-6.13],[-4.35,-6.03],[-4.3,-6.11],[-4.13,-6.09],[-3.85,-5.82],[-3.7,-5.77],[-3.58,-5.55],[-3.29,-5.43],[-3.33,-5.48],[-3.24,-5.54],[-3.31,-5.58],[-3.21,-5.7],[-3.32,-5.63],[-3.58,-5.73],[-3.48,-5.77],[-3.47,-5.92],[-3.62,-6.14],[-3.97,-6.06],[-4.07,-6.12],[-3.42,-6.26],[-3.28,-6.07],[-3.1,-6.16],[-2.91,-6.06],[-2.76,-6.2],[-2.71,-6.09],[-2.55,-6.07],[-2.41,-5.63],[-2.28,-5.59],[-2.34,-5.54],[-2.53,-5.57],[-2.58,-5.69],[-2.74,-5.76],[-2.75,-5.51],[-3.02,-5.45],[-2.77,-5.16],[-2.43,-5.2],[-2.36,-5.48],[-2.23,-5.47],[-2.27,-5.31],[-2.01,-5.5],[-2.08,-5.58],[-1.96,-5.7],[-1.9,-5.6],[-1.87,-5.67],[-1.79,-5.65],[-1.82,-5.55],[-1.61,-5.57],[-1.69,-5.38],[-1.93,-5.14],[-1.87,-5.16],[-1.83,-5.07],[-1.57,-5.25],[-1.39,-5.01],[-1.4,-4.8],[-1.53,-4.71],[-1.63,-4.76],[-1.68,-4.68],[-1.57,-4.55],[-1.71,-4.51],[-1.71,-4.42],[-1.62,-4.42],[-1.72,-4.35],[-1.8,-4.41],[-1.8,-4.29],[-1.49,-4.37],[-1.52,-4.48],[-1.37,-4.51],[-1.39,-4.62],[-1.28,-4.7],[-1.12,-4.59],[-1.03,-4.66],[-1.02,-4.55],[-0.9,-4.5],[-0.84,-4.69],[-0.68,-4.66],[-0.48,-4.48],[-0.49,-4.39],[-0.36,-4.53],[-0.21,-4.47],[-0.14,-4.29],[-0.36,-4.12],[-0.24,-3.63],[-0.28,-3.45],[-0.38,-3.54],[-0.33,-3.59],[-0.43,-3.56],[-0.44,-3.34],[-0.31,-3.17],[-0.18,-3.2],[0.17,-2.83],[0.32,-3],[0.37,-3.13],[0.23,-3],[0.22,-3.06],[0.37,-3.28],[0.37,-3.48],[0.43,-3.53],[0.43,-3.71],[0.32,-3.69],[0.25,-3.84],[0.41,-3.95],[0.44,-4.11],[0.7,-4.07],[0.6,-4.03],[0.72,-3.99],[0.72,-3.86],[0.63,-3.85],[0.84,-3.79],[0.76,-3.56],[0.9,-3.47],[0.96,-3.29],[0.94,-3.17],[0.83,-3.13],[0.97,-3.04],[0.97,-2.66],[0.69,-2.11],[-0.07,-1.35],[-0.03,-0.78],[-0.41,-0.21],[-0.31,0.02],[0.1,0.4],[0.27,1.15],[0.47,1.31],[0.53,1.55],[0.89,1.83],[0.88,1.93],[1.11,2.31],[1.09,2.46],[1.16,2.28],[1.05,2.08],[1.26,2.31],[1.3,2.46],[1.15,2.41],[1.31,2.66],[1.2,3],[1.44,3.06],[1.65,3.02],[2.37,3.54],[2.51,3.47],[2.49,3.36],[2.57,3.34],[2.59,3.18],[2.92,3.1],[3.08,2.82],[3.23,2.76],[3.18,2.51],[3.26,2.22],[3.48,1.98],[3.97,2.07],[4.02,1.88],[4.28,1.65],[4.43,1.64],[4.74,1.91],[4.96,1.75],[5.43,1.84],[5.47,1.74],[5.84,1.55],[5.97,1.3],[6.32,1.11],[6.43,0.81],[7.32,1.04],[7.43,0.83],[7.11,0.59],[7.06,-0.05],[7.3,-0.14],[7.31,-0.52],[7.7,-0.65],[7.61,-0.89],[7.9,-1.07],[8.08,-1.69],[8.01,-1.86],[7.79,-1.88],[7.66,-2.41],[7.53,-2.41],[7.42,-2.27],[7.19,-2.39],[7.02,-2.3],[6.89,-2.5],[6.57,-2.48],[6.39,-2.6],[6.26,-2.32],[6.04,-2.56],[5.82,-2.42],[5.54,-2.67],[5.29,-2.65],[5.08,-2.54],[4.91,-3],[4.72,-2.68],[4.18,-2.7],[3.66,-2.46],[3.36,-2.69],[3.18,-2.7],[3.09,-2.99],[3.16,-3.08],[3.14,-3.4],[2.83,-3.71],[2.9,-3.87],[2.73,-4.1],[2.28,-3.81],[2.06,-3.82],[1.85,-3.57],[1.47,-3.62],[1.31,-3.97],[1.46,-4.09],[1.72,-4.82],[1.62,-5.01],[1.65,-5.21],[1.18,-5.09],[1.11,-5.01],[1.03,-5.65],[0.81,-5.51],[0.67,-5.68],[0.47,-5.59],[0.26,-5.65],[0.28,-5.72],[0.04,-6.11],[-0.1,-6.09],[-0.18,-6.16],[-0.27,-6],[-0.46,-5.93],[-0.51,-5.75],[-0.59,-5.75],[-0.82,-6.35],[-0.83,-6.81],[-1.04,-6.96],[-1.06,-7.16],[-1.31,-7.27],[-1.41,-7.19],[-1.43,-7.06],[-1.81,-7.04],[-1.87,-7.38],[-2.03,-7.36],[-2.24,-7.73],[-2.52,-7.7],[-2.61,-7.79],[-2.73,-7.74],[-2.9,-7.88],[-3.48,-7.6],[-3.92,-7.53],[-4,-7.58],[-4.09,-7.5],[-4.59,-7.44],[-4.6,-6.96],[-4.75,-6.91],[-4.83,-6.96],[-4.9,-6.89],[-4.87,-6.75],[-4.97,-6.73],[-4.99,-6.62],[-5.26,-6.38],[-5.08,-6.13],[-5.08,-5.93],[-5.34,-5.69],[-5.24,-5.42]],"holes":[]}],"neighbors":["JP-17","JP-21","JP-25","JP-26"]},"JP-25":{"center":[1.31,-9.37],"area":46.3,"polygons":[{"outer":[[-2.24,-7.73],[-2.03,-7.36],[-1.87,-7.38],[-1.81,-7.04],[-1.43,-7.06],[-1.41,-7.19],[-1.31,-7.27],[-1.06,-7.16],[-1.04,-6.96],[-0.83,-6.81],[-0.82,-6.35],[-0.59,-5.75],[-0.51,-5.75],[-0.46,-5.93],[-0.27,-6],[-0.18,-6.16],[-0.1,-6.09],[0.04,-6.11],[0.28,-5.72],[0.26,-5.65],[0.47,-5.59],[0.67,-5.68],[0.81,-5.51],[1.03,-5.65],[1.11,-5.01],[1.18,-5.09],[1.65,-5.21],[1.62,-5.01],[1.72,-4.82],[1.46,-4.09],[1.31,-3.97],[1.47,-3.62],[1.85,-3.57],[2.06,-3.82],[2.28,-3.81],[2.73,-4.1],[2.71,-4.36],[2.8,-4.55],[3.07,-4.52],[3.14,-4.6],[3.06,-4.73],[3.15,-4.99],[3.08,-5.43],[3.27,-5.4],[3.36,-5.57],[3.46,-5.52],[3.52,-5.3],[3.62,-5.28],[3.73,-5.6],[3.89,-5.64],[3.94,-5.84],[3.83,-5.92],[3.75,-6.13],[3.9,-6.36],[4.08,-6.41],[4.14,-6.62],[4,-6.98],[4.31,-7.33],[4.24,-7.45],[4,-7.56],[3.99,-7.77],[4.09,-7.75],[4.1,-7.82],[3.95,-8.34],[3.8,-8.52],[3.85,-8.91],[3.66,-9.08],[4.03,-9.39],[4.06,-9.55],[3.97,-9.75],[4.12,-9.79],[4.41,-10.06],[4.42,-10.17],[4.31,-10.21],[4.23,-10.43],[4.35,-10.52],[4.27,-10.6],[4.29,-10.97],[4.23,-11.01],[4.29,-11.2],[4.06,-11.41],[4.06,-11.63],[4.12,-11.65],[4.05,-11.77],[4.04,-12.23],[3.84,-12.58],[3.74,-12.57],[3.62,-12.69],[3.64,-12.91],[3.57,-12.94],[3.55,-13.14],[3.04,-13.36],[3.04,-13.43],[2.84,-13.56],[2.69,-13.51],[2.43,-13.71],[1.92,-13.56],[1.74,-13.44],[1.73,-13.35],[1.44,-13.42],[1.33,-13.34],[1.27,-13.4],[1.08,-13.18],[0.95,-13.33],[0.85,-13.31],[0.83,-13.47],[1,-13.56],[1.2,-13.53],[1.23,-13.66],[1.04,-13.77],[1.01,-13.91],[0.84,-13.95],[0.92,-14.17],[0.88,-14.25],[0.22,-14.5],[0.1,-14.4],[0.27,-14.14],[0.16,-14.05],[0.06,-14.09],[0.04,-13.87],[-0.29,-13.95],[-0.27,-13.85],[-0.37,-13.74],[-0.52,-13.78],[-0.57,-13.28],[-0.99,-13.54],[-1.29,-13.29],[-1.33,-13.16],[-1.25,-13.08],[-1.18,-12.64],[-1.43,-12.35],[-1.39,-12.21],[-1.46,-12.1],[-1.68,-12.11],[-1.59,-11.99],[-1.75,-11.82],[-1.6,-11.85],[-1.61,-11.74],[-1.68,-11.73],[-1.8,-11.46],[-1.6,-11.33],[-1.6,-10.9],[-1.39,-10.16],[-1.5,-10.01],[-1.66,-9.36],[-1.57,-9.29],[-1.61,-9.11],[-1.35,-8.6],[-1.39,-8.53],[-1.55,-8.69],[-1.65,-8.68],[-1.85,-8.2],[-2.03,-8.12],[-2.13,-7.91],[-2.29,-7.87]],"holes":[]}],"neighbors":["JP-18","JP-21","JP-24","JP-26"]},"JP-29":{"center":[-1.27,-20.17],"area":42,"polygons":[{"outer":[[-3.39,-19.4],[-3.26,-19.23],[-3.14,-19.2],[-3.11,-19.09],[-3.26,-18.92],[-3.12,-18.81],[-3.04,-18.58],[-3.06,-18.17],[-3.17,-17.97],[-3.13,-17.7],[-3.28,-17.64],[-3.31,-17.47],[-3.39,-17.47],[-3.33,-17.25],[-3.09,-16.98],[-3.15,-16.78],[-3.4,-16.71],[-3.31,-16.62],[-3.26,-16.18],[-3.12,-15.87],[-3.17,-15.58],[-2.87,-15.31],[-2.94,-15.08],[-2.81,-14.95],[-2.82,-14.64],[-2.71,-14.71],[-2.63,-14.66],[-2.59,-14.94],[-2.36,-15.17],[-2.37,-15.27],[-1.95,-15.32],[-1.84,-15.43],[-1.46,-15.53],[-1.2,-15.43],[-1.07,-15.5],[-1,-15.23],[-0.73,-14.91],[-0.72,-15.12],[-0.55,-15.15],[-0.44,-15.02],[-0.4,-15.12],[-0.23,-15.11],[-0.13,-15.42],[0.09,-15.4],[0.13,-15.51],[0.28,-15.52],[0.42,-15.17],[0.54,-15.14],[0.69,-15.42],[0.52,-15.55],[0.73,-15.63],[0.84,-15.9],[0.76,-16.09],[0.63,-16.18],[0.38,-16.06],[0.49,-16.17],[0.63,-16.18],[0.71,-16.38],[0.45,-16.79],[0.48,-17.04],[0.81,-17.29],[1.07,-17.32],[1.11,-17.45],[1.34,-17.27],[1.46,-17.34],[1.51,-17.28],[1.66,-17.55],[1.63,-17.76],[1.77,-17.8],[2.09,-17.65],[2.08,-17.98],[2.23,-18.09],[2.09,-18.23],[2,-18.62],[1.54,-18.61],[1.47,-18.7],[1.26,-18.65],[0.93,-18.78],[0.86,-18.86],[0.88,-19.01],[0.67,-19.27],[0.87,-19.51],[0.99,-19.96],[1.26,-20.21],[0.92,-20.38],[0.95,-20.53],[1.17,-20.76],[1.15,-20.87],[1.28,-20.98],[1.27,-21.09],[1.07,-21.26],[1.15,-21.43],[0.95,-21.57],[0.9,-21.72],[1.06,-21.78],[1.01,-21.92],[1.11,-22.08],[1.03,-22.17],[1.05,-22.48],[0.97,-22.57],[1.05,-22.76],[0.99,-22.85],[1.15,-23.01],[0.91,-23.01],[0.89,-23.42],[1.01,-23.69],[0.94,-23.73],[0.71,-23.59],[0.51,-23.61],[0.36,-23.51],[0.31,-23.62],[0.18,-23.57],[0.03,-23.88],[-0.24,-24.17],[-0.57,-24.29],[-0.71,-24.22],[-0.82,-24.33],[-1.04,-24.65],[-0.88,-24.98],[-1.03,-24.96],[-1.02,-25.12],[-1.16,-25.09],[-1.16,-24.99],[-1.3,-24.94],[-1.27,-25.03],[-1.37,-25.18],[-1.35,-25.35],[-1.25,-25.34],[-1.14,-25.45],[-1.23,-25.55],[-1.22,-25.66],[-1.34,-25.65],[-1.34,-25.48],[-1.38,-25.52],[-1.44,-25.27],[-1.86,-25.12],[-1.93,-25.25],[-2.37,-25.38],[-2.68,-25.16],[-3.05,-25.15],[-3.3,-25.23],[-3.28,-25.33],[-3.42,-25.48],[-3.71,-25.54],[-3.63,-25.4],[-3.66,-25.22],[-3.87,-25.17],[-3.78,-25.04],[-3.72,-24.55],[-3.52,-24.59],[-3.51,-24.18],[-3.67,-23.88],[-3.94,-23.84],[-3.89,-23.62],[-4.07,-23.3],[-4.2,-23.31],[-4.47,-23.1],[-4.37,-22.98],[-4.4,-22.82],[-4.09,-22.61],[-3.98,-22.22],[-3.67,-22.1],[-3.68,-21.98],[-3.45,-21.74],[-3.55,-21.55],[-3.42,-21.37],[-3.13,-21.32],[-2.83,-21.5],[-2.62,-21.26],[-2.75,-20.81],[-2.99,-20.66],[-3.1,-20.75],[-3.18,-20.62],[-3.21,-20.13],[-3.31,-20.01],[-3.27,-19.73]],"holes":[]}],"neighbors":["JP-24","JP-26","JP-27","JP-30"]},"JP-21":{"center":[10.23,-2.63],"area":123.3,"polygons":[{"outer":[[2.73,-4.1],[2.9,-3.87],[2.83,-3.71],[3.14,-3.4],[3.16,-3.08],[3.09,-2.99],[3.18,-2.7],[3.36,-2.69],[3.66,-2.46],[4.18,-2.7],[4.72,-2.68],[4.91,-3],[5.08,-2.54],[5.29,-2.65],[5.54,-2.67],[5.82,-2.42],[6.04,-2.56],[6.26,-2.32],[6.39,-2.6],[6.57,-2.48],[6.89,-2.5],[7.02,-2.3],[7.19,-2.39],[7.42,-2.27],[7.53,-2.41],[7.66,-2.41],[7.79,-1.88],[8.01,-1.86],[8.08,-1.69],[7.9,-1.07],[7.61,-0.89],[7.7,-0.65],[7.31,-0.52],[7.3,-0.14],[7.06,-0.05],[7.11,0.59],[7.43,0.83],[7.32,1.04],[7.57,1.61],[7.44,1.95],[7.75,2.07],[7.79,2.24],[7.99,2.42],[7.97,2.53],[8.27,2.97],[8.09,3.19],[7.91,3.2],[7.69,3.59],[7.81,3.67],[8.02,3.63],[8.08,3.68],[8.18,3.99],[8.13,4.17],[8.4,4.2],[8.46,4.41],[8.49,4.11],[8.64,4.15],[8.81,4.33],[9.27,4.07],[9.45,3.72],[9.3,3.34],[9.47,3.29],[9.57,3.44],[9.83,3.52],[9.9,3.82],[10.07,3.81],[10.21,3.94],[10.28,4.11],[10.18,4.15],[10.31,4.39],[10.28,4.48],[10.47,4.61],[10.63,4.61],[10.6,4.76],[11.27,5.48],[11.41,5.4],[11.57,5.46],[11.7,5.13],[12.11,5.54],[12.2,5.41],[12.41,5.58],[12.61,5.5],[12.7,5.57],[12.79,5.53],[12.79,5.41],[12.67,5.23],[12.8,5.09],[13.12,5.19],[13.22,5.4],[13.49,5.52],[13.54,5.24],[13.69,5.1],[14.18,4.95],[14.31,5.1],[14.6,5.11],[14.96,4.7],[15.41,4.68],[15.41,4.46],[15.7,4.38],[15.88,4.11],[15.97,4.1],[16.05,3.66],[16,3.47],[15.68,3.18],[15.37,2.64],[15.27,2.62],[15.33,2.37],[15.49,2.29],[15.48,2.06],[15.09,1.68],[15.15,1.56],[15.05,1.36],[15.09,1.27],[15.32,1.02],[15.5,0.91],[15.67,0.92],[15.67,0.72],[15.51,0.51],[15.48,0.16],[15.3,-0.05],[14.98,-0.21],[14.97,-0.4],[14.8,-0.69],[14.6,-0.72],[14.33,-1.27],[14.16,-1.33],[13.93,-1.13],[13.4,-1.29],[13.25,-1.45],[13.21,-1.85],[12.94,-1.9],[12.86,-2.26],[12.99,-2.42],[13.51,-2.42],[13.53,-2.67],[13.92,-2.75],[13.98,-2.9],[14.17,-2.86],[14.24,-3.11],[14.42,-3.3],[14.42,-3.53],[14.54,-3.62],[14.53,-3.74],[14.91,-4.01],[15,-4.19],[14.94,-4.34],[14.82,-4.39],[14.7,-4.7],[14.93,-4.99],[15.25,-4.99],[15.18,-5.18],[15.28,-5.46],[15.61,-5.6],[15.84,-5.88],[15.77,-6.07],[15.84,-6.36],[15.71,-6.39],[15.47,-6.64],[15.68,-6.83],[15.74,-7.05],[15.84,-7.07],[15.87,-7.19],[15.71,-7.3],[15.29,-7.2],[15.31,-7.31],[15.52,-7.45],[15.57,-8],[15.12,-8.28],[15.16,-8.53],[15.16,-8.6],[14.99,-8.63],[14.75,-8.6],[14.76,-8.72],[13.88,-9.33],[13.76,-9.12],[13.67,-9.18],[13.6,-9.1],[13.47,-9.11],[13.43,-8.88],[13.05,-8.91],[13.05,-8.72],[12.7,-8.51],[12.38,-8.51],[12.26,-8.58],[12.21,-8.73],[11.88,-8.93],[11.77,-8.88],[11.72,-8.96],[11.52,-8.96],[11.31,-8.6],[11.12,-8.64],[10.99,-8.48],[10.7,-8.38],[10.64,-8.51],[10.5,-8.49],[10.5,-8.34],[10.36,-8.29],[10.33,-8.18],[10.42,-8.08],[10.37,-7.97],[10.17,-7.96],[10.16,-7.61],[9.85,-7.42],[9.73,-7.42],[9.6,-7.19],[9.5,-7.16],[9.64,-6.91],[9.4,-6.94],[9.33,-7.21],[8.95,-7.45],[8.4,-7.53],[8.1,-7.73],[7.77,-7.67],[7.71,-7.58],[7.5,-7.57],[7.4,-7.67],[7.05,-8.45],[6.58,-9.09],[6.63,-9.57],[6.53,-9.73],[6.53,-10.38],[6.28,-10.01],[6.26,-10.27],[5.98,-10.2],[5.85,-9.86],[5.71,-9.79],[5.59,-9.57],[5.44,-9.52],[5.41,-9.35],[5.31,-9.36],[5.34,-9.2],[5.25,-9.15],[5.19,-8.92],[5.01,-8.95],[4.91,-9.18],[4.68,-9.12],[4.57,-9.21],[4.53,-9.14],[4.29,-9.4],[4.18,-9.25],[4.03,-9.39],[3.66,-9.08],[3.85,-8.91],[3.8,-8.52],[3.95,-8.34],[4.1,-7.82],[4.09,-7.75],[3.99,-7.77],[4,-7.56],[4.24,-7.45],[4.31,-7.33],[4,-6.98],[4.14,-6.62],[4.08,-6.41],[3.9,-6.36],[3.75,-6.13],[3.83,-5.92],[3.94,-5.84],[3.89,-5.64],[3.73,-5.6],[3.62,-5.28],[3.52,-5.3],[3.46,-5.52],[3.36,-5.57],[3.27,-5.4],[3.08,-5.43],[3.15,-4.99],[3.06,-4.73],[3.14,-4.6],[3.07,-4.52],[2.8,-4.55],[2.71,-4.36]],"holes":[]}],"neighbors":["JP-16","JP-17","JP-18","JP-20","JP-23","JP-24","JP-25"]},"JP-24":{"center":[3.66,-17.77],"area":66,"polygons":[{"outer":[[0.22,-14.5],[0.88,-14.25],[0.92,-14.17],[0.84,-13.95],[1.01,-13.91],[1.04,-13.77],[1.23,-13.66],[1.2,-13.53],[1,-13.56],[0.83,-13.47],[0.85,-13.31],[0.95,-13.33],[1.08,-13.18],[1.27,-13.4],[1.33,-13.34],[1.44,-13.42],[1.73,-13.35],[1.74,-13.44],[1.92,-13.56],[2.43,-13.71],[2.69,-13.51],[2.84,-13.56],[3.04,-13.43],[3.04,-13.36],[3.55,-13.14],[3.57,-12.94],[3.64,-12.91],[3.62,-12.69],[3.74,-12.57],[3.84,-12.58],[4.04,-12.23],[4.05,-11.77],[4.12,-11.65],[4.06,-11.63],[4.06,-11.41],[4.29,-11.2],[4.23,-11.01],[4.29,-10.97],[4.27,-10.6],[4.35,-10.52],[4.23,-10.43],[4.31,-10.21],[4.42,-10.17],[4.41,-10.06],[4.12,-9.79],[3.97,-9.75],[4.06,-9.55],[4.03,-9.39],[4.18,-9.25],[4.29,-9.4],[4.53,-9.14],[4.57,-9.21],[4.68,-9.12],[4.91,-9.18],[5.01,-8.95],[5.19,-8.92],[5.25,-9.15],[5.34,-9.2],[5.31,-9.36],[5.41,-9.35],[5.44,-9.52],[5.59,-9.57],[5.71,-9.79],[5.85,-9.86],[5.98,-10.2],[6.26,-10.27],[6.28,-10.01],[6.53,-10.38],[6.75,-10.5],[7.28,-11.04],[7.31,-11.36],[7.48,-11.74],[7.18,-11.61],[6.82,-11.74],[6.8,-11.91],[6.46,-11.93],[6.33,-12.08],[6.56,-11.97],[6.42,-12.08],[6.58,-12.16],[6.48,-12.32],[6.31,-12.27],[6.31,-12.1],[6.27,-12.49],[6.19,-12.48],[6.19,-12.56],[6.26,-12.55],[6.15,-12.61],[6.22,-12.73],[6.29,-12.64],[6.44,-12.65],[6.47,-12.76],[6.26,-12.79],[6.28,-13.15],[6.08,-13.58],[5.32,-14.64],[5.15,-15.06],[5.07,-15.76],[5.21,-15.87],[5.26,-15.8],[5.31,-15.84],[5.26,-15.9],[5.33,-15.95],[5.35,-15.83],[5.41,-15.94],[5.28,-16.04],[5.31,-16.46],[5.28,-16.53],[5.19,-16.51],[5.21,-16.59],[5.13,-16.59],[5.12,-16.67],[5.26,-16.72],[5.46,-16.62],[5.53,-16.77],[5.63,-16.75],[5.57,-16.68],[5.63,-16.75],[6.12,-16.83],[6.29,-16.94],[6.48,-17.31],[7.02,-17.49],[7.52,-17.89],[7.86,-17.9],[7.91,-18.18],[8.04,-18.15],[7.99,-17.95],[8.08,-17.93],[8.11,-18.1],[8.22,-18.12],[8.21,-18.27],[8.41,-18.23],[8.52,-18.31],[8.47,-18.46],[8.39,-18.47],[8.47,-18.51],[8.4,-18.55],[8.51,-18.52],[8.5,-18.6],[8.59,-18.6],[8.5,-18.86],[8.65,-18.78],[8.57,-18.72],[8.73,-18.63],[8.67,-18.59],[8.71,-18.55],[8.84,-18.53],[8.96,-18.65],[8.92,-18.89],[9.01,-19.04],[8.83,-19.23],[8.86,-19.49],[8.72,-19.46],[8.71,-19.33],[8.61,-19.4],[8.62,-19.29],[8.54,-19.34],[8.55,-19.44],[8.44,-19.34],[8.51,-19.54],[8.43,-19.49],[8.46,-19.56],[8.33,-19.64],[8.22,-19.53],[8.09,-19.66],[7.89,-19.59],[8.02,-19.77],[8.13,-19.74],[8.22,-19.56],[8.28,-19.59],[8.27,-19.73],[8.39,-19.62],[8.42,-19.89],[8.66,-19.61],[8.83,-19.62],[8.56,-19.86],[8.52,-19.99],[8.66,-20.24],[8.59,-20.42],[8.76,-20.66],[8.44,-20.72],[8.43,-20.86],[8.27,-20.76],[8.38,-20.75],[8.37,-20.69],[8.28,-20.71],[8.34,-20.65],[8.3,-20.62],[8.22,-20.69],[8.2,-20.62],[8.19,-20.74],[8.15,-20.69],[8.09,-20.76],[8.04,-20.58],[8.14,-20.59],[8.09,-20.5],[8.3,-20.58],[8.41,-20.54],[8.23,-20.5],[8.26,-20.38],[8.18,-20.47],[8.05,-20.43],[8.08,-20.32],[8.16,-20.39],[8.15,-20.31],[8.28,-20.31],[8.16,-20.29],[8.23,-20.23],[8.13,-20.31],[8.01,-20.28],[8.01,-20.21],[7.82,-20.3],[7.79,-20.18],[7.87,-20.06],[7.69,-20.29],[7.88,-20.42],[7.77,-20.43],[7.75,-20.52],[7.55,-20.5],[7.62,-20.41],[7.51,-20.45],[7.59,-20.32],[7.49,-20.3],[7.55,-20.22],[7.47,-20.29],[7.4,-20.21],[7.43,-20.34],[7.37,-20.32],[7.38,-20.39],[7.3,-20.41],[7.42,-20.49],[7.01,-20.35],[6.67,-20.59],[6.63,-20.47],[6.71,-20.48],[6.69,-20.32],[6.8,-20.25],[6.74,-20.17],[6.81,-20.19],[6.82,-20.09],[6.89,-20.19],[6.84,-20.05],[6.92,-20.03],[6.96,-20.13],[6.94,-20.03],[7.1,-20.01],[7.01,-19.99],[7.05,-19.88],[6.94,-19.93],[6.93,-19.83],[6.86,-19.97],[6.87,-19.81],[6.72,-19.83],[6.75,-19.98],[6.63,-20.12],[6.68,-19.97],[6.58,-19.95],[6.71,-19.85],[6.57,-19.94],[6.43,-19.85],[6.37,-19.92],[6.51,-19.95],[6.45,-20.05],[6.53,-20.11],[6.39,-20.06],[6.39,-20.17],[6.32,-20.12],[6.18,-20.29],[6.34,-20.2],[6.41,-20.29],[6.48,-20.25],[6.45,-20.19],[6.58,-20.21],[6.31,-20.49],[6.41,-20.53],[6.18,-20.58],[6.18,-20.69],[6,-20.73],[5.88,-20.9],[5.69,-20.91],[5.61,-20.76],[5.64,-20.7],[5.72,-20.8],[5.73,-20.74],[5.62,-20.66],[5.54,-20.7],[5.6,-20.58],[5.64,-20.65],[5.72,-20.56],[5.78,-20.62],[5.74,-20.46],[5.72,-20.54],[5.65,-20.47],[5.64,-20.55],[5.42,-20.58],[5.44,-20.7],[5.33,-20.61],[5.42,-20.79],[5.32,-21],[5.22,-20.93],[5.25,-20.66],[5.11,-20.89],[5.15,-20.72],[5.07,-20.71],[5.08,-20.8],[4.91,-20.65],[4.94,-20.97],[5.04,-21.11],[4.95,-21.09],[4.86,-20.89],[4.76,-20.98],[4.85,-20.97],[4.9,-21.08],[4.74,-21.05],[4.71,-21.13],[4.75,-21.19],[4.92,-21.15],[4.93,-21.25],[4.85,-21.23],[4.67,-21.36],[4.69,-21.27],[4.51,-21.23],[4.46,-21.06],[4.6,-21.01],[4.52,-20.91],[4.43,-21.05],[4.27,-21.03],[4.42,-21.09],[4.39,-21.26],[4.47,-21.31],[4.39,-21.37],[4.17,-21.37],[4.16,-21.43],[3.87,-21.57],[3.79,-21.45],[3.9,-21.43],[3.89,-21.37],[3.79,-21.37],[3.53,-21.73],[3.48,-21.61],[3.39,-21.66],[3.38,-21.54],[3.49,-21.51],[3.43,-21.45],[3.27,-21.62],[3.13,-21.65],[3.21,-21.68],[3.31,-21.6],[3.25,-21.83],[3.13,-21.76],[3.08,-21.85],[2.95,-21.84],[2.8,-22.12],[2.7,-22.07],[2.78,-22.2],[2.68,-22.35],[2.84,-22.48],[2.76,-22.59],[2.87,-22.66],[2.9,-22.58],[3.06,-22.61],[2.99,-22.64],[2.89,-22.96],[2.82,-22.84],[2.59,-23.02],[2.65,-22.98],[2.57,-22.83],[2.66,-22.77],[2.52,-22.81],[2.51,-22.95],[2.43,-22.88],[2.41,-22.77],[2.67,-22.55],[2.61,-22.45],[2.45,-22.66],[2.21,-22.8],[2.3,-22.96],[1.95,-23.09],[2.06,-23.24],[2.45,-23.26],[2.36,-23.29],[2.37,-23.54],[2.73,-23.73],[2.56,-23.87],[2.35,-23.83],[2.49,-23.94],[2.65,-23.94],[2.59,-24.08],[2.49,-24.03],[2.53,-24.14],[2.65,-24.14],[2.64,-24.33],[2.47,-24.43],[2.41,-24.33],[2.31,-24.37],[2.29,-24.22],[2.45,-24.24],[2.44,-24.18],[2.2,-24.14],[2.12,-24],[2.05,-24.01],[2.09,-24.2],[1.97,-24.34],[1.86,-24.35],[1.97,-24.44],[2.15,-24.31],[2.1,-24.42],[2.18,-24.4],[2.25,-24.65],[2.11,-24.63],[2.07,-24.83],[2.01,-24.77],[2.07,-24.74],[1.95,-24.66],[1.76,-24.73],[1.91,-24.77],[1.93,-24.96],[1.75,-25.05],[1.65,-25.04],[1.62,-24.91],[1.67,-24.89],[1.45,-24.83],[1.47,-25.05],[1.35,-25.1],[1.45,-25.23],[1.3,-25.21],[1.35,-25.3],[1.27,-25.38],[1.15,-25.21],[1.14,-25.31],[0.95,-25.41],[0.56,-26.08],[0.11,-27.32],[-0.2,-27.16],[-0.27,-27.2],[-0.23,-27.32],[-0.36,-27.3],[-0.57,-27.18],[-0.6,-26.91],[-0.7,-26.95],[-0.81,-26.8],[-0.91,-26.79],[-1.04,-26.4],[-1.4,-26.17],[-1.38,-25.52],[-1.34,-25.48],[-1.34,-25.65],[-1.22,-25.66],[-1.18,-25.54],[-0.99,-25.56],[-0.96,-25.42],[-1.05,-25.27],[-1.04,-25.42],[-1.11,-25.39],[-1.16,-25.09],[-1.02,-25.12],[-1.03,-24.96],[-0.88,-24.98],[-0.64,-24.99],[-0.66,-24.93],[-0.8,-24.92],[-0.76,-24.79],[-0.67,-24.8],[-0.69,-24.7],[-0.31,-24.86],[-0.22,-24.4],[-0.12,-24.38],[0,-24.53],[0.12,-24.4],[-0.05,-23.99],[0.04,-23.97],[0.03,-23.88],[0.18,-23.57],[0.31,-23.62],[0.36,-23.51],[0.51,-23.61],[0.71,-23.59],[0.94,-23.73],[1.01,-23.69],[0.89,-23.42],[0.91,-23.01],[1.15,-23.01],[0.99,-22.85],[1.05,-22.76],[0.97,-22.57],[1.05,-22.48],[1.03,-22.17],[1.11,-22.08],[1.01,-21.92],[1.06,-21.78],[0.9,-21.72],[0.95,-21.57],[1.15,-21.43],[1.07,-21.26],[1.27,-21.09],[1.28,-20.98],[1.15,-20.87],[1.17,-20.76],[0.95,-20.53],[0.92,-20.38],[1.26,-20.21],[0.99,-19.96],[0.87,-19.51],[0.67,-19.27],[0.88,-19.01],[0.86,-18.86],[0.93,-18.78],[1.26,-18.65],[1.47,-18.7],[1.54,-18.61],[2,-18.62],[2.09,-18.23],[2.23,-18.09],[2.08,-17.98],[2.09,-17.65],[1.77,-17.8],[1.63,-17.76],[1.66,-17.55],[1.51,-17.28],[1.46,-17.34],[1.34,-17.27],[1.11,-17.45],[1.07,-17.32],[0.81,-17.29],[0.48,-17.04],[0.45,-16.79],[0.71,-16.38],[0.63,-16.18],[0.49,-16.17],[0.38,-16.06],[0.63,-16.18],[0.76,-16.09],[0.84,-15.9],[0.73,-15.63],[0.52,-15.55],[0.69,-15.42],[0.54,-15.14],[0.37,-14.92],[0.28,-14.91],[0.33,-14.66],[0.22,-14.61]],"holes":[]},{"outer":[[7.43,-20.67],[7.67,-20.67],[7.71,-20.76],[7.7,-20.66],[7.8,-20.76],[7.87,-20.72],[7.88,-20.84],[7.94,-20.72],[8.03,-20.73],[8.06,-20.9],[8.05,-20.8],[8.11,-20.8],[8.11,-20.9],[8.26,-20.72],[8.24,-20.85],[8.27,-20.78],[8.36,-20.85],[8.25,-20.89],[8.23,-21.04],[8.16,-20.97],[7.79,-20.97],[7.43,-20.88],[7.39,-20.78],[7.28,-20.76]],"holes":[]},{"outer":[[9.6,-17.44],[9.58,-17.4],[9.54,-17.39],[9.5,-17.38],[9.48,-17.43],[9.46,-17.47],[9.5,-17.5],[9.54,-17.51],[9.58,-17.49]],"holes":[]}],"neighbors":["JP-21","JP-23","JP-25","JP-26","JP-29","JP-30"]},"JP-30":{"center":[-4.81,-25.04],"area":53,"polygons":[{"outer":[[-8.81,-20.25],[-8.68,-20.3],[-8.77,-20.44],[-8.63,-20.74],[-8.49,-20.67],[-8.38,-20.72],[-8.28,-20.59],[-8.21,-20.63],[-8.22,-20.71],[-7.72,-20.54],[-7.69,-20.3],[-7.52,-20.39],[-7.29,-20.23],[-7.07,-20.26],[-6.96,-20.19],[-6.86,-20.41],[-6.76,-20.24],[-6.5,-20.2],[-6.52,-20.11],[-6.42,-19.98],[-6.19,-20.05],[-5.85,-20.04],[-5.74,-19.9],[-5.58,-19.92],[-5.48,-19.82],[-5.19,-19.83],[-5,-19.65],[-4.78,-19.96],[-4.11,-19.49],[-3.75,-19.48],[-3.69,-19.39],[-3.39,-19.4],[-3.27,-19.73],[-3.31,-20.01],[-3.21,-20.13],[-3.18,-20.62],[-3.1,-20.75],[-2.99,-20.66],[-2.75,-20.81],[-2.62,-21.26],[-2.83,-21.5],[-3.13,-21.32],[-3.42,-21.37],[-3.55,-21.55],[-3.45,-21.74],[-3.68,-21.98],[-3.67,-22.1],[-3.98,-22.22],[-4.09,-22.61],[-4.4,-22.82],[-4.37,-22.98],[-4.47,-23.1],[-4.2,-23.31],[-4.07,-23.3],[-3.89,-23.62],[-3.94,-23.84],[-3.67,-23.88],[-3.51,-24.18],[-3.52,-24.59],[-3.72,-24.55],[-3.78,-25.04],[-3.87,-25.17],[-3.66,-25.22],[-3.63,-25.4],[-3.71,-25.54],[-3.42,-25.48],[-3.28,-25.33],[-3.3,-25.23],[-3.05,-25.15],[-2.68,-25.16],[-2.37,-25.38],[-1.93,-25.25],[-1.86,-25.12],[-1.44,-25.27],[-1.38,-25.52],[-1.4,-26.17],[-1.04,-26.4],[-0.91,-26.79],[-0.81,-26.8],[-0.7,-26.95],[-0.6,-26.91],[-0.57,-27.18],[-0.36,-27.3],[-0.23,-27.32],[-0.27,-27.2],[-0.2,-27.16],[0.11,-27.32],[-0.06,-27.56],[-0.11,-27.79],[-0.27,-27.93],[-0.22,-28.09],[-0.13,-28.02],[-0.14,-28.14],[-0.2,-28.21],[-0.24,-28.11],[-0.31,-28.13],[-0.22,-28.16],[-0.28,-28.18],[-0.39,-28.15],[-0.61,-28.29],[-0.58,-28.39],[-0.45,-28.42],[-0.45,-28.54],[-0.47,-28.6],[-0.48,-28.44],[-0.53,-28.47],[-0.52,-28.59],[-0.62,-28.58],[-0.72,-28.74],[-0.64,-28.88],[-0.54,-28.75],[-0.53,-28.91],[-0.37,-28.86],[-0.39,-29.01],[-0.59,-29.12],[-0.74,-29.08],[-0.76,-29.17],[-1.07,-29.34],[-0.83,-29.24],[-0.74,-29.29],[-0.82,-29.31],[-0.81,-29.37],[-1.09,-29.52],[-1.18,-29.66],[-1.24,-29.6],[-1.42,-29.78],[-1.48,-29.75],[-1.52,-29.85],[-1.7,-29.83],[-1.95,-30.01],[-2.12,-30.38],[-2.05,-30.5],[-1.97,-30.47],[-2.04,-30.51],[-1.96,-30.66],[-2.03,-30.62],[-2.06,-30.74],[-2.23,-30.63],[-2.31,-30.8],[-2.4,-30.75],[-2.42,-30.59],[-2.17,-30.45],[-2.19,-30.26],[-2.27,-30.32],[-2.25,-30.23],[-2.33,-30.19],[-2.53,-30.28],[-2.56,-30.17],[-2.67,-30.27],[-2.79,-30.17],[-2.83,-30.26],[-2.82,-30.15],[-2.91,-30.07],[-2.97,-30.15],[-3.27,-30.12],[-3.3,-30.03],[-3.59,-29.89],[-3.64,-29.97],[-3.82,-29.89],[-3.88,-29.95],[-3.97,-29.91],[-3.96,-30.02],[-4.18,-29.79],[-4.27,-29.83],[-4.76,-29.69],[-4.72,-29.62],[-4.98,-29.49],[-4.91,-29.46],[-4.97,-29.39],[-5.04,-29.46],[-5.08,-29.38],[-5.17,-29.44],[-5.25,-29.45],[-5.25,-29.36],[-5.37,-29.41],[-5.35,-29.28],[-5.63,-29.17],[-5.66,-29.03],[-5.74,-29.09],[-5.78,-28.94],[-5.83,-28.99],[-5.92,-28.88],[-5.95,-28.71],[-5.85,-28.6],[-5.93,-28.58],[-5.83,-28.42],[-5.88,-28.47],[-5.92,-28.4],[-5.91,-28.29],[-6,-28.18],[-6.38,-28.1],[-6.51,-27.95],[-6.37,-27.83],[-6.45,-27.66],[-6.25,-27.66],[-6.28,-27.8],[-6.2,-27.77],[-6.21,-27.85],[-6.15,-27.77],[-6.04,-27.81],[-6.09,-27.72],[-5.99,-27.7],[-6.05,-27.66],[-6,-27.54],[-5.96,-27.68],[-5.86,-27.56],[-5.83,-27.33],[-5.89,-27.42],[-5.99,-27.41],[-6.06,-27.27],[-6.18,-27.21],[-6.24,-27.26],[-6.19,-27.28],[-6.29,-27.3],[-6.36,-27.19],[-6.3,-27.25],[-6.25,-27.11],[-6.32,-27.03],[-6.53,-27.09],[-6.56,-26.88],[-6.66,-26.77],[-6.83,-26.84],[-6.85,-26.74],[-7.08,-26.6],[-7.43,-26.62],[-7.43,-26.41],[-7.57,-26.34],[-7.6,-26.23],[-7.69,-26.29],[-7.9,-26.16],[-8.01,-25.92],[-8.13,-25.86],[-8.1,-25.77],[-8.22,-25.62],[-8.17,-25.56],[-8.34,-25.38],[-8.62,-25.28],[-8.84,-25.36],[-8.93,-25.31],[-9.15,-25.44],[-9.08,-25.26],[-9.14,-25.14],[-8.97,-25.16],[-8.9,-25.08],[-8.91,-24.97],[-8.98,-24.99],[-8.96,-24.87],[-9.08,-24.87],[-8.88,-24.78],[-8.92,-24.71],[-8.83,-24.69],[-8.85,-24.61],[-8.56,-24.48],[-8.72,-24.4],[-8.78,-24.51],[-8.94,-24.53],[-9,-24.49],[-8.87,-24.38],[-9.05,-24.28],[-8.85,-24.25],[-8.8,-24.08],[-8.65,-24.13],[-8.56,-24.01],[-8.27,-23.94],[-8.24,-23.88],[-8.38,-23.79],[-8.04,-23.67],[-8.08,-23.55],[-8.17,-23.55],[-8.15,-23.45],[-8.29,-23.45],[-8.28,-23.35],[-8.39,-23.22],[-8.69,-23.15],[-8.85,-23.2],[-8.95,-23.11],[-8.86,-23.13],[-8.68,-23.02],[-8.79,-22.98],[-8.78,-22.9],[-8.75,-22.85],[-8.73,-22.91],[-8.69,-22.81],[-8.63,-22.84],[-8.59,-22.56],[-8.29,-22.67],[-8.33,-22.5],[-8.36,-22.57],[-8.44,-22.54],[-8.42,-22.39],[-8.53,-22.44],[-8.49,-22.36],[-8.2,-22.33],[-8.06,-22.4],[-7.95,-22.29],[-7.65,-22.21],[-7.92,-22.22],[-7.82,-22.12],[-7.93,-22.1],[-7.96,-21.75],[-8.04,-21.79],[-7.96,-21.97],[-8.09,-21.76],[-8.24,-21.81],[-8.35,-21.74],[-8.43,-21.44],[-8.26,-21.66],[-8.35,-21.46],[-8.31,-21.37],[-8.39,-21.37],[-8.3,-21.28],[-8.64,-21.28],[-8.7,-21.15],[-8.42,-21.24],[-8.51,-21.1],[-8.87,-20.87],[-9.11,-20.84],[-8.99,-20.66],[-9.05,-20.58],[-8.99,-20.34]],"holes":[]},{"outer":[[-1.6,-30.54],[-1.66,-30.53],[-1.64,-30.61],[-1.73,-30.57],[-1.72,-30.46],[-1.86,-30.41],[-1.94,-30.46],[-1.94,-30.31],[-1.83,-30.22],[-1.8,-30.28],[-1.33,-30.33],[-1.42,-30.48]],"holes":[]},{"outer":[[-9.71,-20.61],[-9.44,-20.48],[-9.6,-20.69]],"holes":[]},{"outer":[[-9.23,-20.41],[-9.12,-20.43],[-9.28,-20.5],[-9.39,-20.46]],"holes":[]}],"neighbors":["JP-24","JP-27","JP-29"]},"JP-13":{"center":[33.36,-3.42],"area":23.2,"polygons":[{"outer":[[37.8,-2.6],[37.66,-2.79],[37.86,-3.07],[37.84,-3.3],[38.05,-3.61],[37.93,-3.79],[37.74,-3.85],[37.73,-4.15],[37.59,-4.35],[37.29,-4.24],[37.28,-4.4],[37.1,-4.42],[37.22,-4.38],[37.23,-4.27],[36.95,-4.32],[36.88,-4.54],[36.51,-4.18],[36.51,-4.36],[36.43,-4.39],[36.5,-4.4],[36.5,-4.62],[36.67,-4.92],[36.59,-5.01],[36.68,-4.95],[36.77,-5.05],[36.57,-5.07],[36.58,-5.02],[36.34,-5.09],[36.33,-5.16],[36.54,-5.27],[36.61,-5.17],[36.75,-5.15],[36.98,-5.54],[36.96,-5.63],[37.15,-5.5],[36.92,-5.75],[36.93,-5.64],[36.84,-5.62],[36.85,-5.72],[36.47,-5.47],[35.94,-5.56],[35.96,-5.37],[35.71,-5.24],[35.58,-4.93],[35.13,-4.63],[34.72,-4.54],[34.59,-4.41],[34.23,-4.29],[34.13,-4.49],[33.93,-4.59],[33.98,-4.73],[33.87,-4.75],[33.62,-4.5],[33.49,-4.66],[33.53,-4.75],[33.65,-4.69],[34.05,-5.1],[33.89,-5.26],[33.81,-5.14],[33.88,-4.99],[33.72,-5.08],[33.67,-5.24],[33.8,-5.33],[33.86,-5.67],[33.76,-5.86],[33.83,-5.95],[33.67,-5.98],[33.62,-5.79],[33.54,-5.75],[33.57,-5.66],[33.17,-5.26],[33.01,-4.99],[32.42,-4.74],[32.07,-4.75],[31.9,-4.65],[31.57,-4.78],[31.26,-4.49],[31.18,-4.21],[31.05,-4.16],[30.86,-4.25],[30.75,-4.19],[30.69,-3.98],[30.4,-3.94],[30.15,-3.71],[29.83,-3.66],[29.37,-3.36],[28.97,-2.79],[28.99,-2.61],[28.84,-2.34],[28.83,-2.03],[28.67,-1.96],[28.58,-1.74],[28.59,-1.58],[28.68,-1.5],[28.92,-1.38],[29.13,-1.39],[29.31,-1.22],[29.72,-1.52],[30.56,-1.65],[30.99,-1.92],[31.19,-1.84],[31.37,-1.96],[31.84,-1.91],[32.05,-1.98],[32.08,-2.13],[32.19,-2.12],[32.28,-2.45],[32.72,-2.5],[32.72,-2.66],[32.81,-2.65],[32.81,-2.8],[32.93,-2.84],[33.05,-2.77],[33.44,-2.8],[33.81,-2.63],[33.95,-2.66],[34.2,-2.53],[34.38,-2.31],[34.44,-2.38],[34.34,-2.5],[34.4,-2.64],[34.14,-2.81],[34.44,-2.71],[34.44,-2.96],[34.84,-2.66],[34.99,-2.7],[34.93,-2.77],[35.17,-2.8],[35.22,-2.58],[35.47,-2.4],[35.85,-2.39],[36.16,-2.55],[36.27,-2.53],[36.29,-2.64],[36.46,-2.55],[36.51,-2.43],[36.41,-2.29],[36.58,-2.19],[36.82,-2.34],[37.1,-2.22],[37.11,-2.45],[37.27,-2.39],[37.44,-2.51],[37.6,-2.44],[37.6,-2.61]],"holes":[]},{"outer":[[32.95,-15.76],[32.6,-15.59],[32.63,-15.48],[32.55,-15.37],[32.59,-15.1],[32.51,-14.98],[32.51,-14.66],[32.62,-14.41],[33.23,-14.63],[33.48,-15.1],[33.43,-15.56],[33.49,-15.64],[33.44,-15.79],[33.36,-15.75],[33.42,-15.83],[33.09,-15.83]],"holes":[]},{"outer":[[37.19,-35.44],[37.07,-35.3],[36.73,-35.16],[36.69,-34.79],[36.6,-34.84],[36.44,-34.74],[36.29,-34.34],[36.37,-34.12],[36.62,-34.09],[36.85,-34.29],[36.87,-34.4],[37.03,-34.45],[37.06,-34.56],[37.34,-34.6],[37.46,-35.05],[37.27,-35.1],[37.25,-35.41]],"holes":[]},{"outer":[[33.91,-22.78],[33.92,-22.56],[34.37,-22.51],[34.62,-22.77],[34.59,-23.17],[34.29,-23.44],[34,-23.46],[33.8,-23.38],[33.8,-23.19],[33.72,-23.07]],"holes":[]},{"outer":[[37.01,-4.76],[37.09,-4.71],[37.2,-4.93],[37.06,-5.03],[37.02,-4.92],[36.94,-4.97],[36.83,-4.89]],"holes":[]},{"outer":[[36.8,-4.73],[36.76,-4.78],[36.58,-4.54],[36.66,-4.36]],"holes":[]},{"outer":[[36.8,-4.85],[36.99,-4.64],[37.08,-4.69]],"holes":[]}],"neighbors":["JP-11","JP-12","JP-14","JP-19"]},"JP-40":{"center":[-51.78,-29.7],"area":56.1,"polygons":[{"outer":[[-46.73,-28.58],[-46.87,-29],[-46.7,-29.25],[-46.71,-29.43],[-46.93,-29.67],[-46.82,-29.91],[-47.3,-29.98],[-47.5,-29.91],[-47.81,-29.94],[-48.11,-29.88],[-48.25,-29.77],[-48.39,-29.89],[-48.53,-29.85],[-48.8,-29.93],[-49.1,-30.17],[-49.26,-30.51],[-49.56,-30.65],[-49.64,-31.44],[-49.87,-31.48],[-49.89,-31.66],[-50.14,-31.88],[-49.93,-32.08],[-49.84,-32.49],[-49.98,-32.67],[-49.82,-32.83],[-50.2,-32.91],[-50.23,-33.16],[-49.91,-33.25],[-50.13,-33.47],[-49.63,-33.76],[-49.77,-33.98],[-49.71,-34.16],[-49.8,-34.24],[-49.88,-34.59],[-50.1,-34.75],[-50.29,-34.72],[-50.3,-34.63],[-50.56,-34.52],[-50.77,-34.51],[-51.14,-34.15],[-51.53,-34.18],[-51.54,-34.03],[-51.65,-33.94],[-51.78,-34.14],[-51.76,-34.33],[-51.9,-34.63],[-51.85,-34.69],[-52.65,-34.62],[-52.8,-34.75],[-52.76,-34.95],[-52.99,-35.02],[-53.09,-35.23],[-53.23,-35.21],[-53.43,-35.38],[-53.24,-35.83],[-53.34,-35.97],[-54.23,-35.97],[-54.41,-35.98],[-54.14,-35.86],[-54.23,-35.8],[-54.29,-35.88],[-54.14,-35.65],[-54.12,-35.37],[-54.23,-34.98],[-54.48,-34.85],[-54.39,-34.71],[-54.63,-34.56],[-54.59,-34.29],[-54.79,-34.31],[-54.82,-33.83],[-54.94,-33.74],[-54.95,-33.55],[-54.58,-33.34],[-54.62,-33.07],[-54.51,-33.11],[-54.42,-32.87],[-54.35,-33.02],[-54.24,-32.98],[-54.19,-32.77],[-54.08,-32.71],[-54.06,-32.49],[-53.99,-32.53],[-54.01,-32.76],[-53.88,-32.82],[-53.89,-32.66],[-53.71,-32.55],[-53.83,-32.46],[-53.82,-32.38],[-53.55,-32.34],[-53.5,-32.21],[-53.59,-32.03],[-53.4,-32.09],[-53.31,-31.88],[-53.05,-31.88],[-52.99,-31.45],[-53.05,-30.72],[-53.27,-30.61],[-53.3,-30.68],[-53.62,-30.74],[-53.8,-30.96],[-53.96,-31.01],[-54,-31.2],[-54.18,-31.19],[-54.26,-31.26],[-54.29,-31.17],[-54.2,-31.07],[-54.4,-30.87],[-54.58,-30.9],[-54.67,-30.76],[-54.79,-30.8],[-54.9,-30.66],[-55.37,-30.45],[-55.58,-30.24],[-55.82,-30.35],[-55.98,-30.25],[-56.32,-30.23],[-56.54,-30.41],[-56.79,-30.27],[-56.9,-30.35],[-57.21,-30.27],[-57.37,-30.38],[-57.87,-30.36],[-57.76,-30.13],[-57.81,-30.04],[-57.36,-29.93],[-57.27,-29.81],[-57.21,-29.89],[-57.02,-29.88],[-56.95,-29.74],[-57.04,-29.69],[-56.75,-29.55],[-56.66,-29.27],[-56.87,-29.42],[-57.03,-29.32],[-57.13,-29.44],[-57.08,-29.3],[-56.97,-29.3],[-56.92,-29.19],[-57.09,-29.11],[-57.3,-29.23],[-57.4,-29.02],[-57.2,-28.98],[-57.2,-28.83],[-57.03,-28.92],[-56.82,-28.85],[-56.68,-28.67],[-56.74,-28.62],[-56.73,-28.46],[-56.31,-28.31],[-56.22,-28.18],[-56.23,-28],[-55.95,-28.21],[-56.07,-28.39],[-55.99,-28.6],[-55.58,-28.68],[-55.65,-28.88],[-55.7,-28.77],[-55.87,-28.85],[-55.68,-28.86],[-55.59,-29.01],[-55.32,-29.01],[-55.21,-28.82],[-55.09,-28.88],[-55.04,-28.81],[-54.87,-28.86],[-54.75,-28.81],[-54.67,-28.9],[-54.73,-28.81],[-54.62,-28.74],[-54.5,-28.87],[-54.43,-28.83],[-54.51,-28.8],[-54.46,-28.68],[-54.37,-28.79],[-54.41,-28.68],[-54.29,-28.67],[-54.35,-28.58],[-54.22,-28.58],[-54.33,-28.52],[-54.29,-28.29],[-54.16,-28.31],[-54.15,-28.23],[-54.32,-28.17],[-54.03,-28.05],[-54.12,-27.9],[-54.05,-27.85],[-54.07,-27.75],[-54.31,-27.81],[-54.38,-27.95],[-54.68,-28.02],[-54.78,-28.28],[-55.01,-28.21],[-55.09,-28.09],[-55.35,-28.08],[-55.47,-27.85],[-55.43,-27.75],[-55.29,-27.75],[-55.19,-28.03],[-55.1,-28.08],[-54.89,-28.06],[-54.48,-27.85],[-54.21,-27.57],[-54.16,-27.38],[-53.98,-27.36],[-53.75,-27.06],[-53.68,-26.72],[-53.73,-26.57],[-53.81,-26.56],[-53.71,-26.34],[-53.78,-26.34],[-53.88,-26.58],[-53.94,-26.22],[-53.79,-26.28],[-53.66,-26.19],[-53.57,-25.87],[-53.62,-25.71],[-53.5,-25.79],[-53.22,-25.68],[-53.11,-25.48],[-53.15,-25.32],[-52.77,-25.31],[-52.72,-25.44],[-52.51,-25.47],[-52.12,-25.39],[-51.85,-25.19],[-51.71,-25.31],[-51.69,-25.25],[-51.77,-25.24],[-51.87,-25.08],[-51.62,-24.91],[-51.62,-24.75],[-51.17,-24.77],[-51.11,-24.88],[-50.94,-24.82],[-50.94,-24.66],[-50.79,-24.63],[-50.87,-24.79],[-50.79,-24.85],[-50.94,-24.89],[-50.93,-24.96],[-50.72,-24.87],[-50.7,-24.79],[-50.41,-24.82],[-50.3,-24.92],[-50.42,-25.02],[-50.32,-25.03],[-50.34,-25.17],[-50.51,-25.31],[-50.78,-25.33],[-50.83,-25.38],[-50.64,-25.37],[-50.93,-25.46],[-51.01,-25.34],[-50.98,-25.46],[-51.05,-25.5],[-50.75,-25.45],[-50.77,-25.51],[-50.45,-25.3],[-50.48,-25.51],[-50.4,-25.45],[-50.42,-25.29],[-50.26,-25.16],[-50.24,-24.95],[-49.93,-24.85],[-49.89,-24.91],[-50.01,-24.97],[-49.99,-25.02],[-49.81,-24.99],[-50.01,-25.14],[-49.78,-25.01],[-49.67,-25.14],[-49.87,-25.25],[-49.63,-25.18],[-49.58,-25.25],[-49.73,-25.33],[-49.61,-25.28],[-49.59,-25.35],[-49.2,-25.11],[-49.07,-24.74],[-48.89,-24.64],[-48.9,-24.45],[-48.78,-24.51],[-48.62,-24.45],[-48.64,-24.51],[-48.52,-24.36],[-48.46,-24.39],[-48.53,-24.43],[-48.35,-24.45],[-48.33,-24.69],[-48.44,-24.7],[-48.44,-24.84],[-48.54,-24.89],[-48.39,-24.97],[-48.5,-25.03],[-48.49,-25.15],[-48.57,-25.11],[-48.67,-25.2],[-48.5,-25.3],[-48.54,-25.52],[-48.63,-25.37],[-48.71,-25.59],[-48.56,-25.58],[-48.61,-25.79],[-48.67,-25.74],[-48.77,-25.99],[-48.92,-25.93],[-48.96,-26.05],[-48.87,-26.29],[-48.7,-26.29],[-48.43,-26.16],[-48.33,-26.36],[-48.58,-26.28],[-48.54,-26.39],[-48.66,-26.44],[-48.69,-26.58],[-48.52,-26.46],[-48.58,-26.51],[-48.51,-26.63],[-48.61,-26.71],[-48.53,-26.7],[-48.55,-26.77],[-48.43,-26.67],[-48.37,-26.78],[-48.54,-26.91],[-48.36,-27.04],[-48.43,-27.23],[-48.34,-27.23],[-48.15,-27.72],[-48,-27.71],[-48.05,-27.77],[-47.9,-28.02],[-47.93,-28.15],[-47.83,-28.12],[-47.63,-28.52],[-47.49,-28.6],[-47.44,-28.51],[-47.43,-28.59],[-47.42,-28.43],[-47.25,-28.52],[-47.29,-28.43],[-46.91,-28.6],[-46.92,-28.66],[-46.81,-28.53]],"holes":[]},{"outer":[[-55.26,-28.43],[-55.2,-28.62],[-55.34,-28.71],[-55.35,-28.38],[-55.3,-28.34]],"holes":[]}],"neighbors":["JP-41","JP-43","JP-44"]},"JP-11":{"center":[32.47,0],"area":44.3,"polygons":[{"outer":[[37.8,-2.6],[37.6,-2.61],[37.6,-2.44],[37.44,-2.51],[37.27,-2.39],[37.11,-2.45],[37.1,-2.22],[36.82,-2.34],[36.58,-2.19],[36.41,-2.29],[36.51,-2.43],[36.46,-2.55],[36.29,-2.64],[36.27,-2.53],[36.16,-2.55],[35.85,-2.39],[35.47,-2.4],[35.22,-2.58],[35.17,-2.8],[34.93,-2.77],[34.99,-2.7],[34.84,-2.66],[34.44,-2.96],[34.44,-2.71],[34.14,-2.81],[34.4,-2.64],[34.34,-2.5],[34.44,-2.38],[34.38,-2.31],[34.2,-2.53],[33.95,-2.66],[33.81,-2.63],[33.44,-2.8],[33.05,-2.77],[32.93,-2.84],[32.81,-2.8],[32.81,-2.65],[32.72,-2.66],[32.72,-2.5],[32.28,-2.45],[32.19,-2.12],[32.08,-2.13],[32.05,-1.98],[31.84,-1.91],[31.37,-1.96],[31.19,-1.84],[30.99,-1.92],[30.56,-1.65],[29.72,-1.52],[29.31,-1.22],[29.13,-1.39],[28.92,-1.38],[28.68,-1.5],[28.59,-1.58],[28.58,-1.74],[28.41,-1.81],[28.26,-1.77],[28.08,-1.92],[27.86,-1.71],[27.76,-1.71],[27.73,-1.62],[27.32,-1.65],[27.11,-1.49],[27.09,-1.3],[26.98,-1.2],[26.49,-1.09],[26.59,-0.73],[26.35,-0.41],[26.33,-0.18],[26.64,0.12],[26.74,0.41],[26.93,0.47],[27.1,0.35],[27.46,0.45],[27.63,0.8],[27.81,0.93],[28.13,1.09],[28.31,1.13],[28.46,1.06],[28.59,1.14],[28.72,1.29],[28.72,1.49],[28.98,1.39],[29.17,1.6],[29.53,1.53],[29.54,1.78],[29.73,1.84],[29.67,2.19],[29.75,2.24],[29.74,2.36],[30.38,3.4],[30.72,3.35],[31.17,3.14],[31.18,3.07],[31.3,3.1],[31.49,2.93],[31.72,2.91],[31.72,3.01],[32.24,2.84],[32.5,3.04],[32.61,3.04],[33.61,2.27],[34.25,2.3],[34.83,2.52],[35.19,2.24],[35.23,2.35],[35.44,2.37],[35.46,2.55],[35.55,2.57],[35.57,2.49],[35.67,2.51],[35.8,2.4],[35.88,1.9],[36.18,1.35],[36.21,1.05],[36.58,0.97],[36.66,1.09],[36.72,0.84],[37.06,0.39],[37.03,-0.03],[37.15,-0.2],[37.14,-0.33],[37.79,-1.37],[37.87,-1.63],[37.75,-2.01]],"holes":[]}],"neighbors":["JP-08","JP-09","JP-10","JP-12","JP-13","JP-19","JP-20"]},"JP-07":{"center":[40.99,16.58],"area":163.3,"polygons":[{"outer":[[35.73,22.16],[36.07,22.25],[36.32,21.84],[36.73,21.98],[36.99,21.64],[37.45,21.92],[37.73,21.71],[38.1,21.76],[38.13,21.93],[38.22,21.94],[38.42,21.78],[38.45,21.55],[38.7,21.13],[39.02,21.14],[39.33,21.35],[39.5,21.09],[39.67,21.1],[39.82,20.86],[39.95,20.81],[40.2,20.86],[40.25,21.03],[40.45,21.09],[41.12,20.95],[41.42,21.35],[41.52,21.38],[41.57,21.58],[41.73,21.69],[41.44,21.89],[41.38,22.01],[41.45,22.4],[41.4,22.63],[41.46,22.69],[41.4,22.94],[41.56,23.3],[41.47,23.6],[41.55,23.72],[42.22,23.4],[42.32,23.51],[42.56,23.43],[42.6,23.63],[42.79,23.68],[42.8,23.57],[43,23.45],[43.15,23.48],[43.18,23.41],[43.44,23.36],[43.37,23.26],[43.39,23.01],[43.58,22.79],[43.9,22.91],[44.26,22.92],[44.33,23.07],[44.57,22.87],[44.78,22.98],[44.92,22.79],[45.09,22.75],[45.27,22.8],[45.53,22.66],[45.45,22.51],[45.55,22.21],[45.43,22.04],[45.57,21.64],[45.75,21.6],[45.89,21.38],[46.07,21.46],[46.52,21.28],[46.63,21.36],[46.25,21.56],[46.36,21.68],[46.7,21.55],[47.1,21.54],[47.16,21.63],[47.09,22.19],[47.2,22.34],[47.15,22.69],[47.57,22.85],[47.58,22.77],[47.71,22.78],[47.77,22.7],[47.87,22.75],[48.02,22.24],[48.23,22.31],[48.05,22.26],[48.13,22.17],[48.09,22.09],[48.18,22.1],[48.11,22.06],[48.15,21.98],[48.23,22.14],[48.18,21.98],[48.31,21.93],[48.27,21.85],[48.05,21.83],[48.26,21.8],[48.19,21.47],[48.36,21.34],[48.39,21.84],[48.29,21.88],[48.36,21.92],[48.3,22.03],[48.42,21.87],[48.44,21.28],[48.65,20.88],[48.68,20.1],[48.85,20.08],[48.94,19.98],[48.85,20.08],[48.73,20.06],[48.76,19.97],[48.86,20],[48.72,19.93],[48.84,18.36],[48.91,17.81],[48.96,17.78],[48.87,17.17],[48.9,17.04],[48.96,17.08],[48.87,17.03],[48.92,16.37],[48.79,15.9],[48.89,15.83],[48.81,15.87],[48.81,15.77],[48.92,15.82],[48.79,15.76],[48.66,15.02],[48.67,14.89],[48.77,14.82],[48.7,14.76],[48.82,14.86],[48.76,14.75],[48.66,14.75],[48.57,14.4],[48.59,13.77],[48.54,13.79],[48.59,13.73],[48.53,13.3],[48.32,12.85],[48.28,12.29],[48.38,11.95],[48.26,11.86],[48.25,11.68],[48.05,11.53],[48.07,11.46],[47.9,11.4],[47.81,11.22],[47.6,11.34],[47.42,11.26],[47.38,11.13],[47.33,11.19],[47.32,11.09],[47.2,11.06],[47.23,10.99],[47.12,11.04],[47,10.9],[46.87,10.95],[46.76,10.9],[46.52,10.58],[46.54,10.31],[46.46,10.27],[46.47,10.35],[46.33,10.42],[46.27,10.34],[46.21,10.47],[46.2,10.41],[46.02,10.51],[45.77,10.47],[45.58,10.67],[45.19,10.81],[45.01,10.77],[44.81,10.84],[44.59,11.12],[44.6,11.26],[44.52,11.34],[44.34,11.24],[44.32,10.95],[44.47,10.85],[44.58,10.48],[44.06,10.31],[43.82,9.88],[43.57,9.82],[43.48,9.56],[43.34,9.5],[43.09,9.86],[43.02,9.8],[42.86,9.98],[42.49,10.06],[42.38,10.61],[42,10.7],[41.96,10.9],[41.67,11.2],[41.4,11.2],[41.17,11.35],[41.29,11.56],[41.2,11.69],[41.26,11.86],[41.16,12],[41.21,12.12],[41.28,12.12],[41.25,12.31],[40.97,12.22],[40.8,12.29],[40.71,12.78],[40.36,12.98],[40.35,13.1],[40.17,13.28],[40.08,13.25],[39.78,13.49],[39.39,13.51],[39.06,13.72],[38.74,13.71],[38.38,13.86],[37.97,13.77],[37.89,13.85],[37.2,13.6],[37.04,13.4],[37.11,13.02],[36.65,13.1],[36.42,12.84],[36.11,12.85],[35.92,12.71],[35.66,12.69],[35.58,12.48],[35.2,12.4],[35.11,12.18],[34.77,12.18],[34.72,12.02],[34.44,11.92],[34.32,11.77],[34.21,11.78],[33.92,11.62],[33.83,11.71],[33.6,11.65],[33.56,11.45],[33.34,11.3],[33.3,11.11],[33.09,11.12],[32.94,10.93],[32.75,11.02],[32.52,10.96],[32.45,11.13],[32.08,11.11],[31.98,11.22],[31.86,11.17],[31.71,11.29],[31.46,11.15],[31.38,11.29],[31.47,11.3],[31.55,11.47],[31.52,11.77],[31.61,11.86],[31.49,12.18],[31.65,12.57],[31.41,13.33],[31.59,13.98],[31.49,14.04],[31.5,14.18],[31.27,14.51],[31.15,14.35],[31.03,14.33],[30.72,14.85],[30.82,15.08],[31.19,15.43],[31.3,15.84],[31.24,16.01],[31.39,16.12],[31.44,16.47],[31.37,16.65],[31.18,16.71],[31.04,16.93],[31.15,17],[31.14,17.15],[31.3,17.39],[31.41,17.34],[31.57,17.43],[31.63,17.36],[31.88,17.4],[32.08,17.51],[32.48,17.52],[32.64,17.64],[32.98,17.52],[33.07,17.59],[33.12,18.06],[33.29,18.18],[33.56,18.21],[33.75,18.03],[33.84,18.12],[34.11,18.1],[34.21,18.17],[34.61,18.02],[34.8,18.16],[34.86,18.34],[34.74,18.36],[34.62,18.55],[34.68,18.84],[34.61,19.17],[34.45,19.32],[34.43,19.55],[34.52,19.69],[34.46,19.79],[34.91,19.99],[35.04,20.21],[35.21,20.26],[35.18,20.52],[35.43,20.75],[35.51,21.06],[36.13,21.71],[36.32,21.81],[36.06,22.24]],"holes":[]}],"neighbors":["JP-04","JP-06","JP-08","JP-09","JP-10","JP-15"]},"JP-09":{"center":[37.05,8.31],"area":75.4,"polygons":[{"outer":[[35.8,2.4],[35.67,2.51],[35.57,2.49],[35.63,2.56],[35.58,2.68],[35.52,2.65],[35.56,2.77],[35.39,2.89],[35.35,2.83],[35.25,3.06],[35.37,3.19],[35.31,3.17],[35.26,3.25],[34.58,3.2],[34.5,3.35],[34.41,3.31],[34.23,3.42],[33.79,3.26],[33.73,3.32],[33.71,3.25],[33.62,3.26],[33.58,3.32],[33.67,3.35],[33.6,3.45],[33.43,3.46],[33.38,3.56],[33.35,3.51],[33.17,3.76],[33.15,3.9],[33.27,3.9],[33.23,3.99],[32.7,4.41],[32.63,4.61],[33.12,5.4],[33.09,5.5],[33.31,5.49],[33.36,5.59],[33.38,5.7],[33.31,5.66],[33.28,5.88],[33.18,5.94],[33.22,6.11],[33.42,6.38],[33.34,6.4],[33.39,6.61],[33.6,6.64],[33.82,6.98],[33.64,7.28],[33.28,7.21],[33.04,7.31],[32.99,7.22],[32.88,7.34],[32.54,7.38],[32.48,7.51],[32.32,7.53],[32.3,7.89],[32.42,8.14],[32.4,8.31],[32.63,8.56],[32.74,8.96],[32.58,9.01],[32.55,9.28],[32.77,9.42],[32.79,9.65],[32.9,9.66],[33.07,9.92],[32.51,10.23],[32.58,10.3],[32.58,10.53],[32.72,10.54],[32.72,10.68],[32.95,10.84],[32.94,10.93],[33.09,11.12],[33.3,11.11],[33.34,11.3],[33.56,11.45],[33.6,11.65],[33.83,11.71],[33.92,11.62],[34.21,11.78],[34.32,11.77],[34.44,11.92],[34.72,12.02],[34.77,12.18],[35.11,12.18],[35.2,12.4],[35.58,12.48],[35.66,12.69],[35.92,12.71],[36.11,12.85],[36.42,12.84],[36.65,13.1],[37.11,13.02],[37.04,13.4],[37.2,13.6],[37.89,13.85],[37.97,13.77],[38.38,13.86],[38.74,13.71],[39.06,13.72],[39.39,13.51],[39.78,13.49],[40.08,13.25],[40.17,13.28],[40.35,13.1],[40.36,12.98],[40.71,12.78],[40.8,12.29],[40.97,12.22],[41.25,12.31],[41.28,12.12],[41.21,12.12],[41.16,12],[41.26,11.86],[41.2,11.69],[41.29,11.56],[41.17,11.35],[41.4,11.2],[41.24,11.06],[41.32,10.48],[41.27,10.23],[41.43,9.81],[41.42,9.49],[41.3,9.4],[41.37,9.21],[41.31,9.12],[41.58,8.81],[41.67,8.55],[41.44,8.43],[41.08,8.4],[40.97,8.25],[40.98,8.09],[41.08,8.04],[41.06,7.95],[41.17,7.81],[41.11,7.49],[41.25,7.33],[41.2,6.75],[41.27,6.66],[41.24,6.41],[41.36,6.21],[41.23,6.18],[41.17,6.03],[41.06,6.03],[41.04,5.83],[40.8,5.45],[40.81,5.05],[40.7,4.86],[40.59,4.77],[40.35,4.78],[40.23,4.97],[40.11,4.98],[39.94,4.93],[39.91,4.78],[39.81,4.73],[39.73,4.82],[39.48,4.85],[39.5,4.67],[39.3,4.51],[38.84,4.52],[38.85,4.42],[38.73,4.41],[38.58,4.54],[38.49,4.21],[38,4.04],[37.96,3.61],[37.9,3.57],[37.81,3.62],[37.83,3.72],[37.66,3.73],[37.67,3.88],[37.57,3.77],[37.36,3.73],[37.23,3.52],[37.3,3.31],[37.1,2.88],[36.19,2.42],[36.09,2.54],[35.99,2.53],[35.98,2.42],[35.85,2.48]],"holes":[]}],"neighbors":["JP-07","JP-08","JP-10","JP-11"]},"JP-02":{"center":[46.88,57.41],"area":120.2,"polygons":[{"outer":[[55.17,53.4],[54.9,53.14],[54.24,52.88],[54.18,52.78],[54.23,52.54],[53.76,52.17],[53.57,52.22],[53.2,52.52],[52.83,52.51],[52.69,52.34],[52.49,52.29],[52.4,52.41],[52.25,52.11],[51.95,51.97],[51.78,52.15],[51.81,52.32],[51.61,52.47],[51.39,52.36],[51.38,52.22],[51.25,52.14],[51.09,52.19],[51.07,52.1],[50.74,51.93],[50.66,51.78],[49.88,51.61],[49.51,51.37],[49.61,51.13],[49.55,51.07],[49.28,51.03],[48.76,50.64],[48.34,50.64],[48.1,50.97],[48.01,51.1],[48.13,51.39],[48,51.46],[48,51.56],[48.12,51.66],[48.13,51.89],[48.22,52],[48.17,52.17],[48.23,52.21],[48.36,52.12],[48.5,52.24],[48.33,52.99],[48.4,53.13],[47.98,53.16],[47.89,53.06],[47.76,53.13],[47.49,53.08],[47.29,53.23],[47.36,54.13],[47.04,54.09],[46.79,53.94],[46.7,53.85],[46.63,53.38],[46.47,53.49],[46.3,53.45],[46.13,53.26],[45.96,53.27],[45.95,52.99],[45.85,53],[45.78,53.13],[45.62,53.15],[45.17,52.84],[44.99,52.83],[44.91,53.09],[44.77,53.09],[44.56,53.23],[44.53,53.15],[44.21,53.05],[44.34,52.78],[44.08,52.83],[43.92,52.93],[43.97,53.17],[43.77,53.14],[43.5,53.3],[43.5,53.42],[43.34,53.48],[43.11,53.4],[43.06,53.76],[42.74,53.7],[42.6,53.85],[42.5,53.72],[42.34,53.74],[42.21,53.61],[42.09,53.27],[41.85,53.24],[41.66,53.36],[41.26,53.32],[40.97,53.17],[40.86,53.26],[40.72,53.22],[40.63,53.32],[40.31,53.22],[40.16,53.28],[39.92,53.22],[39.74,53.51],[39.49,53.63],[39.18,53.54],[39.05,53.42],[39.02,53.04],[38.78,53.22],[38.65,53.13],[38.44,53.22],[38.21,53.14],[38.35,53.96],[38.25,54.64],[38.15,54.69],[38.19,54.79],[38.04,55.03],[37.56,55.01],[37.48,55.39],[37.8,55.59],[37.89,55.75],[38.15,55.72],[38.22,56.06],[38.33,56.03],[38.49,56.2],[38.83,56.94],[39.08,57],[39.36,57.23],[39.71,57.08],[39.77,56.96],[40.01,56.9],[40.73,57.41],[40.91,57.35],[41.06,57.39],[41.29,57.65],[41.58,58.31],[41.76,58.98],[41.98,60.73],[41.94,61.09],[41.8,61.28],[41.62,61.44],[41.24,61.49],[41.25,61.61],[41.33,61.69],[41.4,61.63],[41.53,61.68],[41.78,61.58],[41.85,61.75],[41.96,61.78],[42.09,62.26],[42.02,62.65],[42.06,62.86],[42.16,62.95],[42.12,63.12],[42.69,62.82],[42.74,62.66],[43.07,62.38],[43.01,62.36],[43.34,62.19],[43.64,62.26],[43.88,62.46],[43.95,62.65],[44.07,62.61],[44.17,62.76],[44.7,62.57],[44.83,62.36],[44.98,62.29],[45.09,62.06],[44.96,61.17],[45.12,60.59],[45.26,59.31],[45.45,58.51],[45.64,58.23],[45.8,58.17],[45.95,57.96],[46.56,58.04],[46.81,58.25],[46.83,58.38],[46.87,58.34],[47.18,58.66],[47.13,58.84],[47.25,58.86],[47.3,59.33],[46.97,59.44],[47.21,59.49],[47.18,59.66],[47.31,59.75],[47.21,59.82],[47.34,59.91],[47.37,60.12],[47.6,60.1],[47.77,59.92],[48.04,59.91],[48.17,59.67],[48.39,59.52],[48.36,59.3],[48.27,59.22],[48.53,59.25],[48.94,58.98],[49.17,58.96],[49.53,58.48],[49.66,58.49],[49.64,58.44],[49.98,58.55],[50.3,58.9],[50.74,59.81],[50.93,61.25],[51.19,61.62],[51.25,61.9],[51.08,62.43],[50.81,62.9],[50.37,63.35],[50.26,63.33],[50.48,63.5],[50.09,63.34],[49.83,62.93],[49.94,62.89],[50.07,63.04],[50.06,63.15],[50.02,62.89],[49.65,62.56],[49.27,62.41],[49.08,62.19],[48.86,62.23],[48.64,62.37],[48.35,62.39],[48.01,62.09],[47.73,62.11],[47.49,61.96],[47.34,62],[47.13,61.94],[46.85,61.74],[46.71,61.53],[46.43,61.58],[46.25,61.75],[46.25,62.34],[46.4,62.51],[46.46,62.82],[46.4,63.04],[46.66,63.77],[46.59,63.86],[46.67,63.94],[46.61,63.94],[46.8,64.15],[46.96,65.04],[47.24,65.23],[47.23,65.35],[47.37,65.44],[47.4,65.62],[47.56,65.72],[47.65,65.93],[47.54,66.31],[47.65,66.36],[47.7,66.56],[48.18,66.17],[48.28,65.99],[48.56,65.83],[49.18,65.79],[49.63,65.56],[49.85,65.22],[50.46,64.6],[51.18,64.25],[51.59,64.22],[52.31,64.51],[53.06,65.16],[53.04,64.83],[52.94,64.75],[53.01,64.57],[52.83,64.26],[52.34,62.19],[52.32,61.79],[52.41,61.18],[52.28,60.16],[52.29,59.66],[52.36,59.57],[52.28,59.6],[52.37,59.24],[52.19,59.24],[52.37,59.09],[52.33,58.99],[52.4,58.18],[52.66,56.51],[53.02,55.26],[53.22,54.83],[53.32,54.8],[53.24,54.74],[53.4,54.68],[53.41,54.56],[53.47,54.59],[53.46,54.51],[53.53,54.52],[53.63,54.39],[53.34,54.37],[53.82,54.33],[53.96,54.48],[54.13,54.52],[54.24,54.27],[54.58,54.07],[54.73,53.77]],"holes":[]}],"neighbors":["JP-03","JP-05"]},"JP-41":{"center":[-57.12,-32.56],"area":27.4,"polygons":[{"outer":[[-57.87,-30.36],[-57.37,-30.38],[-57.21,-30.27],[-56.9,-30.35],[-56.79,-30.27],[-56.54,-30.41],[-56.32,-30.23],[-55.98,-30.25],[-55.82,-30.35],[-55.58,-30.24],[-55.37,-30.45],[-54.9,-30.66],[-54.79,-30.8],[-54.67,-30.76],[-54.58,-30.9],[-54.4,-30.87],[-54.2,-31.07],[-54.29,-31.17],[-54.26,-31.26],[-54.18,-31.19],[-54,-31.2],[-53.96,-31.01],[-53.8,-30.96],[-53.62,-30.74],[-53.3,-30.68],[-53.27,-30.61],[-53.05,-30.72],[-52.99,-31.45],[-53.05,-31.88],[-53.31,-31.88],[-53.4,-32.09],[-53.59,-32.03],[-53.5,-32.21],[-53.55,-32.34],[-53.82,-32.38],[-53.83,-32.46],[-53.71,-32.55],[-53.89,-32.66],[-53.88,-32.82],[-54.01,-32.76],[-53.99,-32.53],[-54.06,-32.49],[-54.08,-32.71],[-54.19,-32.77],[-54.24,-32.98],[-54.35,-33.02],[-54.42,-32.87],[-54.51,-33.11],[-54.62,-33.07],[-54.58,-33.34],[-54.95,-33.55],[-54.94,-33.74],[-54.82,-33.83],[-54.79,-34.31],[-55.45,-34.23],[-55.47,-34.06],[-55.72,-33.84],[-55.81,-33.72],[-55.73,-33.63],[-55.86,-33.56],[-55.85,-33.7],[-56.02,-33.71],[-56.09,-34.02],[-56.8,-34.65],[-56.88,-34.87],[-56.84,-35.12],[-56.6,-35.38],[-56.39,-36.12],[-56.26,-36.11],[-56.22,-36.25],[-56.08,-36.32],[-56.07,-36.45],[-56.14,-36.48],[-56.07,-36.53],[-56.14,-36.59],[-56.22,-36.44],[-56.19,-36.51],[-56.27,-36.51],[-56.79,-36.45],[-56.85,-36.34],[-57.39,-36.31],[-57.51,-36.15],[-57.67,-36.16],[-57.98,-35.85],[-57.98,-35.76],[-58.1,-35.79],[-58.24,-35.69],[-58.28,-35.46],[-58.42,-35.31],[-58.84,-35.13],[-58.9,-34.94],[-59,-34.91],[-58.96,-34.71],[-58.72,-34.68],[-58.67,-34.58],[-58.8,-34.03],[-59.34,-34.13],[-59.68,-33.88],[-59.82,-33.92],[-60.02,-33.79],[-60.12,-33.47],[-60.05,-33.09],[-60.59,-32.51],[-60.42,-32],[-60.28,-31.92],[-60.23,-31.99],[-60.12,-31.97],[-60.16,-32.03],[-60.04,-32.13],[-60.07,-32.23],[-59.99,-32.21],[-60.06,-32.29],[-59.98,-32.27],[-59.83,-32.56],[-59.72,-32.49],[-59.61,-32.62],[-59.74,-32.38],[-59.91,-32.29],[-59.71,-32.04],[-59.87,-32.06],[-59.92,-31.95],[-59.84,-31.99],[-59.78,-31.9],[-59.72,-31.96],[-59.78,-31.84],[-59.7,-31.82],[-59.74,-31.65],[-59.58,-31.48],[-59.52,-31.53],[-59.5,-31.14],[-59.58,-31.05],[-59.66,-31.16],[-59.87,-31.03],[-59.96,-31.06],[-59.88,-30.94],[-60.01,-30.91],[-60.22,-30.68],[-60.29,-30.7],[-60.35,-30.58],[-60.29,-30.49],[-60.2,-30.56],[-60.11,-30.5],[-60.25,-30.34],[-60.13,-30.17],[-59.93,-30.25],[-59.94,-30.38],[-59.81,-30.45],[-59.85,-30.69],[-59.81,-30.59],[-59.71,-30.66],[-59.67,-30.53],[-59.62,-30.55],[-59.7,-30.3],[-59.8,-30.36],[-59.88,-30.3],[-59.75,-30.24],[-59.85,-30.13],[-59.79,-30.11],[-59.92,-29.78],[-59.78,-29.79],[-59.63,-29.94],[-59.72,-29.74],[-59.8,-29.73],[-59.64,-29.77],[-59.75,-29.33],[-59.44,-29.56],[-59.47,-29.81],[-59.35,-29.73],[-59.39,-29.51],[-59.27,-29.55],[-59.32,-29.45],[-59.25,-29.41],[-59.04,-29.5],[-58.93,-29.39],[-58.93,-29.56],[-58.66,-29.65],[-58.67,-29.78],[-58.55,-29.87],[-58.7,-29.95],[-58.86,-30.24],[-58.77,-30.33],[-58.73,-30.26],[-58.68,-30.39],[-58.7,-30.3],[-58.65,-30.35],[-58.64,-30.21],[-58.58,-30.21],[-58.53,-30.3],[-58.64,-30.38],[-58.59,-30.44],[-58.65,-30.42],[-58.56,-30.53],[-58.28,-30.64],[-58.01,-30.64],[-57.86,-30.55]],"holes":[]},{"outer":[[-59.45,-29.41],[-59.47,-29.29],[-59.39,-29.19],[-59.28,-29.34],[-59.4,-29.47],[-59.48,-29.47]],"holes":[]},{"outer":[[-58.48,-29.5],[-58.47,-29.63],[-58.57,-29.68],[-58.52,-29.53],[-58.59,-29.54]],"holes":[]}],"neighbors":["JP-40","JP-42"]},"JP-42":{"center":[-58.79,-36.77],"area":42.4,"polygons":[{"outer":[[-60.28,-31.92],[-60.42,-32],[-60.59,-32.51],[-60.05,-33.09],[-60.12,-33.47],[-60.02,-33.79],[-59.82,-33.92],[-59.68,-33.88],[-59.34,-34.13],[-58.8,-34.03],[-58.67,-34.58],[-58.72,-34.68],[-58.96,-34.71],[-59,-34.91],[-58.9,-34.94],[-58.84,-35.13],[-58.42,-35.31],[-58.28,-35.46],[-58.24,-35.69],[-58.1,-35.79],[-57.98,-35.76],[-57.98,-35.85],[-57.67,-36.16],[-57.51,-36.15],[-57.39,-36.31],[-56.85,-36.34],[-56.79,-36.45],[-56.27,-36.51],[-56.29,-36.85],[-56.39,-36.84],[-56.45,-37.03],[-56.63,-37.02],[-56.76,-37.24],[-57.08,-37.43],[-56.87,-37.57],[-56.87,-37.71],[-56.67,-37.88],[-56.49,-37.88],[-56.39,-37.81],[-56.41,-37.76],[-56.35,-37.82],[-56.22,-37.76],[-55.89,-37.49],[-55.71,-37.54],[-55.39,-37.45],[-54.96,-37.71],[-54.56,-38.59],[-54.64,-38.57],[-54.54,-38.64],[-54.67,-38.83],[-54.59,-39.12],[-54.89,-39.5],[-54.77,-39.68],[-54.86,-39.9],[-55.15,-40.01],[-55.13,-40.08],[-55.31,-40.18],[-55.73,-40.17],[-55.67,-40.22],[-55.77,-40.33],[-55.73,-40.4],[-55.94,-40.49],[-55.99,-40.67],[-56.27,-40.75],[-56.43,-40.66],[-56.33,-40.79],[-56.61,-40.91],[-56.64,-40.83],[-56.55,-40.72],[-56.61,-40.55],[-56.99,-40.31],[-56.96,-39.86],[-57.03,-39.75],[-56.87,-39.87],[-56.71,-39.77],[-56.7,-39.67],[-56.59,-39.69],[-56.58,-39.58],[-56.24,-39.27],[-56.23,-38.96],[-56.46,-38.84],[-56.37,-38.6],[-56.51,-38.47],[-56.84,-38.44],[-57.01,-38.55],[-57.43,-38.46],[-58.01,-38.9],[-58.26,-38.86],[-58.34,-38.96],[-58.44,-38.84],[-58.74,-38.88],[-58.67,-39.09],[-58.82,-39.21],[-58.89,-39.39],[-58.94,-39.32],[-58.97,-39.51],[-59.09,-39.45],[-59.08,-39.68],[-59.26,-40.06],[-59.48,-40.18],[-59.5,-40.27],[-59.81,-40.3],[-59.82,-40.55],[-60.15,-40.91],[-60.39,-41.01],[-60.37,-41.14],[-60.53,-41],[-60.79,-41.17],[-60.81,-41.03],[-60.68,-40.89],[-60.65,-41.02],[-60.6,-40.94],[-60.64,-40.89],[-60.38,-40.75],[-60.16,-40.22],[-60.02,-40.14],[-59.99,-39.78],[-60.08,-39.75],[-60.16,-39.87],[-60.28,-39.75],[-60.26,-39.66],[-60.14,-39.71],[-60.02,-39.52],[-59.9,-39.5],[-59.91,-39.56],[-60.02,-39.53],[-59.92,-39.58],[-60,-39.66],[-59.91,-39.77],[-59.83,-39.74],[-59.87,-39.63],[-59.74,-39.62],[-59.77,-39.53],[-59.71,-39.54],[-59.68,-39.34],[-59.6,-39.34],[-59.49,-38.99],[-59.61,-39.06],[-59.75,-39.36],[-59.8,-39.24],[-59.84,-39.35],[-59.87,-39.3],[-59.94,-39.41],[-60.05,-39.39],[-59.89,-39.2],[-59.9,-39.07],[-59.95,-39.02],[-60.03,-39.15],[-60.14,-39.07],[-60.05,-38.91],[-60.1,-38.86],[-60.12,-38.95],[-60.27,-38.81],[-60.17,-38.68],[-60.28,-38.65],[-60.42,-38.42],[-60.53,-38.4],[-60.41,-38.17],[-60.48,-38.15],[-60.5,-38.22],[-60.56,-38.12],[-60.6,-38.21],[-60.61,-38.15],[-60.72,-38.13],[-60.8,-38.33],[-60.97,-38.14],[-60.99,-38],[-61.15,-38.03],[-61.14,-37.92],[-61.38,-37.59],[-61.36,-37.45],[-61.55,-37.08],[-61.52,-37],[-61.64,-36.82],[-61.72,-36.81],[-61.75,-36.98],[-61.75,-36.89],[-61.8,-36.89],[-61.76,-36.63],[-61.89,-36.57],[-61.79,-36.59],[-61.87,-36.51],[-61.81,-36.44],[-61.87,-36.26],[-61.72,-36.06],[-61.63,-36.16],[-61.63,-36.01],[-61.53,-35.99],[-61.66,-35.79],[-61.68,-35.55],[-61.55,-35.53],[-61.53,-35.27],[-61.37,-35.25],[-61.55,-35.16],[-61.37,-35.07],[-61.53,-35.08],[-61.37,-34.97],[-61.38,-34.81],[-61.2,-34.95],[-61.16,-34.91],[-61.1,-35.06],[-61.08,-34.95],[-60.98,-35.02],[-61.03,-35.15],[-60.87,-35.1],[-60.8,-35.23],[-60.93,-35.36],[-60.86,-35.39],[-60.91,-35.44],[-60.81,-35.45],[-60.8,-35.35],[-60.76,-35.41],[-60.77,-35.31],[-60.68,-35.28],[-60.56,-35.41],[-60.66,-35.54],[-60.71,-35.51],[-60.84,-35.8],[-60.79,-36.14],[-60.72,-36.15],[-60.65,-35.99],[-60.58,-36.08],[-60.62,-36],[-60.54,-36],[-60.55,-35.93],[-60.66,-35.95],[-60.54,-35.74],[-60.32,-35.94],[-60.18,-35.9],[-60.04,-36.06],[-60.08,-36.2],[-59.97,-36.22],[-59.95,-36.35],[-60.03,-36.31],[-60.12,-36.46],[-60.01,-36.63],[-60.1,-37],[-60.22,-36.9],[-60.17,-36.73],[-60.25,-36.81],[-60.21,-36.55],[-60.35,-36.7],[-60.34,-36.98],[-60.25,-37.02],[-60.36,-37.1],[-60.29,-37.21],[-60.26,-37.1],[-60.12,-37.09],[-60.15,-37.27],[-60.08,-37.26],[-60.16,-37.44],[-60.24,-37.4],[-60.23,-37.33],[-60.28,-37.38],[-60.3,-37.58],[-60.24,-37.52],[-60.19,-37.63],[-60.02,-37.64],[-59.79,-37.87],[-59.82,-37.91],[-59.77,-37.88],[-59.81,-37.93],[-59.73,-38.02],[-59.66,-37.86],[-59.7,-37.69],[-59.63,-37.84],[-59.52,-37.87],[-59.51,-37.67],[-59.4,-37.63],[-59.41,-37.41],[-59.29,-37.58],[-59.24,-37.44],[-59.1,-37.61],[-58.92,-37.6],[-58.9,-37.72],[-58.72,-37.64],[-58.66,-37.84],[-58.49,-37.81],[-58.48,-37.95],[-58.2,-37.92],[-58.34,-37.7],[-58.61,-37.49],[-58.6,-37.39],[-58.52,-37.37],[-58.74,-37.25],[-58.66,-37.11],[-58.79,-37.09],[-58.92,-36.91],[-58.95,-36.37],[-58.86,-36.37],[-58.87,-36.29],[-58.8,-36.33],[-58.73,-36.16],[-58.78,-35.81],[-59.47,-35.22],[-59.57,-35.28],[-59.65,-35.22],[-59.76,-35.43],[-59.81,-35.32],[-59.88,-35.52],[-59.98,-35.56],[-59.93,-35.36],[-59.99,-35.33],[-59.83,-35.29],[-59.96,-35.19],[-60,-35.27],[-60.07,-35.18],[-60.21,-35.2],[-60.12,-35.08],[-60.2,-35.08],[-60.31,-34.77],[-60.22,-34.63],[-60.25,-34.34],[-60.5,-34.23],[-60.63,-34.3],[-60.63,-34.23],[-60.76,-34.42],[-60.81,-34.32],[-60.86,-34.36],[-60.86,-34.51],[-60.97,-34.31],[-60.88,-34.25],[-60.96,-34.15],[-60.87,-34.11],[-61,-34],[-61.02,-34.09],[-61.07,-34.02],[-61.11,-34.09],[-61.13,-34.03],[-61.21,-34.06],[-61.1,-34.15],[-61.14,-34.29],[-61.07,-34.33],[-61.06,-34.51],[-61.17,-34.51],[-61.05,-34.61],[-61.36,-34.63],[-61.41,-34.56],[-61.49,-34.78],[-61.58,-34.42],[-61.51,-34.51],[-61.34,-34.49],[-61.31,-34.33],[-61.19,-34.37],[-61.18,-34.29],[-61.34,-34.25],[-61.34,-34.05],[-61.42,-33.98],[-61.48,-34.06],[-61.53,-33.94],[-61.65,-33.97],[-61.66,-33.91],[-61.79,-34],[-61.71,-33.83],[-61.67,-33.87],[-61.59,-33.79],[-61.64,-33.7],[-61.58,-33.68],[-61.63,-33.6],[-61.66,-33.69],[-61.71,-33.66],[-61.64,-33.52],[-61.76,-33.32],[-61.75,-33.61],[-61.88,-33.74],[-61.96,-33.65],[-61.92,-33.4],[-61.98,-33.56],[-62.13,-33.51],[-61.99,-33.31],[-62.09,-33.34],[-62.17,-33.49],[-62.19,-33.42],[-62.29,-33.46],[-62.28,-33.38],[-62.59,-33.39],[-62.44,-33.25],[-62.46,-33.06],[-62.5,-33.12],[-62.56,-33.06],[-62.46,-33.03],[-62.44,-32.84],[-62.4,-32.91],[-62.35,-32.85],[-62.44,-32.8],[-62.42,-32.75],[-62.37,-32.79],[-62.41,-32.71],[-62.32,-32.64],[-62.33,-32.81],[-62.21,-32.68],[-62.29,-32.49],[-62.22,-32.51],[-62.07,-32.26],[-61.97,-32.33],[-61.91,-32.28],[-62.02,-32.21],[-62.26,-32.34],[-62.5,-32.11],[-62.49,-32],[-62.37,-32.01],[-62.41,-31.85],[-62.35,-31.65],[-62.43,-31.47],[-62.16,-31.42],[-62.21,-31.57],[-62.14,-31.51],[-62.08,-31.58],[-61.95,-31.48],[-61.84,-31.67],[-61.82,-31.54],[-61.7,-31.63],[-61.66,-31.52],[-61.55,-31.59],[-61.58,-31.47],[-61.43,-31.2],[-61.3,-31.35],[-61.41,-31.38],[-61.47,-31.62],[-61.37,-31.78],[-61.21,-31.66],[-61.23,-31.79],[-61,-31.82],[-60.72,-31.59],[-60.51,-31.78],[-60.38,-31.52],[-60.28,-31.57]],"holes":[]},{"outer":[[-64.32,-20.26],[-64.35,-20.12],[-64.36,-20.21],[-64.46,-20.18],[-64.35,-20.26],[-64.42,-20.23],[-64.4,-20.32],[-64.53,-20.46],[-64.58,-20.39],[-64.5,-20.28],[-64.6,-20.4],[-64.64,-20.27],[-64.71,-20.34],[-64.67,-20.12],[-64.52,-20.18],[-64.63,-20.08],[-64.55,-19.96],[-64.62,-19.96],[-64.45,-19.92],[-64.55,-19.92],[-64.52,-19.85],[-64.58,-19.9],[-64.52,-19.84],[-64.59,-19.85],[-64.56,-19.77],[-64.66,-19.72],[-64.56,-19.67],[-64.59,-19.59],[-64.51,-19.5],[-64.59,-19.47],[-64.72,-19.64],[-64.68,-19.43],[-64.76,-19.63],[-64.85,-19.56],[-64.76,-19.68],[-64.84,-19.67],[-64.79,-19.79],[-64.85,-19.72],[-64.96,-19.96],[-64.93,-19.84],[-65.02,-19.91],[-65.05,-19.81],[-64.92,-19.68],[-64.99,-19.75],[-64.99,-19.59],[-65.06,-19.56],[-64.99,-19.54],[-64.96,-19.37],[-65.02,-19.44],[-65.09,-19.39],[-65.04,-19.44],[-65.1,-19.5],[-65.16,-19.34],[-65.23,-19.4],[-65.12,-19.52],[-65.26,-19.63],[-65.06,-19.74],[-65.16,-19.72],[-65.16,-19.93],[-65.23,-19.75],[-65.2,-19.88],[-65.32,-19.71],[-65.59,-19.8],[-65.75,-19.65],[-65.59,-19.57],[-65.52,-19.74],[-65.5,-19.6],[-65.27,-19.52],[-65.28,-19.36],[-65.29,-19.41],[-65.35,-19.37],[-65.32,-19.01],[-65.19,-19.02],[-65.33,-18.9],[-65.23,-18.87],[-65.3,-18.83],[-65.23,-18.81],[-65.31,-18.79],[-65.3,-18.71],[-65.18,-18.68],[-65.1,-18.8],[-65.12,-18.66],[-65.03,-18.63],[-65.05,-18.56],[-64.93,-18.6],[-65,-18.43],[-65.22,-18.62],[-65.3,-18.37],[-65.24,-18.23],[-65.11,-18.17],[-64.97,-17.68],[-64.9,-17.81],[-64.87,-17.56],[-64.77,-17.67],[-64.68,-17.58],[-64.61,-17.62],[-64.68,-17.55],[-64.77,-17.6],[-64.77,-17.4],[-64.91,-17.41],[-64.89,-17.3],[-64.95,-17.32],[-64.98,-17.19],[-65.09,-17.33],[-65.18,-17.25],[-64.99,-16.93],[-64.85,-16.24],[-64.72,-16.21],[-64.7,-16.35],[-64.53,-16.2],[-64.42,-16.34],[-64.32,-16.24],[-64.1,-16.32],[-64.23,-16.21],[-64.12,-16.17],[-63.99,-15.86],[-63.83,-15.85],[-63.73,-15.92],[-63.79,-15.82],[-63.9,-15.85],[-63.93,-15.7],[-63.84,-15.62],[-63.88,-15.7],[-63.68,-15.69],[-63.6,-15.52],[-63.61,-15.64],[-63.51,-15.58],[-63.52,-15.69],[-63.45,-15.59],[-63.38,-15.73],[-63.27,-15.67],[-63.38,-15.76],[-63.38,-15.87],[-63.31,-15.93],[-63.16,-15.8],[-63.26,-15.99],[-63.13,-16],[-63.29,-16.17],[-63.38,-16.09],[-63.44,-16.15],[-63.31,-16.19],[-63.38,-16.27],[-63.19,-16.26],[-63.28,-16.48],[-63.39,-16.47],[-63.3,-16.59],[-63.49,-16.64],[-63.62,-16.42],[-63.67,-16.5],[-63.56,-16.53],[-63.51,-16.65],[-63.7,-16.58],[-63.71,-16.51],[-63.75,-16.59],[-63.69,-16.66],[-63.6,-16.62],[-63.55,-16.77],[-63.49,-16.69],[-63.5,-16.74],[-63.39,-16.7],[-63.37,-16.85],[-63.3,-16.85],[-63.38,-16.95],[-63.36,-17.34],[-63.41,-17.4],[-63.53,-17.35],[-63.46,-17.48],[-63.53,-17.62],[-63.64,-17.63],[-63.58,-17.72],[-63.72,-17.81],[-63.74,-17.95],[-64,-18.11],[-64.08,-18.3],[-64.1,-18.23],[-64.21,-18.51],[-64.38,-18.57],[-64.31,-18.72],[-64.23,-18.72],[-64.21,-18.87],[-64.24,-18.92],[-64.38,-18.72],[-64.41,-18.97],[-64.38,-18.86],[-64.31,-18.89],[-64.27,-19.06],[-64.54,-19.37],[-64.3,-19.22],[-64.22,-19.26],[-64.23,-19.16],[-64.17,-19.19],[-64.08,-19.05],[-64.19,-19.32],[-64.16,-19.4],[-64.24,-19.38],[-64.22,-19.31],[-64.33,-19.33],[-64.24,-19.53],[-64.31,-19.56],[-64.18,-19.56],[-64.14,-19.68],[-64.23,-19.82],[-64.41,-19.86],[-64.23,-19.9],[-64.19,-19.84],[-64.18,-19.92],[-64.12,-19.69],[-64.04,-19.76],[-64.09,-19.82],[-64.01,-19.79],[-64.05,-19.69],[-63.95,-19.65],[-64.08,-19.9],[-64.02,-19.87],[-64.01,-19.98],[-64.11,-19.99],[-64.09,-19.91],[-64.17,-19.91],[-64.17,-20.05],[-64.2,-19.96],[-64.42,-19.94],[-64.35,-20.01],[-64.43,-20.04],[-64.28,-20.09],[-64.35,-20.15],[-64.28,-20.19]],"holes":[]},{"outer":[[-71.36,-39.66],[-71.33,-39.56],[-71.22,-39.59],[-71.4,-39.34],[-71.32,-39.07],[-71.45,-38.87],[-71.29,-38.63],[-71.22,-38.58],[-71.05,-38.65],[-71.03,-38.77],[-70.9,-38.8],[-70.95,-39.13],[-70.8,-39.14],[-70.78,-39],[-70.51,-38.91],[-70.63,-39.04],[-70.46,-38.99],[-70.5,-39.16],[-70.38,-38.96],[-70.49,-38.97],[-70.35,-38.89],[-70.33,-38.77],[-70.2,-38.96],[-70.19,-39.18],[-70.11,-39.18],[-70.16,-38.99],[-69.97,-38.87],[-69.92,-38.95],[-69.93,-38.86],[-70.08,-38.83],[-70.14,-38.94],[-70.23,-38.86],[-70.13,-38.66],[-69.97,-38.68],[-70,-38.62],[-69.92,-38.58],[-70,-38.53],[-69.8,-38.42],[-69.86,-38.7],[-69.65,-38.88],[-69.86,-38.98],[-69.77,-39.04],[-69.56,-38.88],[-69.64,-39.13],[-69.59,-38.98],[-69.55,-39.06],[-69.4,-39],[-69.34,-39.08],[-69.47,-39.07],[-69.51,-39.3],[-69.44,-39.64],[-69.38,-39.62],[-69.42,-39.74],[-69.34,-39.69],[-68.95,-40.19],[-69,-40.31],[-69.18,-40.34],[-69.24,-40.27],[-69.64,-40.37],[-69.72,-40.35],[-69.81,-40.14],[-70.19,-40.26],[-70.27,-40.56],[-70.22,-40.6],[-70.21,-40.53],[-70.16,-40.65],[-69.98,-40.69],[-69.96,-40.81],[-70.17,-41.11],[-70.35,-41.06],[-70.37,-40.92],[-70.53,-40.71],[-70.98,-40.77],[-71.2,-40.7],[-71.3,-40.78],[-71.29,-40.91],[-71.47,-40.89],[-71.6,-40.7],[-71.86,-40.64],[-71.73,-40.24],[-71.62,-40.39],[-71.72,-40.55],[-71.66,-40.43],[-71.59,-40.47],[-71.6,-40.59],[-71.38,-40.67],[-71.44,-40.76],[-71.3,-40.65],[-71.35,-40.56],[-71.2,-40.47],[-71.22,-40.4],[-71.43,-40.57],[-71.49,-40.46],[-71.42,-40.28],[-71.31,-40.29],[-71.42,-40.15],[-71.19,-40.26],[-71.36,-40.11],[-71.27,-40.08],[-71.15,-40.18],[-71.23,-40],[-71.07,-39.94],[-71.18,-39.96],[-71.35,-39.85]],"holes":[]},{"outer":[[-64.87,-20.67],[-64.9,-20.41],[-64.82,-20.48],[-64.71,-20.42],[-64.71,-20.53],[-64.64,-20.48],[-64.67,-20.41],[-64.63,-20.5],[-64.58,-20.43],[-64.54,-20.68],[-64.7,-20.74],[-64.76,-20.69],[-64.78,-20.85],[-64.88,-20.87],[-64.81,-20.9],[-64.88,-21],[-64.82,-21.18],[-64.87,-21.21],[-64.79,-21.29],[-64.98,-21.41],[-65.07,-21.34],[-65,-21.47],[-65.05,-21.67],[-65.15,-21.6],[-65.21,-21.75],[-65.07,-21.76],[-65.15,-21.89],[-65.07,-21.93],[-65.09,-22.07],[-65.21,-22.02],[-65.19,-22.26],[-65.3,-22.24],[-65.22,-22.43],[-65.49,-22.48],[-65.41,-22.6],[-65.48,-22.69],[-65.56,-22.65],[-65.63,-22.78],[-65.71,-22.63],[-65.73,-22.86],[-65.83,-22.85],[-65.87,-22.99],[-65.88,-22.64],[-65.99,-22.76],[-66.17,-22.58],[-66.33,-22.78],[-66.33,-22.3],[-66.25,-22.22],[-66.28,-22.02],[-66.19,-21.76],[-66.21,-21.37],[-66.1,-21.2],[-66.16,-21.01],[-66.02,-20.76],[-66.05,-20.25],[-65.97,-20.03],[-65.87,-20.08],[-65.81,-20.02],[-65.74,-20.11],[-65.8,-20.52],[-65.75,-20.43],[-65.71,-20.5],[-65.65,-20.39],[-65.58,-20.42],[-65.47,-20.26],[-65.42,-20.32],[-65.51,-20.36],[-65.51,-20.41],[-65.43,-20.39],[-65.47,-20.5],[-65.4,-20.51],[-65.37,-20.34],[-65.24,-20.33],[-65.22,-20.59],[-65.13,-20.66],[-65.2,-20.52],[-65.11,-20.51],[-65.21,-20.42],[-65.15,-20.35],[-65.38,-20.15],[-65.37,-20.06],[-65.36,-20.14],[-65.26,-20.14],[-65.27,-20.08],[-65.24,-20.21],[-65.1,-20.16],[-65.08,-20.39],[-65.03,-20.28],[-64.95,-20.3],[-65.06,-20.62],[-64.98,-20.67],[-64.96,-20.53]],"holes":[]},{"outer":[[-67.17,-35.44],[-67.24,-35.32],[-67.16,-35.29],[-67.13,-35.09],[-66.91,-34.94],[-66.89,-34.78],[-67.01,-34.75],[-66.94,-34.64],[-67.04,-34.54],[-66.84,-34.03],[-66.85,-34.3],[-66.96,-34.51],[-66.82,-34.62],[-66.79,-34.81],[-66.9,-35.18],[-66.85,-35.25],[-66.99,-35.33],[-66.94,-35.41],[-67.07,-35.54],[-67.01,-35.61],[-67.09,-35.79],[-67.02,-35.99],[-67.11,-36.19],[-66.9,-36.23],[-66.84,-36.12],[-66.78,-36.19],[-66.67,-36.1],[-66.66,-35.98],[-66.42,-36],[-66.35,-35.89],[-66.31,-36.02],[-66.26,-35.91],[-66.18,-35.97],[-66.26,-36.03],[-66.18,-36.32],[-66.52,-36.53],[-66.59,-36.76],[-66.69,-36.66],[-66.81,-36.74],[-66.97,-36.46],[-66.97,-36.6],[-66.88,-36.71],[-66.94,-36.8],[-66.9,-36.88],[-67.14,-36.88],[-67.02,-37.02],[-67.09,-37.08],[-67.03,-37.16],[-67.13,-37.15],[-67.17,-37.25],[-67.06,-37.31],[-67.16,-37.41],[-67.04,-37.42],[-66.99,-37.68],[-67.07,-37.74],[-67.32,-37.65],[-67.4,-37.83],[-67.33,-37.83],[-67.36,-37.93],[-67.29,-38.06],[-67.38,-38.2],[-67.54,-38.13],[-67.45,-38.07],[-67.52,-38.05],[-67.48,-37.76],[-67.56,-37.69],[-67.5,-37.58],[-67.57,-37.42],[-67.47,-37.51],[-67.54,-37.37],[-67.4,-37.46],[-67.38,-37.33],[-67.42,-37.26],[-67.45,-37.34],[-67.48,-37.26],[-67.54,-37.29],[-67.59,-37.1],[-67.44,-37.21],[-67.45,-37.11],[-67.38,-37.12],[-67.35,-37.26],[-67.3,-37.15],[-67.45,-37.07],[-67.46,-36.94],[-67.6,-36.89],[-67.63,-36.98],[-67.7,-36.97],[-67.64,-36.81],[-67.56,-36.84],[-67.61,-36.66],[-67.74,-36.82],[-67.82,-36.76],[-67.82,-36.61],[-67.89,-36.72],[-68.04,-36.67],[-67.91,-36.65],[-67.98,-36.61],[-67.89,-36.57],[-67.98,-36.56],[-67.92,-36.48],[-67.99,-36.42],[-67.84,-36.28],[-67.79,-36.43],[-67.77,-36.28],[-67.67,-36.47],[-67.64,-36.33],[-67.49,-36.29],[-67.49,-36.52],[-67.45,-36.43],[-67.43,-36.5],[-67.45,-36.27],[-67.32,-36.22],[-67.53,-36.16],[-67.48,-36.05],[-67.56,-35.96],[-67.55,-35.67],[-67.44,-35.56],[-67.47,-35.51],[-67.3,-35.45],[-67.28,-35.76],[-67.12,-35.73],[-67.21,-35.56]],"holes":[]},{"outer":[[-63.73,-32.27],[-63.67,-31.77],[-63.55,-31.82],[-63.12,-31.73],[-62.98,-31.42],[-62.89,-31.49],[-62.97,-31.72],[-62.88,-31.76],[-62.79,-31.59],[-62.86,-31.44],[-62.7,-31.53],[-62.6,-31.43],[-62.69,-31.32],[-62.89,-31.36],[-62.93,-31.31],[-62.84,-31.27],[-62.93,-31.2],[-62.87,-31.12],[-62.78,-31.19],[-62.57,-31.09],[-62.5,-31.3],[-62.58,-31.32],[-62.49,-31.42],[-62.59,-31.57],[-62.42,-31.7],[-62.66,-31.82],[-62.67,-32.03],[-62.97,-32.04],[-62.79,-32.26],[-62.84,-32.36],[-63.1,-32.39],[-63.01,-32.55],[-63.15,-32.61],[-63.17,-32.51],[-63.33,-32.54],[-63.22,-32.55],[-63.2,-32.67],[-63.06,-32.77],[-63.46,-33.43],[-63.57,-33.44],[-63.74,-33.71],[-64.36,-33.97],[-64.57,-33.81],[-64.48,-33.73],[-64.54,-33.57],[-64.5,-33.51],[-64.44,-33.56],[-64.4,-33.76],[-64.35,-33.71],[-64.33,-33.79],[-64.13,-33.76],[-64.07,-33.83],[-64.01,-33.63],[-64.14,-33.64],[-64.23,-33.55],[-64.27,-33.34],[-64.09,-33.12],[-63.96,-33.13],[-63.84,-33.29],[-63.88,-33.13],[-63.8,-33.21],[-63.74,-33.17],[-63.85,-33.11],[-63.81,-33.04],[-63.97,-33.01],[-64.02,-32.94],[-63.96,-32.87],[-64.04,-32.82],[-64.02,-32.65],[-63.81,-32.64],[-63.84,-32.51],[-63.62,-32.5]],"holes":[]},{"outer":[[-60.9,-25.8],[-60.46,-25.89],[-60.58,-26.21],[-60.54,-26.27],[-60.69,-26.32],[-60.58,-26.32],[-60.35,-26.53],[-60.2,-26.57],[-60.23,-26.65],[-60.34,-26.57],[-60.53,-26.58],[-60.6,-26.71],[-60.52,-26.8],[-60.4,-26.72],[-60.2,-26.86],[-60.22,-26.95],[-60.31,-26.94],[-60.3,-27.11],[-60.54,-27.15],[-60.64,-27.07],[-60.84,-27.14],[-60.83,-27.26],[-60.98,-27.4],[-60.94,-27.47],[-61,-27.55],[-61.24,-27.46],[-61.21,-27.28],[-61.26,-27.35],[-61.38,-27.27],[-61.27,-27.1],[-61.38,-27.04],[-61.41,-26.89],[-61.48,-27.02],[-61.58,-27.04],[-61.58,-27.15],[-61.68,-26.98],[-61.6,-26.85],[-61.72,-26.79],[-61.64,-26.71],[-61.3,-26.89],[-61.39,-26.77],[-61.38,-26.67],[-61.59,-26.63],[-61.59,-26.52],[-61.54,-26.54],[-61.64,-26.4],[-61.48,-26.39],[-61.65,-26.31],[-61.53,-26.24],[-61.4,-26.44],[-61.38,-26.34],[-61.27,-26.33],[-61.46,-26.08],[-61.41,-25.87],[-61.35,-25.93],[-61.27,-25.71],[-61.22,-25.79],[-61.11,-25.74],[-61.21,-25.71],[-61.17,-25.66],[-61.06,-25.65],[-61.08,-25.72]],"holes":[]},{"outer":[[-60.61,-35.32],[-60.61,-35.23],[-60.76,-35.24],[-60.78,-35.14],[-60.68,-35.09],[-60.73,-35],[-60.78,-35.06],[-60.88,-34.8],[-60.63,-34.8],[-60.74,-34.54],[-60.67,-34.5],[-60.57,-34.63],[-60.6,-34.46],[-60.45,-34.47],[-60.6,-34.38],[-60.52,-34.28],[-60.35,-34.3],[-60.23,-34.4],[-60.24,-34.65],[-60.32,-34.75],[-60.24,-34.97],[-60.4,-35.09],[-60.46,-35.02],[-60.52,-35.08],[-60.48,-34.8],[-60.54,-34.82],[-60.6,-35.03],[-60.37,-35.26],[-60.53,-35.3],[-60.51,-35.4]],"holes":[]},{"outer":[[-62.61,-34.27],[-62.62,-34.36],[-62.72,-34.35],[-62.75,-34.43],[-63.07,-34.31],[-62.68,-34.18]],"holes":[]},{"outer":[[-71.57,-40.32],[-71.63,-40.34],[-71.69,-40.11],[-71.51,-39.84],[-71.45,-40.03],[-71.57,-40.03],[-71.49,-40.24]],"holes":[]},{"outer":[[-59.2,-36.89],[-59.05,-36.95],[-58.96,-37.11],[-59.06,-37.15]],"holes":[]},{"outer":[[-58.49,-38.89],[-58.44,-38.88],[-58.43,-39],[-58.35,-38.98],[-58.38,-39.03],[-58.54,-39.02],[-58.6,-38.85]],"holes":[]},{"outer":[[-60.61,-40.01],[-60.64,-40.22],[-60.71,-40.06]],"holes":[]},{"outer":[[-60.75,-40.47],[-60.76,-40.44],[-60.78,-40.44],[-60.81,-40.43],[-60.82,-40.46],[-60.83,-40.48],[-60.81,-40.5],[-60.78,-40.5],[-60.76,-40.49]],"holes":[]}],"neighbors":["JP-41"]},"JP-45":{"center":[-45.64,-45.65],"area":86.2,"polygons":[{"outer":[[-45.34,-38],[-45.2,-38.03],[-45.16,-38.27],[-45,-38.36],[-44.76,-38.26],[-44.45,-38.26],[-44.3,-38.06],[-43.93,-37.95],[-43.82,-38.14],[-43.52,-38.39],[-43.6,-38.59],[-43.58,-38.76],[-43.33,-38.9],[-43.02,-38.95],[-42.79,-38.7],[-42.05,-38.8],[-41.79,-38.7],[-41.64,-38.73],[-41.59,-38.54],[-41.46,-38.42],[-41.4,-38.03],[-41.09,-37.93],[-40.9,-38],[-40.83,-38.14],[-40.54,-38.04],[-40.44,-38.16],[-40.2,-38.15],[-40.19,-38.33],[-40.34,-38.68],[-40.32,-39.17],[-39.94,-39.05],[-40.03,-39.19],[-40.21,-39.22],[-40.14,-39.4],[-40.29,-39.34],[-40.33,-39.51],[-40.23,-39.63],[-40.28,-39.68],[-40.4,-39.7],[-40.52,-39.52],[-40.61,-39.57],[-40.62,-39.75],[-40.85,-39.87],[-40.87,-40.06],[-40.91,-39.91],[-41,-39.91],[-41.05,-40.11],[-41.14,-40.1],[-41.06,-40.17],[-41.12,-40.17],[-41.12,-40.3],[-41.25,-40.26],[-41.19,-40.38],[-41.17,-40.31],[-41.03,-40.32],[-41.13,-40.64],[-41.23,-40.67],[-41.21,-40.77],[-41.33,-40.9],[-41.62,-40.92],[-41.81,-41.2],[-41.92,-41.5],[-41.85,-41.76],[-41.94,-41.97],[-41.82,-41.91],[-41.82,-41.82],[-41.74,-41.93],[-41.74,-41.79],[-41.61,-41.76],[-41.65,-41.97],[-41.51,-41.99],[-41.46,-42.09],[-41.61,-42.13],[-41.58,-42.21],[-41.79,-42.37],[-41.96,-42.32],[-41.95,-42.2],[-42.03,-42.28],[-42.06,-42.2],[-42.16,-42.25],[-42.14,-42.37],[-42.23,-42.49],[-42.17,-42.63],[-42.31,-42.73],[-42.22,-42.78],[-42.09,-42.61],[-42.11,-42.76],[-41.98,-42.68],[-41.99,-42.55],[-41.94,-42.84],[-42.19,-42.85],[-41.86,-42.93],[-42.04,-43.06],[-42.21,-43.03],[-42.3,-43.1],[-42.42,-43.41],[-42.37,-43.55],[-42.5,-43.68],[-42.43,-43.89],[-42.6,-43.92],[-42.55,-43.95],[-42.84,-44.44],[-43.34,-46.58],[-43.76,-47.92],[-44.01,-48.91],[-43.95,-48.87],[-43.93,-48.97],[-44.01,-48.92],[-44.03,-49.04],[-43.84,-48.94],[-43.99,-49.05],[-44.14,-49.75],[-44.13,-50.21],[-43.8,-50.58],[-43.99,-50.97],[-43.94,-51.14],[-44.04,-51.19],[-44,-51.35],[-44.08,-51.38],[-44.05,-51.56],[-44.11,-51.64],[-43.99,-51.76],[-44.17,-51.84],[-44.15,-51.96],[-44.06,-51.96],[-44.1,-52.1],[-43.98,-52.26],[-44.1,-52.24],[-44.15,-52.33],[-44.05,-52.4],[-44.11,-52.51],[-44.48,-52.77],[-44.57,-52.94],[-44.54,-53.16],[-44.59,-53.22],[-44.56,-53.08],[-44.65,-53.02],[-44.74,-53.23],[-44.68,-53.29],[-44.84,-53.34],[-44.81,-53.51],[-44.76,-53.49],[-44.85,-53.61],[-44.8,-53.87],[-44.9,-53.77],[-44.92,-53.92],[-44.8,-53.97],[-44.76,-54.18],[-45.02,-54.34],[-44.94,-54.86],[-45.21,-55.05],[-45.19,-55.22],[-45.31,-55.24],[-45.3,-55.41],[-45.14,-55.54],[-45.15,-55.61],[-45.28,-55.67],[-45.4,-55.62],[-45.54,-55.31],[-45.66,-55.38],[-45.71,-55.32],[-45.8,-55.42],[-46.08,-55.43],[-46.25,-55.14],[-46.18,-54.89],[-46.27,-54.84],[-46.33,-54.91],[-46.54,-54.57],[-46.78,-54.52],[-46.85,-54.6],[-46.98,-54.46],[-46.89,-54],[-46.59,-53.79],[-46.63,-53.41],[-46.71,-53.31],[-46.55,-53.04],[-46.73,-52.74],[-46.71,-52.5],[-46.94,-52.33],[-47.08,-52.44],[-47.4,-52.45],[-47.77,-52.08],[-48.01,-52.4],[-48.11,-52.15],[-48.29,-52],[-48.26,-51.64],[-48.41,-51.44],[-48.38,-51.03],[-48.75,-50.98],[-48.64,-50.67],[-48.82,-50.59],[-49.21,-50.57],[-49.35,-50.35],[-49.67,-50.33],[-49.75,-49.89],[-49.62,-49.82],[-49.56,-49.46],[-49.38,-49.37],[-49.54,-49.35],[-49.68,-48.95],[-49.85,-48.79],[-50.08,-48.69],[-50.33,-48.7],[-50.49,-48.6],[-50.54,-48.32],[-50.66,-48.2],[-50.7,-47.81],[-51.09,-47.43],[-51.42,-47.3],[-51.42,-47.08],[-51.3,-46.97],[-51.25,-46.79],[-51.11,-46.69],[-51.05,-46.83],[-50.95,-46.75],[-50.88,-46.84],[-50.72,-46.78],[-50.28,-46.86],[-50.11,-46.71],[-49.92,-46.8],[-49.81,-46.62],[-49.45,-46.4],[-49.19,-46.61],[-48.97,-46.62],[-48.79,-46.55],[-48.79,-46.36],[-48.61,-46.22],[-48.61,-46.11],[-48.42,-45.91],[-48.18,-45.96],[-47.97,-46.14],[-47.84,-46.08],[-47.6,-46.17],[-47.48,-46.08],[-47.57,-45.58],[-47.72,-45.53],[-47.87,-45.29],[-47.85,-45.16],[-48.13,-45.02],[-48.12,-44.86],[-48.01,-44.8],[-48.05,-44.57],[-47.78,-44.63],[-47.45,-44.04],[-47.63,-43.8],[-47.83,-43.69],[-47.77,-43.51],[-47.87,-43.39],[-47.88,-43.11],[-48.12,-43.1],[-48.35,-42.74],[-48.38,-42.32],[-48.47,-42.12],[-48.45,-41.82],[-48.29,-41.75],[-48.37,-41.44],[-48.16,-41.35],[-48.14,-41.04],[-48.04,-40.95],[-47.66,-41.06],[-47.49,-41.02],[-47.51,-40.93],[-47.37,-40.74],[-47.42,-40.29],[-47.18,-40.02],[-47.15,-39.88],[-47.07,-39.84],[-46.84,-39.94],[-46.79,-39.45],[-46.26,-39.07],[-46.15,-38.77],[-46.26,-38.63],[-46.16,-38.56],[-45.97,-38.08]],"holes":[]}],"neighbors":["JP-43","JP-44","JP-46"]},"JP-43":{"center":[-50.18,-40.24],"area":82.4,"polygons":[{"outer":[[-50.1,-34.75],[-50.04,-34.89],[-49.87,-34.86],[-49.65,-34.95],[-49.54,-35.22],[-49.43,-35.23],[-49.36,-35.36],[-48.98,-35.42],[-48.83,-35.71],[-48.63,-35.71],[-48.4,-35.43],[-48.37,-35.24],[-48.44,-35.15],[-48.31,-34.95],[-48.6,-34.56],[-48.59,-34.45],[-48.75,-34.31],[-48.69,-34.29],[-48.72,-34.11],[-48.62,-33.8],[-48.39,-33.87],[-48.16,-33.67],[-47.96,-33.66],[-47.46,-33.8],[-47.38,-33.97],[-46.98,-34.31],[-46.85,-35],[-46.74,-35.11],[-46.66,-35.07],[-46.44,-35.35],[-46.37,-35.79],[-46.14,-36.05],[-46.14,-36.21],[-45.98,-36.28],[-46.15,-36.48],[-46.09,-36.53],[-46.15,-36.72],[-46.04,-37.35],[-45.98,-37.45],[-45.89,-37.42],[-45.89,-37.55],[-45.68,-37.71],[-45.49,-37.79],[-45.34,-38],[-45.97,-38.08],[-46.16,-38.56],[-46.26,-38.63],[-46.15,-38.77],[-46.26,-39.07],[-46.79,-39.45],[-46.84,-39.94],[-47.07,-39.84],[-47.15,-39.88],[-47.18,-40.02],[-47.42,-40.29],[-47.37,-40.74],[-47.51,-40.93],[-47.49,-41.02],[-47.66,-41.06],[-48.04,-40.95],[-48.14,-41.04],[-48.16,-41.35],[-48.37,-41.44],[-48.29,-41.75],[-48.45,-41.82],[-48.47,-42.12],[-48.38,-42.32],[-48.35,-42.74],[-48.12,-43.1],[-47.88,-43.11],[-47.87,-43.39],[-47.77,-43.51],[-47.83,-43.69],[-47.63,-43.8],[-47.45,-44.04],[-47.78,-44.63],[-48.05,-44.57],[-48.01,-44.8],[-48.12,-44.86],[-48.13,-45.02],[-47.85,-45.16],[-47.87,-45.29],[-47.72,-45.53],[-47.57,-45.58],[-47.48,-46.08],[-47.6,-46.17],[-47.84,-46.08],[-47.97,-46.14],[-48.18,-45.96],[-48.42,-45.91],[-48.61,-46.11],[-48.61,-46.22],[-48.79,-46.36],[-48.79,-46.55],[-48.97,-46.62],[-49.19,-46.61],[-49.45,-46.4],[-49.81,-46.62],[-49.92,-46.8],[-50.11,-46.71],[-50.28,-46.86],[-50.72,-46.78],[-50.88,-46.84],[-50.95,-46.75],[-51.05,-46.83],[-51.11,-46.69],[-51.25,-46.79],[-51.46,-46.72],[-51.89,-46.37],[-51.92,-46.18],[-52.2,-46.13],[-52.34,-45.75],[-52.5,-45.77],[-52.46,-45.89],[-52.59,-46.14],[-52.99,-46.21],[-53,-46.36],[-53.34,-46.31],[-53.47,-46.4],[-53.62,-46.33],[-53.65,-46.58],[-53.84,-46.64],[-54.34,-46.56],[-54.5,-46.23],[-54.75,-45.98],[-54.67,-45.93],[-54.75,-45.81],[-54.57,-45.86],[-54.56,-45.62],[-54.63,-45.57],[-54.51,-45.51],[-54.58,-45.46],[-54.48,-45.43],[-54.34,-45.18],[-54.27,-45.23],[-54.15,-45.14],[-54.03,-45.2],[-54.13,-45],[-54.02,-44.96],[-54.09,-44.83],[-53.87,-44.73],[-53.89,-44.55],[-53.79,-44.51],[-53.72,-44.68],[-53.74,-44.45],[-53.61,-44.56],[-53.48,-44.41],[-53.67,-44.38],[-53.73,-44.09],[-53.65,-44.02],[-53.56,-44.06],[-53.56,-43.86],[-53.33,-43.75],[-53.44,-43.65],[-53.53,-43.68],[-53.5,-43.6],[-52.93,-42.93],[-52.66,-42.79],[-52.73,-42.76],[-52.67,-42.73],[-52.76,-42.29],[-52.96,-42.25],[-52.95,-41.84],[-53.08,-41.73],[-52.69,-41.91],[-53.04,-41.69],[-52.97,-41.54],[-52.84,-41.48],[-52.79,-41.55],[-52.51,-41.07],[-52.34,-40.88],[-52.27,-40.94],[-52.09,-40.76],[-52.25,-40.57],[-52.03,-40.51],[-51.9,-40.65],[-51.9,-40.45],[-51.83,-40.42],[-51.92,-40.29],[-52.48,-40.53],[-52.99,-40.5],[-53.27,-40.66],[-53.79,-40.71],[-53.77,-40.6],[-53.87,-40.51],[-53.78,-40.4],[-53.4,-40.15],[-53.03,-40.02],[-52.8,-39.66],[-52.41,-39.45],[-52.35,-39.09],[-52.45,-38.69],[-52.28,-38.49],[-52.5,-38.24],[-52.51,-38.1],[-52.63,-38.05],[-52.56,-38.03],[-52.64,-37.93],[-52.58,-37.9],[-53.13,-37.8],[-53.17,-37.42],[-53.62,-37.14],[-53.76,-37.18],[-53.81,-37.14],[-53.77,-36.97],[-53.86,-37.09],[-53.82,-37.03],[-53.88,-37.08],[-53.94,-37.03],[-54.08,-36.05],[-54.2,-36.09],[-54.23,-35.97],[-53.34,-35.97],[-53.24,-35.83],[-53.43,-35.38],[-53.23,-35.21],[-53.09,-35.23],[-52.99,-35.02],[-52.76,-34.95],[-52.8,-34.75],[-52.65,-34.62],[-51.85,-34.69],[-51.9,-34.63],[-51.76,-34.33],[-51.78,-34.14],[-51.65,-33.94],[-51.54,-34.03],[-51.53,-34.18],[-51.14,-34.15],[-50.77,-34.51],[-50.56,-34.52],[-50.3,-34.63],[-50.29,-34.72]],"holes":[]},{"outer":[[-58.24,-44.33],[-58.31,-44.31],[-58.3,-44.13],[-58.38,-44.19],[-58.47,-44.05],[-58.43,-43.9],[-58.49,-43.73],[-58.3,-43.46],[-58.36,-43.39],[-58.22,-43.17],[-58.28,-43.14],[-58.17,-42.84],[-57.88,-42.4],[-57.95,-42.17],[-57.88,-42.3],[-57.84,-42.22],[-57.91,-42.28],[-57.92,-42.19],[-57.79,-42.1],[-57.92,-41.77],[-58.13,-41.64],[-58,-41.55],[-57.88,-41.57],[-57.84,-41.66],[-57.87,-41.7],[-57.87,-41.6],[-57.93,-41.63],[-57.92,-41.74],[-57.8,-41.85],[-57.42,-41.7],[-57.1,-41.42],[-56.95,-41.47],[-56.68,-41.39],[-56.43,-41.43],[-56.42,-41.57],[-56.31,-41.57],[-56.38,-42.05],[-56.22,-42.33],[-56.35,-42.51],[-56.27,-42.51],[-56.33,-42.51],[-56.23,-42.87],[-56.14,-42.91],[-56.25,-42.95],[-56.21,-43.04],[-56.33,-43.13],[-56.29,-43.3],[-56.37,-43.35],[-56.31,-43.38],[-56.23,-43.25],[-56.12,-43.29],[-56.16,-43.35],[-56.08,-43.4],[-56.14,-43.48],[-56.06,-43.58],[-56.21,-43.72],[-56.26,-44.1],[-56.57,-44.27],[-56.62,-44.1],[-56.52,-43.94],[-56.66,-44.05],[-56.72,-43.98],[-56.69,-44.14],[-56.78,-44.13],[-56.72,-44.25],[-56.86,-44.19],[-56.89,-44.43],[-56.83,-44.35],[-56.66,-44.38],[-56.69,-44.53],[-56.85,-44.62],[-56.92,-44.5],[-57.19,-44.81],[-57.21,-44.96],[-57.36,-44.95],[-57.34,-45.04],[-57.25,-45.01],[-57.26,-45.18],[-57.38,-45.28],[-57.43,-45.15],[-57.36,-45.08],[-57.48,-45.09],[-57.44,-45.23],[-57.55,-45.3],[-57.41,-45.36],[-57.5,-45.46],[-57.69,-45.47],[-57.81,-45.61],[-57.83,-45.49],[-57.88,-45.45],[-57.87,-45.52],[-57.97,-45.43],[-57.94,-45.65],[-58.02,-45.65],[-58.03,-45.74],[-58.12,-45.73],[-58.14,-45.58],[-58.23,-45.72],[-58.34,-45.63],[-58.24,-45.34],[-58.18,-45.34],[-58.21,-45.47],[-58.11,-45.33],[-58.19,-45.09],[-58.21,-45.18],[-58.36,-45.12],[-58.26,-44.96],[-58.39,-45.1],[-58.41,-45.05],[-58.5,-45.12],[-58.57,-45.08],[-58.33,-44.58],[-58.14,-44.42],[-58,-44.39],[-57.93,-44.71],[-57.89,-44.57],[-57.96,-44.56],[-57.97,-44.42],[-57.84,-44.36],[-57.81,-44.43],[-57.76,-44.34],[-57.81,-44.5],[-57.75,-44.66],[-57.65,-44.68],[-57.6,-44.55],[-57.65,-44.45],[-57.5,-44.28],[-57.69,-44.36],[-57.85,-44.22],[-57.94,-44.37],[-57.99,-44.21],[-58.04,-44.3],[-58.2,-44.21]],"holes":[]},{"outer":[[-55.78,-43.26],[-55.8,-43.35],[-55.98,-43.38],[-55.92,-43.24],[-55.85,-43.26],[-55.86,-43.1],[-56.03,-42.95],[-56.03,-43.06],[-56.1,-43.01],[-56.25,-42.57],[-55.97,-42.47],[-55.73,-42.25],[-55.44,-42.2],[-55.4,-42.02],[-55.18,-41.79],[-55,-41.74],[-54.95,-41.83],[-54.92,-41.74],[-54.74,-41.66],[-54.74,-41.75],[-54.68,-41.66],[-54.66,-41.85],[-54.52,-41.71],[-54.57,-41.86],[-54.46,-41.83],[-54.42,-42],[-54.19,-41.7],[-54.09,-41.81],[-54,-41.67],[-53.83,-41.73],[-53.77,-41.64],[-54,-42.17],[-54,-42.37],[-54.21,-42.63],[-54.19,-42.73],[-54.3,-42.78],[-54.13,-42.81],[-54.21,-42.93],[-54.34,-42.87],[-54.26,-43.02],[-54.33,-43.27],[-54.44,-43.26],[-54.56,-43.41],[-54.59,-43.33],[-54.69,-43.32],[-54.8,-43.48],[-54.84,-43.22],[-54.9,-43.26],[-54.8,-43.1],[-54.86,-42.94],[-55.05,-43.23],[-55.27,-43.26],[-55.39,-43.18],[-55.47,-43.23],[-55.62,-43.04],[-55.71,-43.07]],"holes":[]},{"outer":[[-54.08,-40.64],[-53.95,-40.49],[-53.94,-40.58],[-53.81,-40.62],[-53.86,-40.78],[-53.97,-40.78],[-53.93,-40.9],[-53.79,-40.94],[-53.96,-41.14],[-53.87,-41.2],[-53.91,-41.33],[-53.86,-41.37],[-53.93,-41.43],[-53.98,-41.34],[-53.99,-41.42],[-54.07,-41.43],[-54.16,-41.37],[-54.15,-41.45],[-54.33,-41.36],[-54.3,-41.19],[-54.18,-41.1],[-54.2,-41.02],[-54.37,-41.02],[-54.43,-40.94],[-54.25,-40.73],[-54.26,-40.63],[-54.19,-40.6],[-54.22,-40.72],[-54.12,-40.75],[-54.18,-40.59]],"holes":[]},{"outer":[[-53.73,-41.36],[-53.78,-41.1],[-53.65,-40.94],[-53.52,-41.15],[-53.75,-41.53]],"holes":[]},{"outer":[[-53.47,-40.96],[-53.49,-40.89],[-53.59,-40.91],[-53.55,-40.81],[-53.65,-40.75],[-53.31,-40.71],[-53.29,-40.88],[-53.45,-41.07],[-53.53,-41.01]],"holes":[]}],"neighbors":["JP-40","JP-44","JP-45","JP-46"]},"JP-46":{"center":[-52.4,-52.27],"area":97.6,"polygons":[{"outer":[[-51.25,-46.79],[-51.3,-46.97],[-51.42,-47.08],[-51.42,-47.3],[-51.09,-47.43],[-50.7,-47.81],[-50.66,-48.2],[-50.54,-48.32],[-50.49,-48.6],[-50.33,-48.7],[-50.08,-48.69],[-49.85,-48.79],[-49.68,-48.95],[-49.54,-49.35],[-49.38,-49.37],[-49.56,-49.46],[-49.62,-49.82],[-49.75,-49.89],[-49.67,-50.33],[-49.35,-50.35],[-49.21,-50.57],[-48.82,-50.59],[-48.64,-50.67],[-48.75,-50.98],[-48.38,-51.03],[-48.41,-51.44],[-48.26,-51.64],[-48.29,-52],[-48.11,-52.15],[-48.01,-52.4],[-47.77,-52.08],[-47.4,-52.45],[-47.08,-52.44],[-46.94,-52.33],[-46.71,-52.5],[-46.73,-52.74],[-46.55,-53.04],[-46.71,-53.31],[-46.63,-53.41],[-46.59,-53.79],[-46.89,-54],[-46.98,-54.46],[-47.12,-54.38],[-47.2,-54.47],[-47.24,-54.37],[-47.49,-54.28],[-47.61,-54.52],[-47.73,-54.48],[-47.66,-54.62],[-47.72,-54.63],[-47.78,-54.51],[-48.07,-54.78],[-48.38,-55.45],[-48.37,-55.72],[-47.48,-56.03],[-47.52,-56.26],[-47.83,-56.5],[-47.73,-56.7],[-47.79,-56.74],[-47.64,-56.65],[-47.49,-56.69],[-47.35,-56.56],[-47.27,-56.58],[-47.28,-56.68],[-47.7,-56.99],[-47.91,-57.27],[-48.38,-57.26],[-48.47,-57.39],[-48.51,-57.74],[-48.69,-57.84],[-48.59,-57.97],[-48.81,-58],[-48.74,-58.18],[-48.9,-58.34],[-49.31,-58.5],[-49.36,-58.65],[-49.5,-58.64],[-49.77,-58.86],[-50.37,-58.93],[-50.41,-59.04],[-50.55,-59.01],[-50.56,-59.12],[-50.82,-59.22],[-50.86,-59.34],[-51.02,-59.28],[-51.04,-59.37],[-51.29,-59.45],[-51.29,-59.68],[-51.38,-59.62],[-51.51,-59.73],[-51.61,-59.69],[-51.62,-59.95],[-51.76,-59.9],[-51.84,-60.07],[-51.89,-59.97],[-51.68,-59.59],[-51.66,-59.36],[-51.72,-59.31],[-51.67,-59.26],[-51.91,-59.15],[-51.32,-58.62],[-51.16,-58.6],[-51.02,-58.42],[-50.81,-57.83],[-50.94,-57.46],[-50.85,-57.43],[-50.74,-57.13],[-50.58,-56.99],[-50.52,-56.5],[-50.58,-56.33],[-50.45,-55.96],[-50.7,-55.54],[-50.91,-54.9],[-51.15,-54.59],[-51.47,-54.46],[-51.55,-54.19],[-51.47,-54.06],[-51.48,-53.64],[-51.38,-53.59],[-51.47,-53.33],[-51.59,-53.36],[-51.63,-53.47],[-51.69,-53.46],[-51.69,-53.35],[-51.72,-53.42],[-51.79,-53.36],[-52.04,-53.46],[-52.3,-53.25],[-52.34,-53.11],[-52.5,-53.03],[-52.51,-52.92],[-52.36,-52.83],[-52.19,-52.56],[-51.66,-52.45],[-51.59,-52.55],[-51.48,-52.51],[-51.29,-52.77],[-51.36,-52.81],[-51.28,-52.96],[-51.37,-53.01],[-51.3,-53.1],[-51.35,-53.19],[-51.25,-53.23],[-51.39,-53.31],[-50.92,-53.29],[-50.6,-52.97],[-50.61,-52.76],[-50.26,-52.09],[-50.37,-51.8],[-50.52,-51.74],[-50.53,-51.58],[-51.12,-51.51],[-51.29,-51.28],[-51.4,-51.3],[-51.57,-51.17],[-52.23,-51.5],[-52.33,-51.84],[-52.24,-52.11],[-52.36,-52.2],[-52.4,-52.42],[-52.66,-52.61],[-52.79,-52.83],[-52.79,-52.97],[-52.76,-52.92],[-52.71,-53],[-52.76,-53.05],[-52.7,-53.02],[-52.82,-53.44],[-52.93,-53.41],[-53.07,-53.91],[-53.19,-53.89],[-53.26,-54.11],[-53.21,-54.34],[-53.07,-54.31],[-53.08,-54.45],[-53.26,-54.39],[-53.26,-54.5],[-53.06,-55.26],[-53.02,-55.31],[-52.91,-55.24],[-52.83,-55.37],[-52.93,-55.44],[-52.97,-55.4],[-52.95,-55.47],[-52.9,-55.44],[-52.94,-55.55],[-52.74,-56.19],[-52.19,-56.7],[-51.77,-56.79],[-51.94,-57.07],[-51.87,-57.36],[-52.14,-57.47],[-52.13,-57.58],[-52.07,-57.48],[-51.99,-57.55],[-52.04,-57.73],[-52.17,-57.83],[-52.47,-57.85],[-52.54,-57.98],[-52.46,-58.06],[-52.55,-58.14],[-52.86,-57.85],[-52.98,-57.99],[-53.18,-58.03],[-53.34,-57.86],[-53.24,-57.62],[-53.32,-57.43],[-53.53,-57.15],[-53.79,-56.98],[-53.99,-56.97],[-54.03,-57.05],[-54.35,-56.94],[-54.35,-57],[-54.7,-56.99],[-54.74,-56.93],[-54.81,-57],[-54.99,-56.91],[-55.15,-56.93],[-55.26,-56.8],[-55.41,-56.89],[-55.36,-56.79],[-55.45,-56.76],[-55.4,-56.87],[-55.46,-56.76],[-55.55,-57.04],[-55.74,-56.9],[-55.89,-56.98],[-55.95,-56.88],[-56.17,-57],[-56.17,-56.86],[-56.02,-56.78],[-56.16,-56.7],[-56.08,-56.71],[-56.02,-56.62],[-56.16,-56.61],[-56.16,-56.52],[-56.3,-56.61],[-56.32,-56.45],[-56.15,-56.36],[-56.09,-56.41],[-56.06,-56.3],[-56.15,-56.29],[-56.17,-56.15],[-56.24,-56.14],[-56.25,-56.23],[-56.57,-56.11],[-56.26,-55.98],[-56.21,-55.83],[-56.31,-55.7],[-56.41,-55.74],[-56.42,-55.58],[-56.55,-55.6],[-56.66,-55.5],[-56.9,-55.12],[-57.07,-55],[-57.2,-55.09],[-57.2,-54.99],[-57.07,-54.92],[-56.93,-55.04],[-56.7,-54.72],[-56.59,-54.96],[-56.49,-54.92],[-56.42,-55.07],[-56.44,-54.89],[-56.38,-54.85],[-56.37,-55.1],[-56.05,-55.23],[-55.98,-55.08],[-55.81,-54.99],[-55.82,-55.06],[-55.79,-54.96],[-55.62,-54.88],[-55.44,-54.65],[-55.15,-53.94],[-55,-52.85],[-55.17,-52.11],[-55.35,-52.07],[-55.58,-51.54],[-55.8,-51.48],[-55.7,-51.5],[-55.69,-51.41],[-55.78,-51.47],[-55.68,-51.3],[-55.81,-51.37],[-55.84,-51.22],[-56.19,-50.93],[-56.42,-51.04],[-56.45,-50.75],[-56.63,-50.5],[-56.56,-50.2],[-56.44,-50.04],[-56.49,-50],[-56.43,-49.96],[-56.5,-49.99],[-56.4,-49.88],[-56.25,-49.92],[-56.25,-49.82],[-56.38,-49.7],[-56.35,-49.6],[-56.3,-49.65],[-56.3,-49.56],[-56.2,-49.52],[-56.07,-49.08],[-56.19,-48.42],[-56.32,-48.22],[-56.28,-48.19],[-56.33,-48.11],[-56.4,-48.16],[-56.43,-48.05],[-56.57,-48.1],[-56.48,-48.09],[-56.51,-47.81],[-56.38,-47.81],[-56.41,-47.63],[-56.28,-47.55],[-56.19,-47.26],[-56.24,-47.29],[-56.38,-46.98],[-56.49,-47.04],[-56.47,-47.15],[-56.59,-47.06],[-56.59,-46.94],[-56.49,-46.67],[-56.05,-46.45],[-55.8,-46.47],[-55.69,-46.57],[-55.71,-46.47],[-55.62,-46.46],[-55.62,-46.6],[-55.29,-46.77],[-55.2,-46.61],[-54.84,-46.39],[-54.72,-46.18],[-54.75,-45.98],[-54.5,-46.23],[-54.34,-46.56],[-53.84,-46.64],[-53.65,-46.58],[-53.62,-46.33],[-53.47,-46.4],[-53.34,-46.31],[-53,-46.36],[-52.99,-46.21],[-52.59,-46.14],[-52.46,-45.89],[-52.5,-45.77],[-52.34,-45.75],[-52.2,-46.13],[-51.92,-46.18],[-51.89,-46.37],[-51.46,-46.72]],"holes":[]},{"outer":[[-65.88,-92.39],[-65.91,-92.32],[-65.68,-92.31],[-65.38,-92.07],[-64.91,-92],[-64.95,-91.82],[-64.79,-91.8],[-64.67,-91.58],[-64.4,-91.74],[-64.18,-91.52],[-64.06,-91.73],[-63.96,-91.63],[-64.12,-91.37],[-64.03,-91.41],[-63.82,-91.33],[-63.62,-91.44],[-63.53,-91.06],[-63.46,-91.04],[-63.38,-91.1],[-63.42,-91.18],[-63.33,-91.2],[-63.2,-91.05],[-63.1,-91.21],[-63.17,-91.39],[-63.11,-91.41],[-63.02,-91.21],[-62.88,-91.2],[-63,-91.07],[-62.93,-90.71],[-62.67,-90.45],[-62.52,-90.62],[-62.5,-90.5],[-62.43,-90.52],[-62.36,-90.4],[-61.92,-90.26],[-61.93,-90.4],[-62.08,-90.56],[-62.06,-90.76],[-62.17,-90.77],[-62.23,-91.03],[-62.17,-90.97],[-62.11,-91.02],[-62.1,-90.82],[-62.01,-90.75],[-61.96,-90.81],[-61.93,-90.59],[-61.85,-90.65],[-61.84,-90.77],[-61.95,-90.87],[-61.93,-90.98],[-61.75,-91],[-61.68,-90.79],[-61.61,-90.93],[-61.56,-90.78],[-61.66,-90.61],[-61.67,-90.38],[-61.49,-90.73],[-61.43,-90.69],[-61.49,-90.63],[-61.41,-90.46],[-61.69,-89.98],[-61.56,-90],[-61.39,-89.68],[-61.26,-89.63],[-61.22,-90.12],[-61.12,-90.28],[-60.98,-90.31],[-60.95,-90.5],[-61.08,-90.77],[-60.98,-90.73],[-61.06,-90.94],[-61.08,-90.84],[-61.22,-91.04],[-61.45,-91.08],[-61.51,-91.23],[-61.84,-91.11],[-62.01,-91.19],[-62.47,-91.98],[-62.78,-92.07],[-62.67,-92.25],[-62.74,-92.32],[-63.1,-92.42],[-63.24,-92.53],[-63.47,-92.43],[-63.64,-92.49],[-63.58,-92.55],[-63.54,-92.47],[-63.49,-92.78],[-63.62,-92.89],[-63.63,-93.02],[-64,-93.02],[-63.6,-93.29],[-63.52,-93.21],[-63.37,-93.35],[-63.34,-93.49],[-63.46,-93.44],[-63.58,-93.55],[-63.58,-93.66],[-63.74,-93.61],[-63.89,-93.76],[-64.03,-93.69],[-63.98,-93.82],[-64.06,-94.15],[-64.25,-94.01],[-64.43,-94.04],[-64.55,-93.91],[-64.68,-93.98],[-64.49,-94.2],[-64.41,-94.19],[-64.28,-94.5],[-64.28,-94.69],[-64.4,-94.66],[-64.48,-94.49],[-64.39,-94.44],[-64.48,-94.37],[-64.57,-94.44],[-64.64,-94.34],[-64.72,-94.45],[-64.76,-94.37],[-64.83,-94.41],[-64.91,-94.25],[-65.09,-94.22],[-65.08,-94.07],[-65.2,-94.01],[-65.07,-93.94],[-65.14,-93.91],[-65.12,-93.81],[-65.21,-93.86],[-65.14,-93.74],[-65.21,-93.63],[-65.29,-93.82],[-65.4,-93.8],[-65.31,-93.51],[-65.17,-93.46],[-65.1,-93.32],[-65.41,-93.42],[-65.26,-93.22],[-65.37,-93.22],[-65.4,-93.31],[-65.41,-93.22],[-65.45,-93.28],[-65.49,-93.2],[-65.55,-93.43],[-65.46,-93.53],[-65.56,-93.56],[-65.62,-93.38],[-65.8,-93.34],[-65.84,-93.25],[-65.89,-93.37],[-65.99,-93.38],[-66.07,-93.27],[-66.23,-93.32],[-66.3,-93.09],[-66.48,-93.16],[-66.5,-93.05],[-66.66,-92.95],[-66.36,-92.94],[-66.2,-92.75],[-66.17,-92.84],[-66.02,-92.85],[-65.9,-92.97],[-65.88,-92.75],[-65.75,-92.72],[-65.67,-92.84],[-65.58,-92.81],[-65.52,-92.97],[-65.48,-92.82],[-65.41,-92.87],[-65.34,-92.79],[-65.29,-92.86],[-65.25,-92.68],[-65.09,-92.72],[-65.11,-92.59],[-65.31,-92.61],[-65.36,-92.54],[-65.39,-92.71],[-65.54,-92.71],[-65.59,-92.58],[-65.68,-92.62],[-65.74,-92.45]],"holes":[]},{"outer":[[-53.83,-69.19],[-54.01,-69.13],[-54.18,-68.76],[-54.24,-68.81],[-54.24,-68.43],[-54.34,-68.21],[-54.45,-68.13],[-54.6,-67.41],[-54.57,-67.28],[-54.46,-67.24],[-54.11,-67.22],[-53.91,-66.84],[-53.74,-66.76],[-53.74,-66.51],[-53.67,-66.46],[-53.46,-66.55],[-53.41,-66.37],[-53.4,-66.57],[-53.26,-66.53],[-53.13,-66.68],[-53.11,-66.62],[-52.97,-66.63],[-52.67,-66.81],[-52.69,-66.9],[-52.61,-66.87],[-52.45,-66.99],[-52.44,-67.08],[-52.05,-67.19],[-51.82,-67.35],[-51.73,-67.54],[-51.81,-68.2],[-51.89,-68.25],[-51.79,-68.21],[-52.36,-68.86],[-52.38,-68.98],[-52.6,-69.13],[-53.03,-69.26],[-53.1,-69.19],[-53.18,-69.28],[-53.37,-69.2],[-53.46,-69.28]],"holes":[]},{"outer":[[-48.96,-67.53],[-49.15,-67.5],[-49.55,-67.69],[-49.67,-67.87],[-49.79,-67.86],[-49.92,-67.55],[-49.84,-67.08],[-50.01,-66.4],[-49.78,-66.41],[-49.68,-66.16],[-49.35,-65.77],[-48.99,-64.89],[-49.03,-64.75],[-49.06,-64.79],[-49.02,-64.39],[-49.11,-64.22],[-49.05,-64.01],[-49.12,-63.97],[-48.94,-63.76],[-48.75,-63.29],[-48.6,-63.28],[-48.65,-63.14],[-48.45,-62.81],[-48.51,-62.58],[-48.24,-62.25],[-48.22,-62.11],[-48.09,-62.11],[-47.99,-61.92],[-47.9,-62.26],[-47.84,-62.25],[-47.85,-62.43],[-47.74,-62.53],[-47.84,-62.83],[-47.78,-63.64],[-47.91,-63.72],[-48.02,-64.01],[-48.01,-64.74],[-48.22,-64.95],[-48.2,-65.2],[-48.27,-65.34],[-48.55,-65.42],[-48.77,-66.07],[-48.9,-66.24],[-48.84,-66.44],[-48.94,-66.5],[-48.74,-66.74],[-48.87,-66.96],[-48.72,-67.21],[-48.88,-67.3],[-48.85,-67.53]],"holes":[]},{"outer":[[-68.96,-98.72],[-69.04,-98.51],[-69.01,-98.17],[-69.13,-98.06],[-69.11,-97.84],[-69.09,-97.97],[-68.99,-97.7],[-69.03,-97.41],[-68.88,-97.27],[-68.68,-97.34],[-68.24,-97.29],[-68.19,-97.54],[-68.39,-97.65],[-68.23,-97.74],[-68.26,-98.19],[-68.09,-98.35],[-67.98,-98.33],[-67.82,-98.63],[-67.59,-98.77],[-67.65,-99.04],[-67.76,-99.11],[-67.75,-99.39],[-67.9,-99.49],[-68.08,-99.96],[-68.29,-99.95],[-68.58,-100.07],[-68.69,-100],[-68.77,-99.65],[-69,-99.51],[-69.11,-99.33],[-68.93,-99.17],[-68.86,-98.84]],"holes":[]},{"outer":[[-57.06,-45.45],[-56.9,-45.44],[-56.74,-45.63],[-56.71,-45.55],[-56.84,-45.4],[-56.75,-45.43],[-56.74,-45.26],[-56.65,-45.45],[-56.66,-45.34],[-56.55,-45.25],[-56.39,-45.63],[-56.3,-45.63],[-56.48,-45.88],[-56.41,-46.05],[-56.36,-45.94],[-56.26,-45.97],[-56.22,-46.16],[-56.51,-46.35],[-56.53,-46.46],[-56.59,-46.4],[-56.52,-46.58],[-56.66,-46.91],[-56.79,-46.89],[-56.82,-46.74],[-56.93,-46.73],[-57.17,-46.49],[-57.13,-46.11],[-57.2,-46.07],[-57.18,-45.96],[-57.37,-45.83],[-57.33,-45.73],[-57.19,-45.75],[-57.3,-45.67],[-57.14,-45.68],[-57.21,-45.62],[-57.07,-45.6],[-57.22,-45.56],[-57.16,-45.51],[-57.22,-45.43]],"holes":[]},{"outer":[[-71.32,-102.94],[-70.95,-102.71],[-70.78,-102.73],[-70.74,-102.8],[-71.1,-103.04],[-71.41,-103.53],[-71.78,-103.87],[-72.17,-104.07],[-72.11,-104.03],[-72.32,-104.01],[-72.51,-103.82],[-72.62,-103.49],[-72.51,-103.15],[-72.3,-103.24],[-72.05,-103.18],[-71.89,-103.23],[-71.71,-103.09],[-71.64,-103.14],[-71.5,-103.09]],"holes":[]},{"outer":[[-65.87,-94.5],[-65.83,-94.32],[-65.92,-94.24],[-66.06,-94.26],[-66.03,-94.18],[-66.17,-94.07],[-66.25,-93.74],[-66.12,-93.75],[-66.1,-93.66],[-65.93,-93.58],[-65.9,-93.69],[-65.81,-93.71],[-65.71,-93.62],[-65.63,-93.67],[-65.64,-93.78],[-65.72,-93.7],[-65.98,-93.82],[-65.87,-93.91],[-65.9,-94.03],[-65.79,-93.99],[-65.81,-94.1],[-65.7,-94.16],[-65.68,-94.09],[-65.62,-94.19],[-65.48,-94.09],[-65.45,-93.91],[-65.44,-94.11],[-65.39,-93.95],[-65.29,-94.1],[-65.29,-94.19],[-65.5,-94.15],[-65.58,-94.21],[-65.47,-94.22],[-65.57,-94.29],[-65.42,-94.27],[-65.61,-94.35],[-65.53,-94.41],[-65.58,-94.53],[-65.29,-94.3],[-65.43,-94.6],[-65.33,-94.49],[-65.29,-94.64],[-65.17,-94.49],[-65.12,-94.71],[-65.02,-94.53],[-64.84,-94.79],[-64.8,-94.63],[-64.68,-94.68],[-64.64,-94.57],[-64.51,-94.74],[-64.65,-95.08],[-64.86,-95.25],[-64.82,-94.86],[-64.9,-94.84],[-65.01,-94.96],[-65.12,-94.91],[-65.2,-95.25],[-65.42,-95.06],[-65.37,-94.96],[-65.51,-94.67],[-65.6,-94.72],[-65.54,-94.8],[-65.64,-94.81],[-65.87,-95.08],[-65.92,-94.97],[-65.83,-94.95],[-65.78,-94.81]],"holes":[]},{"outer":[[-61.49,-52.31],[-61.57,-52.09],[-61.33,-52.05],[-61.39,-52],[-61.23,-51.69],[-61.27,-51.56],[-61.14,-51.51],[-61.19,-51.4],[-60.74,-51.16],[-60.43,-51.11],[-60.38,-50.97],[-60.43,-50.9],[-60.3,-50.77],[-60.38,-50.7],[-60.32,-50.63],[-60.37,-50.51],[-60.17,-50.58],[-60.26,-50.68],[-60.18,-50.85],[-60.26,-50.87],[-60.4,-51.07],[-60.47,-51.41],[-60.59,-51.48],[-60.68,-51.39],[-60.79,-51.54],[-60.74,-51.75],[-60.92,-51.98],[-60.79,-52.13],[-61.05,-52.4],[-61.03,-52.54],[-61.08,-52.36],[-61.27,-52.54],[-61.35,-52.4],[-61.5,-52.39]],"holes":[]},{"outer":[[-73.52,-107.19],[-73.39,-107.21],[-73.26,-107.38],[-73.25,-107.74],[-73.54,-107.73],[-73.73,-107.54],[-73.8,-107.56],[-73.81,-107.39],[-73.67,-107.43]],"holes":[]}],"neighbors":["JP-43","JP-45"]},"JP-10":{"center":[28.95,6.09],"area":74.5,"polygons":[{"outer":[[35.57,2.49],[35.55,2.57],[35.46,2.55],[35.44,2.37],[35.23,2.35],[35.19,2.24],[34.83,2.52],[34.25,2.3],[33.61,2.27],[32.61,3.04],[32.5,3.04],[32.24,2.84],[31.72,3.01],[31.72,2.91],[31.49,2.93],[31.3,3.1],[31.18,3.07],[31.17,3.14],[30.72,3.35],[30.38,3.4],[29.74,2.36],[29.75,2.24],[29.67,2.19],[29.73,1.84],[29.54,1.78],[29.53,1.53],[29.17,1.6],[28.98,1.39],[28.72,1.49],[28.72,1.29],[28.59,1.14],[28.46,1.06],[28.31,1.13],[28.13,1.09],[27.81,0.93],[27.63,0.8],[27.46,0.45],[27.1,0.35],[26.93,0.47],[26.74,0.41],[26.64,0.12],[26.33,-0.18],[26.1,-0.1],[26.01,0.14],[25.84,0.14],[25.55,0.32],[25.67,0.6],[25.54,1.09],[25.68,1.19],[25.63,1.41],[25.68,1.44],[25.57,1.61],[25.25,1.63],[25.02,2.02],[25.08,2.15],[25.15,2.14],[25.19,1.99],[25.33,1.94],[25.37,2.02],[25.59,2.06],[25.46,2.36],[25.6,2.45],[25.58,2.56],[25.46,2.58],[25.36,2.75],[25.24,3.34],[25.67,3.52],[25.76,3.64],[25.71,3.79],[25.8,4.43],[25.71,4.91],[25.6,5.01],[25.17,5.09],[24.8,5.01],[24.65,4.83],[24.32,4.98],[24.19,4.96],[24.16,4.81],[23.88,4.86],[23.85,5.04],[23.31,5.21],[23.27,5.87],[23.42,6.49],[23.58,6.68],[23.5,6.89],[23.58,7.17],[23.7,7.2],[23.7,7.33],[23.83,7.37],[23.86,7.6],[24.01,7.73],[24.17,7.69],[24.56,7.86],[24.61,7.99],[24.45,8.11],[24.41,8.29],[24.85,8.48],[25.09,8.41],[25.2,8.57],[25.35,8.48],[25.46,8.64],[26.17,8.86],[26.34,8.87],[26.47,9.17],[26.87,8.96],[27.08,8.94],[27.14,9.1],[27.25,9.18],[27.36,9.14],[27.44,9.27],[27.49,9.53],[27.39,9.81],[27.73,9.74],[27.98,9.91],[28.44,9.99],[28.31,10.21],[28.38,10.6],[28.55,10.74],[28.85,10.65],[28.93,10.7],[28.9,11.05],[28.8,11.17],[28.8,11.75],[29.13,11.75],[29.28,11.86],[29.42,11.8],[29.58,11.85],[29.65,11.98],[30.01,12.24],[30.07,12.7],[30.32,12.57],[30.4,12.31],[30.78,12.02],[30.9,11.54],[31.13,11.47],[31.35,11.53],[31.43,11.36],[31.38,11.29],[31.46,11.15],[31.71,11.29],[31.86,11.17],[31.98,11.22],[32.08,11.11],[32.45,11.13],[32.52,10.96],[32.75,11.02],[32.94,10.93],[32.95,10.84],[32.72,10.68],[32.72,10.54],[32.58,10.53],[32.58,10.3],[32.51,10.23],[33.07,9.92],[32.9,9.66],[32.79,9.65],[32.77,9.42],[32.55,9.28],[32.58,9.01],[32.74,8.96],[32.63,8.56],[32.4,8.31],[32.42,8.14],[32.3,7.89],[32.32,7.53],[32.48,7.51],[32.54,7.38],[32.88,7.34],[32.99,7.22],[33.04,7.31],[33.28,7.21],[33.64,7.28],[33.82,6.98],[33.6,6.64],[33.39,6.61],[33.34,6.4],[33.42,6.38],[33.22,6.11],[33.18,5.94],[33.28,5.88],[33.31,5.66],[33.38,5.7],[33.36,5.59],[33.31,5.49],[33.09,5.5],[33.12,5.4],[32.63,4.61],[32.7,4.41],[33.23,3.99],[33.27,3.9],[33.15,3.9],[33.17,3.76],[33.35,3.51],[33.38,3.56],[33.43,3.46],[33.6,3.45],[33.67,3.35],[33.58,3.32],[33.62,3.26],[33.71,3.25],[33.73,3.32],[33.79,3.26],[34.23,3.42],[34.41,3.31],[34.5,3.35],[34.58,3.2],[35.26,3.25],[35.31,3.17],[35.37,3.19],[35.25,3.06],[35.35,2.83],[35.39,2.89],[35.56,2.77],[35.52,2.65],[35.58,2.68],[35.63,2.56]],"holes":[]}],"neighbors":["JP-07","JP-09","JP-11","JP-15","JP-20"]},"JP-26":{"center":[-5.41,-8.94],"area":53.2,"polygons":[{"outer":[[-2.63,-14.66],[-2.47,-14.36],[-2.84,-13.81],[-2.96,-13.82],[-3.15,-13.21],[-3.41,-13.09],[-3.4,-12.9],[-3.56,-12.78],[-3.89,-12.86],[-3.7,-12.5],[-3.75,-12.35],[-3.96,-12.41],[-4.05,-12.28],[-4.15,-12.35],[-4.09,-12.53],[-4.24,-12.56],[-4.3,-12.78],[-4.23,-12.69],[-4.24,-12.8],[-4.07,-12.76],[-4.07,-12.93],[-4.15,-13],[-4.45,-13.02],[-4.48,-12.9],[-4.69,-12.8],[-4.71,-12.67],[-4.91,-12.71],[-5.04,-12.6],[-4.98,-12.51],[-5.03,-12.42],[-4.94,-12.38],[-5.02,-12.22],[-4.92,-12.13],[-5.43,-11.91],[-5.62,-11.97],[-5.73,-11.86],[-5.79,-11.92],[-6,-11.88],[-6.02,-11.53],[-6.1,-11.46],[-6.05,-11.21],[-5.83,-11.09],[-5.78,-10.93],[-5.94,-10.83],[-5.92,-10.45],[-6.38,-10.37],[-6.4,-10.2],[-6.91,-10.29],[-7.01,-10.19],[-6.87,-10.07],[-6.9,-9.94],[-7.05,-9.87],[-7.45,-9.87],[-7.49,-10.02],[-7.71,-10.07],[-7.89,-9.92],[-7.9,-9.72],[-7.78,-9.68],[-7.8,-9.56],[-8.21,-9.28],[-8.09,-9.12],[-8.18,-8.87],[-8.65,-8.8],[-9.05,-9.15],[-9.16,-8.83],[-9.34,-8.87],[-9.6,-8.77],[-9.59,-8.63],[-9.72,-8.51],[-10.1,-8.43],[-10.47,-8.22],[-10.41,-8.04],[-10.51,-7.92],[-10.45,-7.75],[-10.5,-7.63],[-10.41,-7.44],[-10.45,-7.27],[-10.35,-7.11],[-10.23,-7.04],[-10.1,-7.09],[-9.85,-7.25],[-9.79,-7.37],[-9.52,-7.27],[-9.42,-7.08],[-9.23,-7.11],[-9.2,-6.69],[-9.37,-6.28],[-9.29,-6.09],[-9.4,-6.03],[-9.27,-5.9],[-9.35,-5.54],[-9.42,-5.52],[-9.77,-5.59],[-10.09,-5.84],[-10.42,-5.85],[-10.53,-5.67],[-10.54,-5.46],[-11.13,-4.93],[-10.93,-4.55],[-10.99,-4.1],[-10.88,-4.07],[-10.83,-4.25],[-10.66,-4.24],[-10.8,-4.46],[-10.58,-4.41],[-10.79,-4.65],[-10.58,-4.73],[-10.63,-4.61],[-10.4,-4.4],[-10.49,-4.3],[-10.67,-4.3],[-10.67,-4.22],[-10.45,-4.24],[-10.08,-4.06],[-10.05,-3.9],[-9.85,-3.69],[-9.44,-3.72],[-9.38,-3.58],[-9.11,-3.51],[-9.05,-3.38],[-8.89,-3.3],[-8.88,-3.12],[-8.5,-3.05],[-8.38,-2.91],[-8.29,-3],[-7.93,-2.88],[-7.9,-2.8],[-7.7,-2.83],[-7.53,-2.65],[-7.31,-2.91],[-7.23,-2.89],[-7.27,-2.98],[-7.21,-3.07],[-7.04,-3.09],[-7.05,-3.23],[-6.9,-3.31],[-6.93,-3.54],[-6.73,-3.61],[-6.81,-3.85],[-6.76,-4.04],[-6.91,-4.02],[-6.84,-3.95],[-6.92,-3.89],[-7.11,-4],[-7.27,-4.25],[-7.33,-4.55],[-7.63,-4.83],[-7.88,-5.3],[-7.82,-5.02],[-8.17,-5.17],[-8.13,-5.31],[-8.21,-5.34],[-8.16,-5.37],[-8.05,-5.24],[-7.91,-5.28],[-7.84,-5.52],[-7.75,-5.55],[-7.66,-5.42],[-7.72,-5.28],[-7.52,-5.18],[-7.5,-4.97],[-7.4,-5.02],[-7.24,-4.8],[-7.22,-4.94],[-7.31,-4.96],[-7.27,-5.15],[-7.04,-5.28],[-7.24,-5.37],[-7.27,-5.27],[-7.36,-5.28],[-7.41,-5.4],[-7.36,-5.54],[-7.09,-5.6],[-6.9,-5.81],[-6.69,-5.85],[-6.57,-5.69],[-6.49,-5.81],[-6.48,-6.06],[-6.55,-6.23],[-6.63,-6.25],[-6.58,-6.29],[-6.69,-6.5],[-6.63,-6.59],[-6.49,-6.38],[-6.34,-6.3],[-6.32,-6.22],[-6.4,-6.24],[-6.32,-6.16],[-6.34,-6.07],[-6.21,-6.15],[-6.03,-6.11],[-5.99,-6.18],[-6.1,-6.28],[-5.96,-6.3],[-5.9,-6.21],[-5.9,-6.27],[-5.84,-6.25],[-5.8,-6.05],[-5.91,-5.93],[-5.87,-5.8],[-6.02,-5.97],[-6.37,-5.95],[-6.31,-5.77],[-6.43,-5.7],[-6.44,-5.59],[-6.38,-5.38],[-6.33,-5.49],[-6.03,-5.26],[-5.92,-5.32],[-5.84,-5.2],[-5.8,-5.27],[-5.7,-5.16],[-5.57,-5.2],[-5.49,-4.91],[-5.39,-4.91],[-5.22,-4.75],[-5.21,-4.89],[-5.32,-4.91],[-5.28,-4.98],[-5.36,-5.06],[-5.32,-5.19],[-5.19,-5.15],[-5.11,-5.32],[-4.98,-5.3],[-5.24,-5.42],[-5.34,-5.69],[-5.08,-5.93],[-5.08,-6.13],[-5.26,-6.38],[-4.99,-6.62],[-4.97,-6.73],[-4.87,-6.75],[-4.9,-6.89],[-4.83,-6.96],[-4.75,-6.91],[-4.6,-6.96],[-4.59,-7.44],[-4.09,-7.5],[-4,-7.58],[-3.92,-7.53],[-3.48,-7.6],[-2.9,-7.88],[-2.73,-7.74],[-2.61,-7.79],[-2.52,-7.7],[-2.24,-7.73],[-2.29,-7.87],[-2.13,-7.91],[-2.03,-8.12],[-1.85,-8.2],[-1.65,-8.68],[-1.55,-8.69],[-1.39,-8.53],[-1.35,-8.6],[-1.61,-9.11],[-1.57,-9.29],[-1.66,-9.36],[-1.5,-10.01],[-1.39,-10.16],[-1.6,-10.9],[-1.6,-11.33],[-1.8,-11.46],[-1.68,-11.73],[-1.61,-11.74],[-1.6,-11.85],[-1.75,-11.82],[-1.59,-11.99],[-1.68,-12.11],[-1.46,-12.1],[-1.39,-12.21],[-1.43,-12.35],[-1.18,-12.64],[-1.25,-13.08],[-1.33,-13.16],[-1.29,-13.29],[-0.99,-13.54],[-0.57,-13.28],[-0.52,-13.78],[-0.37,-13.74],[-0.27,-13.85],[-0.29,-13.95],[0.04,-13.87],[0.06,-14.09],[0.16,-14.05],[0.27,-14.14],[0.1,-14.4],[0.22,-14.5],[0.22,-14.61],[0.33,-14.66],[0.28,-14.91],[0.37,-14.92],[0.54,-15.14],[0.42,-15.17],[0.28,-15.52],[0.13,-15.51],[0.09,-15.4],[-0.13,-15.42],[-0.23,-15.11],[-0.4,-15.12],[-0.44,-15.02],[-0.55,-15.15],[-0.72,-15.12],[-0.73,-14.91],[-1,-15.23],[-1.07,-15.5],[-1.2,-15.43],[-1.46,-15.53],[-1.84,-15.43],[-1.95,-15.32],[-2.37,-15.27],[-2.36,-15.17],[-2.59,-14.94]],"holes":[]}],"neighbors":["JP-18","JP-24","JP-25","JP-27","JP-28","JP-29"]},"JP-12":{"center":[40.79,-5.81],"area":59.9,"polygons":[{"outer":[[37.59,-4.35],[37.73,-4.15],[37.74,-3.85],[37.93,-3.79],[38.05,-3.61],[37.84,-3.3],[37.86,-3.07],[37.66,-2.79],[37.8,-2.6],[37.75,-2.01],[37.87,-1.63],[37.79,-1.37],[37.14,-0.33],[37.15,-0.2],[37.03,-0.03],[37.06,0.39],[36.72,0.84],[36.66,1.09],[36.76,1.25],[36.88,1.15],[37.02,0.76],[37.63,0.13],[37.71,-0.13],[37.99,-0.34],[38.22,-0.4],[38.17,-0.59],[38.23,-0.71],[38.78,-1.08],[39.04,-1.09],[39.55,-1.48],[39.73,-1.39],[40.04,-1.53],[40.3,-1.88],[40.83,-1.66],[41.18,-1.75],[41.53,-1.51],[41.93,-1.62],[42.34,-1.22],[42.7,-1.09],[42.96,-1.11],[43.19,-1.02],[43.28,-0.88],[43.71,-1.13],[43.56,-0.86],[43.64,-0.83],[43.8,-0.49],[44.74,-1.25],[44.96,-1.69],[45.47,-1.81],[45.69,-1.96],[45.89,-2.41],[46.06,-2.6],[46.77,-3.12],[47.1,-3.06],[47.3,-3.12],[47.19,-3],[47.39,-3.23],[47.26,-3.15],[47.32,-3.2],[47.26,-3.24],[47.33,-3.22],[47.26,-3.24],[47.24,-3.69],[46.96,-3.65],[47.05,-3.6],[46.85,-3.44],[46.01,-3.69],[45.9,-3.79],[45.99,-3.67],[45.91,-3.73],[45.77,-3.58],[45.23,-3.73],[44.77,-4.02],[43.94,-4.76],[43.45,-5.34],[43.38,-5.61],[43.35,-5.56],[43.18,-5.73],[42.85,-6.4],[42.65,-7.2],[42.66,-7.93],[42.86,-8.33],[42.71,-8.8],[42.73,-8.96],[42.79,-8.93],[42.78,-9.13],[42.66,-9.57],[42.5,-9.83],[42.22,-9.84],[42.07,-10.03],[42.01,-10.33],[41.86,-10.39],[41.87,-10.23],[41.73,-10.19],[41.65,-10.26],[41.68,-10.34],[41.52,-10.43],[41.46,-10.34],[41.23,-10.39],[41.26,-10.46],[41.11,-10.54],[41.09,-10.62],[40.78,-10.68],[40.69,-10.47],[40.61,-10.58],[40.46,-10.52],[40.29,-10.6],[40.15,-10.54],[40,-10.62],[39.86,-10.77],[39.85,-10.91],[39.92,-10.86],[39.8,-10.93],[39.83,-11.08],[39.6,-11.18],[39.65,-11.25],[39.21,-11.38],[38.67,-11.84],[38.45,-12.39],[38.49,-12.69],[38.26,-12.91],[38.27,-12.99],[38.06,-13.11],[37.79,-13.13],[37.74,-13.21],[37.52,-13.12],[37.25,-13.16],[37.13,-13.07],[37.15,-12.87],[37.06,-12.73],[36.43,-12.41],[36.45,-12.26],[36.76,-12.33],[37.07,-12.26],[37.12,-12.1],[37.3,-12.09],[37.37,-12.18],[37.46,-12.01],[37.39,-11.71],[36.99,-11.55],[37.04,-11.48],[37.11,-11.55],[37.19,-11.51],[37.2,-11.39],[37.08,-11.21],[37.3,-10.96],[37.25,-10.81],[37.12,-10.79],[37.12,-10.63],[37.27,-10.43],[37.16,-10.18],[37.05,-10.14],[37.11,-10.02],[37.04,-9.95],[37.12,-9.63],[37.54,-9.36],[37.57,-9.12],[37.34,-8.74],[37.41,-8.61],[37.35,-8.51],[36.73,-8.25],[37.22,-8.14],[37.11,-8.18],[37.05,-8.11],[37.1,-7.99],[37.1,-8.12],[37.3,-8],[37.13,-7.96],[37.1,-7.84],[37.26,-7.69],[37.35,-7.84],[37.42,-7.79],[37.5,-7.89],[37.27,-7.59],[37.34,-7.5],[37.84,-7.7],[37.74,-7.55],[37.93,-7.56],[37.84,-7.5],[38.04,-7.37],[37.99,-7.3],[37.93,-7.34],[37.83,-7.08],[37.85,-6.99],[37.9,-7.03],[37.83,-6.97],[37.86,-6.84],[37.93,-6.85],[37.86,-6.84],[38.04,-6.7],[38.06,-6.75],[38.04,-6.7],[38.34,-6.69],[38.36,-6.53],[38.47,-6.5],[38.49,-6.56],[38.42,-6.62],[38.37,-6.56],[38.4,-6.67],[38.58,-6.62],[38.5,-6.38],[38.66,-6.3],[38.77,-6.56],[38.81,-6.51],[38.72,-6.36],[38.76,-6.31],[38.86,-6.38],[38.8,-6.29],[38.89,-6.26],[38.86,-6.21],[39.06,-6.39],[38.93,-6.16],[39.03,-6.16],[39.05,-6.04],[39.15,-6.1],[39.08,-5.98],[39.15,-5.84],[39.26,-5.89],[39.19,-5.8],[39.31,-5.61],[39.42,-5.64],[39.35,-5.58],[39.43,-5.47],[39.51,-5.5],[39.48,-5.36],[39.77,-5.58],[39.81,-5.54],[39.71,-5.49],[39.69,-5.38],[39.92,-5.4],[39.95,-5.51],[39.96,-5.4],[39.72,-5.23],[40.07,-5.17],[39.92,-5.15],[39.91,-4.93],[39.98,-4.84],[39.88,-4.9],[39.86,-4.77],[39.82,-4.87],[39.7,-4.87],[39.81,-4.75],[39.64,-4.63],[39.59,-4.67],[39.65,-4.84],[38.97,-4.11],[38.71,-4.15],[38.7,-4.08],[38.86,-4.04],[38.7,-4.03],[38.68,-3.94],[38.75,-3.93],[38.69,-3.83],[38.52,-3.8],[38.38,-3.94],[38.32,-3.83],[38.22,-3.92],[38.14,-3.85],[38.08,-3.92],[38.15,-3.88],[38.15,-3.97],[38.32,-3.97],[38.16,-4],[38.04,-4.13],[38.24,-4.31],[37.84,-4.6],[37.79,-4.5],[37.6,-4.49]],"holes":[]}],"neighbors":["JP-08","JP-11","JP-13"]},"JP-08":{"center":[41.91,3.73],"area":71.3,"polygons":[{"outer":[[36.66,1.09],[36.58,0.97],[36.21,1.05],[36.18,1.35],[35.88,1.9],[35.8,2.4],[35.85,2.48],[35.98,2.42],[35.99,2.53],[36.09,2.54],[36.19,2.42],[37.1,2.88],[37.3,3.31],[37.23,3.52],[37.36,3.73],[37.57,3.77],[37.67,3.88],[37.66,3.73],[37.83,3.72],[37.81,3.62],[37.9,3.57],[37.96,3.61],[38,4.04],[38.49,4.21],[38.58,4.54],[38.73,4.41],[38.85,4.42],[38.84,4.52],[39.3,4.51],[39.5,4.67],[39.48,4.85],[39.73,4.82],[39.81,4.73],[39.91,4.78],[39.94,4.93],[40.11,4.98],[40.23,4.97],[40.35,4.78],[40.59,4.77],[40.7,4.86],[40.81,5.05],[40.8,5.45],[41.04,5.83],[41.06,6.03],[41.17,6.03],[41.23,6.18],[41.36,6.21],[41.24,6.41],[41.27,6.66],[41.2,6.75],[41.25,7.33],[41.11,7.49],[41.17,7.81],[41.06,7.95],[41.08,8.04],[40.98,8.09],[40.97,8.25],[41.08,8.4],[41.44,8.43],[41.67,8.55],[41.58,8.81],[41.31,9.12],[41.37,9.21],[41.3,9.4],[41.42,9.49],[41.43,9.81],[41.27,10.23],[41.32,10.48],[41.24,11.06],[41.4,11.2],[41.67,11.2],[41.96,10.9],[42,10.7],[42.38,10.61],[42.49,10.06],[42.86,9.98],[43.02,9.8],[43.09,9.86],[43.34,9.5],[43.48,9.56],[43.57,9.82],[43.82,9.88],[44.06,10.31],[44.58,10.48],[44.47,10.85],[44.32,10.95],[44.34,11.24],[44.52,11.34],[44.6,11.26],[44.59,11.12],[44.81,10.84],[45.01,10.77],[45.19,10.81],[45.58,10.67],[45.77,10.47],[46.02,10.51],[46.2,10.41],[46.21,10.47],[46.27,10.34],[46.33,10.42],[46.47,10.35],[46.46,10.27],[46.54,10.31],[46.66,9.96],[46.36,9.89],[46.11,9.43],[45.79,8.33],[45.79,7.94],[45.57,7.73],[45.53,7.45],[45.17,6.88],[44.93,5.94],[44.84,5.91],[44.86,5.84],[44.77,5.84],[44.88,5.78],[44.78,5.77],[44.77,5.31],[44.72,5.3],[44.92,5.3],[44.92,5.18],[44.74,5.14],[44.89,5.12],[44.75,5.05],[44.75,4.94],[44.81,4.93],[44.75,4.86],[44.84,4.94],[44.78,4.72],[44.92,4.53],[44.86,4.32],[44.6,4.06],[44.54,3.72],[44.45,3.69],[44.46,3.61],[44.51,3.73],[44.38,3.71],[44.3,3.58],[44.26,3.15],[44.38,2.2],[44.72,1.13],[45.34,-0.32],[45.63,-0.45],[45.48,-0.43],[45.66,-0.74],[45.57,-0.85],[45.4,-0.97],[45.17,-0.81],[45.17,-0.88],[45.34,-0.98],[45.38,-1.24],[45.54,-1.41],[45.41,-1.06],[45.73,-0.88],[45.75,-0.54],[45.71,-0.95],[46.06,-1.62],[46.83,-2.86],[46.94,-2.96],[47,-2.91],[47.03,-2.97],[46.95,-2.97],[47.01,-3.04],[47.07,-3.03],[47.05,-2.89],[47.1,-3.06],[46.77,-3.12],[46.06,-2.6],[45.89,-2.41],[45.69,-1.96],[45.47,-1.81],[44.96,-1.69],[44.74,-1.25],[43.8,-0.49],[43.64,-0.83],[43.56,-0.86],[43.71,-1.13],[43.28,-0.88],[43.19,-1.02],[42.96,-1.11],[42.7,-1.09],[42.34,-1.22],[41.93,-1.62],[41.53,-1.51],[41.18,-1.75],[40.83,-1.66],[40.3,-1.88],[40.04,-1.53],[39.73,-1.39],[39.55,-1.48],[39.04,-1.09],[38.78,-1.08],[38.23,-0.71],[38.17,-0.59],[38.22,-0.4],[37.99,-0.34],[37.71,-0.13],[37.63,0.13],[37.02,0.76],[36.88,1.15],[36.76,1.25]],"holes":[]}],"neighbors":["JP-07","JP-09","JP-11","JP-12"]},"JP-14":{"center":[32.41,-6.99],"area":28,"polygons":[{"outer":[[30.4,-3.94],[30.69,-3.98],[30.75,-4.19],[30.86,-4.25],[31.05,-4.16],[31.18,-4.21],[31.26,-4.49],[31.57,-4.78],[31.9,-4.65],[32.07,-4.75],[32.42,-4.74],[33.01,-4.99],[33.17,-5.26],[33.57,-5.66],[33.54,-5.75],[33.62,-5.79],[33.67,-5.98],[33.83,-5.95],[33.76,-5.86],[33.86,-5.67],[33.8,-5.33],[33.67,-5.24],[33.72,-5.08],[33.88,-4.99],[33.81,-5.14],[33.89,-5.26],[34.05,-5.1],[33.65,-4.69],[33.53,-4.75],[33.49,-4.66],[33.62,-4.5],[33.87,-4.75],[33.98,-4.73],[33.93,-4.59],[34.13,-4.49],[34.23,-4.29],[34.59,-4.41],[34.72,-4.54],[35.13,-4.63],[35.58,-4.93],[35.71,-5.24],[35.96,-5.37],[35.94,-5.56],[36.47,-5.47],[36.85,-5.72],[36.8,-5.91],[36.86,-5.92],[36.7,-5.84],[36.66,-5.89],[36.63,-5.81],[36.55,-5.86],[36.57,-5.93],[36.74,-5.98],[36.68,-5.95],[36.72,-5.99],[36.36,-6.18],[36.27,-6.07],[36.33,-6.28],[36.04,-6.43],[35.81,-6.06],[35.85,-6.22],[35.69,-6.37],[35.61,-6.37],[35.67,-6.19],[35.59,-6.21],[35.62,-6.27],[35.5,-6.28],[35.43,-6.18],[35.28,-6.32],[35.35,-6.35],[35.27,-6.43],[35.33,-6.5],[35.26,-6.56],[35.39,-6.51],[35.37,-6.61],[35.42,-6.56],[35.45,-6.66],[35.51,-6.57],[35.59,-6.61],[35.47,-6.68],[35.58,-6.81],[35.68,-6.65],[35.74,-6.7],[35.68,-6.82],[35.78,-6.7],[35.83,-6.73],[35.74,-6.93],[35.68,-6.92],[35.76,-7],[35.63,-7.17],[35.46,-7.04],[35.28,-7.1],[35.23,-7.04],[35.25,-7.14],[35.39,-7.16],[35.2,-7.18],[35.19,-7.3],[35.26,-7.25],[35.32,-7.31],[35.23,-7.39],[35.39,-7.31],[35.47,-7.35],[35.37,-7.45],[35.44,-7.52],[35.51,-7.46],[35.44,-7.6],[35.5,-7.9],[35.32,-7.88],[35.31,-8],[35.18,-8],[35.23,-8.08],[35.16,-8.12],[35.28,-8.14],[35.34,-8.04],[35.55,-8.06],[35.39,-8.3],[35.31,-8.26],[35.36,-8.36],[35.25,-8.4],[35.29,-8.46],[35.36,-8.41],[35.54,-8.6],[35.55,-8.39],[35.67,-8.39],[35.78,-8.54],[35.65,-8.56],[35.83,-8.8],[36.22,-8.81],[36.38,-8.96],[36.25,-9.02],[36.24,-9.11],[36.08,-9.05],[36.21,-9.2],[36.2,-9.32],[36.09,-9.26],[36.05,-9.31],[36.16,-9.46],[35.83,-9.49],[35.5,-9.78],[35.55,-10.07],[35.71,-10.11],[35.75,-10.19],[35.7,-10.33],[35.59,-10.24],[35.56,-10.33],[35.31,-10.29],[35.24,-10.37],[35.18,-10.28],[35.14,-10.34],[35,-10.27],[35.12,-10.23],[35.02,-10.15],[35.14,-10.14],[35.05,-10.04],[35.24,-10.04],[35.11,-10.02],[35.08,-9.8],[35.14,-9.79],[34.94,-9.65],[35.04,-9.47],[35.16,-9.51],[35.22,-9.41],[34.99,-9.32],[34.91,-9.09],[34.72,-8.96],[34.61,-8.59],[34.69,-8.55],[34.67,-8.48],[34.48,-8.47],[34.48,-8.36],[34.38,-8.29],[34.23,-8.38],[33.81,-8.35],[33.71,-8.23],[33.35,-8.17],[32.35,-8.25],[32.24,-8.34],[31.6,-8.47],[31.13,-8.68],[30.56,-9.11],[30.52,-9.22],[30.45,-9.82],[30.54,-9.98],[30.5,-10.17],[30.69,-10.31],[30.4,-10.19],[30.21,-10.3],[29.41,-10.2],[29.33,-9.82],[29.22,-9.8],[29,-9.59],[28.89,-8.83],[29.17,-8.52],[29.31,-8.05],[29.11,-7.39],[29.14,-7.2],[28.85,-7.14],[28.31,-7.19],[28.52,-6.61],[28.72,-6.46],[28.92,-6.44],[29.02,-6.32],[29.39,-6.23],[29.57,-5.88],[29.96,-5.85],[30.19,-5.61],[30.21,-5.4],[30.39,-5.2],[30.3,-4.96],[30.43,-4.6],[30.32,-4.51],[30.36,-4.31],[30.26,-4.15]],"holes":[]},{"outer":[[35.66,-6.48],[35.64,-6.43],[35.85,-6.34],[35.87,-6.44],[35.77,-6.5],[35.99,-6.52],[35.88,-6.61]],"holes":[]},{"outer":[[35.79,-7.07],[35.84,-7.08],[35.77,-7.26],[35.75,-7.15],[35.64,-7.17]],"holes":[]},{"outer":[[35.51,-6.7],[35.67,-6.6],[35.59,-6.78]],"holes":[]}],"neighbors":["JP-13","JP-19","JP-22"]},"JP-34":{"center":[-31.18,-16.48],"area":96.1,"polygons":[{"outer":[[-27.8,-11.11],[-27.74,-11.22],[-27.56,-11.11],[-27.49,-11.19],[-27.08,-11.11],[-26.89,-11.18],[-26.87,-11.07],[-26.7,-11.05],[-26.51,-11.31],[-26.51,-11.4],[-26,-11.93],[-26.02,-12.2],[-26.18,-12.33],[-26.24,-12.53],[-26.12,-12.76],[-26.26,-13.25],[-25.91,-13.73],[-25.86,-13.98],[-25.7,-14.03],[-25.45,-14.3],[-25.54,-14.53],[-25.47,-14.62],[-25.61,-14.93],[-25.53,-15.04],[-25.65,-15.2],[-25.53,-15.33],[-25.49,-15.66],[-25.37,-15.78],[-25.41,-15.84],[-25.21,-15.94],[-25.39,-16.6],[-25.27,-16.86],[-25.03,-16.96],[-24.98,-17.17],[-24.79,-17.32],[-24.71,-17.62],[-24.81,-17.93],[-24.72,-17.92],[-24.69,-18],[-24.79,-18.24],[-24.83,-18.66],[-25.1,-18.49],[-25.1,-18.26],[-24.91,-18.26],[-25.45,-18.22],[-25.16,-18.26],[-25.16,-18.51],[-24.85,-18.76],[-24.94,-18.91],[-25.2,-18.69],[-25.26,-18.73],[-25.17,-18.86],[-25.38,-18.93],[-25.4,-19.42],[-25.56,-19.58],[-25.76,-19.61],[-25.78,-19.46],[-25.99,-19.48],[-26.15,-19.35],[-26.3,-19.4],[-26.39,-19.18],[-26.49,-19.3],[-26.59,-19.26],[-26.6,-19.15],[-26.48,-19.1],[-26.51,-18.89],[-26.45,-18.87],[-26.52,-18.76],[-26.59,-18.78],[-26.58,-18.71],[-26.62,-18.77],[-26.61,-18.69],[-26.63,-18.75],[-26.69,-18.7],[-26.64,-18.9],[-26.77,-18.77],[-26.74,-18.91],[-26.85,-19.06],[-27.09,-19.07],[-27.89,-19.41],[-28.02,-19.41],[-28.04,-19.34],[-28.22,-19.29],[-28.22,-19.21],[-28.23,-19.29],[-28.34,-19.22],[-28.18,-19.45],[-28.28,-19.46],[-28.35,-19.85],[-28.61,-19.88],[-28.74,-20.02],[-28.74,-19.96],[-29.05,-20.05],[-29.19,-19.94],[-29.29,-20.03],[-29.6,-19.92],[-29.88,-20.1],[-29.96,-19.95],[-29.97,-20.06],[-30.21,-20.11],[-30.24,-20.22],[-30.4,-20.26],[-30.35,-20.37],[-30.4,-20.34],[-30.61,-20.5],[-30.62,-20.41],[-30.73,-20.35],[-30.73,-20.2],[-31.09,-20.26],[-31.22,-20.69],[-31.56,-20.61],[-31.46,-20.79],[-31.52,-20.88],[-31.4,-20.85],[-31.32,-20.93],[-31.47,-21.04],[-31.45,-21.12],[-32.02,-21.15],[-32.19,-21.34],[-32.19,-21.48],[-32.43,-21.37],[-32.41,-21.5],[-32.61,-21.58],[-32.84,-21.47],[-32.82,-21.23],[-32.92,-21.38],[-33.04,-21.23],[-33.08,-21.45],[-33.31,-21.63],[-33.61,-21.67],[-33.54,-21.44],[-33.67,-21.33],[-33.61,-21.26],[-33.51,-21.3],[-33.41,-21.14],[-33.59,-21.03],[-33.67,-21.1],[-33.74,-21.05],[-33.69,-20.94],[-33.84,-20.92],[-33.8,-20.61],[-34.03,-20.2],[-33.94,-19.96],[-34.06,-19.94],[-33.95,-19.79],[-33.82,-19.87],[-33.9,-19.77],[-33.74,-19.68],[-33.79,-19.62],[-33.92,-19.73],[-34.15,-19.76],[-34.22,-19.6],[-34.19,-19.72],[-34.44,-19.77],[-34.52,-19.91],[-34.56,-19.77],[-34.96,-19.62],[-35.19,-19.68],[-35.17,-19.77],[-35.29,-19.83],[-35.29,-19.68],[-35.47,-19.71],[-35.55,-19.75],[-35.37,-19.81],[-35.57,-19.83],[-35.54,-19.9],[-35.35,-19.86],[-35.56,-19.95],[-35.64,-19.83],[-35.6,-19.87],[-35.73,-19.93],[-35.74,-20.12],[-36.01,-20.39],[-36.11,-20.6],[-36.21,-20.68],[-36.25,-20.61],[-36.27,-20.73],[-36.6,-20.94],[-36.62,-21.18],[-36.69,-21.21],[-36.51,-21.28],[-36.45,-21.47],[-36.94,-21.55],[-36.84,-21.26],[-37.16,-21.3],[-37.17,-21.2],[-37.31,-21.25],[-37.43,-21.16],[-37.41,-20.92],[-37.54,-20.74],[-37.47,-20.58],[-37.63,-20.44],[-37.6,-20],[-37.79,-20.06],[-37.85,-19.86],[-38.01,-19.71],[-38.16,-19.72],[-38.08,-19.35],[-38.16,-19.31],[-38.11,-19.17],[-38.17,-19.01],[-38.05,-18.68],[-38.17,-18.39],[-38.28,-18.21],[-38.25,-18.09],[-38.48,-17.98],[-38.32,-17.64],[-38.02,-17.55],[-37.73,-17.25],[-37.61,-17],[-37.57,-16.85],[-37.69,-16.78],[-37.7,-16.65],[-37.56,-16.45],[-37.59,-16.3],[-37.26,-15.8],[-37.3,-15.69],[-37.45,-15.7],[-37.57,-15.61],[-37.56,-15.5],[-37.1,-15.16],[-37,-15.2],[-36.87,-15.02],[-36.67,-15.01],[-36.65,-14.76],[-36.48,-14.6],[-36.48,-14.32],[-36.13,-14.41],[-36.11,-14.6],[-35.94,-14.68],[-35.74,-14.38],[-35.59,-14.52],[-35.2,-14.39],[-35.11,-14.46],[-35.13,-14.57],[-34.98,-14.65],[-34.81,-14.43],[-34.71,-14.41],[-34.75,-14.23],[-34.59,-14.15],[-34.4,-14.31],[-34.42,-14.39],[-34.03,-14.38],[-33.92,-14.45],[-33.79,-14.35],[-33.61,-14.46],[-33.45,-14.3],[-33.32,-14.33],[-33.02,-14],[-32.89,-14],[-32.86,-13.88],[-32.5,-13.91],[-32.4,-14.01],[-32.33,-14.01],[-32.23,-13.78],[-32.05,-13.88],[-31.93,-13.77],[-32.03,-13.42],[-32.23,-13.38],[-32.28,-13.27],[-32.39,-13.32],[-32.47,-13.21],[-32.66,-13.22],[-32.68,-13.14],[-32.61,-13.15],[-32.51,-12.96],[-32.27,-12.81],[-32.18,-12.59],[-31.97,-12.54],[-31.84,-12.62],[-31.66,-12.45],[-31.62,-12.52],[-31.55,-12.48],[-31.6,-12.28],[-31.37,-12.19],[-31.4,-12.04],[-31.19,-11.94],[-31.18,-11.81],[-30.98,-11.66],[-30.93,-11.51],[-30.71,-11.44],[-30.79,-11.26],[-30.36,-10.77],[-30.14,-10.74],[-30,-10.97],[-29.61,-11.1],[-29.37,-11],[-29.21,-10.78],[-28.8,-11.18],[-28.62,-11.16],[-28.53,-11.02],[-28.29,-11.06],[-28.19,-10.98],[-27.96,-10.98]],"holes":[]},{"outer":[[-34.51,-22.18],[-34.51,-21.85],[-34.4,-21.85],[-34.57,-21.65],[-34.67,-21.92],[-34.75,-21.62],[-35.1,-21.28],[-35.06,-21.12],[-35.22,-20.9],[-35.17,-20.82],[-35.14,-20.92],[-34.76,-20.9],[-34.57,-21.3],[-34.39,-21.23],[-34.23,-21.5],[-34.17,-21.22],[-34.26,-21.07],[-34.4,-20.92],[-34.46,-21.04],[-34.63,-21],[-34.5,-20.8],[-34.62,-20.57],[-34.2,-20.59],[-34.18,-20.45],[-33.99,-20.79],[-34.07,-21.03],[-34,-21.1],[-34.07,-21.55],[-34.18,-21.7],[-34.24,-21.66],[-34.26,-21.85],[-34.09,-22.08],[-34.08,-22.29],[-34.15,-22.26],[-34.5,-22.41],[-34.5,-22.33],[-34.67,-22.46]],"holes":[]},{"outer":[[-33.6,-22.71],[-33.24,-22.47],[-33.16,-22.52],[-33.18,-22.65],[-33.07,-22.62],[-33.15,-22.73],[-33.3,-22.62],[-33.32,-22.83],[-33.49,-23.05],[-33.54,-22.82],[-33.64,-22.86],[-33.67,-22.75],[-33.85,-22.91],[-33.85,-22.81],[-33.96,-22.76],[-33.99,-22.91],[-34.34,-23.01],[-34.49,-22.87],[-34.49,-22.7],[-34.41,-22.62],[-33.92,-22.37],[-33.91,-22.25],[-34.03,-22.22],[-34.03,-21.99],[-33.95,-21.78],[-33.72,-21.6],[-33.61,-21.6],[-33.65,-21.73],[-33.47,-21.76],[-33.41,-21.92],[-33.53,-21.88],[-33.59,-22.03],[-33.77,-22.11],[-33.66,-22.24],[-33.51,-22.18],[-33.51,-22.31],[-33.42,-22.19],[-33.61,-22.55]],"holes":[]},{"outer":[[-30.19,-20.86],[-30.18,-21.01],[-30.09,-21.04],[-29.84,-20.61],[-29.69,-20.67],[-29.8,-21.02],[-29.97,-21.18],[-29.89,-21.43],[-30.34,-21.54],[-30.52,-21.5],[-30.66,-21.32],[-30.61,-21.19],[-30.7,-21.1],[-30.59,-21.06],[-30.51,-21.12],[-30.52,-21.01],[-30.25,-21.07],[-30.32,-20.98]],"holes":[]},{"outer":[[-27.31,-20.67],[-27.44,-20.49],[-27.62,-20.41],[-27.82,-20.05],[-27.79,-19.85],[-27.68,-19.81],[-27.69,-19.7],[-27.44,-19.7],[-27.33,-19.94],[-27.4,-20.05],[-27.21,-19.94],[-27.15,-20.17],[-27.08,-20.17],[-27.25,-20.4],[-27.08,-20.44],[-27.22,-20.57],[-27.21,-20.69]],"holes":[]},{"outer":[[-35.87,-20.47],[-35.73,-20.46],[-35.6,-20.27],[-35.45,-20.48],[-35.45,-20.61],[-35.89,-21.07],[-36.17,-21.22],[-36.27,-20.92],[-36.14,-20.84],[-36.03,-20.56]],"holes":[]},{"outer":[[-28.44,-20.67],[-28.25,-20.24],[-28.18,-20.24],[-28.22,-20.34],[-28.14,-20.31],[-28.18,-20.36],[-27.87,-20.21],[-27.74,-20.25],[-27.7,-20.55],[-27.98,-20.69],[-28.21,-20.92],[-28.44,-20.87]],"holes":[]},{"outer":[[-27.24,-19.23],[-27.06,-19.09],[-26.82,-19.13],[-26.82,-19.3],[-26.89,-19.27],[-27,-19.44],[-27.07,-19.73],[-27.11,-19.66],[-27.34,-19.7],[-27.43,-19.6],[-27.45,-19.29]],"holes":[]},{"outer":[[-30.55,-21.74],[-30.4,-21.84],[-30.51,-22],[-30.87,-22.19],[-31.04,-22.15],[-31.03,-21.93],[-30.95,-21.83],[-30.62,-21.65]],"holes":[]},{"outer":[[-26.21,-19.89],[-26.32,-19.73],[-26.24,-19.62],[-26.03,-19.53],[-25.97,-19.68],[-25.9,-19.55],[-25.8,-19.55],[-25.85,-19.72]],"holes":[]},{"outer":[[-28.03,-19.69],[-27.93,-19.76],[-27.9,-19.99],[-28.05,-20.19],[-28.18,-19.92],[-28.11,-19.71]],"holes":[]},{"outer":[[-28.48,-20.09],[-28.34,-20.01],[-28.28,-20.24],[-28.37,-20.38],[-28.51,-20.31]],"holes":[]},{"outer":[[-27.62,-19.43],[-27.57,-19.31],[-27.5,-19.32],[-27.45,-19.51],[-27.61,-19.51]],"holes":[]},{"outer":[[-26.63,-19.32],[-26.75,-19.31],[-26.76,-19.2],[-26.64,-19.2],[-26.58,-19.27]],"holes":[]},{"outer":[[-29.12,-20.29],[-29.13,-20.24],[-29.18,-20.23],[-29.23,-20.22],[-29.25,-20.27],[-29.27,-20.32],[-29.22,-20.35],[-29.18,-20.36],[-29.13,-20.34]],"holes":[]}],"neighbors":["JP-31","JP-32","JP-33","JP-35"]},"JP-31":{"center":[-20.87,-7.64],"area":40.6,"polygons":[{"outer":[[-15.82,-4.63],[-15.45,-4.93],[-15.48,-5.15],[-15.44,-5.25],[-15.32,-5.25],[-15.28,-5.5],[-15.41,-5.82],[-15.23,-5.97],[-15.14,-6.69],[-14.76,-6.88],[-14.83,-7.46],[-14.53,-7.61],[-14.43,-7.76],[-14.54,-8.08],[-14.42,-8.31],[-14.47,-8.47],[-14.41,-8.67],[-14.93,-9.07],[-14.92,-9.16],[-15.07,-9.15],[-15.19,-9.25],[-15.51,-9.11],[-15.63,-8.97],[-15.8,-9.05],[-15.84,-9.22],[-16.15,-9.36],[-16.3,-9.58],[-16.71,-9.64],[-16.89,-9.47],[-17.26,-9.71],[-17.54,-9.73],[-17.57,-9.89],[-17.74,-9.96],[-17.93,-9.64],[-17.82,-9.26],[-18.08,-9.14],[-17.95,-8.9],[-18.08,-8.77],[-18.06,-8.65],[-18.29,-8.6],[-18.47,-8.33],[-18.58,-8.31],[-18.73,-8.43],[-18.81,-8.36],[-18.91,-8.42],[-19.34,-8.3],[-19.42,-8.22],[-19.27,-7.99],[-19.27,-7.8],[-19.44,-7.77],[-19.61,-7.88],[-19.71,-7.83],[-19.95,-8.01],[-20.06,-7.98],[-20.14,-8.32],[-20.75,-8.49],[-20.72,-8.73],[-20.84,-8.81],[-20.93,-9.01],[-21.05,-9.01],[-21.18,-8.97],[-21.36,-8.49],[-21.52,-8.46],[-21.89,-8.17],[-22.05,-8.2],[-22.36,-8.07],[-22.54,-8.17],[-22.82,-7.97],[-23.33,-7.86],[-23.52,-8.23],[-23.68,-9.04],[-23.93,-9.16],[-24.11,-9.11],[-24.22,-9.26],[-24.06,-9.47],[-24.02,-9.8],[-24.19,-9.68],[-24.78,-9.94],[-25.03,-9.89],[-25.09,-9.78],[-25.28,-9.83],[-25.31,-9.99],[-25.13,-10.33],[-25.13,-10.55],[-25.21,-10.63],[-25.5,-10.64],[-25.68,-10.79],[-25.84,-10.72],[-25.96,-10.88],[-26.28,-10.78],[-26.3,-11.15],[-26.51,-11.31],[-26.7,-11.05],[-26.87,-11.07],[-26.89,-11.18],[-27.08,-11.11],[-27.49,-11.19],[-27.56,-11.11],[-27.74,-11.22],[-27.8,-11.11],[-27.68,-10.32],[-27.34,-10.12],[-27.23,-9.96],[-27.36,-9.58],[-27.49,-9.49],[-27.64,-9.55],[-27.64,-9.37],[-26.96,-9.01],[-26.76,-9],[-26.67,-8.88],[-26.45,-8.91],[-26.11,-8.79],[-26.22,-8.5],[-26.14,-8.36],[-26.28,-8.15],[-26.23,-8.1],[-26.25,-7.81],[-26.14,-7.61],[-25.97,-7.51],[-26.08,-7.35],[-26.01,-7.08],[-26.13,-6.83],[-26.48,-6.65],[-26.96,-6.24],[-27.2,-5.68],[-27,-5.44],[-26.75,-5.41],[-26.49,-5.37],[-26.75,-5.63],[-26.64,-5.66],[-26.59,-5.76],[-26.68,-5.83],[-26.35,-6.21],[-25.82,-6.47],[-25.22,-6.57],[-25,-6.48],[-24.93,-6.23],[-24.78,-6.06],[-24.54,-6.01],[-24.29,-5.81],[-23.82,-5.74],[-23.65,-5.63],[-23.36,-5.62],[-23.23,-5.73],[-22.63,-5.92],[-21.56,-5.99],[-20.14,-5.88],[-20,-5.78],[-19.82,-5.77],[-19.81,-5.69],[-19.42,-5.7],[-19.34,-5.55],[-19.24,-5.74],[-19.09,-5.78],[-17.93,-5.63],[-17.63,-5.51],[-17.68,-5.54],[-17.51,-5.61],[-17.6,-5.48],[-17.38,-5.5],[-16.83,-5.31],[-16.72,-5.13],[-16.6,-5.11],[-16.57,-4.93],[-16.34,-4.84],[-16.38,-4.88],[-16.3,-4.91],[-16.16,-4.89],[-16.12,-4.7],[-16.03,-4.79],[-15.88,-4.78]],"holes":[]}],"neighbors":["JP-28","JP-32","JP-33","JP-34"]},"JP-32":{"center":[-33.73,-11.81],"area":76.8,"polygons":[{"outer":[[-27.8,-11.11],[-27.96,-10.98],[-28.19,-10.98],[-28.29,-11.06],[-28.53,-11.02],[-28.62,-11.16],[-28.8,-11.18],[-29.21,-10.78],[-29.37,-11],[-29.61,-11.1],[-30,-10.97],[-30.14,-10.74],[-30.36,-10.77],[-30.79,-11.26],[-30.71,-11.44],[-30.93,-11.51],[-30.98,-11.66],[-31.18,-11.81],[-31.19,-11.94],[-31.4,-12.04],[-31.37,-12.19],[-31.6,-12.28],[-31.55,-12.48],[-31.62,-12.52],[-31.66,-12.45],[-31.84,-12.62],[-31.97,-12.54],[-32.18,-12.59],[-32.27,-12.81],[-32.51,-12.96],[-32.61,-13.15],[-32.68,-13.14],[-32.66,-13.22],[-32.47,-13.21],[-32.39,-13.32],[-32.28,-13.27],[-32.23,-13.38],[-32.03,-13.42],[-31.93,-13.77],[-32.05,-13.88],[-32.23,-13.78],[-32.33,-14.01],[-32.4,-14.01],[-32.5,-13.91],[-32.86,-13.88],[-32.89,-14],[-33.02,-14],[-33.32,-14.33],[-33.45,-14.3],[-33.61,-14.46],[-33.79,-14.35],[-33.92,-14.45],[-34.03,-14.38],[-34.42,-14.39],[-34.4,-14.31],[-34.59,-14.15],[-34.75,-14.23],[-34.71,-14.41],[-34.81,-14.43],[-34.98,-14.65],[-35.13,-14.57],[-35.11,-14.46],[-35.2,-14.39],[-35.59,-14.52],[-35.74,-14.38],[-35.94,-14.68],[-36.11,-14.6],[-36.13,-14.41],[-36.48,-14.32],[-36.48,-14.6],[-36.65,-14.76],[-36.67,-15.01],[-36.87,-15.02],[-37,-15.2],[-37.1,-15.16],[-37.56,-15.5],[-37.57,-15.61],[-37.45,-15.7],[-37.3,-15.69],[-37.26,-15.8],[-37.59,-16.3],[-37.56,-16.45],[-37.7,-16.65],[-37.69,-16.78],[-37.57,-16.85],[-37.61,-17],[-37.73,-17.25],[-38.02,-17.55],[-38.32,-17.64],[-38.48,-17.98],[-38.25,-18.09],[-38.28,-18.21],[-38.17,-18.39],[-38.45,-18.37],[-38.59,-18.45],[-38.68,-18.57],[-38.68,-18.75],[-38.86,-18.87],[-38.93,-19.04],[-38.7,-19.41],[-38.7,-19.54],[-39.08,-19.9],[-39.23,-20.32],[-39.36,-20.12],[-39.62,-19.94],[-39.81,-20.18],[-39.92,-20.07],[-39.99,-20.3],[-40.19,-20.34],[-40.44,-20.27],[-40.47,-20.37],[-40.58,-20.37],[-40.8,-20.19],[-40.81,-20.08],[-41,-20],[-40.99,-19.76],[-41.11,-19.63],[-41.13,-19.43],[-40.92,-19.2],[-40.83,-18.77],[-41.15,-18.8],[-41.21,-18.72],[-41.38,-18.86],[-41.77,-18.78],[-41.75,-18.28],[-41.92,-18.25],[-41.92,-18.08],[-42.06,-17.95],[-41.68,-17.6],[-41.74,-17.55],[-41.72,-17.22],[-41.62,-17.25],[-41.48,-17.08],[-41.55,-17],[-41.57,-16.64],[-41.8,-16.55],[-41.74,-16.21],[-41.9,-15.97],[-41.84,-15.83],[-41.7,-15.93],[-41.29,-15.89],[-40.7,-15.71],[-40.29,-15.46],[-40.05,-15.09],[-40.15,-14.93],[-39.9,-14.91],[-39.83,-14.69],[-39.67,-14.72],[-39.51,-14.47],[-39.58,-14.54],[-39.55,-14.63],[-39.35,-14.49],[-39.27,-14.2],[-38.94,-14.07],[-38.89,-13.9],[-38.76,-13.83],[-38.68,-13.69],[-38.75,-13.58],[-38.62,-13.53],[-38.64,-13.63],[-38.47,-13.41],[-38.38,-13.47],[-38.43,-13.52],[-38.28,-13.52],[-38.29,-13.28],[-38.27,-13.33],[-38.21,-13.25],[-38.15,-13.29],[-38.22,-13.14],[-38.08,-13.14],[-38.03,-13.06],[-38.11,-13.1],[-38.12,-12.98],[-38.01,-12.83],[-37.81,-12.79],[-37.74,-12.56],[-37.41,-12.42],[-37.36,-12.27],[-37.05,-12.11],[-36.56,-11.56],[-36.59,-11.63],[-36.36,-11.5],[-36.19,-11.52],[-35.83,-11.32],[-35.75,-11.12],[-35.66,-11.09],[-35.69,-10.94],[-35.61,-10.83],[-35.48,-10.9],[-35.53,-10.77],[-35.42,-10.68],[-35.39,-10.73],[-35.29,-10.54],[-35.24,-10.57],[-35.05,-10.42],[-35.04,-10.32],[-35.13,-10.24],[-35.04,-10.25],[-35.01,-10.13],[-34.91,-10.09],[-34.89,-9.91],[-34.74,-9.8],[-34.78,-9.71],[-34.47,-9.62],[-34.3,-9.39],[-34.12,-9.33],[-34.11,-9.24],[-33.98,-9.27],[-33.91,-9.16],[-33.72,-9.1],[-33.6,-8.91],[-32.72,-8.53],[-32.41,-8.06],[-32.28,-7.41],[-32.32,-7.18],[-32.57,-7.01],[-32.79,-6.98],[-32.73,-6.78],[-32.6,-6.82],[-32.55,-6.77],[-32.6,-6.7],[-32.52,-6.75],[-32.38,-6.66],[-32.37,-6.73],[-32.28,-6.63],[-32.17,-6.71],[-32.18,-6.58],[-31.94,-6.71],[-31.58,-6.58],[-31.52,-6.63],[-31.47,-6.52],[-31.78,-6.35],[-31.06,-6.2],[-30.94,-6.03],[-30.44,-5.84],[-30.01,-5.86],[-29.9,-5.76],[-29.41,-5.81],[-29.36,-5.72],[-29.45,-5.7],[-29.43,-5.48],[-29.32,-5.51],[-29.34,-5.45],[-29.23,-5.48],[-29.22,-5.43],[-29.14,-5.52],[-28.85,-5.54],[-28.85,-5.33],[-28.73,-5.28],[-28.66,-5.35],[-28.67,-5.28],[-28.54,-5.22],[-28.54,-5.14],[-28.66,-5.06],[-28.55,-5.01],[-28.48,-5.09],[-28.46,-4.99],[-28.18,-5.05],[-28.25,-4.96],[-28.17,-4.94],[-28.22,-4.82],[-28.31,-4.79],[-28.25,-4.75],[-28.04,-4.83],[-27.91,-5.09],[-27.76,-5.03],[-27.86,-5.07],[-27.75,-5.27],[-27.6,-5.27],[-27.56,-5.14],[-27.51,-5.24],[-27.38,-5.17],[-27.26,-5.25],[-27.31,-5.13],[-27.26,-5.04],[-27.22,-5.19],[-27.02,-5.16],[-27.02,-5.02],[-26.84,-5.05],[-26.94,-5.15],[-26.68,-5.09],[-26.64,-5.16],[-26.5,-5.05],[-26.4,-5.14],[-26.4,-5.07],[-26.27,-5.06],[-26.23,-5.15],[-26.14,-5.09],[-25.95,-5.19],[-26.01,-5.24],[-26.75,-5.41],[-27,-5.44],[-27.2,-5.68],[-26.96,-6.24],[-26.48,-6.65],[-26.13,-6.83],[-26.01,-7.08],[-26.08,-7.35],[-25.97,-7.51],[-26.14,-7.61],[-26.25,-7.81],[-26.23,-8.1],[-26.28,-8.15],[-26.14,-8.36],[-26.22,-8.5],[-26.11,-8.79],[-26.45,-8.91],[-26.67,-8.88],[-26.76,-9],[-26.96,-9.01],[-27.64,-9.37],[-27.64,-9.55],[-27.49,-9.49],[-27.36,-9.58],[-27.23,-9.96],[-27.34,-10.12],[-27.68,-10.32]],"holes":[]},{"outer":[[-26.77,2.01],[-26.89,2.04],[-26.78,2.1],[-26.82,2.16],[-26.75,2.28],[-26.95,2.26],[-27.1,2.37],[-27.1,2.52],[-27.36,2.55],[-27.25,2.94],[-27.4,3.01],[-27.3,3.3],[-27.38,3.46],[-27.14,3.36],[-27.19,3.45],[-27.03,3.48],[-27.27,3.49],[-27.22,3.62],[-27.08,3.61],[-27.11,3.7],[-26.87,3.82],[-26.94,3.94],[-26.72,4.01],[-26.57,3.93],[-26.41,4.09],[-26.42,4.19],[-26.24,3.93],[-26.12,3.94],[-26.13,3.83],[-26.01,3.93],[-25.97,3.71],[-25.79,3.73],[-25.85,3.68],[-25.78,3.57],[-25.59,3.57],[-25.67,3.5],[-25.59,3.48],[-25.6,3.35],[-25.52,3.38],[-25.44,3.31],[-25.48,3.24],[-25.38,3.22],[-25.51,3.01],[-25.46,2.77],[-25.53,2.47],[-25.83,2.35],[-25.71,2.55],[-25.77,2.57],[-25.77,2.7],[-25.85,2.65],[-25.86,2.41],[-26.05,2.46],[-26.15,2.39],[-26.11,2.32],[-26.12,2.39],[-25.87,2.37],[-25.81,2.04],[-25.97,2.01],[-26.3,2.16],[-26.33,2.05],[-26.41,2.26],[-26.43,2.03],[-26.6,1.96],[-26.56,2.06],[-26.62,2.07],[-26.72,1.92],[-26.67,2.06],[-26.74,2.13]],"holes":[]},{"outer":[[-29.33,0.62],[-29.65,0.8],[-29.57,0.92],[-29.65,0.96],[-29.43,1.11],[-29.5,1.16],[-29.34,1.38],[-29.26,1.4],[-29.27,1.29],[-29.18,1.37],[-29.06,1.3],[-28.98,1.65],[-28.7,1.62],[-28.7,1.53],[-28.59,1.59],[-28.59,1.52],[-28.45,1.71],[-28.22,1.67],[-28.28,1.51],[-28.44,1.36],[-28.72,1.32],[-28.57,1],[-28.68,0.73],[-28.9,0.76],[-29.05,0.89],[-29.07,1.09],[-29,1.17],[-29.07,1.27],[-29.08,1.12],[-29.22,1.11],[-29.2,1],[-29.26,1.12],[-29.35,1.01],[-29.14,0.46]],"holes":[]}],"neighbors":["JP-31","JP-34","JP-35"]},"JP-15":{"center":[28.69,17.81],"area":149.5,"polygons":[{"outer":[[35.73,22.16],[36.06,22.24],[36.32,21.81],[36.13,21.71],[35.51,21.06],[35.43,20.75],[35.18,20.52],[35.21,20.26],[35.04,20.21],[34.91,19.99],[34.46,19.79],[34.52,19.69],[34.43,19.55],[34.45,19.32],[34.61,19.17],[34.68,18.84],[34.62,18.55],[34.74,18.36],[34.86,18.34],[34.8,18.16],[34.61,18.02],[34.21,18.17],[34.11,18.1],[33.84,18.12],[33.75,18.03],[33.56,18.21],[33.29,18.18],[33.12,18.06],[33.07,17.59],[32.98,17.52],[32.64,17.64],[32.48,17.52],[32.08,17.51],[31.88,17.4],[31.63,17.36],[31.57,17.43],[31.41,17.34],[31.3,17.39],[31.14,17.15],[31.15,17],[31.04,16.93],[31.18,16.71],[31.37,16.65],[31.44,16.47],[31.39,16.12],[31.24,16.01],[31.3,15.84],[31.19,15.43],[30.82,15.08],[30.72,14.85],[31.03,14.33],[31.15,14.35],[31.27,14.51],[31.5,14.18],[31.49,14.04],[31.59,13.98],[31.41,13.33],[31.65,12.57],[31.49,12.18],[31.61,11.86],[31.52,11.77],[31.55,11.47],[31.47,11.3],[31.38,11.29],[31.43,11.36],[31.35,11.53],[31.13,11.47],[30.9,11.54],[30.78,12.02],[30.4,12.31],[30.32,12.57],[30.07,12.7],[30.01,12.24],[29.65,11.98],[29.58,11.85],[29.42,11.8],[29.28,11.86],[29.13,11.75],[28.8,11.75],[28.8,11.17],[28.9,11.05],[28.93,10.7],[28.85,10.65],[28.55,10.74],[28.38,10.6],[28.31,10.21],[28.44,9.99],[27.98,9.91],[27.73,9.74],[27.39,9.81],[27.49,9.53],[27.44,9.27],[27.36,9.14],[27.25,9.18],[27.14,9.1],[27.08,8.94],[26.87,8.96],[26.47,9.17],[26.34,8.87],[26.17,8.86],[26.1,9.19],[25.95,9.25],[25.91,9.35],[26.08,9.48],[26.17,9.7],[26.01,9.85],[26.12,9.99],[26.15,10.26],[26.03,10.39],[25.8,10.42],[25.59,10.6],[25.49,10.59],[25.41,10.7],[25.45,10.85],[25.21,10.88],[25.13,10.97],[25.16,11.1],[25.08,11.14],[25.11,11.86],[24.91,12.26],[24.62,12.25],[24.5,12.36],[24.18,12.24],[23.83,12.24],[23.6,12.07],[23.25,11.97],[22.75,11.05],[22.5,11.1],[22.29,10.93],[22.23,10.76],[22.32,10.64],[22.22,10.43],[22.29,10.27],[22.21,10.15],[22.06,10.11],[22.05,10.27],[21.89,10.44],[21.7,10.36],[21.49,10.45],[21.39,10.29],[21.06,10.14],[20.51,10.19],[20.21,9.96],[20.1,9.66],[19.94,9.6],[19.92,9.69],[19.74,9.71],[19.7,9.81],[19.45,9.92],[19.61,10.11],[19.55,10.33],[19.73,10.57],[19.72,10.7],[19.57,10.72],[19.55,10.85],[19.12,10.93],[19.01,10.83],[18.92,10.95],[18.65,11.04],[18.38,10.92],[18.13,10.99],[18.08,10.89],[18.17,10.81],[18.07,10.69],[18.22,10.39],[18.04,10.23],[17.67,9.58],[17.11,9.19],[16.98,9.36],[16.98,9.71],[16.8,9.92],[16.84,10.43],[16.64,10.7],[16.7,11.12],[16.61,11.33],[16.18,11.4],[15.87,11.76],[17.6,12.36],[17.92,12.6],[17.82,12.49],[17.86,12.45],[17.92,12.55],[18.58,12.74],[19.4,13.37],[19.41,13.31],[19.47,13.38],[19.62,13.37],[19.88,13.53],[19.91,13.65],[20.35,14.08],[20.88,13.94],[21.68,14.1],[21.91,14.5],[21.81,14.24],[21.89,14.21],[21.86,14.29],[21.9,14.25],[21.99,14.37],[21.98,14.31],[22.1,14.38],[22.64,14.84],[23.65,15.9],[23.75,15.89],[24.16,16.23],[24.69,16.42],[25.11,17.03],[25.1,17.3],[25.16,17.1],[25.22,17.28],[25.15,17.27],[25.3,17.42],[25.41,17.81],[25.53,17.84],[26.03,18.52],[26.33,18.69],[26.68,19.27],[26.86,19.73],[26.79,19.78],[26.88,19.81],[26.95,20.01],[27.19,21.08],[27.37,21.53],[27.6,21.81],[27.95,22.15],[29.17,22.91],[29.17,22.98],[29.63,23.32],[29.83,23.35],[29.8,23.44],[30.41,23.54],[31.09,23.79],[31.35,24.19],[31.21,23.92],[31.34,23.71],[31.28,23.64],[31.38,23.58],[31.39,23.66],[31.51,23.66],[31.36,23.77],[31.31,24.01],[31.53,24.06],[31.47,24.12],[31.56,24.09],[31.82,24.28],[32.71,25.2],[33.29,26.16],[33.24,26.23],[33.32,26.28],[33.21,26.23],[33.5,26.86],[33.4,26.95],[33.49,27.32],[33.56,28.77],[33.81,29.19],[33.81,29.35],[33.95,29.48],[34.15,30.06],[34.45,30.48],[34.44,30.64],[34.95,30.27],[35.16,30.31],[35.46,30.08],[35.85,30.08],[36.13,29.95],[36.16,29.82],[36.03,29.72],[36.12,29.41],[36.09,29.06],[35.95,28.8],[36.02,28.64],[36.14,28.73],[36.23,28.46],[36.61,28.23],[36.8,28.19],[37.05,28.27],[37.16,28.14],[37.37,28.11],[37.66,27.64],[37.85,27.52],[37.86,27.31],[37.63,27.14],[37.45,26.76],[37,26.54],[36.76,26.31],[36.54,26.39],[36.45,26.32],[36.13,26.47],[35.91,26.44],[35.88,26.23],[35.75,26.06],[35.86,25.39],[35.75,25.3],[35.64,24.92],[35.84,24.9],[35.79,24.78],[35.85,24.68],[35.73,24.52],[35.48,24.42],[35.48,23.96],[35.37,23.94],[35.33,23.83],[35.37,23.36],[35.19,23.02],[35.32,22.56],[35.5,22.46],[35.5,22.36]],"holes":[]},{"outer":[[22.72,26.39],[23.18,26.79],[23.32,27.06],[23.38,26.98],[23.64,27.12],[23.73,27.33],[23.7,27.47],[23.92,27.77],[23.86,27.86],[24.01,27.87],[24.13,27.98],[24.42,27.98],[24.48,27.89],[24.39,27.78],[24.37,27.19],[24.2,26.44],[23.78,25.75],[23.64,25.38],[23.63,25.06],[23.73,24.9],[24.09,24.74],[24.88,25.06],[24.99,24.75],[24.3,23.34],[24.27,23.04],[24.13,23],[23.98,22.76],[23.57,22.56],[22.91,21.97],[22.76,21.9],[22.4,21.92],[22.46,21.87],[22.38,21.92],[22.14,21.79],[22.19,21.73],[22.07,21.79],[21.98,21.67],[21.79,21.63],[21.51,21.72],[21.53,21.8],[21.44,21.8],[21.41,21.94],[21.52,22.05],[21.81,22.06],[22.03,22.17],[22.23,22.63],[22.23,22.77],[22.12,22.89],[22.18,23.03],[22.4,23.29],[22.61,23.4],[22.75,23.64],[22.56,23.94],[22.31,24.09],[22.08,24.03],[21.94,23.76],[21.93,23.71],[22,23.72],[21.84,23.58],[21.62,23.76],[21.7,23.8],[21.69,24.05],[21.56,24.17],[21.56,24.26],[21.73,24.33],[21.68,24.74],[21.82,24.92],[21.74,24.97],[21.77,25.05],[21.83,25.15],[21.95,25.17],[22.06,25.4],[22.02,25.45],[22.23,25.61],[22.57,26.38]],"holes":[]}],"neighbors":["JP-06","JP-07","JP-10","JP-16","JP-20"]},"JP-20":{"center":[19.83,1.64],"area":158.1,"polygons":[{"outer":[[15.16,-8.53],[15.12,-8.28],[15.57,-8],[15.52,-7.45],[15.31,-7.31],[15.29,-7.2],[15.71,-7.3],[15.87,-7.19],[15.84,-7.07],[15.74,-7.05],[15.68,-6.83],[15.47,-6.64],[15.71,-6.39],[15.84,-6.36],[15.77,-6.07],[15.84,-5.88],[15.61,-5.6],[15.28,-5.46],[15.18,-5.18],[15.25,-4.99],[14.93,-4.99],[14.7,-4.7],[14.82,-4.39],[14.94,-4.34],[15,-4.19],[14.91,-4.01],[14.53,-3.74],[14.54,-3.62],[14.42,-3.53],[14.42,-3.3],[14.24,-3.11],[14.17,-2.86],[13.98,-2.9],[13.92,-2.75],[13.53,-2.67],[13.51,-2.42],[12.99,-2.42],[12.86,-2.26],[12.94,-1.9],[13.21,-1.85],[13.25,-1.45],[13.4,-1.29],[13.93,-1.13],[14.16,-1.33],[14.33,-1.27],[14.6,-0.72],[14.8,-0.69],[14.97,-0.4],[14.98,-0.21],[15.3,-0.05],[15.48,0.16],[15.51,0.51],[15.67,0.72],[15.67,0.92],[15.5,0.91],[15.32,1.02],[15.09,1.27],[15.05,1.36],[15.15,1.56],[15.09,1.68],[15.48,2.06],[15.49,2.29],[15.33,2.37],[15.27,2.62],[15.37,2.64],[15.68,3.18],[16,3.47],[16.05,3.66],[15.97,4.1],[15.88,4.11],[15.7,4.38],[15.41,4.46],[15.41,4.68],[15.59,4.83],[15.61,5.03],[15.89,5.14],[15.92,5.35],[16.07,5.51],[16.04,5.86],[16.18,5.93],[16.2,6.11],[16.28,6.17],[16.45,6.13],[16.56,6.21],[16.61,6.43],[16.35,6.45],[16.38,6.74],[16.74,7.04],[17,7.06],[16.93,7.41],[17.03,7.67],[17.02,7.89],[17.1,7.99],[16.99,8.46],[17.08,8.89],[17.01,9.01],[17.11,9.19],[17.67,9.58],[18.04,10.23],[18.22,10.39],[18.07,10.69],[18.17,10.81],[18.08,10.89],[18.13,10.99],[18.38,10.92],[18.65,11.04],[18.92,10.95],[19.01,10.83],[19.12,10.93],[19.55,10.85],[19.57,10.72],[19.72,10.7],[19.73,10.57],[19.55,10.33],[19.61,10.11],[19.45,9.92],[19.7,9.81],[19.74,9.71],[19.92,9.69],[19.94,9.6],[20.1,9.66],[20.21,9.96],[20.51,10.19],[21.06,10.14],[21.39,10.29],[21.49,10.45],[21.7,10.36],[21.89,10.44],[22.05,10.27],[22.06,10.11],[22.21,10.15],[22.29,10.27],[22.22,10.43],[22.32,10.64],[22.23,10.76],[22.29,10.93],[22.5,11.1],[22.75,11.05],[23.25,11.97],[23.6,12.07],[23.83,12.24],[24.18,12.24],[24.5,12.36],[24.62,12.25],[24.91,12.26],[25.11,11.86],[25.08,11.14],[25.16,11.1],[25.13,10.97],[25.21,10.88],[25.45,10.85],[25.41,10.7],[25.49,10.59],[25.59,10.6],[25.8,10.42],[26.03,10.39],[26.15,10.26],[26.12,9.99],[26.01,9.85],[26.17,9.7],[26.08,9.48],[25.91,9.35],[25.95,9.25],[26.1,9.19],[26.17,8.86],[25.46,8.64],[25.35,8.48],[25.2,8.57],[25.09,8.41],[24.85,8.48],[24.41,8.29],[24.45,8.11],[24.61,7.99],[24.56,7.86],[24.17,7.69],[24.01,7.73],[23.86,7.6],[23.83,7.37],[23.7,7.33],[23.7,7.2],[23.58,7.17],[23.5,6.89],[23.58,6.68],[23.42,6.49],[23.27,5.87],[23.31,5.21],[23.85,5.04],[23.88,4.86],[24.16,4.81],[24.19,4.96],[24.32,4.98],[24.65,4.83],[24.8,5.01],[25.17,5.09],[25.6,5.01],[25.71,4.91],[25.8,4.43],[25.71,3.79],[25.76,3.64],[25.67,3.52],[25.24,3.34],[25.36,2.75],[25.46,2.58],[25.58,2.56],[25.6,2.45],[25.46,2.36],[25.59,2.06],[25.37,2.02],[25.33,1.94],[25.19,1.99],[25.15,2.14],[25.08,2.15],[25.02,2.02],[25.25,1.63],[25.57,1.61],[25.68,1.44],[25.63,1.41],[25.68,1.19],[25.54,1.09],[25.67,0.6],[25.55,0.32],[25.84,0.14],[26.01,0.14],[26.1,-0.1],[26.33,-0.18],[26.35,-0.41],[26.59,-0.73],[26.49,-1.09],[26.29,-1.08],[26.08,-1.27],[25.98,-1.56],[25.8,-1.49],[25.57,-1.56],[25.35,-1.52],[25.29,-1.27],[25.36,-1.09],[25.15,-0.96],[25.01,-1.06],[24.81,-0.97],[24.55,-1.03],[24.37,-0.93],[24.22,-1.06],[24.17,-1.24],[24,-1.25],[23.88,-1.16],[23.83,-1.2],[23.73,-0.99],[23.83,-0.74],[23.73,-0.6],[23.01,-0.34],[22.91,-0.59],[22.77,-0.7],[22.59,-1.16],[22.17,-1.69],[21.86,-1.38],[21.73,-1.41],[21.4,-2.06],[21.41,-2.21],[21.22,-2.45],[21.27,-2.59],[21.42,-2.61],[21.72,-2.9],[21.16,-3.43],[21.3,-3.64],[21.29,-3.93],[21.54,-4.27],[21.39,-4.41],[21.42,-4.7],[21.26,-5.08],[21.21,-5.12],[20.99,-5.02],[20.79,-5.34],[20.91,-5.36],[20.96,-5.46],[20.76,-5.73],[20.84,-5.78],[20.77,-5.99],[21.01,-6.08],[20.94,-6.48],[20.58,-6.56],[20.58,-6.84],[20.77,-6.93],[20.72,-7.11],[20.9,-7.23],[20.79,-7.56],[20.56,-7.61],[20.36,-7.75],[20.35,-7.92],[20.01,-7.83],[19.67,-8.16],[19.61,-8.38],[19.34,-8.38],[19.1,-8.61],[18.73,-8.69],[18.62,-8.95],[18.4,-8.9],[18.29,-9],[18.3,-9.17],[18.19,-9.37],[17.93,-9.34],[17.84,-9.45],[17.7,-9.41],[17.43,-9.55],[17.22,-9.56],[17.08,-9.33],[16.73,-9.34],[16.71,-9.23],[16.32,-9.18],[16.06,-9.28],[15.97,-9.49],[15.68,-9.47],[15.33,-9.62],[15.33,-9.37],[15.01,-8.98],[15.12,-8.82],[15.1,-8.71],[15.25,-8.61]],"holes":[]}],"neighbors":["JP-10","JP-11","JP-15","JP-16","JP-19","JP-21","JP-22","JP-23"]},"JP-23":{"center":[11.77,-11.54],"area":59.3,"polygons":[{"outer":[[6.53,-10.38],[6.53,-9.73],[6.63,-9.57],[6.58,-9.09],[7.05,-8.45],[7.4,-7.67],[7.5,-7.57],[7.71,-7.58],[7.77,-7.67],[8.1,-7.73],[8.4,-7.53],[8.95,-7.45],[9.33,-7.21],[9.4,-6.94],[9.64,-6.91],[9.5,-7.16],[9.6,-7.19],[9.73,-7.42],[9.85,-7.42],[10.16,-7.61],[10.17,-7.96],[10.37,-7.97],[10.42,-8.08],[10.33,-8.18],[10.36,-8.29],[10.5,-8.34],[10.5,-8.49],[10.64,-8.51],[10.7,-8.38],[10.99,-8.48],[11.12,-8.64],[11.31,-8.6],[11.52,-8.96],[11.72,-8.96],[11.77,-8.88],[11.88,-8.93],[12.21,-8.73],[12.26,-8.58],[12.38,-8.51],[12.7,-8.51],[13.05,-8.72],[13.05,-8.91],[13.43,-8.88],[13.47,-9.11],[13.6,-9.1],[13.67,-9.18],[13.76,-9.12],[13.88,-9.33],[14.76,-8.72],[14.75,-8.6],[14.99,-8.63],[15.16,-8.6],[15.16,-8.53],[15.25,-8.61],[15.1,-8.71],[15.12,-8.82],[15.01,-8.98],[15.33,-9.37],[15.33,-9.62],[15.68,-9.47],[15.97,-9.49],[16.06,-9.28],[16.32,-9.18],[16.71,-9.23],[16.73,-9.34],[17.08,-9.33],[17.22,-9.56],[17.43,-9.55],[17.7,-9.41],[17.84,-9.45],[17.74,-9.46],[17.78,-9.54],[17.69,-9.56],[17.63,-9.74],[17.51,-9.8],[17.72,-9.98],[17.68,-10.1],[17.76,-10.17],[17.69,-10.22],[17.62,-10.17],[17.53,-10.43],[17.41,-10.38],[17.49,-10.73],[17.4,-10.86],[17.26,-10.8],[17.24,-11.07],[16.67,-11.58],[16.51,-11.96],[16.58,-12.07],[16.5,-12.19],[16.57,-12.34],[16.45,-12.36],[16.27,-12.65],[16.1,-12.68],[15.93,-13.28],[15.69,-13.5],[15.51,-13.53],[15.41,-13.8],[15.06,-13.78],[14.97,-13.9],[14.59,-14],[14.57,-14.13],[14.44,-14.26],[14.49,-14.56],[14.34,-14.7],[14.31,-15],[14.48,-15.57],[14.42,-15.91],[12.75,-16.31],[11.55,-16.78],[11.52,-16.7],[11.08,-16.92],[10.62,-16.9],[9.88,-17.06],[10.28,-16.17],[10.4,-16.06],[10.59,-16.12],[10.53,-16.23],[10.74,-16.29],[10.7,-16.39],[10.87,-16.39],[11.09,-16.27],[10.97,-16.15],[11.14,-16.18],[10.97,-16.13],[11.28,-16.14],[11.71,-15.86],[11.89,-15.89],[11.97,-15.74],[12.07,-15.73],[11.97,-15.61],[12.09,-15.53],[12.25,-15.65],[12.3,-15.5],[12.25,-15.41],[12.47,-15.23],[12.63,-15.26],[12.64,-15.65],[12.51,-15.68],[12.48,-15.86],[12.56,-15.79],[12.69,-15.86],[12.82,-15.75],[12.7,-15.7],[12.73,-15.65],[12.83,-15.67],[13.14,-15.28],[13.08,-15.22],[12.82,-15.21],[12.82,-14.75],[12.98,-14.71],[12.98,-14.64],[12.63,-14.28],[12.49,-14.24],[12.55,-14.35],[12.41,-14.28],[12.41,-14.35],[12.31,-14.29],[12.31,-14.35],[12.15,-14.34],[12.1,-14.23],[11.81,-14.12],[11.87,-14.2],[11.79,-14.21],[11.83,-14.25],[11.74,-14.37],[11.65,-14.28],[11.72,-14.27],[11.68,-14.22],[11.57,-14.27],[11.55,-14.68],[11.43,-14.81],[11.34,-14.79],[11.44,-14.66],[11.36,-14.55],[11.19,-14.62],[11.02,-14.53],[10.98,-14.62],[10.74,-14.5],[10.73,-14.59],[10.56,-14.7],[10.45,-14.56],[10.13,-14.69],[9.96,-14.67],[9.68,-14.2],[9.32,-14.06],[9.21,-14.08],[9.32,-14.06],[9.25,-13.81],[9.27,-13.88],[9.4,-13.5],[9.47,-13.51],[9.42,-13.47],[9.48,-13.28],[9.55,-13.28],[9.48,-13.23],[9.58,-12.58],[9.52,-12.52],[9.43,-13.1],[9.29,-13.43],[9.35,-13.49],[9.31,-13.55],[9.16,-13.43],[9.12,-13.66],[9.01,-13.62],[9.09,-13.75],[9.07,-13.82],[8.99,-13.78],[9.04,-13.94],[8.88,-14.74],[9.18,-15.1],[9.37,-15.2],[9.42,-15.3],[9.34,-15.35],[9.44,-15.39],[9.4,-15.49],[9.49,-15.58],[9.44,-15.66],[9.36,-15.59],[9.16,-15.6],[9.08,-15.5],[9.03,-15.56],[8.35,-15.15],[8.16,-14.83],[8.33,-14.42],[8.41,-13.93],[8.3,-13.61],[8.13,-13.49],[8.15,-13.4],[8.09,-13.51],[7.98,-13.4],[8.06,-12.47],[7.97,-12.41],[8.3,-11.96],[8.19,-11.94],[8.23,-11.89],[8.42,-11.94],[8.47,-11.85],[8.27,-11.8],[8.44,-11.5],[8.69,-11.52],[8.54,-11.43],[8.59,-11.11],[8.64,-11.16],[8.7,-11.08],[8.64,-10.94],[8.54,-10.9],[8.47,-10.95],[8.42,-10.89],[8.37,-11.16],[8.31,-11.13],[8.34,-11.04],[8.3,-11.07],[8.31,-11.32],[8.09,-11.23],[8.06,-11.4],[7.74,-11.38],[7.77,-11.65],[7.56,-11.55],[7.73,-11.73],[7.71,-11.82],[7.63,-11.77],[7.74,-11.86],[7.48,-11.74],[7.31,-11.36],[7.28,-11.04],[6.75,-10.5]],"holes":[]},{"outer":[[7.91,-11.41],[8.07,-11.41],[8.14,-11.64],[7.87,-11.68]],"holes":[]},{"outer":[[7.83,-13.47],[8,-13.77],[7.85,-13.93],[7.75,-13.49]],"holes":[]},{"outer":[[10.2,-15.31],[10.26,-15.33],[10.17,-15.44],[10.14,-15.29],[10.07,-15.36],[10,-15.27],[10.09,-15.2],[10.23,-15.27]],"holes":[]},{"outer":[[7.85,-11.85],[7.98,-11.79],[7.88,-12.05],[7.77,-11.96]],"holes":[]},{"outer":[[8.52,-11.31],[8.48,-11.4],[8.4,-11.4],[8.48,-11.14],[8.57,-11.15]],"holes":[]},{"outer":[[8.21,-11.53],[8.14,-11.38],[8.3,-11.34]],"holes":[]}],"neighbors":["JP-20","JP-21","JP-22","JP-24"]},"JP-19":{"center":[25.32,-4.61],"area":51.8,"polygons":[{"outer":[[28.58,-1.74],[28.67,-1.96],[28.83,-2.03],[28.84,-2.34],[28.99,-2.61],[28.97,-2.79],[29.37,-3.36],[29.83,-3.66],[30.15,-3.71],[30.4,-3.94],[30.26,-4.15],[30.36,-4.31],[30.32,-4.51],[30.43,-4.6],[30.3,-4.96],[30.39,-5.2],[30.21,-5.4],[30.19,-5.61],[29.96,-5.85],[29.57,-5.88],[29.39,-6.23],[29.02,-6.32],[28.92,-6.44],[28.72,-6.46],[28.52,-6.61],[28.31,-7.19],[27.9,-7.45],[27.79,-7.32],[27.68,-7.31],[27.39,-7.51],[27.17,-7.48],[26.02,-7.71],[25.86,-7.22],[25.33,-7.28],[25.22,-6.81],[25.07,-6.65],[24.58,-7.09],[24.61,-8.03],[24.39,-8.23],[24.48,-8.59],[24.41,-8.85],[24.58,-9.32],[24.54,-9.4],[24.59,-9.59],[24.42,-9.62],[24.19,-9.98],[24.06,-9.86],[23.6,-9.84],[23.48,-9.61],[23.29,-9.6],[23.25,-9.52],[23.17,-9.05],[22.98,-8.76],[23.03,-8.41],[22.9,-8.19],[22.8,-8.21],[22.58,-8.07],[22.29,-8.2],[22.18,-8.35],[21.92,-8.2],[21.83,-8.02],[21.91,-7.93],[21.86,-7.64],[21.67,-7.55],[21.81,-7.2],[21.92,-7.11],[21.93,-6.82],[21.79,-6.5],[21.89,-6.37],[21.94,-5.93],[22.03,-5.83],[21.92,-5.63],[21.94,-5.37],[21.8,-5.26],[21.75,-5.09],[21.78,-4.83],[21.7,-4.71],[21.72,-4.55],[21.63,-4.48],[21.67,-4.32],[21.64,-4.25],[21.54,-4.27],[21.29,-3.93],[21.3,-3.64],[21.16,-3.43],[21.72,-2.9],[21.42,-2.61],[21.27,-2.59],[21.22,-2.45],[21.41,-2.21],[21.4,-2.06],[21.73,-1.41],[21.86,-1.38],[22.17,-1.69],[22.59,-1.16],[22.77,-0.7],[22.91,-0.59],[23.01,-0.34],[23.73,-0.6],[23.83,-0.74],[23.73,-0.99],[23.83,-1.2],[23.88,-1.16],[24,-1.25],[24.17,-1.24],[24.22,-1.06],[24.37,-0.93],[24.55,-1.03],[24.81,-0.97],[25.01,-1.06],[25.15,-0.96],[25.36,-1.09],[25.29,-1.27],[25.35,-1.52],[25.57,-1.56],[25.8,-1.49],[25.98,-1.56],[26.08,-1.27],[26.29,-1.08],[26.49,-1.09],[26.98,-1.2],[27.09,-1.3],[27.11,-1.49],[27.32,-1.65],[27.73,-1.62],[27.76,-1.71],[27.86,-1.71],[28.08,-1.92],[28.26,-1.77],[28.41,-1.81]],"holes":[]}],"neighbors":["JP-11","JP-13","JP-14","JP-20","JP-22"]},"JP-04":{"center":[47.8,29.39],"area":87.2,"polygons":[{"outer":[[47.87,22.75],[47.77,22.7],[47.71,22.78],[47.58,22.77],[47.57,22.85],[47.15,22.69],[47.2,22.34],[47.09,22.19],[47.16,21.63],[47.1,21.54],[46.7,21.55],[46.36,21.68],[46.25,21.56],[46.63,21.36],[46.52,21.28],[46.07,21.46],[45.89,21.38],[45.75,21.6],[45.57,21.64],[45.43,22.04],[45.55,22.21],[45.45,22.51],[45.53,22.66],[45.27,22.8],[45.09,22.75],[44.92,22.79],[44.78,22.98],[44.57,22.87],[44.33,23.07],[44.26,22.92],[43.9,22.91],[43.58,22.79],[43.39,23.01],[43.37,23.26],[43.44,23.36],[43.18,23.41],[43.15,23.48],[43,23.45],[42.8,23.57],[42.79,23.68],[42.6,23.63],[42.56,23.43],[42.32,23.51],[42.22,23.4],[41.55,23.72],[41.51,23.92],[41.64,24.09],[41.51,24.34],[41.58,24.6],[41.53,24.68],[42.46,24.68],[42.55,24.86],[42.74,24.84],[42.89,24.96],[42.96,25.46],[43.15,25.57],[43.14,25.69],[43.37,25.88],[43.49,26.18],[43.37,26.79],[43.41,27.23],[43.66,27.4],[43.61,27.63],[43.71,27.66],[43.73,27.77],[43.88,27.71],[43.98,27.85],[43.9,28.17],[43.94,28.29],[44.13,28.37],[44.19,28.51],[44.3,28.53],[44.45,28.71],[44.38,28.96],[44.47,29.25],[44.58,29.3],[44.64,29.24],[44.85,29.46],[44.74,29.5],[44.7,29.79],[44.34,30.02],[44.3,30.13],[44.38,30.31],[44.23,30.36],[44.21,30.49],[44.31,30.55],[44.33,30.72],[44.45,30.84],[44.36,31.13],[44.25,31.17],[44.29,31.29],[44.05,31.62],[44.14,31.8],[44.54,31.61],[44.68,31.69],[44.89,32.25],[44.89,32.4],[44.72,32.44],[44.73,32.66],[45.11,33.23],[45.02,33.33],[44.92,33.29],[44.69,33.4],[44.62,33.63],[44.65,33.9],[44.57,34.03],[44.26,34.17],[44.21,34.31],[44.08,34.34],[44.14,34.67],[44.29,34.48],[44.52,34.56],[44.56,34.67],[44.73,34.64],[44.79,34.73],[45.04,34.6],[45.33,34.77],[45.49,35.01],[45.74,35.08],[45.94,35.39],[46.34,35.5],[46.84,35.57],[47.39,35.13],[47.67,35.13],[47.71,35],[47.79,34.97],[47.83,35.06],[48.13,34.9],[48.44,34.49],[48.74,34.64],[48.9,34.52],[49.05,34.6],[49.27,34.55],[49.45,34.65],[49.58,34.53],[49.9,34.53],[49.97,34.28],[49.74,34.03],[49.56,34.05],[49.56,33.87],[49.72,33.91],[49.74,33.8],[49.92,33.75],[49.89,33.49],[49.96,33.41],[50.17,33.33],[50.3,33.41],[50.54,33.23],[50.64,32.98],[50.8,32.97],[50.84,33.06],[51.04,33.14],[51.05,33.31],[51.19,33.56],[51.5,33.52],[51.54,33.87],[51.62,33.88],[51.79,33.68],[51.96,33.75],[52.15,33.69],[52.22,33.55],[52.36,33.6],[52.39,33.48],[52.57,33.43],[52.52,33.21],[52.65,33.26],[52.63,33.36],[52.79,33.39],[52.78,33.67],[52.71,33.73],[52.99,33.77],[52.91,34.05],[53.07,34.28],[52.94,34.35],[52.92,34.51],[53.32,34.95],[53.25,35.23],[53.34,35.46],[53.23,35.74],[53.3,35.98],[53.57,36.02],[53.62,35.9],[54.05,35.95],[54.12,35.84],[54.38,35.84],[54.68,35.65],[54.79,35.47],[54.67,35.45],[54.75,35.31],[54.84,35.31],[54.7,35.16],[54.88,35.03],[54.87,34.83],[55.02,34.71],[54.98,34.58],[55.09,34.29],[54.93,34.33],[54.81,34.6],[54.72,34.62],[54.74,34.83],[54.65,34.75],[54.59,34.8],[54.67,34.69],[54.57,34.71],[54.44,34.56],[54.34,34.73],[54.25,34.73],[54.24,34.91],[54.12,34.87],[54.3,34.68],[54.2,34.18],[54.4,33.93],[54.17,33.88],[54.09,33.7],[53.97,33.75],[53.93,33.61],[53.62,33.48],[53.55,33.24],[53.69,32.98],[53.78,32.97],[53.74,32.88],[53.85,32.88],[53.86,32.8],[54.03,32.88],[54.04,32.71],[53.95,32.63],[54.04,32.53],[53.99,32.3],[53.92,32.35],[53.95,32.48],[53.84,32.54],[53.75,32.46],[53.68,32.61],[53.61,32.59],[53.65,32.5],[53.6,32.5],[53.53,32.24],[53.4,32.28],[53.39,32.35],[53.3,32.28],[53.34,32.09],[53.16,32.16],[53.06,32.05],[52.85,32.08],[52.91,31.89],[52.84,31.72],[52.98,31.67],[53.05,31.77],[53.69,31.65],[53.63,31.31],[53.48,31.25],[53.48,31.18],[53.4,31.23],[53.44,31.14],[53.27,31],[53.05,30.98],[52.95,30.52],[53,30.48],[53.09,30.55],[53.01,30.75],[53.17,30.76],[53.17,30.69],[53.28,30.65],[53.26,30.49],[53.34,30.39],[53.49,30.4],[53.53,30.53],[53.6,30.47],[53.71,30.59],[53.7,30.39],[53.85,30.29],[53.72,30.11],[53.81,30.05],[53.72,29.95],[53.76,29.88],[53.54,29.92],[53.53,30.16],[53.34,30.1],[53.23,30.24],[53.1,30.25],[53.05,30.15],[53.15,30.21],[53.37,29.94],[53.31,29.87],[53.38,29.74],[53.17,29.56],[53.41,29.53],[53.34,29.45],[53.41,29.37],[53.52,29.4],[53.34,29.32],[53.34,29.24],[53.3,29.32],[53.21,29.24],[53.07,29.27],[53.01,29.36],[52.88,29.33],[53.06,29.17],[53.04,29.09],[53.15,29.06],[53.1,28.73],[53.41,28.99],[53.41,28.84],[53.53,28.71],[53.77,28.81],[53.79,28.68],[53.7,28.58],[53.65,28.67],[53.55,28.63],[53.51,28.7],[53.46,28.6],[53.28,28.59],[53.21,28.51],[53.29,28.41],[53.54,28.45],[53.73,28.08],[53.64,27.91],[53.79,27.8],[53.8,27.71],[53.64,27.55],[53.64,27.27],[53.51,27.31],[53.47,27.58],[53.31,27.52],[53.37,27.66],[53.18,27.66],[53.12,27.84],[53.08,27.67],[52.9,27.78],[53.14,27.95],[53.04,28.03],[53.03,28.22],[52.92,28.08],[52.9,28.25],[52.78,28.1],[52.73,28.18],[52.58,28.15],[52.57,28.26],[52.71,28.38],[53,28.47],[52.73,28.48],[52.8,28.58],[52.64,28.61],[52.72,28.8],[52.57,28.7],[52.5,28.85],[52.33,28.63],[52.16,28.6],[52.07,28.66],[52.14,28.8],[52.06,28.95],[51.72,28.95],[51.85,28.88],[51.39,28.96],[51.4,28.85],[51.32,28.84],[51.33,28.93],[51.19,28.93],[51.31,29.03],[51.19,29.04],[51.13,29.03],[51.13,28.89],[50.77,28.81],[50.22,28.51],[50.08,28.24],[49.9,28.36],[49.83,28.32],[49.88,28.46],[49.83,28.53],[49.58,28.63],[49.67,28.52],[49.58,28.51],[49.56,28.42],[49.5,28.54],[49.26,28.53],[49.14,28.42],[49.18,28.21],[49.04,28.21],[49.12,28.17],[49.05,28.12],[48.95,28.2],[48.91,28.12],[48.92,28.01],[49.03,28.08],[49.06,27.97],[48.78,27.84],[48.98,27.82],[48.89,27.68],[49.12,27.76],[49.18,27.86],[49.28,27.84],[49.4,27.55],[49.23,27.53],[48.95,27.24],[48.96,27.3],[48.53,27.28],[49,27.18],[48.77,27.17],[48.46,26.7],[48.17,26.15],[48.21,26.05],[48.14,26.1],[48.11,26.05],[48.23,26.05],[48.06,25.81],[47.88,25.23],[47.71,23.72]],"holes":[]},{"outer":[[50.02,27.89],[49.99,28.01],[49.92,28.01],[49.88,27.96],[49.96,27.9],[49.88,27.86],[49.82,28.06],[49.85,28.11],[49.98,28.06],[49.9,28.25],[49.97,28.28],[50.08,28.24],[50.04,28.17],[50.12,28.08],[50.09,28.21],[50.18,28.2],[50.16,27.99],[50.31,27.86],[50.14,27.93]],"holes":[]},{"outer":[[52.58,27.75],[52.71,27.51],[52.51,27.42]],"holes":[]},{"outer":[[49.77,28.04],[49.78,27.91],[49.66,28.02],[49.7,28.07],[49.75,28.02],[49.8,28.19]],"holes":[]}],"neighbors":["JP-03","JP-05","JP-06","JP-07"]},"JP-06":{"center":[39.8,29.4],"area":112.1,"polygons":[{"outer":[[41.55,23.72],[41.47,23.6],[41.56,23.3],[41.4,22.94],[41.46,22.69],[41.4,22.63],[41.45,22.4],[41.38,22.01],[41.44,21.89],[41.73,21.69],[41.57,21.58],[41.52,21.38],[41.42,21.35],[41.12,20.95],[40.45,21.09],[40.25,21.03],[40.2,20.86],[39.95,20.81],[39.82,20.86],[39.67,21.1],[39.5,21.09],[39.33,21.35],[39.02,21.14],[38.7,21.13],[38.45,21.55],[38.42,21.78],[38.22,21.94],[38.13,21.93],[38.1,21.76],[37.73,21.71],[37.45,21.92],[36.99,21.64],[36.73,21.98],[36.32,21.84],[36.07,22.25],[35.73,22.16],[35.5,22.36],[35.5,22.46],[35.32,22.56],[35.19,23.02],[35.37,23.36],[35.33,23.83],[35.37,23.94],[35.48,23.96],[35.48,24.42],[35.73,24.52],[35.85,24.68],[35.79,24.78],[35.84,24.9],[35.64,24.92],[35.75,25.3],[35.86,25.39],[35.75,26.06],[35.88,26.23],[35.91,26.44],[36.13,26.47],[36.45,26.32],[36.54,26.39],[36.76,26.31],[37,26.54],[37.45,26.76],[37.63,27.14],[37.86,27.31],[37.85,27.52],[37.66,27.64],[37.37,28.11],[37.16,28.14],[37.05,28.27],[36.8,28.19],[36.61,28.23],[36.23,28.46],[36.14,28.73],[36.02,28.64],[35.95,28.8],[36.09,29.06],[36.12,29.41],[36.03,29.72],[36.16,29.82],[36.13,29.95],[35.85,30.08],[35.46,30.08],[35.16,30.31],[34.95,30.27],[34.44,30.64],[34.36,30.7],[34.44,30.71],[35.04,32.03],[35.21,32.25],[35.29,32.22],[35.42,32.33],[35.62,32.62],[35.83,32.69],[35.99,33.01],[36.37,33.3],[36.68,34.01],[36.98,35.1],[37.2,34.91],[37.11,35.07],[36.94,35.17],[37.05,35.25],[37.01,35.41],[37.24,35.47],[37.22,35.57],[37.18,35.5],[37.07,35.53],[37.32,35.89],[37.56,36.7],[37.55,36.88],[37.66,37.16],[37.57,37.42],[38.31,37.35],[38.33,37.41],[38.78,37.27],[38.91,37.48],[39.44,37.6],[39.44,37.11],[39.94,36.94],[39.97,36.82],[40.17,36.79],[40.31,36.58],[40.76,36.73],[40.82,36.64],[40.78,36.43],[41.03,36.33],[41.27,36.33],[41.36,36.42],[41.85,36.16],[41.93,36.38],[42.03,36.42],[42.17,36.31],[42.35,36.31],[42.37,36.11],[42.48,35.93],[43.03,35.9],[43.21,35.67],[43.2,35.35],[43.32,35.03],[43.52,35],[43.69,34.74],[44.03,34.81],[44.14,34.67],[44.08,34.34],[44.21,34.31],[44.26,34.17],[44.57,34.03],[44.65,33.9],[44.62,33.63],[44.69,33.4],[44.92,33.29],[45.02,33.33],[45.11,33.23],[44.73,32.66],[44.72,32.44],[44.89,32.4],[44.89,32.25],[44.68,31.69],[44.54,31.61],[44.14,31.8],[44.05,31.62],[44.29,31.29],[44.25,31.17],[44.36,31.13],[44.45,30.84],[44.33,30.72],[44.31,30.55],[44.21,30.49],[44.23,30.36],[44.38,30.31],[44.3,30.13],[44.34,30.02],[44.7,29.79],[44.74,29.5],[44.85,29.46],[44.64,29.24],[44.58,29.3],[44.47,29.25],[44.38,28.96],[44.45,28.71],[44.3,28.53],[44.19,28.51],[44.13,28.37],[43.94,28.29],[43.9,28.17],[43.98,27.85],[43.88,27.71],[43.73,27.77],[43.71,27.66],[43.61,27.63],[43.66,27.4],[43.41,27.23],[43.37,26.79],[43.49,26.18],[43.37,25.88],[43.14,25.69],[43.15,25.57],[42.96,25.46],[42.89,24.96],[42.74,24.84],[42.55,24.86],[42.46,24.68],[41.53,24.68],[41.58,24.6],[41.51,24.34],[41.64,24.09],[41.51,23.92]],"holes":[]}],"neighbors":["JP-04","JP-05","JP-07","JP-15"]},"JP-05":{"center":[42.76,45.03],"area":142.8,"polygons":[{"outer":[[38.21,53.14],[38.44,53.22],[38.65,53.13],[38.78,53.22],[39.02,53.04],[39.05,53.42],[39.18,53.54],[39.49,53.63],[39.74,53.51],[39.92,53.22],[40.16,53.28],[40.31,53.22],[40.63,53.32],[40.72,53.22],[40.86,53.26],[40.97,53.17],[41.26,53.32],[41.66,53.36],[41.85,53.24],[42.09,53.27],[42.21,53.61],[42.34,53.74],[42.5,53.72],[42.6,53.85],[42.74,53.7],[43.06,53.76],[43.11,53.4],[43.34,53.48],[43.5,53.42],[43.5,53.3],[43.77,53.14],[43.97,53.17],[43.92,52.93],[44.08,52.83],[44.34,52.78],[44.21,53.05],[44.53,53.15],[44.56,53.23],[44.77,53.09],[44.91,53.09],[44.99,52.83],[45.17,52.84],[45.62,53.15],[45.78,53.13],[45.85,53],[45.95,52.99],[45.96,53.27],[46.13,53.26],[46.3,53.45],[46.47,53.49],[46.63,53.38],[46.7,53.85],[46.79,53.94],[47.04,54.09],[47.36,54.13],[47.29,53.23],[47.49,53.08],[47.76,53.13],[47.89,53.06],[47.98,53.16],[48.4,53.13],[48.33,52.99],[48.5,52.24],[48.36,52.12],[48.23,52.21],[48.17,52.17],[48.22,52],[48.13,51.89],[48.12,51.66],[48,51.56],[48,51.46],[48.13,51.39],[48.01,51.1],[48.1,50.97],[47.96,50.89],[47.97,50.72],[47.62,50.66],[47.47,50.41],[47.5,50.31],[47.17,50.06],[47.27,49.91],[47.41,49.89],[47.25,49.59],[47.29,49.39],[47.39,49.36],[47.33,49.13],[47.03,48.9],[47.14,48.56],[47.09,48.38],[47.14,48.19],[47.04,47.7],[47.07,47.5],[47.16,47.43],[47.13,47.08],[47.26,46.94],[47.36,46.49],[47.11,46.39],[46.91,46.5],[46.85,46.63],[46.75,46.55],[46.59,46.58],[46.43,46.41],[46.47,45.88],[46.81,45.79],[47,45.66],[47.07,45.52],[46.65,45.08],[46.64,44.94],[46.35,44.82],[46.55,44.52],[46.7,44.5],[46.71,44.35],[46.82,44.26],[46.82,43.8],[46.58,43.25],[46.43,43.25],[46.41,43.08],[46.25,43.05],[46.16,42.85],[45.92,42.78],[45.89,42.67],[46.03,42.43],[46,42.27],[45.87,42.22],[45.86,42.05],[45.76,41.99],[45.87,41.77],[45.45,41.49],[45.4,41.37],[45.48,41.09],[45.43,41],[45.22,40.98],[45.28,40.84],[45.17,40.69],[45.42,40.6],[45.39,40.42],[45.56,40.3],[45.52,40.17],[45.66,40.12],[45.71,40.01],[45.57,39.84],[45.57,39.6],[45.8,39.56],[45.8,39.27],[46.13,39.15],[46.49,38.86],[46.48,38.72],[46.31,38.68],[46.24,38.56],[46.26,38.37],[46.57,38.28],[46.68,38.16],[46.44,37.99],[46.35,38.01],[46.1,37.66],[46.31,37.49],[46.17,37.42],[46.24,37.31],[46.14,37.03],[46.31,36.95],[46.62,36.94],[46.59,36.73],[46.7,36.69],[46.54,36.5],[46.55,36.35],[46.39,36.1],[46.25,36],[46.34,35.5],[45.94,35.39],[45.74,35.08],[45.49,35.01],[45.33,34.77],[45.04,34.6],[44.79,34.73],[44.73,34.64],[44.56,34.67],[44.52,34.56],[44.29,34.48],[44.14,34.67],[44.03,34.81],[43.69,34.74],[43.52,35],[43.32,35.03],[43.2,35.35],[43.21,35.67],[43.03,35.9],[42.48,35.93],[42.37,36.11],[42.35,36.31],[42.17,36.31],[42.03,36.42],[41.93,36.38],[41.85,36.16],[41.36,36.42],[41.27,36.33],[41.03,36.33],[40.78,36.43],[40.82,36.64],[40.76,36.73],[40.31,36.58],[40.17,36.79],[39.97,36.82],[39.94,36.94],[39.44,37.11],[39.44,37.6],[38.91,37.48],[38.78,37.27],[38.33,37.41],[38.31,37.35],[37.57,37.42],[37.66,37.47],[37.7,37.74],[37.83,37.89],[37.9,38.14],[37.91,38.38],[37.79,38.51],[37.98,38.92],[38.01,39.3],[38.14,39.46],[38.41,39.49],[38.56,39.61],[38.81,40.13],[38.97,40.62],[38.99,40.73],[38.93,40.73],[39.07,40.98],[39.43,43.44],[39.4,44.71],[39.29,45.08],[39.21,45.11],[39.32,45.08],[39.32,45.25],[39.25,45.27],[39.28,45.16],[39.2,45.18],[39.16,45.37],[39.24,45.38],[39.17,45.43],[39.17,45.62],[38.85,46.22],[38.48,46.59],[38.1,46.8],[37.46,46.75],[37.38,46.64],[37.47,46.62],[37.37,46.58],[37.44,46.55],[37.35,46.54],[37.45,46.52],[37.38,46.48],[37.49,46.4],[37.37,46.36],[37.32,46.43],[37.34,46.36],[37.26,46.36],[37.18,46.43],[37.04,46.29],[36.81,46.41],[36.76,46.34],[36.7,46.39],[36.71,46.32],[36.63,46.31],[36.62,46.38],[36.45,46.28],[36.31,46.46],[36.26,46.86],[36.09,46.91],[35.98,47.14],[35.94,47.31],[36.11,47.35],[36.12,47.46],[35.93,47.53],[35.85,47.94],[35.93,48.09],[36.15,47.78],[36.56,47.7],[36.83,47.49],[37.07,47.52],[37.41,47.71],[37.76,48.04],[38.34,48.95],[38.74,50.06],[38.7,50.42],[38.78,50.38],[38.78,50.56],[38.86,50.54],[38.83,50.35],[38.86,50.6],[39.08,50.6],[38.83,50.64],[38.99,51.17],[39.09,52.12],[38.94,52.5],[38.67,52.62],[38.62,52.78],[38.32,52.95]],"holes":[]}],"neighbors":["JP-02","JP-03","JP-04","JP-06"]},"JP-03":{"center":[52.04,43.15],"area":186.7,"polygons":[{"outer":[[48.1,50.97],[48.34,50.64],[48.76,50.64],[49.28,51.03],[49.55,51.07],[49.61,51.13],[49.51,51.37],[49.88,51.61],[50.66,51.78],[50.74,51.93],[51.07,52.1],[51.09,52.19],[51.25,52.14],[51.38,52.22],[51.39,52.36],[51.61,52.47],[51.81,52.32],[51.78,52.15],[51.95,51.97],[52.25,52.11],[52.4,52.41],[52.49,52.29],[52.69,52.34],[52.83,52.51],[53.2,52.52],[53.57,52.22],[53.76,52.17],[54.23,52.54],[54.18,52.78],[54.24,52.88],[54.9,53.14],[55.17,53.4],[55.55,52.9],[55.62,52.67],[55.87,52.42],[55.87,52.26],[56.01,52.19],[55.96,52.18],[56.03,52.14],[56.06,51.85],[56.5,51.15],[56.63,50.64],[56.48,50.65],[56.33,50.51],[56.3,50.38],[56.43,50.27],[56.37,50.37],[56.25,50.29],[56.82,50.04],[57.05,49.73],[56.94,49.59],[56.76,49.6],[56.59,49.37],[56.63,48.89],[56.81,48.66],[57.06,48.58],[57.34,48.11],[57.63,48.11],[57.82,47.8],[57.88,47.35],[57.7,47.32],[57.67,47.03],[57.76,46.94],[57.81,46.69],[57.97,46.62],[58.02,46.47],[58.04,45.95],[58.12,45.96],[58.16,45.84],[58.09,45.77],[58.09,45.46],[58.29,45.31],[58.15,45.21],[58.14,45.1],[58.29,45.02],[58.14,44.95],[58.1,44.81],[57.98,44.78],[58.13,44.68],[58.12,44.52],[58.01,44.47],[57.93,44.29],[58.12,44.22],[57.96,43.83],[58.11,43.81],[58.04,43.84],[58.09,43.76],[58.02,43.72],[57.95,43.76],[57.97,43.51],[57.89,43.48],[57.84,43.25],[57.72,43.19],[57.72,43.04],[57.85,43.04],[58.41,43.87],[58.49,43.88],[58.47,43.39],[58.58,43.32],[58.5,43.28],[58.58,43.18],[58.52,42.9],[58.81,42.89],[58.8,42.73],[58.91,42.75],[58.95,42.56],[58.88,42.4],[58.75,42.39],[58.85,42.31],[58.82,42.27],[58.68,42.37],[58.57,42.35],[58.5,42.05],[58.35,42.01],[58.36,41.72],[58.02,41.79],[57.81,41.67],[57.87,41.38],[57.96,41.39],[58.05,41.27],[58.2,41.43],[58.3,41.34],[58.34,41.58],[58.6,41.8],[58.75,41.81],[58.76,41.69],[58.85,41.66],[58.73,41.41],[58.62,41.35],[58.68,41.1],[58.52,40.99],[58.35,41.12],[58.3,40.93],[58.08,40.9],[58.08,41.11],[58,41.12],[57.65,40.62],[57.76,40.45],[57.93,40.53],[57.84,40.27],[57.66,40.18],[57.36,40.27],[57.43,40.15],[57.27,40.05],[57.3,39.93],[57.43,39.89],[57.5,39.99],[57.71,39.95],[57.81,40.08],[57.96,40.03],[58.22,40.21],[58.06,40.04],[57.97,39.76],[57.72,39.79],[57.66,39.7],[57.49,39.72],[57.45,39.64],[57.35,39.71],[57.19,39.69],[57.16,39.61],[57.53,39.43],[57.49,39.36],[57.57,39.25],[57.5,39.19],[57.17,39.29],[57.15,39.22],[57.25,39.18],[57.11,39.21],[57.31,39.08],[57.19,38.96],[57.33,39.01],[57.49,38.85],[57.55,38.96],[57.6,38.9],[57.65,38.98],[57.97,38.97],[57.71,38.9],[57.84,38.67],[57.74,38.6],[57.52,38.67],[57.54,38.58],[57.32,38.46],[57.16,38.51],[57.18,38.37],[56.96,38.48],[57.01,38.37],[56.96,38.3],[57.09,38.29],[57.2,38.17],[57.47,38.23],[57.49,38.13],[57.15,37.87],[56.79,37.88],[56.67,37.76],[57.01,37.57],[57.03,37.38],[57.28,37.44],[57.49,37.25],[57.2,37.15],[57.09,37.01],[56.9,37.25],[56.42,37.34],[56.46,37.14],[56.39,37.08],[56.54,37.03],[56.53,36.9],[56.98,36.86],[57.04,36.78],[56.92,36.71],[56.45,36.69],[56.48,36.59],[56.79,36.45],[56.77,36.31],[56.3,36.29],[56.27,36.52],[56.14,36.33],[56,36.41],[55.91,36.21],[55.77,36.3],[55.66,36.24],[55.61,36.34],[55.71,36.37],[55.63,36.39],[55.71,36.45],[55.66,36.54],[55.74,36.63],[55.66,36.64],[55.72,36.7],[55.63,36.85],[55.55,36.79],[55.58,36.49],[55.43,36.29],[55.52,36.15],[55.55,36.23],[55.61,36.17],[55.65,36.21],[55.77,35.88],[55.74,35.82],[55.44,35.95],[55.51,35.78],[55.43,35.81],[55.3,35.64],[55.51,35.61],[55.61,35.43],[55.47,35.41],[55.39,35.26],[55.23,35.36],[55.22,35.58],[55.03,35.7],[55.02,35.87],[55.16,35.98],[55.06,36.06],[54.93,36],[54.85,36.1],[54.83,36.05],[54.68,36.11],[54.59,36.04],[54.68,35.65],[54.38,35.84],[54.12,35.84],[54.05,35.95],[53.62,35.9],[53.57,36.02],[53.3,35.98],[53.23,35.74],[53.34,35.46],[53.25,35.23],[53.32,34.95],[52.92,34.51],[52.94,34.35],[53.07,34.28],[52.91,34.05],[52.99,33.77],[52.71,33.73],[52.78,33.67],[52.79,33.39],[52.63,33.36],[52.65,33.26],[52.52,33.21],[52.57,33.43],[52.39,33.48],[52.36,33.6],[52.22,33.55],[52.15,33.69],[51.96,33.75],[51.79,33.68],[51.62,33.88],[51.54,33.87],[51.5,33.52],[51.19,33.56],[51.05,33.31],[51.04,33.14],[50.84,33.06],[50.8,32.97],[50.64,32.98],[50.54,33.23],[50.3,33.41],[50.17,33.33],[49.96,33.41],[49.89,33.49],[49.92,33.75],[49.74,33.8],[49.72,33.91],[49.56,33.87],[49.56,34.05],[49.74,34.03],[49.97,34.28],[49.9,34.53],[49.58,34.53],[49.45,34.65],[49.27,34.55],[49.05,34.6],[48.9,34.52],[48.74,34.64],[48.44,34.49],[48.13,34.9],[47.83,35.06],[47.79,34.97],[47.71,35],[47.67,35.13],[47.39,35.13],[46.84,35.57],[46.34,35.5],[46.25,36],[46.39,36.1],[46.55,36.35],[46.54,36.5],[46.7,36.69],[46.59,36.73],[46.62,36.94],[46.31,36.95],[46.14,37.03],[46.24,37.31],[46.17,37.42],[46.31,37.49],[46.1,37.66],[46.35,38.01],[46.44,37.99],[46.68,38.16],[46.57,38.28],[46.26,38.37],[46.24,38.56],[46.31,38.68],[46.48,38.72],[46.49,38.86],[46.13,39.15],[45.8,39.27],[45.8,39.56],[45.57,39.6],[45.57,39.84],[45.71,40.01],[45.66,40.12],[45.52,40.17],[45.56,40.3],[45.39,40.42],[45.42,40.6],[45.17,40.69],[45.28,40.84],[45.22,40.98],[45.43,41],[45.48,41.09],[45.4,41.37],[45.45,41.49],[45.87,41.77],[45.76,41.99],[45.86,42.05],[45.87,42.22],[46,42.27],[46.03,42.43],[45.89,42.67],[45.92,42.78],[46.16,42.85],[46.25,43.05],[46.41,43.08],[46.43,43.25],[46.58,43.25],[46.82,43.8],[46.82,44.26],[46.71,44.35],[46.7,44.5],[46.55,44.52],[46.35,44.82],[46.64,44.94],[46.65,45.08],[47.07,45.52],[47,45.66],[46.81,45.79],[46.47,45.88],[46.43,46.41],[46.59,46.58],[46.75,46.55],[46.85,46.63],[46.91,46.5],[47.11,46.39],[47.36,46.49],[47.26,46.94],[47.13,47.08],[47.16,47.43],[47.07,47.5],[47.04,47.7],[47.14,48.19],[47.09,48.38],[47.14,48.56],[47.03,48.9],[47.33,49.13],[47.39,49.36],[47.29,49.39],[47.25,49.59],[47.41,49.89],[47.27,49.91],[47.17,50.06],[47.5,50.31],[47.47,50.41],[47.62,50.66],[47.97,50.72],[47.96,50.89]],"holes":[]}],"neighbors":["JP-02","JP-04","JP-05"]},"JP-16":{"center":[12.28,7.67],"area":49.9,"polygons":[{"outer":[[15.41,4.68],[14.96,4.7],[14.6,5.11],[14.31,5.1],[14.18,4.95],[13.69,5.1],[13.54,5.24],[13.49,5.52],[13.22,5.4],[13.12,5.19],[12.8,5.09],[12.67,5.23],[12.79,5.41],[12.79,5.53],[12.7,5.57],[12.61,5.5],[12.41,5.58],[12.2,5.41],[12.11,5.54],[11.7,5.13],[11.57,5.46],[11.41,5.4],[11.27,5.48],[10.6,4.76],[10.63,4.61],[10.47,4.61],[10.28,4.48],[10.31,4.39],[10.18,4.15],[10.28,4.11],[10.21,3.94],[10.07,3.81],[9.9,3.82],[9.83,3.52],[9.57,3.44],[9.47,3.29],[9.3,3.34],[9.45,3.72],[9.27,4.07],[8.81,4.33],[8.64,4.15],[8.49,4.11],[8.46,4.41],[8.4,4.2],[8.13,4.17],[8.18,3.99],[8.08,3.68],[8.02,3.63],[7.81,3.67],[7.69,3.59],[7.62,4.13],[7.85,4.3],[7.72,4.82],[7.47,4.98],[7.46,5.15],[7.73,5.34],[7.65,5.43],[7.75,5.54],[7.72,5.7],[7.79,5.82],[7.71,5.96],[7.72,6.13],[7.93,6.63],[7.79,6.83],[7.68,6.84],[7.72,7.02],[7.6,7.4],[7.62,7.54],[7.77,7.64],[7.77,7.76],[8,8.04],[7.97,8.21],[7.86,8.24],[7.92,8.41],[7.66,8.63],[7.73,8.76],[7.96,8.77],[7.98,8.88],[8.15,8.94],[8.24,9.11],[8.28,9.24],[8.19,9.39],[8.29,9.54],[8.24,9.76],[8.42,10.21],[8.37,10.32],[8.57,10.52],[8.53,10.87],[8.69,11.1],[8.89,11.17],[9.04,11.41],[9.2,11.46],[9.45,11.33],[9.58,11.61],[9.76,11.53],[10.07,11.61],[10.21,11.51],[9.97,11.27],[10.03,11.08],[9.97,10.99],[9.57,10.53],[9.66,10.18],[10.24,9.63],[10.32,9.66],[10.39,9.5],[10.58,9.39],[10.81,9.38],[10.76,9.35],[10.81,9.29],[10.61,9.24],[10.8,9.21],[10.77,9.16],[11.03,9.03],[11.09,9.13],[11,9.09],[10.86,9.2],[10.89,9.35],[11.48,9.09],[11.87,9.11],[11.9,9.19],[11.87,9.01],[11.98,9.18],[11.93,9.2],[12.57,9.07],[12.93,9.14],[13.1,9.39],[13.5,9.65],[13.51,9.88],[13.69,10.16],[13.68,10.32],[13.77,10.47],[13.68,10.77],[13.93,11.16],[14.54,11.47],[15.29,11.56],[15.41,11.7],[15.87,11.76],[16.18,11.4],[16.61,11.33],[16.7,11.12],[16.64,10.7],[16.84,10.43],[16.8,9.92],[16.98,9.71],[16.98,9.36],[17.11,9.19],[17.01,9.01],[17.08,8.89],[16.99,8.46],[17.1,7.99],[17.02,7.89],[17.03,7.67],[16.93,7.41],[17,7.06],[16.74,7.04],[16.38,6.74],[16.35,6.45],[16.61,6.43],[16.56,6.21],[16.45,6.13],[16.28,6.17],[16.2,6.11],[16.18,5.93],[16.04,5.86],[16.07,5.51],[15.92,5.35],[15.89,5.14],[15.61,5.03],[15.59,4.83]],"holes":[]}],"neighbors":["JP-15","JP-17","JP-20","JP-21"]},"JP-22":{"center":[22.6,-11.77],"area":89.6,"polygons":[{"outer":[[28.31,-7.19],[28.85,-7.14],[29.14,-7.2],[29.11,-7.39],[29.31,-8.05],[29.17,-8.52],[28.89,-8.83],[29,-9.59],[29.22,-9.8],[29.33,-9.82],[29.41,-10.2],[30.21,-10.3],[29.85,-10.88],[29.88,-10.93],[29.92,-10.86],[29.92,-10.97],[29.85,-11.03],[29.9,-11.17],[29.8,-11.35],[29.85,-11.44],[30.03,-11.4],[30.1,-11.46],[30.1,-11.89],[29.96,-11.91],[29.93,-11.99],[30.03,-12.12],[30.04,-12.27],[30.15,-12.36],[30.37,-12.37],[30.41,-12.58],[30.55,-12.54],[30.56,-12.84],[30.4,-13.22],[30.49,-13.31],[30.39,-13.47],[30.12,-13.56],[30.08,-13.71],[29.93,-13.75],[29.89,-14.17],[29.73,-14.39],[29.69,-14.59],[29.53,-14.71],[29.59,-14.78],[29.39,-14.79],[29.33,-14.94],[29.18,-14.97],[29.11,-15.07],[29.11,-15.24],[29.01,-15.32],[29.06,-15.39],[28.92,-15.49],[28.87,-15.65],[28.94,-15.83],[28.86,-15.91],[28.99,-15.97],[29,-16.11],[28.94,-16.06],[28.92,-16.16],[28.7,-16.15],[28.77,-15.92],[28.62,-15.91],[28.62,-16.04],[28.5,-16],[28.56,-16.05],[28.33,-16.17],[28.2,-16.45],[28.07,-16.39],[28.05,-16.5],[27.66,-16.64],[27.64,-16.75],[27.6,-16.69],[27.6,-16.79],[27.43,-16.73],[27.28,-16.46],[27.13,-16.54],[27.08,-16.34],[26.96,-16.32],[26.92,-16.13],[27.03,-16.05],[27.09,-16.09],[27.08,-15.97],[26.97,-16],[26.96,-15.9],[26.76,-15.7],[26.59,-15.72],[26.59,-15.28],[26.69,-15.16],[26.76,-15.2],[26.81,-15.13],[26.74,-15.04],[26.96,-14.88],[26.93,-14.78],[26.83,-14.76],[26.9,-14.71],[26.72,-14.39],[26.85,-14.3],[26.73,-14.24],[26.72,-14.11],[26.8,-14.05],[26.88,-14.12],[26.79,-13.89],[26.95,-13.76],[26.74,-13.62],[26.76,-13.38],[27.08,-13.09],[26.82,-12.33],[26.86,-12.27],[26.84,-12.33],[26.96,-12.35],[26.88,-12.21],[27.06,-11.64],[27.06,-11.72],[27.29,-11.77],[27.46,-11.72],[27.62,-11.83],[27.93,-11.7],[28.07,-11.8],[28.14,-11.71],[28.08,-11.62],[28.13,-11.47],[28.22,-11.42],[28.07,-11.38],[28.02,-11.45],[27.9,-11.17],[27.68,-11.06],[27.74,-10.99],[27.68,-11.04],[27.62,-10.86],[27.36,-10.66],[26.73,-10.42],[26.21,-10.38],[26.16,-10.26],[26.07,-10.27],[26.19,-10.39],[25.64,-10.62],[25.03,-10.66],[24.82,-10.78],[24.61,-11.32],[24.46,-11.43],[24.5,-11.49],[24.42,-11.54],[24.38,-11.48],[24.38,-11.57],[24.35,-11.47],[24.35,-11.6],[24.28,-11.56],[24.27,-11.64],[24.25,-11.59],[24.18,-11.64],[24.26,-11.68],[24.18,-11.77],[24.3,-12.17],[24.38,-12.07],[24.28,-11.97],[24.34,-11.96],[24.31,-11.82],[24.44,-11.91],[24.42,-11.75],[24.6,-11.82],[24.46,-12.16],[24.04,-12.45],[23.42,-12.7],[23.28,-12.85],[23.03,-12.95],[22.98,-12.91],[23.02,-12.96],[22.87,-13.04],[22.7,-13.44],[22.61,-13.49],[22.66,-13.59],[22.57,-13.53],[22.62,-13.6],[22.56,-13.82],[22.62,-13.84],[22.63,-13.75],[22.7,-14.05],[22.35,-14.65],[22.22,-14.63],[22.38,-14.67],[21.62,-15.27],[21.33,-15.97],[21.31,-16.37],[21.53,-16.69],[21.6,-16.71],[21.59,-16.65],[21.69,-16.73],[21.62,-16.86],[21.28,-16.8],[20.01,-16.23],[19.15,-16.02],[18.47,-16],[17.44,-16.26],[15.96,-15.91],[15.22,-15.85],[14.42,-15.91],[14.48,-15.57],[14.31,-15],[14.34,-14.7],[14.49,-14.56],[14.44,-14.26],[14.57,-14.13],[14.59,-14],[14.97,-13.9],[15.06,-13.78],[15.41,-13.8],[15.51,-13.53],[15.69,-13.5],[15.93,-13.28],[16.1,-12.68],[16.27,-12.65],[16.45,-12.36],[16.57,-12.34],[16.5,-12.19],[16.58,-12.07],[16.51,-11.96],[16.67,-11.58],[17.24,-11.07],[17.26,-10.8],[17.4,-10.86],[17.49,-10.73],[17.41,-10.38],[17.53,-10.43],[17.62,-10.17],[17.69,-10.22],[17.76,-10.17],[17.68,-10.1],[17.72,-9.98],[17.51,-9.8],[17.63,-9.74],[17.69,-9.56],[17.78,-9.54],[17.74,-9.46],[17.84,-9.45],[17.93,-9.34],[18.19,-9.37],[18.3,-9.17],[18.29,-9],[18.4,-8.9],[18.62,-8.95],[18.73,-8.69],[19.1,-8.61],[19.34,-8.38],[19.61,-8.38],[19.67,-8.16],[20.01,-7.83],[20.35,-7.92],[20.36,-7.75],[20.56,-7.61],[20.79,-7.56],[20.9,-7.23],[20.72,-7.11],[20.77,-6.93],[20.58,-6.84],[20.58,-6.56],[20.94,-6.48],[21.01,-6.08],[20.77,-5.99],[20.84,-5.78],[20.76,-5.73],[20.96,-5.46],[20.91,-5.36],[20.79,-5.34],[20.99,-5.02],[21.21,-5.12],[21.26,-5.08],[21.42,-4.7],[21.39,-4.41],[21.54,-4.27],[21.64,-4.25],[21.67,-4.32],[21.63,-4.48],[21.72,-4.55],[21.7,-4.71],[21.78,-4.83],[21.75,-5.09],[21.8,-5.26],[21.94,-5.37],[21.92,-5.63],[22.03,-5.83],[21.94,-5.93],[21.89,-6.37],[21.79,-6.5],[21.93,-6.82],[21.92,-7.11],[21.81,-7.2],[21.67,-7.55],[21.86,-7.64],[21.91,-7.93],[21.83,-8.02],[21.92,-8.2],[22.18,-8.35],[22.29,-8.2],[22.58,-8.07],[22.8,-8.21],[22.9,-8.19],[23.03,-8.41],[22.98,-8.76],[23.17,-9.05],[23.25,-9.52],[23.29,-9.6],[23.48,-9.61],[23.6,-9.84],[24.06,-9.86],[24.19,-9.98],[24.42,-9.62],[24.59,-9.59],[24.54,-9.4],[24.58,-9.32],[24.41,-8.85],[24.48,-8.59],[24.39,-8.23],[24.61,-8.03],[24.58,-7.09],[25.07,-6.65],[25.22,-6.81],[25.33,-7.28],[25.86,-7.22],[26.02,-7.71],[27.17,-7.48],[27.39,-7.51],[27.68,-7.31],[27.79,-7.32],[27.9,-7.45]],"holes":[]}],"neighbors":["JP-14","JP-19","JP-20","JP-23"]},"JP-17":{"center":[7.46,9.22],"area":49.4,"polygons":[{"outer":[[7.32,1.04],[6.43,0.81],[6.32,1.11],[5.97,1.3],[5.84,1.55],[5.47,1.74],[5.43,1.84],[4.96,1.75],[4.74,1.91],[4.43,1.64],[4.28,1.65],[4.02,1.88],[3.97,2.07],[3.48,1.98],[3.26,2.22],[3.18,2.51],[3.23,2.76],[3.08,2.82],[2.92,3.1],[2.59,3.18],[2.57,3.34],[2.49,3.36],[2.51,3.47],[2.37,3.54],[2.67,3.82],[2.91,4.23],[3.35,4.37],[3.92,4.9],[5.11,6.41],[5.68,7.18],[5.69,7.31],[5.89,7.46],[5.86,7.54],[6.31,8.09],[7.22,9.93],[7.45,10.85],[7.43,11.04],[7.36,11.1],[7.33,11.04],[7.27,11.15],[7.4,11.33],[7.34,11.43],[7.45,11.52],[7.47,11.96],[7.21,12.15],[7.25,12.36],[7.17,12.38],[7.12,12.59],[6.98,12.71],[6.97,12.94],[7.07,12.99],[7,13.04],[7.08,13.18],[7.06,13.62],[6.83,13.8],[6.8,13.66],[6.65,13.63],[6.65,13.69],[6.54,13.67],[6.5,13.8],[6.6,14.48],[6.81,14.68],[6.79,14.91],[7,15.07],[7.12,15.35],[7,15.85],[7.18,16.08],[7.16,16.17],[7.23,16.11],[7.32,16.15],[7.34,16.38],[7.6,16.42],[7.68,16.53],[7.78,16.51],[7.88,16.64],[8.43,16.88],[8.67,16.81],[8.73,16.89],[8.77,16.77],[8.97,16.74],[9.79,17.17],[9.99,17.19],[10.15,17.41],[10.41,17.47],[10.62,17.66],[10.58,17.72],[10.9,17.9],[11.75,18.07],[11.85,18.2],[12.08,18.23],[12.1,18.31],[12.27,18.37],[12.89,18.35],[12.9,18.23],[13.07,18.18],[13.12,18.02],[13,17.82],[13.18,17.58],[13.21,17.41],[12.73,17.24],[12.47,17.3],[12.17,17.14],[12.01,16.57],[12.12,16.25],[12.3,16.29],[12.16,16.08],[12.28,16.1],[12.31,16.04],[12.1,15.68],[12.03,15.64],[11.95,15.74],[11.98,15.54],[11.74,15.54],[11.68,15.63],[11.37,15.59],[11.3,15.66],[11.27,15.59],[11.17,15.68],[11.21,15.54],[11.1,15.59],[10.66,15.34],[10.62,15.08],[10.45,14.95],[10.35,14.57],[10.27,14.5],[9.96,14.46],[10.04,14.35],[9.81,14.2],[9.54,14.46],[9.43,14.41],[9.39,14.51],[9.37,14.44],[9.29,14.5],[9.26,14.64],[9.18,14.6],[9.38,14.8],[9.34,14.84],[9.2,14.8],[9.16,14.69],[8.97,14.81],[9.05,14.65],[8.92,14.65],[8.89,14.73],[8.8,14.62],[8.96,14.57],[9.03,14.46],[8.99,14.38],[8.97,14.47],[8.89,14.4],[8.8,14.44],[8.86,14.33],[8.48,13.75],[8.54,13.62],[8.6,13.73],[8.74,13.63],[8.67,13.33],[8.48,13.37],[8.34,13.27],[8.42,13.27],[8.47,13.05],[8.34,12.91],[8.62,12.82],[8.64,12.89],[8.8,12.93],[8.81,13.07],[9.07,13.05],[9.16,13],[9.08,12.95],[9.11,12.83],[9.35,12.81],[9.28,12.68],[9.44,12.56],[9.52,12.63],[9.54,12.56],[9.66,12.63],[9.6,12.68],[9.66,12.71],[9.76,12.68],[9.73,12.82],[9.78,12.92],[9.82,12.88],[9.92,13.21],[10,13.28],[10.27,13.29],[10.19,13.21],[10.24,12.9],[10.15,12.45],[10.26,11.62],[10.21,11.51],[10.07,11.61],[9.76,11.53],[9.58,11.61],[9.45,11.33],[9.2,11.46],[9.04,11.41],[8.89,11.17],[8.69,11.1],[8.53,10.87],[8.57,10.52],[8.37,10.32],[8.42,10.21],[8.24,9.76],[8.29,9.54],[8.19,9.39],[8.28,9.24],[8.24,9.11],[8.15,8.94],[7.98,8.88],[7.96,8.77],[7.73,8.76],[7.66,8.63],[7.92,8.41],[7.86,8.24],[7.97,8.21],[8,8.04],[7.77,7.76],[7.77,7.64],[7.62,7.54],[7.6,7.4],[7.72,7.02],[7.68,6.84],[7.79,6.83],[7.93,6.63],[7.72,6.13],[7.71,5.96],[7.79,5.82],[7.72,5.7],[7.75,5.54],[7.65,5.43],[7.73,5.34],[7.46,5.15],[7.47,4.98],[7.72,4.82],[7.85,4.3],[7.62,4.13],[7.69,3.59],[7.91,3.2],[8.09,3.19],[8.27,2.97],[7.97,2.53],[7.99,2.42],[7.79,2.24],[7.75,2.07],[7.44,1.95],[7.57,1.61]],"holes":[]},{"outer":[[9.06,13.68],[9.16,13.75],[9.22,13.66],[9.35,13.76],[9.49,13.68],[9.39,13.86],[9.5,13.76],[9.58,13.81],[9.6,13.71],[9.76,13.62],[9.79,13.72],[9.92,13.71],[9.96,13.91],[10.07,14.02],[10.24,13.79],[10.11,13.68],[10.2,13.55],[10.11,13.41],[9.92,13.33],[9.78,13.45],[9.75,13.34],[9.66,13.42],[9.47,13.16],[9.35,13.25],[9.18,13.09],[9.13,13.37],[8.76,13.69],[8.75,13.83],[8.82,13.79],[8.85,13.86],[9,13.73],[8.96,13.56]],"holes":[]}],"neighbors":["JP-16","JP-18","JP-21"]},"JP-33":{"center":[-21.24,-13.12],"area":81.2,"polygons":[{"outer":[[-15.51,-9.11],[-15.56,-9.27],[-15.7,-9.34],[-15.73,-9.49],[-15.7,-9.67],[-15.42,-9.77],[-15.47,-10.01],[-15.42,-10.18],[-15.85,-10.24],[-16.02,-10.91],[-16.32,-11],[-16.34,-11.48],[-16.68,-11.55],[-16.86,-11.86],[-16.63,-12.05],[-16.79,-12.19],[-16.73,-12.44],[-16.95,-12.65],[-16.95,-12.75],[-16.75,-12.83],[-16.55,-13.15],[-16.86,-13.39],[-16.82,-13.5],[-16.96,-13.78],[-16.84,-13.91],[-16.86,-14.08],[-16.63,-14.05],[-16.62,-14.14],[-16.34,-14.38],[-16.35,-14.63],[-16.17,-14.77],[-16.29,-14.86],[-16.38,-15.14],[-16.27,-15.21],[-16.29,-15.34],[-16.39,-15.19],[-16.58,-15.14],[-16.67,-15.24],[-16.76,-15.2],[-16.78,-15.29],[-16.84,-15.21],[-16.81,-15.37],[-17.05,-15.42],[-17.23,-15.36],[-17.16,-15.32],[-17.19,-15.23],[-17.44,-15.23],[-17.61,-15.08],[-17.67,-15.2],[-17.43,-15.28],[-17.53,-15.4],[-17.34,-15.41],[-17.5,-15.51],[-17.13,-15.42],[-17.04,-15.62],[-17.11,-15.6],[-17.13,-15.7],[-17.35,-15.77],[-17.25,-15.83],[-17.34,-15.92],[-17.43,-15.9],[-17.38,-16],[-17.57,-16],[-17.49,-16.09],[-17.56,-16.18],[-17.69,-16.12],[-17.76,-16.17],[-17.73,-16.42],[-17.63,-16.36],[-17.6,-16.42],[-17.68,-16.44],[-17.77,-16.64],[-17.97,-16.57],[-18.04,-16.71],[-18.11,-16.6],[-18.07,-16.81],[-18.18,-16.82],[-18.25,-16.94],[-18.41,-16.92],[-18.58,-17.04],[-18.61,-16.97],[-18.83,-16.99],[-18.9,-16.85],[-18.8,-16.71],[-18.91,-16.73],[-18.96,-16.83],[-19.01,-16.65],[-19.12,-16.75],[-19.46,-16.64],[-19.6,-16.72],[-19.59,-16.8],[-19.94,-16.81],[-19.81,-17],[-19.67,-16.87],[-19.14,-16.81],[-18.96,-17.08],[-19.11,-17.14],[-19.11,-17.39],[-19.18,-17.37],[-19.22,-17.47],[-19.28,-17.39],[-19.41,-17.45],[-19.46,-17.69],[-19.35,-17.8],[-19.38,-17.86],[-19.62,-17.61],[-19.81,-17.73],[-19.84,-17.93],[-19.76,-18.06],[-19.9,-18.09],[-20.02,-18.23],[-20.05,-18.32],[-19.96,-18.45],[-20.03,-18.49],[-19.97,-18.53],[-20.05,-18.59],[-20.13,-18.51],[-20.12,-18.59],[-20.2,-18.6],[-20.57,-18.52],[-20.71,-18.39],[-20.97,-18.37],[-21,-18.3],[-21.05,-18.36],[-21.06,-18.29],[-21.28,-18.51],[-21.14,-18.84],[-21.44,-18.72],[-21.48,-18.77],[-21.68,-18.33],[-21.76,-18.38],[-21.75,-18.3],[-21.77,-18.38],[-21.75,-18.17],[-21.86,-18.13],[-21.94,-17.7],[-21.99,-18.02],[-22.14,-17.95],[-22.14,-18.04],[-21.97,-18.11],[-21.94,-18.36],[-22.03,-18.19],[-22.29,-18.14],[-22.28,-17.68],[-22.53,-17.71],[-22.42,-17.76],[-22.42,-17.85],[-22.62,-17.91],[-22.55,-17.82],[-22.65,-17.68],[-22.63,-17.51],[-22.67,-17.77],[-22.83,-17.85],[-22.83,-17.95],[-23.03,-17.98],[-23.13,-18.11],[-23.21,-18.05],[-23.37,-18.12],[-23.41,-18.21],[-23.28,-18.32],[-23.36,-18.37],[-23.88,-18.46],[-23.98,-18.27],[-24.09,-18.26],[-24.18,-18],[-24.4,-17.83],[-24.01,-18.34],[-24,-18.55],[-24.53,-18.7],[-24.53,-18.59],[-24.36,-18.48],[-24.42,-18.41],[-24.7,-18.55],[-24.7,-18.27],[-24.79,-18.24],[-24.69,-18],[-24.72,-17.92],[-24.81,-17.93],[-24.71,-17.62],[-24.79,-17.32],[-24.98,-17.17],[-25.03,-16.96],[-25.27,-16.86],[-25.39,-16.6],[-25.21,-15.94],[-25.41,-15.84],[-25.37,-15.78],[-25.49,-15.66],[-25.53,-15.33],[-25.65,-15.2],[-25.53,-15.04],[-25.61,-14.93],[-25.47,-14.62],[-25.54,-14.53],[-25.45,-14.3],[-25.7,-14.03],[-25.86,-13.98],[-25.91,-13.73],[-26.26,-13.25],[-26.12,-12.76],[-26.24,-12.53],[-26.18,-12.33],[-26.02,-12.2],[-26,-11.93],[-26.51,-11.4],[-26.51,-11.31],[-26.3,-11.15],[-26.28,-10.78],[-25.96,-10.88],[-25.84,-10.72],[-25.68,-10.79],[-25.5,-10.64],[-25.21,-10.63],[-25.13,-10.55],[-25.13,-10.33],[-25.31,-9.99],[-25.28,-9.83],[-25.09,-9.78],[-25.03,-9.89],[-24.78,-9.94],[-24.19,-9.68],[-24.02,-9.8],[-24.06,-9.47],[-24.22,-9.26],[-24.11,-9.11],[-23.93,-9.16],[-23.68,-9.04],[-23.52,-8.23],[-23.33,-7.86],[-22.82,-7.97],[-22.54,-8.17],[-22.36,-8.07],[-22.05,-8.2],[-21.89,-8.17],[-21.52,-8.46],[-21.36,-8.49],[-21.18,-8.97],[-21.05,-9.01],[-20.93,-9.01],[-20.84,-8.81],[-20.72,-8.73],[-20.75,-8.49],[-20.14,-8.32],[-20.06,-7.98],[-19.95,-8.01],[-19.71,-7.83],[-19.61,-7.88],[-19.44,-7.77],[-19.27,-7.8],[-19.27,-7.99],[-19.42,-8.22],[-19.34,-8.3],[-18.91,-8.42],[-18.81,-8.36],[-18.73,-8.43],[-18.58,-8.31],[-18.47,-8.33],[-18.29,-8.6],[-18.06,-8.65],[-18.08,-8.77],[-17.95,-8.9],[-18.08,-9.14],[-17.82,-9.26],[-17.93,-9.64],[-17.74,-9.96],[-17.57,-9.89],[-17.54,-9.73],[-17.26,-9.71],[-16.89,-9.47],[-16.71,-9.64],[-16.3,-9.58],[-16.15,-9.36],[-15.84,-9.22],[-15.8,-9.05],[-15.63,-8.97]],"holes":[]},{"outer":[[-17.73,-16.65],[-17.46,-16.61],[-17.53,-16.72],[-17.75,-16.77],[-17.82,-16.72]],"holes":[]},{"outer":[[-18.36,-17.25],[-18.38,-17.2],[-18.42,-17.19],[-18.47,-17.18],[-18.48,-17.23],[-18.5,-17.27],[-18.46,-17.3],[-18.42,-17.31],[-18.38,-17.29]],"holes":[]},{"outer":[[-21.65,-18.89],[-21.58,-18.94],[-21.71,-18.96],[-21.75,-18.83]],"holes":[]}],"neighbors":["JP-28","JP-31","JP-34"]},"JP-36":{"center":[-17.1,-24.96],"area":47,"polygons":[{"outer":[[-22.71,-25.42],[-22.54,-25.28],[-22.55,-25.09],[-22.42,-25],[-22.47,-24.89],[-22.56,-24.88],[-22.4,-24.64],[-22.45,-24.54],[-22.4,-24.45],[-22.49,-24.42],[-22.5,-24.2],[-22.57,-24.2],[-22.47,-23.96],[-22.53,-23.85],[-22.12,-23.73],[-22.05,-23.47],[-21.57,-23.05],[-21.44,-23.06],[-21.38,-23.16],[-21.19,-23.13],[-21.14,-22.88],[-20.95,-22.86],[-20.79,-22.74],[-20.71,-22.8],[-20.46,-22.7],[-20.35,-22.79],[-20.17,-22.63],[-20.01,-22.61],[-19.94,-22.89],[-19.72,-23.02],[-19.68,-23.13],[-19.56,-23.07],[-19.48,-23.13],[-19.32,-22.96],[-19.16,-22.98],[-18.93,-22.59],[-18.82,-22.67],[-18.65,-22.55],[-18.48,-22.63],[-18.23,-22.57],[-18.07,-22.39],[-18.1,-22.18],[-18,-22.02],[-17.73,-21.88],[-17.52,-21.94],[-16.83,-21.8],[-16.72,-21.88],[-16.58,-21.85],[-16.52,-21.98],[-16.36,-21.87],[-16.07,-21.93],[-15.96,-21.78],[-15.67,-22.02],[-15.51,-21.99],[-15.39,-22.12],[-15.21,-21.98],[-15.25,-21.8],[-15.15,-21.71],[-15.14,-21.51],[-14.84,-21.5],[-14.51,-21.29],[-13.84,-21.35],[-13.91,-21.19],[-13.71,-21.12],[-13.68,-21.31],[-13.77,-21.58],[-13.35,-21.83],[-13.19,-21.84],[-13.45,-22.29],[-13.48,-22.2],[-13.57,-22.24],[-13.34,-22.36],[-13.36,-22.46],[-13.5,-22.5],[-13.57,-22.72],[-13.58,-22.62],[-13.64,-22.63],[-13.61,-22.79],[-13.54,-22.83],[-13.57,-22.76],[-13.51,-22.77],[-13.66,-23.23],[-13.59,-23.17],[-13.53,-23.26],[-13.56,-23.39],[-13.6,-23.32],[-13.65,-23.37],[-13.8,-23.31],[-13.69,-23.39],[-13.76,-23.51],[-13.71,-23.45],[-13.64,-23.53],[-13.63,-23.44],[-13.64,-23.53],[-13.89,-23.51],[-13.63,-23.58],[-13.7,-23.65],[-13.58,-23.78],[-13.7,-23.87],[-13.58,-24.02],[-13.45,-24.04],[-13.53,-24.09],[-13.37,-24.06],[-13.38,-24.13],[-13.34,-24.04],[-13.27,-24.07],[-13.34,-23.89],[-13.2,-23.92],[-12.91,-24.49],[-12.66,-24.58],[-12.69,-24.64],[-12.57,-24.82],[-12.63,-25.13],[-12.86,-25.44],[-12.87,-25.36],[-12.94,-25.45],[-13.04,-25.42],[-13,-25.49],[-13.06,-25.55],[-13.23,-25.53],[-13.33,-25.72],[-13.14,-25.6],[-13.17,-25.89],[-13.03,-25.81],[-12.92,-25.87],[-12.74,-25.77],[-12.45,-25.82],[-12.81,-26.04],[-12.61,-25.97],[-12.43,-26.02],[-12.22,-25.89],[-12.13,-25.99],[-13.2,-26.53],[-13.19,-26.63],[-13.4,-26.56],[-13.57,-26.74],[-13.57,-26.83],[-13.66,-26.76],[-13.63,-26.69],[-13.72,-26.78],[-13.77,-26.74],[-13.78,-26.85],[-13.88,-26.86],[-13.83,-26.95],[-13.91,-27.21],[-14.03,-27.19],[-14.03,-27.1],[-14.06,-27.17],[-14.14,-27.16],[-14.14,-27.37],[-14.4,-27.58],[-15.12,-28.03],[-15.29,-28.07],[-15.34,-28.01],[-15.4,-28.14],[-15.56,-28.12],[-15.76,-28.41],[-15.9,-28.46],[-15.63,-28.52],[-15.85,-28.74],[-15.89,-28.89],[-15.96,-28.88],[-15.88,-28.94],[-16.2,-29],[-15.89,-29.04],[-16.33,-29.02],[-16.46,-29.26],[-16.31,-29.33],[-16.37,-29.41],[-16.27,-29.52],[-16.45,-29.42],[-16.44,-29.35],[-16.68,-29.27],[-17.11,-29.38],[-17.3,-29.19],[-17.54,-29.26],[-17.62,-28.94],[-17.76,-28.83],[-17.71,-28.71],[-17.9,-28.66],[-17.97,-28.47],[-17.63,-28.21],[-17.75,-28.11],[-17.72,-27.79],[-17.98,-27.78],[-18.19,-27.65],[-18.85,-27.71],[-18.74,-27.47],[-18.75,-27.25],[-18.87,-26.98],[-18.85,-26.63],[-19.09,-26.29],[-19.1,-26.06],[-19.44,-26.15],[-19.56,-25.91],[-19.81,-25.98],[-19.89,-26.05],[-19.93,-26.35],[-20.15,-26.39],[-20.26,-26.51],[-20.45,-26.34],[-20.66,-26.33],[-20.99,-25.86],[-21.19,-25.95],[-21.47,-25.97],[-21.5,-25.89],[-21.86,-25.96],[-21.96,-25.8],[-22.31,-25.8],[-22.55,-25.7],[-22.69,-25.56]],"holes":[]},{"outer":[[-13.7,-21.54],[-13.68,-21.46],[-13.49,-21.41],[-13.44,-21.48],[-13.52,-21.46],[-13.53,-21.52],[-13.38,-21.47],[-13.35,-21.38],[-13.46,-21.32],[-13.43,-21.22],[-13.17,-21.13],[-13.36,-21.77]],"holes":[]},{"outer":[[-13.43,-21.21],[-13.51,-21.25],[-13.51,-21.2],[-13.68,-21.43],[-13.71,-21.21],[-13.53,-20.98],[-13.44,-21.02]],"holes":[]}],"neighbors":["JP-37","JP-38","JP-39"]},"JP-39":{"center":[-25.46,-30.74],"area":80.2,"polygons":[{"outer":[[-22.71,-25.42],[-22.69,-25.56],[-22.55,-25.7],[-22.31,-25.8],[-21.96,-25.8],[-21.86,-25.96],[-21.5,-25.89],[-21.47,-25.97],[-21.19,-25.95],[-20.99,-25.86],[-20.66,-26.33],[-20.45,-26.34],[-20.26,-26.51],[-20.15,-26.39],[-19.93,-26.35],[-19.89,-26.05],[-19.81,-25.98],[-19.56,-25.91],[-19.44,-26.15],[-19.1,-26.06],[-19.09,-26.29],[-18.85,-26.63],[-18.87,-26.98],[-18.75,-27.25],[-18.74,-27.47],[-18.85,-27.71],[-18.19,-27.65],[-17.98,-27.78],[-17.72,-27.79],[-17.75,-28.11],[-17.63,-28.21],[-17.97,-28.47],[-17.9,-28.66],[-17.71,-28.71],[-17.76,-28.83],[-17.62,-28.94],[-17.54,-29.26],[-17.3,-29.19],[-17.11,-29.38],[-16.68,-29.27],[-16.44,-29.35],[-16.45,-29.42],[-16.53,-29.43],[-16.46,-29.5],[-16.58,-29.5],[-16.67,-29.7],[-16.6,-29.76],[-17.07,-30.43],[-17.07,-30.6],[-17.39,-31.25],[-17.35,-31.41],[-17.7,-33.08],[-18.05,-32.46],[-18.23,-32.41],[-18.34,-32.47],[-18.43,-32.06],[-18.63,-31.95],[-18.9,-31.57],[-19.06,-31.54],[-19.11,-31.05],[-19.25,-30.92],[-19.3,-30.96],[-19.86,-30.66],[-20.05,-30.16],[-20.49,-29.99],[-20.94,-29.93],[-21.07,-29.83],[-21.68,-29.81],[-21.81,-29.75],[-21.84,-29.66],[-21.77,-29.66],[-21.87,-29.56],[-22.38,-29.55],[-23.13,-29.72],[-23.37,-29.79],[-23.41,-29.89],[-23.49,-29.85],[-23.64,-29.99],[-23.64,-29.86],[-23.55,-29.78],[-23.59,-29.67],[-23.64,-29.74],[-23.64,-29.63],[-23.56,-29.56],[-23.63,-29.48],[-23.76,-29.51],[-23.67,-29.62],[-23.82,-29.79],[-23.69,-29.9],[-23.7,-30.02],[-23.47,-29.99],[-23.55,-30.06],[-24.13,-30.29],[-24.68,-30.65],[-24.83,-30.6],[-24.9,-30.75],[-25.02,-30.71],[-25,-30.61],[-25.07,-30.68],[-25.26,-30.66],[-25.23,-30.75],[-25.16,-30.73],[-25.19,-30.82],[-25.34,-30.88],[-25.36,-30.82],[-25.55,-30.84],[-25.74,-31.01],[-25.59,-31.01],[-25.64,-31.09],[-25.56,-31.12],[-25.52,-30.9],[-25.4,-31.07],[-25.39,-30.95],[-25.31,-31],[-25.27,-30.9],[-25.21,-31.03],[-25.19,-30.86],[-25.14,-30.91],[-25.07,-30.73],[-24.93,-30.88],[-24.83,-30.72],[-24.65,-30.81],[-24.68,-30.96],[-24.8,-30.95],[-24.85,-31.05],[-24.96,-31.02],[-24.96,-31.11],[-25,-31.05],[-25.04,-31.12],[-25.12,-31.07],[-25.15,-31.22],[-25.34,-31.13],[-25.47,-31.18],[-25.45,-31.29],[-25.52,-31.17],[-25.77,-31.19],[-25.93,-31.36],[-25.91,-31.65],[-26,-31.66],[-26.03,-31.74],[-26.1,-31.6],[-25.98,-31.62],[-25.97,-31.45],[-26.04,-31.4],[-26.08,-31.49],[-26.15,-31.44],[-26.22,-31.51],[-26.31,-31.41],[-26.17,-31.29],[-26.26,-31.13],[-26.35,-31.15],[-26.25,-31.33],[-26.43,-31.37],[-26.39,-31.48],[-26.61,-31.6],[-26.56,-31.91],[-26.7,-32.07],[-26.76,-31.99],[-26.88,-32.08],[-26.59,-32.28],[-26.81,-32.44],[-26.74,-32.5],[-26.76,-32.71],[-26.6,-32.64],[-26.65,-32.79],[-26.56,-32.91],[-26.72,-33.01],[-26.64,-33.29],[-26.81,-33.41],[-26.85,-33.56],[-26.78,-33.64],[-27,-33.67],[-27.08,-33.78],[-26.95,-33.95],[-27,-34.06],[-27.04,-34.02],[-26.96,-34.16],[-27.1,-34.21],[-27.11,-34.02],[-27.25,-33.99],[-27.47,-34.19],[-27.73,-34.82],[-27.98,-34.97],[-28.01,-35.1],[-28.08,-35.07],[-28.07,-35.25],[-28.16,-35.3],[-28.22,-35.59],[-28.19,-35.7],[-28.33,-35.68],[-28.44,-35.55],[-28.74,-35.54],[-29.04,-35.87],[-29.14,-36.23],[-29.07,-36.3],[-29.2,-36.56],[-29.12,-36.68],[-29.18,-36.79],[-29.2,-36.69],[-29.24,-36.8],[-29.12,-36.83],[-29.15,-36.92],[-29.04,-37.05],[-29.03,-37.43],[-29.19,-37.65],[-29.25,-37.58],[-29.5,-37.62],[-29.55,-37.7],[-29.56,-37.62],[-29.62,-37.72],[-29.5,-38.05],[-29.6,-38.14],[-29.46,-38.41],[-29.1,-38.55],[-28.95,-38.86],[-28.93,-39.32],[-29.1,-39.34],[-29.25,-39.2],[-29.46,-39.25],[-29.4,-39.03],[-29.59,-38.85],[-29.42,-38.67],[-29.56,-38.65],[-29.66,-38.82],[-29.71,-38.69],[-29.64,-38.61],[-29.75,-38.56],[-29.76,-38.66],[-29.8,-38.6],[-29.9,-38.66],[-29.94,-38.56],[-30.29,-38.52],[-30.3,-38.76],[-30.4,-38.81],[-30.37,-38.57],[-30.47,-38.51],[-30.62,-38.66],[-30.68,-38.62],[-30.74,-38.81],[-30.92,-38.86],[-30.92,-38.96],[-31.03,-38.97],[-31.04,-39.04],[-31.35,-38.86],[-31.48,-38.96],[-31.93,-38.41],[-32.2,-38.47],[-32.07,-38.59],[-32.13,-38.54],[-32.2,-38.63],[-32.48,-38.63],[-32.52,-38.81],[-32.71,-38.86],[-32.62,-38.77],[-32.68,-38.59],[-32.57,-38.56],[-32.75,-38.44],[-32.45,-38.38],[-32.62,-38.29],[-32.55,-38.28],[-32.58,-38.16],[-32.39,-38.02],[-32.43,-37.93],[-32.29,-37.91],[-32.46,-37.75],[-32.13,-37.51],[-32.07,-37.36],[-31.97,-37.34],[-31.97,-37.49],[-31.82,-37.43],[-32,-37.25],[-31.84,-37.28],[-31.82,-37.22],[-31.93,-37.2],[-31.87,-37.1],[-31.92,-36.9],[-32.01,-36.93],[-31.99,-37.02],[-32.08,-37.08],[-32.16,-37.01],[-32.01,-36.98],[-32.09,-36.95],[-32.1,-36.84],[-32.17,-36.96],[-32.26,-36.89],[-32.24,-36.96],[-32.32,-36.92],[-32.31,-36.98],[-32.47,-36.9],[-32.5,-36.73],[-32.2,-36.64],[-32.22,-36.43],[-32.12,-36.32],[-32.26,-35.87],[-32.25,-35.55],[-32.45,-35.32],[-32.33,-35.15],[-32.39,-34.7],[-32.73,-34.4],[-32.69,-34.21],[-32.86,-33.97],[-32.82,-33.83],[-32.66,-33.76],[-32.67,-33.86],[-32.4,-34.15],[-32.17,-34.38],[-32.08,-34.35],[-31.67,-33.82],[-31.64,-33.58],[-31.3,-33.53],[-31.34,-33.1],[-31.14,-32.7],[-30.59,-32.53],[-30.09,-32.17],[-30.09,-31.88],[-30.25,-31.65],[-30.48,-31.58],[-30.54,-31.22],[-30.72,-31.2],[-30.74,-30.96],[-30.84,-30.85],[-30.81,-30.65],[-30.99,-30.56],[-30.97,-30.42],[-30.61,-30.25],[-30.36,-30.35],[-29.67,-30.34],[-29.52,-30.4],[-28.98,-30.23],[-29,-30.11],[-28.79,-29.86],[-28.76,-29.69],[-28.5,-29.49],[-28.52,-29.26],[-28.67,-29.08],[-28.57,-28.85],[-28.35,-28.7],[-28.47,-28.54],[-28.4,-28.19],[-27.99,-28.08],[-27.96,-27.71],[-27.72,-27.54],[-27.77,-27.41],[-27.56,-27.22],[-27.59,-27],[-27.35,-26.8],[-27.25,-26.47],[-27.13,-26.47],[-26.99,-26.64],[-26.82,-26.61],[-26.64,-26.49],[-26.53,-26.11],[-26.38,-26.02],[-26.11,-26.21],[-25.96,-26.22],[-25.67,-25.99],[-25.33,-26.11],[-25.23,-25.97],[-25.09,-25.92],[-24.28,-26.05],[-24.19,-25.83],[-24.01,-25.76],[-23.88,-25.46],[-23.78,-25.42],[-23.46,-25.59],[-23.32,-25.44],[-23.03,-25.54],[-22.88,-25.4]],"holes":[]}],"neighbors":["JP-36","JP-38"]},"JP-38":{"center":[-30.56,-28.72],"area":62.8,"polygons":[{"outer":[[-22.53,-23.85],[-22.47,-23.96],[-22.57,-24.2],[-22.5,-24.2],[-22.49,-24.42],[-22.4,-24.45],[-22.45,-24.54],[-22.4,-24.64],[-22.56,-24.88],[-22.47,-24.89],[-22.42,-25],[-22.55,-25.09],[-22.54,-25.28],[-22.71,-25.42],[-22.88,-25.4],[-23.03,-25.54],[-23.32,-25.44],[-23.46,-25.59],[-23.78,-25.42],[-23.88,-25.46],[-24.01,-25.76],[-24.19,-25.83],[-24.28,-26.05],[-25.09,-25.92],[-25.23,-25.97],[-25.33,-26.11],[-25.67,-25.99],[-25.96,-26.22],[-26.11,-26.21],[-26.38,-26.02],[-26.53,-26.11],[-26.64,-26.49],[-26.82,-26.61],[-26.99,-26.64],[-27.13,-26.47],[-27.25,-26.47],[-27.35,-26.8],[-27.59,-27],[-27.56,-27.22],[-27.77,-27.41],[-27.72,-27.54],[-27.96,-27.71],[-27.99,-28.08],[-28.4,-28.19],[-28.47,-28.54],[-28.35,-28.7],[-28.57,-28.85],[-28.67,-29.08],[-28.52,-29.26],[-28.5,-29.49],[-28.76,-29.69],[-28.79,-29.86],[-29,-30.11],[-28.98,-30.23],[-29.52,-30.4],[-29.67,-30.34],[-30.36,-30.35],[-30.61,-30.25],[-30.97,-30.42],[-30.99,-30.56],[-30.81,-30.65],[-30.84,-30.85],[-30.74,-30.96],[-30.72,-31.2],[-30.54,-31.22],[-30.48,-31.58],[-30.25,-31.65],[-30.09,-31.88],[-30.09,-32.17],[-30.59,-32.53],[-31.14,-32.7],[-31.34,-33.1],[-31.3,-33.53],[-31.64,-33.58],[-31.67,-33.82],[-32.08,-34.35],[-32.17,-34.38],[-32.4,-34.15],[-32.67,-33.86],[-32.66,-33.76],[-32.82,-33.83],[-32.86,-33.97],[-32.69,-34.21],[-32.73,-34.4],[-32.39,-34.7],[-32.33,-35.15],[-32.45,-35.32],[-32.25,-35.55],[-32.26,-35.87],[-32.12,-36.32],[-32.22,-36.43],[-32.2,-36.64],[-32.5,-36.73],[-32.47,-36.9],[-32.57,-36.87],[-33.02,-37.05],[-33.14,-36.74],[-32.99,-36.63],[-33.21,-36.67],[-33.22,-36.74],[-33.27,-36.64],[-33.5,-36.64],[-33.49,-36.73],[-33.34,-36.78],[-33.33,-36.85],[-33.59,-36.77],[-33.63,-36.62],[-33.72,-36.66],[-33.85,-36.6],[-33.93,-36.7],[-33.72,-36.81],[-34.01,-36.97],[-33.95,-37.03],[-33.71,-36.95],[-33.77,-37.1],[-34.04,-37.16],[-34.06,-37.23],[-34.24,-37.11],[-34.19,-36.94],[-34.35,-36.72],[-34.16,-36.74],[-34.12,-36.66],[-34.06,-36.72],[-33.95,-36.54],[-34.27,-36.37],[-34.13,-36.34],[-34.13,-36.23],[-34,-36.15],[-34.04,-36.21],[-33.93,-36.24],[-34.02,-36.27],[-33.94,-36.33],[-34.02,-36.44],[-33.87,-36.38],[-33.71,-36.48],[-33.68,-36.41],[-33.49,-36.52],[-33.45,-36.44],[-33.61,-36.3],[-33.62,-36.38],[-33.75,-36.33],[-33.74,-36.27],[-33.87,-36.28],[-33.97,-36.08],[-33.92,-35.94],[-34.03,-35.78],[-34.13,-35.87],[-34.15,-35.41],[-34.26,-35.52],[-34.27,-35.4],[-34.47,-35.42],[-34.44,-35.58],[-34.63,-35.38],[-34.52,-35.31],[-34.52,-35.21],[-34.47,-35.34],[-34.18,-35.22],[-34.15,-35.33],[-34.09,-35.22],[-34.18,-35.14],[-34.11,-35.09],[-34.19,-34.99],[-34.25,-35.16],[-34.35,-35.09],[-34.26,-35.02],[-34.35,-34.97],[-34.34,-34.88],[-34.29,-34.92],[-34.16,-34.83],[-34.26,-34.81],[-34.22,-34.72],[-34.31,-34.66],[-34.3,-34.58],[-34.5,-34.51],[-34.28,-34.48],[-34.26,-34.62],[-34.13,-34.5],[-33.87,-34.55],[-33.99,-34.52],[-33.98,-34.35],[-34.19,-34.29],[-34.22,-34.38],[-34.26,-34.3],[-34.37,-34.35],[-34.43,-34.29],[-34.45,-34.42],[-34.56,-34.34],[-34.53,-34.22],[-34.71,-34.14],[-34.62,-34.14],[-34.63,-33.97],[-34.53,-33.98],[-34.47,-33.9],[-34.39,-33.99],[-34.32,-33.94],[-34.49,-33.79],[-34.49,-33.69],[-34.58,-33.78],[-34.66,-33.55],[-34.89,-33.53],[-34.75,-33.42],[-34.5,-33.59],[-34.37,-33.48],[-34.39,-33.77],[-34.26,-33.89],[-34.14,-33.77],[-34.19,-33.89],[-34.12,-33.89],[-34.2,-33.96],[-34.11,-34.03],[-34,-33.94],[-34.05,-33.79],[-33.93,-33.84],[-33.97,-33.96],[-33.83,-33.95],[-33.88,-33.75],[-33.94,-33.75],[-33.89,-33.67],[-34.08,-33.66],[-33.92,-33.64],[-33.99,-33.57],[-33.86,-33.43],[-33.55,-33.43],[-33.58,-33.27],[-33.42,-33.35],[-33.49,-33.3],[-33.46,-33.15],[-33.6,-33.18],[-33.78,-33.02],[-33.59,-32.91],[-33.57,-32.74],[-33.63,-32.72],[-33.61,-32.8],[-33.77,-32.86],[-33.85,-32.82],[-33.83,-32.87],[-33.89,-32.89],[-33.97,-32.76],[-34.2,-32.7],[-34.08,-32.47],[-33.9,-32.33],[-33.71,-32.32],[-33.76,-32.21],[-33.86,-32.17],[-34,-32.26],[-34.05,-32.09],[-34.07,-32.21],[-34.29,-32.17],[-34.28,-32.24],[-34.45,-32.29],[-34.65,-32.16],[-34.74,-32.36],[-34.94,-32.29],[-35.01,-32.17],[-35.24,-32.17],[-35.17,-31.95],[-35.09,-31.88],[-35.08,-31.95],[-35.03,-31.92],[-35.02,-31.83],[-34.84,-31.88],[-34.86,-31.76],[-34.76,-31.74],[-34.79,-31.66],[-34.89,-31.68],[-34.76,-31.4],[-34.85,-31.39],[-34.91,-31.54],[-35.11,-31.66],[-35.06,-31.53],[-35.16,-31.38],[-34.98,-31.23],[-35.06,-31.15],[-35.01,-31.04],[-35.14,-30.99],[-34.97,-30.84],[-34.89,-30.91],[-34.79,-30.69],[-35.13,-30.69],[-34.87,-30.64],[-34.72,-30.43],[-34.89,-30.53],[-35.07,-30.49],[-35.03,-30.37],[-34.93,-30.38],[-35.04,-30.28],[-35.21,-30.47],[-35.23,-30.32],[-35.42,-30.14],[-35.51,-30.18],[-35.4,-30.31],[-35.68,-30.32],[-35.76,-30.58],[-35.92,-30.3],[-36.11,-30.63],[-36.36,-30.71],[-36.53,-30.89],[-37.07,-31.06],[-37.34,-31.32],[-37.35,-31.53],[-37.43,-31.49],[-37.58,-31.64],[-37.83,-31.66],[-37.83,-31.54],[-37.69,-31.53],[-37.75,-31.45],[-37.66,-31.43],[-37.66,-31.34],[-37.92,-31.35],[-38.37,-31.61],[-38.33,-31.71],[-38.59,-31.87],[-38.71,-31.87],[-37.66,-30.96],[-37.52,-31.17],[-37.49,-30.94],[-37.34,-31.11],[-37.22,-31.06],[-37.19,-30.97],[-37.4,-30.81],[-37.31,-30.72],[-37.15,-30.88],[-37.16,-30.65],[-37.08,-30.61],[-36.94,-30.69],[-36.89,-30.53],[-36.79,-30.65],[-36.65,-30.67],[-36.64,-30.49],[-36.51,-30.48],[-36.48,-30.41],[-36.41,-30.48],[-36.47,-30.51],[-36.3,-30.6],[-36.25,-30.39],[-36.32,-30.32],[-36.19,-30.27],[-36.14,-30.32],[-36.1,-30.22],[-35.86,-30.16],[-35.84,-30.08],[-35.53,-29.97],[-35.05,-29.66],[-34.93,-29.49],[-34.72,-29.42],[-34.63,-29.18],[-34.24,-28.74],[-34.2,-28.6],[-33.15,-28.16],[-32.5,-27.64],[-32.25,-27.07],[-32.11,-26.97],[-32.1,-26.88],[-32.04,-26.92],[-32.11,-26.56],[-32.01,-26.55],[-32.09,-26.57],[-32.15,-26.48],[-32.19,-26.24],[-32.08,-26.27],[-32.16,-25.99],[-32.03,-25.93],[-32.07,-25.78],[-31.94,-25.75],[-31.97,-25.6],[-31.85,-25.62],[-32.05,-25.45],[-31.95,-25.12],[-31.73,-25.21],[-31.74,-25.15],[-31.5,-25.06],[-31.31,-24.14],[-31.4,-24.01],[-31.08,-23.9],[-30.7,-23.59],[-30.67,-23.5],[-30.54,-23.46],[-30.43,-23.29],[-30.37,-23.33],[-30.1,-23.18],[-29.97,-23.25],[-29.86,-23.19],[-29.93,-23.16],[-29.84,-23.14],[-29.91,-22.96],[-29.79,-22.91],[-29.83,-22.68],[-30.11,-22.69],[-30.18,-22.58],[-29.95,-22.54],[-29.86,-22.6],[-29.69,-22.29],[-29.58,-22.51],[-29.46,-22.58],[-29.42,-22.78],[-29.33,-22.61],[-29.17,-23.05],[-29.06,-23.21],[-29.07,-23.11],[-28.9,-23.25],[-28.91,-23.42],[-28.81,-23.32],[-28.83,-23.45],[-28.54,-24.05],[-28.52,-24.29],[-28.42,-24.33],[-28.27,-24.65],[-28.14,-24.61],[-28.26,-24.75],[-28.17,-24.68],[-28.2,-24.77],[-28.08,-24.63],[-27.97,-24.71],[-28.03,-24.83],[-27.97,-24.91],[-27.89,-24.7],[-27.88,-24.94],[-27.83,-24.85],[-27.76,-24.9],[-27.51,-24.71],[-27.42,-24.88],[-27.47,-24.7],[-27.37,-24.7],[-27.39,-24.63],[-27.22,-24.65],[-27.2,-24.8],[-27.19,-24.65],[-26.84,-24.53],[-26.72,-24.57],[-26.73,-24.48],[-26.66,-24.53],[-26.71,-24.47],[-26.63,-24.45],[-26.7,-24.43],[-26.71,-24.29],[-26.59,-24.24],[-26.57,-24.47],[-26.56,-24.36],[-26.43,-24.34],[-26.5,-24.37],[-26.5,-24.3],[-26.38,-24.32],[-26.53,-24.24],[-26.42,-24.22],[-26.4,-24.13],[-26.32,-24.32],[-26.3,-24.18],[-26.14,-24.2],[-26.01,-24.07],[-25.89,-24.11],[-25.86,-24.24],[-25.72,-24.2],[-25.66,-24.26],[-25.14,-24.11],[-24.84,-24.19],[-24.82,-24.27],[-24.73,-24.19],[-24.63,-24.31],[-24.15,-24.36],[-23.95,-24.16],[-23.9,-24.2],[-23.9,-24.06],[-23.83,-24.17],[-23.76,-24.06],[-23.87,-23.96],[-23.82,-23.91],[-23.73,-23.99],[-23.8,-23.88],[-23.67,-23.89],[-23.61,-23.72],[-23.57,-23.79],[-23.51,-23.63],[-23.38,-23.59],[-23.31,-23.48],[-23.17,-23.61],[-23.04,-23.55],[-22.92,-23.69],[-22.67,-23.67]],"holes":[]},{"outer":[[-29.26,-20.67],[-29.28,-20.51],[-29.13,-20.52],[-29.01,-20.4],[-28.86,-20.47],[-28.7,-20.86],[-28.57,-20.9],[-28.62,-21.11],[-28.56,-21.36],[-28.81,-21.5],[-29.09,-21.48],[-29.48,-21.7],[-29.62,-21.68],[-29.57,-21.6],[-29.69,-21.51],[-29.57,-21.33],[-29.46,-21.37],[-29.47,-21.27],[-29.31,-21.26],[-29.22,-21.3],[-29.2,-20.89],[-29.25,-20.84],[-29.4,-20.91],[-29.47,-20.83],[-29.41,-20.76],[-29.28,-20.77]],"holes":[]},{"outer":[[-28.48,-21.7],[-28.32,-21.97],[-28.04,-21.85],[-28.05,-21.97],[-28.14,-22.1],[-28.28,-22.11],[-28.79,-22.71],[-28.98,-22.69],[-28.9,-22.5],[-28.99,-22.46],[-28.91,-22.15],[-28.87,-22.1],[-28.79,-22.23],[-28.73,-22.2],[-28.78,-21.96],[-28.9,-21.9],[-28.91,-21.8],[-28.77,-21.66]],"holes":[]},{"outer":[[-34.88,-33.73],[-34.99,-33.76],[-34.96,-33.66],[-35.06,-33.62],[-35,-33.52],[-34.89,-33.52],[-34.88,-33.65],[-34.77,-33.64],[-34.8,-33.73]],"holes":[]},{"outer":[[-33.82,-33.33],[-33.9,-33.25],[-33.81,-33.11],[-33.64,-33.28],[-33.78,-33.39]],"holes":[]},{"outer":[[-29.03,-22.2],[-29.2,-22.21],[-29.22,-22.15],[-29.15,-22.09]],"holes":[]},{"outer":[[-34.45,-36.68],[-34.6,-36.72],[-34.41,-36.58],[-34.38,-36.66]],"holes":[]},{"outer":[[-34.05,-27.17],[-34.06,-27.13],[-34.09,-27.12],[-34.13,-27.11],[-34.14,-27.15],[-34.16,-27.19],[-34.13,-27.21],[-34.09,-27.22],[-34.06,-27.2]],"holes":[]}],"neighbors":["JP-36","JP-37","JP-39"]},"JP-37":{"center":[-19.66,-21.42],"area":20.8,"polygons":[{"outer":[[-15.14,-21.51],[-15.15,-21.71],[-15.25,-21.8],[-15.21,-21.98],[-15.39,-22.12],[-15.51,-21.99],[-15.67,-22.02],[-15.96,-21.78],[-16.07,-21.93],[-16.36,-21.87],[-16.52,-21.98],[-16.58,-21.85],[-16.72,-21.88],[-16.83,-21.8],[-17.52,-21.94],[-17.73,-21.88],[-18,-22.02],[-18.1,-22.18],[-18.07,-22.39],[-18.23,-22.57],[-18.48,-22.63],[-18.65,-22.55],[-18.82,-22.67],[-18.93,-22.59],[-19.16,-22.98],[-19.32,-22.96],[-19.48,-23.13],[-19.56,-23.07],[-19.68,-23.13],[-19.72,-23.02],[-19.94,-22.89],[-20.01,-22.61],[-20.17,-22.63],[-20.35,-22.79],[-20.46,-22.7],[-20.71,-22.8],[-20.79,-22.74],[-20.95,-22.86],[-21.14,-22.88],[-21.19,-23.13],[-21.38,-23.16],[-21.44,-23.06],[-21.57,-23.05],[-22.05,-23.47],[-22.12,-23.73],[-22.53,-23.85],[-22.67,-23.67],[-22.92,-23.69],[-23.04,-23.55],[-23.17,-23.61],[-23.31,-23.48],[-23.08,-23.41],[-23,-23.29],[-22.92,-22.88],[-22.94,-22.64],[-23.01,-22.57],[-22.92,-22.5],[-22.97,-22.49],[-22.82,-21.68],[-22.9,-21.54],[-22.96,-21.57],[-22.96,-21.48],[-23.21,-21.33],[-23.24,-21.2],[-23.56,-21.08],[-23.5,-21.01],[-23.55,-20.9],[-23.72,-20.86],[-23.38,-20.87],[-23.39,-20.93],[-23.18,-20.99],[-23.09,-21.17],[-22.77,-21.2],[-22.59,-21.04],[-22.65,-21.19],[-22.63,-21.3],[-22.54,-21.16],[-22.58,-21.34],[-22.51,-21.19],[-22.32,-21.17],[-21.97,-20.85],[-22.03,-20.66],[-21.91,-20.74],[-21.86,-20.69],[-21.94,-20.62],[-21.88,-20.58],[-21.82,-20.66],[-21.74,-20.56],[-21.63,-20.58],[-21.69,-20.37],[-21.57,-20.53],[-21.6,-20.44],[-21.48,-20.38],[-21.43,-20.47],[-21.44,-20.4],[-21.37,-20.41],[-21.47,-20.3],[-21.09,-20.16],[-21.17,-19.76],[-21.13,-19.82],[-20.96,-19.67],[-21.08,-19.89],[-20.89,-19.78],[-20.88,-19.68],[-20.8,-19.71],[-20.8,-19.85],[-21.07,-20.03],[-20.84,-20.16],[-20.84,-20.07],[-20.72,-20.07],[-20.7,-19.95],[-20.63,-19.96],[-20.6,-19.86],[-20.54,-19.9],[-20.44,-19.74],[-20.5,-19.5],[-20.45,-19.41],[-20.35,-19.51],[-20.29,-19.42],[-20.18,-19.54],[-20.12,-19.32],[-19.99,-19.52],[-19.94,-19.54],[-19.93,-19.43],[-19.81,-19.47],[-19.76,-19.55],[-19.83,-19.62],[-19.8,-19.57],[-19.75,-19.65],[-19.65,-19.52],[-19.41,-19.79],[-19.34,-19.7],[-19.34,-19.81],[-19.32,-19.71],[-19.24,-19.72],[-19.32,-19.73],[-19.28,-19.78],[-19.21,-19.75],[-19.23,-19.82],[-19.19,-19.74],[-19.05,-19.81],[-19.09,-19.77],[-18.91,-19.66],[-18.96,-19.73],[-18.84,-19.83],[-18.8,-19.76],[-18.88,-19.72],[-18.8,-19.65],[-18.73,-19.66],[-18.75,-19.83],[-18.64,-19.66],[-18.69,-19.84],[-18.56,-19.91],[-18.62,-19.79],[-18.57,-19.83],[-18.53,-19.7],[-18.53,-19.38],[-18.27,-19.66],[-18.24,-19.8],[-18.29,-19.49],[-18.16,-19.35],[-18.26,-19.24],[-18.09,-19.2],[-17.83,-19.41],[-17.93,-19.88],[-17.82,-20.08],[-17.7,-20.11],[-17.68,-20],[-17.57,-20.03],[-17.64,-19.77],[-17.56,-19.87],[-17.37,-19.84],[-17.43,-19.6],[-17.37,-19.57],[-17.29,-19.82],[-17.15,-19.95],[-16.99,-19.78],[-16.91,-19.96],[-16.83,-19.97],[-16.84,-20.17],[-17.02,-20.32],[-16.91,-20.57],[-16.81,-20.6],[-16.78,-20.52],[-16.6,-20.7],[-16.44,-20.66],[-16.08,-20.97],[-15.84,-21],[-15.74,-20.86],[-15.59,-20.99],[-15.56,-21.15],[-15.42,-21.17],[-15.49,-21.23],[-15.46,-21.31]],"holes":[]},{"outer":[[-16.54,-18.6],[-16.66,-18.7],[-16.72,-18.63],[-16.63,-18.63],[-16.66,-18.47],[-16.35,-18.49],[-16.37,-18.3],[-16.53,-18.24],[-16.82,-18.38],[-17.02,-18.84],[-16.98,-18.91],[-17.17,-19.02],[-17.24,-18.89],[-17.11,-18.77],[-17.25,-18.74],[-17.06,-18.49],[-17.12,-18.36],[-17.19,-18.37],[-17.15,-18.28],[-17.21,-18.23],[-17.32,-18.32],[-17.36,-18.22],[-17.46,-18.24],[-17.74,-18.09],[-17.82,-17.91],[-17.9,-17.94],[-17.79,-17.83],[-17.79,-17.7],[-17.74,-17.66],[-17.6,-17.81],[-17.1,-17.64],[-16.85,-17.36],[-16.66,-17.45],[-16.46,-17.41],[-16.22,-17.23],[-16.01,-17.23],[-16.04,-17.33],[-15.86,-17.26],[-16.08,-17.46],[-16.01,-17.54],[-15.9,-17.5],[-15.97,-17.53],[-15.96,-17.87],[-16.04,-17.97],[-16,-18.1],[-16.09,-18.14],[-15.98,-18.28],[-16.16,-18.63],[-16.13,-18.8],[-16.31,-18.5],[-16.48,-18.51]],"holes":[]},{"outer":[[-18.73,-18.03],[-18.6,-18],[-18.51,-18.11],[-18.41,-18.1],[-18.42,-18.25],[-18.59,-18.48],[-19.07,-18.23],[-19,-18.13],[-18.86,-18.16]],"holes":[]},{"outer":[[-17.6,-18.17],[-17.58,-18.27],[-17.74,-18.29],[-17.83,-18.45],[-17.95,-18.48],[-18.05,-18.37],[-17.89,-18.08]],"holes":[]},{"outer":[[-19.68,-18.56],[-19.72,-18.26],[-19.69,-18.32],[-19.58,-18.28],[-19.4,-18.59],[-19.29,-18.56],[-19.5,-18.69]],"holes":[]},{"outer":[[-23.04,-20.56],[-22.96,-20.73],[-22.75,-20.63],[-22.77,-20.75],[-22.97,-20.76],[-23.1,-20.93]],"holes":[]},{"outer":[[-18.99,-19.27],[-18.89,-19.09],[-18.89,-19.32],[-19.05,-19.45]],"holes":[]},{"outer":[[-19.34,-18.02],[-19.26,-18.05],[-19.18,-17.92],[-19.22,-18.26]],"holes":[]},{"outer":[[-18.88,-19],[-18.8,-18.8],[-18.79,-18.93]],"holes":[]}],"neighbors":["JP-36","JP-38"]},"JP-47":{"center":[-78.06,-114.05],"area":21,"polygons":[{"outer":[[-80.23,-115.59],[-80.45,-115.08],[-80.45,-114.7],[-80.33,-114.72],[-80.22,-114.93],[-79.89,-114.64],[-79.78,-114.78],[-79.63,-114.76],[-79.49,-114.43],[-79.16,-114.23],[-79.23,-114.04],[-79.18,-113.95],[-79.07,-114.01],[-79.06,-113.9],[-79,-113.95],[-78.93,-113.84],[-78.78,-113.97],[-78.56,-113.76],[-78.47,-113.8],[-78.33,-113.49],[-78.24,-113.58],[-78.14,-113.46],[-78.02,-113.51],[-77.86,-113.21],[-77.86,-112.92],[-78,-112.92],[-78.37,-112.69],[-78.51,-112.79],[-78.69,-112.72],[-78.85,-112.31],[-78.84,-112.15],[-78.68,-112.08],[-78.89,-111.78],[-78.83,-111.48],[-78.6,-111.61],[-78.12,-111.5],[-77.96,-111.56],[-77.95,-111.68],[-77.88,-111.63],[-77.67,-111.69],[-77.58,-111.8],[-77.7,-111.88],[-77.75,-112.18],[-77.83,-112.21],[-77.68,-112.28],[-77.6,-112.44],[-77.38,-112.48],[-77.34,-112.37],[-77.16,-112.38],[-76.89,-112.27],[-76.58,-111.98],[-76.59,-112.09],[-76.44,-112.07],[-76.56,-111.94],[-76.65,-111.96],[-76.71,-111.83],[-76.52,-111.56],[-76.27,-111.5],[-76.14,-111.37],[-76.1,-111.27],[-76.18,-111.05],[-75.88,-111],[-75.41,-110.42],[-75.21,-109.89],[-75.3,-109.7],[-75.24,-109.55],[-75.1,-109.52],[-75.12,-109.6],[-74.85,-109.9],[-74.7,-109.86],[-74.7,-110.06],[-74.55,-110.23],[-74.59,-110.49],[-74.5,-110.66],[-74.57,-110.91],[-74.49,-110.92],[-74.49,-111.01],[-74.57,-111.19],[-74.81,-111.38],[-74.76,-111.45],[-74.93,-111.64],[-74.95,-111.88],[-75.18,-112.09],[-75.35,-112.42],[-75.89,-112.51],[-76.23,-112.45],[-76.19,-112.83],[-76.47,-112.76],[-76.2,-113.18],[-76.33,-113.2],[-76.32,-113.36],[-76.62,-113.4],[-76.68,-113.53],[-76.76,-113.52],[-76.74,-113.59],[-77.04,-113.36],[-77.24,-113.43],[-77.26,-113.29],[-77.34,-113.37],[-77.15,-113.75],[-77.37,-113.76],[-77.42,-113.87],[-77.57,-113.82],[-77.62,-113.94],[-77.7,-113.89],[-77.75,-113.95],[-77.65,-114.2],[-77.98,-114.39],[-78.14,-114.33],[-78.22,-114.59],[-78.16,-114.75],[-78.4,-114.73],[-78.48,-114.64],[-78.93,-114.51],[-79.11,-114.61],[-79.19,-114.87],[-79.31,-114.82],[-79.35,-114.93],[-79.23,-114.99],[-79.21,-115.12],[-79.11,-115.12],[-79.15,-115.17],[-78.83,-115.46],[-78.9,-115.68],[-78.75,-115.91],[-78.49,-116.02],[-78.58,-116.03],[-78.41,-116.38],[-78.42,-116.45],[-78.54,-116.39],[-78.58,-116.45],[-78.55,-116.39],[-78.73,-116.26],[-79,-115.86],[-79.27,-116.08],[-79.15,-116.22],[-79.32,-116.24],[-79.33,-116.35],[-79.45,-116.34],[-79.49,-116.4],[-79.45,-116.67],[-79.62,-116.79],[-79.71,-117.02],[-79.67,-117.37],[-79.76,-117.29],[-80.03,-117.55],[-79.84,-117.72],[-79.82,-117.93],[-79.7,-117.95],[-79.66,-117.77],[-79.4,-117.7],[-79.31,-118.01],[-79.5,-118.21],[-79.68,-118.38],[-79.84,-118.38],[-80.11,-118.57],[-80.33,-118.91],[-80.6,-118.95],[-80.81,-119.11],[-81,-118.99],[-80.88,-118.4],[-81.03,-118.38],[-81.01,-118.47],[-81.06,-118.47],[-81.08,-118.26],[-80.88,-118.17],[-80.96,-118.06],[-81.06,-118.07],[-81.09,-118.16],[-81.1,-118.08],[-81.02,-118.04],[-81.08,-117.91],[-81,-117.92],[-81.16,-117.9],[-81.12,-117.74],[-81.19,-117.62],[-81.04,-117.39],[-80.83,-117.51],[-80.97,-117.38],[-80.72,-117.3],[-80.79,-117.26],[-80.78,-117.12],[-80.9,-117.21],[-80.88,-116.99],[-80.72,-117.09],[-80.74,-116.93],[-80.84,-116.94],[-80.67,-116.94],[-80.51,-116.72],[-80.35,-116.74],[-80.28,-116.6],[-80.18,-116.62],[-80.21,-116.58],[-80.02,-116.46],[-80,-116.28],[-80.04,-116.12],[-80.13,-116.11],[-80.14,-115.78]],"holes":[]},{"outer":[[-118.93,-139.3],[-118.91,-139.16],[-118.69,-138.95],[-118.72,-138.87],[-118.78,-138.9],[-118.77,-138.79],[-118.6,-138.75],[-118.32,-139.07],[-118.29,-139.31],[-118.12,-139.11],[-117.91,-139.17],[-117.84,-139.26],[-117.73,-139.15],[-117.59,-139.39],[-117.4,-139.38],[-117.25,-139.6],[-117.08,-139.62],[-117.21,-139.89],[-117.19,-140.21],[-117.36,-140.09],[-117.48,-140.39],[-117.43,-140.7],[-117.65,-140.63],[-117.66,-140.92],[-117.82,-140.94],[-118.12,-140.74],[-118.39,-140.76],[-118.87,-140.65],[-119.18,-140.4],[-119.23,-140.66],[-119.6,-140.61],[-119.78,-140.29],[-119.69,-140.23],[-119.53,-140.28],[-119.61,-140.13],[-119.54,-140.01],[-119.4,-140.09],[-119.38,-140.24],[-119.31,-140.22],[-119.38,-139.8],[-119.3,-140.03],[-119.26,-140.06],[-119.15,-139.88],[-119.03,-140.22],[-118.99,-140.15],[-118.91,-140.25],[-118.98,-139.89],[-118.89,-139.7],[-118.99,-139.58],[-118.9,-139.48],[-119,-139.32]],"holes":[]},{"outer":[[-113.47,-136.69],[-113.2,-136.73],[-113.19,-136.97],[-113.25,-137.15],[-113.54,-137.44],[-113.5,-137.62],[-113.74,-137.9],[-113.77,-138.15],[-113.93,-138.22],[-114.05,-138.39],[-113.99,-138.68],[-114.07,-138.82],[-113.99,-139.04],[-114.08,-139.7],[-114.21,-139.86],[-114.41,-139.74],[-114.57,-139.76],[-114.54,-139.87],[-114.73,-140.03],[-115.09,-139.95],[-115.03,-139.88],[-115.09,-139.79],[-115.42,-139.61],[-115.12,-139.28],[-115.11,-139.34],[-115.06,-139.24],[-115.13,-139.17],[-115.11,-139.04],[-115.34,-138.78],[-115.52,-138.81],[-115.68,-139.01],[-115.83,-138.82],[-115.72,-138.62],[-115.75,-138.56],[-115.34,-138.64],[-115.37,-138.45],[-115.28,-138.36],[-115.4,-138.27],[-115.36,-138.21],[-115.11,-138.4],[-115.13,-138.6],[-115.2,-138.62],[-115.15,-138.69],[-115.02,-138.54],[-114.76,-138.61],[-114.62,-138.51],[-114.34,-138.54],[-114.28,-138.01],[-114.18,-138.02],[-114.01,-137.76],[-113.79,-137.92],[-113.73,-137.57],[-113.62,-137.5],[-113.75,-137.27],[-113.6,-137.16],[-113.5,-136.93]],"holes":[]},{"outer":[[-104.28,-134.58],[-104.3,-134.46],[-104.06,-134.24],[-104.09,-133.94],[-104.01,-133.87],[-103.91,-133.95],[-104.16,-133.29],[-104.31,-133.08],[-104.18,-133.17],[-104.21,-133.01],[-104.02,-133.41],[-103.89,-133.46],[-103.75,-133.95],[-103.53,-134.14],[-103.54,-134.41],[-103.34,-134.53],[-103.07,-134.55],[-102.88,-134.81],[-102.58,-134.87],[-102.23,-135.37],[-102.39,-135.23],[-102.45,-135.3],[-102.85,-135.24],[-103.13,-135.3],[-103.19,-135.25],[-103.47,-135.39],[-103.65,-135.37],[-103.82,-135.45],[-103.91,-135.35],[-103.9,-135.2],[-103.93,-135.38],[-104.26,-135.17],[-104.34,-134.92],[-104.25,-134.78],[-104.21,-134.99],[-104.02,-134.96],[-104.09,-134.72]],"holes":[]},{"outer":[[-89.64,-115.32],[-89.5,-115.32],[-89.06,-115.85],[-89.27,-116.12],[-89.2,-116.51],[-89.52,-116.32],[-89.62,-116.04],[-89.75,-115.94],[-89.7,-115.89],[-90.01,-115.86],[-90.16,-115.68],[-90.17,-115.78],[-90,-115.91],[-90.21,-115.71],[-90.15,-115.52]],"holes":[]},{"outer":[[-105.27,-133.72],[-105.2,-133.61],[-104.75,-133.84],[-104.64,-134.11],[-104.69,-134.32],[-104.84,-134.36],[-105.06,-134.27],[-105.27,-133.99]],"holes":[]},{"outer":[[-77.41,-112.04],[-77.34,-112.09],[-77.36,-112.27],[-77.5,-112.12],[-77.57,-112.2],[-77.69,-112.12],[-77.72,-111.95],[-77.47,-111.83]],"holes":[]},{"outer":[[-77.97,-115.86],[-78.07,-115.97],[-78.16,-115.92],[-78.25,-115.97],[-78.17,-115.85],[-78.22,-115.64],[-78.2,-115.72],[-78.1,-115.73],[-78,-115.62],[-77.91,-115.75]],"holes":[]},{"outer":[[-77.96,-115.59],[-77.78,-115.38],[-77.81,-115.48],[-77.73,-115.51],[-77.7,-115.66],[-77.91,-115.75]],"holes":[]},{"outer":[[-115.51,-140.16],[-115.72,-140.24],[-115.76,-140.1],[-115.69,-139.93],[-115.58,-139.96]],"holes":[]},{"outer":[[-79.25,-116.05],[-79.01,-115.88],[-78.93,-116.04],[-78.97,-116.08],[-79.04,-116],[-79.09,-116.1]],"holes":[]},{"outer":[[-77.41,-111.49],[-77.43,-111.65],[-77.51,-111.67],[-77.57,-111.46]],"holes":[]},{"outer":[[-104.45,-135.25],[-104.3,-135.31],[-104.3,-135.41],[-104.44,-135.41]],"holes":[]},{"outer":[[-77.97,-116.13],[-78.06,-116.3],[-78.13,-116.06]],"holes":[]},{"outer":[[-78.79,-118.18],[-78.79,-118.08],[-78.53,-117.94]],"holes":[]},{"outer":[[-79.91,-117.44],[-79.86,-117.42],[-79.87,-117.56],[-80.03,-117.55]],"holes":[]},{"outer":[[-81.03,-118.17],[-81.02,-118.06],[-80.89,-118.16]],"holes":[]}],"neighbors":[]},"JP-01":{"center":[63.79,88.6],"area":1016,"polygons":[{"outer":[[42.19,86.38],[41.98,86.66],[42.1,87.05],[42.01,87.11],[42.14,87.19],[42.17,87.31],[42.1,87.39],[42.2,87.41],[42.33,87.79],[42.19,88],[42.53,87.95],[42.78,88.03],[43,87.95],[43.3,88.14],[43.41,88.38],[43.31,88.47],[43.5,88.51],[43.73,88.44],[43.81,88.28],[43.95,88.31],[44.09,88.06],[44.73,87.55],[44.95,87.58],[44.99,87.43],[45.11,87.42],[45.09,87.27],[45.06,87.33],[45.01,87.3],[45.07,87.18],[45.8,87],[45.98,86.91],[46,86.8],[46.36,86.72],[46.35,86.45],[46.51,86.34],[47.09,86.39],[47.16,86.44],[47.12,86.54],[47.19,86.52],[47.12,86.58],[47.19,86.61],[47.34,86.46],[47.75,86.55],[47.82,86.73],[48.08,86.74],[48.33,86.87],[48.69,86.87],[48.74,86.68],[48.55,86.44],[48.65,86.4],[48.65,86.29],[48.93,86.15],[49.52,86.02],[50.11,85.73],[51.03,86.16],[51.22,86.41],[51.4,86.22],[51.35,86.5],[51.53,86.55],[51.44,86.58],[51.46,86.64],[51.55,86.58],[51.46,86.65],[51.65,86.67],[52.65,87.94],[52.73,88.68],[52.7,89.03],[52.01,90.22],[52.29,91.07],[52.26,91.25],[52.08,91.42],[51.95,91.72],[51.73,92.7],[52.05,93.14],[52.15,93.51],[52.3,93.68],[52.98,94.03],[53.33,94.04],[53.5,94.28],[53.75,94.31],[53.68,94.28],[53.73,94.22],[53.87,94.34],[53.98,94.31],[54.34,94.61],[54.64,95.07],[54.69,95.28],[54.65,95.56],[54.68,95.42],[54.81,95.3],[54.73,95.44],[54.81,95.65],[54.69,95.69],[54.81,95.71],[54.94,96.06],[54.98,96.6],[54.88,97.69],[54.93,98.91],[54.82,99.79],[54.96,99.79],[55.07,99.89],[55.25,100.37],[55.36,100.43],[55.31,100.47],[55.4,100.54],[55.44,100.72],[55.81,101.23],[55.93,101.67],[55.94,102.42],[56,102.69],[56.17,102.98],[56.22,103.43],[56.22,104],[56.1,104.67],[56.16,104.66],[55.79,106.29],[55.71,106.52],[55.67,106.44],[55.69,106.65],[55.12,108.08],[54.24,109.84],[54.06,110.38],[54.08,110.8],[54.51,111.37],[54.56,111.6],[54.48,111.74],[54.67,111.85],[54.9,112.22],[54.92,112.44],[54.72,112.7],[54.7,112.86],[54.78,113.39],[55.18,113.04],[55.15,112.84],[55.13,112.92],[55.19,112.92],[55.19,112.85],[55.36,112.86],[55.42,112.75],[55.59,112.77],[55.76,112.84],[55.79,112.96],[55.99,112.85],[56.3,112.89],[56.68,113.06],[56.93,113.29],[57.07,113.54],[57.01,113.59],[57.08,113.94],[57.2,114.03],[57.2,114.13],[57.63,114.28],[57.87,114.13],[58.03,113.7],[58.43,113.44],[58.69,112.87],[59.91,112.1],[60.91,110.83],[62.27,109.38],[62.93,108.74],[63.15,108.72],[63.09,108.62],[63.18,108.48],[63.43,108.34],[63.49,107.89],[63.93,107.54],[63.87,107.38],[63.99,107.27],[63.96,107.13],[64.03,107.17],[63.94,107.12],[63.96,107.03],[64.23,106.72],[64.39,106.65],[64.63,106.11],[64.8,106.03],[65.41,105.13],[65.95,104.6],[66.11,104.49],[66.2,104.52],[66.2,104.4],[66.63,104.1],[66.7,103.95],[66.92,103.82],[67.16,103.55],[67.25,103.55],[67.41,103.22],[67.61,103.09],[67.86,102.72],[68.4,102.35],[68.57,102.38],[68.57,102.23],[68.76,102.09],[69.99,101.32],[70.13,101.3],[70.22,101.07],[71.34,100.45],[71.54,100.21],[71.42,100.24],[71.49,100.06],[71.58,100.06],[71.59,99.97],[71.84,99.79],[73.95,98.76],[74.06,98.79],[74.92,98.41],[75.57,98.24],[75.57,98.16],[77.18,97.71],[78.33,97.49],[78.64,97.55],[78.76,97.42],[79.65,97.22],[79.95,97.28],[80.03,97.36],[80.16,97.05],[80.11,96.74],[80.21,96.68],[80.14,96.46],[80.47,96.24],[80.38,96.13],[80.48,96.1],[80.57,95.79],[80.99,95.55],[81.91,95.25],[83.2,95.04],[84.07,94.99],[85.39,95.18],[85.49,95.31],[85.77,95.42],[85.76,95.53],[85.91,95.69],[86.51,96.05],[86.75,96.52],[86.84,96.47],[87.14,96.81],[87.27,96.81],[87.28,96.92],[87.35,96.87],[87.52,97.2],[88.05,97.48],[88.15,97.64],[88.52,97.86],[88.54,97.96],[89.24,98.34],[89.56,98.98],[90.1,99.48],[90.2,99.71],[90.35,99.75],[90.49,100.09],[90.6,100.14],[90.72,100.07],[90.68,99.92],[90.79,99.79],[90.76,99.53],[90.94,99.25],[90.94,99.1],[90.75,98.91],[90.75,98.68],[90.57,98.3],[89.89,97.6],[89.7,97.07],[89.75,96.82],[89.69,96.69],[88.75,95.62],[88.31,94.74],[88.27,94.07],[88.19,93.85],[87.97,93.67],[88.04,92.98],[88.3,92.69],[88.77,91.76],[90.45,91.2],[90.7,91.02],[90.77,90.79],[90.69,90.67],[90.19,90.6],[90.33,90.63],[90.11,90.74],[90.31,90.69],[90.33,90.78],[90.68,90.86],[90.66,91.04],[90.47,90.92],[90.61,91.1],[90.57,91.03],[90.56,91.12],[90.35,91.21],[90.28,91.18],[90.32,91.14],[90.08,91.1],[90.17,91.24],[89.98,91.12],[89.92,91.16],[90.02,91.25],[89.71,91.09],[89.96,91.24],[89.97,91.32],[89.34,91.49],[89.25,91.45],[89.33,91.34],[89.27,91.2],[89.5,91.06],[89.45,90.93],[89.56,90.81],[89.53,90.71],[89.69,90.3],[89.69,90.43],[89.75,90.29],[89.93,89.23],[90.07,88.83],[90.46,88.18],[91.23,87.49],[91.37,87.5],[92.16,87.2],[92.46,87.6],[92.44,87.68],[92.98,88.01],[93.07,88.1],[93.02,88.16],[93.43,88.36],[93.69,88.7],[94.38,88.6],[94.49,88.73],[94.62,88.68],[94.73,88.79],[94.8,88.69],[95.31,88.62],[95.2,88.53],[95.25,88.41],[95.04,88.33],[94.69,88.06],[94.72,88.03],[94.54,88.07],[94.47,87.94],[94.4,88.03],[94.24,88.02],[93.98,87.88],[93.94,87.74],[93.78,87.85],[93.48,87.82],[93.28,87.71],[93.31,87.6],[93.17,87.54],[93.1,87.33],[92.96,87.35],[93.03,87.44],[92.89,87.4],[92.7,86.76],[92.78,86.63],[92.52,86.5],[92.57,86.31],[92.51,86.23],[92.31,86.24],[92.31,86.14],[92.46,86.08],[92.42,85.98],[92.19,85.9],[92.16,86],[92.26,86.08],[92.09,86.24],[91.5,86.25],[90.73,86.15],[90.45,86],[90.19,86.06],[89.33,85.63],[89.02,85.8],[88.79,85.74],[88.56,85.59],[88.47,85.43],[88.44,85.19],[88.52,84.97],[88.24,84.83],[88.21,84.54],[87.67,84.35],[87.6,84.24],[87.67,84.13],[87.62,84],[87.32,83.92],[87.12,83.77],[86.68,83.89],[86.62,83.77],[86.44,83.88],[86.18,83.83],[86.12,83.95],[85.96,84.02],[86.01,84.06],[85.95,84.15],[85.74,84.17],[85.81,84.29],[85.75,84.41],[85.96,84.59],[85.67,84.7],[85.42,84.7],[85.22,84.62],[84.9,84.28],[84.67,83.77],[84.92,83.47],[85.29,83.26],[85.25,83.21],[84.62,83.21],[83.78,83.42],[83.02,83.36],[82.8,83.42],[82.38,83.27],[82.04,83.32],[81.94,83.42],[81.53,83.52],[81.45,83.63],[81.18,83.65],[81.28,83.71],[81.19,83.93],[80.97,83.93],[80.97,83.99],[80.91,83.95],[80.81,84.02],[80.72,83.97],[80.67,84.06],[80.34,84.05],[79.07,83.72],[78.65,83.47],[78.05,83.25],[76.97,82.56],[76.22,81.96],[73.79,79.73],[72.15,77.72],[71.84,77.18],[71.12,75.74],[71.26,75.61],[71.15,75.68],[71.13,75.54],[71.06,75.55],[71.08,75.43],[71.12,75.49],[70.95,74.93],[71.09,74.68],[71.07,74.51],[71.22,74.42],[71.22,74.24],[71.03,73.49],[71.09,73.39],[70.95,72.96],[70.99,72.65],[70.95,72.55],[70.81,72.52],[70.75,72.32],[70.55,72.2],[70.45,71.98],[70.29,71.38],[70.38,71.09],[69.55,71.79],[69.49,72.01],[69.26,72.33],[68.56,72.78],[68.04,72.97],[67.61,73.42],[67.31,73.51],[67.2,73.44],[67.06,73.6],[66.73,73.58],[66.16,73.7],[65.7,73.94],[65.74,73.98],[65.61,74.1],[64.76,74.3],[64.39,74.65],[63.92,74.92],[63.6,74.97],[63.2,75.2],[62.94,75.24],[62.61,75.62],[62.2,75.7],[60.93,76.51],[60.14,77.37],[59.65,77.58],[58.98,77.64],[58.92,77.74],[58.51,77.81],[58.4,77.99],[57.18,78.99],[56.53,79.27],[56.48,79.21],[56.46,79.36],[56.32,79.22],[56.13,79.28],[56.17,79.39],[56.09,79.4],[56.06,79.3],[56.08,79.37],[56.01,79.42],[55.5,79.52],[54.81,79.55],[54.66,79.53],[54.61,79.44],[54.83,79.65],[55.32,79.83],[55.29,79.89],[54.7,79.64],[54.59,79.72],[54.54,79.45],[54.47,79.53],[54.08,79.46],[53.03,79.11],[51.92,78.5],[51.69,78.33],[51.66,78.19],[51.68,78.32],[51.64,78.21],[51.57,78.26],[50.54,77.44],[50.35,77.45],[49.91,77.17],[49.28,76.57],[49.07,76.22],[48.96,76.2],[48.88,76.03],[48.74,75.96],[48.57,75.61],[48.03,75.8],[47.87,76.09],[48.07,76.17],[48.1,76.07],[48.15,76.11],[48.17,76.02],[48.26,76.01],[48.25,75.89],[48.34,75.88],[48.41,75.99],[48.36,76.12],[48.62,76.18],[48.31,76.18],[48.41,76.24],[48.38,76.35],[48.27,76.27],[47.74,76.46],[47.72,76.39],[47.58,76.99],[47.32,77.5],[46.95,77.66],[46.6,77.99],[46.4,77.99],[46.4,78.19],[46.46,78.16],[46.46,78.21],[46.32,78.26],[46.35,78.44],[45.85,78.89],[45.74,78.89],[45.71,78.99],[45.11,79.04],[44.49,78.79],[44.02,79.07],[43.78,79],[43.44,79.06],[42.93,78.63],[42.54,78.17],[41.84,76.9],[41.52,75.85],[41.52,75.35],[41.68,74.95],[42.13,74.72],[42.68,74.62],[42.81,74.42],[43.26,74.14],[43.33,73.99],[43.67,73.77],[43.82,73.56],[44.17,73.36],[44.54,73.3],[45.2,73.54],[45.52,73.51],[45.71,73.67],[46.2,73.4],[46.35,73.02],[46.63,72.92],[46.64,72.67],[46.8,72.42],[47.63,71.83],[47.93,71.26],[48.06,71.24],[48.16,70.99],[48.65,70.72],[49.07,70.71],[49.62,70.49],[49.69,70.38],[49.99,70.25],[49.93,70.17],[49.97,69.97],[50.32,69.81],[50.35,69.63],[50.05,69.41],[49.61,69.43],[49.45,69.15],[49.32,69.09],[49.27,68.9],[49.05,68.81],[49.05,68.71],[48.89,68.73],[48.83,68.62],[48.71,68.67],[48.6,68.58],[48.22,68.52],[48.06,68.59],[48.01,68.72],[47.79,68.88],[46.49,69.28],[45.99,69.22],[45.81,69.04],[45.85,68.94],[45.65,68.88],[45.56,69.08],[45.65,69.41],[45.77,69.2],[45.89,69.36],[45.89,69.52],[45.74,69.62],[45.78,69.68],[45.46,69.85],[45.03,69.79],[44.87,69.66],[44.67,68.9],[44.28,68.73],[43.95,68.41],[43.32,68.37],[43.14,68.2],[43,67.24],[43.02,66.75],[43.1,66.64],[43,66.42],[42.8,66.2],[42.35,66.18],[42.22,66.07],[42.11,66.09],[41.34,65.76],[41.32,65.59],[41.22,65.55],[40.93,64.92],[40.75,64.77],[40.25,65.14],[40,65.16],[39.73,65.1],[39.69,65.02],[39.22,65.35],[38.82,66.46],[38.69,66.61],[38.67,67.3],[38.86,67.82],[38.92,68.3],[39.49,69.13],[39.51,69.65],[39.76,69.72],[39.89,69.66],[40.02,69.88],[40.06,70.26],[40,70.38],[39.9,70.36],[39.94,70.45],[40.01,70.46],[39.95,70.42],[40,70.4],[40.11,70.46],[40.2,70.99],[40.02,72],[39.82,72.09],[39.76,72.41],[39.64,72.44],[39.67,72.51],[39.49,72.83],[39.06,73.37],[38.71,73.55],[38.08,73.59],[37.82,74.2],[37.69,74.3],[37.64,74.53],[37.51,74.63],[37.03,74.65],[37.01,74.75],[36.85,74.77],[36.64,75.11],[36.75,75.3],[36.56,75.73],[36.7,76.23],[36.85,76.28],[37.03,76.49],[37.34,77.19],[37.3,77.47],[37.41,77.59],[37.31,77.99],[37.34,78.34],[37.11,79.32],[37.31,79.52],[37.55,79.98],[38.11,80.26],[38.73,80.3],[38.92,80.24],[39.28,80.33],[39.47,80.48],[39.54,80.73],[40.23,81.05],[40.35,81.48],[40.64,81.93],[40.82,81.71],[41.11,81.56],[41.22,81.22],[41.52,81.22],[41.79,81.33],[41.84,81.55],[41.79,81.94],[42.2,82.29],[42.31,82.53],[42.39,82.53],[42.62,83.07],[42.73,83.09],[42.88,83.31],[43.89,83.89],[43.96,84.03],[43.95,84.36],[43.75,84.4],[43.77,84.45],[43.73,84.39],[43.77,84.51],[43.64,84.78],[43.34,85.02],[43.29,85.26],[43.2,85.3],[43.13,85.54],[42.98,85.64],[43.01,85.7],[42.33,86.15]],"holes":[]},{"outer":[[50.02,109.82],[49.89,109.99],[49.9,110.18],[49.77,110.23],[49.92,110.33],[49.83,110.56],[50.47,111.12],[50.73,110.94],[50.8,110.96],[50.75,110.85],[50.81,110.81],[51.1,110.76],[51.15,110.83],[51.48,110.58],[51.69,110.2],[51.75,109.8],[51.4,109.49],[51.33,109.32],[50.85,109.16],[50.21,109.59]],"holes":[]},{"outer":[[33.07,73.99],[33.07,74.16],[33.35,74.59],[33.62,74.59],[34.33,74.79],[34.55,75.03],[34.57,74.72],[34.14,74.12],[34.2,73.85],[34.03,73.17],[33.84,72.89],[33.54,72.8],[33.5,72.62],[33.43,72.77],[33.21,72.86],[33.23,73.65]],"holes":[]},{"outer":[[49.17,113.12],[49.07,112.67],[49.12,112.24],[49.02,112.07],[49.1,111.83],[48.97,111.56],[48.99,111.34],[48.81,111.28],[48.68,111.41],[48.79,111.49],[48.76,111.72],[48.56,111.94],[48.54,112.22],[48.38,112.56],[48.45,112.64],[48.39,112.78],[48.46,112.9],[48.37,112.99],[48.49,113.09],[48.37,113.22],[48.22,113.26],[48.32,113.37],[48.23,113.43],[48.22,113.57],[48.46,113.26],[48.66,113.2],[48.91,113.32],[48.87,113.53],[49.02,113.41]],"holes":[]},{"outer":[[88.58,84.93],[88.48,84.88],[88.55,84.99],[88.93,85.01],[89.05,84.92],[88.9,84.93],[88.84,84.84],[88.59,84.81]],"holes":[]}],"neighbors":[]},"JP-35":{"center":[-43.17,-21.46],"area":68.5,"polygons":[{"outer":[[-38.17,-18.39],[-38.05,-18.68],[-38.17,-19.01],[-38.11,-19.17],[-38.16,-19.31],[-38.08,-19.35],[-38.16,-19.72],[-38.01,-19.71],[-37.85,-19.86],[-37.79,-20.06],[-37.6,-20],[-37.63,-20.44],[-37.47,-20.58],[-37.54,-20.74],[-37.41,-20.92],[-37.43,-21.16],[-37.31,-21.25],[-37.17,-21.2],[-37.16,-21.3],[-36.84,-21.26],[-36.94,-21.55],[-36.45,-21.47],[-36.6,-21.75],[-36.53,-21.72],[-36.59,-21.78],[-36.46,-21.87],[-36.44,-22.01],[-36.42,-21.96],[-36.49,-22.06],[-36.38,-22.1],[-36.43,-22.4],[-36.33,-22.42],[-36.54,-22.42],[-36.57,-22.48],[-36.67,-22.43],[-36.9,-22.58],[-36.85,-22.55],[-36.89,-22.69],[-36.78,-23],[-36.8,-23.34],[-36.68,-23.52],[-36.76,-23.97],[-37.04,-24.46],[-37.59,-24.51],[-37.62,-24.63],[-37.69,-24.59],[-37.55,-25.08],[-37.59,-25.34],[-37.3,-25.68],[-37.3,-25.87],[-37.48,-26.02],[-37.71,-26],[-37.74,-25.67],[-37.67,-25.49],[-38.07,-25.3],[-38.12,-25.13],[-38.4,-25.1],[-38.28,-24.96],[-38.33,-24.93],[-38.32,-25.01],[-38.58,-25.18],[-39.01,-24.85],[-39.13,-24.93],[-39.07,-24.99],[-39.17,-24.98],[-39.2,-24.87],[-39.13,-24.83],[-39.22,-24.63],[-39.45,-24.63],[-39.53,-24.57],[-39.52,-24.45],[-39.57,-24.56],[-39.66,-24.36],[-39.97,-24.23],[-40.04,-24.12],[-40.18,-24.14],[-40.08,-24.01],[-40.16,-23.91],[-40.22,-23.98],[-40.18,-23.88],[-40.29,-23.94],[-40.24,-23.82],[-40.27,-23.9],[-40.4,-23.89],[-40.36,-23.77],[-40.59,-24.08],[-40.83,-24.15],[-40.79,-24.22],[-40.61,-24.21],[-40.63,-24.29],[-40.56,-24.29],[-40.62,-24.37],[-40.79,-24.27],[-40.99,-24.31],[-41.06,-24.23],[-40.9,-24.15],[-40.94,-24.06],[-40.79,-23.85],[-40.66,-23.81],[-40.63,-23.73],[-40.53,-23.75],[-40.51,-23.65],[-40.57,-23.67],[-40.75,-23.48],[-40.89,-23.7],[-40.96,-23.67],[-40.77,-23.43],[-40.84,-23.39],[-40.8,-23.29],[-40.88,-23.36],[-40.95,-23.34],[-40.94,-23.26],[-40.97,-23.36],[-41.04,-23.3],[-41.11,-23.36],[-41.13,-23.29],[-41.18,-23.42],[-41.29,-23.45],[-41.36,-23.34],[-41.15,-23.19],[-41.31,-23.21],[-41.34,-23.13],[-41.37,-23.26],[-41.65,-23.28],[-41.77,-23.44],[-41.95,-23.35],[-41.97,-23.49],[-42.28,-23.56],[-42.29,-23.45],[-42.38,-23.44],[-42.62,-23.75],[-42.72,-23.54],[-43.29,-24.03],[-43.43,-24.01],[-43.46,-23.91],[-43.6,-23.96],[-43.53,-23.83],[-43.6,-23.72],[-43.8,-23.62],[-43.84,-23.66],[-43.94,-23.55],[-44.03,-23.7],[-43.88,-23.86],[-44.12,-23.95],[-44.06,-24.14],[-44.19,-24.06],[-44.29,-24.21],[-44.33,-24.12],[-44.42,-24.13],[-44.34,-24.03],[-44.45,-23.81],[-44.7,-24.18],[-44.72,-24.03],[-44.64,-24.02],[-44.61,-23.84],[-44.5,-23.75],[-44.71,-23.69],[-44.67,-23.41],[-44.77,-23.4],[-44.79,-23.62],[-44.94,-23.67],[-44.82,-23.73],[-44.87,-23.9],[-45.01,-24.03],[-45.04,-24.17],[-45.17,-24.21],[-45.08,-24.41],[-45.34,-24.58],[-45.48,-24.56],[-45.94,-24.93],[-46.12,-24.87],[-46.09,-24.76],[-46.28,-24.88],[-46.27,-24.76],[-46.12,-24.69],[-46.22,-24.58],[-46.3,-24.75],[-46.45,-24.76],[-46.28,-24.55],[-46.36,-24.62],[-46.31,-24.42],[-46.37,-24.61],[-46.5,-24.59],[-46.5,-24.67],[-46.75,-24.73],[-46.74,-24.82],[-46.81,-24.82],[-47.01,-24.56],[-47,-24.47],[-46.89,-24.44],[-46.98,-24.38],[-46.86,-24.37],[-46.91,-24.34],[-46.85,-24.3],[-46.98,-24.31],[-46.92,-24.25],[-47.12,-24.06],[-47.08,-23.95],[-47.24,-23.96],[-47.19,-24.09],[-47.24,-24.1],[-47.57,-23.6],[-48.08,-23.49],[-48.12,-23.31],[-48.18,-23.32],[-48.24,-23.53],[-48.51,-23.79],[-48.48,-23.96],[-48.63,-24.04],[-48.58,-24.13],[-49.14,-24.61],[-49.27,-24.63],[-49.24,-24.74],[-49.36,-24.73],[-49.32,-24.57],[-49.46,-24.55],[-49.35,-24.25],[-49.43,-24.09],[-49.35,-23.77],[-49.48,-23.69],[-49.37,-23.48],[-49.4,-23.29],[-49.56,-23.15],[-49.62,-23.22],[-49.9,-22.67],[-49.84,-22.36],[-49.65,-22.3],[-49.65,-22.37],[-49.54,-22.37],[-49.47,-22.23],[-49.55,-22.16],[-49.47,-22.17],[-49.26,-21.96],[-49.21,-21.51],[-49.35,-21.42],[-49.31,-21.11],[-49.83,-20.55],[-49.69,-20.46],[-49.65,-20.26],[-49.58,-20.28],[-49.61,-20.19],[-49.54,-20.19],[-49.6,-20.17],[-49.53,-20.1],[-49.59,-20.11],[-49.61,-19.87],[-49.49,-19.76],[-49.5,-19.64],[-49.38,-19.78],[-49.3,-19.76],[-49.24,-19.9],[-49.17,-19.77],[-48.93,-19.73],[-48.54,-19.51],[-48.19,-19.55],[-48.21,-19.38],[-48.34,-19.31],[-48.39,-19.14],[-48.52,-19.22],[-48.74,-19.21],[-48.81,-19.11],[-48.94,-19.11],[-49.03,-19.16],[-48.98,-19.33],[-49.2,-19.29],[-49.15,-19.16],[-48.94,-19.06],[-48.92,-18.87],[-48.8,-18.82],[-48.81,-18.69],[-48.51,-18.86],[-48.5,-19.02],[-48.37,-19.06],[-48.08,-19.07],[-47.82,-18.91],[-47.59,-18.96],[-47.45,-19.09],[-47.26,-18.99],[-47.21,-19.31],[-47.03,-19.53],[-46.71,-19.43],[-46.61,-19.23],[-46.51,-19.44],[-46.55,-19.5],[-46.46,-19.55],[-46.36,-19.45],[-46.36,-19.28],[-46.13,-19.42],[-46.05,-19.32],[-46,-19.39],[-45.87,-19.32],[-45.71,-19.44],[-45.57,-19.41],[-45.38,-19.29],[-45.27,-18.98],[-45.09,-19.07],[-44.93,-19.02],[-44.86,-19.1],[-44.92,-19.03],[-44.88,-18.93],[-44.74,-18.99],[-44.65,-18.86],[-44.5,-18.87],[-44.57,-18.8],[-44.46,-18.68],[-44.67,-18.64],[-44.69,-18.48],[-44.5,-18.61],[-44.32,-18.4],[-44.35,-18.33],[-44.2,-18.28],[-44.26,-18.2],[-44.14,-18.23],[-44.06,-18.17],[-44.01,-17.99],[-44.17,-17.92],[-44.12,-17.69],[-44.01,-17.54],[-43.96,-17.61],[-43.67,-17.6],[-43.5,-17.31],[-43.31,-17.24],[-43.16,-17.04],[-43.19,-16.88],[-43.1,-16.58],[-42.91,-16.56],[-42.92,-16.49],[-42.82,-16.57],[-42.69,-16.52],[-42.69,-16.39],[-42.79,-16.46],[-42.82,-16.4],[-42.68,-16.06],[-42.59,-16],[-42.38,-16.03],[-42.29,-16.13],[-42.34,-16.25],[-42.23,-16.31],[-42.27,-16.16],[-41.99,-16.02],[-42.06,-15.89],[-41.97,-15.92],[-41.84,-15.83],[-41.9,-15.97],[-41.74,-16.21],[-41.8,-16.55],[-41.57,-16.64],[-41.55,-17],[-41.48,-17.08],[-41.62,-17.25],[-41.72,-17.22],[-41.74,-17.55],[-41.68,-17.6],[-42.06,-17.95],[-41.92,-18.08],[-41.92,-18.25],[-41.75,-18.28],[-41.77,-18.78],[-41.38,-18.86],[-41.21,-18.72],[-41.15,-18.8],[-40.83,-18.77],[-40.92,-19.2],[-41.13,-19.43],[-41.11,-19.63],[-40.99,-19.76],[-41,-20],[-40.81,-20.08],[-40.8,-20.19],[-40.58,-20.37],[-40.47,-20.37],[-40.44,-20.27],[-40.19,-20.34],[-39.99,-20.3],[-39.92,-20.07],[-39.81,-20.18],[-39.62,-19.94],[-39.36,-20.12],[-39.23,-20.32],[-39.08,-19.9],[-38.7,-19.54],[-38.7,-19.41],[-38.93,-19.04],[-38.86,-18.87],[-38.68,-18.75],[-38.68,-18.57],[-38.59,-18.45],[-38.45,-18.37]],"holes":[]},{"outer":[[-37.15,-24.89],[-37,-24.79],[-37.04,-24.56],[-36.84,-24.61],[-36.77,-24.43],[-36.6,-24.49],[-36.56,-24.39],[-36.28,-24.62],[-36.06,-24.54],[-35.91,-24.95],[-35.8,-25.02],[-35.73,-24.93],[-35.76,-25.13],[-35.59,-25.18],[-35.4,-25.11],[-35.4,-24.99],[-35.24,-24.86],[-34.93,-24.86],[-34.93,-24.71],[-34.78,-24.56],[-34.57,-24.58],[-34.51,-24.7],[-34.25,-24.6],[-34.54,-24.87],[-34.61,-24.81],[-34.74,-24.9],[-34.87,-25.08],[-34.96,-24.99],[-35.04,-25.06],[-35.19,-25.03],[-35.32,-25.25],[-35.22,-25.66],[-35.33,-25.67],[-35.46,-25.56],[-35.61,-25.71],[-35.68,-25.63],[-35.57,-25.39],[-35.66,-25.42],[-35.68,-25.3],[-35.91,-25.24],[-36.02,-25.31],[-36.03,-25.17],[-36.23,-25.32],[-36.23,-25.48],[-36.12,-25.55],[-36.27,-25.57],[-36.34,-25.46],[-36.7,-25.5],[-36.81,-25.72],[-36.9,-25.56],[-36.85,-25.45],[-37.12,-25.27]],"holes":[]},{"outer":[[-46.4,-18.85],[-46.09,-18.74],[-46.02,-19],[-46.13,-18.89],[-46.38,-19],[-46.34,-18.86],[-46.52,-19.05],[-46.46,-19.19],[-46.71,-19.22],[-46.86,-19.1],[-46.87,-18.82],[-46.74,-18.92]],"holes":[]},{"outer":[[-49.71,-24.67],[-49.76,-24.64],[-49.68,-24.56],[-49.57,-24.68],[-49.38,-24.56],[-49.39,-24.69],[-49.27,-24.76],[-49.24,-24.89],[-49.28,-25.03],[-49.48,-25.03],[-49.41,-24.89],[-49.52,-24.94],[-49.58,-24.73]],"holes":[]},{"outer":[[-49.83,-19.65],[-49.82,-19.51],[-49.73,-19.58],[-49.73,-19.76],[-49.91,-19.76],[-50.02,-19.91],[-50.09,-19.86],[-50.1,-19.73],[-49.93,-19.74]],"holes":[]},{"outer":[[-48.41,-23.86],[-48.49,-23.8],[-48.42,-23.68],[-48.34,-23.76]],"holes":[]}],"neighbors":["JP-32","JP-34"]}}`)},{K:ca,LON0:la,LAT0:ua,COS:da}=sa.proj,fa=(sa.bounds.minX+sa.bounds.maxX)/2,pa=(sa.bounds.minY+sa.bounds.maxY)/2,ma=Math.max(sa.bounds.maxX-sa.bounds.minX,sa.bounds.maxY-sa.bounds.minY),ha=1.1,ga=.18,_a=1.28,va=(e,t)=>[(t-la)*da*ca,(e-ua)*ca],ya=(e,t)=>[t/ca+ua,e/(da*ca)+la],ba=(e,t,n=0,r=new P)=>r.set(e-fa,n,-(t-pa)),xa=(e,t,n=0,r)=>{let[i,a]=va(e,t);return ba(i,a,n,r)},Sa={};for(let[e,t]of Object.entries(sa.prefs)){let n=Sa[e]=[1/0,-1/0,1/0,-1/0];for(let{outer:e}of t.polygons)for(let[t,r]of e)t<n[0]&&(n[0]=t),t>n[1]&&(n[1]=t),r<n[2]&&(n[2]=r),r>n[3]&&(n[3]=r)}var Ca=(e,t,n)=>{let r=sa.prefs[e],i=Sa[e];if(!r||t<i[0]||t>i[1]||n<i[2]||n>i[3])return!1;for(let e of r.polygons){let r=!1;for(let i of[e.outer,...e.holes])for(let e=0,a=i.length-1;e<i.length;a=e++){let[o,s]=i[e],[c,l]=i[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}if(r)return!0}return!1},wa=(e,t)=>Object.keys(sa.prefs).find(n=>Ca(n,e,t))??null,Ta=e=>{let t=sa.prefs[e].polygons[0].outer,n=t.map(e=>e[0]),r=t.map(e=>e[1]);return Math.max(Math.max(...n)-Math.min(...n),Math.max(...r)-Math.min(...r))},Ea=e=>{let t=sa.prefs[e].polygons[0].outer,n=t.map(e=>e[0]),r=t.map(e=>e[1]);return{minX:Math.min(...n),maxX:Math.max(...n),minY:Math.min(...r),maxY:Math.max(...r)}},Da=e.map(([e,t,n,r])=>{let i=xa(e,t);return new O(i.x,i.z,n,r)}),Oa={uSnow:{value:0},uSnowBlobs:{value:Da},uGround:{value:new V(`#ffffff`)}},ka=`uniform float uSnow; uniform vec4 uSnowBlobs[${Da.length}];
float snowField(vec2 p) { float s = 0.0;
  for (int i = 0; i < ${Da.length}; i++) { vec4 b = uSnowBlobs[i]; s = max(s, b.w * (1.0 - smoothstep(0.6, 1.5, distance(p, b.xy) / b.z))); }
  return s * uSnow; }`,Aa=`uniform vec3 uGround; ${ka}`,ja=Ve.smoothstep,Ma=(e,t)=>Da.reduce((n,r)=>Math.max(n,r.w*(1-ja(Math.hypot(e-r.x,t-r.y)/r.z,.6,1.5))),0)*Oa.uSnow.value,Na={value:-1},Pa=e=>{let n=e.onBeforeCompile;return e.onBeforeCompile=(r,i)=>{n.call(e,r,i),Object.assign(r.uniforms,{uSnow:Oa.uSnow,uSnowBlobs:Oa.uSnowBlobs,uSnowFix:Na}),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>\nattribute float snow; uniform float uSnowFix; varying float vSnow;\n${ka}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vSnow = 0.0;
  if (snow > 0.0) {
    if (uSnowFix >= 0.0) vSnow = snow * uSnowFix;
    else if (uSnow > 0.0) { vec4 sp = vec4(position, 1.0);
#ifdef USE_INSTANCING
      sp = instanceMatrix * sp;
#endif
      float f = snowField((modelMatrix * sp).xz); vSnow = snow * smoothstep(0.38, 0.5, f) * (0.7 + 0.3 * smoothstep(0.5, 0.9, f)); }
  }`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vSnow;`).replace(`#include <color_fragment>`,`#include <color_fragment>
  vec3 snowN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
  float snowUp = smoothstep(0.15, 0.55, dot(snowN, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.89, 0.93), vSnow * snowUp * ${t.toFixed(2)});`)},e.customProgramCacheKey=()=>`jp3d-snow`,e},Fa=[[`ghibli`,`anime`],[`manga`,`anime`],[`city`,`city`],[`castle`,`classic-build`],[`pagoda`,`classic-build`],[`torii`,`classic-build`],[`temple`,`classic-build`],[`shrine`,`classic-build`],[`gate`,`classic-build`],[`tower`,`classic-city`],[`skyscraper`,`classic-city`],[`ferriswheel`,`classic-city`],[`buddha`,`classic-city`],[`dam`,`classic-city`],[`whaleshark`,`classic-city`],[`animal`,`classic-city`],[`deer`,`classic-city`],[`dunes`,`classic-city`],[`sandbar`,`classic-city`],[`rocket`,`classic-city`],[`snowwall`,`classic-city`],[`ruin-dome`,`classic-city`],[`starfort`,`classic-city`],[`bamboo`,`classic-city`],[`mountain`,`classic-nature`],[`waterfall`,`classic-nature`],[`gorge`,`classic-nature`],[`bridge`,`classic-nature`],[`lighthouse`,`classic-nature`],[`garden`,`classic-nature`],[`islands`,`classic-nature`],[`beach`,`classic-nature`],[`tree`,`classic-nature`],[`flowers`,`classic-nature`],[`rocks`,`classic-nature`],[`terraces`,`classic-nature`],[`ropeway`,`classic-nature`],[`street`,`classic-town`],[`gassho`,`classic-town`],[`market`,`classic-town`],[`onsen`,`classic-town`],[`warehouse`,`classic-town`],[`western`,`classic-town`],[`museum`,`classic-town`],[`station`,`classic-town`],[`balloon`,`extra`],[`waraji`,`extra`],[`kites`,`extra`],[`rite`,`fest-special`],[`dashi`,`fest-special`],[`fire`,`fire`],[`mikoshi`,`fire`],[`float`,`floats`],[`nebuta`,`floats`],[`kanto`,`floats`],[`tanabata`,`floats`],[`ride`,`journey`],[`mbRice`,`meibutsu`],[`mbSushi`,`meibutsu`],[`mbNoodle`,`meibutsu`],[`mbMeat`,`meibutsu`],[`mbSeafood`,`meibutsu`],[`mbCrab`,`meibutsu`],[`mbSweets`,`meibutsu`],[`mbFruit`,`meibutsu`],[`mbDrink`,`meibutsu`],[`mbGrill`,`meibutsu`],[`meishor6`,`meisho-r6`],[`gallery`,`museums`],[`oldhall`,`oldhall`],[`wrightschool`,`oldhall`],[`mangahouse`,`oldhall`],[`park`,`parks`],[`odori`,`people`],[`procession`,`people`],[`boat`,`people`],[`crowd`,`people`],[`kiyomizu`,`signature`],[`kinkaku`,`signature`],[`toshogu`,`signature`],[`kappabashi`,`signature`],[`byodoin`,`signature`],[`todaiji`,`signature`],[`izumo`,`signature`],[`isejingu`,`signature`],[`himeji`,`signature`],[`shuri`,`signature`],[`dotonbori`,`signature`],[`scramble`,`signature`],[`dogo`,`signature`],[`ginzan`,`signature`],[`cliffhall`,`signature`],[`kintaikyo`,`signature`],[`fujisan`,`signature`],[`motonosumi`,`signature`],[`juhyo`,`signature`],[`jigoku`,`signature`],[`uzushio`,`signature`],[`yubatake`,`signature2`],[`okama`,`signature2`],[`aoike`,`signature2`],[`nachi`,`signature2`],[`takachiho`,`signature2`],[`skycastle`,`signature2`],[`jomonsugi`,`signature2`],[`kouri`,`signature2`],[`manzamo`,`signature2`],[`dinomuseum`,`signature2`],[`metasequoia`,`signature2`],[`kurashiki`,`signature2`],[`hidatakayama`,`signature2`],[`tomita`,`signature2`],[`meijijingu`,`signature2`],[`dazaifu`,`signature2`],[`heiwa`,`signature2`],[`chureito`,`signature2`],[`nijo`,`signature2`],[`kumano`,`signature2`],[`breakwater`,`signature3`],[`jomon`,`signature3`],[`osorezan`,`signature3`],[`konjikido`,`signature3`],[`cave`,`signature3`],[`udo`,`signature3`],[`zuihoden`,`signature3`],[`sazaedo`,`signature3`],[`quarry`,`signature3`],[`warship`,`signature3`],[`moomin`,`signature3`],[`nokogiri`,`signature3`],[`mine`,`signature3`],[`eiheiji`,`signature3`],[`saruhashi`,`signature3`],[`mosaic`,`signature3`],[`kifune`,`signature3`],[`sumiyoshi`,`signature3`],[`dolmen`,`signature3`],[`kibitsu`,`signature3`],[`itsukushima`,`signature3`],[`church`,`signature3`],[`yutoku`,`signature3`],[`naminoue`,`signature3`],[`onogame`,`signature3`],[`akiba`,`signature4`],[`katsuren`,`signature4`],[`causeway`,`signature4`],[`greatginkgo`,`signature4`],[`outlet`,`signature4`],[`greattree`,`signature5`],[`funaya`,`signature5`],[`lionhall`,`signature5`],[`nehan`,`signature5`],[`skytorii`,`signature5`],[`gunkanjima`,`signature5`],[`aqueduct`,`signature5`],[`taketomi`,`signature5`],[`stonevillage`,`signature5`],[`theater`,`signature5`],[`mirrorfloor`,`signature5`],[`kukurizaru`,`signature5`],[`pillars`,`signature5`],[`ruinbridge`,`signature5`],[`heartwindow`,`signature5`],[`moai`,`signature5`],[`kasamori`,`signature5`],[`seacliffhall`,`signature5`],[`statues`,`signature5`],[`sailship`,`signature5`],[`karstpeaks`,`signature5`],[`islandpals`,`signature5`],[`ruralstation`,`signature5`],[`windfarm`,`signature5`],[`incline`,`signature5`],[`brickchurch`,`signature5`],[`magaibutsu`,`signature5`],[`utaki`,`signature5`],[`swanlake`,`signature5`],[`flamingo`,`signature5`],[`tacoshop`,`signature5`],[`southstation`,`signature5`],[`hanabishrine`,`signature5`],[`isle`,`signature6`],[`twinvine`,`signature6`],[`parkbridge`,`signature6`],[`coastroad`,`signature6`],[`crosscove`,`signature6`],[`whiteterrace`,`signature6`],[`longfootbath`,`signature6`],[`genbudo`,`signature6`],[`niko`,`signature6`],[`cavehall`,`signature6`],[`wavewall`,`signature6`],[`hanko`,`signature6`],[`carrottower`,`signature6`],[`islandchurch`,`signature6`],[`toriipath`,`signature6`],[`meisho`,`signature7`],[`ski`,`ski-resort`],[`hanabi`,`sky`],[`snowfest`,`sky`],[`illumi`,`sky`],[`airport`,`transit`],[`hub`,`transit`],[`port`,`transit`],[`lightup`,`winter-lights`],[`yukidoro`,`winter-lights`]],Ia=Object.assign({"./accents.js":()=>n(()=>import(`./accents-DVyvzAB7.js`).then(e=>e.default),__vite__mapDeps([0,1,2,3,4]),import.meta.url),"./anime.js":()=>n(()=>import(`./anime-D3LkP1y7.js`).then(e=>e.default),__vite__mapDeps([5,3]),import.meta.url),"./city.js":()=>n(()=>import(`./city--aOBGb6l.js`).then(e=>e.default),__vite__mapDeps([6,3,7,2]),import.meta.url),"./classic-build.js":()=>n(()=>import(`./classic-build-DrTla4hO.js`).then(e=>e.default),__vite__mapDeps([8,4,3,2,9,10,11,12]),import.meta.url),"./classic-city.js":()=>n(()=>import(`./classic-city-CEXrrSqQ.js`).then(e=>e.default),__vite__mapDeps([13,3,2]),import.meta.url),"./classic-nature.js":()=>n(()=>import(`./classic-nature-v9WOmsWm.js`).then(e=>e.default),__vite__mapDeps([14,3,2,15,12]),import.meta.url),"./classic-town.js":()=>n(()=>import(`./classic-town-Bbkct30c.js`).then(e=>e.default),__vite__mapDeps([16,3,17,2,18,19,12]),import.meta.url),"./extra.js":()=>n(()=>import(`./extra-DmKbg-jB.js`).then(e=>e.default),__vite__mapDeps([20,3]),import.meta.url),"./fest-scene.js":()=>n(()=>import(`./fest-scene-JuSq5wRL.js`).then(e=>e.default),__vite__mapDeps([21,7,3,2]),import.meta.url),"./fest-special.js":()=>n(()=>import(`./fest-special-CmZDJvSZ.js`).then(e=>e.default),__vite__mapDeps([22,3,2]),import.meta.url),"./fire.js":()=>n(()=>import(`./fire-Cmf3TXYI.js`).then(e=>e.default),__vite__mapDeps([23,3]),import.meta.url),"./floats.js":()=>n(()=>import(`./floats-COJ8Z43i.js`).then(e=>e.default),__vite__mapDeps([24,3]),import.meta.url),"./garden-plan.js":()=>n(()=>import(`./garden-plan-BdseFDqd.js`).then(e=>e.default),__vite__mapDeps([25,15,3,2]),import.meta.url),"./journey.js":()=>n(()=>import(`./journey-R0_QNgTr.js`).then(e=>e.default),__vite__mapDeps([26,3]),import.meta.url),"./meibutsu.js":()=>n(()=>import(`./meibutsu-1kc1e3hL.js`).then(e=>e.default),__vite__mapDeps([27,3]),import.meta.url),"./meisho-r5.js":()=>n(()=>import(`./meisho-r5-DytcAvCL.js`).then(e=>e.default),__vite__mapDeps([28,12,3,2]),import.meta.url),"./meisho-r6.js":()=>n(()=>import(`./meisho-r6-WQe4TW8L.js`).then(e=>e.default),__vite__mapDeps([29,3,2]),import.meta.url),"./museums.js":()=>n(()=>import(`./museums-B7h4K29r.js`).then(e=>e.default),__vite__mapDeps([30,3,2]),import.meta.url),"./oldhall.js":()=>n(()=>import(`./oldhall-N6p-wbAw.js`).then(e=>e.default),__vite__mapDeps([31,3,2]),import.meta.url),"./onsen-plan.js":()=>n(()=>import(`./onsen-plan-DyY76Itd.js`).then(e=>e.default),__vite__mapDeps([32,17,3,2]),import.meta.url),"./onsen-street-plan.js":()=>n(()=>import(`./onsen-street-plan-AVxDOhm1.js`).then(e=>e.default),__vite__mapDeps([33,19,3,2]),import.meta.url),"./parks.js":()=>n(()=>import(`./parks-DZXXkceu.js`).then(e=>e.default),__vite__mapDeps([34,3]),import.meta.url),"./parts.js":()=>n(()=>import(`./parts-CsKwWhsy.js`).then(e=>e.default),__vite__mapDeps([35,2,3]),import.meta.url),"./people.js":()=>n(()=>import(`./people-BmyLNfRH.js`).then(e=>e.default),__vite__mapDeps([36,3]),import.meta.url),"./shrine-look.js":()=>n(()=>import(`./shrine-look-DdKE6BRK.js`).then(e=>e.default),__vite__mapDeps([37,10]),import.meta.url),"./shrine-plan.js":()=>n(()=>import(`./shrine-plan-D_DQYbqh.js`).then(e=>e.default),__vite__mapDeps([38,9,3,2,10,4]),import.meta.url),"./sights.js":()=>n(()=>import(`./sights-BdfKchns.js`).then(e=>e.default),__vite__mapDeps([39,4,3,2]),import.meta.url),"./signature.js":()=>n(()=>import(`./signature-Ccr6Gl4r.js`).then(e=>e.default),__vite__mapDeps([40,3]),import.meta.url),"./signature2.js":()=>n(()=>import(`./signature2-CnTDegX1.js`).then(e=>e.default),__vite__mapDeps([41,3,2]),import.meta.url),"./signature3.js":()=>n(()=>import(`./signature3-BZU-WxNa.js`).then(e=>e.default),__vite__mapDeps([42,3,2]),import.meta.url),"./signature4.js":()=>n(()=>import(`./signature4-BhzWGsDM.js`).then(e=>e.default),__vite__mapDeps([43,2,3]),import.meta.url),"./signature5.js":()=>n(()=>import(`./signature5-DvUbdGpr.js`).then(e=>e.default),__vite__mapDeps([44,2,3]),import.meta.url),"./signature6.js":()=>n(()=>import(`./signature6-bnRQSlP1.js`).then(e=>e.default),__vite__mapDeps([45,3,2]),import.meta.url),"./signature7.js":()=>n(()=>import(`./signature7-_jMbsCLX.js`).then(e=>e.default),__vite__mapDeps([46,3,2]),import.meta.url),"./ski-resort.js":()=>n(()=>import(`./ski-resort-9Lp3DoJy.js`).then(e=>e.default),__vite__mapDeps([47,3,2]),import.meta.url),"./sky.js":()=>n(()=>import(`./sky-B9Lv4T0r.js`).then(e=>e.default),__vite__mapDeps([48,3,7,2]),import.meta.url),"./station-kit.js":()=>n(()=>import(`./station-kit-o-8EnkXn.js`).then(e=>e.default),__vite__mapDeps([49,50,3]),import.meta.url),"./street-plan.js":()=>n(()=>import(`./street-plan-C2INojtF.js`).then(e=>e.default),__vite__mapDeps([51,18,3,2]),import.meta.url),"./temple-plan.js":()=>n(()=>import(`./temple-plan-CVbmExv7.js`).then(e=>e.default),__vite__mapDeps([52,11,2,3,4]),import.meta.url),"./transit-city.js":()=>n(()=>import(`./transit-city-BfCG_Fxn.js`).then(e=>e.default),__vite__mapDeps([53,54,3,1,2,4,50]),import.meta.url),"./transit-port.js":()=>n(()=>import(`./transit-port-8nw8HpFM.js`).then(e=>e.default),__vite__mapDeps([55,56,3]),import.meta.url),"./transit.js":()=>n(()=>import(`./transit-Dyp6fVix.js`).then(e=>e.default),__vite__mapDeps([57,3,54,1,2,4,50,56]),import.meta.url),"./winter-lights.js":()=>n(()=>import(`./winter-lights-eWU6Hqt0.js`).then(e=>e.default),__vite__mapDeps([58,3,2,7]),import.meta.url)}),La,Ra=0;async function za(e){let t;{La??=fetch(new URL(`model-chunks.json`,document.baseURI)).then(e=>{if(!e.ok)throw Error(`模型分包清單：${e.status}`);return e.json()}).catch(e=>{throw La=null,e});let n=(await La)[`src/models-fest/${e}.js`];if(!n)throw Error(`找不到模型分包：${e}`);t=new URL(n.file,document.baseURI)}return t.searchParams.set(`retry`,++Ra),(await import(t.href)).default}async function Ba(e){let t=Ia[`./${e}.js`];if(!t)throw Error(`找不到模型工廠：${e}`);try{return await t()}catch{return za(e)}}var X={red:`#cc4b34`,vermilion:`#db6a41`,white:`#fff8f4`,plaster:`#f1e6d8`,roof:`#4a4f5a`,roofGreen:`#6f9f8a`,gold:`#dcae45`,wood:`#b48560`,darkwood:`#6e4a32`,bark:`#7a5f4b`,stone:`#c5b5a7`,stoneDark:`#9c8f84`,bronze:`#73907c`,grey:`#a3a7ab`,steel:`#c8cdd0`,glass:`#86a8a6`,glassDark:`#5f8584`,snow:`#ffffff`,green:`#6f9a5a`,greenDark:`#4d6f4a`,pine:`#3c5f45`,grass:`#93b673`,brown:`#93714f`,rock:`#9a8f83`,sand:`#ead6a6`,water:`#5aa9b8`,waterLight:`#b5e0e6`,thatch:`#b39463`,brick:`#b2593f`,sakura:`#f4a9c0`,maple:`#d4583a`,ginkgo:`#e9c33a`,lavender:`#9a7fd0`,blue:`#6593d3`,pink:`#ee93b5`,yellow:`#f4d35e`,lamp:`#ffe39a`,black:`#211d1d`,orange:`#e58b45`,cream:`#f6e8c6`,mint:`#d3e5d7`,tan:`#c99f6c`,coral:`#db6a41`,ink:`#211d1d`,butter:`#fcea8b`,sage:`#71806a`,teal:`#3e7c8c`},Va=new Map,Ha=(e,t={})=>{let n=e+JSON.stringify(t);return Va.has(n)||Va.set(n,new qe({color:e,roughness:.86,metalness:0,flatShading:!0,...t})),Va.get(n)},Ua=(e,t)=>{let n=`clayvc|${e}|${t}`;return Va.has(n)||Va.set(n,Pa(new qe({color:`#ffffff`,roughness:.86,metalness:0,vertexColors:!0,side:e,flatShading:t}))),Va.get(n)},Wa=.2,Ga=new Set,Ka=(e,t=1)=>{let n=Ha(e,{emissive:e,emissiveIntensity:.6,name:`lamp`});return Ga.has(n)||(n.userData.lampScale=t,Ga.add(n),n.emissiveIntensity=Wa*t),n},qa=()=>Ka(X.lamp,1),Ja=(e,t)=>{let n=`lampvc|${e}|${t}`;if(!Va.has(n)){let r=new qe({color:`#ffffff`,vertexColors:!0,emissive:`#ffffff`,roughness:.86,metalness:0,flatShading:!0,side:t,name:`lamp`});r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance *= vColor.rgb;`)},r.customProgramCacheKey=()=>`jp3d-lampvc`,r.userData.lampScale=e,Ga.add(r),r.emissiveIntensity=Wa*e,Va.set(n,r)}return Va.get(n)},Ya=new Set,Xa=(e,t=1)=>{let n=Ka(e,t).clone();return Ya.add(new WeakRef(n)),n},Za=e=>{Wa=e;for(let t of Ga)t.emissiveIntensity=e*(t.userData.lampScale??1);for(let t of Ya){let n=t.deref();n?n.emissiveIntensity=e*(n.userData.lampScale??1):Ya.delete(t)}},Qa=(e,t,n)=>new P(e,t,n),$a=(e,t,n=0,r=0,i=0)=>{let a=new Fe(e,typeof t==`string`?Ha(t):t);return a.position.set(n,r,i),a},Z=(e,t,n,r,i=0,a=0,o=0)=>{let s=Math.min(e,t,n);return $a(s>=.12?new oa(e,t,n,1,s*.12):new be(e,t,n),r,i,a+t/2,o)},Q=(e,t,n,r,i=0,a=0,o=0,s=8)=>$a(new ee(e,t,n,s),r,i,a+n/2,o),eo=(e,t,n,r=0,i=0,a=0,o=8)=>$a(new ge(e,t,o),n,r,i+t/2,a),$=(e,t,n=0,r=0,i=0,a=0)=>$a(new p(e,a),t,n,r,i),to=(e,t,n=0,r=0,i=0)=>$a(new ta(e.map(e=>Qa(...e))),t,n,r,i),no=(e,t,n=0,r=20,i=.04)=>Q(e,e,i,t,0,n,0,r),ro=(e,t,n,r,i=0,a=0,o=0,s=.5)=>to([[-e/2,0,-t/2],[e/2,0,-t/2],[e/2,0,t/2],[-e/2,0,t/2],[-e*s/2,n,0],[e*s/2,n,0]],r,i,a,o),io=(e,t,n,r,i=0,a=0,o=0)=>to([[-e/2,0,-t/2],[e/2,0,-t/2],[e/2,0,t/2],[-e/2,0,t/2],[-e/2,n,0],[e/2,n,0]],r,i,a,o),ao=(e,t,n,r,i=0,a=0,o=0)=>to([[-e/2,0,-t/2],[e/2,0,-t/2],[e/2,0,t/2],[-e/2,0,t/2],[0,n,-t/2],[0,n,t/2]],r,i,a,o),oo=(e,t,n,r,i,a=0,o=0,s=0)=>{let c=r;return to([[-e/2,0,-t/2],[e/2,0,-t/2],[e/2,0,t/2],[-e/2,0,t/2],[-e*c/2,n,-t*c/2],[e*c/2,n,-t*c/2],[e*c/2,n,t*c/2],[-e*c/2,n,t*c/2]],i,a,o,s)},so=(e,t,n,r=24)=>$a(new k(new We(e.map(e=>Qa(...e))),r,t,4,!1),n),co=e=>{let t=2166136261;for(let n of String(e))t=Math.imul(t^n.charCodeAt(0),16777619);return()=>{t+=1831565813;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}},lo=(e,t,n,r,i,a=0,o=0,s=0,c=11)=>{let l=[];for(let i=0;i<c;i++){let i=e()*Math.PI*2,a=e()*Math.PI-Math.PI/2,o=.75+e()*.25;l.push([Math.cos(i)*Math.cos(a)*t*o,Math.max(0,Math.sin(a))*n*o+0,Math.sin(i)*Math.cos(a)*r*o])}return l.push([0,n,0]),to(l,i,a,o,s)},uo=(e,t,n,r=0)=>{let i=new K;return i.add(Q(.025*e,.035*e,.25*e,X.bark,0,0,0,5)),i.add(eo(.16*e,.22*e,X.pine,0,.16*e,0,6)),i.add(eo(.12*e,.2*e,X.pine,0,.3*e,0,6)),i.position.set(t,r,n),i},fo=(e,t)=>(t&&(e.userData.leaf=t),e),po={},mo=(e,t)=>(e.material?.color.getHSL(po,$e),e.material&&po.s>.1&&po.h>.19&&po.h<.45?e:fo(e,t)),ho=new Set([X.sakura,`#f8c6d4`,`#f3b3c8`,`#f8d0dc`,`#f9cfda`,`#e86a98`,`#e0628f`,`#ea83a8`]),go=new Set([X.maple,X.orange,X.ginkgo,`#c23b26`]),_o=e=>ho.has(e)?`cherry`:go.has(e)?`maple`:null,vo=(e,t,n,r=X.green,i=0,{seasonal:a=!0,kind:o=_o(r)}={})=>{let s=new K,c=a?o:null;return s.add(Q(.025*e,.035*e,.22*e,X.bark,0,0,0,5)),s.add(fo($(.15*e,r,0,.3*e,0),c)),s.add(fo($(.1*e,r,.08*e,.24*e,.04*e),c)),s.position.set(t,i,n),s},yo=(e,t,n=0)=>Z(e,.04,t,X.water,0,n,0),bo=(e,t=X.grass)=>no(e,t,0,18,.06),xo=(e,t)=>(e.userData.anim=t,e),So=(e,t)=>(e.userData.solid=!0,xo(e,t)),Co=(e,t,n,r,i)=>(n!==void 0&&(t.position.x=n),r!==void 0&&(t.position.y=r),i!==void 0&&(t.position.z=i),e.add(t),t),wo={},To=(e=1,t=X.vermilion)=>{let n=new K;n.add(Q(.055,.065,.92,t,-.33,0,0,8)),n.add(Q(.055,.065,.92,t,.33,0,0,8)),n.add(Z(.86,.06,.07,t,0,.7,0)),n.add(Z(1.08,.07,.12,t,0,.88,0)),n.add(to([[-.6,0,-.08],[.6,0,-.08],[.6,0,.08],[-.6,0,.08],[-.66,.07,-.08],[.66,.07,-.08],[.66,.07,.08],[-.66,.07,.08]],X.black,0,.95,0)),n.add(Z(.07,.13,.03,X.black,0,.75,.045));for(let e of n.children)e.userData.snow=!1;return n.scale.setScalar(e),n},Eo=(e,t,n,r,i,a=`#f4f4f4`,o=.12)=>{let s=new K,c=Ha(a,{transparent:!0,opacity:.78}),l=[];for(let n=0;n<e;n++){let r=$(.09+t()*.06,c,0,0,0,0);r.userData.phase=n/e,s.add(r),l.push(r)}return s.position.set(n,r,i),xo(s,e=>{for(let t of l){let n=(e*.18+t.userData.phase)%1;t.position.set(Math.sin(n*6+t.userData.phase*9)*o,n*.6,Math.cos(n*5)*o*.6),t.scale.setScalar(.6+n*1.1)}})},Do=(e,t,n=1)=>{let r=new K;return r.add(Q(.02,.025,.26,X.stone,-.06,0,0,5)),r.add(Q(.02,.025,.36,X.stone,.08,-.06,0,5)),r.add(Z(.12,.06,.12,X.stone,.02,.26,0)),r.add(oo(.3,.3,.06,.2,X.stoneDark,.02,.32,0)),r.position.set(e,0,t),r.scale.setScalar(n),r},Oo=(e,t,n=1,r=.2)=>{let i=new K;for(let e=0;e<5;e++){let t=Q(.025*n,.03*n,.13*n,X.bark,0,0,0,5);t.position.x=Math.sin(e*.3)*r*.2*n*e,t.position.y+=e*.12*n,t.rotation.z=-r*.4,i.add(t)}let a=new P(r*.4*n,.6*n,0);for(let e=0;e<6;e++){let t=e/6*Math.PI*2,r=Z(.3*n,.015*n,.07*n,X.greenDark,0,0,0);r.position.set(a.x+Math.cos(t)*.13*n,a.y-.03*n,Math.sin(t)*.13*n),r.rotation.y=-t,r.rotation.z=-.35,i.add(r)}return i.position.set(e,0,t),i},ko=()=>Ka(X.vermilion,.5);wo.themepark=(e,t)=>{let n=new K;if(n.add(bo(1.05)),e.kind===`coaster`){let e=[];for(let t=0;t<=48;t++){let n=t/48*Math.PI*2;e.push([Math.cos(n)*.75,.3+Math.sin(n*3)*.22+(Math.cos(n)>.6?.25:0),Math.sin(n)*.55])}n.add(so(e,.025,X.vermilion,120));for(let t=0;t<48;t+=4){let[r,i,a]=e[t];n.add(Z(.02,i,.02,X.steel,r,.06,a))}n.add(Q(.08,.1,.12,X.stone,-.1,.06,.05,10)),n.add($(.32,`#4d86c9`,-.1,.5,.05,1));let t=$a(new h(.4,.015,3,24),X.steel);return t.position.set(-.1,.5,.05),t.rotation.x=1.2,n.add(t),n}n.add(no(.95,X.water,.03,18,.02)),n.add(Z(.9,.3,.5,X.white,0,.06,-.15));let r=`#4f7fd0`;n.add(Q(.14,.16,.75,X.white,0,.36,-.15,10)),n.add(eo(.18,.42,r,0,1.11,-.15,10));for(let[e,t,i]of[[-.42,-.15,.55],[.42,-.15,.55],[-.24,.08,.42],[.24,.08,.42]])n.add(Q(.07,.08,i,X.white,e,.06,t,8)),n.add(eo(.1,.24,r,e,.06+i,t,8));return n.add(Z(.16,.18,.02,X.gold,0,.12,.11)),n};var Ao=(e,t,n,r=X.white)=>{let i=new K,a=[[.001,0],[e*.55,0],[e*.6,.04],[e,t],[e*.92,t],[e*.5,.06],[.001,.06]].map(([e,t])=>new M(e,t));return i.add($a(new _(a,16),n)),i.add(Q(e*.9,e*.9,.01,r,0,t*.8,0,16)),i},jo={miso:`#c9904a`,shoyu:`#8f5a2c`,tonkotsu:`#efe1c2`,shio:`#f0e4bd`,curry:`#c7802e`,udon:`#e9d4a4`,soba:`#6e5136`};wo.noodle=e=>{let t=new K;t.add(Ao(.55,.38,e.broth===`soba`||e.broth===`udon`?X.black:X.red)),t.add(Q(.48,.48,.02,jo[e.broth]??jo.shoyu,0,.3,0,18));for(let n=0;n<6;n++){let r=$a(new h(.12+n*.04,.012,3,14,Math.PI),e.broth===`soba`?`#4e3a28`:`#f2dc96`);r.rotation.x=-Math.PI/2,r.position.set(-.08,.33,0),t.add(r)}if(e.broth!==`udon`&&e.broth!==`soba`){t.add(Q(.12,.12,.03,`#d9a08a`,.2,.32,-.1,12));let e=$a(new w(.09,10,6,0,Math.PI*2,0,Math.PI/2),X.white);e.position.set(-.18,.31,.18),t.add(e),t.add(Q(.045,.045,.012,X.orange,-.18,.39,.18,10)),t.add(Z(.2,.22,.015,X.black,0,.28,-.35))}else t.add(Z(.12,.03,.08,X.yellow,.15,.32,.1));for(let e=0;e<5;e++)t.add(Z(.03,.02,.03,X.green,.05+e%3*.06,.33,.12+Math.floor(e/3)*.06));for(let e of[-.04,.04]){let n=Z(1.2,.025,.025,X.wood,0,0,0);n.position.set(.1,.42,e),n.rotation.y=.3,t.add(n)}return t},wo.fruit=(e,t)=>{let n=new K,r=e.kind??`apple`,i=(e,t,n,r,i,a=1)=>{let o=$a(new w(e,12,9),t,n,r,i);return o.scale.y=a,o},a=(e,t,n,r=.6)=>{let i=Z(.18,.015,.08,X.greenDark,e,t,n);return i.rotation.z=r,i};if(r===`grape`)return[[0,.75],[-.12,.62],[.12,.62],[0,.5],[-.2,.48],[.2,.48],[-.1,.36],[.1,.36],[0,.24],[-.06,.12]].forEach(([e,t],r)=>n.add(i(.11,`#6a3d8f`,e,t,(r%3-1)*.06))),n.add(Q(.015,.015,.15,X.bark,0,.82,0,5)),n.add(a(.12,.9,0)),n;if(r===`cherry`)return n.add(i(.16,`#c81d2c`,-.16,.16,0)),n.add(i(.16,`#c81d2c`,.16,.16,0)),n.add(so([[-.16,.3,0],[-.05,.6,0],[.02,.75,0]],.012,X.green,8)),n.add(so([[.16,.3,0],[.08,.6,0],[.02,.75,0]],.012,X.green,8)),n;if(r===`strawberry`){let e=eo(.3,.55,`#d8263a`,0,0,0,10);e.rotation.x=Math.PI,e.position.y=.3,n.add(e),n.add($(.3,`#d8263a`,0,.48,0,1));for(let e=0;e<5;e++){let t=a(Math.cos(e*1.26)*.15,.74,Math.sin(e*1.26)*.15,0);t.rotation.y=-e*1.26,n.add(t)}return n}let o={apple:`#cf2f2f`,peach:`#f3a08f`,mikan:`#f08a1c`,melon:`#8fc46a`,pear:`#d9c070`,persimmon:`#e7731f`}[r]??`#cf2f2f`,s=r===`mikan`||r===`persimmon`?.8:1;if(n.add(i(.4,o,0,.4*s,0,s)),r===`melon`)for(let e=0;e<4;e++){let t=$a(new h(.405,.008,3,24),`#e9f2d8`);t.rotation.y=e/4*Math.PI,t.position.y=.4,n.add(t)}if(r===`persimmon`)for(let e=0;e<4;e++){let t=a(Math.cos(e*1.57)*.1,.65,Math.sin(e*1.57)*.1,0);t.rotation.y=-e*1.57,n.add(t)}return n.add(Q(.02,.025,.14,X.bark,0,.75*s+.02,0,5)),r!==`melon`&&n.add(a(.1,.83*s,0)),n},wo.sushi=()=>{let e=new K;e.add(Z(1.4,.08,.55,X.wood));for(let t of[-.5,.5])e.add(Z(.1,.1,.5,X.darkwood,t,-.1,0));return[[`#f08a5d`,-.42],[`#c8303a`,0],[`#f2cf45`,.42]].forEach(([t,n])=>{e.add(to([[-.14,0,-.08],[.14,0,-.08],[.14,0,.08],[-.14,0,.08],[-.12,.12,-.06],[.12,.12,-.06],[.12,.12,.06],[-.12,.12,.06]],X.white,n,.08,0)),e.add(Z(.34,.05,.19,t,n,.2,0)),t===`#f2cf45`&&e.add(Z(.06,.07,.2,X.black,n,.14,0))}),e},wo.crab=()=>{let e=new K,t=`#d6492c`,n=$(.35,t,0,.25,0,1);n.scale.set(1.2,.45,.9),e.add(n);for(let n of[-1,1])for(let r=0;r<4;r++){let i=Z(.45,.04,.04,t,0,0,0);i.position.set(n*.45,.2,-.2+r*.13),i.rotation.z=n*-.5,i.rotation.y=n*(.3-r*.2),e.add(i)}for(let n of[-1,1]){let r=$(.1,t,n*.25,.3,.4,0);r.scale.set(1,.7,1.4),e.add(r)}for(let t of[-1,1])e.add($(.035,X.black,t*.08,.42,.25,0));return e},wo.seafood=e=>{let t=new K,n=e.kind??`fish`;if(t.add(Q(.6,.55,.05,X.white,0,0,0,16)),n===`oyster`||n===`scallop`)[[-.2,-.05],[.22,.08]].forEach(([e,r])=>{let i=$(.25,n===`oyster`?`#8f8a80`:`#e9b48a`,e,.08,r,1);i.scale.set(1,.3,.8),t.add(i);let a=$(.15,n===`oyster`?`#efe6d0`:`#f6ecd8`,e,.14,r,1);a.scale.set(1,.35,.8),t.add(a)}),t.add(Z(.1,.06,.06,X.yellow,.05,.05,.35));else if(n===`squid`){let e=eo(.15,.6,X.cream,0,0,0,8);e.rotation.z=-Math.PI/2,e.position.set(.15,.15,0),t.add(e);for(let e=0;e<6;e++)t.add(so([[-.15,.15,(e-2.5)*.04],[-.35,.1,(e-2.5)*.07],[-.5,.08,(e-2.5)*.1]],.015,X.cream,6))}else if(n===`eel`)t.add(Z(.8,.22,.55,X.black,0,.05,0)),t.add(Z(.72,.06,.47,X.white,0,.24,0)),t.add(Z(.66,.05,.38,`#7a4a22`,0,.3,0));else if(n===`puffer`){let e=$(.28,`#e8dcb0`,0,.32,0,1);e.scale.set(1.2,1,1),t.add(e);{let e=eo(.1,.18,`#e8dcb0`,-.4,.24,0,4);e.rotation.z=Math.PI/2,t.add(e)}for(let e=0;e<10;e++){let n=e/10*Math.PI*2;t.add(eo(.025,.07,`#c9b98a`,Math.cos(n)*.3,.32+Math.sin(n)*.26,.05,4))}for(let e of[-1,1])t.add($(.04,X.black,.22,.38,e*.16,0))}else{let e=to([[-.4,.06,0],[.35,.06,0],[.1,.18,0],[.1,.06,.12],[.1,.06,-.12],[-.1,.16,0]],`#b9a27c`);t.add(e),t.add(to([[-.38,.08,0],[-.55,.2,0],[-.55,0,0],[-.4,.08,.02]],`#b9a27c`)),t.add(Z(.12,.05,.1,X.white,.35,.05,.25))}return t},wo.meat=e=>{let t=new K,n=e.kind??`steak`;if(n===`skewer`){for(let e=0;e<3;e++){t.add(Z(1.2,.02,.02,X.tan,0,.14,-.2+e*.2));for(let n=0;n<4;n++)t.add(Z(.16,.12,.12,n%2?`#8a4b22`:`#a8612e`,-.3+n*.2,.08,-.2+e*.2))}return t}if(t.add(Q(.6,.55,.05,n===`gyoza`?X.white:X.black,0,0,0,16)),n===`gyoza`)for(let e=0;e<5;e++){let n=$a(new w(.16,10,6,0,Math.PI),`#e9c78e`);n.rotation.x=-Math.PI/2,n.scale.set(1,.55,.9),n.position.set(-.36+e*.18,.05,0),n.rotation.z=.2,t.add(n)}else if(n===`cutlet`){t.add(to([[-.4,0,-.18],[.35,0,-.2],[.38,0,.18],[-.38,0,.2],[-.36,.12,-.14],[.32,.12,-.16],[.34,.12,.14],[-.34,.12,.16]],`#d79a3e`,0,.05,-.05));for(let e=0;e<5;e++)t.add(Z(.012,.13,.4,`#b8752a`,-.28+e*.14,.05,-.05));for(let e=0;e<6;e++)t.add(Z(.2,.03,.03,`#c9e09a`,-.15+e%3*.08,.06+Math.floor(e/3)*.03,.32))}else{t.add(to([[-.35,0,-.22],[.35,0,-.18],[.3,0,.24],[-.32,0,.2],[-.32,.14,-.18],[.32,.14,-.15],[.27,.14,.2],[-.29,.14,.17]],`#8b3f2a`,0,.05,0));for(let e=0;e<4;e++)t.add(Z(.5,.005,.015,`#f1d2c2`,0,.195,-.12+e*.08))}return t},wo.sweets=e=>{let t=new K,n=e.kind??`dango`;if(n===`dango`)return t.add(Z(1,.02,.02,X.tan,.1,.25,0)),[`#f4a7b9`,X.white,`#9cc777`].forEach((e,n)=>t.add($(.16,e,-.25+n*.3,.25,0,1))),t;if(t.add(Q(.55,.5,.04,n===`mochi`?`#5f9152`:X.white,0,0,0,14)),n===`castella`)t.add(Z(.7,.3,.32,`#f3cf6a`,0,.04,0)),t.add(Z(.7,.05,.32,`#8a5426`,0,.34,0));else if(n===`senbei`)for(let e=0;e<3;e++){let n=Q(.25,.25,.04,`#b9773a`,-.2+e*.2,.04+e*.03,(e-1)*.1,14);t.add(n)}else{let e=n===`manju`?`#a8692f`:X.white;[[-.2,0],[.2,.05]].forEach(([n,r])=>{let i=$(.2,e,n,.1,r,1);i.scale.y=.65,t.add(i)})}return t},wo.tea=()=>{let e=new K;return e.add(Q(.45,.45,.04,X.wood,0,0,0,14)),e.add(Q(.22,.17,.32,`#5d7a5a`,-.12,.04,0,12)),e.add(Q(.2,.2,.01,`#9cc777`,-.12,.33,0,12)),e.add($(.17,`#3e5c49`,.3,.2,.1,1)),e.add(Q(.03,.04,.18,`#3e5c49`,.48,.18,.1,6)),e},wo.sake=()=>{let e=new K,t=[[.001,0],[.2,0],[.24,.2],[.18,.45],[.07,.6],[.08,.72],[.001,.72]].map(([e,t])=>new M(e,t));return e.add($a(new _(t,12),X.white)),e.add(Q(.245,.245,.06,`#2a4a7a`,0,.18,0,12)),e.add(Q(.11,.08,.1,X.white,.35,0,.1,10)),e.add(Q(.09,.09,.005,`#f6efd8`,.35,.095,.1,10)),e},wo.takoyaki=()=>{let e=new K;e.add(to([[-.55,0,-.3],[.55,0,-.3],[.55,0,.3],[-.55,0,.3],[-.6,.1,-.34],[.6,.1,-.34],[.6,.1,.34],[-.6,.1,.34]],X.tan));for(let t=0;t<6;t++){let n=-.34+t%3*.34,r=t<3?-.13:.13;e.add($(.15,`#c98a4a`,n,.2,r,1));let i=$(.1,`#5a2e17`,n,.27,r,0);i.scale.y=.4,e.add(i)}for(let t=0;t<8;t++)e.add(Z(.03,.01,.03,X.green,-.4+t*.11,.36,t%2*.1-.05));let t=Z(.02,.5,.02,X.tan,.3,.2,.15);return t.rotation.z=.6,e.add(t),e},wo.okonomiyaki=()=>{let e=new K;e.add(Z(1.3,.06,1,`#3a3a3a`)),e.add(Q(.48,.48,.14,`#c98a4a`,0,.06,0,18)),e.add(Q(.44,.44,.02,`#5a2e17`,0,.2,0,18));for(let t=0;t<5;t++)e.add(Z(.8,.012,.025,X.cream,0,.22,-.3+t*.15));for(let t=0;t<8;t++)e.add(Z(.06,.02,.04,`#d9a86a`,Math.cos(t)*.25,.235,Math.sin(t*1.7)*.25));return e},wo.rice=e=>{let t=new K,n=e.kind??`onigiri`;if(n===`onigiri`){for(let[e,n]of[[-.25,1],[.28,.85]])t.add(to([[-.25*n,0,-.1],[.25*n,0,-.1],[0,.42*n,-.08],[-.25*n,0,.1],[.25*n,0,.1],[0,.42*n,.08]],X.white,e,0,0)),t.add(Z(.18*n,.16*n,.22,X.black,e,0,0));return t}if(n===`curry`){t.add(Q(.6,.55,.05,X.white,0,0,0,16));let e=$(.25,X.white,-.15,.08,0,1);e.scale.y=.5,t.add(e),t.add(Q(.3,.3,.03,`#a8641f`,.18,.05,.05,14));for(let e=0;e<4;e++)t.add(Z(.07,.05,.07,e%2?X.orange:`#e2c37a`,.1+e%2*.15,.08,-.05+Math.floor(e/2)*.15));return t}t.add(Ao(.5,.36,X.black));let r=$(.42,X.white,0,.26,0,1);return r.scale.y=.3,t.add(r),t.add(Z(.4,.05,.26,`#e2a45a`,0,.36,0)),t},wo.pin=()=>{let e=new K,t=eo(.18,.5,X.vermilion,0,0,0,8);return t.rotation.x=Math.PI,t.position.y=.25,e.add(t),e.add($(.2,X.vermilion,0,.6,0,1)),e};var Mo=e=>[e.type,e.color?.getHexString(),e.emissive?.getHexString(),e.emissiveIntensity,e.opacity,e.transparent,e.depthWrite,e.depthTest,e.side,e.roughness,e.metalness,e.flatShading,e.vertexColors,e.map?.uuid,e.emissiveMap?.uuid,e.alphaTest,e.blending,e.wireframe,e.name,e.customProgramCacheKey()].join(`|`),No=e=>e.r+e.g+e.b===0,Po=e=>[`tint`,!No(e.emissive),e.emissiveIntensity,e.opacity,e.transparent,e.depthWrite,e.depthTest,e.side,e.roughness,e.metalness,e.flatShading,e.blending,e.alphaTest].join(`|`),Fo=(e,t)=>{if(!Va.has(e)){let n=!No(t.emissive),r=new qe({color:`#ffffff`,vertexColors:!0,emissive:n?`#ffffff`:`#000000`,emissiveIntensity:t.emissiveIntensity,opacity:t.opacity,transparent:t.transparent,depthWrite:t.depthWrite,depthTest:t.depthTest,side:t.side,roughness:t.roughness,metalness:t.metalness,flatShading:t.flatShading,blending:t.blending,alphaTest:t.alphaTest});n&&(r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance *= vColor.rgb;`)},r.customProgramCacheKey=()=>`jp3d-lampvc`),Va.set(e,r)}return Va.get(e)},Io=[.31,1.73,4.1,9.37,23.6],Lo=e=>{if(e.isMesh)return;let t=0,n=new Set;if(e.traverse(r=>{r.isMesh&&t++,(r.isInstancedMesh||r.isPoints||r.isLine||r.isSprite||r!==e&&r.userData.anim)&&n.add(r)}),t<2)return;let r=e=>{let t=!1;return n.size&&e.traverse(e=>{n.has(e)&&(t=!0)}),t},i=(e,t)=>{if(t.length<1||t.length===1&&t[0].isMesh)return;let n=new K;for(let e of t)n.add(e);e.add(...Vo(n,!1,!1).group.children)};if(e.userData.solid)return i(e,e.children.filter(e=>!r(e)));let a=e=>e.geometry?.attributes.position.version??0,o=()=>{let t=new Map;return e.traverse(e=>t.set(e,{p:e.position.clone(),q:e.quaternion.clone(),e:e.rotation.clone(),s:e.scale.clone(),v:e.visible,g:a(e),op:e.material?.opacity})),t},s=(e,t)=>e.position.distanceToSquared(t.p)<1e-12&&Math.abs(e.quaternion.dot(t.q))>1-1e-10&&e.scale.distanceToSquared(t.s)<1e-12&&e.visible===t.v&&a(e)===t.g&&(e.material?.opacity??1)===(t.op??1),c=o(),l=new Set,u=new Map;e.traverse(e=>{e.material&&!u.has(e.material)&&u.set(e.material,e.material.opacity)}),e.userData.anim(Io[0]);let d=o();for(let t of Io.slice(1)){e.userData.anim(t);for(let[e,t]of d)s(e,t)||l.add(e)}for(let[t,n]of c){let r=l.has(t)||t===e?n:d.get(t);t.position.copy(r.p),t.rotation.copy(r.e),t.scale.copy(r.s),t.visible=r.v}for(let[e,t]of u)e.opacity=t;let f=e=>{let t=e.visible;return e.traverse(e=>{(l.has(e)||n.has(e))&&(t=!1)}),t},p=e=>{let t=[];for(let r of[...e.children])f(r)?t.push(r):n.has(r)||p(r);i(e,t)};p(e)},Ro={},zo=new P,Bo=(e,t,n)=>{if(n)return!0;e.computeBoundingBox();let{x:r,y:i,z:a}=e.boundingBox.getSize(zo),o=Math.max(r,a),s=Math.min(r,a),c=Math.max(o,i);t.getHSL(Ro,$e);let l=Ro.h*360,u=Ro.s;return c<.09&&!(l>60&&l<150&&u>.15)||l>150&&l<230&&u>.18&&i<Math.max(.1,o*.16)?!1:!((l<24||l>350)&&u>.45&&s<Math.max(.12,c*.2))},Vo=(e,t=!1,n=!0)=>{e.updateMatrixWorld(!0);let r=new Map,i=[],a=new Map,o=new Set,s=(c,l=null,u=!n)=>{if(l=c.userData.leaf??l,u||=!!c.userData.anim,!t||c.visible){if(c!==e&&c.userData.anim&&!t)i.push(c);else{if(c.isMesh){let e=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();for(let t of Object.keys(e.attributes))t!==`position`&&t!==`normal`&&e.deleteAttribute(t);e.applyMatrix4(c.matrixWorld),r.has(c.material)||r.set(c.material,[]),r.get(c.material).push(e),l&&a.set(e,l),(u||c.userData.snow===!1)&&o.add(e)}for(let e of c.children)s(e,l,u)}}};s(e);let c=e=>e.isMeshStandardMaterial&&!e.map&&!e.transparent&&!e.vertexColors&&e.name!==`lamp`&&e.emissive.r+e.emissive.g+e.emissive.b===0&&e.roughness===.86&&e.metalness===0,l=e=>e.isMeshStandardMaterial&&(Ga.has(e)||t&&e.name===`lamp`&&e.userData.lampScale!=null)&&!e.transparent&&e.emissive.equals(e.color)&&e.roughness===.86,u=e=>t&&e.isMeshStandardMaterial&&!e.map&&!e.emissiveMap&&!e.vertexColors&&e.name!==`lamp`&&(No(e.emissive)||e.emissive.equals(e.color)),d=new Map;for(let[e,i]of r){let r=l(e),s=!r&&c(e),f=!r&&!s&&u(e);if(!r&&!s&&!f){let n=t?Mo(e):e;d.has(n)?d.get(n).geos.push(...i):d.set(n,{mat:e,geos:i});continue}let p=r?`lamp|${e.userData.lampScale}|${e.side}`:s?`vc|${e.side}|${e.flatShading}`:Po(e);if(!d.has(p)){let t=r?Ja(e.userData.lampScale??1,e.side):s?Ua(e.side,e.flatShading):Fo(p,e);d.set(p,{mat:t,geos:[],tint:!0})}let m=d.get(p);for(let t of i){let r=t.attributes.position.count,i=new Float32Array(r*3);for(let t=0;t<r;t++)i.set([e.color.r,e.color.g,e.color.b],t*3);t.setAttribute(`color`,new ae(i,3)),s&&n&&t.setAttribute(`snow`,new ae(new Float32Array(r).fill(!o.has(t)&&Bo(t,e.color,a.has(t))?1:0),1)),m.geos.push(t)}}let f=new K;for(let{mat:e,geos:t,tint:n}of d.values()){if(!n)for(let e of t)e.attributes.color&&e.deleteAttribute(`color`);let r=na(t,!1),i=[];if(n&&a.size){let e=0;for(let n of t){let t=n.attributes.position.count,r=a.get(n);r&&i.push({kind:r,at:e,n:t,rgb:[...n.attributes.color.array.slice(0,3)],pos:null}),e+=t}}if(t.forEach(e=>e.dispose()),!r)continue;r.computeBoundingSphere();let o=new Fe(r,e);o.castShadow=!e.transparent,o.receiveShadow=!0,i.length&&(o.userData.leaves=i),f.add(o)}let p=[];for(let e of i){let t=new P,n=new Qe,r=new P;e.matrixWorld.decompose(t,n,r),e.removeFromParent(),e.position.copy(t),e.quaternion.copy(n),e.scale.copy(r),Math.abs(Math.abs(e.rotation.x)-Math.PI)<1e-6&&Math.abs(Math.abs(e.rotation.z)-Math.PI)<1e-6&&e.rotation.set(0,Math.PI-e.rotation.y,0),Lo(e),e.traverse(t=>{t!==e&&t.userData.anim&&p.push(t.userData.anim)}),e.traverse(e=>{e.isMesh&&(e.castShadow=!e.material.transparent)}),f.add(e),p.push(e.userData.anim)}return{group:f,anims:p}},Ho=[`#a09078`,`#8f806a`,`#ab9c84`],Uo={cherry:{green:[`#6f9a5a`,`#7dab5b`,`#87b25f`],koyo:[`#c9683f`,`#d98d4a`,`#b9683f`],bare:Ho},maple:{fresh:[`#9cc47a`,`#8cba69`,`#abcf84`],green:[`#6f9a5a`,`#7dab5b`,`#5f8f50`],bare:Ho},willow:{fresh:[`#8ad064`,`#9cda74`,`#7ac258`],green:[`#5f9a4c`,`#6ea858`,`#548c44`],koyo:[`#c9b858`,`#d4c26a`,`#b8a44a`],bare:Ho}},Wo={g:[`#5f9152`,`#6f9f50`,`#548548`],w:[`#66805a`,`#738a5f`,`#5b7552`]},Go={g:[`#6f9f50`,`#7dab5b`,`#659548`],w:[`#a3906a`,`#93805c`,`#b09c74`]},Ko={g:[`#6f9a5a`,`#7dab5b`,`#87b25f`],w:Ho},qo={bed:Go,planter:Go,nanohana:Go,sunflower:Go,tulip:Go,iris:Go,higanbana:Go,lotus:Go,waterlily:Go,alpine:Go,coast:Go,plum:Ko,peach:Ko,forsythia:Ko,hydrangea:Ko,wisteria:Ko,rose:Ko,azalea:Wo,camellia:Wo,hibiscus:Wo,susuki:{g:[`#8fae5c`,`#9db968`,`#83a353`],w:[`#b8a274`,`#a89266`,`#c4b084`]}},Jo={tulip:[`#e0483a`,`#f4d35e`,`#ee93b5`,`#fff8f4`],poppy:[`#e8563c`,`#f08a3c`,`#f4d35e`,`#fbeee0`],lupine:[`#8f73cc`,`#e0608f`,`#6f8fd6`,`#c3a8ee`],lavender:[`#8f73cc`,`#9a7fd0`,`#7f63bd`],mixed:[`#d8322e`,`#f0a030`,`#7f63bd`,`#f4d35e`,`#fff8f4`,`#ee93b5`],evergreen:[`#66805a`,`#738a5f`,`#5b7552`],nanohana:[`#f4d35e`,`#f9e58a`,`#e9c33a`],nemophila:[`#7fb2ec`,`#a5cdf5`,`#5f93dc`],sunflower:[`#f4c430`,`#f9d85e`,`#eeb422`],marigold:[`#f0a030`,`#e8842c`,`#f4c23c`],salvia:[`#d8322e`,`#c2282a`,`#e2553b`],cosmos:[`#ee93b5`,`#f7cfdd`,`#d9628f`,`#fff4f6`],kochia:[`#d6455a`,`#c23a50`,`#e0607a`],rose:[`#d6334a`,`#ee93b5`,`#f4d35e`,`#fff8f4`],lily:[`#fff8f4`,`#f3b0c4`,`#f4b04a`],hydrangea:[`#7fa3e0`,`#9a7fd0`,`#b9a3e6`],shibazakura:[`#e0608f`,`#f8c6d4`,`#ee93b5`,`#fff8f4`],suisen:[`#fbf6e6`,`#f7ecc0`,`#f4d35e`],cottongrass:[`#fffaf0`,`#f4eee0`],daylily:[`#f4c23c`,`#f0a030`,`#f9d85e`],iris:[`#8a6ac8`,`#7f63bd`,`#b9a3e6`],plum:[`#f3a7bd`,`#fdf6f4`,`#e2557f`],dry:[`#b8a274`,`#a89266`,`#c4b084`],daruma:[`#b9a3e6`,`#9a7fd0`,`#d9cdf0`],hamayu:[`#fffaf4`,`#f4eee4`],coastalDaisy:[`#fff8ef`,`#f3edde`,`#f3d05c`]};Object.keys(qo),Object.keys(Jo);for(let e of[Uo,qo])for(let t of new Set(Object.values(e)))for(let e of Object.keys(t))typeof t[e][0]==`string`&&(t[e]=t[e].map(e=>new V(e).toArray()));for(let e of Object.keys(Jo))Jo[e]=Jo[e].map(e=>new V(e).toArray());var Yo={petal:e=>e===`bloom`,fallen:(e,t)=>t===`koyo`,rope:e=>e===`bare`,nowinter:(e,t)=>t!==`bare`,melt:(e,t)=>t===`fresh`},Xo=e=>{if(!e.userData.leafKinds){let t=new Set;e.traverse(e=>{Yo[e.userData.leaf]&&t.add(e.userData.leaf);for(let n of e.userData.leaves??[])t.add(n.kind)}),e.userData.leafKinds=[...t]}return e.userData.leafKinds},Zo=(e,t)=>{if(!e||!t.length)return``;let[n,r,i=`g:*`]=e.split(`-`),[a,o=``]=i.split(`:`),s=o.split(`+`),c=t.some(e=>e===`cherry`||e===`petal`||e===`rope`),l=t.some(e=>e===`maple`||e===`fallen`||e===`willow`||e===`nowinter`||e===`melt`),u=t.filter(e=>qo[e]),d=u.map(e=>s.includes(`*`)?e:s.find(t=>t===e||t.startsWith(`${e}=`))).filter(Boolean);return`${c?n:``}-${l?r:``}-${u.length>d.length?a[0]:``}:${d.join(`+`)}`},Qo=e=>Number(e?.match(/-[wg](\d):/)?.[1]??0)/9,$o=(e,t)=>{if(e?.userData.pendingModel&&(e.userData.pendingModel.view.leaf=t),!t||!e)return!1;let n=Zo(t,Xo(e));if(!n||e.userData.leaf===n)return!1;e.userData.leaf=n;let[r,i,a]=n.split(`-`),[o,s]=a.split(`:`),c=new Map(s?s.split(`+`).map(e=>e.split(`=`)):[]),l=e=>(e===`cherry`?Uo.cherry[r]:e===`maple`?Uo.maple[i]:e===`willow`?Uo.willow[i]:c.has(e)?Jo[c.get(e)]:qo[e][o||`g`])??null,u=e.userData.tones??=new Map,d=e=>{let t=e.join();return u.has(t)||u.set(t,u.size),u.get(t)},f=!1;return e.traverse(e=>{if(Yo[e.userData.leaf]&&(e.visible=Yo[e.userData.leaf](r,i)),!e.userData.leaves)return;let t=e.geometry.attributes.position,n=e.geometry.attributes.color,a=e.userData.shades??={},o={};for(let s of e.userData.leaves){if(Yo[s.kind]){let e=Yo[s.kind](r,i);if(e===!s.pos)continue;if(e)t.array.set(s.pos,s.at*3),s.pos=null;else{s.pos=t.array.slice(s.at*3,(s.at+s.n)*3);for(let e=1;e<s.n;e++)t.array.set(s.pos.subarray(0,3),(s.at+e)*3)}t.needsUpdate=f=!0;continue}if(s.kind===`willow`){let e=i!==`bare`;if(e!==!s.pos){if(e)t.array.set(s.pos,s.at*3),s.pos=null;else{s.pos=t.array.slice(s.at*3,(s.at+s.n)*3);for(let e=1;e<s.n;e++)t.array.set(s.pos.subarray(0,3),(s.at+e)*3)}t.needsUpdate=f=!0}if(!e)continue}let e=o[s.kind]===void 0?o[s.kind]=l(s.kind):o[s.kind];if(e===(a[s.kind]??null))continue;let[u,p,m]=e?e[(c.get(s.kind)?d(s.rgb):Math.round(s.rgb[1]*997+s.rgb[2]*331))%e.length]:s.rgb,h=n.array;for(let e=s.at*3,t=e+s.n*3;e<t;e+=3)h[e]=u,h[e+1]=p,h[e+2]=m;n.needsUpdate=f=!0}Object.assign(a,o)}),f},es=(e,t={},n=e)=>{if(!Object.hasOwn(wo,e))throw Error(`模型「${e}」尚未載入或未登錄（${n}）`);let r=wo[e],i=co(n),a=r(t??{},i);return t?.venue&&xs?.(a,t.venue,i),t?.with&&Ss?.(a,t.with,i),a},ts=new P,ns=e=>{e.updateMatrixWorld(!0);let t=1/0,n=-1/0,r=1/0,i=-1/0,a=0;if(e.traverse(e=>{let o=e.isMesh&&!e.material?.transparent&&e.geometry?.attributes.position;if(o){for(let s=0;s<o.count;s++)if(ts.fromBufferAttribute(o,s).applyMatrix4(e.matrixWorld),ts.y<=.11){ts.x<t&&(t=ts.x),ts.x>n&&(n=ts.x),ts.z<r&&(r=ts.z),ts.z>i&&(i=ts.z);let e=Math.hypot(ts.x,ts.z);e>a&&(a=e)}}}),!(n>t&&i>r))return{shape:`round`,hx:.48,hz:.48,cx:0,cz:0,r:.48};let o=Ve.clamp((n-t)/2,.22,.56),s=Ve.clamp((i-r)/2,.22,.56),c=Ve.clamp((t+n)/2,-.15,.15),l=Ve.clamp((r+i)/2,-.15,.15),u=Math.max(o,s);return{shape:a/(u||1)>1.15?`rect`:`round`,hx:o,hz:s,cx:c,cz:l,r:u}},rs=null,is=e=>{let t=[],n=[],r=e.length,i=new V,a=(e,r,a,o)=>{i.set(o);for(let o of[e,r,a])t.push(o[0],o[1],o[2]),n.push(i.r,i.g,i.b)},o=(e,t,n,r,i)=>{a(e,t,n,i),a(e,n,r,i)},s=.008,c=1.012;for(let t=0;t<r;t++){let n=e[t],i=e[(t+1)%r];a([0,s,0],[i[0]*c,s,i[1]*c],[n[0]*c,s,n[1]*c],`#cfc0a8`)}let l=[[.008,-.075,1.012,1.018,[`#cfc0a8`,`#c5b59c`]],[-.075,-.36,.996,1.034,[`#d9c19b`,`#ccb38c`]],[-.36,-.69,1.034,1.064,[`#cfb48c`,`#c2a67d`]],[-.69,-1,1.064,1.092,[`#be9f78`,`#b1936c`]]];for(let t=0;t<l.length;t++){let[n,i,a,s,c]=l[t];for(let l=0;l<r;l++){let u=e[l],d=e[(l+1)%r];o([u[0]*a,n,u[1]*a],[d[0]*a,n,d[1]*a],[d[0]*s,i,d[1]*s],[u[0]*s,i,u[1]*s],c[(l+t)%2])}}let u=new Ne;return u.setAttribute(`position`,new T(t,3)),u.setAttribute(`color`,new T(n,3)),u.computeVertexNormals(),u},as=()=>{if(rs)return rs;let e=Array.from({length:18},(e,t)=>{let n=t/18*Math.PI*2;return[Math.cos(n),Math.sin(n)]}),t=.92,n=[[t,-1],[1,-.92],[1,t],[t,1],[-.92,1],[-1,t],[-1,-.92],[-.92,-1]];return rs={round:is(e),rect:is(n),mat:new qe({color:`#ffffff`,vertexColors:!0,roughness:.91,metalness:0,flatShading:!0})},rs},os=(e=`round`)=>{let t=as(),n=e===`rect`?`rect`:`round`,r=new Fe(t[n],t.mat);return r.castShadow=!0,r.receiveShadow=!0,r.visible=!1,r.userData.sharedGeo=!0,r.userData.shape=n,r},ss=(e,t)=>{let n=t===`rect`?`rect`:`round`;e&&e.userData.shape!==n&&(e.geometry=as()[n],e.userData.shape=n)},cs=(e,t={},n=e,{still:r=!1}={})=>{let{group:i,anims:a}=Vo(es(e,t,n),r),o=new ze().setFromObject(i,!0),s=o.getSize(new P),c=Math.max(s.x,s.y,s.z)||1,l=o.getCenter(new P);i.position.set(-l.x,-o.min.y,-l.z);let u=new K,d=new K;return d.scale.setScalar(1/c),d.add(i),u.add(d),u.userData.height=s.y/c,u.userData.anims=a,u.userData.foot=ns(u),u},ls=e=>{let t=new K;return t.add(Q(.025*e,.035*e,.2*e,X.bark,0,0,0,5)),t.add(eo(.17*e,.26*e,X.snow,0,.12*e,0,6)),t.add(eo(.12*e,.22*e,`#eef3f7`,0,.28*e,0,6)),t},us=(e,t,n)=>{let r=new K;r.add(Q(.15*t,.15*t,.02*t,X.green,0,0,0,8));for(let i=0;i<5;i++){let i=$(.06*t,n,(e()-.5)*.2*t,.035*t,(e()-.5)*.2*t,0);i.scale.y=.55,r.add(i)}return r},ds=[X.maple,X.orange,X.ginkgo,`#c23b26`],fs={purple:X.lavender,pink:X.pink,blue:`#7fb2ec`,yellow:X.yellow,red:X.maple},ps={C:X,M:Ha,LAMP:qa,RED_LAMP:ko,lampMat:Ka,lampClone:Xa,V:Qa,mesh:$a,box:Z,cyl:Q,cone:eo,ball:$,hull:to,disc:no,hipRoof:ro,gable:io,gableZ:ao,frustum:oo,tube:so,rock:lo,leaf:fo,bloom:mo,pineTree:uo,roundTree:vo,snowPine:ls,flowerPatch:us,water:yo,ground:bo,anim:xo,rigid:So,put:Co,puffs:Eo,lantern:Do,palm:Oo,oneTorii:To,KOYO:ds,FLOWER:fs,rngFrom:co},ms=new Map(Fa),hs=new Map;for(let[e,t]of ms){if(Object.hasOwn(wo,e))throw Error(`分包「${t}」重複登錄內建模型「${e}」`);hs.has(t)||hs.set(t,new Set),hs.get(t).add(e)}var gs=e=>Object.hasOwn(wo,e)||ms.has(e),_s=(e,t,n)=>{if(!gs(e))return`未登錄模型「${e}」`;let[r]=js(e,t,n);return gs(r)?null:`未登錄模型「${r}」`},vs=new Set,ys=new Set,bs=new Map,xs,Ss,Cs=e=>{if(!ys.has(e))return bs.has(e)||bs.set(e,Ba(e).then(t=>{if(e===`fest-scene`)xs=t(ps);else if(e===`accents`)Ss=t({...ps,torus:(e,t)=>new h(e,t,4,28)});else{let n=t(ps),r=hs.get(e),i=Object.keys(n);if(i.length!==r.size||i.some(e=>!r.has(e)))throw Error(`模型工廠「${e}」回傳的原型與目錄不符`);Object.assign(wo,n)}ys.add(e)}).finally(()=>bs.delete(e))),bs.get(e)},ws=(e,t,n)=>{let[r,i]=js(e,t,n);return[ms.get(r),i?.venue&&`fest-scene`,i?.with&&`accents`].filter(e=>e&&!ys.has(e))},Ts=(e,t,n)=>{let r=_s(e,t,n);return r?(vs.has(r)||(vs.add(r),console.error(r)),!1):!ws(e,t,n).length},Es=async(e,t,n)=>{let r=_s(e,t,n);if(r)throw Error(r);return Promise.all(ws(e,t,n).map(Cs))},Ds=[...Object.keys(wo),...ms.keys()],Os={sakura:(e,t,n)=>vo(t,0,0,e()<.55?n.color===`deep`?`#e0628f`:X.sakura:n.color===`deep`?`#ea83a8`:`#f8c6d4`),koyo:(e,t)=>vo(t,0,0,ds[Math.floor(e()*ds.length)]),snow:(e,t)=>ls(t),flower:(e,t,n)=>us(e,t*1.4,fs[n.color]??[X.pink,X.yellow,X.lavender][Math.floor(e()*3)]),summer:(e,t)=>vo(t,0,0,`#4c9a4f`),halloween:(e,t)=>{let n=new K;if(e()<.6){let e=$(.13*t,X.orange,0,.1*t,0,1);e.scale.y=.75,n.add(e),n.add(Q(.012*t,.016*t,.05*t,X.darkwood,0,.17*t,0,5)),n.add(Z(.12*t,.03*t,.01*t,Ka(`#ffb347`,1.2),0,.08*t,.12*t))}else n.add(Q(.012*t,.012*t,.32*t,X.black,0,0,0,5)),n.add($(.06*t,Ka(`#9b59d0`,1.3),0,.36*t,0));return n},xmas:(e,t)=>{let n=new K;n.add(Q(.02*t,.03*t,.08*t,X.bark,0,0,0,5)),n.add(eo(.17*t,.26*t,X.pine,0,.06*t,0,7)),n.add(eo(.12*t,.2*t,X.pine,0,.22*t,0,7));for(let r=0;r<4;r++){let i=r*1.7+e();n.add($(.018*t,Ka(r%2?`#ffd76a`:`#ff6b5e`,1.4),Math.cos(i)*.12*t,(.12+r*.05)*t,Math.sin(i)*.12*t))}return n.add($(.03*t,Ka(X.gold,1.2),0,.44*t,0)),n},newyear:(e,t)=>{let n=new K;return n.add(Q(.09*t,.1*t,.08*t,X.tan,0,0,0,8)),[[0,.36],[-.04,.28],[.04,.24]].forEach(([e,r])=>n.add(Q(.022*t,.022*t,r*t,`#5f9a4f`,e*t,.06*t,(e?.02:-.02)*t,6))),n.add($(.07*t,X.pine,.05*t,.12*t,.05*t)),n.add($(.06*t,X.pine,-.06*t,.1*t,.04*t)),n}};Object.keys(Os);var ks={sakura:[`sakura`,`spring`],spring:[`spring`,`sakura`],flower:[`flower`,`spring`,`sakura`],snow:[`snow`,`winter`],winter:[`winter`,`snow`],illumi:[`illumi`,`winter`,`xmas`,`snow`]},As=(e,t={},n=e,r=null,{still:i=!1,leaf:a=null}={})=>{let o=Ms(e,t,n,r,i);return $o(o,a),o},js=(e,t,n)=>n===`snow`&&t?.inSnow||[e,t],Ms=(e,t,n,r,i)=>{let[a,o]=js(e,t,r);if(!r)return cs(a,o,n,{still:i});let s=wo[a]?.decos,c=s&&(ks[r]??[r]).find(e=>s.includes(e));if(c)return cs(a,{...o,deco:c},n,{still:i});let l=Os[r]?r:{spring:`sakura`,winter:`snow`,illumi:`xmas`}[r]??null,u=cs(a,o,n,{still:i});return l?Ns(u,l,n,o):u},Ns=(e,t,n=t,r={})=>{let i=Os[t];if(!i)return e;let a=co(`${n}:${t}`),o=new ze().setFromObject(e).getSize(new P),s=Math.max(o.x,o.z)/2+.07,c=new K;t===`snow`&&c.add(Q(s+.12,s+.14,.025,X.snow,0,-.01,0,20));for(let e=0;e<9;e++){let t=e/9*Math.PI*2+a()*.35,n=i(a,(Math.sin(t)>.5?.42:.62+a()*.28)*Ve.clamp(o.y+.35,.7,1.25),r);n.position.set(Math.cos(t)*s*(.95+a()*.12),0,Math.sin(t)*s*(.95+a()*.12)),n.rotation.y=a()*6,c.add(n)}let l=Vo(c).group,u=new K;u.add(e,l);let d=new ze().setFromObject(u),f=d.getSize(new P),p=d.getCenter(new P),m=Math.max(f.x,f.y,f.z)||1;u.position.set(-p.x,-d.min.y,-p.z);let h=new K;h.scale.setScalar(1/m),h.add(u);let g=new K;return g.add(h),g.userData.height=f.y/m,g.userData.anims=e.userData.anims,g.userData.theme=t,g.userData.foot=ns(g),g};function Ps(e,t,n,r,i={}){if(Ts(e,t,r))return As(e,t,n,r,i);let a=e===`ride`?new K:cs(`pin`,{},n,i);return a.userData.anims??=[],a.userData.isPlaceholder=!0,a.userData.foot={shape:`round`,hx:.48,hz:.48,cx:0,cz:0,r:.48},a.userData.pendingModel={kind:e,opts:t,seed:n,theme:r,view:{...i},retryAt:0},Fs(a),a}function Fs(e){let t=e?.userData.pendingModel;if(!t)return!1;let{kind:n,opts:r,seed:i,theme:a,view:o}=t;if(!Ts(n,r,a))return performance.now()>=t.retryAt&&!_s(n,r,a)&&(t.retryAt=1/0,Es(n,r,a).catch(()=>{t.retryAt=performance.now()+4e3})),!1;let s=As(n,r,i,a,o);return e.traverse(e=>e.geometry?.dispose()),e.clear(),e.add(...s.children),e.userData=s.userData,o.still&&e.traverse(e=>{e.isMesh&&(e.castShadow=!1)}),!0}/(?:^|\/)gallery\.html$/.test(location.pathname)&&await Promise.all([...hs.keys(),`accents`,`fest-scene`].map(Cs));export{_a as A,na as B,Na as C,pa as D,fa as E,ya as F,bi as H,Ca as I,wa as L,Ea as M,Ta as N,ha as O,va as P,ba as R,Ma as S,ga as T,Ai as V,Qo as _,cs as a,Aa as b,Xo as c,Fs as d,co as f,js as g,Za as h,os as i,xa as j,ma as k,Ts as l,ss as m,Ha as n,Ps as o,As as p,Ds as r,Ns as s,X as t,Es as u,$o as v,Pa as w,Oa as x,Zo as y,sa as z};