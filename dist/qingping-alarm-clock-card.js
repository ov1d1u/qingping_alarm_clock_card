function t(t,e,i,s){var a,r=arguments.length,o=r<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(t,e,i,s);else for(var n=t.length-1;n>=0;n--)(a=t[n])&&(o=(r<3?a(o):r>3?a(e,i,o):a(e,i))||o);return r>3&&o&&Object.defineProperty(e,i,o),o}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),a=new WeakMap;let r=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=a.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&a.set(e,t))}return t}toString(){return this.cssText}};const o=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:n,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:c,getPrototypeOf:p}=Object,_=globalThis,u=_.trustedTypes,m=u?u.emptyScript:"",f=_.reactiveElementPolyfillSupport,g=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!n(t,e),$={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),_.litPropertyMetadata??=new WeakMap;let b=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:a}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const r=s?.call(this);a?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const t=this.properties,e=[...h(t),...c(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(o(t))}else void 0!==t&&e.push(o(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(i)t.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of s){const s=document.createElement("style"),a=e.litNonce;void 0!==a&&s.setAttribute("nonce",a),s.textContent=i.cssText,t.appendChild(s)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(e,i.type);this._$Em=t,null==a?this.removeAttribute(s):this.setAttribute(s,a),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=s;const r=a.fromAttribute(e,t.type);this[s]=r??this._$Ej?.get(s)??r,this._$Em=null}}requestUpdate(t,e,i,s=!1,a){if(void 0!==t){const r=this.constructor;if(!1===s&&(a=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??y)(a,e)||i.useDefault&&i.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:a},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==a||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[g("elementProperties")]=new Map,b[g("finalized")]=new Map,f?.({ReactiveElement:b}),(_.reactiveElementVersions??=[]).push("2.1.2");const w=globalThis,A=t=>t,x=w.trustedTypes,E=x?x.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,k="?"+C,L=`<${k}>`,D=document,M=()=>D.createComment(""),N=t=>null===t||"object"!=typeof t&&"function"!=typeof t,O=Array.isArray,z="[ \t\n\f\r]",P=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,T=/-->/g,H=/>/g,U=RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),R=/'/g,j=/"/g,I=/^(?:script|style|textarea|title)$/i,B=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),V=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),W=new WeakMap,Z=D.createTreeWalker(D,129);function G(t,e){if(!O(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}const F=(t,e)=>{const i=t.length-1,s=[];let a,r=2===e?"<svg>":3===e?"<math>":"",o=P;for(let e=0;e<i;e++){const i=t[e];let n,l,d=-1,h=0;for(;h<i.length&&(o.lastIndex=h,l=o.exec(i),null!==l);)h=o.lastIndex,o===P?"!--"===l[1]?o=T:void 0!==l[1]?o=H:void 0!==l[2]?(I.test(l[2])&&(a=RegExp("</"+l[2],"g")),o=U):void 0!==l[3]&&(o=U):o===U?">"===l[0]?(o=a??P,d=-1):void 0===l[1]?d=-2:(d=o.lastIndex-l[2].length,n=l[1],o=void 0===l[3]?U:'"'===l[3]?j:R):o===j||o===R?o=U:o===T||o===H?o=P:(o=U,a=void 0);const c=o===U&&t[e+1].startsWith("/>")?" ":"";r+=o===P?i+L:d>=0?(s.push(n),i.slice(0,d)+S+i.slice(d)+C+c):i+C+(-2===d?e:c)}return[G(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class Q{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let a=0,r=0;const o=t.length-1,n=this.parts,[l,d]=F(t,e);if(this.el=Q.createElement(l,i),Z.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=Z.nextNode())&&n.length<o;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(S)){const e=d[r++],i=s.getAttribute(t).split(C),o=/([.?@])?(.*)/.exec(e);n.push({type:1,index:a,name:o[2],strings:i,ctor:"."===o[1]?tt:"?"===o[1]?et:"@"===o[1]?it:Y}),s.removeAttribute(t)}else t.startsWith(C)&&(n.push({type:6,index:a}),s.removeAttribute(t));if(I.test(s.tagName)){const t=s.textContent.split(C),e=t.length-1;if(e>0){s.textContent=x?x.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],M()),Z.nextNode(),n.push({type:2,index:++a});s.append(t[e],M())}}}else if(8===s.nodeType)if(s.data===k)n.push({type:2,index:a});else{let t=-1;for(;-1!==(t=s.data.indexOf(C,t+1));)n.push({type:7,index:a}),t+=C.length-1}a++}}static createElement(t,e){const i=D.createElement("template");return i.innerHTML=t,i}}function J(t,e,i=t,s){if(e===V)return e;let a=void 0!==s?i._$Co?.[s]:i._$Cl;const r=N(e)?void 0:e._$litDirective$;return a?.constructor!==r&&(a?._$AO?.(!1),void 0===r?a=void 0:(a=new r(t),a._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=a:i._$Cl=a),void 0!==a&&(e=J(t,a._$AS(t,e.values),a,s)),e}class K{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??D).importNode(e,!0);Z.currentNode=s;let a=Z.nextNode(),r=0,o=0,n=i[0];for(;void 0!==n;){if(r===n.index){let e;2===n.type?e=new X(a,a.nextSibling,this,t):1===n.type?e=new n.ctor(a,n.name,n.strings,this,t):6===n.type&&(e=new st(a,this,t)),this._$AV.push(e),n=i[++o]}r!==n?.index&&(a=Z.nextNode(),r++)}return Z.currentNode=D,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=J(this,t,e),N(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==V&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>O(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&N(this._$AH)?this._$AA.nextSibling.data=t:this.T(D.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Q.createElement(G(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new K(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=W.get(t.strings);return void 0===e&&W.set(t.strings,e=new Q(t)),e}k(t){O(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const a of t)s===e.length?e.push(i=new X(this.O(M()),this.O(M()),this,this.options)):i=e[s],i._$AI(a),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Y{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,a){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(t,e=this,i,s){const a=this.strings;let r=!1;if(void 0===a)t=J(this,t,e,0),r=!N(t)||t!==this._$AH&&t!==V,r&&(this._$AH=t);else{const s=t;let o,n;for(t=a[0],o=0;o<a.length-1;o++)n=J(this,s[i+o],e,o),n===V&&(n=this._$AH[o]),r||=!N(n)||n!==this._$AH[o],n===q?t=q:t!==q&&(t+=(n??"")+a[o+1]),this._$AH[o]=n}r&&!s&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends Y{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class et extends Y{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class it extends Y{constructor(t,e,i,s,a){super(t,e,i,s,a),this.type=5}_$AI(t,e=this){if((t=J(this,t,e,0)??q)===V)return;const i=this._$AH,s=t===q&&i!==q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,a=t!==q&&(i===q||s);s&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){J(this,t)}}const at=w.litHtmlPolyfillSupport;at?.(Q,X),(w.litHtmlVersions??=[]).push("3.3.3");const rt=globalThis;class ot extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let a=s._$litPart$;if(void 0===a){const t=i?.renderBefore??null;s._$litPart$=a=new X(e.insertBefore(M(),t),t,void 0,i??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return V}}ot._$litElement$=!0,ot.finalized=!0,rt.litElementHydrateSupport?.({LitElement:ot});const nt=rt.litElementPolyfillSupport;nt?.({LitElement:ot}),(rt.litElementVersions??=[]).push("4.2.2");const lt=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},dt={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:y},ht=(t=dt,e,i)=>{const{kind:s,metadata:a}=i;let r=globalThis.litPropertyMetadata.get(a);if(void 0===r&&globalThis.litPropertyMetadata.set(a,r=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),r.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const a=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,a,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const a=this[s];e.call(this,i),this.requestUpdate(s,a,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function ct(t){return(e,i)=>"object"==typeof i?ht(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function pt(t){return ct({...t,state:!0,attribute:!1})}var _t="M8,3.28L6.6,1.86L5.74,2.57L7.16,4M16.47,18.39C15.26,19.39 13.7,20 12,20A7,7 0 0,1 5,13C5,11.3 5.61,9.74 6.61,8.53M2.92,2.29L1.65,3.57L3,4.9L1.87,5.83L3.29,7.25L4.4,6.31L5.2,7.11C3.83,8.69 3,10.75 3,13A9,9 0 0,0 12,22C14.25,22 16.31,21.17 17.89,19.8L20.09,22L21.36,20.73L3.89,3.27L2.92,2.29M22,5.72L17.4,1.86L16.11,3.39L20.71,7.25L22,5.72M12,6A7,7 0 0,1 19,13C19,13.84 18.84,14.65 18.57,15.4L20.09,16.92C20.67,15.73 21,14.41 21,13A9,9 0 0,0 12,4C10.59,4 9.27,4.33 8.08,4.91L9.6,6.43C10.35,6.16 11.16,6 12,6Z";const ut="qingping_alarm_clock",mt="qingping-alarm-clock-card",ft="qingping-alarm-clock-card-editor",gt=["mon","tue","wed","thu","fri","sat","sun"],vt=["mon","tue","wed","thu","fri"],yt=["sat","sun"],$t={default_title:"Alarm clock",refresh:"Refresh from clock",add_alarm:"Add alarm",edit_alarm:"Edit alarm",new_alarm:"New alarm",no_alarms:"No alarms set",no_device:"Select a Qingping alarm clock in the card settings.",all_slots_used:"All alarm slots are in use.",delete:"Delete",delete_alarm:"Delete alarm",cancel:"Cancel",save:"Save",apply:"Done",unsaved_changes:"Unsaved changes",status_new:"New",status_changed:"Changed",status_deleted:"Will be deleted",restore:"Restore",alarms_enabled:"Enable alarms",alarms_off_hint:"The clock won't ring for any alarm",unavailable:"Unavailable",enabled:"Enabled",snooze:"Snooze",time:"Time",days:"Repeat on",every_day:"Every day",weekdays:"Weekdays",weekends:"Weekends",once:"Once",days_required:"Select at least one day.",loading:"Loading alarms…",device:"Device",title:"Title (optional)"},bt={en:$t,ro:{default_title:"Ceas deșteptător",refresh:"Reîmprospătează de pe ceas",add_alarm:"Adaugă alarmă",edit_alarm:"Editează alarma",new_alarm:"Alarmă nouă",no_alarms:"Nicio alarmă setată",no_device:"Selectează un ceas Qingping în setările cardului.",all_slots_used:"Toate sloturile de alarmă sunt ocupate.",delete:"Șterge",delete_alarm:"Șterge alarma",cancel:"Anulează",save:"Salvează",apply:"Gata",unsaved_changes:"Modificări nesalvate",status_new:"Nouă",status_changed:"Modificată",status_deleted:"Va fi ștearsă",restore:"Restaurează",alarms_enabled:"Activează alarmele",alarms_off_hint:"Ceasul nu va suna pentru nicio alarmă",unavailable:"Indisponibil",enabled:"Activată",snooze:"Amânare",time:"Ora",days:"Se repetă",every_day:"Zilnic",weekdays:"În zilele lucrătoare",weekends:"În weekend",once:"O singură dată",days_required:"Selectează cel puțin o zi.",loading:"Se încarcă alarmele…",device:"Dispozitiv",title:"Titlu (opțional)"}},wt=(t,e,i={})=>{const s=(t??"en").split("-")[0];return((bt[s]??$t)[e]??$t[e]).replace(/\{(\w+)\}/g,(t,e)=>i[e]??"")},At=t=>{if(!t)return[];const e=new Set(t.split(",").map(t=>t.trim()));return gt.filter(t=>e.has(t))},xt=(t,e,i,s)=>{const a={device_id:e,slot:i};return void 0!==s.time&&(a.time=s.time),void 0!==s.days&&(a.days=gt.filter(t=>s.days.includes(t)).join(",")),void 0!==s.enabled&&(a.enabled=s.enabled),void 0!==s.snooze&&(a.snooze=s.snooze),t.callService(ut,"set_alarm",a)},Et=(t,e,i)=>t.callService(ut,"delete_alarm",{device_id:e,slot:i}),St=t=>{if(t instanceof Error)return t.message;if(t&&"object"==typeof t){const e=t;return e.message??e.error?.message??e.code??JSON.stringify(t)}return String(t)},Ct=[{name:"device_id",required:!0,selector:{device:{integration:ut}}},{name:"title",selector:{text:{}}}],kt={device_id:"device",title:"title"};let Lt=class extends ot{setConfig(t){this._config=t}render(){return this.hass&&this._config?B`
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${Ct}
        .computeLabel=${t=>wt(this.hass?.locale?.language??this.hass?.language,kt[t.name]??"title")}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `:q}_valueChanged(t){const e={...t.detail.value};e.title||delete e.title,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};t([ct({attribute:!1})],Lt.prototype,"hass",void 0),t([pt()],Lt.prototype,"_config",void 0),Lt=t([lt(ft)],Lt);let Dt;const Mt=()=>customElements.get("ha-form")?Promise.resolve():(Dt??=(async()=>{try{const t=await(window.loadCardHelpers?.()),e=await(t?.createCardElement({type:"entities",entities:[]})),i=e?.constructor;await(i?.getConfigElement?.())}catch{}})(),Dt),Nt=t=>{const[e="0",i="0",s="0"]=t.split(":");return[e,i,s].map(t=>t.padStart(2,"0")).join(":")},Ot=(t,e)=>t.slot===e.slot&&t.enabled===e.enabled&&t.snooze===e.snooze&&Nt(t.time)===Nt(e.time)&&t.days.length===e.days.length&&t.days.every(t=>e.days.includes(t));let zt=class extends ot{constructor(){super(...arguments),this._busy=!1,this._fetchGeneration=0,this._loading=!1,this._fetchOnConnect=!1,this._pressStartedOnBackdrop=!1}static getConfigElement(){return document.createElement(ft)}static getStubConfig(t){const e=Object.values(t.entities??{}).find(t=>t.platform===ut&&t.device_id);return{device_id:e?.device_id??""}}setConfig(t){if(!t)throw new Error("Invalid configuration");const e=this._config?.device_id!==t.device_id;this._config=t,e&&(this._original=void 0,this._draft=void 0,this._error=void 0,this._edit=void 0,this._switchEntityId=void 0,this._lastSwitchAttributes=void 0,this._masterDraft=void 0)}getCardSize(){return 2+(this._draft?.length??1)}getGridOptions(){return{columns:12,min_columns:6}}connectedCallback(){super.connectedCallback(),(this._fetchOnConnect||void 0===this._draft&&!this._loading)&&(this._fetchOnConnect=!1,this.hass&&this._config?.device_id&&this._scheduleFetch(0))}disconnectedCallback(){super.disconnectedCallback(),void 0!==this._fetchTimer&&(window.clearTimeout(this._fetchTimer),this._fetchTimer=void 0,this._fetchOnConnect=!0)}willUpdate(t){if(!t.has("hass")||!this.hass||!this._config?.device_id)return;this._switchEntityId??=((t,e)=>{const i=Object.values(t.entities??{}).filter(t=>t.device_id===e&&t.entity_id.startsWith("switch.")&&(!t.platform||t.platform===ut)),s=i.find(e=>"mdi:alarm-check"===t.states[e.entity_id]?.attributes.icon);return(s??i.find(t=>t.entity_id.includes("alarm")))?.entity_id})(this.hass,this._config.device_id);const e=this._switchEntityId?this.hass.states[this._switchEntityId]?.attributes:void 0;void 0!==this._masterDraft&&this._masterDraft===this._masterOn&&(this._masterDraft=void 0),void 0===this._draft?(this._lastSwitchAttributes=e,this._loading||void 0!==this._fetchTimer||this._fetchAlarms(!1)):e&&e!==this._lastSwitchAttributes&&(this._lastSwitchAttributes=e,this._busy||this._scheduleFetch(300))}updated(t){if(super.updated(t),!t.has("_edit")||!this._edit)return;const e=this.renderRoot.querySelector("dialog.alarm-dialog");e&&!e.open&&e.showModal()}_closeEdit(){this._edit=void 0}_dialogPointerDown(t){this._pressStartedOnBackdrop=t.target===t.currentTarget}_dialogClick(t){t.target===t.currentTarget&&this._pressStartedOnBackdrop&&this._closeEdit(),this._pressStartedOnBackdrop=!1}_toggleDay(t){const e=this._edit;if(!e)return;const i=new Set(e.data.days??[]);i.has(t)?i.delete(t):i.add(t),this._edit={...e,data:{...e.data,days:gt.filter(t=>i.has(t))}}}_setFlag(t,e){const i=this._edit;i&&(this._edit={...i,data:{...i.data,[t]:e.target.checked}})}_t(t,e){return wt(this.hass?.locale?.language??this.hass?.language,t,e)}get _alarmsDirty(){return!((t,e)=>{if(t.length!==e.length)return!1;const i=new Map(e.map(t=>[t.slot,t]));return t.every(t=>{const e=i.get(t.slot);return void 0!==e&&Ot(t,e)})})(this._original??[],this._draft??[])}get _masterOn(){const t=this._switchEntityId?this.hass?.states[this._switchEntityId]?.state:void 0;return"on"===t||"off"!==t&&void 0}get _masterDirty(){return void 0!==this._masterDraft&&this._masterDraft!==this._masterOn}get _dirty(){return this._alarmsDirty||this._masterDirty}_scheduleFetch(t){window.clearTimeout(this._fetchTimer),this._fetchTimer=window.setTimeout(()=>{this._fetchTimer=void 0,this._fetchAlarms(!1)},t)}async _fetchAlarms(t){if(!this.hass||!this._config?.device_id)return;const e=++this._fetchGeneration;this._loading=!0;try{const i=await(async(t,e)=>{let i;const s=new Promise((t,e)=>{i=window.setTimeout(()=>e(new Error("Home Assistant did not return the alarms in time.")),3e4)}),a=t.connection.sendMessagePromise({type:"call_service",domain:ut,service:"get_alarms",service_data:{device_id:e},return_response:!0}),r=await Promise.race([a,s]).finally(()=>window.clearTimeout(i));return(r.response?.alarms??[]).map(t=>({slot:Number(t.slot),enabled:Boolean(t.enabled),time:String(t.time??""),days:At(t.days),snooze:Boolean(t.snooze)})).sort((t,e)=>t.slot-e.slot)})(this.hass,this._config.device_id);if(e!==this._fetchGeneration)return;const s=!t&&void 0!==this._draft&&this._alarmsDirty;this._original=i,s||(this._draft=(t=>t.map(t=>({...t,days:[...t.days]})))(i)),this._error=void 0}catch(t){if(e!==this._fetchGeneration)return;this._original??=[],this._draft??=[],this._error=St(t)}finally{e===this._fetchGeneration&&(this._loading=!1)}}async _refresh(){if(!this.hass||!this._config?.device_id||this._busy)return;let t;this._busy=!0,this._error=void 0,this._edit=void 0,this._masterDraft=void 0;try{await(e=this.hass,i=this._config.device_id,e.callService(ut,"refresh",{device_id:i}))}catch(e){t=St(e)||"Unknown error"}var e,i;await this._fetchAlarms(!0),t&&(this._error=t),this._busy=!1}async _save(){if(!this.hass||!this._config?.device_id||this._busy||!this._dirty)return;const t=this.hass,e=this._config.device_id,i=new Map((this._original??[]).map(t=>[t.slot,t])),s=new Map((this._draft??[]).map(t=>[t.slot,t]));let a;this._busy=!0,this._error=void 0;try{for(const a of i.keys())s.has(a)||await Et(t,e,a);for(const[a,r]of s){const s=i.get(a);s&&Ot(s,r)||await xt(t,e,a,{time:r.time,days:r.days.length?r.days:void 0,enabled:r.enabled,snooze:r.snooze})}this._masterDirty&&this._switchEntityId&&await t.callService("switch",this._masterDraft?"turn_on":"turn_off",{entity_id:this._switchEntityId})}catch(t){a=St(t)||"Unknown error"}await this._fetchAlarms(void 0===a),a&&(this._error=a),this._busy=!1}_updateDraft(t,e){const i=(this._draft??[]).filter(e=>e.slot!==t);this._draft=(e?[...i,e]:i).sort((t,e)=>t.slot-e.slot)}_toggle(t,e){const i=e.target.checked;this._updateDraft(t.slot,{...t,enabled:i})}_remove(t){this._updateDraft(t,void 0),this._edit?.slot===t&&this._closeEdit()}_freeSlot(){const t=new Set((this._draft??[]).map(t=>t.slot)),e=new Set(this._deletedAlarms().map(t=>t.slot)),i=[...Array(19).keys()].filter(e=>!t.has(e));return i.find(t=>!e.has(t))??i[0]}_deletedAlarms(){const t=new Set((this._draft??[]).map(t=>t.slot));return(this._original??[]).filter(e=>!t.has(e.slot))}_status(t){const e=this._original?.find(e=>e.slot===t.slot);return e?Ot(e,t)?void 0:"changed":"new"}_restore(t){this._draft?.some(e=>e.slot===t.slot)||this._updateDraft(t.slot,{...t,days:[...t.days]})}_openNew(){const t=this._freeSlot();void 0===t||this._busy||(Mt(),this._edit={slot:t,isNew:!0,allowNoDays:!1,showValidation:!1,data:{time:"07:00:00",days:[...vt],enabled:!0,snooze:!1}})}_openEdit(t){this._busy||(Mt(),this._edit={slot:t.slot,isNew:!1,allowNoDays:0===t.days.length,showValidation:!1,data:{time:t.time,days:[...t.days],enabled:t.enabled,snooze:t.snooze}})}_formChanged(t){this._edit&&(this._edit={...this._edit,data:{...this._edit.data,...t.detail.value}})}_applyEdit(){const t=this._edit;if(!t)return;const e=gt.filter(e=>t.data.days?.includes(e));t.data.time&&(e.length||t.allowNoDays)?(this._updateDraft(t.slot,{slot:t.slot,time:Nt(t.data.time),days:e,enabled:Boolean(t.data.enabled),snooze:Boolean(t.data.snooze)}),this._edit=void 0):this._edit={...t,showValidation:!0}}_formatTime(t){const[e,i]=t.split(":").map(t=>Number(t));if(Number.isNaN(e)||Number.isNaN(i))return t;const s=this.hass?.locale,a="12"===s?.time_format||"24"!==s?.time_format&&void 0,r="system"===s?.time_format?void 0:s?.language;try{return new Intl.DateTimeFormat(r,{hour:"numeric",minute:"2-digit",hour12:a}).format(new Date(2024,0,1,e,i))}catch{return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}}_dayName(t,e){const i=new Date(2024,0,1+gt.indexOf(t));try{return new Intl.DateTimeFormat(this.hass?.locale?.language,{weekday:e}).format(i)}catch{return t}}_formatDays(t){if(0===t.length)return this._t("once");const e=new Set(t),i=t=>e.size===t.length&&t.every(t=>e.has(t));return i(gt)?this._t("every_day"):i(vt)?this._t("weekdays"):i(yt)?this._t("weekends"):gt.filter(t=>e.has(t)).map(t=>this._dayName(t,"short")).join(", ")}_deviceName(){const t=this._config?.device_id?this.hass?.devices?.[this._config.device_id]:void 0;return t?.name_by_user||t?.name||void 0}render(){if(!this._config||!this.hass)return q;const t=this._config.title||this._deviceName()||this._t("default_title"),e=!this._config.device_id,i=void 0===this._freeSlot();return B`
      <ha-card>
        <div class="card-header">
          <div class="name">${t}</div>
          ${this._busy?B`<div class="spinner">${this._renderSpinner()}</div>`:q}
          <ha-icon-button
            .path=${"M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"}
            .label=${i?this._t("all_slots_used"):this._t("add_alarm")}
            title=${i?this._t("all_slots_used"):this._t("add_alarm")}
            ?disabled=${this._busy||e||i||void 0===this._draft||void 0!==this._edit}
            @click=${this._openNew}
          ></ha-icon-button>
          <ha-icon-button
            .path=${"M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z"}
            .label=${this._t("refresh")}
            title=${this._t("refresh")}
            ?disabled=${this._busy||e}
            @click=${this._refresh}
          ></ha-icon-button>
        </div>
        ${this._renderBody()}
      </ha-card>
      ${this._edit?this._renderDialog(this._edit):q}
    `}_renderSpinner(){return customElements.get("ha-spinner")?B`<ha-spinner size="small"></ha-spinner>`:B`<ha-circular-progress indeterminate size="small"></ha-circular-progress>`}_renderBody(){if(!this._config.device_id)return B`<div class="card-content"><ha-alert alert-type="info">${this._t("no_device")}</ha-alert></div>`;const t=this._error?B`<ha-alert alert-type="error">${this._error}</ha-alert>`:q;if(void 0===this._draft)return B`<div class="card-content placeholder">${this._renderSpinner()}<span>${this._t("loading")}</span></div>`;const e=this._dirty,i=this._switchEntityId?B`${this._renderMaster()}<div class="divider" role="separator"></div>`:q,s=[...this._draft.map(t=>({alarm:t,deleted:!1})),...this._deletedAlarms().map(t=>({alarm:t,deleted:!0}))].sort((t,e)=>t.alarm.slot-e.alarm.slot||Number(t.deleted)-Number(e.deleted));return B`
      <div class="card-content">
        ${t}
        ${i}
        ${0===s.length?B`<div class="empty">${this._t("no_alarms")}</div>`:s.map(t=>t.deleted?this._renderDeletedAlarm(t.alarm):this._renderAlarm(t.alarm))}
      </div>
      <div class="card-actions">
        ${e?B`<span class="unsaved">${this._t("unsaved_changes")}</span>`:q}
        <ha-button ?disabled=${this._busy||!e} @click=${this._save}>${this._t("save")}</ha-button>
      </div>
    `}_renderMaster(){const t=this._masterOn,e=this._masterDraft??t,i=void 0===t;let s=q;if(i)s=B`${this._t("unavailable")}`;else{const t=[this._masterDirty?this._t("status_changed"):"",e?"":this._t("alarms_off_hint")].filter(Boolean);t.length&&(s=B`<span class="status">${t.join(" · ")}</span>`)}return B`
      <div class="row">
        <div class=${e?"badge on":"badge"}>
          <ha-svg-icon .path=${e?"M10.54,14.53L8.41,12.4L7.35,13.46L10.53,16.64L16.53,10.64L15.47,9.58L10.54,14.53M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22A9,9 0 0,0 21,13A9,9 0 0,0 12,4M7.88,3.39L6.6,1.86L2,5.71L3.29,7.24L7.88,3.39M22,5.72L17.4,1.86L16.11,3.39L20.71,7.25L22,5.72Z":_t}></ha-svg-icon>
        </div>
        <div class="info">
          <div class="primary">${this._t("alarms_enabled")}</div>
          ${s===q?q:B`<div class="secondary">${s}</div>`}
        </div>
        <ha-switch
          .checked=${Boolean(e)}
          ?disabled=${this._busy||i}
          @change=${t=>this._masterDraft=t.target.checked}
        ></ha-switch>
      </div>
    `}_renderDeletedAlarm(t){const e=this._draft?.some(e=>e.slot===t.slot)??!1;return B`
      <div class="row deleted">
        <div class="badge"><ha-svg-icon .path=${_t}></ha-svg-icon></div>
        <div class="info">
          <div class="primary">${this._formatTime(t.time)}</div>
          <div class="secondary"><span class="status">${this._t("status_deleted")}</span></div>
        </div>
        <ha-icon-button
          .path=${"M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z"}
          .label=${this._t("restore")}
          title=${this._t("restore")}
          ?disabled=${this._busy||e}
          @click=${()=>this._restore(t)}
        ></ha-icon-button>
      </div>
    `}_renderAlarm(t){const e=[this._formatDays(t.days),t.snooze?this._t("snooze"):""].filter(Boolean).join(" · "),i=this._status(t);return B`
      <div class="row">
        <div class=${t.enabled?"badge on":"badge"}>
          <ha-svg-icon .path=${t.enabled?"M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22A9,9 0 0,0 21,13A9,9 0 0,0 12,4M12.5,8H11V14L15.75,16.85L16.5,15.62L12.5,13.25V8M7.88,3.39L6.6,1.86L2,5.71L3.29,7.24L7.88,3.39M22,5.72L17.4,1.86L16.11,3.39L20.71,7.25L22,5.72Z":_t}></ha-svg-icon>
        </div>
        <div
          class="info clickable"
          role="button"
          tabindex="0"
          title=${this._t("edit_alarm")}
          @click=${()=>this._openEdit(t)}
          @keydown=${e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this._openEdit(t))}}
        >
          <div class="primary">${this._formatTime(t.time)}</div>
          <div class="secondary">
            ${i?B`<span class="status">${this._t("new"===i?"status_new":"status_changed")}</span> · `:q}${e}
          </div>
        </div>
        <ha-switch
          .checked=${t.enabled}
          ?disabled=${this._busy}
          @change=${e=>this._toggle(t,e)}
        ></ha-switch>
        <ha-icon-button
          .path=${"M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"}
          .label=${this._t("delete_alarm")}
          title=${this._t("delete_alarm")}
          ?disabled=${this._busy}
          @click=${()=>this._remove(t.slot)}
        ></ha-icon-button>
      </div>
    `}_renderDialog(t){const e=t.data.days??[],i=t.showValidation&&!t.allowNoDays&&!e.length,s=t.isNew?this._t("new_alarm"):this._t("edit_alarm");return B`
      <dialog
        class="alarm-dialog"
        aria-labelledby="alarm-dialog-title"
        @cancel=${t=>{t.preventDefault(),this._closeEdit()}}
        @pointerdown=${this._dialogPointerDown}
        @click=${this._dialogClick}
      >
        <div class="dialog-surface">
          <div class="dialog-header">
            <div class="dialog-title" id="alarm-dialog-title">${s}</div>
            <ha-icon-button
              .path=${"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"}
              .label=${this._t("cancel")}
              title=${this._t("cancel")}
              @click=${this._closeEdit}
            ></ha-icon-button>
          </div>

          <div class="dialog-content">
            <ha-form
              class="time-field"
              .hass=${this.hass}
              .data=${{time:t.data.time}}
              .schema=${[{name:"time",required:!0,selector:{time:{no_second:!0}}}]}
              .computeLabel=${t=>this._t(t.name)}
              @value-changed=${this._formChanged}
            ></ha-form>

            <div class="field">
              <div class="field-label">
                <span>${this._t("days")}</span>
                <span class="field-hint">${e.length||t.allowNoDays?this._formatDays(e):""}</span>
              </div>
              <div class="days" role="group" aria-label=${this._t("days")}>
                ${gt.map(t=>{const i=e.includes(t);return B`<button
                    type="button"
                    class=${i?"day on":"day"}
                    aria-pressed=${i?"true":"false"}
                    title=${this._dayName(t,"long")}
                    @click=${()=>this._toggleDay(t)}
                  >
                    ${this._dayName(t,"short")}
                  </button>`})}
              </div>
              ${i?B`<div class="field-error">${this._t("days_required")}</div>`:q}
            </div>

            <div class="toggles">
              <label class="toggle">
                <span>${this._t("enabled")}</span>
                <ha-switch
                  .checked=${Boolean(t.data.enabled)}
                  @change=${t=>this._setFlag("enabled",t)}
                ></ha-switch>
              </label>
              <label class="toggle">
                <span>${this._t("snooze")}</span>
                <ha-switch
                  .checked=${Boolean(t.data.snooze)}
                  @change=${t=>this._setFlag("snooze",t)}
                ></ha-switch>
              </label>
            </div>
          </div>

          <div class="dialog-actions">
            ${t.isNew?q:B`<ha-button variant="danger" appearance="plain" @click=${()=>this._remove(t.slot)}>
                  ${this._t("delete")}
                </ha-button>`}
            <span class="spacer"></span>
            <ha-button appearance="plain" @click=${this._closeEdit}>${this._t("cancel")}</ha-button>
            <ha-button @click=${this._applyEdit}>${this._t("apply")}</ha-button>
          </div>
        </div>
      </dialog>
    `}};zt.styles=((t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new r(i,t,s)})`
    .card-header {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .card-header .name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .card-header ha-icon-button {
      --ha-icon-button-size: 40px;
      color: var(--secondary-text-color);
      margin-block: -6px;
    }
    .card-header ha-icon-button:last-child {
      margin-inline-end: -8px;
    }
    .spinner {
      display: flex;
    }
    .card-content {
      display: flex;
      flex-direction: column;
      gap: var(--entities-card-row-gap, var(--card-row-gap, 8px));
    }
    .row {
      display: flex;
      align-items: center;
      min-height: 40px;
    }
    .divider {
      height: 1px;
      background-color: var(--entities-divider-color, var(--divider-color));
    }
    .badge {
      flex: 0 0 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      color: var(--state-icon-color);
    }
    .badge.on {
      color: var(--state-active-color, var(--primary-color));
    }
    .info {
      flex: 1 1 30%;
      min-width: 0;
      padding-inline-start: 16px;
      padding-inline-end: 8px;
    }
    .info,
    .info > * {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .info.clickable {
      cursor: pointer;
    }
    .secondary {
      color: var(--secondary-text-color);
    }
    ha-switch {
      --ha-switch-width: var(--ha-entity-toggle-switch-width, 38px);
      --ha-switch-size: var(--ha-entity-toggle-switch-size, 20px);
      --ha-switch-thumb-size: var(--ha-entity-toggle-switch-thumb-size, 14px);
    }
    .row ha-icon-button {
      --ha-icon-button-size: 40px;
      color: var(--secondary-text-color);
      margin-inline-start: 4px;
      margin-inline-end: -8px;
    }
    .empty,
    .placeholder {
      color: var(--secondary-text-color);
    }
    .placeholder {
      flex-direction: row;
      align-items: center;
      gap: 12px;
    }
    .card-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 8px;
    }
    .unsaved {
      flex: 1;
      padding-inline-start: 8px;
      color: var(--warning-color);
    }
    .status {
      color: var(--warning-color);
    }
    .deleted .primary {
      color: var(--disabled-text-color);
      text-decoration: line-through;
    }
    .deleted .badge {
      color: var(--disabled-text-color);
    }
    .spacer {
      flex: 1;
    }

    /* Add / edit popup: a native modal dialog, themed like HA's own dialogs. */
    .alarm-dialog {
      padding: 0;
      border: none;
      border-radius: var(--ha-dialog-border-radius, var(--ha-card-border-radius, 24px));
      background: var(--ha-dialog-surface-background, var(--card-background-color, var(--primary-background-color)));
      color: var(--primary-text-color);
      width: min(380px, calc(100vw - 32px));
      max-height: calc(100vh - 32px);
      box-shadow: var(--ha-card-box-shadow, 0 8px 32px rgba(0, 0, 0, 0.3));
      overflow: visible;
    }
    .alarm-dialog[open] {
      animation: dialog-in 150ms ease-out;
    }
    .alarm-dialog::backdrop {
      background: var(--mdc-dialog-scrim-color, rgba(0, 0, 0, 0.32));
    }
    @keyframes dialog-in {
      from {
        opacity: 0;
        transform: scale(0.96);
      }
    }
    .dialog-surface {
      display: flex;
      flex-direction: column;
      max-height: inherit;
    }
    .dialog-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 8px 4px 20px;
    }
    .dialog-title {
      flex: 1;
      font-size: 20px;
      font-weight: var(--ha-font-weight-normal, 400);
    }
    .dialog-header ha-icon-button {
      --ha-icon-button-size: 40px;
      color: var(--secondary-text-color);
    }
    .dialog-content {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 8px 20px 4px;
      overflow-y: auto;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .field-label {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      font-size: 14px;
      color: var(--secondary-text-color);
    }
    .field-hint {
      color: var(--primary-text-color);
    }
    .field-error {
      font-size: 12px;
      color: var(--error-color);
    }
    .days {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 4px;
    }
    .day {
      min-width: 0;
      height: 36px;
      padding: 0 2px;
      border: 1px solid var(--divider-color);
      border-radius: 18px;
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 13px;
      cursor: pointer;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      transition: background-color 120ms, color 120ms, border-color 120ms;
    }
    .day:hover {
      border-color: var(--primary-color);
    }
    .day:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .day.on {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .toggles {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .toggle {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 40px;
      padding: 0 12px;
      border-radius: 12px;
      background: var(--secondary-background-color);
      cursor: pointer;
    }
    .dialog-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 16px 16px 16px 12px;
    }
  `,t([ct({attribute:!1})],zt.prototype,"hass",void 0),t([pt()],zt.prototype,"_config",void 0),t([pt()],zt.prototype,"_original",void 0),t([pt()],zt.prototype,"_draft",void 0),t([pt()],zt.prototype,"_busy",void 0),t([pt()],zt.prototype,"_error",void 0),t([pt()],zt.prototype,"_edit",void 0),t([pt()],zt.prototype,"_masterDraft",void 0),zt=t([lt(mt)],zt),window.customCards=window.customCards||[],window.customCards.push({type:mt,name:"Qingping Alarm Clock Card",description:"View, add, edit and delete alarms on a Qingping CGD1 alarm clock.",preview:!1,documentationURL:"https://github.com/ov1d1u/qingping_alarm_clock"}),console.info("%c QINGPING-ALARM-CLOCK-CARD %c v1.0.0 ","font-weight: bold","");export{zt as QingpingAlarmClockCard};
