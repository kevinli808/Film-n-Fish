(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();var Td={exports:{}},Ao={},Ad={exports:{}},Bt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var r0;function t_(){if(r0)return Bt;r0=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.iterator;function g(V){return V===null||typeof V!="object"?null:(V=_&&V[_]||V["@@iterator"],typeof V=="function"?V:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,R={};function x(V,ne,je){this.props=V,this.context=ne,this.refs=R,this.updater=je||y}x.prototype.isReactComponent={},x.prototype.setState=function(V,ne){if(typeof V!="object"&&typeof V!="function"&&V!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,V,ne,"setState")},x.prototype.forceUpdate=function(V){this.updater.enqueueForceUpdate(this,V,"forceUpdate")};function S(){}S.prototype=x.prototype;function P(V,ne,je){this.props=V,this.context=ne,this.refs=R,this.updater=je||y}var D=P.prototype=new S;D.constructor=P,M(D,x.prototype),D.isPureReactComponent=!0;var T=Array.isArray,U=Object.prototype.hasOwnProperty,L={current:null},k={key:!0,ref:!0,__self:!0,__source:!0};function b(V,ne,je){var at,ot={},ue=null,Te=null;if(ne!=null)for(at in ne.ref!==void 0&&(Te=ne.ref),ne.key!==void 0&&(ue=""+ne.key),ne)U.call(ne,at)&&!k.hasOwnProperty(at)&&(ot[at]=ne[at]);var _e=arguments.length-2;if(_e===1)ot.children=je;else if(1<_e){for(var $e=Array(_e),ct=0;ct<_e;ct++)$e[ct]=arguments[ct+2];ot.children=$e}if(V&&V.defaultProps)for(at in _e=V.defaultProps,_e)ot[at]===void 0&&(ot[at]=_e[at]);return{$$typeof:s,type:V,key:ue,ref:Te,props:ot,_owner:L.current}}function N(V,ne){return{$$typeof:s,type:V.type,key:ne,ref:V.ref,props:V.props,_owner:V._owner}}function B(V){return typeof V=="object"&&V!==null&&V.$$typeof===s}function H(V){var ne={"=":"=0",":":"=2"};return"$"+V.replace(/[=:]/g,function(je){return ne[je]})}var q=/\/+/g;function he(V,ne){return typeof V=="object"&&V!==null&&V.key!=null?H(""+V.key):ne.toString(36)}function xe(V,ne,je,at,ot){var ue=typeof V;(ue==="undefined"||ue==="boolean")&&(V=null);var Te=!1;if(V===null)Te=!0;else switch(ue){case"string":case"number":Te=!0;break;case"object":switch(V.$$typeof){case s:case e:Te=!0}}if(Te)return Te=V,ot=ot(Te),V=at===""?"."+he(Te,0):at,T(ot)?(je="",V!=null&&(je=V.replace(q,"$&/")+"/"),xe(ot,ne,je,"",function(ct){return ct})):ot!=null&&(B(ot)&&(ot=N(ot,je+(!ot.key||Te&&Te.key===ot.key?"":(""+ot.key).replace(q,"$&/")+"/")+V)),ne.push(ot)),1;if(Te=0,at=at===""?".":at+":",T(V))for(var _e=0;_e<V.length;_e++){ue=V[_e];var $e=at+he(ue,_e);Te+=xe(ue,ne,je,$e,ot)}else if($e=g(V),typeof $e=="function")for(V=$e.call(V),_e=0;!(ue=V.next()).done;)ue=ue.value,$e=at+he(ue,_e++),Te+=xe(ue,ne,je,$e,ot);else if(ue==="object")throw ne=String(V),Error("Objects are not valid as a React child (found: "+(ne==="[object Object]"?"object with keys {"+Object.keys(V).join(", ")+"}":ne)+"). If you meant to render a collection of children, use an array instead.");return Te}function te(V,ne,je){if(V==null)return V;var at=[],ot=0;return xe(V,at,"","",function(ue){return ne.call(je,ue,ot++)}),at}function ve(V){if(V._status===-1){var ne=V._result;ne=ne(),ne.then(function(je){(V._status===0||V._status===-1)&&(V._status=1,V._result=je)},function(je){(V._status===0||V._status===-1)&&(V._status=2,V._result=je)}),V._status===-1&&(V._status=0,V._result=ne)}if(V._status===1)return V._result.default;throw V._result}var re={current:null},Q={transition:null},me={ReactCurrentDispatcher:re,ReactCurrentBatchConfig:Q,ReactCurrentOwner:L};function fe(){throw Error("act(...) is not supported in production builds of React.")}return Bt.Children={map:te,forEach:function(V,ne,je){te(V,function(){ne.apply(this,arguments)},je)},count:function(V){var ne=0;return te(V,function(){ne++}),ne},toArray:function(V){return te(V,function(ne){return ne})||[]},only:function(V){if(!B(V))throw Error("React.Children.only expected to receive a single React element child.");return V}},Bt.Component=x,Bt.Fragment=t,Bt.Profiler=a,Bt.PureComponent=P,Bt.StrictMode=r,Bt.Suspense=h,Bt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=me,Bt.act=fe,Bt.cloneElement=function(V,ne,je){if(V==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+V+".");var at=M({},V.props),ot=V.key,ue=V.ref,Te=V._owner;if(ne!=null){if(ne.ref!==void 0&&(ue=ne.ref,Te=L.current),ne.key!==void 0&&(ot=""+ne.key),V.type&&V.type.defaultProps)var _e=V.type.defaultProps;for($e in ne)U.call(ne,$e)&&!k.hasOwnProperty($e)&&(at[$e]=ne[$e]===void 0&&_e!==void 0?_e[$e]:ne[$e])}var $e=arguments.length-2;if($e===1)at.children=je;else if(1<$e){_e=Array($e);for(var ct=0;ct<$e;ct++)_e[ct]=arguments[ct+2];at.children=_e}return{$$typeof:s,type:V.type,key:ot,ref:ue,props:at,_owner:Te}},Bt.createContext=function(V){return V={$$typeof:c,_currentValue:V,_currentValue2:V,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},V.Provider={$$typeof:l,_context:V},V.Consumer=V},Bt.createElement=b,Bt.createFactory=function(V){var ne=b.bind(null,V);return ne.type=V,ne},Bt.createRef=function(){return{current:null}},Bt.forwardRef=function(V){return{$$typeof:d,render:V}},Bt.isValidElement=B,Bt.lazy=function(V){return{$$typeof:v,_payload:{_status:-1,_result:V},_init:ve}},Bt.memo=function(V,ne){return{$$typeof:p,type:V,compare:ne===void 0?null:ne}},Bt.startTransition=function(V){var ne=Q.transition;Q.transition={};try{V()}finally{Q.transition=ne}},Bt.unstable_act=fe,Bt.useCallback=function(V,ne){return re.current.useCallback(V,ne)},Bt.useContext=function(V){return re.current.useContext(V)},Bt.useDebugValue=function(){},Bt.useDeferredValue=function(V){return re.current.useDeferredValue(V)},Bt.useEffect=function(V,ne){return re.current.useEffect(V,ne)},Bt.useId=function(){return re.current.useId()},Bt.useImperativeHandle=function(V,ne,je){return re.current.useImperativeHandle(V,ne,je)},Bt.useInsertionEffect=function(V,ne){return re.current.useInsertionEffect(V,ne)},Bt.useLayoutEffect=function(V,ne){return re.current.useLayoutEffect(V,ne)},Bt.useMemo=function(V,ne){return re.current.useMemo(V,ne)},Bt.useReducer=function(V,ne,je){return re.current.useReducer(V,ne,je)},Bt.useRef=function(V){return re.current.useRef(V)},Bt.useState=function(V){return re.current.useState(V)},Bt.useSyncExternalStore=function(V,ne,je){return re.current.useSyncExternalStore(V,ne,je)},Bt.useTransition=function(){return re.current.useTransition()},Bt.version="18.3.1",Bt}var s0;function gh(){return s0||(s0=1,Ad.exports=t_()),Ad.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var a0;function n_(){if(a0)return Ao;a0=1;var s=gh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(d,h,p){var v,_={},g=null,y=null;p!==void 0&&(g=""+p),h.key!==void 0&&(g=""+h.key),h.ref!==void 0&&(y=h.ref);for(v in h)r.call(h,v)&&!l.hasOwnProperty(v)&&(_[v]=h[v]);if(d&&d.defaultProps)for(v in h=d.defaultProps,h)_[v]===void 0&&(_[v]=h[v]);return{$$typeof:e,type:d,key:g,ref:y,props:_,_owner:a.current}}return Ao.Fragment=t,Ao.jsx=c,Ao.jsxs=c,Ao}var o0;function i_(){return o0||(o0=1,Td.exports=n_()),Td.exports}var w=i_(),Jl={},Cd={exports:{}},mi={},Rd={exports:{}},Pd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l0;function r_(){return l0||(l0=1,(function(s){function e(Q,me){var fe=Q.length;Q.push(me);e:for(;0<fe;){var V=fe-1>>>1,ne=Q[V];if(0<a(ne,me))Q[V]=me,Q[fe]=ne,fe=V;else break e}}function t(Q){return Q.length===0?null:Q[0]}function r(Q){if(Q.length===0)return null;var me=Q[0],fe=Q.pop();if(fe!==me){Q[0]=fe;e:for(var V=0,ne=Q.length,je=ne>>>1;V<je;){var at=2*(V+1)-1,ot=Q[at],ue=at+1,Te=Q[ue];if(0>a(ot,fe))ue<ne&&0>a(Te,ot)?(Q[V]=Te,Q[ue]=fe,V=ue):(Q[V]=ot,Q[at]=fe,V=at);else if(ue<ne&&0>a(Te,fe))Q[V]=Te,Q[ue]=fe,V=ue;else break e}}return me}function a(Q,me){var fe=Q.sortIndex-me.sortIndex;return fe!==0?fe:Q.id-me.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,d=c.now();s.unstable_now=function(){return c.now()-d}}var h=[],p=[],v=1,_=null,g=3,y=!1,M=!1,R=!1,x=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(Q){for(var me=t(p);me!==null;){if(me.callback===null)r(p);else if(me.startTime<=Q)r(p),me.sortIndex=me.expirationTime,e(h,me);else break;me=t(p)}}function T(Q){if(R=!1,D(Q),!M)if(t(h)!==null)M=!0,ve(U);else{var me=t(p);me!==null&&re(T,me.startTime-Q)}}function U(Q,me){M=!1,R&&(R=!1,S(b),b=-1),y=!0;var fe=g;try{for(D(me),_=t(h);_!==null&&(!(_.expirationTime>me)||Q&&!H());){var V=_.callback;if(typeof V=="function"){_.callback=null,g=_.priorityLevel;var ne=V(_.expirationTime<=me);me=s.unstable_now(),typeof ne=="function"?_.callback=ne:_===t(h)&&r(h),D(me)}else r(h);_=t(h)}if(_!==null)var je=!0;else{var at=t(p);at!==null&&re(T,at.startTime-me),je=!1}return je}finally{_=null,g=fe,y=!1}}var L=!1,k=null,b=-1,N=5,B=-1;function H(){return!(s.unstable_now()-B<N)}function q(){if(k!==null){var Q=s.unstable_now();B=Q;var me=!0;try{me=k(!0,Q)}finally{me?he():(L=!1,k=null)}}else L=!1}var he;if(typeof P=="function")he=function(){P(q)};else if(typeof MessageChannel<"u"){var xe=new MessageChannel,te=xe.port2;xe.port1.onmessage=q,he=function(){te.postMessage(null)}}else he=function(){x(q,0)};function ve(Q){k=Q,L||(L=!0,he())}function re(Q,me){b=x(function(){Q(s.unstable_now())},me)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(Q){Q.callback=null},s.unstable_continueExecution=function(){M||y||(M=!0,ve(U))},s.unstable_forceFrameRate=function(Q){0>Q||125<Q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<Q?Math.floor(1e3/Q):5},s.unstable_getCurrentPriorityLevel=function(){return g},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(Q){switch(g){case 1:case 2:case 3:var me=3;break;default:me=g}var fe=g;g=me;try{return Q()}finally{g=fe}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(Q,me){switch(Q){case 1:case 2:case 3:case 4:case 5:break;default:Q=3}var fe=g;g=Q;try{return me()}finally{g=fe}},s.unstable_scheduleCallback=function(Q,me,fe){var V=s.unstable_now();switch(typeof fe=="object"&&fe!==null?(fe=fe.delay,fe=typeof fe=="number"&&0<fe?V+fe:V):fe=V,Q){case 1:var ne=-1;break;case 2:ne=250;break;case 5:ne=1073741823;break;case 4:ne=1e4;break;default:ne=5e3}return ne=fe+ne,Q={id:v++,callback:me,priorityLevel:Q,startTime:fe,expirationTime:ne,sortIndex:-1},fe>V?(Q.sortIndex=fe,e(p,Q),t(h)===null&&Q===t(p)&&(R?(S(b),b=-1):R=!0,re(T,fe-V))):(Q.sortIndex=ne,e(h,Q),M||y||(M=!0,ve(U))),Q},s.unstable_shouldYield=H,s.unstable_wrapCallback=function(Q){var me=g;return function(){var fe=g;g=me;try{return Q.apply(this,arguments)}finally{g=fe}}}})(Pd)),Pd}var c0;function s_(){return c0||(c0=1,Rd.exports=r_()),Rd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var u0;function a_(){if(u0)return mi;u0=1;var s=gh(),e=s_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},_={};function g(n){return h.call(_,n)?!0:h.call(v,n)?!1:p.test(n)?_[n]=!0:(v[n]=!0,!1)}function y(n,i,o,u){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,o,u){if(i===null||typeof i>"u"||y(n,i,o,u))return!0;if(u)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function R(n,i,o,u,f,m,C){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=f,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=C}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new R(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new R(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new R(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new R(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new R(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new R(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new R(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new R(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new R(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(S,P);x[i]=new R(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(S,P);x[i]=new R(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(S,P);x[i]=new R(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new R(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new R("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new R(n,1,!1,n.toLowerCase(),null,!0,!0)});function D(n,i,o,u){var f=x.hasOwnProperty(i)?x[i]:null;(f!==null?f.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,o,f,u)&&(o=null),u||f===null?g(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):f.mustUseProperty?n[f.propertyName]=o===null?f.type===3?!1:"":o:(i=f.attributeName,u=f.attributeNamespace,o===null?n.removeAttribute(i):(f=f.type,o=f===3||f===4&&o===!0?"":""+o,u?n.setAttributeNS(u,i,o):n.setAttribute(i,o))))}var T=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,U=Symbol.for("react.element"),L=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),b=Symbol.for("react.strict_mode"),N=Symbol.for("react.profiler"),B=Symbol.for("react.provider"),H=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),he=Symbol.for("react.suspense"),xe=Symbol.for("react.suspense_list"),te=Symbol.for("react.memo"),ve=Symbol.for("react.lazy"),re=Symbol.for("react.offscreen"),Q=Symbol.iterator;function me(n){return n===null||typeof n!="object"?null:(n=Q&&n[Q]||n["@@iterator"],typeof n=="function"?n:null)}var fe=Object.assign,V;function ne(n){if(V===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);V=i&&i[1]||""}return`
`+V+n}var je=!1;function at(n,i){if(!n||je)return"";je=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(pe){var u=pe}Reflect.construct(n,[],i)}else{try{i.call()}catch(pe){u=pe}n.call(i.prototype)}else{try{throw Error()}catch(pe){u=pe}n()}}catch(pe){if(pe&&u&&typeof pe.stack=="string"){for(var f=pe.stack.split(`
`),m=u.stack.split(`
`),C=f.length-1,z=m.length-1;1<=C&&0<=z&&f[C]!==m[z];)z--;for(;1<=C&&0<=z;C--,z--)if(f[C]!==m[z]){if(C!==1||z!==1)do if(C--,z--,0>z||f[C]!==m[z]){var Y=`
`+f[C].replace(" at new "," at ");return n.displayName&&Y.includes("<anonymous>")&&(Y=Y.replace("<anonymous>",n.displayName)),Y}while(1<=C&&0<=z);break}}}finally{je=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?ne(n):""}function ot(n){switch(n.tag){case 5:return ne(n.type);case 16:return ne("Lazy");case 13:return ne("Suspense");case 19:return ne("SuspenseList");case 0:case 2:case 15:return n=at(n.type,!1),n;case 11:return n=at(n.type.render,!1),n;case 1:return n=at(n.type,!0),n;default:return""}}function ue(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case k:return"Fragment";case L:return"Portal";case N:return"Profiler";case b:return"StrictMode";case he:return"Suspense";case xe:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case H:return(n.displayName||"Context")+".Consumer";case B:return(n._context.displayName||"Context")+".Provider";case q:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case te:return i=n.displayName||null,i!==null?i:ue(n.type)||"Memo";case ve:i=n._payload,n=n._init;try{return ue(n(i))}catch{}}return null}function Te(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ue(i);case 8:return i===b?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function _e(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function $e(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function ct(n){var i=$e(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var f=o.get,m=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(C){u=""+C,m.call(this,C)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return u},setValue:function(C){u=""+C},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function it(n){n._valueTracker||(n._valueTracker=ct(n))}function Gt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),u="";return n&&(u=$e(n)?n.checked?"true":"false":n.value),n=u,n!==o?(i.setValue(n),!0):!1}function vt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Dt(n,i){var o=i.checked;return fe({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function Rt(n,i){var o=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;o=_e(i.value!=null?i.value:o),n._wrapperState={initialChecked:u,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function St(n,i){i=i.checked,i!=null&&D(n,"checked",i,!1)}function tn(n,i){St(n,i);var o=_e(i.value),u=i.type;if(o!=null)u==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Jt(n,i.type,o):i.hasOwnProperty("defaultValue")&&Jt(n,i.type,_e(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Kt(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function Jt(n,i,o){(i!=="number"||vt(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var qt=Array.isArray;function It(n,i,o,u){if(n=n.options,i){i={};for(var f=0;f<o.length;f++)i["$"+o[f]]=!0;for(o=0;o<n.length;o++)f=i.hasOwnProperty("$"+n[o].value),n[o].selected!==f&&(n[o].selected=f),f&&u&&(n[o].defaultSelected=!0)}else{for(o=""+_e(o),i=null,f=0;f<n.length;f++){if(n[f].value===o){n[f].selected=!0,u&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function Ot(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return fe({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Z(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(qt(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:_e(o)}}function nn(n,i){var o=_e(i.value),u=_e(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),u!=null&&(n.defaultValue=""+u)}function Pt(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function F(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function E(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?F(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var ee,oe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,u,f){MSApp.execUnsafeLocalFunction(function(){return n(i,o,u,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(ee=ee||document.createElement("div"),ee.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=ee.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function ge(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var Pe={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ie=["Webkit","ms","Moz","O"];Object.keys(Pe).forEach(function(n){Ie.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Pe[i]=Pe[n]})});function ye(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Pe.hasOwnProperty(n)&&Pe[n]?(""+i).trim():i+"px"}function Me(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var u=o.indexOf("--")===0,f=ye(o,i[o],u);o==="float"&&(o="cssFloat"),u?n.setProperty(o,f):n[o]=f}}var Oe=fe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Je(n,i){if(i){if(Oe[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Be(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var se=null;function Ve(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ye=null,gt=null,$=null;function ke(n){if(n=fo(n)){if(typeof Ye!="function")throw Error(t(280));var i=n.stateNode;i&&(i=hl(i),Ye(n.stateNode,n.type,i))}}function Se(n){gt?$?$.push(n):$=[n]:gt=n}function ze(){if(gt){var n=gt,i=$;if($=gt=null,ke(n),i)for(n=0;n<i.length;n++)ke(i[n])}}function He(n,i){return n(i)}function we(){}var Ge=!1;function rt(n,i,o){if(Ge)return n(i,o);Ge=!0;try{return He(n,i,o)}finally{Ge=!1,(gt!==null||$!==null)&&(we(),ze())}}function Tt(n,i){var o=n.stateNode;if(o===null)return null;var u=hl(o);if(u===null)return null;o=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var Ut=!1;if(d)try{var an={};Object.defineProperty(an,"passive",{get:function(){Ut=!0}}),window.addEventListener("test",an,an),window.removeEventListener("test",an,an)}catch{Ut=!1}function On(n,i,o,u,f,m,C,z,Y){var pe=Array.prototype.slice.call(arguments,3);try{i.apply(o,pe)}catch(Ce){this.onError(Ce)}}var Pn=!1,Vi=null,Pi=!1,ii=null,Yr={onError:function(n){Pn=!0,Vi=n}};function rr(n,i,o,u,f,m,C,z,Y){Pn=!1,Vi=null,On.apply(Yr,arguments)}function Hi(n,i,o,u,f,m,C,z,Y){if(rr.apply(this,arguments),Pn){if(Pn){var pe=Vi;Pn=!1,Vi=null}else throw Error(t(198));Pi||(Pi=!0,ii=pe)}}function Sn(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function Gi(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function sr(n){if(Sn(n)!==n)throw Error(t(188))}function I(n){var i=n.alternate;if(!i){if(i=Sn(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,u=i;;){var f=o.return;if(f===null)break;var m=f.alternate;if(m===null){if(u=f.return,u!==null){o=u;continue}break}if(f.child===m.child){for(m=f.child;m;){if(m===o)return sr(f),n;if(m===u)return sr(f),i;m=m.sibling}throw Error(t(188))}if(o.return!==u.return)o=f,u=m;else{for(var C=!1,z=f.child;z;){if(z===o){C=!0,o=f,u=m;break}if(z===u){C=!0,u=f,o=m;break}z=z.sibling}if(!C){for(z=m.child;z;){if(z===o){C=!0,o=m,u=f;break}if(z===u){C=!0,u=m,o=f;break}z=z.sibling}if(!C)throw Error(t(189))}}if(o.alternate!==u)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function X(n){return n=I(n),n!==null?le(n):null}function le(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=le(n);if(i!==null)return i;n=n.sibling}return null}var We=e.unstable_scheduleCallback,pt=e.unstable_cancelCallback,ut=e.unstable_shouldYield,ie=e.unstable_requestPaint,de=e.unstable_now,Re=e.unstable_getCurrentPriorityLevel,Le=e.unstable_ImmediatePriority,A=e.unstable_UserBlockingPriority,O=e.unstable_NormalPriority,W=e.unstable_LowPriority,j=e.unstable_IdlePriority,K=null,Ee=null;function De(n){if(Ee&&typeof Ee.onCommitFiberRoot=="function")try{Ee.onCommitFiberRoot(K,n,void 0,(n.current.flags&128)===128)}catch{}}var be=Math.clz32?Math.clz32:xt,qe=Math.log,lt=Math.LN2;function xt(n){return n>>>=0,n===0?32:31-(qe(n)/lt|0)|0}var Ze=64,et=4194304;function wt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Vt(n,i){var o=n.pendingLanes;if(o===0)return 0;var u=0,f=n.suspendedLanes,m=n.pingedLanes,C=o&268435455;if(C!==0){var z=C&~f;z!==0?u=wt(z):(m&=C,m!==0&&(u=wt(m)))}else C=o&~f,C!==0?u=wt(C):m!==0&&(u=wt(m));if(u===0)return 0;if(i!==0&&i!==u&&(i&f)===0&&(f=u&-u,m=i&-i,f>=m||f===16&&(m&4194240)!==0))return i;if((u&4)!==0&&(u|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)o=31-be(i),f=1<<o,u|=n[o],i&=~f;return u}function on(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wt(n,i){for(var o=n.suspendedLanes,u=n.pingedLanes,f=n.expirationTimes,m=n.pendingLanes;0<m;){var C=31-be(m),z=1<<C,Y=f[C];Y===-1?((z&o)===0||(z&u)!==0)&&(f[C]=on(z,i)):Y<=i&&(n.expiredLanes|=z),m&=~z}}function Mn(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function nt(){var n=Ze;return Ze<<=1,(Ze&4194240)===0&&(Ze=64),n}function mn(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function Nt(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-be(i),n[i]=o}function kn(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<o;){var f=31-be(o),m=1<<f;i[f]=0,u[f]=-1,n[f]=-1,o&=~m}}function ri(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var u=31-be(o),f=1<<u;f&i|n[u]&i&&(n[u]|=i),o&=~f}}var Ft=0;function Ni(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Xt,rn,vi,At,$n,_i=!1,Wi=[],ar=null,or=null,lr=null,Cs=new Map,$r=new Map,yi=[],qa="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Za(n,i){switch(n){case"focusin":case"focusout":ar=null;break;case"dragenter":case"dragleave":or=null;break;case"mouseover":case"mouseout":lr=null;break;case"pointerover":case"pointerout":Cs.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":$r.delete(i.pointerId)}}function br(n,i,o,u,f,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:o,eventSystemFlags:u,nativeEvent:m,targetContainers:[f]},i!==null&&(i=fo(i),i!==null&&rn(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function Ka(n,i,o,u,f){switch(i){case"focusin":return ar=br(ar,n,i,o,u,f),!0;case"dragenter":return or=br(or,n,i,o,u,f),!0;case"mouseover":return lr=br(lr,n,i,o,u,f),!0;case"pointerover":var m=f.pointerId;return Cs.set(m,br(Cs.get(m)||null,n,i,o,u,f)),!0;case"gotpointercapture":return m=f.pointerId,$r.set(m,br($r.get(m)||null,n,i,o,u,f)),!0}return!1}function Ja(n){var i=Ps(n.target);if(i!==null){var o=Sn(i);if(o!==null){if(i=o.tag,i===13){if(i=Gi(o),i!==null){n.blockedOn=i,$n(n.priority,function(){vi(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Rs(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=Qc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var u=new o.constructor(o.type,o);se=u,o.target.dispatchEvent(u),se=null}else return i=fo(o),i!==null&&rn(i),n.blockedOn=o,!1;i.shift()}return!0}function Qa(n,i,o){Rs(n)&&o.delete(i)}function Ke(){_i=!1,ar!==null&&Rs(ar)&&(ar=null),or!==null&&Rs(or)&&(or=null),lr!==null&&Rs(lr)&&(lr=null),Cs.forEach(Qa),$r.forEach(Qa)}function Lt(n,i){n.blockedOn===i&&(n.blockedOn=null,_i||(_i=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Ke)))}function gn(n){function i(f){return Lt(f,n)}if(0<Wi.length){Lt(Wi[0],n);for(var o=1;o<Wi.length;o++){var u=Wi[o];u.blockedOn===n&&(u.blockedOn=null)}}for(ar!==null&&Lt(ar,n),or!==null&&Lt(or,n),lr!==null&&Lt(lr,n),Cs.forEach(i),$r.forEach(i),o=0;o<yi.length;o++)u=yi[o],u.blockedOn===n&&(u.blockedOn=null);for(;0<yi.length&&(o=yi[0],o.blockedOn===null);)Ja(o),o.blockedOn===null&&yi.shift()}var wn=T.ReactCurrentBatchConfig,cr=!0;function Tx(n,i,o,u){var f=Ft,m=wn.transition;wn.transition=null;try{Ft=1,Jc(n,i,o,u)}finally{Ft=f,wn.transition=m}}function Ax(n,i,o,u){var f=Ft,m=wn.transition;wn.transition=null;try{Ft=4,Jc(n,i,o,u)}finally{Ft=f,wn.transition=m}}function Jc(n,i,o,u){if(cr){var f=Qc(n,i,o,u);if(f===null)gu(n,i,u,tl,o),Za(n,u);else if(Ka(f,n,i,o,u))u.stopPropagation();else if(Za(n,u),i&4&&-1<qa.indexOf(n)){for(;f!==null;){var m=fo(f);if(m!==null&&Xt(m),m=Qc(n,i,o,u),m===null&&gu(n,i,u,tl,o),m===f)break;f=m}f!==null&&u.stopPropagation()}else gu(n,i,u,null,o)}}var tl=null;function Qc(n,i,o,u){if(tl=null,n=Ve(u),n=Ps(n),n!==null)if(i=Sn(n),i===null)n=null;else if(o=i.tag,o===13){if(n=Gi(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return tl=n,null}function Wh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Re()){case Le:return 1;case A:return 4;case O:case W:return 16;case j:return 536870912;default:return 16}default:return 16}}var qr=null,eu=null,nl=null;function Xh(){if(nl)return nl;var n,i=eu,o=i.length,u,f="value"in qr?qr.value:qr.textContent,m=f.length;for(n=0;n<o&&i[n]===f[n];n++);var C=o-n;for(u=1;u<=C&&i[o-u]===f[m-u];u++);return nl=f.slice(n,1<u?1-u:void 0)}function il(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function rl(){return!0}function jh(){return!1}function Si(n){function i(o,u,f,m,C){this._reactName=o,this._targetInst=f,this.type=u,this.nativeEvent=m,this.target=C,this.currentTarget=null;for(var z in n)n.hasOwnProperty(z)&&(o=n[z],this[z]=o?o(m):m[z]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?rl:jh,this.isPropagationStopped=jh,this}return fe(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=rl)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=rl)},persist:function(){},isPersistent:rl}),i}var na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},tu=Si(na),eo=fe({},na,{view:0,detail:0}),Cx=Si(eo),nu,iu,to,sl=fe({},eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:su,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==to&&(to&&n.type==="mousemove"?(nu=n.screenX-to.screenX,iu=n.screenY-to.screenY):iu=nu=0,to=n),nu)},movementY:function(n){return"movementY"in n?n.movementY:iu}}),Yh=Si(sl),Rx=fe({},sl,{dataTransfer:0}),Px=Si(Rx),Nx=fe({},eo,{relatedTarget:0}),ru=Si(Nx),Lx=fe({},na,{animationName:0,elapsedTime:0,pseudoElement:0}),Dx=Si(Lx),Ix=fe({},na,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Ux=Si(Ix),Fx=fe({},na,{data:0}),$h=Si(Fx),Ox={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},zx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bx(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=zx[n])?!!i[n]:!1}function su(){return Bx}var Vx=fe({},eo,{key:function(n){if(n.key){var i=Ox[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=il(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?kx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:su,charCode:function(n){return n.type==="keypress"?il(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?il(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Hx=Si(Vx),Gx=fe({},sl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qh=Si(Gx),Wx=fe({},eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:su}),Xx=Si(Wx),jx=fe({},na,{propertyName:0,elapsedTime:0,pseudoElement:0}),Yx=Si(jx),$x=fe({},sl,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),qx=Si($x),Zx=[9,13,27,32],au=d&&"CompositionEvent"in window,no=null;d&&"documentMode"in document&&(no=document.documentMode);var Kx=d&&"TextEvent"in window&&!no,Zh=d&&(!au||no&&8<no&&11>=no),Kh=" ",Jh=!1;function Qh(n,i){switch(n){case"keyup":return Zx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ep(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ia=!1;function Jx(n,i){switch(n){case"compositionend":return ep(i);case"keypress":return i.which!==32?null:(Jh=!0,Kh);case"textInput":return n=i.data,n===Kh&&Jh?null:n;default:return null}}function Qx(n,i){if(ia)return n==="compositionend"||!au&&Qh(n,i)?(n=Xh(),nl=eu=qr=null,ia=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Zh&&i.locale!=="ko"?null:i.data;default:return null}}var ev={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function tp(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!ev[n.type]:i==="textarea"}function np(n,i,o,u){Se(u),i=ul(i,"onChange"),0<i.length&&(o=new tu("onChange","change",null,o,u),n.push({event:o,listeners:i}))}var io=null,ro=null;function tv(n){yp(n,0)}function al(n){var i=la(n);if(Gt(i))return n}function nv(n,i){if(n==="change")return i}var ip=!1;if(d){var ou;if(d){var lu="oninput"in document;if(!lu){var rp=document.createElement("div");rp.setAttribute("oninput","return;"),lu=typeof rp.oninput=="function"}ou=lu}else ou=!1;ip=ou&&(!document.documentMode||9<document.documentMode)}function sp(){io&&(io.detachEvent("onpropertychange",ap),ro=io=null)}function ap(n){if(n.propertyName==="value"&&al(ro)){var i=[];np(i,ro,n,Ve(n)),rt(tv,i)}}function iv(n,i,o){n==="focusin"?(sp(),io=i,ro=o,io.attachEvent("onpropertychange",ap)):n==="focusout"&&sp()}function rv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return al(ro)}function sv(n,i){if(n==="click")return al(i)}function av(n,i){if(n==="input"||n==="change")return al(i)}function ov(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var Xi=typeof Object.is=="function"?Object.is:ov;function so(n,i){if(Xi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),u=Object.keys(i);if(o.length!==u.length)return!1;for(u=0;u<o.length;u++){var f=o[u];if(!h.call(i,f)||!Xi(n[f],i[f]))return!1}return!0}function op(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function lp(n,i){var o=op(n);n=0;for(var u;o;){if(o.nodeType===3){if(u=n+o.textContent.length,n<=i&&u>=i)return{node:o,offset:i-n};n=u}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=op(o)}}function cp(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?cp(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function up(){for(var n=window,i=vt();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=vt(n.document)}return i}function cu(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function lv(n){var i=up(),o=n.focusedElem,u=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&cp(o.ownerDocument.documentElement,o)){if(u!==null&&cu(o)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=o.textContent.length,m=Math.min(u.start,f);u=u.end===void 0?m:Math.min(u.end,f),!n.extend&&m>u&&(f=u,u=m,m=f),f=lp(o,m);var C=lp(o,u);f&&C&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==C.node||n.focusOffset!==C.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),m>u?(n.addRange(i),n.extend(C.node,C.offset)):(i.setEnd(C.node,C.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var cv=d&&"documentMode"in document&&11>=document.documentMode,ra=null,uu=null,ao=null,du=!1;function dp(n,i,o){var u=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;du||ra==null||ra!==vt(u)||(u=ra,"selectionStart"in u&&cu(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),ao&&so(ao,u)||(ao=u,u=ul(uu,"onSelect"),0<u.length&&(i=new tu("onSelect","select",null,i,o),n.push({event:i,listeners:u}),i.target=ra)))}function ol(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var sa={animationend:ol("Animation","AnimationEnd"),animationiteration:ol("Animation","AnimationIteration"),animationstart:ol("Animation","AnimationStart"),transitionend:ol("Transition","TransitionEnd")},fu={},fp={};d&&(fp=document.createElement("div").style,"AnimationEvent"in window||(delete sa.animationend.animation,delete sa.animationiteration.animation,delete sa.animationstart.animation),"TransitionEvent"in window||delete sa.transitionend.transition);function ll(n){if(fu[n])return fu[n];if(!sa[n])return n;var i=sa[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in fp)return fu[n]=i[o];return n}var hp=ll("animationend"),pp=ll("animationiteration"),mp=ll("animationstart"),gp=ll("transitionend"),xp=new Map,vp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Zr(n,i){xp.set(n,i),l(i,[n])}for(var hu=0;hu<vp.length;hu++){var pu=vp[hu],uv=pu.toLowerCase(),dv=pu[0].toUpperCase()+pu.slice(1);Zr(uv,"on"+dv)}Zr(hp,"onAnimationEnd"),Zr(pp,"onAnimationIteration"),Zr(mp,"onAnimationStart"),Zr("dblclick","onDoubleClick"),Zr("focusin","onFocus"),Zr("focusout","onBlur"),Zr(gp,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),fv=new Set("cancel close invalid load scroll toggle".split(" ").concat(oo));function _p(n,i,o){var u=n.type||"unknown-event";n.currentTarget=o,Hi(u,i,void 0,n),n.currentTarget=null}function yp(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var u=n[o],f=u.event;u=u.listeners;e:{var m=void 0;if(i)for(var C=u.length-1;0<=C;C--){var z=u[C],Y=z.instance,pe=z.currentTarget;if(z=z.listener,Y!==m&&f.isPropagationStopped())break e;_p(f,z,pe),m=Y}else for(C=0;C<u.length;C++){if(z=u[C],Y=z.instance,pe=z.currentTarget,z=z.listener,Y!==m&&f.isPropagationStopped())break e;_p(f,z,pe),m=Y}}}if(Pi)throw n=ii,Pi=!1,ii=null,n}function dn(n,i){var o=i[Mu];o===void 0&&(o=i[Mu]=new Set);var u=n+"__bubble";o.has(u)||(Sp(i,n,2,!1),o.add(u))}function mu(n,i,o){var u=0;i&&(u|=4),Sp(o,n,u,i)}var cl="_reactListening"+Math.random().toString(36).slice(2);function lo(n){if(!n[cl]){n[cl]=!0,r.forEach(function(o){o!=="selectionchange"&&(fv.has(o)||mu(o,!1,n),mu(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[cl]||(i[cl]=!0,mu("selectionchange",!1,i))}}function Sp(n,i,o,u){switch(Wh(i)){case 1:var f=Tx;break;case 4:f=Ax;break;default:f=Jc}o=f.bind(null,i,o,n),f=void 0,!Ut||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),u?f!==void 0?n.addEventListener(i,o,{capture:!0,passive:f}):n.addEventListener(i,o,!0):f!==void 0?n.addEventListener(i,o,{passive:f}):n.addEventListener(i,o,!1)}function gu(n,i,o,u,f){var m=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var C=u.tag;if(C===3||C===4){var z=u.stateNode.containerInfo;if(z===f||z.nodeType===8&&z.parentNode===f)break;if(C===4)for(C=u.return;C!==null;){var Y=C.tag;if((Y===3||Y===4)&&(Y=C.stateNode.containerInfo,Y===f||Y.nodeType===8&&Y.parentNode===f))return;C=C.return}for(;z!==null;){if(C=Ps(z),C===null)return;if(Y=C.tag,Y===5||Y===6){u=m=C;continue e}z=z.parentNode}}u=u.return}rt(function(){var pe=m,Ce=Ve(o),Ne=[];e:{var Ae=xp.get(n);if(Ae!==void 0){var st=tu,ft=n;switch(n){case"keypress":if(il(o)===0)break e;case"keydown":case"keyup":st=Hx;break;case"focusin":ft="focus",st=ru;break;case"focusout":ft="blur",st=ru;break;case"beforeblur":case"afterblur":st=ru;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":st=Yh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":st=Px;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":st=Xx;break;case hp:case pp:case mp:st=Dx;break;case gp:st=Yx;break;case"scroll":st=Cx;break;case"wheel":st=qx;break;case"copy":case"cut":case"paste":st=Ux;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":st=qh}var ht=(i&4)!==0,Tn=!ht&&n==="scroll",ae=ht?Ae!==null?Ae+"Capture":null:Ae;ht=[];for(var J=pe,ce;J!==null;){ce=J;var Fe=ce.stateNode;if(ce.tag===5&&Fe!==null&&(ce=Fe,ae!==null&&(Fe=Tt(J,ae),Fe!=null&&ht.push(co(J,Fe,ce)))),Tn)break;J=J.return}0<ht.length&&(Ae=new st(Ae,ft,null,o,Ce),Ne.push({event:Ae,listeners:ht}))}}if((i&7)===0){e:{if(Ae=n==="mouseover"||n==="pointerover",st=n==="mouseout"||n==="pointerout",Ae&&o!==se&&(ft=o.relatedTarget||o.fromElement)&&(Ps(ft)||ft[Tr]))break e;if((st||Ae)&&(Ae=Ce.window===Ce?Ce:(Ae=Ce.ownerDocument)?Ae.defaultView||Ae.parentWindow:window,st?(ft=o.relatedTarget||o.toElement,st=pe,ft=ft?Ps(ft):null,ft!==null&&(Tn=Sn(ft),ft!==Tn||ft.tag!==5&&ft.tag!==6)&&(ft=null)):(st=null,ft=pe),st!==ft)){if(ht=Yh,Fe="onMouseLeave",ae="onMouseEnter",J="mouse",(n==="pointerout"||n==="pointerover")&&(ht=qh,Fe="onPointerLeave",ae="onPointerEnter",J="pointer"),Tn=st==null?Ae:la(st),ce=ft==null?Ae:la(ft),Ae=new ht(Fe,J+"leave",st,o,Ce),Ae.target=Tn,Ae.relatedTarget=ce,Fe=null,Ps(Ce)===pe&&(ht=new ht(ae,J+"enter",ft,o,Ce),ht.target=ce,ht.relatedTarget=Tn,Fe=ht),Tn=Fe,st&&ft)t:{for(ht=st,ae=ft,J=0,ce=ht;ce;ce=aa(ce))J++;for(ce=0,Fe=ae;Fe;Fe=aa(Fe))ce++;for(;0<J-ce;)ht=aa(ht),J--;for(;0<ce-J;)ae=aa(ae),ce--;for(;J--;){if(ht===ae||ae!==null&&ht===ae.alternate)break t;ht=aa(ht),ae=aa(ae)}ht=null}else ht=null;st!==null&&Mp(Ne,Ae,st,ht,!1),ft!==null&&Tn!==null&&Mp(Ne,Tn,ft,ht,!0)}}e:{if(Ae=pe?la(pe):window,st=Ae.nodeName&&Ae.nodeName.toLowerCase(),st==="select"||st==="input"&&Ae.type==="file")var mt=nv;else if(tp(Ae))if(ip)mt=av;else{mt=rv;var _t=iv}else(st=Ae.nodeName)&&st.toLowerCase()==="input"&&(Ae.type==="checkbox"||Ae.type==="radio")&&(mt=sv);if(mt&&(mt=mt(n,pe))){np(Ne,mt,o,Ce);break e}_t&&_t(n,Ae,pe),n==="focusout"&&(_t=Ae._wrapperState)&&_t.controlled&&Ae.type==="number"&&Jt(Ae,"number",Ae.value)}switch(_t=pe?la(pe):window,n){case"focusin":(tp(_t)||_t.contentEditable==="true")&&(ra=_t,uu=pe,ao=null);break;case"focusout":ao=uu=ra=null;break;case"mousedown":du=!0;break;case"contextmenu":case"mouseup":case"dragend":du=!1,dp(Ne,o,Ce);break;case"selectionchange":if(cv)break;case"keydown":case"keyup":dp(Ne,o,Ce)}var yt;if(au)e:{switch(n){case"compositionstart":var Et="onCompositionStart";break e;case"compositionend":Et="onCompositionEnd";break e;case"compositionupdate":Et="onCompositionUpdate";break e}Et=void 0}else ia?Qh(n,o)&&(Et="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(Et="onCompositionStart");Et&&(Zh&&o.locale!=="ko"&&(ia||Et!=="onCompositionStart"?Et==="onCompositionEnd"&&ia&&(yt=Xh()):(qr=Ce,eu="value"in qr?qr.value:qr.textContent,ia=!0)),_t=ul(pe,Et),0<_t.length&&(Et=new $h(Et,n,null,o,Ce),Ne.push({event:Et,listeners:_t}),yt?Et.data=yt:(yt=ep(o),yt!==null&&(Et.data=yt)))),(yt=Kx?Jx(n,o):Qx(n,o))&&(pe=ul(pe,"onBeforeInput"),0<pe.length&&(Ce=new $h("onBeforeInput","beforeinput",null,o,Ce),Ne.push({event:Ce,listeners:pe}),Ce.data=yt))}yp(Ne,i)})}function co(n,i,o){return{instance:n,listener:i,currentTarget:o}}function ul(n,i){for(var o=i+"Capture",u=[];n!==null;){var f=n,m=f.stateNode;f.tag===5&&m!==null&&(f=m,m=Tt(n,o),m!=null&&u.unshift(co(n,m,f)),m=Tt(n,i),m!=null&&u.push(co(n,m,f))),n=n.return}return u}function aa(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Mp(n,i,o,u,f){for(var m=i._reactName,C=[];o!==null&&o!==u;){var z=o,Y=z.alternate,pe=z.stateNode;if(Y!==null&&Y===u)break;z.tag===5&&pe!==null&&(z=pe,f?(Y=Tt(o,m),Y!=null&&C.unshift(co(o,Y,z))):f||(Y=Tt(o,m),Y!=null&&C.push(co(o,Y,z)))),o=o.return}C.length!==0&&n.push({event:i,listeners:C})}var hv=/\r\n?/g,pv=/\u0000|\uFFFD/g;function wp(n){return(typeof n=="string"?n:""+n).replace(hv,`
`).replace(pv,"")}function dl(n,i,o){if(i=wp(i),wp(n)!==i&&o)throw Error(t(425))}function fl(){}var xu=null,vu=null;function _u(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var yu=typeof setTimeout=="function"?setTimeout:void 0,mv=typeof clearTimeout=="function"?clearTimeout:void 0,Ep=typeof Promise=="function"?Promise:void 0,gv=typeof queueMicrotask=="function"?queueMicrotask:typeof Ep<"u"?function(n){return Ep.resolve(null).then(n).catch(xv)}:yu;function xv(n){setTimeout(function(){throw n})}function Su(n,i){var o=i,u=0;do{var f=o.nextSibling;if(n.removeChild(o),f&&f.nodeType===8)if(o=f.data,o==="/$"){if(u===0){n.removeChild(f),gn(i);return}u--}else o!=="$"&&o!=="$?"&&o!=="$!"||u++;o=f}while(o);gn(i)}function Kr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function bp(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var oa=Math.random().toString(36).slice(2),ur="__reactFiber$"+oa,uo="__reactProps$"+oa,Tr="__reactContainer$"+oa,Mu="__reactEvents$"+oa,vv="__reactListeners$"+oa,_v="__reactHandles$"+oa;function Ps(n){var i=n[ur];if(i)return i;for(var o=n.parentNode;o;){if(i=o[Tr]||o[ur]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=bp(n);n!==null;){if(o=n[ur])return o;n=bp(n)}return i}n=o,o=n.parentNode}return null}function fo(n){return n=n[ur]||n[Tr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function la(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function hl(n){return n[uo]||null}var wu=[],ca=-1;function Jr(n){return{current:n}}function fn(n){0>ca||(n.current=wu[ca],wu[ca]=null,ca--)}function cn(n,i){ca++,wu[ca]=n.current,n.current=i}var Qr={},qn=Jr(Qr),ui=Jr(!1),Ns=Qr;function ua(n,i){var o=n.type.contextTypes;if(!o)return Qr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var f={},m;for(m in o)f[m]=i[m];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function di(n){return n=n.childContextTypes,n!=null}function pl(){fn(ui),fn(qn)}function Tp(n,i,o){if(qn.current!==Qr)throw Error(t(168));cn(qn,i),cn(ui,o)}function Ap(n,i,o){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return o;u=u.getChildContext();for(var f in u)if(!(f in i))throw Error(t(108,Te(n)||"Unknown",f));return fe({},o,u)}function ml(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Qr,Ns=qn.current,cn(qn,n),cn(ui,ui.current),!0}function Cp(n,i,o){var u=n.stateNode;if(!u)throw Error(t(169));o?(n=Ap(n,i,Ns),u.__reactInternalMemoizedMergedChildContext=n,fn(ui),fn(qn),cn(qn,n)):fn(ui),cn(ui,o)}var Ar=null,gl=!1,Eu=!1;function Rp(n){Ar===null?Ar=[n]:Ar.push(n)}function yv(n){gl=!0,Rp(n)}function es(){if(!Eu&&Ar!==null){Eu=!0;var n=0,i=Ft;try{var o=Ar;for(Ft=1;n<o.length;n++){var u=o[n];do u=u(!0);while(u!==null)}Ar=null,gl=!1}catch(f){throw Ar!==null&&(Ar=Ar.slice(n+1)),We(Le,es),f}finally{Ft=i,Eu=!1}}return null}var da=[],fa=0,xl=null,vl=0,Li=[],Di=0,Ls=null,Cr=1,Rr="";function Ds(n,i){da[fa++]=vl,da[fa++]=xl,xl=n,vl=i}function Pp(n,i,o){Li[Di++]=Cr,Li[Di++]=Rr,Li[Di++]=Ls,Ls=n;var u=Cr;n=Rr;var f=32-be(u)-1;u&=~(1<<f),o+=1;var m=32-be(i)+f;if(30<m){var C=f-f%5;m=(u&(1<<C)-1).toString(32),u>>=C,f-=C,Cr=1<<32-be(i)+f|o<<f|u,Rr=m+n}else Cr=1<<m|o<<f|u,Rr=n}function bu(n){n.return!==null&&(Ds(n,1),Pp(n,1,0))}function Tu(n){for(;n===xl;)xl=da[--fa],da[fa]=null,vl=da[--fa],da[fa]=null;for(;n===Ls;)Ls=Li[--Di],Li[Di]=null,Rr=Li[--Di],Li[Di]=null,Cr=Li[--Di],Li[Di]=null}var Mi=null,wi=null,hn=!1,ji=null;function Np(n,i){var o=Oi(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function Lp(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Mi=n,wi=Kr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Mi=n,wi=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Ls!==null?{id:Cr,overflow:Rr}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=Oi(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,Mi=n,wi=null,!0):!1;default:return!1}}function Au(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Cu(n){if(hn){var i=wi;if(i){var o=i;if(!Lp(n,i)){if(Au(n))throw Error(t(418));i=Kr(o.nextSibling);var u=Mi;i&&Lp(n,i)?Np(u,o):(n.flags=n.flags&-4097|2,hn=!1,Mi=n)}}else{if(Au(n))throw Error(t(418));n.flags=n.flags&-4097|2,hn=!1,Mi=n}}}function Dp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Mi=n}function _l(n){if(n!==Mi)return!1;if(!hn)return Dp(n),hn=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!_u(n.type,n.memoizedProps)),i&&(i=wi)){if(Au(n))throw Ip(),Error(t(418));for(;i;)Np(n,i),i=Kr(i.nextSibling)}if(Dp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){wi=Kr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}wi=null}}else wi=Mi?Kr(n.stateNode.nextSibling):null;return!0}function Ip(){for(var n=wi;n;)n=Kr(n.nextSibling)}function ha(){wi=Mi=null,hn=!1}function Ru(n){ji===null?ji=[n]:ji.push(n)}var Sv=T.ReactCurrentBatchConfig;function ho(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var u=o.stateNode}if(!u)throw Error(t(147,n));var f=u,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(C){var z=f.refs;C===null?delete z[m]:z[m]=C},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function yl(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Up(n){var i=n._init;return i(n._payload)}function Fp(n){function i(ae,J){if(n){var ce=ae.deletions;ce===null?(ae.deletions=[J],ae.flags|=16):ce.push(J)}}function o(ae,J){if(!n)return null;for(;J!==null;)i(ae,J),J=J.sibling;return null}function u(ae,J){for(ae=new Map;J!==null;)J.key!==null?ae.set(J.key,J):ae.set(J.index,J),J=J.sibling;return ae}function f(ae,J){return ae=ls(ae,J),ae.index=0,ae.sibling=null,ae}function m(ae,J,ce){return ae.index=ce,n?(ce=ae.alternate,ce!==null?(ce=ce.index,ce<J?(ae.flags|=2,J):ce):(ae.flags|=2,J)):(ae.flags|=1048576,J)}function C(ae){return n&&ae.alternate===null&&(ae.flags|=2),ae}function z(ae,J,ce,Fe){return J===null||J.tag!==6?(J=yd(ce,ae.mode,Fe),J.return=ae,J):(J=f(J,ce),J.return=ae,J)}function Y(ae,J,ce,Fe){var mt=ce.type;return mt===k?Ce(ae,J,ce.props.children,Fe,ce.key):J!==null&&(J.elementType===mt||typeof mt=="object"&&mt!==null&&mt.$$typeof===ve&&Up(mt)===J.type)?(Fe=f(J,ce.props),Fe.ref=ho(ae,J,ce),Fe.return=ae,Fe):(Fe=Wl(ce.type,ce.key,ce.props,null,ae.mode,Fe),Fe.ref=ho(ae,J,ce),Fe.return=ae,Fe)}function pe(ae,J,ce,Fe){return J===null||J.tag!==4||J.stateNode.containerInfo!==ce.containerInfo||J.stateNode.implementation!==ce.implementation?(J=Sd(ce,ae.mode,Fe),J.return=ae,J):(J=f(J,ce.children||[]),J.return=ae,J)}function Ce(ae,J,ce,Fe,mt){return J===null||J.tag!==7?(J=Vs(ce,ae.mode,Fe,mt),J.return=ae,J):(J=f(J,ce),J.return=ae,J)}function Ne(ae,J,ce){if(typeof J=="string"&&J!==""||typeof J=="number")return J=yd(""+J,ae.mode,ce),J.return=ae,J;if(typeof J=="object"&&J!==null){switch(J.$$typeof){case U:return ce=Wl(J.type,J.key,J.props,null,ae.mode,ce),ce.ref=ho(ae,null,J),ce.return=ae,ce;case L:return J=Sd(J,ae.mode,ce),J.return=ae,J;case ve:var Fe=J._init;return Ne(ae,Fe(J._payload),ce)}if(qt(J)||me(J))return J=Vs(J,ae.mode,ce,null),J.return=ae,J;yl(ae,J)}return null}function Ae(ae,J,ce,Fe){var mt=J!==null?J.key:null;if(typeof ce=="string"&&ce!==""||typeof ce=="number")return mt!==null?null:z(ae,J,""+ce,Fe);if(typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case U:return ce.key===mt?Y(ae,J,ce,Fe):null;case L:return ce.key===mt?pe(ae,J,ce,Fe):null;case ve:return mt=ce._init,Ae(ae,J,mt(ce._payload),Fe)}if(qt(ce)||me(ce))return mt!==null?null:Ce(ae,J,ce,Fe,null);yl(ae,ce)}return null}function st(ae,J,ce,Fe,mt){if(typeof Fe=="string"&&Fe!==""||typeof Fe=="number")return ae=ae.get(ce)||null,z(J,ae,""+Fe,mt);if(typeof Fe=="object"&&Fe!==null){switch(Fe.$$typeof){case U:return ae=ae.get(Fe.key===null?ce:Fe.key)||null,Y(J,ae,Fe,mt);case L:return ae=ae.get(Fe.key===null?ce:Fe.key)||null,pe(J,ae,Fe,mt);case ve:var _t=Fe._init;return st(ae,J,ce,_t(Fe._payload),mt)}if(qt(Fe)||me(Fe))return ae=ae.get(ce)||null,Ce(J,ae,Fe,mt,null);yl(J,Fe)}return null}function ft(ae,J,ce,Fe){for(var mt=null,_t=null,yt=J,Et=J=0,Vn=null;yt!==null&&Et<ce.length;Et++){yt.index>Et?(Vn=yt,yt=null):Vn=yt.sibling;var Zt=Ae(ae,yt,ce[Et],Fe);if(Zt===null){yt===null&&(yt=Vn);break}n&&yt&&Zt.alternate===null&&i(ae,yt),J=m(Zt,J,Et),_t===null?mt=Zt:_t.sibling=Zt,_t=Zt,yt=Vn}if(Et===ce.length)return o(ae,yt),hn&&Ds(ae,Et),mt;if(yt===null){for(;Et<ce.length;Et++)yt=Ne(ae,ce[Et],Fe),yt!==null&&(J=m(yt,J,Et),_t===null?mt=yt:_t.sibling=yt,_t=yt);return hn&&Ds(ae,Et),mt}for(yt=u(ae,yt);Et<ce.length;Et++)Vn=st(yt,ae,Et,ce[Et],Fe),Vn!==null&&(n&&Vn.alternate!==null&&yt.delete(Vn.key===null?Et:Vn.key),J=m(Vn,J,Et),_t===null?mt=Vn:_t.sibling=Vn,_t=Vn);return n&&yt.forEach(function(cs){return i(ae,cs)}),hn&&Ds(ae,Et),mt}function ht(ae,J,ce,Fe){var mt=me(ce);if(typeof mt!="function")throw Error(t(150));if(ce=mt.call(ce),ce==null)throw Error(t(151));for(var _t=mt=null,yt=J,Et=J=0,Vn=null,Zt=ce.next();yt!==null&&!Zt.done;Et++,Zt=ce.next()){yt.index>Et?(Vn=yt,yt=null):Vn=yt.sibling;var cs=Ae(ae,yt,Zt.value,Fe);if(cs===null){yt===null&&(yt=Vn);break}n&&yt&&cs.alternate===null&&i(ae,yt),J=m(cs,J,Et),_t===null?mt=cs:_t.sibling=cs,_t=cs,yt=Vn}if(Zt.done)return o(ae,yt),hn&&Ds(ae,Et),mt;if(yt===null){for(;!Zt.done;Et++,Zt=ce.next())Zt=Ne(ae,Zt.value,Fe),Zt!==null&&(J=m(Zt,J,Et),_t===null?mt=Zt:_t.sibling=Zt,_t=Zt);return hn&&Ds(ae,Et),mt}for(yt=u(ae,yt);!Zt.done;Et++,Zt=ce.next())Zt=st(yt,ae,Et,Zt.value,Fe),Zt!==null&&(n&&Zt.alternate!==null&&yt.delete(Zt.key===null?Et:Zt.key),J=m(Zt,J,Et),_t===null?mt=Zt:_t.sibling=Zt,_t=Zt);return n&&yt.forEach(function(e_){return i(ae,e_)}),hn&&Ds(ae,Et),mt}function Tn(ae,J,ce,Fe){if(typeof ce=="object"&&ce!==null&&ce.type===k&&ce.key===null&&(ce=ce.props.children),typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case U:e:{for(var mt=ce.key,_t=J;_t!==null;){if(_t.key===mt){if(mt=ce.type,mt===k){if(_t.tag===7){o(ae,_t.sibling),J=f(_t,ce.props.children),J.return=ae,ae=J;break e}}else if(_t.elementType===mt||typeof mt=="object"&&mt!==null&&mt.$$typeof===ve&&Up(mt)===_t.type){o(ae,_t.sibling),J=f(_t,ce.props),J.ref=ho(ae,_t,ce),J.return=ae,ae=J;break e}o(ae,_t);break}else i(ae,_t);_t=_t.sibling}ce.type===k?(J=Vs(ce.props.children,ae.mode,Fe,ce.key),J.return=ae,ae=J):(Fe=Wl(ce.type,ce.key,ce.props,null,ae.mode,Fe),Fe.ref=ho(ae,J,ce),Fe.return=ae,ae=Fe)}return C(ae);case L:e:{for(_t=ce.key;J!==null;){if(J.key===_t)if(J.tag===4&&J.stateNode.containerInfo===ce.containerInfo&&J.stateNode.implementation===ce.implementation){o(ae,J.sibling),J=f(J,ce.children||[]),J.return=ae,ae=J;break e}else{o(ae,J);break}else i(ae,J);J=J.sibling}J=Sd(ce,ae.mode,Fe),J.return=ae,ae=J}return C(ae);case ve:return _t=ce._init,Tn(ae,J,_t(ce._payload),Fe)}if(qt(ce))return ft(ae,J,ce,Fe);if(me(ce))return ht(ae,J,ce,Fe);yl(ae,ce)}return typeof ce=="string"&&ce!==""||typeof ce=="number"?(ce=""+ce,J!==null&&J.tag===6?(o(ae,J.sibling),J=f(J,ce),J.return=ae,ae=J):(o(ae,J),J=yd(ce,ae.mode,Fe),J.return=ae,ae=J),C(ae)):o(ae,J)}return Tn}var pa=Fp(!0),Op=Fp(!1),Sl=Jr(null),Ml=null,ma=null,Pu=null;function Nu(){Pu=ma=Ml=null}function Lu(n){var i=Sl.current;fn(Sl),n._currentValue=i}function Du(n,i,o){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===o)break;n=n.return}}function ga(n,i){Ml=n,Pu=ma=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(fi=!0),n.firstContext=null)}function Ii(n){var i=n._currentValue;if(Pu!==n)if(n={context:n,memoizedValue:i,next:null},ma===null){if(Ml===null)throw Error(t(308));ma=n,Ml.dependencies={lanes:0,firstContext:n}}else ma=ma.next=n;return i}var Is=null;function Iu(n){Is===null?Is=[n]:Is.push(n)}function kp(n,i,o,u){var f=i.interleaved;return f===null?(o.next=o,Iu(i)):(o.next=f.next,f.next=o),i.interleaved=o,Pr(n,u)}function Pr(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var ts=!1;function Uu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function zp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Nr(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function ns(n,i,o){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Yt&2)!==0){var f=u.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),u.pending=i,Pr(n,o)}return f=u.interleaved,f===null?(i.next=i,Iu(u)):(i.next=f.next,f.next=i),u.interleaved=i,Pr(n,o)}function wl(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,o|=u,i.lanes=o,ri(n,o)}}function Bp(n,i){var o=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,o===u)){var f=null,m=null;if(o=o.firstBaseUpdate,o!==null){do{var C={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};m===null?f=m=C:m=m.next=C,o=o.next}while(o!==null);m===null?f=m=i:m=m.next=i}else f=m=i;o={baseState:u.baseState,firstBaseUpdate:f,lastBaseUpdate:m,shared:u.shared,effects:u.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function El(n,i,o,u){var f=n.updateQueue;ts=!1;var m=f.firstBaseUpdate,C=f.lastBaseUpdate,z=f.shared.pending;if(z!==null){f.shared.pending=null;var Y=z,pe=Y.next;Y.next=null,C===null?m=pe:C.next=pe,C=Y;var Ce=n.alternate;Ce!==null&&(Ce=Ce.updateQueue,z=Ce.lastBaseUpdate,z!==C&&(z===null?Ce.firstBaseUpdate=pe:z.next=pe,Ce.lastBaseUpdate=Y))}if(m!==null){var Ne=f.baseState;C=0,Ce=pe=Y=null,z=m;do{var Ae=z.lane,st=z.eventTime;if((u&Ae)===Ae){Ce!==null&&(Ce=Ce.next={eventTime:st,lane:0,tag:z.tag,payload:z.payload,callback:z.callback,next:null});e:{var ft=n,ht=z;switch(Ae=i,st=o,ht.tag){case 1:if(ft=ht.payload,typeof ft=="function"){Ne=ft.call(st,Ne,Ae);break e}Ne=ft;break e;case 3:ft.flags=ft.flags&-65537|128;case 0:if(ft=ht.payload,Ae=typeof ft=="function"?ft.call(st,Ne,Ae):ft,Ae==null)break e;Ne=fe({},Ne,Ae);break e;case 2:ts=!0}}z.callback!==null&&z.lane!==0&&(n.flags|=64,Ae=f.effects,Ae===null?f.effects=[z]:Ae.push(z))}else st={eventTime:st,lane:Ae,tag:z.tag,payload:z.payload,callback:z.callback,next:null},Ce===null?(pe=Ce=st,Y=Ne):Ce=Ce.next=st,C|=Ae;if(z=z.next,z===null){if(z=f.shared.pending,z===null)break;Ae=z,z=Ae.next,Ae.next=null,f.lastBaseUpdate=Ae,f.shared.pending=null}}while(!0);if(Ce===null&&(Y=Ne),f.baseState=Y,f.firstBaseUpdate=pe,f.lastBaseUpdate=Ce,i=f.shared.interleaved,i!==null){f=i;do C|=f.lane,f=f.next;while(f!==i)}else m===null&&(f.shared.lanes=0);Os|=C,n.lanes=C,n.memoizedState=Ne}}function Vp(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],f=u.callback;if(f!==null){if(u.callback=null,u=o,typeof f!="function")throw Error(t(191,f));f.call(u)}}}var po={},dr=Jr(po),mo=Jr(po),go=Jr(po);function Us(n){if(n===po)throw Error(t(174));return n}function Fu(n,i){switch(cn(go,i),cn(mo,n),cn(dr,po),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:E(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=E(i,n)}fn(dr),cn(dr,i)}function xa(){fn(dr),fn(mo),fn(go)}function Hp(n){Us(go.current);var i=Us(dr.current),o=E(i,n.type);i!==o&&(cn(mo,n),cn(dr,o))}function Ou(n){mo.current===n&&(fn(dr),fn(mo))}var xn=Jr(0);function bl(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var ku=[];function zu(){for(var n=0;n<ku.length;n++)ku[n]._workInProgressVersionPrimary=null;ku.length=0}var Tl=T.ReactCurrentDispatcher,Bu=T.ReactCurrentBatchConfig,Fs=0,vn=null,Nn=null,zn=null,Al=!1,xo=!1,vo=0,Mv=0;function Zn(){throw Error(t(321))}function Vu(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!Xi(n[o],i[o]))return!1;return!0}function Hu(n,i,o,u,f,m){if(Fs=m,vn=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Tl.current=n===null||n.memoizedState===null?Tv:Av,n=o(u,f),xo){m=0;do{if(xo=!1,vo=0,25<=m)throw Error(t(301));m+=1,zn=Nn=null,i.updateQueue=null,Tl.current=Cv,n=o(u,f)}while(xo)}if(Tl.current=Pl,i=Nn!==null&&Nn.next!==null,Fs=0,zn=Nn=vn=null,Al=!1,i)throw Error(t(300));return n}function Gu(){var n=vo!==0;return vo=0,n}function fr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return zn===null?vn.memoizedState=zn=n:zn=zn.next=n,zn}function Ui(){if(Nn===null){var n=vn.alternate;n=n!==null?n.memoizedState:null}else n=Nn.next;var i=zn===null?vn.memoizedState:zn.next;if(i!==null)zn=i,Nn=n;else{if(n===null)throw Error(t(310));Nn=n,n={memoizedState:Nn.memoizedState,baseState:Nn.baseState,baseQueue:Nn.baseQueue,queue:Nn.queue,next:null},zn===null?vn.memoizedState=zn=n:zn=zn.next=n}return zn}function _o(n,i){return typeof i=="function"?i(n):i}function Wu(n){var i=Ui(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=Nn,f=u.baseQueue,m=o.pending;if(m!==null){if(f!==null){var C=f.next;f.next=m.next,m.next=C}u.baseQueue=f=m,o.pending=null}if(f!==null){m=f.next,u=u.baseState;var z=C=null,Y=null,pe=m;do{var Ce=pe.lane;if((Fs&Ce)===Ce)Y!==null&&(Y=Y.next={lane:0,action:pe.action,hasEagerState:pe.hasEagerState,eagerState:pe.eagerState,next:null}),u=pe.hasEagerState?pe.eagerState:n(u,pe.action);else{var Ne={lane:Ce,action:pe.action,hasEagerState:pe.hasEagerState,eagerState:pe.eagerState,next:null};Y===null?(z=Y=Ne,C=u):Y=Y.next=Ne,vn.lanes|=Ce,Os|=Ce}pe=pe.next}while(pe!==null&&pe!==m);Y===null?C=u:Y.next=z,Xi(u,i.memoizedState)||(fi=!0),i.memoizedState=u,i.baseState=C,i.baseQueue=Y,o.lastRenderedState=u}if(n=o.interleaved,n!==null){f=n;do m=f.lane,vn.lanes|=m,Os|=m,f=f.next;while(f!==n)}else f===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function Xu(n){var i=Ui(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=o.dispatch,f=o.pending,m=i.memoizedState;if(f!==null){o.pending=null;var C=f=f.next;do m=n(m,C.action),C=C.next;while(C!==f);Xi(m,i.memoizedState)||(fi=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),o.lastRenderedState=m}return[m,u]}function Gp(){}function Wp(n,i){var o=vn,u=Ui(),f=i(),m=!Xi(u.memoizedState,f);if(m&&(u.memoizedState=f,fi=!0),u=u.queue,ju(Yp.bind(null,o,u,n),[n]),u.getSnapshot!==i||m||zn!==null&&zn.memoizedState.tag&1){if(o.flags|=2048,yo(9,jp.bind(null,o,u,f,i),void 0,null),Bn===null)throw Error(t(349));(Fs&30)!==0||Xp(o,i,f)}return f}function Xp(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=vn.updateQueue,i===null?(i={lastEffect:null,stores:null},vn.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function jp(n,i,o,u){i.value=o,i.getSnapshot=u,$p(i)&&qp(n)}function Yp(n,i,o){return o(function(){$p(i)&&qp(n)})}function $p(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!Xi(n,o)}catch{return!0}}function qp(n){var i=Pr(n,1);i!==null&&Zi(i,n,1,-1)}function Zp(n){var i=fr();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:_o,lastRenderedState:n},i.queue=n,n=n.dispatch=bv.bind(null,vn,n),[i.memoizedState,n]}function yo(n,i,o,u){return n={tag:n,create:i,destroy:o,deps:u,next:null},i=vn.updateQueue,i===null?(i={lastEffect:null,stores:null},vn.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(u=o.next,o.next=n,n.next=u,i.lastEffect=n)),n}function Kp(){return Ui().memoizedState}function Cl(n,i,o,u){var f=fr();vn.flags|=n,f.memoizedState=yo(1|i,o,void 0,u===void 0?null:u)}function Rl(n,i,o,u){var f=Ui();u=u===void 0?null:u;var m=void 0;if(Nn!==null){var C=Nn.memoizedState;if(m=C.destroy,u!==null&&Vu(u,C.deps)){f.memoizedState=yo(i,o,m,u);return}}vn.flags|=n,f.memoizedState=yo(1|i,o,m,u)}function Jp(n,i){return Cl(8390656,8,n,i)}function ju(n,i){return Rl(2048,8,n,i)}function Qp(n,i){return Rl(4,2,n,i)}function em(n,i){return Rl(4,4,n,i)}function tm(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function nm(n,i,o){return o=o!=null?o.concat([n]):null,Rl(4,4,tm.bind(null,i,n),o)}function Yu(){}function im(n,i){var o=Ui();i=i===void 0?null:i;var u=o.memoizedState;return u!==null&&i!==null&&Vu(i,u[1])?u[0]:(o.memoizedState=[n,i],n)}function rm(n,i){var o=Ui();i=i===void 0?null:i;var u=o.memoizedState;return u!==null&&i!==null&&Vu(i,u[1])?u[0]:(n=n(),o.memoizedState=[n,i],n)}function sm(n,i,o){return(Fs&21)===0?(n.baseState&&(n.baseState=!1,fi=!0),n.memoizedState=o):(Xi(o,i)||(o=nt(),vn.lanes|=o,Os|=o,n.baseState=!0),i)}function wv(n,i){var o=Ft;Ft=o!==0&&4>o?o:4,n(!0);var u=Bu.transition;Bu.transition={};try{n(!1),i()}finally{Ft=o,Bu.transition=u}}function am(){return Ui().memoizedState}function Ev(n,i,o){var u=as(n);if(o={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null},om(n))lm(i,o);else if(o=kp(n,i,o,u),o!==null){var f=ai();Zi(o,n,u,f),cm(o,i,u)}}function bv(n,i,o){var u=as(n),f={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null};if(om(n))lm(i,f);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var C=i.lastRenderedState,z=m(C,o);if(f.hasEagerState=!0,f.eagerState=z,Xi(z,C)){var Y=i.interleaved;Y===null?(f.next=f,Iu(i)):(f.next=Y.next,Y.next=f),i.interleaved=f;return}}catch{}finally{}o=kp(n,i,f,u),o!==null&&(f=ai(),Zi(o,n,u,f),cm(o,i,u))}}function om(n){var i=n.alternate;return n===vn||i!==null&&i===vn}function lm(n,i){xo=Al=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function cm(n,i,o){if((o&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,o|=u,i.lanes=o,ri(n,o)}}var Pl={readContext:Ii,useCallback:Zn,useContext:Zn,useEffect:Zn,useImperativeHandle:Zn,useInsertionEffect:Zn,useLayoutEffect:Zn,useMemo:Zn,useReducer:Zn,useRef:Zn,useState:Zn,useDebugValue:Zn,useDeferredValue:Zn,useTransition:Zn,useMutableSource:Zn,useSyncExternalStore:Zn,useId:Zn,unstable_isNewReconciler:!1},Tv={readContext:Ii,useCallback:function(n,i){return fr().memoizedState=[n,i===void 0?null:i],n},useContext:Ii,useEffect:Jp,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,Cl(4194308,4,tm.bind(null,i,n),o)},useLayoutEffect:function(n,i){return Cl(4194308,4,n,i)},useInsertionEffect:function(n,i){return Cl(4,2,n,i)},useMemo:function(n,i){var o=fr();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var u=fr();return i=o!==void 0?o(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=Ev.bind(null,vn,n),[u.memoizedState,n]},useRef:function(n){var i=fr();return n={current:n},i.memoizedState=n},useState:Zp,useDebugValue:Yu,useDeferredValue:function(n){return fr().memoizedState=n},useTransition:function(){var n=Zp(!1),i=n[0];return n=wv.bind(null,n[1]),fr().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var u=vn,f=fr();if(hn){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),Bn===null)throw Error(t(349));(Fs&30)!==0||Xp(u,i,o)}f.memoizedState=o;var m={value:o,getSnapshot:i};return f.queue=m,Jp(Yp.bind(null,u,m,n),[n]),u.flags|=2048,yo(9,jp.bind(null,u,m,o,i),void 0,null),o},useId:function(){var n=fr(),i=Bn.identifierPrefix;if(hn){var o=Rr,u=Cr;o=(u&~(1<<32-be(u)-1)).toString(32)+o,i=":"+i+"R"+o,o=vo++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=Mv++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Av={readContext:Ii,useCallback:im,useContext:Ii,useEffect:ju,useImperativeHandle:nm,useInsertionEffect:Qp,useLayoutEffect:em,useMemo:rm,useReducer:Wu,useRef:Kp,useState:function(){return Wu(_o)},useDebugValue:Yu,useDeferredValue:function(n){var i=Ui();return sm(i,Nn.memoizedState,n)},useTransition:function(){var n=Wu(_o)[0],i=Ui().memoizedState;return[n,i]},useMutableSource:Gp,useSyncExternalStore:Wp,useId:am,unstable_isNewReconciler:!1},Cv={readContext:Ii,useCallback:im,useContext:Ii,useEffect:ju,useImperativeHandle:nm,useInsertionEffect:Qp,useLayoutEffect:em,useMemo:rm,useReducer:Xu,useRef:Kp,useState:function(){return Xu(_o)},useDebugValue:Yu,useDeferredValue:function(n){var i=Ui();return Nn===null?i.memoizedState=n:sm(i,Nn.memoizedState,n)},useTransition:function(){var n=Xu(_o)[0],i=Ui().memoizedState;return[n,i]},useMutableSource:Gp,useSyncExternalStore:Wp,useId:am,unstable_isNewReconciler:!1};function Yi(n,i){if(n&&n.defaultProps){i=fe({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function $u(n,i,o,u){i=n.memoizedState,o=o(u,i),o=o==null?i:fe({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var Nl={isMounted:function(n){return(n=n._reactInternals)?Sn(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var u=ai(),f=as(n),m=Nr(u,f);m.payload=i,o!=null&&(m.callback=o),i=ns(n,m,f),i!==null&&(Zi(i,n,f,u),wl(i,n,f))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var u=ai(),f=as(n),m=Nr(u,f);m.tag=1,m.payload=i,o!=null&&(m.callback=o),i=ns(n,m,f),i!==null&&(Zi(i,n,f,u),wl(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=ai(),u=as(n),f=Nr(o,u);f.tag=2,i!=null&&(f.callback=i),i=ns(n,f,u),i!==null&&(Zi(i,n,u,o),wl(i,n,u))}};function um(n,i,o,u,f,m,C){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,m,C):i.prototype&&i.prototype.isPureReactComponent?!so(o,u)||!so(f,m):!0}function dm(n,i,o){var u=!1,f=Qr,m=i.contextType;return typeof m=="object"&&m!==null?m=Ii(m):(f=di(i)?Ns:qn.current,u=i.contextTypes,m=(u=u!=null)?ua(n,f):Qr),i=new i(o,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Nl,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=m),i}function fm(n,i,o,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,u),i.state!==n&&Nl.enqueueReplaceState(i,i.state,null)}function qu(n,i,o,u){var f=n.stateNode;f.props=o,f.state=n.memoizedState,f.refs={},Uu(n);var m=i.contextType;typeof m=="object"&&m!==null?f.context=Ii(m):(m=di(i)?Ns:qn.current,f.context=ua(n,m)),f.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&($u(n,i,m,o),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Nl.enqueueReplaceState(f,f.state,null),El(n,o,f,u),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function va(n,i){try{var o="",u=i;do o+=ot(u),u=u.return;while(u);var f=o}catch(m){f=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:f,digest:null}}function Zu(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function Ku(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var Rv=typeof WeakMap=="function"?WeakMap:Map;function hm(n,i,o){o=Nr(-1,o),o.tag=3,o.payload={element:null};var u=i.value;return o.callback=function(){kl||(kl=!0,fd=u),Ku(n,i)},o}function pm(n,i,o){o=Nr(-1,o),o.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var f=i.value;o.payload=function(){return u(f)},o.callback=function(){Ku(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(o.callback=function(){Ku(n,i),typeof u!="function"&&(rs===null?rs=new Set([this]):rs.add(this));var C=i.stack;this.componentDidCatch(i.value,{componentStack:C!==null?C:""})}),o}function mm(n,i,o){var u=n.pingCache;if(u===null){u=n.pingCache=new Rv;var f=new Set;u.set(i,f)}else f=u.get(i),f===void 0&&(f=new Set,u.set(i,f));f.has(o)||(f.add(o),n=Gv.bind(null,n,i,o),i.then(n,n))}function gm(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function xm(n,i,o,u,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Nr(-1,1),i.tag=2,ns(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var Pv=T.ReactCurrentOwner,fi=!1;function si(n,i,o,u){i.child=n===null?Op(i,null,o,u):pa(i,n.child,o,u)}function vm(n,i,o,u,f){o=o.render;var m=i.ref;return ga(i,f),u=Hu(n,i,o,u,m,f),o=Gu(),n!==null&&!fi?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Lr(n,i,f)):(hn&&o&&bu(i),i.flags|=1,si(n,i,u,f),i.child)}function _m(n,i,o,u,f){if(n===null){var m=o.type;return typeof m=="function"&&!_d(m)&&m.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=m,ym(n,i,m,u,f)):(n=Wl(o.type,null,u,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&f)===0){var C=m.memoizedProps;if(o=o.compare,o=o!==null?o:so,o(C,u)&&n.ref===i.ref)return Lr(n,i,f)}return i.flags|=1,n=ls(m,u),n.ref=i.ref,n.return=i,i.child=n}function ym(n,i,o,u,f){if(n!==null){var m=n.memoizedProps;if(so(m,u)&&n.ref===i.ref)if(fi=!1,i.pendingProps=u=m,(n.lanes&f)!==0)(n.flags&131072)!==0&&(fi=!0);else return i.lanes=n.lanes,Lr(n,i,f)}return Ju(n,i,o,u,f)}function Sm(n,i,o){var u=i.pendingProps,f=u.children,m=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},cn(ya,Ei),Ei|=o;else{if((o&1073741824)===0)return n=m!==null?m.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,cn(ya,Ei),Ei|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=m!==null?m.baseLanes:o,cn(ya,Ei),Ei|=u}else m!==null?(u=m.baseLanes|o,i.memoizedState=null):u=o,cn(ya,Ei),Ei|=u;return si(n,i,f,o),i.child}function Mm(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function Ju(n,i,o,u,f){var m=di(o)?Ns:qn.current;return m=ua(i,m),ga(i,f),o=Hu(n,i,o,u,m,f),u=Gu(),n!==null&&!fi?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Lr(n,i,f)):(hn&&u&&bu(i),i.flags|=1,si(n,i,o,f),i.child)}function wm(n,i,o,u,f){if(di(o)){var m=!0;ml(i)}else m=!1;if(ga(i,f),i.stateNode===null)Dl(n,i),dm(i,o,u),qu(i,o,u,f),u=!0;else if(n===null){var C=i.stateNode,z=i.memoizedProps;C.props=z;var Y=C.context,pe=o.contextType;typeof pe=="object"&&pe!==null?pe=Ii(pe):(pe=di(o)?Ns:qn.current,pe=ua(i,pe));var Ce=o.getDerivedStateFromProps,Ne=typeof Ce=="function"||typeof C.getSnapshotBeforeUpdate=="function";Ne||typeof C.UNSAFE_componentWillReceiveProps!="function"&&typeof C.componentWillReceiveProps!="function"||(z!==u||Y!==pe)&&fm(i,C,u,pe),ts=!1;var Ae=i.memoizedState;C.state=Ae,El(i,u,C,f),Y=i.memoizedState,z!==u||Ae!==Y||ui.current||ts?(typeof Ce=="function"&&($u(i,o,Ce,u),Y=i.memoizedState),(z=ts||um(i,o,z,u,Ae,Y,pe))?(Ne||typeof C.UNSAFE_componentWillMount!="function"&&typeof C.componentWillMount!="function"||(typeof C.componentWillMount=="function"&&C.componentWillMount(),typeof C.UNSAFE_componentWillMount=="function"&&C.UNSAFE_componentWillMount()),typeof C.componentDidMount=="function"&&(i.flags|=4194308)):(typeof C.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=Y),C.props=u,C.state=Y,C.context=pe,u=z):(typeof C.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{C=i.stateNode,zp(n,i),z=i.memoizedProps,pe=i.type===i.elementType?z:Yi(i.type,z),C.props=pe,Ne=i.pendingProps,Ae=C.context,Y=o.contextType,typeof Y=="object"&&Y!==null?Y=Ii(Y):(Y=di(o)?Ns:qn.current,Y=ua(i,Y));var st=o.getDerivedStateFromProps;(Ce=typeof st=="function"||typeof C.getSnapshotBeforeUpdate=="function")||typeof C.UNSAFE_componentWillReceiveProps!="function"&&typeof C.componentWillReceiveProps!="function"||(z!==Ne||Ae!==Y)&&fm(i,C,u,Y),ts=!1,Ae=i.memoizedState,C.state=Ae,El(i,u,C,f);var ft=i.memoizedState;z!==Ne||Ae!==ft||ui.current||ts?(typeof st=="function"&&($u(i,o,st,u),ft=i.memoizedState),(pe=ts||um(i,o,pe,u,Ae,ft,Y)||!1)?(Ce||typeof C.UNSAFE_componentWillUpdate!="function"&&typeof C.componentWillUpdate!="function"||(typeof C.componentWillUpdate=="function"&&C.componentWillUpdate(u,ft,Y),typeof C.UNSAFE_componentWillUpdate=="function"&&C.UNSAFE_componentWillUpdate(u,ft,Y)),typeof C.componentDidUpdate=="function"&&(i.flags|=4),typeof C.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof C.componentDidUpdate!="function"||z===n.memoizedProps&&Ae===n.memoizedState||(i.flags|=4),typeof C.getSnapshotBeforeUpdate!="function"||z===n.memoizedProps&&Ae===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=ft),C.props=u,C.state=ft,C.context=Y,u=pe):(typeof C.componentDidUpdate!="function"||z===n.memoizedProps&&Ae===n.memoizedState||(i.flags|=4),typeof C.getSnapshotBeforeUpdate!="function"||z===n.memoizedProps&&Ae===n.memoizedState||(i.flags|=1024),u=!1)}return Qu(n,i,o,u,m,f)}function Qu(n,i,o,u,f,m){Mm(n,i);var C=(i.flags&128)!==0;if(!u&&!C)return f&&Cp(i,o,!1),Lr(n,i,m);u=i.stateNode,Pv.current=i;var z=C&&typeof o.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&C?(i.child=pa(i,n.child,null,m),i.child=pa(i,null,z,m)):si(n,i,z,m),i.memoizedState=u.state,f&&Cp(i,o,!0),i.child}function Em(n){var i=n.stateNode;i.pendingContext?Tp(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Tp(n,i.context,!1),Fu(n,i.containerInfo)}function bm(n,i,o,u,f){return ha(),Ru(f),i.flags|=256,si(n,i,o,u),i.child}var ed={dehydrated:null,treeContext:null,retryLane:0};function td(n){return{baseLanes:n,cachePool:null,transitions:null}}function Tm(n,i,o){var u=i.pendingProps,f=xn.current,m=!1,C=(i.flags&128)!==0,z;if((z=C)||(z=n!==null&&n.memoizedState===null?!1:(f&2)!==0),z?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),cn(xn,f&1),n===null)return Cu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(C=u.children,n=u.fallback,m?(u=i.mode,m=i.child,C={mode:"hidden",children:C},(u&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=C):m=Xl(C,u,0,null),n=Vs(n,u,o,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=td(o),i.memoizedState=ed,n):nd(i,C));if(f=n.memoizedState,f!==null&&(z=f.dehydrated,z!==null))return Nv(n,i,C,u,z,f,o);if(m){m=u.fallback,C=i.mode,f=n.child,z=f.sibling;var Y={mode:"hidden",children:u.children};return(C&1)===0&&i.child!==f?(u=i.child,u.childLanes=0,u.pendingProps=Y,i.deletions=null):(u=ls(f,Y),u.subtreeFlags=f.subtreeFlags&14680064),z!==null?m=ls(z,m):(m=Vs(m,C,o,null),m.flags|=2),m.return=i,u.return=i,u.sibling=m,i.child=u,u=m,m=i.child,C=n.child.memoizedState,C=C===null?td(o):{baseLanes:C.baseLanes|o,cachePool:null,transitions:C.transitions},m.memoizedState=C,m.childLanes=n.childLanes&~o,i.memoizedState=ed,u}return m=n.child,n=m.sibling,u=ls(m,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=o),u.return=i,u.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=u,i.memoizedState=null,u}function nd(n,i){return i=Xl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Ll(n,i,o,u){return u!==null&&Ru(u),pa(i,n.child,null,o),n=nd(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Nv(n,i,o,u,f,m,C){if(o)return i.flags&256?(i.flags&=-257,u=Zu(Error(t(422))),Ll(n,i,C,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=u.fallback,f=i.mode,u=Xl({mode:"visible",children:u.children},f,0,null),m=Vs(m,f,C,null),m.flags|=2,u.return=i,m.return=i,u.sibling=m,i.child=u,(i.mode&1)!==0&&pa(i,n.child,null,C),i.child.memoizedState=td(C),i.memoizedState=ed,m);if((i.mode&1)===0)return Ll(n,i,C,null);if(f.data==="$!"){if(u=f.nextSibling&&f.nextSibling.dataset,u)var z=u.dgst;return u=z,m=Error(t(419)),u=Zu(m,u,void 0),Ll(n,i,C,u)}if(z=(C&n.childLanes)!==0,fi||z){if(u=Bn,u!==null){switch(C&-C){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(u.suspendedLanes|C))!==0?0:f,f!==0&&f!==m.retryLane&&(m.retryLane=f,Pr(n,f),Zi(u,n,f,-1))}return vd(),u=Zu(Error(t(421))),Ll(n,i,C,u)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=Wv.bind(null,n),f._reactRetry=i,null):(n=m.treeContext,wi=Kr(f.nextSibling),Mi=i,hn=!0,ji=null,n!==null&&(Li[Di++]=Cr,Li[Di++]=Rr,Li[Di++]=Ls,Cr=n.id,Rr=n.overflow,Ls=i),i=nd(i,u.children),i.flags|=4096,i)}function Am(n,i,o){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),Du(n.return,i,o)}function id(n,i,o,u,f){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:o,tailMode:f}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=u,m.tail=o,m.tailMode=f)}function Cm(n,i,o){var u=i.pendingProps,f=u.revealOrder,m=u.tail;if(si(n,i,u.children,o),u=xn.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Am(n,o,i);else if(n.tag===19)Am(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(cn(xn,u),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(o=i.child,f=null;o!==null;)n=o.alternate,n!==null&&bl(n)===null&&(f=o),o=o.sibling;o=f,o===null?(f=i.child,i.child=null):(f=o.sibling,o.sibling=null),id(i,!1,f,o,m);break;case"backwards":for(o=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&bl(n)===null){i.child=f;break}n=f.sibling,f.sibling=o,o=f,f=n}id(i,!0,o,null,m);break;case"together":id(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Dl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Lr(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),Os|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=ls(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=ls(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function Lv(n,i,o){switch(i.tag){case 3:Em(i),ha();break;case 5:Hp(i);break;case 1:di(i.type)&&ml(i);break;case 4:Fu(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,f=i.memoizedProps.value;cn(Sl,u._currentValue),u._currentValue=f;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(cn(xn,xn.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?Tm(n,i,o):(cn(xn,xn.current&1),n=Lr(n,i,o),n!==null?n.sibling:null);cn(xn,xn.current&1);break;case 19:if(u=(o&i.childLanes)!==0,(n.flags&128)!==0){if(u)return Cm(n,i,o);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),cn(xn,xn.current),u)break;return null;case 22:case 23:return i.lanes=0,Sm(n,i,o)}return Lr(n,i,o)}var Rm,rd,Pm,Nm;Rm=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},rd=function(){},Pm=function(n,i,o,u){var f=n.memoizedProps;if(f!==u){n=i.stateNode,Us(dr.current);var m=null;switch(o){case"input":f=Dt(n,f),u=Dt(n,u),m=[];break;case"select":f=fe({},f,{value:void 0}),u=fe({},u,{value:void 0}),m=[];break;case"textarea":f=Ot(n,f),u=Ot(n,u),m=[];break;default:typeof f.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=fl)}Je(o,u);var C;o=null;for(pe in f)if(!u.hasOwnProperty(pe)&&f.hasOwnProperty(pe)&&f[pe]!=null)if(pe==="style"){var z=f[pe];for(C in z)z.hasOwnProperty(C)&&(o||(o={}),o[C]="")}else pe!=="dangerouslySetInnerHTML"&&pe!=="children"&&pe!=="suppressContentEditableWarning"&&pe!=="suppressHydrationWarning"&&pe!=="autoFocus"&&(a.hasOwnProperty(pe)?m||(m=[]):(m=m||[]).push(pe,null));for(pe in u){var Y=u[pe];if(z=f!=null?f[pe]:void 0,u.hasOwnProperty(pe)&&Y!==z&&(Y!=null||z!=null))if(pe==="style")if(z){for(C in z)!z.hasOwnProperty(C)||Y&&Y.hasOwnProperty(C)||(o||(o={}),o[C]="");for(C in Y)Y.hasOwnProperty(C)&&z[C]!==Y[C]&&(o||(o={}),o[C]=Y[C])}else o||(m||(m=[]),m.push(pe,o)),o=Y;else pe==="dangerouslySetInnerHTML"?(Y=Y?Y.__html:void 0,z=z?z.__html:void 0,Y!=null&&z!==Y&&(m=m||[]).push(pe,Y)):pe==="children"?typeof Y!="string"&&typeof Y!="number"||(m=m||[]).push(pe,""+Y):pe!=="suppressContentEditableWarning"&&pe!=="suppressHydrationWarning"&&(a.hasOwnProperty(pe)?(Y!=null&&pe==="onScroll"&&dn("scroll",n),m||z===Y||(m=[])):(m=m||[]).push(pe,Y))}o&&(m=m||[]).push("style",o);var pe=m;(i.updateQueue=pe)&&(i.flags|=4)}},Nm=function(n,i,o,u){o!==u&&(i.flags|=4)};function So(n,i){if(!hn)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var u=null;o!==null;)o.alternate!==null&&(u=o),o=o.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function Kn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,u=0;if(i)for(var f=n.child;f!==null;)o|=f.lanes|f.childLanes,u|=f.subtreeFlags&14680064,u|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)o|=f.lanes|f.childLanes,u|=f.subtreeFlags,u|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=u,n.childLanes=o,i}function Dv(n,i,o){var u=i.pendingProps;switch(Tu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Kn(i),null;case 1:return di(i.type)&&pl(),Kn(i),null;case 3:return u=i.stateNode,xa(),fn(ui),fn(qn),zu(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(_l(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ji!==null&&(md(ji),ji=null))),rd(n,i),Kn(i),null;case 5:Ou(i);var f=Us(go.current);if(o=i.type,n!==null&&i.stateNode!=null)Pm(n,i,o,u,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return Kn(i),null}if(n=Us(dr.current),_l(i)){u=i.stateNode,o=i.type;var m=i.memoizedProps;switch(u[ur]=i,u[uo]=m,n=(i.mode&1)!==0,o){case"dialog":dn("cancel",u),dn("close",u);break;case"iframe":case"object":case"embed":dn("load",u);break;case"video":case"audio":for(f=0;f<oo.length;f++)dn(oo[f],u);break;case"source":dn("error",u);break;case"img":case"image":case"link":dn("error",u),dn("load",u);break;case"details":dn("toggle",u);break;case"input":Rt(u,m),dn("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!m.multiple},dn("invalid",u);break;case"textarea":Z(u,m),dn("invalid",u)}Je(o,m),f=null;for(var C in m)if(m.hasOwnProperty(C)){var z=m[C];C==="children"?typeof z=="string"?u.textContent!==z&&(m.suppressHydrationWarning!==!0&&dl(u.textContent,z,n),f=["children",z]):typeof z=="number"&&u.textContent!==""+z&&(m.suppressHydrationWarning!==!0&&dl(u.textContent,z,n),f=["children",""+z]):a.hasOwnProperty(C)&&z!=null&&C==="onScroll"&&dn("scroll",u)}switch(o){case"input":it(u),Kt(u,m,!0);break;case"textarea":it(u),Pt(u);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(u.onclick=fl)}u=f,i.updateQueue=u,u!==null&&(i.flags|=4)}else{C=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=F(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=C.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=C.createElement(o,{is:u.is}):(n=C.createElement(o),o==="select"&&(C=n,u.multiple?C.multiple=!0:u.size&&(C.size=u.size))):n=C.createElementNS(n,o),n[ur]=i,n[uo]=u,Rm(n,i,!1,!1),i.stateNode=n;e:{switch(C=Be(o,u),o){case"dialog":dn("cancel",n),dn("close",n),f=u;break;case"iframe":case"object":case"embed":dn("load",n),f=u;break;case"video":case"audio":for(f=0;f<oo.length;f++)dn(oo[f],n);f=u;break;case"source":dn("error",n),f=u;break;case"img":case"image":case"link":dn("error",n),dn("load",n),f=u;break;case"details":dn("toggle",n),f=u;break;case"input":Rt(n,u),f=Dt(n,u),dn("invalid",n);break;case"option":f=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},f=fe({},u,{value:void 0}),dn("invalid",n);break;case"textarea":Z(n,u),f=Ot(n,u),dn("invalid",n);break;default:f=u}Je(o,f),z=f;for(m in z)if(z.hasOwnProperty(m)){var Y=z[m];m==="style"?Me(n,Y):m==="dangerouslySetInnerHTML"?(Y=Y?Y.__html:void 0,Y!=null&&oe(n,Y)):m==="children"?typeof Y=="string"?(o!=="textarea"||Y!=="")&&ge(n,Y):typeof Y=="number"&&ge(n,""+Y):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(a.hasOwnProperty(m)?Y!=null&&m==="onScroll"&&dn("scroll",n):Y!=null&&D(n,m,Y,C))}switch(o){case"input":it(n),Kt(n,u,!1);break;case"textarea":it(n),Pt(n);break;case"option":u.value!=null&&n.setAttribute("value",""+_e(u.value));break;case"select":n.multiple=!!u.multiple,m=u.value,m!=null?It(n,!!u.multiple,m,!1):u.defaultValue!=null&&It(n,!!u.multiple,u.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=fl)}switch(o){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Kn(i),null;case 6:if(n&&i.stateNode!=null)Nm(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(o=Us(go.current),Us(dr.current),_l(i)){if(u=i.stateNode,o=i.memoizedProps,u[ur]=i,(m=u.nodeValue!==o)&&(n=Mi,n!==null))switch(n.tag){case 3:dl(u.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&dl(u.nodeValue,o,(n.mode&1)!==0)}m&&(i.flags|=4)}else u=(o.nodeType===9?o:o.ownerDocument).createTextNode(u),u[ur]=i,i.stateNode=u}return Kn(i),null;case 13:if(fn(xn),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(hn&&wi!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Ip(),ha(),i.flags|=98560,m=!1;else if(m=_l(i),u!==null&&u.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[ur]=i}else ha(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Kn(i),m=!1}else ji!==null&&(md(ji),ji=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(xn.current&1)!==0?Ln===0&&(Ln=3):vd())),i.updateQueue!==null&&(i.flags|=4),Kn(i),null);case 4:return xa(),rd(n,i),n===null&&lo(i.stateNode.containerInfo),Kn(i),null;case 10:return Lu(i.type._context),Kn(i),null;case 17:return di(i.type)&&pl(),Kn(i),null;case 19:if(fn(xn),m=i.memoizedState,m===null)return Kn(i),null;if(u=(i.flags&128)!==0,C=m.rendering,C===null)if(u)So(m,!1);else{if(Ln!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(C=bl(n),C!==null){for(i.flags|=128,So(m,!1),u=C.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=o,o=i.child;o!==null;)m=o,n=u,m.flags&=14680066,C=m.alternate,C===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=C.childLanes,m.lanes=C.lanes,m.child=C.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=C.memoizedProps,m.memoizedState=C.memoizedState,m.updateQueue=C.updateQueue,m.type=C.type,n=C.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return cn(xn,xn.current&1|2),i.child}n=n.sibling}m.tail!==null&&de()>Sa&&(i.flags|=128,u=!0,So(m,!1),i.lanes=4194304)}else{if(!u)if(n=bl(C),n!==null){if(i.flags|=128,u=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),So(m,!0),m.tail===null&&m.tailMode==="hidden"&&!C.alternate&&!hn)return Kn(i),null}else 2*de()-m.renderingStartTime>Sa&&o!==1073741824&&(i.flags|=128,u=!0,So(m,!1),i.lanes=4194304);m.isBackwards?(C.sibling=i.child,i.child=C):(o=m.last,o!==null?o.sibling=C:i.child=C,m.last=C)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=de(),i.sibling=null,o=xn.current,cn(xn,u?o&1|2:o&1),i):(Kn(i),null);case 22:case 23:return xd(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(Ei&1073741824)!==0&&(Kn(i),i.subtreeFlags&6&&(i.flags|=8192)):Kn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function Iv(n,i){switch(Tu(i),i.tag){case 1:return di(i.type)&&pl(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return xa(),fn(ui),fn(qn),zu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Ou(i),null;case 13:if(fn(xn),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ha()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return fn(xn),null;case 4:return xa(),null;case 10:return Lu(i.type._context),null;case 22:case 23:return xd(),null;case 24:return null;default:return null}}var Il=!1,Jn=!1,Uv=typeof WeakSet=="function"?WeakSet:Set,dt=null;function _a(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(u){En(n,i,u)}else o.current=null}function sd(n,i,o){try{o()}catch(u){En(n,i,u)}}var Lm=!1;function Fv(n,i){if(xu=cr,n=up(),cu(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var f=u.anchorOffset,m=u.focusNode;u=u.focusOffset;try{o.nodeType,m.nodeType}catch{o=null;break e}var C=0,z=-1,Y=-1,pe=0,Ce=0,Ne=n,Ae=null;t:for(;;){for(var st;Ne!==o||f!==0&&Ne.nodeType!==3||(z=C+f),Ne!==m||u!==0&&Ne.nodeType!==3||(Y=C+u),Ne.nodeType===3&&(C+=Ne.nodeValue.length),(st=Ne.firstChild)!==null;)Ae=Ne,Ne=st;for(;;){if(Ne===n)break t;if(Ae===o&&++pe===f&&(z=C),Ae===m&&++Ce===u&&(Y=C),(st=Ne.nextSibling)!==null)break;Ne=Ae,Ae=Ne.parentNode}Ne=st}o=z===-1||Y===-1?null:{start:z,end:Y}}else o=null}o=o||{start:0,end:0}}else o=null;for(vu={focusedElem:n,selectionRange:o},cr=!1,dt=i;dt!==null;)if(i=dt,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,dt=n;else for(;dt!==null;){i=dt;try{var ft=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(ft!==null){var ht=ft.memoizedProps,Tn=ft.memoizedState,ae=i.stateNode,J=ae.getSnapshotBeforeUpdate(i.elementType===i.type?ht:Yi(i.type,ht),Tn);ae.__reactInternalSnapshotBeforeUpdate=J}break;case 3:var ce=i.stateNode.containerInfo;ce.nodeType===1?ce.textContent="":ce.nodeType===9&&ce.documentElement&&ce.removeChild(ce.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Fe){En(i,i.return,Fe)}if(n=i.sibling,n!==null){n.return=i.return,dt=n;break}dt=i.return}return ft=Lm,Lm=!1,ft}function Mo(n,i,o){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var f=u=u.next;do{if((f.tag&n)===n){var m=f.destroy;f.destroy=void 0,m!==void 0&&sd(i,o,m)}f=f.next}while(f!==u)}}function Ul(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var u=o.create;o.destroy=u()}o=o.next}while(o!==i)}}function ad(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function Dm(n){var i=n.alternate;i!==null&&(n.alternate=null,Dm(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[ur],delete i[uo],delete i[Mu],delete i[vv],delete i[_v])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Im(n){return n.tag===5||n.tag===3||n.tag===4}function Um(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Im(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function od(n,i,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=fl));else if(u!==4&&(n=n.child,n!==null))for(od(n,i,o),n=n.sibling;n!==null;)od(n,i,o),n=n.sibling}function ld(n,i,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(ld(n,i,o),n=n.sibling;n!==null;)ld(n,i,o),n=n.sibling}var Wn=null,$i=!1;function is(n,i,o){for(o=o.child;o!==null;)Fm(n,i,o),o=o.sibling}function Fm(n,i,o){if(Ee&&typeof Ee.onCommitFiberUnmount=="function")try{Ee.onCommitFiberUnmount(K,o)}catch{}switch(o.tag){case 5:Jn||_a(o,i);case 6:var u=Wn,f=$i;Wn=null,is(n,i,o),Wn=u,$i=f,Wn!==null&&($i?(n=Wn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):Wn.removeChild(o.stateNode));break;case 18:Wn!==null&&($i?(n=Wn,o=o.stateNode,n.nodeType===8?Su(n.parentNode,o):n.nodeType===1&&Su(n,o),gn(n)):Su(Wn,o.stateNode));break;case 4:u=Wn,f=$i,Wn=o.stateNode.containerInfo,$i=!0,is(n,i,o),Wn=u,$i=f;break;case 0:case 11:case 14:case 15:if(!Jn&&(u=o.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){f=u=u.next;do{var m=f,C=m.destroy;m=m.tag,C!==void 0&&((m&2)!==0||(m&4)!==0)&&sd(o,i,C),f=f.next}while(f!==u)}is(n,i,o);break;case 1:if(!Jn&&(_a(o,i),u=o.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=o.memoizedProps,u.state=o.memoizedState,u.componentWillUnmount()}catch(z){En(o,i,z)}is(n,i,o);break;case 21:is(n,i,o);break;case 22:o.mode&1?(Jn=(u=Jn)||o.memoizedState!==null,is(n,i,o),Jn=u):is(n,i,o);break;default:is(n,i,o)}}function Om(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new Uv),i.forEach(function(u){var f=Xv.bind(null,n,u);o.has(u)||(o.add(u),u.then(f,f))})}}function qi(n,i){var o=i.deletions;if(o!==null)for(var u=0;u<o.length;u++){var f=o[u];try{var m=n,C=i,z=C;e:for(;z!==null;){switch(z.tag){case 5:Wn=z.stateNode,$i=!1;break e;case 3:Wn=z.stateNode.containerInfo,$i=!0;break e;case 4:Wn=z.stateNode.containerInfo,$i=!0;break e}z=z.return}if(Wn===null)throw Error(t(160));Fm(m,C,f),Wn=null,$i=!1;var Y=f.alternate;Y!==null&&(Y.return=null),f.return=null}catch(pe){En(f,i,pe)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)km(i,n),i=i.sibling}function km(n,i){var o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(qi(i,n),hr(n),u&4){try{Mo(3,n,n.return),Ul(3,n)}catch(ht){En(n,n.return,ht)}try{Mo(5,n,n.return)}catch(ht){En(n,n.return,ht)}}break;case 1:qi(i,n),hr(n),u&512&&o!==null&&_a(o,o.return);break;case 5:if(qi(i,n),hr(n),u&512&&o!==null&&_a(o,o.return),n.flags&32){var f=n.stateNode;try{ge(f,"")}catch(ht){En(n,n.return,ht)}}if(u&4&&(f=n.stateNode,f!=null)){var m=n.memoizedProps,C=o!==null?o.memoizedProps:m,z=n.type,Y=n.updateQueue;if(n.updateQueue=null,Y!==null)try{z==="input"&&m.type==="radio"&&m.name!=null&&St(f,m),Be(z,C);var pe=Be(z,m);for(C=0;C<Y.length;C+=2){var Ce=Y[C],Ne=Y[C+1];Ce==="style"?Me(f,Ne):Ce==="dangerouslySetInnerHTML"?oe(f,Ne):Ce==="children"?ge(f,Ne):D(f,Ce,Ne,pe)}switch(z){case"input":tn(f,m);break;case"textarea":nn(f,m);break;case"select":var Ae=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!m.multiple;var st=m.value;st!=null?It(f,!!m.multiple,st,!1):Ae!==!!m.multiple&&(m.defaultValue!=null?It(f,!!m.multiple,m.defaultValue,!0):It(f,!!m.multiple,m.multiple?[]:"",!1))}f[uo]=m}catch(ht){En(n,n.return,ht)}}break;case 6:if(qi(i,n),hr(n),u&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,m=n.memoizedProps;try{f.nodeValue=m}catch(ht){En(n,n.return,ht)}}break;case 3:if(qi(i,n),hr(n),u&4&&o!==null&&o.memoizedState.isDehydrated)try{gn(i.containerInfo)}catch(ht){En(n,n.return,ht)}break;case 4:qi(i,n),hr(n);break;case 13:qi(i,n),hr(n),f=n.child,f.flags&8192&&(m=f.memoizedState!==null,f.stateNode.isHidden=m,!m||f.alternate!==null&&f.alternate.memoizedState!==null||(dd=de())),u&4&&Om(n);break;case 22:if(Ce=o!==null&&o.memoizedState!==null,n.mode&1?(Jn=(pe=Jn)||Ce,qi(i,n),Jn=pe):qi(i,n),hr(n),u&8192){if(pe=n.memoizedState!==null,(n.stateNode.isHidden=pe)&&!Ce&&(n.mode&1)!==0)for(dt=n,Ce=n.child;Ce!==null;){for(Ne=dt=Ce;dt!==null;){switch(Ae=dt,st=Ae.child,Ae.tag){case 0:case 11:case 14:case 15:Mo(4,Ae,Ae.return);break;case 1:_a(Ae,Ae.return);var ft=Ae.stateNode;if(typeof ft.componentWillUnmount=="function"){u=Ae,o=Ae.return;try{i=u,ft.props=i.memoizedProps,ft.state=i.memoizedState,ft.componentWillUnmount()}catch(ht){En(u,o,ht)}}break;case 5:_a(Ae,Ae.return);break;case 22:if(Ae.memoizedState!==null){Vm(Ne);continue}}st!==null?(st.return=Ae,dt=st):Vm(Ne)}Ce=Ce.sibling}e:for(Ce=null,Ne=n;;){if(Ne.tag===5){if(Ce===null){Ce=Ne;try{f=Ne.stateNode,pe?(m=f.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(z=Ne.stateNode,Y=Ne.memoizedProps.style,C=Y!=null&&Y.hasOwnProperty("display")?Y.display:null,z.style.display=ye("display",C))}catch(ht){En(n,n.return,ht)}}}else if(Ne.tag===6){if(Ce===null)try{Ne.stateNode.nodeValue=pe?"":Ne.memoizedProps}catch(ht){En(n,n.return,ht)}}else if((Ne.tag!==22&&Ne.tag!==23||Ne.memoizedState===null||Ne===n)&&Ne.child!==null){Ne.child.return=Ne,Ne=Ne.child;continue}if(Ne===n)break e;for(;Ne.sibling===null;){if(Ne.return===null||Ne.return===n)break e;Ce===Ne&&(Ce=null),Ne=Ne.return}Ce===Ne&&(Ce=null),Ne.sibling.return=Ne.return,Ne=Ne.sibling}}break;case 19:qi(i,n),hr(n),u&4&&Om(n);break;case 21:break;default:qi(i,n),hr(n)}}function hr(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(Im(o)){var u=o;break e}o=o.return}throw Error(t(160))}switch(u.tag){case 5:var f=u.stateNode;u.flags&32&&(ge(f,""),u.flags&=-33);var m=Um(n);ld(n,m,f);break;case 3:case 4:var C=u.stateNode.containerInfo,z=Um(n);od(n,z,C);break;default:throw Error(t(161))}}catch(Y){En(n,n.return,Y)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Ov(n,i,o){dt=n,zm(n)}function zm(n,i,o){for(var u=(n.mode&1)!==0;dt!==null;){var f=dt,m=f.child;if(f.tag===22&&u){var C=f.memoizedState!==null||Il;if(!C){var z=f.alternate,Y=z!==null&&z.memoizedState!==null||Jn;z=Il;var pe=Jn;if(Il=C,(Jn=Y)&&!pe)for(dt=f;dt!==null;)C=dt,Y=C.child,C.tag===22&&C.memoizedState!==null?Hm(f):Y!==null?(Y.return=C,dt=Y):Hm(f);for(;m!==null;)dt=m,zm(m),m=m.sibling;dt=f,Il=z,Jn=pe}Bm(n)}else(f.subtreeFlags&8772)!==0&&m!==null?(m.return=f,dt=m):Bm(n)}}function Bm(n){for(;dt!==null;){var i=dt;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Jn||Ul(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!Jn)if(o===null)u.componentDidMount();else{var f=i.elementType===i.type?o.memoizedProps:Yi(i.type,o.memoizedProps);u.componentDidUpdate(f,o.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&Vp(i,m,u);break;case 3:var C=i.updateQueue;if(C!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}Vp(i,C,o)}break;case 5:var z=i.stateNode;if(o===null&&i.flags&4){o=z;var Y=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":Y.autoFocus&&o.focus();break;case"img":Y.src&&(o.src=Y.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var pe=i.alternate;if(pe!==null){var Ce=pe.memoizedState;if(Ce!==null){var Ne=Ce.dehydrated;Ne!==null&&gn(Ne)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Jn||i.flags&512&&ad(i)}catch(Ae){En(i,i.return,Ae)}}if(i===n){dt=null;break}if(o=i.sibling,o!==null){o.return=i.return,dt=o;break}dt=i.return}}function Vm(n){for(;dt!==null;){var i=dt;if(i===n){dt=null;break}var o=i.sibling;if(o!==null){o.return=i.return,dt=o;break}dt=i.return}}function Hm(n){for(;dt!==null;){var i=dt;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Ul(4,i)}catch(Y){En(i,o,Y)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var f=i.return;try{u.componentDidMount()}catch(Y){En(i,f,Y)}}var m=i.return;try{ad(i)}catch(Y){En(i,m,Y)}break;case 5:var C=i.return;try{ad(i)}catch(Y){En(i,C,Y)}}}catch(Y){En(i,i.return,Y)}if(i===n){dt=null;break}var z=i.sibling;if(z!==null){z.return=i.return,dt=z;break}dt=i.return}}var kv=Math.ceil,Fl=T.ReactCurrentDispatcher,cd=T.ReactCurrentOwner,Fi=T.ReactCurrentBatchConfig,Yt=0,Bn=null,An=null,Xn=0,Ei=0,ya=Jr(0),Ln=0,wo=null,Os=0,Ol=0,ud=0,Eo=null,hi=null,dd=0,Sa=1/0,Dr=null,kl=!1,fd=null,rs=null,zl=!1,ss=null,Bl=0,bo=0,hd=null,Vl=-1,Hl=0;function ai(){return(Yt&6)!==0?de():Vl!==-1?Vl:Vl=de()}function as(n){return(n.mode&1)===0?1:(Yt&2)!==0&&Xn!==0?Xn&-Xn:Sv.transition!==null?(Hl===0&&(Hl=nt()),Hl):(n=Ft,n!==0||(n=window.event,n=n===void 0?16:Wh(n.type)),n)}function Zi(n,i,o,u){if(50<bo)throw bo=0,hd=null,Error(t(185));Nt(n,o,u),((Yt&2)===0||n!==Bn)&&(n===Bn&&((Yt&2)===0&&(Ol|=o),Ln===4&&os(n,Xn)),pi(n,u),o===1&&Yt===0&&(i.mode&1)===0&&(Sa=de()+500,gl&&es()))}function pi(n,i){var o=n.callbackNode;Wt(n,i);var u=Vt(n,n===Bn?Xn:0);if(u===0)o!==null&&pt(o),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(o!=null&&pt(o),i===1)n.tag===0?yv(Wm.bind(null,n)):Rp(Wm.bind(null,n)),gv(function(){(Yt&6)===0&&es()}),o=null;else{switch(Ni(u)){case 1:o=Le;break;case 4:o=A;break;case 16:o=O;break;case 536870912:o=j;break;default:o=O}o=Jm(o,Gm.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function Gm(n,i){if(Vl=-1,Hl=0,(Yt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(Ma()&&n.callbackNode!==o)return null;var u=Vt(n,n===Bn?Xn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=Gl(n,u);else{i=u;var f=Yt;Yt|=2;var m=jm();(Bn!==n||Xn!==i)&&(Dr=null,Sa=de()+500,zs(n,i));do try{Vv();break}catch(z){Xm(n,z)}while(!0);Nu(),Fl.current=m,Yt=f,An!==null?i=0:(Bn=null,Xn=0,i=Ln)}if(i!==0){if(i===2&&(f=Mn(n),f!==0&&(u=f,i=pd(n,f))),i===1)throw o=wo,zs(n,0),os(n,u),pi(n,de()),o;if(i===6)os(n,u);else{if(f=n.current.alternate,(u&30)===0&&!zv(f)&&(i=Gl(n,u),i===2&&(m=Mn(n),m!==0&&(u=m,i=pd(n,m))),i===1))throw o=wo,zs(n,0),os(n,u),pi(n,de()),o;switch(n.finishedWork=f,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:Bs(n,hi,Dr);break;case 3:if(os(n,u),(u&130023424)===u&&(i=dd+500-de(),10<i)){if(Vt(n,0)!==0)break;if(f=n.suspendedLanes,(f&u)!==u){ai(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=yu(Bs.bind(null,n,hi,Dr),i);break}Bs(n,hi,Dr);break;case 4:if(os(n,u),(u&4194240)===u)break;for(i=n.eventTimes,f=-1;0<u;){var C=31-be(u);m=1<<C,C=i[C],C>f&&(f=C),u&=~m}if(u=f,u=de()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*kv(u/1960))-u,10<u){n.timeoutHandle=yu(Bs.bind(null,n,hi,Dr),u);break}Bs(n,hi,Dr);break;case 5:Bs(n,hi,Dr);break;default:throw Error(t(329))}}}return pi(n,de()),n.callbackNode===o?Gm.bind(null,n):null}function pd(n,i){var o=Eo;return n.current.memoizedState.isDehydrated&&(zs(n,i).flags|=256),n=Gl(n,i),n!==2&&(i=hi,hi=o,i!==null&&md(i)),n}function md(n){hi===null?hi=n:hi.push.apply(hi,n)}function zv(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var u=0;u<o.length;u++){var f=o[u],m=f.getSnapshot;f=f.value;try{if(!Xi(m(),f))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function os(n,i){for(i&=~ud,i&=~Ol,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-be(i),u=1<<o;n[o]=-1,i&=~u}}function Wm(n){if((Yt&6)!==0)throw Error(t(327));Ma();var i=Vt(n,0);if((i&1)===0)return pi(n,de()),null;var o=Gl(n,i);if(n.tag!==0&&o===2){var u=Mn(n);u!==0&&(i=u,o=pd(n,u))}if(o===1)throw o=wo,zs(n,0),os(n,i),pi(n,de()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Bs(n,hi,Dr),pi(n,de()),null}function gd(n,i){var o=Yt;Yt|=1;try{return n(i)}finally{Yt=o,Yt===0&&(Sa=de()+500,gl&&es())}}function ks(n){ss!==null&&ss.tag===0&&(Yt&6)===0&&Ma();var i=Yt;Yt|=1;var o=Fi.transition,u=Ft;try{if(Fi.transition=null,Ft=1,n)return n()}finally{Ft=u,Fi.transition=o,Yt=i,(Yt&6)===0&&es()}}function xd(){Ei=ya.current,fn(ya)}function zs(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,mv(o)),An!==null)for(o=An.return;o!==null;){var u=o;switch(Tu(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&pl();break;case 3:xa(),fn(ui),fn(qn),zu();break;case 5:Ou(u);break;case 4:xa();break;case 13:fn(xn);break;case 19:fn(xn);break;case 10:Lu(u.type._context);break;case 22:case 23:xd()}o=o.return}if(Bn=n,An=n=ls(n.current,null),Xn=Ei=i,Ln=0,wo=null,ud=Ol=Os=0,hi=Eo=null,Is!==null){for(i=0;i<Is.length;i++)if(o=Is[i],u=o.interleaved,u!==null){o.interleaved=null;var f=u.next,m=o.pending;if(m!==null){var C=m.next;m.next=f,u.next=C}o.pending=u}Is=null}return n}function Xm(n,i){do{var o=An;try{if(Nu(),Tl.current=Pl,Al){for(var u=vn.memoizedState;u!==null;){var f=u.queue;f!==null&&(f.pending=null),u=u.next}Al=!1}if(Fs=0,zn=Nn=vn=null,xo=!1,vo=0,cd.current=null,o===null||o.return===null){Ln=1,wo=i,An=null;break}e:{var m=n,C=o.return,z=o,Y=i;if(i=Xn,z.flags|=32768,Y!==null&&typeof Y=="object"&&typeof Y.then=="function"){var pe=Y,Ce=z,Ne=Ce.tag;if((Ce.mode&1)===0&&(Ne===0||Ne===11||Ne===15)){var Ae=Ce.alternate;Ae?(Ce.updateQueue=Ae.updateQueue,Ce.memoizedState=Ae.memoizedState,Ce.lanes=Ae.lanes):(Ce.updateQueue=null,Ce.memoizedState=null)}var st=gm(C);if(st!==null){st.flags&=-257,xm(st,C,z,m,i),st.mode&1&&mm(m,pe,i),i=st,Y=pe;var ft=i.updateQueue;if(ft===null){var ht=new Set;ht.add(Y),i.updateQueue=ht}else ft.add(Y);break e}else{if((i&1)===0){mm(m,pe,i),vd();break e}Y=Error(t(426))}}else if(hn&&z.mode&1){var Tn=gm(C);if(Tn!==null){(Tn.flags&65536)===0&&(Tn.flags|=256),xm(Tn,C,z,m,i),Ru(va(Y,z));break e}}m=Y=va(Y,z),Ln!==4&&(Ln=2),Eo===null?Eo=[m]:Eo.push(m),m=C;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var ae=hm(m,Y,i);Bp(m,ae);break e;case 1:z=Y;var J=m.type,ce=m.stateNode;if((m.flags&128)===0&&(typeof J.getDerivedStateFromError=="function"||ce!==null&&typeof ce.componentDidCatch=="function"&&(rs===null||!rs.has(ce)))){m.flags|=65536,i&=-i,m.lanes|=i;var Fe=pm(m,z,i);Bp(m,Fe);break e}}m=m.return}while(m!==null)}$m(o)}catch(mt){i=mt,An===o&&o!==null&&(An=o=o.return);continue}break}while(!0)}function jm(){var n=Fl.current;return Fl.current=Pl,n===null?Pl:n}function vd(){(Ln===0||Ln===3||Ln===2)&&(Ln=4),Bn===null||(Os&268435455)===0&&(Ol&268435455)===0||os(Bn,Xn)}function Gl(n,i){var o=Yt;Yt|=2;var u=jm();(Bn!==n||Xn!==i)&&(Dr=null,zs(n,i));do try{Bv();break}catch(f){Xm(n,f)}while(!0);if(Nu(),Yt=o,Fl.current=u,An!==null)throw Error(t(261));return Bn=null,Xn=0,Ln}function Bv(){for(;An!==null;)Ym(An)}function Vv(){for(;An!==null&&!ut();)Ym(An)}function Ym(n){var i=Km(n.alternate,n,Ei);n.memoizedProps=n.pendingProps,i===null?$m(n):An=i,cd.current=null}function $m(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=Dv(o,i,Ei),o!==null){An=o;return}}else{if(o=Iv(o,i),o!==null){o.flags&=32767,An=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Ln=6,An=null;return}}if(i=i.sibling,i!==null){An=i;return}An=i=n}while(i!==null);Ln===0&&(Ln=5)}function Bs(n,i,o){var u=Ft,f=Fi.transition;try{Fi.transition=null,Ft=1,Hv(n,i,o,u)}finally{Fi.transition=f,Ft=u}return null}function Hv(n,i,o,u){do Ma();while(ss!==null);if((Yt&6)!==0)throw Error(t(327));o=n.finishedWork;var f=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=o.lanes|o.childLanes;if(kn(n,m),n===Bn&&(An=Bn=null,Xn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||zl||(zl=!0,Jm(O,function(){return Ma(),null})),m=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||m){m=Fi.transition,Fi.transition=null;var C=Ft;Ft=1;var z=Yt;Yt|=4,cd.current=null,Fv(n,o),km(o,n),lv(vu),cr=!!xu,vu=xu=null,n.current=o,Ov(o),ie(),Yt=z,Ft=C,Fi.transition=m}else n.current=o;if(zl&&(zl=!1,ss=n,Bl=f),m=n.pendingLanes,m===0&&(rs=null),De(o.stateNode),pi(n,de()),i!==null)for(u=n.onRecoverableError,o=0;o<i.length;o++)f=i[o],u(f.value,{componentStack:f.stack,digest:f.digest});if(kl)throw kl=!1,n=fd,fd=null,n;return(Bl&1)!==0&&n.tag!==0&&Ma(),m=n.pendingLanes,(m&1)!==0?n===hd?bo++:(bo=0,hd=n):bo=0,es(),null}function Ma(){if(ss!==null){var n=Ni(Bl),i=Fi.transition,o=Ft;try{if(Fi.transition=null,Ft=16>n?16:n,ss===null)var u=!1;else{if(n=ss,ss=null,Bl=0,(Yt&6)!==0)throw Error(t(331));var f=Yt;for(Yt|=4,dt=n.current;dt!==null;){var m=dt,C=m.child;if((dt.flags&16)!==0){var z=m.deletions;if(z!==null){for(var Y=0;Y<z.length;Y++){var pe=z[Y];for(dt=pe;dt!==null;){var Ce=dt;switch(Ce.tag){case 0:case 11:case 15:Mo(8,Ce,m)}var Ne=Ce.child;if(Ne!==null)Ne.return=Ce,dt=Ne;else for(;dt!==null;){Ce=dt;var Ae=Ce.sibling,st=Ce.return;if(Dm(Ce),Ce===pe){dt=null;break}if(Ae!==null){Ae.return=st,dt=Ae;break}dt=st}}}var ft=m.alternate;if(ft!==null){var ht=ft.child;if(ht!==null){ft.child=null;do{var Tn=ht.sibling;ht.sibling=null,ht=Tn}while(ht!==null)}}dt=m}}if((m.subtreeFlags&2064)!==0&&C!==null)C.return=m,dt=C;else e:for(;dt!==null;){if(m=dt,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Mo(9,m,m.return)}var ae=m.sibling;if(ae!==null){ae.return=m.return,dt=ae;break e}dt=m.return}}var J=n.current;for(dt=J;dt!==null;){C=dt;var ce=C.child;if((C.subtreeFlags&2064)!==0&&ce!==null)ce.return=C,dt=ce;else e:for(C=J;dt!==null;){if(z=dt,(z.flags&2048)!==0)try{switch(z.tag){case 0:case 11:case 15:Ul(9,z)}}catch(mt){En(z,z.return,mt)}if(z===C){dt=null;break e}var Fe=z.sibling;if(Fe!==null){Fe.return=z.return,dt=Fe;break e}dt=z.return}}if(Yt=f,es(),Ee&&typeof Ee.onPostCommitFiberRoot=="function")try{Ee.onPostCommitFiberRoot(K,n)}catch{}u=!0}return u}finally{Ft=o,Fi.transition=i}}return!1}function qm(n,i,o){i=va(o,i),i=hm(n,i,1),n=ns(n,i,1),i=ai(),n!==null&&(Nt(n,1,i),pi(n,i))}function En(n,i,o){if(n.tag===3)qm(n,n,o);else for(;i!==null;){if(i.tag===3){qm(i,n,o);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(rs===null||!rs.has(u))){n=va(o,n),n=pm(i,n,1),i=ns(i,n,1),n=ai(),i!==null&&(Nt(i,1,n),pi(i,n));break}}i=i.return}}function Gv(n,i,o){var u=n.pingCache;u!==null&&u.delete(i),i=ai(),n.pingedLanes|=n.suspendedLanes&o,Bn===n&&(Xn&o)===o&&(Ln===4||Ln===3&&(Xn&130023424)===Xn&&500>de()-dd?zs(n,0):ud|=o),pi(n,i)}function Zm(n,i){i===0&&((n.mode&1)===0?i=1:(i=et,et<<=1,(et&130023424)===0&&(et=4194304)));var o=ai();n=Pr(n,i),n!==null&&(Nt(n,i,o),pi(n,o))}function Wv(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),Zm(n,o)}function Xv(n,i){var o=0;switch(n.tag){case 13:var u=n.stateNode,f=n.memoizedState;f!==null&&(o=f.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),Zm(n,o)}var Km;Km=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||ui.current)fi=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return fi=!1,Lv(n,i,o);fi=(n.flags&131072)!==0}else fi=!1,hn&&(i.flags&1048576)!==0&&Pp(i,vl,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;Dl(n,i),n=i.pendingProps;var f=ua(i,qn.current);ga(i,o),f=Hu(null,i,u,n,f,o);var m=Gu();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,di(u)?(m=!0,ml(i)):m=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Uu(i),f.updater=Nl,i.stateNode=f,f._reactInternals=i,qu(i,u,n,o),i=Qu(null,i,u,!0,m,o)):(i.tag=0,hn&&m&&bu(i),si(null,i,f,o),i=i.child),i;case 16:u=i.elementType;e:{switch(Dl(n,i),n=i.pendingProps,f=u._init,u=f(u._payload),i.type=u,f=i.tag=Yv(u),n=Yi(u,n),f){case 0:i=Ju(null,i,u,n,o);break e;case 1:i=wm(null,i,u,n,o);break e;case 11:i=vm(null,i,u,n,o);break e;case 14:i=_m(null,i,u,Yi(u.type,n),o);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Yi(u,f),Ju(n,i,u,f,o);case 1:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Yi(u,f),wm(n,i,u,f,o);case 3:e:{if(Em(i),n===null)throw Error(t(387));u=i.pendingProps,m=i.memoizedState,f=m.element,zp(n,i),El(i,u,null,o);var C=i.memoizedState;if(u=C.element,m.isDehydrated)if(m={element:u,isDehydrated:!1,cache:C.cache,pendingSuspenseBoundaries:C.pendingSuspenseBoundaries,transitions:C.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){f=va(Error(t(423)),i),i=bm(n,i,u,o,f);break e}else if(u!==f){f=va(Error(t(424)),i),i=bm(n,i,u,o,f);break e}else for(wi=Kr(i.stateNode.containerInfo.firstChild),Mi=i,hn=!0,ji=null,o=Op(i,null,u,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(ha(),u===f){i=Lr(n,i,o);break e}si(n,i,u,o)}i=i.child}return i;case 5:return Hp(i),n===null&&Cu(i),u=i.type,f=i.pendingProps,m=n!==null?n.memoizedProps:null,C=f.children,_u(u,f)?C=null:m!==null&&_u(u,m)&&(i.flags|=32),Mm(n,i),si(n,i,C,o),i.child;case 6:return n===null&&Cu(i),null;case 13:return Tm(n,i,o);case 4:return Fu(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=pa(i,null,u,o):si(n,i,u,o),i.child;case 11:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Yi(u,f),vm(n,i,u,f,o);case 7:return si(n,i,i.pendingProps,o),i.child;case 8:return si(n,i,i.pendingProps.children,o),i.child;case 12:return si(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(u=i.type._context,f=i.pendingProps,m=i.memoizedProps,C=f.value,cn(Sl,u._currentValue),u._currentValue=C,m!==null)if(Xi(m.value,C)){if(m.children===f.children&&!ui.current){i=Lr(n,i,o);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var z=m.dependencies;if(z!==null){C=m.child;for(var Y=z.firstContext;Y!==null;){if(Y.context===u){if(m.tag===1){Y=Nr(-1,o&-o),Y.tag=2;var pe=m.updateQueue;if(pe!==null){pe=pe.shared;var Ce=pe.pending;Ce===null?Y.next=Y:(Y.next=Ce.next,Ce.next=Y),pe.pending=Y}}m.lanes|=o,Y=m.alternate,Y!==null&&(Y.lanes|=o),Du(m.return,o,i),z.lanes|=o;break}Y=Y.next}}else if(m.tag===10)C=m.type===i.type?null:m.child;else if(m.tag===18){if(C=m.return,C===null)throw Error(t(341));C.lanes|=o,z=C.alternate,z!==null&&(z.lanes|=o),Du(C,o,i),C=m.sibling}else C=m.child;if(C!==null)C.return=m;else for(C=m;C!==null;){if(C===i){C=null;break}if(m=C.sibling,m!==null){m.return=C.return,C=m;break}C=C.return}m=C}si(n,i,f.children,o),i=i.child}return i;case 9:return f=i.type,u=i.pendingProps.children,ga(i,o),f=Ii(f),u=u(f),i.flags|=1,si(n,i,u,o),i.child;case 14:return u=i.type,f=Yi(u,i.pendingProps),f=Yi(u.type,f),_m(n,i,u,f,o);case 15:return ym(n,i,i.type,i.pendingProps,o);case 17:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Yi(u,f),Dl(n,i),i.tag=1,di(u)?(n=!0,ml(i)):n=!1,ga(i,o),dm(i,u,f),qu(i,u,f,o),Qu(null,i,u,!0,n,o);case 19:return Cm(n,i,o);case 22:return Sm(n,i,o)}throw Error(t(156,i.tag))};function Jm(n,i){return We(n,i)}function jv(n,i,o,u){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Oi(n,i,o,u){return new jv(n,i,o,u)}function _d(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Yv(n){if(typeof n=="function")return _d(n)?1:0;if(n!=null){if(n=n.$$typeof,n===q)return 11;if(n===te)return 14}return 2}function ls(n,i){var o=n.alternate;return o===null?(o=Oi(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function Wl(n,i,o,u,f,m){var C=2;if(u=n,typeof n=="function")_d(n)&&(C=1);else if(typeof n=="string")C=5;else e:switch(n){case k:return Vs(o.children,f,m,i);case b:C=8,f|=8;break;case N:return n=Oi(12,o,i,f|2),n.elementType=N,n.lanes=m,n;case he:return n=Oi(13,o,i,f),n.elementType=he,n.lanes=m,n;case xe:return n=Oi(19,o,i,f),n.elementType=xe,n.lanes=m,n;case re:return Xl(o,f,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case B:C=10;break e;case H:C=9;break e;case q:C=11;break e;case te:C=14;break e;case ve:C=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=Oi(C,o,i,f),i.elementType=n,i.type=u,i.lanes=m,i}function Vs(n,i,o,u){return n=Oi(7,n,u,i),n.lanes=o,n}function Xl(n,i,o,u){return n=Oi(22,n,u,i),n.elementType=re,n.lanes=o,n.stateNode={isHidden:!1},n}function yd(n,i,o){return n=Oi(6,n,null,i),n.lanes=o,n}function Sd(n,i,o){return i=Oi(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function $v(n,i,o,u,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=mn(0),this.expirationTimes=mn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mn(0),this.identifierPrefix=u,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Md(n,i,o,u,f,m,C,z,Y){return n=new $v(n,i,o,z,Y),i===1?(i=1,m===!0&&(i|=8)):i=0,m=Oi(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:u,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Uu(m),n}function qv(n,i,o){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:L,key:u==null?null:""+u,children:n,containerInfo:i,implementation:o}}function Qm(n){if(!n)return Qr;n=n._reactInternals;e:{if(Sn(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(di(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(di(o))return Ap(n,o,i)}return i}function e0(n,i,o,u,f,m,C,z,Y){return n=Md(o,u,!0,n,f,m,C,z,Y),n.context=Qm(null),o=n.current,u=ai(),f=as(o),m=Nr(u,f),m.callback=i??null,ns(o,m,f),n.current.lanes=f,Nt(n,f,u),pi(n,u),n}function jl(n,i,o,u){var f=i.current,m=ai(),C=as(f);return o=Qm(o),i.context===null?i.context=o:i.pendingContext=o,i=Nr(m,C),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=ns(f,i,C),n!==null&&(Zi(n,f,C,m),wl(n,f,C)),C}function Yl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function t0(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function wd(n,i){t0(n,i),(n=n.alternate)&&t0(n,i)}function Zv(){return null}var n0=typeof reportError=="function"?reportError:function(n){console.error(n)};function Ed(n){this._internalRoot=n}$l.prototype.render=Ed.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));jl(n,i,null,null)},$l.prototype.unmount=Ed.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;ks(function(){jl(null,n,null,null)}),i[Tr]=null}};function $l(n){this._internalRoot=n}$l.prototype.unstable_scheduleHydration=function(n){if(n){var i=At();n={blockedOn:null,target:n,priority:i};for(var o=0;o<yi.length&&i!==0&&i<yi[o].priority;o++);yi.splice(o,0,n),o===0&&Ja(n)}};function bd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ql(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function i0(){}function Kv(n,i,o,u,f){if(f){if(typeof u=="function"){var m=u;u=function(){var pe=Yl(C);m.call(pe)}}var C=e0(i,u,n,0,null,!1,!1,"",i0);return n._reactRootContainer=C,n[Tr]=C.current,lo(n.nodeType===8?n.parentNode:n),ks(),C}for(;f=n.lastChild;)n.removeChild(f);if(typeof u=="function"){var z=u;u=function(){var pe=Yl(Y);z.call(pe)}}var Y=Md(n,0,!1,null,null,!1,!1,"",i0);return n._reactRootContainer=Y,n[Tr]=Y.current,lo(n.nodeType===8?n.parentNode:n),ks(function(){jl(i,Y,o,u)}),Y}function Zl(n,i,o,u,f){var m=o._reactRootContainer;if(m){var C=m;if(typeof f=="function"){var z=f;f=function(){var Y=Yl(C);z.call(Y)}}jl(i,C,n,f)}else C=Kv(o,i,n,f,u);return Yl(C)}Xt=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=wt(i.pendingLanes);o!==0&&(ri(i,o|1),pi(i,de()),(Yt&6)===0&&(Sa=de()+500,es()))}break;case 13:ks(function(){var u=Pr(n,1);if(u!==null){var f=ai();Zi(u,n,1,f)}}),wd(n,1)}},rn=function(n){if(n.tag===13){var i=Pr(n,134217728);if(i!==null){var o=ai();Zi(i,n,134217728,o)}wd(n,134217728)}},vi=function(n){if(n.tag===13){var i=as(n),o=Pr(n,i);if(o!==null){var u=ai();Zi(o,n,i,u)}wd(n,i)}},At=function(){return Ft},$n=function(n,i){var o=Ft;try{return Ft=n,i()}finally{Ft=o}},Ye=function(n,i,o){switch(i){case"input":if(tn(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var u=o[i];if(u!==n&&u.form===n.form){var f=hl(u);if(!f)throw Error(t(90));Gt(u),tn(u,f)}}}break;case"textarea":nn(n,o);break;case"select":i=o.value,i!=null&&It(n,!!o.multiple,i,!1)}},He=gd,we=ks;var Jv={usingClientEntryPoint:!1,Events:[fo,la,hl,Se,ze,gd]},To={findFiberByHostInstance:Ps,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Qv={bundleType:To.bundleType,version:To.version,rendererPackageName:To.rendererPackageName,rendererConfig:To.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:T.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=X(n),n===null?null:n.stateNode},findFiberByHostInstance:To.findFiberByHostInstance||Zv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Kl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Kl.isDisabled&&Kl.supportsFiber)try{K=Kl.inject(Qv),Ee=Kl}catch{}}return mi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Jv,mi.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!bd(i))throw Error(t(200));return qv(n,i,null,o)},mi.createRoot=function(n,i){if(!bd(n))throw Error(t(299));var o=!1,u="",f=n0;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Md(n,1,!1,null,null,o,!1,u,f),n[Tr]=i.current,lo(n.nodeType===8?n.parentNode:n),new Ed(i)},mi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=X(i),n=n===null?null:n.stateNode,n},mi.flushSync=function(n){return ks(n)},mi.hydrate=function(n,i,o){if(!ql(i))throw Error(t(200));return Zl(null,n,i,!0,o)},mi.hydrateRoot=function(n,i,o){if(!bd(n))throw Error(t(405));var u=o!=null&&o.hydratedSources||null,f=!1,m="",C=n0;if(o!=null&&(o.unstable_strictMode===!0&&(f=!0),o.identifierPrefix!==void 0&&(m=o.identifierPrefix),o.onRecoverableError!==void 0&&(C=o.onRecoverableError)),i=e0(i,null,n,1,o??null,f,!1,m,C),n[Tr]=i.current,lo(n),u)for(n=0;n<u.length;n++)o=u[n],f=o._getVersion,f=f(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,f]:i.mutableSourceEagerHydrationData.push(o,f);return new $l(i)},mi.render=function(n,i,o){if(!ql(i))throw Error(t(200));return Zl(null,n,i,!1,o)},mi.unmountComponentAtNode=function(n){if(!ql(n))throw Error(t(40));return n._reactRootContainer?(ks(function(){Zl(null,null,n,!1,function(){n._reactRootContainer=null,n[Tr]=null})}),!0):!1},mi.unstable_batchedUpdates=gd,mi.unstable_renderSubtreeIntoContainer=function(n,i,o,u){if(!ql(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Zl(n,i,o,!1,u)},mi.version="18.3.1-next-f1338f8080-20240426",mi}var d0;function o_(){if(d0)return Cd.exports;d0=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Cd.exports=a_(),Cd.exports}var f0;function l_(){if(f0)return Jl;f0=1;var s=o_();return Jl.createRoot=s.createRoot,Jl.hydrateRoot=s.hydrateRoot,Jl}var c_=l_(),Ue=gh();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xh="185",Es={ROTATE:0,DOLLY:1,PAN:2},qs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},u_=0,h0=1,d_=2,Nc=1,Og=2,Uo=3,Gr=0,xi=1,tr=2,Vr=0,za=1,_f=2,p0=3,m0=4,f_=5,js=100,h_=101,p_=102,m_=103,g_=104,x_=200,v_=201,__=202,y_=203,yf=204,Sf=205,S_=206,M_=207,w_=208,E_=209,b_=210,T_=211,A_=212,C_=213,R_=214,Mf=0,wf=1,Ef=2,Ga=3,bf=4,Tf=5,Af=6,Cf=7,Yc=0,P_=1,N_=2,_r=0,vh=1,kg=2,zg=3,Bg=4,Vg=5,Hg=6,Gg=7,Wg=300,Js=301,Wa=302,Nd=303,Ld=304,$c=306,Rf=1e3,Br=1001,Pf=1002,Yn=1003,L_=1004,Ql=1005,ti=1006,Dd=1007,Zs=1008,Ri=1009,Xg=1010,jg=1011,Xo=1012,_h=1013,Sr=1014,xr=1015,Wr=1016,yh=1017,Sh=1018,jo=1020,Yg=35902,$g=35899,qg=1021,Zg=1022,ir=1023,Xr=1026,Ks=1027,Kg=1028,Mh=1029,Qs=1030,wh=1031,Eh=1033,Lc=33776,Dc=33777,Ic=33778,Uc=33779,Nf=35840,Lf=35841,Df=35842,If=35843,Uf=36196,Ff=37492,Of=37496,kf=37488,zf=37489,Oc=37490,Bf=37491,Vf=37808,Hf=37809,Gf=37810,Wf=37811,Xf=37812,jf=37813,Yf=37814,$f=37815,qf=37816,Zf=37817,Kf=37818,Jf=37819,Qf=37820,eh=37821,th=36492,nh=36494,ih=36495,rh=36283,sh=36284,kc=36285,ah=36286,D_=3200,zc=0,I_=1,_s="",Bi="srgb",Bc="srgb-linear",Vc="linear",sn="srgb",wa=7680,g0=519,U_=512,F_=513,O_=514,bh=515,k_=516,z_=517,Th=518,B_=519,x0=35044,v0="300 es",vr=2e3,Yo=2001;function V_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Hc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function H_(){const s=Hc("canvas");return s.style.display="block",s}const _0={};function y0(...s){const e="THREE."+s.shift();console.log(e,...s)}function Jg(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Mt(...s){s=Jg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function jt(...s){s=Jg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ba(...s){const e=s.join(" ");e in _0||(_0[e]=!0,Mt(...s))}function G_(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const W_={[Mf]:wf,[Ef]:Af,[bf]:Cf,[Ga]:Tf,[wf]:Mf,[Af]:Ef,[Cf]:bf,[Tf]:Ga};class Ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const a=r[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,c=a.length;l<c;l++)a[l].call(this,e);e.target=null}}}const Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let S0=1234567;const zo=Math.PI/180,$o=180/Math.PI;function ta(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Qn[s&255]+Qn[s>>8&255]+Qn[s>>16&255]+Qn[s>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[t&63|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[r&255]+Qn[r>>8&255]+Qn[r>>16&255]+Qn[r>>24&255]).toLowerCase()}function zt(s,e,t){return Math.max(e,Math.min(t,s))}function Ah(s,e){return(s%e+e)%e}function X_(s,e,t,r,a){return r+(s-e)*(a-r)/(t-e)}function j_(s,e,t){return s!==e?(t-s)/(e-s):0}function Bo(s,e,t){return(1-t)*s+t*e}function Y_(s,e,t,r){return Bo(s,e,1-Math.exp(-t*r))}function $_(s,e=1){return e-Math.abs(Ah(s,e*2)-e)}function q_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Z_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function K_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function J_(s,e){return s+Math.random()*(e-s)}function Q_(s){return s*(.5-Math.random())}function ey(s){s!==void 0&&(S0=s);let e=S0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ty(s){return s*zo}function ny(s){return s*$o}function iy(s){return(s&s-1)===0&&s!==0}function ry(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function sy(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ay(s,e,t,r,a){const l=Math.cos,c=Math.sin,d=l(t/2),h=c(t/2),p=l((e+r)/2),v=c((e+r)/2),_=l((e-r)/2),g=c((e-r)/2),y=l((r-e)/2),M=c((r-e)/2);switch(a){case"XYX":s.set(d*v,h*_,h*g,d*p);break;case"YZY":s.set(h*g,d*v,h*_,d*p);break;case"ZXZ":s.set(h*_,h*g,d*v,d*p);break;case"XZX":s.set(d*v,h*M,h*y,d*p);break;case"YXY":s.set(h*y,d*v,h*M,d*p);break;case"ZYZ":s.set(h*M,h*y,d*v,d*p);break;default:Mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Oa(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function oi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Fo={DEG2RAD:zo,RAD2DEG:$o,generateUUID:ta,clamp:zt,euclideanModulo:Ah,mapLinear:X_,inverseLerp:j_,lerp:Bo,damp:Y_,pingpong:$_,smoothstep:q_,smootherstep:Z_,randInt:K_,randFloat:J_,randFloatSpread:Q_,seededRandom:ey,degToRad:ty,radToDeg:ny,isPowerOfTwo:iy,ceilPowerOfTwo:ry,floorPowerOfTwo:sy,setQuaternionFromProperEuler:ay,normalize:oi,denormalize:Oa},zh=class zh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(zt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(zt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*a+e.x,this.y=l*a+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zh.prototype.isVector2=!0;let Xe=zh;class bs{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,c,d){let h=r[a+0],p=r[a+1],v=r[a+2],_=r[a+3],g=l[c+0],y=l[c+1],M=l[c+2],R=l[c+3];if(_!==R||h!==g||p!==y||v!==M){let x=h*g+p*y+v*M+_*R;x<0&&(g=-g,y=-y,M=-M,R=-R,x=-x);let S=1-d;if(x<.9995){const P=Math.acos(x),D=Math.sin(P);S=Math.sin(S*P)/D,d=Math.sin(d*P)/D,h=h*S+g*d,p=p*S+y*d,v=v*S+M*d,_=_*S+R*d}else{h=h*S+g*d,p=p*S+y*d,v=v*S+M*d,_=_*S+R*d;const P=1/Math.sqrt(h*h+p*p+v*v+_*_);h*=P,p*=P,v*=P,_*=P}}e[t]=h,e[t+1]=p,e[t+2]=v,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,a,l,c){const d=r[a],h=r[a+1],p=r[a+2],v=r[a+3],_=l[c],g=l[c+1],y=l[c+2],M=l[c+3];return e[t]=d*M+v*_+h*y-p*g,e[t+1]=h*M+v*g+p*_-d*y,e[t+2]=p*M+v*y+d*g-h*_,e[t+3]=v*M-d*_-h*g-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,c=e._order,d=Math.cos,h=Math.sin,p=d(r/2),v=d(a/2),_=d(l/2),g=h(r/2),y=h(a/2),M=h(l/2);switch(c){case"XYZ":this._x=g*v*_+p*y*M,this._y=p*y*_-g*v*M,this._z=p*v*M+g*y*_,this._w=p*v*_-g*y*M;break;case"YXZ":this._x=g*v*_+p*y*M,this._y=p*y*_-g*v*M,this._z=p*v*M-g*y*_,this._w=p*v*_+g*y*M;break;case"ZXY":this._x=g*v*_-p*y*M,this._y=p*y*_+g*v*M,this._z=p*v*M+g*y*_,this._w=p*v*_-g*y*M;break;case"ZYX":this._x=g*v*_-p*y*M,this._y=p*y*_+g*v*M,this._z=p*v*M-g*y*_,this._w=p*v*_+g*y*M;break;case"YZX":this._x=g*v*_+p*y*M,this._y=p*y*_+g*v*M,this._z=p*v*M-g*y*_,this._w=p*v*_-g*y*M;break;case"XZY":this._x=g*v*_-p*y*M,this._y=p*y*_-g*v*M,this._z=p*v*M+g*y*_,this._w=p*v*_+g*y*M;break;default:Mt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],c=t[1],d=t[5],h=t[9],p=t[2],v=t[6],_=t[10],g=r+d+_;if(g>0){const y=.5/Math.sqrt(g+1);this._w=.25/y,this._x=(v-h)*y,this._y=(l-p)*y,this._z=(c-a)*y}else if(r>d&&r>_){const y=2*Math.sqrt(1+r-d-_);this._w=(v-h)/y,this._x=.25*y,this._y=(a+c)/y,this._z=(l+p)/y}else if(d>_){const y=2*Math.sqrt(1+d-r-_);this._w=(l-p)/y,this._x=(a+c)/y,this._y=.25*y,this._z=(h+v)/y}else{const y=2*Math.sqrt(1+_-r-d);this._w=(c-a)/y,this._x=(l+p)/y,this._y=(h+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,c=e._w,d=t._x,h=t._y,p=t._z,v=t._w;return this._x=r*v+c*d+a*p-l*h,this._y=a*v+c*h+l*d-r*p,this._z=l*v+c*p+r*h-a*d,this._w=c*v-r*d-a*h-l*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,a=e._y,l=e._z,c=e._w,d=this.dot(e);d<0&&(r=-r,a=-a,l=-l,c=-c,d=-d);let h=1-t;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);h=Math.sin(h*p)/v,t=Math.sin(t*p)/v,this._x=this._x*h+r*t,this._y=this._y*h+a*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this._onChangeCallback()}else this._x=this._x*h+r*t,this._y=this._y*h+a*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Bh=class Bh{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(M0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(M0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,c=e.y,d=e.z,h=e.w,p=2*(c*a-d*r),v=2*(d*t-l*a),_=2*(l*r-c*t);return this.x=t+h*p+c*_-d*v,this.y=r+h*v+d*p-l*_,this.z=a+h*_+l*v-c*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(zt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,c=t.x,d=t.y,h=t.z;return this.x=a*h-l*d,this.y=l*c-r*h,this.z=r*d-a*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Id.copy(this).projectOnVector(e),this.sub(Id)}reflect(e){return this.sub(Id.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(zt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bh.prototype.isVector3=!0;let G=Bh;const Id=new G,M0=new bs,Vh=class Vh{constructor(e,t,r,a,l,c,d,h,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,c,d,h,p)}set(e,t,r,a,l,c,d,h,p){const v=this.elements;return v[0]=e,v[1]=a,v[2]=d,v[3]=t,v[4]=l,v[5]=h,v[6]=r,v[7]=c,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,c=r[0],d=r[3],h=r[6],p=r[1],v=r[4],_=r[7],g=r[2],y=r[5],M=r[8],R=a[0],x=a[3],S=a[6],P=a[1],D=a[4],T=a[7],U=a[2],L=a[5],k=a[8];return l[0]=c*R+d*P+h*U,l[3]=c*x+d*D+h*L,l[6]=c*S+d*T+h*k,l[1]=p*R+v*P+_*U,l[4]=p*x+v*D+_*L,l[7]=p*S+v*T+_*k,l[2]=g*R+y*P+M*U,l[5]=g*x+y*D+M*L,l[8]=g*S+y*T+M*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],d=e[5],h=e[6],p=e[7],v=e[8];return t*c*v-t*d*p-r*l*v+r*d*h+a*l*p-a*c*h}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],d=e[5],h=e[6],p=e[7],v=e[8],_=v*c-d*p,g=d*h-v*l,y=p*l-c*h,M=t*_+r*g+a*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/M;return e[0]=_*R,e[1]=(a*p-v*r)*R,e[2]=(d*r-a*c)*R,e[3]=g*R,e[4]=(v*t-a*h)*R,e[5]=(a*l-d*t)*R,e[6]=y*R,e[7]=(r*h-p*t)*R,e[8]=(c*t-r*l)*R,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,c,d){const h=Math.cos(l),p=Math.sin(l);return this.set(r*h,r*p,-r*(h*c+p*d)+c+e,-a*p,a*h,-a*(-p*c+h*d)+d+t,0,0,1),this}scale(e,t){return Ba("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ud.makeScale(e,t)),this}rotate(e){return Ba("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ud.makeRotation(-e)),this}translate(e,t){return Ba("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ud.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vh.prototype.isMatrix3=!0;let Ct=Vh;const Ud=new Ct,w0=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),E0=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oy(){const s={enabled:!0,workingColorSpace:Bc,spaces:{},convert:function(a,l,c){return this.enabled===!1||l===c||!l||!c||(this.spaces[l].transfer===sn&&(a.r=Hr(a.r),a.g=Hr(a.g),a.b=Hr(a.b)),this.spaces[l].primaries!==this.spaces[c].primaries&&(a.applyMatrix3(this.spaces[l].toXYZ),a.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===sn&&(a.r=Va(a.r),a.g=Va(a.g),a.b=Va(a.b))),a},workingToColorSpace:function(a,l){return this.convert(a,this.workingColorSpace,l)},colorSpaceToWorking:function(a,l){return this.convert(a,l,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===_s?Vc:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,l=this.workingColorSpace){return a.fromArray(this.spaces[l].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,l,c){return a.copy(this.spaces[l].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,l){return Ba("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(a,l)},toWorkingColorSpace:function(a,l){return Ba("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(a,l)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Bc]:{primaries:e,whitePoint:r,transfer:Vc,toXYZ:w0,fromXYZ:E0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bi},outputColorSpaceConfig:{drawingBufferColorSpace:Bi}},[Bi]:{primaries:e,whitePoint:r,transfer:sn,toXYZ:w0,fromXYZ:E0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bi}}}),s}const Ht=oy();function Hr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Va(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ea;class ly{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ea===void 0&&(Ea=Hc("canvas")),Ea.width=e.width,Ea.height=e.height;const a=Ea.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),r=Ea}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Hc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let c=0;c<l.length;c++)l[c]=Hr(l[c]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Hr(t[r]/255)*255):t[r]=Hr(t[r]);return{data:t,width:e.width,height:e.height}}else return Mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cy=0;class Ch{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=ta(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let c=0,d=a.length;c<d;c++)a[c].isDataTexture?l.push(Fd(a[c].image)):l.push(Fd(a[c]))}else l=Fd(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function Fd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ly.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Mt("Texture: Unable to serialize Texture."),{})}let uy=0;const Od=new G;class ni extends Ts{constructor(e=ni.DEFAULT_IMAGE,t=ni.DEFAULT_MAPPING,r=Br,a=Br,l=ti,c=Zs,d=ir,h=Ri,p=ni.DEFAULT_ANISOTROPY,v=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=ta(),this.name="",this.source=new Ch(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=h,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Od).x}get height(){return this.source.getSize(Od).y}get depth(){return this.source.getSize(Od).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){Mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Mt(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rf:e.x=e.x-Math.floor(e.x);break;case Br:e.x=e.x<0?0:1;break;case Pf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rf:e.y=e.y-Math.floor(e.y);break;case Br:e.y=e.y<0?0:1;break;case Pf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Wg;ni.DEFAULT_ANISOTROPY=1;const Hh=class Hh{constructor(e=0,t=0,r=0,a=1){this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*a+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*a+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*a+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*a+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const h=e.elements,p=h[0],v=h[4],_=h[8],g=h[1],y=h[5],M=h[9],R=h[2],x=h[6],S=h[10];if(Math.abs(v-g)<.01&&Math.abs(_-R)<.01&&Math.abs(M-x)<.01){if(Math.abs(v+g)<.1&&Math.abs(_+R)<.1&&Math.abs(M+x)<.1&&Math.abs(p+y+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(p+1)/2,T=(y+1)/2,U=(S+1)/2,L=(v+g)/4,k=(_+R)/4,b=(M+x)/4;return D>T&&D>U?D<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(D),a=L/r,l=k/r):T>U?T<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(T),r=L/a,l=b/a):U<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(U),r=k/l,a=b/l),this.set(r,a,l,t),this}let P=Math.sqrt((x-M)*(x-M)+(_-R)*(_-R)+(g-v)*(g-v));return Math.abs(P)<.001&&(P=1),this.x=(x-M)/P,this.y=(_-R)/P,this.z=(g-v)/P,this.w=Math.acos((p+y+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(zt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hh.prototype.isVector4=!0;let _n=Hh;class dy extends Ts{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new _n(0,0,e,t),this.scissorTest=!1,this.viewport=new _n(0,0,e,t),this.textures=[];const a={width:e,height:t,depth:r.depth},l=new ni(a),c=r.count;for(let d=0;d<c;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Ch(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yr extends dy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Qg extends ni{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fy extends ni{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const jc=class jc{constructor(e,t,r,a,l,c,d,h,p,v,_,g,y,M,R,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,c,d,h,p,v,_,g,y,M,R,x)}set(e,t,r,a,l,c,d,h,p,v,_,g,y,M,R,x){const S=this.elements;return S[0]=e,S[4]=t,S[8]=r,S[12]=a,S[1]=l,S[5]=c,S[9]=d,S[13]=h,S[2]=p,S[6]=v,S[10]=_,S[14]=g,S[3]=y,S[7]=M,S[11]=R,S[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jc().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,a=1/ba.setFromMatrixColumn(e,0).length(),l=1/ba.setFromMatrixColumn(e,1).length(),c=1/ba.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,c=Math.cos(r),d=Math.sin(r),h=Math.cos(a),p=Math.sin(a),v=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const g=c*v,y=c*_,M=d*v,R=d*_;t[0]=h*v,t[4]=-h*_,t[8]=p,t[1]=y+M*p,t[5]=g-R*p,t[9]=-d*h,t[2]=R-g*p,t[6]=M+y*p,t[10]=c*h}else if(e.order==="YXZ"){const g=h*v,y=h*_,M=p*v,R=p*_;t[0]=g+R*d,t[4]=M*d-y,t[8]=c*p,t[1]=c*_,t[5]=c*v,t[9]=-d,t[2]=y*d-M,t[6]=R+g*d,t[10]=c*h}else if(e.order==="ZXY"){const g=h*v,y=h*_,M=p*v,R=p*_;t[0]=g-R*d,t[4]=-c*_,t[8]=M+y*d,t[1]=y+M*d,t[5]=c*v,t[9]=R-g*d,t[2]=-c*p,t[6]=d,t[10]=c*h}else if(e.order==="ZYX"){const g=c*v,y=c*_,M=d*v,R=d*_;t[0]=h*v,t[4]=M*p-y,t[8]=g*p+R,t[1]=h*_,t[5]=R*p+g,t[9]=y*p-M,t[2]=-p,t[6]=d*h,t[10]=c*h}else if(e.order==="YZX"){const g=c*h,y=c*p,M=d*h,R=d*p;t[0]=h*v,t[4]=R-g*_,t[8]=M*_+y,t[1]=_,t[5]=c*v,t[9]=-d*v,t[2]=-p*v,t[6]=y*_+M,t[10]=g-R*_}else if(e.order==="XZY"){const g=c*h,y=c*p,M=d*h,R=d*p;t[0]=h*v,t[4]=-_,t[8]=p*v,t[1]=g*_+R,t[5]=c*v,t[9]=y*_-M,t[2]=M*_-y,t[6]=d*v,t[10]=R*_+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hy,e,py)}lookAt(e,t,r){const a=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),us.crossVectors(r,bi),us.lengthSq()===0&&(Math.abs(r.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),us.crossVectors(r,bi)),us.normalize(),ec.crossVectors(bi,us),a[0]=us.x,a[4]=ec.x,a[8]=bi.x,a[1]=us.y,a[5]=ec.y,a[9]=bi.y,a[2]=us.z,a[6]=ec.z,a[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,c=r[0],d=r[4],h=r[8],p=r[12],v=r[1],_=r[5],g=r[9],y=r[13],M=r[2],R=r[6],x=r[10],S=r[14],P=r[3],D=r[7],T=r[11],U=r[15],L=a[0],k=a[4],b=a[8],N=a[12],B=a[1],H=a[5],q=a[9],he=a[13],xe=a[2],te=a[6],ve=a[10],re=a[14],Q=a[3],me=a[7],fe=a[11],V=a[15];return l[0]=c*L+d*B+h*xe+p*Q,l[4]=c*k+d*H+h*te+p*me,l[8]=c*b+d*q+h*ve+p*fe,l[12]=c*N+d*he+h*re+p*V,l[1]=v*L+_*B+g*xe+y*Q,l[5]=v*k+_*H+g*te+y*me,l[9]=v*b+_*q+g*ve+y*fe,l[13]=v*N+_*he+g*re+y*V,l[2]=M*L+R*B+x*xe+S*Q,l[6]=M*k+R*H+x*te+S*me,l[10]=M*b+R*q+x*ve+S*fe,l[14]=M*N+R*he+x*re+S*V,l[3]=P*L+D*B+T*xe+U*Q,l[7]=P*k+D*H+T*te+U*me,l[11]=P*b+D*q+T*ve+U*fe,l[15]=P*N+D*he+T*re+U*V,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],c=e[1],d=e[5],h=e[9],p=e[13],v=e[2],_=e[6],g=e[10],y=e[14],M=e[3],R=e[7],x=e[11],S=e[15],P=h*y-p*g,D=d*y-p*_,T=d*g-h*_,U=c*y-p*v,L=c*g-h*v,k=c*_-d*v;return t*(R*P-x*D+S*T)-r*(M*P-x*U+S*L)+a*(M*D-R*U+S*k)-l*(M*T-R*L+x*k)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[1],c=e[5],d=e[9],h=e[2],p=e[6],v=e[10];return t*(c*v-d*p)-r*(l*v-d*h)+a*(l*p-c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],d=e[5],h=e[6],p=e[7],v=e[8],_=e[9],g=e[10],y=e[11],M=e[12],R=e[13],x=e[14],S=e[15],P=t*d-r*c,D=t*h-a*c,T=t*p-l*c,U=r*h-a*d,L=r*p-l*d,k=a*p-l*h,b=v*R-_*M,N=v*x-g*M,B=v*S-y*M,H=_*x-g*R,q=_*S-y*R,he=g*S-y*x,xe=P*he-D*q+T*H+U*B-L*N+k*b;if(xe===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const te=1/xe;return e[0]=(d*he-h*q+p*H)*te,e[1]=(a*q-r*he-l*H)*te,e[2]=(R*k-x*L+S*U)*te,e[3]=(g*L-_*k-y*U)*te,e[4]=(h*B-c*he-p*N)*te,e[5]=(t*he-a*B+l*N)*te,e[6]=(x*T-M*k-S*D)*te,e[7]=(v*k-g*T+y*D)*te,e[8]=(c*q-d*B+p*b)*te,e[9]=(r*B-t*q-l*b)*te,e[10]=(M*L-R*T+S*P)*te,e[11]=(_*T-v*L-y*P)*te,e[12]=(d*N-c*H-h*b)*te,e[13]=(t*H-r*N+a*b)*te,e[14]=(R*D-M*U-x*P)*te,e[15]=(v*U-_*D+g*P)*te,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,c=e.x,d=e.y,h=e.z,p=l*c,v=l*d;return this.set(p*c+r,p*d-a*h,p*h+a*d,0,p*d+a*h,v*d+r,v*h-a*c,0,p*h-a*d,v*h+a*c,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,c){return this.set(1,r,l,0,e,1,c,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,c=t._y,d=t._z,h=t._w,p=l+l,v=c+c,_=d+d,g=l*p,y=l*v,M=l*_,R=c*v,x=c*_,S=d*_,P=h*p,D=h*v,T=h*_,U=r.x,L=r.y,k=r.z;return a[0]=(1-(R+S))*U,a[1]=(y+T)*U,a[2]=(M-D)*U,a[3]=0,a[4]=(y-T)*L,a[5]=(1-(g+S))*L,a[6]=(x+P)*L,a[7]=0,a[8]=(M+D)*k,a[9]=(x-P)*k,a[10]=(1-(g+R))*k,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let c=ba.set(a[0],a[1],a[2]).length();const d=ba.set(a[4],a[5],a[6]).length(),h=ba.set(a[8],a[9],a[10]).length();l<0&&(c=-c),Ki.copy(this);const p=1/c,v=1/d,_=1/h;return Ki.elements[0]*=p,Ki.elements[1]*=p,Ki.elements[2]*=p,Ki.elements[4]*=v,Ki.elements[5]*=v,Ki.elements[6]*=v,Ki.elements[8]*=_,Ki.elements[9]*=_,Ki.elements[10]*=_,t.setFromRotationMatrix(Ki),r.x=c,r.y=d,r.z=h,this}makePerspective(e,t,r,a,l,c,d=vr,h=!1){const p=this.elements,v=2*l/(t-e),_=2*l/(r-a),g=(t+e)/(t-e),y=(r+a)/(r-a);let M,R;if(h)M=l/(c-l),R=c*l/(c-l);else if(d===vr)M=-(c+l)/(c-l),R=-2*c*l/(c-l);else if(d===Yo)M=-c/(c-l),R=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=_,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=R,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,a,l,c,d=vr,h=!1){const p=this.elements,v=2/(t-e),_=2/(r-a),g=-(t+e)/(t-e),y=-(r+a)/(r-a);let M,R;if(h)M=1/(c-l),R=c/(c-l);else if(d===vr)M=-2/(c-l),R=-(c+l)/(c-l);else if(d===Yo)M=-1/(c-l),R=-l/(c-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=g,p[1]=0,p[5]=_,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=M,p[14]=R,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};jc.prototype.isMatrix4=!0;let un=jc;const ba=new G,Ki=new un,hy=new G(0,0,0),py=new G(1,1,1),us=new G,ec=new G,bi=new G,b0=new un,T0=new bs;class jr{constructor(e=0,t=0,r=0,a=jr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],c=a[4],d=a[8],h=a[1],p=a[5],v=a[9],_=a[2],g=a[6],y=a[10];switch(t){case"XYZ":this._y=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(zt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,y),this._z=Math.atan2(-c,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-zt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,y),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-c,p));break;case"YZX":this._z=Math.asin(zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-v,y),this._y=0);break;default:Mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return b0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(b0,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return T0.setFromEuler(this),this.setFromQuaternion(T0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jr.DEFAULT_ORDER="XYZ";class Rh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let my=0;const A0=new G,Ta=new bs,Ir=new un,tc=new G,Co=new G,gy=new G,xy=new bs,C0=new G(1,0,0),R0=new G(0,1,0),P0=new G(0,0,1),N0={type:"added"},vy={type:"removed"},Aa={type:"childadded",child:null},kd={type:"childremoved",child:null};class In extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const e=new G,t=new jr,r=new bs,a=new G(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new un},normalMatrix:{value:new Ct}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.multiply(Ta),this}rotateOnWorldAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.premultiply(Ta),this}rotateX(e){return this.rotateOnAxis(C0,e)}rotateY(e){return this.rotateOnAxis(R0,e)}rotateZ(e){return this.rotateOnAxis(P0,e)}translateOnAxis(e,t){return A0.copy(e).applyQuaternion(this.quaternion),this.position.add(A0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(C0,e)}translateY(e){return this.translateOnAxis(R0,e)}translateZ(e){return this.translateOnAxis(P0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ir.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?tc.copy(e):tc.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ir.lookAt(Co,tc,this.up):Ir.lookAt(tc,Co,this.up),this.quaternion.setFromRotationMatrix(Ir),a&&(Ir.extractRotation(a.matrixWorld),Ta.setFromRotationMatrix(Ir),this.quaternion.premultiply(Ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(jt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(N0),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vy),kd.child=e,this.dispatchEvent(kd),kd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ir.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ir.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ir),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(N0),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,gy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,xy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,a=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*a,l[13]+=r-l[1]*t-l[5]*r-l[9]*a,l[14]+=a-l[2]*t-l[6]*r-l[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),this.static!==!1&&(a.static=this.static),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(d=>({...d})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let p=0,v=h.length;p<v;p++){const _=h[p];l(e.shapes,_)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,p=this.material.length;h<p;h++)d.push(l(e.materials,this.material[h]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];a.animations.push(l(e.animations,h))}}if(t){const d=c(e.geometries),h=c(e.materials),p=c(e.textures),v=c(e.images),_=c(e.shapes),g=c(e.skeletons),y=c(e.animations),M=c(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),_.length>0&&(r.shapes=_),g.length>0&&(r.skeletons=g),y.length>0&&(r.animations=y),M.length>0&&(r.nodes=M)}return r.object=a,r;function c(d){const h=[];for(const p in d){const v=d[p];delete v.metadata,h.push(v)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}In.DEFAULT_UP=new G(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class pn extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _y={type:"move"};class zd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,c=null;const d=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){c=!0;for(const R of e.hand.values()){const x=t.getJointPose(R,r),S=this._getHandJoint(p,R);x!==null&&(S.matrix.fromArray(x.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=x.radius),S.visible=x!==null}const v=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],g=v.position.distanceTo(_.position),y=.02,M=.005;p.inputState.pinching&&g>y+M?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&g<=y-M&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(_y)))}return d!==null&&(d.visible=a!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new pn;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const ex={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},nc={h:0,s:0,l:0};function Bd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class bt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.colorSpaceToWorking(this,t),this}setRGB(e,t,r,a=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=r,Ht.colorSpaceToWorking(this,a),this}setHSL(e,t,r,a=Ht.workingColorSpace){if(e=Ah(e,1),t=zt(t,0,1),r=zt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=Bd(c,l,e+1/3),this.g=Bd(c,l,e),this.b=Bd(c,l,e-1/3)}return Ht.colorSpaceToWorking(this,a),this}setStyle(e,t=Bi){function r(l){l!==void 0&&parseFloat(l)<1&&Mt("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=a[1],d=a[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:Mt("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);Mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bi){const r=ex[e.toLowerCase()];return r!==void 0?this.setHex(r,t):Mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}copyLinearToSRGB(e){return this.r=Va(e.r),this.g=Va(e.g),this.b=Va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bi){return Ht.workingToColorSpace(ei.copy(this),e),Math.round(zt(ei.r*255,0,255))*65536+Math.round(zt(ei.g*255,0,255))*256+Math.round(zt(ei.b*255,0,255))}getHexString(e=Bi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.workingToColorSpace(ei.copy(this),t);const r=ei.r,a=ei.g,l=ei.b,c=Math.max(r,a,l),d=Math.min(r,a,l);let h,p;const v=(d+c)/2;if(d===c)h=0,p=0;else{const _=c-d;switch(p=v<=.5?_/(c+d):_/(2-c-d),c){case r:h=(a-l)/_+(a<l?6:0);break;case a:h=(l-r)/_+2;break;case l:h=(r-a)/_+4;break}h/=6}return e.h=h,e.s=p,e.l=v,e}getRGB(e,t=Ht.workingColorSpace){return Ht.workingToColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=Bi){Ht.workingToColorSpace(ei.copy(this),e);const t=ei.r,r=ei.g,a=ei.b;return e!==Bi?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(nc);const r=Bo(ds.h,nc.h,t),a=Bo(ds.s,nc.s,t),l=Bo(ds.l,nc.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ei=new bt;bt.NAMES=ex;class Ph{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(e),this.density=t}clone(){return new Ph(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class yy extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jr,this.environmentIntensity=1,this.environmentRotation=new jr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ji=new G,Ur=new G,Vd=new G,Fr=new G,Ca=new G,Ra=new G,L0=new G,Hd=new G,Gd=new G,Wd=new G,Xd=new _n,jd=new _n,Yd=new _n;class nr{constructor(e=new G,t=new G,r=new G){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),Ji.subVectors(e,t),a.cross(Ji);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){Ji.subVectors(a,t),Ur.subVectors(r,t),Vd.subVectors(e,t);const c=Ji.dot(Ji),d=Ji.dot(Ur),h=Ji.dot(Vd),p=Ur.dot(Ur),v=Ur.dot(Vd),_=c*p-d*d;if(_===0)return l.set(0,0,0),null;const g=1/_,y=(p*h-d*v)*g,M=(c*v-d*h)*g;return l.set(1-y-M,M,y)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,Fr)===null?!1:Fr.x>=0&&Fr.y>=0&&Fr.x+Fr.y<=1}static getInterpolation(e,t,r,a,l,c,d,h){return this.getBarycoord(e,t,r,a,Fr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Fr.x),h.addScaledVector(c,Fr.y),h.addScaledVector(d,Fr.z),h)}static getInterpolatedAttribute(e,t,r,a,l,c){return Xd.setScalar(0),jd.setScalar(0),Yd.setScalar(0),Xd.fromBufferAttribute(e,t),jd.fromBufferAttribute(e,r),Yd.fromBufferAttribute(e,a),c.setScalar(0),c.addScaledVector(Xd,l.x),c.addScaledVector(jd,l.y),c.addScaledVector(Yd,l.z),c}static isFrontFacing(e,t,r,a){return Ji.subVectors(r,t),Ur.subVectors(e,t),Ji.cross(Ur).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ji.subVectors(this.c,this.b),Ur.subVectors(this.a,this.b),Ji.cross(Ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return nr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return nr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return nr.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return nr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return nr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let c,d;Ca.subVectors(a,r),Ra.subVectors(l,r),Hd.subVectors(e,r);const h=Ca.dot(Hd),p=Ra.dot(Hd);if(h<=0&&p<=0)return t.copy(r);Gd.subVectors(e,a);const v=Ca.dot(Gd),_=Ra.dot(Gd);if(v>=0&&_<=v)return t.copy(a);const g=h*_-v*p;if(g<=0&&h>=0&&v<=0)return c=h/(h-v),t.copy(r).addScaledVector(Ca,c);Wd.subVectors(e,l);const y=Ca.dot(Wd),M=Ra.dot(Wd);if(M>=0&&y<=M)return t.copy(l);const R=y*p-h*M;if(R<=0&&p>=0&&M<=0)return d=p/(p-M),t.copy(r).addScaledVector(Ra,d);const x=v*M-y*_;if(x<=0&&_-v>=0&&y-M>=0)return L0.subVectors(l,a),d=(_-v)/(_-v+(y-M)),t.copy(a).addScaledVector(L0,d);const S=1/(x+R+g);return c=R*S,d=g*S,t.copy(r).addScaledVector(Ca,c).addScaledVector(Ra,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Jo{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,d=l.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,Qi):Qi.fromBufferAttribute(l,c),Qi.applyMatrix4(e.matrixWorld),this.expandByPoint(Qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ic.copy(r.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}const a=e.children;for(let l=0,c=a.length;l<c;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qi),Qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),rc.subVectors(this.max,Ro),Pa.subVectors(e.a,Ro),Na.subVectors(e.b,Ro),La.subVectors(e.c,Ro),fs.subVectors(Na,Pa),hs.subVectors(La,Na),Hs.subVectors(Pa,La);let t=[0,-fs.z,fs.y,0,-hs.z,hs.y,0,-Hs.z,Hs.y,fs.z,0,-fs.x,hs.z,0,-hs.x,Hs.z,0,-Hs.x,-fs.y,fs.x,0,-hs.y,hs.x,0,-Hs.y,Hs.x,0];return!$d(t,Pa,Na,La,rc)||(t=[1,0,0,0,1,0,0,0,1],!$d(t,Pa,Na,La,rc))?!1:(sc.crossVectors(fs,hs),t=[sc.x,sc.y,sc.z],$d(t,Pa,Na,La,rc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Or),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Or=[new G,new G,new G,new G,new G,new G,new G,new G],Qi=new G,ic=new Jo,Pa=new G,Na=new G,La=new G,fs=new G,hs=new G,Hs=new G,Ro=new G,rc=new G,sc=new G,Gs=new G;function $d(s,e,t,r,a){for(let l=0,c=s.length-3;l<=c;l+=3){Gs.fromArray(s,l);const d=a.x*Math.abs(Gs.x)+a.y*Math.abs(Gs.y)+a.z*Math.abs(Gs.z),h=e.dot(Gs),p=t.dot(Gs),v=r.dot(Gs);if(Math.max(-Math.max(h,p,v),Math.min(h,p,v))>d)return!1}return!0}const Cn=new G,ac=new Xe;let Sy=0;class ci extends Ts{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=x0,this.updateRanges=[],this.gpuType=xr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix3(e),this.setXY(t,ac.x,ac.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix3(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Oa(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=oi(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Oa(t,this.array)),t}setX(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Oa(t,this.array)),t}setY(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Oa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Oa(t,this.array)),t}setW(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=oi(t,this.array),r=oi(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=oi(t,this.array),r=oi(r,this.array),a=oi(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=oi(t,this.array),r=oi(r,this.array),a=oi(a,this.array),l=oi(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==x0&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class tx extends ci{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class nx extends ci{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class en extends ci{constructor(e,t,r){super(new Float32Array(e),t,r)}}const My=new Jo,Po=new G,qd=new G;class Qo{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):My.setFromPoints(e).getCenter(r);let a=0;for(let l=0,c=e.length;l<c;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Po.subVectors(e,this.center);const t=Po.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Po,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Po.copy(e.center).add(qd)),this.expandByPoint(Po.copy(e.center).sub(qd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let wy=0;const ki=new un,Zd=new In,Da=new G,Ti=new Jo,No=new Jo,Hn=new G;class bn extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(V_(e)?nx:tx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new Ct().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ki.makeRotationFromQuaternion(e),this.applyMatrix4(ki),this}rotateX(e){return ki.makeRotationX(e),this.applyMatrix4(ki),this}rotateY(e){return ki.makeRotationY(e),this.applyMatrix4(ki),this}rotateZ(e){return ki.makeRotationZ(e),this.applyMatrix4(ki),this}translate(e,t,r){return ki.makeTranslation(e,t,r),this.applyMatrix4(ki),this}scale(e,t,r){return ki.makeScale(e,t,r),this.applyMatrix4(ki),this}lookAt(e){return Zd.lookAt(e),Zd.updateMatrix(),this.applyMatrix4(Zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Da).negate(),this.translate(Da.x,Da.y,Da.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new en(r,3))}else{const r=Math.min(e.length,t.count);for(let a=0;a<r;a++){const l=e[a];t.setXYZ(a,l.x,l.y,l.z||0)}e.length>t.count&&Mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];Ti.setFromBufferAttribute(l),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const r=this.boundingSphere.center;if(Ti.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const d=t[l];No.setFromBufferAttribute(d),this.morphTargetsRelative?(Hn.addVectors(Ti.min,No.min),Ti.expandByPoint(Hn),Hn.addVectors(Ti.max,No.max),Ti.expandByPoint(Hn)):(Ti.expandByPoint(No.min),Ti.expandByPoint(No.max))}Ti.getCenter(r);let a=0;for(let l=0,c=e.count;l<c;l++)Hn.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(Hn));if(t)for(let l=0,c=t.length;l<c;l++){const d=t[l],h=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)Hn.fromBufferAttribute(d,p),h&&(Da.fromBufferAttribute(e,p),Hn.add(Da)),a=Math.max(a,r.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==r.count)&&(c=new ci(new Float32Array(4*r.count),4),this.setAttribute("tangent",c));const d=[],h=[];for(let b=0;b<r.count;b++)d[b]=new G,h[b]=new G;const p=new G,v=new G,_=new G,g=new Xe,y=new Xe,M=new Xe,R=new G,x=new G;function S(b,N,B){p.fromBufferAttribute(r,b),v.fromBufferAttribute(r,N),_.fromBufferAttribute(r,B),g.fromBufferAttribute(l,b),y.fromBufferAttribute(l,N),M.fromBufferAttribute(l,B),v.sub(p),_.sub(p),y.sub(g),M.sub(g);const H=1/(y.x*M.y-M.x*y.y);isFinite(H)&&(R.copy(v).multiplyScalar(M.y).addScaledVector(_,-y.y).multiplyScalar(H),x.copy(_).multiplyScalar(y.x).addScaledVector(v,-M.x).multiplyScalar(H),d[b].add(R),d[N].add(R),d[B].add(R),h[b].add(x),h[N].add(x),h[B].add(x))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let b=0,N=P.length;b<N;++b){const B=P[b],H=B.start,q=B.count;for(let he=H,xe=H+q;he<xe;he+=3)S(e.getX(he+0),e.getX(he+1),e.getX(he+2))}const D=new G,T=new G,U=new G,L=new G;function k(b){U.fromBufferAttribute(a,b),L.copy(U);const N=d[b];D.copy(N),D.sub(U.multiplyScalar(U.dot(N))).normalize(),T.crossVectors(L,N);const H=T.dot(h[b])<0?-1:1;c.setXYZW(b,D.x,D.y,D.z,H)}for(let b=0,N=P.length;b<N;++b){const B=P[b],H=B.start,q=B.count;for(let he=H,xe=H+q;he<xe;he+=3)k(e.getX(he+0)),k(e.getX(he+1)),k(e.getX(he+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new ci(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let g=0,y=r.count;g<y;g++)r.setXYZ(g,0,0,0);const a=new G,l=new G,c=new G,d=new G,h=new G,p=new G,v=new G,_=new G;if(e)for(let g=0,y=e.count;g<y;g+=3){const M=e.getX(g+0),R=e.getX(g+1),x=e.getX(g+2);a.fromBufferAttribute(t,M),l.fromBufferAttribute(t,R),c.fromBufferAttribute(t,x),v.subVectors(c,l),_.subVectors(a,l),v.cross(_),d.fromBufferAttribute(r,M),h.fromBufferAttribute(r,R),p.fromBufferAttribute(r,x),d.add(v),h.add(v),p.add(v),r.setXYZ(M,d.x,d.y,d.z),r.setXYZ(R,h.x,h.y,h.z),r.setXYZ(x,p.x,p.y,p.z)}else for(let g=0,y=t.count;g<y;g+=3)a.fromBufferAttribute(t,g+0),l.fromBufferAttribute(t,g+1),c.fromBufferAttribute(t,g+2),v.subVectors(c,l),_.subVectors(a,l),v.cross(_),r.setXYZ(g+0,v.x,v.y,v.z),r.setXYZ(g+1,v.x,v.y,v.z),r.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(d,h){const p=d.array,v=d.itemSize,_=d.normalized,g=new p.constructor(h.length*v);let y=0,M=0;for(let R=0,x=h.length;R<x;R++){d.isInterleavedBufferAttribute?y=h[R]*d.data.stride+d.offset:y=h[R]*v;for(let S=0;S<v;S++)g[M++]=p[y++]}return new ci(g,v,_)}if(this.index===null)return Mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bn,r=this.index.array,a=this.attributes;for(const d in a){const h=a[d],p=e(h,r);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const h=[],p=l[d];for(let v=0,_=p.length;v<_;v++){const g=p[v],y=e(g,r);h.push(y)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,h=c.length;d<h;d++){const p=c[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const p=r[h];e.data.attributes[h]=p.toJSON(e.data)}const a={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],v=[];for(let _=0,g=p.length;_<g;_++){const y=p[_];v.push(y.toJSON(e.data))}v.length>0&&(a[h]=v,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const a=e.attributes;for(const p in a){const v=a[p];this.setAttribute(p,v.clone(t))}const l=e.morphAttributes;for(const p in l){const v=[],_=l[p];for(let g=0,y=_.length;g<y;g++)v.push(_[g].clone(t));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let p=0,v=c.length;p<v;p++){const _=c[p];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let Ey=0;class As extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=ta(),this.name="",this.type="Material",this.blending=za,this.side=Gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yf,this.blendDst=Sf,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=g0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){Mt(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector2&&r&&r.isVector2||a&&a.isEuler&&r&&r.isEuler||a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==za&&(r.blending=this.blending),this.side!==Gr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==yf&&(r.blendSrc=this.blendSrc),this.blendDst!==Sf&&(r.blendDst=this.blendDst),this.blendEquation!==js&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ga&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==g0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wa&&(r.stencilFail=this.stencilFail),this.stencilZFail!==wa&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==wa&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.allowOverride===!1&&(r.allowOverride=!1),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const c=[];for(const d in l){const h=l[d];delete h.metadata,c.push(h)}return c}if(t){const l=a(e.textures),c=a(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Xe().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const kr=new G,Kd=new G,oc=new G,ps=new G,Jd=new G,lc=new G,Qd=new G;class el{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kr.copy(this.origin).addScaledVector(this.direction,t),kr.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){Kd.copy(e).add(t).multiplyScalar(.5),oc.copy(t).sub(e).normalize(),ps.copy(this.origin).sub(Kd);const l=e.distanceTo(t)*.5,c=-this.direction.dot(oc),d=ps.dot(this.direction),h=-ps.dot(oc),p=ps.lengthSq(),v=Math.abs(1-c*c);let _,g,y,M;if(v>0)if(_=c*h-d,g=c*d-h,M=l*v,_>=0)if(g>=-M)if(g<=M){const R=1/v;_*=R,g*=R,y=_*(_+c*g+2*d)+g*(c*_+g+2*h)+p}else g=l,_=Math.max(0,-(c*g+d)),y=-_*_+g*(g+2*h)+p;else g=-l,_=Math.max(0,-(c*g+d)),y=-_*_+g*(g+2*h)+p;else g<=-M?(_=Math.max(0,-(-c*l+d)),g=_>0?-l:Math.min(Math.max(-l,-h),l),y=-_*_+g*(g+2*h)+p):g<=M?(_=0,g=Math.min(Math.max(-l,-h),l),y=g*(g+2*h)+p):(_=Math.max(0,-(c*l+d)),g=_>0?l:Math.min(Math.max(-l,-h),l),y=-_*_+g*(g+2*h)+p);else g=c>0?-l:l,_=Math.max(0,-(c*g+d)),y=-_*_+g*(g+2*h)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,_),a&&a.copy(Kd).addScaledVector(oc,g),y}intersectSphere(e,t){kr.subVectors(e.center,this.origin);const r=kr.dot(this.direction),a=kr.dot(kr)-r*r,l=e.radius*e.radius;if(a>l)return null;const c=Math.sqrt(l-a),d=r-c,h=r+c;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,c,d,h;const p=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,g=this.origin;return p>=0?(r=(e.min.x-g.x)*p,a=(e.max.x-g.x)*p):(r=(e.max.x-g.x)*p,a=(e.min.x-g.x)*p),v>=0?(l=(e.min.y-g.y)*v,c=(e.max.y-g.y)*v):(l=(e.max.y-g.y)*v,c=(e.min.y-g.y)*v),r>c||l>a||((l>r||isNaN(r))&&(r=l),(c<a||isNaN(a))&&(a=c),_>=0?(d=(e.min.z-g.z)*_,h=(e.max.z-g.z)*_):(d=(e.max.z-g.z)*_,h=(e.min.z-g.z)*_),r>h||d>a)||((d>r||r!==r)&&(r=d),(h<a||a!==a)&&(a=h),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,kr)!==null}intersectTriangle(e,t,r,a,l){Jd.subVectors(t,e),lc.subVectors(r,e),Qd.crossVectors(Jd,lc);let c=this.direction.dot(Qd),d;if(c>0){if(a)return null;d=1}else if(c<0)d=-1,c=-c;else return null;ps.subVectors(this.origin,e);const h=d*this.direction.dot(lc.crossVectors(ps,lc));if(h<0)return null;const p=d*this.direction.dot(Jd.cross(ps));if(p<0||h+p>c)return null;const v=-d*ps.dot(Qd);return v<0?null:this.at(v/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ai extends As{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jr,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const D0=new un,Ws=new el,cc=new Qo,I0=new G,uc=new G,dc=new G,fc=new G,ef=new G,hc=new G,U0=new G,pc=new G;class tt extends In{constructor(e=new bn,t=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){hc.set(0,0,0);for(let h=0,p=l.length;h<p;h++){const v=d[h],_=l[h];v!==0&&(ef.fromBufferAttribute(_,e),c?hc.addScaledVector(ef,v):hc.addScaledVector(ef.sub(t),v))}t.add(hc)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),cc.copy(r.boundingSphere),cc.applyMatrix4(l),Ws.copy(e.ray).recast(e.near),!(cc.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(cc,I0)===null||Ws.origin.distanceToSquared(I0)>(e.far-e.near)**2))&&(D0.copy(l).invert(),Ws.copy(e.ray).applyMatrix4(D0),!(r.boundingBox!==null&&Ws.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Ws)))}_computeIntersections(e,t,r){let a;const l=this.geometry,c=this.material,d=l.index,h=l.attributes.position,p=l.attributes.uv,v=l.attributes.uv1,_=l.attributes.normal,g=l.groups,y=l.drawRange;if(d!==null)if(Array.isArray(c))for(let M=0,R=g.length;M<R;M++){const x=g[M],S=c[x.materialIndex],P=Math.max(x.start,y.start),D=Math.min(d.count,Math.min(x.start+x.count,y.start+y.count));for(let T=P,U=D;T<U;T+=3){const L=d.getX(T),k=d.getX(T+1),b=d.getX(T+2);a=mc(this,S,e,r,p,v,_,L,k,b),a&&(a.faceIndex=Math.floor(T/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const M=Math.max(0,y.start),R=Math.min(d.count,y.start+y.count);for(let x=M,S=R;x<S;x+=3){const P=d.getX(x),D=d.getX(x+1),T=d.getX(x+2);a=mc(this,c,e,r,p,v,_,P,D,T),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}else if(h!==void 0)if(Array.isArray(c))for(let M=0,R=g.length;M<R;M++){const x=g[M],S=c[x.materialIndex],P=Math.max(x.start,y.start),D=Math.min(h.count,Math.min(x.start+x.count,y.start+y.count));for(let T=P,U=D;T<U;T+=3){const L=T,k=T+1,b=T+2;a=mc(this,S,e,r,p,v,_,L,k,b),a&&(a.faceIndex=Math.floor(T/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const M=Math.max(0,y.start),R=Math.min(h.count,y.start+y.count);for(let x=M,S=R;x<S;x+=3){const P=x,D=x+1,T=x+2;a=mc(this,c,e,r,p,v,_,P,D,T),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}}}function by(s,e,t,r,a,l,c,d){let h;if(e.side===xi?h=r.intersectTriangle(c,l,a,!0,d):h=r.intersectTriangle(a,l,c,e.side===Gr,d),h===null)return null;pc.copy(d),pc.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(pc);return p<t.near||p>t.far?null:{distance:p,point:pc.clone(),object:s}}function mc(s,e,t,r,a,l,c,d,h,p){s.getVertexPosition(d,uc),s.getVertexPosition(h,dc),s.getVertexPosition(p,fc);const v=by(s,e,t,r,uc,dc,fc,U0);if(v){const _=new G;nr.getBarycoord(U0,uc,dc,fc,_),a&&(v.uv=nr.getInterpolatedAttribute(a,d,h,p,_,new Xe)),l&&(v.uv1=nr.getInterpolatedAttribute(l,d,h,p,_,new Xe)),c&&(v.normal=nr.getInterpolatedAttribute(c,d,h,p,_,new G),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const g={a:d,b:h,c:p,normal:new G,materialIndex:0};nr.getNormal(uc,dc,fc,g.normal),v.face=g,v.barycoord=_}return v}class Ty extends ni{constructor(e=null,t=1,r=1,a,l,c,d,h,p=Yn,v=Yn,_,g){super(null,c,d,h,p,v,a,l,_,g),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const tf=new G,Ay=new G,Cy=new Ct;class zr{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=tf.subVectors(r,t).cross(Ay.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const a=e.delta(tf),l=this.normal.dot(a);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(a,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Cy.getNormalMatrix(e),a=this.coplanarPoint(tf).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xs=new Qo,Ry=new Xe(.5,.5),gc=new G;class Nh{constructor(e=new zr,t=new zr,r=new zr,a=new zr,l=new zr,c=new zr){this.planes=[e,t,r,a,l,c]}set(e,t,r,a,l,c){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=vr,r=!1){const a=this.planes,l=e.elements,c=l[0],d=l[1],h=l[2],p=l[3],v=l[4],_=l[5],g=l[6],y=l[7],M=l[8],R=l[9],x=l[10],S=l[11],P=l[12],D=l[13],T=l[14],U=l[15];if(a[0].setComponents(p-c,y-v,S-M,U-P).normalize(),a[1].setComponents(p+c,y+v,S+M,U+P).normalize(),a[2].setComponents(p+d,y+_,S+R,U+D).normalize(),a[3].setComponents(p-d,y-_,S-R,U-D).normalize(),r)a[4].setComponents(h,g,x,T).normalize(),a[5].setComponents(p-h,y-g,S-x,U-T).normalize();else if(a[4].setComponents(p-h,y-g,S-x,U-T).normalize(),t===vr)a[5].setComponents(p+h,y+g,S+x,U+T).normalize();else if(t===Yo)a[5].setComponents(h,g,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);const t=Ry.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(gc.x=a.normal.x>0?e.max.x:e.min.x,gc.y=a.normal.y>0?e.max.y:e.min.y,gc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lh extends As{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Gc=new G,Wc=new G,F0=new un,Lo=new el,xc=new Qo,nf=new G,O0=new G;class k0 extends In{constructor(e=new bn,t=new Lh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let a=1,l=t.count;a<l;a++)Gc.fromBufferAttribute(t,a-1),Wc.fromBufferAttribute(t,a),r[a]=r[a-1],r[a]+=Gc.distanceTo(Wc);e.setAttribute("lineDistance",new en(r,1))}else Mt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),xc.copy(r.boundingSphere),xc.applyMatrix4(a),xc.radius+=l,e.ray.intersectsSphere(xc)===!1)return;F0.copy(a).invert(),Lo.copy(e.ray).applyMatrix4(F0);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,p=this.isLineSegments?2:1,v=r.index,g=r.attributes.position;if(v!==null){const y=Math.max(0,c.start),M=Math.min(v.count,c.start+c.count);for(let R=y,x=M-1;R<x;R+=p){const S=v.getX(R),P=v.getX(R+1),D=vc(this,e,Lo,h,S,P,R);D&&t.push(D)}if(this.isLineLoop){const R=v.getX(M-1),x=v.getX(y),S=vc(this,e,Lo,h,R,x,M-1);S&&t.push(S)}}else{const y=Math.max(0,c.start),M=Math.min(g.count,c.start+c.count);for(let R=y,x=M-1;R<x;R+=p){const S=vc(this,e,Lo,h,R,R+1,R);S&&t.push(S)}if(this.isLineLoop){const R=vc(this,e,Lo,h,M-1,y,M-1);R&&t.push(R)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function vc(s,e,t,r,a,l,c){const d=s.geometry.attributes.position;if(Gc.fromBufferAttribute(d,a),Wc.fromBufferAttribute(d,l),t.distanceSqToSegment(Gc,Wc,nf,O0)>r)return;nf.applyMatrix4(s.matrixWorld);const p=e.ray.origin.distanceTo(nf);if(!(p<e.near||p>e.far))return{distance:p,point:O0.clone().applyMatrix4(s.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:s}}class oh extends As{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const z0=new un,lh=new el,_c=new Qo,yc=new G;class B0 extends In{constructor(e=new bn,t=new oh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Points.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),_c.copy(r.boundingSphere),_c.applyMatrix4(a),_c.radius+=l,e.ray.intersectsSphere(_c)===!1)return;z0.copy(a).invert(),lh.copy(e.ray).applyMatrix4(z0);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,p=r.index,_=r.attributes.position;if(p!==null){const g=Math.max(0,c.start),y=Math.min(p.count,c.start+c.count);for(let M=g,R=y;M<R;M++){const x=p.getX(M);yc.fromBufferAttribute(_,x),V0(yc,x,h,a,e,t,this)}}else{const g=Math.max(0,c.start),y=Math.min(_.count,c.start+c.count);for(let M=g,R=y;M<R;M++)yc.fromBufferAttribute(_,M),V0(yc,M,h,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function V0(s,e,t,r,a,l,c){const d=lh.distanceSqToPoint(s);if(d<t){const h=new G;lh.closestPointToPoint(s,h),h.applyMatrix4(r);const p=a.ray.origin.distanceTo(h);if(p<a.near||p>a.far)return;l.push({distance:p,distanceToRay:Math.sqrt(d),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class ix extends ni{constructor(e=[],t=Js,r,a,l,c,d,h,p,v){super(e,t,r,a,l,c,d,h,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Py extends ni{constructor(e,t,r,a,l,c,d,h,p){super(e,t,r,a,l,c,d,h,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xa extends ni{constructor(e,t,r=Sr,a,l,c,d=Yn,h=Yn,p,v=Xr,_=1){if(v!==Xr&&v!==Ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:_};super(g,a,l,c,d,h,v,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ch(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ny extends Xa{constructor(e,t=Sr,r=Js,a,l,c=Yn,d=Yn,h,p=Xr){const v={width:e,height:e,depth:1},_=[v,v,v,v,v,v];super(e,e,t,r,a,l,c,d,h,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class rx extends ni{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Gn extends bn{constructor(e=1,t=1,r=1,a=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:c};const d=this;a=Math.floor(a),l=Math.floor(l),c=Math.floor(c);const h=[],p=[],v=[],_=[];let g=0,y=0;M("z","y","x",-1,-1,r,t,e,c,l,0),M("z","y","x",1,-1,r,t,-e,c,l,1),M("x","z","y",1,1,e,r,t,a,c,2),M("x","z","y",1,-1,e,r,-t,a,c,3),M("x","y","z",1,-1,e,t,r,a,l,4),M("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(h),this.setAttribute("position",new en(p,3)),this.setAttribute("normal",new en(v,3)),this.setAttribute("uv",new en(_,2));function M(R,x,S,P,D,T,U,L,k,b,N){const B=T/k,H=U/b,q=T/2,he=U/2,xe=L/2,te=k+1,ve=b+1;let re=0,Q=0;const me=new G;for(let fe=0;fe<ve;fe++){const V=fe*H-he;for(let ne=0;ne<te;ne++){const je=ne*B-q;me[R]=je*P,me[x]=V*D,me[S]=xe,p.push(me.x,me.y,me.z),me[R]=0,me[x]=0,me[S]=L>0?1:-1,v.push(me.x,me.y,me.z),_.push(ne/k),_.push(1-fe/b),re+=1}}for(let fe=0;fe<b;fe++)for(let V=0;V<k;V++){const ne=g+V+te*fe,je=g+V+te*(fe+1),at=g+(V+1)+te*(fe+1),ot=g+(V+1)+te*fe;h.push(ne,je,ot),h.push(je,at,ot),Q+=6}d.addGroup(y,Q,N),y+=Q,g+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ka extends bn{constructor(e=1,t=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:a},t=Math.max(3,t);const l=[],c=[],d=[],h=[],p=new G,v=new Xe;c.push(0,0,0),d.push(0,0,1),h.push(.5,.5);for(let _=0,g=3;_<=t;_++,g+=3){const y=r+_/t*a;p.x=e*Math.cos(y),p.y=e*Math.sin(y),c.push(p.x,p.y,p.z),d.push(0,0,1),v.x=(c[g]/e+1)/2,v.y=(c[g+1]/e+1)/2,h.push(v.x,v.y)}for(let _=1;_<=t;_++)l.push(_,_+1,0);this.setIndex(l),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(d,3)),this.setAttribute("uv",new en(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Rn extends bn{constructor(e=1,t=1,r=1,a=32,l=1,c=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:c,thetaStart:d,thetaLength:h};const p=this;a=Math.floor(a),l=Math.floor(l);const v=[],_=[],g=[],y=[];let M=0;const R=[],x=r/2;let S=0;P(),c===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(v),this.setAttribute("position",new en(_,3)),this.setAttribute("normal",new en(g,3)),this.setAttribute("uv",new en(y,2));function P(){const T=new G,U=new G;let L=0;const k=(t-e)/r;for(let b=0;b<=l;b++){const N=[],B=b/l,H=B*(t-e)+e;for(let q=0;q<=a;q++){const he=q/a,xe=he*h+d,te=Math.sin(xe),ve=Math.cos(xe);U.x=H*te,U.y=-B*r+x,U.z=H*ve,_.push(U.x,U.y,U.z),T.set(te,k,ve).normalize(),g.push(T.x,T.y,T.z),y.push(he,1-B),N.push(M++)}R.push(N)}for(let b=0;b<a;b++)for(let N=0;N<l;N++){const B=R[N][b],H=R[N+1][b],q=R[N+1][b+1],he=R[N][b+1];(e>0||N!==0)&&(v.push(B,H,he),L+=3),(t>0||N!==l-1)&&(v.push(H,q,he),L+=3)}p.addGroup(S,L,0),S+=L}function D(T){const U=M,L=new Xe,k=new G;let b=0;const N=T===!0?e:t,B=T===!0?1:-1;for(let q=1;q<=a;q++)_.push(0,x*B,0),g.push(0,B,0),y.push(.5,.5),M++;const H=M;for(let q=0;q<=a;q++){const xe=q/a*h+d,te=Math.cos(xe),ve=Math.sin(xe);k.x=N*ve,k.y=x*B,k.z=N*te,_.push(k.x,k.y,k.z),g.push(0,B,0),L.x=te*.5+.5,L.y=ve*.5*B+.5,y.push(L.x,L.y),M++}for(let q=0;q<a;q++){const he=U+q,xe=H+q;T===!0?v.push(xe,xe+1,he):v.push(xe+1,xe,he),b+=3}p.addGroup(S,b,T===!0?1:2),S+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zi extends Rn{constructor(e=1,t=1,r=32,a=1,l=!1,c=0,d=Math.PI*2){super(0,e,t,r,a,l,c,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:d}}static fromJSON(e){return new zi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dh extends bn{constructor(e=[],t=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:a};const l=[],c=[];d(a),p(r),v(),this.setAttribute("position",new en(l,3)),this.setAttribute("normal",new en(l.slice(),3)),this.setAttribute("uv",new en(c,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function d(P){const D=new G,T=new G,U=new G;for(let L=0;L<t.length;L+=3)y(t[L+0],D),y(t[L+1],T),y(t[L+2],U),h(D,T,U,P)}function h(P,D,T,U){const L=U+1,k=[];for(let b=0;b<=L;b++){k[b]=[];const N=P.clone().lerp(T,b/L),B=D.clone().lerp(T,b/L),H=L-b;for(let q=0;q<=H;q++)q===0&&b===L?k[b][q]=N:k[b][q]=N.clone().lerp(B,q/H)}for(let b=0;b<L;b++)for(let N=0;N<2*(L-b)-1;N++){const B=Math.floor(N/2);N%2===0?(g(k[b][B+1]),g(k[b+1][B]),g(k[b][B])):(g(k[b][B+1]),g(k[b+1][B+1]),g(k[b+1][B]))}}function p(P){const D=new G;for(let T=0;T<l.length;T+=3)D.x=l[T+0],D.y=l[T+1],D.z=l[T+2],D.normalize().multiplyScalar(P),l[T+0]=D.x,l[T+1]=D.y,l[T+2]=D.z}function v(){const P=new G;for(let D=0;D<l.length;D+=3){P.x=l[D+0],P.y=l[D+1],P.z=l[D+2];const T=x(P)/2/Math.PI+.5,U=S(P)/Math.PI+.5;c.push(T,1-U)}M(),_()}function _(){for(let P=0;P<c.length;P+=6){const D=c[P+0],T=c[P+2],U=c[P+4],L=Math.max(D,T,U),k=Math.min(D,T,U);L>.9&&k<.1&&(D<.2&&(c[P+0]+=1),T<.2&&(c[P+2]+=1),U<.2&&(c[P+4]+=1))}}function g(P){l.push(P.x,P.y,P.z)}function y(P,D){const T=P*3;D.x=e[T+0],D.y=e[T+1],D.z=e[T+2]}function M(){const P=new G,D=new G,T=new G,U=new G,L=new Xe,k=new Xe,b=new Xe;for(let N=0,B=0;N<l.length;N+=9,B+=6){P.set(l[N+0],l[N+1],l[N+2]),D.set(l[N+3],l[N+4],l[N+5]),T.set(l[N+6],l[N+7],l[N+8]),L.set(c[B+0],c[B+1]),k.set(c[B+2],c[B+3]),b.set(c[B+4],c[B+5]),U.copy(P).add(D).add(T).divideScalar(3);const H=x(U);R(L,B+0,P,H),R(k,B+2,D,H),R(b,B+4,T,H)}}function R(P,D,T,U){U<0&&P.x===1&&(c[D]=P.x-1),T.x===0&&T.z===0&&(c[D]=U/2/Math.PI+.5)}function x(P){return Math.atan2(P.z,-P.x)}function S(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dh(e.vertices,e.indices,e.radius,e.detail)}}class vs extends Dh{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,a=1/r,l=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],c=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(l,c,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vs(e.radius,e.detail)}}class Er{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,a=this.getPoint(0),l=0;t.push(0);for(let c=1;c<=e;c++)r=this.getPoint(c/e),l+=r.distanceTo(a),t.push(l),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const r=this.getLengths();let a=0;const l=r.length;let c;t?c=t:c=e*r[l-1];let d=0,h=l-1,p;for(;d<=h;)if(a=Math.floor(d+(h-d)/2),p=r[a]-c,p<0)d=a+1;else if(p>0)h=a-1;else{h=a;break}if(a=h,r[a]===c)return a/(l-1);const v=r[a],g=r[a+1]-v,y=(c-v)/g;return(a+y)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const c=this.getPoint(a),d=this.getPoint(l),h=t||(c.isVector2?new Xe:new G);return h.copy(d).sub(c).normalize(),h}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){const r=new G,a=[],l=[],c=[],d=new G,h=new un;for(let y=0;y<=e;y++){const M=y/e;a[y]=this.getTangentAt(M,new G)}l[0]=new G,c[0]=new G;let p=Number.MAX_VALUE;const v=Math.abs(a[0].x),_=Math.abs(a[0].y),g=Math.abs(a[0].z);v<=p&&(p=v,r.set(1,0,0)),_<=p&&(p=_,r.set(0,1,0)),g<=p&&r.set(0,0,1),d.crossVectors(a[0],r).normalize(),l[0].crossVectors(a[0],d),c[0].crossVectors(a[0],l[0]);for(let y=1;y<=e;y++){if(l[y]=l[y-1].clone(),c[y]=c[y-1].clone(),d.crossVectors(a[y-1],a[y]),d.length()>Number.EPSILON){d.normalize();const M=Math.acos(zt(a[y-1].dot(a[y]),-1,1));l[y].applyMatrix4(h.makeRotationAxis(d,M))}c[y].crossVectors(a[y],l[y])}if(t===!0){let y=Math.acos(zt(l[0].dot(l[e]),-1,1));y/=e,a[0].dot(d.crossVectors(l[0],l[e]))>0&&(y=-y);for(let M=1;M<=e;M++)l[M].applyMatrix4(h.makeRotationAxis(a[M],y*M)),c[M].crossVectors(a[M],l[M])}return{tangents:a,normals:l,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ih extends Er{constructor(e=0,t=0,r=1,a=1,l=0,c=Math.PI*2,d=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=a,this.aStartAngle=l,this.aEndAngle=c,this.aClockwise=d,this.aRotation=h}getPoint(e,t=new Xe){const r=t,a=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const c=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=a;for(;l>a;)l-=a;l<Number.EPSILON&&(c?l=0:l=a),this.aClockwise===!0&&!c&&(l===a?l=-a:l=l-a);const d=this.aStartAngle+e*l;let h=this.aX+this.xRadius*Math.cos(d),p=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const v=Math.cos(this.aRotation),_=Math.sin(this.aRotation),g=h-this.aX,y=p-this.aY;h=g*v-y*_+this.aX,p=g*_+y*v+this.aY}return r.set(h,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ly extends Ih{constructor(e,t,r,a,l,c){super(e,t,r,r,a,l,c),this.isArcCurve=!0,this.type="ArcCurve"}}function Uh(){let s=0,e=0,t=0,r=0;function a(l,c,d,h){s=l,e=d,t=-3*l+3*c-2*d-h,r=2*l-2*c+d+h}return{initCatmullRom:function(l,c,d,h,p){a(c,d,p*(d-l),p*(h-c))},initNonuniformCatmullRom:function(l,c,d,h,p,v,_){let g=(c-l)/p-(d-l)/(p+v)+(d-c)/v,y=(d-c)/v-(h-c)/(v+_)+(h-d)/_;g*=v,y*=v,a(c,d,g,y)},calc:function(l){const c=l*l,d=c*l;return s+e*l+t*c+r*d}}}const H0=new G,G0=new G,rf=new Uh,sf=new Uh,af=new Uh;class Dy extends Er{constructor(e=[],t=!1,r="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=a}getPoint(e,t=new G){const r=t,a=this.points,l=a.length,c=(l-(this.closed?0:1))*e;let d=Math.floor(c),h=c-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/l)+1)*l:h===0&&d===l-1&&(d=l-2,h=1);let p,v;this.closed||d>0?p=a[(d-1)%l]:(G0.subVectors(a[0],a[1]).add(a[0]),p=G0);const _=a[d%l],g=a[(d+1)%l];if(this.closed||d+2<l?v=a[(d+2)%l]:(H0.subVectors(a[l-1],a[l-2]).add(a[l-1]),v=H0),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let M=Math.pow(p.distanceToSquared(_),y),R=Math.pow(_.distanceToSquared(g),y),x=Math.pow(g.distanceToSquared(v),y);R<1e-4&&(R=1),M<1e-4&&(M=R),x<1e-4&&(x=R),rf.initNonuniformCatmullRom(p.x,_.x,g.x,v.x,M,R,x),sf.initNonuniformCatmullRom(p.y,_.y,g.y,v.y,M,R,x),af.initNonuniformCatmullRom(p.z,_.z,g.z,v.z,M,R,x)}else this.curveType==="catmullrom"&&(rf.initCatmullRom(p.x,_.x,g.x,v.x,this.tension),sf.initCatmullRom(p.y,_.y,g.y,v.y,this.tension),af.initCatmullRom(p.z,_.z,g.z,v.z,this.tension));return r.set(rf.calc(h),sf.calc(h),af.calc(h)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new G().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function W0(s,e,t,r,a){const l=(r-e)*.5,c=(a-t)*.5,d=s*s,h=s*d;return(2*t-2*r+l+c)*h+(-3*t+3*r-2*l-c)*d+l*s+t}function Iy(s,e){const t=1-s;return t*t*e}function Uy(s,e){return 2*(1-s)*s*e}function Fy(s,e){return s*s*e}function Vo(s,e,t,r){return Iy(s,e)+Uy(s,t)+Fy(s,r)}function Oy(s,e){const t=1-s;return t*t*t*e}function ky(s,e){const t=1-s;return 3*t*t*s*e}function zy(s,e){return 3*(1-s)*s*s*e}function By(s,e){return s*s*s*e}function Ho(s,e,t,r,a){return Oy(s,e)+ky(s,t)+zy(s,r)+By(s,a)}class sx extends Er{constructor(e=new Xe,t=new Xe,r=new Xe,a=new Xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new Xe){const r=t,a=this.v0,l=this.v1,c=this.v2,d=this.v3;return r.set(Ho(e,a.x,l.x,c.x,d.x),Ho(e,a.y,l.y,c.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vy extends Er{constructor(e=new G,t=new G,r=new G,a=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new G){const r=t,a=this.v0,l=this.v1,c=this.v2,d=this.v3;return r.set(Ho(e,a.x,l.x,c.x,d.x),Ho(e,a.y,l.y,c.y,d.y),Ho(e,a.z,l.z,c.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ax extends Er{constructor(e=new Xe,t=new Xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Xe){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hy extends Er{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ox extends Er{constructor(e=new Xe,t=new Xe,r=new Xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Xe){const r=t,a=this.v0,l=this.v1,c=this.v2;return r.set(Vo(e,a.x,l.x,c.x),Vo(e,a.y,l.y,c.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ch extends Er{constructor(e=new G,t=new G,r=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new G){const r=t,a=this.v0,l=this.v1,c=this.v2;return r.set(Vo(e,a.x,l.x,c.x),Vo(e,a.y,l.y,c.y),Vo(e,a.z,l.z,c.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lx extends Er{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Xe){const r=t,a=this.points,l=(a.length-1)*e,c=Math.floor(l),d=l-c,h=a[c===0?c:c-1],p=a[c],v=a[c>a.length-2?a.length-1:c+1],_=a[c>a.length-3?a.length-1:c+2];return r.set(W0(d,h.x,p.x,v.x,_.x),W0(d,h.y,p.y,v.y,_.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new Xe().fromArray(a))}return this}}var X0=Object.freeze({__proto__:null,ArcCurve:Ly,CatmullRomCurve3:Dy,CubicBezierCurve:sx,CubicBezierCurve3:Vy,EllipseCurve:Ih,LineCurve:ax,LineCurve3:Hy,QuadraticBezierCurve:ox,QuadraticBezierCurve3:ch,SplineCurve:lx});class Gy extends Er{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new X0[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),a=this.getCurveLengths();let l=0;for(;l<a.length;){if(a[l]>=r){const c=a[l]-r,d=this.curves[l],h=d.getLength(),p=h===0?0:1-c/h;return d.getPointAt(p,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,a=this.curves.length;r<a;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let a=0,l=this.curves;a<l.length;a++){const c=l[a],d=c.isEllipseCurve?e*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?e*c.points.length:e,h=c.getPoints(d);for(let p=0;p<h.length;p++){const v=h[p];r&&r.equals(v)||(t.push(v),r=v)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const a=e.curves[t];this.curves.push(new X0[a.type]().fromJSON(a))}return this}}class j0 extends Gy{constructor(e){super(),this.type="Path",this.currentPoint=new Xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new ax(this.currentPoint.clone(),new Xe(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,a){const l=new ox(this.currentPoint.clone(),new Xe(e,t),new Xe(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}bezierCurveTo(e,t,r,a,l,c){const d=new sx(this.currentPoint.clone(),new Xe(e,t),new Xe(r,a),new Xe(l,c));return this.curves.push(d),this.currentPoint.set(l,c),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new lx(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,a,l,c){const d=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+d,t+h,r,a,l,c),this}absarc(e,t,r,a,l,c){return this.absellipse(e,t,r,r,a,l,c),this}ellipse(e,t,r,a,l,c,d,h){const p=this.currentPoint.x,v=this.currentPoint.y;return this.absellipse(e+p,t+v,r,a,l,c,d,h),this}absellipse(e,t,r,a,l,c,d,h){const p=new Ih(e,t,r,a,l,c,d,h);if(this.curves.length>0){const _=p.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(p);const v=p.getPoint(1);return this.currentPoint.copy(v),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class cx extends j0{constructor(e){super(e),this.uuid=ta(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let r=0,a=this.holes.length;r<a;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){const a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const a=e.holes[t];this.holes.push(new j0().fromJSON(a))}return this}}function Wy(s,e,t=2){const r=e&&e.length,a=r?e[0]*t:s.length;let l=ux(s,0,a,t,!0);const c=[];if(!l||l.next===l.prev)return c;let d,h,p;if(r&&(l=qy(s,e,l,t)),s.length>80*t){d=s[0],h=s[1];let v=d,_=h;for(let g=t;g<a;g+=t){const y=s[g],M=s[g+1];y<d&&(d=y),M<h&&(h=M),y>v&&(v=y),M>_&&(_=M)}p=Math.max(v-d,_-h),p=p!==0?32767/p:0}return qo(l,c,t,d,h,p,0),c}function ux(s,e,t,r,a){let l;if(a===a1(s,e,t,r)>0)for(let c=e;c<t;c+=r)l=Y0(c/r|0,s[c],s[c+1],l);else for(let c=t-r;c>=e;c-=r)l=Y0(c/r|0,s[c],s[c+1],l);return l&&ja(l,l.next)&&(Ko(l),l=l.next),l}function ea(s,e){if(!s)return s;e||(e=s);let t=s,r;do if(r=!1,!t.steiner&&(ja(t,t.next)||yn(t.prev,t,t.next)===0)){if(Ko(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function qo(s,e,t,r,a,l,c){if(!s)return;!c&&l&&e1(s,r,a,l);let d=s;for(;s.prev!==s.next;){const h=s.prev,p=s.next;if(l?jy(s,r,a,l):Xy(s)){e.push(h.i,s.i,p.i),Ko(s),s=p.next,d=p.next;continue}if(s=p,s===d){c?c===1?(s=Yy(ea(s),e),qo(s,e,t,r,a,l,2)):c===2&&$y(s,e,t,r,a,l):qo(ea(s),e,t,r,a,l,1);break}}}function Xy(s){const e=s.prev,t=s,r=s.next;if(yn(e,t,r)>=0)return!1;const a=e.x,l=t.x,c=r.x,d=e.y,h=t.y,p=r.y,v=Math.min(a,l,c),_=Math.min(d,h,p),g=Math.max(a,l,c),y=Math.max(d,h,p);let M=r.next;for(;M!==e;){if(M.x>=v&&M.x<=g&&M.y>=_&&M.y<=y&&Oo(a,d,l,h,c,p,M.x,M.y)&&yn(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function jy(s,e,t,r){const a=s.prev,l=s,c=s.next;if(yn(a,l,c)>=0)return!1;const d=a.x,h=l.x,p=c.x,v=a.y,_=l.y,g=c.y,y=Math.min(d,h,p),M=Math.min(v,_,g),R=Math.max(d,h,p),x=Math.max(v,_,g),S=uh(y,M,e,t,r),P=uh(R,x,e,t,r);let D=s.prevZ,T=s.nextZ;for(;D&&D.z>=S&&T&&T.z<=P;){if(D.x>=y&&D.x<=R&&D.y>=M&&D.y<=x&&D!==a&&D!==c&&Oo(d,v,h,_,p,g,D.x,D.y)&&yn(D.prev,D,D.next)>=0||(D=D.prevZ,T.x>=y&&T.x<=R&&T.y>=M&&T.y<=x&&T!==a&&T!==c&&Oo(d,v,h,_,p,g,T.x,T.y)&&yn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;D&&D.z>=S;){if(D.x>=y&&D.x<=R&&D.y>=M&&D.y<=x&&D!==a&&D!==c&&Oo(d,v,h,_,p,g,D.x,D.y)&&yn(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;T&&T.z<=P;){if(T.x>=y&&T.x<=R&&T.y>=M&&T.y<=x&&T!==a&&T!==c&&Oo(d,v,h,_,p,g,T.x,T.y)&&yn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Yy(s,e){let t=s;do{const r=t.prev,a=t.next.next;!ja(r,a)&&fx(r,t,t.next,a)&&Zo(r,a)&&Zo(a,r)&&(e.push(r.i,t.i,a.i),Ko(t),Ko(t.next),t=s=a),t=t.next}while(t!==s);return ea(t)}function $y(s,e,t,r,a,l){let c=s;do{let d=c.next.next;for(;d!==c.prev;){if(c.i!==d.i&&i1(c,d)){let h=hx(c,d);c=ea(c,c.next),h=ea(h,h.next),qo(c,e,t,r,a,l,0),qo(h,e,t,r,a,l,0);return}d=d.next}c=c.next}while(c!==s)}function qy(s,e,t,r){const a=[];for(let l=0,c=e.length;l<c;l++){const d=e[l]*r,h=l<c-1?e[l+1]*r:s.length,p=ux(s,d,h,r,!1);p===p.next&&(p.steiner=!0),a.push(n1(p))}a.sort(Zy);for(let l=0;l<a.length;l++)t=Ky(a[l],t);return t}function Zy(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const r=(s.next.y-s.y)/(s.next.x-s.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=r-a}return t}function Ky(s,e){const t=Jy(s,e);if(!t)return e;const r=hx(t,s);return ea(r,r.next),ea(t,t.next)}function Jy(s,e){let t=e;const r=s.x,a=s.y;let l=-1/0,c;if(ja(s,t))return t;do{if(ja(s,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=r&&_>l&&(l=_,c=t.x<t.next.x?t:t.next,_===r))return c}t=t.next}while(t!==e);if(!c)return null;const d=c,h=c.x,p=c.y;let v=1/0;t=c;do{if(r>=t.x&&t.x>=h&&r!==t.x&&dx(a<p?r:l,a,h,p,a<p?l:r,a,t.x,t.y)){const _=Math.abs(a-t.y)/(r-t.x);Zo(t,s)&&(_<v||_===v&&(t.x>c.x||t.x===c.x&&Qy(c,t)))&&(c=t,v=_)}t=t.next}while(t!==d);return c}function Qy(s,e){return yn(s.prev,s,e.prev)<0&&yn(e.next,s,s.next)<0}function e1(s,e,t,r){let a=s;do a.z===0&&(a.z=uh(a.x,a.y,e,t,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==s);a.prevZ.nextZ=null,a.prevZ=null,t1(a)}function t1(s){let e,t=1;do{let r=s,a;s=null;let l=null;for(e=0;r;){e++;let c=r,d=0;for(let p=0;p<t&&(d++,c=c.nextZ,!!c);p++);let h=t;for(;d>0||h>0&&c;)d!==0&&(h===0||!c||r.z<=c.z)?(a=r,r=r.nextZ,d--):(a=c,c=c.nextZ,h--),l?l.nextZ=a:s=a,a.prevZ=l,l=a;r=c}l.nextZ=null,t*=2}while(e>1);return s}function uh(s,e,t,r,a){return s=(s-t)*a|0,e=(e-r)*a|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function n1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function dx(s,e,t,r,a,l,c,d){return(a-c)*(e-d)>=(s-c)*(l-d)&&(s-c)*(r-d)>=(t-c)*(e-d)&&(t-c)*(l-d)>=(a-c)*(r-d)}function Oo(s,e,t,r,a,l,c,d){return!(s===c&&e===d)&&dx(s,e,t,r,a,l,c,d)}function i1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!r1(s,e)&&(Zo(s,e)&&Zo(e,s)&&s1(s,e)&&(yn(s.prev,s,e.prev)||yn(s,e.prev,e))||ja(s,e)&&yn(s.prev,s,s.next)>0&&yn(e.prev,e,e.next)>0)}function yn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ja(s,e){return s.x===e.x&&s.y===e.y}function fx(s,e,t,r){const a=Mc(yn(s,e,t)),l=Mc(yn(s,e,r)),c=Mc(yn(t,r,s)),d=Mc(yn(t,r,e));return!!(a!==l&&c!==d||a===0&&Sc(s,t,e)||l===0&&Sc(s,r,e)||c===0&&Sc(t,s,r)||d===0&&Sc(t,e,r))}function Sc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Mc(s){return s>0?1:s<0?-1:0}function r1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&fx(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Zo(s,e){return yn(s.prev,s,s.next)<0?yn(s,e,s.next)>=0&&yn(s,s.prev,e)>=0:yn(s,e,s.prev)<0||yn(s,s.next,e)<0}function s1(s,e){let t=s,r=!1;const a=(s.x+e.x)/2,l=(s.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&a<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==s);return r}function hx(s,e){const t=dh(s.i,s.x,s.y),r=dh(e.i,e.x,e.y),a=s.next,l=e.prev;return s.next=e,e.prev=s,t.next=a,a.prev=t,r.next=t,t.prev=r,l.next=r,r.prev=l,r}function Y0(s,e,t,r){const a=dh(s,e,t);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function Ko(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function dh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function a1(s,e,t,r){let a=0;for(let l=e,c=t-r;l<t;l+=r)a+=(s[c]-s[l])*(s[l+1]+s[c+1]),c=l;return a}class o1{static triangulate(e,t,r=2){return Wy(e,t,r)}}class Go{static area(e){const t=e.length;let r=0;for(let a=t-1,l=0;l<t;a=l++)r+=e[a].x*e[l].y-e[l].x*e[a].y;return r*.5}static isClockWise(e){return Go.area(e)<0}static triangulateShape(e,t){const r=[],a=[],l=[];$0(e),q0(r,e);let c=e.length;t.forEach($0);for(let h=0;h<t.length;h++)a.push(c),c+=t[h].length,q0(r,t[h]);const d=o1.triangulate(r,a);for(let h=0;h<d.length;h+=3)l.push(d.slice(h,h+3));return l}}function $0(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function q0(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class ys extends bn{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,c=t/2,d=Math.floor(r),h=Math.floor(a),p=d+1,v=h+1,_=e/d,g=t/h,y=[],M=[],R=[],x=[];for(let S=0;S<v;S++){const P=S*g-c;for(let D=0;D<p;D++){const T=D*_-l;M.push(T,-P,0),R.push(0,0,1),x.push(D/d),x.push(1-S/h)}}for(let S=0;S<h;S++)for(let P=0;P<d;P++){const D=P+p*S,T=P+p*(S+1),U=P+1+p*(S+1),L=P+1+p*S;y.push(D,T,L),y.push(T,U,L)}this.setIndex(y),this.setAttribute("position",new en(M,3)),this.setAttribute("normal",new en(R,3)),this.setAttribute("uv",new en(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fh extends bn{constructor(e=.5,t=1,r=32,a=1,l=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:a,thetaStart:l,thetaLength:c},r=Math.max(3,r),a=Math.max(1,a);const d=[],h=[],p=[],v=[];let _=e;const g=(t-e)/a,y=new G,M=new Xe;for(let R=0;R<=a;R++){for(let x=0;x<=r;x++){const S=l+x/r*c;y.x=_*Math.cos(S),y.y=_*Math.sin(S),h.push(y.x,y.y,y.z),p.push(0,0,1),M.x=(y.x/t+1)/2,M.y=(y.y/t+1)/2,v.push(M.x,M.y)}_+=g}for(let R=0;R<a;R++){const x=R*(r+1);for(let S=0;S<r;S++){const P=S+x,D=P,T=P+r+1,U=P+r+2,L=P+1;d.push(D,T,L),d.push(T,U,L)}}this.setIndex(d),this.setAttribute("position",new en(h,3)),this.setAttribute("normal",new en(p,3)),this.setAttribute("uv",new en(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Wo extends bn{constructor(e=new cx([new Xe(0,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const r=[],a=[],l=[],c=[];let d=0,h=0;if(Array.isArray(e)===!1)p(e);else for(let v=0;v<e.length;v++)p(e[v]),this.addGroup(d,h,v),d+=h,h=0;this.setIndex(r),this.setAttribute("position",new en(a,3)),this.setAttribute("normal",new en(l,3)),this.setAttribute("uv",new en(c,2));function p(v){const _=a.length/3,g=v.extractPoints(t);let y=g.shape;const M=g.holes;Go.isClockWise(y)===!1&&(y=y.reverse());for(let x=0,S=M.length;x<S;x++){const P=M[x];Go.isClockWise(P)===!0&&(M[x]=P.reverse())}const R=Go.triangulateShape(y,M);for(let x=0,S=M.length;x<S;x++){const P=M[x];y=y.concat(P)}for(let x=0,S=y.length;x<S;x++){const P=y[x];a.push(P.x,P.y,0),l.push(0,0,1),c.push(P.x,P.y)}for(let x=0,S=R.length;x<S;x++){const P=R[x],D=P[0]+_,T=P[1]+_,U=P[2]+_;r.push(D,T,U),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return l1(t,e)}static fromJSON(e,t){const r=[];for(let a=0,l=e.shapes.length;a<l;a++){const c=t[e.shapes[a]];r.push(c)}return new Wo(r,e.curveSegments)}}function l1(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,r=s.length;t<r;t++){const a=s[t];e.shapes.push(a.uuid)}else e.shapes.push(s.uuid);return e}class Ys extends bn{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,c=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:c,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(c+d,Math.PI);let p=0;const v=[],_=new G,g=new G,y=[],M=[],R=[],x=[];for(let S=0;S<=r;S++){const P=[],D=S/r,T=c+D*d,U=e*Math.cos(T),L=Math.sqrt(e*e-U*U);let k=0;S===0&&c===0?k=.5/t:S===r&&h===Math.PI&&(k=-.5/t);for(let b=0;b<=t;b++){const N=b/t,B=a+N*l;_.x=-L*Math.cos(B),_.y=U,_.z=L*Math.sin(B),M.push(_.x,_.y,_.z),g.copy(_).normalize(),R.push(g.x,g.y,g.z),x.push(N+k,1-D),P.push(p++)}v.push(P)}for(let S=0;S<r;S++)for(let P=0;P<t;P++){const D=v[S][P+1],T=v[S][P],U=v[S+1][P],L=v[S+1][P+1];(S!==0||c>0)&&y.push(D,T,L),(S!==r-1||h<Math.PI)&&y.push(T,U,L)}this.setIndex(y),this.setAttribute("position",new en(M,3)),this.setAttribute("normal",new en(R,3)),this.setAttribute("uv",new en(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ys(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ya(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];if(Z0(a))a.isRenderTargetTexture?(Mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone();else if(Array.isArray(a))if(Z0(a[0])){const l=[];for(let c=0,d=a.length;c<d;c++)l[c]=a[c].clone();e[t][r]=l}else e[t][r]=a.slice();else e[t][r]=a}}return e}function li(s){const e={};for(let t=0;t<s.length;t++){const r=Ya(s[t]);for(const a in r)e[a]=r[a]}return e}function Z0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function c1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function px(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ht.workingColorSpace}const u1={clone:Ya,merge:li};var d1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mr extends As{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d1,this.fragmentShader=f1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ya(e.uniforms),this.uniformsGroups=c1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const c=this.uniforms[a].value;c&&c.isTexture?t.uniforms[a]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[a]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[a]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[a]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[a]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[a]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[a]={type:"m4",value:c.toArray()}:t.uniforms[a]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const a=e.uniforms[r];switch(this.uniforms[r]={},a.type){case"t":this.uniforms[r].value=t[a.value]||null;break;case"c":this.uniforms[r].value=new bt().setHex(a.value);break;case"v2":this.uniforms[r].value=new Xe().fromArray(a.value);break;case"v3":this.uniforms[r].value=new G().fromArray(a.value);break;case"v4":this.uniforms[r].value=new _n().fromArray(a.value);break;case"m3":this.uniforms[r].value=new Ct().fromArray(a.value);break;case"m4":this.uniforms[r].value=new un().fromArray(a.value);break;default:this.uniforms[r].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class h1 extends Mr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wc extends As{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new bt(16777215),this.specular=new bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jr,this.combine=Yc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class K0 extends As{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jr,this.combine=Yc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class p1 extends As{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=D_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class m1 extends As{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class g1 extends Lh{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class qc extends In{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class x1 extends qc{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const of=new un,J0=new G,Q0=new G;class mx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nh,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new _n(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;J0.setFromMatrixPosition(e.matrixWorld),t.position.copy(J0),Q0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Q0),t.updateMatrixWorld(),of.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Yo||t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(of)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ec=new G,bc=new bs,pr=new G;class gx extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=vr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ec,bc,pr),pr.x===1&&pr.y===1&&pr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,bc,pr.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(Ec,bc,pr),pr.x===1&&pr.y===1&&pr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,bc,pr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ms=new G,eg=new Xe,tg=new Xe;class Ci extends gx{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=$o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,eg,tg),t.subVectors(tg,eg)}setViewOffset(e,t,r,a,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zo*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,p=c.fullHeight;l+=c.offsetX*a/h,t-=c.offsetY*r/p,a*=c.width/h,r*=c.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class v1 extends mx{constructor(){super(new Ci(90,1,.5,500)),this.isPointLightShadow=!0}}class ng extends qc{constructor(e,t,r=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=a,this.shadow=new v1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Oh extends gx{constructor(e=-1,t=1,r=1,a=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,c=r+e,d=a+t,h=a-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,c=l+p*this.view.width,d-=v*this.view.offsetY,h=d-v*this.view.height}this.projectionMatrix.makeOrthographic(l,c,d,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _1 extends mx{constructor(){super(new Oh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class y1 extends qc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new _1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class S1 extends qc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ia=-90,Ua=1;class M1 extends In{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Ci(Ia,Ua,e,t);a.layers=this.layers,this.add(a);const l=new Ci(Ia,Ua,e,t);l.layers=this.layers,this.add(l);const c=new Ci(Ia,Ua,e,t);c.layers=this.layers,this.add(c);const d=new Ci(Ia,Ua,e,t);d.layers=this.layers,this.add(d);const h=new Ci(Ia,Ua,e,t);h.layers=this.layers,this.add(h);const p=new Ci(Ia,Ua,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,c,d,h]=t;for(const p of t)this.remove(p);if(e===vr)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Yo)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,d,h,p,v]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const R=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(r,0,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(r,2,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,3,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(r,4,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.generateMipmaps=R,e.setRenderTarget(r,5,a),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,v),e.setRenderTarget(_,g,y),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class w1 extends Ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const ig=new un;class E1{constructor(e,t,r=0,a=1/0){this.ray=new el(e,t),this.near=r,this.far=a,this.camera=null,this.layers=new Rh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):jt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ig.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ig),this}intersectObject(e,t=!0,r=[]){return fh(e,this,r,t),r.sort(rg),r}intersectObjects(e,t=!0,r=[]){for(let a=0,l=e.length;a<l;a++)fh(e[a],this,r,t);return r.sort(rg),r}}function rg(s,e){return s.distance-e.distance}function fh(s,e,t,r){let a=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(a=!1),a===!0&&r===!0){const l=s.children;for(let c=0,d=l.length;c<d;c++)fh(l[c],e,t,!0)}}class sg{constructor(e=1,t=0,r=0){this.radius=e,this.phi=t,this.theta=r}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(zt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Gh=class Gh{constructor(e,t,r,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let r=0;r<4;r++)this.elements[r]=e[r+t];return this}set(e,t,r,a){const l=this.elements;return l[0]=e,l[2]=t,l[1]=r,l[3]=a,this}};Gh.prototype.isMatrix2=!0;let ag=Gh;class b1 extends Ts{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Mt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function og(s,e,t,r){const a=T1(r);switch(t){case qg:return s*e;case Kg:return s*e/a.components*a.byteLength;case Mh:return s*e/a.components*a.byteLength;case Qs:return s*e*2/a.components*a.byteLength;case wh:return s*e*2/a.components*a.byteLength;case Zg:return s*e*3/a.components*a.byteLength;case ir:return s*e*4/a.components*a.byteLength;case Eh:return s*e*4/a.components*a.byteLength;case Lc:case Dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ic:case Uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Lf:case If:return Math.max(s,16)*Math.max(e,8)/4;case Nf:case Df:return Math.max(s,8)*Math.max(e,8)/2;case Uf:case Ff:case kf:case zf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Of:case Oc:case Bf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hf:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Gf:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Wf:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Xf:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case jf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Yf:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case $f:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case qf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Zf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Kf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Jf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Qf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case eh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case th:case nh:case ih:return Math.ceil(s/4)*Math.ceil(e/4)*16;case rh:case sh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case kc:case ah:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T1(s){switch(s){case Ri:case Xg:return{byteLength:1,components:1};case Xo:case jg:case Wr:return{byteLength:2,components:1};case yh:case Sh:return{byteLength:2,components:4};case Sr:case _h:case xr:return{byteLength:4,components:1};case Yg:case $g:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xh}}));typeof window<"u"&&(window.__THREE__?Mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xx(){let s=null,e=!1,t=null,r=null;function a(l,c){t(l,c),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function A1(s){const e=new WeakMap;function t(d,h){const p=d.array,v=d.usage,_=p.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,p,v),d.onUploadCallback();let y;if(p instanceof Float32Array)y=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=s.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=s.SHORT;else if(p instanceof Uint32Array)y=s.UNSIGNED_INT;else if(p instanceof Int32Array)y=s.INT;else if(p instanceof Int8Array)y=s.BYTE;else if(p instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:_}}function r(d,h,p){const v=h.array,_=h.updateRanges;if(s.bindBuffer(p,d),_.length===0)s.bufferSubData(p,0,v);else{_.sort((y,M)=>y.start-M.start);let g=0;for(let y=1;y<_.length;y++){const M=_[g],R=_[y];R.start<=M.start+M.count+1?M.count=Math.max(M.count,R.start+R.count-M.start):(++g,_[g]=R)}_.length=g+1;for(let y=0,M=_.length;y<M;y++){const R=_[y];s.bufferSubData(p,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function c(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,h));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,h),p.version=d.version}}return{get:a,remove:l,update:c}}var C1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R1=`#ifdef USE_ALPHAHASH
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
#endif`,P1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I1=`#ifdef USE_AOMAP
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
#endif`,U1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F1=`#ifdef USE_BATCHING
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
#endif`,O1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V1=`#ifdef USE_IRIDESCENCE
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
#endif`,H1=`#ifdef USE_BUMPMAP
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
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,K1=`#define PI 3.141592653589793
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
} // validated`,J1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Q1=`vec3 transformedNormal = objectNormal;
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
#endif`,eS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rS="gl_FragColor = linearToOutputTexel( gl_FragColor );",sS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aS=`#ifdef USE_ENVMAP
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
#endif`,oS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,lS=`#ifdef USE_ENVMAP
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
#endif`,cS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uS=`#ifdef USE_ENVMAP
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
#endif`,dS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mS=`#ifdef USE_GRADIENTMAP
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
}`,gS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_S=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yS=`#ifdef USE_ENVMAP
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
#endif`,SS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,MS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ES=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bS=`PhysicalMaterial material;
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
#endif`,TS=`uniform sampler2D dfgLUT;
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
}`,AS=`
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
#endif`,CS=`#if defined( RE_IndirectDiffuse )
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
#endif`,RS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,PS=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,NS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,LS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,US=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,FS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,OS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kS=`#if defined( USE_POINTS_UV )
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
#endif`,zS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,BS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,VS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,GS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WS=`#ifdef USE_MORPHTARGETS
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
#endif`,XS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,YS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$S=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,KS=`#ifdef USE_NORMALMAP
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
#endif`,JS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,QS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hM=`float getShadowMask() {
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
}`,pM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mM=`#ifdef USE_SKINNING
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
#endif`,gM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xM=`#ifdef USE_SKINNING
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
#endif`,vM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_M=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MM=`#ifdef USE_TRANSMISSION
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
#endif`,wM=`#ifdef USE_TRANSMISSION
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
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const CM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RM=`uniform sampler2D t2D;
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
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,LM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IM=`#include <common>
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
}`,UM=`#if DEPTH_PACKING == 3200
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
}`,FM=`#define DISTANCE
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
}`,OM=`#define DISTANCE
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
}`,kM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BM=`uniform float scale;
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
}`,VM=`uniform vec3 diffuse;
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
}`,HM=`#include <common>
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
}`,GM=`uniform vec3 diffuse;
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
}`,WM=`#define LAMBERT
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
}`,XM=`#define LAMBERT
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
}`,jM=`#define MATCAP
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
}`,YM=`#define MATCAP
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
}`,$M=`#define NORMAL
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
}`,qM=`#define NORMAL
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
}`,ZM=`#define PHONG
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
}`,KM=`#define PHONG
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
}`,JM=`#define STANDARD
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
}`,QM=`#define STANDARD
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
}`,e2=`#define TOON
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
}`,t2=`#define TOON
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
}`,n2=`uniform float size;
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
}`,i2=`uniform vec3 diffuse;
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
}`,r2=`#include <common>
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
}`,s2=`uniform vec3 color;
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
}`,a2=`uniform float rotation;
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
}`,o2=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:C1,alphahash_pars_fragment:R1,alphamap_fragment:P1,alphamap_pars_fragment:N1,alphatest_fragment:L1,alphatest_pars_fragment:D1,aomap_fragment:I1,aomap_pars_fragment:U1,batching_pars_vertex:F1,batching_vertex:O1,begin_vertex:k1,beginnormal_vertex:z1,bsdfs:B1,iridescence_fragment:V1,bumpmap_pars_fragment:H1,clipping_planes_fragment:G1,clipping_planes_pars_fragment:W1,clipping_planes_pars_vertex:X1,clipping_planes_vertex:j1,color_fragment:Y1,color_pars_fragment:$1,color_pars_vertex:q1,color_vertex:Z1,common:K1,cube_uv_reflection_fragment:J1,defaultnormal_vertex:Q1,displacementmap_pars_vertex:eS,displacementmap_vertex:tS,emissivemap_fragment:nS,emissivemap_pars_fragment:iS,colorspace_fragment:rS,colorspace_pars_fragment:sS,envmap_fragment:aS,envmap_common_pars_fragment:oS,envmap_pars_fragment:lS,envmap_pars_vertex:cS,envmap_physical_pars_fragment:yS,envmap_vertex:uS,fog_vertex:dS,fog_pars_vertex:fS,fog_fragment:hS,fog_pars_fragment:pS,gradientmap_pars_fragment:mS,lightmap_pars_fragment:gS,lights_lambert_fragment:xS,lights_lambert_pars_fragment:vS,lights_pars_begin:_S,lights_toon_fragment:SS,lights_toon_pars_fragment:MS,lights_phong_fragment:wS,lights_phong_pars_fragment:ES,lights_physical_fragment:bS,lights_physical_pars_fragment:TS,lights_fragment_begin:AS,lights_fragment_maps:CS,lights_fragment_end:RS,lightprobes_pars_fragment:PS,logdepthbuf_fragment:NS,logdepthbuf_pars_fragment:LS,logdepthbuf_pars_vertex:DS,logdepthbuf_vertex:IS,map_fragment:US,map_pars_fragment:FS,map_particle_fragment:OS,map_particle_pars_fragment:kS,metalnessmap_fragment:zS,metalnessmap_pars_fragment:BS,morphinstance_vertex:VS,morphcolor_vertex:HS,morphnormal_vertex:GS,morphtarget_pars_vertex:WS,morphtarget_vertex:XS,normal_fragment_begin:jS,normal_fragment_maps:YS,normal_pars_fragment:$S,normal_pars_vertex:qS,normal_vertex:ZS,normalmap_pars_fragment:KS,clearcoat_normal_fragment_begin:JS,clearcoat_normal_fragment_maps:QS,clearcoat_pars_fragment:eM,iridescence_pars_fragment:tM,opaque_fragment:nM,packing:iM,premultiplied_alpha_fragment:rM,project_vertex:sM,dithering_fragment:aM,dithering_pars_fragment:oM,roughnessmap_fragment:lM,roughnessmap_pars_fragment:cM,shadowmap_pars_fragment:uM,shadowmap_pars_vertex:dM,shadowmap_vertex:fM,shadowmask_pars_fragment:hM,skinbase_vertex:pM,skinning_pars_vertex:mM,skinning_vertex:gM,skinnormal_vertex:xM,specularmap_fragment:vM,specularmap_pars_fragment:_M,tonemapping_fragment:yM,tonemapping_pars_fragment:SM,transmission_fragment:MM,transmission_pars_fragment:wM,uv_pars_fragment:EM,uv_pars_vertex:bM,uv_vertex:TM,worldpos_vertex:AM,background_vert:CM,background_frag:RM,backgroundCube_vert:PM,backgroundCube_frag:NM,cube_vert:LM,cube_frag:DM,depth_vert:IM,depth_frag:UM,distance_vert:FM,distance_frag:OM,equirect_vert:kM,equirect_frag:zM,linedashed_vert:BM,linedashed_frag:VM,meshbasic_vert:HM,meshbasic_frag:GM,meshlambert_vert:WM,meshlambert_frag:XM,meshmatcap_vert:jM,meshmatcap_frag:YM,meshnormal_vert:$M,meshnormal_frag:qM,meshphong_vert:ZM,meshphong_frag:KM,meshphysical_vert:JM,meshphysical_frag:QM,meshtoon_vert:e2,meshtoon_frag:t2,points_vert:n2,points_frag:i2,shadow_vert:r2,shadow_frag:s2,sprite_vert:a2,sprite_frag:o2},Qe={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},gr={basic:{uniforms:li([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:li([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:li([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:li([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:li([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new bt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:li([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:li([Qe.points,Qe.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:li([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:li([Qe.common,Qe.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:li([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:li([Qe.sprite,Qe.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:li([Qe.common,Qe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:li([Qe.lights,Qe.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};gr.physical={uniforms:li([gr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const Tc={r:0,b:0,g:0},l2=new un,vx=new Ct;vx.set(-1,0,0,0,1,0,0,0,1);function c2(s,e,t,r,a,l){const c=new bt(0);let d=a===!0?0:1,h,p,v=null,_=0,g=null;function y(P){let D=P.isScene===!0?P.background:null;if(D&&D.isTexture){const T=P.backgroundBlurriness>0;D=e.get(D,T)}return D}function M(P){let D=!1;const T=y(P);T===null?x(c,d):T&&T.isColor&&(x(T,1),D=!0);const U=s.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,l):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function R(P,D){const T=y(D);T&&(T.isCubeTexture||T.mapping===$c)?(p===void 0&&(p=new tt(new Gn(1,1,1),new Mr({name:"BackgroundCubeMaterial",uniforms:Ya(gr.backgroundCube.uniforms),vertexShader:gr.backgroundCube.vertexShader,fragmentShader:gr.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(U,L,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=T,p.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(l2.makeRotationFromEuler(D.backgroundRotation)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(vx),p.material.toneMapped=Ht.getTransfer(T.colorSpace)!==sn,(v!==T||_!==T.version||g!==s.toneMapping)&&(p.material.needsUpdate=!0,v=T,_=T.version,g=s.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)):T&&T.isTexture&&(h===void 0&&(h=new tt(new ys(2,2),new Mr({name:"BackgroundMaterial",uniforms:Ya(gr.background.uniforms),vertexShader:gr.background.vertexShader,fragmentShader:gr.background.fragmentShader,side:Gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=T,h.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,h.material.toneMapped=Ht.getTransfer(T.colorSpace)!==sn,T.matrixAutoUpdate===!0&&T.updateMatrix(),h.material.uniforms.uvTransform.value.copy(T.matrix),(v!==T||_!==T.version||g!==s.toneMapping)&&(h.material.needsUpdate=!0,v=T,_=T.version,g=s.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null))}function x(P,D){P.getRGB(Tc,px(s)),t.buffers.color.setClear(Tc.r,Tc.g,Tc.b,D,l)}function S(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(P,D=1){c.set(P),d=D,x(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(P){d=P,x(c,d)},render:M,addToRenderList:R,dispose:S}}function u2(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=g(null);let l=a,c=!1;function d(H,q,he,xe,te){let ve=!1;const re=_(H,xe,he,q);l!==re&&(l=re,p(l.object)),ve=y(H,xe,he,te),ve&&M(H,xe,he,te),te!==null&&e.update(te,s.ELEMENT_ARRAY_BUFFER),(ve||c)&&(c=!1,T(H,q,he,xe),te!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function h(){return s.createVertexArray()}function p(H){return s.bindVertexArray(H)}function v(H){return s.deleteVertexArray(H)}function _(H,q,he,xe){const te=xe.wireframe===!0;let ve=r[q.id];ve===void 0&&(ve={},r[q.id]=ve);const re=H.isInstancedMesh===!0?H.id:0;let Q=ve[re];Q===void 0&&(Q={},ve[re]=Q);let me=Q[he.id];me===void 0&&(me={},Q[he.id]=me);let fe=me[te];return fe===void 0&&(fe=g(h()),me[te]=fe),fe}function g(H){const q=[],he=[],xe=[];for(let te=0;te<t;te++)q[te]=0,he[te]=0,xe[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:he,attributeDivisors:xe,object:H,attributes:{},index:null}}function y(H,q,he,xe){const te=l.attributes,ve=q.attributes;let re=0;const Q=he.getAttributes();for(const me in Q)if(Q[me].location>=0){const V=te[me];let ne=ve[me];if(ne===void 0&&(me==="instanceMatrix"&&H.instanceMatrix&&(ne=H.instanceMatrix),me==="instanceColor"&&H.instanceColor&&(ne=H.instanceColor)),V===void 0||V.attribute!==ne||ne&&V.data!==ne.data)return!0;re++}return l.attributesNum!==re||l.index!==xe}function M(H,q,he,xe){const te={},ve=q.attributes;let re=0;const Q=he.getAttributes();for(const me in Q)if(Q[me].location>=0){let V=ve[me];V===void 0&&(me==="instanceMatrix"&&H.instanceMatrix&&(V=H.instanceMatrix),me==="instanceColor"&&H.instanceColor&&(V=H.instanceColor));const ne={};ne.attribute=V,V&&V.data&&(ne.data=V.data),te[me]=ne,re++}l.attributes=te,l.attributesNum=re,l.index=xe}function R(){const H=l.newAttributes;for(let q=0,he=H.length;q<he;q++)H[q]=0}function x(H){S(H,0)}function S(H,q){const he=l.newAttributes,xe=l.enabledAttributes,te=l.attributeDivisors;he[H]=1,xe[H]===0&&(s.enableVertexAttribArray(H),xe[H]=1),te[H]!==q&&(s.vertexAttribDivisor(H,q),te[H]=q)}function P(){const H=l.newAttributes,q=l.enabledAttributes;for(let he=0,xe=q.length;he<xe;he++)q[he]!==H[he]&&(s.disableVertexAttribArray(he),q[he]=0)}function D(H,q,he,xe,te,ve,re){re===!0?s.vertexAttribIPointer(H,q,he,te,ve):s.vertexAttribPointer(H,q,he,xe,te,ve)}function T(H,q,he,xe){R();const te=xe.attributes,ve=he.getAttributes(),re=q.defaultAttributeValues;for(const Q in ve){const me=ve[Q];if(me.location>=0){let fe=te[Q];if(fe===void 0&&(Q==="instanceMatrix"&&H.instanceMatrix&&(fe=H.instanceMatrix),Q==="instanceColor"&&H.instanceColor&&(fe=H.instanceColor)),fe!==void 0){const V=fe.normalized,ne=fe.itemSize,je=e.get(fe);if(je===void 0)continue;const at=je.buffer,ot=je.type,ue=je.bytesPerElement,Te=ot===s.INT||ot===s.UNSIGNED_INT||fe.gpuType===_h;if(fe.isInterleavedBufferAttribute){const _e=fe.data,$e=_e.stride,ct=fe.offset;if(_e.isInstancedInterleavedBuffer){for(let it=0;it<me.locationSize;it++)S(me.location+it,_e.meshPerAttribute);H.isInstancedMesh!==!0&&xe._maxInstanceCount===void 0&&(xe._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let it=0;it<me.locationSize;it++)x(me.location+it);s.bindBuffer(s.ARRAY_BUFFER,at);for(let it=0;it<me.locationSize;it++)D(me.location+it,ne/me.locationSize,ot,V,$e*ue,(ct+ne/me.locationSize*it)*ue,Te)}else{if(fe.isInstancedBufferAttribute){for(let _e=0;_e<me.locationSize;_e++)S(me.location+_e,fe.meshPerAttribute);H.isInstancedMesh!==!0&&xe._maxInstanceCount===void 0&&(xe._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let _e=0;_e<me.locationSize;_e++)x(me.location+_e);s.bindBuffer(s.ARRAY_BUFFER,at);for(let _e=0;_e<me.locationSize;_e++)D(me.location+_e,ne/me.locationSize,ot,V,ne*ue,ne/me.locationSize*_e*ue,Te)}}else if(re!==void 0){const V=re[Q];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(me.location,V);break;case 3:s.vertexAttrib3fv(me.location,V);break;case 4:s.vertexAttrib4fv(me.location,V);break;default:s.vertexAttrib1fv(me.location,V)}}}}P()}function U(){N();for(const H in r){const q=r[H];for(const he in q){const xe=q[he];for(const te in xe){const ve=xe[te];for(const re in ve)v(ve[re].object),delete ve[re];delete xe[te]}}delete r[H]}}function L(H){if(r[H.id]===void 0)return;const q=r[H.id];for(const he in q){const xe=q[he];for(const te in xe){const ve=xe[te];for(const re in ve)v(ve[re].object),delete ve[re];delete xe[te]}}delete r[H.id]}function k(H){for(const q in r){const he=r[q];for(const xe in he){const te=he[xe];if(te[H.id]===void 0)continue;const ve=te[H.id];for(const re in ve)v(ve[re].object),delete ve[re];delete te[H.id]}}}function b(H){for(const q in r){const he=r[q],xe=H.isInstancedMesh===!0?H.id:0,te=he[xe];if(te!==void 0){for(const ve in te){const re=te[ve];for(const Q in re)v(re[Q].object),delete re[Q];delete te[ve]}delete he[xe],Object.keys(he).length===0&&delete r[q]}}}function N(){B(),c=!0,l!==a&&(l=a,p(l.object))}function B(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:N,resetDefaultState:B,dispose:U,releaseStatesOfGeometry:L,releaseStatesOfObject:b,releaseStatesOfProgram:k,initAttributes:R,enableAttribute:x,disableUnusedAttributes:P}}function d2(s,e,t){let r;function a(h){r=h}function l(h,p){s.drawArrays(r,h,p),t.update(p,r,1)}function c(h,p,v){v!==0&&(s.drawArraysInstanced(r,h,p,v),t.update(p,r,v))}function d(h,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,p,0,v);let g=0;for(let y=0;y<v;y++)g+=p[y];t.update(g,r,1)}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function f2(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(k){return!(k!==ir&&r.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(k){const b=k===Wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==Ri&&r.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==xr&&!b)}function h(k){if(k==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const v=h(p);v!==p&&(Mt("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const _=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&g===!1&&Mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),U=s.getParameter(s.MAX_SAMPLES),L=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:M,maxTextureSize:R,maxCubemapSize:x,maxAttributes:S,maxVertexUniforms:P,maxVaryings:D,maxFragmentUniforms:T,maxSamples:U,samples:L}}function h2(s){const e=this;let t=null,r=0,a=!1,l=!1;const c=new zr,d=new Ct,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){const y=_.length!==0||g||r!==0||a;return a=g,r=_.length,y},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,g){t=v(_,g,0)},this.setState=function(_,g,y){const M=_.clippingPlanes,R=_.clipIntersection,x=_.clipShadows,S=s.get(_);if(!a||M===null||M.length===0||l&&!x)l?v(null):p();else{const P=l?0:r,D=P*4;let T=S.clippingState||null;h.value=T,T=v(M,g,D,y);for(let U=0;U!==D;++U)T[U]=t[U];S.clippingState=T,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=P}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(_,g,y,M){const R=_!==null?_.length:0;let x=null;if(R!==0){if(x=h.value,M!==!0||x===null){const S=y+R*4,P=g.matrixWorldInverse;d.getNormalMatrix(P),(x===null||x.length<S)&&(x=new Float32Array(S));for(let D=0,T=y;D!==R;++D,T+=4)c.copy(_[D]).applyMatrix4(P,d),c.normal.toArray(x,T),x[T+3]=c.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,x}}const Ss=4,lg=[.125,.215,.35,.446,.526,.582],$s=20,p2=256,Do=new Oh,cg=new bt;let lf=null,cf=0,uf=0,df=!1;const m2=new G;class ug{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,r=.1,a=100,l={}){const{size:c=256,position:d=m2}=l;lf=this._renderer.getRenderTarget(),cf=this._renderer.getActiveCubeFace(),uf=this._renderer.getActiveMipmapLevel(),df=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,r,a,h,d),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(lf,cf,uf),this._renderer.xr.enabled=df,e.scissorTest=!1,Fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===Wa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lf=this._renderer.getRenderTarget(),cf=this._renderer.getActiveCubeFace(),uf=this._renderer.getActiveMipmapLevel(),df=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:Wr,format:ir,colorSpace:Bc,depthBuffer:!1},a=dg(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dg(e,t,r);const{_lodMax:l}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=g2(l)),this._blurMaterial=v2(l,e,t),this._ggxMaterial=x2(l,e,t)}return a}_compileMaterial(e){const t=new tt(new bn,e);this._renderer.compile(t,Do)}_sceneToCubeUV(e,t,r,a,l){const h=new Ci(90,1,t,r),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,y=_.toneMapping;_.getClearColor(cg),_.toneMapping=_r,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(a),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new tt(new Gn,new Ai({name:"PMREM.Background",side:xi,depthWrite:!1,depthTest:!1})));const R=this._backgroundBox,x=R.material;let S=!1;const P=e.background;P?P.isColor&&(x.color.copy(P),e.background=null,S=!0):(x.color.copy(cg),S=!0);for(let D=0;D<6;D++){const T=D%3;T===0?(h.up.set(0,p[D],0),h.position.set(l.x,l.y,l.z),h.lookAt(l.x+v[D],l.y,l.z)):T===1?(h.up.set(0,0,p[D]),h.position.set(l.x,l.y,l.z),h.lookAt(l.x,l.y+v[D],l.z)):(h.up.set(0,p[D],0),h.position.set(l.x,l.y,l.z),h.lookAt(l.x,l.y,l.z+v[D]));const U=this._cubeSize;Fa(a,T*U,D>2?U:0,U,U),_.setRenderTarget(a),S&&_.render(R,h),_.render(e,h)}_.toneMapping=y,_.autoClear=g,e.background=P}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===Js||e.mapping===Wa;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=hg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fg());const l=a?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=l;const d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;Fa(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(c,Do)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let l=1;l<a;l++)this._applyGGXFilter(e,l-1,l);t.autoClear=r}_applyGGXFilter(e,t,r){const a=this._renderer,l=this._pingPongRenderTarget,c=this._ggxMaterial,d=this._lodMeshes[r];d.material=c;const h=c.uniforms,p=r/(this._lodMeshes.length-1),v=t/(this._lodMeshes.length-1),_=Math.sqrt(p*p-v*v),g=0+p*1.25,y=_*g,{_lodMax:M}=this,R=this._sizeLods[r],x=3*R*(r>M-Ss?r-M+Ss:0),S=4*(this._cubeSize-R);h.envMap.value=e.texture,h.roughness.value=y,h.mipInt.value=M-t,Fa(l,x,S,3*R,2*R),a.setRenderTarget(l),a.render(d,Do),h.envMap.value=l.texture,h.roughness.value=0,h.mipInt.value=M-r,Fa(e,x,S,3*R,2*R),a.setRenderTarget(e),a.render(d,Do)}_blur(e,t,r,a,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,r,a,"latitudinal",l),this._halfBlur(c,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,c,d){const h=this._renderer,p=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&jt("blur direction must be either latitudinal or longitudinal!");const v=3,_=this._lodMeshes[a];_.material=p;const g=p.uniforms,y=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*y):2*Math.PI/(2*$s-1),R=l/M,x=isFinite(l)?1+Math.floor(v*R):$s;x>$s&&Mt(`sigmaRadians, ${l}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${$s}`);const S=[];let P=0;for(let k=0;k<$s;++k){const b=k/R,N=Math.exp(-b*b/2);S.push(N),k===0?P+=N:k<x&&(P+=2*N)}for(let k=0;k<S.length;k++)S[k]=S[k]/P;g.envMap.value=e.texture,g.samples.value=x,g.weights.value=S,g.latitudinal.value=c==="latitudinal",d&&(g.poleAxis.value=d);const{_lodMax:D}=this;g.dTheta.value=M,g.mipInt.value=D-r;const T=this._sizeLods[a],U=3*T*(a>D-Ss?a-D+Ss:0),L=4*(this._cubeSize-T);Fa(t,U,L,3*T,2*T),h.setRenderTarget(t),h.render(_,Do)}}function g2(s){const e=[],t=[],r=[];let a=s;const l=s-Ss+1+lg.length;for(let c=0;c<l;c++){const d=Math.pow(2,a);e.push(d);let h=1/d;c>s-Ss?h=lg[c-s+Ss-1]:c===0&&(h=0),t.push(h);const p=1/(d-2),v=-p,_=1+p,g=[v,v,_,v,_,_,v,v,_,_,v,_],y=6,M=6,R=3,x=2,S=1,P=new Float32Array(R*M*y),D=new Float32Array(x*M*y),T=new Float32Array(S*M*y);for(let L=0;L<y;L++){const k=L%3*2/3-1,b=L>2?0:-1,N=[k,b,0,k+2/3,b,0,k+2/3,b+1,0,k,b,0,k+2/3,b+1,0,k,b+1,0];P.set(N,R*M*L),D.set(g,x*M*L);const B=[L,L,L,L,L,L];T.set(B,S*M*L)}const U=new bn;U.setAttribute("position",new ci(P,R)),U.setAttribute("uv",new ci(D,x)),U.setAttribute("faceIndex",new ci(T,S)),r.push(new tt(U,null)),a>Ss&&a--}return{lodMeshes:r,sizeLods:e,sigmas:t}}function dg(s,e,t){const r=new yr(s,e,t);return r.texture.mapping=$c,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Fa(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function x2(s,e,t){return new Mr({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:p2,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Vr,depthTest:!1,depthWrite:!1})}function v2(s,e,t){const r=new Float32Array($s),a=new G(0,1,0);return new Mr({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Vr,depthTest:!1,depthWrite:!1})}function fg(){return new Mr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Vr,depthTest:!1,depthWrite:!1})}function hg(){return new Mr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vr,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}class _x extends yr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new ix(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Gn(5,5,5),l=new Mr({name:"CubemapFromEquirect",uniforms:Ya(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:xi,blending:Vr});l.uniforms.tEquirect.value=t;const c=new tt(a,l),d=t.minFilter;return t.minFilter===Zs&&(t.minFilter=ti),new M1(1,10,this).update(e,c),t.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,r=!0,a=!0){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,a);e.setRenderTarget(l)}}function _2(s){let e=new WeakMap,t=new WeakMap,r=null;function a(g,y=!1){return g==null?null:y?c(g):l(g)}function l(g){if(g&&g.isTexture){const y=g.mapping;if(y===Nd||y===Ld)if(e.has(g)){const M=e.get(g).texture;return d(M,g.mapping)}else{const M=g.image;if(M&&M.height>0){const R=new _x(M.height);return R.fromEquirectangularTexture(s,g),e.set(g,R),g.addEventListener("dispose",p),d(R.texture,g.mapping)}else return null}}return g}function c(g){if(g&&g.isTexture){const y=g.mapping,M=y===Nd||y===Ld,R=y===Js||y===Wa;if(M||R){let x=t.get(g);const S=x!==void 0?x.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==S)return r===null&&(r=new ug(s)),x=M?r.fromEquirectangular(g,x):r.fromCubemap(g,x),x.texture.pmremVersion=g.pmremVersion,t.set(g,x),x.texture;if(x!==void 0)return x.texture;{const P=g.image;return M&&P&&P.height>0||R&&P&&h(P)?(r===null&&(r=new ug(s)),x=M?r.fromEquirectangular(g):r.fromCubemap(g),x.texture.pmremVersion=g.pmremVersion,t.set(g,x),g.addEventListener("dispose",v),x.texture):null}}}return g}function d(g,y){return y===Nd?g.mapping=Js:y===Ld&&(g.mapping=Wa),g}function h(g){let y=0;const M=6;for(let R=0;R<M;R++)g[R]!==void 0&&y++;return y===M}function p(g){const y=g.target;y.removeEventListener("dispose",p);const M=e.get(y);M!==void 0&&(e.delete(y),M.dispose())}function v(g){const y=g.target;y.removeEventListener("dispose",v);const M=t.get(y);M!==void 0&&(t.delete(y),M.dispose())}function _(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:_}}function y2(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const a=s.getExtension(r);return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&Ba("WebGLRenderer: "+r+" extension not supported."),a}}}function S2(s,e,t,r){const a={},l=new WeakMap;function c(_){const g=_.target;g.index!==null&&e.remove(g.index);for(const M in g.attributes)e.remove(g.attributes[M]);g.removeEventListener("dispose",c),delete a[g.id];const y=l.get(g);y&&(e.remove(y),l.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function d(_,g){return a[g.id]===!0||(g.addEventListener("dispose",c),a[g.id]=!0,t.memory.geometries++),g}function h(_){const g=_.attributes;for(const y in g)e.update(g[y],s.ARRAY_BUFFER)}function p(_){const g=[],y=_.index,M=_.attributes.position;let R=0;if(M===void 0)return;if(y!==null){const P=y.array;R=y.version;for(let D=0,T=P.length;D<T;D+=3){const U=P[D+0],L=P[D+1],k=P[D+2];g.push(U,L,L,k,k,U)}}else{const P=M.array;R=M.version;for(let D=0,T=P.length/3-1;D<T;D+=3){const U=D+0,L=D+1,k=D+2;g.push(U,L,L,k,k,U)}}const x=new(M.count>=65535?nx:tx)(g,1);x.version=R;const S=l.get(_);S&&e.remove(S),l.set(_,x)}function v(_){const g=l.get(_);if(g){const y=_.index;y!==null&&g.version<y.version&&p(_)}else p(_);return l.get(_)}return{get:d,update:h,getWireframeAttribute:v}}function M2(s,e,t){let r;function a(_){r=_}let l,c;function d(_){l=_.type,c=_.bytesPerElement}function h(_,g){s.drawElements(r,g,l,_*c),t.update(g,r,1)}function p(_,g,y){y!==0&&(s.drawElementsInstanced(r,g,l,_*c,y),t.update(g,r,y))}function v(_,g,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,l,_,0,y);let R=0;for(let x=0;x<y;x++)R+=g[x];t.update(R,r,1)}this.setMode=a,this.setIndex=d,this.render=h,this.renderInstances=p,this.renderMultiDraw=v}function w2(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,d){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:jt("WebGLInfo: Unknown draw mode:",c);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function E2(s,e,t){const r=new WeakMap,a=new _n;function l(c,d,h){const p=c.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let g=r.get(d);if(g===void 0||g.count!==_){let B=function(){b.dispose(),r.delete(d),d.removeEventListener("dispose",B)};var y=B;g!==void 0&&g.texture.dispose();const M=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let T=0;M===!0&&(T=1),R===!0&&(T=2),x===!0&&(T=3);let U=d.attributes.position.count*T,L=1;U>e.maxTextureSize&&(L=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const k=new Float32Array(U*L*4*_),b=new Qg(k,U,L,_);b.type=xr,b.needsUpdate=!0;const N=T*4;for(let H=0;H<_;H++){const q=S[H],he=P[H],xe=D[H],te=U*L*4*H;for(let ve=0;ve<q.count;ve++){const re=ve*N;M===!0&&(a.fromBufferAttribute(q,ve),k[te+re+0]=a.x,k[te+re+1]=a.y,k[te+re+2]=a.z,k[te+re+3]=0),R===!0&&(a.fromBufferAttribute(he,ve),k[te+re+4]=a.x,k[te+re+5]=a.y,k[te+re+6]=a.z,k[te+re+7]=0),x===!0&&(a.fromBufferAttribute(xe,ve),k[te+re+8]=a.x,k[te+re+9]=a.y,k[te+re+10]=a.z,k[te+re+11]=xe.itemSize===4?a.w:1)}}g={count:_,texture:b,size:new Xe(U,L)},r.set(d,g),d.addEventListener("dispose",B)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let M=0;for(let x=0;x<p.length;x++)M+=p[x];const R=d.morphTargetsRelative?1:1-M;h.getUniforms().setValue(s,"morphTargetBaseInfluence",R),h.getUniforms().setValue(s,"morphTargetInfluences",p)}h.getUniforms().setValue(s,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:l}}function b2(s,e,t,r,a){let l=new WeakMap;function c(p){const v=a.render.frame,_=p.geometry,g=e.get(p,_);if(l.get(g)!==v&&(e.update(g),l.set(g,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==v&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,v))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==v&&(y.update(),l.set(y,v))}return g}function d(){l=new WeakMap}function h(p){const v=p.target;v.removeEventListener("dispose",h),r.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:c,dispose:d}}const T2={[vh]:"LINEAR_TONE_MAPPING",[kg]:"REINHARD_TONE_MAPPING",[zg]:"CINEON_TONE_MAPPING",[Bg]:"ACES_FILMIC_TONE_MAPPING",[Hg]:"AGX_TONE_MAPPING",[Gg]:"NEUTRAL_TONE_MAPPING",[Vg]:"CUSTOM_TONE_MAPPING"};function A2(s,e,t,r,a,l){const c=new yr(e,t,{type:s,depthBuffer:a,stencilBuffer:l,samples:r?4:0,depthTexture:a?new Xa(e,t):void 0}),d=new yr(e,t,{type:Wr,depthBuffer:!1,stencilBuffer:!1}),h=new bn;h.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new en([0,2,0,0,2,0],2));const p=new h1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new tt(h,p),_=new Oh(-1,1,1,-1,0,1);let g=null,y=null,M=!1,R,x=null,S=[],P=!1;this.setSize=function(D,T){c.setSize(D,T),d.setSize(D,T);for(let U=0;U<S.length;U++){const L=S[U];L.setSize&&L.setSize(D,T)}},this.setEffects=function(D){S=D,P=S.length>0&&S[0].isRenderPass===!0;const T=c.width,U=c.height;for(let L=0;L<S.length;L++){const k=S[L];k.setSize&&k.setSize(T,U)}},this.begin=function(D,T){if(M||D.toneMapping===_r&&S.length===0)return!1;if(x=T,T!==null){const U=T.width,L=T.height;(c.width!==U||c.height!==L)&&this.setSize(U,L)}return P===!1&&D.setRenderTarget(c),R=D.toneMapping,D.toneMapping=_r,!0},this.hasRenderPass=function(){return P},this.end=function(D,T){D.toneMapping=R,M=!0;let U=c,L=d;for(let k=0;k<S.length;k++){const b=S[k];if(b.enabled!==!1&&(b.render(D,L,U,T),b.needsSwap!==!1)){const N=U;U=L,L=N}}if(g!==D.outputColorSpace||y!==D.toneMapping){g=D.outputColorSpace,y=D.toneMapping,p.defines={},Ht.getTransfer(g)===sn&&(p.defines.SRGB_TRANSFER="");const k=T2[y];k&&(p.defines[k]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=U.texture,D.setRenderTarget(x),D.render(v,_),x=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){c.depthTexture&&c.depthTexture.dispose(),c.dispose(),d.dispose(),h.dispose(),p.dispose()}}const yx=new ni,hh=new Xa(1,1),Sx=new Qg,Mx=new fy,wx=new ix,pg=[],mg=[],gg=new Float32Array(16),xg=new Float32Array(9),vg=new Float32Array(4);function $a(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=pg[a];if(l===void 0&&(l=new Float32Array(a),pg[a]=l),e!==0){r.toArray(l,0);for(let c=1,d=0;c!==e;++c)d+=t,s[c].toArray(l,d)}return l}function Un(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function Fn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Kc(s,e){let t=mg[e];t===void 0&&(t=new Int32Array(e),mg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function C2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function R2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;s.uniform2fv(this.addr,e),Fn(t,e)}}function P2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Un(t,e))return;s.uniform3fv(this.addr,e),Fn(t,e)}}function N2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;s.uniform4fv(this.addr,e),Fn(t,e)}}function L2(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Un(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,r))return;vg.set(r),s.uniformMatrix2fv(this.addr,!1,vg),Fn(t,r)}}function D2(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Un(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,r))return;xg.set(r),s.uniformMatrix3fv(this.addr,!1,xg),Fn(t,r)}}function I2(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Un(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,r))return;gg.set(r),s.uniformMatrix4fv(this.addr,!1,gg),Fn(t,r)}}function U2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function F2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;s.uniform2iv(this.addr,e),Fn(t,e)}}function O2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;s.uniform3iv(this.addr,e),Fn(t,e)}}function k2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;s.uniform4iv(this.addr,e),Fn(t,e)}}function z2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function B2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;s.uniform2uiv(this.addr,e),Fn(t,e)}}function V2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;s.uniform3uiv(this.addr,e),Fn(t,e)}}function H2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;s.uniform4uiv(this.addr,e),Fn(t,e)}}function G2(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(hh.compareFunction=t.isReversedDepthBuffer()?Th:bh,l=hh):l=yx,t.setTexture2D(e||l,a)}function W2(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||Mx,a)}function X2(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||wx,a)}function j2(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||Sx,a)}function Y2(s){switch(s){case 5126:return C2;case 35664:return R2;case 35665:return P2;case 35666:return N2;case 35674:return L2;case 35675:return D2;case 35676:return I2;case 5124:case 35670:return U2;case 35667:case 35671:return F2;case 35668:case 35672:return O2;case 35669:case 35673:return k2;case 5125:return z2;case 36294:return B2;case 36295:return V2;case 36296:return H2;case 35678:case 36198:case 36298:case 36306:case 35682:return G2;case 35679:case 36299:case 36307:return W2;case 35680:case 36300:case 36308:case 36293:return X2;case 36289:case 36303:case 36311:case 36292:return j2}}function $2(s,e){s.uniform1fv(this.addr,e)}function q2(s,e){const t=$a(e,this.size,2);s.uniform2fv(this.addr,t)}function Z2(s,e){const t=$a(e,this.size,3);s.uniform3fv(this.addr,t)}function K2(s,e){const t=$a(e,this.size,4);s.uniform4fv(this.addr,t)}function J2(s,e){const t=$a(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Q2(s,e){const t=$a(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ew(s,e){const t=$a(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function tw(s,e){s.uniform1iv(this.addr,e)}function nw(s,e){s.uniform2iv(this.addr,e)}function iw(s,e){s.uniform3iv(this.addr,e)}function rw(s,e){s.uniform4iv(this.addr,e)}function sw(s,e){s.uniform1uiv(this.addr,e)}function aw(s,e){s.uniform2uiv(this.addr,e)}function ow(s,e){s.uniform3uiv(this.addr,e)}function lw(s,e){s.uniform4uiv(this.addr,e)}function cw(s,e,t){const r=this.cache,a=e.length,l=Kc(t,a);Un(r,l)||(s.uniform1iv(this.addr,l),Fn(r,l));let c;this.type===s.SAMPLER_2D_SHADOW?c=hh:c=yx;for(let d=0;d!==a;++d)t.setTexture2D(e[d]||c,l[d])}function uw(s,e,t){const r=this.cache,a=e.length,l=Kc(t,a);Un(r,l)||(s.uniform1iv(this.addr,l),Fn(r,l));for(let c=0;c!==a;++c)t.setTexture3D(e[c]||Mx,l[c])}function dw(s,e,t){const r=this.cache,a=e.length,l=Kc(t,a);Un(r,l)||(s.uniform1iv(this.addr,l),Fn(r,l));for(let c=0;c!==a;++c)t.setTextureCube(e[c]||wx,l[c])}function fw(s,e,t){const r=this.cache,a=e.length,l=Kc(t,a);Un(r,l)||(s.uniform1iv(this.addr,l),Fn(r,l));for(let c=0;c!==a;++c)t.setTexture2DArray(e[c]||Sx,l[c])}function hw(s){switch(s){case 5126:return $2;case 35664:return q2;case 35665:return Z2;case 35666:return K2;case 35674:return J2;case 35675:return Q2;case 35676:return ew;case 5124:case 35670:return tw;case 35667:case 35671:return nw;case 35668:case 35672:return iw;case 35669:case 35673:return rw;case 5125:return sw;case 36294:return aw;case 36295:return ow;case 36296:return lw;case 35678:case 36198:case 36298:case 36306:case 35682:return cw;case 35679:case 36299:case 36307:return uw;case 35680:case 36300:case 36308:case 36293:return dw;case 36289:case 36303:case 36311:case 36292:return fw}}class pw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=Y2(t.type)}}class mw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hw(t.type)}}class gw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,c=a.length;l!==c;++l){const d=a[l];d.setValue(e,t[d.id],r)}}}const ff=/(\w+)(\])?(\[|\.)?/g;function _g(s,e){s.seq.push(e),s.map[e.id]=e}function xw(s,e,t){const r=s.name,a=r.length;for(ff.lastIndex=0;;){const l=ff.exec(r),c=ff.lastIndex;let d=l[1];const h=l[2]==="]",p=l[3];if(h&&(d=d|0),p===void 0||p==="["&&c+2===a){_g(t,p===void 0?new pw(d,s,e):new mw(d,s,e));break}else{let _=t.map[d];_===void 0&&(_=new gw(d),_g(t,_)),t=_}}}class Fc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const d=e.getActiveUniform(t,c),h=e.getUniformLocation(t,d.name);xw(d,h,this)}const a=[],l=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(c):l.push(c);a.length>0&&(this.seq=a.concat(l))}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,c=t.length;l!==c;++l){const d=t[l],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const c=e[a];c.id in t&&r.push(c)}return r}}function yg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const vw=37297;let _w=0;function yw(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=a;c<l;c++){const d=c+1;r.push(`${d===e?">":" "} ${d}: ${t[c]}`)}return r.join(`
`)}const Sg=new Ct;function Sw(s){Ht._getMatrix(Sg,Ht.workingColorSpace,s);const e=`mat3( ${Sg.elements.map(t=>t.toFixed(4))} )`;switch(Ht.getTransfer(s)){case Vc:return[e,"LinearTransferOETF"];case sn:return[e,"sRGBTransferOETF"];default:return Mt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Mg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return t.toUpperCase()+`

`+l+`

`+yw(s.getShaderSource(e),d)}else return l}function Mw(s,e){const t=Sw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const ww={[vh]:"Linear",[kg]:"Reinhard",[zg]:"Cineon",[Bg]:"ACESFilmic",[Hg]:"AgX",[Gg]:"Neutral",[Vg]:"Custom"};function Ew(s,e){const t=ww[e];return t===void 0?(Mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ac=new G;function bw(){Ht.getLuminanceCoefficients(Ac);const s=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function Aw(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function Cw(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),c=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:d}}return t}function ko(s){return s!==""}function wg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Eg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Rw=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(s){return s.replace(Rw,Nw)}const Pw=new Map;function Nw(s,e){let t=kt[e];if(t===void 0){const r=Pw.get(e);if(r!==void 0)t=kt[r],Mt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ph(t)}const Lw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bg(s){return s.replace(Lw,Dw)}function Dw(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Tg(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Iw={[Nc]:"SHADOWMAP_TYPE_PCF",[Uo]:"SHADOWMAP_TYPE_VSM"};function Uw(s){return Iw[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Fw={[Js]:"ENVMAP_TYPE_CUBE",[Wa]:"ENVMAP_TYPE_CUBE",[$c]:"ENVMAP_TYPE_CUBE_UV"};function Ow(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Fw[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const kw={[Wa]:"ENVMAP_MODE_REFRACTION"};function zw(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":kw[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Bw={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[P_]:"ENVMAP_BLENDING_MIX",[N_]:"ENVMAP_BLENDING_ADD"};function Vw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Bw[s.combine]||"ENVMAP_BLENDING_NONE"}function Hw(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function Gw(s,e,t,r){const a=s.getContext(),l=t.defines;let c=t.vertexShader,d=t.fragmentShader;const h=Uw(t),p=Ow(t),v=zw(t),_=Vw(t),g=Hw(t),y=Tw(t),M=Aw(l),R=a.createProgram();let x,S,P=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ko).join(`
`),x.length>0&&(x+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ko).join(`
`),S.length>0&&(S+=`
`)):(x=[Tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),S=[Tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",t.envMap?"#define "+_:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_r?"#define TONE_MAPPING":"",t.toneMapping!==_r?kt.tonemapping_pars_fragment:"",t.toneMapping!==_r?Ew("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,Mw("linearToOutputTexel",t.outputColorSpace),bw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),c=ph(c),c=wg(c,t),c=Eg(c,t),d=ph(d),d=wg(d,t),d=Eg(d,t),c=bg(c),d=bg(d),t.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,x=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,S=["#define varying in",t.glslVersion===v0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===v0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const D=P+x+c,T=P+S+d,U=yg(a,a.VERTEX_SHADER,D),L=yg(a,a.FRAGMENT_SHADER,T);a.attachShader(R,U),a.attachShader(R,L),t.index0AttributeName!==void 0?a.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(R,0,"position"),a.linkProgram(R);function k(H){if(s.debug.checkShaderErrors){const q=a.getProgramInfoLog(R)||"",he=a.getShaderInfoLog(U)||"",xe=a.getShaderInfoLog(L)||"",te=q.trim(),ve=he.trim(),re=xe.trim();let Q=!0,me=!0;if(a.getProgramParameter(R,a.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,R,U,L);else{const fe=Mg(a,U,"vertex"),V=Mg(a,L,"fragment");jt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(R,a.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+te+`
`+fe+`
`+V)}else te!==""?Mt("WebGLProgram: Program Info Log:",te):(ve===""||re==="")&&(me=!1);me&&(H.diagnostics={runnable:Q,programLog:te,vertexShader:{log:ve,prefix:x},fragmentShader:{log:re,prefix:S}})}a.deleteShader(U),a.deleteShader(L),b=new Fc(a,R),N=Cw(a,R)}let b;this.getUniforms=function(){return b===void 0&&k(this),b};let N;this.getAttributes=function(){return N===void 0&&k(this),N};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=a.getProgramParameter(R,vw)),B},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_w++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=U,this.fragmentShader=L,this}let Ww=0;class Xw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new jw(e),t.set(e,r)),r}}class jw{constructor(e){this.id=Ww++,this.code=e,this.usedTimes=0}}function Yw(s){return s===Qs||s===Oc||s===kc}function $w(s,e,t,r,a,l){const c=new Rh,d=new Xw,h=new Set,p=[],v=new Map,_=r.logarithmicDepthBuffer;let g=r.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(b){return h.add(b),b===0?"uv":`uv${b}`}function R(b,N,B,H,q,he){const xe=H.fog,te=q.geometry,ve=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?H.environment:null,re=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,Q=e.get(b.envMap||ve,re),me=Q&&Q.mapping===$c?Q.image.height:null,fe=y[b.type];b.precision!==null&&(g=r.getMaxPrecision(b.precision),g!==b.precision&&Mt("WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const V=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ne=V!==void 0?V.length:0;let je=0;te.morphAttributes.position!==void 0&&(je=1),te.morphAttributes.normal!==void 0&&(je=2),te.morphAttributes.color!==void 0&&(je=3);let at,ot,ue,Te;if(fe){const rt=gr[fe];at=rt.vertexShader,ot=rt.fragmentShader}else{at=b.vertexShader,ot=b.fragmentShader;const rt=d.getVertexShaderStage(b),Tt=d.getFragmentShaderStage(b);d.update(b,rt,Tt),ue=rt.id,Te=Tt.id}const _e=s.getRenderTarget(),$e=s.state.buffers.depth.getReversed(),ct=q.isInstancedMesh===!0,it=q.isBatchedMesh===!0,Gt=!!b.map,vt=!!b.matcap,Dt=!!Q,Rt=!!b.aoMap,St=!!b.lightMap,tn=!!b.bumpMap&&b.wireframe===!1,Kt=!!b.normalMap,Jt=!!b.displacementMap,qt=!!b.emissiveMap,It=!!b.metalnessMap,Ot=!!b.roughnessMap,Z=b.anisotropy>0,nn=b.clearcoat>0,Pt=b.dispersion>0,F=b.iridescence>0,E=b.sheen>0,ee=b.transmission>0,oe=Z&&!!b.anisotropyMap,ge=nn&&!!b.clearcoatMap,Pe=nn&&!!b.clearcoatNormalMap,Ie=nn&&!!b.clearcoatRoughnessMap,ye=F&&!!b.iridescenceMap,Me=F&&!!b.iridescenceThicknessMap,Oe=E&&!!b.sheenColorMap,Je=E&&!!b.sheenRoughnessMap,Be=!!b.specularMap,se=!!b.specularColorMap,Ve=!!b.specularIntensityMap,Ye=ee&&!!b.transmissionMap,gt=ee&&!!b.thicknessMap,$=!!b.gradientMap,ke=!!b.alphaMap,Se=b.alphaTest>0,ze=!!b.alphaHash,He=!!b.extensions;let we=_r;b.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(we=s.toneMapping);const Ge={shaderID:fe,shaderType:b.type,shaderName:b.name,vertexShader:at,fragmentShader:ot,defines:b.defines,customVertexShaderID:ue,customFragmentShaderID:Te,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:it,batchingColor:it&&q._colorsTexture!==null,instancing:ct,instancingColor:ct&&q.instanceColor!==null,instancingMorph:ct&&q.morphTexture!==null,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:vt,envMap:Dt,envMapMode:Dt&&Q.mapping,envMapCubeUVHeight:me,aoMap:Rt,lightMap:St,bumpMap:tn,normalMap:Kt,displacementMap:Jt,emissiveMap:qt,normalMapObjectSpace:Kt&&b.normalMapType===I_,normalMapTangentSpace:Kt&&b.normalMapType===zc,packedNormalMap:Kt&&b.normalMapType===zc&&Yw(b.normalMap.format),metalnessMap:It,roughnessMap:Ot,anisotropy:Z,anisotropyMap:oe,clearcoat:nn,clearcoatMap:ge,clearcoatNormalMap:Pe,clearcoatRoughnessMap:Ie,dispersion:Pt,iridescence:F,iridescenceMap:ye,iridescenceThicknessMap:Me,sheen:E,sheenColorMap:Oe,sheenRoughnessMap:Je,specularMap:Be,specularColorMap:se,specularIntensityMap:Ve,transmission:ee,transmissionMap:Ye,thicknessMap:gt,gradientMap:$,opaque:b.transparent===!1&&b.blending===za&&b.alphaToCoverage===!1,alphaMap:ke,alphaTest:Se,alphaHash:ze,combine:b.combine,mapUv:Gt&&M(b.map.channel),aoMapUv:Rt&&M(b.aoMap.channel),lightMapUv:St&&M(b.lightMap.channel),bumpMapUv:tn&&M(b.bumpMap.channel),normalMapUv:Kt&&M(b.normalMap.channel),displacementMapUv:Jt&&M(b.displacementMap.channel),emissiveMapUv:qt&&M(b.emissiveMap.channel),metalnessMapUv:It&&M(b.metalnessMap.channel),roughnessMapUv:Ot&&M(b.roughnessMap.channel),anisotropyMapUv:oe&&M(b.anisotropyMap.channel),clearcoatMapUv:ge&&M(b.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&M(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&M(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&M(b.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&M(b.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&M(b.sheenColorMap.channel),sheenRoughnessMapUv:Je&&M(b.sheenRoughnessMap.channel),specularMapUv:Be&&M(b.specularMap.channel),specularColorMapUv:se&&M(b.specularColorMap.channel),specularIntensityMapUv:Ve&&M(b.specularIntensityMap.channel),transmissionMapUv:Ye&&M(b.transmissionMap.channel),thicknessMapUv:gt&&M(b.thicknessMap.channel),alphaMapUv:ke&&M(b.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(Kt||Z),vertexNormals:!!te.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!te.attributes.uv&&(Gt||ke),fog:!!xe,useFog:b.fog===!0,fogExp2:!!xe&&xe.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||te.attributes.normal===void 0&&Kt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:$e,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:te.attributes.position!==void 0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:je,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:he.length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:we,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&Ht.getTransfer(b.map.colorSpace)===sn,decodeVideoTextureEmissive:qt&&b.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(b.emissiveMap.colorSpace)===sn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===tr,flipSided:b.side===xi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:He&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&b.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ge.vertexUv1s=h.has(1),Ge.vertexUv2s=h.has(2),Ge.vertexUv3s=h.has(3),h.clear(),Ge}function x(b){const N=[];if(b.shaderID?N.push(b.shaderID):(N.push(b.customVertexShaderID),N.push(b.customFragmentShaderID)),b.defines!==void 0)for(const B in b.defines)N.push(B),N.push(b.defines[B]);return b.isRawShaderMaterial===!1&&(S(N,b),P(N,b),N.push(s.outputColorSpace)),N.push(b.customProgramCacheKey),N.join()}function S(b,N){b.push(N.precision),b.push(N.outputColorSpace),b.push(N.envMapMode),b.push(N.envMapCubeUVHeight),b.push(N.mapUv),b.push(N.alphaMapUv),b.push(N.lightMapUv),b.push(N.aoMapUv),b.push(N.bumpMapUv),b.push(N.normalMapUv),b.push(N.displacementMapUv),b.push(N.emissiveMapUv),b.push(N.metalnessMapUv),b.push(N.roughnessMapUv),b.push(N.anisotropyMapUv),b.push(N.clearcoatMapUv),b.push(N.clearcoatNormalMapUv),b.push(N.clearcoatRoughnessMapUv),b.push(N.iridescenceMapUv),b.push(N.iridescenceThicknessMapUv),b.push(N.sheenColorMapUv),b.push(N.sheenRoughnessMapUv),b.push(N.specularMapUv),b.push(N.specularColorMapUv),b.push(N.specularIntensityMapUv),b.push(N.transmissionMapUv),b.push(N.thicknessMapUv),b.push(N.combine),b.push(N.fogExp2),b.push(N.sizeAttenuation),b.push(N.morphTargetsCount),b.push(N.morphAttributeCount),b.push(N.numDirLights),b.push(N.numPointLights),b.push(N.numSpotLights),b.push(N.numSpotLightMaps),b.push(N.numHemiLights),b.push(N.numRectAreaLights),b.push(N.numDirLightShadows),b.push(N.numPointLightShadows),b.push(N.numSpotLightShadows),b.push(N.numSpotLightShadowsWithMaps),b.push(N.numLightProbes),b.push(N.shadowMapType),b.push(N.toneMapping),b.push(N.numClippingPlanes),b.push(N.numClipIntersection),b.push(N.depthPacking)}function P(b,N){c.disableAll(),N.instancing&&c.enable(0),N.instancingColor&&c.enable(1),N.instancingMorph&&c.enable(2),N.matcap&&c.enable(3),N.envMap&&c.enable(4),N.normalMapObjectSpace&&c.enable(5),N.normalMapTangentSpace&&c.enable(6),N.clearcoat&&c.enable(7),N.iridescence&&c.enable(8),N.alphaTest&&c.enable(9),N.vertexColors&&c.enable(10),N.vertexAlphas&&c.enable(11),N.vertexUv1s&&c.enable(12),N.vertexUv2s&&c.enable(13),N.vertexUv3s&&c.enable(14),N.vertexTangents&&c.enable(15),N.anisotropy&&c.enable(16),N.alphaHash&&c.enable(17),N.batching&&c.enable(18),N.dispersion&&c.enable(19),N.batchingColor&&c.enable(20),N.gradientMap&&c.enable(21),N.packedNormalMap&&c.enable(22),N.vertexNormals&&c.enable(23),b.push(c.mask),c.disableAll(),N.fog&&c.enable(0),N.useFog&&c.enable(1),N.flatShading&&c.enable(2),N.logarithmicDepthBuffer&&c.enable(3),N.reversedDepthBuffer&&c.enable(4),N.skinning&&c.enable(5),N.morphTargets&&c.enable(6),N.morphNormals&&c.enable(7),N.morphColors&&c.enable(8),N.premultipliedAlpha&&c.enable(9),N.shadowMapEnabled&&c.enable(10),N.doubleSided&&c.enable(11),N.flipSided&&c.enable(12),N.useDepthPacking&&c.enable(13),N.dithering&&c.enable(14),N.transmission&&c.enable(15),N.sheen&&c.enable(16),N.opaque&&c.enable(17),N.pointsUvs&&c.enable(18),N.decodeVideoTexture&&c.enable(19),N.decodeVideoTextureEmissive&&c.enable(20),N.alphaToCoverage&&c.enable(21),N.numLightProbeGrids>0&&c.enable(22),N.hasPositionAttribute&&c.enable(23),b.push(c.mask)}function D(b){const N=y[b.type];let B;if(N){const H=gr[N];B=u1.clone(H.uniforms)}else B=b.uniforms;return B}function T(b,N){let B=v.get(N);return B!==void 0?++B.usedTimes:(B=new Gw(s,N,b,a),p.push(B),v.set(N,B)),B}function U(b){if(--b.usedTimes===0){const N=p.indexOf(b);p[N]=p[p.length-1],p.pop(),v.delete(b.cacheKey),b.destroy()}}function L(b){d.remove(b)}function k(){d.dispose()}return{getParameters:R,getProgramCacheKey:x,getUniforms:D,acquireProgram:T,releaseProgram:U,releaseShaderCache:L,programs:p,dispose:k}}function qw(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let d=s.get(c);return d===void 0&&(d={},s.set(c,d)),d}function r(c){s.delete(c)}function a(c,d,h){s.get(c)[d]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function Zw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Ag(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Cg(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function c(g){let y=0;return g.isInstancedMesh&&(y+=2),g.isSkinnedMesh&&(y+=1),y}function d(g,y,M,R,x,S){let P=s[e];return P===void 0?(P={id:g.id,object:g,geometry:y,material:M,materialVariant:c(g),groupOrder:R,renderOrder:g.renderOrder,z:x,group:S},s[e]=P):(P.id=g.id,P.object=g,P.geometry=y,P.material=M,P.materialVariant=c(g),P.groupOrder=R,P.renderOrder=g.renderOrder,P.z=x,P.group=S),e++,P}function h(g,y,M,R,x,S){const P=d(g,y,M,R,x,S);M.transmission>0?r.push(P):M.transparent===!0?a.push(P):t.push(P)}function p(g,y,M,R,x,S){const P=d(g,y,M,R,x,S);M.transmission>0?r.unshift(P):M.transparent===!0?a.unshift(P):t.unshift(P)}function v(g,y,M){t.length>1&&t.sort(g||Zw),r.length>1&&r.sort(y||Ag),a.length>1&&a.sort(y||Ag),M&&(t.reverse(),r.reverse(),a.reverse())}function _(){for(let g=e,y=s.length;g<y;g++){const M=s[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:h,unshift:p,finish:_,sort:v}}function Kw(){let s=new WeakMap;function e(r,a){const l=s.get(r);let c;return l===void 0?(c=new Cg,s.set(r,[c])):a>=l.length?(c=new Cg,l.push(c)):c=l[a],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function Jw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new bt};break;case"SpotLight":t={position:new G,direction:new G,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new G,halfWidth:new G,halfHeight:new G};break}return s[e.id]=t,t}}}function Qw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let eE=0;function tE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function nE(s){const e=new Jw,t=Qw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new G);const a=new G,l=new un,c=new un;function d(p){let v=0,_=0,g=0;for(let N=0;N<9;N++)r.probe[N].set(0,0,0);let y=0,M=0,R=0,x=0,S=0,P=0,D=0,T=0,U=0,L=0,k=0;p.sort(tE);for(let N=0,B=p.length;N<B;N++){const H=p[N],q=H.color,he=H.intensity,xe=H.distance;let te=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Qs?te=H.shadow.map.texture:te=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)v+=q.r*he,_+=q.g*he,g+=q.b*he;else if(H.isLightProbe){for(let ve=0;ve<9;ve++)r.probe[ve].addScaledVector(H.sh.coefficients[ve],he);k++}else if(H.isDirectionalLight){const ve=e.get(H);if(ve.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const re=H.shadow,Q=t.get(H);Q.shadowIntensity=re.intensity,Q.shadowBias=re.bias,Q.shadowNormalBias=re.normalBias,Q.shadowRadius=re.radius,Q.shadowMapSize=re.mapSize,r.directionalShadow[y]=Q,r.directionalShadowMap[y]=te,r.directionalShadowMatrix[y]=H.shadow.matrix,P++}r.directional[y]=ve,y++}else if(H.isSpotLight){const ve=e.get(H);ve.position.setFromMatrixPosition(H.matrixWorld),ve.color.copy(q).multiplyScalar(he),ve.distance=xe,ve.coneCos=Math.cos(H.angle),ve.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),ve.decay=H.decay,r.spot[R]=ve;const re=H.shadow;if(H.map&&(r.spotLightMap[U]=H.map,U++,re.updateMatrices(H),H.castShadow&&L++),r.spotLightMatrix[R]=re.matrix,H.castShadow){const Q=t.get(H);Q.shadowIntensity=re.intensity,Q.shadowBias=re.bias,Q.shadowNormalBias=re.normalBias,Q.shadowRadius=re.radius,Q.shadowMapSize=re.mapSize,r.spotShadow[R]=Q,r.spotShadowMap[R]=te,T++}R++}else if(H.isRectAreaLight){const ve=e.get(H);ve.color.copy(q).multiplyScalar(he),ve.halfWidth.set(H.width*.5,0,0),ve.halfHeight.set(0,H.height*.5,0),r.rectArea[x]=ve,x++}else if(H.isPointLight){const ve=e.get(H);if(ve.color.copy(H.color).multiplyScalar(H.intensity),ve.distance=H.distance,ve.decay=H.decay,H.castShadow){const re=H.shadow,Q=t.get(H);Q.shadowIntensity=re.intensity,Q.shadowBias=re.bias,Q.shadowNormalBias=re.normalBias,Q.shadowRadius=re.radius,Q.shadowMapSize=re.mapSize,Q.shadowCameraNear=re.camera.near,Q.shadowCameraFar=re.camera.far,r.pointShadow[M]=Q,r.pointShadowMap[M]=te,r.pointShadowMatrix[M]=H.shadow.matrix,D++}r.point[M]=ve,M++}else if(H.isHemisphereLight){const ve=e.get(H);ve.skyColor.copy(H.color).multiplyScalar(he),ve.groundColor.copy(H.groundColor).multiplyScalar(he),r.hemi[S]=ve,S++}}x>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Qe.LTC_FLOAT_1,r.rectAreaLTC2=Qe.LTC_FLOAT_2):(r.rectAreaLTC1=Qe.LTC_HALF_1,r.rectAreaLTC2=Qe.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=_,r.ambient[2]=g;const b=r.hash;(b.directionalLength!==y||b.pointLength!==M||b.spotLength!==R||b.rectAreaLength!==x||b.hemiLength!==S||b.numDirectionalShadows!==P||b.numPointShadows!==D||b.numSpotShadows!==T||b.numSpotMaps!==U||b.numLightProbes!==k)&&(r.directional.length=y,r.spot.length=R,r.rectArea.length=x,r.point.length=M,r.hemi.length=S,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=T+U-L,r.spotLightMap.length=U,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=k,b.directionalLength=y,b.pointLength=M,b.spotLength=R,b.rectAreaLength=x,b.hemiLength=S,b.numDirectionalShadows=P,b.numPointShadows=D,b.numSpotShadows=T,b.numSpotMaps=U,b.numLightProbes=k,r.version=eE++)}function h(p,v){let _=0,g=0,y=0,M=0,R=0;const x=v.matrixWorldInverse;for(let S=0,P=p.length;S<P;S++){const D=p[S];if(D.isDirectionalLight){const T=r.directional[_];T.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(x),_++}else if(D.isSpotLight){const T=r.spot[y];T.position.setFromMatrixPosition(D.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(x),y++}else if(D.isRectAreaLight){const T=r.rectArea[M];T.position.setFromMatrixPosition(D.matrixWorld),T.position.applyMatrix4(x),c.identity(),l.copy(D.matrixWorld),l.premultiply(x),c.extractRotation(l),T.halfWidth.set(D.width*.5,0,0),T.halfHeight.set(0,D.height*.5,0),T.halfWidth.applyMatrix4(c),T.halfHeight.applyMatrix4(c),M++}else if(D.isPointLight){const T=r.point[g];T.position.setFromMatrixPosition(D.matrixWorld),T.position.applyMatrix4(x),g++}else if(D.isHemisphereLight){const T=r.hemi[R];T.direction.setFromMatrixPosition(D.matrixWorld),T.direction.transformDirection(x),R++}}}return{setup:d,setupView:h,state:r}}function Rg(s){const e=new nE(s),t=[],r=[],a=[];function l(g){_.camera=g,t.length=0,r.length=0,a.length=0}function c(g){t.push(g)}function d(g){r.push(g)}function h(g){a.push(g)}function p(){e.setup(t)}function v(g){e.setupView(t,g)}const _={lightsArray:t,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:_,setupLights:p,setupLightsView:v,pushLight:c,pushShadow:d,pushLightProbeGrid:h}}function iE(s){let e=new WeakMap;function t(a,l=0){const c=e.get(a);let d;return c===void 0?(d=new Rg(s),e.set(a,[d])):l>=c.length?(d=new Rg(s),c.push(d)):d=c[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const rE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sE=`uniform sampler2D shadow_pass;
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
}`,aE=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],oE=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Pg=new un,Io=new G,hf=new G;function lE(s,e,t){let r=new Nh;const a=new Xe,l=new Xe,c=new _n,d=new p1,h=new m1,p={},v=t.maxTextureSize,_={[Gr]:xi,[xi]:Gr,[tr]:tr},g=new Mr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:rE,fragmentShader:sE}),y=g.clone();y.defines.HORIZONTAL_PASS=1;const M=new bn;M.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new tt(M,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nc;let S=this.type;this.render=function(L,k,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||L.length===0)return;this.type===Og&&(Mt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Nc);const N=s.getRenderTarget(),B=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),q=s.state;q.setBlending(Vr),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const he=S!==this.type;he&&k.traverse(function(xe){xe.material&&(Array.isArray(xe.material)?xe.material.forEach(te=>te.needsUpdate=!0):xe.material.needsUpdate=!0)});for(let xe=0,te=L.length;xe<te;xe++){const ve=L[xe],re=ve.shadow;if(re===void 0){Mt("WebGLShadowMap:",ve,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;a.copy(re.mapSize);const Q=re.getFrameExtents();a.multiply(Q),l.copy(re.mapSize),(a.x>v||a.y>v)&&(a.x>v&&(l.x=Math.floor(v/Q.x),a.x=l.x*Q.x,re.mapSize.x=l.x),a.y>v&&(l.y=Math.floor(v/Q.y),a.y=l.y*Q.y,re.mapSize.y=l.y));const me=s.state.buffers.depth.getReversed();if(re.camera._reversedDepth=me,re.map===null||he===!0){if(re.map!==null&&(re.map.depthTexture!==null&&(re.map.depthTexture.dispose(),re.map.depthTexture=null),re.map.dispose()),this.type===Uo){if(ve.isPointLight){Mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}re.map=new yr(a.x,a.y,{format:Qs,type:Wr,minFilter:ti,magFilter:ti,generateMipmaps:!1}),re.map.texture.name=ve.name+".shadowMap",re.map.depthTexture=new Xa(a.x,a.y,xr),re.map.depthTexture.name=ve.name+".shadowMapDepth",re.map.depthTexture.format=Xr,re.map.depthTexture.compareFunction=null,re.map.depthTexture.minFilter=Yn,re.map.depthTexture.magFilter=Yn}else ve.isPointLight?(re.map=new _x(a.x),re.map.depthTexture=new Ny(a.x,Sr)):(re.map=new yr(a.x,a.y),re.map.depthTexture=new Xa(a.x,a.y,Sr)),re.map.depthTexture.name=ve.name+".shadowMap",re.map.depthTexture.format=Xr,this.type===Nc?(re.map.depthTexture.compareFunction=me?Th:bh,re.map.depthTexture.minFilter=ti,re.map.depthTexture.magFilter=ti):(re.map.depthTexture.compareFunction=null,re.map.depthTexture.minFilter=Yn,re.map.depthTexture.magFilter=Yn);re.camera.updateProjectionMatrix()}const fe=re.map.isWebGLCubeRenderTarget?6:1;for(let V=0;V<fe;V++){if(re.map.isWebGLCubeRenderTarget)s.setRenderTarget(re.map,V),s.clear();else{V===0&&(s.setRenderTarget(re.map),s.clear());const ne=re.getViewport(V);c.set(l.x*ne.x,l.y*ne.y,l.x*ne.z,l.y*ne.w),q.viewport(c)}if(ve.isPointLight){const ne=re.camera,je=re.matrix,at=ve.distance||ne.far;at!==ne.far&&(ne.far=at,ne.updateProjectionMatrix()),Io.setFromMatrixPosition(ve.matrixWorld),ne.position.copy(Io),hf.copy(ne.position),hf.add(aE[V]),ne.up.copy(oE[V]),ne.lookAt(hf),ne.updateMatrixWorld(),je.makeTranslation(-Io.x,-Io.y,-Io.z),Pg.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),re._frustum.setFromProjectionMatrix(Pg,ne.coordinateSystem,ne.reversedDepth)}else re.updateMatrices(ve);r=re.getFrustum(),T(k,b,re.camera,ve,this.type)}re.isPointLightShadow!==!0&&this.type===Uo&&P(re,b),re.needsUpdate=!1}S=this.type,x.needsUpdate=!1,s.setRenderTarget(N,B,H)};function P(L,k){const b=e.update(R);g.defines.VSM_SAMPLES!==L.blurSamples&&(g.defines.VSM_SAMPLES=L.blurSamples,y.defines.VSM_SAMPLES=L.blurSamples,g.needsUpdate=!0,y.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new yr(a.x,a.y,{format:Qs,type:Wr})),g.uniforms.shadow_pass.value=L.map.depthTexture,g.uniforms.resolution.value=L.mapSize,g.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(k,null,b,g,R,null),y.uniforms.shadow_pass.value=L.mapPass.texture,y.uniforms.resolution.value=L.mapSize,y.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(k,null,b,y,R,null)}function D(L,k,b,N){let B=null;const H=b.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(H!==void 0)B=H;else if(B=b.isPointLight===!0?h:d,s.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){const q=B.uuid,he=k.uuid;let xe=p[q];xe===void 0&&(xe={},p[q]=xe);let te=xe[he];te===void 0&&(te=B.clone(),xe[he]=te,k.addEventListener("dispose",U)),B=te}if(B.visible=k.visible,B.wireframe=k.wireframe,N===Uo?B.side=k.shadowSide!==null?k.shadowSide:k.side:B.side=k.shadowSide!==null?k.shadowSide:_[k.side],B.alphaMap=k.alphaMap,B.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,B.map=k.map,B.clipShadows=k.clipShadows,B.clippingPlanes=k.clippingPlanes,B.clipIntersection=k.clipIntersection,B.displacementMap=k.displacementMap,B.displacementScale=k.displacementScale,B.displacementBias=k.displacementBias,B.wireframeLinewidth=k.wireframeLinewidth,B.linewidth=k.linewidth,b.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const q=s.properties.get(B);q.light=b}return B}function T(L,k,b,N,B){if(L.visible===!1)return;if(L.layers.test(k.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&B===Uo)&&(!L.frustumCulled||r.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,L.matrixWorld);const he=e.update(L),xe=L.material;if(Array.isArray(xe)){const te=he.groups;for(let ve=0,re=te.length;ve<re;ve++){const Q=te[ve],me=xe[Q.materialIndex];if(me&&me.visible){const fe=D(L,me,N,B);L.onBeforeShadow(s,L,k,b,he,fe,Q),s.renderBufferDirect(b,null,he,fe,L,Q),L.onAfterShadow(s,L,k,b,he,fe,Q)}}}else if(xe.visible){const te=D(L,xe,N,B);L.onBeforeShadow(s,L,k,b,he,te,null),s.renderBufferDirect(b,null,he,te,L,null),L.onAfterShadow(s,L,k,b,he,te,null)}}const q=L.children;for(let he=0,xe=q.length;he<xe;he++)T(q[he],k,b,N,B)}function U(L){L.target.removeEventListener("dispose",U);for(const b in p){const N=p[b],B=L.target.uuid;B in N&&(N[B].dispose(),delete N[B])}}}function cE(s,e){function t(){let $=!1;const ke=new _n;let Se=null;const ze=new _n(0,0,0,0);return{setMask:function(He){Se!==He&&!$&&(s.colorMask(He,He,He,He),Se=He)},setLocked:function(He){$=He},setClear:function(He,we,Ge,rt,Tt){Tt===!0&&(He*=rt,we*=rt,Ge*=rt),ke.set(He,we,Ge,rt),ze.equals(ke)===!1&&(s.clearColor(He,we,Ge,rt),ze.copy(ke))},reset:function(){$=!1,Se=null,ze.set(-1,0,0,0)}}}function r(){let $=!1,ke=!1,Se=null,ze=null,He=null;return{setReversed:function(we){if(ke!==we){const Ge=e.get("EXT_clip_control");we?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ke=we;const rt=He;He=null,this.setClear(rt)}},getReversed:function(){return ke},setTest:function(we){we?_e(s.DEPTH_TEST):$e(s.DEPTH_TEST)},setMask:function(we){Se!==we&&!$&&(s.depthMask(we),Se=we)},setFunc:function(we){if(ke&&(we=W_[we]),ze!==we){switch(we){case Mf:s.depthFunc(s.NEVER);break;case wf:s.depthFunc(s.ALWAYS);break;case Ef:s.depthFunc(s.LESS);break;case Ga:s.depthFunc(s.LEQUAL);break;case bf:s.depthFunc(s.EQUAL);break;case Tf:s.depthFunc(s.GEQUAL);break;case Af:s.depthFunc(s.GREATER);break;case Cf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ze=we}},setLocked:function(we){$=we},setClear:function(we){He!==we&&(He=we,ke&&(we=1-we),s.clearDepth(we))},reset:function(){$=!1,Se=null,ze=null,He=null,ke=!1}}}function a(){let $=!1,ke=null,Se=null,ze=null,He=null,we=null,Ge=null,rt=null,Tt=null;return{setTest:function(Ut){$||(Ut?_e(s.STENCIL_TEST):$e(s.STENCIL_TEST))},setMask:function(Ut){ke!==Ut&&!$&&(s.stencilMask(Ut),ke=Ut)},setFunc:function(Ut,an,On){(Se!==Ut||ze!==an||He!==On)&&(s.stencilFunc(Ut,an,On),Se=Ut,ze=an,He=On)},setOp:function(Ut,an,On){(we!==Ut||Ge!==an||rt!==On)&&(s.stencilOp(Ut,an,On),we=Ut,Ge=an,rt=On)},setLocked:function(Ut){$=Ut},setClear:function(Ut){Tt!==Ut&&(s.clearStencil(Ut),Tt=Ut)},reset:function(){$=!1,ke=null,Se=null,ze=null,He=null,we=null,Ge=null,rt=null,Tt=null}}}const l=new t,c=new r,d=new a,h=new WeakMap,p=new WeakMap;let v={},_={},g={},y=new WeakMap,M=[],R=null,x=!1,S=null,P=null,D=null,T=null,U=null,L=null,k=null,b=new bt(0,0,0),N=0,B=!1,H=null,q=null,he=null,xe=null,te=null;const ve=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let re=!1,Q=0;const me=s.getParameter(s.VERSION);me.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(me)[1]),re=Q>=1):me.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(me)[1]),re=Q>=2);let fe=null,V={};const ne=s.getParameter(s.SCISSOR_BOX),je=s.getParameter(s.VIEWPORT),at=new _n().fromArray(ne),ot=new _n().fromArray(je);function ue($,ke,Se,ze){const He=new Uint8Array(4),we=s.createTexture();s.bindTexture($,we),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<Se;Ge++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(ke,0,s.RGBA,1,1,ze,0,s.RGBA,s.UNSIGNED_BYTE,He):s.texImage2D(ke+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,He);return we}const Te={};Te[s.TEXTURE_2D]=ue(s.TEXTURE_2D,s.TEXTURE_2D,1),Te[s.TEXTURE_CUBE_MAP]=ue(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[s.TEXTURE_2D_ARRAY]=ue(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Te[s.TEXTURE_3D]=ue(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),d.setClear(0),_e(s.DEPTH_TEST),c.setFunc(Ga),tn(!1),Kt(h0),_e(s.CULL_FACE),Rt(Vr);function _e($){v[$]!==!0&&(s.enable($),v[$]=!0)}function $e($){v[$]!==!1&&(s.disable($),v[$]=!1)}function ct($,ke){return g[$]!==ke?(s.bindFramebuffer($,ke),g[$]=ke,$===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=ke),$===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=ke),!0):!1}function it($,ke){let Se=M,ze=!1;if($){Se=y.get(ke),Se===void 0&&(Se=[],y.set(ke,Se));const He=$.textures;if(Se.length!==He.length||Se[0]!==s.COLOR_ATTACHMENT0){for(let we=0,Ge=He.length;we<Ge;we++)Se[we]=s.COLOR_ATTACHMENT0+we;Se.length=He.length,ze=!0}}else Se[0]!==s.BACK&&(Se[0]=s.BACK,ze=!0);ze&&s.drawBuffers(Se)}function Gt($){return R!==$?(s.useProgram($),R=$,!0):!1}const vt={[js]:s.FUNC_ADD,[h_]:s.FUNC_SUBTRACT,[p_]:s.FUNC_REVERSE_SUBTRACT};vt[m_]=s.MIN,vt[g_]=s.MAX;const Dt={[x_]:s.ZERO,[v_]:s.ONE,[__]:s.SRC_COLOR,[yf]:s.SRC_ALPHA,[b_]:s.SRC_ALPHA_SATURATE,[w_]:s.DST_COLOR,[S_]:s.DST_ALPHA,[y_]:s.ONE_MINUS_SRC_COLOR,[Sf]:s.ONE_MINUS_SRC_ALPHA,[E_]:s.ONE_MINUS_DST_COLOR,[M_]:s.ONE_MINUS_DST_ALPHA,[T_]:s.CONSTANT_COLOR,[A_]:s.ONE_MINUS_CONSTANT_COLOR,[C_]:s.CONSTANT_ALPHA,[R_]:s.ONE_MINUS_CONSTANT_ALPHA};function Rt($,ke,Se,ze,He,we,Ge,rt,Tt,Ut){if($===Vr){x===!0&&($e(s.BLEND),x=!1);return}if(x===!1&&(_e(s.BLEND),x=!0),$!==f_){if($!==S||Ut!==B){if((P!==js||U!==js)&&(s.blendEquation(s.FUNC_ADD),P=js,U=js),Ut)switch($){case za:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _f:s.blendFunc(s.ONE,s.ONE);break;case p0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case m0:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:jt("WebGLState: Invalid blending: ",$);break}else switch($){case za:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _f:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case p0:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case m0:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",$);break}D=null,T=null,L=null,k=null,b.set(0,0,0),N=0,S=$,B=Ut}return}He=He||ke,we=we||Se,Ge=Ge||ze,(ke!==P||He!==U)&&(s.blendEquationSeparate(vt[ke],vt[He]),P=ke,U=He),(Se!==D||ze!==T||we!==L||Ge!==k)&&(s.blendFuncSeparate(Dt[Se],Dt[ze],Dt[we],Dt[Ge]),D=Se,T=ze,L=we,k=Ge),(rt.equals(b)===!1||Tt!==N)&&(s.blendColor(rt.r,rt.g,rt.b,Tt),b.copy(rt),N=Tt),S=$,B=!1}function St($,ke){$.side===tr?$e(s.CULL_FACE):_e(s.CULL_FACE);let Se=$.side===xi;ke&&(Se=!Se),tn(Se),$.blending===za&&$.transparent===!1?Rt(Vr):Rt($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),c.setFunc($.depthFunc),c.setTest($.depthTest),c.setMask($.depthWrite),l.setMask($.colorWrite);const ze=$.stencilWrite;d.setTest(ze),ze&&(d.setMask($.stencilWriteMask),d.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),d.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),qt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):$e(s.SAMPLE_ALPHA_TO_COVERAGE)}function tn($){H!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),H=$)}function Kt($){$!==u_?(_e(s.CULL_FACE),$!==q&&($===h0?s.cullFace(s.BACK):$===d_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):$e(s.CULL_FACE),q=$}function Jt($){$!==he&&(re&&s.lineWidth($),he=$)}function qt($,ke,Se){$?(_e(s.POLYGON_OFFSET_FILL),(xe!==ke||te!==Se)&&(xe=ke,te=Se,c.getReversed()&&(ke=-ke),s.polygonOffset(ke,Se))):$e(s.POLYGON_OFFSET_FILL)}function It($){$?_e(s.SCISSOR_TEST):$e(s.SCISSOR_TEST)}function Ot($){$===void 0&&($=s.TEXTURE0+ve-1),fe!==$&&(s.activeTexture($),fe=$)}function Z($,ke,Se){Se===void 0&&(fe===null?Se=s.TEXTURE0+ve-1:Se=fe);let ze=V[Se];ze===void 0&&(ze={type:void 0,texture:void 0},V[Se]=ze),(ze.type!==$||ze.texture!==ke)&&(fe!==Se&&(s.activeTexture(Se),fe=Se),s.bindTexture($,ke||Te[$]),ze.type=$,ze.texture=ke)}function nn(){const $=V[fe];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Pt(){try{s.compressedTexImage2D(...arguments)}catch($){jt("WebGLState:",$)}}function F(){try{s.compressedTexImage3D(...arguments)}catch($){jt("WebGLState:",$)}}function E(){try{s.texSubImage2D(...arguments)}catch($){jt("WebGLState:",$)}}function ee(){try{s.texSubImage3D(...arguments)}catch($){jt("WebGLState:",$)}}function oe(){try{s.compressedTexSubImage2D(...arguments)}catch($){jt("WebGLState:",$)}}function ge(){try{s.compressedTexSubImage3D(...arguments)}catch($){jt("WebGLState:",$)}}function Pe(){try{s.texStorage2D(...arguments)}catch($){jt("WebGLState:",$)}}function Ie(){try{s.texStorage3D(...arguments)}catch($){jt("WebGLState:",$)}}function ye(){try{s.texImage2D(...arguments)}catch($){jt("WebGLState:",$)}}function Me(){try{s.texImage3D(...arguments)}catch($){jt("WebGLState:",$)}}function Oe($){return _[$]!==void 0?_[$]:s.getParameter($)}function Je($,ke){_[$]!==ke&&(s.pixelStorei($,ke),_[$]=ke)}function Be($){at.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),at.copy($))}function se($){ot.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),ot.copy($))}function Ve($,ke){let Se=p.get(ke);Se===void 0&&(Se=new WeakMap,p.set(ke,Se));let ze=Se.get($);ze===void 0&&(ze=s.getUniformBlockIndex(ke,$.name),Se.set($,ze))}function Ye($,ke){const ze=p.get(ke).get($);h.get(ke)!==ze&&(s.uniformBlockBinding(ke,ze,$.__bindingPointIndex),h.set(ke,ze))}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),v={},_={},fe=null,V={},g={},y=new WeakMap,M=[],R=null,x=!1,S=null,P=null,D=null,T=null,U=null,L=null,k=null,b=new bt(0,0,0),N=0,B=!1,H=null,q=null,he=null,xe=null,te=null,at.set(0,0,s.canvas.width,s.canvas.height),ot.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),d.reset()}return{buffers:{color:l,depth:c,stencil:d},enable:_e,disable:$e,bindFramebuffer:ct,drawBuffers:it,useProgram:Gt,setBlending:Rt,setMaterial:St,setFlipSided:tn,setCullFace:Kt,setLineWidth:Jt,setPolygonOffset:qt,setScissorTest:It,activeTexture:Ot,bindTexture:Z,unbindTexture:nn,compressedTexImage2D:Pt,compressedTexImage3D:F,texImage2D:ye,texImage3D:Me,pixelStorei:Je,getParameter:Oe,updateUBOMapping:Ve,uniformBlockBinding:Ye,texStorage2D:Pe,texStorage3D:Ie,texSubImage2D:E,texSubImage3D:ee,compressedTexSubImage2D:oe,compressedTexSubImage3D:ge,scissor:Be,viewport:se,reset:gt}}function uE(s,e,t,r,a,l,c){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Xe,v=new WeakMap,_=new Set;let g;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function R(F,E){return M?new OffscreenCanvas(F,E):Hc("canvas")}function x(F,E,ee){let oe=1;const ge=Pt(F);if((ge.width>ee||ge.height>ee)&&(oe=ee/Math.max(ge.width,ge.height)),oe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Pe=Math.floor(oe*ge.width),Ie=Math.floor(oe*ge.height);g===void 0&&(g=R(Pe,Ie));const ye=E?R(Pe,Ie):g;return ye.width=Pe,ye.height=Ie,ye.getContext("2d").drawImage(F,0,0,Pe,Ie),Mt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Pe+"x"+Ie+")."),ye}else return"data"in F&&Mt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),F;return F}function S(F){return F.generateMipmaps}function P(F){s.generateMipmap(F)}function D(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(F,E,ee,oe,ge,Pe=!1){if(F!==null){if(s[F]!==void 0)return s[F];Mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ie;oe&&(Ie=e.get("EXT_texture_norm16"),Ie||Mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ye=E;if(E===s.RED&&(ee===s.FLOAT&&(ye=s.R32F),ee===s.HALF_FLOAT&&(ye=s.R16F),ee===s.UNSIGNED_BYTE&&(ye=s.R8),ee===s.UNSIGNED_SHORT&&Ie&&(ye=Ie.R16_EXT),ee===s.SHORT&&Ie&&(ye=Ie.R16_SNORM_EXT)),E===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(ye=s.R8UI),ee===s.UNSIGNED_SHORT&&(ye=s.R16UI),ee===s.UNSIGNED_INT&&(ye=s.R32UI),ee===s.BYTE&&(ye=s.R8I),ee===s.SHORT&&(ye=s.R16I),ee===s.INT&&(ye=s.R32I)),E===s.RG&&(ee===s.FLOAT&&(ye=s.RG32F),ee===s.HALF_FLOAT&&(ye=s.RG16F),ee===s.UNSIGNED_BYTE&&(ye=s.RG8),ee===s.UNSIGNED_SHORT&&Ie&&(ye=Ie.RG16_EXT),ee===s.SHORT&&Ie&&(ye=Ie.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(ee===s.UNSIGNED_BYTE&&(ye=s.RG8UI),ee===s.UNSIGNED_SHORT&&(ye=s.RG16UI),ee===s.UNSIGNED_INT&&(ye=s.RG32UI),ee===s.BYTE&&(ye=s.RG8I),ee===s.SHORT&&(ye=s.RG16I),ee===s.INT&&(ye=s.RG32I)),E===s.RGB_INTEGER&&(ee===s.UNSIGNED_BYTE&&(ye=s.RGB8UI),ee===s.UNSIGNED_SHORT&&(ye=s.RGB16UI),ee===s.UNSIGNED_INT&&(ye=s.RGB32UI),ee===s.BYTE&&(ye=s.RGB8I),ee===s.SHORT&&(ye=s.RGB16I),ee===s.INT&&(ye=s.RGB32I)),E===s.RGBA_INTEGER&&(ee===s.UNSIGNED_BYTE&&(ye=s.RGBA8UI),ee===s.UNSIGNED_SHORT&&(ye=s.RGBA16UI),ee===s.UNSIGNED_INT&&(ye=s.RGBA32UI),ee===s.BYTE&&(ye=s.RGBA8I),ee===s.SHORT&&(ye=s.RGBA16I),ee===s.INT&&(ye=s.RGBA32I)),E===s.RGB&&(ee===s.UNSIGNED_SHORT&&Ie&&(ye=Ie.RGB16_EXT),ee===s.SHORT&&Ie&&(ye=Ie.RGB16_SNORM_EXT),ee===s.UNSIGNED_INT_5_9_9_9_REV&&(ye=s.RGB9_E5),ee===s.UNSIGNED_INT_10F_11F_11F_REV&&(ye=s.R11F_G11F_B10F)),E===s.RGBA){const Me=Pe?Vc:Ht.getTransfer(ge);ee===s.FLOAT&&(ye=s.RGBA32F),ee===s.HALF_FLOAT&&(ye=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(ye=Me===sn?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT&&Ie&&(ye=Ie.RGBA16_EXT),ee===s.SHORT&&Ie&&(ye=Ie.RGBA16_SNORM_EXT),ee===s.UNSIGNED_SHORT_4_4_4_4&&(ye=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(ye=s.RGB5_A1)}return(ye===s.R16F||ye===s.R32F||ye===s.RG16F||ye===s.RG32F||ye===s.RGBA16F||ye===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ye}function U(F,E){let ee;return F?E===null||E===Sr||E===jo?ee=s.DEPTH24_STENCIL8:E===xr?ee=s.DEPTH32F_STENCIL8:E===Xo&&(ee=s.DEPTH24_STENCIL8,Mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Sr||E===jo?ee=s.DEPTH_COMPONENT24:E===xr?ee=s.DEPTH_COMPONENT32F:E===Xo&&(ee=s.DEPTH_COMPONENT16),ee}function L(F,E){return S(F)===!0||F.isFramebufferTexture&&F.minFilter!==Yn&&F.minFilter!==ti?Math.log2(Math.max(E.width,E.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?E.mipmaps.length:1}function k(F){const E=F.target;E.removeEventListener("dispose",k),N(E),E.isVideoTexture&&v.delete(E),E.isHTMLTexture&&_.delete(E)}function b(F){const E=F.target;E.removeEventListener("dispose",b),H(E)}function N(F){const E=r.get(F);if(E.__webglInit===void 0)return;const ee=F.source,oe=y.get(ee);if(oe){const ge=oe[E.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&B(F),Object.keys(oe).length===0&&y.delete(ee)}r.remove(F)}function B(F){const E=r.get(F);s.deleteTexture(E.__webglTexture);const ee=F.source,oe=y.get(ee);delete oe[E.__cacheKey],c.memory.textures--}function H(F){const E=r.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),r.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(E.__webglFramebuffer[oe]))for(let ge=0;ge<E.__webglFramebuffer[oe].length;ge++)s.deleteFramebuffer(E.__webglFramebuffer[oe][ge]);else s.deleteFramebuffer(E.__webglFramebuffer[oe]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[oe])}else{if(Array.isArray(E.__webglFramebuffer))for(let oe=0;oe<E.__webglFramebuffer.length;oe++)s.deleteFramebuffer(E.__webglFramebuffer[oe]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let oe=0;oe<E.__webglColorRenderbuffer.length;oe++)E.__webglColorRenderbuffer[oe]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[oe]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ee=F.textures;for(let oe=0,ge=ee.length;oe<ge;oe++){const Pe=r.get(ee[oe]);Pe.__webglTexture&&(s.deleteTexture(Pe.__webglTexture),c.memory.textures--),r.remove(ee[oe])}r.remove(F)}let q=0;function he(){q=0}function xe(){return q}function te(F){q=F}function ve(){const F=q;return F>=a.maxTextures&&Mt("WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+a.maxTextures),q+=1,F}function re(F){const E=[];return E.push(F.wrapS),E.push(F.wrapT),E.push(F.wrapR||0),E.push(F.magFilter),E.push(F.minFilter),E.push(F.anisotropy),E.push(F.internalFormat),E.push(F.format),E.push(F.type),E.push(F.generateMipmaps),E.push(F.premultiplyAlpha),E.push(F.flipY),E.push(F.unpackAlignment),E.push(F.colorSpace),E.join()}function Q(F,E){const ee=r.get(F);if(F.isVideoTexture&&Z(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ee.__version!==F.version){const oe=F.image;if(oe===null)Mt("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Mt("WebGLRenderer: Texture marked for update but image is incomplete");else{$e(ee,F,E);return}}else F.isExternalTexture&&(ee.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+E)}function me(F,E){const ee=r.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){$e(ee,F,E);return}else F.isExternalTexture&&(ee.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+E)}function fe(F,E){const ee=r.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){$e(ee,F,E);return}t.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+E)}function V(F,E){const ee=r.get(F);if(F.isCubeDepthTexture!==!0&&F.version>0&&ee.__version!==F.version){ct(ee,F,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+E)}const ne={[Rf]:s.REPEAT,[Br]:s.CLAMP_TO_EDGE,[Pf]:s.MIRRORED_REPEAT},je={[Yn]:s.NEAREST,[L_]:s.NEAREST_MIPMAP_NEAREST,[Ql]:s.NEAREST_MIPMAP_LINEAR,[ti]:s.LINEAR,[Dd]:s.LINEAR_MIPMAP_NEAREST,[Zs]:s.LINEAR_MIPMAP_LINEAR},at={[U_]:s.NEVER,[B_]:s.ALWAYS,[F_]:s.LESS,[bh]:s.LEQUAL,[O_]:s.EQUAL,[Th]:s.GEQUAL,[k_]:s.GREATER,[z_]:s.NOTEQUAL};function ot(F,E){if(E.type===xr&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===ti||E.magFilter===Dd||E.magFilter===Ql||E.magFilter===Zs||E.minFilter===ti||E.minFilter===Dd||E.minFilter===Ql||E.minFilter===Zs)&&Mt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,ne[E.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,ne[E.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,ne[E.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,je[E.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,je[E.minFilter]),E.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,at[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Yn||E.minFilter!==Ql&&E.minFilter!==Zs||E.type===xr&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function ue(F,E){let ee=!1;F.__webglInit===void 0&&(F.__webglInit=!0,E.addEventListener("dispose",k));const oe=E.source;let ge=y.get(oe);ge===void 0&&(ge={},y.set(oe,ge));const Pe=re(E);if(Pe!==F.__cacheKey){ge[Pe]===void 0&&(ge[Pe]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,ee=!0),ge[Pe].usedTimes++;const Ie=ge[F.__cacheKey];Ie!==void 0&&(ge[F.__cacheKey].usedTimes--,Ie.usedTimes===0&&B(E)),F.__cacheKey=Pe,F.__webglTexture=ge[Pe].texture}return ee}function Te(F,E,ee){return Math.floor(Math.floor(F/ee)/E)}function _e(F,E,ee,oe){const Pe=F.updateRanges;if(Pe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,ee,oe,E.data);else{Pe.sort((Je,Be)=>Je.start-Be.start);let Ie=0;for(let Je=1;Je<Pe.length;Je++){const Be=Pe[Ie],se=Pe[Je],Ve=Be.start+Be.count,Ye=Te(se.start,E.width,4),gt=Te(Be.start,E.width,4);se.start<=Ve+1&&Ye===gt&&Te(se.start+se.count-1,E.width,4)===Ye?Be.count=Math.max(Be.count,se.start+se.count-Be.start):(++Ie,Pe[Ie]=se)}Pe.length=Ie+1;const ye=t.getParameter(s.UNPACK_ROW_LENGTH),Me=t.getParameter(s.UNPACK_SKIP_PIXELS),Oe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Je=0,Be=Pe.length;Je<Be;Je++){const se=Pe[Je],Ve=Math.floor(se.start/4),Ye=Math.ceil(se.count/4),gt=Ve%E.width,$=Math.floor(Ve/E.width),ke=Ye,Se=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,gt),t.pixelStorei(s.UNPACK_SKIP_ROWS,$),t.texSubImage2D(s.TEXTURE_2D,0,gt,$,ke,Se,ee,oe,E.data)}F.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ye),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(s.UNPACK_SKIP_ROWS,Oe)}}function $e(F,E,ee){let oe=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=s.TEXTURE_3D);const ge=ue(F,E),Pe=E.source;t.bindTexture(oe,F.__webglTexture,s.TEXTURE0+ee);const Ie=r.get(Pe);if(Pe.version!==Ie.__version||ge===!0){if(t.activeTexture(s.TEXTURE0+ee),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const Se=Ht.getPrimaries(Ht.workingColorSpace),ze=E.colorSpace===_s?null:Ht.getPrimaries(E.colorSpace),He=E.colorSpace===_s||Se===ze?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let Me=x(E.image,!1,a.maxTextureSize);Me=nn(E,Me);const Oe=l.convert(E.format,E.colorSpace),Je=l.convert(E.type);let Be=T(E.internalFormat,Oe,Je,E.normalized,E.colorSpace,E.isVideoTexture);ot(oe,E);let se;const Ve=E.mipmaps,Ye=E.isVideoTexture!==!0,gt=Ie.__version===void 0||ge===!0,$=Pe.dataReady,ke=L(E,Me);if(E.isDepthTexture)Be=U(E.format===Ks,E.type),gt&&(Ye?t.texStorage2D(s.TEXTURE_2D,1,Be,Me.width,Me.height):t.texImage2D(s.TEXTURE_2D,0,Be,Me.width,Me.height,0,Oe,Je,null));else if(E.isDataTexture)if(Ve.length>0){Ye&&gt&&t.texStorage2D(s.TEXTURE_2D,ke,Be,Ve[0].width,Ve[0].height);for(let Se=0,ze=Ve.length;Se<ze;Se++)se=Ve[Se],Ye?$&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,se.width,se.height,Oe,Je,se.data):t.texImage2D(s.TEXTURE_2D,Se,Be,se.width,se.height,0,Oe,Je,se.data);E.generateMipmaps=!1}else Ye?(gt&&t.texStorage2D(s.TEXTURE_2D,ke,Be,Me.width,Me.height),$&&_e(E,Me,Oe,Je)):t.texImage2D(s.TEXTURE_2D,0,Be,Me.width,Me.height,0,Oe,Je,Me.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ye&&gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ke,Be,Ve[0].width,Ve[0].height,Me.depth);for(let Se=0,ze=Ve.length;Se<ze;Se++)if(se=Ve[Se],E.format!==ir)if(Oe!==null)if(Ye){if($)if(E.layerUpdates.size>0){const He=og(se.width,se.height,E.format,E.type);for(const we of E.layerUpdates){const Ge=se.data.subarray(we*He/se.data.BYTES_PER_ELEMENT,(we+1)*He/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,we,se.width,se.height,1,Oe,Ge)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,se.width,se.height,Me.depth,Oe,se.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Se,Be,se.width,se.height,Me.depth,0,se.data,0,0);else Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?$&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,se.width,se.height,Me.depth,Oe,Je,se.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Se,Be,se.width,se.height,Me.depth,0,Oe,Je,se.data)}else{Ye&&gt&&t.texStorage2D(s.TEXTURE_2D,ke,Be,Ve[0].width,Ve[0].height);for(let Se=0,ze=Ve.length;Se<ze;Se++)se=Ve[Se],E.format!==ir?Oe!==null?Ye?$&&t.compressedTexSubImage2D(s.TEXTURE_2D,Se,0,0,se.width,se.height,Oe,se.data):t.compressedTexImage2D(s.TEXTURE_2D,Se,Be,se.width,se.height,0,se.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?$&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,se.width,se.height,Oe,Je,se.data):t.texImage2D(s.TEXTURE_2D,Se,Be,se.width,se.height,0,Oe,Je,se.data)}else if(E.isDataArrayTexture)if(Ye){if(gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ke,Be,Me.width,Me.height,Me.depth),$)if(E.layerUpdates.size>0){const Se=og(Me.width,Me.height,E.format,E.type);for(const ze of E.layerUpdates){const He=Me.data.subarray(ze*Se/Me.data.BYTES_PER_ELEMENT,(ze+1)*Se/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ze,Me.width,Me.height,1,Oe,Je,He)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Oe,Je,Me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Be,Me.width,Me.height,Me.depth,0,Oe,Je,Me.data);else if(E.isData3DTexture)Ye?(gt&&t.texStorage3D(s.TEXTURE_3D,ke,Be,Me.width,Me.height,Me.depth),$&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Oe,Je,Me.data)):t.texImage3D(s.TEXTURE_3D,0,Be,Me.width,Me.height,Me.depth,0,Oe,Je,Me.data);else if(E.isFramebufferTexture){if(gt)if(Ye)t.texStorage2D(s.TEXTURE_2D,ke,Be,Me.width,Me.height);else{let Se=Me.width,ze=Me.height;for(let He=0;He<ke;He++)t.texImage2D(s.TEXTURE_2D,He,Be,Se,ze,0,Oe,Je,null),Se>>=1,ze>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){const Se=s.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),Me.parentNode!==Se){Se.appendChild(Me),_.add(E),Se.onpaint=ze=>{const He=ze.changedElements;for(const we of _)He.includes(we.image)&&(we.needsUpdate=!0)},Se.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Me);else{const He=s.RGBA,we=s.RGBA,Ge=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,He,we,Ge,Me)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ve.length>0){if(Ye&&gt){const Se=Pt(Ve[0]);t.texStorage2D(s.TEXTURE_2D,ke,Be,Se.width,Se.height)}for(let Se=0,ze=Ve.length;Se<ze;Se++)se=Ve[Se],Ye?$&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,Oe,Je,se):t.texImage2D(s.TEXTURE_2D,Se,Be,Oe,Je,se);E.generateMipmaps=!1}else if(Ye){if(gt){const Se=Pt(Me);t.texStorage2D(s.TEXTURE_2D,ke,Be,Se.width,Se.height)}$&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Oe,Je,Me)}else t.texImage2D(s.TEXTURE_2D,0,Be,Oe,Je,Me);S(E)&&P(oe),Ie.__version=Pe.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function ct(F,E,ee){if(E.image.length!==6)return;const oe=ue(F,E),ge=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+ee);const Pe=r.get(ge);if(ge.version!==Pe.__version||oe===!0){t.activeTexture(s.TEXTURE0+ee);const Ie=Ht.getPrimaries(Ht.workingColorSpace),ye=E.colorSpace===_s?null:Ht.getPrimaries(E.colorSpace),Me=E.colorSpace===_s||Ie===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Oe=E.isCompressedTexture||E.image[0].isCompressedTexture,Je=E.image[0]&&E.image[0].isDataTexture,Be=[];for(let we=0;we<6;we++)!Oe&&!Je?Be[we]=x(E.image[we],!0,a.maxCubemapSize):Be[we]=Je?E.image[we].image:E.image[we],Be[we]=nn(E,Be[we]);const se=Be[0],Ve=l.convert(E.format,E.colorSpace),Ye=l.convert(E.type),gt=T(E.internalFormat,Ve,Ye,E.normalized,E.colorSpace),$=E.isVideoTexture!==!0,ke=Pe.__version===void 0||oe===!0,Se=ge.dataReady;let ze=L(E,se);ot(s.TEXTURE_CUBE_MAP,E);let He;if(Oe){$&&ke&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ze,gt,se.width,se.height);for(let we=0;we<6;we++){He=Be[we].mipmaps;for(let Ge=0;Ge<He.length;Ge++){const rt=He[Ge];E.format!==ir?Ve!==null?$?Se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ge,0,0,rt.width,rt.height,Ve,rt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ge,gt,rt.width,rt.height,0,rt.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ge,0,0,rt.width,rt.height,Ve,Ye,rt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ge,gt,rt.width,rt.height,0,Ve,Ye,rt.data)}}}else{if(He=E.mipmaps,$&&ke){He.length>0&&ze++;const we=Pt(Be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ze,gt,we.width,we.height)}for(let we=0;we<6;we++)if(Je){$?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Be[we].width,Be[we].height,Ve,Ye,Be[we].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,gt,Be[we].width,Be[we].height,0,Ve,Ye,Be[we].data);for(let Ge=0;Ge<He.length;Ge++){const Tt=He[Ge].image[we].image;$?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ge+1,0,0,Tt.width,Tt.height,Ve,Ye,Tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ge+1,gt,Tt.width,Tt.height,0,Ve,Ye,Tt.data)}}else{$?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Ve,Ye,Be[we]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,gt,Ve,Ye,Be[we]);for(let Ge=0;Ge<He.length;Ge++){const rt=He[Ge];$?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ge+1,0,0,Ve,Ye,rt.image[we]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ge+1,gt,Ve,Ye,rt.image[we])}}}S(E)&&P(s.TEXTURE_CUBE_MAP),Pe.__version=ge.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function it(F,E,ee,oe,ge,Pe){const Ie=l.convert(ee.format,ee.colorSpace),ye=l.convert(ee.type),Me=T(ee.internalFormat,Ie,ye,ee.normalized,ee.colorSpace),Oe=r.get(E),Je=r.get(ee);if(Je.__renderTarget=E,!Oe.__hasExternalTextures){const Be=Math.max(1,E.width>>Pe),se=Math.max(1,E.height>>Pe);ge===s.TEXTURE_3D||ge===s.TEXTURE_2D_ARRAY?t.texImage3D(ge,Pe,Me,Be,se,E.depth,0,Ie,ye,null):t.texImage2D(ge,Pe,Me,Be,se,0,Ie,ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),Ot(E)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,ge,Je.__webglTexture,0,It(E)):(ge===s.TEXTURE_2D||ge>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,ge,Je.__webglTexture,Pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Gt(F,E,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,F),E.depthBuffer){const oe=E.depthTexture,ge=oe&&oe.isDepthTexture?oe.type:null,Pe=U(E.stencilBuffer,ge),Ie=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ot(E)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It(E),Pe,E.width,E.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,It(E),Pe,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Pe,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,F)}else{const oe=E.textures;for(let ge=0;ge<oe.length;ge++){const Pe=oe[ge],Ie=l.convert(Pe.format,Pe.colorSpace),ye=l.convert(Pe.type),Me=T(Pe.internalFormat,Ie,ye,Pe.normalized,Pe.colorSpace);Ot(E)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It(E),Me,E.width,E.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,It(E),Me,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Me,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function vt(F,E,ee){const oe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ge=r.get(E.depthTexture);if(ge.__renderTarget=E,(!ge.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),oe){if(ge.__webglInit===void 0&&(ge.__webglInit=!0,E.depthTexture.addEventListener("dispose",k)),ge.__webglTexture===void 0){ge.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,ge.__webglTexture),ot(s.TEXTURE_CUBE_MAP,E.depthTexture);const Oe=l.convert(E.depthTexture.format),Je=l.convert(E.depthTexture.type);let Be;E.depthTexture.format===Xr?Be=s.DEPTH_COMPONENT24:E.depthTexture.format===Ks&&(Be=s.DEPTH24_STENCIL8);for(let se=0;se<6;se++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Be,E.width,E.height,0,Oe,Je,null)}}else Q(E.depthTexture,0);const Pe=ge.__webglTexture,Ie=It(E),ye=oe?s.TEXTURE_CUBE_MAP_POSITIVE_X+ee:s.TEXTURE_2D,Me=E.depthTexture.format===Ks?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Xr)Ot(E)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,ye,Pe,0,Ie):s.framebufferTexture2D(s.FRAMEBUFFER,Me,ye,Pe,0);else if(E.depthTexture.format===Ks)Ot(E)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,ye,Pe,0,Ie):s.framebufferTexture2D(s.FRAMEBUFFER,Me,ye,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(F){const E=r.get(F),ee=F.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==F.depthTexture){const oe=F.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){const ge=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",ge)};oe.addEventListener("dispose",ge),E.__depthDisposeCallback=ge}E.__boundDepthTexture=oe}if(F.depthTexture&&!E.__autoAllocateDepthBuffer)if(ee)for(let oe=0;oe<6;oe++)vt(E.__webglFramebuffer[oe],F,oe);else{const oe=F.texture.mipmaps;oe&&oe.length>0?vt(E.__webglFramebuffer[0],F,0):vt(E.__webglFramebuffer,F,0)}else if(ee){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=s.createRenderbuffer(),Gt(E.__webglDepthbuffer[oe],F,!1);else{const ge=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=E.__webglDepthbuffer[oe];s.bindRenderbuffer(s.RENDERBUFFER,Pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Pe)}}else{const oe=F.texture.mipmaps;if(oe&&oe.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Gt(E.__webglDepthbuffer,F,!1);else{const ge=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Pe)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(F,E,ee){const oe=r.get(F);E!==void 0&&it(oe.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&Dt(F)}function St(F){const E=F.texture,ee=r.get(F),oe=r.get(E);F.addEventListener("dispose",b);const ge=F.textures,Pe=F.isWebGLCubeRenderTarget===!0,Ie=ge.length>1;if(Ie||(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=E.version,c.memory.textures++),Pe){ee.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer[ye]=[];for(let Me=0;Me<E.mipmaps.length;Me++)ee.__webglFramebuffer[ye][Me]=s.createFramebuffer()}else ee.__webglFramebuffer[ye]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ye=0;ye<E.mipmaps.length;ye++)ee.__webglFramebuffer[ye]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let ye=0,Me=ge.length;ye<Me;ye++){const Oe=r.get(ge[ye]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=s.createTexture(),c.memory.textures++)}if(F.samples>0&&Ot(F)===!1){ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ye=0;ye<ge.length;ye++){const Me=ge[ye];ee.__webglColorRenderbuffer[ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[ye]);const Oe=l.convert(Me.format,Me.colorSpace),Je=l.convert(Me.type),Be=T(Me.internalFormat,Oe,Je,Me.normalized,Me.colorSpace,F.isXRRenderTarget===!0),se=It(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,se,Be,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,ee.__webglColorRenderbuffer[ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),Gt(ee.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),ot(s.TEXTURE_CUBE_MAP,E);for(let ye=0;ye<6;ye++)if(E.mipmaps&&E.mipmaps.length>0)for(let Me=0;Me<E.mipmaps.length;Me++)it(ee.__webglFramebuffer[ye][Me],F,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Me);else it(ee.__webglFramebuffer[ye],F,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);S(E)&&P(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ye=0,Me=ge.length;ye<Me;ye++){const Oe=ge[ye],Je=r.get(Oe);let Be=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Be=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Be,Je.__webglTexture),ot(Be,Oe),it(ee.__webglFramebuffer,F,Oe,s.COLOR_ATTACHMENT0+ye,Be,0),S(Oe)&&P(Be)}t.unbindTexture()}else{let ye=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ye=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,oe.__webglTexture),ot(ye,E),E.mipmaps&&E.mipmaps.length>0)for(let Me=0;Me<E.mipmaps.length;Me++)it(ee.__webglFramebuffer[Me],F,E,s.COLOR_ATTACHMENT0,ye,Me);else it(ee.__webglFramebuffer,F,E,s.COLOR_ATTACHMENT0,ye,0);S(E)&&P(ye),t.unbindTexture()}F.depthBuffer&&Dt(F)}function tn(F){const E=F.textures;for(let ee=0,oe=E.length;ee<oe;ee++){const ge=E[ee];if(S(ge)){const Pe=D(F),Ie=r.get(ge).__webglTexture;t.bindTexture(Pe,Ie),P(Pe),t.unbindTexture()}}}const Kt=[],Jt=[];function qt(F){if(F.samples>0){if(Ot(F)===!1){const E=F.textures,ee=F.width,oe=F.height;let ge=s.COLOR_BUFFER_BIT;const Pe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=r.get(F),ye=E.length>1;if(ye)for(let Oe=0;Oe<E.length;Oe++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const Me=F.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Oe=0;Oe<E.length;Oe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ge|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ge|=s.STENCIL_BUFFER_BIT)),ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Oe]);const Je=r.get(E[Oe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Je,0)}s.blitFramebuffer(0,0,ee,oe,0,0,ee,oe,ge,s.NEAREST),h===!0&&(Kt.length=0,Jt.length=0,Kt.push(s.COLOR_ATTACHMENT0+Oe),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Kt.push(Pe),Jt.push(Pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Jt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ye)for(let Oe=0;Oe<E.length;Oe++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Oe]);const Je=r.get(E[Oe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,Je,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&h){const E=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function It(F){return Math.min(a.maxSamples,F.samples)}function Ot(F){const E=r.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Z(F){const E=c.render.frame;v.get(F)!==E&&(v.set(F,E),F.update())}function nn(F,E){const ee=F.colorSpace,oe=F.format,ge=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ee!==Bc&&ee!==_s&&(Ht.getTransfer(ee)===sn?(oe!==ir||ge!==Ri)&&Mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",ee)),E}function Pt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(p.width=F.naturalWidth||F.width,p.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(p.width=F.displayWidth,p.height=F.displayHeight):(p.width=F.width,p.height=F.height),p}this.allocateTextureUnit=ve,this.resetTextureUnits=he,this.getTextureUnits=xe,this.setTextureUnits=te,this.setTexture2D=Q,this.setTexture2DArray=me,this.setTexture3D=fe,this.setTextureCube=V,this.rebindTextures=Rt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=tn,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Ot,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function dE(s,e){function t(r,a=_s){let l;const c=Ht.getTransfer(a);if(r===Ri)return s.UNSIGNED_BYTE;if(r===yh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Sh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Yg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===$g)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Xg)return s.BYTE;if(r===jg)return s.SHORT;if(r===Xo)return s.UNSIGNED_SHORT;if(r===_h)return s.INT;if(r===Sr)return s.UNSIGNED_INT;if(r===xr)return s.FLOAT;if(r===Wr)return s.HALF_FLOAT;if(r===qg)return s.ALPHA;if(r===Zg)return s.RGB;if(r===ir)return s.RGBA;if(r===Xr)return s.DEPTH_COMPONENT;if(r===Ks)return s.DEPTH_STENCIL;if(r===Kg)return s.RED;if(r===Mh)return s.RED_INTEGER;if(r===Qs)return s.RG;if(r===wh)return s.RG_INTEGER;if(r===Eh)return s.RGBA_INTEGER;if(r===Lc||r===Dc||r===Ic||r===Uc)if(c===sn)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Lc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Dc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ic)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Uc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Lc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Dc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ic)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Uc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Nf||r===Lf||r===Df||r===If)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Nf)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Lf)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Df)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===If)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Uf||r===Ff||r===Of||r===kf||r===zf||r===Oc||r===Bf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Uf||r===Ff)return c===sn?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Of)return c===sn?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===kf)return l.COMPRESSED_R11_EAC;if(r===zf)return l.COMPRESSED_SIGNED_R11_EAC;if(r===Oc)return l.COMPRESSED_RG11_EAC;if(r===Bf)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Vf||r===Hf||r===Gf||r===Wf||r===Xf||r===jf||r===Yf||r===$f||r===qf||r===Zf||r===Kf||r===Jf||r===Qf||r===eh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Vf)return c===sn?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Hf)return c===sn?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Gf)return c===sn?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Wf)return c===sn?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Xf)return c===sn?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===jf)return c===sn?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Yf)return c===sn?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===$f)return c===sn?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===qf)return c===sn?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Zf)return c===sn?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Kf)return c===sn?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Jf)return c===sn?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Qf)return c===sn?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===eh)return c===sn?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===th||r===nh||r===ih)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===th)return c===sn?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===nh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ih)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===rh||r===sh||r===kc||r===ah)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===rh)return l.COMPRESSED_RED_RGTC1_EXT;if(r===sh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===kc)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ah)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===jo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const fE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hE=`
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

}`;class pE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new rx(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Mr({vertexShader:fE,fragmentShader:hE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new ys(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mE extends Ts{constructor(e,t){super();const r=this;let a=null,l=1,c=null,d="local-floor",h=1,p=null,v=null,_=null,g=null,y=null,M=null;const R=typeof XRWebGLBinding<"u",x=new pE,S={},P=t.getContextAttributes();let D=null,T=null;const U=[],L=[],k=new Xe;let b=null;const N=new Ci;N.viewport=new _n;const B=new Ci;B.viewport=new _n;const H=[N,B],q=new w1;let he=null,xe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let Te=U[ue];return Te===void 0&&(Te=new zd,U[ue]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(ue){let Te=U[ue];return Te===void 0&&(Te=new zd,U[ue]=Te),Te.getGripSpace()},this.getHand=function(ue){let Te=U[ue];return Te===void 0&&(Te=new zd,U[ue]=Te),Te.getHandSpace()};function te(ue){const Te=L.indexOf(ue.inputSource);if(Te===-1)return;const _e=U[Te];_e!==void 0&&(_e.update(ue.inputSource,ue.frame,p||c),_e.dispatchEvent({type:ue.type,data:ue.inputSource}))}function ve(){a.removeEventListener("select",te),a.removeEventListener("selectstart",te),a.removeEventListener("selectend",te),a.removeEventListener("squeeze",te),a.removeEventListener("squeezestart",te),a.removeEventListener("squeezeend",te),a.removeEventListener("end",ve),a.removeEventListener("inputsourceschange",re);for(let ue=0;ue<U.length;ue++){const Te=L[ue];Te!==null&&(L[ue]=null,U[ue].disconnect(Te))}he=null,xe=null,x.reset();for(const ue in S)delete S[ue];e.setRenderTarget(D),y=null,g=null,_=null,a=null,T=null,ot.stop(),r.isPresenting=!1,e.setPixelRatio(b),e.setSize(k.width,k.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){l=ue,r.isPresenting===!0&&Mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){d=ue,r.isPresenting===!0&&Mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||c},this.setReferenceSpace=function(ue){p=ue},this.getBaseLayer=function(){return g!==null?g:y},this.getBinding=function(){return _===null&&R&&(_=new XRWebGLBinding(a,t)),_},this.getFrame=function(){return M},this.getSession=function(){return a},this.setSession=async function(ue){if(a=ue,a!==null){if(D=e.getRenderTarget(),a.addEventListener("select",te),a.addEventListener("selectstart",te),a.addEventListener("selectend",te),a.addEventListener("squeeze",te),a.addEventListener("squeezestart",te),a.addEventListener("squeezeend",te),a.addEventListener("end",ve),a.addEventListener("inputsourceschange",re),P.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(k),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,$e=null,ct=null;P.depth&&(ct=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=P.stencil?Ks:Xr,$e=P.stencil?jo:Sr);const it={colorFormat:t.RGBA8,depthFormat:ct,scaleFactor:l};_=this.getBinding(),g=_.createProjectionLayer(it),a.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),T=new yr(g.textureWidth,g.textureHeight,{format:ir,type:Ri,depthTexture:new Xa(g.textureWidth,g.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const _e={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(a,t,_e),a.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),T=new yr(y.framebufferWidth,y.framebufferHeight,{format:ir,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(h),p=null,c=await a.requestReferenceSpace(d),ot.setContext(a),ot.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function re(ue){for(let Te=0;Te<ue.removed.length;Te++){const _e=ue.removed[Te],$e=L.indexOf(_e);$e>=0&&(L[$e]=null,U[$e].disconnect(_e))}for(let Te=0;Te<ue.added.length;Te++){const _e=ue.added[Te];let $e=L.indexOf(_e);if($e===-1){for(let it=0;it<U.length;it++)if(it>=L.length){L.push(_e),$e=it;break}else if(L[it]===null){L[it]=_e,$e=it;break}if($e===-1)break}const ct=U[$e];ct&&ct.connect(_e)}}const Q=new G,me=new G;function fe(ue,Te,_e){Q.setFromMatrixPosition(Te.matrixWorld),me.setFromMatrixPosition(_e.matrixWorld);const $e=Q.distanceTo(me),ct=Te.projectionMatrix.elements,it=_e.projectionMatrix.elements,Gt=ct[14]/(ct[10]-1),vt=ct[14]/(ct[10]+1),Dt=(ct[9]+1)/ct[5],Rt=(ct[9]-1)/ct[5],St=(ct[8]-1)/ct[0],tn=(it[8]+1)/it[0],Kt=Gt*St,Jt=Gt*tn,qt=$e/(-St+tn),It=qt*-St;if(Te.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(It),ue.translateZ(qt),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),ct[10]===-1)ue.projectionMatrix.copy(Te.projectionMatrix),ue.projectionMatrixInverse.copy(Te.projectionMatrixInverse);else{const Ot=Gt+qt,Z=vt+qt,nn=Kt-It,Pt=Jt+($e-It),F=Dt*vt/Z*Ot,E=Rt*vt/Z*Ot;ue.projectionMatrix.makePerspective(nn,Pt,F,E,Ot,Z),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function V(ue,Te){Te===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(Te.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(a===null)return;let Te=ue.near,_e=ue.far;x.texture!==null&&(x.depthNear>0&&(Te=x.depthNear),x.depthFar>0&&(_e=x.depthFar)),q.near=B.near=N.near=Te,q.far=B.far=N.far=_e,(he!==q.near||xe!==q.far)&&(a.updateRenderState({depthNear:q.near,depthFar:q.far}),he=q.near,xe=q.far),q.layers.mask=ue.layers.mask|6,N.layers.mask=q.layers.mask&-5,B.layers.mask=q.layers.mask&-3;const $e=ue.parent,ct=q.cameras;V(q,$e);for(let it=0;it<ct.length;it++)V(ct[it],$e);ct.length===2?fe(q,N,B):q.projectionMatrix.copy(N.projectionMatrix),ne(ue,q,$e)};function ne(ue,Te,_e){_e===null?ue.matrix.copy(Te.matrixWorld):(ue.matrix.copy(_e.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(Te.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(Te.projectionMatrix),ue.projectionMatrixInverse.copy(Te.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=$o*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(g===null&&y===null))return h},this.setFoveation=function(ue){h=ue,g!==null&&(g.fixedFoveation=ue),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=ue)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(q)},this.getCameraTexture=function(ue){return S[ue]};let je=null;function at(ue,Te){if(v=Te.getViewerPose(p||c),M=Te,v!==null){const _e=v.views;y!==null&&(e.setRenderTargetFramebuffer(T,y.framebuffer),e.setRenderTarget(T));let $e=!1;_e.length!==q.cameras.length&&(q.cameras.length=0,$e=!0);for(let vt=0;vt<_e.length;vt++){const Dt=_e[vt];let Rt=null;if(y!==null)Rt=y.getViewport(Dt);else{const tn=_.getViewSubImage(g,Dt);Rt=tn.viewport,vt===0&&(e.setRenderTargetTextures(T,tn.colorTexture,tn.depthStencilTexture),e.setRenderTarget(T))}let St=H[vt];St===void 0&&(St=new Ci,St.layers.enable(vt),St.viewport=new _n,H[vt]=St),St.matrix.fromArray(Dt.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(Dt.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),vt===0&&(q.matrix.copy(St.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),$e===!0&&q.cameras.push(St)}const ct=a.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&R){_=r.getBinding();const vt=_.getDepthInformation(_e[0]);vt&&vt.isValid&&vt.texture&&x.init(vt,a.renderState)}if(ct&&ct.includes("camera-access")&&R){e.state.unbindTexture(),_=r.getBinding();for(let vt=0;vt<_e.length;vt++){const Dt=_e[vt].camera;if(Dt){let Rt=S[Dt];Rt||(Rt=new rx,S[Dt]=Rt);const St=_.getCameraImage(Dt);Rt.sourceTexture=St}}}}for(let _e=0;_e<U.length;_e++){const $e=L[_e],ct=U[_e];$e!==null&&ct!==void 0&&ct.update($e,Te,p||c)}je&&je(ue,Te),Te.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Te}),M=null}const ot=new xx;ot.setAnimationLoop(at),this.setAnimationLoop=function(ue){je=ue},this.dispose=function(){}}}const gE=new un,Ex=new Ct;Ex.set(-1,0,0,0,1,0,0,0,1);function xE(s,e){function t(x,S){x.matrixAutoUpdate===!0&&x.updateMatrix(),S.value.copy(x.matrix)}function r(x,S){S.color.getRGB(x.fogColor.value,px(s)),S.isFog?(x.fogNear.value=S.near,x.fogFar.value=S.far):S.isFogExp2&&(x.fogDensity.value=S.density)}function a(x,S,P,D,T){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?l(x,S):S.isMeshLambertMaterial?(l(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(l(x,S),_(x,S)):S.isMeshPhongMaterial?(l(x,S),v(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(l(x,S),g(x,S),S.isMeshPhysicalMaterial&&y(x,S,T)):S.isMeshMatcapMaterial?(l(x,S),M(x,S)):S.isMeshDepthMaterial?l(x,S):S.isMeshDistanceMaterial?(l(x,S),R(x,S)):S.isMeshNormalMaterial?l(x,S):S.isLineBasicMaterial?(c(x,S),S.isLineDashedMaterial&&d(x,S)):S.isPointsMaterial?h(x,S,P,D):S.isSpriteMaterial?p(x,S):S.isShadowMaterial?(x.color.value.copy(S.color),x.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function l(x,S){x.opacity.value=S.opacity,S.color&&x.diffuse.value.copy(S.color),S.emissive&&x.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.bumpMap&&(x.bumpMap.value=S.bumpMap,t(S.bumpMap,x.bumpMapTransform),x.bumpScale.value=S.bumpScale,S.side===xi&&(x.bumpScale.value*=-1)),S.normalMap&&(x.normalMap.value=S.normalMap,t(S.normalMap,x.normalMapTransform),x.normalScale.value.copy(S.normalScale),S.side===xi&&x.normalScale.value.negate()),S.displacementMap&&(x.displacementMap.value=S.displacementMap,t(S.displacementMap,x.displacementMapTransform),x.displacementScale.value=S.displacementScale,x.displacementBias.value=S.displacementBias),S.emissiveMap&&(x.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,x.emissiveMapTransform)),S.specularMap&&(x.specularMap.value=S.specularMap,t(S.specularMap,x.specularMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest);const P=e.get(S),D=P.envMap,T=P.envMapRotation;D&&(x.envMap.value=D,x.envMapRotation.value.setFromMatrix4(gE.makeRotationFromEuler(T)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Ex),x.reflectivity.value=S.reflectivity,x.ior.value=S.ior,x.refractionRatio.value=S.refractionRatio),S.lightMap&&(x.lightMap.value=S.lightMap,x.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,x.lightMapTransform)),S.aoMap&&(x.aoMap.value=S.aoMap,x.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,x.aoMapTransform))}function c(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform))}function d(x,S){x.dashSize.value=S.dashSize,x.totalSize.value=S.dashSize+S.gapSize,x.scale.value=S.scale}function h(x,S,P,D){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.size.value=S.size*P,x.scale.value=D*.5,S.map&&(x.map.value=S.map,t(S.map,x.uvTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function p(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.rotation.value=S.rotation,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function v(x,S){x.specular.value.copy(S.specular),x.shininess.value=Math.max(S.shininess,1e-4)}function _(x,S){S.gradientMap&&(x.gradientMap.value=S.gradientMap)}function g(x,S){x.metalness.value=S.metalness,S.metalnessMap&&(x.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,x.metalnessMapTransform)),x.roughness.value=S.roughness,S.roughnessMap&&(x.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,x.roughnessMapTransform)),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)}function y(x,S,P){x.ior.value=S.ior,S.sheen>0&&(x.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),x.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(x.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,x.sheenColorMapTransform)),S.sheenRoughnessMap&&(x.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,x.sheenRoughnessMapTransform))),S.clearcoat>0&&(x.clearcoat.value=S.clearcoat,x.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(x.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,x.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(x.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===xi&&x.clearcoatNormalScale.value.negate())),S.dispersion>0&&(x.dispersion.value=S.dispersion),S.iridescence>0&&(x.iridescence.value=S.iridescence,x.iridescenceIOR.value=S.iridescenceIOR,x.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(x.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,x.iridescenceMapTransform)),S.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),S.transmission>0&&(x.transmission.value=S.transmission,x.transmissionSamplerMap.value=P.texture,x.transmissionSamplerSize.value.set(P.width,P.height),S.transmissionMap&&(x.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,x.transmissionMapTransform)),x.thickness.value=S.thickness,S.thicknessMap&&(x.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=S.attenuationDistance,x.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(x.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(x.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=S.specularIntensity,x.specularColor.value.copy(S.specularColor),S.specularColorMap&&(x.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,x.specularColorMapTransform)),S.specularIntensityMap&&(x.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,S){S.matcap&&(x.matcap.value=S.matcap)}function R(x,S){const P=e.get(S).light;x.referencePosition.value.setFromMatrixPosition(P.matrixWorld),x.nearDistance.value=P.shadow.camera.near,x.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function vE(s,e,t,r){let a={},l={},c=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(T,U){const L=U.program;r.uniformBlockBinding(T,L)}function p(T,U){let L=a[T.id];L===void 0&&(x(T),L=v(T),a[T.id]=L,T.addEventListener("dispose",P));const k=U.program;r.updateUBOMapping(T,k);const b=e.render.frame;l[T.id]!==b&&(g(T),l[T.id]=b)}function v(T){const U=_();T.__bindingPointIndex=U;const L=s.createBuffer(),k=T.__size,b=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,L),s.bufferData(s.UNIFORM_BUFFER,k,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,U,L),L}function _(){for(let T=0;T<d;T++)if(c.indexOf(T)===-1)return c.push(T),T;return jt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(T){const U=a[T.id],L=T.uniforms,k=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,U);for(let b=0,N=L.length;b<N;b++){const B=L[b];if(Array.isArray(B))for(let H=0,q=B.length;H<q;H++)y(B[H],b,H,k);else y(B,b,0,k)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(T,U,L,k){if(R(T,U,L,k)===!0){const b=T.__offset,N=T.value;if(Array.isArray(N)){let B=0;for(let H=0;H<N.length;H++){const q=N[H],he=S(q);M(q,T.__data,B),typeof q!="number"&&typeof q!="boolean"&&!q.isMatrix3&&!ArrayBuffer.isView(q)&&(B+=he.storage/Float32Array.BYTES_PER_ELEMENT)}}else M(N,T.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,T.__data)}}function M(T,U,L){typeof T=="number"||typeof T=="boolean"?U[0]=T:T.isMatrix3?(U[0]=T.elements[0],U[1]=T.elements[1],U[2]=T.elements[2],U[3]=0,U[4]=T.elements[3],U[5]=T.elements[4],U[6]=T.elements[5],U[7]=0,U[8]=T.elements[6],U[9]=T.elements[7],U[10]=T.elements[8],U[11]=0):ArrayBuffer.isView(T)?U.set(new T.constructor(T.buffer,T.byteOffset,U.length)):T.toArray(U,L)}function R(T,U,L,k){const b=T.value,N=U+"_"+L;if(k[N]===void 0)return typeof b=="number"||typeof b=="boolean"?k[N]=b:ArrayBuffer.isView(b)?k[N]=b.slice():k[N]=b.clone(),!0;{const B=k[N];if(typeof b=="number"||typeof b=="boolean"){if(B!==b)return k[N]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(B.equals(b)===!1)return B.copy(b),!0}}return!1}function x(T){const U=T.uniforms;let L=0;const k=16;for(let N=0,B=U.length;N<B;N++){const H=Array.isArray(U[N])?U[N]:[U[N]];for(let q=0,he=H.length;q<he;q++){const xe=H[q],te=Array.isArray(xe.value)?xe.value:[xe.value];for(let ve=0,re=te.length;ve<re;ve++){const Q=te[ve],me=S(Q),fe=L%k,V=fe%me.boundary,ne=fe+V;L+=V,ne!==0&&k-ne<me.storage&&(L+=k-ne),xe.__data=new Float32Array(me.storage/Float32Array.BYTES_PER_ELEMENT),xe.__offset=L,L+=me.storage}}}const b=L%k;return b>0&&(L+=k-b),T.__size=L,T.__cache={},this}function S(T){const U={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(U.boundary=4,U.storage=4):T.isVector2?(U.boundary=8,U.storage=8):T.isVector3||T.isColor?(U.boundary=16,U.storage=12):T.isVector4?(U.boundary=16,U.storage=16):T.isMatrix3?(U.boundary=48,U.storage=48):T.isMatrix4?(U.boundary=64,U.storage=64):T.isTexture?Mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(U.boundary=16,U.storage=T.byteLength):Mt("WebGLRenderer: Unsupported uniform value type.",T),U}function P(T){const U=T.target;U.removeEventListener("dispose",P);const L=c.indexOf(U.__bindingPointIndex);c.splice(L,1),s.deleteBuffer(a[U.id]),delete a[U.id],delete l[U.id]}function D(){for(const T in a)s.deleteBuffer(a[T]);c=[],a={},l={}}return{bind:h,update:p,dispose:D}}const _E=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let mr=null;function yE(){return mr===null&&(mr=new Ty(_E,16,16,Qs,Wr),mr.name="DFG_LUT",mr.minFilter=ti,mr.magFilter=ti,mr.wrapS=Br,mr.wrapT=Br,mr.generateMipmaps=!1,mr.needsUpdate=!0),mr}class SE{constructor(e={}){const{canvas:t=H_(),context:r=null,depth:a=!0,stencil:l=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:y=Ri}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=c;const R=y,x=new Set([Eh,wh,Mh]),S=new Set([Ri,Sr,Xo,jo,yh,Sh]),P=new Uint32Array(4),D=new Int32Array(4),T=new G;let U=null,L=null;const k=[],b=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let H=!1,q=null,he=null,xe=null,te=null;this._outputColorSpace=Bi;let ve=0,re=0,Q=null,me=-1,fe=null;const V=new _n,ne=new _n;let je=null;const at=new bt(0);let ot=0,ue=t.width,Te=t.height,_e=1,$e=null,ct=null;const it=new _n(0,0,ue,Te),Gt=new _n(0,0,ue,Te);let vt=!1;const Dt=new Nh;let Rt=!1,St=!1;const tn=new un,Kt=new G,Jt=new _n,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function Ot(){return Q===null?_e:1}let Z=r;function nn(A,O){return t.getContext(A,O)}try{const A={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xh}`),t.addEventListener("webglcontextlost",Tt,!1),t.addEventListener("webglcontextrestored",Ut,!1),t.addEventListener("webglcontextcreationerror",an,!1),Z===null){const O="webgl2";if(Z=nn(O,A),Z===null)throw nn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(A){throw jt("WebGLRenderer: "+A.message),A}let Pt,F,E,ee,oe,ge,Pe,Ie,ye,Me,Oe,Je,Be,se,Ve,Ye,gt,$,ke,Se,ze,He,we;function Ge(){Pt=new y2(Z),Pt.init(),ze=new dE(Z,Pt),F=new f2(Z,Pt,e,ze),E=new cE(Z,Pt),F.reversedDepthBuffer&&g&&E.buffers.depth.setReversed(!0),he=Z.createFramebuffer(),xe=Z.createFramebuffer(),te=Z.createFramebuffer(),ee=new w2(Z),oe=new qw,ge=new uE(Z,Pt,E,oe,F,ze,ee),Pe=new _2(B),Ie=new A1(Z),He=new u2(Z,Ie),ye=new S2(Z,Ie,ee,He),Me=new b2(Z,ye,Ie,He,ee),$=new E2(Z,F,ge),Ve=new h2(oe),Oe=new $w(B,Pe,Pt,F,He,Ve),Je=new xE(B,oe),Be=new Kw,se=new iE(Pt),gt=new c2(B,Pe,E,Me,M,h),Ye=new lE(B,Me,F),we=new vE(Z,ee,F,E),ke=new d2(Z,Pt,ee),Se=new M2(Z,Pt,ee),ee.programs=Oe.programs,B.capabilities=F,B.extensions=Pt,B.properties=oe,B.renderLists=Be,B.shadowMap=Ye,B.state=E,B.info=ee}Ge(),R!==Ri&&(N=new A2(R,t.width,t.height,d,a,l));const rt=new mE(B,Z);this.xr=rt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const A=Pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(A){A!==void 0&&(_e=A,this.setSize(ue,Te,!1))},this.getSize=function(A){return A.set(ue,Te)},this.setSize=function(A,O,W=!0){if(rt.isPresenting){Mt("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=A,Te=O,t.width=Math.floor(A*_e),t.height=Math.floor(O*_e),W===!0&&(t.style.width=A+"px",t.style.height=O+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(ue*_e,Te*_e).floor()},this.setDrawingBufferSize=function(A,O,W){ue=A,Te=O,_e=W,t.width=Math.floor(A*W),t.height=Math.floor(O*W),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(R===Ri){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(it)},this.setViewport=function(A,O,W,j){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,O,W,j),E.viewport(V.copy(it).multiplyScalar(_e).round())},this.getScissor=function(A){return A.copy(Gt)},this.setScissor=function(A,O,W,j){A.isVector4?Gt.set(A.x,A.y,A.z,A.w):Gt.set(A,O,W,j),E.scissor(ne.copy(Gt).multiplyScalar(_e).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(A){E.setScissorTest(vt=A)},this.setOpaqueSort=function(A){$e=A},this.setTransparentSort=function(A){ct=A},this.getClearColor=function(A){return A.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,W=!0){let j=0;if(A){let K=!1;if(Q!==null){const Ee=Q.texture.format;K=x.has(Ee)}if(K){const Ee=Q.texture.type,De=S.has(Ee),be=gt.getClearColor(),qe=gt.getClearAlpha(),lt=be.r,xt=be.g,Ze=be.b;De?(P[0]=lt,P[1]=xt,P[2]=Ze,P[3]=qe,Z.clearBufferuiv(Z.COLOR,0,P)):(D[0]=lt,D[1]=xt,D[2]=Ze,D[3]=qe,Z.clearBufferiv(Z.COLOR,0,D))}else j|=Z.COLOR_BUFFER_BIT}O&&(j|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(j|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&Z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),q=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",Ut,!1),t.removeEventListener("webglcontextcreationerror",an,!1),gt.dispose(),Be.dispose(),se.dispose(),oe.dispose(),Pe.dispose(),Me.dispose(),He.dispose(),we.dispose(),Oe.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",rr),rt.removeEventListener("sessionend",Hi),Sn.stop()};function Tt(A){A.preventDefault(),y0("WebGLRenderer: Context Lost."),H=!0}function Ut(){y0("WebGLRenderer: Context Restored."),H=!1;const A=ee.autoReset,O=Ye.enabled,W=Ye.autoUpdate,j=Ye.needsUpdate,K=Ye.type;Ge(),ee.autoReset=A,Ye.enabled=O,Ye.autoUpdate=W,Ye.needsUpdate=j,Ye.type=K}function an(A){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function On(A){const O=A.target;O.removeEventListener("dispose",On),Pn(O)}function Pn(A){Vi(A),oe.remove(A)}function Vi(A){const O=oe.get(A).programs;O!==void 0&&(O.forEach(function(W){Oe.releaseProgram(W)}),A.isShaderMaterial&&Oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,W,j,K,Ee){O===null&&(O=qt);const De=K.isMesh&&K.matrixWorld.determinantAffine()<0,be=de(A,O,W,j,K);E.setMaterial(j,De);let qe=W.index,lt=1;if(j.wireframe===!0){if(qe=ye.getWireframeAttribute(W),qe===void 0)return;lt=2}const xt=W.drawRange,Ze=W.attributes.position;let et=xt.start*lt,wt=(xt.start+xt.count)*lt;Ee!==null&&(et=Math.max(et,Ee.start*lt),wt=Math.min(wt,(Ee.start+Ee.count)*lt)),qe!==null?(et=Math.max(et,0),wt=Math.min(wt,qe.count)):Ze!=null&&(et=Math.max(et,0),wt=Math.min(wt,Ze.count));const Vt=wt-et;if(Vt<0||Vt===1/0)return;He.setup(K,j,be,W,qe);let on,Wt=ke;if(qe!==null&&(on=Ie.get(qe),Wt=Se,Wt.setIndex(on)),K.isMesh)j.wireframe===!0?(E.setLineWidth(j.wireframeLinewidth*Ot()),Wt.setMode(Z.LINES)):Wt.setMode(Z.TRIANGLES);else if(K.isLine){let Mn=j.linewidth;Mn===void 0&&(Mn=1),E.setLineWidth(Mn*Ot()),K.isLineSegments?Wt.setMode(Z.LINES):K.isLineLoop?Wt.setMode(Z.LINE_LOOP):Wt.setMode(Z.LINE_STRIP)}else K.isPoints?Wt.setMode(Z.POINTS):K.isSprite&&Wt.setMode(Z.TRIANGLES);if(K.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Wt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Mn=K._multiDrawStarts,nt=K._multiDrawCounts,mn=K._multiDrawCount,Nt=qe?Ie.get(qe).bytesPerElement:1,kn=oe.get(j).currentProgram.getUniforms();for(let ri=0;ri<mn;ri++)kn.setValue(Z,"_gl_DrawID",ri),Wt.render(Mn[ri]/Nt,nt[ri])}else if(K.isInstancedMesh)Wt.renderInstances(et,Vt,K.count);else if(W.isInstancedBufferGeometry){const Mn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,nt=Math.min(W.instanceCount,Mn);Wt.renderInstances(et,Vt,nt)}else Wt.render(et,Vt)};function Pi(A,O,W){A.transparent===!0&&A.side===tr&&A.forceSinglePass===!1?(A.side=xi,A.needsUpdate=!0,We(A,O,W),A.side=Gr,A.needsUpdate=!0,We(A,O,W),A.side=tr):We(A,O,W)}this.compile=function(A,O,W=null){W===null&&(W=A),L=se.get(W),L.init(O),b.push(L),W.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(L.pushLight(K),K.castShadow&&L.pushShadow(K))}),A!==W&&A.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(L.pushLight(K),K.castShadow&&L.pushShadow(K))}),L.setupLights();const j=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ee=K.material;if(Ee)if(Array.isArray(Ee))for(let De=0;De<Ee.length;De++){const be=Ee[De];Pi(be,W,K),j.add(be)}else Pi(Ee,W,K),j.add(Ee)}),L=b.pop(),j},this.compileAsync=function(A,O,W=null){const j=this.compile(A,O,W);return new Promise(K=>{function Ee(){if(j.forEach(function(De){oe.get(De).currentProgram.isReady()&&j.delete(De)}),j.size===0){K(A);return}setTimeout(Ee,10)}Pt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let ii=null;function Yr(A){ii&&ii(A)}function rr(){Sn.stop()}function Hi(){Sn.start()}const Sn=new xx;Sn.setAnimationLoop(Yr),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(A){ii=A,rt.setAnimationLoop(A),A===null?Sn.stop():Sn.start()},rt.addEventListener("sessionstart",rr),rt.addEventListener("sessionend",Hi),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;q!==null&&q.renderStart(A,O);const W=rt.enabled===!0&&rt.isPresenting===!0,j=N!==null&&(Q===null||W)&&N.begin(B,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(B,A,O,Q),L=se.get(A,b.length),L.init(O),L.state.textureUnits=ge.getTextureUnits(),b.push(L),tn.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Dt.setFromProjectionMatrix(tn,vr,O.reversedDepth),St=this.localClippingEnabled,Rt=Ve.init(this.clippingPlanes,St),U=Be.get(A,k.length),U.init(),k.push(U),rt.enabled===!0&&rt.isPresenting===!0){const De=B.xr.getDepthSensingMesh();De!==null&&Gi(De,O,-1/0,B.sortObjects)}Gi(A,O,0,B.sortObjects),U.finish(),B.sortObjects===!0&&U.sort($e,ct,O.reversedDepth),It=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,It&&gt.addToRenderList(U,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Rt===!0&&Ve.beginShadows();const K=L.state.shadowsArray;if(Ye.render(K,A,O),Rt===!0&&Ve.endShadows(),(j&&N.hasRenderPass())===!1){const De=U.opaque,be=U.transmissive;if(L.setupLights(),O.isArrayCamera){const qe=O.cameras;if(be.length>0)for(let lt=0,xt=qe.length;lt<xt;lt++){const Ze=qe[lt];I(De,be,A,Ze)}It&&gt.render(A);for(let lt=0,xt=qe.length;lt<xt;lt++){const Ze=qe[lt];sr(U,A,Ze,Ze.viewport)}}else be.length>0&&I(De,be,A,O),It&&gt.render(A),sr(U,A,O)}Q!==null&&re===0&&(ge.updateMultisampleRenderTarget(Q),ge.updateRenderTargetMipmap(Q)),j&&N.end(B),A.isScene===!0&&A.onAfterRender(B,A,O),He.resetDefaultState(),me=-1,fe=null,b.pop(),b.length>0?(L=b[b.length-1],ge.setTextureUnits(L.state.textureUnits),Rt===!0&&Ve.setGlobalState(B.clippingPlanes,L.state.camera)):L=null,k.pop(),k.length>0?U=k[k.length-1]:U=null,q!==null&&q.renderEnd()};function Gi(A,O,W,j){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLightProbeGrid)L.pushLightProbeGrid(A);else if(A.isLight)L.pushLight(A),A.castShadow&&L.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Dt.intersectsSprite(A)){j&&Jt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(tn);const De=Me.update(A),be=A.material;be.visible&&U.push(A,De,be,W,Jt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Dt.intersectsObject(A))){const De=Me.update(A),be=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Jt.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Jt.copy(De.boundingSphere.center)),Jt.applyMatrix4(A.matrixWorld).applyMatrix4(tn)),Array.isArray(be)){const qe=De.groups;for(let lt=0,xt=qe.length;lt<xt;lt++){const Ze=qe[lt],et=be[Ze.materialIndex];et&&et.visible&&U.push(A,De,et,W,Jt.z,Ze)}}else be.visible&&U.push(A,De,be,W,Jt.z,null)}}const Ee=A.children;for(let De=0,be=Ee.length;De<be;De++)Gi(Ee[De],O,W,j)}function sr(A,O,W,j){const{opaque:K,transmissive:Ee,transparent:De}=A;L.setupLightsView(W),Rt===!0&&Ve.setGlobalState(B.clippingPlanes,W),j&&E.viewport(V.copy(j)),K.length>0&&X(K,O,W),Ee.length>0&&X(Ee,O,W),De.length>0&&X(De,O,W),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function I(A,O,W,j){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[j.id]===void 0){const et=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[j.id]=new yr(1,1,{generateMipmaps:!0,type:et?Wr:Ri,minFilter:Zs,samples:Math.max(4,F.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}const Ee=L.state.transmissionRenderTarget[j.id],De=j.viewport||V;Ee.setSize(De.z*B.transmissionResolutionScale,De.w*B.transmissionResolutionScale);const be=B.getRenderTarget(),qe=B.getActiveCubeFace(),lt=B.getActiveMipmapLevel();B.setRenderTarget(Ee),B.getClearColor(at),ot=B.getClearAlpha(),ot<1&&B.setClearColor(16777215,.5),B.clear(),It&&gt.render(W);const xt=B.toneMapping;B.toneMapping=_r;const Ze=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),L.setupLightsView(j),Rt===!0&&Ve.setGlobalState(B.clippingPlanes,j),X(A,W,j),ge.updateMultisampleRenderTarget(Ee),ge.updateRenderTargetMipmap(Ee),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let wt=0,Vt=O.length;wt<Vt;wt++){const on=O[wt],{object:Wt,geometry:Mn,material:nt,group:mn}=on;if(nt.side===tr&&Wt.layers.test(j.layers)){const Nt=nt.side;nt.side=xi,nt.needsUpdate=!0,le(Wt,W,j,Mn,nt,mn),nt.side=Nt,nt.needsUpdate=!0,et=!0}}et===!0&&(ge.updateMultisampleRenderTarget(Ee),ge.updateRenderTargetMipmap(Ee))}B.setRenderTarget(be,qe,lt),B.setClearColor(at,ot),Ze!==void 0&&(j.viewport=Ze),B.toneMapping=xt}function X(A,O,W){const j=O.isScene===!0?O.overrideMaterial:null;for(let K=0,Ee=A.length;K<Ee;K++){const De=A[K],{object:be,geometry:qe,group:lt}=De;let xt=De.material;xt.allowOverride===!0&&j!==null&&(xt=j),be.layers.test(W.layers)&&le(be,O,W,qe,xt,lt)}}function le(A,O,W,j,K,Ee){A.onBeforeRender(B,O,W,j,K,Ee),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(B,O,W,j,A,Ee),K.transparent===!0&&K.side===tr&&K.forceSinglePass===!1?(K.side=xi,K.needsUpdate=!0,B.renderBufferDirect(W,O,j,K,A,Ee),K.side=Gr,K.needsUpdate=!0,B.renderBufferDirect(W,O,j,K,A,Ee),K.side=tr):B.renderBufferDirect(W,O,j,K,A,Ee),A.onAfterRender(B,O,W,j,K,Ee)}function We(A,O,W){O.isScene!==!0&&(O=qt);const j=oe.get(A),K=L.state.lights,Ee=L.state.shadowsArray,De=K.state.version,be=Oe.getParameters(A,K.state,Ee,O,W,L.state.lightProbeGridArray),qe=Oe.getProgramCacheKey(be);let lt=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,j.fog=O.fog;const xt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=Pe.get(A.envMap||j.environment,xt),j.envMapRotation=j.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,lt===void 0&&(A.addEventListener("dispose",On),lt=new Map,j.programs=lt);let Ze=lt.get(qe);if(Ze!==void 0){if(j.currentProgram===Ze&&j.lightsStateVersion===De)return ut(A,be),Ze}else be.uniforms=Oe.getUniforms(A),q!==null&&A.isNodeMaterial&&q.build(A,W,be),A.onBeforeCompile(be,B),Ze=Oe.acquireProgram(be,qe),lt.set(qe,Ze),j.uniforms=be.uniforms;const et=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(et.clippingPlanes=Ve.uniform),ut(A,be),j.needsLights=Le(A),j.lightsStateVersion=De,j.needsLights&&(et.ambientLightColor.value=K.state.ambient,et.lightProbe.value=K.state.probe,et.directionalLights.value=K.state.directional,et.directionalLightShadows.value=K.state.directionalShadow,et.spotLights.value=K.state.spot,et.spotLightShadows.value=K.state.spotShadow,et.rectAreaLights.value=K.state.rectArea,et.ltc_1.value=K.state.rectAreaLTC1,et.ltc_2.value=K.state.rectAreaLTC2,et.pointLights.value=K.state.point,et.pointLightShadows.value=K.state.pointShadow,et.hemisphereLights.value=K.state.hemi,et.directionalShadowMatrix.value=K.state.directionalShadowMatrix,et.spotLightMatrix.value=K.state.spotLightMatrix,et.spotLightMap.value=K.state.spotLightMap,et.pointShadowMatrix.value=K.state.pointShadowMatrix),j.lightProbeGrid=L.state.lightProbeGridArray.length>0,j.currentProgram=Ze,j.uniformsList=null,Ze}function pt(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=Fc.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function ut(A,O){const W=oe.get(A);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function ie(A,O){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;T.setFromMatrixPosition(O.matrixWorld);for(let W=0,j=A.length;W<j;W++){const K=A[W];if(K.texture!==null&&K.boundingBox.containsPoint(T))return K}return null}function de(A,O,W,j,K){O.isScene!==!0&&(O=qt),ge.resetTextureUnits();const Ee=O.fog,De=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?O.environment:null,be=Q===null?B.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ht.workingColorSpace,qe=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,lt=Pe.get(j.envMap||De,qe),xt=j.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ze=!!W.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),et=!!W.morphAttributes.position,wt=!!W.morphAttributes.normal,Vt=!!W.morphAttributes.color;let on=_r;j.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(on=B.toneMapping);const Wt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Mn=Wt!==void 0?Wt.length:0,nt=oe.get(j),mn=L.state.lights;if(Rt===!0&&(St===!0||A!==fe)){const At=A===fe&&j.id===me;Ve.setState(j,A,At)}let Nt=!1;j.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==mn.state.version||nt.outputColorSpace!==be||K.isBatchedMesh&&nt.batching===!1||!K.isBatchedMesh&&nt.batching===!0||K.isBatchedMesh&&nt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&nt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&nt.instancing===!1||!K.isInstancedMesh&&nt.instancing===!0||K.isSkinnedMesh&&nt.skinning===!1||!K.isSkinnedMesh&&nt.skinning===!0||K.isInstancedMesh&&nt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&nt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&nt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&nt.instancingMorph===!1&&K.morphTexture!==null||nt.envMap!==lt||j.fog===!0&&nt.fog!==Ee||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==Ve.numPlanes||nt.numIntersection!==Ve.numIntersection)||nt.vertexAlphas!==xt||nt.vertexTangents!==Ze||nt.morphTargets!==et||nt.morphNormals!==wt||nt.morphColors!==Vt||nt.toneMapping!==on||nt.morphTargetsCount!==Mn||!!nt.lightProbeGrid!=L.state.lightProbeGridArray.length>0)&&(Nt=!0):(Nt=!0,nt.__version=j.version);let kn=nt.currentProgram;Nt===!0&&(kn=We(j,O,K),q&&j.isNodeMaterial&&q.onUpdateProgram(j,kn,nt));let ri=!1,Ft=!1,Ni=!1;const Xt=kn.getUniforms(),rn=nt.uniforms;if(E.useProgram(kn.program)&&(ri=!0,Ft=!0,Ni=!0),j.id!==me&&(me=j.id,Ft=!0),nt.needsLights){const At=ie(L.state.lightProbeGridArray,K);nt.lightProbeGrid!==At&&(nt.lightProbeGrid=At,Ft=!0)}if(ri||fe!==A){E.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Xt.setValue(Z,"projectionMatrix",A.projectionMatrix),Xt.setValue(Z,"viewMatrix",A.matrixWorldInverse);const $n=Xt.map.cameraPosition;$n!==void 0&&$n.setValue(Z,Kt.setFromMatrixPosition(A.matrixWorld)),F.logarithmicDepthBuffer&&Xt.setValue(Z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Xt.setValue(Z,"isOrthographic",A.isOrthographicCamera===!0),fe!==A&&(fe=A,Ft=!0,Ni=!0)}if(nt.needsLights&&(mn.state.directionalShadowMap.length>0&&Xt.setValue(Z,"directionalShadowMap",mn.state.directionalShadowMap,ge),mn.state.spotShadowMap.length>0&&Xt.setValue(Z,"spotShadowMap",mn.state.spotShadowMap,ge),mn.state.pointShadowMap.length>0&&Xt.setValue(Z,"pointShadowMap",mn.state.pointShadowMap,ge)),K.isSkinnedMesh){Xt.setOptional(Z,K,"bindMatrix"),Xt.setOptional(Z,K,"bindMatrixInverse");const At=K.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),Xt.setValue(Z,"boneTexture",At.boneTexture,ge))}K.isBatchedMesh&&(Xt.setOptional(Z,K,"batchingTexture"),Xt.setValue(Z,"batchingTexture",K._matricesTexture,ge),Xt.setOptional(Z,K,"batchingIdTexture"),Xt.setValue(Z,"batchingIdTexture",K._indirectTexture,ge),Xt.setOptional(Z,K,"batchingColorTexture"),K._colorsTexture!==null&&Xt.setValue(Z,"batchingColorTexture",K._colorsTexture,ge));const vi=W.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&$.update(K,W,kn),(Ft||nt.receiveShadow!==K.receiveShadow)&&(nt.receiveShadow=K.receiveShadow,Xt.setValue(Z,"receiveShadow",K.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&O.environment!==null&&(rn.envMapIntensity.value=O.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=yE()),Ft){if(Xt.setValue(Z,"toneMappingExposure",B.toneMappingExposure),nt.needsLights&&Re(rn,Ni),Ee&&j.fog===!0&&Je.refreshFogUniforms(rn,Ee),Je.refreshMaterialUniforms(rn,j,_e,Te,L.state.transmissionRenderTarget[A.id]),nt.needsLights&&nt.lightProbeGrid){const At=nt.lightProbeGrid;rn.probesSH.value=At.texture,rn.probesMin.value.copy(At.boundingBox.min),rn.probesMax.value.copy(At.boundingBox.max),rn.probesResolution.value.copy(At.resolution)}Fc.upload(Z,pt(nt),rn,ge)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Fc.upload(Z,pt(nt),rn,ge),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Xt.setValue(Z,"center",K.center),Xt.setValue(Z,"modelViewMatrix",K.modelViewMatrix),Xt.setValue(Z,"normalMatrix",K.normalMatrix),Xt.setValue(Z,"modelMatrix",K.matrixWorld),j.uniformsGroups!==void 0){const At=j.uniformsGroups;for(let $n=0,_i=At.length;$n<_i;$n++){const Wi=At[$n];we.update(Wi,kn),we.bind(Wi,kn)}}return kn}function Re(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Le(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ve},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,O,W){const j=oe.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),oe.get(A.texture).__webglTexture=O,oe.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:W,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){const W=oe.get(A);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,W=0){Q=A,ve=O,re=W;let j=null,K=!1,Ee=!1;if(A){const be=oe.get(A);if(be.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(Z.FRAMEBUFFER,be.__webglFramebuffer),V.copy(A.viewport),ne.copy(A.scissor),je=A.scissorTest,E.viewport(V),E.scissor(ne),E.setScissorTest(je),me=-1;return}else if(be.__webglFramebuffer===void 0)ge.setupRenderTarget(A);else if(be.__hasExternalTextures)ge.rebindTextures(A,oe.get(A.texture).__webglTexture,oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const xt=A.depthTexture;if(be.__boundDepthTexture!==xt){if(xt!==null&&oe.has(xt)&&(A.width!==xt.image.width||A.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(A)}}const qe=A.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ee=!0);const lt=oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(lt[O])?j=lt[O][W]:j=lt[O],K=!0):A.samples>0&&ge.useMultisampledRTT(A)===!1?j=oe.get(A).__webglMultisampledFramebuffer:Array.isArray(lt)?j=lt[W]:j=lt,V.copy(A.viewport),ne.copy(A.scissor),je=A.scissorTest}else V.copy(it).multiplyScalar(_e).floor(),ne.copy(Gt).multiplyScalar(_e).floor(),je=vt;if(W!==0&&(j=he),E.bindFramebuffer(Z.FRAMEBUFFER,j)&&E.drawBuffers(A,j),E.viewport(V),E.scissor(ne),E.setScissorTest(je),K){const be=oe.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+O,be.__webglTexture,W)}else if(Ee){const be=O;for(let qe=0;qe<A.textures.length;qe++){const lt=oe.get(A.textures[qe]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+qe,lt.__webglTexture,W,be)}}else if(A!==null&&W!==0){const be=oe.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,be.__webglTexture,W)}me=-1},this.readRenderTargetPixels=function(A,O,W,j,K,Ee,De,be=0){if(!(A&&A.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(qe=qe[De]),qe){E.bindFramebuffer(Z.FRAMEBUFFER,qe);try{const lt=A.textures[be],xt=lt.format,Ze=lt.type;if(A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+be),!F.textureFormatReadable(xt)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(Ze)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-j&&W>=0&&W<=A.height-K&&Z.readPixels(O,W,j,K,ze.convert(xt),ze.convert(Ze),Ee)}finally{const lt=Q!==null?oe.get(Q).__webglFramebuffer:null;E.bindFramebuffer(Z.FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(A,O,W,j,K,Ee,De,be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(qe=qe[De]),qe)if(O>=0&&O<=A.width-j&&W>=0&&W<=A.height-K){E.bindFramebuffer(Z.FRAMEBUFFER,qe);const lt=A.textures[be],xt=lt.format,Ze=lt.type;if(A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+be),!F.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,et),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ee.byteLength,Z.STREAM_READ),Z.readPixels(O,W,j,K,ze.convert(xt),ze.convert(Ze),0);const wt=Q!==null?oe.get(Q).__webglFramebuffer:null;E.bindFramebuffer(Z.FRAMEBUFFER,wt);const Vt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await G_(Z,Vt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,et),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ee),Z.deleteBuffer(et),Z.deleteSync(Vt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,W=0){const j=Math.pow(2,-W),K=Math.floor(A.image.width*j),Ee=Math.floor(A.image.height*j),De=O!==null?O.x:0,be=O!==null?O.y:0;ge.setTexture2D(A,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,W,0,0,De,be,K,Ee),E.unbindTexture()},this.copyTextureToTexture=function(A,O,W=null,j=null,K=0,Ee=0){let De,be,qe,lt,xt,Ze,et,wt,Vt;const on=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if(W!==null)De=W.max.x-W.min.x,be=W.max.y-W.min.y,qe=W.isBox3?W.max.z-W.min.z:1,lt=W.min.x,xt=W.min.y,Ze=W.isBox3?W.min.z:0;else{const rn=Math.pow(2,-K);De=Math.floor(on.width*rn),be=Math.floor(on.height*rn),A.isDataArrayTexture?qe=on.depth:A.isData3DTexture?qe=Math.floor(on.depth*rn):qe=1,lt=0,xt=0,Ze=0}j!==null?(et=j.x,wt=j.y,Vt=j.z):(et=0,wt=0,Vt=0);const Wt=ze.convert(O.format),Mn=ze.convert(O.type);let nt;O.isData3DTexture?(ge.setTexture3D(O,0),nt=Z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ge.setTexture2DArray(O,0),nt=Z.TEXTURE_2D_ARRAY):(ge.setTexture2D(O,0),nt=Z.TEXTURE_2D),E.activeTexture(Z.TEXTURE0),E.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,O.flipY),E.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),E.pixelStorei(Z.UNPACK_ALIGNMENT,O.unpackAlignment);const mn=E.getParameter(Z.UNPACK_ROW_LENGTH),Nt=E.getParameter(Z.UNPACK_IMAGE_HEIGHT),kn=E.getParameter(Z.UNPACK_SKIP_PIXELS),ri=E.getParameter(Z.UNPACK_SKIP_ROWS),Ft=E.getParameter(Z.UNPACK_SKIP_IMAGES);E.pixelStorei(Z.UNPACK_ROW_LENGTH,on.width),E.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,on.height),E.pixelStorei(Z.UNPACK_SKIP_PIXELS,lt),E.pixelStorei(Z.UNPACK_SKIP_ROWS,xt),E.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ze);const Ni=A.isDataArrayTexture||A.isData3DTexture,Xt=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){const rn=oe.get(A),vi=oe.get(O),At=oe.get(rn.__renderTarget),$n=oe.get(vi.__renderTarget);E.bindFramebuffer(Z.READ_FRAMEBUFFER,At.__webglFramebuffer),E.bindFramebuffer(Z.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let _i=0;_i<qe;_i++)Ni&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,oe.get(A).__webglTexture,K,Ze+_i),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,oe.get(O).__webglTexture,Ee,Vt+_i)),Z.blitFramebuffer(lt,xt,De,be,et,wt,De,be,Z.DEPTH_BUFFER_BIT,Z.NEAREST);E.bindFramebuffer(Z.READ_FRAMEBUFFER,null),E.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||oe.has(A)){const rn=oe.get(A),vi=oe.get(O);E.bindFramebuffer(Z.READ_FRAMEBUFFER,xe),E.bindFramebuffer(Z.DRAW_FRAMEBUFFER,te);for(let At=0;At<qe;At++)Ni?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,rn.__webglTexture,K,Ze+At):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,rn.__webglTexture,K),Xt?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,vi.__webglTexture,Ee,Vt+At):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,vi.__webglTexture,Ee),K!==0?Z.blitFramebuffer(lt,xt,De,be,et,wt,De,be,Z.COLOR_BUFFER_BIT,Z.NEAREST):Xt?Z.copyTexSubImage3D(nt,Ee,et,wt,Vt+At,lt,xt,De,be):Z.copyTexSubImage2D(nt,Ee,et,wt,lt,xt,De,be);E.bindFramebuffer(Z.READ_FRAMEBUFFER,null),E.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Xt?A.isDataTexture||A.isData3DTexture?Z.texSubImage3D(nt,Ee,et,wt,Vt,De,be,qe,Wt,Mn,on.data):O.isCompressedArrayTexture?Z.compressedTexSubImage3D(nt,Ee,et,wt,Vt,De,be,qe,Wt,on.data):Z.texSubImage3D(nt,Ee,et,wt,Vt,De,be,qe,Wt,Mn,on):A.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ee,et,wt,De,be,Wt,Mn,on.data):A.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ee,et,wt,on.width,on.height,Wt,on.data):Z.texSubImage2D(Z.TEXTURE_2D,Ee,et,wt,De,be,Wt,Mn,on);E.pixelStorei(Z.UNPACK_ROW_LENGTH,mn),E.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Nt),E.pixelStorei(Z.UNPACK_SKIP_PIXELS,kn),E.pixelStorei(Z.UNPACK_SKIP_ROWS,ri),E.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ft),Ee===0&&O.generateMipmaps&&Z.generateMipmap(nt),E.unbindTexture()},this.initRenderTarget=function(A){oe.get(A).__webglFramebuffer===void 0&&ge.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ge.setTextureCube(A,0):A.isData3DTexture?ge.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ge.setTexture2DArray(A,0):ge.setTexture2D(A,0),E.unbindTexture()},this.resetState=function(){ve=0,re=0,Q=null,E.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}}const Ng={type:"change"},kh={type:"start"},bx={type:"end"},Cc=new el,Lg=new zr,ME=Math.cos(70*Fo.DEG2RAD),Dn=new G,gi=2*Math.PI,ln={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pf=1e-6;class wE extends b1{constructor(e,t=null){super(e,t),this.state=ln.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Es.ROTATE,MIDDLE:Es.DOLLY,RIGHT:Es.PAN},this.touches={ONE:qs.ROTATE,TWO:qs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new bs,this._lastTargetPosition=new G,this._quat=new bs().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new sg,this._sphericalDelta=new sg,this._scale=1,this._panOffset=new G,this._rotateStart=new Xe,this._rotateEnd=new Xe,this._rotateDelta=new Xe,this._panStart=new Xe,this._panEnd=new Xe,this._panDelta=new Xe,this._dollyStart=new Xe,this._dollyEnd=new Xe,this._dollyDelta=new Xe,this._dollyDirection=new G,this._mouse=new Xe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=bE.bind(this),this._onPointerDown=EE.bind(this),this._onPointerUp=TE.bind(this),this._onContextMenu=DE.bind(this),this._onMouseWheel=RE.bind(this),this._onKeyDown=PE.bind(this),this._onTouchStart=NE.bind(this),this._onTouchMove=LE.bind(this),this._onMouseDown=AE.bind(this),this._onMouseMove=CE.bind(this),this._interceptControlDown=IE.bind(this),this._interceptControlUp=UE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ng),this.update(),this.state=ln.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Dn.copy(t).sub(this.target),Dn.applyQuaternion(this._quat),this._spherical.setFromVector3(Dn),this.autoRotate&&this.state===ln.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(r)&&isFinite(a)&&(r<-Math.PI?r+=gi:r>Math.PI&&(r-=gi),a<-Math.PI?a+=gi:a>Math.PI&&(a-=gi),r<=a?this._spherical.theta=Math.max(r,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+a)/2?Math.max(r,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=c!=this._spherical.radius}if(Dn.setFromSpherical(this._spherical),Dn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){const d=Dn.length();c=this._clampDistance(d*this._scale);const h=d-c;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const d=new G(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const p=new G(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),c=Dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Cc.origin.copy(this.object.position),Cc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Cc.direction))<ME?this.object.lookAt(this.target):(Lg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Cc.intersectPlane(Lg,this.target))))}else if(this.object.isOrthographicCamera){const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>pf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pf||this._lastTargetPosition.distanceToSquared(this.target)>pf?(this.dispatchEvent(Ng),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?gi/60*this.autoRotateSpeed*e:gi/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Dn.setFromMatrixColumn(t,0),Dn.multiplyScalar(-e),this._panOffset.add(Dn)}_panUp(e,t){this.screenSpacePanning===!0?Dn.setFromMatrixColumn(t,1):(Dn.setFromMatrixColumn(t,0),Dn.crossVectors(this.object.up,Dn)),Dn.multiplyScalar(e),this._panOffset.add(Dn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;Dn.copy(a).sub(this.target);let l=Dn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),a=e-r.left,l=t-r.top,c=r.width,d=r.height;this._mouse.x=a/c*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(gi*this._rotateDelta.x/t.clientHeight),this._rotateUp(gi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(gi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-gi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(gi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-gi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(r,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(r,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),a=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(a,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(gi*this._rotateDelta.x/t.clientHeight),this._rotateUp(gi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(r,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const c=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(c,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Xe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function EE(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function bE(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function TE(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bx),this.state=ln.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function AE(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Es.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ln.DOLLY;break;case Es.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ln.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ln.ROTATE}break;case Es.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ln.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ln.PAN}break;default:this.state=ln.NONE}this.state!==ln.NONE&&this.dispatchEvent(kh)}function CE(s){switch(this.state){case ln.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ln.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ln.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function RE(s){this.enabled===!1||this.enableZoom===!1||this.state!==ln.NONE||(s.preventDefault(),this.dispatchEvent(kh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(bx))}function PE(s){this.enabled!==!1&&this._handleKeyDown(s)}function NE(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case qs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ln.TOUCH_ROTATE;break;case qs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ln.TOUCH_PAN;break;default:this.state=ln.NONE}break;case 2:switch(this.touches.TWO){case qs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ln.TOUCH_DOLLY_PAN;break;case qs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ln.TOUCH_DOLLY_ROTATE;break;default:this.state=ln.NONE}break;default:this.state=ln.NONE}this.state!==ln.NONE&&this.dispatchEvent(kh)}function LE(s){switch(this._trackPointer(s),this.state){case ln.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ln.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ln.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ln.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ln.NONE}}function DE(s){this.enabled!==!1&&s.preventDefault()}function IE(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function UE(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mf({label:s,value:e,onChange:t}){return w.jsxs("div",{className:"mb-5",children:[w.jsxs("div",{className:"flex justify-between items-center mb-2",children:[w.jsx("span",{className:"text-[#e8d5a0]",style:{fontFamily:"'VT323', monospace",fontSize:"1.4rem"},children:s}),w.jsxs("span",{className:"text-[#f0a030]",style:{fontFamily:"'VT323', monospace",fontSize:"1.4rem"},children:[e,"%"]})]}),w.jsxs("div",{className:"relative w-full h-3 flex items-center",children:[w.jsx("div",{className:"absolute w-full h-[3px] rounded bg-[#5a3a10]"}),w.jsx("div",{className:"absolute h-[3px] rounded bg-[#c97c00]",style:{width:`${e}%`}}),w.jsx("input",{type:"range",min:0,max:100,value:e,onChange:r=>t(Number(r.target.value)),className:"absolute w-full h-3 opacity-0 cursor-pointer",style:{zIndex:2}}),w.jsx("div",{className:"absolute w-4 h-4 rounded-full bg-[#f0a030] border-2 border-[#1e1000] shadow-lg pointer-events-none",style:{left:`calc(${e}% - 8px)`}})]})]})}function Dg({label:s,value:e,onChange:t}){return w.jsxs("div",{className:"flex justify-between items-center px-4 py-3 rounded mb-5 cursor-pointer",style:{background:"#2a1800",border:"1px solid #5a3a10"},onClick:()=>t(!e),children:[w.jsx("span",{style:{fontFamily:"'VT323', monospace",fontSize:"1.4rem",color:"#e8d5a0"},children:s}),w.jsx("div",{className:"relative w-12 h-6 rounded-full transition-colors duration-200",style:{background:e?"#c97c00":"#3a2800"},children:w.jsx("div",{className:"absolute top-[3px] w-[18px] h-[18px] rounded-full bg-[#f0a030] shadow transition-all duration-200",style:{left:e?"calc(100% - 21px)":"3px"}})})]})}function FE(){const s=Array.from({length:70},(e,t)=>{const r=((t*29.4+Math.sin(t*.73)*22+t%7*3)%100+100)%100,a=((t*17.3+Math.cos(t*1.17)*15+t%5*4)%100+100)%100;return{x:`${r}%`,y:`${a}%`,r:t%5===0?1.5:.8,opacity:.4+t%7*.08,delay:t%13*.3}});return w.jsxs("div",{className:"absolute inset-0 overflow-hidden",children:[w.jsx("div",{className:"absolute inset-0",style:{background:"linear-gradient(180deg, #06111e 0%, #0a1f35 45%, #0d2a20 80%, #0e2218 100%)"}}),w.jsx("svg",{className:"absolute inset-0 w-full h-full",preserveAspectRatio:"xMidYMid slice",children:s.map((e,t)=>w.jsx("circle",{cx:e.x,cy:e.y,r:e.r,fill:"#d4e8f0",opacity:e.opacity,style:{animation:`twinkle ${2+e.delay}s ease-in-out infinite alternate`,animationDelay:`${e.delay}s`}},t))}),w.jsxs("svg",{className:"absolute bottom-0 w-full",viewBox:"0 0 1200 700",preserveAspectRatio:"xMidYMax slice",style:{height:"90%"},children:[w.jsx("polygon",{points:"0,500 180,250 360,500",fill:"#081520",opacity:"0.9"}),w.jsx("polygon",{points:"200,500 450,180 700,500",fill:"#091822",opacity:"0.95"}),w.jsx("polygon",{points:"500,500 750,200 1000,500",fill:"#081520",opacity:"0.9"}),w.jsx("polygon",{points:"750,500 1000,230 1200,500",fill:"#091822",opacity:"0.95"}),w.jsx("polygon",{points:"900,500 1100,260 1200,400",fill:"#0a1a24"}),w.jsx("rect",{x:"0",y:"480",width:"1200",height:"220",fill:"#0d2018"}),w.jsx("ellipse",{cx:"590",cy:"560",rx:"230",ry:"70",fill:"#1a3a5c"}),w.jsx("ellipse",{cx:"590",cy:"560",rx:"220",ry:"62",fill:"#1e4468",opacity:"0.7"}),w.jsx("ellipse",{cx:"560",cy:"548",rx:"60",ry:"14",fill:"#4a90c4",opacity:"0.15"}),w.jsx("ellipse",{cx:"620",cy:"570",rx:"40",ry:"8",fill:"#4a90c4",opacity:"0.1"}),w.jsx("rect",{x:"572",y:"508",width:"36",height:"55",fill:"#4a2e10",opacity:"0.9"}),w.jsx("rect",{x:"564",y:"504",width:"52",height:"6",fill:"#5a3a14"}),w.jsx("rect",{x:"564",y:"518",width:"52",height:"4",fill:"#5a3a14"}),w.jsx("rect",{x:"564",y:"532",width:"52",height:"4",fill:"#5a3a14"}),w.jsx("ellipse",{cx:"500",cy:"550",rx:"18",ry:"6",fill:"#1a5a20",opacity:"0.7"}),w.jsx("ellipse",{cx:"540",cy:"572",rx:"14",ry:"5",fill:"#1a5a20",opacity:"0.7"}),w.jsx("ellipse",{cx:"650",cy:"558",rx:"16",ry:"5",fill:"#1a5a20",opacity:"0.7"}),w.jsx("ellipse",{cx:"680",cy:"540",rx:"12",ry:"4",fill:"#1a5a20",opacity:"0.6"}),[60,110,155,200,240].map((e,t)=>w.jsxs("g",{children:[w.jsx("polygon",{points:`${e},${480-t*10} ${e-35-t*5},540 ${e+35+t*5},540`,fill:"#071812"}),w.jsx("polygon",{points:`${e},${450-t*10} ${e-28-t*4},510 ${e+28+t*4},510`,fill:"#091e14"}),w.jsx("polygon",{points:`${e},${420-t*10} ${e-20-t*3},480 ${e+20+t*3},480`,fill:"#0b2418"})]},`tl-${t}`)),[960,1010,1055,1100,1140].map((e,t)=>w.jsxs("g",{children:[w.jsx("polygon",{points:`${e},${475-t*8} ${e-35-t*4},540 ${e+35+t*4},540`,fill:"#071812"}),w.jsx("polygon",{points:`${e},${445-t*8} ${e-28-t*3},510 ${e+28+t*3},510`,fill:"#091e14"}),w.jsx("polygon",{points:`${e},${415-t*8} ${e-20-t*2},478 ${e+20+t*2},478`,fill:"#0b2418"})]},`tr-${t}`)),[340,375].map((e,t)=>w.jsxs("g",{children:[w.jsx("polygon",{points:`${e},430 ${e-30},500 ${e+30},500`,fill:"#091c12"}),w.jsx("polygon",{points:`${e},400 ${e-24},470 ${e+24},470`,fill:"#0b2218"}),w.jsx("polygon",{points:`${e},372 ${e-18},440 ${e+18},440`,fill:"#0d2a1e"})]},`tm-${t}`)),[810,845].map((e,t)=>w.jsxs("g",{children:[w.jsx("polygon",{points:`${e},432 ${e-30},500 ${e+30},500`,fill:"#091c12"}),w.jsx("polygon",{points:`${e},402 ${e-24},470 ${e+24},470`,fill:"#0b2218"}),w.jsx("polygon",{points:`${e},374 ${e-18},440 ${e+18},440`,fill:"#0d2a1e"})]},`tmr-${t}`)),w.jsx("ellipse",{cx:"450",cy:"528",rx:"28",ry:"8",fill:"#e06010",opacity:"0.2",style:{animation:"pulse 1.8s ease-in-out infinite alternate"}}),w.jsx("ellipse",{cx:"450",cy:"528",rx:"16",ry:"5",fill:"#f08030",opacity:"0.3",style:{animation:"pulse 1.4s ease-in-out infinite alternate"}}),w.jsx("polygon",{points:"450,506 444,526 456,526",fill:"#e06010",opacity:"0.85",style:{animation:"flicker 0.4s ease-in-out infinite alternate"}}),w.jsx("polygon",{points:"450,510 446,524 454,524",fill:"#f8a020",opacity:"0.9",style:{animation:"flicker 0.6s ease-in-out infinite alternate"}}),w.jsx("polygon",{points:"448,512 445,524 451,524",fill:"#ffe060",opacity:"0.7",style:{animation:"flicker 0.3s ease-in-out infinite alternate"}}),w.jsx("rect",{x:"580",y:"465",width:"20",height:"26",fill:"#1e3a8a",rx:"2"}),w.jsx("rect",{x:"582",y:"455",width:"16",height:"14",fill:"#c8956a",rx:"2"}),w.jsx("polygon",{points:"575,456 590,438 605,456",fill:"#2d1a06"}),w.jsx("rect",{x:"573",y:"454",width:"34",height:"4",fill:"#2d1a06"}),w.jsx("line",{x1:"592",y1:"460",x2:"640",y2:"410",stroke:"#4a2e10",strokeWidth:"2"}),w.jsx("line",{x1:"640",y1:"410",x2:"638",y2:"460",stroke:"#9cc",strokeWidth:"0.8",opacity:"0.6"}),w.jsx("ellipse",{cx:"590",cy:"560",rx:"100",ry:"20",fill:"#2060a0",opacity:"0.12",style:{animation:"pulse 3s ease-in-out infinite alternate"}})]}),w.jsx("div",{className:"absolute inset-0 pointer-events-none",style:{background:"radial-gradient(ellipse at center, transparent 30%, rgba(4,10,18,0.7) 100%)"}}),w.jsx("div",{className:"absolute pointer-events-none",style:{bottom:"14%",left:"31%",width:"220px",height:"120px",background:"radial-gradient(ellipse, rgba(200,80,10,0.18) 0%, transparent 70%)",animation:"pulse 1.6s ease-in-out infinite alternate"}})]})}function OE({onClose:s}){const[e,t]=Ue.useState({master:70,sfx:50,ambience:40,firstPerson:!1,fullscreen:!1}),[r,a]=Ue.useState(!1),l=()=>{a(!0),setTimeout(()=>a(!1),1800)};return w.jsx("div",{className:"fixed inset-0 flex items-center justify-center",style:{zIndex:50,background:"rgba(4,10,18,0.6)",backdropFilter:"blur(2px)"},children:w.jsxs("div",{className:"relative w-full max-w-md mx-4 rounded-lg p-6",style:{background:"#1a0e00",border:"2px solid #c97c00",boxShadow:"0 0 40px rgba(201,124,0,0.25), inset 0 0 60px rgba(0,0,0,0.5)"},children:[w.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[w.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",children:[w.jsx("circle",{cx:"12",cy:"12",r:"3",stroke:"#c97c00",strokeWidth:"2"}),w.jsx("path",{d:"M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41",stroke:"#c97c00",strokeWidth:"2",strokeLinecap:"round"})]}),w.jsx("h2",{style:{fontFamily:"'Press Start 2P', monospace",fontSize:"0.95rem",color:"#f0a030",letterSpacing:"0.08em"},children:"OPTIONS"})]}),w.jsx("div",{className:"w-full h-px mb-6",style:{background:"linear-gradient(90deg, transparent, #c97c00, transparent)"}}),w.jsx(Dg,{label:"First Person",value:e.firstPerson,onChange:c=>t(d=>({...d,firstPerson:c}))}),w.jsx(Dg,{label:"Fullscreen",value:e.fullscreen,onChange:c=>t(d=>({...d,fullscreen:c}))}),w.jsxs("div",{className:"mt-4",children:[w.jsx(mf,{label:"Master",value:e.master,onChange:c=>t(d=>({...d,master:c}))}),w.jsx(mf,{label:"SFX",value:e.sfx,onChange:c=>t(d=>({...d,sfx:c}))}),w.jsx(mf,{label:"Ambience",value:e.ambience,onChange:c=>t(d=>({...d,ambience:c}))})]}),w.jsx("div",{className:"w-full h-px my-5",style:{background:"linear-gradient(90deg, transparent, #c97c00, transparent)"}}),w.jsxs("div",{className:"flex gap-3",children:[w.jsx("button",{onClick:l,className:"flex-1 py-3 rounded transition-all duration-150 active:scale-95",style:{fontFamily:"'Press Start 2P', monospace",fontSize:"0.6rem",letterSpacing:"0.08em",background:r?"#1a4a10":"#1e1000",border:`2px solid ${r?"#4aaa20":"#c97c00"}`,color:r?"#80ee40":"#f0a030",boxShadow:r?"0 0 12px rgba(74,170,32,0.3)":"0 0 8px rgba(201,124,0,0.2)"},children:r?"SAVED!":"SAVE"}),w.jsx("button",{onClick:s,className:"flex-1 py-3 rounded transition-all duration-150 active:scale-95",style:{fontFamily:"'Press Start 2P', monospace",fontSize:"0.6rem",letterSpacing:"0.08em",background:"#1e1000",border:"2px solid #5a3a10",color:"#a08060"},children:"CLOSE"})]})]})})}function gf({children:s,onClick:e,variant:t="primary",titleAction:r}){const a={primary:{bg:"#1e1000",border:"#c97c00",text:"#f0a030",glow:"rgba(201,124,0,0.35)",hoverBg:"#2a1800"},secondary:{bg:"#111a0e",border:"#3a6a28",text:"#70c050",glow:"rgba(58,106,40,0.3)",hoverBg:"#182414"},danger:{bg:"#1a0e0e",border:"#6a2828",text:"#c06050",glow:"rgba(106,40,40,0.25)",hoverBg:"#241010"}}[t],[l,c]=Ue.useState(!1),d=r?null:s;return w.jsxs("button",{onClick:e,onMouseEnter:()=>c(!0),onMouseLeave:()=>c(!1),"data-title-action":r,className:"w-full py-4 rounded transition-all duration-150 active:scale-95 relative overflow-hidden",style:{fontFamily:"'Press Start 2P', monospace",fontSize:"0.75rem",letterSpacing:"0.1em",background:l?a.hoverBg:a.bg,border:`2px solid ${a.border}`,color:a.text,boxShadow:l?`0 0 20px ${a.glow}, inset 0 0 30px rgba(255,255,255,0.03)`:`0 0 8px ${a.glow}`,transform:l?"translateY(-1px)":"none"},children:[l&&w.jsx("div",{className:"absolute inset-0 pointer-events-none",style:{background:"linear-gradient(180deg, rgba(255,255,255,0.04) 0%, transparent 50%)"}}),d]})}function kE(){return w.jsxs("div",{className:"text-center mb-12",children:[w.jsxs("div",{className:"flex justify-center items-center gap-3 mb-4",children:[w.jsxs("svg",{width:"32",height:"32",viewBox:"0 0 32 32",fill:"none",children:[w.jsx("rect",{x:"2",y:"8",width:"20",height:"16",rx:"2",fill:"#c97c00",opacity:"0.9"}),w.jsx("polygon",{points:"22,12 30,8 30,24 22,20",fill:"#f0a030",opacity:"0.85"}),w.jsx("circle",{cx:"12",cy:"16",r:"5",fill:"#0a1520"}),w.jsx("circle",{cx:"12",cy:"16",r:"3",fill:"#1e3a60"}),w.jsx("circle",{cx:"13.5",cy:"14.5",r:"1",fill:"#7ab8e8",opacity:"0.8"})]}),w.jsx("span",{style:{color:"#c97c00",fontFamily:"'VT323', monospace",fontSize:"1.2rem"},children:"×"}),w.jsxs("svg",{width:"32",height:"32",viewBox:"0 0 32 32",fill:"none",children:[w.jsx("path",{d:"M6 16 C6 10 12 6 20 10 C26 13 28 18 24 22 C20 26 8 24 6 16Z",fill:"#4a90c4",opacity:"0.8"}),w.jsx("path",{d:"M24 22 C26 20 28 18 28 16 L24 18Z",fill:"#70b8e0",opacity:"0.7"}),w.jsx("circle",{cx:"20",cy:"12",r:"1.5",fill:"#0a1520"}),w.jsx("path",{d:"M6 16 C4 15 2 14 4 12",stroke:"#4a90c4",strokeWidth:"1.5",strokeLinecap:"round"}),w.jsx("path",{d:"M5 19 C3 19 2 17 3 15",stroke:"#70b8e0",strokeWidth:"1.2",strokeLinecap:"round",opacity:"0.7"})]})]}),w.jsx("div",{className:"relative inline-block",style:{animation:"floatTitle 4s ease-in-out infinite"},children:w.jsx("h1",{style:{fontFamily:"'Press Start 2P', monospace",fontSize:"clamp(2rem, 6vw, 3.8rem)",color:"#f0a030",letterSpacing:"0.06em",textShadow:"0 0 30px rgba(240,160,48,0.6), 0 0 60px rgba(201,124,0,0.3), 4px 4px 0 #5a2800",lineHeight:1.2},children:"FILM 'N FIN"})}),w.jsx("p",{className:"mt-4",style:{fontFamily:"'VT323', monospace",fontSize:"1.3rem",color:"#a08060",letterSpacing:"0.2em"},children:"CAST · CAPTURE · EXPLORE"}),w.jsxs("div",{className:"flex items-center justify-center gap-3 mt-4",children:[w.jsx("div",{className:"h-px w-16",style:{background:"linear-gradient(90deg, transparent, #c97c00)"}}),w.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",children:w.jsx("polygon",{points:"6,0 12,6 6,12 0,6",fill:"#c97c00",opacity:"0.7"})}),w.jsx("div",{className:"h-px w-16",style:{background:"linear-gradient(90deg, #c97c00, transparent)"}})]})]})}function zE({onResetProgress:s}){const[e,t]=Ue.useState("title"),[r,a]=Ue.useState(!1);return Ue.useEffect(()=>{const l=setTimeout(()=>a(!0),100);return()=>clearTimeout(l)},[]),w.jsxs("div",{className:"size-full relative overflow-hidden select-none",style:{minHeight:"100vh"},children:[w.jsx("style",{children:`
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
      `}),w.jsx(FE,{}),w.jsxs("div",{className:"relative flex flex-col items-center justify-center size-full px-4",style:{opacity:r?1:0,transition:"opacity 1.2s ease"},children:[w.jsx(kE,{}),w.jsxs("div",{className:"flex flex-col gap-3 w-full max-w-xs",style:{animation:"fadeInUp 0.8s ease 0.4s both"},children:[w.jsx(gf,{variant:"primary",titleAction:"play",children:"▶   PLAY"}),w.jsx(gf,{variant:"secondary",titleAction:"options",onClick:()=>t("options"),children:"⚙   OPTIONS"}),w.jsx(gf,{variant:"danger",titleAction:"quit",onClick:s,children:"✕   QUIT"})]}),w.jsx("div",{className:"absolute bottom-5 left-1/2 -translate-x-1/2",style:{fontFamily:"'VT323', monospace",fontSize:"0.85rem",color:"#5a4a30",letterSpacing:"0.15em"},children:"v0.1.0  ·  EARLY ACCESS"}),w.jsx("div",{className:"absolute top-4 left-4 opacity-30",children:w.jsx("svg",{width:"40",height:"40",viewBox:"0 0 40 40",children:w.jsx("path",{d:"M0 40 L0 0 L40 0",stroke:"#c97c00",strokeWidth:"2",fill:"none"})})}),w.jsx("div",{className:"absolute top-4 right-4 opacity-30",children:w.jsx("svg",{width:"40",height:"40",viewBox:"0 0 40 40",children:w.jsx("path",{d:"M40 40 L40 0 L0 0",stroke:"#c97c00",strokeWidth:"2",fill:"none"})})}),w.jsx("div",{className:"absolute bottom-4 left-4 opacity-30",children:w.jsx("svg",{width:"40",height:"40",viewBox:"0 0 40 40",children:w.jsx("path",{d:"M0 0 L0 40 L40 40",stroke:"#c97c00",strokeWidth:"2",fill:"none"})})}),w.jsx("div",{className:"absolute bottom-4 right-4 opacity-30",children:w.jsx("svg",{width:"40",height:"40",viewBox:"0 0 40 40",children:w.jsx("path",{d:"M40 0 L40 40 L0 40",stroke:"#c97c00",strokeWidth:"2",fill:"none"})})})]}),e==="options"&&w.jsx(OE,{onClose:()=>t("title")})]})}function BE({onStart:s,onOptions:e,onResetProgress:t}){const r=Ue.useRef(null);return Ue.useEffect(()=>{const a=r.current;if(!a)return;const l=y=>Array.from(a.querySelectorAll("button")).find(M=>(M.textContent||"").replace(/\s+/g," ").trim().toUpperCase().includes(y)),c=a.querySelector('[data-title-action="play"]')??l("PLAY"),d=a.querySelector('[data-title-action="quit"]')??l("QUIT"),h=a.querySelector('[data-title-action="options"]')??l("OPTIONS"),p=Array.from(a.querySelectorAll("div")).find(y=>{const M=(y.textContent||"").replace(/\s+/g," ").trim();return y.children.length===0&&(M.includes("EARLY ACCESS")||M.includes("v0.1.0"))});if(p&&(p.style.display="none"),!c&&!h&&!d)return;const v=y=>{y.preventDefault(),y.stopPropagation(),s()};c==null||c.addEventListener("click",v,!0);let _=null;d&&(d.classList.add("sp-title-reset-button"),_=y=>{y.preventDefault(),y.stopPropagation(),t()},d.addEventListener("click",_,!0));const g=y=>{y.preventDefault(),y.stopPropagation(),e()};return h==null||h.addEventListener("click",g,!0),()=>{c==null||c.removeEventListener("click",v,!0),d&&_&&d.removeEventListener("click",_,!0),h==null||h.removeEventListener("click",g,!0)}},[s,e,t]),w.jsxs("div",{ref:r,className:"sp-title-screen-bridge",style:{position:"fixed",inset:0,zIndex:60},children:[w.jsx("style",{children:`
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
      `}),w.jsx(zE,{onResetProgress:t}),w.jsx("div",{className:"sp-title-version-tag",children:"v0.1.0 · EARLY ACCESS"})]})}const mh=[{id:"soggy_frog",name:"Soggy Frog",rarity:"common",flavor:"Found tangled in pondweed. Seems unbothered.",weight:.3},{id:"sunset_guppy",name:"Sunset Guppy",rarity:"common",flavor:"Scales shimmer like a tiny setting sun.",weight:.28},{id:"derpy_axolotl",name:"Derpy Axolotl",rarity:"rare",flavor:"Perpetually surprised. Perpetually adorable.",weight:.18},{id:"mossy_turtle",name:"Mossy Turtle",rarity:"rare",flavor:"An entire ecosystem on its back. Respectable.",weight:.14},{id:"cosmic_koi",name:"Cosmic Koi",rarity:"legendary",flavor:"Swims between the stars. Or maybe just the lily pads.",weight:.06},{id:"glitchy_duck",name:"Glitchy Duck",rarity:"legendary",flavor:"ERROR: CUTE DETECTED. RENDERING ANYWAY.",weight:.04}],xs={common:"#7ec88a",rare:"#5ab4e0",legendary:"#c880f0"},VE={common:"Common",rare:"★ Rare",legendary:"✦ LEGENDARY"};function HE(s=!1,e=!1){const t=mh.map(l=>({...l,weight:l.weight*(l.rarity==="legendary"?e?3:s?1.5:1:l.rarity==="rare"&&s?2:1)})),r=t.reduce((l,c)=>l+c.weight,0);let a=Math.random()*r;for(const l of t)if(a-=l.weight,a<=0)return l;return mh[0]}const GE={common:5,rare:20,legendary:75},WE=[{id:"lucky_lure",name:"Lucky Lure",icon:"🎣",cost:15,desc:"Increases rare fish odds."},{id:"comfy_chair",name:"Comfy Chair",icon:"🪑",cost:30,desc:"Bite window lasts 50% longer."},{id:"bigger_net",name:"Bigger Net",icon:"🥅",cost:50,desc:"Reel zone is slightly wider."},{id:"night_lamp",name:"Night Lamp",icon:"🏮",cost:40,desc:"Brighter campfire at night."},{id:"ancient_rod",name:"Ancient Rod",icon:"⚱️",cost:100,desc:"Legendary fish appear more often."},{id:"cozy_blanket",name:"Cozy Blanket",icon:"🧣",cost:20,desc:"Nothing. Just cozy."}];function XE(){let s=null,e=null,t=null,r=null,a=null,l={master:.72,music:.6,sfx:.78,ambience:.34},c=!0;const d=()=>(s||(s=new(window.AudioContext||window.webkitAudioContext),e=s.createGain(),t=s.createGain(),r=s.createGain(),a=s.createGain(),e.connect(s.destination),t.connect(e),r.connect(e),a.connect(e),h(l)),s),h=y=>{l={...l,...y},e&&t&&r&&a&&(e.gain.value=l.master,t.gain.value=l.sfx*l.master,r.gain.value=l.ambience*l.master,a.gain.value=l.music*l.master)},p=(y,M,R,x,S,P=0)=>{const D=d(),T=D.createOscillator(),U=D.createGain();T.type=M,T.frequency.setValueAtTime(y,D.currentTime+P),S&&T.frequency.exponentialRampToValueAtTime(S,D.currentTime+P+R),U.gain.setValueAtTime(x,D.currentTime+P),U.gain.exponentialRampToValueAtTime(.001,D.currentTime+P+R),T.connect(U),U.connect(t),T.start(D.currentTime+P),T.stop(D.currentTime+P+R)},v=(y,M,R,x,S="bandpass",P=0,D)=>{const T=d(),U=Math.floor(T.sampleRate*y),L=T.createBuffer(1,U,T.sampleRate),k=L.getChannelData(0);for(let H=0;H<U;H++)k[H]=Math.random()*2-1;const b=T.createBufferSource(),N=T.createBiquadFilter(),B=T.createGain();b.buffer=L,N.type=S,N.frequency.value=M,N.Q.value=R,B.gain.setValueAtTime(x,T.currentTime+P),B.gain.exponentialRampToValueAtTime(.001,T.currentTime+P+y),b.connect(N),N.connect(B),B.connect(D??t),b.start(T.currentTime+P)};let _=!1;return{startAmbient:()=>{if(_)return;_=!0;const y=d();[174.6,220,261.6].forEach(R=>{const x=y.createOscillator(),S=y.createGain(),P=y.createBiquadFilter();x.type="sine",x.frequency.value=R,P.type="lowpass",P.frequency.value=380,S.gain.value=.014,x.connect(P),P.connect(S),S.connect(a),x.start()});const M=()=>{v(.025,3e3+Math.random()*2e3,.3,.007,"highpass",0,r),setTimeout(M,100+Math.random()*450)};setTimeout(M,1200)},setVolumes:h,playCast:()=>{p(130,"sine",.38,.22,48),v(.2,700,.3,.06,"highpass")},playSplash:()=>{c&&(v(.14,2600,.4,.45),v(.22,800,.7,.14))},playBite:()=>{[0,.07,.14].forEach((y,M)=>p(880+M*220,"sine",.1,.18,void 0,y))},playShutter:()=>{v(.022,4e3,.2,.7,"highpass"),p(80,"sawtooth",.38,.12,28,.03)},playPageTurn:()=>{v(.24,3500,.5,.13,"highpass")},playReel:()=>{p(440,"square",.04,.06)},playSuccess:()=>{[440,550,660].forEach((y,M)=>p(y,"triangle",.24,.13,void 0,M*.1))},playLegendary:()=>{[523,659,784,1047].forEach((y,M)=>p(y,"sine",.32,.15,void 0,M*.12))},playMiss:()=>{p(200,"square",.16,.07,100)},playSticker:()=>{p(660,"sine",.08,.1)},setWaterSounds:y=>{c=y}}}function $t(s,e,t,r){s.beginPath(),e.forEach(([a,l],c)=>{c===0?s.moveTo(a,l):s.lineTo(a,l)}),s.closePath(),s.fillStyle=t,s.fill(),r&&(s.strokeStyle=r,s.lineWidth=2,s.stroke())}function wr(s,e,t,r){s.fillStyle="#ffffff",s.beginPath(),s.arc(e,t,r,0,Math.PI*2),s.fill(),s.fillStyle="#1f2430",s.beginPath(),s.arc(e+r*.28,t-r*.12,r*.45,0,Math.PI*2),s.fill()}const jE=(s,e,t,r)=>{const a=Math.sin(r*1.5)*3;s.save(),s.translate(e,t+a),$t(s,[[-34,-4],[-20,-24],[-2,-28],[24,-20],[34,-2],[28,16],[10,24],[-6,24],[-22,18],[-32,6]],"#4f9b5c","#24482f"),$t(s,[[-12,-8],[-2,-18],[10,-10],[10,6],[-2,10],[-12,2]],"#6bc97a","#24482f"),$t(s,[[-24,0],[-16,-8],[-8,-4],[-12,8],[-22,10]],"#4b7a4a"),$t(s,[[14,-4],[24,-12],[32,0],[28,10],[18,10]],"#4b7a4a"),wr(s,-12,-4,6),wr(s,12,-4,6),$t(s,[[-18,14],[-8,24],[0,20],[-8,10]],"#3f6b45"),$t(s,[[8,14],[18,24],[26,20],[18,10]],"#3f6b45"),s.fillStyle="#f4d36e",s.beginPath(),s.moveTo(0,2),s.lineTo(18,18),s.lineTo(6,20),s.closePath(),s.fill(),s.restore()},YE=(s,e,t,r)=>{const a=Math.sin(r*2.2)*4,l=Math.sin(r*3.4)*.16;s.save(),s.translate(e,t+a),s.rotate(l),$t(s,[[-38,-4],[-30,-20],[-4,-24],[24,-12],[34,0],[24,12],[-4,24],[-30,20],[-38,4]],"#ff8c4b","#8f3f1f"),$t(s,[[-24,-8],[-12,-18],[8,-12],[18,-2],[8,10],[-12,16],[-24,8]],"#ffd36b","#8f3f1f"),$t(s,[[-20,0],[-12,-8],[-4,0],[-12,8]],"#ff6f3e"),$t(s,[[10,-18],[22,-8],[30,-18]],"#ffb66b"),wr(s,18,-3,5),$t(s,[[18,10],[28,18],[22,4]],"#ff7d4a"),s.restore()},$E=(s,e,t,r)=>{const a=Math.sin(r*1.2)*4;s.save(),s.translate(e,t+a),$t(s,[[-34,-4],[-24,-20],[-8,-24],[12,-16],[28,-4],[24,10],[10,20],[-8,20],[-24,12]],"#ff7aa7","#b64b6a"),$t(s,[[-16,-6],[-6,-14],[8,-8],[10,4],[-2,10],[-14,6]],"#ffb4cb","#b64b6a"),$t(s,[[-28,4],[-40,12],[-36,-2],[-24,-6]],"#ff5b90"),$t(s,[[10,10],[20,18],[18,2]],"#ff87aa"),wr(s,-8,-2,5),wr(s,12,-2,5),$t(s,[[-2,12],[8,24],[10,12]],"#ff5b90"),$t(s,[[-4,-16],[-14,-28],[-20,-18]],"#ff5b90"),$t(s,[[-2,-16],[8,-28],[12,-18]],"#ff5b90"),s.restore()},qE=(s,e,t,r)=>{const a=Math.sin(r*.8)*2;s.save(),s.translate(e,t+a),$t(s,[[-36,-8],[-24,-26],[-2,-28],[22,-22],[34,-6],[30,12],[14,24],[-4,26],[-24,14]],"#4e7f49","#2f4a2f"),$t(s,[[-20,-10],[-12,-20],[-2,-14],[2,-2],[-10,0]],"#6aaa55"),$t(s,[[6,-12],[18,-18],[20,-2],[10,2]],"#6aaa55"),$t(s,[[-14,6],[-8,18],[2,12],[-4,2]],"#6aaa55"),$t(s,[[8,8],[18,16],[18,4]],"#6aaa55"),wr(s,14,-5,5),wr(s,26,-5,5),$t(s,[[18,-4],[30,-8],[30,2]],"#5a9052"),s.restore()},ZE=(s,e,t,r)=>{const a=Math.sin(r*1.8)*5,l=Math.sin(r*2.8)*.12;s.save(),s.translate(e,t+a),s.rotate(l),$t(s,[[-38,-6],[-28,-22],[-2,-24],[24,-12],[34,0],[24,12],[-2,24],[-28,22],[-38,6]],"#7f5fe2","#4a2d8f"),$t(s,[[-22,-8],[-10,-16],[6,-12],[16,-2],[6,10],[-10,16],[-22,8]],"#c6a8ff","#4a2d8f"),$t(s,[[-28,0],[-40,8],[-38,-8]],"#9b7aff"),$t(s,[[10,-16],[24,-8],[30,-16]],"#f3c6ff"),wr(s,20,-2,5),$t(s,[[12,10],[22,18],[20,4]],"#9b7aff"),s.restore()},KE=(s,e,t,r)=>{const a=Math.sin(r*2.1)*3;s.save(),s.translate(e,t+a),$t(s,[[-28,0],[-20,-18],[-2,-24],[20,-18],[34,-8],[30,8],[18,20],[2,24],[-20,20],[-30,8]],"#f2d35b","#a46a12"),$t(s,[[14,-12],[32,-10],[24,0]],"#f8b24f"),$t(s,[[24,-10],[40,-6],[32,2]],"#f2d35b"),wr(s,8,-6,5),wr(s,22,-6,5),$t(s,[[-8,4],[-20,12],[-16,-2]],"#f0b93d"),s.fillStyle="#4c4f6b",s.beginPath(),s.moveTo(0,0),s.lineTo(16,8),s.lineTo(0,14),s.closePath(),s.fill(),s.restore()},Ha={soggy_frog:jE,sunset_guppy:YE,derpy_axolotl:$E,mossy_turtle:qE,cosmic_koi:ZE,glitchy_duck:KE};function Ms(s,e,t){return s+(e-s)*t}function JE(s,e,t){return[Ms(s[0],e[0],t),Ms(s[1],e[1],t),Ms(s[2],e[2],t)]}function xf([s,e,t]){return(s|0)<<16|(e|0)<<8|(t|0)}function Rc([s,e,t]){return`rgb(${s|0},${e|0},${t|0})`}const gs=[{t:0,sTop:[2,5,16],sUp:[4,9,21],sMid:[6,14,32],sBot:[8,16,36],ambC:[60,80,140],ambI:.62,sunC:[160,190,255],sunI:.9,sx:-10,sy:20,sz:-4,fogC:[14,22,44],starOp:1},{t:.2,sTop:[5,8,18],sUp:[12,10,38],sMid:[18,10,44],sBot:[24,12,52],ambC:[55,65,120],ambI:.55,sunC:[140,160,230],sunI:.75,sx:-14,sy:16,sz:-8,fogC:[12,18,38],starOp:.85},{t:.27,sTop:[7,8,14],sUp:[24,14,36],sMid:[180,52,20],sBot:[228,88,48],ambC:[50,25,16],ambI:.55,sunC:[255,120,48],sunI:1.2,sx:-16,sy:6,sz:-8,fogC:[30,14,18],starOp:.3},{t:.35,sTop:[10,18,42],sUp:[28,48,90],sMid:[90,130,170],sBot:[220,168,90],ambC:[200,160,100],ambI:.65,sunC:[255,210,130],sunI:1.8,sx:-12,sy:14,sz:-6,fogC:[40,70,110],starOp:0},{t:.5,sTop:[26,72,136],sUp:[48,110,190],sMid:[100,160,210],sBot:[160,200,230],ambC:[255,248,220],ambI:.95,sunC:[255,250,230],sunI:2.3,sx:5,sy:26,sz:-8,fogC:[80,140,190],starOp:0},{t:.65,sTop:[14,40,80],sUp:[38,78,158],sMid:[80,140,190],sBot:[220,195,100],ambC:[255,220,160],ambI:.8,sunC:[255,210,140],sunI:2,sx:16,sy:14,sz:6,fogC:[70,110,160],starOp:0},{t:.73,sTop:[8,6,14],sUp:[28,10,40],sMid:[148,48,18],sBot:[230,84,36],ambC:[255,96,48],ambI:.55,sunC:[255,80,30],sunI:1.6,sx:20,sy:7,sz:8,fogC:[50,20,30],starOp:.1},{t:.83,sTop:[5,4,8],sUp:[14,6,22],sMid:[50,10,22],sBot:[80,14,28],ambC:[62,72,130],ambI:.58,sunC:[150,170,240],sunI:.82,sx:-6,sy:18,sz:-4,fogC:[12,16,36],starOp:.65},{t:1,sTop:[2,5,16],sUp:[4,9,21],sMid:[6,14,32],sBot:[8,16,36],ambC:[60,80,140],ambI:.62,sunC:[160,190,255],sunI:.9,sx:-10,sy:20,sz:-4,fogC:[14,22,44],starOp:1}];function QE(s){let e=gs[0],t=gs[gs.length-1];for(let c=0;c<gs.length-1;c++)if(s>=gs[c].t&&s<=gs[c+1].t){e=gs[c],t=gs[c+1];break}const r=t.t===e.t?0:Math.max(0,Math.min(1,(s-e.t)/(t.t-e.t))),a=(c,d)=>JE(c,d,r),l=(c,d)=>Ms(c,d,r);return{skyGrad:`linear-gradient(to bottom,${Rc(a(e.sTop,t.sTop))} 0%,${Rc(a(e.sUp,t.sUp))} 28%,${Rc(a(e.sMid,t.sMid))} 65%,${Rc(a(e.sBot,t.sBot))} 100%)`,starOp:l(e.starOp,t.starOp),ambCol:xf(a(e.ambC,t.ambC)),ambInt:l(e.ambI,t.ambI),sunCol:xf(a(e.sunC,t.sunC)),sunInt:l(e.sunI,t.sunI),sunX:l(e.sx,t.sx),sunY:l(e.sy,t.sy),sunZ:l(e.sz,t.sz),fogCol:xf(a(e.fogC,t.fogC))}}const er=new G(.6,3.5,-4.2),Qt=new G(-2.2,-.22,3),Ig=-8,Ug=7,Fg=-12,eb=0,ws={minX:-8.2,maxX:7.6,minZ:-10.8,maxZ:5.4},Pc={minX:-30,maxX:30,minZ:-36,maxZ:12};function Xc(s,e,t=0){return(s/(9+t))**2+((e+5)/(8+t))**2<1}function jn(s,e,t=2){return!Xc(s,e,t)}function tb(s,e,t=.35){return Xc(s,e,t)?!1:s>=ws.minX&&s<=ws.maxX&&e>=ws.minZ&&e<=ws.maxZ}function nb(s,e){return{x:Math.max(ws.minX,Math.min(ws.maxX,s)),z:Math.max(ws.minZ,Math.min(ws.maxZ,e))}}function ib(s,e){return{x:Math.max(Pc.minX,Math.min(Pc.maxX,s)),z:Math.max(Pc.minZ,Math.min(Pc.maxZ,e))}}function rb(s){const e=window.innerWidth,t=window.innerHeight,r=new SE({antialias:!0,alpha:!0});r.setPixelRatio(Math.min(window.devicePixelRatio,2)),r.setSize(e,t),r.shadowMap.enabled=!0,r.shadowMap.type=Og,r.toneMapping=vh,r.toneMappingExposure=1,s.appendChild(r.domElement),Object.assign(r.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",pointerEvents:"none"});const a=new yy;a.fog=new Ph(528414,.013);const l=new Ci(52,e/t,.1,300);l.position.set(0,15,22),l.lookAt(0,0,-3),a.add(l);const c=new pn,d=[],h=[];for(let ie=0;ie<220;ie++){const de=120+Math.random()*140,Re=Math.random()*Math.PI*2,Le=Math.acos(2*Math.random()-1),A=de*Math.sin(Le)*Math.cos(Re),O=de*Math.cos(Le),W=de*Math.sin(Le)*Math.sin(Re);d.push(A,O,W);const j=.7+Math.random()*.3;h.push(j,j,j)}const p=new bn;p.setAttribute("position",new en(d,3)),p.setAttribute("color",new en(h,3));const v=new oh({size:.28,transparent:!0,opacity:.95,vertexColors:!0,depthWrite:!1,sizeAttenuation:!0}),_=new B0(p,v);_.renderOrder=-1,_.frustumCulled=!1,c.add(_),a.add(c);const g=new wE(l,s);g.mouseButtons={LEFT:null,MIDDLE:Es.DOLLY,RIGHT:Es.ROTATE},g.touches={ONE:null,TWO:qs.DOLLY_ROTATE},g.enableDamping=!0,g.dampingFactor=.08,g.minDistance=6,g.maxDistance=50,g.minPolarAngle=.12,g.maxPolarAngle=Math.PI*.44,g.target.set(0,0,-3);const y=new S1(3952776,.62);a.add(y);const M=new y1(10533119,.9);M.position.set(-10,20,-4),M.castShadow=!0,M.shadow.mapSize.set(1024,1024),M.shadow.camera.near=.1,M.shadow.camera.far=100,M.shadow.camera.left=-28,M.shadow.camera.right=28,M.shadow.camera.top=28,M.shadow.camera.bottom=-28,a.add(M);const R=new x1(6324416,1714708,.4);a.add(R);const x=(ie,de=!0)=>new K0({color:ie,flatShading:de}),S=0,P=-6,D=9.2,T=7.2,U=new ys(100,90,52,52);U.rotateX(-Math.PI/2);const L=U.attributes.position,k=new Float32Array(L.count*3);for(let ie=0;ie<L.count;ie++){const de=L.getX(ie),Re=L.getZ(ie),Le=(de-S)/D,A=(Re-P)/T,O=Math.sqrt(Le*Le+A*A),W=Math.sin(de*.21)*.9+Math.cos(Re*.17)*.7+Math.sin(de*.48+Re*.35)*.35;let j;if(O<1)j=-.08;else if(O<1.38){const et=Math.max(0,Math.min(1,(O-1)/.38)),wt=et*et*(3-2*et);j=-.08*(1-wt)+W*wt}else j=W;L.setY(ie,j);const K=Math.max(0,Math.min(1,1-Math.max(0,O-1)/.75)),Ee=Math.max(0,Math.min(1,(j+.4)/1.8)),De=.5+.5*Math.sin(de*.11+Re*.08+j*.6),be=new bt(7294255),qe=new bt(5205039),lt=new bt(7176512),xt=new bt(4998464);let Ze=new bt;j>.9?Ze.copy(xt):j>.25?Ze.copy(qe).lerp(xt,.16+Ee*.08):K>.35?Ze.copy(be).lerp(lt,.25+De*.15):Ze.copy(qe).lerp(lt,.2+De*.18),Ze.offsetHSL(0,0,K*.02-.015+(De-.5)*.01),k[ie*3]=Ze.r,k[ie*3+1]=Ze.g,k[ie*3+2]=Ze.b}U.setAttribute("color",new ci(k,3)),U.computeVertexNormals();const b=new tt(U,new K0({vertexColors:!0,flatShading:!0}));b.receiveShadow=!0,a.add(b);const N=(ie,de,Re,Le,A,O,W)=>{const j=new pn,K=new tt(new zi(Le,Re,O,1),x(A));K.position.y=0,j.add(K);const Ee=new tt(new zi(Le*.55,Re*.7,O-1,1),x(A));if(Ee.position.set(Le*.28,Re*.08,Le*.14),j.add(Ee),W>0){const De=new tt(new zi(Le*W,Re*W*1.1,O,1),x(14477550));De.position.y=Re*(.5-W*.4),j.add(De)}j.position.set(ie,Re/2-2,de),j.rotation.y=Math.random()*Math.PI,a.add(j)};N(-4,-34,32,16,2831682,5,.32),N(12,-38,28,14,3160136,5,.28),N(-18,-36,30,15,2633276,6,.3),N(26,-32,24,12,3029064,5,.25),N(-28,-30,26,13,2502720,5,.28),N(3,-44,38,19,2370104,5,.35),N(-10,-42,34,17,2107448,6,.32),N(32,-18,20,10,3160136,5,.22),N(-32,-20,22,11,2765892,5,.24),N(36,-8,18,9,3423308,5,.2),N(-36,-6,20,10,2897476,5,.22),N(30,4,16,8,3686478,5,.18),N(-30,6,17,9,3160136,5,.2),N(-20,-16,14,7,3818580,5,.16),N(20,-14,13,6,3950166,5,.14),N(-16,-10,11,5,4213338,5,.12),N(16,-8,10,5,4344924,5,.1);const B=(ie,de,Re,Le=0,A=0)=>{const O=new pn,W=new tt(new Rn(.07,.14,Re*.3,5),x(3809296));W.position.y=Re*.15,O.add(W);let j=Re*.3,K=Re*.44;for(let Ee=0;Ee<4;Ee++){const De=Re*.4*(1-Ee*.2),be=K*(1-Ee*.24),qe=new tt(new zi(be,De,7,1),x(Ee<2?1187864:792080));qe.position.y=j+De*.36,j+=De*.52,K=be,O.add(qe)}return O.position.set(ie,0,de),O.rotation.set(0,A,Le),O};[[-10,3],[-12,6],[-11,10],[-13,3],[-14,7],[-10,11],[-8,12]].forEach(([ie,de],Re)=>{jn(ie,de,1.5)&&a.add(B(ie,de,4+Math.random()*3,.03*(Math.random()-.5),Math.random()*Math.PI*2))}),[[8,4],[10,2],[12,5],[9,7],[11,9],[7,6],[14,4],[13,8]].forEach(([ie,de])=>{jn(ie,de,1.5)&&a.add(B(ie,de,3.5+Math.random()*2.5,.03*(Math.random()-.5),Math.random()*Math.PI*2))}),[[-6,14],[-2,15],[2,16],[6,15],[-10,13],[-4,17],[4,18],[8,16],[-8,16],[0,18],[-12,12],[10,14],[-14,14],[12,15]].forEach(([ie,de])=>{jn(ie,de,1.5)&&a.add(B(ie,de,3.5+Math.random()*2.8,.025*(Math.random()-.5),Math.random()*Math.PI*2))}),[[-5,-14],[-3,-15],[0,-16],[3,-15],[5,-14],[-7,-13],[6,-13],[-2,-17],[2,-17],[-4,-16],[4,-16]].forEach(([ie,de])=>{jn(ie,de,1)&&a.add(B(ie,de,5+Math.random()*3.5,.025*(Math.random()-.5),Math.random()*Math.PI*2))});for(let ie=0;ie<14;ie++){const de=(Math.random()-.5)*28,Re=-12-Math.random()*8;jn(de,Re,0)&&a.add(B(de,Re,3+Math.random()*3,.02*(Math.random()-.5),Math.random()*Math.PI*2))}for(let ie=0;ie<18;ie++){const de=(Math.random()-.5)*34,Re=-16-Math.random()*16;jn(de,Re,0)&&a.add(B(de,Re,2.4+Math.random()*2.8,.015*(Math.random()-.5),Math.random()*Math.PI*2))}for(let ie=0;ie<12;ie++){const de=(Math.random()-.5)*24,Re=-22-Math.random()*10;jn(de,Re,0)&&a.add(B(de,Re,1.8+Math.random()*1.8,.01*(Math.random()-.5),Math.random()*Math.PI*2))}const H=[16746666,16768324,16769184,16737928,16763989,11197951];for(let ie=0;ie<40;ie++){const de=Math.random()*Math.PI*2,Re=10+Math.random()*4.5,Le=S+Math.cos(de)*Re*D/9,A=P+Math.sin(de)*Re*T/9;if(!jn(Le,A,.4))continue;const O=new pn,W=new tt(new Rn(.01,.013,.22+Math.random()*.18,4),x(3825704));W.position.y=.11,O.add(W);const j=new tt(new Ys(.055+Math.random()*.045,6,4),x(H[ie%6]));j.position.y=.26+Math.random()*.1,O.add(j),O.position.set(Le,0,A),O.rotation.y=Math.random()*Math.PI*2,a.add(O)}for(let ie=0;ie<28;ie++){const de=ie/28*Math.PI*2,Re=9.4+Math.random()*2,Le=S+Math.cos(de)*Re,A=P+Math.sin(de)*Re*(T/D),O=new tt(new vs(.1+Math.random()*.3,0),x(7366752));O.position.set(Le,-.05,A),O.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),O.castShadow=!0,a.add(O)}for(let ie=0;ie<40;ie++){const de=(Math.random()-.5)*34,Re=-14-Math.random()*18;if(!jn(de,Re,.8))continue;const Le=new tt(new vs(.16+Math.random()*.34,0),x(6445131));Le.position.set(de,-.04+Math.random()*.06,Re),Le.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),Le.castShadow=!0,a.add(Le)}for(let ie=0;ie<60;ie++){const de=(Math.random()-.5)*36,Re=-12-Math.random()*20;if(!jn(de,Re,.8))continue;const Le=new pn,A=new tt(new Rn(.008,.012,.15+Math.random()*.08,4),x(3496478));A.position.y=.08,Le.add(A);const O=new tt(new Gn(.08+Math.random()*.04,.06,.08+Math.random()*.04),x(H[ie%6]));O.position.y=.18,Le.add(O),Le.position.set(de,0,Re),Le.rotation.y=Math.random()*Math.PI*2,a.add(Le)}for(let ie=0;ie<10;ie++){const de=Math.random()*Math.PI*2,Re=12+Math.random()*5,Le=S+Math.cos(de)*Re,A=P+Math.sin(de)*Re;if(!jn(Le,A,1))continue;const O=new tt(new vs(.35+Math.random()*.6,0),x(6578264));O.position.set(Le,.18,A),O.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),O.castShadow=!0,a.add(O)}const q=[[7,1.5],[7.5,-1],[6.5,-4],[5,-7.5],[2.5,-10.5],[0,-12.5],[-3,-13],[-6,-12],[-8,-9.5],[-9,-6],[-8.5,-2.5],[-7,0],[-4.5,2],[-1,3],[3,3],[6,2]].map(([ie,de])=>new Xe(ie,-de)),he=new cx;he.splineThru(q);const xe=new Wo(he,40);xe.rotateX(-Math.PI/2);const te=new tt(xe,x(1319450));te.position.y=-1.4,a.add(te);for(let ie=0;ie<16;ie++){const de=new tt(new vs(.08+Math.random()*.24,0),x(4735032));de.position.set((Math.random()-.5)*11,-1.3,-4+Math.random()*-8),de.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),a.add(de)}for(let ie=0;ie<12;ie++){const de=.4+Math.random()*.9,Re=new tt(new Rn(.016,.022,de,4),x(2643480));Re.position.set((Math.random()-.5)*10,-1.4+de/2,-1-Math.random()*9),a.add(Re)}const ve=new Ai({color:397336,transparent:!0,opacity:.16,depthWrite:!1}),re=[...Array(8)].map((ie,de)=>{const Re=ve.clone();Re.opacity=.12+Math.random()*.1;const Le=new tt(new ka(.5,10),Re);return Le.rotation.x=-Math.PI/2,Le.scale.set(1,1,.3+Math.random()*.3),Le.position.y=-.6,a.add(Le),{mesh:Le,cx:(Math.random()-.5)*8,cz:-3-Math.random()*7,radius:1.6+Math.random()*3,speed:.14+Math.random()*.28,phase:de*.9+Math.random()}}),Q=new Wo(he,20);Q.rotateX(-Math.PI/2);const me=new Float32Array(Q.attributes.position.count).fill(0),fe=new tt(Q,new wc({color:1989300,shininess:60,specular:new bt(8435944),transparent:!0,opacity:.9,flatShading:!1,side:Gr}));fe.position.set(0,.05,0),fe.receiveShadow=!1,a.add(fe);const V=new Wo(he,36);V.rotateX(-Math.PI/2);const ne=new tt(V,new Ai({color:8434920,transparent:!0,opacity:.15,depthWrite:!1}));ne.scale.set(1.04,1,1.04),ne.position.y=.06,a.add(ne);const je=[];for(let ie=0;ie<6;ie++){const de=new tt(new ys(10+ie*2,2),new Ai({color:2111576,transparent:!0,opacity:.018+ie*.004,side:tr,depthWrite:!1})),Re=ie/6*Math.PI*2;de.position.set(Math.cos(Re)*2.5,.18+ie*.14,P+Math.sin(Re)*2.5),de.rotation.y=Re,a.add(de),je.push(de)}const at=x(2513440);[[-2,-4],[3,-3.5],[-4,-6],[2,-7.5],[-1,-9.5],[4,-5],[5,-8],[-5,-5],[0,-11],[3,-10]].forEach(([ie,de],Re)=>{const Le=new tt(new Rn(.5,.5,.04,14),at);if(Le.position.set(ie,.09,de),a.add(Le),Re%2===0){const A=new tt(new zi(.1,.18,6),x([16751018,16768324,16773312][Re%3]));A.position.set(ie,.22,de),a.add(A)}});const ot=[0,1,2].map(()=>{const ie=new tt(new Fh(.06,.2,32),new Ai({color:8435936,transparent:!0,opacity:0,side:tr,depthWrite:!1}));return ie.rotation.x=-Math.PI/2,ie.visible=!1,a.add(ie),ie}),ue=x(10121800),Te=x(7031854),_e=new pn;for(let ie=0;ie<10;ie++){const de=new tt(new Gn(2.6,.1,.42),ue);de.position.set(0,.32,-ie*.47),de.castShadow=!0,_e.add(de)}[[-1.3,-.6,0],[1.3,-.6,0],[-1.3,-.6,-2.2],[1.3,-.6,-2.2],[-1.3,-.6,-4.4],[1.3,-.6,-4.4]].forEach(([ie,de,Re])=>{const Le=new tt(new Rn(.07,.09,2.4,6),Te);Le.position.set(ie,de,Re),_e.add(Le)});const $e=new tt(new Gn(1.2,.12,.7),ue);$e.position.set(0,.32,-3.55),$e.rotation.z=0,_e.add($e),_e.position.set(0,-.08,2.6),a.add(_e);const ct=new pn,it=(ie,de,Re,Le,A,O,W,j=0,K=0,Ee=0,De=ct)=>{const be=new tt(new Gn(ie,de,Re),x(Le));return be.position.set(A,O,W),be.rotation.set(j,K,Ee),be.castShadow=!0,De.add(be),be};it(.65,.75,.45,3823736,0,1.38,0),it(.6,.58,.54,15779968,0,2.05,0),it(.82,.07,.82,5517328,0,2.38,0),it(.52,.38,.52,5517328,0,2.63,0),it(.54,.08,.54,12087328,0,2.42,0);for(const ie of[-.14,.14])it(.08,.08,.06,1708048,ie,2.04,.28);const Gt=new pn;Gt.position.set(-.2,.82,0),Gt.name="leftLegRoot",ct.add(Gt),it(.21,.58,.21,2631738,0,.24,0,0,0,0,Gt),it(.22,.18,.32,1708552,0,-.25,.12,0,0,0,Gt);const vt=new pn;vt.position.set(.2,.82,0),vt.name="rightLegRoot",ct.add(vt),it(.21,.58,.21,2631738,0,.24,0,0,0,0,vt),it(.22,.18,.32,1708552,0,-.25,.12,0,0,0,vt),it(.22,.6,.22,3823736,.5,1.62,0,.18,0,-.32),it(.22,.5,.22,3823736,-.5,1.42,0);const Dt=new tt(new Rn(.02,.038,2.8,5),x(9068584));Dt.position.set(.55,2.58,.4),Dt.rotation.set(.22,0,-.18),Dt.castShadow=!0,ct.add(Dt),ct.position.copy(Qt),ct.rotation.y=Math.PI,a.add(ct);const Rt=new tt(new ka(.85,16),new Ai({color:0,transparent:!0,opacity:.45,depthWrite:!1}));Rt.rotation.x=-Math.PI/2,Rt.position.set(Qt.x,.18,Qt.z+.1),Rt.scale.set(1,1,.55),a.add(Rt);const St=new pn;for(let ie=0;ie<8;ie++){const de=ie/8*Math.PI*2,Re=new tt(new vs(.15,0),x(7367264));Re.position.set(Math.cos(de)*.46,.04,Math.sin(de)*.46),St.add(Re)}for(let ie=0;ie<3;ie++){const de=new tt(new Rn(.05,.075,.8,5),x(4861464));de.rotation.z=Math.PI/2,de.rotation.y=ie/3*Math.PI,de.position.y=.05,St.add(de)}const tn=new Ai({color:16738826}),Kt=new Ai({color:16769096}),Jt=new tt(new zi(.28,.7,8),tn);Jt.position.y=.42,St.add(Jt);const qt=new tt(new zi(.14,.52,6),Kt);qt.position.y=.44,St.add(qt);const It=new ng(16735252,6,13);It.position.y=.95,St.add(It),St.position.set(-4.8,.06,3.2),a.add(St),It.intensity=6,It.distance=16,Jt.scale.set(1.5,1.4,1.5),qt.scale.set(1.2,1.3,1.2);const Ot=new pn,Z=x(6965304),nn=new bn,Pt=new Float32Array([0,1.7,0,-1.3,0,.8,1.3,0,.8,0,1.7,0,-1.3,0,-.8,1.3,0,-.8,0,1.7,0,-1.3,0,.8,-1.3,0,-.8,0,1.7,0,1.3,0,.8,1.3,0,-.8]);nn.setAttribute("position",new ci(Pt,3)),nn.computeVertexNormals();const F=new tt(nn,Z);F.castShadow=!0,Ot.add(F);const E=new tt(new ys(.6,.9),x(2758664));E.position.set(0,.45,.81),Ot.add(E);const ee=new tt(new Gn(2.6,.05,1.6),x(3811352));ee.position.y=-.02,Ot.add(ee),Ot.position.set(-7.2,.06,3),Ot.rotation.y=.5,a.add(Ot);const oe=new pn,ge=new tt(new Gn(.65,.28,.38),x(6850648));ge.position.y=.14,oe.add(ge);const Pe=new tt(new Gn(.65,.06,.38),x(5797960));Pe.position.y=.31,oe.add(Pe),oe.position.set(-2.2,.06,3),a.add(oe);const Ie=new pn,ye=new tt(new Rn(.12,.16,.08,6),x(7292192));ye.position.set(0,.04,0),ye.castShadow=!0,Ie.add(ye);const Me=new tt(new Gn(.28,.34,.28),x(11758366));Me.position.set(0,.24,0),Me.castShadow=!0,Ie.add(Me);const Oe=new tt(new Gn(.34,.08,.34),x(8014362));Oe.position.set(0,.42,0),Oe.castShadow=!0,Ie.add(Oe);const Je=new tt(new Gn(.21,.2,.06),new wc({color:16773304,transparent:!0,opacity:.48,emissive:new bt(5579264),emissiveIntensity:.35}));Je.position.set(0,.24,.16),Ie.add(Je);const Be=new tt(new Rn(.016,.018,.24,6),x(7292192));Be.rotation.z=Math.PI/2.2,Be.position.set(.2,.24,0),Ie.add(Be);const se=new tt(new Rn(.012,.014,.18,6),x(7292192));se.position.set(0,.5,0),se.rotation.z=Math.PI/2,Ie.add(se);const Ve=new tt(new zi(.06,.12,6),new Ai({color:16768624}));Ve.position.set(0,.23,.08),Ve.rotation.x=Math.PI/2,Ie.add(Ve);const Ye=new ng(16746528,3.5,7);Ye.position.set(0,.24,0),Ie.add(Ye),Ie.position.set(1.6,0,.7),a.add(Ie);const gt=new pn,$=new tt(new Gn(.75,.5,.5),x(4881e3));$.position.y=.25,gt.add($);const ke=new tt(new Gn(.77,.09,.52),x(3827800));ke.position.y=.54,gt.add(ke),gt.position.set(-2.8,.06,3.8),a.add(gt);const Se=new pn,ze=new tt(new Rn(.045,.065,1.9,5),x(9068584));ze.position.y=.95,Se.add(ze);const He=new tt(new Gn(1,.42,.06),x(11567184));He.position.set(.25,1.65,0),He.rotation.y=.2,Se.add(He);const we=document.createElement("canvas");we.width=512,we.height=256;const Ge=we.getContext("2d");Ge&&(Ge.fillStyle="#1b1208",Ge.fillRect(0,0,512,256),Ge.strokeStyle="#a4783d",Ge.lineWidth=8,Ge.strokeRect(20,20,472,216),Ge.fillStyle="#f7e6b0",Ge.font="bold 56px 'Press Start 2P', monospace",Ge.textAlign="center",Ge.textBaseline="middle",Ge.fillText("FILM 'N FIN",256,128));const rt=new Py(we);rt.needsUpdate=!0;const Tt=new tt(new ys(.82,.24),new Ai({map:rt,transparent:!0,depthWrite:!1}));Tt.position.set(.22,1.66,.031),Tt.rotation.y=.2,Tt.renderOrder=10,Se.add(Tt),Se.position.set(3.2,.06,3.4),a.add(Se);const Ut=(ie,de,Re,Le)=>{if(!jn(ie,de,1))return;const A=new pn,O=new tt(new Rn(.14,.19,Le,7),x(3940368));O.rotation.z=Math.PI/2,A.add(O);const W=new tt(new Rn(.12,.17,Le,7),x(2113552));W.rotation.z=Math.PI/2,W.position.y=.1,A.add(W),A.position.set(ie,.14,de),A.rotation.y=Re,a.add(A)};Ut(5.5,2.5,.6,2.4),Ut(-2.5,5.8,2.1,3),Ut(4,5.2,1.4,1.8),Ut(-5.5,2.8,.3,2),Ut(3.5,7.2,2.8,2.6);const an=(ie,de,Re=1)=>{if(!jn(ie,de,.8))return;const Le=new pn;[[0,0],[.28,.2],[-.22,.18]].forEach(([A,O],W)=>{const j=Re*(.7+W*.18),K=new tt(new Rn(.04*j,.06*j,.22*j,6),x(14207144));K.position.set(A,.11*j,O),Le.add(K);const Ee=new tt(new Ys(.15*j,8,5,0,Math.PI*2,0,Math.PI*.58),x([13119520,13654056,14704664][W%3]));Ee.scale.y=.55,Ee.position.set(A,.24*j,O),Le.add(Ee);const De=new tt(new ka(.03*j,5),x(16314600));De.rotation.x=-Math.PI/2,De.position.set(A+.04*j,.26*j,O+.05*j),Le.add(De)}),Le.position.set(ie,0,de),a.add(Le)};an(4.5,4),an(-2,6.2),an(2.5,3.2),an(-4.2,4.5,.7),an(6.2,3.8,1.3),an(-1.5,8.5,.8),an(5,6.5,.6),an(-6,6,.9);const On=(ie,de,Re=1)=>{if(!jn(ie,de,.3))return;const Le=new pn;for(let A=0;A<6;A++){const O=new tt(new zi(.3*Re,.9*Re,5,1),x(A%2===0?2776088:1984530));O.position.y=.28*Re,O.rotation.set(Math.PI*.38,A/6*Math.PI*2,0),Le.add(O)}Le.position.set(ie,0,de),a.add(Le)};[[-1.5,1.5],[2.2,.8],[4.5,-.5],[-4,-.5],[5.5,2],[-3.5,2.5],[1,7.5],[-5,5],[6.5,5],[-2.5,3.5]].forEach(([ie,de])=>On(ie,de)),[[-6.3,.8],[-5.4,-2.2],[6.1,-1.6],[3.8,1.2],[-2.7,2.1],[1.8,6.2],[-4.9,7.1],[5.6,4.9],[4.1,7.6],[-6.8,5.3]].forEach(([ie,de])=>On(ie,de,.7));for(let ie=0;ie<18;ie++){const de=(Math.random()-.5)*13,Re=-1.5-Math.random()*10;if(!jn(de,Re,.7))continue;const Le=new pn;for(let A=0;A<5;A++){const O=new tt(new Ys(.12+Math.random()*.08,6,4),x(2972960));O.position.set((Math.random()-.5)*.3,.08+Math.random()*.1,(Math.random()-.5)*.3),Le.add(O)}Le.position.set(de,0,Re),a.add(Le)}for(let ie=0;ie<16;ie++){const de=(Math.random()-.5)*12,Re=-1-Math.random()*10;if(!jn(de,Re,1.2))continue;const Le=new tt(new Rn(.016,.022,.45+Math.random()*.35,4),x(3234333));Le.position.set(de,.22+Math.random()*.05,Re),Le.rotation.y=Math.random()*Math.PI,a.add(Le)}[[5.8,3],[-3,6.5],[2.8,7.8],[-6.8,3.5],[4.8,6.8],[-5.5,1.2],[3.2,5.7],[-2.4,8],[6.2,2.3],[-4.1,6.4]].forEach(([ie,de])=>{if(jn(ie,de,1))for(let Re=0;Re<3;Re++){const Le=new tt(new vs(.12+Math.random()*.22,0),x(5919304));Le.position.set(ie+(Math.random()-.5)*.5,.1,de+(Math.random()-.5)*.5),Le.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),a.add(Le)}});const Pn=new pn;Pn.add(new tt(new Ys(.14,10,8,0,Math.PI*2,0,Math.PI/2),new wc({color:14168112,shininess:80}))),Pn.add(new tt(new Ys(.14,10,8,0,Math.PI*2,Math.PI/2,Math.PI/2),new wc({color:15790320,shininess:80})));const Vi=new tt(new Rn(.012,.018,.3,4),x(12619840));Vi.position.y=.3,Pn.add(Vi),Pn.visible=!1,a.add(Pn);const Pi=new bn().setFromPoints(Array(22).fill(null).map(()=>new G)),ii=new k0(Pi,new Lh({color:14534816,transparent:!0,opacity:.75}));ii.visible=!1,a.add(ii);const Yr=new bn().setFromPoints(Array(24).fill(null).map(()=>new G)),rr=new k0(Yr,new g1({color:16771184,dashSize:.22,gapSize:.16,opacity:.65,transparent:!0}));rr.visible=!1,a.add(rr);const Hi=new tt(new ka(.22,12),new Ai({color:16769120,transparent:!0,opacity:.55,depthWrite:!1}));Hi.rotation.x=-Math.PI/2,Hi.visible=!1,a.add(Hi);const Sn=300,Gi=new Float32Array(Sn*3).fill(9999),sr=new Float32Array(Sn*3),I=new Float32Array(Sn).fill(.12),X=new bn;X.setAttribute("position",new ci(Gi,3)),X.setAttribute("color",new ci(sr,3)),X.setAttribute("size",new ci(I,1));const le=new B0(X,new oh({size:.14,vertexColors:!0,transparent:!0,opacity:.9,blending:_f,depthWrite:!1,sizeAttenuation:!0}));a.add(le);const We=new zr(new G(0,1,0),0),pt=new E1,ut=new tt(new zi(5.6,8.8,8,1),new Ai({transparent:!0,opacity:0,depthWrite:!1}));return ut.position.set(-10,27.7,-42),ut.userData.isEasterEgg=!0,ut.name="coin-easter-egg",a.add(ut),{renderer:r,scene:a,camera:l,controls:g,bobberGroup:Pn,fishLine:ii,lineGeo:Pi,arcLine:rr,arcGeo:Yr,aimDot:Hi,rippleRings:ot,pPos:Gi,pCol:sr,pSz:I,pGeo:X,pSys:le,mistMeshes:je,waterMesh:fe,waterGeoPlane:Q,waterBaseY:me,ambientLight:y,sun:M,hemiLight:R,charGroup:ct,charShadow:Rt,tentG:Ot,campfire:St,fireOuter:Jt,fireInner:qt,campLight:It,lanternLight:Ye,fishShadows:re,castPlane:We,raycaster:pt,easterEggTarget:ut}}function sb({creature:s,size:e=280}){const t=Ue.useRef(null);return Ue.useEffect(()=>{const r=t.current;if(!r)return;const a=r.getContext("2d");let l;const c=performance.now(),d=()=>{var v;const h=(performance.now()-c)/1e3;a.clearRect(0,0,e,e);const p=a.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);p.addColorStop(0,"#1e3040"),p.addColorStop(1,"#0a1820"),a.fillStyle=p,a.fillRect(0,0,e,e),a.strokeStyle="rgba(80,160,200,0.1)",a.lineWidth=1;for(let _=e*.1;_<e*.55;_+=e*.08)a.beginPath(),a.ellipse(e/2,e*.6,_,_*.38,0,0,Math.PI*2),a.stroke();if(s.rarity!=="common"){const _=a.createRadialGradient(e/2,e*.56,0,e/2,e*.56,e*.45),g=s.rarity==="legendary"?"rgba(200,100,255,":"rgba(80,180,255,";_.addColorStop(0,g+"0.2)"),_.addColorStop(1,g+"0)"),a.fillStyle=_,a.beginPath(),a.arc(e/2,e*.56,e*.45,0,Math.PI*2),a.fill()}(v=Ha[s.id])==null||v.call(Ha,a,e/2,e*.57,h),l=requestAnimationFrame(d)};return d(),()=>cancelAnimationFrame(l)},[s,e]),w.jsx("canvas",{ref:t,width:e,height:e,style:{display:"block"}})}function ab({photoUrl:s,creature:e,sizeCm:t,rotation:r,onDone:a}){const[l,c]=Ue.useState(0);Ue.useEffect(()=>{const v=setTimeout(()=>c(1),650),_=setTimeout(()=>c(2),2e3),g=setTimeout(()=>a(),4400);return()=>{clearTimeout(v),clearTimeout(_),clearTimeout(g)}},[a]);const d=["blur(16px) brightness(0.1) saturate(0)","blur(3px) grayscale(1) brightness(1.3)","blur(0) saturate(1.2) brightness(1.05)"],p=`${new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}`;return w.jsx("div",{style:{transform:`rotate(${r}deg)`,animation:"polDrop 0.55s cubic-bezier(0.34,1.56,0.64,1) both"},children:w.jsxs("div",{className:"sp-polaroid",children:[w.jsx("div",{className:"sp-tape"}),w.jsxs("div",{className:"sp-pol-photo",children:[w.jsx("img",{src:s,alt:e.name,style:{width:"100%",height:"100%",objectFit:"cover",display:"block",transition:"filter 1.4s ease",filter:d[l]}}),l<2&&w.jsx("div",{className:"sp-pol-dev",children:w.jsx("span",{children:l===0?"developing...":"almost ready..."})})]}),w.jsxs("div",{className:"sp-pol-label",style:{opacity:l===2?1:0,transition:"opacity 0.9s ease 0.4s"},children:[w.jsx("div",{className:"sp-pol-name",style:{color:xs[e.rarity]},children:e.name}),w.jsxs("div",{className:"sp-pol-meta",children:[t," cm  ·  Alpine Pond"]}),w.jsx("div",{className:"sp-pol-date",children:p}),w.jsx("div",{className:"sp-pol-flavor",children:e.flavor})]})]})})}function ob(){return{phase:"idle",time:0,chargeLevel:0,chargeStartTime:0,castAnimT:0,bobberLanded:!1,biteTimer:0,biteDelay:3,biteWindow:0,reelMeter:.5,reelTarget:.5,reelTargetSize:.22,reelHoldTime:0,currentCreature:null,currentSizeCm:0,creatureT:0,flashAlpha:0,shakeAmt:0,snapTriggered:!1,particles:[],floatTexts:[],mouseDown:!1}}const lb=["🌿","⭐","🍂","🌸","💫","🐚","🌊","✨","🍀","🎋"],vf="shutter-pond-save-v1";function cb(){const s=Ue.useRef(null),e=Ue.useRef(null),t=Ue.useRef(ob()),r=Ue.useRef(null),a=Ue.useRef(0),l=Ue.useRef(0),c=Ue.useRef(!1),d=Ue.useRef(null),h=Ue.useRef(null),p=Ue.useRef(null),v=Ue.useRef(.88),_=Ue.useRef(new G(Qt.x,Qt.y,Qt.z)),g=Ue.useRef(new G(Qt.x,Qt.y,Qt.z)),y=Ue.useRef(0),M=Ue.useRef(0),R=Ue.useRef(0),x=Ue.useRef(!1),S=Ue.useRef(!1),P=Ue.useRef(!1),D=Ue.useRef(!1),T=Ue.useRef({forward:!1,back:!1,left:!1,right:!1}),U=Ue.useRef(!1),L=Ue.useRef(new G(0,0,0)),k=Ue.useRef(new G(0,0,-5)),b=Ue.useRef(new G(0,0,-5)),N=Ue.useRef(new G(0,0,-5)),[B,H]=Ue.useState("idle"),[q,he]=Ue.useState(!1),[xe,te]=Ue.useState([]),[ve,re]=Ue.useState(0),[Q,me]=Ue.useState(0),[fe,V]=Ue.useState({meter:.5,target:.5,targetSize:.22,holdPct:0,visMeter:.5,visTarget:.5}),ne=Ue.useRef(.5),je=Ue.useRef(.5),[at,ot]=Ue.useState(null),[ue,Te]=Ue.useState(0),[_e,$e]=Ue.useState(null),[ct,it]=Ue.useState([]),[Gt,vt]=Ue.useState(null),[Dt,Rt]=Ue.useState(0),[St,tn]=Ue.useState(null),[Kt,Jt]=Ue.useState(null),[qt,It]=Ue.useState(!1),[Ot,Z]=Ue.useState(!1),[nn,Pt]=Ue.useState(!1),[F,E]=Ue.useState(!0),[ee,oe]=Ue.useState("audio"),[ge,Pe]=Ue.useState(!0),[Ie,ye]=Ue.useState(!1),[Me,Oe]=Ue.useState(0),[Je,Be]=Ue.useState(new Set),[se,Ve]=Ue.useState({master:.72,music:.6,sfx:.78,ambience:.34,waterSounds:!0,firstPerson:!1,invertLook:!1,resolution:"1920x1080",qualityPreset:"High",vSync:!0,shadows:!0,antiAliasing:!0,viewDistance:.7,fov:70,compassScale:.8,cameraSensitivity:.5,fishingAssist:!0,bobberIndicator:!0,defaultCastStrength:.65,autoSave:!0,tutorialHints:!0,vibration:!0,holdToReel:!0}),[Ye,gt]=Ue.useState(!1),[$,ke]=Ue.useState(!1),Se=Ue.useCallback(()=>{c.current||(c.current=!0,r.current=XE(),r.current.startAmbient(),r.current.setVolumes({master:se.master,sfx:se.sfx,ambience:se.ambience}))},[se]),ze=Ue.useCallback(()=>{if(typeof window>"u")return;const I={photos:xe,fishCoins:Me,ownedItems:Array.from(Je),settings:se};window.localStorage.setItem(vf,JSON.stringify(I))},[xe,Me,Je,se]),He=Ue.useCallback(I=>{if(!e.current)return{x:0,y:0};const{camera:X,renderer:le}=e.current,We=I.clone().project(X);return{x:(We.x+1)/2*le.domElement.clientWidth,y:(-We.y+1)/2*le.domElement.clientHeight}},[]),we=Ue.useCallback((I,X,le=14)=>{const We=t.current;for(let pt=0;pt<le;pt++){const ut=(Math.random()-.5)*Math.PI*2,ie=1.5+Math.random()*4;We.particles.push({x:I,y:0,z:X,vx:Math.cos(ut)*ie,vy:2.5+Math.random()*4.5,vz:Math.sin(ut)*ie,life:.5+Math.random()*.65,maxLife:1.15,r:.35+Math.random()*.3,g:.78+Math.random()*.22,b:.9,sz:.08+Math.random()*.14,type:"splash"})}},[]),Ge=Ue.useCallback((I,X,le,We,pt)=>{const ut=t.current,{x:ie,y:de}=He(new G(I,X,le));ut.floatTexts.push({wx:I,wy:X,wz:le,vy:-1.3,text:We,color:pt,life:2.8,maxLife:2.8,scale:0,sx:ie,sy:de})},[He]),rt=Ue.useCallback((I,X)=>{var ie;const We=document.createElement("canvas");We.width=220,We.height=220;const pt=We.getContext("2d"),ut=pt.createRadialGradient(220/2,220/2,0,220/2,220/2,220/2);if(ut.addColorStop(0,"#1e3040"),ut.addColorStop(1,"#0a1820"),pt.fillStyle=ut,pt.fillRect(0,0,220,220),I.rarity!=="common"){const de=pt.createRadialGradient(110,123.20000000000002,0,110,123.20000000000002,96.8),Re=I.rarity==="legendary"?"rgba(200,100,255,":"rgba(80,180,255,";de.addColorStop(0,Re+"0.2)"),de.addColorStop(1,Re+"0)"),pt.fillStyle=de,pt.beginPath(),pt.arc(220/2,220*.56,220*.44,0,Math.PI*2),pt.fill()}return(ie=Ha[I.id])==null||ie.call(Ha,pt,220/2,220*.56,.8+Math.random()*4),We.toDataURL()},[]),Tt=Ue.useCallback(()=>{const I=t.current,X=new G(Qt.x,0,Qt.z),le=b.current.clone().sub(X);le.y=0;const We=le.length();We<.1?le.set(0,0,-1):le.divideScalar(We);const ut=1.5+(Math.max(1.5,We)-1.5)*Math.max(.08,I.chargeLevel),ie=X.add(le.multiplyScalar(ut));return ie.x=Math.max(Ig,Math.min(Ug,ie.x)),ie.z=Math.max(Fg,Math.min(eb,ie.z)),ie.y=0,ie},[]),Ut=Ue.useCallback((I,X)=>{const le=se.invertLook?-I:I,We=se.invertLook?-X:X;M.current+=le*.0035*se.cameraSensitivity*2,R.current+=We*-.0028*se.cameraSensitivity*2,R.current=Math.max(-.5,Math.min(.65,R.current))},[se.invertLook,se.cameraSensitivity]),an=Ue.useCallback(I=>{var We,pt,ut,ie,de,Re,Le,A,O;const X=t.current;if(X.time+=I,X.flashAlpha=Math.max(0,X.flashAlpha-I*2.5),X.shakeAmt*=.78,X.phase==="idle"||X.phase==="charging"||X.phase==="casting"||X.phase==="fishing"||X.phase==="bite"){const W=T.current,j=g.current,K=e.current,Ee=(W.forward?1:0)+(W.back?-1:0),De=(W.right?1:0)+(W.left?-1:0),be=Math.hypot(Ee,De);let qe=new G(0,0,0);if(K)if(Ye)qe.set(0,0,-1).applyAxisAngle(new G(0,1,0),M.current);else{const Ze=new G;K.camera.getWorldDirection(Ze),Ze.y=0,Ze.lengthSq()<1e-4?Ze.set(0,0,-1):Ze.normalize(),qe.copy(Ze)}if(be>0){D.current=!1;const Ze=new G().crossVectors(qe,new G(0,1,0)).normalize(),et=Ze.x*(De/be)+qe.x*(Ee/be),wt=Ze.z*(De/be)+qe.z*(Ee/be),Vt=U.current?6.6:4.4;L.current.x+=(et*Vt-L.current.x)*Math.min(1,I*13),L.current.z+=(wt*Vt-L.current.z)*Math.min(1,I*13)}else if(D.current){const Ze=j.x-Qt.x,et=j.z-Qt.z,wt=Math.hypot(Ze,et);if(wt>.06){const Vt=Math.min(4.2,wt/Math.max(I,.001)*.7),on=Ze/wt*Vt,Wt=et/wt*Vt;L.current.x+=(on-L.current.x)*Math.min(1,I*9),L.current.z+=(Wt-L.current.z)*Math.min(1,I*9)}else{D.current=!1;const Vt=Math.exp(-I*11);L.current.x*=Vt,L.current.z*=Vt}}else{const Ze=Math.exp(-I*11);L.current.x*=Ze,L.current.z*=Ze}const lt=Qt.x+L.current.x*I,xt=Qt.z+L.current.z*I;if(Xc(lt,xt,.35))L.current.x=0,L.current.z=0;else{const Ze=ib(lt,xt);Ze.x!==lt&&(L.current.x=0),Ze.z!==xt&&(L.current.z=0),Qt.x=Ze.x,Qt.z=Ze.z}er.set(Qt.x+.6,Qt.y+3.18,Qt.z-.5)}switch(Math.random()<I*2.5&&X.particles.filter(W=>W.type==="pollen").length<28&&X.particles.push({x:(Math.random()-.5)*24,y:.5+Math.random()*3.5,z:-1-Math.random()*14,vx:(Math.random()-.5)*.4,vy:.12+Math.random()*.22,vz:(Math.random()-.5)*.18,life:3+Math.random()*5,maxLife:8,r:1,g:.96,b:.6,sz:.07+Math.random()*.055,type:"pollen"}),Math.random()<I&&X.particles.filter(W=>W.type==="firefly").length<12&&X.particles.push({x:(Math.random()-.5)*22,y:.5+Math.random()*2.5,z:-.5-Math.random()*12,vx:(Math.random()-.5)*.55,vy:(Math.random()-.5)*.28,vz:(Math.random()-.5)*.38,life:2+Math.random()*4,maxLife:6,r:.55,g:1,b:.3,sz:.1+Math.random()*.09,type:"firefly"}),Math.random()<I*6&&X.particles.push({x:-3.8+(Math.random()-.5)*.4,y:.8+Math.random()*.3,z:4+(Math.random()-.5)*.4,vx:(Math.random()-.5)*.8,vy:1.5+Math.random()*2.5,vz:(Math.random()-.5)*.8,life:.4+Math.random()*.5,maxLife:.9,r:1,g:.45+Math.random()*.4,b:.05,sz:.05+Math.random()*.07,type:"spark"}),X.particles=X.particles.filter(W=>(W.x+=W.vx*I*60,W.y+=W.vy*I*60,W.z+=W.vz*I*60,(W.type==="splash"||W.type==="spark")&&(W.vy-=.07*I*60),W.type==="pollen"&&(W.vx+=Math.sin(X.time*1.7+W.z*.1)*.012),W.type==="firefly"&&(W.vx+=Math.sin(X.time*1.3+W.z*.06)*.018,W.vy+=Math.cos(X.time+W.x*.05)*.012),W.life-=I,W.life>0&&W.y>-3)),X.floatTexts=X.floatTexts.filter(W=>(W.sy-=W.vy*I*55,W.life-=I,W.scale=Math.min(1,W.scale+I*8),W.life>0)),X.phase){case"charging":X.chargeLevel=Math.min(1,se.defaultCastStrength+(X.time-X.chargeStartTime)/1.8*(1-se.defaultCastStrength)),me(X.chargeLevel),N.current.copy(Tt());break;case"casting":{X.castAnimT+=I*2.4;const j=Math.min(1,X.castAnimT),K=1-(1-j)*(1-j);k.current.lerpVectors(er,N.current,K),k.current.y=er.y*(1-K)+N.current.y*K+Math.sin(j*Math.PI)*3.5*X.chargeLevel,j>=1&&(X.phase="fishing",X.bobberLanded=!0,X.biteDelay=2.2+Math.random()*4,X.biteTimer=0,k.current.copy(N.current),we(N.current.x,N.current.z,16),(We=r.current)==null||We.playSplash(),H("fishing"));break}case"fishing":k.current.y=Math.sin(X.time*2.1)*.065,Math.random()<I*1.8&&X.particles.push({x:k.current.x+(Math.random()-.5)*.5,y:Math.random()*.08,z:k.current.z+(Math.random()-.5)*.5,vx:(Math.random()-.5)*.18,vy:.35+Math.random()*.6,vz:(Math.random()-.5)*.18,life:.7+Math.random()*.7,maxLife:1.4,r:.35,g:.82,b:1,sz:.055+Math.random()*.08,type:"bubble"}),X.biteTimer+=I,X.biteTimer>=X.biteDelay&&(X.phase="bite",X.biteWindow=0,(pt=r.current)==null||pt.playBite(),se.vibration&&((ut=navigator.vibrate)==null||ut.call(navigator,90)),we(k.current.x,k.current.z,12),X.shakeAmt=9,H("bite"));break;case"bite":X.biteWindow+=I,k.current.y=-(Math.sin(X.time*10)*.16+.13);const W=(se.fishingAssist?2.5:1.6)*(Je.has("comfy_chair")?1.5:1);X.biteWindow>W&&(X.phase="fishing",X.biteTimer=0,X.biteDelay=2+Math.random()*4,Ge(Qt.x,Qt.y+3,Qt.z,"Too slow!","#ff7070"),(ie=r.current)==null||ie.playMiss(),H("fishing"),vt(null));break;case"reeling":{const j=((de=X.currentCreature)==null?void 0:de.rarity)??"common",K=j==="legendary"?.44:j==="rare"?.36:.28,Ee=j==="legendary"?.1:j==="rare"?.12:.14,De=j==="legendary"?2.4:j==="rare"?1.9:1.5,be=K*I;X.reelMeter=Math.max(0,Math.min(1,X.reelMeter-be)),ne.current=Math.max(0,Math.min(1,ne.current-be*.82)),X.reelTarget+=Ee*I*Math.sin(X.time*1.7+1),X.reelTarget=Math.max(X.reelTargetSize*.5+.02,Math.min(1-X.reelTargetSize*.5-.02,X.reelTarget)),je.current+=(X.reelTarget-je.current)*Math.min(1,I*2.2),Math.abs(ne.current-je.current)<X.reelTargetSize*.5?X.reelHoldTime+=I:X.reelHoldTime=Math.max(0,X.reelHoldTime-I*.5),V({meter:X.reelMeter,target:X.reelTarget,targetSize:X.reelTargetSize,holdPct:Math.min(1,X.reelHoldTime/De),visMeter:ne.current,visTarget:je.current}),se.holdToReel&&X.mouseDown&&(X.reelMeter=Math.min(1,X.reelMeter+.18*I)),X.reelHoldTime>=De&&(X.phase="caught",X.creatureT+=0,(Re=r.current)==null||Re.playSuccess(),se.vibration&&((Le=navigator.vibrate)==null||Le.call(navigator,[50,40,80])),((A=X.currentCreature)==null?void 0:A.rarity)==="legendary"&&((O=r.current)==null||O.playLegendary()),ot(X.currentCreature),Te(X.currentSizeCm),H("caught"));break}case"caught":X.creatureT+=I;break;case"snapping":if(X.flashAlpha=Math.min(1,X.flashAlpha+I*8),X.flashAlpha>=.9&&!X.snapTriggered){X.snapTriggered=!0;const j=rt(X.currentCreature,X.currentSizeCm);$e({url:j,creature:X.currentCreature,sizeCm:X.currentSizeCm,rotation:(Math.random()-.5)*6}),X.phase="developing",X.bobberLanded=!1,H("developing")}break}re(X.flashAlpha),it([...X.floatTexts]),!Ye&&X.phase==="bite"&&se.bobberIndicator?vt(He(new G(k.current.x,1.6,k.current.z))):vt(null)},[we,Ge,rt,He,Tt,Je,se.fishingAssist,se.bobberIndicator,se.holdToReel,se.vibration,se.defaultCastStrength,Ye]),On=Ue.useCallback(()=>{const I=e.current;if(!I)return;const X=t.current,le=X.time,{renderer:We,scene:pt,camera:ut,controls:ie,bobberGroup:de,fishLine:Re,lineGeo:Le,arcLine:A,arcGeo:O,aimDot:W,rippleRings:j,pPos:K,pCol:Ee,pSz:De,pGeo:be,pSys:qe,mistMeshes:lt,waterMesh:xt,ambientLight:Ze,sun:et,hemiLight:wt,fireOuter:Vt,fireInner:on,campLight:Wt,lanternLight:Mn,fishShadows:nt,charGroup:mn,charShadow:Nt}=I;_.current.lerp(Qt,.08),mn.visible=!Ye,Nt.visible=!Ye,mn.position.copy(_.current),Nt.position.set(_.current.x,.34,_.current.z+.1);const kn=new G(L.current.x,0,L.current.z);if(kn.lengthSq()>1e-4){const Ke=Math.atan2(kn.x,kn.z);y.current=Fo.lerp(y.current,Ke,.18)}else if(D.current){const Ke=g.current.x-_.current.x,Lt=g.current.z-_.current.z;if(Math.hypot(Ke,Lt)>.04){const wn=Math.atan2(Ke,Lt);y.current=Fo.lerp(y.current,wn,.12)}}mn.rotation.y=y.current;const Ft=Math.hypot(L.current.x,L.current.z)>.18,Ni=le*8.4,Xt=mn.getObjectByName("leftLegRoot"),rn=mn.getObjectByName("rightLegRoot");if(Xt&&rn){const Ke=Math.sin(Ni)*.72,Lt=Math.sin(Ni+Math.PI)*.72;Xt.rotation.z=Fo.damp(Xt.rotation.z,Ft?-Ke:0,.18,1/60),rn.rotation.z=Fo.damp(rn.rotation.z,Ft?-Lt:0,.18,1/60)}const vi=(v.current+X.time/1200)%1,At=QE(vi);if(Ze.color.setHex(At.ambCol),Ze.intensity=At.ambInt,et.color.setHex(At.sunCol),et.intensity=At.sunInt,et.position.set(At.sunX,At.sunY,At.sunZ),wt.color.setHex(At.ambCol),wt.groundColor.setHex(At.fogCol),wt.intensity=At.ambInt*.55,pt.fog.color.setHex(At.fogCol),d.current){d.current.style.background=At.skyGrad;const Ke=new G;ut.getWorldDirection(Ke);const Lt=Math.atan2(Ke.x,-Ke.z),gn=Math.atan2(Ke.y,Math.hypot(Ke.x,Ke.z)),wn=Lt*28,cr=gn*16;d.current.style.transform=`translate3d(${wn}px,${cr}px,0)`,d.current.style.backgroundPosition=`${50+wn*.08}% ${50+cr*.06}%`}if(h.current){const Ke=new G;ut.getWorldDirection(Ke);const Lt=Math.atan2(Ke.x,-Ke.z),gn=Math.atan2(Ke.y,Math.hypot(Ke.x,Ke.z)),wn=Lt*42,cr=gn*24;h.current.style.opacity="1",h.current.style.transform=`translate3d(${wn}px,${cr}px,0)`,h.current.style.backgroundPosition=`${50+wn*.12}% ${50+cr*.1}%`}const $n=.04+Math.sin(le*1.1)*.02+Math.sin(le*1.7)*.015,_i=xt.material,Wi=Math.max(0,At.starOp*.4),ar=Math.round(Ms(30,18,Wi)),or=Math.round(Ms(90,60,Wi)),lr=Math.round(Ms(180,120,Wi));_i.color.setRGB((ar+$n*30)/255,(or+$n*20)/255,(lr+$n*10)/255),_i.opacity=.88+$n*.06,ut.fov=se.fov,ut.updateProjectionMatrix(),We.shadowMap.enabled=se.shadows,pt.fog.density=.013*(1.25-se.viewDistance*.5);const Cs={Low:.65,Medium:.82,High:1,Ultra:1.25}[se.qualityPreset];We.setPixelRatio(Math.min(window.devicePixelRatio,2)*Cs*(se.antiAliasing?1:.75));const $r=/^(\d+)x(\d+)$/.exec(se.resolution);if($r){const Ke=Math.min(1,parseInt($r[1],10)/window.innerWidth);We.setSize(window.innerWidth*Ke,window.innerHeight*Ke,!1)}const yi=.88+Math.sin(le*8.2)*.12+Math.sin(le*13.5)*.06;Vt.scale.set(yi,.82+Math.sin(le*7.8)*.18,yi),on.scale.set(yi*.9,.78+Math.sin(le*11)*.22,yi*.9);const qa=Ms(7,2,Math.max(0,Math.min(1,(At.ambInt-.3)/.65))),Za=Je.has("night_lamp")?1.25:1;Wt.intensity=(qa+Math.sin(le*8.3)*qa*.14+Math.sin(le*11.7)*qa*.08)*Za,Wt.color.setHSL(.07+Math.sin(le*3)*.02,1,.55+Math.sin(le*7)*.05),Mn.intensity=(2.2+Math.sin(le*3.2)*.25)*Za,nt.forEach(Ke=>{const Lt=le*Ke.speed+Ke.phase;Ke.mesh.position.x=Ke.cx+Math.cos(Lt)*Ke.radius,Ke.mesh.position.z=Ke.cz+Math.sin(Lt)*Ke.radius*.6,Ke.mesh.rotation.y=-Lt+Math.PI/2});const br=["casting","fishing","bite","reeling"].includes(X.phase);if(de.visible=br,br&&(de.position.copy(k.current),de.rotation.y=le*1.2),Re.visible=br,Re.visible){const Ke=k.current,Lt=new G((er.x+Ke.x)*.5,Math.max(er.y,Ke.y+1.5)+1.4,(er.z+Ke.z)*.5),gn=new ch(er,Lt,Ke);Le.setFromPoints(gn.getPoints(21)),Le.attributes.position.needsUpdate=!0}const Ka=X.phase==="charging";if(A.visible=Ka,W.visible=Ka,Ka){const Ke=N.current,Lt=3.2*X.chargeLevel,gn=new G((er.x+Ke.x)*.5,Math.max(er.y,0)+Lt+.5,(er.z+Ke.z)*.5),wn=new ch(er,gn,Ke);O.setFromPoints(wn.getPoints(23)),A.computeLineDistances(),O.attributes.position.needsUpdate=!0,W.position.set(Ke.x,.05,Ke.z),W.material.opacity=.35+X.chargeLevel*.5}const Ja=X.bobberLanded&&["fishing","bite"].includes(X.phase);j.forEach((Ke,Lt)=>{if(Ke.visible=Ja,Ja){const gn=(le*.48+Lt/3)%1,wn=.4+gn*5;Ke.scale.set(wn,wn,wn),Ke.material.opacity=(1-gn)*.3,Ke.position.set(k.current.x,.01,k.current.z)}});const Rs=X.particles,Qa=Math.min(Rs.length,300);for(let Ke=0;Ke<300;Ke++)if(Ke<Qa){const Lt=Rs[Ke],gn=Lt.life/Lt.maxLife;K[Ke*3]=Lt.x,K[Ke*3+1]=Lt.y,K[Ke*3+2]=Lt.z,Ee[Ke*3]=Lt.r*gn,Ee[Ke*3+1]=Lt.g*gn,Ee[Ke*3+2]=Lt.b*gn,De[Ke]=Lt.sz*(Lt.type==="firefly"?2.5:1)}else K[Ke*3]=9999,K[Ke*3+1]=9999,K[Ke*3+2]=9999;if(be.attributes.position.needsUpdate=!0,be.attributes.color.needsUpdate=!0,be.attributes.size.needsUpdate=!0,qe.visible=Qa>0,lt.forEach((Ke,Lt)=>{Ke.position.x+=Math.sin(le*.08+Lt*1.1)*.003,Ke.material.opacity=.03+Math.sin(le*.12+Lt)*.012}),ie.enabled=!Ye,Ye){const Ke=_.current.clone().add(new G(0,1.72,0));ut.position.copy(Ke),ut.rotation.order="YXZ",ut.rotation.set(R.current,M.current,0),ut.position.add(new G(0,0,-.08).applyEuler(ut.rotation))}else X.shakeAmt>.5&&(ut.position.x+=(Math.random()-.5)*X.shakeAmt*.018,ut.position.z+=(Math.random()-.5)*X.shakeAmt*.018),ie.update();if(p.current){const Ke=new G;ut.getWorldDirection(Ke);const Lt=Math.atan2(Ke.x,-Ke.z);p.current.style.transform=`rotate(${-Lt}rad)`}if(h.current){const Ke=ie.getAzimuthalAngle(),Lt=ie.getPolarAngle(),gn=Math.sin(Ke)*12,wn=(Lt-.55*Math.PI)*8;h.current.style.backgroundPosition=`${50-gn}% ${50-wn}%`}We.render(pt,ut)},[Ye,se.fov,se.shadows,se.viewDistance,se.qualityPreset,se.resolution,se.antiAliasing]),Pn=Ue.useCallback(I=>{const X=e.current;if(!X)return null;const{renderer:le,camera:We,raycaster:pt,castPlane:ut}=X,ie=le.domElement.getBoundingClientRect(),de=(I.clientX-ie.left)/ie.width*2-1,Re=-((I.clientY-ie.top)/ie.height)*2+1;pt.setFromCamera(new Xe(de,Re),We);const Le=new G;return pt.ray.intersectPlane(ut,Le)?(Le.x=Math.max(Ig,Math.min(Ug,Le.x)),Le.z=Math.max(Fg,Math.min(8,Le.z)),Le.y=0,Le):null},[]),Vi=Ue.useCallback(I=>{var We,pt,ut,ie,de,Re,Le,A;if((We=s.current)==null?void 0:We.contains(I.target)){const O=I.currentTarget;O.setPointerCapture&&O.setPointerCapture(I.pointerId)}if(Ye&&I.button===2){I.preventDefault(),S.current=!0,x.current=!0;return}if(Ye&&I.button===0){const O=(pt=e.current)==null?void 0:pt.renderer.domElement;if(ge||q||Ot||nn||B==="reeling"||B==="caught"||B==="snapping"||B==="developing"){x.current=!1,S.current=!1,O&&(O.style.cursor=""),document.body.style.cursor="";return}O&&document.pointerLockElement!==O&&((ut=O.requestPointerLock)==null||ut.call(O)),x.current=!0;const j=Ye&&x.current;O&&(O.style.cursor=j?"none":""),document.body.style.cursor=j?"none":""}if(I.button!==0)return;Se();const le=t.current;if(le.mouseDown=!0,le.phase==="reeling"&&((ie=s.current)!=null&&ie.contains(I.target))){const O=((de=le.currentCreature)==null?void 0:de.rarity)==="legendary"?.14:((Re=le.currentCreature)==null?void 0:Re.rarity)==="rare"?.12:.1;le.reelMeter=Math.min(1,le.reelMeter+O),ne.current=Math.min(1,ne.current+O*.95)}if(le.phase==="idle"){const O=e.current;if(O){const j=O.renderer.domElement.getBoundingClientRect(),K=(I.clientX-j.left)/j.width*2-1,Ee=-((I.clientY-j.top)/j.height)*2+1;if(O.raycaster.setFromCamera(new Xe(K,Ee),O.camera),O.raycaster.intersectObjects([O.easterEggTarget],!0).length>0){Oe(be=>be+1e3),Ge(O.easterEggTarget.position.x,O.easterEggTarget.position.y+2.2,O.easterEggTarget.position.z,"+1000 coins","#f4d05c"),(Le=r.current)==null||Le.playSuccess();return}}const W=Pn(I);if(!W)return;if(Xc(W.x,W.z))b.current.copy(W),N.current.copy(W),le.phase="charging",le.chargeLevel=0,le.chargeStartTime=le.time,H("charging");else{const j=W.x- -7.2,K=W.z-3;if(Math.sqrt(j*j+K*K)<2.5)It(!0);else if(tb(W.x,W.z,.35)){const Ee=nb(W.x,W.z);g.current.set(Ee.x,.32,Ee.z),D.current=!0}}}if(le.phase==="bite"){const O=Je.has("lucky_lure")||Je.has("ancient_rod"),W=HE(O,Je.has("ancient_rod"));le.phase="reeling",le.currentCreature=W,le.currentSizeCm=parseFloat((Math.random()*44+5).toFixed(1));const j=Je.has("bigger_net")?.05:0,K=(W.rarity==="legendary"?.1:W.rarity==="rare"?.15:.24)+j+(se.fishingAssist?.08:0);le.reelMeter=.5,le.reelTarget=.22+Math.random()*.56,le.reelTargetSize=K,le.reelHoldTime=0,ne.current=.5,je.current=le.reelTarget,(A=r.current)==null||A.playReel(),H("reeling"),vt(null)}},[Se,Pn,Je,Ye,ge,q,Ot,nn,B]),Pi=Ue.useCallback(I=>{const X=t.current;if(Ye&&x.current&&!P.current&&Ut(I.movementX,I.movementY),X.phase==="charging"){const le=Pn(I);le&&(b.current.copy(le),N.current.copy(Tt()))}},[Ye,Ut,Pn,Tt]),ii=Ue.useCallback(I=>{var le;if(I.button===2&&Ye){S.current=!1,x.current=P.current;return}if(I.button!==0&&I.button!==void 0)return;P.current||(x.current=!1);const X=t.current;if(X.mouseDown=!1,X.phase==="charging"){if(X.chargeLevel<.05){X.phase="idle",X.chargeLevel=0,H("idle");return}N.current.copy(Tt()),X.phase="casting",X.castAnimT=0,(le=r.current)==null||le.playCast(),H("casting")}},[Ye,Tt]);Ue.useEffect(()=>{const I=()=>{var ie;const pt=(ie=e.current)==null?void 0:ie.renderer.domElement,ut=Ye&&(P.current||x.current||S.current);pt&&(pt.style.cursor=ut?"none":""),document.body.style.cursor=ut?"none":""},X=()=>{var ut;const pt=(ut=e.current)==null?void 0:ut.renderer.domElement;P.current=document.pointerLockElement===pt,x.current=P.current||S.current,I()},le=pt=>{!Ye||!P.current||!x.current||Ut(pt.movementX,pt.movementY)},We=pt=>{var ie;if(pt.button!==0)return;const ut=t.current;if(ut.mouseDown&&(ut.mouseDown=!1,ut.phase==="charging")){if(ut.chargeLevel<.05){ut.phase="idle",ut.chargeLevel=0,H("idle");return}N.current.copy(Tt()),ut.phase="casting",ut.castAnimT=0,(ie=r.current)==null||ie.playCast(),H("casting")}};return document.addEventListener("mousemove",le),document.addEventListener("pointerlockchange",X),document.addEventListener("pointerlockerror",X),window.addEventListener("pointerup",We),()=>{var ut,ie;document.removeEventListener("mousemove",le),document.removeEventListener("pointerlockchange",X),document.removeEventListener("pointerlockerror",X),window.removeEventListener("pointerup",We);const pt=(ut=e.current)==null?void 0:ut.renderer.domElement;pt&&(pt.style.cursor=""),document.body.style.cursor="",document.pointerLockElement===pt&&((ie=document.exitPointerLock)==null||ie.call(document))}},[Ut,Ye,Tt]),Ue.useEffect(()=>{const I=le=>{var ut;const We=t.current;if(le.target instanceof HTMLInputElement||le.target instanceof HTMLTextAreaElement)return;if(le.key==="j"||le.key==="J"){he(ie=>!ie);return}if(le.key==="b"||le.key==="B"){Z(ie=>!ie);return}if(le.key==="Escape"){nn||Ot||qt||q?(Pt(!1),Z(!1),It(!1),he(!1)):(Se(),Pt(!0));return}if(le.key==="h"||le.key==="H"){E(ie=>!ie);return}if(le.key==="F2"){le.preventDefault();const ie=(ut=e.current)==null?void 0:ut.renderer.domElement;if(ie){const de=document.createElement("a");de.download=`film-n-fin-${Date.now()}.png`,de.href=ie.toDataURL("image/png"),de.click()}return}if(le.key==="Shift"){U.current=!0;return}if(le.key===" "&&We.phase==="idle"){le.preventDefault(),Se(),We.mouseDown=!0;const ie=new G(0,0,-5);b.current.copy(ie),N.current.copy(ie),We.phase="charging",We.chargeLevel=0,We.chargeStartTime=We.time,H("charging");return}(We.phase==="idle"||We.phase==="charging"||We.phase==="casting"||We.phase==="fishing"||We.phase==="bite")&&((le.key==="w"||le.key==="W"||le.code==="KeyW")&&(T.current.forward=!0),(le.key==="s"||le.key==="S"||le.code==="KeyS")&&(T.current.back=!0),(le.key==="a"||le.key==="A"||le.code==="KeyA")&&(T.current.left=!0),(le.key==="d"||le.key==="D"||le.code==="KeyD")&&(T.current.right=!0))},X=le=>{var We;if(le.key==="Shift"){U.current=!1;return}if(le.key===" "&&t.current.phase==="charging"){le.preventDefault();const pt=t.current;pt.mouseDown=!1,pt.chargeLevel>=.05&&(N.current.copy(Tt()),pt.phase="casting",pt.castAnimT=0,(We=r.current)==null||We.playCast(),H("casting"));return}(le.key==="w"||le.key==="W"||le.code==="KeyW")&&(T.current.forward=!1),(le.key==="s"||le.key==="S"||le.code==="KeyS")&&(T.current.back=!1),(le.key==="a"||le.key==="A"||le.code==="KeyA")&&(T.current.left=!1),(le.key==="d"||le.key==="D"||le.code==="KeyD")&&(T.current.right=!1)};return window.addEventListener("keydown",I),window.addEventListener("keyup",X),()=>{window.removeEventListener("keydown",I),window.removeEventListener("keyup",X)}},[Se,Tt,nn,Ot,qt,q]),Ue.useEffect(()=>{var le,We;const I=(le=e.current)==null?void 0:le.renderer.domElement;(ge||q||Ot||nn||B==="reeling"||B==="caught"||B==="snapping"||B==="developing")&&(P.current=!1,x.current=!1,S.current=!1,I&&(I.style.cursor=""),document.body.style.cursor="",document.pointerLockElement===I&&((We=document.exitPointerLock)==null||We.call(document)))},[ge,q,Ot,nn,B]);const Yr=Ue.useCallback(()=>{var X;const I=t.current;I.phase==="caught"&&(I.phase="snapping",I.snapTriggered=!1,I.flashAlpha=0,I.shakeAmt=20,(X=r.current)==null||X.playShutter(),H("snapping"))},[]),rr=Ue.useCallback(()=>{var X;const I=t.current;I.phase==="caught"&&(I.phase="idle",I.currentCreature=null,I.currentSizeCm=0,I.bobberLanded=!1,I.reelMeter=.5,I.reelTarget=.5,I.reelTargetSize=.22,I.reelHoldTime=0,ot(null),Te(0),H("idle"),Ge(Qt.x,Qt.y+3,Qt.z,"Released","#8fd2ff"),(X=r.current)==null||X.playMiss())},[Ge]),Hi=Ue.useCallback(()=>{if(!_e)return;const I=t.current;te(le=>[{creature:_e.creature,sizeCm:_e.sizeCm,photoUrl:_e.url,id:Date.now(),slot:null,stickers:[]},...le]);const X=GE[_e.creature.rarity];Oe(le=>le+X),Ge(Qt.x,Qt.y+3.5,Qt.z,`+${X}🪙`,xs[_e.creature.rarity]),I.phase="idle",I.currentCreature=null,I.bobberLanded=!1,H("idle"),$e(null)},[_e,Ge]);Ue.useEffect(()=>{if(!(typeof window>"u")){try{const I=window.localStorage.getItem(vf);if(I){const X=JSON.parse(I);te(X.photos||[]),Oe(X.fishCoins||0),Be(new Set(X.ownedItems||[])),X.settings&&(Ve(le=>({...le,...X.settings})),gt(!!X.settings.firstPerson))}}catch{}ke(!0)}},[]),Ue.useEffect(()=>{!$||!se.autoSave||ze()},[$,se.autoSave,ze]),Ue.useEffect(()=>{var I;r.current&&r.current.setVolumes({master:se.master,music:se.music,sfx:se.sfx,ambience:se.ambience}),(I=r.current)==null||I.setWaterSounds(se.waterSounds)},[se]),Ue.useEffect(()=>{const I=s.current;if(!I)return;const X=rb(I);e.current=X;const le=()=>{X.renderer.setSize(window.innerWidth,window.innerHeight),X.camera.aspect=window.innerWidth/window.innerHeight,X.camera.updateProjectionMatrix()};window.addEventListener("resize",le);const We=pt=>{const ut=Math.min((pt-l.current)/1e3,.05);l.current=pt,an(ut),On(),a.current=requestAnimationFrame(We)};return a.current=requestAnimationFrame(We),()=>{cancelAnimationFrame(a.current),window.removeEventListener("resize",le),X.controls.dispose(),X.renderer.dispose(),I.removeChild(X.renderer.domElement)}},[an,On]);const Sn=I=>{var X;St?(te(le=>le.map(We=>We.id===I?{...We,stickers:[...We.stickers,{emoji:St,x:40+Math.random()*40,y:40+Math.random()*40,angle:(Math.random()-.5)*40}]}:We)),(X=r.current)==null||X.playSticker(),tn(null)):Jt(le=>le===I?null:I)},Gi=I=>{Kt!==null&&(te(X=>X.map(le=>le.id===Kt?{...le,slot:I}:le.slot===I?{...le,slot:null}:le)),Jt(null))},sr=mh.map(I=>({creature:I,caught:xe.find(X=>X.creature.id===I.id)}));return w.jsxs("div",{className:`sp-root ${F?"":"sp-hud-hidden"}`,onPointerDown:Vi,onPointerMove:Pi,onPointerUp:ii,onPointerCancel:ii,onPointerLeave:I=>{t.current.phase==="charging"?(t.current.mouseDown=!1,t.current.phase="idle",t.current.chargeLevel=0,H("idle")):t.current.mouseDown&&ii(I)},style:{cursor:B==="idle"?"crosshair":B==="charging"?"grabbing":"default"},tabIndex:0,children:[ge&&w.jsx("div",{className:"sp-title-overlay",style:{position:"absolute",inset:0,zIndex:60},children:w.jsx(BE,{onStart:()=>{Pe(!1),Se()},onOptions:()=>{Pe(!1),oe("audio"),Pt(!0)},onResetProgress:()=>{ye(!0)}})}),Ie&&w.jsx("div",{className:"sp-overlay",style:{zIndex:70},children:w.jsxs("div",{className:"sp-confirm-dialog",children:[w.jsx("div",{className:"sp-confirm-title",children:"Reset All Progress?"}),w.jsx("div",{className:"sp-confirm-message",children:"This will permanently delete all your photos, coins, and settings. This cannot be undone."}),w.jsxs("div",{className:"sp-confirm-actions",children:[w.jsx("button",{className:"sp-confirm-btn sp-confirm-btn-cancel",onClick:()=>ye(!1),children:"Cancel"}),w.jsx("button",{className:"sp-confirm-btn sp-confirm-btn-danger",onClick:()=>{window.localStorage.removeItem(vf),window.location.reload()},children:"Reset"})]})]})}),w.jsx("div",{ref:d,className:"sp-sky"}),w.jsx("div",{ref:h,className:"sp-stars"}),w.jsx("div",{ref:s,className:"sp-3d"}),w.jsx("div",{className:"sp-flash",style:{opacity:ve}}),ct.map((I,X)=>w.jsx("div",{className:"sp-float-text",style:{left:I.sx,top:I.sy,color:I.color,opacity:Math.min(1,I.life/I.maxLife*2.5)*I.scale,transform:`translate(-50%,-50%) scale(${I.scale})`},children:I.text},X)),Gt&&w.jsx("div",{className:"sp-bite-bubble",style:{left:Gt.x,top:Gt.y-55},children:w.jsx("span",{className:"sp-bite-inner",children:"!"})}),Ot&&w.jsx("div",{className:"sp-sleep-overlay",onClick:()=>Z(!1),onPointerDown:I=>I.stopPropagation(),children:w.jsxs("div",{className:"sp-store-panel sp-hud-box",onClick:I=>I.stopPropagation(),onPointerDown:I=>I.stopPropagation(),children:[w.jsx("div",{className:"sp-sleep-title",children:"🏪 POND SHOP"}),w.jsxs("div",{className:"sp-store-balance",children:["🪙 ",Me," coins"]}),w.jsx("div",{className:"sp-store-grid",children:WE.map(I=>{const X=Je.has(I.id),le=Me>=I.cost;return w.jsxs("div",{className:`sp-store-item${X?" sp-store-owned":""}`,children:[w.jsx("div",{className:"sp-store-icon",children:I.icon}),w.jsxs("div",{className:"sp-store-info",children:[w.jsx("div",{className:"sp-store-name",children:I.name}),w.jsx("div",{className:"sp-store-desc",children:I.desc})]}),w.jsx("button",{className:"sp-store-buy",disabled:X||!le,onClick:()=>{X||!le||(Oe(We=>We-I.cost),Be(We=>new Set([...We,I.id])))},children:X?"OWNED":`🪙${I.cost}`})]},I.id)})}),w.jsx("button",{className:"sp-sleep-close",onClick:()=>Z(!1),children:"CLOSE"})]})}),nn&&w.jsx("div",{className:"sp-sleep-overlay",onClick:()=>Pt(!1),onPointerDown:I=>I.stopPropagation(),children:w.jsxs("div",{className:"sp-settings-panel sp-hud-box",onClick:I=>I.stopPropagation(),onPointerDown:I=>I.stopPropagation(),children:[w.jsxs("div",{className:"sp-settings-header",children:[w.jsx("div",{className:"sp-settings-title",children:"☀ OPTIONS"}),w.jsx("button",{className:"sp-settings-close",onClick:()=>Pt(!1),"aria-label":"Close options",children:"×"})]}),w.jsx("div",{className:"sp-settings-tabs",children:[{id:"audio",icon:"♫",label:"AUDIO"},{id:"graphics",icon:"▣",label:"GRAPHICS"},{id:"gameplay",icon:"◔",label:"GAMEPLAY"},{id:"controls",icon:"⌨",label:"CONTROLS"},{id:"more",icon:"⋯",label:"MORE"}].map(I=>w.jsxs("button",{className:`sp-settings-tab ${ee===I.id?"sp-settings-tab-active":""}`,onClick:()=>oe(I.id),children:[w.jsx("span",{className:"sp-settings-tab-icon",children:I.icon}),w.jsx("span",{children:I.label})]},I.id))}),w.jsxs("div",{className:"sp-settings-content",children:[ee==="audio"&&w.jsxs("div",{className:"sp-settings-page",children:[w.jsx("div",{className:"sp-settings-section-title",children:"VOLUME"}),[{key:"master",label:"Master",hint:"overall mix"},{key:"music",label:"Music",hint:"background tracks"},{key:"sfx",label:"SFX",hint:"casting, reeling, catches"},{key:"ambience",label:"Ambience",hint:"wind, birds, crickets"}].map(I=>w.jsxs("div",{className:"sp-settings-form-row",children:[w.jsxs("div",{className:"sp-settings-form-label-wrap",children:[w.jsx("div",{className:"sp-settings-form-label",children:I.label}),w.jsx("div",{className:"sp-settings-form-hint",children:I.hint})]}),w.jsxs("div",{className:"sp-settings-form-value",children:[Math.round(se[I.key]*100),"%"]}),w.jsx("input",{className:"sp-settings-range",type:"range",min:"0",max:"1",step:"0.01",value:se[I.key],onChange:X=>Ve(le=>({...le,[I.key]:parseFloat(X.target.value)}))})]},I.key)),w.jsxs("div",{className:"sp-settings-card",children:[w.jsxs("div",{className:"sp-settings-card-row",children:[w.jsxs("div",{className:"sp-settings-form-label-wrap",children:[w.jsx("div",{className:"sp-settings-form-label",children:"Water Sounds"}),w.jsx("div",{className:"sp-settings-form-hint",children:"ripples, splashes, rain"})]}),w.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${se.waterSounds?"sp-settings-toggle-btn-on":""}`,"aria-pressed":se.waterSounds,onClick:()=>Ve(I=>({...I,waterSounds:!I.waterSounds})),children:[w.jsx("span",{className:"sp-settings-toggle-track"}),w.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),w.jsx("div",{className:"sp-settings-eq",children:Array.from({length:20},(I,X)=>(Math.sin(X*.68)+1.2)/2).map((I,X)=>w.jsx("span",{className:"sp-settings-eq-bar",style:{height:`${Math.max(8,I*34)}px`}},X))})]})]}),ee==="graphics"&&w.jsxs("div",{className:"sp-settings-page",children:[w.jsx("div",{className:"sp-settings-section-title",children:"DISPLAY"}),w.jsxs("div",{className:"sp-settings-form-row compact",children:[w.jsx("div",{className:"sp-settings-form-label-wrap",children:w.jsx("div",{className:"sp-settings-form-label",children:"Resolution"})}),w.jsxs("div",{className:"sp-settings-resolution-picker",children:[w.jsx("button",{className:"sp-settings-step-btn",onClick:()=>Ve(I=>({...I,resolution:I.resolution==="1280x720"?"1920x1080":"1280x720"})),children:"‹"}),w.jsx("div",{className:"sp-settings-resolution-value",children:se.resolution}),w.jsx("button",{className:"sp-settings-step-btn",onClick:()=>Ve(I=>({...I,resolution:I.resolution==="1920x1080"?"1280x720":"1920x1080"})),children:"›"})]})]}),w.jsxs("div",{className:"sp-settings-form-row compact",children:[w.jsxs("div",{className:"sp-settings-form-label-wrap",children:[w.jsx("div",{className:"sp-settings-form-label",children:"Quality"}),w.jsx("div",{className:"sp-settings-form-hint",children:"overall preset"})]}),w.jsxs("div",{className:"sp-settings-resolution-picker",children:[w.jsx("button",{className:"sp-settings-step-btn",onClick:()=>Ve(I=>({...I,qualityPreset:I.qualityPreset==="Low"?"Medium":I.qualityPreset==="Medium"?"High":I.qualityPreset==="High"?"Ultra":"Low"})),children:"‹"}),w.jsx("div",{className:"sp-settings-resolution-value",children:se.qualityPreset}),w.jsx("button",{className:"sp-settings-step-btn",onClick:()=>Ve(I=>({...I,qualityPreset:I.qualityPreset==="Low"?"Medium":I.qualityPreset==="Medium"?"High":I.qualityPreset==="High"?"Ultra":"Low"})),children:"›"})]})]}),w.jsxs("div",{className:"sp-settings-card",children:[w.jsxs("div",{className:"sp-settings-card-row",children:[w.jsxs("div",{className:"sp-settings-form-label-wrap",children:[w.jsx("div",{className:"sp-settings-form-label",children:"VSync"}),w.jsx("div",{className:"sp-settings-form-hint",children:"eliminates screen tearing"})]}),w.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${se.vSync?"sp-settings-toggle-btn-on":""}`,"aria-pressed":se.vSync,onClick:()=>Ve(I=>({...I,vSync:!I.vSync})),children:[w.jsx("span",{className:"sp-settings-toggle-track"}),w.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),w.jsxs("div",{className:"sp-settings-card-row",children:[w.jsxs("div",{className:"sp-settings-form-label-wrap",children:[w.jsx("div",{className:"sp-settings-form-label",children:"Shadows"}),w.jsx("div",{className:"sp-settings-form-hint",children:"dynamic shadow casting"})]}),w.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${se.shadows?"sp-settings-toggle-btn-on":""}`,"aria-pressed":se.shadows,onClick:()=>Ve(I=>({...I,shadows:!I.shadows})),children:[w.jsx("span",{className:"sp-settings-toggle-track"}),w.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),w.jsxs("div",{className:"sp-settings-card-row",children:[w.jsxs("div",{className:"sp-settings-form-label-wrap",children:[w.jsx("div",{className:"sp-settings-form-label",children:"Anti-Aliasing"}),w.jsx("div",{className:"sp-settings-form-hint",children:"smooth edges"})]}),w.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${se.antiAliasing?"sp-settings-toggle-btn-on":""}`,"aria-pressed":se.antiAliasing,onClick:()=>Ve(I=>({...I,antiAliasing:!I.antiAliasing})),children:[w.jsx("span",{className:"sp-settings-toggle-track"}),w.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),w.jsxs("div",{className:"sp-settings-form-row",children:[w.jsxs("div",{className:"sp-settings-form-label-wrap",children:[w.jsx("div",{className:"sp-settings-form-label",children:"View Distance"}),w.jsx("div",{className:"sp-settings-form-hint",children:"how far the forest renders"})]}),w.jsxs("div",{className:"sp-settings-form-value",children:[Math.round(se.viewDistance*100),"%"]}),w.jsx("input",{className:"sp-settings-range",type:"range",min:"0",max:"1",step:"0.01",value:se.viewDistance,onChange:I=>Ve(X=>({...X,viewDistance:parseFloat(I.target.value)}))})]}),w.jsxs("div",{className:"sp-settings-form-row",children:[w.jsx("div",{className:"sp-settings-form-label-wrap",children:w.jsx("div",{className:"sp-settings-form-label",children:"FOV"})}),w.jsx("div",{className:"sp-settings-form-value",children:Math.round(se.fov)}),w.jsx("input",{className:"sp-settings-range",type:"range",min:"50",max:"90",step:"1",value:se.fov,onChange:I=>Ve(X=>({...X,fov:parseInt(I.target.value)}))})]}),w.jsxs("div",{className:"sp-settings-form-row",children:[w.jsxs("div",{className:"sp-settings-form-label-wrap",children:[w.jsx("div",{className:"sp-settings-form-label",children:"Compass Size"}),w.jsx("div",{className:"sp-settings-form-hint",children:"resize the navigation dial"})]}),w.jsxs("div",{className:"sp-settings-form-value",children:[Math.round(se.compassScale*100),"%"]}),w.jsx("input",{className:"sp-settings-range",type:"range",min:"0.6",max:"1.2",step:"0.05",value:se.compassScale,onChange:I=>Ve(X=>({...X,compassScale:parseFloat(I.target.value)}))})]})]})]}),ee==="gameplay"&&w.jsxs("div",{className:"sp-settings-page",children:[w.jsx("div",{className:"sp-settings-section-title",children:"CAMERA"}),w.jsxs("div",{className:"sp-settings-card",children:[w.jsxs("div",{className:"sp-settings-card-row",children:[w.jsxs("div",{className:"sp-settings-form-label-wrap",children:[w.jsx("div",{className:"sp-settings-form-label",children:"First Person"}),w.jsx("div",{className:"sp-settings-form-hint",children:"immersive first-person view"})]}),w.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${Ye?"sp-settings-toggle-btn-on":""}`,"aria-pressed":Ye,onClick:()=>{gt(I=>!I),Ve(I=>({...I,firstPerson:!I.firstPerson}))},children:[w.jsx("span",{className:"sp-settings-toggle-track"}),w.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),w.jsxs("div",{className:"sp-settings-card-row",children:[w.jsxs("div",{className:"sp-settings-form-label-wrap",children:[w.jsx("div",{className:"sp-settings-form-label",children:"Invert Y-Axis"}),w.jsx("div",{className:"sp-settings-form-hint",children:"flip vertical camera controls"})]}),w.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${se.invertLook?"sp-settings-toggle-btn-on":""}`,"aria-pressed":se.invertLook,onClick:()=>Ve(I=>({...I,invertLook:!I.invertLook})),children:[w.jsx("span",{className:"sp-settings-toggle-track"}),w.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),w.jsxs("div",{className:"sp-settings-form-row",children:[w.jsx("div",{className:"sp-settings-form-label-wrap",children:w.jsx("div",{className:"sp-settings-form-label",children:"Camera Sensitivity"})}),w.jsxs("div",{className:"sp-settings-form-value",children:[Math.round(se.cameraSensitivity*100),"%"]}),w.jsx("input",{className:"sp-settings-range",type:"range",min:"0",max:"1",step:"0.01",value:se.cameraSensitivity,onChange:I=>Ve(X=>({...X,cameraSensitivity:parseFloat(I.target.value)}))})]})]}),w.jsx("div",{className:"sp-settings-section-title",children:"FISHING"}),w.jsxs("div",{className:"sp-settings-card",children:[w.jsxs("div",{className:"sp-settings-card-row",children:[w.jsxs("div",{className:"sp-settings-form-label-wrap",children:[w.jsx("div",{className:"sp-settings-form-label",children:"Fishing Assist"}),w.jsx("div",{className:"sp-settings-form-hint",children:"easier bite timing window"})]}),w.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${se.fishingAssist?"sp-settings-toggle-btn-on":""}`,"aria-pressed":se.fishingAssist,onClick:()=>Ve(I=>({...I,fishingAssist:!I.fishingAssist})),children:[w.jsx("span",{className:"sp-settings-toggle-track"}),w.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),w.jsxs("div",{className:"sp-settings-card-row",children:[w.jsxs("div",{className:"sp-settings-form-label-wrap",children:[w.jsx("div",{className:"sp-settings-form-label",children:"Bobber Indicator"}),w.jsx("div",{className:"sp-settings-form-hint",children:"highlight bobber when fish bites"})]}),w.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${se.bobberIndicator?"sp-settings-toggle-btn-on":""}`,"aria-pressed":se.bobberIndicator,onClick:()=>Ve(I=>({...I,bobberIndicator:!I.bobberIndicator})),children:[w.jsx("span",{className:"sp-settings-toggle-track"}),w.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),w.jsxs("div",{className:"sp-settings-form-row",children:[w.jsx("div",{className:"sp-settings-form-label-wrap",children:w.jsx("div",{className:"sp-settings-form-label",children:"Default Cast Strength"})}),w.jsxs("div",{className:"sp-settings-form-value",children:[Math.round(se.defaultCastStrength*100),"%"]}),w.jsx("input",{className:"sp-settings-range",type:"range",min:"0",max:"1",step:"0.01",value:se.defaultCastStrength,onChange:I=>Ve(X=>({...X,defaultCastStrength:parseFloat(I.target.value)}))})]})]}),w.jsx("div",{className:"sp-settings-section-title",children:"GENERAL"}),w.jsxs("div",{className:"sp-settings-card",children:[w.jsxs("div",{className:"sp-settings-card-row",children:[w.jsx("div",{className:"sp-settings-form-label-wrap",children:w.jsx("div",{className:"sp-settings-form-label",children:"Auto-Save"})}),w.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${se.autoSave?"sp-settings-toggle-btn-on":""}`,"aria-pressed":se.autoSave,onClick:()=>Ve(I=>({...I,autoSave:!I.autoSave})),children:[w.jsx("span",{className:"sp-settings-toggle-track"}),w.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),w.jsxs("div",{className:"sp-settings-card-row",children:[w.jsx("div",{className:"sp-settings-form-label-wrap",children:w.jsx("div",{className:"sp-settings-form-label",children:"Tutorial Hints"})}),w.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${se.tutorialHints?"sp-settings-toggle-btn-on":""}`,"aria-pressed":se.tutorialHints,onClick:()=>Ve(I=>({...I,tutorialHints:!I.tutorialHints})),children:[w.jsx("span",{className:"sp-settings-toggle-track"}),w.jsx("span",{className:"sp-settings-toggle-knob"})]})]})]})]}),ee==="controls"&&w.jsxs("div",{className:"sp-settings-page",children:[w.jsx("div",{className:"sp-settings-section-title",children:"CONTROLLER"}),w.jsxs("div",{className:"sp-settings-card",children:[w.jsxs("div",{className:"sp-settings-card-row",children:[w.jsxs("div",{className:"sp-settings-form-label-wrap",children:[w.jsx("div",{className:"sp-settings-form-label",children:"Vibration"}),w.jsx("div",{className:"sp-settings-form-hint",children:"haptic feedback on catches"})]}),w.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${se.vibration?"sp-settings-toggle-btn-on":""}`,"aria-pressed":se.vibration,onClick:()=>Ve(I=>({...I,vibration:!I.vibration})),children:[w.jsx("span",{className:"sp-settings-toggle-track"}),w.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),w.jsxs("div",{className:"sp-settings-card-row",children:[w.jsxs("div",{className:"sp-settings-form-label-wrap",children:[w.jsx("div",{className:"sp-settings-form-label",children:"Hold to Reel"}),w.jsx("div",{className:"sp-settings-form-hint",children:"hold button instead of mash"})]}),w.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${se.holdToReel?"sp-settings-toggle-btn-on":""}`,"aria-pressed":se.holdToReel,onClick:()=>Ve(I=>({...I,holdToReel:!I.holdToReel})),children:[w.jsx("span",{className:"sp-settings-toggle-track"}),w.jsx("span",{className:"sp-settings-toggle-knob"})]})]})]}),w.jsx("div",{className:"sp-settings-section-title",children:"KEYBOARD BINDINGS"}),w.jsx("div",{className:"sp-settings-binding-list",children:[["Cast / Release","LMB / Space"],["Rotate Camera","RMB"],["Reel In","Hold LMB"],["Move","WASD"],["Sprint","Shift"],["Journal","J"],["Shop","B"],["Pause","Esc"],["Screenshot","F2"],["Toggle HUD","H"]].map(([I,X])=>w.jsxs("div",{className:"sp-settings-binding-row",children:[w.jsx("div",{className:"sp-settings-form-label",children:I}),w.jsx("div",{className:"sp-settings-binding-pill",children:X})]},I))})]}),ee==="more"&&w.jsxs("div",{className:"sp-settings-page sp-settings-more-page",children:[w.jsx("div",{className:"sp-settings-section-title",children:"GAME"}),w.jsxs("div",{className:"sp-settings-more-actions",children:[w.jsxs("button",{className:"sp-settings-action-btn",onClick:()=>{ze(),Pt(!1)},children:[w.jsx("span",{className:"sp-settings-action-icon",children:"↓"}),w.jsxs("span",{className:"sp-settings-action-copy",children:[w.jsx("strong",{children:"Save"}),w.jsx("small",{children:"Save your current progress"})]})]}),w.jsxs("button",{className:"sp-settings-action-btn sp-settings-action-danger",onClick:()=>{Pt(!1),Pe(!0)},children:[w.jsx("span",{className:"sp-settings-action-icon",children:"⌂"}),w.jsxs("span",{className:"sp-settings-action-copy",children:[w.jsx("strong",{children:"Return to Main Menu"}),w.jsx("small",{children:"Leave the pond and return to Film 'n Fin"})]})]})]})]})]})]})}),qt&&w.jsx("div",{className:"sp-sleep-overlay",onClick:()=>It(!1),onPointerDown:I=>I.stopPropagation(),children:w.jsxs("div",{className:"sp-sleep-panel sp-hud-box",onClick:I=>I.stopPropagation(),onPointerDown:I=>I.stopPropagation(),children:[w.jsx("div",{className:"sp-sleep-title",children:"REST AT TENT"}),w.jsx("div",{className:"sp-sleep-subtitle",children:"Skip to time of day..."}),[{label:"🌙 MIDNIGHT",icon:"🌙",t:0},{label:"🌅 DAWN",icon:"🌅",t:.25},{label:"☀️ MORNING",icon:"☀️",t:.38},{label:"🌤 NOON",icon:"🌤",t:.5},{label:"🌇 DUSK",icon:"🌇",t:.75}].map(I=>w.jsx("button",{className:"sp-sleep-btn",onClick:()=>{v.current=I.t-t.current.time/1200%1,v.current<0&&(v.current+=1),It(!1)},children:I.label},I.label)),w.jsx("button",{className:"sp-sleep-close",onClick:()=>It(!1),children:"CANCEL"})]})}),B==="charging"&&w.jsxs("div",{className:"sp-charge-wrap sp-hud-box",children:[w.jsx("div",{className:"sp-charge-label",children:"CAST POWER"}),w.jsxs("div",{className:"sp-charge-bar",children:[w.jsx("div",{className:"sp-charge-fill",style:{width:`${Q*100}%`,background:Q<.45?"#508030":Q<.8?"#e09030":"#c83818"}}),w.jsx("div",{className:"sp-charge-shine"})]}),w.jsx("div",{className:"sp-charge-hint",children:"release to cast"})]}),B==="reeling"&&w.jsxs("div",{className:"sp-reel-wrap sp-hud-box",children:[w.jsx("div",{className:"sp-reel-label",children:"KEEP IN THE ZONE"}),w.jsxs("div",{className:"sp-reel-bar",children:[w.jsx("div",{className:"sp-reel-zone",style:{left:`${(fe.visTarget-fe.targetSize*.5)*100}%`,width:`${fe.targetSize*100}%`}}),w.jsx("div",{className:"sp-reel-ind",style:{left:`calc(${fe.visMeter*100}% - 8px)`}})]}),w.jsx("div",{className:"sp-hold-bar",children:w.jsx("div",{className:"sp-hold-fill",style:{width:`${fe.holdPct*100}%`}})}),w.jsx("div",{className:"sp-reel-hint",children:"Cursor drifts left; click to jump it right"})]}),(B==="caught"||B==="snapping")&&at&&w.jsx("div",{className:"sp-overlay",children:w.jsx("div",{className:"sp-vf-wrap",children:w.jsxs("div",{className:"sp-vf-camera-body",children:[w.jsxs("div",{className:"sp-vf",children:[w.jsx(sb,{creature:at,size:300}),["tl","tr","bl","br"].map(I=>w.jsx("div",{className:`sp-corner sp-corner-${I}`},I)),w.jsx("div",{className:"sp-ch-h"}),w.jsx("div",{className:"sp-ch-v"}),w.jsx("div",{className:"sp-vf-rarity",style:{color:xs[at.rarity]},children:VE[at.rarity]}),w.jsx("div",{className:"sp-vf-tag",style:{color:xs[at.rarity]},children:at.name.toUpperCase()})]}),w.jsxs("div",{className:"sp-vf-actions",children:[w.jsx("button",{className:"sp-snap-btn",onClick:I=>{I.stopPropagation(),Yr()},children:"📷 SNAP"}),w.jsx("button",{className:"sp-release-btn",onClick:I=>{I.stopPropagation(),rr()},children:"↺ RELEASE"})]}),w.jsxs("div",{className:"sp-vf-meta",children:[ue," cm"]})]})})}),B==="developing"&&_e&&w.jsx("div",{className:"sp-overlay sp-dev-bg",children:w.jsx(ab,{photoUrl:_e.url,creature:_e.creature,sizeCm:_e.sizeCm,rotation:_e.rotation,onDone:Hi})}),w.jsxs("div",{className:`sp-journal ${q?"sp-journal-open":""}`,children:[w.jsxs("div",{className:"sp-journal-header",children:[w.jsx("div",{className:"sp-jh-title",children:"Film 'n Fin"}),w.jsxs("div",{className:"sp-jh-sub",children:["Field Journal  ·  ",xe.length," catches  ·  🪙 ",Me," coins"]}),w.jsx("button",{className:"sp-store-btn sp-journal-store-btn",onClick:()=>Z(I=>!I),title:"Shop",children:"🏪 SHOP"})]}),w.jsxs("div",{className:"sp-journal-tabs",children:[w.jsx("button",{className:`sp-tab ${Dt===0?"sp-tab-active":""}`,onClick:()=>Rt(0),children:"Collection"}),w.jsx("button",{className:`sp-tab ${Dt===1?"sp-tab-active":""}`,onClick:()=>Rt(1),children:"Album"})]}),Dt===0&&w.jsxs("div",{className:"sp-page",children:[w.jsx("div",{className:"sp-page-title",children:"Species"}),sr.map(({creature:I,caught:X})=>w.jsxs("div",{className:`sp-cat-row ${X?"sp-cat-caught":""}`,children:[w.jsx("div",{className:"sp-check",style:{borderColor:xs[I.rarity],background:X?xs[I.rarity]:"transparent"},children:X?"✓":""}),w.jsx("div",{className:"sp-cname",style:{color:X?"#f0e0c0":"#b89572"},children:I.name}),w.jsx("div",{className:"sp-crar",style:{color:X?"#f0d080":"#c39a72"},children:I.rarity})]},I.id)),xe.length>0&&w.jsxs(w.Fragment,{children:[w.jsx("div",{className:"sp-page-title",style:{marginTop:18},children:"Photos"}),w.jsx("div",{className:"sp-loose-grid",children:xe.map(I=>w.jsxs("div",{className:`sp-loose-ph ${Kt===I.id?"sp-ph-sel":""}`,onClick:()=>Sn(I.id),children:[w.jsx("img",{src:I.photoUrl,alt:I.creature.name,className:"sp-loose-img"}),w.jsx("div",{className:"sp-ph-name",style:{color:xs[I.creature.rarity]},children:I.creature.name}),I.stickers.map((X,le)=>w.jsx("div",{className:"sp-sticker-on",style:{left:X.x+"%",top:X.y+"%",transform:`rotate(${X.angle}deg)`},children:X.emoji},le))]},I.id))})]}),xe.length===0&&w.jsx("div",{className:"sp-empty",children:"Cast your line to discover the creatures of Alpine Pond!"})]}),Dt===1&&w.jsxs("div",{className:"sp-page",children:[w.jsx("div",{className:"sp-page-title",children:"Scrapbook"}),w.jsx("div",{className:"sp-slots",children:Array.from({length:6},(I,X)=>{const le=xe.find(We=>We.slot===X);return w.jsx("div",{className:`sp-slot ${le?"sp-slot-full":""}${Kt!==null&&!le?" sp-slot-target":""}`,onClick:()=>Gi(X),children:le?w.jsxs("div",{className:"sp-slot-ph",onClick:We=>{We.stopPropagation(),Sn(le.id)},children:[w.jsx("img",{src:le.photoUrl,alt:"",style:{width:"100%",display:"block",borderRadius:"2px"}}),w.jsx("div",{className:"sp-slot-name",style:{color:xs[le.creature.rarity]},children:le.creature.name}),le.stickers.map((We,pt)=>w.jsx("div",{className:"sp-sticker-on",style:{left:We.x+"%",top:We.y+"%",transform:`rotate(${We.angle}deg)`},children:We.emoji},pt))]}):w.jsx("div",{className:"sp-slot-empty",children:Kt!==null?"↓ place here":`Slot ${X+1}`})},X)})}),w.jsx("div",{className:"sp-page-title",style:{marginTop:16},children:"Stickers"}),w.jsx("div",{className:"sp-sticker-hint",children:St?`placing ${St} — click a photo`:"select a sticker, then click a photo"}),w.jsx("div",{className:"sp-sticker-row",children:lb.map(I=>w.jsx("button",{className:`sp-sticker-btn ${St===I?"sp-sticker-on-btn":""}`,onClick:()=>{tn(X=>X===I?null:I),Se()},children:I},I))})]}),w.jsx("div",{className:"sp-journal-deco",children:"🍂 ⭐ 🌿"})]}),!ge&&w.jsxs(w.Fragment,{children:[w.jsxs("button",{className:`sp-jbtn ${q?"sp-jbtn-open":""}`,onClick:()=>{var I;he(X=>!X),(I=r.current)==null||I.playPageTurn(),Se()},title:"Field Journal",children:[w.jsx("span",{children:"📖"}),xe.length>0&&!q&&w.jsx("span",{className:"sp-jbadge",children:xe.length})]}),w.jsx("button",{className:`sp-settings-toggle ${q?"sp-settings-toggle-journal-open":""}`,onClick:()=>{Se(),Pt(!0)},title:"Settings",children:"⚙"}),w.jsx("div",{className:"sp-coin-hud sp-hud-box",onPointerDown:I=>I.stopPropagation(),children:w.jsxs("span",{className:"sp-coin-val",children:["🪙 ",Me]})}),w.jsxs("div",{className:"sp-compass sp-hud-box","aria-label":"Compass",style:{transform:`scale(${se.compassScale})`,transformOrigin:"top right"},children:[w.jsx("div",{className:"sp-compass-pointer"}),w.jsxs("div",{ref:p,className:"sp-compass-dial",children:[w.jsx("span",{className:"sp-compass-cardinal sp-compass-n",children:"N"}),w.jsx("span",{className:"sp-compass-cardinal sp-compass-e",children:"E"}),w.jsx("span",{className:"sp-compass-cardinal sp-compass-s",children:"S"}),w.jsx("span",{className:"sp-compass-cardinal sp-compass-w",children:"W"}),w.jsx("i",{className:"sp-compass-tick sp-compass-tick-1"}),w.jsx("i",{className:"sp-compass-tick sp-compass-tick-2"}),w.jsx("i",{className:"sp-compass-tick sp-compass-tick-3"}),w.jsx("i",{className:"sp-compass-tick sp-compass-tick-4"})]})]}),B=="idle"&&se.tutorialHints&&w.jsx("div",{className:"sp-hint",children:"Hold + aim at the water  ·  Release to cast  ·  Right-drag to rotate camera"}),w.jsx("div",{className:"sp-watermark",children:"FILM 'N FIN"})]}),w.jsx("style",{children:`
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
        .sp-confirm-dialog{ background:#2a1608; border:3px solid #c87828; border-radius:4px; padding:24px; max-width:320px; text-align:center; box-shadow:0 12px 50px rgba(0,0,0,0.95); }
        .sp-confirm-title{ font-family:'Press Start 2P',monospace; font-size:11px; color:#f0d080; margin-bottom:12px; letter-spacing:1px; }
        .sp-confirm-message{ font-family:'VT323',monospace; font-size:13px; color:#c9a880; margin-bottom:20px; line-height:1.5; }
        .sp-confirm-actions{ display:flex; gap:8px; justify-content:center; }
        .sp-confirm-btn{ padding:8px 14px; background:#3d2010; border:2px solid #c87828; border-radius:2px; color:#f0e0c0; font-family:'Press Start 2P',monospace; font-size:9px; cursor:pointer; letter-spacing:0.5px; transition:transform 0.1s,background 0.1s; pointer-events:all; }
        .sp-confirm-btn:hover{ background:#4e2c18; transform:scale(1.04); }
        .sp-confirm-btn-danger{ border-color:#c85030; }
        .sp-confirm-btn-danger:hover{ background:#5a2c18; }
        .sp-vf-wrap{ position:relative; z-index:57; display:flex; align-items:center; justify-content:center; animation:vfPop 0.4s cubic-bezier(0.34,1.56,0.64,1) both; }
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
        .sp-vf-actions{ display:flex; justify-content:center; gap:8px; margin-top:12px; }
        .sp-snap-btn, .sp-release-btn{ display:block; padding:10px 14px; background:#3d2010; border:3px solid #e8a030; border-radius:4px; color:#f0e0c0; font-family:'Press Start 2P',monospace; font-size:9px; cursor:pointer; letter-spacing:1px; transition:transform 0.1s,background 0.1s; pointer-events:all; }
        .sp-snap-btn:hover, .sp-release-btn:hover{ background:#4e2c18; transform:scale(1.04); }
        .sp-snap-btn:active, .sp-release-btn:active{ transform:scale(0.96); }
        .sp-release-btn{ border-color:#4a6a28; color:#cfe8a8; }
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
        .sp-jh-sub{ font-family:'VT323',monospace; font-size:17px; color:#c8a77f; margin-bottom:10px; }
        .sp-journal-store-btn{ display:block; margin:0 auto; font-family:'Press Start 2P',monospace; font-size:8px; padding:6px 10px; background:#3d2010; border:2px solid #c87828; border-radius:3px; color:#f0e0c0; cursor:pointer; transition:all 0.1s; }
        .sp-journal-store-btn:hover{ background:#4e2c18; border-color:#e8a030; }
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
      `})]})}c_.createRoot(document.getElementById("root")).render(w.jsx(cb,{}));
