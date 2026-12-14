var eC=Object.defineProperty,tC=Object.defineProperties;var nC=Object.getOwnPropertyDescriptors;var Fs=Object.getOwnPropertySymbols;var Xp=Object.prototype.hasOwnProperty,Jp=Object.prototype.propertyIsEnumerable;var Qp=(t,n,e)=>n in t?eC(t,n,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[n]=e,D=(t,n)=>{for(var e in n||={})Xp.call(n,e)&&Qp(t,e,n[e]);if(Fs)for(var e of Fs(n))Jp.call(n,e)&&Qp(t,e,n[e]);return t},W=(t,n)=>tC(t,nC(n));var rC=(t,n)=>{var e={};for(var r in t)Xp.call(t,r)&&n.indexOf(r)<0&&(e[r]=t[r]);if(t!=null&&Fs)for(var r of Fs(t))n.indexOf(r)<0&&Jp.call(t,r)&&(e[r]=t[r]);return e};var Ue=null,Ps=!1,rd=1,iC=null,Ee=Symbol("SIGNAL");function x(t){let n=Ue;return Ue=t,n}function Ls(){return Ue}var In={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function xn(t){if(Ps)throw new Error("");if(Ue===null)return;Ue.consumerOnSignalRead(t);let n=Ue.producersTail;if(n!==void 0&&n.producer===t)return;let e,r=Ue.recomputing;if(r&&(e=n!==void 0?n.nextProducer:Ue.producers,e!==void 0&&e.producer===t)){Ue.producersTail=e,e.lastReadVersion=t.version;return}let i=t.consumersTail;if(i!==void 0&&i.consumer===Ue&&(!r||sC(i,Ue)))return;let o=Kr(Ue),s={producer:t,consumer:Ue,nextProducer:e,prevConsumer:i,lastReadVersion:t.version,nextConsumer:void 0};Ue.producersTail=s,n!==void 0?n.nextProducer=s:Ue.producers=s,o&&rm(t,s)}function em(){rd++}function rr(t){if(!(Kr(t)&&!t.dirty)&&!(!t.dirty&&t.lastCleanEpoch===rd)){if(!t.producerMustRecompute(t)&&!Zr(t)){Yr(t);return}t.producerRecomputeValue(t),Yr(t)}}function id(t){if(t.consumers===void 0)return;let n=Ps;Ps=!0;try{for(let e=t.consumers;e!==void 0;e=e.nextConsumer){let r=e.consumer;r.dirty||oC(r)}}finally{Ps=n}}function od(){return Ue?.consumerAllowSignalWrites!==!1}function oC(t){t.dirty=!0,id(t),t.consumerMarkedDirty?.(t)}function Yr(t){t.dirty=!1,t.lastCleanEpoch=rd}function an(t){return t&&tm(t),x(t)}function tm(t){t.producersTail=void 0,t.recomputing=!0}function Mn(t,n){x(n),t&&nm(t)}function nm(t){t.recomputing=!1;let n=t.producersTail,e=n!==void 0?n.nextProducer:t.producers;if(e!==void 0){if(Kr(t))do e=sd(e);while(e!==void 0);n!==void 0?n.nextProducer=void 0:t.producers=void 0}}function Zr(t){for(let n=t.producers;n!==void 0;n=n.nextProducer){let e=n.producer,r=n.lastReadVersion;if(r!==e.version||(rr(e),r!==e.version))return!0}return!1}function Sn(t){if(Kr(t)){let n=t.producers;for(;n!==void 0;)n=sd(n)}t.producers=void 0,t.producersTail=void 0,t.consumers=void 0,t.consumersTail=void 0}function rm(t,n){let e=t.consumersTail,r=Kr(t);if(e!==void 0?(n.nextConsumer=e.nextConsumer,e.nextConsumer=n):(n.nextConsumer=void 0,t.consumers=n),n.prevConsumer=e,t.consumersTail=n,!r)for(let i=t.producers;i!==void 0;i=i.nextProducer)rm(i.producer,i)}function sd(t){let n=t.producer,e=t.nextProducer,r=t.nextConsumer,i=t.prevConsumer;if(t.nextConsumer=void 0,t.prevConsumer=void 0,r!==void 0?r.prevConsumer=i:n.consumersTail=i,i!==void 0)i.nextConsumer=r;else if(n.consumers=r,!Kr(n)){let o=n.producers;for(;o!==void 0;)o=sd(o)}return e}function Kr(t){return t.consumerIsAlwaysLive||t.consumers!==void 0}function Ki(t){iC?.(t)}function sC(t,n){let e=n.producersTail;if(e!==void 0){let r=n.producers;do{if(r===t)return!0;if(r===e)break;r=r.nextProducer}while(r!==void 0)}return!1}function Qi(t,n){return Object.is(t,n)}function Xi(t,n){let e=Object.create(aC);e.computation=t,n!==void 0&&(e.equal=n);let r=()=>{if(rr(e),xn(e),e.value===zt)throw e.error;return e.value};return r[Ee]=e,Ki(e),r}var tr=Symbol("UNSET"),nr=Symbol("COMPUTING"),zt=Symbol("ERRORED"),aC=W(D({},In),{value:tr,dirty:!0,error:null,equal:Qi,kind:"computed",producerMustRecompute(t){return t.value===tr||t.value===nr},producerRecomputeValue(t){if(t.value===nr)throw new Error("");let n=t.value;t.value=nr;let e=an(t),r,i=!1;try{r=t.computation(),x(null),i=n!==tr&&n!==zt&&r!==zt&&t.equal(n,r)}catch(o){r=zt,t.error=o}finally{Mn(t,e)}if(i){t.value=n;return}t.value=r,t.version++}});function lC(){throw new Error}var im=lC;function om(t){im(t)}function ad(t){im=t}var cC=null;function ld(t,n){let e=Object.create(Ji);e.value=t,n!==void 0&&(e.equal=n);let r=()=>sm(e);return r[Ee]=e,Ki(e),[r,s=>ir(e,s),s=>Vs(e,s)]}function sm(t){return xn(t),t.value}function ir(t,n){od()||om(t),t.equal(t.value,n)||(t.value=n,dC(t))}function Vs(t,n){od()||om(t),ir(t,n(t.value))}var Ji=W(D({},In),{equal:Qi,value:void 0,kind:"signal"});function dC(t){t.version++,em(),id(t),cC?.(t)}var cd=W(D({},In),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:"effect"});function dd(t){if(t.dirty=!1,t.version>0&&!Zr(t))return;t.version++;let n=an(t);try{t.cleanup(),t.fn()}finally{Mn(t,n)}}function O(t){return typeof t=="function"}function Qr(t){let e=t(r=>{Error.call(r),r.stack=new Error().stack});return e.prototype=Object.create(Error.prototype),e.prototype.constructor=e,e}var js=Qr(t=>function(e){t(this),this.message=e?`${e.length} errors occurred during unsubscription:
${e.map((r,i)=>`${i+1}) ${r.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=e});function or(t,n){if(t){let e=t.indexOf(n);0<=e&&t.splice(e,1)}}var ee=class t{constructor(n){this.initialTeardown=n,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let n;if(!this.closed){this.closed=!0;let{_parentage:e}=this;if(e)if(this._parentage=null,Array.isArray(e))for(let o of e)o.remove(this);else e.remove(this);let{initialTeardown:r}=this;if(O(r))try{r()}catch(o){n=o instanceof js?o.errors:[o]}let{_finalizers:i}=this;if(i){this._finalizers=null;for(let o of i)try{am(o)}catch(s){n=n??[],s instanceof js?n=[...n,...s.errors]:n.push(s)}}if(n)throw new js(n)}}add(n){var e;if(n&&n!==this)if(this.closed)am(n);else{if(n instanceof t){if(n.closed||n._hasParent(this))return;n._addParent(this)}(this._finalizers=(e=this._finalizers)!==null&&e!==void 0?e:[]).push(n)}}_hasParent(n){let{_parentage:e}=this;return e===n||Array.isArray(e)&&e.includes(n)}_addParent(n){let{_parentage:e}=this;this._parentage=Array.isArray(e)?(e.push(n),e):e?[e,n]:n}_removeParent(n){let{_parentage:e}=this;e===n?this._parentage=null:Array.isArray(e)&&or(e,n)}remove(n){let{_finalizers:e}=this;e&&or(e,n),n instanceof t&&n._removeParent(this)}};ee.EMPTY=(()=>{let t=new ee;return t.closed=!0,t})();var ud=ee.EMPTY;function Bs(t){return t instanceof ee||t&&"closed"in t&&O(t.remove)&&O(t.add)&&O(t.unsubscribe)}function am(t){O(t)?t():t.unsubscribe()}var At={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var Xr={setTimeout(t,n,...e){let{delegate:r}=Xr;return r?.setTimeout?r.setTimeout(t,n,...e):setTimeout(t,n,...e)},clearTimeout(t){let{delegate:n}=Xr;return(n?.clearTimeout||clearTimeout)(t)},delegate:void 0};function Hs(t){Xr.setTimeout(()=>{let{onUnhandledError:n}=At;if(n)n(t);else throw t})}function eo(){}var lm=fd("C",void 0,void 0);function cm(t){return fd("E",void 0,t)}function dm(t){return fd("N",t,void 0)}function fd(t,n,e){return{kind:t,value:n,error:e}}var sr=null;function Jr(t){if(At.useDeprecatedSynchronousErrorHandling){let n=!sr;if(n&&(sr={errorThrown:!1,error:null}),t(),n){let{errorThrown:e,error:r}=sr;if(sr=null,e)throw r}}else t()}function um(t){At.useDeprecatedSynchronousErrorHandling&&sr&&(sr.errorThrown=!0,sr.error=t)}var ar=class extends ee{constructor(n){super(),this.isStopped=!1,n?(this.destination=n,Bs(n)&&n.add(this)):this.destination=hC}static create(n,e,r){return new ln(n,e,r)}next(n){this.isStopped?pd(dm(n),this):this._next(n)}error(n){this.isStopped?pd(cm(n),this):(this.isStopped=!0,this._error(n))}complete(){this.isStopped?pd(lm,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(n){this.destination.next(n)}_error(n){try{this.destination.error(n)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},uC=Function.prototype.bind;function hd(t,n){return uC.call(t,n)}var md=class{constructor(n){this.partialObserver=n}next(n){let{partialObserver:e}=this;if(e.next)try{e.next(n)}catch(r){Us(r)}}error(n){let{partialObserver:e}=this;if(e.error)try{e.error(n)}catch(r){Us(r)}else Us(n)}complete(){let{partialObserver:n}=this;if(n.complete)try{n.complete()}catch(e){Us(e)}}},ln=class extends ar{constructor(n,e,r){super();let i;if(O(n)||!n)i={next:n??void 0,error:e??void 0,complete:r??void 0};else{let o;this&&At.useDeprecatedNextContext?(o=Object.create(n),o.unsubscribe=()=>this.unsubscribe(),i={next:n.next&&hd(n.next,o),error:n.error&&hd(n.error,o),complete:n.complete&&hd(n.complete,o)}):i=n}this.destination=new md(i)}};function Us(t){At.useDeprecatedSynchronousErrorHandling?um(t):Hs(t)}function fC(t){throw t}function pd(t,n){let{onStoppedNotification:e}=At;e&&Xr.setTimeout(()=>e(t,n))}var hC={closed:!0,next:eo,error:fC,complete:eo};var ei=typeof Symbol=="function"&&Symbol.observable||"@@observable";function at(t){return t}function pC(...t){return gd(t)}function gd(t){return t.length===0?at:t.length===1?t[0]:function(e){return t.reduce((r,i)=>i(r),e)}}var V=(()=>{class t{constructor(e){e&&(this._subscribe=e)}lift(e){let r=new t;return r.source=this,r.operator=e,r}subscribe(e,r,i){let o=gC(e)?e:new ln(e,r,i);return Jr(()=>{let{operator:s,source:a}=this;o.add(s?s.call(o,a):a?this._subscribe(o):this._trySubscribe(o))}),o}_trySubscribe(e){try{return this._subscribe(e)}catch(r){e.error(r)}}forEach(e,r){return r=fm(r),new r((i,o)=>{let s=new ln({next:a=>{try{e(a)}catch(l){o(l),s.unsubscribe()}},error:o,complete:i});this.subscribe(s)})}_subscribe(e){var r;return(r=this.source)===null||r===void 0?void 0:r.subscribe(e)}[ei](){return this}pipe(...e){return gd(e)(this)}toPromise(e){return e=fm(e),new e((r,i)=>{let o;this.subscribe(s=>o=s,s=>i(s),()=>r(o))})}}return t.create=n=>new t(n),t})();function fm(t){var n;return(n=t??At.Promise)!==null&&n!==void 0?n:Promise}function mC(t){return t&&O(t.next)&&O(t.error)&&O(t.complete)}function gC(t){return t&&t instanceof ar||mC(t)&&Bs(t)}function vC(t){return O(t?.lift)}function P(t){return n=>{if(vC(n))return n.lift(function(e){try{return t(e,this)}catch(r){this.error(r)}});throw new TypeError("Unable to lift unknown Observable type")}}function j(t,n,e,r,i){return new vd(t,n,e,r,i)}var vd=class extends ar{constructor(n,e,r,i,o,s){super(n),this.onFinalize=o,this.shouldUnsubscribe=s,this._next=e?function(a){try{e(a)}catch(l){n.error(l)}}:super._next,this._error=i?function(a){try{i(a)}catch(l){n.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=r?function(){try{r()}catch(a){n.error(a)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var n;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:e}=this;super.unsubscribe(),!e&&((n=this.onFinalize)===null||n===void 0||n.call(this))}}};var hm=Qr(t=>function(){t(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var w=(()=>{class t extends V{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(e){let r=new $s(this,this);return r.operator=e,r}_throwIfClosed(){if(this.closed)throw new hm}next(e){Jr(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let r of this.currentObservers)r.next(e)}})}error(e){Jr(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=e;let{observers:r}=this;for(;r.length;)r.shift().error(e)}})}complete(){Jr(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:e}=this;for(;e.length;)e.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var e;return((e=this.observers)===null||e===void 0?void 0:e.length)>0}_trySubscribe(e){return this._throwIfClosed(),super._trySubscribe(e)}_subscribe(e){return this._throwIfClosed(),this._checkFinalizedStatuses(e),this._innerSubscribe(e)}_innerSubscribe(e){let{hasError:r,isStopped:i,observers:o}=this;return r||i?ud:(this.currentObservers=null,o.push(e),new ee(()=>{this.currentObservers=null,or(o,e)}))}_checkFinalizedStatuses(e){let{hasError:r,thrownError:i,isStopped:o}=this;r?e.error(i):o&&e.complete()}asObservable(){let e=new V;return e.source=this,e}}return t.create=(n,e)=>new $s(n,e),t})(),$s=class extends w{constructor(n,e){super(),this.destination=n,this.source=e}next(n){var e,r;(r=(e=this.destination)===null||e===void 0?void 0:e.next)===null||r===void 0||r.call(e,n)}error(n){var e,r;(r=(e=this.destination)===null||e===void 0?void 0:e.error)===null||r===void 0||r.call(e,n)}complete(){var n,e;(e=(n=this.destination)===null||n===void 0?void 0:n.complete)===null||e===void 0||e.call(n)}_subscribe(n){var e,r;return(r=(e=this.source)===null||e===void 0?void 0:e.subscribe(n))!==null&&r!==void 0?r:ud}};var lr=class extends w{constructor(n){super(),this._value=n}get value(){return this.getValue()}_subscribe(n){let e=super._subscribe(n);return!e.closed&&n.next(this._value),e}getValue(){let{hasError:n,thrownError:e,_value:r}=this;if(n)throw e;return this._throwIfClosed(),r}next(n){super.next(this._value=n)}};var to={now(){return(to.delegate||Date).now()},delegate:void 0};var zs=class extends w{constructor(n=1/0,e=1/0,r=to){super(),this._bufferSize=n,this._windowTime=e,this._timestampProvider=r,this._buffer=[],this._infiniteTimeWindow=!0,this._infiniteTimeWindow=e===1/0,this._bufferSize=Math.max(1,n),this._windowTime=Math.max(1,e)}next(n){let{isStopped:e,_buffer:r,_infiniteTimeWindow:i,_timestampProvider:o,_windowTime:s}=this;e||(r.push(n),!i&&r.push(o.now()+s)),this._trimBuffer(),super.next(n)}_subscribe(n){this._throwIfClosed(),this._trimBuffer();let e=this._innerSubscribe(n),{_infiniteTimeWindow:r,_buffer:i}=this,o=i.slice();for(let s=0;s<o.length&&!n.closed;s+=r?1:2)n.next(o[s]);return this._checkFinalizedStatuses(n),e}_trimBuffer(){let{_bufferSize:n,_timestampProvider:e,_buffer:r,_infiniteTimeWindow:i}=this,o=(i?1:2)*n;if(n<1/0&&o<r.length&&r.splice(0,r.length-o),!i){let s=e.now(),a=0;for(let l=1;l<r.length&&r[l]<=s;l+=2)a=l;a&&r.splice(0,a+1)}}};var Ws=class extends ee{constructor(n,e){super()}schedule(n,e=0){return this}};var no={setInterval(t,n,...e){let{delegate:r}=no;return r?.setInterval?r.setInterval(t,n,...e):setInterval(t,n,...e)},clearInterval(t){let{delegate:n}=no;return(n?.clearInterval||clearInterval)(t)},delegate:void 0};var Gs=class extends Ws{constructor(n,e){super(n,e),this.scheduler=n,this.work=e,this.pending=!1}schedule(n,e=0){var r;if(this.closed)return this;this.state=n;let i=this.id,o=this.scheduler;return i!=null&&(this.id=this.recycleAsyncId(o,i,e)),this.pending=!0,this.delay=e,this.id=(r=this.id)!==null&&r!==void 0?r:this.requestAsyncId(o,this.id,e),this}requestAsyncId(n,e,r=0){return no.setInterval(n.flush.bind(n,this),r)}recycleAsyncId(n,e,r=0){if(r!=null&&this.delay===r&&this.pending===!1)return e;e!=null&&no.clearInterval(e)}execute(n,e){if(this.closed)return new Error("executing a cancelled action");this.pending=!1;let r=this._execute(n,e);if(r)return r;this.pending===!1&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null))}_execute(n,e){let r=!1,i;try{this.work(n)}catch(o){r=!0,i=o||new Error("Scheduled action threw falsy error")}if(r)return this.unsubscribe(),i}unsubscribe(){if(!this.closed){let{id:n,scheduler:e}=this,{actions:r}=e;this.work=this.state=this.scheduler=null,this.pending=!1,or(r,this),n!=null&&(this.id=this.recycleAsyncId(e,n,null)),this.delay=null,super.unsubscribe()}}};var ti=class t{constructor(n,e=t.now){this.schedulerActionCtor=n,this.now=e}schedule(n,e=0,r){return new this.schedulerActionCtor(this,n).schedule(r,e)}};ti.now=to.now;var qs=class extends ti{constructor(n,e=ti.now){super(n,e),this.actions=[],this._active=!1}flush(n){let{actions:e}=this;if(this._active){e.push(n);return}let r;this._active=!0;do if(r=n.execute(n.state,n.delay))break;while(n=e.shift());if(this._active=!1,r){for(;n=e.shift();)n.unsubscribe();throw r}}};var ro=new qs(Gs),pm=ro;var cr=new V(t=>t.complete());function Ys(t){return t&&O(t.schedule)}function yd(t){return t[t.length-1]}function Zs(t){return O(yd(t))?t.pop():void 0}function Wt(t){return Ys(yd(t))?t.pop():void 0}function mm(t,n){return typeof yd(t)=="number"?t.pop():n}function vm(t,n,e,r){function i(o){return o instanceof e?o:new e(function(s){s(o)})}return new(e||(e=Promise))(function(o,s){function a(d){try{c(r.next(d))}catch(u){s(u)}}function l(d){try{c(r.throw(d))}catch(u){s(u)}}function c(d){d.done?o(d.value):i(d.value).then(a,l)}c((r=r.apply(t,n||[])).next())})}function gm(t){var n=typeof Symbol=="function"&&Symbol.iterator,e=n&&t[n],r=0;if(e)return e.call(t);if(t&&typeof t.length=="number")return{next:function(){return t&&r>=t.length&&(t=void 0),{value:t&&t[r++],done:!t}}};throw new TypeError(n?"Object is not iterable.":"Symbol.iterator is not defined.")}function dr(t){return this instanceof dr?(this.v=t,this):new dr(t)}function ym(t,n,e){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var r=e.apply(t,n||[]),i,o=[];return i=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),a("next"),a("throw"),a("return",s),i[Symbol.asyncIterator]=function(){return this},i;function s(h){return function(m){return Promise.resolve(m).then(h,u)}}function a(h,m){r[h]&&(i[h]=function(b){return new Promise(function(_,C){o.push([h,b,_,C])>1||l(h,b)})},m&&(i[h]=m(i[h])))}function l(h,m){try{c(r[h](m))}catch(b){p(o[0][3],b)}}function c(h){h.value instanceof dr?Promise.resolve(h.value.v).then(d,u):p(o[0][2],h)}function d(h){l("next",h)}function u(h){l("throw",h)}function p(h,m){h(m),o.shift(),o.length&&l(o[0][0],o[0][1])}}function bm(t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var n=t[Symbol.asyncIterator],e;return n?n.call(t):(t=typeof gm=="function"?gm(t):t[Symbol.iterator](),e={},r("next"),r("throw"),r("return"),e[Symbol.asyncIterator]=function(){return this},e);function r(o){e[o]=t[o]&&function(s){return new Promise(function(a,l){s=t[o](s),i(a,l,s.done,s.value)})}}function i(o,s,a,l){Promise.resolve(l).then(function(c){o({value:c,done:a})},s)}}var Ks=t=>t&&typeof t.length=="number"&&typeof t!="function";function Qs(t){return O(t?.then)}function Xs(t){return O(t[ei])}function Js(t){return Symbol.asyncIterator&&O(t?.[Symbol.asyncIterator])}function ea(t){return new TypeError(`You provided ${t!==null&&typeof t=="object"?"an invalid object":`'${t}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function yC(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var ta=yC();function na(t){return O(t?.[ta])}function ra(t){return ym(this,arguments,function*(){let e=t.getReader();try{for(;;){let{value:r,done:i}=yield dr(e.read());if(i)return yield dr(void 0);yield yield dr(r)}}finally{e.releaseLock()}})}function ia(t){return O(t?.getReader)}function le(t){if(t instanceof V)return t;if(t!=null){if(Xs(t))return bC(t);if(Ks(t))return _C(t);if(Qs(t))return DC(t);if(Js(t))return _m(t);if(na(t))return EC(t);if(ia(t))return CC(t)}throw ea(t)}function bC(t){return new V(n=>{let e=t[ei]();if(O(e.subscribe))return e.subscribe(n);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function _C(t){return new V(n=>{for(let e=0;e<t.length&&!n.closed;e++)n.next(t[e]);n.complete()})}function DC(t){return new V(n=>{t.then(e=>{n.closed||(n.next(e),n.complete())},e=>n.error(e)).then(null,Hs)})}function EC(t){return new V(n=>{for(let e of t)if(n.next(e),n.closed)return;n.complete()})}function _m(t){return new V(n=>{wC(t,n).catch(e=>n.error(e))})}function CC(t){return _m(ra(t))}function wC(t,n){var e,r,i,o;return vm(this,void 0,void 0,function*(){try{for(e=bm(t);r=yield e.next(),!r.done;){let s=r.value;if(n.next(s),n.closed)return}}catch(s){i={error:s}}finally{try{r&&!r.done&&(o=e.return)&&(yield o.call(e))}finally{if(i)throw i.error}}n.complete()})}function et(t,n,e,r=0,i=!1){let o=n.schedule(function(){e(),i?t.add(this.schedule(null,r)):this.unsubscribe()},r);if(t.add(o),!i)return o}function oa(t,n=0){return P((e,r)=>{e.subscribe(j(r,i=>et(r,t,()=>r.next(i),n),()=>et(r,t,()=>r.complete(),n),i=>et(r,t,()=>r.error(i),n)))})}function sa(t,n=0){return P((e,r)=>{r.add(t.schedule(()=>e.subscribe(r),n))})}function Dm(t,n){return le(t).pipe(sa(n),oa(n))}function Em(t,n){return le(t).pipe(sa(n),oa(n))}function Cm(t,n){return new V(e=>{let r=0;return n.schedule(function(){r===t.length?e.complete():(e.next(t[r++]),e.closed||this.schedule())})})}function wm(t,n){return new V(e=>{let r;return et(e,n,()=>{r=t[ta](),et(e,n,()=>{let i,o;try{({value:i,done:o}=r.next())}catch(s){e.error(s);return}o?e.complete():e.next(i)},0,!0)}),()=>O(r?.return)&&r.return()})}function aa(t,n){if(!t)throw new Error("Iterable cannot be null");return new V(e=>{et(e,n,()=>{let r=t[Symbol.asyncIterator]();et(e,n,()=>{r.next().then(i=>{i.done?e.complete():e.next(i.value)})},0,!0)})})}function Im(t,n){return aa(ra(t),n)}function xm(t,n){if(t!=null){if(Xs(t))return Dm(t,n);if(Ks(t))return Cm(t,n);if(Qs(t))return Em(t,n);if(Js(t))return aa(t,n);if(na(t))return wm(t,n);if(ia(t))return Im(t,n)}throw ea(t)}function gt(t,n){return n?xm(t,n):le(t)}function $e(...t){let n=Wt(t);return gt(t,n)}function bd(t,n){let e=O(t)?t:()=>t,r=i=>i.error(e());return new V(n?i=>n.schedule(r,0,i):r)}function Mm(t){return!!t&&(t instanceof V||O(t.lift)&&O(t.subscribe))}var io=Qr(t=>function(){t(this),this.name="EmptyError",this.message="no elements in sequence"});function Sm(t){return t instanceof Date&&!isNaN(t)}function te(t,n){return P((e,r)=>{let i=0;e.subscribe(j(r,o=>{r.next(t.call(n,o,i++))}))})}var{isArray:IC}=Array;function xC(t,n){return IC(n)?t(...n):t(n)}function la(t){return te(n=>xC(t,n))}var{isArray:MC}=Array,{getPrototypeOf:SC,prototype:TC,keys:AC}=Object;function ca(t){if(t.length===1){let n=t[0];if(MC(n))return{args:n,keys:null};if(NC(n)){let e=AC(n);return{args:e.map(r=>n[r]),keys:e}}}return{args:t,keys:null}}function NC(t){return t&&typeof t=="object"&&SC(t)===TC}function da(t,n){return t.reduce((e,r,i)=>(e[r]=n[i],e),{})}function _d(...t){let n=Wt(t),e=Zs(t),{args:r,keys:i}=ca(t);if(r.length===0)return gt([],n);let o=new V(RC(r,n,i?s=>da(i,s):at));return e?o.pipe(la(e)):o}function RC(t,n,e=at){return r=>{Tm(n,()=>{let{length:i}=t,o=new Array(i),s=i,a=i;for(let l=0;l<i;l++)Tm(n,()=>{let c=gt(t[l],n),d=!1;c.subscribe(j(r,u=>{o[l]=u,d||(d=!0,a--),a||r.next(e(o.slice()))},()=>{--s||r.complete()}))},r)},r)}}function Tm(t,n,e){t?et(e,t,n):n()}function Am(t,n,e,r,i,o,s,a){let l=[],c=0,d=0,u=!1,p=()=>{u&&!l.length&&!c&&n.complete()},h=b=>c<r?m(b):l.push(b),m=b=>{o&&n.next(b),c++;let _=!1;le(e(b,d++)).subscribe(j(n,C=>{i?.(C),o?h(C):n.next(C)},()=>{_=!0},void 0,()=>{if(_)try{for(c--;l.length&&c<r;){let C=l.shift();s?et(n,s,()=>m(C)):m(C)}p()}catch(C){n.error(C)}}))};return t.subscribe(j(n,h,()=>{u=!0,p()})),()=>{a?.()}}function ur(t,n,e=1/0){return O(n)?ur((r,i)=>te((o,s)=>n(r,o,i,s))(le(t(r,i))),e):(typeof n=="number"&&(e=n),P((r,i)=>Am(r,i,t,e)))}function oo(t=1/0){return ur(at,t)}function Nm(){return oo(1)}function ni(...t){return Nm()(gt(t,Wt(t)))}function Dd(t){return new V(n=>{le(t()).subscribe(n)})}function so(...t){let n=Zs(t),{args:e,keys:r}=ca(t),i=new V(o=>{let{length:s}=e;if(!s){o.complete();return}let a=new Array(s),l=s,c=s;for(let d=0;d<s;d++){let u=!1;le(e[d]).subscribe(j(o,p=>{u||(u=!0,c--),a[d]=p},()=>l--,void 0,()=>{(!l||!u)&&(c||o.next(r?da(r,a):a),o.complete())}))}});return n?i.pipe(la(n)):i}function Rm(t=0,n,e=pm){let r=-1;return n!=null&&(Ys(n)?e=n:r=n),new V(i=>{let o=Sm(t)?+t-e.now():t;o<0&&(o=0);let s=0;return e.schedule(function(){i.closed||(i.next(s++),0<=r?this.schedule(void 0,r):i.complete())},o)})}function fr(...t){let n=Wt(t),e=mm(t,1/0),r=t;return r.length?r.length===1?le(r[0]):oo(e)(gt(r,n)):cr}function xe(t,n){return P((e,r)=>{let i=0;e.subscribe(j(r,o=>t.call(n,o,i++)&&r.next(o)))})}function km(t){return P((n,e)=>{let r=!1,i=null,o=null,s=!1,a=()=>{if(o?.unsubscribe(),o=null,r){r=!1;let c=i;i=null,e.next(c)}s&&e.complete()},l=()=>{o=null,s&&e.complete()};n.subscribe(j(e,c=>{r=!0,i=c,o||le(t(c)).subscribe(o=j(e,a,l))},()=>{s=!0,(!r||!o||o.closed)&&e.complete()}))})}function ua(t,n=ro){return km(()=>Rm(t,n))}function ao(t){return P((n,e)=>{let r=null,i=!1,o;r=n.subscribe(j(e,void 0,void 0,s=>{o=le(t(s,ao(t)(n))),r?(r.unsubscribe(),r=null,o.subscribe(e)):i=!0})),i&&(r.unsubscribe(),r=null,o.subscribe(e))})}function Ed(t,n){return O(n)?ur(t,n,1):ur(t,1)}function lo(t,n=ro){return P((e,r)=>{let i=null,o=null,s=null,a=()=>{if(i){i.unsubscribe(),i=null;let c=o;o=null,r.next(c)}};function l(){let c=s+t,d=n.now();if(d<c){i=this.schedule(void 0,c-d),r.add(i);return}a()}e.subscribe(j(r,c=>{o=c,s=n.now(),i||(i=n.schedule(l,t),r.add(i))},()=>{a(),r.complete()},void 0,()=>{o=i=null}))})}function Om(t){return P((n,e)=>{let r=!1;n.subscribe(j(e,i=>{r=!0,e.next(i)},()=>{r||e.next(t),e.complete()}))})}function cn(t){return t<=0?()=>cr:P((n,e)=>{let r=0;n.subscribe(j(e,i=>{++r<=t&&(e.next(i),t<=r&&e.complete())}))})}function fa(t,n=at){return t=t??kC,P((e,r)=>{let i,o=!0;e.subscribe(j(r,s=>{let a=n(s);(o||!t(i,a))&&(o=!1,i=a,r.next(s))}))})}function kC(t,n){return t===n}function Fm(t=OC){return P((n,e)=>{let r=!1;n.subscribe(j(e,i=>{r=!0,e.next(i)},()=>r?e.complete():e.error(t())))})}function OC(){return new io}function ri(t){return P((n,e)=>{try{n.subscribe(e)}finally{e.add(t)}})}function FC(t,n){let e=arguments.length>=2;return r=>r.pipe(t?xe((i,o)=>t(i,o,r)):at,cn(1),e?Om(n):Fm(()=>new io))}function PC(t){return t<=0?()=>cr:P((n,e)=>{let r=[];n.subscribe(j(e,i=>{r.push(i),t<r.length&&r.shift()},()=>{for(let i of r)e.next(i);e.complete()},void 0,()=>{r=null}))})}function ha(){return P((t,n)=>{let e,r=!1;t.subscribe(j(n,i=>{let o=e;e=i,r&&n.next([o,i]),r=!0}))})}function co(t={}){let{connector:n=()=>new w,resetOnError:e=!0,resetOnComplete:r=!0,resetOnRefCountZero:i=!0}=t;return o=>{let s,a,l,c=0,d=!1,u=!1,p=()=>{a?.unsubscribe(),a=void 0},h=()=>{p(),s=l=void 0,d=u=!1},m=()=>{let b=s;h(),b?.unsubscribe()};return P((b,_)=>{c++,!u&&!d&&p();let C=l=l??n();_.add(()=>{c--,c===0&&!u&&!d&&(a=Cd(m,i))}),C.subscribe(_),!s&&c>0&&(s=new ln({next:Q=>C.next(Q),error:Q=>{u=!0,p(),a=Cd(h,e,Q),C.error(Q)},complete:()=>{d=!0,p(),a=Cd(h,r),C.complete()}}),le(b).subscribe(s))})(o)}}function Cd(t,n,...e){if(n===!0){t();return}if(n===!1)return;let r=new ln({next:()=>{r.unsubscribe(),t()}});return le(n(...e)).subscribe(r)}function pa(t,n,e){let r,i=!1;return t&&typeof t=="object"?{bufferSize:r=1/0,windowTime:n=1/0,refCount:i=!1,scheduler:e}=t:r=t??1/0,co({connector:()=>new zs(r,n,e),resetOnError:!0,resetOnComplete:!1,resetOnRefCountZero:i})}function uo(t){return xe((n,e)=>t<=e)}function dn(...t){let n=Wt(t);return P((e,r)=>{(n?ni(t,e,n):ni(t,e)).subscribe(r)})}function hr(t,n){return P((e,r)=>{let i=null,o=0,s=!1,a=()=>s&&!i&&r.complete();e.subscribe(j(r,l=>{i?.unsubscribe();let c=0,d=o++;le(t(l,d)).subscribe(i=j(r,u=>r.next(n?n(l,u,d,c++):u),()=>{i=null,a()}))},()=>{s=!0,a()}))})}function Fe(t){return P((n,e)=>{le(t).subscribe(j(e,()=>e.complete(),eo)),!e.closed&&n.subscribe(e)})}function wd(t,n=!1){return P((e,r)=>{let i=0;e.subscribe(j(r,o=>{let s=t(o,i++);(s||n)&&r.next(o),!s&&r.complete()}))})}function Tn(t,n,e){let r=O(t)||n||e?{next:t,error:n,complete:e}:t;return r?P((i,o)=>{var s;(s=r.subscribe)===null||s===void 0||s.call(r);let a=!0;i.subscribe(j(o,l=>{var c;(c=r.next)===null||c===void 0||c.call(r,l),o.next(l)},()=>{var l;a=!1,(l=r.complete)===null||l===void 0||l.call(r),o.complete()},l=>{var c;a=!1,(c=r.error)===null||c===void 0||c.call(r,l),o.error(l)},()=>{var l,c;a&&((l=r.unsubscribe)===null||l===void 0||l.call(r)),(c=r.finalize)===null||c===void 0||c.call(r)}))}):at}var Id;function ma(){return Id}function Gt(t){let n=Id;return Id=t,n}var Pm=Symbol("NotFound");function ii(t){return t===Pm||t?.name==="\u0275NotFound"}function xd(t,n,e){let r=Object.create(LC);r.source=t,r.computation=n,e!=null&&(r.equal=e);let o=()=>{if(rr(r),xn(r),r.value===zt)throw r.error;return r.value};return o[Ee]=r,Ki(r),o}function Lm(t,n){rr(t),ir(t,n),Yr(t)}function Vm(t,n){if(rr(t),t.value===zt)throw t.error;Vs(t,n),Yr(t)}var LC=W(D({},In),{value:tr,dirty:!0,error:null,equal:Qi,kind:"linkedSignal",producerMustRecompute(t){return t.value===tr||t.value===nr},producerRecomputeValue(t){if(t.value===nr)throw new Error("");let n=t.value;t.value=nr;let e=an(t),r,i=!1;try{let o=t.source(),s=n!==tr&&n!==zt,a=s?{source:t.sourceValue,value:n}:void 0;r=t.computation(o,a),t.sourceValue=o,x(null),i=s&&r!==zt&&t.equal(n,r)}catch(o){r=zt,t.error=o}finally{Mn(t,e)}if(i){t.value=n;return}t.value=r,t.version++}});function jm(t){let n=x(null);try{return t()}finally{x(n)}}var Ea="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",y=class extends Error{code;constructor(n,e){super(fn(n,e)),this.code=n}};function VC(t){return`NG0${Math.abs(t)}`}function fn(t,n){return`${VC(t)}${n?": "+n:""}`}var Ae=globalThis;function ne(t){for(let n in t)if(t[n]===ne)return n;throw Error("")}function zm(t,n){for(let e in n)n.hasOwnProperty(e)&&!t.hasOwnProperty(e)&&(t[e]=n[e])}function yo(t){if(typeof t=="string")return t;if(Array.isArray(t))return`[${t.map(yo).join(", ")}]`;if(t==null)return""+t;let n=t.overriddenName||t.name;if(n)return`${n}`;let e=t.toString();if(e==null)return""+e;let r=e.indexOf(`
`);return r>=0?e.slice(0,r):e}function Ca(t,n){return t?n?`${t} ${n}`:t:n||""}var jC=ne({__forward_ref__:ne});function vt(t){return t.__forward_ref__=vt,t}function Le(t){return jd(t)?t():t}function jd(t){return typeof t=="function"&&t.hasOwnProperty(jC)&&t.__forward_ref__===vt}function v(t){return{token:t.token,providedIn:t.providedIn||null,factory:t.factory,value:void 0}}function R(t){return{providers:t.providers||[],imports:t.imports||[]}}function bo(t){return HC(t,wa)}function BC(t){return bo(t)!==null}function HC(t,n){return t.hasOwnProperty(n)&&t[n]||null}function UC(t){let n=t?.[wa]??null;return n||null}function Sd(t){return t&&t.hasOwnProperty(va)?t[va]:null}var wa=ne({\u0275prov:ne}),va=ne({\u0275inj:ne}),g=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(n,e){this._desc=n,this.\u0275prov=void 0,typeof e=="number"?this.__NG_ELEMENT_ID__=e:e!==void 0&&(this.\u0275prov=v({token:this,providedIn:e.providedIn||"root",factory:e.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function Bd(t){return t&&!!t.\u0275providers}var Hd=ne({\u0275cmp:ne}),Ud=ne({\u0275dir:ne}),$d=ne({\u0275pipe:ne}),zd=ne({\u0275mod:ne}),ho=ne({\u0275fac:ne}),yr=ne({__NG_ELEMENT_ID__:ne}),Bm=ne({__NG_ENV_ID__:ne});function Wd(t){return Ia(t,"@NgModule"),t[zd]||null}function Yt(t){return Ia(t,"@Component"),t[Hd]||null}function Gd(t){return Ia(t,"@Directive"),t[Ud]||null}function Wm(t){return Ia(t,"@Pipe"),t[$d]||null}function Ia(t,n){if(t==null)throw new y(-919,!1)}function hn(t){return typeof t=="string"?t:t==null?"":String(t)}var Gm=ne({ngErrorCode:ne}),$C=ne({ngErrorMessage:ne}),zC=ne({ngTokenPath:ne});function qd(t,n){return qm("",-200,n)}function xa(t,n){throw new y(-201,!1)}function qm(t,n,e){let r=new y(n,t);return r[Gm]=n,r[$C]=t,e&&(r[zC]=e),r}function WC(t){return t[Gm]}var Td;function Ym(){return Td}function qe(t){let n=Td;return Td=t,n}function Yd(t,n,e){let r=bo(t);if(r&&r.providedIn=="root")return r.value===void 0?r.value=r.factory():r.value;if(e&8)return null;if(n!==void 0)return n;xa(t,"")}var GC={},pr=GC,qC="__NG_DI_FLAG__",Ad=class{injector;constructor(n){this.injector=n}retrieve(n,e){let r=mr(e)||0;try{return this.injector.get(n,r&8?null:pr,r)}catch(i){if(ii(i))return i;throw i}}};function YC(t,n=0){let e=ma();if(e===void 0)throw new y(-203,!1);if(e===null)return Yd(t,void 0,n);{let r=ZC(n),i=e.retrieve(t,r);if(ii(i)){if(r.optional)return null;throw i}return i}}function E(t,n=0){return(Ym()||YC)(Le(t),n)}function f(t,n){return E(t,mr(n))}function mr(t){return typeof t>"u"||typeof t=="number"?t:0|(t.optional&&8)|(t.host&&1)|(t.self&&2)|(t.skipSelf&&4)}function ZC(t){return{optional:!!(t&8),host:!!(t&1),self:!!(t&2),skipSelf:!!(t&4)}}function Nd(t){let n=[];for(let e=0;e<t.length;e++){let r=Le(t[e]);if(Array.isArray(r)){if(r.length===0)throw new y(900,!1);let i,o=0;for(let s=0;s<r.length;s++){let a=r[s],l=KC(a);typeof l=="number"?l===-1?i=a.token:o|=l:i=a}n.push(E(i,o))}else n.push(E(r))}return n}function KC(t){return t[qC]}function An(t,n){let e=t.hasOwnProperty(ho);return e?t[ho]:null}function Zm(t,n,e){if(t.length!==n.length)return!1;for(let r=0;r<t.length;r++){let i=t[r],o=n[r];if(e&&(i=e(i),o=e(o)),o!==i)return!1}return!0}function Km(t){return t.flat(Number.POSITIVE_INFINITY)}function Ma(t,n){t.forEach(e=>Array.isArray(e)?Ma(e,n):n(e))}function Zd(t,n,e){n>=t.length?t.push(e):t.splice(n,0,e)}function _o(t,n){return n>=t.length-1?t.pop():t.splice(n,1)[0]}function Qm(t,n){let e=[];for(let r=0;r<t;r++)e.push(n);return e}function Xm(t,n,e,r){let i=t.length;if(i==n)t.push(e,r);else if(i===1)t.push(r,t[0]),t[0]=e;else{for(i--,t.push(t[i-1],t[i]);i>n;){let o=i-2;t[i]=t[o],i--}t[n]=e,t[n+1]=r}}function Sa(t,n,e){let r=si(t,n);return r>=0?t[r|1]=e:(r=~r,Xm(t,r,n,e)),r}function Ta(t,n){let e=si(t,n);if(e>=0)return t[e|1]}function si(t,n){return QC(t,n,1)}function QC(t,n,e){let r=0,i=t.length>>e;for(;i!==r;){let o=r+(i-r>>1),s=t[o<<e];if(n===s)return o<<e;s>n?i=o:r=o+1}return~(i<<e)}var kn={},ze=[],ai=new g(""),Kd=new g("",-1),Qd=new g(""),po=class{get(n,e=pr){if(e===pr){let i=qm("",-201);throw i.name="\u0275NotFound",i}return e}};function li(t){return{\u0275providers:t}}function Jm(...t){return{\u0275providers:Xd(!0,t),\u0275fromNgModule:!0}}function Xd(t,...n){let e=[],r=new Set,i,o=s=>{e.push(s)};return Ma(n,s=>{let a=s;ya(a,o,[],r)&&(i||=[],i.push(a))}),i!==void 0&&eg(i,o),e}function eg(t,n){for(let e=0;e<t.length;e++){let{ngModule:r,providers:i}=t[e];Jd(i,o=>{n(o,r)})}}function ya(t,n,e,r){if(t=Le(t),!t)return!1;let i=null,o=Sd(t),s=!o&&Yt(t);if(!o&&!s){let l=t.ngModule;if(o=Sd(l),o)i=l;else return!1}else{if(s&&!s.standalone)return!1;i=t}let a=r.has(i);if(s){if(a)return!1;if(r.add(i),s.dependencies){let l=typeof s.dependencies=="function"?s.dependencies():s.dependencies;for(let c of l)ya(c,n,e,r)}}else if(o){if(o.imports!=null&&!a){r.add(i);let c;Ma(o.imports,d=>{ya(d,n,e,r)&&(c||=[],c.push(d))}),c!==void 0&&eg(c,n)}if(!a){let c=An(i)||(()=>new i);n({provide:i,useFactory:c,deps:ze},i),n({provide:Qd,useValue:i,multi:!0},i),n({provide:ai,useValue:()=>E(i),multi:!0},i)}let l=o.providers;if(l!=null&&!a){let c=t;Jd(l,d=>{n(d,c)})}}else return!1;return i!==t&&t.providers!==void 0}function Jd(t,n){for(let e of t)Bd(e)&&(e=e.\u0275providers),Array.isArray(e)?Jd(e,n):n(e)}var XC=ne({provide:String,useValue:ne});function tg(t){return t!==null&&typeof t=="object"&&XC in t}function JC(t){return!!(t&&t.useExisting)}function ew(t){return!!(t&&t.useFactory)}function gr(t){return typeof t=="function"}function ng(t){return!!t.useClass}var Do=new g(""),ga={},Hm={},Md;function ci(){return Md===void 0&&(Md=new po),Md}var Ce=class{},vr=class extends Ce{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(n,e,r,i){super(),this.parent=e,this.source=r,this.scopes=i,kd(n,s=>this.processProvider(s)),this.records.set(Kd,oi(void 0,this)),i.has("environment")&&this.records.set(Ce,oi(void 0,this));let o=this.records.get(Do);o!=null&&typeof o.value=="string"&&this.scopes.add(o.value),this.injectorDefTypes=new Set(this.get(Qd,ze,{self:!0}))}retrieve(n,e){let r=mr(e)||0;try{return this.get(n,pr,r)}catch(i){if(ii(i))return i;throw i}}destroy(){fo(this),this._destroyed=!0;let n=x(null);try{for(let r of this._ngOnDestroyHooks)r.ngOnDestroy();let e=this._onDestroyHooks;this._onDestroyHooks=[];for(let r of e)r()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),x(n)}}onDestroy(n){return fo(this),this._onDestroyHooks.push(n),()=>this.removeOnDestroy(n)}runInContext(n){fo(this);let e=Gt(this),r=qe(void 0),i;try{return n()}finally{Gt(e),qe(r)}}get(n,e=pr,r){if(fo(this),n.hasOwnProperty(Bm))return n[Bm](this);let i=mr(r),o,s=Gt(this),a=qe(void 0);try{if(!(i&4)){let c=this.records.get(n);if(c===void 0){let d=ow(n)&&bo(n);d&&this.injectableDefInScope(d)?c=oi(Rd(n),ga):c=null,this.records.set(n,c)}if(c!=null)return this.hydrate(n,c,i)}let l=i&2?ci():this.parent;return e=i&8&&e===pr?null:e,l.get(n,e)}catch(l){let c=WC(l);throw c===-200||c===-201?new y(c,null):l}finally{qe(a),Gt(s)}}resolveInjectorInitializers(){let n=x(null),e=Gt(this),r=qe(void 0),i;try{let o=this.get(ai,ze,{self:!0});for(let s of o)s()}finally{Gt(e),qe(r),x(n)}}toString(){return"R3Injector[...]"}processProvider(n){n=Le(n);let e=gr(n)?n:Le(n&&n.provide),r=nw(n);if(!gr(n)&&n.multi===!0){let i=this.records.get(e);i||(i=oi(void 0,ga,!0),i.factory=()=>Nd(i.multi),this.records.set(e,i)),e=n,i.multi.push(n)}this.records.set(e,r)}hydrate(n,e,r){let i=x(null);try{if(e.value===Hm)throw qd("");return e.value===ga&&(e.value=Hm,e.value=e.factory(void 0,r)),typeof e.value=="object"&&e.value&&iw(e.value)&&this._ngOnDestroyHooks.add(e.value),e.value}finally{x(i)}}injectableDefInScope(n){if(!n.providedIn)return!1;let e=Le(n.providedIn);return typeof e=="string"?e==="any"||this.scopes.has(e):this.injectorDefTypes.has(e)}removeOnDestroy(n){let e=this._onDestroyHooks.indexOf(n);e!==-1&&this._onDestroyHooks.splice(e,1)}};function Rd(t){let n=bo(t),e=n!==null?n.factory:An(t);if(e!==null)return e;if(t instanceof g)throw new y(-204,!1);if(t instanceof Function)return tw(t);throw new y(-204,!1)}function tw(t){if(t.length>0)throw new y(-204,!1);let e=UC(t);return e!==null?()=>e.factory(t):()=>new t}function nw(t){if(tg(t))return oi(void 0,t.useValue);{let n=eu(t);return oi(n,ga)}}function eu(t,n,e){let r;if(gr(t)){let i=Le(t);return An(i)||Rd(i)}else if(tg(t))r=()=>Le(t.useValue);else if(ew(t))r=()=>t.useFactory(...Nd(t.deps||[]));else if(JC(t))r=(i,o)=>E(Le(t.useExisting),o!==void 0&&o&8?8:void 0);else{let i=Le(t&&(t.useClass||t.provide));if(rw(t))r=()=>new i(...Nd(t.deps));else return An(i)||Rd(i)}return r}function fo(t){if(t.destroyed)throw new y(-205,!1)}function oi(t,n,e=!1){return{factory:t,value:n,multi:e?[]:void 0}}function rw(t){return!!t.deps}function iw(t){return t!==null&&typeof t=="object"&&typeof t.ngOnDestroy=="function"}function ow(t){return typeof t=="function"||typeof t=="object"&&t.ngMetadataName==="InjectionToken"}function kd(t,n){for(let e of t)Array.isArray(e)?kd(e,n):e&&Bd(e)?kd(e.\u0275providers,n):n(e)}function di(t,n){let e;t instanceof vr?(fo(t),e=t):e=new Ad(t);let r,i=Gt(e),o=qe(void 0);try{return n()}finally{Gt(i),qe(o)}}function tu(){return Ym()!==void 0||ma()!=null}var Nt=0,M=1,N=2,Te=3,yt=4,Ze=5,br=6,ui=7,we=8,pn=9,Rt=10,se=11,fi=12,nu=13,_r=14,Ke=15,On=16,Dr=17,Zt=18,mn=19,ru=20,un=21,Aa=22,Nn=23,lt=24,Er=25,Fn=26,ue=27,rg=1,iu=6,Pn=7,Eo=8,Cr=9,ye=10;function gn(t){return Array.isArray(t)&&typeof t[rg]=="object"}function kt(t){return Array.isArray(t)&&t[rg]===!0}function ou(t){return(t.flags&4)!==0}function vn(t){return t.componentOffset>-1}function hi(t){return(t.flags&1)===1}function Kt(t){return!!t.template}function pi(t){return(t[N]&512)!==0}function wr(t){return(t[N]&256)===256}var su="svg",ig="math";function bt(t){for(;Array.isArray(t);)t=t[Nt];return t}function au(t,n){return bt(n[t])}function Ot(t,n){return bt(n[t.index])}function Na(t,n){return t.data[n]}function Ra(t,n){return t[n]}function lu(t,n,e,r){e>=t.data.length&&(t.data[e]=null,t.blueprint[e]=null),n[e]=r}function _t(t,n){let e=n[t];return gn(e)?e:e[Nt]}function og(t){return(t[N]&4)===4}function ka(t){return(t[N]&128)===128}function sg(t){return kt(t[Te])}function ct(t,n){return n==null?null:t[n]}function cu(t){t[Dr]=0}function du(t){t[N]&1024||(t[N]|=1024,ka(t)&&Ir(t))}function ag(t,n){for(;t>0;)n=n[_r],t--;return n}function Co(t){return!!(t[N]&9216||t[lt]?.dirty)}function Oa(t){t[Rt].changeDetectionScheduler?.notify(8),t[N]&64&&(t[N]|=1024),Co(t)&&Ir(t)}function Ir(t){t[Rt].changeDetectionScheduler?.notify(0);let n=Rn(t);for(;n!==null&&!(n[N]&8192||(n[N]|=8192,!ka(n)));)n=Rn(n)}function uu(t,n){if(wr(t))throw new y(911,!1);t[un]===null&&(t[un]=[]),t[un].push(n)}function lg(t,n){if(t[un]===null)return;let e=t[un].indexOf(n);e!==-1&&t[un].splice(e,1)}function Rn(t){let n=t[Te];return kt(n)?n[Te]:n}function fu(t){return t[ui]??=[]}function hu(t){return t.cleanup??=[]}function cg(t,n,e,r){let i=fu(n);i.push(e),t.firstCreatePass&&hu(t).push(r,i.length-1)}var L={lFrame:_g(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var Od=!1;function dg(){return L.lFrame.elementDepthCount}function ug(){L.lFrame.elementDepthCount++}function pu(){L.lFrame.elementDepthCount--}function Fa(){return L.bindingsEnabled}function mu(){return L.skipHydrationRootTNode!==null}function gu(t){return L.skipHydrationRootTNode===t}function vu(){L.skipHydrationRootTNode=null}function I(){return L.lFrame.lView}function ce(){return L.lFrame.tView}function mi(t){return L.lFrame.contextLView=t,t[we]}function gi(t){return L.lFrame.contextLView=null,t}function Ne(){let t=yu();for(;t!==null&&t.type===64;)t=t.parent;return t}function yu(){return L.lFrame.currentTNode}function fg(){let t=L.lFrame,n=t.currentTNode;return t.isParent?n:n.parent}function vi(t,n){let e=L.lFrame;e.currentTNode=t,e.isParent=n}function bu(){return L.lFrame.isParent}function _u(){L.lFrame.isParent=!1}function hg(){return L.lFrame.contextLView}function Du(){return Od}function mo(t){let n=Od;return Od=t,n}function xr(){let t=L.lFrame,n=t.bindingRootIndex;return n===-1&&(n=t.bindingRootIndex=t.tView.bindingStartIndex),n}function Eu(){return L.lFrame.bindingIndex}function pg(t){return L.lFrame.bindingIndex=t}function Ln(){return L.lFrame.bindingIndex++}function wo(t){let n=L.lFrame,e=n.bindingIndex;return n.bindingIndex=n.bindingIndex+t,e}function mg(){return L.lFrame.inI18n}function gg(t,n){let e=L.lFrame;e.bindingIndex=e.bindingRootIndex=t,Pa(n)}function vg(){return L.lFrame.currentDirectiveIndex}function Pa(t){L.lFrame.currentDirectiveIndex=t}function yg(t){let n=L.lFrame.currentDirectiveIndex;return n===-1?null:t[n]}function La(){return L.lFrame.currentQueryIndex}function Io(t){L.lFrame.currentQueryIndex=t}function sw(t){let n=t[M];return n.type===2?n.declTNode:n.type===1?t[Ze]:null}function Cu(t,n,e){if(e&4){let i=n,o=t;for(;i=i.parent,i===null&&!(e&1);)if(i=sw(o),i===null||(o=o[_r],i.type&10))break;if(i===null)return!1;n=i,t=o}let r=L.lFrame=bg();return r.currentTNode=n,r.lView=t,!0}function Va(t){let n=bg(),e=t[M];L.lFrame=n,n.currentTNode=e.firstChild,n.lView=t,n.tView=e,n.contextLView=t,n.bindingIndex=e.bindingStartIndex,n.inI18n=!1}function bg(){let t=L.lFrame,n=t===null?null:t.child;return n===null?_g(t):n}function _g(t){let n={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:t,child:null,inI18n:!1};return t!==null&&(t.child=n),n}function Dg(){let t=L.lFrame;return L.lFrame=t.parent,t.currentTNode=null,t.lView=null,t}var wu=Dg;function ja(){let t=Dg();t.isParent=!0,t.tView=null,t.selectedIndex=-1,t.contextLView=null,t.elementDepthCount=0,t.currentDirectiveIndex=-1,t.currentNamespace=null,t.bindingRootIndex=-1,t.bindingIndex=-1,t.currentQueryIndex=0}function Eg(t){return(L.lFrame.contextLView=ag(t,L.lFrame.contextLView))[we]}function Ft(){return L.lFrame.selectedIndex}function Vn(t){L.lFrame.selectedIndex=t}function xo(){let t=L.lFrame;return Na(t.tView,t.selectedIndex)}function Ba(){L.lFrame.currentNamespace=su}function Cg(){aw()}function aw(){L.lFrame.currentNamespace=null}function wg(){return L.lFrame.currentNamespace}var Ig=!0;function Ha(){return Ig}function Mo(t){Ig=t}function Fd(t,n=null,e=null,r){let i=Iu(t,n,e,r);return i.resolveInjectorInitializers(),i}function Iu(t,n=null,e=null,r,i=new Set){let o=[e||ze,Jm(t)],s;return new vr(o,n||ci(),s||null,i)}var B=class t{static THROW_IF_NOT_FOUND=pr;static NULL=new po;static create(n,e){if(Array.isArray(n))return Fd({name:""},e,n,"");{let r=n.name??"";return Fd({name:r},n.parent,n.providers,r)}}static \u0275prov=v({token:t,providedIn:"any",factory:()=>E(Kd)});static __NG_ELEMENT_ID__=-1},S=new g(""),dt=(()=>{class t{static __NG_ELEMENT_ID__=lw;static __NG_ENV_ID__=e=>e}return t})(),ba=class extends dt{_lView;constructor(n){super(),this._lView=n}get destroyed(){return wr(this._lView)}onDestroy(n){let e=this._lView;return uu(e,n),()=>lg(e,n)}};function lw(){return new ba(I())}var xg=!1,Mg=new g(""),Mr=(()=>{class t{taskId=0;pendingTasks=new Set;destroyed=!1;pendingTask=new lr(!1);debugTaskTracker=f(Mg,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new V(e=>{e.next(!1),e.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let e=this.taskId++;return this.pendingTasks.add(e),this.debugTaskTracker?.add(e),e}has(e){return this.pendingTasks.has(e)}remove(e){this.pendingTasks.delete(e),this.debugTaskTracker?.remove(e),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static \u0275prov=v({token:t,providedIn:"root",factory:()=>new t})}return t})(),Pd=class extends w{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(n=!1){super(),this.__isAsync=n,tu()&&(this.destroyRef=f(dt,{optional:!0})??void 0,this.pendingTasks=f(Mr,{optional:!0})??void 0)}emit(n){let e=x(null);try{super.next(n)}finally{x(e)}}subscribe(n,e,r){let i=n,o=e||(()=>null),s=r;if(n&&typeof n=="object"){let l=n;i=l.next?.bind(l),o=l.error?.bind(l),s=l.complete?.bind(l)}this.__isAsync&&(o=this.wrapInTimeout(o),i&&(i=this.wrapInTimeout(i)),s&&(s=this.wrapInTimeout(s)));let a=super.subscribe({next:i,error:o,complete:s});return n instanceof ee&&n.add(a),a}wrapInTimeout(n){return e=>{let r=this.pendingTasks?.add();setTimeout(()=>{try{n(e)}finally{r!==void 0&&this.pendingTasks?.remove(r)}})}}},Y=Pd;function _a(...t){}function xu(t){let n,e;function r(){t=_a;try{e!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e),n!==void 0&&clearTimeout(n)}catch{}}return n=setTimeout(()=>{t(),r()}),typeof requestAnimationFrame=="function"&&(e=requestAnimationFrame(()=>{t(),r()})),()=>r()}function Sg(t){return queueMicrotask(()=>t()),()=>{t=_a}}var Mu="isAngularZone",go=Mu+"_ID",cw=0,A=class t{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new Y(!1);onMicrotaskEmpty=new Y(!1);onStable=new Y(!1);onError=new Y(!1);constructor(n){let{enableLongStackTrace:e=!1,shouldCoalesceEventChangeDetection:r=!1,shouldCoalesceRunChangeDetection:i=!1,scheduleInRootZone:o=xg}=n;if(typeof Zone>"u")throw new y(908,!1);Zone.assertZonePatched();let s=this;s._nesting=0,s._outer=s._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(s._inner=s._inner.fork(new Zone.TaskTrackingZoneSpec)),e&&Zone.longStackTraceZoneSpec&&(s._inner=s._inner.fork(Zone.longStackTraceZoneSpec)),s.shouldCoalesceEventChangeDetection=!i&&r,s.shouldCoalesceRunChangeDetection=i,s.callbackScheduled=!1,s.scheduleInRootZone=o,fw(s)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(Mu)===!0}static assertInAngularZone(){if(!t.isInAngularZone())throw new y(909,!1)}static assertNotInAngularZone(){if(t.isInAngularZone())throw new y(909,!1)}run(n,e,r){return this._inner.run(n,e,r)}runTask(n,e,r,i){let o=this._inner,s=o.scheduleEventTask("NgZoneEvent: "+i,n,dw,_a,_a);try{return o.runTask(s,e,r)}finally{o.cancelTask(s)}}runGuarded(n,e,r){return this._inner.runGuarded(n,e,r)}runOutsideAngular(n){return this._outer.run(n)}},dw={};function Su(t){if(t._nesting==0&&!t.hasPendingMicrotasks&&!t.isStable)try{t._nesting++,t.onMicrotaskEmpty.emit(null)}finally{if(t._nesting--,!t.hasPendingMicrotasks)try{t.runOutsideAngular(()=>t.onStable.emit(null))}finally{t.isStable=!0}}}function uw(t){if(t.isCheckStableRunning||t.callbackScheduled)return;t.callbackScheduled=!0;function n(){xu(()=>{t.callbackScheduled=!1,Ld(t),t.isCheckStableRunning=!0,Su(t),t.isCheckStableRunning=!1})}t.scheduleInRootZone?Zone.root.run(()=>{n()}):t._outer.run(()=>{n()}),Ld(t)}function fw(t){let n=()=>{uw(t)},e=cw++;t._inner=t._inner.fork({name:"angular",properties:{[Mu]:!0,[go]:e,[go+e]:!0},onInvokeTask:(r,i,o,s,a,l)=>{if(hw(l))return r.invokeTask(o,s,a,l);try{return Um(t),r.invokeTask(o,s,a,l)}finally{(t.shouldCoalesceEventChangeDetection&&s.type==="eventTask"||t.shouldCoalesceRunChangeDetection)&&n(),$m(t)}},onInvoke:(r,i,o,s,a,l,c)=>{try{return Um(t),r.invoke(o,s,a,l,c)}finally{t.shouldCoalesceRunChangeDetection&&!t.callbackScheduled&&!pw(l)&&n(),$m(t)}},onHasTask:(r,i,o,s)=>{r.hasTask(o,s),i===o&&(s.change=="microTask"?(t._hasPendingMicrotasks=s.microTask,Ld(t),Su(t)):s.change=="macroTask"&&(t.hasPendingMacrotasks=s.macroTask))},onHandleError:(r,i,o,s)=>(r.handleError(o,s),t.runOutsideAngular(()=>t.onError.emit(s)),!1)})}function Ld(t){t._hasPendingMicrotasks||(t.shouldCoalesceEventChangeDetection||t.shouldCoalesceRunChangeDetection)&&t.callbackScheduled===!0?t.hasPendingMicrotasks=!0:t.hasPendingMicrotasks=!1}function Um(t){t._nesting++,t.isStable&&(t.isStable=!1,t.onUnstable.emit(null))}function $m(t){t._nesting--,Su(t)}var vo=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new Y;onMicrotaskEmpty=new Y;onStable=new Y;onError=new Y;run(n,e,r){return n.apply(e,r)}runGuarded(n,e,r){return n.apply(e,r)}runOutsideAngular(n){return n()}runTask(n,e,r,i){return n.apply(e,r)}};function hw(t){return Tg(t,"__ignore_ng_zone__")}function pw(t){return Tg(t,"__scheduler_tick__")}function Tg(t,n){return!Array.isArray(t)||t.length!==1?!1:t[0]?.data?.[n]===!0}var Ye=class{_console=console;handleError(n){this._console.error("ERROR",n)}},jn=new g("",{factory:()=>{let t=f(A),n=f(Ce),e;return r=>{t.runOutsideAngular(()=>{n.destroyed&&!e?setTimeout(()=>{throw r}):(e??=n.get(Ye),e.handleError(r))})}}}),Ag={provide:ai,useValue:()=>{let t=f(Ye,{optional:!0})},multi:!0};function be(t,n){let[e,r,i]=ld(t,n?.equal),o=e,s=o[Ee];return o.set=r,o.update=i,o.asReadonly=Ua.bind(o),o}function Ua(){let t=this[Ee];if(t.readonlyFn===void 0){let n=()=>this();n[Ee]=t,t.readonlyFn=n}return t.readonlyFn}var yi=(()=>{class t{view;node;constructor(e,r){this.view=e,this.node=r}static __NG_ELEMENT_ID__=mw}return t})();function mw(){return new yi(I(),Ne())}var qt=class{},So=new g("",{factory:()=>!0});var Tu=new g(""),bi=(()=>{class t{internalPendingTasks=f(Mr);scheduler=f(qt);errorHandler=f(jn);add(){let e=this.internalPendingTasks.add();return()=>{this.internalPendingTasks.has(e)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(e))}}run(e){let r=this.add();e().catch(this.errorHandler).finally(r)}static \u0275prov=v({token:t,providedIn:"root",factory:()=>new t})}return t})(),$a=(()=>{class t{static \u0275prov=v({token:t,providedIn:"root",factory:()=>new Vd})}return t})(),Vd=class{dirtyEffectCount=0;queues=new Map;add(n){this.enqueue(n),this.schedule(n)}schedule(n){n.dirty&&this.dirtyEffectCount++}remove(n){let e=n.zone,r=this.queues.get(e);r.has(n)&&(r.delete(n),n.dirty&&this.dirtyEffectCount--)}enqueue(n){let e=n.zone;this.queues.has(e)||this.queues.set(e,new Set);let r=this.queues.get(e);r.has(n)||r.add(n)}flush(){for(;this.dirtyEffectCount>0;){let n=!1;for(let[e,r]of this.queues)e===null?n||=this.flushQueue(r):n||=e.run(()=>this.flushQueue(r));n||(this.dirtyEffectCount=0)}}flushQueue(n){let e=!1;for(let r of n)r.dirty&&(this.dirtyEffectCount--,e=!0,r.run());return e}},Da=class{[Ee];constructor(n){this[Ee]=n}destroy(){this[Ee].destroy()}};function Sr(t,n){let e=n?.injector??f(B),r=n?.manualCleanup!==!0?e.get(dt):null,i,o=e.get(yi,null,{optional:!0}),s=e.get(qt);return o!==null?(i=yw(o.view,s,t),r instanceof ba&&r._lView===o.view&&(r=null)):i=bw(t,e.get($a),s),i.injector=e,r!==null&&(i.onDestroyFns=[r.onDestroy(()=>i.destroy())]),new Da(i)}var Ng=W(D({},cd),{cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let t=mo(!1);try{dd(this)}finally{mo(t)}},cleanup(){if(!this.cleanupFns?.length)return;let t=x(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],x(t)}}}),gw=W(D({},Ng),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(Sn(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.scheduler.remove(this)}}),vw=W(D({},Ng),{consumerMarkedDirty(){this.view[N]|=8192,Ir(this.view),this.notifier.notify(13)},destroy(){if(Sn(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.view[Nn]?.delete(this)}});function yw(t,n,e){let r=Object.create(vw);return r.view=t,r.zone=typeof Zone<"u"?Zone.current:null,r.notifier=n,r.fn=Rg(r,e),t[Nn]??=new Set,t[Nn].add(r),r.consumerMarkedDirty(r),r}function bw(t,n,e){let r=Object.create(gw);return r.fn=Rg(r,t),r.scheduler=n,r.notifier=e,r.zone=typeof Zone<"u"?Zone.current:null,r.scheduler.add(r),r.notifier.notify(12),r}function Rg(t,n){return()=>{n(e=>(t.cleanupFns??=[]).push(e))}}function jo(t){return{toString:t}.toString()}function Mw(t){return typeof t=="function"}function uv(t,n,e,r){n!==null?n.applyValueToInputSignal(n,r):t[e]=r}var Ja=class{previousValue;currentValue;firstChange;constructor(n,e,r){this.previousValue=n,this.currentValue=e,this.firstChange=r}isFirstChange(){return this.firstChange}},ft=(()=>{let t=()=>fv;return t.ngInherit=!0,t})();function fv(t){return t.type.prototype.ngOnChanges&&(t.setInput=Tw),Sw}function Sw(){let t=pv(this),n=t?.current;if(n){let e=t.previous;if(e===kn)t.previous=n;else for(let r in n)e[r]=n[r];t.current=null,this.ngOnChanges(n)}}function Tw(t,n,e,r,i){let o=this.declaredInputs[r],s=pv(t)||Aw(t,{previous:kn,current:null}),a=s.current||(s.current={}),l=s.previous,c=l[o];a[o]=new Ja(c&&c.currentValue,e,l===kn),uv(t,n,i,e)}var hv="__ngSimpleChanges__";function pv(t){return t[hv]||null}function Aw(t,n){return t[hv]=n}var kg=[];var re=function(t,n=null,e){for(let r=0;r<kg.length;r++){let i=kg[r];i(t,n,e)}},Z=(function(t){return t[t.TemplateCreateStart=0]="TemplateCreateStart",t[t.TemplateCreateEnd=1]="TemplateCreateEnd",t[t.TemplateUpdateStart=2]="TemplateUpdateStart",t[t.TemplateUpdateEnd=3]="TemplateUpdateEnd",t[t.LifecycleHookStart=4]="LifecycleHookStart",t[t.LifecycleHookEnd=5]="LifecycleHookEnd",t[t.OutputStart=6]="OutputStart",t[t.OutputEnd=7]="OutputEnd",t[t.BootstrapApplicationStart=8]="BootstrapApplicationStart",t[t.BootstrapApplicationEnd=9]="BootstrapApplicationEnd",t[t.BootstrapComponentStart=10]="BootstrapComponentStart",t[t.BootstrapComponentEnd=11]="BootstrapComponentEnd",t[t.ChangeDetectionStart=12]="ChangeDetectionStart",t[t.ChangeDetectionEnd=13]="ChangeDetectionEnd",t[t.ChangeDetectionSyncStart=14]="ChangeDetectionSyncStart",t[t.ChangeDetectionSyncEnd=15]="ChangeDetectionSyncEnd",t[t.AfterRenderHooksStart=16]="AfterRenderHooksStart",t[t.AfterRenderHooksEnd=17]="AfterRenderHooksEnd",t[t.ComponentStart=18]="ComponentStart",t[t.ComponentEnd=19]="ComponentEnd",t[t.DeferBlockStateStart=20]="DeferBlockStateStart",t[t.DeferBlockStateEnd=21]="DeferBlockStateEnd",t[t.DynamicComponentStart=22]="DynamicComponentStart",t[t.DynamicComponentEnd=23]="DynamicComponentEnd",t[t.HostBindingsUpdateStart=24]="HostBindingsUpdateStart",t[t.HostBindingsUpdateEnd=25]="HostBindingsUpdateEnd",t})(Z||{});function Nw(t,n,e){let{ngOnChanges:r,ngOnInit:i,ngDoCheck:o}=n.type.prototype;if(r){let s=fv(n);(e.preOrderHooks??=[]).push(t,s),(e.preOrderCheckHooks??=[]).push(t,s)}i&&(e.preOrderHooks??=[]).push(0-t,i),o&&((e.preOrderHooks??=[]).push(t,o),(e.preOrderCheckHooks??=[]).push(t,o))}function mv(t,n){for(let e=n.directiveStart,r=n.directiveEnd;e<r;e++){let o=t.data[e].type.prototype,{ngAfterContentInit:s,ngAfterContentChecked:a,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:d}=o;s&&(t.contentHooks??=[]).push(-e,s),a&&((t.contentHooks??=[]).push(e,a),(t.contentCheckHooks??=[]).push(e,a)),l&&(t.viewHooks??=[]).push(-e,l),c&&((t.viewHooks??=[]).push(e,c),(t.viewCheckHooks??=[]).push(e,c)),d!=null&&(t.destroyHooks??=[]).push(e,d)}}function Ya(t,n,e){gv(t,n,3,e)}function Za(t,n,e,r){(t[N]&3)===e&&gv(t,n,e,r)}function Au(t,n){let e=t[N];(e&3)===n&&(e&=16383,e+=1,t[N]=e)}function gv(t,n,e,r){let i=r!==void 0?t[Dr]&65535:0,o=r??-1,s=n.length-1,a=0;for(let l=i;l<s;l++)if(typeof n[l+1]=="number"){if(a=n[l],r!=null&&a>=r)break}else n[l]<0&&(t[Dr]+=65536),(a<o||o==-1)&&(Rw(t,e,n,l),t[Dr]=(t[Dr]&4294901760)+l+2),l++}function Og(t,n){re(Z.LifecycleHookStart,t,n);let e=x(null);try{n.call(t)}finally{x(e),re(Z.LifecycleHookEnd,t,n)}}function Rw(t,n,e,r){let i=e[r]<0,o=e[r+1],s=i?-e[r]:e[r],a=t[s];i?t[N]>>14<t[Dr]>>16&&(t[N]&3)===n&&(t[N]+=16384,Og(a,o)):Og(a,o)}var Di=-1,Ar=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(n,e,r,i){this.factory=n,this.name=i,this.canSeeViewProviders=e,this.injectImpl=r}};function kw(t){return(t.flags&8)!==0}function Ow(t){return(t.flags&16)!==0}function Fw(t,n,e){let r=0;for(;r<e.length;){let i=e[r];if(typeof i=="number"){if(i!==0)break;r++;let o=e[r++],s=e[r++],a=e[r++];t.setAttribute(n,s,a,o)}else{let o=i,s=e[++r];Pw(o)?t.setProperty(n,o,s):t.setAttribute(n,o,s),r++}}return r}function vv(t){return t===3||t===4||t===6}function Pw(t){return t.charCodeAt(0)===64}function Ei(t,n){if(!(n===null||n.length===0))if(t===null||t.length===0)t=n.slice();else{let e=-1;for(let r=0;r<n.length;r++){let i=n[r];typeof i=="number"?e=i:e===0||(e===-1||e===2?Fg(t,e,i,null,n[++r]):Fg(t,e,i,null,null))}}return t}function Fg(t,n,e,r,i){let o=0,s=t.length;if(n===-1)s=-1;else for(;o<t.length;){let a=t[o++];if(typeof a=="number"){if(a===n){s=-1;break}else if(a>n){s=o-1;break}}}for(;o<t.length;){let a=t[o];if(typeof a=="number")break;if(a===e){i!==null&&(t[o+1]=i);return}o++,i!==null&&o++}s!==-1&&(t.splice(s,0,n),o=s+1),t.splice(o++,0,e),i!==null&&t.splice(o++,0,i)}function yv(t){return t!==Di}function el(t){return t&32767}function Lw(t){return t>>16}function tl(t,n){let e=Lw(t),r=n;for(;e>0;)r=r[_r],e--;return r}var Hu=!0;function nl(t){let n=Hu;return Hu=t,n}var Vw=256,bv=Vw-1,_v=5,jw=0,Qt={};function Bw(t,n,e){let r;typeof e=="string"?r=e.charCodeAt(0)||0:e.hasOwnProperty(yr)&&(r=e[yr]),r==null&&(r=e[yr]=jw++);let i=r&bv,o=1<<i;n.data[t+(i>>_v)]|=o}function rl(t,n){let e=Dv(t,n);if(e!==-1)return e;let r=n[M];r.firstCreatePass&&(t.injectorIndex=n.length,Nu(r.data,t),Nu(n,null),Nu(r.blueprint,null));let i=wf(t,n),o=t.injectorIndex;if(yv(i)){let s=el(i),a=tl(i,n),l=a[M].data;for(let c=0;c<8;c++)n[o+c]=a[s+c]|l[s+c]}return n[o+8]=i,o}function Nu(t,n){t.push(0,0,0,0,0,0,0,0,n)}function Dv(t,n){return t.injectorIndex===-1||t.parent&&t.parent.injectorIndex===t.injectorIndex||n[t.injectorIndex+8]===null?-1:t.injectorIndex}function wf(t,n){if(t.parent&&t.parent.injectorIndex!==-1)return t.parent.injectorIndex;let e=0,r=null,i=n;for(;i!==null;){if(r=xv(i),r===null)return Di;if(e++,i=i[_r],r.injectorIndex!==-1)return r.injectorIndex|e<<16}return Di}function Uu(t,n,e){Bw(t,n,e)}function Hw(t,n){if(n==="class")return t.classes;if(n==="style")return t.styles;let e=t.attrs;if(e){let r=e.length,i=0;for(;i<r;){let o=e[i];if(vv(o))break;if(o===0)i=i+2;else if(typeof o=="number")for(i++;i<r&&typeof e[i]=="string";)i++;else{if(o===n)return e[i+1];i=i+2}}}return null}function Ev(t,n,e){if(e&8||t!==void 0)return t;xa(n,"NodeInjector")}function Cv(t,n,e,r){if(e&8&&r===void 0&&(r=null),(e&3)===0){let i=t[pn],o=qe(void 0);try{return i?i.get(n,r,e&8):Yd(n,r,e&8)}finally{qe(o)}}return Ev(r,n,e)}function wv(t,n,e,r=0,i){if(t!==null){if(n[N]&2048&&!(r&2)){let s=Ww(t,n,e,r,Qt);if(s!==Qt)return s}let o=Iv(t,n,e,r,Qt);if(o!==Qt)return o}return Cv(n,e,r,i)}function Iv(t,n,e,r,i){let o=$w(e);if(typeof o=="function"){if(!Cu(n,t,r))return r&1?Ev(i,e,r):Cv(n,e,r,i);try{let s;if(s=o(r),s==null&&!(r&8))xa(e);else return s}finally{wu()}}else if(typeof o=="number"){let s=null,a=Dv(t,n),l=Di,c=r&1?n[Ke][Ze]:null;for((a===-1||r&4)&&(l=a===-1?wf(t,n):n[a+8],l===Di||!Lg(r,!1)?a=-1:(s=n[M],a=el(l),n=tl(l,n)));a!==-1;){let d=n[M];if(Pg(o,a,d.data)){let u=Uw(a,n,e,s,r,c);if(u!==Qt)return u}l=n[a+8],l!==Di&&Lg(r,n[M].data[a+8]===c)&&Pg(o,a,n)?(s=d,a=el(l),n=tl(l,n)):a=-1}}return i}function Uw(t,n,e,r,i,o){let s=n[M],a=s.data[t+8],l=r==null?vn(a)&&Hu:r!=s&&(a.type&3)!==0,c=i&1&&o===a,d=Ka(a,s,e,l,c);return d!==null?ko(n,s,d,a,i):Qt}function Ka(t,n,e,r,i){let o=t.providerIndexes,s=n.data,a=o&1048575,l=t.directiveStart,c=t.directiveEnd,d=o>>20,u=r?a:a+d,p=i?a+d:c;for(let h=u;h<p;h++){let m=s[h];if(h<l&&e===m||h>=l&&m.type===e)return h}if(i){let h=s[l];if(h&&Kt(h)&&h.type===e)return l}return null}function ko(t,n,e,r,i){let o=t[e],s=n.data;if(o instanceof Ar){let a=o;if(a.resolving)throw qd("");let l=nl(a.canSeeViewProviders);a.resolving=!0;let c=s[e].type||s[e],d,u=a.injectImpl?qe(a.injectImpl):null,p=Cu(t,r,0);try{o=t[e]=a.factory(void 0,i,s,t,r),n.firstCreatePass&&e>=r.directiveStart&&Nw(e,s[e],n)}finally{u!==null&&qe(u),nl(l),a.resolving=!1,wu()}}return o}function $w(t){if(typeof t=="string")return t.charCodeAt(0)||0;let n=t.hasOwnProperty(yr)?t[yr]:void 0;return typeof n=="number"?n>=0?n&bv:zw:n}function Pg(t,n,e){let r=1<<t;return!!(e[n+(t>>_v)]&r)}function Lg(t,n){return!(t&2)&&!(t&1&&n)}var Tr=class{_tNode;_lView;constructor(n,e){this._tNode=n,this._lView=e}get(n,e,r){return wv(this._tNode,this._lView,n,mr(r),e)}};function zw(){return new Tr(Ne(),I())}function en(t){return jo(()=>{let n=t.prototype.constructor,e=n[ho]||$u(n),r=Object.prototype,i=Object.getPrototypeOf(t.prototype).constructor;for(;i&&i!==r;){let o=i[ho]||$u(i);if(o&&o!==e)return o;i=Object.getPrototypeOf(i)}return o=>new o})}function $u(t){return jd(t)?()=>{let n=$u(Le(t));return n&&n()}:An(t)}function Ww(t,n,e,r,i){let o=t,s=n;for(;o!==null&&s!==null&&s[N]&2048&&!pi(s);){let a=Iv(o,s,e,r|2,Qt);if(a!==Qt)return a;let l=o.parent;if(!l){let c=s[ru];if(c){let d=c.get(e,Qt,r&-5);if(d!==Qt)return d}l=xv(s),s=s[_r]}o=l}return i}function xv(t){let n=t[M],e=n.type;return e===2?n.declTNode:e===1?t[Ze]:null}function If(t){return Hw(Ne(),t)}function Gw(){return Mi(Ne(),I())}function Mi(t,n){return new H(Ot(t,n))}var H=(()=>{class t{nativeElement;constructor(e){this.nativeElement=e}static __NG_ELEMENT_ID__=Gw}return t})();function Mv(t){return t instanceof H?t.nativeElement:t}function qw(){return this._results[Symbol.iterator]()}var Nr=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new w}constructor(n=!1){this._emitDistinctChangesOnly=n}get(n){return this._results[n]}map(n){return this._results.map(n)}filter(n){return this._results.filter(n)}find(n){return this._results.find(n)}reduce(n,e){return this._results.reduce(n,e)}forEach(n){this._results.forEach(n)}some(n){return this._results.some(n)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(n,e){this.dirty=!1;let r=Km(n);(this._changesDetected=!Zm(this._results,r,e))&&(this._results=r,this.length=r.length,this.last=r[this.length-1],this.first=r[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(n){this._onDirty=n}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=qw};function Sv(t){return(t.flags&128)===128}var xf=(function(t){return t[t.OnPush=0]="OnPush",t[t.Eager=1]="Eager",t[t.Default=1]="Default",t})(xf||{}),Tv=new Map,Yw=0;function Zw(){return Yw++}function Kw(t){Tv.set(t[mn],t)}function zu(t){Tv.delete(t[mn])}var Vg="__ngContext__";function Ci(t,n){gn(n)?(t[Vg]=n[mn],Kw(n)):t[Vg]=n}function Av(t){return Rv(t[fi])}function Nv(t){return Rv(t[yt])}function Rv(t){for(;t!==null&&!kt(t);)t=t[yt];return t}var Qw;function Mf(t){Qw=t}var Un=new g("",{factory:()=>Xw}),Xw="ng";var gl=new g(""),Or=new g("",{providedIn:"platform",factory:()=>"unknown"}),Bo=new g(""),Fr=new g("",{factory:()=>f(S).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var kv="r";var Ov="di";var Fv=!1,Pv=new g("",{factory:()=>Fv});var Lv=new g("");var Jw=(t,n,e,r)=>{};function eI(t,n,e,r){Jw(t,n,e,r)}function vl(t){return(t.flags&32)===32}var tI=()=>null;function Vv(t,n,e=!1){return tI(t,n,e)}function jv(t,n){let e=t.contentQueries;if(e!==null){let r=x(null);try{for(let i=0;i<e.length;i+=2){let o=e[i],s=e[i+1];if(s!==-1){let a=t.data[s];Io(o),a.contentQueries(2,n[s],s)}}}finally{x(r)}}}function Wu(t,n,e){Io(0);let r=x(null);try{n(t,e)}finally{x(r)}}function Sf(t,n,e){if(ou(n)){let r=x(null);try{let i=n.directiveStart,o=n.directiveEnd;for(let s=i;s<o;s++){let a=t.data[s];if(a.contentQueries){let l=e[s];a.contentQueries(1,l,s)}}}finally{x(r)}}}var Vt=(function(t){return t[t.Emulated=0]="Emulated",t[t.None=2]="None",t[t.ShadowDom=3]="ShadowDom",t[t.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom",t})(Vt||{});var za;function nI(){if(za===void 0&&(za=null,Ae.trustedTypes))try{za=Ae.trustedTypes.createPolicy("angular",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t})}catch{}return za}function yl(t){return nI()?.createHTML(t)||t}var Wa;function rI(){if(Wa===void 0&&(Wa=null,Ae.trustedTypes))try{Wa=Ae.trustedTypes.createPolicy("angular#unsafe-bypass",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t})}catch{}return Wa}function jg(t){return rI()?.createScriptURL(t)||t}var yn=class{changingThisBreaksApplicationSecurity;constructor(n){this.changingThisBreaksApplicationSecurity=n}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${Ea})`}},Gu=class extends yn{getTypeName(){return"HTML"}},qu=class extends yn{getTypeName(){return"Style"}},Yu=class extends yn{getTypeName(){return"Script"}},Zu=class extends yn{getTypeName(){return"URL"}},Ku=class extends yn{getTypeName(){return"ResourceURL"}};function Dt(t){return t instanceof yn?t.changingThisBreaksApplicationSecurity:t}function bn(t,n){let e=Bv(t);if(e!=null&&e!==n){if(e==="ResourceURL"&&n==="URL")return!0;throw new Error(`Required a safe ${n}, got a ${e} (see ${Ea})`)}return e===n}function Bv(t){return t instanceof yn&&t.getTypeName()||null}function Tf(t){return new Gu(t)}function Af(t){return new qu(t)}function Nf(t){return new Yu(t)}function Rf(t){return new Zu(t)}function kf(t){return new Ku(t)}function iI(t){let n=new Xu(t);return oI()?new Qu(n):n}var Qu=class{inertDocumentHelper;constructor(n){this.inertDocumentHelper=n}getInertBodyElement(n){n="<body><remove></remove>"+n;try{let e=new window.DOMParser().parseFromString(yl(n),"text/html").body;return e===null?this.inertDocumentHelper.getInertBodyElement(n):(e.firstChild?.remove(),e)}catch{return null}}},Xu=class{defaultDoc;inertDocument;constructor(n){this.defaultDoc=n,this.inertDocument=this.defaultDoc.implementation.createHTMLDocument("sanitization-inert")}getInertBodyElement(n){let e=this.inertDocument.createElement("template");return e.innerHTML=yl(n),e}};function oI(){try{return!!new window.DOMParser().parseFromString(yl(""),"text/html")}catch{return!1}}var sI=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function Ho(t){return t=String(t),t.match(sI)?t:"unsafe:"+t}function _n(t){let n={};for(let e of t.split(","))n[e]=!0;return n}function Uo(...t){let n={};for(let e of t)for(let r in e)e.hasOwnProperty(r)&&(n[r]=!0);return n}var Hv=_n("area,br,col,hr,img,wbr"),Uv=_n("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"),$v=_n("rp,rt"),aI=Uo($v,Uv),lI=Uo(Uv,_n("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")),cI=Uo($v,_n("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")),Bg=Uo(Hv,lI,cI,aI),zv=_n("background,cite,href,itemtype,longdesc,poster,src,xlink:href"),dI=_n("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"),uI=_n("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"),fI=Uo(zv,dI,uI),hI=_n("script,style,template");var Ju=class{sanitizedSomething=!1;buf=[];sanitizeChildren(n){let e=n.firstChild,r=!0,i=[];for(;e;){if(e.nodeType===Node.ELEMENT_NODE?r=this.startElement(e):e.nodeType===Node.TEXT_NODE?this.chars(e.nodeValue):this.sanitizedSomething=!0,r&&e.firstChild){i.push(e),e=gI(e);continue}for(;e;){e.nodeType===Node.ELEMENT_NODE&&this.endElement(e);let o=mI(e);if(o){e=o;break}e=i.pop()}}return this.buf.join("")}startElement(n){let e=Hg(n).toLowerCase();if(!Bg.hasOwnProperty(e))return this.sanitizedSomething=!0,!hI.hasOwnProperty(e);this.buf.push("<"),this.buf.push(e);let r=n.attributes;for(let i=0;i<r.length;i++){let o=r.item(i),s=o.name,a=s.toLowerCase();if(!fI.hasOwnProperty(a)){this.sanitizedSomething=!0;continue}let l=o.value;zv[a]&&(l=Ho(l)),this.buf.push(" ",s,'="',Ug(l),'"')}return this.buf.push(">"),!0}endElement(n){let e=Hg(n).toLowerCase();Bg.hasOwnProperty(e)&&!Hv.hasOwnProperty(e)&&(this.buf.push("</"),this.buf.push(e),this.buf.push(">"))}chars(n){this.buf.push(Ug(n))}};function pI(t,n){return(t.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY)!==Node.DOCUMENT_POSITION_CONTAINED_BY}function mI(t){let n=t.nextSibling;if(n&&t!==n.previousSibling)throw Wv(n);return n}function gI(t){let n=t.firstChild;if(n&&pI(t,n))throw Wv(n);return n}function Hg(t){let n=t.nodeName;return typeof n=="string"?n:"FORM"}function Wv(t){return new Error(`Failed to sanitize html because the element is clobbered: ${t.outerHTML}`)}var vI=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,yI=/([^\#-~ |!])/g;function Ug(t){return t.replace(/&/g,"&amp;").replace(vI,function(n){let e=n.charCodeAt(0),r=n.charCodeAt(1);return"&#"+((e-55296)*1024+(r-56320)+65536)+";"}).replace(yI,function(n){return"&#"+n.charCodeAt(0)+";"}).replace(/</g,"&lt;").replace(/>/g,"&gt;")}var Ga;function Of(t,n){let e=null;try{Ga=Ga||iI(t);let r=n?String(n):"";e=Ga.getInertBodyElement(r);let i=5,o=r;do{if(i===0)throw new Error("Failed to sanitize html because the input is unstable");i--,r=o,o=e.innerHTML,e=Ga.getInertBodyElement(r)}while(r!==o);let a=new Ju().sanitizeChildren($g(e)||e);return yl(a)}finally{if(e){let r=$g(e)||e;for(;r.firstChild;)r.firstChild.remove()}}}function $g(t){return"content"in t&&bI(t)?t.content:null}function bI(t){return t.nodeType===Node.ELEMENT_NODE&&t.nodeName==="TEMPLATE"}var _I=/^>|^->|<!--|-->|--!>|<!-$/g,DI=/(<|>)/g,EI="\u200B$1\u200B";function CI(t){return t.replace(_I,n=>n.replace(DI,EI))}function wI(t,n){return t.createText(n)}function II(t,n,e){t.setValue(n,e)}function xI(t,n){return t.createComment(CI(n))}function Gv(t,n,e){return t.createElement(n,e)}function il(t,n,e,r,i){t.insertBefore(n,e,r,i)}function qv(t,n,e){t.appendChild(n,e)}function zg(t,n,e,r,i){r!==null?il(t,n,e,r,i):qv(t,n,e)}function Yv(t,n,e,r){t.removeChild(null,n,e,r)}function MI(t,n,e){t.setAttribute(n,"style",e)}function SI(t,n,e){e===""?t.removeAttribute(n,"class"):t.setAttribute(n,"class",e)}function Zv(t,n,e){let{mergedAttrs:r,classes:i,styles:o}=e;r!==null&&Fw(t,n,r),i!==null&&SI(t,n,i),o!==null&&MI(t,n,o)}var Re=(function(t){return t[t.NONE=0]="NONE",t[t.HTML=1]="HTML",t[t.STYLE=2]="STYLE",t[t.SCRIPT=3]="SCRIPT",t[t.URL=4]="URL",t[t.RESOURCE_URL=5]="RESOURCE_URL",t})(Re||{});function Kv(t){let n=Xv();return n?n.sanitize(Re.URL,t)||"":bn(t,"URL")?Dt(t):Ho(hn(t))}function Qv(t){let n=Xv();if(n)return jg(n.sanitize(Re.RESOURCE_URL,t)||"");if(bn(t,"ResourceURL"))return jg(Dt(t));throw new y(904,!1)}var TI={embed:{src:!0},frame:{src:!0},iframe:{src:!0},media:{src:!0},script:{src:!0,href:!0,"xlink:href":!0},base:{href:!0},link:{href:!0},object:{data:!0,codebase:!0}};function AI(t,n){return TI[t]?.[n]===!0?Qv:Kv}function NI(t,n,e){return AI(n,e)(t)}function Xv(){let t=I();return t&&t[Rt].sanitizer}function Jv(t){return t instanceof Function?t():t}function RI(t,n,e){let r=t.length;for(;;){let i=t.indexOf(n,e);if(i===-1)return i;if(i===0||t.charCodeAt(i-1)<=32){let o=n.length;if(i+o===r||t.charCodeAt(i+o)<=32)return i}e=i+1}}var ey="ng-template";function kI(t,n,e,r){let i=0;if(r){for(;i<n.length&&typeof n[i]=="string";i+=2)if(n[i]==="class"&&RI(n[i+1].toLowerCase(),e,0)!==-1)return!0}else if(Ff(t))return!1;if(i=n.indexOf(1,i),i>-1){let o;for(;++i<n.length&&typeof(o=n[i])=="string";)if(o.toLowerCase()===e)return!0}return!1}function Ff(t){return t.type===4&&t.value!==ey}function OI(t,n,e){let r=t.type===4&&!e?ey:t.value;return n===r}function FI(t,n,e){let r=4,i=t.attrs,o=i!==null?VI(i):0,s=!1;for(let a=0;a<n.length;a++){let l=n[a];if(typeof l=="number"){if(!s&&!Pt(r)&&!Pt(l))return!1;if(s&&Pt(l))continue;s=!1,r=l|r&1;continue}if(!s)if(r&4){if(r=2|r&1,l!==""&&!OI(t,l,e)||l===""&&n.length===1){if(Pt(r))return!1;s=!0}}else if(r&8){if(i===null||!kI(t,i,l,e)){if(Pt(r))return!1;s=!0}}else{let c=n[++a],d=PI(l,i,Ff(t),e);if(d===-1){if(Pt(r))return!1;s=!0;continue}if(c!==""){let u;if(d>o?u="":u=i[d+1].toLowerCase(),r&2&&c!==u){if(Pt(r))return!1;s=!0}}}}return Pt(r)||s}function Pt(t){return(t&1)===0}function PI(t,n,e,r){if(n===null)return-1;let i=0;if(r||!e){let o=!1;for(;i<n.length;){let s=n[i];if(s===t)return i;if(s===3||s===6)o=!0;else if(s===1||s===2){let a=n[++i];for(;typeof a=="string";)a=n[++i];continue}else{if(s===4)break;if(s===0){i+=4;continue}}i+=o?1:2}return-1}else return jI(n,t)}function ty(t,n,e=!1){for(let r=0;r<n.length;r++)if(FI(t,n[r],e))return!0;return!1}function LI(t){let n=t.attrs;if(n!=null){let e=n.indexOf(5);if((e&1)===0)return n[e+1]}return null}function VI(t){for(let n=0;n<t.length;n++){let e=t[n];if(vv(e))return n}return t.length}function jI(t,n){let e=t.indexOf(4);if(e>-1)for(e++;e<t.length;){let r=t[e];if(typeof r=="number")return-1;if(r===n)return e;e++}return-1}function BI(t,n){e:for(let e=0;e<n.length;e++){let r=n[e];if(t.length===r.length){for(let i=0;i<t.length;i++)if(t[i]!==r[i])continue e;return!0}}return!1}function Wg(t,n){return t?":not("+n.trim()+")":n}function HI(t){let n=t[0],e=1,r=2,i="",o=!1;for(;e<t.length;){let s=t[e];if(typeof s=="string")if(r&2){let a=t[++e];i+="["+s+(a.length>0?'="'+a+'"':"")+"]"}else r&8?i+="."+s:r&4&&(i+=" "+s);else i!==""&&!Pt(s)&&(n+=Wg(o,i),i=""),r=s,o=o||!Pt(r);e++}return i!==""&&(n+=Wg(o,i)),n}function UI(t){return t.map(HI).join(",")}function $I(t){let n=[],e=[],r=1,i=2;for(;r<t.length;){let o=t[r];if(typeof o=="string")i===2?o!==""&&n.push(o,t[++r]):i===8&&e.push(o);else{if(!Pt(i))break;i=o}r++}return e.length&&n.push(1,...e),n}var Ve={};function Pf(t,n,e,r,i,o,s,a,l,c,d){let u=ue+r,p=u+i,h=zI(u,p),m=typeof c=="function"?c():c;return h[M]={type:t,blueprint:h,template:e,queries:null,viewQuery:a,declTNode:n,data:h.slice().fill(null,u),bindingStartIndex:u,expandoStartIndex:p,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof o=="function"?o():o,pipeRegistry:typeof s=="function"?s():s,firstChild:null,schemas:l,consts:m,incompleteFirstPass:!1,ssrId:d}}function zI(t,n){let e=[];for(let r=0;r<n;r++)e.push(r<t?null:Ve);return e}function WI(t){let n=t.tView;return n===null||n.incompleteFirstPass?t.tView=Pf(1,null,t.template,t.decls,t.vars,t.directiveDefs,t.pipeDefs,t.viewQuery,t.schemas,t.consts,t.id):n}function Lf(t,n,e,r,i,o,s,a,l,c,d){let u=n.blueprint.slice();return u[Nt]=i,u[N]=r|4|128|8|64|1024,(c!==null||t&&t[N]&2048)&&(u[N]|=2048),cu(u),u[Te]=u[_r]=t,u[we]=e,u[Rt]=s||t&&t[Rt],u[se]=a||t&&t[se],u[pn]=l||t&&t[pn]||null,u[Ze]=o,u[mn]=Zw(),u[br]=d,u[ru]=c,u[Ke]=n.type==2?t[Ke]:u,u}function GI(t,n,e){let r=Ot(n,t),i=WI(e),o=t[Rt].rendererFactory,s=Vf(t,Lf(t,i,null,ny(e),r,n,null,o.createRenderer(r,e),null,null,null));return t[n.index]=s}function ny(t){let n=16;return t.signals?n=4096:t.onPush&&(n=64),n}function ry(t,n,e,r){if(e===0)return-1;let i=n.length;for(let o=0;o<e;o++)n.push(r),t.blueprint.push(r),t.data.push(null);return i}function Vf(t,n){return t[fi]?t[nu][yt]=n:t[fi]=n,t[nu]=n,n}function $(t=1){iy(ce(),I(),Ft()+t,!1)}function iy(t,n,e,r){if(!r)if((n[N]&3)===3){let o=t.preOrderCheckHooks;o!==null&&Ya(n,o,e)}else{let o=t.preOrderHooks;o!==null&&Za(n,o,0,e)}Vn(e)}var bl=(function(t){return t[t.None=0]="None",t[t.SignalBased=1]="SignalBased",t[t.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",t})(bl||{});function ef(t,n,e,r){let i=x(null);try{let[o,s,a]=t.inputs[e],l=null;(s&bl.SignalBased)!==0&&(l=n[o][Ee]),l!==null&&l.transformFn!==void 0?r=l.transformFn(r):a!==null&&(r=a.call(n,r)),t.setInput!==null?t.setInput(n,l,r,e,o):uv(n,l,o,r)}finally{x(i)}}var Xt=(function(t){return t[t.Important=1]="Important",t[t.DashCase=2]="DashCase",t})(Xt||{}),qI;function jf(t,n){return qI(t,n)}var Tj=typeof document<"u"&&typeof document?.documentElement?.getAnimations=="function";var tf=new WeakMap,Ao=new WeakSet;function YI(t,n){let e=tf.get(t);if(!e||e.length===0)return;let r=n.parentNode,i=n.previousSibling;for(let o=e.length-1;o>=0;o--){let s=e[o],a=s.parentNode;s===n?(e.splice(o,1),Ao.add(s),s.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}}))):(i&&s===i||a&&r&&a!==r)&&(e.splice(o,1),s.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}})),s.parentNode?.removeChild(s))}}function ZI(t,n){let e=tf.get(t);e?e.includes(n)||e.push(n):tf.set(t,[n])}var Rr=new Set,_l=(function(t){return t[t.CHANGE_DETECTION=0]="CHANGE_DETECTION",t[t.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",t})(_l||{}),jt=new g(""),Gg=new Set;function $n(t){Gg.has(t)||(Gg.add(t),performance?.mark?.("mark_feature_usage",{detail:{feature:t}}))}var Dl=(()=>{class t{impl=null;execute(){this.impl?.execute()}static \u0275prov=v({token:t,providedIn:"root",factory:()=>new t})}return t})(),Bf=[0,1,2,3],Hf=(()=>{class t{ngZone=f(A);scheduler=f(qt);errorHandler=f(Ye,{optional:!0});sequences=new Set;deferredRegistrations=new Set;executing=!1;constructor(){f(jt,{optional:!0})}execute(){let e=this.sequences.size>0;e&&re(Z.AfterRenderHooksStart),this.executing=!0;for(let r of Bf)for(let i of this.sequences)if(!(i.erroredOrDestroyed||!i.hooks[r]))try{i.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let o=i.hooks[r];return o(i.pipelinedValue)},i.snapshot))}catch(o){i.erroredOrDestroyed=!0,this.errorHandler?.handleError(o)}this.executing=!1;for(let r of this.sequences)r.afterRun(),r.once&&(this.sequences.delete(r),r.destroy());for(let r of this.deferredRegistrations)this.sequences.add(r);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),e&&re(Z.AfterRenderHooksEnd)}register(e){let{view:r}=e;r!==void 0?((r[Er]??=[]).push(e),Ir(r),r[N]|=8192):this.executing?this.deferredRegistrations.add(e):this.addSequence(e)}addSequence(e){this.sequences.add(e),this.scheduler.notify(7)}unregister(e){this.executing&&this.sequences.has(e)?(e.erroredOrDestroyed=!0,e.pipelinedValue=void 0,e.once=!0):(this.sequences.delete(e),this.deferredRegistrations.delete(e))}maybeTrace(e,r){return r?r.run(_l.AFTER_NEXT_RENDER,e):e()}static \u0275prov=v({token:t,providedIn:"root",factory:()=>new t})}return t})(),Oo=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(n,e,r,i,o,s=null){this.impl=n,this.hooks=e,this.view=r,this.once=i,this.snapshot=s,this.unregisterOnDestroy=o?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let n=this.view?.[Er];n&&(this.view[Er]=n.filter(e=>e!==this))}};function tn(t,n){let e=n?.injector??f(B);return $n("NgAfterNextRender"),QI(t,e,n,!0)}function KI(t){return t instanceof Function?[void 0,void 0,t,void 0]:[t.earlyRead,t.write,t.mixedReadWrite,t.read]}function QI(t,n,e,r){let i=n.get(Dl);i.impl??=n.get(Hf);let o=n.get(jt,null,{optional:!0}),s=e?.manualCleanup!==!0?n.get(dt):null,a=n.get(yi,null,{optional:!0}),l=new Oo(i.impl,KI(t),a?.view,r,s,o?.snapshot(null));return i.impl.register(l),l}var oy=new g("",{factory:()=>({queue:new Set,isScheduled:!1,scheduler:null,injector:f(Ce)})});function sy(t,n,e){let r=t.get(oy);if(Array.isArray(n))for(let i of n)r.queue.add(i),e?.detachedLeaveAnimationFns?.push(i);else r.queue.add(n),e?.detachedLeaveAnimationFns?.push(n);r.scheduler&&r.scheduler(t)}function XI(t,n){let e=t.get(oy);if(n.detachedLeaveAnimationFns){for(let r of n.detachedLeaveAnimationFns)e.queue.delete(r);n.detachedLeaveAnimationFns=void 0}}function JI(t,n){for(let[e,r]of n)sy(t,r.animateFns)}function qg(t,n,e,r){let i=t?.[Fn]?.enter;n!==null&&i&&i.has(e.index)&&JI(r,i)}function _i(t,n,e,r,i,o,s,a){if(i!=null){let l,c=!1;kt(i)?l=i:gn(i)&&(c=!0,i=i[Nt]);let d=bt(i);t===0&&r!==null?(qg(a,r,o,e),s==null?qv(n,r,d):il(n,r,d,s||null,!0)):t===1&&r!==null?(qg(a,r,o,e),il(n,r,d,s||null,!0),YI(o,d)):t===2?(a?.[Fn]?.leave?.has(o.index)&&ZI(o,d),Ao.delete(d),Yg(a,o,e,u=>{if(Ao.has(d)){Ao.delete(d);return}Yv(n,d,c,u)})):t===3&&(Ao.delete(d),Yg(a,o,e,()=>{n.destroyNode(d)})),l!=null&&dx(n,t,e,l,o,r,s)}}function ex(t,n){ay(t,n),n[Nt]=null,n[Ze]=null}function tx(t,n,e,r,i,o){r[Nt]=i,r[Ze]=n,Cl(t,r,e,1,i,o)}function ay(t,n){n[Rt].changeDetectionScheduler?.notify(9),Cl(t,n,n[se],2,null,null)}function nx(t){let n=t[fi];if(!n)return Ru(t[M],t);for(;n;){let e=null;if(gn(n))e=n[fi];else{let r=n[ye];r&&(e=r)}if(!e){for(;n&&!n[yt]&&n!==t;)gn(n)&&Ru(n[M],n),n=n[Te];n===null&&(n=t),gn(n)&&Ru(n[M],n),e=n&&n[yt]}n=e}}function Uf(t,n){let e=t[Cr],r=e.indexOf(n);e.splice(r,1)}function El(t,n){if(wr(n))return;let e=n[se];e.destroyNode&&Cl(t,n,e,3,null,null),nx(n)}function Ru(t,n){if(wr(n))return;let e=x(null);try{n[N]&=-129,n[N]|=256,n[lt]&&Sn(n[lt]),ox(t,n),ix(t,n),n[M].type===1&&n[se].destroy();let r=n[On];if(r!==null&&kt(n[Te])){r!==n[Te]&&Uf(r,n);let i=n[Zt];i!==null&&i.detachView(t)}zu(n)}finally{x(e)}}function Yg(t,n,e,r){let i=t?.[Fn];if(i==null||i.leave==null||!i.leave.has(n.index))return r(!1);t&&Rr.add(t[mn]),sy(e,()=>{if(i.leave&&i.leave.has(n.index)){let s=i.leave.get(n.index),a=[];if(s){for(let l=0;l<s.animateFns.length;l++){let c=s.animateFns[l],{promise:d}=c();a.push(d)}i.detachedLeaveAnimationFns=void 0}i.running=Promise.allSettled(a),rx(t,r)}else t&&Rr.delete(t[mn]),r(!1)},i)}function rx(t,n){let e=t[Fn]?.running;if(e){e.then(()=>{t[Fn].running=void 0,Rr.delete(t[mn]),n(!0)});return}n(!1)}function ix(t,n){let e=t.cleanup,r=n[ui];if(e!==null)for(let s=0;s<e.length-1;s+=2)if(typeof e[s]=="string"){let a=e[s+3];a>=0?r[a]():r[-a].unsubscribe(),s+=2}else{let a=r[e[s+1]];e[s].call(a)}r!==null&&(n[ui]=null);let i=n[un];if(i!==null){n[un]=null;for(let s=0;s<i.length;s++){let a=i[s];a()}}let o=n[Nn];if(o!==null){n[Nn]=null;for(let s of o)s.destroy()}}function ox(t,n){let e;if(t!=null&&(e=t.destroyHooks)!=null)for(let r=0;r<e.length;r+=2){let i=n[e[r]];if(!(i instanceof Ar)){let o=e[r+1];if(Array.isArray(o))for(let s=0;s<o.length;s+=2){let a=i[o[s]],l=o[s+1];re(Z.LifecycleHookStart,a,l);try{l.call(a)}finally{re(Z.LifecycleHookEnd,a,l)}}else{re(Z.LifecycleHookStart,i,o);try{o.call(i)}finally{re(Z.LifecycleHookEnd,i,o)}}}}}function ly(t,n,e){return sx(t,n.parent,e)}function sx(t,n,e){let r=n;for(;r!==null&&r.type&168;)n=r,r=n.parent;if(r===null)return e[Nt];if(vn(r)){let{encapsulation:i}=t.data[r.directiveStart+r.componentOffset];if(i===Vt.None||i===Vt.Emulated)return null}return Ot(r,e)}function cy(t,n,e){return lx(t,n,e)}function ax(t,n,e){return t.type&40?Ot(t,e):null}var lx=ax,Zg;function $f(t,n,e,r){let i=ly(t,r,n),o=n[se],s=r.parent||n[Ze],a=cy(s,r,n);if(i!=null)if(Array.isArray(e))for(let l=0;l<e.length;l++)zg(o,i,e[l],a,!1);else zg(o,i,e,a,!1);Zg!==void 0&&Zg(o,r,n,e,i)}function No(t,n){if(n!==null){let e=n.type;if(e&3)return Ot(n,t);if(e&4)return nf(-1,t[n.index]);if(e&8){let r=n.child;if(r!==null)return No(t,r);{let i=t[n.index];return kt(i)?nf(-1,i):bt(i)}}else{if(e&128)return No(t,n.next);if(e&32)return jf(n,t)()||bt(t[n.index]);{let r=dy(t,n);if(r!==null){if(Array.isArray(r))return r[0];let i=Rn(t[Ke]);return No(i,r)}else return No(t,n.next)}}}return null}function dy(t,n){if(n!==null){let r=t[Ke][Ze],i=n.projection;return r.projection[i]}return null}function nf(t,n){let e=ye+t+1;if(e<n.length){let r=n[e],i=r[M].firstChild;if(i!==null)return No(r,i)}return n[Pn]}function zf(t,n,e,r,i,o,s){for(;e!=null;){let a=r[pn];if(e.type===128){e=e.next;continue}let l=r[e.index],c=e.type;if(s&&n===0&&(l&&Ci(bt(l),r),e.flags|=2),!vl(e))if(c&8)zf(t,n,e.child,r,i,o,!1),_i(n,t,a,i,l,e,o,r);else if(c&32){let d=jf(e,r),u;for(;u=d();)_i(n,t,a,i,u,e,o,r);_i(n,t,a,i,l,e,o,r)}else c&16?uy(t,n,r,e,i,o):_i(n,t,a,i,l,e,o,r);e=s?e.projectionNext:e.next}}function Cl(t,n,e,r,i,o){zf(e,r,t.firstChild,n,i,o,!1)}function cx(t,n,e){let r=n[se],i=ly(t,e,n),o=e.parent||n[Ze],s=cy(o,e,n);uy(r,0,n,e,i,s)}function uy(t,n,e,r,i,o){let s=e[Ke],l=s[Ze].projection[r.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let d=l[c];_i(n,t,e[pn],i,d,r,o,e)}else{let c=l,d=s[Te];Sv(r)&&(c.flags|=128),zf(t,n,c,d,i,o,!0)}}function dx(t,n,e,r,i,o,s){let a=r[Pn],l=bt(r);a!==l&&_i(n,t,e,o,a,i,s);for(let c=ye;c<r.length;c++){let d=r[c];Cl(d[M],d,t,n,o,a)}}function ux(t,n,e,r,i){if(n)i?t.addClass(e,r):t.removeClass(e,r);else{let o=r.indexOf("-")===-1?void 0:Xt.DashCase;i==null?t.removeStyle(e,r,o):(typeof i=="string"&&i.endsWith("!important")&&(i=i.slice(0,-10),o|=Xt.Important),t.setStyle(e,r,i,o))}}function fy(t,n,e,r,i){let o=Ft(),s=r&2;try{Vn(-1),s&&n.length>ue&&iy(t,n,ue,!1);let a=s?Z.TemplateUpdateStart:Z.TemplateCreateStart;re(a,i,e),e(r,i)}finally{Vn(o);let a=s?Z.TemplateUpdateEnd:Z.TemplateCreateEnd;re(a,i,e)}}function wl(t,n,e){vx(t,n,e),(e.flags&64)===64&&yx(t,n,e)}function $o(t,n,e=Ot){let r=n.localNames;if(r!==null){let i=n.index+1;for(let o=0;o<r.length;o+=2){let s=r[o+1],a=s===-1?e(n,t):t[s];t[i++]=a}}}function fx(t,n,e,r){let o=r.get(Pv,Fv)||e===Vt.ShadowDom||e===Vt.ExperimentalIsolatedShadowDom,s=t.selectRootElement(n,o);return hx(s),s}function hx(t){px(t)}var px=()=>null;function mx(t){return t==="class"?"className":t==="for"?"htmlFor":t==="formaction"?"formAction":t==="innerHtml"?"innerHTML":t==="readonly"?"readOnly":t==="tabindex"?"tabIndex":t}function hy(t,n,e,r,i,o){let s=n[M];if(Yf(t,s,n,e,r)){vn(t)&&gx(n,t.index);return}t.type&3&&(e=mx(e)),py(t,n,e,r,i,o)}function py(t,n,e,r,i,o){if(t.type&3){let s=Ot(t,n);r=o!=null?o(r,t.value||"",e):r,i.setProperty(s,e,r)}else t.type&12}function gx(t,n){let e=_t(n,t);e[N]&16||(e[N]|=64)}function vx(t,n,e){let r=e.directiveStart,i=e.directiveEnd;vn(e)&&GI(n,e,t.data[r+e.componentOffset]),t.firstCreatePass||rl(e,n);let o=e.initialInputs;for(let s=r;s<i;s++){let a=t.data[s],l=ko(n,t,s,e);if(Ci(l,n),o!==null&&Ex(n,s-r,l,a,e,o),Kt(a)){let c=_t(e.index,n);c[we]=ko(n,t,s,e)}}}function yx(t,n,e){let r=e.directiveStart,i=e.directiveEnd,o=e.index,s=vg();try{Vn(o);for(let a=r;a<i;a++){let l=t.data[a],c=n[a];Pa(a),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&bx(l,c)}}finally{Vn(-1),Pa(s)}}function bx(t,n){t.hostBindings!==null&&t.hostBindings(1,n)}function Wf(t,n){let e=t.directiveRegistry,r=null;if(e)for(let i=0;i<e.length;i++){let o=e[i];ty(n,o.selectors,!1)&&(r??=[],Kt(o)?r.unshift(o):r.push(o))}return r}function _x(t,n,e,r,i,o){let s=Ot(t,n);Dx(n[se],s,o,t.value,e,r,i)}function Dx(t,n,e,r,i,o,s){if(o==null)t.removeAttribute(n,i,e);else{let a=s==null?hn(o):s(o,r||"",i);t.setAttribute(n,i,a,e)}}function Ex(t,n,e,r,i,o){let s=o[n];if(s!==null)for(let a=0;a<s.length;a+=2){let l=s[a],c=s[a+1];ef(r,e,l,c)}}function Gf(t,n,e,r,i){let o=ue+e,s=n[M],a=i(s,n,t,r,e);n[o]=a,vi(t,!0);let l=t.type===2;return l?(Zv(n[se],a,t),(dg()===0||hi(t))&&Ci(a,n),ug()):Ci(a,n),Ha()&&(!l||!vl(t))&&$f(s,n,a,t),t}function qf(t){let n=t;return bu()?_u():(n=n.parent,vi(n,!1)),n}function Cx(t,n){let e=t[pn];if(!e)return;let r;try{r=e.get(jn,null)}catch{r=null}r?.(n)}function Yf(t,n,e,r,i){let o=t.inputs?.[r],s=t.hostDirectiveInputs?.[r],a=!1;if(s)for(let l=0;l<s.length;l+=2){let c=s[l],d=s[l+1],u=n.data[c];ef(u,e[c],d,i),a=!0}if(o)for(let l of o){let c=e[l],d=n.data[l];ef(d,c,r,i),a=!0}return a}function wx(t,n){let e=_t(n,t),r=e[M];Ix(r,e);let i=e[Nt];i!==null&&e[br]===null&&(e[br]=Vv(i,e[pn])),re(Z.ComponentStart);try{Zf(r,e,e[we])}finally{re(Z.ComponentEnd,e[we])}}function Ix(t,n){for(let e=n.length;e<t.blueprint.length;e++)n.push(t.blueprint[e])}function Zf(t,n,e){Va(n);try{let r=t.viewQuery;r!==null&&Wu(1,r,e);let i=t.template;i!==null&&fy(t,n,i,1,e),t.firstCreatePass&&(t.firstCreatePass=!1),n[Zt]?.finishViewCreation(t),t.staticContentQueries&&jv(t,n),t.staticViewQueries&&Wu(2,t.viewQuery,e);let o=t.components;o!==null&&xx(n,o)}catch(r){throw t.firstCreatePass&&(t.incompleteFirstPass=!0,t.firstCreatePass=!1),r}finally{n[N]&=-5,ja()}}function xx(t,n){for(let e=0;e<n.length;e++)wx(t,n[e])}function zo(t,n,e,r){let i=x(null);try{let o=n.tView,a=t[N]&4096?4096:16,l=Lf(t,o,e,a,null,n,null,null,r?.injector??null,r?.embeddedViewInjector??null,r?.dehydratedView??null),c=t[n.index];l[On]=c;let d=t[Zt];return d!==null&&(l[Zt]=d.createEmbeddedView(o)),Zf(o,l,e),l}finally{x(i)}}function wi(t,n){return!n||n.firstChild===null||Sv(t)}function Fo(t,n,e,r,i=!1){for(;e!==null;){if(e.type===128){e=i?e.projectionNext:e.next;continue}let o=n[e.index];o!==null&&r.push(bt(o)),kt(o)&&my(o,r);let s=e.type;if(s&8)Fo(t,n,e.child,r);else if(s&32){let a=jf(e,n),l;for(;l=a();)r.push(l)}else if(s&16){let a=dy(n,e);if(Array.isArray(a))r.push(...a);else{let l=Rn(n[Ke]);Fo(l[M],l,a,r,!0)}}e=i?e.projectionNext:e.next}return r}function my(t,n){for(let e=ye;e<t.length;e++){let r=t[e],i=r[M].firstChild;i!==null&&Fo(r[M],r,i,n)}t[Pn]!==t[Nt]&&n.push(t[Pn])}function gy(t){if(t[Er]!==null){for(let n of t[Er])n.impl.addSequence(n);t[Er].length=0}}var vy=[];function Mx(t){return t[lt]??Sx(t)}function Sx(t){let n=vy.pop()??Object.create(Ax);return n.lView=t,n}function Tx(t){t.lView[lt]!==t&&(t.lView=null,vy.push(t))}var Ax=W(D({},In),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{Ir(t.lView)},consumerOnSignalRead(){this.lView[lt]=this}});function Nx(t){let n=t[lt]??Object.create(Rx);return n.lView=t,n}var Rx=W(D({},In),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{let n=Rn(t.lView);for(;n&&!yy(n[M]);)n=Rn(n);n&&du(n)},consumerOnSignalRead(){this.lView[lt]=this}});function yy(t){return t.type!==2}function by(t){if(t[Nn]===null)return;let n=!0;for(;n;){let e=!1;for(let r of t[Nn])r.dirty&&(e=!0,r.zone===null||Zone.current===r.zone?r.run():r.zone.run(()=>r.run()));n=e&&!!(t[N]&8192)}}var kx=100;function _y(t,n=0){let r=t[Rt].rendererFactory,i=!1;i||r.begin?.();try{Ox(t,n)}finally{i||r.end?.()}}function Ox(t,n){let e=Du();try{mo(!0),rf(t,n);let r=0;for(;Co(t);){if(r===kx)throw new y(103,!1);r++,rf(t,1)}}finally{mo(e)}}function Fx(t,n,e,r){if(wr(n))return;let i=n[N],o=!1,s=!1;Va(n);let a=!0,l=null,c=null;o||(yy(t)?(c=Mx(n),l=an(c)):Ls()===null?(a=!1,c=Nx(n),l=an(c)):n[lt]&&(Sn(n[lt]),n[lt]=null));try{cu(n),pg(t.bindingStartIndex),e!==null&&fy(t,n,e,2,r);let d=(i&3)===3;if(!o)if(d){let h=t.preOrderCheckHooks;h!==null&&Ya(n,h,null)}else{let h=t.preOrderHooks;h!==null&&Za(n,h,0,null),Au(n,0)}if(s||Px(n),by(n),Dy(n,0),t.contentQueries!==null&&jv(t,n),!o)if(d){let h=t.contentCheckHooks;h!==null&&Ya(n,h)}else{let h=t.contentHooks;h!==null&&Za(n,h,1),Au(n,1)}Vx(t,n);let u=t.components;u!==null&&Cy(n,u,0);let p=t.viewQuery;if(p!==null&&Wu(2,p,r),!o)if(d){let h=t.viewCheckHooks;h!==null&&Ya(n,h)}else{let h=t.viewHooks;h!==null&&Za(n,h,2),Au(n,2)}if(t.firstUpdatePass===!0&&(t.firstUpdatePass=!1),n[Aa]){for(let h of n[Aa])h();n[Aa]=null}o||(gy(n),n[N]&=-73)}catch(d){throw o||Ir(n),d}finally{c!==null&&(Mn(c,l),a&&Tx(c)),ja()}}function Dy(t,n){for(let e=Av(t);e!==null;e=Nv(e))for(let r=ye;r<e.length;r++){let i=e[r];Ey(i,n)}}function Px(t){for(let n=Av(t);n!==null;n=Nv(n)){if(!(n[N]&2))continue;let e=n[Cr];for(let r=0;r<e.length;r++){let i=e[r];du(i)}}}function Lx(t,n,e){re(Z.ComponentStart);let r=_t(n,t);try{Ey(r,e)}finally{re(Z.ComponentEnd,r[we])}}function Ey(t,n){ka(t)&&rf(t,n)}function rf(t,n){let r=t[M],i=t[N],o=t[lt],s=!!(n===0&&i&16);if(s||=!!(i&64&&n===0),s||=!!(i&1024),s||=!!(o?.dirty&&Zr(o)),s||=!1,o&&(o.dirty=!1),t[N]&=-9217,s)Fx(r,t,r.template,t[we]);else if(i&8192){let a=x(null);try{by(t),Dy(t,1);let l=r.components;l!==null&&Cy(t,l,1),gy(t)}finally{x(a)}}}function Cy(t,n,e){for(let r=0;r<n.length;r++)Lx(t,n[r],e)}function Vx(t,n){let e=t.hostBindingOpCodes;if(e!==null)try{for(let r=0;r<e.length;r++){let i=e[r];if(i<0)Vn(~i);else{let o=i,s=e[++r],a=e[++r];gg(s,o);let l=n[o];re(Z.HostBindingsUpdateStart,l);try{a(2,l)}finally{re(Z.HostBindingsUpdateEnd,l)}}}}finally{Vn(-1)}}function Kf(t,n){let e=Du()?64:1088;for(t[Rt].changeDetectionScheduler?.notify(n);t;){t[N]|=e;let r=Rn(t);if(pi(t)&&!r)return t;t=r}return null}function wy(t,n,e,r){return[t,!0,0,n,null,r,null,e,null,null]}function Iy(t,n){let e=ye+n;if(e<t.length)return t[e]}function Wo(t,n,e,r=!0){let i=n[M];if(jx(i,n,t,e),r){let s=nf(e,t),a=n[se],l=a.parentNode(t[Pn]);l!==null&&tx(i,t[Ze],a,n,l,s)}let o=n[br];o!==null&&o.firstChild!==null&&(o.firstChild=null)}function xy(t,n){let e=Po(t,n);return e!==void 0&&El(e[M],e),e}function Po(t,n){if(t.length<=ye)return;let e=ye+n,r=t[e];if(r){let i=r[On];i!==null&&i!==t&&Uf(i,r),n>0&&(t[e-1][yt]=r[yt]);let o=_o(t,ye+n);ex(r[M],r);let s=o[Zt];s!==null&&s.detachView(o[M]),r[Te]=null,r[yt]=null,r[N]&=-129}return r}function jx(t,n,e,r){let i=ye+r,o=e.length;r>0&&(e[i-1][yt]=n),r<o-ye?(n[yt]=e[i],Zd(e,ye+r,n)):(e.push(n),n[yt]=null),n[Te]=e;let s=n[On];s!==null&&e!==s&&My(s,n);let a=n[Zt];a!==null&&a.insertView(t),Oa(n),n[N]|=128}function My(t,n){let e=t[Cr],r=n[Te];if(gn(r))t[N]|=2;else{let i=r[Te][Ke];n[Ke]!==i&&(t[N]|=2)}e===null?t[Cr]=[n]:e.push(n)}var Bn=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let n=this._lView,e=n[M];return Fo(e,n,e.firstChild,[])}constructor(n,e){this._lView=n,this._cdRefInjectingView=e}get context(){return this._lView[we]}set context(n){this._lView[we]=n}get destroyed(){return wr(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let n=this._lView[Te];if(kt(n)){let e=n[Eo],r=e?e.indexOf(this):-1;r>-1&&(Po(n,r),_o(e,r))}this._attachedToViewContainer=!1}El(this._lView[M],this._lView)}onDestroy(n){uu(this._lView,n)}markForCheck(){Kf(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[N]&=-129}reattach(){Oa(this._lView),this._lView[N]|=128}detectChanges(){this._lView[N]|=1024,_y(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new y(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let n=pi(this._lView),e=this._lView[On];e!==null&&!n&&Uf(e,this._lView),ay(this._lView[M],this._lView)}attachToAppRef(n){if(this._attachedToViewContainer)throw new y(902,!1);this._appRef=n;let e=pi(this._lView),r=this._lView[On];r!==null&&!e&&My(r,this._lView),Oa(this._lView)}};var tt=(()=>{class t{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=Bx;constructor(e,r,i){this._declarationLView=e,this._declarationTContainer=r,this.elementRef=i}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,r){return this.createEmbeddedViewImpl(e,r)}createEmbeddedViewImpl(e,r,i){let o=zo(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:r,dehydratedView:i});return new Bn(o)}}return t})();function Bx(){return Il(Ne(),I())}function Il(t,n){return t.type&4?new tt(n,t,Mi(t,n)):null}function Si(t,n,e,r,i){let o=t.data[n];if(o===null)o=Hx(t,n,e,r,i),mg()&&(o.flags|=32);else if(o.type&64){o.type=e,o.value=r,o.attrs=i;let s=fg();o.injectorIndex=s===null?-1:s.injectorIndex}return vi(o,!0),o}function Hx(t,n,e,r,i){let o=yu(),s=bu(),a=s?o:o&&o.parent,l=t.data[n]=$x(t,a,e,n,r,i);return Ux(t,l,o,s),l}function Ux(t,n,e,r){t.firstChild===null&&(t.firstChild=n),e!==null&&(r?e.child==null&&n.parent!==null&&(e.child=n):e.next===null&&(e.next=n,n.prev=e))}function $x(t,n,e,r,i,o){let s=n?n.injectorIndex:-1,a=0;return mu()&&(a|=128),{type:e,index:r,insertBeforeIndex:null,injectorIndex:s,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:a,providerIndexes:0,value:i,attrs:o,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:n,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function zx(t){let n=t[iu]??[],r=t[Te][se],i=[];for(let o of n)o.data[Ov]!==void 0?i.push(o):Wx(o,r);t[iu]=i}function Wx(t,n){let e=0,r=t.firstChild;if(r){let i=t.data[kv];for(;e<i;){let o=r.nextSibling;Yv(n,r,!1),r=o,e++}}}var Gx=()=>null,qx=()=>null;function ol(t,n){return Gx(t,n)}function Sy(t,n,e){return qx(t,n,e)}var Ty=class{},xl=class{},of=class{resolveComponentFactory(n){throw new y(917,!1)}},Go=class{static NULL=new of},Pe=class{},We=(()=>{class t{destroyNode=null;static __NG_ELEMENT_ID__=()=>Yx()}return t})();function Yx(){let t=I(),n=Ne(),e=_t(n.index,t);return(gn(e)?e:t)[se]}var Ay=(()=>{class t{static \u0275prov=v({token:t,providedIn:"root",factory:()=>null})}return t})();var Qa={},sf=class{injector;parentInjector;constructor(n,e){this.injector=n,this.parentInjector=e}get(n,e,r){let i=this.injector.get(n,Qa,r);return i!==Qa||e===Qa?i:this.parentInjector.get(n,e,r)}};function sl(t,n,e){let r=e?t.styles:null,i=e?t.classes:null,o=0;if(n!==null)for(let s=0;s<n.length;s++){let a=n[s];if(typeof a=="number")o=a;else if(o==1)i=Ca(i,a);else if(o==2){let l=a,c=n[++s];r=Ca(r,l+": "+c+";")}}e?t.styles=r:t.stylesWithoutHost=r,e?t.classes=i:t.classesWithoutHost=i}function U(t,n=0){let e=I();if(e===null)return E(t,n);let r=Ne();return wv(r,e,Le(t),n)}function Zx(){let t="invalid";throw new Error(t)}function Ny(t,n,e,r,i){let o=r===null?null:{"":-1},s=i(t,e);if(s!==null){let a=s,l=null,c=null;for(let d of s)if(d.resolveHostDirectives!==null){[a,l,c]=d.resolveHostDirectives(s);break}Xx(t,n,e,a,o,l,c)}o!==null&&r!==null&&Kx(e,r,o)}function Kx(t,n,e){let r=t.localNames=[];for(let i=0;i<n.length;i+=2){let o=e[n[i+1]];if(o==null)throw new y(-301,!1);r.push(n[i],o)}}function Qx(t,n,e){n.componentOffset=e,(t.components??=[]).push(n.index)}function Xx(t,n,e,r,i,o,s){let a=r.length,l=null;for(let p=0;p<a;p++){let h=r[p];l===null&&Kt(h)&&(l=h,Qx(t,e,p)),Uu(rl(e,n),t,h.type)}i0(e,t.data.length,a),l?.viewProvidersResolver&&l.viewProvidersResolver(l);for(let p=0;p<a;p++){let h=r[p];h.providersResolver&&h.providersResolver(h)}let c=!1,d=!1,u=ry(t,n,a,null);a>0&&(e.directiveToIndex=new Map);for(let p=0;p<a;p++){let h=r[p];if(e.mergedAttrs=Ei(e.mergedAttrs,h.hostAttrs),e0(t,e,n,u,h),r0(u,h,i),s!==null&&s.has(h)){let[b,_]=s.get(h);e.directiveToIndex.set(h.type,[u,b+e.directiveStart,_+e.directiveStart])}else(o===null||!o.has(h))&&e.directiveToIndex.set(h.type,u);h.contentQueries!==null&&(e.flags|=4),(h.hostBindings!==null||h.hostAttrs!==null||h.hostVars!==0)&&(e.flags|=64);let m=h.type.prototype;!c&&(m.ngOnChanges||m.ngOnInit||m.ngDoCheck)&&((t.preOrderHooks??=[]).push(e.index),c=!0),!d&&(m.ngOnChanges||m.ngDoCheck)&&((t.preOrderCheckHooks??=[]).push(e.index),d=!0),u++}Jx(t,e,o)}function Jx(t,n,e){for(let r=n.directiveStart;r<n.directiveEnd;r++){let i=t.data[r];if(e===null||!e.has(i))Kg(0,n,i,r),Kg(1,n,i,r),Xg(n,r,!1);else{let o=e.get(i);Qg(0,n,o,r),Qg(1,n,o,r),Xg(n,r,!0)}}}function Kg(t,n,e,r){let i=t===0?e.inputs:e.outputs;for(let o in i)if(i.hasOwnProperty(o)){let s;t===0?s=n.inputs??={}:s=n.outputs??={},s[o]??=[],s[o].push(r),Ry(n,o)}}function Qg(t,n,e,r){let i=t===0?e.inputs:e.outputs;for(let o in i)if(i.hasOwnProperty(o)){let s=i[o],a;t===0?a=n.hostDirectiveInputs??={}:a=n.hostDirectiveOutputs??={},a[s]??=[],a[s].push(r,o),Ry(n,s)}}function Ry(t,n){n==="class"?t.flags|=8:n==="style"&&(t.flags|=16)}function Xg(t,n,e){let{attrs:r,inputs:i,hostDirectiveInputs:o}=t;if(r===null||!e&&i===null||e&&o===null||Ff(t)){t.initialInputs??=[],t.initialInputs.push(null);return}let s=null,a=0;for(;a<r.length;){let l=r[a];if(l===0){a+=4;continue}else if(l===5){a+=2;continue}else if(typeof l=="number")break;if(!e&&i.hasOwnProperty(l)){let c=i[l];for(let d of c)if(d===n){s??=[],s.push(l,r[a+1]);break}}else if(e&&o.hasOwnProperty(l)){let c=o[l];for(let d=0;d<c.length;d+=2)if(c[d]===n){s??=[],s.push(c[d+1],r[a+1]);break}}a+=2}t.initialInputs??=[],t.initialInputs.push(s)}function e0(t,n,e,r,i){t.data[r]=i;let o=i.factory||(i.factory=An(i.type,!0)),s=new Ar(o,Kt(i),U,null);t.blueprint[r]=s,e[r]=s,t0(t,n,r,ry(t,e,i.hostVars,Ve),i)}function t0(t,n,e,r,i){let o=i.hostBindings;if(o){let s=t.hostBindingOpCodes;s===null&&(s=t.hostBindingOpCodes=[]);let a=~n.index;n0(s)!=a&&s.push(a),s.push(e,r,o)}}function n0(t){let n=t.length;for(;n>0;){let e=t[--n];if(typeof e=="number"&&e<0)return e}return 0}function r0(t,n,e){if(e){if(n.exportAs)for(let r=0;r<n.exportAs.length;r++)e[n.exportAs[r]]=t;Kt(n)&&(e[""]=t)}}function i0(t,n,e){t.flags|=1,t.directiveStart=n,t.directiveEnd=n+e,t.providerIndexes=n}function Qf(t,n,e,r,i,o,s,a){let l=n[M],c=l.consts,d=ct(c,s),u=Si(l,t,e,r,d);return o&&Ny(l,n,u,ct(c,a),i),u.mergedAttrs=Ei(u.mergedAttrs,u.attrs),u.attrs!==null&&sl(u,u.attrs,!1),u.mergedAttrs!==null&&sl(u,u.mergedAttrs,!0),l.queries!==null&&l.queries.elementStart(l,u),u}function Xf(t,n){mv(t,n),ou(n)&&t.queries.elementEnd(n)}function o0(t,n,e,r,i,o){let s=n.consts,a=ct(s,i),l=Si(n,t,e,r,a);if(l.mergedAttrs=Ei(l.mergedAttrs,l.attrs),o!=null){let c=ct(s,o);l.localNames=[];for(let d=0;d<c.length;d+=2)l.localNames.push(c[d],-1)}return l.attrs!==null&&sl(l,l.attrs,!1),l.mergedAttrs!==null&&sl(l,l.mergedAttrs,!0),n.queries!==null&&n.queries.elementStart(n,l),l}function Jf(t){return Ml(t)?Array.isArray(t)||!(t instanceof Map)&&Symbol.iterator in t:!1}function ky(t,n){if(Array.isArray(t))for(let e=0;e<t.length;e++)n(t[e]);else{let e=t[Symbol.iterator](),r;for(;!(r=e.next()).done;)n(r.value)}}function Ml(t){return t!==null&&(typeof t=="function"||typeof t=="object")}function Sl(t,n,e){return t[n]=e}function s0(t,n){return t[n]}function ut(t,n,e){if(e===Ve)return!1;let r=t[n];return Object.is(r,e)?!1:(t[n]=e,!0)}function eh(t,n,e,r){let i=ut(t,n,e);return ut(t,n+1,r)||i}function Oy(t,n,e,r,i){let o=eh(t,n,e,r);return ut(t,n+2,i)||o}function Xa(t,n,e){return function r(i){let o=vn(t)?_t(t.index,n):n;Kf(o,5);let s=n[we],a=Jg(n,s,e,i),l=r.__ngNextListenerFn__;for(;l;)a=Jg(n,s,l,i)&&a,l=l.__ngNextListenerFn__;return a}}function Jg(t,n,e,r){let i=x(null);try{return re(Z.OutputStart,n,e),e(r)!==!1}catch(o){return Cx(t,o),!1}finally{re(Z.OutputEnd,n,e),x(i)}}function Fy(t,n,e,r,i,o,s,a){let l=hi(t),c=!1,d=null;if(!r&&l&&(d=l0(n,e,o,t.index)),d!==null){let u=d.__ngLastListenerFn__||d;u.__ngNextListenerFn__=s,d.__ngLastListenerFn__=s,c=!0}else{let u=Ot(t,e),p=r?r(u):u;eI(e,p,o,a);let h=i.listen(p,o,a);if(!a0(o)){let m=r?b=>r(bt(b[t.index])):t.index;Py(m,n,e,o,a,h,!1)}}return c}function a0(t){return t.startsWith("animation")||t.startsWith("transition")}function l0(t,n,e,r){let i=t.cleanup;if(i!=null)for(let o=0;o<i.length-1;o+=2){let s=i[o];if(s===e&&i[o+1]===r){let a=n[ui],l=i[o+2];return a&&a.length>l?a[l]:null}typeof s=="string"&&(o+=2)}return null}function Py(t,n,e,r,i,o,s){let a=n.firstCreatePass?hu(n):null,l=fu(e),c=l.length;l.push(i,o),a&&a.push(r,t,c,(c+1)*(s?-1:1))}function ev(t,n,e,r,i,o){let s=n[e],a=n[M],c=a.data[e].outputs[r],u=s[c].subscribe(o);Py(t.index,a,n,i,o,u,!0)}var af=Symbol("BINDING");function Ly(t){return t.debugInfo?.className||t.type.name||null}var al=class extends Go{ngModule;constructor(n){super(),this.ngModule=n}resolveComponentFactory(n){let e=Yt(n);return new Hn(e,this.ngModule)}};function c0(t){return Object.keys(t).map(n=>{let[e,r,i]=t[n],o={propName:e,templateName:n,isSignal:(r&bl.SignalBased)!==0};return i&&(o.transform=i),o})}function d0(t){return Object.keys(t).map(n=>({propName:t[n],templateName:n}))}function u0(t,n,e){let r=n instanceof Ce?n:n?.injector;return r&&t.getStandaloneInjector!==null&&(r=t.getStandaloneInjector(r)||r),r?new sf(e,r):e}function f0(t){let n=t.get(Pe,null);if(n===null)throw new y(407,!1);let e=t.get(Ay,null),r=t.get(qt,null),i=t.get(jt,null,{optional:!0});return{rendererFactory:n,sanitizer:e,changeDetectionScheduler:r,ngReflect:!1,tracingService:i}}function h0(t,n){let e=Vy(t);return Gv(n,e,e==="svg"?su:e==="math"?ig:null)}function Vy(t){return(t.selectors[0][0]||"div").toLowerCase()}var Hn=class extends xl{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=c0(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=d0(this.componentDef.outputs),this.cachedOutputs}constructor(n,e){super(),this.componentDef=n,this.ngModule=e,this.componentType=n.type,this.selector=UI(n.selectors),this.ngContentSelectors=n.ngContentSelectors??[],this.isBoundToModule=!!e}create(n,e,r,i,o,s){re(Z.DynamicComponentStart);let a=x(null);try{let l=this.componentDef,c=u0(l,i||this.ngModule,n),d=f0(c),u=d.tracingService;return u&&u.componentCreate?u.componentCreate(Ly(l),()=>this.createComponentRef(d,c,e,r,o,s)):this.createComponentRef(d,c,e,r,o,s)}finally{x(a)}}createComponentRef(n,e,r,i,o,s){let a=this.componentDef,l=p0(i,a,s,o),c=n.rendererFactory.createRenderer(null,a),d=i?fx(c,i,a.encapsulation,e):h0(a,c),u=s?.some(tv)||o?.some(m=>typeof m!="function"&&m.bindings.some(tv)),p=Lf(null,l,null,512|ny(a),null,null,n,c,e,null,Vv(d,e,!0));p[ue]=d,Va(p);let h=null;try{let m=Qf(ue,p,2,"#host",()=>l.directiveRegistry,!0,0);Zv(c,d,m),Ci(d,p),wl(l,p,m),Sf(l,m,p),Xf(l,m),r!==void 0&&g0(m,this.ngContentSelectors,r),h=_t(m.index,p),p[we]=h[we],Zf(l,p,null)}catch(m){throw h!==null&&zu(h),zu(p),m}finally{re(Z.DynamicComponentEnd),ja()}return new ll(this.componentType,p,!!u)}};function p0(t,n,e,r){let i=t?["ng-version","21.2.10"]:$I(n.selectors[0]),o=null,s=null,a=0;if(e)for(let d of e)a+=d[af].requiredVars,d.create&&(d.targetIdx=0,(o??=[]).push(d)),d.update&&(d.targetIdx=0,(s??=[]).push(d));if(r)for(let d=0;d<r.length;d++){let u=r[d];if(typeof u!="function")for(let p of u.bindings){a+=p[af].requiredVars;let h=d+1;p.create&&(p.targetIdx=h,(o??=[]).push(p)),p.update&&(p.targetIdx=h,(s??=[]).push(p))}}let l=[n];if(r)for(let d of r){let u=typeof d=="function"?d:d.type,p=Gd(u);l.push(p)}return Pf(0,null,m0(o,s),1,a,l,null,null,null,[i],null)}function m0(t,n){return!t&&!n?null:e=>{if(e&1&&t)for(let r of t)r.create();if(e&2&&n)for(let r of n)r.update()}}function tv(t){let n=t[af].kind;return n==="input"||n==="twoWay"}var ll=class extends Ty{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(n,e,r){super(),this._rootLView=e,this._hasInputBindings=r,this._tNode=Na(e[M],ue),this.location=Mi(this._tNode,e),this.instance=_t(this._tNode.index,e)[we],this.hostView=this.changeDetectorRef=new Bn(e,void 0),this.componentType=n}setInput(n,e){this._hasInputBindings;let r=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(n)&&Object.is(this.previousInputValues.get(n),e))return;let i=this._rootLView,o=Yf(r,i[M],i,n,e);this.previousInputValues.set(n,e);let s=_t(r.index,i);Kf(s,1)}get injector(){return new Tr(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(n){this.hostView.onDestroy(n)}};function g0(t,n,e){let r=t.projection=[];for(let i=0;i<n.length;i++){let o=e[i];r.push(o!=null&&o.length?Array.from(o):null)}}var ht=(()=>{class t{static __NG_ELEMENT_ID__=v0}return t})();function v0(){let t=Ne();return jy(t,I())}var lf=class t extends ht{_lContainer;_hostTNode;_hostLView;constructor(n,e,r){super(),this._lContainer=n,this._hostTNode=e,this._hostLView=r}get element(){return Mi(this._hostTNode,this._hostLView)}get injector(){return new Tr(this._hostTNode,this._hostLView)}get parentInjector(){let n=wf(this._hostTNode,this._hostLView);if(yv(n)){let e=tl(n,this._hostLView),r=el(n),i=e[M].data[r+8];return new Tr(i,e)}else return new Tr(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(n){let e=nv(this._lContainer);return e!==null&&e[n]||null}get length(){return this._lContainer.length-ye}createEmbeddedView(n,e,r){let i,o;typeof r=="number"?i=r:r!=null&&(i=r.index,o=r.injector);let s=ol(this._lContainer,n.ssrId),a=n.createEmbeddedViewImpl(e||{},o,s);return this.insertImpl(a,i,wi(this._hostTNode,s)),a}createComponent(n,e,r,i,o,s,a){let l=n&&!Mw(n),c;if(l)c=e;else{let _=e||{};c=_.index,r=_.injector,i=_.projectableNodes,o=_.environmentInjector||_.ngModuleRef,s=_.directives,a=_.bindings}let d=l?n:new Hn(Yt(n)),u=r||this.parentInjector;if(!o&&d.ngModule==null){let C=(l?u:this.parentInjector).get(Ce,null);C&&(o=C)}let p=Yt(d.componentType??{}),h=ol(this._lContainer,p?.id??null),m=h?.firstChild??null,b=d.create(u,i,m,o,s,a);return this.insertImpl(b.hostView,c,wi(this._hostTNode,h)),b}insert(n,e){return this.insertImpl(n,e,!0)}insertImpl(n,e,r){let i=n._lView;if(sg(i)){let a=this.indexOf(n);if(a!==-1)this.detach(a);else{let l=i[Te],c=new t(l,l[Ze],l[Te]);c.detach(c.indexOf(n))}}let o=this._adjustIndex(e),s=this._lContainer;return Wo(s,i,o,r),n.attachToViewContainerRef(),Zd(ku(s),o,n),n}move(n,e){return this.insert(n,e)}indexOf(n){let e=nv(this._lContainer);return e!==null?e.indexOf(n):-1}remove(n){let e=this._adjustIndex(n,-1),r=Po(this._lContainer,e);r&&(_o(ku(this._lContainer),e),El(r[M],r))}detach(n){let e=this._adjustIndex(n,-1),r=Po(this._lContainer,e);return r&&_o(ku(this._lContainer),e)!=null?new Bn(r):null}_adjustIndex(n,e=0){return n??this.length+e}};function nv(t){return t[Eo]}function ku(t){return t[Eo]||(t[Eo]=[])}function jy(t,n){let e,r=n[t.index];return kt(r)?e=r:(e=wy(r,n,null,t),n[t.index]=e,Vf(n,e)),b0(e,n,t,r),new lf(e,t,n)}function y0(t,n){let e=t[se],r=e.createComment(""),i=Ot(n,t),o=e.parentNode(i);return il(e,o,r,e.nextSibling(i),!1),r}var b0=E0,_0=()=>!1;function D0(t,n,e){return _0(t,n,e)}function E0(t,n,e,r){if(t[Pn])return;let i;e.type&8?i=bt(r):i=y0(n,e),t[Pn]=i}var cf=class t{queryList;matches=null;constructor(n){this.queryList=n}clone(){return new t(this.queryList)}setDirty(){this.queryList.setDirty()}},df=class t{queries;constructor(n=[]){this.queries=n}createEmbeddedView(n){let e=n.queries;if(e!==null){let r=n.contentQueries!==null?n.contentQueries[0]:e.length,i=[];for(let o=0;o<r;o++){let s=e.getByIndex(o),a=this.queries[s.indexInDeclarationView];i.push(a.clone())}return new t(i)}return null}insertView(n){this.dirtyQueriesWithMatches(n)}detachView(n){this.dirtyQueriesWithMatches(n)}finishViewCreation(n){this.dirtyQueriesWithMatches(n)}dirtyQueriesWithMatches(n){for(let e=0;e<this.queries.length;e++)nh(n,e).matches!==null&&this.queries[e].setDirty()}},cl=class{flags;read;predicate;constructor(n,e,r=null){this.flags=e,this.read=r,typeof n=="string"?this.predicate=M0(n):this.predicate=n}},uf=class t{queries;constructor(n=[]){this.queries=n}elementStart(n,e){for(let r=0;r<this.queries.length;r++)this.queries[r].elementStart(n,e)}elementEnd(n){for(let e=0;e<this.queries.length;e++)this.queries[e].elementEnd(n)}embeddedTView(n){let e=null;for(let r=0;r<this.length;r++){let i=e!==null?e.length:0,o=this.getByIndex(r).embeddedTView(n,i);o&&(o.indexInDeclarationView=r,e!==null?e.push(o):e=[o])}return e!==null?new t(e):null}template(n,e){for(let r=0;r<this.queries.length;r++)this.queries[r].template(n,e)}getByIndex(n){return this.queries[n]}get length(){return this.queries.length}track(n){this.queries.push(n)}},ff=class t{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(n,e=-1){this.metadata=n,this._declarationNodeIndex=e}elementStart(n,e){this.isApplyingToNode(e)&&this.matchTNode(n,e)}elementEnd(n){this._declarationNodeIndex===n.index&&(this._appliesToNextNode=!1)}template(n,e){this.elementStart(n,e)}embeddedTView(n,e){return this.isApplyingToNode(n)?(this.crossesNgTemplate=!0,this.addMatch(-n.index,e),new t(this.metadata)):null}isApplyingToNode(n){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let e=this._declarationNodeIndex,r=n.parent;for(;r!==null&&r.type&8&&r.index!==e;)r=r.parent;return e===(r!==null?r.index:-1)}return this._appliesToNextNode}matchTNode(n,e){let r=this.metadata.predicate;if(Array.isArray(r))for(let i=0;i<r.length;i++){let o=r[i];this.matchTNodeWithReadOption(n,e,C0(e,o)),this.matchTNodeWithReadOption(n,e,Ka(e,n,o,!1,!1))}else r===tt?e.type&4&&this.matchTNodeWithReadOption(n,e,-1):this.matchTNodeWithReadOption(n,e,Ka(e,n,r,!1,!1))}matchTNodeWithReadOption(n,e,r){if(r!==null){let i=this.metadata.read;if(i!==null)if(i===H||i===ht||i===tt&&e.type&4)this.addMatch(e.index,-2);else{let o=Ka(e,n,i,!1,!1);o!==null&&this.addMatch(e.index,o)}else this.addMatch(e.index,r)}}addMatch(n,e){this.matches===null?this.matches=[n,e]:this.matches.push(n,e)}};function C0(t,n){let e=t.localNames;if(e!==null){for(let r=0;r<e.length;r+=2)if(e[r]===n)return e[r+1]}return null}function w0(t,n){return t.type&11?Mi(t,n):t.type&4?Il(t,n):null}function I0(t,n,e,r){return e===-1?w0(n,t):e===-2?x0(t,n,r):ko(t,t[M],e,n)}function x0(t,n,e){if(e===H)return Mi(n,t);if(e===tt)return Il(n,t);if(e===ht)return jy(n,t)}function By(t,n,e,r){let i=n[Zt].queries[r];if(i.matches===null){let o=t.data,s=e.matches,a=[];for(let l=0;s!==null&&l<s.length;l+=2){let c=s[l];if(c<0)a.push(null);else{let d=o[c];a.push(I0(n,d,s[l+1],e.metadata.read))}}i.matches=a}return i.matches}function hf(t,n,e,r){let i=t.queries.getByIndex(e),o=i.matches;if(o!==null){let s=By(t,n,i,e);for(let a=0;a<o.length;a+=2){let l=o[a];if(l>0)r.push(s[a/2]);else{let c=o[a+1],d=n[-l];for(let u=ye;u<d.length;u++){let p=d[u];p[On]===p[Te]&&hf(p[M],p,c,r)}if(d[Cr]!==null){let u=d[Cr];for(let p=0;p<u.length;p++){let h=u[p];hf(h[M],h,c,r)}}}}}return r}function th(t,n){return t[Zt].queries[n].queryList}function Hy(t,n,e){let r=new Nr((e&4)===4);return cg(t,n,r,r.destroy),(n[Zt]??=new df).queries.push(new cf(r))-1}function Uy(t,n,e){let r=ce();return r.firstCreatePass&&(zy(r,new cl(t,n,e),-1),(n&2)===2&&(r.staticViewQueries=!0)),Hy(r,I(),n)}function $y(t,n,e,r){let i=ce();if(i.firstCreatePass){let o=Ne();zy(i,new cl(n,e,r),o.index),S0(i,t),(e&2)===2&&(i.staticContentQueries=!0)}return Hy(i,I(),e)}function M0(t){return t.split(",").map(n=>n.trim())}function zy(t,n,e){t.queries===null&&(t.queries=new uf),t.queries.track(new ff(n,e))}function S0(t,n){let e=t.contentQueries||(t.contentQueries=[]),r=e.length?e[e.length-1]:-1;n!==r&&e.push(t.queries.length-1,n)}function nh(t,n){return t.queries.getByIndex(n)}function Wy(t,n){let e=t[M],r=nh(e,n);return r.crossesNgTemplate?hf(e,t,n,[]):By(e,t,r,n)}function Gy(t,n,e){let r,i=Xi(()=>{r._dirtyCounter();let o=T0(r,t);if(n&&o===void 0)throw new y(-951,!1);return o});return r=i[Ee],r._dirtyCounter=be(0),r._flatValue=void 0,i}function rh(t){return Gy(!0,!1,t)}function ih(t){return Gy(!0,!0,t)}function qy(t,n){let e=t[Ee];e._lView=I(),e._queryIndex=n,e._queryList=th(e._lView,n),e._queryList.onDirty(()=>e._dirtyCounter.update(r=>r+1))}function T0(t,n){let e=t._lView,r=t._queryIndex;if(e===void 0||r===void 0||e[N]&4)return n?void 0:ze;let i=th(e,r),o=Wy(e,r);return i.reset(o,Mv),n?i.first:i._changesDetected||t._flatValue===void 0?t._flatValue=i.toArray():t._flatValue}var Jt=class{},Yy=class{};var dl=class extends Jt{ngModuleType;_parent;_bootstrapComponents=[];_r3Injector;instance;destroyCbs=[];componentFactoryResolver=new al(this);constructor(n,e,r,i=!0){super(),this.ngModuleType=n,this._parent=e;let o=Wd(n);this._bootstrapComponents=Jv(o.bootstrap),this._r3Injector=Iu(n,e,[{provide:Jt,useValue:this},{provide:Go,useValue:this.componentFactoryResolver},...r],yo(n),new Set(["environment"])),i&&this.resolveInjectorInitializers()}resolveInjectorInitializers(){this._r3Injector.resolveInjectorInitializers(),this.instance=this._r3Injector.get(this.ngModuleType)}get injector(){return this._r3Injector}destroy(){let n=this._r3Injector;!n.destroyed&&n.destroy(),this.destroyCbs.forEach(e=>e()),this.destroyCbs=null}onDestroy(n){this.destroyCbs.push(n)}},ul=class extends Yy{moduleType;constructor(n){super(),this.moduleType=n}create(n){return new dl(this.moduleType,n,[])}};var Lo=class extends Jt{injector;componentFactoryResolver=new al(this);instance=null;constructor(n){super();let e=new vr([...n.providers,{provide:Jt,useValue:this},{provide:Go,useValue:this.componentFactoryResolver}],n.parent||ci(),n.debugName,new Set(["environment"]));this.injector=e,n.runEnvironmentInitializers&&e.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(n){this.injector.onDestroy(n)}};function Zy(t,n,e=null){return new Lo({providers:t,parent:n,debugName:e,runEnvironmentInitializers:!0}).injector}var A0=(()=>{class t{_injector;cachedInjectors=new Map;constructor(e){this._injector=e}getOrCreateStandaloneInjector(e){if(!e.standalone)return null;if(!this.cachedInjectors.has(e)){let r=Xd(!1,e.type),i=r.length>0?Zy([r],this._injector,""):null;this.cachedInjectors.set(e,i)}return this.cachedInjectors.get(e)}ngOnDestroy(){try{for(let e of this.cachedInjectors.values())e!==null&&e.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=v({token:t,providedIn:"environment",factory:()=>new t(E(Ce))})}return t})();function X(t){return jo(()=>{let n=Ky(t),e=W(D({},n),{decls:t.decls,vars:t.vars,template:t.template,consts:t.consts||null,ngContentSelectors:t.ngContentSelectors,onPush:t.changeDetection===xf.OnPush,directiveDefs:null,pipeDefs:null,dependencies:n.standalone&&t.dependencies||null,getStandaloneInjector:n.standalone?i=>i.get(A0).getOrCreateStandaloneInjector(e):null,getExternalStyles:null,signals:t.signals??!1,data:t.data||{},encapsulation:t.encapsulation||Vt.Emulated,styles:t.styles||ze,_:null,schemas:t.schemas||null,tView:null,id:""});n.standalone&&$n("NgStandalone"),Qy(e);let r=t.dependencies;return e.directiveDefs=rv(r,N0),e.pipeDefs=rv(r,Wm),e.id=O0(e),e})}function N0(t){return Yt(t)||Gd(t)}function F(t){return jo(()=>({type:t.type,bootstrap:t.bootstrap||ze,declarations:t.declarations||ze,imports:t.imports||ze,exports:t.exports||ze,transitiveCompileScopes:null,schemas:t.schemas||null,id:t.id||null}))}function R0(t,n){if(t==null)return kn;let e={};for(let r in t)if(t.hasOwnProperty(r)){let i=t[r],o,s,a,l;Array.isArray(i)?(a=i[0],o=i[1],s=i[2]??o,l=i[3]||null):(o=i,s=i,a=bl.None,l=null),e[o]=[r,a,l],n[o]=s}return e}function k0(t){if(t==null)return kn;let n={};for(let e in t)t.hasOwnProperty(e)&&(n[t[e]]=e);return n}function T(t){return jo(()=>{let n=Ky(t);return Qy(n),n})}function qo(t){return{type:t.type,name:t.name,factory:null,pure:t.pure!==!1,standalone:t.standalone??!0,onDestroy:t.type.prototype.ngOnDestroy||null}}function Ky(t){let n={};return{type:t.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:t.hostBindings||null,hostVars:t.hostVars||0,hostAttrs:t.hostAttrs||null,contentQueries:t.contentQueries||null,declaredInputs:n,inputConfig:t.inputs||kn,exportAs:t.exportAs||null,standalone:t.standalone??!0,signals:t.signals===!0,selectors:t.selectors||ze,viewQuery:t.viewQuery||null,features:t.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,inputs:R0(t.inputs,n),outputs:k0(t.outputs),debugInfo:null}}function Qy(t){t.features?.forEach(n=>n(t))}function rv(t,n){return t?()=>{let e=typeof t=="function"?t():t,r=[];for(let i of e){let o=n(i);o!==null&&r.push(o)}return r}:null}function O0(t){let n=0,e=typeof t.consts=="function"?"":t.consts,r=[t.selectors,t.ngContentSelectors,t.hostVars,t.hostAttrs,e,t.vars,t.decls,t.encapsulation,t.standalone,t.signals,t.exportAs,JSON.stringify(t.inputs),JSON.stringify(t.outputs),Object.getOwnPropertyNames(t.type.prototype),!!t.contentQueries,!!t.viewQuery];for(let o of r.join("|"))n=Math.imul(31,n)+o.charCodeAt(0)<<0;return n+=2147483648,"c"+n}function F0(t){return Object.getPrototypeOf(t.prototype).constructor}function me(t){let n=F0(t.type),e=!0,r=[t];for(;n;){let i;if(Kt(t))i=n.\u0275cmp||n.\u0275dir;else{if(n.\u0275cmp)throw new y(903,!1);i=n.\u0275dir}if(i){if(e){r.push(i);let s=t;s.inputs=Ou(t.inputs),s.declaredInputs=Ou(t.declaredInputs),s.outputs=Ou(t.outputs);let a=i.hostBindings;a&&B0(t,a);let l=i.viewQuery,c=i.contentQueries;if(l&&V0(t,l),c&&j0(t,c),P0(t,i),zm(t.outputs,i.outputs),Kt(i)&&i.data.animation){let d=t.data;d.animation=(d.animation||[]).concat(i.data.animation)}}let o=i.features;if(o)for(let s=0;s<o.length;s++){let a=o[s];a&&a.ngInherit&&a(t),a===me&&(e=!1)}}n=Object.getPrototypeOf(n)}L0(r)}function P0(t,n){for(let e in n.inputs){if(!n.inputs.hasOwnProperty(e)||t.inputs.hasOwnProperty(e))continue;let r=n.inputs[e];r!==void 0&&(t.inputs[e]=r,t.declaredInputs[e]=n.declaredInputs[e])}}function L0(t){let n=0,e=null;for(let r=t.length-1;r>=0;r--){let i=t[r];i.hostVars=n+=i.hostVars,i.hostAttrs=Ei(i.hostAttrs,e=Ei(e,i.hostAttrs))}}function Ou(t){return t===kn?{}:t===ze?[]:t}function V0(t,n){let e=t.viewQuery;e?t.viewQuery=(r,i)=>{n(r,i),e(r,i)}:t.viewQuery=n}function j0(t,n){let e=t.contentQueries;e?t.contentQueries=(r,i,o)=>{n(r,i,o),e(r,i,o)}:t.contentQueries=n}function B0(t,n){let e=t.hostBindings;e?t.hostBindings=(r,i)=>{n(r,i),e(r,i)}:t.hostBindings=n}function Xy(t,n,e,r,i,o,s,a){if(e.firstCreatePass){t.mergedAttrs=Ei(t.mergedAttrs,t.attrs);let d=t.tView=Pf(2,t,i,o,s,e.directiveRegistry,e.pipeRegistry,null,e.schemas,e.consts,null);e.queries!==null&&(e.queries.template(e,t),d.queries=e.queries.embeddedTView(t))}a&&(t.flags|=a),vi(t,!1);let l=U0(e,n,t,r);Ha()&&$f(e,n,l,t),Ci(l,n);let c=wy(l,n,l,t);n[r+ue]=c,Vf(n,c),D0(c,t,n)}function H0(t,n,e,r,i,o,s,a,l,c,d){let u=e+ue,p;return n.firstCreatePass?(p=Si(n,u,4,s||null,a||null),Fa()&&Ny(n,t,p,ct(n.consts,c),Wf),mv(n,p)):p=n.data[u],Xy(p,t,n,e,r,i,o,l),hi(p)&&wl(n,t,p),c!=null&&$o(t,p,d),p}function Ii(t,n,e,r,i,o,s,a,l,c,d){let u=e+ue,p;if(n.firstCreatePass){if(p=Si(n,u,4,s||null,a||null),c!=null){let h=ct(n.consts,c);p.localNames=[];for(let m=0;m<h.length;m+=2)p.localNames.push(h[m],-1)}}else p=n.data[u];return Xy(p,t,n,e,r,i,o,l),c!=null&&$o(t,p,d),p}function nn(t,n,e,r,i,o,s,a){let l=I(),c=ce(),d=ct(c.consts,o);return H0(l,c,t,n,e,r,i,d,void 0,s,a),nn}function Jy(t,n,e,r,i,o,s,a){let l=I(),c=ce(),d=ct(c.consts,o);return Ii(l,c,t,n,e,r,i,d,void 0,s,a),Jy}var U0=$0;function $0(t,n,e,r){return Mo(!0),n[se].createComment("")}var eb=(()=>{class t{log(e){console.log(e)}warn(e){console.warn(e)}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"platform"})}return t})();function zn(t){return typeof t=="function"&&t[Ee]!==void 0}function oh(t){return zn(t)&&typeof t.set=="function"}var Tl=new g(""),Al=new g(""),Yo=(()=>{class t{_ngZone;registry;_isZoneStable=!0;_callbacks=[];_taskTrackingZone=null;_destroyRef;constructor(e,r,i){this._ngZone=e,this.registry=r,tu()&&(this._destroyRef=f(dt,{optional:!0})??void 0),sh||(nb(i),i.addToWindow(r)),this._watchAngularEvents(),e.run(()=>{this._taskTrackingZone=typeof Zone>"u"?null:Zone.current.get("TaskTrackingZone")})}_watchAngularEvents(){let e=this._ngZone.onUnstable.subscribe({next:()=>{this._isZoneStable=!1}}),r=this._ngZone.runOutsideAngular(()=>this._ngZone.onStable.subscribe({next:()=>{A.assertNotInAngularZone(),queueMicrotask(()=>{this._isZoneStable=!0,this._runCallbacksIfReady()})}}));this._destroyRef?.onDestroy(()=>{e.unsubscribe(),r.unsubscribe()})}isStable(){return this._isZoneStable&&!this._ngZone.hasPendingMacrotasks}_runCallbacksIfReady(){if(this.isStable())queueMicrotask(()=>{for(;this._callbacks.length!==0;){let e=this._callbacks.pop();clearTimeout(e.timeoutId),e.doneCb()}});else{let e=this.getPendingTasks();this._callbacks=this._callbacks.filter(r=>r.updateCb&&r.updateCb(e)?(clearTimeout(r.timeoutId),!1):!0)}}getPendingTasks(){return this._taskTrackingZone?this._taskTrackingZone.macroTasks.map(e=>({source:e.source,creationLocation:e.creationLocation,data:e.data})):[]}addCallback(e,r,i){let o=-1;r&&r>0&&(o=setTimeout(()=>{this._callbacks=this._callbacks.filter(s=>s.timeoutId!==o),e()},r)),this._callbacks.push({doneCb:e,timeoutId:o,updateCb:i})}whenStable(e,r,i){if(i&&!this._taskTrackingZone)throw new Error('Task tracking zone is required when passing an update callback to whenStable(). Is "zone.js/plugins/task-tracking" loaded?');this.addCallback(e,r,i),this._runCallbacksIfReady()}registerApplication(e){this.registry.registerApplication(e,this)}unregisterApplication(e){this.registry.unregisterApplication(e)}findProviders(e,r,i){return[]}static \u0275fac=function(r){return new(r||t)(E(A),E(tb),E(Al))};static \u0275prov=v({token:t,factory:t.\u0275fac})}return t})(),tb=(()=>{class t{_applications=new Map;registerApplication(e,r){this._applications.set(e,r)}unregisterApplication(e){this._applications.delete(e)}unregisterAllApplications(){this._applications.clear()}getTestability(e){return this._applications.get(e)||null}getAllTestabilities(){return Array.from(this._applications.values())}getAllRootElements(){return Array.from(this._applications.keys())}findTestabilityInTree(e,r=!0){return sh?.findTestabilityInTree(this,e,r)??null}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"platform"})}return t})();function nb(t){sh=t}var sh;function Ti(t){return!!t&&typeof t.then=="function"}function ah(t){return!!t&&typeof t.subscribe=="function"}var lh=new g("");function z0(t){return li([{provide:lh,multi:!0,useValue:t}])}var ch=(()=>{class t{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((e,r)=>{this.resolve=e,this.reject=r});appInits=f(lh,{optional:!0})??[];injector=f(B);constructor(){}runInitializers(){if(this.initialized)return;let e=[];for(let i of this.appInits){let o=di(this.injector,i);if(Ti(o))e.push(o);else if(ah(o)){let s=new Promise((a,l)=>{o.subscribe({complete:a,error:l})});e.push(s)}}let r=()=>{this.done=!0,this.resolve()};Promise.all(e).then(()=>{r()}).catch(i=>{this.reject(i)}),e.length===0&&r(),this.initialized=!0}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),rb=new g("");function ib(){ad(()=>{let t="";throw new y(600,t)})}function ob(t){return t.isBoundToModule}var W0=10;var Et=(()=>{class t{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=f(jn);afterRenderManager=f(Dl);zonelessEnabled=f(So);rootEffectScheduler=f($a);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=!1;afterTick=new w;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=f(Mr);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(te(e=>!e))}constructor(){f(jt,{optional:!0})}whenStable(){let e;return new Promise(r=>{e=this.isStable.subscribe({next:i=>{i&&r()}})}).finally(()=>{e.unsubscribe()})}_injector=f(Ce);_rendererFactory=null;get injector(){return this._injector}bootstrap(e,r){return this.bootstrapImpl(e,r)}bootstrapImpl(e,r,i=B.NULL){return this._injector.get(A).run(()=>{re(Z.BootstrapComponentStart);let s=e instanceof xl;if(!this._injector.get(ch).done){let m="";throw new y(405,m)}let l;s?l=e:l=this._injector.get(Go).resolveComponentFactory(e),this.componentTypes.push(l.componentType);let c=ob(l)?void 0:this._injector.get(Jt),d=r||l.selector,u=l.create(i,[],d,c),p=u.location.nativeElement,h=u.injector.get(Tl,null);return h?.registerApplication(p),u.onDestroy(()=>{this.detachView(u.hostView),Ro(this.components,u),h?.unregisterApplication(p)}),this._loadComponent(u),re(Z.BootstrapComponentEnd,u),u})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){re(Z.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(_l.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw re(Z.ChangeDetectionEnd),new y(101,!1);let e=x(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,x(e),this.afterTick.next(),re(Z.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(Pe,null,{optional:!0}));let e=0;for(;this.dirtyFlags!==0&&e++<W0;){re(Z.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{re(Z.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let e=!1;if(this.dirtyFlags&7){let r=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:i}of this.allViews){if(!r&&!Co(i))continue;let o=r&&!this.zonelessEnabled?0:1;_y(i,o),e=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}e||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:e})=>Co(e))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(e){let r=e;this._views.push(r),r.attachToAppRef(this)}detachView(e){let r=e;Ro(this._views,r),r.detachFromAppRef()}_loadComponent(e){this.attachView(e.hostView);try{this.tick()}catch(i){this.internalErrorHandler(i)}this.components.push(e),this._injector.get(rb,[]).forEach(i=>i(e))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(e=>e()),this._views.slice().forEach(e=>e.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(e){return this._destroyListeners.push(e),()=>Ro(this._destroyListeners,e)}destroy(){if(this._destroyed)throw new y(406,!1);let e=this._injector;e.destroy&&!e.destroyed&&e.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();function Ro(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}function Me(t,n,e,r){let i=I(),o=Ln();if(ut(i,o,n)){let s=ce(),a=xo();_x(a,i,t,n,e,r)}return Me}var pf=class{destroy(n){}updateValue(n,e){}swap(n,e){let r=Math.min(n,e),i=Math.max(n,e),o=this.detach(i);if(i-r>1){let s=this.detach(r);this.attach(r,o),this.attach(i,s)}else this.attach(r,o)}move(n,e){this.attach(e,this.detach(n))}};function Fu(t,n,e,r,i){return t===e&&Object.is(n,r)?1:Object.is(i(t,n),i(e,r))?-1:0}function G0(t,n,e,r){let i,o,s=0,a=t.length-1,l=void 0;if(Array.isArray(n)){x(r);let c=n.length-1;for(x(null);s<=a&&s<=c;){let d=t.at(s),u=n[s],p=Fu(s,d,s,u,e);if(p!==0){p<0&&t.updateValue(s,u),s++;continue}let h=t.at(a),m=n[c],b=Fu(a,h,c,m,e);if(b!==0){b<0&&t.updateValue(a,m),a--,c--;continue}let _=e(s,d),C=e(a,h),Q=e(s,u);if(Object.is(Q,C)){let He=e(c,m);Object.is(He,_)?(t.swap(s,a),t.updateValue(a,m),c--,a--):t.move(a,s),t.updateValue(s,u),s++;continue}if(i??=new fl,o??=ov(t,s,a,e),mf(t,i,s,Q))t.updateValue(s,u),s++,a++;else if(o.has(Q))i.set(_,t.detach(s)),a--;else{let He=t.create(s,n[s]);t.attach(s,He),s++,a++}}for(;s<=c;)iv(t,i,e,s,n[s]),s++}else if(n!=null){x(r);let c=n[Symbol.iterator]();x(null);let d=c.next();for(;!d.done&&s<=a;){let u=t.at(s),p=d.value,h=Fu(s,u,s,p,e);if(h!==0)h<0&&t.updateValue(s,p),s++,d=c.next();else{i??=new fl,o??=ov(t,s,a,e);let m=e(s,p);if(mf(t,i,s,m))t.updateValue(s,p),s++,a++,d=c.next();else if(!o.has(m))t.attach(s,t.create(s,p)),s++,a++,d=c.next();else{let b=e(s,u);i.set(b,t.detach(s)),a--}}}for(;!d.done;)iv(t,i,e,t.length,d.value),d=c.next()}for(;s<=a;)t.destroy(t.detach(a--));i?.forEach(c=>{t.destroy(c)})}function mf(t,n,e,r){return n!==void 0&&n.has(r)?(t.attach(e,n.get(r)),n.delete(r),!0):!1}function iv(t,n,e,r,i){if(mf(t,n,r,e(r,i)))t.updateValue(r,i);else{let o=t.create(r,i);t.attach(r,o)}}function ov(t,n,e,r){let i=new Set;for(let o=n;o<=e;o++)i.add(r(o,t.at(o)));return i}var fl=class{kvMap=new Map;_vMap=void 0;has(n){return this.kvMap.has(n)}delete(n){if(!this.has(n))return!1;let e=this.kvMap.get(n);return this._vMap!==void 0&&this._vMap.has(e)?(this.kvMap.set(n,this._vMap.get(e)),this._vMap.delete(e)):this.kvMap.delete(n),!0}get(n){return this.kvMap.get(n)}set(n,e){if(this.kvMap.has(n)){let r=this.kvMap.get(n);this._vMap===void 0&&(this._vMap=new Map);let i=this._vMap;for(;i.has(r);)r=i.get(r);i.set(r,e)}else this.kvMap.set(n,e)}forEach(n){for(let[e,r]of this.kvMap)if(n(r,e),this._vMap!==void 0){let i=this._vMap;for(;i.has(r);)r=i.get(r),n(r,e)}}};function he(t,n,e,r,i,o,s,a){$n("NgControlFlow");let l=I(),c=ce(),d=ct(c.consts,o);return Ii(l,c,t,n,e,r,i,d,256,s,a),dh}function dh(t,n,e,r,i,o,s,a){$n("NgControlFlow");let l=I(),c=ce(),d=ct(c.consts,o);return Ii(l,c,t,n,e,r,i,d,512,s,a),dh}function pe(t,n){$n("NgControlFlow");let e=I(),r=Ln(),i=e[r]!==Ve?e[r]:-1,o=i!==-1?hl(e,ue+i):void 0,s=0;if(ut(e,r,t)){let a=x(null);try{if(o!==void 0&&xy(o,s),t!==-1){let l=ue+t,c=hl(e,l),d=bf(e[M],l),u=Sy(c,d,e),p=zo(e,d,n,{dehydratedView:u});Wo(c,p,s,wi(d,u))}}finally{x(a)}}else if(o!==void 0){let a=Iy(o,s);a!==void 0&&(a[we]=n)}}var gf=class{lContainer;$implicit;$index;constructor(n,e,r){this.lContainer=n,this.$implicit=e,this.$index=r}get $count(){return this.lContainer.length-ye}};function q0(t,n){return n}var vf=class{hasEmptyBlock;trackByFn;liveCollection;constructor(n,e,r){this.hasEmptyBlock=n,this.trackByFn=e,this.liveCollection=r}};function Y0(t,n,e,r,i,o,s,a,l,c,d,u,p){$n("NgControlFlow");let h=I(),m=ce(),b=l!==void 0,_=I(),C=a?s.bind(_[Ke][we]):s,Q=new vf(b,C);_[ue+t]=Q,Ii(h,m,t+1,n,e,r,i,ct(m.consts,o),256),b&&Ii(h,m,t+2,l,c,d,u,ct(m.consts,p),512)}var yf=class extends pf{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(n,e,r){super(),this.lContainer=n,this.hostLView=e,this.templateTNode=r}get length(){return this.lContainer.length-ye}at(n){return this.getLView(n)[we].$implicit}attach(n,e){let r=e[br];this.needsIndexUpdate||=n!==this.length,Wo(this.lContainer,e,n,wi(this.templateTNode,r)),K0(this.lContainer,n)}detach(n){return this.needsIndexUpdate||=n!==this.length-1,Q0(this.lContainer,n),X0(this.lContainer,n)}create(n,e){let r=ol(this.lContainer,this.templateTNode.tView.ssrId);return zo(this.hostLView,this.templateTNode,new gf(this.lContainer,e,n),{dehydratedView:r})}destroy(n){El(n[M],n)}updateValue(n,e){this.getLView(n)[we].$implicit=e}reset(){this.needsIndexUpdate=!1}updateIndexes(){if(this.needsIndexUpdate)for(let n=0;n<this.length;n++)this.getLView(n)[we].$index=n}getLView(n){return J0(this.lContainer,n)}};function Z0(t){let n=x(null),e=Ft();try{let r=I(),i=r[M],o=r[e],s=e+1,a=hl(r,s);if(o.liveCollection===void 0){let c=bf(i,s);o.liveCollection=new yf(a,r,c)}else o.liveCollection.reset();let l=o.liveCollection;if(G0(l,t,o.trackByFn,n),l.updateIndexes(),o.hasEmptyBlock){let c=Ln(),d=l.length===0;if(ut(r,c,d)){let u=e+2,p=hl(r,u);if(d){let h=bf(i,u),m=Sy(p,h,r),b=zo(r,h,void 0,{dehydratedView:m});Wo(p,b,0,wi(h,m))}else i.firstUpdatePass&&zx(p),xy(p,0)}}}finally{x(n)}}function hl(t,n){return t[n]}function K0(t,n){if(t.length<=ye)return;let e=ye+n,r=t[e],i=r?r[Fn]:void 0;if(r&&i&&i.detachedLeaveAnimationFns&&i.detachedLeaveAnimationFns.length>0){let o=r[pn];XI(o,i),Rr.delete(r[mn]),i.detachedLeaveAnimationFns=void 0}}function Q0(t,n){if(t.length<=ye)return;let e=ye+n,r=t[e],i=r?r[Fn]:void 0;i&&i.leave&&i.leave.size>0&&(i.detachedLeaveAnimationFns=[])}function X0(t,n){return Po(t,n)}function J0(t,n){return Iy(t,n)}function bf(t,n){return Na(t,n)}function nt(t,n,e){let r=I(),i=Ln();if(ut(r,i,n)){let o=ce(),s=xo();hy(s,r,t,n,r[se],e)}return nt}function _f(t,n,e,r,i){Yf(n,t,e,i?"class":"style",r)}function G(t,n,e,r){let i=I(),o=i[M],s=t+ue,a=o.firstCreatePass?Qf(s,i,2,n,Wf,Fa(),e,r):o.data[s];if(vn(a)){let l=i[Rt].tracingService;if(l&&l.componentCreate){let c=o.data[a.directiveStart+a.componentOffset];return l.componentCreate(Ly(c),()=>(sv(t,n,i,a,r),G))}}return sv(t,n,i,a,r),G}function sv(t,n,e,r,i){if(Gf(r,e,t,n,sb),hi(r)){let o=e[M];wl(o,e,r),Sf(o,r,e)}i!=null&&$o(e,r)}function J(){let t=ce(),n=Ne(),e=qf(n);return t.firstCreatePass&&Xf(t,e),gu(e)&&vu(),pu(),e.classesWithoutHost!=null&&kw(e)&&_f(t,e,I(),e.classesWithoutHost,!0),e.stylesWithoutHost!=null&&Ow(e)&&_f(t,e,I(),e.stylesWithoutHost,!1),J}function Qe(t,n,e,r){return G(t,n,e,r),J(),Qe}function Ct(t,n,e,r){let i=I(),o=i[M],s=t+ue,a=o.firstCreatePass?o0(s,o,2,n,e,r):o.data[s];return Gf(a,i,t,n,sb),r!=null&&$o(i,a),Ct}function wt(){let t=Ne(),n=qf(t);return gu(n)&&vu(),pu(),wt}function rt(t,n,e,r){return Ct(t,n,e,r),wt(),rt}var sb=(t,n,e,r,i)=>(Mo(!0),Gv(n[se],r,wg()));function uh(t,n,e){let r=I(),i=r[M],o=t+ue,s=i.firstCreatePass?Qf(o,r,8,"ng-container",Wf,Fa(),n,e):i.data[o];if(Gf(s,r,t,"ng-container",eM),hi(s)){let a=r[M];wl(a,r,s),Sf(a,s,r)}return e!=null&&$o(r,s),uh}function fh(){let t=ce(),n=Ne(),e=qf(n);return t.firstCreatePass&&Xf(t,e),fh}function ab(t,n,e){return uh(t,n,e),fh(),ab}var eM=(t,n,e,r,i)=>(Mo(!0),xI(n[se],""));function Zo(){return I()}function Pr(t,n,e){let r=I(),i=Ln();if(ut(r,i,n)){let o=ce(),s=xo();py(s,r,t,n,r[se],e)}return Pr}var To=void 0;function tM(t){let n=Math.floor(Math.abs(t)),e=t.toString().replace(/^[^.]*\.?/,"").length;return n===1&&e===0?1:5}var nM=["en",[["a","p"],["AM","PM"]],[["AM","PM"]],[["S","M","T","W","T","F","S"],["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],["Su","Mo","Tu","We","Th","Fr","Sa"]],To,[["J","F","M","A","M","J","J","A","S","O","N","D"],["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],["January","February","March","April","May","June","July","August","September","October","November","December"]],To,[["B","A"],["BC","AD"],["Before Christ","Anno Domini"]],0,[6,0],["M/d/yy","MMM d, y","MMMM d, y","EEEE, MMMM d, y"],["h:mm\u202Fa","h:mm:ss\u202Fa","h:mm:ss\u202Fa z","h:mm:ss\u202Fa zzzz"],["{1}, {0}",To,To,To],[".",",",";","%","+","-","E","\xD7","\u2030","\u221E","NaN",":"],["#,##0.###","#,##0%","\xA4#,##0.00","#E0"],"USD","$","US Dollar",{},"ltr",tM],Pu={};function it(t){let n=rM(t),e=av(n);if(e)return e;let r=n.split("-")[0];if(e=av(r),e)return e;if(r==="en")return nM;throw new y(701,!1)}function av(t){return t in Pu||(Pu[t]=Ae.ng&&Ae.ng.common&&Ae.ng.common.locales&&Ae.ng.common.locales[t]),Pu[t]}var _e=(function(t){return t[t.LocaleId=0]="LocaleId",t[t.DayPeriodsFormat=1]="DayPeriodsFormat",t[t.DayPeriodsStandalone=2]="DayPeriodsStandalone",t[t.DaysFormat=3]="DaysFormat",t[t.DaysStandalone=4]="DaysStandalone",t[t.MonthsFormat=5]="MonthsFormat",t[t.MonthsStandalone=6]="MonthsStandalone",t[t.Eras=7]="Eras",t[t.FirstDayOfWeek=8]="FirstDayOfWeek",t[t.WeekendRange=9]="WeekendRange",t[t.DateFormat=10]="DateFormat",t[t.TimeFormat=11]="TimeFormat",t[t.DateTimeFormat=12]="DateTimeFormat",t[t.NumberSymbols=13]="NumberSymbols",t[t.NumberFormats=14]="NumberFormats",t[t.CurrencyCode=15]="CurrencyCode",t[t.CurrencySymbol=16]="CurrencySymbol",t[t.CurrencyName=17]="CurrencyName",t[t.Currencies=18]="Currencies",t[t.Directionality=19]="Directionality",t[t.PluralCase=20]="PluralCase",t[t.ExtraData=21]="ExtraData",t})(_e||{});function rM(t){return t.toLowerCase().replace(/_/g,"-")}var Ko="en-US";var iM=Ko;function lb(t){typeof t=="string"&&(iM=t.toLowerCase().replace(/_/g,"-"))}function ke(t,n,e){let r=I(),i=ce(),o=Ne();return db(i,r,r[se],o,t,n,e),ke}function cb(t,n,e){let r=I(),i=ce(),o=Ne();return(o.type&3||e)&&Fy(o,i,r,e,r[se],t,n,Xa(o,r,n)),cb}function db(t,n,e,r,i,o,s){let a=!0,l=null;if((r.type&3||s)&&(l??=Xa(r,n,o),Fy(r,t,n,s,e,i,o,l)&&(a=!1)),a){let c=r.outputs?.[i],d=r.hostDirectiveOutputs?.[i];if(d&&d.length)for(let u=0;u<d.length;u+=2){let p=d[u],h=d[u+1];l??=Xa(r,n,o),ev(r,n,p,h,i,l)}if(c&&c.length)for(let u of c)l??=Xa(r,n,o),ev(r,n,u,i,i,l)}}function De(t=1){return Eg(t)}function oM(t,n){let e=null,r=LI(t);for(let i=0;i<n.length;i++){let o=n[i];if(o==="*"){e=i;continue}if(r===null?ty(t,o,!0):BI(r,o))return i}return e}function Oe(t){let n=I()[Ke][Ze];if(!n.projection){let e=t?t.length:1,r=n.projection=Qm(e,null),i=r.slice(),o=n.child;for(;o!==null;){if(o.type!==128){let s=t?oM(o,t):0;s!==null&&(i[s]?i[s].projectionNext=o:r[s]=o,i[s]=o)}o=o.next}}}function z(t,n=0,e,r,i,o){let s=I(),a=ce(),l=r?t+1:null;l!==null&&Ii(s,a,l,r,i,o,null,e);let c=Si(a,ue+t,16,null,e||null);c.projection===null&&(c.projection=n),_u();let u=!s[br]||mu();s[Ke][Ze].projection[c.projection]===null&&l!==null?sM(s,a,l):u&&!vl(c)&&cx(a,s,c)}function sM(t,n,e){let r=ue+e,i=n.data[r],o=t[r],s=ol(o,i.tView.ssrId),a=zo(t,i,void 0,{dehydratedView:s});Wo(o,a,0,wi(i,s))}function Ai(t,n,e,r){return $y(t,n,e,r),Ai}function It(t,n,e){return Uy(t,n,e),It}function ie(t){let n=I(),e=ce(),r=La();Io(r+1);let i=nh(e,r);if(t.dirty&&og(n)===((i.metadata.flags&2)===2)){if(i.matches===null)t.reset([]);else{let o=Wy(n,r);t.reset(o,Mv),t.notifyOnChanges()}return!0}return!1}function oe(){return th(I(),La())}function Nl(t,n,e,r,i){return qy(n,$y(t,e,r,i)),Nl}function Rl(t,n,e,r){return qy(t,Uy(n,e,r)),Rl}function kl(t=1){Io(La()+t)}function Ni(t){let n=hg();return Ra(n,ue+t)}function qa(t,n){return t<<17|n<<2}function kr(t){return t>>17&32767}function aM(t){return(t&2)==2}function lM(t,n){return t&131071|n<<17}function Df(t){return t|2}function xi(t){return(t&131068)>>2}function Lu(t,n){return t&-131069|n<<2}function cM(t){return(t&1)===1}function Ef(t){return t|1}function dM(t,n,e,r,i,o){let s=o?n.classBindings:n.styleBindings,a=kr(s),l=xi(s);t[r]=e;let c=!1,d;if(Array.isArray(e)){let u=e;d=u[1],(d===null||si(u,d)>0)&&(c=!0)}else d=e;if(i)if(l!==0){let p=kr(t[a+1]);t[r+1]=qa(p,a),p!==0&&(t[p+1]=Lu(t[p+1],r)),t[a+1]=lM(t[a+1],r)}else t[r+1]=qa(a,0),a!==0&&(t[a+1]=Lu(t[a+1],r)),a=r;else t[r+1]=qa(l,0),a===0?a=r:t[l+1]=Lu(t[l+1],r),l=r;c&&(t[r+1]=Df(t[r+1])),lv(t,d,r,!0),lv(t,d,r,!1),uM(n,d,t,r,o),s=qa(a,l),o?n.classBindings=s:n.styleBindings=s}function uM(t,n,e,r,i){let o=i?t.residualClasses:t.residualStyles;o!=null&&typeof n=="string"&&si(o,n)>=0&&(e[r+1]=Ef(e[r+1]))}function lv(t,n,e,r){let i=t[e+1],o=n===null,s=r?kr(i):xi(i),a=!1;for(;s!==0&&(a===!1||o);){let l=t[s],c=t[s+1];fM(l,n)&&(a=!0,t[s+1]=r?Ef(c):Df(c)),s=r?kr(c):xi(c)}a&&(t[e+1]=r?Df(i):Ef(i))}function fM(t,n){return t===null||n==null||(Array.isArray(t)?t[1]:t)===n?!0:Array.isArray(t)&&typeof n=="string"?si(t,n)>=0:!1}var Lt={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function hM(t){return t.substring(Lt.key,Lt.keyEnd)}function pM(t){return mM(t),ub(t,fb(t,0,Lt.textEnd))}function ub(t,n){let e=Lt.textEnd;return e===n?-1:(n=Lt.keyEnd=gM(t,Lt.key=n,e),fb(t,n,e))}function mM(t){Lt.key=0,Lt.keyEnd=0,Lt.value=0,Lt.valueEnd=0,Lt.textEnd=t.length}function fb(t,n,e){for(;n<e&&t.charCodeAt(n)<=32;)n++;return n}function gM(t,n,e){for(;n<e&&t.charCodeAt(n)>32;)n++;return n}function hh(t,n,e){return hb(t,n,e,!1),hh}function q(t,n){return hb(t,n,null,!0),q}function Lr(t){yM(wM,vM,t,!0)}function vM(t,n){for(let e=pM(n);e>=0;e=ub(n,e))Sa(t,hM(n),!0)}function hb(t,n,e,r){let i=I(),o=ce(),s=wo(2);if(o.firstUpdatePass&&mb(o,t,s,r),n!==Ve&&ut(i,s,n)){let a=o.data[Ft()];gb(o,a,i,i[se],t,i[s+1]=xM(n,e),r,s)}}function yM(t,n,e,r){let i=ce(),o=wo(2);i.firstUpdatePass&&mb(i,null,o,r);let s=I();if(e!==Ve&&ut(s,o,e)){let a=i.data[Ft()];if(vb(a,r)&&!pb(i,o)){let l=r?a.classesWithoutHost:a.stylesWithoutHost;l!==null&&(e=Ca(l,e||"")),_f(i,a,s,e,r)}else IM(i,a,s,s[se],s[o+1],s[o+1]=CM(t,n,e),r,o)}}function pb(t,n){return n>=t.expandoStartIndex}function mb(t,n,e,r){let i=t.data;if(i[e+1]===null){let o=i[Ft()],s=pb(t,e);vb(o,r)&&n===null&&!s&&(n=!1),n=bM(i,o,n,r),dM(i,o,n,e,s,r)}}function bM(t,n,e,r){let i=yg(t),o=r?n.residualClasses:n.residualStyles;if(i===null)(r?n.classBindings:n.styleBindings)===0&&(e=Vu(null,t,n,e,r),e=Vo(e,n.attrs,r),o=null);else{let s=n.directiveStylingLast;if(s===-1||t[s]!==i)if(e=Vu(i,t,n,e,r),o===null){let l=_M(t,n,r);l!==void 0&&Array.isArray(l)&&(l=Vu(null,t,n,l[1],r),l=Vo(l,n.attrs,r),DM(t,n,r,l))}else o=EM(t,n,r)}return o!==void 0&&(r?n.residualClasses=o:n.residualStyles=o),e}function _M(t,n,e){let r=e?n.classBindings:n.styleBindings;if(xi(r)!==0)return t[kr(r)]}function DM(t,n,e,r){let i=e?n.classBindings:n.styleBindings;t[kr(i)]=r}function EM(t,n,e){let r,i=n.directiveEnd;for(let o=1+n.directiveStylingLast;o<i;o++){let s=t[o].hostAttrs;r=Vo(r,s,e)}return Vo(r,n.attrs,e)}function Vu(t,n,e,r,i){let o=null,s=e.directiveEnd,a=e.directiveStylingLast;for(a===-1?a=e.directiveStart:a++;a<s&&(o=n[a],r=Vo(r,o.hostAttrs,i),o!==t);)a++;return t!==null&&(e.directiveStylingLast=a),r}function Vo(t,n,e){let r=e?1:2,i=-1;if(n!==null)for(let o=0;o<n.length;o++){let s=n[o];typeof s=="number"?i=s:i===r&&(Array.isArray(t)||(t=t===void 0?[]:["",t]),Sa(t,s,e?!0:n[++o]))}return t===void 0?null:t}function CM(t,n,e){if(e==null||e==="")return ze;let r=[],i=Dt(e);if(Array.isArray(i))for(let o=0;o<i.length;o++)t(r,i[o],!0);else if(i instanceof Set)for(let o of i)t(r,o,!0);else if(typeof i=="object")for(let o in i)i.hasOwnProperty(o)&&t(r,o,i[o]);else typeof i=="string"&&n(r,i);return r}function wM(t,n,e){let r=String(n);r!==""&&!r.includes(" ")&&Sa(t,r,e)}function IM(t,n,e,r,i,o,s,a){i===Ve&&(i=ze);let l=0,c=0,d=0<i.length?i[0]:null,u=0<o.length?o[0]:null;for(;d!==null||u!==null;){let p=l<i.length?i[l+1]:void 0,h=c<o.length?o[c+1]:void 0,m=null,b;d===u?(l+=2,c+=2,p!==h&&(m=u,b=h)):u===null||d!==null&&d<u?(l+=2,m=d):(c+=2,m=u,b=h),m!==null&&gb(t,n,e,r,m,b,s,a),d=l<i.length?i[l]:null,u=c<o.length?o[c]:null}}function gb(t,n,e,r,i,o,s,a){if(!(n.type&3))return;let l=t.data,c=l[a+1],d=cM(c)?cv(l,n,e,i,xi(c),s):void 0;if(!pl(d)){pl(o)||aM(c)&&(o=cv(l,null,e,i,a,s));let u=au(Ft(),e);ux(r,s,u,i,o)}}function cv(t,n,e,r,i,o){let s=n===null,a;for(;i>0;){let l=t[i],c=Array.isArray(l),d=c?l[1]:l,u=d===null,p=e[i+1];p===Ve&&(p=u?ze:void 0);let h=u?Ta(p,r):d===r?p:void 0;if(c&&!pl(h)&&(h=Ta(l,r)),pl(h)&&(a=h,s))return a;let m=t[i+1];i=s?kr(m):xi(m)}if(n!==null){let l=o?n.residualClasses:n.residualStyles;l!=null&&(a=Ta(l,r))}return a}function pl(t){return t!==void 0}function xM(t,n){return t==null||t===""||(typeof n=="string"?t=t+n:typeof t=="object"&&(t=yo(Dt(t)))),t}function vb(t,n){return(t.flags&(n?8:16))!==0}function Bt(t,n=""){let e=I(),r=ce(),i=t+ue,o=r.firstCreatePass?Si(r,i,1,n,null):r.data[i],s=MM(r,e,o,n);e[i]=s,Ha()&&$f(r,e,s,o),vi(o,!1)}var MM=(t,n,e,r)=>(Mo(!0),wI(n[se],r));function yb(t,n,e,r=""){return ut(t,Ln(),e)?n+hn(e)+r:Ve}function SM(t,n,e,r,i,o=""){let s=Eu(),a=eh(t,s,e,i);return wo(2),a?n+hn(e)+r+hn(i)+o:Ve}function TM(t,n,e,r,i,o,s,a=""){let l=Eu(),c=Oy(t,l,e,i,s);return wo(3),c?n+hn(e)+r+hn(i)+o+hn(s)+a:Ve}function Vr(t){return Wn("",t),Vr}function Wn(t,n,e){let r=I(),i=yb(r,t,n,e);return i!==Ve&&ph(r,Ft(),i),Wn}function bb(t,n,e,r,i){let o=I(),s=SM(o,t,n,e,r,i);return s!==Ve&&ph(o,Ft(),s),bb}function _b(t,n,e,r,i,o,s){let a=I(),l=TM(a,t,n,e,r,i,o,s);return l!==Ve&&ph(a,Ft(),l),_b}function ph(t,n,e){let r=au(n,t);II(t[se],r,e)}function Db(t,n,e){oh(n)&&(n=n());let r=I(),i=Ln();if(ut(r,i,n)){let o=ce(),s=xo();hy(s,r,t,n,r[se],e)}return Db}function AM(t,n){let e=oh(t);return e&&t.set(n),e}function Eb(t,n){let e=I(),r=ce(),i=Ne();return db(r,e,e[se],i,t,n),Eb}function NM(t,n,e=""){return yb(I(),t,n,e)}function dv(t,n,e){let r=ce();r.firstCreatePass&&Cb(n,r.data,r.blueprint,Kt(t),e)}function Cb(t,n,e,r,i){if(t=Le(t),Array.isArray(t))for(let o=0;o<t.length;o++)Cb(t[o],n,e,r,i);else{let o=ce(),s=I(),a=Ne(),l=gr(t)?t:Le(t.provide),c=eu(t),d=a.providerIndexes&1048575,u=a.directiveStart,p=a.providerIndexes>>20;if(gr(t)||!t.multi){let h=new Ar(c,i,U,null),m=Bu(l,n,i?d:d+p,u);m===-1?(Uu(rl(a,s),o,l),ju(o,t,n.length),n.push(l),a.directiveStart++,a.directiveEnd++,i&&(a.providerIndexes+=1048576),e.push(h),s.push(h)):(e[m]=h,s[m]=h)}else{let h=Bu(l,n,d+p,u),m=Bu(l,n,d,d+p),b=h>=0&&e[h],_=m>=0&&e[m];if(i&&!_||!i&&!b){Uu(rl(a,s),o,l);let C=OM(i?kM:RM,e.length,i,r,c,t);!i&&_&&(e[m].providerFactory=C),ju(o,t,n.length,0),n.push(l),a.directiveStart++,a.directiveEnd++,i&&(a.providerIndexes+=1048576),e.push(C),s.push(C)}else{let C=wb(e[i?m:h],c,!i&&r);ju(o,t,h>-1?h:m,C)}!i&&r&&_&&e[m].componentProviders++}}}function ju(t,n,e,r){let i=gr(n),o=ng(n);if(i||o){let l=(o?Le(n.useClass):n).prototype.ngOnDestroy;if(l){let c=t.destroyHooks||(t.destroyHooks=[]);if(!i&&n.multi){let d=c.indexOf(e);d===-1?c.push(e,[r,l]):c[d+1].push(r,l)}else c.push(e,l)}}}function wb(t,n,e){return e&&t.componentProviders++,t.multi.push(n)-1}function Bu(t,n,e,r){for(let i=e;i<r;i++)if(n[i]===t)return i;return-1}function RM(t,n,e,r,i){return Cf(this.multi,[])}function kM(t,n,e,r,i){let o=this.multi,s;if(this.providerFactory){let a=this.providerFactory.componentProviders,l=ko(r,r[M],this.providerFactory.index,i);s=l.slice(0,a),Cf(o,s);for(let c=a;c<l.length;c++)s.push(l[c])}else s=[],Cf(o,s);return s}function Cf(t,n){for(let e=0;e<t.length;e++){let r=t[e];n.push(r())}return n}function OM(t,n,e,r,i,o){let s=new Ar(t,e,U,null);return s.multi=[],s.index=n,s.componentProviders=0,wb(s,i,r&&!e),s}function je(t,n){return e=>{e.providersResolver=(r,i)=>dv(r,i?i(t):t,!1),n&&(e.viewProvidersResolver=(r,i)=>dv(r,i?i(n):n,!0))}}function FM(t,n){let e=xr()+t,r=I();return r[e]===Ve?Sl(r,e,n()):s0(r,e)}function PM(t,n,e){return Ib(I(),xr(),t,n,e)}function LM(t,n,e,r){return xb(I(),xr(),t,n,e,r)}function VM(t,n,e,r,i){return jM(I(),xr(),t,n,e,r,i)}function mh(t,n){let e=t[n];return e===Ve?void 0:e}function Ib(t,n,e,r,i,o){let s=n+e;return ut(t,s,i)?Sl(t,s+1,o?r.call(o,i):r(i)):mh(t,s+1)}function xb(t,n,e,r,i,o,s){let a=n+e;return eh(t,a,i,o)?Sl(t,a+2,s?r.call(s,i,o):r(i,o)):mh(t,a+2)}function jM(t,n,e,r,i,o,s,a){let l=n+e;return Oy(t,l,i,o,s)?Sl(t,l+3,a?r.call(a,i,o,s):r(i,o,s)):mh(t,l+3)}function BM(t,n){let e=ce(),r,i=t+ue;e.firstCreatePass?(r=HM(n,e.pipeRegistry),e.data[i]=r,r.onDestroy&&(e.destroyHooks??=[]).push(i,r.onDestroy)):r=e.data[i];let o=r.factory||(r.factory=An(r.type,!0)),s,a=qe(U);try{let l=nl(!1),c=o();return nl(l),lu(e,I(),i,c),c}finally{qe(a)}}function HM(t,n){if(n)for(let e=n.length-1;e>=0;e--){let r=n[e];if(t===r.name)return r}}function UM(t,n,e){let r=t+ue,i=I(),o=Ra(i,r);return Mb(i,r)?Ib(i,xr(),n,o.transform,e,o):o.transform(e)}function $M(t,n,e,r){let i=t+ue,o=I(),s=Ra(o,i);return Mb(o,i)?xb(o,xr(),n,s.transform,e,r,s):s.transform(e,r)}function Mb(t,n){return t[M].data[n].pure}function gh(t,n){return Il(t,n)}var ml=class{ngModuleFactory;componentFactories;constructor(n,e){this.ngModuleFactory=n,this.componentFactories=e}},zM=(()=>{class t{compileModuleSync(e){return new ul(e)}compileModuleAsync(e){return Promise.resolve(this.compileModuleSync(e))}compileModuleAndAllComponentsSync(e){let r=this.compileModuleSync(e),i=Wd(e),o=Jv(i.declarations).reduce((s,a)=>{let l=Yt(a);return l&&s.push(new Hn(l)),s},[]);return new ml(r,o)}compileModuleAndAllComponentsAsync(e){return Promise.resolve(this.compileModuleAndAllComponentsSync(e))}clearCache(){}clearCacheFor(e){}getModuleId(e){}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var Sb=(()=>{class t{applicationErrorHandler=f(jn);appRef=f(Et);taskService=f(Mr);ngZone=f(A);zonelessEnabled=f(So);tracing=f(jt,{optional:!0});zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new ee;angularZoneId=this.zoneIsDefined?this.ngZone._inner?.get(go):null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(f(Tu,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let e=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(e);return}this.switchToMicrotaskScheduler(),this.taskService.remove(e)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let e=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(e)})})}notify(e){if(!this.zonelessEnabled&&e===5)return;switch(e){case 0:{this.appRef.dirtyFlags|=2;break}case 3:case 2:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2;break}case 12:{this.appRef.dirtyFlags|=16;break}case 13:{this.appRef.dirtyFlags|=2;break}case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick())return;let r=this.useMicrotaskScheduler?Sg:xu;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.zoneIsDefined&&Zone.current.get(go+this.angularZoneId))}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let e=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(r){this.applicationErrorHandler(r)}finally{this.taskService.remove(e),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let e=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(e)}}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();function Tb(){return[{provide:qt,useExisting:Sb},{provide:A,useClass:vo},{provide:So,useValue:!0}]}function WM(){return typeof $localize<"u"&&$localize.locale||Ko}var Ri=new g("",{factory:()=>f(Ri,{optional:!0,skipSelf:!0})||WM()});function xt(t){return jm(t)}function Ht(t,n){return Xi(t,n?.equal)}var GM=t=>t;function qM(t,n){if(typeof t=="function"){let e=xd(t,GM,n?.equal);return Ab(e,n?.debugName)}else{let e=xd(t.source,t.computation,t.equal);return Ab(e,t.debugName)}}function Ab(t,n){let e=t[Ee],r=t;return r.set=i=>Lm(e,i),r.update=i=>Vm(e,i),r.asReadonly=Ua.bind(t),r}var Vb=Symbol("InputSignalNode#UNSET"),nS=W(D({},Ji),{transformFn:void 0,applyValueToInputSignal(t,n){ir(t,n)}});function jb(t,n){let e=Object.create(nS);e.value=t,e.transformFn=n?.transform;function r(){if(xn(e),e.value===Vb){let i=null;throw new y(-950,i)}return e.value}return r[Ee]=e,r}var ki=class{attributeName;constructor(n){this.attributeName=n}__NG_ELEMENT_ID__=()=>If(this.attributeName);toString(){return`HostAttributeToken ${this.attributeName}`}};function Nb(t,n){return jb(t,n)}function rS(t){return jb(Vb,t)}var yz=(Nb.required=rS,Nb);function Rb(t,n){return rh(n)}function iS(t,n){return ih(n)}var Xo=(Rb.required=iS,Rb);function kb(t,n){return rh(n)}function oS(t,n){return ih(n)}var Bb=(kb.required=oS,kb);var yh=new g(""),sS=new g("");function Qo(t){return!t.moduleRef}function aS(t){let n=Qo(t)?t.r3Injector:t.moduleRef.injector,e=n.get(A);return e.run(()=>{Qo(t)?t.r3Injector.resolveInjectorInitializers():t.moduleRef.resolveInjectorInitializers();let r=n.get(jn),i;if(e.runOutsideAngular(()=>{i=e.onError.subscribe({next:r})}),Qo(t)){let o=()=>n.destroy(),s=t.platformInjector.get(yh);s.add(o),n.onDestroy(()=>{i.unsubscribe(),s.delete(o)})}else{let o=()=>t.moduleRef.destroy(),s=t.platformInjector.get(yh);s.add(o),t.moduleRef.onDestroy(()=>{Ro(t.allPlatformModules,t.moduleRef),i.unsubscribe(),s.delete(o)})}return cS(r,e,()=>{let o=n.get(Mr),s=o.add(),a=n.get(ch);return a.runInitializers(),a.donePromise.then(()=>{let l=n.get(Ri,Ko);if(lb(l||Ko),!n.get(sS,!0))return Qo(t)?n.get(Et):(t.allPlatformModules.push(t.moduleRef),t.moduleRef);if(Qo(t)){let d=n.get(Et);return t.rootComponent!==void 0&&d.bootstrap(t.rootComponent),d}else return lS?.(t.moduleRef,t.allPlatformModules),t.moduleRef}).finally(()=>{o.remove(s)})})})}var lS;function cS(t,n,e){try{let r=e();return Ti(r)?r.catch(i=>{throw n.runOutsideAngular(()=>t(i)),i}):r}catch(r){throw n.runOutsideAngular(()=>t(r)),r}}var Ol=null;function dS(t=[],n){return B.create({name:n,providers:[{provide:Do,useValue:"platform"},{provide:yh,useValue:new Set([()=>Ol=null])},...t]})}function uS(t=[]){if(Ol)return Ol;let n=dS(t);return Ol=n,ib(),fS(n),n}function fS(t){let n=t.get(gl,null);di(t,()=>{n?.forEach(e=>e())})}var hS=1e4;var bz=hS-1e3;var pt=(()=>{class t{static __NG_ELEMENT_ID__=pS}return t})();function pS(t){return mS(Ne(),I(),(t&16)===16)}function mS(t,n,e){if(vn(t)&&!e){let r=_t(t.index,n);return new Bn(r,r)}else if(t.type&175){let r=n[Ke];return new Bn(r,n)}return null}var bh=class{supports(n){return Jf(n)}create(n){return new _h(n)}},gS=(t,n)=>n,_h=class{length=0;collection;_linkedRecords=null;_unlinkedRecords=null;_previousItHead=null;_itHead=null;_itTail=null;_additionsHead=null;_additionsTail=null;_movesHead=null;_movesTail=null;_removalsHead=null;_removalsTail=null;_identityChangesHead=null;_identityChangesTail=null;_trackByFn;constructor(n){this._trackByFn=n||gS}forEachItem(n){let e;for(e=this._itHead;e!==null;e=e._next)n(e)}forEachOperation(n){let e=this._itHead,r=this._removalsHead,i=0,o=null;for(;e||r;){let s=!r||e&&e.currentIndex<Ob(r,i,o)?e:r,a=Ob(s,i,o),l=s.currentIndex;if(s===r)i--,r=r._nextRemoved;else if(e=e._next,s.previousIndex==null)i++;else{o||(o=[]);let c=a-i,d=l-i;if(c!=d){for(let p=0;p<c;p++){let h=p<o.length?o[p]:o[p]=0,m=h+p;d<=m&&m<c&&(o[p]=h+1)}let u=s.previousIndex;o[u]=d-c}}a!==l&&n(s,a,l)}}forEachPreviousItem(n){let e;for(e=this._previousItHead;e!==null;e=e._nextPrevious)n(e)}forEachAddedItem(n){let e;for(e=this._additionsHead;e!==null;e=e._nextAdded)n(e)}forEachMovedItem(n){let e;for(e=this._movesHead;e!==null;e=e._nextMoved)n(e)}forEachRemovedItem(n){let e;for(e=this._removalsHead;e!==null;e=e._nextRemoved)n(e)}forEachIdentityChange(n){let e;for(e=this._identityChangesHead;e!==null;e=e._nextIdentityChange)n(e)}diff(n){if(n==null&&(n=[]),!Jf(n))throw new y(900,!1);return this.check(n)?this:null}onDestroy(){}check(n){this._reset();let e=this._itHead,r=!1,i,o,s;if(Array.isArray(n)){this.length=n.length;for(let a=0;a<this.length;a++)o=n[a],s=this._trackByFn(a,o),e===null||!Object.is(e.trackById,s)?(e=this._mismatch(e,o,s,a),r=!0):(r&&(e=this._verifyReinsertion(e,o,s,a)),Object.is(e.item,o)||this._addIdentityChange(e,o)),e=e._next}else i=0,ky(n,a=>{s=this._trackByFn(i,a),e===null||!Object.is(e.trackById,s)?(e=this._mismatch(e,a,s,i),r=!0):(r&&(e=this._verifyReinsertion(e,a,s,i)),Object.is(e.item,a)||this._addIdentityChange(e,a)),e=e._next,i++}),this.length=i;return this._truncate(e),this.collection=n,this.isDirty}get isDirty(){return this._additionsHead!==null||this._movesHead!==null||this._removalsHead!==null||this._identityChangesHead!==null}_reset(){if(this.isDirty){let n;for(n=this._previousItHead=this._itHead;n!==null;n=n._next)n._nextPrevious=n._next;for(n=this._additionsHead;n!==null;n=n._nextAdded)n.previousIndex=n.currentIndex;for(this._additionsHead=this._additionsTail=null,n=this._movesHead;n!==null;n=n._nextMoved)n.previousIndex=n.currentIndex;this._movesHead=this._movesTail=null,this._removalsHead=this._removalsTail=null,this._identityChangesHead=this._identityChangesTail=null}}_mismatch(n,e,r,i){let o;return n===null?o=this._itTail:(o=n._prev,this._remove(n)),n=this._unlinkedRecords===null?null:this._unlinkedRecords.get(r,null),n!==null?(Object.is(n.item,e)||this._addIdentityChange(n,e),this._reinsertAfter(n,o,i)):(n=this._linkedRecords===null?null:this._linkedRecords.get(r,i),n!==null?(Object.is(n.item,e)||this._addIdentityChange(n,e),this._moveAfter(n,o,i)):n=this._addAfter(new Dh(e,r),o,i)),n}_verifyReinsertion(n,e,r,i){let o=this._unlinkedRecords===null?null:this._unlinkedRecords.get(r,null);return o!==null?n=this._reinsertAfter(o,n._prev,i):n.currentIndex!=i&&(n.currentIndex=i,this._addToMoves(n,i)),n}_truncate(n){for(;n!==null;){let e=n._next;this._addToRemovals(this._unlink(n)),n=e}this._unlinkedRecords!==null&&this._unlinkedRecords.clear(),this._additionsTail!==null&&(this._additionsTail._nextAdded=null),this._movesTail!==null&&(this._movesTail._nextMoved=null),this._itTail!==null&&(this._itTail._next=null),this._removalsTail!==null&&(this._removalsTail._nextRemoved=null),this._identityChangesTail!==null&&(this._identityChangesTail._nextIdentityChange=null)}_reinsertAfter(n,e,r){this._unlinkedRecords!==null&&this._unlinkedRecords.remove(n);let i=n._prevRemoved,o=n._nextRemoved;return i===null?this._removalsHead=o:i._nextRemoved=o,o===null?this._removalsTail=i:o._prevRemoved=i,this._insertAfter(n,e,r),this._addToMoves(n,r),n}_moveAfter(n,e,r){return this._unlink(n),this._insertAfter(n,e,r),this._addToMoves(n,r),n}_addAfter(n,e,r){return this._insertAfter(n,e,r),this._additionsTail===null?this._additionsTail=this._additionsHead=n:this._additionsTail=this._additionsTail._nextAdded=n,n}_insertAfter(n,e,r){let i=e===null?this._itHead:e._next;return n._next=i,n._prev=e,i===null?this._itTail=n:i._prev=n,e===null?this._itHead=n:e._next=n,this._linkedRecords===null&&(this._linkedRecords=new Fl),this._linkedRecords.put(n),n.currentIndex=r,n}_remove(n){return this._addToRemovals(this._unlink(n))}_unlink(n){this._linkedRecords!==null&&this._linkedRecords.remove(n);let e=n._prev,r=n._next;return e===null?this._itHead=r:e._next=r,r===null?this._itTail=e:r._prev=e,n}_addToMoves(n,e){return n.previousIndex===e||(this._movesTail===null?this._movesTail=this._movesHead=n:this._movesTail=this._movesTail._nextMoved=n),n}_addToRemovals(n){return this._unlinkedRecords===null&&(this._unlinkedRecords=new Fl),this._unlinkedRecords.put(n),n.currentIndex=null,n._nextRemoved=null,this._removalsTail===null?(this._removalsTail=this._removalsHead=n,n._prevRemoved=null):(n._prevRemoved=this._removalsTail,this._removalsTail=this._removalsTail._nextRemoved=n),n}_addIdentityChange(n,e){return n.item=e,this._identityChangesTail===null?this._identityChangesTail=this._identityChangesHead=n:this._identityChangesTail=this._identityChangesTail._nextIdentityChange=n,n}},Dh=class{item;trackById;currentIndex=null;previousIndex=null;_nextPrevious=null;_prev=null;_next=null;_prevDup=null;_nextDup=null;_prevRemoved=null;_nextRemoved=null;_nextAdded=null;_nextMoved=null;_nextIdentityChange=null;constructor(n,e){this.item=n,this.trackById=e}},Eh=class{_head=null;_tail=null;add(n){this._head===null?(this._head=this._tail=n,n._nextDup=null,n._prevDup=null):(this._tail._nextDup=n,n._prevDup=this._tail,n._nextDup=null,this._tail=n)}get(n,e){let r;for(r=this._head;r!==null;r=r._nextDup)if((e===null||e<=r.currentIndex)&&Object.is(r.trackById,n))return r;return null}remove(n){let e=n._prevDup,r=n._nextDup;return e===null?this._head=r:e._nextDup=r,r===null?this._tail=e:r._prevDup=e,this._head===null}},Fl=class{map=new Map;put(n){let e=n.trackById,r=this.map.get(e);r||(r=new Eh,this.map.set(e,r)),r.add(n)}get(n,e){let r=n,i=this.map.get(r);return i?i.get(n,e):null}remove(n){let e=n.trackById;return this.map.get(e).remove(n)&&this.map.delete(e),n}get isEmpty(){return this.map.size===0}clear(){this.map.clear()}};function Ob(t,n,e){let r=t.previousIndex;if(r===null)return r;let i=0;return e&&r<e.length&&(i=e[r]),r+n+i}var Ch=class{supports(n){return n instanceof Map||Ml(n)}create(){return new wh}},wh=class{_records=new Map;_mapHead=null;_appendAfter=null;_previousMapHead=null;_changesHead=null;_changesTail=null;_additionsHead=null;_additionsTail=null;_removalsHead=null;get isDirty(){return this._additionsHead!==null||this._changesHead!==null||this._removalsHead!==null}forEachItem(n){let e;for(e=this._mapHead;e!==null;e=e._next)n(e)}forEachPreviousItem(n){let e;for(e=this._previousMapHead;e!==null;e=e._nextPrevious)n(e)}forEachChangedItem(n){let e;for(e=this._changesHead;e!==null;e=e._nextChanged)n(e)}forEachAddedItem(n){let e;for(e=this._additionsHead;e!==null;e=e._nextAdded)n(e)}forEachRemovedItem(n){let e;for(e=this._removalsHead;e!==null;e=e._nextRemoved)n(e)}diff(n){if(!n)n=new Map;else if(!(n instanceof Map||Ml(n)))throw new y(900,!1);return this.check(n)?this:null}check(n){this._reset();let e=this._mapHead;if(this._appendAfter=null,this._forEach(n,(r,i)=>{if(e&&e.key===i)this._maybeAddToChanges(e,r),this._appendAfter=e,e=e._next;else{let o=this._getOrCreateRecordForKey(i,r);e=this._insertBeforeOrAppend(e,o)}}),e){e._prev&&(e._prev._next=null),this._removalsHead=e;for(let r=e;r!==null;r=r._nextRemoved)r===this._mapHead&&(this._mapHead=null),this._records.delete(r.key),r._nextRemoved=r._next,r.previousValue=r.currentValue,r.currentValue=null,r._prev=null,r._next=null}return this._changesTail&&(this._changesTail._nextChanged=null),this._additionsTail&&(this._additionsTail._nextAdded=null),this.isDirty}_insertBeforeOrAppend(n,e){if(n){let r=n._prev;return e._next=n,e._prev=r,n._prev=e,r&&(r._next=e),n===this._mapHead&&(this._mapHead=e),this._appendAfter=n,n}return this._appendAfter?(this._appendAfter._next=e,e._prev=this._appendAfter):this._mapHead=e,this._appendAfter=e,null}_getOrCreateRecordForKey(n,e){if(this._records.has(n)){let i=this._records.get(n);this._maybeAddToChanges(i,e);let o=i._prev,s=i._next;return o&&(o._next=s),s&&(s._prev=o),i._next=null,i._prev=null,i}let r=new Ih(n);return this._records.set(n,r),r.currentValue=e,this._addToAdditions(r),r}_reset(){if(this.isDirty){let n;for(this._previousMapHead=this._mapHead,n=this._previousMapHead;n!==null;n=n._next)n._nextPrevious=n._next;for(n=this._changesHead;n!==null;n=n._nextChanged)n.previousValue=n.currentValue;for(n=this._additionsHead;n!=null;n=n._nextAdded)n.previousValue=n.currentValue;this._changesHead=this._changesTail=null,this._additionsHead=this._additionsTail=null,this._removalsHead=null}}_maybeAddToChanges(n,e){Object.is(e,n.currentValue)||(n.previousValue=n.currentValue,n.currentValue=e,this._addToChanges(n))}_addToAdditions(n){this._additionsHead===null?this._additionsHead=this._additionsTail=n:(this._additionsTail._nextAdded=n,this._additionsTail=n)}_addToChanges(n){this._changesHead===null?this._changesHead=this._changesTail=n:(this._changesTail._nextChanged=n,this._changesTail=n)}_forEach(n,e){n instanceof Map?n.forEach(e):Object.keys(n).forEach(r=>e(n[r],r))}},Ih=class{key;previousValue=null;currentValue=null;_nextPrevious=null;_next=null;_prev=null;_nextAdded=null;_nextRemoved=null;_nextChanged=null;constructor(n){this.key=n}};function Fb(){return new Pl([new bh])}var Pl=(()=>{class t{factories;static \u0275prov=v({token:t,providedIn:"root",factory:Fb});constructor(e){this.factories=e}static create(e,r){if(r!=null){let i=r.factories.slice();e=e.concat(i)}return new t(e)}static extend(e){return{provide:t,useFactory:()=>{let r=f(t,{optional:!0,skipSelf:!0});return t.create(e,r||Fb())}}}find(e){let r=this.factories.find(i=>i.supports(e));if(r!=null)return r;throw new y(901,!1)}}return t})();function Pb(){return new Sh([new Ch])}var Sh=(()=>{class t{static \u0275prov=v({token:t,providedIn:"root",factory:Pb});factories;constructor(e){this.factories=e}static create(e,r){if(r){let i=r.factories.slice();e=e.concat(i)}return new t(e)}static extend(e){return{provide:t,useFactory:()=>{let r=f(t,{optional:!0,skipSelf:!0});return t.create(e,r||Pb())}}}find(e){let r=this.factories.find(i=>i.supports(e));if(r)return r;throw new y(901,!1)}}return t})();var Hb=(()=>{class t{constructor(e){}static \u0275fac=function(r){return new(r||t)(E(Et))};static \u0275mod=F({type:t});static \u0275inj=R({})}return t})();function Ub(t){let{rootComponent:n,appProviders:e,platformProviders:r,platformRef:i}=t;re(Z.BootstrapApplicationStart);try{let o=i?.injector??uS(r),s=[Tb(),Ag,...e||[]],a=new Lo({providers:s,parent:o,debugName:"",runEnvironmentInitializers:!1});return aS({r3Injector:a.injector,platformInjector:o,rootComponent:n})}catch(o){return Promise.reject(o)}finally{re(Z.BootstrapApplicationEnd)}}function K(t){return typeof t=="boolean"?t:t!=null&&t!=="false"}function Oi(t,n=NaN){return!isNaN(parseFloat(t))&&!isNaN(Number(t))?Number(t):n}var vh=Symbol("NOT_SET"),$b=new Set,vS=W(D({},Ji),{kind:"afterRenderEffectPhase",consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,value:vh,cleanup:null,consumerMarkedDirty(){if(this.sequence.impl.executing){if(this.sequence.lastPhase===null||this.sequence.lastPhase<this.phase)return;this.sequence.erroredOrDestroyed=!0}this.sequence.scheduler.notify(7)},phaseFn(t){if(this.sequence.lastPhase=this.phase,!this.dirty)return this.signal;if(this.dirty=!1,this.value!==vh&&!Zr(this))return this.signal;try{for(let i of this.cleanup??$b)i()}finally{this.cleanup?.clear()}let n=[];t!==void 0&&n.push(t),n.push(this.registerCleanupFn);let e=an(this),r;try{r=this.userFn.apply(null,n)}finally{Mn(this,e)}return(this.value===vh||!this.equal(this.value,r))&&(this.value=r,this.version++),this.signal}}),xh=class extends Oo{scheduler;lastPhase=null;nodes=[void 0,void 0,void 0,void 0];onDestroyFns=null;constructor(n,e,r,i,o,s=null){super(n,[void 0,void 0,void 0,void 0],r,!1,o.get(dt),s),this.scheduler=i;for(let a of Bf){let l=e[a];if(l===void 0)continue;let c=Object.create(vS);c.sequence=this,c.phase=a,c.userFn=l,c.dirty=!0,c.signal=()=>(xn(c),c.value),c.signal[Ee]=c,c.registerCleanupFn=d=>(c.cleanup??=new Set).add(d),this.nodes[a]=c,this.hooks[a]=d=>c.phaseFn(d)}}afterRun(){super.afterRun(),this.lastPhase=null}destroy(){if(this.onDestroyFns!==null)for(let n of this.onDestroyFns)n();super.destroy();for(let n of this.nodes)if(n)try{for(let e of n.cleanup??$b)e()}finally{Sn(n)}}};function zb(t,n){let e=n?.injector??f(B),r=e.get(qt),i=e.get(Dl),o=e.get(jt,null,{optional:!0});i.impl??=e.get(Hf);let s=t;typeof s=="function"&&(s={mixedReadWrite:t});let a=e.get(yi,null,{optional:!0}),l=new xh(i.impl,[s.earlyRead,s.write,s.mixedReadWrite,s.read],a?.view,r,e,o?.snapshot(null));return i.impl.register(l),l}function Ll(t,n){let e=Yt(t),r=n.elementInjector||ci();return new Hn(e).create(r,n.projectableNodes,n.hostElement,n.environmentInjector,n.directives,n.bindings)}function _z(t){let n=Yt(t);if(!n)return null;let e=new Hn(n);return{get selector(){return e.selector},get type(){return e.componentType},get inputs(){return e.inputs},get outputs(){return e.outputs},get ngContentSelectors(){return e.ngContentSelectors},get isStandalone(){return n.standalone},get isSignal(){return n.signals}}}var Wb=null;function mt(){return Wb}function Th(t){Wb??=t}var Jo=class{},Gn=(()=>{class t{historyGo(e){throw new Error("")}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:()=>f(Gb),providedIn:"platform"})}return t})(),yS=new g(""),Gb=(()=>{class t extends Gn{_location;_history;_doc=f(S);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return mt().getBaseHref(this._doc)}onPopState(e){let r=mt().getGlobalEventTarget(this._doc,"window");return r.addEventListener("popstate",e,!1),()=>r.removeEventListener("popstate",e)}onHashChange(e){let r=mt().getGlobalEventTarget(this._doc,"window");return r.addEventListener("hashchange",e,!1),()=>r.removeEventListener("hashchange",e)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(e){this._location.pathname=e}pushState(e,r,i){this._history.pushState(e,r,i)}replaceState(e,r,i){this._history.replaceState(e,r,i)}forward(){this._history.forward()}back(){this._history.back()}historyGo(e=0){this._history.go(e)}getState(){return this._history.state}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:()=>new t,providedIn:"platform"})}return t})();function Vl(t,n){return t?n?t.endsWith("/")?n.startsWith("/")?t+n.slice(1):t+n:n.startsWith("/")?t+n:`${t}/${n}`:t:n}function qb(t){let n=t.search(/#|\?|$/);return t[n-1]==="/"?t.slice(0,n-1)+t.slice(n):t}function Ut(t){return t&&t[0]!=="?"?`?${t}`:t}var Fi=(()=>{class t{historyGo(e){throw new Error("")}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:()=>f(Zb),providedIn:"root"})}return t})(),jl=new g(""),Zb=(()=>{class t extends Fi{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,r){super(),this._platformLocation=e,this._baseHref=r??this._platformLocation.getBaseHrefFromDOM()??f(S).location?.origin??""}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return Vl(this._baseHref,e)}path(e=!1){let r=this._platformLocation.pathname+Ut(this._platformLocation.search),i=this._platformLocation.hash;return i&&e?`${r}${i}`:r}pushState(e,r,i,o){let s=this.prepareExternalUrl(i+Ut(o));this._platformLocation.pushState(e,r,s)}replaceState(e,r,i,o){let s=this.prepareExternalUrl(i+Ut(o));this._platformLocation.replaceState(e,r,s)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(r){return new(r||t)(E(Gn),E(jl,8))};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var Bl=(()=>{class t{_subject=new w;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let r=this._locationStrategy.getBaseHref();this._basePath=DS(qb(Yb(r))),this._locationStrategy.onPopState(i=>{this._subject.next({url:this.path(!0),pop:!0,state:i.state,type:i.type})})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,r=""){return this.path()==this.normalize(e+Ut(r))}normalize(e){return t.stripTrailingSlash(_S(this._basePath,Yb(e)))}prepareExternalUrl(e){return e&&e[0]!=="/"&&(e="/"+e),this._locationStrategy.prepareExternalUrl(e)}go(e,r="",i=null){this._locationStrategy.pushState(i,"",e,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Ut(r)),i)}replaceState(e,r="",i=null){this._locationStrategy.replaceState(i,"",e,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Ut(r)),i)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(r=>{this._notifyUrlChangeListeners(r.url,r.state)}),()=>{let r=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(r,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e="",r){this._urlChangeListeners.forEach(i=>i(e,r))}subscribe(e,r,i){return this._subject.subscribe({next:e,error:r??void 0,complete:i??void 0})}static normalizeQueryParams=Ut;static joinWithSlash=Vl;static stripTrailingSlash=qb;static \u0275fac=function(r){return new(r||t)(E(Fi))};static \u0275prov=v({token:t,factory:()=>bS(),providedIn:"root"})}return t})();function bS(){return new Bl(E(Fi))}function _S(t,n){if(!t||!n.startsWith(t))return n;let e=n.substring(t.length);return e===""||["/",";","?","#"].includes(e[0])?e:n}function Yb(t){return t.replace(/\/index.html$/,"")}function DS(t){if(new RegExp("^(https?:)?//").test(t)){let[,e]=t.split(/\/\/[^\/]+/);return e}return t}var ES=(()=>{class t extends Fi{_platformLocation;_baseHref="";_removeListenerFns=[];constructor(e,r){super(),this._platformLocation=e,r!=null&&(this._baseHref=r)}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}path(e=!1){let r=this._platformLocation.hash??"#";return r.length>0?r.substring(1):r}prepareExternalUrl(e){let r=Vl(this._baseHref,e);return r.length>0?"#"+r:r}pushState(e,r,i,o){let s=this.prepareExternalUrl(i+Ut(o))||this._platformLocation.pathname;this._platformLocation.pushState(e,r,s)}replaceState(e,r,i,o){let s=this.prepareExternalUrl(i+Ut(o))||this._platformLocation.pathname;this._platformLocation.replaceState(e,r,s)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(r){return new(r||t)(E(Gn),E(jl,8))};static \u0275prov=v({token:t,factory:t.\u0275fac})}return t})();var Ph=(function(t){return t[t.Decimal=0]="Decimal",t[t.Percent=1]="Percent",t[t.Currency=2]="Currency",t[t.Scientific=3]="Scientific",t})(Ph||{});var Ge=(function(t){return t[t.Format=0]="Format",t[t.Standalone=1]="Standalone",t})(Ge||{}),ae=(function(t){return t[t.Narrow=0]="Narrow",t[t.Abbreviated=1]="Abbreviated",t[t.Wide=2]="Wide",t[t.Short=3]="Short",t})(ae||{}),ot=(function(t){return t[t.Short=0]="Short",t[t.Medium=1]="Medium",t[t.Long=2]="Long",t[t.Full=3]="Full",t})(ot||{}),st={Decimal:0,Group:1,List:2,PercentSign:3,PlusSign:4,MinusSign:5,Exponential:6,SuperscriptingExponent:7,PerMille:8,Infinity:9,NaN:10,TimeSeparator:11,CurrencyDecimal:12,CurrencyGroup:13};function n_(t){return it(t)[_e.LocaleId]}function r_(t,n,e){let r=it(t),i=[r[_e.DayPeriodsFormat],r[_e.DayPeriodsStandalone]],o=Mt(i,n);return Mt(o,e)}function i_(t,n,e){let r=it(t),i=[r[_e.DaysFormat],r[_e.DaysStandalone]],o=Mt(i,n);return Mt(o,e)}function o_(t,n,e){let r=it(t),i=[r[_e.MonthsFormat],r[_e.MonthsStandalone]],o=Mt(i,n);return Mt(o,e)}function s_(t,n){let r=it(t)[_e.Eras];return Mt(r,n)}function es(t,n){let e=it(t);return Mt(e[_e.DateFormat],n)}function ts(t,n){let e=it(t);return Mt(e[_e.TimeFormat],n)}function ns(t,n){let r=it(t)[_e.DateTimeFormat];return Mt(r,n)}function rn(t,n){let e=it(t),r=e[_e.NumberSymbols][n];if(typeof r>"u"){if(n===st.CurrencyDecimal)return e[_e.NumberSymbols][st.Decimal];if(n===st.CurrencyGroup)return e[_e.NumberSymbols][st.Group]}return r}function a_(t,n){return it(t)[_e.NumberFormats][n]}function l_(t){if(!t[_e.ExtraData])throw new y(2303,!1)}function c_(t){let n=it(t);return l_(n),(n[_e.ExtraData][2]||[]).map(r=>typeof r=="string"?Ah(r):[Ah(r[0]),Ah(r[1])])}function d_(t,n,e){let r=it(t);l_(r);let i=[r[_e.ExtraData][0],r[_e.ExtraData][1]],o=Mt(i,n)||[];return Mt(o,e)||[]}function Mt(t,n){for(let e=n;e>-1;e--)if(typeof t[e]<"u")return t[e];throw new y(2304,!1)}function Ah(t){let[n,e]=t.split(":");return{hours:+n,minutes:+e}}var CS=/^(\d{4,})-?(\d\d)-?(\d\d)(?:T(\d\d)(?::?(\d\d)(?::?(\d\d)(?:\.(\d+))?)?)?(Z|([+-])(\d\d):?(\d\d))?)?$/,Hl={},wS=/((?:[^BEGHLMOSWYZabcdhmswyz']+)|(?:'(?:[^']|'')*')|(?:G{1,5}|y{1,4}|Y{1,4}|M{1,5}|L{1,5}|w{1,2}|W{1}|d{1,2}|E{1,6}|c{1,6}|a{1,5}|b{1,5}|B{1,5}|h{1,2}|H{1,2}|m{1,2}|s{1,2}|S{1,3}|z{1,4}|Z{1,5}|O{1,4}))([\s\S]*)/;function u_(t,n,e,r){let i=kS(t);n=Dn(e,n)||n;let s=[],a;for(;n;)if(a=wS.exec(n),a){s=s.concat(a.slice(1));let d=s.pop();if(!d)break;n=d}else{s.push(n);break}let l=i.getTimezoneOffset();r&&(l=h_(r,l),i=RS(i,r));let c="";return s.forEach(d=>{let u=AS(d);c+=u?u(i,e,l):d==="''"?"'":d.replace(/(^'|'$)/g,"").replace(/''/g,"'")}),c}function Gl(t,n,e){let r=new Date(0);return r.setFullYear(t,n,e),r.setHours(0,0,0),r}function Dn(t,n){let e=n_(t);if(Hl[e]??={},Hl[e][n])return Hl[e][n];let r="";switch(n){case"shortDate":r=es(t,ot.Short);break;case"mediumDate":r=es(t,ot.Medium);break;case"longDate":r=es(t,ot.Long);break;case"fullDate":r=es(t,ot.Full);break;case"shortTime":r=ts(t,ot.Short);break;case"mediumTime":r=ts(t,ot.Medium);break;case"longTime":r=ts(t,ot.Long);break;case"fullTime":r=ts(t,ot.Full);break;case"short":let i=Dn(t,"shortTime"),o=Dn(t,"shortDate");r=Ul(ns(t,ot.Short),[i,o]);break;case"medium":let s=Dn(t,"mediumTime"),a=Dn(t,"mediumDate");r=Ul(ns(t,ot.Medium),[s,a]);break;case"long":let l=Dn(t,"longTime"),c=Dn(t,"longDate");r=Ul(ns(t,ot.Long),[l,c]);break;case"full":let d=Dn(t,"fullTime"),u=Dn(t,"fullDate");r=Ul(ns(t,ot.Full),[d,u]);break}return r&&(Hl[e][n]=r),r}function Ul(t,n){return n&&(t=t.replace(/\{([^}]+)}/g,function(e,r){return n!=null&&r in n?n[r]:e})),t}function $t(t,n,e="-",r,i){let o="";(t<0||i&&t<=0)&&(i?t=-t+1:(t=-t,o=e));let s=String(t);for(;s.length<n;)s="0"+s;return r&&(s=s.slice(s.length-n)),o+s}function IS(t,n){return $t(t,3).substring(0,n)}function Se(t,n,e=0,r=!1,i=!1){return function(o,s){let a=xS(t,o);if((e>0||a>-e)&&(a+=e),t===3)a===0&&e===-12&&(a=12);else if(t===6)return IS(a,n);let l=rn(s,st.MinusSign);return $t(a,n,l,r,i)}}function xS(t,n){switch(t){case 0:return n.getFullYear();case 1:return n.getMonth();case 2:return n.getDate();case 3:return n.getHours();case 4:return n.getMinutes();case 5:return n.getSeconds();case 6:return n.getMilliseconds();case 7:return n.getDay();default:throw new y(2301,!1)}}function de(t,n,e=Ge.Format,r=!1){return function(i,o){return MS(i,o,t,n,e,r)}}function MS(t,n,e,r,i,o){switch(e){case 2:return o_(n,i,r)[t.getMonth()];case 1:return i_(n,i,r)[t.getDay()];case 0:let s=t.getHours(),a=t.getMinutes();if(o){let c=c_(n),d=d_(n,i,r),u=c.findIndex(p=>{if(Array.isArray(p)){let[h,m]=p,b=s>=h.hours&&a>=h.minutes,_=s<m.hours||s===m.hours&&a<m.minutes;if(h.hours<m.hours){if(b&&_)return!0}else if(b||_)return!0}else if(p.hours===s&&p.minutes===a)return!0;return!1});if(u!==-1)return d[u]}return r_(n,i,r)[s<12?0:1];case 3:return s_(n,r)[t.getFullYear()<=0?0:1];default:let l=e;throw new y(2302,!1)}}function $l(t){return function(n,e,r){let i=-1*r,o=rn(e,st.MinusSign),s=i>0?Math.floor(i/60):Math.ceil(i/60);switch(t){case 0:return(i>=0?"+":"")+$t(s,2,o)+$t(Math.abs(i%60),2,o);case 1:return"GMT"+(i>=0?"+":"")+$t(s,1,o);case 2:return"GMT"+(i>=0?"+":"")+$t(s,2,o)+":"+$t(Math.abs(i%60),2,o);case 3:return r===0?"Z":(i>=0?"+":"")+$t(s,2,o)+":"+$t(Math.abs(i%60),2,o);default:throw new y(2310,!1)}}}var SS=0,Wl=4;function TS(t){let n=Gl(t,SS,1).getDay();return Gl(t,0,1+(n<=Wl?Wl:Wl+7)-n)}function f_(t){let n=t.getDay(),e=n===0?-3:Wl-n;return Gl(t.getFullYear(),t.getMonth(),t.getDate()+e)}function Nh(t,n=!1){return function(e,r){let i;if(n){let o=new Date(e.getFullYear(),e.getMonth(),1).getDay()-1,s=e.getDate();i=1+Math.floor((s+o)/7)}else{let o=f_(e),s=TS(o.getFullYear()),a=o.getTime()-s.getTime();i=1+Math.round(a/6048e5)}return $t(i,t,rn(r,st.MinusSign))}}function zl(t,n=!1){return function(e,r){let o=f_(e).getFullYear();return $t(o,t,rn(r,st.MinusSign),n)}}var Rh={};function AS(t){if(Rh[t])return Rh[t];let n;switch(t){case"G":case"GG":case"GGG":n=de(3,ae.Abbreviated);break;case"GGGG":n=de(3,ae.Wide);break;case"GGGGG":n=de(3,ae.Narrow);break;case"y":n=Se(0,1,0,!1,!0);break;case"yy":n=Se(0,2,0,!0,!0);break;case"yyy":n=Se(0,3,0,!1,!0);break;case"yyyy":n=Se(0,4,0,!1,!0);break;case"Y":n=zl(1);break;case"YY":n=zl(2,!0);break;case"YYY":n=zl(3);break;case"YYYY":n=zl(4);break;case"M":case"L":n=Se(1,1,1);break;case"MM":case"LL":n=Se(1,2,1);break;case"MMM":n=de(2,ae.Abbreviated);break;case"MMMM":n=de(2,ae.Wide);break;case"MMMMM":n=de(2,ae.Narrow);break;case"LLL":n=de(2,ae.Abbreviated,Ge.Standalone);break;case"LLLL":n=de(2,ae.Wide,Ge.Standalone);break;case"LLLLL":n=de(2,ae.Narrow,Ge.Standalone);break;case"w":n=Nh(1);break;case"ww":n=Nh(2);break;case"W":n=Nh(1,!0);break;case"d":n=Se(2,1);break;case"dd":n=Se(2,2);break;case"c":case"cc":n=Se(7,1);break;case"ccc":n=de(1,ae.Abbreviated,Ge.Standalone);break;case"cccc":n=de(1,ae.Wide,Ge.Standalone);break;case"ccccc":n=de(1,ae.Narrow,Ge.Standalone);break;case"cccccc":n=de(1,ae.Short,Ge.Standalone);break;case"E":case"EE":case"EEE":n=de(1,ae.Abbreviated);break;case"EEEE":n=de(1,ae.Wide);break;case"EEEEE":n=de(1,ae.Narrow);break;case"EEEEEE":n=de(1,ae.Short);break;case"a":case"aa":case"aaa":n=de(0,ae.Abbreviated);break;case"aaaa":n=de(0,ae.Wide);break;case"aaaaa":n=de(0,ae.Narrow);break;case"b":case"bb":case"bbb":n=de(0,ae.Abbreviated,Ge.Standalone,!0);break;case"bbbb":n=de(0,ae.Wide,Ge.Standalone,!0);break;case"bbbbb":n=de(0,ae.Narrow,Ge.Standalone,!0);break;case"B":case"BB":case"BBB":n=de(0,ae.Abbreviated,Ge.Format,!0);break;case"BBBB":n=de(0,ae.Wide,Ge.Format,!0);break;case"BBBBB":n=de(0,ae.Narrow,Ge.Format,!0);break;case"h":n=Se(3,1,-12);break;case"hh":n=Se(3,2,-12);break;case"H":n=Se(3,1);break;case"HH":n=Se(3,2);break;case"m":n=Se(4,1);break;case"mm":n=Se(4,2);break;case"s":n=Se(5,1);break;case"ss":n=Se(5,2);break;case"S":n=Se(6,1);break;case"SS":n=Se(6,2);break;case"SSS":n=Se(6,3);break;case"Z":case"ZZ":case"ZZZ":n=$l(0);break;case"ZZZZZ":n=$l(3);break;case"O":case"OO":case"OOO":case"z":case"zz":case"zzz":n=$l(1);break;case"OOOO":case"ZZZZ":case"zzzz":n=$l(2);break;default:return null}return Rh[t]=n,n}function h_(t,n){t=t.replace(/:/g,"");let e=Date.parse("Jan 01, 1970 00:00:00 "+t)/6e4;return isNaN(e)?n:e}function NS(t,n){return t=new Date(t.getTime()),t.setMinutes(t.getMinutes()+n),t}function RS(t,n,e){let i=t.getTimezoneOffset(),o=h_(n,i);return NS(t,-1*(o-i))}function kS(t){if(Kb(t))return t;if(typeof t=="number"&&!isNaN(t))return new Date(t);if(typeof t=="string"){if(t=t.trim(),/^(\d{4}(-\d{1,2}(-\d{1,2})?)?)$/.test(t)){let[i,o=1,s=1]=t.split("-").map(a=>+a);return Gl(i,o-1,s)}let e=parseFloat(t);if(!isNaN(t-e))return new Date(e);let r;if(r=t.match(CS))return OS(r)}let n=new Date(t);if(!Kb(n))throw new y(2311,!1);return n}function OS(t){let n=new Date(0),e=0,r=0,i=t[8]?n.setUTCFullYear:n.setFullYear,o=t[8]?n.setUTCHours:n.setHours;t[9]&&(e=Number(t[9]+t[10]),r=Number(t[9]+t[11])),i.call(n,Number(t[1]),Number(t[2])-1,Number(t[3]));let s=Number(t[4]||0)-e,a=Number(t[5]||0)-r,l=Number(t[6]||0),c=Math.floor(parseFloat("0."+(t[7]||0))*1e3);return o.call(n,s,a,l,c),n}function Kb(t){return t instanceof Date&&!isNaN(t.valueOf())}var FS=/^(\d+)?\.((\d+)(-(\d+))?)?$/,Qb=22,ql=".",rs="0",PS=";",LS=",",kh="#";function VS(t,n,e,r,i,o,s=!1){let a="",l=!1;if(!isFinite(t))a=rn(e,st.Infinity);else{let c=HS(t);s&&(c=BS(c));let d=n.minInt,u=n.minFrac,p=n.maxFrac;if(o){let Q=o.match(FS);if(Q===null)throw new y(2306,!1);let He=Q[1],ve=Q[3],wn=Q[5];He!=null&&(d=Oh(He)),ve!=null&&(u=Oh(ve)),wn!=null?p=Oh(wn):ve!=null&&u>p&&(p=u)}US(c,u,p);let h=c.digits,m=c.integerLen,b=c.exponent,_=[];for(l=h.every(Q=>!Q);m<d;m++)h.unshift(0);for(;m<0;m++)h.unshift(0);m>0?_=h.splice(m,h.length):(_=h,h=[0]);let C=[];for(h.length>=n.lgSize&&C.unshift(h.splice(-n.lgSize,h.length).join(""));h.length>n.gSize;)C.unshift(h.splice(-n.gSize,h.length).join(""));h.length&&C.unshift(h.join("")),a=C.join(rn(e,r)),_.length&&(a+=rn(e,i)+_.join("")),b&&(a+=rn(e,st.Exponential)+"+"+b)}return t<0&&!l?a=n.negPre+a+n.negSuf:a=n.posPre+a+n.posSuf,a}function p_(t,n,e){let r=a_(n,Ph.Decimal),i=jS(r,rn(n,st.MinusSign));return VS(t,i,n,st.Group,st.Decimal,e)}function jS(t,n="-"){let e={minInt:1,minFrac:0,maxFrac:0,posPre:"",posSuf:"",negPre:"",negSuf:"",gSize:0,lgSize:0},r=t.split(PS),i=r[0],o=r[1],s=i.indexOf(ql)!==-1?i.split(ql):[i.substring(0,i.lastIndexOf(rs)+1),i.substring(i.lastIndexOf(rs)+1)],a=s[0],l=s[1]||"";e.posPre=a.substring(0,a.indexOf(kh));for(let d=0;d<l.length;d++){let u=l.charAt(d);u===rs?e.minFrac=e.maxFrac=d+1:u===kh?e.maxFrac=d+1:e.posSuf+=u}let c=a.split(LS);if(e.gSize=c[1]?c[1].length:0,e.lgSize=c[2]||c[1]?(c[2]||c[1]).length:0,o){let d=i.length-e.posPre.length-e.posSuf.length,u=o.indexOf(kh);e.negPre=o.substring(0,u).replace(/'/g,""),e.negSuf=o.slice(u+d).replace(/'/g,"")}else e.negPre=n+e.posPre,e.negSuf=e.posSuf;return e}function BS(t){if(t.digits[0]===0)return t;let n=t.digits.length-t.integerLen;return t.exponent?t.exponent+=2:(n===0?t.digits.push(0,0):n===1&&t.digits.push(0),t.integerLen+=2),t}function HS(t){let n=Math.abs(t)+"",e=0,r,i,o,s,a;for((i=n.indexOf(ql))>-1&&(n=n.replace(ql,"")),(o=n.search(/e/i))>0?(i<0&&(i=o),i+=+n.slice(o+1),n=n.substring(0,o)):i<0&&(i=n.length),o=0;n.charAt(o)===rs;o++);if(o===(a=n.length))r=[0],i=1;else{for(a--;n.charAt(a)===rs;)a--;for(i-=o,r=[],s=0;o<=a;o++,s++)r[s]=Number(n.charAt(o))}return i>Qb&&(r=r.splice(0,Qb-1),e=i-1,i=1),{digits:r,exponent:e,integerLen:i}}function US(t,n,e){if(n>e)throw new y(2307,!1);let r=t.digits,i=r.length-t.integerLen,o=Math.min(Math.max(n,i),e),s=o+t.integerLen,a=r[s];if(s>0){r.splice(Math.max(t.integerLen,s));for(let u=s;u<r.length;u++)r[u]=0}else{i=Math.max(0,i),t.integerLen=1,r.length=Math.max(1,s=o+1),r[0]=0;for(let u=1;u<s;u++)r[u]=0}if(a>=5)if(s-1<0){for(let u=0;u>s;u--)r.unshift(0),t.integerLen++;r.unshift(1),t.integerLen++}else r[s-1]++;for(;i<Math.max(0,o);i++)r.push(0);let l=o!==0,c=n+t.integerLen,d=r.reduceRight(function(u,p,h,m){return p=p+u,m[h]=p<10?p:p-10,l&&(m[h]===0&&h>=c?m.pop():l=!1),p>=10?1:0},0);d&&(r.unshift(d),t.integerLen++)}function Oh(t){let n=parseInt(t);if(isNaN(n))throw new y(2305,!1);return n}var Fh=/\s+/,Xb=[],$S=(()=>{class t{_ngEl;_renderer;initialClasses=Xb;rawClass;stateMap=new Map;constructor(e,r){this._ngEl=e,this._renderer=r}set klass(e){this.initialClasses=e!=null?e.trim().split(Fh):Xb}set ngClass(e){this.rawClass=typeof e=="string"?e.trim().split(Fh):e}ngDoCheck(){for(let r of this.initialClasses)this._updateState(r,!0);let e=this.rawClass;if(Array.isArray(e)||e instanceof Set)for(let r of e)this._updateState(r,!0);else if(e!=null)for(let r of Object.keys(e))this._updateState(r,!!e[r]);this._applyStateDiff()}_updateState(e,r){let i=this.stateMap.get(e);i!==void 0?(i.enabled!==r&&(i.changed=!0,i.enabled=r),i.touched=!0):this.stateMap.set(e,{enabled:r,changed:!0,touched:!0})}_applyStateDiff(){for(let e of this.stateMap){let r=e[0],i=e[1];i.changed?(this._toggleClass(r,i.enabled),i.changed=!1):i.touched||(i.enabled&&this._toggleClass(r,!1),this.stateMap.delete(r)),i.touched=!1}}_toggleClass(e,r){e=e.trim(),e.length>0&&e.split(Fh).forEach(i=>{r?this._renderer.addClass(this._ngEl.nativeElement,i):this._renderer.removeClass(this._ngEl.nativeElement,i)})}static \u0275fac=function(r){return new(r||t)(U(H),U(We))};static \u0275dir=T({type:t,selectors:[["","ngClass",""]],inputs:{klass:[0,"class","klass"],ngClass:"ngClass"}})}return t})();var Yl=class{$implicit;ngForOf;index;count;constructor(n,e,r,i){this.$implicit=n,this.ngForOf=e,this.index=r,this.count=i}get first(){return this.index===0}get last(){return this.index===this.count-1}get even(){return this.index%2===0}get odd(){return!this.even}},m_=(()=>{class t{_viewContainer;_template;_differs;set ngForOf(e){this._ngForOf=e,this._ngForOfDirty=!0}set ngForTrackBy(e){this._trackByFn=e}get ngForTrackBy(){return this._trackByFn}_ngForOf=null;_ngForOfDirty=!0;_differ=null;_trackByFn;constructor(e,r,i){this._viewContainer=e,this._template=r,this._differs=i}set ngForTemplate(e){e&&(this._template=e)}ngDoCheck(){if(this._ngForOfDirty){this._ngForOfDirty=!1;let e=this._ngForOf;!this._differ&&e&&(this._differ=this._differs.find(e).create(this.ngForTrackBy))}if(this._differ){let e=this._differ.diff(this._ngForOf);e&&this._applyChanges(e)}}_applyChanges(e){let r=this._viewContainer;e.forEachOperation((i,o,s)=>{if(i.previousIndex==null)r.createEmbeddedView(this._template,new Yl(i.item,this._ngForOf,-1,-1),s===null?void 0:s);else if(s==null)r.remove(o===null?void 0:o);else if(o!==null){let a=r.get(o);r.move(a,s),Jb(a,i)}});for(let i=0,o=r.length;i<o;i++){let a=r.get(i).context;a.index=i,a.count=o,a.ngForOf=this._ngForOf}e.forEachIdentityChange(i=>{let o=r.get(i.currentIndex);Jb(o,i)})}static ngTemplateContextGuard(e,r){return!0}static \u0275fac=function(r){return new(r||t)(U(ht),U(tt),U(Pl))};static \u0275dir=T({type:t,selectors:[["","ngFor","","ngForOf",""]],inputs:{ngForOf:"ngForOf",ngForTrackBy:"ngForTrackBy",ngForTemplate:"ngForTemplate"}})}return t})();function Jb(t,n){t.context.$implicit=n.item}var zS=(()=>{class t{_viewContainer;_context=new Zl;_thenTemplateRef=null;_elseTemplateRef=null;_thenViewRef=null;_elseViewRef=null;constructor(e,r){this._viewContainer=e,this._thenTemplateRef=r}set ngIf(e){this._context.$implicit=this._context.ngIf=e,this._updateView()}set ngIfThen(e){e_(e,!1),this._thenTemplateRef=e,this._thenViewRef=null,this._updateView()}set ngIfElse(e){e_(e,!1),this._elseTemplateRef=e,this._elseViewRef=null,this._updateView()}_updateView(){this._context.$implicit?this._thenViewRef||(this._viewContainer.clear(),this._elseViewRef=null,this._thenTemplateRef&&(this._thenViewRef=this._viewContainer.createEmbeddedView(this._thenTemplateRef,this._context))):this._elseViewRef||(this._viewContainer.clear(),this._thenViewRef=null,this._elseTemplateRef&&(this._elseViewRef=this._viewContainer.createEmbeddedView(this._elseTemplateRef,this._context)))}static ngIfUseIfTypeGuard;static ngTemplateGuard_ngIf;static ngTemplateContextGuard(e,r){return!0}static \u0275fac=function(r){return new(r||t)(U(ht),U(tt))};static \u0275dir=T({type:t,selectors:[["","ngIf",""]],inputs:{ngIf:"ngIf",ngIfThen:"ngIfThen",ngIfElse:"ngIfElse"}})}return t})(),Zl=class{$implicit=null;ngIf=null};function e_(t,n){if(t&&!t.createEmbeddedView)throw new y(2020,!1)}var Lh=(()=>{class t{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=f(B);constructor(e){this._viewContainerRef=e}ngOnChanges(e){if(this._shouldRecreateView(e)){let r=this._viewContainerRef;if(this._viewRef&&r.remove(r.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let i=this._createContextForwardProxy();this._viewRef=r.createEmbeddedView(this.ngTemplateOutlet,i,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector==="outlet"?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(e){return!!e.ngTemplateOutlet||!!e.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(e,r,i)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,r,i):!1,get:(e,r,i)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,r,i)}})}static \u0275fac=function(r){return new(r||t)(U(ht))};static \u0275dir=T({type:t,selectors:[["","ngTemplateOutlet",""]],inputs:{ngTemplateOutletContext:"ngTemplateOutletContext",ngTemplateOutlet:"ngTemplateOutlet",ngTemplateOutletInjector:"ngTemplateOutletInjector"},features:[ft]})}return t})();function g_(t,n){return new y(2100,!1)}var WS="mediumDate",v_=new g(""),y_=new g(""),GS=(()=>{class t{locale;defaultTimezone;defaultOptions;constructor(e,r,i){this.locale=e,this.defaultTimezone=r,this.defaultOptions=i}transform(e,r,i,o){if(e==null||e===""||e!==e)return null;try{let s=r??this.defaultOptions?.dateFormat??WS,a=i??this.defaultOptions?.timezone??this.defaultTimezone??void 0;return u_(e,s,o||this.locale,a)}catch(s){throw g_(t,s.message)}}static \u0275fac=function(r){return new(r||t)(U(Ri,16),U(v_,24),U(y_,24))};static \u0275pipe=qo({name:"date",type:t,pure:!0})}return t})();function qS(t,n){return{key:t,value:n}}var YS=(()=>{class t{differs;constructor(e){this.differs=e}differ;keyValues=[];compareFn=t_;transform(e,r=t_){if(!e||!(e instanceof Map)&&typeof e!="object")return null;this.differ??=this.differs.find(e).create();let i=this.differ.diff(e),o=r!==this.compareFn;return i&&(this.keyValues=[],i.forEachItem(s=>{this.keyValues.push(qS(s.key,s.currentValue))})),(i||o)&&(r&&this.keyValues.sort(r),this.compareFn=r),this.keyValues}static \u0275fac=function(r){return new(r||t)(U(Sh,16))};static \u0275pipe=qo({name:"keyvalue",type:t,pure:!1})}return t})();function t_(t,n){let e=t.key,r=n.key;if(e===r)return 0;if(e==null)return 1;if(r==null)return-1;if(typeof e=="string"&&typeof r=="string")return e<r?-1:1;if(typeof e=="number"&&typeof r=="number")return e-r;if(typeof e=="boolean"&&typeof r=="boolean")return e<r?-1:1;let i=String(e),o=String(r);return i==o?0:i<o?-1:1}var ZS=(()=>{class t{_locale;constructor(e){this._locale=e}transform(e,r,i){if(!KS(e))return null;i||=this._locale;try{let o=QS(e);return p_(o,i,r)}catch(o){throw g_(t,o.message)}}static \u0275fac=function(r){return new(r||t)(U(Ri,16))};static \u0275pipe=qo({name:"number",type:t,pure:!0})}return t})();function KS(t){return!(t==null||t===""||t!==t)}function QS(t){if(typeof t=="string"&&!isNaN(Number(t)-parseFloat(t)))return Number(t);if(typeof t!="number")throw new y(2309,!1);return t}var Vh=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({})}return t})();function is(t,n){n=encodeURIComponent(n);for(let e of t.split(";")){let r=e.indexOf("="),[i,o]=r==-1?[e,""]:[e.slice(0,r),e.slice(r+1)];if(i.trim()===n)return decodeURIComponent(o)}return null}var jr=class{};var Bh="browser";function b_(t){return t===Bh}var L8=(()=>{class t{static \u0275prov=v({token:t,providedIn:"root",factory:()=>new jh(f(S),window)})}return t})(),jh=class{document;window;offset=()=>[0,0];constructor(n,e){this.document=n,this.window=e}setOffset(n){Array.isArray(n)?this.offset=()=>n:this.offset=n}getScrollPosition(){return[this.window.scrollX,this.window.scrollY]}scrollToPosition(n,e){this.window.scrollTo(W(D({},e),{left:n[0],top:n[1]}))}scrollToAnchor(n,e){let r=XS(this.document,n);r&&(this.scrollToElement(r,e),r.focus())}setHistoryScrollRestoration(n){try{this.window.history.scrollRestoration=n}catch{console.warn(fn(2400,!1))}}scrollToElement(n,e){let r=n.getBoundingClientRect(),i=r.left+this.window.pageXOffset,o=r.top+this.window.pageYOffset,s=this.offset();this.window.scrollTo(W(D({},e),{left:i-s[0],top:o-s[1]}))}};function XS(t,n){let e=t.getElementById(n)||t.getElementsByName(n)[0];if(e)return e;if(typeof t.createTreeWalker=="function"&&t.body&&typeof t.body.attachShadow=="function"){let r=t.createTreeWalker(t.body,NodeFilter.SHOW_ELEMENT),i=r.currentNode;for(;i;){let o=i.shadowRoot;if(o){let s=o.getElementById(n)||o.querySelector(`[name="${n}"]`);if(s)return s}i=r.nextNode()}}return null}var os=class{_doc;constructor(n){this._doc=n}manager},Kl=(()=>{class t extends os{constructor(e){super(e)}supports(e){return!0}addEventListener(e,r,i,o){return e.addEventListener(r,i,o),()=>this.removeEventListener(e,r,i,o)}removeEventListener(e,r,i,o){return e.removeEventListener(r,i,o)}static \u0275fac=function(r){return new(r||t)(E(S))};static \u0275prov=v({token:t,factory:t.\u0275fac})}return t})(),Jl=new g(""),zh=(()=>{class t{_zone;_plugins;_eventNameToPlugin=new Map;constructor(e,r){this._zone=r,e.forEach(s=>{s.manager=this});let i=e.filter(s=>!(s instanceof Kl));this._plugins=i.slice().reverse();let o=e.find(s=>s instanceof Kl);o&&this._plugins.push(o)}addEventListener(e,r,i,o){return this._findPluginFor(r).addEventListener(e,r,i,o)}getZone(){return this._zone}_findPluginFor(e){let r=this._eventNameToPlugin.get(e);if(r)return r;if(r=this._plugins.find(o=>o.supports(e)),!r)throw new y(5101,!1);return this._eventNameToPlugin.set(e,r),r}static \u0275fac=function(r){return new(r||t)(E(Jl),E(A))};static \u0275prov=v({token:t,factory:t.\u0275fac})}return t})(),Hh="ng-app-id";function __(t){for(let n of t)n.remove()}function D_(t,n){let e=n.createElement("style");return e.textContent=t,e}function JS(t,n,e,r){let i=t.head?.querySelectorAll(`style[${Hh}="${n}"],link[${Hh}="${n}"]`);if(i)for(let o of i)o.removeAttribute(Hh),o instanceof HTMLLinkElement?r.set(o.href.slice(o.href.lastIndexOf("/")+1),{usage:0,elements:[o]}):o.textContent&&e.set(o.textContent,{usage:0,elements:[o]})}function $h(t,n){let e=n.createElement("link");return e.setAttribute("rel","stylesheet"),e.setAttribute("href",t),e}var Wh=(()=>{class t{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(e,r,i,o={}){this.doc=e,this.appId=r,this.nonce=i,JS(e,r,this.inline,this.external),this.hosts.add(e.head)}addStyles(e,r){for(let i of e)this.addUsage(i,this.inline,D_);r?.forEach(i=>this.addUsage(i,this.external,$h))}removeStyles(e,r){for(let i of e)this.removeUsage(i,this.inline);r?.forEach(i=>this.removeUsage(i,this.external))}addUsage(e,r,i){let o=r.get(e);o?o.usage++:r.set(e,{usage:1,elements:[...this.hosts].map(s=>this.addElement(s,i(e,this.doc)))})}removeUsage(e,r){let i=r.get(e);i&&(i.usage--,i.usage<=0&&(__(i.elements),r.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])__(e);this.hosts.clear()}addHost(e){this.hosts.add(e);for(let[r,{elements:i}]of this.inline)i.push(this.addElement(e,D_(r,this.doc)));for(let[r,{elements:i}]of this.external)i.push(this.addElement(e,$h(r,this.doc)))}removeHost(e){this.hosts.delete(e)}addElement(e,r){return this.nonce&&r.setAttribute("nonce",this.nonce),e.appendChild(r)}static \u0275fac=function(r){return new(r||t)(E(S),E(Un),E(Fr,8),E(Or))};static \u0275prov=v({token:t,factory:t.\u0275fac})}return t})(),Uh={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},Gh=/%COMP%/g;var C_="%COMP%",eT=`_nghost-${C_}`,tT=`_ngcontent-${C_}`,nT=!0,rT=new g("",{factory:()=>nT});function iT(t){return tT.replace(Gh,t)}function oT(t){return eT.replace(Gh,t)}function w_(t,n){return n.map(e=>e.replace(Gh,t))}var qh=(()=>{class t{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;constructor(e,r,i,o,s,a,l=null,c=null){this.eventManager=e,this.sharedStylesHost=r,this.appId=i,this.removeStylesOnCompDestroy=o,this.doc=s,this.ngZone=a,this.nonce=l,this.tracingService=c,this.defaultRenderer=new ss(e,s,a,this.tracingService)}createRenderer(e,r){if(!e||!r)return this.defaultRenderer;let i=this.getOrCreateRenderer(e,r);return i instanceof Xl?i.applyToHost(e):i instanceof as&&i.applyStyles(),i}getOrCreateRenderer(e,r){let i=this.rendererByCompId,o=i.get(r.id);if(!o){let s=this.doc,a=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,d=this.removeStylesOnCompDestroy,u=this.tracingService;switch(r.encapsulation){case Vt.Emulated:o=new Xl(l,c,r,this.appId,d,s,a,u);break;case Vt.ShadowDom:return new Ql(l,e,r,s,a,this.nonce,u,c);case Vt.ExperimentalIsolatedShadowDom:return new Ql(l,e,r,s,a,this.nonce,u);default:o=new as(l,c,r,d,s,a,u);break}i.set(r.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static \u0275fac=function(r){return new(r||t)(E(zh),E(Wh),E(Un),E(rT),E(S),E(A),E(Fr),E(jt,8))};static \u0275prov=v({token:t,factory:t.\u0275fac})}return t})(),ss=class{eventManager;doc;ngZone;tracingService;data=Object.create(null);throwOnSyntheticProps=!0;constructor(n,e,r,i){this.eventManager=n,this.doc=e,this.ngZone=r,this.tracingService=i}destroy(){}destroyNode=null;createElement(n,e){return e?this.doc.createElementNS(Uh[e]||e,n):this.doc.createElement(n)}createComment(n){return this.doc.createComment(n)}createText(n){return this.doc.createTextNode(n)}appendChild(n,e){(E_(n)?n.content:n).appendChild(e)}insertBefore(n,e,r){n&&(E_(n)?n.content:n).insertBefore(e,r)}removeChild(n,e){e.remove()}selectRootElement(n,e){let r=typeof n=="string"?this.doc.querySelector(n):n;if(!r)throw new y(-5104,!1);return e||(r.textContent=""),r}parentNode(n){return n.parentNode}nextSibling(n){return n.nextSibling}setAttribute(n,e,r,i){if(i){e=i+":"+e;let o=Uh[i];o?n.setAttributeNS(o,e,r):n.setAttribute(e,r)}else n.setAttribute(e,r)}removeAttribute(n,e,r){if(r){let i=Uh[r];i?n.removeAttributeNS(i,e):n.removeAttribute(`${r}:${e}`)}else n.removeAttribute(e)}addClass(n,e){n.classList.add(e)}removeClass(n,e){n.classList.remove(e)}setStyle(n,e,r,i){i&(Xt.DashCase|Xt.Important)?n.style.setProperty(e,r,i&Xt.Important?"important":""):n.style[e]=r}removeStyle(n,e,r){r&Xt.DashCase?n.style.removeProperty(e):n.style[e]=""}setProperty(n,e,r){n!=null&&(n[e]=r)}setValue(n,e){n.nodeValue=e}listen(n,e,r,i){if(typeof n=="string"&&(n=mt().getGlobalEventTarget(this.doc,n),!n))throw new y(5102,!1);let o=this.decoratePreventDefault(r);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(n,e,o)),this.eventManager.addEventListener(n,e,o,i)}decoratePreventDefault(n){return e=>{if(e==="__ngUnwrap__")return n;n(e)===!1&&e.preventDefault()}}};function E_(t){return t.tagName==="TEMPLATE"&&t.content!==void 0}var Ql=class extends ss{hostEl;sharedStylesHost;shadowRoot;constructor(n,e,r,i,o,s,a,l){super(n,i,o,a),this.hostEl=e,this.sharedStylesHost=l,this.shadowRoot=e.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let c=r.styles;c=w_(r.id,c);for(let u of c){let p=document.createElement("style");s&&p.setAttribute("nonce",s),p.textContent=u,this.shadowRoot.appendChild(p)}let d=r.getExternalStyles?.();if(d)for(let u of d){let p=$h(u,i);s&&p.setAttribute("nonce",s),this.shadowRoot.appendChild(p)}}nodeOrShadowRoot(n){return n===this.hostEl?this.shadowRoot:n}appendChild(n,e){return super.appendChild(this.nodeOrShadowRoot(n),e)}insertBefore(n,e,r){return super.insertBefore(this.nodeOrShadowRoot(n),e,r)}removeChild(n,e){return super.removeChild(null,e)}parentNode(n){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(n)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},as=class extends ss{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(n,e,r,i,o,s,a,l){super(n,o,s,a),this.sharedStylesHost=e,this.removeStylesOnCompDestroy=i;let c=r.styles;this.styles=l?w_(l,c):c,this.styleUrls=r.getExternalStyles?.(l)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&Rr.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},Xl=class extends as{contentAttr;hostAttr;constructor(n,e,r,i,o,s,a,l){let c=i+"-"+r.id;super(n,e,r,o,s,a,l,c),this.contentAttr=iT(c),this.hostAttr=oT(c)}applyToHost(n){this.applyStyles(),this.setAttribute(n,this.hostAttr,"")}createElement(n,e){let r=super.createElement(n,e);return super.setAttribute(r,this.contentAttr,""),r}};var ec=class t extends Jo{supportsDOMEvents=!0;static makeCurrent(){Th(new t)}onAndCancel(n,e,r,i){return n.addEventListener(e,r,i),()=>{n.removeEventListener(e,r,i)}}dispatchEvent(n,e){n.dispatchEvent(e)}remove(n){n.remove()}createElement(n,e){return e=e||this.getDefaultDocument(),e.createElement(n)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(n){return n.nodeType===Node.ELEMENT_NODE}isShadowRoot(n){return n instanceof DocumentFragment}getGlobalEventTarget(n,e){return e==="window"?window:e==="document"?n:e==="body"?n.body:null}getBaseHref(n){let e=sT();return e==null?null:aT(e)}resetBaseElement(){ls=null}getUserAgent(){return window.navigator.userAgent}getCookie(n){return is(document.cookie,n)}},ls=null;function sT(){return ls=ls||document.head.querySelector("base"),ls?ls.getAttribute("href"):null}function aT(t){return new URL(t,document.baseURI).pathname}var tc=class{addToWindow(n){Ae.getAngularTestability=(r,i=!0)=>{let o=n.findTestabilityInTree(r,i);if(o==null)throw new y(5103,!1);return o},Ae.getAllAngularTestabilities=()=>n.getAllTestabilities(),Ae.getAllAngularRootElements=()=>n.getAllRootElements();let e=r=>{let i=Ae.getAllAngularTestabilities(),o=i.length,s=function(){o--,o==0&&r()};i.forEach(a=>{a.whenStable(s)})};Ae.frameworkStabilizers||(Ae.frameworkStabilizers=[]),Ae.frameworkStabilizers.push(e)}findTestabilityInTree(n,e,r){if(e==null)return null;let i=n.getTestability(e);return i??(r?mt().isShadowRoot(e)?this.findTestabilityInTree(n,e.host,!0):this.findTestabilityInTree(n,e.parentElement,!0):null)}},lT=(()=>{class t{build(){return new XMLHttpRequest}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac})}return t})(),I_=["alt","control","meta","shift"],cT={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},dT={alt:t=>t.altKey,control:t=>t.ctrlKey,meta:t=>t.metaKey,shift:t=>t.shiftKey},x_=(()=>{class t extends os{constructor(e){super(e)}supports(e){return t.parseEventName(e)!=null}addEventListener(e,r,i,o){let s=t.parseEventName(r),a=t.eventCallback(s.fullKey,i,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>mt().onAndCancel(e,s.domEventName,a,o))}static parseEventName(e){let r=e.toLowerCase().split("."),i=r.shift();if(r.length===0||!(i==="keydown"||i==="keyup"))return null;let o=t._normalizeKey(r.pop()),s="",a=r.indexOf("code");if(a>-1&&(r.splice(a,1),s="code."),I_.forEach(c=>{let d=r.indexOf(c);d>-1&&(r.splice(d,1),s+=c+".")}),s+=o,r.length!=0||o.length===0)return null;let l={};return l.domEventName=i,l.fullKey=s,l}static matchEventFullKeyCode(e,r){let i=cT[e.key]||e.key,o="";return r.indexOf("code.")>-1&&(i=e.code,o="code."),i==null||!i?!1:(i=i.toLowerCase(),i===" "?i="space":i==="."&&(i="dot"),I_.forEach(s=>{if(s!==i){let a=dT[s];a(e)&&(o+=s+".")}}),o+=i,o===r)}static eventCallback(e,r,i){return o=>{t.matchEventFullKeyCode(o,e)&&i.runGuarded(()=>r(o))}}static _normalizeKey(e){return e==="esc"?"escape":e}static \u0275fac=function(r){return new(r||t)(E(S))};static \u0275prov=v({token:t,factory:t.\u0275fac})}return t})();async function uT(t,n,e){let r=D({rootComponent:t},fT(n,e));return Ub(r)}function fT(t,n){return{platformRef:n?.platformRef,appProviders:[...M_,...t?.providers??[]],platformProviders:gT}}function hT(){ec.makeCurrent()}function pT(){return new Ye}function mT(){return Mf(document),document}var gT=[{provide:Or,useValue:Bh},{provide:gl,useValue:hT,multi:!0},{provide:S,useFactory:mT}];var vT=[{provide:Al,useClass:tc},{provide:Tl,useClass:Yo},{provide:Yo,useClass:Yo}],M_=[{provide:Do,useValue:"root"},{provide:Ye,useFactory:pT},{provide:Jl,useClass:Kl,multi:!0},{provide:Jl,useClass:x_,multi:!0},qh,Wh,zh,{provide:Pe,useExisting:qh},{provide:jr,useClass:lT},[]],yT=(()=>{class t{constructor(){}static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({providers:[...M_,...vT],imports:[Vh,Hb]})}return t})();var qn=class t{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(n){n?typeof n=="string"?this.lazyInit=()=>{this.headers=new Map,n.split(`
`).forEach(e=>{let r=e.indexOf(":");if(r>0){let i=e.slice(0,r),o=e.slice(r+1).trim();this.addHeaderEntry(i,o)}})}:typeof Headers<"u"&&n instanceof Headers?(this.headers=new Map,n.forEach((e,r)=>{this.addHeaderEntry(r,e)})):this.lazyInit=()=>{this.headers=new Map,Object.entries(n).forEach(([e,r])=>{this.setHeaderEntries(e,r)})}:this.headers=new Map}has(n){return this.init(),this.headers.has(n.toLowerCase())}get(n){this.init();let e=this.headers.get(n.toLowerCase());return e&&e.length>0?e[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(n){return this.init(),this.headers.get(n.toLowerCase())||null}append(n,e){return this.clone({name:n,value:e,op:"a"})}set(n,e){return this.clone({name:n,value:e,op:"s"})}delete(n,e){return this.clone({name:n,value:e,op:"d"})}maybeSetNormalizedName(n,e){this.normalizedNames.has(e)||this.normalizedNames.set(e,n)}init(){this.lazyInit&&(this.lazyInit instanceof t?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(n=>this.applyUpdate(n)),this.lazyUpdate=null))}copyFrom(n){n.init(),Array.from(n.headers.keys()).forEach(e=>{this.headers.set(e,n.headers.get(e)),this.normalizedNames.set(e,n.normalizedNames.get(e))})}clone(n){let e=new t;return e.lazyInit=this.lazyInit&&this.lazyInit instanceof t?this.lazyInit:this,e.lazyUpdate=(this.lazyUpdate||[]).concat([n]),e}applyUpdate(n){let e=n.name.toLowerCase();switch(n.op){case"a":case"s":let r=n.value;if(typeof r=="string"&&(r=[r]),r.length===0)return;this.maybeSetNormalizedName(n.name,e);let i=(n.op==="a"?this.headers.get(e):void 0)||[];i.push(...r),this.headers.set(e,i);break;case"d":let o=n.value;if(!o)this.headers.delete(e),this.normalizedNames.delete(e);else{let s=this.headers.get(e);if(!s)return;s=s.filter(a=>o.indexOf(a)===-1),s.length===0?(this.headers.delete(e),this.normalizedNames.delete(e)):this.headers.set(e,s)}break}}addHeaderEntry(n,e){let r=n.toLowerCase();this.maybeSetNormalizedName(n,r),this.headers.has(r)?this.headers.get(r).push(e):this.headers.set(r,[e])}setHeaderEntries(n,e){let r=(Array.isArray(e)?e:[e]).map(o=>o.toString()),i=n.toLowerCase();this.headers.set(i,r),this.maybeSetNormalizedName(n,i)}forEach(n){this.init(),Array.from(this.normalizedNames.keys()).forEach(e=>n(this.normalizedNames.get(e),this.headers.get(e)))}};var rc=class{map=new Map;set(n,e){return this.map.set(n,e),this}get(n){return this.map.has(n)||this.map.set(n,n.defaultValue()),this.map.get(n)}delete(n){return this.map.delete(n),this}has(n){return this.map.has(n)}keys(){return this.map.keys()}},ic=class{encodeKey(n){return S_(n)}encodeValue(n){return S_(n)}decodeKey(n){return decodeURIComponent(n)}decodeValue(n){return decodeURIComponent(n)}};function bT(t,n){let e=new Map;return t.length>0&&t.replace(/^\?/,"").split("&").forEach(i=>{let o=i.indexOf("="),[s,a]=o==-1?[n.decodeKey(i),""]:[n.decodeKey(i.slice(0,o)),n.decodeValue(i.slice(o+1))],l=e.get(s)||[];l.push(a),e.set(s,l)}),e}var _T=/%(\d[a-f0-9])/gi,DT={40:"@","3A":":",24:"$","2C":",","3B":";","3D":"=","3F":"?","2F":"/"};function S_(t){return encodeURIComponent(t).replace(_T,(n,e)=>DT[e]??n)}function nc(t){return`${t}`}var En=class t{map;encoder;updates=null;cloneFrom=null;constructor(n={}){if(this.encoder=n.encoder||new ic,n.fromString){if(n.fromObject)throw new y(2805,!1);this.map=bT(n.fromString,this.encoder)}else n.fromObject?(this.map=new Map,Object.keys(n.fromObject).forEach(e=>{let r=n.fromObject[e],i=Array.isArray(r)?r.map(nc):[nc(r)];this.map.set(e,i)})):this.map=null}has(n){return this.init(),this.map.has(n)}get(n){this.init();let e=this.map.get(n);return e?e[0]:null}getAll(n){return this.init(),this.map.get(n)||null}keys(){return this.init(),Array.from(this.map.keys())}append(n,e){return this.clone({param:n,value:e,op:"a"})}appendAll(n){let e=[];return Object.keys(n).forEach(r=>{let i=n[r];Array.isArray(i)?i.forEach(o=>{e.push({param:r,value:o,op:"a"})}):e.push({param:r,value:i,op:"a"})}),this.clone(e)}set(n,e){return this.clone({param:n,value:e,op:"s"})}delete(n,e){return this.clone({param:n,value:e,op:"d"})}toString(){return this.init(),this.keys().map(n=>{let e=this.encoder.encodeKey(n);return this.map.get(n).map(r=>e+"="+this.encoder.encodeValue(r)).join("&")}).filter(n=>n!=="").join("&")}clone(n){let e=new t({encoder:this.encoder});return e.cloneFrom=this.cloneFrom||this,e.updates=(this.updates||[]).concat(n),e}init(){this.map===null&&(this.map=new Map),this.cloneFrom!==null&&(this.cloneFrom.init(),this.cloneFrom.keys().forEach(n=>this.map.set(n,this.cloneFrom.map.get(n))),this.updates.forEach(n=>{switch(n.op){case"a":case"s":let e=(n.op==="a"?this.map.get(n.param):void 0)||[];e.push(nc(n.value)),this.map.set(n.param,e);break;case"d":if(n.value!==void 0){let r=this.map.get(n.param)||[],i=r.indexOf(nc(n.value));i!==-1&&r.splice(i,1),r.length>0?this.map.set(n.param,r):this.map.delete(n.param)}else{this.map.delete(n.param);break}}}),this.cloneFrom=this.updates=null)}};function ET(t){switch(t){case"DELETE":case"GET":case"HEAD":case"OPTIONS":case"JSONP":return!1;default:return!0}}function T_(t){return typeof ArrayBuffer<"u"&&t instanceof ArrayBuffer}function A_(t){return typeof Blob<"u"&&t instanceof Blob}function N_(t){return typeof FormData<"u"&&t instanceof FormData}function CT(t){return typeof URLSearchParams<"u"&&t instanceof URLSearchParams}var R_="Content-Type",k_="Accept",F_="text/plain",P_="application/json",wT=`${P_}, ${F_}, */*`,Pi=class t{url;body=null;headers;context;reportProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType="json";method;params;urlWithParams;transferCache;timeout;constructor(n,e,r,i){this.url=e,this.method=n.toUpperCase();let o;if(ET(this.method)||i?(this.body=r!==void 0?r:null,o=i):o=r,o){if(this.reportProgress=!!o.reportProgress,this.withCredentials=!!o.withCredentials,this.keepalive=!!o.keepalive,o.responseType&&(this.responseType=o.responseType),o.headers&&(this.headers=o.headers),o.context&&(this.context=o.context),o.params&&(this.params=o.params),o.priority&&(this.priority=o.priority),o.cache&&(this.cache=o.cache),o.credentials&&(this.credentials=o.credentials),typeof o.timeout=="number"){if(o.timeout<1||!Number.isInteger(o.timeout))throw new y(2822,"");this.timeout=o.timeout}o.mode&&(this.mode=o.mode),o.redirect&&(this.redirect=o.redirect),o.integrity&&(this.integrity=o.integrity),o.referrer&&(this.referrer=o.referrer),o.referrerPolicy&&(this.referrerPolicy=o.referrerPolicy),this.transferCache=o.transferCache}if(this.headers??=new qn,this.context??=new rc,!this.params)this.params=new En,this.urlWithParams=e;else{let s=this.params.toString();if(s.length===0)this.urlWithParams=e;else{let a=e.indexOf("?"),l=a===-1?"?":a<e.length-1?"&":"";this.urlWithParams=e+l+s}}}serializeBody(){return this.body===null?null:typeof this.body=="string"||T_(this.body)||A_(this.body)||N_(this.body)||CT(this.body)?this.body:this.body instanceof En?this.body.toString():typeof this.body=="object"||typeof this.body=="boolean"||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||N_(this.body)?null:A_(this.body)?this.body.type||null:T_(this.body)?null:typeof this.body=="string"?F_:this.body instanceof En?"application/x-www-form-urlencoded;charset=UTF-8":typeof this.body=="object"||typeof this.body=="number"||typeof this.body=="boolean"?P_:null}clone(n={}){let e=n.method||this.method,r=n.url||this.url,i=n.responseType||this.responseType,o=n.keepalive??this.keepalive,s=n.priority||this.priority,a=n.cache||this.cache,l=n.mode||this.mode,c=n.redirect||this.redirect,d=n.credentials||this.credentials,u=n.referrer||this.referrer,p=n.integrity||this.integrity,h=n.referrerPolicy||this.referrerPolicy,m=n.transferCache??this.transferCache,b=n.timeout??this.timeout,_=n.body!==void 0?n.body:this.body,C=n.withCredentials??this.withCredentials,Q=n.reportProgress??this.reportProgress,He=n.headers||this.headers,ve=n.params||this.params,wn=n.context??this.context;return n.setHeaders!==void 0&&(He=Object.keys(n.setHeaders).reduce((Zi,er)=>Zi.set(er,n.setHeaders[er]),He)),n.setParams&&(ve=Object.keys(n.setParams).reduce((Zi,er)=>Zi.set(er,n.setParams[er]),ve)),new t(e,r,_,{params:ve,headers:He,context:wn,reportProgress:Q,responseType:i,withCredentials:C,transferCache:m,keepalive:o,cache:a,priority:s,timeout:b,mode:l,redirect:c,credentials:d,referrer:u,integrity:p,referrerPolicy:h})}},Br=(function(t){return t[t.Sent=0]="Sent",t[t.UploadProgress=1]="UploadProgress",t[t.ResponseHeader=2]="ResponseHeader",t[t.DownloadProgress=3]="DownloadProgress",t[t.Response=4]="Response",t[t.User=5]="User",t})(Br||{}),Vi=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(n,e=200,r="OK"){this.headers=n.headers||new qn,this.status=n.status!==void 0?n.status:e,this.statusText=n.statusText||r,this.url=n.url||null,this.redirected=n.redirected,this.responseType=n.responseType,this.ok=this.status>=200&&this.status<300}},oc=class t extends Vi{constructor(n={}){super(n)}type=Br.ResponseHeader;clone(n={}){return new t({headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0})}},cs=class t extends Vi{body;constructor(n={}){super(n),this.body=n.body!==void 0?n.body:null}type=Br.Response;clone(n={}){return new t({body:n.body!==void 0?n.body:this.body,headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0,redirected:n.redirected??this.redirected,responseType:n.responseType??this.responseType})}},Li=class extends Vi{name="HttpErrorResponse";message;error;ok=!1;constructor(n){super(n,0,"Unknown Error"),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${n.url||"(unknown url)"}`:this.message=`Http failure response for ${n.url||"(unknown url)"}: ${n.status} ${n.statusText}`,this.error=n.error||null}},IT=200,xT=204;var MT=new g("");var ST=/^\)\]\}',?\n/;var Zh=(()=>{class t{xhrFactory;tracingService=f(jt,{optional:!0});constructor(e){this.xhrFactory=e}maybePropagateTrace(e){return this.tracingService?.propagate?this.tracingService.propagate(e):e}handle(e){if(e.method==="JSONP")throw new y(-2800,!1);let r=this.xhrFactory;return $e(null).pipe(hr(()=>new V(o=>{let s=r.build();if(s.open(e.method,e.urlWithParams),e.withCredentials&&(s.withCredentials=!0),e.headers.forEach((_,C)=>s.setRequestHeader(_,C.join(","))),e.headers.has(k_)||s.setRequestHeader(k_,wT),!e.headers.has(R_)){let _=e.detectContentTypeHeader();_!==null&&s.setRequestHeader(R_,_)}if(e.timeout&&(s.timeout=e.timeout),e.responseType){let _=e.responseType.toLowerCase();s.responseType=_!=="json"?_:"text"}let a=e.serializeBody(),l=null,c=()=>{if(l!==null)return l;let _=s.statusText||"OK",C=new qn(s.getAllResponseHeaders()),Q=s.responseURL||e.url;return l=new oc({headers:C,status:s.status,statusText:_,url:Q}),l},d=this.maybePropagateTrace(()=>{let{headers:_,status:C,statusText:Q,url:He}=c(),ve=null;C!==xT&&(ve=typeof s.response>"u"?s.responseText:s.response),C===0&&(C=ve?IT:0);let wn=C>=200&&C<300;if(e.responseType==="json"&&typeof ve=="string"){let Zi=ve;ve=ve.replace(ST,"");try{ve=ve!==""?JSON.parse(ve):null}catch(er){ve=Zi,wn&&(wn=!1,ve={error:er,text:ve})}}wn?(o.next(new cs({body:ve,headers:_,status:C,statusText:Q,url:He||void 0})),o.complete()):o.error(new Li({error:ve,headers:_,status:C,statusText:Q,url:He||void 0}))}),u=this.maybePropagateTrace(_=>{let{url:C}=c(),Q=new Li({error:_,status:s.status||0,statusText:s.statusText||"Unknown Error",url:C||void 0});o.error(Q)}),p=u;e.timeout&&(p=this.maybePropagateTrace(_=>{let{url:C}=c(),Q=new Li({error:new DOMException("Request timed out","TimeoutError"),status:s.status||0,statusText:s.statusText||"Request timeout",url:C||void 0});o.error(Q)}));let h=!1,m=this.maybePropagateTrace(_=>{h||(o.next(c()),h=!0);let C={type:Br.DownloadProgress,loaded:_.loaded};_.lengthComputable&&(C.total=_.total),e.responseType==="text"&&s.responseText&&(C.partialText=s.responseText),o.next(C)}),b=this.maybePropagateTrace(_=>{let C={type:Br.UploadProgress,loaded:_.loaded};_.lengthComputable&&(C.total=_.total),o.next(C)});return s.addEventListener("load",d),s.addEventListener("error",u),s.addEventListener("timeout",p),s.addEventListener("abort",u),e.reportProgress&&(s.addEventListener("progress",m),a!==null&&s.upload&&s.upload.addEventListener("progress",b)),s.send(a),o.next({type:Br.Sent}),()=>{s.removeEventListener("error",u),s.removeEventListener("abort",u),s.removeEventListener("load",d),s.removeEventListener("timeout",p),e.reportProgress&&(s.removeEventListener("progress",m),a!==null&&s.upload&&s.upload.removeEventListener("progress",b)),s.readyState!==s.DONE&&s.abort()}})))}static \u0275fac=function(r){return new(r||t)(E(jr))};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();function L_(t,n){return n(t)}function TT(t,n){return(e,r)=>n.intercept(e,{handle:i=>t(i,r)})}function AT(t,n,e){return(r,i)=>di(e,()=>n(r,o=>t(o,i)))}var V_=new g(""),Kh=new g("",{factory:()=>[]}),j_=new g(""),Qh=new g("",{factory:()=>!0});function NT(){let t=null;return(n,e)=>{t===null&&(t=(f(V_,{optional:!0})??[]).reduceRight(TT,L_));let r=f(bi);if(f(Qh)){let o=r.add();return t(n,e).pipe(ri(o))}else return t(n,e)}}var Xh=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:function(r){let i=null;return r?i=new(r||t):i=E(Zh),i},providedIn:"root"})}return t})();var sc=(()=>{class t{backend;injector;chain=null;pendingTasks=f(bi);contributeToStability=f(Qh);constructor(e,r){this.backend=e,this.injector=r}handle(e){if(this.chain===null){let r=Array.from(new Set([...this.injector.get(Kh),...this.injector.get(j_,[])]));this.chain=r.reduceRight((i,o)=>AT(i,o,this.injector),L_)}if(this.contributeToStability){let r=this.pendingTasks.add();return this.chain(e,i=>this.backend.handle(i)).pipe(ri(r))}else return this.chain(e,r=>this.backend.handle(r))}static \u0275fac=function(r){return new(r||t)(E(Xh),E(Ce))};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),Jh=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:function(r){let i=null;return r?i=new(r||t):i=E(sc),i},providedIn:"root"})}return t})();function Yh(t,n){return{body:n,headers:t.headers,context:t.context,observe:t.observe,params:t.params,reportProgress:t.reportProgress,responseType:t.responseType,withCredentials:t.withCredentials,credentials:t.credentials,transferCache:t.transferCache,timeout:t.timeout,keepalive:t.keepalive,priority:t.priority,cache:t.cache,mode:t.mode,redirect:t.redirect,integrity:t.integrity,referrer:t.referrer,referrerPolicy:t.referrerPolicy}}var Yn=(()=>{class t{handler;constructor(e){this.handler=e}request(e,r,i={}){let o;if(e instanceof Pi)o=e;else{let l;i.headers instanceof qn?l=i.headers:l=new qn(i.headers);let c;i.params&&(i.params instanceof En?c=i.params:c=new En({fromObject:i.params})),o=new Pi(e,r,i.body!==void 0?i.body:null,{headers:l,context:i.context,params:c,reportProgress:i.reportProgress,responseType:i.responseType||"json",withCredentials:i.withCredentials,transferCache:i.transferCache,keepalive:i.keepalive,priority:i.priority,cache:i.cache,mode:i.mode,redirect:i.redirect,credentials:i.credentials,referrer:i.referrer,referrerPolicy:i.referrerPolicy,integrity:i.integrity,timeout:i.timeout})}let s=$e(o).pipe(Ed(l=>this.handler.handle(l)));if(e instanceof Pi||i.observe==="events")return s;let a=s.pipe(xe(l=>l instanceof cs));switch(i.observe||"body"){case"body":switch(o.responseType){case"arraybuffer":return a.pipe(te(l=>{if(l.body!==null&&!(l.body instanceof ArrayBuffer))throw new y(2806,!1);return l.body}));case"blob":return a.pipe(te(l=>{if(l.body!==null&&!(l.body instanceof Blob))throw new y(2807,!1);return l.body}));case"text":return a.pipe(te(l=>{if(l.body!==null&&typeof l.body!="string")throw new y(2808,!1);return l.body}));default:return a.pipe(te(l=>l.body))}case"response":return a;default:throw new y(2809,!1)}}delete(e,r={}){return this.request("DELETE",e,r)}get(e,r={}){return this.request("GET",e,r)}head(e,r={}){return this.request("HEAD",e,r)}jsonp(e,r){return this.request("JSONP",e,{params:new En().append(r,"JSONP_CALLBACK"),observe:"body",responseType:"json"})}options(e,r={}){return this.request("OPTIONS",e,r)}patch(e,r,i={}){return this.request("PATCH",e,Yh(i,r))}post(e,r,i={}){return this.request("POST",e,Yh(i,r))}put(e,r,i={}){return this.request("PUT",e,Yh(i,r))}static \u0275fac=function(r){return new(r||t)(E(Jh))};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var RT=new g("",{factory:()=>!0}),kT="XSRF-TOKEN",OT=new g("",{factory:()=>kT}),FT="X-XSRF-TOKEN",PT=new g("",{factory:()=>FT}),LT=(()=>{class t{cookieName=f(OT);doc=f(S);lastCookieString="";lastToken=null;parseCount=0;getToken(){let e=this.doc.cookie||"";return e!==this.lastCookieString&&(this.parseCount++,this.lastToken=is(e,this.cookieName),this.lastCookieString=e),this.lastToken}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),B_=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:function(r){let i=null;return r?i=new(r||t):i=E(LT),i},providedIn:"root"})}return t})();function VT(t,n){if(!f(RT)||t.method==="GET"||t.method==="HEAD")return n(t);try{let i=f(Gn).href,{origin:o}=new URL(i),{origin:s}=new URL(t.url,o);if(o!==s)return n(t)}catch{return n(t)}let e=f(B_).getToken(),r=f(PT);return e!=null&&!t.headers.has(r)&&(t=t.clone({headers:t.headers.set(r,e)})),n(t)}var ep=(function(t){return t[t.Interceptors=0]="Interceptors",t[t.LegacyInterceptors=1]="LegacyInterceptors",t[t.CustomXsrfConfiguration=2]="CustomXsrfConfiguration",t[t.NoXsrfProtection=3]="NoXsrfProtection",t[t.JsonpSupport=4]="JsonpSupport",t[t.RequestsMadeViaParent=5]="RequestsMadeViaParent",t[t.Fetch=6]="Fetch",t})(ep||{});function jT(t,n){return{\u0275kind:t,\u0275providers:n}}function H_(...t){let n=[Yn,sc,{provide:Jh,useExisting:sc},{provide:Xh,useFactory:()=>f(MT,{optional:!0})??f(Zh)},{provide:Kh,useValue:VT,multi:!0}];for(let e of t)n.push(...e.\u0275providers);return li(n)}var O_=new g("");function U_(){return jT(ep.LegacyInterceptors,[{provide:O_,useFactory:NT},{provide:Kh,useExisting:O_,multi:!0}])}var BT=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({providers:[H_(U_())]})}return t})();var XW=(()=>{class t{_doc;constructor(e){this._doc=e}getTitle(){return this._doc.title}setTitle(e){this._doc.title=e||""}static \u0275fac=function(r){return new(r||t)(E(S))};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var ds=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:function(r){let i=null;return r?i=new(r||t):i=E(HT),i},providedIn:"root"})}return t})(),HT=(()=>{class t extends ds{_doc;constructor(e){super(),this._doc=e}sanitize(e,r){if(r==null)return null;switch(e){case Re.NONE:return r;case Re.HTML:return bn(r,"HTML")?Dt(r):Of(this._doc,String(r)).toString();case Re.STYLE:return bn(r,"Style")?Dt(r):r;case Re.SCRIPT:if(bn(r,"Script"))return Dt(r);throw new y(5200,!1);case Re.URL:return bn(r,"URL")?Dt(r):Ho(String(r));case Re.RESOURCE_URL:if(bn(r,"ResourceURL"))return Dt(r);throw new y(5201,!1);default:throw new y(5202,!1)}}bypassSecurityTrustHtml(e){return Tf(e)}bypassSecurityTrustStyle(e){return Af(e)}bypassSecurityTrustScript(e){return Nf(e)}bypassSecurityTrustUrl(e){return Rf(e)}bypassSecurityTrustResourceUrl(e){return kf(e)}static \u0275fac=function(r){return new(r||t)(E(S))};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var $T=new g("cdk-dir-doc",{providedIn:"root",factory:()=>f(S)}),zT=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function $_(t){let n=t?.toLowerCase()||"";return n==="auto"&&typeof navigator<"u"&&navigator?.language?zT.test(navigator.language)?"rtl":"ltr":n==="rtl"?"rtl":"ltr"}var Zn=(()=>{class t{get value(){return this.valueSignal()}valueSignal=be("ltr");change=new Y;constructor(){let e=f($T,{optional:!0});if(e){let r=e.body?e.body.dir:null,i=e.documentElement?e.documentElement.dir:null;this.valueSignal.set($_(r||i||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var ge=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({})}return t})();var WT=["*"];var GT=[[["","mat-card-avatar",""],["","matCardAvatar",""]],[["mat-card-title"],["mat-card-subtitle"],["","mat-card-title",""],["","mat-card-subtitle",""],["","matCardTitle",""],["","matCardSubtitle",""]],"*"],qT=["[mat-card-avatar], [matCardAvatar]",`mat-card-title, mat-card-subtitle,
      [mat-card-title], [mat-card-subtitle],
      [matCardTitle], [matCardSubtitle]`,"*"],YT=new g("MAT_CARD_CONFIG"),h3=(()=>{class t{appearance;constructor(){let e=f(YT,{optional:!0});this.appearance=e?.appearance||"raised"}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["mat-card"]],hostAttrs:[1,"mat-mdc-card","mdc-card"],hostVars:8,hostBindings:function(r,i){r&2&&q("mat-mdc-card-outlined",i.appearance==="outlined")("mdc-card--outlined",i.appearance==="outlined")("mat-mdc-card-filled",i.appearance==="filled")("mdc-card--filled",i.appearance==="filled")},inputs:{appearance:"appearance"},exportAs:["matCard"],ngContentSelectors:WT,decls:1,vars:0,template:function(r,i){r&1&&(Oe(),z(0))},styles:[`.mat-mdc-card {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  position: relative;
  border-style: solid;
  border-width: 0;
  background-color: var(--mat-card-elevated-container-color, var(--mat-sys-surface-container-low));
  border-color: var(--mat-card-elevated-container-color, var(--mat-sys-surface-container-low));
  border-radius: var(--mat-card-elevated-container-shape, var(--mat-sys-corner-medium));
  box-shadow: var(--mat-card-elevated-container-elevation, var(--mat-sys-level1));
}
.mat-mdc-card::after {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: solid 1px transparent;
  content: "";
  display: block;
  pointer-events: none;
  box-sizing: border-box;
  border-radius: var(--mat-card-elevated-container-shape, var(--mat-sys-corner-medium));
}

.mat-mdc-card-outlined {
  background-color: var(--mat-card-outlined-container-color, var(--mat-sys-surface));
  border-radius: var(--mat-card-outlined-container-shape, var(--mat-sys-corner-medium));
  border-width: var(--mat-card-outlined-outline-width, 1px);
  border-color: var(--mat-card-outlined-outline-color, var(--mat-sys-outline-variant));
  box-shadow: var(--mat-card-outlined-container-elevation, var(--mat-sys-level0));
}
.mat-mdc-card-outlined::after {
  border: none;
}

.mat-mdc-card-filled {
  background-color: var(--mat-card-filled-container-color, var(--mat-sys-surface-container-highest));
  border-radius: var(--mat-card-filled-container-shape, var(--mat-sys-corner-medium));
  box-shadow: var(--mat-card-filled-container-elevation, var(--mat-sys-level0));
}

.mdc-card__media {
  position: relative;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
.mdc-card__media::before {
  display: block;
  content: "";
}
.mdc-card__media:first-child {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}
.mdc-card__media:last-child {
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
}

.mat-mdc-card-actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  padding: 8px;
}

.mat-mdc-card-title {
  font-family: var(--mat-card-title-text-font, var(--mat-sys-title-large-font));
  line-height: var(--mat-card-title-text-line-height, var(--mat-sys-title-large-line-height));
  font-size: var(--mat-card-title-text-size, var(--mat-sys-title-large-size));
  letter-spacing: var(--mat-card-title-text-tracking, var(--mat-sys-title-large-tracking));
  font-weight: var(--mat-card-title-text-weight, var(--mat-sys-title-large-weight));
}

.mat-mdc-card-subtitle {
  color: var(--mat-card-subtitle-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-card-subtitle-text-font, var(--mat-sys-title-medium-font));
  line-height: var(--mat-card-subtitle-text-line-height, var(--mat-sys-title-medium-line-height));
  font-size: var(--mat-card-subtitle-text-size, var(--mat-sys-title-medium-size));
  letter-spacing: var(--mat-card-subtitle-text-tracking, var(--mat-sys-title-medium-tracking));
  font-weight: var(--mat-card-subtitle-text-weight, var(--mat-sys-title-medium-weight));
}

.mat-mdc-card-title,
.mat-mdc-card-subtitle {
  display: block;
  margin: 0;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle {
  padding: 16px 16px 0;
}

.mat-mdc-card-header {
  display: flex;
  padding: 16px 16px 0;
}

.mat-mdc-card-content {
  display: block;
  padding: 0 16px;
}
.mat-mdc-card-content:first-child {
  padding-top: 16px;
}
.mat-mdc-card-content:last-child {
  padding-bottom: 16px;
}

.mat-mdc-card-title-group {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.mat-mdc-card-avatar {
  height: 40px;
  width: 40px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-bottom: 16px;
  object-fit: cover;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title {
  line-height: normal;
}

.mat-mdc-card-sm-image {
  width: 80px;
  height: 80px;
}

.mat-mdc-card-md-image {
  width: 112px;
  height: 112px;
}

.mat-mdc-card-lg-image {
  width: 152px;
  height: 152px;
}

.mat-mdc-card-xl-image {
  width: 240px;
  height: 240px;
}

.mat-mdc-card-subtitle ~ .mat-mdc-card-title,
.mat-mdc-card-title ~ .mat-mdc-card-subtitle,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-title-group .mat-mdc-card-title,
.mat-mdc-card-title-group .mat-mdc-card-subtitle {
  padding-top: 0;
}

.mat-mdc-card-content > :last-child:not(.mat-mdc-card-footer) {
  margin-bottom: 0;
}

.mat-mdc-card-actions-align-end {
  justify-content: flex-end;
}
`],encapsulation:2,changeDetection:0})}return t})(),p3=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["mat-card-title"],["","mat-card-title",""],["","matCardTitle",""]],hostAttrs:[1,"mat-mdc-card-title"]})}return t})();var m3=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["mat-card-content"]],hostAttrs:[1,"mat-mdc-card-content"]})}return t})();var g3=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["mat-card-header"]],hostAttrs:[1,"mat-mdc-card-header"],ngContentSelectors:qT,decls:4,vars:0,consts:[[1,"mat-mdc-card-header-text"]],template:function(r,i){r&1&&(Oe(GT),z(0),Ct(1,"div",0),z(2,1),wt(),z(3,2))},encapsulation:2,changeDetection:0})}return t})();var v3=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({imports:[ge]})}return t})();function us(t){return t.buttons===0||t.detail===0}function fs(t){let n=t.touches&&t.touches[0]||t.changedTouches&&t.changedTouches[0];return!!n&&n.identifier===-1&&(n.radiusX==null||n.radiusX===1)&&(n.radiusY==null||n.radiusY===1)}var np;function z_(){if(np==null){let t=typeof document<"u"?document.head:null;np=!!(t&&(t.createShadowRoot||t.attachShadow))}return np}function rp(t){if(z_()){let n=t.getRootNode?t.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&n instanceof ShadowRoot)return n}return null}function ZT(){let t=typeof document<"u"&&document?document.activeElement:null;for(;t&&t.shadowRoot;){let n=t.shadowRoot.activeElement;if(n===t)break;t=n}return t}function Be(t){return t.composedPath?t.composedPath()[0]:t.target}var ip;try{ip=typeof Intl<"u"&&Intl.v8BreakIterator}catch{ip=!1}var fe=(()=>{class t{_platformId=f(Or);isBrowser=this._platformId?b_(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||ip)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;constructor(){}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var hs;function W_(){if(hs==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>hs=!0}))}finally{hs=hs||!1}return hs}function ji(t){return W_()?t:!!t.capture}function G_(t,n=0){return q_(t)?Number(t):arguments.length===2?n:0}function q_(t){return!isNaN(parseFloat(t))&&!isNaN(Number(t))}function on(t){return t instanceof H?t.nativeElement:t}var Y_=new g("cdk-input-modality-detector-options"),Z_={ignoreKeys:[18,17,224,91,16]},K_=650,op={passive:!0,capture:!0},Q_=(()=>{class t{_platform=f(fe);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new lr(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(r=>r===e.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=Be(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<K_||(this._modality.next(us(e)?"keyboard":"mouse"),this._mostRecentTarget=Be(e))};_onTouchstart=e=>{if(fs(e)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=Be(e)};constructor(){let e=f(A),r=f(S),i=f(Y_,{optional:!0});if(this._options=D(D({},Z_),i),this.modalityDetected=this._modality.pipe(uo(1)),this.modalityChanged=this.modalityDetected.pipe(fa()),this._platform.isBrowser){let o=f(Pe).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[o.listen(r,"keydown",this._onKeydown,op),o.listen(r,"mousedown",this._onMousedown,op),o.listen(r,"touchstart",this._onTouchstart,op)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),ps=(function(t){return t[t.IMMEDIATE=0]="IMMEDIATE",t[t.EVENTUAL=1]="EVENTUAL",t})(ps||{}),X_=new g("cdk-focus-monitor-default-options"),ac=ji({passive:!0,capture:!0}),sp=(()=>{class t{_ngZone=f(A);_platform=f(fe);_inputModalityDetector=f(Q_);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=f(S);_stopInputModalityDetector=new w;constructor(){let e=f(X_,{optional:!0});this._detectionMode=e?.detectionMode||ps.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let r=Be(e);for(let i=r;i;i=i.parentElement)e.type==="focus"?this._onFocus(e,i):this._onBlur(e,i)};monitor(e,r=!1){let i=on(e);if(!this._platform.isBrowser||i.nodeType!==1)return $e();let o=rp(i)||this._document,s=this._elementInfo.get(i);if(s)return r&&(s.checkChildren=!0),s.subject;let a={checkChildren:r,subject:new w,rootNode:o};return this._elementInfo.set(i,a),this._registerGlobalListeners(a),a.subject}stopMonitoring(e){let r=on(e),i=this._elementInfo.get(r);i&&(i.subject.complete(),this._setClasses(r),this._elementInfo.delete(r),this._removeGlobalListeners(i))}focusVia(e,r,i){let o=on(e),s=this._document.activeElement;o===s?this._getClosestElementsInfo(o).forEach(([a,l])=>this._originChanged(a,r,l)):(this._setOrigin(r),typeof o.focus=="function"&&o.focus(i))}ngOnDestroy(){this._elementInfo.forEach((e,r)=>this.stopMonitoring(r))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?"mouse":"program"}_shouldBeAttributedToTouch(e){return this._detectionMode===ps.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,r){e.classList.toggle("cdk-focused",!!r),e.classList.toggle("cdk-touch-focused",r==="touch"),e.classList.toggle("cdk-keyboard-focused",r==="keyboard"),e.classList.toggle("cdk-mouse-focused",r==="mouse"),e.classList.toggle("cdk-program-focused",r==="program")}_setOrigin(e,r=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e==="touch"&&r,this._detectionMode===ps.IMMEDIATE){clearTimeout(this._originTimeoutId);let i=this._originFromTouchInteraction?K_:1;this._originTimeoutId=setTimeout(()=>this._origin=null,i)}})}_onFocus(e,r){let i=this._elementInfo.get(r),o=Be(e);!i||!i.checkChildren&&r!==o||this._originChanged(r,this._getFocusOrigin(o),i)}_onBlur(e,r){let i=this._elementInfo.get(r);!i||i.checkChildren&&e.relatedTarget instanceof Node&&r.contains(e.relatedTarget)||(this._setClasses(r),this._emitOrigin(i,null))}_emitOrigin(e,r){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(r))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let r=e.rootNode,i=this._rootNodeFocusListenerCount.get(r)||0;i||this._ngZone.runOutsideAngular(()=>{r.addEventListener("focus",this._rootNodeFocusAndBlurListener,ac),r.addEventListener("blur",this._rootNodeFocusAndBlurListener,ac)}),this._rootNodeFocusListenerCount.set(r,i+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(Fe(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,!0)}))}_removeGlobalListeners(e){let r=e.rootNode;if(this._rootNodeFocusListenerCount.has(r)){let i=this._rootNodeFocusListenerCount.get(r);i>1?this._rootNodeFocusListenerCount.set(r,i-1):(r.removeEventListener("focus",this._rootNodeFocusAndBlurListener,ac),r.removeEventListener("blur",this._rootNodeFocusAndBlurListener,ac),this._rootNodeFocusListenerCount.delete(r))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,r,i){this._setClasses(e,r),this._emitOrigin(i,r),this._lastFocusOrigin=r}_getClosestElementsInfo(e){let r=[];return this._elementInfo.forEach((i,o)=>{(o===e||i.checkChildren&&o.contains(e))&&r.push([o,i])}),r}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:r,mostRecentModality:i}=this._inputModalityDetector;if(i!=="mouse"||!r||r===e||e.nodeName!=="INPUT"&&e.nodeName!=="TEXTAREA"||e.disabled)return!1;let o=e.labels;if(o){for(let s=0;s<o.length;s++)if(o[s].contains(r))return!0}return!1}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var lc=new WeakMap,St=(()=>{class t{_appRef;_injector=f(B);_environmentInjector=f(Ce);load(e){let r=this._appRef=this._appRef||this._injector.get(Et),i=lc.get(r);i||(i={loaders:new Set,refs:[]},lc.set(r,i),r.onDestroy(()=>{lc.get(r)?.refs.forEach(o=>o.destroy()),lc.delete(r)})),i.loaders.has(e)||(i.loaders.add(e),i.refs.push(Ll(e,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var ms=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(r,i){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2,changeDetection:0})}return t})(),cc;function KT(){if(cc===void 0&&(cc=null,typeof window<"u")){let t=window;t.trustedTypes!==void 0&&(cc=t.trustedTypes.createPolicy("angular#components",{createHTML:n=>n}))}return cc}function Hr(t){return KT()?.createHTML(t)||t}function J_(t,n,e){let r=e.sanitize(Re.HTML,n);t.innerHTML=Hr(r||"")}function Bi(t){return Array.isArray(t)?t:[t]}var eD=new Set,Ur,dc=(()=>{class t{_platform=f(fe);_nonce=f(Fr,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):XT}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&QT(e,this._nonce),this._matchMedia(e)}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();function QT(t,n){if(!eD.has(t))try{Ur||(Ur=document.createElement("style"),n&&Ur.setAttribute("nonce",n),Ur.setAttribute("type","text/css"),document.head.appendChild(Ur)),Ur.sheet&&(Ur.sheet.insertRule(`@media ${t} {body{ }}`,0),eD.add(t))}catch(e){console.error(e)}}function XT(t){return{matches:t==="all"||t==="",media:t,addListener:()=>{},removeListener:()=>{}}}var gs=(()=>{class t{_mediaMatcher=f(dc);_zone=f(A);_queries=new Map;_destroySubject=new w;constructor(){}ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(e){return tD(Bi(e)).some(i=>this._registerQuery(i).mql.matches)}observe(e){let i=tD(Bi(e)).map(s=>this._registerQuery(s).observable),o=_d(i);return o=ni(o.pipe(cn(1)),o.pipe(uo(1),lo(0))),o.pipe(te(s=>{let a={matches:!1,breakpoints:{}};return s.forEach(({matches:l,query:c})=>{a.matches=a.matches||l,a.breakpoints[c]=l}),a}))}_registerQuery(e){if(this._queries.has(e))return this._queries.get(e);let r=this._mediaMatcher.matchMedia(e),o={observable:new V(s=>{let a=l=>this._zone.run(()=>s.next(l));return r.addListener(a),()=>{r.removeListener(a)}}).pipe(dn(r),te(({matches:s})=>({query:e,matches:s})),Fe(this._destroySubject)),mql:r};return this._queries.set(e,o),o}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();function tD(t){return t.map(n=>n.split(",")).reduce((n,e)=>n.concat(e)).map(n=>n.trim())}var JT=(()=>{class t{create(e){return typeof MutationObserver>"u"?null:new MutationObserver(e)}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var uc=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({providers:[JT]})}return t})();var iD=new g("liveAnnouncerElement",{providedIn:"root",factory:()=>null}),oD=new g("LIVE_ANNOUNCER_DEFAULT_OPTIONS"),eA=0,vs=(()=>{class t{_ngZone=f(A);_defaultOptions=f(oD,{optional:!0});_liveElement;_document=f(S);_sanitizer=f(ds);_previousTimeout;_currentPromise;_currentResolve;constructor(){let e=f(iD,{optional:!0});this._liveElement=e||this._createLiveElement()}announce(e,...r){let i=this._defaultOptions,o,s;return r.length===1&&typeof r[0]=="number"?s=r[0]:[o,s]=r,this.clear(),clearTimeout(this._previousTimeout),o||(o=i&&i.politeness?i.politeness:"polite"),s==null&&i&&(s=i.duration),this._liveElement.setAttribute("aria-live",o),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(a=>this._currentResolve=a)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!e||typeof e=="string"?this._liveElement.textContent=e:J_(this._liveElement,e,this._sanitizer),typeof s=="number"&&(this._previousTimeout=setTimeout(()=>this.clear(),s)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent="")}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let e="cdk-live-announcer-element",r=this._document.getElementsByClassName(e),i=this._document.createElement("div");for(let o=0;o<r.length;o++)r[o].remove();return i.classList.add(e),i.classList.add("cdk-visually-hidden"),i.setAttribute("aria-atomic","true"),i.setAttribute("aria-live","polite"),i.id=`cdk-live-announcer-${eA++}`,this._document.body.appendChild(i),i}_exposeAnnouncerToModals(e){let r=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let i=0;i<r.length;i++){let o=r[i],s=o.getAttribute("aria-owns");s?s.indexOf(e)===-1&&o.setAttribute("aria-owns",s+" "+e):o.setAttribute("aria-owns",e)}}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var Kn=(function(t){return t[t.NONE=0]="NONE",t[t.BLACK_ON_WHITE=1]="BLACK_ON_WHITE",t[t.WHITE_ON_BLACK=2]="WHITE_ON_BLACK",t})(Kn||{}),nD="cdk-high-contrast-black-on-white",rD="cdk-high-contrast-white-on-black",ap="cdk-high-contrast-active",sD=(()=>{class t{_platform=f(fe);_hasCheckedHighContrastMode=!1;_document=f(S);_breakpointSubscription;constructor(){this._breakpointSubscription=f(gs).observe("(forced-colors: active)").subscribe(()=>{this._hasCheckedHighContrastMode&&(this._hasCheckedHighContrastMode=!1,this._applyBodyHighContrastModeCssClasses())})}getHighContrastMode(){if(!this._platform.isBrowser)return Kn.NONE;let e=this._document.createElement("div");e.style.backgroundColor="rgb(1,2,3)",e.style.position="absolute",this._document.body.appendChild(e);let r=this._document.defaultView||window,i=r&&r.getComputedStyle?r.getComputedStyle(e):null,o=(i&&i.backgroundColor||"").replace(/ /g,"");switch(e.remove(),o){case"rgb(0,0,0)":case"rgb(45,50,54)":case"rgb(32,32,32)":return Kn.WHITE_ON_BLACK;case"rgb(255,255,255)":case"rgb(255,250,239)":return Kn.BLACK_ON_WHITE}return Kn.NONE}ngOnDestroy(){this._breakpointSubscription.unsubscribe()}_applyBodyHighContrastModeCssClasses(){if(!this._hasCheckedHighContrastMode&&this._platform.isBrowser&&this._document.body){let e=this._document.body.classList;e.remove(ap,nD,rD),this._hasCheckedHighContrastMode=!0;let r=this.getHighContrastMode();r===Kn.BLACK_ON_WHITE?e.add(ap,nD):r===Kn.WHITE_ON_BLACK&&e.add(ap,rD)}}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),tA=(()=>{class t{constructor(){f(sD)._applyBodyHighContrastModeCssClasses()}static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({imports:[uc]})}return t})();var nA=200,fc=class{_letterKeyStream=new w;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new w;selectedItem=this._selectedItem;constructor(n,e){let r=typeof e?.debounceInterval=="number"?e.debounceInterval:nA;e?.skipPredicate&&(this._skipPredicateFn=e.skipPredicate),this.setItems(n),this._setupKeyHandler(r)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(n){this._selectedItemIndex=n}setItems(n){this._items=n}handleKey(n){let e=n.keyCode;n.key&&n.key.length===1?this._letterKeyStream.next(n.key.toLocaleUpperCase()):(e>=65&&e<=90||e>=48&&e<=57)&&this._letterKeyStream.next(String.fromCharCode(e))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(n){this._letterKeyStream.pipe(Tn(e=>this._pressedLetters.push(e)),lo(n),xe(()=>this._pressedLetters.length>0),te(()=>this._pressedLetters.join("").toLocaleUpperCase())).subscribe(e=>{for(let r=1;r<this._items.length+1;r++){let i=(this._selectedItemIndex+r)%this._items.length,o=this._items[i];if(!this._skipPredicateFn?.(o)&&o.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(o);break}}this._pressedLetters=[]})}};function sn(t,...n){return n.length?n.some(e=>t[e]):t.altKey||t.shiftKey||t.ctrlKey||t.metaKey}var Hi=class{_items;_activeItemIndex=be(-1);_activeItem=be(null);_wrap=!1;_typeaheadSubscription=ee.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=n=>n.disabled;constructor(n,e){this._items=n,n instanceof Nr?this._itemChangesSubscription=n.changes.subscribe(r=>this._itemsChanged(r.toArray())):zn(n)&&(this._effectRef=Sr(()=>this._itemsChanged(n()),{injector:e}))}tabOut=new w;change=new w;skipPredicate(n){return this._skipPredicateFn=n,this}withWrap(n=!0){return this._wrap=n,this}withVerticalOrientation(n=!0){return this._vertical=n,this}withHorizontalOrientation(n){return this._horizontal=n,this}withAllowedModifierKeys(n){return this._allowedModifierKeys=n,this}withTypeAhead(n=200){this._typeaheadSubscription.unsubscribe();let e=this._getItemsArray();return this._typeahead=new fc(e,{debounceInterval:typeof n=="number"?n:void 0,skipPredicate:r=>this._skipPredicateFn(r)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(r=>{this.setActiveItem(r)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(n=!0){return this._homeAndEnd=n,this}withPageUpDown(n=!0,e=10){return this._pageUpAndDown={enabled:n,delta:e},this}setActiveItem(n){let e=this._activeItem();this.updateActiveItem(n),this._activeItem()!==e&&this.change.next(this._activeItemIndex())}onKeydown(n){let e=n.keyCode,i=["altKey","ctrlKey","metaKey","shiftKey"].every(o=>!n[o]||this._allowedModifierKeys.indexOf(o)>-1);switch(e){case 9:this.tabOut.next();return;case 40:if(this._vertical&&i){this.setNextItemActive();break}else return;case 38:if(this._vertical&&i){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&i){this._horizontal==="rtl"?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&i){this._horizontal==="rtl"?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&i){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&i){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&i){let o=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(o>0?o:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&i){let o=this._activeItemIndex()+this._pageUpAndDown.delta,s=this._getItemsArray().length;this._setActiveItemByIndex(o<s?o:s-1,-1);break}else return;default:(i||sn(n,"shiftKey"))&&this._typeahead?.handleKey(n);return}this._typeahead?.reset(),n.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(n){let e=this._getItemsArray(),r=typeof n=="number"?n:e.indexOf(n),i=e[r];this._activeItem.set(i??null),this._activeItemIndex.set(r),this._typeahead?.setCurrentSelectedItemIndex(r)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(n){this._wrap?this._setActiveInWrapMode(n):this._setActiveInDefaultMode(n)}_setActiveInWrapMode(n){let e=this._getItemsArray();for(let r=1;r<=e.length;r++){let i=(this._activeItemIndex()+n*r+e.length)%e.length,o=e[i];if(!this._skipPredicateFn(o)){this.setActiveItem(i);return}}}_setActiveInDefaultMode(n){this._setActiveItemByIndex(this._activeItemIndex()+n,n)}_setActiveItemByIndex(n,e){let r=this._getItemsArray();if(r[n]){for(;this._skipPredicateFn(r[n]);)if(n+=e,!r[n])return;this.setActiveItem(n)}}_getItemsArray(){return zn(this._items)?this._items():this._items instanceof Nr?this._items.toArray():this._items}_itemsChanged(n){this._typeahead?.setItems(n);let e=this._activeItem();if(e){let r=n.indexOf(e);r>-1&&r!==this._activeItemIndex()&&(this._activeItemIndex.set(r),this._typeahead?.setCurrentSelectedItemIndex(r))}}};var ys=class extends Hi{setActiveItem(n){this.activeItem&&this.activeItem.setInactiveStyles(),super.setActiveItem(n),this.activeItem&&this.activeItem.setActiveStyles()}};var dD=class extends Hi{_origin="program";setFocusOrigin(n){return this._origin=n,this}setActiveItem(n){super.setActiveItem(n),this.activeItem&&this.activeItem.focus(this._origin)}};var dp={},Xe=class t{_appId=f(Un);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(n,e=!1){return this._appId!=="ng"&&(n+=this._appId),dp.hasOwnProperty(n)||(dp[n]=0),`${n}${e?t._infix+"-":""}${dp[n]++}`}static \u0275fac=function(e){return new(e||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})};var fD=" ";function hp(t,n,e){let r=pc(t,n);e=e.trim(),!r.some(i=>i.trim()===e)&&(r.push(e),t.setAttribute(n,r.join(fD)))}function mc(t,n,e){let r=pc(t,n);e=e.trim();let i=r.filter(o=>o!==e);i.length?t.setAttribute(n,i.join(fD)):t.removeAttribute(n)}function pc(t,n){return t.getAttribute(n)?.match(/\S+/g)??[]}var hD="cdk-describedby-message",hc="cdk-describedby-host",fp=0,n4=(()=>{class t{_platform=f(fe);_document=f(S);_messageRegistry=new Map;_messagesContainer=null;_id=`${fp++}`;constructor(){f(St).load(ms),this._id=f(Un)+"-"+fp++}describe(e,r,i){if(!this._canBeDescribed(e,r))return;let o=up(r,i);typeof r!="string"?(uD(r,this._id),this._messageRegistry.set(o,{messageElement:r,referenceCount:0})):this._messageRegistry.has(o)||this._createMessageElement(r,i),this._isElementDescribedByMessage(e,o)||this._addMessageReference(e,o)}removeDescription(e,r,i){if(!r||!this._isElementNode(e))return;let o=up(r,i);if(this._isElementDescribedByMessage(e,o)&&this._removeMessageReference(e,o),typeof r=="string"){let s=this._messageRegistry.get(o);s&&s.referenceCount===0&&this._deleteMessageElement(o)}this._messagesContainer?.childNodes.length===0&&(this._messagesContainer.remove(),this._messagesContainer=null)}ngOnDestroy(){let e=this._document.querySelectorAll(`[${hc}="${this._id}"]`);for(let r=0;r<e.length;r++)this._removeCdkDescribedByReferenceIds(e[r]),e[r].removeAttribute(hc);this._messagesContainer?.remove(),this._messagesContainer=null,this._messageRegistry.clear()}_createMessageElement(e,r){let i=this._document.createElement("div");uD(i,this._id),i.textContent=e,r&&i.setAttribute("role",r),this._createMessagesContainer(),this._messagesContainer.appendChild(i),this._messageRegistry.set(up(e,r),{messageElement:i,referenceCount:0})}_deleteMessageElement(e){this._messageRegistry.get(e)?.messageElement?.remove(),this._messageRegistry.delete(e)}_createMessagesContainer(){if(this._messagesContainer)return;let e="cdk-describedby-message-container",r=this._document.querySelectorAll(`.${e}[platform="server"]`);for(let o=0;o<r.length;o++)r[o].remove();let i=this._document.createElement("div");i.style.visibility="hidden",i.classList.add(e),i.classList.add("cdk-visually-hidden"),this._platform.isBrowser||i.setAttribute("platform","server"),this._document.body.appendChild(i),this._messagesContainer=i}_removeCdkDescribedByReferenceIds(e){let r=pc(e,"aria-describedby").filter(i=>i.indexOf(hD)!=0);e.setAttribute("aria-describedby",r.join(" "))}_addMessageReference(e,r){let i=this._messageRegistry.get(r);hp(e,"aria-describedby",i.messageElement.id),e.setAttribute(hc,this._id),i.referenceCount++}_removeMessageReference(e,r){let i=this._messageRegistry.get(r);i.referenceCount--,mc(e,"aria-describedby",i.messageElement.id),e.removeAttribute(hc)}_isElementDescribedByMessage(e,r){let i=pc(e,"aria-describedby"),o=this._messageRegistry.get(r),s=o&&o.messageElement.id;return!!s&&i.indexOf(s)!=-1}_canBeDescribed(e,r){if(!this._isElementNode(e))return!1;if(r&&typeof r=="object")return!0;let i=r==null?"":`${r}`.trim(),o=e.getAttribute("aria-label");return i?!o||o.trim()!==i:!1}_isElementNode(e){return e.nodeType===this._document.ELEMENT_NODE}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();function up(t,n){return typeof t=="string"?`${n||""}/${t}`:t}function uD(t,n){t.id||(t.id=`${hD}-${n}-${fp++}`)}function Ie(t){return t==null?"":typeof t=="string"?t:`${t}px`}function pD(t){return t!=null&&`${t}`!="false"}var $r;function mD(){if($r==null){if(typeof document!="object"||!document||typeof Element!="function"||!Element)return $r=!1,$r;if(document.documentElement?.style&&"scrollBehavior"in document.documentElement.style)$r=!0;else{let t=Element.prototype.scrollTo;t?$r=!/\{\s*\[native code\]\s*\}/.test(t.toString()):$r=!1}}return $r}function pp(){return typeof __karma__<"u"&&!!__karma__||typeof jasmine<"u"&&!!jasmine||typeof jest<"u"&&!!jest||typeof Mocha<"u"&&!!Mocha}var Ui,gD=["color","button","checkbox","date","datetime-local","email","file","hidden","image","month","number","password","radio","range","reset","search","submit","tel","text","time","url","week"];function p4(){if(Ui)return Ui;if(typeof document!="object"||!document)return Ui=new Set(gD),Ui;let t=document.createElement("input");return Ui=new Set(gD.filter(n=>(t.setAttribute("type",n),t.type===n))),Ui}var mp=class{_box;_destroyed=new w;_resizeSubject=new w;_resizeObserver;_elementObservables=new Map;constructor(n){this._box=n,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(n){return this._elementObservables.has(n)||this._elementObservables.set(n,new V(e=>{let r=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(n,{box:this._box}),()=>{this._resizeObserver?.unobserve(n),r.unsubscribe(),this._elementObservables.delete(n)}}).pipe(xe(e=>e.some(r=>r.target===n)),pa({bufferSize:1,refCount:!0}),Fe(this._destroyed))),this._elementObservables.get(n)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},vD=(()=>{class t{_cleanupErrorListener;_observers=new Map;_ngZone=f(A);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,r){let i=r?.box||"content-box";return this._observers.has(i)||this._observers.set(i,new mp(i)),this._observers.get(i).observe(e)}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var yD={XSmall:"(max-width: 599.98px)",Small:"(min-width: 600px) and (max-width: 959.98px)",Medium:"(min-width: 960px) and (max-width: 1279.98px)",Large:"(min-width: 1280px) and (max-width: 1919.98px)",XLarge:"(min-width: 1920px)",Handset:"(max-width: 599.98px) and (orientation: portrait), (max-width: 959.98px) and (orientation: landscape)",Tablet:"(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait), (min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)",Web:"(min-width: 840px) and (orientation: portrait), (min-width: 1280px) and (orientation: landscape)",HandsetPortrait:"(max-width: 599.98px) and (orientation: portrait)",TabletPortrait:"(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait)",WebPortrait:"(min-width: 840px) and (orientation: portrait)",HandsetLandscape:"(max-width: 959.98px) and (orientation: landscape)",TabletLandscape:"(min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)",WebLandscape:"(min-width: 1280px) and (orientation: landscape)"};var rA=new g("MATERIAL_ANIMATIONS"),bD=null;function iA(){return f(rA,{optional:!0})?.animationsDisabled||f(Bo,{optional:!0})==="NoopAnimations"?"di-disabled":(bD??=f(dc).matchMedia("(prefers-reduced-motion)").matches,bD?"reduced-motion":"enabled")}function Je(){return iA()!=="enabled"}var oA=["notch"],sA=["matFormFieldNotchedOutline",""],aA=["*"],_D=["iconPrefixContainer"],DD=["textPrefixContainer"],ED=["iconSuffixContainer"],CD=["textSuffixContainer"],lA=["textField"],cA=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],dA=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function uA(t,n){t&1&&Qe(0,"span",21)}function fA(t,n){if(t&1&&(G(0,"label",20),z(1,1),he(2,uA,1,0,"span",21),J()),t&2){let e=De(2);nt("floating",e._shouldLabelFloat())("monitorResize",e._hasOutline())("id",e._labelId),Me("for",e._control.disableAutomaticLabeling?null:e._control.id),$(2),pe(!e.hideRequiredMarker&&e._control.required?2:-1)}}function hA(t,n){if(t&1&&he(0,fA,3,5,"label",20),t&2){let e=De();pe(e._hasFloatingLabel()?0:-1)}}function pA(t,n){t&1&&Qe(0,"div",7)}function mA(t,n){}function gA(t,n){if(t&1&&nn(0,mA,0,0,"ng-template",13),t&2){De(2);let e=Ni(1);nt("ngTemplateOutlet",e)}}function vA(t,n){if(t&1&&(G(0,"div",9),he(1,gA,1,1,null,13),J()),t&2){let e=De();nt("matFormFieldNotchedOutlineOpen",e._shouldLabelFloat()),$(),pe(e._forceDisplayInfixLabel()?-1:1)}}function yA(t,n){t&1&&(G(0,"div",10,2),z(2,2),J())}function bA(t,n){t&1&&(G(0,"div",11,3),z(2,3),J())}function _A(t,n){}function DA(t,n){if(t&1&&nn(0,_A,0,0,"ng-template",13),t&2){De();let e=Ni(1);nt("ngTemplateOutlet",e)}}function EA(t,n){t&1&&(G(0,"div",14,4),z(2,4),J())}function CA(t,n){t&1&&(G(0,"div",15,5),z(2,5),J())}function wA(t,n){t&1&&Qe(0,"div",16)}function IA(t,n){t&1&&(G(0,"div",18),z(1,6),J())}function xA(t,n){if(t&1&&(G(0,"mat-hint",22),Bt(1),J()),t&2){let e=De(2);nt("id",e._hintLabelId),$(),Vr(e.hintLabel)}}function MA(t,n){if(t&1&&(G(0,"div",19),he(1,xA,2,2,"mat-hint",22),z(2,7),Qe(3,"div",23),z(4,8),J()),t&2){let e=De();$(),pe(e.hintLabel?1:-1)}}var gp=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["mat-label"]]})}return t})(),yp=new g("MatError"),SA=(()=>{class t{id=f(Xe).getId("mat-mdc-error-");constructor(){}static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["mat-error"],["","matError",""]],hostAttrs:[1,"mat-mdc-form-field-error","mat-mdc-form-field-bottom-align"],hostVars:1,hostBindings:function(r,i){r&2&&Pr("id",i.id)},inputs:{id:"id"},features:[je([{provide:yp,useExisting:t}])]})}return t})(),vp=(()=>{class t{align="start";id=f(Xe).getId("mat-mdc-hint-");static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(r,i){r&2&&(Pr("id",i.id),Me("align",null),q("mat-mdc-form-field-hint-end",i.align==="end"))},inputs:{align:"align",id:"id"}})}return t})(),AD=new g("MatPrefix");var bp=new g("MatSuffix"),TA=(()=>{class t{set _isTextSelector(e){this._isText=!0}_isText=!1;static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["","matSuffix",""],["","matIconSuffix",""],["","matTextSuffix",""]],inputs:{_isTextSelector:[0,"matTextSuffix","_isTextSelector"]},features:[je([{provide:bp,useExisting:t}])]})}return t})(),ND=new g("FloatingLabelParent"),wD=(()=>{class t{_elementRef=f(H);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=f(vD);_ngZone=f(A);_parent=f(ND);_resizeSubscription=new ee;constructor(){}ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return AA(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(r,i){r&2&&q("mdc-floating-label--float-above",i.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return t})();function AA(t){let n=t;if(n.offsetParent!==null)return n.scrollWidth;let e=n.cloneNode(!0);e.style.setProperty("position","absolute"),e.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(e);let r=e.scrollWidth;return e.remove(),r}var ID="mdc-line-ripple--active",gc="mdc-line-ripple--deactivating",xD=(()=>{class t{_elementRef=f(H);_cleanupTransitionEnd;constructor(){let e=f(A),r=f(We);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=r.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(gc),e.add(ID)}deactivate(){this._elementRef.nativeElement.classList.add(gc)}_handleTransitionEnd=e=>{let r=this._elementRef.nativeElement.classList,i=r.contains(gc);e.propertyName==="opacity"&&i&&r.remove(ID,gc)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return t})(),MD=(()=>{class t{_elementRef=f(H);_ngZone=f(A);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,r=e.querySelector(".mdc-floating-label");r?(e.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(r.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>r.style.transitionDuration="")}))):e.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(e){let r=this._notch.nativeElement;!this.open||!e?r.style.width="":r.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${e}px)`)}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(r,i){if(r&1&&It(oA,5),r&2){let o;ie(o=oe())&&(i._notch=o.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(r,i){r&2&&q("mdc-notched-outline--notched",i.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},attrs:sA,ngContentSelectors:aA,decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(r,i){r&1&&(Oe(),rt(0,"div",1),Ct(1,"div",2,0),z(3),wt(),rt(4,"div",3))},encapsulation:2,changeDetection:0})}return t})(),vc=(()=>{class t{value=null;stateChanges;id;placeholder;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t})}return t})();var yc=new g("MatFormField"),RD=new g("MAT_FORM_FIELD_DEFAULT_OPTIONS"),SD="fill",NA="auto",TD="fixed",RA="translateY(-50%)",kD=(()=>{class t{_elementRef=f(H);_changeDetectorRef=f(pt);_platform=f(fe);_idGenerator=f(Xe);_ngZone=f(A);_defaults=f(RD,{optional:!0});_currentDirection;_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=Xo("iconPrefixContainer");_textPrefixContainerSignal=Xo("textPrefixContainer");_iconSuffixContainerSignal=Xo("iconSuffixContainer");_textSuffixContainerSignal=Xo("textSuffixContainer");_prefixSuffixContainers=Ht(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=Bb(gp);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=pD(e)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||NA}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let r=e||this._defaults?.appearance||SD;this._appearanceSignal.set(r)}_appearanceSignal=be(SD);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||TD}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||TD}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new w;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=Je();constructor(){let e=this._defaults,r=f(Zn);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),Sr(()=>this._currentDirection=r.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=this._control.ngControl.control.validator),this._previousControl=this._control),this._control.ngControl&&this._control.ngControl.control&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=Ht(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(e){let r=this._control,i="mat-mdc-form-field-type-";e&&this._elementRef.nativeElement.classList.remove(i+e.controlType),r.controlType&&this._elementRef.nativeElement.classList.add(i+r.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=r.stateChanges.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=r.stateChanges.pipe(dn([void 0,void 0]),te(()=>[r.errorState,r.userAriaDescribedBy]),ha(),xe(([[o,s],[a,l]])=>o!==a||s!==l)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),r.ngControl&&r.ngControl.valueChanges&&(this._valueChanges=r.ngControl.valueChanges.pipe(Fe(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),fr(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._control.focused;e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",e),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",e)}_syncOutlineLabelOffset(){zb({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=Ht(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._control.shouldLabelFloat||this._shouldAlwaysFloat():!1}_shouldForward(e){let r=this._control?this._control.ngControl:null;return r&&r[e]}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._control.errorState?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&e.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let o=this._hintChildren?this._hintChildren.find(a=>a.align==="start"):null,s=this._hintChildren?this._hintChildren.find(a=>a.align==="end"):null;o?e.push(o.id):this._hintLabel&&e.push(this._hintLabelId),s&&e.push(s.id)}else this._errorChildren&&e.push(...this._errorChildren.map(o=>o.id));let r=this._control.describedByIds,i;if(r){let o=this._describedByIds||e;i=e.concat(r.filter(s=>s&&!o.includes(s)))}else i=e;this._control.setDescribedByIds(i),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,r=this._textPrefixContainer?.nativeElement,i=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,s=e?.getBoundingClientRect().width??0,a=r?.getBoundingClientRect().width??0,l=i?.getBoundingClientRect().width??0,c=o?.getBoundingClientRect().width??0,d=this._currentDirection==="rtl"?"-1":"1",u=`${s+a}px`,h=`calc(${d} * (${u} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,m=`var(--mat-mdc-form-field-label-transform, ${RA} translateX(${h}))`,b=s+a+l+c;return[m,b]}_writeOutlinedLabelStyles(e){if(e!==null){let[r,i]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=r),i!==null&&this._notchedOutline?._setMaxWidth(i)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let r=e.getRootNode();return r&&r!==e}return document.documentElement.contains(e)}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["mat-form-field"]],contentQueries:function(r,i,o){if(r&1&&(Nl(o,i._labelChild,gp,5),Ai(o,vc,5)(o,AD,5)(o,bp,5)(o,yp,5)(o,vp,5)),r&2){kl();let s;ie(s=oe())&&(i._formFieldControl=s.first),ie(s=oe())&&(i._prefixChildren=s),ie(s=oe())&&(i._suffixChildren=s),ie(s=oe())&&(i._errorChildren=s),ie(s=oe())&&(i._hintChildren=s)}},viewQuery:function(r,i){if(r&1&&(Rl(i._iconPrefixContainerSignal,_D,5)(i._textPrefixContainerSignal,DD,5)(i._iconSuffixContainerSignal,ED,5)(i._textSuffixContainerSignal,CD,5),It(lA,5)(_D,5)(DD,5)(ED,5)(CD,5)(wD,5)(MD,5)(xD,5)),r&2){kl(4);let o;ie(o=oe())&&(i._textField=o.first),ie(o=oe())&&(i._iconPrefixContainer=o.first),ie(o=oe())&&(i._textPrefixContainer=o.first),ie(o=oe())&&(i._iconSuffixContainer=o.first),ie(o=oe())&&(i._textSuffixContainer=o.first),ie(o=oe())&&(i._floatingLabel=o.first),ie(o=oe())&&(i._notchedOutline=o.first),ie(o=oe())&&(i._lineRipple=o.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(r,i){r&2&&q("mat-mdc-form-field-label-always-float",i._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",i._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",i._hasIconSuffix)("mat-form-field-invalid",i._control.errorState)("mat-form-field-disabled",i._control.disabled)("mat-form-field-autofilled",i._control.autofilled)("mat-form-field-appearance-fill",i.appearance=="fill")("mat-form-field-appearance-outline",i.appearance=="outline")("mat-form-field-hide-placeholder",i._hasFloatingLabel()&&!i._shouldLabelFloat())("mat-primary",i.color!=="accent"&&i.color!=="warn")("mat-accent",i.color==="accent")("mat-warn",i.color==="warn")("ng-untouched",i._shouldForward("untouched"))("ng-touched",i._shouldForward("touched"))("ng-pristine",i._shouldForward("pristine"))("ng-dirty",i._shouldForward("dirty"))("ng-valid",i._shouldForward("valid"))("ng-invalid",i._shouldForward("invalid"))("ng-pending",i._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[je([{provide:yc,useExisting:t},{provide:ND,useExisting:t}])],ngContentSelectors:dA,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(r,i){if(r&1&&(Oe(cA),nn(0,hA,1,1,"ng-template",null,0,gh),G(2,"div",6,1),ke("click",function(s){return i._control.onContainerClick(s)}),he(4,pA,1,0,"div",7),G(5,"div",8),he(6,vA,2,2,"div",9),he(7,yA,3,0,"div",10),he(8,bA,3,0,"div",11),G(9,"div",12),he(10,DA,1,1,null,13),z(11),J(),he(12,EA,3,0,"div",14),he(13,CA,3,0,"div",15),J(),he(14,wA,1,0,"div",16),J(),G(15,"div",17),he(16,IA,2,0,"div",18)(17,MA,5,1,"div",19),J()),r&2){let o;$(2),q("mdc-text-field--filled",!i._hasOutline())("mdc-text-field--outlined",i._hasOutline())("mdc-text-field--no-label",!i._hasFloatingLabel())("mdc-text-field--disabled",i._control.disabled)("mdc-text-field--invalid",i._control.errorState),$(2),pe(!i._hasOutline()&&!i._control.disabled?4:-1),$(2),pe(i._hasOutline()?6:-1),$(),pe(i._hasIconPrefix?7:-1),$(),pe(i._hasTextPrefix?8:-1),$(2),pe(!i._hasOutline()||i._forceDisplayInfixLabel()?10:-1),$(2),pe(i._hasTextSuffix?12:-1),$(),pe(i._hasIconSuffix?13:-1),$(),pe(i._hasOutline()?-1:14),$(),q("mat-mdc-form-field-subscript-dynamic-size",i.subscriptSizing==="dynamic");let s=i._getSubscriptMessageType();$(),pe((o=s)==="error"?16:o==="hint"?17:-1)}},dependencies:[wD,MD,Lh,xD,vp],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--mat-form-field-filled-input-text-color, var(--mat-sys-on-surface));
  caret-color: var(--mat-form-field-filled-caret-color, var(--mat-sys-primary));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--mat-form-field-outlined-input-text-color, var(--mat-sys-on-surface));
  caret-color: var(--mat-form-field-outlined-caret-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--mat-form-field-filled-error-caret-color, var(--mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--mat-form-field-outlined-error-caret-color, var(--mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--mat-form-field-filled-container-shape, var(--mat-sys-corner-extra-small));
  border-top-right-radius: var(--mat-form-field-filled-container-shape, var(--mat-sys-corner-extra-small));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) {
  background-color: var(--mat-form-field-filled-container-color, var(--mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--mat-form-field-filled-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-filled-focus-label-text-color, var(--mat-sys-primary));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--mat-form-field-filled-hover-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--mat-form-field-filled-error-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-filled-error-focus-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--mat-form-field-filled-error-hover-label-text-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--mat-form-field-filled-label-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-form-field-filled-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-form-field-filled-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-form-field-filled-label-text-tracking, var(--mat-sys-body-large-tracking));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--mat-form-field-outlined-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-outlined-focus-label-text-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--mat-form-field-outlined-hover-label-text-color, var(--mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-focus-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-hover-label-text-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--mat-form-field-outlined-label-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-form-field-outlined-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-form-field-outlined-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-form-field-outlined-label-text-tracking, var(--mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-outline-color, var(--mat-sys-outline));
  border-width: var(--mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-hover-outline-color, var(--mat-sys-on-surface));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-focus-outline-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-outline-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-hover-outline-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-focus-outline-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-active-indicator-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-hover-active-indicator-color, var(--mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-error-active-indicator-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-error-hover-active-indicator-color, var(--mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--mat-form-field-filled-focus-active-indicator-color, var(--mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--mat-form-field-filled-error-focus-active-indicator-color, var(--mat-sys-error));
}

.mdc-line-ripple--active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--mat-form-field-container-height, 56px);
  padding-top: var(--mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--mat-form-field-error-text-color, var(--mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--mat-form-field-subscript-text-font, var(--mat-sys-body-small-font));
  line-height: var(--mat-form-field-subscript-text-line-height, var(--mat-sys-body-small-line-height));
  font-size: var(--mat-form-field-subscript-text-size, var(--mat-sys-body-small-size));
  letter-spacing: var(--mat-form-field-subscript-text-tracking, var(--mat-sys-body-small-tracking));
  font-weight: var(--mat-form-field-subscript-text-weight, var(--mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--mat-form-field-state-layer-color, var(--mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--mat-form-field-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--mat-form-field-select-option-text-color, var(--mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--mat-form-field-enabled-select-arrow-color, var(--mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--mat-form-field-focus-select-arrow-color, var(--mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--mat-form-field-container-text-font, var(--mat-sys-body-large-font));
  line-height: var(--mat-form-field-container-text-line-height, var(--mat-sys-body-large-line-height));
  font-size: var(--mat-form-field-container-text-size, var(--mat-sys-body-large-size));
  letter-spacing: var(--mat-form-field-container-text-tracking, var(--mat-sys-body-large-tracking));
  font-weight: var(--mat-form-field-container-text-weight, var(--mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--mat-form-field-outlined-label-text-populated-size) * var(--mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--mat-form-field-leading-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-trailing-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-trailing-icon-color, var(--mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-hover-trailing-icon-color, var(--mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-focus-trailing-icon-color, var(--mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2,changeDetection:0})}return t})();var OD=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({imports:[uc,kD,ge]})}return t})();var Tt=(function(t){return t[t.FADING_IN=0]="FADING_IN",t[t.VISIBLE=1]="VISIBLE",t[t.FADING_OUT=2]="FADING_OUT",t[t.HIDDEN=3]="HIDDEN",t})(Tt||{}),_p=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=Tt.HIDDEN;constructor(n,e,r,i=!1){this._renderer=n,this.element=e,this.config=r,this._animationForciblyDisabledThroughCss=i}fadeOut(){this._renderer.fadeOutRipple(this)}},FD=ji({passive:!0,capture:!0}),Dp=class{_events=new Map;addHandler(n,e,r,i){let o=this._events.get(e);if(o){let s=o.get(r);s?s.add(i):o.set(r,new Set([i]))}else this._events.set(e,new Map([[r,new Set([i])]])),n.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,FD)})}removeHandler(n,e,r){let i=this._events.get(n);if(!i)return;let o=i.get(e);o&&(o.delete(r),o.size===0&&i.delete(e),i.size===0&&(this._events.delete(n),document.removeEventListener(n,this._delegateEventHandler,FD)))}_delegateEventHandler=n=>{let e=Be(n);e&&this._events.get(n.type)?.forEach((r,i)=>{(i===e||i.contains(e))&&r.forEach(o=>o.handleEvent(n))})}},bs={enterDuration:225,exitDuration:150},kA=800,PD=ji({passive:!0,capture:!0}),LD=["mousedown","touchstart"],VD=["mouseup","mouseleave","touchend","touchcancel"],OA=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(r,i){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--mat-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2,changeDetection:0})}return t})(),_s=class t{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Dp;constructor(n,e,r,i,o){this._target=n,this._ngZone=e,this._platform=i,i.isBrowser&&(this._containerElement=on(r)),o&&o.get(St).load(OA)}fadeInRipple(n,e,r={}){let i=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=D(D({},bs),r.animation);r.centered&&(n=i.left+i.width/2,e=i.top+i.height/2);let s=r.radius||FA(n,e,i),a=n-i.left,l=e-i.top,c=o.enterDuration,d=document.createElement("div");d.classList.add("mat-ripple-element"),d.style.left=`${a-s}px`,d.style.top=`${l-s}px`,d.style.height=`${s*2}px`,d.style.width=`${s*2}px`,r.color!=null&&(d.style.backgroundColor=r.color),d.style.transitionDuration=`${c}ms`,this._containerElement.appendChild(d);let u=window.getComputedStyle(d),p=u.transitionProperty,h=u.transitionDuration,m=p==="none"||h==="0s"||h==="0s, 0s"||i.width===0&&i.height===0,b=new _p(this,d,r,m);d.style.transform="scale3d(1, 1, 1)",b.state=Tt.FADING_IN,r.persistent||(this._mostRecentTransientRipple=b);let _=null;return!m&&(c||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let C=()=>{_&&(_.fallbackTimer=null),clearTimeout(He),this._finishRippleTransition(b)},Q=()=>this._destroyRipple(b),He=setTimeout(Q,c+100);d.addEventListener("transitionend",C),d.addEventListener("transitioncancel",Q),_={onTransitionEnd:C,onTransitionCancel:Q,fallbackTimer:He}}),this._activeRipples.set(b,_),(m||!c)&&this._finishRippleTransition(b),b}fadeOutRipple(n){if(n.state===Tt.FADING_OUT||n.state===Tt.HIDDEN)return;let e=n.element,r=D(D({},bs),n.config.animation);e.style.transitionDuration=`${r.exitDuration}ms`,e.style.opacity="0",n.state=Tt.FADING_OUT,(n._animationForciblyDisabledThroughCss||!r.exitDuration)&&this._finishRippleTransition(n)}fadeOutAll(){this._getActiveRipples().forEach(n=>n.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(n=>{n.config.persistent||n.fadeOut()})}setupTriggerEvents(n){let e=on(n);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,LD.forEach(r=>{t._eventManager.addHandler(this._ngZone,r,e,this)}))}handleEvent(n){n.type==="mousedown"?this._onMousedown(n):n.type==="touchstart"?this._onTouchStart(n):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{VD.forEach(e=>{this._triggerElement.addEventListener(e,this,PD)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(n){n.state===Tt.FADING_IN?this._startFadeOutTransition(n):n.state===Tt.FADING_OUT&&this._destroyRipple(n)}_startFadeOutTransition(n){let e=n===this._mostRecentTransientRipple,{persistent:r}=n.config;n.state=Tt.VISIBLE,!r&&(!e||!this._isPointerDown)&&n.fadeOut()}_destroyRipple(n){let e=this._activeRipples.get(n)??null;this._activeRipples.delete(n),this._activeRipples.size||(this._containerRect=null),n===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),n.state=Tt.HIDDEN,e!==null&&(n.element.removeEventListener("transitionend",e.onTransitionEnd),n.element.removeEventListener("transitioncancel",e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),n.element.remove()}_onMousedown(n){let e=us(n),r=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+kA;!this._target.rippleDisabled&&!e&&!r&&(this._isPointerDown=!0,this.fadeInRipple(n.clientX,n.clientY,this._target.rippleConfig))}_onTouchStart(n){if(!this._target.rippleDisabled&&!fs(n)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=n.changedTouches;if(e)for(let r=0;r<e.length;r++)this.fadeInRipple(e[r].clientX,e[r].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(n=>{let e=n.state===Tt.VISIBLE||n.config.terminateOnPointerUp&&n.state===Tt.FADING_IN;!n.config.persistent&&e&&n.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let n=this._triggerElement;n&&(LD.forEach(e=>t._eventManager.removeHandler(e,n,this)),this._pointerUpEventsRegistered&&(VD.forEach(e=>n.removeEventListener(e,this,PD)),this._pointerUpEventsRegistered=!1))}};function FA(t,n,e){let r=Math.max(Math.abs(t-e.left),Math.abs(t-e.right)),i=Math.max(Math.abs(n-e.top),Math.abs(n-e.bottom));return Math.sqrt(r*r+i*i)}var Ep=new g("mat-ripple-global-options"),jD=(()=>{class t{_elementRef=f(H);_animationsDisabled=Je();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=f(A),r=f(fe),i=f(Ep,{optional:!0}),o=f(B);this._globalOptions=i||{},this._rippleRenderer=new _s(this,e,this._elementRef,r,o)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:D(D(D({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,r=0,i){return typeof e=="number"?this._rippleRenderer.fadeInRipple(e,r,D(D({},this.rippleConfig),i)):this._rippleRenderer.fadeInRipple(0,0,D(D({},this.rippleConfig),e))}static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(r,i){r&2&&q("mat-ripple-unbounded",i.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return t})();var PA={capture:!0},LA=["focus","mousedown","mouseenter","touchstart"],Cp="mat-ripple-loader-uninitialized",wp="mat-ripple-loader-class-name",BD="mat-ripple-loader-centered",bc="mat-ripple-loader-disabled",HD=(()=>{class t{_document=f(S);_animationsDisabled=Je();_globalRippleOptions=f(Ep,{optional:!0});_platform=f(fe);_ngZone=f(A);_injector=f(B);_eventCleanups;_hosts=new Map;constructor(){let e=f(Pe).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>LA.map(r=>e.listen(this._document,r,this._onInteraction,PA)))}ngOnDestroy(){let e=this._hosts.keys();for(let r of e)this.destroyRipple(r);this._eventCleanups.forEach(r=>r())}configureRipple(e,r){e.setAttribute(Cp,this._globalRippleOptions?.namespace??""),(r.className||!e.hasAttribute(wp))&&e.setAttribute(wp,r.className||""),r.centered&&e.setAttribute(BD,""),r.disabled&&e.setAttribute(bc,"")}setDisabled(e,r){let i=this._hosts.get(e);i?(i.target.rippleDisabled=r,!r&&!i.hasSetUpEvents&&(i.hasSetUpEvents=!0,i.renderer.setupTriggerEvents(e))):r?e.setAttribute(bc,""):e.removeAttribute(bc)}_onInteraction=e=>{let r=Be(e);if(r instanceof HTMLElement){let i=r.closest(`[${Cp}="${this._globalRippleOptions?.namespace??""}"]`);i&&this._createRipple(i)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(".mat-ripple")?.remove();let r=this._document.createElement("span");r.classList.add("mat-ripple",e.getAttribute(wp)),e.append(r);let i=this._globalRippleOptions,o=this._animationsDisabled?0:i?.animation?.enterDuration??bs.enterDuration,s=this._animationsDisabled?0:i?.animation?.exitDuration??bs.exitDuration,a={rippleDisabled:this._animationsDisabled||i?.disabled||e.hasAttribute(bc),rippleConfig:{centered:e.hasAttribute(BD),terminateOnPointerUp:i?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:s}}},l=new _s(a,this._ngZone,r,this._platform,this._injector),c=!a.rippleDisabled;c&&l.setupTriggerEvents(e),this._hosts.set(e,{target:a,renderer:l,hasSetUpEvents:c}),e.removeAttribute(Cp)}destroyRipple(e){let r=this._hosts.get(e);r&&(r.renderer._removeTriggerEvents(),this._hosts.delete(e))}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var _c=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["structural-styles"]],decls:0,vars:0,template:function(r,i){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--mat-focus-indicator-display, none);
  border-width: var(--mat-focus-indicator-border-width, 3px);
  border-style: var(--mat-focus-indicator-border-style, solid);
  border-color: var(--mat-focus-indicator-border-color, transparent);
  border-radius: var(--mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --mat-focus-indicator-display: block;
  }
}
`],encapsulation:2,changeDetection:0})}return t})();var VA=["mat-icon-button",""],jA=["*"],BA=new g("MAT_BUTTON_CONFIG");function UD(t){return t==null?void 0:Oi(t)}var Dc=(()=>{class t{_elementRef=f(H);_ngZone=f(A);_animationsDisabled=Je();_config=f(BA,{optional:!0});_focusMonitor=f(sp);_cleanupClick;_renderer=f(We);_rippleLoader=f(HD);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}constructor(){f(St).load(_c);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e="program",r){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,r):this._elementRef.nativeElement.focus(r)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,hostAttrs:[1,"mat-mdc-button-base"],hostVars:13,hostBindings:function(r,i){r&2&&(Me("disabled",i._getDisabledAttribute())("aria-disabled",i._getAriaDisabled())("tabindex",i._getTabIndex()),Lr(i.color?"mat-"+i.color:""),q("mat-mdc-button-disabled",i.disabled)("mat-mdc-button-disabled-interactive",i.disabledInteractive)("mat-unthemed",!i.color)("_mat-animation-noopable",i._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",K],disabled:[2,"disabled","disabled",K],ariaDisabled:[2,"aria-disabled","ariaDisabled",K],disabledInteractive:[2,"disabledInteractive","disabledInteractive",K],tabIndex:[2,"tabIndex","tabIndex",UD],_tabindex:[2,"tabindex","_tabindex",UD]}})}return t})(),HA=(()=>{class t extends Dc{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["button","mat-icon-button",""],["a","mat-icon-button",""],["button","matIconButton",""],["a","matIconButton",""]],hostAttrs:[1,"mdc-icon-button","mat-mdc-icon-button"],exportAs:["matButton","matAnchor"],features:[me],attrs:VA,ngContentSelectors:jA,decls:4,vars:0,consts:[[1,"mat-mdc-button-persistent-ripple","mdc-icon-button__ripple"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(r,i){r&1&&(Oe(),rt(0,"span",0),z(1),rt(2,"span",1)(3,"span",2))},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--mat-icon-button-container-shape, var(--mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--mat-icon-button-state-layer-size, 40px);
  height: var(--mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--mat-icon-button-state-layer-size, 40px) - var(--mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--mat-icon-button-icon-size, 24px);
  color: var(--mat-icon-button-icon-color, var(--mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--mat-icon-button-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface-variant) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-icon-button-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-icon-button-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-icon-button-touch-target-size, 48px);
  display: var(--mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--mat-icon-button-icon-size, 24px);
  height: var(--mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--mat-icon-button-container-shape, var(--mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2,changeDetection:0})}return t})();var Ec=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({imports:[ge]})}return t})();var UA=["matButton",""],zD=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""]]],WD=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd]"],$A=["mat-fab",""];var $D=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),GD=(()=>{class t extends Dc{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let e=zA(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let r=this._elementRef.nativeElement.classList,i=this._appearance?$D.get(this._appearance):null,o=$D.get(e);i&&r.remove(...i),r.add(...o),this._appearance=e}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[me],attrs:UA,ngContentSelectors:WD,decls:7,vars:4,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(r,i){r&1&&(Oe(zD),rt(0,"span",0),z(1),Ct(2,"span",1),z(3,1),wt(),z(4,2),rt(5,"span",2)(6,"span",3)),r&2&&q("mdc-button__ripple",!i._isFab)("mdc-fab__ripple",i._isFab)},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--mat-button-text-horizontal-padding, 12px);
  height: var(--mat-button-text-container-height, 40px);
  font-family: var(--mat-button-text-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-text-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-text-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-text-label-text-transform);
  font-weight: var(--mat-button-text-label-text-weight, var(--mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--mat-button-text-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--mat-button-text-label-text-color, var(--mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding: 0 var(--mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--mat-button-text-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-text-touch-target-size, 48px);
  display: var(--mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-filled-container-height, 40px);
  font-family: var(--mat-button-filled-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-filled-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-filled-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-filled-label-text-transform);
  font-weight: var(--mat-button-filled-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--mat-button-filled-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-state-layer-color, var(--mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-filled-touch-target-size, 48px);
  display: var(--mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--mat-button-filled-label-text-color, var(--mat-sys-on-primary));
  background-color: var(--mat-button-filled-container-color, var(--mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--mat-button-filled-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--mat-button-protected-container-elevation-shadow, var(--mat-sys-level1));
  height: var(--mat-button-protected-container-height, 40px);
  font-family: var(--mat-button-protected-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-protected-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-protected-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-protected-label-text-transform);
  font-weight: var(--mat-button-protected-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--mat-button-protected-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-protected-touch-target-size, 48px);
  display: var(--mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--mat-button-protected-label-text-color, var(--mat-sys-primary));
  background-color: var(--mat-button-protected-container-color, var(--mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--mat-button-protected-container-shape, var(--mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--mat-button-protected-hover-container-elevation-shadow, var(--mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--mat-button-protected-focus-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--mat-button-protected-pressed-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-protected-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--mat-button-protected-disabled-container-elevation-shadow, var(--mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-outlined-container-height, 40px);
  font-family: var(--mat-button-outlined-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-outlined-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-outlined-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-outlined-label-text-transform);
  font-weight: var(--mat-button-outlined-label-text-weight, var(--mat-sys-label-large-weight));
  border-radius: var(--mat-button-outlined-container-shape, var(--mat-sys-corner-full));
  border-width: var(--mat-button-outlined-outline-width, 1px);
  padding: 0 var(--mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--mat-button-outlined-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-outlined-touch-target-size, 48px);
  display: var(--mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--mat-button-outlined-label-text-color, var(--mat-sys-primary));
  border-color: var(--mat-button-outlined-outline-color, var(--mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: var(--mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-tonal-container-height, 40px);
  font-family: var(--mat-button-tonal-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-tonal-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-tonal-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-tonal-label-text-transform);
  font-weight: var(--mat-button-tonal-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--mat-button-tonal-label-text-color, var(--mat-sys-on-secondary-container));
  background-color: var(--mat-button-tonal-container-color, var(--mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--mat-button-tonal-container-shape, var(--mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--mat-button-tonal-ripple-color, color-mix(in srgb, var(--mat-sys-on-secondary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-state-layer-color, var(--mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-tonal-touch-target-size, 48px);
  display: var(--mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 3px) * -1);
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2,changeDetection:0})}return t})();function zA(t){return t.hasAttribute("mat-raised-button")?"elevated":t.hasAttribute("mat-stroked-button")?"outlined":t.hasAttribute("mat-flat-button")?"filled":t.hasAttribute("mat-button")?"text":null}var WA=new g("mat-mdc-fab-default-options",{providedIn:"root",factory:()=>Ip}),Ip={color:"accent"},q5=(()=>{class t extends Dc{_options=f(WA,{optional:!0});_isFab=!0;extended=!1;constructor(){super(),this._options=this._options||Ip,this.color=this._options.color||Ip.color}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["button","mat-fab",""],["a","mat-fab",""],["button","matFab",""],["a","matFab",""]],hostAttrs:[1,"mdc-fab","mat-mdc-fab-base","mat-mdc-fab"],hostVars:4,hostBindings:function(r,i){r&2&&q("mdc-fab--extended",i.extended)("mat-mdc-extended-fab",i.extended)},inputs:{extended:[2,"extended","extended",K]},exportAs:["matButton","matAnchor"],features:[me],attrs:$A,ngContentSelectors:WD,decls:7,vars:4,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(r,i){r&1&&(Oe(zD),rt(0,"span",0),z(1),Ct(2,"span",1),z(3,1),wt(),z(4,2),rt(5,"span",2)(6,"span",3)),r&2&&q("mdc-button__ripple",!i._isFab)("mdc-fab__ripple",i._isFab)},styles:[`.mat-mdc-fab-base {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 56px;
  height: 56px;
  padding: 0;
  border: none;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  -moz-appearance: none;
  -webkit-appearance: none;
  overflow: visible;
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1), opacity 15ms linear 30ms, transform 270ms 0ms cubic-bezier(0, 0, 0.2, 1);
  flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-fab-base .mat-mdc-button-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple,
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-fab-base .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-fab-base .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-fab-base .mdc-button__label,
.mat-mdc-fab-base .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-fab-base .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-mdc-fab-base:focus-visible > .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-fab-base._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-fab-base::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mat-mdc-fab-base[hidden] {
  display: none;
}
.mat-mdc-fab-base::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mat-mdc-fab-base:active, .mat-mdc-fab-base:focus {
  outline: none;
}
.mat-mdc-fab-base:hover {
  cursor: pointer;
}
.mat-mdc-fab-base > svg {
  width: 100%;
}
.mat-mdc-fab-base .mat-icon, .mat-mdc-fab-base .material-icons {
  transition: transform 180ms 90ms cubic-bezier(0, 0, 0.2, 1);
  fill: currentColor;
  will-change: transform;
}
.mat-mdc-fab-base .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-fab-base[disabled], .mat-mdc-fab-base[disabled]:focus, .mat-mdc-fab-base.mat-mdc-button-disabled, .mat-mdc-fab-base.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-fab-base.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-fab {
  background-color: var(--mat-fab-container-color, var(--mat-sys-primary-container));
  border-radius: var(--mat-fab-container-shape, var(--mat-sys-corner-large));
  color: var(--mat-fab-foreground-color, var(--mat-sys-on-primary-container, inherit));
  box-shadow: var(--mat-fab-container-elevation-shadow, var(--mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-fab:hover {
    box-shadow: var(--mat-fab-hover-container-elevation-shadow, var(--mat-sys-level4));
  }
}
.mat-mdc-fab:focus {
  box-shadow: var(--mat-fab-focus-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-fab:active, .mat-mdc-fab:focus:active {
  box-shadow: var(--mat-fab-pressed-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-fab[disabled], .mat-mdc-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-fab-disabled-state-foreground-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-fab-disabled-state-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-fab-touch-target-size, 48px);
  display: var(--mat-fab-touch-target-display, block);
  left: 50%;
  width: var(--mat-fab-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-fab .mat-ripple-element {
  background-color: var(--mat-fab-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-state-layer-color, var(--mat-sys-on-primary-container));
}
.mat-mdc-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-disabled-state-layer-color);
}
.mat-mdc-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-mini-fab {
  width: 40px;
  height: 40px;
  background-color: var(--mat-fab-small-container-color, var(--mat-sys-primary-container));
  border-radius: var(--mat-fab-small-container-shape, var(--mat-sys-corner-medium));
  color: var(--mat-fab-small-foreground-color, var(--mat-sys-on-primary-container, inherit));
  box-shadow: var(--mat-fab-small-container-elevation-shadow, var(--mat-sys-level3));
}
@media (hover: hover) {
  .mat-mdc-mini-fab:hover {
    box-shadow: var(--mat-fab-small-hover-container-elevation-shadow, var(--mat-sys-level4));
  }
}
.mat-mdc-mini-fab:focus {
  box-shadow: var(--mat-fab-small-focus-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-mini-fab:active, .mat-mdc-mini-fab:focus:active {
  box-shadow: var(--mat-fab-small-pressed-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-mini-fab[disabled], .mat-mdc-mini-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-fab-small-disabled-state-foreground-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-fab-small-disabled-state-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-mini-fab .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-fab-small-touch-target-size, 48px);
  display: var(--mat-fab-small-touch-target-display);
  left: 50%;
  width: var(--mat-fab-small-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-mini-fab .mat-ripple-element {
  background-color: var(--mat-fab-small-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-mini-fab .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-small-state-layer-color, var(--mat-sys-on-primary-container));
}
.mat-mdc-mini-fab.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-fab-small-disabled-state-layer-color);
}
.mat-mdc-mini-fab:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-small-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-mini-fab.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-mini-fab.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-small-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-mini-fab:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-fab-small-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}

.mat-mdc-extended-fab {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  padding-left: 20px;
  padding-right: 20px;
  width: auto;
  max-width: 100%;
  line-height: normal;
  box-shadow: var(--mat-fab-extended-container-elevation-shadow, var(--mat-sys-level3));
  height: var(--mat-fab-extended-container-height, 56px);
  border-radius: var(--mat-fab-extended-container-shape, var(--mat-sys-corner-large));
  font-family: var(--mat-fab-extended-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-fab-extended-label-text-size, var(--mat-sys-label-large-size));
  font-weight: var(--mat-fab-extended-label-text-weight, var(--mat-sys-label-large-weight));
  letter-spacing: var(--mat-fab-extended-label-text-tracking, var(--mat-sys-label-large-tracking));
}
@media (hover: hover) {
  .mat-mdc-extended-fab:hover {
    box-shadow: var(--mat-fab-extended-hover-container-elevation-shadow, var(--mat-sys-level4));
  }
}
.mat-mdc-extended-fab:focus {
  box-shadow: var(--mat-fab-extended-focus-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-extended-fab:active, .mat-mdc-extended-fab:focus:active {
  box-shadow: var(--mat-fab-extended-pressed-container-elevation-shadow, var(--mat-sys-level3));
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-extended-fab[disabled], .mat-mdc-extended-fab[disabled]:focus, .mat-mdc-extended-fab.mat-mdc-button-disabled, .mat-mdc-extended-fab.mat-mdc-button-disabled:focus {
  box-shadow: none;
}
.mat-mdc-extended-fab.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
[dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .mat-icon, [dir=rtl] .mat-mdc-extended-fab .mdc-button__label + .material-icons,
.mat-mdc-extended-fab > .mat-icon,
.mat-mdc-extended-fab > .material-icons {
  margin-left: -8px;
  margin-right: 12px;
}
.mat-mdc-extended-fab .mdc-button__label + .mat-icon,
.mat-mdc-extended-fab .mdc-button__label + .material-icons, [dir=rtl] .mat-mdc-extended-fab > .mat-icon, [dir=rtl] .mat-mdc-extended-fab > .material-icons {
  margin-left: 12px;
  margin-right: -8px;
}
.mat-mdc-extended-fab .mat-mdc-button-touch-target {
  width: 100%;
}
`],encapsulation:2,changeDetection:0})}return t})();var qD=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({imports:[Ec,ge]})}return t})();function YD(t){return Error(`Unable to find icon with the name "${t}"`)}function GA(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function ZD(t){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${t}".`)}function KD(t){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${t}".`)}var Cn=class{url;svgText;options;svgElement=null;constructor(n,e,r){this.url=n,this.svgText=e,this.options=r}},XD=(()=>{class t{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass=["material-icons","mat-ligature-font"];constructor(e,r,i,o){this._httpClient=e,this._sanitizer=r,this._errorHandler=o,this._document=i}addSvgIcon(e,r,i){return this.addSvgIconInNamespace("",e,r,i)}addSvgIconLiteral(e,r,i){return this.addSvgIconLiteralInNamespace("",e,r,i)}addSvgIconInNamespace(e,r,i,o){return this._addSvgIconConfig(e,r,new Cn(i,null,o))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,r,i,o){let s=this._sanitizer.sanitize(Re.HTML,i);if(!s)throw KD(i);let a=Hr(s);return this._addSvgIconConfig(e,r,new Cn("",a,o))}addSvgIconSet(e,r){return this.addSvgIconSetInNamespace("",e,r)}addSvgIconSetLiteral(e,r){return this.addSvgIconSetLiteralInNamespace("",e,r)}addSvgIconSetInNamespace(e,r,i){return this._addSvgIconSetConfig(e,new Cn(r,null,i))}addSvgIconSetLiteralInNamespace(e,r,i){let o=this._sanitizer.sanitize(Re.HTML,r);if(!o)throw KD(r);let s=Hr(o);return this._addSvgIconSetConfig(e,new Cn("",s,i))}registerFontClassAlias(e,r=e){return this._fontCssClassesByAlias.set(e,r),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass}getSvgIconFromUrl(e){let r=this._sanitizer.sanitize(Re.RESOURCE_URL,e);if(!r)throw ZD(e);let i=this._cachedIconsByUrl.get(r);return i?$e(Cc(i)):this._loadSvgIconFromConfig(new Cn(e,null)).pipe(Tn(o=>this._cachedIconsByUrl.set(r,o)),te(o=>Cc(o)))}getNamedSvgIcon(e,r=""){let i=QD(r,e),o=this._svgIconConfigs.get(i);if(o)return this._getSvgFromConfig(o);if(o=this._getIconConfigFromResolvers(r,e),o)return this._svgIconConfigs.set(i,o),this._getSvgFromConfig(o);let s=this._iconSetConfigs.get(r);return s?this._getSvgFromIconSetConfigs(e,s):bd(YD(i))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?$e(Cc(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(te(r=>Cc(r)))}_getSvgFromIconSetConfigs(e,r){let i=this._extractIconWithNameFromAnySet(e,r);if(i)return $e(i);let o=r.filter(s=>!s.svgText).map(s=>this._loadSvgIconSetFromConfig(s).pipe(ao(a=>{let c=`Loading icon set URL: ${this._sanitizer.sanitize(Re.RESOURCE_URL,s.url)} failed: ${a.message}`;return this._errorHandler.handleError(new Error(c)),$e(null)})));return so(o).pipe(te(()=>{let s=this._extractIconWithNameFromAnySet(e,r);if(!s)throw YD(e);return s}))}_extractIconWithNameFromAnySet(e,r){for(let i=r.length-1;i>=0;i--){let o=r[i];if(o.svgText&&o.svgText.toString().indexOf(e)>-1){let s=this._svgElementFromConfig(o),a=this._extractSvgIconFromSet(s,e,o.options);if(a)return a}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(Tn(r=>e.svgText=r),te(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?$e(null):this._fetchIcon(e).pipe(Tn(r=>e.svgText=r))}_extractSvgIconFromSet(e,r,i){let o=e.querySelector(`[id="${r}"]`);if(!o)return null;let s=o.cloneNode(!0);if(s.removeAttribute("id"),s.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(s,i);if(s.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(s),i);let a=this._svgElementFromString(Hr("<svg></svg>"));return a.appendChild(s),this._setSvgAttributes(a,i)}_svgElementFromString(e){let r=this._document.createElement("DIV");r.innerHTML=e;let i=r.querySelector("svg");if(!i)throw Error("<svg> tag not found");return i}_toSvgElement(e){let r=this._svgElementFromString(Hr("<svg></svg>")),i=e.attributes;for(let o=0;o<i.length;o++){let{name:s,value:a}=i[o];s!=="id"&&r.setAttribute(s,a)}for(let o=0;o<e.childNodes.length;o++)e.childNodes[o].nodeType===this._document.ELEMENT_NODE&&r.appendChild(e.childNodes[o].cloneNode(!0));return r}_setSvgAttributes(e,r){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),r&&r.viewBox&&e.setAttribute("viewBox",r.viewBox),e}_fetchIcon(e){let{url:r,options:i}=e,o=i?.withCredentials??!1;if(!this._httpClient)throw GA();if(r==null)throw Error(`Cannot fetch icon from URL "${r}".`);let s=this._sanitizer.sanitize(Re.RESOURCE_URL,r);if(!s)throw ZD(r);let a=this._inProgressUrlFetches.get(s);if(a)return a;let l=this._httpClient.get(s,{responseType:"text",withCredentials:o}).pipe(te(c=>Hr(c)),ri(()=>this._inProgressUrlFetches.delete(s)),co());return this._inProgressUrlFetches.set(s,l),l}_addSvgIconConfig(e,r,i){return this._svgIconConfigs.set(QD(e,r),i),this}_addSvgIconSetConfig(e,r){let i=this._iconSetConfigs.get(e);return i?i.push(r):this._iconSetConfigs.set(e,[r]),this}_svgElementFromConfig(e){if(!e.svgElement){let r=this._svgElementFromString(e.svgText);this._setSvgAttributes(r,e.options),e.svgElement=r}return e.svgElement}_getIconConfigFromResolvers(e,r){for(let i=0;i<this._resolvers.length;i++){let o=this._resolvers[i](r,e);if(o)return qA(o)?new Cn(o.url,null,o.options):new Cn(o,null)}}static \u0275fac=function(r){return new(r||t)(E(Yn,8),E(ds),E(S,8),E(Ye))};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();function Cc(t){return t.cloneNode(!0)}function QD(t,n){return t+":"+n}function qA(t){return!!(t.url&&t.options)}var YA=["*"],ZA=new g("MAT_ICON_DEFAULT_OPTIONS"),KA=new g("mat-icon-location",{providedIn:"root",factory:()=>{let t=f(S),n=t?t.location:null;return{getPathname:()=>n?n.pathname+n.search:""}}}),JD=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],QA=JD.map(t=>`[${t}]`).join(", "),XA=/^url\(['"]?#(.*?)['"]?\)$/,hq=(()=>{class t{_elementRef=f(H);_iconRegistry=f(XD);_location=f(KA);_errorHandler=f(Ye);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let r=this._cleanupFontValue(e);r!==this._fontSet&&(this._fontSet=r,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let r=this._cleanupFontValue(e);r!==this._fontIcon&&(this._fontIcon=r,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=ee.EMPTY;constructor(){let e=f(new ki("aria-hidden"),{optional:!0}),r=f(ZA,{optional:!0});r&&(r.color&&(this.color=this._defaultColor=r.color),r.fontSet&&(this.fontSet=r.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(e){if(!e)return["",""];let r=e.split(":");switch(r.length){case 1:return["",r[0]];case 2:return r;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let r=this._location.getPathname();r!==this._previousPath&&(this._previousPath=r,this._prependPathToReferences(r))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let r=this._location.getPathname();this._previousPath=r,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(r),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,r=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();r--;){let i=e.childNodes[r];(i.nodeType!==1||i.nodeName.toLowerCase()==="svg")&&i.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,r=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(i=>i.length>0);this._previousFontSetClass.forEach(i=>e.classList.remove(i)),r.forEach(i=>e.classList.add(i)),this._previousFontSetClass=r,this.fontIcon!==this._previousFontIconClass&&!r.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let r=this._elementsWithExternalReferences;r&&r.forEach((i,o)=>{i.forEach(s=>{o.setAttribute(s.name,`url('${e}#${s.value}')`)})})}_cacheChildrenWithExternalReferences(e){let r=e.querySelectorAll(QA),i=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let o=0;o<r.length;o++)JD.forEach(s=>{let a=r[o],l=a.getAttribute(s),c=l?l.match(XA):null;if(c){let d=i.get(a);d||(d=[],i.set(a,d)),d.push({name:s,value:c[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[r,i]=this._splitIconName(e);r&&(this._svgNamespace=r),i&&(this._svgName=i),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(i,r).pipe(cn(1)).subscribe(o=>this._setSvgElement(o),o=>{let s=`Error retrieving icon ${r}:${i}! ${o.message}`;this._errorHandler.handleError(new Error(s))})}}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(r,i){r&2&&(Me("data-mat-icon-type",i._usingFontIcon()?"font":"svg")("data-mat-icon-name",i._svgName||i.fontIcon)("data-mat-icon-namespace",i._svgNamespace||i.fontSet)("fontIcon",i._usingFontIcon()?i.fontIcon:null),Lr(i.color?"mat-"+i.color:""),q("mat-icon-inline",i.inline)("mat-icon-no-color",i.color!=="primary"&&i.color!=="accent"&&i.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",K],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:YA,decls:1,vars:0,template:function(r,i){r&1&&(Oe(),z(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2,changeDetection:0})}return t})(),pq=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({imports:[ge]})}return t})();var eE=(()=>{class t{_animationsDisabled=Je();state="unchecked";disabled=!1;appearance="full";constructor(){}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["mat-pseudo-checkbox"]],hostAttrs:[1,"mat-pseudo-checkbox"],hostVars:12,hostBindings:function(r,i){r&2&&q("mat-pseudo-checkbox-indeterminate",i.state==="indeterminate")("mat-pseudo-checkbox-checked",i.state==="checked")("mat-pseudo-checkbox-disabled",i.disabled)("mat-pseudo-checkbox-minimal",i.appearance==="minimal")("mat-pseudo-checkbox-full",i.appearance==="full")("_mat-animation-noopable",i._animationsDisabled)},inputs:{state:"state",disabled:"disabled",appearance:"appearance"},decls:0,vars:0,template:function(r,i){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--mat-pseudo-checkbox-full-unselected-icon-color, var(--mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--mat-pseudo-checkbox-full-selected-icon-color, var(--mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--mat-pseudo-checkbox-full-selected-checkmark-color, var(--mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2,changeDetection:0})}return t})();var JA=["text"],eN=[[["mat-icon"]],"*"],tN=["mat-icon","*"];function nN(t,n){if(t&1&&Qe(0,"mat-pseudo-checkbox",1),t&2){let e=De();nt("disabled",e.disabled)("state",e.selected?"checked":"unchecked")}}function rN(t,n){if(t&1&&Qe(0,"mat-pseudo-checkbox",3),t&2){let e=De();nt("disabled",e.disabled)}}function iN(t,n){if(t&1&&(G(0,"span",4),Bt(1),J()),t&2){let e=De();$(),Wn("(",e.group.label,")")}}var Mp=new g("MAT_OPTION_PARENT_COMPONENT"),Sp=new g("MatOptgroup");var xp=class{source;isUserInput;constructor(n,e=!1){this.source=n,this.isUserInput=e}},xc=(()=>{class t{_element=f(H);_changeDetectorRef=f(pt);_parent=f(Mp,{optional:!0});group=f(Sp,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue="";get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=f(Xe).getId("mat-option-");get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=be(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new Y;_text;_stateChanges=new w;constructor(){let e=f(St);e.load(_c),e.load(ms),this._signalDisableRipple=!!this._parent&&zn(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||"").trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,r){let i=this._getHostElement();typeof i.focus=="function"&&i.focus(r)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!sn(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new xp(this,e))}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["mat-option"]],viewQuery:function(r,i){if(r&1&&It(JA,7),r&2){let o;ie(o=oe())&&(i._text=o.first)}},hostAttrs:["role","option",1,"mat-mdc-option","mdc-list-item"],hostVars:11,hostBindings:function(r,i){r&1&&ke("click",function(){return i._selectViaInteraction()})("keydown",function(s){return i._handleKeydown(s)}),r&2&&(Pr("id",i.id),Me("aria-selected",i.selected)("aria-disabled",i.disabled.toString()),q("mdc-list-item--selected",i.selected)("mat-mdc-option-multiple",i.multiple)("mat-mdc-option-active",i.active)("mdc-list-item--disabled",i.disabled))},inputs:{value:"value",id:"id",disabled:[2,"disabled","disabled",K]},outputs:{onSelectionChange:"onSelectionChange"},exportAs:["matOption"],ngContentSelectors:tN,decls:8,vars:5,consts:[["text",""],["aria-hidden","true",1,"mat-mdc-option-pseudo-checkbox",3,"disabled","state"],[1,"mdc-list-item__primary-text"],["state","checked","aria-hidden","true","appearance","minimal",1,"mat-mdc-option-pseudo-checkbox",3,"disabled"],[1,"cdk-visually-hidden"],["aria-hidden","true","mat-ripple","",1,"mat-mdc-option-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled"]],template:function(r,i){r&1&&(Oe(eN),he(0,nN,1,2,"mat-pseudo-checkbox",1),z(1),G(2,"span",2,0),z(4,1),J(),he(5,rN,1,1,"mat-pseudo-checkbox",3),he(6,iN,2,1,"span",4),Qe(7,"div",5)),r&2&&(pe(i.multiple?0:-1),$(5),pe(!i.multiple&&i.selected&&!i.hideSingleSelectionIndicator?5:-1),$(),pe(i.group&&i.group._inert?6:-1),$(),nt("matRippleTrigger",i._getHostElement())("matRippleDisabled",i.disabled||i.disableRipple))},dependencies:[eE,jD],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--mat-option-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-option-label-text-font, var(--mat-sys-label-large-font));
  line-height: var(--mat-option-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-size: var(--mat-option-label-text-size, var(--mat-sys-body-large-size));
  letter-spacing: var(--mat-option-label-text-tracking, var(--mat-sys-label-large-tracking));
  font-weight: var(--mat-option-label-text-weight, var(--mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--mat-option-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--mat-option-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--mat-option-selected-state-layer-color, var(--mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--mat-option-selected-state-label-text-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--mat-option-selected-state-label-text-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --mat-list-list-item-selected-container-color: var(--mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2,changeDetection:0})}return t})();function tE(t,n,e){if(e.length){let r=n.toArray(),i=e.toArray(),o=0;for(let s=0;s<t+1;s++)r[s].group&&r[s].group===i[o]&&o++;return o}return 0}function nE(t,n,e,r){return t<e?t:t+n>e+r?Math.max(0,t-r+n):e}var Ds=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new w;constructor(n=!1,e,r=!0,i){this._multiple=n,this._emitChanges=r,this.compareWith=i,e&&e.length&&(n?e.forEach(o=>this._markSelected(o)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...n){this._verifyValueAssignment(n),n.forEach(r=>this._markSelected(r));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}deselect(...n){this._verifyValueAssignment(n),n.forEach(r=>this._unmarkSelected(r));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}setSelection(...n){this._verifyValueAssignment(n);let e=this.selected,r=new Set(n.map(o=>this._getConcreteValue(o)));n.forEach(o=>this._markSelected(o)),e.filter(o=>!r.has(this._getConcreteValue(o,r))).forEach(o=>this._unmarkSelected(o));let i=this._hasQueuedChanges();return this._emitChangeEvent(),i}toggle(n){return this.isSelected(n)?this.deselect(n):this.select(n)}clear(n=!0){this._unmarkAll();let e=this._hasQueuedChanges();return n&&this._emitChangeEvent(),e}isSelected(n){return this._selection.has(this._getConcreteValue(n))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(n){this._multiple&&this.selected&&this._selected.sort(n)}isMultipleSelection(){return this._multiple}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(n){n=this._getConcreteValue(n),this.isSelected(n)||(this._multiple||this._unmarkAll(),this.isSelected(n)||this._selection.add(n),this._emitChanges&&this._selectedToEmit.push(n))}_unmarkSelected(n){n=this._getConcreteValue(n),this.isSelected(n)&&(this._selection.delete(n),this._emitChanges&&this._deselectedToEmit.push(n))}_unmarkAll(){this.isEmpty()||this._selection.forEach(n=>this._unmarkSelected(n))}_verifyValueAssignment(n){n.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(n,e){if(this.compareWith){e=e??this._selection;for(let r of e)if(this.compareWith(n,r))return r;return n}else return n}};var oN=(()=>{class t{_listeners=[];notify(e,r){for(let i of this._listeners)i(e,r)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(r=>e!==r)}}ngOnDestroy(){this._listeners=[]}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var sN=20,Mc=(()=>{class t{_ngZone=f(A);_platform=f(fe);_renderer=f(Pe).createRenderer(null,null);_cleanupGlobalListener;constructor(){}_scrolled=new w;_scrolledCount=0;scrollContainers=new Map;register(e){this.scrollContainers.has(e)||this.scrollContainers.set(e,e.elementScrolled().subscribe(()=>this._scrolled.next(e)))}deregister(e){let r=this.scrollContainers.get(e);r&&(r.unsubscribe(),this.scrollContainers.delete(e))}scrolled(e=sN){return this._platform.isBrowser?new V(r=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let i=e>0?this._scrolled.pipe(ua(e)).subscribe(r):this._scrolled.subscribe(r);return this._scrolledCount++,()=>{i.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):$e()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((e,r)=>this.deregister(r)),this._scrolled.complete()}ancestorScrolled(e,r){let i=this.getAncestorScrollContainers(e);return this.scrolled(r).pipe(xe(o=>!o||i.indexOf(o)>-1))}getAncestorScrollContainers(e){let r=[];return this.scrollContainers.forEach((i,o)=>{this._scrollableContainsElement(o,e)&&r.push(o)}),r}_scrollableContainsElement(e,r){let i=on(r),o=e.getElementRef().nativeElement;do if(i==o)return!0;while(i=i.parentElement);return!1}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var aN=20,Qn=(()=>{class t{_platform=f(fe);_listeners;_viewportSize=null;_change=new w;_document=f(S);constructor(){let e=f(A),r=f(Pe).createRenderer(null,null);e.runOutsideAngular(()=>{if(this._platform.isBrowser){let i=o=>this._change.next(o);this._listeners=[r.listen("window","resize",i),r.listen("window","orientationchange",i)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(e=>e()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let e={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),e}getViewportRect(){let e=this.getViewportScrollPosition(),{width:r,height:i}=this.getViewportSize();return{top:e.top,left:e.left,bottom:e.top+i,right:e.left+r,height:i,width:r}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let e=this._document,r=this._getWindow(),i=e.documentElement,o=i.getBoundingClientRect(),s=-o.top||e.body?.scrollTop||r.scrollY||i.scrollTop||0,a=-o.left||e.body?.scrollLeft||r.scrollX||i.scrollLeft||0;return{top:s,left:a}}change(e=aN){return e>0?this._change.pipe(ua(e)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let e=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:e.innerWidth,height:e.innerHeight}:{width:0,height:0}}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var Es=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({})}return t})(),Tp=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({imports:[ge,Es,ge,Es]})}return t})();var Cs=class{_attachedHost=null;attach(n){return this._attachedHost=n,n.attach(this)}detach(){let n=this._attachedHost;n!=null&&(this._attachedHost=null,n.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(n){this._attachedHost=n}},$i=class extends Cs{component;viewContainerRef;injector;projectableNodes;bindings;constructor(n,e,r,i,o){super(),this.component=n,this.viewContainerRef=e,this.injector=r,this.projectableNodes=i,this.bindings=o||null}},zr=class extends Cs{templateRef;viewContainerRef;context;injector;constructor(n,e,r,i){super(),this.templateRef=n,this.viewContainerRef=e,this.context=r,this.injector=i}get origin(){return this.templateRef.elementRef}attach(n,e=this.context){return this.context=e,super.attach(n)}detach(){return this.context=void 0,super.detach()}},Ap=class extends Cs{element;constructor(n){super(),this.element=n instanceof H?n.nativeElement:n}},zi=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(n){if(n instanceof $i)return this._attachedPortal=n,this.attachComponentPortal(n);if(n instanceof zr)return this._attachedPortal=n,this.attachTemplatePortal(n);if(this.attachDomPortal&&n instanceof Ap)return this._attachedPortal=n,this.attachDomPortal(n)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(n){this._disposeFn=n}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}},Sc=class extends zi{outletElement;_appRef;_defaultInjector;constructor(n,e,r){super(),this.outletElement=n,this._appRef=e,this._defaultInjector=r}attachComponentPortal(n){let e;if(n.viewContainerRef){let r=n.injector||n.viewContainerRef.injector,i=r.get(Jt,null,{optional:!0})||void 0;e=n.viewContainerRef.createComponent(n.component,{index:n.viewContainerRef.length,injector:r,ngModuleRef:i,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0}),this.setDisposeFn(()=>e.destroy())}else{let r=this._appRef,i=n.injector||this._defaultInjector||B.NULL,o=i.get(Ce,r.injector);e=Ll(n.component,{elementInjector:i,environmentInjector:o,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0}),r.attachView(e.hostView),this.setDisposeFn(()=>{r.viewCount>0&&r.detachView(e.hostView),e.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(e)),this._attachedPortal=n,e}attachTemplatePortal(n){let e=n.viewContainerRef,r=e.createEmbeddedView(n.templateRef,n.context,{injector:n.injector});return r.rootNodes.forEach(i=>this.outletElement.appendChild(i)),r.detectChanges(),this.setDisposeFn(()=>{let i=e.indexOf(r);i!==-1&&e.remove(i)}),this._attachedPortal=n,r}attachDomPortal=n=>{let e=n.element;e.parentNode;let r=this.outletElement.ownerDocument.createComment("dom-portal");e.parentNode.insertBefore(r,e),this.outletElement.appendChild(e),this._attachedPortal=n,super.setDisposeFn(()=>{r.parentNode&&r.parentNode.replaceChild(e,r)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(n){return n.hostView.rootNodes[0]}};var Np=(()=>{class t extends zi{_moduleRef=f(Jt,{optional:!0});_document=f(S);_viewContainerRef=f(ht);_isInitialized=!1;_attachedRef=null;constructor(){super()}get portal(){return this._attachedPortal}set portal(e){this.hasAttached()&&!e&&!this._isInitialized||(this.hasAttached()&&super.detach(),e&&super.attach(e),this._attachedPortal=e||null)}attached=new Y;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(e){e.setAttachedHost(this);let r=e.viewContainerRef!=null?e.viewContainerRef:this._viewContainerRef,i=r.createComponent(e.component,{index:r.length,injector:e.injector||r.injector,projectableNodes:e.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:e.bindings||void 0});return r!==this._viewContainerRef&&this._getRootNode().appendChild(i.hostView.rootNodes[0]),super.setDisposeFn(()=>i.destroy()),this._attachedPortal=e,this._attachedRef=i,this.attached.emit(i),i}attachTemplatePortal(e){e.setAttachedHost(this);let r=this._viewContainerRef.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=e,this._attachedRef=r,this.attached.emit(r),r}attachDomPortal=e=>{let r=e.element;r.parentNode;let i=this._document.createComment("dom-portal");e.setAttachedHost(this),r.parentNode.insertBefore(i,r),this._getRootNode().appendChild(r),this._attachedPortal=e,super.setDisposeFn(()=>{i.parentNode&&i.parentNode.replaceChild(r,i)})};_getRootNode(){let e=this._viewContainerRef.element.nativeElement;return e.nodeType===e.ELEMENT_NODE?e:e.parentNode}static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["","cdkPortalOutlet",""]],inputs:{portal:[0,"cdkPortalOutlet","portal"]},outputs:{attached:"attached"},exportAs:["cdkPortalOutlet"],features:[me]})}return t})(),Tc=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({})}return t})();var rE=mD();function uE(t){return new Ac(t.get(Qn),t.get(S))}var Ac=class{_viewportRuler;_previousHTMLStyles={top:"",left:""};_previousScrollPosition;_isEnabled=!1;_document;constructor(n,e){this._viewportRuler=n,this._document=e}attach(){}enable(){if(this._canBeEnabled()){let n=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=n.style.left||"",this._previousHTMLStyles.top=n.style.top||"",n.style.left=Ie(-this._previousScrollPosition.left),n.style.top=Ie(-this._previousScrollPosition.top),n.classList.add("cdk-global-scrollblock"),this._isEnabled=!0}}disable(){if(this._isEnabled){let n=this._document.documentElement,e=this._document.body,r=n.style,i=e.style,o=r.scrollBehavior||"",s=i.scrollBehavior||"";this._isEnabled=!1,r.left=this._previousHTMLStyles.left,r.top=this._previousHTMLStyles.top,n.classList.remove("cdk-global-scrollblock"),rE&&(r.scrollBehavior=i.scrollBehavior="auto"),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),rE&&(r.scrollBehavior=o,i.scrollBehavior=s)}}_canBeEnabled(){if(this._document.documentElement.classList.contains("cdk-global-scrollblock")||this._isEnabled)return!1;let e=this._document.documentElement,r=this._viewportRuler.getViewportSize();return e.scrollHeight>r.height||e.scrollWidth>r.width}};function fE(t,n){return new Nc(t.get(Mc),t.get(A),t.get(Qn),n)}var Nc=class{_scrollDispatcher;_ngZone;_viewportRuler;_config;_scrollSubscription=null;_overlayRef;_initialScrollPosition;constructor(n,e,r,i){this._scrollDispatcher=n,this._ngZone=e,this._viewportRuler=r,this._config=i}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(this._scrollSubscription)return;let n=this._scrollDispatcher.scrolled(0).pipe(xe(e=>!e||!this._overlayRef.overlayElement.contains(e.getElementRef().nativeElement)));this._config&&this._config.threshold&&this._config.threshold>1?(this._initialScrollPosition=this._viewportRuler.getViewportScrollPosition().top,this._scrollSubscription=n.subscribe(()=>{let e=this._viewportRuler.getViewportScrollPosition().top;Math.abs(e-this._initialScrollPosition)>this._config.threshold?this._detach():this._overlayRef.updatePosition()})):this._scrollSubscription=n.subscribe(this._detach)}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}_detach=()=>{this.disable(),this._overlayRef.hasAttached()&&this._ngZone.run(()=>this._overlayRef.detach())}};var ws=class{enable(){}disable(){}attach(){}};function Rp(t,n){return n.some(e=>{let r=t.bottom<e.top,i=t.top>e.bottom,o=t.right<e.left,s=t.left>e.right;return r||i||o||s})}function iE(t,n){return n.some(e=>{let r=t.top<e.top,i=t.bottom>e.bottom,o=t.left<e.left,s=t.right>e.right;return r||i||o||s})}function Is(t,n){return new Rc(t.get(Mc),t.get(Qn),t.get(A),n)}var Rc=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(n,e,r,i){this._scrollDispatcher=n,this._viewportRuler=e,this._ngZone=r,this._config=i}attach(n){this._overlayRef,this._overlayRef=n}enable(){if(!this._scrollSubscription){let n=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(n).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let e=this._overlayRef.overlayElement.getBoundingClientRect(),{width:r,height:i}=this._viewportRuler.getViewportSize();Rp(e,[{width:r,height:i,bottom:i,right:r,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}},hE=(()=>{class t{_injector=f(B);constructor(){}noop=()=>new ws;close=e=>fE(this._injector,e);block=()=>uE(this._injector);reposition=e=>Is(this._injector,e);static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),Gr=class{positionStrategy;scrollStrategy=new ws;panelClass="";hasBackdrop=!1;backdropClass="cdk-overlay-dark-backdrop";disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(n){if(n){let e=Object.keys(n);for(let r of e)n[r]!==void 0&&(this[r]=n[r])}}};var kc=class{connectionPair;scrollableViewProperties;constructor(n,e){this.connectionPair=n,this.scrollableViewProperties=e}};var pE=(()=>{class t{_attachedOverlays=[];_document=f(S);_isAttached=!1;constructor(){}ngOnDestroy(){this.detach()}add(e){this.remove(e),this._attachedOverlays.push(e)}remove(e){let r=this._attachedOverlays.indexOf(e);r>-1&&this._attachedOverlays.splice(r,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(e,r,i){return i.observers.length<1?!1:e.eventPredicate?e.eventPredicate(r):!0}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),mE=(()=>{class t extends pE{_ngZone=f(A);_renderer=f(Pe).createRenderer(null,null);_cleanupKeydown;add(e){super.add(e),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen("body","keydown",this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=e=>{let r=this._attachedOverlays;for(let i=r.length-1;i>-1;i--){let o=r[i];if(this.canReceiveEvent(o,e,o._keydownEvents)){this._ngZone.run(()=>o._keydownEvents.next(e));break}}};static \u0275fac=(()=>{let e;return function(i){return(e||(e=en(t)))(i||t)}})();static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),gE=(()=>{class t extends pE{_platform=f(fe);_ngZone=f(A);_renderer=f(Pe).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(e){if(super.add(e),!this._isAttached){let r=this._document.body,i={capture:!0},o=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[o.listen(r,"pointerdown",this._pointerDownListener,i),o.listen(r,"click",this._clickListener,i),o.listen(r,"auxclick",this._clickListener,i),o.listen(r,"contextmenu",this._clickListener,i)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=r.style.cursor,r.style.cursor="pointer",this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(e=>e()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=e=>{this._pointerDownEventTarget=Be(e)};_clickListener=e=>{let r=Be(e),i=e.type==="click"&&this._pointerDownEventTarget?this._pointerDownEventTarget:r;this._pointerDownEventTarget=null;let o=this._attachedOverlays.slice();for(let s=o.length-1;s>-1;s--){let a=o[s],l=a._outsidePointerEvents;if(!(!a.hasAttached()||!this.canReceiveEvent(a,e,l))){if(oE(a.overlayElement,r)||oE(a.overlayElement,i))break;this._ngZone?this._ngZone.run(()=>l.next(e)):l.next(e)}}};static \u0275fac=(()=>{let e;return function(i){return(e||(e=en(t)))(i||t)}})();static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();function oE(t,n){let e=typeof ShadowRoot<"u"&&ShadowRoot,r=n;for(;r;){if(r===t)return!0;r=e&&r instanceof ShadowRoot?r.host:r.parentNode}return!1}var vE=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["ng-component"]],hostAttrs:["cdk-overlay-style-loader",""],decls:0,vars:0,template:function(r,i){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2,changeDetection:0})}return t})(),yE=(()=>{class t{_platform=f(fe);_containerElement;_document=f(S);_styleLoader=f(St);constructor(){}ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let e="cdk-overlay-container";if(this._platform.isBrowser||pp()){let i=this._document.querySelectorAll(`.${e}[platform="server"], .${e}[platform="test"]`);for(let o=0;o<i.length;o++)i[o].remove()}let r=this._document.createElement("div");r.classList.add(e),pp()?r.setAttribute("platform","test"):this._platform.isBrowser||r.setAttribute("platform","server"),this._document.body.appendChild(r),this._containerElement=r}_loadStyles(){this._styleLoader.load(vE)}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),kp=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(n,e,r,i){this._renderer=e,this._ngZone=r,this.element=n.createElement("div"),this.element.classList.add("cdk-overlay-backdrop"),this._cleanupClick=e.listen(this.element,"click",i)}detach(){this._ngZone.runOutsideAngular(()=>{let n=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(n,"transitionend",this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),n.style.pointerEvents="none",n.classList.remove("cdk-overlay-backdrop-showing")})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function Op(t){return t&&t.nodeType===1}var Oc=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new w;_attachments=new w;_detachments=new w;_positionStrategy;_scrollStrategy;_locationChanges=ee.EMPTY;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new w;_outsidePointerEvents=new w;_afterNextRenderRef;constructor(n,e,r,i,o,s,a,l,c,d=!1,u,p){this._portalOutlet=n,this._host=e,this._pane=r,this._config=i,this._ngZone=o,this._keyboardDispatcher=s,this._document=a,this._location=l,this._outsideClickDispatcher=c,this._animationsDisabled=d,this._injector=u,this._renderer=p,i.scrollStrategy&&(this._scrollStrategy=i.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=i.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(n){if(this._disposed)return null;this._attachHost();let e=this._portalOutlet.attach(n);return this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=tn(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation&&(this._locationChanges=this._location.subscribe(()=>this.dispose())),this._outsideClickDispatcher.add(this),typeof e?.onDestroy=="function"&&e.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),e}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let n=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges.unsubscribe(),this._outsideClickDispatcher.remove(this),n}dispose(){if(this._disposed)return;let n=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges.unsubscribe(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,n&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(n){n!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=n,this.hasAttached()&&(n.attach(this),this.updatePosition()))}updateSize(n){this._config=D(D({},this._config),n),this._updateElementSize()}setDirection(n){this._config=W(D({},this._config),{direction:n}),this._updateElementDirection()}addPanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!0)}removePanelClass(n){this._pane&&this._toggleClasses(this._pane,n,!1)}getDirection(){let n=this._config.direction;return n?typeof n=="string"?n:n.value:"ltr"}updateScrollStrategy(n){n!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=n,this.hasAttached()&&(n.attach(this),n.enable()))}_updateElementDirection(){this._host.setAttribute("dir",this.getDirection())}_updateElementSize(){if(!this._pane)return;let n=this._pane.style;n.width=Ie(this._config.width),n.height=Ie(this._config.height),n.minWidth=Ie(this._config.minWidth),n.minHeight=Ie(this._config.minHeight),n.maxWidth=Ie(this._config.maxWidth),n.maxHeight=Ie(this._config.maxHeight)}_togglePointerEvents(n){this._pane.style.pointerEvents=n?"":"none"}_attachHost(){if(!this._host.parentElement){let n=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;Op(n)?n.after(this._host):n?.type==="parent"?n.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch{}}_attachBackdrop(){let n="cdk-overlay-backdrop-showing";this._backdropRef?.dispose(),this._backdropRef=new kp(this._document,this._renderer,this._ngZone,e=>{this._backdropClick.next(e)}),this._animationsDisabled&&this._backdropRef.element.classList.add("cdk-overlay-backdrop-noop-animation"),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<"u"?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(n))}):this._backdropRef.element.classList.add(n)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(n,e,r){let i=Bi(e||[]).filter(o=>!!o);i.length&&(r?n.classList.add(...i):n.classList.remove(...i))}_detachContentWhenEmpty(){let n=!1;try{this._detachContentAfterRenderRef=tn(()=>{n=!0,this._detachContent()},{injector:this._injector})}catch(e){if(n)throw e;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let n=this._scrollStrategy;n?.disable(),n?.detach?.()}},sE="cdk-overlay-connected-position-bounding-box",lN=/([A-Za-z%]+)$/;function Fp(t,n){return new Fc(n,t.get(Qn),t.get(S),t.get(fe),t.get(yE))}var Fc=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new w;_resizeSubscription=ee.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation="global";positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(n,e,r,i,o){this._viewportRuler=e,this._document=r,this._platform=i,this._overlayContainer=o,this.setOrigin(n)}attach(n){this._overlayRef&&this._overlayRef,this._validatePositions(),n.hostElement.classList.add(sE),this._overlayRef=n,this._boundingBox=n.hostElement,this._pane=n.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let n=this._originRect,e=this._overlayRect,r=this._viewportRect,i=this._containerRect,o=[],s;for(let a of this._preferredPositions){let l=this._getOriginPoint(n,i,a),c=this._getOverlayPoint(l,e,a),d=this._getOverlayFit(c,e,r,a);if(d.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(a,l);return}if(this._canFitWithFlexibleDimensions(d,c,r)){o.push({position:a,origin:l,overlayRect:e,boundingBoxRect:this._calculateBoundingBoxRect(l,a)});continue}(!s||s.overlayFit.visibleArea<d.visibleArea)&&(s={overlayFit:d,overlayPoint:c,originPoint:l,position:a,overlayRect:e})}if(o.length){let a=null,l=-1;for(let c of o){let d=c.boundingBoxRect.width*c.boundingBoxRect.height*(c.position.weight||1);d>l&&(l=d,a=c)}this._isPushed=!1,this._applyPosition(a.position,a.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(s.position,s.originPoint);return}this._applyPosition(s.position,s.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&Wr(this._boundingBox.style,{top:"",left:"",right:"",bottom:"",height:"",width:"",alignItems:"",justifyContent:""}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(sE),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let n=this._lastPosition;n?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(n,this._getOriginPoint(this._originRect,this._containerRect,n))):this.apply()}withScrollableContainers(n){return this._scrollables=n,this}withPositions(n){return this._preferredPositions=n,n.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(n){return this._viewportMargin=n,this}withFlexibleDimensions(n=!0){return this._hasFlexibleDimensions=n,this}withGrowAfterOpen(n=!0){return this._growAfterOpen=n,this}withPush(n=!0){return this._canPush=n,this}withLockedPosition(n=!0){return this._positionLocked=n,this}setOrigin(n){return this._origin=n,this}withDefaultOffsetX(n){return this._offsetX=n,this}withDefaultOffsetY(n){return this._offsetY=n,this}withTransformOriginOn(n){return this._transformOriginSelector=n,this}withPopoverLocation(n){return this._popoverLocation=n,this}getPopoverInsertionPoint(){return this._popoverLocation==="global"?null:this._popoverLocation!=="inline"?this._popoverLocation:this._origin instanceof H?this._origin.nativeElement:Op(this._origin)?this._origin:null}_getOriginPoint(n,e,r){let i;if(r.originX=="center")i=n.left+n.width/2;else{let s=this._isRtl()?n.right:n.left,a=this._isRtl()?n.left:n.right;i=r.originX=="start"?s:a}e.left<0&&(i-=e.left);let o;return r.originY=="center"?o=n.top+n.height/2:o=r.originY=="top"?n.top:n.bottom,e.top<0&&(o-=e.top),{x:i,y:o}}_getOverlayPoint(n,e,r){let i;r.overlayX=="center"?i=-e.width/2:r.overlayX==="start"?i=this._isRtl()?-e.width:0:i=this._isRtl()?0:-e.width;let o;return r.overlayY=="center"?o=-e.height/2:o=r.overlayY=="top"?0:-e.height,{x:n.x+i,y:n.y+o}}_getOverlayFit(n,e,r,i){let o=lE(e),{x:s,y:a}=n,l=this._getOffset(i,"x"),c=this._getOffset(i,"y");l&&(s+=l),c&&(a+=c);let d=0-s,u=s+o.width-r.width,p=0-a,h=a+o.height-r.height,m=this._subtractOverflows(o.width,d,u),b=this._subtractOverflows(o.height,p,h),_=m*b;return{visibleArea:_,isCompletelyWithinViewport:o.width*o.height===_,fitsInViewportVertically:b===o.height,fitsInViewportHorizontally:m==o.width}}_canFitWithFlexibleDimensions(n,e,r){if(this._hasFlexibleDimensions){let i=r.bottom-e.y,o=r.right-e.x,s=aE(this._overlayRef.getConfig().minHeight),a=aE(this._overlayRef.getConfig().minWidth),l=n.fitsInViewportVertically||s!=null&&s<=i,c=n.fitsInViewportHorizontally||a!=null&&a<=o;return l&&c}return!1}_pushOverlayOnScreen(n,e,r){if(this._previousPushAmount&&this._positionLocked)return{x:n.x+this._previousPushAmount.x,y:n.y+this._previousPushAmount.y};let i=lE(e),o=this._viewportRect,s=Math.max(n.x+i.width-o.width,0),a=Math.max(n.y+i.height-o.height,0),l=Math.max(o.top-r.top-n.y,0),c=Math.max(o.left-r.left-n.x,0),d=0,u=0;return i.width<=o.width?d=c||-s:d=n.x<this._getViewportMarginStart()?o.left-r.left-n.x:0,i.height<=o.height?u=l||-a:u=n.y<this._getViewportMarginTop()?o.top-r.top-n.y:0,this._previousPushAmount={x:d,y:u},{x:n.x+d,y:n.y+u}}_applyPosition(n,e){if(this._setTransformOrigin(n),this._setOverlayElementStyles(e,n),this._setBoundingBoxStyles(e,n),n.panelClass&&this._addPanelClasses(n.panelClass),this._positionChanges.observers.length){let r=this._getScrollVisibility();if(n!==this._lastPosition||!this._lastScrollVisibility||!cN(this._lastScrollVisibility,r)){let i=new kc(n,r);this._positionChanges.next(i)}this._lastScrollVisibility=r}this._lastPosition=n,this._isInitialRender=!1}_setTransformOrigin(n){if(!this._transformOriginSelector)return;let e=this._boundingBox.querySelectorAll(this._transformOriginSelector),r,i=n.overlayY;n.overlayX==="center"?r="center":this._isRtl()?r=n.overlayX==="start"?"right":"left":r=n.overlayX==="start"?"left":"right";for(let o=0;o<e.length;o++)e[o].style.transformOrigin=`${r} ${i}`}_calculateBoundingBoxRect(n,e){let r=this._viewportRect,i=this._isRtl(),o,s,a;if(e.overlayY==="top")s=n.y,o=r.height-s+this._getViewportMarginBottom();else if(e.overlayY==="bottom")a=r.height-n.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),o=r.height-a+this._getViewportMarginTop();else{let h=Math.min(r.bottom-n.y+r.top,n.y),m=this._lastBoundingBoxSize.height;o=h*2,s=n.y-h,o>m&&!this._isInitialRender&&!this._growAfterOpen&&(s=n.y-m/2)}let l=e.overlayX==="start"&&!i||e.overlayX==="end"&&i,c=e.overlayX==="end"&&!i||e.overlayX==="start"&&i,d,u,p;if(c)p=r.width-n.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),d=n.x-this._getViewportMarginStart();else if(l)u=n.x,d=r.right-n.x-this._getViewportMarginEnd();else{let h=Math.min(r.right-n.x+r.left,n.x),m=this._lastBoundingBoxSize.width;d=h*2,u=n.x-h,d>m&&!this._isInitialRender&&!this._growAfterOpen&&(u=n.x-m/2)}return{top:s,left:u,bottom:a,right:p,width:d,height:o}}_setBoundingBoxStyles(n,e){let r=this._calculateBoundingBoxRect(n,e);!this._isInitialRender&&!this._growAfterOpen&&(r.height=Math.min(r.height,this._lastBoundingBoxSize.height),r.width=Math.min(r.width,this._lastBoundingBoxSize.width));let i={};if(this._hasExactPosition())i.top=i.left="0",i.bottom=i.right="auto",i.maxHeight=i.maxWidth="",i.width=i.height="100%";else{let o=this._overlayRef.getConfig().maxHeight,s=this._overlayRef.getConfig().maxWidth;i.width=Ie(r.width),i.height=Ie(r.height),i.top=Ie(r.top)||"auto",i.bottom=Ie(r.bottom)||"auto",i.left=Ie(r.left)||"auto",i.right=Ie(r.right)||"auto",e.overlayX==="center"?i.alignItems="center":i.alignItems=e.overlayX==="end"?"flex-end":"flex-start",e.overlayY==="center"?i.justifyContent="center":i.justifyContent=e.overlayY==="bottom"?"flex-end":"flex-start",o&&(i.maxHeight=Ie(o)),s&&(i.maxWidth=Ie(s))}this._lastBoundingBoxSize=r,Wr(this._boundingBox.style,i)}_resetBoundingBoxStyles(){Wr(this._boundingBox.style,{top:"0",left:"0",right:"0",bottom:"0",height:"",width:"",alignItems:"",justifyContent:""})}_resetOverlayElementStyles(){Wr(this._pane.style,{top:"",left:"",bottom:"",right:"",position:"",transform:""})}_setOverlayElementStyles(n,e){let r={},i=this._hasExactPosition(),o=this._hasFlexibleDimensions,s=this._overlayRef.getConfig();if(i){let d=this._viewportRuler.getViewportScrollPosition();Wr(r,this._getExactOverlayY(e,n,d)),Wr(r,this._getExactOverlayX(e,n,d))}else r.position="static";let a="",l=this._getOffset(e,"x"),c=this._getOffset(e,"y");l&&(a+=`translateX(${l}px) `),c&&(a+=`translateY(${c}px)`),r.transform=a.trim(),s.maxHeight&&(i?r.maxHeight=Ie(s.maxHeight):o&&(r.maxHeight="")),s.maxWidth&&(i?r.maxWidth=Ie(s.maxWidth):o&&(r.maxWidth="")),Wr(this._pane.style,r)}_getExactOverlayY(n,e,r){let i={top:"",bottom:""},o=this._getOverlayPoint(e,this._overlayRect,n);if(this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,r)),n.overlayY==="bottom"){let s=this._document.documentElement.clientHeight;i.bottom=`${s-(o.y+this._overlayRect.height)}px`}else i.top=Ie(o.y);return i}_getExactOverlayX(n,e,r){let i={left:"",right:""},o=this._getOverlayPoint(e,this._overlayRect,n);this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,r));let s;if(this._isRtl()?s=n.overlayX==="end"?"left":"right":s=n.overlayX==="end"?"right":"left",s==="right"){let a=this._document.documentElement.clientWidth;i.right=`${a-(o.x+this._overlayRect.width)}px`}else i.left=Ie(o.x);return i}_getScrollVisibility(){let n=this._getOriginRect(),e=this._pane.getBoundingClientRect(),r=this._scrollables.map(i=>i.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:iE(n,r),isOriginOutsideView:Rp(n,r),isOverlayClipped:iE(e,r),isOverlayOutsideView:Rp(e,r)}}_subtractOverflows(n,...e){return e.reduce((r,i)=>r-Math.max(i,0),n)}_getNarrowedViewportRect(){let n=this._document.documentElement.clientWidth,e=this._document.documentElement.clientHeight,r=this._viewportRuler.getViewportScrollPosition();return{top:r.top+this._getViewportMarginTop(),left:r.left+this._getViewportMarginStart(),right:r.left+n-this._getViewportMarginEnd(),bottom:r.top+e-this._getViewportMarginBottom(),width:n-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:e-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()==="rtl"}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(n,e){return e==="x"?n.offsetX==null?this._offsetX:n.offsetX:n.offsetY==null?this._offsetY:n.offsetY}_validatePositions(){}_addPanelClasses(n){this._pane&&Bi(n).forEach(e=>{e!==""&&this._appliedPanelClasses.indexOf(e)===-1&&(this._appliedPanelClasses.push(e),this._pane.classList.add(e))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(n=>{this._pane.classList.remove(n)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let n=this._origin;if(n instanceof H)return n.nativeElement.getBoundingClientRect();if(n instanceof Element)return n.getBoundingClientRect();let e=n.width||0,r=n.height||0;return{top:n.y,bottom:n.y+r,left:n.x,right:n.x+e,height:r,width:e}}_getContainerRect(){let n=this._overlayRef.getConfig().usePopover&&this._popoverLocation!=="global",e=this._overlayContainer.getContainerElement();n&&(e.style.display="block");let r=e.getBoundingClientRect();return n&&(e.style.display=""),r}};function Wr(t,n){for(let e in n)n.hasOwnProperty(e)&&(t[e]=n[e]);return t}function aE(t){if(typeof t!="number"&&t!=null){let[n,e]=t.split(lN);return!e||e==="px"?parseFloat(n):null}return t||null}function lE(t){return{top:Math.floor(t.top),right:Math.floor(t.right),bottom:Math.floor(t.bottom),left:Math.floor(t.left),width:Math.floor(t.width),height:Math.floor(t.height)}}function cN(t,n){return t===n?!0:t.isOriginClipped===n.isOriginClipped&&t.isOriginOutsideView===n.isOriginOutsideView&&t.isOverlayClipped===n.isOverlayClipped&&t.isOverlayOutsideView===n.isOverlayOutsideView}var cE="cdk-global-overlay-wrapper";function Lc(t){return new Pc}var Pc=class{_overlayRef;_cssPosition="static";_topOffset="";_bottomOffset="";_alignItems="";_xPosition="";_xOffset="";_width="";_height="";_isDisposed=!1;attach(n){let e=n.getConfig();this._overlayRef=n,this._width&&!e.width&&n.updateSize({width:this._width}),this._height&&!e.height&&n.updateSize({height:this._height}),n.hostElement.classList.add(cE),this._isDisposed=!1}top(n=""){return this._bottomOffset="",this._topOffset=n,this._alignItems="flex-start",this}left(n=""){return this._xOffset=n,this._xPosition="left",this}bottom(n=""){return this._topOffset="",this._bottomOffset=n,this._alignItems="flex-end",this}right(n=""){return this._xOffset=n,this._xPosition="right",this}start(n=""){return this._xOffset=n,this._xPosition="start",this}end(n=""){return this._xOffset=n,this._xPosition="end",this}width(n=""){return this._overlayRef?this._overlayRef.updateSize({width:n}):this._width=n,this}height(n=""){return this._overlayRef?this._overlayRef.updateSize({height:n}):this._height=n,this}centerHorizontally(n=""){return this.left(n),this._xPosition="center",this}centerVertically(n=""){return this.top(n),this._alignItems="center",this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let n=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement.style,r=this._overlayRef.getConfig(),{width:i,height:o,maxWidth:s,maxHeight:a}=r,l=(i==="100%"||i==="100vw")&&(!s||s==="100%"||s==="100vw"),c=(o==="100%"||o==="100vh")&&(!a||a==="100%"||a==="100vh"),d=this._xPosition,u=this._xOffset,p=this._overlayRef.getConfig().direction==="rtl",h="",m="",b="";l?b="flex-start":d==="center"?(b="center",p?m=u:h=u):p?d==="left"||d==="end"?(b="flex-end",h=u):(d==="right"||d==="start")&&(b="flex-start",m=u):d==="left"||d==="start"?(b="flex-start",h=u):(d==="right"||d==="end")&&(b="flex-end",m=u),n.position=this._cssPosition,n.marginLeft=l?"0":h,n.marginTop=c?"0":this._topOffset,n.marginBottom=this._bottomOffset,n.marginRight=l?"0":m,e.justifyContent=b,e.alignItems=c?"flex-start":this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let n=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement,r=e.style;e.classList.remove(cE),r.justifyContent=r.alignItems=n.marginTop=n.marginBottom=n.marginLeft=n.marginRight=n.position="",this._overlayRef=null,this._isDisposed=!0}},bE=(()=>{class t{_injector=f(B);constructor(){}global(){return Lc()}flexibleConnectedTo(e){return Fp(this._injector,e)}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),xs=new g("OVERLAY_DEFAULT_CONFIG");function Ms(t,n){t.get(St).load(vE);let e=t.get(yE),r=t.get(S),i=t.get(Xe),o=t.get(Et),s=t.get(Zn),a=t.get(We,null,{optional:!0})||t.get(Pe).createRenderer(null,null),l=new Gr(n),c=t.get(xs,null,{optional:!0})?.usePopover??!0;l.direction=l.direction||s.value,"showPopover"in r.body?l.usePopover=n?.usePopover??c:l.usePopover=!1;let d=r.createElement("div"),u=r.createElement("div");d.id=i.getId("cdk-overlay-"),d.classList.add("cdk-overlay-pane"),u.appendChild(d),l.usePopover&&(u.setAttribute("popover","manual"),u.classList.add("cdk-overlay-popover"));let p=l.usePopover?l.positionStrategy?.getPopoverInsertionPoint?.():null;return Op(p)?p.after(u):p?.type==="parent"?p.element.appendChild(u):e.getContainerElement().appendChild(u),new Oc(new Sc(d,o,t),u,d,l,t.get(A),t.get(mE),r,t.get(Bl),t.get(gE),n?.disableAnimations??t.get(Bo,null,{optional:!0})==="NoopAnimations",t.get(Ce),a)}var _E=(()=>{class t{scrollStrategies=f(hE);_positionBuilder=f(bE);_injector=f(B);constructor(){}create(e){return Ms(this._injector,e)}position(){return this._positionBuilder}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),dN=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"}],uN=new g("cdk-connected-overlay-scroll-strategy",{providedIn:"root",factory:()=>{let t=f(B);return()=>Is(t)}}),Wi=(()=>{class t{elementRef=f(H);constructor(){}static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["","cdk-overlay-origin",""],["","overlay-origin",""],["","cdkOverlayOrigin",""]],exportAs:["cdkOverlayOrigin"]})}return t})(),DE=new g("cdk-connected-overlay-default-config"),Vc=(()=>{class t{_dir=f(Zn,{optional:!0});_injector=f(B);_overlayRef;_templatePortal;_backdropSubscription=ee.EMPTY;_attachSubscription=ee.EMPTY;_detachSubscription=ee.EMPTY;_positionSubscription=ee.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=f(uN);_ngZone=f(A);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(e){this._offsetX=e,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(e){this._offsetY=e,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(e){typeof e!="string"&&this._assignConfig(e)}backdropClick=new Y;positionChange=new Y;attach=new Y;detach=new Y;overlayKeydown=new Y;overlayOutsideClick=new Y;constructor(){let e=f(tt),r=f(ht),i=f(DE,{optional:!0}),o=f(xs,{optional:!0});this.usePopover=o?.usePopover===!1?null:"global",this._templatePortal=new zr(e,r),this.scrollStrategy=this._scrollStrategyFactory(),i&&this._assignConfig(i)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:"ltr"}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(e){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),e.origin&&this.open&&this._position.apply()),e.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=dN);let e=this._overlayRef=Ms(this._injector,this._buildConfig());this._attachSubscription=e.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=e.detachments().subscribe(()=>this.detach.emit()),e.keydownEvents().subscribe(r=>{this.overlayKeydown.next(r),r.keyCode===27&&!this.disableClose&&!sn(r)&&(r.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(r=>{let i=this._getOriginElement(),o=Be(r);(!i||i!==o&&!i.contains(o))&&this.overlayOutsideClick.next(r)})}_buildConfig(){let e=this._position=this.positionStrategy||this._createPositionStrategy(),r=new Gr({direction:this._dir||"ltr",positionStrategy:e,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(r.height=this.height),(this.minWidth||this.minWidth===0)&&(r.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(r.minHeight=this.minHeight),this.backdropClass&&(r.backdropClass=this.backdropClass),this.panelClass&&(r.panelClass=this.panelClass),r}_updatePositionStrategy(e){let r=this.positions.map(i=>({originX:i.originX,originY:i.originY,overlayX:i.overlayX,overlayY:i.overlayY,offsetX:i.offsetX||this.offsetX,offsetY:i.offsetY||this.offsetY,panelClass:i.panelClass||void 0}));return e.setOrigin(this._getOrigin()).withPositions(r).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?"global":this.usePopover)}_createPositionStrategy(){let e=Fp(this._injector,this._getOrigin());return this._updatePositionStrategy(e),e}_getOrigin(){return this.origin instanceof Wi?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof Wi?this.origin.elementRef.nativeElement:this.origin instanceof H?this.origin.nativeElement:typeof Element<"u"&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let e=this._overlayRef;e.getConfig().hasBackdrop=this.hasBackdrop,e.updateSize({width:this._getWidth()}),e.hasAttached()||e.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=e.backdropClick().subscribe(r=>this.backdropClick.emit(r)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(wd(()=>this.positionChange.observers.length>0)).subscribe(r=>{this._ngZone.run(()=>this.positionChange.emit(r)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(e){this.origin=e.origin??this.origin,this.positions=e.positions??this.positions,this.positionStrategy=e.positionStrategy??this.positionStrategy,this.offsetX=e.offsetX??this.offsetX,this.offsetY=e.offsetY??this.offsetY,this.width=e.width??this.width,this.height=e.height??this.height,this.minWidth=e.minWidth??this.minWidth,this.minHeight=e.minHeight??this.minHeight,this.backdropClass=e.backdropClass??this.backdropClass,this.panelClass=e.panelClass??this.panelClass,this.viewportMargin=e.viewportMargin??this.viewportMargin,this.scrollStrategy=e.scrollStrategy??this.scrollStrategy,this.disableClose=e.disableClose??this.disableClose,this.transformOriginSelector=e.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=e.hasBackdrop??this.hasBackdrop,this.lockPosition=e.lockPosition??this.lockPosition,this.flexibleDimensions=e.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=e.growAfterOpen??this.growAfterOpen,this.push=e.push??this.push,this.disposeOnNavigation=e.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=e.usePopover??this.usePopover,this.matchWidth=e.matchWidth??this.matchWidth}static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["","cdk-connected-overlay",""],["","connected-overlay",""],["","cdkConnectedOverlay",""]],inputs:{origin:[0,"cdkConnectedOverlayOrigin","origin"],positions:[0,"cdkConnectedOverlayPositions","positions"],positionStrategy:[0,"cdkConnectedOverlayPositionStrategy","positionStrategy"],offsetX:[0,"cdkConnectedOverlayOffsetX","offsetX"],offsetY:[0,"cdkConnectedOverlayOffsetY","offsetY"],width:[0,"cdkConnectedOverlayWidth","width"],height:[0,"cdkConnectedOverlayHeight","height"],minWidth:[0,"cdkConnectedOverlayMinWidth","minWidth"],minHeight:[0,"cdkConnectedOverlayMinHeight","minHeight"],backdropClass:[0,"cdkConnectedOverlayBackdropClass","backdropClass"],panelClass:[0,"cdkConnectedOverlayPanelClass","panelClass"],viewportMargin:[0,"cdkConnectedOverlayViewportMargin","viewportMargin"],scrollStrategy:[0,"cdkConnectedOverlayScrollStrategy","scrollStrategy"],open:[0,"cdkConnectedOverlayOpen","open"],disableClose:[0,"cdkConnectedOverlayDisableClose","disableClose"],transformOriginSelector:[0,"cdkConnectedOverlayTransformOriginOn","transformOriginSelector"],hasBackdrop:[2,"cdkConnectedOverlayHasBackdrop","hasBackdrop",K],lockPosition:[2,"cdkConnectedOverlayLockPosition","lockPosition",K],flexibleDimensions:[2,"cdkConnectedOverlayFlexibleDimensions","flexibleDimensions",K],growAfterOpen:[2,"cdkConnectedOverlayGrowAfterOpen","growAfterOpen",K],push:[2,"cdkConnectedOverlayPush","push",K],disposeOnNavigation:[2,"cdkConnectedOverlayDisposeOnNavigation","disposeOnNavigation",K],usePopover:[0,"cdkConnectedOverlayUsePopover","usePopover"],matchWidth:[2,"cdkConnectedOverlayMatchWidth","matchWidth",K],_config:[0,"cdkConnectedOverlay","_config"]},outputs:{backdropClick:"backdropClick",positionChange:"positionChange",attach:"attach",detach:"detach",overlayKeydown:"overlayKeydown",overlayOutsideClick:"overlayOutsideClick"},exportAs:["cdkConnectedOverlay"],features:[ft]})}return t})(),Ss=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({providers:[_E],imports:[ge,Tc,Tp,Tp]})}return t})();var TE=(()=>{class t{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,r){this._renderer=e,this._elementRef=r}setProperty(e,r){this._renderer.setProperty(this._elementRef.nativeElement,e,r)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty("disabled",e)}static \u0275fac=function(r){return new(r||t)(U(We),U(H))};static \u0275dir=T({type:t})}return t})(),AE=(()=>{class t extends TE{static \u0275fac=(()=>{let e;return function(i){return(e||(e=en(t)))(i||t)}})();static \u0275dir=T({type:t,features:[me]})}return t})(),Lp=new g("");var fN={provide:Lp,useExisting:vt(()=>NE),multi:!0};function hN(){let t=mt()?mt().getUserAgent():"";return/android (\d+)/.test(t.toLowerCase())}var pN=new g(""),NE=(()=>{class t extends TE{_compositionMode;_composing=!1;constructor(e,r,i){super(e,r),this._compositionMode=i,this._compositionMode==null&&(this._compositionMode=!hN())}writeValue(e){let r=e??"";this.setProperty("value",r)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static \u0275fac=function(r){return new(r||t)(U(We),U(H),U(pN,8))};static \u0275dir=T({type:t,selectors:[["input","formControlName","",3,"type","checkbox"],["textarea","formControlName",""],["input","formControl","",3,"type","checkbox"],["textarea","formControl",""],["input","ngModel","",3,"type","checkbox"],["textarea","ngModel",""],["","ngDefaultControl",""]],hostBindings:function(r,i){r&1&&ke("input",function(s){return i._handleInput(s.target.value)})("blur",function(){return i.onTouched()})("compositionstart",function(){return i._compositionStart()})("compositionend",function(s){return i._compositionEnd(s.target.value)})},standalone:!1,features:[je([fN]),me]})}return t})();function Vp(t){return t==null||jp(t)===0}function jp(t){return t==null?null:Array.isArray(t)||typeof t=="string"?t.length:t instanceof Set?t.size:null}var Jc=new g(""),Bp=new g(""),mN=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,Bc=class{static min(n){return gN(n)}static max(n){return vN(n)}static required(n){return RE(n)}static requiredTrue(n){return yN(n)}static email(n){return bN(n)}static minLength(n){return _N(n)}static maxLength(n){return DN(n)}static pattern(n){return EN(n)}static nullValidator(n){return Hc()}static compose(n){return VE(n)}static composeAsync(n){return jE(n)}};function gN(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e<t?{min:{min:t,actual:n.value}}:null}}function vN(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e>t?{max:{max:t,actual:n.value}}:null}}function RE(t){return Vp(t.value)?{required:!0}:null}function yN(t){return t.value===!0?null:{required:!0}}function bN(t){return Vp(t.value)||mN.test(t.value)?null:{email:!0}}function _N(t){return n=>{let e=n.value?.length??jp(n.value);return e===null||e===0?null:e<t?{minlength:{requiredLength:t,actualLength:e}}:null}}function DN(t){return n=>{let e=n.value?.length??jp(n.value);return e!==null&&e>t?{maxlength:{requiredLength:t,actualLength:e}}:null}}function EN(t){if(!t)return Hc;let n,e;return typeof t=="string"?(e="",t.charAt(0)!=="^"&&(e+="^"),e+=t,t.charAt(t.length-1)!=="$"&&(e+="$"),n=new RegExp(e)):(e=t.toString(),n=t),r=>{if(Vp(r.value))return null;let i=r.value;return n.test(i)?null:{pattern:{requiredPattern:e,actualValue:i}}}}function Hc(t){return null}function kE(t){return t!=null}function OE(t){return Ti(t)?gt(t):t}function FE(t){let n={};return t.forEach(e=>{n=e!=null?D(D({},n),e):n}),Object.keys(n).length===0?null:n}function PE(t,n){return n.map(e=>e(t))}function CN(t){return!t.validate}function LE(t){return t.map(n=>CN(n)?n:e=>n.validate(e))}function VE(t){if(!t)return null;let n=t.filter(kE);return n.length==0?null:function(e){return FE(PE(e,n))}}function Hp(t){return t!=null?VE(LE(t)):null}function jE(t){if(!t)return null;let n=t.filter(kE);return n.length==0?null:function(e){let r=PE(e,n).map(OE);return so(r).pipe(te(FE))}}function Up(t){return t!=null?jE(LE(t)):null}function EE(t,n){return t===null?[n]:Array.isArray(t)?[...t,n]:[t,n]}function BE(t){return t._rawValidators}function HE(t){return t._rawAsyncValidators}function Pp(t){return t?Array.isArray(t)?t:[t]:[]}function Uc(t,n){return Array.isArray(t)?t.includes(n):t===n}function CE(t,n){let e=Pp(n);return Pp(t).forEach(i=>{Uc(e,i)||e.push(i)}),e}function wE(t,n){return Pp(n).filter(e=>!Uc(t,e))}var $c=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(n){this._rawValidators=n||[],this._composedValidatorFn=Hp(this._rawValidators)}_setAsyncValidators(n){this._rawAsyncValidators=n||[],this._composedAsyncValidatorFn=Up(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(n){this._onDestroyCallbacks.push(n)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(n=>n()),this._onDestroyCallbacks=[]}reset(n=void 0){this.control?.reset(n)}hasError(n,e){return this.control?this.control.hasError(n,e):!1}getError(n,e){return this.control?this.control.getError(n,e):null}},Xn=class extends $c{name;get formDirective(){return null}get path(){return null}},qr=class extends $c{_parent=null;name=null;valueAccessor=null},zc=class{_cd;constructor(n){this._cd=n}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var p9=(()=>{class t extends zc{constructor(e){super(e)}static \u0275fac=function(r){return new(r||t)(U(qr,2))};static \u0275dir=T({type:t,selectors:[["","formControlName",""],["","ngModel",""],["","formControl",""]],hostVars:14,hostBindings:function(r,i){r&2&&q("ng-untouched",i.isUntouched)("ng-touched",i.isTouched)("ng-pristine",i.isPristine)("ng-dirty",i.isDirty)("ng-valid",i.isValid)("ng-invalid",i.isInvalid)("ng-pending",i.isPending)},standalone:!1,features:[me]})}return t})(),m9=(()=>{class t extends zc{constructor(e){super(e)}static \u0275fac=function(r){return new(r||t)(U(Xn,10))};static \u0275dir=T({type:t,selectors:[["","formGroupName",""],["","formArrayName",""],["","ngModelGroup",""],["","formGroup",""],["","formArray",""],["form",3,"ngNoForm",""],["","ngForm",""]],hostVars:16,hostBindings:function(r,i){r&2&&q("ng-untouched",i.isUntouched)("ng-touched",i.isTouched)("ng-pristine",i.isPristine)("ng-dirty",i.isDirty)("ng-valid",i.isValid)("ng-invalid",i.isInvalid)("ng-pending",i.isPending)("ng-submitted",i.isSubmitted)},standalone:!1,features:[me]})}return t})();var Ts="VALID",jc="INVALID",Gi="PENDING",As="DISABLED",Jn=class{},Wc=class extends Jn{value;source;constructor(n,e){super(),this.value=n,this.source=e}},Rs=class extends Jn{pristine;source;constructor(n,e){super(),this.pristine=n,this.source=e}},ks=class extends Jn{touched;source;constructor(n,e){super(),this.touched=n,this.source=e}},qi=class extends Jn{status;source;constructor(n,e){super(),this.status=n,this.source=e}},Gc=class extends Jn{source;constructor(n){super(),this.source=n}},qc=class extends Jn{source;constructor(n){super(),this.source=n}};function UE(t){return(ed(t)?t.validators:t)||null}function wN(t){return Array.isArray(t)?Hp(t):t||null}function $E(t,n){return(ed(n)?n.asyncValidators:t)||null}function IN(t){return Array.isArray(t)?Up(t):t||null}function ed(t){return t!=null&&!Array.isArray(t)&&typeof t=="object"}function xN(t,n,e){let r=t.controls;if(!(n?Object.keys(r):r).length)throw new y(1e3,"");if(!r[e])throw new y(1001,"")}function MN(t,n,e){t._forEachChild((r,i)=>{if(e[i]===void 0)throw new y(-1002,"")})}var Yc=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(n,e){this._assignValidators(n),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(n){this._rawValidators=this._composedValidatorFn=n}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(n){this._rawAsyncValidators=this._composedAsyncValidatorFn=n}get parent(){return this._parent}get status(){return xt(this.statusReactive)}set status(n){xt(()=>this.statusReactive.set(n))}_status=Ht(()=>this.statusReactive());statusReactive=be(void 0);get valid(){return this.status===Ts}get invalid(){return this.status===jc}get pending(){return this.status===Gi}get disabled(){return this.status===As}get enabled(){return this.status!==As}errors;get pristine(){return xt(this.pristineReactive)}set pristine(n){xt(()=>this.pristineReactive.set(n))}_pristine=Ht(()=>this.pristineReactive());pristineReactive=be(!0);get dirty(){return!this.pristine}get touched(){return xt(this.touchedReactive)}set touched(n){xt(()=>this.touchedReactive.set(n))}_touched=Ht(()=>this.touchedReactive());touchedReactive=be(!1);get untouched(){return!this.touched}_events=new w;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(n){this._assignValidators(n)}setAsyncValidators(n){this._assignAsyncValidators(n)}addValidators(n){this.setValidators(CE(n,this._rawValidators))}addAsyncValidators(n){this.setAsyncValidators(CE(n,this._rawAsyncValidators))}removeValidators(n){this.setValidators(wE(n,this._rawValidators))}removeAsyncValidators(n){this.setAsyncValidators(wE(n,this._rawAsyncValidators))}hasValidator(n){return Uc(this._rawValidators,n)}hasAsyncValidator(n){return Uc(this._rawAsyncValidators,n)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(n={}){let e=this.touched===!1;this.touched=!0;let r=n.sourceControl??this;n.onlySelf||this._parent?.markAsTouched(W(D({},n),{sourceControl:r})),e&&n.emitEvent!==!1&&this._events.next(new ks(!0,r))}markAllAsDirty(n={}){this.markAsDirty({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(n))}markAllAsTouched(n={}){this.markAsTouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(n))}markAsUntouched(n={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let r=n.sourceControl??this;this._forEachChild(i=>{i.markAsUntouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:r})}),n.onlySelf||this._parent?._updateTouched(n,r),e&&n.emitEvent!==!1&&this._events.next(new ks(!1,r))}markAsDirty(n={}){let e=this.pristine===!0;this.pristine=!1;let r=n.sourceControl??this;n.onlySelf||this._parent?.markAsDirty(W(D({},n),{sourceControl:r})),e&&n.emitEvent!==!1&&this._events.next(new Rs(!1,r))}markAsPristine(n={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let r=n.sourceControl??this;this._forEachChild(i=>{i.markAsPristine({onlySelf:!0,emitEvent:n.emitEvent})}),n.onlySelf||this._parent?._updatePristine(n,r),e&&n.emitEvent!==!1&&this._events.next(new Rs(!0,r))}markAsPending(n={}){this.status=Gi;let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new qi(this.status,e)),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.markAsPending(W(D({},n),{sourceControl:e}))}disable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=As,this.errors=null,this._forEachChild(i=>{i.disable(W(D({},n),{onlySelf:!0}))}),this._updateValue();let r=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new Wc(this.value,r)),this._events.next(new qi(this.status,r)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(W(D({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(i=>i(!0))}enable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=Ts,this._forEachChild(r=>{r.enable(W(D({},n),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent}),this._updateAncestors(W(D({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(!1))}_updateAncestors(n,e){n.onlySelf||(this._parent?.updateValueAndValidity(n),n.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(n){this._parent=n}getRawValue(){return this.value}updateValueAndValidity(n={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let r=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===Ts||this.status===Gi)&&this._runAsyncValidator(r,n.emitEvent)}let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new Wc(this.value,e)),this._events.next(new qi(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.updateValueAndValidity(W(D({},n),{sourceControl:e}))}_updateTreeValidity(n={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(n)),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?As:Ts}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(n,e){if(this.asyncValidator){this.status=Gi,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:n!==!1};let r=OE(this.asyncValidator(this));this._asyncValidationSubscription=r.subscribe(i=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(i,{emitEvent:e,shouldHaveEmitted:n})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let n=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,n}return!1}setErrors(n,e={}){this.errors=n,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(n){let e=n;return e==null||(Array.isArray(e)||(e=e.split(".")),e.length===0)?null:e.reduce((r,i)=>r&&r._find(i),this)}getError(n,e){let r=e?this.get(e):this;return r?.errors?r.errors[n]:null}hasError(n,e){return!!this.getError(n,e)}get root(){let n=this;for(;n._parent;)n=n._parent;return n}_updateControlsErrors(n,e,r){this.status=this._calculateStatus(),n&&this.statusChanges.emit(this.status),(n||r)&&this._events.next(new qi(this.status,e)),this._parent&&this._parent._updateControlsErrors(n,e,r)}_initObservables(){this.valueChanges=new Y,this.statusChanges=new Y}_calculateStatus(){return this._allControlsDisabled()?As:this.errors?jc:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Gi)?Gi:this._anyControlsHaveStatus(jc)?jc:Ts}_anyControlsHaveStatus(n){return this._anyControls(e=>e.status===n)}_anyControlsDirty(){return this._anyControls(n=>n.dirty)}_anyControlsTouched(){return this._anyControls(n=>n.touched)}_updatePristine(n,e){let r=!this._anyControlsDirty(),i=this.pristine!==r;this.pristine=r,n.onlySelf||this._parent?._updatePristine(n,e),i&&this._events.next(new Rs(this.pristine,e))}_updateTouched(n={},e){this.touched=this._anyControlsTouched(),this._events.next(new ks(this.touched,e)),n.onlySelf||this._parent?._updateTouched(n,e)}_onDisabledChange=[];_registerOnCollectionChange(n){this._onCollectionChange=n}_setUpdateStrategy(n){ed(n)&&n.updateOn!=null&&(this._updateOn=n.updateOn)}_parentMarkedDirty(n){return!n&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(n){return null}_assignValidators(n){this._rawValidators=Array.isArray(n)?n.slice():n,this._composedValidatorFn=wN(this._rawValidators)}_assignAsyncValidators(n){this._rawAsyncValidators=Array.isArray(n)?n.slice():n,this._composedAsyncValidatorFn=IN(this._rawAsyncValidators)}},Zc=class extends Yc{constructor(n,e,r){super(UE(e),$E(r,e)),this.controls=n,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(n,e){return this.controls[n]?this.controls[n]:(this.controls[n]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(n,e,r={}){this.registerControl(n,e),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}removeControl(n,e={}){this.controls[n]&&this.controls[n]._registerOnCollectionChange(()=>{}),delete this.controls[n],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(n,e,r={}){this.controls[n]&&this.controls[n]._registerOnCollectionChange(()=>{}),delete this.controls[n],e&&this.registerControl(n,e),this.updateValueAndValidity({emitEvent:r.emitEvent}),this._onCollectionChange()}contains(n){return this.controls.hasOwnProperty(n)&&this.controls[n].enabled}setValue(n,e={}){MN(this,!0,n),Object.keys(n).forEach(r=>{xN(this,!0,r),this.controls[r].setValue(n[r],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)}patchValue(n,e={}){n!=null&&(Object.keys(n).forEach(r=>{let i=this.controls[r];i&&i.patchValue(n[r],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(n={},e={}){this._forEachChild((r,i)=>{r.reset(n?n[i]:null,W(D({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new qc(this))}getRawValue(){return this._reduceChildren({},(n,e,r)=>(n[r]=e.getRawValue(),n))}_syncPendingControls(){let n=this._reduceChildren(!1,(e,r)=>r._syncPendingControls()?!0:e);return n&&this.updateValueAndValidity({onlySelf:!0}),n}_forEachChild(n){Object.keys(this.controls).forEach(e=>{let r=this.controls[e];r&&n(r,e)})}_setUpControls(){this._forEachChild(n=>{n.setParent(this),n._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(n){for(let[e,r]of Object.entries(this.controls))if(this.contains(e)&&n(r))return!0;return!1}_reduceValue(){let n={};return this._reduceChildren(n,(e,r,i)=>((r.enabled||this.disabled)&&(e[i]=r.value),e))}_reduceChildren(n,e){let r=n;return this._forEachChild((i,o)=>{r=e(r,i,o)}),r}_allControlsDisabled(){for(let n of Object.keys(this.controls))if(this.controls[n].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(n){return this.controls.hasOwnProperty(n)?this.controls[n]:null}};var td=new g("",{factory:()=>$p}),$p="always";function SN(t,n){return[...n.path,t]}function Kc(t,n,e=$p){zp(t,n),n.valueAccessor.writeValue(t.value),(t.disabled||e==="always")&&n.valueAccessor.setDisabledState?.(t.disabled),AN(t,n),RN(t,n),NN(t,n),TN(t,n)}function IE(t,n,e=!0){let r=()=>{};n?.valueAccessor?.registerOnChange(r),n?.valueAccessor?.registerOnTouched(r),Xc(t,n),t&&(n._invokeOnDestroyCallbacks(),t._registerOnCollectionChange(()=>{}))}function Qc(t,n){t.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(n)})}function TN(t,n){if(n.valueAccessor.setDisabledState){let e=r=>{n.valueAccessor.setDisabledState(r)};t.registerOnDisabledChange(e),n._registerOnDestroy(()=>{t._unregisterOnDisabledChange(e)})}}function zp(t,n){let e=BE(t);n.validator!==null?t.setValidators(EE(e,n.validator)):typeof e=="function"&&t.setValidators([e]);let r=HE(t);n.asyncValidator!==null?t.setAsyncValidators(EE(r,n.asyncValidator)):typeof r=="function"&&t.setAsyncValidators([r]);let i=()=>t.updateValueAndValidity();Qc(n._rawValidators,i),Qc(n._rawAsyncValidators,i)}function Xc(t,n){let e=!1;if(t!==null){if(n.validator!==null){let i=BE(t);if(Array.isArray(i)&&i.length>0){let o=i.filter(s=>s!==n.validator);o.length!==i.length&&(e=!0,t.setValidators(o))}}if(n.asyncValidator!==null){let i=HE(t);if(Array.isArray(i)&&i.length>0){let o=i.filter(s=>s!==n.asyncValidator);o.length!==i.length&&(e=!0,t.setAsyncValidators(o))}}}let r=()=>{};return Qc(n._rawValidators,r),Qc(n._rawAsyncValidators,r),e}function AN(t,n){n.valueAccessor.registerOnChange(e=>{t._pendingValue=e,t._pendingChange=!0,t._pendingDirty=!0,t.updateOn==="change"&&zE(t,n)})}function NN(t,n){n.valueAccessor.registerOnTouched(()=>{t._pendingTouched=!0,t.updateOn==="blur"&&t._pendingChange&&zE(t,n),t.updateOn!=="submit"&&t.markAsTouched()})}function zE(t,n){t._pendingDirty&&t.markAsDirty(),t.setValue(t._pendingValue,{emitModelToViewChange:!1}),n.viewToModelUpdate(t._pendingValue),t._pendingChange=!1}function RN(t,n){let e=(r,i)=>{n.valueAccessor.writeValue(r),i&&n.viewToModelUpdate(r)};t.registerOnChange(e),n._registerOnDestroy(()=>{t._unregisterOnChange(e)})}function WE(t,n){t==null,zp(t,n)}function kN(t,n){return Xc(t,n)}function ON(t,n){if(!t.hasOwnProperty("model"))return!1;let e=t.model;return e.isFirstChange()?!0:!Object.is(n,e.currentValue)}function FN(t){return Object.getPrototypeOf(t.constructor)===AE}function GE(t,n){t._syncPendingControls(),n.forEach(e=>{let r=e.control;r.updateOn==="submit"&&r._pendingChange&&(e.viewToModelUpdate(r._pendingValue),r._pendingChange=!1)})}function PN(t,n){if(!n)return null;Array.isArray(n);let e,r,i;return n.forEach(o=>{o.constructor===NE?e=o:FN(o)?r=o:i=o}),i||r||e||null}function LN(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}var VN={provide:Xn,useExisting:vt(()=>Wp)},Ns=Promise.resolve(),Wp=(()=>{class t extends Xn{callSetDisabledState;get submitted(){return xt(this.submittedReactive)}_submitted=Ht(()=>this.submittedReactive());submittedReactive=be(!1);_directives=new Set;form;ngSubmit=new Y;options;constructor(e,r,i){super(),this.callSetDisabledState=i,this.form=new Zc({},Hp(e),Up(r))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){Ns.then(()=>{let r=this._findContainer(e.path);e.control=r.registerControl(e.name,e.control),Kc(e.control,e,this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){Ns.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){Ns.then(()=>{let r=this._findContainer(e.path),i=new Zc({});WE(i,e),r.registerControl(e.name,i),i.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){Ns.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,r){Ns.then(()=>{this.form.get(e.path).setValue(r)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),GE(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new Gc(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(r){return new(r||t)(U(Jc,10),U(Bp,10),U(td,8))};static \u0275dir=T({type:t,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(r,i){r&1&&ke("submit",function(s){return i.onSubmit(s)})("reset",function(){return i.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[je([VN]),me]})}return t})();function xE(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}function ME(t){return typeof t=="object"&&t!==null&&Object.keys(t).length===2&&"value"in t&&"disabled"in t}var qE=class extends Yc{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(n=null,e,r){super(UE(e),$E(r,e)),this._applyFormState(n),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),ed(e)&&(e.nonNullable||e.initialValueIsDefault)&&(ME(n)?this.defaultValue=n.value:this.defaultValue=n)}setValue(n,e={}){this.value=this._pendingValue=n,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(r=>r(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)}patchValue(n,e={}){this.setValue(n,e)}reset(n=this.defaultValue,e={}){this._applyFormState(n),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new qc(this))}_updateValue(){}_anyControls(n){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(n){this._onChange.push(n)}_unregisterOnChange(n){xE(this._onChange,n)}registerOnDisabledChange(n){this._onDisabledChange.push(n)}_unregisterOnDisabledChange(n){xE(this._onDisabledChange,n)}_forEachChild(n){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(n){ME(n)?(this.value=this._pendingValue=n.value,n.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=n}};var jN=t=>t instanceof qE;var BN={provide:qr,useExisting:vt(()=>HN)},SE=Promise.resolve(),HN=(()=>{class t extends qr{_changeDetectorRef;callSetDisabledState;control=new qE;static ngAcceptInputType_isDisabled;_registered=!1;viewModel;name="";isDisabled;model;options;update=new Y;constructor(e,r,i,o,s,a){super(),this._changeDetectorRef=s,this.callSetDisabledState=a,this._parent=e,this._setValidators(r),this._setAsyncValidators(i),this.valueAccessor=PN(this,o)}ngOnChanges(e){if(this._checkForErrors(),!this._registered||"name"in e){if(this._registered&&(this._checkName(),this.formDirective)){let r=e.name.previousValue;this.formDirective.removeControl({name:r,path:this._getPath(r)})}this._setUpControl()}"isDisabled"in e&&this._updateDisabled(e),ON(e,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){Kc(this.control,this,this.callSetDisabledState),this.control.updateValueAndValidity({emitEvent:!1})}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(e){SE.then(()=>{this.control.setValue(e,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(e){let r=e.isDisabled.currentValue,i=r!==0&&K(r);SE.then(()=>{i&&!this.control.disabled?this.control.disable():!i&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(e){return this._parent?SN(e,this._parent):[e]}static \u0275fac=function(r){return new(r||t)(U(Xn,9),U(Jc,10),U(Bp,10),U(Lp,10),U(pt,8),U(td,8))};static \u0275dir=T({type:t,selectors:[["","ngModel","",3,"formControlName","",3,"formControl",""]],inputs:{name:"name",isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"],options:[0,"ngModelOptions","options"]},outputs:{update:"ngModelChange"},exportAs:["ngModel"],standalone:!1,features:[je([BN]),me,ft]})}return t})();var v9=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["form",3,"ngNoForm","",3,"ngNativeValidate",""]],hostAttrs:["novalidate",""],standalone:!1})}return t})(),UN={provide:Lp,useExisting:vt(()=>$N),multi:!0},$N=(()=>{class t extends AE{writeValue(e){let r=e??"";this.setProperty("value",r)}registerOnChange(e){this.onChange=r=>{e(r==""?null:parseFloat(r))}}static \u0275fac=(()=>{let e;return function(i){return(e||(e=en(t)))(i||t)}})();static \u0275dir=T({type:t,selectors:[["input","type","number","formControlName",""],["input","type","number","formControl",""],["input","type","number","ngModel",""]],hostBindings:function(r,i){r&1&&ke("input",function(s){return i.onChange(s.target.value)})("blur",function(){return i.onTouched()})},standalone:!1,features:[je([UN]),me]})}return t})();var zN=(()=>{class t extends Xn{callSetDisabledState;get submitted(){return xt(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=Ht(()=>this._submittedReactive());_submittedReactive=be(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,r,i){super(),this.callSetDisabledState=i,this._setValidators(e),this._setAsyncValidators(r)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){this._checkFormPresent(),e.hasOwnProperty("form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(Xc(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let r=this.form.get(e.path);return Kc(r,e,this.callSetDisabledState),r.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),r}getControl(e){return this.form.get(e.path)}removeControl(e){IE(e.control||null,e,!1),LN(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,r){this.form.get(e.path).setValue(r)}onReset(){this.resetForm()}resetForm(e=void 0,r={}){this.form.reset(e,r),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,GE(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new Gc(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let r=e.control,i=this.form.get(e.path);r!==i&&(IE(r||null,e),jN(i)&&(Kc(i,e,this.callSetDisabledState),e.control=i))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let r=this.form.get(e.path);WE(r,e),r.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let r=this.form?.get(e.path);r&&kN(r,e)&&r.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){zp(this.form,this),this._oldForm&&Xc(this._oldForm,this)}_checkFormPresent(){this.form}static \u0275fac=function(r){return new(r||t)(U(Jc,10),U(Bp,10),U(td,8))};static \u0275dir=T({type:t,features:[me,ft]})}return t})();var WN={provide:Xn,useExisting:vt(()=>Gp)},Gp=(()=>{class t extends zN{form=null;ngSubmit=new Y;get control(){return this.form}static \u0275fac=(()=>{let e;return function(i){return(e||(e=en(t)))(i||t)}})();static \u0275dir=T({type:t,selectors:[["","formGroup",""]],hostBindings:function(r,i){r&1&&ke("submit",function(s){return i.onSubmit(s)})("reset",function(){return i.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[je([WN]),me]})}return t})();var GN=(()=>{class t{_validator=Hc;_onChange;_enabled;ngOnChanges(e){if(this.inputName in e){let r=this.normalizeInput(e[this.inputName].currentValue);this._enabled=this.enabled(r),this._validator=this._enabled?this.createValidator(r):Hc,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,features:[ft]})}return t})();var qN={provide:Jc,useExisting:vt(()=>YN),multi:!0};var YN=(()=>{class t extends GN{required;inputName="required";normalizeInput=K;createValidator=e=>RE;enabled(e){return e}static \u0275fac=(()=>{let e;return function(i){return(e||(e=en(t)))(i||t)}})();static \u0275dir=T({type:t,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(r,i){r&2&&Me("required",i._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[je([qN]),me]})}return t})();var ZN=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({})}return t})();var y9=(()=>{class t{static withConfig(e){return{ngModule:t,providers:[{provide:td,useValue:e.callSetDisabledState??$p}]}}static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({imports:[ZN]})}return t})();var YE=(()=>{class t{isErrorState(e,r){return!!(e&&e.invalid&&(e.touched||r&&r.submitted))}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var nd=class{_defaultMatcher;ngControl;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;constructor(n,e,r,i,o){this._defaultMatcher=n,this.ngControl=e,this._parentFormGroup=r,this._parentForm=i,this._stateChanges=o}updateErrorState(){let n=this.errorState,e=this._parentFormGroup||this._parentForm,r=this.matcher||this._defaultMatcher,i=this.ngControl?this.ngControl.control:null,o=r?.isErrorState(i,e)??!1;o!==n&&(this.errorState=o,this._stateChanges.next())}};var ZE=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({imports:[ge]})}return t})();var qp=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({imports:[Ec,ZE,xc,ge]})}return t})();var KN=["trigger"],QN=["panel"],XN=[[["mat-select-trigger"]],"*"],JN=["mat-select-trigger","*"];function eR(t,n){if(t&1&&(G(0,"span",4),Bt(1),J()),t&2){let e=De();$(),Vr(e.placeholder)}}function tR(t,n){t&1&&z(0)}function nR(t,n){if(t&1&&(G(0,"span",11),Bt(1),J()),t&2){let e=De(2);$(),Vr(e.triggerValue)}}function rR(t,n){if(t&1&&(G(0,"span",5),he(1,tR,1,0)(2,nR,2,1,"span",11),J()),t&2){let e=De();$(),pe(e.customTrigger?1:2)}}function iR(t,n){if(t&1){let e=Zo();G(0,"div",12,1),ke("keydown",function(i){mi(e);let o=De();return gi(o._handleKeydown(i))}),z(2,1),J()}if(t&2){let e=De();Lr(e.panelClass),q("mat-select-panel-animations-enabled",!e._animationsDisabled)("mat-primary",(e._parentFormField==null?null:e._parentFormField.color)==="primary")("mat-accent",(e._parentFormField==null?null:e._parentFormField.color)==="accent")("mat-warn",(e._parentFormField==null?null:e._parentFormField.color)==="warn")("mat-undefined",!(e._parentFormField!=null&&e._parentFormField.color)),Me("id",e.id+"-panel")("aria-multiselectable",e.multiple)("aria-label",e.ariaLabel||null)("aria-labelledby",e._getPanelAriaLabelledby())}}var oR=new g("mat-select-scroll-strategy",{providedIn:"root",factory:()=>{let t=f(B);return()=>Is(t)}}),sR=new g("MAT_SELECT_CONFIG"),aR=new g("MatSelectTrigger"),Yp=class{source;value;constructor(n,e){this.source=n,this.value=e}},oY=(()=>{class t{_viewportRuler=f(Qn);_changeDetectorRef=f(pt);_elementRef=f(H);_dir=f(Zn,{optional:!0});_idGenerator=f(Xe);_renderer=f(We);_parentFormField=f(yc,{optional:!0});ngControl=f(qr,{self:!0,optional:!0});_liveAnnouncer=f(vs);_defaultOptions=f(sR,{optional:!0});_animationsDisabled=Je();_popoverLocation;_initialized=new w;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"}];_scrollOptionIntoView(e){let r=this.options.toArray()[e];if(r){let i=this.panel.nativeElement,o=tE(e,this.options,this.optionGroups),s=r._getHostElement();e===0&&o===1?i.scrollTop=0:i.scrollTop=nE(s.offsetTop,s.offsetHeight,i.scrollTop,i.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new Yp(this,e)}_scrollStrategyFactory=f(oR);_panelOpen=!1;_compareWith=(e,r)=>e===r;_uid=this._idGenerator.getId("mat-select-");_triggerAriaLabelledBy=null;_previousControl;_destroy=new w;_errorStateTracker;stateChanges=new w;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId("mat-select-value-");_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||"";get focused(){return this._focused||this._panelOpen}_focused=!1;controlType="mat-select";trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=be(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(Bc.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel="";ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<"u"?this._defaultOptions.panelWidth:"auto";canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=Dd(()=>{let e=this.options;return e?e.changes.pipe(dn(e),hr(()=>fr(...e.map(r=>r.onSelectionChange)))):this._initialized.pipe(hr(()=>this.optionSelectionChanges))});openedChange=new Y;_openedStream=this.openedChange.pipe(xe(e=>e),te(()=>{}));_closedStream=this.openedChange.pipe(xe(e=>!e),te(()=>{}));selectionChange=new Y;valueChange=new Y;constructor(){let e=f(YE),r=f(Wp,{optional:!0}),i=f(Gp,{optional:!0}),o=f(new ki("tabindex"),{optional:!0}),s=f(xs,{optional:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new nd(e,this.ngControl,i,r,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=o==null?0:parseInt(o)||0,this._popoverLocation=s?.usePopover===!1?null:"inline",this.id=this.id}ngOnInit(){this._selectionModel=new Ds(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(Fe(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(Fe(this._destroy)).subscribe(e=>{e.added.forEach(r=>r.select()),e.removed.forEach(r=>r.deselect())}),this.options.changes.pipe(dn(null),Fe(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),r=this.ngControl;if(e!==this._triggerAriaLabelledBy){let i=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?i.setAttribute("aria-labelledby",e):i.removeAttribute("aria-labelledby")}r&&(this._previousControl!==r.control&&(this._previousControl!==void 0&&r.disabled!==null&&r.disabled!==this.disabled&&(this.disabled=r.disabled),this._previousControl=r.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete(),this._clearFromModal()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._applyModalPanelOwnership(),this._panelOpen=!0,this._overlayDir.positionChange.pipe(cn(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}_trackedModal=null;_applyModalPanelOwnership(){let e=this._elementRef.nativeElement.closest('body > .cdk-overlay-container [aria-modal="true"]');if(!e)return;let r=`${this.id}-panel`;this._trackedModal&&mc(this._trackedModal,"aria-owns",r),hp(e,"aria-owns",r),this._trackedModal=e}_clearFromModal(){if(!this._trackedModal)return;let e=`${this.id}-panel`;mc(this._trackedModal,"aria-owns",e),this._trackedModal=null}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?"rtl":"ltr"),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{r(),clearTimeout(i),this._cleanupDetach=void 0};let e=this.panel.nativeElement,r=this._renderer.listen(e,"animationend",o=>{o.animationName==="_mat-select-exit"&&(this._cleanupDetach?.(),this._detachOverlay())}),i=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add("mat-select-panel-exit")}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return"";if(this._multiple){let e=this._selectionModel.selected.map(r=>r.viewValue);return this._isRtl()&&e.reverse(),e.join(", ")}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value==="rtl":!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let r=e.keyCode,i=r===40||r===38||r===37||r===39,o=r===13||r===32,s=this._keyManager;if(!s.isTyping()&&o&&!sn(e)||(this.multiple||e.altKey)&&i)e.preventDefault(),this.open();else if(!this.multiple){let a=this.selected;s.onKeydown(e);let l=this.selected;l&&a!==l&&this._liveAnnouncer.announce(l.viewValue,1e4)}}_handleOpenKeydown(e){let r=this._keyManager,i=e.keyCode,o=i===40||i===38,s=r.isTyping();if(o&&e.altKey)e.preventDefault(),this.close();else if(!s&&(i===13||i===32)&&r.activeItem&&!sn(e))e.preventDefault(),r.activeItem._selectViaInteraction();else if(!s&&this._multiple&&i===65&&e.ctrlKey){e.preventDefault();let a=this.options.some(l=>!l.disabled&&!l.selected);this.options.forEach(l=>{l.disabled||(a?l.select():l.deselect())})}else{let a=r.activeItemIndex;r.onKeydown(e),this._multiple&&o&&e.shiftKey&&r.activeItem&&r.activeItemIndex!==a&&r.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!sn(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(r=>r.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)Array.isArray(e),e.forEach(r=>this._selectOptionByValue(r)),this._sortValues();else{let r=this._selectOptionByValue(e);r?this._keyManager.updateActiveItem(r):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let r=this.options.find(i=>{if(this._selectionModel.isSelected(i))return!1;try{return(i.value!=null||this.canSelectNullableOptions)&&this._compareWith(i.value,e)}catch{return!1}});return r&&this._selectionModel.select(r),r}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth==="auto"?(e instanceof Wi?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?"":this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new ys(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?"rtl":"ltr").withHomeAndEnd().withPageUpDown().withAllowedModifierKeys(["shiftKey"]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=fr(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(Fe(e)).subscribe(r=>{this._onSelect(r.source,r.isUserInput),r.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),fr(...this.options.map(r=>r._stateChanges)).pipe(Fe(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,r){let i=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(i!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),r&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),r&&this.focus())),i!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((r,i)=>this.sortComparator?this.sortComparator(r,i,e):e.indexOf(r)-e.indexOf(i)),this.stateChanges.next()}}_propagateChanges(e){let r;this.multiple?r=this.selected.map(i=>i.value):r=this.selected?this.selected.value:e,this._value=r,this.valueChange.emit(r),this._onChange(r),this.selectionChange.emit(this._getChangeEvent(r)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let r=0;r<this.options.length;r++)if(!this.options.get(r).disabled){e=r;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,r=e?e+" ":"";return this.ariaLabelledby?r+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||"";return this.ariaLabelledby&&(e+=" "+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let r=this._elementRef.nativeElement;e.length?r.setAttribute("aria-describedby",e.join(" ")):r.removeAttribute("aria-describedby")}onContainerClick(e){let r=Be(e);r&&(r.tagName==="MAT-OPTION"||r.classList.contains("cdk-overlay-backdrop")||r.closest(".mat-mdc-select-panel"))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["mat-select"]],contentQueries:function(r,i,o){if(r&1&&Ai(o,aR,5)(o,xc,5)(o,Sp,5),r&2){let s;ie(s=oe())&&(i.customTrigger=s.first),ie(s=oe())&&(i.options=s),ie(s=oe())&&(i.optionGroups=s)}},viewQuery:function(r,i){if(r&1&&It(KN,5)(QN,5)(Vc,5),r&2){let o;ie(o=oe())&&(i.trigger=o.first),ie(o=oe())&&(i.panel=o.first),ie(o=oe())&&(i._overlayDir=o.first)}},hostAttrs:["role","combobox","aria-haspopup","listbox",1,"mat-mdc-select"],hostVars:21,hostBindings:function(r,i){r&1&&ke("keydown",function(s){return i._handleKeydown(s)})("focus",function(){return i._onFocus()})("blur",function(){return i._onBlur()}),r&2&&(Me("id",i.id)("tabindex",i.disabled?-1:i.tabIndex)("aria-controls",i.panelOpen?i.id+"-panel":null)("aria-expanded",i.panelOpen)("aria-label",i.ariaLabel||null)("aria-required",i.required.toString())("aria-disabled",i.disabled.toString())("aria-invalid",i.errorState)("aria-activedescendant",i._getAriaActiveDescendant()),q("mat-mdc-select-disabled",i.disabled)("mat-mdc-select-invalid",i.errorState)("mat-mdc-select-required",i.required)("mat-mdc-select-empty",i.empty)("mat-mdc-select-multiple",i.multiple)("mat-select-open",i.panelOpen))},inputs:{userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],panelClass:"panelClass",disabled:[2,"disabled","disabled",K],disableRipple:[2,"disableRipple","disableRipple",K],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:Oi(e)],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",K],placeholder:"placeholder",required:[2,"required","required",K],multiple:[2,"multiple","multiple",K],disableOptionCentering:[2,"disableOptionCentering","disableOptionCentering",K],compareWith:"compareWith",value:"value",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],errorStateMatcher:"errorStateMatcher",typeaheadDebounceInterval:[2,"typeaheadDebounceInterval","typeaheadDebounceInterval",Oi],sortComparator:"sortComparator",id:"id",panelWidth:"panelWidth",canSelectNullableOptions:[2,"canSelectNullableOptions","canSelectNullableOptions",K]},outputs:{openedChange:"openedChange",_openedStream:"opened",_closedStream:"closed",selectionChange:"selectionChange",valueChange:"valueChange"},exportAs:["matSelect"],features:[je([{provide:vc,useExisting:t},{provide:Mp,useExisting:t}]),ft],ngContentSelectors:JN,decls:11,vars:10,consts:[["fallbackOverlayOrigin","cdkOverlayOrigin","trigger",""],["panel",""],["cdk-overlay-origin","",1,"mat-mdc-select-trigger",3,"click"],[1,"mat-mdc-select-value"],[1,"mat-mdc-select-placeholder","mat-mdc-select-min-line"],[1,"mat-mdc-select-value-text"],[1,"mat-mdc-select-arrow-wrapper"],[1,"mat-mdc-select-arrow"],["viewBox","0 0 24 24","width","24px","height","24px","focusable","false","aria-hidden","true"],["d","M7 10l5 5 5-5z"],["cdk-connected-overlay","","cdkConnectedOverlayHasBackdrop","","cdkConnectedOverlayBackdropClass","cdk-overlay-transparent-backdrop",3,"detach","backdropClick","overlayKeydown","cdkConnectedOverlayDisableClose","cdkConnectedOverlayPanelClass","cdkConnectedOverlayScrollStrategy","cdkConnectedOverlayOrigin","cdkConnectedOverlayPositions","cdkConnectedOverlayWidth","cdkConnectedOverlayFlexibleDimensions","cdkConnectedOverlayUsePopover"],[1,"mat-mdc-select-min-line"],["role","listbox","tabindex","-1",1,"mat-mdc-select-panel","mdc-menu-surface","mdc-menu-surface--open",3,"keydown"]],template:function(r,i){if(r&1&&(Oe(XN),G(0,"div",2,0),ke("click",function(){return i.open()}),G(3,"div",3),he(4,eR,2,1,"span",4)(5,rR,3,1,"span",5),J(),G(6,"div",6)(7,"div",7),Ba(),G(8,"svg",8),Qe(9,"path",9),J()()()(),nn(10,iR,3,16,"ng-template",10),ke("detach",function(){return i.close()})("backdropClick",function(){return i.close()})("overlayKeydown",function(s){return i._handleOverlayKeydown(s)})),r&2){let o=Ni(1);$(3),Me("id",i._valueId),$(),pe(i.empty?4:5),$(6),nt("cdkConnectedOverlayDisableClose",!0)("cdkConnectedOverlayPanelClass",i._overlayPanelClass)("cdkConnectedOverlayScrollStrategy",i._scrollStrategy)("cdkConnectedOverlayOrigin",i._preferredOverlayOrigin||o)("cdkConnectedOverlayPositions",i._positions)("cdkConnectedOverlayWidth",i._overlayWidth)("cdkConnectedOverlayFlexibleDimensions",!0)("cdkConnectedOverlayUsePopover",i._popoverLocation)}},dependencies:[Wi,Vc],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--mat-select-enabled-trigger-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-select-trigger-text-font, var(--mat-sys-body-large-font));
  line-height: var(--mat-select-trigger-text-line-height, var(--mat-sys-body-large-line-height));
  font-size: var(--mat-select-trigger-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-select-trigger-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-select-trigger-text-tracking, var(--mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--mat-select-invalid-arrow-color, var(--mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--mat-select-enabled-arrow-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--mat-select-focused-arrow-color, var(--mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--mat-select-disabled-arrow-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--mat-select-panel-background-color, var(--mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--mat-select-placeholder-text-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2,changeDetection:0})}return t})();var sY=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({imports:[Ss,qp,ge,Es,OD,qp]})}return t})();var KE=class t{constructor(n){this.http=n}apiUrl="/api/bookings";getBookings(){return this.http.get(this.apiUrl)}getBooking(n){return this.http.get(`${this.apiUrl}/${n}`)}createBooking(n){return this.http.post(this.apiUrl,n)}updateBooking(n,e){return this.http.put(`${this.apiUrl}/${n}`,e)}deleteBooking(n){return this.http.delete(`${this.apiUrl}/${n}`)}uploadDocuments(n,e){return this.http.post(`${this.apiUrl}/${n}/documents`,e)}getFilter(){return this.http.get("/api/filter")}setFilter(n,e){return this.http.post("/api/filter",{year:n,month:e})}static \u0275fac=function(e){return new(e||t)(E(Yn))};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})};function lR(t,n){if(t&1){let e=Zo();G(0,"div",1)(1,"button",2),ke("click",function(){mi(e);let i=De();return gi(i.action())}),Bt(2),J()()}if(t&2){let e=De();$(2),Wn(" ",e.data.action," ")}}var cR=["label"];function dR(t,n){}var uR=Math.pow(2,31)-1,Os=class{_overlayRef;instance;containerInstance;_afterDismissed=new w;_afterOpened=new w;_onAction=new w;_durationTimeoutId;_dismissedByAction=!1;constructor(n,e){this._overlayRef=e,this.containerInstance=n,n._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(n){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(n,uR))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}},QE=new g("MatSnackBarData"),Yi=class{politeness="polite";announcementMessage="";viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition="center";verticalPosition="bottom"},fR=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["","matSnackBarLabel",""]],hostAttrs:[1,"mat-mdc-snack-bar-label","mdc-snackbar__label"]})}return t})(),hR=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["","matSnackBarActions",""]],hostAttrs:[1,"mat-mdc-snack-bar-actions","mdc-snackbar__actions"]})}return t})(),pR=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275dir=T({type:t,selectors:[["","matSnackBarAction",""]],hostAttrs:[1,"mat-mdc-snack-bar-action","mdc-snackbar__action"]})}return t})(),XE=(()=>{class t{snackBarRef=f(Os);data=f(QE);constructor(){}action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["simple-snack-bar"]],hostAttrs:[1,"mat-mdc-simple-snack-bar"],exportAs:["matSnackBar"],decls:3,vars:2,consts:[["matSnackBarLabel",""],["matSnackBarActions",""],["matButton","","matSnackBarAction","",3,"click"]],template:function(r,i){r&1&&(G(0,"div",0),Bt(1),J(),he(2,lR,3,1,"div",1)),r&2&&($(),Wn(" ",i.data.message,`
`),$(),pe(i.hasAction?2:-1))},dependencies:[GD,fR,hR,pR],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2,changeDetection:0})}return t})(),Zp="_mat-snack-bar-enter",Kp="_mat-snack-bar-exit",mR=(()=>{class t extends zi{_ngZone=f(A);_elementRef=f(H);_changeDetectorRef=f(pt);_platform=f(fe);_animationsDisabled=Je();snackBarConfig=f(Yi);_document=f(S);_trackedModals=new Set;_enterFallback;_exitFallback;_injector=f(B);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new w;_onExit=new w;_onEnter=new w;_animationState="void";_live;_label;_role;_liveElementId=f(Xe).getId("mat-snack-bar-container-live-");constructor(){super();let e=this.snackBarConfig;e.politeness==="assertive"&&!e.announcementMessage?this._live="assertive":e.politeness==="off"?this._live="off":this._live="polite",this._platform.FIREFOX&&(this._live==="polite"&&(this._role="status"),this._live==="assertive"&&(this._role="alert"))}attachComponentPortal(e){this._assertNotAttached();let r=this._portalOutlet.attachComponentPortal(e);return this._afterPortalAttached(),r}attachTemplatePortal(e){this._assertNotAttached();let r=this._portalOutlet.attachTemplatePortal(e);return this._afterPortalAttached(),r}attachDomPortal=e=>{this._assertNotAttached();let r=this._portalOutlet.attachDomPortal(e);return this._afterPortalAttached(),r};onAnimationEnd(e){e===Kp?this._completeExit():e===Zp&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState="visible",this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?tn(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Zp)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-snack-bar-fallback-visible"),this.onAnimationEnd(Zp)},200)))}exit(){return this._destroyed?$e(void 0):(this._ngZone.run(()=>{this._animationState="hidden",this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute("mat-exit",""),clearTimeout(this._announceTimeoutId),this._animationsDisabled?tn(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Kp)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(Kp),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let e=this._elementRef.nativeElement,r=this.snackBarConfig.panelClass;r&&(Array.isArray(r)?r.forEach(s=>e.classList.add(s)):e.classList.add(r)),this._exposeToModals();let i=this._label.nativeElement,o="mdc-snackbar__label";i.classList.toggle(o,!i.querySelector(`.${o}`))}_exposeToModals(){let e=this._liveElementId,r=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let i=0;i<r.length;i++){let o=r[i],s=o.getAttribute("aria-owns");this._trackedModals.add(o),s?s.indexOf(e)===-1&&o.setAttribute("aria-owns",s+" "+e):o.setAttribute("aria-owns",e)}}_clearFromModals(){this._trackedModals.forEach(e=>{let r=e.getAttribute("aria-owns");if(r){let i=r.replace(this._liveElementId,"").trim();i.length>0?e.setAttribute("aria-owns",i):e.removeAttribute("aria-owns")}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let e=this._elementRef.nativeElement,r=e.querySelector("[aria-hidden]"),i=e.querySelector("[aria-live]");if(r&&i){let o=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&r.contains(document.activeElement)&&(o=document.activeElement),r.removeAttribute("aria-hidden"),i.appendChild(r),o?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static \u0275fac=function(r){return new(r||t)};static \u0275cmp=X({type:t,selectors:[["mat-snack-bar-container"]],viewQuery:function(r,i){if(r&1&&It(Np,7)(cR,7),r&2){let o;ie(o=oe())&&(i._portalOutlet=o.first),ie(o=oe())&&(i._label=o.first)}},hostAttrs:[1,"mdc-snackbar","mat-mdc-snack-bar-container"],hostVars:6,hostBindings:function(r,i){r&1&&ke("animationend",function(s){return i.onAnimationEnd(s.animationName)})("animationcancel",function(s){return i.onAnimationEnd(s.animationName)}),r&2&&q("mat-snack-bar-container-enter",i._animationState==="visible")("mat-snack-bar-container-exit",i._animationState==="hidden")("mat-snack-bar-container-animations-enabled",!i._animationsDisabled)},features:[me],decls:6,vars:3,consts:[["label",""],[1,"mdc-snackbar__surface","mat-mdc-snackbar-surface"],[1,"mat-mdc-snack-bar-label"],["aria-hidden","true"],["cdkPortalOutlet",""]],template:function(r,i){r&1&&(G(0,"div",1)(1,"div",2,0)(3,"div",3),nn(4,dR,0,0,"ng-template",4),J(),Qe(5,"div"),J()()),r&2&&($(5),Me("aria-live",i._live)("role",i._role)("id",i._liveElementId))},dependencies:[Np],styles:[`@keyframes _mat-snack-bar-enter {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes _mat-snack-bar-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-snack-bar-container {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  margin: 8px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snack-bar-container {
  width: 100vw;
}

.mat-snack-bar-container-animations-enabled {
  opacity: 0;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-fallback-visible {
  opacity: 1;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-enter {
  animation: _mat-snack-bar-enter 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-exit {
  animation: _mat-snack-bar-exit 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}

.mat-mdc-snackbar-surface {
  box-shadow: 0px 3px 5px -1px rgba(0, 0, 0, 0.2), 0px 6px 10px 0px rgba(0, 0, 0, 0.14), 0px 1px 18px 0px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 8px;
}
[dir=rtl] .mat-mdc-snackbar-surface {
  padding-right: 0;
  padding-left: 8px;
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  min-width: 344px;
  max-width: 672px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snackbar-surface {
  width: 100%;
  min-width: 0;
}
@media (forced-colors: active) {
  .mat-mdc-snackbar-surface {
    outline: solid 1px;
  }
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  color: var(--mat-snack-bar-supporting-text-color, var(--mat-sys-inverse-on-surface));
  border-radius: var(--mat-snack-bar-container-shape, var(--mat-sys-corner-extra-small));
  background-color: var(--mat-snack-bar-container-color, var(--mat-sys-inverse-surface));
}

.mdc-snackbar__label {
  width: 100%;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  padding: 14px 8px 14px 16px;
}
[dir=rtl] .mdc-snackbar__label {
  padding-left: 8px;
  padding-right: 16px;
}
.mat-mdc-snack-bar-container .mdc-snackbar__label {
  font-family: var(--mat-snack-bar-supporting-text-font, var(--mat-sys-body-medium-font));
  font-size: var(--mat-snack-bar-supporting-text-size, var(--mat-sys-body-medium-size));
  font-weight: var(--mat-snack-bar-supporting-text-weight, var(--mat-sys-body-medium-weight));
  line-height: var(--mat-snack-bar-supporting-text-line-height, var(--mat-sys-body-medium-line-height));
}

.mat-mdc-snack-bar-actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
}

.mat-mdc-snack-bar-handset,
.mat-mdc-snack-bar-container,
.mat-mdc-snack-bar-label {
  flex: 1 1 auto;
}

.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled).mat-unthemed {
  color: var(--mat-snack-bar-button-color, var(--mat-sys-inverse-primary));
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) {
  --mat-button-text-state-layer-color: currentColor;
  --mat-button-text-ripple-color: currentColor;
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) .mat-ripple-element {
  opacity: 0.1;
}
`],encapsulation:2})}return t})(),gR=new g("mat-snack-bar-default-options",{providedIn:"root",factory:()=>new Yi}),vR=(()=>{class t{_live=f(vs);_injector=f(B);_breakpointObserver=f(gs);_parentSnackBar=f(t,{optional:!0,skipSelf:!0});_defaultConfig=f(gR);_animationsDisabled=Je();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=XE;snackBarContainerComponent=mR;handsetCssClass="mat-mdc-snack-bar-handset";get _openedSnackBarRef(){let e=this._parentSnackBar;return e?e._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(e){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=e:this._snackBarRefAtThisLevel=e}constructor(){}openFromComponent(e,r){return this._attach(e,r)}openFromTemplate(e,r){return this._attach(e,r)}open(e,r="",i){let o=D(D({},this._defaultConfig),i);return o.data={message:e,action:r},o.announcementMessage===e&&(o.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,o)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(e,r){let i=r&&r.viewContainerRef&&r.viewContainerRef.injector,o=B.create({parent:i||this._injector,providers:[{provide:Yi,useValue:r}]}),s=new $i(this.snackBarContainerComponent,r.viewContainerRef,o),a=e.attach(s);return a.instance.snackBarConfig=r,a.instance}_attach(e,r){let i=D(D(D({},new Yi),this._defaultConfig),r),o=this._createOverlay(i),s=this._attachSnackBarContainer(o,i),a=new Os(s,o);if(e instanceof tt){let l=new zr(e,null,{$implicit:i.data,snackBarRef:a});a.instance=s.attachTemplatePortal(l)}else{let l=this._createInjector(i,a),c=new $i(e,void 0,l),d=s.attachComponentPortal(c);a.instance=d.instance}return this._breakpointObserver.observe(yD.HandsetPortrait).pipe(Fe(o.detachments())).subscribe(l=>{o.overlayElement.classList.toggle(this.handsetCssClass,l.matches)}),i.announcementMessage&&s._onAnnounce.subscribe(()=>{this._live.announce(i.announcementMessage,i.politeness)}),this._animateSnackBar(a,i),this._openedSnackBarRef=a,this._openedSnackBarRef}_animateSnackBar(e,r){e.afterDismissed().subscribe(()=>{this._openedSnackBarRef==e&&(this._openedSnackBarRef=null),r.announcementMessage&&this._live.clear()}),r.duration&&r.duration>0&&e.afterOpened().subscribe(()=>e._dismissAfter(r.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{e.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):e.containerInstance.enter()}_createOverlay(e){let r=new Gr;r.direction=e.direction;let i=Lc(this._injector),o=e.direction==="rtl",s=e.horizontalPosition==="left"||e.horizontalPosition==="start"&&!o||e.horizontalPosition==="end"&&o,a=!s&&e.horizontalPosition!=="center";return s?i.left("0"):a?i.right("0"):i.centerHorizontally(),e.verticalPosition==="top"?i.top("0"):i.bottom("0"),r.positionStrategy=i,r.disableAnimations=this._animationsDisabled,Ms(this._injector,r)}_createInjector(e,r){let i=e&&e.viewContainerRef&&e.viewContainerRef.injector;return B.create({parent:i||this._injector,providers:[{provide:Os,useValue:r},{provide:QE,useValue:e.data}]})}static \u0275fac=function(r){return new(r||t)};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var MY=(()=>{class t{static \u0275fac=function(r){return new(r||t)};static \u0275mod=F({type:t});static \u0275inj=R({providers:[vR],imports:[Ss,Tc,qD,XE,ge]})}return t})();var JE=class t{http;constructor(n){this.http=n}getDocuments(){return this.http.get("/api/inbox")}upload(n){let e=new FormData;for(let r of n)e.append("documents[]",r,r.name);return this.http.post("/api/inbox",e)}assign(n,e){return this.http.put(`/api/documents/${n}`,{booking:e})}delete(n){return this.http.delete(`/api/documents/${n}`)}url(n){return`/api/documents/${n}`}static \u0275fac=function(e){return new(e||t)(E(Yn))};static \u0275prov=v({token:t,factory:t.\u0275fac,providedIn:"root"})};export{D as a,W as b,rC as c,ee as d,pC as e,V as f,w as g,lr as h,cr as i,gt as j,$e as k,bd as l,Mm as m,io as n,te as o,_d as p,ur as q,oo as r,ni as s,Dd as t,xe as u,ao as v,Ed as w,cn as x,ri as y,FC as z,PC as A,dn as B,hr as C,Fe as D,Tn as E,y as F,fn as G,vt as H,v as I,R as J,BC as K,g as L,E as M,f as N,li as O,Jm as P,Ce as Q,di as R,mi as S,gi as T,Ba as U,Cg as V,B as W,S as X,dt as Y,Mr as Z,Y as _,A as $,jn as aa,be as ba,Sr as ca,ft as da,en as ea,If as fa,H as ga,Nr as ha,Bo as ia,Lv as ja,Kv as ka,NI as la,$ as ma,$n as na,tn as oa,tt as pa,Pe as qa,We as ra,U as sa,Zx as ta,ht as ua,Yy as va,Zy as wa,X as xa,F as ya,T as za,me as Aa,nn as Ba,Jy as Ca,eb as Da,zn as Ea,Ti as Fa,z0 as Ga,rb as Ha,Et as Ia,Me as Ja,he as Ka,pe as La,q0 as Ma,Y0 as Na,Z0 as Oa,nt as Pa,G as Qa,J as Ra,Qe as Sa,Ct as Ta,wt as Ua,rt as Va,ab as Wa,Zo as Xa,Pr as Ya,ke as Za,cb as _a,De as $a,Oe as ab,z as bb,Ai as cb,It as db,ie as eb,oe as fb,Ni as gb,hh as hb,q as ib,Lr as jb,Bt as kb,Vr as lb,Wn as mb,bb as nb,_b as ob,Db as pb,AM as qb,Eb as rb,NM as sb,je as tb,FM as ub,PM as vb,LM as wb,VM as xb,BM as yb,UM as zb,$M as Ab,gh as Bb,zM as Cb,xt as Db,Ht as Eb,qM as Fb,ki as Gb,yz as Hb,pt as Ib,K as Jb,Oi as Kb,_z as Lb,yS as Mb,Fi as Nb,Zb as Ob,Bl as Pb,ES as Qb,$S as Rb,m_ as Sb,zS as Tb,Lh as Ub,GS as Vb,YS as Wb,ZS as Xb,Vh as Yb,L8 as Zb,qh as _b,uT as $b,yT as ac,V_ as bc,Yn as cc,BT as dc,XW as ec,Lp as fc,NE as gc,Jc as hc,Bc as ic,Xn as jc,qr as kc,p9 as lc,m9 as mc,Wp as nc,HN as oc,v9 as pc,$N as qc,Gp as rc,YN as sc,y9 as tc,Zn as uc,ge as vc,h3 as wc,p3 as xc,m3 as yc,g3 as zc,v3 as Ac,ZT as Bc,fe as Cc,G_ as Dc,on as Ec,sp as Fc,St as Gc,ms as Hc,dc as Ic,tA as Jc,sn as Kc,dD as Lc,Xe as Mc,n4 as Nc,pD as Oc,p4 as Pc,iA as Qc,Je as Rc,gp as Sc,SA as Tc,vp as Uc,TA as Vc,vc as Wc,yc as Xc,RD as Yc,kD as Zc,OD as _c,YE as $c,nd as ad,jD as bd,_c as cd,HA as dd,Ec as ed,GD as fd,q5 as gd,qD as hd,hq as id,pq as jd,Ds as kd,oN as ld,Mc as md,Es as nd,Tp as od,$i as pd,zr as qd,Np as rd,Tc as sd,Is as td,Fp as ud,Ms as vd,Ss as wd,eE as xd,xc as yd,oY as zd,sY as Ad,KE as Bd,vR as Cd,MY as Dd,JE as Ed};
