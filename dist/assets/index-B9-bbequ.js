(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();var Fd={exports:{}},Xo={},Od={exports:{}},Ot={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var f0;function a_(){if(f0)return Ot;f0=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),_=Symbol.iterator;function m(H){return H===null||typeof H!="object"?null:(H=_&&H[_]||H["@@iterator"],typeof H=="function"?H:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,R={};function v(H,se,Ye){this.props=H,this.context=se,this.refs=R,this.updater=Ye||y}v.prototype.isReactComponent={},v.prototype.setState=function(H,se){if(typeof H!="object"&&typeof H!="function"&&H!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,H,se,"setState")},v.prototype.forceUpdate=function(H){this.updater.enqueueForceUpdate(this,H,"forceUpdate")};function M(){}M.prototype=v.prototype;function D(H,se,Ye){this.props=H,this.context=se,this.refs=R,this.updater=Ye||y}var U=D.prototype=new M;U.constructor=D,S(U,v.prototype),U.isPureReactComponent=!0;var A=Array.isArray,O=Object.prototype.hasOwnProperty,F={current:null},V={key:!0,ref:!0,__self:!0,__source:!0};function T(H,se,Ye){var nt,et={},pe=null,Ae=null;if(se!=null)for(nt in se.ref!==void 0&&(Ae=se.ref),se.key!==void 0&&(pe=""+se.key),se)O.call(se,nt)&&!V.hasOwnProperty(nt)&&(et[nt]=se[nt]);var Se=arguments.length-2;if(Se===1)et.children=Ye;else if(1<Se){for(var je=Array(Se),st=0;st<Se;st++)je[st]=arguments[st+2];et.children=je}if(H&&H.defaultProps)for(nt in Se=H.defaultProps,Se)et[nt]===void 0&&(et[nt]=Se[nt]);return{$$typeof:s,type:H,key:pe,ref:Ae,props:et,_owner:F.current}}function I(H,se){return{$$typeof:s,type:H.type,key:se,ref:H.ref,props:H.props,_owner:H._owner}}function Y(H){return typeof H=="object"&&H!==null&&H.$$typeof===s}function W(H){var se={"=":"=0",":":"=2"};return"$"+H.replace(/[=:]/g,function(Ye){return se[Ye]})}var K=/\/+/g;function ae(H,se){return typeof H=="object"&&H!==null&&H.key!=null?W(""+H.key):se.toString(36)}function ye(H,se,Ye,nt,et){var pe=typeof H;(pe==="undefined"||pe==="boolean")&&(H=null);var Ae=!1;if(H===null)Ae=!0;else switch(pe){case"string":case"number":Ae=!0;break;case"object":switch(H.$$typeof){case s:case e:Ae=!0}}if(Ae)return Ae=H,et=et(Ae),H=nt===""?"."+ae(Ae,0):nt,A(et)?(Ye="",H!=null&&(Ye=H.replace(K,"$&/")+"/"),ye(et,se,Ye,"",function(st){return st})):et!=null&&(Y(et)&&(et=I(et,Ye+(!et.key||Ae&&Ae.key===et.key?"":(""+et.key).replace(K,"$&/")+"/")+H)),se.push(et)),1;if(Ae=0,nt=nt===""?".":nt+":",A(H))for(var Se=0;Se<H.length;Se++){pe=H[Se];var je=nt+ae(pe,Se);Ae+=ye(pe,se,Ye,je,et)}else if(je=m(H),typeof je=="function")for(H=je.call(H),Se=0;!(pe=H.next()).done;)pe=pe.value,je=nt+ae(pe,Se++),Ae+=ye(pe,se,Ye,je,et);else if(pe==="object")throw se=String(H),Error("Objects are not valid as a React child (found: "+(se==="[object Object]"?"object with keys {"+Object.keys(H).join(", ")+"}":se)+"). If you meant to render a collection of children, use an array instead.");return Ae}function ie(H,se,Ye){if(H==null)return H;var nt=[],et=0;return ye(H,nt,"","",function(pe){return se.call(Ye,pe,et++)}),nt}function fe(H){if(H._status===-1){var se=H._result;se=se(),se.then(function(Ye){(H._status===0||H._status===-1)&&(H._status=1,H._result=Ye)},function(Ye){(H._status===0||H._status===-1)&&(H._status=2,H._result=Ye)}),H._status===-1&&(H._status=0,H._result=se)}if(H._status===1)return H._result.default;throw H._result}var te={current:null},J={transition:null},xe={ReactCurrentDispatcher:te,ReactCurrentBatchConfig:J,ReactCurrentOwner:F};function he(){throw Error("act(...) is not supported in production builds of React.")}return Ot.Children={map:ie,forEach:function(H,se,Ye){ie(H,function(){se.apply(this,arguments)},Ye)},count:function(H){var se=0;return ie(H,function(){se++}),se},toArray:function(H){return ie(H,function(se){return se})||[]},only:function(H){if(!Y(H))throw Error("React.Children.only expected to receive a single React element child.");return H}},Ot.Component=v,Ot.Fragment=t,Ot.Profiler=a,Ot.PureComponent=D,Ot.StrictMode=r,Ot.Suspense=h,Ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=xe,Ot.act=he,Ot.cloneElement=function(H,se,Ye){if(H==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+H+".");var nt=S({},H.props),et=H.key,pe=H.ref,Ae=H._owner;if(se!=null){if(se.ref!==void 0&&(pe=se.ref,Ae=F.current),se.key!==void 0&&(et=""+se.key),H.type&&H.type.defaultProps)var Se=H.type.defaultProps;for(je in se)O.call(se,je)&&!V.hasOwnProperty(je)&&(nt[je]=se[je]===void 0&&Se!==void 0?Se[je]:se[je])}var je=arguments.length-2;if(je===1)nt.children=Ye;else if(1<je){Se=Array(je);for(var st=0;st<je;st++)Se[st]=arguments[st+2];nt.children=Se}return{$$typeof:s,type:H.type,key:et,ref:pe,props:nt,_owner:Ae}},Ot.createContext=function(H){return H={$$typeof:c,_currentValue:H,_currentValue2:H,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},H.Provider={$$typeof:l,_context:H},H.Consumer=H},Ot.createElement=T,Ot.createFactory=function(H){var se=T.bind(null,H);return se.type=H,se},Ot.createRef=function(){return{current:null}},Ot.forwardRef=function(H){return{$$typeof:d,render:H}},Ot.isValidElement=Y,Ot.lazy=function(H){return{$$typeof:x,_payload:{_status:-1,_result:H},_init:fe}},Ot.memo=function(H,se){return{$$typeof:p,type:H,compare:se===void 0?null:se}},Ot.startTransition=function(H){var se=J.transition;J.transition={};try{H()}finally{J.transition=se}},Ot.unstable_act=he,Ot.useCallback=function(H,se){return te.current.useCallback(H,se)},Ot.useContext=function(H){return te.current.useContext(H)},Ot.useDebugValue=function(){},Ot.useDeferredValue=function(H){return te.current.useDeferredValue(H)},Ot.useEffect=function(H,se){return te.current.useEffect(H,se)},Ot.useId=function(){return te.current.useId()},Ot.useImperativeHandle=function(H,se,Ye){return te.current.useImperativeHandle(H,se,Ye)},Ot.useInsertionEffect=function(H,se){return te.current.useInsertionEffect(H,se)},Ot.useLayoutEffect=function(H,se){return te.current.useLayoutEffect(H,se)},Ot.useMemo=function(H,se){return te.current.useMemo(H,se)},Ot.useReducer=function(H,se,Ye){return te.current.useReducer(H,se,Ye)},Ot.useRef=function(H){return te.current.useRef(H)},Ot.useState=function(H){return te.current.useState(H)},Ot.useSyncExternalStore=function(H,se,Ye){return te.current.useSyncExternalStore(H,se,Ye)},Ot.useTransition=function(){return te.current.useTransition()},Ot.version="18.3.1",Ot}var h0;function Ah(){return h0||(h0=1,Od.exports=a_()),Od.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p0;function o_(){if(p0)return Xo;p0=1;var s=Ah(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(d,h,p){var x,_={},m=null,y=null;p!==void 0&&(m=""+p),h.key!==void 0&&(m=""+h.key),h.ref!==void 0&&(y=h.ref);for(x in h)r.call(h,x)&&!l.hasOwnProperty(x)&&(_[x]=h[x]);if(d&&d.defaultProps)for(x in h=d.defaultProps,h)_[x]===void 0&&(_[x]=h[x]);return{$$typeof:e,type:d,key:m,ref:y,props:_,_owner:a.current}}return Xo.Fragment=t,Xo.jsx=c,Xo.jsxs=c,Xo}var m0;function l_(){return m0||(m0=1,Fd.exports=o_()),Fd.exports}var E=l_(),dc={},kd={exports:{}},Ti={},zd={exports:{}},Bd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g0;function c_(){return g0||(g0=1,(function(s){function e(J,xe){var he=J.length;J.push(xe);e:for(;0<he;){var H=he-1>>>1,se=J[H];if(0<a(se,xe))J[H]=xe,J[he]=se,he=H;else break e}}function t(J){return J.length===0?null:J[0]}function r(J){if(J.length===0)return null;var xe=J[0],he=J.pop();if(he!==xe){J[0]=he;e:for(var H=0,se=J.length,Ye=se>>>1;H<Ye;){var nt=2*(H+1)-1,et=J[nt],pe=nt+1,Ae=J[pe];if(0>a(et,he))pe<se&&0>a(Ae,et)?(J[H]=Ae,J[pe]=he,H=pe):(J[H]=et,J[nt]=he,H=nt);else if(pe<se&&0>a(Ae,he))J[H]=Ae,J[pe]=he,H=pe;else break e}}return xe}function a(J,xe){var he=J.sortIndex-xe.sortIndex;return he!==0?he:J.id-xe.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,d=c.now();s.unstable_now=function(){return c.now()-d}}var h=[],p=[],x=1,_=null,m=3,y=!1,S=!1,R=!1,v=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function U(J){for(var xe=t(p);xe!==null;){if(xe.callback===null)r(p);else if(xe.startTime<=J)r(p),xe.sortIndex=xe.expirationTime,e(h,xe);else break;xe=t(p)}}function A(J){if(R=!1,U(J),!S)if(t(h)!==null)S=!0,fe(O);else{var xe=t(p);xe!==null&&te(A,xe.startTime-J)}}function O(J,xe){S=!1,R&&(R=!1,M(T),T=-1),y=!0;var he=m;try{for(U(xe),_=t(h);_!==null&&(!(_.expirationTime>xe)||J&&!W());){var H=_.callback;if(typeof H=="function"){_.callback=null,m=_.priorityLevel;var se=H(_.expirationTime<=xe);xe=s.unstable_now(),typeof se=="function"?_.callback=se:_===t(h)&&r(h),U(xe)}else r(h);_=t(h)}if(_!==null)var Ye=!0;else{var nt=t(p);nt!==null&&te(A,nt.startTime-xe),Ye=!1}return Ye}finally{_=null,m=he,y=!1}}var F=!1,V=null,T=-1,I=5,Y=-1;function W(){return!(s.unstable_now()-Y<I)}function K(){if(V!==null){var J=s.unstable_now();Y=J;var xe=!0;try{xe=V(!0,J)}finally{xe?ae():(F=!1,V=null)}}else F=!1}var ae;if(typeof D=="function")ae=function(){D(K)};else if(typeof MessageChannel<"u"){var ye=new MessageChannel,ie=ye.port2;ye.port1.onmessage=K,ae=function(){ie.postMessage(null)}}else ae=function(){v(K,0)};function fe(J){V=J,F||(F=!0,ae())}function te(J,xe){T=v(function(){J(s.unstable_now())},xe)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(J){J.callback=null},s.unstable_continueExecution=function(){S||y||(S=!0,fe(O))},s.unstable_forceFrameRate=function(J){0>J||125<J?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<J?Math.floor(1e3/J):5},s.unstable_getCurrentPriorityLevel=function(){return m},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(J){switch(m){case 1:case 2:case 3:var xe=3;break;default:xe=m}var he=m;m=xe;try{return J()}finally{m=he}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(J,xe){switch(J){case 1:case 2:case 3:case 4:case 5:break;default:J=3}var he=m;m=J;try{return xe()}finally{m=he}},s.unstable_scheduleCallback=function(J,xe,he){var H=s.unstable_now();switch(typeof he=="object"&&he!==null?(he=he.delay,he=typeof he=="number"&&0<he?H+he:H):he=H,J){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=he+se,J={id:x++,callback:xe,priorityLevel:J,startTime:he,expirationTime:se,sortIndex:-1},he>H?(J.sortIndex=he,e(p,J),t(h)===null&&J===t(p)&&(R?(M(T),T=-1):R=!0,te(A,he-H))):(J.sortIndex=se,e(h,J),S||y||(S=!0,fe(O))),J},s.unstable_shouldYield=W,s.unstable_wrapCallback=function(J){var xe=m;return function(){var he=m;m=xe;try{return J.apply(this,arguments)}finally{m=he}}}})(Bd)),Bd}var x0;function u_(){return x0||(x0=1,zd.exports=c_()),zd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v0;function d_(){if(v0)return Ti;v0=1;var s=Ah(),e=u_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},_={};function m(n){return h.call(_,n)?!0:h.call(x,n)?!1:p.test(n)?_[n]=!0:(x[n]=!0,!1)}function y(n,i,o,u){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function S(n,i,o,u){if(i===null||typeof i>"u"||y(n,i,o,u))return!0;if(u)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function R(n,i,o,u,f,g,C){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=f,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=g,this.removeEmptyString=C}var v={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){v[n]=new R(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];v[i]=new R(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){v[n]=new R(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){v[n]=new R(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){v[n]=new R(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){v[n]=new R(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){v[n]=new R(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){v[n]=new R(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){v[n]=new R(n,5,!1,n.toLowerCase(),null,!1,!1)});var M=/[\-:]([a-z])/g;function D(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(M,D);v[i]=new R(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(M,D);v[i]=new R(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(M,D);v[i]=new R(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){v[n]=new R(n,1,!1,n.toLowerCase(),null,!1,!1)}),v.xlinkHref=new R("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){v[n]=new R(n,1,!1,n.toLowerCase(),null,!0,!0)});function U(n,i,o,u){var f=v.hasOwnProperty(i)?v[i]:null;(f!==null?f.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(S(i,o,f,u)&&(o=null),u||f===null?m(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):f.mustUseProperty?n[f.propertyName]=o===null?f.type===3?!1:"":o:(i=f.attributeName,u=f.attributeNamespace,o===null?n.removeAttribute(i):(f=f.type,o=f===3||f===4&&o===!0?"":""+o,u?n.setAttributeNS(u,i,o):n.setAttribute(i,o))))}var A=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),F=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),T=Symbol.for("react.strict_mode"),I=Symbol.for("react.profiler"),Y=Symbol.for("react.provider"),W=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),ae=Symbol.for("react.suspense"),ye=Symbol.for("react.suspense_list"),ie=Symbol.for("react.memo"),fe=Symbol.for("react.lazy"),te=Symbol.for("react.offscreen"),J=Symbol.iterator;function xe(n){return n===null||typeof n!="object"?null:(n=J&&n[J]||n["@@iterator"],typeof n=="function"?n:null)}var he=Object.assign,H;function se(n){if(H===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);H=i&&i[1]||""}return`
`+H+n}var Ye=!1;function nt(n,i){if(!n||Ye)return"";Ye=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ve){var u=ve}Reflect.construct(n,[],i)}else{try{i.call()}catch(ve){u=ve}n.call(i.prototype)}else{try{throw Error()}catch(ve){u=ve}n()}}catch(ve){if(ve&&u&&typeof ve.stack=="string"){for(var f=ve.stack.split(`
`),g=u.stack.split(`
`),C=f.length-1,G=g.length-1;1<=C&&0<=G&&f[C]!==g[G];)G--;for(;1<=C&&0<=G;C--,G--)if(f[C]!==g[G]){if(C!==1||G!==1)do if(C--,G--,0>G||f[C]!==g[G]){var q=`
`+f[C].replace(" at new "," at ");return n.displayName&&q.includes("<anonymous>")&&(q=q.replace("<anonymous>",n.displayName)),q}while(1<=C&&0<=G);break}}}finally{Ye=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?se(n):""}function et(n){switch(n.tag){case 5:return se(n.type);case 16:return se("Lazy");case 13:return se("Suspense");case 19:return se("SuspenseList");case 0:case 2:case 15:return n=nt(n.type,!1),n;case 11:return n=nt(n.type.render,!1),n;case 1:return n=nt(n.type,!0),n;default:return""}}function pe(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case V:return"Fragment";case F:return"Portal";case I:return"Profiler";case T:return"StrictMode";case ae:return"Suspense";case ye:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case W:return(n.displayName||"Context")+".Consumer";case Y:return(n._context.displayName||"Context")+".Provider";case K:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ie:return i=n.displayName||null,i!==null?i:pe(n.type)||"Memo";case fe:i=n._payload,n=n._init;try{return pe(n(i))}catch{}}return null}function Ae(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return pe(i);case 8:return i===T?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Se(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function je(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function st(n){var i=je(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var f=o.get,g=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(C){u=""+C,g.call(this,C)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return u},setValue:function(C){u=""+C},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function at(n){n._valueTracker||(n._valueTracker=st(n))}function Jt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),u="";return n&&(u=je(n)?n.checked?"true":"false":n.value),n=u,n!==o?(i.setValue(n),!0):!1}function vt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function St(n,i){var o=i.checked;return he({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function bt(n,i){var o=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;o=Se(i.value!=null?i.value:o),n._wrapperState={initialChecked:u,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ct(n,i){i=i.checked,i!=null&&U(n,"checked",i,!1)}function $t(n,i){Ct(n,i);var o=Se(i.value),u=i.type;if(o!=null)u==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Bt(n,i.type,o):i.hasOwnProperty("defaultValue")&&Bt(n,i.type,Se(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Kt(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function Bt(n,i,o){(i!=="number"||vt(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var Wt=Array.isArray;function Ft(n,i,o,u){if(n=n.options,i){i={};for(var f=0;f<o.length;f++)i["$"+o[f]]=!0;for(o=0;o<n.length;o++)f=i.hasOwnProperty("$"+n[o].value),n[o].selected!==f&&(n[o].selected=f),f&&u&&(n[o].defaultSelected=!0)}else{for(o=""+Se(o),i=null,f=0;f<n.length;f++){if(n[f].value===o){n[f].selected=!0,u&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function Ut(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return he({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Q(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(Wt(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:Se(o)}}function ln(n,i){var o=Se(i.value),u=Se(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),u!=null&&(n.defaultValue=""+u)}function Lt(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function k(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function b(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?k(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var ne,ce=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,u,f){MSApp.execUnsafeLocalFunction(function(){return n(i,o,u,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(ne=ne||document.createElement("div"),ne.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=ne.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function ge(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var Le={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ge=["Webkit","ms","Moz","O"];Object.keys(Le).forEach(function(n){Ge.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Le[i]=Le[n]})});function Me(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Le.hasOwnProperty(n)&&Le[n]?(""+i).trim():i+"px"}function we(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var u=o.indexOf("--")===0,f=Me(o,i[o],u);o==="float"&&(o="cssFloat"),u?n.setProperty(o,f):n[o]=f}}var Ve=he({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ke(n,i){if(i){if(Ve[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function He(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Oe=null;function ot(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var lt=null,pt=null,$=null;function ze(n){if(n=Po(n)){if(typeof lt!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Tl(i),lt(n.stateNode,n.type,i))}}function Z(n){pt?$?$.push(n):$=[n]:pt=n}function Pe(){if(pt){var n=pt,i=$;if($=pt=null,ze(n),i)for(n=0;n<i.length;n++)ze(i[n])}}function Ce(n,i){return n(i)}function Te(){}var tt=!1;function Qe(n,i,o){if(tt)return n(i,o);tt=!0;try{return Ce(n,i,o)}finally{tt=!1,(pt!==null||$!==null)&&(Te(),Pe())}}function Rt(n,i){var o=n.stateNode;if(o===null)return null;var u=Tl(o);if(u===null)return null;o=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var kt=!1;if(d)try{var cn={};Object.defineProperty(cn,"passive",{get:function(){kt=!0}}),window.addEventListener("test",cn,cn),window.removeEventListener("test",cn,cn)}catch{kt=!1}function Cn(n,i,o,u,f,g,C,G,q){var ve=Array.prototype.slice.call(arguments,3);try{i.apply(o,ve)}catch(Ie){this.onError(Ie)}}var Rn=!1,wn=null,ui=!1,hn=null,qn={onError:function(n){Rn=!0,wn=n}};function fr(n,i,o,u,f,g,C,G,q){Rn=!1,wn=null,Cn.apply(qn,arguments)}function vi(n,i,o,u,f,g,C,G,q){if(fr.apply(this,arguments),Rn){if(Rn){var ve=wn;Rn=!1,wn=null}else throw Error(t(198));ui||(ui=!0,hn=ve)}}function bn(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function _i(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Ji(n){if(bn(n)!==n)throw Error(t(188))}function Lr(n){var i=n.alternate;if(!i){if(i=bn(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,u=i;;){var f=o.return;if(f===null)break;var g=f.alternate;if(g===null){if(u=f.return,u!==null){o=u;continue}break}if(f.child===g.child){for(g=f.child;g;){if(g===o)return Ji(f),n;if(g===u)return Ji(f),i;g=g.sibling}throw Error(t(188))}if(o.return!==u.return)o=f,u=g;else{for(var C=!1,G=f.child;G;){if(G===o){C=!0,o=f,u=g;break}if(G===u){C=!0,u=f,o=g;break}G=G.sibling}if(!C){for(G=g.child;G;){if(G===o){C=!0,o=g,u=f;break}if(G===u){C=!0,u=g,o=f;break}G=G.sibling}if(!C)throw Error(t(189))}}if(o.alternate!==u)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function di(n){return n=Lr(n),n!==null?Vi(n):null}function Vi(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Vi(n);if(i!==null)return i;n=n.sibling}return null}var Pi=e.unstable_scheduleCallback,hr=e.unstable_cancelCallback,pr=e.unstable_shouldYield,ts=e.unstable_requestPaint,P=e.unstable_now,X=e.unstable_getCurrentPriorityLevel,de=e.unstable_ImmediatePriority,w=e.unstable_UserBlockingPriority,B=e.unstable_NormalPriority,L=e.unstable_LowPriority,N=e.unstable_IdlePriority,z=null,re=null;function _e(n){if(re&&typeof re.onCommitFiberRoot=="function")try{re.onCommitFiberRoot(z,n,void 0,(n.current.flags&128)===128)}catch{}}var ue=Math.clz32?Math.clz32:$e,Re=Math.log,be=Math.LN2;function $e(n){return n>>>=0,n===0?32:31-(Re(n)/be|0)|0}var le=64,Ee=4194304;function Ne(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function it(n,i){var o=n.pendingLanes;if(o===0)return 0;var u=0,f=n.suspendedLanes,g=n.pingedLanes,C=o&268435455;if(C!==0){var G=C&~f;G!==0?u=Ne(G):(g&=C,g!==0&&(u=Ne(g)))}else C=o&~f,C!==0?u=Ne(C):g!==0&&(u=Ne(g));if(u===0)return 0;if(i!==0&&i!==u&&(i&f)===0&&(f=u&-u,g=i&-i,f>=g||f===16&&(g&4194240)!==0))return i;if((u&4)!==0&&(u|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)o=31-ue(i),f=1<<o,u|=n[o],i&=~f;return u}function _t(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gt(n,i){for(var o=n.suspendedLanes,u=n.pingedLanes,f=n.expirationTimes,g=n.pendingLanes;0<g;){var C=31-ue(g),G=1<<C,q=f[C];q===-1?((G&o)===0||(G&u)!==0)&&(f[C]=_t(G,i)):q<=i&&(n.expiredLanes|=G),g&=~G}}function xt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function ke(){var n=le;return le<<=1,(le&4194240)===0&&(le=64),n}function qt(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function mt(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ue(i),n[i]=o}function pn(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<o;){var f=31-ue(o),g=1<<f;i[f]=0,u[f]=-1,n[f]=-1,o&=~g}}function Pn(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var u=31-ue(o),f=1<<u;f&i|n[u]&i&&(n[u]|=i),o&=~f}}var ut=0;function mn(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Nt,zt,rn,Ht,fi,yi=!1,Dr=[],un=null,Qn=null,mr=null,Ni=new Map,Li=new Map,ei=[],go="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function va(n,i){switch(n){case"focusin":case"focusout":un=null;break;case"dragenter":case"dragleave":Qn=null;break;case"mouseover":case"mouseout":mr=null;break;case"pointerover":case"pointerout":Ni.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Li.delete(i.pointerId)}}function Fs(n,i,o,u,f,g){return n===null||n.nativeEvent!==g?(n={blockedOn:i,domEventName:o,eventSystemFlags:u,nativeEvent:g,targetContainers:[f]},i!==null&&(i=Po(i),i!==null&&zt(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function Hn(n,i,o,u,f){switch(i){case"focusin":return un=Fs(un,n,i,o,u,f),!0;case"dragenter":return Qn=Fs(Qn,n,i,o,u,f),!0;case"mouseover":return mr=Fs(mr,n,i,o,u,f),!0;case"pointerover":var g=f.pointerId;return Ni.set(g,Fs(Ni.get(g)||null,n,i,o,u,f)),!0;case"gotpointercapture":return g=f.pointerId,Li.set(g,Fs(Li.get(g)||null,n,i,o,u,f)),!0}return!1}function Os(n){var i=Xs(n.target);if(i!==null){var o=bn(i);if(o!==null){if(i=o.tag,i===13){if(i=_i(o),i!==null){n.blockedOn=i,fi(n.priority,function(){rn(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ks(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=Hs(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var u=new o.constructor(o.type,o);Oe=u,o.target.dispatchEvent(u),Oe=null}else return i=Po(o),i!==null&&zt(i),n.blockedOn=o,!1;i.shift()}return!0}function _a(n,i,o){ks(n)&&o.delete(i)}function hu(){yi=!1,un!==null&&ks(un)&&(un=null),Qn!==null&&ks(Qn)&&(Qn=null),mr!==null&&ks(mr)&&(mr=null),Ni.forEach(_a),Li.forEach(_a)}function zs(n,i){n.blockedOn===i&&(n.blockedOn=null,yi||(yi=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,hu)))}function Bs(n){function i(f){return zs(f,n)}if(0<Dr.length){zs(Dr[0],n);for(var o=1;o<Dr.length;o++){var u=Dr[o];u.blockedOn===n&&(u.blockedOn=null)}}for(un!==null&&zs(un,n),Qn!==null&&zs(Qn,n),mr!==null&&zs(mr,n),Ni.forEach(i),Li.forEach(i),o=0;o<ei.length;o++)u=ei[o],u.blockedOn===n&&(u.blockedOn=null);for(;0<ei.length&&(o=ei[0],o.blockedOn===null);)Os(o),o.blockedOn===null&&ei.shift()}var ns=A.ReactCurrentBatchConfig,Vs=!0;function ya(n,i,o,u){var f=ut,g=ns.transition;ns.transition=null;try{ut=1,Ma(n,i,o,u)}finally{ut=f,ns.transition=g}}function xo(n,i,o,u){var f=ut,g=ns.transition;ns.transition=null;try{ut=4,Ma(n,i,o,u)}finally{ut=f,ns.transition=g}}function Ma(n,i,o,u){if(Vs){var f=Hs(n,i,o,u);if(f===null)Tu(n,i,u,is,o),va(n,u);else if(Hn(f,n,i,o,u))u.stopPropagation();else if(va(n,u),i&4&&-1<go.indexOf(n)){for(;f!==null;){var g=Po(f);if(g!==null&&Nt(g),g=Hs(n,i,o,u),g===null&&Tu(n,i,u,is,o),g===f)break;f=g}f!==null&&u.stopPropagation()}else Tu(n,i,u,null,o)}}var is=null;function Hs(n,i,o,u){if(is=null,n=ot(u),n=Xs(n),n!==null)if(i=bn(n),i===null)n=null;else if(o=i.tag,o===13){if(n=_i(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return is=n,null}function vo(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(X()){case de:return 1;case w:return 4;case B:case L:return 16;case N:return 536870912;default:return 16}default:return 16}}var ti=null,Sa=null,Gs=null;function _o(){if(Gs)return Gs;var n,i=Sa,o=i.length,u,f="value"in ti?ti.value:ti.textContent,g=f.length;for(n=0;n<o&&i[n]===f[n];n++);var C=o-n;for(u=1;u<=C&&i[o-u]===f[g-u];u++);return Gs=f.slice(n,1<u?1-u:void 0)}function We(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function At(){return!0}function En(){return!1}function Xt(n){function i(o,u,f,g,C){this._reactName=o,this._targetInst=f,this.type=u,this.nativeEvent=g,this.target=C,this.currentTarget=null;for(var G in n)n.hasOwnProperty(G)&&(o=n[G],this[G]=o?o(g):g[G]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?At:En,this.isPropagationStopped=En,this}return he(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=At)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=At)},persist:function(){},isPersistent:At}),i}var Qi={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yo=Xt(Qi),Ws=he({},Qi,{view:0,detail:0}),Ln=Xt(Ws),Un,Gn,sn,rs=he({},Ws,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:mu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==sn&&(sn&&n.type==="mousemove"?(Un=n.screenX-sn.screenX,Gn=n.screenY-sn.screenY):Gn=Un=0,sn=n),Un)},movementY:function(n){return"movementY"in n?n.movementY:Gn}}),tp=Xt(rs),Ix=he({},rs,{dataTransfer:0}),Ux=Xt(Ix),Fx=he({},Ws,{relatedTarget:0}),pu=Xt(Fx),Ox=he({},Qi,{animationName:0,elapsedTime:0,pseudoElement:0}),kx=Xt(Ox),zx=he({},Qi,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Bx=Xt(zx),Vx=he({},Qi,{data:0}),np=Xt(Vx),Hx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Wx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xx(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Wx[n])?!!i[n]:!1}function mu(){return Xx}var jx=he({},Ws,{key:function(n){if(n.key){var i=Hx[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=We(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Gx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:mu,charCode:function(n){return n.type==="keypress"?We(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?We(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Yx=Xt(jx),$x=he({},rs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ip=Xt($x),qx=he({},Ws,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:mu}),Zx=Xt(qx),Kx=he({},Qi,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jx=Xt(Kx),Qx=he({},rs,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),ev=Xt(Qx),tv=[9,13,27,32],gu=d&&"CompositionEvent"in window,Mo=null;d&&"documentMode"in document&&(Mo=document.documentMode);var nv=d&&"TextEvent"in window&&!Mo,rp=d&&(!gu||Mo&&8<Mo&&11>=Mo),sp=" ",ap=!1;function op(n,i){switch(n){case"keyup":return tv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lp(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var wa=!1;function iv(n,i){switch(n){case"compositionend":return lp(i);case"keypress":return i.which!==32?null:(ap=!0,sp);case"textInput":return n=i.data,n===sp&&ap?null:n;default:return null}}function rv(n,i){if(wa)return n==="compositionend"||!gu&&op(n,i)?(n=_o(),Gs=Sa=ti=null,wa=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return rp&&i.locale!=="ko"?null:i.data;default:return null}}var sv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function cp(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!sv[n.type]:i==="textarea"}function up(n,i,o,u){Z(u),i=wl(i,"onChange"),0<i.length&&(o=new yo("onChange","change",null,o,u),n.push({event:o,listeners:i}))}var So=null,wo=null;function av(n){Cp(n,0)}function _l(n){var i=Ca(n);if(Jt(i))return n}function ov(n,i){if(n==="change")return i}var dp=!1;if(d){var xu;if(d){var vu="oninput"in document;if(!vu){var fp=document.createElement("div");fp.setAttribute("oninput","return;"),vu=typeof fp.oninput=="function"}xu=vu}else xu=!1;dp=xu&&(!document.documentMode||9<document.documentMode)}function hp(){So&&(So.detachEvent("onpropertychange",pp),wo=So=null)}function pp(n){if(n.propertyName==="value"&&_l(wo)){var i=[];up(i,wo,n,ot(n)),Qe(av,i)}}function lv(n,i,o){n==="focusin"?(hp(),So=i,wo=o,So.attachEvent("onpropertychange",pp)):n==="focusout"&&hp()}function cv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return _l(wo)}function uv(n,i){if(n==="click")return _l(i)}function dv(n,i){if(n==="input"||n==="change")return _l(i)}function fv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var er=typeof Object.is=="function"?Object.is:fv;function bo(n,i){if(er(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),u=Object.keys(i);if(o.length!==u.length)return!1;for(u=0;u<o.length;u++){var f=o[u];if(!h.call(i,f)||!er(n[f],i[f]))return!1}return!0}function mp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function gp(n,i){var o=mp(n);n=0;for(var u;o;){if(o.nodeType===3){if(u=n+o.textContent.length,n<=i&&u>=i)return{node:o,offset:i-n};n=u}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=mp(o)}}function xp(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?xp(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function vp(){for(var n=window,i=vt();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=vt(n.document)}return i}function _u(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function hv(n){var i=vp(),o=n.focusedElem,u=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&xp(o.ownerDocument.documentElement,o)){if(u!==null&&_u(o)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=o.textContent.length,g=Math.min(u.start,f);u=u.end===void 0?g:Math.min(u.end,f),!n.extend&&g>u&&(f=u,u=g,g=f),f=gp(o,g);var C=gp(o,u);f&&C&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==C.node||n.focusOffset!==C.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),g>u?(n.addRange(i),n.extend(C.node,C.offset)):(i.setEnd(C.node,C.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var pv=d&&"documentMode"in document&&11>=document.documentMode,ba=null,yu=null,Eo=null,Mu=!1;function _p(n,i,o){var u=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Mu||ba==null||ba!==vt(u)||(u=ba,"selectionStart"in u&&_u(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),Eo&&bo(Eo,u)||(Eo=u,u=wl(yu,"onSelect"),0<u.length&&(i=new yo("onSelect","select",null,i,o),n.push({event:i,listeners:u}),i.target=ba)))}function yl(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var Ea={animationend:yl("Animation","AnimationEnd"),animationiteration:yl("Animation","AnimationIteration"),animationstart:yl("Animation","AnimationStart"),transitionend:yl("Transition","TransitionEnd")},Su={},yp={};d&&(yp=document.createElement("div").style,"AnimationEvent"in window||(delete Ea.animationend.animation,delete Ea.animationiteration.animation,delete Ea.animationstart.animation),"TransitionEvent"in window||delete Ea.transitionend.transition);function Ml(n){if(Su[n])return Su[n];if(!Ea[n])return n;var i=Ea[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in yp)return Su[n]=i[o];return n}var Mp=Ml("animationend"),Sp=Ml("animationiteration"),wp=Ml("animationstart"),bp=Ml("transitionend"),Ep=new Map,Tp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ss(n,i){Ep.set(n,i),l(i,[n])}for(var wu=0;wu<Tp.length;wu++){var bu=Tp[wu],mv=bu.toLowerCase(),gv=bu[0].toUpperCase()+bu.slice(1);ss(mv,"on"+gv)}ss(Mp,"onAnimationEnd"),ss(Sp,"onAnimationIteration"),ss(wp,"onAnimationStart"),ss("dblclick","onDoubleClick"),ss("focusin","onFocus"),ss("focusout","onBlur"),ss(bp,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var To="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xv=new Set("cancel close invalid load scroll toggle".split(" ").concat(To));function Ap(n,i,o){var u=n.type||"unknown-event";n.currentTarget=o,vi(u,i,void 0,n),n.currentTarget=null}function Cp(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var u=n[o],f=u.event;u=u.listeners;e:{var g=void 0;if(i)for(var C=u.length-1;0<=C;C--){var G=u[C],q=G.instance,ve=G.currentTarget;if(G=G.listener,q!==g&&f.isPropagationStopped())break e;Ap(f,G,ve),g=q}else for(C=0;C<u.length;C++){if(G=u[C],q=G.instance,ve=G.currentTarget,G=G.listener,q!==g&&f.isPropagationStopped())break e;Ap(f,G,ve),g=q}}}if(ui)throw n=hn,ui=!1,hn=null,n}function dn(n,i){var o=i[Lu];o===void 0&&(o=i[Lu]=new Set);var u=n+"__bubble";o.has(u)||(Rp(i,n,2,!1),o.add(u))}function Eu(n,i,o){var u=0;i&&(u|=4),Rp(o,n,u,i)}var Sl="_reactListening"+Math.random().toString(36).slice(2);function Ao(n){if(!n[Sl]){n[Sl]=!0,r.forEach(function(o){o!=="selectionchange"&&(xv.has(o)||Eu(o,!1,n),Eu(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Sl]||(i[Sl]=!0,Eu("selectionchange",!1,i))}}function Rp(n,i,o,u){switch(vo(i)){case 1:var f=ya;break;case 4:f=xo;break;default:f=Ma}o=f.bind(null,i,o,n),f=void 0,!kt||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),u?f!==void 0?n.addEventListener(i,o,{capture:!0,passive:f}):n.addEventListener(i,o,!0):f!==void 0?n.addEventListener(i,o,{passive:f}):n.addEventListener(i,o,!1)}function Tu(n,i,o,u,f){var g=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var C=u.tag;if(C===3||C===4){var G=u.stateNode.containerInfo;if(G===f||G.nodeType===8&&G.parentNode===f)break;if(C===4)for(C=u.return;C!==null;){var q=C.tag;if((q===3||q===4)&&(q=C.stateNode.containerInfo,q===f||q.nodeType===8&&q.parentNode===f))return;C=C.return}for(;G!==null;){if(C=Xs(G),C===null)return;if(q=C.tag,q===5||q===6){u=g=C;continue e}G=G.parentNode}}u=u.return}Qe(function(){var ve=g,Ie=ot(o),Fe=[];e:{var De=Ep.get(n);if(De!==void 0){var Je=yo,ct=n;switch(n){case"keypress":if(We(o)===0)break e;case"keydown":case"keyup":Je=Yx;break;case"focusin":ct="focus",Je=pu;break;case"focusout":ct="blur",Je=pu;break;case"beforeblur":case"afterblur":Je=pu;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Je=tp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Je=Ux;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Je=Zx;break;case Mp:case Sp:case wp:Je=kx;break;case bp:Je=Jx;break;case"scroll":Je=Ln;break;case"wheel":Je=ev;break;case"copy":case"cut":case"paste":Je=Bx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Je=ip}var dt=(i&4)!==0,Nn=!dt&&n==="scroll",oe=dt?De!==null?De+"Capture":null:De;dt=[];for(var ee=ve,me;ee!==null;){me=ee;var Be=me.stateNode;if(me.tag===5&&Be!==null&&(me=Be,oe!==null&&(Be=Rt(ee,oe),Be!=null&&dt.push(Co(ee,Be,me)))),Nn)break;ee=ee.return}0<dt.length&&(De=new Je(De,ct,null,o,Ie),Fe.push({event:De,listeners:dt}))}}if((i&7)===0){e:{if(De=n==="mouseover"||n==="pointerover",Je=n==="mouseout"||n==="pointerout",De&&o!==Oe&&(ct=o.relatedTarget||o.fromElement)&&(Xs(ct)||ct[Ir]))break e;if((Je||De)&&(De=Ie.window===Ie?Ie:(De=Ie.ownerDocument)?De.defaultView||De.parentWindow:window,Je?(ct=o.relatedTarget||o.toElement,Je=ve,ct=ct?Xs(ct):null,ct!==null&&(Nn=bn(ct),ct!==Nn||ct.tag!==5&&ct.tag!==6)&&(ct=null)):(Je=null,ct=ve),Je!==ct)){if(dt=tp,Be="onMouseLeave",oe="onMouseEnter",ee="mouse",(n==="pointerout"||n==="pointerover")&&(dt=ip,Be="onPointerLeave",oe="onPointerEnter",ee="pointer"),Nn=Je==null?De:Ca(Je),me=ct==null?De:Ca(ct),De=new dt(Be,ee+"leave",Je,o,Ie),De.target=Nn,De.relatedTarget=me,Be=null,Xs(Ie)===ve&&(dt=new dt(oe,ee+"enter",ct,o,Ie),dt.target=me,dt.relatedTarget=Nn,Be=dt),Nn=Be,Je&&ct)t:{for(dt=Je,oe=ct,ee=0,me=dt;me;me=Ta(me))ee++;for(me=0,Be=oe;Be;Be=Ta(Be))me++;for(;0<ee-me;)dt=Ta(dt),ee--;for(;0<me-ee;)oe=Ta(oe),me--;for(;ee--;){if(dt===oe||oe!==null&&dt===oe.alternate)break t;dt=Ta(dt),oe=Ta(oe)}dt=null}else dt=null;Je!==null&&Pp(Fe,De,Je,dt,!1),ct!==null&&Nn!==null&&Pp(Fe,Nn,ct,dt,!0)}}e:{if(De=ve?Ca(ve):window,Je=De.nodeName&&De.nodeName.toLowerCase(),Je==="select"||Je==="input"&&De.type==="file")var ht=ov;else if(cp(De))if(dp)ht=dv;else{ht=cv;var yt=lv}else(Je=De.nodeName)&&Je.toLowerCase()==="input"&&(De.type==="checkbox"||De.type==="radio")&&(ht=uv);if(ht&&(ht=ht(n,ve))){up(Fe,ht,o,Ie);break e}yt&&yt(n,De,ve),n==="focusout"&&(yt=De._wrapperState)&&yt.controlled&&De.type==="number"&&Bt(De,"number",De.value)}switch(yt=ve?Ca(ve):window,n){case"focusin":(cp(yt)||yt.contentEditable==="true")&&(ba=yt,yu=ve,Eo=null);break;case"focusout":Eo=yu=ba=null;break;case"mousedown":Mu=!0;break;case"contextmenu":case"mouseup":case"dragend":Mu=!1,_p(Fe,o,Ie);break;case"selectionchange":if(pv)break;case"keydown":case"keyup":_p(Fe,o,Ie)}var Mt;if(gu)e:{switch(n){case"compositionstart":var Et="onCompositionStart";break e;case"compositionend":Et="onCompositionEnd";break e;case"compositionupdate":Et="onCompositionUpdate";break e}Et=void 0}else wa?op(n,o)&&(Et="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(Et="onCompositionStart");Et&&(rp&&o.locale!=="ko"&&(wa||Et!=="onCompositionStart"?Et==="onCompositionEnd"&&wa&&(Mt=_o()):(ti=Ie,Sa="value"in ti?ti.value:ti.textContent,wa=!0)),yt=wl(ve,Et),0<yt.length&&(Et=new np(Et,n,null,o,Ie),Fe.push({event:Et,listeners:yt}),Mt?Et.data=Mt:(Mt=lp(o),Mt!==null&&(Et.data=Mt)))),(Mt=nv?iv(n,o):rv(n,o))&&(ve=wl(ve,"onBeforeInput"),0<ve.length&&(Ie=new np("onBeforeInput","beforeinput",null,o,Ie),Fe.push({event:Ie,listeners:ve}),Ie.data=Mt))}Cp(Fe,i)})}function Co(n,i,o){return{instance:n,listener:i,currentTarget:o}}function wl(n,i){for(var o=i+"Capture",u=[];n!==null;){var f=n,g=f.stateNode;f.tag===5&&g!==null&&(f=g,g=Rt(n,o),g!=null&&u.unshift(Co(n,g,f)),g=Rt(n,i),g!=null&&u.push(Co(n,g,f))),n=n.return}return u}function Ta(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Pp(n,i,o,u,f){for(var g=i._reactName,C=[];o!==null&&o!==u;){var G=o,q=G.alternate,ve=G.stateNode;if(q!==null&&q===u)break;G.tag===5&&ve!==null&&(G=ve,f?(q=Rt(o,g),q!=null&&C.unshift(Co(o,q,G))):f||(q=Rt(o,g),q!=null&&C.push(Co(o,q,G)))),o=o.return}C.length!==0&&n.push({event:i,listeners:C})}var vv=/\r\n?/g,_v=/\u0000|\uFFFD/g;function Np(n){return(typeof n=="string"?n:""+n).replace(vv,`
`).replace(_v,"")}function bl(n,i,o){if(i=Np(i),Np(n)!==i&&o)throw Error(t(425))}function El(){}var Au=null,Cu=null;function Ru(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Pu=typeof setTimeout=="function"?setTimeout:void 0,yv=typeof clearTimeout=="function"?clearTimeout:void 0,Lp=typeof Promise=="function"?Promise:void 0,Mv=typeof queueMicrotask=="function"?queueMicrotask:typeof Lp<"u"?function(n){return Lp.resolve(null).then(n).catch(Sv)}:Pu;function Sv(n){setTimeout(function(){throw n})}function Nu(n,i){var o=i,u=0;do{var f=o.nextSibling;if(n.removeChild(o),f&&f.nodeType===8)if(o=f.data,o==="/$"){if(u===0){n.removeChild(f),Bs(i);return}u--}else o!=="$"&&o!=="$?"&&o!=="$!"||u++;o=f}while(o);Bs(i)}function as(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Dp(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var Aa=Math.random().toString(36).slice(2),gr="__reactFiber$"+Aa,Ro="__reactProps$"+Aa,Ir="__reactContainer$"+Aa,Lu="__reactEvents$"+Aa,wv="__reactListeners$"+Aa,bv="__reactHandles$"+Aa;function Xs(n){var i=n[gr];if(i)return i;for(var o=n.parentNode;o;){if(i=o[Ir]||o[gr]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=Dp(n);n!==null;){if(o=n[gr])return o;n=Dp(n)}return i}n=o,o=n.parentNode}return null}function Po(n){return n=n[gr]||n[Ir],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ca(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Tl(n){return n[Ro]||null}var Du=[],Ra=-1;function os(n){return{current:n}}function fn(n){0>Ra||(n.current=Du[Ra],Du[Ra]=null,Ra--)}function an(n,i){Ra++,Du[Ra]=n.current,n.current=i}var ls={},ni=os(ls),Mi=os(!1),js=ls;function Pa(n,i){var o=n.type.contextTypes;if(!o)return ls;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var f={},g;for(g in o)f[g]=i[g];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Si(n){return n=n.childContextTypes,n!=null}function Al(){fn(Mi),fn(ni)}function Ip(n,i,o){if(ni.current!==ls)throw Error(t(168));an(ni,i),an(Mi,o)}function Up(n,i,o){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return o;u=u.getChildContext();for(var f in u)if(!(f in i))throw Error(t(108,Ae(n)||"Unknown",f));return he({},o,u)}function Cl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ls,js=ni.current,an(ni,n),an(Mi,Mi.current),!0}function Fp(n,i,o){var u=n.stateNode;if(!u)throw Error(t(169));o?(n=Up(n,i,js),u.__reactInternalMemoizedMergedChildContext=n,fn(Mi),fn(ni),an(ni,n)):fn(Mi),an(Mi,o)}var Ur=null,Rl=!1,Iu=!1;function Op(n){Ur===null?Ur=[n]:Ur.push(n)}function Ev(n){Rl=!0,Op(n)}function cs(){if(!Iu&&Ur!==null){Iu=!0;var n=0,i=ut;try{var o=Ur;for(ut=1;n<o.length;n++){var u=o[n];do u=u(!0);while(u!==null)}Ur=null,Rl=!1}catch(f){throw Ur!==null&&(Ur=Ur.slice(n+1)),Pi(de,cs),f}finally{ut=i,Iu=!1}}return null}var Na=[],La=0,Pl=null,Nl=0,Hi=[],Gi=0,Ys=null,Fr=1,Or="";function $s(n,i){Na[La++]=Nl,Na[La++]=Pl,Pl=n,Nl=i}function kp(n,i,o){Hi[Gi++]=Fr,Hi[Gi++]=Or,Hi[Gi++]=Ys,Ys=n;var u=Fr;n=Or;var f=32-ue(u)-1;u&=~(1<<f),o+=1;var g=32-ue(i)+f;if(30<g){var C=f-f%5;g=(u&(1<<C)-1).toString(32),u>>=C,f-=C,Fr=1<<32-ue(i)+f|o<<f|u,Or=g+n}else Fr=1<<g|o<<f|u,Or=n}function Uu(n){n.return!==null&&($s(n,1),kp(n,1,0))}function Fu(n){for(;n===Pl;)Pl=Na[--La],Na[La]=null,Nl=Na[--La],Na[La]=null;for(;n===Ys;)Ys=Hi[--Gi],Hi[Gi]=null,Or=Hi[--Gi],Hi[Gi]=null,Fr=Hi[--Gi],Hi[Gi]=null}var Di=null,Ii=null,gn=!1,tr=null;function zp(n,i){var o=Yi(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function Bp(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Di=n,Ii=as(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Di=n,Ii=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Ys!==null?{id:Fr,overflow:Or}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=Yi(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,Di=n,Ii=null,!0):!1;default:return!1}}function Ou(n){return(n.mode&1)!==0&&(n.flags&128)===0}function ku(n){if(gn){var i=Ii;if(i){var o=i;if(!Bp(n,i)){if(Ou(n))throw Error(t(418));i=as(o.nextSibling);var u=Di;i&&Bp(n,i)?zp(u,o):(n.flags=n.flags&-4097|2,gn=!1,Di=n)}}else{if(Ou(n))throw Error(t(418));n.flags=n.flags&-4097|2,gn=!1,Di=n}}}function Vp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Di=n}function Ll(n){if(n!==Di)return!1;if(!gn)return Vp(n),gn=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Ru(n.type,n.memoizedProps)),i&&(i=Ii)){if(Ou(n))throw Hp(),Error(t(418));for(;i;)zp(n,i),i=as(i.nextSibling)}if(Vp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){Ii=as(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}Ii=null}}else Ii=Di?as(n.stateNode.nextSibling):null;return!0}function Hp(){for(var n=Ii;n;)n=as(n.nextSibling)}function Da(){Ii=Di=null,gn=!1}function zu(n){tr===null?tr=[n]:tr.push(n)}var Tv=A.ReactCurrentBatchConfig;function No(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var u=o.stateNode}if(!u)throw Error(t(147,n));var f=u,g=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===g?i.ref:(i=function(C){var G=f.refs;C===null?delete G[g]:G[g]=C},i._stringRef=g,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function Dl(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Gp(n){var i=n._init;return i(n._payload)}function Wp(n){function i(oe,ee){if(n){var me=oe.deletions;me===null?(oe.deletions=[ee],oe.flags|=16):me.push(ee)}}function o(oe,ee){if(!n)return null;for(;ee!==null;)i(oe,ee),ee=ee.sibling;return null}function u(oe,ee){for(oe=new Map;ee!==null;)ee.key!==null?oe.set(ee.key,ee):oe.set(ee.index,ee),ee=ee.sibling;return oe}function f(oe,ee){return oe=xs(oe,ee),oe.index=0,oe.sibling=null,oe}function g(oe,ee,me){return oe.index=me,n?(me=oe.alternate,me!==null?(me=me.index,me<ee?(oe.flags|=2,ee):me):(oe.flags|=2,ee)):(oe.flags|=1048576,ee)}function C(oe){return n&&oe.alternate===null&&(oe.flags|=2),oe}function G(oe,ee,me,Be){return ee===null||ee.tag!==6?(ee=Pd(me,oe.mode,Be),ee.return=oe,ee):(ee=f(ee,me),ee.return=oe,ee)}function q(oe,ee,me,Be){var ht=me.type;return ht===V?Ie(oe,ee,me.props.children,Be,me.key):ee!==null&&(ee.elementType===ht||typeof ht=="object"&&ht!==null&&ht.$$typeof===fe&&Gp(ht)===ee.type)?(Be=f(ee,me.props),Be.ref=No(oe,ee,me),Be.return=oe,Be):(Be=ic(me.type,me.key,me.props,null,oe.mode,Be),Be.ref=No(oe,ee,me),Be.return=oe,Be)}function ve(oe,ee,me,Be){return ee===null||ee.tag!==4||ee.stateNode.containerInfo!==me.containerInfo||ee.stateNode.implementation!==me.implementation?(ee=Nd(me,oe.mode,Be),ee.return=oe,ee):(ee=f(ee,me.children||[]),ee.return=oe,ee)}function Ie(oe,ee,me,Be,ht){return ee===null||ee.tag!==7?(ee=na(me,oe.mode,Be,ht),ee.return=oe,ee):(ee=f(ee,me),ee.return=oe,ee)}function Fe(oe,ee,me){if(typeof ee=="string"&&ee!==""||typeof ee=="number")return ee=Pd(""+ee,oe.mode,me),ee.return=oe,ee;if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case O:return me=ic(ee.type,ee.key,ee.props,null,oe.mode,me),me.ref=No(oe,null,ee),me.return=oe,me;case F:return ee=Nd(ee,oe.mode,me),ee.return=oe,ee;case fe:var Be=ee._init;return Fe(oe,Be(ee._payload),me)}if(Wt(ee)||xe(ee))return ee=na(ee,oe.mode,me,null),ee.return=oe,ee;Dl(oe,ee)}return null}function De(oe,ee,me,Be){var ht=ee!==null?ee.key:null;if(typeof me=="string"&&me!==""||typeof me=="number")return ht!==null?null:G(oe,ee,""+me,Be);if(typeof me=="object"&&me!==null){switch(me.$$typeof){case O:return me.key===ht?q(oe,ee,me,Be):null;case F:return me.key===ht?ve(oe,ee,me,Be):null;case fe:return ht=me._init,De(oe,ee,ht(me._payload),Be)}if(Wt(me)||xe(me))return ht!==null?null:Ie(oe,ee,me,Be,null);Dl(oe,me)}return null}function Je(oe,ee,me,Be,ht){if(typeof Be=="string"&&Be!==""||typeof Be=="number")return oe=oe.get(me)||null,G(ee,oe,""+Be,ht);if(typeof Be=="object"&&Be!==null){switch(Be.$$typeof){case O:return oe=oe.get(Be.key===null?me:Be.key)||null,q(ee,oe,Be,ht);case F:return oe=oe.get(Be.key===null?me:Be.key)||null,ve(ee,oe,Be,ht);case fe:var yt=Be._init;return Je(oe,ee,me,yt(Be._payload),ht)}if(Wt(Be)||xe(Be))return oe=oe.get(me)||null,Ie(ee,oe,Be,ht,null);Dl(ee,Be)}return null}function ct(oe,ee,me,Be){for(var ht=null,yt=null,Mt=ee,Et=ee=0,jn=null;Mt!==null&&Et<me.length;Et++){Mt.index>Et?(jn=Mt,Mt=null):jn=Mt.sibling;var Zt=De(oe,Mt,me[Et],Be);if(Zt===null){Mt===null&&(Mt=jn);break}n&&Mt&&Zt.alternate===null&&i(oe,Mt),ee=g(Zt,ee,Et),yt===null?ht=Zt:yt.sibling=Zt,yt=Zt,Mt=jn}if(Et===me.length)return o(oe,Mt),gn&&$s(oe,Et),ht;if(Mt===null){for(;Et<me.length;Et++)Mt=Fe(oe,me[Et],Be),Mt!==null&&(ee=g(Mt,ee,Et),yt===null?ht=Mt:yt.sibling=Mt,yt=Mt);return gn&&$s(oe,Et),ht}for(Mt=u(oe,Mt);Et<me.length;Et++)jn=Je(Mt,oe,Et,me[Et],Be),jn!==null&&(n&&jn.alternate!==null&&Mt.delete(jn.key===null?Et:jn.key),ee=g(jn,ee,Et),yt===null?ht=jn:yt.sibling=jn,yt=jn);return n&&Mt.forEach(function(vs){return i(oe,vs)}),gn&&$s(oe,Et),ht}function dt(oe,ee,me,Be){var ht=xe(me);if(typeof ht!="function")throw Error(t(150));if(me=ht.call(me),me==null)throw Error(t(151));for(var yt=ht=null,Mt=ee,Et=ee=0,jn=null,Zt=me.next();Mt!==null&&!Zt.done;Et++,Zt=me.next()){Mt.index>Et?(jn=Mt,Mt=null):jn=Mt.sibling;var vs=De(oe,Mt,Zt.value,Be);if(vs===null){Mt===null&&(Mt=jn);break}n&&Mt&&vs.alternate===null&&i(oe,Mt),ee=g(vs,ee,Et),yt===null?ht=vs:yt.sibling=vs,yt=vs,Mt=jn}if(Zt.done)return o(oe,Mt),gn&&$s(oe,Et),ht;if(Mt===null){for(;!Zt.done;Et++,Zt=me.next())Zt=Fe(oe,Zt.value,Be),Zt!==null&&(ee=g(Zt,ee,Et),yt===null?ht=Zt:yt.sibling=Zt,yt=Zt);return gn&&$s(oe,Et),ht}for(Mt=u(oe,Mt);!Zt.done;Et++,Zt=me.next())Zt=Je(Mt,oe,Et,Zt.value,Be),Zt!==null&&(n&&Zt.alternate!==null&&Mt.delete(Zt.key===null?Et:Zt.key),ee=g(Zt,ee,Et),yt===null?ht=Zt:yt.sibling=Zt,yt=Zt);return n&&Mt.forEach(function(s_){return i(oe,s_)}),gn&&$s(oe,Et),ht}function Nn(oe,ee,me,Be){if(typeof me=="object"&&me!==null&&me.type===V&&me.key===null&&(me=me.props.children),typeof me=="object"&&me!==null){switch(me.$$typeof){case O:e:{for(var ht=me.key,yt=ee;yt!==null;){if(yt.key===ht){if(ht=me.type,ht===V){if(yt.tag===7){o(oe,yt.sibling),ee=f(yt,me.props.children),ee.return=oe,oe=ee;break e}}else if(yt.elementType===ht||typeof ht=="object"&&ht!==null&&ht.$$typeof===fe&&Gp(ht)===yt.type){o(oe,yt.sibling),ee=f(yt,me.props),ee.ref=No(oe,yt,me),ee.return=oe,oe=ee;break e}o(oe,yt);break}else i(oe,yt);yt=yt.sibling}me.type===V?(ee=na(me.props.children,oe.mode,Be,me.key),ee.return=oe,oe=ee):(Be=ic(me.type,me.key,me.props,null,oe.mode,Be),Be.ref=No(oe,ee,me),Be.return=oe,oe=Be)}return C(oe);case F:e:{for(yt=me.key;ee!==null;){if(ee.key===yt)if(ee.tag===4&&ee.stateNode.containerInfo===me.containerInfo&&ee.stateNode.implementation===me.implementation){o(oe,ee.sibling),ee=f(ee,me.children||[]),ee.return=oe,oe=ee;break e}else{o(oe,ee);break}else i(oe,ee);ee=ee.sibling}ee=Nd(me,oe.mode,Be),ee.return=oe,oe=ee}return C(oe);case fe:return yt=me._init,Nn(oe,ee,yt(me._payload),Be)}if(Wt(me))return ct(oe,ee,me,Be);if(xe(me))return dt(oe,ee,me,Be);Dl(oe,me)}return typeof me=="string"&&me!==""||typeof me=="number"?(me=""+me,ee!==null&&ee.tag===6?(o(oe,ee.sibling),ee=f(ee,me),ee.return=oe,oe=ee):(o(oe,ee),ee=Pd(me,oe.mode,Be),ee.return=oe,oe=ee),C(oe)):o(oe,ee)}return Nn}var Ia=Wp(!0),Xp=Wp(!1),Il=os(null),Ul=null,Ua=null,Bu=null;function Vu(){Bu=Ua=Ul=null}function Hu(n){var i=Il.current;fn(Il),n._currentValue=i}function Gu(n,i,o){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===o)break;n=n.return}}function Fa(n,i){Ul=n,Bu=Ua=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(wi=!0),n.firstContext=null)}function Wi(n){var i=n._currentValue;if(Bu!==n)if(n={context:n,memoizedValue:i,next:null},Ua===null){if(Ul===null)throw Error(t(308));Ua=n,Ul.dependencies={lanes:0,firstContext:n}}else Ua=Ua.next=n;return i}var qs=null;function Wu(n){qs===null?qs=[n]:qs.push(n)}function jp(n,i,o,u){var f=i.interleaved;return f===null?(o.next=o,Wu(i)):(o.next=f.next,f.next=o),i.interleaved=o,kr(n,u)}function kr(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var us=!1;function Xu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Yp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function zr(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function ds(n,i,o){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(jt&2)!==0){var f=u.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),u.pending=i,kr(n,o)}return f=u.interleaved,f===null?(i.next=i,Wu(u)):(i.next=f.next,f.next=i),u.interleaved=i,kr(n,o)}function Fl(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,o|=u,i.lanes=o,Pn(n,o)}}function $p(n,i){var o=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,o===u)){var f=null,g=null;if(o=o.firstBaseUpdate,o!==null){do{var C={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};g===null?f=g=C:g=g.next=C,o=o.next}while(o!==null);g===null?f=g=i:g=g.next=i}else f=g=i;o={baseState:u.baseState,firstBaseUpdate:f,lastBaseUpdate:g,shared:u.shared,effects:u.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function Ol(n,i,o,u){var f=n.updateQueue;us=!1;var g=f.firstBaseUpdate,C=f.lastBaseUpdate,G=f.shared.pending;if(G!==null){f.shared.pending=null;var q=G,ve=q.next;q.next=null,C===null?g=ve:C.next=ve,C=q;var Ie=n.alternate;Ie!==null&&(Ie=Ie.updateQueue,G=Ie.lastBaseUpdate,G!==C&&(G===null?Ie.firstBaseUpdate=ve:G.next=ve,Ie.lastBaseUpdate=q))}if(g!==null){var Fe=f.baseState;C=0,Ie=ve=q=null,G=g;do{var De=G.lane,Je=G.eventTime;if((u&De)===De){Ie!==null&&(Ie=Ie.next={eventTime:Je,lane:0,tag:G.tag,payload:G.payload,callback:G.callback,next:null});e:{var ct=n,dt=G;switch(De=i,Je=o,dt.tag){case 1:if(ct=dt.payload,typeof ct=="function"){Fe=ct.call(Je,Fe,De);break e}Fe=ct;break e;case 3:ct.flags=ct.flags&-65537|128;case 0:if(ct=dt.payload,De=typeof ct=="function"?ct.call(Je,Fe,De):ct,De==null)break e;Fe=he({},Fe,De);break e;case 2:us=!0}}G.callback!==null&&G.lane!==0&&(n.flags|=64,De=f.effects,De===null?f.effects=[G]:De.push(G))}else Je={eventTime:Je,lane:De,tag:G.tag,payload:G.payload,callback:G.callback,next:null},Ie===null?(ve=Ie=Je,q=Fe):Ie=Ie.next=Je,C|=De;if(G=G.next,G===null){if(G=f.shared.pending,G===null)break;De=G,G=De.next,De.next=null,f.lastBaseUpdate=De,f.shared.pending=null}}while(!0);if(Ie===null&&(q=Fe),f.baseState=q,f.firstBaseUpdate=ve,f.lastBaseUpdate=Ie,i=f.shared.interleaved,i!==null){f=i;do C|=f.lane,f=f.next;while(f!==i)}else g===null&&(f.shared.lanes=0);Js|=C,n.lanes=C,n.memoizedState=Fe}}function qp(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],f=u.callback;if(f!==null){if(u.callback=null,u=o,typeof f!="function")throw Error(t(191,f));f.call(u)}}}var Lo={},xr=os(Lo),Do=os(Lo),Io=os(Lo);function Zs(n){if(n===Lo)throw Error(t(174));return n}function ju(n,i){switch(an(Io,i),an(Do,n),an(xr,Lo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:b(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=b(i,n)}fn(xr),an(xr,i)}function Oa(){fn(xr),fn(Do),fn(Io)}function Zp(n){Zs(Io.current);var i=Zs(xr.current),o=b(i,n.type);i!==o&&(an(Do,n),an(xr,o))}function Yu(n){Do.current===n&&(fn(xr),fn(Do))}var vn=os(0);function kl(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var $u=[];function qu(){for(var n=0;n<$u.length;n++)$u[n]._workInProgressVersionPrimary=null;$u.length=0}var zl=A.ReactCurrentDispatcher,Zu=A.ReactCurrentBatchConfig,Ks=0,_n=null,Fn=null,Wn=null,Bl=!1,Uo=!1,Fo=0,Av=0;function ii(){throw Error(t(321))}function Ku(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!er(n[o],i[o]))return!1;return!0}function Ju(n,i,o,u,f,g){if(Ks=g,_n=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,zl.current=n===null||n.memoizedState===null?Nv:Lv,n=o(u,f),Uo){g=0;do{if(Uo=!1,Fo=0,25<=g)throw Error(t(301));g+=1,Wn=Fn=null,i.updateQueue=null,zl.current=Dv,n=o(u,f)}while(Uo)}if(zl.current=Gl,i=Fn!==null&&Fn.next!==null,Ks=0,Wn=Fn=_n=null,Bl=!1,i)throw Error(t(300));return n}function Qu(){var n=Fo!==0;return Fo=0,n}function vr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wn===null?_n.memoizedState=Wn=n:Wn=Wn.next=n,Wn}function Xi(){if(Fn===null){var n=_n.alternate;n=n!==null?n.memoizedState:null}else n=Fn.next;var i=Wn===null?_n.memoizedState:Wn.next;if(i!==null)Wn=i,Fn=n;else{if(n===null)throw Error(t(310));Fn=n,n={memoizedState:Fn.memoizedState,baseState:Fn.baseState,baseQueue:Fn.baseQueue,queue:Fn.queue,next:null},Wn===null?_n.memoizedState=Wn=n:Wn=Wn.next=n}return Wn}function Oo(n,i){return typeof i=="function"?i(n):i}function ed(n){var i=Xi(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=Fn,f=u.baseQueue,g=o.pending;if(g!==null){if(f!==null){var C=f.next;f.next=g.next,g.next=C}u.baseQueue=f=g,o.pending=null}if(f!==null){g=f.next,u=u.baseState;var G=C=null,q=null,ve=g;do{var Ie=ve.lane;if((Ks&Ie)===Ie)q!==null&&(q=q.next={lane:0,action:ve.action,hasEagerState:ve.hasEagerState,eagerState:ve.eagerState,next:null}),u=ve.hasEagerState?ve.eagerState:n(u,ve.action);else{var Fe={lane:Ie,action:ve.action,hasEagerState:ve.hasEagerState,eagerState:ve.eagerState,next:null};q===null?(G=q=Fe,C=u):q=q.next=Fe,_n.lanes|=Ie,Js|=Ie}ve=ve.next}while(ve!==null&&ve!==g);q===null?C=u:q.next=G,er(u,i.memoizedState)||(wi=!0),i.memoizedState=u,i.baseState=C,i.baseQueue=q,o.lastRenderedState=u}if(n=o.interleaved,n!==null){f=n;do g=f.lane,_n.lanes|=g,Js|=g,f=f.next;while(f!==n)}else f===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function td(n){var i=Xi(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=o.dispatch,f=o.pending,g=i.memoizedState;if(f!==null){o.pending=null;var C=f=f.next;do g=n(g,C.action),C=C.next;while(C!==f);er(g,i.memoizedState)||(wi=!0),i.memoizedState=g,i.baseQueue===null&&(i.baseState=g),o.lastRenderedState=g}return[g,u]}function Kp(){}function Jp(n,i){var o=_n,u=Xi(),f=i(),g=!er(u.memoizedState,f);if(g&&(u.memoizedState=f,wi=!0),u=u.queue,nd(tm.bind(null,o,u,n),[n]),u.getSnapshot!==i||g||Wn!==null&&Wn.memoizedState.tag&1){if(o.flags|=2048,ko(9,em.bind(null,o,u,f,i),void 0,null),Xn===null)throw Error(t(349));(Ks&30)!==0||Qp(o,i,f)}return f}function Qp(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=_n.updateQueue,i===null?(i={lastEffect:null,stores:null},_n.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function em(n,i,o,u){i.value=o,i.getSnapshot=u,nm(i)&&im(n)}function tm(n,i,o){return o(function(){nm(i)&&im(n)})}function nm(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!er(n,o)}catch{return!0}}function im(n){var i=kr(n,1);i!==null&&sr(i,n,1,-1)}function rm(n){var i=vr();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Oo,lastRenderedState:n},i.queue=n,n=n.dispatch=Pv.bind(null,_n,n),[i.memoizedState,n]}function ko(n,i,o,u){return n={tag:n,create:i,destroy:o,deps:u,next:null},i=_n.updateQueue,i===null?(i={lastEffect:null,stores:null},_n.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(u=o.next,o.next=n,n.next=u,i.lastEffect=n)),n}function sm(){return Xi().memoizedState}function Vl(n,i,o,u){var f=vr();_n.flags|=n,f.memoizedState=ko(1|i,o,void 0,u===void 0?null:u)}function Hl(n,i,o,u){var f=Xi();u=u===void 0?null:u;var g=void 0;if(Fn!==null){var C=Fn.memoizedState;if(g=C.destroy,u!==null&&Ku(u,C.deps)){f.memoizedState=ko(i,o,g,u);return}}_n.flags|=n,f.memoizedState=ko(1|i,o,g,u)}function am(n,i){return Vl(8390656,8,n,i)}function nd(n,i){return Hl(2048,8,n,i)}function om(n,i){return Hl(4,2,n,i)}function lm(n,i){return Hl(4,4,n,i)}function cm(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function um(n,i,o){return o=o!=null?o.concat([n]):null,Hl(4,4,cm.bind(null,i,n),o)}function id(){}function dm(n,i){var o=Xi();i=i===void 0?null:i;var u=o.memoizedState;return u!==null&&i!==null&&Ku(i,u[1])?u[0]:(o.memoizedState=[n,i],n)}function fm(n,i){var o=Xi();i=i===void 0?null:i;var u=o.memoizedState;return u!==null&&i!==null&&Ku(i,u[1])?u[0]:(n=n(),o.memoizedState=[n,i],n)}function hm(n,i,o){return(Ks&21)===0?(n.baseState&&(n.baseState=!1,wi=!0),n.memoizedState=o):(er(o,i)||(o=ke(),_n.lanes|=o,Js|=o,n.baseState=!0),i)}function Cv(n,i){var o=ut;ut=o!==0&&4>o?o:4,n(!0);var u=Zu.transition;Zu.transition={};try{n(!1),i()}finally{ut=o,Zu.transition=u}}function pm(){return Xi().memoizedState}function Rv(n,i,o){var u=ms(n);if(o={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null},mm(n))gm(i,o);else if(o=jp(n,i,o,u),o!==null){var f=pi();sr(o,n,u,f),xm(o,i,u)}}function Pv(n,i,o){var u=ms(n),f={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null};if(mm(n))gm(i,f);else{var g=n.alternate;if(n.lanes===0&&(g===null||g.lanes===0)&&(g=i.lastRenderedReducer,g!==null))try{var C=i.lastRenderedState,G=g(C,o);if(f.hasEagerState=!0,f.eagerState=G,er(G,C)){var q=i.interleaved;q===null?(f.next=f,Wu(i)):(f.next=q.next,q.next=f),i.interleaved=f;return}}catch{}finally{}o=jp(n,i,f,u),o!==null&&(f=pi(),sr(o,n,u,f),xm(o,i,u))}}function mm(n){var i=n.alternate;return n===_n||i!==null&&i===_n}function gm(n,i){Uo=Bl=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function xm(n,i,o){if((o&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,o|=u,i.lanes=o,Pn(n,o)}}var Gl={readContext:Wi,useCallback:ii,useContext:ii,useEffect:ii,useImperativeHandle:ii,useInsertionEffect:ii,useLayoutEffect:ii,useMemo:ii,useReducer:ii,useRef:ii,useState:ii,useDebugValue:ii,useDeferredValue:ii,useTransition:ii,useMutableSource:ii,useSyncExternalStore:ii,useId:ii,unstable_isNewReconciler:!1},Nv={readContext:Wi,useCallback:function(n,i){return vr().memoizedState=[n,i===void 0?null:i],n},useContext:Wi,useEffect:am,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,Vl(4194308,4,cm.bind(null,i,n),o)},useLayoutEffect:function(n,i){return Vl(4194308,4,n,i)},useInsertionEffect:function(n,i){return Vl(4,2,n,i)},useMemo:function(n,i){var o=vr();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var u=vr();return i=o!==void 0?o(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=Rv.bind(null,_n,n),[u.memoizedState,n]},useRef:function(n){var i=vr();return n={current:n},i.memoizedState=n},useState:rm,useDebugValue:id,useDeferredValue:function(n){return vr().memoizedState=n},useTransition:function(){var n=rm(!1),i=n[0];return n=Cv.bind(null,n[1]),vr().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var u=_n,f=vr();if(gn){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),Xn===null)throw Error(t(349));(Ks&30)!==0||Qp(u,i,o)}f.memoizedState=o;var g={value:o,getSnapshot:i};return f.queue=g,am(tm.bind(null,u,g,n),[n]),u.flags|=2048,ko(9,em.bind(null,u,g,o,i),void 0,null),o},useId:function(){var n=vr(),i=Xn.identifierPrefix;if(gn){var o=Or,u=Fr;o=(u&~(1<<32-ue(u)-1)).toString(32)+o,i=":"+i+"R"+o,o=Fo++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=Av++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Lv={readContext:Wi,useCallback:dm,useContext:Wi,useEffect:nd,useImperativeHandle:um,useInsertionEffect:om,useLayoutEffect:lm,useMemo:fm,useReducer:ed,useRef:sm,useState:function(){return ed(Oo)},useDebugValue:id,useDeferredValue:function(n){var i=Xi();return hm(i,Fn.memoizedState,n)},useTransition:function(){var n=ed(Oo)[0],i=Xi().memoizedState;return[n,i]},useMutableSource:Kp,useSyncExternalStore:Jp,useId:pm,unstable_isNewReconciler:!1},Dv={readContext:Wi,useCallback:dm,useContext:Wi,useEffect:nd,useImperativeHandle:um,useInsertionEffect:om,useLayoutEffect:lm,useMemo:fm,useReducer:td,useRef:sm,useState:function(){return td(Oo)},useDebugValue:id,useDeferredValue:function(n){var i=Xi();return Fn===null?i.memoizedState=n:hm(i,Fn.memoizedState,n)},useTransition:function(){var n=td(Oo)[0],i=Xi().memoizedState;return[n,i]},useMutableSource:Kp,useSyncExternalStore:Jp,useId:pm,unstable_isNewReconciler:!1};function nr(n,i){if(n&&n.defaultProps){i=he({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function rd(n,i,o,u){i=n.memoizedState,o=o(u,i),o=o==null?i:he({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var Wl={isMounted:function(n){return(n=n._reactInternals)?bn(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var u=pi(),f=ms(n),g=zr(u,f);g.payload=i,o!=null&&(g.callback=o),i=ds(n,g,f),i!==null&&(sr(i,n,f,u),Fl(i,n,f))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var u=pi(),f=ms(n),g=zr(u,f);g.tag=1,g.payload=i,o!=null&&(g.callback=o),i=ds(n,g,f),i!==null&&(sr(i,n,f,u),Fl(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=pi(),u=ms(n),f=zr(o,u);f.tag=2,i!=null&&(f.callback=i),i=ds(n,f,u),i!==null&&(sr(i,n,u,o),Fl(i,n,u))}};function vm(n,i,o,u,f,g,C){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,g,C):i.prototype&&i.prototype.isPureReactComponent?!bo(o,u)||!bo(f,g):!0}function _m(n,i,o){var u=!1,f=ls,g=i.contextType;return typeof g=="object"&&g!==null?g=Wi(g):(f=Si(i)?js:ni.current,u=i.contextTypes,g=(u=u!=null)?Pa(n,f):ls),i=new i(o,g),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Wl,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=g),i}function ym(n,i,o,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,u),i.state!==n&&Wl.enqueueReplaceState(i,i.state,null)}function sd(n,i,o,u){var f=n.stateNode;f.props=o,f.state=n.memoizedState,f.refs={},Xu(n);var g=i.contextType;typeof g=="object"&&g!==null?f.context=Wi(g):(g=Si(i)?js:ni.current,f.context=Pa(n,g)),f.state=n.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(rd(n,i,g,o),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Wl.enqueueReplaceState(f,f.state,null),Ol(n,o,f,u),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function ka(n,i){try{var o="",u=i;do o+=et(u),u=u.return;while(u);var f=o}catch(g){f=`
Error generating stack: `+g.message+`
`+g.stack}return{value:n,source:i,stack:f,digest:null}}function ad(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function od(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var Iv=typeof WeakMap=="function"?WeakMap:Map;function Mm(n,i,o){o=zr(-1,o),o.tag=3,o.payload={element:null};var u=i.value;return o.callback=function(){Kl||(Kl=!0,Sd=u),od(n,i)},o}function Sm(n,i,o){o=zr(-1,o),o.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var f=i.value;o.payload=function(){return u(f)},o.callback=function(){od(n,i)}}var g=n.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(o.callback=function(){od(n,i),typeof u!="function"&&(hs===null?hs=new Set([this]):hs.add(this));var C=i.stack;this.componentDidCatch(i.value,{componentStack:C!==null?C:""})}),o}function wm(n,i,o){var u=n.pingCache;if(u===null){u=n.pingCache=new Iv;var f=new Set;u.set(i,f)}else f=u.get(i),f===void 0&&(f=new Set,u.set(i,f));f.has(o)||(f.add(o),n=$v.bind(null,n,i,o),i.then(n,n))}function bm(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Em(n,i,o,u,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=zr(-1,1),i.tag=2,ds(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var Uv=A.ReactCurrentOwner,wi=!1;function hi(n,i,o,u){i.child=n===null?Xp(i,null,o,u):Ia(i,n.child,o,u)}function Tm(n,i,o,u,f){o=o.render;var g=i.ref;return Fa(i,f),u=Ju(n,i,o,u,g,f),o=Qu(),n!==null&&!wi?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Br(n,i,f)):(gn&&o&&Uu(i),i.flags|=1,hi(n,i,u,f),i.child)}function Am(n,i,o,u,f){if(n===null){var g=o.type;return typeof g=="function"&&!Rd(g)&&g.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=g,Cm(n,i,g,u,f)):(n=ic(o.type,null,u,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(g=n.child,(n.lanes&f)===0){var C=g.memoizedProps;if(o=o.compare,o=o!==null?o:bo,o(C,u)&&n.ref===i.ref)return Br(n,i,f)}return i.flags|=1,n=xs(g,u),n.ref=i.ref,n.return=i,i.child=n}function Cm(n,i,o,u,f){if(n!==null){var g=n.memoizedProps;if(bo(g,u)&&n.ref===i.ref)if(wi=!1,i.pendingProps=u=g,(n.lanes&f)!==0)(n.flags&131072)!==0&&(wi=!0);else return i.lanes=n.lanes,Br(n,i,f)}return ld(n,i,o,u,f)}function Rm(n,i,o){var u=i.pendingProps,f=u.children,g=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},an(Ba,Ui),Ui|=o;else{if((o&1073741824)===0)return n=g!==null?g.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,an(Ba,Ui),Ui|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=g!==null?g.baseLanes:o,an(Ba,Ui),Ui|=u}else g!==null?(u=g.baseLanes|o,i.memoizedState=null):u=o,an(Ba,Ui),Ui|=u;return hi(n,i,f,o),i.child}function Pm(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function ld(n,i,o,u,f){var g=Si(o)?js:ni.current;return g=Pa(i,g),Fa(i,f),o=Ju(n,i,o,u,g,f),u=Qu(),n!==null&&!wi?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Br(n,i,f)):(gn&&u&&Uu(i),i.flags|=1,hi(n,i,o,f),i.child)}function Nm(n,i,o,u,f){if(Si(o)){var g=!0;Cl(i)}else g=!1;if(Fa(i,f),i.stateNode===null)jl(n,i),_m(i,o,u),sd(i,o,u,f),u=!0;else if(n===null){var C=i.stateNode,G=i.memoizedProps;C.props=G;var q=C.context,ve=o.contextType;typeof ve=="object"&&ve!==null?ve=Wi(ve):(ve=Si(o)?js:ni.current,ve=Pa(i,ve));var Ie=o.getDerivedStateFromProps,Fe=typeof Ie=="function"||typeof C.getSnapshotBeforeUpdate=="function";Fe||typeof C.UNSAFE_componentWillReceiveProps!="function"&&typeof C.componentWillReceiveProps!="function"||(G!==u||q!==ve)&&ym(i,C,u,ve),us=!1;var De=i.memoizedState;C.state=De,Ol(i,u,C,f),q=i.memoizedState,G!==u||De!==q||Mi.current||us?(typeof Ie=="function"&&(rd(i,o,Ie,u),q=i.memoizedState),(G=us||vm(i,o,G,u,De,q,ve))?(Fe||typeof C.UNSAFE_componentWillMount!="function"&&typeof C.componentWillMount!="function"||(typeof C.componentWillMount=="function"&&C.componentWillMount(),typeof C.UNSAFE_componentWillMount=="function"&&C.UNSAFE_componentWillMount()),typeof C.componentDidMount=="function"&&(i.flags|=4194308)):(typeof C.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=q),C.props=u,C.state=q,C.context=ve,u=G):(typeof C.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{C=i.stateNode,Yp(n,i),G=i.memoizedProps,ve=i.type===i.elementType?G:nr(i.type,G),C.props=ve,Fe=i.pendingProps,De=C.context,q=o.contextType,typeof q=="object"&&q!==null?q=Wi(q):(q=Si(o)?js:ni.current,q=Pa(i,q));var Je=o.getDerivedStateFromProps;(Ie=typeof Je=="function"||typeof C.getSnapshotBeforeUpdate=="function")||typeof C.UNSAFE_componentWillReceiveProps!="function"&&typeof C.componentWillReceiveProps!="function"||(G!==Fe||De!==q)&&ym(i,C,u,q),us=!1,De=i.memoizedState,C.state=De,Ol(i,u,C,f);var ct=i.memoizedState;G!==Fe||De!==ct||Mi.current||us?(typeof Je=="function"&&(rd(i,o,Je,u),ct=i.memoizedState),(ve=us||vm(i,o,ve,u,De,ct,q)||!1)?(Ie||typeof C.UNSAFE_componentWillUpdate!="function"&&typeof C.componentWillUpdate!="function"||(typeof C.componentWillUpdate=="function"&&C.componentWillUpdate(u,ct,q),typeof C.UNSAFE_componentWillUpdate=="function"&&C.UNSAFE_componentWillUpdate(u,ct,q)),typeof C.componentDidUpdate=="function"&&(i.flags|=4),typeof C.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof C.componentDidUpdate!="function"||G===n.memoizedProps&&De===n.memoizedState||(i.flags|=4),typeof C.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&De===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=ct),C.props=u,C.state=ct,C.context=q,u=ve):(typeof C.componentDidUpdate!="function"||G===n.memoizedProps&&De===n.memoizedState||(i.flags|=4),typeof C.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&De===n.memoizedState||(i.flags|=1024),u=!1)}return cd(n,i,o,u,g,f)}function cd(n,i,o,u,f,g){Pm(n,i);var C=(i.flags&128)!==0;if(!u&&!C)return f&&Fp(i,o,!1),Br(n,i,g);u=i.stateNode,Uv.current=i;var G=C&&typeof o.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&C?(i.child=Ia(i,n.child,null,g),i.child=Ia(i,null,G,g)):hi(n,i,G,g),i.memoizedState=u.state,f&&Fp(i,o,!0),i.child}function Lm(n){var i=n.stateNode;i.pendingContext?Ip(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Ip(n,i.context,!1),ju(n,i.containerInfo)}function Dm(n,i,o,u,f){return Da(),zu(f),i.flags|=256,hi(n,i,o,u),i.child}var ud={dehydrated:null,treeContext:null,retryLane:0};function dd(n){return{baseLanes:n,cachePool:null,transitions:null}}function Im(n,i,o){var u=i.pendingProps,f=vn.current,g=!1,C=(i.flags&128)!==0,G;if((G=C)||(G=n!==null&&n.memoizedState===null?!1:(f&2)!==0),G?(g=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),an(vn,f&1),n===null)return ku(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(C=u.children,n=u.fallback,g?(u=i.mode,g=i.child,C={mode:"hidden",children:C},(u&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=C):g=rc(C,u,0,null),n=na(n,u,o,null),g.return=i,n.return=i,g.sibling=n,i.child=g,i.child.memoizedState=dd(o),i.memoizedState=ud,n):fd(i,C));if(f=n.memoizedState,f!==null&&(G=f.dehydrated,G!==null))return Fv(n,i,C,u,G,f,o);if(g){g=u.fallback,C=i.mode,f=n.child,G=f.sibling;var q={mode:"hidden",children:u.children};return(C&1)===0&&i.child!==f?(u=i.child,u.childLanes=0,u.pendingProps=q,i.deletions=null):(u=xs(f,q),u.subtreeFlags=f.subtreeFlags&14680064),G!==null?g=xs(G,g):(g=na(g,C,o,null),g.flags|=2),g.return=i,u.return=i,u.sibling=g,i.child=u,u=g,g=i.child,C=n.child.memoizedState,C=C===null?dd(o):{baseLanes:C.baseLanes|o,cachePool:null,transitions:C.transitions},g.memoizedState=C,g.childLanes=n.childLanes&~o,i.memoizedState=ud,u}return g=n.child,n=g.sibling,u=xs(g,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=o),u.return=i,u.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=u,i.memoizedState=null,u}function fd(n,i){return i=rc({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Xl(n,i,o,u){return u!==null&&zu(u),Ia(i,n.child,null,o),n=fd(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Fv(n,i,o,u,f,g,C){if(o)return i.flags&256?(i.flags&=-257,u=ad(Error(t(422))),Xl(n,i,C,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(g=u.fallback,f=i.mode,u=rc({mode:"visible",children:u.children},f,0,null),g=na(g,f,C,null),g.flags|=2,u.return=i,g.return=i,u.sibling=g,i.child=u,(i.mode&1)!==0&&Ia(i,n.child,null,C),i.child.memoizedState=dd(C),i.memoizedState=ud,g);if((i.mode&1)===0)return Xl(n,i,C,null);if(f.data==="$!"){if(u=f.nextSibling&&f.nextSibling.dataset,u)var G=u.dgst;return u=G,g=Error(t(419)),u=ad(g,u,void 0),Xl(n,i,C,u)}if(G=(C&n.childLanes)!==0,wi||G){if(u=Xn,u!==null){switch(C&-C){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(u.suspendedLanes|C))!==0?0:f,f!==0&&f!==g.retryLane&&(g.retryLane=f,kr(n,f),sr(u,n,f,-1))}return Cd(),u=ad(Error(t(421))),Xl(n,i,C,u)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=qv.bind(null,n),f._reactRetry=i,null):(n=g.treeContext,Ii=as(f.nextSibling),Di=i,gn=!0,tr=null,n!==null&&(Hi[Gi++]=Fr,Hi[Gi++]=Or,Hi[Gi++]=Ys,Fr=n.id,Or=n.overflow,Ys=i),i=fd(i,u.children),i.flags|=4096,i)}function Um(n,i,o){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),Gu(n.return,i,o)}function hd(n,i,o,u,f){var g=n.memoizedState;g===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:o,tailMode:f}:(g.isBackwards=i,g.rendering=null,g.renderingStartTime=0,g.last=u,g.tail=o,g.tailMode=f)}function Fm(n,i,o){var u=i.pendingProps,f=u.revealOrder,g=u.tail;if(hi(n,i,u.children,o),u=vn.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Um(n,o,i);else if(n.tag===19)Um(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(an(vn,u),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(o=i.child,f=null;o!==null;)n=o.alternate,n!==null&&kl(n)===null&&(f=o),o=o.sibling;o=f,o===null?(f=i.child,i.child=null):(f=o.sibling,o.sibling=null),hd(i,!1,f,o,g);break;case"backwards":for(o=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&kl(n)===null){i.child=f;break}n=f.sibling,f.sibling=o,o=f,f=n}hd(i,!0,o,null,g);break;case"together":hd(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function jl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Br(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),Js|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=xs(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=xs(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function Ov(n,i,o){switch(i.tag){case 3:Lm(i),Da();break;case 5:Zp(i);break;case 1:Si(i.type)&&Cl(i);break;case 4:ju(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,f=i.memoizedProps.value;an(Il,u._currentValue),u._currentValue=f;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(an(vn,vn.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?Im(n,i,o):(an(vn,vn.current&1),n=Br(n,i,o),n!==null?n.sibling:null);an(vn,vn.current&1);break;case 19:if(u=(o&i.childLanes)!==0,(n.flags&128)!==0){if(u)return Fm(n,i,o);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),an(vn,vn.current),u)break;return null;case 22:case 23:return i.lanes=0,Rm(n,i,o)}return Br(n,i,o)}var Om,pd,km,zm;Om=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},pd=function(){},km=function(n,i,o,u){var f=n.memoizedProps;if(f!==u){n=i.stateNode,Zs(xr.current);var g=null;switch(o){case"input":f=St(n,f),u=St(n,u),g=[];break;case"select":f=he({},f,{value:void 0}),u=he({},u,{value:void 0}),g=[];break;case"textarea":f=Ut(n,f),u=Ut(n,u),g=[];break;default:typeof f.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=El)}Ke(o,u);var C;o=null;for(ve in f)if(!u.hasOwnProperty(ve)&&f.hasOwnProperty(ve)&&f[ve]!=null)if(ve==="style"){var G=f[ve];for(C in G)G.hasOwnProperty(C)&&(o||(o={}),o[C]="")}else ve!=="dangerouslySetInnerHTML"&&ve!=="children"&&ve!=="suppressContentEditableWarning"&&ve!=="suppressHydrationWarning"&&ve!=="autoFocus"&&(a.hasOwnProperty(ve)?g||(g=[]):(g=g||[]).push(ve,null));for(ve in u){var q=u[ve];if(G=f!=null?f[ve]:void 0,u.hasOwnProperty(ve)&&q!==G&&(q!=null||G!=null))if(ve==="style")if(G){for(C in G)!G.hasOwnProperty(C)||q&&q.hasOwnProperty(C)||(o||(o={}),o[C]="");for(C in q)q.hasOwnProperty(C)&&G[C]!==q[C]&&(o||(o={}),o[C]=q[C])}else o||(g||(g=[]),g.push(ve,o)),o=q;else ve==="dangerouslySetInnerHTML"?(q=q?q.__html:void 0,G=G?G.__html:void 0,q!=null&&G!==q&&(g=g||[]).push(ve,q)):ve==="children"?typeof q!="string"&&typeof q!="number"||(g=g||[]).push(ve,""+q):ve!=="suppressContentEditableWarning"&&ve!=="suppressHydrationWarning"&&(a.hasOwnProperty(ve)?(q!=null&&ve==="onScroll"&&dn("scroll",n),g||G===q||(g=[])):(g=g||[]).push(ve,q))}o&&(g=g||[]).push("style",o);var ve=g;(i.updateQueue=ve)&&(i.flags|=4)}},zm=function(n,i,o,u){o!==u&&(i.flags|=4)};function zo(n,i){if(!gn)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var u=null;o!==null;)o.alternate!==null&&(u=o),o=o.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function ri(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,u=0;if(i)for(var f=n.child;f!==null;)o|=f.lanes|f.childLanes,u|=f.subtreeFlags&14680064,u|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)o|=f.lanes|f.childLanes,u|=f.subtreeFlags,u|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=u,n.childLanes=o,i}function kv(n,i,o){var u=i.pendingProps;switch(Fu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ri(i),null;case 1:return Si(i.type)&&Al(),ri(i),null;case 3:return u=i.stateNode,Oa(),fn(Mi),fn(ni),qu(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(Ll(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,tr!==null&&(Ed(tr),tr=null))),pd(n,i),ri(i),null;case 5:Yu(i);var f=Zs(Io.current);if(o=i.type,n!==null&&i.stateNode!=null)km(n,i,o,u,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return ri(i),null}if(n=Zs(xr.current),Ll(i)){u=i.stateNode,o=i.type;var g=i.memoizedProps;switch(u[gr]=i,u[Ro]=g,n=(i.mode&1)!==0,o){case"dialog":dn("cancel",u),dn("close",u);break;case"iframe":case"object":case"embed":dn("load",u);break;case"video":case"audio":for(f=0;f<To.length;f++)dn(To[f],u);break;case"source":dn("error",u);break;case"img":case"image":case"link":dn("error",u),dn("load",u);break;case"details":dn("toggle",u);break;case"input":bt(u,g),dn("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!g.multiple},dn("invalid",u);break;case"textarea":Q(u,g),dn("invalid",u)}Ke(o,g),f=null;for(var C in g)if(g.hasOwnProperty(C)){var G=g[C];C==="children"?typeof G=="string"?u.textContent!==G&&(g.suppressHydrationWarning!==!0&&bl(u.textContent,G,n),f=["children",G]):typeof G=="number"&&u.textContent!==""+G&&(g.suppressHydrationWarning!==!0&&bl(u.textContent,G,n),f=["children",""+G]):a.hasOwnProperty(C)&&G!=null&&C==="onScroll"&&dn("scroll",u)}switch(o){case"input":at(u),Kt(u,g,!0);break;case"textarea":at(u),Lt(u);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(u.onclick=El)}u=f,i.updateQueue=u,u!==null&&(i.flags|=4)}else{C=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=k(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=C.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=C.createElement(o,{is:u.is}):(n=C.createElement(o),o==="select"&&(C=n,u.multiple?C.multiple=!0:u.size&&(C.size=u.size))):n=C.createElementNS(n,o),n[gr]=i,n[Ro]=u,Om(n,i,!1,!1),i.stateNode=n;e:{switch(C=He(o,u),o){case"dialog":dn("cancel",n),dn("close",n),f=u;break;case"iframe":case"object":case"embed":dn("load",n),f=u;break;case"video":case"audio":for(f=0;f<To.length;f++)dn(To[f],n);f=u;break;case"source":dn("error",n),f=u;break;case"img":case"image":case"link":dn("error",n),dn("load",n),f=u;break;case"details":dn("toggle",n),f=u;break;case"input":bt(n,u),f=St(n,u),dn("invalid",n);break;case"option":f=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},f=he({},u,{value:void 0}),dn("invalid",n);break;case"textarea":Q(n,u),f=Ut(n,u),dn("invalid",n);break;default:f=u}Ke(o,f),G=f;for(g in G)if(G.hasOwnProperty(g)){var q=G[g];g==="style"?we(n,q):g==="dangerouslySetInnerHTML"?(q=q?q.__html:void 0,q!=null&&ce(n,q)):g==="children"?typeof q=="string"?(o!=="textarea"||q!=="")&&ge(n,q):typeof q=="number"&&ge(n,""+q):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(a.hasOwnProperty(g)?q!=null&&g==="onScroll"&&dn("scroll",n):q!=null&&U(n,g,q,C))}switch(o){case"input":at(n),Kt(n,u,!1);break;case"textarea":at(n),Lt(n);break;case"option":u.value!=null&&n.setAttribute("value",""+Se(u.value));break;case"select":n.multiple=!!u.multiple,g=u.value,g!=null?Ft(n,!!u.multiple,g,!1):u.defaultValue!=null&&Ft(n,!!u.multiple,u.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=El)}switch(o){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return ri(i),null;case 6:if(n&&i.stateNode!=null)zm(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(o=Zs(Io.current),Zs(xr.current),Ll(i)){if(u=i.stateNode,o=i.memoizedProps,u[gr]=i,(g=u.nodeValue!==o)&&(n=Di,n!==null))switch(n.tag){case 3:bl(u.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&bl(u.nodeValue,o,(n.mode&1)!==0)}g&&(i.flags|=4)}else u=(o.nodeType===9?o:o.ownerDocument).createTextNode(u),u[gr]=i,i.stateNode=u}return ri(i),null;case 13:if(fn(vn),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(gn&&Ii!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Hp(),Da(),i.flags|=98560,g=!1;else if(g=Ll(i),u!==null&&u.dehydrated!==null){if(n===null){if(!g)throw Error(t(318));if(g=i.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(t(317));g[gr]=i}else Da(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;ri(i),g=!1}else tr!==null&&(Ed(tr),tr=null),g=!0;if(!g)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(vn.current&1)!==0?On===0&&(On=3):Cd())),i.updateQueue!==null&&(i.flags|=4),ri(i),null);case 4:return Oa(),pd(n,i),n===null&&Ao(i.stateNode.containerInfo),ri(i),null;case 10:return Hu(i.type._context),ri(i),null;case 17:return Si(i.type)&&Al(),ri(i),null;case 19:if(fn(vn),g=i.memoizedState,g===null)return ri(i),null;if(u=(i.flags&128)!==0,C=g.rendering,C===null)if(u)zo(g,!1);else{if(On!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(C=kl(n),C!==null){for(i.flags|=128,zo(g,!1),u=C.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=o,o=i.child;o!==null;)g=o,n=u,g.flags&=14680066,C=g.alternate,C===null?(g.childLanes=0,g.lanes=n,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=C.childLanes,g.lanes=C.lanes,g.child=C.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=C.memoizedProps,g.memoizedState=C.memoizedState,g.updateQueue=C.updateQueue,g.type=C.type,n=C.dependencies,g.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return an(vn,vn.current&1|2),i.child}n=n.sibling}g.tail!==null&&P()>Va&&(i.flags|=128,u=!0,zo(g,!1),i.lanes=4194304)}else{if(!u)if(n=kl(C),n!==null){if(i.flags|=128,u=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),zo(g,!0),g.tail===null&&g.tailMode==="hidden"&&!C.alternate&&!gn)return ri(i),null}else 2*P()-g.renderingStartTime>Va&&o!==1073741824&&(i.flags|=128,u=!0,zo(g,!1),i.lanes=4194304);g.isBackwards?(C.sibling=i.child,i.child=C):(o=g.last,o!==null?o.sibling=C:i.child=C,g.last=C)}return g.tail!==null?(i=g.tail,g.rendering=i,g.tail=i.sibling,g.renderingStartTime=P(),i.sibling=null,o=vn.current,an(vn,u?o&1|2:o&1),i):(ri(i),null);case 22:case 23:return Ad(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(Ui&1073741824)!==0&&(ri(i),i.subtreeFlags&6&&(i.flags|=8192)):ri(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function zv(n,i){switch(Fu(i),i.tag){case 1:return Si(i.type)&&Al(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Oa(),fn(Mi),fn(ni),qu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Yu(i),null;case 13:if(fn(vn),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Da()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return fn(vn),null;case 4:return Oa(),null;case 10:return Hu(i.type._context),null;case 22:case 23:return Ad(),null;case 24:return null;default:return null}}var Yl=!1,si=!1,Bv=typeof WeakSet=="function"?WeakSet:Set,rt=null;function za(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(u){Tn(n,i,u)}else o.current=null}function md(n,i,o){try{o()}catch(u){Tn(n,i,u)}}var Bm=!1;function Vv(n,i){if(Au=Vs,n=vp(),_u(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var f=u.anchorOffset,g=u.focusNode;u=u.focusOffset;try{o.nodeType,g.nodeType}catch{o=null;break e}var C=0,G=-1,q=-1,ve=0,Ie=0,Fe=n,De=null;t:for(;;){for(var Je;Fe!==o||f!==0&&Fe.nodeType!==3||(G=C+f),Fe!==g||u!==0&&Fe.nodeType!==3||(q=C+u),Fe.nodeType===3&&(C+=Fe.nodeValue.length),(Je=Fe.firstChild)!==null;)De=Fe,Fe=Je;for(;;){if(Fe===n)break t;if(De===o&&++ve===f&&(G=C),De===g&&++Ie===u&&(q=C),(Je=Fe.nextSibling)!==null)break;Fe=De,De=Fe.parentNode}Fe=Je}o=G===-1||q===-1?null:{start:G,end:q}}else o=null}o=o||{start:0,end:0}}else o=null;for(Cu={focusedElem:n,selectionRange:o},Vs=!1,rt=i;rt!==null;)if(i=rt,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,rt=n;else for(;rt!==null;){i=rt;try{var ct=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(ct!==null){var dt=ct.memoizedProps,Nn=ct.memoizedState,oe=i.stateNode,ee=oe.getSnapshotBeforeUpdate(i.elementType===i.type?dt:nr(i.type,dt),Nn);oe.__reactInternalSnapshotBeforeUpdate=ee}break;case 3:var me=i.stateNode.containerInfo;me.nodeType===1?me.textContent="":me.nodeType===9&&me.documentElement&&me.removeChild(me.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Be){Tn(i,i.return,Be)}if(n=i.sibling,n!==null){n.return=i.return,rt=n;break}rt=i.return}return ct=Bm,Bm=!1,ct}function Bo(n,i,o){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var f=u=u.next;do{if((f.tag&n)===n){var g=f.destroy;f.destroy=void 0,g!==void 0&&md(i,o,g)}f=f.next}while(f!==u)}}function $l(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var u=o.create;o.destroy=u()}o=o.next}while(o!==i)}}function gd(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function Vm(n){var i=n.alternate;i!==null&&(n.alternate=null,Vm(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[gr],delete i[Ro],delete i[Lu],delete i[wv],delete i[bv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Hm(n){return n.tag===5||n.tag===3||n.tag===4}function Gm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Hm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function xd(n,i,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=El));else if(u!==4&&(n=n.child,n!==null))for(xd(n,i,o),n=n.sibling;n!==null;)xd(n,i,o),n=n.sibling}function vd(n,i,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(vd(n,i,o),n=n.sibling;n!==null;)vd(n,i,o),n=n.sibling}var Zn=null,ir=!1;function fs(n,i,o){for(o=o.child;o!==null;)Wm(n,i,o),o=o.sibling}function Wm(n,i,o){if(re&&typeof re.onCommitFiberUnmount=="function")try{re.onCommitFiberUnmount(z,o)}catch{}switch(o.tag){case 5:si||za(o,i);case 6:var u=Zn,f=ir;Zn=null,fs(n,i,o),Zn=u,ir=f,Zn!==null&&(ir?(n=Zn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):Zn.removeChild(o.stateNode));break;case 18:Zn!==null&&(ir?(n=Zn,o=o.stateNode,n.nodeType===8?Nu(n.parentNode,o):n.nodeType===1&&Nu(n,o),Bs(n)):Nu(Zn,o.stateNode));break;case 4:u=Zn,f=ir,Zn=o.stateNode.containerInfo,ir=!0,fs(n,i,o),Zn=u,ir=f;break;case 0:case 11:case 14:case 15:if(!si&&(u=o.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){f=u=u.next;do{var g=f,C=g.destroy;g=g.tag,C!==void 0&&((g&2)!==0||(g&4)!==0)&&md(o,i,C),f=f.next}while(f!==u)}fs(n,i,o);break;case 1:if(!si&&(za(o,i),u=o.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=o.memoizedProps,u.state=o.memoizedState,u.componentWillUnmount()}catch(G){Tn(o,i,G)}fs(n,i,o);break;case 21:fs(n,i,o);break;case 22:o.mode&1?(si=(u=si)||o.memoizedState!==null,fs(n,i,o),si=u):fs(n,i,o);break;default:fs(n,i,o)}}function Xm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new Bv),i.forEach(function(u){var f=Zv.bind(null,n,u);o.has(u)||(o.add(u),u.then(f,f))})}}function rr(n,i){var o=i.deletions;if(o!==null)for(var u=0;u<o.length;u++){var f=o[u];try{var g=n,C=i,G=C;e:for(;G!==null;){switch(G.tag){case 5:Zn=G.stateNode,ir=!1;break e;case 3:Zn=G.stateNode.containerInfo,ir=!0;break e;case 4:Zn=G.stateNode.containerInfo,ir=!0;break e}G=G.return}if(Zn===null)throw Error(t(160));Wm(g,C,f),Zn=null,ir=!1;var q=f.alternate;q!==null&&(q.return=null),f.return=null}catch(ve){Tn(f,i,ve)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)jm(i,n),i=i.sibling}function jm(n,i){var o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(rr(i,n),_r(n),u&4){try{Bo(3,n,n.return),$l(3,n)}catch(dt){Tn(n,n.return,dt)}try{Bo(5,n,n.return)}catch(dt){Tn(n,n.return,dt)}}break;case 1:rr(i,n),_r(n),u&512&&o!==null&&za(o,o.return);break;case 5:if(rr(i,n),_r(n),u&512&&o!==null&&za(o,o.return),n.flags&32){var f=n.stateNode;try{ge(f,"")}catch(dt){Tn(n,n.return,dt)}}if(u&4&&(f=n.stateNode,f!=null)){var g=n.memoizedProps,C=o!==null?o.memoizedProps:g,G=n.type,q=n.updateQueue;if(n.updateQueue=null,q!==null)try{G==="input"&&g.type==="radio"&&g.name!=null&&Ct(f,g),He(G,C);var ve=He(G,g);for(C=0;C<q.length;C+=2){var Ie=q[C],Fe=q[C+1];Ie==="style"?we(f,Fe):Ie==="dangerouslySetInnerHTML"?ce(f,Fe):Ie==="children"?ge(f,Fe):U(f,Ie,Fe,ve)}switch(G){case"input":$t(f,g);break;case"textarea":ln(f,g);break;case"select":var De=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!g.multiple;var Je=g.value;Je!=null?Ft(f,!!g.multiple,Je,!1):De!==!!g.multiple&&(g.defaultValue!=null?Ft(f,!!g.multiple,g.defaultValue,!0):Ft(f,!!g.multiple,g.multiple?[]:"",!1))}f[Ro]=g}catch(dt){Tn(n,n.return,dt)}}break;case 6:if(rr(i,n),_r(n),u&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,g=n.memoizedProps;try{f.nodeValue=g}catch(dt){Tn(n,n.return,dt)}}break;case 3:if(rr(i,n),_r(n),u&4&&o!==null&&o.memoizedState.isDehydrated)try{Bs(i.containerInfo)}catch(dt){Tn(n,n.return,dt)}break;case 4:rr(i,n),_r(n);break;case 13:rr(i,n),_r(n),f=n.child,f.flags&8192&&(g=f.memoizedState!==null,f.stateNode.isHidden=g,!g||f.alternate!==null&&f.alternate.memoizedState!==null||(Md=P())),u&4&&Xm(n);break;case 22:if(Ie=o!==null&&o.memoizedState!==null,n.mode&1?(si=(ve=si)||Ie,rr(i,n),si=ve):rr(i,n),_r(n),u&8192){if(ve=n.memoizedState!==null,(n.stateNode.isHidden=ve)&&!Ie&&(n.mode&1)!==0)for(rt=n,Ie=n.child;Ie!==null;){for(Fe=rt=Ie;rt!==null;){switch(De=rt,Je=De.child,De.tag){case 0:case 11:case 14:case 15:Bo(4,De,De.return);break;case 1:za(De,De.return);var ct=De.stateNode;if(typeof ct.componentWillUnmount=="function"){u=De,o=De.return;try{i=u,ct.props=i.memoizedProps,ct.state=i.memoizedState,ct.componentWillUnmount()}catch(dt){Tn(u,o,dt)}}break;case 5:za(De,De.return);break;case 22:if(De.memoizedState!==null){qm(Fe);continue}}Je!==null?(Je.return=De,rt=Je):qm(Fe)}Ie=Ie.sibling}e:for(Ie=null,Fe=n;;){if(Fe.tag===5){if(Ie===null){Ie=Fe;try{f=Fe.stateNode,ve?(g=f.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(G=Fe.stateNode,q=Fe.memoizedProps.style,C=q!=null&&q.hasOwnProperty("display")?q.display:null,G.style.display=Me("display",C))}catch(dt){Tn(n,n.return,dt)}}}else if(Fe.tag===6){if(Ie===null)try{Fe.stateNode.nodeValue=ve?"":Fe.memoizedProps}catch(dt){Tn(n,n.return,dt)}}else if((Fe.tag!==22&&Fe.tag!==23||Fe.memoizedState===null||Fe===n)&&Fe.child!==null){Fe.child.return=Fe,Fe=Fe.child;continue}if(Fe===n)break e;for(;Fe.sibling===null;){if(Fe.return===null||Fe.return===n)break e;Ie===Fe&&(Ie=null),Fe=Fe.return}Ie===Fe&&(Ie=null),Fe.sibling.return=Fe.return,Fe=Fe.sibling}}break;case 19:rr(i,n),_r(n),u&4&&Xm(n);break;case 21:break;default:rr(i,n),_r(n)}}function _r(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(Hm(o)){var u=o;break e}o=o.return}throw Error(t(160))}switch(u.tag){case 5:var f=u.stateNode;u.flags&32&&(ge(f,""),u.flags&=-33);var g=Gm(n);vd(n,g,f);break;case 3:case 4:var C=u.stateNode.containerInfo,G=Gm(n);xd(n,G,C);break;default:throw Error(t(161))}}catch(q){Tn(n,n.return,q)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Hv(n,i,o){rt=n,Ym(n)}function Ym(n,i,o){for(var u=(n.mode&1)!==0;rt!==null;){var f=rt,g=f.child;if(f.tag===22&&u){var C=f.memoizedState!==null||Yl;if(!C){var G=f.alternate,q=G!==null&&G.memoizedState!==null||si;G=Yl;var ve=si;if(Yl=C,(si=q)&&!ve)for(rt=f;rt!==null;)C=rt,q=C.child,C.tag===22&&C.memoizedState!==null?Zm(f):q!==null?(q.return=C,rt=q):Zm(f);for(;g!==null;)rt=g,Ym(g),g=g.sibling;rt=f,Yl=G,si=ve}$m(n)}else(f.subtreeFlags&8772)!==0&&g!==null?(g.return=f,rt=g):$m(n)}}function $m(n){for(;rt!==null;){var i=rt;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:si||$l(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!si)if(o===null)u.componentDidMount();else{var f=i.elementType===i.type?o.memoizedProps:nr(i.type,o.memoizedProps);u.componentDidUpdate(f,o.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var g=i.updateQueue;g!==null&&qp(i,g,u);break;case 3:var C=i.updateQueue;if(C!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}qp(i,C,o)}break;case 5:var G=i.stateNode;if(o===null&&i.flags&4){o=G;var q=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":q.autoFocus&&o.focus();break;case"img":q.src&&(o.src=q.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ve=i.alternate;if(ve!==null){var Ie=ve.memoizedState;if(Ie!==null){var Fe=Ie.dehydrated;Fe!==null&&Bs(Fe)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}si||i.flags&512&&gd(i)}catch(De){Tn(i,i.return,De)}}if(i===n){rt=null;break}if(o=i.sibling,o!==null){o.return=i.return,rt=o;break}rt=i.return}}function qm(n){for(;rt!==null;){var i=rt;if(i===n){rt=null;break}var o=i.sibling;if(o!==null){o.return=i.return,rt=o;break}rt=i.return}}function Zm(n){for(;rt!==null;){var i=rt;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{$l(4,i)}catch(q){Tn(i,o,q)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var f=i.return;try{u.componentDidMount()}catch(q){Tn(i,f,q)}}var g=i.return;try{gd(i)}catch(q){Tn(i,g,q)}break;case 5:var C=i.return;try{gd(i)}catch(q){Tn(i,C,q)}}}catch(q){Tn(i,i.return,q)}if(i===n){rt=null;break}var G=i.sibling;if(G!==null){G.return=i.return,rt=G;break}rt=i.return}}var Gv=Math.ceil,ql=A.ReactCurrentDispatcher,_d=A.ReactCurrentOwner,ji=A.ReactCurrentBatchConfig,jt=0,Xn=null,Dn=null,Kn=0,Ui=0,Ba=os(0),On=0,Vo=null,Js=0,Zl=0,yd=0,Ho=null,bi=null,Md=0,Va=1/0,Vr=null,Kl=!1,Sd=null,hs=null,Jl=!1,ps=null,Ql=0,Go=0,wd=null,ec=-1,tc=0;function pi(){return(jt&6)!==0?P():ec!==-1?ec:ec=P()}function ms(n){return(n.mode&1)===0?1:(jt&2)!==0&&Kn!==0?Kn&-Kn:Tv.transition!==null?(tc===0&&(tc=ke()),tc):(n=ut,n!==0||(n=window.event,n=n===void 0?16:vo(n.type)),n)}function sr(n,i,o,u){if(50<Go)throw Go=0,wd=null,Error(t(185));mt(n,o,u),((jt&2)===0||n!==Xn)&&(n===Xn&&((jt&2)===0&&(Zl|=o),On===4&&gs(n,Kn)),Ei(n,u),o===1&&jt===0&&(i.mode&1)===0&&(Va=P()+500,Rl&&cs()))}function Ei(n,i){var o=n.callbackNode;gt(n,i);var u=it(n,n===Xn?Kn:0);if(u===0)o!==null&&hr(o),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(o!=null&&hr(o),i===1)n.tag===0?Ev(Jm.bind(null,n)):Op(Jm.bind(null,n)),Mv(function(){(jt&6)===0&&cs()}),o=null;else{switch(mn(u)){case 1:o=de;break;case 4:o=w;break;case 16:o=B;break;case 536870912:o=N;break;default:o=B}o=a0(o,Km.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function Km(n,i){if(ec=-1,tc=0,(jt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(Ha()&&n.callbackNode!==o)return null;var u=it(n,n===Xn?Kn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=nc(n,u);else{i=u;var f=jt;jt|=2;var g=e0();(Xn!==n||Kn!==i)&&(Vr=null,Va=P()+500,ea(n,i));do try{jv();break}catch(G){Qm(n,G)}while(!0);Vu(),ql.current=g,jt=f,Dn!==null?i=0:(Xn=null,Kn=0,i=On)}if(i!==0){if(i===2&&(f=xt(n),f!==0&&(u=f,i=bd(n,f))),i===1)throw o=Vo,ea(n,0),gs(n,u),Ei(n,P()),o;if(i===6)gs(n,u);else{if(f=n.current.alternate,(u&30)===0&&!Wv(f)&&(i=nc(n,u),i===2&&(g=xt(n),g!==0&&(u=g,i=bd(n,g))),i===1))throw o=Vo,ea(n,0),gs(n,u),Ei(n,P()),o;switch(n.finishedWork=f,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:ta(n,bi,Vr);break;case 3:if(gs(n,u),(u&130023424)===u&&(i=Md+500-P(),10<i)){if(it(n,0)!==0)break;if(f=n.suspendedLanes,(f&u)!==u){pi(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=Pu(ta.bind(null,n,bi,Vr),i);break}ta(n,bi,Vr);break;case 4:if(gs(n,u),(u&4194240)===u)break;for(i=n.eventTimes,f=-1;0<u;){var C=31-ue(u);g=1<<C,C=i[C],C>f&&(f=C),u&=~g}if(u=f,u=P()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*Gv(u/1960))-u,10<u){n.timeoutHandle=Pu(ta.bind(null,n,bi,Vr),u);break}ta(n,bi,Vr);break;case 5:ta(n,bi,Vr);break;default:throw Error(t(329))}}}return Ei(n,P()),n.callbackNode===o?Km.bind(null,n):null}function bd(n,i){var o=Ho;return n.current.memoizedState.isDehydrated&&(ea(n,i).flags|=256),n=nc(n,i),n!==2&&(i=bi,bi=o,i!==null&&Ed(i)),n}function Ed(n){bi===null?bi=n:bi.push.apply(bi,n)}function Wv(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var u=0;u<o.length;u++){var f=o[u],g=f.getSnapshot;f=f.value;try{if(!er(g(),f))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function gs(n,i){for(i&=~yd,i&=~Zl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-ue(i),u=1<<o;n[o]=-1,i&=~u}}function Jm(n){if((jt&6)!==0)throw Error(t(327));Ha();var i=it(n,0);if((i&1)===0)return Ei(n,P()),null;var o=nc(n,i);if(n.tag!==0&&o===2){var u=xt(n);u!==0&&(i=u,o=bd(n,u))}if(o===1)throw o=Vo,ea(n,0),gs(n,i),Ei(n,P()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,ta(n,bi,Vr),Ei(n,P()),null}function Td(n,i){var o=jt;jt|=1;try{return n(i)}finally{jt=o,jt===0&&(Va=P()+500,Rl&&cs())}}function Qs(n){ps!==null&&ps.tag===0&&(jt&6)===0&&Ha();var i=jt;jt|=1;var o=ji.transition,u=ut;try{if(ji.transition=null,ut=1,n)return n()}finally{ut=u,ji.transition=o,jt=i,(jt&6)===0&&cs()}}function Ad(){Ui=Ba.current,fn(Ba)}function ea(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,yv(o)),Dn!==null)for(o=Dn.return;o!==null;){var u=o;switch(Fu(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&Al();break;case 3:Oa(),fn(Mi),fn(ni),qu();break;case 5:Yu(u);break;case 4:Oa();break;case 13:fn(vn);break;case 19:fn(vn);break;case 10:Hu(u.type._context);break;case 22:case 23:Ad()}o=o.return}if(Xn=n,Dn=n=xs(n.current,null),Kn=Ui=i,On=0,Vo=null,yd=Zl=Js=0,bi=Ho=null,qs!==null){for(i=0;i<qs.length;i++)if(o=qs[i],u=o.interleaved,u!==null){o.interleaved=null;var f=u.next,g=o.pending;if(g!==null){var C=g.next;g.next=f,u.next=C}o.pending=u}qs=null}return n}function Qm(n,i){do{var o=Dn;try{if(Vu(),zl.current=Gl,Bl){for(var u=_n.memoizedState;u!==null;){var f=u.queue;f!==null&&(f.pending=null),u=u.next}Bl=!1}if(Ks=0,Wn=Fn=_n=null,Uo=!1,Fo=0,_d.current=null,o===null||o.return===null){On=1,Vo=i,Dn=null;break}e:{var g=n,C=o.return,G=o,q=i;if(i=Kn,G.flags|=32768,q!==null&&typeof q=="object"&&typeof q.then=="function"){var ve=q,Ie=G,Fe=Ie.tag;if((Ie.mode&1)===0&&(Fe===0||Fe===11||Fe===15)){var De=Ie.alternate;De?(Ie.updateQueue=De.updateQueue,Ie.memoizedState=De.memoizedState,Ie.lanes=De.lanes):(Ie.updateQueue=null,Ie.memoizedState=null)}var Je=bm(C);if(Je!==null){Je.flags&=-257,Em(Je,C,G,g,i),Je.mode&1&&wm(g,ve,i),i=Je,q=ve;var ct=i.updateQueue;if(ct===null){var dt=new Set;dt.add(q),i.updateQueue=dt}else ct.add(q);break e}else{if((i&1)===0){wm(g,ve,i),Cd();break e}q=Error(t(426))}}else if(gn&&G.mode&1){var Nn=bm(C);if(Nn!==null){(Nn.flags&65536)===0&&(Nn.flags|=256),Em(Nn,C,G,g,i),zu(ka(q,G));break e}}g=q=ka(q,G),On!==4&&(On=2),Ho===null?Ho=[g]:Ho.push(g),g=C;do{switch(g.tag){case 3:g.flags|=65536,i&=-i,g.lanes|=i;var oe=Mm(g,q,i);$p(g,oe);break e;case 1:G=q;var ee=g.type,me=g.stateNode;if((g.flags&128)===0&&(typeof ee.getDerivedStateFromError=="function"||me!==null&&typeof me.componentDidCatch=="function"&&(hs===null||!hs.has(me)))){g.flags|=65536,i&=-i,g.lanes|=i;var Be=Sm(g,G,i);$p(g,Be);break e}}g=g.return}while(g!==null)}n0(o)}catch(ht){i=ht,Dn===o&&o!==null&&(Dn=o=o.return);continue}break}while(!0)}function e0(){var n=ql.current;return ql.current=Gl,n===null?Gl:n}function Cd(){(On===0||On===3||On===2)&&(On=4),Xn===null||(Js&268435455)===0&&(Zl&268435455)===0||gs(Xn,Kn)}function nc(n,i){var o=jt;jt|=2;var u=e0();(Xn!==n||Kn!==i)&&(Vr=null,ea(n,i));do try{Xv();break}catch(f){Qm(n,f)}while(!0);if(Vu(),jt=o,ql.current=u,Dn!==null)throw Error(t(261));return Xn=null,Kn=0,On}function Xv(){for(;Dn!==null;)t0(Dn)}function jv(){for(;Dn!==null&&!pr();)t0(Dn)}function t0(n){var i=s0(n.alternate,n,Ui);n.memoizedProps=n.pendingProps,i===null?n0(n):Dn=i,_d.current=null}function n0(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=kv(o,i,Ui),o!==null){Dn=o;return}}else{if(o=zv(o,i),o!==null){o.flags&=32767,Dn=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{On=6,Dn=null;return}}if(i=i.sibling,i!==null){Dn=i;return}Dn=i=n}while(i!==null);On===0&&(On=5)}function ta(n,i,o){var u=ut,f=ji.transition;try{ji.transition=null,ut=1,Yv(n,i,o,u)}finally{ji.transition=f,ut=u}return null}function Yv(n,i,o,u){do Ha();while(ps!==null);if((jt&6)!==0)throw Error(t(327));o=n.finishedWork;var f=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var g=o.lanes|o.childLanes;if(pn(n,g),n===Xn&&(Dn=Xn=null,Kn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Jl||(Jl=!0,a0(B,function(){return Ha(),null})),g=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||g){g=ji.transition,ji.transition=null;var C=ut;ut=1;var G=jt;jt|=4,_d.current=null,Vv(n,o),jm(o,n),hv(Cu),Vs=!!Au,Cu=Au=null,n.current=o,Hv(o),ts(),jt=G,ut=C,ji.transition=g}else n.current=o;if(Jl&&(Jl=!1,ps=n,Ql=f),g=n.pendingLanes,g===0&&(hs=null),_e(o.stateNode),Ei(n,P()),i!==null)for(u=n.onRecoverableError,o=0;o<i.length;o++)f=i[o],u(f.value,{componentStack:f.stack,digest:f.digest});if(Kl)throw Kl=!1,n=Sd,Sd=null,n;return(Ql&1)!==0&&n.tag!==0&&Ha(),g=n.pendingLanes,(g&1)!==0?n===wd?Go++:(Go=0,wd=n):Go=0,cs(),null}function Ha(){if(ps!==null){var n=mn(Ql),i=ji.transition,o=ut;try{if(ji.transition=null,ut=16>n?16:n,ps===null)var u=!1;else{if(n=ps,ps=null,Ql=0,(jt&6)!==0)throw Error(t(331));var f=jt;for(jt|=4,rt=n.current;rt!==null;){var g=rt,C=g.child;if((rt.flags&16)!==0){var G=g.deletions;if(G!==null){for(var q=0;q<G.length;q++){var ve=G[q];for(rt=ve;rt!==null;){var Ie=rt;switch(Ie.tag){case 0:case 11:case 15:Bo(8,Ie,g)}var Fe=Ie.child;if(Fe!==null)Fe.return=Ie,rt=Fe;else for(;rt!==null;){Ie=rt;var De=Ie.sibling,Je=Ie.return;if(Vm(Ie),Ie===ve){rt=null;break}if(De!==null){De.return=Je,rt=De;break}rt=Je}}}var ct=g.alternate;if(ct!==null){var dt=ct.child;if(dt!==null){ct.child=null;do{var Nn=dt.sibling;dt.sibling=null,dt=Nn}while(dt!==null)}}rt=g}}if((g.subtreeFlags&2064)!==0&&C!==null)C.return=g,rt=C;else e:for(;rt!==null;){if(g=rt,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:Bo(9,g,g.return)}var oe=g.sibling;if(oe!==null){oe.return=g.return,rt=oe;break e}rt=g.return}}var ee=n.current;for(rt=ee;rt!==null;){C=rt;var me=C.child;if((C.subtreeFlags&2064)!==0&&me!==null)me.return=C,rt=me;else e:for(C=ee;rt!==null;){if(G=rt,(G.flags&2048)!==0)try{switch(G.tag){case 0:case 11:case 15:$l(9,G)}}catch(ht){Tn(G,G.return,ht)}if(G===C){rt=null;break e}var Be=G.sibling;if(Be!==null){Be.return=G.return,rt=Be;break e}rt=G.return}}if(jt=f,cs(),re&&typeof re.onPostCommitFiberRoot=="function")try{re.onPostCommitFiberRoot(z,n)}catch{}u=!0}return u}finally{ut=o,ji.transition=i}}return!1}function i0(n,i,o){i=ka(o,i),i=Mm(n,i,1),n=ds(n,i,1),i=pi(),n!==null&&(mt(n,1,i),Ei(n,i))}function Tn(n,i,o){if(n.tag===3)i0(n,n,o);else for(;i!==null;){if(i.tag===3){i0(i,n,o);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(hs===null||!hs.has(u))){n=ka(o,n),n=Sm(i,n,1),i=ds(i,n,1),n=pi(),i!==null&&(mt(i,1,n),Ei(i,n));break}}i=i.return}}function $v(n,i,o){var u=n.pingCache;u!==null&&u.delete(i),i=pi(),n.pingedLanes|=n.suspendedLanes&o,Xn===n&&(Kn&o)===o&&(On===4||On===3&&(Kn&130023424)===Kn&&500>P()-Md?ea(n,0):yd|=o),Ei(n,i)}function r0(n,i){i===0&&((n.mode&1)===0?i=1:(i=Ee,Ee<<=1,(Ee&130023424)===0&&(Ee=4194304)));var o=pi();n=kr(n,i),n!==null&&(mt(n,i,o),Ei(n,o))}function qv(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),r0(n,o)}function Zv(n,i){var o=0;switch(n.tag){case 13:var u=n.stateNode,f=n.memoizedState;f!==null&&(o=f.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),r0(n,o)}var s0;s0=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Mi.current)wi=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return wi=!1,Ov(n,i,o);wi=(n.flags&131072)!==0}else wi=!1,gn&&(i.flags&1048576)!==0&&kp(i,Nl,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;jl(n,i),n=i.pendingProps;var f=Pa(i,ni.current);Fa(i,o),f=Ju(null,i,u,n,f,o);var g=Qu();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Si(u)?(g=!0,Cl(i)):g=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Xu(i),f.updater=Wl,i.stateNode=f,f._reactInternals=i,sd(i,u,n,o),i=cd(null,i,u,!0,g,o)):(i.tag=0,gn&&g&&Uu(i),hi(null,i,f,o),i=i.child),i;case 16:u=i.elementType;e:{switch(jl(n,i),n=i.pendingProps,f=u._init,u=f(u._payload),i.type=u,f=i.tag=Jv(u),n=nr(u,n),f){case 0:i=ld(null,i,u,n,o);break e;case 1:i=Nm(null,i,u,n,o);break e;case 11:i=Tm(null,i,u,n,o);break e;case 14:i=Am(null,i,u,nr(u.type,n),o);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:nr(u,f),ld(n,i,u,f,o);case 1:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:nr(u,f),Nm(n,i,u,f,o);case 3:e:{if(Lm(i),n===null)throw Error(t(387));u=i.pendingProps,g=i.memoizedState,f=g.element,Yp(n,i),Ol(i,u,null,o);var C=i.memoizedState;if(u=C.element,g.isDehydrated)if(g={element:u,isDehydrated:!1,cache:C.cache,pendingSuspenseBoundaries:C.pendingSuspenseBoundaries,transitions:C.transitions},i.updateQueue.baseState=g,i.memoizedState=g,i.flags&256){f=ka(Error(t(423)),i),i=Dm(n,i,u,o,f);break e}else if(u!==f){f=ka(Error(t(424)),i),i=Dm(n,i,u,o,f);break e}else for(Ii=as(i.stateNode.containerInfo.firstChild),Di=i,gn=!0,tr=null,o=Xp(i,null,u,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Da(),u===f){i=Br(n,i,o);break e}hi(n,i,u,o)}i=i.child}return i;case 5:return Zp(i),n===null&&ku(i),u=i.type,f=i.pendingProps,g=n!==null?n.memoizedProps:null,C=f.children,Ru(u,f)?C=null:g!==null&&Ru(u,g)&&(i.flags|=32),Pm(n,i),hi(n,i,C,o),i.child;case 6:return n===null&&ku(i),null;case 13:return Im(n,i,o);case 4:return ju(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=Ia(i,null,u,o):hi(n,i,u,o),i.child;case 11:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:nr(u,f),Tm(n,i,u,f,o);case 7:return hi(n,i,i.pendingProps,o),i.child;case 8:return hi(n,i,i.pendingProps.children,o),i.child;case 12:return hi(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(u=i.type._context,f=i.pendingProps,g=i.memoizedProps,C=f.value,an(Il,u._currentValue),u._currentValue=C,g!==null)if(er(g.value,C)){if(g.children===f.children&&!Mi.current){i=Br(n,i,o);break e}}else for(g=i.child,g!==null&&(g.return=i);g!==null;){var G=g.dependencies;if(G!==null){C=g.child;for(var q=G.firstContext;q!==null;){if(q.context===u){if(g.tag===1){q=zr(-1,o&-o),q.tag=2;var ve=g.updateQueue;if(ve!==null){ve=ve.shared;var Ie=ve.pending;Ie===null?q.next=q:(q.next=Ie.next,Ie.next=q),ve.pending=q}}g.lanes|=o,q=g.alternate,q!==null&&(q.lanes|=o),Gu(g.return,o,i),G.lanes|=o;break}q=q.next}}else if(g.tag===10)C=g.type===i.type?null:g.child;else if(g.tag===18){if(C=g.return,C===null)throw Error(t(341));C.lanes|=o,G=C.alternate,G!==null&&(G.lanes|=o),Gu(C,o,i),C=g.sibling}else C=g.child;if(C!==null)C.return=g;else for(C=g;C!==null;){if(C===i){C=null;break}if(g=C.sibling,g!==null){g.return=C.return,C=g;break}C=C.return}g=C}hi(n,i,f.children,o),i=i.child}return i;case 9:return f=i.type,u=i.pendingProps.children,Fa(i,o),f=Wi(f),u=u(f),i.flags|=1,hi(n,i,u,o),i.child;case 14:return u=i.type,f=nr(u,i.pendingProps),f=nr(u.type,f),Am(n,i,u,f,o);case 15:return Cm(n,i,i.type,i.pendingProps,o);case 17:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:nr(u,f),jl(n,i),i.tag=1,Si(u)?(n=!0,Cl(i)):n=!1,Fa(i,o),_m(i,u,f),sd(i,u,f,o),cd(null,i,u,!0,n,o);case 19:return Fm(n,i,o);case 22:return Rm(n,i,o)}throw Error(t(156,i.tag))};function a0(n,i){return Pi(n,i)}function Kv(n,i,o,u){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yi(n,i,o,u){return new Kv(n,i,o,u)}function Rd(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Jv(n){if(typeof n=="function")return Rd(n)?1:0;if(n!=null){if(n=n.$$typeof,n===K)return 11;if(n===ie)return 14}return 2}function xs(n,i){var o=n.alternate;return o===null?(o=Yi(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function ic(n,i,o,u,f,g){var C=2;if(u=n,typeof n=="function")Rd(n)&&(C=1);else if(typeof n=="string")C=5;else e:switch(n){case V:return na(o.children,f,g,i);case T:C=8,f|=8;break;case I:return n=Yi(12,o,i,f|2),n.elementType=I,n.lanes=g,n;case ae:return n=Yi(13,o,i,f),n.elementType=ae,n.lanes=g,n;case ye:return n=Yi(19,o,i,f),n.elementType=ye,n.lanes=g,n;case te:return rc(o,f,g,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Y:C=10;break e;case W:C=9;break e;case K:C=11;break e;case ie:C=14;break e;case fe:C=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=Yi(C,o,i,f),i.elementType=n,i.type=u,i.lanes=g,i}function na(n,i,o,u){return n=Yi(7,n,u,i),n.lanes=o,n}function rc(n,i,o,u){return n=Yi(22,n,u,i),n.elementType=te,n.lanes=o,n.stateNode={isHidden:!1},n}function Pd(n,i,o){return n=Yi(6,n,null,i),n.lanes=o,n}function Nd(n,i,o){return i=Yi(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Qv(n,i,o,u,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=qt(0),this.expirationTimes=qt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qt(0),this.identifierPrefix=u,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Ld(n,i,o,u,f,g,C,G,q){return n=new Qv(n,i,o,G,q),i===1?(i=1,g===!0&&(i|=8)):i=0,g=Yi(3,null,null,i),n.current=g,g.stateNode=n,g.memoizedState={element:u,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Xu(g),n}function e_(n,i,o){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:F,key:u==null?null:""+u,children:n,containerInfo:i,implementation:o}}function o0(n){if(!n)return ls;n=n._reactInternals;e:{if(bn(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Si(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(Si(o))return Up(n,o,i)}return i}function l0(n,i,o,u,f,g,C,G,q){return n=Ld(o,u,!0,n,f,g,C,G,q),n.context=o0(null),o=n.current,u=pi(),f=ms(o),g=zr(u,f),g.callback=i??null,ds(o,g,f),n.current.lanes=f,mt(n,f,u),Ei(n,u),n}function sc(n,i,o,u){var f=i.current,g=pi(),C=ms(f);return o=o0(o),i.context===null?i.context=o:i.pendingContext=o,i=zr(g,C),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=ds(f,i,C),n!==null&&(sr(n,f,C,g),Fl(n,f,C)),C}function ac(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function c0(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function Dd(n,i){c0(n,i),(n=n.alternate)&&c0(n,i)}function t_(){return null}var u0=typeof reportError=="function"?reportError:function(n){console.error(n)};function Id(n){this._internalRoot=n}oc.prototype.render=Id.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));sc(n,i,null,null)},oc.prototype.unmount=Id.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Qs(function(){sc(null,n,null,null)}),i[Ir]=null}};function oc(n){this._internalRoot=n}oc.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ht();n={blockedOn:null,target:n,priority:i};for(var o=0;o<ei.length&&i!==0&&i<ei[o].priority;o++);ei.splice(o,0,n),o===0&&Os(n)}};function Ud(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function lc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function d0(){}function n_(n,i,o,u,f){if(f){if(typeof u=="function"){var g=u;u=function(){var ve=ac(C);g.call(ve)}}var C=l0(i,u,n,0,null,!1,!1,"",d0);return n._reactRootContainer=C,n[Ir]=C.current,Ao(n.nodeType===8?n.parentNode:n),Qs(),C}for(;f=n.lastChild;)n.removeChild(f);if(typeof u=="function"){var G=u;u=function(){var ve=ac(q);G.call(ve)}}var q=Ld(n,0,!1,null,null,!1,!1,"",d0);return n._reactRootContainer=q,n[Ir]=q.current,Ao(n.nodeType===8?n.parentNode:n),Qs(function(){sc(i,q,o,u)}),q}function cc(n,i,o,u,f){var g=o._reactRootContainer;if(g){var C=g;if(typeof f=="function"){var G=f;f=function(){var q=ac(C);G.call(q)}}sc(i,C,n,f)}else C=n_(o,i,n,f,u);return ac(C)}Nt=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=Ne(i.pendingLanes);o!==0&&(Pn(i,o|1),Ei(i,P()),(jt&6)===0&&(Va=P()+500,cs()))}break;case 13:Qs(function(){var u=kr(n,1);if(u!==null){var f=pi();sr(u,n,1,f)}}),Dd(n,1)}},zt=function(n){if(n.tag===13){var i=kr(n,134217728);if(i!==null){var o=pi();sr(i,n,134217728,o)}Dd(n,134217728)}},rn=function(n){if(n.tag===13){var i=ms(n),o=kr(n,i);if(o!==null){var u=pi();sr(o,n,i,u)}Dd(n,i)}},Ht=function(){return ut},fi=function(n,i){var o=ut;try{return ut=n,i()}finally{ut=o}},lt=function(n,i,o){switch(i){case"input":if($t(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var u=o[i];if(u!==n&&u.form===n.form){var f=Tl(u);if(!f)throw Error(t(90));Jt(u),$t(u,f)}}}break;case"textarea":ln(n,o);break;case"select":i=o.value,i!=null&&Ft(n,!!o.multiple,i,!1)}},Ce=Td,Te=Qs;var i_={usingClientEntryPoint:!1,Events:[Po,Ca,Tl,Z,Pe,Td]},Wo={findFiberByHostInstance:Xs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},r_={bundleType:Wo.bundleType,version:Wo.version,rendererPackageName:Wo.rendererPackageName,rendererConfig:Wo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:A.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=di(n),n===null?null:n.stateNode},findFiberByHostInstance:Wo.findFiberByHostInstance||t_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uc.isDisabled&&uc.supportsFiber)try{z=uc.inject(r_),re=uc}catch{}}return Ti.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=i_,Ti.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ud(i))throw Error(t(200));return e_(n,i,null,o)},Ti.createRoot=function(n,i){if(!Ud(n))throw Error(t(299));var o=!1,u="",f=u0;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Ld(n,1,!1,null,null,o,!1,u,f),n[Ir]=i.current,Ao(n.nodeType===8?n.parentNode:n),new Id(i)},Ti.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=di(i),n=n===null?null:n.stateNode,n},Ti.flushSync=function(n){return Qs(n)},Ti.hydrate=function(n,i,o){if(!lc(i))throw Error(t(200));return cc(null,n,i,!0,o)},Ti.hydrateRoot=function(n,i,o){if(!Ud(n))throw Error(t(405));var u=o!=null&&o.hydratedSources||null,f=!1,g="",C=u0;if(o!=null&&(o.unstable_strictMode===!0&&(f=!0),o.identifierPrefix!==void 0&&(g=o.identifierPrefix),o.onRecoverableError!==void 0&&(C=o.onRecoverableError)),i=l0(i,null,n,1,o??null,f,!1,g,C),n[Ir]=i.current,Ao(n),u)for(n=0;n<u.length;n++)o=u[n],f=o._getVersion,f=f(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,f]:i.mutableSourceEagerHydrationData.push(o,f);return new oc(i)},Ti.render=function(n,i,o){if(!lc(i))throw Error(t(200));return cc(null,n,i,!1,o)},Ti.unmountComponentAtNode=function(n){if(!lc(n))throw Error(t(40));return n._reactRootContainer?(Qs(function(){cc(null,null,n,!1,function(){n._reactRootContainer=null,n[Ir]=null})}),!0):!1},Ti.unstable_batchedUpdates=Td,Ti.unstable_renderSubtreeIntoContainer=function(n,i,o,u){if(!lc(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return cc(n,i,o,!1,u)},Ti.version="18.3.1-next-f1338f8080-20240426",Ti}var _0;function f_(){if(_0)return kd.exports;_0=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),kd.exports=d_(),kd.exports}var y0;function h_(){if(y0)return dc;y0=1;var s=f_();return dc.createRoot=s.createRoot,dc.hydrateRoot=s.hydrateRoot,dc}var p_=h_(),Ue=Ah();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ch="185",Ls={ROTATE:0,DOLLY:1,PAN:2},da={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},m_=0,M0=1,g_=2,Wc=1,Gg=2,Qo=3,Kr=0,Ri=1,cr=2,qr=0,so=1,Pf=2,S0=3,w0=4,x_=5,la=100,v_=101,__=102,y_=103,M_=104,S_=200,w_=201,b_=202,E_=203,Nf=204,Lf=205,T_=206,A_=207,C_=208,R_=209,P_=210,N_=211,L_=212,D_=213,I_=214,Df=0,If=1,Uf=2,co=3,Ff=4,Of=5,kf=6,zf=7,lu=0,U_=1,F_=2,Tr=0,Rh=1,Wg=2,Xg=3,jg=4,Yg=5,$g=6,qg=7,Zg=300,pa=301,uo=302,Vd=303,Hd=304,cu=306,Bf=1e3,$r=1001,Vf=1002,Jn=1003,O_=1004,fc=1005,li=1006,Gd=1007,fa=1008,Bi=1009,Kg=1010,Jg=1011,ll=1012,Ph=1013,Cr=1014,br=1015,Jr=1016,Nh=1017,Lh=1018,cl=1020,Qg=35902,ex=35899,tx=1021,nx=1022,dr=1023,Qr=1026,ha=1027,ix=1028,Dh=1029,ma=1030,Ih=1031,Uh=1033,Xc=33776,jc=33777,Yc=33778,$c=33779,Hf=35840,Gf=35841,Wf=35842,Xf=35843,jf=36196,Yf=37492,$f=37496,qf=37488,Zf=37489,Zc=37490,Kf=37491,Jf=37808,Qf=37809,eh=37810,th=37811,nh=37812,ih=37813,rh=37814,sh=37815,ah=37816,oh=37817,lh=37818,ch=37819,uh=37820,dh=37821,fh=36492,hh=36494,ph=36495,mh=36283,gh=36284,Kc=36285,xh=36286,k_=3200,Jc=0,z_=1,As="",Zi="srgb",Qc="srgb-linear",eu="linear",en="srgb",Ga=7680,b0=519,B_=512,V_=513,H_=514,Fh=515,G_=516,W_=517,Oh=518,X_=519,E0=35044,T0="300 es",Er=2e3,ul=2001;function j_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function tu(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Y_(){const s=tu("canvas");return s.style.display="block",s}const A0={};function C0(...s){const e="THREE."+s.shift();console.log(e,...s)}function rx(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function wt(...s){s=rx(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Gt(...s){s=rx(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ao(...s){const e=s.join(" ");e in A0||(A0[e]=!0,wt(...s))}function $_(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const q_={[Df]:If,[Uf]:kf,[Ff]:zf,[co]:Of,[If]:Df,[kf]:Uf,[zf]:Ff,[Of]:co};class Is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const a=r[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,c=a.length;l<c;l++)a[l].call(this,e);e.target=null}}}const ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let R0=1234567;const nl=Math.PI/180,dl=180/Math.PI;function xa(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ai[s&255]+ai[s>>8&255]+ai[s>>16&255]+ai[s>>24&255]+"-"+ai[e&255]+ai[e>>8&255]+"-"+ai[e>>16&15|64]+ai[e>>24&255]+"-"+ai[t&63|128]+ai[t>>8&255]+"-"+ai[t>>16&255]+ai[t>>24&255]+ai[r&255]+ai[r>>8&255]+ai[r>>16&255]+ai[r>>24&255]).toLowerCase()}function It(s,e,t){return Math.max(e,Math.min(t,s))}function kh(s,e){return(s%e+e)%e}function Z_(s,e,t,r,a){return r+(s-e)*(a-r)/(t-e)}function K_(s,e,t){return s!==e?(t-s)/(e-s):0}function il(s,e,t){return(1-t)*s+t*e}function J_(s,e,t,r){return il(s,e,1-Math.exp(-t*r))}function Q_(s,e=1){return e-Math.abs(kh(s,e*2)-e)}function ey(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ty(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ny(s,e){return s+Math.floor(Math.random()*(e-s+1))}function iy(s,e){return s+Math.random()*(e-s)}function ry(s){return s*(.5-Math.random())}function sy(s){s!==void 0&&(R0=s);let e=R0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ay(s){return s*nl}function oy(s){return s*dl}function ly(s){return(s&s-1)===0&&s!==0}function cy(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function uy(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function dy(s,e,t,r,a){const l=Math.cos,c=Math.sin,d=l(t/2),h=c(t/2),p=l((e+r)/2),x=c((e+r)/2),_=l((e-r)/2),m=c((e-r)/2),y=l((r-e)/2),S=c((r-e)/2);switch(a){case"XYX":s.set(d*x,h*_,h*m,d*p);break;case"YZY":s.set(h*m,d*x,h*_,d*p);break;case"ZXZ":s.set(h*_,h*m,d*x,d*p);break;case"XZX":s.set(d*x,h*S,h*y,d*p);break;case"YXY":s.set(h*y,d*x,h*S,d*p);break;case"ZYZ":s.set(h*S,h*y,d*x,d*p);break;default:wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function io(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function mi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Ci={DEG2RAD:nl,RAD2DEG:dl,generateUUID:xa,clamp:It,euclideanModulo:kh,mapLinear:Z_,inverseLerp:K_,lerp:il,damp:J_,pingpong:Q_,smoothstep:ey,smootherstep:ty,randInt:ny,randFloat:iy,randFloatSpread:ry,seededRandom:sy,degToRad:ay,radToDeg:oy,isPowerOfTwo:ly,ceilPowerOfTwo:cy,floorPowerOfTwo:uy,setQuaternionFromProperEuler:dy,normalize:mi,denormalize:io},Zh=class Zh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(It(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(It(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*a+e.x,this.y=l*a+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zh.prototype.isVector2=!0;let Xe=Zh;class Ds{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,c,d){let h=r[a+0],p=r[a+1],x=r[a+2],_=r[a+3],m=l[c+0],y=l[c+1],S=l[c+2],R=l[c+3];if(_!==R||h!==m||p!==y||x!==S){let v=h*m+p*y+x*S+_*R;v<0&&(m=-m,y=-y,S=-S,R=-R,v=-v);let M=1-d;if(v<.9995){const D=Math.acos(v),U=Math.sin(D);M=Math.sin(M*D)/U,d=Math.sin(d*D)/U,h=h*M+m*d,p=p*M+y*d,x=x*M+S*d,_=_*M+R*d}else{h=h*M+m*d,p=p*M+y*d,x=x*M+S*d,_=_*M+R*d;const D=1/Math.sqrt(h*h+p*p+x*x+_*_);h*=D,p*=D,x*=D,_*=D}}e[t]=h,e[t+1]=p,e[t+2]=x,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,a,l,c){const d=r[a],h=r[a+1],p=r[a+2],x=r[a+3],_=l[c],m=l[c+1],y=l[c+2],S=l[c+3];return e[t]=d*S+x*_+h*y-p*m,e[t+1]=h*S+x*m+p*_-d*y,e[t+2]=p*S+x*y+d*m-h*_,e[t+3]=x*S-d*_-h*m-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,c=e._order,d=Math.cos,h=Math.sin,p=d(r/2),x=d(a/2),_=d(l/2),m=h(r/2),y=h(a/2),S=h(l/2);switch(c){case"XYZ":this._x=m*x*_+p*y*S,this._y=p*y*_-m*x*S,this._z=p*x*S+m*y*_,this._w=p*x*_-m*y*S;break;case"YXZ":this._x=m*x*_+p*y*S,this._y=p*y*_-m*x*S,this._z=p*x*S-m*y*_,this._w=p*x*_+m*y*S;break;case"ZXY":this._x=m*x*_-p*y*S,this._y=p*y*_+m*x*S,this._z=p*x*S+m*y*_,this._w=p*x*_-m*y*S;break;case"ZYX":this._x=m*x*_-p*y*S,this._y=p*y*_+m*x*S,this._z=p*x*S-m*y*_,this._w=p*x*_+m*y*S;break;case"YZX":this._x=m*x*_+p*y*S,this._y=p*y*_+m*x*S,this._z=p*x*S-m*y*_,this._w=p*x*_-m*y*S;break;case"XZY":this._x=m*x*_-p*y*S,this._y=p*y*_-m*x*S,this._z=p*x*S+m*y*_,this._w=p*x*_+m*y*S;break;default:wt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],c=t[1],d=t[5],h=t[9],p=t[2],x=t[6],_=t[10],m=r+d+_;if(m>0){const y=.5/Math.sqrt(m+1);this._w=.25/y,this._x=(x-h)*y,this._y=(l-p)*y,this._z=(c-a)*y}else if(r>d&&r>_){const y=2*Math.sqrt(1+r-d-_);this._w=(x-h)/y,this._x=.25*y,this._y=(a+c)/y,this._z=(l+p)/y}else if(d>_){const y=2*Math.sqrt(1+d-r-_);this._w=(l-p)/y,this._x=(a+c)/y,this._y=.25*y,this._z=(h+x)/y}else{const y=2*Math.sqrt(1+_-r-d);this._w=(c-a)/y,this._x=(l+p)/y,this._y=(h+x)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,c=e._w,d=t._x,h=t._y,p=t._z,x=t._w;return this._x=r*x+c*d+a*p-l*h,this._y=a*x+c*h+l*d-r*p,this._z=l*x+c*p+r*h-a*d,this._w=c*x-r*d-a*h-l*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,a=e._y,l=e._z,c=e._w,d=this.dot(e);d<0&&(r=-r,a=-a,l=-l,c=-c,d=-d);let h=1-t;if(d<.9995){const p=Math.acos(d),x=Math.sin(p);h=Math.sin(h*p)/x,t=Math.sin(t*p)/x,this._x=this._x*h+r*t,this._y=this._y*h+a*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this._onChangeCallback()}else this._x=this._x*h+r*t,this._y=this._y*h+a*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Kh=class Kh{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(P0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(P0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,c=e.y,d=e.z,h=e.w,p=2*(c*a-d*r),x=2*(d*t-l*a),_=2*(l*r-c*t);return this.x=t+h*p+c*_-d*x,this.y=r+h*x+d*p-l*_,this.z=a+h*_+l*x-c*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(It(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,c=t.x,d=t.y,h=t.z;return this.x=a*h-l*d,this.y=l*c-r*h,this.z=r*d-a*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Wd.copy(this).projectOnVector(e),this.sub(Wd)}reflect(e){return this.sub(Wd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(It(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kh.prototype.isVector3=!0;let j=Kh;const Wd=new j,P0=new Ds,Jh=class Jh{constructor(e,t,r,a,l,c,d,h,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,c,d,h,p)}set(e,t,r,a,l,c,d,h,p){const x=this.elements;return x[0]=e,x[1]=a,x[2]=d,x[3]=t,x[4]=l,x[5]=h,x[6]=r,x[7]=c,x[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,c=r[0],d=r[3],h=r[6],p=r[1],x=r[4],_=r[7],m=r[2],y=r[5],S=r[8],R=a[0],v=a[3],M=a[6],D=a[1],U=a[4],A=a[7],O=a[2],F=a[5],V=a[8];return l[0]=c*R+d*D+h*O,l[3]=c*v+d*U+h*F,l[6]=c*M+d*A+h*V,l[1]=p*R+x*D+_*O,l[4]=p*v+x*U+_*F,l[7]=p*M+x*A+_*V,l[2]=m*R+y*D+S*O,l[5]=m*v+y*U+S*F,l[8]=m*M+y*A+S*V,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],d=e[5],h=e[6],p=e[7],x=e[8];return t*c*x-t*d*p-r*l*x+r*d*h+a*l*p-a*c*h}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],d=e[5],h=e[6],p=e[7],x=e[8],_=x*c-d*p,m=d*h-x*l,y=p*l-c*h,S=t*_+r*m+a*y;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/S;return e[0]=_*R,e[1]=(a*p-x*r)*R,e[2]=(d*r-a*c)*R,e[3]=m*R,e[4]=(x*t-a*h)*R,e[5]=(a*l-d*t)*R,e[6]=y*R,e[7]=(r*h-p*t)*R,e[8]=(c*t-r*l)*R,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,c,d){const h=Math.cos(l),p=Math.sin(l);return this.set(r*h,r*p,-r*(h*c+p*d)+c+e,-a*p,a*h,-a*(-p*c+h*d)+d+t,0,0,1),this}scale(e,t){return ao("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xd.makeScale(e,t)),this}rotate(e){return ao("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xd.makeRotation(-e)),this}translate(e,t){return ao("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jh.prototype.isMatrix3=!0;let Pt=Jh;const Xd=new Pt,N0=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),L0=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fy(){const s={enabled:!0,workingColorSpace:Qc,spaces:{},convert:function(a,l,c){return this.enabled===!1||l===c||!l||!c||(this.spaces[l].transfer===en&&(a.r=Zr(a.r),a.g=Zr(a.g),a.b=Zr(a.b)),this.spaces[l].primaries!==this.spaces[c].primaries&&(a.applyMatrix3(this.spaces[l].toXYZ),a.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===en&&(a.r=oo(a.r),a.g=oo(a.g),a.b=oo(a.b))),a},workingToColorSpace:function(a,l){return this.convert(a,this.workingColorSpace,l)},colorSpaceToWorking:function(a,l){return this.convert(a,l,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===As?eu:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,l=this.workingColorSpace){return a.fromArray(this.spaces[l].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,l,c){return a.copy(this.spaces[l].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,l){return ao("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(a,l)},toWorkingColorSpace:function(a,l){return ao("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(a,l)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Qc]:{primaries:e,whitePoint:r,transfer:eu,toXYZ:N0,fromXYZ:L0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zi},outputColorSpaceConfig:{drawingBufferColorSpace:Zi}},[Zi]:{primaries:e,whitePoint:r,transfer:en,toXYZ:N0,fromXYZ:L0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zi}}}),s}const Vt=fy();function Zr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function oo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Wa;class hy{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Wa===void 0&&(Wa=tu("canvas")),Wa.width=e.width,Wa.height=e.height;const a=Wa.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),r=Wa}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=tu("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let c=0;c<l.length;c++)l[c]=Zr(l[c]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Zr(t[r]/255)*255):t[r]=Zr(t[r]);return{data:t,width:e.width,height:e.height}}else return wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let py=0;class zh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=xa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let c=0,d=a.length;c<d;c++)a[c].isDataTexture?l.push(jd(a[c].image)):l.push(jd(a[c]))}else l=jd(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function jd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hy.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(wt("Texture: Unable to serialize Texture."),{})}let my=0;const Yd=new j;class ci extends Is{constructor(e=ci.DEFAULT_IMAGE,t=ci.DEFAULT_MAPPING,r=$r,a=$r,l=li,c=fa,d=dr,h=Bi,p=ci.DEFAULT_ANISOTROPY,x=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=xa(),this.name="",this.source=new zh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=h,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Yd).x}get height(){return this.source.getSize(Yd).y}get depth(){return this.source.getSize(Yd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){wt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){wt(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bf:e.x=e.x-Math.floor(e.x);break;case $r:e.x=e.x<0?0:1;break;case Vf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bf:e.y=e.y-Math.floor(e.y);break;case $r:e.y=e.y<0?0:1;break;case Vf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=Zg;ci.DEFAULT_ANISOTROPY=1;const Qh=class Qh{constructor(e=0,t=0,r=0,a=1){this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*a+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*a+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*a+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*a+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const h=e.elements,p=h[0],x=h[4],_=h[8],m=h[1],y=h[5],S=h[9],R=h[2],v=h[6],M=h[10];if(Math.abs(x-m)<.01&&Math.abs(_-R)<.01&&Math.abs(S-v)<.01){if(Math.abs(x+m)<.1&&Math.abs(_+R)<.1&&Math.abs(S+v)<.1&&Math.abs(p+y+M-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const U=(p+1)/2,A=(y+1)/2,O=(M+1)/2,F=(x+m)/4,V=(_+R)/4,T=(S+v)/4;return U>A&&U>O?U<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(U),a=F/r,l=V/r):A>O?A<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(A),r=F/a,l=T/a):O<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(O),r=V/l,a=T/l),this.set(r,a,l,t),this}let D=Math.sqrt((v-S)*(v-S)+(_-R)*(_-R)+(m-x)*(m-x));return Math.abs(D)<.001&&(D=1),this.x=(v-S)/D,this.y=(_-R)/D,this.z=(m-x)/D,this.w=Math.acos((p+y+M-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(It(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qh.prototype.isVector4=!0;let Mn=Qh;class gy extends Is{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Mn(0,0,e,t),this.scissorTest=!1,this.viewport=new Mn(0,0,e,t),this.textures=[];const a={width:e,height:t,depth:r.depth},l=new ci(a),c=r.count;for(let d=0;d<c;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new zh(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ar extends gy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class sx extends ci{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xy extends ci{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ou=class ou{constructor(e,t,r,a,l,c,d,h,p,x,_,m,y,S,R,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,c,d,h,p,x,_,m,y,S,R,v)}set(e,t,r,a,l,c,d,h,p,x,_,m,y,S,R,v){const M=this.elements;return M[0]=e,M[4]=t,M[8]=r,M[12]=a,M[1]=l,M[5]=c,M[9]=d,M[13]=h,M[2]=p,M[6]=x,M[10]=_,M[14]=m,M[3]=y,M[7]=S,M[11]=R,M[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ou().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,a=1/Xa.setFromMatrixColumn(e,0).length(),l=1/Xa.setFromMatrixColumn(e,1).length(),c=1/Xa.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,c=Math.cos(r),d=Math.sin(r),h=Math.cos(a),p=Math.sin(a),x=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const m=c*x,y=c*_,S=d*x,R=d*_;t[0]=h*x,t[4]=-h*_,t[8]=p,t[1]=y+S*p,t[5]=m-R*p,t[9]=-d*h,t[2]=R-m*p,t[6]=S+y*p,t[10]=c*h}else if(e.order==="YXZ"){const m=h*x,y=h*_,S=p*x,R=p*_;t[0]=m+R*d,t[4]=S*d-y,t[8]=c*p,t[1]=c*_,t[5]=c*x,t[9]=-d,t[2]=y*d-S,t[6]=R+m*d,t[10]=c*h}else if(e.order==="ZXY"){const m=h*x,y=h*_,S=p*x,R=p*_;t[0]=m-R*d,t[4]=-c*_,t[8]=S+y*d,t[1]=y+S*d,t[5]=c*x,t[9]=R-m*d,t[2]=-c*p,t[6]=d,t[10]=c*h}else if(e.order==="ZYX"){const m=c*x,y=c*_,S=d*x,R=d*_;t[0]=h*x,t[4]=S*p-y,t[8]=m*p+R,t[1]=h*_,t[5]=R*p+m,t[9]=y*p-S,t[2]=-p,t[6]=d*h,t[10]=c*h}else if(e.order==="YZX"){const m=c*h,y=c*p,S=d*h,R=d*p;t[0]=h*x,t[4]=R-m*_,t[8]=S*_+y,t[1]=_,t[5]=c*x,t[9]=-d*x,t[2]=-p*x,t[6]=y*_+S,t[10]=m-R*_}else if(e.order==="XZY"){const m=c*h,y=c*p,S=d*h,R=d*p;t[0]=h*x,t[4]=-_,t[8]=p*x,t[1]=m*_+R,t[5]=c*x,t[9]=y*_-S,t[2]=S*_-y,t[6]=d*x,t[10]=R*_+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vy,e,_y)}lookAt(e,t,r){const a=this.elements;return Fi.subVectors(e,t),Fi.lengthSq()===0&&(Fi.z=1),Fi.normalize(),_s.crossVectors(r,Fi),_s.lengthSq()===0&&(Math.abs(r.z)===1?Fi.x+=1e-4:Fi.z+=1e-4,Fi.normalize(),_s.crossVectors(r,Fi)),_s.normalize(),hc.crossVectors(Fi,_s),a[0]=_s.x,a[4]=hc.x,a[8]=Fi.x,a[1]=_s.y,a[5]=hc.y,a[9]=Fi.y,a[2]=_s.z,a[6]=hc.z,a[10]=Fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,c=r[0],d=r[4],h=r[8],p=r[12],x=r[1],_=r[5],m=r[9],y=r[13],S=r[2],R=r[6],v=r[10],M=r[14],D=r[3],U=r[7],A=r[11],O=r[15],F=a[0],V=a[4],T=a[8],I=a[12],Y=a[1],W=a[5],K=a[9],ae=a[13],ye=a[2],ie=a[6],fe=a[10],te=a[14],J=a[3],xe=a[7],he=a[11],H=a[15];return l[0]=c*F+d*Y+h*ye+p*J,l[4]=c*V+d*W+h*ie+p*xe,l[8]=c*T+d*K+h*fe+p*he,l[12]=c*I+d*ae+h*te+p*H,l[1]=x*F+_*Y+m*ye+y*J,l[5]=x*V+_*W+m*ie+y*xe,l[9]=x*T+_*K+m*fe+y*he,l[13]=x*I+_*ae+m*te+y*H,l[2]=S*F+R*Y+v*ye+M*J,l[6]=S*V+R*W+v*ie+M*xe,l[10]=S*T+R*K+v*fe+M*he,l[14]=S*I+R*ae+v*te+M*H,l[3]=D*F+U*Y+A*ye+O*J,l[7]=D*V+U*W+A*ie+O*xe,l[11]=D*T+U*K+A*fe+O*he,l[15]=D*I+U*ae+A*te+O*H,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],c=e[1],d=e[5],h=e[9],p=e[13],x=e[2],_=e[6],m=e[10],y=e[14],S=e[3],R=e[7],v=e[11],M=e[15],D=h*y-p*m,U=d*y-p*_,A=d*m-h*_,O=c*y-p*x,F=c*m-h*x,V=c*_-d*x;return t*(R*D-v*U+M*A)-r*(S*D-v*O+M*F)+a*(S*U-R*O+M*V)-l*(S*A-R*F+v*V)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[1],c=e[5],d=e[9],h=e[2],p=e[6],x=e[10];return t*(c*x-d*p)-r*(l*x-d*h)+a*(l*p-c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],d=e[5],h=e[6],p=e[7],x=e[8],_=e[9],m=e[10],y=e[11],S=e[12],R=e[13],v=e[14],M=e[15],D=t*d-r*c,U=t*h-a*c,A=t*p-l*c,O=r*h-a*d,F=r*p-l*d,V=a*p-l*h,T=x*R-_*S,I=x*v-m*S,Y=x*M-y*S,W=_*v-m*R,K=_*M-y*R,ae=m*M-y*v,ye=D*ae-U*K+A*W+O*Y-F*I+V*T;if(ye===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ie=1/ye;return e[0]=(d*ae-h*K+p*W)*ie,e[1]=(a*K-r*ae-l*W)*ie,e[2]=(R*V-v*F+M*O)*ie,e[3]=(m*F-_*V-y*O)*ie,e[4]=(h*Y-c*ae-p*I)*ie,e[5]=(t*ae-a*Y+l*I)*ie,e[6]=(v*A-S*V-M*U)*ie,e[7]=(x*V-m*A+y*U)*ie,e[8]=(c*K-d*Y+p*T)*ie,e[9]=(r*Y-t*K-l*T)*ie,e[10]=(S*F-R*A+M*D)*ie,e[11]=(_*A-x*F-y*D)*ie,e[12]=(d*I-c*W-h*T)*ie,e[13]=(t*W-r*I+a*T)*ie,e[14]=(R*U-S*O-v*D)*ie,e[15]=(x*O-_*U+m*D)*ie,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,c=e.x,d=e.y,h=e.z,p=l*c,x=l*d;return this.set(p*c+r,p*d-a*h,p*h+a*d,0,p*d+a*h,x*d+r,x*h-a*c,0,p*h-a*d,x*h+a*c,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,c){return this.set(1,r,l,0,e,1,c,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,c=t._y,d=t._z,h=t._w,p=l+l,x=c+c,_=d+d,m=l*p,y=l*x,S=l*_,R=c*x,v=c*_,M=d*_,D=h*p,U=h*x,A=h*_,O=r.x,F=r.y,V=r.z;return a[0]=(1-(R+M))*O,a[1]=(y+A)*O,a[2]=(S-U)*O,a[3]=0,a[4]=(y-A)*F,a[5]=(1-(m+M))*F,a[6]=(v+D)*F,a[7]=0,a[8]=(S+U)*V,a[9]=(v-D)*V,a[10]=(1-(m+R))*V,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let c=Xa.set(a[0],a[1],a[2]).length();const d=Xa.set(a[4],a[5],a[6]).length(),h=Xa.set(a[8],a[9],a[10]).length();l<0&&(c=-c),ar.copy(this);const p=1/c,x=1/d,_=1/h;return ar.elements[0]*=p,ar.elements[1]*=p,ar.elements[2]*=p,ar.elements[4]*=x,ar.elements[5]*=x,ar.elements[6]*=x,ar.elements[8]*=_,ar.elements[9]*=_,ar.elements[10]*=_,t.setFromRotationMatrix(ar),r.x=c,r.y=d,r.z=h,this}makePerspective(e,t,r,a,l,c,d=Er,h=!1){const p=this.elements,x=2*l/(t-e),_=2*l/(r-a),m=(t+e)/(t-e),y=(r+a)/(r-a);let S,R;if(h)S=l/(c-l),R=c*l/(c-l);else if(d===Er)S=-(c+l)/(c-l),R=-2*c*l/(c-l);else if(d===ul)S=-c/(c-l),R=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=x,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=_,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=R,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,a,l,c,d=Er,h=!1){const p=this.elements,x=2/(t-e),_=2/(r-a),m=-(t+e)/(t-e),y=-(r+a)/(r-a);let S,R;if(h)S=1/(c-l),R=c/(c-l);else if(d===Er)S=-2/(c-l),R=-(c+l)/(c-l);else if(d===ul)S=-1/(c-l),R=-l/(c-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=x,p[4]=0,p[8]=0,p[12]=m,p[1]=0,p[5]=_,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=S,p[14]=R,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};ou.prototype.isMatrix4=!0;let on=ou;const Xa=new j,ar=new on,vy=new j(0,0,0),_y=new j(1,1,1),_s=new j,hc=new j,Fi=new j,D0=new on,I0=new Ds;class es{constructor(e=0,t=0,r=0,a=es.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],c=a[4],d=a[8],h=a[1],p=a[5],x=a[9],_=a[2],m=a[6],y=a[10];switch(t){case"XYZ":this._y=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-x,y),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(m,p),this._z=0);break;case"YXZ":this._x=Math.asin(-It(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(It(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-_,y),this._z=Math.atan2(-c,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-It(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(m,y),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-c,p));break;case"YZX":this._z=Math.asin(It(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,p),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-It(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(m,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-x,y),this._y=0);break;default:wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return D0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(D0,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return I0.setFromEuler(this),this.setFromQuaternion(I0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}es.DEFAULT_ORDER="XYZ";class Bh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yy=0;const U0=new j,ja=new Ds,Hr=new on,pc=new j,jo=new j,My=new j,Sy=new Ds,F0=new j(1,0,0),O0=new j(0,1,0),k0=new j(0,0,1),z0={type:"added"},wy={type:"removed"},Ya={type:"childadded",child:null},$d={type:"childremoved",child:null};class zn extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zn.DEFAULT_UP.clone();const e=new j,t=new es,r=new Ds,a=new j(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new on},normalMatrix:{value:new Pt}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ja.setFromAxisAngle(e,t),this.quaternion.multiply(ja),this}rotateOnWorldAxis(e,t){return ja.setFromAxisAngle(e,t),this.quaternion.premultiply(ja),this}rotateX(e){return this.rotateOnAxis(F0,e)}rotateY(e){return this.rotateOnAxis(O0,e)}rotateZ(e){return this.rotateOnAxis(k0,e)}translateOnAxis(e,t){return U0.copy(e).applyQuaternion(this.quaternion),this.position.add(U0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(F0,e)}translateY(e){return this.translateOnAxis(O0,e)}translateZ(e){return this.translateOnAxis(k0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?pc.copy(e):pc.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hr.lookAt(jo,pc,this.up):Hr.lookAt(pc,jo,this.up),this.quaternion.setFromRotationMatrix(Hr),a&&(Hr.extractRotation(a.matrixWorld),ja.setFromRotationMatrix(Hr),this.quaternion.premultiply(ja.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(z0),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wy),$d.child=e,this.dispatchEvent($d),$d.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(z0),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,e,My),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,Sy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,a=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*a,l[13]+=r-l[1]*t-l[5]*r-l[9]*a,l[14]+=a-l[2]*t-l[6]*r-l[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),this.static!==!1&&(a.static=this.static),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(d=>({...d})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let p=0,x=h.length;p<x;p++){const _=h[p];l(e.shapes,_)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,p=this.material.length;h<p;h++)d.push(l(e.materials,this.material[h]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];a.animations.push(l(e.animations,h))}}if(t){const d=c(e.geometries),h=c(e.materials),p=c(e.textures),x=c(e.images),_=c(e.shapes),m=c(e.skeletons),y=c(e.animations),S=c(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),p.length>0&&(r.textures=p),x.length>0&&(r.images=x),_.length>0&&(r.shapes=_),m.length>0&&(r.skeletons=m),y.length>0&&(r.animations=y),S.length>0&&(r.nodes=S)}return r.object=a,r;function c(d){const h=[];for(const p in d){const x=d[p];delete x.metadata,h.push(x)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}zn.DEFAULT_UP=new j(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class nn extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const by={type:"move"};class qd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,c=null;const d=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){c=!0;for(const R of e.hand.values()){const v=t.getJointPose(R,r),M=this._getHandJoint(p,R);v!==null&&(M.matrix.fromArray(v.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=v.radius),M.visible=v!==null}const x=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],m=x.position.distanceTo(_.position),y=.02,S=.005;p.inputState.pinching&&m>y+S?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&m<=y-S&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(by)))}return d!==null&&(d.visible=a!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new nn;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const ax={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},mc={h:0,s:0,l:0};function Zd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Tt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,a=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Vt.colorSpaceToWorking(this,a),this}setHSL(e,t,r,a=Vt.workingColorSpace){if(e=kh(e,1),t=It(t,0,1),r=It(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=Zd(c,l,e+1/3),this.g=Zd(c,l,e),this.b=Zd(c,l,e-1/3)}return Vt.colorSpaceToWorking(this,a),this}setStyle(e,t=Zi){function r(l){l!==void 0&&parseFloat(l)<1&&wt("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=a[1],d=a[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:wt("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);wt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zi){const r=ax[e.toLowerCase()];return r!==void 0?this.setHex(r,t):wt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zi){return Vt.workingToColorSpace(oi.copy(this),e),Math.round(It(oi.r*255,0,255))*65536+Math.round(It(oi.g*255,0,255))*256+Math.round(It(oi.b*255,0,255))}getHexString(e=Zi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.workingToColorSpace(oi.copy(this),t);const r=oi.r,a=oi.g,l=oi.b,c=Math.max(r,a,l),d=Math.min(r,a,l);let h,p;const x=(d+c)/2;if(d===c)h=0,p=0;else{const _=c-d;switch(p=x<=.5?_/(c+d):_/(2-c-d),c){case r:h=(a-l)/_+(a<l?6:0);break;case a:h=(l-r)/_+2;break;case l:h=(r-a)/_+4;break}h/=6}return e.h=h,e.s=p,e.l=x,e}getRGB(e,t=Vt.workingColorSpace){return Vt.workingToColorSpace(oi.copy(this),t),e.r=oi.r,e.g=oi.g,e.b=oi.b,e}getStyle(e=Zi){Vt.workingToColorSpace(oi.copy(this),e);const t=oi.r,r=oi.g,a=oi.b;return e!==Zi?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+t,ys.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(ys),e.getHSL(mc);const r=il(ys.h,mc.h,t),a=il(ys.s,mc.s,t),l=il(ys.l,mc.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const oi=new Tt;Tt.NAMES=ax;class Vh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(e),this.density=t}clone(){return new Vh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ey extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const or=new j,Gr=new j,Kd=new j,Wr=new j,$a=new j,qa=new j,B0=new j,Jd=new j,Qd=new j,ef=new j,tf=new Mn,nf=new Mn,rf=new Mn;class ur{constructor(e=new j,t=new j,r=new j){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),or.subVectors(e,t),a.cross(or);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){or.subVectors(a,t),Gr.subVectors(r,t),Kd.subVectors(e,t);const c=or.dot(or),d=or.dot(Gr),h=or.dot(Kd),p=Gr.dot(Gr),x=Gr.dot(Kd),_=c*p-d*d;if(_===0)return l.set(0,0,0),null;const m=1/_,y=(p*h-d*x)*m,S=(c*x-d*h)*m;return l.set(1-y-S,S,y)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,Wr)===null?!1:Wr.x>=0&&Wr.y>=0&&Wr.x+Wr.y<=1}static getInterpolation(e,t,r,a,l,c,d,h){return this.getBarycoord(e,t,r,a,Wr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Wr.x),h.addScaledVector(c,Wr.y),h.addScaledVector(d,Wr.z),h)}static getInterpolatedAttribute(e,t,r,a,l,c){return tf.setScalar(0),nf.setScalar(0),rf.setScalar(0),tf.fromBufferAttribute(e,t),nf.fromBufferAttribute(e,r),rf.fromBufferAttribute(e,a),c.setScalar(0),c.addScaledVector(tf,l.x),c.addScaledVector(nf,l.y),c.addScaledVector(rf,l.z),c}static isFrontFacing(e,t,r,a){return or.subVectors(r,t),Gr.subVectors(e,t),or.cross(Gr).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return or.subVectors(this.c,this.b),Gr.subVectors(this.a,this.b),or.cross(Gr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ur.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ur.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return ur.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return ur.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ur.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let c,d;$a.subVectors(a,r),qa.subVectors(l,r),Jd.subVectors(e,r);const h=$a.dot(Jd),p=qa.dot(Jd);if(h<=0&&p<=0)return t.copy(r);Qd.subVectors(e,a);const x=$a.dot(Qd),_=qa.dot(Qd);if(x>=0&&_<=x)return t.copy(a);const m=h*_-x*p;if(m<=0&&h>=0&&x<=0)return c=h/(h-x),t.copy(r).addScaledVector($a,c);ef.subVectors(e,l);const y=$a.dot(ef),S=qa.dot(ef);if(S>=0&&y<=S)return t.copy(l);const R=y*p-h*S;if(R<=0&&p>=0&&S<=0)return d=p/(p-S),t.copy(r).addScaledVector(qa,d);const v=x*S-y*_;if(v<=0&&_-x>=0&&y-S>=0)return B0.subVectors(l,a),d=(_-x)/(_-x+(y-S)),t.copy(a).addScaledVector(B0,d);const M=1/(v+R+m);return c=R*M,d=m*M,t.copy(r).addScaledVector($a,c).addScaledVector(qa,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class gl{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(lr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(lr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=lr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,d=l.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,lr):lr.fromBufferAttribute(l,c),lr.applyMatrix4(e.matrixWorld),this.expandByPoint(lr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),gc.copy(r.boundingBox)),gc.applyMatrix4(e.matrixWorld),this.union(gc)}const a=e.children;for(let l=0,c=a.length;l<c;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,lr),lr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yo),xc.subVectors(this.max,Yo),Za.subVectors(e.a,Yo),Ka.subVectors(e.b,Yo),Ja.subVectors(e.c,Yo),Ms.subVectors(Ka,Za),Ss.subVectors(Ja,Ka),ia.subVectors(Za,Ja);let t=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-ia.z,ia.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,ia.z,0,-ia.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-ia.y,ia.x,0];return!sf(t,Za,Ka,Ja,xc)||(t=[1,0,0,0,1,0,0,0,1],!sf(t,Za,Ka,Ja,xc))?!1:(vc.crossVectors(Ms,Ss),t=[vc.x,vc.y,vc.z],sf(t,Za,Ka,Ja,xc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Xr=[new j,new j,new j,new j,new j,new j,new j,new j],lr=new j,gc=new gl,Za=new j,Ka=new j,Ja=new j,Ms=new j,Ss=new j,ia=new j,Yo=new j,xc=new j,vc=new j,ra=new j;function sf(s,e,t,r,a){for(let l=0,c=s.length-3;l<=c;l+=3){ra.fromArray(s,l);const d=a.x*Math.abs(ra.x)+a.y*Math.abs(ra.y)+a.z*Math.abs(ra.z),h=e.dot(ra),p=t.dot(ra),x=r.dot(ra);if(Math.max(-Math.max(h,p,x),Math.min(h,p,x))>d)return!1}return!0}const In=new j,_c=new Xe;let Ty=0;class xi extends Is{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ty++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=E0,this.updateRanges=[],this.gpuType=br,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)_c.fromBufferAttribute(this,t),_c.applyMatrix3(e),this.setXY(t,_c.x,_c.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=io(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=mi(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=io(t,this.array)),t}setX(e,t){return this.normalized&&(t=mi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=io(t,this.array)),t}setY(e,t){return this.normalized&&(t=mi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=io(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=io(t,this.array)),t}setW(e,t){return this.normalized&&(t=mi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=mi(t,this.array),r=mi(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=mi(t,this.array),r=mi(r,this.array),a=mi(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=mi(t,this.array),r=mi(r,this.array),a=mi(a,this.array),l=mi(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==E0&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class ox extends xi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class lx extends xi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Qt extends xi{constructor(e,t,r){super(new Float32Array(e),t,r)}}const Ay=new gl,$o=new j,af=new j;class xl{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Ay.setFromPoints(e).getCenter(r);let a=0;for(let l=0,c=e.length;l<c;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);const t=$o.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector($o,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(af.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(af)),this.expandByPoint($o.copy(e.center).sub(af))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Cy=0;const $i=new on,of=new zn,Qa=new j,Oi=new gl,qo=new gl,Yn=new j;class yn extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(j_(e)?lx:ox)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new Pt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $i.makeRotationFromQuaternion(e),this.applyMatrix4($i),this}rotateX(e){return $i.makeRotationX(e),this.applyMatrix4($i),this}rotateY(e){return $i.makeRotationY(e),this.applyMatrix4($i),this}rotateZ(e){return $i.makeRotationZ(e),this.applyMatrix4($i),this}translate(e,t,r){return $i.makeTranslation(e,t,r),this.applyMatrix4($i),this}scale(e,t,r){return $i.makeScale(e,t,r),this.applyMatrix4($i),this}lookAt(e){return of.lookAt(e),of.updateMatrix(),this.applyMatrix4(of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qa).negate(),this.translate(Qa.x,Qa.y,Qa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Qt(r,3))}else{const r=Math.min(e.length,t.count);for(let a=0;a<r;a++){const l=e[a];t.setXYZ(a,l.x,l.y,l.z||0)}e.length>t.count&&wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];Oi.setFromBufferAttribute(l),this.morphTargetsRelative?(Yn.addVectors(this.boundingBox.min,Oi.min),this.boundingBox.expandByPoint(Yn),Yn.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(Yn)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const r=this.boundingSphere.center;if(Oi.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const d=t[l];qo.setFromBufferAttribute(d),this.morphTargetsRelative?(Yn.addVectors(Oi.min,qo.min),Oi.expandByPoint(Yn),Yn.addVectors(Oi.max,qo.max),Oi.expandByPoint(Yn)):(Oi.expandByPoint(qo.min),Oi.expandByPoint(qo.max))}Oi.getCenter(r);let a=0;for(let l=0,c=e.count;l<c;l++)Yn.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(Yn));if(t)for(let l=0,c=t.length;l<c;l++){const d=t[l],h=this.morphTargetsRelative;for(let p=0,x=d.count;p<x;p++)Yn.fromBufferAttribute(d,p),h&&(Qa.fromBufferAttribute(e,p),Yn.add(Qa)),a=Math.max(a,r.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==r.count)&&(c=new xi(new Float32Array(4*r.count),4),this.setAttribute("tangent",c));const d=[],h=[];for(let T=0;T<r.count;T++)d[T]=new j,h[T]=new j;const p=new j,x=new j,_=new j,m=new Xe,y=new Xe,S=new Xe,R=new j,v=new j;function M(T,I,Y){p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,I),_.fromBufferAttribute(r,Y),m.fromBufferAttribute(l,T),y.fromBufferAttribute(l,I),S.fromBufferAttribute(l,Y),x.sub(p),_.sub(p),y.sub(m),S.sub(m);const W=1/(y.x*S.y-S.x*y.y);isFinite(W)&&(R.copy(x).multiplyScalar(S.y).addScaledVector(_,-y.y).multiplyScalar(W),v.copy(_).multiplyScalar(y.x).addScaledVector(x,-S.x).multiplyScalar(W),d[T].add(R),d[I].add(R),d[Y].add(R),h[T].add(v),h[I].add(v),h[Y].add(v))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let T=0,I=D.length;T<I;++T){const Y=D[T],W=Y.start,K=Y.count;for(let ae=W,ye=W+K;ae<ye;ae+=3)M(e.getX(ae+0),e.getX(ae+1),e.getX(ae+2))}const U=new j,A=new j,O=new j,F=new j;function V(T){O.fromBufferAttribute(a,T),F.copy(O);const I=d[T];U.copy(I),U.sub(O.multiplyScalar(O.dot(I))).normalize(),A.crossVectors(F,I);const W=A.dot(h[T])<0?-1:1;c.setXYZW(T,U.x,U.y,U.z,W)}for(let T=0,I=D.length;T<I;++T){const Y=D[T],W=Y.start,K=Y.count;for(let ae=W,ye=W+K;ae<ye;ae+=3)V(e.getX(ae+0)),V(e.getX(ae+1)),V(e.getX(ae+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new xi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let m=0,y=r.count;m<y;m++)r.setXYZ(m,0,0,0);const a=new j,l=new j,c=new j,d=new j,h=new j,p=new j,x=new j,_=new j;if(e)for(let m=0,y=e.count;m<y;m+=3){const S=e.getX(m+0),R=e.getX(m+1),v=e.getX(m+2);a.fromBufferAttribute(t,S),l.fromBufferAttribute(t,R),c.fromBufferAttribute(t,v),x.subVectors(c,l),_.subVectors(a,l),x.cross(_),d.fromBufferAttribute(r,S),h.fromBufferAttribute(r,R),p.fromBufferAttribute(r,v),d.add(x),h.add(x),p.add(x),r.setXYZ(S,d.x,d.y,d.z),r.setXYZ(R,h.x,h.y,h.z),r.setXYZ(v,p.x,p.y,p.z)}else for(let m=0,y=t.count;m<y;m+=3)a.fromBufferAttribute(t,m+0),l.fromBufferAttribute(t,m+1),c.fromBufferAttribute(t,m+2),x.subVectors(c,l),_.subVectors(a,l),x.cross(_),r.setXYZ(m+0,x.x,x.y,x.z),r.setXYZ(m+1,x.x,x.y,x.z),r.setXYZ(m+2,x.x,x.y,x.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function e(d,h){const p=d.array,x=d.itemSize,_=d.normalized,m=new p.constructor(h.length*x);let y=0,S=0;for(let R=0,v=h.length;R<v;R++){d.isInterleavedBufferAttribute?y=h[R]*d.data.stride+d.offset:y=h[R]*x;for(let M=0;M<x;M++)m[S++]=p[y++]}return new xi(m,x,_)}if(this.index===null)return wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yn,r=this.index.array,a=this.attributes;for(const d in a){const h=a[d],p=e(h,r);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const h=[],p=l[d];for(let x=0,_=p.length;x<_;x++){const m=p[x],y=e(m,r);h.push(y)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,h=c.length;d<h;d++){const p=c[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const p=r[h];e.data.attributes[h]=p.toJSON(e.data)}const a={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],x=[];for(let _=0,m=p.length;_<m;_++){const y=p[_];x.push(y.toJSON(e.data))}x.length>0&&(a[h]=x,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const a=e.attributes;for(const p in a){const x=a[p];this.setAttribute(p,x.clone(t))}const l=e.morphAttributes;for(const p in l){const x=[],_=l[p];for(let m=0,y=_.length;m<y;m++)x.push(_[m].clone(t));this.morphAttributes[p]=x}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let p=0,x=c.length;p<x;p++){const _=c[p];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let Ry=0;class Us extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=xa(),this.name="",this.type="Material",this.blending=so,this.side=Kr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nf,this.blendDst=Lf,this.blendEquation=la,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=b0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){wt(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){wt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector2&&r&&r.isVector2||a&&a.isEuler&&r&&r.isEuler||a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==so&&(r.blending=this.blending),this.side!==Kr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Nf&&(r.blendSrc=this.blendSrc),this.blendDst!==Lf&&(r.blendDst=this.blendDst),this.blendEquation!==la&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==b0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ga&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ga&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ga&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.allowOverride===!1&&(r.allowOverride=!1),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const c=[];for(const d in l){const h=l[d];delete h.metadata,c.push(h)}return c}if(t){const l=a(e.textures),c=a(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Xe().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const jr=new j,lf=new j,yc=new j,ws=new j,cf=new j,Mc=new j,uf=new j;class vl{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=jr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jr.copy(this.origin).addScaledVector(this.direction,t),jr.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){lf.copy(e).add(t).multiplyScalar(.5),yc.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(lf);const l=e.distanceTo(t)*.5,c=-this.direction.dot(yc),d=ws.dot(this.direction),h=-ws.dot(yc),p=ws.lengthSq(),x=Math.abs(1-c*c);let _,m,y,S;if(x>0)if(_=c*h-d,m=c*d-h,S=l*x,_>=0)if(m>=-S)if(m<=S){const R=1/x;_*=R,m*=R,y=_*(_+c*m+2*d)+m*(c*_+m+2*h)+p}else m=l,_=Math.max(0,-(c*m+d)),y=-_*_+m*(m+2*h)+p;else m=-l,_=Math.max(0,-(c*m+d)),y=-_*_+m*(m+2*h)+p;else m<=-S?(_=Math.max(0,-(-c*l+d)),m=_>0?-l:Math.min(Math.max(-l,-h),l),y=-_*_+m*(m+2*h)+p):m<=S?(_=0,m=Math.min(Math.max(-l,-h),l),y=m*(m+2*h)+p):(_=Math.max(0,-(c*l+d)),m=_>0?l:Math.min(Math.max(-l,-h),l),y=-_*_+m*(m+2*h)+p);else m=c>0?-l:l,_=Math.max(0,-(c*m+d)),y=-_*_+m*(m+2*h)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,_),a&&a.copy(lf).addScaledVector(yc,m),y}intersectSphere(e,t){jr.subVectors(e.center,this.origin);const r=jr.dot(this.direction),a=jr.dot(jr)-r*r,l=e.radius*e.radius;if(a>l)return null;const c=Math.sqrt(l-a),d=r-c,h=r+c;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,c,d,h;const p=1/this.direction.x,x=1/this.direction.y,_=1/this.direction.z,m=this.origin;return p>=0?(r=(e.min.x-m.x)*p,a=(e.max.x-m.x)*p):(r=(e.max.x-m.x)*p,a=(e.min.x-m.x)*p),x>=0?(l=(e.min.y-m.y)*x,c=(e.max.y-m.y)*x):(l=(e.max.y-m.y)*x,c=(e.min.y-m.y)*x),r>c||l>a||((l>r||isNaN(r))&&(r=l),(c<a||isNaN(a))&&(a=c),_>=0?(d=(e.min.z-m.z)*_,h=(e.max.z-m.z)*_):(d=(e.max.z-m.z)*_,h=(e.min.z-m.z)*_),r>h||d>a)||((d>r||r!==r)&&(r=d),(h<a||a!==a)&&(a=h),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,jr)!==null}intersectTriangle(e,t,r,a,l){cf.subVectors(t,e),Mc.subVectors(r,e),uf.crossVectors(cf,Mc);let c=this.direction.dot(uf),d;if(c>0){if(a)return null;d=1}else if(c<0)d=-1,c=-c;else return null;ws.subVectors(this.origin,e);const h=d*this.direction.dot(Mc.crossVectors(ws,Mc));if(h<0)return null;const p=d*this.direction.dot(cf.cross(ws));if(p<0||h+p>c)return null;const x=-d*ws.dot(uf);return x<0?null:this.at(x/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ki extends Us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const V0=new on,sa=new vl,Sc=new xl,H0=new j,wc=new j,bc=new j,Ec=new j,df=new j,Tc=new j,G0=new j,Ac=new j;class Ze extends zn{constructor(e=new yn,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){Tc.set(0,0,0);for(let h=0,p=l.length;h<p;h++){const x=d[h],_=l[h];x!==0&&(df.fromBufferAttribute(_,e),c?Tc.addScaledVector(df,x):Tc.addScaledVector(df.sub(t),x))}t.add(Tc)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Sc.copy(r.boundingSphere),Sc.applyMatrix4(l),sa.copy(e.ray).recast(e.near),!(Sc.containsPoint(sa.origin)===!1&&(sa.intersectSphere(Sc,H0)===null||sa.origin.distanceToSquared(H0)>(e.far-e.near)**2))&&(V0.copy(l).invert(),sa.copy(e.ray).applyMatrix4(V0),!(r.boundingBox!==null&&sa.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,sa)))}_computeIntersections(e,t,r){let a;const l=this.geometry,c=this.material,d=l.index,h=l.attributes.position,p=l.attributes.uv,x=l.attributes.uv1,_=l.attributes.normal,m=l.groups,y=l.drawRange;if(d!==null)if(Array.isArray(c))for(let S=0,R=m.length;S<R;S++){const v=m[S],M=c[v.materialIndex],D=Math.max(v.start,y.start),U=Math.min(d.count,Math.min(v.start+v.count,y.start+y.count));for(let A=D,O=U;A<O;A+=3){const F=d.getX(A),V=d.getX(A+1),T=d.getX(A+2);a=Cc(this,M,e,r,p,x,_,F,V,T),a&&(a.faceIndex=Math.floor(A/3),a.face.materialIndex=v.materialIndex,t.push(a))}}else{const S=Math.max(0,y.start),R=Math.min(d.count,y.start+y.count);for(let v=S,M=R;v<M;v+=3){const D=d.getX(v),U=d.getX(v+1),A=d.getX(v+2);a=Cc(this,c,e,r,p,x,_,D,U,A),a&&(a.faceIndex=Math.floor(v/3),t.push(a))}}else if(h!==void 0)if(Array.isArray(c))for(let S=0,R=m.length;S<R;S++){const v=m[S],M=c[v.materialIndex],D=Math.max(v.start,y.start),U=Math.min(h.count,Math.min(v.start+v.count,y.start+y.count));for(let A=D,O=U;A<O;A+=3){const F=A,V=A+1,T=A+2;a=Cc(this,M,e,r,p,x,_,F,V,T),a&&(a.faceIndex=Math.floor(A/3),a.face.materialIndex=v.materialIndex,t.push(a))}}else{const S=Math.max(0,y.start),R=Math.min(h.count,y.start+y.count);for(let v=S,M=R;v<M;v+=3){const D=v,U=v+1,A=v+2;a=Cc(this,c,e,r,p,x,_,D,U,A),a&&(a.faceIndex=Math.floor(v/3),t.push(a))}}}}function Py(s,e,t,r,a,l,c,d){let h;if(e.side===Ri?h=r.intersectTriangle(c,l,a,!0,d):h=r.intersectTriangle(a,l,c,e.side===Kr,d),h===null)return null;Ac.copy(d),Ac.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Ac);return p<t.near||p>t.far?null:{distance:p,point:Ac.clone(),object:s}}function Cc(s,e,t,r,a,l,c,d,h,p){s.getVertexPosition(d,wc),s.getVertexPosition(h,bc),s.getVertexPosition(p,Ec);const x=Py(s,e,t,r,wc,bc,Ec,G0);if(x){const _=new j;ur.getBarycoord(G0,wc,bc,Ec,_),a&&(x.uv=ur.getInterpolatedAttribute(a,d,h,p,_,new Xe)),l&&(x.uv1=ur.getInterpolatedAttribute(l,d,h,p,_,new Xe)),c&&(x.normal=ur.getInterpolatedAttribute(c,d,h,p,_,new j),x.normal.dot(r.direction)>0&&x.normal.multiplyScalar(-1));const m={a:d,b:h,c:p,normal:new j,materialIndex:0};ur.getNormal(wc,bc,Ec,m.normal),x.face=m,x.barycoord=_}return x}class Ny extends ci{constructor(e=null,t=1,r=1,a,l,c,d,h,p=Jn,x=Jn,_,m){super(null,c,d,h,p,x,a,l,_,m),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ff=new j,Ly=new j,Dy=new Pt;class Yr{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=ff.subVectors(r,t).cross(Ly.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const a=e.delta(ff),l=this.normal.dot(a);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(a,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Dy.getNormalMatrix(e),a=this.coplanarPoint(ff).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const aa=new xl,Iy=new Xe(.5,.5),Rc=new j;class Hh{constructor(e=new Yr,t=new Yr,r=new Yr,a=new Yr,l=new Yr,c=new Yr){this.planes=[e,t,r,a,l,c]}set(e,t,r,a,l,c){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Er,r=!1){const a=this.planes,l=e.elements,c=l[0],d=l[1],h=l[2],p=l[3],x=l[4],_=l[5],m=l[6],y=l[7],S=l[8],R=l[9],v=l[10],M=l[11],D=l[12],U=l[13],A=l[14],O=l[15];if(a[0].setComponents(p-c,y-x,M-S,O-D).normalize(),a[1].setComponents(p+c,y+x,M+S,O+D).normalize(),a[2].setComponents(p+d,y+_,M+R,O+U).normalize(),a[3].setComponents(p-d,y-_,M-R,O-U).normalize(),r)a[4].setComponents(h,m,v,A).normalize(),a[5].setComponents(p-h,y-m,M-v,O-A).normalize();else if(a[4].setComponents(p-h,y-m,M-v,O-A).normalize(),t===Er)a[5].setComponents(p+h,y+m,M+v,O+A).normalize();else if(t===ul)a[5].setComponents(h,m,v,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),aa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),aa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(aa)}intersectsSprite(e){aa.center.set(0,0,0);const t=Iy.distanceTo(e.center);return aa.radius=.7071067811865476+t,aa.applyMatrix4(e.matrixWorld),this.intersectsSphere(aa)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(Rc.x=a.normal.x>0?e.max.x:e.min.x,Rc.y=a.normal.y>0?e.max.y:e.min.y,Rc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Rc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nu extends Us{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const iu=new j,ru=new j,W0=new on,Zo=new vl,Pc=new xl,hf=new j,X0=new j;class pf extends zn{constructor(e=new yn,t=new nu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let a=1,l=t.count;a<l;a++)iu.fromBufferAttribute(t,a-1),ru.fromBufferAttribute(t,a),r[a]=r[a-1],r[a]+=iu.distanceTo(ru);e.setAttribute("lineDistance",new Qt(r,1))}else wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Pc.copy(r.boundingSphere),Pc.applyMatrix4(a),Pc.radius+=l,e.ray.intersectsSphere(Pc)===!1)return;W0.copy(a).invert(),Zo.copy(e.ray).applyMatrix4(W0);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,p=this.isLineSegments?2:1,x=r.index,m=r.attributes.position;if(x!==null){const y=Math.max(0,c.start),S=Math.min(x.count,c.start+c.count);for(let R=y,v=S-1;R<v;R+=p){const M=x.getX(R),D=x.getX(R+1),U=Nc(this,e,Zo,h,M,D,R);U&&t.push(U)}if(this.isLineLoop){const R=x.getX(S-1),v=x.getX(y),M=Nc(this,e,Zo,h,R,v,S-1);M&&t.push(M)}}else{const y=Math.max(0,c.start),S=Math.min(m.count,c.start+c.count);for(let R=y,v=S-1;R<v;R+=p){const M=Nc(this,e,Zo,h,R,R+1,R);M&&t.push(M)}if(this.isLineLoop){const R=Nc(this,e,Zo,h,S-1,y,S-1);R&&t.push(R)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Nc(s,e,t,r,a,l,c){const d=s.geometry.attributes.position;if(iu.fromBufferAttribute(d,a),ru.fromBufferAttribute(d,l),t.distanceSqToSegment(iu,ru,hf,X0)>r)return;hf.applyMatrix4(s.matrixWorld);const p=e.ray.origin.distanceTo(hf);if(!(p<e.near||p>e.far))return{distance:p,point:X0.clone().applyMatrix4(s.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:s}}class vh extends Us{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const j0=new on,_h=new vl,Lc=new xl,Dc=new j;class Y0 extends zn{constructor(e=new yn,t=new vh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Points.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Lc.copy(r.boundingSphere),Lc.applyMatrix4(a),Lc.radius+=l,e.ray.intersectsSphere(Lc)===!1)return;j0.copy(a).invert(),_h.copy(e.ray).applyMatrix4(j0);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,p=r.index,_=r.attributes.position;if(p!==null){const m=Math.max(0,c.start),y=Math.min(p.count,c.start+c.count);for(let S=m,R=y;S<R;S++){const v=p.getX(S);Dc.fromBufferAttribute(_,v),$0(Dc,v,h,a,e,t,this)}}else{const m=Math.max(0,c.start),y=Math.min(_.count,c.start+c.count);for(let S=m,R=y;S<R;S++)Dc.fromBufferAttribute(_,S),$0(Dc,S,h,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function $0(s,e,t,r,a,l,c){const d=_h.distanceSqToPoint(s);if(d<t){const h=new j;_h.closestPointToPoint(s,h),h.applyMatrix4(r);const p=a.ray.origin.distanceTo(h);if(p<a.near||p>a.far)return;l.push({distance:p,distanceToRay:Math.sqrt(d),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class cx extends ci{constructor(e=[],t=pa,r,a,l,c,d,h,p,x){super(e,t,r,a,l,c,d,h,p,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Uy extends ci{constructor(e,t,r,a,l,c,d,h,p){super(e,t,r,a,l,c,d,h,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fo extends ci{constructor(e,t,r=Cr,a,l,c,d=Jn,h=Jn,p,x=Qr,_=1){if(x!==Qr&&x!==ha)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:e,height:t,depth:_};super(m,a,l,c,d,h,x,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Fy extends fo{constructor(e,t=Cr,r=pa,a,l,c=Jn,d=Jn,h,p=Qr){const x={width:e,height:e,depth:1},_=[x,x,x,x,x,x];super(e,e,t,r,a,l,c,d,h,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ux extends ci{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $n extends yn{constructor(e=1,t=1,r=1,a=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:c};const d=this;a=Math.floor(a),l=Math.floor(l),c=Math.floor(c);const h=[],p=[],x=[],_=[];let m=0,y=0;S("z","y","x",-1,-1,r,t,e,c,l,0),S("z","y","x",1,-1,r,t,-e,c,l,1),S("x","z","y",1,1,e,r,t,a,c,2),S("x","z","y",1,-1,e,r,-t,a,c,3),S("x","y","z",1,-1,e,t,r,a,l,4),S("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(h),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(_,2));function S(R,v,M,D,U,A,O,F,V,T,I){const Y=A/V,W=O/T,K=A/2,ae=O/2,ye=F/2,ie=V+1,fe=T+1;let te=0,J=0;const xe=new j;for(let he=0;he<fe;he++){const H=he*W-ae;for(let se=0;se<ie;se++){const Ye=se*Y-K;xe[R]=Ye*D,xe[v]=H*U,xe[M]=ye,p.push(xe.x,xe.y,xe.z),xe[R]=0,xe[v]=0,xe[M]=F>0?1:-1,x.push(xe.x,xe.y,xe.z),_.push(se/V),_.push(1-he/T),te+=1}}for(let he=0;he<T;he++)for(let H=0;H<V;H++){const se=m+H+ie*he,Ye=m+H+ie*(he+1),nt=m+(H+1)+ie*(he+1),et=m+(H+1)+ie*he;h.push(se,Ye,et),h.push(Ye,nt,et),J+=6}d.addGroup(y,J,I),y+=J,m+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ro extends yn{constructor(e=1,t=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:a},t=Math.max(3,t);const l=[],c=[],d=[],h=[],p=new j,x=new Xe;c.push(0,0,0),d.push(0,0,1),h.push(.5,.5);for(let _=0,m=3;_<=t;_++,m+=3){const y=r+_/t*a;p.x=e*Math.cos(y),p.y=e*Math.sin(y),c.push(p.x,p.y,p.z),d.push(0,0,1),x.x=(c[m]/e+1)/2,x.y=(c[m+1]/e+1)/2,h.push(x.x,x.y)}for(let _=1;_<=t;_++)l.push(_,_+1,0);this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ro(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class An extends yn{constructor(e=1,t=1,r=1,a=32,l=1,c=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:c,thetaStart:d,thetaLength:h};const p=this;a=Math.floor(a),l=Math.floor(l);const x=[],_=[],m=[],y=[];let S=0;const R=[],v=r/2;let M=0;D(),c===!1&&(e>0&&U(!0),t>0&&U(!1)),this.setIndex(x),this.setAttribute("position",new Qt(_,3)),this.setAttribute("normal",new Qt(m,3)),this.setAttribute("uv",new Qt(y,2));function D(){const A=new j,O=new j;let F=0;const V=(t-e)/r;for(let T=0;T<=l;T++){const I=[],Y=T/l,W=Y*(t-e)+e;for(let K=0;K<=a;K++){const ae=K/a,ye=ae*h+d,ie=Math.sin(ye),fe=Math.cos(ye);O.x=W*ie,O.y=-Y*r+v,O.z=W*fe,_.push(O.x,O.y,O.z),A.set(ie,V,fe).normalize(),m.push(A.x,A.y,A.z),y.push(ae,1-Y),I.push(S++)}R.push(I)}for(let T=0;T<a;T++)for(let I=0;I<l;I++){const Y=R[I][T],W=R[I+1][T],K=R[I+1][T+1],ae=R[I][T+1];(e>0||I!==0)&&(x.push(Y,W,ae),F+=3),(t>0||I!==l-1)&&(x.push(W,K,ae),F+=3)}p.addGroup(M,F,0),M+=F}function U(A){const O=S,F=new Xe,V=new j;let T=0;const I=A===!0?e:t,Y=A===!0?1:-1;for(let K=1;K<=a;K++)_.push(0,v*Y,0),m.push(0,Y,0),y.push(.5,.5),S++;const W=S;for(let K=0;K<=a;K++){const ye=K/a*h+d,ie=Math.cos(ye),fe=Math.sin(ye);V.x=I*fe,V.y=v*Y,V.z=I*ie,_.push(V.x,V.y,V.z),m.push(0,Y,0),F.x=ie*.5+.5,F.y=fe*.5*Y+.5,y.push(F.x,F.y),S++}for(let K=0;K<a;K++){const ae=O+K,ye=W+K;A===!0?x.push(ye,ye+1,ae):x.push(ye+1,ye,ae),T+=3}p.addGroup(M,T,A===!0?1:2),M+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sr extends An{constructor(e=1,t=1,r=32,a=1,l=!1,c=0,d=Math.PI*2){super(0,e,t,r,a,l,c,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:d}}static fromJSON(e){return new Sr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gh extends yn{constructor(e=[],t=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:a};const l=[],c=[];d(a),p(r),x(),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(l.slice(),3)),this.setAttribute("uv",new Qt(c,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function d(D){const U=new j,A=new j,O=new j;for(let F=0;F<t.length;F+=3)y(t[F+0],U),y(t[F+1],A),y(t[F+2],O),h(U,A,O,D)}function h(D,U,A,O){const F=O+1,V=[];for(let T=0;T<=F;T++){V[T]=[];const I=D.clone().lerp(A,T/F),Y=U.clone().lerp(A,T/F),W=F-T;for(let K=0;K<=W;K++)K===0&&T===F?V[T][K]=I:V[T][K]=I.clone().lerp(Y,K/W)}for(let T=0;T<F;T++)for(let I=0;I<2*(F-T)-1;I++){const Y=Math.floor(I/2);I%2===0?(m(V[T][Y+1]),m(V[T+1][Y]),m(V[T][Y])):(m(V[T][Y+1]),m(V[T+1][Y+1]),m(V[T+1][Y]))}}function p(D){const U=new j;for(let A=0;A<l.length;A+=3)U.x=l[A+0],U.y=l[A+1],U.z=l[A+2],U.normalize().multiplyScalar(D),l[A+0]=U.x,l[A+1]=U.y,l[A+2]=U.z}function x(){const D=new j;for(let U=0;U<l.length;U+=3){D.x=l[U+0],D.y=l[U+1],D.z=l[U+2];const A=v(D)/2/Math.PI+.5,O=M(D)/Math.PI+.5;c.push(A,1-O)}S(),_()}function _(){for(let D=0;D<c.length;D+=6){const U=c[D+0],A=c[D+2],O=c[D+4],F=Math.max(U,A,O),V=Math.min(U,A,O);F>.9&&V<.1&&(U<.2&&(c[D+0]+=1),A<.2&&(c[D+2]+=1),O<.2&&(c[D+4]+=1))}}function m(D){l.push(D.x,D.y,D.z)}function y(D,U){const A=D*3;U.x=e[A+0],U.y=e[A+1],U.z=e[A+2]}function S(){const D=new j,U=new j,A=new j,O=new j,F=new Xe,V=new Xe,T=new Xe;for(let I=0,Y=0;I<l.length;I+=9,Y+=6){D.set(l[I+0],l[I+1],l[I+2]),U.set(l[I+3],l[I+4],l[I+5]),A.set(l[I+6],l[I+7],l[I+8]),F.set(c[Y+0],c[Y+1]),V.set(c[Y+2],c[Y+3]),T.set(c[Y+4],c[Y+5]),O.copy(D).add(U).add(A).divideScalar(3);const W=v(O);R(F,Y+0,D,W),R(V,Y+2,U,W),R(T,Y+4,A,W)}}function R(D,U,A,O){O<0&&D.x===1&&(c[U]=D.x-1),A.x===0&&A.z===0&&(c[U]=O/2/Math.PI+.5)}function v(D){return Math.atan2(D.z,-D.x)}function M(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gh(e.vertices,e.indices,e.radius,e.detail)}}class Ts extends Gh{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,a=1/r,l=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],c=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(l,c,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ts(e.radius,e.detail)}}class Nr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){wt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,a=this.getPoint(0),l=0;t.push(0);for(let c=1;c<=e;c++)r=this.getPoint(c/e),l+=r.distanceTo(a),t.push(l),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const r=this.getLengths();let a=0;const l=r.length;let c;t?c=t:c=e*r[l-1];let d=0,h=l-1,p;for(;d<=h;)if(a=Math.floor(d+(h-d)/2),p=r[a]-c,p<0)d=a+1;else if(p>0)h=a-1;else{h=a;break}if(a=h,r[a]===c)return a/(l-1);const x=r[a],m=r[a+1]-x,y=(c-x)/m;return(a+y)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const c=this.getPoint(a),d=this.getPoint(l),h=t||(c.isVector2?new Xe:new j);return h.copy(d).sub(c).normalize(),h}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){const r=new j,a=[],l=[],c=[],d=new j,h=new on;for(let y=0;y<=e;y++){const S=y/e;a[y]=this.getTangentAt(S,new j)}l[0]=new j,c[0]=new j;let p=Number.MAX_VALUE;const x=Math.abs(a[0].x),_=Math.abs(a[0].y),m=Math.abs(a[0].z);x<=p&&(p=x,r.set(1,0,0)),_<=p&&(p=_,r.set(0,1,0)),m<=p&&r.set(0,0,1),d.crossVectors(a[0],r).normalize(),l[0].crossVectors(a[0],d),c[0].crossVectors(a[0],l[0]);for(let y=1;y<=e;y++){if(l[y]=l[y-1].clone(),c[y]=c[y-1].clone(),d.crossVectors(a[y-1],a[y]),d.length()>Number.EPSILON){d.normalize();const S=Math.acos(It(a[y-1].dot(a[y]),-1,1));l[y].applyMatrix4(h.makeRotationAxis(d,S))}c[y].crossVectors(a[y],l[y])}if(t===!0){let y=Math.acos(It(l[0].dot(l[e]),-1,1));y/=e,a[0].dot(d.crossVectors(l[0],l[e]))>0&&(y=-y);for(let S=1;S<=e;S++)l[S].applyMatrix4(h.makeRotationAxis(a[S],y*S)),c[S].crossVectors(a[S],l[S])}return{tangents:a,normals:l,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Wh extends Nr{constructor(e=0,t=0,r=1,a=1,l=0,c=Math.PI*2,d=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=a,this.aStartAngle=l,this.aEndAngle=c,this.aClockwise=d,this.aRotation=h}getPoint(e,t=new Xe){const r=t,a=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const c=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=a;for(;l>a;)l-=a;l<Number.EPSILON&&(c?l=0:l=a),this.aClockwise===!0&&!c&&(l===a?l=-a:l=l-a);const d=this.aStartAngle+e*l;let h=this.aX+this.xRadius*Math.cos(d),p=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const x=Math.cos(this.aRotation),_=Math.sin(this.aRotation),m=h-this.aX,y=p-this.aY;h=m*x-y*_+this.aX,p=m*_+y*x+this.aY}return r.set(h,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Oy extends Wh{constructor(e,t,r,a,l,c){super(e,t,r,r,a,l,c),this.isArcCurve=!0,this.type="ArcCurve"}}function Xh(){let s=0,e=0,t=0,r=0;function a(l,c,d,h){s=l,e=d,t=-3*l+3*c-2*d-h,r=2*l-2*c+d+h}return{initCatmullRom:function(l,c,d,h,p){a(c,d,p*(d-l),p*(h-c))},initNonuniformCatmullRom:function(l,c,d,h,p,x,_){let m=(c-l)/p-(d-l)/(p+x)+(d-c)/x,y=(d-c)/x-(h-c)/(x+_)+(h-d)/_;m*=x,y*=x,a(c,d,m,y)},calc:function(l){const c=l*l,d=c*l;return s+e*l+t*c+r*d}}}const q0=new j,Z0=new j,mf=new Xh,gf=new Xh,xf=new Xh;class ky extends Nr{constructor(e=[],t=!1,r="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=a}getPoint(e,t=new j){const r=t,a=this.points,l=a.length,c=(l-(this.closed?0:1))*e;let d=Math.floor(c),h=c-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/l)+1)*l:h===0&&d===l-1&&(d=l-2,h=1);let p,x;this.closed||d>0?p=a[(d-1)%l]:(Z0.subVectors(a[0],a[1]).add(a[0]),p=Z0);const _=a[d%l],m=a[(d+1)%l];if(this.closed||d+2<l?x=a[(d+2)%l]:(q0.subVectors(a[l-1],a[l-2]).add(a[l-1]),x=q0),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let S=Math.pow(p.distanceToSquared(_),y),R=Math.pow(_.distanceToSquared(m),y),v=Math.pow(m.distanceToSquared(x),y);R<1e-4&&(R=1),S<1e-4&&(S=R),v<1e-4&&(v=R),mf.initNonuniformCatmullRom(p.x,_.x,m.x,x.x,S,R,v),gf.initNonuniformCatmullRom(p.y,_.y,m.y,x.y,S,R,v),xf.initNonuniformCatmullRom(p.z,_.z,m.z,x.z,S,R,v)}else this.curveType==="catmullrom"&&(mf.initCatmullRom(p.x,_.x,m.x,x.x,this.tension),gf.initCatmullRom(p.y,_.y,m.y,x.y,this.tension),xf.initCatmullRom(p.z,_.z,m.z,x.z,this.tension));return r.set(mf.calc(h),gf.calc(h),xf.calc(h)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new j().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function K0(s,e,t,r,a){const l=(r-e)*.5,c=(a-t)*.5,d=s*s,h=s*d;return(2*t-2*r+l+c)*h+(-3*t+3*r-2*l-c)*d+l*s+t}function zy(s,e){const t=1-s;return t*t*e}function By(s,e){return 2*(1-s)*s*e}function Vy(s,e){return s*s*e}function rl(s,e,t,r){return zy(s,e)+By(s,t)+Vy(s,r)}function Hy(s,e){const t=1-s;return t*t*t*e}function Gy(s,e){const t=1-s;return 3*t*t*s*e}function Wy(s,e){return 3*(1-s)*s*s*e}function Xy(s,e){return s*s*s*e}function sl(s,e,t,r,a){return Hy(s,e)+Gy(s,t)+Wy(s,r)+Xy(s,a)}class dx extends Nr{constructor(e=new Xe,t=new Xe,r=new Xe,a=new Xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new Xe){const r=t,a=this.v0,l=this.v1,c=this.v2,d=this.v3;return r.set(sl(e,a.x,l.x,c.x,d.x),sl(e,a.y,l.y,c.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jy extends Nr{constructor(e=new j,t=new j,r=new j,a=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new j){const r=t,a=this.v0,l=this.v1,c=this.v2,d=this.v3;return r.set(sl(e,a.x,l.x,c.x,d.x),sl(e,a.y,l.y,c.y,d.y),sl(e,a.z,l.z,c.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fx extends Nr{constructor(e=new Xe,t=new Xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Xe){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yy extends Nr{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hx extends Nr{constructor(e=new Xe,t=new Xe,r=new Xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Xe){const r=t,a=this.v0,l=this.v1,c=this.v2;return r.set(rl(e,a.x,l.x,c.x),rl(e,a.y,l.y,c.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yh extends Nr{constructor(e=new j,t=new j,r=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new j){const r=t,a=this.v0,l=this.v1,c=this.v2;return r.set(rl(e,a.x,l.x,c.x),rl(e,a.y,l.y,c.y),rl(e,a.z,l.z,c.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class px extends Nr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Xe){const r=t,a=this.points,l=(a.length-1)*e,c=Math.floor(l),d=l-c,h=a[c===0?c:c-1],p=a[c],x=a[c>a.length-2?a.length-1:c+1],_=a[c>a.length-3?a.length-1:c+2];return r.set(K0(d,h.x,p.x,x.x,_.x),K0(d,h.y,p.y,x.y,_.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new Xe().fromArray(a))}return this}}var J0=Object.freeze({__proto__:null,ArcCurve:Oy,CatmullRomCurve3:ky,CubicBezierCurve:dx,CubicBezierCurve3:jy,EllipseCurve:Wh,LineCurve:fx,LineCurve3:Yy,QuadraticBezierCurve:hx,QuadraticBezierCurve3:yh,SplineCurve:px});class $y extends Nr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new J0[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),a=this.getCurveLengths();let l=0;for(;l<a.length;){if(a[l]>=r){const c=a[l]-r,d=this.curves[l],h=d.getLength(),p=h===0?0:1-c/h;return d.getPointAt(p,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,a=this.curves.length;r<a;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let a=0,l=this.curves;a<l.length;a++){const c=l[a],d=c.isEllipseCurve?e*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?e*c.points.length:e,h=c.getPoints(d);for(let p=0;p<h.length;p++){const x=h[p];r&&r.equals(x)||(t.push(x),r=x)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const a=e.curves[t];this.curves.push(new J0[a.type]().fromJSON(a))}return this}}class Q0 extends $y{constructor(e){super(),this.type="Path",this.currentPoint=new Xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new fx(this.currentPoint.clone(),new Xe(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,a){const l=new hx(this.currentPoint.clone(),new Xe(e,t),new Xe(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}bezierCurveTo(e,t,r,a,l,c){const d=new dx(this.currentPoint.clone(),new Xe(e,t),new Xe(r,a),new Xe(l,c));return this.curves.push(d),this.currentPoint.set(l,c),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new px(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,a,l,c){const d=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+d,t+h,r,a,l,c),this}absarc(e,t,r,a,l,c){return this.absellipse(e,t,r,r,a,l,c),this}ellipse(e,t,r,a,l,c,d,h){const p=this.currentPoint.x,x=this.currentPoint.y;return this.absellipse(e+p,t+x,r,a,l,c,d,h),this}absellipse(e,t,r,a,l,c,d,h){const p=new Wh(e,t,r,a,l,c,d,h);if(this.curves.length>0){const _=p.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(p);const x=p.getPoint(1);return this.currentPoint.copy(x),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class mx extends Q0{constructor(e){super(e),this.uuid=xa(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let r=0,a=this.holes.length;r<a;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){const a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const a=e.holes[t];this.holes.push(new Q0().fromJSON(a))}return this}}function qy(s,e,t=2){const r=e&&e.length,a=r?e[0]*t:s.length;let l=gx(s,0,a,t,!0);const c=[];if(!l||l.next===l.prev)return c;let d,h,p;if(r&&(l=e1(s,e,l,t)),s.length>80*t){d=s[0],h=s[1];let x=d,_=h;for(let m=t;m<a;m+=t){const y=s[m],S=s[m+1];y<d&&(d=y),S<h&&(h=S),y>x&&(x=y),S>_&&(_=S)}p=Math.max(x-d,_-h),p=p!==0?32767/p:0}return fl(l,c,t,d,h,p,0),c}function gx(s,e,t,r,a){let l;if(a===d1(s,e,t,r)>0)for(let c=e;c<t;c+=r)l=eg(c/r|0,s[c],s[c+1],l);else for(let c=t-r;c>=e;c-=r)l=eg(c/r|0,s[c],s[c+1],l);return l&&ho(l,l.next)&&(pl(l),l=l.next),l}function ga(s,e){if(!s)return s;e||(e=s);let t=s,r;do if(r=!1,!t.steiner&&(ho(t,t.next)||Sn(t.prev,t,t.next)===0)){if(pl(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function fl(s,e,t,r,a,l,c){if(!s)return;!c&&l&&s1(s,r,a,l);let d=s;for(;s.prev!==s.next;){const h=s.prev,p=s.next;if(l?Ky(s,r,a,l):Zy(s)){e.push(h.i,s.i,p.i),pl(s),s=p.next,d=p.next;continue}if(s=p,s===d){c?c===1?(s=Jy(ga(s),e),fl(s,e,t,r,a,l,2)):c===2&&Qy(s,e,t,r,a,l):fl(ga(s),e,t,r,a,l,1);break}}}function Zy(s){const e=s.prev,t=s,r=s.next;if(Sn(e,t,r)>=0)return!1;const a=e.x,l=t.x,c=r.x,d=e.y,h=t.y,p=r.y,x=Math.min(a,l,c),_=Math.min(d,h,p),m=Math.max(a,l,c),y=Math.max(d,h,p);let S=r.next;for(;S!==e;){if(S.x>=x&&S.x<=m&&S.y>=_&&S.y<=y&&el(a,d,l,h,c,p,S.x,S.y)&&Sn(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function Ky(s,e,t,r){const a=s.prev,l=s,c=s.next;if(Sn(a,l,c)>=0)return!1;const d=a.x,h=l.x,p=c.x,x=a.y,_=l.y,m=c.y,y=Math.min(d,h,p),S=Math.min(x,_,m),R=Math.max(d,h,p),v=Math.max(x,_,m),M=Mh(y,S,e,t,r),D=Mh(R,v,e,t,r);let U=s.prevZ,A=s.nextZ;for(;U&&U.z>=M&&A&&A.z<=D;){if(U.x>=y&&U.x<=R&&U.y>=S&&U.y<=v&&U!==a&&U!==c&&el(d,x,h,_,p,m,U.x,U.y)&&Sn(U.prev,U,U.next)>=0||(U=U.prevZ,A.x>=y&&A.x<=R&&A.y>=S&&A.y<=v&&A!==a&&A!==c&&el(d,x,h,_,p,m,A.x,A.y)&&Sn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;U&&U.z>=M;){if(U.x>=y&&U.x<=R&&U.y>=S&&U.y<=v&&U!==a&&U!==c&&el(d,x,h,_,p,m,U.x,U.y)&&Sn(U.prev,U,U.next)>=0)return!1;U=U.prevZ}for(;A&&A.z<=D;){if(A.x>=y&&A.x<=R&&A.y>=S&&A.y<=v&&A!==a&&A!==c&&el(d,x,h,_,p,m,A.x,A.y)&&Sn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function Jy(s,e){let t=s;do{const r=t.prev,a=t.next.next;!ho(r,a)&&vx(r,t,t.next,a)&&hl(r,a)&&hl(a,r)&&(e.push(r.i,t.i,a.i),pl(t),pl(t.next),t=s=a),t=t.next}while(t!==s);return ga(t)}function Qy(s,e,t,r,a,l){let c=s;do{let d=c.next.next;for(;d!==c.prev;){if(c.i!==d.i&&l1(c,d)){let h=_x(c,d);c=ga(c,c.next),h=ga(h,h.next),fl(c,e,t,r,a,l,0),fl(h,e,t,r,a,l,0);return}d=d.next}c=c.next}while(c!==s)}function e1(s,e,t,r){const a=[];for(let l=0,c=e.length;l<c;l++){const d=e[l]*r,h=l<c-1?e[l+1]*r:s.length,p=gx(s,d,h,r,!1);p===p.next&&(p.steiner=!0),a.push(o1(p))}a.sort(t1);for(let l=0;l<a.length;l++)t=n1(a[l],t);return t}function t1(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const r=(s.next.y-s.y)/(s.next.x-s.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=r-a}return t}function n1(s,e){const t=i1(s,e);if(!t)return e;const r=_x(t,s);return ga(r,r.next),ga(t,t.next)}function i1(s,e){let t=e;const r=s.x,a=s.y;let l=-1/0,c;if(ho(s,t))return t;do{if(ho(s,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const _=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=r&&_>l&&(l=_,c=t.x<t.next.x?t:t.next,_===r))return c}t=t.next}while(t!==e);if(!c)return null;const d=c,h=c.x,p=c.y;let x=1/0;t=c;do{if(r>=t.x&&t.x>=h&&r!==t.x&&xx(a<p?r:l,a,h,p,a<p?l:r,a,t.x,t.y)){const _=Math.abs(a-t.y)/(r-t.x);hl(t,s)&&(_<x||_===x&&(t.x>c.x||t.x===c.x&&r1(c,t)))&&(c=t,x=_)}t=t.next}while(t!==d);return c}function r1(s,e){return Sn(s.prev,s,e.prev)<0&&Sn(e.next,s,s.next)<0}function s1(s,e,t,r){let a=s;do a.z===0&&(a.z=Mh(a.x,a.y,e,t,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==s);a.prevZ.nextZ=null,a.prevZ=null,a1(a)}function a1(s){let e,t=1;do{let r=s,a;s=null;let l=null;for(e=0;r;){e++;let c=r,d=0;for(let p=0;p<t&&(d++,c=c.nextZ,!!c);p++);let h=t;for(;d>0||h>0&&c;)d!==0&&(h===0||!c||r.z<=c.z)?(a=r,r=r.nextZ,d--):(a=c,c=c.nextZ,h--),l?l.nextZ=a:s=a,a.prevZ=l,l=a;r=c}l.nextZ=null,t*=2}while(e>1);return s}function Mh(s,e,t,r,a){return s=(s-t)*a|0,e=(e-r)*a|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function o1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function xx(s,e,t,r,a,l,c,d){return(a-c)*(e-d)>=(s-c)*(l-d)&&(s-c)*(r-d)>=(t-c)*(e-d)&&(t-c)*(l-d)>=(a-c)*(r-d)}function el(s,e,t,r,a,l,c,d){return!(s===c&&e===d)&&xx(s,e,t,r,a,l,c,d)}function l1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!c1(s,e)&&(hl(s,e)&&hl(e,s)&&u1(s,e)&&(Sn(s.prev,s,e.prev)||Sn(s,e.prev,e))||ho(s,e)&&Sn(s.prev,s,s.next)>0&&Sn(e.prev,e,e.next)>0)}function Sn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ho(s,e){return s.x===e.x&&s.y===e.y}function vx(s,e,t,r){const a=Uc(Sn(s,e,t)),l=Uc(Sn(s,e,r)),c=Uc(Sn(t,r,s)),d=Uc(Sn(t,r,e));return!!(a!==l&&c!==d||a===0&&Ic(s,t,e)||l===0&&Ic(s,r,e)||c===0&&Ic(t,s,r)||d===0&&Ic(t,e,r))}function Ic(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Uc(s){return s>0?1:s<0?-1:0}function c1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&vx(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function hl(s,e){return Sn(s.prev,s,s.next)<0?Sn(s,e,s.next)>=0&&Sn(s,s.prev,e)>=0:Sn(s,e,s.prev)<0||Sn(s,s.next,e)<0}function u1(s,e){let t=s,r=!1;const a=(s.x+e.x)/2,l=(s.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&a<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==s);return r}function _x(s,e){const t=Sh(s.i,s.x,s.y),r=Sh(e.i,e.x,e.y),a=s.next,l=e.prev;return s.next=e,e.prev=s,t.next=a,a.prev=t,r.next=t,t.prev=r,l.next=r,r.prev=l,r}function eg(s,e,t,r){const a=Sh(s,e,t);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function pl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Sh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function d1(s,e,t,r){let a=0;for(let l=e,c=t-r;l<t;l+=r)a+=(s[c]-s[l])*(s[l+1]+s[c+1]),c=l;return a}class f1{static triangulate(e,t,r=2){return qy(e,t,r)}}class al{static area(e){const t=e.length;let r=0;for(let a=t-1,l=0;l<t;a=l++)r+=e[a].x*e[l].y-e[l].x*e[a].y;return r*.5}static isClockWise(e){return al.area(e)<0}static triangulateShape(e,t){const r=[],a=[],l=[];tg(e),ng(r,e);let c=e.length;t.forEach(tg);for(let h=0;h<t.length;h++)a.push(c),c+=t[h].length,ng(r,t[h]);const d=f1.triangulate(r,a);for(let h=0;h<d.length;h+=3)l.push(d.slice(h,h+3));return l}}function tg(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ng(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Cs extends yn{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,c=t/2,d=Math.floor(r),h=Math.floor(a),p=d+1,x=h+1,_=e/d,m=t/h,y=[],S=[],R=[],v=[];for(let M=0;M<x;M++){const D=M*m-c;for(let U=0;U<p;U++){const A=U*_-l;S.push(A,-D,0),R.push(0,0,1),v.push(U/d),v.push(1-M/h)}}for(let M=0;M<h;M++)for(let D=0;D<d;D++){const U=D+p*M,A=D+p*(M+1),O=D+1+p*(M+1),F=D+1+p*M;y.push(U,A,F),y.push(A,O,F)}this.setIndex(y),this.setAttribute("position",new Qt(S,3)),this.setAttribute("normal",new Qt(R,3)),this.setAttribute("uv",new Qt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.width,e.height,e.widthSegments,e.heightSegments)}}class jh extends yn{constructor(e=.5,t=1,r=32,a=1,l=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:a,thetaStart:l,thetaLength:c},r=Math.max(3,r),a=Math.max(1,a);const d=[],h=[],p=[],x=[];let _=e;const m=(t-e)/a,y=new j,S=new Xe;for(let R=0;R<=a;R++){for(let v=0;v<=r;v++){const M=l+v/r*c;y.x=_*Math.cos(M),y.y=_*Math.sin(M),h.push(y.x,y.y,y.z),p.push(0,0,1),S.x=(y.x/t+1)/2,S.y=(y.y/t+1)/2,x.push(S.x,S.y)}_+=m}for(let R=0;R<a;R++){const v=R*(r+1);for(let M=0;M<r;M++){const D=M+v,U=D,A=D+r+1,O=D+r+2,F=D+1;d.push(U,A,F),d.push(A,O,F)}}this.setIndex(d),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ol extends yn{constructor(e=new mx([new Xe(0,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const r=[],a=[],l=[],c=[];let d=0,h=0;if(Array.isArray(e)===!1)p(e);else for(let x=0;x<e.length;x++)p(e[x]),this.addGroup(d,h,x),d+=h,h=0;this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2));function p(x){const _=a.length/3,m=x.extractPoints(t);let y=m.shape;const S=m.holes;al.isClockWise(y)===!1&&(y=y.reverse());for(let v=0,M=S.length;v<M;v++){const D=S[v];al.isClockWise(D)===!0&&(S[v]=D.reverse())}const R=al.triangulateShape(y,S);for(let v=0,M=S.length;v<M;v++){const D=S[v];y=y.concat(D)}for(let v=0,M=y.length;v<M;v++){const D=y[v];a.push(D.x,D.y,0),l.push(0,0,1),c.push(D.x,D.y)}for(let v=0,M=R.length;v<M;v++){const D=R[v],U=D[0]+_,A=D[1]+_,O=D[2]+_;r.push(U,A,O),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return h1(t,e)}static fromJSON(e,t){const r=[];for(let a=0,l=e.shapes.length;a<l;a++){const c=t[e.shapes[a]];r.push(c)}return new ol(r,e.curveSegments)}}function h1(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,r=s.length;t<r;t++){const a=s[t];e.shapes.push(a.uuid)}else e.shapes.push(s.uuid);return e}class ca extends yn{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,c=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:c,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(c+d,Math.PI);let p=0;const x=[],_=new j,m=new j,y=[],S=[],R=[],v=[];for(let M=0;M<=r;M++){const D=[],U=M/r,A=c+U*d,O=e*Math.cos(A),F=Math.sqrt(e*e-O*O);let V=0;M===0&&c===0?V=.5/t:M===r&&h===Math.PI&&(V=-.5/t);for(let T=0;T<=t;T++){const I=T/t,Y=a+I*l;_.x=-F*Math.cos(Y),_.y=O,_.z=F*Math.sin(Y),S.push(_.x,_.y,_.z),m.copy(_).normalize(),R.push(m.x,m.y,m.z),v.push(I+V,1-U),D.push(p++)}x.push(D)}for(let M=0;M<r;M++)for(let D=0;D<t;D++){const U=x[M][D+1],A=x[M][D],O=x[M+1][D],F=x[M+1][D+1];(M!==0||c>0)&&y.push(U,A,F),(M!==r-1||h<Math.PI)&&y.push(A,O,F)}this.setIndex(y),this.setAttribute("position",new Qt(S,3)),this.setAttribute("normal",new Qt(R,3)),this.setAttribute("uv",new Qt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ca(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function po(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];if(ig(a))a.isRenderTargetTexture?(wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone();else if(Array.isArray(a))if(ig(a[0])){const l=[];for(let c=0,d=a.length;c<d;c++)l[c]=a[c].clone();e[t][r]=l}else e[t][r]=a.slice();else e[t][r]=a}}return e}function gi(s){const e={};for(let t=0;t<s.length;t++){const r=po(s[t]);for(const a in r)e[a]=r[a]}return e}function ig(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function p1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function yx(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}const m1={clone:po,merge:gi};var g1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rr extends Us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g1,this.fragmentShader=x1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=po(e.uniforms),this.uniformsGroups=p1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const c=this.uniforms[a].value;c&&c.isTexture?t.uniforms[a]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[a]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[a]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[a]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[a]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[a]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[a]={type:"m4",value:c.toArray()}:t.uniforms[a]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const a=e.uniforms[r];switch(this.uniforms[r]={},a.type){case"t":this.uniforms[r].value=t[a.value]||null;break;case"c":this.uniforms[r].value=new Tt().setHex(a.value);break;case"v2":this.uniforms[r].value=new Xe().fromArray(a.value);break;case"v3":this.uniforms[r].value=new j().fromArray(a.value);break;case"v4":this.uniforms[r].value=new Mn().fromArray(a.value);break;case"m3":this.uniforms[r].value=new Pt().fromArray(a.value);break;case"m4":this.uniforms[r].value=new on().fromArray(a.value);break;default:this.uniforms[r].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class v1 extends Rr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Fc extends Us{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Tt(16777215),this.specular=new Tt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=lu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rg extends Us{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=lu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _1 extends Us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=k_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class y1 extends Us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class M1 extends nu{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class uu extends zn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class S1 extends uu{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const vf=new on,sg=new j,ag=new j;class Mx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=Bi,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hh,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new Mn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;sg.setFromMatrixPosition(e.matrixWorld),t.position.copy(sg),ag.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ag),t.updateMatrixWorld(),vf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vf,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===ul||t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Oc=new j,kc=new Ds,yr=new j;class Sx extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Er,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oc,kc,yr),yr.x===1&&yr.y===1&&yr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,kc,yr.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(Oc,kc,yr),yr.x===1&&yr.y===1&&yr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,kc,yr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const bs=new j,og=new Xe,lg=new Xe;class zi extends Sx{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=dl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dl*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,og,lg),t.subVectors(lg,og)}setViewOffset(e,t,r,a,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(nl*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,p=c.fullHeight;l+=c.offsetX*a/h,t-=c.offsetY*r/p,a*=c.width/h,r*=c.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class w1 extends Mx{constructor(){super(new zi(90,1,.5,500)),this.isPointLightShadow=!0}}class cg extends uu{constructor(e,t,r=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=a,this.shadow=new w1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Yh extends Sx{constructor(e=-1,t=1,r=1,a=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,c=r+e,d=a+t,h=a-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,c=l+p*this.view.width,d-=x*this.view.offsetY,h=d-x*this.view.height}this.projectionMatrix.makeOrthographic(l,c,d,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class b1 extends Mx{constructor(){super(new Yh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class E1 extends uu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new b1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class T1 extends uu{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const eo=-90,to=1;class A1 extends zn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new zi(eo,to,e,t);a.layers=this.layers,this.add(a);const l=new zi(eo,to,e,t);l.layers=this.layers,this.add(l);const c=new zi(eo,to,e,t);c.layers=this.layers,this.add(c);const d=new zi(eo,to,e,t);d.layers=this.layers,this.add(d);const h=new zi(eo,to,e,t);h.layers=this.layers,this.add(h);const p=new zi(eo,to,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,c,d,h]=t;for(const p of t)this.remove(p);if(e===Er)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ul)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,d,h,p,x]=this.children,_=e.getRenderTarget(),m=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;const R=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(r,0,a),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,a),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(r,2,a),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,3,a),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(r,4,a),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.generateMipmaps=R,e.setRenderTarget(r,5,a),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,x),e.setRenderTarget(_,m,y),e.xr.enabled=S,r.texture.needsPMREMUpdate=!0}}class C1 extends zi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const ug=new on;class R1{constructor(e,t,r=0,a=1/0){this.ray=new vl(e,t),this.near=r,this.far=a,this.camera=null,this.layers=new Bh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ug.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ug),this}intersectObject(e,t=!0,r=[]){return wh(e,this,r,t),r.sort(dg),r}intersectObjects(e,t=!0,r=[]){for(let a=0,l=e.length;a<l;a++)wh(e[a],this,r,t);return r.sort(dg),r}}function dg(s,e){return s.distance-e.distance}function wh(s,e,t,r){let a=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(a=!1),a===!0&&r===!0){const l=s.children;for(let c=0,d=l.length;c<d;c++)wh(l[c],e,t,!0)}}class fg{constructor(e=1,t=0,r=0){this.radius=e,this.phi=t,this.theta=r}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=It(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(It(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const ep=class ep{constructor(e,t,r,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let r=0;r<4;r++)this.elements[r]=e[r+t];return this}set(e,t,r,a){const l=this.elements;return l[0]=e,l[2]=t,l[1]=r,l[3]=a,this}};ep.prototype.isMatrix2=!0;let hg=ep;class P1 extends Is{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){wt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function pg(s,e,t,r){const a=N1(r);switch(t){case tx:return s*e;case ix:return s*e/a.components*a.byteLength;case Dh:return s*e/a.components*a.byteLength;case ma:return s*e*2/a.components*a.byteLength;case Ih:return s*e*2/a.components*a.byteLength;case nx:return s*e*3/a.components*a.byteLength;case dr:return s*e*4/a.components*a.byteLength;case Uh:return s*e*4/a.components*a.byteLength;case Xc:case jc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yc:case $c:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gf:case Xf:return Math.max(s,16)*Math.max(e,8)/4;case Hf:case Wf:return Math.max(s,8)*Math.max(e,8)/2;case jf:case Yf:case qf:case Zf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $f:case Zc:case Kf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qf:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case eh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case th:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case nh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ih:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case rh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case sh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ah:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case oh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case lh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ch:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case uh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case dh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case fh:case hh:case ph:return Math.ceil(s/4)*Math.ceil(e/4)*16;case mh:case gh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Kc:case xh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N1(s){switch(s){case Bi:case Kg:return{byteLength:1,components:1};case ll:case Jg:case Jr:return{byteLength:2,components:1};case Nh:case Lh:return{byteLength:2,components:4};case Cr:case Ph:case br:return{byteLength:4,components:1};case Qg:case ex:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ch}}));typeof window<"u"&&(window.__THREE__?wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ch);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wx(){let s=null,e=!1,t=null,r=null;function a(l,c){t(l,c),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function L1(s){const e=new WeakMap;function t(d,h){const p=d.array,x=d.usage,_=p.byteLength,m=s.createBuffer();s.bindBuffer(h,m),s.bufferData(h,p,x),d.onUploadCallback();let y;if(p instanceof Float32Array)y=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=s.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=s.SHORT;else if(p instanceof Uint32Array)y=s.UNSIGNED_INT;else if(p instanceof Int32Array)y=s.INT;else if(p instanceof Int8Array)y=s.BYTE;else if(p instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:m,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:_}}function r(d,h,p){const x=h.array,_=h.updateRanges;if(s.bindBuffer(p,d),_.length===0)s.bufferSubData(p,0,x);else{_.sort((y,S)=>y.start-S.start);let m=0;for(let y=1;y<_.length;y++){const S=_[m],R=_[y];R.start<=S.start+S.count+1?S.count=Math.max(S.count,R.start+R.count-S.start):(++m,_[m]=R)}_.length=m+1;for(let y=0,S=_.length;y<S;y++){const R=_[y];s.bufferSubData(p,R.start*x.BYTES_PER_ELEMENT,x,R.start,R.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function c(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const x=e.get(d);(!x||x.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,h));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,h),p.version=d.version}}return{get:a,remove:l,update:c}}var D1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I1=`#ifdef USE_ALPHAHASH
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
#endif`,U1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z1=`#ifdef USE_AOMAP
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
#endif`,B1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V1=`#ifdef USE_BATCHING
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
#endif`,H1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j1=`#ifdef USE_IRIDESCENCE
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
#endif`,Y1=`#ifdef USE_BUMPMAP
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
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nM=`#define PI 3.141592653589793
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
} // validated`,iM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rM=`vec3 transformedNormal = objectNormal;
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
#endif`,sM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,aM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cM="gl_FragColor = linearToOutputTexel( gl_FragColor );",uM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dM=`#ifdef USE_ENVMAP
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
#endif`,fM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,hM=`#ifdef USE_ENVMAP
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
#endif`,pM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mM=`#ifdef USE_ENVMAP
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
#endif`,gM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_M=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yM=`#ifdef USE_GRADIENTMAP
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
}`,MM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,SM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,EM=`#ifdef USE_ENVMAP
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
#endif`,TM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,AM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,CM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,RM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,PM=`PhysicalMaterial material;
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
#endif`,NM=`uniform sampler2D dfgLUT;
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
}`,LM=`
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
#endif`,DM=`#if defined( RE_IndirectDiffuse )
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
#endif`,IM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,UM=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,FM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,OM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,VM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,HM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,GM=`#if defined( USE_POINTS_UV )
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
#endif`,WM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,XM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,YM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$M=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qM=`#ifdef USE_MORPHTARGETS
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
#endif`,ZM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,JM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,QM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nS=`#ifdef USE_NORMALMAP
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
#endif`,iS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,oS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vS=`float getShadowMask() {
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
}`,_S=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yS=`#ifdef USE_SKINNING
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
#endif`,MS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,SS=`#ifdef USE_SKINNING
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
#endif`,wS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ES=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,AS=`#ifdef USE_TRANSMISSION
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
#endif`,CS=`#ifdef USE_TRANSMISSION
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
#endif`,RS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const DS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IS=`uniform sampler2D t2D;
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
}`,US=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zS=`#include <common>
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
}`,BS=`#if DEPTH_PACKING == 3200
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
}`,VS=`#define DISTANCE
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
}`,HS=`#define DISTANCE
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
}`,GS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XS=`uniform float scale;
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
}`,jS=`uniform vec3 diffuse;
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
}`,YS=`#include <common>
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
}`,$S=`uniform vec3 diffuse;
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
}`,qS=`#define LAMBERT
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
}`,ZS=`#define LAMBERT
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
}`,KS=`#define MATCAP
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
}`,JS=`#define MATCAP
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
}`,QS=`#define NORMAL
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
}`,e2=`#define NORMAL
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
}`,t2=`#define PHONG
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
}`,n2=`#define PHONG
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
}`,i2=`#define STANDARD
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
}`,r2=`#define STANDARD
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
}`,s2=`#define TOON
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
}`,a2=`#define TOON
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
}`,o2=`uniform float size;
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
}`,l2=`uniform vec3 diffuse;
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
}`,c2=`#include <common>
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
}`,u2=`uniform vec3 color;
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
}`,d2=`uniform float rotation;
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
}`,f2=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:D1,alphahash_pars_fragment:I1,alphamap_fragment:U1,alphamap_pars_fragment:F1,alphatest_fragment:O1,alphatest_pars_fragment:k1,aomap_fragment:z1,aomap_pars_fragment:B1,batching_pars_vertex:V1,batching_vertex:H1,begin_vertex:G1,beginnormal_vertex:W1,bsdfs:X1,iridescence_fragment:j1,bumpmap_pars_fragment:Y1,clipping_planes_fragment:$1,clipping_planes_pars_fragment:q1,clipping_planes_pars_vertex:Z1,clipping_planes_vertex:K1,color_fragment:J1,color_pars_fragment:Q1,color_pars_vertex:eM,color_vertex:tM,common:nM,cube_uv_reflection_fragment:iM,defaultnormal_vertex:rM,displacementmap_pars_vertex:sM,displacementmap_vertex:aM,emissivemap_fragment:oM,emissivemap_pars_fragment:lM,colorspace_fragment:cM,colorspace_pars_fragment:uM,envmap_fragment:dM,envmap_common_pars_fragment:fM,envmap_pars_fragment:hM,envmap_pars_vertex:pM,envmap_physical_pars_fragment:EM,envmap_vertex:mM,fog_vertex:gM,fog_pars_vertex:xM,fog_fragment:vM,fog_pars_fragment:_M,gradientmap_pars_fragment:yM,lightmap_pars_fragment:MM,lights_lambert_fragment:SM,lights_lambert_pars_fragment:wM,lights_pars_begin:bM,lights_toon_fragment:TM,lights_toon_pars_fragment:AM,lights_phong_fragment:CM,lights_phong_pars_fragment:RM,lights_physical_fragment:PM,lights_physical_pars_fragment:NM,lights_fragment_begin:LM,lights_fragment_maps:DM,lights_fragment_end:IM,lightprobes_pars_fragment:UM,logdepthbuf_fragment:FM,logdepthbuf_pars_fragment:OM,logdepthbuf_pars_vertex:kM,logdepthbuf_vertex:zM,map_fragment:BM,map_pars_fragment:VM,map_particle_fragment:HM,map_particle_pars_fragment:GM,metalnessmap_fragment:WM,metalnessmap_pars_fragment:XM,morphinstance_vertex:jM,morphcolor_vertex:YM,morphnormal_vertex:$M,morphtarget_pars_vertex:qM,morphtarget_vertex:ZM,normal_fragment_begin:KM,normal_fragment_maps:JM,normal_pars_fragment:QM,normal_pars_vertex:eS,normal_vertex:tS,normalmap_pars_fragment:nS,clearcoat_normal_fragment_begin:iS,clearcoat_normal_fragment_maps:rS,clearcoat_pars_fragment:sS,iridescence_pars_fragment:aS,opaque_fragment:oS,packing:lS,premultiplied_alpha_fragment:cS,project_vertex:uS,dithering_fragment:dS,dithering_pars_fragment:fS,roughnessmap_fragment:hS,roughnessmap_pars_fragment:pS,shadowmap_pars_fragment:mS,shadowmap_pars_vertex:gS,shadowmap_vertex:xS,shadowmask_pars_fragment:vS,skinbase_vertex:_S,skinning_pars_vertex:yS,skinning_vertex:MS,skinnormal_vertex:SS,specularmap_fragment:wS,specularmap_pars_fragment:bS,tonemapping_fragment:ES,tonemapping_pars_fragment:TS,transmission_fragment:AS,transmission_pars_fragment:CS,uv_pars_fragment:RS,uv_pars_vertex:PS,uv_vertex:NS,worldpos_vertex:LS,background_vert:DS,background_frag:IS,backgroundCube_vert:US,backgroundCube_frag:FS,cube_vert:OS,cube_frag:kS,depth_vert:zS,depth_frag:BS,distance_vert:VS,distance_frag:HS,equirect_vert:GS,equirect_frag:WS,linedashed_vert:XS,linedashed_frag:jS,meshbasic_vert:YS,meshbasic_frag:$S,meshlambert_vert:qS,meshlambert_frag:ZS,meshmatcap_vert:KS,meshmatcap_frag:JS,meshnormal_vert:QS,meshnormal_frag:e2,meshphong_vert:t2,meshphong_frag:n2,meshphysical_vert:i2,meshphysical_frag:r2,meshtoon_vert:s2,meshtoon_frag:a2,points_vert:o2,points_frag:l2,shadow_vert:c2,shadow_frag:u2,sprite_vert:d2,sprite_frag:f2},qe={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new j},probesMax:{value:new j},probesResolution:{value:new j}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},wr={basic:{uniforms:gi([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:gi([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:gi([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:gi([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:gi([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:gi([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:gi([qe.points,qe.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:gi([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:gi([qe.common,qe.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:gi([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:gi([qe.sprite,qe.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distance:{uniforms:gi([qe.common,qe.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distance_vert,fragmentShader:Dt.distance_frag},shadow:{uniforms:gi([qe.lights,qe.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};wr.physical={uniforms:gi([wr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};const zc={r:0,b:0,g:0},h2=new on,bx=new Pt;bx.set(-1,0,0,0,1,0,0,0,1);function p2(s,e,t,r,a,l){const c=new Tt(0);let d=a===!0?0:1,h,p,x=null,_=0,m=null;function y(D){let U=D.isScene===!0?D.background:null;if(U&&U.isTexture){const A=D.backgroundBlurriness>0;U=e.get(U,A)}return U}function S(D){let U=!1;const A=y(D);A===null?v(c,d):A&&A.isColor&&(v(A,1),U=!0);const O=s.xr.getEnvironmentBlendMode();O==="additive"?t.buffers.color.setClear(0,0,0,1,l):O==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||U)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function R(D,U){const A=y(U);A&&(A.isCubeTexture||A.mapping===cu)?(p===void 0&&(p=new Ze(new $n(1,1,1),new Rr({name:"BackgroundCubeMaterial",uniforms:po(wr.backgroundCube.uniforms),vertexShader:wr.backgroundCube.vertexShader,fragmentShader:wr.backgroundCube.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(O,F,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=A,p.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(h2.makeRotationFromEuler(U.backgroundRotation)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(bx),p.material.toneMapped=Vt.getTransfer(A.colorSpace)!==en,(x!==A||_!==A.version||m!==s.toneMapping)&&(p.material.needsUpdate=!0,x=A,_=A.version,m=s.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new Ze(new Cs(2,2),new Rr({name:"BackgroundMaterial",uniforms:po(wr.background.uniforms),vertexShader:wr.background.vertexShader,fragmentShader:wr.background.fragmentShader,side:Kr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,h.material.toneMapped=Vt.getTransfer(A.colorSpace)!==en,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(x!==A||_!==A.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,x=A,_=A.version,m=s.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null))}function v(D,U){D.getRGB(zc,yx(s)),t.buffers.color.setClear(zc.r,zc.g,zc.b,U,l)}function M(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(D,U=1){c.set(D),d=U,v(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(D){d=D,v(c,d)},render:S,addToRenderList:R,dispose:M}}function m2(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=m(null);let l=a,c=!1;function d(W,K,ae,ye,ie){let fe=!1;const te=_(W,ye,ae,K);l!==te&&(l=te,p(l.object)),fe=y(W,ye,ae,ie),fe&&S(W,ye,ae,ie),ie!==null&&e.update(ie,s.ELEMENT_ARRAY_BUFFER),(fe||c)&&(c=!1,A(W,K,ae,ye),ie!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function h(){return s.createVertexArray()}function p(W){return s.bindVertexArray(W)}function x(W){return s.deleteVertexArray(W)}function _(W,K,ae,ye){const ie=ye.wireframe===!0;let fe=r[K.id];fe===void 0&&(fe={},r[K.id]=fe);const te=W.isInstancedMesh===!0?W.id:0;let J=fe[te];J===void 0&&(J={},fe[te]=J);let xe=J[ae.id];xe===void 0&&(xe={},J[ae.id]=xe);let he=xe[ie];return he===void 0&&(he=m(h()),xe[ie]=he),he}function m(W){const K=[],ae=[],ye=[];for(let ie=0;ie<t;ie++)K[ie]=0,ae[ie]=0,ye[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:ae,attributeDivisors:ye,object:W,attributes:{},index:null}}function y(W,K,ae,ye){const ie=l.attributes,fe=K.attributes;let te=0;const J=ae.getAttributes();for(const xe in J)if(J[xe].location>=0){const H=ie[xe];let se=fe[xe];if(se===void 0&&(xe==="instanceMatrix"&&W.instanceMatrix&&(se=W.instanceMatrix),xe==="instanceColor"&&W.instanceColor&&(se=W.instanceColor)),H===void 0||H.attribute!==se||se&&H.data!==se.data)return!0;te++}return l.attributesNum!==te||l.index!==ye}function S(W,K,ae,ye){const ie={},fe=K.attributes;let te=0;const J=ae.getAttributes();for(const xe in J)if(J[xe].location>=0){let H=fe[xe];H===void 0&&(xe==="instanceMatrix"&&W.instanceMatrix&&(H=W.instanceMatrix),xe==="instanceColor"&&W.instanceColor&&(H=W.instanceColor));const se={};se.attribute=H,H&&H.data&&(se.data=H.data),ie[xe]=se,te++}l.attributes=ie,l.attributesNum=te,l.index=ye}function R(){const W=l.newAttributes;for(let K=0,ae=W.length;K<ae;K++)W[K]=0}function v(W){M(W,0)}function M(W,K){const ae=l.newAttributes,ye=l.enabledAttributes,ie=l.attributeDivisors;ae[W]=1,ye[W]===0&&(s.enableVertexAttribArray(W),ye[W]=1),ie[W]!==K&&(s.vertexAttribDivisor(W,K),ie[W]=K)}function D(){const W=l.newAttributes,K=l.enabledAttributes;for(let ae=0,ye=K.length;ae<ye;ae++)K[ae]!==W[ae]&&(s.disableVertexAttribArray(ae),K[ae]=0)}function U(W,K,ae,ye,ie,fe,te){te===!0?s.vertexAttribIPointer(W,K,ae,ie,fe):s.vertexAttribPointer(W,K,ae,ye,ie,fe)}function A(W,K,ae,ye){R();const ie=ye.attributes,fe=ae.getAttributes(),te=K.defaultAttributeValues;for(const J in fe){const xe=fe[J];if(xe.location>=0){let he=ie[J];if(he===void 0&&(J==="instanceMatrix"&&W.instanceMatrix&&(he=W.instanceMatrix),J==="instanceColor"&&W.instanceColor&&(he=W.instanceColor)),he!==void 0){const H=he.normalized,se=he.itemSize,Ye=e.get(he);if(Ye===void 0)continue;const nt=Ye.buffer,et=Ye.type,pe=Ye.bytesPerElement,Ae=et===s.INT||et===s.UNSIGNED_INT||he.gpuType===Ph;if(he.isInterleavedBufferAttribute){const Se=he.data,je=Se.stride,st=he.offset;if(Se.isInstancedInterleavedBuffer){for(let at=0;at<xe.locationSize;at++)M(xe.location+at,Se.meshPerAttribute);W.isInstancedMesh!==!0&&ye._maxInstanceCount===void 0&&(ye._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let at=0;at<xe.locationSize;at++)v(xe.location+at);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let at=0;at<xe.locationSize;at++)U(xe.location+at,se/xe.locationSize,et,H,je*pe,(st+se/xe.locationSize*at)*pe,Ae)}else{if(he.isInstancedBufferAttribute){for(let Se=0;Se<xe.locationSize;Se++)M(xe.location+Se,he.meshPerAttribute);W.isInstancedMesh!==!0&&ye._maxInstanceCount===void 0&&(ye._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Se=0;Se<xe.locationSize;Se++)v(xe.location+Se);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let Se=0;Se<xe.locationSize;Se++)U(xe.location+Se,se/xe.locationSize,et,H,se*pe,se/xe.locationSize*Se*pe,Ae)}}else if(te!==void 0){const H=te[J];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(xe.location,H);break;case 3:s.vertexAttrib3fv(xe.location,H);break;case 4:s.vertexAttrib4fv(xe.location,H);break;default:s.vertexAttrib1fv(xe.location,H)}}}}D()}function O(){I();for(const W in r){const K=r[W];for(const ae in K){const ye=K[ae];for(const ie in ye){const fe=ye[ie];for(const te in fe)x(fe[te].object),delete fe[te];delete ye[ie]}}delete r[W]}}function F(W){if(r[W.id]===void 0)return;const K=r[W.id];for(const ae in K){const ye=K[ae];for(const ie in ye){const fe=ye[ie];for(const te in fe)x(fe[te].object),delete fe[te];delete ye[ie]}}delete r[W.id]}function V(W){for(const K in r){const ae=r[K];for(const ye in ae){const ie=ae[ye];if(ie[W.id]===void 0)continue;const fe=ie[W.id];for(const te in fe)x(fe[te].object),delete fe[te];delete ie[W.id]}}}function T(W){for(const K in r){const ae=r[K],ye=W.isInstancedMesh===!0?W.id:0,ie=ae[ye];if(ie!==void 0){for(const fe in ie){const te=ie[fe];for(const J in te)x(te[J].object),delete te[J];delete ie[fe]}delete ae[ye],Object.keys(ae).length===0&&delete r[K]}}}function I(){Y(),c=!0,l!==a&&(l=a,p(l.object))}function Y(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:I,resetDefaultState:Y,dispose:O,releaseStatesOfGeometry:F,releaseStatesOfObject:T,releaseStatesOfProgram:V,initAttributes:R,enableAttribute:v,disableUnusedAttributes:D}}function g2(s,e,t){let r;function a(h){r=h}function l(h,p){s.drawArrays(r,h,p),t.update(p,r,1)}function c(h,p,x){x!==0&&(s.drawArraysInstanced(r,h,p,x),t.update(p,r,x))}function d(h,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,p,0,x);let m=0;for(let y=0;y<x;y++)m+=p[y];t.update(m,r,1)}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function x2(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const V=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(V){return!(V!==dr&&r.convert(V)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(V){const T=V===Jr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(V!==Bi&&r.convert(V)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&V!==br&&!T)}function h(V){if(V==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";V="mediump"}return V==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const x=h(p);x!==p&&(wt("WebGLRenderer:",p,"not supported, using",x,"instead."),p=x);const _=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&m===!1&&wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),M=s.getParameter(s.MAX_VERTEX_ATTRIBS),D=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),U=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),O=s.getParameter(s.MAX_SAMPLES),F=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:m,maxTextures:y,maxVertexTextures:S,maxTextureSize:R,maxCubemapSize:v,maxAttributes:M,maxVertexUniforms:D,maxVaryings:U,maxFragmentUniforms:A,maxSamples:O,samples:F}}function v2(s){const e=this;let t=null,r=0,a=!1,l=!1;const c=new Yr,d=new Pt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(_,m){const y=_.length!==0||m||r!==0||a;return a=m,r=_.length,y},this.beginShadows=function(){l=!0,x(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,m){t=x(_,m,0)},this.setState=function(_,m,y){const S=_.clippingPlanes,R=_.clipIntersection,v=_.clipShadows,M=s.get(_);if(!a||S===null||S.length===0||l&&!v)l?x(null):p();else{const D=l?0:r,U=D*4;let A=M.clippingState||null;h.value=A,A=x(S,m,U,y);for(let O=0;O!==U;++O)A[O]=t[O];M.clippingState=A,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=D}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function x(_,m,y,S){const R=_!==null?_.length:0;let v=null;if(R!==0){if(v=h.value,S!==!0||v===null){const M=y+R*4,D=m.matrixWorldInverse;d.getNormalMatrix(D),(v===null||v.length<M)&&(v=new Float32Array(M));for(let U=0,A=y;U!==R;++U,A+=4)c.copy(_[U]).applyMatrix4(D,d),c.normal.toArray(v,A),v[A+3]=c.constant}h.value=v,h.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,v}}const Rs=4,mg=[.125,.215,.35,.446,.526,.582],ua=20,_2=256,Ko=new Yh,gg=new Tt;let _f=null,yf=0,Mf=0,Sf=!1;const y2=new j;class xg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,r=.1,a=100,l={}){const{size:c=256,position:d=y2}=l;_f=this._renderer.getRenderTarget(),yf=this._renderer.getActiveCubeFace(),Mf=this._renderer.getActiveMipmapLevel(),Sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,r,a,h,d),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_g(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(_f,yf,Mf),this._renderer.xr.enabled=Sf,e.scissorTest=!1,no(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pa||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_f=this._renderer.getRenderTarget(),yf=this._renderer.getActiveCubeFace(),Mf=this._renderer.getActiveMipmapLevel(),Sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:li,minFilter:li,generateMipmaps:!1,type:Jr,format:dr,colorSpace:Qc,depthBuffer:!1},a=vg(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vg(e,t,r);const{_lodMax:l}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=M2(l)),this._blurMaterial=w2(l,e,t),this._ggxMaterial=S2(l,e,t)}return a}_compileMaterial(e){const t=new Ze(new yn,e);this._renderer.compile(t,Ko)}_sceneToCubeUV(e,t,r,a,l){const h=new zi(90,1,t,r),p=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],_=this._renderer,m=_.autoClear,y=_.toneMapping;_.getClearColor(gg),_.toneMapping=Tr,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(a),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ze(new $n,new ki({name:"PMREM.Background",side:Ri,depthWrite:!1,depthTest:!1})));const R=this._backgroundBox,v=R.material;let M=!1;const D=e.background;D?D.isColor&&(v.color.copy(D),e.background=null,M=!0):(v.color.copy(gg),M=!0);for(let U=0;U<6;U++){const A=U%3;A===0?(h.up.set(0,p[U],0),h.position.set(l.x,l.y,l.z),h.lookAt(l.x+x[U],l.y,l.z)):A===1?(h.up.set(0,0,p[U]),h.position.set(l.x,l.y,l.z),h.lookAt(l.x,l.y+x[U],l.z)):(h.up.set(0,p[U],0),h.position.set(l.x,l.y,l.z),h.lookAt(l.x,l.y,l.z+x[U]));const O=this._cubeSize;no(a,A*O,U>2?O:0,O,O),_.setRenderTarget(a),M&&_.render(R,h),_.render(e,h)}_.toneMapping=y,_.autoClear=m,e.background=D}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===pa||e.mapping===uo;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=yg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_g());const l=a?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=l;const d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;no(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(c,Ko)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let l=1;l<a;l++)this._applyGGXFilter(e,l-1,l);t.autoClear=r}_applyGGXFilter(e,t,r){const a=this._renderer,l=this._pingPongRenderTarget,c=this._ggxMaterial,d=this._lodMeshes[r];d.material=c;const h=c.uniforms,p=r/(this._lodMeshes.length-1),x=t/(this._lodMeshes.length-1),_=Math.sqrt(p*p-x*x),m=0+p*1.25,y=_*m,{_lodMax:S}=this,R=this._sizeLods[r],v=3*R*(r>S-Rs?r-S+Rs:0),M=4*(this._cubeSize-R);h.envMap.value=e.texture,h.roughness.value=y,h.mipInt.value=S-t,no(l,v,M,3*R,2*R),a.setRenderTarget(l),a.render(d,Ko),h.envMap.value=l.texture,h.roughness.value=0,h.mipInt.value=S-r,no(e,v,M,3*R,2*R),a.setRenderTarget(e),a.render(d,Ko)}_blur(e,t,r,a,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,r,a,"latitudinal",l),this._halfBlur(c,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,c,d){const h=this._renderer,p=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&Gt("blur direction must be either latitudinal or longitudinal!");const x=3,_=this._lodMeshes[a];_.material=p;const m=p.uniforms,y=this._sizeLods[r]-1,S=isFinite(l)?Math.PI/(2*y):2*Math.PI/(2*ua-1),R=l/S,v=isFinite(l)?1+Math.floor(x*R):ua;v>ua&&wt(`sigmaRadians, ${l}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${ua}`);const M=[];let D=0;for(let V=0;V<ua;++V){const T=V/R,I=Math.exp(-T*T/2);M.push(I),V===0?D+=I:V<v&&(D+=2*I)}for(let V=0;V<M.length;V++)M[V]=M[V]/D;m.envMap.value=e.texture,m.samples.value=v,m.weights.value=M,m.latitudinal.value=c==="latitudinal",d&&(m.poleAxis.value=d);const{_lodMax:U}=this;m.dTheta.value=S,m.mipInt.value=U-r;const A=this._sizeLods[a],O=3*A*(a>U-Rs?a-U+Rs:0),F=4*(this._cubeSize-A);no(t,O,F,3*A,2*A),h.setRenderTarget(t),h.render(_,Ko)}}function M2(s){const e=[],t=[],r=[];let a=s;const l=s-Rs+1+mg.length;for(let c=0;c<l;c++){const d=Math.pow(2,a);e.push(d);let h=1/d;c>s-Rs?h=mg[c-s+Rs-1]:c===0&&(h=0),t.push(h);const p=1/(d-2),x=-p,_=1+p,m=[x,x,_,x,_,_,x,x,_,_,x,_],y=6,S=6,R=3,v=2,M=1,D=new Float32Array(R*S*y),U=new Float32Array(v*S*y),A=new Float32Array(M*S*y);for(let F=0;F<y;F++){const V=F%3*2/3-1,T=F>2?0:-1,I=[V,T,0,V+2/3,T,0,V+2/3,T+1,0,V,T,0,V+2/3,T+1,0,V,T+1,0];D.set(I,R*S*F),U.set(m,v*S*F);const Y=[F,F,F,F,F,F];A.set(Y,M*S*F)}const O=new yn;O.setAttribute("position",new xi(D,R)),O.setAttribute("uv",new xi(U,v)),O.setAttribute("faceIndex",new xi(A,M)),r.push(new Ze(O,null)),a>Rs&&a--}return{lodMeshes:r,sizeLods:e,sigmas:t}}function vg(s,e,t){const r=new Ar(s,e,t);return r.texture.mapping=cu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function no(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function S2(s,e,t){return new Rr({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:_2,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:du(),fragmentShader:`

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
		`,blending:qr,depthTest:!1,depthWrite:!1})}function w2(s,e,t){const r=new Float32Array(ua),a=new j(0,1,0);return new Rr({name:"SphericalGaussianBlur",defines:{n:ua,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:du(),fragmentShader:`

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
		`,blending:qr,depthTest:!1,depthWrite:!1})}function _g(){return new Rr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:du(),fragmentShader:`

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
		`,blending:qr,depthTest:!1,depthWrite:!1})}function yg(){return new Rr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qr,depthTest:!1,depthWrite:!1})}function du(){return`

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
	`}class Ex extends Ar{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new cx(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new $n(5,5,5),l=new Rr({name:"CubemapFromEquirect",uniforms:po(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Ri,blending:qr});l.uniforms.tEquirect.value=t;const c=new Ze(a,l),d=t.minFilter;return t.minFilter===fa&&(t.minFilter=li),new A1(1,10,this).update(e,c),t.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,r=!0,a=!0){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,a);e.setRenderTarget(l)}}function b2(s){let e=new WeakMap,t=new WeakMap,r=null;function a(m,y=!1){return m==null?null:y?c(m):l(m)}function l(m){if(m&&m.isTexture){const y=m.mapping;if(y===Vd||y===Hd)if(e.has(m)){const S=e.get(m).texture;return d(S,m.mapping)}else{const S=m.image;if(S&&S.height>0){const R=new Ex(S.height);return R.fromEquirectangularTexture(s,m),e.set(m,R),m.addEventListener("dispose",p),d(R.texture,m.mapping)}else return null}}return m}function c(m){if(m&&m.isTexture){const y=m.mapping,S=y===Vd||y===Hd,R=y===pa||y===uo;if(S||R){let v=t.get(m);const M=v!==void 0?v.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==M)return r===null&&(r=new xg(s)),v=S?r.fromEquirectangular(m,v):r.fromCubemap(m,v),v.texture.pmremVersion=m.pmremVersion,t.set(m,v),v.texture;if(v!==void 0)return v.texture;{const D=m.image;return S&&D&&D.height>0||R&&D&&h(D)?(r===null&&(r=new xg(s)),v=S?r.fromEquirectangular(m):r.fromCubemap(m),v.texture.pmremVersion=m.pmremVersion,t.set(m,v),m.addEventListener("dispose",x),v.texture):null}}}return m}function d(m,y){return y===Vd?m.mapping=pa:y===Hd&&(m.mapping=uo),m}function h(m){let y=0;const S=6;for(let R=0;R<S;R++)m[R]!==void 0&&y++;return y===S}function p(m){const y=m.target;y.removeEventListener("dispose",p);const S=e.get(y);S!==void 0&&(e.delete(y),S.dispose())}function x(m){const y=m.target;y.removeEventListener("dispose",x);const S=t.get(y);S!==void 0&&(t.delete(y),S.dispose())}function _(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:_}}function E2(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const a=s.getExtension(r);return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&ao("WebGLRenderer: "+r+" extension not supported."),a}}}function T2(s,e,t,r){const a={},l=new WeakMap;function c(_){const m=_.target;m.index!==null&&e.remove(m.index);for(const S in m.attributes)e.remove(m.attributes[S]);m.removeEventListener("dispose",c),delete a[m.id];const y=l.get(m);y&&(e.remove(y),l.delete(m)),r.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function d(_,m){return a[m.id]===!0||(m.addEventListener("dispose",c),a[m.id]=!0,t.memory.geometries++),m}function h(_){const m=_.attributes;for(const y in m)e.update(m[y],s.ARRAY_BUFFER)}function p(_){const m=[],y=_.index,S=_.attributes.position;let R=0;if(S===void 0)return;if(y!==null){const D=y.array;R=y.version;for(let U=0,A=D.length;U<A;U+=3){const O=D[U+0],F=D[U+1],V=D[U+2];m.push(O,F,F,V,V,O)}}else{const D=S.array;R=S.version;for(let U=0,A=D.length/3-1;U<A;U+=3){const O=U+0,F=U+1,V=U+2;m.push(O,F,F,V,V,O)}}const v=new(S.count>=65535?lx:ox)(m,1);v.version=R;const M=l.get(_);M&&e.remove(M),l.set(_,v)}function x(_){const m=l.get(_);if(m){const y=_.index;y!==null&&m.version<y.version&&p(_)}else p(_);return l.get(_)}return{get:d,update:h,getWireframeAttribute:x}}function A2(s,e,t){let r;function a(_){r=_}let l,c;function d(_){l=_.type,c=_.bytesPerElement}function h(_,m){s.drawElements(r,m,l,_*c),t.update(m,r,1)}function p(_,m,y){y!==0&&(s.drawElementsInstanced(r,m,l,_*c,y),t.update(m,r,y))}function x(_,m,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,m,0,l,_,0,y);let R=0;for(let v=0;v<y;v++)R+=m[v];t.update(R,r,1)}this.setMode=a,this.setIndex=d,this.render=h,this.renderInstances=p,this.renderMultiDraw=x}function C2(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,d){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:Gt("WebGLInfo: Unknown draw mode:",c);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function R2(s,e,t){const r=new WeakMap,a=new Mn;function l(c,d,h){const p=c.morphTargetInfluences,x=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=x!==void 0?x.length:0;let m=r.get(d);if(m===void 0||m.count!==_){let Y=function(){T.dispose(),r.delete(d),d.removeEventListener("dispose",Y)};var y=Y;m!==void 0&&m.texture.dispose();const S=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,v=d.morphAttributes.color!==void 0,M=d.morphAttributes.position||[],D=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let A=0;S===!0&&(A=1),R===!0&&(A=2),v===!0&&(A=3);let O=d.attributes.position.count*A,F=1;O>e.maxTextureSize&&(F=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const V=new Float32Array(O*F*4*_),T=new sx(V,O,F,_);T.type=br,T.needsUpdate=!0;const I=A*4;for(let W=0;W<_;W++){const K=M[W],ae=D[W],ye=U[W],ie=O*F*4*W;for(let fe=0;fe<K.count;fe++){const te=fe*I;S===!0&&(a.fromBufferAttribute(K,fe),V[ie+te+0]=a.x,V[ie+te+1]=a.y,V[ie+te+2]=a.z,V[ie+te+3]=0),R===!0&&(a.fromBufferAttribute(ae,fe),V[ie+te+4]=a.x,V[ie+te+5]=a.y,V[ie+te+6]=a.z,V[ie+te+7]=0),v===!0&&(a.fromBufferAttribute(ye,fe),V[ie+te+8]=a.x,V[ie+te+9]=a.y,V[ie+te+10]=a.z,V[ie+te+11]=ye.itemSize===4?a.w:1)}}m={count:_,texture:T,size:new Xe(O,F)},r.set(d,m),d.addEventListener("dispose",Y)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let S=0;for(let v=0;v<p.length;v++)S+=p[v];const R=d.morphTargetsRelative?1:1-S;h.getUniforms().setValue(s,"morphTargetBaseInfluence",R),h.getUniforms().setValue(s,"morphTargetInfluences",p)}h.getUniforms().setValue(s,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}return{update:l}}function P2(s,e,t,r,a){let l=new WeakMap;function c(p){const x=a.render.frame,_=p.geometry,m=e.get(p,_);if(l.get(m)!==x&&(e.update(m),l.set(m,x)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==x&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,x))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==x&&(y.update(),l.set(y,x))}return m}function d(){l=new WeakMap}function h(p){const x=p.target;x.removeEventListener("dispose",h),r.releaseStatesOfObject(x),t.remove(x.instanceMatrix),x.instanceColor!==null&&t.remove(x.instanceColor)}return{update:c,dispose:d}}const N2={[Rh]:"LINEAR_TONE_MAPPING",[Wg]:"REINHARD_TONE_MAPPING",[Xg]:"CINEON_TONE_MAPPING",[jg]:"ACES_FILMIC_TONE_MAPPING",[$g]:"AGX_TONE_MAPPING",[qg]:"NEUTRAL_TONE_MAPPING",[Yg]:"CUSTOM_TONE_MAPPING"};function L2(s,e,t,r,a,l){const c=new Ar(e,t,{type:s,depthBuffer:a,stencilBuffer:l,samples:r?4:0,depthTexture:a?new fo(e,t):void 0}),d=new Ar(e,t,{type:Jr,depthBuffer:!1,stencilBuffer:!1}),h=new yn;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));const p=new v1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new Ze(h,p),_=new Yh(-1,1,1,-1,0,1);let m=null,y=null,S=!1,R,v=null,M=[],D=!1;this.setSize=function(U,A){c.setSize(U,A),d.setSize(U,A);for(let O=0;O<M.length;O++){const F=M[O];F.setSize&&F.setSize(U,A)}},this.setEffects=function(U){M=U,D=M.length>0&&M[0].isRenderPass===!0;const A=c.width,O=c.height;for(let F=0;F<M.length;F++){const V=M[F];V.setSize&&V.setSize(A,O)}},this.begin=function(U,A){if(S||U.toneMapping===Tr&&M.length===0)return!1;if(v=A,A!==null){const O=A.width,F=A.height;(c.width!==O||c.height!==F)&&this.setSize(O,F)}return D===!1&&U.setRenderTarget(c),R=U.toneMapping,U.toneMapping=Tr,!0},this.hasRenderPass=function(){return D},this.end=function(U,A){U.toneMapping=R,S=!0;let O=c,F=d;for(let V=0;V<M.length;V++){const T=M[V];if(T.enabled!==!1&&(T.render(U,F,O,A),T.needsSwap!==!1)){const I=O;O=F,F=I}}if(m!==U.outputColorSpace||y!==U.toneMapping){m=U.outputColorSpace,y=U.toneMapping,p.defines={},Vt.getTransfer(m)===en&&(p.defines.SRGB_TRANSFER="");const V=N2[y];V&&(p.defines[V]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=O.texture,U.setRenderTarget(v),U.render(x,_),v=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){c.depthTexture&&c.depthTexture.dispose(),c.dispose(),d.dispose(),h.dispose(),p.dispose()}}const Tx=new ci,bh=new fo(1,1),Ax=new sx,Cx=new xy,Rx=new cx,Mg=[],Sg=[],wg=new Float32Array(16),bg=new Float32Array(9),Eg=new Float32Array(4);function mo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=Mg[a];if(l===void 0&&(l=new Float32Array(a),Mg[a]=l),e!==0){r.toArray(l,0);for(let c=1,d=0;c!==e;++c)d+=t,s[c].toArray(l,d)}return l}function Bn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function Vn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function fu(s,e){let t=Sg[e];t===void 0&&(t=new Int32Array(e),Sg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function D2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function I2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;s.uniform2fv(this.addr,e),Vn(t,e)}}function U2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bn(t,e))return;s.uniform3fv(this.addr,e),Vn(t,e)}}function F2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;s.uniform4fv(this.addr,e),Vn(t,e)}}function O2(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Bn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Vn(t,e)}else{if(Bn(t,r))return;Eg.set(r),s.uniformMatrix2fv(this.addr,!1,Eg),Vn(t,r)}}function k2(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Bn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Vn(t,e)}else{if(Bn(t,r))return;bg.set(r),s.uniformMatrix3fv(this.addr,!1,bg),Vn(t,r)}}function z2(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Bn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Vn(t,e)}else{if(Bn(t,r))return;wg.set(r),s.uniformMatrix4fv(this.addr,!1,wg),Vn(t,r)}}function B2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function V2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;s.uniform2iv(this.addr,e),Vn(t,e)}}function H2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bn(t,e))return;s.uniform3iv(this.addr,e),Vn(t,e)}}function G2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;s.uniform4iv(this.addr,e),Vn(t,e)}}function W2(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function X2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;s.uniform2uiv(this.addr,e),Vn(t,e)}}function j2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bn(t,e))return;s.uniform3uiv(this.addr,e),Vn(t,e)}}function Y2(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;s.uniform4uiv(this.addr,e),Vn(t,e)}}function $2(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(bh.compareFunction=t.isReversedDepthBuffer()?Oh:Fh,l=bh):l=Tx,t.setTexture2D(e||l,a)}function q2(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||Cx,a)}function Z2(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||Rx,a)}function K2(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||Ax,a)}function J2(s){switch(s){case 5126:return D2;case 35664:return I2;case 35665:return U2;case 35666:return F2;case 35674:return O2;case 35675:return k2;case 35676:return z2;case 5124:case 35670:return B2;case 35667:case 35671:return V2;case 35668:case 35672:return H2;case 35669:case 35673:return G2;case 5125:return W2;case 36294:return X2;case 36295:return j2;case 36296:return Y2;case 35678:case 36198:case 36298:case 36306:case 35682:return $2;case 35679:case 36299:case 36307:return q2;case 35680:case 36300:case 36308:case 36293:return Z2;case 36289:case 36303:case 36311:case 36292:return K2}}function Q2(s,e){s.uniform1fv(this.addr,e)}function ew(s,e){const t=mo(e,this.size,2);s.uniform2fv(this.addr,t)}function tw(s,e){const t=mo(e,this.size,3);s.uniform3fv(this.addr,t)}function nw(s,e){const t=mo(e,this.size,4);s.uniform4fv(this.addr,t)}function iw(s,e){const t=mo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function rw(s,e){const t=mo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function sw(s,e){const t=mo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function aw(s,e){s.uniform1iv(this.addr,e)}function ow(s,e){s.uniform2iv(this.addr,e)}function lw(s,e){s.uniform3iv(this.addr,e)}function cw(s,e){s.uniform4iv(this.addr,e)}function uw(s,e){s.uniform1uiv(this.addr,e)}function dw(s,e){s.uniform2uiv(this.addr,e)}function fw(s,e){s.uniform3uiv(this.addr,e)}function hw(s,e){s.uniform4uiv(this.addr,e)}function pw(s,e,t){const r=this.cache,a=e.length,l=fu(t,a);Bn(r,l)||(s.uniform1iv(this.addr,l),Vn(r,l));let c;this.type===s.SAMPLER_2D_SHADOW?c=bh:c=Tx;for(let d=0;d!==a;++d)t.setTexture2D(e[d]||c,l[d])}function mw(s,e,t){const r=this.cache,a=e.length,l=fu(t,a);Bn(r,l)||(s.uniform1iv(this.addr,l),Vn(r,l));for(let c=0;c!==a;++c)t.setTexture3D(e[c]||Cx,l[c])}function gw(s,e,t){const r=this.cache,a=e.length,l=fu(t,a);Bn(r,l)||(s.uniform1iv(this.addr,l),Vn(r,l));for(let c=0;c!==a;++c)t.setTextureCube(e[c]||Rx,l[c])}function xw(s,e,t){const r=this.cache,a=e.length,l=fu(t,a);Bn(r,l)||(s.uniform1iv(this.addr,l),Vn(r,l));for(let c=0;c!==a;++c)t.setTexture2DArray(e[c]||Ax,l[c])}function vw(s){switch(s){case 5126:return Q2;case 35664:return ew;case 35665:return tw;case 35666:return nw;case 35674:return iw;case 35675:return rw;case 35676:return sw;case 5124:case 35670:return aw;case 35667:case 35671:return ow;case 35668:case 35672:return lw;case 35669:case 35673:return cw;case 5125:return uw;case 36294:return dw;case 36295:return fw;case 36296:return hw;case 35678:case 36198:case 36298:case 36306:case 35682:return pw;case 35679:case 36299:case 36307:return mw;case 35680:case 36300:case 36308:case 36293:return gw;case 36289:case 36303:case 36311:case 36292:return xw}}class _w{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=J2(t.type)}}class yw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vw(t.type)}}class Mw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,c=a.length;l!==c;++l){const d=a[l];d.setValue(e,t[d.id],r)}}}const wf=/(\w+)(\])?(\[|\.)?/g;function Tg(s,e){s.seq.push(e),s.map[e.id]=e}function Sw(s,e,t){const r=s.name,a=r.length;for(wf.lastIndex=0;;){const l=wf.exec(r),c=wf.lastIndex;let d=l[1];const h=l[2]==="]",p=l[3];if(h&&(d=d|0),p===void 0||p==="["&&c+2===a){Tg(t,p===void 0?new _w(d,s,e):new yw(d,s,e));break}else{let _=t.map[d];_===void 0&&(_=new Mw(d),Tg(t,_)),t=_}}}class qc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const d=e.getActiveUniform(t,c),h=e.getUniformLocation(t,d.name);Sw(d,h,this)}const a=[],l=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(c):l.push(c);a.length>0&&(this.seq=a.concat(l))}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,c=t.length;l!==c;++l){const d=t[l],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const c=e[a];c.id in t&&r.push(c)}return r}}function Ag(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const ww=37297;let bw=0;function Ew(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=a;c<l;c++){const d=c+1;r.push(`${d===e?">":" "} ${d}: ${t[c]}`)}return r.join(`
`)}const Cg=new Pt;function Tw(s){Vt._getMatrix(Cg,Vt.workingColorSpace,s);const e=`mat3( ${Cg.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(s)){case eu:return[e,"LinearTransferOETF"];case en:return[e,"sRGBTransferOETF"];default:return wt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Rg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return t.toUpperCase()+`

`+l+`

`+Ew(s.getShaderSource(e),d)}else return l}function Aw(s,e){const t=Tw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Cw={[Rh]:"Linear",[Wg]:"Reinhard",[Xg]:"Cineon",[jg]:"ACESFilmic",[$g]:"AgX",[qg]:"Neutral",[Yg]:"Custom"};function Rw(s,e){const t=Cw[e];return t===void 0?(wt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bc=new j;function Pw(){Vt.getLuminanceCoefficients(Bc);const s=Bc.x.toFixed(4),e=Bc.y.toFixed(4),t=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tl).join(`
`)}function Lw(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function Dw(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),c=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:d}}return t}function tl(s){return s!==""}function Pg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ng(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Iw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(s){return s.replace(Iw,Fw)}const Uw=new Map;function Fw(s,e){let t=Dt[e];if(t===void 0){const r=Uw.get(e);if(r!==void 0)t=Dt[r],wt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Eh(t)}const Ow=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lg(s){return s.replace(Ow,kw)}function kw(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Dg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const zw={[Wc]:"SHADOWMAP_TYPE_PCF",[Qo]:"SHADOWMAP_TYPE_VSM"};function Bw(s){return zw[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Vw={[pa]:"ENVMAP_TYPE_CUBE",[uo]:"ENVMAP_TYPE_CUBE",[cu]:"ENVMAP_TYPE_CUBE_UV"};function Hw(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Vw[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const Gw={[uo]:"ENVMAP_MODE_REFRACTION"};function Ww(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Gw[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Xw={[lu]:"ENVMAP_BLENDING_MULTIPLY",[U_]:"ENVMAP_BLENDING_MIX",[F_]:"ENVMAP_BLENDING_ADD"};function jw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Xw[s.combine]||"ENVMAP_BLENDING_NONE"}function Yw(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function $w(s,e,t,r){const a=s.getContext(),l=t.defines;let c=t.vertexShader,d=t.fragmentShader;const h=Bw(t),p=Hw(t),x=Ww(t),_=jw(t),m=Yw(t),y=Nw(t),S=Lw(l),R=a.createProgram();let v,M,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(tl).join(`
`),v.length>0&&(v+=`
`),M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(tl).join(`
`),M.length>0&&(M+=`
`)):(v=[Dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tl).join(`
`),M=[Dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+x:"",t.envMap?"#define "+_:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tr?"#define TONE_MAPPING":"",t.toneMapping!==Tr?Dt.tonemapping_pars_fragment:"",t.toneMapping!==Tr?Rw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,Aw("linearToOutputTexel",t.outputColorSpace),Pw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tl).join(`
`)),c=Eh(c),c=Pg(c,t),c=Ng(c,t),d=Eh(d),d=Pg(d,t),d=Ng(d,t),c=Lg(c),d=Lg(d),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,v=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,M=["#define varying in",t.glslVersion===T0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===T0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const U=D+v+c,A=D+M+d,O=Ag(a,a.VERTEX_SHADER,U),F=Ag(a,a.FRAGMENT_SHADER,A);a.attachShader(R,O),a.attachShader(R,F),t.index0AttributeName!==void 0?a.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(R,0,"position"),a.linkProgram(R);function V(W){if(s.debug.checkShaderErrors){const K=a.getProgramInfoLog(R)||"",ae=a.getShaderInfoLog(O)||"",ye=a.getShaderInfoLog(F)||"",ie=K.trim(),fe=ae.trim(),te=ye.trim();let J=!0,xe=!0;if(a.getProgramParameter(R,a.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,R,O,F);else{const he=Rg(a,O,"vertex"),H=Rg(a,F,"fragment");Gt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(R,a.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+ie+`
`+he+`
`+H)}else ie!==""?wt("WebGLProgram: Program Info Log:",ie):(fe===""||te==="")&&(xe=!1);xe&&(W.diagnostics={runnable:J,programLog:ie,vertexShader:{log:fe,prefix:v},fragmentShader:{log:te,prefix:M}})}a.deleteShader(O),a.deleteShader(F),T=new qc(a,R),I=Dw(a,R)}let T;this.getUniforms=function(){return T===void 0&&V(this),T};let I;this.getAttributes=function(){return I===void 0&&V(this),I};let Y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=a.getProgramParameter(R,ww)),Y},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bw++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=O,this.fragmentShader=F,this}let qw=0;class Zw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new Kw(e),t.set(e,r)),r}}class Kw{constructor(e){this.id=qw++,this.code=e,this.usedTimes=0}}function Jw(s){return s===ma||s===Zc||s===Kc}function Qw(s,e,t,r,a,l){const c=new Bh,d=new Zw,h=new Set,p=[],x=new Map,_=r.logarithmicDepthBuffer;let m=r.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(T){return h.add(T),T===0?"uv":`uv${T}`}function R(T,I,Y,W,K,ae){const ye=W.fog,ie=K.geometry,fe=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?W.environment:null,te=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,J=e.get(T.envMap||fe,te),xe=J&&J.mapping===cu?J.image.height:null,he=y[T.type];T.precision!==null&&(m=r.getMaxPrecision(T.precision),m!==T.precision&&wt("WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));const H=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,se=H!==void 0?H.length:0;let Ye=0;ie.morphAttributes.position!==void 0&&(Ye=1),ie.morphAttributes.normal!==void 0&&(Ye=2),ie.morphAttributes.color!==void 0&&(Ye=3);let nt,et,pe,Ae;if(he){const Qe=wr[he];nt=Qe.vertexShader,et=Qe.fragmentShader}else{nt=T.vertexShader,et=T.fragmentShader;const Qe=d.getVertexShaderStage(T),Rt=d.getFragmentShaderStage(T);d.update(T,Qe,Rt),pe=Qe.id,Ae=Rt.id}const Se=s.getRenderTarget(),je=s.state.buffers.depth.getReversed(),st=K.isInstancedMesh===!0,at=K.isBatchedMesh===!0,Jt=!!T.map,vt=!!T.matcap,St=!!J,bt=!!T.aoMap,Ct=!!T.lightMap,$t=!!T.bumpMap&&T.wireframe===!1,Kt=!!T.normalMap,Bt=!!T.displacementMap,Wt=!!T.emissiveMap,Ft=!!T.metalnessMap,Ut=!!T.roughnessMap,Q=T.anisotropy>0,ln=T.clearcoat>0,Lt=T.dispersion>0,k=T.iridescence>0,b=T.sheen>0,ne=T.transmission>0,ce=Q&&!!T.anisotropyMap,ge=ln&&!!T.clearcoatMap,Le=ln&&!!T.clearcoatNormalMap,Ge=ln&&!!T.clearcoatRoughnessMap,Me=k&&!!T.iridescenceMap,we=k&&!!T.iridescenceThicknessMap,Ve=b&&!!T.sheenColorMap,Ke=b&&!!T.sheenRoughnessMap,He=!!T.specularMap,Oe=!!T.specularColorMap,ot=!!T.specularIntensityMap,lt=ne&&!!T.transmissionMap,pt=ne&&!!T.thicknessMap,$=!!T.gradientMap,ze=!!T.alphaMap,Z=T.alphaTest>0,Pe=!!T.alphaHash,Ce=!!T.extensions;let Te=Tr;T.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(Te=s.toneMapping);const tt={shaderID:he,shaderType:T.type,shaderName:T.name,vertexShader:nt,fragmentShader:et,defines:T.defines,customVertexShaderID:pe,customFragmentShaderID:Ae,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:at,batchingColor:at&&K._colorsTexture!==null,instancing:st,instancingColor:st&&K.instanceColor!==null,instancingMorph:st&&K.morphTexture!==null,outputColorSpace:Se===null?s.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:Jt,matcap:vt,envMap:St,envMapMode:St&&J.mapping,envMapCubeUVHeight:xe,aoMap:bt,lightMap:Ct,bumpMap:$t,normalMap:Kt,displacementMap:Bt,emissiveMap:Wt,normalMapObjectSpace:Kt&&T.normalMapType===z_,normalMapTangentSpace:Kt&&T.normalMapType===Jc,packedNormalMap:Kt&&T.normalMapType===Jc&&Jw(T.normalMap.format),metalnessMap:Ft,roughnessMap:Ut,anisotropy:Q,anisotropyMap:ce,clearcoat:ln,clearcoatMap:ge,clearcoatNormalMap:Le,clearcoatRoughnessMap:Ge,dispersion:Lt,iridescence:k,iridescenceMap:Me,iridescenceThicknessMap:we,sheen:b,sheenColorMap:Ve,sheenRoughnessMap:Ke,specularMap:He,specularColorMap:Oe,specularIntensityMap:ot,transmission:ne,transmissionMap:lt,thicknessMap:pt,gradientMap:$,opaque:T.transparent===!1&&T.blending===so&&T.alphaToCoverage===!1,alphaMap:ze,alphaTest:Z,alphaHash:Pe,combine:T.combine,mapUv:Jt&&S(T.map.channel),aoMapUv:bt&&S(T.aoMap.channel),lightMapUv:Ct&&S(T.lightMap.channel),bumpMapUv:$t&&S(T.bumpMap.channel),normalMapUv:Kt&&S(T.normalMap.channel),displacementMapUv:Bt&&S(T.displacementMap.channel),emissiveMapUv:Wt&&S(T.emissiveMap.channel),metalnessMapUv:Ft&&S(T.metalnessMap.channel),roughnessMapUv:Ut&&S(T.roughnessMap.channel),anisotropyMapUv:ce&&S(T.anisotropyMap.channel),clearcoatMapUv:ge&&S(T.clearcoatMap.channel),clearcoatNormalMapUv:Le&&S(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&S(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&S(T.iridescenceMap.channel),iridescenceThicknessMapUv:we&&S(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&S(T.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&S(T.sheenRoughnessMap.channel),specularMapUv:He&&S(T.specularMap.channel),specularColorMapUv:Oe&&S(T.specularColorMap.channel),specularIntensityMapUv:ot&&S(T.specularIntensityMap.channel),transmissionMapUv:lt&&S(T.transmissionMap.channel),thicknessMapUv:pt&&S(T.thicknessMap.channel),alphaMapUv:ze&&S(T.alphaMap.channel),vertexTangents:!!ie.attributes.tangent&&(Kt||Q),vertexNormals:!!ie.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ie.attributes.uv&&(Jt||ze),fog:!!ye,useFog:T.fog===!0,fogExp2:!!ye&&ye.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||ie.attributes.normal===void 0&&Kt===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:je,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:ie.attributes.position!==void 0,morphTargets:ie.morphAttributes.position!==void 0,morphNormals:ie.morphAttributes.normal!==void 0,morphColors:ie.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ye,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:ae.length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&Y.length>0,shadowMapType:s.shadowMap.type,toneMapping:Te,decodeVideoTexture:Jt&&T.map.isVideoTexture===!0&&Vt.getTransfer(T.map.colorSpace)===en,decodeVideoTextureEmissive:Wt&&T.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(T.emissiveMap.colorSpace)===en,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===cr,flipSided:T.side===Ri,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ce&&T.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&T.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return tt.vertexUv1s=h.has(1),tt.vertexUv2s=h.has(2),tt.vertexUv3s=h.has(3),h.clear(),tt}function v(T){const I=[];if(T.shaderID?I.push(T.shaderID):(I.push(T.customVertexShaderID),I.push(T.customFragmentShaderID)),T.defines!==void 0)for(const Y in T.defines)I.push(Y),I.push(T.defines[Y]);return T.isRawShaderMaterial===!1&&(M(I,T),D(I,T),I.push(s.outputColorSpace)),I.push(T.customProgramCacheKey),I.join()}function M(T,I){T.push(I.precision),T.push(I.outputColorSpace),T.push(I.envMapMode),T.push(I.envMapCubeUVHeight),T.push(I.mapUv),T.push(I.alphaMapUv),T.push(I.lightMapUv),T.push(I.aoMapUv),T.push(I.bumpMapUv),T.push(I.normalMapUv),T.push(I.displacementMapUv),T.push(I.emissiveMapUv),T.push(I.metalnessMapUv),T.push(I.roughnessMapUv),T.push(I.anisotropyMapUv),T.push(I.clearcoatMapUv),T.push(I.clearcoatNormalMapUv),T.push(I.clearcoatRoughnessMapUv),T.push(I.iridescenceMapUv),T.push(I.iridescenceThicknessMapUv),T.push(I.sheenColorMapUv),T.push(I.sheenRoughnessMapUv),T.push(I.specularMapUv),T.push(I.specularColorMapUv),T.push(I.specularIntensityMapUv),T.push(I.transmissionMapUv),T.push(I.thicknessMapUv),T.push(I.combine),T.push(I.fogExp2),T.push(I.sizeAttenuation),T.push(I.morphTargetsCount),T.push(I.morphAttributeCount),T.push(I.numDirLights),T.push(I.numPointLights),T.push(I.numSpotLights),T.push(I.numSpotLightMaps),T.push(I.numHemiLights),T.push(I.numRectAreaLights),T.push(I.numDirLightShadows),T.push(I.numPointLightShadows),T.push(I.numSpotLightShadows),T.push(I.numSpotLightShadowsWithMaps),T.push(I.numLightProbes),T.push(I.shadowMapType),T.push(I.toneMapping),T.push(I.numClippingPlanes),T.push(I.numClipIntersection),T.push(I.depthPacking)}function D(T,I){c.disableAll(),I.instancing&&c.enable(0),I.instancingColor&&c.enable(1),I.instancingMorph&&c.enable(2),I.matcap&&c.enable(3),I.envMap&&c.enable(4),I.normalMapObjectSpace&&c.enable(5),I.normalMapTangentSpace&&c.enable(6),I.clearcoat&&c.enable(7),I.iridescence&&c.enable(8),I.alphaTest&&c.enable(9),I.vertexColors&&c.enable(10),I.vertexAlphas&&c.enable(11),I.vertexUv1s&&c.enable(12),I.vertexUv2s&&c.enable(13),I.vertexUv3s&&c.enable(14),I.vertexTangents&&c.enable(15),I.anisotropy&&c.enable(16),I.alphaHash&&c.enable(17),I.batching&&c.enable(18),I.dispersion&&c.enable(19),I.batchingColor&&c.enable(20),I.gradientMap&&c.enable(21),I.packedNormalMap&&c.enable(22),I.vertexNormals&&c.enable(23),T.push(c.mask),c.disableAll(),I.fog&&c.enable(0),I.useFog&&c.enable(1),I.flatShading&&c.enable(2),I.logarithmicDepthBuffer&&c.enable(3),I.reversedDepthBuffer&&c.enable(4),I.skinning&&c.enable(5),I.morphTargets&&c.enable(6),I.morphNormals&&c.enable(7),I.morphColors&&c.enable(8),I.premultipliedAlpha&&c.enable(9),I.shadowMapEnabled&&c.enable(10),I.doubleSided&&c.enable(11),I.flipSided&&c.enable(12),I.useDepthPacking&&c.enable(13),I.dithering&&c.enable(14),I.transmission&&c.enable(15),I.sheen&&c.enable(16),I.opaque&&c.enable(17),I.pointsUvs&&c.enable(18),I.decodeVideoTexture&&c.enable(19),I.decodeVideoTextureEmissive&&c.enable(20),I.alphaToCoverage&&c.enable(21),I.numLightProbeGrids>0&&c.enable(22),I.hasPositionAttribute&&c.enable(23),T.push(c.mask)}function U(T){const I=y[T.type];let Y;if(I){const W=wr[I];Y=m1.clone(W.uniforms)}else Y=T.uniforms;return Y}function A(T,I){let Y=x.get(I);return Y!==void 0?++Y.usedTimes:(Y=new $w(s,I,T,a),p.push(Y),x.set(I,Y)),Y}function O(T){if(--T.usedTimes===0){const I=p.indexOf(T);p[I]=p[p.length-1],p.pop(),x.delete(T.cacheKey),T.destroy()}}function F(T){d.remove(T)}function V(){d.dispose()}return{getParameters:R,getProgramCacheKey:v,getUniforms:U,acquireProgram:A,releaseProgram:O,releaseShaderCache:F,programs:p,dispose:V}}function eb(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let d=s.get(c);return d===void 0&&(d={},s.set(c,d)),d}function r(c){s.delete(c)}function a(c,d,h){s.get(c)[d]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function tb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Ig(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ug(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function c(m){let y=0;return m.isInstancedMesh&&(y+=2),m.isSkinnedMesh&&(y+=1),y}function d(m,y,S,R,v,M){let D=s[e];return D===void 0?(D={id:m.id,object:m,geometry:y,material:S,materialVariant:c(m),groupOrder:R,renderOrder:m.renderOrder,z:v,group:M},s[e]=D):(D.id=m.id,D.object=m,D.geometry=y,D.material=S,D.materialVariant=c(m),D.groupOrder=R,D.renderOrder=m.renderOrder,D.z=v,D.group=M),e++,D}function h(m,y,S,R,v,M){const D=d(m,y,S,R,v,M);S.transmission>0?r.push(D):S.transparent===!0?a.push(D):t.push(D)}function p(m,y,S,R,v,M){const D=d(m,y,S,R,v,M);S.transmission>0?r.unshift(D):S.transparent===!0?a.unshift(D):t.unshift(D)}function x(m,y,S){t.length>1&&t.sort(m||tb),r.length>1&&r.sort(y||Ig),a.length>1&&a.sort(y||Ig),S&&(t.reverse(),r.reverse(),a.reverse())}function _(){for(let m=e,y=s.length;m<y;m++){const S=s[m];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:h,unshift:p,finish:_,sort:x}}function nb(){let s=new WeakMap;function e(r,a){const l=s.get(r);let c;return l===void 0?(c=new Ug,s.set(r,[c])):a>=l.length?(c=new Ug,l.push(c)):c=l[a],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function ib(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new Tt};break;case"SpotLight":t={position:new j,direction:new j,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new j,halfWidth:new j,halfHeight:new j};break}return s[e.id]=t,t}}}function rb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let sb=0;function ab(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ob(s){const e=new ib,t=rb(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new j);const a=new j,l=new on,c=new on;function d(p){let x=0,_=0,m=0;for(let I=0;I<9;I++)r.probe[I].set(0,0,0);let y=0,S=0,R=0,v=0,M=0,D=0,U=0,A=0,O=0,F=0,V=0;p.sort(ab);for(let I=0,Y=p.length;I<Y;I++){const W=p[I],K=W.color,ae=W.intensity,ye=W.distance;let ie=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===ma?ie=W.shadow.map.texture:ie=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)x+=K.r*ae,_+=K.g*ae,m+=K.b*ae;else if(W.isLightProbe){for(let fe=0;fe<9;fe++)r.probe[fe].addScaledVector(W.sh.coefficients[fe],ae);V++}else if(W.isDirectionalLight){const fe=e.get(W);if(fe.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const te=W.shadow,J=t.get(W);J.shadowIntensity=te.intensity,J.shadowBias=te.bias,J.shadowNormalBias=te.normalBias,J.shadowRadius=te.radius,J.shadowMapSize=te.mapSize,r.directionalShadow[y]=J,r.directionalShadowMap[y]=ie,r.directionalShadowMatrix[y]=W.shadow.matrix,D++}r.directional[y]=fe,y++}else if(W.isSpotLight){const fe=e.get(W);fe.position.setFromMatrixPosition(W.matrixWorld),fe.color.copy(K).multiplyScalar(ae),fe.distance=ye,fe.coneCos=Math.cos(W.angle),fe.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),fe.decay=W.decay,r.spot[R]=fe;const te=W.shadow;if(W.map&&(r.spotLightMap[O]=W.map,O++,te.updateMatrices(W),W.castShadow&&F++),r.spotLightMatrix[R]=te.matrix,W.castShadow){const J=t.get(W);J.shadowIntensity=te.intensity,J.shadowBias=te.bias,J.shadowNormalBias=te.normalBias,J.shadowRadius=te.radius,J.shadowMapSize=te.mapSize,r.spotShadow[R]=J,r.spotShadowMap[R]=ie,A++}R++}else if(W.isRectAreaLight){const fe=e.get(W);fe.color.copy(K).multiplyScalar(ae),fe.halfWidth.set(W.width*.5,0,0),fe.halfHeight.set(0,W.height*.5,0),r.rectArea[v]=fe,v++}else if(W.isPointLight){const fe=e.get(W);if(fe.color.copy(W.color).multiplyScalar(W.intensity),fe.distance=W.distance,fe.decay=W.decay,W.castShadow){const te=W.shadow,J=t.get(W);J.shadowIntensity=te.intensity,J.shadowBias=te.bias,J.shadowNormalBias=te.normalBias,J.shadowRadius=te.radius,J.shadowMapSize=te.mapSize,J.shadowCameraNear=te.camera.near,J.shadowCameraFar=te.camera.far,r.pointShadow[S]=J,r.pointShadowMap[S]=ie,r.pointShadowMatrix[S]=W.shadow.matrix,U++}r.point[S]=fe,S++}else if(W.isHemisphereLight){const fe=e.get(W);fe.skyColor.copy(W.color).multiplyScalar(ae),fe.groundColor.copy(W.groundColor).multiplyScalar(ae),r.hemi[M]=fe,M++}}v>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=qe.LTC_FLOAT_1,r.rectAreaLTC2=qe.LTC_FLOAT_2):(r.rectAreaLTC1=qe.LTC_HALF_1,r.rectAreaLTC2=qe.LTC_HALF_2)),r.ambient[0]=x,r.ambient[1]=_,r.ambient[2]=m;const T=r.hash;(T.directionalLength!==y||T.pointLength!==S||T.spotLength!==R||T.rectAreaLength!==v||T.hemiLength!==M||T.numDirectionalShadows!==D||T.numPointShadows!==U||T.numSpotShadows!==A||T.numSpotMaps!==O||T.numLightProbes!==V)&&(r.directional.length=y,r.spot.length=R,r.rectArea.length=v,r.point.length=S,r.hemi.length=M,r.directionalShadow.length=D,r.directionalShadowMap.length=D,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=D,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=A+O-F,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=V,T.directionalLength=y,T.pointLength=S,T.spotLength=R,T.rectAreaLength=v,T.hemiLength=M,T.numDirectionalShadows=D,T.numPointShadows=U,T.numSpotShadows=A,T.numSpotMaps=O,T.numLightProbes=V,r.version=sb++)}function h(p,x){let _=0,m=0,y=0,S=0,R=0;const v=x.matrixWorldInverse;for(let M=0,D=p.length;M<D;M++){const U=p[M];if(U.isDirectionalLight){const A=r.directional[_];A.direction.setFromMatrixPosition(U.matrixWorld),a.setFromMatrixPosition(U.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(v),_++}else if(U.isSpotLight){const A=r.spot[y];A.position.setFromMatrixPosition(U.matrixWorld),A.position.applyMatrix4(v),A.direction.setFromMatrixPosition(U.matrixWorld),a.setFromMatrixPosition(U.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(v),y++}else if(U.isRectAreaLight){const A=r.rectArea[S];A.position.setFromMatrixPosition(U.matrixWorld),A.position.applyMatrix4(v),c.identity(),l.copy(U.matrixWorld),l.premultiply(v),c.extractRotation(l),A.halfWidth.set(U.width*.5,0,0),A.halfHeight.set(0,U.height*.5,0),A.halfWidth.applyMatrix4(c),A.halfHeight.applyMatrix4(c),S++}else if(U.isPointLight){const A=r.point[m];A.position.setFromMatrixPosition(U.matrixWorld),A.position.applyMatrix4(v),m++}else if(U.isHemisphereLight){const A=r.hemi[R];A.direction.setFromMatrixPosition(U.matrixWorld),A.direction.transformDirection(v),R++}}}return{setup:d,setupView:h,state:r}}function Fg(s){const e=new ob(s),t=[],r=[],a=[];function l(m){_.camera=m,t.length=0,r.length=0,a.length=0}function c(m){t.push(m)}function d(m){r.push(m)}function h(m){a.push(m)}function p(){e.setup(t)}function x(m){e.setupView(t,m)}const _={lightsArray:t,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:_,setupLights:p,setupLightsView:x,pushLight:c,pushShadow:d,pushLightProbeGrid:h}}function lb(s){let e=new WeakMap;function t(a,l=0){const c=e.get(a);let d;return c===void 0?(d=new Fg(s),e.set(a,[d])):l>=c.length?(d=new Fg(s),c.push(d)):d=c[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ub=`uniform sampler2D shadow_pass;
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
}`,db=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],fb=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Og=new on,Jo=new j,bf=new j;function hb(s,e,t){let r=new Hh;const a=new Xe,l=new Xe,c=new Mn,d=new _1,h=new y1,p={},x=t.maxTextureSize,_={[Kr]:Ri,[Ri]:Kr,[cr]:cr},m=new Rr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:cb,fragmentShader:ub}),y=m.clone();y.defines.HORIZONTAL_PASS=1;const S=new yn;S.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Ze(S,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wc;let M=this.type;this.render=function(F,V,T){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||F.length===0)return;this.type===Gg&&(wt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Wc);const I=s.getRenderTarget(),Y=s.getActiveCubeFace(),W=s.getActiveMipmapLevel(),K=s.state;K.setBlending(qr),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const ae=M!==this.type;ae&&V.traverse(function(ye){ye.material&&(Array.isArray(ye.material)?ye.material.forEach(ie=>ie.needsUpdate=!0):ye.material.needsUpdate=!0)});for(let ye=0,ie=F.length;ye<ie;ye++){const fe=F[ye],te=fe.shadow;if(te===void 0){wt("WebGLShadowMap:",fe,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;a.copy(te.mapSize);const J=te.getFrameExtents();a.multiply(J),l.copy(te.mapSize),(a.x>x||a.y>x)&&(a.x>x&&(l.x=Math.floor(x/J.x),a.x=l.x*J.x,te.mapSize.x=l.x),a.y>x&&(l.y=Math.floor(x/J.y),a.y=l.y*J.y,te.mapSize.y=l.y));const xe=s.state.buffers.depth.getReversed();if(te.camera._reversedDepth=xe,te.map===null||ae===!0){if(te.map!==null&&(te.map.depthTexture!==null&&(te.map.depthTexture.dispose(),te.map.depthTexture=null),te.map.dispose()),this.type===Qo){if(fe.isPointLight){wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}te.map=new Ar(a.x,a.y,{format:ma,type:Jr,minFilter:li,magFilter:li,generateMipmaps:!1}),te.map.texture.name=fe.name+".shadowMap",te.map.depthTexture=new fo(a.x,a.y,br),te.map.depthTexture.name=fe.name+".shadowMapDepth",te.map.depthTexture.format=Qr,te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=Jn,te.map.depthTexture.magFilter=Jn}else fe.isPointLight?(te.map=new Ex(a.x),te.map.depthTexture=new Fy(a.x,Cr)):(te.map=new Ar(a.x,a.y),te.map.depthTexture=new fo(a.x,a.y,Cr)),te.map.depthTexture.name=fe.name+".shadowMap",te.map.depthTexture.format=Qr,this.type===Wc?(te.map.depthTexture.compareFunction=xe?Oh:Fh,te.map.depthTexture.minFilter=li,te.map.depthTexture.magFilter=li):(te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=Jn,te.map.depthTexture.magFilter=Jn);te.camera.updateProjectionMatrix()}const he=te.map.isWebGLCubeRenderTarget?6:1;for(let H=0;H<he;H++){if(te.map.isWebGLCubeRenderTarget)s.setRenderTarget(te.map,H),s.clear();else{H===0&&(s.setRenderTarget(te.map),s.clear());const se=te.getViewport(H);c.set(l.x*se.x,l.y*se.y,l.x*se.z,l.y*se.w),K.viewport(c)}if(fe.isPointLight){const se=te.camera,Ye=te.matrix,nt=fe.distance||se.far;nt!==se.far&&(se.far=nt,se.updateProjectionMatrix()),Jo.setFromMatrixPosition(fe.matrixWorld),se.position.copy(Jo),bf.copy(se.position),bf.add(db[H]),se.up.copy(fb[H]),se.lookAt(bf),se.updateMatrixWorld(),Ye.makeTranslation(-Jo.x,-Jo.y,-Jo.z),Og.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),te._frustum.setFromProjectionMatrix(Og,se.coordinateSystem,se.reversedDepth)}else te.updateMatrices(fe);r=te.getFrustum(),A(V,T,te.camera,fe,this.type)}te.isPointLightShadow!==!0&&this.type===Qo&&D(te,T),te.needsUpdate=!1}M=this.type,v.needsUpdate=!1,s.setRenderTarget(I,Y,W)};function D(F,V){const T=e.update(R);m.defines.VSM_SAMPLES!==F.blurSamples&&(m.defines.VSM_SAMPLES=F.blurSamples,y.defines.VSM_SAMPLES=F.blurSamples,m.needsUpdate=!0,y.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Ar(a.x,a.y,{format:ma,type:Jr})),m.uniforms.shadow_pass.value=F.map.depthTexture,m.uniforms.resolution.value=F.mapSize,m.uniforms.radius.value=F.radius,s.setRenderTarget(F.mapPass),s.clear(),s.renderBufferDirect(V,null,T,m,R,null),y.uniforms.shadow_pass.value=F.mapPass.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,s.setRenderTarget(F.map),s.clear(),s.renderBufferDirect(V,null,T,y,R,null)}function U(F,V,T,I){let Y=null;const W=T.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(W!==void 0)Y=W;else if(Y=T.isPointLight===!0?h:d,s.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0||V.alphaToCoverage===!0){const K=Y.uuid,ae=V.uuid;let ye=p[K];ye===void 0&&(ye={},p[K]=ye);let ie=ye[ae];ie===void 0&&(ie=Y.clone(),ye[ae]=ie,V.addEventListener("dispose",O)),Y=ie}if(Y.visible=V.visible,Y.wireframe=V.wireframe,I===Qo?Y.side=V.shadowSide!==null?V.shadowSide:V.side:Y.side=V.shadowSide!==null?V.shadowSide:_[V.side],Y.alphaMap=V.alphaMap,Y.alphaTest=V.alphaToCoverage===!0?.5:V.alphaTest,Y.map=V.map,Y.clipShadows=V.clipShadows,Y.clippingPlanes=V.clippingPlanes,Y.clipIntersection=V.clipIntersection,Y.displacementMap=V.displacementMap,Y.displacementScale=V.displacementScale,Y.displacementBias=V.displacementBias,Y.wireframeLinewidth=V.wireframeLinewidth,Y.linewidth=V.linewidth,T.isPointLight===!0&&Y.isMeshDistanceMaterial===!0){const K=s.properties.get(Y);K.light=T}return Y}function A(F,V,T,I,Y){if(F.visible===!1)return;if(F.layers.test(V.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&Y===Qo)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,F.matrixWorld);const ae=e.update(F),ye=F.material;if(Array.isArray(ye)){const ie=ae.groups;for(let fe=0,te=ie.length;fe<te;fe++){const J=ie[fe],xe=ye[J.materialIndex];if(xe&&xe.visible){const he=U(F,xe,I,Y);F.onBeforeShadow(s,F,V,T,ae,he,J),s.renderBufferDirect(T,null,ae,he,F,J),F.onAfterShadow(s,F,V,T,ae,he,J)}}}else if(ye.visible){const ie=U(F,ye,I,Y);F.onBeforeShadow(s,F,V,T,ae,ie,null),s.renderBufferDirect(T,null,ae,ie,F,null),F.onAfterShadow(s,F,V,T,ae,ie,null)}}const K=F.children;for(let ae=0,ye=K.length;ae<ye;ae++)A(K[ae],V,T,I,Y)}function O(F){F.target.removeEventListener("dispose",O);for(const T in p){const I=p[T],Y=F.target.uuid;Y in I&&(I[Y].dispose(),delete I[Y])}}}function pb(s,e){function t(){let $=!1;const ze=new Mn;let Z=null;const Pe=new Mn(0,0,0,0);return{setMask:function(Ce){Z!==Ce&&!$&&(s.colorMask(Ce,Ce,Ce,Ce),Z=Ce)},setLocked:function(Ce){$=Ce},setClear:function(Ce,Te,tt,Qe,Rt){Rt===!0&&(Ce*=Qe,Te*=Qe,tt*=Qe),ze.set(Ce,Te,tt,Qe),Pe.equals(ze)===!1&&(s.clearColor(Ce,Te,tt,Qe),Pe.copy(ze))},reset:function(){$=!1,Z=null,Pe.set(-1,0,0,0)}}}function r(){let $=!1,ze=!1,Z=null,Pe=null,Ce=null;return{setReversed:function(Te){if(ze!==Te){const tt=e.get("EXT_clip_control");Te?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ze=Te;const Qe=Ce;Ce=null,this.setClear(Qe)}},getReversed:function(){return ze},setTest:function(Te){Te?Se(s.DEPTH_TEST):je(s.DEPTH_TEST)},setMask:function(Te){Z!==Te&&!$&&(s.depthMask(Te),Z=Te)},setFunc:function(Te){if(ze&&(Te=q_[Te]),Pe!==Te){switch(Te){case Df:s.depthFunc(s.NEVER);break;case If:s.depthFunc(s.ALWAYS);break;case Uf:s.depthFunc(s.LESS);break;case co:s.depthFunc(s.LEQUAL);break;case Ff:s.depthFunc(s.EQUAL);break;case Of:s.depthFunc(s.GEQUAL);break;case kf:s.depthFunc(s.GREATER);break;case zf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Pe=Te}},setLocked:function(Te){$=Te},setClear:function(Te){Ce!==Te&&(Ce=Te,ze&&(Te=1-Te),s.clearDepth(Te))},reset:function(){$=!1,Z=null,Pe=null,Ce=null,ze=!1}}}function a(){let $=!1,ze=null,Z=null,Pe=null,Ce=null,Te=null,tt=null,Qe=null,Rt=null;return{setTest:function(kt){$||(kt?Se(s.STENCIL_TEST):je(s.STENCIL_TEST))},setMask:function(kt){ze!==kt&&!$&&(s.stencilMask(kt),ze=kt)},setFunc:function(kt,cn,Cn){(Z!==kt||Pe!==cn||Ce!==Cn)&&(s.stencilFunc(kt,cn,Cn),Z=kt,Pe=cn,Ce=Cn)},setOp:function(kt,cn,Cn){(Te!==kt||tt!==cn||Qe!==Cn)&&(s.stencilOp(kt,cn,Cn),Te=kt,tt=cn,Qe=Cn)},setLocked:function(kt){$=kt},setClear:function(kt){Rt!==kt&&(s.clearStencil(kt),Rt=kt)},reset:function(){$=!1,ze=null,Z=null,Pe=null,Ce=null,Te=null,tt=null,Qe=null,Rt=null}}}const l=new t,c=new r,d=new a,h=new WeakMap,p=new WeakMap;let x={},_={},m={},y=new WeakMap,S=[],R=null,v=!1,M=null,D=null,U=null,A=null,O=null,F=null,V=null,T=new Tt(0,0,0),I=0,Y=!1,W=null,K=null,ae=null,ye=null,ie=null;const fe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let te=!1,J=0;const xe=s.getParameter(s.VERSION);xe.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(xe)[1]),te=J>=1):xe.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(xe)[1]),te=J>=2);let he=null,H={};const se=s.getParameter(s.SCISSOR_BOX),Ye=s.getParameter(s.VIEWPORT),nt=new Mn().fromArray(se),et=new Mn().fromArray(Ye);function pe($,ze,Z,Pe){const Ce=new Uint8Array(4),Te=s.createTexture();s.bindTexture($,Te),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let tt=0;tt<Z;tt++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(ze,0,s.RGBA,1,1,Pe,0,s.RGBA,s.UNSIGNED_BYTE,Ce):s.texImage2D(ze+tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ce);return Te}const Ae={};Ae[s.TEXTURE_2D]=pe(s.TEXTURE_2D,s.TEXTURE_2D,1),Ae[s.TEXTURE_CUBE_MAP]=pe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[s.TEXTURE_2D_ARRAY]=pe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ae[s.TEXTURE_3D]=pe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),d.setClear(0),Se(s.DEPTH_TEST),c.setFunc(co),$t(!1),Kt(M0),Se(s.CULL_FACE),bt(qr);function Se($){x[$]!==!0&&(s.enable($),x[$]=!0)}function je($){x[$]!==!1&&(s.disable($),x[$]=!1)}function st($,ze){return m[$]!==ze?(s.bindFramebuffer($,ze),m[$]=ze,$===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=ze),$===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=ze),!0):!1}function at($,ze){let Z=S,Pe=!1;if($){Z=y.get(ze),Z===void 0&&(Z=[],y.set(ze,Z));const Ce=$.textures;if(Z.length!==Ce.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let Te=0,tt=Ce.length;Te<tt;Te++)Z[Te]=s.COLOR_ATTACHMENT0+Te;Z.length=Ce.length,Pe=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,Pe=!0);Pe&&s.drawBuffers(Z)}function Jt($){return R!==$?(s.useProgram($),R=$,!0):!1}const vt={[la]:s.FUNC_ADD,[v_]:s.FUNC_SUBTRACT,[__]:s.FUNC_REVERSE_SUBTRACT};vt[y_]=s.MIN,vt[M_]=s.MAX;const St={[S_]:s.ZERO,[w_]:s.ONE,[b_]:s.SRC_COLOR,[Nf]:s.SRC_ALPHA,[P_]:s.SRC_ALPHA_SATURATE,[C_]:s.DST_COLOR,[T_]:s.DST_ALPHA,[E_]:s.ONE_MINUS_SRC_COLOR,[Lf]:s.ONE_MINUS_SRC_ALPHA,[R_]:s.ONE_MINUS_DST_COLOR,[A_]:s.ONE_MINUS_DST_ALPHA,[N_]:s.CONSTANT_COLOR,[L_]:s.ONE_MINUS_CONSTANT_COLOR,[D_]:s.CONSTANT_ALPHA,[I_]:s.ONE_MINUS_CONSTANT_ALPHA};function bt($,ze,Z,Pe,Ce,Te,tt,Qe,Rt,kt){if($===qr){v===!0&&(je(s.BLEND),v=!1);return}if(v===!1&&(Se(s.BLEND),v=!0),$!==x_){if($!==M||kt!==Y){if((D!==la||O!==la)&&(s.blendEquation(s.FUNC_ADD),D=la,O=la),kt)switch($){case so:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pf:s.blendFunc(s.ONE,s.ONE);break;case S0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case w0:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",$);break}else switch($){case so:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pf:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case S0:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case w0:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",$);break}U=null,A=null,F=null,V=null,T.set(0,0,0),I=0,M=$,Y=kt}return}Ce=Ce||ze,Te=Te||Z,tt=tt||Pe,(ze!==D||Ce!==O)&&(s.blendEquationSeparate(vt[ze],vt[Ce]),D=ze,O=Ce),(Z!==U||Pe!==A||Te!==F||tt!==V)&&(s.blendFuncSeparate(St[Z],St[Pe],St[Te],St[tt]),U=Z,A=Pe,F=Te,V=tt),(Qe.equals(T)===!1||Rt!==I)&&(s.blendColor(Qe.r,Qe.g,Qe.b,Rt),T.copy(Qe),I=Rt),M=$,Y=!1}function Ct($,ze){$.side===cr?je(s.CULL_FACE):Se(s.CULL_FACE);let Z=$.side===Ri;ze&&(Z=!Z),$t(Z),$.blending===so&&$.transparent===!1?bt(qr):bt($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),c.setFunc($.depthFunc),c.setTest($.depthTest),c.setMask($.depthWrite),l.setMask($.colorWrite);const Pe=$.stencilWrite;d.setTest(Pe),Pe&&(d.setMask($.stencilWriteMask),d.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),d.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Wt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Se(s.SAMPLE_ALPHA_TO_COVERAGE):je(s.SAMPLE_ALPHA_TO_COVERAGE)}function $t($){W!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),W=$)}function Kt($){$!==m_?(Se(s.CULL_FACE),$!==K&&($===M0?s.cullFace(s.BACK):$===g_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):je(s.CULL_FACE),K=$}function Bt($){$!==ae&&(te&&s.lineWidth($),ae=$)}function Wt($,ze,Z){$?(Se(s.POLYGON_OFFSET_FILL),(ye!==ze||ie!==Z)&&(ye=ze,ie=Z,c.getReversed()&&(ze=-ze),s.polygonOffset(ze,Z))):je(s.POLYGON_OFFSET_FILL)}function Ft($){$?Se(s.SCISSOR_TEST):je(s.SCISSOR_TEST)}function Ut($){$===void 0&&($=s.TEXTURE0+fe-1),he!==$&&(s.activeTexture($),he=$)}function Q($,ze,Z){Z===void 0&&(he===null?Z=s.TEXTURE0+fe-1:Z=he);let Pe=H[Z];Pe===void 0&&(Pe={type:void 0,texture:void 0},H[Z]=Pe),(Pe.type!==$||Pe.texture!==ze)&&(he!==Z&&(s.activeTexture(Z),he=Z),s.bindTexture($,ze||Ae[$]),Pe.type=$,Pe.texture=ze)}function ln(){const $=H[he];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Lt(){try{s.compressedTexImage2D(...arguments)}catch($){Gt("WebGLState:",$)}}function k(){try{s.compressedTexImage3D(...arguments)}catch($){Gt("WebGLState:",$)}}function b(){try{s.texSubImage2D(...arguments)}catch($){Gt("WebGLState:",$)}}function ne(){try{s.texSubImage3D(...arguments)}catch($){Gt("WebGLState:",$)}}function ce(){try{s.compressedTexSubImage2D(...arguments)}catch($){Gt("WebGLState:",$)}}function ge(){try{s.compressedTexSubImage3D(...arguments)}catch($){Gt("WebGLState:",$)}}function Le(){try{s.texStorage2D(...arguments)}catch($){Gt("WebGLState:",$)}}function Ge(){try{s.texStorage3D(...arguments)}catch($){Gt("WebGLState:",$)}}function Me(){try{s.texImage2D(...arguments)}catch($){Gt("WebGLState:",$)}}function we(){try{s.texImage3D(...arguments)}catch($){Gt("WebGLState:",$)}}function Ve($){return _[$]!==void 0?_[$]:s.getParameter($)}function Ke($,ze){_[$]!==ze&&(s.pixelStorei($,ze),_[$]=ze)}function He($){nt.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),nt.copy($))}function Oe($){et.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),et.copy($))}function ot($,ze){let Z=p.get(ze);Z===void 0&&(Z=new WeakMap,p.set(ze,Z));let Pe=Z.get($);Pe===void 0&&(Pe=s.getUniformBlockIndex(ze,$.name),Z.set($,Pe))}function lt($,ze){const Pe=p.get(ze).get($);h.get(ze)!==Pe&&(s.uniformBlockBinding(ze,Pe,$.__bindingPointIndex),h.set(ze,Pe))}function pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),x={},_={},he=null,H={},m={},y=new WeakMap,S=[],R=null,v=!1,M=null,D=null,U=null,A=null,O=null,F=null,V=null,T=new Tt(0,0,0),I=0,Y=!1,W=null,K=null,ae=null,ye=null,ie=null,nt.set(0,0,s.canvas.width,s.canvas.height),et.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),d.reset()}return{buffers:{color:l,depth:c,stencil:d},enable:Se,disable:je,bindFramebuffer:st,drawBuffers:at,useProgram:Jt,setBlending:bt,setMaterial:Ct,setFlipSided:$t,setCullFace:Kt,setLineWidth:Bt,setPolygonOffset:Wt,setScissorTest:Ft,activeTexture:Ut,bindTexture:Q,unbindTexture:ln,compressedTexImage2D:Lt,compressedTexImage3D:k,texImage2D:Me,texImage3D:we,pixelStorei:Ke,getParameter:Ve,updateUBOMapping:ot,uniformBlockBinding:lt,texStorage2D:Le,texStorage3D:Ge,texSubImage2D:b,texSubImage3D:ne,compressedTexSubImage2D:ce,compressedTexSubImage3D:ge,scissor:He,viewport:Oe,reset:pt}}function mb(s,e,t,r,a,l,c){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Xe,x=new WeakMap,_=new Set;let m;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function R(k,b){return S?new OffscreenCanvas(k,b):tu("canvas")}function v(k,b,ne){let ce=1;const ge=Lt(k);if((ge.width>ne||ge.height>ne)&&(ce=ne/Math.max(ge.width,ge.height)),ce<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const Le=Math.floor(ce*ge.width),Ge=Math.floor(ce*ge.height);m===void 0&&(m=R(Le,Ge));const Me=b?R(Le,Ge):m;return Me.width=Le,Me.height=Ge,Me.getContext("2d").drawImage(k,0,0,Le,Ge),wt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Le+"x"+Ge+")."),Me}else return"data"in k&&wt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),k;return k}function M(k){return k.generateMipmaps}function D(k){s.generateMipmap(k)}function U(k){return k.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?s.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(k,b,ne,ce,ge,Le=!1){if(k!==null){if(s[k]!==void 0)return s[k];wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Ge;ce&&(Ge=e.get("EXT_texture_norm16"),Ge||wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Me=b;if(b===s.RED&&(ne===s.FLOAT&&(Me=s.R32F),ne===s.HALF_FLOAT&&(Me=s.R16F),ne===s.UNSIGNED_BYTE&&(Me=s.R8),ne===s.UNSIGNED_SHORT&&Ge&&(Me=Ge.R16_EXT),ne===s.SHORT&&Ge&&(Me=Ge.R16_SNORM_EXT)),b===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(Me=s.R8UI),ne===s.UNSIGNED_SHORT&&(Me=s.R16UI),ne===s.UNSIGNED_INT&&(Me=s.R32UI),ne===s.BYTE&&(Me=s.R8I),ne===s.SHORT&&(Me=s.R16I),ne===s.INT&&(Me=s.R32I)),b===s.RG&&(ne===s.FLOAT&&(Me=s.RG32F),ne===s.HALF_FLOAT&&(Me=s.RG16F),ne===s.UNSIGNED_BYTE&&(Me=s.RG8),ne===s.UNSIGNED_SHORT&&Ge&&(Me=Ge.RG16_EXT),ne===s.SHORT&&Ge&&(Me=Ge.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(Me=s.RG8UI),ne===s.UNSIGNED_SHORT&&(Me=s.RG16UI),ne===s.UNSIGNED_INT&&(Me=s.RG32UI),ne===s.BYTE&&(Me=s.RG8I),ne===s.SHORT&&(Me=s.RG16I),ne===s.INT&&(Me=s.RG32I)),b===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(Me=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(Me=s.RGB16UI),ne===s.UNSIGNED_INT&&(Me=s.RGB32UI),ne===s.BYTE&&(Me=s.RGB8I),ne===s.SHORT&&(Me=s.RGB16I),ne===s.INT&&(Me=s.RGB32I)),b===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(Me=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(Me=s.RGBA16UI),ne===s.UNSIGNED_INT&&(Me=s.RGBA32UI),ne===s.BYTE&&(Me=s.RGBA8I),ne===s.SHORT&&(Me=s.RGBA16I),ne===s.INT&&(Me=s.RGBA32I)),b===s.RGB&&(ne===s.UNSIGNED_SHORT&&Ge&&(Me=Ge.RGB16_EXT),ne===s.SHORT&&Ge&&(Me=Ge.RGB16_SNORM_EXT),ne===s.UNSIGNED_INT_5_9_9_9_REV&&(Me=s.RGB9_E5),ne===s.UNSIGNED_INT_10F_11F_11F_REV&&(Me=s.R11F_G11F_B10F)),b===s.RGBA){const we=Le?eu:Vt.getTransfer(ge);ne===s.FLOAT&&(Me=s.RGBA32F),ne===s.HALF_FLOAT&&(Me=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(Me=we===en?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT&&Ge&&(Me=Ge.RGBA16_EXT),ne===s.SHORT&&Ge&&(Me=Ge.RGBA16_SNORM_EXT),ne===s.UNSIGNED_SHORT_4_4_4_4&&(Me=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(Me=s.RGB5_A1)}return(Me===s.R16F||Me===s.R32F||Me===s.RG16F||Me===s.RG32F||Me===s.RGBA16F||Me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function O(k,b){let ne;return k?b===null||b===Cr||b===cl?ne=s.DEPTH24_STENCIL8:b===br?ne=s.DEPTH32F_STENCIL8:b===ll&&(ne=s.DEPTH24_STENCIL8,wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Cr||b===cl?ne=s.DEPTH_COMPONENT24:b===br?ne=s.DEPTH_COMPONENT32F:b===ll&&(ne=s.DEPTH_COMPONENT16),ne}function F(k,b){return M(k)===!0||k.isFramebufferTexture&&k.minFilter!==Jn&&k.minFilter!==li?Math.log2(Math.max(b.width,b.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?b.mipmaps.length:1}function V(k){const b=k.target;b.removeEventListener("dispose",V),I(b),b.isVideoTexture&&x.delete(b),b.isHTMLTexture&&_.delete(b)}function T(k){const b=k.target;b.removeEventListener("dispose",T),W(b)}function I(k){const b=r.get(k);if(b.__webglInit===void 0)return;const ne=k.source,ce=y.get(ne);if(ce){const ge=ce[b.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&Y(k),Object.keys(ce).length===0&&y.delete(ne)}r.remove(k)}function Y(k){const b=r.get(k);s.deleteTexture(b.__webglTexture);const ne=k.source,ce=y.get(ne);delete ce[b.__cacheKey],c.memory.textures--}function W(k){const b=r.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),r.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(b.__webglFramebuffer[ce]))for(let ge=0;ge<b.__webglFramebuffer[ce].length;ge++)s.deleteFramebuffer(b.__webglFramebuffer[ce][ge]);else s.deleteFramebuffer(b.__webglFramebuffer[ce]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[ce])}else{if(Array.isArray(b.__webglFramebuffer))for(let ce=0;ce<b.__webglFramebuffer.length;ce++)s.deleteFramebuffer(b.__webglFramebuffer[ce]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ce=0;ce<b.__webglColorRenderbuffer.length;ce++)b.__webglColorRenderbuffer[ce]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[ce]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ne=k.textures;for(let ce=0,ge=ne.length;ce<ge;ce++){const Le=r.get(ne[ce]);Le.__webglTexture&&(s.deleteTexture(Le.__webglTexture),c.memory.textures--),r.remove(ne[ce])}r.remove(k)}let K=0;function ae(){K=0}function ye(){return K}function ie(k){K=k}function fe(){const k=K;return k>=a.maxTextures&&wt("WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+a.maxTextures),K+=1,k}function te(k){const b=[];return b.push(k.wrapS),b.push(k.wrapT),b.push(k.wrapR||0),b.push(k.magFilter),b.push(k.minFilter),b.push(k.anisotropy),b.push(k.internalFormat),b.push(k.format),b.push(k.type),b.push(k.generateMipmaps),b.push(k.premultiplyAlpha),b.push(k.flipY),b.push(k.unpackAlignment),b.push(k.colorSpace),b.join()}function J(k,b){const ne=r.get(k);if(k.isVideoTexture&&Q(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&ne.__version!==k.version){const ce=k.image;if(ce===null)wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)wt("WebGLRenderer: Texture marked for update but image is incomplete");else{je(ne,k,b);return}}else k.isExternalTexture&&(ne.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+b)}function xe(k,b){const ne=r.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ne.__version!==k.version){je(ne,k,b);return}else k.isExternalTexture&&(ne.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+b)}function he(k,b){const ne=r.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ne.__version!==k.version){je(ne,k,b);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+b)}function H(k,b){const ne=r.get(k);if(k.isCubeDepthTexture!==!0&&k.version>0&&ne.__version!==k.version){st(ne,k,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+b)}const se={[Bf]:s.REPEAT,[$r]:s.CLAMP_TO_EDGE,[Vf]:s.MIRRORED_REPEAT},Ye={[Jn]:s.NEAREST,[O_]:s.NEAREST_MIPMAP_NEAREST,[fc]:s.NEAREST_MIPMAP_LINEAR,[li]:s.LINEAR,[Gd]:s.LINEAR_MIPMAP_NEAREST,[fa]:s.LINEAR_MIPMAP_LINEAR},nt={[B_]:s.NEVER,[X_]:s.ALWAYS,[V_]:s.LESS,[Fh]:s.LEQUAL,[H_]:s.EQUAL,[Oh]:s.GEQUAL,[G_]:s.GREATER,[W_]:s.NOTEQUAL};function et(k,b){if(b.type===br&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===li||b.magFilter===Gd||b.magFilter===fc||b.magFilter===fa||b.minFilter===li||b.minFilter===Gd||b.minFilter===fc||b.minFilter===fa)&&wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(k,s.TEXTURE_WRAP_S,se[b.wrapS]),s.texParameteri(k,s.TEXTURE_WRAP_T,se[b.wrapT]),(k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY)&&s.texParameteri(k,s.TEXTURE_WRAP_R,se[b.wrapR]),s.texParameteri(k,s.TEXTURE_MAG_FILTER,Ye[b.magFilter]),s.texParameteri(k,s.TEXTURE_MIN_FILTER,Ye[b.minFilter]),b.compareFunction&&(s.texParameteri(k,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(k,s.TEXTURE_COMPARE_FUNC,nt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Jn||b.minFilter!==fc&&b.minFilter!==fa||b.type===br&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(k,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function pe(k,b){let ne=!1;k.__webglInit===void 0&&(k.__webglInit=!0,b.addEventListener("dispose",V));const ce=b.source;let ge=y.get(ce);ge===void 0&&(ge={},y.set(ce,ge));const Le=te(b);if(Le!==k.__cacheKey){ge[Le]===void 0&&(ge[Le]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,ne=!0),ge[Le].usedTimes++;const Ge=ge[k.__cacheKey];Ge!==void 0&&(ge[k.__cacheKey].usedTimes--,Ge.usedTimes===0&&Y(b)),k.__cacheKey=Le,k.__webglTexture=ge[Le].texture}return ne}function Ae(k,b,ne){return Math.floor(Math.floor(k/ne)/b)}function Se(k,b,ne,ce){const Le=k.updateRanges;if(Le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,ne,ce,b.data);else{Le.sort((Ke,He)=>Ke.start-He.start);let Ge=0;for(let Ke=1;Ke<Le.length;Ke++){const He=Le[Ge],Oe=Le[Ke],ot=He.start+He.count,lt=Ae(Oe.start,b.width,4),pt=Ae(He.start,b.width,4);Oe.start<=ot+1&&lt===pt&&Ae(Oe.start+Oe.count-1,b.width,4)===lt?He.count=Math.max(He.count,Oe.start+Oe.count-He.start):(++Ge,Le[Ge]=Oe)}Le.length=Ge+1;const Me=t.getParameter(s.UNPACK_ROW_LENGTH),we=t.getParameter(s.UNPACK_SKIP_PIXELS),Ve=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Ke=0,He=Le.length;Ke<He;Ke++){const Oe=Le[Ke],ot=Math.floor(Oe.start/4),lt=Math.ceil(Oe.count/4),pt=ot%b.width,$=Math.floor(ot/b.width),ze=lt,Z=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),t.pixelStorei(s.UNPACK_SKIP_ROWS,$),t.texSubImage2D(s.TEXTURE_2D,0,pt,$,ze,Z,ne,ce,b.data)}k.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Me),t.pixelStorei(s.UNPACK_SKIP_PIXELS,we),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ve)}}function je(k,b,ne){let ce=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ce=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ce=s.TEXTURE_3D);const ge=pe(k,b),Le=b.source;t.bindTexture(ce,k.__webglTexture,s.TEXTURE0+ne);const Ge=r.get(Le);if(Le.version!==Ge.__version||ge===!0){if(t.activeTexture(s.TEXTURE0+ne),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const Z=Vt.getPrimaries(Vt.workingColorSpace),Pe=b.colorSpace===As?null:Vt.getPrimaries(b.colorSpace),Ce=b.colorSpace===As||Z===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let we=v(b.image,!1,a.maxTextureSize);we=ln(b,we);const Ve=l.convert(b.format,b.colorSpace),Ke=l.convert(b.type);let He=A(b.internalFormat,Ve,Ke,b.normalized,b.colorSpace,b.isVideoTexture);et(ce,b);let Oe;const ot=b.mipmaps,lt=b.isVideoTexture!==!0,pt=Ge.__version===void 0||ge===!0,$=Le.dataReady,ze=F(b,we);if(b.isDepthTexture)He=O(b.format===ha,b.type),pt&&(lt?t.texStorage2D(s.TEXTURE_2D,1,He,we.width,we.height):t.texImage2D(s.TEXTURE_2D,0,He,we.width,we.height,0,Ve,Ke,null));else if(b.isDataTexture)if(ot.length>0){lt&&pt&&t.texStorage2D(s.TEXTURE_2D,ze,He,ot[0].width,ot[0].height);for(let Z=0,Pe=ot.length;Z<Pe;Z++)Oe=ot[Z],lt?$&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,Oe.width,Oe.height,Ve,Ke,Oe.data):t.texImage2D(s.TEXTURE_2D,Z,He,Oe.width,Oe.height,0,Ve,Ke,Oe.data);b.generateMipmaps=!1}else lt?(pt&&t.texStorage2D(s.TEXTURE_2D,ze,He,we.width,we.height),$&&Se(b,we,Ve,Ke)):t.texImage2D(s.TEXTURE_2D,0,He,we.width,we.height,0,Ve,Ke,we.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){lt&&pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ze,He,ot[0].width,ot[0].height,we.depth);for(let Z=0,Pe=ot.length;Z<Pe;Z++)if(Oe=ot[Z],b.format!==dr)if(Ve!==null)if(lt){if($)if(b.layerUpdates.size>0){const Ce=pg(Oe.width,Oe.height,b.format,b.type);for(const Te of b.layerUpdates){const tt=Oe.data.subarray(Te*Ce/Oe.data.BYTES_PER_ELEMENT,(Te+1)*Ce/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,Te,Oe.width,Oe.height,1,Ve,tt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Oe.width,Oe.height,we.depth,Ve,Oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,He,Oe.width,Oe.height,we.depth,0,Oe.data,0,0);else wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?$&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Oe.width,Oe.height,we.depth,Ve,Ke,Oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Z,He,Oe.width,Oe.height,we.depth,0,Ve,Ke,Oe.data)}else{lt&&pt&&t.texStorage2D(s.TEXTURE_2D,ze,He,ot[0].width,ot[0].height);for(let Z=0,Pe=ot.length;Z<Pe;Z++)Oe=ot[Z],b.format!==dr?Ve!==null?lt?$&&t.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,Oe.width,Oe.height,Ve,Oe.data):t.compressedTexImage2D(s.TEXTURE_2D,Z,He,Oe.width,Oe.height,0,Oe.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?$&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,Oe.width,Oe.height,Ve,Ke,Oe.data):t.texImage2D(s.TEXTURE_2D,Z,He,Oe.width,Oe.height,0,Ve,Ke,Oe.data)}else if(b.isDataArrayTexture)if(lt){if(pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ze,He,we.width,we.height,we.depth),$)if(b.layerUpdates.size>0){const Z=pg(we.width,we.height,b.format,b.type);for(const Pe of b.layerUpdates){const Ce=we.data.subarray(Pe*Z/we.data.BYTES_PER_ELEMENT,(Pe+1)*Z/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Pe,we.width,we.height,1,Ve,Ke,Ce)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Ve,Ke,we.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,He,we.width,we.height,we.depth,0,Ve,Ke,we.data);else if(b.isData3DTexture)lt?(pt&&t.texStorage3D(s.TEXTURE_3D,ze,He,we.width,we.height,we.depth),$&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Ve,Ke,we.data)):t.texImage3D(s.TEXTURE_3D,0,He,we.width,we.height,we.depth,0,Ve,Ke,we.data);else if(b.isFramebufferTexture){if(pt)if(lt)t.texStorage2D(s.TEXTURE_2D,ze,He,we.width,we.height);else{let Z=we.width,Pe=we.height;for(let Ce=0;Ce<ze;Ce++)t.texImage2D(s.TEXTURE_2D,Ce,He,Z,Pe,0,Ve,Ke,null),Z>>=1,Pe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){const Z=s.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),we.parentNode!==Z){Z.appendChild(we),_.add(b),Z.onpaint=Pe=>{const Ce=Pe.changedElements;for(const Te of _)Ce.includes(Te.image)&&(Te.needsUpdate=!0)},Z.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,we);else{const Ce=s.RGBA,Te=s.RGBA,tt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ce,Te,tt,we)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ot.length>0){if(lt&&pt){const Z=Lt(ot[0]);t.texStorage2D(s.TEXTURE_2D,ze,He,Z.width,Z.height)}for(let Z=0,Pe=ot.length;Z<Pe;Z++)Oe=ot[Z],lt?$&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,Ve,Ke,Oe):t.texImage2D(s.TEXTURE_2D,Z,He,Ve,Ke,Oe);b.generateMipmaps=!1}else if(lt){if(pt){const Z=Lt(we);t.texStorage2D(s.TEXTURE_2D,ze,He,Z.width,Z.height)}$&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ve,Ke,we)}else t.texImage2D(s.TEXTURE_2D,0,He,Ve,Ke,we);M(b)&&D(ce),Ge.__version=Le.version,b.onUpdate&&b.onUpdate(b)}k.__version=b.version}function st(k,b,ne){if(b.image.length!==6)return;const ce=pe(k,b),ge=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+ne);const Le=r.get(ge);if(ge.version!==Le.__version||ce===!0){t.activeTexture(s.TEXTURE0+ne);const Ge=Vt.getPrimaries(Vt.workingColorSpace),Me=b.colorSpace===As?null:Vt.getPrimaries(b.colorSpace),we=b.colorSpace===As||Ge===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Ve=b.isCompressedTexture||b.image[0].isCompressedTexture,Ke=b.image[0]&&b.image[0].isDataTexture,He=[];for(let Te=0;Te<6;Te++)!Ve&&!Ke?He[Te]=v(b.image[Te],!0,a.maxCubemapSize):He[Te]=Ke?b.image[Te].image:b.image[Te],He[Te]=ln(b,He[Te]);const Oe=He[0],ot=l.convert(b.format,b.colorSpace),lt=l.convert(b.type),pt=A(b.internalFormat,ot,lt,b.normalized,b.colorSpace),$=b.isVideoTexture!==!0,ze=Le.__version===void 0||ce===!0,Z=ge.dataReady;let Pe=F(b,Oe);et(s.TEXTURE_CUBE_MAP,b);let Ce;if(Ve){$&&ze&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,pt,Oe.width,Oe.height);for(let Te=0;Te<6;Te++){Ce=He[Te].mipmaps;for(let tt=0;tt<Ce.length;tt++){const Qe=Ce[tt];b.format!==dr?ot!==null?$?Z&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,0,0,Qe.width,Qe.height,ot,Qe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,pt,Qe.width,Qe.height,0,Qe.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,0,0,Qe.width,Qe.height,ot,lt,Qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,pt,Qe.width,Qe.height,0,ot,lt,Qe.data)}}}else{if(Ce=b.mipmaps,$&&ze){Ce.length>0&&Pe++;const Te=Lt(He[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,pt,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ke){$?Z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,He[Te].width,He[Te].height,ot,lt,He[Te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,pt,He[Te].width,He[Te].height,0,ot,lt,He[Te].data);for(let tt=0;tt<Ce.length;tt++){const Rt=Ce[tt].image[Te].image;$?Z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,0,0,Rt.width,Rt.height,ot,lt,Rt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,pt,Rt.width,Rt.height,0,ot,lt,Rt.data)}}else{$?Z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ot,lt,He[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,pt,ot,lt,He[Te]);for(let tt=0;tt<Ce.length;tt++){const Qe=Ce[tt];$?Z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,0,0,ot,lt,Qe.image[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,pt,ot,lt,Qe.image[Te])}}}M(b)&&D(s.TEXTURE_CUBE_MAP),Le.__version=ge.version,b.onUpdate&&b.onUpdate(b)}k.__version=b.version}function at(k,b,ne,ce,ge,Le){const Ge=l.convert(ne.format,ne.colorSpace),Me=l.convert(ne.type),we=A(ne.internalFormat,Ge,Me,ne.normalized,ne.colorSpace),Ve=r.get(b),Ke=r.get(ne);if(Ke.__renderTarget=b,!Ve.__hasExternalTextures){const He=Math.max(1,b.width>>Le),Oe=Math.max(1,b.height>>Le);ge===s.TEXTURE_3D||ge===s.TEXTURE_2D_ARRAY?t.texImage3D(ge,Le,we,He,Oe,b.depth,0,Ge,Me,null):t.texImage2D(ge,Le,we,He,Oe,0,Ge,Me,null)}t.bindFramebuffer(s.FRAMEBUFFER,k),Ut(b)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,ge,Ke.__webglTexture,0,Ft(b)):(ge===s.TEXTURE_2D||ge>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ce,ge,Ke.__webglTexture,Le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Jt(k,b,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,k),b.depthBuffer){const ce=b.depthTexture,ge=ce&&ce.isDepthTexture?ce.type:null,Le=O(b.stencilBuffer,ge),Ge=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ut(b)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft(b),Le,b.width,b.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft(b),Le,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Le,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ge,s.RENDERBUFFER,k)}else{const ce=b.textures;for(let ge=0;ge<ce.length;ge++){const Le=ce[ge],Ge=l.convert(Le.format,Le.colorSpace),Me=l.convert(Le.type),we=A(Le.internalFormat,Ge,Me,Le.normalized,Le.colorSpace);Ut(b)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft(b),we,b.width,b.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft(b),we,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,we,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function vt(k,b,ne){const ce=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,k),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ge=r.get(b.depthTexture);if(ge.__renderTarget=b,(!ge.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ce){if(ge.__webglInit===void 0&&(ge.__webglInit=!0,b.depthTexture.addEventListener("dispose",V)),ge.__webglTexture===void 0){ge.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,ge.__webglTexture),et(s.TEXTURE_CUBE_MAP,b.depthTexture);const Ve=l.convert(b.depthTexture.format),Ke=l.convert(b.depthTexture.type);let He;b.depthTexture.format===Qr?He=s.DEPTH_COMPONENT24:b.depthTexture.format===ha&&(He=s.DEPTH24_STENCIL8);for(let Oe=0;Oe<6;Oe++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,He,b.width,b.height,0,Ve,Ke,null)}}else J(b.depthTexture,0);const Le=ge.__webglTexture,Ge=Ft(b),Me=ce?s.TEXTURE_CUBE_MAP_POSITIVE_X+ne:s.TEXTURE_2D,we=b.depthTexture.format===ha?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===Qr)Ut(b)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,Me,Le,0,Ge):s.framebufferTexture2D(s.FRAMEBUFFER,we,Me,Le,0);else if(b.depthTexture.format===ha)Ut(b)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,Me,Le,0,Ge):s.framebufferTexture2D(s.FRAMEBUFFER,we,Me,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(k){const b=r.get(k),ne=k.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==k.depthTexture){const ce=k.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ce){const ge=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ce.removeEventListener("dispose",ge)};ce.addEventListener("dispose",ge),b.__depthDisposeCallback=ge}b.__boundDepthTexture=ce}if(k.depthTexture&&!b.__autoAllocateDepthBuffer)if(ne)for(let ce=0;ce<6;ce++)vt(b.__webglFramebuffer[ce],k,ce);else{const ce=k.texture.mipmaps;ce&&ce.length>0?vt(b.__webglFramebuffer[0],k,0):vt(b.__webglFramebuffer,k,0)}else if(ne){b.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ce]),b.__webglDepthbuffer[ce]===void 0)b.__webglDepthbuffer[ce]=s.createRenderbuffer(),Jt(b.__webglDepthbuffer[ce],k,!1);else{const ge=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=b.__webglDepthbuffer[ce];s.bindRenderbuffer(s.RENDERBUFFER,Le),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Le)}}else{const ce=k.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Jt(b.__webglDepthbuffer,k,!1);else{const ge=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Le),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Le)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(k,b,ne){const ce=r.get(k);b!==void 0&&at(ce.__webglFramebuffer,k,k.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&St(k)}function Ct(k){const b=k.texture,ne=r.get(k),ce=r.get(b);k.addEventListener("dispose",T);const ge=k.textures,Le=k.isWebGLCubeRenderTarget===!0,Ge=ge.length>1;if(Ge||(ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture()),ce.__version=b.version,c.memory.textures++),Le){ne.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(b.mipmaps&&b.mipmaps.length>0){ne.__webglFramebuffer[Me]=[];for(let we=0;we<b.mipmaps.length;we++)ne.__webglFramebuffer[Me][we]=s.createFramebuffer()}else ne.__webglFramebuffer[Me]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Me=0;Me<b.mipmaps.length;Me++)ne.__webglFramebuffer[Me]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Ge)for(let Me=0,we=ge.length;Me<we;Me++){const Ve=r.get(ge[Me]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=s.createTexture(),c.memory.textures++)}if(k.samples>0&&Ut(k)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Me=0;Me<ge.length;Me++){const we=ge[Me];ne.__webglColorRenderbuffer[Me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[Me]);const Ve=l.convert(we.format,we.colorSpace),Ke=l.convert(we.type),He=A(we.internalFormat,Ve,Ke,we.normalized,we.colorSpace,k.isXRRenderTarget===!0),Oe=Ft(k);s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe,He,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,ne.__webglColorRenderbuffer[Me])}s.bindRenderbuffer(s.RENDERBUFFER,null),k.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),Jt(ne.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Le){t.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture),et(s.TEXTURE_CUBE_MAP,b);for(let Me=0;Me<6;Me++)if(b.mipmaps&&b.mipmaps.length>0)for(let we=0;we<b.mipmaps.length;we++)at(ne.__webglFramebuffer[Me][we],k,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,we);else at(ne.__webglFramebuffer[Me],k,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);M(b)&&D(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Me=0,we=ge.length;Me<we;Me++){const Ve=ge[Me],Ke=r.get(Ve);let He=s.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(He=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(He,Ke.__webglTexture),et(He,Ve),at(ne.__webglFramebuffer,k,Ve,s.COLOR_ATTACHMENT0+Me,He,0),M(Ve)&&D(He)}t.unbindTexture()}else{let Me=s.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Me=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Me,ce.__webglTexture),et(Me,b),b.mipmaps&&b.mipmaps.length>0)for(let we=0;we<b.mipmaps.length;we++)at(ne.__webglFramebuffer[we],k,b,s.COLOR_ATTACHMENT0,Me,we);else at(ne.__webglFramebuffer,k,b,s.COLOR_ATTACHMENT0,Me,0);M(b)&&D(Me),t.unbindTexture()}k.depthBuffer&&St(k)}function $t(k){const b=k.textures;for(let ne=0,ce=b.length;ne<ce;ne++){const ge=b[ne];if(M(ge)){const Le=U(k),Ge=r.get(ge).__webglTexture;t.bindTexture(Le,Ge),D(Le),t.unbindTexture()}}}const Kt=[],Bt=[];function Wt(k){if(k.samples>0){if(Ut(k)===!1){const b=k.textures,ne=k.width,ce=k.height;let ge=s.COLOR_BUFFER_BIT;const Le=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ge=r.get(k),Me=b.length>1;if(Me)for(let Ve=0;Ve<b.length;Ve++)t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);const we=k.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Ve=0;Ve<b.length;Ve++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ge|=s.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ge|=s.STENCIL_BUFFER_BIT)),Me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ge.__webglColorRenderbuffer[Ve]);const Ke=r.get(b[Ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ke,0)}s.blitFramebuffer(0,0,ne,ce,0,0,ne,ce,ge,s.NEAREST),h===!0&&(Kt.length=0,Bt.length=0,Kt.push(s.COLOR_ATTACHMENT0+Ve),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Kt.push(Le),Bt.push(Le),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Bt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Me)for(let Ve=0;Ve<b.length;Ve++){t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.RENDERBUFFER,Ge.__webglColorRenderbuffer[Ve]);const Ke=r.get(b[Ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.TEXTURE_2D,Ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&h){const b=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Ft(k){return Math.min(a.maxSamples,k.samples)}function Ut(k){const b=r.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Q(k){const b=c.render.frame;x.get(k)!==b&&(x.set(k,b),k.update())}function ln(k,b){const ne=k.colorSpace,ce=k.format,ge=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||ne!==Qc&&ne!==As&&(Vt.getTransfer(ne)===en?(ce!==dr||ge!==Bi)&&wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",ne)),b}function Lt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(p.width=k.naturalWidth||k.width,p.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(p.width=k.displayWidth,p.height=k.displayHeight):(p.width=k.width,p.height=k.height),p}this.allocateTextureUnit=fe,this.resetTextureUnits=ae,this.getTextureUnits=ye,this.setTextureUnits=ie,this.setTexture2D=J,this.setTexture2DArray=xe,this.setTexture3D=he,this.setTextureCube=H,this.rebindTextures=bt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Ut,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function gb(s,e){function t(r,a=As){let l;const c=Vt.getTransfer(a);if(r===Bi)return s.UNSIGNED_BYTE;if(r===Nh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Lh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Qg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===ex)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Kg)return s.BYTE;if(r===Jg)return s.SHORT;if(r===ll)return s.UNSIGNED_SHORT;if(r===Ph)return s.INT;if(r===Cr)return s.UNSIGNED_INT;if(r===br)return s.FLOAT;if(r===Jr)return s.HALF_FLOAT;if(r===tx)return s.ALPHA;if(r===nx)return s.RGB;if(r===dr)return s.RGBA;if(r===Qr)return s.DEPTH_COMPONENT;if(r===ha)return s.DEPTH_STENCIL;if(r===ix)return s.RED;if(r===Dh)return s.RED_INTEGER;if(r===ma)return s.RG;if(r===Ih)return s.RG_INTEGER;if(r===Uh)return s.RGBA_INTEGER;if(r===Xc||r===jc||r===Yc||r===$c)if(c===en)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Xc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===jc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Yc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$c)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Xc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===jc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Yc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$c)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Hf||r===Gf||r===Wf||r===Xf)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Hf)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Gf)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Wf)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Xf)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===jf||r===Yf||r===$f||r===qf||r===Zf||r===Zc||r===Kf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===jf||r===Yf)return c===en?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===$f)return c===en?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===qf)return l.COMPRESSED_R11_EAC;if(r===Zf)return l.COMPRESSED_SIGNED_R11_EAC;if(r===Zc)return l.COMPRESSED_RG11_EAC;if(r===Kf)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Jf||r===Qf||r===eh||r===th||r===nh||r===ih||r===rh||r===sh||r===ah||r===oh||r===lh||r===ch||r===uh||r===dh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Jf)return c===en?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Qf)return c===en?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===eh)return c===en?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===th)return c===en?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===nh)return c===en?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ih)return c===en?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===rh)return c===en?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===sh)return c===en?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ah)return c===en?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===oh)return c===en?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===lh)return c===en?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ch)return c===en?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===uh)return c===en?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===dh)return c===en?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fh||r===hh||r===ph)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===fh)return c===en?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===hh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ph)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===mh||r===gh||r===Kc||r===xh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===mh)return l.COMPRESSED_RED_RGTC1_EXT;if(r===gh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Kc)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===xh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===cl?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vb=`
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

}`;class _b{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new ux(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Rr({vertexShader:xb,fragmentShader:vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Cs(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yb extends Is{constructor(e,t){super();const r=this;let a=null,l=1,c=null,d="local-floor",h=1,p=null,x=null,_=null,m=null,y=null,S=null;const R=typeof XRWebGLBinding<"u",v=new _b,M={},D=t.getContextAttributes();let U=null,A=null;const O=[],F=[],V=new Xe;let T=null;const I=new zi;I.viewport=new Mn;const Y=new zi;Y.viewport=new Mn;const W=[I,Y],K=new C1;let ae=null,ye=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pe){let Ae=O[pe];return Ae===void 0&&(Ae=new qd,O[pe]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(pe){let Ae=O[pe];return Ae===void 0&&(Ae=new qd,O[pe]=Ae),Ae.getGripSpace()},this.getHand=function(pe){let Ae=O[pe];return Ae===void 0&&(Ae=new qd,O[pe]=Ae),Ae.getHandSpace()};function ie(pe){const Ae=F.indexOf(pe.inputSource);if(Ae===-1)return;const Se=O[Ae];Se!==void 0&&(Se.update(pe.inputSource,pe.frame,p||c),Se.dispatchEvent({type:pe.type,data:pe.inputSource}))}function fe(){a.removeEventListener("select",ie),a.removeEventListener("selectstart",ie),a.removeEventListener("selectend",ie),a.removeEventListener("squeeze",ie),a.removeEventListener("squeezestart",ie),a.removeEventListener("squeezeend",ie),a.removeEventListener("end",fe),a.removeEventListener("inputsourceschange",te);for(let pe=0;pe<O.length;pe++){const Ae=F[pe];Ae!==null&&(F[pe]=null,O[pe].disconnect(Ae))}ae=null,ye=null,v.reset();for(const pe in M)delete M[pe];e.setRenderTarget(U),y=null,m=null,_=null,a=null,A=null,et.stop(),r.isPresenting=!1,e.setPixelRatio(T),e.setSize(V.width,V.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pe){l=pe,r.isPresenting===!0&&wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pe){d=pe,r.isPresenting===!0&&wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||c},this.setReferenceSpace=function(pe){p=pe},this.getBaseLayer=function(){return m!==null?m:y},this.getBinding=function(){return _===null&&R&&(_=new XRWebGLBinding(a,t)),_},this.getFrame=function(){return S},this.getSession=function(){return a},this.setSession=async function(pe){if(a=pe,a!==null){if(U=e.getRenderTarget(),a.addEventListener("select",ie),a.addEventListener("selectstart",ie),a.addEventListener("selectend",ie),a.addEventListener("squeeze",ie),a.addEventListener("squeezestart",ie),a.addEventListener("squeezeend",ie),a.addEventListener("end",fe),a.addEventListener("inputsourceschange",te),D.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(V),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,je=null,st=null;D.depth&&(st=D.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=D.stencil?ha:Qr,je=D.stencil?cl:Cr);const at={colorFormat:t.RGBA8,depthFormat:st,scaleFactor:l};_=this.getBinding(),m=_.createProjectionLayer(at),a.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),A=new Ar(m.textureWidth,m.textureHeight,{format:dr,type:Bi,depthTexture:new fo(m.textureWidth,m.textureHeight,je,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{const Se={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(a,t,Se),a.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),A=new Ar(y.framebufferWidth,y.framebufferHeight,{format:dr,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(h),p=null,c=await a.requestReferenceSpace(d),et.setContext(a),et.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function te(pe){for(let Ae=0;Ae<pe.removed.length;Ae++){const Se=pe.removed[Ae],je=F.indexOf(Se);je>=0&&(F[je]=null,O[je].disconnect(Se))}for(let Ae=0;Ae<pe.added.length;Ae++){const Se=pe.added[Ae];let je=F.indexOf(Se);if(je===-1){for(let at=0;at<O.length;at++)if(at>=F.length){F.push(Se),je=at;break}else if(F[at]===null){F[at]=Se,je=at;break}if(je===-1)break}const st=O[je];st&&st.connect(Se)}}const J=new j,xe=new j;function he(pe,Ae,Se){J.setFromMatrixPosition(Ae.matrixWorld),xe.setFromMatrixPosition(Se.matrixWorld);const je=J.distanceTo(xe),st=Ae.projectionMatrix.elements,at=Se.projectionMatrix.elements,Jt=st[14]/(st[10]-1),vt=st[14]/(st[10]+1),St=(st[9]+1)/st[5],bt=(st[9]-1)/st[5],Ct=(st[8]-1)/st[0],$t=(at[8]+1)/at[0],Kt=Jt*Ct,Bt=Jt*$t,Wt=je/(-Ct+$t),Ft=Wt*-Ct;if(Ae.matrixWorld.decompose(pe.position,pe.quaternion,pe.scale),pe.translateX(Ft),pe.translateZ(Wt),pe.matrixWorld.compose(pe.position,pe.quaternion,pe.scale),pe.matrixWorldInverse.copy(pe.matrixWorld).invert(),st[10]===-1)pe.projectionMatrix.copy(Ae.projectionMatrix),pe.projectionMatrixInverse.copy(Ae.projectionMatrixInverse);else{const Ut=Jt+Wt,Q=vt+Wt,ln=Kt-Ft,Lt=Bt+(je-Ft),k=St*vt/Q*Ut,b=bt*vt/Q*Ut;pe.projectionMatrix.makePerspective(ln,Lt,k,b,Ut,Q),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert()}}function H(pe,Ae){Ae===null?pe.matrixWorld.copy(pe.matrix):pe.matrixWorld.multiplyMatrices(Ae.matrixWorld,pe.matrix),pe.matrixWorldInverse.copy(pe.matrixWorld).invert()}this.updateCamera=function(pe){if(a===null)return;let Ae=pe.near,Se=pe.far;v.texture!==null&&(v.depthNear>0&&(Ae=v.depthNear),v.depthFar>0&&(Se=v.depthFar)),K.near=Y.near=I.near=Ae,K.far=Y.far=I.far=Se,(ae!==K.near||ye!==K.far)&&(a.updateRenderState({depthNear:K.near,depthFar:K.far}),ae=K.near,ye=K.far),K.layers.mask=pe.layers.mask|6,I.layers.mask=K.layers.mask&-5,Y.layers.mask=K.layers.mask&-3;const je=pe.parent,st=K.cameras;H(K,je);for(let at=0;at<st.length;at++)H(st[at],je);st.length===2?he(K,I,Y):K.projectionMatrix.copy(I.projectionMatrix),se(pe,K,je)};function se(pe,Ae,Se){Se===null?pe.matrix.copy(Ae.matrixWorld):(pe.matrix.copy(Se.matrixWorld),pe.matrix.invert(),pe.matrix.multiply(Ae.matrixWorld)),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.updateMatrixWorld(!0),pe.projectionMatrix.copy(Ae.projectionMatrix),pe.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),pe.isPerspectiveCamera&&(pe.fov=dl*2*Math.atan(1/pe.projectionMatrix.elements[5]),pe.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(m===null&&y===null))return h},this.setFoveation=function(pe){h=pe,m!==null&&(m.fixedFoveation=pe),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=pe)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(K)},this.getCameraTexture=function(pe){return M[pe]};let Ye=null;function nt(pe,Ae){if(x=Ae.getViewerPose(p||c),S=Ae,x!==null){const Se=x.views;y!==null&&(e.setRenderTargetFramebuffer(A,y.framebuffer),e.setRenderTarget(A));let je=!1;Se.length!==K.cameras.length&&(K.cameras.length=0,je=!0);for(let vt=0;vt<Se.length;vt++){const St=Se[vt];let bt=null;if(y!==null)bt=y.getViewport(St);else{const $t=_.getViewSubImage(m,St);bt=$t.viewport,vt===0&&(e.setRenderTargetTextures(A,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(A))}let Ct=W[vt];Ct===void 0&&(Ct=new zi,Ct.layers.enable(vt),Ct.viewport=new Mn,W[vt]=Ct),Ct.matrix.fromArray(St.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(St.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(bt.x,bt.y,bt.width,bt.height),vt===0&&(K.matrix.copy(Ct.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),je===!0&&K.cameras.push(Ct)}const st=a.enabledFeatures;if(st&&st.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&R){_=r.getBinding();const vt=_.getDepthInformation(Se[0]);vt&&vt.isValid&&vt.texture&&v.init(vt,a.renderState)}if(st&&st.includes("camera-access")&&R){e.state.unbindTexture(),_=r.getBinding();for(let vt=0;vt<Se.length;vt++){const St=Se[vt].camera;if(St){let bt=M[St];bt||(bt=new ux,M[St]=bt);const Ct=_.getCameraImage(St);bt.sourceTexture=Ct}}}}for(let Se=0;Se<O.length;Se++){const je=F[Se],st=O[Se];je!==null&&st!==void 0&&st.update(je,Ae,p||c)}Ye&&Ye(pe,Ae),Ae.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Ae}),S=null}const et=new wx;et.setAnimationLoop(nt),this.setAnimationLoop=function(pe){Ye=pe},this.dispose=function(){}}}const Mb=new on,Px=new Pt;Px.set(-1,0,0,0,1,0,0,0,1);function Sb(s,e){function t(v,M){v.matrixAutoUpdate===!0&&v.updateMatrix(),M.value.copy(v.matrix)}function r(v,M){M.color.getRGB(v.fogColor.value,yx(s)),M.isFog?(v.fogNear.value=M.near,v.fogFar.value=M.far):M.isFogExp2&&(v.fogDensity.value=M.density)}function a(v,M,D,U,A){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?l(v,M):M.isMeshLambertMaterial?(l(v,M),M.envMap&&(v.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(l(v,M),_(v,M)):M.isMeshPhongMaterial?(l(v,M),x(v,M),M.envMap&&(v.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(l(v,M),m(v,M),M.isMeshPhysicalMaterial&&y(v,M,A)):M.isMeshMatcapMaterial?(l(v,M),S(v,M)):M.isMeshDepthMaterial?l(v,M):M.isMeshDistanceMaterial?(l(v,M),R(v,M)):M.isMeshNormalMaterial?l(v,M):M.isLineBasicMaterial?(c(v,M),M.isLineDashedMaterial&&d(v,M)):M.isPointsMaterial?h(v,M,D,U):M.isSpriteMaterial?p(v,M):M.isShadowMaterial?(v.color.value.copy(M.color),v.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function l(v,M){v.opacity.value=M.opacity,M.color&&v.diffuse.value.copy(M.color),M.emissive&&v.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(v.map.value=M.map,t(M.map,v.mapTransform)),M.alphaMap&&(v.alphaMap.value=M.alphaMap,t(M.alphaMap,v.alphaMapTransform)),M.bumpMap&&(v.bumpMap.value=M.bumpMap,t(M.bumpMap,v.bumpMapTransform),v.bumpScale.value=M.bumpScale,M.side===Ri&&(v.bumpScale.value*=-1)),M.normalMap&&(v.normalMap.value=M.normalMap,t(M.normalMap,v.normalMapTransform),v.normalScale.value.copy(M.normalScale),M.side===Ri&&v.normalScale.value.negate()),M.displacementMap&&(v.displacementMap.value=M.displacementMap,t(M.displacementMap,v.displacementMapTransform),v.displacementScale.value=M.displacementScale,v.displacementBias.value=M.displacementBias),M.emissiveMap&&(v.emissiveMap.value=M.emissiveMap,t(M.emissiveMap,v.emissiveMapTransform)),M.specularMap&&(v.specularMap.value=M.specularMap,t(M.specularMap,v.specularMapTransform)),M.alphaTest>0&&(v.alphaTest.value=M.alphaTest);const D=e.get(M),U=D.envMap,A=D.envMapRotation;U&&(v.envMap.value=U,v.envMapRotation.value.setFromMatrix4(Mb.makeRotationFromEuler(A)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Px),v.reflectivity.value=M.reflectivity,v.ior.value=M.ior,v.refractionRatio.value=M.refractionRatio),M.lightMap&&(v.lightMap.value=M.lightMap,v.lightMapIntensity.value=M.lightMapIntensity,t(M.lightMap,v.lightMapTransform)),M.aoMap&&(v.aoMap.value=M.aoMap,v.aoMapIntensity.value=M.aoMapIntensity,t(M.aoMap,v.aoMapTransform))}function c(v,M){v.diffuse.value.copy(M.color),v.opacity.value=M.opacity,M.map&&(v.map.value=M.map,t(M.map,v.mapTransform))}function d(v,M){v.dashSize.value=M.dashSize,v.totalSize.value=M.dashSize+M.gapSize,v.scale.value=M.scale}function h(v,M,D,U){v.diffuse.value.copy(M.color),v.opacity.value=M.opacity,v.size.value=M.size*D,v.scale.value=U*.5,M.map&&(v.map.value=M.map,t(M.map,v.uvTransform)),M.alphaMap&&(v.alphaMap.value=M.alphaMap,t(M.alphaMap,v.alphaMapTransform)),M.alphaTest>0&&(v.alphaTest.value=M.alphaTest)}function p(v,M){v.diffuse.value.copy(M.color),v.opacity.value=M.opacity,v.rotation.value=M.rotation,M.map&&(v.map.value=M.map,t(M.map,v.mapTransform)),M.alphaMap&&(v.alphaMap.value=M.alphaMap,t(M.alphaMap,v.alphaMapTransform)),M.alphaTest>0&&(v.alphaTest.value=M.alphaTest)}function x(v,M){v.specular.value.copy(M.specular),v.shininess.value=Math.max(M.shininess,1e-4)}function _(v,M){M.gradientMap&&(v.gradientMap.value=M.gradientMap)}function m(v,M){v.metalness.value=M.metalness,M.metalnessMap&&(v.metalnessMap.value=M.metalnessMap,t(M.metalnessMap,v.metalnessMapTransform)),v.roughness.value=M.roughness,M.roughnessMap&&(v.roughnessMap.value=M.roughnessMap,t(M.roughnessMap,v.roughnessMapTransform)),M.envMap&&(v.envMapIntensity.value=M.envMapIntensity)}function y(v,M,D){v.ior.value=M.ior,M.sheen>0&&(v.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),v.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(v.sheenColorMap.value=M.sheenColorMap,t(M.sheenColorMap,v.sheenColorMapTransform)),M.sheenRoughnessMap&&(v.sheenRoughnessMap.value=M.sheenRoughnessMap,t(M.sheenRoughnessMap,v.sheenRoughnessMapTransform))),M.clearcoat>0&&(v.clearcoat.value=M.clearcoat,v.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(v.clearcoatMap.value=M.clearcoatMap,t(M.clearcoatMap,v.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,t(M.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(v.clearcoatNormalMap.value=M.clearcoatNormalMap,t(M.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===Ri&&v.clearcoatNormalScale.value.negate())),M.dispersion>0&&(v.dispersion.value=M.dispersion),M.iridescence>0&&(v.iridescence.value=M.iridescence,v.iridescenceIOR.value=M.iridescenceIOR,v.iridescenceThicknessMinimum.value=M.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=M.iridescenceThicknessRange[1],M.iridescenceMap&&(v.iridescenceMap.value=M.iridescenceMap,t(M.iridescenceMap,v.iridescenceMapTransform)),M.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=M.iridescenceThicknessMap,t(M.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),M.transmission>0&&(v.transmission.value=M.transmission,v.transmissionSamplerMap.value=D.texture,v.transmissionSamplerSize.value.set(D.width,D.height),M.transmissionMap&&(v.transmissionMap.value=M.transmissionMap,t(M.transmissionMap,v.transmissionMapTransform)),v.thickness.value=M.thickness,M.thicknessMap&&(v.thicknessMap.value=M.thicknessMap,t(M.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=M.attenuationDistance,v.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(v.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(v.anisotropyMap.value=M.anisotropyMap,t(M.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=M.specularIntensity,v.specularColor.value.copy(M.specularColor),M.specularColorMap&&(v.specularColorMap.value=M.specularColorMap,t(M.specularColorMap,v.specularColorMapTransform)),M.specularIntensityMap&&(v.specularIntensityMap.value=M.specularIntensityMap,t(M.specularIntensityMap,v.specularIntensityMapTransform))}function S(v,M){M.matcap&&(v.matcap.value=M.matcap)}function R(v,M){const D=e.get(M).light;v.referencePosition.value.setFromMatrixPosition(D.matrixWorld),v.nearDistance.value=D.shadow.camera.near,v.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function wb(s,e,t,r){let a={},l={},c=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(A,O){const F=O.program;r.uniformBlockBinding(A,F)}function p(A,O){let F=a[A.id];F===void 0&&(v(A),F=x(A),a[A.id]=F,A.addEventListener("dispose",D));const V=O.program;r.updateUBOMapping(A,V);const T=e.render.frame;l[A.id]!==T&&(m(A),l[A.id]=T)}function x(A){const O=_();A.__bindingPointIndex=O;const F=s.createBuffer(),V=A.__size,T=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,F),s.bufferData(s.UNIFORM_BUFFER,V,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,O,F),F}function _(){for(let A=0;A<d;A++)if(c.indexOf(A)===-1)return c.push(A),A;return Gt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(A){const O=a[A.id],F=A.uniforms,V=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,O);for(let T=0,I=F.length;T<I;T++){const Y=F[T];if(Array.isArray(Y))for(let W=0,K=Y.length;W<K;W++)y(Y[W],T,W,V);else y(Y,T,0,V)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(A,O,F,V){if(R(A,O,F,V)===!0){const T=A.__offset,I=A.value;if(Array.isArray(I)){let Y=0;for(let W=0;W<I.length;W++){const K=I[W],ae=M(K);S(K,A.__data,Y),typeof K!="number"&&typeof K!="boolean"&&!K.isMatrix3&&!ArrayBuffer.isView(K)&&(Y+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}}else S(I,A.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,A.__data)}}function S(A,O,F){typeof A=="number"||typeof A=="boolean"?O[0]=A:A.isMatrix3?(O[0]=A.elements[0],O[1]=A.elements[1],O[2]=A.elements[2],O[3]=0,O[4]=A.elements[3],O[5]=A.elements[4],O[6]=A.elements[5],O[7]=0,O[8]=A.elements[6],O[9]=A.elements[7],O[10]=A.elements[8],O[11]=0):ArrayBuffer.isView(A)?O.set(new A.constructor(A.buffer,A.byteOffset,O.length)):A.toArray(O,F)}function R(A,O,F,V){const T=A.value,I=O+"_"+F;if(V[I]===void 0)return typeof T=="number"||typeof T=="boolean"?V[I]=T:ArrayBuffer.isView(T)?V[I]=T.slice():V[I]=T.clone(),!0;{const Y=V[I];if(typeof T=="number"||typeof T=="boolean"){if(Y!==T)return V[I]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(Y.equals(T)===!1)return Y.copy(T),!0}}return!1}function v(A){const O=A.uniforms;let F=0;const V=16;for(let I=0,Y=O.length;I<Y;I++){const W=Array.isArray(O[I])?O[I]:[O[I]];for(let K=0,ae=W.length;K<ae;K++){const ye=W[K],ie=Array.isArray(ye.value)?ye.value:[ye.value];for(let fe=0,te=ie.length;fe<te;fe++){const J=ie[fe],xe=M(J),he=F%V,H=he%xe.boundary,se=he+H;F+=H,se!==0&&V-se<xe.storage&&(F+=V-se),ye.__data=new Float32Array(xe.storage/Float32Array.BYTES_PER_ELEMENT),ye.__offset=F,F+=xe.storage}}}const T=F%V;return T>0&&(F+=V-T),A.__size=F,A.__cache={},this}function M(A){const O={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(O.boundary=4,O.storage=4):A.isVector2?(O.boundary=8,O.storage=8):A.isVector3||A.isColor?(O.boundary=16,O.storage=12):A.isVector4?(O.boundary=16,O.storage=16):A.isMatrix3?(O.boundary=48,O.storage=48):A.isMatrix4?(O.boundary=64,O.storage=64):A.isTexture?wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(O.boundary=16,O.storage=A.byteLength):wt("WebGLRenderer: Unsupported uniform value type.",A),O}function D(A){const O=A.target;O.removeEventListener("dispose",D);const F=c.indexOf(O.__bindingPointIndex);c.splice(F,1),s.deleteBuffer(a[O.id]),delete a[O.id],delete l[O.id]}function U(){for(const A in a)s.deleteBuffer(a[A]);c=[],a={},l={}}return{bind:h,update:p,dispose:U}}const bb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mr=null;function Eb(){return Mr===null&&(Mr=new Ny(bb,16,16,ma,Jr),Mr.name="DFG_LUT",Mr.minFilter=li,Mr.magFilter=li,Mr.wrapS=$r,Mr.wrapT=$r,Mr.generateMipmaps=!1,Mr.needsUpdate=!0),Mr}class Tb{constructor(e={}){const{canvas:t=Y_(),context:r=null,depth:a=!0,stencil:l=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:m=!1,outputBufferType:y=Bi}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=c;const R=y,v=new Set([Uh,Ih,Dh]),M=new Set([Bi,Cr,ll,cl,Nh,Lh]),D=new Uint32Array(4),U=new Int32Array(4),A=new j;let O=null,F=null;const V=[],T=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const Y=this;let W=!1,K=null,ae=null,ye=null,ie=null;this._outputColorSpace=Zi;let fe=0,te=0,J=null,xe=-1,he=null;const H=new Mn,se=new Mn;let Ye=null;const nt=new Tt(0);let et=0,pe=t.width,Ae=t.height,Se=1,je=null,st=null;const at=new Mn(0,0,pe,Ae),Jt=new Mn(0,0,pe,Ae);let vt=!1;const St=new Hh;let bt=!1,Ct=!1;const $t=new on,Kt=new j,Bt=new Mn,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function Ut(){return J===null?Se:1}let Q=r;function ln(w,B){return t.getContext(w,B)}try{const w={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:x,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ch}`),t.addEventListener("webglcontextlost",Rt,!1),t.addEventListener("webglcontextrestored",kt,!1),t.addEventListener("webglcontextcreationerror",cn,!1),Q===null){const B="webgl2";if(Q=ln(B,w),Q===null)throw ln(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(w){throw Gt("WebGLRenderer: "+w.message),w}let Lt,k,b,ne,ce,ge,Le,Ge,Me,we,Ve,Ke,He,Oe,ot,lt,pt,$,ze,Z,Pe,Ce,Te;function tt(){Lt=new E2(Q),Lt.init(),Pe=new gb(Q,Lt),k=new x2(Q,Lt,e,Pe),b=new pb(Q,Lt),k.reversedDepthBuffer&&m&&b.buffers.depth.setReversed(!0),ae=Q.createFramebuffer(),ye=Q.createFramebuffer(),ie=Q.createFramebuffer(),ne=new C2(Q),ce=new eb,ge=new mb(Q,Lt,b,ce,k,Pe,ne),Le=new b2(Y),Ge=new L1(Q),Ce=new m2(Q,Ge),Me=new T2(Q,Ge,ne,Ce),we=new P2(Q,Me,Ge,Ce,ne),$=new R2(Q,k,ge),ot=new v2(ce),Ve=new Qw(Y,Le,Lt,k,Ce,ot),Ke=new Sb(Y,ce),He=new nb,Oe=new lb(Lt),pt=new p2(Y,Le,b,we,S,h),lt=new hb(Y,we,k),Te=new wb(Q,ne,k,b),ze=new g2(Q,Lt,ne),Z=new A2(Q,Lt,ne),ne.programs=Ve.programs,Y.capabilities=k,Y.extensions=Lt,Y.properties=ce,Y.renderLists=He,Y.shadowMap=lt,Y.state=b,Y.info=ne}tt(),R!==Bi&&(I=new L2(R,t.width,t.height,d,a,l));const Qe=new yb(Y,Q);this.xr=Qe,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const w=Lt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Lt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(w){w!==void 0&&(Se=w,this.setSize(pe,Ae,!1))},this.getSize=function(w){return w.set(pe,Ae)},this.setSize=function(w,B,L=!0){if(Qe.isPresenting){wt("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=w,Ae=B,t.width=Math.floor(w*Se),t.height=Math.floor(B*Se),L===!0&&(t.style.width=w+"px",t.style.height=B+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(pe*Se,Ae*Se).floor()},this.setDrawingBufferSize=function(w,B,L){pe=w,Ae=B,Se=L,t.width=Math.floor(w*L),t.height=Math.floor(B*L),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(R===Bi){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(H)},this.getViewport=function(w){return w.copy(at)},this.setViewport=function(w,B,L,N){w.isVector4?at.set(w.x,w.y,w.z,w.w):at.set(w,B,L,N),b.viewport(H.copy(at).multiplyScalar(Se).round())},this.getScissor=function(w){return w.copy(Jt)},this.setScissor=function(w,B,L,N){w.isVector4?Jt.set(w.x,w.y,w.z,w.w):Jt.set(w,B,L,N),b.scissor(se.copy(Jt).multiplyScalar(Se).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(w){b.setScissorTest(vt=w)},this.setOpaqueSort=function(w){je=w},this.setTransparentSort=function(w){st=w},this.getClearColor=function(w){return w.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,L=!0){let N=0;if(w){let z=!1;if(J!==null){const re=J.texture.format;z=v.has(re)}if(z){const re=J.texture.type,_e=M.has(re),ue=pt.getClearColor(),Re=pt.getClearAlpha(),be=ue.r,$e=ue.g,le=ue.b;_e?(D[0]=be,D[1]=$e,D[2]=le,D[3]=Re,Q.clearBufferuiv(Q.COLOR,0,D)):(U[0]=be,U[1]=$e,U[2]=le,U[3]=Re,Q.clearBufferiv(Q.COLOR,0,U))}else N|=Q.COLOR_BUFFER_BIT}B&&(N|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),L&&(N|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&Q.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),K=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Rt,!1),t.removeEventListener("webglcontextrestored",kt,!1),t.removeEventListener("webglcontextcreationerror",cn,!1),pt.dispose(),He.dispose(),Oe.dispose(),ce.dispose(),Le.dispose(),we.dispose(),Ce.dispose(),Te.dispose(),Ve.dispose(),Qe.dispose(),Qe.removeEventListener("sessionstart",fr),Qe.removeEventListener("sessionend",vi),bn.stop()};function Rt(w){w.preventDefault(),C0("WebGLRenderer: Context Lost."),W=!0}function kt(){C0("WebGLRenderer: Context Restored."),W=!1;const w=ne.autoReset,B=lt.enabled,L=lt.autoUpdate,N=lt.needsUpdate,z=lt.type;tt(),ne.autoReset=w,lt.enabled=B,lt.autoUpdate=L,lt.needsUpdate=N,lt.type=z}function cn(w){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Cn(w){const B=w.target;B.removeEventListener("dispose",Cn),Rn(B)}function Rn(w){wn(w),ce.remove(w)}function wn(w){const B=ce.get(w).programs;B!==void 0&&(B.forEach(function(L){Ve.releaseProgram(L)}),w.isShaderMaterial&&Ve.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,L,N,z,re){B===null&&(B=Wt);const _e=z.isMesh&&z.matrixWorld.determinantAffine()<0,ue=P(w,B,L,N,z);b.setMaterial(N,_e);let Re=L.index,be=1;if(N.wireframe===!0){if(Re=Me.getWireframeAttribute(L),Re===void 0)return;be=2}const $e=L.drawRange,le=L.attributes.position;let Ee=$e.start*be,Ne=($e.start+$e.count)*be;re!==null&&(Ee=Math.max(Ee,re.start*be),Ne=Math.min(Ne,(re.start+re.count)*be)),Re!==null?(Ee=Math.max(Ee,0),Ne=Math.min(Ne,Re.count)):le!=null&&(Ee=Math.max(Ee,0),Ne=Math.min(Ne,le.count));const it=Ne-Ee;if(it<0||it===1/0)return;Ce.setup(z,N,ue,L,Re);let _t,gt=ze;if(Re!==null&&(_t=Ge.get(Re),gt=Z,gt.setIndex(_t)),z.isMesh)N.wireframe===!0?(b.setLineWidth(N.wireframeLinewidth*Ut()),gt.setMode(Q.LINES)):gt.setMode(Q.TRIANGLES);else if(z.isLine){let xt=N.linewidth;xt===void 0&&(xt=1),b.setLineWidth(xt*Ut()),z.isLineSegments?gt.setMode(Q.LINES):z.isLineLoop?gt.setMode(Q.LINE_LOOP):gt.setMode(Q.LINE_STRIP)}else z.isPoints?gt.setMode(Q.POINTS):z.isSprite&&gt.setMode(Q.TRIANGLES);if(z.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))gt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const xt=z._multiDrawStarts,ke=z._multiDrawCounts,qt=z._multiDrawCount,mt=Re?Ge.get(Re).bytesPerElement:1,pn=ce.get(N).currentProgram.getUniforms();for(let Pn=0;Pn<qt;Pn++)pn.setValue(Q,"_gl_DrawID",Pn),gt.render(xt[Pn]/mt,ke[Pn])}else if(z.isInstancedMesh)gt.renderInstances(Ee,it,z.count);else if(L.isInstancedBufferGeometry){const xt=L._maxInstanceCount!==void 0?L._maxInstanceCount:1/0,ke=Math.min(L.instanceCount,xt);gt.renderInstances(Ee,it,ke)}else gt.render(Ee,it)};function ui(w,B,L){w.transparent===!0&&w.side===cr&&w.forceSinglePass===!1?(w.side=Ri,w.needsUpdate=!0,Pi(w,B,L),w.side=Kr,w.needsUpdate=!0,Pi(w,B,L),w.side=cr):Pi(w,B,L)}this.compile=function(w,B,L=null){L===null&&(L=w),F=Oe.get(L),F.init(B),T.push(F),L.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(F.pushLight(z),z.castShadow&&F.pushShadow(z))}),w!==L&&w.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(F.pushLight(z),z.castShadow&&F.pushShadow(z))}),F.setupLights();const N=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const re=z.material;if(re)if(Array.isArray(re))for(let _e=0;_e<re.length;_e++){const ue=re[_e];ui(ue,L,z),N.add(ue)}else ui(re,L,z),N.add(re)}),F=T.pop(),N},this.compileAsync=function(w,B,L=null){const N=this.compile(w,B,L);return new Promise(z=>{function re(){if(N.forEach(function(_e){ce.get(_e).currentProgram.isReady()&&N.delete(_e)}),N.size===0){z(w);return}setTimeout(re,10)}Lt.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let hn=null;function qn(w){hn&&hn(w)}function fr(){bn.stop()}function vi(){bn.start()}const bn=new wx;bn.setAnimationLoop(qn),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(w){hn=w,Qe.setAnimationLoop(w),w===null?bn.stop():bn.start()},Qe.addEventListener("sessionstart",fr),Qe.addEventListener("sessionend",vi),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;K!==null&&K.renderStart(w,B);const L=Qe.enabled===!0&&Qe.isPresenting===!0,N=I!==null&&(J===null||L)&&I.begin(Y,J);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera(B),B=Qe.getCamera()),w.isScene===!0&&w.onBeforeRender(Y,w,B,J),F=Oe.get(w,T.length),F.init(B),F.state.textureUnits=ge.getTextureUnits(),T.push(F),$t.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),St.setFromProjectionMatrix($t,Er,B.reversedDepth),Ct=this.localClippingEnabled,bt=ot.init(this.clippingPlanes,Ct),O=He.get(w,V.length),O.init(),V.push(O),Qe.enabled===!0&&Qe.isPresenting===!0){const _e=Y.xr.getDepthSensingMesh();_e!==null&&_i(_e,B,-1/0,Y.sortObjects)}_i(w,B,0,Y.sortObjects),O.finish(),Y.sortObjects===!0&&O.sort(je,st,B.reversedDepth),Ft=Qe.enabled===!1||Qe.isPresenting===!1||Qe.hasDepthSensing()===!1,Ft&&pt.addToRenderList(O,w),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),bt===!0&&ot.beginShadows();const z=F.state.shadowsArray;if(lt.render(z,w,B),bt===!0&&ot.endShadows(),(N&&I.hasRenderPass())===!1){const _e=O.opaque,ue=O.transmissive;if(F.setupLights(),B.isArrayCamera){const Re=B.cameras;if(ue.length>0)for(let be=0,$e=Re.length;be<$e;be++){const le=Re[be];Lr(_e,ue,w,le)}Ft&&pt.render(w);for(let be=0,$e=Re.length;be<$e;be++){const le=Re[be];Ji(O,w,le,le.viewport)}}else ue.length>0&&Lr(_e,ue,w,B),Ft&&pt.render(w),Ji(O,w,B)}J!==null&&te===0&&(ge.updateMultisampleRenderTarget(J),ge.updateRenderTargetMipmap(J)),N&&I.end(Y),w.isScene===!0&&w.onAfterRender(Y,w,B),Ce.resetDefaultState(),xe=-1,he=null,T.pop(),T.length>0?(F=T[T.length-1],ge.setTextureUnits(F.state.textureUnits),bt===!0&&ot.setGlobalState(Y.clippingPlanes,F.state.camera)):F=null,V.pop(),V.length>0?O=V[V.length-1]:O=null,K!==null&&K.renderEnd()};function _i(w,B,L,N){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)L=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLightProbeGrid)F.pushLightProbeGrid(w);else if(w.isLight)F.pushLight(w),w.castShadow&&F.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||St.intersectsSprite(w)){N&&Bt.setFromMatrixPosition(w.matrixWorld).applyMatrix4($t);const _e=we.update(w),ue=w.material;ue.visible&&O.push(w,_e,ue,L,Bt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||St.intersectsObject(w))){const _e=we.update(w),ue=w.material;if(N&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Bt.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Bt.copy(_e.boundingSphere.center)),Bt.applyMatrix4(w.matrixWorld).applyMatrix4($t)),Array.isArray(ue)){const Re=_e.groups;for(let be=0,$e=Re.length;be<$e;be++){const le=Re[be],Ee=ue[le.materialIndex];Ee&&Ee.visible&&O.push(w,_e,Ee,L,Bt.z,le)}}else ue.visible&&O.push(w,_e,ue,L,Bt.z,null)}}const re=w.children;for(let _e=0,ue=re.length;_e<ue;_e++)_i(re[_e],B,L,N)}function Ji(w,B,L,N){const{opaque:z,transmissive:re,transparent:_e}=w;F.setupLightsView(L),bt===!0&&ot.setGlobalState(Y.clippingPlanes,L),N&&b.viewport(H.copy(N)),z.length>0&&di(z,B,L),re.length>0&&di(re,B,L),_e.length>0&&di(_e,B,L),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function Lr(w,B,L,N){if((L.isScene===!0?L.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[N.id]===void 0){const Ee=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[N.id]=new Ar(1,1,{generateMipmaps:!0,type:Ee?Jr:Bi,minFilter:fa,samples:Math.max(4,k.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}const re=F.state.transmissionRenderTarget[N.id],_e=N.viewport||H;re.setSize(_e.z*Y.transmissionResolutionScale,_e.w*Y.transmissionResolutionScale);const ue=Y.getRenderTarget(),Re=Y.getActiveCubeFace(),be=Y.getActiveMipmapLevel();Y.setRenderTarget(re),Y.getClearColor(nt),et=Y.getClearAlpha(),et<1&&Y.setClearColor(16777215,.5),Y.clear(),Ft&&pt.render(L);const $e=Y.toneMapping;Y.toneMapping=Tr;const le=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),F.setupLightsView(N),bt===!0&&ot.setGlobalState(Y.clippingPlanes,N),di(w,L,N),ge.updateMultisampleRenderTarget(re),ge.updateRenderTargetMipmap(re),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ne=0,it=B.length;Ne<it;Ne++){const _t=B[Ne],{object:gt,geometry:xt,material:ke,group:qt}=_t;if(ke.side===cr&&gt.layers.test(N.layers)){const mt=ke.side;ke.side=Ri,ke.needsUpdate=!0,Vi(gt,L,N,xt,ke,qt),ke.side=mt,ke.needsUpdate=!0,Ee=!0}}Ee===!0&&(ge.updateMultisampleRenderTarget(re),ge.updateRenderTargetMipmap(re))}Y.setRenderTarget(ue,Re,be),Y.setClearColor(nt,et),le!==void 0&&(N.viewport=le),Y.toneMapping=$e}function di(w,B,L){const N=B.isScene===!0?B.overrideMaterial:null;for(let z=0,re=w.length;z<re;z++){const _e=w[z],{object:ue,geometry:Re,group:be}=_e;let $e=_e.material;$e.allowOverride===!0&&N!==null&&($e=N),ue.layers.test(L.layers)&&Vi(ue,B,L,Re,$e,be)}}function Vi(w,B,L,N,z,re){w.onBeforeRender(Y,B,L,N,z,re),w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(Y,B,L,N,w,re),z.transparent===!0&&z.side===cr&&z.forceSinglePass===!1?(z.side=Ri,z.needsUpdate=!0,Y.renderBufferDirect(L,B,N,z,w,re),z.side=Kr,z.needsUpdate=!0,Y.renderBufferDirect(L,B,N,z,w,re),z.side=cr):Y.renderBufferDirect(L,B,N,z,w,re),w.onAfterRender(Y,B,L,N,z,re)}function Pi(w,B,L){B.isScene!==!0&&(B=Wt);const N=ce.get(w),z=F.state.lights,re=F.state.shadowsArray,_e=z.state.version,ue=Ve.getParameters(w,z.state,re,B,L,F.state.lightProbeGridArray),Re=Ve.getProgramCacheKey(ue);let be=N.programs;N.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,N.fog=B.fog;const $e=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;N.envMap=Le.get(w.envMap||N.environment,$e),N.envMapRotation=N.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,be===void 0&&(w.addEventListener("dispose",Cn),be=new Map,N.programs=be);let le=be.get(Re);if(le!==void 0){if(N.currentProgram===le&&N.lightsStateVersion===_e)return pr(w,ue),le}else ue.uniforms=Ve.getUniforms(w),K!==null&&w.isNodeMaterial&&K.build(w,L,ue),w.onBeforeCompile(ue,Y),le=Ve.acquireProgram(ue,Re),be.set(Re,le),N.uniforms=ue.uniforms;const Ee=N.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ee.clippingPlanes=ot.uniform),pr(w,ue),N.needsLights=de(w),N.lightsStateVersion=_e,N.needsLights&&(Ee.ambientLightColor.value=z.state.ambient,Ee.lightProbe.value=z.state.probe,Ee.directionalLights.value=z.state.directional,Ee.directionalLightShadows.value=z.state.directionalShadow,Ee.spotLights.value=z.state.spot,Ee.spotLightShadows.value=z.state.spotShadow,Ee.rectAreaLights.value=z.state.rectArea,Ee.ltc_1.value=z.state.rectAreaLTC1,Ee.ltc_2.value=z.state.rectAreaLTC2,Ee.pointLights.value=z.state.point,Ee.pointLightShadows.value=z.state.pointShadow,Ee.hemisphereLights.value=z.state.hemi,Ee.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ee.spotLightMatrix.value=z.state.spotLightMatrix,Ee.spotLightMap.value=z.state.spotLightMap,Ee.pointShadowMatrix.value=z.state.pointShadowMatrix),N.lightProbeGrid=F.state.lightProbeGridArray.length>0,N.currentProgram=le,N.uniformsList=null,le}function hr(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=qc.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function pr(w,B){const L=ce.get(w);L.outputColorSpace=B.outputColorSpace,L.batching=B.batching,L.batchingColor=B.batchingColor,L.instancing=B.instancing,L.instancingColor=B.instancingColor,L.instancingMorph=B.instancingMorph,L.skinning=B.skinning,L.morphTargets=B.morphTargets,L.morphNormals=B.morphNormals,L.morphColors=B.morphColors,L.morphTargetsCount=B.morphTargetsCount,L.numClippingPlanes=B.numClippingPlanes,L.numIntersection=B.numClipIntersection,L.vertexAlphas=B.vertexAlphas,L.vertexTangents=B.vertexTangents,L.toneMapping=B.toneMapping}function ts(w,B){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;A.setFromMatrixPosition(B.matrixWorld);for(let L=0,N=w.length;L<N;L++){const z=w[L];if(z.texture!==null&&z.boundingBox.containsPoint(A))return z}return null}function P(w,B,L,N,z){B.isScene!==!0&&(B=Wt),ge.resetTextureUnits();const re=B.fog,_e=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?B.environment:null,ue=J===null?Y.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Vt.workingColorSpace,Re=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,be=Le.get(N.envMap||_e,Re),$e=N.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,le=!!L.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Ee=!!L.morphAttributes.position,Ne=!!L.morphAttributes.normal,it=!!L.morphAttributes.color;let _t=Tr;N.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(_t=Y.toneMapping);const gt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,xt=gt!==void 0?gt.length:0,ke=ce.get(N),qt=F.state.lights;if(bt===!0&&(Ct===!0||w!==he)){const Ht=w===he&&N.id===xe;ot.setState(N,w,Ht)}let mt=!1;N.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==qt.state.version||ke.outputColorSpace!==ue||z.isBatchedMesh&&ke.batching===!1||!z.isBatchedMesh&&ke.batching===!0||z.isBatchedMesh&&ke.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&ke.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&ke.instancing===!1||!z.isInstancedMesh&&ke.instancing===!0||z.isSkinnedMesh&&ke.skinning===!1||!z.isSkinnedMesh&&ke.skinning===!0||z.isInstancedMesh&&ke.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ke.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&ke.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&ke.instancingMorph===!1&&z.morphTexture!==null||ke.envMap!==be||N.fog===!0&&ke.fog!==re||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ot.numPlanes||ke.numIntersection!==ot.numIntersection)||ke.vertexAlphas!==$e||ke.vertexTangents!==le||ke.morphTargets!==Ee||ke.morphNormals!==Ne||ke.morphColors!==it||ke.toneMapping!==_t||ke.morphTargetsCount!==xt||!!ke.lightProbeGrid!=F.state.lightProbeGridArray.length>0)&&(mt=!0):(mt=!0,ke.__version=N.version);let pn=ke.currentProgram;mt===!0&&(pn=Pi(N,B,z),K&&N.isNodeMaterial&&K.onUpdateProgram(N,pn,ke));let Pn=!1,ut=!1,mn=!1;const Nt=pn.getUniforms(),zt=ke.uniforms;if(b.useProgram(pn.program)&&(Pn=!0,ut=!0,mn=!0),N.id!==xe&&(xe=N.id,ut=!0),ke.needsLights){const Ht=ts(F.state.lightProbeGridArray,z);ke.lightProbeGrid!==Ht&&(ke.lightProbeGrid=Ht,ut=!0)}if(Pn||he!==w){b.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Nt.setValue(Q,"projectionMatrix",w.projectionMatrix),Nt.setValue(Q,"viewMatrix",w.matrixWorldInverse);const fi=Nt.map.cameraPosition;fi!==void 0&&fi.setValue(Q,Kt.setFromMatrixPosition(w.matrixWorld)),k.logarithmicDepthBuffer&&Nt.setValue(Q,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&Nt.setValue(Q,"isOrthographic",w.isOrthographicCamera===!0),he!==w&&(he=w,ut=!0,mn=!0)}if(ke.needsLights&&(qt.state.directionalShadowMap.length>0&&Nt.setValue(Q,"directionalShadowMap",qt.state.directionalShadowMap,ge),qt.state.spotShadowMap.length>0&&Nt.setValue(Q,"spotShadowMap",qt.state.spotShadowMap,ge),qt.state.pointShadowMap.length>0&&Nt.setValue(Q,"pointShadowMap",qt.state.pointShadowMap,ge)),z.isSkinnedMesh){Nt.setOptional(Q,z,"bindMatrix"),Nt.setOptional(Q,z,"bindMatrixInverse");const Ht=z.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Nt.setValue(Q,"boneTexture",Ht.boneTexture,ge))}z.isBatchedMesh&&(Nt.setOptional(Q,z,"batchingTexture"),Nt.setValue(Q,"batchingTexture",z._matricesTexture,ge),Nt.setOptional(Q,z,"batchingIdTexture"),Nt.setValue(Q,"batchingIdTexture",z._indirectTexture,ge),Nt.setOptional(Q,z,"batchingColorTexture"),z._colorsTexture!==null&&Nt.setValue(Q,"batchingColorTexture",z._colorsTexture,ge));const rn=L.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&$.update(z,L,pn),(ut||ke.receiveShadow!==z.receiveShadow)&&(ke.receiveShadow=z.receiveShadow,Nt.setValue(Q,"receiveShadow",z.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&B.environment!==null&&(zt.envMapIntensity.value=B.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=Eb()),ut){if(Nt.setValue(Q,"toneMappingExposure",Y.toneMappingExposure),ke.needsLights&&X(zt,mn),re&&N.fog===!0&&Ke.refreshFogUniforms(zt,re),Ke.refreshMaterialUniforms(zt,N,Se,Ae,F.state.transmissionRenderTarget[w.id]),ke.needsLights&&ke.lightProbeGrid){const Ht=ke.lightProbeGrid;zt.probesSH.value=Ht.texture,zt.probesMin.value.copy(Ht.boundingBox.min),zt.probesMax.value.copy(Ht.boundingBox.max),zt.probesResolution.value.copy(Ht.resolution)}qc.upload(Q,hr(ke),zt,ge)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(qc.upload(Q,hr(ke),zt,ge),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&Nt.setValue(Q,"center",z.center),Nt.setValue(Q,"modelViewMatrix",z.modelViewMatrix),Nt.setValue(Q,"normalMatrix",z.normalMatrix),Nt.setValue(Q,"modelMatrix",z.matrixWorld),N.uniformsGroups!==void 0){const Ht=N.uniformsGroups;for(let fi=0,yi=Ht.length;fi<yi;fi++){const Dr=Ht[fi];Te.update(Dr,pn),Te.bind(Dr,pn)}}return pn}function X(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function de(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(w,B,L){const N=ce.get(w);N.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),ce.get(w.texture).__webglTexture=B,ce.get(w.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:L,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){const L=ce.get(w);L.__webglFramebuffer=B,L.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,L=0){J=w,fe=B,te=L;let N=null,z=!1,re=!1;if(w){const ue=ce.get(w);if(ue.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(Q.FRAMEBUFFER,ue.__webglFramebuffer),H.copy(w.viewport),se.copy(w.scissor),Ye=w.scissorTest,b.viewport(H),b.scissor(se),b.setScissorTest(Ye),xe=-1;return}else if(ue.__webglFramebuffer===void 0)ge.setupRenderTarget(w);else if(ue.__hasExternalTextures)ge.rebindTextures(w,ce.get(w.texture).__webglTexture,ce.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const $e=w.depthTexture;if(ue.__boundDepthTexture!==$e){if($e!==null&&ce.has($e)&&(w.width!==$e.image.width||w.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(w)}}const Re=w.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(re=!0);const be=ce.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(be[B])?N=be[B][L]:N=be[B],z=!0):w.samples>0&&ge.useMultisampledRTT(w)===!1?N=ce.get(w).__webglMultisampledFramebuffer:Array.isArray(be)?N=be[L]:N=be,H.copy(w.viewport),se.copy(w.scissor),Ye=w.scissorTest}else H.copy(at).multiplyScalar(Se).floor(),se.copy(Jt).multiplyScalar(Se).floor(),Ye=vt;if(L!==0&&(N=ae),b.bindFramebuffer(Q.FRAMEBUFFER,N)&&b.drawBuffers(w,N),b.viewport(H),b.scissor(se),b.setScissorTest(Ye),z){const ue=ce.get(w.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+B,ue.__webglTexture,L)}else if(re){const ue=B;for(let Re=0;Re<w.textures.length;Re++){const be=ce.get(w.textures[Re]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Re,be.__webglTexture,L,ue)}}else if(w!==null&&L!==0){const ue=ce.get(w.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,ue.__webglTexture,L)}xe=-1},this.readRenderTargetPixels=function(w,B,L,N,z,re,_e,ue=0){if(!(w&&w.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(Re=Re[_e]),Re){b.bindFramebuffer(Q.FRAMEBUFFER,Re);try{const be=w.textures[ue],$e=be.format,le=be.type;if(w.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+ue),!k.textureFormatReadable($e)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!k.textureTypeReadable(le)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-N&&L>=0&&L<=w.height-z&&Q.readPixels(B,L,N,z,Pe.convert($e),Pe.convert(le),re)}finally{const be=J!==null?ce.get(J).__webglFramebuffer:null;b.bindFramebuffer(Q.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(w,B,L,N,z,re,_e,ue=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(Re=Re[_e]),Re)if(B>=0&&B<=w.width-N&&L>=0&&L<=w.height-z){b.bindFramebuffer(Q.FRAMEBUFFER,Re);const be=w.textures[ue],$e=be.format,le=be.type;if(w.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+ue),!k.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ee),Q.bufferData(Q.PIXEL_PACK_BUFFER,re.byteLength,Q.STREAM_READ),Q.readPixels(B,L,N,z,Pe.convert($e),Pe.convert(le),0);const Ne=J!==null?ce.get(J).__webglFramebuffer:null;b.bindFramebuffer(Q.FRAMEBUFFER,Ne);const it=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await $_(Q,it,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ee),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,re),Q.deleteBuffer(Ee),Q.deleteSync(it),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,L=0){const N=Math.pow(2,-L),z=Math.floor(w.image.width*N),re=Math.floor(w.image.height*N),_e=B!==null?B.x:0,ue=B!==null?B.y:0;ge.setTexture2D(w,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,L,0,0,_e,ue,z,re),b.unbindTexture()},this.copyTextureToTexture=function(w,B,L=null,N=null,z=0,re=0){let _e,ue,Re,be,$e,le,Ee,Ne,it;const _t=w.isCompressedTexture?w.mipmaps[re]:w.image;if(L!==null)_e=L.max.x-L.min.x,ue=L.max.y-L.min.y,Re=L.isBox3?L.max.z-L.min.z:1,be=L.min.x,$e=L.min.y,le=L.isBox3?L.min.z:0;else{const zt=Math.pow(2,-z);_e=Math.floor(_t.width*zt),ue=Math.floor(_t.height*zt),w.isDataArrayTexture?Re=_t.depth:w.isData3DTexture?Re=Math.floor(_t.depth*zt):Re=1,be=0,$e=0,le=0}N!==null?(Ee=N.x,Ne=N.y,it=N.z):(Ee=0,Ne=0,it=0);const gt=Pe.convert(B.format),xt=Pe.convert(B.type);let ke;B.isData3DTexture?(ge.setTexture3D(B,0),ke=Q.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ge.setTexture2DArray(B,0),ke=Q.TEXTURE_2D_ARRAY):(ge.setTexture2D(B,0),ke=Q.TEXTURE_2D),b.activeTexture(Q.TEXTURE0),b.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,B.flipY),b.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),b.pixelStorei(Q.UNPACK_ALIGNMENT,B.unpackAlignment);const qt=b.getParameter(Q.UNPACK_ROW_LENGTH),mt=b.getParameter(Q.UNPACK_IMAGE_HEIGHT),pn=b.getParameter(Q.UNPACK_SKIP_PIXELS),Pn=b.getParameter(Q.UNPACK_SKIP_ROWS),ut=b.getParameter(Q.UNPACK_SKIP_IMAGES);b.pixelStorei(Q.UNPACK_ROW_LENGTH,_t.width),b.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,_t.height),b.pixelStorei(Q.UNPACK_SKIP_PIXELS,be),b.pixelStorei(Q.UNPACK_SKIP_ROWS,$e),b.pixelStorei(Q.UNPACK_SKIP_IMAGES,le);const mn=w.isDataArrayTexture||w.isData3DTexture,Nt=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const zt=ce.get(w),rn=ce.get(B),Ht=ce.get(zt.__renderTarget),fi=ce.get(rn.__renderTarget);b.bindFramebuffer(Q.READ_FRAMEBUFFER,Ht.__webglFramebuffer),b.bindFramebuffer(Q.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let yi=0;yi<Re;yi++)mn&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ce.get(w).__webglTexture,z,le+yi),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ce.get(B).__webglTexture,re,it+yi)),Q.blitFramebuffer(be,$e,_e,ue,Ee,Ne,_e,ue,Q.DEPTH_BUFFER_BIT,Q.NEAREST);b.bindFramebuffer(Q.READ_FRAMEBUFFER,null),b.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||ce.has(w)){const zt=ce.get(w),rn=ce.get(B);b.bindFramebuffer(Q.READ_FRAMEBUFFER,ye),b.bindFramebuffer(Q.DRAW_FRAMEBUFFER,ie);for(let Ht=0;Ht<Re;Ht++)mn?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,zt.__webglTexture,z,le+Ht):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,zt.__webglTexture,z),Nt?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,rn.__webglTexture,re,it+Ht):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,rn.__webglTexture,re),z!==0?Q.blitFramebuffer(be,$e,_e,ue,Ee,Ne,_e,ue,Q.COLOR_BUFFER_BIT,Q.NEAREST):Nt?Q.copyTexSubImage3D(ke,re,Ee,Ne,it+Ht,be,$e,_e,ue):Q.copyTexSubImage2D(ke,re,Ee,Ne,be,$e,_e,ue);b.bindFramebuffer(Q.READ_FRAMEBUFFER,null),b.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Nt?w.isDataTexture||w.isData3DTexture?Q.texSubImage3D(ke,re,Ee,Ne,it,_e,ue,Re,gt,xt,_t.data):B.isCompressedArrayTexture?Q.compressedTexSubImage3D(ke,re,Ee,Ne,it,_e,ue,Re,gt,_t.data):Q.texSubImage3D(ke,re,Ee,Ne,it,_e,ue,Re,gt,xt,_t):w.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,re,Ee,Ne,_e,ue,gt,xt,_t.data):w.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,re,Ee,Ne,_t.width,_t.height,gt,_t.data):Q.texSubImage2D(Q.TEXTURE_2D,re,Ee,Ne,_e,ue,gt,xt,_t);b.pixelStorei(Q.UNPACK_ROW_LENGTH,qt),b.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,mt),b.pixelStorei(Q.UNPACK_SKIP_PIXELS,pn),b.pixelStorei(Q.UNPACK_SKIP_ROWS,Pn),b.pixelStorei(Q.UNPACK_SKIP_IMAGES,ut),re===0&&B.generateMipmaps&&Q.generateMipmap(ke),b.unbindTexture()},this.initRenderTarget=function(w){ce.get(w).__webglFramebuffer===void 0&&ge.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ge.setTextureCube(w,0):w.isData3DTexture?ge.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ge.setTexture2DArray(w,0):ge.setTexture2D(w,0),b.unbindTexture()},this.resetState=function(){fe=0,te=0,J=null,b.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}}const kg={type:"change"},$h={type:"start"},Nx={type:"end"},Vc=new vl,zg=new Yr,Ab=Math.cos(70*Ci.DEG2RAD),kn=new j,Ai=2*Math.PI,tn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ef=1e-6;class Cb extends P1{constructor(e,t=null){super(e,t),this.state=tn.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ls.ROTATE,MIDDLE:Ls.DOLLY,RIGHT:Ls.PAN},this.touches={ONE:da.ROTATE,TWO:da.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new Ds,this._lastTargetPosition=new j,this._quat=new Ds().setFromUnitVectors(e.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fg,this._sphericalDelta=new fg,this._scale=1,this._panOffset=new j,this._rotateStart=new Xe,this._rotateEnd=new Xe,this._rotateDelta=new Xe,this._panStart=new Xe,this._panEnd=new Xe,this._panDelta=new Xe,this._dollyStart=new Xe,this._dollyEnd=new Xe,this._dollyDelta=new Xe,this._dollyDirection=new j,this._mouse=new Xe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Pb.bind(this),this._onPointerDown=Rb.bind(this),this._onPointerUp=Nb.bind(this),this._onContextMenu=kb.bind(this),this._onMouseWheel=Ib.bind(this),this._onKeyDown=Ub.bind(this),this._onTouchStart=Fb.bind(this),this._onTouchMove=Ob.bind(this),this._onMouseDown=Lb.bind(this),this._onMouseMove=Db.bind(this),this._interceptControlDown=zb.bind(this),this._interceptControlUp=Bb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(kg),this.update(),this.state=tn.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;kn.copy(t).sub(this.target),kn.applyQuaternion(this._quat),this._spherical.setFromVector3(kn),this.autoRotate&&this.state===tn.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(r)&&isFinite(a)&&(r<-Math.PI?r+=Ai:r>Math.PI&&(r-=Ai),a<-Math.PI?a+=Ai:a>Math.PI&&(a-=Ai),r<=a?this._spherical.theta=Math.max(r,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+a)/2?Math.max(r,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=c!=this._spherical.radius}if(kn.setFromSpherical(this._spherical),kn.applyQuaternion(this._quatInverse),t.copy(this.target).add(kn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){const d=kn.length();c=this._clampDistance(d*this._scale);const h=d-c;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const d=new j(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const p=new j(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),c=kn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Vc.origin.copy(this.object.position),Vc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vc.direction))<Ab?this.object.lookAt(this.target):(zg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vc.intersectPlane(zg,this.target))))}else if(this.object.isOrthographicCamera){const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Ef||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ef||this._lastTargetPosition.distanceToSquared(this.target)>Ef?(this.dispatchEvent(kg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ai/60*this.autoRotateSpeed*e:Ai/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){kn.setFromMatrixColumn(t,0),kn.multiplyScalar(-e),this._panOffset.add(kn)}_panUp(e,t){this.screenSpacePanning===!0?kn.setFromMatrixColumn(t,1):(kn.setFromMatrixColumn(t,0),kn.crossVectors(this.object.up,kn)),kn.multiplyScalar(e),this._panOffset.add(kn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;kn.copy(a).sub(this.target);let l=kn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),a=e-r.left,l=t-r.top,c=r.width,d=r.height;this._mouse.x=a/c*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ai*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ai*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(r,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(r,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),a=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(a,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ai*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ai*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(r,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const c=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(c,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Xe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function Rb(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Pb(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Nb(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Nx),this.state=tn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Lb(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=tn.DOLLY;break;case Ls.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=tn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=tn.ROTATE}break;case Ls.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=tn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=tn.PAN}break;default:this.state=tn.NONE}this.state!==tn.NONE&&this.dispatchEvent($h)}function Db(s){switch(this.state){case tn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case tn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case tn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Ib(s){this.enabled===!1||this.enableZoom===!1||this.state!==tn.NONE||(s.preventDefault(),this.dispatchEvent($h),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Nx))}function Ub(s){this.enabled!==!1&&this._handleKeyDown(s)}function Fb(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case da.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=tn.TOUCH_ROTATE;break;case da.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=tn.TOUCH_PAN;break;default:this.state=tn.NONE}break;case 2:switch(this.touches.TWO){case da.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=tn.TOUCH_DOLLY_PAN;break;case da.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=tn.TOUCH_DOLLY_ROTATE;break;default:this.state=tn.NONE}break;default:this.state=tn.NONE}this.state!==tn.NONE&&this.dispatchEvent($h)}function Ob(s){switch(this._trackPointer(s),this.state){case tn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case tn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case tn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case tn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=tn.NONE}}function kb(s){this.enabled!==!1&&s.preventDefault()}function zb(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Bb(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tf({label:s,value:e,onChange:t}){return E.jsxs("div",{className:"mb-5",children:[E.jsxs("div",{className:"flex justify-between items-center mb-2",children:[E.jsx("span",{className:"text-[#e8d5a0]",style:{fontFamily:"'VT323', monospace",fontSize:"1.4rem"},children:s}),E.jsxs("span",{className:"text-[#f0a030]",style:{fontFamily:"'VT323', monospace",fontSize:"1.4rem"},children:[e,"%"]})]}),E.jsxs("div",{className:"relative w-full h-3 flex items-center",children:[E.jsx("div",{className:"absolute w-full h-[3px] rounded bg-[#5a3a10]"}),E.jsx("div",{className:"absolute h-[3px] rounded bg-[#c97c00]",style:{width:`${e}%`}}),E.jsx("input",{type:"range",min:0,max:100,value:e,onChange:r=>t(Number(r.target.value)),className:"absolute w-full h-3 opacity-0 cursor-pointer",style:{zIndex:2}}),E.jsx("div",{className:"absolute w-4 h-4 rounded-full bg-[#f0a030] border-2 border-[#1e1000] shadow-lg pointer-events-none",style:{left:`calc(${e}% - 8px)`}})]})]})}function Bg({label:s,value:e,onChange:t}){return E.jsxs("div",{className:"flex justify-between items-center px-4 py-3 rounded mb-5 cursor-pointer",style:{background:"#2a1800",border:"1px solid #5a3a10"},onClick:()=>t(!e),children:[E.jsx("span",{style:{fontFamily:"'VT323', monospace",fontSize:"1.4rem",color:"#e8d5a0"},children:s}),E.jsx("div",{className:"relative w-12 h-6 rounded-full transition-colors duration-200",style:{background:e?"#c97c00":"#3a2800"},children:E.jsx("div",{className:"absolute top-[3px] w-[18px] h-[18px] rounded-full bg-[#f0a030] shadow transition-all duration-200",style:{left:e?"calc(100% - 21px)":"3px"}})})]})}function Vb(){const s=Array.from({length:70},(e,t)=>{const r=((t*29.4+Math.sin(t*.73)*22+t%7*3)%100+100)%100,a=((t*17.3+Math.cos(t*1.17)*15+t%5*4)%100+100)%100;return{x:`${r}%`,y:`${a}%`,r:t%5===0?1.5:.8,opacity:.4+t%7*.08,delay:t%13*.3}});return E.jsxs("div",{className:"absolute inset-0 overflow-hidden",children:[E.jsx("div",{className:"absolute inset-0",style:{background:"linear-gradient(180deg, #06111e 0%, #0a1f35 45%, #0d2a20 80%, #0e2218 100%)"}}),E.jsx("svg",{className:"absolute inset-0 w-full h-full",preserveAspectRatio:"xMidYMid slice",children:s.map((e,t)=>E.jsx("circle",{cx:e.x,cy:e.y,r:e.r,fill:"#d4e8f0",opacity:e.opacity,style:{animation:`twinkle ${2+e.delay}s ease-in-out infinite alternate`,animationDelay:`${e.delay}s`}},t))}),E.jsxs("svg",{className:"absolute bottom-0 w-full",viewBox:"0 0 1200 700",preserveAspectRatio:"xMidYMax slice",style:{height:"90%"},children:[E.jsx("polygon",{points:"0,500 180,250 360,500",fill:"#081520",opacity:"0.9"}),E.jsx("polygon",{points:"200,500 450,180 700,500",fill:"#091822",opacity:"0.95"}),E.jsx("polygon",{points:"500,500 750,200 1000,500",fill:"#081520",opacity:"0.9"}),E.jsx("polygon",{points:"750,500 1000,230 1200,500",fill:"#091822",opacity:"0.95"}),E.jsx("polygon",{points:"900,500 1100,260 1200,400",fill:"#0a1a24"}),E.jsx("rect",{x:"0",y:"480",width:"1200",height:"220",fill:"#0d2018"}),E.jsx("ellipse",{cx:"590",cy:"560",rx:"230",ry:"70",fill:"#1a3a5c"}),E.jsx("ellipse",{cx:"590",cy:"560",rx:"220",ry:"62",fill:"#1e4468",opacity:"0.7"}),E.jsx("ellipse",{cx:"560",cy:"548",rx:"60",ry:"14",fill:"#4a90c4",opacity:"0.15"}),E.jsx("ellipse",{cx:"620",cy:"570",rx:"40",ry:"8",fill:"#4a90c4",opacity:"0.1"}),E.jsx("rect",{x:"572",y:"508",width:"36",height:"55",fill:"#4a2e10",opacity:"0.9"}),E.jsx("rect",{x:"564",y:"504",width:"52",height:"6",fill:"#5a3a14"}),E.jsx("rect",{x:"564",y:"518",width:"52",height:"4",fill:"#5a3a14"}),E.jsx("rect",{x:"564",y:"532",width:"52",height:"4",fill:"#5a3a14"}),E.jsx("ellipse",{cx:"500",cy:"550",rx:"18",ry:"6",fill:"#1a5a20",opacity:"0.7"}),E.jsx("ellipse",{cx:"540",cy:"572",rx:"14",ry:"5",fill:"#1a5a20",opacity:"0.7"}),E.jsx("ellipse",{cx:"650",cy:"558",rx:"16",ry:"5",fill:"#1a5a20",opacity:"0.7"}),E.jsx("ellipse",{cx:"680",cy:"540",rx:"12",ry:"4",fill:"#1a5a20",opacity:"0.6"}),[60,110,155,200,240].map((e,t)=>E.jsxs("g",{children:[E.jsx("polygon",{points:`${e},${480-t*10} ${e-35-t*5},540 ${e+35+t*5},540`,fill:"#071812"}),E.jsx("polygon",{points:`${e},${450-t*10} ${e-28-t*4},510 ${e+28+t*4},510`,fill:"#091e14"}),E.jsx("polygon",{points:`${e},${420-t*10} ${e-20-t*3},480 ${e+20+t*3},480`,fill:"#0b2418"})]},`tl-${t}`)),[960,1010,1055,1100,1140].map((e,t)=>E.jsxs("g",{children:[E.jsx("polygon",{points:`${e},${475-t*8} ${e-35-t*4},540 ${e+35+t*4},540`,fill:"#071812"}),E.jsx("polygon",{points:`${e},${445-t*8} ${e-28-t*3},510 ${e+28+t*3},510`,fill:"#091e14"}),E.jsx("polygon",{points:`${e},${415-t*8} ${e-20-t*2},478 ${e+20+t*2},478`,fill:"#0b2418"})]},`tr-${t}`)),[340,375].map((e,t)=>E.jsxs("g",{children:[E.jsx("polygon",{points:`${e},430 ${e-30},500 ${e+30},500`,fill:"#091c12"}),E.jsx("polygon",{points:`${e},400 ${e-24},470 ${e+24},470`,fill:"#0b2218"}),E.jsx("polygon",{points:`${e},372 ${e-18},440 ${e+18},440`,fill:"#0d2a1e"})]},`tm-${t}`)),[810,845].map((e,t)=>E.jsxs("g",{children:[E.jsx("polygon",{points:`${e},432 ${e-30},500 ${e+30},500`,fill:"#091c12"}),E.jsx("polygon",{points:`${e},402 ${e-24},470 ${e+24},470`,fill:"#0b2218"}),E.jsx("polygon",{points:`${e},374 ${e-18},440 ${e+18},440`,fill:"#0d2a1e"})]},`tmr-${t}`)),E.jsx("ellipse",{cx:"450",cy:"528",rx:"28",ry:"8",fill:"#e06010",opacity:"0.2",style:{animation:"pulse 1.8s ease-in-out infinite alternate"}}),E.jsx("ellipse",{cx:"450",cy:"528",rx:"16",ry:"5",fill:"#f08030",opacity:"0.3",style:{animation:"pulse 1.4s ease-in-out infinite alternate"}}),E.jsx("polygon",{points:"450,506 444,526 456,526",fill:"#e06010",opacity:"0.85",style:{animation:"flicker 0.4s ease-in-out infinite alternate"}}),E.jsx("polygon",{points:"450,510 446,524 454,524",fill:"#f8a020",opacity:"0.9",style:{animation:"flicker 0.6s ease-in-out infinite alternate"}}),E.jsx("polygon",{points:"448,512 445,524 451,524",fill:"#ffe060",opacity:"0.7",style:{animation:"flicker 0.3s ease-in-out infinite alternate"}}),E.jsx("rect",{x:"580",y:"465",width:"20",height:"26",fill:"#1e3a8a",rx:"2"}),E.jsx("rect",{x:"582",y:"455",width:"16",height:"14",fill:"#c8956a",rx:"2"}),E.jsx("polygon",{points:"575,456 590,438 605,456",fill:"#2d1a06"}),E.jsx("rect",{x:"573",y:"454",width:"34",height:"4",fill:"#2d1a06"}),E.jsx("line",{x1:"592",y1:"460",x2:"640",y2:"410",stroke:"#4a2e10",strokeWidth:"2"}),E.jsx("line",{x1:"640",y1:"410",x2:"638",y2:"460",stroke:"#9cc",strokeWidth:"0.8",opacity:"0.6"}),E.jsx("ellipse",{cx:"590",cy:"560",rx:"100",ry:"20",fill:"#2060a0",opacity:"0.12",style:{animation:"pulse 3s ease-in-out infinite alternate"}})]}),E.jsx("div",{className:"absolute inset-0 pointer-events-none",style:{background:"radial-gradient(ellipse at center, transparent 30%, rgba(4,10,18,0.7) 100%)"}}),E.jsx("div",{className:"absolute pointer-events-none",style:{bottom:"14%",left:"31%",width:"220px",height:"120px",background:"radial-gradient(ellipse, rgba(200,80,10,0.18) 0%, transparent 70%)",animation:"pulse 1.6s ease-in-out infinite alternate"}})]})}function Hb({onClose:s}){const[e,t]=Ue.useState({master:70,sfx:50,ambience:40,firstPerson:!1,fullscreen:!1}),[r,a]=Ue.useState(!1),l=()=>{a(!0),setTimeout(()=>a(!1),1800)};return E.jsx("div",{className:"fixed inset-0 flex items-center justify-center",style:{zIndex:50,background:"rgba(4,10,18,0.6)",backdropFilter:"blur(2px)"},children:E.jsxs("div",{className:"relative w-full max-w-md mx-4 rounded-lg p-6",style:{background:"#1a0e00",border:"2px solid #c97c00",boxShadow:"0 0 40px rgba(201,124,0,0.25), inset 0 0 60px rgba(0,0,0,0.5)"},children:[E.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[E.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",children:[E.jsx("circle",{cx:"12",cy:"12",r:"3",stroke:"#c97c00",strokeWidth:"2"}),E.jsx("path",{d:"M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41",stroke:"#c97c00",strokeWidth:"2",strokeLinecap:"round"})]}),E.jsx("h2",{style:{fontFamily:"'Press Start 2P', monospace",fontSize:"0.95rem",color:"#f0a030",letterSpacing:"0.08em"},children:"OPTIONS"})]}),E.jsx("div",{className:"w-full h-px mb-6",style:{background:"linear-gradient(90deg, transparent, #c97c00, transparent)"}}),E.jsx(Bg,{label:"First Person",value:e.firstPerson,onChange:c=>t(d=>({...d,firstPerson:c}))}),E.jsx(Bg,{label:"Fullscreen",value:e.fullscreen,onChange:c=>t(d=>({...d,fullscreen:c}))}),E.jsxs("div",{className:"mt-4",children:[E.jsx(Tf,{label:"Master",value:e.master,onChange:c=>t(d=>({...d,master:c}))}),E.jsx(Tf,{label:"SFX",value:e.sfx,onChange:c=>t(d=>({...d,sfx:c}))}),E.jsx(Tf,{label:"Ambience",value:e.ambience,onChange:c=>t(d=>({...d,ambience:c}))})]}),E.jsx("div",{className:"w-full h-px my-5",style:{background:"linear-gradient(90deg, transparent, #c97c00, transparent)"}}),E.jsxs("div",{className:"flex gap-3",children:[E.jsx("button",{onClick:l,className:"flex-1 py-3 rounded transition-all duration-150 active:scale-95",style:{fontFamily:"'Press Start 2P', monospace",fontSize:"0.6rem",letterSpacing:"0.08em",background:r?"#1a4a10":"#1e1000",border:`2px solid ${r?"#4aaa20":"#c97c00"}`,color:r?"#80ee40":"#f0a030",boxShadow:r?"0 0 12px rgba(74,170,32,0.3)":"0 0 8px rgba(201,124,0,0.2)"},children:r?"SAVED!":"SAVE"}),E.jsx("button",{onClick:s,className:"flex-1 py-3 rounded transition-all duration-150 active:scale-95",style:{fontFamily:"'Press Start 2P', monospace",fontSize:"0.6rem",letterSpacing:"0.08em",background:"#1e1000",border:"2px solid #5a3a10",color:"#a08060"},children:"CLOSE"})]})]})})}function Af({children:s,onClick:e,variant:t="primary",titleAction:r}){const a={primary:{bg:"#1e1000",border:"#c97c00",text:"#f0a030",glow:"rgba(201,124,0,0.35)",hoverBg:"#2a1800"},secondary:{bg:"#111a0e",border:"#3a6a28",text:"#70c050",glow:"rgba(58,106,40,0.3)",hoverBg:"#182414"},danger:{bg:"#1a0e0e",border:"#6a2828",text:"#c06050",glow:"rgba(106,40,40,0.25)",hoverBg:"#241010"}}[t],[l,c]=Ue.useState(!1),d=r?null:s;return E.jsxs("button",{onClick:e,onMouseEnter:()=>c(!0),onMouseLeave:()=>c(!1),"data-title-action":r,className:"w-full py-4 rounded transition-all duration-150 active:scale-95 relative overflow-hidden",style:{fontFamily:"'Press Start 2P', monospace",fontSize:"0.75rem",letterSpacing:"0.1em",background:l?a.hoverBg:a.bg,border:`2px solid ${a.border}`,color:a.text,boxShadow:l?`0 0 20px ${a.glow}, inset 0 0 30px rgba(255,255,255,0.03)`:`0 0 8px ${a.glow}`,transform:l?"translateY(-1px)":"none"},children:[l&&E.jsx("div",{className:"absolute inset-0 pointer-events-none",style:{background:"linear-gradient(180deg, rgba(255,255,255,0.04) 0%, transparent 50%)"}}),d]})}function Gb(){return E.jsxs("div",{className:"text-center mb-12",children:[E.jsxs("div",{className:"flex justify-center items-center gap-3 mb-4",children:[E.jsxs("svg",{width:"32",height:"32",viewBox:"0 0 32 32",fill:"none",children:[E.jsx("rect",{x:"2",y:"8",width:"20",height:"16",rx:"2",fill:"#c97c00",opacity:"0.9"}),E.jsx("polygon",{points:"22,12 30,8 30,24 22,20",fill:"#f0a030",opacity:"0.85"}),E.jsx("circle",{cx:"12",cy:"16",r:"5",fill:"#0a1520"}),E.jsx("circle",{cx:"12",cy:"16",r:"3",fill:"#1e3a60"}),E.jsx("circle",{cx:"13.5",cy:"14.5",r:"1",fill:"#7ab8e8",opacity:"0.8"})]}),E.jsx("span",{style:{color:"#c97c00",fontFamily:"'VT323', monospace",fontSize:"1.2rem"},children:"×"}),E.jsxs("svg",{width:"32",height:"32",viewBox:"0 0 32 32",fill:"none",children:[E.jsx("path",{d:"M6 16 C6 10 12 6 20 10 C26 13 28 18 24 22 C20 26 8 24 6 16Z",fill:"#4a90c4",opacity:"0.8"}),E.jsx("path",{d:"M24 22 C26 20 28 18 28 16 L24 18Z",fill:"#70b8e0",opacity:"0.7"}),E.jsx("circle",{cx:"20",cy:"12",r:"1.5",fill:"#0a1520"}),E.jsx("path",{d:"M6 16 C4 15 2 14 4 12",stroke:"#4a90c4",strokeWidth:"1.5",strokeLinecap:"round"}),E.jsx("path",{d:"M5 19 C3 19 2 17 3 15",stroke:"#70b8e0",strokeWidth:"1.2",strokeLinecap:"round",opacity:"0.7"})]})]}),E.jsx("div",{className:"relative inline-block",style:{animation:"floatTitle 4s ease-in-out infinite"},children:E.jsx("h1",{style:{fontFamily:"'Press Start 2P', monospace",fontSize:"clamp(2rem, 6vw, 3.8rem)",color:"#f0a030",letterSpacing:"0.06em",textShadow:"0 0 30px rgba(240,160,48,0.6), 0 0 60px rgba(201,124,0,0.3), 4px 4px 0 #5a2800",lineHeight:1.2},children:"FILM 'N FISH"})}),E.jsx("p",{className:"mt-4",style:{fontFamily:"'VT323', monospace",fontSize:"1.3rem",color:"#a08060",letterSpacing:"0.2em"},children:"CAST · CAPTURE · EXPLORE"}),E.jsxs("div",{className:"flex items-center justify-center gap-3 mt-4",children:[E.jsx("div",{className:"h-px w-16",style:{background:"linear-gradient(90deg, transparent, #c97c00)"}}),E.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",children:E.jsx("polygon",{points:"6,0 12,6 6,12 0,6",fill:"#c97c00",opacity:"0.7"})}),E.jsx("div",{className:"h-px w-16",style:{background:"linear-gradient(90deg, #c97c00, transparent)"}})]})]})}function Wb({onResetProgress:s}){const[e,t]=Ue.useState("title"),[r,a]=Ue.useState(!1);return Ue.useEffect(()=>{const l=setTimeout(()=>a(!0),100);return()=>clearTimeout(l)},[]),E.jsxs("div",{className:"size-full relative overflow-hidden select-none",style:{minHeight:"100vh"},children:[E.jsx("style",{children:`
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
      `}),E.jsx(Vb,{}),E.jsxs("div",{className:"relative flex flex-col items-center justify-center size-full px-4",style:{opacity:r?1:0,transition:"opacity 1.2s ease"},children:[E.jsx(Gb,{}),E.jsxs("div",{className:"flex flex-col gap-3 w-full max-w-xs",style:{animation:"fadeInUp 0.8s ease 0.4s both"},children:[E.jsx(Af,{variant:"primary",titleAction:"play",children:"▶   PLAY"}),E.jsx(Af,{variant:"secondary",titleAction:"options",onClick:()=>t("options"),children:"⚙   OPTIONS"}),E.jsx(Af,{variant:"danger",titleAction:"quit",onClick:s,children:"✕   QUIT"})]}),E.jsx("div",{className:"absolute bottom-5 left-1/2 -translate-x-1/2",style:{fontFamily:"'VT323', monospace",fontSize:"0.85rem",color:"#5a4a30",letterSpacing:"0.15em"},children:"v0.1.0  ·  EARLY ACCESS"}),E.jsx("div",{className:"absolute top-4 left-4 opacity-30",children:E.jsx("svg",{width:"40",height:"40",viewBox:"0 0 40 40",children:E.jsx("path",{d:"M0 40 L0 0 L40 0",stroke:"#c97c00",strokeWidth:"2",fill:"none"})})}),E.jsx("div",{className:"absolute top-4 right-4 opacity-30",children:E.jsx("svg",{width:"40",height:"40",viewBox:"0 0 40 40",children:E.jsx("path",{d:"M40 40 L40 0 L0 0",stroke:"#c97c00",strokeWidth:"2",fill:"none"})})}),E.jsx("div",{className:"absolute bottom-4 left-4 opacity-30",children:E.jsx("svg",{width:"40",height:"40",viewBox:"0 0 40 40",children:E.jsx("path",{d:"M0 0 L0 40 L40 40",stroke:"#c97c00",strokeWidth:"2",fill:"none"})})}),E.jsx("div",{className:"absolute bottom-4 right-4 opacity-30",children:E.jsx("svg",{width:"40",height:"40",viewBox:"0 0 40 40",children:E.jsx("path",{d:"M40 0 L40 40 L0 40",stroke:"#c97c00",strokeWidth:"2",fill:"none"})})})]}),e==="options"&&E.jsx(Hb,{onClose:()=>t("title")})]})}function Xb({onStart:s,onOptions:e,onResetProgress:t}){const r=Ue.useRef(null);return Ue.useEffect(()=>{const a=r.current;if(!a)return;const l=y=>Array.from(a.querySelectorAll("button")).find(S=>(S.textContent||"").replace(/\s+/g," ").trim().toUpperCase().includes(y)),c=a.querySelector('[data-title-action="play"]')??l("PLAY"),d=a.querySelector('[data-title-action="quit"]')??l("QUIT"),h=a.querySelector('[data-title-action="options"]')??l("OPTIONS"),p=Array.from(a.querySelectorAll("div")).find(y=>{const S=(y.textContent||"").replace(/\s+/g," ").trim();return y.children.length===0&&(S.includes("EARLY ACCESS")||S.includes("v0.1.0"))});if(p&&(p.style.display="none"),!c&&!h&&!d)return;const x=y=>{y.preventDefault(),y.stopPropagation(),s()};c==null||c.addEventListener("click",x,!0);let _=null;d&&(d.classList.add("sp-title-reset-button"),_=y=>{y.preventDefault(),y.stopPropagation(),t()},d.addEventListener("click",_,!0));const m=y=>{y.preventDefault(),y.stopPropagation(),e()};return h==null||h.addEventListener("click",m,!0),()=>{c==null||c.removeEventListener("click",x,!0),d&&_&&d.removeEventListener("click",_,!0),h==null||h.removeEventListener("click",m,!0)}},[s,e,t]),E.jsxs("div",{ref:r,className:"sp-title-screen-bridge",style:{position:"fixed",inset:0,zIndex:60},children:[E.jsx("style",{children:`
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
      `}),E.jsx(Wb,{onResetProgress:t}),E.jsx("div",{className:"sp-title-version-tag",children:"v0.1.0 · EARLY ACCESS"})]})}const su=[{id:"soggy_frog",name:"Soggy Frog",rarity:"common",flavor:"Found tangled in pondweed. Seems unbothered.",weight:.3},{id:"sunset_guppy",name:"Sunset Guppy",rarity:"common",flavor:"Scales shimmer like a tiny setting sun.",weight:.28},{id:"derpy_axolotl",name:"Derpy Axolotl",rarity:"rare",flavor:"Perpetually surprised. Perpetually adorable.",weight:.18},{id:"mossy_turtle",name:"Mossy Turtle",rarity:"rare",flavor:"An entire ecosystem on its back. Respectable.",weight:.14},{id:"cosmic_koi",name:"Cosmic Koi",rarity:"legendary",flavor:"Swims between the stars. Or maybe just the lily pads.",weight:.06},{id:"glitchy_duck",name:"Glitchy Duck",rarity:"legendary",flavor:"ERROR: CUTE DETECTED. RENDERING ANYWAY.",weight:.04}],oa={common:"#7ec88a",rare:"#5ab4e0",legendary:"#c880f0"},jb={common:"Common",rare:"★ Rare",legendary:"✦ LEGENDARY"};function Yb(s=!1,e=!1){const t=su.map(l=>({...l,weight:l.weight*(l.rarity==="legendary"?e?3:s?1.5:1:l.rarity==="rare"&&s?2:1)})),r=t.reduce((l,c)=>l+c.weight,0);let a=Math.random()*r;for(const l of t)if(a-=l.weight,a<=0)return l;return su[0]}const Vg={common:5,rare:20,legendary:75},$b=[{id:"lucky_lure",name:"Lucky Lure",icon:"🎣",cost:15,desc:"Increases rare fish odds."},{id:"comfy_chair",name:"Comfy Chair",icon:"🪑",cost:30,desc:"Bite window lasts 50% longer."},{id:"bigger_net",name:"Bigger Net",icon:"🥅",cost:50,desc:"Reel zone is slightly wider."},{id:"night_lamp",name:"Night Lamp",icon:"🏮",cost:40,desc:"Brighter campfire at night."},{id:"ancient_rod",name:"Ancient Rod",icon:"⚱️",cost:100,desc:"Legendary fish appear more often."},{id:"cozy_blanket",name:"Cozy Blanket",icon:"🧣",cost:20,desc:"Nothing. Just cozy."}];function qb(){let s=null,e=null,t=null,r=null,a=null,l={master:.72,music:.6,sfx:.78,ambience:.34},c=!0;const d=()=>(s||(s=new(window.AudioContext||window.webkitAudioContext),e=s.createGain(),t=s.createGain(),r=s.createGain(),a=s.createGain(),e.connect(s.destination),t.connect(e),r.connect(e),a.connect(e),h(l)),s),h=y=>{l={...l,...y},e&&t&&r&&a&&(e.gain.value=l.master,t.gain.value=l.sfx*l.master,r.gain.value=l.ambience*l.master,a.gain.value=l.music*l.master)},p=(y,S,R,v,M,D=0)=>{const U=d(),A=U.createOscillator(),O=U.createGain();A.type=S,A.frequency.setValueAtTime(y,U.currentTime+D),M&&A.frequency.exponentialRampToValueAtTime(M,U.currentTime+D+R),O.gain.setValueAtTime(v,U.currentTime+D),O.gain.exponentialRampToValueAtTime(.001,U.currentTime+D+R),A.connect(O),O.connect(t),A.start(U.currentTime+D),A.stop(U.currentTime+D+R)},x=(y,S,R,v,M="bandpass",D=0,U)=>{const A=d(),O=Math.floor(A.sampleRate*y),F=A.createBuffer(1,O,A.sampleRate),V=F.getChannelData(0);for(let W=0;W<O;W++)V[W]=Math.random()*2-1;const T=A.createBufferSource(),I=A.createBiquadFilter(),Y=A.createGain();T.buffer=F,I.type=M,I.frequency.value=S,I.Q.value=R,Y.gain.setValueAtTime(v,A.currentTime+D),Y.gain.exponentialRampToValueAtTime(.001,A.currentTime+D+y),T.connect(I),I.connect(Y),Y.connect(U??t),T.start(A.currentTime+D)};let _=!1;return{startAmbient:()=>{if(_)return;_=!0;const y=d();[174.6,220,261.6].forEach(R=>{const v=y.createOscillator(),M=y.createGain(),D=y.createBiquadFilter();v.type="sine",v.frequency.value=R,D.type="lowpass",D.frequency.value=380,M.gain.value=.014,v.connect(D),D.connect(M),M.connect(a),v.start()});const S=()=>{x(.025,3e3+Math.random()*2e3,.3,.007,"highpass",0,r),setTimeout(S,100+Math.random()*450)};setTimeout(S,1200)},setVolumes:h,playCast:()=>{p(130,"sine",.38,.22,48),x(.2,700,.3,.06,"highpass")},playSplash:()=>{c&&(x(.14,2600,.4,.45),x(.22,800,.7,.14))},playBite:()=>{[0,.07,.14].forEach((y,S)=>p(880+S*220,"sine",.1,.18,void 0,y))},playShutter:()=>{x(.022,4e3,.2,.7,"highpass"),p(80,"sawtooth",.38,.12,28,.03)},playPageTurn:()=>{x(.24,3500,.5,.13,"highpass")},playReel:()=>{p(440,"square",.04,.06)},playSuccess:()=>{[440,550,660].forEach((y,S)=>p(y,"triangle",.24,.13,void 0,S*.1))},playLegendary:()=>{[523,659,784,1047].forEach((y,S)=>p(y,"sine",.32,.15,void 0,S*.12))},playMiss:()=>{p(200,"square",.16,.07,100)},playSticker:()=>{p(660,"sine",.08,.1)},setWaterSounds:y=>{c=y}}}function Yt(s,e,t,r){s.beginPath(),e.forEach(([a,l],c)=>{c===0?s.moveTo(a,l):s.lineTo(a,l)}),s.closePath(),s.fillStyle=t,s.fill(),r&&(s.strokeStyle=r,s.lineWidth=2,s.stroke())}function Pr(s,e,t,r){s.fillStyle="#ffffff",s.beginPath(),s.arc(e,t,r,0,Math.PI*2),s.fill(),s.fillStyle="#1f2430",s.beginPath(),s.arc(e+r*.28,t-r*.12,r*.45,0,Math.PI*2),s.fill()}const Zb=(s,e,t,r)=>{const a=Math.sin(r*1.5)*3;s.save(),s.translate(e,t+a),Yt(s,[[-34,-4],[-20,-24],[-2,-28],[24,-20],[34,-2],[28,16],[10,24],[-6,24],[-22,18],[-32,6]],"#4f9b5c","#24482f"),Yt(s,[[-12,-8],[-2,-18],[10,-10],[10,6],[-2,10],[-12,2]],"#6bc97a","#24482f"),Yt(s,[[-24,0],[-16,-8],[-8,-4],[-12,8],[-22,10]],"#4b7a4a"),Yt(s,[[14,-4],[24,-12],[32,0],[28,10],[18,10]],"#4b7a4a"),Pr(s,-12,-4,6),Pr(s,12,-4,6),Yt(s,[[-18,14],[-8,24],[0,20],[-8,10]],"#3f6b45"),Yt(s,[[8,14],[18,24],[26,20],[18,10]],"#3f6b45"),s.fillStyle="#f4d36e",s.beginPath(),s.moveTo(0,2),s.lineTo(18,18),s.lineTo(6,20),s.closePath(),s.fill(),s.restore()},Kb=(s,e,t,r)=>{const a=Math.sin(r*2.2)*4,l=Math.sin(r*3.4)*.16;s.save(),s.translate(e,t+a),s.rotate(l),Yt(s,[[-38,-4],[-30,-20],[-4,-24],[24,-12],[34,0],[24,12],[-4,24],[-30,20],[-38,4]],"#ff8c4b","#8f3f1f"),Yt(s,[[-24,-8],[-12,-18],[8,-12],[18,-2],[8,10],[-12,16],[-24,8]],"#ffd36b","#8f3f1f"),Yt(s,[[-20,0],[-12,-8],[-4,0],[-12,8]],"#ff6f3e"),Yt(s,[[10,-18],[22,-8],[30,-18]],"#ffb66b"),Pr(s,18,-3,5),Yt(s,[[18,10],[28,18],[22,4]],"#ff7d4a"),s.restore()},Jb=(s,e,t,r)=>{const a=Math.sin(r*1.2)*4;s.save(),s.translate(e,t+a),Yt(s,[[-34,-4],[-24,-20],[-8,-24],[12,-16],[28,-4],[24,10],[10,20],[-8,20],[-24,12]],"#ff7aa7","#b64b6a"),Yt(s,[[-16,-6],[-6,-14],[8,-8],[10,4],[-2,10],[-14,6]],"#ffb4cb","#b64b6a"),Yt(s,[[-28,4],[-40,12],[-36,-2],[-24,-6]],"#ff5b90"),Yt(s,[[10,10],[20,18],[18,2]],"#ff87aa"),Pr(s,-8,-2,5),Pr(s,12,-2,5),Yt(s,[[-2,12],[8,24],[10,12]],"#ff5b90"),Yt(s,[[-4,-16],[-14,-28],[-20,-18]],"#ff5b90"),Yt(s,[[-2,-16],[8,-28],[12,-18]],"#ff5b90"),s.restore()},Qb=(s,e,t,r)=>{const a=Math.sin(r*.8)*2;s.save(),s.translate(e,t+a),Yt(s,[[-36,-8],[-24,-26],[-2,-28],[22,-22],[34,-6],[30,12],[14,24],[-4,26],[-24,14]],"#4e7f49","#2f4a2f"),Yt(s,[[-20,-10],[-12,-20],[-2,-14],[2,-2],[-10,0]],"#6aaa55"),Yt(s,[[6,-12],[18,-18],[20,-2],[10,2]],"#6aaa55"),Yt(s,[[-14,6],[-8,18],[2,12],[-4,2]],"#6aaa55"),Yt(s,[[8,8],[18,16],[18,4]],"#6aaa55"),Pr(s,14,-5,5),Pr(s,26,-5,5),Yt(s,[[18,-4],[30,-8],[30,2]],"#5a9052"),s.restore()},eE=(s,e,t,r)=>{const a=Math.sin(r*1.8)*5,l=Math.sin(r*2.8)*.12;s.save(),s.translate(e,t+a),s.rotate(l),Yt(s,[[-38,-6],[-28,-22],[-2,-24],[24,-12],[34,0],[24,12],[-2,24],[-28,22],[-38,6]],"#7f5fe2","#4a2d8f"),Yt(s,[[-22,-8],[-10,-16],[6,-12],[16,-2],[6,10],[-10,16],[-22,8]],"#c6a8ff","#4a2d8f"),Yt(s,[[-28,0],[-40,8],[-38,-8]],"#9b7aff"),Yt(s,[[10,-16],[24,-8],[30,-16]],"#f3c6ff"),Pr(s,20,-2,5),Yt(s,[[12,10],[22,18],[20,4]],"#9b7aff"),s.restore()},tE=(s,e,t,r)=>{const a=Math.sin(r*2.1)*3;s.save(),s.translate(e,t+a),Yt(s,[[-28,0],[-20,-18],[-2,-24],[20,-18],[34,-8],[30,8],[18,20],[2,24],[-20,20],[-30,8]],"#f2d35b","#a46a12"),Yt(s,[[14,-12],[32,-10],[24,0]],"#f8b24f"),Yt(s,[[24,-10],[40,-6],[32,2]],"#f2d35b"),Pr(s,8,-6,5),Pr(s,22,-6,5),Yt(s,[[-8,4],[-20,12],[-16,-2]],"#f0b93d"),s.fillStyle="#4c4f6b",s.beginPath(),s.moveTo(0,0),s.lineTo(16,8),s.lineTo(0,14),s.closePath(),s.fill(),s.restore()},lo={soggy_frog:Zb,sunset_guppy:Kb,derpy_axolotl:Jb,mossy_turtle:Qb,cosmic_koi:eE,glitchy_duck:tE};function Ps(s,e,t){return s+(e-s)*t}function nE(s,e,t){return[Ps(s[0],e[0],t),Ps(s[1],e[1],t),Ps(s[2],e[2],t)]}function Cf([s,e,t]){return(s|0)<<16|(e|0)<<8|(t|0)}function Hc([s,e,t]){return`rgb(${s|0},${e|0},${t|0})`}const Es=[{t:0,sTop:[2,5,16],sUp:[4,9,21],sMid:[6,14,32],sBot:[8,16,36],ambC:[60,80,140],ambI:.62,sunC:[160,190,255],sunI:.9,sx:-10,sy:20,sz:-4,fogC:[14,22,44],starOp:1},{t:.2,sTop:[5,8,18],sUp:[12,10,38],sMid:[18,10,44],sBot:[24,12,52],ambC:[55,65,120],ambI:.55,sunC:[140,160,230],sunI:.75,sx:-14,sy:16,sz:-8,fogC:[12,18,38],starOp:.85},{t:.27,sTop:[7,8,14],sUp:[24,14,36],sMid:[180,52,20],sBot:[228,88,48],ambC:[50,25,16],ambI:.55,sunC:[255,120,48],sunI:1.2,sx:-16,sy:6,sz:-8,fogC:[30,14,18],starOp:.3},{t:.35,sTop:[10,18,42],sUp:[28,48,90],sMid:[90,130,170],sBot:[220,168,90],ambC:[200,160,100],ambI:.65,sunC:[255,210,130],sunI:1.8,sx:-12,sy:14,sz:-6,fogC:[40,70,110],starOp:0},{t:.5,sTop:[26,72,136],sUp:[48,110,190],sMid:[100,160,210],sBot:[160,200,230],ambC:[255,248,220],ambI:.95,sunC:[255,250,230],sunI:2.3,sx:5,sy:26,sz:-8,fogC:[80,140,190],starOp:0},{t:.65,sTop:[14,40,80],sUp:[38,78,158],sMid:[80,140,190],sBot:[220,195,100],ambC:[255,220,160],ambI:.8,sunC:[255,210,140],sunI:2,sx:16,sy:14,sz:6,fogC:[70,110,160],starOp:0},{t:.73,sTop:[8,6,14],sUp:[28,10,40],sMid:[148,48,18],sBot:[230,84,36],ambC:[255,96,48],ambI:.55,sunC:[255,80,30],sunI:1.6,sx:20,sy:7,sz:8,fogC:[50,20,30],starOp:.1},{t:.83,sTop:[5,4,8],sUp:[14,6,22],sMid:[50,10,22],sBot:[80,14,28],ambC:[62,72,130],ambI:.58,sunC:[150,170,240],sunI:.82,sx:-6,sy:18,sz:-4,fogC:[12,16,36],starOp:.65},{t:1,sTop:[2,5,16],sUp:[4,9,21],sMid:[6,14,32],sBot:[8,16,36],ambC:[60,80,140],ambI:.62,sunC:[160,190,255],sunI:.9,sx:-10,sy:20,sz:-4,fogC:[14,22,44],starOp:1}];function iE(s){let e=Es[0],t=Es[Es.length-1];for(let c=0;c<Es.length-1;c++)if(s>=Es[c].t&&s<=Es[c+1].t){e=Es[c],t=Es[c+1];break}const r=t.t===e.t?0:Math.max(0,Math.min(1,(s-e.t)/(t.t-e.t))),a=(c,d)=>nE(c,d,r),l=(c,d)=>Ps(c,d,r);return{skyGrad:`linear-gradient(to bottom,${Hc(a(e.sTop,t.sTop))} 0%,${Hc(a(e.sUp,t.sUp))} 28%,${Hc(a(e.sMid,t.sMid))} 65%,${Hc(a(e.sBot,t.sBot))} 100%)`,starOp:l(e.starOp,t.starOp),ambCol:Cf(a(e.ambC,t.ambC)),ambInt:l(e.ambI,t.ambI),sunCol:Cf(a(e.sunC,t.sunC)),sunInt:l(e.sunI,t.sunI),sunX:l(e.sx,t.sx),sunY:l(e.sy,t.sy),sunZ:l(e.sz,t.sz),fogCol:Cf(a(e.fogC,t.fogC))}}const qi=new j(.6,3.5,-4.2),Ki=[[7,1.5],[7.5,-1],[6.5,-4],[5,-7.5],[2.5,-10.5],[0,-12.5],[-3,-13],[-6,-12],[-8,-9.5],[-9,-6],[-8.5,-2.5],[-7,0],[-4.5,2],[-1,3],[3,3],[6,2]],Ns={minX:-8.2,maxX:7.6,minZ:-10.8,maxZ:5.4},Gc={minX:-30,maxX:30,minZ:-36,maxZ:12},rE=28;function au(s,e,t=0){return s>=-1.45-t&&s<=1.45+t&&e>=-1.75-t&&e<=2.85+t}function qh(s,e,t){const r=s,a=-e;let l=!1;for(let c=0,d=t.length-1;c<t.length;d=c++){const[h,p]=t[c],[x,_]=t[d],m=-p,y=-_;m>a!=y>a&&r<(x-h)*(a-m)/(y-m)+h&&(l=!l)}return l}function Lx(s,e,t,r,a,l){const c=a-t,d=l-r,h=c*c+d*d;if(h===0)return{x:t,y:r};const p=Math.max(0,Math.min(1,((s-t)*c+(e-r)*d)/h));return{x:t+p*c,y:r+p*d}}function sE(s,e){const t=s,r=-e;let a=1/0;for(let l=0,c=Ki.length-1;l<Ki.length;c=l++){const[d,h]=Ki[l],[p,x]=Ki[c],_={x:d,y:-h},m={x:p,y:-x},y=Lx(t,r,_.x,_.y,m.x,m.y),S=t-y.x,R=r-y.y;a=Math.min(a,Math.hypot(S,R))}return a}function aE(s,e){if(qh(s,e,Ki))return{x:s,z:e};const t=s,r=-e;let a={x:0,y:0,dist:1/0};for(let l=0,c=Ki.length-1;l<Ki.length;c=l++){const[d,h]=Ki[l],[p,x]=Ki[c],_={x:d,y:-h},m={x:p,y:-x},y=Lx(t,r,_.x,_.y,m.x,m.y),S=t-y.x,R=r-y.y,v=S*S+R*R;v<a.dist&&(a={x:y.x,y:y.y,dist:v})}return{x:a.x,z:-a.y}}function Hg(s,e){const t=qh(s,e,Ki)?{x:s,z:e}:aE(s,e),r=.6,a=sE(t.x,t.z);if(a>=r)return t;const l=0,c=-5,d=t.x-l,h=t.z-c,p=Math.hypot(d,h);if(p<1e-4)return t;const x=r-a;return{x:t.x-d/p*x,z:t.z-h/p*x}}function Th(s,e){const c=(s-0)/9.2,d=(e- -6)/7.2,h=Math.sqrt(c*c+d*d),p=Math.sin(s*.21)*.9+Math.cos(e*.17)*.7+Math.sin(s*.48+e*.35)*.35;let x;if(h<1)x=-.08;else if(h<1.38){const _=Math.max(0,Math.min(1,(h-1)/.38)),m=_*_*(3-2*_);x=-.08*(1-m)+p*m}else x=p;return x}const ft=new j(-2.2,Th(-2.2,3)-.22,3);function ml(s,e,t=0){return t===0?qh(s,e,Ki):(s/(9+t))**2+((e+5)/(8+t))**2<1}function xn(s,e,t=2){return!ml(s,e,t)||au(s,e,t)}function oE(s,e,t=.35){return ml(s,e,t)&&!au(s,e,t)?!1:s>=Ns.minX&&s<=Ns.maxX&&e>=Ns.minZ&&e<=Ns.maxZ}function lE(s,e){return{x:Math.max(Ns.minX,Math.min(Ns.maxX,s)),z:Math.max(Ns.minZ,Math.min(Ns.maxZ,e))}}function Dx(s,e){return{x:Math.max(Gc.minX,Math.min(Gc.maxX,s)),z:Math.max(Gc.minZ,Math.min(Gc.maxZ,e))}}function cE(s){return Math.atan2(Math.sin(s),Math.cos(s))}function uE(s,e){for(let a=1;a<=10;a+=1)for(let l=0;l<16;l++){const c=Math.PI*2*l/16,d=s+Math.cos(c)*a,h=e+Math.sin(c)*a,p=Dx(d,h);if(xn(p.x,p.z,.35))return p}return{x:s,z:e}}function dE(s){const e=window.innerWidth,t=window.innerHeight,r=new Tb({antialias:!0,alpha:!0});r.setPixelRatio(Math.min(window.devicePixelRatio,2)),r.setSize(e,t),r.shadowMap.enabled=!0,r.shadowMap.type=Gg,r.toneMapping=Rh,r.toneMappingExposure=1,s.appendChild(r.domElement),Object.assign(r.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",pointerEvents:"none"});const a=new Ey;a.fog=new Vh(528414,.013);const l=new zi(52,e/t,.1,300);l.position.set(0,15,22),l.lookAt(0,0,-3),a.add(l);const c=new nn,d=[],h=[];for(let L=0;L<220;L++){const N=120+Math.random()*140,z=Math.random()*Math.PI*2,re=Math.acos(2*Math.random()-1),_e=N*Math.sin(re)*Math.cos(z),ue=N*Math.cos(re),Re=N*Math.sin(re)*Math.sin(z);d.push(_e,ue,Re);const be=.7+Math.random()*.3;h.push(be,be,be)}const p=new yn;p.setAttribute("position",new Qt(d,3)),p.setAttribute("color",new Qt(h,3));const x=new vh({size:.28,transparent:!0,opacity:.95,vertexColors:!0,depthWrite:!1,sizeAttenuation:!0}),_=new Y0(p,x);_.renderOrder=-1,_.frustumCulled=!1,c.add(_),a.add(c);const m=new Cb(l,s);m.mouseButtons={LEFT:null,MIDDLE:Ls.DOLLY,RIGHT:Ls.ROTATE},m.touches={ONE:null,TWO:da.DOLLY_ROTATE},m.enableDamping=!0,m.dampingFactor=.08,m.minDistance=6,m.maxDistance=50,m.minPolarAngle=.12,m.maxPolarAngle=Math.PI*.44,m.target.set(0,0,-3);const y=new T1(3952776,.62);a.add(y);const S=new E1(10533119,.9);S.position.set(-10,20,-4),S.castShadow=!0,S.shadow.mapSize.set(1024,1024),S.shadow.camera.near=.1,S.shadow.camera.far=100,S.shadow.camera.left=-28,S.shadow.camera.right=28,S.shadow.camera.top=28,S.shadow.camera.bottom=-28,a.add(S);const R=new S1(6324416,1714708,.4);a.add(R);const v=(L,N=!0)=>new rg({color:L,flatShading:N}),M=0,D=-6,U=9.2,A=7.2,O=new Cs(100,90,52,52);O.rotateX(-Math.PI/2);const F=O.attributes.position,V=new Float32Array(F.count*3);for(let L=0;L<F.count;L++){const N=F.getX(L),z=F.getZ(L),re=(N-M)/U,_e=(z-D)/A,ue=Math.sqrt(re*re+_e*_e),Re=Math.sin(N*.21)*.9+Math.cos(z*.17)*.7+Math.sin(N*.48+z*.35)*.35;let be;if(ue<1)be=-.08;else if(ue<1.38){const ke=Math.max(0,Math.min(1,(ue-1)/.38)),qt=ke*ke*(3-2*ke);be=-.08*(1-qt)+Re*qt}else be=Re;F.setY(L,be);const $e=Math.max(0,Math.min(1,1-Math.max(0,ue-1)/.75)),le=Math.max(0,Math.min(1,(be+.4)/1.8)),Ee=.5+.5*Math.sin(N*.11+z*.08+be*.6),Ne=new Tt(7294255),it=new Tt(5205039),_t=new Tt(7176512),gt=new Tt(4998464);let xt=new Tt;be>.9?xt.copy(gt):be>.25?xt.copy(it).lerp(gt,.16+le*.08):$e>.35?xt.copy(Ne).lerp(_t,.25+Ee*.15):xt.copy(it).lerp(_t,.2+Ee*.18),xt.offsetHSL(0,0,$e*.02-.015+(Ee-.5)*.01),V[L*3]=xt.r,V[L*3+1]=xt.g,V[L*3+2]=xt.b}O.setAttribute("color",new xi(V,3)),O.computeVertexNormals();const T=new Ze(O,new rg({vertexColors:!0,flatShading:!0}));T.receiveShadow=!0,a.add(T);const I=(L,N,z,re,_e,ue,Re)=>{const be=new nn,$e=new Ze(new Sr(re,z,ue,1),v(_e));$e.position.y=0,be.add($e);const le=new Ze(new Sr(re*.55,z*.7,ue-1,1),v(_e));if(le.position.set(re*.28,z*.08,re*.14),be.add(le),Re>0){const Ee=new Ze(new Sr(re*Re,z*Re*1.1,ue,1),v(14477550));Ee.position.y=z*(.5-Re*.4),be.add(Ee)}be.position.set(L,z/2-2,N),be.rotation.y=Math.random()*Math.PI,a.add(be)};I(-4,-34,32,16,2831682,5,.32),I(12,-38,28,14,3160136,5,.28),I(-18,-36,30,15,2633276,6,.3),I(26,-32,24,12,3029064,5,.25),I(-28,-30,26,13,2502720,5,.28),I(3,-44,38,19,2370104,5,.35),I(-10,-42,34,17,2107448,6,.32),I(32,-18,20,10,3160136,5,.22),I(-32,-20,22,11,2765892,5,.24),I(36,-8,18,9,3423308,5,.2),I(-36,-6,20,10,2897476,5,.22),I(30,4,16,8,3686478,5,.18),I(-30,6,17,9,3160136,5,.2),I(-20,-16,14,7,3818580,5,.16),I(20,-14,13,6,3950166,5,.14),I(-16,-10,11,5,4213338,5,.12),I(16,-8,10,5,4344924,5,.1);const Y=(L,N,z,re=0,_e=0)=>{const ue=new nn,Re=new Ze(new An(.07,.14,z*.3,5),v(3809296));Re.position.y=z*.15,ue.add(Re);let be=z*.3,$e=z*.44;for(let le=0;le<4;le++){const Ee=z*.4*(1-le*.2),Ne=$e*(1-le*.24),it=new Ze(new Sr(Ne,Ee,7,1),v(le<2?1187864:792080));it.position.y=be+Ee*.36,be+=Ee*.52,$e=Ne,ue.add(it)}return ue.position.set(L,0,N),ue.rotation.set(0,_e,re),ue};[[-10,3],[-12,6],[-11,10],[-13,3],[-14,7],[-10,11],[-8,12]].forEach(([L,N],z)=>{xn(L,N,1.5)&&a.add(Y(L,N,4+Math.random()*3,.03*(Math.random()-.5),Math.random()*Math.PI*2))}),[[8,4],[10,2],[12,5],[9,7],[11,9],[7,6],[14,4],[13,8]].forEach(([L,N])=>{xn(L,N,1.5)&&a.add(Y(L,N,3.5+Math.random()*2.5,.03*(Math.random()-.5),Math.random()*Math.PI*2))}),[[-6,14],[-2,15],[2,16],[6,15],[-10,13],[-4,17],[4,18],[8,16],[-8,16],[0,18],[-12,12],[10,14],[-14,14],[12,15]].forEach(([L,N])=>{xn(L,N,1.5)&&a.add(Y(L,N,3.5+Math.random()*2.8,.025*(Math.random()-.5),Math.random()*Math.PI*2))}),[[-5,-14],[-3,-15],[0,-16],[3,-15],[5,-14],[-7,-13],[6,-13],[-2,-17],[2,-17],[-4,-16],[4,-16]].forEach(([L,N])=>{xn(L,N,1)&&a.add(Y(L,N,5+Math.random()*3.5,.025*(Math.random()-.5),Math.random()*Math.PI*2))});for(let L=0;L<24;L++){const N=(Math.random()-.5)*36,z=12+Math.random()*14,re=2.8+Math.random()*3.2;xn(N,z,.8)&&a.add(Y(N,z,re,.02*(Math.random()-.5),Math.random()*Math.PI*2))}for(let L=0;L<14;L++){const N=(Math.random()-.5)*28,z=-12-Math.random()*8;xn(N,z,0)&&a.add(Y(N,z,3+Math.random()*3,.02*(Math.random()-.5),Math.random()*Math.PI*2))}for(let L=0;L<18;L++){const N=(Math.random()-.5)*34,z=-16-Math.random()*16;xn(N,z,0)&&a.add(Y(N,z,2.4+Math.random()*2.8,.015*(Math.random()-.5),Math.random()*Math.PI*2))}for(let L=0;L<12;L++){const N=(Math.random()-.5)*24,z=-22-Math.random()*10;xn(N,z,0)&&a.add(Y(N,z,1.8+Math.random()*1.8,.01*(Math.random()-.5),Math.random()*Math.PI*2))}const W=[16746666,16768324,16769184,16737928,16763989,11197951];for(let L=0;L<40;L++){const N=Math.random()*Math.PI*2,z=10+Math.random()*4.5,re=M+Math.cos(N)*z*U/9,_e=D+Math.sin(N)*z*A/9;if(!xn(re,_e,.4))continue;const ue=new nn,Re=new Ze(new An(.01,.013,.22+Math.random()*.18,4),v(3825704));Re.position.y=.11,ue.add(Re);const be=new Ze(new ca(.055+Math.random()*.045,6,4),v(W[L%6]));be.position.y=.26+Math.random()*.1,ue.add(be),ue.position.set(re,0,_e),ue.rotation.y=Math.random()*Math.PI*2,a.add(ue)}for(let L=0;L<28;L++){const N=L/28*Math.PI*2,z=9.4+Math.random()*2,re=M+Math.cos(N)*z,_e=D+Math.sin(N)*z*(A/U),ue=new Ze(new Ts(.1+Math.random()*.3,0),v(7366752));ue.position.set(re,-.05,_e),ue.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),ue.castShadow=!0,a.add(ue)}for(let L=0;L<40;L++){const N=(Math.random()-.5)*34,z=-14-Math.random()*18;if(!xn(N,z,.8))continue;const re=new Ze(new Ts(.16+Math.random()*.34,0),v(6445131));re.position.set(N,-.04+Math.random()*.06,z),re.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),re.castShadow=!0,a.add(re)}for(let L=0;L<60;L++){const N=(Math.random()-.5)*36,z=-12-Math.random()*20;if(!xn(N,z,.8))continue;const re=new nn,_e=new Ze(new An(.008,.012,.15+Math.random()*.08,4),v(3496478));_e.position.y=.08,re.add(_e);const ue=new Ze(new $n(.08+Math.random()*.04,.06,.08+Math.random()*.04),v(W[L%6]));ue.position.y=.18,re.add(ue),re.position.set(N,0,z),re.rotation.y=Math.random()*Math.PI*2,a.add(re)}for(let L=0;L<10;L++){const N=Math.random()*Math.PI*2,z=12+Math.random()*5,re=M+Math.cos(N)*z,_e=D+Math.sin(N)*z;if(!xn(re,_e,1))continue;const ue=new Ze(new Ts(.35+Math.random()*.6,0),v(6578264));ue.position.set(re,.18,_e),ue.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),ue.castShadow=!0,a.add(ue)}const K=Ki.map(([L,N])=>new Xe(L,-N)),ae=new mx;ae.splineThru(K);const ye=new ol(ae,40);ye.rotateX(-Math.PI/2);const ie=new Ze(ye,v(1319450));ie.position.y=-1.4,a.add(ie);for(let L=0;L<16;L++){const N=new Ze(new Ts(.08+Math.random()*.24,0),v(4735032));N.position.set((Math.random()-.5)*11,-1.3,-4+Math.random()*-8),N.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),a.add(N)}for(let L=0;L<12;L++){const N=.4+Math.random()*.9,z=new Ze(new An(.016,.022,N,4),v(2643480));z.position.set((Math.random()-.5)*10,-1.4+N/2,-1-Math.random()*9),a.add(z)}const fe=new ki({color:397336,transparent:!0,opacity:.16,depthWrite:!1}),te=[...Array(8)].map((L,N)=>{const z=fe.clone();z.opacity=.12+Math.random()*.1;const re=new Ze(new ro(.5,10),z);return re.rotation.x=-Math.PI/2,re.scale.set(1,1,.3+Math.random()*.3),re.position.y=-.6,a.add(re),{mesh:re,cx:(Math.random()-.5)*8,cz:-3-Math.random()*7,radius:1.6+Math.random()*3,speed:.14+Math.random()*.28,phase:N*.9+Math.random()}}),J=new ol(ae,20);J.rotateX(-Math.PI/2);const xe=new Float32Array(J.attributes.position.count).fill(0),he=new Ze(J,new Fc({color:1989300,shininess:60,specular:new Tt(8435944),transparent:!0,opacity:.9,flatShading:!1,side:Kr}));he.position.set(0,.05,0),he.receiveShadow=!1,a.add(he);const H=new ol(ae,36);H.rotateX(-Math.PI/2);const se=new Ze(H,new ki({color:8434920,transparent:!0,opacity:.15,depthWrite:!1}));se.scale.set(1.04,1,1.04),se.position.y=.06,a.add(se);const Ye=[];for(let L=0;L<6;L++){const N=new Ze(new Cs(10+L*2,2),new ki({color:2111576,transparent:!0,opacity:.018+L*.004,side:cr,depthWrite:!1})),z=L/6*Math.PI*2;N.position.set(Math.cos(z)*2.5,.18+L*.14,D+Math.sin(z)*2.5),N.rotation.y=z,a.add(N),Ye.push(N)}const nt=v(2513440),et=(L,N,z=.16)=>{const re=new Xe(L,-N);let _e=!1;for(let ue=0,Re=K.length-1;ue<K.length;Re=ue++){const be=K[ue].x,$e=K[ue].y,le=K[Re].x,Ee=K[Re].y;$e>re.y!=Ee>re.y&&re.x<(le-be)*(re.y-$e)/(Ee-$e)+be&&(_e=!_e)}return _e&&ml(L,N,z)};[[-2,-4],[3,-3.5],[-4,-6],[2,-7.5],[-1,-9.5],[4,-5],[5,-8],[-5,-5],[0,-11],[3,-10]].filter(([L,N])=>et(L,N,.2)).forEach(([L,N],z)=>{const re=new Ze(new An(.5,.5,.04,14),nt);if(re.position.set(L,.09,N),a.add(re),z%2===0){const _e=new Ze(new Sr(.1,.18,6),v([16751018,16768324,16773312][z%3]));_e.position.set(L,.22,N),a.add(_e)}});const pe=[0,1,2].map(()=>{const L=new Ze(new jh(.06,.2,32),new ki({color:8435936,transparent:!0,opacity:0,side:cr,depthWrite:!1}));return L.rotation.x=-Math.PI/2,L.visible=!1,a.add(L),L}),Ae=new yn().setFromPoints([new j,new j]),Se=new pf(Ae,new nu({color:14612735,transparent:!0,opacity:0,linewidth:3,depthWrite:!1}));Se.visible=!1,a.add(Se);const je=v(10121800),st=v(7031854),at=new nn;for(let L=0;L<10;L++){const N=new Ze(new $n(2.6,.1,.42),je);N.position.set(0,.32,-L*.47),N.castShadow=!0,at.add(N)}[[-1.3,-.6,0],[1.3,-.6,0],[-1.3,-.6,-2.2],[1.3,-.6,-2.2],[-1.3,-.6,-4.4],[1.3,-.6,-4.4]].forEach(([L,N,z])=>{const re=new Ze(new An(.07,.09,2.4,6),st);re.position.set(L,N,z),at.add(re)});const Jt=new Ze(new $n(1.2,.12,.7),je);Jt.position.set(0,.32,-3.55),Jt.rotation.z=0,at.add(Jt),at.position.set(0,-.08,2.6),a.add(at);const vt=new nn,St=new nn;St.name="bodyRoot",vt.add(St);const bt=(L,N,z,re,_e,ue,Re,be=0,$e=0,le=0,Ee=St)=>{const Ne=new Ze(new $n(L,N,z),v(re));return Ne.position.set(_e,ue,Re),Ne.rotation.set(be,$e,le),Ne.castShadow=!0,Ee.add(Ne),Ne};bt(.65,.75,.45,3823736,0,1.38,0),bt(.6,.58,.54,15779968,0,2.05,0),bt(.82,.07,.82,5517328,0,2.38,0),bt(.52,.38,.52,5517328,0,2.63,0),bt(.54,.08,.54,12087328,0,2.42,0);for(const L of[-.14,.14])bt(.08,.08,.06,1708048,L,2.04,.28);const Ct=new nn;Ct.position.set(-.2,.82,0),Ct.name="leftLegRoot",vt.add(Ct),bt(.21,.58,.21,2631738,0,.24,0,0,0,0,Ct),bt(.22,.18,.32,1708552,0,-.25,.12,0,0,0,Ct);const $t=new nn;$t.position.set(.2,.82,0),$t.name="rightLegRoot",vt.add($t),bt(.21,.58,.21,2631738,0,.24,0,0,0,0,$t),bt(.22,.18,.32,1708552,0,-.25,.12,0,0,0,$t);const Kt=new nn;Kt.position.set(.5,1.62,0),Kt.name="leftArmRoot",St.add(Kt),bt(.22,.6,.22,3823736,0,.24,0,.18,0,-.32,Kt);const Bt=new nn;Bt.position.set(-.5,1.42,0),Bt.name="rightArmRoot",St.add(Bt),bt(.22,.5,.22,3823736,0,.24,0,0,0,0,Bt);const Wt=new Ze(new An(.02,.038,2.8,5),v(9068584));Wt.position.set(.55,2.58,.4),Wt.rotation.set(.22,0,-.18),Wt.castShadow=!0,St.add(Wt),vt.position.copy(ft),vt.rotation.y=Math.PI,a.add(vt);const Ft=new Ze(new ro(.85,16),new ki({color:0,transparent:!0,opacity:.45,depthWrite:!1}));Ft.rotation.x=-Math.PI/2,Ft.position.set(ft.x,.18,ft.z+.1),Ft.scale.set(1,1,.55),a.add(Ft);const Ut=new nn;for(let L=0;L<8;L++){const N=L/8*Math.PI*2,z=new Ze(new Ts(.15,0),v(7367264));z.position.set(Math.cos(N)*.46,.04,Math.sin(N)*.46),Ut.add(z)}for(let L=0;L<3;L++){const N=new Ze(new An(.05,.075,.8,5),v(4861464));N.rotation.z=Math.PI/2,N.rotation.y=L/3*Math.PI,N.position.y=.05,Ut.add(N)}const Q=new ki({color:16738826}),ln=new ki({color:16769096}),Lt=new Ze(new An(.16,.24,.4,10),Q);Lt.position.y=.42,Ut.add(Lt);const k=new Ze(new An(.09,.16,.28,10),ln);k.position.y=.44,Ut.add(k);const b=new cg(16735252,6,13);b.position.y=.95,Ut.add(b),Ut.position.set(-4.8,.06,3.2),a.add(Ut),b.intensity=6,b.distance=16,Lt.scale.set(1.5,1.4,1.5),k.scale.set(1.2,1.3,1.2);const ne=new nn,ce=v(6965304),ge=new yn,Le=new Float32Array([0,1.7,0,-1.3,0,.8,1.3,0,.8,0,1.7,0,-1.3,0,-.8,1.3,0,-.8,0,1.7,0,-1.3,0,.8,-1.3,0,-.8,0,1.7,0,1.3,0,.8,1.3,0,-.8]);ge.setAttribute("position",new xi(Le,3)),ge.computeVertexNormals();const Ge=new Ze(ge,ce);Ge.castShadow=!0,ne.add(Ge);const Me=new Ze(new Cs(.6,.9),v(2758664));Me.position.set(0,.45,.81),ne.add(Me);const we=new Ze(new $n(2.6,.05,1.6),v(3811352));we.position.y=-.02,ne.add(we),ne.position.set(-7.2,.06,3),ne.rotation.y=.5,a.add(ne);const Ve=new nn,Ke=new Ze(new $n(.65,.28,.38),v(6850648));Ke.position.y=.14,Ve.add(Ke);const He=new Ze(new $n(.65,.06,.38),v(5797960));He.position.y=.31,Ve.add(He),Ve.position.set(-2.2,.06,3),a.add(Ve);const Oe=new nn,ot=new Ze(new An(.12,.16,.08,6),v(7292192));ot.position.set(0,.04,0),ot.castShadow=!0,Oe.add(ot);const lt=new Ze(new $n(.28,.34,.28),v(11758366));lt.position.set(0,.24,0),lt.castShadow=!0,Oe.add(lt);const pt=new Ze(new $n(.34,.08,.34),v(8014362));pt.position.set(0,.42,0),pt.castShadow=!0,Oe.add(pt);const $=new Ze(new $n(.21,.2,.06),new Fc({color:16773304,transparent:!0,opacity:.48,emissive:new Tt(5579264),emissiveIntensity:.35}));$.position.set(0,.24,.16),Oe.add($);const ze=new Ze(new An(.016,.018,.24,6),v(7292192));ze.rotation.z=Math.PI/2.2,ze.position.set(.2,.24,0),Oe.add(ze);const Z=new Ze(new An(.012,.014,.18,6),v(7292192));Z.position.set(0,.5,0),Z.rotation.z=Math.PI/2,Oe.add(Z);const Pe=new Ze(new Sr(.06,.12,6),new ki({color:16768624}));Pe.position.set(0,.23,.08),Pe.rotation.x=Math.PI/2,Oe.add(Pe);const Ce=new cg(16746528,3.5,7);Ce.position.set(0,.24,0),Oe.add(Ce),Oe.position.set(1.6,0,.7),a.add(Oe);const Te=new nn,tt=new Ze(new $n(.75,.5,.5),v(4881e3));tt.position.y=.25,Te.add(tt);const Qe=new Ze(new $n(.77,.09,.52),v(3827800));Qe.position.y=.54,Te.add(Qe),Te.position.set(-2.8,.06,3.8),a.add(Te);const Rt=new nn,kt=new Ze(new An(.045,.065,1.9,5),v(9068584));kt.position.y=.95,Rt.add(kt);const cn=new Ze(new $n(1,.42,.06),v(11567184));cn.position.set(.25,1.65,0),cn.rotation.y=.2,Rt.add(cn);const Cn=document.createElement("canvas");Cn.width=512,Cn.height=256;const Rn=Cn.getContext("2d");Rn&&(Rn.fillStyle="#1b1208",Rn.fillRect(0,0,512,256),Rn.strokeStyle="#a4783d",Rn.lineWidth=8,Rn.strokeRect(20,20,472,216),Rn.fillStyle="#f7e6b0",Rn.font="bold 44px 'Press Start 2P', monospace",Rn.textAlign="center",Rn.textBaseline="middle",Rn.fillText("FILM 'N FISH",256,128));const wn=new Uy(Cn);wn.needsUpdate=!0;const ui=new Ze(new Cs(.82,.24),new ki({map:wn,transparent:!0,depthWrite:!1}));ui.position.set(.22,1.66,.031),ui.rotation.y=.2,ui.renderOrder=10,Rt.add(ui),Rt.position.set(3.2,.06,3.4),a.add(Rt);const hn=(L,N,z,re)=>{if(!xn(L,N,1))return;const _e=new nn,ue=new Ze(new An(.14,.19,re,7),v(3940368));ue.rotation.z=Math.PI/2,_e.add(ue);const Re=new Ze(new An(.12,.17,re,7),v(2113552));Re.rotation.z=Math.PI/2,Re.position.y=.1,_e.add(Re),_e.position.set(L,.14,N),_e.rotation.y=z,a.add(_e)};hn(5.5,2.5,.6,2.4),hn(-2.5,5.8,2.1,3),hn(4,5.2,1.4,1.8),hn(-5.5,2.8,.3,2),hn(3.5,7.2,2.8,2.6);const qn=(L,N,z=1)=>{if(!xn(L,N,.8))return;const re=new nn;[[0,0],[.28,.2],[-.22,.18]].forEach(([_e,ue],Re)=>{const be=z*(.7+Re*.18),$e=new Ze(new An(.04*be,.06*be,.22*be,6),v(14207144));$e.position.set(_e,.11*be,ue),re.add($e);const le=new Ze(new ca(.15*be,8,5,0,Math.PI*2,0,Math.PI*.58),v([13119520,13654056,14704664][Re%3]));le.scale.y=.55,le.position.set(_e,.24*be,ue),re.add(le);const Ee=new Ze(new ro(.03*be,5),v(16314600));Ee.rotation.x=-Math.PI/2,Ee.position.set(_e+.04*be,.26*be,ue+.05*be),re.add(Ee)}),re.position.set(L,0,N),a.add(re)};qn(4.5,4),qn(-2,6.2),qn(2.5,3.2),qn(-4.2,4.5,.7),qn(6.2,3.8,1.3),qn(-1.5,8.5,.8),qn(5,6.5,.6),qn(-6,6,.9);const fr=(L,N,z=1)=>{if(!xn(L,N,.3))return;const re=new nn;for(let _e=0;_e<6;_e++){const ue=new Ze(new Sr(.3*z,.9*z,5,1),v(_e%2===0?2776088:1984530));ue.position.y=.28*z,ue.rotation.set(0,_e/6*Math.PI*2,0),re.add(ue)}re.position.set(L,0,N),a.add(re)};[[-1.5,1.5],[2.2,.8],[4.5,-.5],[-4,-.5],[5.5,2],[-3.5,2.5],[1,7.5],[-5,5],[6.5,5],[-2.5,3.5]].forEach(([L,N])=>fr(L,N)),[[-6.3,.8],[-5.4,-2.2],[6.1,-1.6],[3.8,1.2],[-2.7,2.1],[1.8,6.2],[-4.9,7.1],[5.6,4.9],[4.1,7.6],[-6.8,5.3]].forEach(([L,N])=>fr(L,N,.7));for(let L=0;L<18;L++){const N=(Math.random()-.5)*13,z=-1.5-Math.random()*10;if(!xn(N,z,.7))continue;const re=new nn;for(let _e=0;_e<5;_e++){const ue=new Ze(new ca(.12+Math.random()*.08,6,4),v(2972960));ue.position.set((Math.random()-.5)*.3,.08+Math.random()*.1,(Math.random()-.5)*.3),re.add(ue)}re.position.set(N,0,z),a.add(re)}for(let L=0;L<16;L++){const N=(Math.random()-.5)*12,z=-1-Math.random()*10;if(!xn(N,z,1.2))continue;const re=new Ze(new An(.016,.022,.45+Math.random()*.35,4),v(3234333));re.position.set(N,.22+Math.random()*.05,z),re.rotation.y=Math.random()*Math.PI,a.add(re)}[[5.8,3],[-3,6.5],[2.8,7.8],[-6.8,3.5],[4.8,6.8],[-5.5,1.2],[3.2,5.7],[-2.4,8],[6.2,2.3],[-4.1,6.4]].forEach(([L,N])=>{if(xn(L,N,1))for(let z=0;z<3;z++){const re=new Ze(new Ts(.12+Math.random()*.22,0),v(5919304));re.position.set(L+(Math.random()-.5)*.5,.1,N+(Math.random()-.5)*.5),re.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,0),a.add(re)}});const vi=new nn;vi.add(new Ze(new ca(.14,10,8,0,Math.PI*2,0,Math.PI/2),new Fc({color:14168112,shininess:80}))),vi.add(new Ze(new ca(.14,10,8,0,Math.PI*2,Math.PI/2,Math.PI/2),new Fc({color:15790320,shininess:80})));const bn=new Ze(new An(.012,.018,.3,4),v(12619840));bn.position.y=.3,vi.add(bn),vi.visible=!1,a.add(vi);const _i=new yn().setFromPoints(Array(22).fill(null).map(()=>new j)),Ji=new pf(_i,new nu({color:14534816,transparent:!0,opacity:.75}));Ji.visible=!1,a.add(Ji);const Lr=new yn().setFromPoints(Array(24).fill(null).map(()=>new j)),di=new pf(Lr,new M1({color:16771184,dashSize:.22,gapSize:.16,opacity:.65,transparent:!0}));di.visible=!1,a.add(di);const Vi=new Ze(new ro(.22,12),new ki({color:16769120,transparent:!0,opacity:.55,depthWrite:!1}));Vi.rotation.x=-Math.PI/2,Vi.visible=!1,a.add(Vi);const Pi=300,hr=new Float32Array(Pi*3).fill(9999),pr=new Float32Array(Pi*3),ts=new Float32Array(Pi).fill(.12),P=new yn;P.setAttribute("position",new xi(hr,3)),P.setAttribute("color",new xi(pr,3)),P.setAttribute("size",new xi(ts,1));const X=new Y0(P,new vh({size:.14,vertexColors:!0,transparent:!0,opacity:.9,blending:Pf,depthWrite:!1,sizeAttenuation:!0}));a.add(X);const de=new Yr(new j(0,1,0),0),w=new R1,B=new Ze(new Sr(5.6,8.8,8,1),new ki({transparent:!0,opacity:0,depthWrite:!1}));return B.position.set(-10,27.7,-42),B.userData.isEasterEgg=!0,B.name="coin-easter-egg",a.add(B),{renderer:r,scene:a,camera:l,controls:m,bobberGroup:vi,fishLine:Ji,lineGeo:_i,arcLine:di,arcGeo:Lr,aimDot:Vi,rippleRings:pe,pPos:hr,pCol:pr,pSz:ts,pGeo:P,pSys:X,mistMeshes:Ye,waterMesh:he,waterGeoPlane:J,waterBaseY:xe,ambientLight:y,sun:S,hemiLight:R,charGroup:vt,charShadow:Ft,tentG:ne,campfire:Ut,fireOuter:Lt,fireInner:k,campLight:b,lanternLight:Ce,fishShadows:te,castPlane:de,raycaster:w,easterEggTarget:B,splashSlash:Se}}function fE({creature:s,size:e=280}){const t=Ue.useRef(null);return Ue.useEffect(()=>{const r=t.current;if(!r)return;const a=r.getContext("2d");let l;const c=performance.now(),d=()=>{var x;const h=(performance.now()-c)/1e3;a.clearRect(0,0,e,e);const p=a.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);p.addColorStop(0,"#1e3040"),p.addColorStop(1,"#0a1820"),a.fillStyle=p,a.fillRect(0,0,e,e),a.strokeStyle="rgba(80,160,200,0.1)",a.lineWidth=1;for(let _=e*.1;_<e*.55;_+=e*.08)a.beginPath(),a.ellipse(e/2,e*.6,_,_*.38,0,0,Math.PI*2),a.stroke();if(s.rarity!=="common"){const _=a.createRadialGradient(e/2,e*.56,0,e/2,e*.56,e*.45),m=s.rarity==="legendary"?"rgba(200,100,255,":"rgba(80,180,255,";_.addColorStop(0,m+"0.2)"),_.addColorStop(1,m+"0)"),a.fillStyle=_,a.beginPath(),a.arc(e/2,e*.56,e*.45,0,Math.PI*2),a.fill()}(x=lo[s.id])==null||x.call(lo,a,e/2,e*.57,h),l=requestAnimationFrame(d)};return d(),()=>cancelAnimationFrame(l)},[s,e]),E.jsx("canvas",{ref:t,width:e,height:e,style:{display:"block"}})}function hE({photoUrl:s,creature:e,sizeCm:t,rotation:r,onDone:a}){const[l,c]=Ue.useState(0);Ue.useEffect(()=>{const x=setTimeout(()=>c(1),650),_=setTimeout(()=>c(2),2e3),m=setTimeout(()=>a(),4400);return()=>{clearTimeout(x),clearTimeout(_),clearTimeout(m)}},[a]);const d=["blur(16px) brightness(0.1) saturate(0)","blur(3px) grayscale(1) brightness(1.3)","blur(0) saturate(1.2) brightness(1.05)"],p=`${new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}`;return E.jsx("div",{style:{transform:`rotate(${r}deg)`,animation:"polDrop 0.55s cubic-bezier(0.34,1.56,0.64,1) both"},children:E.jsxs("div",{className:"sp-polaroid",children:[E.jsx("div",{className:"sp-tape"}),E.jsxs("div",{className:"sp-pol-photo",children:[E.jsx("img",{src:s,alt:e.name,style:{width:"100%",height:"100%",objectFit:"cover",display:"block",transition:"filter 1.4s ease",filter:d[l]}}),l<2&&E.jsx("div",{className:"sp-pol-dev",children:E.jsx("span",{children:l===0?"developing...":"almost ready..."})})]}),E.jsxs("div",{className:"sp-pol-label",style:{opacity:l===2?1:0,transition:"opacity 0.9s ease 0.4s"},children:[E.jsx("div",{className:"sp-pol-name",style:{color:oa[e.rarity]},children:e.name}),E.jsxs("div",{className:"sp-pol-meta",children:[t," cm  ·  Alpine Pond"]}),E.jsx("div",{className:"sp-pol-date",children:p}),E.jsx("div",{className:"sp-pol-flavor",children:e.flavor})]})]})})}function pE(){return{phase:"idle",time:0,chargeLevel:0,chargeStartTime:0,castAnimT:0,bobberLanded:!1,biteTimer:0,biteDelay:5,biteWindow:0,reelMeter:.5,reelTarget:.5,reelTargetSize:.22,reelHoldTime:0,reelStallTime:0,currentCreature:null,currentSizeCm:0,creatureT:0,flashAlpha:0,shakeAmt:0,snapTriggered:!1,particles:[],floatTexts:[],slash:null,mouseDown:!1}}const mE=["🌿","⭐","🍂","🌸","💫","🐚","🌊","✨","🍀","🎋"],Rf="shutter-pond-save-v1";function gE(){const s=Ue.useRef(null),e=Ue.useRef(null),t=Ue.useRef(null),r=Ue.useRef(pE()),a=Ue.useRef(null),l=Ue.useRef(0),c=Ue.useRef(0),d=Ue.useRef(!1),h=Ue.useRef(null),p=Ue.useRef(null),x=Ue.useRef(null),_=Ue.useRef([]);Ue.useEffect(()=>{typeof window>"u"||(window.__filmNFinDebug={get gs(){return r.current},get moveKeys(){return I.current},get moveVel(){return W.current},get phase(){return r.current.phase},get firstPerson(){return Ce},get pointerLock(){return V.current},charPos:()=>({x:ft.x,y:ft.y,z:ft.z}),charLerp:()=>({x:v.current.x,y:v.current.y,z:v.current.z}),charTarget:()=>({x:M.current.x,y:M.current.y,z:M.current.z})})},[]);const m=Ue.useRef(null),y=Ue.useRef(0),S=Ue.useRef(0),R=Ue.useRef(.88),v=Ue.useRef(new j(ft.x,ft.y,ft.z)),M=Ue.useRef(new j(ft.x,ft.y,ft.z)),D=Ue.useRef(0),U=Ue.useRef(0),A=Ue.useRef(0),O=Ue.useRef(!1),F=Ue.useRef(!1),V=Ue.useRef(!1),T=Ue.useRef(!1),I=Ue.useRef({forward:!1,back:!1,left:!1,right:!1}),Y=Ue.useRef(!1),W=Ue.useRef(new j(0,0,0)),K=Ue.useCallback(()=>{I.current={forward:!1,back:!1,left:!1,right:!1}},[]),ae=Ue.useRef(new j(0,0,-5)),ye=Ue.useRef(new j(0,0,-5)),ie=Ue.useRef(new j(0,0,-5)),[fe,te]=Ue.useState("idle"),[J,xe]=Ue.useState(!1),[he,H]=Ue.useState([]),[se,Ye]=Ue.useState(0),[nt,et]=Ue.useState(0),[pe,Ae]=Ue.useState({meter:.5,target:.5,targetSize:.22,holdPct:0,visMeter:.5,visTarget:.5}),Se=Ue.useRef(.5),je=Ue.useRef(.5),[st,at]=Ue.useState(null),[Jt,vt]=Ue.useState(0),[St,bt]=Ue.useState(null),[Ct,$t]=Ue.useState([]),[Kt,Bt]=Ue.useState(null),[Wt,Ft]=Ue.useState(0),[Ut,Q]=Ue.useState(null),[ln,Lt]=Ue.useState(null),[k,b]=Ue.useState(!1),[ne,ce]=Ue.useState(!1),[ge,Le]=Ue.useState(!1),[Ge,Me]=Ue.useState(!0),[we,Ve]=Ue.useState("audio"),[Ke,He]=Ue.useState(!0),[Oe,ot]=Ue.useState(!1),[lt,pt]=Ue.useState(0),[$,ze]=Ue.useState(new Set),[Z,Pe]=Ue.useState({master:.72,music:.6,sfx:.78,ambience:.34,waterSounds:!0,firstPerson:!1,invertLook:!1,resolution:"1920x1080",qualityPreset:"High",vSync:!0,shadows:!0,antiAliasing:!0,viewDistance:.7,fov:70,compassScale:.8,cameraSensitivity:.5,fishingAssist:!0,bobberIndicator:!0,defaultCastStrength:.65,autoSave:!0,tutorialHints:!0,vibration:!0,holdToReel:!0}),[Ce,Te]=Ue.useState(!1),[tt,Qe]=Ue.useState(!1),Rt=Ue.useCallback(()=>{d.current||(d.current=!0,a.current=qb(),a.current.startAmbient(),a.current.setVolumes({master:Z.master,sfx:Z.sfx,ambience:Z.ambience}))},[Z]),kt=Ue.useCallback(()=>{if(typeof window>"u")return;const P={photos:he,fishCoins:lt,ownedItems:Array.from($),settings:Z};window.localStorage.setItem(Rf,JSON.stringify(P))},[he,lt,$,Z]),cn=Ue.useCallback(P=>{if(!t.current)return{x:0,y:0};const{camera:X,renderer:de}=t.current,w=P.clone().project(X);return{x:(w.x+1)/2*de.domElement.clientWidth,y:(-w.y+1)/2*de.domElement.clientHeight}},[]),Cn=Ue.useCallback((P,X,de=14)=>{const w=r.current;for(let B=0;B<de;B++){const L=(Math.random()-.5)*Math.PI*2,N=1.5+Math.random()*4;w.particles.push({x:P,y:0,z:X,vx:Math.cos(L)*N,vy:2.5+Math.random()*4.5,vz:Math.sin(L)*N,life:.5+Math.random()*.65,maxLife:1.15,r:.35+Math.random()*.3,g:.78+Math.random()*.22,b:.9,sz:.08+Math.random()*.14,type:"splash"})}},[]),Rn=Ue.useCallback((P,X,de,w,B)=>{const L=r.current,N=de-P,z=w-X,re=Math.max(.001,Math.hypot(N,z)),_e=-z/re,ue=N/re,Re=P+N*.5+_e*(re*.18)*(Math.random()<.5?1:-1),be=X+z*.5+ue*(re*.18)*(Math.random()<.5?1:-1),$e=B?12:10;for(let le=0;le<$e;le++){const Ee=le/($e-1),Ne=Math.max(0,Math.min(1,Ee+(Math.random()-.5)*.08)),it=1-Ne,_t=it*it*P+2*it*Ne*Re+Ne*Ne*de,gt=it*it*X+2*it*Ne*be+Ne*Ne*w,xt=2*it*(Re-P)+2*Ne*(de-Re),ke=2*it*(be-X)+2*Ne*(w-be),qt=B?.18+Math.random()*.08:.08+Math.random()*.08,mt=Math.max(.001,Math.hypot(xt,ke)),pn=xt/mt*qt+(Math.random()-.5)*.02,Pn=ke/mt*qt+(Math.random()-.5)*.02,ut=B?1.4+Math.random()*.55:.9+Math.random()*.45;L.particles.push({x:_t,y:.02+Math.random()*.04,z:gt,vx:pn,vz:Pn,vy:Math.random()*.02,life:ut,maxLife:ut,r:B?.85:.65,g:B?.95:.75,b:1,sz:B?.06+Math.random()*.05:.045+Math.random()*.04,type:"fishTrail",trailPhase:Math.random()*Math.PI*2,trailCurv:(Math.random()<.5?1:-1)*(.1+Math.random()*.08),trailTargetX:de,trailTargetZ:w})}},[]),wn=Ue.useCallback((P,X,de,w,B)=>{const L=r.current,{x:N,y:z}=cn(new j(P,X,de));L.floatTexts.push({wx:P,wy:X,wz:de,vy:-1.3,text:w,color:B,life:2.8,maxLife:2.8,scale:0,sx:N,sy:z})},[cn]),ui=Ue.useCallback((P,X)=>{var N;const w=document.createElement("canvas");w.width=220,w.height=220;const B=w.getContext("2d"),L=B.createRadialGradient(220/2,220/2,0,220/2,220/2,220/2);if(L.addColorStop(0,"#1e3040"),L.addColorStop(1,"#0a1820"),B.fillStyle=L,B.fillRect(0,0,220,220),P.rarity!=="common"){const z=B.createRadialGradient(110,123.20000000000002,0,110,123.20000000000002,96.8),re=P.rarity==="legendary"?"rgba(200,100,255,":"rgba(80,180,255,";z.addColorStop(0,re+"0.2)"),z.addColorStop(1,re+"0)"),B.fillStyle=z,B.beginPath(),B.arc(220/2,220*.56,220*.44,0,Math.PI*2),B.fill()}return(N=lo[P.id])==null||N.call(lo,B,220/2,220*.56,.8+Math.random()*4),w.toDataURL()},[]),hn=Ue.useCallback(()=>{const P=r.current,X=new j(ft.x,0,ft.z),de=ye.current.clone().sub(X);de.y=0;const w=de.length();w<.1?de.set(0,0,-1):de.divideScalar(w);const L=1.5+(Math.max(1.5,w)-1.5)*Math.max(.08,P.chargeLevel),N=X.add(de.multiplyScalar(L)),z=Hg(N.x,N.z);return N.x=z.x,N.z=z.z,N.y=0,N},[]),qn=Ue.useCallback((P,X)=>{const de=P,w=Z.invertLook?-X:X;U.current+=de*.0035*Z.cameraSensitivity*2,A.current+=w*-.0028*Z.cameraSensitivity*2,A.current=Math.max(-.5,Math.min(.65,A.current))},[Z.invertLook,Z.cameraSensitivity]),fr=Ue.useCallback(P=>{var w,B,L,N,z,re,_e,ue,Re,be,$e;const X=r.current;X.time+=P,X.flashAlpha=Math.max(0,X.flashAlpha-P*2.5),X.shakeAmt*=.78;const de=X.phase==="idle"||X.phase==="charging"||X.phase==="casting"||X.phase==="fishing"||X.phase==="bite";if(de){const le=I.current,Ee=M.current,Ne=t.current,it=(le.forward?1:0)+(le.back?-1:0),_t=(le.right?1:0)+(le.left?-1:0),gt=Math.hypot(it,_t);let xt=new j(0,0,0);if(Ne)if(Ce)xt.set(0,0,-1).applyAxisAngle(new j(0,1,0),U.current);else{const ut=new j().subVectors(Ne.controls.target,Ne.camera.position).setY(0);if(ut.lengthSq()>1e-4)xt.copy(ut.normalize());else{const mn=new j;Ne.camera.getWorldDirection(mn),mn.y=0,mn.lengthSq()>1e-4?xt.copy(mn.normalize()):xt.set(0,0,-1)}}if(typeof window<"u"){const ut=window;ut.__filmNFinDebug=ut.__filmNFinDebug||{},ut.__filmNFinDebug.lastUpdate={canMove:de,keys:{...le},inputForward:it,inputSide:_t,inputLen:gt,moveDir:{x:xt.x,y:xt.y,z:xt.z},moveVel:{x:W.current.x,y:W.current.y,z:W.current.z},firstPersonMode:Ce,sceneReady:!!Ne}}if(gt>0){T.current=!1;const ut=new j().crossVectors(xt,new j(0,1,0)).normalize(),mn=ut.x*(_t/gt)+xt.x*(it/gt),Nt=ut.z*(_t/gt)+xt.z*(it/gt),zt=Y.current?6.6:4.4;if(W.current.x+=(mn*zt-W.current.x)*Math.min(1,P*13),W.current.z+=(Nt*zt-W.current.z)*Math.min(1,P*13),D.current=Math.atan2(mn,Nt),typeof window<"u"){const rn=window;rn.__filmNFinDebug=rn.__filmNFinDebug||{},rn.__filmNFinDebug.lastMoveCalc={desiredVx:mn,desiredVz:Nt,desiredSpeed:zt,moveVel:{x:W.current.x,y:W.current.y,z:W.current.z},charFacingYaw:D.current}}}else if(T.current){const ut=Ee.x-ft.x,mn=Ee.z-ft.z,Nt=Math.hypot(ut,mn);if(Nt>.06){const zt=Math.min(4.2,Nt/Math.max(P,.001)*.7),rn=ut/Nt*zt,Ht=mn/Nt*zt;W.current.x+=(rn-W.current.x)*Math.min(1,P*9),W.current.z+=(Ht-W.current.z)*Math.min(1,P*9)}else{T.current=!1;const zt=Math.exp(-P*11);W.current.x*=zt,W.current.z*=zt}}else{const ut=Math.exp(-P*11);W.current.x*=ut,W.current.z*=ut}const ke=ft.x+W.current.x*P,qt=ft.z+W.current.z*P,mt=Dx(ke,qt),pn=xn(ft.x,ft.z,0),Pn=xn(mt.x,mt.z,.45)||pn&&xn(mt.x,mt.z,0);if(typeof window<"u"){const ut=window;ut.__filmNFinDebug=ut.__filmNFinDebug||{},ut.__filmNFinDebug.movementTest={nextX:ke,nextZ:qt,clamped:mt,canEnterWater:Pn,currentOnLand:pn,inPondAtNext:!xn(ke,qt,0),onLandAtCurrent:xn(ft.x,ft.z,.45),onLandAtCurrentNoPad:pn,charPos:{x:ft.x,y:ft.y,z:ft.z}}}mt.x!==ke||mt.z!==qt||!Pn?(W.current.x=0,W.current.z=0):(ft.x=mt.x,ft.z=mt.z),ft.y=Th(ft.x,ft.z)-.22,qi.set(ft.x+.6,ft.y+3.18,ft.z-.5)}switch(["fishing","bite","reeling"].includes(X.phase)&&qi.distanceTo(ae.current)>rE&&(X.phase="idle",X.bobberLanded=!1,X.currentCreature=null,X.currentSizeCm=0,X.reelMeter=.5,X.reelTarget=.5,X.reelTargetSize=.22,X.reelHoldTime=0,at(null),vt(0),te("idle"),Bt(null),wn(ft.x,ft.y+3,ft.z,"Line snapped!","#ff7070"),(w=a.current)==null||w.playMiss()),Math.random()<P*2.5&&X.particles.filter(le=>le.type==="pollen").length<28&&X.particles.push({x:(Math.random()-.5)*24,y:.5+Math.random()*3.5,z:-1-Math.random()*14,vx:(Math.random()-.5)*.4,vy:.12+Math.random()*.22,vz:(Math.random()-.5)*.18,life:3+Math.random()*5,maxLife:8,r:1,g:.96,b:.6,sz:.07+Math.random()*.055,type:"pollen"}),Math.random()<P&&X.particles.filter(le=>le.type==="firefly").length<12&&X.particles.push({x:(Math.random()-.5)*22,y:.5+Math.random()*2.5,z:-.5-Math.random()*12,vx:(Math.random()-.5)*.55,vy:(Math.random()-.5)*.28,vz:(Math.random()-.5)*.38,life:2+Math.random()*4,maxLife:6,r:.55,g:1,b:.3,sz:.1+Math.random()*.09,type:"firefly"}),Math.random()<P*6&&X.particles.push({x:-3.8+(Math.random()-.5)*.4,y:.8+Math.random()*.3,z:4+(Math.random()-.5)*.4,vx:(Math.random()-.5)*.8,vy:1.5+Math.random()*2.5,vz:(Math.random()-.5)*.8,life:.4+Math.random()*.5,maxLife:.9,r:1,g:.45+Math.random()*.4,b:.05,sz:.05+Math.random()*.07,type:"spark"}),X.particles=X.particles.filter(le=>{if(le.x+=le.vx*P*60,le.y+=le.vy*P*60,le.z+=le.vz*P*60,(le.type==="splash"||le.type==="spark")&&(le.vy-=.07*P*60),le.type==="fishTrail"){if(le.vy*=.92,typeof le.trailPhase<"u"&&typeof le.trailCurv<"u"){le.trailPhase+=P*.75;const Ee=Math.sin(le.trailPhase)*le.trailCurv,Ne=le.trailTargetX??le.x,it=le.trailTargetZ??le.z,_t=Ne-le.x,gt=it-le.z,xt=Math.max(.001,Math.hypot(_t,gt));le.vx+=_t/xt*.003+-gt/xt*Ee*.08,le.vz+=gt/xt*.003+_t/xt*Ee*.08}else le.vx+=(Math.random()-.5)*.005,le.vz+=(Math.random()-.5)*.005;le.vx*=.92,le.vz*=.92,le.y=Math.max(.02,Math.min(.12,le.y+(Math.random()-.5)*.001))}return le.type==="pollen"&&(le.vx+=Math.sin(X.time*1.7+le.z*.1)*.012),le.type==="firefly"&&(le.vx+=Math.sin(X.time*1.3+le.z*.06)*.018,le.vy+=Math.cos(X.time+le.x*.05)*.012),le.life-=P,le.life>0&&le.y>-3}),X.floatTexts=X.floatTexts.filter(le=>(le.sy-=le.vy*P*55,le.life-=P,le.scale=Math.min(1,le.scale+P*8),le.life>0)),X.phase){case"charging":X.chargeLevel=Math.min(1,Z.defaultCastStrength+(X.time-X.chargeStartTime)/1.8*(1-Z.defaultCastStrength)),et(X.chargeLevel),ie.current.copy(hn());break;case"casting":{X.castAnimT+=P*2.4;const Ne=Math.min(1,X.castAnimT),it=1-(1-Ne)*(1-Ne);ae.current.lerpVectors(qi,ie.current,it),ae.current.y=qi.y*(1-it)+ie.current.y*it+Math.sin(Ne*Math.PI)*3.5*X.chargeLevel,Ne>=1&&(X.phase="fishing",X.bobberLanded=!0,X.biteDelay=5+Math.random()*25,X.biteTimer=0,ae.current.copy(ie.current),X.slash={x:ie.current.x,z:ie.current.z,dir:Math.random()*Math.PI*2,life:.22,maxLife:.22},Cn(ie.current.x,ie.current.z,16),(B=a.current)==null||B.playSplash(),te("fishing"));break}case"fishing":ae.current.y=Math.sin(X.time*2.1)*.065,Math.random()<P*1.8&&X.particles.push({x:ae.current.x+(Math.random()-.5)*.5,y:Math.random()*.08,z:ae.current.z+(Math.random()-.5)*.5,vx:(Math.random()-.5)*.18,vy:.35+Math.random()*.6,vz:(Math.random()-.5)*.18,life:.7+Math.random()*.7,maxLife:1.4,r:.35,g:.82,b:1,sz:.055+Math.random()*.08,type:"bubble"});const le=X.biteDelay-X.biteTimer;if(le<2.2&&Math.random()<P*1.6){const Ne=Math.random()*Math.PI*2,it=2.2+Math.random()*3.2,_t=ae.current.x+Math.cos(Ne)*it,gt=ae.current.z+Math.sin(Ne)*it;if(ml(_t,gt,.3)){const xt=Math.random()<.5||le<1;Rn(_t,gt,ae.current.x,ae.current.z,xt)}}X.biteTimer+=P,X.biteTimer>=X.biteDelay&&(X.phase="bite",X.biteWindow=0,(L=a.current)==null||L.playBite(),Z.vibration&&((N=navigator.vibrate)==null||N.call(navigator,90)),Cn(ae.current.x,ae.current.z,12),X.shakeAmt=9,te("bite"));break;case"bite":X.biteWindow+=P,ae.current.y=-(Math.sin(X.time*10)*.16+.13);const Ee=(Z.fishingAssist?2.5:1.6)*($.has("comfy_chair")?1.5:1);X.biteWindow>Ee&&(X.phase="fishing",X.biteTimer=0,X.biteDelay=5+Math.random()*25,wn(ft.x,ft.y+3,ft.z,"Too slow!","#ff7070"),(z=a.current)==null||z.playMiss(),te("fishing"),Bt(null));break;case"reeling":{const Ne=((re=X.currentCreature)==null?void 0:re.rarity)??"common",it=Ne==="legendary"?.44:Ne==="rare"?.36:.28,_t=Ne==="legendary"?.1:Ne==="rare"?.12:.14,gt=Ne==="legendary"?2.4:Ne==="rare"?1.9:1.5,xt=Ne==="legendary"?9:Ne==="rare"?7:5,ke=it*P;X.reelMeter=Math.max(0,Math.min(1,X.reelMeter-ke)),Se.current=Math.max(0,Math.min(1,Se.current-ke*.82)),X.reelTarget+=_t*P*Math.sin(X.time*1.7+1),X.reelTarget=Math.max(X.reelTargetSize*.5+.02,Math.min(1-X.reelTargetSize*.5-.02,X.reelTarget)),je.current+=(X.reelTarget-je.current)*Math.min(1,P*2.2),Math.abs(Se.current-je.current)<X.reelTargetSize*.5?(X.reelHoldTime+=P,X.reelStallTime=0):(X.reelHoldTime=Math.max(0,X.reelHoldTime-P*.5),X.reelStallTime+=P),Ae({meter:X.reelMeter,target:X.reelTarget,targetSize:X.reelTargetSize,holdPct:Math.min(1,X.reelHoldTime/gt),visMeter:Se.current,visTarget:je.current}),Z.holdToReel&&X.mouseDown&&(X.reelMeter=Math.min(1,X.reelMeter+.18*P)),X.reelHoldTime>=gt?(X.phase="caught",X.creatureT+=0,(_e=a.current)==null||_e.playSuccess(),Z.vibration&&((ue=navigator.vibrate)==null||ue.call(navigator,[50,40,80])),((Re=X.currentCreature)==null?void 0:Re.rarity)==="legendary"&&((be=a.current)==null||be.playLegendary()),at(X.currentCreature),vt(X.currentSizeCm),te("caught")):X.reelStallTime>=xt&&(X.phase="idle",X.bobberLanded=!1,X.currentCreature=null,X.currentSizeCm=0,X.reelMeter=.5,X.reelTarget=.5,X.reelTargetSize=.22,X.reelHoldTime=0,X.reelStallTime=0,wn(ft.x,ft.y+3,ft.z,"Too slow! Fish got away","#ff7070"),($e=a.current)==null||$e.playMiss(),te("idle"),Bt(null));break}case"caught":X.creatureT+=P;break;case"snapping":if(X.flashAlpha=Math.min(1,X.flashAlpha+P*8),X.flashAlpha>=.9&&!X.snapTriggered){X.snapTriggered=!0;const Ne=ui(X.currentCreature,X.currentSizeCm);bt({url:Ne,creature:X.currentCreature,sizeCm:X.currentSizeCm,rotation:(Math.random()-.5)*6}),X.phase="developing",X.bobberLanded=!1,te("developing")}break}Ye(X.flashAlpha),$t([...X.floatTexts]),!Ce&&X.phase==="bite"&&Z.bobberIndicator?Bt(cn(new j(ae.current.x,1.6,ae.current.z))):Bt(null)},[Cn,wn,ui,cn,hn,$,Z.fishingAssist,Z.bobberIndicator,Z.holdToReel,Z.vibration,Z.defaultCastStrength,Ce]),vi=Ue.useCallback(P=>{var _o;const X=t.current;if(!X)return;const de=r.current,w=de.time,{renderer:B,scene:L,camera:N,controls:z,bobberGroup:re,fishLine:_e,lineGeo:ue,arcLine:Re,arcGeo:be,aimDot:$e,rippleRings:le,pPos:Ee,pCol:Ne,pSz:it,pGeo:_t,pSys:gt,mistMeshes:xt,waterMesh:ke,ambientLight:qt,sun:mt,hemiLight:pn,fireOuter:Pn,fireInner:ut,campLight:mn,lanternLight:Nt,fishShadows:zt,charGroup:rn,charShadow:Ht}=X;v.current.lerp(ft,.08),rn.visible=!Ce,Ht.visible=!Ce;const fi=new j(W.current.x,0,W.current.z);if(fi.lengthSq()>1e-4){const We=Math.atan2(fi.x,fi.z);D.current=Ci.lerp(D.current,We,.18)}else if(T.current){const We=M.current.x-v.current.x,At=M.current.z-v.current.z;if(Math.hypot(We,At)>.04){const Xt=Math.atan2(We,At);D.current=Ci.lerp(D.current,Xt,.12)}}rn.rotation.y=D.current;const yi=Math.hypot(W.current.x,W.current.z),Dr=!!(I.current.forward||I.current.back||I.current.left||I.current.right),un=yi>.03||Dr||T.current,Qn=un?w*11.5+yi*.8:0,mr=un?Math.sin(Qn)*.04+yi*.008:0;rn.position.set(v.current.x,v.current.y+mr,v.current.z),Ht.position.set(v.current.x,.34,v.current.z+.1);const Ni=rn.getObjectByName("bodyRoot"),Li=rn.getObjectByName("leftLegRoot"),ei=rn.getObjectByName("rightLegRoot"),go=rn.getObjectByName("leftArmRoot"),va=rn.getObjectByName("rightArmRoot");if(Ni){const We=un?Math.sin(Qn)*.015:0,At=un?Math.sin(Qn+Math.PI/2)*.03:0;Ni.position.y=Ci.damp(Ni.position.y,We,.16,1/60),Ni.rotation.z=Ci.damp(Ni.rotation.z,un?At:0,.18,1/60),Ni.rotation.x=Ci.damp(Ni.rotation.x,un?Math.sin(Qn+.25)*.025:0,.18,1/60)}if(Li&&ei){const We=un?Math.sin(Qn)*1.3:0,At=un?.55:0;Li.rotation.x=Ci.damp(Li.rotation.x,un?-We-At:0,.18,1/60),ei.rotation.x=Ci.damp(ei.rotation.x,un?We-At:0,.18,1/60),Li.position.z=Ci.damp(Li.position.z,un?.09:0,.18,1/60),ei.position.z=Ci.damp(ei.position.z,un?-.09:0,.18,1/60),Li.position.y=Ci.damp(Li.position.y,un?.02:0,.2,1/60),ei.position.y=Ci.damp(ei.position.y,un?.02:0,.2,1/60)}if(go&&va){const We=Math.sin(Qn+Math.PI/2)*.18,At=Math.sin(Qn+Math.PI*1.5)*.18;go.rotation.x=Ci.damp(go.rotation.x,un?We:0,.2,1/60),va.rotation.x=Ci.damp(va.rotation.x,un?At:0,.2,1/60)}const Fs=(R.current+de.time/1200)%1,Hn=iE(Fs);qt.color.setHex(Hn.ambCol),qt.intensity=Hn.ambInt,mt.color.setHex(Hn.sunCol),mt.intensity=Hn.sunInt,mt.position.set(Hn.sunX,Hn.sunY,Hn.sunZ),pn.color.setHex(Hn.ambCol),pn.groundColor.setHex(Hn.fogCol),pn.intensity=Hn.ambInt*.55,L.fog.color.setHex(Hn.fogCol),h.current&&(h.current.style.background=Hn.skyGrad);const Os=.04+Math.sin(w*1.1)*.02+Math.sin(w*1.7)*.015,ks=ke.material,_a=Math.max(0,Hn.starOp*.4),hu=Math.round(Ps(30,18,_a)),zs=Math.round(Ps(90,60,_a)),Bs=Math.round(Ps(180,120,_a));ks.color.setRGB((hu+Os*30)/255,(zs+Os*20)/255,(Bs+Os*10)/255),ks.opacity=.88+Os*.06,N.fov=Z.fov,N.updateProjectionMatrix(),B.shadowMap.enabled=Z.shadows,L.fog.density=.013*(1.25-Z.viewDistance*.5);const ns={Low:.65,Medium:.82,High:1,Ultra:1.25}[Z.qualityPreset];B.setPixelRatio(Math.min(window.devicePixelRatio,2)*ns*(Z.antiAliasing?1:.75));const Vs=/^(\d+)x(\d+)$/.exec(Z.resolution);if(Vs){const We=Math.min(1,parseInt(Vs[1],10)/window.innerWidth);B.setSize(window.innerWidth*We,window.innerHeight*We,!1)}const ya=.88+Math.sin(w*8.2)*.12+Math.sin(w*13.5)*.06;Pn.scale.set(ya,.82+Math.sin(w*7.8)*.18,ya),ut.scale.set(ya*.9,.78+Math.sin(w*11)*.22,ya*.9);const xo=Ps(7,2,Math.max(0,Math.min(1,(Hn.ambInt-.3)/.65))),Ma=$.has("night_lamp")?1.25:1;mn.intensity=(xo+Math.sin(w*8.3)*xo*.14+Math.sin(w*11.7)*xo*.08)*Ma,mn.color.setHSL(.07+Math.sin(w*3)*.02,1,.55+Math.sin(w*7)*.05),Nt.intensity=(2.2+Math.sin(w*3.2)*.25)*Ma,zt.forEach(We=>{const At=w*We.speed+We.phase;We.mesh.position.x=We.cx+Math.cos(At)*We.radius,We.mesh.position.z=We.cz+Math.sin(At)*We.radius*.6,We.mesh.rotation.y=-At+Math.PI/2});const is=["casting","fishing","bite","reeling"].includes(de.phase);if(re.visible=is,is&&(re.position.copy(ae.current),re.rotation.y=w*1.2),_e.visible=is,_e.visible){const We=ae.current,At=new j((qi.x+We.x)*.5,Math.max(qi.y,We.y+1.5)+1.4,(qi.z+We.z)*.5),En=new yh(qi,At,We);ue.setFromPoints(En.getPoints(21)),ue.attributes.position.needsUpdate=!0}const Hs=de.phase==="charging";if(Re.visible=Hs,$e.visible=Hs,Hs){const We=ie.current,At=3.2*de.chargeLevel,En=new j((qi.x+We.x)*.5,Math.max(qi.y,0)+At+.5,(qi.z+We.z)*.5),Xt=new yh(qi,En,We);be.setFromPoints(Xt.getPoints(23)),Re.computeLineDistances(),be.attributes.position.needsUpdate=!0,$e.position.set(We.x,.05,We.z),$e.material.opacity=.35+de.chargeLevel*.5}const vo=de.bobberLanded&&["fishing","bite"].includes(de.phase);le.forEach((We,At)=>{if(We.visible=vo,vo){const En=(w*.48+At/3)%1,Xt=.4+En*5;We.scale.set(Xt,Xt,Xt),We.material.opacity=(1-En)*.3,We.position.set(ae.current.x,.01,ae.current.z)}});const ti=(_o=t.current)==null?void 0:_o.splashSlash;if(de.slash&&ti){const We=de.slash,At=1-We.life/We.maxLife,En=.9+At*.3,Xt=new j(We.x,.05,We.z),Qi=new j(We.x+Math.cos(We.dir)*En,.05,We.z+Math.sin(We.dir)*En);ti.geometry.setFromPoints([Xt,Qi]),ti.material.opacity=Math.max(0,1-At*1.4),ti.visible=!0,de.slash.life-=P,de.slash.life<=0&&(de.slash=null,ti.visible=!1)}else ti&&(ti.visible=!1);const Sa=de.particles,Gs=Math.min(Sa.length,300);for(let We=0;We<300;We++)if(We<Gs){const At=Sa[We],En=At.life/At.maxLife;Ee[We*3]=At.x,Ee[We*3+1]=At.y,Ee[We*3+2]=At.z,Ne[We*3]=At.r*En,Ne[We*3+1]=At.g*En,Ne[We*3+2]=At.b*En,it[We]=At.sz*(At.type==="firefly"?2.5:1)}else Ee[We*3]=9999,Ee[We*3+1]=9999,Ee[We*3+2]=9999;if(_t.attributes.position.needsUpdate=!0,_t.attributes.color.needsUpdate=!0,_t.attributes.size.needsUpdate=!0,gt.visible=Gs>0,xt.forEach((We,At)=>{We.position.x+=Math.sin(w*.08+At*1.1)*.003,We.material.opacity=.03+Math.sin(w*.12+At)*.012}),z.enabled=!Ce,Ce){const We=v.current.clone().add(new j(0,1.72,0));N.position.copy(We),N.rotation.order="YXZ",N.rotation.set(A.current,U.current,0),N.position.add(new j(0,0,-.08).applyEuler(N.rotation))}else de.shakeAmt>.5&&(N.position.x+=(Math.random()-.5)*de.shakeAmt*.018,N.position.z+=(Math.random()-.5)*de.shakeAmt*.018),z.update();if(h.current||p.current){const We=new j;N.getWorldDirection(We);const At=Math.atan2(We.x,-We.z),En=cE(At-S.current);S.current+=En;const Xt=Math.atan2(We.y,Math.hypot(We.x,We.z));if(h.current){const Ln=S.current*28,Un=Xt*16;h.current.style.transform=`translate3d(${Ln}px,${Un}px,0)`,h.current.style.backgroundPosition=`${50+Ln*.08}% ${50+Un*.06}%`}if(p.current){const Ln=S.current*42,Un=Xt*24;p.current.style.opacity=`${Math.max(0,Math.min(1,Hn.starOp))}`,p.current.style.transform=`translate3d(${Ln}px,${Un}px,0)`,p.current.style.backgroundPosition=`${50+Ln*.12}% ${50+Un*.1}%`}if(x.current){const Ln=S.current*42,Un=Xt*24;x.current.style.transform=`translate3d(${Ln}px,${Un}px,0)`}const Qi=Math.max(0,Math.min(1,Hn.starOp)),yo=Qi>.2,Ws=P*.08*Qi;if(yo&&Math.random()<Ws&&_.current.length<6){const Ln=Math.random()<.5,Un=Ln?-.12:1.12,Gn=.05+Math.random()*.25,sn=Ln?.22+Math.random()*.18:Math.PI-(.22+Math.random()*.18);_.current.push({x:Un,y:Gn,angle:sn,length:120+Math.random()*90,speed:.55+Math.random()*.45,life:.85+Math.random()*.6,maxLife:.85+Math.random()*.6})}if(x.current){const Ln=_.current,Un=x.current.children;for(let Gn=Ln.length-1;Gn>=0;Gn--){const sn=Ln[Gn];sn.x+=Math.cos(sn.angle)*sn.speed*P,sn.y+=Math.sin(sn.angle)*sn.speed*P,sn.life-=P,(sn.life<=0||sn.x<-.2||sn.x>1.2||sn.y>1.2)&&Ln.splice(Gn,1)}for(;Un.length>Ln.length;)x.current.removeChild(Un[Un.length-1]);for(;Un.length<Ln.length;){const Gn=document.createElement("div");Gn.className="sp-shooting-star",x.current.appendChild(Gn)}for(let Gn=0;Gn<Ln.length;Gn++){const sn=Ln[Gn],rs=Un[Gn];rs.style.opacity=`${Math.max(0,Math.min(1,sn.life/sn.maxLife))}`,rs.style.width=`${sn.length}px`,rs.style.transform=`translate(${sn.x*100}%,${sn.y*100}%) rotate(${sn.angle}rad)`}}}if(m.current){const We=new j;N.getWorldDirection(We);const At=Math.atan2(We.x,-We.z),En=y.current;let Xt=At-En;Xt>Math.PI&&(Xt-=Math.PI*2),Xt<-Math.PI&&(Xt+=Math.PI*2),y.current=En+Xt,m.current.style.transform=`rotate(${-y.current}rad)`}B.render(L,N)},[Ce,Z.fov,Z.shadows,Z.viewDistance,Z.qualityPreset,Z.resolution,Z.antiAliasing]),bn=Ue.useCallback(P=>{const X=t.current;if(!X)return null;const{renderer:de,camera:w,raycaster:B,castPlane:L,waterMesh:N}=X,z=de.domElement.getBoundingClientRect(),re=Ce?0:(P.clientX-z.left)/z.width*2-1,_e=Ce?0:-((P.clientY-z.top)/z.height)*2+1;B.setFromCamera(new Xe(re,_e),w);const ue=new j;if(B.ray.intersectPlane(L,ue))return ue.y=0,ue;if(N){const Re=B.intersectObject(N,!0);if(Re.length>0){const be=Re[0].point;return new j(be.x,0,be.z)}}return null},[Ce]),_i=Ue.useCallback(P=>{const X=bn(P);if(!X)return null;const de=Hg(X.x,X.z);return X.x=de.x,X.z=de.z,X},[bn]),Ji=Ue.useCallback(P=>{var B,L,N,z,re,_e,ue,Re,be,$e;if((B=e.current)==null||B.focus(),(L=s.current)==null?void 0:L.contains(P.target)){const le=P.currentTarget;le.setPointerCapture&&le.setPointerCapture(P.pointerId)}if(Ce&&P.button===2){P.preventDefault(),F.current=!0,O.current=!0;return}if(Ce&&P.button===0){const le=(N=t.current)==null?void 0:N.renderer.domElement;if(Ke||J||ne||ge||fe==="caught"||fe==="snapping"||fe==="developing"){O.current=!1,F.current=!1,le&&(le.style.cursor=""),document.body.style.cursor="";return}le&&document.pointerLockElement!==le&&((z=le.requestPointerLock)==null||z.call(le)),O.current=!0;const Ne=Ce&&O.current;le&&(le.style.cursor=Ne?"none":""),document.body.style.cursor=Ne?"none":""}if(P.button!==0)return;Rt();const de=r.current;de.mouseDown=!0;const w=P.target instanceof HTMLElement&&!!P.target.closest(".sp-reel-wrap");if(de.phase==="reeling"&&((re=s.current)!=null&&re.contains(P.target)||w)){const le=((_e=de.currentCreature)==null?void 0:_e.rarity)==="legendary"?.14:((ue=de.currentCreature)==null?void 0:ue.rarity)==="rare"?.12:.1;de.reelMeter=Math.min(1,de.reelMeter+le),Se.current=Math.min(1,Se.current+le*.95)}if(de.phase==="fishing"){de.phase="idle",de.bobberLanded=!1,de.biteTimer=0,de.reelMeter=.5,de.reelTarget=.5,de.reelTargetSize=.22,te("idle"),Bt(null),wn(ft.x,ft.y+3,ft.z,"Cast canceled","#ff7070"),(Re=a.current)==null||Re.playMiss();return}if(de.phase==="idle"){const le=t.current;if(le){const Ne=le.renderer.domElement.getBoundingClientRect(),it=Ce?0:(P.clientX-Ne.left)/Ne.width*2-1,_t=Ce?0:-((P.clientY-Ne.top)/Ne.height)*2+1,gt=new Xe(it,_t);if(le.raycaster.setFromCamera(gt,le.camera),le.tentG&&le.raycaster.intersectObjects(le.tentG.children,!0).length>0){b(!0);return}if(le.raycaster.intersectObjects([le.easterEggTarget],!0).length>0){pt(ke=>ke+1e3),wn(le.easterEggTarget.position.x,le.easterEggTarget.position.y+2.2,le.easterEggTarget.position.z,"+1000 coins","#f4d05c"),(be=a.current)==null||be.playSuccess();return}}const Ee=bn(P);if(!Ee)return;if(ml(Ee.x,Ee.z)&&!au(Ee.x,Ee.z)){const Ne=_i(P);if(!Ne)return;ye.current.copy(Ne),ie.current.copy(Ne),de.phase="charging",de.chargeLevel=0,de.chargeStartTime=de.time,te("charging")}else{const Ne=Ee.x- -7.2,it=Ee.z-3;if(Math.sqrt(Ne*Ne+it*it)<2.5)b(!0);else if(oE(Ee.x,Ee.z,.35)||au(Ee.x,Ee.z,.35)){const _t=lE(Ee.x,Ee.z);M.current.set(_t.x,.32,_t.z),T.current=!0}}}if(de.phase==="bite"){const le=$.has("lucky_lure")||$.has("ancient_rod"),Ee=Yb(le,$.has("ancient_rod"));de.phase="reeling",de.currentCreature=Ee,de.currentSizeCm=parseFloat((Math.random()*44+5).toFixed(1));const Ne=$.has("bigger_net")?.05:0,it=(Ee.rarity==="legendary"?.1:Ee.rarity==="rare"?.15:.24)+Ne+(Z.fishingAssist?.08:0);de.reelMeter=.5,de.reelTarget=.22+Math.random()*.56,de.reelTargetSize=it,de.reelHoldTime=0,de.reelStallTime=0,Se.current=.5,je.current=de.reelTarget,($e=a.current)==null||$e.playReel(),te("reeling"),Bt(null)}},[Rt,_i,$,Ce,Ke,J,ne,ge,fe]),Lr=Ue.useCallback(P=>{const X=r.current;if(Ce&&O.current&&!V.current&&qn(P.movementX,P.movementY),X.phase==="charging"){const de=_i(P);de&&(ye.current.copy(de),ie.current.copy(hn()))}},[Ce,qn,_i,hn]),di=Ue.useCallback(P=>{var de;if(P.button===2&&Ce){F.current=!1,O.current=V.current;return}if(P.button!==0&&P.button!==void 0)return;V.current||(O.current=!1);const X=r.current;if(X.mouseDown=!1,X.phase==="charging"){if(X.chargeLevel<.05){X.phase="idle",X.chargeLevel=0,te("idle");return}ie.current.copy(hn()),X.phase="casting",X.castAnimT=0,(de=a.current)==null||de.playCast(),te("casting")}},[Ce,hn]);Ue.useEffect(()=>{const P=()=>{var N;const B=(N=t.current)==null?void 0:N.renderer.domElement,L=Ce&&(V.current||O.current||F.current);B&&(B.style.cursor=L?"none":""),document.body.style.cursor=L?"none":""},X=()=>{var L;const B=(L=t.current)==null?void 0:L.renderer.domElement;V.current=document.pointerLockElement===B,O.current=V.current||F.current,P()},de=B=>{!Ce||!V.current||!O.current||qn(B.movementX,B.movementY)},w=B=>{var N;if(B.button!==0)return;const L=r.current;if(L.mouseDown&&(L.mouseDown=!1,L.phase==="charging")){if(L.chargeLevel<.05){L.phase="idle",L.chargeLevel=0,te("idle");return}ie.current.copy(hn()),L.phase="casting",L.castAnimT=0,(N=a.current)==null||N.playCast(),te("casting")}};return document.addEventListener("mousemove",de),document.addEventListener("pointerlockchange",X),document.addEventListener("pointerlockerror",X),window.addEventListener("pointerup",w),()=>{var L,N;document.removeEventListener("mousemove",de),document.removeEventListener("pointerlockchange",X),document.removeEventListener("pointerlockerror",X),window.removeEventListener("pointerup",w);const B=(L=t.current)==null?void 0:L.renderer.domElement;B&&(B.style.cursor=""),document.body.style.cursor="",document.pointerLockElement===B&&((N=document.exitPointerLock)==null||N.call(document))}},[qn,Ce,hn]),Ue.useEffect(()=>{const P=de=>{var re;const w=r.current;if(de.target instanceof HTMLInputElement||de.target instanceof HTMLTextAreaElement)return;const B=de.key.toLowerCase(),L=de.code;if((B==="w"||B==="a"||B==="s"||B==="d"||L==="KeyW"||L==="KeyA"||L==="KeyS"||L==="KeyD")&&(de.preventDefault(),de.stopPropagation()),de.key==="j"||de.key==="J"){xe(_e=>!_e);return}if(de.key==="b"||de.key==="B"){ce(_e=>!_e);return}if(de.key==="Escape"){ge||ne||k||J?(Le(!1),ce(!1),b(!1),xe(!1),K()):(Rt(),Le(!0));return}if(de.key==="h"||de.key==="H"){Me(_e=>!_e);return}if(de.key==="F2"){de.preventDefault();const _e=(re=t.current)==null?void 0:re.renderer.domElement;if(_e){const ue=document.createElement("a");ue.download=`film-n-fin-${Date.now()}.png`,ue.href=_e.toDataURL("image/png"),ue.click()}return}if(de.key==="Shift"){Y.current=!0;return}if(de.key===" "&&w.phase==="idle"){de.preventDefault(),Rt(),w.mouseDown=!0;const _e=new j(0,0,-5);ye.current.copy(_e),ie.current.copy(_e),w.phase="charging",w.chargeLevel=0,w.chargeStartTime=w.time,te("charging");return}(w.phase==="idle"||w.phase==="charging"||w.phase==="casting"||w.phase==="fishing"||w.phase==="bite")&&((B==="w"||L==="KeyW")&&(I.current.forward=!0),(B==="s"||L==="KeyS")&&(I.current.back=!0),(B==="a"||L==="KeyA")&&(I.current.left=!0),(B==="d"||L==="KeyD")&&(I.current.right=!0))},X=de=>{var L;const w=de.key.toLowerCase(),B=de.code;if(de.key==="Shift"){Y.current=!1;return}if(de.key===" "&&r.current.phase==="charging"){de.preventDefault();const N=r.current;N.mouseDown=!1,N.chargeLevel>=.05&&(ie.current.copy(hn()),N.phase="casting",N.castAnimT=0,(L=a.current)==null||L.playCast(),te("casting"));return}(w==="w"||B==="KeyW")&&(I.current.forward=!1),(w==="s"||B==="KeyS")&&(I.current.back=!1),(w==="a"||B==="KeyA")&&(I.current.left=!1),(w==="d"||B==="KeyD")&&(I.current.right=!1)};return document.addEventListener("keydown",P),document.addEventListener("keyup",X),()=>{K(),document.removeEventListener("keydown",P),document.removeEventListener("keyup",X)}},[K,Rt,hn,ge,ne,k,J]),Ue.useEffect(()=>{var de,w;const P=(de=t.current)==null?void 0:de.renderer.domElement;(Ke||J||ne||ge||fe==="reeling"||fe==="caught"||fe==="snapping"||fe==="developing")&&(V.current=!1,O.current=!1,F.current=!1,P&&(P.style.cursor=""),document.body.style.cursor="",document.pointerLockElement===P&&((w=document.exitPointerLock)==null||w.call(document)))},[Ke,J,ne,ge,fe]);const Vi=Ue.useCallback(()=>{var X;const P=r.current;P.phase==="caught"&&(P.phase="snapping",P.snapTriggered=!1,P.flashAlpha=0,P.shakeAmt=20,(X=a.current)==null||X.playShutter(),te("snapping"))},[]),Pi=Ue.useCallback(()=>{var de;const P=r.current;if(P.phase!=="caught")return;const X=P.currentCreature?Vg[P.currentCreature.rarity]:0;X&&(pt(w=>w+X),wn(ft.x,ft.y+3.5,ft.z,`+${X}🪙`,oa[P.currentCreature.rarity])),P.phase="idle",P.currentCreature=null,P.currentSizeCm=0,P.bobberLanded=!1,P.reelMeter=.5,P.reelTarget=.5,P.reelTargetSize=.22,P.reelHoldTime=0,at(null),vt(0),te("idle"),wn(ft.x,ft.y+3,ft.z,"Released","#8fd2ff"),(de=a.current)==null||de.playMiss()},[wn]),hr=Ue.useCallback(()=>{if(!St)return;const P=r.current;H(de=>[{creature:St.creature,sizeCm:St.sizeCm,photoUrl:St.url,id:Date.now(),slot:null,stickers:[]},...de]);const X=Vg[St.creature.rarity];pt(de=>de+X),wn(ft.x,ft.y+3.5,ft.z,`+${X}🪙`,oa[St.creature.rarity]),P.phase="idle",P.currentCreature=null,P.bobberLanded=!1,te("idle"),bt(null)},[St,wn]);Ue.useEffect(()=>{if(!(typeof window>"u")){try{const P=window.localStorage.getItem(Rf);if(P){const X=JSON.parse(P);H(X.photos||[]),pt(X.fishCoins||0),ze(new Set(X.ownedItems||[])),X.settings&&(Pe(de=>({...de,...X.settings})),Te(!!X.settings.firstPerson))}}catch{}Qe(!0)}},[]),Ue.useEffect(()=>{!tt||!Z.autoSave||kt()},[tt,Z.autoSave,kt]),Ue.useEffect(()=>{var P;a.current&&a.current.setVolumes({master:Z.master,music:Z.music,sfx:Z.sfx,ambience:Z.ambience}),(P=a.current)==null||P.setWaterSounds(Z.waterSounds)},[Z]),Ue.useEffect(()=>{const P=s.current;if(!P)return;const X=dE(P);t.current=X;const de=()=>{X.renderer.setSize(window.innerWidth,window.innerHeight),X.camera.aspect=window.innerWidth/window.innerHeight,X.camera.updateProjectionMatrix()};window.addEventListener("resize",de);const w=B=>{if(typeof window<"u"){const N=window;N.__filmNFinDebug=N.__filmNFinDebug||{},N.__filmNFinDebug.loopCount=(N.__filmNFinDebug.loopCount||0)+1}const L=Math.min((B-c.current)/1e3,.05);c.current=B,fr(L),vi(L),l.current=requestAnimationFrame(w)};return l.current=requestAnimationFrame(w),()=>{cancelAnimationFrame(l.current),window.removeEventListener("resize",de),X.controls.dispose(),X.renderer.dispose(),P.removeChild(X.renderer.domElement)}},[fr,vi]);const pr=(P,X)=>{var de;if(Ut&&X){const w=X.currentTarget.getBoundingClientRect(),B=Math.max(0,Math.min(100,(X.clientX-w.left)/w.width*100)),L=Math.max(0,Math.min(100,(X.clientY-w.top)/w.height*100));H(N=>N.map(z=>z.id===P?{...z,stickers:[...z.stickers,{emoji:Ut,x:B,y:L,angle:(Math.random()-.5)*40}]}:z)),(de=a.current)==null||de.playSticker(),Q(null)}else Lt(w=>w===P?null:P)},ts=P=>{ln!==null&&(H(X=>X.map(de=>de.id===ln?{...de,slot:P}:de.slot===P?{...de,slot:null}:de)),Lt(null))};return su.map(P=>({creature:P,caught:he.find(X=>X.creature.id===P.id)})),E.jsxs("div",{ref:e,className:`sp-root ${Ge?"":"sp-hud-hidden"}`,onPointerDown:Ji,onPointerMove:Lr,onPointerUp:di,onPointerCancel:di,onPointerLeave:P=>{r.current.phase==="charging"?(r.current.mouseDown=!1,r.current.phase="idle",r.current.chargeLevel=0,te("idle")):r.current.mouseDown&&di(P)},style:{cursor:fe==="idle"?"crosshair":fe==="charging"?"grabbing":"default"},tabIndex:0,children:[Ke&&E.jsx("div",{className:"sp-title-overlay",style:{position:"absolute",inset:0,zIndex:60},children:E.jsx(Xb,{onStart:()=>{He(!1),Rt()},onOptions:()=>{He(!1),Ve("audio"),Le(!0)},onResetProgress:()=>{ot(!0)}})}),Ce&&!Ke&&!ge&&!ne&&!J&&!Oe&&E.jsx("div",{className:"sp-crosshair"}),Oe&&E.jsx("div",{className:"sp-overlay",style:{zIndex:70},children:E.jsxs("div",{className:"sp-confirm-dialog",children:[E.jsx("div",{className:"sp-confirm-title",children:"Reset All Progress?"}),E.jsx("div",{className:"sp-confirm-message",children:"This will permanently delete all your photos, coins, and settings. This cannot be undone."}),E.jsxs("div",{className:"sp-confirm-actions",children:[E.jsx("button",{className:"sp-confirm-btn sp-confirm-btn-cancel",onClick:()=>ot(!1),children:"Cancel"}),E.jsx("button",{className:"sp-confirm-btn sp-confirm-btn-danger",onClick:()=>{window.localStorage.removeItem(Rf),window.location.reload()},children:"Reset"})]})]})}),E.jsx("div",{ref:h,className:"sp-sky"}),E.jsx("div",{ref:p,className:"sp-stars"}),E.jsx("div",{ref:x,className:"sp-shooting-stars"}),E.jsx("div",{ref:s,className:"sp-3d"}),E.jsx("div",{className:"sp-flash",style:{opacity:se}}),Ct.map((P,X)=>E.jsx("div",{className:"sp-float-text",style:{left:P.sx,top:P.sy,color:P.color,opacity:Math.min(1,P.life/P.maxLife*2.5)*P.scale,transform:`translate(-50%,-50%) scale(${P.scale})`},children:P.text},X)),Kt&&E.jsx("div",{className:"sp-bite-bubble",style:{left:Kt.x,top:Kt.y-55},children:E.jsx("span",{className:"sp-bite-inner",children:"!"})}),ne&&E.jsx("div",{className:"sp-sleep-overlay",onClick:()=>ce(!1),onPointerDown:P=>P.stopPropagation(),children:E.jsxs("div",{className:"sp-store-panel sp-hud-box",onClick:P=>P.stopPropagation(),onPointerDown:P=>P.stopPropagation(),children:[E.jsx("div",{className:"sp-sleep-title",children:"🏪 POND SHOP"}),E.jsxs("div",{className:"sp-store-balance",children:["🪙 ",lt," coins"]}),E.jsx("div",{className:"sp-store-grid",children:$b.map(P=>{const X=$.has(P.id),de=lt>=P.cost;return E.jsxs("div",{className:`sp-store-item${X?" sp-store-owned":""}`,children:[E.jsx("div",{className:"sp-store-icon",children:P.icon}),E.jsxs("div",{className:"sp-store-info",children:[E.jsx("div",{className:"sp-store-name",children:P.name}),E.jsx("div",{className:"sp-store-desc",children:P.desc})]}),E.jsx("button",{className:"sp-store-buy",disabled:X||!de,onClick:()=>{X||!de||(pt(w=>w-P.cost),ze(w=>new Set([...w,P.id])))},children:X?"OWNED":`🪙${P.cost}`})]},P.id)})}),E.jsx("button",{className:"sp-sleep-close",onClick:()=>ce(!1),children:"CLOSE"})]})}),ge&&E.jsx("div",{className:"sp-sleep-overlay",onClick:()=>Le(!1),onPointerDown:P=>P.stopPropagation(),children:E.jsxs("div",{className:"sp-settings-panel sp-hud-box",onClick:P=>P.stopPropagation(),onPointerDown:P=>P.stopPropagation(),children:[E.jsxs("div",{className:"sp-settings-header",children:[E.jsx("div",{className:"sp-settings-title",children:"☀ OPTIONS"}),E.jsx("button",{className:"sp-settings-close",onClick:()=>Le(!1),"aria-label":"Close options",children:"×"})]}),E.jsx("div",{className:"sp-settings-tabs",children:[{id:"audio",icon:"♫",label:"AUDIO"},{id:"graphics",icon:"▣",label:"GRAPHICS"},{id:"gameplay",icon:"◔",label:"GAMEPLAY"},{id:"controls",icon:"⌨",label:"CONTROLS"},{id:"more",icon:"⋯",label:"MORE"}].map(P=>E.jsxs("button",{className:`sp-settings-tab ${we===P.id?"sp-settings-tab-active":""}`,onClick:()=>Ve(P.id),children:[E.jsx("span",{className:"sp-settings-tab-icon",children:P.icon}),E.jsx("span",{children:P.label})]},P.id))}),E.jsxs("div",{className:"sp-settings-content",children:[we==="audio"&&E.jsxs("div",{className:"sp-settings-page",children:[E.jsx("div",{className:"sp-settings-section-title",children:"VOLUME"}),[{key:"master",label:"Master",hint:"overall mix"},{key:"music",label:"Music",hint:"background tracks"},{key:"sfx",label:"SFX",hint:"casting, reeling, catches"},{key:"ambience",label:"Ambience",hint:"wind, birds, crickets"}].map(P=>E.jsxs("div",{className:"sp-settings-form-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:P.label}),E.jsx("div",{className:"sp-settings-form-hint",children:P.hint})]}),E.jsxs("div",{className:"sp-settings-form-value",children:[Math.round(Z[P.key]*100),"%"]}),E.jsx("input",{className:"sp-settings-range",type:"range",min:"0",max:"1",step:"0.01",value:Z[P.key],onChange:X=>Pe(de=>({...de,[P.key]:parseFloat(X.target.value)}))})]},P.key)),E.jsxs("div",{className:"sp-settings-card",children:[E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Water Sounds"}),E.jsx("div",{className:"sp-settings-form-hint",children:"ripples, splashes, rain"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${Z.waterSounds?"sp-settings-toggle-btn-on":""}`,"aria-pressed":Z.waterSounds,onClick:()=>Pe(P=>({...P,waterSounds:!P.waterSounds})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsx("div",{className:"sp-settings-eq",children:Array.from({length:20},(P,X)=>(Math.sin(X*.68)+1.2)/2).map((P,X)=>E.jsx("span",{className:"sp-settings-eq-bar",style:{height:`${Math.max(8,P*34)}px`}},X))})]})]}),we==="graphics"&&E.jsxs("div",{className:"sp-settings-page",children:[E.jsx("div",{className:"sp-settings-section-title",children:"DISPLAY"}),E.jsxs("div",{className:"sp-settings-form-row compact",children:[E.jsx("div",{className:"sp-settings-form-label-wrap",children:E.jsx("div",{className:"sp-settings-form-label",children:"Resolution"})}),E.jsxs("div",{className:"sp-settings-resolution-picker",children:[E.jsx("button",{className:"sp-settings-step-btn",onClick:()=>Pe(P=>({...P,resolution:P.resolution==="1280x720"?"1920x1080":"1280x720"})),children:"‹"}),E.jsx("div",{className:"sp-settings-resolution-value",children:Z.resolution}),E.jsx("button",{className:"sp-settings-step-btn",onClick:()=>Pe(P=>({...P,resolution:P.resolution==="1920x1080"?"1280x720":"1920x1080"})),children:"›"})]})]}),E.jsxs("div",{className:"sp-settings-form-row compact",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Quality"}),E.jsx("div",{className:"sp-settings-form-hint",children:"overall preset"})]}),E.jsxs("div",{className:"sp-settings-resolution-picker",children:[E.jsx("button",{className:"sp-settings-step-btn",onClick:()=>Pe(P=>({...P,qualityPreset:P.qualityPreset==="Low"?"Medium":P.qualityPreset==="Medium"?"High":P.qualityPreset==="High"?"Ultra":"Low"})),children:"‹"}),E.jsx("div",{className:"sp-settings-resolution-value",children:Z.qualityPreset}),E.jsx("button",{className:"sp-settings-step-btn",onClick:()=>Pe(P=>({...P,qualityPreset:P.qualityPreset==="Low"?"Medium":P.qualityPreset==="Medium"?"High":P.qualityPreset==="High"?"Ultra":"Low"})),children:"›"})]})]}),E.jsxs("div",{className:"sp-settings-card",children:[E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"VSync"}),E.jsx("div",{className:"sp-settings-form-hint",children:"eliminates screen tearing"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${Z.vSync?"sp-settings-toggle-btn-on":""}`,"aria-pressed":Z.vSync,onClick:()=>Pe(P=>({...P,vSync:!P.vSync})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Shadows"}),E.jsx("div",{className:"sp-settings-form-hint",children:"dynamic shadow casting"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${Z.shadows?"sp-settings-toggle-btn-on":""}`,"aria-pressed":Z.shadows,onClick:()=>Pe(P=>({...P,shadows:!P.shadows})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Anti-Aliasing"}),E.jsx("div",{className:"sp-settings-form-hint",children:"smooth edges"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${Z.antiAliasing?"sp-settings-toggle-btn-on":""}`,"aria-pressed":Z.antiAliasing,onClick:()=>Pe(P=>({...P,antiAliasing:!P.antiAliasing})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-form-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"View Distance"}),E.jsx("div",{className:"sp-settings-form-hint",children:"how far the forest renders"})]}),E.jsxs("div",{className:"sp-settings-form-value",children:[Math.round(Z.viewDistance*100),"%"]}),E.jsx("input",{className:"sp-settings-range",type:"range",min:"0",max:"1",step:"0.01",value:Z.viewDistance,onChange:P=>Pe(X=>({...X,viewDistance:parseFloat(P.target.value)}))})]}),E.jsxs("div",{className:"sp-settings-form-row",children:[E.jsx("div",{className:"sp-settings-form-label-wrap",children:E.jsx("div",{className:"sp-settings-form-label",children:"FOV"})}),E.jsx("div",{className:"sp-settings-form-value",children:Math.round(Z.fov)}),E.jsx("input",{className:"sp-settings-range",type:"range",min:"50",max:"90",step:"1",value:Z.fov,onChange:P=>Pe(X=>({...X,fov:parseInt(P.target.value)}))})]}),E.jsxs("div",{className:"sp-settings-form-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Compass Size"}),E.jsx("div",{className:"sp-settings-form-hint",children:"resize the navigation dial"})]}),E.jsxs("div",{className:"sp-settings-form-value",children:[Math.round(Z.compassScale*100),"%"]}),E.jsx("input",{className:"sp-settings-range",type:"range",min:"0.6",max:"1.2",step:"0.05",value:Z.compassScale,onChange:P=>Pe(X=>({...X,compassScale:parseFloat(P.target.value)}))})]})]})]}),we==="gameplay"&&E.jsxs("div",{className:"sp-settings-page",children:[E.jsx("div",{className:"sp-settings-section-title",children:"CAMERA"}),E.jsxs("div",{className:"sp-settings-card",children:[E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"First Person"}),E.jsx("div",{className:"sp-settings-form-hint",children:"immersive first-person view"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${Ce?"sp-settings-toggle-btn-on":""}`,"aria-pressed":Ce,onClick:()=>{Te(P=>!P),Pe(P=>({...P,firstPerson:!P.firstPerson}))},children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Invert Y-Axis"}),E.jsx("div",{className:"sp-settings-form-hint",children:"flip vertical camera controls"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${Z.invertLook?"sp-settings-toggle-btn-on":""}`,"aria-pressed":Z.invertLook,onClick:()=>Pe(P=>({...P,invertLook:!P.invertLook})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-form-row",children:[E.jsx("div",{className:"sp-settings-form-label-wrap",children:E.jsx("div",{className:"sp-settings-form-label",children:"Camera Sensitivity"})}),E.jsxs("div",{className:"sp-settings-form-value",children:[Math.round(Z.cameraSensitivity*100),"%"]}),E.jsx("input",{className:"sp-settings-range",type:"range",min:"0",max:"1",step:"0.01",value:Z.cameraSensitivity,onChange:P=>Pe(X=>({...X,cameraSensitivity:parseFloat(P.target.value)}))})]})]}),E.jsx("div",{className:"sp-settings-section-title",children:"FISHING"}),E.jsxs("div",{className:"sp-settings-card",children:[E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Fishing Assist"}),E.jsx("div",{className:"sp-settings-form-hint",children:"easier bite timing window"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${Z.fishingAssist?"sp-settings-toggle-btn-on":""}`,"aria-pressed":Z.fishingAssist,onClick:()=>Pe(P=>({...P,fishingAssist:!P.fishingAssist})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsxs("div",{className:"sp-settings-form-label-wrap",children:[E.jsx("div",{className:"sp-settings-form-label",children:"Bobber Indicator"}),E.jsx("div",{className:"sp-settings-form-hint",children:"highlight bobber when fish bites"})]}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${Z.bobberIndicator?"sp-settings-toggle-btn-on":""}`,"aria-pressed":Z.bobberIndicator,onClick:()=>Pe(P=>({...P,bobberIndicator:!P.bobberIndicator})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-form-row",children:[E.jsx("div",{className:"sp-settings-form-label-wrap",children:E.jsx("div",{className:"sp-settings-form-label",children:"Default Cast Strength"})}),E.jsxs("div",{className:"sp-settings-form-value",children:[Math.round(Z.defaultCastStrength*100),"%"]}),E.jsx("input",{className:"sp-settings-range",type:"range",min:"0",max:"1",step:"0.01",value:Z.defaultCastStrength,onChange:P=>Pe(X=>({...X,defaultCastStrength:parseFloat(P.target.value)}))})]})]}),E.jsx("div",{className:"sp-settings-section-title",children:"GENERAL"}),E.jsxs("div",{className:"sp-settings-card",children:[E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsx("div",{className:"sp-settings-form-label-wrap",children:E.jsx("div",{className:"sp-settings-form-label",children:"Auto-Save"})}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${Z.autoSave?"sp-settings-toggle-btn-on":""}`,"aria-pressed":Z.autoSave,onClick:()=>Pe(P=>({...P,autoSave:!P.autoSave})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]}),E.jsxs("div",{className:"sp-settings-card-row",children:[E.jsx("div",{className:"sp-settings-form-label-wrap",children:E.jsx("div",{className:"sp-settings-form-label",children:"Tutorial Hints"})}),E.jsxs("button",{type:"button",className:`sp-settings-toggle-btn ${Z.tutorialHints?"sp-settings-toggle-btn-on":""}`,"aria-pressed":Z.tutorialHints,onClick:()=>Pe(P=>({...P,tutorialHints:!P.tutorialHints})),children:[E.jsx("span",{className:"sp-settings-toggle-track"}),E.jsx("span",{className:"sp-settings-toggle-knob"})]})]})]})]}),we==="controls"&&E.jsxs("div",{className:"sp-settings-page",children:[E.jsx("div",{className:"sp-settings-section-title",children:"KEYBOARD BINDINGS"}),E.jsx("div",{className:"sp-settings-binding-list",children:[["Cast / Release","LMB / Space"],["Rotate Camera","RMB"],["Reel In","Hold LMB"],["Move","WASD"],["Sprint","Shift"],["Journal","J"],["Shop","B"],["Pause","Esc"],["Screenshot","F2"],["Toggle HUD","H"]].map(([P,X])=>E.jsxs("div",{className:"sp-settings-binding-row",children:[E.jsx("div",{className:"sp-settings-form-label",children:P}),E.jsx("div",{className:"sp-settings-binding-pill",children:X})]},P))})]}),we==="more"&&E.jsxs("div",{className:"sp-settings-page sp-settings-more-page",children:[E.jsx("div",{className:"sp-settings-section-title",children:"GAME"}),E.jsxs("div",{className:"sp-settings-more-actions",children:[E.jsxs("button",{className:"sp-settings-action-btn",onClick:()=>{kt(),Le(!1)},children:[E.jsx("span",{className:"sp-settings-action-icon",children:"↓"}),E.jsxs("span",{className:"sp-settings-action-copy",children:[E.jsx("strong",{children:"Save"}),E.jsx("small",{children:"Save your current progress"})]})]}),E.jsxs("button",{className:"sp-settings-action-btn",onClick:()=>{const P=uE(ft.x,ft.z);ft.x=P.x,ft.z=P.z,ft.y=Th(P.x,P.z)-.22,W.current.set(0,0,0),T.current=!1,v.current.set(P.x,ft.y,P.z),M.current.copy(v.current),wn(P.x,ft.y+3,P.z,"Unstuck!","#86fff1"),Le(!1)},children:[E.jsx("span",{className:"sp-settings-action-icon",children:"↺"}),E.jsxs("span",{className:"sp-settings-action-copy",children:[E.jsx("strong",{children:"Unstuck"}),E.jsx("small",{children:"Move you to the nearest safe spot"})]})]}),E.jsxs("button",{className:"sp-settings-action-btn sp-settings-action-danger",onClick:()=>{Le(!1),He(!0)},children:[E.jsx("span",{className:"sp-settings-action-icon",children:"⌂"}),E.jsxs("span",{className:"sp-settings-action-copy",children:[E.jsx("strong",{children:"Return to Main Menu"}),E.jsx("small",{children:"Leave the pond and return to Film 'n Fish"})]})]})]})]})]})]})}),k&&E.jsx("div",{className:"sp-sleep-overlay",onClick:()=>b(!1),onPointerDown:P=>P.stopPropagation(),children:E.jsxs("div",{className:"sp-sleep-panel sp-hud-box",onClick:P=>P.stopPropagation(),onPointerDown:P=>P.stopPropagation(),children:[E.jsx("div",{className:"sp-sleep-title",children:"REST AT TENT"}),E.jsx("div",{className:"sp-sleep-subtitle",children:"Skip to time of day..."}),[{label:"🌙 MIDNIGHT",icon:"🌙",t:0},{label:"🌅 DAWN",icon:"🌅",t:.25},{label:"☀️ MORNING",icon:"☀️",t:.38},{label:"🌤 NOON",icon:"🌤",t:.5},{label:"🌇 DUSK",icon:"🌇",t:.75}].map(P=>E.jsx("button",{className:"sp-sleep-btn",onClick:()=>{R.current=P.t-r.current.time/1200%1,R.current<0&&(R.current+=1),b(!1)},children:P.label},P.label)),E.jsx("button",{className:"sp-sleep-close",onClick:()=>b(!1),children:"CANCEL"})]})}),fe==="charging"&&E.jsxs("div",{className:"sp-charge-wrap sp-hud-box",children:[E.jsx("div",{className:"sp-charge-label",children:"CAST POWER"}),E.jsxs("div",{className:"sp-charge-bar",children:[E.jsx("div",{className:"sp-charge-fill",style:{width:`${nt*100}%`,background:nt<.45?"#508030":nt<.8?"#e09030":"#c83818"}}),E.jsx("div",{className:"sp-charge-shine"})]}),E.jsx("div",{className:"sp-charge-hint",children:"release to cast"})]}),fe==="reeling"&&E.jsxs("div",{className:"sp-reel-wrap sp-hud-box",children:[E.jsx("div",{className:"sp-reel-label",children:"KEEP IN THE ZONE"}),E.jsxs("div",{className:"sp-reel-bar",children:[E.jsx("div",{className:"sp-reel-zone",style:{left:`${(pe.visTarget-pe.targetSize*.5)*100}%`,width:`${pe.targetSize*100}%`}}),E.jsx("div",{className:"sp-reel-ind",style:{left:`calc(${pe.visMeter*100}% - 8px)`}})]}),E.jsx("div",{className:"sp-hold-bar",children:E.jsx("div",{className:"sp-hold-fill",style:{width:`${pe.holdPct*100}%`}})}),E.jsx("div",{className:"sp-reel-hint",children:"Cursor drifts left; click to jump it right"})]}),(fe==="caught"||fe==="snapping")&&st&&E.jsx("div",{className:"sp-overlay",children:E.jsx("div",{className:"sp-vf-wrap",children:E.jsxs("div",{className:"sp-vf-camera-body",children:[E.jsxs("div",{className:"sp-vf",children:[E.jsx(fE,{creature:st,size:300}),["tl","tr","bl","br"].map(P=>E.jsx("div",{className:`sp-corner sp-corner-${P}`},P)),E.jsx("div",{className:"sp-ch-h"}),E.jsx("div",{className:"sp-ch-v"}),E.jsx("div",{className:"sp-vf-rarity",style:{color:oa[st.rarity]},children:jb[st.rarity]}),E.jsx("div",{className:"sp-vf-tag",style:{color:oa[st.rarity]},children:st.name.toUpperCase()})]}),E.jsxs("div",{className:"sp-vf-actions",children:[E.jsx("button",{className:"sp-snap-btn",onClick:P=>{P.stopPropagation(),Vi()},children:"📷 SNAP"}),E.jsx("button",{className:"sp-release-btn",onClick:P=>{P.stopPropagation(),Pi()},children:"↺ RELEASE"})]}),E.jsxs("div",{className:"sp-vf-meta",children:[Jt," cm"]})]})})}),fe==="developing"&&St&&E.jsx("div",{className:"sp-overlay sp-dev-bg",children:E.jsx(hE,{photoUrl:St.url,creature:St.creature,sizeCm:St.sizeCm,rotation:St.rotation,onDone:hr})}),E.jsxs("div",{className:`sp-journal ${J?"sp-journal-open":""}`,children:[E.jsxs("div",{className:"sp-journal-header",children:[E.jsx("div",{className:"sp-jh-title",children:"Film 'n Fish"}),E.jsxs("div",{className:"sp-jh-sub",children:["Field Journal  ·  ",he.length," catches  ·  🪙 ",lt," coins"]}),E.jsx("button",{className:"sp-store-btn sp-journal-store-btn",onClick:()=>ce(P=>!P),title:"Shop",children:"🏪 SHOP"})]}),E.jsxs("div",{className:"sp-journal-tabs",children:[E.jsx("button",{className:`sp-tab ${Wt===0?"sp-tab-active":""}`,onClick:()=>Ft(0),children:"Collection"}),E.jsx("button",{className:`sp-tab ${Wt===1?"sp-tab-active":""}`,onClick:()=>Ft(1),children:"Album"})]}),Wt===0&&E.jsxs("div",{className:"sp-page",children:[E.jsx("div",{className:"sp-page-title",children:"Discovered Species"}),E.jsxs("div",{className:"sp-journal-summary",children:[new Set(he.map(P=>P.creature.id)).size," / ",su.length," species discovered"]}),he.length>0&&E.jsxs(E.Fragment,{children:[E.jsx("div",{className:"sp-page-title",style:{marginTop:18},children:"Photos"}),E.jsx("div",{className:"sp-loose-grid",children:he.map(P=>E.jsxs("div",{className:`sp-loose-ph ${ln===P.id?"sp-ph-sel":""}`,onClick:X=>pr(P.id,X),children:[E.jsx("img",{src:P.photoUrl,alt:P.creature.name,className:"sp-loose-img"}),E.jsx("div",{className:"sp-ph-name",style:{color:oa[P.creature.rarity]},children:P.creature.name}),P.stickers.map((X,de)=>E.jsx("div",{className:"sp-sticker-on",style:{left:X.x+"%",top:X.y+"%",transform:`rotate(${X.angle}deg)`},children:X.emoji},de))]},P.id))})]}),he.length===0&&E.jsx("div",{className:"sp-empty",children:"Cast your line to discover the creatures of Alpine Pond!"})]}),Wt===1&&E.jsxs("div",{className:"sp-page",children:[E.jsx("div",{className:"sp-page-title",children:"Scrapbook"}),E.jsx("div",{className:"sp-slots",children:Array.from({length:6},(P,X)=>{const de=he.find(w=>w.slot===X);return E.jsx("div",{className:`sp-slot ${de?"sp-slot-full":""}${ln!==null&&!de?" sp-slot-target":""}`,onClick:()=>ts(X),children:de?E.jsxs("div",{className:"sp-slot-ph",onClick:w=>{w.stopPropagation(),pr(de.id)},children:[E.jsx("img",{src:de.photoUrl,alt:"",style:{width:"100%",display:"block",borderRadius:"2px"}}),E.jsx("div",{className:"sp-slot-name",style:{color:oa[de.creature.rarity]},children:de.creature.name}),de.stickers.map((w,B)=>E.jsx("div",{className:"sp-sticker-on",style:{left:w.x+"%",top:w.y+"%",transform:`rotate(${w.angle}deg)`},children:w.emoji},B))]}):E.jsx("div",{className:"sp-slot-empty",children:ln!==null?"↓ place here":`Slot ${X+1}`})},X)})}),E.jsx("div",{className:"sp-page-title",style:{marginTop:16},children:"Stickers"}),E.jsx("div",{className:"sp-sticker-hint",children:Ut?`placing ${Ut} — click a photo`:"select a sticker, then click a photo"}),E.jsx("div",{className:"sp-sticker-row",children:mE.map(P=>E.jsx("button",{className:`sp-sticker-btn ${Ut===P?"sp-sticker-on-btn":""}`,onClick:()=>{Q(X=>X===P?null:P),Rt()},children:P},P))})]}),E.jsx("div",{className:"sp-journal-deco",children:"🍂 ⭐ 🌿"})]}),!Ke&&E.jsxs(E.Fragment,{children:[E.jsxs("button",{className:`sp-jbtn ${J?"sp-jbtn-open":""}`,onClick:()=>{var P;xe(X=>!X),(P=a.current)==null||P.playPageTurn(),Rt()},title:"Field Journal",children:[E.jsx("span",{children:"📖"}),he.length>0&&!J&&E.jsx("span",{className:"sp-jbadge",children:he.length})]}),E.jsx("button",{className:`sp-settings-toggle ${J?"sp-settings-toggle-journal-open":""}`,onClick:()=>{Rt(),Le(!0)},title:"Settings",children:"⚙"}),E.jsxs("div",{className:"sp-hud-right-cluster",onPointerDown:P=>P.stopPropagation(),children:[E.jsx("button",{className:"sp-store-btn sp-hud-store-btn",onClick:()=>ce(P=>!P),title:"Shop",children:"🏪 SHOP"}),E.jsx("div",{className:"sp-coin-hud sp-hud-box",onPointerDown:P=>P.stopPropagation(),children:E.jsxs("span",{className:"sp-coin-val",children:["🪙 ",lt]})})]}),E.jsxs("div",{className:"sp-compass sp-hud-box","aria-label":"Compass",style:{transform:`scale(${Z.compassScale})`,transformOrigin:"top right"},children:[E.jsx("div",{className:"sp-compass-pointer"}),E.jsxs("div",{ref:m,className:"sp-compass-dial",children:[E.jsx("span",{className:"sp-compass-cardinal sp-compass-n",children:"N"}),E.jsx("span",{className:"sp-compass-cardinal sp-compass-e",children:"E"}),E.jsx("span",{className:"sp-compass-cardinal sp-compass-s",children:"S"}),E.jsx("span",{className:"sp-compass-cardinal sp-compass-w",children:"W"}),E.jsx("i",{className:"sp-compass-tick sp-compass-tick-1"}),E.jsx("i",{className:"sp-compass-tick sp-compass-tick-2"}),E.jsx("i",{className:"sp-compass-tick sp-compass-tick-3"}),E.jsx("i",{className:"sp-compass-tick sp-compass-tick-4"})]})]}),fe=="idle"&&Z.tutorialHints&&E.jsx("div",{className:"sp-hint",children:"Hold + aim at the water  ·  Release to cast  ·  Right-drag to rotate camera"}),E.jsx("div",{className:"sp-watermark",children:"FILM 'N FISH"})]}),E.jsx("style",{children:`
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
        .sp-sky{ position:absolute; inset:-20%; z-index:0; background:linear-gradient(to bottom,#050814 0%,#040912 35%,#060d1e 70%,#080f22 100%); transform-origin:center center; will-change:transform,background-position; }

        /* ── Stars ──────────────────────────────────────────── */
        .sp-stars{
          position:absolute; inset:-20%; z-index:0; pointer-events:none; opacity:1; transform-origin:center center; will-change:transform,background-position;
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
        .sp-shooting-stars{ position:absolute; inset:-20%; z-index:0; pointer-events:none; overflow:hidden; }
        .sp-shooting-star{
          position:absolute;
          top:0;
          left:0;
          height:2px;
          border-radius:999px;
          background:linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.65) 25%, rgba(255,255,255,0.12) 60%, rgba(255,255,255,0) 100%);
          filter:drop-shadow(0 0 3px rgba(255,255,255,0.8));
          transform-origin:left center;
          will-change:transform,opacity,width;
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

        .sp-crosshair{
          position:absolute;
          top:50%;
          left:50%;
          width:18px;
          height:18px;
          transform:translate(-50%,-50%);
          pointer-events:none;
          z-index:62;
        }
        .sp-crosshair:before,
        .sp-crosshair:after{
          content:'';
          position:absolute;
          background:rgba(240,224,192,0.92);
        }
        .sp-crosshair:before{
          left:50%;
          top:0;
          width:2px;
          height:100%;
          transform:translateX(-50%);
        }
        .sp-crosshair:after{
          top:50%;
          left:0;
          width:100%;
          height:2px;
          transform:translateY(-50%);
        }
        .sp-crosshair::after{
          background:rgba(240,224,192,0.92);
        }
        .sp-crosshair::before{
          background:rgba(240,224,192,0.92);
        }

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
        .sp-polaroid{ background:#f1eadc; border-radius:16px; padding:18px 18px 72px; box-shadow:0 28px 70px rgba(0,0,0,0.24),0 0 0 1px rgba(0,0,0,0.08); width:262px; border:1px solid rgba(0,0,0,0.06); position:relative; }
        .sp-polaroid::before{ content:""; position:absolute; top:8px; left:12px; right:12px; bottom:20px; border:1px solid rgba(0,0,0,0.04); border-radius:14px; pointer-events:none; }
        .sp-tape{ position:relative; left:50%; transform:translateX(-50%) rotate(-2deg); width:72px; height:18px; background:rgba(238,225,188,0.9); margin-bottom:8px; border-radius:4px; box-shadow:0 2px 12px rgba(0,0,0,0.12); }
        .sp-pol-photo{ position:relative; width:232px; height:232px; overflow:hidden; background:#e7dcc9; border-radius:10px; border:12px solid #f1eadc; box-shadow:inset 0 0 0 1px rgba(0,0,0,0.06); }
        .sp-pol-photo img{ display:block; width:100%; height:100%; object-fit:cover; filter:contrast(0.98) brightness(0.96); }
        .sp-pol-dev{ position:absolute; inset:0; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,0.18); }
        .sp-pol-dev span{ font-family:'Caveat',cursive; font-size:18px; color:rgba(255,255,255,0.85); animation:devPulse 1s infinite alternate; letter-spacing:1px; }
        @keyframes devPulse{ from{opacity:0.35} to{opacity:0.85} }
        .sp-pol-label{ padding-top:14px; padding-left:6px; padding-right:6px; text-align:center; }
        .sp-pol-name{ font-family:'VT323',monospace; font-size:13px; letter-spacing:0.14em; color:#2c2313; margin-bottom:6px; text-transform:uppercase; }
        .sp-pol-meta{ font-family:'VT323',monospace; font-size:11px; color:#5b4f42; margin-bottom:4px; text-transform:uppercase; opacity:0.88; }
        .sp-pol-date{ font-family:'VT323',monospace; font-size:10px; color:#5b4f42; margin-bottom:8px; opacity:0.7; }
        .sp-pol-flavor{ font-family:'Caveat',cursive; font-size:12px; color:#685849; line-height:1.45; }
        @keyframes polDrop{ from{transform:translateY(-60px) rotate(-3deg) scale(0.75);opacity:0} to{opacity:1} }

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
        .sp-hud-right-cluster{ position:fixed; top:16px; right:16px; display:flex; align-items:center; gap:8px; z-index:65; }
        .sp-coin-hud{ display:flex; align-items:center; gap:10px; padding:6px 12px; }
        .sp-coin-val{ font-family:'Press Start 2P',monospace; font-size:10px; color:#f0d080; }
        .sp-store-btn{ font-family:'Press Start 2P',monospace; font-size:8px; color:#f0e0c0; background:#3a1c08; border:2px solid #c87828; border-radius:4px; padding:5px 8px; cursor:pointer; }
        .sp-hud-store-btn{ padding:6px 10px; white-space:nowrap; }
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
      `})]})}p_.createRoot(document.getElementById("root")).render(E.jsx(gE,{}));
