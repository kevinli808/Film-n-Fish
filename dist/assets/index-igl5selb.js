(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();var xd={exports:{}},xo={},_d={exports:{}},Ft={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var e0;function Qx(){if(e0)return Ft;e0=1;var i=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.iterator;function g(z){return z===null||typeof z!="object"?null:(z=_&&z[_]||z["@@iterator"],typeof z=="function"?z:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,R={};function x(z,te,je){this.props=z,this.context=te,this.refs=R,this.updater=je||y}x.prototype.isReactComponent={},x.prototype.setState=function(z,te){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,te,"setState")},x.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function S(){}S.prototype=x.prototype;function N(z,te,je){this.props=z,this.context=te,this.refs=R,this.updater=je||y}var D=N.prototype=new S;D.constructor=N,M(D,x.prototype),D.isPureReactComponent=!0;var T=Array.isArray,U=Object.prototype.hasOwnProperty,I={current:null},k={key:!0,ref:!0,__self:!0,__source:!0};function b(z,te,je){var ot,tt={},re=null,Ee=null;if(te!=null)for(ot in te.ref!==void 0&&(Ee=te.ref),te.key!==void 0&&(re=""+te.key),te)U.call(te,ot)&&!k.hasOwnProperty(ot)&&(tt[ot]=te[ot]);var Se=arguments.length-2;if(Se===1)tt.children=je;else if(1<Se){for(var Xe=Array(Se),nt=0;nt<Se;nt++)Xe[nt]=arguments[nt+2];tt.children=Xe}if(z&&z.defaultProps)for(ot in Se=z.defaultProps,Se)tt[ot]===void 0&&(tt[ot]=Se[ot]);return{$$typeof:i,type:z,key:re,ref:Ee,props:tt,_owner:I.current}}function L(z,te){return{$$typeof:i,type:z.type,key:te,ref:z.ref,props:z.props,_owner:z._owner}}function H(z){return typeof z=="object"&&z!==null&&z.$$typeof===i}function G(z){var te={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(je){return te[je]})}var Y=/\/+/g;function de(z,te){return typeof z=="object"&&z!==null&&z.key!=null?G(""+z.key):te.toString(36)}function xe(z,te,je,ot,tt){var re=typeof z;(re==="undefined"||re==="boolean")&&(z=null);var Ee=!1;if(z===null)Ee=!0;else switch(re){case"string":case"number":Ee=!0;break;case"object":switch(z.$$typeof){case i:case e:Ee=!0}}if(Ee)return Ee=z,tt=tt(Ee),z=ot===""?"."+de(Ee,0):ot,T(tt)?(je="",z!=null&&(je=z.replace(Y,"$&/")+"/"),xe(tt,te,je,"",function(nt){return nt})):tt!=null&&(H(tt)&&(tt=L(tt,je+(!tt.key||Ee&&Ee.key===tt.key?"":(""+tt.key).replace(Y,"$&/")+"/")+z)),te.push(tt)),1;if(Ee=0,ot=ot===""?".":ot+":",T(z))for(var Se=0;Se<z.length;Se++){re=z[Se];var Xe=ot+de(re,Se);Ee+=xe(re,te,je,Xe,tt)}else if(Xe=g(z),typeof Xe=="function")for(z=Xe.call(z),Se=0;!(re=z.next()).done;)re=re.value,Xe=ot+de(re,Se++),Ee+=xe(re,te,je,Xe,tt);else if(re==="object")throw te=String(z),Error("Objects are not valid as a React child (found: "+(te==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":te)+"). If you meant to render a collection of children, use an array instead.");return Ee}function ne(z,te,je){if(z==null)return z;var ot=[],tt=0;return xe(z,ot,"","",function(re){return te.call(je,re,tt++)}),ot}function ge(z){if(z._status===-1){var te=z._result;te=te(),te.then(function(je){(z._status===0||z._status===-1)&&(z._status=1,z._result=je)},function(je){(z._status===0||z._status===-1)&&(z._status=2,z._result=je)}),z._status===-1&&(z._status=0,z._result=te)}if(z._status===1)return z._result.default;throw z._result}var ie={current:null},K={transition:null},me={ReactCurrentDispatcher:ie,ReactCurrentBatchConfig:K,ReactCurrentOwner:I};function ce(){throw Error("act(...) is not supported in production builds of React.")}return Ft.Children={map:ne,forEach:function(z,te,je){ne(z,function(){te.apply(this,arguments)},je)},count:function(z){var te=0;return ne(z,function(){te++}),te},toArray:function(z){return ne(z,function(te){return te})||[]},only:function(z){if(!H(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},Ft.Component=x,Ft.Fragment=t,Ft.Profiler=a,Ft.PureComponent=N,Ft.StrictMode=s,Ft.Suspense=h,Ft.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=me,Ft.act=ce,Ft.cloneElement=function(z,te,je){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var ot=M({},z.props),tt=z.key,re=z.ref,Ee=z._owner;if(te!=null){if(te.ref!==void 0&&(re=te.ref,Ee=I.current),te.key!==void 0&&(tt=""+te.key),z.type&&z.type.defaultProps)var Se=z.type.defaultProps;for(Xe in te)U.call(te,Xe)&&!k.hasOwnProperty(Xe)&&(ot[Xe]=te[Xe]===void 0&&Se!==void 0?Se[Xe]:te[Xe])}var Xe=arguments.length-2;if(Xe===1)ot.children=je;else if(1<Xe){Se=Array(Xe);for(var nt=0;nt<Xe;nt++)Se[nt]=arguments[nt+2];ot.children=Se}return{$$typeof:i,type:z.type,key:tt,ref:re,props:ot,_owner:Ee}},Ft.createContext=function(z){return z={$$typeof:c,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:l,_context:z},z.Consumer=z},Ft.createElement=b,Ft.createFactory=function(z){var te=b.bind(null,z);return te.type=z,te},Ft.createRef=function(){return{current:null}},Ft.forwardRef=function(z){return{$$typeof:d,render:z}},Ft.isValidElement=H,Ft.lazy=function(z){return{$$typeof:v,_payload:{_status:-1,_result:z},_init:ge}},Ft.memo=function(z,te){return{$$typeof:p,type:z,compare:te===void 0?null:te}},Ft.startTransition=function(z){var te=K.transition;K.transition={};try{z()}finally{K.transition=te}},Ft.unstable_act=ce,Ft.useCallback=function(z,te){return ie.current.useCallback(z,te)},Ft.useContext=function(z){return ie.current.useContext(z)},Ft.useDebugValue=function(){},Ft.useDeferredValue=function(z){return ie.current.useDeferredValue(z)},Ft.useEffect=function(z,te){return ie.current.useEffect(z,te)},Ft.useId=function(){return ie.current.useId()},Ft.useImperativeHandle=function(z,te,je){return ie.current.useImperativeHandle(z,te,je)},Ft.useInsertionEffect=function(z,te){return ie.current.useInsertionEffect(z,te)},Ft.useLayoutEffect=function(z,te){return ie.current.useLayoutEffect(z,te)},Ft.useMemo=function(z,te){return ie.current.useMemo(z,te)},Ft.useReducer=function(z,te,je){return ie.current.useReducer(z,te,je)},Ft.useRef=function(z){return ie.current.useRef(z)},Ft.useState=function(z){return ie.current.useState(z)},Ft.useSyncExternalStore=function(z,te,je){return ie.current.useSyncExternalStore(z,te,je)},Ft.useTransition=function(){return ie.current.useTransition()},Ft.version="18.3.1",Ft}var t0;function ch(){return t0||(t0=1,_d.exports=Qx()),_d.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var n0;function e_(){if(n0)return xo;n0=1;var i=ch(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,a=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(d,h,p){var v,_={},g=null,y=null;p!==void 0&&(g=""+p),h.key!==void 0&&(g=""+h.key),h.ref!==void 0&&(y=h.ref);for(v in h)s.call(h,v)&&!l.hasOwnProperty(v)&&(_[v]=h[v]);if(d&&d.defaultProps)for(v in h=d.defaultProps,h)_[v]===void 0&&(_[v]=h[v]);return{$$typeof:e,type:d,key:g,ref:y,props:_,_owner:a.current}}return xo.Fragment=t,xo.jsx=c,xo.jsxs=c,xo}var i0;function t_(){return i0||(i0=1,xd.exports=e_()),xd.exports}var E=t_(),Wl={},yd={exports:{}},Si={},Sd={exports:{}},Md={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var r0;function n_(){return r0||(r0=1,(function(i){function e(K,me){var ce=K.length;K.push(me);e:for(;0<ce;){var z=ce-1>>>1,te=K[z];if(0<a(te,me))K[z]=me,K[ce]=te,ce=z;else break e}}function t(K){return K.length===0?null:K[0]}function s(K){if(K.length===0)return null;var me=K[0],ce=K.pop();if(ce!==me){K[0]=ce;e:for(var z=0,te=K.length,je=te>>>1;z<je;){var ot=2*(z+1)-1,tt=K[ot],re=ot+1,Ee=K[re];if(0>a(tt,ce))re<te&&0>a(Ee,tt)?(K[z]=Ee,K[re]=ce,z=re):(K[z]=tt,K[ot]=ce,z=ot);else if(re<te&&0>a(Ee,ce))K[z]=Ee,K[re]=ce,z=re;else break e}}return me}function a(K,me){var ce=K.sortIndex-me.sortIndex;return ce!==0?ce:K.id-me.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;i.unstable_now=function(){return l.now()}}else{var c=Date,d=c.now();i.unstable_now=function(){return c.now()-d}}var h=[],p=[],v=1,_=null,g=3,y=!1,M=!1,R=!1,x=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(K){for(var me=t(p);me!==null;){if(me.callback===null)s(p);else if(me.startTime<=K)s(p),me.sortIndex=me.expirationTime,e(h,me);else break;me=t(p)}}function T(K){if(R=!1,D(K),!M)if(t(h)!==null)M=!0,ge(U);else{var me=t(p);me!==null&&ie(T,me.startTime-K)}}function U(K,me){M=!1,R&&(R=!1,S(b),b=-1),y=!0;var ce=g;try{for(D(me),_=t(h);_!==null&&(!(_.expirationTime>me)||K&&!G());){var z=_.callback;if(typeof z=="function"){_.callback=null,g=_.priorityLevel;var te=z(_.expirationTime<=me);me=i.unstable_now(),typeof te=="function"?_.callback=te:_===t(h)&&s(h),D(me)}else s(h);_=t(h)}if(_!==null)var je=!0;else{var ot=t(p);ot!==null&&ie(T,ot.startTime-me),je=!1}return je}finally{_=null,g=ce,y=!1}}var I=!1,k=null,b=-1,L=5,H=-1;function G(){return!(i.unstable_now()-H<L)}function Y(){if(k!==null){var K=i.unstable_now();H=K;var me=!0;try{me=k(!0,K)}finally{me?de():(I=!1,k=null)}}else I=!1}var de;if(typeof N=="function")de=function(){N(Y)};else if(typeof MessageChannel<"u"){var xe=new MessageChannel,ne=xe.port2;xe.port1.onmessage=Y,de=function(){ne.postMessage(null)}}else de=function(){x(Y,0)};function ge(K){k=K,I||(I=!0,de())}function ie(K,me){b=x(function(){K(i.unstable_now())},me)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(K){K.callback=null},i.unstable_continueExecution=function(){M||y||(M=!0,ge(U))},i.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<K?Math.floor(1e3/K):5},i.unstable_getCurrentPriorityLevel=function(){return g},i.unstable_getFirstCallbackNode=function(){return t(h)},i.unstable_next=function(K){switch(g){case 1:case 2:case 3:var me=3;break;default:me=g}var ce=g;g=me;try{return K()}finally{g=ce}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(K,me){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var ce=g;g=K;try{return me()}finally{g=ce}},i.unstable_scheduleCallback=function(K,me,ce){var z=i.unstable_now();switch(typeof ce=="object"&&ce!==null?(ce=ce.delay,ce=typeof ce=="number"&&0<ce?z+ce:z):ce=z,K){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=ce+te,K={id:v++,callback:me,priorityLevel:K,startTime:ce,expirationTime:te,sortIndex:-1},ce>z?(K.sortIndex=ce,e(p,K),t(h)===null&&K===t(p)&&(R?(S(b),b=-1):R=!0,ie(T,ce-z))):(K.sortIndex=te,e(h,K),M||y||(M=!0,ge(U))),K},i.unstable_shouldYield=G,i.unstable_wrapCallback=function(K){var me=g;return function(){var ce=g;g=me;try{return K.apply(this,arguments)}finally{g=ce}}}})(Md)),Md}var s0;function i_(){return s0||(s0=1,Sd.exports=n_()),Sd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var a0;function r_(){if(a0)return Si;a0=1;var i=ch(),e=i_();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)r+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,a={};function l(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(a[n]=r,n=0;n<r.length;n++)s.add(r[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},_={};function g(n){return h.call(_,n)?!0:h.call(v,n)?!1:p.test(n)?_[n]=!0:(v[n]=!0,!1)}function y(n,r,o,u){if(o!==null&&o.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return u?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,r,o,u){if(r===null||typeof r>"u"||y(n,r,o,u))return!0;if(u)return!1;if(o!==null)switch(o.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function R(n,r,o,u,f,m,A){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=u,this.attributeNamespace=f,this.mustUseProperty=o,this.propertyName=n,this.type=r,this.sanitizeURL=m,this.removeEmptyString=A}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new R(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];x[r]=new R(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new R(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new R(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new R(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new R(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new R(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new R(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new R(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function N(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(S,N);x[r]=new R(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(S,N);x[r]=new R(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(S,N);x[r]=new R(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new R(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new R("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new R(n,1,!1,n.toLowerCase(),null,!0,!0)});function D(n,r,o,u){var f=x.hasOwnProperty(r)?x[r]:null;(f!==null?f.type!==0:u||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(M(r,o,f,u)&&(o=null),u||f===null?g(r)&&(o===null?n.removeAttribute(r):n.setAttribute(r,""+o)):f.mustUseProperty?n[f.propertyName]=o===null?f.type===3?!1:"":o:(r=f.attributeName,u=f.attributeNamespace,o===null?n.removeAttribute(r):(f=f.type,o=f===3||f===4&&o===!0?"":""+o,u?n.setAttributeNS(u,r,o):n.setAttribute(r,o))))}var T=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,U=Symbol.for("react.element"),I=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),b=Symbol.for("react.strict_mode"),L=Symbol.for("react.profiler"),H=Symbol.for("react.provider"),G=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),de=Symbol.for("react.suspense"),xe=Symbol.for("react.suspense_list"),ne=Symbol.for("react.memo"),ge=Symbol.for("react.lazy"),ie=Symbol.for("react.offscreen"),K=Symbol.iterator;function me(n){return n===null||typeof n!="object"?null:(n=K&&n[K]||n["@@iterator"],typeof n=="function"?n:null)}var ce=Object.assign,z;function te(n){if(z===void 0)try{throw Error()}catch(o){var r=o.stack.trim().match(/\n( *(at )?)/);z=r&&r[1]||""}return`
`+z+n}var je=!1;function ot(n,r){if(!n||je)return"";je=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(pe){var u=pe}Reflect.construct(n,[],r)}else{try{r.call()}catch(pe){u=pe}n.call(r.prototype)}else{try{throw Error()}catch(pe){u=pe}n()}}catch(pe){if(pe&&u&&typeof pe.stack=="string"){for(var f=pe.stack.split(`
`),m=u.stack.split(`
`),A=f.length-1,B=m.length-1;1<=A&&0<=B&&f[A]!==m[B];)B--;for(;1<=A&&0<=B;A--,B--)if(f[A]!==m[B]){if(A!==1||B!==1)do if(A--,B--,0>B||f[A]!==m[B]){var W=`
`+f[A].replace(" at new "," at ");return n.displayName&&W.includes("<anonymous>")&&(W=W.replace("<anonymous>",n.displayName)),W}while(1<=A&&0<=B);break}}}finally{je=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?te(n):""}function tt(n){switch(n.tag){case 5:return te(n.type);case 16:return te("Lazy");case 13:return te("Suspense");case 19:return te("SuspenseList");case 0:case 2:case 15:return n=ot(n.type,!1),n;case 11:return n=ot(n.type.render,!1),n;case 1:return n=ot(n.type,!0),n;default:return""}}function re(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case k:return"Fragment";case I:return"Portal";case L:return"Profiler";case b:return"StrictMode";case de:return"Suspense";case xe:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case G:return(n.displayName||"Context")+".Consumer";case H:return(n._context.displayName||"Context")+".Provider";case Y:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ne:return r=n.displayName||null,r!==null?r:re(n.type)||"Memo";case ge:r=n._payload,n=n._init;try{return re(n(r))}catch{}}return null}function Ee(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return re(r);case 8:return r===b?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function Se(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Xe(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function nt(n){var r=Xe(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),u=""+n[r];if(!n.hasOwnProperty(r)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var f=o.get,m=o.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return f.call(this)},set:function(A){u=""+A,m.call(this,A)}}),Object.defineProperty(n,r,{enumerable:o.enumerable}),{getValue:function(){return u},setValue:function(A){u=""+A},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function Ke(n){n._valueTracker||(n._valueTracker=nt(n))}function Gt(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var o=r.getValue(),u="";return n&&(u=Xe(n)?n.checked?"true":"false":n.value),n=u,n!==o?(r.setValue(n),!0):!1}function _t(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function wt(n,r){var o=r.checked;return ce({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function It(n,r){var o=r.defaultValue==null?"":r.defaultValue,u=r.checked!=null?r.checked:r.defaultChecked;o=Se(r.value!=null?r.value:o),n._wrapperState={initialChecked:u,initialValue:o,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function bt(n,r){r=r.checked,r!=null&&D(n,"checked",r,!1)}function Kt(n,r){bt(n,r);var o=Se(r.value),u=r.type;if(o!=null)u==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?Wt(n,r.type,o):r.hasOwnProperty("defaultValue")&&Wt(n,r.type,Se(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function an(n,r,o){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var u=r.type;if(!(u!=="submit"&&u!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,o||r===n.value||(n.value=r),n.defaultValue=r}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function Wt(n,r,o){(r!=="number"||_t(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var Yt=Array.isArray;function Ot(n,r,o,u){if(n=n.options,r){r={};for(var f=0;f<o.length;f++)r["$"+o[f]]=!0;for(o=0;o<n.length;o++)f=r.hasOwnProperty("$"+n[o].value),n[o].selected!==f&&(n[o].selected=f),f&&u&&(n[o].defaultSelected=!0)}else{for(o=""+Se(o),r=null,f=0;f<n.length;f++){if(n[f].value===o){n[f].selected=!0,u&&(n[f].defaultSelected=!0);return}r!==null||n[f].disabled||(r=n[f])}r!==null&&(r.selected=!0)}}function nn(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return ce({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function $(n,r){var o=r.value;if(o==null){if(o=r.children,r=r.defaultValue,o!=null){if(r!=null)throw Error(t(92));if(Yt(o)){if(1<o.length)throw Error(t(93));o=o[0]}r=o}r==null&&(r=""),o=r}n._wrapperState={initialValue:Se(o)}}function bn(n,r){var o=Se(r.value),u=Se(r.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),r.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),u!=null&&(n.defaultValue=""+u)}function kt(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function O(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function w(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?O(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var ee,oe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,o,u,f){MSApp.execUnsafeLocalFunction(function(){return n(r,o,u,f)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(ee=ee||document.createElement("div"),ee.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=ee.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function he(n,r){if(r){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=r;return}}n.textContent=r}var Ce={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Re=["Webkit","ms","Moz","O"];Object.keys(Ce).forEach(function(n){Re.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),Ce[r]=Ce[n]})});function ve(n,r,o){return r==null||typeof r=="boolean"||r===""?"":o||typeof r!="number"||r===0||Ce.hasOwnProperty(n)&&Ce[n]?(""+r).trim():r+"px"}function X(n,r){n=n.style;for(var o in r)if(r.hasOwnProperty(o)){var u=o.indexOf("--")===0,f=ve(o,r[o],u);o==="float"&&(o="cssFloat"),u?n.setProperty(o,f):n[o]=f}}var be=ce({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function We(n,r){if(r){if(be[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function Oe(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var De=null;function Qe(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var at=null,ht=null,j=null;function Ie(n){if(n=no(n)){if(typeof at!="function")throw Error(t(280));var r=n.stateNode;r&&(r=sl(r),at(n.stateNode,n.type,r))}}function ye(n){ht?j?j.push(n):j=[n]:ht=n}function ke(){if(ht){var n=ht,r=j;if(j=ht=null,Ie(n),r)for(n=0;n<r.length;n++)Ie(r[n])}}function Ue(n,r){return n(r)}function Me(){}var et=!1;function Ze(n,r,o){if(et)return n(r,o);et=!0;try{return Ue(n,r,o)}finally{et=!1,(ht!==null||j!==null)&&(Me(),ke())}}function $t(n,r){var o=n.stateNode;if(o===null)return null;var u=sl(o);if(u===null)return null;o=u[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,r,typeof o));return o}var Bt=!1;if(d)try{var fn={};Object.defineProperty(fn,"passive",{get:function(){Bt=!0}}),window.addEventListener("test",fn,fn),window.removeEventListener("test",fn,fn)}catch{Bt=!1}function Xn(n,r,o,u,f,m,A,B,W){var pe=Array.prototype.slice.call(arguments,3);try{r.apply(o,pe)}catch(Ae){this.onError(Ae)}}var Vi=!1,Hi=null,si=!1,_e=null,C={onError:function(n){Vi=!0,Hi=n}};function F(n,r,o,u,f,m,A,B,W){Vi=!1,Hi=null,Xn.apply(C,arguments)}function J(n,r,o,u,f,m,A,B,W){if(F.apply(this,arguments),Vi){if(Vi){var pe=Hi;Vi=!1,Hi=null}else throw Error(t(198));si||(si=!0,_e=pe)}}function fe(n){var r=n,o=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(o=r.return),n=r.return;while(n)}return r.tag===3?o:null}function we(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function Ye(n){if(fe(n)!==n)throw Error(t(188))}function ze(n){var r=n.alternate;if(!r){if(r=fe(n),r===null)throw Error(t(188));return r!==n?null:n}for(var o=n,u=r;;){var f=o.return;if(f===null)break;var m=f.alternate;if(m===null){if(u=f.return,u!==null){o=u;continue}break}if(f.child===m.child){for(m=f.child;m;){if(m===o)return Ye(f),n;if(m===u)return Ye(f),r;m=m.sibling}throw Error(t(188))}if(o.return!==u.return)o=f,u=m;else{for(var A=!1,B=f.child;B;){if(B===o){A=!0,o=f,u=m;break}if(B===u){A=!0,u=f,o=m;break}B=B.sibling}if(!A){for(B=m.child;B;){if(B===o){A=!0,o=m,u=f;break}if(B===u){A=!0,u=m,o=f;break}B=B.sibling}if(!A)throw Error(t(189))}}if(o.alternate!==u)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:r}function At(n){return n=ze(n),n!==null?zt(n):null}function zt(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=zt(n);if(r!==null)return r;n=n.sibling}return null}var pt=e.unstable_scheduleCallback,Jt=e.unstable_cancelCallback,dt=e.unstable_shouldYield,Xt=e.unstable_requestPaint,Pt=e.unstable_now,hn=e.unstable_getCurrentPriorityLevel,Tn=e.unstable_ImmediatePriority,P=e.unstable_UserBlockingPriority,q=e.unstable_NormalPriority,ue=e.unstable_LowPriority,se=e.unstable_IdlePriority,Q=null,Le=null;function Ge(n){if(Le&&typeof Le.onCommitFiberRoot=="function")try{Le.onCommitFiberRoot(Q,n,void 0,(n.current.flags&128)===128)}catch{}}var Pe=Math.clz32?Math.clz32:yt,it=Math.log,ct=Math.LN2;function yt(n){return n>>>=0,n===0?32:31-(it(n)/ct|0)|0}var Et=64,ut=4194304;function Ut(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function on(n,r){var o=n.pendingLanes;if(o===0)return 0;var u=0,f=n.suspendedLanes,m=n.pingedLanes,A=o&268435455;if(A!==0){var B=A&~f;B!==0?u=Ut(B):(m&=A,m!==0&&(u=Ut(m)))}else A=o&~f,A!==0?u=Ut(A):m!==0&&(u=Ut(m));if(u===0)return 0;if(r!==0&&r!==u&&(r&f)===0&&(f=u&-u,m=r&-r,f>=m||f===16&&(m&4194240)!==0))return r;if((u&4)!==0&&(u|=o&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=u;0<r;)o=31-Pe(r),f=1<<o,u|=n[o],r&=~f;return u}function cn(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function tn(n,r){for(var o=n.suspendedLanes,u=n.pingedLanes,f=n.expirationTimes,m=n.pendingLanes;0<m;){var A=31-Pe(m),B=1<<A,W=f[A];W===-1?((B&o)===0||(B&u)!==0)&&(f[A]=cn(B,r)):W<=r&&(n.expiredLanes|=B),m&=~B}}function Vt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function $e(){var n=Et;return Et<<=1,(Et&4194240)===0&&(Et=64),n}function Nn(n){for(var r=[],o=0;31>o;o++)r.push(n);return r}function Ct(n,r,o){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-Pe(r),n[r]=o}function qn(n,r){var o=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<o;){var f=31-Pe(o),m=1<<f;r[f]=0,u[f]=-1,n[f]=-1,o&=~m}}function Zn(n,r){var o=n.entangledLanes|=r;for(n=n.entanglements;o;){var u=31-Pe(o),f=1<<u;f&r|n[u]&r&&(n[u]|=r),o&=~f}}var Rt=0;function Gi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var qt,rn,ai,Qt,oi,mi=!1,ar=[],Wi=null,Xi=null,Ve=null,Nt=new Map,yn=new Map,xn=[],ys="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Oh(n,r){switch(n){case"focusin":case"focusout":Wi=null;break;case"dragenter":case"dragleave":Xi=null;break;case"mouseover":case"mouseout":Ve=null;break;case"pointerover":case"pointerout":Nt.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":yn.delete(r.pointerId)}}function Ha(n,r,o,u,f,m){return n===null||n.nativeEvent!==m?(n={blockedOn:r,domEventName:o,eventSystemFlags:u,nativeEvent:m,targetContainers:[f]},r!==null&&(r=no(r),r!==null&&rn(r)),n):(n.eventSystemFlags|=u,r=n.targetContainers,f!==null&&r.indexOf(f)===-1&&r.push(f),n)}function Mv(n,r,o,u,f){switch(r){case"focusin":return Wi=Ha(Wi,n,r,o,u,f),!0;case"dragenter":return Xi=Ha(Xi,n,r,o,u,f),!0;case"mouseover":return Ve=Ha(Ve,n,r,o,u,f),!0;case"pointerover":var m=f.pointerId;return Nt.set(m,Ha(Nt.get(m)||null,n,r,o,u,f)),!0;case"gotpointercapture":return m=f.pointerId,yn.set(m,Ha(yn.get(m)||null,n,r,o,u,f)),!0}return!1}function kh(n){var r=Ss(n.target);if(r!==null){var o=fe(r);if(o!==null){if(r=o.tag,r===13){if(r=we(o),r!==null){n.blockedOn=r,oi(n.priority,function(){ai(o)});return}}else if(r===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Xo(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var o=Xc(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var u=new o.constructor(o.type,o);De=u,o.target.dispatchEvent(u),De=null}else return r=no(o),r!==null&&rn(r),n.blockedOn=o,!1;r.shift()}return!0}function zh(n,r,o){Xo(n)&&o.delete(r)}function wv(){mi=!1,Wi!==null&&Xo(Wi)&&(Wi=null),Xi!==null&&Xo(Xi)&&(Xi=null),Ve!==null&&Xo(Ve)&&(Ve=null),Nt.forEach(zh),yn.forEach(zh)}function Ga(n,r){n.blockedOn===r&&(n.blockedOn=null,mi||(mi=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,wv)))}function Wa(n){function r(f){return Ga(f,n)}if(0<ar.length){Ga(ar[0],n);for(var o=1;o<ar.length;o++){var u=ar[o];u.blockedOn===n&&(u.blockedOn=null)}}for(Wi!==null&&Ga(Wi,n),Xi!==null&&Ga(Xi,n),Ve!==null&&Ga(Ve,n),Nt.forEach(r),yn.forEach(r),o=0;o<xn.length;o++)u=xn[o],u.blockedOn===n&&(u.blockedOn=null);for(;0<xn.length&&(o=xn[0],o.blockedOn===null);)kh(o),o.blockedOn===null&&xn.shift()}var $s=T.ReactCurrentBatchConfig,jo=!0;function Ev(n,r,o,u){var f=Rt,m=$s.transition;$s.transition=null;try{Rt=1,Wc(n,r,o,u)}finally{Rt=f,$s.transition=m}}function bv(n,r,o,u){var f=Rt,m=$s.transition;$s.transition=null;try{Rt=4,Wc(n,r,o,u)}finally{Rt=f,$s.transition=m}}function Wc(n,r,o,u){if(jo){var f=Xc(n,r,o,u);if(f===null)lu(n,r,u,Yo,o),Oh(n,u);else if(Mv(f,n,r,o,u))u.stopPropagation();else if(Oh(n,u),r&4&&-1<ys.indexOf(n)){for(;f!==null;){var m=no(f);if(m!==null&&qt(m),m=Xc(n,r,o,u),m===null&&lu(n,r,u,Yo,o),m===f)break;f=m}f!==null&&u.stopPropagation()}else lu(n,r,u,null,o)}}var Yo=null;function Xc(n,r,o,u){if(Yo=null,n=Qe(u),n=Ss(n),n!==null)if(r=fe(n),r===null)n=null;else if(o=r.tag,o===13){if(n=we(r),n!==null)return n;n=null}else if(o===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return Yo=n,null}function Bh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(hn()){case Tn:return 1;case P:return 4;case q:case ue:return 16;case se:return 536870912;default:return 16}default:return 16}}var Hr=null,jc=null,$o=null;function Vh(){if($o)return $o;var n,r=jc,o=r.length,u,f="value"in Hr?Hr.value:Hr.textContent,m=f.length;for(n=0;n<o&&r[n]===f[n];n++);var A=o-n;for(u=1;u<=A&&r[o-u]===f[m-u];u++);return $o=f.slice(n,1<u?1-u:void 0)}function qo(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function Zo(){return!0}function Hh(){return!1}function Ei(n){function r(o,u,f,m,A){this._reactName=o,this._targetInst=f,this.type=u,this.nativeEvent=m,this.target=A,this.currentTarget=null;for(var B in n)n.hasOwnProperty(B)&&(o=n[B],this[B]=o?o(m):m[B]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?Zo:Hh,this.isPropagationStopped=Hh,this}return ce(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Zo)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Zo)},persist:function(){},isPersistent:Zo}),r}var qs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yc=Ei(qs),Xa=ce({},qs,{view:0,detail:0}),Tv=Ei(Xa),$c,qc,ja,Ko=ce({},Xa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ja&&(ja&&n.type==="mousemove"?($c=n.screenX-ja.screenX,qc=n.screenY-ja.screenY):qc=$c=0,ja=n),$c)},movementY:function(n){return"movementY"in n?n.movementY:qc}}),Gh=Ei(Ko),Av=ce({},Ko,{dataTransfer:0}),Cv=Ei(Av),Pv=ce({},Xa,{relatedTarget:0}),Zc=Ei(Pv),Rv=ce({},qs,{animationName:0,elapsedTime:0,pseudoElement:0}),Nv=Ei(Rv),Lv=ce({},qs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Dv=Ei(Lv),Iv=ce({},qs,{data:0}),Wh=Ei(Iv),Uv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Fv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ov={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function kv(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=Ov[n])?!!r[n]:!1}function Kc(){return kv}var zv=ce({},Xa,{key:function(n){if(n.key){var r=Uv[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=qo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Fv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kc,charCode:function(n){return n.type==="keypress"?qo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?qo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Bv=Ei(zv),Vv=ce({},Ko,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xh=Ei(Vv),Hv=ce({},Xa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kc}),Gv=Ei(Hv),Wv=ce({},qs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xv=Ei(Wv),jv=ce({},Ko,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Yv=Ei(jv),$v=[9,13,27,32],Jc=d&&"CompositionEvent"in window,Ya=null;d&&"documentMode"in document&&(Ya=document.documentMode);var qv=d&&"TextEvent"in window&&!Ya,jh=d&&(!Jc||Ya&&8<Ya&&11>=Ya),Yh=" ",$h=!1;function qh(n,r){switch(n){case"keyup":return $v.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Zh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Zs=!1;function Zv(n,r){switch(n){case"compositionend":return Zh(r);case"keypress":return r.which!==32?null:($h=!0,Yh);case"textInput":return n=r.data,n===Yh&&$h?null:n;default:return null}}function Kv(n,r){if(Zs)return n==="compositionend"||!Jc&&qh(n,r)?(n=Vh(),$o=jc=Hr=null,Zs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return jh&&r.locale!=="ko"?null:r.data;default:return null}}var Jv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Kh(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!Jv[n.type]:r==="textarea"}function Jh(n,r,o,u){ye(u),r=nl(r,"onChange"),0<r.length&&(o=new Yc("onChange","change",null,o,u),n.push({event:o,listeners:r}))}var $a=null,qa=null;function Qv(n){gp(n,0)}function Jo(n){var r=ta(n);if(Gt(r))return n}function ex(n,r){if(n==="change")return r}var Qh=!1;if(d){var Qc;if(d){var eu="oninput"in document;if(!eu){var ep=document.createElement("div");ep.setAttribute("oninput","return;"),eu=typeof ep.oninput=="function"}Qc=eu}else Qc=!1;Qh=Qc&&(!document.documentMode||9<document.documentMode)}function tp(){$a&&($a.detachEvent("onpropertychange",np),qa=$a=null)}function np(n){if(n.propertyName==="value"&&Jo(qa)){var r=[];Jh(r,qa,n,Qe(n)),Ze(Qv,r)}}function tx(n,r,o){n==="focusin"?(tp(),$a=r,qa=o,$a.attachEvent("onpropertychange",np)):n==="focusout"&&tp()}function nx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Jo(qa)}function ix(n,r){if(n==="click")return Jo(r)}function rx(n,r){if(n==="input"||n==="change")return Jo(r)}function sx(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var ji=typeof Object.is=="function"?Object.is:sx;function Za(n,r){if(ji(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var o=Object.keys(n),u=Object.keys(r);if(o.length!==u.length)return!1;for(u=0;u<o.length;u++){var f=o[u];if(!h.call(r,f)||!ji(n[f],r[f]))return!1}return!0}function ip(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function rp(n,r){var o=ip(n);n=0;for(var u;o;){if(o.nodeType===3){if(u=n+o.textContent.length,n<=r&&u>=r)return{node:o,offset:r-n};n=u}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=ip(o)}}function sp(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?sp(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function ap(){for(var n=window,r=_t();r instanceof n.HTMLIFrameElement;){try{var o=typeof r.contentWindow.location.href=="string"}catch{o=!1}if(o)n=r.contentWindow;else break;r=_t(n.document)}return r}function tu(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function ax(n){var r=ap(),o=n.focusedElem,u=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&sp(o.ownerDocument.documentElement,o)){if(u!==null&&tu(o)){if(r=u.start,n=u.end,n===void 0&&(n=r),"selectionStart"in o)o.selectionStart=r,o.selectionEnd=Math.min(n,o.value.length);else if(n=(r=o.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var f=o.textContent.length,m=Math.min(u.start,f);u=u.end===void 0?m:Math.min(u.end,f),!n.extend&&m>u&&(f=u,u=m,m=f),f=rp(o,m);var A=rp(o,u);f&&A&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==A.node||n.focusOffset!==A.offset)&&(r=r.createRange(),r.setStart(f.node,f.offset),n.removeAllRanges(),m>u?(n.addRange(r),n.extend(A.node,A.offset)):(r.setEnd(A.node,A.offset),n.addRange(r)))}}for(r=[],n=o;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<r.length;o++)n=r[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ox=d&&"documentMode"in document&&11>=document.documentMode,Ks=null,nu=null,Ka=null,iu=!1;function op(n,r,o){var u=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;iu||Ks==null||Ks!==_t(u)||(u=Ks,"selectionStart"in u&&tu(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),Ka&&Za(Ka,u)||(Ka=u,u=nl(nu,"onSelect"),0<u.length&&(r=new Yc("onSelect","select",null,r,o),n.push({event:r,listeners:u}),r.target=Ks)))}function Qo(n,r){var o={};return o[n.toLowerCase()]=r.toLowerCase(),o["Webkit"+n]="webkit"+r,o["Moz"+n]="moz"+r,o}var Js={animationend:Qo("Animation","AnimationEnd"),animationiteration:Qo("Animation","AnimationIteration"),animationstart:Qo("Animation","AnimationStart"),transitionend:Qo("Transition","TransitionEnd")},ru={},lp={};d&&(lp=document.createElement("div").style,"AnimationEvent"in window||(delete Js.animationend.animation,delete Js.animationiteration.animation,delete Js.animationstart.animation),"TransitionEvent"in window||delete Js.transitionend.transition);function el(n){if(ru[n])return ru[n];if(!Js[n])return n;var r=Js[n],o;for(o in r)if(r.hasOwnProperty(o)&&o in lp)return ru[n]=r[o];return n}var cp=el("animationend"),up=el("animationiteration"),dp=el("animationstart"),fp=el("transitionend"),hp=new Map,pp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Gr(n,r){hp.set(n,r),l(r,[n])}for(var su=0;su<pp.length;su++){var au=pp[su],lx=au.toLowerCase(),cx=au[0].toUpperCase()+au.slice(1);Gr(lx,"on"+cx)}Gr(cp,"onAnimationEnd"),Gr(up,"onAnimationIteration"),Gr(dp,"onAnimationStart"),Gr("dblclick","onDoubleClick"),Gr("focusin","onFocus"),Gr("focusout","onBlur"),Gr(fp,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ja="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ux=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ja));function mp(n,r,o){var u=n.type||"unknown-event";n.currentTarget=o,J(u,r,void 0,n),n.currentTarget=null}function gp(n,r){r=(r&4)!==0;for(var o=0;o<n.length;o++){var u=n[o],f=u.event;u=u.listeners;e:{var m=void 0;if(r)for(var A=u.length-1;0<=A;A--){var B=u[A],W=B.instance,pe=B.currentTarget;if(B=B.listener,W!==m&&f.isPropagationStopped())break e;mp(f,B,pe),m=W}else for(A=0;A<u.length;A++){if(B=u[A],W=B.instance,pe=B.currentTarget,B=B.listener,W!==m&&f.isPropagationStopped())break e;mp(f,B,pe),m=W}}}if(si)throw n=_e,si=!1,_e=null,n}function gn(n,r){var o=r[pu];o===void 0&&(o=r[pu]=new Set);var u=n+"__bubble";o.has(u)||(vp(r,n,2,!1),o.add(u))}function ou(n,r,o){var u=0;r&&(u|=4),vp(o,n,u,r)}var tl="_reactListening"+Math.random().toString(36).slice(2);function Qa(n){if(!n[tl]){n[tl]=!0,s.forEach(function(o){o!=="selectionchange"&&(ux.has(o)||ou(o,!1,n),ou(o,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[tl]||(r[tl]=!0,ou("selectionchange",!1,r))}}function vp(n,r,o,u){switch(Bh(r)){case 1:var f=Ev;break;case 4:f=bv;break;default:f=Wc}o=f.bind(null,r,o,n),f=void 0,!Bt||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(f=!0),u?f!==void 0?n.addEventListener(r,o,{capture:!0,passive:f}):n.addEventListener(r,o,!0):f!==void 0?n.addEventListener(r,o,{passive:f}):n.addEventListener(r,o,!1)}function lu(n,r,o,u,f){var m=u;if((r&1)===0&&(r&2)===0&&u!==null)e:for(;;){if(u===null)return;var A=u.tag;if(A===3||A===4){var B=u.stateNode.containerInfo;if(B===f||B.nodeType===8&&B.parentNode===f)break;if(A===4)for(A=u.return;A!==null;){var W=A.tag;if((W===3||W===4)&&(W=A.stateNode.containerInfo,W===f||W.nodeType===8&&W.parentNode===f))return;A=A.return}for(;B!==null;){if(A=Ss(B),A===null)return;if(W=A.tag,W===5||W===6){u=m=A;continue e}B=B.parentNode}}u=u.return}Ze(function(){var pe=m,Ae=Qe(o),Ne=[];e:{var Te=hp.get(n);if(Te!==void 0){var Je=Yc,lt=n;switch(n){case"keypress":if(qo(o)===0)break e;case"keydown":case"keyup":Je=Bv;break;case"focusin":lt="focus",Je=Zc;break;case"focusout":lt="blur",Je=Zc;break;case"beforeblur":case"afterblur":Je=Zc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Je=Gh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Je=Cv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Je=Gv;break;case cp:case up:case dp:Je=Nv;break;case fp:Je=Xv;break;case"scroll":Je=Tv;break;case"wheel":Je=Yv;break;case"copy":case"cut":case"paste":Je=Dv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Je=Xh}var ft=(r&4)!==0,Rn=!ft&&n==="scroll",ae=ft?Te!==null?Te+"Capture":null:Te;ft=[];for(var Z=pe,le;Z!==null;){le=Z;var Fe=le.stateNode;if(le.tag===5&&Fe!==null&&(le=Fe,ae!==null&&(Fe=$t(Z,ae),Fe!=null&&ft.push(eo(Z,Fe,le)))),Rn)break;Z=Z.return}0<ft.length&&(Te=new Je(Te,lt,null,o,Ae),Ne.push({event:Te,listeners:ft}))}}if((r&7)===0){e:{if(Te=n==="mouseover"||n==="pointerover",Je=n==="mouseout"||n==="pointerout",Te&&o!==De&&(lt=o.relatedTarget||o.fromElement)&&(Ss(lt)||lt[Sr]))break e;if((Je||Te)&&(Te=Ae.window===Ae?Ae:(Te=Ae.ownerDocument)?Te.defaultView||Te.parentWindow:window,Je?(lt=o.relatedTarget||o.toElement,Je=pe,lt=lt?Ss(lt):null,lt!==null&&(Rn=fe(lt),lt!==Rn||lt.tag!==5&&lt.tag!==6)&&(lt=null)):(Je=null,lt=pe),Je!==lt)){if(ft=Gh,Fe="onMouseLeave",ae="onMouseEnter",Z="mouse",(n==="pointerout"||n==="pointerover")&&(ft=Xh,Fe="onPointerLeave",ae="onPointerEnter",Z="pointer"),Rn=Je==null?Te:ta(Je),le=lt==null?Te:ta(lt),Te=new ft(Fe,Z+"leave",Je,o,Ae),Te.target=Rn,Te.relatedTarget=le,Fe=null,Ss(Ae)===pe&&(ft=new ft(ae,Z+"enter",lt,o,Ae),ft.target=le,ft.relatedTarget=Rn,Fe=ft),Rn=Fe,Je&&lt)t:{for(ft=Je,ae=lt,Z=0,le=ft;le;le=Qs(le))Z++;for(le=0,Fe=ae;Fe;Fe=Qs(Fe))le++;for(;0<Z-le;)ft=Qs(ft),Z--;for(;0<le-Z;)ae=Qs(ae),le--;for(;Z--;){if(ft===ae||ae!==null&&ft===ae.alternate)break t;ft=Qs(ft),ae=Qs(ae)}ft=null}else ft=null;Je!==null&&xp(Ne,Te,Je,ft,!1),lt!==null&&Rn!==null&&xp(Ne,Rn,lt,ft,!0)}}e:{if(Te=pe?ta(pe):window,Je=Te.nodeName&&Te.nodeName.toLowerCase(),Je==="select"||Je==="input"&&Te.type==="file")var mt=ex;else if(Kh(Te))if(Qh)mt=rx;else{mt=nx;var gt=tx}else(Je=Te.nodeName)&&Je.toLowerCase()==="input"&&(Te.type==="checkbox"||Te.type==="radio")&&(mt=ix);if(mt&&(mt=mt(n,pe))){Jh(Ne,mt,o,Ae);break e}gt&&gt(n,Te,pe),n==="focusout"&&(gt=Te._wrapperState)&&gt.controlled&&Te.type==="number"&&Wt(Te,"number",Te.value)}switch(gt=pe?ta(pe):window,n){case"focusin":(Kh(gt)||gt.contentEditable==="true")&&(Ks=gt,nu=pe,Ka=null);break;case"focusout":Ka=nu=Ks=null;break;case"mousedown":iu=!0;break;case"contextmenu":case"mouseup":case"dragend":iu=!1,op(Ne,o,Ae);break;case"selectionchange":if(ox)break;case"keydown":case"keyup":op(Ne,o,Ae)}var vt;if(Jc)e:{switch(n){case"compositionstart":var St="onCompositionStart";break e;case"compositionend":St="onCompositionEnd";break e;case"compositionupdate":St="onCompositionUpdate";break e}St=void 0}else Zs?qh(n,o)&&(St="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(St="onCompositionStart");St&&(jh&&o.locale!=="ko"&&(Zs||St!=="onCompositionStart"?St==="onCompositionEnd"&&Zs&&(vt=Vh()):(Hr=Ae,jc="value"in Hr?Hr.value:Hr.textContent,Zs=!0)),gt=nl(pe,St),0<gt.length&&(St=new Wh(St,n,null,o,Ae),Ne.push({event:St,listeners:gt}),vt?St.data=vt:(vt=Zh(o),vt!==null&&(St.data=vt)))),(vt=qv?Zv(n,o):Kv(n,o))&&(pe=nl(pe,"onBeforeInput"),0<pe.length&&(Ae=new Wh("onBeforeInput","beforeinput",null,o,Ae),Ne.push({event:Ae,listeners:pe}),Ae.data=vt))}gp(Ne,r)})}function eo(n,r,o){return{instance:n,listener:r,currentTarget:o}}function nl(n,r){for(var o=r+"Capture",u=[];n!==null;){var f=n,m=f.stateNode;f.tag===5&&m!==null&&(f=m,m=$t(n,o),m!=null&&u.unshift(eo(n,m,f)),m=$t(n,r),m!=null&&u.push(eo(n,m,f))),n=n.return}return u}function Qs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function xp(n,r,o,u,f){for(var m=r._reactName,A=[];o!==null&&o!==u;){var B=o,W=B.alternate,pe=B.stateNode;if(W!==null&&W===u)break;B.tag===5&&pe!==null&&(B=pe,f?(W=$t(o,m),W!=null&&A.unshift(eo(o,W,B))):f||(W=$t(o,m),W!=null&&A.push(eo(o,W,B)))),o=o.return}A.length!==0&&n.push({event:r,listeners:A})}var dx=/\r\n?/g,fx=/\u0000|\uFFFD/g;function _p(n){return(typeof n=="string"?n:""+n).replace(dx,`
`).replace(fx,"")}function il(n,r,o){if(r=_p(r),_p(n)!==r&&o)throw Error(t(425))}function rl(){}var cu=null,uu=null;function du(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var fu=typeof setTimeout=="function"?setTimeout:void 0,hx=typeof clearTimeout=="function"?clearTimeout:void 0,yp=typeof Promise=="function"?Promise:void 0,px=typeof queueMicrotask=="function"?queueMicrotask:typeof yp<"u"?function(n){return yp.resolve(null).then(n).catch(mx)}:fu;function mx(n){setTimeout(function(){throw n})}function hu(n,r){var o=r,u=0;do{var f=o.nextSibling;if(n.removeChild(o),f&&f.nodeType===8)if(o=f.data,o==="/$"){if(u===0){n.removeChild(f),Wa(r);return}u--}else o!=="$"&&o!=="$?"&&o!=="$!"||u++;o=f}while(o);Wa(r)}function Wr(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function Sp(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(r===0)return n;r--}else o==="/$"&&r++}n=n.previousSibling}return null}var ea=Math.random().toString(36).slice(2),or="__reactFiber$"+ea,to="__reactProps$"+ea,Sr="__reactContainer$"+ea,pu="__reactEvents$"+ea,gx="__reactListeners$"+ea,vx="__reactHandles$"+ea;function Ss(n){var r=n[or];if(r)return r;for(var o=n.parentNode;o;){if(r=o[Sr]||o[or]){if(o=r.alternate,r.child!==null||o!==null&&o.child!==null)for(n=Sp(n);n!==null;){if(o=n[or])return o;n=Sp(n)}return r}n=o,o=n.parentNode}return null}function no(n){return n=n[or]||n[Sr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ta(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function sl(n){return n[to]||null}var mu=[],na=-1;function Xr(n){return{current:n}}function vn(n){0>na||(n.current=mu[na],mu[na]=null,na--)}function pn(n,r){na++,mu[na]=n.current,n.current=r}var jr={},Kn=Xr(jr),gi=Xr(!1),Ms=jr;function ia(n,r){var o=n.type.contextTypes;if(!o)return jr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===r)return u.__reactInternalMemoizedMaskedChildContext;var f={},m;for(m in o)f[m]=r[m];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=f),f}function vi(n){return n=n.childContextTypes,n!=null}function al(){vn(gi),vn(Kn)}function Mp(n,r,o){if(Kn.current!==jr)throw Error(t(168));pn(Kn,r),pn(gi,o)}function wp(n,r,o){var u=n.stateNode;if(r=r.childContextTypes,typeof u.getChildContext!="function")return o;u=u.getChildContext();for(var f in u)if(!(f in r))throw Error(t(108,Ee(n)||"Unknown",f));return ce({},o,u)}function ol(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||jr,Ms=Kn.current,pn(Kn,n),pn(gi,gi.current),!0}function Ep(n,r,o){var u=n.stateNode;if(!u)throw Error(t(169));o?(n=wp(n,r,Ms),u.__reactInternalMemoizedMergedChildContext=n,vn(gi),vn(Kn),pn(Kn,n)):vn(gi),pn(gi,o)}var Mr=null,ll=!1,gu=!1;function bp(n){Mr===null?Mr=[n]:Mr.push(n)}function xx(n){ll=!0,bp(n)}function Yr(){if(!gu&&Mr!==null){gu=!0;var n=0,r=Rt;try{var o=Mr;for(Rt=1;n<o.length;n++){var u=o[n];do u=u(!0);while(u!==null)}Mr=null,ll=!1}catch(f){throw Mr!==null&&(Mr=Mr.slice(n+1)),pt(Tn,Yr),f}finally{Rt=r,gu=!1}}return null}var ra=[],sa=0,cl=null,ul=0,Li=[],Di=0,ws=null,wr=1,Er="";function Es(n,r){ra[sa++]=ul,ra[sa++]=cl,cl=n,ul=r}function Tp(n,r,o){Li[Di++]=wr,Li[Di++]=Er,Li[Di++]=ws,ws=n;var u=wr;n=Er;var f=32-Pe(u)-1;u&=~(1<<f),o+=1;var m=32-Pe(r)+f;if(30<m){var A=f-f%5;m=(u&(1<<A)-1).toString(32),u>>=A,f-=A,wr=1<<32-Pe(r)+f|o<<f|u,Er=m+n}else wr=1<<m|o<<f|u,Er=n}function vu(n){n.return!==null&&(Es(n,1),Tp(n,1,0))}function xu(n){for(;n===cl;)cl=ra[--sa],ra[sa]=null,ul=ra[--sa],ra[sa]=null;for(;n===ws;)ws=Li[--Di],Li[Di]=null,Er=Li[--Di],Li[Di]=null,wr=Li[--Di],Li[Di]=null}var bi=null,Ti=null,_n=!1,Yi=null;function Ap(n,r){var o=Oi(5,null,null,0);o.elementType="DELETED",o.stateNode=r,o.return=n,r=n.deletions,r===null?(n.deletions=[o],n.flags|=16):r.push(o)}function Cp(n,r){switch(n.tag){case 5:var o=n.type;return r=r.nodeType!==1||o.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,bi=n,Ti=Wr(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,bi=n,Ti=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(o=ws!==null?{id:wr,overflow:Er}:null,n.memoizedState={dehydrated:r,treeContext:o,retryLane:1073741824},o=Oi(18,null,null,0),o.stateNode=r,o.return=n,n.child=o,bi=n,Ti=null,!0):!1;default:return!1}}function _u(n){return(n.mode&1)!==0&&(n.flags&128)===0}function yu(n){if(_n){var r=Ti;if(r){var o=r;if(!Cp(n,r)){if(_u(n))throw Error(t(418));r=Wr(o.nextSibling);var u=bi;r&&Cp(n,r)?Ap(u,o):(n.flags=n.flags&-4097|2,_n=!1,bi=n)}}else{if(_u(n))throw Error(t(418));n.flags=n.flags&-4097|2,_n=!1,bi=n}}}function Pp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;bi=n}function dl(n){if(n!==bi)return!1;if(!_n)return Pp(n),_n=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!du(n.type,n.memoizedProps)),r&&(r=Ti)){if(_u(n))throw Rp(),Error(t(418));for(;r;)Ap(n,r),r=Wr(r.nextSibling)}if(Pp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(r===0){Ti=Wr(n.nextSibling);break e}r--}else o!=="$"&&o!=="$!"&&o!=="$?"||r++}n=n.nextSibling}Ti=null}}else Ti=bi?Wr(n.stateNode.nextSibling):null;return!0}function Rp(){for(var n=Ti;n;)n=Wr(n.nextSibling)}function aa(){Ti=bi=null,_n=!1}function Su(n){Yi===null?Yi=[n]:Yi.push(n)}var _x=T.ReactCurrentBatchConfig;function io(n,r,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var u=o.stateNode}if(!u)throw Error(t(147,n));var f=u,m=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===m?r.ref:(r=function(A){var B=f.refs;A===null?delete B[m]:B[m]=A},r._stringRef=m,r)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function fl(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function Np(n){var r=n._init;return r(n._payload)}function Lp(n){function r(ae,Z){if(n){var le=ae.deletions;le===null?(ae.deletions=[Z],ae.flags|=16):le.push(Z)}}function o(ae,Z){if(!n)return null;for(;Z!==null;)r(ae,Z),Z=Z.sibling;return null}function u(ae,Z){for(ae=new Map;Z!==null;)Z.key!==null?ae.set(Z.key,Z):ae.set(Z.index,Z),Z=Z.sibling;return ae}function f(ae,Z){return ae=ts(ae,Z),ae.index=0,ae.sibling=null,ae}function m(ae,Z,le){return ae.index=le,n?(le=ae.alternate,le!==null?(le=le.index,le<Z?(ae.flags|=2,Z):le):(ae.flags|=2,Z)):(ae.flags|=1048576,Z)}function A(ae){return n&&ae.alternate===null&&(ae.flags|=2),ae}function B(ae,Z,le,Fe){return Z===null||Z.tag!==6?(Z=fd(le,ae.mode,Fe),Z.return=ae,Z):(Z=f(Z,le),Z.return=ae,Z)}function W(ae,Z,le,Fe){var mt=le.type;return mt===k?Ae(ae,Z,le.props.children,Fe,le.key):Z!==null&&(Z.elementType===mt||typeof mt=="object"&&mt!==null&&mt.$$typeof===ge&&Np(mt)===Z.type)?(Fe=f(Z,le.props),Fe.ref=io(ae,Z,le),Fe.return=ae,Fe):(Fe=Fl(le.type,le.key,le.props,null,ae.mode,Fe),Fe.ref=io(ae,Z,le),Fe.return=ae,Fe)}function pe(ae,Z,le,Fe){return Z===null||Z.tag!==4||Z.stateNode.containerInfo!==le.containerInfo||Z.stateNode.implementation!==le.implementation?(Z=hd(le,ae.mode,Fe),Z.return=ae,Z):(Z=f(Z,le.children||[]),Z.return=ae,Z)}function Ae(ae,Z,le,Fe,mt){return Z===null||Z.tag!==7?(Z=Ls(le,ae.mode,Fe,mt),Z.return=ae,Z):(Z=f(Z,le),Z.return=ae,Z)}function Ne(ae,Z,le){if(typeof Z=="string"&&Z!==""||typeof Z=="number")return Z=fd(""+Z,ae.mode,le),Z.return=ae,Z;if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case U:return le=Fl(Z.type,Z.key,Z.props,null,ae.mode,le),le.ref=io(ae,null,Z),le.return=ae,le;case I:return Z=hd(Z,ae.mode,le),Z.return=ae,Z;case ge:var Fe=Z._init;return Ne(ae,Fe(Z._payload),le)}if(Yt(Z)||me(Z))return Z=Ls(Z,ae.mode,le,null),Z.return=ae,Z;fl(ae,Z)}return null}function Te(ae,Z,le,Fe){var mt=Z!==null?Z.key:null;if(typeof le=="string"&&le!==""||typeof le=="number")return mt!==null?null:B(ae,Z,""+le,Fe);if(typeof le=="object"&&le!==null){switch(le.$$typeof){case U:return le.key===mt?W(ae,Z,le,Fe):null;case I:return le.key===mt?pe(ae,Z,le,Fe):null;case ge:return mt=le._init,Te(ae,Z,mt(le._payload),Fe)}if(Yt(le)||me(le))return mt!==null?null:Ae(ae,Z,le,Fe,null);fl(ae,le)}return null}function Je(ae,Z,le,Fe,mt){if(typeof Fe=="string"&&Fe!==""||typeof Fe=="number")return ae=ae.get(le)||null,B(Z,ae,""+Fe,mt);if(typeof Fe=="object"&&Fe!==null){switch(Fe.$$typeof){case U:return ae=ae.get(Fe.key===null?le:Fe.key)||null,W(Z,ae,Fe,mt);case I:return ae=ae.get(Fe.key===null?le:Fe.key)||null,pe(Z,ae,Fe,mt);case ge:var gt=Fe._init;return Je(ae,Z,le,gt(Fe._payload),mt)}if(Yt(Fe)||me(Fe))return ae=ae.get(le)||null,Ae(Z,ae,Fe,mt,null);fl(Z,Fe)}return null}function lt(ae,Z,le,Fe){for(var mt=null,gt=null,vt=Z,St=Z=0,Gn=null;vt!==null&&St<le.length;St++){vt.index>St?(Gn=vt,vt=null):Gn=vt.sibling;var en=Te(ae,vt,le[St],Fe);if(en===null){vt===null&&(vt=Gn);break}n&&vt&&en.alternate===null&&r(ae,vt),Z=m(en,Z,St),gt===null?mt=en:gt.sibling=en,gt=en,vt=Gn}if(St===le.length)return o(ae,vt),_n&&Es(ae,St),mt;if(vt===null){for(;St<le.length;St++)vt=Ne(ae,le[St],Fe),vt!==null&&(Z=m(vt,Z,St),gt===null?mt=vt:gt.sibling=vt,gt=vt);return _n&&Es(ae,St),mt}for(vt=u(ae,vt);St<le.length;St++)Gn=Je(vt,ae,St,le[St],Fe),Gn!==null&&(n&&Gn.alternate!==null&&vt.delete(Gn.key===null?St:Gn.key),Z=m(Gn,Z,St),gt===null?mt=Gn:gt.sibling=Gn,gt=Gn);return n&&vt.forEach(function(ns){return r(ae,ns)}),_n&&Es(ae,St),mt}function ft(ae,Z,le,Fe){var mt=me(le);if(typeof mt!="function")throw Error(t(150));if(le=mt.call(le),le==null)throw Error(t(151));for(var gt=mt=null,vt=Z,St=Z=0,Gn=null,en=le.next();vt!==null&&!en.done;St++,en=le.next()){vt.index>St?(Gn=vt,vt=null):Gn=vt.sibling;var ns=Te(ae,vt,en.value,Fe);if(ns===null){vt===null&&(vt=Gn);break}n&&vt&&ns.alternate===null&&r(ae,vt),Z=m(ns,Z,St),gt===null?mt=ns:gt.sibling=ns,gt=ns,vt=Gn}if(en.done)return o(ae,vt),_n&&Es(ae,St),mt;if(vt===null){for(;!en.done;St++,en=le.next())en=Ne(ae,en.value,Fe),en!==null&&(Z=m(en,Z,St),gt===null?mt=en:gt.sibling=en,gt=en);return _n&&Es(ae,St),mt}for(vt=u(ae,vt);!en.done;St++,en=le.next())en=Je(vt,ae,St,en.value,Fe),en!==null&&(n&&en.alternate!==null&&vt.delete(en.key===null?St:en.key),Z=m(en,Z,St),gt===null?mt=en:gt.sibling=en,gt=en);return n&&vt.forEach(function(Jx){return r(ae,Jx)}),_n&&Es(ae,St),mt}function Rn(ae,Z,le,Fe){if(typeof le=="object"&&le!==null&&le.type===k&&le.key===null&&(le=le.props.children),typeof le=="object"&&le!==null){switch(le.$$typeof){case U:e:{for(var mt=le.key,gt=Z;gt!==null;){if(gt.key===mt){if(mt=le.type,mt===k){if(gt.tag===7){o(ae,gt.sibling),Z=f(gt,le.props.children),Z.return=ae,ae=Z;break e}}else if(gt.elementType===mt||typeof mt=="object"&&mt!==null&&mt.$$typeof===ge&&Np(mt)===gt.type){o(ae,gt.sibling),Z=f(gt,le.props),Z.ref=io(ae,gt,le),Z.return=ae,ae=Z;break e}o(ae,gt);break}else r(ae,gt);gt=gt.sibling}le.type===k?(Z=Ls(le.props.children,ae.mode,Fe,le.key),Z.return=ae,ae=Z):(Fe=Fl(le.type,le.key,le.props,null,ae.mode,Fe),Fe.ref=io(ae,Z,le),Fe.return=ae,ae=Fe)}return A(ae);case I:e:{for(gt=le.key;Z!==null;){if(Z.key===gt)if(Z.tag===4&&Z.stateNode.containerInfo===le.containerInfo&&Z.stateNode.implementation===le.implementation){o(ae,Z.sibling),Z=f(Z,le.children||[]),Z.return=ae,ae=Z;break e}else{o(ae,Z);break}else r(ae,Z);Z=Z.sibling}Z=hd(le,ae.mode,Fe),Z.return=ae,ae=Z}return A(ae);case ge:return gt=le._init,Rn(ae,Z,gt(le._payload),Fe)}if(Yt(le))return lt(ae,Z,le,Fe);if(me(le))return ft(ae,Z,le,Fe);fl(ae,le)}return typeof le=="string"&&le!==""||typeof le=="number"?(le=""+le,Z!==null&&Z.tag===6?(o(ae,Z.sibling),Z=f(Z,le),Z.return=ae,ae=Z):(o(ae,Z),Z=fd(le,ae.mode,Fe),Z.return=ae,ae=Z),A(ae)):o(ae,Z)}return Rn}var oa=Lp(!0),Dp=Lp(!1),hl=Xr(null),pl=null,la=null,Mu=null;function wu(){Mu=la=pl=null}function Eu(n){var r=hl.current;vn(hl),n._currentValue=r}function bu(n,r,o){for(;n!==null;){var u=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,u!==null&&(u.childLanes|=r)):u!==null&&(u.childLanes&r)!==r&&(u.childLanes|=r),n===o)break;n=n.return}}function ca(n,r){pl=n,Mu=la=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(xi=!0),n.firstContext=null)}function Ii(n){var r=n._currentValue;if(Mu!==n)if(n={context:n,memoizedValue:r,next:null},la===null){if(pl===null)throw Error(t(308));la=n,pl.dependencies={lanes:0,firstContext:n}}else la=la.next=n;return r}var bs=null;function Tu(n){bs===null?bs=[n]:bs.push(n)}function Ip(n,r,o,u){var f=r.interleaved;return f===null?(o.next=o,Tu(r)):(o.next=f.next,f.next=o),r.interleaved=o,br(n,u)}function br(n,r){n.lanes|=r;var o=n.alternate;for(o!==null&&(o.lanes|=r),o=n,n=n.return;n!==null;)n.childLanes|=r,o=n.alternate,o!==null&&(o.childLanes|=r),o=n,n=n.return;return o.tag===3?o.stateNode:null}var $r=!1;function Au(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Up(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Tr(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function qr(n,r,o){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Zt&2)!==0){var f=u.pending;return f===null?r.next=r:(r.next=f.next,f.next=r),u.pending=r,br(n,o)}return f=u.interleaved,f===null?(r.next=r,Tu(u)):(r.next=f.next,f.next=r),u.interleaved=r,br(n,o)}function ml(n,r,o){if(r=r.updateQueue,r!==null&&(r=r.shared,(o&4194240)!==0)){var u=r.lanes;u&=n.pendingLanes,o|=u,r.lanes=o,Zn(n,o)}}function Fp(n,r){var o=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,o===u)){var f=null,m=null;if(o=o.firstBaseUpdate,o!==null){do{var A={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};m===null?f=m=A:m=m.next=A,o=o.next}while(o!==null);m===null?f=m=r:m=m.next=r}else f=m=r;o={baseState:u.baseState,firstBaseUpdate:f,lastBaseUpdate:m,shared:u.shared,effects:u.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=r:n.next=r,o.lastBaseUpdate=r}function gl(n,r,o,u){var f=n.updateQueue;$r=!1;var m=f.firstBaseUpdate,A=f.lastBaseUpdate,B=f.shared.pending;if(B!==null){f.shared.pending=null;var W=B,pe=W.next;W.next=null,A===null?m=pe:A.next=pe,A=W;var Ae=n.alternate;Ae!==null&&(Ae=Ae.updateQueue,B=Ae.lastBaseUpdate,B!==A&&(B===null?Ae.firstBaseUpdate=pe:B.next=pe,Ae.lastBaseUpdate=W))}if(m!==null){var Ne=f.baseState;A=0,Ae=pe=W=null,B=m;do{var Te=B.lane,Je=B.eventTime;if((u&Te)===Te){Ae!==null&&(Ae=Ae.next={eventTime:Je,lane:0,tag:B.tag,payload:B.payload,callback:B.callback,next:null});e:{var lt=n,ft=B;switch(Te=r,Je=o,ft.tag){case 1:if(lt=ft.payload,typeof lt=="function"){Ne=lt.call(Je,Ne,Te);break e}Ne=lt;break e;case 3:lt.flags=lt.flags&-65537|128;case 0:if(lt=ft.payload,Te=typeof lt=="function"?lt.call(Je,Ne,Te):lt,Te==null)break e;Ne=ce({},Ne,Te);break e;case 2:$r=!0}}B.callback!==null&&B.lane!==0&&(n.flags|=64,Te=f.effects,Te===null?f.effects=[B]:Te.push(B))}else Je={eventTime:Je,lane:Te,tag:B.tag,payload:B.payload,callback:B.callback,next:null},Ae===null?(pe=Ae=Je,W=Ne):Ae=Ae.next=Je,A|=Te;if(B=B.next,B===null){if(B=f.shared.pending,B===null)break;Te=B,B=Te.next,Te.next=null,f.lastBaseUpdate=Te,f.shared.pending=null}}while(!0);if(Ae===null&&(W=Ne),f.baseState=W,f.firstBaseUpdate=pe,f.lastBaseUpdate=Ae,r=f.shared.interleaved,r!==null){f=r;do A|=f.lane,f=f.next;while(f!==r)}else m===null&&(f.shared.lanes=0);Cs|=A,n.lanes=A,n.memoizedState=Ne}}function Op(n,r,o){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var u=n[r],f=u.callback;if(f!==null){if(u.callback=null,u=o,typeof f!="function")throw Error(t(191,f));f.call(u)}}}var ro={},lr=Xr(ro),so=Xr(ro),ao=Xr(ro);function Ts(n){if(n===ro)throw Error(t(174));return n}function Cu(n,r){switch(pn(ao,r),pn(so,n),pn(lr,ro),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:w(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=w(r,n)}vn(lr),pn(lr,r)}function ua(){vn(lr),vn(so),vn(ao)}function kp(n){Ts(ao.current);var r=Ts(lr.current),o=w(r,n.type);r!==o&&(pn(so,n),pn(lr,o))}function Pu(n){so.current===n&&(vn(lr),vn(so))}var Sn=Xr(0);function vl(n){for(var r=n;r!==null;){if(r.tag===13){var o=r.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Ru=[];function Nu(){for(var n=0;n<Ru.length;n++)Ru[n]._workInProgressVersionPrimary=null;Ru.length=0}var xl=T.ReactCurrentDispatcher,Lu=T.ReactCurrentBatchConfig,As=0,Mn=null,Un=null,Vn=null,_l=!1,oo=!1,lo=0,yx=0;function Jn(){throw Error(t(321))}function Du(n,r){if(r===null)return!1;for(var o=0;o<r.length&&o<n.length;o++)if(!ji(n[o],r[o]))return!1;return!0}function Iu(n,r,o,u,f,m){if(As=m,Mn=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,xl.current=n===null||n.memoizedState===null?Ex:bx,n=o(u,f),oo){m=0;do{if(oo=!1,lo=0,25<=m)throw Error(t(301));m+=1,Vn=Un=null,r.updateQueue=null,xl.current=Tx,n=o(u,f)}while(oo)}if(xl.current=Ml,r=Un!==null&&Un.next!==null,As=0,Vn=Un=Mn=null,_l=!1,r)throw Error(t(300));return n}function Uu(){var n=lo!==0;return lo=0,n}function cr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Vn===null?Mn.memoizedState=Vn=n:Vn=Vn.next=n,Vn}function Ui(){if(Un===null){var n=Mn.alternate;n=n!==null?n.memoizedState:null}else n=Un.next;var r=Vn===null?Mn.memoizedState:Vn.next;if(r!==null)Vn=r,Un=n;else{if(n===null)throw Error(t(310));Un=n,n={memoizedState:Un.memoizedState,baseState:Un.baseState,baseQueue:Un.baseQueue,queue:Un.queue,next:null},Vn===null?Mn.memoizedState=Vn=n:Vn=Vn.next=n}return Vn}function co(n,r){return typeof r=="function"?r(n):r}function Fu(n){var r=Ui(),o=r.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=Un,f=u.baseQueue,m=o.pending;if(m!==null){if(f!==null){var A=f.next;f.next=m.next,m.next=A}u.baseQueue=f=m,o.pending=null}if(f!==null){m=f.next,u=u.baseState;var B=A=null,W=null,pe=m;do{var Ae=pe.lane;if((As&Ae)===Ae)W!==null&&(W=W.next={lane:0,action:pe.action,hasEagerState:pe.hasEagerState,eagerState:pe.eagerState,next:null}),u=pe.hasEagerState?pe.eagerState:n(u,pe.action);else{var Ne={lane:Ae,action:pe.action,hasEagerState:pe.hasEagerState,eagerState:pe.eagerState,next:null};W===null?(B=W=Ne,A=u):W=W.next=Ne,Mn.lanes|=Ae,Cs|=Ae}pe=pe.next}while(pe!==null&&pe!==m);W===null?A=u:W.next=B,ji(u,r.memoizedState)||(xi=!0),r.memoizedState=u,r.baseState=A,r.baseQueue=W,o.lastRenderedState=u}if(n=o.interleaved,n!==null){f=n;do m=f.lane,Mn.lanes|=m,Cs|=m,f=f.next;while(f!==n)}else f===null&&(o.lanes=0);return[r.memoizedState,o.dispatch]}function Ou(n){var r=Ui(),o=r.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=o.dispatch,f=o.pending,m=r.memoizedState;if(f!==null){o.pending=null;var A=f=f.next;do m=n(m,A.action),A=A.next;while(A!==f);ji(m,r.memoizedState)||(xi=!0),r.memoizedState=m,r.baseQueue===null&&(r.baseState=m),o.lastRenderedState=m}return[m,u]}function zp(){}function Bp(n,r){var o=Mn,u=Ui(),f=r(),m=!ji(u.memoizedState,f);if(m&&(u.memoizedState=f,xi=!0),u=u.queue,ku(Gp.bind(null,o,u,n),[n]),u.getSnapshot!==r||m||Vn!==null&&Vn.memoizedState.tag&1){if(o.flags|=2048,uo(9,Hp.bind(null,o,u,f,r),void 0,null),Hn===null)throw Error(t(349));(As&30)!==0||Vp(o,r,f)}return f}function Vp(n,r,o){n.flags|=16384,n={getSnapshot:r,value:o},r=Mn.updateQueue,r===null?(r={lastEffect:null,stores:null},Mn.updateQueue=r,r.stores=[n]):(o=r.stores,o===null?r.stores=[n]:o.push(n))}function Hp(n,r,o,u){r.value=o,r.getSnapshot=u,Wp(r)&&Xp(n)}function Gp(n,r,o){return o(function(){Wp(r)&&Xp(n)})}function Wp(n){var r=n.getSnapshot;n=n.value;try{var o=r();return!ji(n,o)}catch{return!0}}function Xp(n){var r=br(n,1);r!==null&&Ki(r,n,1,-1)}function jp(n){var r=cr();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:co,lastRenderedState:n},r.queue=n,n=n.dispatch=wx.bind(null,Mn,n),[r.memoizedState,n]}function uo(n,r,o,u){return n={tag:n,create:r,destroy:o,deps:u,next:null},r=Mn.updateQueue,r===null?(r={lastEffect:null,stores:null},Mn.updateQueue=r,r.lastEffect=n.next=n):(o=r.lastEffect,o===null?r.lastEffect=n.next=n:(u=o.next,o.next=n,n.next=u,r.lastEffect=n)),n}function Yp(){return Ui().memoizedState}function yl(n,r,o,u){var f=cr();Mn.flags|=n,f.memoizedState=uo(1|r,o,void 0,u===void 0?null:u)}function Sl(n,r,o,u){var f=Ui();u=u===void 0?null:u;var m=void 0;if(Un!==null){var A=Un.memoizedState;if(m=A.destroy,u!==null&&Du(u,A.deps)){f.memoizedState=uo(r,o,m,u);return}}Mn.flags|=n,f.memoizedState=uo(1|r,o,m,u)}function $p(n,r){return yl(8390656,8,n,r)}function ku(n,r){return Sl(2048,8,n,r)}function qp(n,r){return Sl(4,2,n,r)}function Zp(n,r){return Sl(4,4,n,r)}function Kp(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function Jp(n,r,o){return o=o!=null?o.concat([n]):null,Sl(4,4,Kp.bind(null,r,n),o)}function zu(){}function Qp(n,r){var o=Ui();r=r===void 0?null:r;var u=o.memoizedState;return u!==null&&r!==null&&Du(r,u[1])?u[0]:(o.memoizedState=[n,r],n)}function em(n,r){var o=Ui();r=r===void 0?null:r;var u=o.memoizedState;return u!==null&&r!==null&&Du(r,u[1])?u[0]:(n=n(),o.memoizedState=[n,r],n)}function tm(n,r,o){return(As&21)===0?(n.baseState&&(n.baseState=!1,xi=!0),n.memoizedState=o):(ji(o,r)||(o=$e(),Mn.lanes|=o,Cs|=o,n.baseState=!0),r)}function Sx(n,r){var o=Rt;Rt=o!==0&&4>o?o:4,n(!0);var u=Lu.transition;Lu.transition={};try{n(!1),r()}finally{Rt=o,Lu.transition=u}}function nm(){return Ui().memoizedState}function Mx(n,r,o){var u=Qr(n);if(o={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null},im(n))rm(r,o);else if(o=Ip(n,r,o,u),o!==null){var f=ci();Ki(o,n,u,f),sm(o,r,u)}}function wx(n,r,o){var u=Qr(n),f={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null};if(im(n))rm(r,f);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=r.lastRenderedReducer,m!==null))try{var A=r.lastRenderedState,B=m(A,o);if(f.hasEagerState=!0,f.eagerState=B,ji(B,A)){var W=r.interleaved;W===null?(f.next=f,Tu(r)):(f.next=W.next,W.next=f),r.interleaved=f;return}}catch{}finally{}o=Ip(n,r,f,u),o!==null&&(f=ci(),Ki(o,n,u,f),sm(o,r,u))}}function im(n){var r=n.alternate;return n===Mn||r!==null&&r===Mn}function rm(n,r){oo=_l=!0;var o=n.pending;o===null?r.next=r:(r.next=o.next,o.next=r),n.pending=r}function sm(n,r,o){if((o&4194240)!==0){var u=r.lanes;u&=n.pendingLanes,o|=u,r.lanes=o,Zn(n,o)}}var Ml={readContext:Ii,useCallback:Jn,useContext:Jn,useEffect:Jn,useImperativeHandle:Jn,useInsertionEffect:Jn,useLayoutEffect:Jn,useMemo:Jn,useReducer:Jn,useRef:Jn,useState:Jn,useDebugValue:Jn,useDeferredValue:Jn,useTransition:Jn,useMutableSource:Jn,useSyncExternalStore:Jn,useId:Jn,unstable_isNewReconciler:!1},Ex={readContext:Ii,useCallback:function(n,r){return cr().memoizedState=[n,r===void 0?null:r],n},useContext:Ii,useEffect:$p,useImperativeHandle:function(n,r,o){return o=o!=null?o.concat([n]):null,yl(4194308,4,Kp.bind(null,r,n),o)},useLayoutEffect:function(n,r){return yl(4194308,4,n,r)},useInsertionEffect:function(n,r){return yl(4,2,n,r)},useMemo:function(n,r){var o=cr();return r=r===void 0?null:r,n=n(),o.memoizedState=[n,r],n},useReducer:function(n,r,o){var u=cr();return r=o!==void 0?o(r):r,u.memoizedState=u.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},u.queue=n,n=n.dispatch=Mx.bind(null,Mn,n),[u.memoizedState,n]},useRef:function(n){var r=cr();return n={current:n},r.memoizedState=n},useState:jp,useDebugValue:zu,useDeferredValue:function(n){return cr().memoizedState=n},useTransition:function(){var n=jp(!1),r=n[0];return n=Sx.bind(null,n[1]),cr().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,o){var u=Mn,f=cr();if(_n){if(o===void 0)throw Error(t(407));o=o()}else{if(o=r(),Hn===null)throw Error(t(349));(As&30)!==0||Vp(u,r,o)}f.memoizedState=o;var m={value:o,getSnapshot:r};return f.queue=m,$p(Gp.bind(null,u,m,n),[n]),u.flags|=2048,uo(9,Hp.bind(null,u,m,o,r),void 0,null),o},useId:function(){var n=cr(),r=Hn.identifierPrefix;if(_n){var o=Er,u=wr;o=(u&~(1<<32-Pe(u)-1)).toString(32)+o,r=":"+r+"R"+o,o=lo++,0<o&&(r+="H"+o.toString(32)),r+=":"}else o=yx++,r=":"+r+"r"+o.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},bx={readContext:Ii,useCallback:Qp,useContext:Ii,useEffect:ku,useImperativeHandle:Jp,useInsertionEffect:qp,useLayoutEffect:Zp,useMemo:em,useReducer:Fu,useRef:Yp,useState:function(){return Fu(co)},useDebugValue:zu,useDeferredValue:function(n){var r=Ui();return tm(r,Un.memoizedState,n)},useTransition:function(){var n=Fu(co)[0],r=Ui().memoizedState;return[n,r]},useMutableSource:zp,useSyncExternalStore:Bp,useId:nm,unstable_isNewReconciler:!1},Tx={readContext:Ii,useCallback:Qp,useContext:Ii,useEffect:ku,useImperativeHandle:Jp,useInsertionEffect:qp,useLayoutEffect:Zp,useMemo:em,useReducer:Ou,useRef:Yp,useState:function(){return Ou(co)},useDebugValue:zu,useDeferredValue:function(n){var r=Ui();return Un===null?r.memoizedState=n:tm(r,Un.memoizedState,n)},useTransition:function(){var n=Ou(co)[0],r=Ui().memoizedState;return[n,r]},useMutableSource:zp,useSyncExternalStore:Bp,useId:nm,unstable_isNewReconciler:!1};function $i(n,r){if(n&&n.defaultProps){r=ce({},r),n=n.defaultProps;for(var o in n)r[o]===void 0&&(r[o]=n[o]);return r}return r}function Bu(n,r,o,u){r=n.memoizedState,o=o(u,r),o=o==null?r:ce({},r,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var wl={isMounted:function(n){return(n=n._reactInternals)?fe(n)===n:!1},enqueueSetState:function(n,r,o){n=n._reactInternals;var u=ci(),f=Qr(n),m=Tr(u,f);m.payload=r,o!=null&&(m.callback=o),r=qr(n,m,f),r!==null&&(Ki(r,n,f,u),ml(r,n,f))},enqueueReplaceState:function(n,r,o){n=n._reactInternals;var u=ci(),f=Qr(n),m=Tr(u,f);m.tag=1,m.payload=r,o!=null&&(m.callback=o),r=qr(n,m,f),r!==null&&(Ki(r,n,f,u),ml(r,n,f))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var o=ci(),u=Qr(n),f=Tr(o,u);f.tag=2,r!=null&&(f.callback=r),r=qr(n,f,u),r!==null&&(Ki(r,n,u,o),ml(r,n,u))}};function am(n,r,o,u,f,m,A){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,m,A):r.prototype&&r.prototype.isPureReactComponent?!Za(o,u)||!Za(f,m):!0}function om(n,r,o){var u=!1,f=jr,m=r.contextType;return typeof m=="object"&&m!==null?m=Ii(m):(f=vi(r)?Ms:Kn.current,u=r.contextTypes,m=(u=u!=null)?ia(n,f):jr),r=new r(o,m),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=wl,n.stateNode=r,r._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=m),r}function lm(n,r,o,u){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(o,u),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(o,u),r.state!==n&&wl.enqueueReplaceState(r,r.state,null)}function Vu(n,r,o,u){var f=n.stateNode;f.props=o,f.state=n.memoizedState,f.refs={},Au(n);var m=r.contextType;typeof m=="object"&&m!==null?f.context=Ii(m):(m=vi(r)?Ms:Kn.current,f.context=ia(n,m)),f.state=n.memoizedState,m=r.getDerivedStateFromProps,typeof m=="function"&&(Bu(n,r,m,o),f.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(r=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),r!==f.state&&wl.enqueueReplaceState(f,f.state,null),gl(n,o,f,u),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function da(n,r){try{var o="",u=r;do o+=tt(u),u=u.return;while(u);var f=o}catch(m){f=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:r,stack:f,digest:null}}function Hu(n,r,o){return{value:n,source:null,stack:o??null,digest:r??null}}function Gu(n,r){try{console.error(r.value)}catch(o){setTimeout(function(){throw o})}}var Ax=typeof WeakMap=="function"?WeakMap:Map;function cm(n,r,o){o=Tr(-1,o),o.tag=3,o.payload={element:null};var u=r.value;return o.callback=function(){Rl||(Rl=!0,rd=u),Gu(n,r)},o}function um(n,r,o){o=Tr(-1,o),o.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;o.payload=function(){return u(f)},o.callback=function(){Gu(n,r)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(o.callback=function(){Gu(n,r),typeof u!="function"&&(Kr===null?Kr=new Set([this]):Kr.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})}),o}function dm(n,r,o){var u=n.pingCache;if(u===null){u=n.pingCache=new Ax;var f=new Set;u.set(r,f)}else f=u.get(r),f===void 0&&(f=new Set,u.set(r,f));f.has(o)||(f.add(o),n=Vx.bind(null,n,r,o),r.then(n,n))}function fm(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function hm(n,r,o,u,f){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(r=Tr(-1,1),r.tag=2,qr(o,r,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var Cx=T.ReactCurrentOwner,xi=!1;function li(n,r,o,u){r.child=n===null?Dp(r,null,o,u):oa(r,n.child,o,u)}function pm(n,r,o,u,f){o=o.render;var m=r.ref;return ca(r,f),u=Iu(n,r,o,u,m,f),o=Uu(),n!==null&&!xi?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~f,Ar(n,r,f)):(_n&&o&&vu(r),r.flags|=1,li(n,r,u,f),r.child)}function mm(n,r,o,u,f){if(n===null){var m=o.type;return typeof m=="function"&&!dd(m)&&m.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(r.tag=15,r.type=m,gm(n,r,m,u,f)):(n=Fl(o.type,null,u,r,r.mode,f),n.ref=r.ref,n.return=r,r.child=n)}if(m=n.child,(n.lanes&f)===0){var A=m.memoizedProps;if(o=o.compare,o=o!==null?o:Za,o(A,u)&&n.ref===r.ref)return Ar(n,r,f)}return r.flags|=1,n=ts(m,u),n.ref=r.ref,n.return=r,r.child=n}function gm(n,r,o,u,f){if(n!==null){var m=n.memoizedProps;if(Za(m,u)&&n.ref===r.ref)if(xi=!1,r.pendingProps=u=m,(n.lanes&f)!==0)(n.flags&131072)!==0&&(xi=!0);else return r.lanes=n.lanes,Ar(n,r,f)}return Wu(n,r,o,u,f)}function vm(n,r,o){var u=r.pendingProps,f=u.children,m=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},pn(ha,Ai),Ai|=o;else{if((o&1073741824)===0)return n=m!==null?m.baseLanes|o:o,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,pn(ha,Ai),Ai|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=m!==null?m.baseLanes:o,pn(ha,Ai),Ai|=u}else m!==null?(u=m.baseLanes|o,r.memoizedState=null):u=o,pn(ha,Ai),Ai|=u;return li(n,r,f,o),r.child}function xm(n,r){var o=r.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(r.flags|=512,r.flags|=2097152)}function Wu(n,r,o,u,f){var m=vi(o)?Ms:Kn.current;return m=ia(r,m),ca(r,f),o=Iu(n,r,o,u,m,f),u=Uu(),n!==null&&!xi?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~f,Ar(n,r,f)):(_n&&u&&vu(r),r.flags|=1,li(n,r,o,f),r.child)}function _m(n,r,o,u,f){if(vi(o)){var m=!0;ol(r)}else m=!1;if(ca(r,f),r.stateNode===null)bl(n,r),om(r,o,u),Vu(r,o,u,f),u=!0;else if(n===null){var A=r.stateNode,B=r.memoizedProps;A.props=B;var W=A.context,pe=o.contextType;typeof pe=="object"&&pe!==null?pe=Ii(pe):(pe=vi(o)?Ms:Kn.current,pe=ia(r,pe));var Ae=o.getDerivedStateFromProps,Ne=typeof Ae=="function"||typeof A.getSnapshotBeforeUpdate=="function";Ne||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(B!==u||W!==pe)&&lm(r,A,u,pe),$r=!1;var Te=r.memoizedState;A.state=Te,gl(r,u,A,f),W=r.memoizedState,B!==u||Te!==W||gi.current||$r?(typeof Ae=="function"&&(Bu(r,o,Ae,u),W=r.memoizedState),(B=$r||am(r,o,B,u,Te,W,pe))?(Ne||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(r.flags|=4194308)):(typeof A.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=u,r.memoizedState=W),A.props=u,A.state=W,A.context=pe,u=B):(typeof A.componentDidMount=="function"&&(r.flags|=4194308),u=!1)}else{A=r.stateNode,Up(n,r),B=r.memoizedProps,pe=r.type===r.elementType?B:$i(r.type,B),A.props=pe,Ne=r.pendingProps,Te=A.context,W=o.contextType,typeof W=="object"&&W!==null?W=Ii(W):(W=vi(o)?Ms:Kn.current,W=ia(r,W));var Je=o.getDerivedStateFromProps;(Ae=typeof Je=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(B!==Ne||Te!==W)&&lm(r,A,u,W),$r=!1,Te=r.memoizedState,A.state=Te,gl(r,u,A,f);var lt=r.memoizedState;B!==Ne||Te!==lt||gi.current||$r?(typeof Je=="function"&&(Bu(r,o,Je,u),lt=r.memoizedState),(pe=$r||am(r,o,pe,u,Te,lt,W)||!1)?(Ae||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(u,lt,W),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(u,lt,W)),typeof A.componentDidUpdate=="function"&&(r.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof A.componentDidUpdate!="function"||B===n.memoizedProps&&Te===n.memoizedState||(r.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||B===n.memoizedProps&&Te===n.memoizedState||(r.flags|=1024),r.memoizedProps=u,r.memoizedState=lt),A.props=u,A.state=lt,A.context=W,u=pe):(typeof A.componentDidUpdate!="function"||B===n.memoizedProps&&Te===n.memoizedState||(r.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||B===n.memoizedProps&&Te===n.memoizedState||(r.flags|=1024),u=!1)}return Xu(n,r,o,u,m,f)}function Xu(n,r,o,u,f,m){xm(n,r);var A=(r.flags&128)!==0;if(!u&&!A)return f&&Ep(r,o,!1),Ar(n,r,m);u=r.stateNode,Cx.current=r;var B=A&&typeof o.getDerivedStateFromError!="function"?null:u.render();return r.flags|=1,n!==null&&A?(r.child=oa(r,n.child,null,m),r.child=oa(r,null,B,m)):li(n,r,B,m),r.memoizedState=u.state,f&&Ep(r,o,!0),r.child}function ym(n){var r=n.stateNode;r.pendingContext?Mp(n,r.pendingContext,r.pendingContext!==r.context):r.context&&Mp(n,r.context,!1),Cu(n,r.containerInfo)}function Sm(n,r,o,u,f){return aa(),Su(f),r.flags|=256,li(n,r,o,u),r.child}var ju={dehydrated:null,treeContext:null,retryLane:0};function Yu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Mm(n,r,o){var u=r.pendingProps,f=Sn.current,m=!1,A=(r.flags&128)!==0,B;if((B=A)||(B=n!==null&&n.memoizedState===null?!1:(f&2)!==0),B?(m=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),pn(Sn,f&1),n===null)return yu(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(A=u.children,n=u.fallback,m?(u=r.mode,m=r.child,A={mode:"hidden",children:A},(u&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=A):m=Ol(A,u,0,null),n=Ls(n,u,o,null),m.return=r,n.return=r,m.sibling=n,r.child=m,r.child.memoizedState=Yu(o),r.memoizedState=ju,n):$u(r,A));if(f=n.memoizedState,f!==null&&(B=f.dehydrated,B!==null))return Px(n,r,A,u,B,f,o);if(m){m=u.fallback,A=r.mode,f=n.child,B=f.sibling;var W={mode:"hidden",children:u.children};return(A&1)===0&&r.child!==f?(u=r.child,u.childLanes=0,u.pendingProps=W,r.deletions=null):(u=ts(f,W),u.subtreeFlags=f.subtreeFlags&14680064),B!==null?m=ts(B,m):(m=Ls(m,A,o,null),m.flags|=2),m.return=r,u.return=r,u.sibling=m,r.child=u,u=m,m=r.child,A=n.child.memoizedState,A=A===null?Yu(o):{baseLanes:A.baseLanes|o,cachePool:null,transitions:A.transitions},m.memoizedState=A,m.childLanes=n.childLanes&~o,r.memoizedState=ju,u}return m=n.child,n=m.sibling,u=ts(m,{mode:"visible",children:u.children}),(r.mode&1)===0&&(u.lanes=o),u.return=r,u.sibling=null,n!==null&&(o=r.deletions,o===null?(r.deletions=[n],r.flags|=16):o.push(n)),r.child=u,r.memoizedState=null,u}function $u(n,r){return r=Ol({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function El(n,r,o,u){return u!==null&&Su(u),oa(r,n.child,null,o),n=$u(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function Px(n,r,o,u,f,m,A){if(o)return r.flags&256?(r.flags&=-257,u=Hu(Error(t(422))),El(n,r,A,u)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(m=u.fallback,f=r.mode,u=Ol({mode:"visible",children:u.children},f,0,null),m=Ls(m,f,A,null),m.flags|=2,u.return=r,m.return=r,u.sibling=m,r.child=u,(r.mode&1)!==0&&oa(r,n.child,null,A),r.child.memoizedState=Yu(A),r.memoizedState=ju,m);if((r.mode&1)===0)return El(n,r,A,null);if(f.data==="$!"){if(u=f.nextSibling&&f.nextSibling.dataset,u)var B=u.dgst;return u=B,m=Error(t(419)),u=Hu(m,u,void 0),El(n,r,A,u)}if(B=(A&n.childLanes)!==0,xi||B){if(u=Hn,u!==null){switch(A&-A){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(u.suspendedLanes|A))!==0?0:f,f!==0&&f!==m.retryLane&&(m.retryLane=f,br(n,f),Ki(u,n,f,-1))}return ud(),u=Hu(Error(t(421))),El(n,r,A,u)}return f.data==="$?"?(r.flags|=128,r.child=n.child,r=Hx.bind(null,n),f._reactRetry=r,null):(n=m.treeContext,Ti=Wr(f.nextSibling),bi=r,_n=!0,Yi=null,n!==null&&(Li[Di++]=wr,Li[Di++]=Er,Li[Di++]=ws,wr=n.id,Er=n.overflow,ws=r),r=$u(r,u.children),r.flags|=4096,r)}function wm(n,r,o){n.lanes|=r;var u=n.alternate;u!==null&&(u.lanes|=r),bu(n.return,r,o)}function qu(n,r,o,u,f){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:u,tail:o,tailMode:f}:(m.isBackwards=r,m.rendering=null,m.renderingStartTime=0,m.last=u,m.tail=o,m.tailMode=f)}function Em(n,r,o){var u=r.pendingProps,f=u.revealOrder,m=u.tail;if(li(n,r,u.children,o),u=Sn.current,(u&2)!==0)u=u&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&wm(n,o,r);else if(n.tag===19)wm(n,o,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(pn(Sn,u),(r.mode&1)===0)r.memoizedState=null;else switch(f){case"forwards":for(o=r.child,f=null;o!==null;)n=o.alternate,n!==null&&vl(n)===null&&(f=o),o=o.sibling;o=f,o===null?(f=r.child,r.child=null):(f=o.sibling,o.sibling=null),qu(r,!1,f,o,m);break;case"backwards":for(o=null,f=r.child,r.child=null;f!==null;){if(n=f.alternate,n!==null&&vl(n)===null){r.child=f;break}n=f.sibling,f.sibling=o,o=f,f=n}qu(r,!0,o,null,m);break;case"together":qu(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function bl(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function Ar(n,r,o){if(n!==null&&(r.dependencies=n.dependencies),Cs|=r.lanes,(o&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,o=ts(n,n.pendingProps),r.child=o,o.return=r;n.sibling!==null;)n=n.sibling,o=o.sibling=ts(n,n.pendingProps),o.return=r;o.sibling=null}return r.child}function Rx(n,r,o){switch(r.tag){case 3:ym(r),aa();break;case 5:kp(r);break;case 1:vi(r.type)&&ol(r);break;case 4:Cu(r,r.stateNode.containerInfo);break;case 10:var u=r.type._context,f=r.memoizedProps.value;pn(hl,u._currentValue),u._currentValue=f;break;case 13:if(u=r.memoizedState,u!==null)return u.dehydrated!==null?(pn(Sn,Sn.current&1),r.flags|=128,null):(o&r.child.childLanes)!==0?Mm(n,r,o):(pn(Sn,Sn.current&1),n=Ar(n,r,o),n!==null?n.sibling:null);pn(Sn,Sn.current&1);break;case 19:if(u=(o&r.childLanes)!==0,(n.flags&128)!==0){if(u)return Em(n,r,o);r.flags|=128}if(f=r.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),pn(Sn,Sn.current),u)break;return null;case 22:case 23:return r.lanes=0,vm(n,r,o)}return Ar(n,r,o)}var bm,Zu,Tm,Am;bm=function(n,r){for(var o=r.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===r)break;for(;o.sibling===null;){if(o.return===null||o.return===r)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Zu=function(){},Tm=function(n,r,o,u){var f=n.memoizedProps;if(f!==u){n=r.stateNode,Ts(lr.current);var m=null;switch(o){case"input":f=wt(n,f),u=wt(n,u),m=[];break;case"select":f=ce({},f,{value:void 0}),u=ce({},u,{value:void 0}),m=[];break;case"textarea":f=nn(n,f),u=nn(n,u),m=[];break;default:typeof f.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=rl)}We(o,u);var A;o=null;for(pe in f)if(!u.hasOwnProperty(pe)&&f.hasOwnProperty(pe)&&f[pe]!=null)if(pe==="style"){var B=f[pe];for(A in B)B.hasOwnProperty(A)&&(o||(o={}),o[A]="")}else pe!=="dangerouslySetInnerHTML"&&pe!=="children"&&pe!=="suppressContentEditableWarning"&&pe!=="suppressHydrationWarning"&&pe!=="autoFocus"&&(a.hasOwnProperty(pe)?m||(m=[]):(m=m||[]).push(pe,null));for(pe in u){var W=u[pe];if(B=f!=null?f[pe]:void 0,u.hasOwnProperty(pe)&&W!==B&&(W!=null||B!=null))if(pe==="style")if(B){for(A in B)!B.hasOwnProperty(A)||W&&W.hasOwnProperty(A)||(o||(o={}),o[A]="");for(A in W)W.hasOwnProperty(A)&&B[A]!==W[A]&&(o||(o={}),o[A]=W[A])}else o||(m||(m=[]),m.push(pe,o)),o=W;else pe==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,B=B?B.__html:void 0,W!=null&&B!==W&&(m=m||[]).push(pe,W)):pe==="children"?typeof W!="string"&&typeof W!="number"||(m=m||[]).push(pe,""+W):pe!=="suppressContentEditableWarning"&&pe!=="suppressHydrationWarning"&&(a.hasOwnProperty(pe)?(W!=null&&pe==="onScroll"&&gn("scroll",n),m||B===W||(m=[])):(m=m||[]).push(pe,W))}o&&(m=m||[]).push("style",o);var pe=m;(r.updateQueue=pe)&&(r.flags|=4)}},Am=function(n,r,o,u){o!==u&&(r.flags|=4)};function fo(n,r){if(!_n)switch(n.tailMode){case"hidden":r=n.tail;for(var o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var u=null;o!==null;)o.alternate!==null&&(u=o),o=o.sibling;u===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function Qn(n){var r=n.alternate!==null&&n.alternate.child===n.child,o=0,u=0;if(r)for(var f=n.child;f!==null;)o|=f.lanes|f.childLanes,u|=f.subtreeFlags&14680064,u|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)o|=f.lanes|f.childLanes,u|=f.subtreeFlags,u|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=u,n.childLanes=o,r}function Nx(n,r,o){var u=r.pendingProps;switch(xu(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qn(r),null;case 1:return vi(r.type)&&al(),Qn(r),null;case 3:return u=r.stateNode,ua(),vn(gi),vn(Kn),Nu(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(dl(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,Yi!==null&&(od(Yi),Yi=null))),Zu(n,r),Qn(r),null;case 5:Pu(r);var f=Ts(ao.current);if(o=r.type,n!==null&&r.stateNode!=null)Tm(n,r,o,u,f),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!u){if(r.stateNode===null)throw Error(t(166));return Qn(r),null}if(n=Ts(lr.current),dl(r)){u=r.stateNode,o=r.type;var m=r.memoizedProps;switch(u[or]=r,u[to]=m,n=(r.mode&1)!==0,o){case"dialog":gn("cancel",u),gn("close",u);break;case"iframe":case"object":case"embed":gn("load",u);break;case"video":case"audio":for(f=0;f<Ja.length;f++)gn(Ja[f],u);break;case"source":gn("error",u);break;case"img":case"image":case"link":gn("error",u),gn("load",u);break;case"details":gn("toggle",u);break;case"input":It(u,m),gn("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!m.multiple},gn("invalid",u);break;case"textarea":$(u,m),gn("invalid",u)}We(o,m),f=null;for(var A in m)if(m.hasOwnProperty(A)){var B=m[A];A==="children"?typeof B=="string"?u.textContent!==B&&(m.suppressHydrationWarning!==!0&&il(u.textContent,B,n),f=["children",B]):typeof B=="number"&&u.textContent!==""+B&&(m.suppressHydrationWarning!==!0&&il(u.textContent,B,n),f=["children",""+B]):a.hasOwnProperty(A)&&B!=null&&A==="onScroll"&&gn("scroll",u)}switch(o){case"input":Ke(u),an(u,m,!0);break;case"textarea":Ke(u),kt(u);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(u.onclick=rl)}u=f,r.updateQueue=u,u!==null&&(r.flags|=4)}else{A=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=O(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=A.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=A.createElement(o,{is:u.is}):(n=A.createElement(o),o==="select"&&(A=n,u.multiple?A.multiple=!0:u.size&&(A.size=u.size))):n=A.createElementNS(n,o),n[or]=r,n[to]=u,bm(n,r,!1,!1),r.stateNode=n;e:{switch(A=Oe(o,u),o){case"dialog":gn("cancel",n),gn("close",n),f=u;break;case"iframe":case"object":case"embed":gn("load",n),f=u;break;case"video":case"audio":for(f=0;f<Ja.length;f++)gn(Ja[f],n);f=u;break;case"source":gn("error",n),f=u;break;case"img":case"image":case"link":gn("error",n),gn("load",n),f=u;break;case"details":gn("toggle",n),f=u;break;case"input":It(n,u),f=wt(n,u),gn("invalid",n);break;case"option":f=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},f=ce({},u,{value:void 0}),gn("invalid",n);break;case"textarea":$(n,u),f=nn(n,u),gn("invalid",n);break;default:f=u}We(o,f),B=f;for(m in B)if(B.hasOwnProperty(m)){var W=B[m];m==="style"?X(n,W):m==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,W!=null&&oe(n,W)):m==="children"?typeof W=="string"?(o!=="textarea"||W!=="")&&he(n,W):typeof W=="number"&&he(n,""+W):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(a.hasOwnProperty(m)?W!=null&&m==="onScroll"&&gn("scroll",n):W!=null&&D(n,m,W,A))}switch(o){case"input":Ke(n),an(n,u,!1);break;case"textarea":Ke(n),kt(n);break;case"option":u.value!=null&&n.setAttribute("value",""+Se(u.value));break;case"select":n.multiple=!!u.multiple,m=u.value,m!=null?Ot(n,!!u.multiple,m,!1):u.defaultValue!=null&&Ot(n,!!u.multiple,u.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=rl)}switch(o){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Qn(r),null;case 6:if(n&&r.stateNode!=null)Am(n,r,n.memoizedProps,u);else{if(typeof u!="string"&&r.stateNode===null)throw Error(t(166));if(o=Ts(ao.current),Ts(lr.current),dl(r)){if(u=r.stateNode,o=r.memoizedProps,u[or]=r,(m=u.nodeValue!==o)&&(n=bi,n!==null))switch(n.tag){case 3:il(u.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&il(u.nodeValue,o,(n.mode&1)!==0)}m&&(r.flags|=4)}else u=(o.nodeType===9?o:o.ownerDocument).createTextNode(u),u[or]=r,r.stateNode=u}return Qn(r),null;case 13:if(vn(Sn),u=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(_n&&Ti!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Rp(),aa(),r.flags|=98560,m=!1;else if(m=dl(r),u!==null&&u.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=r.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[or]=r}else aa(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Qn(r),m=!1}else Yi!==null&&(od(Yi),Yi=null),m=!0;if(!m)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=o,r):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||(Sn.current&1)!==0?Fn===0&&(Fn=3):ud())),r.updateQueue!==null&&(r.flags|=4),Qn(r),null);case 4:return ua(),Zu(n,r),n===null&&Qa(r.stateNode.containerInfo),Qn(r),null;case 10:return Eu(r.type._context),Qn(r),null;case 17:return vi(r.type)&&al(),Qn(r),null;case 19:if(vn(Sn),m=r.memoizedState,m===null)return Qn(r),null;if(u=(r.flags&128)!==0,A=m.rendering,A===null)if(u)fo(m,!1);else{if(Fn!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(A=vl(n),A!==null){for(r.flags|=128,fo(m,!1),u=A.updateQueue,u!==null&&(r.updateQueue=u,r.flags|=4),r.subtreeFlags=0,u=o,o=r.child;o!==null;)m=o,n=u,m.flags&=14680066,A=m.alternate,A===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=A.childLanes,m.lanes=A.lanes,m.child=A.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=A.memoizedProps,m.memoizedState=A.memoizedState,m.updateQueue=A.updateQueue,m.type=A.type,n=A.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return pn(Sn,Sn.current&1|2),r.child}n=n.sibling}m.tail!==null&&Pt()>pa&&(r.flags|=128,u=!0,fo(m,!1),r.lanes=4194304)}else{if(!u)if(n=vl(A),n!==null){if(r.flags|=128,u=!0,o=n.updateQueue,o!==null&&(r.updateQueue=o,r.flags|=4),fo(m,!0),m.tail===null&&m.tailMode==="hidden"&&!A.alternate&&!_n)return Qn(r),null}else 2*Pt()-m.renderingStartTime>pa&&o!==1073741824&&(r.flags|=128,u=!0,fo(m,!1),r.lanes=4194304);m.isBackwards?(A.sibling=r.child,r.child=A):(o=m.last,o!==null?o.sibling=A:r.child=A,m.last=A)}return m.tail!==null?(r=m.tail,m.rendering=r,m.tail=r.sibling,m.renderingStartTime=Pt(),r.sibling=null,o=Sn.current,pn(Sn,u?o&1|2:o&1),r):(Qn(r),null);case 22:case 23:return cd(),u=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(r.flags|=8192),u&&(r.mode&1)!==0?(Ai&1073741824)!==0&&(Qn(r),r.subtreeFlags&6&&(r.flags|=8192)):Qn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function Lx(n,r){switch(xu(r),r.tag){case 1:return vi(r.type)&&al(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return ua(),vn(gi),vn(Kn),Nu(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return Pu(r),null;case 13:if(vn(Sn),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));aa()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return vn(Sn),null;case 4:return ua(),null;case 10:return Eu(r.type._context),null;case 22:case 23:return cd(),null;case 24:return null;default:return null}}var Tl=!1,ei=!1,Dx=typeof WeakSet=="function"?WeakSet:Set,rt=null;function fa(n,r){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(u){An(n,r,u)}else o.current=null}function Ku(n,r,o){try{o()}catch(u){An(n,r,u)}}var Cm=!1;function Ix(n,r){if(cu=jo,n=ap(),tu(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var f=u.anchorOffset,m=u.focusNode;u=u.focusOffset;try{o.nodeType,m.nodeType}catch{o=null;break e}var A=0,B=-1,W=-1,pe=0,Ae=0,Ne=n,Te=null;t:for(;;){for(var Je;Ne!==o||f!==0&&Ne.nodeType!==3||(B=A+f),Ne!==m||u!==0&&Ne.nodeType!==3||(W=A+u),Ne.nodeType===3&&(A+=Ne.nodeValue.length),(Je=Ne.firstChild)!==null;)Te=Ne,Ne=Je;for(;;){if(Ne===n)break t;if(Te===o&&++pe===f&&(B=A),Te===m&&++Ae===u&&(W=A),(Je=Ne.nextSibling)!==null)break;Ne=Te,Te=Ne.parentNode}Ne=Je}o=B===-1||W===-1?null:{start:B,end:W}}else o=null}o=o||{start:0,end:0}}else o=null;for(uu={focusedElem:n,selectionRange:o},jo=!1,rt=r;rt!==null;)if(r=rt,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,rt=n;else for(;rt!==null;){r=rt;try{var lt=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(lt!==null){var ft=lt.memoizedProps,Rn=lt.memoizedState,ae=r.stateNode,Z=ae.getSnapshotBeforeUpdate(r.elementType===r.type?ft:$i(r.type,ft),Rn);ae.__reactInternalSnapshotBeforeUpdate=Z}break;case 3:var le=r.stateNode.containerInfo;le.nodeType===1?le.textContent="":le.nodeType===9&&le.documentElement&&le.removeChild(le.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Fe){An(r,r.return,Fe)}if(n=r.sibling,n!==null){n.return=r.return,rt=n;break}rt=r.return}return lt=Cm,Cm=!1,lt}function ho(n,r,o){var u=r.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var f=u=u.next;do{if((f.tag&n)===n){var m=f.destroy;f.destroy=void 0,m!==void 0&&Ku(r,o,m)}f=f.next}while(f!==u)}}function Al(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&n)===n){var u=o.create;o.destroy=u()}o=o.next}while(o!==r)}}function Ju(n){var r=n.ref;if(r!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof r=="function"?r(n):r.current=n}}function Pm(n){var r=n.alternate;r!==null&&(n.alternate=null,Pm(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[or],delete r[to],delete r[pu],delete r[gx],delete r[vx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Rm(n){return n.tag===5||n.tag===3||n.tag===4}function Nm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Rm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Qu(n,r,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,r?o.nodeType===8?o.parentNode.insertBefore(n,r):o.insertBefore(n,r):(o.nodeType===8?(r=o.parentNode,r.insertBefore(n,o)):(r=o,r.appendChild(n)),o=o._reactRootContainer,o!=null||r.onclick!==null||(r.onclick=rl));else if(u!==4&&(n=n.child,n!==null))for(Qu(n,r,o),n=n.sibling;n!==null;)Qu(n,r,o),n=n.sibling}function ed(n,r,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,r?o.insertBefore(n,r):o.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(ed(n,r,o),n=n.sibling;n!==null;)ed(n,r,o),n=n.sibling}var jn=null,qi=!1;function Zr(n,r,o){for(o=o.child;o!==null;)Lm(n,r,o),o=o.sibling}function Lm(n,r,o){if(Le&&typeof Le.onCommitFiberUnmount=="function")try{Le.onCommitFiberUnmount(Q,o)}catch{}switch(o.tag){case 5:ei||fa(o,r);case 6:var u=jn,f=qi;jn=null,Zr(n,r,o),jn=u,qi=f,jn!==null&&(qi?(n=jn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):jn.removeChild(o.stateNode));break;case 18:jn!==null&&(qi?(n=jn,o=o.stateNode,n.nodeType===8?hu(n.parentNode,o):n.nodeType===1&&hu(n,o),Wa(n)):hu(jn,o.stateNode));break;case 4:u=jn,f=qi,jn=o.stateNode.containerInfo,qi=!0,Zr(n,r,o),jn=u,qi=f;break;case 0:case 11:case 14:case 15:if(!ei&&(u=o.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){f=u=u.next;do{var m=f,A=m.destroy;m=m.tag,A!==void 0&&((m&2)!==0||(m&4)!==0)&&Ku(o,r,A),f=f.next}while(f!==u)}Zr(n,r,o);break;case 1:if(!ei&&(fa(o,r),u=o.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=o.memoizedProps,u.state=o.memoizedState,u.componentWillUnmount()}catch(B){An(o,r,B)}Zr(n,r,o);break;case 21:Zr(n,r,o);break;case 22:o.mode&1?(ei=(u=ei)||o.memoizedState!==null,Zr(n,r,o),ei=u):Zr(n,r,o);break;default:Zr(n,r,o)}}function Dm(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new Dx),r.forEach(function(u){var f=Gx.bind(null,n,u);o.has(u)||(o.add(u),u.then(f,f))})}}function Zi(n,r){var o=r.deletions;if(o!==null)for(var u=0;u<o.length;u++){var f=o[u];try{var m=n,A=r,B=A;e:for(;B!==null;){switch(B.tag){case 5:jn=B.stateNode,qi=!1;break e;case 3:jn=B.stateNode.containerInfo,qi=!0;break e;case 4:jn=B.stateNode.containerInfo,qi=!0;break e}B=B.return}if(jn===null)throw Error(t(160));Lm(m,A,f),jn=null,qi=!1;var W=f.alternate;W!==null&&(W.return=null),f.return=null}catch(pe){An(f,r,pe)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)Im(r,n),r=r.sibling}function Im(n,r){var o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Zi(r,n),ur(n),u&4){try{ho(3,n,n.return),Al(3,n)}catch(ft){An(n,n.return,ft)}try{ho(5,n,n.return)}catch(ft){An(n,n.return,ft)}}break;case 1:Zi(r,n),ur(n),u&512&&o!==null&&fa(o,o.return);break;case 5:if(Zi(r,n),ur(n),u&512&&o!==null&&fa(o,o.return),n.flags&32){var f=n.stateNode;try{he(f,"")}catch(ft){An(n,n.return,ft)}}if(u&4&&(f=n.stateNode,f!=null)){var m=n.memoizedProps,A=o!==null?o.memoizedProps:m,B=n.type,W=n.updateQueue;if(n.updateQueue=null,W!==null)try{B==="input"&&m.type==="radio"&&m.name!=null&&bt(f,m),Oe(B,A);var pe=Oe(B,m);for(A=0;A<W.length;A+=2){var Ae=W[A],Ne=W[A+1];Ae==="style"?X(f,Ne):Ae==="dangerouslySetInnerHTML"?oe(f,Ne):Ae==="children"?he(f,Ne):D(f,Ae,Ne,pe)}switch(B){case"input":Kt(f,m);break;case"textarea":bn(f,m);break;case"select":var Te=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!m.multiple;var Je=m.value;Je!=null?Ot(f,!!m.multiple,Je,!1):Te!==!!m.multiple&&(m.defaultValue!=null?Ot(f,!!m.multiple,m.defaultValue,!0):Ot(f,!!m.multiple,m.multiple?[]:"",!1))}f[to]=m}catch(ft){An(n,n.return,ft)}}break;case 6:if(Zi(r,n),ur(n),u&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,m=n.memoizedProps;try{f.nodeValue=m}catch(ft){An(n,n.return,ft)}}break;case 3:if(Zi(r,n),ur(n),u&4&&o!==null&&o.memoizedState.isDehydrated)try{Wa(r.containerInfo)}catch(ft){An(n,n.return,ft)}break;case 4:Zi(r,n),ur(n);break;case 13:Zi(r,n),ur(n),f=n.child,f.flags&8192&&(m=f.memoizedState!==null,f.stateNode.isHidden=m,!m||f.alternate!==null&&f.alternate.memoizedState!==null||(id=Pt())),u&4&&Dm(n);break;case 22:if(Ae=o!==null&&o.memoizedState!==null,n.mode&1?(ei=(pe=ei)||Ae,Zi(r,n),ei=pe):Zi(r,n),ur(n),u&8192){if(pe=n.memoizedState!==null,(n.stateNode.isHidden=pe)&&!Ae&&(n.mode&1)!==0)for(rt=n,Ae=n.child;Ae!==null;){for(Ne=rt=Ae;rt!==null;){switch(Te=rt,Je=Te.child,Te.tag){case 0:case 11:case 14:case 15:ho(4,Te,Te.return);break;case 1:fa(Te,Te.return);var lt=Te.stateNode;if(typeof lt.componentWillUnmount=="function"){u=Te,o=Te.return;try{r=u,lt.props=r.memoizedProps,lt.state=r.memoizedState,lt.componentWillUnmount()}catch(ft){An(u,o,ft)}}break;case 5:fa(Te,Te.return);break;case 22:if(Te.memoizedState!==null){Om(Ne);continue}}Je!==null?(Je.return=Te,rt=Je):Om(Ne)}Ae=Ae.sibling}e:for(Ae=null,Ne=n;;){if(Ne.tag===5){if(Ae===null){Ae=Ne;try{f=Ne.stateNode,pe?(m=f.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(B=Ne.stateNode,W=Ne.memoizedProps.style,A=W!=null&&W.hasOwnProperty("display")?W.display:null,B.style.display=ve("display",A))}catch(ft){An(n,n.return,ft)}}}else if(Ne.tag===6){if(Ae===null)try{Ne.stateNode.nodeValue=pe?"":Ne.memoizedProps}catch(ft){An(n,n.return,ft)}}else if((Ne.tag!==22&&Ne.tag!==23||Ne.memoizedState===null||Ne===n)&&Ne.child!==null){Ne.child.return=Ne,Ne=Ne.child;continue}if(Ne===n)break e;for(;Ne.sibling===null;){if(Ne.return===null||Ne.return===n)break e;Ae===Ne&&(Ae=null),Ne=Ne.return}Ae===Ne&&(Ae=null),Ne.sibling.return=Ne.return,Ne=Ne.sibling}}break;case 19:Zi(r,n),ur(n),u&4&&Dm(n);break;case 21:break;default:Zi(r,n),ur(n)}}function ur(n){var r=n.flags;if(r&2){try{e:{for(var o=n.return;o!==null;){if(Rm(o)){var u=o;break e}o=o.return}throw Error(t(160))}switch(u.tag){case 5:var f=u.stateNode;u.flags&32&&(he(f,""),u.flags&=-33);var m=Nm(n);ed(n,m,f);break;case 3:case 4:var A=u.stateNode.containerInfo,B=Nm(n);Qu(n,B,A);break;default:throw Error(t(161))}}catch(W){An(n,n.return,W)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function Ux(n,r,o){rt=n,Um(n)}function Um(n,r,o){for(var u=(n.mode&1)!==0;rt!==null;){var f=rt,m=f.child;if(f.tag===22&&u){var A=f.memoizedState!==null||Tl;if(!A){var B=f.alternate,W=B!==null&&B.memoizedState!==null||ei;B=Tl;var pe=ei;if(Tl=A,(ei=W)&&!pe)for(rt=f;rt!==null;)A=rt,W=A.child,A.tag===22&&A.memoizedState!==null?km(f):W!==null?(W.return=A,rt=W):km(f);for(;m!==null;)rt=m,Um(m),m=m.sibling;rt=f,Tl=B,ei=pe}Fm(n)}else(f.subtreeFlags&8772)!==0&&m!==null?(m.return=f,rt=m):Fm(n)}}function Fm(n){for(;rt!==null;){var r=rt;if((r.flags&8772)!==0){var o=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:ei||Al(5,r);break;case 1:var u=r.stateNode;if(r.flags&4&&!ei)if(o===null)u.componentDidMount();else{var f=r.elementType===r.type?o.memoizedProps:$i(r.type,o.memoizedProps);u.componentDidUpdate(f,o.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var m=r.updateQueue;m!==null&&Op(r,m,u);break;case 3:var A=r.updateQueue;if(A!==null){if(o=null,r.child!==null)switch(r.child.tag){case 5:o=r.child.stateNode;break;case 1:o=r.child.stateNode}Op(r,A,o)}break;case 5:var B=r.stateNode;if(o===null&&r.flags&4){o=B;var W=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":W.autoFocus&&o.focus();break;case"img":W.src&&(o.src=W.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var pe=r.alternate;if(pe!==null){var Ae=pe.memoizedState;if(Ae!==null){var Ne=Ae.dehydrated;Ne!==null&&Wa(Ne)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}ei||r.flags&512&&Ju(r)}catch(Te){An(r,r.return,Te)}}if(r===n){rt=null;break}if(o=r.sibling,o!==null){o.return=r.return,rt=o;break}rt=r.return}}function Om(n){for(;rt!==null;){var r=rt;if(r===n){rt=null;break}var o=r.sibling;if(o!==null){o.return=r.return,rt=o;break}rt=r.return}}function km(n){for(;rt!==null;){var r=rt;try{switch(r.tag){case 0:case 11:case 15:var o=r.return;try{Al(4,r)}catch(W){An(r,o,W)}break;case 1:var u=r.stateNode;if(typeof u.componentDidMount=="function"){var f=r.return;try{u.componentDidMount()}catch(W){An(r,f,W)}}var m=r.return;try{Ju(r)}catch(W){An(r,m,W)}break;case 5:var A=r.return;try{Ju(r)}catch(W){An(r,A,W)}}}catch(W){An(r,r.return,W)}if(r===n){rt=null;break}var B=r.sibling;if(B!==null){B.return=r.return,rt=B;break}rt=r.return}}var Fx=Math.ceil,Cl=T.ReactCurrentDispatcher,td=T.ReactCurrentOwner,Fi=T.ReactCurrentBatchConfig,Zt=0,Hn=null,Ln=null,Yn=0,Ai=0,ha=Xr(0),Fn=0,po=null,Cs=0,Pl=0,nd=0,mo=null,_i=null,id=0,pa=1/0,Cr=null,Rl=!1,rd=null,Kr=null,Nl=!1,Jr=null,Ll=0,go=0,sd=null,Dl=-1,Il=0;function ci(){return(Zt&6)!==0?Pt():Dl!==-1?Dl:Dl=Pt()}function Qr(n){return(n.mode&1)===0?1:(Zt&2)!==0&&Yn!==0?Yn&-Yn:_x.transition!==null?(Il===0&&(Il=$e()),Il):(n=Rt,n!==0||(n=window.event,n=n===void 0?16:Bh(n.type)),n)}function Ki(n,r,o,u){if(50<go)throw go=0,sd=null,Error(t(185));Ct(n,o,u),((Zt&2)===0||n!==Hn)&&(n===Hn&&((Zt&2)===0&&(Pl|=o),Fn===4&&es(n,Yn)),yi(n,u),o===1&&Zt===0&&(r.mode&1)===0&&(pa=Pt()+500,ll&&Yr()))}function yi(n,r){var o=n.callbackNode;tn(n,r);var u=on(n,n===Hn?Yn:0);if(u===0)o!==null&&Jt(o),n.callbackNode=null,n.callbackPriority=0;else if(r=u&-u,n.callbackPriority!==r){if(o!=null&&Jt(o),r===1)n.tag===0?xx(Bm.bind(null,n)):bp(Bm.bind(null,n)),px(function(){(Zt&6)===0&&Yr()}),o=null;else{switch(Gi(u)){case 1:o=Tn;break;case 4:o=P;break;case 16:o=q;break;case 536870912:o=se;break;default:o=q}o=$m(o,zm.bind(null,n))}n.callbackPriority=r,n.callbackNode=o}}function zm(n,r){if(Dl=-1,Il=0,(Zt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(ma()&&n.callbackNode!==o)return null;var u=on(n,n===Hn?Yn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||r)r=Ul(n,u);else{r=u;var f=Zt;Zt|=2;var m=Hm();(Hn!==n||Yn!==r)&&(Cr=null,pa=Pt()+500,Rs(n,r));do try{zx();break}catch(B){Vm(n,B)}while(!0);wu(),Cl.current=m,Zt=f,Ln!==null?r=0:(Hn=null,Yn=0,r=Fn)}if(r!==0){if(r===2&&(f=Vt(n),f!==0&&(u=f,r=ad(n,f))),r===1)throw o=po,Rs(n,0),es(n,u),yi(n,Pt()),o;if(r===6)es(n,u);else{if(f=n.current.alternate,(u&30)===0&&!Ox(f)&&(r=Ul(n,u),r===2&&(m=Vt(n),m!==0&&(u=m,r=ad(n,m))),r===1))throw o=po,Rs(n,0),es(n,u),yi(n,Pt()),o;switch(n.finishedWork=f,n.finishedLanes=u,r){case 0:case 1:throw Error(t(345));case 2:Ns(n,_i,Cr);break;case 3:if(es(n,u),(u&130023424)===u&&(r=id+500-Pt(),10<r)){if(on(n,0)!==0)break;if(f=n.suspendedLanes,(f&u)!==u){ci(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=fu(Ns.bind(null,n,_i,Cr),r);break}Ns(n,_i,Cr);break;case 4:if(es(n,u),(u&4194240)===u)break;for(r=n.eventTimes,f=-1;0<u;){var A=31-Pe(u);m=1<<A,A=r[A],A>f&&(f=A),u&=~m}if(u=f,u=Pt()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*Fx(u/1960))-u,10<u){n.timeoutHandle=fu(Ns.bind(null,n,_i,Cr),u);break}Ns(n,_i,Cr);break;case 5:Ns(n,_i,Cr);break;default:throw Error(t(329))}}}return yi(n,Pt()),n.callbackNode===o?zm.bind(null,n):null}function ad(n,r){var o=mo;return n.current.memoizedState.isDehydrated&&(Rs(n,r).flags|=256),n=Ul(n,r),n!==2&&(r=_i,_i=o,r!==null&&od(r)),n}function od(n){_i===null?_i=n:_i.push.apply(_i,n)}function Ox(n){for(var r=n;;){if(r.flags&16384){var o=r.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var u=0;u<o.length;u++){var f=o[u],m=f.getSnapshot;f=f.value;try{if(!ji(m(),f))return!1}catch{return!1}}}if(o=r.child,r.subtreeFlags&16384&&o!==null)o.return=r,r=o;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function es(n,r){for(r&=~nd,r&=~Pl,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var o=31-Pe(r),u=1<<o;n[o]=-1,r&=~u}}function Bm(n){if((Zt&6)!==0)throw Error(t(327));ma();var r=on(n,0);if((r&1)===0)return yi(n,Pt()),null;var o=Ul(n,r);if(n.tag!==0&&o===2){var u=Vt(n);u!==0&&(r=u,o=ad(n,u))}if(o===1)throw o=po,Rs(n,0),es(n,r),yi(n,Pt()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,Ns(n,_i,Cr),yi(n,Pt()),null}function ld(n,r){var o=Zt;Zt|=1;try{return n(r)}finally{Zt=o,Zt===0&&(pa=Pt()+500,ll&&Yr())}}function Ps(n){Jr!==null&&Jr.tag===0&&(Zt&6)===0&&ma();var r=Zt;Zt|=1;var o=Fi.transition,u=Rt;try{if(Fi.transition=null,Rt=1,n)return n()}finally{Rt=u,Fi.transition=o,Zt=r,(Zt&6)===0&&Yr()}}function cd(){Ai=ha.current,vn(ha)}function Rs(n,r){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,hx(o)),Ln!==null)for(o=Ln.return;o!==null;){var u=o;switch(xu(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&al();break;case 3:ua(),vn(gi),vn(Kn),Nu();break;case 5:Pu(u);break;case 4:ua();break;case 13:vn(Sn);break;case 19:vn(Sn);break;case 10:Eu(u.type._context);break;case 22:case 23:cd()}o=o.return}if(Hn=n,Ln=n=ts(n.current,null),Yn=Ai=r,Fn=0,po=null,nd=Pl=Cs=0,_i=mo=null,bs!==null){for(r=0;r<bs.length;r++)if(o=bs[r],u=o.interleaved,u!==null){o.interleaved=null;var f=u.next,m=o.pending;if(m!==null){var A=m.next;m.next=f,u.next=A}o.pending=u}bs=null}return n}function Vm(n,r){do{var o=Ln;try{if(wu(),xl.current=Ml,_l){for(var u=Mn.memoizedState;u!==null;){var f=u.queue;f!==null&&(f.pending=null),u=u.next}_l=!1}if(As=0,Vn=Un=Mn=null,oo=!1,lo=0,td.current=null,o===null||o.return===null){Fn=1,po=r,Ln=null;break}e:{var m=n,A=o.return,B=o,W=r;if(r=Yn,B.flags|=32768,W!==null&&typeof W=="object"&&typeof W.then=="function"){var pe=W,Ae=B,Ne=Ae.tag;if((Ae.mode&1)===0&&(Ne===0||Ne===11||Ne===15)){var Te=Ae.alternate;Te?(Ae.updateQueue=Te.updateQueue,Ae.memoizedState=Te.memoizedState,Ae.lanes=Te.lanes):(Ae.updateQueue=null,Ae.memoizedState=null)}var Je=fm(A);if(Je!==null){Je.flags&=-257,hm(Je,A,B,m,r),Je.mode&1&&dm(m,pe,r),r=Je,W=pe;var lt=r.updateQueue;if(lt===null){var ft=new Set;ft.add(W),r.updateQueue=ft}else lt.add(W);break e}else{if((r&1)===0){dm(m,pe,r),ud();break e}W=Error(t(426))}}else if(_n&&B.mode&1){var Rn=fm(A);if(Rn!==null){(Rn.flags&65536)===0&&(Rn.flags|=256),hm(Rn,A,B,m,r),Su(da(W,B));break e}}m=W=da(W,B),Fn!==4&&(Fn=2),mo===null?mo=[m]:mo.push(m),m=A;do{switch(m.tag){case 3:m.flags|=65536,r&=-r,m.lanes|=r;var ae=cm(m,W,r);Fp(m,ae);break e;case 1:B=W;var Z=m.type,le=m.stateNode;if((m.flags&128)===0&&(typeof Z.getDerivedStateFromError=="function"||le!==null&&typeof le.componentDidCatch=="function"&&(Kr===null||!Kr.has(le)))){m.flags|=65536,r&=-r,m.lanes|=r;var Fe=um(m,B,r);Fp(m,Fe);break e}}m=m.return}while(m!==null)}Wm(o)}catch(mt){r=mt,Ln===o&&o!==null&&(Ln=o=o.return);continue}break}while(!0)}function Hm(){var n=Cl.current;return Cl.current=Ml,n===null?Ml:n}function ud(){(Fn===0||Fn===3||Fn===2)&&(Fn=4),Hn===null||(Cs&268435455)===0&&(Pl&268435455)===0||es(Hn,Yn)}function Ul(n,r){var o=Zt;Zt|=2;var u=Hm();(Hn!==n||Yn!==r)&&(Cr=null,Rs(n,r));do try{kx();break}catch(f){Vm(n,f)}while(!0);if(wu(),Zt=o,Cl.current=u,Ln!==null)throw Error(t(261));return Hn=null,Yn=0,Fn}function kx(){for(;Ln!==null;)Gm(Ln)}function zx(){for(;Ln!==null&&!dt();)Gm(Ln)}function Gm(n){var r=Ym(n.alternate,n,Ai);n.memoizedProps=n.pendingProps,r===null?Wm(n):Ln=r,td.current=null}function Wm(n){var r=n;do{var o=r.alternate;if(n=r.return,(r.flags&32768)===0){if(o=Nx(o,r,Ai),o!==null){Ln=o;return}}else{if(o=Lx(o,r),o!==null){o.flags&=32767,Ln=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Fn=6,Ln=null;return}}if(r=r.sibling,r!==null){Ln=r;return}Ln=r=n}while(r!==null);Fn===0&&(Fn=5)}function Ns(n,r,o){var u=Rt,f=Fi.transition;try{Fi.transition=null,Rt=1,Bx(n,r,o,u)}finally{Fi.transition=f,Rt=u}return null}function Bx(n,r,o,u){do ma();while(Jr!==null);if((Zt&6)!==0)throw Error(t(327));o=n.finishedWork;var f=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=o.lanes|o.childLanes;if(qn(n,m),n===Hn&&(Ln=Hn=null,Yn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Nl||(Nl=!0,$m(q,function(){return ma(),null})),m=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||m){m=Fi.transition,Fi.transition=null;var A=Rt;Rt=1;var B=Zt;Zt|=4,td.current=null,Ix(n,o),Im(o,n),ax(uu),jo=!!cu,uu=cu=null,n.current=o,Ux(o),Xt(),Zt=B,Rt=A,Fi.transition=m}else n.current=o;if(Nl&&(Nl=!1,Jr=n,Ll=f),m=n.pendingLanes,m===0&&(Kr=null),Ge(o.stateNode),yi(n,Pt()),r!==null)for(u=n.onRecoverableError,o=0;o<r.length;o++)f=r[o],u(f.value,{componentStack:f.stack,digest:f.digest});if(Rl)throw Rl=!1,n=rd,rd=null,n;return(Ll&1)!==0&&n.tag!==0&&ma(),m=n.pendingLanes,(m&1)!==0?n===sd?go++:(go=0,sd=n):go=0,Yr(),null}function ma(){if(Jr!==null){var n=Gi(Ll),r=Fi.transition,o=Rt;try{if(Fi.transition=null,Rt=16>n?16:n,Jr===null)var u=!1;else{if(n=Jr,Jr=null,Ll=0,(Zt&6)!==0)throw Error(t(331));var f=Zt;for(Zt|=4,rt=n.current;rt!==null;){var m=rt,A=m.child;if((rt.flags&16)!==0){var B=m.deletions;if(B!==null){for(var W=0;W<B.length;W++){var pe=B[W];for(rt=pe;rt!==null;){var Ae=rt;switch(Ae.tag){case 0:case 11:case 15:ho(8,Ae,m)}var Ne=Ae.child;if(Ne!==null)Ne.return=Ae,rt=Ne;else for(;rt!==null;){Ae=rt;var Te=Ae.sibling,Je=Ae.return;if(Pm(Ae),Ae===pe){rt=null;break}if(Te!==null){Te.return=Je,rt=Te;break}rt=Je}}}var lt=m.alternate;if(lt!==null){var ft=lt.child;if(ft!==null){lt.child=null;do{var Rn=ft.sibling;ft.sibling=null,ft=Rn}while(ft!==null)}}rt=m}}if((m.subtreeFlags&2064)!==0&&A!==null)A.return=m,rt=A;else e:for(;rt!==null;){if(m=rt,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:ho(9,m,m.return)}var ae=m.sibling;if(ae!==null){ae.return=m.return,rt=ae;break e}rt=m.return}}var Z=n.current;for(rt=Z;rt!==null;){A=rt;var le=A.child;if((A.subtreeFlags&2064)!==0&&le!==null)le.return=A,rt=le;else e:for(A=Z;rt!==null;){if(B=rt,(B.flags&2048)!==0)try{switch(B.tag){case 0:case 11:case 15:Al(9,B)}}catch(mt){An(B,B.return,mt)}if(B===A){rt=null;break e}var Fe=B.sibling;if(Fe!==null){Fe.return=B.return,rt=Fe;break e}rt=B.return}}if(Zt=f,Yr(),Le&&typeof Le.onPostCommitFiberRoot=="function")try{Le.onPostCommitFiberRoot(Q,n)}catch{}u=!0}return u}finally{Rt=o,Fi.transition=r}}return!1}function Xm(n,r,o){r=da(o,r),r=cm(n,r,1),n=qr(n,r,1),r=ci(),n!==null&&(Ct(n,1,r),yi(n,r))}function An(n,r,o){if(n.tag===3)Xm(n,n,o);else for(;r!==null;){if(r.tag===3){Xm(r,n,o);break}else if(r.tag===1){var u=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(Kr===null||!Kr.has(u))){n=da(o,n),n=um(r,n,1),r=qr(r,n,1),n=ci(),r!==null&&(Ct(r,1,n),yi(r,n));break}}r=r.return}}function Vx(n,r,o){var u=n.pingCache;u!==null&&u.delete(r),r=ci(),n.pingedLanes|=n.suspendedLanes&o,Hn===n&&(Yn&o)===o&&(Fn===4||Fn===3&&(Yn&130023424)===Yn&&500>Pt()-id?Rs(n,0):nd|=o),yi(n,r)}function jm(n,r){r===0&&((n.mode&1)===0?r=1:(r=ut,ut<<=1,(ut&130023424)===0&&(ut=4194304)));var o=ci();n=br(n,r),n!==null&&(Ct(n,r,o),yi(n,o))}function Hx(n){var r=n.memoizedState,o=0;r!==null&&(o=r.retryLane),jm(n,o)}function Gx(n,r){var o=0;switch(n.tag){case 13:var u=n.stateNode,f=n.memoizedState;f!==null&&(o=f.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(r),jm(n,o)}var Ym;Ym=function(n,r,o){if(n!==null)if(n.memoizedProps!==r.pendingProps||gi.current)xi=!0;else{if((n.lanes&o)===0&&(r.flags&128)===0)return xi=!1,Rx(n,r,o);xi=(n.flags&131072)!==0}else xi=!1,_n&&(r.flags&1048576)!==0&&Tp(r,ul,r.index);switch(r.lanes=0,r.tag){case 2:var u=r.type;bl(n,r),n=r.pendingProps;var f=ia(r,Kn.current);ca(r,o),f=Iu(null,r,u,n,f,o);var m=Uu();return r.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,vi(u)?(m=!0,ol(r)):m=!1,r.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Au(r),f.updater=wl,r.stateNode=f,f._reactInternals=r,Vu(r,u,n,o),r=Xu(null,r,u,!0,m,o)):(r.tag=0,_n&&m&&vu(r),li(null,r,f,o),r=r.child),r;case 16:u=r.elementType;e:{switch(bl(n,r),n=r.pendingProps,f=u._init,u=f(u._payload),r.type=u,f=r.tag=Xx(u),n=$i(u,n),f){case 0:r=Wu(null,r,u,n,o);break e;case 1:r=_m(null,r,u,n,o);break e;case 11:r=pm(null,r,u,n,o);break e;case 14:r=mm(null,r,u,$i(u.type,n),o);break e}throw Error(t(306,u,""))}return r;case 0:return u=r.type,f=r.pendingProps,f=r.elementType===u?f:$i(u,f),Wu(n,r,u,f,o);case 1:return u=r.type,f=r.pendingProps,f=r.elementType===u?f:$i(u,f),_m(n,r,u,f,o);case 3:e:{if(ym(r),n===null)throw Error(t(387));u=r.pendingProps,m=r.memoizedState,f=m.element,Up(n,r),gl(r,u,null,o);var A=r.memoizedState;if(u=A.element,m.isDehydrated)if(m={element:u,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},r.updateQueue.baseState=m,r.memoizedState=m,r.flags&256){f=da(Error(t(423)),r),r=Sm(n,r,u,o,f);break e}else if(u!==f){f=da(Error(t(424)),r),r=Sm(n,r,u,o,f);break e}else for(Ti=Wr(r.stateNode.containerInfo.firstChild),bi=r,_n=!0,Yi=null,o=Dp(r,null,u,o),r.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(aa(),u===f){r=Ar(n,r,o);break e}li(n,r,u,o)}r=r.child}return r;case 5:return kp(r),n===null&&yu(r),u=r.type,f=r.pendingProps,m=n!==null?n.memoizedProps:null,A=f.children,du(u,f)?A=null:m!==null&&du(u,m)&&(r.flags|=32),xm(n,r),li(n,r,A,o),r.child;case 6:return n===null&&yu(r),null;case 13:return Mm(n,r,o);case 4:return Cu(r,r.stateNode.containerInfo),u=r.pendingProps,n===null?r.child=oa(r,null,u,o):li(n,r,u,o),r.child;case 11:return u=r.type,f=r.pendingProps,f=r.elementType===u?f:$i(u,f),pm(n,r,u,f,o);case 7:return li(n,r,r.pendingProps,o),r.child;case 8:return li(n,r,r.pendingProps.children,o),r.child;case 12:return li(n,r,r.pendingProps.children,o),r.child;case 10:e:{if(u=r.type._context,f=r.pendingProps,m=r.memoizedProps,A=f.value,pn(hl,u._currentValue),u._currentValue=A,m!==null)if(ji(m.value,A)){if(m.children===f.children&&!gi.current){r=Ar(n,r,o);break e}}else for(m=r.child,m!==null&&(m.return=r);m!==null;){var B=m.dependencies;if(B!==null){A=m.child;for(var W=B.firstContext;W!==null;){if(W.context===u){if(m.tag===1){W=Tr(-1,o&-o),W.tag=2;var pe=m.updateQueue;if(pe!==null){pe=pe.shared;var Ae=pe.pending;Ae===null?W.next=W:(W.next=Ae.next,Ae.next=W),pe.pending=W}}m.lanes|=o,W=m.alternate,W!==null&&(W.lanes|=o),bu(m.return,o,r),B.lanes|=o;break}W=W.next}}else if(m.tag===10)A=m.type===r.type?null:m.child;else if(m.tag===18){if(A=m.return,A===null)throw Error(t(341));A.lanes|=o,B=A.alternate,B!==null&&(B.lanes|=o),bu(A,o,r),A=m.sibling}else A=m.child;if(A!==null)A.return=m;else for(A=m;A!==null;){if(A===r){A=null;break}if(m=A.sibling,m!==null){m.return=A.return,A=m;break}A=A.return}m=A}li(n,r,f.children,o),r=r.child}return r;case 9:return f=r.type,u=r.pendingProps.children,ca(r,o),f=Ii(f),u=u(f),r.flags|=1,li(n,r,u,o),r.child;case 14:return u=r.type,f=$i(u,r.pendingProps),f=$i(u.type,f),mm(n,r,u,f,o);case 15:return gm(n,r,r.type,r.pendingProps,o);case 17:return u=r.type,f=r.pendingProps,f=r.elementType===u?f:$i(u,f),bl(n,r),r.tag=1,vi(u)?(n=!0,ol(r)):n=!1,ca(r,o),om(r,u,f),Vu(r,u,f,o),Xu(null,r,u,!0,n,o);case 19:return Em(n,r,o);case 22:return vm(n,r,o)}throw Error(t(156,r.tag))};function $m(n,r){return pt(n,r)}function Wx(n,r,o,u){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Oi(n,r,o,u){return new Wx(n,r,o,u)}function dd(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Xx(n){if(typeof n=="function")return dd(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Y)return 11;if(n===ne)return 14}return 2}function ts(n,r){var o=n.alternate;return o===null?(o=Oi(n.tag,r,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=r,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,r=n.dependencies,o.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function Fl(n,r,o,u,f,m){var A=2;if(u=n,typeof n=="function")dd(n)&&(A=1);else if(typeof n=="string")A=5;else e:switch(n){case k:return Ls(o.children,f,m,r);case b:A=8,f|=8;break;case L:return n=Oi(12,o,r,f|2),n.elementType=L,n.lanes=m,n;case de:return n=Oi(13,o,r,f),n.elementType=de,n.lanes=m,n;case xe:return n=Oi(19,o,r,f),n.elementType=xe,n.lanes=m,n;case ie:return Ol(o,f,m,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case H:A=10;break e;case G:A=9;break e;case Y:A=11;break e;case ne:A=14;break e;case ge:A=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=Oi(A,o,r,f),r.elementType=n,r.type=u,r.lanes=m,r}function Ls(n,r,o,u){return n=Oi(7,n,u,r),n.lanes=o,n}function Ol(n,r,o,u){return n=Oi(22,n,u,r),n.elementType=ie,n.lanes=o,n.stateNode={isHidden:!1},n}function fd(n,r,o){return n=Oi(6,n,null,r),n.lanes=o,n}function hd(n,r,o){return r=Oi(4,n.children!==null?n.children:[],n.key,r),r.lanes=o,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function jx(n,r,o,u,f){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Nn(0),this.expirationTimes=Nn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Nn(0),this.identifierPrefix=u,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function pd(n,r,o,u,f,m,A,B,W){return n=new jx(n,r,o,B,W),r===1?(r=1,m===!0&&(r|=8)):r=0,m=Oi(3,null,null,r),n.current=m,m.stateNode=n,m.memoizedState={element:u,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Au(m),n}function Yx(n,r,o){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:u==null?null:""+u,children:n,containerInfo:r,implementation:o}}function qm(n){if(!n)return jr;n=n._reactInternals;e:{if(fe(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(vi(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(vi(o))return wp(n,o,r)}return r}function Zm(n,r,o,u,f,m,A,B,W){return n=pd(o,u,!0,n,f,m,A,B,W),n.context=qm(null),o=n.current,u=ci(),f=Qr(o),m=Tr(u,f),m.callback=r??null,qr(o,m,f),n.current.lanes=f,Ct(n,f,u),yi(n,u),n}function kl(n,r,o,u){var f=r.current,m=ci(),A=Qr(f);return o=qm(o),r.context===null?r.context=o:r.pendingContext=o,r=Tr(m,A),r.payload={element:n},u=u===void 0?null:u,u!==null&&(r.callback=u),n=qr(f,r,A),n!==null&&(Ki(n,f,A,m),ml(n,f,A)),A}function zl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Km(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<r?o:r}}function md(n,r){Km(n,r),(n=n.alternate)&&Km(n,r)}function $x(){return null}var Jm=typeof reportError=="function"?reportError:function(n){console.error(n)};function gd(n){this._internalRoot=n}Bl.prototype.render=gd.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));kl(n,r,null,null)},Bl.prototype.unmount=gd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;Ps(function(){kl(null,n,null,null)}),r[Sr]=null}};function Bl(n){this._internalRoot=n}Bl.prototype.unstable_scheduleHydration=function(n){if(n){var r=Qt();n={blockedOn:null,target:n,priority:r};for(var o=0;o<xn.length&&r!==0&&r<xn[o].priority;o++);xn.splice(o,0,n),o===0&&kh(n)}};function vd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Vl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Qm(){}function qx(n,r,o,u,f){if(f){if(typeof u=="function"){var m=u;u=function(){var pe=zl(A);m.call(pe)}}var A=Zm(r,u,n,0,null,!1,!1,"",Qm);return n._reactRootContainer=A,n[Sr]=A.current,Qa(n.nodeType===8?n.parentNode:n),Ps(),A}for(;f=n.lastChild;)n.removeChild(f);if(typeof u=="function"){var B=u;u=function(){var pe=zl(W);B.call(pe)}}var W=pd(n,0,!1,null,null,!1,!1,"",Qm);return n._reactRootContainer=W,n[Sr]=W.current,Qa(n.nodeType===8?n.parentNode:n),Ps(function(){kl(r,W,o,u)}),W}function Hl(n,r,o,u,f){var m=o._reactRootContainer;if(m){var A=m;if(typeof f=="function"){var B=f;f=function(){var W=zl(A);B.call(W)}}kl(r,A,n,f)}else A=qx(o,r,n,f,u);return zl(A)}qt=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var o=Ut(r.pendingLanes);o!==0&&(Zn(r,o|1),yi(r,Pt()),(Zt&6)===0&&(pa=Pt()+500,Yr()))}break;case 13:Ps(function(){var u=br(n,1);if(u!==null){var f=ci();Ki(u,n,1,f)}}),md(n,1)}},rn=function(n){if(n.tag===13){var r=br(n,134217728);if(r!==null){var o=ci();Ki(r,n,134217728,o)}md(n,134217728)}},ai=function(n){if(n.tag===13){var r=Qr(n),o=br(n,r);if(o!==null){var u=ci();Ki(o,n,r,u)}md(n,r)}},Qt=function(){return Rt},oi=function(n,r){var o=Rt;try{return Rt=n,r()}finally{Rt=o}},at=function(n,r,o){switch(r){case"input":if(Kt(n,o),r=o.name,o.type==="radio"&&r!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<o.length;r++){var u=o[r];if(u!==n&&u.form===n.form){var f=sl(u);if(!f)throw Error(t(90));Gt(u),Kt(u,f)}}}break;case"textarea":bn(n,o);break;case"select":r=o.value,r!=null&&Ot(n,!!o.multiple,r,!1)}},Ue=ld,Me=Ps;var Zx={usingClientEntryPoint:!1,Events:[no,ta,sl,ye,ke,ld]},vo={findFiberByHostInstance:Ss,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Kx={bundleType:vo.bundleType,version:vo.version,rendererPackageName:vo.rendererPackageName,rendererConfig:vo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:T.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=At(n),n===null?null:n.stateNode},findFiberByHostInstance:vo.findFiberByHostInstance||$x,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gl.isDisabled&&Gl.supportsFiber)try{Q=Gl.inject(Kx),Le=Gl}catch{}}return Si.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Zx,Si.createPortal=function(n,r){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vd(r))throw Error(t(200));return Yx(n,r,null,o)},Si.createRoot=function(n,r){if(!vd(n))throw Error(t(299));var o=!1,u="",f=Jm;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onRecoverableError!==void 0&&(f=r.onRecoverableError)),r=pd(n,1,!1,null,null,o,!1,u,f),n[Sr]=r.current,Qa(n.nodeType===8?n.parentNode:n),new gd(r)},Si.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=At(r),n=n===null?null:n.stateNode,n},Si.flushSync=function(n){return Ps(n)},Si.hydrate=function(n,r,o){if(!Vl(r))throw Error(t(200));return Hl(null,n,r,!0,o)},Si.hydrateRoot=function(n,r,o){if(!vd(n))throw Error(t(405));var u=o!=null&&o.hydratedSources||null,f=!1,m="",A=Jm;if(o!=null&&(o.unstable_strictMode===!0&&(f=!0),o.identifierPrefix!==void 0&&(m=o.identifierPrefix),o.onRecoverableError!==void 0&&(A=o.onRecoverableError)),r=Zm(r,null,n,1,o??null,f,!1,m,A),n[Sr]=r.current,Qa(n),u)for(n=0;n<u.length;n++)o=u[n],f=o._getVersion,f=f(o._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[o,f]:r.mutableSourceEagerHydrationData.push(o,f);return new Bl(r)},Si.render=function(n,r,o){if(!Vl(r))throw Error(t(200));return Hl(null,n,r,!1,o)},Si.unmountComponentAtNode=function(n){if(!Vl(n))throw Error(t(40));return n._reactRootContainer?(Ps(function(){Hl(null,null,n,!1,function(){n._reactRootContainer=null,n[Sr]=null})}),!0):!1},Si.unstable_batchedUpdates=ld,Si.unstable_renderSubtreeIntoContainer=function(n,r,o,u){if(!Vl(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Hl(n,r,o,!1,u)},Si.version="18.3.1-next-f1338f8080-20240426",Si}var o0;function s_(){if(o0)return yd.exports;o0=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(e){console.error(e)}}return i(),yd.exports=r_(),yd.exports}var l0;function a_(){if(l0)return Wl;l0=1;var i=s_();return Wl.createRoot=i.createRoot,Wl.hydrateRoot=i.hydrateRoot,Wl}var o_=a_(),Be=ch();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const uh="185",gs={ROTATE:0,DOLLY:1,PAN:2},Bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},l_=0,c0=1,c_=2,wc=1,Dg=2,To=3,kr=0,wi=1,ir=2,Fr=0,La=1,df=2,u0=3,d0=4,u_=5,Os=100,d_=101,f_=102,h_=103,p_=104,m_=200,g_=201,v_=202,x_=203,ff=204,hf=205,__=206,y_=207,S_=208,M_=209,w_=210,E_=211,b_=212,T_=213,A_=214,pf=0,mf=1,gf=2,Fa=3,vf=4,xf=5,_f=6,yf=7,zc=0,C_=1,P_=2,gr=0,dh=1,Ig=2,Ug=3,Fg=4,Og=5,kg=6,zg=7,Bg=300,Ws=301,Oa=302,wd=303,Ed=304,Bc=306,Sf=1e3,Ur=1001,Mf=1002,$n=1003,R_=1004,Xl=1005,ri=1006,bd=1007,Vs=1008,Ni=1009,Vg=1010,Hg=1011,Uo=1012,fh=1013,xr=1014,pr=1015,zr=1016,hh=1017,ph=1018,Fo=1020,Gg=35902,Wg=35899,Xg=1021,jg=1022,sr=1023,Br=1026,Hs=1027,Yg=1028,mh=1029,Xs=1030,gh=1031,vh=1033,Ec=33776,bc=33777,Tc=33778,Ac=33779,wf=35840,Ef=35841,bf=35842,Tf=35843,Af=36196,Cf=37492,Pf=37496,Rf=37488,Nf=37489,Pc=37490,Lf=37491,Df=37808,If=37809,Uf=37810,Ff=37811,Of=37812,kf=37813,zf=37814,Bf=37815,Vf=37816,Hf=37817,Gf=37818,Wf=37819,Xf=37820,jf=37821,Yf=36492,$f=36494,qf=36495,Zf=36283,Kf=36284,Rc=36285,Jf=36286,N_=3200,Nc=0,L_=1,fs="",Bi="srgb",Lc="srgb-linear",Dc="linear",ln="srgb",ga=7680,f0=519,D_=512,I_=513,U_=514,xh=515,F_=516,O_=517,_h=518,k_=519,h0=35044,p0="300 es",mr=2e3,Oo=2001;function z_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ic(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function B_(){const i=Ic("canvas");return i.style.display="block",i}const m0={};function g0(...i){const e="THREE."+i.shift();console.log(e,...i)}function $g(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xt(...i){i=$g(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function jt(...i){i=$g(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Da(...i){const e=i.join(" ");e in m0||(m0[e]=!0,xt(...i))}function V_(i,e,t){return new Promise(function(s,a){function l(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}const H_={[pf]:mf,[gf]:_f,[vf]:yf,[Fa]:xf,[mf]:pf,[_f]:gf,[yf]:vf,[xf]:Fa};class xs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){const s=this._listeners;if(s===void 0)return;const a=s[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const s=t[e.type];if(s!==void 0){e.target=this;const a=s.slice(0);for(let l=0,c=a.length;l<c;l++)a[l].call(this,e);e.target=null}}}const ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let v0=1234567;const Po=Math.PI/180,ko=180/Math.PI;function Ys(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]+"-"+ti[e&255]+ti[e>>8&255]+"-"+ti[e>>16&15|64]+ti[e>>24&255]+"-"+ti[t&63|128]+ti[t>>8&255]+"-"+ti[t>>16&255]+ti[t>>24&255]+ti[s&255]+ti[s>>8&255]+ti[s>>16&255]+ti[s>>24&255]).toLowerCase()}function Dt(i,e,t){return Math.max(e,Math.min(t,i))}function yh(i,e){return(i%e+e)%e}function G_(i,e,t,s,a){return s+(i-e)*(a-s)/(t-e)}function W_(i,e,t){return i!==e?(t-i)/(e-i):0}function Ro(i,e,t){return(1-t)*i+t*e}function X_(i,e,t,s){return Ro(i,e,1-Math.exp(-t*s))}function j_(i,e=1){return e-Math.abs(yh(i,e*2)-e)}function Y_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function q_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Z_(i,e){return i+Math.random()*(e-i)}function K_(i){return i*(.5-Math.random())}function J_(i){i!==void 0&&(v0=i);let e=v0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Q_(i){return i*Po}function ey(i){return i*ko}function ty(i){return(i&i-1)===0&&i!==0}function ny(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function iy(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ry(i,e,t,s,a){const l=Math.cos,c=Math.sin,d=l(t/2),h=c(t/2),p=l((e+s)/2),v=c((e+s)/2),_=l((e-s)/2),g=c((e-s)/2),y=l((s-e)/2),M=c((s-e)/2);switch(a){case"XYX":i.set(d*v,h*_,h*g,d*p);break;case"YZY":i.set(h*g,d*v,h*_,d*p);break;case"ZXZ":i.set(h*_,h*g,d*v,d*p);break;case"XZX":i.set(d*v,h*M,h*y,d*p);break;case"YXY":i.set(h*y,d*v,h*M,d*p);break;case"ZYZ":i.set(h*M,h*y,d*v,d*p);break;default:xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Ra(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Qf={DEG2RAD:Po,RAD2DEG:ko,generateUUID:Ys,clamp:Dt,euclideanModulo:yh,mapLinear:G_,inverseLerp:W_,lerp:Ro,damp:X_,pingpong:j_,smoothstep:Y_,smootherstep:$_,randInt:q_,randFloat:Z_,randFloatSpread:K_,seededRandom:J_,degToRad:Q_,radToDeg:ey,isPowerOfTwo:ty,ceilPowerOfTwo:ny,floorPowerOfTwo:iy,setQuaternionFromProperEuler:ry,normalize:ui,denormalize:Ra},Lh=class Lh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,a=e.elements;return this.x=a[0]*t+a[3]*s+a[6],this.y=a[1]*t+a[4]*s+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Dt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(Dt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),a=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*s-c*a+e.x,this.y=l*a+c*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lh.prototype.isVector2=!0;let He=Lh;class vs{constructor(e=0,t=0,s=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=a}static slerpFlat(e,t,s,a,l,c,d){let h=s[a+0],p=s[a+1],v=s[a+2],_=s[a+3],g=l[c+0],y=l[c+1],M=l[c+2],R=l[c+3];if(_!==R||h!==g||p!==y||v!==M){let x=h*g+p*y+v*M+_*R;x<0&&(g=-g,y=-y,M=-M,R=-R,x=-x);let S=1-d;if(x<.9995){const N=Math.acos(x),D=Math.sin(N);S=Math.sin(S*N)/D,d=Math.sin(d*N)/D,h=h*S+g*d,p=p*S+y*d,v=v*S+M*d,_=_*S+R*d}else{h=h*S+g*d,p=p*S+y*d,v=v*S+M*d,_=_*S+R*d;const N=1/Math.sqrt(h*h+p*p+v*v+_*_);h*=N,p*=N,v*=N,_*=N}}e[t]=h,e[t+1]=p,e[t+2]=v,e[t+3]=_}static multiplyQuaternionsFlat(e,t,s,a,l,c){const d=s[a],h=s[a+1],p=s[a+2],v=s[a+3],_=l[c],g=l[c+1],y=l[c+2],M=l[c+3];return e[t]=d*M+v*_+h*y-p*g,e[t+1]=h*M+v*g+p*_-d*y,e[t+2]=p*M+v*y+d*g-h*_,e[t+3]=v*M-d*_-h*g-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,a){return this._x=e,this._y=t,this._z=s,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,a=e._y,l=e._z,c=e._order,d=Math.cos,h=Math.sin,p=d(s/2),v=d(a/2),_=d(l/2),g=h(s/2),y=h(a/2),M=h(l/2);switch(c){case"XYZ":this._x=g*v*_+p*y*M,this._y=p*y*_-g*v*M,this._z=p*v*M+g*y*_,this._w=p*v*_-g*y*M;break;case"YXZ":this._x=g*v*_+p*y*M,this._y=p*y*_-g*v*M,this._z=p*v*M-g*y*_,this._w=p*v*_+g*y*M;break;case"ZXY":this._x=g*v*_-p*y*M,this._y=p*y*_+g*v*M,this._z=p*v*M+g*y*_,this._w=p*v*_-g*y*M;break;case"ZYX":this._x=g*v*_-p*y*M,this._y=p*y*_+g*v*M,this._z=p*v*M-g*y*_,this._w=p*v*_+g*y*M;break;case"YZX":this._x=g*v*_+p*y*M,this._y=p*y*_+g*v*M,this._z=p*v*M-g*y*_,this._w=p*v*_-g*y*M;break;case"XZY":this._x=g*v*_-p*y*M,this._y=p*y*_-g*v*M,this._z=p*v*M+g*y*_,this._w=p*v*_+g*y*M;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,a=Math.sin(s);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],a=t[4],l=t[8],c=t[1],d=t[5],h=t[9],p=t[2],v=t[6],_=t[10],g=s+d+_;if(g>0){const y=.5/Math.sqrt(g+1);this._w=.25/y,this._x=(v-h)*y,this._y=(l-p)*y,this._z=(c-a)*y}else if(s>d&&s>_){const y=2*Math.sqrt(1+s-d-_);this._w=(v-h)/y,this._x=.25*y,this._y=(a+c)/y,this._z=(l+p)/y}else if(d>_){const y=2*Math.sqrt(1+d-s-_);this._w=(l-p)/y,this._x=(a+c)/y,this._y=.25*y,this._z=(h+v)/y}else{const y=2*Math.sqrt(1+_-s-d);this._w=(c-a)/y,this._x=(l+p)/y,this._y=(h+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const a=Math.min(1,t/s);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,a=e._y,l=e._z,c=e._w,d=t._x,h=t._y,p=t._z,v=t._w;return this._x=s*v+c*d+a*p-l*h,this._y=a*v+c*h+l*d-s*p,this._z=l*v+c*p+s*h-a*d,this._w=c*v-s*d-a*h-l*p,this._onChangeCallback(),this}slerp(e,t){let s=e._x,a=e._y,l=e._z,c=e._w,d=this.dot(e);d<0&&(s=-s,a=-a,l=-l,c=-c,d=-d);let h=1-t;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);h=Math.sin(h*p)/v,t=Math.sin(t*p)/v,this._x=this._x*h+s*t,this._y=this._y*h+a*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this._onChangeCallback()}else this._x=this._x*h+s*t,this._y=this._y*h+a*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this.normalize();return this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),a=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Dh=class Dh{constructor(e=0,t=0,s=0){this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(x0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(x0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*a,this.y=l[1]*t+l[4]*s+l[7]*a,this.z=l[2]*t+l[5]*s+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,a=this.z,l=e.elements,c=1/(l[3]*t+l[7]*s+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*a+l[12])*c,this.y=(l[1]*t+l[5]*s+l[9]*a+l[13])*c,this.z=(l[2]*t+l[6]*s+l[10]*a+l[14])*c,this}applyQuaternion(e){const t=this.x,s=this.y,a=this.z,l=e.x,c=e.y,d=e.z,h=e.w,p=2*(c*a-d*s),v=2*(d*t-l*a),_=2*(l*s-c*t);return this.x=t+h*p+c*_-d*v,this.y=s+h*v+d*p-l*_,this.z=a+h*_+l*v-c*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*a,this.y=l[1]*t+l[5]*s+l[9]*a,this.z=l[2]*t+l[6]*s+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Dt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,a=e.y,l=e.z,c=t.x,d=t.y,h=t.z;return this.x=a*h-l*d,this.y=l*c-s*h,this.z=s*d-a*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Td.copy(this).projectOnVector(e),this.sub(Td)}reflect(e){return this.sub(Td.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(Dt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,a=this.z-e.z;return t*t+s*s+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const a=Math.sin(t)*e;return this.x=a*Math.sin(s),this.y=Math.cos(t)*e,this.z=a*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dh.prototype.isVector3=!0;let V=Dh;const Td=new V,x0=new vs,Ih=class Ih{constructor(e,t,s,a,l,c,d,h,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,a,l,c,d,h,p)}set(e,t,s,a,l,c,d,h,p){const v=this.elements;return v[0]=e,v[1]=a,v[2]=d,v[3]=t,v[4]=l,v[5]=h,v[6]=s,v[7]=c,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,a=t.elements,l=this.elements,c=s[0],d=s[3],h=s[6],p=s[1],v=s[4],_=s[7],g=s[2],y=s[5],M=s[8],R=a[0],x=a[3],S=a[6],N=a[1],D=a[4],T=a[7],U=a[2],I=a[5],k=a[8];return l[0]=c*R+d*N+h*U,l[3]=c*x+d*D+h*I,l[6]=c*S+d*T+h*k,l[1]=p*R+v*N+_*U,l[4]=p*x+v*D+_*I,l[7]=p*S+v*T+_*k,l[2]=g*R+y*N+M*U,l[5]=g*x+y*D+M*I,l[8]=g*S+y*T+M*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],c=e[4],d=e[5],h=e[6],p=e[7],v=e[8];return t*c*v-t*d*p-s*l*v+s*d*h+a*l*p-a*c*h}invert(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],c=e[4],d=e[5],h=e[6],p=e[7],v=e[8],_=v*c-d*p,g=d*h-v*l,y=p*l-c*h,M=t*_+s*g+a*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/M;return e[0]=_*R,e[1]=(a*p-v*s)*R,e[2]=(d*s-a*c)*R,e[3]=g*R,e[4]=(v*t-a*h)*R,e[5]=(a*l-d*t)*R,e[6]=y*R,e[7]=(s*h-p*t)*R,e[8]=(c*t-s*l)*R,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,a,l,c,d){const h=Math.cos(l),p=Math.sin(l);return this.set(s*h,s*p,-s*(h*c+p*d)+c+e,-a*p,a*h,-a*(-p*c+h*d)+d+t,0,0,1),this}scale(e,t){return Da("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ad.makeScale(e,t)),this}rotate(e){return Da("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ad.makeRotation(-e)),this}translate(e,t){return Da("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ad.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let a=0;a<9;a++)if(t[a]!==s[a])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ih.prototype.isMatrix3=!0;let Tt=Ih;const Ad=new Tt,_0=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),y0=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sy(){const i={enabled:!0,workingColorSpace:Lc,spaces:{},convert:function(a,l,c){return this.enabled===!1||l===c||!l||!c||(this.spaces[l].transfer===ln&&(a.r=Or(a.r),a.g=Or(a.g),a.b=Or(a.b)),this.spaces[l].primaries!==this.spaces[c].primaries&&(a.applyMatrix3(this.spaces[l].toXYZ),a.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===ln&&(a.r=Ia(a.r),a.g=Ia(a.g),a.b=Ia(a.b))),a},workingToColorSpace:function(a,l){return this.convert(a,this.workingColorSpace,l)},colorSpaceToWorking:function(a,l){return this.convert(a,l,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===fs?Dc:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,l=this.workingColorSpace){return a.fromArray(this.spaces[l].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,l,c){return a.copy(this.spaces[l].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,l){return Da("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(a,l)},toWorkingColorSpace:function(a,l){return Da("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(a,l)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return i.define({[Lc]:{primaries:e,whitePoint:s,transfer:Dc,toXYZ:_0,fromXYZ:y0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bi},outputColorSpaceConfig:{drawingBufferColorSpace:Bi}},[Bi]:{primaries:e,whitePoint:s,transfer:ln,toXYZ:_0,fromXYZ:y0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bi}}}),i}const Ht=sy();function Or(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ia(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let va;class ay{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{va===void 0&&(va=Ic("canvas")),va.width=e.width,va.height=e.height;const a=va.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),s=va}return s.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ic("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const a=s.getImageData(0,0,e.width,e.height),l=a.data;for(let c=0;c<l.length;c++)l[c]=Or(l[c]/255)*255;return s.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(Or(t[s]/255)*255):t[s]=Or(t[s]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let oy=0;class Sh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let c=0,d=a.length;c<d;c++)a[c].isDataTexture?l.push(Cd(a[c].image)):l.push(Cd(a[c]))}else l=Cd(a);s.url=l}return t||(e.images[this.uuid]=s),s}}function Cd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ay.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xt("Texture: Unable to serialize Texture."),{})}let ly=0;const Pd=new V;class pi extends xs{constructor(e=pi.DEFAULT_IMAGE,t=pi.DEFAULT_MAPPING,s=Ur,a=Ur,l=ri,c=Vs,d=sr,h=Ni,p=pi.DEFAULT_ANISOTROPY,v=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=Ys(),this.name="",this.source=new Sh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=a,this.magFilter=l,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=h,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Pd).x}get height(){return this.source.getSize(Pd).y}get depth(){return this.source.getSize(Pd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const s=e[t];if(s===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&s&&a.isVector2&&s.isVector2||a&&s&&a.isVector3&&s.isVector3||a&&s&&a.isMatrix3&&s.isMatrix3?a.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sf:e.x=e.x-Math.floor(e.x);break;case Ur:e.x=e.x<0?0:1;break;case Mf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sf:e.y=e.y-Math.floor(e.y);break;case Ur:e.y=e.y<0?0:1;break;case Mf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=Bg;pi.DEFAULT_ANISOTROPY=1;const Uh=class Uh{constructor(e=0,t=0,s=0,a=1){this.x=e,this.y=t,this.z=s,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,a){return this.x=e,this.y=t,this.z=s,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,a=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*s+c[8]*a+c[12]*l,this.y=c[1]*t+c[5]*s+c[9]*a+c[13]*l,this.z=c[2]*t+c[6]*s+c[10]*a+c[14]*l,this.w=c[3]*t+c[7]*s+c[11]*a+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,a,l;const h=e.elements,p=h[0],v=h[4],_=h[8],g=h[1],y=h[5],M=h[9],R=h[2],x=h[6],S=h[10];if(Math.abs(v-g)<.01&&Math.abs(_-R)<.01&&Math.abs(M-x)<.01){if(Math.abs(v+g)<.1&&Math.abs(_+R)<.1&&Math.abs(M+x)<.1&&Math.abs(p+y+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(p+1)/2,T=(y+1)/2,U=(S+1)/2,I=(v+g)/4,k=(_+R)/4,b=(M+x)/4;return D>T&&D>U?D<.01?(s=0,a=.707106781,l=.707106781):(s=Math.sqrt(D),a=I/s,l=k/s):T>U?T<.01?(s=.707106781,a=0,l=.707106781):(a=Math.sqrt(T),s=I/a,l=b/a):U<.01?(s=.707106781,a=.707106781,l=0):(l=Math.sqrt(U),s=k/l,a=b/l),this.set(s,a,l,t),this}let N=Math.sqrt((x-M)*(x-M)+(_-R)*(_-R)+(g-v)*(g-v));return Math.abs(N)<.001&&(N=1),this.x=(x-M)/N,this.y=(_-R)/N,this.z=(g-v)/N,this.w=Math.acos((p+y+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Dt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uh.prototype.isVector4=!0;let wn=Uh;class cy extends xs{constructor(e=1,t=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=s.depth,this.scissor=new wn(0,0,e,t),this.scissorTest=!1,this.viewport=new wn(0,0,e,t),this.textures=[];const a={width:e,height:t,depth:s.depth},l=new pi(a),c=s.count;for(let d=0;d<c;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=s,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,s=e.textures.length;t<s;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Sh(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vr extends cy{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class qg extends pi{constructor(e=null,t=1,s=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:a},this.magFilter=$n,this.minFilter=$n,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class uy extends pi{constructor(e=null,t=1,s=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:a},this.magFilter=$n,this.minFilter=$n,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const kc=class kc{constructor(e,t,s,a,l,c,d,h,p,v,_,g,y,M,R,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,a,l,c,d,h,p,v,_,g,y,M,R,x)}set(e,t,s,a,l,c,d,h,p,v,_,g,y,M,R,x){const S=this.elements;return S[0]=e,S[4]=t,S[8]=s,S[12]=a,S[1]=l,S[5]=c,S[9]=d,S[13]=h,S[2]=p,S[6]=v,S[10]=_,S[14]=g,S[3]=y,S[7]=M,S[11]=R,S[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kc().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,s=e.elements,a=1/xa.setFromMatrixColumn(e,0).length(),l=1/xa.setFromMatrixColumn(e,1).length(),c=1/xa.setFromMatrixColumn(e,2).length();return t[0]=s[0]*a,t[1]=s[1]*a,t[2]=s[2]*a,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*c,t[9]=s[9]*c,t[10]=s[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,a=e.y,l=e.z,c=Math.cos(s),d=Math.sin(s),h=Math.cos(a),p=Math.sin(a),v=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const g=c*v,y=c*_,M=d*v,R=d*_;t[0]=h*v,t[4]=-h*_,t[8]=p,t[1]=y+M*p,t[5]=g-R*p,t[9]=-d*h,t[2]=R-g*p,t[6]=M+y*p,t[10]=c*h}else if(e.order==="YXZ"){const g=h*v,y=h*_,M=p*v,R=p*_;t[0]=g+R*d,t[4]=M*d-y,t[8]=c*p,t[1]=c*_,t[5]=c*v,t[9]=-d,t[2]=y*d-M,t[6]=R+g*d,t[10]=c*h}else if(e.order==="ZXY"){const g=h*v,y=h*_,M=p*v,R=p*_;t[0]=g-R*d,t[4]=-c*_,t[8]=M+y*d,t[1]=y+M*d,t[5]=c*v,t[9]=R-g*d,t[2]=-c*p,t[6]=d,t[10]=c*h}else if(e.order==="ZYX"){const g=c*v,y=c*_,M=d*v,R=d*_;t[0]=h*v,t[4]=M*p-y,t[8]=g*p+R,t[1]=h*_,t[5]=R*p+g,t[9]=y*p-M,t[2]=-p,t[6]=d*h,t[10]=c*h}else if(e.order==="YZX"){const g=c*h,y=c*p,M=d*h,R=d*p;t[0]=h*v,t[4]=R-g*_,t[8]=M*_+y,t[1]=_,t[5]=c*v,t[9]=-d*v,t[2]=-p*v,t[6]=y*_+M,t[10]=g-R*_}else if(e.order==="XZY"){const g=c*h,y=c*p,M=d*h,R=d*p;t[0]=h*v,t[4]=-_,t[8]=p*v,t[1]=g*_+R,t[5]=c*v,t[9]=y*_-M,t[2]=M*_-y,t[6]=d*v,t[10]=R*_+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dy,e,fy)}lookAt(e,t,s){const a=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),is.crossVectors(s,Ci),is.lengthSq()===0&&(Math.abs(s.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),is.crossVectors(s,Ci)),is.normalize(),jl.crossVectors(Ci,is),a[0]=is.x,a[4]=jl.x,a[8]=Ci.x,a[1]=is.y,a[5]=jl.y,a[9]=Ci.y,a[2]=is.z,a[6]=jl.z,a[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,a=t.elements,l=this.elements,c=s[0],d=s[4],h=s[8],p=s[12],v=s[1],_=s[5],g=s[9],y=s[13],M=s[2],R=s[6],x=s[10],S=s[14],N=s[3],D=s[7],T=s[11],U=s[15],I=a[0],k=a[4],b=a[8],L=a[12],H=a[1],G=a[5],Y=a[9],de=a[13],xe=a[2],ne=a[6],ge=a[10],ie=a[14],K=a[3],me=a[7],ce=a[11],z=a[15];return l[0]=c*I+d*H+h*xe+p*K,l[4]=c*k+d*G+h*ne+p*me,l[8]=c*b+d*Y+h*ge+p*ce,l[12]=c*L+d*de+h*ie+p*z,l[1]=v*I+_*H+g*xe+y*K,l[5]=v*k+_*G+g*ne+y*me,l[9]=v*b+_*Y+g*ge+y*ce,l[13]=v*L+_*de+g*ie+y*z,l[2]=M*I+R*H+x*xe+S*K,l[6]=M*k+R*G+x*ne+S*me,l[10]=M*b+R*Y+x*ge+S*ce,l[14]=M*L+R*de+x*ie+S*z,l[3]=N*I+D*H+T*xe+U*K,l[7]=N*k+D*G+T*ne+U*me,l[11]=N*b+D*Y+T*ge+U*ce,l[15]=N*L+D*de+T*ie+U*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],a=e[8],l=e[12],c=e[1],d=e[5],h=e[9],p=e[13],v=e[2],_=e[6],g=e[10],y=e[14],M=e[3],R=e[7],x=e[11],S=e[15],N=h*y-p*g,D=d*y-p*_,T=d*g-h*_,U=c*y-p*v,I=c*g-h*v,k=c*_-d*v;return t*(R*N-x*D+S*T)-s*(M*N-x*U+S*I)+a*(M*D-R*U+S*k)-l*(M*T-R*I+x*k)}determinantAffine(){const e=this.elements,t=e[0],s=e[4],a=e[8],l=e[1],c=e[5],d=e[9],h=e[2],p=e[6],v=e[10];return t*(c*v-d*p)-s*(l*v-d*h)+a*(l*p-c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],c=e[4],d=e[5],h=e[6],p=e[7],v=e[8],_=e[9],g=e[10],y=e[11],M=e[12],R=e[13],x=e[14],S=e[15],N=t*d-s*c,D=t*h-a*c,T=t*p-l*c,U=s*h-a*d,I=s*p-l*d,k=a*p-l*h,b=v*R-_*M,L=v*x-g*M,H=v*S-y*M,G=_*x-g*R,Y=_*S-y*R,de=g*S-y*x,xe=N*de-D*Y+T*G+U*H-I*L+k*b;if(xe===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ne=1/xe;return e[0]=(d*de-h*Y+p*G)*ne,e[1]=(a*Y-s*de-l*G)*ne,e[2]=(R*k-x*I+S*U)*ne,e[3]=(g*I-_*k-y*U)*ne,e[4]=(h*H-c*de-p*L)*ne,e[5]=(t*de-a*H+l*L)*ne,e[6]=(x*T-M*k-S*D)*ne,e[7]=(v*k-g*T+y*D)*ne,e[8]=(c*Y-d*H+p*b)*ne,e[9]=(s*H-t*Y-l*b)*ne,e[10]=(M*I-R*T+S*N)*ne,e[11]=(_*T-v*I-y*N)*ne,e[12]=(d*L-c*G-h*b)*ne,e[13]=(t*G-s*L+a*b)*ne,e[14]=(R*D-M*U-x*N)*ne,e[15]=(v*U-_*D+g*N)*ne,this}scale(e){const t=this.elements,s=e.x,a=e.y,l=e.z;return t[0]*=s,t[4]*=a,t[8]*=l,t[1]*=s,t[5]*=a,t[9]*=l,t[2]*=s,t[6]*=a,t[10]*=l,t[3]*=s,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,a))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),a=Math.sin(t),l=1-s,c=e.x,d=e.y,h=e.z,p=l*c,v=l*d;return this.set(p*c+s,p*d-a*h,p*h+a*d,0,p*d+a*h,v*d+s,v*h-a*c,0,p*h-a*d,v*h+a*c,l*h*h+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,a,l,c){return this.set(1,s,l,0,e,1,c,0,t,a,1,0,0,0,0,1),this}compose(e,t,s){const a=this.elements,l=t._x,c=t._y,d=t._z,h=t._w,p=l+l,v=c+c,_=d+d,g=l*p,y=l*v,M=l*_,R=c*v,x=c*_,S=d*_,N=h*p,D=h*v,T=h*_,U=s.x,I=s.y,k=s.z;return a[0]=(1-(R+S))*U,a[1]=(y+T)*U,a[2]=(M-D)*U,a[3]=0,a[4]=(y-T)*I,a[5]=(1-(g+S))*I,a[6]=(x+N)*I,a[7]=0,a[8]=(M+D)*k,a[9]=(x-N)*k,a[10]=(1-(g+R))*k,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,s){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const l=this.determinantAffine();if(l===0)return s.set(1,1,1),t.identity(),this;let c=xa.set(a[0],a[1],a[2]).length();const d=xa.set(a[4],a[5],a[6]).length(),h=xa.set(a[8],a[9],a[10]).length();l<0&&(c=-c),Ji.copy(this);const p=1/c,v=1/d,_=1/h;return Ji.elements[0]*=p,Ji.elements[1]*=p,Ji.elements[2]*=p,Ji.elements[4]*=v,Ji.elements[5]*=v,Ji.elements[6]*=v,Ji.elements[8]*=_,Ji.elements[9]*=_,Ji.elements[10]*=_,t.setFromRotationMatrix(Ji),s.x=c,s.y=d,s.z=h,this}makePerspective(e,t,s,a,l,c,d=mr,h=!1){const p=this.elements,v=2*l/(t-e),_=2*l/(s-a),g=(t+e)/(t-e),y=(s+a)/(s-a);let M,R;if(h)M=l/(c-l),R=c*l/(c-l);else if(d===mr)M=-(c+l)/(c-l),R=-2*c*l/(c-l);else if(d===Oo)M=-c/(c-l),R=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=_,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=R,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,s,a,l,c,d=mr,h=!1){const p=this.elements,v=2/(t-e),_=2/(s-a),g=-(t+e)/(t-e),y=-(s+a)/(s-a);let M,R;if(h)M=1/(c-l),R=c/(c-l);else if(d===mr)M=-2/(c-l),R=-(c+l)/(c-l);else if(d===Oo)M=-1/(c-l),R=-l/(c-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=g,p[1]=0,p[5]=_,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=M,p[14]=R,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let a=0;a<16;a++)if(t[a]!==s[a])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}};kc.prototype.isMatrix4=!0;let mn=kc;const xa=new V,Ji=new mn,dy=new V(0,0,0),fy=new V(1,1,1),is=new V,jl=new V,Ci=new V,S0=new mn,M0=new vs;class Vr{constructor(e=0,t=0,s=0,a=Vr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,a=this._order){return this._x=e,this._y=t,this._z=s,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const a=e.elements,l=a[0],c=a[4],d=a[8],h=a[1],p=a[5],v=a[9],_=a[2],g=a[6],y=a[10];switch(t){case"XYZ":this._y=Math.asin(Dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,y),this._z=Math.atan2(-c,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Dt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,y),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-c,p));break;case"YZX":this._z=Math.asin(Dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-v,y),this._y=0);break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return S0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(S0,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return M0.setFromEuler(this),this.setFromQuaternion(M0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vr.DEFAULT_ORDER="XYZ";class Mh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hy=0;const w0=new V,_a=new vs,Pr=new mn,Yl=new V,_o=new V,py=new V,my=new vs,E0=new V(1,0,0),b0=new V(0,1,0),T0=new V(0,0,1),A0={type:"added"},gy={type:"removed"},ya={type:"childadded",child:null},Rd={type:"childremoved",child:null};class kn extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kn.DEFAULT_UP.clone();const e=new V,t=new Vr,s=new vs,a=new V(1,1,1);function l(){s.setFromEuler(t,!1)}function c(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new mn},normalMatrix:{value:new Tt}}),this.matrix=new mn,this.matrixWorld=new mn,this.matrixAutoUpdate=kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _a.setFromAxisAngle(e,t),this.quaternion.multiply(_a),this}rotateOnWorldAxis(e,t){return _a.setFromAxisAngle(e,t),this.quaternion.premultiply(_a),this}rotateX(e){return this.rotateOnAxis(E0,e)}rotateY(e){return this.rotateOnAxis(b0,e)}rotateZ(e){return this.rotateOnAxis(T0,e)}translateOnAxis(e,t){return w0.copy(e).applyQuaternion(this.quaternion),this.position.add(w0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(E0,e)}translateY(e){return this.translateOnAxis(b0,e)}translateZ(e){return this.translateOnAxis(T0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pr.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Yl.copy(e):Yl.set(e,t,s);const a=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pr.lookAt(_o,Yl,this.up):Pr.lookAt(Yl,_o,this.up),this.quaternion.setFromRotationMatrix(Pr),a&&(Pr.extractRotation(a.matrixWorld),_a.setFromRotationMatrix(Pr),this.quaternion.premultiply(_a.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(jt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(A0),ya.child=e,this.dispatchEvent(ya),ya.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gy),Rd.child=e,this.dispatchEvent(Rd),Rd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(A0),ya.child=e,this.dispatchEvent(ya),ya.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,a=this.children.length;s<a;s++){const c=this.children[s].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,py),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,my,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,s=e.y,a=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*s-l[8]*a,l[13]+=s-l[1]*t-l[5]*s-l[9]*a,l[14]+=a-l[2]*t-l[6]*s-l[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t,s=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),t===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0,s)}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),this.static!==!1&&(a.static=this.static),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(d=>({...d})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let p=0,v=h.length;p<v;p++){const _=h[p];l(e.shapes,_)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,p=this.material.length;h<p;h++)d.push(l(e.materials,this.material[h]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];a.animations.push(l(e.animations,h))}}if(t){const d=c(e.geometries),h=c(e.materials),p=c(e.textures),v=c(e.images),_=c(e.shapes),g=c(e.skeletons),y=c(e.animations),M=c(e.nodes);d.length>0&&(s.geometries=d),h.length>0&&(s.materials=h),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),_.length>0&&(s.shapes=_),g.length>0&&(s.skeletons=g),y.length>0&&(s.animations=y),M.length>0&&(s.nodes=M)}return s.object=a,s;function c(d){const h=[];for(const p in d){const v=d[p];delete v.metadata,h.push(v)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const a=e.children[s];this.add(a.clone())}return this}}kn.DEFAULT_UP=new V(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Cn extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vy={type:"move"};class Nd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let a=null,l=null,c=null;const d=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){c=!0;for(const R of e.hand.values()){const x=t.getJointPose(R,s),S=this._getHandJoint(p,R);x!==null&&(S.matrix.fromArray(x.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=x.radius),S.visible=x!==null}const v=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],g=v.position.distanceTo(_.position),y=.02,M=.005;p.inputState.pinching&&g>y+M?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&g<=y-M&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(a=t.getPose(e.targetRaySpace,s),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(vy)))}return d!==null&&(d.visible=a!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new Cn;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const Zg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},$l={h:0,s:0,l:0};function Ld(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Mt{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.colorSpaceToWorking(this,t),this}setRGB(e,t,s,a=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=s,Ht.colorSpaceToWorking(this,a),this}setHSL(e,t,s,a=Ht.workingColorSpace){if(e=yh(e,1),t=Dt(t,0,1),s=Dt(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,c=2*s-l;this.r=Ld(c,l,e+1/3),this.g=Ld(c,l,e),this.b=Ld(c,l,e-1/3)}return Ht.colorSpaceToWorking(this,a),this}setStyle(e,t=Bi){function s(l){l!==void 0&&parseFloat(l)<1&&xt("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=a[1],d=a[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bi){const s=Zg[e.toLowerCase()];return s!==void 0?this.setHex(s,t):xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}copyLinearToSRGB(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bi){return Ht.workingToColorSpace(ni.copy(this),e),Math.round(Dt(ni.r*255,0,255))*65536+Math.round(Dt(ni.g*255,0,255))*256+Math.round(Dt(ni.b*255,0,255))}getHexString(e=Bi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.workingToColorSpace(ni.copy(this),t);const s=ni.r,a=ni.g,l=ni.b,c=Math.max(s,a,l),d=Math.min(s,a,l);let h,p;const v=(d+c)/2;if(d===c)h=0,p=0;else{const _=c-d;switch(p=v<=.5?_/(c+d):_/(2-c-d),c){case s:h=(a-l)/_+(a<l?6:0);break;case a:h=(l-s)/_+2;break;case l:h=(s-a)/_+4;break}h/=6}return e.h=h,e.s=p,e.l=v,e}getRGB(e,t=Ht.workingColorSpace){return Ht.workingToColorSpace(ni.copy(this),t),e.r=ni.r,e.g=ni.g,e.b=ni.b,e}getStyle(e=Bi){Ht.workingToColorSpace(ni.copy(this),e);const t=ni.r,s=ni.g,a=ni.b;return e!==Bi?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(a*255)})`}offsetHSL(e,t,s){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL($l);const s=Ro(rs.h,$l.h,t),a=Ro(rs.s,$l.s,t),l=Ro(rs.l,$l.l,t);return this.setHSL(s,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*a,this.g=l[1]*t+l[4]*s+l[7]*a,this.b=l[2]*t+l[5]*s+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ni=new Mt;Mt.NAMES=Zg;class wh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(e),this.density=t}clone(){return new wh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class xy extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vr,this.environmentIntensity=1,this.environmentRotation=new Vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Qi=new V,Rr=new V,Dd=new V,Nr=new V,Sa=new V,Ma=new V,C0=new V,Id=new V,Ud=new V,Fd=new V,Od=new wn,kd=new wn,zd=new wn;class rr{constructor(e=new V,t=new V,s=new V){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,a){a.subVectors(s,t),Qi.subVectors(e,t),a.cross(Qi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,s,a,l){Qi.subVectors(a,t),Rr.subVectors(s,t),Dd.subVectors(e,t);const c=Qi.dot(Qi),d=Qi.dot(Rr),h=Qi.dot(Dd),p=Rr.dot(Rr),v=Rr.dot(Dd),_=c*p-d*d;if(_===0)return l.set(0,0,0),null;const g=1/_,y=(p*h-d*v)*g,M=(c*v-d*h)*g;return l.set(1-y-M,M,y)}static containsPoint(e,t,s,a){return this.getBarycoord(e,t,s,a,Nr)===null?!1:Nr.x>=0&&Nr.y>=0&&Nr.x+Nr.y<=1}static getInterpolation(e,t,s,a,l,c,d,h){return this.getBarycoord(e,t,s,a,Nr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Nr.x),h.addScaledVector(c,Nr.y),h.addScaledVector(d,Nr.z),h)}static getInterpolatedAttribute(e,t,s,a,l,c){return Od.setScalar(0),kd.setScalar(0),zd.setScalar(0),Od.fromBufferAttribute(e,t),kd.fromBufferAttribute(e,s),zd.fromBufferAttribute(e,a),c.setScalar(0),c.addScaledVector(Od,l.x),c.addScaledVector(kd,l.y),c.addScaledVector(zd,l.z),c}static isFrontFacing(e,t,s,a){return Qi.subVectors(s,t),Rr.subVectors(e,t),Qi.cross(Rr).dot(a)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,a){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,s,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),Rr.subVectors(this.a,this.b),Qi.cross(Rr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return rr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return rr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,a,l){return rr.getInterpolation(e,this.a,this.b,this.c,t,s,a,l)}containsPoint(e){return rr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return rr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,a=this.b,l=this.c;let c,d;Sa.subVectors(a,s),Ma.subVectors(l,s),Id.subVectors(e,s);const h=Sa.dot(Id),p=Ma.dot(Id);if(h<=0&&p<=0)return t.copy(s);Ud.subVectors(e,a);const v=Sa.dot(Ud),_=Ma.dot(Ud);if(v>=0&&_<=v)return t.copy(a);const g=h*_-v*p;if(g<=0&&h>=0&&v<=0)return c=h/(h-v),t.copy(s).addScaledVector(Sa,c);Fd.subVectors(e,l);const y=Sa.dot(Fd),M=Ma.dot(Fd);if(M>=0&&y<=M)return t.copy(l);const R=y*p-h*M;if(R<=0&&p>=0&&M<=0)return d=p/(p-M),t.copy(s).addScaledVector(Ma,d);const x=v*M-y*_;if(x<=0&&_-v>=0&&y-M>=0)return C0.subVectors(l,a),d=(_-v)/(_-v+(y-M)),t.copy(a).addScaledVector(C0,d);const S=1/(x+R+g);return c=R*S,d=g*S,t.copy(s).addScaledVector(Sa,c).addScaledVector(Ma,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ho{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,d=l.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,er):er.fromBufferAttribute(l,c),er.applyMatrix4(e.matrixWorld),this.expandByPoint(er);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ql.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ql.copy(s.boundingBox)),ql.applyMatrix4(e.matrixWorld),this.union(ql)}const a=e.children;for(let l=0,c=a.length;l<c;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,er),er.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yo),Zl.subVectors(this.max,yo),wa.subVectors(e.a,yo),Ea.subVectors(e.b,yo),ba.subVectors(e.c,yo),ss.subVectors(Ea,wa),as.subVectors(ba,Ea),Ds.subVectors(wa,ba);let t=[0,-ss.z,ss.y,0,-as.z,as.y,0,-Ds.z,Ds.y,ss.z,0,-ss.x,as.z,0,-as.x,Ds.z,0,-Ds.x,-ss.y,ss.x,0,-as.y,as.x,0,-Ds.y,Ds.x,0];return!Bd(t,wa,Ea,ba,Zl)||(t=[1,0,0,0,1,0,0,0,1],!Bd(t,wa,Ea,ba,Zl))?!1:(Kl.crossVectors(ss,as),t=[Kl.x,Kl.y,Kl.z],Bd(t,wa,Ea,ba,Zl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Lr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Lr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Lr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Lr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Lr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Lr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Lr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Lr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Lr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Lr=[new V,new V,new V,new V,new V,new V,new V,new V],er=new V,ql=new Ho,wa=new V,Ea=new V,ba=new V,ss=new V,as=new V,Ds=new V,yo=new V,Zl=new V,Kl=new V,Is=new V;function Bd(i,e,t,s,a){for(let l=0,c=i.length-3;l<=c;l+=3){Is.fromArray(i,l);const d=a.x*Math.abs(Is.x)+a.y*Math.abs(Is.y)+a.z*Math.abs(Is.z),h=e.dot(Is),p=t.dot(Is),v=s.dot(Is);if(Math.max(-Math.max(h,p,v),Math.min(h,p,v))>d)return!1}return!0}const Dn=new V,Jl=new He;let _y=0;class hi extends xs{constructor(e,t,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_y++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=h0,this.updateRanges=[],this.gpuType=pr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[s+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Jl.fromBufferAttribute(this,t),Jl.applyMatrix3(e),this.setXY(t,Jl.x,Jl.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix3(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=Ra(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=ui(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ra(t,this.array)),t}setX(e,t){return this.normalized&&(t=ui(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ra(t,this.array)),t}setY(e,t){return this.normalized&&(t=ui(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ra(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ui(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ra(t,this.array)),t}setW(e,t){return this.normalized&&(t=ui(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=ui(t,this.array),s=ui(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,a){return e*=this.itemSize,this.normalized&&(t=ui(t,this.array),s=ui(s,this.array),a=ui(a,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=a,this}setXYZW(e,t,s,a,l){return e*=this.itemSize,this.normalized&&(t=ui(t,this.array),s=ui(s,this.array),a=ui(a,this.array),l=ui(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==h0&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Kg extends hi{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class Jg extends hi{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class sn extends hi{constructor(e,t,s){super(new Float32Array(e),t,s)}}const yy=new Ho,So=new V,Vd=new V;class Go{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):yy.setFromPoints(e).getCenter(s);let a=0;for(let l=0,c=e.length;l<c;l++)a=Math.max(a,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);const t=So.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),a=(s-this.radius)*.5;this.center.addScaledVector(So,a/s),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(Vd)),this.expandByPoint(So.copy(e.center).sub(Vd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Sy=0;const ki=new mn,Hd=new kn,Ta=new V,Pi=new Ho,Mo=new Ho,Wn=new V;class Pn extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(z_(e)?Jg:Kg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new Tt().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ki.makeRotationFromQuaternion(e),this.applyMatrix4(ki),this}rotateX(e){return ki.makeRotationX(e),this.applyMatrix4(ki),this}rotateY(e){return ki.makeRotationY(e),this.applyMatrix4(ki),this}rotateZ(e){return ki.makeRotationZ(e),this.applyMatrix4(ki),this}translate(e,t,s){return ki.makeTranslation(e,t,s),this.applyMatrix4(ki),this}scale(e,t,s){return ki.makeScale(e,t,s),this.applyMatrix4(ki),this}lookAt(e){return Hd.lookAt(e),Hd.updateMatrix(),this.applyMatrix4(Hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ta).negate(),this.translate(Ta.x,Ta.y,Ta.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];s.push(c.x,c.y,c.z||0)}this.setAttribute("position",new sn(s,3))}else{const s=Math.min(e.length,t.count);for(let a=0;a<s;a++){const l=e[a];t.setXYZ(a,l.x,l.y,l.z||0)}e.length>t.count&&xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ho);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const l=t[s];Pi.setFromBufferAttribute(l),this.morphTargetsRelative?(Wn.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(Wn),Wn.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Wn)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Go);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const s=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const d=t[l];Mo.setFromBufferAttribute(d),this.morphTargetsRelative?(Wn.addVectors(Pi.min,Mo.min),Pi.expandByPoint(Wn),Wn.addVectors(Pi.max,Mo.max),Pi.expandByPoint(Wn)):(Pi.expandByPoint(Mo.min),Pi.expandByPoint(Mo.max))}Pi.getCenter(s);let a=0;for(let l=0,c=e.count;l<c;l++)Wn.fromBufferAttribute(e,l),a=Math.max(a,s.distanceToSquared(Wn));if(t)for(let l=0,c=t.length;l<c;l++){const d=t[l],h=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)Wn.fromBufferAttribute(d,p),h&&(Ta.fromBufferAttribute(e,p),Wn.add(Ta)),a=Math.max(a,s.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,a=t.normal,l=t.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==s.count)&&(c=new hi(new Float32Array(4*s.count),4),this.setAttribute("tangent",c));const d=[],h=[];for(let b=0;b<s.count;b++)d[b]=new V,h[b]=new V;const p=new V,v=new V,_=new V,g=new He,y=new He,M=new He,R=new V,x=new V;function S(b,L,H){p.fromBufferAttribute(s,b),v.fromBufferAttribute(s,L),_.fromBufferAttribute(s,H),g.fromBufferAttribute(l,b),y.fromBufferAttribute(l,L),M.fromBufferAttribute(l,H),v.sub(p),_.sub(p),y.sub(g),M.sub(g);const G=1/(y.x*M.y-M.x*y.y);isFinite(G)&&(R.copy(v).multiplyScalar(M.y).addScaledVector(_,-y.y).multiplyScalar(G),x.copy(_).multiplyScalar(y.x).addScaledVector(v,-M.x).multiplyScalar(G),d[b].add(R),d[L].add(R),d[H].add(R),h[b].add(x),h[L].add(x),h[H].add(x))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let b=0,L=N.length;b<L;++b){const H=N[b],G=H.start,Y=H.count;for(let de=G,xe=G+Y;de<xe;de+=3)S(e.getX(de+0),e.getX(de+1),e.getX(de+2))}const D=new V,T=new V,U=new V,I=new V;function k(b){U.fromBufferAttribute(a,b),I.copy(U);const L=d[b];D.copy(L),D.sub(U.multiplyScalar(U.dot(L))).normalize(),T.crossVectors(I,L);const G=T.dot(h[b])<0?-1:1;c.setXYZW(b,D.x,D.y,D.z,G)}for(let b=0,L=N.length;b<L;++b){const H=N[b],G=H.start,Y=H.count;for(let de=G,xe=G+Y;de<xe;de+=3)k(e.getX(de+0)),k(e.getX(de+1)),k(e.getX(de+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==t.count)s=new hi(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let g=0,y=s.count;g<y;g++)s.setXYZ(g,0,0,0);const a=new V,l=new V,c=new V,d=new V,h=new V,p=new V,v=new V,_=new V;if(e)for(let g=0,y=e.count;g<y;g+=3){const M=e.getX(g+0),R=e.getX(g+1),x=e.getX(g+2);a.fromBufferAttribute(t,M),l.fromBufferAttribute(t,R),c.fromBufferAttribute(t,x),v.subVectors(c,l),_.subVectors(a,l),v.cross(_),d.fromBufferAttribute(s,M),h.fromBufferAttribute(s,R),p.fromBufferAttribute(s,x),d.add(v),h.add(v),p.add(v),s.setXYZ(M,d.x,d.y,d.z),s.setXYZ(R,h.x,h.y,h.z),s.setXYZ(x,p.x,p.y,p.z)}else for(let g=0,y=t.count;g<y;g+=3)a.fromBufferAttribute(t,g+0),l.fromBufferAttribute(t,g+1),c.fromBufferAttribute(t,g+2),v.subVectors(c,l),_.subVectors(a,l),v.cross(_),s.setXYZ(g+0,v.x,v.y,v.z),s.setXYZ(g+1,v.x,v.y,v.z),s.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)Wn.fromBufferAttribute(e,t),Wn.normalize(),e.setXYZ(t,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function e(d,h){const p=d.array,v=d.itemSize,_=d.normalized,g=new p.constructor(h.length*v);let y=0,M=0;for(let R=0,x=h.length;R<x;R++){d.isInterleavedBufferAttribute?y=h[R]*d.data.stride+d.offset:y=h[R]*v;for(let S=0;S<v;S++)g[M++]=p[y++]}return new hi(g,v,_)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pn,s=this.index.array,a=this.attributes;for(const d in a){const h=a[d],p=e(h,s);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const h=[],p=l[d];for(let v=0,_=p.length;v<_;v++){const g=p[v],y=e(g,s);h.push(y)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,h=c.length;d<h;d++){const p=c[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const h in s){const p=s[h];e.data.attributes[h]=p.toJSON(e.data)}const a={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],v=[];for(let _=0,g=p.length;_<g;_++){const y=p[_];v.push(y.toJSON(e.data))}v.length>0&&(a[h]=v,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const a=e.attributes;for(const p in a){const v=a[p];this.setAttribute(p,v.clone(t))}const l=e.morphAttributes;for(const p in l){const v=[],_=l[p];for(let g=0,y=_.length;g<y;g++)v.push(_[g].clone(t));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let p=0,v=c.length;p<v;p++){const _=c[p];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let My=0;class _s extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=La,this.side=kr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ff,this.blendDst=hf,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(s):a&&a.isVector2&&s&&s.isVector2||a&&a.isEuler&&s&&s.isEuler||a&&a.isVector3&&s&&s.isVector3?a.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==La&&(s.blending=this.blending),this.side!==kr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==ff&&(s.blendSrc=this.blendSrc),this.blendDst!==hf&&(s.blendDst=this.blendDst),this.blendEquation!==Os&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Fa&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==f0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ga&&(s.stencilFail=this.stencilFail),this.stencilZFail!==ga&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==ga&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.allowOverride===!1&&(s.allowOverride=!1),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function a(l){const c=[];for(const d in l){const h=l[d];delete h.metadata,c.push(h)}return c}if(t){const l=a(e.textures),c=a(e.images);l.length>0&&(s.textures=l),c.length>0&&(s.images=c)}return s}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new He().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const a=t.length;s=new Array(a);for(let l=0;l!==a;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Dr=new V,Gd=new V,Ql=new V,os=new V,Wd=new V,ec=new V,Xd=new V;class Wo{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dr.copy(this.origin).addScaledVector(this.direction,t),Dr.distanceToSquared(e))}distanceSqToSegment(e,t,s,a){Gd.copy(e).add(t).multiplyScalar(.5),Ql.copy(t).sub(e).normalize(),os.copy(this.origin).sub(Gd);const l=e.distanceTo(t)*.5,c=-this.direction.dot(Ql),d=os.dot(this.direction),h=-os.dot(Ql),p=os.lengthSq(),v=Math.abs(1-c*c);let _,g,y,M;if(v>0)if(_=c*h-d,g=c*d-h,M=l*v,_>=0)if(g>=-M)if(g<=M){const R=1/v;_*=R,g*=R,y=_*(_+c*g+2*d)+g*(c*_+g+2*h)+p}else g=l,_=Math.max(0,-(c*g+d)),y=-_*_+g*(g+2*h)+p;else g=-l,_=Math.max(0,-(c*g+d)),y=-_*_+g*(g+2*h)+p;else g<=-M?(_=Math.max(0,-(-c*l+d)),g=_>0?-l:Math.min(Math.max(-l,-h),l),y=-_*_+g*(g+2*h)+p):g<=M?(_=0,g=Math.min(Math.max(-l,-h),l),y=g*(g+2*h)+p):(_=Math.max(0,-(c*l+d)),g=_>0?l:Math.min(Math.max(-l,-h),l),y=-_*_+g*(g+2*h)+p);else g=c>0?-l:l,_=Math.max(0,-(c*g+d)),y=-_*_+g*(g+2*h)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,_),a&&a.copy(Gd).addScaledVector(Ql,g),y}intersectSphere(e,t){Dr.subVectors(e.center,this.origin);const s=Dr.dot(this.direction),a=Dr.dot(Dr)-s*s,l=e.radius*e.radius;if(a>l)return null;const c=Math.sqrt(l-a),d=s-c,h=s+c;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,a,l,c,d,h;const p=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,g=this.origin;return p>=0?(s=(e.min.x-g.x)*p,a=(e.max.x-g.x)*p):(s=(e.max.x-g.x)*p,a=(e.min.x-g.x)*p),v>=0?(l=(e.min.y-g.y)*v,c=(e.max.y-g.y)*v):(l=(e.max.y-g.y)*v,c=(e.min.y-g.y)*v),s>c||l>a||((l>s||isNaN(s))&&(s=l),(c<a||isNaN(a))&&(a=c),_>=0?(d=(e.min.z-g.z)*_,h=(e.max.z-g.z)*_):(d=(e.max.z-g.z)*_,h=(e.min.z-g.z)*_),s>h||d>a)||((d>s||s!==s)&&(s=d),(h<a||a!==a)&&(a=h),a<0)?null:this.at(s>=0?s:a,t)}intersectsBox(e){return this.intersectBox(e,Dr)!==null}intersectTriangle(e,t,s,a,l){Wd.subVectors(t,e),ec.subVectors(s,e),Xd.crossVectors(Wd,ec);let c=this.direction.dot(Xd),d;if(c>0){if(a)return null;d=1}else if(c<0)d=-1,c=-c;else return null;os.subVectors(this.origin,e);const h=d*this.direction.dot(ec.crossVectors(os,ec));if(h<0)return null;const p=d*this.direction.dot(Wd.cross(os));if(p<0||h+p>c)return null;const v=-d*os.dot(Xd);return v<0?null:this.at(v/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nr extends _s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vr,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const P0=new mn,Us=new Wo,tc=new Go,R0=new V,nc=new V,ic=new V,rc=new V,jd=new V,sc=new V,N0=new V,ac=new V;class st extends kn{constructor(e=new Pn,t=new nr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const a=t[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const s=this.geometry,a=s.attributes.position,l=s.morphAttributes.position,c=s.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){sc.set(0,0,0);for(let h=0,p=l.length;h<p;h++){const v=d[h],_=l[h];v!==0&&(jd.fromBufferAttribute(_,e),c?sc.addScaledVector(jd,v):sc.addScaledVector(jd.sub(t),v))}t.add(sc)}return t}raycast(e,t){const s=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),tc.copy(s.boundingSphere),tc.applyMatrix4(l),Us.copy(e.ray).recast(e.near),!(tc.containsPoint(Us.origin)===!1&&(Us.intersectSphere(tc,R0)===null||Us.origin.distanceToSquared(R0)>(e.far-e.near)**2))&&(P0.copy(l).invert(),Us.copy(e.ray).applyMatrix4(P0),!(s.boundingBox!==null&&Us.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,s){let a;const l=this.geometry,c=this.material,d=l.index,h=l.attributes.position,p=l.attributes.uv,v=l.attributes.uv1,_=l.attributes.normal,g=l.groups,y=l.drawRange;if(d!==null)if(Array.isArray(c))for(let M=0,R=g.length;M<R;M++){const x=g[M],S=c[x.materialIndex],N=Math.max(x.start,y.start),D=Math.min(d.count,Math.min(x.start+x.count,y.start+y.count));for(let T=N,U=D;T<U;T+=3){const I=d.getX(T),k=d.getX(T+1),b=d.getX(T+2);a=oc(this,S,e,s,p,v,_,I,k,b),a&&(a.faceIndex=Math.floor(T/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const M=Math.max(0,y.start),R=Math.min(d.count,y.start+y.count);for(let x=M,S=R;x<S;x+=3){const N=d.getX(x),D=d.getX(x+1),T=d.getX(x+2);a=oc(this,c,e,s,p,v,_,N,D,T),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}else if(h!==void 0)if(Array.isArray(c))for(let M=0,R=g.length;M<R;M++){const x=g[M],S=c[x.materialIndex],N=Math.max(x.start,y.start),D=Math.min(h.count,Math.min(x.start+x.count,y.start+y.count));for(let T=N,U=D;T<U;T+=3){const I=T,k=T+1,b=T+2;a=oc(this,S,e,s,p,v,_,I,k,b),a&&(a.faceIndex=Math.floor(T/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const M=Math.max(0,y.start),R=Math.min(h.count,y.start+y.count);for(let x=M,S=R;x<S;x+=3){const N=x,D=x+1,T=x+2;a=oc(this,c,e,s,p,v,_,N,D,T),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}}}function wy(i,e,t,s,a,l,c,d){let h;if(e.side===wi?h=s.intersectTriangle(c,l,a,!0,d):h=s.intersectTriangle(a,l,c,e.side===kr,d),h===null)return null;ac.copy(d),ac.applyMatrix4(i.matrixWorld);const p=t.ray.origin.distanceTo(ac);return p<t.near||p>t.far?null:{distance:p,point:ac.clone(),object:i}}function oc(i,e,t,s,a,l,c,d,h,p){i.getVertexPosition(d,nc),i.getVertexPosition(h,ic),i.getVertexPosition(p,rc);const v=wy(i,e,t,s,nc,ic,rc,N0);if(v){const _=new V;rr.getBarycoord(N0,nc,ic,rc,_),a&&(v.uv=rr.getInterpolatedAttribute(a,d,h,p,_,new He)),l&&(v.uv1=rr.getInterpolatedAttribute(l,d,h,p,_,new He)),c&&(v.normal=rr.getInterpolatedAttribute(c,d,h,p,_,new V),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const g={a:d,b:h,c:p,normal:new V,materialIndex:0};rr.getNormal(nc,ic,rc,g.normal),v.face=g,v.barycoord=_}return v}class Ey extends pi{constructor(e=null,t=1,s=1,a,l,c,d,h,p=$n,v=$n,_,g){super(null,c,d,h,p,v,a,l,_,g),this.isDataTexture=!0,this.image={data:e,width:t,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Yd=new V,by=new V,Ty=new Tt;class Ir{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,a){return this.normal.set(e,t,s),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const a=Yd.subVectors(s,t).cross(by.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,s=!0){const a=e.delta(Yd),l=this.normal.dot(a);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return s===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(a,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||Ty.getNormalMatrix(e),a=this.coplanarPoint(Yd).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fs=new Go,Ay=new He(.5,.5),lc=new V;class Eh{constructor(e=new Ir,t=new Ir,s=new Ir,a=new Ir,l=new Ir,c=new Ir){this.planes=[e,t,s,a,l,c]}set(e,t,s,a,l,c){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(s),d[3].copy(a),d[4].copy(l),d[5].copy(c),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=mr,s=!1){const a=this.planes,l=e.elements,c=l[0],d=l[1],h=l[2],p=l[3],v=l[4],_=l[5],g=l[6],y=l[7],M=l[8],R=l[9],x=l[10],S=l[11],N=l[12],D=l[13],T=l[14],U=l[15];if(a[0].setComponents(p-c,y-v,S-M,U-N).normalize(),a[1].setComponents(p+c,y+v,S+M,U+N).normalize(),a[2].setComponents(p+d,y+_,S+R,U+D).normalize(),a[3].setComponents(p-d,y-_,S-R,U-D).normalize(),s)a[4].setComponents(h,g,x,T).normalize(),a[5].setComponents(p-h,y-g,S-x,U-T).normalize();else if(a[4].setComponents(p-h,y-g,S-x,U-T).normalize(),t===mr)a[5].setComponents(p+h,y+g,S+x,U+T).normalize();else if(t===Oo)a[5].setComponents(h,g,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);const t=Ay.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){const t=this.planes,s=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const a=t[s];if(lc.x=a.normal.x>0?e.max.x:e.min.x,lc.y=a.normal.y>0?e.max.y:e.min.y,lc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(lc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bh extends _s{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Uc=new V,Fc=new V,L0=new mn,wo=new Wo,cc=new Go,$d=new V,D0=new V;class I0 extends kn{constructor(e=new Pn,t=new bh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[0];for(let a=1,l=t.count;a<l;a++)Uc.fromBufferAttribute(t,a-1),Fc.fromBufferAttribute(t,a),s[a]=s[a-1],s[a]+=Uc.distanceTo(Fc);e.setAttribute("lineDistance",new sn(s,1))}else xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const s=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,c=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),cc.copy(s.boundingSphere),cc.applyMatrix4(a),cc.radius+=l,e.ray.intersectsSphere(cc)===!1)return;L0.copy(a).invert(),wo.copy(e.ray).applyMatrix4(L0);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,p=this.isLineSegments?2:1,v=s.index,g=s.attributes.position;if(v!==null){const y=Math.max(0,c.start),M=Math.min(v.count,c.start+c.count);for(let R=y,x=M-1;R<x;R+=p){const S=v.getX(R),N=v.getX(R+1),D=uc(this,e,wo,h,S,N,R);D&&t.push(D)}if(this.isLineLoop){const R=v.getX(M-1),x=v.getX(y),S=uc(this,e,wo,h,R,x,M-1);S&&t.push(S)}}else{const y=Math.max(0,c.start),M=Math.min(g.count,c.start+c.count);for(let R=y,x=M-1;R<x;R+=p){const S=uc(this,e,wo,h,R,R+1,R);S&&t.push(S)}if(this.isLineLoop){const R=uc(this,e,wo,h,M-1,y,M-1);R&&t.push(R)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const a=t[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function uc(i,e,t,s,a,l,c){const d=i.geometry.attributes.position;if(Uc.fromBufferAttribute(d,a),Fc.fromBufferAttribute(d,l),t.distanceSqToSegment(Uc,Fc,$d,D0)>s)return;$d.applyMatrix4(i.matrixWorld);const p=e.ray.origin.distanceTo($d);if(!(p<e.near||p>e.far))return{distance:p,point:D0.clone().applyMatrix4(i.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:i}}class eh extends _s{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const U0=new mn,th=new Wo,dc=new Go,fc=new V;class F0 extends kn{constructor(e=new Pn,t=new eh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const s=this.geometry,a=this.matrixWorld,l=e.params.Points.threshold,c=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),dc.copy(s.boundingSphere),dc.applyMatrix4(a),dc.radius+=l,e.ray.intersectsSphere(dc)===!1)return;U0.copy(a).invert(),th.copy(e.ray).applyMatrix4(U0);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,p=s.index,_=s.attributes.position;if(p!==null){const g=Math.max(0,c.start),y=Math.min(p.count,c.start+c.count);for(let M=g,R=y;M<R;M++){const x=p.getX(M);fc.fromBufferAttribute(_,x),O0(fc,x,h,a,e,t,this)}}else{const g=Math.max(0,c.start),y=Math.min(_.count,c.start+c.count);for(let M=g,R=y;M<R;M++)fc.fromBufferAttribute(_,M),O0(fc,M,h,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const a=t[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function O0(i,e,t,s,a,l,c){const d=th.distanceSqToPoint(i);if(d<t){const h=new V;th.closestPointToPoint(i,h),h.applyMatrix4(s);const p=a.ray.origin.distanceTo(h);if(p<a.near||p>a.far)return;l.push({distance:p,distanceToRay:Math.sqrt(d),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class Qg extends pi{constructor(e=[],t=Ws,s,a,l,c,d,h,p,v){super(e,t,s,a,l,c,d,h,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ka extends pi{constructor(e,t,s=xr,a,l,c,d=$n,h=$n,p,v=Br,_=1){if(v!==Br&&v!==Hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:_};super(g,a,l,c,d,h,v,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Cy extends ka{constructor(e,t=xr,s=Ws,a,l,c=$n,d=$n,h,p=Br){const v={width:e,height:e,depth:1},_=[v,v,v,v,v,v];super(e,e,t,s,a,l,c,d,h,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ev extends pi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class fi extends Pn{constructor(e=1,t=1,s=1,a=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:a,heightSegments:l,depthSegments:c};const d=this;a=Math.floor(a),l=Math.floor(l),c=Math.floor(c);const h=[],p=[],v=[],_=[];let g=0,y=0;M("z","y","x",-1,-1,s,t,e,c,l,0),M("z","y","x",1,-1,s,t,-e,c,l,1),M("x","z","y",1,1,e,s,t,a,c,2),M("x","z","y",1,-1,e,s,-t,a,c,3),M("x","y","z",1,-1,e,t,s,a,l,4),M("x","y","z",-1,-1,e,t,-s,a,l,5),this.setIndex(h),this.setAttribute("position",new sn(p,3)),this.setAttribute("normal",new sn(v,3)),this.setAttribute("uv",new sn(_,2));function M(R,x,S,N,D,T,U,I,k,b,L){const H=T/k,G=U/b,Y=T/2,de=U/2,xe=I/2,ne=k+1,ge=b+1;let ie=0,K=0;const me=new V;for(let ce=0;ce<ge;ce++){const z=ce*G-de;for(let te=0;te<ne;te++){const je=te*H-Y;me[R]=je*N,me[x]=z*D,me[S]=xe,p.push(me.x,me.y,me.z),me[R]=0,me[x]=0,me[S]=I>0?1:-1,v.push(me.x,me.y,me.z),_.push(te/k),_.push(1-ce/b),ie+=1}}for(let ce=0;ce<b;ce++)for(let z=0;z<k;z++){const te=g+z+ne*ce,je=g+z+ne*(ce+1),ot=g+(z+1)+ne*(ce+1),tt=g+(z+1)+ne*ce;h.push(te,je,tt),h.push(je,ot,tt),K+=6}d.addGroup(y,K,L),y+=K,g+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Na extends Pn{constructor(e=1,t=32,s=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:s,thetaLength:a},t=Math.max(3,t);const l=[],c=[],d=[],h=[],p=new V,v=new He;c.push(0,0,0),d.push(0,0,1),h.push(.5,.5);for(let _=0,g=3;_<=t;_++,g+=3){const y=s+_/t*a;p.x=e*Math.cos(y),p.y=e*Math.sin(y),c.push(p.x,p.y,p.z),d.push(0,0,1),v.x=(c[g]/e+1)/2,v.y=(c[g+1]/e+1)/2,h.push(v.x,v.y)}for(let _=1;_<=t;_++)l.push(_,_+1,0);this.setIndex(l),this.setAttribute("position",new sn(c,3)),this.setAttribute("normal",new sn(d,3)),this.setAttribute("uv",new sn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Na(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class In extends Pn{constructor(e=1,t=1,s=1,a=32,l=1,c=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:s,radialSegments:a,heightSegments:l,openEnded:c,thetaStart:d,thetaLength:h};const p=this;a=Math.floor(a),l=Math.floor(l);const v=[],_=[],g=[],y=[];let M=0;const R=[],x=s/2;let S=0;N(),c===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(v),this.setAttribute("position",new sn(_,3)),this.setAttribute("normal",new sn(g,3)),this.setAttribute("uv",new sn(y,2));function N(){const T=new V,U=new V;let I=0;const k=(t-e)/s;for(let b=0;b<=l;b++){const L=[],H=b/l,G=H*(t-e)+e;for(let Y=0;Y<=a;Y++){const de=Y/a,xe=de*h+d,ne=Math.sin(xe),ge=Math.cos(xe);U.x=G*ne,U.y=-H*s+x,U.z=G*ge,_.push(U.x,U.y,U.z),T.set(ne,k,ge).normalize(),g.push(T.x,T.y,T.z),y.push(de,1-H),L.push(M++)}R.push(L)}for(let b=0;b<a;b++)for(let L=0;L<l;L++){const H=R[L][b],G=R[L+1][b],Y=R[L+1][b+1],de=R[L][b+1];(e>0||L!==0)&&(v.push(H,G,de),I+=3),(t>0||L!==l-1)&&(v.push(G,Y,de),I+=3)}p.addGroup(S,I,0),S+=I}function D(T){const U=M,I=new He,k=new V;let b=0;const L=T===!0?e:t,H=T===!0?1:-1;for(let Y=1;Y<=a;Y++)_.push(0,x*H,0),g.push(0,H,0),y.push(.5,.5),M++;const G=M;for(let Y=0;Y<=a;Y++){const xe=Y/a*h+d,ne=Math.cos(xe),ge=Math.sin(xe);k.x=L*ge,k.y=x*H,k.z=L*ne,_.push(k.x,k.y,k.z),g.push(0,H,0),I.x=ne*.5+.5,I.y=ge*.5*H+.5,y.push(I.x,I.y),M++}for(let Y=0;Y<a;Y++){const de=U+Y,xe=G+Y;T===!0?v.push(xe,xe+1,de):v.push(xe+1,xe,de),b+=3}p.addGroup(S,b,T===!0?1:2),S+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new In(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zi extends In{constructor(e=1,t=1,s=32,a=1,l=!1,c=0,d=Math.PI*2){super(0,e,t,s,a,l,c,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:s,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:d}}static fromJSON(e){return new zi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Th extends Pn{constructor(e=[],t=[],s=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:s,detail:a};const l=[],c=[];d(a),p(s),v(),this.setAttribute("position",new sn(l,3)),this.setAttribute("normal",new sn(l.slice(),3)),this.setAttribute("uv",new sn(c,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function d(N){const D=new V,T=new V,U=new V;for(let I=0;I<t.length;I+=3)y(t[I+0],D),y(t[I+1],T),y(t[I+2],U),h(D,T,U,N)}function h(N,D,T,U){const I=U+1,k=[];for(let b=0;b<=I;b++){k[b]=[];const L=N.clone().lerp(T,b/I),H=D.clone().lerp(T,b/I),G=I-b;for(let Y=0;Y<=G;Y++)Y===0&&b===I?k[b][Y]=L:k[b][Y]=L.clone().lerp(H,Y/G)}for(let b=0;b<I;b++)for(let L=0;L<2*(I-b)-1;L++){const H=Math.floor(L/2);L%2===0?(g(k[b][H+1]),g(k[b+1][H]),g(k[b][H])):(g(k[b][H+1]),g(k[b+1][H+1]),g(k[b+1][H]))}}function p(N){const D=new V;for(let T=0;T<l.length;T+=3)D.x=l[T+0],D.y=l[T+1],D.z=l[T+2],D.normalize().multiplyScalar(N),l[T+0]=D.x,l[T+1]=D.y,l[T+2]=D.z}function v(){const N=new V;for(let D=0;D<l.length;D+=3){N.x=l[D+0],N.y=l[D+1],N.z=l[D+2];const T=x(N)/2/Math.PI+.5,U=S(N)/Math.PI+.5;c.push(T,1-U)}M(),_()}function _(){for(let N=0;N<c.length;N+=6){const D=c[N+0],T=c[N+2],U=c[N+4],I=Math.max(D,T,U),k=Math.min(D,T,U);I>.9&&k<.1&&(D<.2&&(c[N+0]+=1),T<.2&&(c[N+2]+=1),U<.2&&(c[N+4]+=1))}}function g(N){l.push(N.x,N.y,N.z)}function y(N,D){const T=N*3;D.x=e[T+0],D.y=e[T+1],D.z=e[T+2]}function M(){const N=new V,D=new V,T=new V,U=new V,I=new He,k=new He,b=new He;for(let L=0,H=0;L<l.length;L+=9,H+=6){N.set(l[L+0],l[L+1],l[L+2]),D.set(l[L+3],l[L+4],l[L+5]),T.set(l[L+6],l[L+7],l[L+8]),I.set(c[H+0],c[H+1]),k.set(c[H+2],c[H+3]),b.set(c[H+4],c[H+5]),U.copy(N).add(D).add(T).divideScalar(3);const G=x(U);R(I,H+0,N,G),R(k,H+2,D,G),R(b,H+4,T,G)}}function R(N,D,T,U){U<0&&N.x===1&&(c[D]=N.x-1),T.x===0&&T.z===0&&(c[D]=U/2/Math.PI+.5)}function x(N){return Math.atan2(N.z,-N.x)}function S(N){return Math.atan2(-N.y,Math.sqrt(N.x*N.x+N.z*N.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Th(e.vertices,e.indices,e.radius,e.detail)}}class ds extends Th{constructor(e=1,t=0){const s=(1+Math.sqrt(5))/2,a=1/s,l=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-s,0,-a,s,0,a,-s,0,a,s,-a,-s,0,-a,s,0,a,-s,0,a,s,0,-s,0,-a,s,0,-a,-s,0,a,s,0,a],c=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(l,c,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ds(e.radius,e.detail)}}class yr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const s=this.getUtoTmapping(e);return this.getPoint(s,t)}getPoints(e=5){const t=[];for(let s=0;s<=e;s++)t.push(this.getPoint(s/e));return t}getSpacedPoints(e=5){const t=[];for(let s=0;s<=e;s++)t.push(this.getPointAt(s/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let s,a=this.getPoint(0),l=0;t.push(0);for(let c=1;c<=e;c++)s=this.getPoint(c/e),l+=s.distanceTo(a),t.push(l),a=s;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const s=this.getLengths();let a=0;const l=s.length;let c;t?c=t:c=e*s[l-1];let d=0,h=l-1,p;for(;d<=h;)if(a=Math.floor(d+(h-d)/2),p=s[a]-c,p<0)d=a+1;else if(p>0)h=a-1;else{h=a;break}if(a=h,s[a]===c)return a/(l-1);const v=s[a],g=s[a+1]-v,y=(c-v)/g;return(a+y)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const c=this.getPoint(a),d=this.getPoint(l),h=t||(c.isVector2?new He:new V);return h.copy(d).sub(c).normalize(),h}getTangentAt(e,t){const s=this.getUtoTmapping(e);return this.getTangent(s,t)}computeFrenetFrames(e,t=!1){const s=new V,a=[],l=[],c=[],d=new V,h=new mn;for(let y=0;y<=e;y++){const M=y/e;a[y]=this.getTangentAt(M,new V)}l[0]=new V,c[0]=new V;let p=Number.MAX_VALUE;const v=Math.abs(a[0].x),_=Math.abs(a[0].y),g=Math.abs(a[0].z);v<=p&&(p=v,s.set(1,0,0)),_<=p&&(p=_,s.set(0,1,0)),g<=p&&s.set(0,0,1),d.crossVectors(a[0],s).normalize(),l[0].crossVectors(a[0],d),c[0].crossVectors(a[0],l[0]);for(let y=1;y<=e;y++){if(l[y]=l[y-1].clone(),c[y]=c[y-1].clone(),d.crossVectors(a[y-1],a[y]),d.length()>Number.EPSILON){d.normalize();const M=Math.acos(Dt(a[y-1].dot(a[y]),-1,1));l[y].applyMatrix4(h.makeRotationAxis(d,M))}c[y].crossVectors(a[y],l[y])}if(t===!0){let y=Math.acos(Dt(l[0].dot(l[e]),-1,1));y/=e,a[0].dot(d.crossVectors(l[0],l[e]))>0&&(y=-y);for(let M=1;M<=e;M++)l[M].applyMatrix4(h.makeRotationAxis(a[M],y*M)),c[M].crossVectors(a[M],l[M])}return{tangents:a,normals:l,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ah extends yr{constructor(e=0,t=0,s=1,a=1,l=0,c=Math.PI*2,d=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=s,this.yRadius=a,this.aStartAngle=l,this.aEndAngle=c,this.aClockwise=d,this.aRotation=h}getPoint(e,t=new He){const s=t,a=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const c=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=a;for(;l>a;)l-=a;l<Number.EPSILON&&(c?l=0:l=a),this.aClockwise===!0&&!c&&(l===a?l=-a:l=l-a);const d=this.aStartAngle+e*l;let h=this.aX+this.xRadius*Math.cos(d),p=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const v=Math.cos(this.aRotation),_=Math.sin(this.aRotation),g=h-this.aX,y=p-this.aY;h=g*v-y*_+this.aX,p=g*_+y*v+this.aY}return s.set(h,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Py extends Ah{constructor(e,t,s,a,l,c){super(e,t,s,s,a,l,c),this.isArcCurve=!0,this.type="ArcCurve"}}function Ch(){let i=0,e=0,t=0,s=0;function a(l,c,d,h){i=l,e=d,t=-3*l+3*c-2*d-h,s=2*l-2*c+d+h}return{initCatmullRom:function(l,c,d,h,p){a(c,d,p*(d-l),p*(h-c))},initNonuniformCatmullRom:function(l,c,d,h,p,v,_){let g=(c-l)/p-(d-l)/(p+v)+(d-c)/v,y=(d-c)/v-(h-c)/(v+_)+(h-d)/_;g*=v,y*=v,a(c,d,g,y)},calc:function(l){const c=l*l,d=c*l;return i+e*l+t*c+s*d}}}const k0=new V,z0=new V,qd=new Ch,Zd=new Ch,Kd=new Ch;class Ry extends yr{constructor(e=[],t=!1,s="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=s,this.tension=a}getPoint(e,t=new V){const s=t,a=this.points,l=a.length,c=(l-(this.closed?0:1))*e;let d=Math.floor(c),h=c-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/l)+1)*l:h===0&&d===l-1&&(d=l-2,h=1);let p,v;this.closed||d>0?p=a[(d-1)%l]:(z0.subVectors(a[0],a[1]).add(a[0]),p=z0);const _=a[d%l],g=a[(d+1)%l];if(this.closed||d+2<l?v=a[(d+2)%l]:(k0.subVectors(a[l-1],a[l-2]).add(a[l-1]),v=k0),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let M=Math.pow(p.distanceToSquared(_),y),R=Math.pow(_.distanceToSquared(g),y),x=Math.pow(g.distanceToSquared(v),y);R<1e-4&&(R=1),M<1e-4&&(M=R),x<1e-4&&(x=R),qd.initNonuniformCatmullRom(p.x,_.x,g.x,v.x,M,R,x),Zd.initNonuniformCatmullRom(p.y,_.y,g.y,v.y,M,R,x),Kd.initNonuniformCatmullRom(p.z,_.z,g.z,v.z,M,R,x)}else this.curveType==="catmullrom"&&(qd.initCatmullRom(p.x,_.x,g.x,v.x,this.tension),Zd.initCatmullRom(p.y,_.y,g.y,v.y,this.tension),Kd.initCatmullRom(p.z,_.z,g.z,v.z,this.tension));return s.set(qd.calc(h),Zd.calc(h),Kd.calc(h)),s}copy(e){super.copy(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,s=this.points.length;t<s;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const a=e.points[t];this.points.push(new V().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function B0(i,e,t,s,a){const l=(s-e)*.5,c=(a-t)*.5,d=i*i,h=i*d;return(2*t-2*s+l+c)*h+(-3*t+3*s-2*l-c)*d+l*i+t}function Ny(i,e){const t=1-i;return t*t*e}function Ly(i,e){return 2*(1-i)*i*e}function Dy(i,e){return i*i*e}function No(i,e,t,s){return Ny(i,e)+Ly(i,t)+Dy(i,s)}function Iy(i,e){const t=1-i;return t*t*t*e}function Uy(i,e){const t=1-i;return 3*t*t*i*e}function Fy(i,e){return 3*(1-i)*i*i*e}function Oy(i,e){return i*i*i*e}function Lo(i,e,t,s,a){return Iy(i,e)+Uy(i,t)+Fy(i,s)+Oy(i,a)}class tv extends yr{constructor(e=new He,t=new He,s=new He,a=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=s,this.v3=a}getPoint(e,t=new He){const s=t,a=this.v0,l=this.v1,c=this.v2,d=this.v3;return s.set(Lo(e,a.x,l.x,c.x,d.x),Lo(e,a.y,l.y,c.y,d.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ky extends yr{constructor(e=new V,t=new V,s=new V,a=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=s,this.v3=a}getPoint(e,t=new V){const s=t,a=this.v0,l=this.v1,c=this.v2,d=this.v3;return s.set(Lo(e,a.x,l.x,c.x,d.x),Lo(e,a.y,l.y,c.y,d.y),Lo(e,a.z,l.z,c.z,d.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nv extends yr{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){const s=t;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zy extends yr{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const s=t;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iv extends yr{constructor(e=new He,t=new He,s=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=s}getPoint(e,t=new He){const s=t,a=this.v0,l=this.v1,c=this.v2;return s.set(No(e,a.x,l.x,c.x),No(e,a.y,l.y,c.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nh extends yr{constructor(e=new V,t=new V,s=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=s}getPoint(e,t=new V){const s=t,a=this.v0,l=this.v1,c=this.v2;return s.set(No(e,a.x,l.x,c.x),No(e,a.y,l.y,c.y),No(e,a.z,l.z,c.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rv extends yr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){const s=t,a=this.points,l=(a.length-1)*e,c=Math.floor(l),d=l-c,h=a[c===0?c:c-1],p=a[c],v=a[c>a.length-2?a.length-1:c+1],_=a[c>a.length-3?a.length-1:c+2];return s.set(B0(d,h.x,p.x,v.x,_.x),B0(d,h.y,p.y,v.y,_.y)),s}copy(e){super.copy(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,s=this.points.length;t<s;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const a=e.points[t];this.points.push(new He().fromArray(a))}return this}}var V0=Object.freeze({__proto__:null,ArcCurve:Py,CatmullRomCurve3:Ry,CubicBezierCurve:tv,CubicBezierCurve3:ky,EllipseCurve:Ah,LineCurve:nv,LineCurve3:zy,QuadraticBezierCurve:iv,QuadraticBezierCurve3:nh,SplineCurve:rv});class By extends yr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const s=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new V0[s](t,e))}return this}getPoint(e,t){const s=e*this.getLength(),a=this.getCurveLengths();let l=0;for(;l<a.length;){if(a[l]>=s){const c=a[l]-s,d=this.curves[l],h=d.getLength(),p=h===0?0:1-c/h;return d.getPointAt(p,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let s=0,a=this.curves.length;s<a;s++)t+=this.curves[s].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let s=0;s<=e;s++)t.push(this.getPoint(s/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let s;for(let a=0,l=this.curves;a<l.length;a++){const c=l[a],d=c.isEllipseCurve?e*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?e*c.points.length:e,h=c.getPoints(d);for(let p=0;p<h.length;p++){const v=h[p];s&&s.equals(v)||(t.push(v),s=v)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,s=e.curves.length;t<s;t++){const a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,s=this.curves.length;t<s;t++){const a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,s=e.curves.length;t<s;t++){const a=e.curves[t];this.curves.push(new V0[a.type]().fromJSON(a))}return this}}class H0 extends By{constructor(e){super(),this.type="Path",this.currentPoint=new He,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,s=e.length;t<s;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const s=new nv(this.currentPoint.clone(),new He(e,t));return this.curves.push(s),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,s,a){const l=new iv(this.currentPoint.clone(),new He(e,t),new He(s,a));return this.curves.push(l),this.currentPoint.set(s,a),this}bezierCurveTo(e,t,s,a,l,c){const d=new tv(this.currentPoint.clone(),new He(e,t),new He(s,a),new He(l,c));return this.curves.push(d),this.currentPoint.set(l,c),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),s=new rv(t);return this.curves.push(s),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,s,a,l,c){const d=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+d,t+h,s,a,l,c),this}absarc(e,t,s,a,l,c){return this.absellipse(e,t,s,s,a,l,c),this}ellipse(e,t,s,a,l,c,d,h){const p=this.currentPoint.x,v=this.currentPoint.y;return this.absellipse(e+p,t+v,s,a,l,c,d,h),this}absellipse(e,t,s,a,l,c,d,h){const p=new Ah(e,t,s,a,l,c,d,h);if(this.curves.length>0){const _=p.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(p);const v=p.getPoint(1);return this.currentPoint.copy(v),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class sv extends H0{constructor(e){super(e),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let s=0,a=this.holes.length;s<a;s++)t[s]=this.holes[s].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,s=e.holes.length;t<s;t++){const a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,s=this.holes.length;t<s;t++){const a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,s=e.holes.length;t<s;t++){const a=e.holes[t];this.holes.push(new H0().fromJSON(a))}return this}}function Vy(i,e,t=2){const s=e&&e.length,a=s?e[0]*t:i.length;let l=av(i,0,a,t,!0);const c=[];if(!l||l.next===l.prev)return c;let d,h,p;if(s&&(l=jy(i,e,l,t)),i.length>80*t){d=i[0],h=i[1];let v=d,_=h;for(let g=t;g<a;g+=t){const y=i[g],M=i[g+1];y<d&&(d=y),M<h&&(h=M),y>v&&(v=y),M>_&&(_=M)}p=Math.max(v-d,_-h),p=p!==0?32767/p:0}return zo(l,c,t,d,h,p,0),c}function av(i,e,t,s,a){let l;if(a===i1(i,e,t,s)>0)for(let c=e;c<t;c+=s)l=G0(c/s|0,i[c],i[c+1],l);else for(let c=t-s;c>=e;c-=s)l=G0(c/s|0,i[c],i[c+1],l);return l&&za(l,l.next)&&(Vo(l),l=l.next),l}function js(i,e){if(!i)return i;e||(e=i);let t=i,s;do if(s=!1,!t.steiner&&(za(t,t.next)||En(t.prev,t,t.next)===0)){if(Vo(t),t=e=t.prev,t===t.next)break;s=!0}else t=t.next;while(s||t!==e);return e}function zo(i,e,t,s,a,l,c){if(!i)return;!c&&l&&Ky(i,s,a,l);let d=i;for(;i.prev!==i.next;){const h=i.prev,p=i.next;if(l?Gy(i,s,a,l):Hy(i)){e.push(h.i,i.i,p.i),Vo(i),i=p.next,d=p.next;continue}if(i=p,i===d){c?c===1?(i=Wy(js(i),e),zo(i,e,t,s,a,l,2)):c===2&&Xy(i,e,t,s,a,l):zo(js(i),e,t,s,a,l,1);break}}}function Hy(i){const e=i.prev,t=i,s=i.next;if(En(e,t,s)>=0)return!1;const a=e.x,l=t.x,c=s.x,d=e.y,h=t.y,p=s.y,v=Math.min(a,l,c),_=Math.min(d,h,p),g=Math.max(a,l,c),y=Math.max(d,h,p);let M=s.next;for(;M!==e;){if(M.x>=v&&M.x<=g&&M.y>=_&&M.y<=y&&Ao(a,d,l,h,c,p,M.x,M.y)&&En(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function Gy(i,e,t,s){const a=i.prev,l=i,c=i.next;if(En(a,l,c)>=0)return!1;const d=a.x,h=l.x,p=c.x,v=a.y,_=l.y,g=c.y,y=Math.min(d,h,p),M=Math.min(v,_,g),R=Math.max(d,h,p),x=Math.max(v,_,g),S=ih(y,M,e,t,s),N=ih(R,x,e,t,s);let D=i.prevZ,T=i.nextZ;for(;D&&D.z>=S&&T&&T.z<=N;){if(D.x>=y&&D.x<=R&&D.y>=M&&D.y<=x&&D!==a&&D!==c&&Ao(d,v,h,_,p,g,D.x,D.y)&&En(D.prev,D,D.next)>=0||(D=D.prevZ,T.x>=y&&T.x<=R&&T.y>=M&&T.y<=x&&T!==a&&T!==c&&Ao(d,v,h,_,p,g,T.x,T.y)&&En(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;D&&D.z>=S;){if(D.x>=y&&D.x<=R&&D.y>=M&&D.y<=x&&D!==a&&D!==c&&Ao(d,v,h,_,p,g,D.x,D.y)&&En(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;T&&T.z<=N;){if(T.x>=y&&T.x<=R&&T.y>=M&&T.y<=x&&T!==a&&T!==c&&Ao(d,v,h,_,p,g,T.x,T.y)&&En(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Wy(i,e){let t=i;do{const s=t.prev,a=t.next.next;!za(s,a)&&lv(s,t,t.next,a)&&Bo(s,a)&&Bo(a,s)&&(e.push(s.i,t.i,a.i),Vo(t),Vo(t.next),t=i=a),t=t.next}while(t!==i);return js(t)}function Xy(i,e,t,s,a,l){let c=i;do{let d=c.next.next;for(;d!==c.prev;){if(c.i!==d.i&&e1(c,d)){let h=cv(c,d);c=js(c,c.next),h=js(h,h.next),zo(c,e,t,s,a,l,0),zo(h,e,t,s,a,l,0);return}d=d.next}c=c.next}while(c!==i)}function jy(i,e,t,s){const a=[];for(let l=0,c=e.length;l<c;l++){const d=e[l]*s,h=l<c-1?e[l+1]*s:i.length,p=av(i,d,h,s,!1);p===p.next&&(p.steiner=!0),a.push(Qy(p))}a.sort(Yy);for(let l=0;l<a.length;l++)t=$y(a[l],t);return t}function Yy(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const s=(i.next.y-i.y)/(i.next.x-i.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=s-a}return t}function $y(i,e){const t=qy(i,e);if(!t)return e;const s=cv(t,i);return js(s,s.next),js(t,t.next)}function qy(i,e){let t=e;const s=i.x,a=i.y;let l=-1/0,c;if(za(i,t))return t;do{if(za(i,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=s&&_>l&&(l=_,c=t.x<t.next.x?t:t.next,_===s))return c}t=t.next}while(t!==e);if(!c)return null;const d=c,h=c.x,p=c.y;let v=1/0;t=c;do{if(s>=t.x&&t.x>=h&&s!==t.x&&ov(a<p?s:l,a,h,p,a<p?l:s,a,t.x,t.y)){const _=Math.abs(a-t.y)/(s-t.x);Bo(t,i)&&(_<v||_===v&&(t.x>c.x||t.x===c.x&&Zy(c,t)))&&(c=t,v=_)}t=t.next}while(t!==d);return c}function Zy(i,e){return En(i.prev,i,e.prev)<0&&En(e.next,i,i.next)<0}function Ky(i,e,t,s){let a=i;do a.z===0&&(a.z=ih(a.x,a.y,e,t,s)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==i);a.prevZ.nextZ=null,a.prevZ=null,Jy(a)}function Jy(i){let e,t=1;do{let s=i,a;i=null;let l=null;for(e=0;s;){e++;let c=s,d=0;for(let p=0;p<t&&(d++,c=c.nextZ,!!c);p++);let h=t;for(;d>0||h>0&&c;)d!==0&&(h===0||!c||s.z<=c.z)?(a=s,s=s.nextZ,d--):(a=c,c=c.nextZ,h--),l?l.nextZ=a:i=a,a.prevZ=l,l=a;s=c}l.nextZ=null,t*=2}while(e>1);return i}function ih(i,e,t,s,a){return i=(i-t)*a|0,e=(e-s)*a|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ov(i,e,t,s,a,l,c,d){return(a-c)*(e-d)>=(i-c)*(l-d)&&(i-c)*(s-d)>=(t-c)*(e-d)&&(t-c)*(l-d)>=(a-c)*(s-d)}function Ao(i,e,t,s,a,l,c,d){return!(i===c&&e===d)&&ov(i,e,t,s,a,l,c,d)}function e1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!t1(i,e)&&(Bo(i,e)&&Bo(e,i)&&n1(i,e)&&(En(i.prev,i,e.prev)||En(i,e.prev,e))||za(i,e)&&En(i.prev,i,i.next)>0&&En(e.prev,e,e.next)>0)}function En(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function za(i,e){return i.x===e.x&&i.y===e.y}function lv(i,e,t,s){const a=pc(En(i,e,t)),l=pc(En(i,e,s)),c=pc(En(t,s,i)),d=pc(En(t,s,e));return!!(a!==l&&c!==d||a===0&&hc(i,t,e)||l===0&&hc(i,s,e)||c===0&&hc(t,i,s)||d===0&&hc(t,e,s))}function hc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function pc(i){return i>0?1:i<0?-1:0}function t1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lv(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Bo(i,e){return En(i.prev,i,i.next)<0?En(i,e,i.next)>=0&&En(i,i.prev,e)>=0:En(i,e,i.prev)<0||En(i,i.next,e)<0}function n1(i,e){let t=i,s=!1;const a=(i.x+e.x)/2,l=(i.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&a<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(s=!s),t=t.next;while(t!==i);return s}function cv(i,e){const t=rh(i.i,i.x,i.y),s=rh(e.i,e.x,e.y),a=i.next,l=e.prev;return i.next=e,e.prev=i,t.next=a,a.prev=t,s.next=t,t.prev=s,l.next=s,s.prev=l,s}function G0(i,e,t,s){const a=rh(i,e,t);return s?(a.next=s.next,a.prev=s,s.next.prev=a,s.next=a):(a.prev=a,a.next=a),a}function Vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function i1(i,e,t,s){let a=0;for(let l=e,c=t-s;l<t;l+=s)a+=(i[c]-i[l])*(i[l+1]+i[c+1]),c=l;return a}class r1{static triangulate(e,t,s=2){return Vy(e,t,s)}}class Do{static area(e){const t=e.length;let s=0;for(let a=t-1,l=0;l<t;a=l++)s+=e[a].x*e[l].y-e[l].x*e[a].y;return s*.5}static isClockWise(e){return Do.area(e)<0}static triangulateShape(e,t){const s=[],a=[],l=[];W0(e),X0(s,e);let c=e.length;t.forEach(W0);for(let h=0;h<t.length;h++)a.push(c),c+=t[h].length,X0(s,t[h]);const d=r1.triangulate(s,a);for(let h=0;h<d.length;h+=3)l.push(d.slice(h,h+3));return l}}function W0(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function X0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Gs extends Pn{constructor(e=1,t=1,s=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:a};const l=e/2,c=t/2,d=Math.floor(s),h=Math.floor(a),p=d+1,v=h+1,_=e/d,g=t/h,y=[],M=[],R=[],x=[];for(let S=0;S<v;S++){const N=S*g-c;for(let D=0;D<p;D++){const T=D*_-l;M.push(T,-N,0),R.push(0,0,1),x.push(D/d),x.push(1-S/h)}}for(let S=0;S<h;S++)for(let N=0;N<d;N++){const D=N+p*S,T=N+p*(S+1),U=N+1+p*(S+1),I=N+1+p*S;y.push(D,T,I),y.push(T,U,I)}this.setIndex(y),this.setAttribute("position",new sn(M,3)),this.setAttribute("normal",new sn(R,3)),this.setAttribute("uv",new sn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ph extends Pn{constructor(e=.5,t=1,s=32,a=1,l=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:s,phiSegments:a,thetaStart:l,thetaLength:c},s=Math.max(3,s),a=Math.max(1,a);const d=[],h=[],p=[],v=[];let _=e;const g=(t-e)/a,y=new V,M=new He;for(let R=0;R<=a;R++){for(let x=0;x<=s;x++){const S=l+x/s*c;y.x=_*Math.cos(S),y.y=_*Math.sin(S),h.push(y.x,y.y,y.z),p.push(0,0,1),M.x=(y.x/t+1)/2,M.y=(y.y/t+1)/2,v.push(M.x,M.y)}_+=g}for(let R=0;R<a;R++){const x=R*(s+1);for(let S=0;S<s;S++){const N=S+x,D=N,T=N+s+1,U=N+s+2,I=N+1;d.push(D,T,I),d.push(T,U,I)}}this.setIndex(d),this.setAttribute("position",new sn(h,3)),this.setAttribute("normal",new sn(p,3)),this.setAttribute("uv",new sn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ph(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Io extends Pn{constructor(e=new sv([new He(0,.5),new He(-.5,-.5),new He(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const s=[],a=[],l=[],c=[];let d=0,h=0;if(Array.isArray(e)===!1)p(e);else for(let v=0;v<e.length;v++)p(e[v]),this.addGroup(d,h,v),d+=h,h=0;this.setIndex(s),this.setAttribute("position",new sn(a,3)),this.setAttribute("normal",new sn(l,3)),this.setAttribute("uv",new sn(c,2));function p(v){const _=a.length/3,g=v.extractPoints(t);let y=g.shape;const M=g.holes;Do.isClockWise(y)===!1&&(y=y.reverse());for(let x=0,S=M.length;x<S;x++){const N=M[x];Do.isClockWise(N)===!0&&(M[x]=N.reverse())}const R=Do.triangulateShape(y,M);for(let x=0,S=M.length;x<S;x++){const N=M[x];y=y.concat(N)}for(let x=0,S=y.length;x<S;x++){const N=y[x];a.push(N.x,N.y,0),l.push(0,0,1),c.push(N.x,N.y)}for(let x=0,S=R.length;x<S;x++){const N=R[x],D=N[0]+_,T=N[1]+_,U=N[2]+_;s.push(D,T,U),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return s1(t,e)}static fromJSON(e,t){const s=[];for(let a=0,l=e.shapes.length;a<l;a++){const c=t[e.shapes[a]];s.push(c)}return new Io(s,e.curveSegments)}}function s1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,s=i.length;t<s;t++){const a=i[t];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e}class ks extends Pn{constructor(e=1,t=32,s=16,a=0,l=Math.PI*2,c=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:s,phiStart:a,phiLength:l,thetaStart:c,thetaLength:d},t=Math.max(3,Math.floor(t)),s=Math.max(2,Math.floor(s));const h=Math.min(c+d,Math.PI);let p=0;const v=[],_=new V,g=new V,y=[],M=[],R=[],x=[];for(let S=0;S<=s;S++){const N=[],D=S/s,T=c+D*d,U=e*Math.cos(T),I=Math.sqrt(e*e-U*U);let k=0;S===0&&c===0?k=.5/t:S===s&&h===Math.PI&&(k=-.5/t);for(let b=0;b<=t;b++){const L=b/t,H=a+L*l;_.x=-I*Math.cos(H),_.y=U,_.z=I*Math.sin(H),M.push(_.x,_.y,_.z),g.copy(_).normalize(),R.push(g.x,g.y,g.z),x.push(L+k,1-D),N.push(p++)}v.push(N)}for(let S=0;S<s;S++)for(let N=0;N<t;N++){const D=v[S][N+1],T=v[S][N],U=v[S+1][N],I=v[S+1][N+1];(S!==0||c>0)&&y.push(D,T,I),(S!==s-1||h<Math.PI)&&y.push(T,U,I)}this.setIndex(y),this.setAttribute("position",new sn(M,3)),this.setAttribute("normal",new sn(R,3)),this.setAttribute("uv",new sn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ks(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ba(i){const e={};for(const t in i){e[t]={};for(const s in i[t]){const a=i[t][s];if(j0(a))a.isRenderTargetTexture?(xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=a.clone();else if(Array.isArray(a))if(j0(a[0])){const l=[];for(let c=0,d=a.length;c<d;c++)l[c]=a[c].clone();e[t][s]=l}else e[t][s]=a.slice();else e[t][s]=a}}return e}function di(i){const e={};for(let t=0;t<i.length;t++){const s=Ba(i[t]);for(const a in s)e[a]=s[a]}return e}function j0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function a1(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uv(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ht.workingColorSpace}const o1={clone:Ba,merge:di};var l1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _r extends _s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l1,this.fragmentShader=c1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ba(e.uniforms),this.uniformsGroups=a1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const c=this.uniforms[a].value;c&&c.isTexture?t.uniforms[a]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[a]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[a]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[a]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[a]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[a]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[a]={type:"m4",value:c.toArray()}:t.uniforms[a]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const a in this.extensions)this.extensions[a]===!0&&(s[a]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const s in e.uniforms){const a=e.uniforms[s];switch(this.uniforms[s]={},a.type){case"t":this.uniforms[s].value=t[a.value]||null;break;case"c":this.uniforms[s].value=new Mt().setHex(a.value);break;case"v2":this.uniforms[s].value=new He().fromArray(a.value);break;case"v3":this.uniforms[s].value=new V().fromArray(a.value);break;case"v4":this.uniforms[s].value=new wn().fromArray(a.value);break;case"m3":this.uniforms[s].value=new Tt().fromArray(a.value);break;case"m4":this.uniforms[s].value=new mn().fromArray(a.value);break;default:this.uniforms[s].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class u1 extends _r{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class mc extends _s{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Mt(16777215),this.specular=new Mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vr,this.combine=zc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Y0 extends _s{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vr,this.combine=zc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class d1 extends _s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=N_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class f1 extends _s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class h1 extends bh{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class Vc extends kn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class p1 extends Vc{constructor(e,t,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Jd=new mn,$0=new V,q0=new V;class dv{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new mn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eh,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new wn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,s=this.matrix;$0.setFromMatrixPosition(e.matrixWorld),t.position.copy($0),q0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(q0),t.updateMatrixWorld(),Jd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jd,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Oo||t.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Jd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const gc=new V,vc=new vs,dr=new V;class fv extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mn,this.projectionMatrix=new mn,this.projectionMatrixInverse=new mn,this.coordinateSystem=mr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gc,vc,dr),dr.x===1&&dr.y===1&&dr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,vc,dr.set(1,1,1)).invert()}updateWorldMatrix(e,t,s=!1){super.updateWorldMatrix(e,t,s),this.matrixWorld.decompose(gc,vc,dr),dr.x===1&&dr.y===1&&dr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,vc,dr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ls=new V,Z0=new He,K0=new He;class Ri extends fv{constructor(e=50,t=1,s=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Z0,K0),t.subVectors(K0,Z0)}setViewOffset(e,t,s,a,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Po*.5*this.fov)/this.zoom,s=2*t,a=this.aspect*s,l=-.5*a;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,p=c.fullHeight;l+=c.offsetX*a/h,t-=c.offsetY*s/p,a*=c.width/h,s*=c.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class m1 extends dv{constructor(){super(new Ri(90,1,.5,500)),this.isPointLightShadow=!0}}class J0 extends Vc{constructor(e,t,s=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=a,this.shadow=new m1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Rh extends fv{constructor(e=-1,t=1,s=1,a=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=a,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,a,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=s-e,c=s+e,d=a+t,h=a-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,c=l+p*this.view.width,d-=v*this.view.offsetY,h=d-v*this.view.height}this.projectionMatrix.makeOrthographic(l,c,d,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class g1 extends dv{constructor(){super(new Rh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class v1 extends Vc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new g1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class x1 extends Vc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Aa=-90,Ca=1;class _1 extends kn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Ri(Aa,Ca,e,t);a.layers=this.layers,this.add(a);const l=new Ri(Aa,Ca,e,t);l.layers=this.layers,this.add(l);const c=new Ri(Aa,Ca,e,t);c.layers=this.layers,this.add(c);const d=new Ri(Aa,Ca,e,t);d.layers=this.layers,this.add(d);const h=new Ri(Aa,Ca,e,t);h.layers=this.layers,this.add(h);const p=new Ri(Aa,Ca,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,a,l,c,d,h]=t;for(const p of t)this.remove(p);if(e===mr)s.up.set(0,1,0),s.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Oo)s.up.set(0,-1,0),s.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,d,h,p,v]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(s,0,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(s,1,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(s,2,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(s,3,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(s,4,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),s.texture.generateMipmaps=R,e.setRenderTarget(s,5,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,v),e.setRenderTarget(_,g,y),e.xr.enabled=M,s.texture.needsPMREMUpdate=!0}}class y1 extends Ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Q0=new mn;class S1{constructor(e,t,s=0,a=1/0){this.ray=new Wo(e,t),this.near=s,this.far=a,this.camera=null,this.layers=new Mh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):jt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Q0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Q0),this}intersectObject(e,t=!0,s=[]){return sh(e,this,s,t),s.sort(eg),s}intersectObjects(e,t=!0,s=[]){for(let a=0,l=e.length;a<l;a++)sh(e[a],this,s,t);return s.sort(eg),s}}function eg(i,e){return i.distance-e.distance}function sh(i,e,t,s){let a=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(a=!1),a===!0&&s===!0){const l=i.children;for(let c=0,d=l.length;c<d;c++)sh(l[c],e,t,!0)}}class tg{constructor(e=1,t=0,s=0){this.radius=e,this.phi=t,this.theta=s}set(e,t,s){return this.radius=e,this.phi=t,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,s){return this.radius=Math.sqrt(e*e+t*t+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(Dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Fh=class Fh{constructor(e,t,s,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,s,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let s=0;s<4;s++)this.elements[s]=e[s+t];return this}set(e,t,s,a){const l=this.elements;return l[0]=e,l[2]=t,l[1]=s,l[3]=a,this}};Fh.prototype.isMatrix2=!0;let ng=Fh;class M1 extends xs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){xt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function ig(i,e,t,s){const a=w1(s);switch(t){case Xg:return i*e;case Yg:return i*e/a.components*a.byteLength;case mh:return i*e/a.components*a.byteLength;case Xs:return i*e*2/a.components*a.byteLength;case gh:return i*e*2/a.components*a.byteLength;case jg:return i*e*3/a.components*a.byteLength;case sr:return i*e*4/a.components*a.byteLength;case vh:return i*e*4/a.components*a.byteLength;case Ec:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tc:case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ef:case Tf:return Math.max(i,16)*Math.max(e,8)/4;case wf:case bf:return Math.max(i,8)*Math.max(e,8)/2;case Af:case Cf:case Rf:case Nf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pf:case Pc:case Lf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Df:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case If:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Uf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ff:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Of:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gf:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wf:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yf:case $f:case qf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zf:case Kf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Rc:case Jf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w1(i){switch(i){case Ni:case Vg:return{byteLength:1,components:1};case Uo:case Hg:case zr:return{byteLength:2,components:1};case hh:case ph:return{byteLength:2,components:4};case xr:case fh:case pr:return{byteLength:4,components:1};case Gg:case Wg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uh}}));typeof window<"u"&&(window.__THREE__?xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hv(){let i=null,e=!1,t=null,s=null;function a(l,c){t(l,c),s=i.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(s=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){i=l}}}function E1(i){const e=new WeakMap;function t(d,h){const p=d.array,v=d.usage,_=p.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,p,v),d.onUploadCallback();let y;if(p instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=i.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?y=i.HALF_FLOAT:y=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=i.SHORT;else if(p instanceof Uint32Array)y=i.UNSIGNED_INT;else if(p instanceof Int32Array)y=i.INT;else if(p instanceof Int8Array)y=i.BYTE;else if(p instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:_}}function s(d,h,p){const v=h.array,_=h.updateRanges;if(i.bindBuffer(p,d),_.length===0)i.bufferSubData(p,0,v);else{_.sort((y,M)=>y.start-M.start);let g=0;for(let y=1;y<_.length;y++){const M=_[g],R=_[y];R.start<=M.start+M.count+1?M.count=Math.max(M.count,R.start+R.count-M.start):(++g,_[g]=R)}_.length=g+1;for(let y=0,M=_.length;y<M;y++){const R=_[y];i.bufferSubData(p,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(i.deleteBuffer(h.buffer),e.delete(d))}function c(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,h));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,h),p.version=d.version}}return{get:a,remove:l,update:c}}var b1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T1=`#ifdef USE_ALPHAHASH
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
#endif`,A1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N1=`#ifdef USE_AOMAP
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
#endif`,L1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D1=`#ifdef USE_BATCHING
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
#endif`,I1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k1=`#ifdef USE_IRIDESCENCE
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
#endif`,z1=`#ifdef USE_BUMPMAP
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,X1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$1=`#define PI 3.141592653589793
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
} // validated`,q1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z1=`vec3 transformedNormal = objectNormal;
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
#endif`,K1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tS="gl_FragColor = linearToOutputTexel( gl_FragColor );",nS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iS=`#ifdef USE_ENVMAP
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
#endif`,rS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,sS=`#ifdef USE_ENVMAP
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
#endif`,aS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oS=`#ifdef USE_ENVMAP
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
#endif`,lS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fS=`#ifdef USE_GRADIENTMAP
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
}`,hS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vS=`#ifdef USE_ENVMAP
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
	#endif
#endif`,xS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_S=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,SS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,MS=`PhysicalMaterial material;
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
#endif`,wS=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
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
}`,ES=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
#endif`,bS=`#if defined( RE_IndirectDiffuse )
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
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,TS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,AS=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,CS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,PS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,LS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,DS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,IS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,US=`#if defined( USE_POINTS_UV )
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
#endif`,FS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,BS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VS=`#ifdef USE_MORPHTARGETS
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
#endif`,HS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,WS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,XS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$S=`#ifdef USE_NORMALMAP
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
#endif`,qS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ZS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,KS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,JS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,lM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,cM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,uM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,dM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fM=`#ifdef USE_SKINNING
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
#endif`,hM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pM=`#ifdef USE_SKINNING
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
#endif`,mM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_M=`#ifdef USE_TRANSMISSION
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
#endif`,yM=`#ifdef USE_TRANSMISSION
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
#endif`,SM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TM=`uniform sampler2D t2D;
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
}`,AM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NM=`#include <common>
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
}`,LM=`#if DEPTH_PACKING == 3200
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
}`,DM=`#define DISTANCE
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
}`,IM=`#define DISTANCE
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
}`,UM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OM=`uniform float scale;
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
}`,kM=`uniform vec3 diffuse;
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
}`,zM=`#include <common>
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
}`,BM=`uniform vec3 diffuse;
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
}`,VM=`#define LAMBERT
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
}`,HM=`#define LAMBERT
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
}`,GM=`#define MATCAP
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
}`,WM=`#define MATCAP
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
}`,XM=`#define NORMAL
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
}`,jM=`#define NORMAL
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
}`,YM=`#define PHONG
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
}`,$M=`#define PHONG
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
}`,qM=`#define STANDARD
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
}`,ZM=`#define STANDARD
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
}`,KM=`#define TOON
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
}`,JM=`#define TOON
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
}`,QM=`uniform float size;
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
}`,ew=`uniform vec3 diffuse;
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
}`,tw=`#include <common>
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
}`,nw=`uniform vec3 color;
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
}`,iw=`uniform float rotation;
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
}`,rw=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:b1,alphahash_pars_fragment:T1,alphamap_fragment:A1,alphamap_pars_fragment:C1,alphatest_fragment:P1,alphatest_pars_fragment:R1,aomap_fragment:N1,aomap_pars_fragment:L1,batching_pars_vertex:D1,batching_vertex:I1,begin_vertex:U1,beginnormal_vertex:F1,bsdfs:O1,iridescence_fragment:k1,bumpmap_pars_fragment:z1,clipping_planes_fragment:B1,clipping_planes_pars_fragment:V1,clipping_planes_pars_vertex:H1,clipping_planes_vertex:G1,color_fragment:W1,color_pars_fragment:X1,color_pars_vertex:j1,color_vertex:Y1,common:$1,cube_uv_reflection_fragment:q1,defaultnormal_vertex:Z1,displacementmap_pars_vertex:K1,displacementmap_vertex:J1,emissivemap_fragment:Q1,emissivemap_pars_fragment:eS,colorspace_fragment:tS,colorspace_pars_fragment:nS,envmap_fragment:iS,envmap_common_pars_fragment:rS,envmap_pars_fragment:sS,envmap_pars_vertex:aS,envmap_physical_pars_fragment:vS,envmap_vertex:oS,fog_vertex:lS,fog_pars_vertex:cS,fog_fragment:uS,fog_pars_fragment:dS,gradientmap_pars_fragment:fS,lightmap_pars_fragment:hS,lights_lambert_fragment:pS,lights_lambert_pars_fragment:mS,lights_pars_begin:gS,lights_toon_fragment:xS,lights_toon_pars_fragment:_S,lights_phong_fragment:yS,lights_phong_pars_fragment:SS,lights_physical_fragment:MS,lights_physical_pars_fragment:wS,lights_fragment_begin:ES,lights_fragment_maps:bS,lights_fragment_end:TS,lightprobes_pars_fragment:AS,logdepthbuf_fragment:CS,logdepthbuf_pars_fragment:PS,logdepthbuf_pars_vertex:RS,logdepthbuf_vertex:NS,map_fragment:LS,map_pars_fragment:DS,map_particle_fragment:IS,map_particle_pars_fragment:US,metalnessmap_fragment:FS,metalnessmap_pars_fragment:OS,morphinstance_vertex:kS,morphcolor_vertex:zS,morphnormal_vertex:BS,morphtarget_pars_vertex:VS,morphtarget_vertex:HS,normal_fragment_begin:GS,normal_fragment_maps:WS,normal_pars_fragment:XS,normal_pars_vertex:jS,normal_vertex:YS,normalmap_pars_fragment:$S,clearcoat_normal_fragment_begin:qS,clearcoat_normal_fragment_maps:ZS,clearcoat_pars_fragment:KS,iridescence_pars_fragment:JS,opaque_fragment:QS,packing:eM,premultiplied_alpha_fragment:tM,project_vertex:nM,dithering_fragment:iM,dithering_pars_fragment:rM,roughnessmap_fragment:sM,roughnessmap_pars_fragment:aM,shadowmap_pars_fragment:oM,shadowmap_pars_vertex:lM,shadowmap_vertex:cM,shadowmask_pars_fragment:uM,skinbase_vertex:dM,skinning_pars_vertex:fM,skinning_vertex:hM,skinnormal_vertex:pM,specularmap_fragment:mM,specularmap_pars_fragment:gM,tonemapping_fragment:vM,tonemapping_pars_fragment:xM,transmission_fragment:_M,transmission_pars_fragment:yM,uv_pars_fragment:SM,uv_pars_vertex:MM,uv_vertex:wM,worldpos_vertex:EM,background_vert:bM,background_frag:TM,backgroundCube_vert:AM,backgroundCube_frag:CM,cube_vert:PM,cube_frag:RM,depth_vert:NM,depth_frag:LM,distance_vert:DM,distance_frag:IM,equirect_vert:UM,equirect_frag:FM,linedashed_vert:OM,linedashed_frag:kM,meshbasic_vert:zM,meshbasic_frag:BM,meshlambert_vert:VM,meshlambert_frag:HM,meshmatcap_vert:GM,meshmatcap_frag:WM,meshnormal_vert:XM,meshnormal_frag:jM,meshphong_vert:YM,meshphong_frag:$M,meshphysical_vert:qM,meshphysical_frag:ZM,meshtoon_vert:KM,meshtoon_frag:JM,points_vert:QM,points_frag:ew,shadow_vert:tw,shadow_frag:nw,sprite_vert:iw,sprite_frag:rw},qe={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},hr={basic:{uniforms:di([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:di([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:di([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:di([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:di([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:di([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:di([qe.points,qe.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:di([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:di([qe.common,qe.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:di([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:di([qe.sprite,qe.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:di([qe.common,qe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:di([qe.lights,qe.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};hr.physical={uniforms:di([hr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};const xc={r:0,b:0,g:0},sw=new mn,pv=new Tt;pv.set(-1,0,0,0,1,0,0,0,1);function aw(i,e,t,s,a,l){const c=new Mt(0);let d=a===!0?0:1,h,p,v=null,_=0,g=null;function y(N){let D=N.isScene===!0?N.background:null;if(D&&D.isTexture){const T=N.backgroundBlurriness>0;D=e.get(D,T)}return D}function M(N){let D=!1;const T=y(N);T===null?x(c,d):T&&T.isColor&&(x(T,1),D=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,l):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(i.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function R(N,D){const T=y(D);T&&(T.isCubeTexture||T.mapping===Bc)?(p===void 0&&(p=new st(new fi(1,1,1),new _r({name:"BackgroundCubeMaterial",uniforms:Ba(hr.backgroundCube.uniforms),vertexShader:hr.backgroundCube.vertexShader,fragmentShader:hr.backgroundCube.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(U,I,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=T,p.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(sw.makeRotationFromEuler(D.backgroundRotation)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(pv),p.material.toneMapped=Ht.getTransfer(T.colorSpace)!==ln,(v!==T||_!==T.version||g!==i.toneMapping)&&(p.material.needsUpdate=!0,v=T,_=T.version,g=i.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null)):T&&T.isTexture&&(h===void 0&&(h=new st(new Gs(2,2),new _r({name:"BackgroundMaterial",uniforms:Ba(hr.background.uniforms),vertexShader:hr.background.vertexShader,fragmentShader:hr.background.fragmentShader,side:kr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=T,h.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,h.material.toneMapped=Ht.getTransfer(T.colorSpace)!==ln,T.matrixAutoUpdate===!0&&T.updateMatrix(),h.material.uniforms.uvTransform.value.copy(T.matrix),(v!==T||_!==T.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,v=T,_=T.version,g=i.toneMapping),h.layers.enableAll(),N.unshift(h,h.geometry,h.material,0,0,null))}function x(N,D){N.getRGB(xc,uv(i)),t.buffers.color.setClear(xc.r,xc.g,xc.b,D,l)}function S(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(N,D=1){c.set(N),d=D,x(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(N){d=N,x(c,d)},render:M,addToRenderList:R,dispose:S}}function ow(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),s={},a=g(null);let l=a,c=!1;function d(G,Y,de,xe,ne){let ge=!1;const ie=_(G,xe,de,Y);l!==ie&&(l=ie,p(l.object)),ge=y(G,xe,de,ne),ge&&M(G,xe,de,ne),ne!==null&&e.update(ne,i.ELEMENT_ARRAY_BUFFER),(ge||c)&&(c=!1,T(G,Y,de,xe),ne!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function h(){return i.createVertexArray()}function p(G){return i.bindVertexArray(G)}function v(G){return i.deleteVertexArray(G)}function _(G,Y,de,xe){const ne=xe.wireframe===!0;let ge=s[Y.id];ge===void 0&&(ge={},s[Y.id]=ge);const ie=G.isInstancedMesh===!0?G.id:0;let K=ge[ie];K===void 0&&(K={},ge[ie]=K);let me=K[de.id];me===void 0&&(me={},K[de.id]=me);let ce=me[ne];return ce===void 0&&(ce=g(h()),me[ne]=ce),ce}function g(G){const Y=[],de=[],xe=[];for(let ne=0;ne<t;ne++)Y[ne]=0,de[ne]=0,xe[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:de,attributeDivisors:xe,object:G,attributes:{},index:null}}function y(G,Y,de,xe){const ne=l.attributes,ge=Y.attributes;let ie=0;const K=de.getAttributes();for(const me in K)if(K[me].location>=0){const z=ne[me];let te=ge[me];if(te===void 0&&(me==="instanceMatrix"&&G.instanceMatrix&&(te=G.instanceMatrix),me==="instanceColor"&&G.instanceColor&&(te=G.instanceColor)),z===void 0||z.attribute!==te||te&&z.data!==te.data)return!0;ie++}return l.attributesNum!==ie||l.index!==xe}function M(G,Y,de,xe){const ne={},ge=Y.attributes;let ie=0;const K=de.getAttributes();for(const me in K)if(K[me].location>=0){let z=ge[me];z===void 0&&(me==="instanceMatrix"&&G.instanceMatrix&&(z=G.instanceMatrix),me==="instanceColor"&&G.instanceColor&&(z=G.instanceColor));const te={};te.attribute=z,z&&z.data&&(te.data=z.data),ne[me]=te,ie++}l.attributes=ne,l.attributesNum=ie,l.index=xe}function R(){const G=l.newAttributes;for(let Y=0,de=G.length;Y<de;Y++)G[Y]=0}function x(G){S(G,0)}function S(G,Y){const de=l.newAttributes,xe=l.enabledAttributes,ne=l.attributeDivisors;de[G]=1,xe[G]===0&&(i.enableVertexAttribArray(G),xe[G]=1),ne[G]!==Y&&(i.vertexAttribDivisor(G,Y),ne[G]=Y)}function N(){const G=l.newAttributes,Y=l.enabledAttributes;for(let de=0,xe=Y.length;de<xe;de++)Y[de]!==G[de]&&(i.disableVertexAttribArray(de),Y[de]=0)}function D(G,Y,de,xe,ne,ge,ie){ie===!0?i.vertexAttribIPointer(G,Y,de,ne,ge):i.vertexAttribPointer(G,Y,de,xe,ne,ge)}function T(G,Y,de,xe){R();const ne=xe.attributes,ge=de.getAttributes(),ie=Y.defaultAttributeValues;for(const K in ge){const me=ge[K];if(me.location>=0){let ce=ne[K];if(ce===void 0&&(K==="instanceMatrix"&&G.instanceMatrix&&(ce=G.instanceMatrix),K==="instanceColor"&&G.instanceColor&&(ce=G.instanceColor)),ce!==void 0){const z=ce.normalized,te=ce.itemSize,je=e.get(ce);if(je===void 0)continue;const ot=je.buffer,tt=je.type,re=je.bytesPerElement,Ee=tt===i.INT||tt===i.UNSIGNED_INT||ce.gpuType===fh;if(ce.isInterleavedBufferAttribute){const Se=ce.data,Xe=Se.stride,nt=ce.offset;if(Se.isInstancedInterleavedBuffer){for(let Ke=0;Ke<me.locationSize;Ke++)S(me.location+Ke,Se.meshPerAttribute);G.isInstancedMesh!==!0&&xe._maxInstanceCount===void 0&&(xe._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ke=0;Ke<me.locationSize;Ke++)x(me.location+Ke);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Ke=0;Ke<me.locationSize;Ke++)D(me.location+Ke,te/me.locationSize,tt,z,Xe*re,(nt+te/me.locationSize*Ke)*re,Ee)}else{if(ce.isInstancedBufferAttribute){for(let Se=0;Se<me.locationSize;Se++)S(me.location+Se,ce.meshPerAttribute);G.isInstancedMesh!==!0&&xe._maxInstanceCount===void 0&&(xe._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Se=0;Se<me.locationSize;Se++)x(me.location+Se);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Se=0;Se<me.locationSize;Se++)D(me.location+Se,te/me.locationSize,tt,z,te*re,te/me.locationSize*Se*re,Ee)}}else if(ie!==void 0){const z=ie[K];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(me.location,z);break;case 3:i.vertexAttrib3fv(me.location,z);break;case 4:i.vertexAttrib4fv(me.location,z);break;default:i.vertexAttrib1fv(me.location,z)}}}}N()}function U(){L();for(const G in s){const Y=s[G];for(const de in Y){const xe=Y[de];for(const ne in xe){const ge=xe[ne];for(const ie in ge)v(ge[ie].object),delete ge[ie];delete xe[ne]}}delete s[G]}}function I(G){if(s[G.id]===void 0)return;const Y=s[G.id];for(const de in Y){const xe=Y[de];for(const ne in xe){const ge=xe[ne];for(const ie in ge)v(ge[ie].object),delete ge[ie];delete xe[ne]}}delete s[G.id]}function k(G){for(const Y in s){const de=s[Y];for(const xe in de){const ne=de[xe];if(ne[G.id]===void 0)continue;const ge=ne[G.id];for(const ie in ge)v(ge[ie].object),delete ge[ie];delete ne[G.id]}}}function b(G){for(const Y in s){const de=s[Y],xe=G.isInstancedMesh===!0?G.id:0,ne=de[xe];if(ne!==void 0){for(const ge in ne){const ie=ne[ge];for(const K in ie)v(ie[K].object),delete ie[K];delete ne[ge]}delete de[xe],Object.keys(de).length===0&&delete s[Y]}}}function L(){H(),c=!0,l!==a&&(l=a,p(l.object))}function H(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:L,resetDefaultState:H,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfObject:b,releaseStatesOfProgram:k,initAttributes:R,enableAttribute:x,disableUnusedAttributes:N}}function lw(i,e,t){let s;function a(h){s=h}function l(h,p){i.drawArrays(s,h,p),t.update(p,s,1)}function c(h,p,v){v!==0&&(i.drawArraysInstanced(s,h,p,v),t.update(p,s,v))}function d(h,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,h,0,p,0,v);let g=0;for(let y=0;y<v;y++)g+=p[y];t.update(g,s,1)}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function cw(i,e,t,s){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(k){return!(k!==sr&&s.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(k){const b=k===zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==Ni&&s.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==pr&&!b)}function h(k){if(k==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const v=h(p);v!==p&&(xt("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const _=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&g===!1&&xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const y=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),S=i.getParameter(i.MAX_VERTEX_ATTRIBS),N=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:M,maxTextureSize:R,maxCubemapSize:x,maxAttributes:S,maxVertexUniforms:N,maxVaryings:D,maxFragmentUniforms:T,maxSamples:U,samples:I}}function uw(i){const e=this;let t=null,s=0,a=!1,l=!1;const c=new Ir,d=new Tt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){const y=_.length!==0||g||s!==0||a;return a=g,s=_.length,y},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,g){t=v(_,g,0)},this.setState=function(_,g,y){const M=_.clippingPlanes,R=_.clipIntersection,x=_.clipShadows,S=i.get(_);if(!a||M===null||M.length===0||l&&!x)l?v(null):p();else{const N=l?0:s,D=N*4;let T=S.clippingState||null;h.value=T,T=v(M,g,D,y);for(let U=0;U!==D;++U)T[U]=t[U];S.clippingState=T,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=N}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(_,g,y,M){const R=_!==null?_.length:0;let x=null;if(R!==0){if(x=h.value,M!==!0||x===null){const S=y+R*4,N=g.matrixWorldInverse;d.getNormalMatrix(N),(x===null||x.length<S)&&(x=new Float32Array(S));for(let D=0,T=y;D!==R;++D,T+=4)c.copy(_[D]).applyMatrix4(N,d),c.normal.toArray(x,T),x[T+3]=c.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,x}}const hs=4,rg=[.125,.215,.35,.446,.526,.582],zs=20,dw=256,Eo=new Rh,sg=new Mt;let Qd=null,ef=0,tf=0,nf=!1;const fw=new V;class ag{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,s=.1,a=100,l={}){const{size:c=256,position:d=fw}=l;Qd=this._renderer.getRenderTarget(),ef=this._renderer.getActiveCubeFace(),tf=this._renderer.getActiveMipmapLevel(),nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,s,a,h,d),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Qd,ef,tf),this._renderer.xr.enabled=nf,e.scissorTest=!1,Pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===Oa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qd=this._renderer.getRenderTarget(),ef=this._renderer.getActiveCubeFace(),tf=this._renderer.getActiveMipmapLevel(),nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:zr,format:sr,colorSpace:Lc,depthBuffer:!1},a=og(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=og(e,t,s);const{_lodMax:l}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=hw(l)),this._blurMaterial=mw(l,e,t),this._ggxMaterial=pw(l,e,t)}return a}_compileMaterial(e){const t=new st(new Pn,e);this._renderer.compile(t,Eo)}_sceneToCubeUV(e,t,s,a,l){const h=new Ri(90,1,t,s),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,y=_.toneMapping;_.getClearColor(sg),_.toneMapping=gr,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(a),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new st(new fi,new nr({name:"PMREM.Background",side:wi,depthWrite:!1,depthTest:!1})));const R=this._backgroundBox,x=R.material;let S=!1;const N=e.background;N?N.isColor&&(x.color.copy(N),e.background=null,S=!0):(x.color.copy(sg),S=!0);for(let D=0;D<6;D++){const T=D%3;T===0?(h.up.set(0,p[D],0),h.position.set(l.x,l.y,l.z),h.lookAt(l.x+v[D],l.y,l.z)):T===1?(h.up.set(0,0,p[D]),h.position.set(l.x,l.y,l.z),h.lookAt(l.x,l.y+v[D],l.z)):(h.up.set(0,p[D],0),h.position.set(l.x,l.y,l.z),h.lookAt(l.x,l.y,l.z+v[D]));const U=this._cubeSize;Pa(a,T*U,D>2?U:0,U,U),_.setRenderTarget(a),S&&_.render(R,h),_.render(e,h)}_.toneMapping=y,_.autoClear=g,e.background=N}_textureToCubeUV(e,t){const s=this._renderer,a=e.mapping===Ws||e.mapping===Oa;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=cg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lg());const l=a?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=l;const d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;Pa(t,0,0,3*h,2*h),s.setRenderTarget(t),s.render(c,Eo)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let l=1;l<a;l++)this._applyGGXFilter(e,l-1,l);t.autoClear=s}_applyGGXFilter(e,t,s){const a=this._renderer,l=this._pingPongRenderTarget,c=this._ggxMaterial,d=this._lodMeshes[s];d.material=c;const h=c.uniforms,p=s/(this._lodMeshes.length-1),v=t/(this._lodMeshes.length-1),_=Math.sqrt(p*p-v*v),g=0+p*1.25,y=_*g,{_lodMax:M}=this,R=this._sizeLods[s],x=3*R*(s>M-hs?s-M+hs:0),S=4*(this._cubeSize-R);h.envMap.value=e.texture,h.roughness.value=y,h.mipInt.value=M-t,Pa(l,x,S,3*R,2*R),a.setRenderTarget(l),a.render(d,Eo),h.envMap.value=l.texture,h.roughness.value=0,h.mipInt.value=M-s,Pa(e,x,S,3*R,2*R),a.setRenderTarget(e),a.render(d,Eo)}_blur(e,t,s,a,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,s,a,"latitudinal",l),this._halfBlur(c,e,s,s,a,"longitudinal",l)}_halfBlur(e,t,s,a,l,c,d){const h=this._renderer,p=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&jt("blur direction must be either latitudinal or longitudinal!");const v=3,_=this._lodMeshes[a];_.material=p;const g=p.uniforms,y=this._sizeLods[s]-1,M=isFinite(l)?Math.PI/(2*y):2*Math.PI/(2*zs-1),R=l/M,x=isFinite(l)?1+Math.floor(v*R):zs;x>zs&&xt(`sigmaRadians, ${l}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${zs}`);const S=[];let N=0;for(let k=0;k<zs;++k){const b=k/R,L=Math.exp(-b*b/2);S.push(L),k===0?N+=L:k<x&&(N+=2*L)}for(let k=0;k<S.length;k++)S[k]=S[k]/N;g.envMap.value=e.texture,g.samples.value=x,g.weights.value=S,g.latitudinal.value=c==="latitudinal",d&&(g.poleAxis.value=d);const{_lodMax:D}=this;g.dTheta.value=M,g.mipInt.value=D-s;const T=this._sizeLods[a],U=3*T*(a>D-hs?a-D+hs:0),I=4*(this._cubeSize-T);Pa(t,U,I,3*T,2*T),h.setRenderTarget(t),h.render(_,Eo)}}function hw(i){const e=[],t=[],s=[];let a=i;const l=i-hs+1+rg.length;for(let c=0;c<l;c++){const d=Math.pow(2,a);e.push(d);let h=1/d;c>i-hs?h=rg[c-i+hs-1]:c===0&&(h=0),t.push(h);const p=1/(d-2),v=-p,_=1+p,g=[v,v,_,v,_,_,v,v,_,_,v,_],y=6,M=6,R=3,x=2,S=1,N=new Float32Array(R*M*y),D=new Float32Array(x*M*y),T=new Float32Array(S*M*y);for(let I=0;I<y;I++){const k=I%3*2/3-1,b=I>2?0:-1,L=[k,b,0,k+2/3,b,0,k+2/3,b+1,0,k,b,0,k+2/3,b+1,0,k,b+1,0];N.set(L,R*M*I),D.set(g,x*M*I);const H=[I,I,I,I,I,I];T.set(H,S*M*I)}const U=new Pn;U.setAttribute("position",new hi(N,R)),U.setAttribute("uv",new hi(D,x)),U.setAttribute("faceIndex",new hi(T,S)),s.push(new st(U,null)),a>hs&&a--}return{lodMeshes:s,sizeLods:e,sigmas:t}}function og(i,e,t){const s=new vr(i,e,t);return s.texture.mapping=Bc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Pa(i,e,t,s,a){i.viewport.set(e,t,s,a),i.scissor.set(e,t,s,a)}function pw(i,e,t){return new _r({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:dw,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Fr,depthTest:!1,depthWrite:!1})}function mw(i,e,t){const s=new Float32Array(zs),a=new V(0,1,0);return new _r({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fr,depthTest:!1,depthWrite:!1})}function lg(){return new _r({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Fr,depthTest:!1,depthWrite:!1})}function cg(){return new _r({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fr,depthTest:!1,depthWrite:!1})}function Hc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class mv extends vr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},a=[s,s,s,s,s,s];this.texture=new Qg(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new fi(5,5,5),l=new _r({name:"CubemapFromEquirect",uniforms:Ba(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:wi,blending:Fr});l.uniforms.tEquirect.value=t;const c=new st(a,l),d=t.minFilter;return t.minFilter===Vs&&(t.minFilter=ri),new _1(1,10,this).update(e,c),t.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,s=!0,a=!0){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,s,a);e.setRenderTarget(l)}}function gw(i){let e=new WeakMap,t=new WeakMap,s=null;function a(g,y=!1){return g==null?null:y?c(g):l(g)}function l(g){if(g&&g.isTexture){const y=g.mapping;if(y===wd||y===Ed)if(e.has(g)){const M=e.get(g).texture;return d(M,g.mapping)}else{const M=g.image;if(M&&M.height>0){const R=new mv(M.height);return R.fromEquirectangularTexture(i,g),e.set(g,R),g.addEventListener("dispose",p),d(R.texture,g.mapping)}else return null}}return g}function c(g){if(g&&g.isTexture){const y=g.mapping,M=y===wd||y===Ed,R=y===Ws||y===Oa;if(M||R){let x=t.get(g);const S=x!==void 0?x.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==S)return s===null&&(s=new ag(i)),x=M?s.fromEquirectangular(g,x):s.fromCubemap(g,x),x.texture.pmremVersion=g.pmremVersion,t.set(g,x),x.texture;if(x!==void 0)return x.texture;{const N=g.image;return M&&N&&N.height>0||R&&N&&h(N)?(s===null&&(s=new ag(i)),x=M?s.fromEquirectangular(g):s.fromCubemap(g),x.texture.pmremVersion=g.pmremVersion,t.set(g,x),g.addEventListener("dispose",v),x.texture):null}}}return g}function d(g,y){return y===wd?g.mapping=Ws:y===Ed&&(g.mapping=Oa),g}function h(g){let y=0;const M=6;for(let R=0;R<M;R++)g[R]!==void 0&&y++;return y===M}function p(g){const y=g.target;y.removeEventListener("dispose",p);const M=e.get(y);M!==void 0&&(e.delete(y),M.dispose())}function v(g){const y=g.target;y.removeEventListener("dispose",v);const M=t.get(y);M!==void 0&&(t.delete(y),M.dispose())}function _(){e=new WeakMap,t=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:a,dispose:_}}function vw(i){const e={};function t(s){if(e[s]!==void 0)return e[s];const a=i.getExtension(s);return e[s]=a,a}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const a=t(s);return a===null&&Da("WebGLRenderer: "+s+" extension not supported."),a}}}function xw(i,e,t,s){const a={},l=new WeakMap;function c(_){const g=_.target;g.index!==null&&e.remove(g.index);for(const M in g.attributes)e.remove(g.attributes[M]);g.removeEventListener("dispose",c),delete a[g.id];const y=l.get(g);y&&(e.remove(y),l.delete(g)),s.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function d(_,g){return a[g.id]===!0||(g.addEventListener("dispose",c),a[g.id]=!0,t.memory.geometries++),g}function h(_){const g=_.attributes;for(const y in g)e.update(g[y],i.ARRAY_BUFFER)}function p(_){const g=[],y=_.index,M=_.attributes.position;let R=0;if(M===void 0)return;if(y!==null){const N=y.array;R=y.version;for(let D=0,T=N.length;D<T;D+=3){const U=N[D+0],I=N[D+1],k=N[D+2];g.push(U,I,I,k,k,U)}}else{const N=M.array;R=M.version;for(let D=0,T=N.length/3-1;D<T;D+=3){const U=D+0,I=D+1,k=D+2;g.push(U,I,I,k,k,U)}}const x=new(M.count>=65535?Jg:Kg)(g,1);x.version=R;const S=l.get(_);S&&e.remove(S),l.set(_,x)}function v(_){const g=l.get(_);if(g){const y=_.index;y!==null&&g.version<y.version&&p(_)}else p(_);return l.get(_)}return{get:d,update:h,getWireframeAttribute:v}}function _w(i,e,t){let s;function a(_){s=_}let l,c;function d(_){l=_.type,c=_.bytesPerElement}function h(_,g){i.drawElements(s,g,l,_*c),t.update(g,s,1)}function p(_,g,y){y!==0&&(i.drawElementsInstanced(s,g,l,_*c,y),t.update(g,s,y))}function v(_,g,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,g,0,l,_,0,y);let R=0;for(let x=0;x<y;x++)R+=g[x];t.update(R,s,1)}this.setMode=a,this.setIndex=d,this.render=h,this.renderInstances=p,this.renderMultiDraw=v}function yw(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,c,d){switch(t.calls++,c){case i.TRIANGLES:t.triangles+=d*(l/3);break;case i.LINES:t.lines+=d*(l/2);break;case i.LINE_STRIP:t.lines+=d*(l-1);break;case i.LINE_LOOP:t.lines+=d*l;break;case i.POINTS:t.points+=d*l;break;default:jt("WebGLInfo: Unknown draw mode:",c);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:s}}function Sw(i,e,t){const s=new WeakMap,a=new wn;function l(c,d,h){const p=c.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let g=s.get(d);if(g===void 0||g.count!==_){let H=function(){b.dispose(),s.delete(d),d.removeEventListener("dispose",H)};var y=H;g!==void 0&&g.texture.dispose();const M=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],N=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let T=0;M===!0&&(T=1),R===!0&&(T=2),x===!0&&(T=3);let U=d.attributes.position.count*T,I=1;U>e.maxTextureSize&&(I=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const k=new Float32Array(U*I*4*_),b=new qg(k,U,I,_);b.type=pr,b.needsUpdate=!0;const L=T*4;for(let G=0;G<_;G++){const Y=S[G],de=N[G],xe=D[G],ne=U*I*4*G;for(let ge=0;ge<Y.count;ge++){const ie=ge*L;M===!0&&(a.fromBufferAttribute(Y,ge),k[ne+ie+0]=a.x,k[ne+ie+1]=a.y,k[ne+ie+2]=a.z,k[ne+ie+3]=0),R===!0&&(a.fromBufferAttribute(de,ge),k[ne+ie+4]=a.x,k[ne+ie+5]=a.y,k[ne+ie+6]=a.z,k[ne+ie+7]=0),x===!0&&(a.fromBufferAttribute(xe,ge),k[ne+ie+8]=a.x,k[ne+ie+9]=a.y,k[ne+ie+10]=a.z,k[ne+ie+11]=xe.itemSize===4?a.w:1)}}g={count:_,texture:b,size:new He(U,I)},s.set(d,g),d.addEventListener("dispose",H)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",c.morphTexture,t);else{let M=0;for(let x=0;x<p.length;x++)M+=p[x];const R=d.morphTargetsRelative?1:1-M;h.getUniforms().setValue(i,"morphTargetBaseInfluence",R),h.getUniforms().setValue(i,"morphTargetInfluences",p)}h.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:l}}function Mw(i,e,t,s,a){let l=new WeakMap;function c(p){const v=a.render.frame,_=p.geometry,g=e.get(p,_);if(l.get(g)!==v&&(e.update(g),l.set(g,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==v&&(t.update(p.instanceMatrix,i.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,i.ARRAY_BUFFER),l.set(p,v))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==v&&(y.update(),l.set(y,v))}return g}function d(){l=new WeakMap}function h(p){const v=p.target;v.removeEventListener("dispose",h),s.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:c,dispose:d}}const ww={[dh]:"LINEAR_TONE_MAPPING",[Ig]:"REINHARD_TONE_MAPPING",[Ug]:"CINEON_TONE_MAPPING",[Fg]:"ACES_FILMIC_TONE_MAPPING",[kg]:"AGX_TONE_MAPPING",[zg]:"NEUTRAL_TONE_MAPPING",[Og]:"CUSTOM_TONE_MAPPING"};function Ew(i,e,t,s,a,l){const c=new vr(e,t,{type:i,depthBuffer:a,stencilBuffer:l,samples:s?4:0,depthTexture:a?new ka(e,t):void 0}),d=new vr(e,t,{type:zr,depthBuffer:!1,stencilBuffer:!1}),h=new Pn;h.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new sn([0,2,0,0,2,0],2));const p=new u1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new st(h,p),_=new Rh(-1,1,1,-1,0,1);let g=null,y=null,M=!1,R,x=null,S=[],N=!1;this.setSize=function(D,T){c.setSize(D,T),d.setSize(D,T);for(let U=0;U<S.length;U++){const I=S[U];I.setSize&&I.setSize(D,T)}},this.setEffects=function(D){S=D,N=S.length>0&&S[0].isRenderPass===!0;const T=c.width,U=c.height;for(let I=0;I<S.length;I++){const k=S[I];k.setSize&&k.setSize(T,U)}},this.begin=function(D,T){if(M||D.toneMapping===gr&&S.length===0)return!1;if(x=T,T!==null){const U=T.width,I=T.height;(c.width!==U||c.height!==I)&&this.setSize(U,I)}return N===!1&&D.setRenderTarget(c),R=D.toneMapping,D.toneMapping=gr,!0},this.hasRenderPass=function(){return N},this.end=function(D,T){D.toneMapping=R,M=!0;let U=c,I=d;for(let k=0;k<S.length;k++){const b=S[k];if(b.enabled!==!1&&(b.render(D,I,U,T),b.needsSwap!==!1)){const L=U;U=I,I=L}}if(g!==D.outputColorSpace||y!==D.toneMapping){g=D.outputColorSpace,y=D.toneMapping,p.defines={},Ht.getTransfer(g)===ln&&(p.defines.SRGB_TRANSFER="");const k=ww[y];k&&(p.defines[k]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=U.texture,D.setRenderTarget(x),D.render(v,_),x=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){c.depthTexture&&c.depthTexture.dispose(),c.dispose(),d.dispose(),h.dispose(),p.dispose()}}const gv=new pi,ah=new ka(1,1),vv=new qg,xv=new uy,_v=new Qg,ug=[],dg=[],fg=new Float32Array(16),hg=new Float32Array(9),pg=new Float32Array(4);function Va(i,e,t){const s=i[0];if(s<=0||s>0)return i;const a=e*t;let l=ug[a];if(l===void 0&&(l=new Float32Array(a),ug[a]=l),e!==0){s.toArray(l,0);for(let c=1,d=0;c!==e;++c)d+=t,i[c].toArray(l,d)}return l}function zn(i,e){if(i.length!==e.length)return!1;for(let t=0,s=i.length;t<s;t++)if(i[t]!==e[t])return!1;return!0}function Bn(i,e){for(let t=0,s=e.length;t<s;t++)i[t]=e[t]}function Gc(i,e){let t=dg[e];t===void 0&&(t=new Int32Array(e),dg[e]=t);for(let s=0;s!==e;++s)t[s]=i.allocateTextureUnit();return t}function bw(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;i.uniform2fv(this.addr,e),Bn(t,e)}}function Aw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zn(t,e))return;i.uniform3fv(this.addr,e),Bn(t,e)}}function Cw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;i.uniform4fv(this.addr,e),Bn(t,e)}}function Pw(i,e){const t=this.cache,s=e.elements;if(s===void 0){if(zn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bn(t,e)}else{if(zn(t,s))return;pg.set(s),i.uniformMatrix2fv(this.addr,!1,pg),Bn(t,s)}}function Rw(i,e){const t=this.cache,s=e.elements;if(s===void 0){if(zn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bn(t,e)}else{if(zn(t,s))return;hg.set(s),i.uniformMatrix3fv(this.addr,!1,hg),Bn(t,s)}}function Nw(i,e){const t=this.cache,s=e.elements;if(s===void 0){if(zn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bn(t,e)}else{if(zn(t,s))return;fg.set(s),i.uniformMatrix4fv(this.addr,!1,fg),Bn(t,s)}}function Lw(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;i.uniform2iv(this.addr,e),Bn(t,e)}}function Iw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;i.uniform3iv(this.addr,e),Bn(t,e)}}function Uw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;i.uniform4iv(this.addr,e),Bn(t,e)}}function Fw(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ow(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;i.uniform2uiv(this.addr,e),Bn(t,e)}}function kw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;i.uniform3uiv(this.addr,e),Bn(t,e)}}function zw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;i.uniform4uiv(this.addr,e),Bn(t,e)}}function Bw(i,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(i.uniform1i(this.addr,a),s[0]=a);let l;this.type===i.SAMPLER_2D_SHADOW?(ah.compareFunction=t.isReversedDepthBuffer()?_h:xh,l=ah):l=gv,t.setTexture2D(e||l,a)}function Vw(i,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(i.uniform1i(this.addr,a),s[0]=a),t.setTexture3D(e||xv,a)}function Hw(i,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(i.uniform1i(this.addr,a),s[0]=a),t.setTextureCube(e||_v,a)}function Gw(i,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(i.uniform1i(this.addr,a),s[0]=a),t.setTexture2DArray(e||vv,a)}function Ww(i){switch(i){case 5126:return bw;case 35664:return Tw;case 35665:return Aw;case 35666:return Cw;case 35674:return Pw;case 35675:return Rw;case 35676:return Nw;case 5124:case 35670:return Lw;case 35667:case 35671:return Dw;case 35668:case 35672:return Iw;case 35669:case 35673:return Uw;case 5125:return Fw;case 36294:return Ow;case 36295:return kw;case 36296:return zw;case 35678:case 36198:case 36298:case 36306:case 35682:return Bw;case 35679:case 36299:case 36307:return Vw;case 35680:case 36300:case 36308:case 36293:return Hw;case 36289:case 36303:case 36311:case 36292:return Gw}}function Xw(i,e){i.uniform1fv(this.addr,e)}function jw(i,e){const t=Va(e,this.size,2);i.uniform2fv(this.addr,t)}function Yw(i,e){const t=Va(e,this.size,3);i.uniform3fv(this.addr,t)}function $w(i,e){const t=Va(e,this.size,4);i.uniform4fv(this.addr,t)}function qw(i,e){const t=Va(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zw(i,e){const t=Va(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kw(i,e){const t=Va(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jw(i,e){i.uniform1iv(this.addr,e)}function Qw(i,e){i.uniform2iv(this.addr,e)}function eE(i,e){i.uniform3iv(this.addr,e)}function tE(i,e){i.uniform4iv(this.addr,e)}function nE(i,e){i.uniform1uiv(this.addr,e)}function iE(i,e){i.uniform2uiv(this.addr,e)}function rE(i,e){i.uniform3uiv(this.addr,e)}function sE(i,e){i.uniform4uiv(this.addr,e)}function aE(i,e,t){const s=this.cache,a=e.length,l=Gc(t,a);zn(s,l)||(i.uniform1iv(this.addr,l),Bn(s,l));let c;this.type===i.SAMPLER_2D_SHADOW?c=ah:c=gv;for(let d=0;d!==a;++d)t.setTexture2D(e[d]||c,l[d])}function oE(i,e,t){const s=this.cache,a=e.length,l=Gc(t,a);zn(s,l)||(i.uniform1iv(this.addr,l),Bn(s,l));for(let c=0;c!==a;++c)t.setTexture3D(e[c]||xv,l[c])}function lE(i,e,t){const s=this.cache,a=e.length,l=Gc(t,a);zn(s,l)||(i.uniform1iv(this.addr,l),Bn(s,l));for(let c=0;c!==a;++c)t.setTextureCube(e[c]||_v,l[c])}function cE(i,e,t){const s=this.cache,a=e.length,l=Gc(t,a);zn(s,l)||(i.uniform1iv(this.addr,l),Bn(s,l));for(let c=0;c!==a;++c)t.setTexture2DArray(e[c]||vv,l[c])}function uE(i){switch(i){case 5126:return Xw;case 35664:return jw;case 35665:return Yw;case 35666:return $w;case 35674:return qw;case 35675:return Zw;case 35676:return Kw;case 5124:case 35670:return Jw;case 35667:case 35671:return Qw;case 35668:case 35672:return eE;case 35669:case 35673:return tE;case 5125:return nE;case 36294:return iE;case 36295:return rE;case 36296:return sE;case 35678:case 36198:case 36298:case 36306:case 35682:return aE;case 35679:case 36299:case 36307:return oE;case 35680:case 36300:case 36308:case 36293:return lE;case 36289:case 36303:case 36311:case 36292:return cE}}class dE{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=Ww(t.type)}}class fE{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uE(t.type)}}class hE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const a=this.seq;for(let l=0,c=a.length;l!==c;++l){const d=a[l];d.setValue(e,t[d.id],s)}}}const rf=/(\w+)(\])?(\[|\.)?/g;function mg(i,e){i.seq.push(e),i.map[e.id]=e}function pE(i,e,t){const s=i.name,a=s.length;for(rf.lastIndex=0;;){const l=rf.exec(s),c=rf.lastIndex;let d=l[1];const h=l[2]==="]",p=l[3];if(h&&(d=d|0),p===void 0||p==="["&&c+2===a){mg(t,p===void 0?new dE(d,i,e):new fE(d,i,e));break}else{let _=t.map[d];_===void 0&&(_=new hE(d),mg(t,_)),t=_}}}class Cc{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<s;++c){const d=e.getActiveUniform(t,c),h=e.getUniformLocation(t,d.name);pE(d,h,this)}const a=[],l=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(c):l.push(c);a.length>0&&(this.seq=a.concat(l))}setValue(e,t,s,a){const l=this.map[t];l!==void 0&&l.setValue(e,s,a)}setOptional(e,t,s){const a=t[s];a!==void 0&&this.setValue(e,s,a)}static upload(e,t,s,a){for(let l=0,c=t.length;l!==c;++l){const d=t[l],h=s[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,a)}}static seqWithValue(e,t){const s=[];for(let a=0,l=e.length;a!==l;++a){const c=e[a];c.id in t&&s.push(c)}return s}}function gg(i,e,t){const s=i.createShader(e);return i.shaderSource(s,t),i.compileShader(s),s}const mE=37297;let gE=0;function vE(i,e){const t=i.split(`
`),s=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=a;c<l;c++){const d=c+1;s.push(`${d===e?">":" "} ${d}: ${t[c]}`)}return s.join(`
`)}const vg=new Tt;function xE(i){Ht._getMatrix(vg,Ht.workingColorSpace,i);const e=`mat3( ${vg.elements.map(t=>t.toFixed(4))} )`;switch(Ht.getTransfer(i)){case Dc:return[e,"LinearTransferOETF"];case ln:return[e,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xg(i,e,t){const s=i.getShaderParameter(e,i.COMPILE_STATUS),l=(i.getShaderInfoLog(e)||"").trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return t.toUpperCase()+`

`+l+`

`+vE(i.getShaderSource(e),d)}else return l}function _E(i,e){const t=xE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const yE={[dh]:"Linear",[Ig]:"Reinhard",[Ug]:"Cineon",[Fg]:"ACESFilmic",[kg]:"AgX",[zg]:"Neutral",[Og]:"Custom"};function SE(i,e){const t=yE[e];return t===void 0?(xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _c=new V;function ME(){Ht.getLuminanceCoefficients(_c);const i=_c.x.toFixed(4),e=_c.y.toFixed(4),t=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function EE(i){const e=[];for(const t in i){const s=i[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function bE(i,e){const t={},s=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<s;a++){const l=i.getActiveAttrib(e,a),c=l.name;let d=1;l.type===i.FLOAT_MAT2&&(d=2),l.type===i.FLOAT_MAT3&&(d=3),l.type===i.FLOAT_MAT4&&(d=4),t[c]={type:l.type,location:i.getAttribLocation(e,c),locationSize:d}}return t}function Co(i){return i!==""}function _g(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const TE=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(i){return i.replace(TE,CE)}const AE=new Map;function CE(i,e){let t=Lt[e];if(t===void 0){const s=AE.get(e);if(s!==void 0)t=Lt[s],xt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return oh(t)}const PE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sg(i){return i.replace(PE,RE)}function RE(i,e,t,s){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Mg(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const NE={[wc]:"SHADOWMAP_TYPE_PCF",[To]:"SHADOWMAP_TYPE_VSM"};function LE(i){return NE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const DE={[Ws]:"ENVMAP_TYPE_CUBE",[Oa]:"ENVMAP_TYPE_CUBE",[Bc]:"ENVMAP_TYPE_CUBE_UV"};function IE(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":DE[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const UE={[Oa]:"ENVMAP_MODE_REFRACTION"};function FE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":UE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const OE={[zc]:"ENVMAP_BLENDING_MULTIPLY",[C_]:"ENVMAP_BLENDING_MIX",[P_]:"ENVMAP_BLENDING_ADD"};function kE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":OE[i.combine]||"ENVMAP_BLENDING_NONE"}function zE(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function BE(i,e,t,s){const a=i.getContext(),l=t.defines;let c=t.vertexShader,d=t.fragmentShader;const h=LE(t),p=IE(t),v=FE(t),_=kE(t),g=zE(t),y=wE(t),M=EE(l),R=a.createProgram();let x,S,N=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Co).join(`
`),x.length>0&&(x+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Co).join(`
`),S.length>0&&(S+=`
`)):(x=[Mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),S=[Mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",t.envMap?"#define "+_:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gr?"#define TONE_MAPPING":"",t.toneMapping!==gr?Lt.tonemapping_pars_fragment:"",t.toneMapping!==gr?SE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,_E("linearToOutputTexel",t.outputColorSpace),ME(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),c=oh(c),c=_g(c,t),c=yg(c,t),d=oh(d),d=_g(d,t),d=yg(d,t),c=Sg(c),d=Sg(d),t.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,x=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,S=["#define varying in",t.glslVersion===p0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===p0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const D=N+x+c,T=N+S+d,U=gg(a,a.VERTEX_SHADER,D),I=gg(a,a.FRAGMENT_SHADER,T);a.attachShader(R,U),a.attachShader(R,I),t.index0AttributeName!==void 0?a.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(R,0,"position"),a.linkProgram(R);function k(G){if(i.debug.checkShaderErrors){const Y=a.getProgramInfoLog(R)||"",de=a.getShaderInfoLog(U)||"",xe=a.getShaderInfoLog(I)||"",ne=Y.trim(),ge=de.trim(),ie=xe.trim();let K=!0,me=!0;if(a.getProgramParameter(R,a.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,R,U,I);else{const ce=xg(a,U,"vertex"),z=xg(a,I,"fragment");jt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(R,a.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+ne+`
`+ce+`
`+z)}else ne!==""?xt("WebGLProgram: Program Info Log:",ne):(ge===""||ie==="")&&(me=!1);me&&(G.diagnostics={runnable:K,programLog:ne,vertexShader:{log:ge,prefix:x},fragmentShader:{log:ie,prefix:S}})}a.deleteShader(U),a.deleteShader(I),b=new Cc(a,R),L=bE(a,R)}let b;this.getUniforms=function(){return b===void 0&&k(this),b};let L;this.getAttributes=function(){return L===void 0&&k(this),L};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=a.getProgramParameter(R,mE)),H},this.destroy=function(){s.releaseStatesOfProgram(this),a.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gE++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=U,this.fragmentShader=I,this}let VE=0;class HE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,s){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new GE(e),t.set(e,s)),s}}class GE{constructor(e){this.id=VE++,this.code=e,this.usedTimes=0}}function WE(i){return i===Xs||i===Pc||i===Rc}function XE(i,e,t,s,a,l){const c=new Mh,d=new HE,h=new Set,p=[],v=new Map,_=s.logarithmicDepthBuffer;let g=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(b){return h.add(b),b===0?"uv":`uv${b}`}function R(b,L,H,G,Y,de){const xe=G.fog,ne=Y.geometry,ge=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?G.environment:null,ie=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,K=e.get(b.envMap||ge,ie),me=K&&K.mapping===Bc?K.image.height:null,ce=y[b.type];b.precision!==null&&(g=s.getMaxPrecision(b.precision),g!==b.precision&&xt("WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const z=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,te=z!==void 0?z.length:0;let je=0;ne.morphAttributes.position!==void 0&&(je=1),ne.morphAttributes.normal!==void 0&&(je=2),ne.morphAttributes.color!==void 0&&(je=3);let ot,tt,re,Ee;if(ce){const Ze=hr[ce];ot=Ze.vertexShader,tt=Ze.fragmentShader}else{ot=b.vertexShader,tt=b.fragmentShader;const Ze=d.getVertexShaderStage(b),$t=d.getFragmentShaderStage(b);d.update(b,Ze,$t),re=Ze.id,Ee=$t.id}const Se=i.getRenderTarget(),Xe=i.state.buffers.depth.getReversed(),nt=Y.isInstancedMesh===!0,Ke=Y.isBatchedMesh===!0,Gt=!!b.map,_t=!!b.matcap,wt=!!K,It=!!b.aoMap,bt=!!b.lightMap,Kt=!!b.bumpMap&&b.wireframe===!1,an=!!b.normalMap,Wt=!!b.displacementMap,Yt=!!b.emissiveMap,Ot=!!b.metalnessMap,nn=!!b.roughnessMap,$=b.anisotropy>0,bn=b.clearcoat>0,kt=b.dispersion>0,O=b.iridescence>0,w=b.sheen>0,ee=b.transmission>0,oe=$&&!!b.anisotropyMap,he=bn&&!!b.clearcoatMap,Ce=bn&&!!b.clearcoatNormalMap,Re=bn&&!!b.clearcoatRoughnessMap,ve=O&&!!b.iridescenceMap,X=O&&!!b.iridescenceThicknessMap,be=w&&!!b.sheenColorMap,We=w&&!!b.sheenRoughnessMap,Oe=!!b.specularMap,De=!!b.specularColorMap,Qe=!!b.specularIntensityMap,at=ee&&!!b.transmissionMap,ht=ee&&!!b.thicknessMap,j=!!b.gradientMap,Ie=!!b.alphaMap,ye=b.alphaTest>0,ke=!!b.alphaHash,Ue=!!b.extensions;let Me=gr;b.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(Me=i.toneMapping);const et={shaderID:ce,shaderType:b.type,shaderName:b.name,vertexShader:ot,fragmentShader:tt,defines:b.defines,customVertexShaderID:re,customFragmentShaderID:Ee,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:Ke,batchingColor:Ke&&Y._colorsTexture!==null,instancing:nt,instancingColor:nt&&Y.instanceColor!==null,instancingMorph:nt&&Y.morphTexture!==null,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:_t,envMap:wt,envMapMode:wt&&K.mapping,envMapCubeUVHeight:me,aoMap:It,lightMap:bt,bumpMap:Kt,normalMap:an,displacementMap:Wt,emissiveMap:Yt,normalMapObjectSpace:an&&b.normalMapType===L_,normalMapTangentSpace:an&&b.normalMapType===Nc,packedNormalMap:an&&b.normalMapType===Nc&&WE(b.normalMap.format),metalnessMap:Ot,roughnessMap:nn,anisotropy:$,anisotropyMap:oe,clearcoat:bn,clearcoatMap:he,clearcoatNormalMap:Ce,clearcoatRoughnessMap:Re,dispersion:kt,iridescence:O,iridescenceMap:ve,iridescenceThicknessMap:X,sheen:w,sheenColorMap:be,sheenRoughnessMap:We,specularMap:Oe,specularColorMap:De,specularIntensityMap:Qe,transmission:ee,transmissionMap:at,thicknessMap:ht,gradientMap:j,opaque:b.transparent===!1&&b.blending===La&&b.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ye,alphaHash:ke,combine:b.combine,mapUv:Gt&&M(b.map.channel),aoMapUv:It&&M(b.aoMap.channel),lightMapUv:bt&&M(b.lightMap.channel),bumpMapUv:Kt&&M(b.bumpMap.channel),normalMapUv:an&&M(b.normalMap.channel),displacementMapUv:Wt&&M(b.displacementMap.channel),emissiveMapUv:Yt&&M(b.emissiveMap.channel),metalnessMapUv:Ot&&M(b.metalnessMap.channel),roughnessMapUv:nn&&M(b.roughnessMap.channel),anisotropyMapUv:oe&&M(b.anisotropyMap.channel),clearcoatMapUv:he&&M(b.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&M(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&M(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&M(b.iridescenceMap.channel),iridescenceThicknessMapUv:X&&M(b.iridescenceThicknessMap.channel),sheenColorMapUv:be&&M(b.sheenColorMap.channel),sheenRoughnessMapUv:We&&M(b.sheenRoughnessMap.channel),specularMapUv:Oe&&M(b.specularMap.channel),specularColorMapUv:De&&M(b.specularColorMap.channel),specularIntensityMapUv:Qe&&M(b.specularIntensityMap.channel),transmissionMapUv:at&&M(b.transmissionMap.channel),thicknessMapUv:ht&&M(b.thicknessMap.channel),alphaMapUv:Ie&&M(b.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(an||$),vertexNormals:!!ne.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ne.attributes.uv&&(Gt||Ie),fog:!!xe,useFog:b.fog===!0,fogExp2:!!xe&&xe.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||ne.attributes.normal===void 0&&an===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Xe,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:ne.attributes.position!==void 0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:je,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numLightProbeGrids:de.length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&Ht.getTransfer(b.map.colorSpace)===ln,decodeVideoTextureEmissive:Yt&&b.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(b.emissiveMap.colorSpace)===ln,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ir,flipSided:b.side===wi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ue&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&b.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return et.vertexUv1s=h.has(1),et.vertexUv2s=h.has(2),et.vertexUv3s=h.has(3),h.clear(),et}function x(b){const L=[];if(b.shaderID?L.push(b.shaderID):(L.push(b.customVertexShaderID),L.push(b.customFragmentShaderID)),b.defines!==void 0)for(const H in b.defines)L.push(H),L.push(b.defines[H]);return b.isRawShaderMaterial===!1&&(S(L,b),N(L,b),L.push(i.outputColorSpace)),L.push(b.customProgramCacheKey),L.join()}function S(b,L){b.push(L.precision),b.push(L.outputColorSpace),b.push(L.envMapMode),b.push(L.envMapCubeUVHeight),b.push(L.mapUv),b.push(L.alphaMapUv),b.push(L.lightMapUv),b.push(L.aoMapUv),b.push(L.bumpMapUv),b.push(L.normalMapUv),b.push(L.displacementMapUv),b.push(L.emissiveMapUv),b.push(L.metalnessMapUv),b.push(L.roughnessMapUv),b.push(L.anisotropyMapUv),b.push(L.clearcoatMapUv),b.push(L.clearcoatNormalMapUv),b.push(L.clearcoatRoughnessMapUv),b.push(L.iridescenceMapUv),b.push(L.iridescenceThicknessMapUv),b.push(L.sheenColorMapUv),b.push(L.sheenRoughnessMapUv),b.push(L.specularMapUv),b.push(L.specularColorMapUv),b.push(L.specularIntensityMapUv),b.push(L.transmissionMapUv),b.push(L.thicknessMapUv),b.push(L.combine),b.push(L.fogExp2),b.push(L.sizeAttenuation),b.push(L.morphTargetsCount),b.push(L.morphAttributeCount),b.push(L.numDirLights),b.push(L.numPointLights),b.push(L.numSpotLights),b.push(L.numSpotLightMaps),b.push(L.numHemiLights),b.push(L.numRectAreaLights),b.push(L.numDirLightShadows),b.push(L.numPointLightShadows),b.push(L.numSpotLightShadows),b.push(L.numSpotLightShadowsWithMaps),b.push(L.numLightProbes),b.push(L.shadowMapType),b.push(L.toneMapping),b.push(L.numClippingPlanes),b.push(L.numClipIntersection),b.push(L.depthPacking)}function N(b,L){c.disableAll(),L.instancing&&c.enable(0),L.instancingColor&&c.enable(1),L.instancingMorph&&c.enable(2),L.matcap&&c.enable(3),L.envMap&&c.enable(4),L.normalMapObjectSpace&&c.enable(5),L.normalMapTangentSpace&&c.enable(6),L.clearcoat&&c.enable(7),L.iridescence&&c.enable(8),L.alphaTest&&c.enable(9),L.vertexColors&&c.enable(10),L.vertexAlphas&&c.enable(11),L.vertexUv1s&&c.enable(12),L.vertexUv2s&&c.enable(13),L.vertexUv3s&&c.enable(14),L.vertexTangents&&c.enable(15),L.anisotropy&&c.enable(16),L.alphaHash&&c.enable(17),L.batching&&c.enable(18),L.dispersion&&c.enable(19),L.batchingColor&&c.enable(20),L.gradientMap&&c.enable(21),L.packedNormalMap&&c.enable(22),L.vertexNormals&&c.enable(23),b.push(c.mask),c.disableAll(),L.fog&&c.enable(0),L.useFog&&c.enable(1),L.flatShading&&c.enable(2),L.logarithmicDepthBuffer&&c.enable(3),L.reversedDepthBuffer&&c.enable(4),L.skinning&&c.enable(5),L.morphTargets&&c.enable(6),L.morphNormals&&c.enable(7),L.morphColors&&c.enable(8),L.premultipliedAlpha&&c.enable(9),L.shadowMapEnabled&&c.enable(10),L.doubleSided&&c.enable(11),L.flipSided&&c.enable(12),L.useDepthPacking&&c.enable(13),L.dithering&&c.enable(14),L.transmission&&c.enable(15),L.sheen&&c.enable(16),L.opaque&&c.enable(17),L.pointsUvs&&c.enable(18),L.decodeVideoTexture&&c.enable(19),L.decodeVideoTextureEmissive&&c.enable(20),L.alphaToCoverage&&c.enable(21),L.numLightProbeGrids>0&&c.enable(22),L.hasPositionAttribute&&c.enable(23),b.push(c.mask)}function D(b){const L=y[b.type];let H;if(L){const G=hr[L];H=o1.clone(G.uniforms)}else H=b.uniforms;return H}function T(b,L){let H=v.get(L);return H!==void 0?++H.usedTimes:(H=new BE(i,L,b,a),p.push(H),v.set(L,H)),H}function U(b){if(--b.usedTimes===0){const L=p.indexOf(b);p[L]=p[p.length-1],p.pop(),v.delete(b.cacheKey),b.destroy()}}function I(b){d.remove(b)}function k(){d.dispose()}return{getParameters:R,getProgramCacheKey:x,getUniforms:D,acquireProgram:T,releaseProgram:U,releaseShaderCache:I,programs:p,dispose:k}}function jE(){let i=new WeakMap;function e(c){return i.has(c)}function t(c){let d=i.get(c);return d===void 0&&(d={},i.set(c,d)),d}function s(c){i.delete(c)}function a(c,d,h){i.get(c)[d]=h}function l(){i=new WeakMap}return{has:e,get:t,remove:s,update:a,dispose:l}}function YE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function wg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Eg(){const i=[];let e=0;const t=[],s=[],a=[];function l(){e=0,t.length=0,s.length=0,a.length=0}function c(g){let y=0;return g.isInstancedMesh&&(y+=2),g.isSkinnedMesh&&(y+=1),y}function d(g,y,M,R,x,S){let N=i[e];return N===void 0?(N={id:g.id,object:g,geometry:y,material:M,materialVariant:c(g),groupOrder:R,renderOrder:g.renderOrder,z:x,group:S},i[e]=N):(N.id=g.id,N.object=g,N.geometry=y,N.material=M,N.materialVariant=c(g),N.groupOrder=R,N.renderOrder=g.renderOrder,N.z=x,N.group=S),e++,N}function h(g,y,M,R,x,S){const N=d(g,y,M,R,x,S);M.transmission>0?s.push(N):M.transparent===!0?a.push(N):t.push(N)}function p(g,y,M,R,x,S){const N=d(g,y,M,R,x,S);M.transmission>0?s.unshift(N):M.transparent===!0?a.unshift(N):t.unshift(N)}function v(g,y,M){t.length>1&&t.sort(g||YE),s.length>1&&s.sort(y||wg),a.length>1&&a.sort(y||wg),M&&(t.reverse(),s.reverse(),a.reverse())}function _(){for(let g=e,y=i.length;g<y;g++){const M=i[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:s,transparent:a,init:l,push:h,unshift:p,finish:_,sort:v}}function $E(){let i=new WeakMap;function e(s,a){const l=i.get(s);let c;return l===void 0?(c=new Eg,i.set(s,[c])):a>=l.length?(c=new Eg,l.push(c)):c=l[a],c}function t(){i=new WeakMap}return{get:e,dispose:t}}function qE(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Mt};break;case"SpotLight":t={position:new V,direction:new V,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function ZE(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let KE=0;function JE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function QE(i){const e=new qE,t=ZE(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new V);const a=new V,l=new mn,c=new mn;function d(p){let v=0,_=0,g=0;for(let L=0;L<9;L++)s.probe[L].set(0,0,0);let y=0,M=0,R=0,x=0,S=0,N=0,D=0,T=0,U=0,I=0,k=0;p.sort(JE);for(let L=0,H=p.length;L<H;L++){const G=p[L],Y=G.color,de=G.intensity,xe=G.distance;let ne=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Xs?ne=G.shadow.map.texture:ne=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)v+=Y.r*de,_+=Y.g*de,g+=Y.b*de;else if(G.isLightProbe){for(let ge=0;ge<9;ge++)s.probe[ge].addScaledVector(G.sh.coefficients[ge],de);k++}else if(G.isDirectionalLight){const ge=e.get(G);if(ge.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ie=G.shadow,K=t.get(G);K.shadowIntensity=ie.intensity,K.shadowBias=ie.bias,K.shadowNormalBias=ie.normalBias,K.shadowRadius=ie.radius,K.shadowMapSize=ie.mapSize,s.directionalShadow[y]=K,s.directionalShadowMap[y]=ne,s.directionalShadowMatrix[y]=G.shadow.matrix,N++}s.directional[y]=ge,y++}else if(G.isSpotLight){const ge=e.get(G);ge.position.setFromMatrixPosition(G.matrixWorld),ge.color.copy(Y).multiplyScalar(de),ge.distance=xe,ge.coneCos=Math.cos(G.angle),ge.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ge.decay=G.decay,s.spot[R]=ge;const ie=G.shadow;if(G.map&&(s.spotLightMap[U]=G.map,U++,ie.updateMatrices(G),G.castShadow&&I++),s.spotLightMatrix[R]=ie.matrix,G.castShadow){const K=t.get(G);K.shadowIntensity=ie.intensity,K.shadowBias=ie.bias,K.shadowNormalBias=ie.normalBias,K.shadowRadius=ie.radius,K.shadowMapSize=ie.mapSize,s.spotShadow[R]=K,s.spotShadowMap[R]=ne,T++}R++}else if(G.isRectAreaLight){const ge=e.get(G);ge.color.copy(Y).multiplyScalar(de),ge.halfWidth.set(G.width*.5,0,0),ge.halfHeight.set(0,G.height*.5,0),s.rectArea[x]=ge,x++}else if(G.isPointLight){const ge=e.get(G);if(ge.color.copy(G.color).multiplyScalar(G.intensity),ge.distance=G.distance,ge.decay=G.decay,G.castShadow){const ie=G.shadow,K=t.get(G);K.shadowIntensity=ie.intensity,K.shadowBias=ie.bias,K.shadowNormalBias=ie.normalBias,K.shadowRadius=ie.radius,K.shadowMapSize=ie.mapSize,K.shadowCameraNear=ie.camera.near,K.shadowCameraFar=ie.camera.far,s.pointShadow[M]=K,s.pointShadowMap[M]=ne,s.pointShadowMatrix[M]=G.shadow.matrix,D++}s.point[M]=ge,M++}else if(G.isHemisphereLight){const ge=e.get(G);ge.skyColor.copy(G.color).multiplyScalar(de),ge.groundColor.copy(G.groundColor).multiplyScalar(de),s.hemi[S]=ge,S++}}x>0&&(i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=qe.LTC_FLOAT_1,s.rectAreaLTC2=qe.LTC_FLOAT_2):(s.rectAreaLTC1=qe.LTC_HALF_1,s.rectAreaLTC2=qe.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=_,s.ambient[2]=g;const b=s.hash;(b.directionalLength!==y||b.pointLength!==M||b.spotLength!==R||b.rectAreaLength!==x||b.hemiLength!==S||b.numDirectionalShadows!==N||b.numPointShadows!==D||b.numSpotShadows!==T||b.numSpotMaps!==U||b.numLightProbes!==k)&&(s.directional.length=y,s.spot.length=R,s.rectArea.length=x,s.point.length=M,s.hemi.length=S,s.directionalShadow.length=N,s.directionalShadowMap.length=N,s.pointShadow.length=D,s.pointShadowMap.length=D,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=N,s.pointShadowMatrix.length=D,s.spotLightMatrix.length=T+U-I,s.spotLightMap.length=U,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=k,b.directionalLength=y,b.pointLength=M,b.spotLength=R,b.rectAreaLength=x,b.hemiLength=S,b.numDirectionalShadows=N,b.numPointShadows=D,b.numSpotShadows=T,b.numSpotMaps=U,b.numLightProbes=k,s.version=KE++)}function h(p,v){let _=0,g=0,y=0,M=0,R=0;const x=v.matrixWorldInverse;for(let S=0,N=p.length;S<N;S++){const D=p[S];if(D.isDirectionalLight){const T=s.directional[_];T.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(x),_++}else if(D.isSpotLight){const T=s.spot[y];T.position.setFromMatrixPosition(D.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(x),y++}else if(D.isRectAreaLight){const T=s.rectArea[M];T.position.setFromMatrixPosition(D.matrixWorld),T.position.applyMatrix4(x),c.identity(),l.copy(D.matrixWorld),l.premultiply(x),c.extractRotation(l),T.halfWidth.set(D.width*.5,0,0),T.halfHeight.set(0,D.height*.5,0),T.halfWidth.applyMatrix4(c),T.halfHeight.applyMatrix4(c),M++}else if(D.isPointLight){const T=s.point[g];T.position.setFromMatrixPosition(D.matrixWorld),T.position.applyMatrix4(x),g++}else if(D.isHemisphereLight){const T=s.hemi[R];T.direction.setFromMatrixPosition(D.matrixWorld),T.direction.transformDirection(x),R++}}}return{setup:d,setupView:h,state:s}}function bg(i){const e=new QE(i),t=[],s=[],a=[];function l(g){_.camera=g,t.length=0,s.length=0,a.length=0}function c(g){t.push(g)}function d(g){s.push(g)}function h(g){a.push(g)}function p(){e.setup(t)}function v(g){e.setupView(t,g)}const _={lightsArray:t,shadowsArray:s,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:_,setupLights:p,setupLightsView:v,pushLight:c,pushShadow:d,pushLightProbeGrid:h}}function eb(i){let e=new WeakMap;function t(a,l=0){const c=e.get(a);let d;return c===void 0?(d=new bg(i),e.set(a,[d])):l>=c.length?(d=new bg(i),c.push(d)):d=c[l],d}function s(){e=new WeakMap}return{get:t,dispose:s}}const tb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nb=`uniform sampler2D shadow_pass;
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
}`,ib=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],rb=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Tg=new mn,bo=new V,sf=new V;function sb(i,e,t){let s=new Eh;const a=new He,l=new He,c=new wn,d=new d1,h=new f1,p={},v=t.maxTextureSize,_={[kr]:wi,[wi]:kr,[ir]:ir},g=new _r({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:tb,fragmentShader:nb}),y=g.clone();y.defines.HORIZONTAL_PASS=1;const M=new Pn;M.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new st(M,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wc;let S=this.type;this.render=function(I,k,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;this.type===Dg&&(xt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=wc);const L=i.getRenderTarget(),H=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Fr),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const de=S!==this.type;de&&k.traverse(function(xe){xe.material&&(Array.isArray(xe.material)?xe.material.forEach(ne=>ne.needsUpdate=!0):xe.material.needsUpdate=!0)});for(let xe=0,ne=I.length;xe<ne;xe++){const ge=I[xe],ie=ge.shadow;if(ie===void 0){xt("WebGLShadowMap:",ge,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;a.copy(ie.mapSize);const K=ie.getFrameExtents();a.multiply(K),l.copy(ie.mapSize),(a.x>v||a.y>v)&&(a.x>v&&(l.x=Math.floor(v/K.x),a.x=l.x*K.x,ie.mapSize.x=l.x),a.y>v&&(l.y=Math.floor(v/K.y),a.y=l.y*K.y,ie.mapSize.y=l.y));const me=i.state.buffers.depth.getReversed();if(ie.camera._reversedDepth=me,ie.map===null||de===!0){if(ie.map!==null&&(ie.map.depthTexture!==null&&(ie.map.depthTexture.dispose(),ie.map.depthTexture=null),ie.map.dispose()),this.type===To){if(ge.isPointLight){xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ie.map=new vr(a.x,a.y,{format:Xs,type:zr,minFilter:ri,magFilter:ri,generateMipmaps:!1}),ie.map.texture.name=ge.name+".shadowMap",ie.map.depthTexture=new ka(a.x,a.y,pr),ie.map.depthTexture.name=ge.name+".shadowMapDepth",ie.map.depthTexture.format=Br,ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=$n,ie.map.depthTexture.magFilter=$n}else ge.isPointLight?(ie.map=new mv(a.x),ie.map.depthTexture=new Cy(a.x,xr)):(ie.map=new vr(a.x,a.y),ie.map.depthTexture=new ka(a.x,a.y,xr)),ie.map.depthTexture.name=ge.name+".shadowMap",ie.map.depthTexture.format=Br,this.type===wc?(ie.map.depthTexture.compareFunction=me?_h:xh,ie.map.depthTexture.minFilter=ri,ie.map.depthTexture.magFilter=ri):(ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=$n,ie.map.depthTexture.magFilter=$n);ie.camera.updateProjectionMatrix()}const ce=ie.map.isWebGLCubeRenderTarget?6:1;for(let z=0;z<ce;z++){if(ie.map.isWebGLCubeRenderTarget)i.setRenderTarget(ie.map,z),i.clear();else{z===0&&(i.setRenderTarget(ie.map),i.clear());const te=ie.getViewport(z);c.set(l.x*te.x,l.y*te.y,l.x*te.z,l.y*te.w),Y.viewport(c)}if(ge.isPointLight){const te=ie.camera,je=ie.matrix,ot=ge.distance||te.far;ot!==te.far&&(te.far=ot,te.updateProjectionMatrix()),bo.setFromMatrixPosition(ge.matrixWorld),te.position.copy(bo),sf.copy(te.position),sf.add(ib[z]),te.up.copy(rb[z]),te.lookAt(sf),te.updateMatrixWorld(),je.makeTranslation(-bo.x,-bo.y,-bo.z),Tg.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),ie._frustum.setFromProjectionMatrix(Tg,te.coordinateSystem,te.reversedDepth)}else ie.updateMatrices(ge);s=ie.getFrustum(),T(k,b,ie.camera,ge,this.type)}ie.isPointLightShadow!==!0&&this.type===To&&N(ie,b),ie.needsUpdate=!1}S=this.type,x.needsUpdate=!1,i.setRenderTarget(L,H,G)};function N(I,k){const b=e.update(R);g.defines.VSM_SAMPLES!==I.blurSamples&&(g.defines.VSM_SAMPLES=I.blurSamples,y.defines.VSM_SAMPLES=I.blurSamples,g.needsUpdate=!0,y.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new vr(a.x,a.y,{format:Xs,type:zr})),g.uniforms.shadow_pass.value=I.map.depthTexture,g.uniforms.resolution.value=I.mapSize,g.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(k,null,b,g,R,null),y.uniforms.shadow_pass.value=I.mapPass.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(k,null,b,y,R,null)}function D(I,k,b,L){let H=null;const G=b.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(G!==void 0)H=G;else if(H=b.isPointLight===!0?h:d,i.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){const Y=H.uuid,de=k.uuid;let xe=p[Y];xe===void 0&&(xe={},p[Y]=xe);let ne=xe[de];ne===void 0&&(ne=H.clone(),xe[de]=ne,k.addEventListener("dispose",U)),H=ne}if(H.visible=k.visible,H.wireframe=k.wireframe,L===To?H.side=k.shadowSide!==null?k.shadowSide:k.side:H.side=k.shadowSide!==null?k.shadowSide:_[k.side],H.alphaMap=k.alphaMap,H.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,H.map=k.map,H.clipShadows=k.clipShadows,H.clippingPlanes=k.clippingPlanes,H.clipIntersection=k.clipIntersection,H.displacementMap=k.displacementMap,H.displacementScale=k.displacementScale,H.displacementBias=k.displacementBias,H.wireframeLinewidth=k.wireframeLinewidth,H.linewidth=k.linewidth,b.isPointLight===!0&&H.isMeshDistanceMaterial===!0){const Y=i.properties.get(H);Y.light=b}return H}function T(I,k,b,L,H){if(I.visible===!1)return;if(I.layers.test(k.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&H===To)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,I.matrixWorld);const de=e.update(I),xe=I.material;if(Array.isArray(xe)){const ne=de.groups;for(let ge=0,ie=ne.length;ge<ie;ge++){const K=ne[ge],me=xe[K.materialIndex];if(me&&me.visible){const ce=D(I,me,L,H);I.onBeforeShadow(i,I,k,b,de,ce,K),i.renderBufferDirect(b,null,de,ce,I,K),I.onAfterShadow(i,I,k,b,de,ce,K)}}}else if(xe.visible){const ne=D(I,xe,L,H);I.onBeforeShadow(i,I,k,b,de,ne,null),i.renderBufferDirect(b,null,de,ne,I,null),I.onAfterShadow(i,I,k,b,de,ne,null)}}const Y=I.children;for(let de=0,xe=Y.length;de<xe;de++)T(Y[de],k,b,L,H)}function U(I){I.target.removeEventListener("dispose",U);for(const b in p){const L=p[b],H=I.target.uuid;H in L&&(L[H].dispose(),delete L[H])}}}function ab(i,e){function t(){let j=!1;const Ie=new wn;let ye=null;const ke=new wn(0,0,0,0);return{setMask:function(Ue){ye!==Ue&&!j&&(i.colorMask(Ue,Ue,Ue,Ue),ye=Ue)},setLocked:function(Ue){j=Ue},setClear:function(Ue,Me,et,Ze,$t){$t===!0&&(Ue*=Ze,Me*=Ze,et*=Ze),Ie.set(Ue,Me,et,Ze),ke.equals(Ie)===!1&&(i.clearColor(Ue,Me,et,Ze),ke.copy(Ie))},reset:function(){j=!1,ye=null,ke.set(-1,0,0,0)}}}function s(){let j=!1,Ie=!1,ye=null,ke=null,Ue=null;return{setReversed:function(Me){if(Ie!==Me){const et=e.get("EXT_clip_control");Me?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),Ie=Me;const Ze=Ue;Ue=null,this.setClear(Ze)}},getReversed:function(){return Ie},setTest:function(Me){Me?Se(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(Me){ye!==Me&&!j&&(i.depthMask(Me),ye=Me)},setFunc:function(Me){if(Ie&&(Me=H_[Me]),ke!==Me){switch(Me){case pf:i.depthFunc(i.NEVER);break;case mf:i.depthFunc(i.ALWAYS);break;case gf:i.depthFunc(i.LESS);break;case Fa:i.depthFunc(i.LEQUAL);break;case vf:i.depthFunc(i.EQUAL);break;case xf:i.depthFunc(i.GEQUAL);break;case _f:i.depthFunc(i.GREATER);break;case yf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ke=Me}},setLocked:function(Me){j=Me},setClear:function(Me){Ue!==Me&&(Ue=Me,Ie&&(Me=1-Me),i.clearDepth(Me))},reset:function(){j=!1,ye=null,ke=null,Ue=null,Ie=!1}}}function a(){let j=!1,Ie=null,ye=null,ke=null,Ue=null,Me=null,et=null,Ze=null,$t=null;return{setTest:function(Bt){j||(Bt?Se(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(Bt){Ie!==Bt&&!j&&(i.stencilMask(Bt),Ie=Bt)},setFunc:function(Bt,fn,Xn){(ye!==Bt||ke!==fn||Ue!==Xn)&&(i.stencilFunc(Bt,fn,Xn),ye=Bt,ke=fn,Ue=Xn)},setOp:function(Bt,fn,Xn){(Me!==Bt||et!==fn||Ze!==Xn)&&(i.stencilOp(Bt,fn,Xn),Me=Bt,et=fn,Ze=Xn)},setLocked:function(Bt){j=Bt},setClear:function(Bt){$t!==Bt&&(i.clearStencil(Bt),$t=Bt)},reset:function(){j=!1,Ie=null,ye=null,ke=null,Ue=null,Me=null,et=null,Ze=null,$t=null}}}const l=new t,c=new s,d=new a,h=new WeakMap,p=new WeakMap;let v={},_={},g={},y=new WeakMap,M=[],R=null,x=!1,S=null,N=null,D=null,T=null,U=null,I=null,k=null,b=new Mt(0,0,0),L=0,H=!1,G=null,Y=null,de=null,xe=null,ne=null;const ge=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,K=0;const me=i.getParameter(i.VERSION);me.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(me)[1]),ie=K>=1):me.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(me)[1]),ie=K>=2);let ce=null,z={};const te=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),ot=new wn().fromArray(te),tt=new wn().fromArray(je);function re(j,Ie,ye,ke){const Ue=new Uint8Array(4),Me=i.createTexture();i.bindTexture(j,Me),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<ye;et++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(Ie+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return Me}const Ee={};Ee[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),d.setClear(0),Se(i.DEPTH_TEST),c.setFunc(Fa),Kt(!1),an(c0),Se(i.CULL_FACE),It(Fr);function Se(j){v[j]!==!0&&(i.enable(j),v[j]=!0)}function Xe(j){v[j]!==!1&&(i.disable(j),v[j]=!1)}function nt(j,Ie){return g[j]!==Ie?(i.bindFramebuffer(j,Ie),g[j]=Ie,j===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=Ie),j===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function Ke(j,Ie){let ye=M,ke=!1;if(j){ye=y.get(Ie),ye===void 0&&(ye=[],y.set(Ie,ye));const Ue=j.textures;if(ye.length!==Ue.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,et=Ue.length;Me<et;Me++)ye[Me]=i.COLOR_ATTACHMENT0+Me;ye.length=Ue.length,ke=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,ke=!0);ke&&i.drawBuffers(ye)}function Gt(j){return R!==j?(i.useProgram(j),R=j,!0):!1}const _t={[Os]:i.FUNC_ADD,[d_]:i.FUNC_SUBTRACT,[f_]:i.FUNC_REVERSE_SUBTRACT};_t[h_]=i.MIN,_t[p_]=i.MAX;const wt={[m_]:i.ZERO,[g_]:i.ONE,[v_]:i.SRC_COLOR,[ff]:i.SRC_ALPHA,[w_]:i.SRC_ALPHA_SATURATE,[S_]:i.DST_COLOR,[__]:i.DST_ALPHA,[x_]:i.ONE_MINUS_SRC_COLOR,[hf]:i.ONE_MINUS_SRC_ALPHA,[M_]:i.ONE_MINUS_DST_COLOR,[y_]:i.ONE_MINUS_DST_ALPHA,[E_]:i.CONSTANT_COLOR,[b_]:i.ONE_MINUS_CONSTANT_COLOR,[T_]:i.CONSTANT_ALPHA,[A_]:i.ONE_MINUS_CONSTANT_ALPHA};function It(j,Ie,ye,ke,Ue,Me,et,Ze,$t,Bt){if(j===Fr){x===!0&&(Xe(i.BLEND),x=!1);return}if(x===!1&&(Se(i.BLEND),x=!0),j!==u_){if(j!==S||Bt!==H){if((N!==Os||U!==Os)&&(i.blendEquation(i.FUNC_ADD),N=Os,U=Os),Bt)switch(j){case La:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case df:i.blendFunc(i.ONE,i.ONE);break;case u0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case d0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",j);break}else switch(j){case La:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case df:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case u0:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case d0:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",j);break}D=null,T=null,I=null,k=null,b.set(0,0,0),L=0,S=j,H=Bt}return}Ue=Ue||Ie,Me=Me||ye,et=et||ke,(Ie!==N||Ue!==U)&&(i.blendEquationSeparate(_t[Ie],_t[Ue]),N=Ie,U=Ue),(ye!==D||ke!==T||Me!==I||et!==k)&&(i.blendFuncSeparate(wt[ye],wt[ke],wt[Me],wt[et]),D=ye,T=ke,I=Me,k=et),(Ze.equals(b)===!1||$t!==L)&&(i.blendColor(Ze.r,Ze.g,Ze.b,$t),b.copy(Ze),L=$t),S=j,H=!1}function bt(j,Ie){j.side===ir?Xe(i.CULL_FACE):Se(i.CULL_FACE);let ye=j.side===wi;Ie&&(ye=!ye),Kt(ye),j.blending===La&&j.transparent===!1?It(Fr):It(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),c.setFunc(j.depthFunc),c.setTest(j.depthTest),c.setMask(j.depthWrite),l.setMask(j.colorWrite);const ke=j.stencilWrite;d.setTest(ke),ke&&(d.setMask(j.stencilWriteMask),d.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),d.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Yt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(j){G!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),G=j)}function an(j){j!==l_?(Se(i.CULL_FACE),j!==Y&&(j===c0?i.cullFace(i.BACK):j===c_?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),Y=j}function Wt(j){j!==de&&(ie&&i.lineWidth(j),de=j)}function Yt(j,Ie,ye){j?(Se(i.POLYGON_OFFSET_FILL),(xe!==Ie||ne!==ye)&&(xe=Ie,ne=ye,c.getReversed()&&(Ie=-Ie),i.polygonOffset(Ie,ye))):Xe(i.POLYGON_OFFSET_FILL)}function Ot(j){j?Se(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function nn(j){j===void 0&&(j=i.TEXTURE0+ge-1),ce!==j&&(i.activeTexture(j),ce=j)}function $(j,Ie,ye){ye===void 0&&(ce===null?ye=i.TEXTURE0+ge-1:ye=ce);let ke=z[ye];ke===void 0&&(ke={type:void 0,texture:void 0},z[ye]=ke),(ke.type!==j||ke.texture!==Ie)&&(ce!==ye&&(i.activeTexture(ye),ce=ye),i.bindTexture(j,Ie||Ee[j]),ke.type=j,ke.texture=Ie)}function bn(){const j=z[ce];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(j){jt("WebGLState:",j)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(j){jt("WebGLState:",j)}}function w(){try{i.texSubImage2D(...arguments)}catch(j){jt("WebGLState:",j)}}function ee(){try{i.texSubImage3D(...arguments)}catch(j){jt("WebGLState:",j)}}function oe(){try{i.compressedTexSubImage2D(...arguments)}catch(j){jt("WebGLState:",j)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(j){jt("WebGLState:",j)}}function Ce(){try{i.texStorage2D(...arguments)}catch(j){jt("WebGLState:",j)}}function Re(){try{i.texStorage3D(...arguments)}catch(j){jt("WebGLState:",j)}}function ve(){try{i.texImage2D(...arguments)}catch(j){jt("WebGLState:",j)}}function X(){try{i.texImage3D(...arguments)}catch(j){jt("WebGLState:",j)}}function be(j){return _[j]!==void 0?_[j]:i.getParameter(j)}function We(j,Ie){_[j]!==Ie&&(i.pixelStorei(j,Ie),_[j]=Ie)}function Oe(j){ot.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),ot.copy(j))}function De(j){tt.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),tt.copy(j))}function Qe(j,Ie){let ye=p.get(Ie);ye===void 0&&(ye=new WeakMap,p.set(Ie,ye));let ke=ye.get(j);ke===void 0&&(ke=i.getUniformBlockIndex(Ie,j.name),ye.set(j,ke))}function at(j,Ie){const ke=p.get(Ie).get(j);h.get(Ie)!==ke&&(i.uniformBlockBinding(Ie,ke,j.__bindingPointIndex),h.set(Ie,ke))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),v={},_={},ce=null,z={},g={},y=new WeakMap,M=[],R=null,x=!1,S=null,N=null,D=null,T=null,U=null,I=null,k=null,b=new Mt(0,0,0),L=0,H=!1,G=null,Y=null,de=null,xe=null,ne=null,ot.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),l.reset(),c.reset(),d.reset()}return{buffers:{color:l,depth:c,stencil:d},enable:Se,disable:Xe,bindFramebuffer:nt,drawBuffers:Ke,useProgram:Gt,setBlending:It,setMaterial:bt,setFlipSided:Kt,setCullFace:an,setLineWidth:Wt,setPolygonOffset:Yt,setScissorTest:Ot,activeTexture:nn,bindTexture:$,unbindTexture:bn,compressedTexImage2D:kt,compressedTexImage3D:O,texImage2D:ve,texImage3D:X,pixelStorei:We,getParameter:be,updateUBOMapping:Qe,uniformBlockBinding:at,texStorage2D:Ce,texStorage3D:Re,texSubImage2D:w,texSubImage3D:ee,compressedTexSubImage2D:oe,compressedTexSubImage3D:he,scissor:Oe,viewport:De,reset:ht}}function ob(i,e,t,s,a,l,c){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new He,v=new WeakMap,_=new Set;let g;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function R(O,w){return M?new OffscreenCanvas(O,w):Ic("canvas")}function x(O,w,ee){let oe=1;const he=kt(O);if((he.width>ee||he.height>ee)&&(oe=ee/Math.max(he.width,he.height)),oe<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const Ce=Math.floor(oe*he.width),Re=Math.floor(oe*he.height);g===void 0&&(g=R(Ce,Re));const ve=w?R(Ce,Re):g;return ve.width=Ce,ve.height=Re,ve.getContext("2d").drawImage(O,0,0,Ce,Re),xt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ce+"x"+Re+")."),ve}else return"data"in O&&xt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),O;return O}function S(O){return O.generateMipmaps}function N(O){i.generateMipmap(O)}function D(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(O,w,ee,oe,he,Ce=!1){if(O!==null){if(i[O]!==void 0)return i[O];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Re;oe&&(Re=e.get("EXT_texture_norm16"),Re||xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=w;if(w===i.RED&&(ee===i.FLOAT&&(ve=i.R32F),ee===i.HALF_FLOAT&&(ve=i.R16F),ee===i.UNSIGNED_BYTE&&(ve=i.R8),ee===i.UNSIGNED_SHORT&&Re&&(ve=Re.R16_EXT),ee===i.SHORT&&Re&&(ve=Re.R16_SNORM_EXT)),w===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ve=i.R8UI),ee===i.UNSIGNED_SHORT&&(ve=i.R16UI),ee===i.UNSIGNED_INT&&(ve=i.R32UI),ee===i.BYTE&&(ve=i.R8I),ee===i.SHORT&&(ve=i.R16I),ee===i.INT&&(ve=i.R32I)),w===i.RG&&(ee===i.FLOAT&&(ve=i.RG32F),ee===i.HALF_FLOAT&&(ve=i.RG16F),ee===i.UNSIGNED_BYTE&&(ve=i.RG8),ee===i.UNSIGNED_SHORT&&Re&&(ve=Re.RG16_EXT),ee===i.SHORT&&Re&&(ve=Re.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ve=i.RG8UI),ee===i.UNSIGNED_SHORT&&(ve=i.RG16UI),ee===i.UNSIGNED_INT&&(ve=i.RG32UI),ee===i.BYTE&&(ve=i.RG8I),ee===i.SHORT&&(ve=i.RG16I),ee===i.INT&&(ve=i.RG32I)),w===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ve=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(ve=i.RGB16UI),ee===i.UNSIGNED_INT&&(ve=i.RGB32UI),ee===i.BYTE&&(ve=i.RGB8I),ee===i.SHORT&&(ve=i.RGB16I),ee===i.INT&&(ve=i.RGB32I)),w===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ve=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(ve=i.RGBA16UI),ee===i.UNSIGNED_INT&&(ve=i.RGBA32UI),ee===i.BYTE&&(ve=i.RGBA8I),ee===i.SHORT&&(ve=i.RGBA16I),ee===i.INT&&(ve=i.RGBA32I)),w===i.RGB&&(ee===i.UNSIGNED_SHORT&&Re&&(ve=Re.RGB16_EXT),ee===i.SHORT&&Re&&(ve=Re.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(ve=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(ve=i.R11F_G11F_B10F)),w===i.RGBA){const X=Ce?Dc:Ht.getTransfer(he);ee===i.FLOAT&&(ve=i.RGBA32F),ee===i.HALF_FLOAT&&(ve=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(ve=X===ln?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Re&&(ve=Re.RGBA16_EXT),ee===i.SHORT&&Re&&(ve=Re.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)}return(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function U(O,w){let ee;return O?w===null||w===xr||w===Fo?ee=i.DEPTH24_STENCIL8:w===pr?ee=i.DEPTH32F_STENCIL8:w===Uo&&(ee=i.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===xr||w===Fo?ee=i.DEPTH_COMPONENT24:w===pr?ee=i.DEPTH_COMPONENT32F:w===Uo&&(ee=i.DEPTH_COMPONENT16),ee}function I(O,w){return S(O)===!0||O.isFramebufferTexture&&O.minFilter!==$n&&O.minFilter!==ri?Math.log2(Math.max(w.width,w.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?w.mipmaps.length:1}function k(O){const w=O.target;w.removeEventListener("dispose",k),L(w),w.isVideoTexture&&v.delete(w),w.isHTMLTexture&&_.delete(w)}function b(O){const w=O.target;w.removeEventListener("dispose",b),G(w)}function L(O){const w=s.get(O);if(w.__webglInit===void 0)return;const ee=O.source,oe=y.get(ee);if(oe){const he=oe[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&H(O),Object.keys(oe).length===0&&y.delete(ee)}s.remove(O)}function H(O){const w=s.get(O);i.deleteTexture(w.__webglTexture);const ee=O.source,oe=y.get(ee);delete oe[w.__cacheKey],c.memory.textures--}function G(O){const w=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(w.__webglFramebuffer[oe]))for(let he=0;he<w.__webglFramebuffer[oe].length;he++)i.deleteFramebuffer(w.__webglFramebuffer[oe][he]);else i.deleteFramebuffer(w.__webglFramebuffer[oe]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[oe])}else{if(Array.isArray(w.__webglFramebuffer))for(let oe=0;oe<w.__webglFramebuffer.length;oe++)i.deleteFramebuffer(w.__webglFramebuffer[oe]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let oe=0;oe<w.__webglColorRenderbuffer.length;oe++)w.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[oe]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ee=O.textures;for(let oe=0,he=ee.length;oe<he;oe++){const Ce=s.get(ee[oe]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),c.memory.textures--),s.remove(ee[oe])}s.remove(O)}let Y=0;function de(){Y=0}function xe(){return Y}function ne(O){Y=O}function ge(){const O=Y;return O>=a.maxTextures&&xt("WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+a.maxTextures),Y+=1,O}function ie(O){const w=[];return w.push(O.wrapS),w.push(O.wrapT),w.push(O.wrapR||0),w.push(O.magFilter),w.push(O.minFilter),w.push(O.anisotropy),w.push(O.internalFormat),w.push(O.format),w.push(O.type),w.push(O.generateMipmaps),w.push(O.premultiplyAlpha),w.push(O.flipY),w.push(O.unpackAlignment),w.push(O.colorSpace),w.join()}function K(O,w){const ee=s.get(O);if(O.isVideoTexture&&$(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&ee.__version!==O.version){const oe=O.image;if(oe===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Xe(ee,O,w);return}}else O.isExternalTexture&&(ee.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+w)}function me(O,w){const ee=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ee.__version!==O.version){Xe(ee,O,w);return}else O.isExternalTexture&&(ee.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+w)}function ce(O,w){const ee=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ee.__version!==O.version){Xe(ee,O,w);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+w)}function z(O,w){const ee=s.get(O);if(O.isCubeDepthTexture!==!0&&O.version>0&&ee.__version!==O.version){nt(ee,O,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+w)}const te={[Sf]:i.REPEAT,[Ur]:i.CLAMP_TO_EDGE,[Mf]:i.MIRRORED_REPEAT},je={[$n]:i.NEAREST,[R_]:i.NEAREST_MIPMAP_NEAREST,[Xl]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[bd]:i.LINEAR_MIPMAP_NEAREST,[Vs]:i.LINEAR_MIPMAP_LINEAR},ot={[D_]:i.NEVER,[k_]:i.ALWAYS,[I_]:i.LESS,[xh]:i.LEQUAL,[U_]:i.EQUAL,[_h]:i.GEQUAL,[F_]:i.GREATER,[O_]:i.NOTEQUAL};function tt(O,w){if(w.type===pr&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ri||w.magFilter===bd||w.magFilter===Xl||w.magFilter===Vs||w.minFilter===ri||w.minFilter===bd||w.minFilter===Xl||w.minFilter===Vs)&&xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,te[w.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,te[w.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,te[w.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,je[w.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,je[w.minFilter]),w.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,ot[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$n||w.minFilter!==Xl&&w.minFilter!==Vs||w.type===pr&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||s.get(w).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,a.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy}}}function re(O,w){let ee=!1;O.__webglInit===void 0&&(O.__webglInit=!0,w.addEventListener("dispose",k));const oe=w.source;let he=y.get(oe);he===void 0&&(he={},y.set(oe,he));const Ce=ie(w);if(Ce!==O.__cacheKey){he[Ce]===void 0&&(he[Ce]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,ee=!0),he[Ce].usedTimes++;const Re=he[O.__cacheKey];Re!==void 0&&(he[O.__cacheKey].usedTimes--,Re.usedTimes===0&&H(w)),O.__cacheKey=Ce,O.__webglTexture=he[Ce].texture}return ee}function Ee(O,w,ee){return Math.floor(Math.floor(O/ee)/w)}function Se(O,w,ee,oe){const Ce=O.updateRanges;if(Ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,ee,oe,w.data);else{Ce.sort((We,Oe)=>We.start-Oe.start);let Re=0;for(let We=1;We<Ce.length;We++){const Oe=Ce[Re],De=Ce[We],Qe=Oe.start+Oe.count,at=Ee(De.start,w.width,4),ht=Ee(Oe.start,w.width,4);De.start<=Qe+1&&at===ht&&Ee(De.start+De.count-1,w.width,4)===at?Oe.count=Math.max(Oe.count,De.start+De.count-Oe.start):(++Re,Ce[Re]=De)}Ce.length=Re+1;const ve=t.getParameter(i.UNPACK_ROW_LENGTH),X=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let We=0,Oe=Ce.length;We<Oe;We++){const De=Ce[We],Qe=Math.floor(De.start/4),at=Math.ceil(De.count/4),ht=Qe%w.width,j=Math.floor(Qe/w.width),Ie=at,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),t.pixelStorei(i.UNPACK_SKIP_ROWS,j),t.texSubImage2D(i.TEXTURE_2D,0,ht,j,Ie,ye,ee,oe,w.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ve),t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function Xe(O,w,ee){let oe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(oe=i.TEXTURE_3D);const he=re(O,w),Ce=w.source;t.bindTexture(oe,O.__webglTexture,i.TEXTURE0+ee);const Re=s.get(Ce);if(Ce.version!==Re.__version||he===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ye=Ht.getPrimaries(Ht.workingColorSpace),ke=w.colorSpace===fs?null:Ht.getPrimaries(w.colorSpace),Ue=w.colorSpace===fs||ye===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let X=x(w.image,!1,a.maxTextureSize);X=bn(w,X);const be=l.convert(w.format,w.colorSpace),We=l.convert(w.type);let Oe=T(w.internalFormat,be,We,w.normalized,w.colorSpace,w.isVideoTexture);tt(oe,w);let De;const Qe=w.mipmaps,at=w.isVideoTexture!==!0,ht=Re.__version===void 0||he===!0,j=Ce.dataReady,Ie=I(w,X);if(w.isDepthTexture)Oe=U(w.format===Hs,w.type),ht&&(at?t.texStorage2D(i.TEXTURE_2D,1,Oe,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,Oe,X.width,X.height,0,be,We,null));else if(w.isDataTexture)if(Qe.length>0){at&&ht&&t.texStorage2D(i.TEXTURE_2D,Ie,Oe,Qe[0].width,Qe[0].height);for(let ye=0,ke=Qe.length;ye<ke;ye++)De=Qe[ye],at?j&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,De.width,De.height,be,We,De.data):t.texImage2D(i.TEXTURE_2D,ye,Oe,De.width,De.height,0,be,We,De.data);w.generateMipmaps=!1}else at?(ht&&t.texStorage2D(i.TEXTURE_2D,Ie,Oe,X.width,X.height),j&&Se(w,X,be,We)):t.texImage2D(i.TEXTURE_2D,0,Oe,X.width,X.height,0,be,We,X.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){at&&ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Oe,Qe[0].width,Qe[0].height,X.depth);for(let ye=0,ke=Qe.length;ye<ke;ye++)if(De=Qe[ye],w.format!==sr)if(be!==null)if(at){if(j)if(w.layerUpdates.size>0){const Ue=ig(De.width,De.height,w.format,w.type);for(const Me of w.layerUpdates){const et=De.data.subarray(Me*Ue/De.data.BYTES_PER_ELEMENT,(Me+1)*Ue/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Me,De.width,De.height,1,be,et)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,De.width,De.height,X.depth,be,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,Oe,De.width,De.height,X.depth,0,De.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?j&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,De.width,De.height,X.depth,be,We,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,Oe,De.width,De.height,X.depth,0,be,We,De.data)}else{at&&ht&&t.texStorage2D(i.TEXTURE_2D,Ie,Oe,Qe[0].width,Qe[0].height);for(let ye=0,ke=Qe.length;ye<ke;ye++)De=Qe[ye],w.format!==sr?be!==null?at?j&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,De.width,De.height,be,De.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,Oe,De.width,De.height,0,De.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?j&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,De.width,De.height,be,We,De.data):t.texImage2D(i.TEXTURE_2D,ye,Oe,De.width,De.height,0,be,We,De.data)}else if(w.isDataArrayTexture)if(at){if(ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Oe,X.width,X.height,X.depth),j)if(w.layerUpdates.size>0){const ye=ig(X.width,X.height,w.format,w.type);for(const ke of w.layerUpdates){const Ue=X.data.subarray(ke*ye/X.data.BYTES_PER_ELEMENT,(ke+1)*ye/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,X.width,X.height,1,be,We,Ue)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,be,We,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,X.width,X.height,X.depth,0,be,We,X.data);else if(w.isData3DTexture)at?(ht&&t.texStorage3D(i.TEXTURE_3D,Ie,Oe,X.width,X.height,X.depth),j&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,be,We,X.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,X.width,X.height,X.depth,0,be,We,X.data);else if(w.isFramebufferTexture){if(ht)if(at)t.texStorage2D(i.TEXTURE_2D,Ie,Oe,X.width,X.height);else{let ye=X.width,ke=X.height;for(let Ue=0;Ue<Ie;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,Oe,ye,ke,0,be,We,null),ye>>=1,ke>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),X.parentNode!==ye){ye.appendChild(X),_.add(w),ye.onpaint=ke=>{const Ue=ke.changedElements;for(const Me of _)Ue.includes(Me.image)&&(Me.needsUpdate=!0)},ye.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,X);else{const Ue=i.RGBA,Me=i.RGBA,et=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ue,Me,et,X)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Qe.length>0){if(at&&ht){const ye=kt(Qe[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Oe,ye.width,ye.height)}for(let ye=0,ke=Qe.length;ye<ke;ye++)De=Qe[ye],at?j&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,be,We,De):t.texImage2D(i.TEXTURE_2D,ye,Oe,be,We,De);w.generateMipmaps=!1}else if(at){if(ht){const ye=kt(X);t.texStorage2D(i.TEXTURE_2D,Ie,Oe,ye.width,ye.height)}j&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,We,X)}else t.texImage2D(i.TEXTURE_2D,0,Oe,be,We,X);S(w)&&N(oe),Re.__version=Ce.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function nt(O,w,ee){if(w.image.length!==6)return;const oe=re(O,w),he=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+ee);const Ce=s.get(he);if(he.version!==Ce.__version||oe===!0){t.activeTexture(i.TEXTURE0+ee);const Re=Ht.getPrimaries(Ht.workingColorSpace),ve=w.colorSpace===fs?null:Ht.getPrimaries(w.colorSpace),X=w.colorSpace===fs||Re===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const be=w.isCompressedTexture||w.image[0].isCompressedTexture,We=w.image[0]&&w.image[0].isDataTexture,Oe=[];for(let Me=0;Me<6;Me++)!be&&!We?Oe[Me]=x(w.image[Me],!0,a.maxCubemapSize):Oe[Me]=We?w.image[Me].image:w.image[Me],Oe[Me]=bn(w,Oe[Me]);const De=Oe[0],Qe=l.convert(w.format,w.colorSpace),at=l.convert(w.type),ht=T(w.internalFormat,Qe,at,w.normalized,w.colorSpace),j=w.isVideoTexture!==!0,Ie=Ce.__version===void 0||oe===!0,ye=he.dataReady;let ke=I(w,De);tt(i.TEXTURE_CUBE_MAP,w);let Ue;if(be){j&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,ht,De.width,De.height);for(let Me=0;Me<6;Me++){Ue=Oe[Me].mipmaps;for(let et=0;et<Ue.length;et++){const Ze=Ue[et];w.format!==sr?Qe!==null?j?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et,0,0,Ze.width,Ze.height,Qe,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et,ht,Ze.width,Ze.height,0,Ze.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et,0,0,Ze.width,Ze.height,Qe,at,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et,ht,Ze.width,Ze.height,0,Qe,at,Ze.data)}}}else{if(Ue=w.mipmaps,j&&Ie){Ue.length>0&&ke++;const Me=kt(Oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,ht,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(We){j?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Oe[Me].width,Oe[Me].height,Qe,at,Oe[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ht,Oe[Me].width,Oe[Me].height,0,Qe,at,Oe[Me].data);for(let et=0;et<Ue.length;et++){const $t=Ue[et].image[Me].image;j?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et+1,0,0,$t.width,$t.height,Qe,at,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et+1,ht,$t.width,$t.height,0,Qe,at,$t.data)}}else{j?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Qe,at,Oe[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ht,Qe,at,Oe[Me]);for(let et=0;et<Ue.length;et++){const Ze=Ue[et];j?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et+1,0,0,Qe,at,Ze.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,et+1,ht,Qe,at,Ze.image[Me])}}}S(w)&&N(i.TEXTURE_CUBE_MAP),Ce.__version=he.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function Ke(O,w,ee,oe,he,Ce){const Re=l.convert(ee.format,ee.colorSpace),ve=l.convert(ee.type),X=T(ee.internalFormat,Re,ve,ee.normalized,ee.colorSpace),be=s.get(w),We=s.get(ee);if(We.__renderTarget=w,!be.__hasExternalTextures){const Oe=Math.max(1,w.width>>Ce),De=Math.max(1,w.height>>Ce);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,Ce,X,Oe,De,w.depth,0,Re,ve,null):t.texImage2D(he,Ce,X,Oe,De,0,Re,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),nn(w)?d.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,he,We.__webglTexture,0,Ot(w)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,he,We.__webglTexture,Ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(O,w,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,O),w.depthBuffer){const oe=w.depthTexture,he=oe&&oe.isDepthTexture?oe.type:null,Ce=U(w.stencilBuffer,he),Re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;nn(w)?d.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(w),Ce,w.width,w.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(w),Ce,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,O)}else{const oe=w.textures;for(let he=0;he<oe.length;he++){const Ce=oe[he],Re=l.convert(Ce.format,Ce.colorSpace),ve=l.convert(Ce.type),X=T(Ce.internalFormat,Re,ve,Ce.normalized,Ce.colorSpace);nn(w)?d.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(w),X,w.width,w.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(w),X,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,X,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(O,w,ee){const oe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=s.get(w.depthTexture);if(he.__renderTarget=w,(!he.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),oe){if(he.__webglInit===void 0&&(he.__webglInit=!0,w.depthTexture.addEventListener("dispose",k)),he.__webglTexture===void 0){he.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),tt(i.TEXTURE_CUBE_MAP,w.depthTexture);const be=l.convert(w.depthTexture.format),We=l.convert(w.depthTexture.type);let Oe;w.depthTexture.format===Br?Oe=i.DEPTH_COMPONENT24:w.depthTexture.format===Hs&&(Oe=i.DEPTH24_STENCIL8);for(let De=0;De<6;De++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Oe,w.width,w.height,0,be,We,null)}}else K(w.depthTexture,0);const Ce=he.__webglTexture,Re=Ot(w),ve=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,X=w.depthTexture.format===Hs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Br)nn(w)?d.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,ve,Ce,0,Re):i.framebufferTexture2D(i.FRAMEBUFFER,X,ve,Ce,0);else if(w.depthTexture.format===Hs)nn(w)?d.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,ve,Ce,0,Re):i.framebufferTexture2D(i.FRAMEBUFFER,X,ve,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(O){const w=s.get(O),ee=O.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==O.depthTexture){const oe=O.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),oe){const he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,oe.removeEventListener("dispose",he)};oe.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=oe}if(O.depthTexture&&!w.__autoAllocateDepthBuffer)if(ee)for(let oe=0;oe<6;oe++)_t(w.__webglFramebuffer[oe],O,oe);else{const oe=O.texture.mipmaps;oe&&oe.length>0?_t(w.__webglFramebuffer[0],O,0):_t(w.__webglFramebuffer,O,0)}else if(ee){w.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[oe]),w.__webglDepthbuffer[oe]===void 0)w.__webglDepthbuffer[oe]=i.createRenderbuffer(),Gt(w.__webglDepthbuffer[oe],O,!1);else{const he=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=w.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Ce)}}else{const oe=O.texture.mipmaps;if(oe&&oe.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Gt(w.__webglDepthbuffer,O,!1);else{const he=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Ce)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(O,w,ee){const oe=s.get(O);w!==void 0&&Ke(oe.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&wt(O)}function bt(O){const w=O.texture,ee=s.get(O),oe=s.get(w);O.addEventListener("dispose",b);const he=O.textures,Ce=O.isWebGLCubeRenderTarget===!0,Re=he.length>1;if(Re||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=w.version,c.memory.textures++),Ce){ee.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(w.mipmaps&&w.mipmaps.length>0){ee.__webglFramebuffer[ve]=[];for(let X=0;X<w.mipmaps.length;X++)ee.__webglFramebuffer[ve][X]=i.createFramebuffer()}else ee.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ve=0;ve<w.mipmaps.length;ve++)ee.__webglFramebuffer[ve]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Re)for(let ve=0,X=he.length;ve<X;ve++){const be=s.get(he[ve]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),c.memory.textures++)}if(O.samples>0&&nn(O)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ve=0;ve<he.length;ve++){const X=he[ve];ee.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[ve]);const be=l.convert(X.format,X.colorSpace),We=l.convert(X.type),Oe=T(X.internalFormat,be,We,X.normalized,X.colorSpace,O.isXRRenderTarget===!0),De=Ot(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Oe,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(ee.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),tt(i.TEXTURE_CUBE_MAP,w);for(let ve=0;ve<6;ve++)if(w.mipmaps&&w.mipmaps.length>0)for(let X=0;X<w.mipmaps.length;X++)Ke(ee.__webglFramebuffer[ve][X],O,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,X);else Ke(ee.__webglFramebuffer[ve],O,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);S(w)&&N(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ve=0,X=he.length;ve<X;ve++){const be=he[ve],We=s.get(be);let Oe=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Oe=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Oe,We.__webglTexture),tt(Oe,be),Ke(ee.__webglFramebuffer,O,be,i.COLOR_ATTACHMENT0+ve,Oe,0),S(be)&&N(Oe)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ve=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,oe.__webglTexture),tt(ve,w),w.mipmaps&&w.mipmaps.length>0)for(let X=0;X<w.mipmaps.length;X++)Ke(ee.__webglFramebuffer[X],O,w,i.COLOR_ATTACHMENT0,ve,X);else Ke(ee.__webglFramebuffer,O,w,i.COLOR_ATTACHMENT0,ve,0);S(w)&&N(ve),t.unbindTexture()}O.depthBuffer&&wt(O)}function Kt(O){const w=O.textures;for(let ee=0,oe=w.length;ee<oe;ee++){const he=w[ee];if(S(he)){const Ce=D(O),Re=s.get(he).__webglTexture;t.bindTexture(Ce,Re),N(Ce),t.unbindTexture()}}}const an=[],Wt=[];function Yt(O){if(O.samples>0){if(nn(O)===!1){const w=O.textures,ee=O.width,oe=O.height;let he=i.COLOR_BUFFER_BIT;const Ce=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=s.get(O),ve=w.length>1;if(ve)for(let be=0;be<w.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const X=O.texture.mipmaps;X&&X.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let be=0;be<w.length;be++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);const We=s.get(w[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,ee,oe,0,0,ee,oe,he,i.NEAREST),h===!0&&(an.length=0,Wt.length=0,an.push(i.COLOR_ATTACHMENT0+be),O.depthBuffer&&O.resolveDepthBuffer===!1&&(an.push(Ce),Wt.push(Ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Wt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let be=0;be<w.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);const We=s.get(w[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&h){const w=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ot(O){return Math.min(a.maxSamples,O.samples)}function nn(O){const w=s.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function $(O){const w=c.render.frame;v.get(O)!==w&&(v.set(O,w),O.update())}function bn(O,w){const ee=O.colorSpace,oe=O.format,he=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ee!==Lc&&ee!==fs&&(Ht.getTransfer(ee)===ln?(oe!==sr||he!==Ni)&&xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",ee)),w}function kt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(p.width=O.naturalWidth||O.width,p.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(p.width=O.displayWidth,p.height=O.displayHeight):(p.width=O.width,p.height=O.height),p}this.allocateTextureUnit=ge,this.resetTextureUnits=de,this.getTextureUnits=xe,this.setTextureUnits=ne,this.setTexture2D=K,this.setTexture2DArray=me,this.setTexture3D=ce,this.setTextureCube=z,this.rebindTextures=It,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Ke,this.useMultisampledRTT=nn,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function lb(i,e){function t(s,a=fs){let l;const c=Ht.getTransfer(a);if(s===Ni)return i.UNSIGNED_BYTE;if(s===hh)return i.UNSIGNED_SHORT_4_4_4_4;if(s===ph)return i.UNSIGNED_SHORT_5_5_5_1;if(s===Gg)return i.UNSIGNED_INT_5_9_9_9_REV;if(s===Wg)return i.UNSIGNED_INT_10F_11F_11F_REV;if(s===Vg)return i.BYTE;if(s===Hg)return i.SHORT;if(s===Uo)return i.UNSIGNED_SHORT;if(s===fh)return i.INT;if(s===xr)return i.UNSIGNED_INT;if(s===pr)return i.FLOAT;if(s===zr)return i.HALF_FLOAT;if(s===Xg)return i.ALPHA;if(s===jg)return i.RGB;if(s===sr)return i.RGBA;if(s===Br)return i.DEPTH_COMPONENT;if(s===Hs)return i.DEPTH_STENCIL;if(s===Yg)return i.RED;if(s===mh)return i.RED_INTEGER;if(s===Xs)return i.RG;if(s===gh)return i.RG_INTEGER;if(s===vh)return i.RGBA_INTEGER;if(s===Ec||s===bc||s===Tc||s===Ac)if(c===ln)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===Ec)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===bc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Tc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ac)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===Ec)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===bc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Tc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ac)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===wf||s===Ef||s===bf||s===Tf)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===wf)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Ef)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===bf)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Tf)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Af||s===Cf||s===Pf||s===Rf||s===Nf||s===Pc||s===Lf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===Af||s===Cf)return c===ln?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===Pf)return c===ln?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(s===Rf)return l.COMPRESSED_R11_EAC;if(s===Nf)return l.COMPRESSED_SIGNED_R11_EAC;if(s===Pc)return l.COMPRESSED_RG11_EAC;if(s===Lf)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Df||s===If||s===Uf||s===Ff||s===Of||s===kf||s===zf||s===Bf||s===Vf||s===Hf||s===Gf||s===Wf||s===Xf||s===jf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===Df)return c===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===If)return c===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Uf)return c===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ff)return c===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Of)return c===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===kf)return c===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===zf)return c===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Bf)return c===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Vf)return c===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Hf)return c===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Gf)return c===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Wf)return c===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Xf)return c===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===jf)return c===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Yf||s===$f||s===qf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===Yf)return c===ln?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===$f)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===qf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Zf||s===Kf||s===Rc||s===Jf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===Zf)return l.COMPRESSED_RED_RGTC1_EXT;if(s===Kf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Rc)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Jf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Fo?i.UNSIGNED_INT_24_8:i[s]!==void 0?i[s]:null}return{convert:t}}const cb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ub=`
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

}`;class db{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const s=new ev(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new _r({vertexShader:cb,fragmentShader:ub,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Gs(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fb extends xs{constructor(e,t){super();const s=this;let a=null,l=1,c=null,d="local-floor",h=1,p=null,v=null,_=null,g=null,y=null,M=null;const R=typeof XRWebGLBinding<"u",x=new db,S={},N=t.getContextAttributes();let D=null,T=null;const U=[],I=[],k=new He;let b=null;const L=new Ri;L.viewport=new wn;const H=new Ri;H.viewport=new wn;const G=[L,H],Y=new y1;let de=null,xe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Ee=U[re];return Ee===void 0&&(Ee=new Nd,U[re]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(re){let Ee=U[re];return Ee===void 0&&(Ee=new Nd,U[re]=Ee),Ee.getGripSpace()},this.getHand=function(re){let Ee=U[re];return Ee===void 0&&(Ee=new Nd,U[re]=Ee),Ee.getHandSpace()};function ne(re){const Ee=I.indexOf(re.inputSource);if(Ee===-1)return;const Se=U[Ee];Se!==void 0&&(Se.update(re.inputSource,re.frame,p||c),Se.dispatchEvent({type:re.type,data:re.inputSource}))}function ge(){a.removeEventListener("select",ne),a.removeEventListener("selectstart",ne),a.removeEventListener("selectend",ne),a.removeEventListener("squeeze",ne),a.removeEventListener("squeezestart",ne),a.removeEventListener("squeezeend",ne),a.removeEventListener("end",ge),a.removeEventListener("inputsourceschange",ie);for(let re=0;re<U.length;re++){const Ee=I[re];Ee!==null&&(I[re]=null,U[re].disconnect(Ee))}de=null,xe=null,x.reset();for(const re in S)delete S[re];e.setRenderTarget(D),y=null,g=null,_=null,a=null,T=null,tt.stop(),s.isPresenting=!1,e.setPixelRatio(b),e.setSize(k.width,k.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){l=re,s.isPresenting===!0&&xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){d=re,s.isPresenting===!0&&xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||c},this.setReferenceSpace=function(re){p=re},this.getBaseLayer=function(){return g!==null?g:y},this.getBinding=function(){return _===null&&R&&(_=new XRWebGLBinding(a,t)),_},this.getFrame=function(){return M},this.getSession=function(){return a},this.setSession=async function(re){if(a=re,a!==null){if(D=e.getRenderTarget(),a.addEventListener("select",ne),a.addEventListener("selectstart",ne),a.addEventListener("selectend",ne),a.addEventListener("squeeze",ne),a.addEventListener("squeezestart",ne),a.addEventListener("squeezeend",ne),a.addEventListener("end",ge),a.addEventListener("inputsourceschange",ie),N.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(k),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Xe=null,nt=null;N.depth&&(nt=N.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=N.stencil?Hs:Br,Xe=N.stencil?Fo:xr);const Ke={colorFormat:t.RGBA8,depthFormat:nt,scaleFactor:l};_=this.getBinding(),g=_.createProjectionLayer(Ke),a.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),T=new vr(g.textureWidth,g.textureHeight,{format:sr,type:Ni,depthTexture:new ka(g.textureWidth,g.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const Se={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(a,t,Se),a.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),T=new vr(y.framebufferWidth,y.framebufferHeight,{format:sr,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(h),p=null,c=await a.requestReferenceSpace(d),tt.setContext(a),tt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ie(re){for(let Ee=0;Ee<re.removed.length;Ee++){const Se=re.removed[Ee],Xe=I.indexOf(Se);Xe>=0&&(I[Xe]=null,U[Xe].disconnect(Se))}for(let Ee=0;Ee<re.added.length;Ee++){const Se=re.added[Ee];let Xe=I.indexOf(Se);if(Xe===-1){for(let Ke=0;Ke<U.length;Ke++)if(Ke>=I.length){I.push(Se),Xe=Ke;break}else if(I[Ke]===null){I[Ke]=Se,Xe=Ke;break}if(Xe===-1)break}const nt=U[Xe];nt&&nt.connect(Se)}}const K=new V,me=new V;function ce(re,Ee,Se){K.setFromMatrixPosition(Ee.matrixWorld),me.setFromMatrixPosition(Se.matrixWorld);const Xe=K.distanceTo(me),nt=Ee.projectionMatrix.elements,Ke=Se.projectionMatrix.elements,Gt=nt[14]/(nt[10]-1),_t=nt[14]/(nt[10]+1),wt=(nt[9]+1)/nt[5],It=(nt[9]-1)/nt[5],bt=(nt[8]-1)/nt[0],Kt=(Ke[8]+1)/Ke[0],an=Gt*bt,Wt=Gt*Kt,Yt=Xe/(-bt+Kt),Ot=Yt*-bt;if(Ee.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(Ot),re.translateZ(Yt),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),nt[10]===-1)re.projectionMatrix.copy(Ee.projectionMatrix),re.projectionMatrixInverse.copy(Ee.projectionMatrixInverse);else{const nn=Gt+Yt,$=_t+Yt,bn=an-Ot,kt=Wt+(Xe-Ot),O=wt*_t/$*nn,w=It*_t/$*nn;re.projectionMatrix.makePerspective(bn,kt,O,w,nn,$),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function z(re,Ee){Ee===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Ee.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(a===null)return;let Ee=re.near,Se=re.far;x.texture!==null&&(x.depthNear>0&&(Ee=x.depthNear),x.depthFar>0&&(Se=x.depthFar)),Y.near=H.near=L.near=Ee,Y.far=H.far=L.far=Se,(de!==Y.near||xe!==Y.far)&&(a.updateRenderState({depthNear:Y.near,depthFar:Y.far}),de=Y.near,xe=Y.far),Y.layers.mask=re.layers.mask|6,L.layers.mask=Y.layers.mask&-5,H.layers.mask=Y.layers.mask&-3;const Xe=re.parent,nt=Y.cameras;z(Y,Xe);for(let Ke=0;Ke<nt.length;Ke++)z(nt[Ke],Xe);nt.length===2?ce(Y,L,H):Y.projectionMatrix.copy(L.projectionMatrix),te(re,Y,Xe)};function te(re,Ee,Se){Se===null?re.matrix.copy(Ee.matrixWorld):(re.matrix.copy(Se.matrixWorld),re.matrix.invert(),re.matrix.multiply(Ee.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Ee.projectionMatrix),re.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=ko*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(g===null&&y===null))return h},this.setFoveation=function(re){h=re,g!==null&&(g.fixedFoveation=re),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=re)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Y)},this.getCameraTexture=function(re){return S[re]};let je=null;function ot(re,Ee){if(v=Ee.getViewerPose(p||c),M=Ee,v!==null){const Se=v.views;y!==null&&(e.setRenderTargetFramebuffer(T,y.framebuffer),e.setRenderTarget(T));let Xe=!1;Se.length!==Y.cameras.length&&(Y.cameras.length=0,Xe=!0);for(let _t=0;_t<Se.length;_t++){const wt=Se[_t];let It=null;if(y!==null)It=y.getViewport(wt);else{const Kt=_.getViewSubImage(g,wt);It=Kt.viewport,_t===0&&(e.setRenderTargetTextures(T,Kt.colorTexture,Kt.depthStencilTexture),e.setRenderTarget(T))}let bt=G[_t];bt===void 0&&(bt=new Ri,bt.layers.enable(_t),bt.viewport=new wn,G[_t]=bt),bt.matrix.fromArray(wt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(wt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(It.x,It.y,It.width,It.height),_t===0&&(Y.matrix.copy(bt.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Xe===!0&&Y.cameras.push(bt)}const nt=a.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&R){_=s.getBinding();const _t=_.getDepthInformation(Se[0]);_t&&_t.isValid&&_t.texture&&x.init(_t,a.renderState)}if(nt&&nt.includes("camera-access")&&R){e.state.unbindTexture(),_=s.getBinding();for(let _t=0;_t<Se.length;_t++){const wt=Se[_t].camera;if(wt){let It=S[wt];It||(It=new ev,S[wt]=It);const bt=_.getCameraImage(wt);It.sourceTexture=bt}}}}for(let Se=0;Se<U.length;Se++){const Xe=I[Se],nt=U[Se];Xe!==null&&nt!==void 0&&nt.update(Xe,Ee,p||c)}je&&je(re,Ee),Ee.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Ee}),M=null}const tt=new hv;tt.setAnimationLoop(ot),this.setAnimationLoop=function(re){je=re},this.dispose=function(){}}}const hb=new mn,yv=new Tt;yv.set(-1,0,0,0,1,0,0,0,1);function pb(i,e){function t(x,S){x.matrixAutoUpdate===!0&&x.updateMatrix(),S.value.copy(x.matrix)}function s(x,S){S.color.getRGB(x.fogColor.value,uv(i)),S.isFog?(x.fogNear.value=S.near,x.fogFar.value=S.far):S.isFogExp2&&(x.fogDensity.value=S.density)}function a(x,S,N,D,T){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?l(x,S):S.isMeshLambertMaterial?(l(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(l(x,S),_(x,S)):S.isMeshPhongMaterial?(l(x,S),v(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(l(x,S),g(x,S),S.isMeshPhysicalMaterial&&y(x,S,T)):S.isMeshMatcapMaterial?(l(x,S),M(x,S)):S.isMeshDepthMaterial?l(x,S):S.isMeshDistanceMaterial?(l(x,S),R(x,S)):S.isMeshNormalMaterial?l(x,S):S.isLineBasicMaterial?(c(x,S),S.isLineDashedMaterial&&d(x,S)):S.isPointsMaterial?h(x,S,N,D):S.isSpriteMaterial?p(x,S):S.isShadowMaterial?(x.color.value.copy(S.color),x.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function l(x,S){x.opacity.value=S.opacity,S.color&&x.diffuse.value.copy(S.color),S.emissive&&x.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.bumpMap&&(x.bumpMap.value=S.bumpMap,t(S.bumpMap,x.bumpMapTransform),x.bumpScale.value=S.bumpScale,S.side===wi&&(x.bumpScale.value*=-1)),S.normalMap&&(x.normalMap.value=S.normalMap,t(S.normalMap,x.normalMapTransform),x.normalScale.value.copy(S.normalScale),S.side===wi&&x.normalScale.value.negate()),S.displacementMap&&(x.displacementMap.value=S.displacementMap,t(S.displacementMap,x.displacementMapTransform),x.displacementScale.value=S.displacementScale,x.displacementBias.value=S.displacementBias),S.emissiveMap&&(x.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,x.emissiveMapTransform)),S.specularMap&&(x.specularMap.value=S.specularMap,t(S.specularMap,x.specularMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest);const N=e.get(S),D=N.envMap,T=N.envMapRotation;D&&(x.envMap.value=D,x.envMapRotation.value.setFromMatrix4(hb.makeRotationFromEuler(T)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(yv),x.reflectivity.value=S.reflectivity,x.ior.value=S.ior,x.refractionRatio.value=S.refractionRatio),S.lightMap&&(x.lightMap.value=S.lightMap,x.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,x.lightMapTransform)),S.aoMap&&(x.aoMap.value=S.aoMap,x.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,x.aoMapTransform))}function c(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform))}function d(x,S){x.dashSize.value=S.dashSize,x.totalSize.value=S.dashSize+S.gapSize,x.scale.value=S.scale}function h(x,S,N,D){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.size.value=S.size*N,x.scale.value=D*.5,S.map&&(x.map.value=S.map,t(S.map,x.uvTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function p(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.rotation.value=S.rotation,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function v(x,S){x.specular.value.copy(S.specular),x.shininess.value=Math.max(S.shininess,1e-4)}function _(x,S){S.gradientMap&&(x.gradientMap.value=S.gradientMap)}function g(x,S){x.metalness.value=S.metalness,S.metalnessMap&&(x.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,x.metalnessMapTransform)),x.roughness.value=S.roughness,S.roughnessMap&&(x.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,x.roughnessMapTransform)),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)}function y(x,S,N){x.ior.value=S.ior,S.sheen>0&&(x.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),x.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(x.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,x.sheenColorMapTransform)),S.sheenRoughnessMap&&(x.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,x.sheenRoughnessMapTransform))),S.clearcoat>0&&(x.clearcoat.value=S.clearcoat,x.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(x.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,x.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(x.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===wi&&x.clearcoatNormalScale.value.negate())),S.dispersion>0&&(x.dispersion.value=S.dispersion),S.iridescence>0&&(x.iridescence.value=S.iridescence,x.iridescenceIOR.value=S.iridescenceIOR,x.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(x.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,x.iridescenceMapTransform)),S.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),S.transmission>0&&(x.transmission.value=S.transmission,x.transmissionSamplerMap.value=N.texture,x.transmissionSamplerSize.value.set(N.width,N.height),S.transmissionMap&&(x.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,x.transmissionMapTransform)),x.thickness.value=S.thickness,S.thicknessMap&&(x.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=S.attenuationDistance,x.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(x.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(x.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=S.specularIntensity,x.specularColor.value.copy(S.specularColor),S.specularColorMap&&(x.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,x.specularColorMapTransform)),S.specularIntensityMap&&(x.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,S){S.matcap&&(x.matcap.value=S.matcap)}function R(x,S){const N=e.get(S).light;x.referencePosition.value.setFromMatrixPosition(N.matrixWorld),x.nearDistance.value=N.shadow.camera.near,x.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:a}}function mb(i,e,t,s){let a={},l={},c=[];const d=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(T,U){const I=U.program;s.uniformBlockBinding(T,I)}function p(T,U){let I=a[T.id];I===void 0&&(x(T),I=v(T),a[T.id]=I,T.addEventListener("dispose",N));const k=U.program;s.updateUBOMapping(T,k);const b=e.render.frame;l[T.id]!==b&&(g(T),l[T.id]=b)}function v(T){const U=_();T.__bindingPointIndex=U;const I=i.createBuffer(),k=T.__size,b=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,k,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,U,I),I}function _(){for(let T=0;T<d;T++)if(c.indexOf(T)===-1)return c.push(T),T;return jt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(T){const U=a[T.id],I=T.uniforms,k=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let b=0,L=I.length;b<L;b++){const H=I[b];if(Array.isArray(H))for(let G=0,Y=H.length;G<Y;G++)y(H[G],b,G,k);else y(H,b,0,k)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function y(T,U,I,k){if(R(T,U,I,k)===!0){const b=T.__offset,L=T.value;if(Array.isArray(L)){let H=0;for(let G=0;G<L.length;G++){const Y=L[G],de=S(Y);M(Y,T.__data,H),typeof Y!="number"&&typeof Y!="boolean"&&!Y.isMatrix3&&!ArrayBuffer.isView(Y)&&(H+=de.storage/Float32Array.BYTES_PER_ELEMENT)}}else M(L,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,T.__data)}}function M(T,U,I){typeof T=="number"||typeof T=="boolean"?U[0]=T:T.isMatrix3?(U[0]=T.elements[0],U[1]=T.elements[1],U[2]=T.elements[2],U[3]=0,U[4]=T.elements[3],U[5]=T.elements[4],U[6]=T.elements[5],U[7]=0,U[8]=T.elements[6],U[9]=T.elements[7],U[10]=T.elements[8],U[11]=0):ArrayBuffer.isView(T)?U.set(new T.constructor(T.buffer,T.byteOffset,U.length)):T.toArray(U,I)}function R(T,U,I,k){const b=T.value,L=U+"_"+I;if(k[L]===void 0)return typeof b=="number"||typeof b=="boolean"?k[L]=b:ArrayBuffer.isView(b)?k[L]=b.slice():k[L]=b.clone(),!0;{const H=k[L];if(typeof b=="number"||typeof b=="boolean"){if(H!==b)return k[L]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(H.equals(b)===!1)return H.copy(b),!0}}return!1}function x(T){const U=T.uniforms;let I=0;const k=16;for(let L=0,H=U.length;L<H;L++){const G=Array.isArray(U[L])?U[L]:[U[L]];for(let Y=0,de=G.length;Y<de;Y++){const xe=G[Y],ne=Array.isArray(xe.value)?xe.value:[xe.value];for(let ge=0,ie=ne.length;ge<ie;ge++){const K=ne[ge],me=S(K),ce=I%k,z=ce%me.boundary,te=ce+z;I+=z,te!==0&&k-te<me.storage&&(I+=k-te),xe.__data=new Float32Array(me.storage/Float32Array.BYTES_PER_ELEMENT),xe.__offset=I,I+=me.storage}}}const b=I%k;return b>0&&(I+=k-b),T.__size=I,T.__cache={},this}function S(T){const U={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(U.boundary=4,U.storage=4):T.isVector2?(U.boundary=8,U.storage=8):T.isVector3||T.isColor?(U.boundary=16,U.storage=12):T.isVector4?(U.boundary=16,U.storage=16):T.isMatrix3?(U.boundary=48,U.storage=48):T.isMatrix4?(U.boundary=64,U.storage=64):T.isTexture?xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(U.boundary=16,U.storage=T.byteLength):xt("WebGLRenderer: Unsupported uniform value type.",T),U}function N(T){const U=T.target;U.removeEventListener("dispose",N);const I=c.indexOf(U.__bindingPointIndex);c.splice(I,1),i.deleteBuffer(a[U.id]),delete a[U.id],delete l[U.id]}function D(){for(const T in a)i.deleteBuffer(a[T]);c=[],a={},l={}}return{bind:h,update:p,dispose:D}}const gb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let fr=null;function vb(){return fr===null&&(fr=new Ey(gb,16,16,Xs,zr),fr.name="DFG_LUT",fr.minFilter=ri,fr.magFilter=ri,fr.wrapS=Ur,fr.wrapT=Ur,fr.generateMipmaps=!1,fr.needsUpdate=!0),fr}class xb{constructor(e={}){const{canvas:t=B_(),context:s=null,depth:a=!0,stencil:l=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:y=Ni}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=c;const R=y,x=new Set([vh,gh,mh]),S=new Set([Ni,xr,Uo,Fo,hh,ph]),N=new Uint32Array(4),D=new Int32Array(4),T=new V;let U=null,I=null;const k=[],b=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const H=this;let G=!1,Y=null,de=null,xe=null,ne=null;this._outputColorSpace=Bi;let ge=0,ie=0,K=null,me=-1,ce=null;const z=new wn,te=new wn;let je=null;const ot=new Mt(0);let tt=0,re=t.width,Ee=t.height,Se=1,Xe=null,nt=null;const Ke=new wn(0,0,re,Ee),Gt=new wn(0,0,re,Ee);let _t=!1;const wt=new Eh;let It=!1,bt=!1;const Kt=new mn,an=new V,Wt=new wn,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function nn(){return K===null?Se:1}let $=s;function bn(P,q){return t.getContext(P,q)}try{const P={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${uh}`),t.addEventListener("webglcontextlost",$t,!1),t.addEventListener("webglcontextrestored",Bt,!1),t.addEventListener("webglcontextcreationerror",fn,!1),$===null){const q="webgl2";if($=bn(q,P),$===null)throw bn(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(P){throw jt("WebGLRenderer: "+P.message),P}let kt,O,w,ee,oe,he,Ce,Re,ve,X,be,We,Oe,De,Qe,at,ht,j,Ie,ye,ke,Ue,Me;function et(){kt=new vw($),kt.init(),ke=new lb($,kt),O=new cw($,kt,e,ke),w=new ab($,kt),O.reversedDepthBuffer&&g&&w.buffers.depth.setReversed(!0),de=$.createFramebuffer(),xe=$.createFramebuffer(),ne=$.createFramebuffer(),ee=new yw($),oe=new jE,he=new ob($,kt,w,oe,O,ke,ee),Ce=new gw(H),Re=new E1($),Ue=new ow($,Re),ve=new xw($,Re,ee,Ue),X=new Mw($,ve,Re,Ue,ee),j=new Sw($,O,he),Qe=new uw(oe),be=new XE(H,Ce,kt,O,Ue,Qe),We=new pb(H,oe),Oe=new $E,De=new eb(kt),ht=new aw(H,Ce,w,X,M,h),at=new sb(H,X,O),Me=new mb($,ee,O,w),Ie=new lw($,kt,ee),ye=new _w($,kt,ee),ee.programs=be.programs,H.capabilities=O,H.extensions=kt,H.properties=oe,H.renderLists=Oe,H.shadowMap=at,H.state=w,H.info=ee}et(),R!==Ni&&(L=new Ew(R,t.width,t.height,d,a,l));const Ze=new fb(H,$);this.xr=Ze,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const P=kt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=kt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(P){P!==void 0&&(Se=P,this.setSize(re,Ee,!1))},this.getSize=function(P){return P.set(re,Ee)},this.setSize=function(P,q,ue=!0){if(Ze.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}re=P,Ee=q,t.width=Math.floor(P*Se),t.height=Math.floor(q*Se),ue===!0&&(t.style.width=P+"px",t.style.height=q+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(re*Se,Ee*Se).floor()},this.setDrawingBufferSize=function(P,q,ue){re=P,Ee=q,Se=ue,t.width=Math.floor(P*ue),t.height=Math.floor(q*ue),this.setViewport(0,0,P,q)},this.setEffects=function(P){if(R===Ni){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let q=0;q<P.length;q++)if(P[q].isOutputPass===!0){xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(z)},this.getViewport=function(P){return P.copy(Ke)},this.setViewport=function(P,q,ue,se){P.isVector4?Ke.set(P.x,P.y,P.z,P.w):Ke.set(P,q,ue,se),w.viewport(z.copy(Ke).multiplyScalar(Se).round())},this.getScissor=function(P){return P.copy(Gt)},this.setScissor=function(P,q,ue,se){P.isVector4?Gt.set(P.x,P.y,P.z,P.w):Gt.set(P,q,ue,se),w.scissor(te.copy(Gt).multiplyScalar(Se).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(P){w.setScissorTest(_t=P)},this.setOpaqueSort=function(P){Xe=P},this.setTransparentSort=function(P){nt=P},this.getClearColor=function(P){return P.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,ue=!0){let se=0;if(P){let Q=!1;if(K!==null){const Le=K.texture.format;Q=x.has(Le)}if(Q){const Le=K.texture.type,Ge=S.has(Le),Pe=ht.getClearColor(),it=ht.getClearAlpha(),ct=Pe.r,yt=Pe.g,Et=Pe.b;Ge?(N[0]=ct,N[1]=yt,N[2]=Et,N[3]=it,$.clearBufferuiv($.COLOR,0,N)):(D[0]=ct,D[1]=yt,D[2]=Et,D[3]=it,$.clearBufferiv($.COLOR,0,D))}else se|=$.COLOR_BUFFER_BIT}q&&(se|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(se|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&$.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),Y=P},this.dispose=function(){t.removeEventListener("webglcontextlost",$t,!1),t.removeEventListener("webglcontextrestored",Bt,!1),t.removeEventListener("webglcontextcreationerror",fn,!1),ht.dispose(),Oe.dispose(),De.dispose(),oe.dispose(),Ce.dispose(),X.dispose(),Ue.dispose(),Me.dispose(),be.dispose(),Ze.dispose(),Ze.removeEventListener("sessionstart",F),Ze.removeEventListener("sessionend",J),fe.stop()};function $t(P){P.preventDefault(),g0("WebGLRenderer: Context Lost."),G=!0}function Bt(){g0("WebGLRenderer: Context Restored."),G=!1;const P=ee.autoReset,q=at.enabled,ue=at.autoUpdate,se=at.needsUpdate,Q=at.type;et(),ee.autoReset=P,at.enabled=q,at.autoUpdate=ue,at.needsUpdate=se,at.type=Q}function fn(P){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Xn(P){const q=P.target;q.removeEventListener("dispose",Xn),Vi(q)}function Vi(P){Hi(P),oe.remove(P)}function Hi(P){const q=oe.get(P).programs;q!==void 0&&(q.forEach(function(ue){be.releaseProgram(ue)}),P.isShaderMaterial&&be.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,ue,se,Q,Le){q===null&&(q=Yt);const Ge=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Pe=Pt(P,q,ue,se,Q);w.setMaterial(se,Ge);let it=ue.index,ct=1;if(se.wireframe===!0){if(it=ve.getWireframeAttribute(ue),it===void 0)return;ct=2}const yt=ue.drawRange,Et=ue.attributes.position;let ut=yt.start*ct,Ut=(yt.start+yt.count)*ct;Le!==null&&(ut=Math.max(ut,Le.start*ct),Ut=Math.min(Ut,(Le.start+Le.count)*ct)),it!==null?(ut=Math.max(ut,0),Ut=Math.min(Ut,it.count)):Et!=null&&(ut=Math.max(ut,0),Ut=Math.min(Ut,Et.count));const on=Ut-ut;if(on<0||on===1/0)return;Ue.setup(Q,se,Pe,ue,it);let cn,tn=Ie;if(it!==null&&(cn=Re.get(it),tn=ye,tn.setIndex(cn)),Q.isMesh)se.wireframe===!0?(w.setLineWidth(se.wireframeLinewidth*nn()),tn.setMode($.LINES)):tn.setMode($.TRIANGLES);else if(Q.isLine){let Vt=se.linewidth;Vt===void 0&&(Vt=1),w.setLineWidth(Vt*nn()),Q.isLineSegments?tn.setMode($.LINES):Q.isLineLoop?tn.setMode($.LINE_LOOP):tn.setMode($.LINE_STRIP)}else Q.isPoints?tn.setMode($.POINTS):Q.isSprite&&tn.setMode($.TRIANGLES);if(Q.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))tn.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Vt=Q._multiDrawStarts,$e=Q._multiDrawCounts,Nn=Q._multiDrawCount,Ct=it?Re.get(it).bytesPerElement:1,qn=oe.get(se).currentProgram.getUniforms();for(let Zn=0;Zn<Nn;Zn++)qn.setValue($,"_gl_DrawID",Zn),tn.render(Vt[Zn]/Ct,$e[Zn])}else if(Q.isInstancedMesh)tn.renderInstances(ut,on,Q.count);else if(ue.isInstancedBufferGeometry){const Vt=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,$e=Math.min(ue.instanceCount,Vt);tn.renderInstances(ut,on,$e)}else tn.render(ut,on)};function si(P,q,ue){P.transparent===!0&&P.side===ir&&P.forceSinglePass===!1?(P.side=wi,P.needsUpdate=!0,pt(P,q,ue),P.side=kr,P.needsUpdate=!0,pt(P,q,ue),P.side=ir):pt(P,q,ue)}this.compile=function(P,q,ue=null){ue===null&&(ue=P),I=De.get(ue),I.init(q),b.push(I),ue.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(I.pushLight(Q),Q.castShadow&&I.pushShadow(Q))}),P!==ue&&P.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(I.pushLight(Q),Q.castShadow&&I.pushShadow(Q))}),I.setupLights();const se=new Set;return P.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Le=Q.material;if(Le)if(Array.isArray(Le))for(let Ge=0;Ge<Le.length;Ge++){const Pe=Le[Ge];si(Pe,ue,Q),se.add(Pe)}else si(Le,ue,Q),se.add(Le)}),I=b.pop(),se},this.compileAsync=function(P,q,ue=null){const se=this.compile(P,q,ue);return new Promise(Q=>{function Le(){if(se.forEach(function(Ge){oe.get(Ge).currentProgram.isReady()&&se.delete(Ge)}),se.size===0){Q(P);return}setTimeout(Le,10)}kt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let _e=null;function C(P){_e&&_e(P)}function F(){fe.stop()}function J(){fe.start()}const fe=new hv;fe.setAnimationLoop(C),typeof self<"u"&&fe.setContext(self),this.setAnimationLoop=function(P){_e=P,Ze.setAnimationLoop(P),P===null?fe.stop():fe.start()},Ze.addEventListener("sessionstart",F),Ze.addEventListener("sessionend",J),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;Y!==null&&Y.renderStart(P,q);const ue=Ze.enabled===!0&&Ze.isPresenting===!0,se=L!==null&&(K===null||ue)&&L.begin(H,K);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ze.enabled===!0&&Ze.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Ze.cameraAutoUpdate===!0&&Ze.updateCamera(q),q=Ze.getCamera()),P.isScene===!0&&P.onBeforeRender(H,P,q,K),I=De.get(P,b.length),I.init(q),I.state.textureUnits=he.getTextureUnits(),b.push(I),Kt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),wt.setFromProjectionMatrix(Kt,mr,q.reversedDepth),bt=this.localClippingEnabled,It=Qe.init(this.clippingPlanes,bt),U=Oe.get(P,k.length),U.init(),k.push(U),Ze.enabled===!0&&Ze.isPresenting===!0){const Ge=H.xr.getDepthSensingMesh();Ge!==null&&we(Ge,q,-1/0,H.sortObjects)}we(P,q,0,H.sortObjects),U.finish(),H.sortObjects===!0&&U.sort(Xe,nt,q.reversedDepth),Ot=Ze.enabled===!1||Ze.isPresenting===!1||Ze.hasDepthSensing()===!1,Ot&&ht.addToRenderList(U,P),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),It===!0&&Qe.beginShadows();const Q=I.state.shadowsArray;if(at.render(Q,P,q),It===!0&&Qe.endShadows(),(se&&L.hasRenderPass())===!1){const Ge=U.opaque,Pe=U.transmissive;if(I.setupLights(),q.isArrayCamera){const it=q.cameras;if(Pe.length>0)for(let ct=0,yt=it.length;ct<yt;ct++){const Et=it[ct];ze(Ge,Pe,P,Et)}Ot&&ht.render(P);for(let ct=0,yt=it.length;ct<yt;ct++){const Et=it[ct];Ye(U,P,Et,Et.viewport)}}else Pe.length>0&&ze(Ge,Pe,P,q),Ot&&ht.render(P),Ye(U,P,q)}K!==null&&ie===0&&(he.updateMultisampleRenderTarget(K),he.updateRenderTargetMipmap(K)),se&&L.end(H),P.isScene===!0&&P.onAfterRender(H,P,q),Ue.resetDefaultState(),me=-1,ce=null,b.pop(),b.length>0?(I=b[b.length-1],he.setTextureUnits(I.state.textureUnits),It===!0&&Qe.setGlobalState(H.clippingPlanes,I.state.camera)):I=null,k.pop(),k.length>0?U=k[k.length-1]:U=null,Y!==null&&Y.renderEnd()};function we(P,q,ue,se){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)ue=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLightProbeGrid)I.pushLightProbeGrid(P);else if(P.isLight)I.pushLight(P),P.castShadow&&I.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||wt.intersectsSprite(P)){se&&Wt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Kt);const Ge=X.update(P),Pe=P.material;Pe.visible&&U.push(P,Ge,Pe,ue,Wt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||wt.intersectsObject(P))){const Ge=X.update(P),Pe=P.material;if(se&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Wt.copy(P.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),Wt.copy(Ge.boundingSphere.center)),Wt.applyMatrix4(P.matrixWorld).applyMatrix4(Kt)),Array.isArray(Pe)){const it=Ge.groups;for(let ct=0,yt=it.length;ct<yt;ct++){const Et=it[ct],ut=Pe[Et.materialIndex];ut&&ut.visible&&U.push(P,Ge,ut,ue,Wt.z,Et)}}else Pe.visible&&U.push(P,Ge,Pe,ue,Wt.z,null)}}const Le=P.children;for(let Ge=0,Pe=Le.length;Ge<Pe;Ge++)we(Le[Ge],q,ue,se)}function Ye(P,q,ue,se){const{opaque:Q,transmissive:Le,transparent:Ge}=P;I.setupLightsView(ue),It===!0&&Qe.setGlobalState(H.clippingPlanes,ue),se&&w.viewport(z.copy(se)),Q.length>0&&At(Q,q,ue),Le.length>0&&At(Le,q,ue),Ge.length>0&&At(Ge,q,ue),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function ze(P,q,ue,se){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[se.id]===void 0){const ut=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[se.id]=new vr(1,1,{generateMipmaps:!0,type:ut?zr:Ni,minFilter:Vs,samples:Math.max(4,O.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}const Le=I.state.transmissionRenderTarget[se.id],Ge=se.viewport||z;Le.setSize(Ge.z*H.transmissionResolutionScale,Ge.w*H.transmissionResolutionScale);const Pe=H.getRenderTarget(),it=H.getActiveCubeFace(),ct=H.getActiveMipmapLevel();H.setRenderTarget(Le),H.getClearColor(ot),tt=H.getClearAlpha(),tt<1&&H.setClearColor(16777215,.5),H.clear(),Ot&&ht.render(ue);const yt=H.toneMapping;H.toneMapping=gr;const Et=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),I.setupLightsView(se),It===!0&&Qe.setGlobalState(H.clippingPlanes,se),At(P,ue,se),he.updateMultisampleRenderTarget(Le),he.updateRenderTargetMipmap(Le),kt.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Ut=0,on=q.length;Ut<on;Ut++){const cn=q[Ut],{object:tn,geometry:Vt,material:$e,group:Nn}=cn;if($e.side===ir&&tn.layers.test(se.layers)){const Ct=$e.side;$e.side=wi,$e.needsUpdate=!0,zt(tn,ue,se,Vt,$e,Nn),$e.side=Ct,$e.needsUpdate=!0,ut=!0}}ut===!0&&(he.updateMultisampleRenderTarget(Le),he.updateRenderTargetMipmap(Le))}H.setRenderTarget(Pe,it,ct),H.setClearColor(ot,tt),Et!==void 0&&(se.viewport=Et),H.toneMapping=yt}function At(P,q,ue){const se=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,Le=P.length;Q<Le;Q++){const Ge=P[Q],{object:Pe,geometry:it,group:ct}=Ge;let yt=Ge.material;yt.allowOverride===!0&&se!==null&&(yt=se),Pe.layers.test(ue.layers)&&zt(Pe,q,ue,it,yt,ct)}}function zt(P,q,ue,se,Q,Le){P.onBeforeRender(H,q,ue,se,Q,Le),P.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Q.onBeforeRender(H,q,ue,se,P,Le),Q.transparent===!0&&Q.side===ir&&Q.forceSinglePass===!1?(Q.side=wi,Q.needsUpdate=!0,H.renderBufferDirect(ue,q,se,Q,P,Le),Q.side=kr,Q.needsUpdate=!0,H.renderBufferDirect(ue,q,se,Q,P,Le),Q.side=ir):H.renderBufferDirect(ue,q,se,Q,P,Le),P.onAfterRender(H,q,ue,se,Q,Le)}function pt(P,q,ue){q.isScene!==!0&&(q=Yt);const se=oe.get(P),Q=I.state.lights,Le=I.state.shadowsArray,Ge=Q.state.version,Pe=be.getParameters(P,Q.state,Le,q,ue,I.state.lightProbeGridArray),it=be.getProgramCacheKey(Pe);let ct=se.programs;se.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?q.environment:null,se.fog=q.fog;const yt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;se.envMap=Ce.get(P.envMap||se.environment,yt),se.envMapRotation=se.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,ct===void 0&&(P.addEventListener("dispose",Xn),ct=new Map,se.programs=ct);let Et=ct.get(it);if(Et!==void 0){if(se.currentProgram===Et&&se.lightsStateVersion===Ge)return dt(P,Pe),Et}else Pe.uniforms=be.getUniforms(P),Y!==null&&P.isNodeMaterial&&Y.build(P,ue,Pe),P.onBeforeCompile(Pe,H),Et=be.acquireProgram(Pe,it),ct.set(it,Et),se.uniforms=Pe.uniforms;const ut=se.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ut.clippingPlanes=Qe.uniform),dt(P,Pe),se.needsLights=Tn(P),se.lightsStateVersion=Ge,se.needsLights&&(ut.ambientLightColor.value=Q.state.ambient,ut.lightProbe.value=Q.state.probe,ut.directionalLights.value=Q.state.directional,ut.directionalLightShadows.value=Q.state.directionalShadow,ut.spotLights.value=Q.state.spot,ut.spotLightShadows.value=Q.state.spotShadow,ut.rectAreaLights.value=Q.state.rectArea,ut.ltc_1.value=Q.state.rectAreaLTC1,ut.ltc_2.value=Q.state.rectAreaLTC2,ut.pointLights.value=Q.state.point,ut.pointLightShadows.value=Q.state.pointShadow,ut.hemisphereLights.value=Q.state.hemi,ut.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ut.spotLightMatrix.value=Q.state.spotLightMatrix,ut.spotLightMap.value=Q.state.spotLightMap,ut.pointShadowMatrix.value=Q.state.pointShadowMatrix),se.lightProbeGrid=I.state.lightProbeGridArray.length>0,se.currentProgram=Et,se.uniformsList=null,Et}function Jt(P){if(P.uniformsList===null){const q=P.currentProgram.getUniforms();P.uniformsList=Cc.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function dt(P,q){const ue=oe.get(P);ue.outputColorSpace=q.outputColorSpace,ue.batching=q.batching,ue.batchingColor=q.batchingColor,ue.instancing=q.instancing,ue.instancingColor=q.instancingColor,ue.instancingMorph=q.instancingMorph,ue.skinning=q.skinning,ue.morphTargets=q.morphTargets,ue.morphNormals=q.morphNormals,ue.morphColors=q.morphColors,ue.morphTargetsCount=q.morphTargetsCount,ue.numClippingPlanes=q.numClippingPlanes,ue.numIntersection=q.numClipIntersection,ue.vertexAlphas=q.vertexAlphas,ue.vertexTangents=q.vertexTangents,ue.toneMapping=q.toneMapping}function Xt(P,q){if(P.length===0)return null;if(P.length===1)return P[0].texture!==null?P[0]:null;T.setFromMatrixPosition(q.matrixWorld);for(let ue=0,se=P.length;ue<se;ue++){const Q=P[ue];if(Q.texture!==null&&Q.boundingBox.containsPoint(T))return Q}return null}function Pt(P,q,ue,se,Q){q.isScene!==!0&&(q=Yt),he.resetTextureUnits();const Le=q.fog,Ge=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?q.environment:null,Pe=K===null?H.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ht.workingColorSpace,it=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,ct=Ce.get(se.envMap||Ge,it),yt=se.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,Et=!!ue.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),ut=!!ue.morphAttributes.position,Ut=!!ue.morphAttributes.normal,on=!!ue.morphAttributes.color;let cn=gr;se.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(cn=H.toneMapping);const tn=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Vt=tn!==void 0?tn.length:0,$e=oe.get(se),Nn=I.state.lights;if(It===!0&&(bt===!0||P!==ce)){const Qt=P===ce&&se.id===me;Qe.setState(se,P,Qt)}let Ct=!1;se.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Nn.state.version||$e.outputColorSpace!==Pe||Q.isBatchedMesh&&$e.batching===!1||!Q.isBatchedMesh&&$e.batching===!0||Q.isBatchedMesh&&$e.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&$e.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&$e.instancing===!1||!Q.isInstancedMesh&&$e.instancing===!0||Q.isSkinnedMesh&&$e.skinning===!1||!Q.isSkinnedMesh&&$e.skinning===!0||Q.isInstancedMesh&&$e.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&$e.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&$e.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&$e.instancingMorph===!1&&Q.morphTexture!==null||$e.envMap!==ct||se.fog===!0&&$e.fog!==Le||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==Qe.numPlanes||$e.numIntersection!==Qe.numIntersection)||$e.vertexAlphas!==yt||$e.vertexTangents!==Et||$e.morphTargets!==ut||$e.morphNormals!==Ut||$e.morphColors!==on||$e.toneMapping!==cn||$e.morphTargetsCount!==Vt||!!$e.lightProbeGrid!=I.state.lightProbeGridArray.length>0)&&(Ct=!0):(Ct=!0,$e.__version=se.version);let qn=$e.currentProgram;Ct===!0&&(qn=pt(se,q,Q),Y&&se.isNodeMaterial&&Y.onUpdateProgram(se,qn,$e));let Zn=!1,Rt=!1,Gi=!1;const qt=qn.getUniforms(),rn=$e.uniforms;if(w.useProgram(qn.program)&&(Zn=!0,Rt=!0,Gi=!0),se.id!==me&&(me=se.id,Rt=!0),$e.needsLights){const Qt=Xt(I.state.lightProbeGridArray,Q);$e.lightProbeGrid!==Qt&&($e.lightProbeGrid=Qt,Rt=!0)}if(Zn||ce!==P){w.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),qt.setValue($,"projectionMatrix",P.projectionMatrix),qt.setValue($,"viewMatrix",P.matrixWorldInverse);const oi=qt.map.cameraPosition;oi!==void 0&&oi.setValue($,an.setFromMatrixPosition(P.matrixWorld)),O.logarithmicDepthBuffer&&qt.setValue($,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&qt.setValue($,"isOrthographic",P.isOrthographicCamera===!0),ce!==P&&(ce=P,Rt=!0,Gi=!0)}if($e.needsLights&&(Nn.state.directionalShadowMap.length>0&&qt.setValue($,"directionalShadowMap",Nn.state.directionalShadowMap,he),Nn.state.spotShadowMap.length>0&&qt.setValue($,"spotShadowMap",Nn.state.spotShadowMap,he),Nn.state.pointShadowMap.length>0&&qt.setValue($,"pointShadowMap",Nn.state.pointShadowMap,he)),Q.isSkinnedMesh){qt.setOptional($,Q,"bindMatrix"),qt.setOptional($,Q,"bindMatrixInverse");const Qt=Q.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),qt.setValue($,"boneTexture",Qt.boneTexture,he))}Q.isBatchedMesh&&(qt.setOptional($,Q,"batchingTexture"),qt.setValue($,"batchingTexture",Q._matricesTexture,he),qt.setOptional($,Q,"batchingIdTexture"),qt.setValue($,"batchingIdTexture",Q._indirectTexture,he),qt.setOptional($,Q,"batchingColorTexture"),Q._colorsTexture!==null&&qt.setValue($,"batchingColorTexture",Q._colorsTexture,he));const ai=ue.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&j.update(Q,ue,qn),(Rt||$e.receiveShadow!==Q.receiveShadow)&&($e.receiveShadow=Q.receiveShadow,qt.setValue($,"receiveShadow",Q.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&q.environment!==null&&(rn.envMapIntensity.value=q.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=vb()),Rt){if(qt.setValue($,"toneMappingExposure",H.toneMappingExposure),$e.needsLights&&hn(rn,Gi),Le&&se.fog===!0&&We.refreshFogUniforms(rn,Le),We.refreshMaterialUniforms(rn,se,Se,Ee,I.state.transmissionRenderTarget[P.id]),$e.needsLights&&$e.lightProbeGrid){const Qt=$e.lightProbeGrid;rn.probesSH.value=Qt.texture,rn.probesMin.value.copy(Qt.boundingBox.min),rn.probesMax.value.copy(Qt.boundingBox.max),rn.probesResolution.value.copy(Qt.resolution)}Cc.upload($,Jt($e),rn,he)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Cc.upload($,Jt($e),rn,he),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&qt.setValue($,"center",Q.center),qt.setValue($,"modelViewMatrix",Q.modelViewMatrix),qt.setValue($,"normalMatrix",Q.normalMatrix),qt.setValue($,"modelMatrix",Q.matrixWorld),se.uniformsGroups!==void 0){const Qt=se.uniformsGroups;for(let oi=0,mi=Qt.length;oi<mi;oi++){const ar=Qt[oi];Me.update(ar,qn),Me.bind(ar,qn)}}return qn}function hn(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function Tn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return ge},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(P,q,ue){const se=oe.get(P);se.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),oe.get(P.texture).__webglTexture=q,oe.get(P.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ue,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){const ue=oe.get(P);ue.__webglFramebuffer=q,ue.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(P,q=0,ue=0){K=P,ge=q,ie=ue;let se=null,Q=!1,Le=!1;if(P){const Pe=oe.get(P);if(Pe.__useDefaultFramebuffer!==void 0){w.bindFramebuffer($.FRAMEBUFFER,Pe.__webglFramebuffer),z.copy(P.viewport),te.copy(P.scissor),je=P.scissorTest,w.viewport(z),w.scissor(te),w.setScissorTest(je),me=-1;return}else if(Pe.__webglFramebuffer===void 0)he.setupRenderTarget(P);else if(Pe.__hasExternalTextures)he.rebindTextures(P,oe.get(P.texture).__webglTexture,oe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const yt=P.depthTexture;if(Pe.__boundDepthTexture!==yt){if(yt!==null&&oe.has(yt)&&(P.width!==yt.image.width||P.height!==yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(P)}}const it=P.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(Le=!0);const ct=oe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ct[q])?se=ct[q][ue]:se=ct[q],Q=!0):P.samples>0&&he.useMultisampledRTT(P)===!1?se=oe.get(P).__webglMultisampledFramebuffer:Array.isArray(ct)?se=ct[ue]:se=ct,z.copy(P.viewport),te.copy(P.scissor),je=P.scissorTest}else z.copy(Ke).multiplyScalar(Se).floor(),te.copy(Gt).multiplyScalar(Se).floor(),je=_t;if(ue!==0&&(se=de),w.bindFramebuffer($.FRAMEBUFFER,se)&&w.drawBuffers(P,se),w.viewport(z),w.scissor(te),w.setScissorTest(je),Q){const Pe=oe.get(P.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+q,Pe.__webglTexture,ue)}else if(Le){const Pe=q;for(let it=0;it<P.textures.length;it++){const ct=oe.get(P.textures[it]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+it,ct.__webglTexture,ue,Pe)}}else if(P!==null&&ue!==0){const Pe=oe.get(P.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Pe.__webglTexture,ue)}me=-1},this.readRenderTargetPixels=function(P,q,ue,se,Q,Le,Ge,Pe=0){if(!(P&&P.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=oe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ge!==void 0&&(it=it[Ge]),it){w.bindFramebuffer($.FRAMEBUFFER,it);try{const ct=P.textures[Pe],yt=ct.format,Et=ct.type;if(P.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Pe),!O.textureFormatReadable(yt)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(Et)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-se&&ue>=0&&ue<=P.height-Q&&$.readPixels(q,ue,se,Q,ke.convert(yt),ke.convert(Et),Le)}finally{const ct=K!==null?oe.get(K).__webglFramebuffer:null;w.bindFramebuffer($.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(P,q,ue,se,Q,Le,Ge,Pe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=oe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ge!==void 0&&(it=it[Ge]),it)if(q>=0&&q<=P.width-se&&ue>=0&&ue<=P.height-Q){w.bindFramebuffer($.FRAMEBUFFER,it);const ct=P.textures[Pe],yt=ct.format,Et=ct.type;if(P.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Pe),!O.textureFormatReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,ut),$.bufferData($.PIXEL_PACK_BUFFER,Le.byteLength,$.STREAM_READ),$.readPixels(q,ue,se,Q,ke.convert(yt),ke.convert(Et),0);const Ut=K!==null?oe.get(K).__webglFramebuffer:null;w.bindFramebuffer($.FRAMEBUFFER,Ut);const on=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await V_($,on,4),$.bindBuffer($.PIXEL_PACK_BUFFER,ut),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Le),$.deleteBuffer(ut),$.deleteSync(on),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,ue=0){const se=Math.pow(2,-ue),Q=Math.floor(P.image.width*se),Le=Math.floor(P.image.height*se),Ge=q!==null?q.x:0,Pe=q!==null?q.y:0;he.setTexture2D(P,0),$.copyTexSubImage2D($.TEXTURE_2D,ue,0,0,Ge,Pe,Q,Le),w.unbindTexture()},this.copyTextureToTexture=function(P,q,ue=null,se=null,Q=0,Le=0){let Ge,Pe,it,ct,yt,Et,ut,Ut,on;const cn=P.isCompressedTexture?P.mipmaps[Le]:P.image;if(ue!==null)Ge=ue.max.x-ue.min.x,Pe=ue.max.y-ue.min.y,it=ue.isBox3?ue.max.z-ue.min.z:1,ct=ue.min.x,yt=ue.min.y,Et=ue.isBox3?ue.min.z:0;else{const rn=Math.pow(2,-Q);Ge=Math.floor(cn.width*rn),Pe=Math.floor(cn.height*rn),P.isDataArrayTexture?it=cn.depth:P.isData3DTexture?it=Math.floor(cn.depth*rn):it=1,ct=0,yt=0,Et=0}se!==null?(ut=se.x,Ut=se.y,on=se.z):(ut=0,Ut=0,on=0);const tn=ke.convert(q.format),Vt=ke.convert(q.type);let $e;q.isData3DTexture?(he.setTexture3D(q,0),$e=$.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(he.setTexture2DArray(q,0),$e=$.TEXTURE_2D_ARRAY):(he.setTexture2D(q,0),$e=$.TEXTURE_2D),w.activeTexture($.TEXTURE0),w.pixelStorei($.UNPACK_FLIP_Y_WEBGL,q.flipY),w.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),w.pixelStorei($.UNPACK_ALIGNMENT,q.unpackAlignment);const Nn=w.getParameter($.UNPACK_ROW_LENGTH),Ct=w.getParameter($.UNPACK_IMAGE_HEIGHT),qn=w.getParameter($.UNPACK_SKIP_PIXELS),Zn=w.getParameter($.UNPACK_SKIP_ROWS),Rt=w.getParameter($.UNPACK_SKIP_IMAGES);w.pixelStorei($.UNPACK_ROW_LENGTH,cn.width),w.pixelStorei($.UNPACK_IMAGE_HEIGHT,cn.height),w.pixelStorei($.UNPACK_SKIP_PIXELS,ct),w.pixelStorei($.UNPACK_SKIP_ROWS,yt),w.pixelStorei($.UNPACK_SKIP_IMAGES,Et);const Gi=P.isDataArrayTexture||P.isData3DTexture,qt=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){const rn=oe.get(P),ai=oe.get(q),Qt=oe.get(rn.__renderTarget),oi=oe.get(ai.__renderTarget);w.bindFramebuffer($.READ_FRAMEBUFFER,Qt.__webglFramebuffer),w.bindFramebuffer($.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let mi=0;mi<it;mi++)Gi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,oe.get(P).__webglTexture,Q,Et+mi),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,oe.get(q).__webglTexture,Le,on+mi)),$.blitFramebuffer(ct,yt,Ge,Pe,ut,Ut,Ge,Pe,$.DEPTH_BUFFER_BIT,$.NEAREST);w.bindFramebuffer($.READ_FRAMEBUFFER,null),w.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(Q!==0||P.isRenderTargetTexture||oe.has(P)){const rn=oe.get(P),ai=oe.get(q);w.bindFramebuffer($.READ_FRAMEBUFFER,xe),w.bindFramebuffer($.DRAW_FRAMEBUFFER,ne);for(let Qt=0;Qt<it;Qt++)Gi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,rn.__webglTexture,Q,Et+Qt):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,rn.__webglTexture,Q),qt?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ai.__webglTexture,Le,on+Qt):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ai.__webglTexture,Le),Q!==0?$.blitFramebuffer(ct,yt,Ge,Pe,ut,Ut,Ge,Pe,$.COLOR_BUFFER_BIT,$.NEAREST):qt?$.copyTexSubImage3D($e,Le,ut,Ut,on+Qt,ct,yt,Ge,Pe):$.copyTexSubImage2D($e,Le,ut,Ut,ct,yt,Ge,Pe);w.bindFramebuffer($.READ_FRAMEBUFFER,null),w.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else qt?P.isDataTexture||P.isData3DTexture?$.texSubImage3D($e,Le,ut,Ut,on,Ge,Pe,it,tn,Vt,cn.data):q.isCompressedArrayTexture?$.compressedTexSubImage3D($e,Le,ut,Ut,on,Ge,Pe,it,tn,cn.data):$.texSubImage3D($e,Le,ut,Ut,on,Ge,Pe,it,tn,Vt,cn):P.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Le,ut,Ut,Ge,Pe,tn,Vt,cn.data):P.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Le,ut,Ut,cn.width,cn.height,tn,cn.data):$.texSubImage2D($.TEXTURE_2D,Le,ut,Ut,Ge,Pe,tn,Vt,cn);w.pixelStorei($.UNPACK_ROW_LENGTH,Nn),w.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ct),w.pixelStorei($.UNPACK_SKIP_PIXELS,qn),w.pixelStorei($.UNPACK_SKIP_ROWS,Zn),w.pixelStorei($.UNPACK_SKIP_IMAGES,Rt),Le===0&&q.generateMipmaps&&$.generateMipmap($e),w.unbindTexture()},this.initRenderTarget=function(P){oe.get(P).__webglFramebuffer===void 0&&he.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?he.setTextureCube(P,0):P.isData3DTexture?he.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?he.setTexture2DArray(P,0):he.setTexture2D(P,0),w.unbindTexture()},this.resetState=function(){ge=0,ie=0,K=null,w.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}}const Ag={type:"change"},Nh={type:"start"},Sv={type:"end"},yc=new Wo,Cg=new Ir,_b=Math.cos(70*Qf.DEG2RAD),On=new V,Mi=2*Math.PI,un={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},af=1e-6;class yb extends M1{constructor(e,t=null){super(e,t),this.state=un.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gs.ROTATE,MIDDLE:gs.DOLLY,RIGHT:gs.PAN},this.touches={ONE:Bs.ROTATE,TWO:Bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new vs,this._lastTargetPosition=new V,this._quat=new vs().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tg,this._sphericalDelta=new tg,this._scale=1,this._panOffset=new V,this._rotateStart=new He,this._rotateEnd=new He,this._rotateDelta=new He,this._panStart=new He,this._panEnd=new He,this._panDelta=new He,this._dollyStart=new He,this._dollyEnd=new He,this._dollyDelta=new He,this._dollyDirection=new V,this._mouse=new He,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mb.bind(this),this._onPointerDown=Sb.bind(this),this._onPointerUp=wb.bind(this),this._onContextMenu=Rb.bind(this),this._onMouseWheel=Tb.bind(this),this._onKeyDown=Ab.bind(this),this._onTouchStart=Cb.bind(this),this._onTouchMove=Pb.bind(this),this._onMouseDown=Eb.bind(this),this._onMouseMove=bb.bind(this),this._interceptControlDown=Nb.bind(this),this._interceptControlUp=Lb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ag),this.update(),this.state=un.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;On.copy(t).sub(this.target),On.applyQuaternion(this._quat),this._spherical.setFromVector3(On),this.autoRotate&&this.state===un.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(s)&&isFinite(a)&&(s<-Math.PI?s+=Mi:s>Math.PI&&(s-=Mi),a<-Math.PI?a+=Mi:a>Math.PI&&(a-=Mi),s<=a?this._spherical.theta=Math.max(s,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+a)/2?Math.max(s,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=c!=this._spherical.radius}if(On.setFromSpherical(this._spherical),On.applyQuaternion(this._quatInverse),t.copy(this.target).add(On),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){const d=On.length();c=this._clampDistance(d*this._scale);const h=d-c;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const d=new V(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const p=new V(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),c=On.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(yc.origin.copy(this.object.position),yc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yc.direction))<_b?this.object.lookAt(this.target):(Cg.setFromNormalAndCoplanarPoint(this.object.up,this.target),yc.intersectPlane(Cg,this.target))))}else if(this.object.isOrthographicCamera){const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>af||8*(1-this._lastQuaternion.dot(this.object.quaternion))>af||this._lastTargetPosition.distanceToSquared(this.target)>af?(this.dispatchEvent(Ag),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Mi/60*this.autoRotateSpeed*e:Mi/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){On.setFromMatrixColumn(t,0),On.multiplyScalar(-e),this._panOffset.add(On)}_panUp(e,t){this.screenSpacePanning===!0?On.setFromMatrixColumn(t,1):(On.setFromMatrixColumn(t,0),On.crossVectors(this.object.up,On)),On.multiplyScalar(e),this._panOffset.add(On)}_pan(e,t){const s=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;On.copy(a).sub(this.target);let l=On.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/s.clientHeight,this.object.matrix),this._panUp(2*t*l/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),a=e-s.left,l=t-s.top,c=s.width,d=s.height;this._mouse.x=a/c*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Mi*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Mi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(s,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(s,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(s*s+a*a);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),a=.5*(e.pageX+s.x),l=.5*(e.pageY+s.y);this._rotateEnd.set(a,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Mi*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(s,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(s*s+a*a);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const c=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(c,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new He,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function Sb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Mb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function wb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sv),this.state=un.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Eb(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=un.DOLLY;break;case gs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=un.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=un.ROTATE}break;case gs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=un.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=un.PAN}break;default:this.state=un.NONE}this.state!==un.NONE&&this.dispatchEvent(Nh)}function bb(i){switch(this.state){case un.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case un.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case un.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Tb(i){this.enabled===!1||this.enableZoom===!1||this.state!==un.NONE||(i.preventDefault(),this.dispatchEvent(Nh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Sv))}function Ab(i){this.enabled!==!1&&this._handleKeyDown(i)}function Cb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=un.TOUCH_ROTATE;break;case Bs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=un.TOUCH_PAN;break;default:this.state=un.NONE}break;case 2:switch(this.touches.TWO){case Bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=un.TOUCH_DOLLY_PAN;break;case Bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=un.TOUCH_DOLLY_ROTATE;break;default:this.state=un.NONE}break;default:this.state=un.NONE}this.state!==un.NONE&&this.dispatchEvent(Nh)}function Pb(i){switch(this._trackPointer(i),this.state){case un.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case un.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case un.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case un.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=un.NONE}}function Rb(i){this.enabled!==!1&&i.preventDefault()}function Nb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Lb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function of({label:i,value:e,onChange:t}){return E.jsxs("div",{className:"mb-5",children:[E.jsxs("div",{className:"flex justify-between items-center mb-2",children:[E.jsx("span",{className:"text-[#e8d5a0]",style:{fontFamily:"'VT323', monospace",fontSize:"1.4rem"},children:i}),E.jsxs("span",{className:"text-[#f0a030]",style:{fontFamily:"'VT323', monospace",fontSize:"1.4rem"},children:[e,"%"]})]}),E.jsxs("div",{className:"relative w-full h-3 flex items-center",children:[E.jsx("div",{className:"absolute w-full h-[3px] rounded bg-[#5a3a10]"}),E.jsx("div",{className:"absolute h-[3px] rounded bg-[#c97c00]",style:{width:`${e}%`}}),E.jsx("input",{type:"range",min:0,max:100,value:e,onChange:s=>t(Number(s.target.value)),className:"absolute w-full h-3 opacity-0 cursor-pointer",style:{zIndex:2}}),E.jsx("div",{className:"absolute w-4 h-4 rounded-full bg-[#f0a030] border-2 border-[#1e1000] shadow-lg pointer-events-none",style:{left:`calc(${e}% - 8px)`}})]})]})}function Pg({label:i,value:e,onChange:t}){return E.jsxs("div",{className:"flex justify-between items-center px-4 py-3 rounded mb-5 cursor-pointer",style:{background:"#2a1800",border:"1px solid #5a3a10"},onClick:()=>t(!e),children:[E.jsx("span",{style:{fontFamily:"'VT323', monospace",fontSize:"1.4rem",color:"#e8d5a0"},children:i}),E.jsx("div",{className:"relative w-12 h-6 rounded-full transition-colors duration-200",style:{background:e?"#c97c00":"#3a2800"},children:E.jsx("div",{className:"absolute top-[3px] w-[18px] h-[18px] rounded-full bg-[#f0a030] shadow transition-all duration-200",style:{left:e?"calc(100% - 21px)":"3px"}})})]})}function Db(){const i=Array.from({length:70},(e,t)=>{const s=((t*29.4+Math.sin(t*.73)*22+t%7*3)%100+100)%100,a=((t*17.3+Math.cos(t*1.17)*15+t%5*4)%100+100)%100;return{x:`${s}%`,y:`${a}%`,r:t%5===0?1.5:.8,opacity:.4+t%7*.08,delay:t%13*.3}});return E.jsxs("div",{className:"absolute inset-0 overflow-hidden",children:[E.jsx("div",{className:"absolute inset-0",style:{background:"linear-gradient(180deg, #06111e 0%, #0a1f35 45%, #0d2a20 80%, #0e2218 100%)"}}),E.jsx("svg",{className:"absolute inset-0 w-full h-full",preserveAspectRatio:"xMidYMid slice",children:i.map((e,t)=>E.jsx("circle",{cx:e.x,cy:e.y,r:e.r,fill:"#d4e8f0",opacity:e.opacity,style:{animation:`twinkle ${2+e.delay}s ease-in-out infinite alternate`,animationDelay:`${e.delay}s`}},t))}),E.jsxs("svg",{className:"absolute bottom-0 w-full",viewBox:"0 0 1200 700",preserveAspectRatio:"xMidYMax slice",style:{height:"90%"},children:[E.jsx("polygon",{points:"0,500 180,250 360,500",fill:"#081520",opacity:"0.9"}),E.jsx("polygon",{points:"200,500 450,180 700,500",fill:"#091822",opacity:"0.95"}),E.jsx("polygon",{points:"500,500 750,200 1000,500",fill:"#081520",opacity:"0.9"}),E.jsx("polygon",{points:"750,500 1000,230 1200,500",fill:"#091822",opacity:"0.95"}),E.jsx("polygon",{points:"900,500 1100,260 1200,400",fill:"#0a1a24"}),E.jsx("rect",{x:"0",y:"480",width:"1200",height:"220",fill:"#0d2018"}),E.jsx("ellipse",{cx:"590",cy:"560",rx:"230",ry:"70",fill:"#1a3a5c"}),E.jsx("ellipse",{cx:"590",cy:"560",rx:"220",ry:"62",fill:"#1e4468",opacity:"0.7"}),E.jsx("ellipse",{cx:"560",cy:"548",rx:"60",ry:"14",fill:"#4a90c4",opacity:"0.15"}),E.jsx("ellipse",{cx:"620",cy:"570",rx:"40",ry:"8",fill:"#4a90c4",opacity:"0.1"}),E.jsx("rect",{x:"572",y:"508",width:"36",height:"55",fill:"#4a2e10",opacity:"0.9"}),E.jsx("rect",{x:"564",y:"504",width:"52",height:"6",fill:"#5a3a14"}),E.jsx("rect",{x:"564",y:"518",width:"52",height:"4",fill:"#5a3a14"}),E.jsx("rect",{x:"564",y:"532",width:"52",height:"4",fill:"#5a3a14"}),E.jsx("ellipse",{cx:"500",cy:"550",rx:"18",ry:"6",fill:"#1a5a20",opacity:"0.7"}),E.jsx("ellipse",{cx:"540",cy:"572",rx:"14",ry:"5",fill:"#1a5a20",opacity:"0.7"}),E.jsx("ellipse",{cx:"650",cy:"558",rx:"16",ry:"5",fill:"#1a5a20",opacity:"0.7"}),E.jsx("ellipse",{cx:"680",cy:"540",rx:"12",ry:"4",fill:"#1a5a20",opacity:"0.6"}),[60,110,155,200,240].map((e,t)=>E.jsxs("g",{children:[E.jsx("polygon",{points:`${e},${480-t*10} ${e-35-t*5},540 ${e+35+t*5},540`,fill:"#071812"}),E.jsx("polygon",{points:`${e},${450-t*10} ${e-28-t*4},510 ${e+28+t*4},510`,fill:"#091e14"}),E.jsx("polygon",{points:`${e},${420-t*10} ${e-20-t*3},480 ${e+20+t*3},480`,fill:"#0b2418"})]},`tl-${t}`)),[960,1010,1055,1100,1140].map((e,t)=>E.jsxs("g",{children:[E.jsx("polygon",{points:`${e},${475-t*8} ${e-35-t*4},540 ${e+35+t*4},540`,fill:"#071812"}),E.jsx("polygon",{points:`${e},${445-t*8} ${e-28-t*3},510 ${e+28+t*3},510`,fill:"#091e14"}),E.jsx("polygon",{points:`${e},${415-t*8} ${e-20-t*2},478 ${e+20+t*2},478`,fill:"#0b2418"})]},`tr-${t}`)),[340,375].map((e,t)=>E.jsxs("g",{children:[E.jsx("polygon",{points:`${e},430 ${e-30},500 ${e+30},500`,fill:"#091c12"}),E.jsx("polygon",{points:`${e},400 ${e-24},470 ${e+24},470`,fill:"#0b2218"}),E.jsx("polygon",{points:`${e},372 ${e-18},440 ${e+18},440`,fill:"#0d2a1e"})]},`tm-${t}`)),[810,845].map((e,t)=>E.jsxs("g",{children:[E.jsx("polygon",{points:`${e},432 ${e-30},500 ${e+30},500`,fill:"#091c12"}),E.jsx("polygon",{points:`${e},402 ${e-24},470 ${e+24},470`,fill:"#0b2218"}),E.jsx("polygon",{points:`${e},374 ${e-18},440 ${e+18},440`,fill:"#0d2a1e"})]},`tmr-${t}`)),E.jsx("ellipse",{cx:"450",cy:"528",rx:"28",ry:"8",fill:"#e06010",opacity:"0.2",style:{animation:"pulse 1.8s ease-in-out infinite alternate"}}),E.jsx("ellipse",{cx:"450",cy:"528",rx:"16",ry:"5",fill:"#f08030",opacity:"0.3",style:{animation:"pulse 1.4s ease-in-out infinite alternate"}}),E.jsx("polygon",{points:"450,506 444,526 456,526",fill:"#e06010",opacity:"0.85",style:{animation:"flicker 0.4s ease-in-out infinite alternate"}}),E.jsx("polygon",{points:"450,510 446,524 454,524",fill:"#f8a020",opacity:"0.9",style:{animation:"flicker 0.6s ease-in-out infinite alternate"}}),E.jsx("polygon",{points:"448,512 445,524 451,524",fill:"#ffe060",opacity:"0.7",style:{animation:"flicker 0.3s ease-in-out infinite alternate"}}),E.jsx("rect",{x:"580",y:"465",width:"20",height:"26",fill:"#1e3a8a",rx:"2"}),E.jsx("rect",{x:"582",y:"455",width:"16",height:"14",fill:"#c8956a",rx:"2"}),E.jsx("polygon",{points:"575,456 590,438 605,456",fill:"#2d1a06"}),E.jsx("rect",{x:"573",y:"454",width:"34",height:"4",fill:"#2d1a06"}),E.jsx("line",{x1:"592",y1:"460",x2:"640",y2:"410",stroke:"#4a2e10",strokeWidth:"2"}),E.jsx("line",{x1:"640",y1:"410",x2:"638",y2:"460",stroke:"#9cc",strokeWidth:"0.8",opacity:"0.6"}),E.jsx("ellipse",{cx:"590",cy:"560",rx:"100",ry:"20",fill:"#2060a0",opacity:"0.12",style:{animation:"pulse 3s ease-in-out infinite alternate"}})]}),E.jsx("div",{className:"absolute inset-0 pointer-events-none",style:{background:"radial-gradient(ellipse at center, transparent 30%, rgba(4,10,18,0.7) 100%)"}}),E.jsx("div",{className:"absolute pointer-events-none",style:{bottom:"14%",left:"31%",width:"220px",height:"120px",background:"radial-gradient(ellipse, rgba(200,80,10,0.18) 0%, transparent 70%)",animation:"pulse 1.6s ease-in-out infinite alternate"}})]})}function Ib({onClose:i}){const[e,t]=Be.useState({master:70,sfx:50,ambience:40,firstPerson:!1,fullscreen:!1}),[s,a]=Be.useState(!1),l=()=>{a(!0),setTimeout(()=>a(!1),1800)};return E.jsx("div",{className:"fixed inset-0 flex items-center justify-center",style:{zIndex:50,background:"rgba(4,10,18,0.6)",backdropFilter:"blur(2px)"},children:E.jsxs("div",{className:"relative w-full max-w-md mx-4 rounded-lg p-6",style:{background:"#1a0e00",border:"2px solid #c97c00",boxShadow:"0 0 40px rgba(201,124,0,0.25), inset 0 0 60px rgba(0,0,0,0.5)"},children:[E.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[E.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",children:[E.jsx("circle",{cx:"12",cy:"12",r:"3",stroke:"#c97c00",strokeWidth:"2"}),E.jsx("path",{d:"M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41",stroke:"#c97c00",strokeWidth:"2",strokeLinecap:"round"})]}),E.jsx("h2",{style:{fontFamily:"'Press Start 2P', monospace",fontSize:"0.95rem",color:"#f0a030",letterSpacing:"0.08em"},children:"OPTIONS"})]}),E.jsx("div",{className:"w-full h-px mb-6",style:{background:"linear-gradient(90deg, transparent, #c97c00, transparent)"}}),E.jsx(Pg,{label:"First Person",value:e.firstPerson,onChange:c=>t(d=>({...d,firstPerson:c}))}),E.jsx(Pg,{label:"Fullscreen",value:e.fullscreen,onChange:c=>t(d=>({...d,fullscreen:c}))}),E.jsxs("div",{className:"mt-4",children:[E.jsx(of,{label:"Master",value:e.master,onChange:c=>t(d=>({...d,master:c}))}),E.jsx(of,{label:"SFX",value:e.sfx,onChange:c=>t(d=>({...d,sfx:c}))}),E.jsx(of,{label:"Ambience",value:e.ambience,onChange:c=>t(d=>({...d,ambience:c}))})]}),E.jsx("div",{className:"w-full h-px my-5",style:{background:"linear-gradient(90deg, transparent, #c97c00, transparent)"}}),E.jsxs("div",{className:"flex gap-3",children:[E.jsx("button",{onClick:l,className:"flex-1 py-3 rounded transition-all duration-150 active:scale-95",style:{fontFamily:"'Press Start 2P', monospace",fontSize:"0.6rem",letterSpacing:"0.08em",background:s?"#1a4a10":"#1e1000",border:`2px solid ${s?"#4aaa20":"#c97c00"}`,color:s?"#80ee40":"#f0a030",boxShadow:s?"0 0 12px rgba(74,170,32,0.3)":"0 0 8px rgba(201,124,0,0.2)"},children:s?"SAVED!":"SAVE"}),E.jsx("button",{onClick:i,className:"flex-1 py-3 rounded transition-all duration-150 active:scale-95",style:{fontFamily:"'Press Start 2P', monospace",fontSize:"0.6rem",letterSpacing:"0.08em",background:"#1e1000",border:"2px solid #5a3a10",color:"#a08060"},children:"CLOSE"})]})]})})}function lf({children:i,onClick:e,variant:t="primary",titleAction:s}){const a={primary:{bg:"#1e1000",border:"#c97c00",text:"#f0a030",glow:"rgba(201,124,0,0.35)",hoverBg:"#2a1800"},secondary:{bg:"#111a0e",border:"#3a6a28",text:"#70c050",glow:"rgba(58,106,40,0.3)",hoverBg:"#182414"},danger:{bg:"#1a0e0e",border:"#6a2828",text:"#c06050",glow:"rgba(106,40,40,0.25)",hoverBg:"#241010"}}[t],[l,c]=Be.useState(!1),d=s?null:i;return E.jsxs("button",{onClick:e,onMouseEnter:()=>c(!0),onMouseLeave:()=>c(!1),"data-title-action":s,className:"w-full py-4 rounded transition-all duration-150 active:scale-95 relative overflow-hidden",style:{fontFamily:"'Press Start 2P', monospace",fontSize:"0.75rem",letterSpacing:"0.1em",background:l?a.hoverBg:a.bg,border:`2px solid ${a.border}`,color:a.text,boxShadow:l?`0 0 20px ${a.glow}, inset 0 0 30px rgba(255,255,255,0.03)`:`0 0 8px ${a.glow}`,transform:l?"translateY(-1px)":"none"},children:[l&&E.jsx("div",{className:"absolute inset-0 pointer-events-none",style:{background:"linear-gradient(180deg, rgba(255,255,255,0.04) 0%, transparent 50%)"}}),d]})}function Ub(){return E.jsxs("div",{className:"text-center mb-12",children:[E.jsxs("div",{className:"flex justify-center items-center gap-3 mb-4",children:[E.jsxs("svg",{width:"32",height:"32",viewBox:"0 0 32 32",fill:"none",children:[E.jsx("rect",{x:"2",y:"8",width:"20",height:"16",rx:"2",fill:"#c97c00",opacity:"0.9"}),E.jsx("polygon",{points:"22,12 30,8 30,24 22,20",fill:"#f0a030",opacity:"0.85"}),E.jsx("circle",{cx:"12",cy:"16",r:"5",fill:"#0a1520"}),E.jsx("circle",{cx:"12",cy:"16",r:"3",fill:"#1e3a60"}),E.jsx("circle",{cx:"13.5",cy:"14.5",r:"1",fill:"#7ab8e8",opacity:"0.8"})]}),E.jsx("span",{style:{color:"#c97c00",fontFamily:"'VT323', monospace",fontSize:"1.2rem"},children:"×"}),E.jsxs("svg",{width:"32",height:"32",viewBox:"0 0 32 32",fill:"none",children:[E.jsx("path",{d:"M6 16 C6 10 12 6 20 10 C26 13 28 18 24 22 C20 26 8 24 6 16Z",fill:"#4a90c4",opacity:"0.8"}),E.jsx("path",{d:"M24 22 C26 20 28 18 28 16 L24 18Z",fill:"#70b8e0",opacity:"0.7"}),E.jsx("circle",{cx:"20",cy:"12",r:"1.5",fill:"#0a1520"}),E.jsx("path",{d:"M6 16 C4 15 2 14 4 12",stroke:"#4a90c4",strokeWidth:"1.5",strokeLinecap:"round"}),E.jsx("path",{d:"M5 19 C3 19 2 17 3 15",stroke:"#70b8e0",strokeWidth:"1.2",strokeLinecap:"round",opacity:"0.7"})]})]}),E.jsx("div",{className:"relative inline-block",style:{animation:"floatTitle 4s ease-in-out infinite"},children:E.jsx("h1",{style:{fontFamily:"'Press Start 2P', monospace",fontSize:"clamp(2rem, 6vw, 3.8rem)",color:"#f0a030",letterSpacing:"0.06em",textShadow:"0 0 30px rgba(240,160,48,0.6), 0 0 60px rgba(201,124,0,0.3), 4px 4px 0 #5a2800",lineHeight:1.2},children:"FILM N FIN"})}),E.jsx("p",{className:"mt-4",style:{fontFamily:"'VT323', monospace",fontSize:"1.3rem",color:"#a08060",letterSpacing:"0.2em"},children:"CAST · CAPTURE · EXPLORE"}),E.jsxs("div",{className:"flex items-center justify-center gap-3 mt-4",children:[E.jsx("div",{className:"h-px w-16",style:{background:"linear-gradient(90deg, transparent, #c97c00)"}}),E.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",children:E.jsx("polygon",{points:"6,0 12,6 6,12 0,6",fill:"#c97c00",opacity:"0.7"})}),E.jsx("div",{className:"h-px w-16",style:{background:"linear-gradient(90deg, #c97c00, transparent)"}})]})]})}function Fb(){const[i,e]=Be.useState("title"),[t,s]=Be.useState(!1);return Be.useEffect(()=>{const a=setTimeout(()=>s(!0),100);return()=>clearTimeout(a)},[]),E.jsxs("div",{className:"size-full relative overflow-hidden select-none",style:{minHeight:"100vh"},children:[E.jsx("style",{children:`
        @keyframes twinkle {
          from { opacity: 0.2; }
          to   { opacity: 1; }
        }
        @keyframes pulse {
          from { opacity: 0.6; transform: scale(0.97); }
          to   { opacity: 1;   transform: scale(1.03); }
        }
        @keyframes flicker {
          from { opacity: 0.7; transform: scaleY(0.9) translateY(1px); }
          to   { opacity: 1;   transform: scaleY(1.1) translateY(-1px); }
        }
        @keyframes floatTitle {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-6px); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}),E.jsx(Db,{}),E.jsxs("div",{className:"relative flex flex-col items-center justify-center size-full px-4",style:{opacity:t?1:0,transition:"opacity 1.2s ease"},children:[E.jsx(Ub,{}),E.jsxs("div",{className:"flex flex-col gap-3 w-full max-w-xs",style:{animation:"fadeInUp 0.8s ease 0.4s both"},children:[E.jsx(lf,{variant:"primary",titleAction:"play",children:"▶   PLAY"}),E.jsx(lf,{variant:"secondary",titleAction:"options",onClick:()=>e("options"),children:"⚙   OPTIONS"}),E.jsx(lf,{variant:"danger",titleAction:"quit",children:"✕   QUIT"})]}),E.jsx("div",{className:"absolute bottom-5 left-1/2 -translate-x-1/2",style:{fontFamily:"'VT323', monospace",fontSize:"0.85rem",color:"#5a4a30",letterSpacing:"0.15em"},children:"v0.1.0  ·  EARLY ACCESS"}),E.jsx("div",{className:"absolute top-4 left-4 opacity-30",children:E.jsx("svg",{width:"40",height:"40",viewBox:"0 0 40 40",children:E.jsx("path",{d:"M0 40 L0 0 L40 0",stroke:"#c97c00",strokeWidth:"2",fill:"none"})})}),E.jsx("div",{className:"absolute top-4 right-4 opacity-30",children:E.jsx("svg",{width:"40",height:"40",viewBox:"0 0 40 40",children:E.jsx("path",{d:"M40 40 L40 0 L0 0",stroke:"#c97c00",strokeWidth:"2",fill:"none"})})}),E.jsx("div",{className:"absolute bottom-4 left-4 opacity-30",children:E.jsx("svg",{width:"40",height:"40",viewBox:"0 0 40 40",children:E.jsx("path",{d:"M0 0 L0 40 L40 40",stroke:"#c97c00",strokeWidth:"2",fill:"none"})})}),E.jsx("div",{className:"absolute bottom-4 right-4 opacity-30",children:E.jsx("svg",{width:"40",height:"40",viewBox:"0 0 40 40",children:E.jsx("path",{d:"M40 0 L40 40 L0 40",stroke:"#c97c00",strokeWidth:"2",fill:"none"})})})]}),i==="options"&&E.jsx(Ib,{onClose:()=>e("title")})]})}function Ob({onStart:i,onOptions:e,onResetProgress:t}){const s=Be.useRef(null);return Be.useEffect(()=>{const a=s.current;if(!a)return;const l=y=>Array.from(a.querySelectorAll("button")).find(M=>(M.textContent||"").replace(/\s+/g," ").trim().toUpperCase().includes(y)),c=a.querySelector('[data-title-action="play"]')??l("PLAY"),d=a.querySelector('[data-title-action="quit"]')??l("QUIT"),h=a.querySelector('[data-title-action="options"]')??l("OPTIONS"),p=Array.from(a.querySelectorAll("div")).find(y=>{const M=(y.textContent||"").replace(/\s+/g," ").trim();return y.children.length===0&&(M.includes("EARLY ACCESS")||M.includes("v0.1.0"))});if(p&&(p.style.display="none"),!c&&!h&&!d)return;const v=y=>{y.preventDefault(),y.stopPropagation(),i()};c==null||c.addEventListener("click",v,!0);let _=null;d&&(d.classList.add("sp-title-reset-button"),_=y=>{y.preventDefault(),y.stopPropagation(),t()},d.addEventListener("click",_,!0));const g=y=>{y.preventDefault(),y.stopPropagation(),e()};return h==null||h.addEventListener("click",g,!0),()=>{c==null||c.removeEventListener("click",v,!0),d&&_&&d.removeEventListener("click",_,!0),h==null||h.removeEventListener("click",g,!0)}},[i,e,t]),E.jsxs("div",{ref:s,className:"sp-title-screen-bridge",style:{position:"fixed",inset:0,zIndex:60},children:[E.jsx("style",{children:`
        .sp-title-screen-bridge {
          overflow: hidden;
          background: #06111e;
        }
        .sp-title-screen-bridge > div:not(.sp-title-version-tag) {
          width: 100vw !important;
          height: 100vh !important;
        }
        .sp-title-screen-bridge .absolute { position: absolute !important; }
        .sp-title-screen-bridge .relative { position: relative !important; }
        .sp-title-screen-bridge .fixed { position: fixed !important; }
        .sp-title-screen-bridge .inset-0 { inset: 0 !important; }
        .sp-title-screen-bridge .bottom-0 { bottom: 0 !important; }
        .sp-title-screen-bridge .bottom-5 { bottom: 1.25rem !important; }
        .sp-title-screen-bridge .top-4 { top: 1rem !important; }
        .sp-title-screen-bridge .left-4 { left: 1rem !important; }
        .sp-title-screen-bridge .right-4 { right: 1rem !important; }
        .sp-title-screen-bridge .left-1/2 { left: 50% !important; }
        .sp-title-screen-bridge .-translate-x-1/2 { transform: translateX(-50%) !important; }
        .sp-title-screen-bridge .w-full { width: 100% !important; }
        .sp-title-screen-bridge .h-full { height: 100% !important; }
        .sp-title-screen-bridge .size-full { width: 100% !important; height: 100% !important; }
        .sp-title-screen-bridge .overflow-hidden { overflow: hidden !important; }
        .sp-title-screen-bridge .pointer-events-none { pointer-events: none !important; }
        .sp-title-screen-bridge .flex { display: flex !important; }
        .sp-title-screen-bridge .flex-col { flex-direction: column !important; }
        .sp-title-screen-bridge .items-center { align-items: center !important; }
        .sp-title-screen-bridge .justify-center { justify-content: center !important; }
        .sp-title-screen-bridge .justify-between { justify-content: space-between !important; }
        .sp-title-screen-bridge .text-center { text-align: center !important; }
        .sp-title-screen-bridge .mx-4 { margin-left: 1rem !important; margin-right: 1rem !important; }
        .sp-title-screen-bridge .mt-4 { margin-top: 1rem !important; }
        .sp-title-screen-bridge .mb-4 { margin-bottom: 1rem !important; }
        .sp-title-screen-bridge .mb-5 { margin-bottom: 1.25rem !important; }
        .sp-title-screen-bridge .mb-12 { margin-bottom: 3rem !important; }
        .sp-title-screen-bridge .gap-3 { gap: 0.75rem !important; }
        .sp-title-screen-bridge .px-4 { padding-left: 1rem !important; padding-right: 1rem !important; }
        .sp-title-screen-bridge .py-3 { padding-top: 0.75rem !important; padding-bottom: 0.75rem !important; }
        .sp-title-screen-bridge .py-4 { padding-top: 1rem !important; padding-bottom: 1rem !important; }
        .sp-title-screen-bridge .max-w-xs { max-width: 20rem !important; }
        .sp-title-screen-bridge button { font: inherit; }
        .sp-title-screen-bridge svg { display: block; }
        .sp-title-screen-bridge .size-full.relative.overflow-hidden.select-none {
          min-height: 100vh !important;
        }
        .sp-title-screen-bridge .relative.flex.flex-col.items-center.justify-center.size-full {
          justify-content: center !important;
          align-items: center !important;
          padding-top: 0 !important;
          padding-left: 0 !important;
          padding-right: 0 !important;
        }
        .sp-title-screen-bridge .text-center.mb-12 {
          margin-bottom: 1.3rem !important;
        }
        .sp-title-screen-bridge .flex.flex-col.gap-3.w-full.max-w-xs {
          width: min(72vw, 300px) !important;
          max-width: 300px !important;
          gap: 0.5rem !important;
          margin-top: 0.1rem !important;
        }
        .sp-title-screen-bridge .flex.flex-col.gap-3.w-full.max-w-xs > button {
          min-height: 38px !important;
          padding-top: 0.4rem !important;
          padding-bottom: 0.4rem !important;
          font-size: 0.54rem !important;
          letter-spacing: 0.12em !important;
          border-width: 2px !important;
        }
        .sp-title-screen-bridge [data-title-action] {
          position: relative !important;
          color: transparent !important;
          font-size: 0 !important;
          line-height: 0 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
        .sp-title-screen-bridge [data-title-action]::before {
          display: block;
          position: absolute;
          inset: 0;
          padding-top: 0.68rem;
          margin: 0;
          font-family: 'Press Start 2P', monospace;
          font-size: 0.54rem;
          line-height: 1;
          text-align: center;
        }
        .sp-title-screen-bridge [data-title-action="play"]::before { content: '▶  PLAY'; color:#f0a030; }
        .sp-title-screen-bridge [data-title-action="options"]::before { content: '⚙  OPTIONS'; color:#70c050; }
        .sp-title-screen-bridge [data-title-action="quit"]::before { content: '↻  RESET PROGRESS'; color:#c06050; }
        .sp-title-screen-bridge .sp-title-reset-button {
          color: transparent !important;
          position: relative !important;
          font-size: 0 !important;
          line-height: 0 !important;
        }
        .sp-title-screen-bridge .sp-title-reset-button::after {
          display: none;
        }
        .sp-title-screen-bridge h1 {
          font-size: clamp(2.65rem, 6vw, 4.8rem) !important;
          letter-spacing: 0.08em !important;
          text-shadow: 0 0 28px rgba(240,160,48,0.7), 0 0 56px rgba(201,124,0,0.48), 4px 4px 0 #5a2800 !important;
        }
        .sp-title-screen-bridge p {
          margin-top: 0.8rem !important;
          font-size: 1.12rem !important;
          letter-spacing: 0.18em !important;
        }
        .sp-title-version-tag {
          position: fixed !important;
          left: 50% !important;
          bottom: 1.15rem !important;
          transform: translateX(-50%) !important;
          z-index: 100 !important;
          font-family: 'VT323', monospace !important;
          font-size: 0.82rem !important;
          letter-spacing: 0.12em !important;
          color: #a08060 !important;
          text-shadow: 0 0 6px rgba(201, 124, 0, 0.25) !important;
          white-space: nowrap !important;
          pointer-events: none !important;
        }
      `}),E.jsx(Fb,{}),E.jsx("div",{className:"sp-title-version-tag",children:"v0.1.0 · EARLY ACCESS"})]})}const lh=[{id:"soggy_frog",name:"Soggy Frog",rarity:"common",flavor:"Found tangled in pondweed. Seems unbothered.",weight:.3},{id:"sunset_guppy",name:"Sunset Guppy",rarity:"common",flavor:"Scales shimmer like a tiny setting sun.",weight:.28},{id:"derpy_axolotl",name:"Derpy Axolotl",rarity:"rare",flavor:"Perpetually surprised. Perpetually adorable.",weight:.18},{id:"mossy_turtle",name:"Mossy Turtle",rarity:"rare",flavor:"An entire ecosystem on its back. Respectable.",weight:.14},{id:"cosmic_koi",name:"Cosmic Koi",rarity:"legendary",flavor:"Swims between the stars. Or maybe just the lily pads.",weight:.06},{id:"glitchy_duck",name:"Glitchy Duck",rarity:"legendary",flavor:"ERROR: CUTE DETECTED. RENDERING ANYWAY.",weight:.04}],us={common:"#7ec88a",rare:"#5ab4e0",legendary:"#c880f0"},kb={common:"Common",rare:"★ Rare",legendary:"✦ LEGENDARY"};function zb(i=!1,e=!1){const t=lh.map(l=>({...l,weight:l.weight*(l.rarity==="legendary"?e?3:i?1.5:1:l.rarity==="rare"&&i?2:1)})),s=t.reduce((l,c)=>l+c.weight,0);let a=Math.random()*s;for(const l of t)if(a-=l.weight,a<=0)return l;return lh[0]}const Bb={common:5,rare:20,legendary:75},Vb=[{id:"lucky_lure",name:"Lucky Lure",icon:"🎣",cost:15,desc:"Increases rare fish odds."},{id:"comfy_chair",name:"Comfy Chair",icon:"🪑",cost:30,desc:"Bite window lasts 50% longer."},{id:"bigger_net",name:"Bigger Net",icon:"🥅",cost:50,desc:"Reel zone is slightly wider."},{id:"night_lamp",name:"Night Lamp",icon:"🏮",cost:40,desc:"Brighter campfire at night."},{id:"ancient_rod",name:"Ancient Rod",icon:"⚱️",cost:100,desc:"Legendary fish appear more often."},{id:"cozy_blanket",name:"Cozy Blanket",icon:"🧣",cost:20,desc:"Nothing. Just cozy."}];function Hb(){let i=null,e=null,t=null,s=null,a=null,l={master:.72,music:.6,sfx:.78,ambience:.34},c=!0;const d=()=>(i||(i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),t=i.createGain(),s=i.createGain(),a=i.createGain(),e.connect(i.destination),t.connect(e),s.connect(e),a.connect(e),h(l)),i),h=y=>{l={...l,...y},e&&t&&s&&a&&(e.gain.value=l.master,t.gain.value=l.sfx*l.master,s.gain.value=l.ambience*l.master,a.gain.value=l.music*l.master)},p=(y,M,R,x,S,N=0)=>{const D=d(),T=D.createOscillator(),U=D.createGain();T.type=M,T.frequency.setValueAtTime(y,D.currentTime+N),S&&T.frequency.exponentialRampToValueAtTime(S,D.currentTime+N+R),U.gain.setValueAtTime(x,D.currentTime+N),U.gain.exponentialRampToValueAtTime(.001,D.currentTime+N+R),T.connect(U),U.connect(t),T.start(D.currentTime+N),T.stop(D.currentTime+N+R)},v=(y,M,R,x,S="bandpass",N=0,D)=>{const T=d(),U=Math.floor(T.sampleRate*y),I=T.createBuffer(1,U,T.sampleRate),k=I.getChannelData(0);for(let G=0;G<U;G++)k[G]=Math.random()*2-1;const b=T.createBufferSource(),L=T.createBiquadFilter(),H=T.createGain();b.buffer=I,L.type=S,L.frequency.value=M,L.Q.value=R,H.gain.setValueAtTime(x,T.currentTime+N),H.gain.exponentialRampToValueAtTime(.001,T.currentTime+N+y),b.connect(L),L.connect(H),H.connect(D??t),b.start(T.currentTime+N)};let _=!1;return{startAmbient:()=>{if(_)return;_=!0;const y=d();[174.6,220,261.6].forEach(R=>{const x=y.createOscillator(),S=y.createGain(),N=y.createBiquadFilter();x.type="sine",x.frequency.value=R,N.type="lowpass",N.frequency.value=380,S.gain.value=.014,x.connect(N),N.connect(S),S.connect(a),x.start()});const M=()=>{v(.025,3e3+Math.random()*2e3,.3,.007,"highpass",0,s),setTimeout(M,100+Math.random()*450)};setTimeout(M,1200)},setVolumes:h,playCast:()=>{p(130,"sine",.38,.22,48),v(.2,700,.3,.06,"highpass")},playSplash:()=>{c&&(v(.14,2600,.4,.45),v(.22,800,.7,.14))},playBite:()=>{[0,.07,.14].forEach((y,M)=>p(880+M*220,"sine",.1,.18,void 0,y))},playShutter:()=>{v(.022,4e3,.2,.7,"highpass"),p(80,"sawtooth",.38,.12,28,.03)},playPageTurn:()=>{v(.24,3500,.5,.13,"highpass")},playReel:()=>{p(440,"square",.04,.06)},playSuccess:()=>{[440,550,660].forEach((y,M)=>p(y,"triangle",.24,.13,void 0,M*.1))},playLegendary:()=>{[523,659,784,1047].forEach((y,M)=>p(y,"sine",.32,.15,void 0,M*.12))},playMiss:()=>{p(200,"square",.16,.07,100)},playSticker:()=>{p(660,"sine",.08,.1)},setWaterSounds:y=>{c=y}}}const Gb=(i,e,t,s)=>{const a=Math.sin(s*1.5)*3;i.save(),i.translate(e,t+a),i.fillStyle="#5fb86e",i.beginPath(),i.ellipse(0,5,36,30,0,0,Math.PI*2),i.fill(),i.fillStyle="#a8deb0",i.beginPath(),i.ellipse(0,14,20,16,0,0,Math.PI*2),i.fill();for(const c of[-17,17])i.fillStyle="#d8f0dc",i.beginPath(),i.arc(c,-20,13,0,Math.PI*2),i.fill(),i.fillStyle="#1a2a1a",i.beginPath(),i.arc(c+2,-19,6,0,Math.PI*2),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(c+4,-21,2.5,0,Math.PI*2),i.fill();i.strokeStyle="#3d8a50",i.lineWidth=2.5,i.lineCap="round",i.beginPath(),i.arc(0,8,15,.1,Math.PI-.1),i.stroke();const l=Math.sin(s*2.8)*.5+.5;i.fillStyle=`rgba(80,190,230,${.65+l*.35})`,i.beginPath(),i.arc(14,28+l*8,4-l*1.8,0,Math.PI*2),i.fill(),i.fillStyle="#5aaf6e",i.beginPath(),i.ellipse(-30,24,14,8,-.4,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(30,24,14,8,.4,0,Math.PI*2),i.fill(),i.restore()},Wb=(i,e,t,s)=>{const a=Math.sin(s*2.2)*5,l=Math.sin(s*3.5)*.14;i.save(),i.translate(e,t+a),i.rotate(l);const c=Math.sin(s*4)*8;i.fillStyle="#e06840",i.beginPath(),i.moveTo(-28,0),i.bezierCurveTo(-55+c,-24,-60+c,-10,-52,0),i.bezierCurveTo(-60+c,10,-55+c,24,-28,0),i.fill();const d=i.createLinearGradient(-28,-22,28,18);d.addColorStop(0,"#ffd878"),d.addColorStop(.45,"#ff9050"),d.addColorStop(1,"#df5080"),i.fillStyle=d,i.beginPath(),i.ellipse(0,0,33,21,0,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255,170,80,0.82)",i.beginPath(),i.moveTo(4,-20),i.lineTo(14,-38),i.lineTo(22,-20),i.closePath(),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(22,-5,9,0,Math.PI*2),i.fill(),i.fillStyle="#1a1a1a",i.beginPath(),i.arc(24,-5,5,0,Math.PI*2),i.fill(),i.restore()},Xb=(i,e,t,s)=>{const a=Math.sin(s*1.2)*4;i.save(),i.translate(e,t+a),i.fillStyle="#ffaabf",i.beginPath(),i.moveTo(-22,12),i.bezierCurveTo(-58,2,-65,28,-42,22),i.bezierCurveTo(-58,38,-30,35,-22,18),i.closePath(),i.fill(),i.fillStyle="#ffb8cc",i.beginPath(),i.ellipse(0,6,40,26,0,0,Math.PI*2),i.fill(),i.fillStyle="#ffdce8",i.beginPath(),i.ellipse(5,12,25,16,0,0,Math.PI*2),i.fill();for(let l=0;l<3;l++){const c=-18+l*13;i.strokeStyle=["#ff6090","#ff70a0","#ff80b0"][l],i.lineWidth=3.5,i.beginPath(),i.moveTo(c,-14),i.lineTo(c,-40+l*2),i.stroke();for(let d=0;d<3;d++){const h=-20-d*7,p=Math.sin(s*2.2+l+d*.7)*5;i.lineWidth=2,i.beginPath(),i.moveTo(c,h),i.lineTo(c+9+p,h-5),i.stroke(),i.beginPath(),i.moveTo(c,h),i.lineTo(c-9-p,h-5),i.stroke()}}for(const l of[-14,18])i.fillStyle="#fff",i.beginPath(),i.arc(l,-8,12,0,Math.PI*2),i.fill(),i.fillStyle="#2a1a2a",i.beginPath(),i.arc(l+(l<0?3:-3),-7,6,0,Math.PI*2),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(l+(l<0?5:-1),-10,2.5,0,Math.PI*2),i.fill();i.strokeStyle="#d06080",i.lineWidth=3,i.lineCap="round",i.beginPath(),i.arc(3,6,18,.05,Math.PI-.05),i.stroke(),i.restore()},jb=(i,e,t,s)=>{const a=Math.sin(s*.8)*2;i.save(),i.translate(e,t+a),i.fillStyle="#4a7a4a",i.beginPath(),i.ellipse(0,0,46,37,0,0,Math.PI*2),i.fill(),i.strokeStyle="#2a5a2a",i.lineWidth=1.8,[[0,-24],[20,-14],[20,14],[0,24],[-20,14],[-20,-14]].forEach(([l,c])=>{i.beginPath(),i.moveTo(0,0),i.lineTo(l,c),i.stroke()}),i.fillStyle="#7dba5a",[[8,-26],[26,4],[-22,-16],[4,29]].forEach(([l,c])=>{i.beginPath(),i.arc(l,c,5,0,Math.PI*2),i.fill()}),i.fillStyle="#5aa05a",i.beginPath(),i.ellipse(36,-4,19,14,.25,0,Math.PI*2),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(44,-10,7,0,Math.PI*2),i.fill(),i.fillStyle="#1a2a1a",i.beginPath(),i.arc(45,-9,3.5,0,Math.PI*2),i.fill(),i.restore()},Yb=(i,e,t,s)=>{const a=Math.sin(s*1.8)*6,l=Math.sin(s*2.8)*.1;i.save(),i.translate(e,t+a),i.rotate(l);const c=i.createRadialGradient(0,0,15,0,0,100);c.addColorStop(0,"rgba(160,80,255,0.28)"),c.addColorStop(1,"rgba(40,0,120,0)"),i.fillStyle=c,i.beginPath(),i.arc(0,0,100,0,Math.PI*2),i.fill();const d=Math.sin(s*3.2)*14;i.fillStyle="#7050c0",i.beginPath(),i.moveTo(-28,0),i.bezierCurveTo(-58+d,-26,-64+d,-8,-56,0),i.bezierCurveTo(-64+d,8,-58+d,26,-28,0),i.fill();const h=i.createLinearGradient(-28,-24,28,24);h.addColorStop(0,"#c8a8ff"),h.addColorStop(.35,"#8858e8"),h.addColorStop(1,"#ff78ff"),i.fillStyle=h,i.beginPath(),i.ellipse(0,0,36,22,0,0,Math.PI*2),i.fill(),[[8,-9],[16,5],[-6,11],[-16,-5],[0,-15]].forEach(([p,v])=>{const _=.5+Math.sin(s*1.8+p*.5)*.4;i.fillStyle=`rgba(255,255,255,${_})`,i.beginPath(),i.arc(p,v,2.5+Math.sin(s*2.5+p*.4)*1.5,0,Math.PI*2),i.fill()}),i.fillStyle="#fff",i.beginPath(),i.arc(25,-5,10,0,Math.PI*2),i.fill(),i.fillStyle="#2a001a",i.beginPath(),i.arc(26,-5,6,0,Math.PI*2),i.fill(),i.restore()},$b=(i,e,t,s)=>{const a=Math.sin(s*2.1)*3,l=Math.sin(s*6.7)>.62;i.save(),i.translate(e,t+a),l&&(i.save(),i.globalAlpha=.45,i.fillStyle="rgba(255,0,80,0.6)",i.save(),i.translate(-4,0),i.beginPath(),i.ellipse(0,8,38,30,0,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(22,-18,22,20,.3,0,Math.PI*2),i.fill(),i.restore(),i.restore()),i.fillStyle="#ffe040",i.beginPath(),i.ellipse(0,8,38,30,0,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(22,-18,22,20,.3,0,Math.PI*2),i.fill(),i.fillStyle="#ff8c00",i.beginPath(),i.ellipse(40,-14,15,7,.1,0,Math.PI*2),i.fill(),i.strokeStyle="#c06000",i.lineWidth=1,i.beginPath(),i.moveTo(28,-14),i.lineTo(50,-14),i.stroke(),i.fillStyle="#fff",i.beginPath(),i.arc(28,-23,7,0,Math.PI*2),i.fill(),i.fillStyle="#1a1a1a",i.beginPath(),i.arc(29,-22,3.5,0,Math.PI*2),i.fill(),l&&(i.fillStyle="rgba(0,255,255,0.1)",i.fillRect(-45,-6,90,9)),i.restore()},Ua={soggy_frog:Gb,sunset_guppy:Wb,derpy_axolotl:Xb,mossy_turtle:jb,cosmic_koi:Yb,glitchy_duck:$b};function ps(i,e,t){return i+(e-i)*t}function qb(i,e,t){return[ps(i[0],e[0],t),ps(i[1],e[1],t),ps(i[2],e[2],t)]}function cf([i,e,t]){return(i|0)<<16|(e|0)<<8|(t|0)}function Sc([i,e,t]){return`rgb(${i|0},${e|0},${t|0})`}const cs=[{t:0,sTop:[2,5,16],sUp:[4,9,21],sMid:[6,14,32],sBot:[8,16,36],ambC:[60,80,140],ambI:.62,sunC:[160,190,255],sunI:.9,sx:-10,sy:20,sz:-4,fogC:[14,22,44],starOp:1},{t:.2,sTop:[5,8,18],sUp:[12,10,38],sMid:[18,10,44],sBot:[24,12,52],ambC:[55,65,120],ambI:.55,sunC:[140,160,230],sunI:.75,sx:-14,sy:16,sz:-8,fogC:[12,18,38],starOp:.85},{t:.27,sTop:[7,8,14],sUp:[24,14,36],sMid:[180,52,20],sBot:[228,88,48],ambC:[50,25,16],ambI:.55,sunC:[255,120,48],sunI:1.2,sx:-16,sy:6,sz:-8,fogC:[30,14,18],starOp:.3},{t:.35,sTop:[10,18,42],sUp:[28,48,90],sMid:[90,130,170],sBot:[220,168,90],ambC:[200,160,100],ambI:.65,sunC:[255,210,130],sunI:1.8,sx:-12,sy:14,sz:-6,fogC:[40,70,110],starOp:0},{t:.5,sTop:[26,72,136],sUp:[48,110,190],sMid:[100,160,210],sBot:[160,200,230],ambC:[255,248,220],ambI:.95,sunC:[255,250,230],sunI:2.3,sx:5,sy:26,sz:-8,fogC:[80,140,190],starOp:0},{t:.65,sTop:[14,40,80],sUp:[38,78,158],sMid:[80,140,190],sBot:[220,195,100],ambC:[255,220,160],ambI:.8,sunC:[255,210,140],sunI:2,sx:16,sy:14,sz:6,fogC:[70,110,160],starOp:0},{t:.73,sTop:[8,6,14],sUp:[28,10,40],sMid:[148,48,18],sBot:[230,84,36],ambC:[255,96,48],ambI:.55,sunC:[255,80,30],sunI:1.6,sx:20,sy:7,sz:8,fogC:[50,20,30],starOp:.1},{t:.83,sTop:[5,4,8],sUp:[14,6,22],sMid:[50,10,22],sBot:[80,14,28],ambC:[62,72,130],ambI:.58,sunC:[150,170,240],sunI:.82,sx:-6,sy:18,sz:-4,fogC:[12,16,36],starOp:.65},{t:1,sTop:[2,5,16],sUp:[4,9,21],sMid:[6,14,32],sBot:[8,16,36],ambC:[60,80,140],ambI:.62,sunC:[160,190,255],sunI:.9,sx:-10,sy:20,sz:-4,fogC:[14,22,44],starOp:1}];function Zb(i){let e=cs[0],t=cs[cs.length-1];for(let c=0;c<cs.length-1;c++)if(i>=cs[c].t&&i<=cs[c+1].t){e=cs[c],t=cs[c+1];break}const s=t.t===e.t?0:Math.max(0,Math.min(1,(i-e.t)/(t.t-e.t))),a=(c,d)=>qb(c,d,s),l=(c,d)=>ps(c,d,s);return{skyGrad:`linear-gradient(to bottom,${Sc(a(e.sTop,t.sTop))} 0%,${Sc(a(e.sUp,t.sUp))} 28%,${Sc(a(e.sMid,t.sMid))} 65%,${Sc(a(e.sBot,t.sBot))} 100%)`,starOp:l(e.starOp,t.starOp),ambCol:cf(a(e.ambC,t.ambC)),ambInt:l(e.ambI,t.ambI),sunCol:cf(a(e.sunC,t.sunC)),sunInt:l(e.sunI,t.sunI),sunX:l(e.sx,t.sx),sunY:l(e.sy,t.sy),sunZ:l(e.sz,t.sz),fogCol:cf(a(e.fogC,t.fogC))}}const tr=new V(.6,3.5,-4.2),dn=new V(-2.2,-.22,3),Rg=-8,Ng=7,Lg=-12,Kb=0,ms={minX:-8.2,maxX:7.6,minZ:-10.8,maxZ:5.4},Mc={minX:-30,maxX:30,minZ:-36,maxZ:12};function Oc(i,e,t=0){return(i/(9+t))**2+((e+5)/(8+t))**2<1}function ii(i,e,t=2){return!Oc(i,e,t)}function Jb(i,e,t=.35){return Oc(i,e,t)?!1:i>=ms.minX&&i<=ms.maxX&&e>=ms.minZ&&e<=ms.maxZ}function Qb(i,e){return{x:Math.max(ms.minX,Math.min(ms.maxX,i)),z:Math.max(ms.minZ,Math.min(ms.maxZ,e))}}function e2(i,e){return{x:Math.max(Mc.minX,Math.min(Mc.maxX,i)),z:Math.max(Mc.minZ,Math.min(Mc.maxZ,e))}}function t2(i){const e=window.innerWidth,t=window.innerHeight,s=new xb({antialias:!0,alpha:!0});s.setPixelRatio(Math.min(window.devicePixelRatio,2)),s.setSize(e,t),s.shadowMap.enabled=!0,s.shadowMap.type=Dg,s.toneMapping=dh,s.toneMappingExposure=1,i.appendChild(s.domElement),Object.assign(s.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",pointerEvents:"none"});const a=new xy;a.fog=new wh(528414,.013);const l=new Ri(52,e/t,.1,300);l.position.set(0,15,22),l.lookAt(0,0,-3),a.add(l);const c=new Cn,d=[],h=[];for(let _e=0;_e<220;_e++){const C=120+Math.random()*140,F=Math.random()*Math.PI*2,J=Math.acos(2*Math.random()-1),fe=C*Math.sin(J)*Math.cos(F),we=C*Math.cos(J),Ye=C*Math.sin(J)*Math.sin(F);d.push(fe,we,Ye);const ze=.7+Math.random()*.3;h.push(ze,ze,ze)}const p=new Pn;p.setAttribute("position",new sn(d,3)),p.setAttribute("color",new sn(h,3));const v=new eh({size:.28,transparent:!0,opacity:.95,vertexColors:!0,depthWrite:!1,sizeAttenuation:!0}),_=new F0(p,v);_.renderOrder=-1,_.frustumCulled=!1,c.add(_),a.add(c);const g=new yb(l,i);g.mouseButtons={LEFT:null,MIDDLE:gs.DOLLY,RIGHT:gs.ROTATE},g.touches={ONE:null,TWO:Bs.DOLLY_ROTATE},g.enableDamping=!0,g.dampingFactor=.08,g.minDistance=6,g.maxDistance=50,g.minPolarAngle=.12,g.maxPolarAngle=Math.PI*.44,g.target.set(0,0,-3);const y=new x1(3952776,.62);a.add(y);const M=new v1(10533119,.9);M.position.set(-10,20,-4),M.castShadow=!0,M.shadow.mapSize.set(1024,1024),M.shadow.camera.near=.1,M.shadow.camera.far=100,M.shadow.camera.left=-28,M.shadow.camera.right=28,M.shadow.camera.top=28,M.shadow.camera.bottom=-28,a.add(M);const R=new p1(6324416,1714708,.4);a.add(R);const x=(_e,C=!0)=>new Y0({color:_e,flatShading:C}),S=0,N=-6,D=9.2,T=7.2,U=new Gs(100,90,52,52);U.rotateX(-Math.PI/2);const I=U.attributes.position,k=new Float32Array(I.count*3);for(let _e=0;_e<I.count;_e++){const C=I.getX(_e),F=I.getZ(_e),J=(C-S)/D,fe=(F-N)/T,we=Math.sqrt(J*J+fe*fe),Ye=Math.sin(C*.21)*.9+Math.cos(F*.17)*.7+Math.sin(C*.48+F*.35)*.35;let ze;if(we<1)ze=-.08;else if(we<1.38){const Tn=Math.max(0,Math.min(1,(we-1)/.38)),P=Tn*Tn*(3-2*Tn);ze=-.08*(1-P)+Ye*P}else ze=Ye;I.setY(_e,ze);const At=Math.max(0,Math.min(1,1-Math.max(0,we-1)/.75)),zt=Math.max(0,Math.min(1,(ze+.4)/1.8)),pt=.5+.5*Math.sin(C*.11+F*.08+ze*.6),Jt=new Mt(7294255),dt=new Mt(5205039),Xt=new Mt(7176512),Pt=new Mt(4998464);let hn=new Mt;ze>.9?hn.copy(Pt):ze>.25?hn.copy(dt).lerp(Pt,.16+zt*.08):At>.35?hn.copy(Jt).lerp(Xt,.25+pt*.15):hn.copy(dt).lerp(Xt,.2+pt*.18),hn.offsetHSL(0,0,At*.02-.015+(pt-.5)*.01),k[_e*3]=hn.r,k[_e*3+1]=hn.g,k[_e*3+2]=hn.b}U.setAttribute("color",new hi(k,3)),U.computeVertexNormals();const b=new st(U,new Y0({vertexColors:!0,flatShading:!0}));b.receiveShadow=!0,a.add(b);const L=(_e,C,F,J,fe,we,Ye)=>{const ze=new Cn,At=new st(new zi(J,F,we,1),x(fe));At.position.y=0,ze.add(At);const zt=new st(new zi(J*.55,F*.7,we-1,1),x(fe));if(zt.position.set(J*.28,F*.08,J*.14),ze.add(zt),Ye>0){const pt=new st(new zi(J*Ye,F*Ye*1.1,we,1),x(14477550));pt.position.y=F*(.5-Ye*.4),ze.add(pt)}ze.position.set(_e,F/2-2,C),ze.rotation.y=Math.random()*Math.PI,a.add(ze)};L(-4,-34,32,16,2831682,5,.32),L(12,-38,28,14,3160136,5,.28),L(-18,-36,30,15,2633276,6,.3),L(26,-32,24,12,3029064,5,.25),L(-28,-30,26,13,2502720,5,.28),L(3,-44,38,19,2370104,5,.35),L(-10,-42,34,17,2107448,6,.32),L(32,-18,20,10,3160136,5,.22),L(-32,-20,22,11,2765892,5,.24),L(36,-8,18,9,3423308,5,.2),L(-36,-6,20,10,2897476,5,.22),L(30,4,16,8,3686478,5,.18),L(-30,6,17,9,3160136,5,.2),L(-20,-16,14,7,3818580,5,.16),L(20,-14,13,6,3950166,5,.14),L(-16,-10,11,5,4213338,5,.12),L(16,-8,10,5,4344924,5,.1);const H=(_e,C,F,J=0,fe=0)=>{const we=new Cn,Ye=new st(new In(.07,.14,F*.3,5),x(3809296));Ye.position.y=F*.15,we.add(Ye);let ze=F*.3,At=F*.44;for(let zt=0;zt<4;zt++){const pt=F*.4*(1-zt*.2),Jt=At*(1-zt*.24),dt=new st(new zi(Jt,pt,7,1),x(zt<2?1187864:792080));dt.position.y=ze+pt*.36,ze+=pt*.52,At=Jt,we.add(dt)}return we.position.set(_e,0,C),we.rotation.set(0,fe,J),we};[[-8,5],[-10,3],[-12,6],[-9,8],[-11,10],[-7,7],[-13,3],[-14,7],[-10,11],[-8,12]].forEach(([_e,C],F)=>{ii(_e,C,1.5)&&a.add(H(_e,C,4+Math.random()*3,.03*(Math.random()-.5),Math.random()*Math.PI*2))}),[[8,4],[10,2],[12,5],[9,7],[11,9],[7,6],[14,4],[13,8]].forEach(([_e,C])=>{ii(_e,C,1.5)&&a.add(H(_e,C,3.5+Math.random()*2.5,.03*(Math.random()-.5),Math.random()*Math.PI*2))}),[[-5,-14],[-3,-15],[0,-16],[3,-15],[5,-14],[-7,-13],[6,-13],[-2,-17],[2,-17],[-4,-16],[4,-16]].forEach(([_e,C])=>{ii(_e,C,1)&&a.add(H(_e,C,5+Math.random()*3.5,.025*(Math.random()-.5),Math.random()*Math.PI*2))});for(let _e=0;_e<14;_e++){const C=(Math.random()-.5)*28,F=-12-Math.random()*8;ii(C,F,0)&&a.add(H(C,F,3+Math.random()*3,.02*(Math.random()-.5),Math.random()*Math.PI*2))}for(let _e=0;_e<18;_e++){const C=(Math.random()-.5)*34,F=-16-Math.random()*16;ii(C,F,0)&&a.add(H(C,F,2.4+Math.random()*2.8,.015*(Math.random()-.5),Math.random()*Math.PI*2))}for(let _e=0;_e<12;_e++){const C=(Math.random()-.5)*24,F=-22-Math.random()*10;ii(C,F,0)&&a.add(H(C,F,1.8+Math.random()*1.8,.01*(Math.random()-.5),Math.random()*Math.PI*2))}const G=[16746666,16768324,16769184,16737928,16763989,11197951];for(let _e=0;_e<40;_e++){const C=Math.random()*Math.PI*2,F=10+Math.random()*4.5,J=S+Math.cos(C)*F*D/9,fe=N+Math.sin(C)*F*T/9;if(!ii(J,fe,.4))continue;const we=new Cn,Ye=new st(new In(.01,.013,.22+Math.random()*.18,4),x(3825704));Ye.position.y=.11,we.add(Ye);const ze=new st(new ks(.055+Math.random()*.045,6,4),x(G[_e%6]));ze.position.y=.26+Math.random()*.1,we.add(ze),we.position.set(J,0,fe),we.rotation.y=Math.random()*Math.PI*2,a.add(we)}for(let _e=0;_e<28;_e++){const C=_e/28*Math.PI*2,F=9.4+Math.random()*2,J=S+Math.cos(C)*F,fe=N+Math.sin(C)*F*(T/D),we=new st(new ds(.1+Math.random()*.3,0),x(7366752));we.position.set(J,-.05,fe),we.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),we.castShadow=!0,a.add(we)}for(let _e=0;_e<40;_e++){const C=(Math.random()-.5)*34,F=-14-Math.random()*18;if(!ii(C,F,.8))continue;const J=new st(new ds(.16+Math.random()*.34,0),x(6445131));J.position.set(C,-.04+Math.random()*.06,F),J.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),J.castShadow=!0,a.add(J)}for(let _e=0;_e<60;_e++){const C=(Math.random()-.5)*36,F=-12-Math.random()*20;if(!ii(C,F,.8))continue;const J=new Cn,fe=new st(new In(.008,.012,.15+Math.random()*.08,4),x(3496478));fe.position.y=.08,J.add(fe);const we=new st(new fi(.08+Math.random()*.04,.06,.08+Math.random()*.04),x(G[_e%6]));we.position.y=.18,J.add(we),J.position.set(C,0,F),J.rotation.y=Math.random()*Math.PI*2,a.add(J)}for(let _e=0;_e<10;_e++){const C=Math.random()*Math.PI*2,F=12+Math.random()*5,J=S+Math.cos(C)*F,fe=N+Math.sin(C)*F;if(!ii(J,fe,1))continue;const we=new st(new ds(.35+Math.random()*.6,0),x(6578264));we.position.set(J,.18,fe),we.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),we.castShadow=!0,a.add(we)}const Y=[[7,1.5],[7.5,-1],[6.5,-4],[5,-7.5],[2.5,-10.5],[0,-12.5],[-3,-13],[-6,-12],[-8,-9.5],[-9,-6],[-8.5,-2.5],[-7,0],[-4.5,2],[-1,3],[3,3],[6,2]].map(([_e,C])=>new He(_e,-C)),de=new sv;de.splineThru(Y);const xe=new Io(de,40);xe.rotateX(-Math.PI/2);const ne=new st(xe,x(1319450));ne.position.y=-1.4,a.add(ne);for(let _e=0;_e<16;_e++){const C=new st(new ds(.08+Math.random()*.24,0),x(4735032));C.position.set((Math.random()-.5)*11,-1.3,-4+Math.random()*-8),C.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),a.add(C)}for(let _e=0;_e<12;_e++){const C=.4+Math.random()*.9,F=new st(new In(.016,.022,C,4),x(2643480));F.position.set((Math.random()-.5)*10,-1.4+C/2,-1-Math.random()*9),a.add(F)}const ge=new nr({color:397336,transparent:!0,opacity:.16,depthWrite:!1}),ie=[...Array(8)].map((_e,C)=>{const F=ge.clone();F.opacity=.12+Math.random()*.1;const J=new st(new Na(.5,10),F);return J.rotation.x=-Math.PI/2,J.scale.set(1,1,.3+Math.random()*.3),J.position.y=-.6,a.add(J),{mesh:J,cx:(Math.random()-.5)*8,cz:-3-Math.random()*7,radius:1.6+Math.random()*3,speed:.14+Math.random()*.28,phase:C*.9+Math.random()}}),K=new Io(de,20);K.rotateX(-Math.PI/2);const me=new Float32Array(K.attributes.position.count).fill(0),ce=new st(K,new mc({color:1989300,shininess:60,specular:new Mt(8435944),transparent:!0,opacity:.9,flatShading:!1,side:kr}));ce.position.set(0,.05,0),ce.receiveShadow=!1,a.add(ce);const z=new Io(de,36);z.rotateX(-Math.PI/2);const te=new st(z,new nr({color:8434920,transparent:!0,opacity:.15,depthWrite:!1}));te.scale.set(1.04,1,1.04),te.position.y=.06,a.add(te);const je=[];for(let _e=0;_e<6;_e++){const C=new st(new Gs(10+_e*2,2),new nr({color:2111576,transparent:!0,opacity:.018+_e*.004,side:ir,depthWrite:!1})),F=_e/6*Math.PI*2;C.position.set(Math.cos(F)*2.5,.18+_e*.14,N+Math.sin(F)*2.5),C.rotation.y=F,a.add(C),je.push(C)}const ot=x(2513440);[[-2,-4],[3,-3.5],[-4,-6],[2,-7.5],[-1,-9.5],[4,-5],[5,-8],[-5,-5],[0,-11],[3,-10]].forEach(([_e,C],F)=>{const J=new st(new In(.5,.5,.04,14),ot);if(J.position.set(_e,.09,C),a.add(J),F%2===0){const fe=new st(new zi(.1,.18,6),x([16751018,16768324,16773312][F%3]));fe.position.set(_e,.22,C),a.add(fe)}});const tt=[0,1,2].map(()=>{const _e=new st(new Ph(.06,.2,32),new nr({color:8435936,transparent:!0,opacity:0,side:ir,depthWrite:!1}));return _e.rotation.x=-Math.PI/2,_e.visible=!1,a.add(_e),_e}),re=x(10121800),Ee=x(7031854),Se=new Cn;for(let _e=0;_e<10;_e++){const C=new st(new fi(2.6,.1,.42),re);C.position.set(0,.32,-_e*.47),C.castShadow=!0,Se.add(C)}[[-1.3,-.6,0],[1.3,-.6,0],[-1.3,-.6,-2.2],[1.3,-.6,-2.2],[-1.3,-.6,-4.4],[1.3,-.6,-4.4]].forEach(([_e,C,F])=>{const J=new st(new In(.07,.09,2.4,6),Ee);J.position.set(_e,C,F),Se.add(J)});const Xe=new st(new fi(1.2,.12,.7),re);Xe.position.set(0,.32,-3.55),Xe.rotation.z=0,Se.add(Xe),Se.position.set(0,-.08,2.6),a.add(Se);const nt=new Cn,Ke=(_e,C,F,J,fe,we,Ye,ze=0,At=0,zt=0)=>{const pt=new st(new fi(_e,C,F),x(J));return pt.position.set(fe,we,Ye),pt.rotation.set(ze,At,zt),pt.castShadow=!0,nt.add(pt),pt};Ke(.65,.75,.45,3823736,0,1.38,0),Ke(.6,.58,.54,15779968,0,2.05,0),Ke(.82,.07,.82,5517328,0,2.38,0),Ke(.52,.38,.52,5517328,0,2.63,0),Ke(.54,.08,.54,12087328,0,2.42,0);for(const _e of[-.14,.14])Ke(.08,.08,.06,1708048,_e,2.04,.28);for(const _e of[-.2,.2])Ke(.21,.58,.21,2631738,_e,.82,0),Ke(.22,.18,.32,1708552,_e,.5,.18);Ke(.22,.6,.22,3823736,.5,1.62,0,.18,0,-.32),Ke(.22,.5,.22,3823736,-.5,1.42,0);const Gt=new st(new In(.02,.038,2.8,5),x(9068584));Gt.position.set(.55,2.58,.4),Gt.rotation.set(.22,0,-.18),Gt.castShadow=!0,nt.add(Gt),nt.position.copy(dn),nt.rotation.y=Math.PI,a.add(nt);const _t=new st(new Na(.85,16),new nr({color:0,transparent:!0,opacity:.45,depthWrite:!1}));_t.rotation.x=-Math.PI/2,_t.position.set(dn.x,.18,dn.z+.1),_t.scale.set(1,1,.55),a.add(_t);const wt=new Cn;for(let _e=0;_e<8;_e++){const C=_e/8*Math.PI*2,F=new st(new ds(.15,0),x(7367264));F.position.set(Math.cos(C)*.46,.04,Math.sin(C)*.46),wt.add(F)}for(let _e=0;_e<3;_e++){const C=new st(new In(.05,.075,.8,5),x(4861464));C.rotation.z=Math.PI/2,C.rotation.y=_e/3*Math.PI,C.position.y=.05,wt.add(C)}const It=new nr({color:16738826}),bt=new nr({color:16769096}),Kt=new st(new zi(.28,.7,8),It);Kt.position.y=.42,wt.add(Kt);const an=new st(new zi(.14,.52,6),bt);an.position.y=.44,wt.add(an);const Wt=new J0(16735252,6,13);Wt.position.y=.95,wt.add(Wt),wt.position.set(-4.8,.06,3.2),a.add(wt),Wt.intensity=6,Wt.distance=16,Kt.scale.set(1.5,1.4,1.5),an.scale.set(1.2,1.3,1.2);const Yt=new Cn,Ot=x(6965304),nn=new Pn,$=new Float32Array([0,1.7,0,-1.3,0,.8,1.3,0,.8,0,1.7,0,-1.3,0,-.8,1.3,0,-.8,0,1.7,0,-1.3,0,.8,-1.3,0,-.8,0,1.7,0,1.3,0,.8,1.3,0,-.8]);nn.setAttribute("position",new hi($,3)),nn.computeVertexNormals();const bn=new st(nn,Ot);bn.castShadow=!0,Yt.add(bn);const kt=new st(new Gs(.6,.9),x(2758664));kt.position.set(0,.45,.81),Yt.add(kt);const O=new st(new fi(2.6,.05,1.6),x(3811352));O.position.y=-.02,Yt.add(O),Yt.position.set(-7.2,.06,3),Yt.rotation.y=.5,a.add(Yt);const w=new Cn,ee=new st(new fi(.65,.28,.38),x(6850648));ee.position.y=.14,w.add(ee);const oe=new st(new fi(.65,.06,.38),x(5797960));oe.position.y=.31,w.add(oe),w.position.set(-2.2,.06,3),a.add(w);const he=new Cn;[[new In(.11,.14,.1,8),x(9068584),[0,0,0]],[new In(.09,.11,.32,8),x(11569192),[0,.21,0]],[new In(.065,.09,.26,8),new mc({color:16765024,transparent:!0,opacity:.55,emissive:new Mt(16755232),emissiveIntensity:.5}),[0,.22,0]],[new zi(.09,.13,8),x(9068584),[0,.44,0]]].forEach(([_e,C,F])=>{const J=new st(_e,C);J.position.set(...F),he.add(J)});const Ce=new J0(16746528,3.5,7);Ce.position.set(0,.35,0),he.add(Ce),he.position.set(1.6,.32,.7),a.add(he);const Re=new Cn,ve=new st(new fi(.75,.5,.5),x(4881e3));ve.position.y=.25,Re.add(ve);const X=new st(new fi(.77,.09,.52),x(3827800));X.position.y=.54,Re.add(X),Re.position.set(-2.8,.06,3.8),a.add(Re);const be=new Cn,We=new st(new In(.045,.065,1.9,5),x(9068584));We.position.y=.95,be.add(We);const Oe=new st(new fi(1,.42,.06),x(11567184));Oe.position.set(.25,1.65,0),Oe.rotation.y=.2,be.add(Oe),be.position.set(3.2,.06,3.4),a.add(be);const De=(_e,C,F,J)=>{if(!ii(_e,C,1))return;const fe=new Cn,we=new st(new In(.14,.19,J,7),x(3940368));we.rotation.z=Math.PI/2,fe.add(we);const Ye=new st(new In(.12,.17,J,7),x(2113552));Ye.rotation.z=Math.PI/2,Ye.position.y=.1,fe.add(Ye),fe.position.set(_e,.14,C),fe.rotation.y=F,a.add(fe)};De(5.5,2.5,.6,2.4),De(-2.5,5.8,2.1,3),De(4,5.2,1.4,1.8),De(-5.5,2.8,.3,2),De(3.5,7.2,2.8,2.6);const Qe=(_e,C,F=1)=>{if(!ii(_e,C,.8))return;const J=new Cn;[[0,0],[.28,.2],[-.22,.18]].forEach(([fe,we],Ye)=>{const ze=F*(.7+Ye*.18),At=new st(new In(.04*ze,.06*ze,.22*ze,6),x(14207144));At.position.set(fe,.11*ze,we),J.add(At);const zt=new st(new ks(.15*ze,8,5,0,Math.PI*2,0,Math.PI*.58),x([13119520,13654056,14704664][Ye%3]));zt.scale.y=.55,zt.position.set(fe,.24*ze,we),J.add(zt);const pt=new st(new Na(.03*ze,5),x(16314600));pt.rotation.x=-Math.PI/2,pt.position.set(fe+.04*ze,.26*ze,we+.05*ze),J.add(pt)}),J.position.set(_e,0,C),a.add(J)};Qe(4.5,4),Qe(-2,6.2),Qe(2.5,3.2),Qe(-4.2,4.5,.7),Qe(6.2,3.8,1.3),Qe(-1.5,8.5,.8),Qe(5,6.5,.6),Qe(-6,6,.9);const at=(_e,C,F=1)=>{if(!ii(_e,C,.3))return;const J=new Cn;for(let fe=0;fe<6;fe++){const we=new st(new zi(.3*F,.9*F,5,1),x(fe%2===0?2776088:1984530));we.position.y=.28*F,we.rotation.set(Math.PI*.38,fe/6*Math.PI*2,0),J.add(we)}J.position.set(_e,0,C),a.add(J)};[[-1.5,1.5],[2.2,.8],[4.5,-.5],[-4,-.5],[5.5,2],[-3.5,2.5],[1,7.5],[-5,5],[6.5,5],[-2.5,3.5]].forEach(([_e,C])=>at(_e,C)),[[-6.3,.8],[-5.4,-2.2],[6.1,-1.6],[3.8,1.2],[-2.7,2.1],[1.8,6.2],[-4.9,7.1],[5.6,4.9],[4.1,7.6],[-6.8,5.3]].forEach(([_e,C])=>at(_e,C,.7));for(let _e=0;_e<18;_e++){const C=(Math.random()-.5)*13,F=-1.5-Math.random()*10;if(!ii(C,F,.7))continue;const J=new Cn;for(let fe=0;fe<5;fe++){const we=new st(new ks(.12+Math.random()*.08,6,4),x(2972960));we.position.set((Math.random()-.5)*.3,.08+Math.random()*.1,(Math.random()-.5)*.3),J.add(we)}J.position.set(C,0,F),a.add(J)}for(let _e=0;_e<16;_e++){const C=(Math.random()-.5)*12,F=-1-Math.random()*10;if(!ii(C,F,1.2))continue;const J=new st(new In(.016,.022,.45+Math.random()*.35,4),x(3234333));J.position.set(C,.22+Math.random()*.05,F),J.rotation.y=Math.random()*Math.PI,a.add(J)}[[5.8,3],[-3,6.5],[2.8,7.8],[-6.8,3.5],[4.8,6.8],[-5.5,1.2],[3.2,5.7],[-2.4,8],[6.2,2.3],[-4.1,6.4]].forEach(([_e,C])=>{if(ii(_e,C,1))for(let F=0;F<3;F++){const J=new st(new ds(.12+Math.random()*.22,0),x(5919304));J.position.set(_e+(Math.random()-.5)*.5,.1,C+(Math.random()-.5)*.5),J.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),a.add(J)}});const ht=new Cn;ht.add(new st(new ks(.14,10,8,0,Math.PI*2,0,Math.PI/2),new mc({color:14168112,shininess:80}))),ht.add(new st(new ks(.14,10,8,0,Math.PI*2,Math.PI/2,Math.PI/2),new mc({color:15790320,shininess:80})));const j=new st(new In(.012,.018,.3,4),x(12619840));j.position.y=.3,ht.add(j),ht.visible=!1,a.add(ht);const Ie=new Pn().setFromPoints(Array(22).fill(null).map(()=>new V)),ye=new I0(Ie,new bh({color:14534816,transparent:!0,opacity:.75}));ye.visible=!1,a.add(ye);const ke=new Pn().setFromPoints(Array(24).fill(null).map(()=>new V)),Ue=new I0(ke,new h1({color:16771184,dashSize:.22,gapSize:.16,opacity:.65,transparent:!0}));Ue.visible=!1,a.add(Ue);const Me=new st(new Na(.22,12),new nr({color:16769120,transparent:!0,opacity:.55,depthWrite:!1}));Me.rotation.x=-Math.PI/2,Me.visible=!1,a.add(Me);const et=300,Ze=new Float32Array(et*3).fill(9999),$t=new Float32Array(et*3),Bt=new Float32Array(et).fill(.12),fn=new Pn;fn.setAttribute("position",new hi(Ze,3)),fn.setAttribute("color",new hi($t,3)),fn.setAttribute("size",new hi(Bt,1));const Xn=new F0(fn,new eh({size:.14,vertexColors:!0,transparent:!0,opacity:.9,blending:df,depthWrite:!1,sizeAttenuation:!0}));a.add(Xn);const Vi=new Ir(new V(0,1,0),0),Hi=new S1,si=new st(new zi(5.6,8.8,8,1),new nr({transparent:!0,opacity:0,depthWrite:!1}));return si.position.set(-10,27.7,-42),si.userData.isEasterEgg=!0,si.name="coin-easter-egg",a.add(si),{renderer:s,scene:a,camera:l,controls:g,bobberGroup:ht,fishLine:ye,lineGeo:Ie,arcLine:Ue,arcGeo:ke,aimDot:Me,rippleRings:tt,pPos:Ze,pCol:$t,pSz:Bt,pGeo:fn,pSys:Xn,mistMeshes:je,waterMesh:ce,waterGeoPlane:K,waterBaseY:me,ambientLight:y,sun:M,hemiLight:R,charGroup:nt,charShadow:_t,tentG:Yt,campfire:wt,fireOuter:Kt,fireInner:an,campLight:Wt,lanternLight:Ce,fishShadows:ie,castPlane:Vi,raycaster:Hi,easterEggTarget:si}}function n2({creature:i,size:e=280}){const t=Be.useRef(null);return Be.useEffect(()=>{const s=t.current;if(!s)return;const a=s.getContext("2d");let l;const c=performance.now(),d=()=>{var v;const h=(performance.now()-c)/1e3;a.clearRect(0,0,e,e);const p=a.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);p.addColorStop(0,"#1e3040"),p.addColorStop(1,"#0a1820"),a.fillStyle=p,a.fillRect(0,0,e,e),a.strokeStyle="rgba(80,160,200,0.1)",a.lineWidth=1;for(let _=e*.1;_<e*.55;_+=e*.08)a.beginPath(),a.ellipse(e/2,e*.6,_,_*.38,0,0,Math.PI*2),a.stroke();if(i.rarity!=="common"){const _=a.createRadialGradient(e/2,e*.56,0,e/2,e*.56,e*.45),g=i.rarity==="legendary"?"rgba(200,100,255,":"rgba(80,180,255,";_.addColorStop(0,g+"0.2)"),_.addColorStop(1,g+"0)"),a.fillStyle=_,a.beginPath(),a.arc(e/2,e*.56,e*.45,0,Math.PI*2),a.fill()}(v=Ua[i.id])==null||v.call(Ua,a,e/2,e*.57,h),l=requestAnimationFrame(d)};return d(),()=>cancelAnimationFrame(l)},[i,e]),E.jsx("canvas",{ref:t,width:e,height:e,style:{display:"block"}})}function i2({photoUrl:i,creature:e,sizeCm:t,rotation:s,onDone:a}){const[l,c]=Be.useState(0);Be.useEffect(()=>{const v=setTimeout(()=>c(1),650),_=setTimeout(()=>c(2),2e3),g=setTimeout(()=>a(),4400);return()=>{clearTimeout(v),clearTimeout(_),clearTimeout(g)}},[a]);const d=["blur(16px) brightness(0.1) saturate(0)","blur(3px) grayscale(1) brightness(1.3)","blur(0) saturate(1.2) brightness(1.05)"],p=`${new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}`;return E.jsx("div",{style:{transform:`rotate(${s}deg)`,animation:"polDrop 0.55s cubic-bezier(0.34,1.56,0.64,1) both"},children:E.jsxs("div",{className:"sp-polaroid",children:[E.jsx("div",{className:"sp-tape"}),E.jsxs("div",{className:"sp-pol-photo",children:[E.jsx("img",{src:i,alt:e.name,style:{width:"100%",height:"100%",objectFit:"cover",display:"block",transition:"filter 1.4s ease",filter:d[l]}}),l<2&&E.jsx("div",{className:"sp-pol-dev",children:E.jsx("span",{children:l===0?"developing...":"almost ready..."})})]}),E.jsxs("div",{className:"sp-pol-label",style:{opacity:l===2?1:0,transition:"opacity 0.9s ease 0.4s"},children:[E.jsx("div",{className:"sp-pol-name",style:{color:us[e.rarity]},children:e.name}),E.jsxs("div",{className:"sp-pol-meta",children:[t," cm  ·  Alpine Pond"]}),E.jsx("div",{className:"sp-pol-date",children:p}),E.jsx("div",{className:"sp-pol-flavor",children:e.flavor})]})]})})}function r2(){return{phase:"idle",time:0,chargeLevel:0,chargeStartTime:0,castAnimT:0,bobberLanded:!1,biteTimer:0,biteDelay:3,biteWindow:0,reelMeter:.5,reelTarget:.5,reelTargetSize:.22,reelHoldTime:0,currentCreature:null,currentSizeCm:0,creatureT:0,flashAlpha:0,shakeAmt:0,snapTriggered:!1,particles:[],floatTexts:[],mouseDown:!1}}const s2=["🌿","⭐","🍂","🌸","💫","🐚","🌊","✨","🍀","🎋"],uf="shutter-pond-save-v1";function a2(){const i=Be.useRef(null),e=Be.useRef(null),t=Be.useRef(r2()),s=Be.useRef(null),a=Be.useRef(0),l=Be.useRef(0),c=Be.useRef(!1),d=Be.useRef(null),h=Be.useRef(null),p=Be.useRef(null),v=Be.useRef(.88),_=Be.useRef(new V(dn.x,dn.y,dn.z)),g=Be.useRef(new V(dn.x,dn.y,dn.z)),y=Be.useRef(0),M=Be.useRef(0),R=Be.useRef(0),x=Be.useRef(!1),S=Be.useRef(!1),N=Be.useRef({forward:!1,back:!1,left:!1,right:!1}),D=Be.useRef(!1),T=Be.useRef(new V(0,0,0)),U=Be.useRef(new V(0,0,-5)),I=Be.useRef(new V(0,0,-5)),k=Be.useRef(new V(0,0,-5)),[b,L]=Be.useState("idle"),[H,G]=Be.useState(!1),[Y,de]=Be.useState([]),[xe,ne]=Be.useState(0),[ge,ie]=Be.useState(0),[K,me]=Be.useState({meter:.5,target:.5,targetSize:.22,holdPct:0,visMeter:.5,visTarget:.5}),ce=Be.useRef(.5),z=Be.useRef(.5),[te,je]=Be.useState(null),[ot,tt]=Be.useState(0),[re,Ee]=Be.useState(null),[Se,Xe]=Be.useState([]),[nt,Ke]=Be.useState(null),[Gt,_t]=Be.useState(0),[wt,It]=Be.useState(null),[bt,Kt]=Be.useState(null),[an,Wt]=Be.useState(!1),[Yt,Ot]=Be.useState(!1),[nn,$]=Be.useState(!1),[bn,kt]=Be.useState(!0),[O,w]=Be.useState("audio"),[ee,oe]=Be.useState(!0),[he,Ce]=Be.useState(0),[Re,ve]=Be.useState(new Set),[X,be]=Be.useState({master:.72,music:.6,sfx:.78,ambience:.34,waterSounds:!0,firstPerson:!1,invertLook:!1,resolution:"1920x1080",qualityPreset:"High",vSync:!0,shadows:!0,antiAliasing:!0,viewDistance:.7,fov:70,compassScale:.8,cameraSensitivity:.5,fishingAssist:!0,bobberIndicator:!0,defaultCastStrength:.65,autoSave:!0,tutorialHints:!0,vibration:!0,holdToReel:!0}),[We,Oe]=Be.useState(!1),[De,Qe]=Be.useState(!1),at=Be.useCallback(()=>{c.current||(c.current=!0,s.current=Hb(),s.current.startAmbient(),s.current.setVolumes({master:X.master,sfx:X.sfx,ambience:X.ambience}))},[X]),ht=Be.useCallback(()=>{if(typeof window>"u")return;const C={photos:Y,fishCoins:he,ownedItems:Array.from(Re),settings:X};window.localStorage.setItem(uf,JSON.stringify(C))},[Y,he,Re,X]),j=Be.useCallback(C=>{if(!e.current)return{x:0,y:0};const{camera:F,renderer:J}=e.current,fe=C.clone().project(F);return{x:(fe.x+1)/2*J.domElement.clientWidth,y:(-fe.y+1)/2*J.domElement.clientHeight}},[]),Ie=Be.useCallback((C,F,J=14)=>{const fe=t.current;for(let we=0;we<J;we++){const Ye=(Math.random()-.5)*Math.PI*2,ze=1.5+Math.random()*4;fe.particles.push({x:C,y:0,z:F,vx:Math.cos(Ye)*ze,vy:2.5+Math.random()*4.5,vz:Math.sin(Ye)*ze,life:.5+Math.random()*.65,maxLife:1.15,r:.35+Math.random()*.3,g:.78+Math.random()*.22,b:.9,sz:.08+Math.random()*.14,type:"splash"})}},[]),ye=Be.useCallback((C,F,J,fe,we)=>{const Ye=t.current,{x:ze,y:At}=j(new V(C,F,J));Ye.floatTexts.push({wx:C,wy:F,wz:J,vy:-1.3,text:fe,color:we,life:2.8,maxLife:2.8,scale:0,sx:ze,sy:At})},[j]),ke=Be.useCallback((C,F)=>{var ze;const fe=document.createElement("canvas");fe.width=220,fe.height=220;const we=fe.getContext("2d"),Ye=we.createRadialGradient(220/2,220/2,0,220/2,220/2,220/2);if(Ye.addColorStop(0,"#1e3040"),Ye.addColorStop(1,"#0a1820"),we.fillStyle=Ye,we.fillRect(0,0,220,220),C.rarity!=="common"){const At=we.createRadialGradient(110,123.20000000000002,0,110,123.20000000000002,96.8),zt=C.rarity==="legendary"?"rgba(200,100,255,":"rgba(80,180,255,";At.addColorStop(0,zt+"0.2)"),At.addColorStop(1,zt+"0)"),we.fillStyle=At,we.beginPath(),we.arc(220/2,220*.56,220*.44,0,Math.PI*2),we.fill()}return(ze=Ua[C.id])==null||ze.call(Ua,we,220/2,220*.56,.8+Math.random()*4),fe.toDataURL()},[]),Ue=Be.useCallback(()=>{const C=t.current,F=new V(dn.x,0,dn.z),J=I.current.clone().sub(F);J.y=0;const fe=J.length();fe<.1?J.set(0,0,-1):J.divideScalar(fe);const Ye=1.5+(Math.max(1.5,fe)-1.5)*Math.max(.08,C.chargeLevel),ze=F.add(J.multiplyScalar(Ye));return ze.x=Math.max(Rg,Math.min(Ng,ze.x)),ze.z=Math.max(Lg,Math.min(Kb,ze.z)),ze.y=0,ze},[]),Me=Be.useCallback(C=>{var J,fe,we,Ye,ze,At,zt,pt,Jt;const F=t.current;if(F.time+=C,F.flashAlpha=Math.max(0,F.flashAlpha-C*2.5),F.shakeAmt*=.78,F.phase==="idle"){const dt=N.current,Xt=g.current,Pt=e.current,hn=(dt.forward?1:0)+(dt.back?-1:0),Tn=(dt.right?1:0)+(dt.left?-1:0),P=Math.hypot(hn,Tn);let q=new V(0,0,0);if(Pt)if(We)q.set(0,0,-1).applyAxisAngle(new V(0,1,0),M.current);else{const Q=new V;Pt.camera.getWorldDirection(Q),Q.y=0,Q.lengthSq()<1e-4?Q.set(0,0,-1):Q.normalize(),q.copy(Q)}if(P>0){S.current=!1;const Q=new V().crossVectors(q,new V(0,1,0)).normalize(),Le=Q.x*(Tn/P)+q.x*(hn/P),Ge=Q.z*(Tn/P)+q.z*(hn/P),Pe=D.current?6.6:4.4;T.current.x+=(Le*Pe-T.current.x)*Math.min(1,C*13),T.current.z+=(Ge*Pe-T.current.z)*Math.min(1,C*13)}else if(S.current){const Q=Xt.x-dn.x,Le=Xt.z-dn.z,Ge=Math.hypot(Q,Le);if(Ge>.06){const Pe=Math.min(4.2,Ge/Math.max(C,.001)*.7),it=Q/Ge*Pe,ct=Le/Ge*Pe;T.current.x+=(it-T.current.x)*Math.min(1,C*9),T.current.z+=(ct-T.current.z)*Math.min(1,C*9)}else{S.current=!1;const Pe=Math.exp(-C*11);T.current.x*=Pe,T.current.z*=Pe}}else{const Q=Math.exp(-C*11);T.current.x*=Q,T.current.z*=Q}const ue=dn.x+T.current.x*C,se=dn.z+T.current.z*C;if(Oc(ue,se,.35))T.current.x=0,T.current.z=0;else{const Q=e2(ue,se);Q.x!==ue&&(T.current.x=0),Q.z!==se&&(T.current.z=0),dn.x=Q.x,dn.z=Q.z}tr.set(dn.x+.6,dn.y+3.18,dn.z-.5)}switch(Math.random()<C*2.5&&F.particles.filter(dt=>dt.type==="pollen").length<28&&F.particles.push({x:(Math.random()-.5)*24,y:.5+Math.random()*3.5,z:-1-Math.random()*14,vx:(Math.random()-.5)*.4,vy:.12+Math.random()*.22,vz:(Math.random()-.5)*.18,life:3+Math.random()*5,maxLife:8,r:1,g:.96,b:.6,sz:.07+Math.random()*.055,type:"pollen"}),Math.random()<C&&F.particles.filter(dt=>dt.type==="firefly").length<12&&F.particles.push({x:(Math.random()-.5)*22,y:.5+Math.random()*2.5,z:-.5-Math.random()*12,vx:(Math.random()-.5)*.55,vy:(Math.random()-.5)*.28,vz:(Math.random()-.5)*.38,life:2+Math.random()*4,maxLife:6,r:.55,g:1,b:.3,sz:.1+Math.random()*.09,type:"firefly"}),Math.random()<C*6&&F.particles.push({x:-3.8+(Math.random()-.5)*.4,y:.8+Math.random()*.3,z:4+(Math.random()-.5)*.4,vx:(Math.random()-.5)*.8,vy:1.5+Math.random()*2.5,vz:(Math.random()-.5)*.8,life:.4+Math.random()*.5,maxLife:.9,r:1,g:.45+Math.random()*.4,b:.05,sz:.05+Math.random()*.07,type:"spark"}),F.particles=F.particles.filter(dt=>(dt.x+=dt.vx*C*60,dt.y+=dt.vy*C*60,dt.z+=dt.vz*C*60,(dt.type==="splash"||dt.type==="spark")&&(dt.vy-=.07*C*60),dt.type==="pollen"&&(dt.vx+=Math.sin(F.time*1.7+dt.z*.1)*.012),dt.type==="firefly"&&(dt.vx+=Math.sin(F.time*1.3+dt.z*.06)*.018,dt.vy+=Math.cos(F.time+dt.x*.05)*.012),dt.life-=C,dt.life>0&&dt.y>-3)),F.floatTexts=F.floatTexts.filter(dt=>(dt.sy-=dt.vy*C*55,dt.life-=C,dt.scale=Math.min(1,dt.scale+C*8),dt.life>0)),F.phase){case"charging":F.chargeLevel=Math.min(1,X.defaultCastStrength+(F.time-F.chargeStartTime)/1.8*(1-X.defaultCastStrength)),ie(F.chargeLevel),k.current.copy(Ue());break;case"casting":{F.castAnimT+=C*2.4;const Xt=Math.min(1,F.castAnimT),Pt=1-(1-Xt)*(1-Xt);U.current.lerpVectors(tr,k.current,Pt),U.current.y=tr.y*(1-Pt)+k.current.y*Pt+Math.sin(Xt*Math.PI)*3.5*F.chargeLevel,Xt>=1&&(F.phase="fishing",F.bobberLanded=!0,F.biteDelay=2.2+Math.random()*4,F.biteTimer=0,U.current.copy(k.current),Ie(k.current.x,k.current.z,16),(J=s.current)==null||J.playSplash(),L("fishing"));break}case"fishing":U.current.y=Math.sin(F.time*2.1)*.065,Math.random()<C*1.8&&F.particles.push({x:U.current.x+(Math.random()-.5)*.5,y:Math.random()*.08,z:U.current.z+(Math.random()-.5)*.5,vx:(Math.random()-.5)*.18,vy:.35+Math.random()*.6,vz:(Math.random()-.5)*.18,life:.7+Math.random()*.7,maxLife:1.4,r:.35,g:.82,b:1,sz:.055+Math.random()*.08,type:"bubble"}),F.biteTimer+=C,F.biteTimer>=F.biteDelay&&(F.phase="bite",F.biteWindow=0,(fe=s.current)==null||fe.playBite(),X.vibration&&((we=navigator.vibrate)==null||we.call(navigator,90)),Ie(U.current.x,U.current.z,12),F.shakeAmt=9,L("bite"));break;case"bite":F.biteWindow+=C,U.current.y=-(Math.sin(F.time*10)*.16+.13);const dt=(X.fishingAssist?2.5:1.6)*(Re.has("comfy_chair")?1.5:1);F.biteWindow>dt&&(F.phase="fishing",F.biteTimer=0,F.biteDelay=2+Math.random()*4,ye(dn.x,dn.y+3,dn.z,"Too slow!","#ff7070"),(Ye=s.current)==null||Ye.playMiss(),L("fishing"),Ke(null));break;case"reeling":{const Xt=((ze=F.currentCreature)==null?void 0:ze.rarity)??"common",Pt=Xt==="legendary"?.44:Xt==="rare"?.36:.28,hn=Xt==="legendary"?.1:Xt==="rare"?.12:.14,Tn=Xt==="legendary"?2.4:Xt==="rare"?1.9:1.5,P=Pt*C;F.reelMeter=Math.max(0,Math.min(1,F.reelMeter-P)),ce.current=Math.max(0,Math.min(1,ce.current-P*.82)),F.reelTarget+=hn*C*Math.sin(F.time*1.7+1),F.reelTarget=Math.max(F.reelTargetSize*.5+.02,Math.min(1-F.reelTargetSize*.5-.02,F.reelTarget)),z.current+=(F.reelTarget-z.current)*Math.min(1,C*2.2),Math.abs(ce.current-z.current)<F.reelTargetSize*.5?F.reelHoldTime+=C:F.reelHoldTime=Math.max(0,F.reelHoldTime-C*.5),me({meter:F.reelMeter,target:F.reelTarget,targetSize:F.reelTargetSize,holdPct:Math.min(1,F.reelHoldTime/Tn),visMeter:ce.current,visTarget:z.current}),X.holdToReel&&F.mouseDown&&(F.reelMeter=Math.min(1,F.reelMeter+.18*C)),F.reelHoldTime>=Tn&&(F.phase="caught",F.creatureT+=0,(At=s.current)==null||At.playSuccess(),X.vibration&&((zt=navigator.vibrate)==null||zt.call(navigator,[50,40,80])),((pt=F.currentCreature)==null?void 0:pt.rarity)==="legendary"&&((Jt=s.current)==null||Jt.playLegendary()),je(F.currentCreature),tt(F.currentSizeCm),L("caught"));break}case"caught":F.creatureT+=C;break;case"snapping":if(F.flashAlpha=Math.min(1,F.flashAlpha+C*8),F.flashAlpha>=.9&&!F.snapTriggered){F.snapTriggered=!0;const Xt=ke(F.currentCreature,F.currentSizeCm);Ee({url:Xt,creature:F.currentCreature,sizeCm:F.currentSizeCm,rotation:(Math.random()-.5)*6}),F.phase="developing",F.bobberLanded=!1,L("developing")}break}ne(F.flashAlpha),Xe([...F.floatTexts]),F.phase==="bite"&&X.bobberIndicator?Ke(j(new V(U.current.x,1.6,U.current.z))):Ke(null)},[Ie,ye,ke,j,Ue,Re,X.fishingAssist,X.bobberIndicator,X.holdToReel,X.vibration,X.defaultCastStrength]),et=Be.useCallback(()=>{const C=e.current;if(!C)return;const F=t.current,J=F.time,{renderer:fe,scene:we,camera:Ye,controls:ze,bobberGroup:At,fishLine:zt,lineGeo:pt,arcLine:Jt,arcGeo:dt,aimDot:Xt,rippleRings:Pt,pPos:hn,pCol:Tn,pSz:P,pGeo:q,pSys:ue,mistMeshes:se,waterMesh:Q,ambientLight:Le,sun:Ge,hemiLight:Pe,fireOuter:it,fireInner:ct,campLight:yt,lanternLight:Et,fishShadows:ut,charGroup:Ut,charShadow:on}=C;_.current.lerp(dn,.08),Ut.visible=!We,on.visible=!We,Ut.position.copy(_.current),on.position.set(_.current.x,.34,_.current.z+.1);const cn=new V(T.current.x,0,T.current.z);if(cn.lengthSq()>1e-4){const Ve=Math.atan2(cn.x,cn.z);y.current=Qf.lerp(y.current,Ve,.18)}else if(S.current){const Ve=g.current.x-_.current.x,Nt=g.current.z-_.current.z;if(Math.hypot(Ve,Nt)>.04){const xn=Math.atan2(Ve,Nt);y.current=Qf.lerp(y.current,xn,.12)}}Ut.rotation.y=y.current;const tn=(v.current+F.time/1200)%1,Vt=Zb(tn);if(Le.color.setHex(Vt.ambCol),Le.intensity=Vt.ambInt,Ge.color.setHex(Vt.sunCol),Ge.intensity=Vt.sunInt,Ge.position.set(Vt.sunX,Vt.sunY,Vt.sunZ),Pe.color.setHex(Vt.ambCol),Pe.groundColor.setHex(Vt.fogCol),Pe.intensity=Vt.ambInt*.55,we.fog.color.setHex(Vt.fogCol),d.current){d.current.style.background=Vt.skyGrad;const Ve=new V;Ye.getWorldDirection(Ve);const Nt=Math.atan2(Ve.x,-Ve.z),yn=Math.atan2(Ve.y,Math.hypot(Ve.x,Ve.z)),xn=Nt*28,ys=yn*16;d.current.style.transform=`translate3d(${xn}px,${ys}px,0)`,d.current.style.backgroundPosition=`${50+xn*.08}% ${50+ys*.06}%`}if(h.current){const Ve=new V;Ye.getWorldDirection(Ve);const Nt=Math.atan2(Ve.x,-Ve.z),yn=Math.atan2(Ve.y,Math.hypot(Ve.x,Ve.z)),xn=Nt*42,ys=yn*24;h.current.style.opacity="1",h.current.style.transform=`translate3d(${xn}px,${ys}px,0)`,h.current.style.backgroundPosition=`${50+xn*.12}% ${50+ys*.1}%`}const $e=.04+Math.sin(J*1.1)*.02+Math.sin(J*1.7)*.015,Nn=Q.material,Ct=Math.max(0,Vt.starOp*.4),qn=Math.round(ps(30,18,Ct)),Zn=Math.round(ps(90,60,Ct)),Rt=Math.round(ps(180,120,Ct));Nn.color.setRGB((qn+$e*30)/255,(Zn+$e*20)/255,(Rt+$e*10)/255),Nn.opacity=.88+$e*.06,Ye.fov=X.fov,Ye.updateProjectionMatrix(),fe.shadowMap.enabled=X.shadows,we.fog.density=.013*(1.25-X.viewDistance*.5);const Gi={Low:.65,Medium:.82,High:1,Ultra:1.25}[X.qualityPreset];fe.setPixelRatio(Math.min(window.devicePixelRatio,2)*Gi*(X.antiAliasing?1:.75));const qt=/^(\d+)x(\d+)$/.exec(X.resolution);if(qt){const Ve=Math.min(1,parseInt(qt[1],10)/window.innerWidth);fe.setSize(window.innerWidth*Ve,window.innerHeight*Ve,!1)}const rn=.88+Math.sin(J*8.2)*.12+Math.sin(J*13.5)*.06;it.scale.set(rn,.82+Math.sin(J*7.8)*.18,rn),ct.scale.set(rn*.9,.78+Math.sin(J*11)*.22,rn*.9);const ai=ps(7,2,Math.max(0,Math.min(1,(Vt.ambInt-.3)/.65))),Qt=Re.has("night_lamp")?1.25:1;yt.intensity=(ai+Math.sin(J*8.3)*ai*.14+Math.sin(J*11.7)*ai*.08)*Qt,yt.color.setHSL(.07+Math.sin(J*3)*.02,1,.55+Math.sin(J*7)*.05),Et.intensity=(2.2+Math.sin(J*3.2)*.25)*Qt,ut.forEach(Ve=>{const Nt=J*Ve.speed+Ve.phase;Ve.mesh.position.x=Ve.cx+Math.cos(Nt)*Ve.radius,Ve.mesh.position.z=Ve.cz+Math.sin(Nt)*Ve.radius*.6,Ve.mesh.rotation.y=-Nt+Math.PI/2});const oi=["casting","fishing","bite","reeling"].includes(F.phase);if(At.visible=oi,oi&&(At.position.copy(U.current),At.rotation.y=J*1.2),zt.visible=oi,zt.visible){const Ve=U.current,Nt=new V((tr.x+Ve.x)*.5,Math.max(tr.y,Ve.y+1.5)+1.4,(tr.z+Ve.z)*.5),yn=new nh(tr,Nt,Ve);pt.setFromPoints(yn.getPoints(21)),pt.attributes.position.needsUpdate=!0}const mi=F.phase==="charging";if(Jt.visible=mi,Xt.visible=mi,mi){const Ve=k.current,Nt=3.2*F.chargeLevel,yn=new V((tr.x+Ve.x)*.5,Math.max(tr.y,0)+Nt+.5,(tr.z+Ve.z)*.5),xn=new nh(tr,yn,Ve);dt.setFromPoints(xn.getPoints(23)),Jt.computeLineDistances(),dt.attributes.position.needsUpdate=!0,Xt.position.set(Ve.x,.05,Ve.z),Xt.material.opacity=.35+F.chargeLevel*.5}const ar=F.bobberLanded&&["fishing","bite"].includes(F.phase);Pt.forEach((Ve,Nt)=>{if(Ve.visible=ar,ar){const yn=(J*.48+Nt/3)%1,xn=.4+yn*5;Ve.scale.set(xn,xn,xn),Ve.material.opacity=(1-yn)*.3,Ve.position.set(U.current.x,.01,U.current.z)}});const Wi=F.particles,Xi=Math.min(Wi.length,300);for(let Ve=0;Ve<300;Ve++)if(Ve<Xi){const Nt=Wi[Ve],yn=Nt.life/Nt.maxLife;hn[Ve*3]=Nt.x,hn[Ve*3+1]=Nt.y,hn[Ve*3+2]=Nt.z,Tn[Ve*3]=Nt.r*yn,Tn[Ve*3+1]=Nt.g*yn,Tn[Ve*3+2]=Nt.b*yn,P[Ve]=Nt.sz*(Nt.type==="firefly"?2.5:1)}else hn[Ve*3]=9999,hn[Ve*3+1]=9999,hn[Ve*3+2]=9999;if(q.attributes.position.needsUpdate=!0,q.attributes.color.needsUpdate=!0,q.attributes.size.needsUpdate=!0,ue.visible=Xi>0,se.forEach((Ve,Nt)=>{Ve.position.x+=Math.sin(J*.08+Nt*1.1)*.003,Ve.material.opacity=.03+Math.sin(J*.12+Nt)*.012}),ze.enabled=!We,We){const Ve=_.current.clone().add(new V(0,1.72,0));Ye.position.copy(Ve),Ye.rotation.order="YXZ",Ye.rotation.set(R.current,M.current,0),Ye.position.add(new V(0,0,-.08).applyEuler(Ye.rotation))}else F.shakeAmt>.5&&(Ye.position.x+=(Math.random()-.5)*F.shakeAmt*.018,Ye.position.z+=(Math.random()-.5)*F.shakeAmt*.018),ze.update();if(p.current){const Ve=new V;Ye.getWorldDirection(Ve);const Nt=Math.atan2(Ve.x,-Ve.z);p.current.style.transform=`rotate(${-Nt}rad)`}if(h.current){const Ve=ze.getAzimuthalAngle(),Nt=ze.getPolarAngle(),yn=Math.sin(Ve)*12,xn=(Nt-.55*Math.PI)*8;h.current.style.backgroundPosition=`${50-yn}% ${50-xn}%`}fe.render(we,Ye)},[We,X.fov,X.shadows,X.viewDistance,X.qualityPreset,X.resolution,X.antiAliasing]),Ze=Be.useCallback(C=>{const F=e.current;if(!F)return null;const{renderer:J,camera:fe,raycaster:we,castPlane:Ye}=F,ze=J.domElement.getBoundingClientRect(),At=(C.clientX-ze.left)/ze.width*2-1,zt=-((C.clientY-ze.top)/ze.height)*2+1;we.setFromCamera(new He(At,zt),fe);const pt=new V;return we.ray.intersectPlane(Ye,pt)?(pt.x=Math.max(Rg,Math.min(Ng,pt.x)),pt.z=Math.max(Lg,Math.min(8,pt.z)),pt.y=0,pt):null},[]),$t=Be.useCallback(C=>{var fe,we,Ye,ze,At,zt;if((fe=i.current)==null?void 0:fe.contains(C.target)){const pt=C.currentTarget;pt.setPointerCapture&&pt.setPointerCapture(C.pointerId)}if(C.button===2&&We){C.preventDefault(),x.current=!0;return}if(C.button!==0)return;at();const J=t.current;if(J.mouseDown=!0,J.phase==="reeling"&&((we=i.current)!=null&&we.contains(C.target))){const pt=((Ye=J.currentCreature)==null?void 0:Ye.rarity)==="legendary"?.14:((ze=J.currentCreature)==null?void 0:ze.rarity)==="rare"?.12:.1;J.reelMeter=Math.min(1,J.reelMeter+pt),ce.current=Math.min(1,ce.current+pt*.95)}if(J.phase==="idle"){const pt=e.current;if(pt){const dt=pt.renderer.domElement.getBoundingClientRect(),Xt=(C.clientX-dt.left)/dt.width*2-1,Pt=-((C.clientY-dt.top)/dt.height)*2+1;if(pt.raycaster.setFromCamera(new He(Xt,Pt),pt.camera),pt.raycaster.intersectObjects([pt.easterEggTarget],!0).length>0){Ce(Tn=>Tn+1e3),ye(pt.easterEggTarget.position.x,pt.easterEggTarget.position.y+2.2,pt.easterEggTarget.position.z,"+1000 coins","#f4d05c"),(At=s.current)==null||At.playSuccess();return}}const Jt=Ze(C);if(!Jt)return;if(Oc(Jt.x,Jt.z))I.current.copy(Jt),k.current.copy(Jt),J.phase="charging",J.chargeLevel=0,J.chargeStartTime=J.time,L("charging");else{const dt=Jt.x- -7.2,Xt=Jt.z-3;if(Math.sqrt(dt*dt+Xt*Xt)<2.5)Wt(!0);else if(Jb(Jt.x,Jt.z,.35)){const Pt=Qb(Jt.x,Jt.z);g.current.set(Pt.x,.32,Pt.z),S.current=!0}}}if(J.phase==="bite"){const pt=Re.has("lucky_lure")||Re.has("ancient_rod"),Jt=zb(pt,Re.has("ancient_rod"));J.phase="reeling",J.currentCreature=Jt,J.currentSizeCm=parseFloat((Math.random()*44+5).toFixed(1));const dt=Re.has("bigger_net")?.05:0,Xt=(Jt.rarity==="legendary"?.1:Jt.rarity==="rare"?.15:.24)+dt+(X.fishingAssist?.08:0);J.reelMeter=.5,J.reelTarget=.22+Math.random()*.56,J.reelTargetSize=Xt,J.reelHoldTime=0,ce.current=.5,z.current=J.reelTarget,(zt=s.current)==null||zt.playReel(),L("reeling"),Ke(null)}},[at,Ze,Re]),Bt=Be.useCallback(C=>{const F=t.current;if(We&&x.current){const J=X.invertLook?-C.movementX:C.movementX,fe=X.invertLook?-C.movementY:C.movementY;M.current+=J*.0035*X.cameraSensitivity*2,R.current+=fe*-.0028*X.cameraSensitivity*2,R.current=Math.max(-.5,Math.min(.65,R.current))}if(F.phase==="charging"){const J=Ze(C);J&&(I.current.copy(J),k.current.copy(Ue()))}},[We,X.invertLook,X.cameraSensitivity,Ze,Ue]),fn=Be.useCallback(C=>{var J;if(C.button===2&&We){x.current=!1;return}if(C.button!==0&&C.button!==void 0)return;const F=t.current;if(F.mouseDown=!1,F.phase==="charging"){if(F.chargeLevel<.05){F.phase="idle",F.chargeLevel=0,L("idle");return}k.current.copy(Ue()),F.phase="casting",F.castAnimT=0,(J=s.current)==null||J.playCast(),L("casting")}},[We,Ue]);Be.useEffect(()=>{const C=fe=>{var Ye;if(fe.button!==0)return;const we=t.current;if(we.mouseDown&&(we.mouseDown=!1,we.phase==="charging")){if(we.chargeLevel<.05){we.phase="idle",we.chargeLevel=0,L("idle");return}k.current.copy(Ue()),we.phase="casting",we.castAnimT=0,(Ye=s.current)==null||Ye.playCast(),L("casting")}},F=fe=>{var Ye;const we=t.current;if(!(fe.target instanceof HTMLInputElement||fe.target instanceof HTMLTextAreaElement)){if(fe.key==="j"||fe.key==="J"){G(ze=>!ze);return}if(fe.key==="b"||fe.key==="B"){Ot(ze=>!ze);return}if(fe.key==="Escape"){$(!1),Ot(!1),Wt(!1);return}if(fe.key==="h"||fe.key==="H"){kt(ze=>!ze);return}if(fe.key==="F2"){fe.preventDefault();const ze=(Ye=e.current)==null?void 0:Ye.renderer.domElement;if(ze){const At=document.createElement("a");At.download=`film-n-fin-${Date.now()}.png`,At.href=ze.toDataURL("image/png"),At.click()}return}if(fe.key==="Shift"){D.current=!0;return}if(fe.key===" "&&we.phase==="idle"){fe.preventDefault(),at(),we.mouseDown=!0;const ze=new V(0,0,-5);I.current.copy(ze),k.current.copy(ze),we.phase="charging",we.chargeLevel=0,we.chargeStartTime=we.time,L("charging");return}we.phase==="idle"&&((fe.key==="w"||fe.key==="W")&&(N.current.forward=!0),(fe.key==="s"||fe.key==="S")&&(N.current.back=!0),(fe.key==="a"||fe.key==="A")&&(N.current.left=!0),(fe.key==="d"||fe.key==="D")&&(N.current.right=!0))}},J=fe=>{var we;if(fe.key==="Shift"){D.current=!1;return}if(fe.key===" "&&t.current.phase==="charging"){fe.preventDefault();const Ye=t.current;Ye.mouseDown=!1,Ye.chargeLevel>=.05&&(k.current.copy(Ue()),Ye.phase="casting",Ye.castAnimT=0,(we=s.current)==null||we.playCast(),L("casting"));return}(fe.key==="w"||fe.key==="W")&&(N.current.forward=!1),(fe.key==="s"||fe.key==="S")&&(N.current.back=!1),(fe.key==="a"||fe.key==="A")&&(N.current.left=!1),(fe.key==="d"||fe.key==="D")&&(N.current.right=!1)};return window.addEventListener("pointerup",C),window.addEventListener("keydown",F),window.addEventListener("keyup",J),()=>{window.removeEventListener("pointerup",C),window.removeEventListener("keydown",F),window.removeEventListener("keyup",J)}},[Ue]);const Xn=Be.useCallback(()=>{var F;const C=t.current;C.phase==="caught"&&(C.phase="snapping",C.snapTriggered=!1,C.flashAlpha=0,C.shakeAmt=20,(F=s.current)==null||F.playShutter(),L("snapping"))},[]),Vi=Be.useCallback(()=>{if(!re)return;const C=t.current;de(J=>[{creature:re.creature,sizeCm:re.sizeCm,photoUrl:re.url,id:Date.now(),slot:null,stickers:[]},...J]);const F=Bb[re.creature.rarity];Ce(J=>J+F),ye(dn.x,dn.y+3.5,dn.z,`+${F}🪙`,us[re.creature.rarity]),C.phase="idle",C.currentCreature=null,C.bobberLanded=!1,L("idle"),Ee(null)},[re,ye]);Be.useEffect(()=>{if(!(typeof window>"u")){try{const C=window.localStorage.getItem(uf);if(C){const F=JSON.parse(C);de(F.photos||[]),Ce(F.fishCoins||0),ve(new Set(F.ownedItems||[])),F.settings&&(be(J=>({...J,...F.settings})),Oe(!!F.settings.firstPerson))}}catch{}Qe(!0)}},[]),Be.useEffect(()=>{!De||!X.autoSave||ht()},[De,X.autoSave,ht]),Be.useEffect(()=>{var C;s.current&&s.current.setVolumes({master:X.master,music:X.music,sfx:X.sfx,ambience:X.ambience}),(C=s.current)==null||C.setWaterSounds(X.waterSounds)},[X]),Be.useEffect(()=>{const C=i.current;if(!C)return;const F=t2(C);e.current=F;const J=()=>{F.renderer.setSize(window.innerWidth,window.innerHeight),F.camera.aspect=window.innerWidth/window.innerHeight,F.camera.updateProjectionMatrix()};window.addEventListener("resize",J);const fe=we=>{const Ye=Math.min((we-l.current)/1e3,.05);l.current=we,Me(Ye),et(),a.current=requestAnimationFrame(fe)};return a.current=requestAnimationFrame(fe),()=>{cancelAnimationFrame(a.current),window.removeEventListener("resize",J),F.controls.dispose(),F.renderer.dispose(),C.removeChild(F.renderer.domElement)}},[Me,et]);const Hi=C=>{var F;wt?(de(J=>J.map(fe=>fe.id===C?{...fe,stickers:[...fe.stickers,{emoji:wt,x:40+Math.random()*40,y:40+Math.random()*40,angle:(Math.random()-.5)*40}]}:fe)),(F=s.current)==null||F.playSticker(),It(null)):Kt(J=>J===C?null:C)},si=C=>{bt!==null&&(de(F=>F.map(J=>J.id===bt?{...J,slot:C}:J.slot===C?{...J,slot:null}:J)),Kt(null))},_e=lh.map(C=>({creature:C,caught:Y.find(F=>F.creature.id===C.id)}));return E.jsxs("div",{className:`sp-root ${bn?"":"sp-hud-hidden"}`,onPointerDown:$t,onPointerMove:Bt,onPointerUp:fn,onPointerCancel:fn,onPointerLeave:C=>{t.current.phase==="charging"?(t.current.mouseDown=!1,t.current.phase="idle",t.current.chargeLevel=0,L("idle")):t.current.mouseDown&&fn(C)},style:{cursor:b==="idle"?"crosshair":b==="charging"?"grabbing":"default"},tabIndex:0,children:[ee&&E.jsx("div",{className:"sp-title-overlay",style:{position:"absolute",inset:0,zIndex:60},children:E.jsx(Ob,{onStart:()=>{oe(!1),at()},onOptions:()=>{oe(!1),w("audio"),$(!0)},onResetProgress:()=>{window.localStorage.removeItem(uf),window.location.reload()}})}),E.jsx("div",{ref:d,className:"sp-sky"}),E.jsx("div",{ref:h,className:"sp-stars"}),E.jsx("div",{ref:i,className:"sp-3d"}),E.jsx("div",{className:"sp-flash",style:{opacity:xe}}),Se.map((C,F)=>E.jsx("div",{className:"sp-float-text",style:{left:C.sx,top:C.sy,color:C.color,opacity:Math.min(1,C.life/C.maxLife*2.5)*C.scale,transform:`translate(-50%,-50%) scale(${C.scale})`},children:C.text},F)),nt&&E.jsx("div",{className:"sp-bite-bubble",style:{left:nt.x,top:nt.y-55},children:E.jsx("span",{className:"sp-bite-inner",children:"!"})}),Yt&&E.jsx("div",{className:"sp-sleep-overlay",onClick:()=>Ot(!1),onPointerDown:C=>C.stopPropagation(),children:E.jsxs("div",{className:"sp-store-panel sp-hud-box",onClick:C=>C.stopPropagation(),onPointerDown:C=>C.stopPropagation(),children:[E.jsx("div",{className:"sp-sleep-title",children:"🏪 POND SHOP"}),E.jsxs("div",{className:"sp-store-balance",children:["🪙 ",he," coins"]}),E.jsx("div",{className:"sp-store-grid",children:Vb.map(C=>{const F=Re.has(C.id),J=he>=C.cost;return E.jsxs("div",{className:`sp-store-item${F?" sp-store-owned":""}`,children:[E.jsx("div",{className:"sp-store-icon",children:C.icon}),E.jsxs("div",{className:"sp-store-info",children:[E.jsx("div",{className:"sp-store-name",children:C.name}),E.jsx("div",{className:"sp-store-desc",children:C.desc})]}),E.jsx("button",{className:"sp-store-buy",disabled:F||!J,onClick:()=>{F||!J||(Ce(fe=>fe-C.cost),ve(fe=>new Set([...fe,C.id])))},children:F?"OWNED":`🪙${C.cost}`})]},C.id)})}),E.jsx("button",{className:"sp-sleep-close",onClick:()=>Ot(!1),children:"CLOSE"})]})}),nn&&E.jsx("div",{className:"sp-sleep-overlay",onClick:()=>$(!1),onPointerDown:C=>C.stopPropagation(),children:E.jsxs("div",{className:"sp-settings-panel sp-hud-box",onClick:C=>C.stopPropagation(),onPointerDown:C=>C.stopPropagation(),children:[E.jsxs("div",{className:"sp-settings-header",children:[E.jsx("div",{className:"sp-settings-title",children:"☀ OPTIONS"}),E.jsx("button",{className:"sp-settings-close",onClick:()=>$(!1),"aria-label":"Close options",children:"×"})]}),E.jsx("div",{className:"sp-settings-tabs",children:[{id:"audio",icon:"♫",label:"AUDIO"},{id:"graphics",icon:"▣",label:"GRAPHICS"},{id:"gameplay",icon:"◔",label:"GAMEPLAY"},{id:"controls",icon:"⌨",label:"CONTROLS"},{id:"more",icon:"⋯",label:"MORE"}].map(C=>E.jsxs("button",{className:`sp-settings-tab ${O===C.id?"sp-settings-tab-active":""}`,onClick:()=>w(C.id),children:[E.jsx("span",{className:"sp-settings-tab-icon",children:C.icon}),E.jsx("span",{children:C.label})]},C.id))}),E.jsxs("div",{className:"sp-settings-content",children:[O==="audio"&&E.jsxs("div",{className:"sp-settings-page",children:[E.jsx("div",{className:"sp-settings-section-title",children:"VOLUME"}),[{key:"master",label:"Master",hint:"overall mix"},{key:"music",label:"Music",hint:"background tracks"},{key:"sfx",label:"SFX",hint:"casting, reeling, catches"},{key:"ambience",label:"Ambience",hint:"wind, birds, crickets"}].map(C=>E.jsxs("div",{className:"sp-settings-form-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:C.label}),E.jsx("div",{className:"sp-settings-form-hint",children:C.hint})]}),E.jsxs("div",{className:"sp-settings-form-value",children:[Math.round(X[C.key]*100),"%"]}),E.jsx("input",{className:"sp-settings-range",type:"range",min:"0",max:"1",step:"0.01",value:X[C.key],onChange:F=>be(J=>({...J,[C.key]:parseFloat(F.target.value)}))})]},C.key)),E.jsxs("div",{className:"sp-settings-card",children:[E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Water Sounds"}),E.jsx("div",{className:"sp-settings-form-hint",children:"ripples, splashes, rain"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${X.waterSounds?"sp-settings-toggle-btn-on":""}`,"aria-pressed":X.waterSounds,onClick:()=>be(C=>({...C,waterSounds:!C.waterSounds})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsx("div",{className:"sp-settings-eq",children:Array.from({length:20},(C,F)=>(Math.sin(F*.68)+1.2)/2).map((C,F)=>E.jsx("span",{className:"sp-settings-eq-bar",style:{height:`${Math.max(8,C*34)}px`}},F))})]})]}),O==="graphics"&&E.jsxs("div",{className:"sp-settings-page",children:[E.jsx("div",{className:"sp-settings-section-title",children:"DISPLAY"}),E.jsxs("div",{className:"sp-settings-form-row compact",children:[E.jsx("div",{className:"sp-settings-form-label-wrap",children:E.jsx("div",{className:"sp-settings-form-label",children:"Resolution"})}),E.jsxs("div",{className:"sp-settings-resolution-picker",children:[E.jsx("button",{className:"sp-settings-step-btn",onClick:()=>be(C=>({...C,resolution:C.resolution==="1280x720"?"1920x1080":"1280x720"})),children:"‹"}),E.jsx("div",{className:"sp-settings-resolution-value",children:X.resolution}),E.jsx("button",{className:"sp-settings-step-btn",onClick:()=>be(C=>({...C,resolution:C.resolution==="1920x1080"?"1280x720":"1920x1080"})),children:"›"})]})]}),E.jsxs("div",{className:"sp-settings-form-row compact",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Quality"}),E.jsx("div",{className:"sp-settings-form-hint",children:"overall preset"})]}),E.jsxs("div",{className:"sp-settings-resolution-picker",children:[E.jsx("button",{className:"sp-settings-step-btn",onClick:()=>be(C=>({...C,qualityPreset:C.qualityPreset==="Low"?"Medium":C.qualityPreset==="Medium"?"High":C.qualityPreset==="High"?"Ultra":"Low"})),children:"‹"}),E.jsx("div",{className:"sp-settings-resolution-value",children:X.qualityPreset}),E.jsx("button",{className:"sp-settings-step-btn",onClick:()=>be(C=>({...C,qualityPreset:C.qualityPreset==="Low"?"Medium":C.qualityPreset==="Medium"?"High":C.qualityPreset==="High"?"Ultra":"Low"})),children:"›"})]})]}),E.jsxs("div",{className:"sp-settings-card",children:[E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"VSync"}),E.jsx("div",{className:"sp-settings-form-hint",children:"eliminates screen tearing"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${X.vSync?"sp-settings-toggle-btn-on":""}`,"aria-pressed":X.vSync,onClick:()=>be(C=>({...C,vSync:!C.vSync})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Shadows"}),E.jsx("div",{className:"sp-settings-form-hint",children:"dynamic shadow casting"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${X.shadows?"sp-settings-toggle-btn-on":""}`,"aria-pressed":X.shadows,onClick:()=>be(C=>({...C,shadows:!C.shadows})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Anti-Aliasing"}),E.jsx("div",{className:"sp-settings-form-hint",children:"smooth edges"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${X.antiAliasing?"sp-settings-toggle-btn-on":""}`,"aria-pressed":X.antiAliasing,onClick:()=>be(C=>({...C,antiAliasing:!C.antiAliasing})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-form-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"View Distance"}),E.jsx("div",{className:"sp-settings-form-hint",children:"how far the forest renders"})]}),E.jsxs("div",{className:"sp-settings-form-value",children:[Math.round(X.viewDistance*100),"%"]}),E.jsx("input",{className:"sp-settings-range",type:"range",min:"0",max:"1",step:"0.01",value:X.viewDistance,onChange:C=>be(F=>({...F,viewDistance:parseFloat(C.target.value)}))})]}),E.jsxs("div",{className:"sp-settings-form-row",children:[E.jsx("div",{className:"sp-settings-form-label-wrap",children:E.jsx("div",{className:"sp-settings-form-label",children:"FOV"})}),E.jsx("div",{className:"sp-settings-form-value",children:Math.round(X.fov)}),E.jsx("input",{className:"sp-settings-range",type:"range",min:"50",max:"90",step:"1",value:X.fov,onChange:C=>be(F=>({...F,fov:parseInt(C.target.value)}))})]}),E.jsxs("div",{className:"sp-settings-form-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Compass Size"}),E.jsx("div",{className:"sp-settings-form-hint",children:"resize the navigation dial"})]}),E.jsxs("div",{className:"sp-settings-form-value",children:[Math.round(X.compassScale*100),"%"]}),E.jsx("input",{className:"sp-settings-range",type:"range",min:"0.6",max:"1.2",step:"0.05",value:X.compassScale,onChange:C=>be(F=>({...F,compassScale:parseFloat(C.target.value)}))})]})]})]}),O==="gameplay"&&E.jsxs("div",{className:"sp-settings-page",children:[E.jsx("div",{className:"sp-settings-section-title",children:"CAMERA"}),E.jsxs("div",{className:"sp-settings-card",children:[E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"First Person"}),E.jsx("div",{className:"sp-settings-form-hint",children:"immersive first-person view"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${We?"sp-settings-toggle-btn-on":""}`,"aria-pressed":We,onClick:()=>{Oe(C=>!C),be(C=>({...C,firstPerson:!C.firstPerson}))},children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Invert Y-Axis"}),E.jsx("div",{className:"sp-settings-form-hint",children:"flip vertical camera controls"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${X.invertLook?"sp-settings-toggle-btn-on":""}`,"aria-pressed":X.invertLook,onClick:()=>be(C=>({...C,invertLook:!C.invertLook})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-form-row",children:[E.jsx("div",{className:"sp-settings-form-label-wrap",children:E.jsx("div",{className:"sp-settings-form-label",children:"Camera Sensitivity"})}),E.jsxs("div",{className:"sp-settings-form-value",children:[Math.round(X.cameraSensitivity*100),"%"]}),E.jsx("input",{className:"sp-settings-range",type:"range",min:"0",max:"1",step:"0.01",value:X.cameraSensitivity,onChange:C=>be(F=>({...F,cameraSensitivity:parseFloat(C.target.value)}))})]})]}),E.jsx("div",{className:"sp-settings-section-title",children:"FISHING"}),E.jsxs("div",{className:"sp-settings-card",children:[E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Fishing Assist"}),E.jsx("div",{className:"sp-settings-form-hint",children:"easier bite timing window"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${X.fishingAssist?"sp-settings-toggle-btn-on":""}`,"aria-pressed":X.fishingAssist,onClick:()=>be(C=>({...C,fishingAssist:!C.fishingAssist})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Bobber Indicator"}),E.jsx("div",{className:"sp-settings-form-hint",children:"highlight bobber when fish bites"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${X.bobberIndicator?"sp-settings-toggle-btn-on":""}`,"aria-pressed":X.bobberIndicator,onClick:()=>be(C=>({...C,bobberIndicator:!C.bobberIndicator})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-form-row",children:[E.jsx("div",{className:"sp-settings-form-label-wrap",children:E.jsx("div",{className:"sp-settings-form-label",children:"Default Cast Strength"})}),E.jsxs("div",{className:"sp-settings-form-value",children:[Math.round(X.defaultCastStrength*100),"%"]}),E.jsx("input",{className:"sp-settings-range",type:"range",min:"0",max:"1",step:"0.01",value:X.defaultCastStrength,onChange:C=>be(F=>({...F,defaultCastStrength:parseFloat(C.target.value)}))})]})]}),E.jsx("div",{className:"sp-settings-section-title",children:"GENERAL"}),E.jsxs("div",{className:"sp-settings-card",children:[E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsx("div",{className:"sp-settings-form-label-wrap",children:E.jsx("div",{className:"sp-settings-form-label",children:"Auto-Save"})}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${X.autoSave?"sp-settings-toggle-btn-on":""}`,"aria-pressed":X.autoSave,onClick:()=>be(C=>({...C,autoSave:!C.autoSave})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsx("div",{className:"sp-settings-form-label-wrap",children:E.jsx("div",{className:"sp-settings-form-label",children:"Tutorial Hints"})}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${X.tutorialHints?"sp-settings-toggle-btn-on":""}`,"aria-pressed":X.tutorialHints,onClick:()=>be(C=>({...C,tutorialHints:!C.tutorialHints})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]})]})]}),O==="controls"&&E.jsxs("div",{className:"sp-settings-page",children:[E.jsx("div",{className:"sp-settings-section-title",children:"CONTROLLER"}),E.jsxs("div",{className:"sp-settings-card",children:[E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Vibration"}),E.jsx("div",{className:"sp-settings-form-hint",children:"haptic feedback on catches"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${X.vibration?"sp-settings-toggle-btn-on":""}`,"aria-pressed":X.vibration,onClick:()=>be(C=>({...C,vibration:!C.vibration})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Hold to Reel"}),E.jsx("div",{className:"sp-settings-form-hint",children:"hold button instead of mash"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${X.holdToReel?"sp-settings-toggle-btn-on":""}`,"aria-pressed":X.holdToReel,onClick:()=>be(C=>({...C,holdToReel:!C.holdToReel})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]})]}),E.jsx("div",{className:"sp-settings-section-title",children:"KEYBOARD BINDINGS"}),E.jsx("div",{className:"sp-settings-binding-list",children:[["Cast / Release","LMB / Space"],["Rotate Camera","RMB"],["Reel In","Hold LMB"],["Move","WASD"],["Sprint","Shift"],["Journal","J"],["Shop","B"],["Pause","Esc"],["Screenshot","F2"],["Toggle HUD","H"]].map(([C,F])=>E.jsxs("div",{className:"sp-settings-binding-row",children:[E.jsx("div",{className:"sp-settings-form-label",children:C}),E.jsx("div",{className:"sp-settings-binding-pill",children:F})]},C))})]}),O==="more"&&E.jsxs("div",{className:"sp-settings-page sp-settings-more-page",children:[E.jsx("div",{className:"sp-settings-section-title",children:"GAME"}),E.jsxs("div",{className:"sp-settings-more-actions",children:[E.jsxs("button",{className:"sp-settings-action-btn",onClick:()=>{ht(),$(!1)},children:[E.jsx("span",{className:"sp-settings-action-icon",children:"↓"}),E.jsxs("span",{className:"sp-settings-action-copy",children:[E.jsx("strong",{children:"Save"}),E.jsx("small",{children:"Save your current progress"})]})]}),E.jsxs("button",{className:"sp-settings-action-btn sp-settings-action-danger",onClick:()=>{$(!1),oe(!0)},children:[E.jsx("span",{className:"sp-settings-action-icon",children:"⌂"}),E.jsxs("span",{className:"sp-settings-action-copy",children:[E.jsx("strong",{children:"Return to Main Menu"}),E.jsx("small",{children:"Leave the pond and return to Film N Fin"})]})]})]})]})]})]})}),an&&E.jsx("div",{className:"sp-sleep-overlay",onClick:()=>Wt(!1),onPointerDown:C=>C.stopPropagation(),children:E.jsxs("div",{className:"sp-sleep-panel sp-hud-box",onClick:C=>C.stopPropagation(),onPointerDown:C=>C.stopPropagation(),children:[E.jsx("div",{className:"sp-sleep-title",children:"REST AT TENT"}),E.jsx("div",{className:"sp-sleep-subtitle",children:"Skip to time of day..."}),[{label:"🌙 MIDNIGHT",icon:"🌙",t:0},{label:"🌅 DAWN",icon:"🌅",t:.25},{label:"☀️ MORNING",icon:"☀️",t:.38},{label:"🌤 NOON",icon:"🌤",t:.5},{label:"🌇 DUSK",icon:"🌇",t:.75}].map(C=>E.jsx("button",{className:"sp-sleep-btn",onClick:()=>{v.current=C.t-t.current.time/1200%1,v.current<0&&(v.current+=1),Wt(!1)},children:C.label},C.label)),E.jsx("button",{className:"sp-sleep-close",onClick:()=>Wt(!1),children:"CANCEL"})]})}),b==="charging"&&E.jsxs("div",{className:"sp-charge-wrap sp-hud-box",children:[E.jsx("div",{className:"sp-charge-label",children:"CAST POWER"}),E.jsxs("div",{className:"sp-charge-bar",children:[E.jsx("div",{className:"sp-charge-fill",style:{width:`${ge*100}%`,background:ge<.45?"#508030":ge<.8?"#e09030":"#c83818"}}),E.jsx("div",{className:"sp-charge-shine"})]}),E.jsx("div",{className:"sp-charge-hint",children:"release to cast"})]}),b==="reeling"&&E.jsxs("div",{className:"sp-reel-wrap sp-hud-box",children:[E.jsx("div",{className:"sp-reel-label",children:"KEEP IN THE ZONE"}),E.jsxs("div",{className:"sp-reel-bar",children:[E.jsx("div",{className:"sp-reel-zone",style:{left:`${(K.visTarget-K.targetSize*.5)*100}%`,width:`${K.targetSize*100}%`}}),E.jsx("div",{className:"sp-reel-ind",style:{left:`calc(${K.visMeter*100}% - 8px)`}})]}),E.jsx("div",{className:"sp-hold-bar",children:E.jsx("div",{className:"sp-hold-fill",style:{width:`${K.holdPct*100}%`}})}),E.jsx("div",{className:"sp-reel-hint",children:"Cursor drifts left; click to jump it right"})]}),(b==="caught"||b==="snapping")&&te&&E.jsx("div",{className:"sp-overlay",children:E.jsx("div",{className:"sp-vf-wrap",children:E.jsxs("div",{className:"sp-vf-camera-body",children:[E.jsxs("div",{className:"sp-vf",children:[E.jsx(n2,{creature:te,size:300}),["tl","tr","bl","br"].map(C=>E.jsx("div",{className:`sp-corner sp-corner-${C}`},C)),E.jsx("div",{className:"sp-ch-h"}),E.jsx("div",{className:"sp-ch-v"}),E.jsx("div",{className:"sp-vf-rarity",style:{color:us[te.rarity]},children:kb[te.rarity]}),E.jsx("div",{className:"sp-vf-tag",style:{color:us[te.rarity]},children:te.name.toUpperCase()})]}),E.jsx("button",{className:"sp-snap-btn",onClick:C=>{C.stopPropagation(),Xn()},children:"📷 SNAP"}),E.jsxs("div",{className:"sp-vf-meta",children:[ot," cm"]})]})})}),b==="developing"&&re&&E.jsx("div",{className:"sp-overlay sp-dev-bg",children:E.jsx(i2,{photoUrl:re.url,creature:re.creature,sizeCm:re.sizeCm,rotation:re.rotation,onDone:Vi})}),E.jsxs("div",{className:`sp-journal ${H?"sp-journal-open":""}`,children:[E.jsxs("div",{className:"sp-journal-header",children:[E.jsx("div",{className:"sp-jh-title",children:"Film N Fin"}),E.jsxs("div",{className:"sp-jh-sub",children:["Field Journal  ·  ",Y.length," catches"]})]}),E.jsxs("div",{className:"sp-journal-tabs",children:[E.jsx("button",{className:`sp-tab ${Gt===0?"sp-tab-active":""}`,onClick:()=>_t(0),children:"Collection"}),E.jsx("button",{className:`sp-tab ${Gt===1?"sp-tab-active":""}`,onClick:()=>_t(1),children:"Album"})]}),Gt===0&&E.jsxs("div",{className:"sp-page",children:[E.jsx("div",{className:"sp-page-title",children:"Species"}),_e.map(({creature:C,caught:F})=>E.jsxs("div",{className:`sp-cat-row ${F?"sp-cat-caught":""}`,children:[E.jsx("div",{className:"sp-check",style:{borderColor:us[C.rarity],background:F?us[C.rarity]:"transparent"},children:F?"✓":""}),E.jsx("div",{className:"sp-cname",style:{color:F?"#f0e0c0":"#b89572"},children:C.name}),E.jsx("div",{className:"sp-crar",style:{color:F?"#f0d080":"#c39a72"},children:C.rarity})]},C.id)),Y.length>0&&E.jsxs(E.Fragment,{children:[E.jsx("div",{className:"sp-page-title",style:{marginTop:18},children:"Photos"}),E.jsx("div",{className:"sp-loose-grid",children:Y.map(C=>E.jsxs("div",{className:`sp-loose-ph ${bt===C.id?"sp-ph-sel":""}`,onClick:()=>Hi(C.id),children:[E.jsx("img",{src:C.photoUrl,alt:C.creature.name,className:"sp-loose-img"}),E.jsx("div",{className:"sp-ph-name",style:{color:us[C.creature.rarity]},children:C.creature.name}),C.stickers.map((F,J)=>E.jsx("div",{className:"sp-sticker-on",style:{left:F.x+"%",top:F.y+"%",transform:`rotate(${F.angle}deg)`},children:F.emoji},J))]},C.id))})]}),Y.length===0&&E.jsx("div",{className:"sp-empty",children:"Cast your line to discover the creatures of Alpine Pond!"})]}),Gt===1&&E.jsxs("div",{className:"sp-page",children:[E.jsx("div",{className:"sp-page-title",children:"Scrapbook"}),E.jsx("div",{className:"sp-slots",children:Array.from({length:6},(C,F)=>{const J=Y.find(fe=>fe.slot===F);return E.jsx("div",{className:`sp-slot ${J?"sp-slot-full":""}${bt!==null&&!J?" sp-slot-target":""}`,onClick:()=>si(F),children:J?E.jsxs("div",{className:"sp-slot-ph",onClick:fe=>{fe.stopPropagation(),Hi(J.id)},children:[E.jsx("img",{src:J.photoUrl,alt:"",style:{width:"100%",display:"block",borderRadius:"2px"}}),E.jsx("div",{className:"sp-slot-name",style:{color:us[J.creature.rarity]},children:J.creature.name}),J.stickers.map((fe,we)=>E.jsx("div",{className:"sp-sticker-on",style:{left:fe.x+"%",top:fe.y+"%",transform:`rotate(${fe.angle}deg)`},children:fe.emoji},we))]}):E.jsx("div",{className:"sp-slot-empty",children:bt!==null?"↓ place here":`Slot ${F+1}`})},F)})}),E.jsx("div",{className:"sp-page-title",style:{marginTop:16},children:"Stickers"}),E.jsx("div",{className:"sp-sticker-hint",children:wt?`placing ${wt} — click a photo`:"select a sticker, then click a photo"}),E.jsx("div",{className:"sp-sticker-row",children:s2.map(C=>E.jsx("button",{className:`sp-sticker-btn ${wt===C?"sp-sticker-on-btn":""}`,onClick:()=>{It(F=>F===C?null:C),at()},children:C},C))})]}),E.jsx("div",{className:"sp-journal-deco",children:"🍂 ⭐ 🌿"})]}),!ee&&E.jsxs(E.Fragment,{children:[E.jsxs("button",{className:`sp-jbtn ${H?"sp-jbtn-open":""}`,onClick:()=>{var C;G(F=>!F),(C=s.current)==null||C.playPageTurn(),at()},title:"Field Journal",children:[E.jsx("span",{children:"📖"}),Y.length>0&&!H&&E.jsx("span",{className:"sp-jbadge",children:Y.length})]}),E.jsx("button",{className:`sp-settings-toggle ${H?"sp-settings-toggle-journal-open":""}`,onClick:()=>{at(),$(!0)},title:"Settings",children:"⚙"}),E.jsxs("div",{className:"sp-coin-hud sp-hud-box",onPointerDown:C=>C.stopPropagation(),children:[E.jsxs("span",{className:"sp-coin-val",children:["🪙 ",he]}),E.jsx("button",{className:"sp-store-btn",onClick:()=>Ot(C=>!C),title:"Shop",children:"🏪 SHOP"})]}),E.jsxs("div",{className:"sp-compass sp-hud-box","aria-label":"Compass",style:{transform:`scale(${X.compassScale})`,transformOrigin:"top right"},children:[E.jsx("div",{className:"sp-compass-pointer"}),E.jsxs("div",{ref:p,className:"sp-compass-dial",children:[E.jsx("span",{className:"sp-compass-cardinal sp-compass-n",children:"N"}),E.jsx("span",{className:"sp-compass-cardinal sp-compass-e",children:"E"}),E.jsx("span",{className:"sp-compass-cardinal sp-compass-s",children:"S"}),E.jsx("span",{className:"sp-compass-cardinal sp-compass-w",children:"W"}),E.jsx("i",{className:"sp-compass-tick sp-compass-tick-1"}),E.jsx("i",{className:"sp-compass-tick sp-compass-tick-2"}),E.jsx("i",{className:"sp-compass-tick sp-compass-tick-3"}),E.jsx("i",{className:"sp-compass-tick sp-compass-tick-4"})]})]}),Y.length>0&&E.jsxs("div",{className:"sp-counter sp-hud-box",children:["🐟 ",Y.length]}),b=="idle"&&X.tutorialHints&&E.jsx("div",{className:"sp-hint",children:"Hold + aim at the water  ·  Release to cast  ·  Right-drag to rotate camera"}),E.jsx("div",{className:"sp-watermark",children:"FILM N FIN"})]}),E.jsx("style",{children:`
        /* ══ Film N Fin palette ════════════════════════════════
           panel-dark   : #2a1608   (outer panel, darkest wood)
           panel-mid    : #3d2010   (inner panel fill)
           panel-light  : #4e2c18   (hover/raised surfaces)
           border-gold  : #c87828   (inactive border)
           border-active: #e8a030   (selected / active border — golden)
           text-cream   : #f0e0c0   (primary text)
           text-muted   : #907060   (secondary / dimmed)
           accent-orange: #d06820   (warm accent for fills)
           track-dark   : #1a0c04   (bar tracks)
           zone-green   : #508030   (safe zone color)
           cursor-amber : #e09030   (indicator cursor)
        ═════════════════════════════════════════════════════ */
        *{ box-sizing:border-box; }
        .sp-root{ position:relative; width:100vw; height:100vh; overflow:hidden; background:#0a0604; user-select:none; font-family:'VT323',monospace; }
        .sp-hud-hidden .sp-jbtn,.sp-hud-hidden .sp-settings-toggle,.sp-hud-hidden .sp-coin-hud,.sp-hud-hidden .sp-compass,.sp-hud-hidden .sp-counter,.sp-hud-hidden .sp-hint,.sp-hud-hidden .sp-watermark{ display:none; }
        .sp-sky{ position:absolute; inset:0; z-index:0; background:linear-gradient(to bottom,#050814 0%,#040912 35%,#060d1e 70%,#080f22 100%); transform-origin:center center; will-change:transform,background-position; }

        /* ── Stars ──────────────────────────────────────────── */
        .sp-stars{
          position:absolute; inset:0; z-index:0; pointer-events:none; opacity:1; transform-origin:center center; will-change:transform,background-position;
          background-image:
            radial-gradient(1.5px 1.5px at 8% 7%,rgba(255,255,255,0.9) 0%,transparent 100%),
            radial-gradient(1px 1px at 18% 3%,rgba(255,255,255,0.72) 0%,transparent 100%),
            radial-gradient(2px 2px at 29% 10%,rgba(210,225,255,0.85) 0%,transparent 100%),
            radial-gradient(1px 1px at 41% 5%,rgba(255,255,255,0.65) 0%,transparent 100%),
            radial-gradient(1px 1px at 53% 9%,rgba(255,255,255,0.78) 0%,transparent 100%),
            radial-gradient(1.5px 1.5px at 66% 4%,rgba(255,255,255,0.88) 0%,transparent 100%),
            radial-gradient(1px 1px at 76% 12%,rgba(255,255,255,0.7) 0%,transparent 100%),
            radial-gradient(2px 2px at 88% 6%,rgba(215,225,255,0.82) 0%,transparent 100%),
            radial-gradient(1px 1px at 94% 14%,rgba(255,255,255,0.62) 0%,transparent 100%),
            radial-gradient(1px 1px at 12% 19%,rgba(255,255,255,0.52) 0%,transparent 100%),
            radial-gradient(1px 1px at 34% 22%,rgba(255,255,255,0.58) 0%,transparent 100%),
            radial-gradient(1px 1px at 58% 18%,rgba(255,255,255,0.55) 0%,transparent 100%),
            radial-gradient(1.5px 1.5px at 46% 15%,rgba(205,225,255,0.8) 0%,transparent 100%),
            radial-gradient(1px 1px at 72% 20%,rgba(255,255,255,0.6) 0%,transparent 100%),
            radial-gradient(1px 1px at 25% 28%,rgba(255,255,255,0.42) 0%,transparent 100%),
            radial-gradient(1px 1px at 62% 30%,rgba(255,255,255,0.45) 0%,transparent 100%),
            radial-gradient(2px 2px at 4% 32%,rgba(215,230,255,0.68) 0%,transparent 100%),
            radial-gradient(1px 1px at 82% 24%,rgba(255,255,255,0.48) 0%,transparent 100%),
            radial-gradient(1px 1px at 50% 34%,rgba(255,255,255,0.4) 0%,transparent 100%);
          animation:starTwinkle 5s ease-in-out infinite alternate;
        }
        @keyframes starTwinkle{ from{opacity:1} to{opacity:0.7} }

        .sp-3d{ position:absolute; inset:0; z-index:1; }
        .sp-flash{ position:absolute; inset:0; background:#fff; pointer-events:none; z-index:30; }
        .sp-float-text{ position:absolute; font-family:'VT323',monospace; font-size:18px; pointer-events:none; z-index:40; white-space:nowrap; text-shadow:0 2px 6px rgba(0,0,0,0.9); }

        /* ── Bite bubble ─────────────────────────────────────── */
        .sp-bite-bubble{ position:absolute; transform:translateX(-50%); z-index:42; pointer-events:none; display:flex; align-items:center; justify-content:center; animation:exclaimPop 0.42s steps(2,end) infinite alternate; filter:drop-shadow(2px 3px 0 rgba(26,12,4,0.85)); }
        .sp-bite-inner{ color:#f4c75f; font-family:'Press Start 2P',monospace; font-size:34px; line-height:1; text-shadow:2px 2px 0 #8a4b12; }
        @keyframes exclaimPop{ from{transform:translateX(-50%) translateY(2px) scale(0.94)} to{transform:translateX(-50%) translateY(-3px) scale(1.06)} }

        /* ══ Shared HUD panel ══════════════════════════════════ */
        .sp-hud-box{
          background:#2a1608;
          border:3px solid #c87828;
          border-radius:6px;
          box-shadow:0 6px 28px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,200,100,0.08);
          image-rendering:pixelated;
        }

        /* ── Cast Power bar ──────────────────────────────────── */
        .sp-charge-wrap{ position:absolute; bottom:72px; left:50%; transform:translateX(-50%); z-index:35; padding:14px 22px 12px; min-width:280px; }
        .sp-charge-label{ font-family:'Press Start 2P',monospace; font-size:9px; color:#f0e0c0; text-align:center; margin-bottom:12px; letter-spacing:1px; }
        .sp-charge-bar{ position:relative; height:18px; background:#1a0c04; border-radius:2px; overflow:hidden; border:2px solid #6a3810; }
        .sp-charge-fill{ height:100%; border-radius:1px; transition:width 0.06s,background 0.2s; }
        .sp-charge-shine{ display:none; }
        .sp-charge-hint{ font-family:'VT323',monospace; font-size:15px; color:#907060; text-align:center; margin-top:8px; }

        /* ── Reel meter ──────────────────────────────────────── */
        .sp-reel-wrap{ position:absolute; bottom:72px; left:50%; transform:translateX(-50%); z-index:35; padding:16px 28px 14px; min-width:420px; max-width:580px; width:62vw; }
        .sp-reel-label{ font-family:'Press Start 2P',monospace; font-size:9px; color:#f0e0c0; text-align:center; margin-bottom:16px; letter-spacing:1px; }
        .sp-reel-bar{ position:relative; height:28px; background:#1a0c04; border-radius:2px; overflow:hidden; border:2px solid #6a3810; }
        .sp-reel-zone{ position:absolute; top:0; height:100%; background:rgba(200,120,20,0.32); border-left:2px solid #c87828; border-right:2px solid #c87828; transition:left 0.16s ease-out,width 0.16s ease-out; }
        .sp-reel-ind{ position:absolute; top:3px; height:calc(100% - 6px); width:12px; border-radius:2px; background:#e09030; box-shadow:0 0 6px rgba(220,140,40,0.7); transition:left 0.16s cubic-bezier(.2,.8,.2,1); }
        .sp-hold-bar{ margin-top:8px; height:10px; background:#1a0c04; border-radius:2px; overflow:hidden; border:2px solid #6a3810; }
        .sp-hold-fill{ height:100%; border-radius:1px; background:#508030; transition:width 0.1s; }
        .sp-reel-hint{ font-family:'VT323',monospace; font-size:15px; color:#907060; text-align:center; margin-top:10px; }

        /* ── Viewfinder / camera ─────────────────────────────── */
        .sp-overlay{ position:absolute; inset:0; display:flex; align-items:center; justify-content:center; background:rgba(2,4,10,0.92); z-index:50; }
        .sp-dev-bg{ background:rgba(2,4,10,0.97); }
        .sp-vf-wrap{ position:fixed; top:14px; right:14px; z-index:57; animation:vfPop 0.4s cubic-bezier(0.34,1.56,0.64,1) both; }
        @keyframes vfPop{ from{transform:scale(0.7);opacity:0} to{transform:scale(1);opacity:1} }
        .sp-vf-camera-body{ position:relative; background:#2a1608; border-radius:4px; padding:8px; border:3px solid #c87828; box-shadow:0 12px 50px rgba(0,0,0,0.95); }
        .sp-vf{ position:relative; width:248px; height:248px; border:2px solid #e8a030; border-radius:2px; overflow:hidden; }
        .sp-corner{ position:absolute; width:16px; height:16px; }
        .sp-corner-tl{ top:6px; left:6px; border-top:2px solid #e8a030; border-left:2px solid #e8a030; }
        .sp-corner-tr{ top:6px; right:6px; border-top:2px solid #e8a030; border-right:2px solid #e8a030; }
        .sp-corner-bl{ bottom:6px; left:6px; border-bottom:2px solid #e8a030; border-left:2px solid #e8a030; }
        .sp-corner-br{ bottom:6px; right:6px; border-bottom:2px solid #e8a030; border-right:2px solid #e8a030; }
        .sp-ch-h{ position:absolute; top:50%; left:0; right:0; height:1px; background:rgba(232,160,48,0.3); transform:translateY(-50%); }
        .sp-ch-v{ position:absolute; left:50%; top:0; bottom:0; width:1px; background:rgba(232,160,48,0.3); transform:translateX(-50%); }
        .sp-vf-rarity{ position:absolute; top:6px; left:6px; font-family:'Press Start 2P',monospace; font-size:7px; background:#2a1608; border:2px solid #c87828; padding:3px 7px; border-radius:2px; color:#f0e0c0; }
        .sp-vf-tag{ position:absolute; bottom:6px; left:6px; right:6px; background:#2a1608; border:2px solid #c87828; border-radius:2px; padding:5px 8px; font-family:'Press Start 2P',monospace; font-size:7px; text-align:center; color:#f0e0c0; }
        .sp-snap-btn{ display:block; margin:12px auto 0; padding:11px 36px; background:#3d2010; border:3px solid #e8a030; border-radius:4px; color:#f0e0c0; font-family:'Press Start 2P',monospace; font-size:9px; cursor:pointer; letter-spacing:1px; transition:transform 0.1s,background 0.1s; pointer-events:all; }
        .sp-snap-btn:hover{ background:#4e2c18; transform:scale(1.04); }
        .sp-snap-btn:active{ transform:scale(0.96); }
        .sp-vf-meta{ text-align:center; margin-top:8px; font-family:'Caveat',cursive; font-size:16px; color:#907060; }

        /* ── Polaroid ─────────────────────────────────────────── */
        .sp-polaroid{ background:#f0ead8; border-radius:3px; padding:10px 10px 52px; box-shadow:0 20px 50px rgba(0,0,0,0.7),0 0 0 1px rgba(0,0,0,0.2); width:240px; }
        .sp-tape{ position:relative; left:50%; transform:translateX(-50%) rotate(-3deg); width:70px; height:18px; background:rgba(255,235,180,0.65); margin-bottom:6px; }
        .sp-pol-photo{ position:relative; width:220px; height:220px; overflow:hidden; background:#1a1a1a; border-radius:1px; }
        .sp-pol-dev{ position:absolute; inset:0; display:flex; align-items:center; justify-content:center; }
        .sp-pol-dev span{ font-family:'Caveat',cursive; font-size:18px; color:rgba(255,255,255,0.5); animation:devPulse 1s infinite alternate; }
        @keyframes devPulse{ from{opacity:0.3} to{opacity:0.85} }
        .sp-pol-label{ padding-top:10px; }
        .sp-pol-name{ font-family:'Caveat',cursive; font-size:20px; font-weight:700; color:#2a1808; margin-bottom:3px; }
        .sp-pol-meta{ font-family:'Caveat',cursive; font-size:15px; color:#6a5040; margin-bottom:2px; }
        .sp-pol-date{ font-family:'Caveat',cursive; font-size:13px; color:#9a8070; margin-bottom:5px; }
        .sp-pol-flavor{ font-family:'Caveat',cursive; font-size:14px; color:#7a6858; font-style:italic; line-height:1.45; }
        @keyframes polDrop{ from{transform:translateY(-60px) scale(0.75);opacity:0} to{opacity:1} }

        /* ══ Journal panel style ═══════════════════════════════ */
        .sp-journal{ position:absolute; top:0; left:-400px; width:380px; height:100%; background:#2a1608; border-right:4px solid #c87828; box-shadow:none; transition:left 0.4s cubic-bezier(0.34,1.3,0.64,1),box-shadow 0.3s; overflow-y:auto; overflow-x:hidden; z-index:60; }
        .sp-journal-open{ left:0; box-shadow:8px 0 50px rgba(0,0,0,0.85); }
        .sp-journal::-webkit-scrollbar{ width:4px; }
        .sp-journal::-webkit-scrollbar-thumb{ background:#6a3810; border-radius:2px; }
        .sp-journal-header{ padding:20px 18px 14px; border-bottom:3px solid #c87828; text-align:center; background:#1a0c04; }
        .sp-jh-title{ font-family:'Press Start 2P',monospace; font-size:11px; color:#f0e0c0; margin-bottom:6px; line-height:1.8; }
        .sp-jh-sub{ font-family:'VT323',monospace; font-size:17px; color:#c8a77f; }
        .sp-journal-tabs{ display:flex; padding:0; gap:0; background:#1a0c04; border-bottom:3px solid #c87828; }
        .sp-tab{ flex:1; padding:10px 0; border:none; border-right:2px solid #6a3810; background:#1a0c04; color:#c8a77f; font-family:'VT323',monospace; font-size:18px; cursor:pointer; transition:all 0.15s; }
        .sp-tab:last-child{ border-right:none; }
        .sp-tab-active{ background:#3d2010; color:#f0e0c0; border-bottom:3px solid #e8a030; margin-bottom:-3px; }
        .sp-page{ padding:14px 16px 60px; }
        .sp-page-title{ font-family:'Press Start 2P',monospace; font-size:8px; color:#e8a030; margin-bottom:12px; padding-bottom:8px; border-bottom:2px solid #4e2c18; letter-spacing:1px; }
        .sp-cat-row{ display:flex; align-items:center; gap:10px; padding:8px 10px; margin-bottom:3px; border-radius:3px; border:2px solid transparent; transition:all 0.15s; cursor:default; }
        .sp-cat-caught{ background:#3d2010; border-color:#6a3810; }
        .sp-cat-row:not(.sp-cat-caught){ opacity:0.45; }
        .sp-check{ width:18px; height:18px; border-radius:2px; border:2px solid; display:flex; align-items:center; justify-content:center; font-size:11px; color:#1a0c04; flex-shrink:0; transition:background 0.2s; font-weight:900; }
        .sp-cname{ font-family:'VT323',monospace; font-size:19px; line-height:1; flex:1; color:#f0e0c0; text-shadow:1px 1px 0 #1a0c04; }
        .sp-crar{ font-family:'VT323',monospace; font-size:16px; line-height:1; color:#f0d080; text-shadow:1px 1px 0 #1a0c04; }
        .sp-loose-grid{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:8px; }
        .sp-loose-ph{ background:#3d2010; border-radius:3px; padding:6px 6px 18px; cursor:pointer; transition:border-color 0.15s; position:relative; border:2px solid #6a3810; }
        .sp-loose-ph:hover{ border-color:#c87828; }
        .sp-ph-sel{ border-color:#e8a030 !important; box-shadow:0 0 14px rgba(232,160,48,0.4); }
        .sp-loose-img{ width:100%; display:block; border-radius:1px; }
        .sp-ph-name{ font-family:'VT323',monospace; font-size:16px; text-align:center; margin-top:6px; color:#f0e0c0; }
        .sp-sticker-on{ position:absolute; font-size:16px; pointer-events:none; line-height:1; }
        .sp-empty{ font-family:'VT323',monospace; font-size:18px; color:#c8a77f; text-align:center; margin-top:32px; line-height:1.35; text-shadow:1px 1px 0 #1a0c04; }
        .sp-slots{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:14px; }
        .sp-slot{ border:2px dashed #6a3810; border-radius:3px; min-height:110px; cursor:pointer; transition:border-color 0.15s,background 0.15s; background:#1a0c04; display:flex; align-items:center; justify-content:center; }
        .sp-slot:hover{ border-color:#c87828; }
        .sp-slot-full{ border-style:solid; border-color:#c87828; background:#3d2010; }
        .sp-slot-target{ border-color:#e8a030; background:rgba(232,160,48,0.08); animation:slotPulse 0.8s infinite alternate; }
        @keyframes slotPulse{ from{border-color:rgba(232,160,48,0.5)} to{border-color:#e8a030} }
        .sp-slot-empty{ font-family:'VT323',monospace; font-size:16px; color:#b89572; }
        .sp-slot-ph{ width:100%; position:relative; padding:5px 5px 16px; cursor:pointer; }
        .sp-slot-name{ font-family:'VT323',monospace; font-size:16px; text-align:center; margin-top:4px; color:#f0e0c0; }
        .sp-sticker-hint{ font-family:'VT323',monospace; font-size:16px; color:#c8a77f; text-align:center; margin-bottom:10px; }
        .sp-sticker-row{ display:flex; flex-wrap:wrap; gap:6px; justify-content:center; }
        .sp-sticker-btn{ width:40px; height:40px; border:2px solid #6a3810; border-radius:3px; background:#3d2010; font-size:18px; cursor:pointer; transition:all 0.15s; display:flex; align-items:center; justify-content:center; }
        .sp-sticker-btn:hover{ border-color:#c87828; background:#4e2c18; transform:scale(1.12); }
        .sp-sticker-on-btn{ border-color:#e8a030; background:#4e2c18; box-shadow:0 0 10px rgba(232,160,48,0.4); transform:scale(1.12); }
        .sp-journal-deco{ text-align:center; padding:20px 0 16px; font-size:20px; color:#6a3810; opacity:0.5; letter-spacing:10px; }

        /* ── Journal button ───────────────────────────────────── */
        .sp-jbtn{ position:fixed; top:16px; left:16px; width:48px; height:48px; border-radius:4px; background:#2a1608; border:3px solid #c87828; font-size:20px; cursor:pointer; z-index:61; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 18px rgba(0,0,0,0.7); transition:left 0.4s cubic-bezier(0.34,1.3,0.64,1),transform 0.1s; }
        .sp-jbtn:hover{ transform:scale(1.08); border-color:#e8a030; }
        .sp-jbtn:active{ transform:scale(0.93); }
        .sp-jbtn-open{ left:388px; }
        .sp-jbadge{ position:absolute; top:-7px; right:-7px; width:20px; height:20px; border-radius:2px; background:#d06820; color:#f0e0c0; font-family:'Press Start 2P',monospace; font-size:8px; display:flex; align-items:center; justify-content:center; border:2px solid #e8a030; }

        /* ── Counter (top-right) ─────────────────────────────── */
        .sp-compass{ position:fixed; top:76px; right:16px; width:82px; height:82px; padding:0; z-index:40; overflow:hidden; border-radius:50%; background:#2a1608; border:3px solid #c87828; box-shadow:0 4px 18px rgba(0,0,0,0.7),inset 0 0 0 3px #1a0c04; }
        .sp-compass::after{ content:""; position:absolute; inset:9px; border:1px solid rgba(232,160,48,0.38); border-radius:50%; pointer-events:none; }
        .sp-compass-pointer{ position:absolute; z-index:3; top:7px; left:50%; width:0; height:0; transform:translateX(-50%); border-left:6px solid transparent; border-right:6px solid transparent; border-top:11px solid #e8a030; filter:drop-shadow(1px 1px 0 #5a2800); }
        .sp-compass-dial{ position:absolute; inset:0; transform-origin:center; transition:transform 0.12s linear; }
        .sp-compass-cardinal{ position:absolute; z-index:2; font-family:'Press Start 2P',monospace; font-size:9px; color:#f0e0c0; text-shadow:1px 1px 0 #1a0c04; }
        .sp-compass-n{ top:14px; left:50%; transform:translateX(-50%); color:#f0d080; }
        .sp-compass-e{ top:50%; right:12px; transform:translateY(-50%); }
        .sp-compass-s{ bottom:13px; left:50%; transform:translateX(-50%); }
        .sp-compass-w{ top:50%; left:11px; transform:translateY(-50%); }
        .sp-compass-tick{ position:absolute; left:50%; top:7px; width:2px; height:7px; background:#a25b18; transform-origin:1px 34px; }
        .sp-compass-tick-1{ transform:rotate(45deg); }
        .sp-compass-tick-2{ transform:rotate(135deg); }
        .sp-compass-tick-3{ transform:rotate(225deg); }
        .sp-compass-tick-4{ transform:rotate(315deg); }
        .sp-counter{ position:fixed; top:166px; right:16px; padding:10px 16px; font-family:'Press Start 2P',monospace; font-size:9px; color:#f0e0c0; z-index:40; }

        /* ── Hint & watermark ────────────────────────────────── */
        .sp-hint{ position:fixed; bottom:18px; left:50%; transform:translateX(-50%); color:rgba(200,160,100,0.5); font-family:'VT323',monospace; font-size:16px; pointer-events:none; white-space:nowrap; z-index:40; }
        .sp-watermark{ position:fixed; bottom:14px; right:18px; color:rgba(200,140,80,0.1); font-family:'Press Start 2P',monospace; font-size:9px; letter-spacing:3px; pointer-events:none; z-index:40; }
        .sp-coin-hud{ position:fixed; top:16px; right:16px; display:flex; align-items:center; gap:10px; padding:6px 12px; z-index:65; }
        .sp-coin-val{ font-family:'Press Start 2P',monospace; font-size:10px; color:#f0d080; }
        .sp-store-btn{ font-family:'Press Start 2P',monospace; font-size:8px; color:#f0e0c0; background:#3a1c08; border:2px solid #c87828; border-radius:4px; padding:5px 8px; cursor:pointer; }
        .sp-store-btn:hover{ background:#5a2c10; border-color:#e8a030; }
        .sp-settings-toggle{ position:fixed; top:16px; left:76px; width:48px; height:48px; border-radius:4px; background:#2a1608; border:3px solid #c87828; color:#f0e0c0; cursor:pointer; font-size:20px; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 18px rgba(0,0,0,0.7); z-index:61; transition:left 0.4s cubic-bezier(0.34,1.3,0.64,1),transform 0.1s,border-color 0.15s; }
        .sp-settings-toggle-journal-open{ left:448px; }
        .sp-settings-toggle:hover{ transform:scale(1.08); border-color:#e8a030; }
        .sp-settings-toggle:active{ transform:scale(0.93); }
        @media (max-width:520px){ .sp-journal{ width:min(380px,calc(100vw - 16px)); } .sp-jbtn-open{ left:calc(min(380px,100vw - 16px) + 8px); } .sp-settings-toggle-journal-open{ left:calc(min(380px,100vw - 16px) + 68px); } }
        .sp-settings-panel{ padding:18px 18px 20px; display:flex; flex-direction:column; gap:12px; min-width:640px; max-width:760px; max-height:82vh; overflow:hidden; background:#201107; }
        .sp-settings-header{ display:flex; align-items:center; justify-content:space-between; gap:10px; padding-bottom:8px; border-bottom:2px solid #6a3810; }
        .sp-settings-title{ font-family:'Press Start 2P',monospace; font-size:11px; color:#f0e0c0; letter-spacing:1px; }
        .sp-settings-close{ width:30px; height:30px; border:2px solid #6a3810; border-radius:4px; background:#1a0c04; color:#f0e0c0; font-size:16px; cursor:pointer; }
        .sp-settings-close:hover{ border-color:#e8a030; }
        .sp-settings-tabs{ display:grid; grid-template-columns:repeat(5,1fr); gap:8px; }
        .sp-settings-tab{ display:flex; align-items:center; justify-content:center; gap:6px; min-height:38px; padding:8px 10px; background:#1a0c04; border:2px solid #6a3810; border-radius:4px; color:#a07858; font-family:'Press Start 2P',monospace; font-size:8px; cursor:pointer; }
        .sp-settings-tab:hover{ color:#f0e0c0; border-color:#c87828; }
        .sp-settings-tab-active{ background:#3d2010; border-color:#e8a030; color:#f0e0c0; box-shadow:inset 0 0 0 1px rgba(255,220,150,0.2); }
        .sp-settings-tab-icon{ font-size:12px; }
        .sp-settings-content{ overflow:auto; padding-right:4px; display:flex; flex-direction:column; gap:14px; }
        .sp-settings-page{ display:flex; flex-direction:column; gap:10px; }
        .sp-settings-section-title{ font-family:'Press Start 2P',monospace; font-size:8px; color:#f0d080; letter-spacing:1px; margin-top:4px; }
        .sp-settings-form-row{ display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:10px; padding:8px 10px; background:#1a0c04; border:2px solid #4a2808; border-radius:4px; }
        .sp-settings-form-row.compact{ grid-template-columns:minmax(0,1fr) auto; }
        .sp-settings-form-label-wrap{ display:flex; flex-direction:column; gap:2px; min-width:0; }
        .sp-settings-form-label{ font-family:'VT323',monospace; font-size:19px; line-height:1; color:#f0e0c0; }
        .sp-settings-form-hint{ font-family:'VT323',monospace; font-size:15px; line-height:1; color:#a07858; }
        .sp-settings-form-value{ font-family:'Press Start 2P',monospace; font-size:8px; color:#f0d080; }
        .sp-settings-range{ grid-column:1 / span 2; width:100%; accent-color:#e8a030; cursor:pointer; }
        .sp-settings-resolution-picker{ display:flex; align-items:center; gap:6px; }
        .sp-settings-step-btn{ width:28px; height:28px; border:2px solid #6a3810; border-radius:4px; background:#2a1608; color:#f0e0c0; font-size:14px; cursor:pointer; }
        .sp-settings-resolution-value{ min-width:100px; text-align:center; padding:6px 8px; border:2px solid #4a2808; background:#1a0c04; border-radius:4px; font-family:'Press Start 2P',monospace; font-size:8px; color:#f0d080; }
        .sp-settings-card{ display:flex; flex-direction:column; gap:8px; padding:10px; background:#1a0c04; border:2px solid #4a2808; border-radius:4px; }
        .sp-settings-card-row{ display:flex; align-items:center; justify-content:space-between; gap:10px; }
        .sp-settings-toggle-row{ padding:8px 10px; border:2px solid #4a2808; border-radius:4px; background:#1a0c04; }
        .sp-settings-label{ font-family:'VT323',monospace; font-size:17px; color:#f0e0c0; }
        .sp-settings-value{ font-family:'Press Start 2P',monospace; font-size:8px; color:#f0d080; }
        .sp-settings-toggle-btn{ position:relative; width:52px; height:28px; border:2px solid #754018; border-radius:3px; background:#1a0c04; cursor:pointer; padding:0; box-shadow:inset 0 0 0 1px rgba(232,160,48,0.08),0 2px 0 #100702; transition:background 0.15s,box-shadow 0.15s,border-color 0.15s; flex-shrink:0; overflow:hidden; }
        .sp-settings-toggle-btn:hover{ border-color:#c87828; box-shadow:inset 0 0 0 1px rgba(232,160,48,0.2),0 2px 0 #100702; }
        .sp-settings-toggle-btn-on{ background:#6a3212; border-color:#e8a030; box-shadow:inset 0 0 0 1px rgba(255,220,150,0.16),0 2px 0 #100702; }
        .sp-settings-toggle-track{ position:absolute; inset:4px; border-radius:1px; background:#0f0803; pointer-events:none; }
        .sp-settings-toggle-btn-on .sp-settings-toggle-track{ background:#a95418; }
        .sp-settings-toggle-knob{ position:absolute; top:3px; left:3px; width:18px; height:18px; border-radius:1px; background:#8e5a32; border:2px solid #5e3215; box-shadow:2px 2px 0 rgba(0,0,0,0.32); transition:transform 0.15s ease,background 0.15s ease,border-color 0.15s ease; z-index:2; }
        .sp-settings-toggle-btn-on .sp-settings-toggle-knob{ background:#f4d184; border-color:#8a4b12; }
        .sp-settings-toggle-btn-on .sp-settings-toggle-knob{ transform:translateX(24px); }
        .sp-settings-eq{ display:flex; align-items:flex-end; gap:4px; justify-content:center; padding-top:4px; }
        .sp-settings-eq-bar{ width:5px; border-radius:3px 3px 0 0; background:linear-gradient(180deg,#f0d080,#a25b18); }
        .sp-settings-binding-list{ display:flex; flex-direction:column; gap:8px; }
        .sp-settings-binding-row{ display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px 10px; background:#1a0c04; border:2px solid #4a2808; border-radius:4px; }
        .sp-settings-binding-pill{ padding:4px 10px; border:2px solid #6a3810; border-radius:4px; background:#2a1608; font-family:'Press Start 2P',monospace; font-size:8px; color:#f0d080; }
        .sp-volume-slider{ width:100%; accent-color:#e8a030; cursor:pointer; }
        .sp-settings-actions{ display:flex; justify-content:center; gap:10px; margin-top:4px; }
        .sp-settings-btn{ padding:8px 16px; background:#3d2010; border:2px solid #e8a030; border-radius:4px; color:#f0e0c0; font-family:'Press Start 2P',monospace; font-size:8px; cursor:pointer; }
        .sp-settings-btn:hover{ background:#4e2c18; }
        .sp-settings-more-page{ min-height:220px; }
        .sp-settings-more-actions{ display:flex; flex-direction:column; gap:10px; margin-top:4px; }
        .sp-settings-action-btn{ display:flex; align-items:center; gap:12px; width:100%; padding:13px 14px; text-align:left; background:#1a0c04; border:2px solid #6a3810; border-radius:4px; color:#f0e0c0; cursor:pointer; box-shadow:0 2px 0 #100702; transition:background 0.15s,border-color 0.15s,transform 0.1s; }
        .sp-settings-action-btn:hover{ background:#3d2010; border-color:#e8a030; }
        .sp-settings-action-btn:active{ transform:translateY(2px); box-shadow:none; }
        .sp-settings-action-danger{ border-color:#754018; }
        .sp-settings-action-icon{ display:flex; align-items:center; justify-content:center; width:34px; height:34px; flex-shrink:0; border:2px solid #a25b18; background:#2a1608; color:#f0d080; font-family:'Press Start 2P',monospace; font-size:12px; }
        .sp-settings-action-copy{ display:flex; flex-direction:column; gap:4px; }
        .sp-settings-action-copy strong{ font-family:'VT323',monospace; font-size:21px; font-weight:400; line-height:1; }
        .sp-settings-action-copy small{ font-family:'VT323',monospace; font-size:15px; line-height:1; color:#a07858; }
        .sp-store-panel{ padding:24px 28px; display:flex; flex-direction:column; gap:12px; min-width:380px; max-width:440px; max-height:85vh; overflow-y:auto; }
        .sp-store-balance{ font-family:'VT323',monospace; font-size:19px; color:#f0d080; text-align:center; }
        .sp-store-grid{ display:flex; flex-direction:column; gap:8px; }
        .sp-store-item{ display:flex; align-items:center; gap:12px; padding:10px 12px; background:#1a0c04; border:2px solid #4a2808; border-radius:4px; transition:border-color 0.15s; }
        .sp-store-item:hover{ border-color:#c87828; }
        .sp-store-owned{ border-color:#508030!important; opacity:0.7; }
        .sp-store-icon{ font-size:26px; flex-shrink:0; }
        .sp-store-info{ flex:1; }
        .sp-store-name{ font-family:'Press Start 2P',monospace; font-size:8px; color:#f0e0c0; margin-bottom:4px; }
        .sp-store-desc{ font-family:'VT323',monospace; font-size:15px; color:#a07858; }
        .sp-store-buy{ font-family:'Press Start 2P',monospace; font-size:8px; padding:7px 10px; background:#2a1608; border:2px solid #c87828; border-radius:3px; color:#f0d080; cursor:pointer; white-space:nowrap; flex-shrink:0; }
        .sp-store-buy:hover:not(:disabled){ background:#4a2810; border-color:#e8a030; }
        .sp-store-buy:disabled{ opacity:0.45; cursor:default; border-color:#4a2808; }
        .sp-sleep-overlay{ position:absolute; inset:0; background:rgba(0,0,0,0.62); display:flex; align-items:center; justify-content:center; z-index:80; }
        .sp-sleep-panel{ padding:28px 32px 24px; display:flex; flex-direction:column; gap:10px; min-width:240px; align-items:center; }
        .sp-sleep-title{ font-family:'Press Start 2P',monospace; font-size:11px; color:#f0e0c0; letter-spacing:0.06em; margin-bottom:2px; }
        .sp-sleep-subtitle{ font-family:'VT323',monospace; font-size:18px; color:#c8a070; margin-bottom:8px; }
        .sp-sleep-btn{ width:100%; padding:10px 0; background:#1a0c04; border:2px solid #c87828; border-radius:4px; font-family:'Press Start 2P',monospace; font-size:9px; color:#f0e0c0; cursor:pointer; transition:background 0.15s,border-color 0.15s; }
        .sp-sleep-btn:hover{ background:#3a1c08; border-color:#e8a030; color:#ffe8b0; }
        .sp-sleep-close{ margin-top:4px; padding:8px 18px; background:transparent; border:2px solid #6a3810; border-radius:4px; font-family:'Press Start 2P',monospace; font-size:8px; color:#a07050; cursor:pointer; }
        .sp-sleep-close:hover{ border-color:#c87828; color:#f0e0c0; }
      `})]})}o_.createRoot(document.getElementById("root")).render(E.jsx(a2,{}));
