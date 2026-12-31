function t(t,e,s,i){var a,o=arguments.length,r=o<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,s):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,s,i);else for(var n=t.length-1;n>=0;n--)(a=t[n])&&(r=(o<3?a(r):o>3?a(e,s,r):a(e,s))||r);return o>3&&r&&Object.defineProperty(e,s,r),r}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,s=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),a=new WeakMap;let o=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(s&&void 0===t){const s=void 0!==e&&1===e.length;s&&(t=a.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&a.set(e,t))}return t}toString(){return this.cssText}};const r=t=>new o("string"==typeof t?t:t+"",void 0,i),n=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new o(s,t,i)},l=s?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r(e)})(t):t,{is:d,defineProperty:c,getOwnPropertyDescriptor:h,getOwnPropertyNames:p,getOwnPropertySymbols:u,getPrototypeOf:m}=Object,g=globalThis,f=g.trustedTypes,b=f?f.emptyScript:"",y=g.reactiveElementPolyfillSupport,v=(t,e)=>t,_={toAttribute(t,e){switch(e){case Boolean:t=t?b:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},x=(t,e)=>!d(t,e),$={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:x};Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&c(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:a}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const o=i?.call(this);a?.call(this,e),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const t=m(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const t=this.properties,e=[...p(t),...u(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(l(t))}else void 0!==t&&e.push(l(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,i)=>{if(s)t.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const s of i){const i=document.createElement("style"),a=e.litNonce;void 0!==a&&i.setAttribute("nonce",a),i.textContent=s.cssText,t.appendChild(i)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const a=(void 0!==s.converter?.toAttribute?s.converter:_).toAttribute(e,s.type);this._$Em=t,null==a?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:_;this._$Em=i;const o=a.fromAttribute(e,t.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(t,e,s,i=!1,a){if(void 0!==t){const o=this.constructor;if(!1===i&&(a=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??x)(a,e)||s.useDefault&&s.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:a},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==a||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[v("elementProperties")]=new Map,w[v("finalized")]=new Map,y?.({ReactiveElement:w}),(g.reactiveElementVersions??=[]).push("2.1.2");const k=globalThis,z=t=>t,A=k.trustedTypes,S=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,C="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,O="?"+E,T=`<${O}>`,H=document,M=()=>H.createComment(""),L=t=>null===t||"object"!=typeof t&&"function"!=typeof t,P=Array.isArray,D="[ \t\n\f\r]",V=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,I=/-->/g,N=/>/g,U=RegExp(`>|${D}(?:([^\\s"'>=/]+)(${D}*=${D}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),R=/'/g,F=/"/g,j=/^(?:script|style|textarea|title)$/i,B=(t=>(e,...s)=>({_$litType$:t,strings:e,values:s}))(1),Z=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),q=new WeakMap,X=H.createTreeWalker(H,129);function K(t,e){if(!P(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}class J{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let a=0,o=0;const r=t.length-1,n=this.parts,[l,d]=((t,e)=>{const s=t.length-1,i=[];let a,o=2===e?"<svg>":3===e?"<math>":"",r=V;for(let e=0;e<s;e++){const s=t[e];let n,l,d=-1,c=0;for(;c<s.length&&(r.lastIndex=c,l=r.exec(s),null!==l);)c=r.lastIndex,r===V?"!--"===l[1]?r=I:void 0!==l[1]?r=N:void 0!==l[2]?(j.test(l[2])&&(a=RegExp("</"+l[2],"g")),r=U):void 0!==l[3]&&(r=U):r===U?">"===l[0]?(r=a??V,d=-1):void 0===l[1]?d=-2:(d=r.lastIndex-l[2].length,n=l[1],r=void 0===l[3]?U:'"'===l[3]?F:R):r===F||r===R?r=U:r===I||r===N?r=V:(r=U,a=void 0);const h=r===U&&t[e+1].startsWith("/>")?" ":"";o+=r===V?s+T:d>=0?(i.push(n),s.slice(0,d)+C+s.slice(d)+E+h):s+E+(-2===d?e:h)}return[K(t,o+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]})(t,e);if(this.el=J.createElement(l,s),X.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=X.nextNode())&&n.length<r;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(C)){const e=d[o++],s=i.getAttribute(t).split(E),r=/([.?@])?(.*)/.exec(e);n.push({type:1,index:a,name:r[2],strings:s,ctor:"."===r[1]?et:"?"===r[1]?st:"@"===r[1]?it:tt}),i.removeAttribute(t)}else t.startsWith(E)&&(n.push({type:6,index:a}),i.removeAttribute(t));if(j.test(i.tagName)){const t=i.textContent.split(E),e=t.length-1;if(e>0){i.textContent=A?A.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],M()),X.nextNode(),n.push({type:2,index:++a});i.append(t[e],M())}}}else if(8===i.nodeType)if(i.data===O)n.push({type:2,index:a});else{let t=-1;for(;-1!==(t=i.data.indexOf(E,t+1));)n.push({type:7,index:a}),t+=E.length-1}a++}}static createElement(t,e){const s=H.createElement("template");return s.innerHTML=t,s}}function G(t,e,s=t,i){if(e===Z)return e;let a=void 0!==i?s._$Co?.[i]:s._$Cl;const o=L(e)?void 0:e._$litDirective$;return a?.constructor!==o&&(a?._$AO?.(!1),void 0===o?a=void 0:(a=new o(t),a._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=a:s._$Cl=a),void 0!==a&&(e=G(t,a._$AS(t,e.values),a,i)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??H).importNode(e,!0);X.currentNode=i;let a=X.nextNode(),o=0,r=0,n=s[0];for(;void 0!==n;){if(o===n.index){let e;2===n.type?e=new Y(a,a.nextSibling,this,t):1===n.type?e=new n.ctor(a,n.name,n.strings,this,t):6===n.type&&(e=new at(a,this,t)),this._$AV.push(e),n=s[++r]}o!==n?.index&&(a=X.nextNode(),o++)}return X.currentNode=H,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class Y{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=G(this,t,e),L(t)?t===W||null==t||""===t?(this._$AH!==W&&this._$AR(),this._$AH=W):t!==this._$AH&&t!==Z&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>P(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==W&&L(this._$AH)?this._$AA.nextSibling.data=t:this.T(H.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=J.createElement(K(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new Q(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=q.get(t.strings);return void 0===e&&q.set(t.strings,e=new J(t)),e}k(t){P(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const a of t)i===e.length?e.push(s=new Y(this.O(M()),this.O(M()),this,this.options)):s=e[i],s._$AI(a),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=z(t).nextSibling;z(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,a){this.type=1,this._$AH=W,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=a,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=W}_$AI(t,e=this,s,i){const a=this.strings;let o=!1;if(void 0===a)t=G(this,t,e,0),o=!L(t)||t!==this._$AH&&t!==Z,o&&(this._$AH=t);else{const i=t;let r,n;for(t=a[0],r=0;r<a.length-1;r++)n=G(this,i[s+r],e,r),n===Z&&(n=this._$AH[r]),o||=!L(n)||n!==this._$AH[r],n===W?t=W:t!==W&&(t+=(n??"")+a[r+1]),this._$AH[r]=n}o&&!i&&this.j(t)}j(t){t===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===W?void 0:t}}class st extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==W)}}class it extends tt{constructor(t,e,s,i,a){super(t,e,s,i,a),this.type=5}_$AI(t,e=this){if((t=G(this,t,e,0)??W)===Z)return;const s=this._$AH,i=t===W&&s!==W||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,a=t!==W&&(s===W||i);i&&this.element.removeEventListener(this.name,this,s),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class at{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){G(this,t)}}const ot={I:Y},rt=k.litHtmlPolyfillSupport;rt?.(J,Y),(k.litHtmlVersions??=[]).push("3.3.3");const nt=globalThis;let lt=class extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let a=i._$litPart$;if(void 0===a){const t=s?.renderBefore??null;i._$litPart$=a=new Y(e.insertBefore(M(),t),t,void 0,s??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Z}};lt._$litElement$=!0,lt.finalized=!0,nt.litElementHydrateSupport?.({LitElement:lt});const dt=nt.litElementPolyfillSupport;dt?.({LitElement:lt}),(nt.litElementVersions??=[]).push("4.2.2");const ct={attribute:!0,type:String,converter:_,reflect:!1,hasChanged:x},ht=(t=ct,e,s)=>{const{kind:i,metadata:a}=s;let o=globalThis.litPropertyMetadata.get(a);if(void 0===o&&globalThis.litPropertyMetadata.set(a,o=new Map),"setter"===i&&((t=Object.create(t)).wrapped=!0),o.set(s.name,t),"accessor"===i){const{name:i}=s;return{set(s){const a=e.get.call(this);e.set.call(this,s),this.requestUpdate(i,a,t,!0,s)},init(e){return void 0!==e&&this.C(i,void 0,t,e),e}}}if("setter"===i){const{name:i}=s;return function(s){const a=this[i];e.call(this,s),this.requestUpdate(i,a,t,!0,s)}}throw Error("Unsupported decorator location: "+i)};function pt(t){return(e,s)=>"object"==typeof s?ht(t,e,s):((t,e,s)=>{const i=e.hasOwnProperty(s);return e.constructor.createProperty(s,t),i?Object.getOwnPropertyDescriptor(e,s):void 0})(t,e,s)}function ut(t){return pt({...t,state:!0,attribute:!1})}const mt="smart_heating_schedule",gt=(t,e,s)=>t.callWS({type:`${mt}/room/save`,entity_id:e,...s}),ft=(t,e,s)=>t.callWS({type:`${mt}/days_off/add`,start:e,end:s}),bt=(t,e,s)=>t.callWS({type:`${mt}/days_off/remove`,start:e,end:s}),yt=(t,e)=>t.callWS({type:`${mt}/seasons/save`,seasons:e}),vt=(t,e,s)=>{t.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0,detail:s}))},_t=(t,e)=>{vt(t,"hass-notification",{message:e})};let xt;const $t=(t,e)=>{const s=t.states[e]?.attributes.friendly_name;if(s)return s;const i=t.entities?.[e]?.device_id,a=i?t.devices?.[i]:void 0;return a?.name_by_user||a?.name||e},wt=t=>e=>{customElements.get(t)||customElements.define(t,e)},kt={title:"Heating schedule",loading:"Loading…",not_loaded:"The seasonal heating schedule is not set up. Add the integration under Settings → Devices & services.",read_only:"Only administrators can change schedules.",away:{back:"Back on",back_hint:"With a date, Away turns itself off then.",label:"Away",active:"Away is on",preset:"The thermostat uses its away preset. The schedule resumes when you turn Away off.",temperature:"The thermostat keeps {temperature}. The schedule resumes when you turn Away off."},entity:{label:"Entity controlled by the schedule",add:"Add thermostat",choose:"Choose the thermostat to schedule",none_title:"Choose what to schedule",none_text:"Pick the climate entity of your boiler or thermostat. The schedule sets its temperature and turns it off outside the seasons.",no_thermostats:"All climate entities already have a schedule.",enabled:"Schedule active",remove:"Remove schedule",remove_text:"Stop scheduling {name} and delete its programs?",measured:"Measured {temperature}"},seasons:{title:"Seasons",subtitle:"Dates repeat every year and apply to all thermostats.",reset:"From Home Assistant",reset_title:"Use Home Assistant's seasons",reset_text:"Replace your seasons with winter, spring, summer and autumn as Home Assistant defines them. Programs of seasons that no longer exist are deleted.",new:"New",edit:"Edit {name}",select:"Show {name}",today:"today",outside:"Outside the seasons ({ranges}) heating is off",always:"The seasons cover the whole year",programs_one:"1 program",programs:"{count} programs",programs_none:"no programs: off"},season_dialog:{new:"New season",edit:"Edit season",name:"Name",color:"Color",start:"Start",end:"End",year:"The year is ignored: the season repeats every year.",wraps:"Runs across new year.",overlap:"Overlaps with {name}.",delete:"Delete season",delete_text:"Delete {name} and the programs in it?"},now:{holiday:"Holiday: following Sunday's program",title:"Now",scheduled:"requested",off:"Off",season:"Season",program:"Program",block:"Current block",next:"Next change",next_season:"Next season",none:"None",manual:"Scheduled temperature: {scheduled}",manual_off:"The schedule has the heating off now",manual_hint:"If you change the temperature by hand, it holds until the next block."},programs:{active:"Running today",title:"Programs · {season}",legend:"Temperature colours",hint:"Tap a day to move it here. Tap a block to change its temperature and times.",new:"Program",new_name:"New program",every_day:"Every day",no_days:"No day selected",empty:"No programs in this season: heating is off.",uncovered:"No program on {days}: heating is off on those days.",duplicate:"Duplicate {name}",delete:"Delete {name}",delete_text:"Delete the program {name}?",rename:"Rename {name}",name:"Name",copy:"{name} (copy)",day_mine:"{day}: in this program",day_other:"{day}: in {program}, tap to move it here",day_free:"{day}: no program"},block:{hint:"Tap a block on the bar to edit it; use ‹ › to reach short blocks.",hint_touch:"Tap a block to edit it; − and + change its times. Use ‹ › to reach short blocks.",previous:"Previous block",next:"Next block",split:"Split",delete:"Delete block",close:"Close",lower:"Lower by {step}",raise:"Raise by {step}",off:"Off",start:"Start",end:"End",earlier:"{what} 15 minutes earlier",later:"{what} 15 minutes later",divider:"Change at {time}: drag, or use the left and right arrow keys",name:"Name",name_placeholder:"Optional, e.g. Wake up"},days_off:{title:"Days off",hint:"Tap a day to use Sunday's program.",vacation:"Vacation from the calendar",vacation_hint:"In green, the vacations from your calendar.",holiday:"Holiday",holiday_hint:"In red, the holidays.",previous:"Previous month",next:"Next month"},status:{until:"{temperature} until {time}",off_until:"Off until {time}",constant:"{temperature}",constant_off:"Off",named:"{name} · {status}",disabled:"Schedule is off",pending:"Waiting for the thermostat",error:"Could not update the thermostat: {error}"},room:{boost:"Heat at {temperature} for",forced:"Forced temperature",forced_until:"Until {time}, then the schedule resumes.",overridden:"Manual change",overridden_until:"It lasts until the next block, at {time}: then the schedule takes over again.",overridden_hint:"It lasts until the next block: then the schedule takes over again.",resume:"Back to the schedule"},common:{cancel:"Cancel",save:"Save",add:"Add",delete:"Delete",close:"Close",replace:"Replace"},error:{boost:"Could not switch heating on: {error}",save:"Could not save: {error}",resume:"Could not restore the schedule: {error}"}},zt={en:kt,it:{title:"Cronotermostato",loading:"Caricamento…",not_loaded:"Il cronotermostato stagionale non è configurato. Aggiungi l'integrazione in Impostazioni → Dispositivi e servizi.",read_only:"Solo gli amministratori possono modificare la programmazione.",away:{back:"Rientro",back_hint:"Con una data, Fuori casa si disattiva da solo.",label:"Fuori casa",active:"Fuori casa attivo",preset:"Il termostato usa il suo preset Fuori casa. Il programma riprende quando disattivi Fuori casa.",temperature:"Il termostato tiene {temperature}. Il programma riprende quando disattivi Fuori casa."},entity:{label:"Entità comandata dalla programmazione",add:"Aggiungi termostato",choose:"Scegli il termostato da programmare",none_title:"Scegli cosa programmare",none_text:"Seleziona l'entità climate della caldaia o del termostato. Il programma ne imposta la temperatura e la spegne fuori stagione.",no_thermostats:"Tutte le entità climate hanno già una programmazione.",enabled:"Programmazione attiva",remove:"Rimuovi programmazione",remove_text:"Smettere di programmare {name} ed eliminare i suoi programmi?",measured:"Misurata {temperature}"},seasons:{title:"Stagioni",subtitle:"Le date si ripetono ogni anno e valgono per tutti i termostati.",reset:"Da Home Assistant",reset_title:"Usa le stagioni di Home Assistant",reset_text:"Sostituisce le tue stagioni con inverno, primavera, estate e autunno come li definisce Home Assistant. I programmi delle stagioni che non esistono più vengono eliminati.",new:"Nuova",edit:"Modifica {name}",select:"Mostra {name}",today:"oggi",outside:"Fuori stagione ({ranges}) la caldaia resta spenta",always:"Le stagioni coprono tutto l'anno",programs_one:"1 programma",programs:"{count} programmi",programs_none:"nessun programma: spento"},season_dialog:{new:"Nuova stagione",edit:"Modifica stagione",name:"Nome",color:"Colore",start:"Inizio",end:"Fine",year:"L'anno non conta: la stagione si ripete ogni anno.",wraps:"Attraversa il capodanno.",overlap:"Si sovrappone a {name}.",delete:"Elimina stagione",delete_text:"Eliminare {name} e i suoi programmi?"},now:{holiday:"Festivo: programma della domenica",title:"Adesso",scheduled:"richiesti",off:"Spento",season:"Stagione",program:"Programma",block:"Fascia attuale",next:"Prossimo cambio",next_season:"Prossima stagione",none:"Nessuno",manual:"Temperatura del programma: {scheduled}",manual_off:"Secondo il programma la caldaia sarebbe spenta",manual_hint:"Se cambi la temperatura a mano, vale fino al prossimo cambio di fascia."},programs:{active:"In uso oggi",title:"Programmi · {season}",legend:"Colori delle temperature",hint:"Tocca un giorno per spostarlo qui. Tocca una fascia per cambiarne temperatura e orari.",new:"Programma",new_name:"Nuovo programma",every_day:"Tutti i giorni",no_days:"Nessun giorno selezionato",empty:"Nessun programma in questa stagione: la caldaia resta spenta.",uncovered:"Nessun programma per {days}: in quei giorni la caldaia resta spenta.",duplicate:"Duplica {name}",delete:"Elimina {name}",delete_text:"Eliminare il programma {name}?",rename:"Rinomina {name}",name:"Nome",copy:"{name} (copia)",day_mine:"{day}: in questo programma",day_other:"{day}: in {program}, tocca per spostarlo qui",day_free:"{day}: senza programma"},block:{hint:"Tocca una fascia nella barra per modificarla; con ‹ › raggiungi anche quelle più strette.",hint_touch:"Tocca una fascia per modificarla: con − e + cambi gli orari, con ‹ › passi alle fasce vicine.",previous:"Fascia precedente",next:"Fascia successiva",split:"Dividi",delete:"Elimina fascia",close:"Chiudi",lower:"Diminuisci di {step}",raise:"Aumenta di {step}",off:"Spento",start:"Inizio",end:"Fine",earlier:"{what} 15 minuti prima",later:"{what} 15 minuti dopo",divider:"Cambio alle {time}: trascina, oppure usa le frecce sinistra e destra",name:"Nome",name_placeholder:"Facoltativo, es. Risveglio"},days_off:{title:"Giorni liberi",hint:"Tocca un giorno per usare il programma della domenica.",vacation:"Ferie dal calendario",vacation_hint:"In verde le ferie del tuo calendario.",holiday:"Festivo",holiday_hint:"In rosso i festivi.",previous:"Mese precedente",next:"Mese successivo"},status:{until:"{temperature} fino alle {time}",off_until:"Spento fino alle {time}",constant:"{temperature}",constant_off:"Spento",named:"{name} · {status}",disabled:"Programmazione disattivata",pending:"In attesa del termostato",error:"Impossibile aggiornare il termostato: {error}"},room:{boost:"Accendi a {temperature} per",forced:"Temperatura forzata",forced_until:"Fino alle {time}, poi il programma riprende.",overridden:"Modifica manuale",overridden_until:"Vale fino al prossimo cambio di fascia, alle {time}: poi il programma riprende.",overridden_hint:"Vale fino al prossimo cambio di fascia: poi il programma riprende.",resume:"Torna al programma"},common:{cancel:"Annulla",save:"Salva",add:"Aggiungi",delete:"Elimina",close:"Chiudi",replace:"Sostituisci"},error:{boost:"Impossibile accendere: {error}",save:"Impossibile salvare: {error}",resume:"Impossibile ripristinare il programma: {error}"}}},At=(t,e)=>{let s=t;for(const t of e.split("."))s=s?.[t];return"string"==typeof s?s:void 0},St=t=>{const e=zt[t]??zt[t.split("-")[0]];return(t,s)=>{let i=At(e,t)??At(kt,t)??t;for(const[t,e]of Object.entries(s??{}))i=i.replaceAll(`{${t}}`,e);return i}},Ct=n`
  :host {
    color: var(--primary-text-color);
  }
  ha-card {
    display: block;
  }
  ha-card:not(:defined) {
    background: var(--ha-card-background, var(--card-background-color, #fff));
    border-radius: var(--ha-card-border-radius, 12px);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
  }
  .text-button {
    background: none;
    border: none;
    border-radius: 8px;
    color: var(--primary-color);
    cursor: pointer;
    font: inherit;
    font-weight: 500;
    padding: 8px 10px;
  }
  .text-button:hover:not([disabled]),
  .text-button:focus-visible {
    background: color-mix(in srgb, var(--primary-color) 10%, transparent);
    outline: none;
  }
  .text-button[disabled] {
    color: var(--disabled-text-color);
    cursor: default;
  }
  .text-button.danger {
    color: var(--error-color);
  }
  .text-button.danger:hover:not([disabled]) {
    background: color-mix(in srgb, var(--error-color) 10%, transparent);
  }
  .filled-button {
    background: var(--primary-color);
    border: none;
    border-radius: 20px;
    color: var(--text-primary-color, #fff);
    cursor: pointer;
    font: inherit;
    font-weight: 500;
    padding: 10px 20px;
  }
  .filled-button[disabled] {
    background: var(--disabled-color, var(--disabled-text-color));
    cursor: default;
  }
  .filled-button.danger {
    background: var(--error-color);
  }
  ha-icon-button.primary {
    color: var(--primary-color);
  }
  .secondary {
    color: var(--secondary-text-color);
  }
  .error {
    color: var(--error-color);
  }
  .switch-fallback {
    accent-color: var(--primary-color);
    height: 20px;
    width: 36px;
  }
  .visually-hidden {
    clip: rect(0 0 0 0);
    height: 1px;
    overflow: hidden;
    position: absolute;
    width: 1px;
  }
`,Et=(t,e,s,i=!1)=>customElements.get("ha-switch")?B`<ha-switch
        .checked=${t}
        .disabled=${i}
        aria-label=${s}
        @change=${t=>e(t.target.checked)}
      ></ha-switch>`:B`<input
        type="checkbox"
        role="switch"
        class="switch-fallback"
        .checked=${t}
        ?disabled=${i}
        aria-label=${s}
        @change=${t=>e(t.target.checked)}
      />`,Ot=n`
  .toolbar {
    align-items: center;
    background: var(--app-header-background-color);
    border-bottom: var(--app-header-border-bottom, none);
    box-sizing: border-box;
    color: var(--app-header-text-color, #fff);
    display: flex;
    font-size: 20px;
    gap: 4px;
    height: var(--header-height, 56px);
    padding: 0 12px;
    position: sticky;
    top: 0;
    z-index: 4;
  }
  .toolbar .title {
    flex: 1;
    margin-inline-start: 12px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .toolbar ha-icon-button {
    color: inherit;
  }
`;var Tt="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z",Ht="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z",Mt="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z",Lt="M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z",Pt="M19,13H5V11H19V13Z",Dt="M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z",Vt="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z",It="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z";const Nt=2,Ut=t=>(...e)=>({_$litDirective$:t,values:e});let Rt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,s){this._$Ct=t,this._$AM=e,this._$Ci=s}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};const{I:Ft}=ot,jt=t=>t,Bt=()=>document.createComment(""),Zt=(t,e,s)=>{const i=t._$AA.parentNode,a=void 0===e?t._$AB:e._$AA;if(void 0===s){const e=i.insertBefore(Bt(),a),o=i.insertBefore(Bt(),a);s=new Ft(e,o,t,t.options)}else{const e=s._$AB.nextSibling,o=s._$AM,r=o!==t;if(r){let e;s._$AQ?.(t),s._$AM=t,void 0!==s._$AP&&(e=t._$AU)!==o._$AU&&s._$AP(e)}if(e!==a||r){let t=s._$AA;for(;t!==e;){const e=jt(t).nextSibling;jt(i).insertBefore(t,a),t=e}}}return s},Wt=(t,e,s=t)=>(t._$AI(e,s),t),qt={},Xt=(t,e=qt)=>t._$AH=e,Kt=t=>{t._$AR(),t._$AA.remove()},Jt=Ut(class extends Rt{constructor(){super(...arguments),this.key=W}render(t,e){return this.key=t,e}update(t,[e,s]){return e!==this.key&&(Xt(t),this.key=e),s}}),Gt=(t,e,s)=>{const i=new Map;for(let a=e;a<=s;a++)i.set(t[a],a);return i},Qt=Ut(class extends Rt{constructor(t){if(super(t),t.type!==Nt)throw Error("repeat() can only be used in text expressions")}dt(t,e,s){let i;void 0===s?s=e:void 0!==e&&(i=e);const a=[],o=[];let r=0;for(const e of t)a[r]=i?i(e,r):r,o[r]=s(e,r),r++;return{values:o,keys:a}}render(t,e,s){return this.dt(t,e,s).values}update(t,[e,s,i]){const a=(t=>t._$AH)(t),{values:o,keys:r}=this.dt(e,s,i);if(!Array.isArray(a))return this.ut=r,o;const n=this.ut??=[],l=[];let d,c,h=0,p=a.length-1,u=0,m=o.length-1;for(;h<=p&&u<=m;)if(null===a[h])h++;else if(null===a[p])p--;else if(n[h]===r[u])l[u]=Wt(a[h],o[u]),h++,u++;else if(n[p]===r[m])l[m]=Wt(a[p],o[m]),p--,m--;else if(n[h]===r[m])l[m]=Wt(a[h],o[m]),Zt(t,l[m+1],a[h]),h++,m--;else if(n[p]===r[u])l[u]=Wt(a[p],o[u]),Zt(t,a[h],a[p]),p--,u++;else if(void 0===d&&(d=Gt(r,u,m),c=Gt(n,h,p)),d.has(n[h]))if(d.has(n[p])){const e=c.get(r[u]),s=void 0!==e?a[e]:null;if(null===s){const e=Zt(t,a[h]);Wt(e,o[u]),l[u]=e}else l[u]=Wt(s,o[u]),Zt(t,a[h],s),a[e]=null;u++}else Kt(a[p]),p--;else Kt(a[h]),h++;for(;u<=m;){const e=Zt(t,l[m+1]);Wt(e,o[u]),l[u++]=e}for(;h<=p;){const t=a[h++];null!==t&&Kt(t)}return this.ut=r,Xt(t,l),Z}}),Yt="°F",te={"°C":{min:5,max:30,step:.5},"°F":{min:41,max:86,step:1}},ee=t=>te[t]??te["°C"],se=(t,e)=>{const s=ee(e),i=t?.attributes??{};return{min:Number(i.min_temp??s.min),max:Number(i.max_temp??s.max),step:Number(i.target_temp_step||s.step)}},ie=t=>t===Yt?68:20,ae=(t,e)=>{const s=Math.round(t/e.step)*e.step;return Math.min(e.max,Math.max(e.min,Number(s.toFixed(2))))},oe=(t,e,s=ee(e).step,i=!1,a)=>{const o=((t,e)=>e<1?e<.1?2:1:t===Yt?0:1)(e,s);return`${new Intl.NumberFormat(a,{minimumFractionDigits:i?0:o,maximumFractionDigits:o}).format(t)}°`},re=[{name:"cold",upTo:16,color:"#a9cbee"},{name:"cool",upTo:18,color:"#f5cf9a"},{name:"warm",upTo:20,color:"#ef9f5c"},{name:"hot",upTo:1/0,color:"#e5794a"}],ne="#d5d9df",le=(t,e)=>{if(null===t)return`var(--shs-color-off, ${ne})`;const s=(i=((t,e)=>e===Yt?5*(t-32)/9:t)(t,e),re.find(t=>i<=t.upTo));var i;return`var(--shs-color-${s.name}, ${s.color})`},de=t=>t.toISOString().slice(0,10),ce=(t,e)=>{const s=new Date(`${t}T00:00:00Z`);return s.setUTCDate(s.getUTCDate()+e),de(s)},he=(t,e)=>t.some(t=>t.start<=e&&e<=t.end);let pe=class extends lt{constructor(){super(...arguments),this.daysOff=[],this.vacations=[],this.holidays=[],this._month="",this._busy=!1}get _today(){return(new Date).toLocaleDateString("sv-SE",{timeZone:this.hass.config.time_zone})}async _call(t){if(!this._busy){this._busy=!0;try{await t()}catch(t){_t(this,this.localize("error.save",{error:t?.message??String(t)}))}finally{this._busy=!1}}}_toggle(t){return this._call(async()=>{if(!he(this.daysOff,t))return void await ft(this.hass,t,t);const{remove:e,add:s}=((t,e,s)=>{const i=t.filter(t=>t.start<=e&&e<=t.end),a=i.flatMap(t=>[{start:t.start,end:ce(e,-1)},{start:ce(e,1),end:t.end}]).filter(t=>t.start<=t.end&&t.end>=s);return{remove:i,add:a}})(this.daysOff,t,this._today);for(const t of s)await ft(this.hass,t.start,t.end);for(const t of e)await bt(this.hass,t.start,t.end)})}_format(t,e){return new Intl.DateTimeFormat(this.hass.locale.language,{...e,timeZone:"UTC"}).format(new Date(`${t}T00:00:00Z`))}_renderCalendar(t){const e=this._month||t.slice(0,7),s=Array.from({length:7},(t,e)=>this._format(ce("2026-01-05",e),{weekday:"narrow"})),i=(s,i,a)=>B`<button
        class="icon"
        aria-label=${a}
        title=${a}
        ?disabled=${s<0&&e<=t.slice(0,7)}
        @click=${()=>this._month=((t,e)=>{const s=new Date(`${t}-01T00:00:00Z`);return s.setUTCMonth(s.getUTCMonth()+e),de(s).slice(0,7)})(e,s)}
      >
        <ha-svg-icon .path=${i}></ha-svg-icon>
      </button>`;return B`<div class="month">
        ${i(-1,Ht,this.localize("days_off.previous"))}
        <span>${this._format(`${e}-01`,{month:"long",year:"numeric"})}</span>
        ${i(1,Mt,this.localize("days_off.next"))}
      </div>
      <div class="grid">
        ${s.map(t=>B`<span class="secondary small">${t}</span>`)}
        ${(t=>{const e=`${t}-01`,s=(new Date(`${e}T00:00:00Z`).getUTCDay()+6)%7,i=Array(s).fill(null);for(let s=e;s.startsWith(t);s=ce(s,1))i.push(s);return i})(e).map(e=>{if(!e)return B`<span></span>`;const s=this.vacations.includes(e),i=this.holidays.includes(e),a=s||i,o=a||he(this.daysOff,e);return B`<button
            class="day ${o?"off":""} ${s?"vacation":""} ${i?"holiday":""} ${e===t?"today":""}"
            title=${i?this.localize("days_off.holiday"):s?this.localize("days_off.vacation"):""}
            aria-label=${this._format(e,{weekday:"long",day:"numeric",month:"long"})}
            aria-pressed=${o?"true":"false"}
            ?disabled=${a||e<t}
            @click=${()=>this._toggle(e)}
          >
            ${Number(e.slice(8))}
          </button>`})}
      </div>`}render(){const t=this._today;return B`<ha-card>
      <h2><ha-svg-icon .path=${"M19,19H5V8H19M19,3H18V1H16V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M9.31,17L11.75,14.56L14.19,17L15.25,15.94L12.81,13.5L15.25,11.06L14.19,10L11.75,12.44L9.31,10L8.25,11.06L10.69,13.5L8.25,15.94L9.31,17Z"}></ha-svg-icon>${this.localize("days_off.title")}</h2>
      <span class="secondary small">${this.localize("days_off.hint")}</span>
      ${this._renderCalendar(t)}
      ${this.vacations.length?B`<span class="secondary small">${this.localize("days_off.vacation_hint")}</span>`:W}
      ${this.holidays.length?B`<span class="secondary small">${this.localize("days_off.holiday_hint")}</span>`:W}
    </ha-card>`}static{this.styles=[Ct,n`
      :host {
        display: block;
      }
      ha-card {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 16px;
      }
      h2 {
        align-items: center;
        display: flex;
        font-size: 18px;
        gap: 8px;
        margin: 0;
      }
      button {
        background: none;
        border: 1px solid var(--divider-color);
        border-radius: 18px;
        color: var(--primary-text-color);
        cursor: pointer;
        font: inherit;
        min-height: 36px;
        padding: 0 14px;
      }
      button[disabled] {
        cursor: default;
        opacity: 0.35;
      }
      .month {
        align-items: center;
        display: flex;
        justify-content: space-between;
        text-transform: capitalize;
      }
      .grid {
        display: grid;
        gap: 2px;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        text-align: center;
      }
      button.icon {
        border: none;
        padding: 0 6px;
      }
      button.day {
        border-color: transparent;
        border-radius: 8px;
        padding: 0;
      }
      button.day.today {
        border-color: var(--primary-color);
      }
      button.day.off {
        background: var(--primary-color);
        color: var(--text-primary-color);
      }
      button.day.vacation {
        background: var(--success-color, #43a047);
        opacity: 1;
      }
      button.day.holiday {
        background: var(--error-color, #db4437);
        opacity: 1;
      }
      ha-svg-icon {
        --mdc-icon-size: 20px;
      }
    `]}};t([pt({attribute:!1})],pe.prototype,"hass",void 0),t([pt({attribute:!1})],pe.prototype,"localize",void 0),t([pt({attribute:!1})],pe.prototype,"daysOff",void 0),t([pt({attribute:!1})],pe.prototype,"vacations",void 0),t([pt({attribute:!1})],pe.prototype,"holidays",void 0),t([ut()],pe.prototype,"_month",void 0),t([ut()],pe.prototype,"_busy",void 0),pe=t([wt("shs-days-off")],pe);let ue=class extends lt{constructor(){super(...arguments),this.heading="",this.open=!1,this._previousFocus=null,this._keydown=t=>{"Escape"===t.key&&this.open&&(t.stopPropagation(),this._close())}}_close(){vt(this,"closed")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._keydown)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._keydown)}updated(t){t.has("open")&&(this.open?(this._previousFocus=document.activeElement,this.renderRoot.querySelector(".surface")?.focus()):this._previousFocus instanceof HTMLElement&&this._previousFocus.focus())}render(){return this.open?B`
      <div class="scrim" @click=${this._close}></div>
      <div class="surface" role="dialog" aria-modal="true" aria-labelledby="heading" tabindex="-1">
        <h2 id="heading">${this.heading}</h2>
        <div class="content"><slot></slot></div>
        <div class="actions">
          <slot name="secondary"></slot>
          <span class="spacer"></span>
          <slot name="actions"></slot>
        </div>
      </div>
    `:W}static{this.styles=n`
    :host {
      display: contents;
    }
    .scrim {
      background: var(--dialog-scrim-color, rgba(0, 0, 0, 0.4));
      inset: 0;
      position: fixed;
      z-index: 100;
    }
    .surface {
      background: var(--ha-dialog-surface-background, var(--card-background-color, #fff));
      border-radius: var(--ha-dialog-border-radius, 24px);
      box-shadow: var(--ha-dialog-box-shadow, 0 8px 32px rgba(0, 0, 0, 0.3));
      box-sizing: border-box;
      color: var(--primary-text-color);
      display: flex;
      flex-direction: column;
      left: 50%;
      max-height: calc(100% - 32px);
      max-width: 440px;
      outline: none;
      padding: 24px;
      position: fixed;
      top: 50%;
      transform: translate(-50%, -50%);
      width: calc(100% - 32px);
      z-index: 101;
    }
    h2 {
      font-size: 22px;
      font-weight: 400;
      margin: 0 0 16px;
    }
    .content {
      /* Scroll edge to edge, so rows with a hover background that sticks out
         a little (lists) never cause a horizontal scrollbar. */
      margin: 0 -24px;
      overflow-x: hidden;
      overflow-y: auto;
      padding: 0 24px;
    }
    .actions {
      align-items: center;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 24px;
    }
    .spacer {
      flex: 1;
    }
  `}};t([pt()],ue.prototype,"heading",void 0),t([pt({type:Boolean,reflect:!0})],ue.prototype,"open",void 0),ue=t([wt("shs-dialog")],ue);const me=15,ge=1440,fe=["mon","tue","wed","thu","fri","sat","sun"],be=t=>{const[e,s]=t.split(":").map(Number);return 60*e+s},ye=t=>`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`,ve=t=>t.map((e,s)=>({start:be(e.start),end:s+1<t.length?be(t[s+1].start):ge,temperature:e.temperature,...e.name?{name:e.name}:{}})),_e=(t,e)=>{if(t.length<=1)return t;const s=ve(t),i=s[e];return e>0?s[e-1]={...s[e-1],end:i.end}:s[1]={...s[1],start:0},(t=>t.filter(t=>t.end>t.start).sort((t,e)=>t.start-e.start).map(t=>{const e={start:ye(t.start),temperature:t.temperature};return t.name&&(e.name=t.name),e}))(s.filter((t,s)=>s!==e))},xe=(t,e,s)=>{if(e<=0||e>=t.length)return t;const i=ve(t),a=i[e-1].start+me,o=i[e].end-me,r=Math.round(s/me)*me,n=Math.min(o,Math.max(a,r));return t.map((t,s)=>s===e?{...t,start:ye(n)}:t)},$e=(t,e,s)=>t.map((t,i)=>i===e?{...t,temperature:s}:t),we=t=>{const e=t.locale.time_format;if("12"===e)return!0;if("24"===e)return!1;const s="system"===e?void 0:t.locale.language;return new Intl.DateTimeFormat(s,{hour:"numeric"}).resolvedOptions().hour12??!1},ke=(t,e,s=!1)=>{if(!e&&s&&t===ge)return"24:00";const i=t%ge,a=Math.floor(i/60),o=String(i%60).padStart(2,"0");if(e){return`${a%12||12}:${o} ${a<12?"AM":"PM"}`}return`${s?a:String(a).padStart(2,"0")}:${o}`},ze={Mon:0,Tue:1,Wed:2,Thu:3,Fri:4,Sat:5,Sun:6},Ae=(t,e)=>{let s;try{s=new Intl.DateTimeFormat("en-US",{timeZone:e,weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(t)}catch{return Ae(t)}const i=t=>s.find(e=>e.type===t)?.value??"0";return{weekday:ze[i("weekday")]??0,minutes:60*Number(i("hour"))+Number(i("minute"))}},Se=(t,e,s)=>ke(Ae(new Date(t),s).minutes,e),Ce=new Date(2024,0,1),Ee=(t,e,s="long")=>{const i=new Date(Ce);i.setDate(Ce.getDate()+e);const a=new Intl.DateTimeFormat(t,{weekday:s}).format(i);return a.charAt(0).toUpperCase()+a.slice(1)};let Oe=class extends lt{constructor(){super(...arguments),this.blocks=[],this.unit="°C",this.limits={min:5,max:30,step:.5},this.canTurnOff=!0,this.language="en",this.h12=!1,this.readOnly=!1,this.now=null,this._selected=null,this._drag=null,this._width=0,this._resize=new ResizeObserver(t=>{this._width=t[0]?.contentRect.width??0})}connectedCallback(){super.connectedCallback(),this._resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._resize.disconnect()}willUpdate(t){t.has("blocks")&&null!==this._selected&&this._selected>=this.blocks.length&&(this._selected=this.blocks.length-1)}get _step(){return Math.max(this.limits.step,this.unit===Yt?1:.5)}get _blocks(){return this._drag?.blocks??this.blocks}_emit(t,e=!0){vt(this,"blocks-changed",{blocks:t,final:e})}_select(t){this._selected=this._selected===t?null:t}get _touch(){return window.matchMedia?.("(pointer: coarse)").matches??!1}_tap(t,e){if(0===t.detail)return void this._select(e);const s=this.renderRoot.querySelector(".track").getBoundingClientRect(),i=14/s.width*ge,a=(t.clientX-s.left)/s.width*ge,o=ve(this.blocks);let r=e;for(const[t,e]of o.entries()){const s=e.start<=a+i&&e.end>=a-i,n=e.end-e.start;s&&n<o[r].end-o[r].start&&(r=t)}this._select(r)}_minutesAt(t){const e=this.renderRoot.querySelector(".track").getBoundingClientRect();return(t-e.left)/e.width*ge}_pointerDown(t,e){if(this.readOnly||t.button>0)return;t.preventDefault();const s=t.currentTarget;s.setPointerCapture?.(t.pointerId),s.focus();const i=this.blocks;this._drag={index:e,blocks:i};const a=t=>{if(!this._drag)return;const s=xe(i,e,this._minutesAt(t.clientX));s[e].start!==this._drag.blocks[e].start&&(this._drag={index:e,blocks:s})},o=()=>{s.removeEventListener("pointermove",a),s.removeEventListener("pointerup",o),s.removeEventListener("pointercancel",o);const t=this._drag?.blocks??i;this._drag=null,t[e].start!==i[e].start&&this.blocks.length===i.length&&this._emit(xe(this.blocks,e,be(t[e].start)))};s.addEventListener("pointermove",a),s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o)}_dividerKey(t,e,s){const i={ArrowLeft:-15,ArrowDown:-15,ArrowRight:me,ArrowUp:me}[t.key];i&&!this.readOnly&&(t.preventDefault(),this._emit(xe(this.blocks,e,s+i)))}_changeTemperature(t,e){const s=this.blocks[t].temperature??ie(this.unit),i={...this.limits,step:this._step};this._emit($e(this.blocks,t,ae(s+e*this._step,i)))}_toggleOff(t,e){const s=e?null:ae(ie(this.unit),{...this.limits,step:this._step});this._emit($e(this.blocks,t,s))}_rename(t,e){(this.blocks[t].name??"")!==e.trim()&&this._emit(((t,e,s)=>t.map((t,i)=>{if(i!==e)return t;const a=s.trim().slice(0,30),{name:o,...r}=t;return a?{...r,name:a}:r}))(this.blocks,t,e))}_split(t){const e=((t,e)=>{const s=ve(t)[e];if(!s||s.end-s.start<30)return null;const i=Math.round((s.start+s.end)/2/me)*me,a=[...t];return a.splice(e+1,0,{start:ye(i),temperature:s.temperature}),a})(this.blocks,t);e&&(this._selected=t+1,this._emit(e))}_delete(t){this._selected=Math.max(0,t-1),this._emit(_e(this.blocks,t))}_time(t){return t!==ge||this.h12?ke(t,this.h12):"24:00"}_label(t,e=!0){return null===t?this.localize("block.off"):oe(t,this.unit,this._step,e,this.language)}render(){const t=ve(this._blocks),e=t.slice(1).map((t,e)=>({index:e+1,minutes:t.start})),s=this._selected,i=t=>this._drag?.index===t||t===s||null!==s&&t===s+1,a=this._width?40/this._width*ge:0,o=[];for(const t of e){const e=o[o.length-1];if(e&&t.minutes-e.minutes<a){if(!i(t.index)||i(e.index))continue;o.pop()}o.push(t)}return B`
      <div class="labels" aria-hidden="true">
        ${o.map(({index:t,minutes:e})=>B`<span class=${i(t)?"active":""} style="left:${e/ge*100}%"
              >${ke(e,this.h12)}</span
            >`)}
      </div>
      <div class="track">
        <div class="bar">
          ${t.map((t,e)=>{const i=this._label(t.temperature),a=`${this._time(t.start)} – ${this._time(t.end)}`,o=t.name?`${t.name}, `:"";return B`<button
              class="block ${e===s?"selected":""} ${null===t.temperature?"off":""}"
              style="left:${t.start/ge*100}%;width:${(t.end-t.start)/ge*100}%;--block-color:${le(t.temperature,this.unit)}"
              aria-pressed=${e===s}
              aria-label="${o}${a}, ${i}"
              title=${t.name??W}
              @click=${t=>this._tap(t,e)}
            >
              <span class="text"
                >${t.name?B`<span class="name">${t.name}</span>`:W}<span>${i}</span></span
              >
            </button>`})}
        </div>
        ${this.readOnly||this._touch?W:e.map(({index:t,minutes:e})=>B`<button
                class="divider ${i(t)?"active":""}"
                style="left:${e/ge*100}%"
                aria-label=${this.localize("block.divider",{time:ke(e,this.h12)})}
                @pointerdown=${e=>this._pointerDown(e,t)}
                @keydown=${s=>this._dividerKey(s,t,e)}
              >
                <span></span>
              </button>`)}
        ${null!==s&&t[s]?B`<div
              class="selection"
              aria-hidden="true"
              style="--center:${(t[s].start+t[s].end)/2/ge*100}%;--width:${(t[s].end-t[s].start)/ge*100}%"
            ></div>`:W}
        ${null===this.now?W:B`<div class="now" style="left:${this.now/ge*100}%" aria-hidden="true"></div>`}
      </div>
      <div class="ticks" aria-hidden="true">
        ${[0,6,12,18,24].map(t=>B`<span>${this.h12?ke(60*t,!0,!0):String(t).padStart(2,"0")}</span>`)}
      </div>
      ${null===s||this.readOnly?this.readOnly?W:B`<p class="hint secondary">${this.localize(this._touch?"block.hint_touch":"block.hint")}</p>`:this._renderEditor(t,s)}
    `}_renderEditor(t,e){const s=t[e];if(!s)return W;const i=null===s.temperature,a=0===e,o=e===t.length-1,r=oe(this._step,this.unit,this._step,!0,this.language),n=this.localize("block.start"),l=this.localize("block.end"),d=`${this._time(s.start)} – ${this._time(s.end)}`,c=s.temperature;return B`<div class="editor" style="--block-color:${le(s.temperature,this.unit)}">
      <div class="editor-header">
        <button
          class="plain icon"
          ?disabled=${a}
          aria-label=${this.localize("block.previous")}
          title=${this.localize("block.previous")}
          @click=${()=>this._selected=e-1}
        >
          <ha-svg-icon .path=${Ht}></ha-svg-icon>
        </button>
        <span class="swatch"></span>
        <span class="range">${d}</span>
        <button
          class="plain icon"
          ?disabled=${o}
          aria-label=${this.localize("block.next")}
          title=${this.localize("block.next")}
          @click=${()=>this._selected=e+1}
        >
          <ha-svg-icon .path=${Mt}></ha-svg-icon>
        </button>
        <span class="spacer"></span>
        <button
          class="outlined split"
          aria-label=${this.localize("block.split")}
          title=${this.localize("block.split")}
          ?disabled=${s.end-s.start<30}
          @click=${()=>this._split(e)}
        >
          <ha-svg-icon .path=${"M18,16V13H15V22H13V2H15V11H18V8L22,12L18,16M2,12L6,16V13H9V22H11V2H9V11H6V8L2,12Z"}></ha-svg-icon
          ><span class="split-label">${this.localize("block.split")}</span>
        </button>
        <button
          class="outlined icon danger"
          ?disabled=${t.length<2}
          aria-label=${this.localize("block.delete")}
          title=${this.localize("block.delete")}
          @click=${()=>this._delete(e)}
        >
          <ha-svg-icon .path=${Lt}></ha-svg-icon>
        </button>
        <button
          class="plain icon"
          aria-label=${this.localize("block.close")}
          title=${this.localize("block.close")}
          @click=${()=>this._selected=null}
        >
          <ha-svg-icon .path=${"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"}></ha-svg-icon>
        </button>
      </div>
      <label class="name-field">
        <span class="time-label secondary">${this.localize("block.name")}</span>
        <input
          type="text"
          maxlength=${30}
          .value=${s.name??""}
          placeholder=${this.localize("block.name_placeholder")}
          @change=${t=>this._rename(e,t.target.value)}
          @keydown=${t=>{"Enter"===t.key&&t.target.blur()}}
        />
      </label>
      <div class="controls">
        <div class="group temp">
          <button
            class="round"
            ?disabled=${i||null!==c&&c<=this.limits.min}
            aria-label=${this.localize("block.lower",{step:r})}
            @click=${()=>this._changeTemperature(e,-1)}
          >
            <ha-svg-icon .path=${Pt}></ha-svg-icon>
          </button>
          <span class="temperature" aria-live="polite">${this._label(c,!1)}</span>
          <button
            class="round"
            ?disabled=${i||null!==c&&c>=this.limits.max}
            aria-label=${this.localize("block.raise",{step:r})}
            @click=${()=>this._changeTemperature(e,1)}
          >
            <ha-svg-icon .path=${Vt}></ha-svg-icon>
          </button>
          <label class="off">
            <input
              type="checkbox"
              .checked=${i}
              @change=${t=>this._toggleOff(e,t.target.checked)}
            />${this.localize("block.off")}
          </label>
        </div>
        ${this._renderTime(n,s.start,a,t=>this._emit(xe(this.blocks,e,t)))}
        ${this._renderTime(l,s.end,o,t=>this._emit(xe(this.blocks,e+1,t)))}
      </div>
    </div>`}_renderTime(t,e,s,i){return B`<div class="group time">
      <span class="time-label secondary">${t}</span>
      <button
        class="outlined small"
        ?disabled=${s}
        aria-label=${this.localize("block.earlier",{what:t})}
        @click=${()=>i(e-me)}
      >
        <ha-svg-icon .path=${Pt}></ha-svg-icon>
      </button>
      <span class="time-value">${this._time(e)}</span>
      <button
        class="outlined small"
        ?disabled=${s}
        aria-label=${this.localize("block.later",{what:t})}
        @click=${()=>i(e+me)}
      >
        <ha-svg-icon .path=${Vt}></ha-svg-icon>
      </button>
    </div>`}static{this.styles=[Ct,n`
      :host {
        display: block;
        user-select: none;
        -webkit-user-select: none;
      }
      .labels,
      .track,
      .ticks {
        margin: 0 10px;
      }
      .labels {
        height: 18px;
        position: relative;
      }
      .labels span {
        color: var(--secondary-text-color);
        font-size: 12px;
        font-variant-numeric: tabular-nums;
        position: absolute;
        transform: translateX(-50%);
        white-space: nowrap;
      }
      .labels span.active {
        color: var(--primary-text-color);
        font-weight: 700;
      }
      .track {
        height: 48px;
        position: relative;
        touch-action: none;
      }
      .bar {
        background: var(--divider-color);
        border-radius: 8px;
        inset: 0;
        overflow: hidden;
        position: absolute;
      }
      .block {
        align-items: center;
        background: var(--block-color);
        border: none;
        border-inline-end: 2px solid var(--ha-card-background, var(--card-background-color, #fff));
        bottom: 0;
        box-sizing: border-box;
        color: var(--shs-block-text, ${r("#1f2a37")});
        container-type: inline-size;
        cursor: pointer;
        display: flex;
        font: inherit;
        font-size: 13px;
        font-weight: 700;
        justify-content: center;
        overflow: hidden;
        padding: 0;
        position: absolute;
        top: 0;
        white-space: nowrap;
      }
      .block.off {
        font-weight: 500;
      }
      /* Drawn over the bar with a minimum width, so even a 15 minute block shows as selected. */
      .selection {
        border: 3px solid var(--primary-text-color);
        border-radius: 6px;
        bottom: -3px;
        box-sizing: border-box;
        left: calc(var(--center) - max(var(--width), 14px) / 2);
        pointer-events: none;
        position: absolute;
        top: -3px;
        width: max(var(--width), 14px);
      }
      .block:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
      }
      .block .text {
        display: flex;
        flex-direction: column;
        line-height: 1.15;
        max-width: 100%;
      }
      .block .name {
        font-size: 11px;
        font-weight: 500;
        overflow: hidden;
        padding: 0 4px;
        text-overflow: ellipsis;
      }
      @container (max-width: 64px) {
        .block .name {
          display: none;
        }
      }
      @container (max-width: 34px) {
        .block span {
          visibility: hidden;
        }
      }
      .name-field {
        align-items: center;
        display: flex;
        gap: 10px;
      }
      .name-field input {
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        box-sizing: border-box;
        color: var(--primary-text-color);
        flex: 1;
        font: inherit;
        font-size: 16px;
        height: 36px;
        max-width: 320px;
        min-width: 0;
        padding: 0 10px;
        user-select: text;
        -webkit-user-select: text;
      }
      .name-field input:focus {
        border-color: var(--primary-color);
        outline: none;
      }
      .divider {
        align-items: center;
        background: none;
        border: none;
        cursor: ew-resize;
        display: flex;
        height: 60px;
        justify-content: center;
        padding: 0;
        position: absolute;
        top: -6px;
        touch-action: none;
        transform: translateX(-50%);
        width: 28px;
      }
      .divider span {
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border: 2px solid var(--primary-text-color);
        border-radius: 5px;
        box-sizing: border-box;
        height: 38px;
        width: 8px;
      }
      .divider.active span {
        background: var(--primary-text-color);
        width: 12px;
      }
      .divider:focus-visible span {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
      .now {
        background: var(--primary-color);
        bottom: -4px;
        pointer-events: none;
        position: absolute;
        top: -4px;
        transform: translateX(-1px);
        width: 2px;
      }
      .ticks {
        color: var(--secondary-text-color);
        display: flex;
        font-size: 12px;
        justify-content: space-between;
        margin-top: 6px;
      }
      .hint {
        font-size: 13px;
        margin: 10px 0 0;
      }
      .editor {
        background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
        border: 1px solid var(--divider-color);
        border-radius: 10px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        margin-top: 12px;
        padding: 10px 14px 12px;
      }
      .editor-header {
        align-items: center;
        display: flex;
        gap: 6px;
      }
      .spacer {
        flex: 1;
      }
      .swatch {
        background: var(--block-color);
        border-radius: 3px;
        flex-shrink: 0;
        height: 12px;
        width: 12px;
      }
      .editor {
        container-type: inline-size;
      }
      @container (max-width: 360px) {
        .split-label {
          display: none;
        }
        button.split {
          padding: 0;
          width: 36px;
        }
      }
      .range {
        white-space: nowrap;
        font-size: 14px;
        font-variant-numeric: tabular-nums;
        font-weight: 700;
        min-width: 0;
      }
      .controls {
        align-items: center;
        display: flex;
        flex-wrap: wrap;
        gap: 8px 20px;
      }
      .group {
        align-items: center;
        display: flex;
        gap: 6px;
      }
      .temperature {
        font-size: 22px;
        font-variant-numeric: tabular-nums;
        font-weight: 700;
        min-width: 4.2em;
        text-align: center;
      }
      .off {
        align-items: center;
        cursor: pointer;
        display: flex;
        font-size: 13px;
        font-weight: 600;
        gap: 6px;
        margin-inline-start: 4px;
        min-height: 40px;
      }
      .off input {
        accent-color: var(--primary-color);
        height: 18px;
        margin: 0;
        width: 18px;
      }
      /* Phones: one full-width row for the temperature, one each for start and end. */
      @container (max-width: 520px) {
        .controls {
          align-items: stretch;
          flex-direction: column;
          gap: 10px;
        }
        .group {
          width: 100%;
        }
        .group.temp .temperature {
          flex: 1;
        }
        .group.temp button.round {
          height: 48px;
          width: 48px;
        }
        .group.time button.small {
          height: 44px;
          width: 56px;
        }
        .group.time .time-value {
          flex: 1;
          font-size: 16px;
        }
        .group.time .time-label {
          font-size: 13px;
          min-width: 3.6em;
        }
      }
      .time-label {
        font-size: 12px;
        margin-inline-end: 2px;
        min-width: 2.6em;
      }
      .time-value {
        font-size: 13px;
        font-variant-numeric: tabular-nums;
        font-weight: 700;
        min-width: 3.2em;
        text-align: center;
      }
      button.round,
      button.outlined,
      button.plain {
        align-items: center;
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border: 1px solid var(--divider-color);
        color: var(--primary-text-color);
        cursor: pointer;
        display: inline-flex;
        font: inherit;
        font-size: 12px;
        font-weight: 600;
        gap: 4px;
        justify-content: center;
        padding: 0 10px;
      }
      button.round {
        border-radius: 50%;
        height: 40px;
        padding: 0;
        width: 40px;
      }
      button.outlined {
        border-radius: 8px;
        height: 36px;
      }
      button.small {
        padding: 0;
        width: 34px;
      }
      button.icon {
        padding: 0;
        width: 36px;
      }
      button.plain {
        background: none;
        border-color: transparent;
        border-radius: 8px;
        color: var(--secondary-text-color);
        height: 36px;
      }
      button.danger {
        color: var(--error-color);
      }
      button[disabled] {
        cursor: default;
        opacity: 0.4;
      }
      button:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 1px;
      }
      ha-svg-icon {
        --mdc-icon-size: 18px;
      }
    `]}};t([pt({attribute:!1})],Oe.prototype,"blocks",void 0),t([pt()],Oe.prototype,"unit",void 0),t([pt({attribute:!1})],Oe.prototype,"limits",void 0),t([pt({type:Boolean})],Oe.prototype,"canTurnOff",void 0),t([pt()],Oe.prototype,"language",void 0),t([pt({type:Boolean})],Oe.prototype,"h12",void 0),t([pt({type:Boolean})],Oe.prototype,"readOnly",void 0),t([pt({attribute:!1})],Oe.prototype,"now",void 0),t([pt({attribute:!1})],Oe.prototype,"localize",void 0),t([ut()],Oe.prototype,"_selected",void 0),t([ut()],Oe.prototype,"_drag",void 0),t([ut()],Oe.prototype,"_width",void 0),Oe=t([wt("shs-timeline-editor")],Oe);let Te=class extends lt{constructor(){super(...arguments),this.others=[],this.days=[...fe],this.unit="°C",this.limits={min:5,max:30,step:.5},this.canTurnOff=!0,this.language="en",this.h12=!1,this.readOnly=!1,this.now=null}_dayName(t,e="long"){const s=fe.indexOf(t);return"narrow"===e?new Intl.DateTimeFormat(this.language,{weekday:"narrow"}).format(new Date(2024,0,1+s)):Ee(this.language,s,e)}_daysLabel(){const{days:t}=this.program;return 7===t.length?this.localize("programs.every_day"):t.length?this.days.filter(e=>t.includes(e)).map(t=>this._dayName(t,"short")).join(" · "):this.localize("programs.no_days")}render(){const t=this.program.name,e=null!==this.now;return B`
      <ha-card class=${e?"active":""}>
        <div class="header">
          <div class="title">
            <h3>
              ${t}${e?B`<span class="badge">${this.localize("programs.active")}</span>`:W}
            </h3>
            <span class="secondary">${this._daysLabel()}</span>
          </div>
          ${this.readOnly?W:B`<ha-icon-button
                  .path=${Dt}
                  .label=${this.localize("programs.rename",{name:t})}
                  @click=${()=>vt(this,"rename")}
                ></ha-icon-button>
                <ha-icon-button
                  .path=${"M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z"}
                  .label=${this.localize("programs.duplicate",{name:t})}
                  @click=${()=>vt(this,"duplicate")}
                ></ha-icon-button>
                <ha-icon-button
                  .path=${Lt}
                  .label=${this.localize("programs.delete",{name:t})}
                  @click=${()=>vt(this,"delete")}
                ></ha-icon-button>`}
        </div>

        <div class="days" role="group" aria-label=${this._daysLabel()}>
          ${this.days.map(t=>{const e=this.program.days.includes(t),s=e?void 0:this.others.find(e=>e.days.includes(t)),i=this._dayName(t),a=e?this.localize("programs.day_mine",{day:i}):s?this.localize("programs.day_other",{day:i,program:s.name}):this.localize("programs.day_free",{day:i});return B`<button
              class="day ${e?"mine":s?"other":"free"}"
              aria-pressed=${e}
              aria-label=${a}
              title=${a}
              ?disabled=${this.readOnly}
              @click=${()=>vt(this,"day-toggled",{day:t})}
            >
              ${this._dayName(t,"narrow")}
            </button>`})}
        </div>

        <shs-timeline-editor
          .blocks=${this.program.blocks}
          .unit=${this.unit}
          .limits=${this.limits}
          .canTurnOff=${this.canTurnOff}
          .language=${this.language}
          .h12=${this.h12}
          .readOnly=${this.readOnly}
          .now=${this.now}
          .localize=${this.localize}
        ></shs-timeline-editor>
      </ha-card>
    `}static{this.styles=[Ct,n`
      :host {
        display: block;
      }
      ha-card {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 12px 16px 14px;
      }
      ha-card.active {
        border: 2px solid var(--primary-color);
      }
      .badge {
        background: var(--primary-color);
        border-radius: 10px;
        color: var(--text-primary-color);
        display: inline-block;
        font-size: 12px;
        font-weight: 500;
        margin-left: 8px;
        padding: 2px 8px;
        vertical-align: middle;
      }
      .header {
        align-items: center;
        display: flex;
        gap: 0;
      }
      .title {
        display: flex;
        flex: 1;
        flex-direction: column;
        min-width: 0;
      }
      h3 {
        font-size: 16px;
        font-weight: 600;
        margin: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .title .secondary {
        font-size: 13px;
      }
      ha-icon-button {
        --mdc-icon-button-size: 40px;
        --mdc-icon-size: 20px;
        color: var(--secondary-text-color);
      }
      .days {
        display: flex;
        gap: 4px;
        max-width: 360px;
      }
      .day {
        border-radius: 20px;
        box-sizing: border-box;
        cursor: pointer;
        flex: 1 1 0;
        font: inherit;
        font-size: 13px;
        font-weight: 700;
        height: 40px;
        min-width: 0;
        padding: 0;
      }
      .day.mine {
        background: var(--primary-color);
        border: 2px solid var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .day.other {
        background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
        border: 2px solid transparent;
        color: var(--secondary-text-color);
      }
      .day.free {
        background: none;
        border: 2px dashed var(--warning-color, #b4410b);
        color: var(--warning-color, #b4410b);
      }
      .day:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
      .day[disabled] {
        cursor: default;
      }
    `]}};t([pt({attribute:!1})],Te.prototype,"program",void 0),t([pt({attribute:!1})],Te.prototype,"others",void 0),t([pt({attribute:!1})],Te.prototype,"days",void 0),t([pt()],Te.prototype,"unit",void 0),t([pt({attribute:!1})],Te.prototype,"limits",void 0),t([pt({type:Boolean})],Te.prototype,"canTurnOff",void 0),t([pt()],Te.prototype,"language",void 0),t([pt({type:Boolean})],Te.prototype,"h12",void 0),t([pt({type:Boolean})],Te.prototype,"readOnly",void 0),t([pt({attribute:!1})],Te.prototype,"now",void 0),t([pt({attribute:!1})],Te.prototype,"localize",void 0),Te=t([wt("shs-program-card")],Te);let He=class extends lt{constructor(){super(...arguments),this.entityId="",this.until="",this.forced=!1,this._busy=!1}async _resume(){this._busy=!0;try{await(t=this.hass,e=this.entityId,t.callWS({type:`${mt}/room/resume`,entity_id:e}))}catch(t){_t(this,this.localize("error.resume",{error:t?.message??String(t)}))}finally{this._busy=!1}var t,e}render(){return B`
      <div class="text" role="status">
        <strong
          ><ha-svg-icon class="hand" .path=${"M21 7C21 5.62 19.88 4.5 18.5 4.5C18.33 4.5 18.16 4.5 18 4.55V4C18 2.62 16.88 1.5 15.5 1.5C15.27 1.5 15.04 1.53 14.83 1.59C14.46 .66 13.56 0 12.5 0C11.27 0 10.25 .89 10.04 2.06C9.87 2 9.69 2 9.5 2C8.12 2 7 3.12 7 4.5V10.39C6.66 10.08 6.24 9.85 5.78 9.73L5 9.5C4.18 9.29 3.31 9.61 2.82 10.35C2.44 10.92 2.42 11.66 2.67 12.3L5.23 18.73C6.5 21.91 9.57 24 13 24C17.42 24 21 20.42 21 16V7M19 16C19 19.31 16.31 22 13 22C10.39 22 8.05 20.41 7.09 18L4.5 11.45L5 11.59C5.5 11.71 5.85 12.05 6 12.5L7 15H9V4.5C9 4.22 9.22 4 9.5 4S10 4.22 10 4.5V12H12V2.5C12 2.22 12.22 2 12.5 2S13 2.22 13 2.5V12H15V4C15 3.72 15.22 3.5 15.5 3.5S16 3.72 16 4V12H18V7C18 6.72 18.22 6.5 18.5 6.5S19 6.72 19 7V16Z"}></ha-svg-icon>${this.localize(this.forced?"room.forced":"room.overridden")}</strong
        >
        <span class="detail"
          >${this.forced?this.localize("room.forced_until",{time:this.until}):this.until?this.localize("room.overridden_until",{time:this.until}):this.localize("room.overridden_hint")}</span
        >
      </div>
      <button class="resume" ?disabled=${this._busy} @click=${this._resume}>
        <ha-svg-icon .path=${"M18,11V12.5C21.19,12.5 23.09,16.05 21.33,18.71L20.24,17.62C21.06,15.96 19.85,14 18,14V15.5L15.75,13.25L18,11M18,22V20.5C14.81,20.5 12.91,16.95 14.67,14.29L15.76,15.38C14.94,17.04 16.15,19 18,19V17.5L20.25,19.75L18,22M19,3H18V1H16V3H8V1H6V3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H14C13.36,20.45 12.86,19.77 12.5,19H5V8H19V10.59C19.71,10.7 20.39,10.94 21,11.31V5A2,2 0 0,0 19,3Z"}></ha-svg-icon>${this.localize(this.forced?"common.cancel":"room.resume")}
      </button>
    `}static{this.styles=[Ct,n`
      :host {
        --shs-manual: var(--warning-color, #ff9800);
        background: color-mix(in srgb, var(--shs-manual) 14%, transparent);
        border-inline-start: 4px solid var(--shs-manual);
        border-radius: 10px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 10px 12px;
      }
      .text {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      strong {
        align-items: center;
        color: color-mix(in srgb, var(--shs-manual) 70%, var(--primary-text-color));
        display: inline-flex;
        font-size: 15px;
        gap: 6px;
      }
      .detail {
        font-size: 13px;
        line-height: 1.35;
      }
      .resume {
        align-items: center;
        align-self: flex-start;
        background: var(--shs-manual);
        border: none;
        border-radius: 18px;
        color: #1f2a37;
        cursor: pointer;
        display: inline-flex;
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        gap: 6px;
        min-height: 36px;
        padding: 0 14px;
      }
      .resume:hover:not([disabled]),
      .resume:focus-visible {
        filter: brightness(0.94);
        outline: none;
      }
      .resume[disabled] {
        cursor: default;
        opacity: 0.6;
      }
      ha-svg-icon {
        --mdc-icon-size: 18px;
      }
    `]}};t([pt({attribute:!1})],He.prototype,"hass",void 0),t([pt()],He.prototype,"entityId",void 0),t([pt({attribute:!1})],He.prototype,"localize",void 0),t([pt()],He.prototype,"until",void 0),t([pt({type:Boolean})],He.prototype,"forced",void 0),t([ut()],He.prototype,"_busy",void 0),He=t([wt("shs-resume-row")],He);const Me=[31,29,31,30,31,30,31,31,30,31,30,31],Le=366,Pe=t=>{const[e,s]=t.split("-").map(Number);return[e,s]},De=([t,e])=>`${String(t).padStart(2,"0")}-${String(e).padStart(2,"0")}`,Ve=([t,e])=>Me.slice(0,t-1).reduce((t,e)=>t+e,0)+e,Ie=t=>{let e=t,s=0;for(;e>Me[s];)e-=Me[s],s++;return[s+1,e]},Ne=(t,e)=>t[0]-e[0]||t[1]-e[1],Ue=t=>{const e=Ve(Pe(t.start)),s=Ve(Pe(t.end));return e<=s?[[e,s]]:[[e,Le],[1,s]]},Re=(t,e,s="long")=>{const[i,a]=Pe(t);return new Intl.DateTimeFormat(e,{day:"numeric",month:s}).format(new Date(2024,i-1,a))},Fe=()=>Math.random().toString(36).slice(2,10),je=["#2f6fca","#23794a","#b7791f","#a85b14","#7a4cc2","#b23a48"];let Be=class extends lt{constructor(){super(...arguments),this.seasons=[],this.selected=null,this.today=null,this.language="en"}render(){const t=(e=this.language,Array.from({length:12},(t,s)=>new Intl.DateTimeFormat(e,{month:"narrow"}).format(new Date(2024,s,1))));var e;const s=Me.map(t=>t/Le);return B`
      <div class="months" aria-hidden="true">
        ${t.map((t,e)=>B`<span style="width:${100*s[e]}%">${t}</span>`)}
      </div>
      <div class="bar">
        ${this.seasons.flatMap(t=>Ue(t).map(([e,s])=>{const i=(s-e+1)/Le;return B`<button
              class=${t.id===this.selected?"selected":""}
              style="left:${(e-1)/Le*100}%;width:${100*i}%;background:${t.color??"#607d8b"}"
              aria-label=${this.localize("seasons.select",{name:t.name})}
              aria-pressed=${t.id===this.selected}
              @click=${()=>vt(this,"select",{id:t.id})}
            >
              <span>${t.name}</span>
            </button>`}))}
        ${null===this.today?W:B`<div class="today" style="left:${(this.today-.5)/Le*100}%"></div>`}
      </div>
    `}static{this.styles=n`
    :host {
      display: block;
    }
    .months {
      color: var(--secondary-text-color);
      display: flex;
      font-size: 10px;
      margin-bottom: 4px;
      text-align: center;
    }
    .months span {
      overflow: hidden;
    }
    .bar {
      background: var(--divider-color);
      border-radius: 8px;
      height: 34px;
      position: relative;
    }
    button {
      border: none;
      border-radius: 6px;
      bottom: 0;
      color: #fff;
      container-type: inline-size;
      cursor: pointer;
      font: inherit;
      font-size: 11px;
      font-weight: 600;
      overflow: hidden;
      padding: 0;
      position: absolute;
      top: 0;
      white-space: nowrap;
    }
    button.selected {
      outline: 2px solid var(--primary-text-color);
      outline-offset: 2px;
      z-index: 1;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    @container (max-width: 56px) {
      button span {
        visibility: hidden;
      }
    }
    .today {
      background: var(--primary-text-color);
      border-radius: 1px;
      bottom: -6px;
      pointer-events: none;
      position: absolute;
      top: -6px;
      transform: translateX(-1px);
      width: 2px;
      z-index: 2;
    }
  `}};t([pt({attribute:!1})],Be.prototype,"seasons",void 0),t([pt()],Be.prototype,"selected",void 0),t([pt({attribute:!1})],Be.prototype,"today",void 0),t([pt()],Be.prototype,"language",void 0),t([pt({attribute:!1})],Be.prototype,"localize",void 0),Be=t([wt("shs-season-bar")],Be);let Ze=class extends lt{constructor(){super(...arguments),this.open=!1,this.heading="",this.description="",this.emptyText="",this.confirmLabel="",this.multiple=!1,this.entityIds=[],this._selected=new Set}willUpdate(t){t.has("open")&&this.open&&(this._selected=new Set)}_toggle(t,e){const s=new Set(this._selected);e?s.add(t):s.delete(t),this._selected=s}_pick(t){vt(this,"picked",{entityIds:t})}render(){const t=[...this.entityIds].sort((t,e)=>$t(this.hass,t).localeCompare($t(this.hass,e)));return B`<shs-dialog .open=${this.open} .heading=${this.heading} @closed=${()=>vt(this,"closed")}>
      ${this.description?B`<p class="secondary">${this.description}</p>`:W}
      ${t.length?B`<ul>
            ${t.map(t=>{const e=((t,e)=>{const s=t.entities?.[e],i=s?.area_id??(s?.device_id?t.devices?.[s.device_id]?.area_id:void 0);return i?t.areas?.[i]?.name:void 0})(this.hass,t),s=B`<span class="name">${$t(this.hass,t)}</span>
                <span class="secondary">${e?`${e} · `:""}${t}</span>`;return B`<li>
                ${this.multiple?B`<label class="item">
                      <input
                        type="checkbox"
                        .checked=${this._selected.has(t)}
                        @change=${e=>this._toggle(t,e.target.checked)}
                      />
                      <span class="text">${s}</span>
                    </label>`:B`<button class="item" @click=${()=>this._pick([t])}>
                      <ha-svg-icon .path=${It}></ha-svg-icon>
                      <span class="text">${s}</span>
                    </button>`}
              </li>`})}
          </ul>`:B`<p class="secondary">${this.emptyText}</p>`}
      <button slot="actions" class="text-button" @click=${()=>vt(this,"closed")}>
        ${this.localize("common.cancel")}
      </button>
      ${this.multiple?B`<button
            slot="actions"
            class="filled-button"
            ?disabled=${!this._selected.size}
            @click=${()=>this._pick([...this._selected])}
          >
            ${this.confirmLabel}
          </button>`:W}
    </shs-dialog>`}static{this.styles=[Ct,n`
      p {
        margin: 0 0 12px;
      }
      ul {
        list-style: none;
        margin: 0 -8px;
        padding: 0;
      }
      .item {
        align-items: center;
        background: none;
        border: none;
        border-radius: 8px;
        box-sizing: border-box;
        color: inherit;
        cursor: pointer;
        display: flex;
        font: inherit;
        gap: 16px;
        padding: 10px 8px;
        text-align: start;
        width: 100%;
      }
      .item:hover,
      .item:focus-visible {
        background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
        outline: none;
      }
      input {
        accent-color: var(--primary-color);
        height: 18px;
        width: 18px;
      }
      ha-svg-icon {
        color: var(--state-climate-heat-color, var(--state-icon-color));
        flex-shrink: 0;
      }
      .text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .text .secondary {
        font-size: 13px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `]}};t([pt({attribute:!1})],Ze.prototype,"hass",void 0),t([pt({type:Boolean})],Ze.prototype,"open",void 0),t([pt()],Ze.prototype,"heading",void 0),t([pt()],Ze.prototype,"description",void 0),t([pt()],Ze.prototype,"emptyText",void 0),t([pt()],Ze.prototype,"confirmLabel",void 0),t([pt({type:Boolean})],Ze.prototype,"multiple",void 0),t([pt({attribute:!1})],Ze.prototype,"entityIds",void 0),t([pt({attribute:!1})],Ze.prototype,"localize",void 0),t([ut()],Ze.prototype,"_selected",void 0),Ze=t([wt("shs-entity-picker-dialog")],Ze);const We=2024,qe=t=>`2024-${t}`,Xe=t=>t.slice(5);let Ke=class extends lt{constructor(){super(...arguments),this.open=!1,this.season=null,this.seasons=[],this._draft={id:"",name:"",start:"10-15",end:"04-15",color:je[0]}}willUpdate(t){t.has("open")&&this.open&&(this._draft=this.season?{...this.season}:{id:Fe(),name:"",start:"10-15",end:"04-15",color:je[this.seasons.length%je.length]})}_set(t){this._draft={...this._draft,...t}}render(){const t=this._draft,e=((t,e)=>{const s=new Set;for(const[e,i]of Ue(t))for(let t=e;t<=i;t++)s.add(t);return e.find(e=>e.id!==t.id&&Ue(e).some(([t,e])=>{for(let i=t;i<=e;i++)if(s.has(i))return!0;return!1}))})(t,this.seasons),s=t.name.trim().length>0&&!e;return B`<shs-dialog
      .open=${this.open}
      .heading=${this.localize(this.season?"season_dialog.edit":"season_dialog.new")}
      @closed=${()=>vt(this,"closed")}
    >
      <div class="form">
        <label class="field">
          <span>${this.localize("season_dialog.name")}</span>
          <input
            type="text"
            maxlength="50"
            .value=${t.name}
            @input=${t=>this._set({name:t.target.value})}
          />
        </label>
        <div class="field">
          <span id="color-label">${this.localize("season_dialog.color")}</span>
          <div class="colors" role="radiogroup" aria-labelledby="color-label">
            ${je.map(e=>B`<button
                role="radio"
                aria-checked=${t.color===e}
                aria-label=${e}
                class=${t.color===e?"selected":""}
                style="background:${e}"
                @click=${()=>this._set({color:e})}
              ></button>`)}
          </div>
        </div>
        <div class="dates">
          <label class="field">
            <span>${this.localize("season_dialog.start")}</span>
            <input
              type="date"
              min="${We}-01-01"
              max="${We}-12-31"
              .value=${qe(t.start)}
              @change=${t=>{const e=t.target.value;e&&this._set({start:Xe(e)})}}
            />
          </label>
          <label class="field">
            <span>${this.localize("season_dialog.end")}</span>
            <input
              type="date"
              min="${We}-01-01"
              max="${We}-12-31"
              .value=${qe(t.end)}
              @change=${t=>{const e=t.target.value;e&&this._set({end:Xe(e)})}}
            />
          </label>
        </div>
        <p class="secondary note">
          ${this.localize("season_dialog.year")}
          ${i=t,Ne(Pe(i.start),Pe(i.end))>0?this.localize("season_dialog.wraps"):W}
        </p>
        ${e?B`<p class="error note" role="alert">
              ${this.localize("season_dialog.overlap",{name:e.name})}
            </p>`:W}
      </div>
      ${this.season?B`<button
            slot="secondary"
            class="text-button danger"
            @click=${()=>vt(this,"delete",{season:this.season})}
          >
            ${this.localize("season_dialog.delete")}
          </button>`:W}
      <button slot="actions" class="text-button" @click=${()=>vt(this,"closed")}>
        ${this.localize("common.cancel")}
      </button>
      <button
        slot="actions"
        class="filled-button"
        ?disabled=${!s}
        @click=${()=>vt(this,"save",{season:{...t,name:t.name.trim()}})}
      >
        ${this.localize("common.save")}
      </button>
    </shs-dialog>`;var i}static{this.styles=[Ct,n`
      .form {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .field {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 6px;
        font-size: 13px;
        font-weight: 600;
      }
      input[type="text"],
      input[type="date"] {
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        box-sizing: border-box;
        color: var(--primary-text-color);
        color-scheme: light dark;
        font: inherit;
        font-weight: 400;
        height: 44px;
        padding: 0 10px;
        width: 100%;
      }
      .dates {
        display: flex;
        gap: 12px;
      }
      .colors {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .colors button {
        border: 3px solid transparent;
        border-radius: 50%;
        cursor: pointer;
        height: 36px;
        width: 36px;
      }
      .colors button.selected {
        border-color: var(--primary-text-color);
      }
      .note {
        font-size: 13px;
        margin: 0;
      }
    `]}};t([pt({type:Boolean})],Ke.prototype,"open",void 0),t([pt({attribute:!1})],Ke.prototype,"season",void 0),t([pt({attribute:!1})],Ke.prototype,"seasons",void 0),t([pt({attribute:!1})],Ke.prototype,"localize",void 0),t([ut()],Ke.prototype,"_draft",void 0),Ke=t([wt("shs-season-dialog")],Ke);const Je=t=>{try{const e=new Intl.DateTimeFormat("en-US",{timeZone:t,month:"numeric",day:"numeric"}).formatToParts(new Date),s=t=>Number(e.find(e=>e.type===t)?.value);return[s("month"),s("day")]}catch{const t=new Date;return[t.getMonth()+1,t.getDate()]}};let Ge=class extends lt{constructor(){super(...arguments),this.narrow=!1,this._drafts={},this._addOpen=!1,this._removeOpen=!1,this._resetOpen=!1,this._seasonDialog=null,this._deleteSeason=null,this._deleteProgram=null,this._rename=null,this._timers=new Map,this._inflight=new Map}disconnectedCallback(){super.disconnectedCallback();for(const t of[...this._timers.keys()])this._flush(t)}willUpdate(t){if(!t.has("state"))return;const e=Object.fromEntries(Object.entries(this._drafts).filter(([t])=>this._timers.has(t)||this._inflight.has(t)));Object.keys(e).length!==Object.keys(this._drafts).length&&(this._drafts=e),!this._room&&this.state.rooms.length&&(this._entityId=this.state.rooms[0].entity_id),this._season||(this._seasonId=this.state.season??this.state.seasons[0]?.id)}get _readOnly(){return!this.hass.user?.is_admin}get _room(){return this.state.rooms.find(t=>t.entity_id===this._entityId)}get _season(){return this.state.seasons.find(t=>t.id===this._seasonId)}_key(t){return`${this._entityId}|${t}`}_programs(t,e){return this._drafts[`${t.entity_id}|${e}`]??t.programs[e]??[]}_error(t){_t(this,this.localize("error.save",{error:t?.message??String(t)}))}async _call(t){try{await t}catch(t){this._error(t)}}_setPrograms(t,e,s=700){const i=this._key(t);this._drafts={...this._drafts,[i]:e};const a=this._timers.get(i);void 0!==a&&clearTimeout(a),this._timers.set(i,window.setTimeout(()=>this._flush(i),s))}async _flush(t){const e=this._timers.get(t);void 0!==e&&clearTimeout(e),this._timers.delete(t);const s=this._drafts[t];if(!s)return;const[i,a]=t.split("|");this._inflight.set(t,(this._inflight.get(t)??0)+1);try{await gt(this.hass,i,{programs:{[a]:s}})}catch(t){this._error(t)}finally{const e=(this._inflight.get(t)??1)-1;if(e>0?this._inflight.set(t,e):this._inflight.delete(t),!this._timers.has(t)&&!this._inflight.has(t)){const{[t]:e,...s}=this._drafts;this._drafts=s}}}_updateProgram(t,e,s,i,a){this._setPrograms(t,e.map(t=>t.id===s?{...t,...i}:t),a)}_toggleDay(t,e,s,i){const a=!e.find(t=>t.id===s).days.includes(i);this._setPrograms(t,e.map(t=>{return t.id===s?{...t,days:a?(e=[...t.days,i],fe.filter(t=>e.includes(t))):t.days.filter(t=>t!==i)}:a?{...t,days:t.days.filter(t=>t!==i)}:t;var e}),0)}_addProgram(t,e){const s=((t,e)=>e.filter(e=>!t.some(t=>t.days.includes(e))))(e,fe),i=this.localize(7===s.length?"programs.every_day":"programs.new_name");var a;this._setPrograms(t,[...e,{id:Fe(),name:i,days:s,blocks:(a=this.state.unit,a===Yt?[{start:"00:00",temperature:63},{start:"06:30",temperature:68},{start:"22:30",temperature:63}]:[{start:"00:00",temperature:17},{start:"06:30",temperature:20},{start:"22:30",temperature:17}])}],0)}_duplicate(t,e,s){const i={id:Fe(),name:this.localize("programs.copy",{name:s.name}).slice(0,50),days:[],blocks:s.blocks.map(t=>({...t}))},a=e.indexOf(s);this._setPrograms(t,[...e.slice(0,a+1),i,...e.slice(a+1)],0)}async _saveSeason(t){this._seasonDialog=null;const e=this.state.seasons.some(e=>e.id===t.id),s=e?this.state.seasons.map(e=>e.id===t.id?t:e):[...this.state.seasons,t];await this._call(yt(this.hass,s)),this._seasonId=t.id}_discard(t){const e={...this._drafts};for(const s of new Set([...Object.keys(e),...this._timers.keys()])){const[i,a]=s.split("|");if(!t(i,a))continue;const o=this._timers.get(s);void 0!==o&&clearTimeout(o),this._timers.delete(s),delete e[s]}this._drafts=e}async _removeSeason(t){this._deleteSeason=null,this._discard((e,s)=>s===t.id),await this._call(yt(this.hass,this.state.seasons.filter(e=>e.id!==t.id))),this._seasonId===t.id&&(this._seasonId=void 0)}async _addRoom(t){this._addOpen=!1;try{await((t,e)=>t.callWS({type:`${mt}/room/add`,entity_id:e}))(this.hass,t),this._entityId=t}catch(t){this._error(t)}}async _removeRoom(){this._removeOpen=!1;const t=this._entityId;this._entityId=void 0,this._discard(e=>e===t),await this._call(((t,e)=>t.callWS({type:`${mt}/room/remove`,entity_id:e}))(this.hass,t))}render(){const t=this.narrow||"always_hidden"===this.hass.dockedSidebar,e=this._room;return B`
      <div class="toolbar">
        ${t?B`<ha-icon-button
              .path=${"M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z"}
              .label=${"Menu"}
              @click=${()=>vt(this,"hass-toggle-menu")}
            ></ha-icon-button>`:W}
        <div class="title">${this.localize("title")}</div>
        <label class="away">
          <span>${this.localize("away.label")}</span>
          ${Et(this.state.away,t=>this._call(((t,e)=>t.callWS({type:`${mt}/away/set`,away:e}))(this.hass,t)),this.localize("away.label"))}
        </label>
      </div>

      <div class="content">
        ${this._readOnly?B`<p class="secondary notice">${this.localize("read_only")}</p>`:W}
        ${e?this._renderEntity(e):this._renderEmpty()} ${this._renderSeasons()}
        ${e?B`<div class="columns">
              <div class="side">
                ${this._renderNow(e)}
                <shs-days-off
                  .hass=${this.hass}
                  .localize=${this.localize}
                  .daysOff=${this.state.days_off}
                  .vacations=${this.state.vacations}
                  .holidays=${this.state.holidays}
                ></shs-days-off>
              </div>
              <section class="programs">${this._renderPrograms(e)}</section>
            </div>`:W}
      </div>
      ${this._renderDialogs(e)}
    `}_renderEmpty(){return B`<ha-card class="empty">
      <ha-svg-icon .path=${It}></ha-svg-icon>
      <h2>${this.localize("entity.none_title")}</h2>
      <p class="secondary">${this.localize("entity.none_text")}</p>
      ${this._readOnly?W:B`<button class="filled-button" @click=${()=>this._addOpen=!0}>
            ${this.localize("entity.add")}
          </button>`}
    </ha-card>`}_renderEntity(t){const e=this.hass.states[t.entity_id],s=e?.attributes.current_temperature,i=this.state.unit;return B`<ha-card class="entity">
      <div class="entity-main">
        <label class="field-label" for="entity">${this.localize("entity.label")}</label>
        ${this.state.rooms.length>1?B`<select
              id="entity"
              .value=${t.entity_id}
              @change=${t=>this._entityId=t.target.value}
            >
              ${this.state.rooms.map(e=>B`<option value=${e.entity_id} ?selected=${e.entity_id===t.entity_id}>
                    ${$t(this.hass,e.entity_id)} · ${e.entity_id}
                  </option>`)}
            </select>`:B`<div id="entity" class="entity-name">
              ${$t(this.hass,t.entity_id)} <span class="secondary">· ${t.entity_id}</span>
            </div>`}
        ${"number"==typeof s?B`<span class="secondary small"
              >${this.localize("entity.measured",{temperature:oe(s,i,.1,!1,this.hass.locale.language)})}</span
            >`:W}
      </div>
      <div class="entity-actions">
        <label class="switch-label">
          <span class="small">${this.localize("entity.enabled")}</span>
          ${Et(t.enabled,e=>this._call(gt(this.hass,t.entity_id,{enabled:e})),this.localize("entity.enabled"),this._readOnly)}
        </label>
        ${this._readOnly?W:B`<ha-icon-button
                .path=${Vt}
                .label=${this.localize("entity.add")}
                @click=${()=>this._addOpen=!0}
              ></ha-icon-button>
              <ha-icon-button
                .path=${Lt}
                .label=${this.localize("entity.remove")}
                @click=${()=>this._removeOpen=!0}
              ></ha-icon-button>`}
      </div>
    </ha-card>`}_renderSeasons(){const t=this.hass.locale.language,e=Ve(Je(this.hass.config.time_zone)),s=(t=>{const e=new Array(367).fill(!1);for(const s of t)for(const[t,i]of Ue(s))for(let s=t;s<=i;s++)e[s]=!0;const s=[];let i=1;for(;i<=Le;){if(e[i]){i++;continue}let t=i;for(;t+1<=Le&&!e[t+1];)t++;s.push([i,t]),i=t+1}return s})(this.state.seasons),i=s.map(([e,s])=>`${Re(De(Ie(e)),t,"short")} – ${Re(De(Ie(s)),t,"short")}`).join(", "),a=this._room;return B`<ha-card class="seasons">
      <div class="section-header">
        <div class="heading">
          <h2>${this.localize("seasons.title")}</h2>
          <span class="secondary small">${this.localize("seasons.subtitle")}</span>
        </div>
        ${this._readOnly?W:B`<button class="outlined-button" @click=${()=>this._resetOpen=!0}>
                <ha-svg-icon .path=${"M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z"}></ha-svg-icon>${this.localize("seasons.reset")}
              </button>
              <button class="filled-button small" @click=${()=>this._seasonDialog={season:null}}>
                <ha-svg-icon .path=${Vt}></ha-svg-icon>${this.localize("seasons.new")}
              </button>`}
      </div>
      <shs-season-bar
        .seasons=${this.state.seasons}
        .selected=${this._seasonId??null}
        .today=${e}
        .language=${t}
        .localize=${this.localize}
        @select=${t=>this._seasonId=t.detail.id}
      ></shs-season-bar>
      <span class="secondary small">
        ${s.length?this.localize("seasons.outside",{ranges:i}):this.localize("seasons.always")}
      </span>
      <div class="season-list">
        ${this.state.seasons.map(e=>{const s=a?this._programs(a,e.id).length:0,i=a?0===s?this.localize("seasons.programs_none"):1===s?this.localize("seasons.programs_one"):this.localize("seasons.programs",{count:String(s)}):"",o=e.id===this._seasonId;return B`<div class="season ${o?"selected":""}" style="--season-color:${e.color??"#607d8b"}">
            <button class="season-select" aria-pressed=${o} @click=${()=>this._seasonId=e.id}>
              <span class="dot"></span>
              <span class="season-text">
                <span class="season-name"
                  >${e.name}
                  ${e.id===this.state.season?B`<span class="badge">${this.localize("seasons.today")}</span>`:W}</span
                >
                <span class="secondary small"
                  >${Re(e.start,t,"short")} → ${Re(e.end,t,"short")}${i?` · ${i}`:""}</span
                >
              </span>
            </button>
            ${this._readOnly?W:B`<ha-icon-button
                  .path=${Dt}
                  .label=${this.localize("seasons.edit",{name:e.name})}
                  @click=${()=>this._seasonDialog={season:e}}
                ></ha-icon-button>`}
          </div>`})}
      </div>
    </ha-card>`}_renderNow(t){const e=this.state.unit,s=this.hass.locale.language,i=se(this.hass.states[t.entity_id],e),a=t.status,o=this.state.seasons.find(t=>t.id===a.season),r=o?t.programs[o.id]?.find(t=>t.id===a.program):void 0,n=((t,e,s)=>{const{status:i}=t;if(!t.enabled&&!i.forced)return{text:e("status.disabled"),error:!1};if(i.last_error)return{text:e("status.error",{error:i.last_error}),error:!0};if(i.pending)return{text:e("status.pending"),error:!1};const a=i.forced?i.forced_temperature:i.temperature,o=i.forced?i.forced_until:i.end,r=null===a?null:oe(a,s.unit,s.step,!1,s.language);if(!o)return null===r?{text:e("status.constant_off"),error:!1}:{text:e("status.constant",{temperature:r}),error:!1};const n=Se(o,s.h12,s.timeZone);return null===r?{text:e("status.off_until",{time:n}),error:!1}:{text:e("status.until",{temperature:r,time:n}),error:!1}})(t,this.localize,{unit:e,step:.5,h12:we(this.hass),language:s,timeZone:this.hass.config.time_zone}),l=this._nextSeason(),d=we(this.hass),c=this.hass.config.time_zone,h=t=>t?Se(t,d,c):null,p=(t,e)=>t?this.localize("status.named",{name:t,status:e}):e,u=p(a.name,a.start||a.end?`${h(a.start)??"…"} – ${h(a.end)??"…"}`:this.localize("now.none")),m=null===a.end?this.localize("now.none"):`${h(a.end)} → ${p(a.next_name,null===a.next_temperature?this.localize("now.off"):oe(a.next_temperature,e,.5,!1,s))}`,g=a.forced?a.forced_temperature:a.temperature,f=null===g?this.localize("now.off"):oe(g,e,.5,!1,s),b=this.hass.states[t.entity_id]?.attributes.preset_modes?.includes("away")?this.localize("away.preset"):this.localize("away.temperature",{temperature:oe(this.state.away_temperature,e,i.step,!1,s)}),y=a.forced,v=t.enabled&&a.overridden&&!this.state.away&&!y;return B`<ha-card class="now ${v?"overridden":""}">
      <div class="section-header">
        <h2>${this.localize("now.title")}</h2>
      </div>
      ${v?B`<shs-resume-row
            .hass=${this.hass}
            .entityId=${t.entity_id}
            .localize=${this.localize}
            .until=${h(a.end)??""}
          ></shs-resume-row>`:W}
      ${y?B`<shs-resume-row
            forced
            .hass=${this.hass}
            .entityId=${t.entity_id}
            .localize=${this.localize}
            .until=${h(a.forced_until)??""}
          ></shs-resume-row>`:W}
      ${this.state.away&&!y?B`<div class="away-banner">
            <strong>${this.localize("away.active")}</strong>
            <span class="small">${b}</span>
            <label class="back small"
              >${this.localize("away.back")}
              <input
                type="datetime-local"
                .value=${this._localInput(this.state.away_until)}
                @change=${t=>this._setReturn(t.target.value)}
              />
            </label>
            <span class="secondary small">${this.localize("away.back_hint")}</span>
          </div>`:B`<div class="big">
              ${v?B`<span class="value manual">${this._actualTarget(t)??f}</span>
                    <span class="secondary small"
                      >${null===a.temperature?this.localize("now.manual_off"):this.localize("now.manual",{scheduled:f})}</span
                    >`:B`<span class="value">${t.enabled||y?f:"—"}</span>
                    <span class="${n.error?"error":"secondary"} small">${n.text}</span>`}
            </div>
            <dl>
              <div>
                <dt>${this.localize("now.season")}</dt>
                <dd>${o?.name??this.localize("now.none")}</dd>
              </div>
              <div>
                <dt>${this.localize("now.program")}</dt>
                <dd>${r?.name??this.localize("now.none")}</dd>
              </div>
              <div>
                <dt>${this.localize("now.block")}</dt>
                <dd>${u}</dd>
              </div>
              <div>
                <dt>${this.localize("now.next")}</dt>
                <dd>${m}</dd>
              </div>
              <div>
                <dt>${this.localize("now.next_season")}</dt>
                <dd>
                  ${l?`${l.name} · ${Re(l.start,s)}`:this.localize("now.none")}
                </dd>
              </div>
            </dl>`}
      ${this.state.holiday?B`<span class="secondary small">${this.localize("now.holiday")}</span>`:W}
      <div class="boost">
        <span class="small"
          >${this.localize("room.boost",{temperature:oe(this.state.boost_temperature,e,i.step,!1,s)})}</span
        >
        <div>
          ${[1,2,3,4].map(e=>B`<button @click=${()=>this._boost(t.entity_id,e)}>${e} h</button>`)}
        </div>
      </div>
      ${v||y?W:B`<span class="secondary small">${this.localize("now.manual_hint")}</span>`}
    </ha-card>`}async _boost(t,e){try{await((t,e,s)=>t.callWS({type:`${mt}/room/boost`,entity_id:e,hours:s}))(this.hass,t,e)}catch(t){_t(this,this.localize("error.boost",{error:t?.message??String(t)}))}}_localInput(t){if(!t)return"";return new Date(t).toLocaleString("sv-SE",{timeZone:this.hass.config.time_zone}).slice(0,16).replace(" ","T")}async _setReturn(t){try{await(e=this.hass,s=t||null,e.callWS({type:`${mt}/away/return`,until:s}))}catch(t){_t(this,this.localize("error.save",{error:t?.message??String(t)}))}var e,s}_actualTarget(t){const e=this.hass.states[t.entity_id];if(!e)return null;if("off"===e.state)return this.localize("now.off");const s=e.attributes.temperature;return"number"==typeof s?oe(s,this.state.unit,.5,!1,this.hass.locale.language):null}_nextSeason(){const t=Ve(Je(this.hass.config.time_zone));let e,s=1/0;for(const i of this.state.seasons){const a=(Ve(Pe(i.start))-t+366)%366;a>0&&a<s&&(e=i,s=a)}return e}_renderPrograms(t){const e=this._season;if(!e)return W;const s=this._programs(t,e.id),i=this.hass.locale.language,a=this.state.unit,o=this.hass.states[t.entity_id],r=se(o,a),n=(t=>[...fe.slice(t),...fe.slice(0,t)])((t=>{const e=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],s=t.locale.first_weekday;if(s&&e.includes(s))return e.indexOf(s);try{const e=new Intl.Locale(t.locale.language),s=e.getWeekInfo?.()??e.weekInfo;if(s)return(s.firstDay+6)%7}catch{}return 0})(this.hass)),l=n.filter(t=>!s.some(e=>e.days.includes(t))),d=Ae(new Date,this.hass.config.time_zone),c=Je(this.hass.config.time_zone),h=((t,e)=>{const s=Pe(t.start),i=Pe(t.end);return Ne(s,i)<=0?Ne(s,e)<=0&&Ne(e,i)<=0:Ne(e,s)>=0||Ne(e,i)<=0})(e,c),p=(new Date).toLocaleDateString("sv-SE",{timeZone:this.hass.config.time_zone}),u=((t,e)=>e?"sun":fe[t])(d.weekday,this.state.holiday||this.state.vacations.includes(p)||he(this.state.days_off,p));return B`
      <div class="section-header">
        <div class="heading">
          <h2><span class="dot" style="--season-color:${e.color??"#607d8b"}"></span>${this.localize("programs.title",{season:e.name})}</h2>
          <span class="secondary small">${this.localize("programs.hint")}</span>
        </div>
        ${this._readOnly?W:B`<button class="filled-button small" @click=${()=>this._addProgram(e.id,s)}>
              <ha-svg-icon .path=${Vt}></ha-svg-icon>${this.localize("programs.new")}
            </button>`}
      </div>
      <div class="legend" aria-label=${this.localize("programs.legend")}>
        ${this._legend(a,i).map(({color:t,label:e})=>B`<span><span class="swatch" style="background:${t}"></span>${e}</span>`)}
      </div>
      ${s.length?l.length?B`<div class="warning" role="status">
              <ha-svg-icon .path=${Tt}></ha-svg-icon>${this.localize("programs.uncovered",{days:l.map(t=>Ee(i,fe.indexOf(t))).join(", ")})}
            </div>`:W:B`<div class="warning" role="status">
            <ha-svg-icon .path=${Tt}></ha-svg-icon>${this.localize("programs.empty")}
          </div>`}
      ${Jt(`${t.entity_id}|${e.id}`,Qt(s,t=>t.id,t=>B`<shs-program-card
          .program=${t}
          .others=${s.filter(e=>e.id!==t.id)}
          .days=${n}
          .unit=${a}
          .limits=${r}
          .canTurnOff=${(t=>!t||(t.attributes.hvac_modes??[]).includes("off"))(o)}
          .language=${i}
          .h12=${we(this.hass)}
          .readOnly=${this._readOnly}
          .now=${h&&t.days.includes(u)?d.minutes:null}
          .localize=${this.localize}
          @day-toggled=${i=>this._toggleDay(e.id,s,t.id,i.detail.day)}
          @blocks-changed=${i=>this._updateProgram(e.id,s,t.id,{blocks:i.detail.blocks})}
          @rename=${()=>this._rename={program:t,name:t.name}}
          @duplicate=${()=>this._duplicate(e.id,s,t)}
          @delete=${()=>this._deleteProgram=t}
        ></shs-program-card>`))}
    `}_legend(t,e){const s=t===Yt,i=i=>oe(s?Math.round(9*i/5+32):i,t,1,!0,e),a=re.map((t,e)=>{const s=re[e-1],a=s?t.upTo===1/0?`≥${i(s.upTo+1)}`:`${i(s.upTo+1).replace("°","")}–${i(t.upTo)}`:`≤${i(t.upTo)}`;return{color:`var(--shs-color-${t.name}, ${t.color})`,label:a}});return[...a,{color:`var(--shs-color-off, ${ne})`,label:this.localize("block.off")}]}_renderDialogs(t){const e=this._season,s=t&&e?this._programs(t,e.id):[],i=new Set(this.state.rooms.map(t=>t.entity_id)),a=t?$t(this.hass,t.entity_id):"";return B`
      <shs-entity-picker-dialog
        .hass=${this.hass}
        .open=${this._addOpen}
        .heading=${this.localize("entity.choose")}
        .emptyText=${this.localize("entity.no_thermostats")}
        .entityIds=${Object.keys(this.hass.states).filter(t=>t.startsWith("climate.")&&!i.has(t))}
        .localize=${this.localize}
        @closed=${()=>this._addOpen=!1}
        @picked=${t=>this._addRoom(t.detail.entityIds[0])}
      ></shs-entity-picker-dialog>

      <shs-season-dialog
        .open=${null!==this._seasonDialog}
        .season=${this._seasonDialog?.season??null}
        .seasons=${this.state.seasons}
        .localize=${this.localize}
        @closed=${()=>this._seasonDialog=null}
        @save=${t=>this._saveSeason(t.detail.season)}
        @delete=${t=>{this._seasonDialog=null,this._deleteSeason=t.detail.season}}
      ></shs-season-dialog>

      ${this._confirm(this._removeOpen,this.localize("entity.remove"),this.localize("entity.remove_text",{name:a}),this.localize("common.delete"),()=>this._removeRoom(),()=>this._removeOpen=!1)}
      ${this._confirm(this._resetOpen,this.localize("seasons.reset_title"),this.localize("seasons.reset_text"),this.localize("common.replace"),async()=>{var t;this._resetOpen=!1,await this._call((t=this.hass,t.callWS({type:`${mt}/seasons/reset`})))},()=>this._resetOpen=!1)}
      ${this._confirm(null!==this._deleteSeason,this.localize("season_dialog.delete"),this.localize("season_dialog.delete_text",{name:this._deleteSeason?.name??""}),this.localize("common.delete"),()=>this._removeSeason(this._deleteSeason),()=>this._deleteSeason=null)}
      ${this._confirm(null!==this._deleteProgram,this.localize("programs.delete",{name:this._deleteProgram?.name??""}),this.localize("programs.delete_text",{name:this._deleteProgram?.name??""}),this.localize("common.delete"),()=>{const t=this._deleteProgram.id;this._deleteProgram=null,e&&this._setPrograms(e.id,s.filter(e=>e.id!==t),0)},()=>this._deleteProgram=null)}

      <shs-dialog
        .open=${null!==this._rename}
        .heading=${this._rename?this.localize("programs.rename",{name:this._rename.program.name}):""}
        @closed=${()=>this._rename=null}
      >
        <label class="field">
          <span>${this.localize("programs.name")}</span>
          <input
            type="text"
            maxlength="50"
            .value=${this._rename?.name??""}
            @input=${t=>this._rename&&(this._rename={...this._rename,name:t.target.value})}
          />
        </label>
        <button slot="actions" class="text-button" @click=${()=>this._rename=null}>
          ${this.localize("common.cancel")}
        </button>
        <button
          slot="actions"
          class="filled-button"
          ?disabled=${!this._rename?.name.trim()}
          @click=${()=>{const t=this._rename;this._rename=null,e&&this._updateProgram(e.id,s,t.program.id,{name:t.name.trim()},0)}}
        >
          ${this.localize("common.save")}
        </button>
      </shs-dialog>
    `}_confirm(t,e,s,i,a,o){return B`<shs-dialog .open=${t} .heading=${e} @closed=${o}>
      <p>${s}</p>
      <button slot="actions" class="text-button" @click=${o}>${this.localize("common.cancel")}</button>
      <button slot="actions" class="filled-button danger" @click=${a}>${i}</button>
    </shs-dialog>`}static{this.styles=[Ct,Ot,n`
      :host {
        display: block;
        font-size: 14px;
      }
      .toolbar .title {
        font-size: 18px;
      }
      .away {
        align-items: center;
        cursor: pointer;
        display: flex;
        font-size: 14px;
        gap: 8px;
        margin-inline-end: 4px;
      }
      .content {
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 16px;
        margin: 0 auto;
        max-width: 1360px;
        padding: 16px 16px 32px;
      }
      ha-card {
        padding: 14px 16px;
      }
      h2 {
        align-items: center;
        display: flex;
        font-size: 17px;
        font-weight: 600;
        gap: 8px;
        margin: 0;
      }
      .small {
        font-size: 13px;
      }
      .notice {
        margin: 0;
        text-align: center;
      }
      .section-header {
        align-items: center;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .heading {
        display: flex;
        flex: 1 1 200px;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }
      .filled-button.small,
      .outlined-button {
        align-items: center;
        display: inline-flex;
        font-size: 14px;
        gap: 6px;
        min-height: 40px;
        padding: 0 16px;
      }
      .outlined-button {
        background: none;
        border: 1px solid var(--divider-color);
        border-radius: 18px;
        color: var(--primary-text-color);
        cursor: pointer;
        font: inherit;
        font-weight: 500;
      }
      .filled-button ha-svg-icon,
      .outlined-button ha-svg-icon {
        --mdc-icon-size: 18px;
      }
      .empty {
        align-items: center;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 28px 16px;
        text-align: center;
      }
      .empty ha-svg-icon {
        color: var(--secondary-text-color);
        --mdc-icon-size: 44px;
      }
      .empty p {
        margin: 0 0 8px;
        max-width: 480px;
      }
      .entity {
        align-items: center;
        display: flex;
        flex-wrap: wrap;
        gap: 8px 16px;
      }
      .entity-main {
        display: flex;
        flex: 1 1 260px;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .field-label {
        color: var(--secondary-text-color);
        font-size: 13px;
        font-weight: 600;
      }
      .entity-name {
        font-size: 16px;
        font-weight: 600;
      }
      select,
      .field input {
        background: var(--ha-card-background, var(--card-background-color, #fff));
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        box-sizing: border-box;
        color: var(--primary-text-color);
        font: inherit;
        height: 40px;
        padding: 0 10px;
        width: 100%;
      }
      .entity-actions {
        align-items: center;
        display: flex;
        gap: 4px;
      }
      .switch-label {
        align-items: center;
        display: flex;
        gap: 8px;
        margin-inline-end: 4px;
      }
      ha-icon-button {
        --mdc-icon-button-size: 40px;
        --mdc-icon-size: 20px;
        color: var(--secondary-text-color);
      }
      .seasons {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .season-list {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .season {
        align-items: center;
        border: 2px solid var(--divider-color);
        border-radius: 10px;
        display: flex;
        flex: 1 1 150px;
        gap: 2px;
        min-width: 0;
        padding: 2px 2px 2px 10px;
      }
      .season.selected {
        border-color: var(--season-color);
      }
      .season-select {
        align-items: center;
        background: none;
        border: none;
        color: inherit;
        cursor: pointer;
        display: flex;
        flex: 1;
        font: inherit;
        gap: 8px;
        min-height: 44px;
        min-width: 0;
        padding: 0;
        text-align: start;
      }
      .season-text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .season-name {
        align-items: center;
        display: flex;
        font-weight: 600;
        gap: 6px;
      }
      .dot {
        background: var(--season-color);
        border-radius: 50%;
        flex-shrink: 0;
        height: 10px;
        width: 10px;
      }
      .badge {
        background: color-mix(in srgb, var(--primary-color) 15%, transparent);
        border-radius: 999px;
        color: var(--primary-color);
        font-size: 10px;
        font-weight: 600;
        padding: 1px 6px;
      }
      .columns {
        align-items: flex-start;
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
      }
      .now {
        box-sizing: border-box;
        display: flex;
        flex: 1 1 260px;
        flex-direction: column;
        gap: 12px;
      }
      .big {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .big .value {
        font-size: 34px;
        font-weight: 700;
        letter-spacing: -0.02em;
      }
      .boost {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .boost div {
        display: grid;
        gap: 8px;
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
      .boost button {
        background: none;
        border: 1px solid var(--divider-color);
        border-radius: 18px;
        color: var(--primary-text-color);
        cursor: pointer;
        font: inherit;
        min-height: 36px;
      }
      .boost button:hover,
      .boost button:focus-visible {
        border-color: var(--primary-color);
        color: var(--primary-color);
      }
      .back {
        align-items: center;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .back input {
        background: var(--card-background-color);
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        color: var(--primary-text-color);
        font: inherit;
        padding: 6px 8px;
      }
      .side {
        display: flex;
        /* Narrow beside the programs, which take the rest; full width once wrapped. */
        flex: 1 1 300px;
        flex-direction: column;
        gap: 16px;
        min-width: 0;
      }
      .now.overridden {
        box-shadow: inset 0 0 0 2px var(--warning-color, #ff9800);
      }
      .big .value.manual {
        color: color-mix(in srgb, var(--warning-color, #ff9800) 80%, var(--primary-text-color));
      }
      dl {
        display: grid;
        gap: 10px 12px;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        margin: 0;
      }
      dt {
        color: var(--secondary-text-color);
        font-size: 12px;
      }
      dd {
        font-weight: 600;
        margin: 0;
      }
      .away-banner {
        background: color-mix(in srgb, var(--primary-color) 10%, transparent);
        border-radius: 10px;
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 10px 12px;
      }
      .programs {
        display: flex;
        flex: 999 1 520px;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
      }
      .legend {
        color: var(--secondary-text-color);
        display: flex;
        flex-wrap: wrap;
        font-size: 12px;
        gap: 4px 14px;
      }
      .legend > span {
        align-items: center;
        display: inline-flex;
        gap: 4px;
      }
      .swatch {
        border-radius: 3px;
        display: inline-block;
        height: 10px;
        width: 10px;
      }
      .warning {
        align-items: center;
        background: color-mix(in srgb, var(--warning-color, #ff9800) 14%, transparent);
        border-radius: 10px;
        display: flex;
        font-size: 13px;
        gap: 8px;
        padding: 10px 12px;
      }
      .warning ha-svg-icon {
        color: var(--warning-color, #ff9800);
        flex-shrink: 0;
        --mdc-icon-size: 18px;
      }
      .field {
        display: flex;
        flex-direction: column;
        font-size: 13px;
        font-weight: 600;
        gap: 6px;
      }
    `]}};t([pt({attribute:!1})],Ge.prototype,"hass",void 0),t([pt({attribute:!1})],Ge.prototype,"state",void 0),t([pt({type:Boolean})],Ge.prototype,"narrow",void 0),t([pt({attribute:!1})],Ge.prototype,"localize",void 0),t([ut()],Ge.prototype,"_entityId",void 0),t([ut()],Ge.prototype,"_seasonId",void 0),t([ut()],Ge.prototype,"_drafts",void 0),t([ut()],Ge.prototype,"_addOpen",void 0),t([ut()],Ge.prototype,"_removeOpen",void 0),t([ut()],Ge.prototype,"_resetOpen",void 0),t([ut()],Ge.prototype,"_seasonDialog",void 0),t([ut()],Ge.prototype,"_deleteSeason",void 0),t([ut()],Ge.prototype,"_deleteProgram",void 0),t([ut()],Ge.prototype,"_rename",void 0),Ge=t([wt("shs-main-view")],Ge);let Qe=class extends lt{constructor(){super(...arguments),this.narrow=!1,this._ready=!1}connectedCallback(){super.connectedCallback(),(xt??=(async()=>{if(customElements.get("ha-card")&&customElements.get("ha-switch"))return;const t=window.loadCardHelpers;if(t)try{const e=await t();e.createCardElement({type:"entities",entities:[]}),e.createRowElement?.({entity:"input_boolean.smart_heating_schedule_preload"}),await Promise.race([Promise.all(["ha-card","ha-switch","ha-icon-button"].map(t=>customElements.whenDefined(t))),new Promise(t=>setTimeout(t,3e3))])}catch{}})(),xt).then(()=>this._ready=!0),this.hass&&!this._unsubscribe&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe?.then(t=>t()).catch(()=>{}),this._unsubscribe=void 0}willUpdate(t){t.has("hass")&&this.hass&&(!this._unsubscribe&&this.isConnected&&this._subscribe(),this.toggleAttribute("dark",Boolean(this.hass.themes?.darkMode)),this.hass.locale.language!==this._language&&(this._language=this.hass.locale.language,this._localize=St(this._language)))}_subscribe(){var t,e;this._unsubscribe=(t=this.hass,e=t=>{this._state=t,this._error=void 0},t.connection.subscribeMessage(e,{type:`${mt}/subscribe`})),this._unsubscribe.catch(t=>{this._error="not_loaded"===t?.code?this._localize("not_loaded"):t?.message??String(t)})}render(){const t=this._localize??St("en");return this._error?B`<div class="message"><ha-card class="padded">${this._error}</ha-card></div>`:this._state&&this._ready?B`<shs-main-view
      .hass=${this.hass}
      .state=${this._state}
      .narrow=${this.narrow}
      .localize=${t}
    ></shs-main-view>`:B`<div class="message secondary">${t("loading")}</div>`}static{this.styles=[Ct,n`
      :host {
        background: var(--primary-background-color);
        display: block;
        height: 100%;
        overflow-y: auto;
        /* Light themes: darker block text and lighter block backgrounds. */
        --shs-text-mix: 55%;
        --shs-block-mix: 38%;
        --shs-block-list-mix: 14%;
      }
      :host([dark]) {
        --shs-text-mix: 100%;
        --shs-block-mix: 42%;
        --shs-block-list-mix: 18%;
      }
      .message {
        margin: 0 auto;
        max-width: 600px;
        padding: 32px 16px;
        text-align: center;
      }
      .padded {
        padding: 16px;
      }
    `]}};t([pt({attribute:!1})],Qe.prototype,"hass",void 0),t([pt({type:Boolean,reflect:!0})],Qe.prototype,"narrow",void 0),t([pt({attribute:!1})],Qe.prototype,"route",void 0),t([pt({attribute:!1})],Qe.prototype,"panel",void 0),t([ut()],Qe.prototype,"_state",void 0),t([ut()],Qe.prototype,"_error",void 0),t([ut()],Qe.prototype,"_ready",void 0),Qe=t([wt("smart-heating-schedule-panel")],Qe);export{Qe as SmartHeatingSchedulePanel};
