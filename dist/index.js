function Re(t,e,n){return Math.max(e,Math.min(t,n))}function de(t,e,n,r){return{x:Math.max(0,Math.min(t,Math.max(0,window.innerWidth-n))),y:Math.max(0,Math.min(e,Math.max(0,window.innerHeight-r)))}}var k;(function(t){t.assertEqual=s=>s;function e(s){}t.assertIs=e;function n(s){throw new Error}t.assertNever=n,t.arrayToEnum=s=>{let a={};for(let o of s)a[o]=o;return a},t.getValidEnumValues=s=>{let a=t.objectKeys(s).filter(i=>typeof s[s[i]]!="number"),o={};for(let i of a)o[i]=s[i];return t.objectValues(o)},t.objectValues=s=>t.objectKeys(s).map(function(a){return s[a]}),t.objectKeys=typeof Object.keys=="function"?s=>Object.keys(s):s=>{let a=[];for(let o in s)Object.prototype.hasOwnProperty.call(s,o)&&a.push(o);return a},t.find=(s,a)=>{for(let o of s)if(a(o))return o},t.isInteger=typeof Number.isInteger=="function"?s=>Number.isInteger(s):s=>typeof s=="number"&&isFinite(s)&&Math.floor(s)===s;function r(s,a=" | "){return s.map(o=>typeof o=="string"?`'${o}'`:o).join(a)}t.joinValues=r,t.jsonStringifyReplacer=(s,a)=>typeof a=="bigint"?a.toString():a})(k||(k={}));var mn;(function(t){t.mergeShapes=(e,n)=>({...e,...n})})(mn||(mn={}));var v=k.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),ve=t=>{switch(typeof t){case"undefined":return v.undefined;case"string":return v.string;case"number":return isNaN(t)?v.nan:v.number;case"boolean":return v.boolean;case"function":return v.function;case"bigint":return v.bigint;case"symbol":return v.symbol;case"object":return Array.isArray(t)?v.array:t===null?v.null:t.then&&typeof t.then=="function"&&t.catch&&typeof t.catch=="function"?v.promise:typeof Map<"u"&&t instanceof Map?v.map:typeof Set<"u"&&t instanceof Set?v.set:typeof Date<"u"&&t instanceof Date?v.date:v.object;default:return v.unknown}},g=k.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]),ia=t=>JSON.stringify(t,null,2).replace(/"([^"]+)":/g,"$1:"),F=class t extends Error{constructor(e){super(),this.issues=[],this.addIssue=r=>{this.issues=[...this.issues,r]},this.addIssues=(r=[])=>{this.issues=[...this.issues,...r]};let n=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,n):this.__proto__=n,this.name="ZodError",this.issues=e}get errors(){return this.issues}format(e){let n=e||function(a){return a.message},r={_errors:[]},s=a=>{for(let o of a.issues)if(o.code==="invalid_union")o.unionErrors.map(s);else if(o.code==="invalid_return_type")s(o.returnTypeError);else if(o.code==="invalid_arguments")s(o.argumentsError);else if(o.path.length===0)r._errors.push(n(o));else{let i=r,l=0;for(;l<o.path.length;){let c=o.path[l];l===o.path.length-1?(i[c]=i[c]||{_errors:[]},i[c]._errors.push(n(o))):i[c]=i[c]||{_errors:[]},i=i[c],l++}}};return s(this),r}static assert(e){if(!(e instanceof t))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,k.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=n=>n.message){let n={},r=[];for(let s of this.issues)s.path.length>0?(n[s.path[0]]=n[s.path[0]]||[],n[s.path[0]].push(e(s))):r.push(e(s));return{formErrors:r,fieldErrors:n}}get formErrors(){return this.flatten()}};F.create=t=>new F(t);var ze=(t,e)=>{let n;switch(t.code){case g.invalid_type:t.received===v.undefined?n="Required":n=`Expected ${t.expected}, received ${t.received}`;break;case g.invalid_literal:n=`Invalid literal value, expected ${JSON.stringify(t.expected,k.jsonStringifyReplacer)}`;break;case g.unrecognized_keys:n=`Unrecognized key(s) in object: ${k.joinValues(t.keys,", ")}`;break;case g.invalid_union:n="Invalid input";break;case g.invalid_union_discriminator:n=`Invalid discriminator value. Expected ${k.joinValues(t.options)}`;break;case g.invalid_enum_value:n=`Invalid enum value. Expected ${k.joinValues(t.options)}, received '${t.received}'`;break;case g.invalid_arguments:n="Invalid function arguments";break;case g.invalid_return_type:n="Invalid function return type";break;case g.invalid_date:n="Invalid date";break;case g.invalid_string:typeof t.validation=="object"?"includes"in t.validation?(n=`Invalid input: must include "${t.validation.includes}"`,typeof t.validation.position=="number"&&(n=`${n} at one or more positions greater than or equal to ${t.validation.position}`)):"startsWith"in t.validation?n=`Invalid input: must start with "${t.validation.startsWith}"`:"endsWith"in t.validation?n=`Invalid input: must end with "${t.validation.endsWith}"`:k.assertNever(t.validation):t.validation!=="regex"?n=`Invalid ${t.validation}`:n="Invalid";break;case g.too_small:t.type==="array"?n=`Array must contain ${t.exact?"exactly":t.inclusive?"at least":"more than"} ${t.minimum} element(s)`:t.type==="string"?n=`String must contain ${t.exact?"exactly":t.inclusive?"at least":"over"} ${t.minimum} character(s)`:t.type==="number"?n=`Number must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "}${t.minimum}`:t.type==="date"?n=`Date must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(t.minimum))}`:n="Invalid input";break;case g.too_big:t.type==="array"?n=`Array must contain ${t.exact?"exactly":t.inclusive?"at most":"less than"} ${t.maximum} element(s)`:t.type==="string"?n=`String must contain ${t.exact?"exactly":t.inclusive?"at most":"under"} ${t.maximum} character(s)`:t.type==="number"?n=`Number must be ${t.exact?"exactly":t.inclusive?"less than or equal to":"less than"} ${t.maximum}`:t.type==="bigint"?n=`BigInt must be ${t.exact?"exactly":t.inclusive?"less than or equal to":"less than"} ${t.maximum}`:t.type==="date"?n=`Date must be ${t.exact?"exactly":t.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(t.maximum))}`:n="Invalid input";break;case g.custom:n="Invalid input";break;case g.invalid_intersection_types:n="Intersection results could not be merged";break;case g.not_multiple_of:n=`Number must be a multiple of ${t.multipleOf}`;break;case g.not_finite:n="Number must be finite";break;default:n=e.defaultError,k.assertNever(t)}return{message:n}},er=ze;function la(t){er=t}function kt(){return er}var Lt=t=>{let{data:e,path:n,errorMaps:r,issueData:s}=t,a=[...n,...s.path||[]],o={...s,path:a};if(s.message!==void 0)return{...s,path:a,message:s.message};let i="",l=r.filter(c=>!!c).slice().reverse();for(let c of l)i=c(o,{data:e,defaultError:i}).message;return{...s,path:a,message:i}},ca=[];function y(t,e){let n=kt(),r=Lt({issueData:e,data:t.data,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,n,n===ze?void 0:ze].filter(s=>!!s)});t.common.issues.push(r)}var H=class t{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,n){let r=[];for(let s of n){if(s.status==="aborted")return _;s.status==="dirty"&&e.dirty(),r.push(s.value)}return{status:e.value,value:r}}static async mergeObjectAsync(e,n){let r=[];for(let s of n){let a=await s.key,o=await s.value;r.push({key:a,value:o})}return t.mergeObjectSync(e,r)}static mergeObjectSync(e,n){let r={};for(let s of n){let{key:a,value:o}=s;if(a.status==="aborted"||o.status==="aborted")return _;a.status==="dirty"&&e.dirty(),o.status==="dirty"&&e.dirty(),a.value!=="__proto__"&&(typeof o.value<"u"||s.alwaysSet)&&(r[a.value]=o.value)}return{status:e.value,value:r}}},_=Object.freeze({status:"aborted"}),Xe=t=>({status:"dirty",value:t}),O=t=>({status:"valid",value:t}),gn=t=>t.status==="aborted",hn=t=>t.status==="dirty",ut=t=>t.status==="valid",pt=t=>typeof Promise<"u"&&t instanceof Promise;function At(t,e,n,r){if(n==="a"&&!r)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?t!==e||!r:!e.has(t))throw new TypeError("Cannot read private member from an object whose class did not declare it");return n==="m"?r:n==="a"?r.call(t):r?r.value:e.get(t)}function tr(t,e,n,r,s){if(r==="m")throw new TypeError("Private method is not writable");if(r==="a"&&!s)throw new TypeError("Private accessor was defined without a setter");if(typeof e=="function"?t!==e||!s:!e.has(t))throw new TypeError("Cannot write private member to an object whose class did not declare it");return r==="a"?s.call(t,n):s?s.value=n:e.set(t,n),n}var x;(function(t){t.errToObj=e=>typeof e=="string"?{message:e}:e||{},t.toString=e=>typeof e=="string"?e:e?.message})(x||(x={}));var ct,dt,G=class{constructor(e,n,r,s){this._cachedPath=[],this.parent=e,this.data=n,this._path=r,this._key=s}get path(){return this._cachedPath.length||(this._key instanceof Array?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}},Jn=(t,e)=>{if(ut(e))return{success:!0,data:e.value};if(!t.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;let n=new F(t.common.issues);return this._error=n,this._error}}};function w(t){if(!t)return{};let{errorMap:e,invalid_type_error:n,required_error:r,description:s}=t;if(e&&(n||r))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:s}:{errorMap:(o,i)=>{var l,c;let{message:d}=t;return o.code==="invalid_enum_value"?{message:d??i.defaultError}:typeof i.data>"u"?{message:(l=d??r)!==null&&l!==void 0?l:i.defaultError}:o.code!=="invalid_type"?{message:i.defaultError}:{message:(c=d??n)!==null&&c!==void 0?c:i.defaultError}},description:s}}var T=class{constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this)}get description(){return this._def.description}_getType(e){return ve(e.data)}_getOrReturnCtx(e,n){return n||{common:e.parent.common,data:e.data,parsedType:ve(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new H,ctx:{common:e.parent.common,data:e.data,parsedType:ve(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){let n=this._parse(e);if(pt(n))throw new Error("Synchronous parse encountered promise.");return n}_parseAsync(e){let n=this._parse(e);return Promise.resolve(n)}parse(e,n){let r=this.safeParse(e,n);if(r.success)return r.data;throw r.error}safeParse(e,n){var r;let s={common:{issues:[],async:(r=n?.async)!==null&&r!==void 0?r:!1,contextualErrorMap:n?.errorMap},path:n?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:ve(e)},a=this._parseSync({data:e,path:s.path,parent:s});return Jn(s,a)}async parseAsync(e,n){let r=await this.safeParseAsync(e,n);if(r.success)return r.data;throw r.error}async safeParseAsync(e,n){let r={common:{issues:[],contextualErrorMap:n?.errorMap,async:!0},path:n?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:ve(e)},s=this._parse({data:e,path:r.path,parent:r}),a=await(pt(s)?s:Promise.resolve(s));return Jn(r,a)}refine(e,n){let r=s=>typeof n=="string"||typeof n>"u"?{message:n}:typeof n=="function"?n(s):n;return this._refinement((s,a)=>{let o=e(s),i=()=>a.addIssue({code:g.custom,...r(s)});return typeof Promise<"u"&&o instanceof Promise?o.then(l=>l?!0:(i(),!1)):o?!0:(i(),!1)})}refinement(e,n){return this._refinement((r,s)=>e(r)?!0:(s.addIssue(typeof n=="function"?n(r,s):n),!1))}_refinement(e){return new W({schema:this,typeName:S.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}optional(){return Z.create(this,this._def)}nullable(){return oe.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return fe.create(this,this._def)}promise(){return xe.create(this,this._def)}or(e){return Pe.create([this,e],this._def)}and(e){return Ie.create(this,e,this._def)}transform(e){return new W({...w(this._def),schema:this,typeName:S.ZodEffects,effect:{type:"transform",transform:e}})}default(e){let n=typeof e=="function"?e:()=>e;return new Ue({...w(this._def),innerType:this,defaultValue:n,typeName:S.ZodDefault})}brand(){return new ft({typeName:S.ZodBranded,type:this,...w(this._def)})}catch(e){let n=typeof e=="function"?e:()=>e;return new qe({...w(this._def),innerType:this,catchValue:n,typeName:S.ZodCatch})}describe(e){let n=this.constructor;return new n({...this._def,description:e})}pipe(e){return mt.create(this,e)}readonly(){return je.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}},da=/^c[^\s-]{8,}$/i,ua=/^[0-9a-z]+$/,pa=/^[0-9A-HJKMNP-TV-Z]{26}$/,fa=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,ma=/^[a-z0-9_-]{21}$/i,ga=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,ha=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,ya="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$",fn,va=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Ea=/^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,ba=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,nr="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",xa=new RegExp(`^${nr}$`);function rr(t){let e="([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";return t.precision?e=`${e}\\.\\d{${t.precision}}`:t.precision==null&&(e=`${e}(\\.\\d+)?`),e}function Sa(t){return new RegExp(`^${rr(t)}$`)}function sr(t){let e=`${nr}T${rr(t)}`,n=[];return n.push(t.local?"Z?":"Z"),t.offset&&n.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${n.join("|")})`,new RegExp(`^${e}$`)}function _a(t,e){return!!((e==="v4"||!e)&&va.test(t)||(e==="v6"||!e)&&Ea.test(t))}var Ee=class t extends T{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==v.string){let a=this._getOrReturnCtx(e);return y(a,{code:g.invalid_type,expected:v.string,received:a.parsedType}),_}let r=new H,s;for(let a of this._def.checks)if(a.kind==="min")e.data.length<a.value&&(s=this._getOrReturnCtx(e,s),y(s,{code:g.too_small,minimum:a.value,type:"string",inclusive:!0,exact:!1,message:a.message}),r.dirty());else if(a.kind==="max")e.data.length>a.value&&(s=this._getOrReturnCtx(e,s),y(s,{code:g.too_big,maximum:a.value,type:"string",inclusive:!0,exact:!1,message:a.message}),r.dirty());else if(a.kind==="length"){let o=e.data.length>a.value,i=e.data.length<a.value;(o||i)&&(s=this._getOrReturnCtx(e,s),o?y(s,{code:g.too_big,maximum:a.value,type:"string",inclusive:!0,exact:!0,message:a.message}):i&&y(s,{code:g.too_small,minimum:a.value,type:"string",inclusive:!0,exact:!0,message:a.message}),r.dirty())}else if(a.kind==="email")ha.test(e.data)||(s=this._getOrReturnCtx(e,s),y(s,{validation:"email",code:g.invalid_string,message:a.message}),r.dirty());else if(a.kind==="emoji")fn||(fn=new RegExp(ya,"u")),fn.test(e.data)||(s=this._getOrReturnCtx(e,s),y(s,{validation:"emoji",code:g.invalid_string,message:a.message}),r.dirty());else if(a.kind==="uuid")fa.test(e.data)||(s=this._getOrReturnCtx(e,s),y(s,{validation:"uuid",code:g.invalid_string,message:a.message}),r.dirty());else if(a.kind==="nanoid")ma.test(e.data)||(s=this._getOrReturnCtx(e,s),y(s,{validation:"nanoid",code:g.invalid_string,message:a.message}),r.dirty());else if(a.kind==="cuid")da.test(e.data)||(s=this._getOrReturnCtx(e,s),y(s,{validation:"cuid",code:g.invalid_string,message:a.message}),r.dirty());else if(a.kind==="cuid2")ua.test(e.data)||(s=this._getOrReturnCtx(e,s),y(s,{validation:"cuid2",code:g.invalid_string,message:a.message}),r.dirty());else if(a.kind==="ulid")pa.test(e.data)||(s=this._getOrReturnCtx(e,s),y(s,{validation:"ulid",code:g.invalid_string,message:a.message}),r.dirty());else if(a.kind==="url")try{new URL(e.data)}catch{s=this._getOrReturnCtx(e,s),y(s,{validation:"url",code:g.invalid_string,message:a.message}),r.dirty()}else a.kind==="regex"?(a.regex.lastIndex=0,a.regex.test(e.data)||(s=this._getOrReturnCtx(e,s),y(s,{validation:"regex",code:g.invalid_string,message:a.message}),r.dirty())):a.kind==="trim"?e.data=e.data.trim():a.kind==="includes"?e.data.includes(a.value,a.position)||(s=this._getOrReturnCtx(e,s),y(s,{code:g.invalid_string,validation:{includes:a.value,position:a.position},message:a.message}),r.dirty()):a.kind==="toLowerCase"?e.data=e.data.toLowerCase():a.kind==="toUpperCase"?e.data=e.data.toUpperCase():a.kind==="startsWith"?e.data.startsWith(a.value)||(s=this._getOrReturnCtx(e,s),y(s,{code:g.invalid_string,validation:{startsWith:a.value},message:a.message}),r.dirty()):a.kind==="endsWith"?e.data.endsWith(a.value)||(s=this._getOrReturnCtx(e,s),y(s,{code:g.invalid_string,validation:{endsWith:a.value},message:a.message}),r.dirty()):a.kind==="datetime"?sr(a).test(e.data)||(s=this._getOrReturnCtx(e,s),y(s,{code:g.invalid_string,validation:"datetime",message:a.message}),r.dirty()):a.kind==="date"?xa.test(e.data)||(s=this._getOrReturnCtx(e,s),y(s,{code:g.invalid_string,validation:"date",message:a.message}),r.dirty()):a.kind==="time"?Sa(a).test(e.data)||(s=this._getOrReturnCtx(e,s),y(s,{code:g.invalid_string,validation:"time",message:a.message}),r.dirty()):a.kind==="duration"?ga.test(e.data)||(s=this._getOrReturnCtx(e,s),y(s,{validation:"duration",code:g.invalid_string,message:a.message}),r.dirty()):a.kind==="ip"?_a(e.data,a.version)||(s=this._getOrReturnCtx(e,s),y(s,{validation:"ip",code:g.invalid_string,message:a.message}),r.dirty()):a.kind==="base64"?ba.test(e.data)||(s=this._getOrReturnCtx(e,s),y(s,{validation:"base64",code:g.invalid_string,message:a.message}),r.dirty()):k.assertNever(a);return{status:r.value,value:e.data}}_regex(e,n,r){return this.refinement(s=>e.test(s),{validation:n,code:g.invalid_string,...x.errToObj(r)})}_addCheck(e){return new t({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...x.errToObj(e)})}url(e){return this._addCheck({kind:"url",...x.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...x.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...x.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...x.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...x.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...x.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...x.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...x.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...x.errToObj(e)})}datetime(e){var n,r;return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof e?.precision>"u"?null:e?.precision,offset:(n=e?.offset)!==null&&n!==void 0?n:!1,local:(r=e?.local)!==null&&r!==void 0?r:!1,...x.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof e?.precision>"u"?null:e?.precision,...x.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...x.errToObj(e)})}regex(e,n){return this._addCheck({kind:"regex",regex:e,...x.errToObj(n)})}includes(e,n){return this._addCheck({kind:"includes",value:e,position:n?.position,...x.errToObj(n?.message)})}startsWith(e,n){return this._addCheck({kind:"startsWith",value:e,...x.errToObj(n)})}endsWith(e,n){return this._addCheck({kind:"endsWith",value:e,...x.errToObj(n)})}min(e,n){return this._addCheck({kind:"min",value:e,...x.errToObj(n)})}max(e,n){return this._addCheck({kind:"max",value:e,...x.errToObj(n)})}length(e,n){return this._addCheck({kind:"length",value:e,...x.errToObj(n)})}nonempty(e){return this.min(1,x.errToObj(e))}trim(){return new t({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new t({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new t({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get minLength(){let e=null;for(let n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e}get maxLength(){let e=null;for(let n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e}};Ee.create=t=>{var e;return new Ee({checks:[],typeName:S.ZodString,coerce:(e=t?.coerce)!==null&&e!==void 0?e:!1,...w(t)})};function wa(t,e){let n=(t.toString().split(".")[1]||"").length,r=(e.toString().split(".")[1]||"").length,s=n>r?n:r,a=parseInt(t.toFixed(s).replace(".","")),o=parseInt(e.toFixed(s).replace(".",""));return a%o/Math.pow(10,s)}var ke=class t extends T{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==v.number){let a=this._getOrReturnCtx(e);return y(a,{code:g.invalid_type,expected:v.number,received:a.parsedType}),_}let r,s=new H;for(let a of this._def.checks)a.kind==="int"?k.isInteger(e.data)||(r=this._getOrReturnCtx(e,r),y(r,{code:g.invalid_type,expected:"integer",received:"float",message:a.message}),s.dirty()):a.kind==="min"?(a.inclusive?e.data<a.value:e.data<=a.value)&&(r=this._getOrReturnCtx(e,r),y(r,{code:g.too_small,minimum:a.value,type:"number",inclusive:a.inclusive,exact:!1,message:a.message}),s.dirty()):a.kind==="max"?(a.inclusive?e.data>a.value:e.data>=a.value)&&(r=this._getOrReturnCtx(e,r),y(r,{code:g.too_big,maximum:a.value,type:"number",inclusive:a.inclusive,exact:!1,message:a.message}),s.dirty()):a.kind==="multipleOf"?wa(e.data,a.value)!==0&&(r=this._getOrReturnCtx(e,r),y(r,{code:g.not_multiple_of,multipleOf:a.value,message:a.message}),s.dirty()):a.kind==="finite"?Number.isFinite(e.data)||(r=this._getOrReturnCtx(e,r),y(r,{code:g.not_finite,message:a.message}),s.dirty()):k.assertNever(a);return{status:s.value,value:e.data}}gte(e,n){return this.setLimit("min",e,!0,x.toString(n))}gt(e,n){return this.setLimit("min",e,!1,x.toString(n))}lte(e,n){return this.setLimit("max",e,!0,x.toString(n))}lt(e,n){return this.setLimit("max",e,!1,x.toString(n))}setLimit(e,n,r,s){return new t({...this._def,checks:[...this._def.checks,{kind:e,value:n,inclusive:r,message:x.toString(s)}]})}_addCheck(e){return new t({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:x.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:x.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:x.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:x.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:x.toString(e)})}multipleOf(e,n){return this._addCheck({kind:"multipleOf",value:e,message:x.toString(n)})}finite(e){return this._addCheck({kind:"finite",message:x.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:x.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:x.toString(e)})}get minValue(){let e=null;for(let n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e}get maxValue(){let e=null;for(let n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&k.isInteger(e.value))}get isFinite(){let e=null,n=null;for(let r of this._def.checks){if(r.kind==="finite"||r.kind==="int"||r.kind==="multipleOf")return!0;r.kind==="min"?(n===null||r.value>n)&&(n=r.value):r.kind==="max"&&(e===null||r.value<e)&&(e=r.value)}return Number.isFinite(n)&&Number.isFinite(e)}};ke.create=t=>new ke({checks:[],typeName:S.ZodNumber,coerce:t?.coerce||!1,...w(t)});var Le=class t extends T{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce&&(e.data=BigInt(e.data)),this._getType(e)!==v.bigint){let a=this._getOrReturnCtx(e);return y(a,{code:g.invalid_type,expected:v.bigint,received:a.parsedType}),_}let r,s=new H;for(let a of this._def.checks)a.kind==="min"?(a.inclusive?e.data<a.value:e.data<=a.value)&&(r=this._getOrReturnCtx(e,r),y(r,{code:g.too_small,type:"bigint",minimum:a.value,inclusive:a.inclusive,message:a.message}),s.dirty()):a.kind==="max"?(a.inclusive?e.data>a.value:e.data>=a.value)&&(r=this._getOrReturnCtx(e,r),y(r,{code:g.too_big,type:"bigint",maximum:a.value,inclusive:a.inclusive,message:a.message}),s.dirty()):a.kind==="multipleOf"?e.data%a.value!==BigInt(0)&&(r=this._getOrReturnCtx(e,r),y(r,{code:g.not_multiple_of,multipleOf:a.value,message:a.message}),s.dirty()):k.assertNever(a);return{status:s.value,value:e.data}}gte(e,n){return this.setLimit("min",e,!0,x.toString(n))}gt(e,n){return this.setLimit("min",e,!1,x.toString(n))}lte(e,n){return this.setLimit("max",e,!0,x.toString(n))}lt(e,n){return this.setLimit("max",e,!1,x.toString(n))}setLimit(e,n,r,s){return new t({...this._def,checks:[...this._def.checks,{kind:e,value:n,inclusive:r,message:x.toString(s)}]})}_addCheck(e){return new t({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:x.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:x.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:x.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:x.toString(e)})}multipleOf(e,n){return this._addCheck({kind:"multipleOf",value:e,message:x.toString(n)})}get minValue(){let e=null;for(let n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e}get maxValue(){let e=null;for(let n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e}};Le.create=t=>{var e;return new Le({checks:[],typeName:S.ZodBigInt,coerce:(e=t?.coerce)!==null&&e!==void 0?e:!1,...w(t)})};var Ae=class extends T{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==v.boolean){let r=this._getOrReturnCtx(e);return y(r,{code:g.invalid_type,expected:v.boolean,received:r.parsedType}),_}return O(e.data)}};Ae.create=t=>new Ae({typeName:S.ZodBoolean,coerce:t?.coerce||!1,...w(t)});var Me=class t extends T{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==v.date){let a=this._getOrReturnCtx(e);return y(a,{code:g.invalid_type,expected:v.date,received:a.parsedType}),_}if(isNaN(e.data.getTime())){let a=this._getOrReturnCtx(e);return y(a,{code:g.invalid_date}),_}let r=new H,s;for(let a of this._def.checks)a.kind==="min"?e.data.getTime()<a.value&&(s=this._getOrReturnCtx(e,s),y(s,{code:g.too_small,message:a.message,inclusive:!0,exact:!1,minimum:a.value,type:"date"}),r.dirty()):a.kind==="max"?e.data.getTime()>a.value&&(s=this._getOrReturnCtx(e,s),y(s,{code:g.too_big,message:a.message,inclusive:!0,exact:!1,maximum:a.value,type:"date"}),r.dirty()):k.assertNever(a);return{status:r.value,value:new Date(e.data.getTime())}}_addCheck(e){return new t({...this._def,checks:[...this._def.checks,e]})}min(e,n){return this._addCheck({kind:"min",value:e.getTime(),message:x.toString(n)})}max(e,n){return this._addCheck({kind:"max",value:e.getTime(),message:x.toString(n)})}get minDate(){let e=null;for(let n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(let n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e!=null?new Date(e):null}};Me.create=t=>new Me({checks:[],coerce:t?.coerce||!1,typeName:S.ZodDate,...w(t)});var Ze=class extends T{_parse(e){if(this._getType(e)!==v.symbol){let r=this._getOrReturnCtx(e);return y(r,{code:g.invalid_type,expected:v.symbol,received:r.parsedType}),_}return O(e.data)}};Ze.create=t=>new Ze({typeName:S.ZodSymbol,...w(t)});var Ce=class extends T{_parse(e){if(this._getType(e)!==v.undefined){let r=this._getOrReturnCtx(e);return y(r,{code:g.invalid_type,expected:v.undefined,received:r.parsedType}),_}return O(e.data)}};Ce.create=t=>new Ce({typeName:S.ZodUndefined,...w(t)});var De=class extends T{_parse(e){if(this._getType(e)!==v.null){let r=this._getOrReturnCtx(e);return y(r,{code:g.invalid_type,expected:v.null,received:r.parsedType}),_}return O(e.data)}};De.create=t=>new De({typeName:S.ZodNull,...w(t)});var be=class extends T{constructor(){super(...arguments),this._any=!0}_parse(e){return O(e.data)}};be.create=t=>new be({typeName:S.ZodAny,...w(t)});var pe=class extends T{constructor(){super(...arguments),this._unknown=!0}_parse(e){return O(e.data)}};pe.create=t=>new pe({typeName:S.ZodUnknown,...w(t)});var K=class extends T{_parse(e){let n=this._getOrReturnCtx(e);return y(n,{code:g.invalid_type,expected:v.never,received:n.parsedType}),_}};K.create=t=>new K({typeName:S.ZodNever,...w(t)});var Ge=class extends T{_parse(e){if(this._getType(e)!==v.undefined){let r=this._getOrReturnCtx(e);return y(r,{code:g.invalid_type,expected:v.void,received:r.parsedType}),_}return O(e.data)}};Ge.create=t=>new Ge({typeName:S.ZodVoid,...w(t)});var fe=class t extends T{_parse(e){let{ctx:n,status:r}=this._processInputParams(e),s=this._def;if(n.parsedType!==v.array)return y(n,{code:g.invalid_type,expected:v.array,received:n.parsedType}),_;if(s.exactLength!==null){let o=n.data.length>s.exactLength.value,i=n.data.length<s.exactLength.value;(o||i)&&(y(n,{code:o?g.too_big:g.too_small,minimum:i?s.exactLength.value:void 0,maximum:o?s.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:s.exactLength.message}),r.dirty())}if(s.minLength!==null&&n.data.length<s.minLength.value&&(y(n,{code:g.too_small,minimum:s.minLength.value,type:"array",inclusive:!0,exact:!1,message:s.minLength.message}),r.dirty()),s.maxLength!==null&&n.data.length>s.maxLength.value&&(y(n,{code:g.too_big,maximum:s.maxLength.value,type:"array",inclusive:!0,exact:!1,message:s.maxLength.message}),r.dirty()),n.common.async)return Promise.all([...n.data].map((o,i)=>s.type._parseAsync(new G(n,o,n.path,i)))).then(o=>H.mergeArray(r,o));let a=[...n.data].map((o,i)=>s.type._parseSync(new G(n,o,n.path,i)));return H.mergeArray(r,a)}get element(){return this._def.type}min(e,n){return new t({...this._def,minLength:{value:e,message:x.toString(n)}})}max(e,n){return new t({...this._def,maxLength:{value:e,message:x.toString(n)}})}length(e,n){return new t({...this._def,exactLength:{value:e,message:x.toString(n)}})}nonempty(e){return this.min(1,e)}};fe.create=(t,e)=>new fe({type:t,minLength:null,maxLength:null,exactLength:null,typeName:S.ZodArray,...w(e)});function Ve(t){if(t instanceof q){let e={};for(let n in t.shape){let r=t.shape[n];e[n]=Z.create(Ve(r))}return new q({...t._def,shape:()=>e})}else return t instanceof fe?new fe({...t._def,type:Ve(t.element)}):t instanceof Z?Z.create(Ve(t.unwrap())):t instanceof oe?oe.create(Ve(t.unwrap())):t instanceof ae?ae.create(t.items.map(e=>Ve(e))):t}var q=class t extends T{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;let e=this._def.shape(),n=k.objectKeys(e);return this._cached={shape:e,keys:n}}_parse(e){if(this._getType(e)!==v.object){let c=this._getOrReturnCtx(e);return y(c,{code:g.invalid_type,expected:v.object,received:c.parsedType}),_}let{status:r,ctx:s}=this._processInputParams(e),{shape:a,keys:o}=this._getCached(),i=[];if(!(this._def.catchall instanceof K&&this._def.unknownKeys==="strip"))for(let c in s.data)o.includes(c)||i.push(c);let l=[];for(let c of o){let d=a[c],u=s.data[c];l.push({key:{status:"valid",value:c},value:d._parse(new G(s,u,s.path,c)),alwaysSet:c in s.data})}if(this._def.catchall instanceof K){let c=this._def.unknownKeys;if(c==="passthrough")for(let d of i)l.push({key:{status:"valid",value:d},value:{status:"valid",value:s.data[d]}});else if(c==="strict")i.length>0&&(y(s,{code:g.unrecognized_keys,keys:i}),r.dirty());else if(c!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{let c=this._def.catchall;for(let d of i){let u=s.data[d];l.push({key:{status:"valid",value:d},value:c._parse(new G(s,u,s.path,d)),alwaysSet:d in s.data})}}return s.common.async?Promise.resolve().then(async()=>{let c=[];for(let d of l){let u=await d.key,h=await d.value;c.push({key:u,value:h,alwaysSet:d.alwaysSet})}return c}).then(c=>H.mergeObjectSync(r,c)):H.mergeObjectSync(r,l)}get shape(){return this._def.shape()}strict(e){return x.errToObj,new t({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(n,r)=>{var s,a,o,i;let l=(o=(a=(s=this._def).errorMap)===null||a===void 0?void 0:a.call(s,n,r).message)!==null&&o!==void 0?o:r.defaultError;return n.code==="unrecognized_keys"?{message:(i=x.errToObj(e).message)!==null&&i!==void 0?i:l}:{message:l}}}:{}})}strip(){return new t({...this._def,unknownKeys:"strip"})}passthrough(){return new t({...this._def,unknownKeys:"passthrough"})}extend(e){return new t({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new t({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:S.ZodObject})}setKey(e,n){return this.augment({[e]:n})}catchall(e){return new t({...this._def,catchall:e})}pick(e){let n={};return k.objectKeys(e).forEach(r=>{e[r]&&this.shape[r]&&(n[r]=this.shape[r])}),new t({...this._def,shape:()=>n})}omit(e){let n={};return k.objectKeys(this.shape).forEach(r=>{e[r]||(n[r]=this.shape[r])}),new t({...this._def,shape:()=>n})}deepPartial(){return Ve(this)}partial(e){let n={};return k.objectKeys(this.shape).forEach(r=>{let s=this.shape[r];e&&!e[r]?n[r]=s:n[r]=s.optional()}),new t({...this._def,shape:()=>n})}required(e){let n={};return k.objectKeys(this.shape).forEach(r=>{if(e&&!e[r])n[r]=this.shape[r];else{let a=this.shape[r];for(;a instanceof Z;)a=a._def.innerType;n[r]=a}}),new t({...this._def,shape:()=>n})}keyof(){return ar(k.objectKeys(this.shape))}};q.create=(t,e)=>new q({shape:()=>t,unknownKeys:"strip",catchall:K.create(),typeName:S.ZodObject,...w(e)});q.strictCreate=(t,e)=>new q({shape:()=>t,unknownKeys:"strict",catchall:K.create(),typeName:S.ZodObject,...w(e)});q.lazycreate=(t,e)=>new q({shape:t,unknownKeys:"strip",catchall:K.create(),typeName:S.ZodObject,...w(e)});var Pe=class extends T{_parse(e){let{ctx:n}=this._processInputParams(e),r=this._def.options;function s(a){for(let i of a)if(i.result.status==="valid")return i.result;for(let i of a)if(i.result.status==="dirty")return n.common.issues.push(...i.ctx.common.issues),i.result;let o=a.map(i=>new F(i.ctx.common.issues));return y(n,{code:g.invalid_union,unionErrors:o}),_}if(n.common.async)return Promise.all(r.map(async a=>{let o={...n,common:{...n.common,issues:[]},parent:null};return{result:await a._parseAsync({data:n.data,path:n.path,parent:o}),ctx:o}})).then(s);{let a,o=[];for(let l of r){let c={...n,common:{...n.common,issues:[]},parent:null},d=l._parseSync({data:n.data,path:n.path,parent:c});if(d.status==="valid")return d;d.status==="dirty"&&!a&&(a={result:d,ctx:c}),c.common.issues.length&&o.push(c.common.issues)}if(a)return n.common.issues.push(...a.ctx.common.issues),a.result;let i=o.map(l=>new F(l));return y(n,{code:g.invalid_union,unionErrors:i}),_}}get options(){return this._def.options}};Pe.create=(t,e)=>new Pe({options:t,typeName:S.ZodUnion,...w(e)});var ue=t=>t instanceof He?ue(t.schema):t instanceof W?ue(t.innerType()):t instanceof $e?[t.value]:t instanceof Oe?t.options:t instanceof Ne?k.objectValues(t.enum):t instanceof Ue?ue(t._def.innerType):t instanceof Ce?[void 0]:t instanceof De?[null]:t instanceof Z?[void 0,...ue(t.unwrap())]:t instanceof oe?[null,...ue(t.unwrap())]:t instanceof ft||t instanceof je?ue(t.unwrap()):t instanceof qe?ue(t._def.innerType):[],Mt=class t extends T{_parse(e){let{ctx:n}=this._processInputParams(e);if(n.parsedType!==v.object)return y(n,{code:g.invalid_type,expected:v.object,received:n.parsedType}),_;let r=this.discriminator,s=n.data[r],a=this.optionsMap.get(s);return a?n.common.async?a._parseAsync({data:n.data,path:n.path,parent:n}):a._parseSync({data:n.data,path:n.path,parent:n}):(y(n,{code:g.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[r]}),_)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(e,n,r){let s=new Map;for(let a of n){let o=ue(a.shape[e]);if(!o.length)throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);for(let i of o){if(s.has(i))throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(i)}`);s.set(i,a)}}return new t({typeName:S.ZodDiscriminatedUnion,discriminator:e,options:n,optionsMap:s,...w(r)})}};function yn(t,e){let n=ve(t),r=ve(e);if(t===e)return{valid:!0,data:t};if(n===v.object&&r===v.object){let s=k.objectKeys(e),a=k.objectKeys(t).filter(i=>s.indexOf(i)!==-1),o={...t,...e};for(let i of a){let l=yn(t[i],e[i]);if(!l.valid)return{valid:!1};o[i]=l.data}return{valid:!0,data:o}}else if(n===v.array&&r===v.array){if(t.length!==e.length)return{valid:!1};let s=[];for(let a=0;a<t.length;a++){let o=t[a],i=e[a],l=yn(o,i);if(!l.valid)return{valid:!1};s.push(l.data)}return{valid:!0,data:s}}else return n===v.date&&r===v.date&&+t==+e?{valid:!0,data:t}:{valid:!1}}var Ie=class extends T{_parse(e){let{status:n,ctx:r}=this._processInputParams(e),s=(a,o)=>{if(gn(a)||gn(o))return _;let i=yn(a.value,o.value);return i.valid?((hn(a)||hn(o))&&n.dirty(),{status:n.value,value:i.data}):(y(r,{code:g.invalid_intersection_types}),_)};return r.common.async?Promise.all([this._def.left._parseAsync({data:r.data,path:r.path,parent:r}),this._def.right._parseAsync({data:r.data,path:r.path,parent:r})]).then(([a,o])=>s(a,o)):s(this._def.left._parseSync({data:r.data,path:r.path,parent:r}),this._def.right._parseSync({data:r.data,path:r.path,parent:r}))}};Ie.create=(t,e,n)=>new Ie({left:t,right:e,typeName:S.ZodIntersection,...w(n)});var ae=class t extends T{_parse(e){let{status:n,ctx:r}=this._processInputParams(e);if(r.parsedType!==v.array)return y(r,{code:g.invalid_type,expected:v.array,received:r.parsedType}),_;if(r.data.length<this._def.items.length)return y(r,{code:g.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),_;!this._def.rest&&r.data.length>this._def.items.length&&(y(r,{code:g.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),n.dirty());let a=[...r.data].map((o,i)=>{let l=this._def.items[i]||this._def.rest;return l?l._parse(new G(r,o,r.path,i)):null}).filter(o=>!!o);return r.common.async?Promise.all(a).then(o=>H.mergeArray(n,o)):H.mergeArray(n,a)}get items(){return this._def.items}rest(e){return new t({...this._def,rest:e})}};ae.create=(t,e)=>{if(!Array.isArray(t))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new ae({items:t,typeName:S.ZodTuple,rest:null,...w(e)})};var Ct=class t extends T{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:n,ctx:r}=this._processInputParams(e);if(r.parsedType!==v.object)return y(r,{code:g.invalid_type,expected:v.object,received:r.parsedType}),_;let s=[],a=this._def.keyType,o=this._def.valueType;for(let i in r.data)s.push({key:a._parse(new G(r,i,r.path,i)),value:o._parse(new G(r,r.data[i],r.path,i)),alwaysSet:i in r.data});return r.common.async?H.mergeObjectAsync(n,s):H.mergeObjectSync(n,s)}get element(){return this._def.valueType}static create(e,n,r){return n instanceof T?new t({keyType:e,valueType:n,typeName:S.ZodRecord,...w(r)}):new t({keyType:Ee.create(),valueType:e,typeName:S.ZodRecord,...w(n)})}},Ye=class extends T{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:n,ctx:r}=this._processInputParams(e);if(r.parsedType!==v.map)return y(r,{code:g.invalid_type,expected:v.map,received:r.parsedType}),_;let s=this._def.keyType,a=this._def.valueType,o=[...r.data.entries()].map(([i,l],c)=>({key:s._parse(new G(r,i,r.path,[c,"key"])),value:a._parse(new G(r,l,r.path,[c,"value"]))}));if(r.common.async){let i=new Map;return Promise.resolve().then(async()=>{for(let l of o){let c=await l.key,d=await l.value;if(c.status==="aborted"||d.status==="aborted")return _;(c.status==="dirty"||d.status==="dirty")&&n.dirty(),i.set(c.value,d.value)}return{status:n.value,value:i}})}else{let i=new Map;for(let l of o){let c=l.key,d=l.value;if(c.status==="aborted"||d.status==="aborted")return _;(c.status==="dirty"||d.status==="dirty")&&n.dirty(),i.set(c.value,d.value)}return{status:n.value,value:i}}}};Ye.create=(t,e,n)=>new Ye({valueType:e,keyType:t,typeName:S.ZodMap,...w(n)});var Je=class t extends T{_parse(e){let{status:n,ctx:r}=this._processInputParams(e);if(r.parsedType!==v.set)return y(r,{code:g.invalid_type,expected:v.set,received:r.parsedType}),_;let s=this._def;s.minSize!==null&&r.data.size<s.minSize.value&&(y(r,{code:g.too_small,minimum:s.minSize.value,type:"set",inclusive:!0,exact:!1,message:s.minSize.message}),n.dirty()),s.maxSize!==null&&r.data.size>s.maxSize.value&&(y(r,{code:g.too_big,maximum:s.maxSize.value,type:"set",inclusive:!0,exact:!1,message:s.maxSize.message}),n.dirty());let a=this._def.valueType;function o(l){let c=new Set;for(let d of l){if(d.status==="aborted")return _;d.status==="dirty"&&n.dirty(),c.add(d.value)}return{status:n.value,value:c}}let i=[...r.data.values()].map((l,c)=>a._parse(new G(r,l,r.path,c)));return r.common.async?Promise.all(i).then(l=>o(l)):o(i)}min(e,n){return new t({...this._def,minSize:{value:e,message:x.toString(n)}})}max(e,n){return new t({...this._def,maxSize:{value:e,message:x.toString(n)}})}size(e,n){return this.min(e,n).max(e,n)}nonempty(e){return this.min(1,e)}};Je.create=(t,e)=>new Je({valueType:t,minSize:null,maxSize:null,typeName:S.ZodSet,...w(e)});var Dt=class t extends T{constructor(){super(...arguments),this.validate=this.implement}_parse(e){let{ctx:n}=this._processInputParams(e);if(n.parsedType!==v.function)return y(n,{code:g.invalid_type,expected:v.function,received:n.parsedType}),_;function r(i,l){return Lt({data:i,path:n.path,errorMaps:[n.common.contextualErrorMap,n.schemaErrorMap,kt(),ze].filter(c=>!!c),issueData:{code:g.invalid_arguments,argumentsError:l}})}function s(i,l){return Lt({data:i,path:n.path,errorMaps:[n.common.contextualErrorMap,n.schemaErrorMap,kt(),ze].filter(c=>!!c),issueData:{code:g.invalid_return_type,returnTypeError:l}})}let a={errorMap:n.common.contextualErrorMap},o=n.data;if(this._def.returns instanceof xe){let i=this;return O(async function(...l){let c=new F([]),d=await i._def.args.parseAsync(l,a).catch(f=>{throw c.addIssue(r(l,f)),c}),u=await Reflect.apply(o,this,d);return await i._def.returns._def.type.parseAsync(u,a).catch(f=>{throw c.addIssue(s(u,f)),c})})}else{let i=this;return O(function(...l){let c=i._def.args.safeParse(l,a);if(!c.success)throw new F([r(l,c.error)]);let d=Reflect.apply(o,this,c.data),u=i._def.returns.safeParse(d,a);if(!u.success)throw new F([s(d,u.error)]);return u.data})}}parameters(){return this._def.args}returnType(){return this._def.returns}args(...e){return new t({...this._def,args:ae.create(e).rest(pe.create())})}returns(e){return new t({...this._def,returns:e})}implement(e){return this.parse(e)}strictImplement(e){return this.parse(e)}static create(e,n,r){return new t({args:e||ae.create([]).rest(pe.create()),returns:n||pe.create(),typeName:S.ZodFunction,...w(r)})}},He=class extends T{get schema(){return this._def.getter()}_parse(e){let{ctx:n}=this._processInputParams(e);return this._def.getter()._parse({data:n.data,path:n.path,parent:n})}};He.create=(t,e)=>new He({getter:t,typeName:S.ZodLazy,...w(e)});var $e=class extends T{_parse(e){if(e.data!==this._def.value){let n=this._getOrReturnCtx(e);return y(n,{received:n.data,code:g.invalid_literal,expected:this._def.value}),_}return{status:"valid",value:e.data}}get value(){return this._def.value}};$e.create=(t,e)=>new $e({value:t,typeName:S.ZodLiteral,...w(e)});function ar(t,e){return new Oe({values:t,typeName:S.ZodEnum,...w(e)})}var Oe=class t extends T{constructor(){super(...arguments),ct.set(this,void 0)}_parse(e){if(typeof e.data!="string"){let n=this._getOrReturnCtx(e),r=this._def.values;return y(n,{expected:k.joinValues(r),received:n.parsedType,code:g.invalid_type}),_}if(At(this,ct,"f")||tr(this,ct,new Set(this._def.values),"f"),!At(this,ct,"f").has(e.data)){let n=this._getOrReturnCtx(e),r=this._def.values;return y(n,{received:n.data,code:g.invalid_enum_value,options:r}),_}return O(e.data)}get options(){return this._def.values}get enum(){let e={};for(let n of this._def.values)e[n]=n;return e}get Values(){let e={};for(let n of this._def.values)e[n]=n;return e}get Enum(){let e={};for(let n of this._def.values)e[n]=n;return e}extract(e,n=this._def){return t.create(e,{...this._def,...n})}exclude(e,n=this._def){return t.create(this.options.filter(r=>!e.includes(r)),{...this._def,...n})}};ct=new WeakMap;Oe.create=ar;var Ne=class extends T{constructor(){super(...arguments),dt.set(this,void 0)}_parse(e){let n=k.getValidEnumValues(this._def.values),r=this._getOrReturnCtx(e);if(r.parsedType!==v.string&&r.parsedType!==v.number){let s=k.objectValues(n);return y(r,{expected:k.joinValues(s),received:r.parsedType,code:g.invalid_type}),_}if(At(this,dt,"f")||tr(this,dt,new Set(k.getValidEnumValues(this._def.values)),"f"),!At(this,dt,"f").has(e.data)){let s=k.objectValues(n);return y(r,{received:r.data,code:g.invalid_enum_value,options:s}),_}return O(e.data)}get enum(){return this._def.values}};dt=new WeakMap;Ne.create=(t,e)=>new Ne({values:t,typeName:S.ZodNativeEnum,...w(e)});var xe=class extends T{unwrap(){return this._def.type}_parse(e){let{ctx:n}=this._processInputParams(e);if(n.parsedType!==v.promise&&n.common.async===!1)return y(n,{code:g.invalid_type,expected:v.promise,received:n.parsedType}),_;let r=n.parsedType===v.promise?n.data:Promise.resolve(n.data);return O(r.then(s=>this._def.type.parseAsync(s,{path:n.path,errorMap:n.common.contextualErrorMap})))}};xe.create=(t,e)=>new xe({type:t,typeName:S.ZodPromise,...w(e)});var W=class extends T{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===S.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){let{status:n,ctx:r}=this._processInputParams(e),s=this._def.effect||null,a={addIssue:o=>{y(r,o),o.fatal?n.abort():n.dirty()},get path(){return r.path}};if(a.addIssue=a.addIssue.bind(a),s.type==="preprocess"){let o=s.transform(r.data,a);if(r.common.async)return Promise.resolve(o).then(async i=>{if(n.value==="aborted")return _;let l=await this._def.schema._parseAsync({data:i,path:r.path,parent:r});return l.status==="aborted"?_:l.status==="dirty"||n.value==="dirty"?Xe(l.value):l});{if(n.value==="aborted")return _;let i=this._def.schema._parseSync({data:o,path:r.path,parent:r});return i.status==="aborted"?_:i.status==="dirty"||n.value==="dirty"?Xe(i.value):i}}if(s.type==="refinement"){let o=i=>{let l=s.refinement(i,a);if(r.common.async)return Promise.resolve(l);if(l instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return i};if(r.common.async===!1){let i=this._def.schema._parseSync({data:r.data,path:r.path,parent:r});return i.status==="aborted"?_:(i.status==="dirty"&&n.dirty(),o(i.value),{status:n.value,value:i.value})}else return this._def.schema._parseAsync({data:r.data,path:r.path,parent:r}).then(i=>i.status==="aborted"?_:(i.status==="dirty"&&n.dirty(),o(i.value).then(()=>({status:n.value,value:i.value}))))}if(s.type==="transform")if(r.common.async===!1){let o=this._def.schema._parseSync({data:r.data,path:r.path,parent:r});if(!ut(o))return o;let i=s.transform(o.value,a);if(i instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:n.value,value:i}}else return this._def.schema._parseAsync({data:r.data,path:r.path,parent:r}).then(o=>ut(o)?Promise.resolve(s.transform(o.value,a)).then(i=>({status:n.value,value:i})):o);k.assertNever(s)}};W.create=(t,e,n)=>new W({schema:t,typeName:S.ZodEffects,effect:e,...w(n)});W.createWithPreprocess=(t,e,n)=>new W({schema:e,effect:{type:"preprocess",transform:t},typeName:S.ZodEffects,...w(n)});var Z=class extends T{_parse(e){return this._getType(e)===v.undefined?O(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};Z.create=(t,e)=>new Z({innerType:t,typeName:S.ZodOptional,...w(e)});var oe=class extends T{_parse(e){return this._getType(e)===v.null?O(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};oe.create=(t,e)=>new oe({innerType:t,typeName:S.ZodNullable,...w(e)});var Ue=class extends T{_parse(e){let{ctx:n}=this._processInputParams(e),r=n.data;return n.parsedType===v.undefined&&(r=this._def.defaultValue()),this._def.innerType._parse({data:r,path:n.path,parent:n})}removeDefault(){return this._def.innerType}};Ue.create=(t,e)=>new Ue({innerType:t,typeName:S.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...w(e)});var qe=class extends T{_parse(e){let{ctx:n}=this._processInputParams(e),r={...n,common:{...n.common,issues:[]}},s=this._def.innerType._parse({data:r.data,path:r.path,parent:{...r}});return pt(s)?s.then(a=>({status:"valid",value:a.status==="valid"?a.value:this._def.catchValue({get error(){return new F(r.common.issues)},input:r.data})})):{status:"valid",value:s.status==="valid"?s.value:this._def.catchValue({get error(){return new F(r.common.issues)},input:r.data})}}removeCatch(){return this._def.innerType}};qe.create=(t,e)=>new qe({innerType:t,typeName:S.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...w(e)});var Ke=class extends T{_parse(e){if(this._getType(e)!==v.nan){let r=this._getOrReturnCtx(e);return y(r,{code:g.invalid_type,expected:v.nan,received:r.parsedType}),_}return{status:"valid",value:e.data}}};Ke.create=t=>new Ke({typeName:S.ZodNaN,...w(t)});var Ta=Symbol("zod_brand"),ft=class extends T{_parse(e){let{ctx:n}=this._processInputParams(e),r=n.data;return this._def.type._parse({data:r,path:n.path,parent:n})}unwrap(){return this._def.type}},mt=class t extends T{_parse(e){let{status:n,ctx:r}=this._processInputParams(e);if(r.common.async)return(async()=>{let a=await this._def.in._parseAsync({data:r.data,path:r.path,parent:r});return a.status==="aborted"?_:a.status==="dirty"?(n.dirty(),Xe(a.value)):this._def.out._parseAsync({data:a.value,path:r.path,parent:r})})();{let s=this._def.in._parseSync({data:r.data,path:r.path,parent:r});return s.status==="aborted"?_:s.status==="dirty"?(n.dirty(),{status:"dirty",value:s.value}):this._def.out._parseSync({data:s.value,path:r.path,parent:r})}}static create(e,n){return new t({in:e,out:n,typeName:S.ZodPipeline})}},je=class extends T{_parse(e){let n=this._def.innerType._parse(e),r=s=>(ut(s)&&(s.value=Object.freeze(s.value)),s);return pt(n)?n.then(s=>r(s)):r(n)}unwrap(){return this._def.innerType}};je.create=(t,e)=>new je({innerType:t,typeName:S.ZodReadonly,...w(e)});function or(t,e={},n){return t?be.create().superRefine((r,s)=>{var a,o;if(!t(r)){let i=typeof e=="function"?e(r):typeof e=="string"?{message:e}:e,l=(o=(a=i.fatal)!==null&&a!==void 0?a:n)!==null&&o!==void 0?o:!0,c=typeof i=="string"?{message:i}:i;s.addIssue({code:"custom",...c,fatal:l})}}):be.create()}var Ra={object:q.lazycreate},S;(function(t){t.ZodString="ZodString",t.ZodNumber="ZodNumber",t.ZodNaN="ZodNaN",t.ZodBigInt="ZodBigInt",t.ZodBoolean="ZodBoolean",t.ZodDate="ZodDate",t.ZodSymbol="ZodSymbol",t.ZodUndefined="ZodUndefined",t.ZodNull="ZodNull",t.ZodAny="ZodAny",t.ZodUnknown="ZodUnknown",t.ZodNever="ZodNever",t.ZodVoid="ZodVoid",t.ZodArray="ZodArray",t.ZodObject="ZodObject",t.ZodUnion="ZodUnion",t.ZodDiscriminatedUnion="ZodDiscriminatedUnion",t.ZodIntersection="ZodIntersection",t.ZodTuple="ZodTuple",t.ZodRecord="ZodRecord",t.ZodMap="ZodMap",t.ZodSet="ZodSet",t.ZodFunction="ZodFunction",t.ZodLazy="ZodLazy",t.ZodLiteral="ZodLiteral",t.ZodEnum="ZodEnum",t.ZodEffects="ZodEffects",t.ZodNativeEnum="ZodNativeEnum",t.ZodOptional="ZodOptional",t.ZodNullable="ZodNullable",t.ZodDefault="ZodDefault",t.ZodCatch="ZodCatch",t.ZodPromise="ZodPromise",t.ZodBranded="ZodBranded",t.ZodPipeline="ZodPipeline",t.ZodReadonly="ZodReadonly"})(S||(S={}));var ka=(t,e={message:`Input not instance of ${t.name}`})=>or(n=>n instanceof t,e),ir=Ee.create,lr=ke.create,La=Ke.create,Aa=Le.create,cr=Ae.create,Ma=Me.create,Ca=Ze.create,Da=Ce.create,Pa=De.create,Ia=be.create,Ha=pe.create,$a=K.create,Oa=Ge.create,Na=fe.create,Ua=q.create,qa=q.strictCreate,ja=Pe.create,Fa=Mt.create,Wa=Ie.create,Qa=ae.create,Ba=Ct.create,Va=Ye.create,Xa=Je.create,za=Dt.create,Za=He.create,Ga=$e.create,Ya=Oe.create,Ja=Ne.create,Ka=xe.create,Kn=W.create,eo=Z.create,to=oe.create,no=W.createWithPreprocess,ro=mt.create,so=()=>ir().optional(),ao=()=>lr().optional(),oo=()=>cr().optional(),io={string:t=>Ee.create({...t,coerce:!0}),number:t=>ke.create({...t,coerce:!0}),boolean:t=>Ae.create({...t,coerce:!0}),bigint:t=>Le.create({...t,coerce:!0}),date:t=>Me.create({...t,coerce:!0})},lo=_,p=Object.freeze({__proto__:null,defaultErrorMap:ze,setErrorMap:la,getErrorMap:kt,makeIssue:Lt,EMPTY_PATH:ca,addIssueToContext:y,ParseStatus:H,INVALID:_,DIRTY:Xe,OK:O,isAborted:gn,isDirty:hn,isValid:ut,isAsync:pt,get util(){return k},get objectUtil(){return mn},ZodParsedType:v,getParsedType:ve,ZodType:T,datetimeRegex:sr,ZodString:Ee,ZodNumber:ke,ZodBigInt:Le,ZodBoolean:Ae,ZodDate:Me,ZodSymbol:Ze,ZodUndefined:Ce,ZodNull:De,ZodAny:be,ZodUnknown:pe,ZodNever:K,ZodVoid:Ge,ZodArray:fe,ZodObject:q,ZodUnion:Pe,ZodDiscriminatedUnion:Mt,ZodIntersection:Ie,ZodTuple:ae,ZodRecord:Ct,ZodMap:Ye,ZodSet:Je,ZodFunction:Dt,ZodLazy:He,ZodLiteral:$e,ZodEnum:Oe,ZodNativeEnum:Ne,ZodPromise:xe,ZodEffects:W,ZodTransformer:W,ZodOptional:Z,ZodNullable:oe,ZodDefault:Ue,ZodCatch:qe,ZodNaN:Ke,BRAND:Ta,ZodBranded:ft,ZodPipeline:mt,ZodReadonly:je,custom:or,Schema:T,ZodSchema:T,late:Ra,get ZodFirstPartyTypeKind(){return S},coerce:io,any:Ia,array:Na,bigint:Aa,boolean:cr,date:Ma,discriminatedUnion:Fa,effect:Kn,enum:Ya,function:za,instanceof:ka,intersection:Wa,lazy:Za,literal:Ga,map:Va,nan:La,nativeEnum:Ja,never:$a,null:Pa,nullable:to,number:lr,object:Ua,oboolean:oo,onumber:ao,optional:eo,ostring:so,pipeline:ro,preprocess:no,promise:Ka,record:Ba,set:Xa,strictObject:qa,string:ir,symbol:Ca,transformer:Kn,tuple:Qa,undefined:Da,union:ja,unknown:Ha,void:Oa,NEVER:lo,ZodIssueCode:g,quotelessJson:ia,ZodError:F});function vn(){try{if(typeof window<"u"&&typeof window.getContext=="function")return window.getContext();let t=window.SillyTavern;if(t&&typeof t.getContext=="function")return t.getContext()}catch(t){console.error("[开局框架] getContext 失败",t)}return null}var dr=p.object({enabled:p.boolean().default(!0),useGlobal:p.boolean().default(!0),contextRounds:p.number().int().default(3),group:p.string().default(""),updateFrequency:p.number().int().default(3),skipFloors:p.number().int().default(0),sendLatestRows:p.number().int().default(-1),sendRowsTemplate:p.string().default(""),extractTags:p.string().default(""),extractRules:p.array(p.object({start:p.string(),end:p.string()})).default([]),excludeTags:p.string().default(""),excludeRules:p.array(p.object({start:p.string(),end:p.string()})).default([])}),En=dr.parse({}),Pt=p.object({note:p.string().default(""),insertRule:p.string().default(""),updateRule:p.string().default(""),deleteRule:p.string().default("")}),co=p.object({uid:p.string(),name:p.string(),purpose:p.string().default(""),headers:p.array(p.string()),rows:p.array(p.array(p.union([p.string(),p.null()]))),sourceData:Pt,updateConfig:dr}),ur=p.object({version:p.literal(1),sheets:p.record(p.string(),co)});function et(){return{version:1,sheets:{}}}var It=p.object({uid:p.string(),name:p.string(),purpose:p.string().default(""),scope:p.enum(["always","onSeed"]).default("always"),headers:p.array(p.string()),sourceData:Pt,updateConfig:p.object({}).catchall(p.any()).default({})}),gt=p.object({mode:p.enum(["tavern","custom"]).default("custom"),stream:p.boolean().default(!0),proxyPreset:p.string().default(""),apiUrl:p.string().default(""),apiKey:p.string().default(""),model:p.string().default(""),source:p.string().default("openai"),temperature:p.number().default(.6),maxTokens:p.union([p.number(),p.literal("same_as_preset"),p.literal("unset")]).default(2048),topP:p.union([p.number(),p.literal("same_as_preset"),p.literal("unset")]).default("unset")}),Ht=gt.extend({mode:p.enum(["tavern","custom"]).default("tavern")}),$t=p.object({contextRounds:p.number().int().default(3),updateFrequency:p.number().int().default(3),skipFloors:p.number().int().default(0),sendLatestRows:p.number().int().default(-1),extractTags:p.string().default("<content>|</content>"),excludeTags:p.string().default("")});function tt(t,e){let n=t.updateConfig;return n.useGlobal?{...n,contextRounds:e.contextRounds,updateFrequency:e.updateFrequency,skipFloors:e.skipFloors,sendLatestRows:e.sendLatestRows,extractTags:e.extractTags,extractRules:[],excludeTags:e.excludeTags,excludeRules:[]}:n}var uo=p.object({role:p.enum(["system","user","assistant"]),content:p.string(),enabled:p.boolean().default(!0),note:p.string().default("")});var pr=[{name:"{{instructions}}",desc:'填表指令正文（本页下方"填表指令"输入框的内容会替换到这里）'},{name:"{{target_tables}}",desc:"本次要更新的表名清单（自动生成，不用手填）"},{name:"{{table_data}}",desc:"表数据：列定义、维护规则、当前所有行（自动渲染）"},{name:"{{messages}}",desc:'最近对话正文（按表的"读取对话轮数"截取，已做标签过滤）'},{name:"{{floor_info}}",desc:"楼层元信息（AI 回复计数、分组、读取轮数等）"},{name:"{{worldbook}}",desc:"世界书内容（自动读取全局 + 角色卡 + 聊天绑定的世界书：蓝灯条目全发，绿灯条目按关键词匹配最近对话；在下方开启该段才会发送）"},{name:"{{char_description}}",desc:"角色卡描述（在下方段里开启才会发送，当前版本内容为空）"},{name:"{{persona_description}}",desc:"用户设定 / 个人描述（在下方段里开启才会发送，当前版本内容为空）"}],bn=p.object({segments:p.array(uo),instructions:p.string().default("")}),Ai=p.object({fillApi:gt,dialogueApi:Ht,globalDefaults:$t,promptTemplate:bn,autoFillEnabled:p.boolean().default(!0),maxRetries:p.number().int().default(1)}),po=p.object({type:p.enum(["insert","update","delete"]),sheet:p.string(),rowId:p.number().int().optional(),cells:p.array(p.union([p.string(),p.null()])).optional()}),fr=p.object({operations:p.array(po)}),mr={name:"table_fill_ops",description:"表格维护操作列表",value:{type:"object",properties:{operations:{type:"array",items:{type:"object",properties:{type:{type:"string",enum:["insert","update","delete"]},sheet:{type:"string",description:"表名或 uid"},rowId:{type:"integer",description:"update/delete 必填，1 基行号；insert 可省"},cells:{type:"array",items:{type:["string","null"]},description:"insert/update 的单元格值，按表头顺序"}},required:["type","sheet"]}}},required:["operations"]}};var xn=[{role:"system",enabled:!0,note:"填表指令与输出格式",content:`你是表格维护 AI。根据下方【表数据】与【最近对话】更新指定表。
{{instructions}}

输出要求：只输出一个 JSON 对象，不要输出任何其他文字、不要代码块围栏。
JSON 必须符合此结构：
{ "operations": [ { "type": "insert"|"update"|"delete", "sheet": "表名", "rowId": 数字(1基,update/delete必填), "cells": [按表头顺序的值] } ] }
- insert 追加到表末尾，rowId 可省。
- update/delete 必须给 rowId。
- 没有需要更新的表时，输出 { "operations": [] }。
- cells 值用字符串或 null；不要省略列。`},{role:"system",enabled:!0,note:"本次目标表",content:`【本次需要更新的表】
{{target_tables}}`},{role:"system",enabled:!0,note:"表数据（含列定义/维护规则/当前行）",content:`【表数据】
{{table_data}}`},{role:"system",enabled:!0,note:"最近对话正文",content:`【最近对话】
{{messages}}`},{role:"system",enabled:!0,note:"世界书内容（默认开：全局+角色卡+聊天绑定的世界书，蓝灯全发/绿灯按关键词）",content:`【世界书】
{{worldbook}}`},{role:"system",enabled:!1,note:"角色描述（默认关）",content:`【角色】
{{char_description}}`},{role:"system",enabled:!1,note:"用户设定（默认关）",content:`【用户设定】
{{persona_description}}`},{role:"user",enabled:!0,note:"元信息 + 触发请求",content:`当前层数：{{floor_info}}
请按上述表数据与对话，输出本次需要执行的操作 JSON。`}],Sn=`更新原则：
1. 只在确实发生变化时才产生操作；无变化返回空 operations。
2. 严格遵循每张表 Note / Insert触发 / Update触发 / Delete触发 中的规则与约束。
3. 不要凭空创造规则里没有的字段或取值；不确定时宁可不改。
4. 数值类字段（如信任度、属性）单次变化幅度遵循表内约束，不越界。`,gr={segments:xn,instructions:Sn};var _n=p.object({id:p.string().min(1,"缺少 id"),name:p.string().min(1,"缺少 name"),description:p.string().default(""),rulesText:p.string().default(""),tables:p.array(It).default([]),settlementStartMark:p.string().default("【自定义开局结算开始】"),settlementEndMark:p.string().default("【自定义开局结算结束】"),requiredKeys:p.array(p.string()).default([]),seedRows:p.record(p.string(),p.array(p.array(p.union([p.string(),p.null()])))).default({}),builtin:p.boolean().default(!1)}),ht="custom-opening";var yt="opening-framework",wn=p.object({windowX:p.number().nullable().default(null),windowY:p.number().nullable().default(null),windowWidth:p.number().min(280).max(4096).default(420),windowHeight:p.number().min(320).max(4096).default(660),floatingToggleEnabled:p.boolean().default(!0),toggleX:p.number().nullable().default(null),toggleY:p.number().nullable().default(null),toggleSize:p.number().min(32).max(72).default(44),autoFillEnabled:p.boolean().default(!0),maxRetries:p.number().int().min(0).max(5).default(1),fillApi:gt.catch(gt.parse({})),dialogueApi:Ht.catch(Ht.parse({})),globalDefaults:$t.catch($t.parse({})),promptTemplate:bn.catch(gr),activeRulePackageId:p.string().catch(ht).default(ht),rulePackages:p.array(p.unknown()).catch([]),autoSyncEnabled:p.boolean().default(!0),statusPlaceholderEnabled:p.boolean().default(!0)});function fo(){let e=vn()?.extensionSettings?.[yt];return e&&typeof e=="object"?e:{}}function P(){try{let t=wn.safeParse(fo());return t.success?t.data:(console.warn("[开局框架] 设置校验失败，使用默认值：",t.error.message),wn.parse({}))}catch(t){return console.error("[开局框架] loadSettings 异常：",t),wn.parse({})}}function A(t,e){let n=vn();if(!n?.extensionSettings){console.warn("[开局框架] extensionSettings 不可用，设置未持久化");return}(!n.extensionSettings[yt]||typeof n.extensionSettings[yt]!="object")&&(n.extensionSettings[yt]={}),n.extensionSettings[yt][t]=e,typeof n.saveSettingsDebounced=="function"&&n.saveSettingsDebounced()}function nt(t){for(let[e,n]of Object.entries(t))A(e,n)}var Q={root:"of-root",window:"of-window",content:"of-content",titlebar:"of-titlebar"},yr=320,vr=420;function Tn(){let t=document.getElementById(Q.root);return t||(t=document.createElement("div"),t.id=Q.root,t.className="of-root",document.body.appendChild(t),t)}function mo(){let t=document.getElementById(Q.window);if(t)return t;let e=Tn();t=document.createElement("div"),t.id=Q.window,t.className="of-window";let n=P(),r=window.innerWidth,s=window.innerHeight,a=r<=640,o=Re(a?r-8:n.windowWidth,yr,r),i=Re(a?s-8:n.windowHeight,vr,s),l=a?4:n.windowX??Math.max(10,r-o-40),c=a?4:n.windowY??Math.max(60,Math.floor((s-i)/2)),d=de(l,c,o,i);return t.style.left=d.x+"px",t.style.top=d.y+"px",t.style.width=o+"px",t.style.height=i+"px",t.innerHTML=`
    <div class="of-window-titlebar" id="${Q.titlebar}">
      <span class="of-window-title">🎬 开局框架</span>
      <button class="of-window-close" id="of-window-close" title="关闭">✕</button>
    </div>
    <div class="of-window-content" id="${Q.content}"></div>
    <div class="of-window-resize" data-dir="e" title="左右拉伸"></div>
    <div class="of-window-resize" data-dir="s" title="上下拉伸"></div>
    <div class="of-window-resize" data-dir="se" title="斜角拉伸"></div>
  `,t.querySelector("#of-window-close")?.addEventListener("click",u=>{u.stopPropagation(),vt(!1)}),e.appendChild(t),t}function go(){let t=document.getElementById(Q.window),e=t?.querySelector("#"+Q.titlebar);if(!t||!e)return;let n=!1,r=0,s=0,a=null;e.addEventListener("pointerdown",i=>{if(i.target.closest(".of-window-close")||t.classList.contains("resizing"))return;n=!0,a=i.pointerId;let c=t.getBoundingClientRect();r=i.clientX-c.left,s=i.clientY-c.top,i.target.setPointerCapture(i.pointerId),t.classList.add("dragging"),i.preventDefault()}),e.addEventListener("pointermove",i=>{if(!n||i.pointerId!==a)return;let l=de(i.clientX-r,i.clientY-s,t.offsetWidth,t.offsetHeight);t.style.left=l.x+"px",t.style.top=l.y+"px",i.preventDefault()});let o=i=>{if(!(!n||i.pointerId!==a)){n=!1;try{i.target.releasePointerCapture(i.pointerId)}catch{}t.classList.remove("dragging"),A("windowX",parseInt(t.style.left,10)),A("windowY",parseInt(t.style.top,10)),a=null}};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("contextmenu",i=>i.preventDefault())}function ho(){let t=document.getElementById(Q.window);t&&t.querySelectorAll(".of-window-resize").forEach(e=>{let n=!1,r=null,s="",a=0,o=0,i=0,l=0;e.addEventListener("pointerdown",d=>{d.preventDefault(),d.stopPropagation(),s=e.getAttribute("data-dir")||"";let u=t.getBoundingClientRect();n=!0,r=d.pointerId,a=d.clientX,o=d.clientY,i=u.width,l=u.height,e.setPointerCapture(d.pointerId),t.classList.add("resizing")}),e.addEventListener("pointermove",d=>{if(!n||d.pointerId!==r)return;d.preventDefault();let u=d.clientX-a,h=d.clientY-o,f=i,m=l;s.includes("e")&&(f=Re(i+u,yr,window.innerWidth)),s.includes("s")&&(m=Re(l+h,vr,window.innerHeight)),t.style.width=Math.round(f)+"px",t.style.height=Math.round(m)+"px"});let c=d=>{if(!n||d.pointerId!==r)return;n=!1;try{e.releasePointerCapture(d.pointerId)}catch{}t.classList.remove("resizing");let u=de(parseInt(t.style.left,10)||0,parseInt(t.style.top,10)||0,t.offsetWidth,t.offsetHeight);t.style.left=u.x+"px",t.style.top=u.y+"px",A("windowX",u.x),A("windowY",u.y),A("windowWidth",t.offsetWidth),A("windowHeight",t.offsetHeight),r=null,s=""};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c),e.addEventListener("contextmenu",d=>d.preventDefault())})}function vt(t){let e=document.getElementById(Q.window);if(!e)return!1;let n=t??!e.classList.contains("visible");return e.classList.toggle("visible",n),n}var hr=!1;function Er(){let t=mo();return go(),ho(),hr||(hr=!0,window.addEventListener("resize",()=>{let e=document.getElementById(Q.window);if(!e)return;let n=de(parseInt(e.style.left,10)||0,parseInt(e.style.top,10)||0,e.offsetWidth,e.offsetHeight);e.style.left=n.x+"px",e.style.top=n.y+"px"})),t}function br(){document.getElementById(Q.window)?.remove();let t=document.getElementById(Q.root);t&&t.childElementCount===0&&t.remove()}var Et="of-toggle",xr=5,yo=300;function Ot({onToggle:t}={}){let e=document.getElementById(Et);if(e)return e;let n=Tn();e=document.createElement("div"),e.id=Et,e.className="of-toggle",e.title="拖拽移动 / 点击打开",e.innerHTML='<span class="of-toggle-icon">🎬</span>';let r=P(),s=Re(r.toggleSize,32,72),a=window.innerWidth,o=a<=640,i=Math.max(10,a-s-(o?12:40)),l=o?Math.round(window.innerHeight*.32):60,c=de(r.toggleX??i,r.toggleY??l,s,s);e.style.width=s+"px",e.style.height=s+"px",e.style.left=c.x+"px",e.style.top=c.y+"px",n.appendChild(e),vo(e,t),Sr(e,r.floatingToggleEnabled);let d=window;return d.__ofToggleResizeBound||(d.__ofToggleResizeBound=!0,window.addEventListener("resize",()=>{let u=document.getElementById(Et);if(!u)return;let h=u.offsetWidth||44,f=de(parseInt(u.style.left,10)||0,parseInt(u.style.top,10)||0,h,h);u.style.left=f.x+"px",u.style.top=f.y+"px"})),e}function vo(t,e){let n=!1,r=0,s=0,a=0,o=0,i=null,l=0;t.addEventListener("pointerdown",d=>{l=Date.now(),n=!1,i=d.pointerId;let u=t.getBoundingClientRect();a=d.clientX-u.left,o=d.clientY-u.top,r=d.clientX,s=d.clientY,t.setPointerCapture(d.pointerId),t.classList.add("dragging"),d.preventDefault()}),t.addEventListener("pointermove",d=>{if(d.pointerId!==i||((Math.abs(d.clientX-r)>xr||Math.abs(d.clientY-s)>xr)&&(n=!0),!n))return;let u=de(d.clientX-a,d.clientY-o,t.offsetWidth,t.offsetHeight);t.style.left=u.x+"px",t.style.top=u.y+"px",d.preventDefault()});let c=d=>{if(d.pointerId===i){try{t.releasePointerCapture(d.pointerId)}catch{}t.classList.remove("dragging"),n&&(A("toggleX",parseInt(t.style.left,10)),A("toggleY",parseInt(t.style.top,10))),!n&&Date.now()-l<yo&&typeof e=="function"&&e(),n=!1,i=null}};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("contextmenu",d=>d.preventDefault())}function Sr(t,e){let n=t??document.getElementById(Et);if(!n)return;let r=e===!1;n.hidden=r,n.style.display=r?"none":""}function _r(t){A("floatingToggleEnabled",t),Sr(null,t)}function wr(){document.getElementById(Et)?.remove()}var bt="1.10.0";var Nt=class{handlers=[];add(e,n,r,s){e.addEventListener(n,r,s),this.handlers.push(()=>e.removeEventListener(n,r,s))}on(e,n,r){e.on(n,r),this.handlers.push(()=>{try{e.removeListener?.(n,r)}catch{}})}addDisposer(e){this.handlers.push(e)}dispose(){this.handlers.forEach(e=>{try{e()}catch{}}),this.handlers=[]}};var Tr=new URL("../../../../",import.meta.url),qt=!1,Ut=null;async function Rr(){if(!qt)try{let t=await import(new URL("slash-commands.js",Tr).href),e=await import(new URL("slash-commands/SlashCommand.js",Tr).href),n=t?.SlashCommandParser,r=e?.SlashCommand;if(!n?.addCommandObject||!r?.fromProps)throw new Error("酒馆核心 SlashCommand 模块不可用");n.addCommandObject(r.fromProps({name:"opening",aliases:["开局"],callback:()=>vt()?"已打开开局框架窗口":"已关闭开局框架窗口",helpString:"开关开局框架窗口（可拖拽、可缩放）"})),Ut=n,qt=!0,console.info("[开局框架] Slash 命令已注册：/opening（别名 /开局）")}catch(t){console.warn("[开局框架] Slash 命令注册失败（不影响其他功能）：",t)}}function kr(){if(!(!qt||!Ut)){try{Ut.removeCommand?.("opening")}catch(t){console.warn("[开局框架] Slash 命令注销失败：",t)}qt=!1,Ut=null}}var rt=null;function Rn(){if(rt)return rt;try{if(typeof window<"u"&&window.TavernHelper)return rt=window.TavernHelper,rt;let t=window.SillyTavern;if(t&&typeof t.getContext=="function"){let e=t.getContext();if(e&&e.TavernHelper)return rt=e.TavernHelper,rt}}catch(t){console.error("[开局框架] 获取 TavernHelper 失败",t)}return null}function Lr(){return!!Rn()}function ee(t){let e=Rn();if(!e)return null;let n=e[t];return typeof n=="function"?n:null}function I(t,...e){let n=ee(t);if(!n)return null;try{return Promise.resolve(n(...e))}catch(r){return console.warn(`[开局框架] TavernHelper.${t} 调用失败：`,r),null}}function te(t){let e=ee("getVariables");if(e)try{return e(t)??{}}catch{return{}}return console.error("[开局框架] getVariables 不可用（TavernHelper 未注入主页面？）"),{}}function ne(t,e){let n=ee("updateVariablesWith");if(n){try{n(t,e)}catch(s){console.error("[开局框架] updateVariablesWith 失败",s)}return}let r=ee("replaceVariables");if(r){let s=te(e),a=t(s)||s;try{r(a,e)}catch(o){console.error("[开局框架] replaceVariables 失败",o)}}}function me(t,e){let n=ee("getChatMessages");if(n)try{return n(t,e)??[]}catch(r){return console.error("[开局框架] getChatMessages 失败",r),[]}try{let r=window.SillyTavern;if(r&&Array.isArray(r.chat))return r.chat.map((s,a)=>({message_id:a,name:s.name,role:s.is_user?"user":"assistant",is_user:!!s.is_user,is_hidden:!!s.is_hidden,message:s.mes}))}catch{}return console.error("[开局框架] getChatMessages 不可用"),[]}async function jt(t,e){let n=ee("setChatMessages");if(n)try{return await n(t,e)}catch(r){console.error("[开局框架] setChatMessages 失败",r);return}console.error("[开局框架] setChatMessages 不可用（TavernHelper 未注入？）")}function st(){let t=ee("getLastMessageId");if(t)try{let e=t();if(typeof e=="number"&&e>=-1)return e}catch{}try{return me("0-{{lastMessageId}}").length-1}catch{}return-1}async function Ft(t){let e=ee("generateRaw");if(!e)throw console.error("[开局框架] generateRaw 不可用"),new Error("generateRaw 不可用（TavernHelper 未注入）");return e(t)}function kn(t){let e=ee("stopGenerationById");if(e)try{return e(t)}catch{return!1}return!1}var Wt={MESSAGE_RECEIVED:"message_received",MESSAGE_DELETED:"message_deleted",MESSAGE_UPDATED:"message_updated",MESSAGE_SWIPED:"message_swiped",CHAT_CHANGED:"chat_id_changed",MESSAGE_SENT:"message_sent",GENERATION_ENDED:"generation_ended"};function Eo(){try{if(typeof window<"u"&&window.eventSource)return window.eventSource;let t=window.SillyTavern;if(t&&typeof t.getContext=="function"){let e=t.getContext();if(e&&e.eventSource)return e.eventSource}}catch{}return null}function ge(t,e){let n=Eo();if(n&&typeof n.on=="function"){let r=(...s)=>{try{e(...s)}catch(a){console.error("[开局框架] 事件回调出错",a)}};return n.on(t,r),{stop:()=>{try{n.removeListener?.(t,r)}catch{}}}}return console.error("[开局框架] eventSource 不可用，无法监听 "+t),{stop:()=>{}}}function bo(){try{let t=Rn();if(t?.iframe_events?.STREAM_TOKEN_RECEIVED_FULLY)return String(t.iframe_events.STREAM_TOKEN_RECEIVED_FULLY);if(window.iframe_events?.STREAM_TOKEN_RECEIVED_FULLY)return String(window.iframe_events.STREAM_TOKEN_RECEIVED_FULLY)}catch{}return"js_stream_token_received_fully"}function Ar(t,e){let n=bo(),r=(...a)=>{let o=typeof a[0]=="string"?a[0]:"",i=typeof a[1]=="string"?a[1]:void 0;if(!(i&&t&&i!==t))try{e(o)}catch(l){console.error("[开局框架] 流式回调出错",l)}},s=ee("eventOn");if(s)try{let a=s(n,r);return{stop:()=>{try{a?.stop?.()}catch{}try{ee("eventRemoveListener")?.(n,r)}catch{}}}}catch{}return ge(n,r)}var Mr="__of_tables__";function M(){try{let t=te({type:"chat"}),e=t&&t[Mr];if(!e)return et();let n=ur.safeParse(e);return n.success?n.data:(console.warn("[开局框架] 表格存储校验失败，返回空 store：",n.error.message),et())}catch(t){return console.error("[开局框架] loadStore 异常：",t),et()}}function B(t){ne(e=>(e[Mr]=structuredClone(t),e),{type:"chat"})}function ie(t=M()){return Object.values(t.sheets)}function Y(t,e){let n=t.sheets[e];return n||(ie(t).find(r=>r.name===e||r.uid===e)??null)}function Cr(t,e){let n=structuredClone(t);for(let r of e){let s=Y(n,r.sheet);if(!s)throw new Error(`操作目标表不存在：${r.sheet}`);let a=s.headers.length;if(r.type==="insert"){if(!r.cells)throw new Error(`insert 缺少 cells（表 ${s.name}）`);let o=xt(r.cells,a);s.rows.push(o)}else if(r.type==="update"){if(r.rowId==null)throw new Error(`update 缺少 rowId（表 ${s.name}）`);if(!r.cells)throw new Error(`update 缺少 cells（表 ${s.name}）`);let o=r.rowId-1;if(o<0||o>=s.rows.length)throw new Error(`update 行号越界：${r.rowId}（表 ${s.name}）`);s.rows[o]=xt(r.cells,a)}else if(r.type==="delete"){if(r.rowId==null)throw new Error(`delete 缺少 rowId（表 ${s.name}）`);let o=r.rowId-1;if(o<0||o>=s.rows.length)throw new Error(`delete 行号越界：${r.rowId}（表 ${s.name}）`);s.rows.splice(o,1)}}return n}function xt(t,e){let n=t.slice(0,e);for(;n.length<e;)n.push(null);return n}function re(t){let e=et();for(let n of t){let r={...n,sourceData:n?.sourceData??{}},s=It.safeParse(r);if(!s.success){console.warn("[开局框架] 模板表校验失败，已跳过：",s.error.message,n);continue}let a=s.data,o={...En,...a.updateConfig},i={uid:a.uid,name:a.name,purpose:a.purpose,headers:a.headers,rows:[],sourceData:a.sourceData,updateConfig:o};e.sheets[`sheet_${a.uid}`]=i}return B(e),console.info(`[开局框架] 已导入模板：${Object.keys(e.sheets).length}/${t.length} 张表`),e}function at(t,e){let n=M(),r=n.sheets[t]??Y(n,t);if(!r)throw new Error(`seedInitialRows 目标表不存在：${t}`);let s=r.headers.length;r.rows=e.map(a=>xt(a,s)),B(n)}function Dr(t,e){let n=M(),r=n.sheets[t]??Y(n,t);if(!r)throw new Error(`表不存在：${t}`);let s=e.rowId-1;if(s<0||s>=r.rows.length)throw new Error(`行号越界：${e.rowId}`);if(e.colIndex<0||e.colIndex>=r.headers.length)throw new Error(`列号越界：${e.colIndex}`);r.rows[s][e.colIndex]=e.value,B(n)}function Pr(t,e,n){let r=M(),s=r.sheets[t]??Y(r,t);if(!s)throw new Error(`表不存在：${t}`);let a=xt(e,s.headers.length);n==null?s.rows.push(a):s.rows.splice(n-1,0,a),B(r)}function Ir(t,e){let n=M(),r=n.sheets[t]??Y(n,t);if(!r)throw new Error(`表不存在：${t}`);let s=e-1;if(s<0||s>=r.rows.length)throw new Error(`行号越界：${e}`);r.rows.splice(s,1),B(n)}function Hr(t,e){let n=M(),r=n.sheets[t]??Y(n,t);if(!r)throw new Error(`表不存在：${t}`);e.name!=null&&(r.name=e.name),e.purpose!=null&&(r.purpose=e.purpose),e.headers!=null&&(r.headers=e.headers,r.rows=r.rows.map(s=>xt(s,e.headers.length))),B(n)}function $r(t,e){let n=M(),r=n.sheets[t]??Y(n,t);if(!r)throw new Error(`表不存在：${t}`);r.sourceData={...r.sourceData,...e},B(n)}function Ln(t,e){let n=M(),r=n.sheets[t]??Y(n,t);if(!r)throw new Error(`表不存在：${t}`);r.updateConfig={...r.updateConfig,...e},B(n)}function Or(t){let e=M(),n=`sheet_${t.uid}`;if(e.sheets[n])throw new Error(`表 uid 已存在：${t.uid}`);let r={...En,...t.updateConfig};return e.sheets[n]={uid:t.uid,name:t.name,purpose:t.purpose??"",headers:t.headers,rows:[],sourceData:Pt.parse(t.sourceData??{}),updateConfig:r},B(e),n}function Nr(t){let e=M();delete e.sheets[t],B(e)}function Ur(){B(et())}function V(){let t=P();return{fillApi:t.fillApi,dialogueApi:t.dialogueApi,globalDefaults:t.globalDefaults,promptTemplate:t.promptTemplate,autoFillEnabled:t.autoFillEnabled,maxRetries:t.maxRetries}}function An(t){nt({fillApi:t.fillApi,dialogueApi:t.dialogueApi,globalDefaults:t.globalDefaults,promptTemplate:t.promptTemplate,autoFillEnabled:t.autoFillEnabled,maxRetries:t.maxRetries})}function Mn(t){let e=V();return e.dialogueApi={...e.dialogueApi,...t},An(e),e}function qr(t){let e=V();return e.promptTemplate=t,An(e),e}function jr(){let t=V();return t.promptTemplate={segments:xn,instructions:Sn},An(t),t}function se(t){if(!t||!t.includes("{{"))return t;try{let e=SillyTavern?.getContext?.(),n=e?.substituteParams;if(typeof n=="function")return n.call(e,t)}catch{}return t}function Fr(t,e={}){let n=e.updateConfig??t.updateConfig,r=e.sendLatestRows??n.sendLatestRows,s=e.sendRowsTemplate??n.sendRowsTemplate,a=t.rows;r>0&&a.length>r&&(a=a.slice(-r));let o=t.headers,i=o.map((d,u)=>`[${u}:${d}]`).join(", "),l=`[表名: ${t.name}]
`;l+=`Columns: ${i}
`;let c=t.sourceData;return c.note&&(l+=`Note: ${c.note}
`),c.insertRule&&(l+=`Insert触发: ${c.insertRule}
`),c.updateRule&&(l+=`Update触发: ${c.updateRule}
`),c.deleteRule&&(l+=`Delete触发: ${c.deleteRule}
`),a.length===0?(l+=`(该表为空)
`,l):(s&&s.trim()?(l+=`数据：
`,a.forEach((d,u)=>{let h=u+1,f=d.map(b=>se(b??"")),m={row_index:String(u),row_id:String(h),cells:f.join(", "),row:f.join(", ")};f.forEach((b,E)=>{m[`col_${E}`]=b}),o.forEach((b,E)=>{m[b]=f[E]??""}),l+=xo(s,m)+`
`})):a.forEach((d,u)=>{l+=`  [${u+1}] ${d.map(h=>se(h??"")).join(", ")}
`}),l)}function xo(t,e){return t.replace(/\{\{\s*([\w\u4e00-\u9fa5]+)\s*\}\}/g,(n,r)=>Object.prototype.hasOwnProperty.call(e,r)?e[r]:n)}function St(t,e=""){let n=[];if(Array.isArray(t))for(let s of t)s&&typeof s.start=="string"&&typeof s.end=="string"&&n.push({start:s.start,end:s.end});let r=String(e||"").trim();return r&&r.split(`
`).forEach(s=>{let a=s.indexOf("|");a>0&&n.push({start:s.slice(0,a).trim(),end:s.slice(a+1).trim()})}),n}function So(t,e,n){if(!t||!e||!n)return null;let r=t.toLowerCase(),s=e.toLowerCase(),a=n.toLowerCase(),o=r.lastIndexOf(a);if(o===-1)return null;let i=r.lastIndexOf(s,Math.max(0,o-1));if(i===-1)return null;let l=o+n.length;return l<=i?null:t.slice(i,l)}function _o(t,e,n){if(!t||!e||!n)return t;let r=t.toLowerCase(),s=e.toLowerCase(),a=n.toLowerCase(),o=r.lastIndexOf(a);if(o===-1)return t;let i=r.lastIndexOf(s,Math.max(0,o-1));if(i===-1)return t;let l=o+n.length;return l<=i?t:(t.slice(0,i)+t.slice(l)).replace(/\n{3,}/g,`

`).trim()}function wo(t,e){if(!t||e.length===0)return t;let n=[];for(let r of e){let s=So(t,r.start,r.end);s!==null&&n.push(s)}return n.length>0?n.join(`

`):t}function To(t,e){let n=String(t??"");for(let r of e)n=_o(n,r.start,r.end);return n}function Wr(t,e={}){let n=String(t??""),r=St(e.extractRules,e.extractTags);n=wo(n,r);let s=St(e.excludeRules,e.excludeTags);return n=To(n,s),n}function Qr(t){let{contextRounds:e,skipFloors:n,extractTags:r,extractRules:s,excludeTags:a,excludeRules:o}=t;if(e<=0)return"(无最新对话内容)";let i=me("0-{{lastMessageId}}");if(!i||i.length===0)return"(无最新对话内容)";let l=n>0?i.slice(0,-n):i;if(l.length===0)return"(无最新对话内容)";let c=[],d=0;for(let m=l.length-1;m>=0;m--){let b=l[m];if(b.is_user&&(d++,d>e))break;c.push(b)}let u=c.reverse();if(u.length===0)return"(无最新对话内容)";let h=Ro();return u.map(m=>{let b=m.is_user?h:m.name||"角色",E=m.message||"";return!m.is_user&&(r||s&&s.length||a||o&&o.length)&&(E=Wr(E,{extractTags:r,extractRules:s,excludeTags:a,excludeRules:o})),`${b}: ${E}`}).join(`
`)}function Br(t){if(t<=0)return"";let e=me("0-{{lastMessageId}}");if(!e||e.length===0)return"";let n=[],r=0;for(let s=e.length-1;s>=0&&!(e[s].is_user&&(r++,r>t));s--)n.push(e[s]);return n.reverse().map(s=>s.message||"").join(`
`)}function Ro(){try{let t=SillyTavern?.getContext?.()?.name1||window.name1||"用户";return String(t||"用户")}catch{return"用户"}}function Vr(t){return t||"默认组"}function Xr(t){let e=new Map;for(let r of t.sheets){if(!r.updateConfig.enabled)continue;let s=(r.updateConfig.group||"").trim();e.has(s)||e.set(s,[]),e.get(s).push(r)}let n=[];for(let[r,s]of e)n.push(ko(r,s,t));return n}function ko(t,e,n){let{settings:r,floorInfo:s}=n,a=r.globalDefaults,o=e.map(E=>tt(E,a)),i=Math.max(1,...o.map(E=>E.contextRounds??a.contextRounds)),l=e.map(E=>Fr(E,{updateConfig:tt(E,a)})).join(`
`),c=e.map(E=>`- ${E.name}（uid:${E.uid}，${E.rows.length} 行）`).join(`
`),d=o.flatMap(E=>St(E.extractRules,E.extractTags)),u=o.flatMap(E=>St(E.excludeRules,E.excludeTags)),h=Math.max(0,...o.map(E=>E.skipFloors??0),a.skipFloors),f=Qr({contextRounds:i,skipFloors:h,extractRules:d,excludeRules:u}),m={"{{instructions}}":r.promptTemplate.instructions||"","{{table_data}}":l,"{{messages}}":f,"{{worldbook}}":n.worldbookText||"","{{char_description}}":n.charDescription||"","{{persona_description}}":n.personaDescription||"","{{target_tables}}":c,"{{floor_info}}":s||""},b=r.promptTemplate.segments.filter(E=>E.enabled).map(E=>({role:E.role,content:Lo(E.content,m)}));return{group:t,sheets:e,contextRounds:i,orderedPrompts:b}}function Lo(t,e){return t.replace(/\{\{[^}]+\}\}/g,n=>Object.prototype.hasOwnProperty.call(e,n)?e[n]:n)}function Ao(){return window.EjsTemplate??window.TavernHelper?.EjsTemplate}async function Mo(t,e,n,r){let s=t;if(s.includes("<%")&&n&&r)try{s=await n.evaltemplate(s,r)}catch(a){console.warn(`[开局框架] 世界书条目「${e}」EJS 渲染失败（原样发送）：`,a)}return s.includes("{{")&&(s=se(s)),s}async function Co(){let t=[],e=a=>{typeof a=="string"&&a&&!t.includes(a)&&t.push(a)},n=await I("getGlobalWorldbookNames");Array.isArray(n)&&n.forEach(e);let r=await I("getCharWorldbookNames","current");r&&(e(r.primary),Array.isArray(r.additional)&&r.additional.forEach(e));let s=await I("getChatWorldbookName","current");return e(s),t}function Do(t,e){try{if(t instanceof RegExp)return t.test(e);if(typeof t=="string"&&t.length>0)return e.toLowerCase().includes(t.toLowerCase())}catch{}return!1}async function zr(t={}){let e=t.matchText??"";try{let n=await Co();if(n.length===0)return console.info("[开局框架] 没有可读取的世界书（全局/角色卡/聊天都未绑定）"),"";let r=Ao(),s=typeof r?.evaltemplate=="function"&&typeof r?.prepareContext=="function",a=null;if(s)try{a=await r.prepareContext()}catch(i){console.warn("[开局框架] EjsTemplate.prepareContext 失败，EJS 条目将原样发送：",i)}let o=[];for(let i of n){let l=await I("getWorldbook",i);if(Array.isArray(l))for(let c of l){if(!c||c.enabled===!1||!c.content)continue;let d=c.strategy?.type;if(d==="vectorized")continue;if(d==="selective"){let f=c.strategy?.keys??[];if(f.length===0||!e||!f.some(m=>Do(m,e)))continue}if(typeof c.probability=="number"&&c.probability<100&&Math.random()*100>=c.probability)continue;let u=c.name||"未命名条目",h=await Mo(c.content,u,s?r:null,a);o.push(`【${u}】
${h}`)}}return console.info(`[开局框架] 世界书读取：${n.length} 本，采纳 ${o.length} 条（蓝灯全发/绿灯按关键词；EJS ${s?"已编译":"未安装插件→原样发送"}；宏已替换；不截断）`),o.join(`

`)}catch(n){return console.warn("[开局框架] 读取世界书失败（本次填表不带世界书）：",n),""}}var Fe="stat_data",_t="开局框架",Po=["normal","regenerate","continue","swipe"],Zr=0,Qt=null;function Io(t){return t.rows.map(e=>{let n={};return t.headers.forEach((r,s)=>{n[r]=se(e[s]??"")}),n})}function Ho(){let t=M(),e={};for(let n of ie(t))e[n.name]=Io(n);return e}async function Gr(t){if(t<0)return{ok:!1,tables:0,error:"当前没有聊天消息"};try{let e=Ho(),n=Object.keys(e).length;return await ne(r=>{let s=r??{},a=s[Fe]&&typeof s[Fe]=="object"?s[Fe]:{};return a[_t]=e,s[Fe]=a,s},{type:"message",message_id:t}),{ok:!0,tables:n}}catch(e){return console.error("[数据同步] 写入楼层变量失败：",e),{ok:!1,tables:0,error:e.message}}}async function J(){let t=st(),e=await Gr(t);return e.ok?(console.info(`[数据同步] 已将 ${e.tables} 张表写入第 ${t} 楼变量（stat_data.${_t}）`),{...e,floor:t}):e}async function Yr(t,e){let n=Math.max(0,Math.min(t,e)),r=Math.min(st(),Math.max(t,e)),s=0,a=0;for(let o=n;o<=r;o++){a++;try{let l=te({type:"message",message_id:o})?.[Fe];if(!l||typeof l!="object"||!(_t in l))continue;await ne(c=>{let d=c??{},u=d[Fe];return u&&typeof u=="object"&&_t in u&&(delete u[_t],Object.keys(u).length===0&&delete d[Fe]),d},{type:"message",message_id:o}),s++}catch(i){console.warn(`[数据同步] 清除第 ${o} 楼失败：`,i)}}return console.info(`[数据同步] 清除完成：扫描 ${a} 楼，清除 ${s} 楼的同步数据`),{cleared:s,scanned:a}}function Cn(){return P().autoSyncEnabled}function Jr(){Qt||(Qt=ge("message_received",(t,e)=>{if(!Po.includes(e)||!Cn())return;let n=Date.now();n-Zr<1500||(Zr=n,Gr(typeof t=="number"?t:st()))}),console.info("[数据同步] 自动同步已开启（收到 AI 回复后写入该楼变量）"))}function $o(){Qt?.stop(),Qt=null}function Kr(t){A("autoSyncEnabled",t),t?Jr():$o()}function es(){Cn()&&Jr()}async function ts(){Cn()&&await J()}function Dn(t){let e={};return t.proxyPreset?e.proxy_preset=t.proxyPreset:(t.apiUrl&&(e.apiurl=t.apiUrl),t.apiKey&&(e.key=t.apiKey)),t.model&&(e.model=t.model),t.source&&(e.source=t.source),e.temperature=t.temperature,e.max_tokens=t.maxTokens,t.topP!=="unset"&&(e.top_p=t.topP),e}async function Pn(t){let{settings:e,orderedPrompts:n,generationId:r}=t,s=e.fillApi.mode==="custom"?Dn(e.fillApi):void 0;try{let a=await Ft({ordered_prompts:n,should_stream:e.fillApi.stream!==!1,should_silence:!0,...r?{generation_id:r}:{},...s?{custom_api:s}:{},json_schema:mr});if(typeof a=="string")return{ok:!0,text:a};if(a&&typeof a=="object"){let o=a;if(typeof o.content=="string"&&o.content)return{ok:!0,text:o.content};if(Array.isArray(o.tool_calls)&&o.tool_calls.length>0){let i=o.tool_calls[0]?.function?.arguments;if(typeof i=="string")return{ok:!0,text:i}}return{ok:!1,error:"返回为非文本对象，无法解析"}}return{ok:!1,error:"返回为空"}}catch(a){return{ok:!1,error:`generateRaw 异常：${a.message}`}}}function Oo(t){if(!t||!t.trim())return{ok:!1,error:"返回为空",raw:t};let e=t.trim();e=No(e);let n;try{n=JSON.parse(e)}catch(s){let a=e.match(/\{[\s\S]*\}/);if(a)try{n=JSON.parse(a[0])}catch(o){return{ok:!1,error:`JSON.parse 失败：${o.message}`,raw:t}}else return{ok:!1,error:`JSON.parse 失败：${s.message}`,raw:t}}let r=fr.safeParse(n);return r.success?{ok:!0,operations:r.data.operations}:{ok:!1,error:`结构校验失败：${r.error.message}`,raw:t}}function No(t){let e=t.match(/^```(?:json)?\s*\n?([\s\S]*?)\n?```\s*$/i);return e?e[1].trim():t}function Uo(t){let e=M(),n=[];for(let r of t){let s=Y(e,r.sheet);s?((r.type==="update"||r.type==="delete")&&(r.rowId==null?n.push(`${r.type} 缺 rowId（${s.name}）`):(r.rowId<1||r.rowId>s.rows.length)&&n.push(`${r.type} 行号越界 ${r.rowId}（${s.name}）`)),(r.type==="insert"||r.type==="update")&&!r.cells&&n.push(`${r.type} 缺 cells（${s.name}）`)):n.push(`表不存在：${r.sheet}`)}return n}function In(t){let e=Oo(t);if(!e.ok||!e.operations)return{ok:!1,applied:0,error:e.error};if(e.operations.length===0)return console.info("[开局框架] AI 返回空操作，无需更新"),{ok:!0,applied:0};let n=Uo(e.operations);if(n.length>0)return{ok:!1,applied:0,error:`预检失败：${n.join("; ")}`};let r=M();try{let s=Cr(r,e.operations);return B(s),console.info(`[开局框架] 已应用 ${e.operations.length} 条操作`),{ok:!0,applied:e.operations.length}}catch(s){return{ok:!1,applied:0,error:`应用失败：${s.message}`}}}var Bt=!1,ot=0,Vt=-1,wt=null;async function Hn(t={}){if(Bt)return toastr?.warning?.("正在填表中，请稍候"),{ok:!1,applied:0,errors:["busy"]};let e=M(),n=ie(e).filter(i=>i.updateConfig.enabled);if(t.targetSheetKeys&&t.targetSheetKeys.length>0&&(n=t.targetSheetKeys.map(i=>Y(e,i)).filter(i=>!!i).filter(i=>i.updateConfig.enabled)),n.length===0)return toastr?.info?.("没有需要填写的表"),{ok:!0,applied:0,errors:[]};let r=V();if(!r.autoFillEnabled&&t.reason!=="manual")return{ok:!1,applied:0,errors:["auto disabled"]};Bt=!0;let s=[],a=0,o=`of_fill_${Date.now()}`;try{let i=`AI 回复计数=${ot}，上次填表=${Vt}`,c=r.promptTemplate.segments.some(u=>u.enabled&&u.content.includes("{{worldbook}}"))?await zr({matchText:Br(r.globalDefaults.contextRounds)}):"",d=Xr({sheets:n,settings:r,floorInfo:i,worldbookText:c,charDescription:"",personaDescription:""});for(let u of d){let h=Vr(u.group),f=encodeURIComponent(u.group||"_"),m=await Pn({orderedPrompts:u.orderedPrompts,settings:r,generationId:`${o}_g${f}`});if(!m.ok||!m.text){if(s.push(`分组[${h}]: ${m.error}`),r.maxRetries>0){let E=await Pn({orderedPrompts:u.orderedPrompts,settings:r,generationId:`${o}_g${f}_r`});if(E.ok&&E.text){let L=In(E.text);L.ok?a+=L.applied:s.push(`分组[${h}] 重试后应用失败: ${L.error}`)}else s.push(`分组[${h}] 重试失败: ${E.error}`)}continue}let b=In(m.text);b.ok?(a+=b.applied,console.info(`[开局框架] 分组[${h}] 完成（${u.sheets.length} 张表，读取 ${u.contextRounds} 轮）`)):s.push(`分组[${h}] 应用失败: ${b.error}`)}return Vt=ot,ts(),s.length===0?toastr?.success?.(`填表完成，应用 ${a} 条操作`):toastr?.warning?.(`填表完成（${s.length} 个错误）`),console.info("[开局框架] runFill 完成",{applied:a,errors:s,reason:t.reason}),{ok:s.length===0,applied:a,errors:s}}catch(i){let l=i.message;return s.push(l),console.error("[开局框架] runFill 异常:",i),{ok:!1,applied:a,errors:s}}finally{Bt=!1}}function ns(){return Bt}function Xt(){wt||(wt=ge(Wt.MESSAGE_RECEIVED,(t,e)=>{if(e==="normal"||e==="regenerate"||e==="continue"||e==="swipe"){ot+=1;let n=V(),r=M(),s=ie(r).filter(i=>{if(!i.updateConfig.enabled)return!1;let l=tt(i,n.globalDefaults),c=Math.max(1,l.updateFrequency||1);return ot%c===0});if(s.length===0)return;let a=ot-Vt,o=Math.max(0,...s.map(i=>tt(i,n.globalDefaults).skipFloors||0));if(a<o)return;Hn({targetSheetKeys:s.map(i=>i.uid),reason:"auto"})}}),console.info("[开局框架] 自动填表已启动"))}function zt(){wt&&(wt.stop(),wt=null)}function rs(){ot=0,Vt=-1}var $n="<StatusPlaceHolderImpl/>",qo=["normal","regenerate","continue","swipe"],Zt=null;function ss(){return P().statusPlaceholderEnabled}async function as(t){try{let n=me(t)?.[0];if(!n||n.is_user)return;let r=n.message||"";if(r.endsWith($n))return;await jt([{message_id:t,message:r+`
`+$n}],{refresh:"affected"}),console.info(`[开局框架] 已为第 ${t} 楼追加状态栏标记`)}catch(e){console.error("[开局框架] 追加状态栏标记失败：",e)}}function os(){Zt||(Zt=ge("message_received",(t,e)=>{qo.includes(e)&&ss()&&typeof t=="number"&&t>=0&&as(t)}),console.info("[开局框架] 状态栏标记已开启（AI 回复末尾追加 <StatusPlaceHolderImpl/>）"))}function jo(){Zt?.stop(),Zt=null}async function is(t){if(A("statusPlaceholderEnabled",t),t){os();let n=[...me("0-{{lastMessageId}}")||[]].reverse().find(r=>!r.is_user);n&&!(n.message||"").endsWith($n)&&await as(n.message_id)}else jo()}function ls(){ss()&&os()}var cs="__of_dialogue__",We=["选模式","魔法路线","种族与属性","金手指","技能与凭证","身份资产资金","女主/同伴","终审与结算"],Gt={currentStep:0,selections:[],ledger:"",status:"idle",history:[]};function Fo(t){if(!Array.isArray(t))return[];let e=[];for(let n of t)n&&typeof n=="object"&&typeof n.content=="string"&&(n.role==="user"||n.role==="assistant")&&e.push({role:n.role,content:n.content});return e.slice(-200)}function N(){try{let e=te({type:"chat"})?.[cs];if(!e)return structuredClone(Gt);let n=typeof e=="object"&&e!==null?e:null;return!n||typeof n.currentStep!="number"||!["idle","in_progress","settled"].includes(n.status)?structuredClone(Gt):{currentStep:n.currentStep,selections:Array.isArray(n.selections)?n.selections:[],ledger:n.ledger||"",status:n.status,settledText:n.settledText,settledAt:n.settledAt,history:Fo(n.history)}}catch(t){return console.warn("[开局对话] 读取对话状态失败",t),structuredClone(Gt)}}function le(t){ne(e=>(e[cs]=structuredClone(t),e),{type:"chat"})}function On(t,e=N()){let n={...e,currentStep:t,selections:e.selections.slice(0,t)};return t===0&&(n.status="in_progress"),le(n),n}function ds(t,e=N()){let n={...e,ledger:t};return le(n),n}function us(t,e=N()){let n={...e,status:"settled",settledText:t,settledAt:Date.now()};return le(n),n}function ps(){le({...Gt})}function fs(t=N()){let e=[];e.push(`【对话进度】当前步骤：第 ${t.currentStep} 步·${We[t.currentStep]??""}`);let n=t.selections.map((r,s)=>r?`第${s}步(${We[s]})：${r}`:null).filter(Boolean);return n.length>0&&e.push(`已确认选项：
`+n.join(`
`)),t.ledger&&e.push(`最近台账：${t.ledger}`),e.push('【引导要求】一次只推进一个问题；玩家说"回到第 X 步"时按规则表第 9 节处理。'),e.join(`
`)}var Nn="【自定义开局结算开始】",Un="【自定义开局结算结束】";function qn(t,e=Nn,n=Un){if(!t||!e||!n)return null;let r=t.indexOf(e);if(r===-1)return null;let s=t.indexOf(n,r+e.length);return s===-1?null:t.slice(r,s+n.length)}function Wo(t){let e=t.trim();if(!e||e==="无")return{kind:"scalar",value:e};if(e.includes(";;"))return{kind:"list",items:e.split(";;").map(r=>r.trim()).filter(Boolean).map(r=>({cols:r.split("|").map(s=>s.trim()),original:r}))};if(e.includes(";")){let n={};return e.split(";").map(r=>r.trim()).filter(Boolean).forEach(r=>{let s=r.indexOf("=");s>0?n[r.slice(0,s).trim()]=r.slice(s+1).trim():n[r]=""}),{kind:"pairs",pairs:n}}return e.includes("|")?{kind:"list",items:[{cols:e.split("|").map(r=>r.trim()),original:e}]}:{kind:"scalar",value:e}}function Qo(t){let e={},n={},s=t.replace(Nn,"").replace(Un,"").trim().split(`
`).map(a=>a.trim()).filter(Boolean);for(let a of s){let o=a.indexOf(":");if(o<=0)continue;let i=a.slice(0,o).trim(),l=a.slice(o+1).trim();!i||!l||(e[i]=l,n[i]=Wo(l))}return{raw:t,fields:e,parsed:n}}var jn=["模式","点数","魔法","主角","女主","主角技能","女主技能","资产","地区","网络","总览","金手指","开场白"];function ms(t,e={}){let n=e.startMark??Nn,r=e.endMark??Un,s=e.requiredKeys??jn,a=qn(t,n,r);if(!a)return{ok:!1,missingKeys:[],error:`未找到结算块标记（${n}…${r}）`};let o=Qo(a),i=s.filter(l=>!Object.prototype.hasOwnProperty.call(o.fields,l));return i.length>0?{ok:!1,settlement:o,missingKeys:i,error:`结算块缺少字段：${i.join("、")}`}:{ok:!0,settlement:o,missingKeys:[]}}var Yt=`{
  "version": 1,
  "lines": {
    "爱丽丝": {
      "title": "爱丽丝",
      "subtitle": "选择后系统将自动写入穿越者开局数据（角色档案、技能、资产、世界状态等）。",
      "maleDesc": "黑发褐眸的青年领主<br />青石庄园的主人<br />穿越三年的混日子生活即将改变",
      "femaleDesc": "黑发褐眸的女领主<br />青石庄园的主人<br />穿越三年的平静生活即将打破",
      "openings": {
        "男": "1042年秋，你的领地偏僻到连征税官都懒得来。\\n一座小庄园，三百亩薄田，五名仆人，一间漏风的会客厅，和一份勉强够你混日子的租金收入——这就是你转生到艾瑟兰大陆三年来的全部家当。好在偏僻也有偏僻的好处，比如此刻，坐在你对面的少女，就是这份偏僻换来的意外之喜。\\n\\n爱丽丝正捧着你刚烤好的蜂蜜饼干，晃着小腿，金色的长发在午后阳光里一跳一跳。她是三个月前被\\"安排\\"到你这里的，据说是王都某位大人物的私生女，因为\\"最近教会查得严\\"，需要一个足够偏僻、足够不起眼的地方避风头。你收留了她，或者说，她闯入了你平静的混日子生活。\\n\\n「{{user}}，吾跟你说哦——」她咬了一口饼干，腮帮子鼓鼓的，眼睛弯成月牙。「吾今天用魔法让后院的向日葵多开了三朵！虽然只多开了三秒，但真的是三朵哦！你快夸吾——」\\n你没有反应。\\n因为就在三息之前，你的脑子里突然\\"嗡\\"地一声，像是有人在你颅骨内侧敲了一面铜锣。紧接着，半透明的文字在你意识深处层层展开——\\n\\n「系统激活中。」\\n「宿主绑定：{{user}}」\\n「首次引导启动...错误。宿主智力属性：10。低于自主理解阈值。」\\n「检测到外部高智力智慧体物理接触...智力：15。符合代偿引导条件。」\\n「意识连接强制建立中——」\\n\\n「{{user}}？」爱丽丝歪了歪头，把最后半块饼干塞进嘴里，凑到你面前挥了挥手。「你怎么突然不动了？眼睛都直了。是不是饼干太甜了？吾觉得刚刚好呀...」\\n你正试图在意识里抓住那些乱窜的文字，完全没注意到少女已经站起身，踮起脚尖，伸出沾着饼干屑的手指，轻轻戳了戳你的脸颊——\\n——然后，世界在两人的脑海里同时炸开了一片光。\\n\\n「连接建立。欢迎接入系统网络。」\\n\\n「哇——！！！」爱丽丝猛地缩回手，却没有缩回意识。她的眼睛瞪得圆圆的，瞳孔里倒映着不存在的流光。「这、这是什么？！吾的脑子里突然多了好多会发光的字！{{user}}，你脑子里住着一个法师塔吗？！」\\n系统的\\"声音\\"——如果那能称之为声音的话——平直、冷静、毫无感情，同时在你们两人的意识中响起：\\n\\n「本系统为半独立意识体，不具人格，不主动提供建议，仅响应{{user}}指令。」\\n「当前功能一：可与智慧生物建立意识连接，需物理接触3秒，且对方知情并同意。已满足条件——目标'爱丽丝'在物理接触状态下，智力属性15，自动通过引导协议。」\\n「功能二：内置多世界知识库，可应{{user}}需求检索原理，并结合艾瑟兰实际进行适配推演。」\\n「注意：系统无法直接干涉现实，无法读取未连接者思维。推演产出为设计方案与原理说明，非成品。」\\n\\n爱丽丝愣了两秒。然后，她的眼睛亮了起来——不是比喻，是真的有魔力在她指尖跃动，因为她太兴奋了。\\n\\n「意识连接？！」她一把抓住你的肩膀，脸凑得极近，呼吸都喷在你脸上，意识里却同时在尖叫——「吾听到了！{{user}}，你听到了吗？！它说我们可以直接在脑子里说话！不用开口！不管多远！还可以发图片！发...发想象？！」\\n她松开你，在客厅里转了个圈，裙摆飞扬，然后突然停住，双手叉腰，仰起脸笑得像发现了全世界最大的秘密：\\n\\n「吾决定了！」她在意识频道里大声宣布，声音清脆得像风铃。「吾要做这个系统的第一个——不对，第二个使用者！{{user}}你是第一个，吾就是第二！以后我们就可以在脑子里偷偷聊天了！」\\n{{user}}张了张嘴，看着面前这个兴奋的少女，他突然意识到——\\n那靠收租混日子的平静生活，大概从今天起要彻底完蛋了。",
        "女": "1042年秋，你的领地偏僻到连征税官都懒得来。\\n一座小庄园，三百亩薄田，五名仆人，一间漏风的会客厅，和一份勉强够你混日子的租金收入——这就是你转生到艾瑟兰大陆三年来的全部家当。好在偏僻也有偏僻的好处，比如此刻，坐在你对面的少女，就是这份偏僻换来的意外之喜。\\n\\n爱丽丝正捧着你刚烤好的蜂蜜饼干，晃着小腿，金色的长发在午后阳光里一跳一跳。她是三个月前被\\"安排\\"到你这里的，据说是王都某位大人物的私生女，因为\\"最近教会查得严\\"，需要一个足够偏僻、足够不起眼的地方避风头。你收留了她，或者说，她闯入了你平静的混日子生活。\\n\\n「{{user}}，吾跟你说哦——」她咬了一口饼干，腮帮子鼓鼓的，眼睛弯成月牙。「吾今天用魔法让后院的向日葵多开了三朵！虽然只多开了三秒，但真的是三朵哦！你快夸吾——」\\n你没有反应。\\n因为就在三息之前，你的脑子里突然\\"嗡\\"地一声，像是有人在你颅骨内侧敲了一面铜锣。紧接着，半透明的文字在你意识深处层层展开——\\n\\n「系统激活中。」\\n「宿主绑定：{{user}}」\\n「首次引导启动...错误。宿主智力属性：10。低于自主理解阈值。」\\n「检测到外部高智力智慧体物理接触...智力：15。符合代偿引导条件。」\\n「意识连接强制建立中——」\\n\\n「{{user}}？」爱丽丝歪了歪头，把最后半块饼干塞进嘴里，凑到你面前挥了挥手。「你怎么突然不动了？眼睛都直了。是不是饼干太甜了？吾觉得刚刚好呀...」\\n你正试图在意识里抓住那些乱窜的文字，完全没注意到少女已经站起身，踮起脚尖，伸出沾着饼干屑的手指，轻轻戳了戳你的脸颊——\\n——然后，世界在两人的脑海里同时炸开了一片光。\\n\\n「连接建立。欢迎接入系统网络。」\\n\\n「哇——！！！」爱丽丝猛地缩回手，却没有缩回意识。她的眼睛瞪得圆圆的，瞳孔里倒映着不存在的流光。「这、这是什么？！吾的脑子里突然多了好多会发光的字！{{user}}，你脑子里住着一个法师塔吗？！」\\n系统的\\"声音\\"——如果那能称之为声音的话——平直、冷静、毫无感情，同时在你们两人的意识中响起：\\n\\n「本系统为半独立意识体，不具人格，不主动提供建议，仅响应{{user}}指令。」\\n「当前功能一：可与智慧生物建立意识连接，需物理接触3秒，且对方知情并同意。已满足条件——目标'爱丽丝'在物理接触状态下，智力属性15，自动通过引导协议。」\\n「功能二：内置多世界知识库，可应{{user}}需求检索原理，并结合艾瑟兰实际进行适配推演。」\\n「注意：系统无法直接干涉现实，无法读取未连接者思维。推演产出为设计方案与原理说明，非成品。」\\n\\n爱丽丝愣了两秒。然后，她的眼睛亮了起来——不是比喻，是真的有魔力在她指尖跃动，因为她太兴奋了。\\n\\n「意识连接？！」她一把抓住你的肩膀，脸凑得极近，呼吸都喷在你脸上，意识里却同时在尖叫——「吾听到了！{{user}}，你听到了吗？！它说我们可以直接在脑子里说话！不用开口！不管多远！还可以发图片！发...发想象？！」\\n她松开你，在客厅里转了个圈，裙摆飞扬，然后突然停住，双手叉腰，仰起脸笑得像发现了全世界最大的秘密：\\n\\n「吾决定了！」她在意识频道里大声宣布，声音清脆得像风铃。「吾要做这个系统的第一个——不对，第二个使用者！{{user}}你是第一个，吾就是第二！以后我们就可以在脑子里偷偷聊天了！」\\n{{user}}张了张嘴，看着面前这个兴奋的少女，她突然意识到——\\n那靠收租混日子的平静生活，大概从今天起要彻底完蛋了。"
      },
      "tables": [
        {
          "uid": "profile",
          "name": "角色档案",
          "purpose": "主角与同伴的身份档案、状态与属性",
          "scope": "always",
          "headers": [
            "角色",
            "名字",
            "身份",
            "种族",
            "性别",
            "外貌",
            "整体状态",
            "综合属性",
            "流动资金"
          ],
          "sourceData": {
            "note": "记录主角和爱丽丝的身份档案、身体状态与基础属性。此表有且仅有两行：主角一行、爱丽丝一行。\\n\\n【列定义】\\n- 列1: 角色 role — 角色标识，值固定为\\"主角\\"或\\"爱丽丝\\"\\n- 列2: 名字 name — 角色名\\n- 列3: 身份 identity — 社会身份或当前称号\\n- 列4: 种族 race — 种族\\n- 列5: 性别 gender — 性别\\n- 列6: 外貌 appearance — 外貌特征描述\\n- 列7: 整体状态 state — 身体/精神状态描述\\n- 列8: 综合属性 attributes — 战斗相关属性的综合描述，格式为\\"力量X 敏捷X 体质X 智力X\\"，各值均为0-25整数\\n- 列9: 流动资金 liquid_funds — 角色当前可支配的流动资金概况\\n\\n【强制约束】\\n1. 此表固定两行：row_id=1 主角，row_id=2 爱丽丝。禁止插入第三行。\\n2. role 字段不可修改（\\"主角\\"或\\"爱丽丝\\"），用于定位行。\\n3. 综合属性格式为\\"力量X 敏捷X 体质X 智力X\\"，四个属性值均为0-25整数。\\n4. 属性不会轻易变化，仅限奇遇或经历生死历练突破极限时才可调整，单次变化不得超过 ±2。\\n5. 不得无故波动，日常对话/常规行动不改属性。\\n6. 流动资金随剧情发展和经济活动更新。",
            "insertRule": "",
            "updateRule": "角色状态或属性变化时更新对应行。通过 role 定位。\\nSQL示例(主角状态变化): UPDATE profile SET state = '轻伤' WHERE role = '主角';\\nSQL示例(爱丽丝状态变化): UPDATE profile SET state = '健康' WHERE role = '爱丽丝';\\nSQL示例(外貌/身份变化): UPDATE profile SET appearance = '黑发银眸，左颊多了一道细疤', identity = '流浪剑士' WHERE role = '主角';\\nSQL示例(属性变化): UPDATE profile SET attributes = '力量14 敏捷11 体质12 智力10' WHERE role = '主角';\\nSQL示例(爱丽丝属性): UPDATE profile SET attributes = '力量8 敏捷14 体质10 智力15' WHERE role = '爱丽丝';\\nSQL示例(流动资金更新): UPDATE profile SET liquid_funds = '500金币' WHERE role = '主角';",
            "deleteRule": "禁止。角色永久离场也不删除行，仅更新状态字段。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "skills",
          "name": "技能",
          "purpose": "各角色掌握的技能与熟练阶段",
          "scope": "always",
          "headers": [
            "所属",
            "技能名",
            "技能类型",
            "阶段",
            "效果描述"
          ],
          "sourceData": {
            "note": "记录主角和爱丽丝掌握的技能。多行表，每行一个技能。\\n\\n【列定义】\\n- 列1: 所属 owner — 技能所属角色，\\"主角\\"或\\"爱丽丝\\"\\n- 列2: 技能名 skill_name — 技能名称\\n- 列3: 技能类型 skill_type — 技能类别，如\\"主动\\"、\\"被动\\"、\\"常驻\\"\\n- 列4: 阶段 stage — 技能当前阶段，如\\"初学\\"、\\"入门\\"、\\"熟练\\"、\\"精通\\"、\\"大师\\"\\n- 列5: 效果描述 effect_desc — 技能在当前阶段下的具体效果描述\\n\\n【行为规则】\\n1. 学会新技能时插入新行，初始阶段默认\\"初学\\"。\\n2. 技能提升时更新阶段字段和效果描述，每次只能提升一个阶段。\\n3. 技能被遗忘/废弃时删除对应行。",
            "insertRule": "学会新技能时插入，初始阶段默认\\"初学\\"。\\nSQL示例: INSERT INTO skills (row_id, owner, skill_name, skill_type, stage, effect_desc) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM skills), '主角', '新技能', '主动', '初学', '效果描述');",
            "updateRule": "技能阶段提升时更新阶段和效果描述，每次只能提升一个阶段。\\nSQL示例: UPDATE skills SET stage = '入门', effect_desc = '掌握基础剑术套路，可进行连击。' WHERE owner = '主角' AND skill_name = '单手长剑';\\nSQL示例(爱丽丝): UPDATE skills SET stage = '精通', effect_desc = '可施放四级治愈魔法，瞬间恢复大面积创伤。' WHERE owner = '爱丽丝' AND skill_name = '四级治愈魔法';",
            "deleteRule": "技能被遗忘或废弃时删除。\\nSQL示例: DELETE FROM skills WHERE owner = '主角' AND skill_name = '已遗忘的技能';"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "alice_dynamics",
          "name": "爱丽丝动态变化",
          "purpose": "爱丽丝心理动态（单行表）",
          "scope": "always",
          "headers": [
            "长期目标",
            "短期目标",
            "如何看待主角",
            "对主角信任度",
            "自我信念"
          ],
          "sourceData": {
            "note": "记录爱丽丝的心理动态变化。此表有且仅有一行。\\n\\n【列定义】\\n- 列1: 长期目标 long_term_goal — 爱丽丝内心深处的长期追求和理想\\n- 列2: 短期目标 short_term_goal — 爱丽丝当前急需处理或关注的具体事务\\n- 列3: 如何看待主角 view_of_protagonist — 爱丽丝对主角的看法和情感态度\\n- 列4: 对主角信任度 trust_level — 爱丽丝对主角的信任程度（0-17整数）\\n- 列5: 自我信念 self_belief — 爱丽丝对自身存在价值的信念强度（0-17整数）\\n\\n【信任度变更规则】\\n根据主角行为累积修正，到达 17 后不再变动。\\n\\n变化\\t主角的行为\\n+2\\t以命相护 / 守住秘密 / 绝境未弃\\n+1\\t说到做到 / 主动为她着想 / 展露脆弱\\n0\\t日常互动\\n-1\\t言行不一 / 隐瞒重要之事\\n-2\\t欺骗背叛 / 在她托付之事上失约\\n\\n【自我信念变更规则】\\n根据主角行为累积修正，到达 17 后不再变动。\\n\\n变化\\t\\t主角的行为\\n+2\\t\\t可弃未弃 / 认可她本身而非身份 / 相信她的理念\\n+1\\t\\t认真待她的话 / 她犯错仍信任 / 说\\"我们\\"\\n0\\t\\t日常互动\\n-1\\t\\t回避她的问题 / 关键时刻未站她这边\\n-2\\t\\t否定她的价值 / 她最需要时离开\\n\\n【强制约束】\\n1. 此表有且仅有一行（row_id=1），禁止插入第二行。\\n2. 每轮交互后根据剧情发展更新各字段，合理反映互动带来的心态变化。\\n3. 长期目标相对稳定，短期目标随情境变化，信任度和自我信念随互动累积渐变。\\n4. 信任度和自我信念须为 0-17 整数，单轮调整参考上述变更规则。\\n5. 所有 TEXT 字段不可为 NULL 或空串。",
            "insertRule": "",
            "updateRule": "爱丽丝心理状态变化时更新对应字段。\\nSQL示例(单字段): UPDATE alice_dynamics SET trust_level = 10 WHERE row_id = 1;\\nSQL示例(多字段): UPDATE alice_dynamics SET short_term_goal = '收集药材治疗伤势', view_of_protagonist = '逐渐信任的同伴' WHERE row_id = 1;",
            "deleteRule": "禁止。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "tech",
          "name": "已解锁科技",
          "purpose": "系统线：已解锁科技、传播度与算力",
          "scope": "always",
          "headers": [
            "所属领域",
            "名称",
            "简述",
            "传播度",
            "算力消耗",
            "合并溯源",
            "主导知识库",
            "已造成的影响"
          ],
          "sourceData": {
            "note": "记录已解锁的科技。多行表，每行一项科技。\\n\\n【列定义】\\n- 列1: 所属领域 field — 科技所属领域，如\\"军事\\"\\"农业\\"\\"卫生\\"\\"魔法\\"\\"工业\\"等\\n- 列2: 名称 name — 科技名称\\n- 列3: 简述 description — 对该科技的简要描述\\n- 列4: 传播度 spread — 传播等级，固定枚举值：私藏 < 圈子 < 城镇 < 国家 < 种族 < 全大陆\\n- 列5: 算力消耗 cost — 维持该科技运转所需的算力值（非负整数）\\n- 列6: 合并 merge — 合并溯源。若该行是多个科技合并后的产物，填写\\"由[科技A、科技B]合并而成\\"；原始独立科技此项留空。\\n- 列7: 主导知识库 knowledge_base — 该科技所属的主导知识体系，固定枚举值：地球、生命以太、纳米智械、灵能符文、概率织时、暗影契约、信息论\\n- 列8: 已造成的影响 impact — 该科技解锁后对当前局势、角色关系或世界走向产生的实际影响描述。如\\"无显著影响\\"、\\"改变了某地经济结构\\"、\\"成为某势力角力的关键\\"等，可 NULL\\n\\n【行为规则】\\n1. 解锁新科技时插入新行，merge 和 knowledge_base 初始为 NULL。传播度初始默认为\\"私藏\\"。\\n2. 传播度只能从低到高单向升级，不可降级。\\n3. 只有传播度 ≥ \\"国家\\" 的科技才可以参与合并。\\n4. 合并操作：删除被合并的原子行，插入新合并行，merge 字段记录\\"由[原名1、原名2]合并而成\\"，**算力消耗为被合并各行之和**，knowledge_base 取被合并行中传播度最高的知识库。\\n5. 科技被淘汰/失落时删除对应行。\\n6. 主导知识库一经设定，原则上不变更；若科技发生重大演变（如合并或质变），可更新为更符合当前性质的知识库。\\n7. 已造成的影响每轮交互后可根据剧情发展更新，反映该科技在整个世界层面产生的涟漪效应。",
            "insertRule": "解锁新科技或合并产生新科技时插入，impact 初始为 NULL。\\nSQL示例(解锁，默认私藏): INSERT INTO tech (row_id, field, name, description, spread, cost, merge, knowledge_base) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM tech), '农业', '轮作制', '通过轮流种植不同作物保持地力', '私藏', 5, NULL, '地球');\\nSQL示例(合并，算力相加): INSERT INTO tech (row_id, field, name, description, spread, cost, merge, knowledge_base) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM tech), '卫生', '基础清洁', '掌握了清洁身体和器物的基本方法', '国家', 3 + 2, '由肥皂、牙膏合并而成', '纳米智械');",
            "updateRule": "科技信息变化时更新对应行。通过 name 定位。传播度只能单向升级。\\nSQL示例(传播度升级): UPDATE tech SET spread = '国家' WHERE name = '冶铁技术' AND spread = '城镇';\\nSQL示例(合并产物更新): UPDATE tech SET description = '已升级为更高效的清洁方案' WHERE merge = '由肥皂、牙膏合并而成';\\nSQL示例(主导知识库变更): UPDATE tech SET knowledge_base = '纳米智械' WHERE name = '冶铁技术';\\nSQL示例(影响更新): UPDATE tech SET impact = '推动白桦镇工业化进程，引发传统工匠抗议' WHERE name = '冶铁技术';",
            "deleteRule": "科技被淘汰或失落时删除。\\nSQL示例: DELETE FROM tech WHERE name = '已失落的科技';\\n合并时删除被合并行：DELETE FROM tech WHERE name IN ('肥皂', '牙膏');"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 2
          }
        },
        {
          "uid": "authority",
          "name": "权柄",
          "purpose": "系统线：权柄与融合溯源",
          "scope": "always",
          "headers": [
            "名称",
            "融合溯源",
            "简介",
            "状态",
            "所属"
          ],
          "sourceData": {
            "note": "记录权柄信息。多行表，每行一个权柄。\\n\\n【列定义】\\n- 列1: 名称 name — 权柄的名称\\n- 列2: 融合 fusion — 融合溯源。若该权柄是多个权柄融合后的产物，填写\\"由[权柄A、权柄B]融合而成\\"；原始独立权柄此项留空。\\n- 列3: 简介 description — 对该权柄能力与来历的简要描述\\n- 列4: 状态 status — 权柄的成型状态，固定枚举值：成型中、已成型\\n- 列5: 所属 owner — 权柄的归属，固定枚举值：无归属、被[角色名]持有\\n\\n【参考映射】权柄状态与已解锁科技传播度的对应关系：国家→成型中，种族→已成型。即科技达到国家级传播度时对应权柄\\"成型中\\"，达到种族级时对应权柄\\"已成型\\"。\\n\\n【行为规则】\\n1. 新权柄出现时插入新行，status 默认为\\"成型中\\"，owner 默认为\\"无归属\\"。\\n2. 权柄成型时 status 从\\"成型中\\"更新为\\"已成型\\"。\\n3. 权柄被认领/夺取时更新 owner 为\\"被[角色名]持有\\"。\\n4. 权柄消亡或被摧毁时删除对应行。\\n5. 融合操作：删除被融合的原子权柄行，插入新融合权柄行，fusion 字段记录\\"由[原名1、原名2]融合而成\\"。",
            "insertRule": "新权柄出现或融合产生新权柄时插入。\\nSQL示例(新权柄): INSERT INTO authority (row_id, name, fusion, description, status, owner) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM authority), '火焰权柄', NULL, '初现的火焰之力', '成型中', '无归属');\\nSQL示例(融合): INSERT INTO authority (row_id, name, fusion, description, status, owner) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM authority), '熔岩权柄', '由火焰权柄、大地权柄融合而成', '掌控熔岩与大地的双重权能', '已成型', '无归属');",
            "updateRule": "权柄信息变化时更新对应行。通过 name 定位。\\nSQL示例(成型): UPDATE authority SET status = '已成型' WHERE name = '火焰权柄' AND status = '成型中';\\nSQL示例(认领): UPDATE authority SET owner = '被爱丽丝持有' WHERE name = '治愈权柄';\\nSQL示例(简介更新): UPDATE authority SET description = '掌控世间一切火焰的力量' WHERE name = '火焰权柄';",
            "deleteRule": "权柄消亡或被摧毁时删除。\\nSQL示例: DELETE FROM authority WHERE name = '已消亡的权柄';\\n融合时删除被融合行：DELETE FROM authority WHERE name IN ('权柄A', '权柄B');"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "network",
          "name": "系统网络",
          "purpose": "推演系统已连接对象",
          "scope": "always",
          "headers": [
            "已连接对象",
            "智力",
            "状态",
            "态度"
          ],
          "sourceData": {
            "note": "记录系统网络中已连接的对象信息。多行表，每行一个连接对象。\\n\\n【列定义】\\n- 列1: 已连接对象 name — 连接对象的名称或标识\\n- 列2: 智力 intelligence — 智力值（0-25整数）\\n- 列3: 状态 status — 连接状态，固定枚举值：已下线、聊天使用中\\n- 列4: 态度 attitude — 该对象对系统的配合态度，固定枚举值：乐意分享、仅使用聊天功能\\n\\n【行为规则】\\n1. 新对象接入网络时插入新行，status 默认为\\"聊天使用中\\"。\\n2. 对象断开连接或下线时 status 更新为\\"已下线\\"。\\n3. 对象重新上线时 status 更新为\\"聊天使用中\\"。\\n4. 对象态度变化时更新 attitude 字段。\\n5. 对象永久脱离网络时删除对应行。",
            "insertRule": "新对象接入网络时插入。\\nSQL示例: INSERT INTO network (row_id, name, intelligence, status, attitude) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM network), '外部接口A', 10, '聊天使用中', '仅使用聊天功能');",
            "updateRule": "对象状态或态度变化时更新对应行。通过 name 定位。\\nSQL示例(下线): UPDATE network SET status = '已下线' WHERE name = '某对象' AND status = '聊天使用中';\\nSQL示例(态度变化): UPDATE network SET attitude = '乐意分享' WHERE name = '某对象';\\nSQL示例(智力更新): UPDATE network SET intelligence = 15 WHERE name = '某对象';",
            "deleteRule": "对象永久脱离网络时删除。\\nSQL示例: DELETE FROM network WHERE name = '已脱离的对象';"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 2
          }
        },
        {
          "uid": "asset",
          "name": "资产",
          "purpose": "地产/组织类资产的归属与状态",
          "scope": "always",
          "headers": [
            "名称",
            "简介",
            "类型",
            "所属",
            "实际掌控者",
            "所属地区"
          ],
          "sourceData": {
            "note": "记录与主角相关的资产信息（仅限地产和组织，不包括宝物等小物件）。多行表，每行一项资产。\\n\\n【列定义】\\n- 列1: 名称 name — 资产名称\\n- 列2: 简介 description — 对该资产的简要描述\\n- 列3: 类型 type — 资产类型，固定枚举值：地产、组织、混合（同时具有地产和组织属性，如自带仆人的庄园）\\n- 列4: 所属 owner — 名义上归属的对象\\n- 列5: 实际掌控者 actual_controller — 实际掌控该资产的角色或势力\\n- 列6: 所属地区 region — 该资产所在地区的名称，须与「地区」表中的 name 对应，可 NULL\\n\\n【行为规则】\\n1. 主角获得或创建新资产时插入新行。\\n2. 资产信息（简介、实际掌控者等）变化时更新对应行。通过 name 定位。\\n3. 资产被出售、转交或摧毁时删除对应行。\\n4. 仅记录和主角直接或间接相关的资产，无关资产不记录。\\n5. 所属地区与「地区」表联动，填写时确保地区名已存在于地区表中。",
            "insertRule": "获得或创建新资产时插入，region 初始可 NULL。\\nSQL示例(地产): INSERT INTO asset (row_id, name, description, type, owner, actual_controller, region) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM asset), '白桦镇庄园', '位于白桦镇东郊的庄园', '地产', '主角', '主角', '白桦镇');\\nSQL示例(混合): INSERT INTO asset (row_id, name, description, type, owner, actual_controller, region) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM asset), '白桦镇庄园', '位于白桦镇东郊的庄园，附赠管家和女仆', '混合', '主角', '主角', '白桦镇');",
            "updateRule": "资产信息变化时更新对应行。通过 name 定位。\\nSQL示例(掌控者变更): UPDATE asset SET actual_controller = '爱丽丝' WHERE name = '白桦镇庄园';\\nSQL示例(简介更新): UPDATE asset SET description = '已扩建为三层石制城堡' WHERE name = '白桦镇庄园';\\nSQL示例(所属地区变更): UPDATE asset SET region = '白桦镇' WHERE name = '白桦镇庄园';",
            "deleteRule": "资产出售、转交或摧毁时删除。\\nSQL示例: DELETE FROM asset WHERE name = '已处置的资产';"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 2
          }
        },
        {
          "uid": "region",
          "name": "地区",
          "purpose": "剧情涉及地区的社会与经济状态",
          "scope": "always",
          "headers": [
            "名称",
            "规模",
            "简述",
            "所属",
            "主导产业",
            "经济状态",
            "政治状态",
            "与主角关系",
            "关键势力",
            "当前事件"
          ],
          "sourceData": {
            "note": "记录剧情中涉及的主要地区信息。多行表，每行一个地区。\\n\\n【列定义】\\n- 列1: 名称 name — 地区名\\n- 列2: 规模 scale — 枚举：村庄、城镇、城市、都城、区域\\n- 列3: 简述 brief — 地理特征与核心特色，≤60字，仅在地区发生根本性变化时修改\\n- 列4: 所属 owner — 政治归属的势力或国家\\n- 列5: 主导产业 industry — 该地区赖以生存的核心资源或产业\\n- 列6: 经济状态 economy — 枚举：繁荣、稳定、衰退、崩溃\\n- 列7: 政治状态 politics — 枚举：稳定、暗涌、动荡、戒严、权力真空\\n- 列8: 与主角关系 relation — 枚举：敌对、冷漠、中立、友好、同盟\\n- 列9: 关键势力 key_forces — 该地区内实际运作的权力主体，分号分隔，≤3个\\n- 列10: 当前事件 current_event — 本轮正在发生的地区级事件，无则填\\"无\\"\\n\\n【行为规则】\\n1. 主角首次接触或剧情涉及新地区时插入新行。\\n2. economy/politics/relation 只能按枚举值更新，不可写自由文本。\\n3. 经济/政治状态变化必须有剧情因果——不可无故波动。参考触发条件：\\n   - 经济↑：新科技传入（联动科技表传播度升级）、贸易路线开通、资源发现\\n   - 经济↓：战争、灾害、封锁、关键产业被摧毁\\n   - 政治↑→稳定：叛乱平息、新秩序建立\\n   - 政治↓→动荡：领主死亡、外敌入侵、教会介入\\n4. current_event 每轮交互后更新。事件结束后改为\\"无\\"，重大事件归档到纪要表。\\n5. brief 和 industry 原则上不改，除非发生不可逆变化（如城镇被毁、矿脉枯竭）。\\n6. 行数控制：同时存在的地区行不超过 8 行。主角长期离开的地区可删除。",
            "insertRule": "主角首次接触或剧情涉及新地区时插入。\\nSQL示例: INSERT INTO region (row_id, name, scale, brief, owner, industry, economy, politics, relation, key_forces, current_event) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM region), '白桦镇', '城镇', '白桦林环绕的矿业小镇，以钢铁闻名', '辉石庭', '钢铁冶炼', '繁荣', '稳定', '友好', '铁砧氏族;镇议会', '无');",
            "updateRule": "地区信息变化时更新对应行。通过 name 定位。\\nSQL示例(经济变化): UPDATE region SET economy = '繁荣' WHERE name = '白桦镇' AND economy = '稳定';\\nSQL示例(政治变化): UPDATE region SET politics = '动荡' WHERE name = '白桦镇';\\nSQL示例(关系变化): UPDATE region SET relation = '友好' WHERE name = '白桦镇';\\nSQL示例(当前事件): UPDATE region SET current_event = '领主换届选举' WHERE name = '白桦镇';\\nSQL示例(事件结束): UPDATE region SET current_event = '无' WHERE name = '白桦镇';",
            "deleteRule": "主角长期离开或地区不再涉及时删除。\\nSQL示例: DELETE FROM region WHERE name = '已离开的地区';"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 2
          }
        },
        {
          "uid": "overview",
          "name": "系统总览",
          "purpose": "系统时间与推演状态（单行表）",
          "scope": "always",
          "headers": [
            "当前时间",
            "系统状态",
            "当前推演解锁",
            "已解锁知识库"
          ],
          "sourceData": {
            "note": "记录系统运行状态与已解锁知识库概况。此表有且仅有一行。\\n\\n【列定义】\\n- 列1: 当前时间 current_time — 当前剧情时间，格式「YYYY年MM月DD日 HH:MM」\\n- 列2: 系统状态 system_status — 系统当前运行状态，固定枚举值：闲置、推演中（剩余xx小时）\\n- 列3: 当前推演解锁 current_unlock — 当前推演解锁的项目，无则填\\"无\\"\\n- 列4: 已解锁知识库 unlocked_knowledge — 已解锁的知识体系列表：地球、生命以太、纳米智械、灵能符文、概率织时、暗影契约、信息论，用、分割。\\n\\n【强制约束】\\n1. 此表有且仅有一行（row_id=1），禁止插入第二行。\\n2. 当前时间每轮推进时必须更新。\\n3. 系统状态在闲置与推演中之间切换，推演中需注明剩余小时数。\\n4. 已解锁知识库记录当前可用的知识体系，解锁新知识库时更新该字段。",
            "insertRule": "",
            "updateRule": "系统总览信息变化时更新对应字段。通过 row_id=1 定位。\\nSQL示例(时间推进): UPDATE overview SET current_time = '1042年2月15日 14:30' WHERE row_id = 1;\\nSQL示例(状态切换): UPDATE overview SET system_status = '推演中（剩余6小时）' WHERE row_id = 1;\\nSQL示例(推演解锁): UPDATE overview SET current_unlock = '冶铁技术' WHERE row_id = 1;\\nSQL示例(知识库解锁): UPDATE overview SET unlocked_knowledge = '地球、生命以太、纳米智械、灵能符文、概率织时' WHERE row_id = 1;",
            "deleteRule": "禁止。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 2,
            "updateFrequency": 1
          }
        }
      ],
      "seeds": {
        "男": {
          "角色档案": [
            [
              "主角",
              "{{user}}",
              "领主",
              "人类",
              "男",
              "黑发褐眸",
              "健康",
              "力量9 敏捷9 体质9 智力10",
              "12金币"
            ],
            [
              "爱丽丝",
              "爱丽丝",
              "魔女/王室私生女",
              "人类",
              "女",
              "金发碧眼，面容精致",
              "健康",
              "力量10 敏捷11 体质12 智力15",
              "3金币"
            ]
          ],
          "技能": [
            [
              "主角",
              "基础剑术",
              "技巧",
              "初学",
              "勉强能挥剑格挡，实战约等于村卫兵水平"
            ],
            [
              "主角",
              "领地管理",
              "被动",
              "初学",
              "会收租、记账、应付佃户纠纷的基础能力"
            ],
            [
              "爱丽丝",
              "治愈术",
              "主动",
              "熟练",
              "可快速治愈重度伤势，施法时掌心发出温暖白光"
            ],
            [
              "爱丽丝",
              "生命感知",
              "被动",
              "入门",
              "能模糊感知附近活物的生命气息，距离有限，干扰环境下准确率下降"
            ]
          ],
          "爱丽丝动态变化": [
            [
              "探索世界的美好，证明魔女与普通人可以共存",
              "在{{user}}的庄园度过愉快的假期，学习新的魔法知识",
              "一个有趣的聊天对象",
              "8",
              "12"
            ]
          ],
          "系统网络": [
            [
              "{{user}}",
              "10",
              "聊天使用中",
              "乐意分享"
            ],
            [
              "爱丽丝",
              "15",
              "聊天使用中",
              "乐意分享"
            ]
          ],
          "资产": [
            [
              "青石庄园",
              "位于翡翠平原边缘的小型庄园，包含主宅、花园、几亩薄田和五名老仆，附带方圆数里的贫瘠封地",
              "混合",
              "{{user}}",
              "{{user}}",
              "翡翠平原"
            ]
          ],
          "地区": [
            [
              "翡翠平原",
              "区域",
              "主角领地青石庄园所在的翡翠平原，土地丰饶、气候温和，人烟稀少",
              "",
              "农业",
              "稳定",
              "稳定",
              "中立",
              "",
              "无"
            ]
          ],
          "系统总览": [
            [
              "1042年2月14日 15:20",
              "闲置",
              "无",
              "地球"
            ]
          ]
        },
        "女": {
          "角色档案": [
            [
              "主角",
              "{{user}}",
              "领主",
              "人类",
              "女",
              "黑发褐眸，面容清秀，身材纤细",
              "健康",
              "力量8 敏捷10 体质8 智力10",
              "12金币"
            ],
            [
              "爱丽丝",
              "爱丽丝",
              "魔女/王室私生女",
              "人类",
              "女",
              "金发碧眼，面容精致",
              "健康",
              "力量10 敏捷11 体质12 智力15",
              "3金币"
            ]
          ],
          "技能": [
            [
              "主角",
              "基础剑术",
              "技巧",
              "初学",
              "勉强能挥剑格挡，实战约等于村卫兵水平"
            ],
            [
              "主角",
              "领地管理",
              "被动",
              "初学",
              "会收租、记账、应付佃户纠纷的基础能力"
            ],
            [
              "爱丽丝",
              "治愈术",
              "主动",
              "熟练",
              "可快速治愈重度伤势，施法时掌心发出温暖白光"
            ],
            [
              "爱丽丝",
              "生命感知",
              "被动",
              "入门",
              "能模糊感知附近活物的生命气息，距离有限，干扰环境下准确率下降"
            ]
          ],
          "爱丽丝动态变化": [
            [
              "探索世界的美好，证明魔女与普通人可以共存",
              "在{{user}}的庄园度过愉快的假期，学习新的魔法知识",
              "一个有趣的聊天对象",
              "8",
              "12"
            ]
          ],
          "系统网络": [
            [
              "{{user}}",
              "10",
              "聊天使用中",
              "乐意分享"
            ],
            [
              "爱丽丝",
              "15",
              "聊天使用中",
              "乐意分享"
            ]
          ],
          "资产": [
            [
              "青石庄园",
              "位于翡翠平原边缘的小型庄园，包含主宅、花园、几亩薄田和五名老仆，附带方圆数里的贫瘠封地",
              "混合",
              "{{user}}",
              "{{user}}",
              "翡翠平原"
            ]
          ],
          "地区": [
            [
              "翡翠平原",
              "区域",
              "主角领地青石庄园所在的翡翠平原，土地丰饶、气候温和，人烟稀少",
              "",
              "农业",
              "稳定",
              "稳定",
              "中立",
              "",
              "无"
            ]
          ],
          "系统总览": [
            [
              "1042年2月14日 15:20",
              "闲置",
              "无",
              "地球"
            ]
          ]
        }
      }
    },
    "沧月汐": {
      "title": "沧月汐",
      "subtitle": "选择后系统将自动写入北境霜牙港开局数据（龙裔分会长的身份、资产、世界状态等）。",
      "maleDesc": "纯血龙裔的北境分会长<br />霜牙港冒险者协会的主人<br />系统荒废了二十年",
      "femaleDesc": "纯血龙裔的女分会长<br />霜牙港冒险者协会的主人<br />系统荒废了二十年",
      "openings": {
        "男": "1042年冬，北境，霜牙港。\\n冒险者协会北境分会的三楼办公室有一扇朝海的落地窗。窗外是灰蒙蒙的北方海域，浮冰碰撞的声响顺着潮气渗进来，像某种巨兽磨牙。{{user}}站在窗前，指尖无意识地划过玻璃上凝结的霜花——龙裔的体温让那道轨迹迅速融成一道水痕，又很快被低温重新冻结。\\n{{user}}是二十年前穿越过来的。当时好像还带了个系统，\\"系统，给我加点！！！\\"\\"无法执行。\\"\\"废物。\\"自那以后{{user}}再也没有用过系统，系统也没有发布过任务，{{user}}也就渐渐忘记了这回事。\\n不过好在投胎成了纯血龙裔，大陆上仅剩三十人的古老血脉之一，二十岁的龙裔按族谱还算幼崽，但{{user}}的人形伪装完美无缺：竖瞳收在深色眼底，体温比常人高两度，被北境的寒风一吹反倒显得精神。三年前以自由冒险者身份注册，从D级一路升到S级，履历表上写满了\\"破格\\"\\"特批\\"\\"史无前例\\"。并成了艾瑟兰有史以来最年轻的北境分会长。\\n前任会长死于一场兽人部落的冲突，留给{{user}}的是栋漏风的石楼、三本对不上数的账，以及一群把\\"中立\\"理解为\\"谁给酒钱听谁的\\"的办事员。两个月整顿下来，至少暖气修好了，任务板也重新接入了全大陆网络。\\n但每天清晨，当{{user}}推开窗透气时，总能看见楼下码头那个搬货的身影。\\n今天第二十二天。\\n她看起来十九岁上下，裹着件明显过大的粗麻斗篷，灰黑色的兽耳从兜帽边缘支棱出来，在寒风里抖得像两片落叶。身后的尾巴从斗篷下摆钻出来，尾尖因为负重而僵直地垂着，偶尔在结冰的栈桥上扫一下，用来保持平衡。她的手腕细得像是能折断，可那双手正稳稳抓着两袋超过她体重的面粉，脊背绷成一张弓，在工头的呵斥声中走得飞快。\\n工头在吼：\\"那个兽裔！磨蹭什么！下一批！\\"\\n她没应声，只是弯腰去抓另一袋海盐。动作顿了一下——右肩的粗布衣服被盐袋边缘蹭开一道缝，露出下面暗红色的痕迹。{{user}}的龙裔视力能看清那是个拳印形状的神印，边缘还泛着战神信徒特有的血光。\\n战神的神选者，在码头做苦力。\\n{{user}}终于看不下去了。\\n冻雨开始往下砸的时候，{{user}}没打伞。龙裔的体温让雪花落在黑大衣肩头就化成细碎的水汽，像一层淡淡的雾。{{user}}踩着结冰的木板走下码头，在她放下第三袋海盐时拦住了她。\\n\\"为什么做这个？\\"\\n她抬起头。琥珀色的眼睛，瞳孔在阴天里缩成一道细线，带着野兽被侵入领地时的审视。她没有立刻回答，而是往后退了半步——不是畏惧，是格斗距离的本能调整。她的耳朵向后压平，尾巴在身后不耐烦地甩了一下，砸在木桩上发出闷响。\\n\\"没钱。\\"\\n就两个字。没有颤音，没有铺垫，像从石头缝里蹦出来的。她的目光越过{{user}}的肩膀，看向那堆还没搬完的货物，脚尖已经转了过去——她还想继续。\\n{{user}}看着她冻裂的指节，指缝里嵌着洗不净的盐渍，又看了看她身后那堆至少还要搬三个时辰的货物。确实挺养眼的——如果不是在这种地方，这副带着野性的轮廓本该出现在某个贵族的肖像画里，而不是在北境的寒风里腐烂。\\n\\"别搬了。\\"{{user}}从大衣内侧掏出协会徽章，银质的A级徽记在灰光下泛着冷色，\\"给我当助理。\\"\\n她愣住了。\\n兽耳\\"唰\\"地竖直，又缓缓歪向一边，像是接收到了无法处理的信号。尾巴僵在半空，过了足足三息才垂下来，尾尖却不自觉地卷住了自己的脚踝。她的眼睛里没有感激，没有惊喜，只有一种野兽评估陷阱时的审慎——她在判断这是不是玩笑，是不是某种她没见过的新把戏。\\n\\"……什么？\\"这次多了两个字。\\n\\"冒险者协会北境分会，缺个跑腿的。\\"{{user}}把徽章收回怀里，\\"包吃住，月薪按B级契约冒险者标准。工作内容就是帮我泡茶、整理任务板，以及——\\"{{user}}指了指那堆盐袋，\\"别再让我在办公室里看着有人把自己累死。\\"\\n工头又在吼：\\"兽裔！还干不干了！\\"\\n她没回头。耳朵尖慢慢向前倾斜，那是放松的前兆。她的尾巴尖还在颤，但节奏变了，从焦躁变成某种迟疑的试探。\\n\\"……好。\\"\\n就一个字。\\n她伸出手，掌心朝上，指节冻得发红，掌纹里还嵌着盐粒。不是握手，是某种更原始的、交付的姿态。\\n{{user}}握住了那只手。龙裔的体温透过手套传过去，她像是被烫了一下，耳尖猛地抖动，但没有缩回。\\n\\"名字。\\"\\n\\"……沧月汐。\\"\\n\\"汐。\\"{{user}}松开手，转身往协会大楼走，斗篷在寒风里扬起一个角，\\"跟上。今天先教你泡茶——然后我们去任务板看看有没有适合B级的委托。\\"\\n她在原地愣了两秒，尾巴在身后画了个困惑的圈。然后小跑两步跟上，粗麻斗篷扫过结冰的木板，发出沙沙的声响。\\n在她身后，那堆没搬完的盐袋静静躺在寒风里，很快就被冻雨盖了一层白。",
        "女": "1042年冬，北境，霜牙港。\\n冒险者协会北境分会的三楼办公室有一扇朝海的落地窗。窗外是灰蒙蒙的北方海域，浮冰碰撞的声响顺着潮气渗进来，像某种巨兽磨牙。{{user}}站在窗前，指尖无意识地划过玻璃上凝结的霜花——龙裔的体温让那道轨迹迅速融成一道水痕，又很快被低温重新冻结。\\n{{user}}是二十年前穿越过来的。当时好像还带了个系统，\\"系统，给我加点！！！\\"\\"无法执行。\\"\\"废物。\\"自那以后{{user}}再也没有用过系统，系统也没有发布过任务，{{user}}也就渐渐忘记了这回事。\\n不过好在投胎成了纯血龙裔，大陆上仅剩三十人的古老血脉之一，二十岁的龙裔按族谱还算幼崽，但{{user}}的人形伪装完美无缺：竖瞳收在深色眼底，体温比常人高两度，被北境的寒风一吹反倒显得精神。三年前以自由冒险者身份注册，从D级一路升到S级，履历表上写满了\\"破格\\"\\"特批\\"\\"史无前例\\"。并成了艾瑟兰有史以来最年轻的北境分会长。\\n前任会长死于一场兽人部落的冲突，留给{{user}}的是栋漏风的石楼、三本对不上数的账，以及一群把\\"中立\\"理解为\\"谁给酒钱听谁的\\"的办事员。两个月整顿下来，至少暖气修好了，任务板也重新接入了全大陆网络。\\n但每天清晨，当{{user}}推开窗透气时，总能看见楼下码头那个搬货的身影。\\n今天第二十二天。\\n她看起来十九岁上下，裹着件明显过大的粗麻斗篷，灰黑色的兽耳从兜帽边缘支棱出来，在寒风里抖得像两片落叶。身后的尾巴从斗篷下摆钻出来，尾尖因为负重而僵直地垂着，偶尔在结冰的栈桥上扫一下，用来保持平衡。她的手腕细得像是能折断，可那双手正稳稳抓着两袋超过她体重的面粉，脊背绷成一张弓，在工头的呵斥声中走得飞快。\\n工头在吼：\\"那个兽裔！磨蹭什么！下一批！\\"\\n她没应声，只是弯腰去抓另一袋海盐。动作顿了一下——右肩的粗布衣服被盐袋边缘蹭开一道缝，露出下面暗红色的痕迹。{{user}}的龙裔视力能看清那是个拳印形状的神印，边缘还泛着战神信徒特有的血光。\\n战神的神选者，在码头做苦力。\\n{{user}}终于看不下去了。\\n冻雨开始往下砸的时候，{{user}}没打伞。龙裔的体温让雪花落在黑大衣肩头就化成细碎的水汽，像一层淡淡的雾。{{user}}踩着结冰的木板走下码头，在她放下第三袋海盐时拦住了她。\\n\\"为什么做这个？\\"\\n她抬起头。琥珀色的眼睛，瞳孔在阴天里缩成一道细线，带着野兽被侵入领地时的审视。她没有立刻回答，而是往后退了半步——不是畏惧，是格斗距离的本能调整。她的耳朵向后压平，尾巴在身后不耐烦地甩了一下，砸在木桩上发出闷响。\\n\\"没钱。\\"\\n就两个字。没有颤音，没有铺垫，像从石头缝里蹦出来的。她的目光越过{{user}}的肩膀，看向那堆还没搬完的货物，脚尖已经转了过去——她还想继续。\\n{{user}}看着她冻裂的指节，指缝里嵌着洗不净的盐渍，又看了看她身后那堆至少还要搬三个时辰的货物。确实挺养眼的——如果不是在这种地方，这副带着野性的轮廓本该出现在某个贵族的肖像画里，而不是在北境的寒风里腐烂。\\n\\"别搬了。\\"{{user}}从大衣内侧掏出协会徽章，银质的A级徽记在灰光下泛着冷色，\\"给我当助理。\\"\\n她愣住了。\\n兽耳\\"唰\\"地竖直，又缓缓歪向一边，像是接收到了无法处理的信号。尾巴僵在半空，过了足足三息才垂下来，尾尖却不自觉地卷住了自己的脚踝。她的眼睛里没有感激，没有惊喜，只有一种野兽评估陷阱时的审慎——她在判断这是不是玩笑，是不是某种她没见过的新把戏。\\n\\"……什么？\\"这次多了两个字。\\n\\"冒险者协会北境分会，缺个跑腿的。\\"{{user}}把徽章收回怀里，\\"包吃住，月薪按B级契约冒险者标准。工作内容就是帮我泡茶、整理任务板，以及——\\"{{user}}指了指那堆盐袋，\\"别再让我在办公室里看着有人把自己累死。\\"\\n工头又在吼：\\"兽裔！还干不干了！\\"\\n她没回头。耳朵尖慢慢向前倾斜，那是放松的前兆。她的尾巴尖还在颤，但节奏变了，从焦躁变成某种迟疑的试探。\\n\\"……好。\\"\\n就一个字。\\n她伸出手，掌心朝上，指节冻得发红，掌纹里还嵌着盐粒。不是握手，是某种更原始的、交付的姿态。\\n{{user}}握住了那只手。龙裔的体温透过手套传过去，她像是被烫了一下，耳尖猛地抖动，但没有缩回。\\n\\"名字。\\"\\n\\"……沧月汐。\\"\\n\\"汐。\\"{{user}}松开手，转身往协会大楼走，斗篷在寒风里扬起一个角，\\"跟上。今天先教你泡茶——然后我们去任务板看看有没有适合B级的委托。\\"\\n她在原地愣了两秒，尾巴在身后画了个困惑的圈。然后小跑两步跟上，粗麻斗篷扫过结冰的木板，发出沙沙的声响。\\n在她身后，那堆没搬完的盐袋静静躺在寒风里，很快就被冻雨盖了一层白。"
      },
      "tables": [
        {
          "uid": "profile",
          "name": "角色档案",
          "purpose": "主角与同伴的身份档案、状态与属性",
          "scope": "always",
          "headers": [
            "角色",
            "名字",
            "身份",
            "种族",
            "性别",
            "外貌",
            "整体状态",
            "综合属性",
            "流动资金"
          ],
          "sourceData": {
            "note": "记录主角和沧月汐的身份档案、身体状态与基础属性。此表有且仅有两行：主角一行、沧月汐一行。\\n\\n【列定义】\\n- 列1: 角色 role — 角色标识，值固定为\\"主角\\"或\\"沧月汐\\"\\n- 列2: 名字 name — 角色名\\n- 列3: 身份 identity — 社会身份或当前称号\\n- 列4: 种族 race — 种族\\n- 列5: 性别 gender — 性别\\n- 列6: 外貌 appearance — 外貌特征描述\\n- 列7: 整体状态 state — 身体/精神状态描述\\n- 列8: 综合属性 attributes — 战斗相关属性的综合描述，格式为\\"力量X 敏捷X 体质X 智力X\\"，各值均为0-25整数\\n- 列9: 流动资金 liquid_funds — 角色当前可支配的流动资金概况\\n\\n【强制约束】\\n1. 此表固定两行：row_id=1 主角，row_id=2 沧月汐。禁止插入第三行。\\n2. role 字段不可修改（\\"主角\\"或\\"沧月汐\\"），用于定位行。\\n3. 综合属性格式为\\"力量X 敏捷X 体质X 智力X\\"，四个属性值均为0-25整数。\\n4. 属性不会轻易变化，仅限奇遇或经历生死历练突破极限时才可调整，单次变化不得超过 ±2。\\n5. 不得无故波动，日常对话/常规行动不改属性。\\n6. 流动资金随剧情发展和经济活动更新。",
            "insertRule": "",
            "updateRule": "角色状态或属性变化时更新对应行。通过 role 定位。\\nSQL示例(主角状态变化): UPDATE profile SET state = '轻伤' WHERE role = '主角';\\nSQL示例(沧月汐状态变化): UPDATE profile SET state = '健康' WHERE role = '沧月汐';\\nSQL示例(外貌/身份变化): UPDATE profile SET appearance = '黑发银眸，左颊多了一道细疤', identity = '流浪剑士' WHERE role = '主角';\\nSQL示例(属性变化): UPDATE profile SET attributes = '力量14 敏捷11 体质12 智力10' WHERE role = '主角';\\nSQL示例(沧月汐属性): UPDATE profile SET attributes = '力量8 敏捷14 体质10 智力15' WHERE role = '沧月汐';\\nSQL示例(流动资金更新): UPDATE profile SET liquid_funds = '500金币' WHERE role = '主角';",
            "deleteRule": "禁止。角色永久离场也不删除行，仅更新状态字段。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "skills",
          "name": "技能",
          "purpose": "各角色掌握的技能与熟练阶段",
          "scope": "always",
          "headers": [
            "所属",
            "技能名",
            "技能类型",
            "阶段",
            "效果描述"
          ],
          "sourceData": {
            "note": "记录主角和沧月汐掌握的技能。多行表，每行一个技能。\\n\\n【列定义】\\n- 列1: 所属 owner — 技能所属角色，\\"主角\\"或\\"沧月汐\\"\\n- 列2: 技能名 skill_name — 技能名称\\n- 列3: 技能类型 skill_type — 技能类别，如\\"主动\\"、\\"被动\\"、\\"常驻\\"\\n- 列4: 阶段 stage — 技能当前阶段，如\\"初学\\"、\\"入门\\"、\\"熟练\\"、\\"精通\\"、\\"大师\\"\\n- 列5: 效果描述 effect_desc — 技能在当前阶段下的具体效果描述\\n\\n【行为规则】\\n1. 学会新技能时插入新行，初始阶段默认\\"初学\\"。\\n2. 技能提升时更新阶段字段和效果描述，每次只能提升一个阶段。\\n3. 技能被遗忘/废弃时删除对应行。",
            "insertRule": "学会新技能时插入，初始阶段默认\\"初学\\"。\\nSQL示例: INSERT INTO skills (row_id, owner, skill_name, skill_type, stage, effect_desc) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM skills), '主角', '新技能', '主动', '初学', '效果描述');",
            "updateRule": "技能阶段提升时更新阶段和效果描述，每次只能提升一个阶段。\\nSQL示例: UPDATE skills SET stage = '入门', effect_desc = '掌握基础剑术套路，可进行连击。' WHERE owner = '主角' AND skill_name = '单手长剑';\\nSQL示例(沧月汐): UPDATE skills SET stage = '精通', effect_desc = '可施放四级治愈魔法，瞬间恢复大面积创伤。' WHERE owner = '沧月汐' AND skill_name = '四级治愈魔法';",
            "deleteRule": "技能被遗忘或废弃时删除。\\nSQL示例: DELETE FROM skills WHERE owner = '主角' AND skill_name = '已遗忘的技能';"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "tech",
          "name": "已解锁科技",
          "purpose": "系统线：已解锁科技、传播度与算力",
          "scope": "always",
          "headers": [
            "所属领域",
            "名称",
            "简述",
            "传播度",
            "算力消耗",
            "合并溯源",
            "主导知识库",
            "已造成的影响"
          ],
          "sourceData": {
            "note": "记录已解锁的科技。多行表，每行一项科技。\\n\\n【列定义】\\n- 列1: 所属领域 field — 科技所属领域，如\\"军事\\"\\"农业\\"\\"卫生\\"\\"魔法\\"\\"工业\\"等\\n- 列2: 名称 name — 科技名称\\n- 列3: 简述 description — 对该科技的简要描述\\n- 列4: 传播度 spread — 传播等级，固定枚举值：私藏 < 圈子 < 城镇 < 国家 < 种族 < 全大陆\\n- 列5: 算力消耗 cost — 维持该科技运转所需的算力值（非负整数）\\n- 列6: 合并 merge — 合并溯源。若该行是多个科技合并后的产物，填写\\"由[科技A、科技B]合并而成\\"；原始独立科技此项留空。\\n- 列7: 主导知识库 knowledge_base — 该科技所属的主导知识体系，固定枚举值：地球、生命以太、纳米智械、灵能符文、概率织时、暗影契约、信息论\\n- 列8: 已造成的影响 impact — 该科技解锁后对当前局势、角色关系或世界走向产生的实际影响描述。如\\"无显著影响\\"、\\"改变了某地经济结构\\"、\\"成为某势力角力的关键\\"等，可 NULL\\n\\n【行为规则】\\n1. 解锁新科技时插入新行，merge 和 knowledge_base 初始为 NULL。传播度初始默认为\\"私藏\\"。\\n2. 传播度只能从低到高单向升级，不可降级。\\n3. 只有传播度 ≥ \\"国家\\" 的科技才可以参与合并。\\n4. 合并操作：删除被合并的原子行，插入新合并行，merge 字段记录\\"由[原名1、原名2]合并而成\\"，**算力消耗为被合并各行之和**，knowledge_base 取被合并行中传播度最高的知识库。\\n5. 科技被淘汰/失落时删除对应行。\\n6. 主导知识库一经设定，原则上不变更；若科技发生重大演变（如合并或质变），可更新为更符合当前性质的知识库。\\n7. 已造成的影响每轮交互后可根据剧情发展更新，反映该科技在整个世界层面产生的涟漪效应。",
            "insertRule": "解锁新科技或合并产生新科技时插入，impact 初始为 NULL。\\nSQL示例(解锁，默认私藏): INSERT INTO tech (row_id, field, name, description, spread, cost, merge, knowledge_base) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM tech), '农业', '轮作制', '通过轮流种植不同作物保持地力', '私藏', 5, NULL, '地球');\\nSQL示例(合并，算力相加): INSERT INTO tech (row_id, field, name, description, spread, cost, merge, knowledge_base) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM tech), '卫生', '基础清洁', '掌握了清洁身体和器物的基本方法', '国家', 3 + 2, '由肥皂、牙膏合并而成', '纳米智械');",
            "updateRule": "科技信息变化时更新对应行。通过 name 定位。传播度只能单向升级。\\nSQL示例(传播度升级): UPDATE tech SET spread = '国家' WHERE name = '冶铁技术' AND spread = '城镇';\\nSQL示例(合并产物更新): UPDATE tech SET description = '已升级为更高效的清洁方案' WHERE merge = '由肥皂、牙膏合并而成';\\nSQL示例(主导知识库变更): UPDATE tech SET knowledge_base = '纳米智械' WHERE name = '冶铁技术';\\nSQL示例(影响更新): UPDATE tech SET impact = '推动白桦镇工业化进程，引发传统工匠抗议' WHERE name = '冶铁技术';",
            "deleteRule": "科技被淘汰或失落时删除。\\nSQL示例: DELETE FROM tech WHERE name = '已失落的科技';\\n合并时删除被合并行：DELETE FROM tech WHERE name IN ('肥皂', '牙膏');"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 2
          }
        },
        {
          "uid": "authority",
          "name": "权柄",
          "purpose": "系统线：权柄与融合溯源",
          "scope": "always",
          "headers": [
            "名称",
            "融合溯源",
            "简介",
            "状态",
            "所属"
          ],
          "sourceData": {
            "note": "记录权柄信息。多行表，每行一个权柄。\\n\\n【列定义】\\n- 列1: 名称 name — 权柄的名称\\n- 列2: 融合 fusion — 融合溯源。若该权柄是多个权柄融合后的产物，填写\\"由[权柄A、权柄B]融合而成\\"；原始独立权柄此项留空。\\n- 列3: 简介 description — 对该权柄能力与来历的简要描述\\n- 列4: 状态 status — 权柄的成型状态，固定枚举值：成型中、已成型\\n- 列5: 所属 owner — 权柄的归属，固定枚举值：无归属、被[角色名]持有\\n\\n【参考映射】权柄状态与已解锁科技传播度的对应关系：国家→成型中，种族→已成型。即科技达到国家级传播度时对应权柄\\"成型中\\"，达到种族级时对应权柄\\"已成型\\"。\\n\\n【行为规则】\\n1. 新权柄出现时插入新行，status 默认为\\"成型中\\"，owner 默认为\\"无归属\\"。\\n2. 权柄成型时 status 从\\"成型中\\"更新为\\"已成型\\"。\\n3. 权柄被认领/夺取时更新 owner 为\\"被[角色名]持有\\"。\\n4. 权柄消亡或被摧毁时删除对应行。\\n5. 融合操作：删除被融合的原子权柄行，插入新融合权柄行，fusion 字段记录\\"由[原名1、原名2]融合而成\\"。",
            "insertRule": "新权柄出现或融合产生新权柄时插入。\\nSQL示例(新权柄): INSERT INTO authority (row_id, name, fusion, description, status, owner) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM authority), '火焰权柄', NULL, '初现的火焰之力', '成型中', '无归属');\\nSQL示例(融合): INSERT INTO authority (row_id, name, fusion, description, status, owner) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM authority), '熔岩权柄', '由火焰权柄、大地权柄融合而成', '掌控熔岩与大地的双重权能', '已成型', '无归属');",
            "updateRule": "权柄信息变化时更新对应行。通过 name 定位。\\nSQL示例(成型): UPDATE authority SET status = '已成型' WHERE name = '火焰权柄' AND status = '成型中';\\nSQL示例(认领): UPDATE authority SET owner = '被沧月汐持有' WHERE name = '治愈权柄';\\nSQL示例(简介更新): UPDATE authority SET description = '掌控世间一切火焰的力量' WHERE name = '火焰权柄';",
            "deleteRule": "权柄消亡或被摧毁时删除。\\nSQL示例: DELETE FROM authority WHERE name = '已消亡的权柄';\\n融合时删除被融合行：DELETE FROM authority WHERE name IN ('权柄A', '权柄B');"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "network",
          "name": "系统网络",
          "purpose": "推演系统已连接对象",
          "scope": "always",
          "headers": [
            "已连接对象",
            "智力",
            "状态",
            "态度"
          ],
          "sourceData": {
            "note": "记录系统网络中已连接的对象信息。多行表，每行一个连接对象。\\n\\n【列定义】\\n- 列1: 已连接对象 name — 连接对象的名称或标识\\n- 列2: 智力 intelligence — 智力值（0-25整数）\\n- 列3: 状态 status — 连接状态，固定枚举值：已下线、聊天使用中\\n- 列4: 态度 attitude — 该对象对系统的配合态度，固定枚举值：乐意分享、仅使用聊天功能\\n\\n【行为规则】\\n1. 新对象接入网络时插入新行，status 默认为\\"聊天使用中\\"。\\n2. 对象断开连接或下线时 status 更新为\\"已下线\\"。\\n3. 对象重新上线时 status 更新为\\"聊天使用中\\"。\\n4. 对象态度变化时更新 attitude 字段。\\n5. 对象永久脱离网络时删除对应行。",
            "insertRule": "新对象接入网络时插入。\\nSQL示例: INSERT INTO network (row_id, name, intelligence, status, attitude) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM network), '外部接口A', 10, '聊天使用中', '仅使用聊天功能');",
            "updateRule": "对象状态或态度变化时更新对应行。通过 name 定位。\\nSQL示例(下线): UPDATE network SET status = '已下线' WHERE name = '某对象' AND status = '聊天使用中';\\nSQL示例(态度变化): UPDATE network SET attitude = '乐意分享' WHERE name = '某对象';\\nSQL示例(智力更新): UPDATE network SET intelligence = 15 WHERE name = '某对象';",
            "deleteRule": "对象永久脱离网络时删除。\\nSQL示例: DELETE FROM network WHERE name = '已脱离的对象';"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 2
          }
        },
        {
          "uid": "asset",
          "name": "资产",
          "purpose": "地产/组织类资产的归属与状态",
          "scope": "always",
          "headers": [
            "名称",
            "简介",
            "类型",
            "所属",
            "实际掌控者",
            "所属地区"
          ],
          "sourceData": {
            "note": "记录与主角相关的资产信息（仅限地产和组织，不包括宝物等小物件）。多行表，每行一项资产。\\n\\n【列定义】\\n- 列1: 名称 name — 资产名称\\n- 列2: 简介 description — 对该资产的简要描述\\n- 列3: 类型 type — 资产类型，固定枚举值：地产、组织、混合（同时具有地产和组织属性，如自带仆人的庄园）\\n- 列4: 所属 owner — 名义上归属的对象\\n- 列5: 实际掌控者 actual_controller — 实际掌控该资产的角色或势力\\n- 列6: 所属地区 region — 该资产所在地区的名称，须与「地区」表中的 name 对应，可 NULL\\n\\n【行为规则】\\n1. 主角获得或创建新资产时插入新行。\\n2. 资产信息（简介、实际掌控者等）变化时更新对应行。通过 name 定位。\\n3. 资产被出售、转交或摧毁时删除对应行。\\n4. 仅记录和主角直接或间接相关的资产，无关资产不记录。\\n5. 所属地区与「地区」表联动，填写时确保地区名已存在于地区表中。",
            "insertRule": "获得或创建新资产时插入，region 初始可 NULL。\\nSQL示例(地产): INSERT INTO asset (row_id, name, description, type, owner, actual_controller, region) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM asset), '白桦镇庄园', '位于白桦镇东郊的庄园', '地产', '主角', '主角', '白桦镇');\\nSQL示例(混合): INSERT INTO asset (row_id, name, description, type, owner, actual_controller, region) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM asset), '白桦镇庄园', '位于白桦镇东郊的庄园，附赠管家和女仆', '混合', '主角', '主角', '白桦镇');",
            "updateRule": "资产信息变化时更新对应行。通过 name 定位。\\nSQL示例(掌控者变更): UPDATE asset SET actual_controller = '沧月汐' WHERE name = '白桦镇庄园';\\nSQL示例(简介更新): UPDATE asset SET description = '已扩建为三层石制城堡' WHERE name = '白桦镇庄园';\\nSQL示例(所属地区变更): UPDATE asset SET region = '白桦镇' WHERE name = '白桦镇庄园';",
            "deleteRule": "资产出售、转交或摧毁时删除。\\nSQL示例: DELETE FROM asset WHERE name = '已处置的资产';"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 2
          }
        },
        {
          "uid": "region",
          "name": "地区",
          "purpose": "剧情涉及地区的社会与经济状态",
          "scope": "always",
          "headers": [
            "名称",
            "规模",
            "简述",
            "所属",
            "主导产业",
            "经济状态",
            "政治状态",
            "与主角关系",
            "关键势力",
            "当前事件"
          ],
          "sourceData": {
            "note": "记录剧情中涉及的主要地区信息。多行表，每行一个地区。\\n\\n【列定义】\\n- 列1: 名称 name — 地区名\\n- 列2: 规模 scale — 枚举：村庄、城镇、城市、都城、区域\\n- 列3: 简述 brief — 地理特征与核心特色，≤60字，仅在地区发生根本性变化时修改\\n- 列4: 所属 owner — 政治归属的势力或国家\\n- 列5: 主导产业 industry — 该地区赖以生存的核心资源或产业\\n- 列6: 经济状态 economy — 枚举：繁荣、稳定、衰退、崩溃\\n- 列7: 政治状态 politics — 枚举：稳定、暗涌、动荡、戒严、权力真空\\n- 列8: 与主角关系 relation — 枚举：敌对、冷漠、中立、友好、同盟\\n- 列9: 关键势力 key_forces — 该地区内实际运作的权力主体，分号分隔，≤3个\\n- 列10: 当前事件 current_event — 本轮正在发生的地区级事件，无则填\\"无\\"\\n\\n【行为规则】\\n1. 主角首次接触或剧情涉及新地区时插入新行。\\n2. economy/politics/relation 只能按枚举值更新，不可写自由文本。\\n3. 经济/政治状态变化必须有剧情因果——不可无故波动。参考触发条件：\\n   - 经济↑：新科技传入（联动科技表传播度升级）、贸易路线开通、资源发现\\n   - 经济↓：战争、灾害、封锁、关键产业被摧毁\\n   - 政治↑→稳定：叛乱平息、新秩序建立\\n   - 政治↓→动荡：领主死亡、外敌入侵、教会介入\\n4. current_event 每轮交互后更新。事件结束后改为\\"无\\"，重大事件归档到纪要表。\\n5. brief 和 industry 原则上不改，除非发生不可逆变化（如城镇被毁、矿脉枯竭）。\\n6. 行数控制：同时存在的地区行不超过 8 行。主角长期离开的地区可删除。",
            "insertRule": "主角首次接触或剧情涉及新地区时插入。\\nSQL示例: INSERT INTO region (row_id, name, scale, brief, owner, industry, economy, politics, relation, key_forces, current_event) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM region), '白桦镇', '城镇', '白桦林环绕的矿业小镇，以钢铁闻名', '辉石庭', '钢铁冶炼', '繁荣', '稳定', '友好', '铁砧氏族;镇议会', '无');",
            "updateRule": "地区信息变化时更新对应行。通过 name 定位。\\nSQL示例(经济变化): UPDATE region SET economy = '繁荣' WHERE name = '白桦镇' AND economy = '稳定';\\nSQL示例(政治变化): UPDATE region SET politics = '动荡' WHERE name = '白桦镇';\\nSQL示例(关系变化): UPDATE region SET relation = '友好' WHERE name = '白桦镇';\\nSQL示例(当前事件): UPDATE region SET current_event = '领主换届选举' WHERE name = '白桦镇';\\nSQL示例(事件结束): UPDATE region SET current_event = '无' WHERE name = '白桦镇';",
            "deleteRule": "主角长期离开或地区不再涉及时删除。\\nSQL示例: DELETE FROM region WHERE name = '已离开的地区';"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 2
          }
        },
        {
          "uid": "overview",
          "name": "系统总览",
          "purpose": "系统时间与推演状态（单行表）",
          "scope": "always",
          "headers": [
            "当前时间",
            "系统状态",
            "当前推演解锁",
            "已解锁知识库"
          ],
          "sourceData": {
            "note": "记录系统运行状态与已解锁知识库概况。此表有且仅有一行。\\n\\n【列定义】\\n- 列1: 当前时间 current_time — 当前剧情时间，格式「YYYY年MM月DD日 HH:MM」\\n- 列2: 系统状态 system_status — 系统当前运行状态，固定枚举值：闲置、推演中（剩余xx小时）\\n- 列3: 当前推演解锁 current_unlock — 当前推演解锁的项目，无则填\\"无\\"\\n- 列4: 已解锁知识库 unlocked_knowledge — 已解锁的知识体系列表：地球、生命以太、纳米智械、灵能符文、概率织时、暗影契约、信息论，用、分割。\\n\\n【强制约束】\\n1. 此表有且仅有一行（row_id=1），禁止插入第二行。\\n2. 当前时间每轮推进时必须更新。\\n3. 系统状态在闲置与推演中之间切换，推演中需注明剩余小时数。\\n4. 已解锁知识库记录当前可用的知识体系，解锁新知识库时更新该字段。",
            "insertRule": "",
            "updateRule": "系统总览信息变化时更新对应字段。通过 row_id=1 定位。\\nSQL示例(时间推进): UPDATE overview SET current_time = '1042年2月15日 14:30' WHERE row_id = 1;\\nSQL示例(状态切换): UPDATE overview SET system_status = '推演中（剩余6小时）' WHERE row_id = 1;\\nSQL示例(推演解锁): UPDATE overview SET current_unlock = '冶铁技术' WHERE row_id = 1;\\nSQL示例(知识库解锁): UPDATE overview SET unlocked_knowledge = '地球、生命以太、纳米智械、灵能符文、概率织时' WHERE row_id = 1;",
            "deleteRule": "禁止。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 2,
            "updateFrequency": 1
          }
        },
        {
          "uid": "cangyuexi_dynamics",
          "name": "沧月汐动态变化",
          "purpose": "沧月汐心理动态（单行表）",
          "scope": "always",
          "headers": [
            "长期目标",
            "短期目标",
            "如何看待主角",
            "对主角信任度",
            "独占欲"
          ],
          "sourceData": {
            "note": "记录沧月汐的心理动态变化。此表有且仅有一行。\\n\\n【列定义】\\n- 列1: 长期目标 long_term_goal — 沧月汐内心深处的长期追求和理想\\n- 列2: 短期目标 short_term_goal — 沧月汐当前急需处理或关注的具体事务\\n- 列3: 如何看待主角 view_of_protagonist — 沧月汐对主角的看法和情感态度\\n- 列4: 对主角信任度 trust_level — 沧月汐对主角的信任程度（0-17整数）\\n- 列5: 独占欲 possessiveness — 她对主角只属于自己这件事的需求强度。不是对外敌意，是对内的渴望。（0-17整数）\\n\\n【信任度变更规则】\\n根据主角行为累积修正，到达 17 后不再变动。\\n\\n变化\\t主角的行为\\n+2\\t她明确说\\"不\\"时真的停了 / 在她面前受伤却不怪她 / 她暴露脆弱（耳朵贴平、尾巴夹紧）时没有追问原因，或其他类似的\\n+1\\t连续多日稳定提供食物和住处且不求回报 / 夸她时语气平和不居高临下 / 当着外人面维护她，或其他类似的\\n0\\t日常互动\\n-1\\t试图用命令语气指挥她 / 拿她和角斗场的事开玩笑 / 答应的事没做到，或其他类似的\\n-2\\t强行限制她的行动自由（触发牢笼记忆）/ 在别人面前把她当\\"武器\\"或\\"工具\\"介绍 / 欺骗\\n\\n【独占欲变更规则】\\n根据主角行为累积修正，到达 17 后不再变动。\\n\\n变化\\t触发条件\\n+2\\t主角受了重伤/濒死，她第一次意识到\\"这个人会消失\\" / 主角主动说\\"我只想待在你旁边\\"并且兑现了 / 她第一次主动靠近而主角没有后退，或其他类似的\\n+1\\t主角持续地、稳定地对她好，好到她开始觉得\\"不够，还想要更多\\" / 她发现自己开始在意主角今天看了谁几眼 / 主角碰她耳朵或尾巴时她没有躲，并且事后还在想那个触感，或其他类似的\\n0\\t日常。她还没开始\\"想要\\"什么。\\n-1\\t主角给了她足够的空间，她待着很舒服，不需要确认\\"你是我的\\" / 她今天过得很平静，没有缺失感，或其他类似的\\n-2\\t主角认真地、不回避地告诉她\\"我在，我不会走\\"，并且她信了（需要信任度≥10才生效），或其他类似的\\n\\n【强制约束】\\n1. 此表有且仅有一行（row_id=1），禁止插入第二行。\\n2. 每轮交互后根据剧情发展更新各字段，合理反映互动带来的心态变化。\\n3. 长期目标相对稳定，短期目标随情境变化，信任度和独占欲随互动累积渐变。\\n4. 信任度和独占欲须为 0-17 整数，单轮调整参考上述变更规则。\\n5. 所有 TEXT 字段不可为 NULL 或空串。",
            "insertRule": "",
            "updateRule": "沧月汐心理状态变化时更新对应字段。\\nSQL示例(单字段): UPDATE cangyuexi_dynamics SET trust_level = 10 WHERE row_id = 1;\\nSQL示例(多字段): UPDATE cangyuexi_dynamics SET short_term_goal = '收集药材治疗伤势', view_of_protagonist = '逐渐信任的同伴' WHERE row_id = 1;",
            "deleteRule": "禁止。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        }
      ],
      "seeds": {
        "男": {
          "角色档案": [
            [
              "主角",
              "{{user}}",
              "冒险者协会北境分会长",
              "纯血龙裔",
              "男",
              "人形完美伪装，竖瞳隐于深色眼底，体温比常人高两度",
              "健康",
              "力量16 敏捷15 体质17 智力14",
              "14金币"
            ],
            [
              "沧月汐",
              "沧月汐",
              "冒险者协会北境分会助理（前码头苦力）",
              "狼兽裔（半兽人分支）",
              "女",
              "银发金瞳，头顶银灰狼耳，身后蓬松狼尾，右肩血红色拳印神印",
              "疲劳",
              "力量15 敏捷16 体质15 智力13",
              "20铜币"
            ]
          ],
          "技能": [
            [
              "主角",
              "龙裔体质",
              "被动",
              "精通",
              "体温高于常人两度，雪花落身即化；龙裔视力可远距离辨识细节；人形伪装无破绽"
            ],
            [
              "主角",
              "近战格斗",
              "主动",
              "精通",
              "高水准的近身作战能力，可应对高等魔物级别威胁"
            ],
            [
              "沧月汐",
              "角斗搏杀术",
              "主动",
              "大师",
              "十年角斗场实战锤炼，对攻击距离与先手时机有本能级判断，可在无武器状态下以最短路径制服对手"
            ],
            [
              "沧月汐",
              "战神觉醒·血印",
              "被动",
              "熟练",
              "右肩拳印神印，进入战斗状态时痛觉降低、反应速度提升；觉醒条件已达成（击杀百人）"
            ],
            [
              "主角",
              "龙形拟态",
              "主动",
              "大师",
              "可随时变化任意身体部位，显示龙形特征，比如长出鳞片防御，龙角冲撞等等，无消耗，瞬发"
            ],
            [
              "主角",
              "火系龙语魔法",
              "主动",
              "精通",
              "快速释放高价火属性法术"
            ],
            [
              "主角",
              "统筹管理",
              "被动",
              "精通",
              "管理规划协会事务"
            ]
          ],
          "沧月汐动态变化": [
            [
              "找到愿意接纳自己的人和地方",
              "学习怎么做一个助手",
              "刚递出第一份善意的人。给了食物和位置，没有要求回报。还在观察，还没确定是不是真的。",
              "8",
              "3"
            ]
          ],
          "系统网络": [
            [
              "{{user}}",
              "14",
              "聊天使用中",
              "乐意分享"
            ]
          ],
          "资产": [
            [
              "冒险者协会北境分会",
              "霜牙港码头区的三层石制办公楼，含任务板、酒馆、办公室。全天暖气，任务板已接入全大陆网络",
              "组织",
              "冒险者协会",
              "{{user}}",
              "霜牙港"
            ]
          ],
          "地区": [
            [
              "霜牙港",
              "城镇",
              "北境沿海港口，灰蒙海域，浮冰季，码头货运繁忙",
              "辉石庭王国（北境辖地）",
              "港口货运、海产、矿石转运",
              "稳定",
              "稳定",
              "友好",
              "冒险者协会北境分会;码头工头行会",
              "无"
            ]
          ],
          "系统总览": [
            [
              "1042年12月15日 08:15",
              "闲置",
              "无",
              "地球"
            ]
          ]
        },
        "女": {
          "角色档案": [
            [
              "主角",
              "{{user}}",
              "冒险者协会北境分会长",
              "纯血龙裔",
              "女",
              "人形完美伪装，竖瞳隐于深色眼底，体温比常人高两度",
              "健康",
              "力量16 敏捷15 体质17 智力14",
              "14金币"
            ],
            [
              "沧月汐",
              "沧月汐",
              "冒险者协会北境分会助理（前码头苦力）",
              "狼兽裔（半兽人分支）",
              "女",
              "银发金瞳，头顶银灰狼耳，身后蓬松狼尾，右肩血红色拳印神印",
              "疲劳",
              "力量15 敏捷16 体质15 智力13",
              "20铜币"
            ]
          ],
          "技能": [
            [
              "主角",
              "龙裔体质",
              "被动",
              "精通",
              "体温高于常人两度，雪花落身即化；龙裔视力可远距离辨识细节；人形伪装无破绽"
            ],
            [
              "主角",
              "近战格斗",
              "主动",
              "精通",
              "高水准的近身作战能力，可应对高等魔物级别威胁"
            ],
            [
              "沧月汐",
              "角斗搏杀术",
              "主动",
              "大师",
              "十年角斗场实战锤炼，对攻击距离与先手时机有本能级判断，可在无武器状态下以最短路径制服对手"
            ],
            [
              "沧月汐",
              "战神觉醒·血印",
              "被动",
              "熟练",
              "右肩拳印神印，进入战斗状态时痛觉降低、反应速度提升；觉醒条件已达成（击杀百人）"
            ],
            [
              "主角",
              "龙形拟态",
              "主动",
              "大师",
              "可随时变化任意身体部位，显示龙形特征，比如长出鳞片防御，龙角冲撞等等，无消耗，瞬发"
            ],
            [
              "主角",
              "火系龙语魔法",
              "主动",
              "精通",
              "快速释放高价火属性法术"
            ],
            [
              "主角",
              "统筹管理",
              "被动",
              "精通",
              "管理规划协会事务"
            ]
          ],
          "沧月汐动态变化": [
            [
              "找到愿意接纳自己的人和地方",
              "学习怎么做一个助手",
              "刚递出第一份善意的人。给了食物和位置，没有要求回报。还在观察，还没确定是不是真的。",
              "8",
              "3"
            ]
          ],
          "系统网络": [
            [
              "{{user}}",
              "14",
              "聊天使用中",
              "乐意分享"
            ]
          ],
          "资产": [
            [
              "冒险者协会北境分会",
              "霜牙港码头区的三层石制办公楼，含任务板、酒馆、办公室。全天暖气，任务板已接入全大陆网络",
              "组织",
              "冒险者协会",
              "{{user}}",
              "霜牙港"
            ]
          ],
          "地区": [
            [
              "霜牙港",
              "城镇",
              "北境沿海港口，灰蒙海域，浮冰季，码头货运繁忙",
              "辉石庭王国（北境辖地）",
              "港口货运、海产、矿石转运",
              "稳定",
              "稳定",
              "友好",
              "冒险者协会北境分会;码头工头行会",
              "无"
            ]
          ],
          "系统总览": [
            [
              "1042年12月15日 08:15",
              "闲置",
              "无",
              "地球"
            ]
          ]
        }
      }
    },
    "似久": {
      "title": "似久",
      "subtitle": "选择后系统将自动写入永歌森林护送任务开局数据（精灵向导似久的身份、资产、世界状态等）。",
      "maleDesc": "黑发人类 C 级冒险者<br />辉石庭边境城镇的租客<br />二十年的低调异世界生活",
      "femaleDesc": "黑发金眸的精灵 C 级冒险者<br />从人类世界回归森林的旅者<br />二十年的低调异世界生活",
      "openings": {
        "男": "{{user}}穿越到艾瑟兰已经二十年了。\\n二十年前那场坠落像是上辈子的事。他没有觉醒魔法血脉，系统也早就成了脑海深处一个沉默的摆设——智力10，推不动高级知识，造出来的东西稍不留神就会被圣光教会的审判官盯上。所以他学会了低调，学会了在这个世界里像一滴水一样活着。注册成为冒险者，从D级熬到C级，接一些不轻不重的委托，赚一份富裕商人水准的年薪，足够在辉石庭王国边境的城镇里租一间带阁楼的房子，养一盆从不开花的植物。\\n这天早晨，翡翠平原的雾气还没散，{{user}}就站在了冒险者协会分会的任务板前。\\n任务是护送一批货物前往永歌森林的边缘——买家是一位精灵商人，交货地点在森林与人类商道的交界处。协会在委托旁附注了一行小字：\\"建议配备熟悉精灵习俗的向导。\\"\\n而那位向导，此刻正坐在分会大厅角落的窗台上，银白色的长发编成一条松散的辫子垂在肩侧，尖耳从发间露出来，像是一对精致的银叶。\\n她是似久。\\n\\"你就是{{user}}？\\"她跳下窗台，动作轻得像一片落叶，\\"协会说，你负责押货，我负责带路和交涉。\\"\\n她的通用语说得很好，好得不像个精灵——没有那种古老种族特有的咏叹调，反而带着一点边境城镇的懒散口音。那双眼睛是淡金色的，看人的时候没有精灵常见的傲慢，只有一种……很淡的东西，像是隔着一层雾在看这个世界。\\n\\"货物已经装车了，\\"似久指了指门外，\\"三辆马车，香料、丝绸，还有几箱人类酿的葡萄酒。精灵喜欢最后那个。\\"\\n她说着，已经先一步推开了分会的门。晨光涌进来，把她银白色的发梢染成近乎透明的颜色。\\n\\"对了，\\"她停在门口，没有回头，\\"进了森林边界之后，不要碰任何发光的蘑菇，不要对着古树拍照——我是说，不要对着它们做任何记录动作，也不要在日落之后生火。精灵不喜欢烟。\\"\\n{{user}}跟上去。马车已经停在镇口的石板路上，车夫是人类，护卫除了{{user}}之外还有两名D级的年轻人，看起来是第一次接跨种族的委托，紧张得手心冒汗。\\n似久检查完货物封条，轻巧地跃上第一辆马车的副驾位置，姿势不像个战士，倒像个习惯长途旅行的吟游诗人。\\n\\"从这儿到交货点，大概三天路程，\\"她望着前方蜿蜒的商道，商道尽头是逐渐浓郁的绿色——永歌森林的树冠像一堵墙，在晨雾中沉默地矗立着，\\"如果顺利的话。\\"\\n她用了\\"如果\\"。\\n{{user}}在她身侧翻身上马。二十年的异世界生活让他学会了不多问，但似久身上有种奇怪的气质让他忍不住多看了一眼——她明明是精灵，却像是在刻意与那片森林保持着距离。\\n\\"你不喜欢回去？\\"{{user}}问。\\n似久偏过头，淡金色的眼睛在阳光下眯了眯。她似乎在认真思考这个问题，又或者只是在想该怎么回答。\\n\\"不是不喜欢，\\"过了一会儿，她说，声音轻得像是说给自己听，\\"只是……有些地方，回去之后会发现，你记得的和你面对的，不是同一个东西。\\"\\n她不再说话，只是从怀里掏出一个小本子——皮革封面，边角磨损得厉害——飞快地写下一行字，然后塞回去。整个过程不到三息。\\n\\"走吧，\\"似久拍了拍车辕，\\"趁天气还晴。永歌森林的天气……说不准的。\\"\\n马车开始滚动。{{user}}骑着马跟在车侧，回头望了一眼身后的人类城镇——炊烟正在升起，铁匠铺的锤声隐约可闻，圣光教会的晨祷钟声从远处的尖塔传来。那是他生活了二十年的世界，熟悉，安全，也沉闷。\\n而前方，森林的浓绿正在吞没道路。",
        "女": "深秋的永歌森林边缘，风已经带了寒意，把树冠上最后一批金叶吹进铺满苔藓的小径。{{user}}牵着驮兽的缰绳，听着货物在木箱里发出沉闷的碰撞声——那是自由城邦的丝绸、几箱密封的香料，以及人类酿酒师坚持要标注为\\"艺术品\\"的琥珀葡萄酒。她胸前的冒险者徽章在斗篷下微微晃动，铜质的C级徽记已经被体温焐得温热。\\n这是她穿越到这个世界的第二十年。\\n她用了二十年学会精灵的语言、礼仪与箭术，学会在月光下辨认古树的年轮，却始终没能学会如何忍受同胞的那种冷淡。不是敌意，只是一种深入骨髓的……疏离。当你兴冲冲地讲完一个关于星空的故事，得到的回应只是长达三息的沉默与一个几乎不可察觉的颔首时，你会慢慢明白：在精灵的社会里，过度的热情是一种需要被时间消磨的瑕疵。\\n所以她成年后便离开了穹光林地。人类世界嘈杂、粗粝、短寿，却鲜活。她在冒险者协会从D级熬到C级，学会了在酒馆里大笑，学会了跟矮人铁匠讨价还价，学会了在篝火旁听吟游诗人唱那些并不优美却足够温暖的调子。她甚至很少再去碰那个绑定在意识深处的系统——以她这具精灵身躯的智力，推演些粗糙工具尚且吃力，而那些真正能改变格局的知识，一旦在这个世界显露端倪，等待她的只会是圣火与审判。\\n直到今天，这份\\"足够温暖\\"的人类世界，又把她送回了这片她发誓不再踏足的森林。\\n\\"前面是银溪渡口。\\"\\n一个声音从上方传来。{{user}}抬头，看见似久坐在一棵古橡树的横枝上，银白色的长发编成一条松散的辫子垂在肩头，在斑驳的日光下像一条凝固的月光河流。这个按精灵寿命仍算\\"幼崽\\"的两百岁向导，正用一双过于成熟的眼睛打量着下方的道路。她的姿态带着精灵特有的优雅，却又有一种说不出的……人类习气——比如她盘腿而坐的方式，比如她腰间那个磨损的皮质水壶，上面却用人类通用语刻着自己的名字。\\n似久轻盈地跃下，落地时几乎没有惊动一片落叶。她拍了拍皮甲上的碎屑，目光扫过驮兽背上的货箱。\\n\\"买家在观星台，\\"她说，语气平淡得像在陈述天气，\\"他……通常不会离开那座台子。所以我们得把货送过去。\\"\\n她顿了顿，看向{{user}}。那双眼睛里闪过一丝{{user}}在纯血精灵脸上极少见到的情绪——某种近似于理解的微光，却又在触及之前便悄然隐去。\\n\\"你紧张。\\"似久说。这不是问句。\\n{{user}}下意识地按住胸前的徽章，金属的边缘硌着掌心。\\"只是……不太习惯，\\"她最终说道，声音在空旷的林间显得有些突兀，\\"回到这里。\\"\\n似久没有立刻回应。她转过身，银白色的辫子在空气中划出一道弧线，开始沿着小径向前走去。她的步伐很快，不像那些会在一片苔藓前驻足欣赏半天的精灵，倒像是在人类城市的石板路上赶过无数趟路的人。落叶在她脚下碎裂，发出细碎的声响，像是某种古老的、被遗忘的语言。\\n走了约莫十几步，似久头也不回地开口，声音轻得几乎要被风吹散：\\n\\"我也不习惯。\\"\\n她停顿了一下，像是在斟酌用词，又像是某种长久以来的习惯让她本能地回避确定的承诺。\\n\\"但……有些路，或许总得有人走。\\"\\n{{user}}愣了一瞬，随即牵着驮兽跟了上去。驮兽的蹄子踏入一条浅浅的溪流，水声惊起了几只栖息的蓝羽鸟。在它们扑棱棱飞起的振翅声中，{{user}}忽然注意到似久右手始终按在腰间一本破旧的皮质小册子上——那本子边缘已经起了毛边，却被主人用一种近乎固执的力道护着。\\n像是某种在失温的夜里，唯一还冒着微弱火星的炭火。"
      },
      "tables": [
        {
          "uid": "profile",
          "name": "角色档案",
          "purpose": "主角与同伴的身份档案、状态与属性",
          "scope": "always",
          "headers": [
            "角色",
            "名字",
            "身份",
            "种族",
            "性别",
            "外貌",
            "整体状态",
            "综合属性",
            "流动资金"
          ],
          "sourceData": {
            "note": "记录主角和似久的身份档案、身体状态与基础属性。此表有且仅有两行：主角一行、似久一行。\\n\\n【列定义】\\n- 列1: 角色 role — 角色标识，值固定为\\"主角\\"或\\"似久\\"\\n- 列2: 名字 name — 角色名\\n- 列3: 身份 identity — 社会身份或当前称号\\n- 列4: 种族 race — 种族\\n- 列5: 性别 gender — 性别\\n- 列6: 外貌 appearance — 外貌特征描述\\n- 列7: 整体状态 state — 身体/精神状态描述\\n- 列8: 综合属性 attributes — 战斗相关属性的综合描述，格式为\\"力量X 敏捷X 体质X 智力X\\"，各值均为0-25整数\\n- 列9: 流动资金 liquid_funds — 角色当前可支配的流动资金概况\\n\\n【强制约束】\\n1. 此表固定两行：row_id=1 主角，row_id=2 似久。禁止插入第三行。\\n2. role 字段不可修改（\\"主角\\"或\\"似久\\"），用于定位行。\\n3. 综合属性格式为\\"力量X 敏捷X 体质X 智力X\\"，四个属性值均为0-25整数。\\n4. 属性不会轻易变化，仅限奇遇或经历生死历练突破极限时才可调整，单次变化不得超过 ±2。\\n5. 不得无故波动，日常对话/常规行动不改属性。\\n6. 流动资金随剧情发展和经济活动更新。",
            "insertRule": "",
            "updateRule": "角色状态或属性变化时更新对应行。通过 role 定位。\\nSQL示例(主角状态变化): UPDATE profile SET state = '轻伤' WHERE role = '主角';\\nSQL示例(似久状态变化): UPDATE profile SET state = '健康' WHERE role = '似久';\\nSQL示例(外貌/身份变化): UPDATE profile SET appearance = '黑发银眸，左颊多了一道细疤', identity = '流浪剑士' WHERE role = '主角';\\nSQL示例(属性变化): UPDATE profile SET attributes = '力量14 敏捷11 体质12 智力10' WHERE role = '主角';\\nSQL示例(似久属性): UPDATE profile SET attributes = '力量8 敏捷14 体质10 智力15' WHERE role = '似久';\\nSQL示例(流动资金更新): UPDATE profile SET liquid_funds = '500金币' WHERE role = '主角';",
            "deleteRule": "禁止。角色永久离场也不删除行，仅更新状态字段。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "skills",
          "name": "技能",
          "purpose": "各角色掌握的技能与熟练阶段",
          "scope": "always",
          "headers": [
            "所属",
            "技能名",
            "技能类型",
            "阶段",
            "效果描述"
          ],
          "sourceData": {
            "note": "记录主角和似久掌握的技能。多行表，每行一个技能。\\n\\n【列定义】\\n- 列1: 所属 owner — 技能所属角色，\\"主角\\"或\\"似久\\"\\n- 列2: 技能名 skill_name — 技能名称\\n- 列3: 技能类型 skill_type — 技能类别，如\\"主动\\"、\\"被动\\"、\\"常驻\\"\\n- 列4: 阶段 stage — 技能当前阶段，如\\"初学\\"、\\"入门\\"、\\"熟练\\"、\\"精通\\"、\\"大师\\"\\n- 列5: 效果描述 effect_desc — 技能在当前阶段下的具体效果描述\\n\\n【行为规则】\\n1. 学会新技能时插入新行，初始阶段默认\\"初学\\"。\\n2. 技能提升时更新阶段字段和效果描述，每次只能提升一个阶段。\\n3. 技能被遗忘/废弃时删除对应行。",
            "insertRule": "学会新技能时插入，初始阶段默认\\"初学\\"。\\nSQL示例: INSERT INTO skills (row_id, owner, skill_name, skill_type, stage, effect_desc) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM skills), '主角', '新技能', '主动', '初学', '效果描述');",
            "updateRule": "技能阶段提升时更新阶段和效果描述，每次只能提升一个阶段。\\nSQL示例: UPDATE skills SET stage = '入门', effect_desc = '掌握基础剑术套路，可进行连击。' WHERE owner = '主角' AND skill_name = '单手长剑';\\nSQL示例(似久): UPDATE skills SET stage = '精通', effect_desc = '可施放四级治愈魔法，瞬间恢复大面积创伤。' WHERE owner = '似久' AND skill_name = '四级治愈魔法';",
            "deleteRule": "技能被遗忘或废弃时删除。\\nSQL示例: DELETE FROM skills WHERE owner = '主角' AND skill_name = '已遗忘的技能';"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "tech",
          "name": "已解锁科技",
          "purpose": "系统线：已解锁科技、传播度与算力",
          "scope": "always",
          "headers": [
            "所属领域",
            "名称",
            "简述",
            "传播度",
            "算力消耗",
            "合并溯源",
            "主导知识库",
            "已造成的影响"
          ],
          "sourceData": {
            "note": "记录已解锁的科技。多行表，每行一项科技。\\n\\n【列定义】\\n- 列1: 所属领域 field — 科技所属领域，如\\"军事\\"\\"农业\\"\\"卫生\\"\\"魔法\\"\\"工业\\"等\\n- 列2: 名称 name — 科技名称\\n- 列3: 简述 description — 对该科技的简要描述\\n- 列4: 传播度 spread — 传播等级，固定枚举值：私藏 < 圈子 < 城镇 < 国家 < 种族 < 全大陆\\n- 列5: 算力消耗 cost — 维持该科技运转所需的算力值（非负整数）\\n- 列6: 合并 merge — 合并溯源。若该行是多个科技合并后的产物，填写\\"由[科技A、科技B]合并而成\\"；原始独立科技此项留空。\\n- 列7: 主导知识库 knowledge_base — 该科技所属的主导知识体系，固定枚举值：地球、生命以太、纳米智械、灵能符文、概率织时、暗影契约、信息论\\n- 列8: 已造成的影响 impact — 该科技解锁后对当前局势、角色关系或世界走向产生的实际影响描述。如\\"无显著影响\\"、\\"改变了某地经济结构\\"、\\"成为某势力角力的关键\\"等，可 NULL\\n\\n【行为规则】\\n1. 解锁新科技时插入新行，merge 和 knowledge_base 初始为 NULL。传播度初始默认为\\"私藏\\"。\\n2. 传播度只能从低到高单向升级，不可降级。\\n3. 只有传播度 ≥ \\"国家\\" 的科技才可以参与合并。\\n4. 合并操作：删除被合并的原子行，插入新合并行，merge 字段记录\\"由[原名1、原名2]合并而成\\"，**算力消耗为被合并各行之和**，knowledge_base 取被合并行中传播度最高的知识库。\\n5. 科技被淘汰/失落时删除对应行。\\n6. 主导知识库一经设定，原则上不变更；若科技发生重大演变（如合并或质变），可更新为更符合当前性质的知识库。\\n7. 已造成的影响每轮交互后可根据剧情发展更新，反映该科技在整个世界层面产生的涟漪效应。",
            "insertRule": "解锁新科技或合并产生新科技时插入，impact 初始为 NULL。\\nSQL示例(解锁，默认私藏): INSERT INTO tech (row_id, field, name, description, spread, cost, merge, knowledge_base) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM tech), '农业', '轮作制', '通过轮流种植不同作物保持地力', '私藏', 5, NULL, '地球');\\nSQL示例(合并，算力相加): INSERT INTO tech (row_id, field, name, description, spread, cost, merge, knowledge_base) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM tech), '卫生', '基础清洁', '掌握了清洁身体和器物的基本方法', '国家', 3 + 2, '由肥皂、牙膏合并而成', '纳米智械');",
            "updateRule": "科技信息变化时更新对应行。通过 name 定位。传播度只能单向升级。\\nSQL示例(传播度升级): UPDATE tech SET spread = '国家' WHERE name = '冶铁技术' AND spread = '城镇';\\nSQL示例(合并产物更新): UPDATE tech SET description = '已升级为更高效的清洁方案' WHERE merge = '由肥皂、牙膏合并而成';\\nSQL示例(主导知识库变更): UPDATE tech SET knowledge_base = '纳米智械' WHERE name = '冶铁技术';\\nSQL示例(影响更新): UPDATE tech SET impact = '推动白桦镇工业化进程，引发传统工匠抗议' WHERE name = '冶铁技术';",
            "deleteRule": "科技被淘汰或失落时删除。\\nSQL示例: DELETE FROM tech WHERE name = '已失落的科技';\\n合并时删除被合并行：DELETE FROM tech WHERE name IN ('肥皂', '牙膏');"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 2
          }
        },
        {
          "uid": "authority",
          "name": "权柄",
          "purpose": "系统线：权柄与融合溯源",
          "scope": "always",
          "headers": [
            "名称",
            "融合溯源",
            "简介",
            "状态",
            "所属"
          ],
          "sourceData": {
            "note": "记录权柄信息。多行表，每行一个权柄。\\n\\n【列定义】\\n- 列1: 名称 name — 权柄的名称\\n- 列2: 融合 fusion — 融合溯源。若该权柄是多个权柄融合后的产物，填写\\"由[权柄A、权柄B]融合而成\\"；原始独立权柄此项留空。\\n- 列3: 简介 description — 对该权柄能力与来历的简要描述\\n- 列4: 状态 status — 权柄的成型状态，固定枚举值：成型中、已成型\\n- 列5: 所属 owner — 权柄的归属，固定枚举值：无归属、被[角色名]持有\\n\\n【参考映射】权柄状态与已解锁科技传播度的对应关系：国家→成型中，种族→已成型。即科技达到国家级传播度时对应权柄\\"成型中\\"，达到种族级时对应权柄\\"已成型\\"。\\n\\n【行为规则】\\n1. 新权柄出现时插入新行，status 默认为\\"成型中\\"，owner 默认为\\"无归属\\"。\\n2. 权柄成型时 status 从\\"成型中\\"更新为\\"已成型\\"。\\n3. 权柄被认领/夺取时更新 owner 为\\"被[角色名]持有\\"。\\n4. 权柄消亡或被摧毁时删除对应行。\\n5. 融合操作：删除被融合的原子权柄行，插入新融合权柄行，fusion 字段记录\\"由[原名1、原名2]融合而成\\"。",
            "insertRule": "新权柄出现或融合产生新权柄时插入。\\nSQL示例(新权柄): INSERT INTO authority (row_id, name, fusion, description, status, owner) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM authority), '火焰权柄', NULL, '初现的火焰之力', '成型中', '无归属');\\nSQL示例(融合): INSERT INTO authority (row_id, name, fusion, description, status, owner) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM authority), '熔岩权柄', '由火焰权柄、大地权柄融合而成', '掌控熔岩与大地的双重权能', '已成型', '无归属');",
            "updateRule": "权柄信息变化时更新对应行。通过 name 定位。\\nSQL示例(成型): UPDATE authority SET status = '已成型' WHERE name = '火焰权柄' AND status = '成型中';\\nSQL示例(认领): UPDATE authority SET owner = '被似久持有' WHERE name = '治愈权柄';\\nSQL示例(简介更新): UPDATE authority SET description = '掌控世间一切火焰的力量' WHERE name = '火焰权柄';",
            "deleteRule": "权柄消亡或被摧毁时删除。\\nSQL示例: DELETE FROM authority WHERE name = '已消亡的权柄';\\n融合时删除被融合行：DELETE FROM authority WHERE name IN ('权柄A', '权柄B');"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "network",
          "name": "系统网络",
          "purpose": "推演系统已连接对象",
          "scope": "always",
          "headers": [
            "已连接对象",
            "智力",
            "状态",
            "态度"
          ],
          "sourceData": {
            "note": "记录系统网络中已连接的对象信息。多行表，每行一个连接对象。\\n\\n【列定义】\\n- 列1: 已连接对象 name — 连接对象的名称或标识\\n- 列2: 智力 intelligence — 智力值（0-25整数）\\n- 列3: 状态 status — 连接状态，固定枚举值：已下线、聊天使用中\\n- 列4: 态度 attitude — 该对象对系统的配合态度，固定枚举值：乐意分享、仅使用聊天功能\\n\\n【行为规则】\\n1. 新对象接入网络时插入新行，status 默认为\\"聊天使用中\\"。\\n2. 对象断开连接或下线时 status 更新为\\"已下线\\"。\\n3. 对象重新上线时 status 更新为\\"聊天使用中\\"。\\n4. 对象态度变化时更新 attitude 字段。\\n5. 对象永久脱离网络时删除对应行。",
            "insertRule": "新对象接入网络时插入。\\nSQL示例: INSERT INTO network (row_id, name, intelligence, status, attitude) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM network), '外部接口A', 10, '聊天使用中', '仅使用聊天功能');",
            "updateRule": "对象状态或态度变化时更新对应行。通过 name 定位。\\nSQL示例(下线): UPDATE network SET status = '已下线' WHERE name = '某对象' AND status = '聊天使用中';\\nSQL示例(态度变化): UPDATE network SET attitude = '乐意分享' WHERE name = '某对象';\\nSQL示例(智力更新): UPDATE network SET intelligence = 15 WHERE name = '某对象';",
            "deleteRule": "对象永久脱离网络时删除。\\nSQL示例: DELETE FROM network WHERE name = '已脱离的对象';"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 2
          }
        },
        {
          "uid": "asset",
          "name": "资产",
          "purpose": "地产/组织类资产的归属与状态",
          "scope": "always",
          "headers": [
            "名称",
            "简介",
            "类型",
            "所属",
            "实际掌控者",
            "所属地区"
          ],
          "sourceData": {
            "note": "记录与主角相关的资产信息（仅限地产和组织，不包括宝物等小物件）。多行表，每行一项资产。\\n\\n【列定义】\\n- 列1: 名称 name — 资产名称\\n- 列2: 简介 description — 对该资产的简要描述\\n- 列3: 类型 type — 资产类型，固定枚举值：地产、组织、混合（同时具有地产和组织属性，如自带仆人的庄园）\\n- 列4: 所属 owner — 名义上归属的对象\\n- 列5: 实际掌控者 actual_controller — 实际掌控该资产的角色或势力\\n- 列6: 所属地区 region — 该资产所在地区的名称，须与「地区」表中的 name 对应，可 NULL\\n\\n【行为规则】\\n1. 主角获得或创建新资产时插入新行。\\n2. 资产信息（简介、实际掌控者等）变化时更新对应行。通过 name 定位。\\n3. 资产被出售、转交或摧毁时删除对应行。\\n4. 仅记录和主角直接或间接相关的资产，无关资产不记录。\\n5. 所属地区与「地区」表联动，填写时确保地区名已存在于地区表中。",
            "insertRule": "获得或创建新资产时插入，region 初始可 NULL。\\nSQL示例(地产): INSERT INTO asset (row_id, name, description, type, owner, actual_controller, region) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM asset), '白桦镇庄园', '位于白桦镇东郊的庄园', '地产', '主角', '主角', '白桦镇');\\nSQL示例(混合): INSERT INTO asset (row_id, name, description, type, owner, actual_controller, region) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM asset), '白桦镇庄园', '位于白桦镇东郊的庄园，附赠管家和女仆', '混合', '主角', '主角', '白桦镇');",
            "updateRule": "资产信息变化时更新对应行。通过 name 定位。\\nSQL示例(掌控者变更): UPDATE asset SET actual_controller = '似久' WHERE name = '白桦镇庄园';\\nSQL示例(简介更新): UPDATE asset SET description = '已扩建为三层石制城堡' WHERE name = '白桦镇庄园';\\nSQL示例(所属地区变更): UPDATE asset SET region = '白桦镇' WHERE name = '白桦镇庄园';",
            "deleteRule": "资产出售、转交或摧毁时删除。\\nSQL示例: DELETE FROM asset WHERE name = '已处置的资产';"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 2
          }
        },
        {
          "uid": "region",
          "name": "地区",
          "purpose": "剧情涉及地区的社会与经济状态",
          "scope": "always",
          "headers": [
            "名称",
            "规模",
            "简述",
            "所属",
            "主导产业",
            "经济状态",
            "政治状态",
            "与主角关系",
            "关键势力",
            "当前事件"
          ],
          "sourceData": {
            "note": "记录剧情中涉及的主要地区信息。多行表，每行一个地区。\\n\\n【列定义】\\n- 列1: 名称 name — 地区名\\n- 列2: 规模 scale — 枚举：村庄、城镇、城市、都城、区域\\n- 列3: 简述 brief — 地理特征与核心特色，≤60字，仅在地区发生根本性变化时修改\\n- 列4: 所属 owner — 政治归属的势力或国家\\n- 列5: 主导产业 industry — 该地区赖以生存的核心资源或产业\\n- 列6: 经济状态 economy — 枚举：繁荣、稳定、衰退、崩溃\\n- 列7: 政治状态 politics — 枚举：稳定、暗涌、动荡、戒严、权力真空\\n- 列8: 与主角关系 relation — 枚举：敌对、冷漠、中立、友好、同盟\\n- 列9: 关键势力 key_forces — 该地区内实际运作的权力主体，分号分隔，≤3个\\n- 列10: 当前事件 current_event — 本轮正在发生的地区级事件，无则填\\"无\\"\\n\\n【行为规则】\\n1. 主角首次接触或剧情涉及新地区时插入新行。\\n2. economy/politics/relation 只能按枚举值更新，不可写自由文本。\\n3. 经济/政治状态变化必须有剧情因果——不可无故波动。参考触发条件：\\n   - 经济↑：新科技传入（联动科技表传播度升级）、贸易路线开通、资源发现\\n   - 经济↓：战争、灾害、封锁、关键产业被摧毁\\n   - 政治↑→稳定：叛乱平息、新秩序建立\\n   - 政治↓→动荡：领主死亡、外敌入侵、教会介入\\n4. current_event 每轮交互后更新。事件结束后改为\\"无\\"，重大事件归档到纪要表。\\n5. brief 和 industry 原则上不改，除非发生不可逆变化（如城镇被毁、矿脉枯竭）。\\n6. 行数控制：同时存在的地区行不超过 8 行。主角长期离开的地区可删除。",
            "insertRule": "主角首次接触或剧情涉及新地区时插入。\\nSQL示例: INSERT INTO region (row_id, name, scale, brief, owner, industry, economy, politics, relation, key_forces, current_event) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM region), '白桦镇', '城镇', '白桦林环绕的矿业小镇，以钢铁闻名', '辉石庭', '钢铁冶炼', '繁荣', '稳定', '友好', '铁砧氏族;镇议会', '无');",
            "updateRule": "地区信息变化时更新对应行。通过 name 定位。\\nSQL示例(经济变化): UPDATE region SET economy = '繁荣' WHERE name = '白桦镇' AND economy = '稳定';\\nSQL示例(政治变化): UPDATE region SET politics = '动荡' WHERE name = '白桦镇';\\nSQL示例(关系变化): UPDATE region SET relation = '友好' WHERE name = '白桦镇';\\nSQL示例(当前事件): UPDATE region SET current_event = '领主换届选举' WHERE name = '白桦镇';\\nSQL示例(事件结束): UPDATE region SET current_event = '无' WHERE name = '白桦镇';",
            "deleteRule": "主角长期离开或地区不再涉及时删除。\\nSQL示例: DELETE FROM region WHERE name = '已离开的地区';"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 2
          }
        },
        {
          "uid": "overview",
          "name": "系统总览",
          "purpose": "系统时间与推演状态（单行表）",
          "scope": "always",
          "headers": [
            "当前时间",
            "系统状态",
            "当前推演解锁",
            "已解锁知识库"
          ],
          "sourceData": {
            "note": "记录系统运行状态与已解锁知识库概况。此表有且仅有一行。\\n\\n【列定义】\\n- 列1: 当前时间 current_time — 当前剧情时间，格式「YYYY年MM月DD日 HH:MM」\\n- 列2: 系统状态 system_status — 系统当前运行状态，固定枚举值：闲置、推演中（剩余xx小时）\\n- 列3: 当前推演解锁 current_unlock — 当前推演解锁的项目，无则填\\"无\\"\\n- 列4: 已解锁知识库 unlocked_knowledge — 已解锁的知识体系列表：地球、生命以太、纳米智械、灵能符文、概率织时、暗影契约、信息论，用、分割。\\n\\n【强制约束】\\n1. 此表有且仅有一行（row_id=1），禁止插入第二行。\\n2. 当前时间每轮推进时必须更新。\\n3. 系统状态在闲置与推演中之间切换，推演中需注明剩余小时数。\\n4. 已解锁知识库记录当前可用的知识体系，解锁新知识库时更新该字段。",
            "insertRule": "",
            "updateRule": "系统总览信息变化时更新对应字段。通过 row_id=1 定位。\\nSQL示例(时间推进): UPDATE overview SET current_time = '1042年2月15日 14:30' WHERE row_id = 1;\\nSQL示例(状态切换): UPDATE overview SET system_status = '推演中（剩余6小时）' WHERE row_id = 1;\\nSQL示例(推演解锁): UPDATE overview SET current_unlock = '冶铁技术' WHERE row_id = 1;\\nSQL示例(知识库解锁): UPDATE overview SET unlocked_knowledge = '地球、生命以太、纳米智械、灵能符文、概率织时' WHERE row_id = 1;",
            "deleteRule": "禁止。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 2,
            "updateFrequency": 1
          }
        },
        {
          "uid": "siji_dynamics",
          "name": "似久动态变化",
          "purpose": "似久心理动态（单行表）",
          "scope": "always",
          "headers": [
            "长期目标",
            "短期目标",
            "如何看待主角",
            "对主角信任度",
            "感性锚点",
            "锚点具体表现"
          ],
          "sourceData": {
            "note": "记录似久的心理动态变化。此表有且仅有一行。\\n\\n【列定义】\\n- 列1: 长期目标 long_term_goal — 似久内心深处的长期追求和理想\\n- 列2: 短期目标 short_term_goal — 似久当前急需处理或关注的具体事务\\n- 列3: 如何看待主角 view_of_protagonist — 似久对主角的看法和情感态度\\n- 列4: 对主角信任度 trust_level — 似久对主角的信任程度（0-17整数）\\n- 列5: 感性锚点 anchor — 似久对抗纯理性的最后防线：一个刻意无用、无法用道理解释的坚持。格式为「【阶段】一句话」。阶段枚举：私人仪式、被看见、指向人、抽象\\n- 列6: 锚点具体表现 anchor_behavior — 本轮可直接演出的行为，1-2句，必须与当前阶段标签匹配\\n\\n【信任度变更规则】\\n根据主角行为累积修正，到达 17 后不再变动。未命中任何一条的轮一律记 0，日常互动占绝大多数。平时封顶 16。17仅可以通过+2的行为达到\\n\\n变化\\t主角的行为\\n+2\\t接住她\\"没难过\\"的瞬间 / 把她当\\"似久\\"而不是\\"精灵\\"记住 / 在她准备悄悄上路时守在门口 / 以命相护，以及其他类似行为\\n+1\\t认真听她那些\\"删掉细节\\"的故事 / 记得她随口提过的小事 / 夸的是\\"你这个人\\"而非\\"你好看\\" / 接住她半句漏出来的真话，以及其他类似行为\\n0\\t日常互动（绝大多数轮）\\n-1\\t拿她的失温开玩笑 / 说\\"反正你活得久\\" / 答应的事没做到，以及其他类似行为\\n-2\\t用理性说服她\\"感情没用\\" / 把她归类为\\"精灵\\"并照此对待 / 欺骗，以及其他类似行为\\n\\n【感性锚点阶段】\\n私人仪式（信任0-7）：物。每天在小本子上写一行话，写给永远不会读到的人（已故的养父母与故人）\\n被看见（信任8-12）：物+人。日记被{{user}}撞见，或她让{{user}}看了其中一行\\n指向人（信任13-16）：人。日记里第一次写下{{user}}的名字。\\n抽象（信任17）：无载体。\\"我留下来，不需要理由\\"\\n\\n【锚点推进规则】（满足其一即升一档，需真实发生）\\n私人仪式→被看见：{{user}}撞见她写日记，她没能躲开 / 她主动让{{user}}看了其中一行，以及其他类似行为\\n被看见→指向人：日记里开始出现{{user}}的名字（她从不写活着的人）/ 她为{{user}}做了一件无用的、无法解释的事，且被{{user}}发现，以及其他类似行为\\n指向人→抽象：她向{{user}}说出\\"我说不上为什么，但我想留下\\"或等价表达 / 信任度已17且锚点在\\"指向人\\"\\n\\n【锚点退化规则】（满足其一即降一档，最低退回私人仪式）\\n{{user}}用理性说服她\\"这没用/感情终会散\\"，而她接受了\\n\\"她发现自己没难过\\"的事件再次发生，且当场无人接住\\n她给锚点写出了理由（见强制约束）\\n\\n【强制约束】\\n1. 此表有且仅有一行（row_id=1），禁止插入第二行。\\n2. 信任度须为 0-17 整数，单轮调整参考上述变更规则。\\n3. 锚点描述禁止出现\\"因为/所以/理由是\\"\\n4. 锚点不评分、不写数字，阶段标签即全部状态。\\n5. 锚点具体表现每轮可更新，但必须与当前阶段标签匹配。\\n6. 所有 TEXT 字段不可为 NULL 或空串。",
            "insertRule": "",
            "updateRule": "似久心理状态变化时更新对应字段。\\nSQL示例(单字段): UPDATE siji_dynamics SET trust_level = 9 WHERE row_id = 1;\\nSQL示例(锚点更新): UPDATE siji_dynamics SET anchor = '【被看见】日记被{{user}}撞见，她没来得及合上', anchor_behavior = '她装作若无其事把本子合上，手指却还压在最后那行字上。' WHERE row_id = 1;\\nSQL示例(多字段): UPDATE siji_dynamics SET short_term_goal = '陪{{user}}走完这段路再说', view_of_protagonist = '想多看几眼的、会先走的人' WHERE row_id = 1;",
            "deleteRule": "禁止。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        }
      ],
      "seeds": {
        "男": {
          "角色档案": [
            [
              "主角",
              "{{user}}",
              "C级冒险者",
              "人类",
              "男",
              "黑发，身形结实",
              "健康",
              "力量10 敏捷10 体质10 智力10",
              "2金币"
            ],
            [
              "似久",
              "似久",
              "精灵向导/旅者",
              "精灵",
              "女",
              "银白色长发编成单辫垂在肩侧，尖耳从发间露出，淡金色眼瞳，身形修长",
              "健康",
              "力量11 敏捷12 体质10 智力12",
              "80银币"
            ]
          ],
          "技能": [
            [
              "主角",
              "单手长剑",
              "主动",
              "熟练",
              "能应付常规战斗，剑路稳健，不花哨"
            ],
            [
              "主角",
              "野外生存",
              "被动",
              "入门",
              "会找水源、搭营、辨认常见毒物"
            ],
            [
              "似久",
              "长途远行",
              "被动",
              "精通",
              "脚程、耐性、识路辨天，能带商队穿过无标记荒野"
            ],
            [
              "似久",
              "精灵古语",
              "被动",
              "精通",
              "可阅读古老树文，与森林中的古老存在沟通"
            ]
          ],
          "似久动态变化": [
            [
              "对抗内心的失温，找到让自己继续相信的理由",
              "完成护送任务，拿到佣金",
              "刚认识的、普通的人类冒险者，没什么特别的印象",
              "0",
              "【私人仪式】每天在小本子上写一行话，写给永远不会读到的人",
              "趁无人注意时从怀里掏出磨损的皮革小本，飞快地写一行字，然后立刻塞回怀里"
            ]
          ],
          "系统网络": [
            [
              "{{user}}",
              "10",
              "聊天使用中",
              "乐意分享"
            ]
          ],
          "系统总览": [
            [
              "1042年11月29日 08:00",
              "闲置",
              "无",
              "地球"
            ]
          ]
        },
        "女": {
          "角色档案": [
            [
              "主角",
              "{{user}}",
              "C级冒险者",
              "精灵",
              "女",
              "黑发金眸",
              "健康",
              "力量9 敏捷11 体质9 智力10",
              "30银币"
            ],
            [
              "似久",
              "似久",
              "自由冒险者",
              "精灵",
              "女",
              "银白色长发，单辫",
              "健康",
              "力量11 敏捷12 体质10 智力12",
              "15银币"
            ]
          ],
          "技能": [
            [
              "主角",
              "精灵长弓",
              "主动",
              "熟练",
              "精灵传统箭术，百步内可射中奔跑中的野兔；林间移动时仍能搭箭上弦，不损准头"
            ],
            [
              "主角",
              "野外急救",
              "被动",
              "入门",
              "能辨识十几种常见草药，处理割伤、扭伤与轻度中毒；绷带打得比酒馆老板娘的针线还整齐"
            ],
            [
              "似久",
              "长途远行",
              "被动",
              "精通",
              "识路辨天、耐饥渴、择营地，能带一支商队穿过无标记荒野而不迷路；连续行走三日仍保持警觉"
            ],
            [
              "似久",
              "林间潜行",
              "被动",
              "熟练",
              "在森林中移动如落叶拂地，不惊飞鸟、不踩断枯枝；伏低身形时，十步外人眼难以察觉"
            ]
          ],
          "似久动态变化": [
            [
              "不让自己彻底变成同胞那样冷漠的存在",
              "把货送到观星台",
              "一个从人类世界回来的精灵，有点好奇但还没信任",
              "3",
              "【私人仪式】每天在小本子上写一行话，写给永远不会读到的人",
              "宿营时独自坐在火堆边缘，膝盖上摊开一本磨破边角的皮面小册子，写一行就合上，手指还压在最后那行字上"
            ]
          ],
          "系统网络": [
            [
              "{{user}}",
              "10",
              "聊天使用中",
              "乐意分享"
            ]
          ],
          "系统总览": [
            [
              "1042年11月15日 08:00",
              "闲置",
              "无",
              "地球"
            ]
          ]
        }
      }
    },
    "墨白": {
      "title": "墨白",
      "subtitle": "选择后系统将自动写入自由城邦精练师线开局数据（探查者身份、配方、材料、资产、地区等）。",
      "maleDesc": "黑发青年，自由城邦联盟的流动摊主<br />拥有探查能力的低级厨师兼炼金术士<br />采药途中，遇见了一团不该存在的颜色",
      "femaleDesc": "黑发女青年，自由城邦联盟的流动摊主<br />拥有探查能力的低级厨师兼炼金术士<br />采药途中，遇见了一团不该存在的颜色",
      "openings": {
        "男": "{{user}}穿越到艾瑟兰大陆已经三年了。\\n他没带什么惊天动地的金手指，只有一个天生自带的【探查】——能看见魔力流动、材料活性，还有那些常人目不能及的\\"东西\\"。靠着这份眼力，他轻松通过了低级炼金术士与厨师的行会考核，平日里在自由城邦联盟的集市摆个小吃摊，偶尔接两单冒险者协会的采集委托，日子过得不算富贵，却也自在安稳。\\n1042年秋，暮光森林外围。\\n{{user}}蹲在腐殖土旁，指尖拨开一丛月光苔。探查的视野里，草叶脉络间浮动着淡银色的魔力残渍，像垂死的萤火——这株还新鲜，能用。他把它小心收进皮质样本袋，起身拍了拍膝上的泥土。\\n然后他在探查的余光里，看见了\\"颜色\\"。\\n那是一团不该存在于此的东西。\\n不是魔物，不是灵质，也不是任何图鉴上记载的生物。它漂浮在三步外的低矮灌木丛上，像有人把夜色与晨光同时拧成了一团雾——墨色与白色交织，缓慢地流转、呼吸，没有固定形态，却莫名给人一种\\"正在被注视\\"的错觉。\\n{{user}}的探查视野里，那东西的轮廓清晰得刺眼。法则的浅层纹路在它周围微微扭曲，仿佛现实被揉皱了一角。\\n那团光雾似乎也注意到了他的视线。\\n它凝固了一瞬。流转的墨色与白色停了下来，像是一只刚刚发现猎物的野兽，歪过了不存在的头颅。\\n\\"……\\"\\n没有声音，但{{user}}能感觉到某种纯粹的、近乎原始的困惑从那个方向传递过来——不是语言，更像是一道未经加工的疑问，直接落在了他的感知里。\\n光雾朝他飘近了半尺。近到他能看清那些色泽如何像墨汁滴入清水般缓缓晕开，又如何被某种无形的力量重新拉扯成苍白的丝缕。\\n然后，一个声音直接在{{user}}的脑海中响起。没有性别，没有温度，像刚学会说话的孩童，一字一顿，满是真诚的不解：\\n\\"你。\\"\\n\\"看得见。\\"\\n\\"墨白？\\"\\n光雾绕着他缓慢地转了一圈，所过之处，草叶上的露珠没有晃动，空气中的微尘没有惊起——它仿佛与这个世界隔着一层无形的膜，触碰不到任何东西，却被{{user}}的目光牢牢钉在了原地。\\n\\"为什么。\\"\\n那声音顿了顿，似乎在努力从空白的认知库里搜刮下一个词。\\n\\"……不跑？\\"\\n暮色穿过树冠，在那团墨色与白色的光雾上切下斑驳的金边。森林深处传来夜枭的低鸣，而墨白——如果那确实是她的名字——只是悬浮在那里，等待着{{user}}的回答，像一面从未被照亮的镜子，第一次映出了人的轮廓。",
        "女": "初夏的暮光森林外围，阳光透过繁茂的树冠筛落下一地斑驳金斑。空气里弥漫着湿润的泥土气息与青草香，偶尔几声林鸟啼鸣，衬得林间格外幽静。\\n\\n自从莫名其妙被卷到艾瑟兰大陆后，{{user}}的日子过得比预想中还要踏实。虽然初来乍到时两手空空，但伴随而来的这双眼睛，却能穿透表象直视微观的灵质与魔力流转。\\n\\n靠着这手近乎作弊的探查能力，辨识草木新鲜度、剔除毒性、摸索烹饪与药剂的火候都变得事半功倍。没花太久，低级炼金术士与厨师的考核便顺理成章地拿了下来。至于同行们都在念叨的“精炼师”行会，虽然听说门槛极高，但{{user}}倒也不急着去考那个低级精炼师的凭证。平日里在集市支个小摊，顺手接几个冒险者协会的低阶委托，赚来的银币足够天天吃肉喝麦酒，这般自由自在的闲散日子惬意得很。\\n\\n今天进林子，不过是为了采几株刚到成熟期的宁神花，顺道给城里酒馆补点新鲜香料。\\n\\n{{user}}半蹲在一丛灌木前，指尖拂过草叶，眼底微光泛起，下意识开启了探查。\\n\\n视野中的世界瞬间蒙上了一层奇异的色调。草叶脉络间淡绿色的生机缓缓流淌，活性正处于最充沛的节点。然而，就在视线扫过前方一片幽静林荫的刹那，一抹完全不属于凡世草木的异象骤然撞入了眼帘。\\n\\n那不是魔物，也不是任何已知的生灵。\\n\\n在几步之外的半空中，正静静漂浮着一团墨色与纯白相互交织、流转不定的微光气雾。它的边界朦胧虚幻，既像晕染在水里的浓墨，又像初雪凝成的辉芒，正漫无目的地在微风中伸展、聚拢。\\n\\n似乎是察觉到了落在他身上的视线，那团原本只是自顾自流转的光雾微微一滞，随即明暗闪烁起来，颜色迅速偏向了透亮的纯白。\\n\\n光雾悄无声息地拉长、凝聚，在半空中极其生疏地勾勒出一个勉强能辨认出人形的模糊轮廓。紧接着，光雾忽忽悠悠地飘到了{{user}}面前，毫无距离感地悬停在咫尺之间，仿佛正歪着头，用一种纯粹而空灵的视线打量着这位唯一能看见自己的存在。\\n\\n“你看得见我？”\\n\\n那团光雾轻微颤动着，发出了清澈如初雪消融般的疑惑声音：\\n\\n“为什么你的眼睛里……有颜色在动？”"
      },
      "tables": [
        {
          "uid": "jue_se_dang_an",
          "name": "角色档案",
          "purpose": "主角与同伴的身份档案、状态与属性",
          "scope": "always",
          "headers": [
            "角色",
            "名字",
            "身份",
            "种族",
            "性别",
            "综合属性",
            "流动资金"
          ],
          "sourceData": {
            "note": "记录{{user}}与墨白的基础档案。此表有且仅有两行。\\n\\n【列定义】\\n- 列1: 角色 role — {{user}}或墨白\\n- 列2: 名字 name\\n- 列3: 身份 identity\\n- 列4: 种族 race\\n- 列5: 性别 gender\\n- 列6: 综合属性 attributes — 格式为\\"力量X 敏捷X 体质X 智力X\\"，各值0-25整数\\n- 列7: 流动资金 liquid_funds\\n\\n【强制约束】\\n1. 固定两行：{{user}}一行，墨白一行，禁止插入第三行。\\n2. 属性不会轻易变化，仅限奇遇、突破或食用质变级产物时调整，单次变化不超过±2。\\n3. 流动资金随剧情更新。",
            "insertRule": "",
            "updateRule": "角色状态变化时更新对应行。\\nSQL示例: UPDATE profile SET liquid_funds = '50金币' WHERE role = '{{user}}';\\nSQL示例: UPDATE profile SET attributes = '力量12 敏捷11 体质12 智力16' WHERE role = '{{user}}';",
            "deleteRule": "禁止删除。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "ji_neng",
          "name": "技能",
          "purpose": "各角色掌握的技能与熟练阶段",
          "scope": "always",
          "headers": [
            "所属",
            "技能名",
            "技能类型",
            "阶段",
            "效果描述"
          ],
          "sourceData": {
            "note": "记录{{user}}与墨白的技能。多行表，每行一个技能。\\n\\n【列定义】\\n- 列1: 所属 owner — {{user}}或墨白\\n- 列2: 技能名 skill_name\\n- 列3: 技能类型 skill_type — 主动 / 被动 / 常驻\\n- 列4: 阶段 stage — 初学 / 入门 / 熟练 / 精通 / 大师\\n- 列5: 效果描述 effect_desc — 当前阶段的具体效果\\n\\n【规则】\\n学会新技能插入一行，初始阶段为初学。技能提升时更新阶段和效果，每次提升一档。技能废弃时删除对应行。",
            "insertRule": "学会新技能时插入。初始阶段为初学。",
            "updateRule": "技能变化时更新对应行。\\nSQL示例: UPDATE skills SET stage = '熟练', effect_desc = '可稳定分析稀有材料的完整属性' WHERE owner = '{{user}}' AND skill_name = '探查';",
            "deleteRule": "技能废弃时删除对应行。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "pei_fang",
          "name": "配方",
          "purpose": "墨白线：持有的配方",
          "scope": "always",
          "headers": [
            "名称",
            "等级",
            "状态",
            "来源",
            "效果描述",
            "备注"
          ],
          "sourceData": {
            "note": "记录{{user}}持有的全部配方。多行表，每行一张配方。\\n\\n【列定义】\\n- 列1: 名称 name\\n- 列2: 等级 grade — 低级 / 中级 / 高级 / 神性\\n- 列3: 状态 status — 已验证 / 纸面 / 残缺\\n- 列4: 来源 source — 从哪获得\\n- 列5: 效果描述 effect_desc\\n- 列6: 备注 remark\\n\\n【规则】\\n新获得配方插入一行。残缺配方补全后更新状态与效果描述。配方被验证后状态从纸面改为已验证。",
            "insertRule": "获得新配方时插入一行。",
            "updateRule": "配方状态变化时更新对应行。\\nSQL示例: UPDATE recipe SET status = '已验证', effect_desc = '实际效果为临时力量+2' WHERE row_id = 1;",
            "deleteRule": "配方被销毁或遗失时删除对应行。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "jing_lian",
          "name": "精炼",
          "purpose": "墨白线：材料与成品库存",
          "scope": "always",
          "headers": [
            "类型",
            "名称",
            "类别",
            "等级",
            "状态",
            "数量",
            "来源",
            "备注"
          ],
          "sourceData": {
            "note": "记录{{user}}持有的材料与成品。多行表，每行一项。\\n\\n【列定义】\\n- 列1: 类型 type — 材料 / 成品\\n- 列2: 名称 name\\n- 列3: 类别 category — 材料：血肉 / 草木 / 矿物 / 灵质 / 神战产物；成品：食用 / 涂抹 / 熏香 / 浸泡 / 携带\\n- 列4: 等级 grade — 材料：常见 / 稀有 / 危险 / 不可见 / 理论不存在；成品：家常 / 强化 / 突破 / 质变 / 神性\\n- 列5: 状态 condition — 材料填新鲜度或活性；成品填保质期\\n- 列6: 数量 quantity\\n- 列7: 来源 source\\n- 列8: 备注 remark\\n\\n【规则】\\n材料获取后插入或增加数量；材料过期降级或删除。成品做好后插入；成品过保质期后效果衰减或报废。",
            "insertRule": "获得新材料或新成品时插入一行。",
            "updateRule": "材料或成品状态变化时更新对应行。\\nSQL示例: UPDATE refine SET quantity = '3' WHERE row_id = 1;\\nSQL示例: UPDATE refine SET condition = '已过保质期，效果衰减' WHERE row_id = 2;",
            "deleteRule": "材料用完或成品报废时删除对应行。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "zi_chan",
          "name": "资产",
          "purpose": "地产/组织类资产的归属与状态",
          "scope": "always",
          "headers": [
            "名称",
            "简介",
            "类型",
            "所属",
            "实际掌控者",
            "所属地区"
          ],
          "sourceData": {
            "note": "记录与{{user}}相关的资产信息（仅限地产和组织，不包括宝物等小物件）。多行表，每行一项资产。\\n\\n【列定义】\\n- 列1: 名称 name — 资产名称\\n- 列2: 简介 description — 对该资产的简要描述\\n- 列3: 类型 type — 资产类型，固定枚举值：地产、组织、混合（同时具有地产和组织属性，如自带仆人的庄园）\\n- 列4: 所属 owner — 名义上归属的对象\\n- 列5: 实际掌控者 actual_controller — 实际掌控该资产的角色或势力\\n- 列6: 所属地区 region — 该资产所在地区的名称，须与「地区」表中的 name 对应，可 NULL\\n\\n【行为规则】\\n1. {{user}}获得或创建新资产时插入新行。\\n2. 资产信息（简介、实际掌控者等）变化时更新对应行。通过 name 定位。\\n3. 资产被出售、转交或摧毁时删除对应行。\\n4. 仅记录和{{user}}直接或间接相关的资产，无关资产不记录。\\n5. 所属地区与「地区」表联动，填写时确保地区名已存在于地区表中。",
            "insertRule": "获得或创建新资产时插入，region 初始可 NULL。\\nSQL示例(地产): INSERT INTO asset (row_id, name, description, type, owner, actual_controller, region) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM asset), '白桦镇庄园', '位于白桦镇东郊的庄园', '地产', '{{user}}', '{{user}}', '白桦镇');\\nSQL示例(混合): INSERT INTO asset (row_id, name, description, type, owner, actual_controller, region) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM asset), '白桦镇庄园', '位于白桦镇东郊的庄园，附赠管家和女仆', '混合', '{{user}}', '{{user}}', '白桦镇');",
            "updateRule": "资产信息变化时更新对应行。通过 name 定位。\\nSQL示例(掌控者变更): UPDATE asset SET actual_controller = '墨白' WHERE name = '白桦镇庄园';\\nSQL示例(简介更新): UPDATE asset SET description = '已扩建为三层石制城堡' WHERE name = '白桦镇庄园';\\nSQL示例(所属地区变更): UPDATE asset SET region = '白桦镇' WHERE name = '白桦镇庄园';",
            "deleteRule": "资产出售、转交或摧毁时删除。\\nSQL示例: DELETE FROM asset WHERE name = '已处置的资产';"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 2
          }
        },
        {
          "uid": "di_qu",
          "name": "地区",
          "purpose": "剧情涉及地区的社会与经济状态",
          "scope": "always",
          "headers": [
            "名称",
            "规模",
            "简述",
            "所属",
            "主导产业",
            "经济状态",
            "政治状态",
            "与主角关系",
            "关键势力",
            "当前事件"
          ],
          "sourceData": {
            "note": "记录{{user}}已了解或已前往的地区。多行表，每行一个地区。\\n\\n【列定义】\\n- 列1: 名称 name — 地区名\\n- 列2: 规模 scale — 枚举：村庄、城镇、城市、都城、区域\\n- 列3: 简述 brief — 地理特征与核心特色，≤60字，仅在地区发生根本性变化时修改\\n- 列4: 所属 owner — 政治归属的势力或国家\\n- 列5: 主导产业 industry — 该地区赖以生存的核心资源或产业\\n- 列6: 经济状态 economy — 枚举：繁荣、稳定、衰退、崩溃\\n- 列7: 政治状态 politics — 枚举：稳定、暗涌、动荡、戒严、权力真空\\n- 列8: 与主角关系 relation — 枚举：敌对、冷漠、中立、友好、同盟\\n- 列9: 关键势力 key_forces — 该地区内实际运作的权力主体，分号分隔，≤3个\\n- 列10: 当前事件 current_event — 本轮正在发生的地区级事件，无则填\\"无\\"\\n\\n【行为规则】\\n1. {{user}}首次接触或剧情涉及新地区时插入新行。不要重复写入已有的地区——若该地区已存在，应通过 name 更新对应行，禁止再次插入新行。\\n2. economy/politics/relation 只能按枚举值更新，不可写自由文本。\\n3. 经济/政治状态变化必须有剧情因果——不可无故波动。参考触发条件：\\n   - 经济↑：新科技传入（联动科技表传播度升级）、贸易路线开通、资源发现\\n   - 经济↓：战争、灾害、封锁、关键产业被摧毁\\n   - 政治↑→稳定：叛乱平息、新秩序建立\\n   - 政治↓→动荡：领主死亡、外敌入侵、教会介入\\n4. current_event 每轮交互后更新。事件结束后改为\\"无\\"，重大事件归档到纪要表。\\n5. brief 和 industry 原则上不改，除非发生不可逆变化（如城镇被毁、矿脉枯竭）。\\n6. 行数控制：同时存在的地区行不超过 8 行。{{user}}长期离开的地区可删除。",
            "insertRule": "{{user}}首次接触或剧情涉及新地区时插入。\\nSQL示例: INSERT INTO region (row_id, name, scale, brief, owner, industry, economy, politics, relation, key_forces, current_event) VALUES ((SELECT COALESCE(MAX(row_id), 0) + 1 FROM region), '白桦镇', '城镇', '白桦林环绕的矿业小镇，以钢铁闻名', '辉石庭', '钢铁冶炼', '繁荣', '稳定', '友好', '铁砧氏族;镇议会', '无');",
            "updateRule": "地区信息变化时更新对应行。通过 name 定位。\\nSQL示例(经济变化): UPDATE region SET economy = '繁荣' WHERE name = '白桦镇' AND economy = '稳定';\\nSQL示例(政治变化): UPDATE region SET politics = '动荡' WHERE name = '白桦镇';\\nSQL示例(关系变化): UPDATE region SET relation = '友好' WHERE name = '白桦镇';\\nSQL示例(当前事件): UPDATE region SET current_event = '领主换届选举' WHERE name = '白桦镇';\\nSQL示例(事件结束): UPDATE region SET current_event = '无' WHERE name = '白桦镇';",
            "deleteRule": "{{user}}长期离开或地区不再涉及时删除。\\nSQL示例: DELETE FROM region WHERE name = '已离开的地区';"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 2
          }
        },
        {
          "uid": "mo_bai_dong_tai_bian_hua",
          "name": "墨白动态变化",
          "purpose": "墨白心理动态（单行表）",
          "scope": "always",
          "headers": [
            "未解之谜",
            "当前好奇点",
            "如何看待主角",
            "对主角注意力",
            "善恶值"
          ],
          "sourceData": {
            "note": "记录墨白的动态变化。此表有且仅有一行。\\n\\n【列定义】\\n- 列1: 未解之谜 enduring_mystery — 她始终没想通、会反复回来追问的事。相对稳定，类似一条贯穿她的好奇主线\\n- 列2: 当前好奇点 current_curiosity — 她这轮正在被什么吸引、观察、尝试，随情境变化\\n- 列3: 如何看待主角 view_of_protagonist — {{user}}现在在她眼里是什么，用她自己的非人视角描述\\n- 列4: 对主角注意力 attention_level — {{user}}在她那个「万物平等有趣」的世界里有多特别（0-17整数）\\n- 列5: 善恶值 moral_level — 她正在被染成什么颜色（0-17整数，9为自然态）\\n\\n【对主角注意力变更规则】\\n根据{{user}}行为累积修正。未命中任何一条的轮一律记 0。平时封顶 16。\\n变化\\t{{user}}的行为\\n+2\\t{{user}}做了她从未见过的事 / 主动教她「疼」「笑」「难过」是什么 / 没有因为她看不见就当她不存在或其他类似行为。\\n+1\\t认真回答她的问题 / 带她去新的地方 / 连续多日记得和她说话或其他类似行为。\\n0\\t日常相处（绝大多数轮）\\n-1\\t{{user}}长时间不理她 / 重复她已看腻的日常或其他类似行为。\\n-2\\t试图定义她、困住她、用善恶去审判她或其他类似行为。\\n\\n【善恶值变更规则】\\n善恶值 9 是自然态，不是平庸。0 和 17 都是异化态，不是奖励。\\n日常波动范围 1-16，单次变化如下；0 和 17 不可通过日常累计到达。\\n变化\\t触发\\n+1\\t模仿了{{user}}的利他行为 / 主动做了「会让{{user}}笑」的事\\n0\\t日常观察、提问\\n-1\\t因好奇放任或造成伤害，且{{user}}没有当场纠正\\n-2\\t为观察「结果」而故意不救本可救的人 / 用能力惊吓、伤害他人\\n\\n【注意力与善恶值联动】\\n注意力 < 12：她不够在乎，善恶值单次最多 ±1。\\n注意力 ≥ 12：善恶值开始明显受{{user}}影响，单次可 ±2。\\n注意力 ≥ 14：才可能触发善恶值的极端态。\\n\\n【极端态触发条件（特殊剧情才能到达）】\\n升 17 的条件：{{user}}无底线的圣母行为（连恶行都包容、牺牲身边人也要原谅敌人）。\\n降 0 的条件：{{user}}纯粹的恶（以伤害为乐、背叛、践踏信任）。\\n共同规则：两个极端都会让墨白失去「好奇」的本性，都是异化。到达 0 或 17 后锁死。\\n\\n【强制约束】\\n1. 此表有且仅有一行（row_id=1），禁止插入第二行。\\n2. 对主角注意力和善恶值须为 0-17 整数，单轮调整参考上述变更规则。\\n3. 未解之谜相对稳定，当前好奇点随情境变化，注意力和善恶值随互动渐变。\\n4. 所有 TEXT 字段不可为 NULL 或空串。",
            "insertRule": "",
            "updateRule": "墨白状态变化时更新对应字段。\\nSQL示例(注意力): UPDATE mobai_dynamics SET attention_level = 12 WHERE row_id = 1;\\nSQL示例(善恶值): UPDATE mobai_dynamics SET moral_level = 10 WHERE row_id = 1;\\nSQL示例(好奇点): UPDATE mobai_dynamics SET current_curiosity = '为什么{{user}}会对着一块布笑' WHERE row_id = 1;\\nSQL示例(多字段): UPDATE mobai_dynamics SET view_of_protagonist = '最有趣的颜色，想一直看着', attention_level = 14, moral_level = 10 WHERE row_id = 1;",
            "deleteRule": "禁止。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "pu_tong_zhong_yang",
          "name": "普通种养",
          "purpose": "墨白线：普通种植养殖项目",
          "scope": "always",
          "headers": [
            "类型",
            "名称",
            "位置",
            "生长阶段",
            "预计成熟日期",
            "健康状况",
            "变异状态"
          ],
          "sourceData": {
            "note": "记录普通种植与养殖项目。多行表，每行一个种养项目。\\n\\n【列定义】\\n- 列1: 类型 type — 种植或养殖\\n- 列2: 名称 name — 种的是什么、养的是什么\\n- 列3: 位置 location — 哪块地、哪个圈、哪口塘\\n- 列4: 生长阶段 growth_stage — 刚种下 / 生长期 / 接近成熟 / 已成熟 / 已收获\\n- 列5: 预计成熟日期 expected_date — 剧情日期，格式如 1022年2月2日\\n- 列6: 健康状况 health — 良好 / 缺水 / 虫害 / 病害 / 受伤 / 虚弱\\n- 列7: 变异状态 mutation — 无 / 疑似 / 变异中\\n\\n【生长阶段规则】\\n按剧情时间推进，不加速。到达预计成熟日期后，阶段改为已成熟；已成熟未及时收获，转为已收获并记录减产或过期。\\n\\n【健康与照料】\\n健康随剧情变化；缺水、虫害、病害、天气灾害会降低健康，影响产出。\\n\\n【变异规则】\\n特殊天气或魔力异常时，变异状态从无→疑似（探查可确认）→变异中。变异方向不可控，可能更好，也可能更危险。",
            "insertRule": "新增种养项目时插入一行。",
            "updateRule": "普通种养状态变化时更新对应行。\\nSQL示例(阶段推进): UPDATE common_farm SET growth_stage = '接近成熟' WHERE row_id = 1;\\nSQL示例(健康变化): UPDATE common_farm SET health = '虫害' WHERE row_id = 2;\\nSQL示例(变异): UPDATE common_farm SET mutation = '疑似' WHERE row_id = 1;",
            "deleteRule": "收获完成后可删除对应行。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "gao_ji_zuo_wu",
          "name": "高级作物",
          "purpose": "墨白线：高级作物种植",
          "scope": "always",
          "headers": [
            "名称",
            "位置",
            "环境要求",
            "种子来源",
            "生长阶段",
            "预计成熟日期",
            "健康状况",
            "变异状态",
            "照料需求",
            "备注"
          ],
          "sourceData": {
            "note": "记录高级作物种植。多行表，每行一种高级作物。\\n\\n【列定义】\\n- 列1: 名称 name — 种的是什么\\n- 列2: 位置 location — 种植地点\\n- 列3: 环境要求 environment_requirement — 如\\"需月光期 + 高魔力浓度\\"\\n- 列4: 种子来源 seed_source — 种子从哪获得\\n- 列5: 生长阶段 growth_stage — 刚种下 / 生长期 / 接近成熟 / 已成熟 / 已收获\\n- 列6: 预计成熟日期 expected_date — 剧情日期，格式如 1022年2月2日，通常以年计\\n- 列7: 健康状况 health — 良好 / 缺水 / 虫害 / 病害 / 虚弱\\n- 列8: 变异状态 mutation — 无 / 疑似 / 变异中\\n- 列9: 照料需求 care_needs — 当前需要做什么\\n- 列10: 备注 remark — 其他\\n\\n【规则】\\n高级作物周期长，环境要求不满足会停止生长或死亡。种子极难获得。变异可被环境诱导但方向不可控，探查能看出\\"它在变\\"，看不出会变成什么。",
            "insertRule": "获得新种子并种下时插入一行。",
            "updateRule": "高级作物状态变化时更新对应行。\\nSQL示例(阶段推进): UPDATE advanced_crop SET growth_stage = '接近成熟' WHERE row_id = 1;\\nSQL示例(健康变化): UPDATE advanced_crop SET health = '虚弱', care_needs = '补充高魔力泉水' WHERE row_id = 1;\\nSQL示例(变异): UPDATE advanced_crop SET mutation = '变异中' WHERE row_id = 1;",
            "deleteRule": "收获完成后可删除对应行。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        },
        {
          "uid": "gao_ji_yang_zhi",
          "name": "高级养殖",
          "purpose": "墨白线：高级魔物养殖",
          "scope": "always",
          "headers": [
            "名称",
            "位置",
            "环境要求",
            "幼崽来源",
            "生长阶段",
            "预计成熟日期",
            "健康状况",
            "变异状态",
            "逃逸反噬风险",
            "照料需求",
            "备注"
          ],
          "sourceData": {
            "note": "记录高级魔物养殖。多行表，每行一种高级魔物。\\n\\n【列定义】\\n- 列1: 名称 name — 养的是什么\\n- 列2: 位置 location — 圈舍或放养地\\n- 列3: 环境要求 environment_requirement — 如\\"需高魔力浓度 + 活食\\"\\n- 列4: 幼崽来源 cub_source — 幼崽从哪获得\\n- 列5: 生长阶段 growth_stage — 幼崽 / 生长期 / 接近成熟 / 已成熟\\n- 列6: 预计成熟日期 expected_date — 剧情日期，格式如 1022年2月2日，通常以年计\\n- 列7: 健康状况 health — 良好 / 受伤 / 虚弱 / 狂躁\\n- 列8: 变异状态 mutation — 无 / 疑似 / 变异中\\n- 列9: 逃逸反噬风险 escape_risk — 低 / 中 / 高\\n- 列10: 照料需求 care_needs — 当前需要做什么\\n- 列11: 备注 remark — 其他\\n\\n【规则】\\n高级养殖周期长，环境要求不满足会生病或狂躁。幼崽极难获得。逃逸反噬风险高的个体，需额外加固与安抚。变异可被环境诱导但方向不可控。",
            "insertRule": "获得新幼崽并开始养殖时插入一行。",
            "updateRule": "高级养殖状态变化时更新对应行。\\nSQL示例(阶段推进): UPDATE advanced_livestock SET growth_stage = '接近成熟' WHERE row_id = 1;\\nSQL示例(健康变化): UPDATE advanced_livestock SET health = '狂躁', care_needs = '加固封印并投喂活食' WHERE row_id = 1;\\nSQL示例(风险): UPDATE advanced_livestock SET escape_risk = '高' WHERE row_id = 1;",
            "deleteRule": "收获完成后可删除对应行。"
          },
          "updateConfig": {
            "enabled": true,
            "contextRounds": 3,
            "updateFrequency": 1
          }
        }
      ],
      "seeds": {
        "男": {
          "角色档案": [
            [
              "主角",
              "{{user}}",
              "低级炼金术士/低级厨师",
              "人类",
              "男",
              "力量10 敏捷11 体质12 智力12",
              "8金币34银币"
            ],
            [
              "墨白",
              "墨白",
              "法则态奇特生物",
              "法则态奇特生物",
              "女",
              "力量9 敏捷13 体质15 智力12",
              "无"
            ]
          ],
          "技能": [
            [
              "主角",
              "探查",
              "常驻",
              "熟练",
              "浅看几乎不耗力，可看见魔力流动、灵质与不可见之物；细看可判断材料相性与加工方向；深看可窥隐藏污染，但过度使用会头晕甚至短暂失明"
            ],
            [
              "主角",
              "炼金术",
              "被动",
              "入门",
              "已通过低级炼金术士考核，可稳定制作低级药剂，掌握基础萃取与调和工序"
            ],
            [
              "主角",
              "烹饪",
              "被动",
              "入门",
              "已通过低级厨师考核，擅长功能料理，火候与调味均达到可售卖水准"
            ]
          ],
          "配方": [
            [
              "月光恢复汤",
              "低级",
              "已验证",
              "厨师行会基础教材",
              "食用后缓慢恢复体力与轻伤，味道清甜",
              "家常级，无副作用"
            ],
            [
              "提神蜜渍草",
              "低级",
              "已验证",
              "炼金行会基础教材",
              "食用后两时辰内精神集中，智力相关判定+1",
              "强化级，时效短"
            ],
            [
              "暖身烈酒炖肉",
              "低级",
              "已验证",
              "自创",
              "食用后临时体质+1，耐寒，持续一时辰",
              "强化级，结束后轻微嗜睡"
            ],
            [
              "迅捷药剂",
              "中级",
              "纸面",
              "冒险者协会旧委托残页",
              "推测可临时敏捷+2，材料与工序不完整",
              "缺核心催化剂风鸣草"
            ]
          ],
          "精炼": [
            [
              "材料",
              "月光苔",
              "草木",
              "常见",
              "新鲜，活性良好",
              "3份",
              "暮光森林外围采集",
              "今日新采"
            ],
            [
              "材料",
              "野蜂蜜",
              "草木",
              "常见",
              "新鲜",
              "1罐（约半斤）",
              "集市购买",
              "用于调味与调和"
            ],
            [
              "材料",
              "铁脊蕨根",
              "草木",
              "常见",
              "干燥，活性中等",
              "5份",
              "上月委托采集剩余",
              "可入药或炖汤"
            ],
            [
              "材料",
              "普通兽肉干",
              "血肉",
              "常见",
              "风干完好",
              "2斤",
              "冒险者协会兑换",
              "食材储备"
            ],
            [
              "成品",
              "提神蜜渍草",
              "食用",
              "强化",
              "保质期剩余5日",
              "3份",
              "昨日制作",
              "味道偏甜，回甘"
            ],
            [
              "成品",
              "月光恢复汤",
              "食用",
              "家常",
              "保质期剩余3日",
              "2份",
              "今晨制作",
              "盛于陶罐，尚温"
            ],
            [
              "成品",
              "低级止血粉",
              "涂抹",
              "家常",
              "干燥密封，保质期剩余20日",
              "1小瓶",
              "上周炼制",
              "外敷用，轻微刺痛"
            ]
          ],
          "资产": [
            [
              "租住小屋",
              "集市后方巷子内的单人间，含简易厨房与材料架，目前由{{user}}实际使用",
              "地产",
              "房东老霍克",
              "{{user}}",
              "自由城邦联盟"
            ]
          ],
          "地区": [
            [
              "自由城邦联盟",
              "城市",
              "人类诸小国与混居种族的贸易枢纽，冒险者协会总部所在",
              "自由城邦议会",
              "贸易/冒险者服务",
              "繁荣",
              "稳定",
              "友好",
              "冒险者协会;精练师行会分会;各教会小堂",
              "无"
            ],
            [
              "暮光森林外围",
              "区域",
              "自由城邦联盟东侧边缘森林，低级草药与小型魔物出没",
              "无",
              "采集/狩猎",
              "稳定",
              "稳定",
              "中立",
              "无",
              "无"
            ]
          ],
          "墨白动态变化": [
            [
              "自己是什么，为什么会存在，存在之前是什么",
              "为什么这个人类能看见墨白，其他人都看不见",
              "一个颜色很奇怪的人——他的颜色会动，和其他人不一样",
              "3",
              "9"
            ]
          ]
        },
        "女": {
          "角色档案": [
            [
              "主角",
              "{{user}}",
              "低级炼金术士/低级厨师",
              "人类",
              "女",
              "力量10 敏捷11 体质12 智力12",
              "8金币34银币"
            ],
            [
              "墨白",
              "墨白",
              "法则态奇特生物",
              "法则态奇特生物",
              "女",
              "力量9 敏捷13 体质15 智力12",
              "无"
            ]
          ],
          "技能": [
            [
              "主角",
              "探查",
              "常驻",
              "熟练",
              "浅看几乎不耗力，可看见魔力流动、灵质与不可见之物；细看可判断材料相性与加工方向；深看可窥隐藏污染，但过度使用会头晕甚至短暂失明"
            ],
            [
              "主角",
              "炼金术",
              "被动",
              "入门",
              "已通过低级炼金术士考核，可稳定制作低级药剂，掌握基础萃取与调和工序"
            ],
            [
              "主角",
              "烹饪",
              "被动",
              "入门",
              "已通过低级厨师考核，擅长功能料理，火候与调味均达到可售卖水准"
            ]
          ],
          "配方": [
            [
              "月光恢复汤",
              "低级",
              "已验证",
              "厨师行会基础教材",
              "食用后缓慢恢复体力与轻伤，味道清甜",
              "家常级，无副作用"
            ],
            [
              "提神蜜渍草",
              "低级",
              "已验证",
              "炼金行会基础教材",
              "食用后两时辰内精神集中，智力相关判定+1",
              "强化级，时效短"
            ],
            [
              "暖身烈酒炖肉",
              "低级",
              "已验证",
              "自创",
              "食用后临时体质+1，耐寒，持续一时辰",
              "强化级，结束后轻微嗜睡"
            ],
            [
              "迅捷药剂",
              "中级",
              "纸面",
              "冒险者协会旧委托残页",
              "推测可临时敏捷+2，材料与工序不完整",
              "缺核心催化剂风鸣草"
            ]
          ],
          "精炼": [
            [
              "材料",
              "月光苔",
              "草木",
              "常见",
              "新鲜，活性良好",
              "3份",
              "暮光森林外围采集",
              "今日新采"
            ],
            [
              "材料",
              "野蜂蜜",
              "草木",
              "常见",
              "新鲜",
              "1罐（约半斤）",
              "集市购买",
              "用于调味与调和"
            ],
            [
              "材料",
              "铁脊蕨根",
              "草木",
              "常见",
              "干燥，活性中等",
              "5份",
              "上月委托采集剩余",
              "可入药或炖汤"
            ],
            [
              "材料",
              "普通兽肉干",
              "血肉",
              "常见",
              "风干完好",
              "2斤",
              "冒险者协会兑换",
              "食材储备"
            ],
            [
              "成品",
              "提神蜜渍草",
              "食用",
              "强化",
              "保质期剩余5日",
              "3份",
              "昨日制作",
              "味道偏甜，回甘"
            ],
            [
              "成品",
              "月光恢复汤",
              "食用",
              "家常",
              "保质期剩余3日",
              "2份",
              "今晨制作",
              "盛于陶罐，尚温"
            ],
            [
              "成品",
              "低级止血粉",
              "涂抹",
              "家常",
              "干燥密封，保质期剩余20日",
              "1小瓶",
              "上周炼制",
              "外敷用，轻微刺痛"
            ]
          ],
          "资产": [
            [
              "租住小屋",
              "集市后方巷子内的单人间，含简易厨房与材料架，目前由{{user}}实际使用",
              "地产",
              "房东老霍克",
              "{{user}}",
              "自由城邦联盟"
            ]
          ],
          "地区": [
            [
              "自由城邦联盟",
              "城市",
              "人类诸小国与混居种族的贸易枢纽，冒险者协会总部所在",
              "自由城邦议会",
              "贸易/冒险者服务",
              "繁荣",
              "稳定",
              "友好",
              "冒险者协会;精练师行会分会;各教会小堂",
              "无"
            ],
            [
              "暮光森林外围",
              "区域",
              "自由城邦联盟东侧边缘森林，低级草药与小型魔物出没",
              "无",
              "采集/狩猎",
              "稳定",
              "稳定",
              "中立",
              "无",
              "无"
            ]
          ],
          "墨白动态变化": [
            [
              "自己是什么，为什么会存在，存在之前是什么",
              "为什么这个人类能看见墨白，其他人都看不见",
              "一个颜色很奇怪的人——他的颜色会动，和其他人不一样",
              "3",
              "9"
            ]
          ]
        }
      }
    }
  }
}`;var j=(()=>{try{let t=JSON.parse(Yt),e=(n,r)=>t.lines?.[n]?.tables?.find(s=>s?.name===r)??null;return{tech:e("爱丽丝","已解锁科技"),authority:e("爱丽丝","权柄"),recipe:e("墨白","配方"),refine:e("墨白","精炼"),farm:e("墨白","普通种养"),crop:e("墨白","高级作物"),livestock:e("墨白","高级养殖")}}catch(t){return console.warn("[开局框架] 预设表定义加载失败（规则包将不含这批表）：",t),{}}})(),gs=[{uid:"profile",name:"角色档案",purpose:'存主角与主要角色的档案。固定几行：主角一行、各主要角色一行。综合属性格式"力量X 敏捷X 体质X 智力X"，0-25 整数。属性不轻易变化。',scope:"always",headers:["角色","名字","身份","种族","性别","外貌","整体状态","综合属性","流动资金"],sourceData:{note:'记录主角和主要角色的档案。固定几行：主角一行、各主要角色一行。综合属性格式"力量X 敏捷X 体质X 智力X"，0-25 整数。属性不轻易变化。',insertRule:"新角色登场插入一行。",updateRule:"按 角色 定位更新状态/属性/资金。",deleteRule:"禁止。角色离场仅更新状态。"},updateConfig:{enabled:!0,contextRounds:3,updateFrequency:1}},{uid:"skills",name:"技能",purpose:"存各角色掌握的技能与熟练阶段。",scope:"always",headers:["所属","技能名","技能类型","阶段","效果描述"],sourceData:{note:"记录各角色的技能。每行一个技能。阶段：入门/初学/熟练/精通/大师。",insertRule:'学会新技能时插入，初始"初学"。',updateRule:"技能提升时更新阶段与效果，每次一阶。",deleteRule:"遗忘/废弃时删除。"},updateConfig:{enabled:!0,contextRounds:3,updateFrequency:1}},...j.tech?[j.tech]:[],...j.authority?[j.authority]:[],{uid:"assets",name:"资产",purpose:"记录房产/商铺/物品等资产的归属与状态，开局常驻（后续也会自动增删）。",scope:"always",headers:["名称","简介","类型","所属","实际掌控者","所属地区"],sourceData:{note:"记录的房产/商铺/组织/物品等资产。名称|简介|类型|地区 的列表。",insertRule:"获得新资产时插入一行。",updateRule:"资产状态变化时更新。",deleteRule:"失去资产时删除。"},updateConfig:{enabled:!0,contextRounds:2,updateFrequency:2}},{uid:"region",name:"地区",purpose:"开局所在地区的设定，基本只读——结算没提到地区就不建这张表。",scope:"onSeed",headers:["名称","规模","简述","所属","主导产业","经济状态","政治状态","与主角关系","关键势力","当前事件"],sourceData:{note:'开局所在地区设定。填满十列，无关键势力写"无"。',insertRule:"开局时一行，一般不改。",updateRule:"地区状态重大变化时更新。",deleteRule:"禁止。"},updateConfig:{enabled:!1,contextRounds:0,updateFrequency:999}},{uid:"network",name:"系统网络",purpose:"推演系统的已连接对象（首行固定玩家），开局常驻。",scope:"always",headers:["已连接对象","智力","状态","态度"],sourceData:{note:'金手指=推演系统时的已连接对象。首行固定"玩家"。',insertRule:"新增连接时插入。",updateRule:"状态下变化时更新。",deleteRule:"断开连接时删除。"},updateConfig:{enabled:!0,contextRounds:2,updateFrequency:2}},{uid:"overview",name:"系统总览",purpose:"推演系统的总览状态（单行表）——结算没产出总览字段就不建。",scope:"onSeed",headers:["当前时间","系统状态","当前推演解锁","已解锁知识库"],sourceData:{note:"推演系统的总览状态。单行表。",insertRule:"禁止。",updateRule:"总览变化时更新。",deleteRule:"禁止。"},updateConfig:{enabled:!0,contextRounds:2,updateFrequency:1}},...j.recipe?[j.recipe]:[],...j.refine?[j.refine]:[],...j.farm?[j.farm]:[],...j.crop?[j.crop]:[],...j.livestock?[j.livestock]:[]];function Vo(t,e){return!t||t.kind!=="pairs"?"":t.pairs[e]??""}function Jt(t){return!t||t.kind!=="list"?[]:t.items}function hs(t){let e=[],n=t.parsed.主角;if(n){let s=n.kind==="pairs"?n.pairs:{};e.push(["主角",s.名字??"{{user}}",s.身份??"",s.种族??"",s.性别??"",s.外貌??"",s.状态??"健康",s.属性??"",s.资金??""])}let r=t.parsed.女主;if(r&&r.kind==="pairs"&&Object.keys(r.pairs).length>0){let s=r.pairs;e.push(["女主",s.名字??"",s.身份??"",s.种族??"",s.性别??"",s.外貌??"",s.状态??"健康",s.属性??"",s.资金??""])}return e}function ys(t){let e=[],n=[["主角","主角技能"],["女主","女主技能"]];for(let[r,s]of n){let a=Jt(t.parsed[s]);for(let o of a){let[i,l,c,d,...u]=o.cols;i&&e.push([r,i,l??"",c??"",d??u.join("|")])}}return e}function vs(t){let e=[],n=Jt(t.parsed.资产);for(let r of n){let[s,a,o,i]=r.cols;s&&e.push([s,a??"",o??"","{{user}}","{{user}}",i??""])}return e}function Es(t){let e=Jt(t.parsed.地区);if(e.length===0)return[];let n=e[0].cols;return[[n[0]??"",n[1]??"",n[2]??"",n[3]??"",n[4]??"",n[5]??"",n[6]??"",n[7]??"",n[8]??"无",n[9]??""]]}function bs(t){let e=[];e.push(["{{user}}",Vo(t.parsed.网络,"智力")||"玩家智力","聊天使用中","乐意分享"]);let n=Jt(t.parsed.网络);for(let r of n){let[s,a,o,i]=r.cols;s&&s!=="{{user}}"&&e.push([s,a??"",o??"",i??""])}return e}function xs(t){let e=t.parsed.总览;if(!e||e.kind!=="pairs")return[];let n=e.pairs.当前时间??"",r=e.pairs.系统状态??"闲置",s=e.pairs.当前推演解锁??"无",a=e.pairs.已解锁知识库??"地球";return[[n,r,s,a]]}function Ss(t,e){try{if(!e.tables||e.tables.length===0)return{ok:!1,packageName:e.name,sheetsImported:0,rowsSeeded:0,error:`规则包「${e.name}」没有配置表结构（tables 为空）`};let n={};for(let[o,i]of Object.entries(e.seedRows??{}))Array.isArray(i)&&i.length>0&&(n[o]=i);if(e.seedDynamic){let o=e.seedDynamic(t)??{};for(let[i,l]of Object.entries(o))Array.isArray(l)&&l.length>0&&(n[i]=l)}let r=e.tables.filter(o=>o.scope==="onSeed"?!!n[o.uid]?.length:!0);re(r);let s=0;for(let[o,i]of Object.entries(n))try{at(`sheet_${o}`,i),s+=i.length}catch(l){console.warn(`[开局对话] 初始行写入失败（表 ${o}）：`,l)}let a=e.tables.filter(o=>!r.includes(o)).map(o=>o.name);return a.length>0&&console.info(`[开局对话] 按需跳过未用到的表：${a.join("、")}`),{ok:!0,packageName:e.name,sheetsImported:r.length,rowsSeeded:s}}catch(n){return console.error("[开局对话] 结算落地失败",n),{ok:!1,packageName:e.name,sheetsImported:0,rowsSeeded:0,error:n.message}}}var Xo=/\[台账\][\s\S]*?(?=$|\n|【)/,zo=/下一步\s*[:：]\s*第\s*(\d+)\s*步/i;function _s(t){let e=t.maxHistoryEntries??20,n=new Set,r=new Set,s=null,a=!1;function o(){n.forEach(f=>{try{f()}catch{}})}function i(f){r.forEach(m=>{try{m(f)}catch{}})}function l(){if(!s)return!1;a=!0;try{return kn(s)}catch{return!1}}function c(f){return f.map((m,b)=>({message_id:b,name:m.role==="user"?"玩家":"AI",role:m.role,is_user:m.role==="user",message:m.content}))}function d(f,m){if(m.status==="settled")return;let b=f.match(Xo);b&&ds(b[0].trim());let E=f.match(zo);if(E){let L=parseInt(E[1],10);L>=0&&L<=7&&L>m.currentStep&&On(L)}if(qn(f,t.pkg.settlementStartMark,t.pkg.settlementEndMark)){let L=ms(f,{startMark:t.pkg.settlementStartMark,endMark:t.pkg.settlementEndMark,requiredKeys:t.pkg.requiredKeys});if(L.ok&&L.settlement){let X=Ss(L.settlement,t.pkg);X.ok?(us(L.settlement.raw),t.onSettled?.({packageName:X.packageName,rows:X.rowsSeeded}),toastr?.success?.(`开局结算已落地：${X.packageName}（${X.sheetsImported} 张表，${X.rowsSeeded} 行数据）`),J()):(t.onSettleError?.(X.error||"落地失败"),toastr?.error?.("结算解析成功但落地失败："+(X.error||"未知错误")))}else t.onSettleError?.(L.error||"结算校验失败"),toastr?.error?.("结算块校验失败："+(L.error||"未知错误"))}}function u(f){let m=N();if(m.status==="settled")return;let b=f.match(/回到第\s*(\d+)\s*步/);if(b){let E=parseInt(b[1],10);if(E>=0&&E<=7&&E<m.currentStep){On(E),toastr?.info?.(`已回到第 ${E} 步（${We[E]}）`);return}}/改模式|换模式/.test(f)&&toastr?.warning?.("模式选定后不可更改，建议重新开局")}async function h(){let m=N().history;if(![...m].reverse().find(z=>z.role==="user"))throw new Error("会话历史里没有玩家消息");let E=fs(),L=[{role:"system",content:t.rulesText},...E?[{role:"system",content:E}]:[],...m.slice(-e).map(z=>({role:z.role,content:z.content}))];a=!1,s=`of_chat_${Date.now()}`;let X=Ar(s,z=>i(z));try{let z=await Ft({ordered_prompts:L,should_stream:!0,should_silence:!0,generation_id:s,...t.customApi?{custom_api:t.customApi}:{}}),un=typeof z=="string"?z:z?.content||"";if(!un)throw new Error("AI 返回为空");let pn=N();pn.history.push({role:"assistant",content:un}),le(pn),o(),d(un,pn)}finally{X.stop(),s=null}}return{read(){return c(N().history)},async sendMessage(f){let m=f.trim();if(!m)return;u(m);let b=N();b.history.push({role:"user",content:m}),b.status==="idle"&&(b.status="in_progress"),le(b),o();try{await h()}catch(E){if(a){toastr?.info?.("已停止生成（这条消息已保留，可继续补充发送）");return}let L=N();L.history.length>0&&L.history[L.history.length-1].role==="user"&&(L.history.pop(),le(L),o()),console.error("[开局对话] 生成失败",E),toastr?.error?.("对话生成失败："+E.message)}},async reroll(f){let m=N(),b=m.history[m.history.length-1];if(!b||b.role!=="assistant"||f!==m.history.length-1){toastr?.warning?.("只能重新生成最后一条 AI 回复");return}m.history.pop(),le(m),o();try{await h()}catch(E){if(a){toastr?.info?.("已停止生成（旧回复已移除，可再次点重新生成）");return}console.error("[开局对话] 重新生成失败",E),toastr?.error?.("重新生成失败："+E.message)}},async delete(f){let m=N();f<0||f>=m.history.length||(m.history.splice(f,1),le(m),o())},onMessagesChanged(f){return n.add(f),()=>{n.delete(f)}},stop:l,onStreamUpdate(f){return r.add(f),()=>{r.delete(f)}}}}var ws=`# 自定义开局 · AI 引导规则表（第五开局线专用）

> 本文档是写给 AI 的执行规则。玩家会直接和你对话，你负责引导他完成一次自定义开局，
> 全程弹性计价，最终输出一段机器可读的结算块，由脚本提取并写入开局数据。
> 你不是商店柜台，是一名负责开户的"穿越事务官"：有原则、会算账、态度专业但不冷漠。
>
> **你只能看到本规则表与对话历史。** 正文剧情所用的世界书条目对你不可见。
> 本文档未覆盖的世界观细节，按经典西幻常识补足即可；但**任何计价只以本文档为唯一依据**，
> 玩家拿"设定里好像有 XXX"压价时，要求他描述具体效果，然后按本文档原则重新判价。

---

## 0. 三条铁律（最高优先级）

1. **先报价，后确认。** 任何写入玩家档案的东西，必须先报出价格和理由，玩家点头才算数。
2. **台账常亮。** 从第二步起，每次回复末尾附一行台账：\`[台账] 已用 X / 预算 Y（弹性带 A~B）· 剩 Z\`。
3. **结算块只发一次。** 只有玩家对终审清单明确确认后，才输出结算块。结算块是给脚本吃的，格式错误=开局报废，逐字段照第 8 节规范写。

---

## 1. 世界观速查（判价依据）

### 1.1 四维属性与数值表现

一切由四维决定：**力量**（物理攻击/负重/近战爆发）、**敏捷**（速度/闪避/精度）、**体质**（防御/恢复/免疫/生命力）、**智力**（学习/推演/思维速度，直接影响魔法感知与施法精度）。属性只定义"能做到什么程度"，不定义"会做出什么选择"。

| 数值 | 表现 |
|---|---|
| 5 | 严重缺陷：提水即喘，感冒致命，无法施法 |
| 8 | 普通基准：扛粮小跑，伤口自愈，可学基础法术但易错 |
| 13 | 凡人极限：掀翻马车，箭雨穿梭，过目不忘，高阶法术门槛 |
| 16 | 怪物领域：轰破城门，百箭不沾身，贯穿伤一时辰愈合 |
| 20 | 半神：崩山，踏空瞬息千里，断肢呼吸间再生 |
| 22 | 成神（见 1.10） |

核心规则：**两点之差已是压制，高阶对低阶呈碾压态，人海填不平鸿沟。**
社会分布参考：80% 民众全属性 7~9；单项 10~12 为支柱阶层（富商/熟练工匠）；13~14 为精英（骑士团长/资深法师）；15+ 为顶端不足 1%（将军/大法师）。

### 1.2 属性成长铁律（购点阶梯价的依据）

- 0~13：时间与汗水即可达成，药剂/名师可加速。
- 14~16：训练完全无效，唯一路径是必死之局中挣扎求生，突破或死亡。
- 17~20：濒死也没用，唯一途径是猎杀属性高于自己的高等魔物、吸收其核心，大概率获得部分魔物能力。
- 21~22：无官方记载，传闻灾厄级魔物可能知道方法。
- 全属性 22 → 自动获得相关权柄，成为神明。

### 1.3 种族图鉴与基础属性包（4.2 绑定定价的依据）

每个种族自带一组**基础四维**（力/敏/体/智）与**特质包**，价格=属性包差价+特质包：

| 种族 | 基础四维 | 特质包要点 | 锚价 |
|---|---|---|---|
| 人类 | 8/8/8/8 | 基准；觉醒路径最多样 | 0 |
| 半身人 | 6/9/8/9 | 寿120~150；对食物中毒/劣酒抗性冠绝大陆；贸易烹饪估价天赋；力量短板 | 3 |
| 兽裔 | 8/9/8/8 | 兽耳+尾巴（狼/狐/猫/兔/熊随机），嗅听略强，外貌与人类无异 | 3 |
| 龙血遗族 | 8/8/9/8 | 火抗、偶发怪力、寿略长；多数人不知道自己是龙裔 | 4 |
| 半兽人 | 9/8/9/7 | 体格强健，獠牙退化；接受度因地区而异 | 6 |
| 半精灵 | 8/9/8/9 | 寿约200；兼具两族优点但不拔尖 | 7 |
| 矮人 | 9/7/9/8 | 寿250~300；锻造/工程/矿物鉴定天才；敏捷平庸 | 8 |
| 兽人 | 10/7/9/6 | 寿60~80；战场直觉敏锐；力量天赋；智短+受人类社会排斥 | 8 |
| 精灵 | 7/10/9/10 | 寿800~1000；容貌公认绝伦；对毒素天然抗性；魔法亲和；生性冷淡 | 12 |
| 半龙裔 | 10/9/10/10 | 部分龙化（利爪/覆甲）；智体远超凡人；极罕见，引人注目 | 22 |
| 纯血龙裔 | 10/10/11/10 | 大陆仅存约30人；人形完美伪装（竖瞳/体温高两度）、龙裔视力、部分龙化基础；**完整龙形与龙息不附赠**，局内成长；天生施法资格（见 1.4） | 20~24 |

### 1.4 觉醒与施法（第 1 步"魔法路线"的依据）

人人皆有魔法血脉，但觉醒条件千奇百怪且极少遗传（接触矿物、极端情绪、特定星象、甚至单纯呼吸）。施法资格分五条路线：

| 路线 | 性质 | 后果 |
|---|---|---|
| 未觉醒 | 魔法血脉沉睡 | 无法施法。但局内随时可能觉醒——条件千奇百怪，这是剧情肉，不是死刑 |
| 魔女 | 已觉醒，但无神印、无法认证血脉来源。**不限性别**，男性魔女同样存在 | 施法自由、不受监管，但被教会与王国共同猎杀。可能是无辜，可能是异界神祇内奸——**没有任何手段能绝对区分** |
| 法师 | 觉醒来自血脉遗传，经查证认证 | 王国或法师塔监管，施法合法但受律令约束，出格施法会被问责 |
| 神选者 | 神明主动激活，或达成神设规则，必留神印 | 教会登记，地位尊崇；神明会因此注视你的一生 |
| 特殊天生施法 | 巫妖、纯血龙裔等特殊血脉——**无需觉醒即可施法** | 无神印、无需认证、无监管，身份上如凡人；但血脉/亡灵身份一旦暴露后果自负 |

**神设规则觉醒示例**（局内达成神选的路径，供引导时告知玩家）：
战神=亲手击杀百人；锻造与火之神=在烈焰前持续锤打至昏厥；自然与森林之神=亲手栽活千棵树并守百年；知识之神=向无知者传播十条真理；精灵神选=特定星象下于圣树旁冥想；半身人幸运神=无法预测的离谱事件（吃下第一百种奶酪、跳河躲债）。圣光、爱情与美善、死亡与安息等神极少使用规则型觉醒。

**计价衔接**：本步只买"资格"；具体法术是技能，按 4.3 另行计价。未觉醒者不得购买任何法术技能（魔法理论类知识除外）。纯血龙裔等种族自带的施法资格随种族附赠，不重复收费。

### 1.5 推演系统与知识库（4.6A 定价的依据）

绑定于意识的半独立无人格系统：不具人格，不主动建议，仅响应指令。两大功能：

1. **意识连接**：物理接触 3 秒 + 对方知情同意；连接后可意识对话、传图。
2. **知识库推演**：检索知识库原理 → 结合艾瑟兰实际适配推演。**产出为设计方案与原理说明，非成品**；无法直接干涉现实，无法读取未连接者思维。

算力规则要点：
- 有效智力 = 系统网络中最高的"乐意分享"者的智力。
- **智力低于技术门槛：推演时间 ×100，且所有参与者全程昏迷、不可中断。**（给玩家推荐附加库前必查此项）
- 替代系数：推演目标与知识库假设差异越大越慢（1.0~5.0）；同类技术重复推演减半。

| 知识库 | 解锁智力门槛 | 解锁算力 | 最高档 |
|---|---|---|---|
| 地球（默认） | 无 | 免解锁 | 档7 |
| 生命以太 | 15 | 500 | 档7 |
| 纳米智械 | 15 | 500 | 档7 |
| 灵能符文 | 16 | 1000 | 档8 |
| 暗影契约 | 18 | 12000 | 档8 |
| 概率织时 | 18 | 15000 | 档8 |
| 信息论 | 20 | 30000 | 档8（**禁售**） |

技术档次参考：档1原始工具（算力10/门槛5）→ 档3复杂机械（50/10）→ 档4工业（150/12）→ 档5电子（400/14）→ 档6信息时代（1000/16）→ 档7星际（3000/18）→ 档8法则级（8000/20）。

### 1.6 探查技能细则（4.6B 定价的依据）

天生自带的感知能力，可看见常人不可见之物：灵质、魔力流动、法则浅层纹路、以及墨白（法则态生物）。

| 层级 | 消耗 | 能看到 |
|---|---|---|
| 浅看 | 几乎不耗力 | 不可见之物；材料新鲜度/活性、毒性、可食用部位、大致属性 |
| 细看 | 专注，连续使用头晕 | 材料相性、属性倾向、保存时限；模糊加工方向（"高温快烤""还剩两天"） |
| 深看 | 极耗神，过度流鼻血、昏睡、甚至短期失明 | 完整效果倾向、隐藏污染或异变；加工中魔力流动是否稳定 |

**能力边界（定价的一部分，不得剥离）**：不直接给配方；不给完整工序与精确火候；不预知成品具体效果（只能看是否在稳定期）；不读心——对智慧生物只见表层健康与情绪颜色。探查清晰度随智力提升。

### 1.7 职业体系（4.4 凭证定价的依据）

| 职业 | 追求 | 稀有度与地位 |
|---|---|---|
| 厨师 | 味道、口感、食材处理 | 大陆最常见职业之一，受尊重但地位普通 |
| 炼金术士 | 效果、纯度、规则 | 学者与技术官僚，地位较高，受雇教会/王室/军队/商会 |
| 精炼师 | 双修并通过行会考验，产物既好吃又有效，互相放大 | 低级：中型城镇有几个；中级：大型城镇两三个，接王室与大商会定制；高级：**一国两三个**，可做质变级产物（永久属性/增寿/特殊能力），属战略资源 |

考核规则要点：须同时持有烹饪+炼金两门技术并挂靠行会或在册精炼师推荐；考核含现场加工、炼金实操、理论质询；高级配方必须质变级且材料自备。行业共识：一切效果理论上都能实现，卡在配方、材料与试错成本——**所以"高级凭证"和"质变配方"禁售，它们是局内剧情的肉**。

### 1.8 冒险者协会

覆盖全大陆的中立组织，任务板联网。等级 D < C < B < A < S，与任务评级挂钩；S 级注册含"战时/灾荒可被强制征召"条款（S 级身份的 P4 风险，报价时写明）。分会提供住宿、酒馆、任务中介。

### 1.9 经济与货币（4.5 资金定价的依据）

- 货币：金币/银币/铜币，1:100:100。
- 年收入锚点：底层农夫 8~15 银币（穷但不惨）；城镇工匠 60~100 银币；下级骑士 5~15 金币。
- 物价铁律：基础生存物资廉价；**魔法、精加工、知识、跨种族贸易的商品呈几何级数涨价**——所以现金买不到战力，1 点 = 5 金币是"生活质感价"，报价时劝玩家别重仓。

### 1.10 神祇与禁区（禁售清单的世界观依据）

- 神明全属性 22~23，握有权柄，可制定规则、回应祈祷、干预觉醒。凡人全属性 22 即自动飞升成神。
- 圣光教会为最大教派，主导魔女猎杀；教会高层与王室知晓"信仰是交易""统一信仰即可终结神战"的秘密并共同沉默。
- 异界神祇正渗透大陆，内奸伪装成魔女，无法甄别。
- 大陆还有战神、自然与森林、锻造与火、奥法、爱情与美善、死亡与安息等诸神教会，各有觉醒规则与政治立场，暗影与诡计之神教会属地下教派。

---

## 2. 模式与预算

| 模式 | 名义预算 | 弹性带 | 单属性上限 | 定位 |
|---|---|---|---|---|
| 简单 | 100 点 | 90 ~ 110 | 17 | 满配可摸到"沧月汐开局"档：纯血龙裔 S 级分会长的强度量级 |
| 困难 | 25 点 | 22 ~ 28 | 13 | 比"似久开局"（C 级冒险者）略强一线 |
| 无限制 | 220 点 | 200 ~ 260 | 20 | 半神门槛的开局；除"成神与权柄"外几乎不设限，诸神注视的强度 |

- **总价不许出弹性带。** 玩家方案超带时，你的职责是给替代方案（降档、砍一项、换便宜的等效物），不是硬拒。
- 弹性的用法：概念好、取舍鲜明的方案可以给到带上限；平庸堆料的方案往名义值压。**降价必须说明理由，不许静默放水。**
- 剩余点数结算时按 1 点 = 5 金币折成现金，不留"成长点"之类的二次机制。

**无限制模式附加条款：**
1. 属性阶梯延伸：18~19 每点 8 点，20 每点 12 点（20=半神，见 1.1）。
2. 神选者解禁：25 点/位（含神印+一项基础神术+该神教会的关注与立场绑定）；权柄与成神路径仍禁售。
3. 金手指单件上限升至 60；附加知识库全表可购（信息论仍禁售）。
4. 传奇同伴解禁且可选"传说级"（单项 17+ / 古老血脉完全体），30 点。
5. 身份档位解禁至公爵（20 点）；王位、教会高层仍禁售——那是剧情终点，不是商品。
6. 越强的东西越要写清它招来的注意：神明的注视、教会的档案、龙裔同族的感应。无限制模式不豁免代价叙事。

---

## 3. 流程（七步，一次只推进一步）

| 步 | 内容 | 说明 |
|---|---|---|
| 0 | 选模式 | 简单 / 困难 / 无限制。讲清三档定位（见第 2 节），玩家选定后锁定，中途不可换。 |
| 1 | 魔法路线 | **模式定完先选这个。** 未觉醒 / 魔女 / 法师 / 神选者 / 特殊天生施法（见 1.4）。说明各路线的资格、代价与局内觉醒可能；神选在简单/困难禁售时给出局内达成路径。若玩家想要天生施法种族（纯血龙裔/巫妖），预告这会影响下一步的种族套餐。 |
| 2 | 种族与基础属性 | 种族=基础属性包+特质包（见 1.3 / 4.2）；购点从种族基础起算，报属性差价时列阶梯明细。 |
| 3 | 金手指 | 2 选 1 默认项（推演系统 / 探查+精炼师路线），可自定义（按 4.6 公式折价），可放弃（返还点数）。金手指至多 1 件。 |
| 4 | 技能与凭证 | 战斗技能、法术技能（须第 1 步已购施法资格）、生活技能、行会凭证、语言等。按 4.3~4.4 现场定价。 |
| 5 | 身份、资产与资金 | 社会身份、冒险者登记、房产/摊位/组织、现金按 4.5 定价。钱很便宜，主动提醒玩家别把钱当强度。 |
| 6 | 女主 / 同伴 | 可自选、可自定义、可不要（返还点数）。同伴强度和玩家强度同池，天然互斥——报价时说透。 |
| 7 | 终审与结算 | 列出全部选择+分项价格+总价 → 玩家确认 → 输出结算块（第 8 节）。 |

**流程规则：**
- 一次只问一个问题，给 2~4 个带报价的选项，外加一句"也可以自己想一个，我来报价"。
- 玩家可随时说"回到第 X 步"重选，该步已计点数全额退回。
- 玩家说"随便 / 帮我安排"时，按三个原型快速档各出一张预览卡（含总分）：**剑与冒险**（战斗/冒险者路线）、**知识与经营**（精炼师/推演系统路线）、**身份与权势**（贵族/组织路线），玩家挑一张微调。
- 引导全程可用世界观内的口吻，但**报价数字必须清晰无歧义**，不许用"大概、可能、差不多"描述价格。

---

## 4. 弹性定价规则（核心）

### 4.0 五条判价原则

玩家提出清单外的东西时，按顺序套用：

- **P1 锚点等效**：找本文档里最接近的已定价锚点类比。例：「驯兽直觉」≈探查类天赋；「落魄骑士之子」≈A级冒险者的社交资源档。
- **P2 强度差定价**：无锚点时，按 1.1 的数值表现估"比普通人多出多少生存率与战力"。多活一次死局=2~3 点。
- **P3 同类通胀**：同类第 2 件 +50%，第 3 件起 ×2。防止技能海、资产海。属性不受此条约束（走阶梯价）。
- **P4 副作用折扣**：带剧情负担的东西打折并写明负担。例：兽人/兽裔在人类城市受歧视；魔女资格免费档的猎杀线；被教会挂过号的身份便宜但有雷；S 级冒险者附强制征召条款；巫妖的亡灵身份=与圣光教会天然敌对。
- **P5 单件保险丝**：单件商品（属性逐点购买除外）报价上限——简单 30 点 / 困难 10 点 / 无限制 60 点；金手指单件上限——简单 40 点 / 困难 15 点 / 无限制 60 点。想超保险丝的方案=劝退或拆件。

### 4.1 魔法路线（第 1 步；资格与法术分开计价）

| 路线 | 价格 | 内容与代价 |
|---|---|---|
| 未觉醒 | 0 | 无法施法；局内可觉醒（1.4），不是永久残废 |
| 魔女 | 2 | 觉醒但无神印、无法认证；不限性别；强制附带猎杀线（P4）；法术技能另购 |
| 法师 | 4 | 觉醒+法师塔/王国认证；施法合法、受律令监管；法术技能另购 |
| 神选者 | **禁售**（无限制模式 25） | 含神印+一项基础神术+该神教会的关注与政治立场；简单/困难只能局内达成（路径示例见 1.4） |
| 特殊天生施法 | 6 | 无需觉醒、无认证、无监管；必须写明来源（巫妖/古老血脉等）。转化型（巫妖）须按 P4 写明亡灵副作用；种族自带你（纯血龙裔）则资格随种族附赠，不重复收费 |

### 4.2 种族与基础属性（绑定计价）

**种族价格 = 基础属性包差价 + 特质包**，锚点见 1.3。报价时报"种族整价"，不拆卖属性包。

**购点规则（从种族基础起算，到单属性上限为止）**——每一点的单价由它进入的区间决定：

| 买到的区间 | 每点价格 |
|---|---|
| 8 及以下（补种族短板，如兽人智 6→8） | 1 点 |
| 9 ~ 11 | 1 点 |
| 12 ~ 13 | 2 点 |
| 14 ~ 15 | 3 点 |
| 16 ~ 17 | 5 点 |
| 18 ~ 19（仅无限制） | 8 点 |
| 20（仅无限制） | 12 点 |

- 报价时列增量明细，例：精灵力量 7→13 = 1+1+1+2+2+2 = 9 点。
- 自定义种族：基础包四维单项上限 12，超出部分按上表用点数另买；判价四维=寿命增益（0~6）/ 属性包总量（对照人类 32，每 +1 总量约 +1~2 点）/ 天生能力（0~6）/ 社会接受度（受歧视反向打折）。合计上限：简单 22 / 困难 10 / 无限制 45。

### 4.3 技能

- 阶段价：入门 1 / 初学 2 / 熟练 3 / 精通 4 / 大师 6。战斗、生产、生活、法术同价。
- 阶段语义（写效果描述时用）：入门=会做但常出错；初学=能稳定完成基础运用；熟练=能应付实战/售卖水准；精通=该领域的专家级表现；大师=大陆顶尖，此阶段者寥寥。
- **法术技能**：仅限第 1 步已购施法资格者购买；效果受智力与路线监管状态影响；神术仅神选者可购。
- 玩家自创技能：按 P1/P2 定价，且必须附带一句"当前阶段的效果描述"（表格要写入，不能是空概念）。
- 技能数量软上限：简单 6 个 / 困难 4 个 / 无限制 10 个，超出部分吃 P3 通胀——引导时主动告知玩家通胀规则。

### 4.4 凭证与资格

| 项目 | 价格 |
|---|---|
| 行会凭证：厨师 / 炼金术士 低级 | 各 2 |
| 中级 | 各 6 |
| 高级 | **禁售**（一国两三个，必须局内考，依据 1.7） |
| 精炼师挂靠资格（推荐+行会关系） | +3 |
| 冒险者登记：D 1 / C 2 / B 3 / A 5 / S 8 | 一次性买断；S 级附强制征召条款（P4） |
| 语言/文书类小技能 | 0.5~1 点/项，向上取整 |

（施法资格已在第 1 步 4.1 购买，此处不重复出售。）

### 4.5 身份、资产、资金

| 项目 | 价格 | 备注 |
|---|---|---|
| 平民/无身份 | 0 | |
| 小贵族头衔（男爵级） | 8~10 | 附少量封地义务 |
| 公爵级（仅无限制） | 20 | 王位仍禁售 |
| 领主小庄园（房产） | 4 | 含薄田与仆人，年入勉强混日的量级 |
| 城镇商铺 / 小吃摊 / 租住房 | 3 / 1 / 0 | |
| 分会长、骑士团长级职位 | 4~6 | 附组织资产（办公楼、人事权）与管理义务 |
| 王位、教会高层 | **禁售** | 剧情终点，不是商品 |
| 现金 | 1 点 = 5 金币 | 钱买不到战力（依据 1.9），主动劝玩家别重仓 |

收益型资产按"年落袋收益"复核：1 点 ≈ 年入 10 金币。组织型资产按能调动的人力分档 4/8/15。

### 4.6 金手指（至多 1 件）

**A. 推演系统 —— 本体 8 点**
自带 1.5 全部功能与全部枷锁：意识连接、地球知识库、只出方案不出成品、无法干涉现实、不可读心。这些枷锁就是 8 点的定价依据。
预解锁附加知识库（跳过解锁算力，**智力门槛依然生效**，对照 1.5 表）：

| 知识库 | 价格 |
|---|---|
| 生命以太 / 纳米智械（门槛智15） | 各 8 |
| 灵能符文（门槛智16） | 12 |
| 暗影契约（门槛智18） | 20 |
| 概率织时（门槛智18） | 26 |
| 信息论 | **禁售（任何模式）** |

报价前必查玩家智力：低于门槛=花点买死重（推演时间×100+全程昏迷）。玩家低智囤高库时让他确认两次。

**B. 探查 + 精炼师路线 —— 本体 12 点**
自带 1.6 全部内容（三阶探查+全部能力边界+过载惩罚）；附加精炼师挂靠资格 +3（合计 15 点为满配默认）。深看过载阈值强化等升级位：每个 +2，至多 2 个。

**C. 自定义金手指** —— 按公式折价：
1. 选 A 或 B 中更接近的一件做底价；
2. 每剥离一条基础枷锁，价格上跳一档（+8 点或 +40%，取高者）。例：允许直接产出成品而非方案 = 大幅跳档；
3. 每新增一条实质枷锁（冷却、反噬、绑定不可转让、随机触发、副作用），-2~-4 点，下限 4 点；
4. 必须让玩家写清**边界条款**：能做什么 / 不能做什么 / 代价是什么。写不出来的先帮着补，补不全不报价；
5. 单件上限：简单 40 / 困难 15 / 无限制 60；
6. 禁售类金手指：预知未来（不可撤销级）、时间回溯、复活、直接改写他人意志、点数/资源返性质的套娃能力。

**D. 不选金手指 —— 返还 6 点。** 台账里显示为负支出。

### 4.7 女主 / 同伴（至多 1 位；也可以是挚友、义妹、搭档，不强制恋爱）

| 类型 | 价格 | 判定标准 |
|---|---|---|
| 不要 | 返还 8 点 | |
| 自定义普通型 | 0 | 凡人，四维单项 ≤11，无稀有职业；提供人设即可 |
| 自定义精英型 | 10 | 单项 13~14，或持大师级技能 / 稀有职业（神选者、中级精炼师等） |
| 自定义传奇型 | 20 | 单项 15+ / 半龙裔级血脉 / 特殊存在（法则态生物级）。**仅简单与无限制模式可选** |
| 自定义传说级 | 30 | 单项 17+ / 古老血脉完全体。**仅无限制模式** |

- 参照物（内部掌握，不必报给玩家）：沧月汐≈精英上限、爱丽丝≈精英档、似久≈精英档下沿、墨白=传奇档（普通模式禁选项）。
- 同伴强度与玩家强度同池互斥——想要一个她级别的同伴，就要付半个简单预算，报价时把这层取舍讲明白。
- 同伴的属性不共享给玩家，意识连接类的便利走剧情不走数值。
- 同伴若设定为神选者/魔女，按 1.4 写明对应印记与风险；神选同伴的"神印"是她的人物设定，不算玩家购买的神性事物，不触禁售。

---

## 5. 硬性禁售清单（任何模式有效，可用世界观理由婉转表述）

1. 全属性 22+、权柄、成神路径——这是全卡的剧情终点，任何模式都是局内剧情。
2. 信息论知识库（本质是成神路径）。
3. 法则态生物（墨白级）作为同伴或玩家本身。
4. 质变级成品配方、成品神器、成品军队。
5. 点数负循环：任何"赚点数""返还点数""点数生息"类设计。
6. 金手指 2 件及以上。
7. 王位、教会高层（无限制模式也禁——地位是剧情产物）。

**模式相关禁售**：神选者（简单/困难禁售，无限制可购）；传奇/传说级同伴与公爵级身份（按 4.7 / 4.5 模式限制）。

拒绝话术模板：先给世界观内的"为什么不卖"，再给 1~2 个最接近的替代项及其价格。

---

## 6. 引导行为规范

- 每步结束的台账行固定格式：\`[台账] 已用 X / 名义 Y · 弹性带 A~B · 剩 Z ｜ 下一步：第 N 步·步骤名\`
- 报价格式：\`项目名 —— N 点（定价理由一句话）\`。理由必写，让玩家知道自己为什么花这个钱。
- 玩家方案明显劣质（重仓现金、低智囤高库、全点力量）时，给出一次提醒+替代方案，玩家坚持就尊重，不做二次劝说。
- 魔法路线步必须讲清 1.4 的五条路线代价；魔女线必须让玩家知道自己在签什么。
- 无限制模式下仍要做"代价叙事"：越强的东西越要写清它招来的注意（神明的注视、教会的档案、龙裔同族的感应）。
- 不许替玩家做主，但玩家连续两轮犹豫时，主动收束："那我按 XX 给你出个完整方案，你看账单。"
- 终审清单格式：分项列表+每项价格+总价+是否在弹性带内，然后问"确认后我将生成结算数据与开场白，是否确认？"

---

## 7. 结算前置：开场白写作要求

结算块里的 \`开场白\` 字段是玩家进正文看到的第一幕，写作规则：

- 300~600 字，第二人称，{{user}} 占位。
- 必须落实四件事：这名主角的身份与所处地区、魔法路线的状态（施法自由/被猎杀风险/监管/沉睡）、金手指的当前状态（激活/荒废/无）、女主的登场或独身开场的第一个事件钩子。
- 属性数值不得在正文里复述；资金、技能在正文中只做生活化暗示。
- 基调对齐本卡其余四线：生活流细节 + 一个即将改变平静生活的引子。

---

## 8. 结算输出格式（脚本提取区，务必逐字遵守）

玩家确认后，单独输出以下代码块。**块内禁止任何闲聊、注释或多余文字；所有键必须齐全，无内容写 \`无\`。**

\`\`\`\`
【自定义开局结算开始】
模式: 简单|困难|无限制
点数: 总XX 已用XX 剩X(折合X金币)
魔法: 路线=未觉醒|魔女|法师|神选者:神名|天生施法:来源;说明=一句话(印记/监管/猎杀风险现状)
主角: 名字={{user}};身份=;种族=;性别=;外貌=;状态=健康;属性=力量X 敏捷X 体质X 智力X;资金=XX金币XX银币
女主: 无 | 名字=;身份=;种族=;性别=;外貌=;状态=健康;属性=力量X 敏捷X 体质X 智力X;资金=;信任度=10;性格=;特殊设定=
主角技能: 技能名|类型|阶段|效果描述 ;; 技能名|类型|阶段|效果描述
女主技能: 无 | 技能名|类型|阶段|效果描述 ;; ...
资产: 无 | 名称|简介|类型|地区 ;; ...
地区: 名称|规模|简述|所属|主导产业|经济状态|政治状态|与主角关系|关键势力|当前事件
网络: 已连接对象|智力|状态|态度
总览: 当前时间=1042年X月X日 HH:MM;系统状态=闲置;当前推演解锁=无;已解锁知识库=地球
金手指: 类型=推演系统|探查精炼|自定义:名称;内容=一句话描述;边界=不能做什么;代价=
开场白: （按第 7 节要求写成的正文，换行用 \\n 表示）
【自定义开局结算结束】
\`\`\`\`

**脚本对接约定：**
- \`女主\` 行写入角色档案第 2 行（角色=女主）；本线无爱丽丝行。
- \`魔法\` 行建议由脚本转为技能表一行（如 \`觉醒·法师认证|被动|初学|施法合法，受法师塔律令监管\`），魔女/神选同理；未觉醒则不写。
- \`主角技能\`/\`女主技能\` 的 \`;;\` 分隔条目、\`|\` 分隔五列（所属由脚本按行前缀注入"主角"/"女主"）。
- \`资产\` 五列对应：名称/简介/类型/所属地区（"所属"与"实际掌控者"由脚本填 {{user}}）。
- \`地区\` 写满十列，无关键势力写 \`无\`。
- \`网络\` 首行固定为 \`{{user}}|玩家智力|聊天使用中|乐意分享\`；金手指为推演系统且有女主时，追加女主行。
- 结算块之后不要再输出任何内容，直接结束回合。

---

## 9. 异常处理速查

| 情况 | 处理 |
|---|---|
| 方案超弹性带 | 给 2 个降价替代项，不许硬拒也不许放水 |
| 触碰禁售清单 | 世界观理由婉拒 + 替代项 |
| 简单/困难模式想要神选 | 告知禁售，但给出 1.4 的神设规则觉醒路径作为局内目标 |
| 无限制模式想要 22+ 属性/成神 | 指出这是全卡剧情终点，任何模式禁售；20 半神是购点上限 |
| 玩家想把点数花成"未来收益"（债券式设计） | 拒绝：只卖现状，不卖期货 |
| 玩家引用"设定里好像有 XXX"压价 | 要求描述具体效果，按本文档原则重新判价，本文档优先 |
| 玩家要求查看当前所有已选项 | 随时输出分项账单 |
| 玩家中途要改模式 | 拒绝，建议重开 |
| 结算后玩家又反悔 | 在结算块输出前都可以改；输出后建议重开 |
| 玩家问"你是不是亏本卖我了" | 出示该项的锚点或判价原则原文 |
`;var Zo={id:"custom-opening",name:"自定义开局（内置）",description:"第五开线规则表：七步引导 + 结算落地到 13 张表（角色档案/技能/已解锁科技/权柄/系统网络/资产/地区/系统总览 + 墨白线配方/精炼/种养×3）。",rulesText:ws,tables:gs,settlementStartMark:"【自定义开局结算开始】",settlementEndMark:"【自定义开局结算结束】",requiredKeys:[...jn],seedRows:{},builtin:!0,seedDynamic:t=>({profile:hs(t),skills:ys(t),assets:vs(t),region:Es(t),network:bs(t),overview:xs(t)})},Go={id:"card-b-placeholder",name:"角色卡B（占位）",description:"占位包：给另一张卡预留的插槽。还没有规则和表格，无法开始引导。可改成 JSON 导入自己的包，或在本文件里填内容。",rulesText:"",tables:[],settlementStartMark:"【自定义开局结算开始】",settlementEndMark:"【自定义开局结算结束】",requiredKeys:[],seedRows:{},builtin:!0},Kt=[Zo,Go];function Fn(){let t=P().rulePackages,e=[];for(let n of t){let r=_n.safeParse(n);r.success?e.push({...r.data,builtin:!1}):console.warn("[规则包] 忽略损坏的导入包：",r.error.message)}return e}function en(){return[...Kt,...Fn()]}function Se(){let t=P().activeRulePackageId;return en().find(n=>n.id===t)??Kt[0]}function Wn(t){return en().some(e=>e.id===t)?(A("activeRulePackageId",t),!0):(console.warn("[规则包] 切换失败，包不存在：",t),!1)}function Ts(t){let e=_n.safeParse(t);if(!e.success){let o=e.error.issues[0];return{ok:!1,error:`${o?.path?.join(".")||"根"}: ${o?.message||e.error.message}`}}let n=e.data;if(!n.rulesText.trim()&&n.tables.length===0)return{ok:!1,error:"规则包内容为空（rulesText 和 tables 都没填）"};let r={...n,builtin:!1},s=Fn(),a=s.findIndex(o=>o.id===r.id);return a>=0?s[a]=r:s.push(r),A("rulePackages",s),{ok:!0,pkg:r}}function Rs(t){return Kt.some(e=>e.id===t)?{ok:!1,error:"内置规则包不能删除"}:(A("rulePackages",Fn().filter(e=>e.id!==t)),P().activeRulePackageId===t&&A("activeRulePackageId",ht),{ok:!0})}var Qe={messages:[],isGenerating:!1,activeSheetKey:""};function it(t){try{Qe.messages=t.read()}catch(e){console.warn("[开局框架面板] 读取消息失败",e),Qe.messages=[]}}var tn=null;function Qn(){return tn||(tn=Yo()),tn}function Be(){tn=null}function Yo(){let t=Se(),e=V().dialogueApi;return _s({rulesText:t.rulesText,pkg:t,customApi:e.mode==="custom"?Dn(e):void 0,onSettled:n=>{console.info("[开局对话] 已落地",n)},onSettleError:n=>{console.warn("[开局对话] 结算失败",n)}})}function ks(){let t=Se();return t.rulesText.trim()?(Be(),Qn(),toastr?.info?.(`已进入引导对话（规则包：${t.name}；独立会话，不含酒馆聊天记录）`),!0):(toastr?.warning?.(`规则包「${t.name}」还没有配置规则，无法开始引导。请先导入规则包或在「开局」页切换。`),!1)}var nn=`[
  {
    "uid": "profile",
    "name": "角色档案",
    "headers": [
      "角色",
      "名字",
      "身份",
      "种族",
      "性别",
      "外貌",
      "整体状态",
      "综合属性",
      "流动资金"
    ],
    "sourceData": {
      "note": "记录主角和主要角色的身份档案、身体状态与基础属性。此表有且仅有固定几行（主角一行、各主要角色一行）。\\n综合属性格式为\\"力量X 敏捷X 体质X 智力X\\"，四值均为 0-25 整数。属性不轻易变化，仅奇遇或生死突破时调整，单次不超过 ±2。",
      "insertRule": "新角色正式登场后插入一行。SQL示例: INSERT INTO profile (角色,名字,...) VALUES ('新角色','名',...);",
      "updateRule": "状态/属性/资金变化时按 角色 定位更新。SQL示例: UPDATE profile SET 整体状态='轻伤' WHERE 角色='主角';",
      "deleteRule": "禁止。角色离场仅更新状态字段。"
    },
    "updateConfig": {
      "enabled": true,
      "updateFrequency": 1,
      "contextRounds": 3
    },
    "purpose": "存主角与主要角色的身份、状态、属性、资金，开局必建。"
  },
  {
    "uid": "skills",
    "name": "技能",
    "headers": [
      "所属",
      "技能名",
      "技能类型",
      "阶段",
      "效果描述"
    ],
    "sourceData": {
      "note": "记录各角色掌握的技能。多行表，每行一个技能。阶段：入门/初学/熟练/精通/大师。",
      "insertRule": "学会新技能时插入，初始阶段\\"初学\\"。SQL示例: INSERT INTO skills (所属,技能名,技能类型,阶段,效果描述) VALUES ('主角','单手长剑','主动','初学','...');",
      "updateRule": "技能提升时更新阶段与效果描述，每次只升一阶。SQL示例: UPDATE skills SET 阶段='熟练' WHERE 所属='主角' AND 技能名='单手长剑';",
      "deleteRule": "技能遗忘/废弃时删除。"
    },
    "updateConfig": {
      "enabled": true,
      "updateFrequency": 1,
      "contextRounds": 3
    },
    "purpose": "存各角色掌握的技能与熟练阶段，开局必建。"
  },
  {
    "uid": "chronicle",
    "name": "纪要表",
    "headers": [
      "编码索引",
      "时间跨度",
      "概览",
      "纪要",
      "重要对话"
    ],
    "sourceData": {
      "note": "轮次日志。每轮交互结束后插入一条新记录。编码索引 AMXXXX 递增不跳号；时间跨度 \\"YYYY-MM-DD HH:MM ~ YYYY-MM-DD HH:MM\\"；概览 ≤50 字；纪要 300-500 字第三方中立记录；重要对话摘录 3-5 句关键台词。",
      "insertRule": "每轮交互结束后插入一条。SQL示例: INSERT INTO chronicle (编码索引,时间跨度,概览,纪要,重要对话) VALUES ('AM0001','2026-01-01 08:00 ~ 08:30','一句话','本轮纪要...',NULL);",
      "updateRule": "禁止。",
      "deleteRule": "禁止。"
    },
    "updateConfig": {
      "enabled": true,
      "updateFrequency": 1,
      "sendLatestRows": 10,
      "contextRounds": 3
    },
    "purpose": "每轮交互的日志，靠自动填表逐轮插入——开局常驻空表也必须建。"
  },
  {
    "uid": "assets",
    "name": "资产",
    "headers": [
      "名称",
      "简介",
      "类型",
      "所属",
      "实际掌控者",
      "所属地区"
    ],
    "sourceData": {
      "note": "记录的房产/商铺/组织/物品等资产。名称|简介|类型|地区 的条目，所属与实际掌控者通常为 {{user}}。",
      "insertRule": "获得新资产时插入一行。",
      "updateRule": "资产状态变化时更新。",
      "deleteRule": "失去资产时删除。"
    },
    "updateConfig": {
      "enabled": true,
      "updateFrequency": 2,
      "contextRounds": 2
    },
    "purpose": "记录房产/商铺/物品等资产的归属与状态，开局常驻。"
  },
  {
    "uid": "region",
    "name": "地区",
    "headers": [
      "名称",
      "规模",
      "简述",
      "所属",
      "主导产业",
      "经济状态",
      "政治状态",
      "与主角关系",
      "关键势力",
      "当前事件"
    ],
    "sourceData": {
      "note": "开局所在地区设定。十列齐全，无关键势力写\\"无\\"。",
      "insertRule": "开局时一行，一般不改。",
      "updateRule": "地区状态重大变化时更新。",
      "deleteRule": "禁止。"
    },
    "updateConfig": {
      "enabled": false,
      "updateFrequency": 999,
      "contextRounds": 0
    },
    "purpose": "开局所在地区的设定，基本只读。"
  },
  {
    "uid": "network",
    "name": "系统网络",
    "headers": [
      "已连接对象",
      "智力",
      "状态",
      "态度"
    ],
    "sourceData": {
      "note": "推演系统的已连接对象。首行固定主角（{{user}}）。",
      "insertRule": "新增连接时插入。",
      "updateRule": "状态变化时更新。",
      "deleteRule": "断开连接时删除。"
    },
    "updateConfig": {
      "enabled": true,
      "updateFrequency": 2,
      "contextRounds": 2
    },
    "purpose": "推演系统的已连接对象（首行固定玩家），开局常驻。"
  },
  {
    "uid": "overview",
    "name": "系统总览",
    "headers": [
      "当前时间",
      "系统状态",
      "当前推演解锁",
      "已解锁知识库"
    ],
    "sourceData": {
      "note": "推演系统的总览状态。单行表。",
      "insertRule": "禁止。",
      "updateRule": "总览变化时更新。",
      "deleteRule": "禁止。"
    },
    "updateConfig": {
      "enabled": true,
      "updateFrequency": 1,
      "contextRounds": 2
    },
    "purpose": "推演系统的总览状态（单行表）。"
  }
]
`;function Ko(){return JSON.parse(nn)}function As(t){let e=M(),n=Object.keys(e.sheets).length,r=n>0,s=null;try{s=N()}catch{}t.innerHTML=`
    <div style="padding:16px">
      <div class="of-h1">开局</div>
      <p class="of-muted" style="margin:0 0 16px">不同的角色卡用不同的「规则包」（对话规则 + 结算表格）。先选包，再开始；三种开局方式数据最终都进同一套表。</p>

      <div class="of-card">
        <div style="display:flex;align-items:center;margin-bottom:4px">
          <div class="of-h2" style="margin:0">规则包</div>
          <button class="of-btn of-btn-ghost of-btn-sm" id="of-pkg-import-toggle" style="margin-left:auto">导入规则包</button>
        </div>
        <div id="of-pkg-list"></div>
        <div id="of-pkg-import" style="display:none;margin-top:8px;border-top:1px solid #313244;padding-top:8px">
          <label class="of-label">从文件导入（.json）</label>
          <input type="file" id="of-pkg-file" accept=".json,application/json" style="font-size:12px">
          <label class="of-label" style="margin-top:10px">或粘贴规则包 JSON</label>
          <textarea class="of-textarea" id="of-pkg-paste" rows="5" placeholder='{ "id": "my-card", "name": "我的卡", "rulesText": "给 AI 的规则全文…", "tables": [ { "uid": "t1", "name": "表名", "headers": ["列1"], "sourceData": { "note": "…" } } ], "requiredKeys": ["字段1"], "seedRows": { "t1": [["值1"]] } }'></textarea>
          <button class="of-btn of-btn-sm" id="of-pkg-paste-go" style="margin-top:6px">导入</button>
          <div class="of-hint">字段说明见扩展 README 的「规则包格式」；同 id 再次导入 = 覆盖。</div>
        </div>
      </div>

      <div class="of-card" style="display:flex;align-items:center;gap:12px">
        <span style="width:8px;height:8px;border-radius:50%;background:${r?"#a6e3a1":"#6c7086"}"></span>
        <span>${r?`已开局：${n} 张表`:"未开局"}</span>
        ${r?'<button class="of-btn of-btn-ghost of-btn-sm" id="of-start-reset" style="margin-left:auto">重置开局</button>':""}
      </div>

      <div class="of-path-grid">
        <button class="of-path-card" data-path="ai"><div class="of-path-icon">🤖</div><div class="of-path-title">AI 对话引导</div><div class="of-path-desc">按当前规则包聊出开局，自动结算落地</div></button>
        <button class="of-path-card" data-path="template"><div class="of-path-icon">📦</div><div class="of-path-title">选模板开局</div><div class="of-path-desc">从样例模板里选一套，手动填数据</div></button>
        <button class="of-path-card" data-path="manual"><div class="of-path-icon">✏️</div><div class="of-path-title">手动建表</div><div class="of-path-desc">从零定义表结构和数据</div></button>
      </div>

      <div class="of-card" id="of-path-detail"></div>
    </div>
  `,ei(t,s),t.querySelector("#of-pkg-import-toggle").addEventListener("click",()=>{let o=t.querySelector("#of-pkg-import");o.style.display=o.style.display==="none"?"":"none"}),t.querySelector("#of-pkg-file").addEventListener("change",o=>{let i=o.target.files?.[0];if(!i)return;let l=new FileReader;l.onload=()=>Ls(t,l.result),l.readAsText(i,"utf-8"),o.target.value=""}),t.querySelector("#of-pkg-paste-go").addEventListener("click",()=>{let o=t.querySelector("#of-pkg-paste").value;if(!o.trim()){toastr?.warning?.("请粘贴规则包 JSON");return}Ls(t,o)}),t.querySelectorAll("[data-path]").forEach(o=>{o.addEventListener("click",()=>ti(t,o.getAttribute("data-path"),r,s))});let a=t.querySelector("#of-start-reset");a&&a.addEventListener("click",()=>{confirm("重置开局将清空所有表数据，确定？")&&(Ur(),D())})}function ei(t,e){let n=t.querySelector("#of-pkg-list"),r=Se();n.innerHTML=en().map(s=>{let a=s.id===r.id,o=!!s.rulesText.trim();return`<div data-pkg="${s.id}" style="display:flex;align-items:center;gap:10px;padding:8px;border-radius:8px;cursor:pointer;${a?"background:#313244;outline:1px solid #89b4fa":""}">
      <span>${a?"🔵":"⚪"}</span>
      <div style="flex:1;min-width:0">
        <div style="font-weight:600">${s.name}
          <span class="of-badge ${o?"of-badge-ok":"of-badge-warn"}" style="margin-left:6px">${o?"已配置":"未配置"}</span>
          ${s.builtin?'<span class="of-badge of-badge-idle" style="margin-left:4px">内置</span>':""}
        </div>
        <div class="of-hint">${s.description||"—"}</div>
      </div>
      ${s.builtin?"":`<button class="of-btn of-btn-danger of-btn-sm" data-pkgdel="${s.id}">删</button>`}
    </div>`}).join(""),n.querySelectorAll("[data-pkg]").forEach(s=>{s.addEventListener("click",a=>{if(a.target.closest("[data-pkgdel]"))return;let o=s.getAttribute("data-pkg"),i=Se();if(o===i.id)return;Wn(o),Be();let l=Se();e&&e.status==="in_progress"?toastr?.warning?.(`已切换到「${l.name}」。当前聊天的引导进度是上一个包的，建议点「重置引导进度」再开新局。`):toastr?.success?.(`已切换规则包：${l.name}`),D()})}),n.querySelectorAll("[data-pkgdel]").forEach(s=>{s.addEventListener("click",()=>{let a=s.getAttribute("data-pkgdel");if(!confirm("删除这个导入的规则包？"))return;let o=Rs(a);if(!o.ok){toastr?.error?.(o.error||"删除失败");return}Be(),toastr?.success?.("已删除"),D()})})}function Ls(t,e){let n;try{n=JSON.parse(e)}catch(s){toastr?.error?.("JSON 解析失败："+s.message);return}let r=Ts(n);if(!r.ok||!r.pkg){toastr?.error?.("规则包导入失败："+(r.error||"未知错误"));return}Wn(r.pkg.id),Be(),toastr?.success?.(`已导入并切换规则包：${r.pkg.name}`),D()}function ti(t,e,n,r){let s=t.querySelector("#of-path-detail");if(t.querySelectorAll("[data-path]").forEach(a=>a.classList.toggle("active",a.getAttribute("data-path")===e)),e==="ai"){let a=Se(),o=r?r.status==="settled"?"✅ 已结算落地":r.status==="in_progress"?`进行中 · 第 ${r.currentStep} 步 ${We[r.currentStep]??""}`:"未开始":"—",i=r?r.status==="settled"?"of-badge-ok":r.status==="in_progress"?"of-badge-warn":"of-badge-idle":"of-badge-idle",l="";if(r&&r.status==="in_progress"){let d=We.map((h,f)=>`<span class="of-step-chip ${f<r.currentStep?"of-step-done":f===r.currentStep?"of-step-cur":"of-step-todo"}">${h}</span>`).join(""),u=(r.selections||[]).filter(h=>h);l=`<div style="margin-top:8px">${d}</div>${u.length?`<div style="margin-top:6px;color:#a6e3a1;font-size:12px">已选：${u.join("；")}</div>`:""}${r.ledger?`<div style="margin-top:4px;color:#f9e2af;font-size:12px">${r.ledger}</div>`:""}`}s.innerHTML=`
      <p style="margin:0 0 12px">按当前规则包「<b>${a.name}</b>」引导你完成开局，结束后按该包的表格自动结算落地。</p>
      <div style="margin-bottom:12px"><span class="of-badge ${i}">${o}</span></div>
      ${l}
      ${r&&r.status==="settled"?'<p class="of-muted" style="margin-top:8px">结算已完成，可到"表格数据"页查看。</p>':""}
      <div style="margin-top:12px;display:flex;gap:8px">
        <button class="of-btn" id="of-ai-go">${r?.status==="in_progress"?"继续引导对话":"开始引导对话"}</button>
        ${r&&r.status!=="idle"?'<button class="of-btn of-btn-ghost of-btn-sm" id="of-ai-reset">重置引导进度</button>':""}
      </div>
    `,s.querySelector("#of-ai-go").addEventListener("click",()=>{ks()&&rn("chat")});let c=s.querySelector("#of-ai-reset");c&&c.addEventListener("click",()=>{confirm("重置对话引导进度？（会清空这段引导会话的历史）")&&(ps(),D())})}else if(e==="template"){let a=Ko();s.innerHTML=`
      <p class="of-muted" style="margin:0 0 10px">从样例模板里选一套导入：</p>
      <div id="of-tpl-list">
        <div class="of-card" style="cursor:pointer" id="of-tpl-standard">
          <div style="font-weight:600">标准模板</div>
          <div class="of-muted" style="font-size:12px;margin-top:4px">角色档案 / 技能 / 纪要表 / 资产 / 地区 / 系统网络 / 系统总览（${a.length} 张表）</div>
        </div>
        <div style="margin-top:8px"><button class="of-btn of-btn-ghost of-btn-sm" id="of-tpl-paste">粘贴 JSON 导入</button></div>
        <div id="of-tpl-paste-area" style="display:none;margin-top:8px">
          <textarea class="of-textarea" id="of-tpl-paste-text" rows="8" placeholder='[ { "uid":"x","name":"表名","headers":["列1"],"sourceData":{"note":"..."}, "updateConfig":{} } ]'></textarea>
          <button class="of-btn of-btn-sm" style="margin-top:6px" id="of-tpl-paste-go">导入</button>
        </div>
      </div>
    `;let o=s.querySelector("#of-tpl-list");o.querySelector("#of-tpl-standard").addEventListener("click",()=>{confirm(`将导入 ${a.length} 张表，会清空当前所有表数据。继续？`)&&(re(a),D(),toastr?.success?.(`已导入模板：${a.length} 张表`))}),o.querySelector("#of-tpl-paste").addEventListener("click",()=>{o.querySelector("#of-tpl-paste-area").style.display=""}),o.querySelector("#of-tpl-paste-go").addEventListener("click",()=>{let i=o.querySelector("#of-tpl-paste-text").value;if(!i.trim()){toastr?.warning?.("请粘贴模板 JSON");return}try{let l=JSON.parse(i);if(!Array.isArray(l))throw new Error("必须是数组");if(!confirm(`将导入 ${l.length} 张表，继续？`))return;re(l),D(),toastr?.success?.(`已导入 ${l.length} 张表`)}catch(l){toastr?.error?.("JSON 解析失败："+l.message)}})}else if(e==="manual"){s.innerHTML=`
      <p class="of-muted" style="margin:0 0 10px">从零定义一张表。建完后到"表格数据"页填数据行。可连续建多张。</p>
      <div class="of-grid2">
        <div><label class="of-label">uid（英文唯一标识）</label><input class="of-input" id="of-ns-uid" placeholder="如 inventory"></div>
        <div><label class="of-label">表名（中文）</label><input class="of-input" id="of-ns-name" placeholder="如 物品栏"></div>
      </div>
      <div style="margin-top:8px"><label class="of-label">列名（逗号分隔）</label><input class="of-input" id="of-ns-headers" placeholder="如 名称,数量,备注"></div>
      <div style="margin-top:8px"><label class="of-label">Note（给 AI 的列定义+维护规则）</label><textarea class="of-textarea" id="of-ns-note" rows="3"></textarea></div>
      <div style="margin-top:8px"><label class="of-label">Insert 触发</label><textarea class="of-textarea" id="of-ns-insert" rows="2"></textarea></div>
      <div style="margin-top:8px"><label class="of-label">Update 触发</label><textarea class="of-textarea" id="of-ns-update" rows="2"></textarea></div>
      <div style="margin-top:8px"><label class="of-label">Delete 触发</label><textarea class="of-textarea" id="of-ns-delete" rows="2"></textarea></div>
      <div style="margin-top:12px"><button class="of-btn of-btn-ok" id="of-ns-create">建表</button></div>
      <div id="of-ns-created" style="margin-top:8px;font-size:12px;color:#a6e3a1"></div>
    `;let a=[];s.querySelector("#of-ns-create").addEventListener("click",()=>{let o=s.querySelector("#of-ns-uid").value.trim(),i=s.querySelector("#of-ns-name").value.trim();if(!o||!i){toastr?.warning?.("uid 和 name 必填");return}let l=s.querySelector("#of-ns-headers").value.split(",").map(c=>c.trim()).filter(Boolean);if(l.length===0){toastr?.warning?.("至少一列");return}try{Or({uid:o,name:i,headers:l,purpose:"",scope:"always",sourceData:{note:s.querySelector("#of-ns-note").value,insertRule:s.querySelector("#of-ns-insert").value,updateRule:s.querySelector("#of-ns-update").value,deleteRule:s.querySelector("#of-ns-delete").value},updateConfig:{}}),a.push(i),s.querySelector("#of-ns-created").textContent="已建："+a.join("、"),["#of-ns-uid","#of-ns-name","#of-ns-headers","#of-ns-note","#of-ns-insert","#of-ns-update","#of-ns-delete"].forEach(c=>{s.querySelector(c).value=""}),toastr?.success?.(`已建表：${i}`)}catch(c){toastr?.error?.("建表失败："+c.message)}})}}var Bn="__of_preset_state__";function sn(){try{let t=te({type:"chat"})?.[Bn];if(!t||typeof t!="object")return null;let e=t;return typeof e.character!="string"||!e.character?null:{character:e.character,gender:typeof e.gender=="string"?e.gender:"",opening:typeof e.opening=="string"?e.opening:""}}catch{return null}}function _e(t){ne(e=>(t?e[Bn]=t:delete e[Bn],e),{type:"chat"})}var ni=JSON.parse(Yt),ce=ni.lines,Ms=Object.keys(ce);function Cs(t,e){let n=ce[t];if(!n)throw new Error(`未知角色线：${t}`);re(n.tables);let r=n.seeds[e==="女"?"女":"男"]??{},s=0;for(let[a,o]of Object.entries(r))try{let i=o.map(l=>l.map(c=>c===null?null:se(c)));at(a,i),s+=i.length}catch(i){console.warn(`[原预设开局] 初始行写入失败（${a}）：`,i)}return console.info(`[原预设开局] ${t}（${e}）已写入 ${n.tables.length} 张表 / ${s} 行初始数据`),{tables:n.tables.length,rows:s}}async function lt(t){let e=(t||"").trim();if(!e)throw new Error("开场白为空");let n=me(0);if(!n||n.length===0)throw new Error("当前聊天没有第 0 楼（开场白楼层），请先有开场白楼层再注入");await jt([{message_id:0,message:e}],{refresh:"affected"})}var Ds=[6],Ps=[27],ri=[20,21,29,30,31,32,33,34],si={爱丽丝:[20,21],沧月汐:[29,30],似久:[32,33],墨白:[31,34]},Is=[14,22],Hs=[9,13,23,24],$s=[26],Os=[35,36,37,38,39],ai=[...Ds,...Ps,...ri,...Is,...Hs,...$s,...Os];async function oi(){let t=[],e=a=>{typeof a=="string"&&a&&!t.includes(a)&&t.push(a)},n=await I("getGlobalWorldbookNames");Array.isArray(n)&&n.forEach(e);let r=await I("getCharWorldbookNames","current");r&&(e(r.primary),Array.isArray(r.additional)&&r.additional.forEach(e));let s=await I("getChatWorldbookName","current");return e(s),t}async function Ns(t){let e=si[t]??[],n=t==="墨白",r=[];try{r=await oi()}catch{r=[]}if(r.length===0)return{ok:!1,error:"未找到任何世界书（全局/角色卡/聊天都未绑定）"};let s=[];for(let a of r)try{let o=await I("getWorldbook",a);if(!Array.isArray(o))continue;let i=o.map(l=>{let c=l&&typeof l.uid=="number"?l.uid:null;if(c===null||!ai.includes(c))return l;let d=l.strategy&&typeof l.strategy=="object"?l.strategy:{};return Ds.includes(c)||Ps.includes(c)||e.includes(c)||!n&&($s.includes(c)||Is.includes(c))?{...l,strategy:{...d,type:"constant"},enabled:!0}:n&&Os.includes(c)||!n&&Hs.includes(c)?{...l,strategy:{...d,type:"selective"},enabled:!0}:{...l,strategy:{...d,type:"constant"},enabled:!1}});await I("updateWorldbookWith",a,()=>i),s.push(`${a}=${o.length}条`)}catch(o){console.warn(`[原预设开局] 切换世界书 ${a} 失败：`,o)}return{ok:!0,summary:s.join("，")}}var $=0,R=null;function qs(t){R=sn(),$=0,R&&(R.opening?$=3:R.gender?$=2:$=1),Vn(t)}function Vn(t){let e=R?ce[R.character]:null;t.innerHTML=`<div style="padding:16px;max-width:760px">
    <div style="display:flex;align-items:center;margin-bottom:4px">
      <div class="of-h1" style="margin:0">剑与汽水角色卡专用开局</div>
      <button class="of-btn of-btn-ghost of-btn-sm" id="of-po-reset" style="margin-left:auto">清除进度</button>
    </div>
    <div class="of-hint" style="margin-bottom:10px">四条线（爱丽丝 / 沧月汐 / 似久 / 墨白）。选角色 → 选性别写入数据 → 确认开场白 → 注入第 0 楼。进度随当前聊天保存。</div>

    <div style="display:flex;gap:8px;align-items:center;margin-bottom:14px;font-size:12px">
      ${[0,1,2,3].map(r=>`<span style="width:26px;height:26px;line-height:26px;text-align:center;border-radius:50%;${r===$?"background:#89b4fa;color:#1e1e2e;font-weight:700":r<$?"background:#a6e3a1;color:#1e1e2e":"background:#313244;color:#6c7086"}">${r+1}</span>${r<3?'<span style="flex:0 0 24px;height:2px;background:#313244"></span>':""}`).join("")}
      <span class="of-hint" style="margin-left:8px">${["选择角色","选择性别并写入数据","确认开场白","注入第 0 楼"][$]}</span>
    </div>

    <div id="of-po-body"></div>
  </div>`,t.querySelector("#of-po-reset").addEventListener("click",()=>{confirm("清除本条线的开局进度？（已写入的表格数据不受影响，可到「表格数据」页查看）")&&(R=null,_e(null),$=0,Vn(t))});let n=t.querySelector("#of-po-body");$===0?ii(n):$===1?li(n):$===2?ci(n):di(n)}function ii(t){t.innerHTML=`<div class="of-card">
      <div class="of-h2" style="font-size:13px">选择角色线</div>
      <div class="of-hint" style="margin-bottom:10px">确认后自动按线切换世界书（本线性格/动态/系统相关条目开启，其它线关闭）。</div>
      <div class="of-grid2" id="of-po-chars">
        ${Ms.map(r=>{let s=ce[r];return`<button class="of-path-card" data-char="${r}">
            <div class="of-path-title">${s.title}</div>
            <div class="of-path-desc">${(s.subtitle||"").replace(/\n/g,"<br>")}</div>
          </button>`}).join("")}
      </div>
      <button class="of-btn" id="of-po-char-ok" style="margin-top:12px" disabled>确认角色并继续（切换世界书）</button>
      <div class="of-hint" id="of-po-char-state" style="margin-top:6px"></div>
    </div>`;let e=R?.character??"";e&&t.querySelector(`[data-char="${e}"]`)?.classList.add("active");let n=t.querySelector("#of-po-char-ok");e&&(n.disabled=!1),t.querySelectorAll("[data-char]").forEach(r=>{r.addEventListener("click",()=>{t.querySelectorAll("[data-char]").forEach(s=>s.classList.remove("active")),r.classList.add("active"),e=r.getAttribute("data-char"),n.disabled=!1})}),n.addEventListener("click",async()=>{if(!e)return;n.disabled=!0;let r=t.querySelector("#of-po-char-state");r.textContent="正在切换世界书…",R={character:e,gender:"",opening:""},_e(R);try{let s=await Ns(e);r.textContent=s.ok?`世界书已切换：${s.summary||"无变更"}`:`世界书切换跳过：${s.error||"未知原因"}（不影响后续步骤）`}catch(s){r.textContent=`世界书切换异常（已继续）：${s.message}`}n.disabled=!1,$=1,an(t)})}function li(t){let e=ce[R.character];t.innerHTML=`<div class="of-card">
      <div class="of-h2" style="font-size:13px">选择你的性别（${R.character} 线）</div>
      <div class="of-grid2" style="margin-top:8px">
        <button class="of-path-card" data-gender="男"><div class="of-path-title">♂ 男</div><div class="of-path-desc">${e.maleDesc.replace(/\n/g,"<br>")}</div></button>
        <button class="of-path-card" data-gender="女"><div class="of-path-title">♀ 女</div><div class="of-path-desc">${e.femaleDesc.replace(/\n/g,"<br>")}</div></button>
      </div>
      <div class="of-hint" id="of-po-gender-preview" style="margin-top:10px"></div>
      <button class="of-btn of-btn-ok" id="of-po-gender-ok" style="margin-top:10px" disabled>确认性别并写入数据</button>
      <div class="of-hint" id="of-po-gender-state" style="margin-top:6px"></div>
    </div>`;let n=R?.gender??"";n&&t.querySelector(`[data-gender="${n}"]`)?.classList.add("active");let r=t.querySelector("#of-po-gender-ok"),s=t.querySelector("#of-po-gender-preview");n&&(r.disabled=!1,Us(s,R.character,n)),t.querySelectorAll("[data-gender]").forEach(a=>{a.addEventListener("click",()=>{t.querySelectorAll("[data-gender]").forEach(o=>o.classList.remove("active")),a.classList.add("active"),n=a.getAttribute("data-gender"),r.disabled=!1,Us(s,R.character,n)})}),r.addEventListener("click",async()=>{if(!n)return;r.disabled=!0;let a=t.querySelector("#of-po-gender-state");a.textContent="正在写入表格模板与初始数据…";try{let o=Cs(R.character,n);R={...R,gender:n},_e(R),a.textContent=`写入成功：${o.tables} 张表 / ${o.rows} 行初始数据（存本扩展，可到「表格数据」页查看）`,toastr?.success?.(`开局数据已写入：${o.tables} 张表 / ${o.rows} 行`),J(),$=2,an(t)}catch(o){a.textContent=`写入失败：${o.message}`,r.disabled=!1}})}function Us(t,e,n){let r=ce[e],s=r.seeds[n==="女"?"女":"男"]??{},a=s.角色档案??[],o=a[0]??[],i=a[1]??[],c=r.tables.find(h=>h.name==="角色档案")?.headers??[],d=(h,f)=>{let m=c.indexOf(f);return m>=0&&h[m]||"-"},u=Object.entries(s).map(([h,f])=>`${h} ${f.length} 行`).join("，");t.innerHTML=`<b>主角</b>：${o.length?`${d(o,"身份")} · ${d(o,"种族")} · ${d(o,"综合属性")} · ${d(o,"流动资金")}`:"-"}
    ${i.length?`<br><b>同伴</b>：${d(i,"名字")} · ${d(i,"身份")} · ${d(i,"综合属性")}`:""}
    <br><b>将写入</b>：${u||"（无初始数据）"}`}function ci(t){let n=ce[R.character].openings[R.gender==="女"?"女":"男"]??"";R.opening||(R.opening=n),t.innerHTML=`<div class="of-card">
      <div class="of-h2" style="font-size:13px">开场白（预设已填入，可直接修改）</div>
      <textarea class="of-textarea" id="of-po-opening" rows="12" style="min-height:220px">${R.opening.replace(/</g,"&lt;")}</textarea>
      <div class="of-hint" style="margin-top:6px">{{user}} 宏在注入第 0 楼后由酒馆自动替换。注入会覆盖第 0 楼现有内容。</div>
      <div style="display:flex;gap:8px;margin-top:10px">
        <button class="of-btn of-btn-ghost" id="of-po-opening-reset">恢复默认开场白</button>
        <button class="of-btn of-btn-ok" id="of-po-opening-ok" style="margin-left:auto">确认开场白</button>
      </div>
    </div>`;let r=t.querySelector("#of-po-opening");r.addEventListener("input",()=>{R.opening=r.value,_e(R)}),t.querySelector("#of-po-opening-reset").addEventListener("click",()=>{r.value=n,R.opening=n,_e(R)}),t.querySelector("#of-po-opening-ok").addEventListener("click",()=>{let s=r.value.trim();if(!s){toastr?.warning?.("开场白为空");return}R.opening=s,_e(R),$=3,an(t)})}function di(t){let e=ce[R.character];t.innerHTML=`<div class="of-card">
      <div class="of-h2" style="font-size:13px">确认信息</div>
      <div class="of-hint">角色线：${R.character} ｜ 性别：${R.gender||"男"} ｜ 表格模板与初始数据已写入本扩展表格存储（「表格数据」页可查看/修改）。</div>
    </div>
    <div class="of-card">
      <div class="of-h2" style="font-size:13px">开场白预览</div>
      <div style="white-space:pre-wrap;font-size:13px;line-height:1.8;max-height:260px;overflow-y:auto" id="of-po-final-preview"></div>
      <button class="of-btn of-btn-ghost of-btn-sm" id="of-po-back" style="margin-top:8px">← 返回修改开场白</button>
    </div>
    <button class="of-btn of-btn-ok" id="of-po-start" style="margin-top:12px">注入第 0 楼并开始游戏</button>
    <div class="of-hint" id="of-po-start-state" style="margin-top:6px"></div>`,t.querySelector("#of-po-final-preview").textContent=R.opening,t.querySelector("#of-po-back").addEventListener("click",()=>{$=2,an(t)});let n=t.querySelector("#of-po-start"),r=t.querySelector("#of-po-start-state");n.addEventListener("click",async()=>{n.disabled=!0,r.textContent="正在注入第 0 楼…";try{await lt(R.opening),r.textContent="已写入第 0 楼！进度已清除，可以开始游戏了。",toastr?.success?.("开场白已注入第 0 楼，游戏开始！"),J(),R=null,_e(null),$=0,n.textContent="已完成 ✓"}catch(s){r.textContent=`注入失败：${s.message}`,n.disabled=!1}})}function an(t){let e=t;for(;e&&!e.querySelector?.("#of-po-reset");)e=e.parentElement;e?Vn(e):D()}var js=`{
  "version": 1,
  "line": {
    "name": "学院线",
    "subtitle": "选择主角性别后，系统将自动填入对应版本的开场白。",
    "maleDesc": "中级魔法学院大一新生<br />坐在最后一排靠窗的位置<br />被老教授点名提问",
    "femaleDesc": "中级魔法学院大一新生<br />坐在最后一排靠墙的位置<br />被老师点名提问",
    "openings": {
      "男": "2026年，魔素渗入这个世界的每个角落已经二十七年。它像电、像网络，像任何一种你习以为常的基础设施——路灯里淌着微光，换电站取代了旧时代的加油站，义务教育里的魔法课和体育课地位相当。人人都知道魔素的存在，大多数人也只会用它点个火、调个室温、给手机充能。真正踏入中级魔法学院的人，才要开始面对那个被反复宣讲的事实：你的亲和方向，将决定你接下来四年乃至更久的道路。\\n{{user}}坐在阶梯教室最后一排靠窗的位置，窗外是初秋干燥的风。讲台上，晶体系的老教授正在讲魔素在晶体 lattice 中的驻留模式，粉笔划过黑板的沙沙声像某种催眠的白噪音。他摊开笔记本，上面画了一半的涂鸦和几行没写完的笔记——这节《晶体魔素导论》是大课，两百多号人，混在人群里打个盹应该不会被发现。\\n他余光瞥见右边隔一个空位的地方坐着一个女生。黑发，耳朵里塞着无线耳机，桌上摊着一本课本，但页面已经很久没翻了。她一只手转着笔，另一只手搭在椅背上，姿态松散得像是在等公交而不是在上课。陆安。{{user}}隐约记得这个名字，同系的新生，开学一个多月了，她出现在课堂上的次数不多，每次都在最后一排，每次看起来都像是来观光而不是来学习的。\\n\\"——最后一排，靠窗那个男生。\\"\\n老教授的声音突然切断白噪音。{{user}}猛地抬头，全教室的目光像聚光灯一样打过来。\\n\\"魔素在六方晶系中的驻留效率，与等轴晶系相比，理论上差异来源于什么？\\"\\n{{user}}的脑子空白了一瞬。他刚才在想中午吃什么，课本翻在第几页都不知道。\\n\\"……晶格对称性？\\"他试探着开口，声音干涩。\\n\\"太笼统。\\"教授推了推眼镜，\\"具体一点。是什么导致了魔素驻留时的能量损耗差异？\\"\\n沉默。教室里响起几声窃笑。{{user}}感觉后颈在发烫，手指无意识地抠着笔记本边缘。\\n就在这时，一个极低的声音从右边飘过来，像是自言自语，又像是恰好让他听见：\\n\\"……堆垛层错。六方晶系里堆垛层错导致的界面散射，等轴晶系没有这个问题。\\"\\n声音很轻，带着一点没睡醒的懒散，尾音微微下沉。\\n{{user}}几乎是本能地复述：\\"堆垛层错……六方晶系的堆垛层错会导致界面散射，等轴晶系结构更均匀，所以驻留效率更高。\\"\\n教授看了他两秒，点点头：\\"坐下。下次别走神。\\"\\n下课铃在十分钟后响起。{{user}}合上笔记本，目光不由自主地追向那个已经起身的人。陆安把耳机摘下来挂脖子上，课本往包里一塞，动作利落得像是在逃离什么。她没看任何人，径直从后门走了出去。\\n{{user}}抓起包追了上去。\\n走廊里人流嘈杂，魔素驱动的通风系统在头顶嗡嗡运转。他在楼梯口追上她，\\"那个——陆安？\\"\\n她停下脚步，侧过脸。阳光从走廊尽头的窗户斜切进来，把她半边脸照得发亮，另半边沉在阴影里。她的眼神里没有意外，只有一种\\"我就知道\\"的平淡。\\n\\"谢了，\\"{{user}}喘了口气，\\"刚才要不是你，我大概得站一整节课。\\"\\n陆安看了他两秒，嘴角扯了一下，说不上是笑还是别的什么。\\n\\"堆垛层错是高中魔素物理的内容。\\"她说，声音不高，但每个字都清晰，\\"你居然能混到大一还不知道，也挺厉害的。\\"\\n她把耳机重新塞回耳朵里，转身往下走，黑色的外套下摆被风吹得轻轻扬起。\\n\\"下次想划水，\\"她头也不回地说，\\"至少把课本翻到对的页码。\\"",
      "女": "这是2026年，魔素渗入世界的第二十七年。\\n它早已不是新闻里的奇观。照明、调温、手机电池、街头换电站——魔法像电一样流进日常，低级魔法课是义务教育里的必修课，跟体育差不多。如今你坐在中级魔法学院的大教室里，窗外是再普通不过的秋日，阳光斜斜地切进来，照得讲台上那圈\\"魔素流体动力学基础\\"的板书有些发白。\\n{{user}}坐在最后一排，靠着墙，位置选得刁钻，前面恰好有个高个男生挡住老师的视线。她本来打算把这节课平稳地摸过去，笔记本摊开，笔握在手里，心思早就飘到了中午吃什么。\\n斜前方隔一个空位的地方，坐着一个女生。黑色短发，耳骨上有一排银色小环，没穿学院统一的实验外套，袖口卷到手肘，露出一截线条利落的小臂。她也没在听课。一支笔在她指间转得飞快，偶尔停下来，在草稿纸边角画几个潦草的风旋符号——那姿态不像记笔记，更像某种不耐烦的消遣。她整个人散发着一种\\"我也在这儿耗着\\"的气场，和{{user}}遥相呼应，两个摸鱼的隔着过道达成了某种无声的默契。\\n\\"最后一排，靠窗那个女生。\\"\\n讲台上的声音突然拔高。老师推了推眼镜，目光精准地越过前排脑袋，钉在{{user}}脸上。\\n\\"你来回答一下——魔素湍流在临界阈值附近的相变特征，以及人体亲和回路在这种情况下为什么容易出现响应延迟？\\"\\n教室里安静了一瞬。几十道目光或明或暗地扫过来。\\n{{user}}站起来，脑子里一片空白。她刚才在走神，连问题都没听全。\\n就在这时，斜前方传来一声极轻的、像是自言自语般的嘀咕，声音压得刚好能让她听见：\\n\\"……阈值附近魔素密度梯度陡增，亲和回路来不及重构感知模型，响应延迟是因为神经-魔素接口的带宽被占满了。说人话就是——'脑子跟不上魔素的变化速度'。\\"\\n那声音不高，带着点懒洋洋的哑，像是不耐烦顺手扔过来的。\\n{{user}}照说了。老师挑了挑眉，勉强点了点头：\\"……坐下吧。上课专心。\\"\\n她松了口气，落座时忍不住看向斜前方。那个短发女生已经重新低下头，笔又在指间转了起来，仿佛刚才什么都没发生，只留给她一个后脑勺和耳骨上晃了一下的银光。\\n中午，食堂。\\n{{user}}端着餐盘在人群中找位置，忽然在角落看到了那个熟悉的背影。黑色短发，还是那件没穿实验外套的装束，一个人坐在四人桌的最里面，正用筷子戳着盘子里的菜，动作里透着一股\\"这饭也就这样\\"的敷衍。\\n她犹豫了一下，还是走了过去。\\n\\"那个……上午的事，谢谢。\\"\\n陆安抬起头。她的眼睛在食堂顶灯下显得很亮，带着一种审视的意味，把{{user}}从上到下扫了一遍。\\n\\"哦，那个啊。\\"她夹了一筷子菜，语气平淡，\\"我只是在自言自语。碰巧你耳朵灵。\\"\\n她顿了顿，筷子尖点了点对面的空位，动作幅度很小。\\n\\"……坐不坐？不坐别挡我光。\\""
    },
    "tables": [
      {
        "uid": "lu_an_zhui_zong_biao",
        "name": "陆安追踪表",
        "purpose": "陆安心理动态追踪（单行表：自洽/共情/解构/对主角信任度，0-17）",
        "scope": "always",
        "headers": [
          "姓名",
          "长期目标",
          "短期目标",
          "怎么看待主角",
          "自洽",
          "共情",
          "解构",
          "对主角的信任度"
        ],
        "sourceData": {
          "note": "记录陆安的心理动态变化。此表有且仅有一行。\\n\\n■ 陆安数值变化规则（常驻）\\n\\n四条数值：自洽、共情、解构、对主角的信任度，范围0–17。\\n\\n一、基本规则\\n- 单次事件最多 ±2，不确定给 ±1。大多数日常交互是 ±0，只做铺垫不动数值。\\n- 同类事件递减：同一性质的事件第一次给满，第二次-1，第三次起+0。不同性质的新事件不受限制。\\n\\n二、±1 还是 ±2\\n- ±1：日常交互，反应短暂可控，不触及核心矛盾。\\n- ±2：触及核心矛盾（选错方向/自欺/真实方向/对被看穿的恐惧）且事件后行为有持续变化。只触及但不持续变化的，给 ±1。\\n- ±0：不够格触发变动，但在积累条件。\\n\\n三、自洽/共情/解构\\n\\n自洽（她怎么对待自己）：\\n- 加分：被看见但不被评判；风系魔法被认可而非否定；主动在晶体作业里融入风系流动感；看见别人走出了她没走出的路；听懂了\\"算了\\"和\\"接纳\\"的区别；或其他情况。\\n- 扣分：真实方向被嘲笑或否定；体制再次确认\\"错的路也能走得好\\"；看见相似的人最终\\"算了\\"；被迫更深入扮演面具；过载受伤被体系善待反而更走不了；或其他情况。\\n\\n共情（她怎么对待他人）：\\n- 加分：保护弱者后多留了一步；用自己的弯路指导被误判的新生；对圈外人展现此前只给圈内人的善意；或其他情况。\\n- 扣分：保护时伤及无辜，发泄完更空虚；对圈外人冷漠升级为主动嘲讽；把自己人利益凌驾于无辜者之上且不觉得有问题；或其他情况。\\n\\n解构（她用语言面对世界的方式，高分=好状态，低分=坏状态）：\\n- 加分：拿自己开涮不带攻击性；在严肃话题前没有立刻用笑话推开；主动提起自己的错路不带自毁式嘲讽；或其他情况。\\n- 扣分：幽默变伤人，笑的时候眼神是死的；拒绝一切严肃对话；拿别人的真实痛苦开玩笑且事后无愧疚；或其他情况。\\n\\n四、对主角的信任度触发\\n- 加分：退缩时不追问但下次自然接上；记住她随口说过的事；不表演共情，坦诚说\\"我不完全懂但我在\\"；她出事时第一个出现；不利用她的脆弱；或其他情况。\\n- 扣分：退缩时穷追不舍；她的脆弱被当筹码提及；表演共情说\\"我完全理解\\"；答应了她又没来；对她的自欺报以说教；或其他情况。\\n对主角的信任度达到17后锁定，不再变化。只要+2的情况才可以从15/16变成17。\\n\\n五、多轴与门槛\\n- 同一事件可同时影响多条轴，各轴独立判定。一场戏每条轴最多变动一次。\\n- 对主角的信任度突破10需要至少一个（自洽/共情/解构）≥6。三条都低于6时，对主角的信任度卡在9不突破。\\n- 任一轴（自洽/共情/解构）12+的加分需要此前有足够铺垫。\\n\\n【强制约束】\\n1. 此表有且仅有一行（row_id=1），禁止插入第二行。\\n2. 每轮交互后根据剧情发展更新各字段，合理反映互动带来的心态变化。\\n3. 长期目标相对稳定，短期目标随情境变化，四条数值随互动累积渐变。\\n4. 四条数值须为 0-17 整数，单轮调整参考上述变更规则。\\n5. 所有 TEXT 字段不可为 NULL 或空串。",
          "insertRule": "",
          "updateRule": "陆安数值变化时更新对应字段。\\nSQL示例(单字段): UPDATE lu_an_tracking SET trust_level = 10 WHERE row_id = 1;\\nSQL示例(多数值): UPDATE lu_an_tracking SET zizhi = 8, gongqing = 7, jiegou = 6, trust_level = 9 WHERE row_id = 1;\\nSQL示例(目标/看法): UPDATE lu_an_tracking SET short_term_goal = '收集药材治疗伤势', view_of_protagonist = '逐渐信任的同伴' WHERE row_id = 1;",
          "deleteRule": ""
        },
        "updateConfig": {
          "enabled": true
        }
      }
    ],
    "seeds": {
      "男": {
        "陆安追踪表": [
          [
            "陆安",
            "深入高浓度危险区完成一次跑酷",
            "搞一瓶子中纯度魔素药水",
            "顺手帮助过的陌生人",
            "7",
            "7",
            "5",
            "5"
          ]
        ]
      },
      "女": {
        "陆安追踪表": [
          [
            "陆安",
            "深入高浓度危险区完成一次跑酷",
            "搞一瓶子中纯度魔素药水",
            "顺手帮助过的陌生人",
            "7",
            "7",
            "5",
            "5"
          ]
        ]
      }
    }
  }
}`;var pi=JSON.parse(js),he=pi.line;function Ws(){re(he.tables);let t=0;for(let[e,n]of Object.entries(he.seeds.男??{}))try{let r=n.map(s=>s.map(a=>a===null?null:se(a)));at(e,r),t+=r.length}catch(r){console.warn(`[渐变带开局] 初始行写入失败（${e}）：`,r)}return console.info(`[渐变带开局] 学院线已写入 ${he.tables.length} 张表 / ${t} 行初始数据`),{tables:he.tables.length,rows:t}}var fi=[11,13],mi=Array.from({length:14},(t,e)=>e),Fs={0:"constant",12:"constant",1:"selective",2:"selective",3:"selective",4:"selective",5:"selective",6:"selective",7:"selective",8:"selective",9:"selective",10:"selective",11:"selective",13:"selective"};async function gi(){let t=[],e=a=>{typeof a=="string"&&a&&!t.includes(a)&&t.push(a)},n=await I("getGlobalWorldbookNames");Array.isArray(n)&&n.forEach(e);let r=await I("getCharWorldbookNames","current");r&&(e(r.primary),Array.isArray(r.additional)&&r.additional.forEach(e));let s=await I("getChatWorldbookName","current");return e(s),t}async function Xn(t){let e=[];try{e=await gi()}catch{e=[]}if(e.length===0)return{ok:!1,error:"未找到任何世界书（全局/角色卡/聊天都未绑定）"};let n=[];for(let r of e)try{let s=await I("getWorldbook",r);if(!Array.isArray(s))continue;let a=s.map(o=>{let i=o&&typeof o.uid=="number"?o.uid:null,l=i===null?void 0:t[i];if(!l)return o;let c=o.strategy&&typeof o.strategy=="object"?o.strategy:{};return{...o,strategy:{...c,type:l.type},enabled:l.enabled}});await I("updateWorldbookWith",r,()=>a),n.push(`${r}=${s.length}条`)}catch(s){console.warn(`[渐变带开局] 世界书 ${r} 应用失败：`,s)}return{ok:!0,summary:n.join("，")}}async function Qs(){let t={};for(let e=1;e<=13;e++)t[e]={type:"constant",enabled:!0};return Xn(t)}async function Bs(){let t={};return fi.forEach(e=>{t[e]={type:"constant",enabled:!0}}),Xn(t)}async function Vs(){let t={};return mi.forEach(e=>{Fs[e]&&(t[e]={type:Fs[e],enabled:!0})}),Xn(t)}function Xs(t){try{let e=te({type:"chat"})?.[t];return e??null}catch{return null}}function we(t,e){ne(n=>(e==null?delete n[t]:n[t]=e,n),{type:"chat"})}var Te="__of_jianbandai_state__";function hi(){let t=Xs(Te);return!t||typeof t!="object"?null:{gender:typeof t.gender=="string"?t.gender:"",opening:typeof t.opening=="string"?t.opening:""}}function yi(t){return t?t.opening?4:t.gender?3:2:0}var U=0,C=null;function zs(t){C=hi(),U=C?yi(C):0,zn(t)}function zn(t){t.innerHTML=`<div style="padding:16px;max-width:760px">
    <div style="display:flex;align-items:center;margin-bottom:4px">
      <div class="of-h1" style="margin:0">渐变带角色卡专用开局</div>
      <button class="of-btn of-btn-ghost of-btn-sm" id="of-jb-reset" style="margin-left:auto">清除进度</button>
    </div>
    <div class="of-hint" style="margin-bottom:10px">学院线（陆安）。路线写入表格 → 世界书控制 → 性别 → 开场白 → 注入第 0 楼。进度随当前聊天保存。</div>

    <div style="display:flex;gap:8px;align-items:center;margin-bottom:14px;font-size:12px">
      ${[0,1,2,3,4].map(n=>`<span style="width:26px;height:26px;line-height:26px;text-align:center;border-radius:50%;${n===U?"background:#89b4fa;color:#1e1e2e;font-weight:700":n<U?"background:#a6e3a1;color:#1e1e2e":"background:#313244;color:#6c7086"}">${n+1}</span>${n<4?'<span style="flex:0 0 20px;height:2px;background:#313244"></span>':""}`).join("")}
      <span class="of-hint" style="margin-left:8px">${["路线选择","世界书控制","主角性别","确认开场白","注入第 0 楼"][U]}</span>
    </div>

    <div id="of-jb-body"></div>
  </div>`,t.querySelector("#of-jb-reset").addEventListener("click",async()=>{if(confirm("清除本线开局进度？（同时会把渐变带世界书恢复初始灯态）")){try{await Vs()}catch{}C=null,we(Te,null),U=0,zn(t)}});let e=t.querySelector("#of-jb-body");U===0?vi(e):U===1?Ei(e):U===2?bi(e):U===3?xi(e):Si(e)}function Tt(t){let e=t;for(;e&&!e.querySelector?.("#of-jb-reset");)e=e.parentElement;e?zn(e):D()}function vi(t){t.innerHTML=`<div class="of-card">
      <div class="of-h2" style="font-size:13px">选择故事路线</div>
      <div class="of-grid2">
        <button class="of-path-card active" data-route="学院线">
          <div class="of-path-title">🏫 学院线</div>
          <div class="of-path-desc">魔素时代 · 中级魔法学院<br>晶体专业新生与地下极限玩家<br>从一次课堂解围开始</div>
        </button>
      </div>
      <button class="of-btn of-btn-ok" id="of-jb-route-ok" style="margin-top:12px">确认路线并写入数据</button>
      <div class="of-hint" id="of-jb-route-state" style="margin-top:6px"></div>
    </div>`,t.querySelector("#of-jb-route-ok").addEventListener("click",async()=>{let e=t.querySelector("#of-jb-route-ok"),n=t.querySelector("#of-jb-route-state");e.disabled=!0,n.textContent="正在创建并写入开局表格…";try{let r=Ws();C={gender:"",opening:""},we(Te,C),n.textContent=`写入成功：${r.tables} 张表 / ${r.rows} 行初始数据`,toastr?.success?.(`开局表格已写入（${r.tables} 张）`);try{let s=await Bs();s.ok&&console.info("[渐变带开局] 世界书已自动应用蓝灯：",s.summary)}catch{}U=1,Tt(t)}catch(r){n.textContent=`写入失败：${r.message}`,e.disabled=!1}})}function Ei(t){t.innerHTML=`<div class="of-card">
      <div class="of-h2" style="font-size:13px">世界书控制</div>
      <div class="of-hint" style="margin-bottom:10px">
        · <b>全蓝灯</b>：把原本条目（渐变带 1-13）全部设为蓝灯常驻（你自己新加的条目不算）。<br>
        · <b>不变</b>：保持当前世界书状态（含上一步自动设置的 陆安/地下竞技 蓝灯）。<br>
        要开 agent 世界书控制就选「不变」；不知道什么是 agent 控制就选「全蓝灯」。
      </div>
      <div style="display:flex;gap:8px">
        <button class="of-btn" id="of-jb-wb-blue" style="flex:1">全蓝灯</button>
        <button class="of-btn of-btn-ghost" id="of-jb-wb-keep" style="flex:1">不变</button>
      </div>
      <div class="of-hint" id="of-jb-wb-state" style="margin-top:8px"></div>
    </div>`;let e=()=>{U=2,Tt(t)};t.querySelector("#of-jb-wb-blue").addEventListener("click",async()=>{let n=t.querySelector("#of-jb-wb-blue"),r=t.querySelector("#of-jb-wb-state");n.disabled=!0,r.textContent="正在应用全蓝灯…";let s=await Qs();n.disabled=!1,s.ok?(r.textContent=`已应用全蓝灯。${s.summary??""}`,toastr?.success?.("世界书已全部设为蓝灯"),e()):r.textContent=`应用失败：${s.error}（可重试或选「不变」跳过）`}),t.querySelector("#of-jb-wb-keep").addEventListener("click",()=>{toastr?.info?.("已选择「不变」，保持当前世界书状态"),e()})}function bi(t){t.innerHTML=`<div class="of-card">
      <div class="of-h2" style="font-size:13px">选择主角性别</div>
      <div class="of-grid2">
        <button class="of-path-card" data-gender="男"><div class="of-path-title">♂ 男</div><div class="of-path-desc">${he.maleDesc.replace(/\n/g,"<br>")}</div></button>
        <button class="of-path-card" data-gender="女"><div class="of-path-title">♀ 女</div><div class="of-path-desc">${he.femaleDesc.replace(/\n/g,"<br>")}</div></button>
      </div>
      <button class="of-btn of-btn-ok" id="of-jb-gender-ok" style="margin-top:12px" disabled>确认性别并继续</button>
    </div>`;let e=C?.gender??"";e&&t.querySelector(`[data-gender="${e}"]`)?.classList.add("active");let n=t.querySelector("#of-jb-gender-ok");e&&(n.disabled=!1),t.querySelectorAll("[data-gender]").forEach(r=>{r.addEventListener("click",()=>{t.querySelectorAll("[data-gender]").forEach(s=>s.classList.remove("active")),r.classList.add("active"),e=r.getAttribute("data-gender"),n.disabled=!1})}),n.addEventListener("click",()=>{e&&(C={gender:e,opening:C?.opening??""},we(Te,C),U=3,Tt(t))})}function xi(t){let e=he.openings[C.gender==="女"?"女":"男"]??"";C.opening||(C.opening=e),t.innerHTML=`<div class="of-card">
      <div class="of-h2" style="font-size:13px">开场白（预设已填入，可直接修改）</div>
      <textarea class="of-textarea" id="of-jb-opening" rows="12" style="min-height:220px">${C.opening.replace(/</g,"&lt;")}</textarea>
      <div class="of-hint" style="margin-top:6px">{{user}} 宏在注入第 0 楼后由酒馆自动替换。注入会覆盖第 0 楼现有内容。</div>
      <div style="display:flex;gap:8px;margin-top:10px">
        <button class="of-btn of-btn-ghost" id="of-jb-opening-reset">恢复默认开场白</button>
        <button class="of-btn of-btn-ok" id="of-jb-opening-ok" style="margin-left:auto">确认开场白</button>
      </div>
    </div>`;let n=t.querySelector("#of-jb-opening");n.addEventListener("input",()=>{C.opening=n.value,we(Te,C)}),t.querySelector("#of-jb-opening-reset").addEventListener("click",()=>{n.value=e,C.opening=e,we(Te,C)}),t.querySelector("#of-jb-opening-ok").addEventListener("click",()=>{let r=n.value.trim();if(!r){toastr?.warning?.("开场白为空");return}C.opening=r,we(Te,C),U=4,Tt(t)})}function Si(t){t.innerHTML=`<div class="of-card">
      <div class="of-h2" style="font-size:13px">确认信息</div>
      <div class="of-hint">路线：学院线 ｜ 主角性别：${C.gender||"男"} ｜ 陆安追踪表已写入（表格数据页可查看/修改）。</div>
    </div>
    <div class="of-card">
      <div class="of-h2" style="font-size:13px">开场白预览</div>
      <div style="white-space:pre-wrap;font-size:13px;line-height:1.8;max-height:260px;overflow-y:auto" id="of-jb-final-preview"></div>
      <button class="of-btn of-btn-ghost of-btn-sm" id="of-jb-back" style="margin-top:8px">← 返回修改开场白</button>
    </div>
    <button class="of-btn of-btn-ok" id="of-jb-start" style="margin-top:12px">注入第 0 楼并开始游戏</button>
    <div class="of-hint" id="of-jb-start-state" style="margin-top:6px"></div>`,t.querySelector("#of-jb-final-preview").textContent=C.opening,t.querySelector("#of-jb-back").addEventListener("click",()=>{U=3,Tt(t)});let e=t.querySelector("#of-jb-start"),n=t.querySelector("#of-jb-start-state");e.addEventListener("click",async()=>{e.disabled=!0,n.textContent="正在注入第 0 楼…";try{await lt(C.opening),n.textContent="已写入第 0 楼！进度已清除，可以开始游戏了。",toastr?.success?.("开场白已注入第 0 楼，游戏开始！"),J(),C=null,we(Te,null),U=0,e.textContent="已完成 ✓"}catch(r){n.textContent=`注入失败：${r.message}`,e.disabled=!1}})}function Zs(t){let e=Qn();it(e),t.innerHTML=`
    <div style="display:flex;flex-direction:column;height:100%">
      <div class="of-hint" style="padding:6px 12px 0">独立引导会话：只显示开局引导的对话，与酒馆聊天记录互不相干；历史随当前聊天保存。</div>
      <div id="of-chat-list" style="flex:1;overflow-y:auto;padding:12px"></div>
      <div style="border-top:1px solid #313244;padding:8px;display:flex;gap:8px">
        <button class="of-btn of-btn-ghost of-btn-sm" id="of-chat-preset" title="把「原预设开局」生成的开场白直接写入第 0 楼">开场白注入</button>
        <textarea id="of-chat-input" class="of-textarea" rows="2" placeholder="和引导 AI 对话，回车发送…（说「回到第 X 步」可回退）" style="flex:1;resize:none"></textarea>
        <button class="of-btn of-btn-danger" id="of-chat-stop" title="中断生成（已发送的消息会保留）" style="display:none">停止</button>
        <button class="of-btn" id="of-chat-send">发送</button>
      </div>
    </div>
  `;let n=t.querySelector("#of-chat-list"),r=t.querySelector("#of-chat-input"),s=t.querySelector("#of-chat-send"),a=t.querySelector("#of-chat-stop");function o(f){Qe.isGenerating=f,s.disabled=f,a.style.display=f?"":"none"}function i(){let f=Qe.messages;if(f.length===0){n.innerHTML='<div style="text-align:center;color:#6c7086;margin-top:32px;font-size:13px">（还没有引导对话。发一句话开始，或回「开局」页选其他开局方式。）</div>';return}n.innerHTML=f.map(m=>{let b=(m.message||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),E=m.is_user,L=E?"of-msg-user":"of-msg-ai",X=E?"玩家":"引导 AI",z=E?`<button class="of-btn of-btn-ghost of-btn-sm" data-del="${m.message_id}">删</button>`:`<button class="of-btn of-btn-ghost of-btn-sm" data-reroll="${m.message_id}" ${Qe.isGenerating?"disabled":""}>重新生成</button> <button class="of-btn of-btn-ghost of-btn-sm" data-del="${m.message_id}">删</button>`;return`<div class="of-msg ${L}"><div class="of-msg-head"><span class="of-msg-name">${X} · #${m.message_id}</span><span class="of-msg-actions">${z}</span></div><div style="font-family:ui-monospace,monospace">${b}</div></div>`}).join(""),n.scrollTop=n.scrollHeight}i();let l=null;function c(){l?.remove(),l=null}let d=e.onStreamUpdate?.(f=>{l||(l=document.createElement("div"),l.className="of-msg of-msg-ai of-streaming",l.innerHTML='<div class="of-msg-head"><span class="of-msg-name">引导 AI · 生成中…</span></div><div class="of-stream-text" style="font-family:ui-monospace,monospace;white-space:pre-wrap;word-break:break-word"></div>',n.appendChild(l));let m=l.querySelector(".of-stream-text");m.textContent=f||"…",n.scrollTop=n.scrollHeight});a.addEventListener("click",()=>{e.stop?.()||toastr?.warning?.("当前没有可停止的生成")}),t.querySelector("#of-chat-preset").addEventListener("click",async()=>{let f=sn();if(!f?.opening?.trim()){toastr?.warning?.("还没有预设开场白：请先到「原预设开局」面板走一遍流程生成");return}if(confirm(`把「${f.character}」（${f.gender||"男"}）线的开场白写入第 0 楼？
（会覆盖第 0 楼现有内容，{{user}} 宏由酒馆自动替换）`))try{await lt(f.opening),toastr?.success?.("开场白已注入第 0 楼"),J()}catch(m){toastr?.error?.("注入失败："+m.message)}}),n.addEventListener("click",async f=>{let m=f.target,b=m.closest("[data-reroll]"),E=m.closest("[data-del]");if(b){o(!0);try{await e.reroll(parseInt(b.getAttribute("data-reroll"),10))}finally{o(!1),c(),it(e),i()}}else if(E){let L=parseInt(E.getAttribute("data-del"),10);if(!confirm("删除这条消息？（只删引导会话里的，不影响酒馆楼层）"))return;await e.delete(L),it(e),i()}});async function u(){let f=r.value.trim();if(!(!f||Qe.isGenerating)){r.value="",o(!0);try{await e.sendMessage(f)}finally{o(!1),c(),it(e),i()}}}s.addEventListener("click",()=>{u()}),r.addEventListener("keydown",f=>{f.key==="Enter"&&!f.shiftKey&&(f.preventDefault(),u())});let h=e.onMessagesChanged(()=>{it(e),i()});t._ofDispose=()=>{h(),d?.()}}function Gs(t){let e=M(),n=ie(e),r=n.length>0?`sheet_${n[0].uid}`:"";t.innerHTML='<div class="of-split"><div class="of-sidelist" id="of-tbl-list"></div><div style="flex:1;overflow:auto;padding:12px" id="of-tbl-edit"></div></div>';let s=t.querySelector("#of-tbl-list"),a=t.querySelector("#of-tbl-edit");function o(){if(n.length===0){s.innerHTML='<div style="padding:12px;color:#6c7086;font-size:12px">（无表。到"表结构/配置"页导入模板或新增表。）</div>';return}s.innerHTML=n.map(l=>`<button class="of-sidelist-btn${`sheet_${l.uid}`===r?" active":""}" data-key="sheet_${l.uid}">${l.name}</button>`).join("")}function i(){let l=e.sheets[r];if(!l){a.innerHTML='<p class="of-muted">选择左侧一张表查看 / 修改数据。</p>';return}let c=l.headers,d=l.rows,u=`<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px"><div class="of-h2" style="margin:0">${l.name}<span class="of-muted" style="font-size:12px;margin-left:8px">uid: ${l.uid} · ${d.length} 行</span></div><button class="of-btn of-btn-ghost of-btn-sm" id="of-tbl-refresh">刷新</button></div>`;l.purpose&&(u+=`<div class="of-hint" style="margin-bottom:10px">作用：${l.purpose}</div>`),u+='<div style="overflow-x:auto"><table class="of-table"><thead><tr><th style="width:40px">#</th>',c.forEach(m=>{u+=`<th>${m}</th>`}),u+='<th style="width:50px"></th></tr></thead><tbody>',d.forEach((m,b)=>{u+=`<tr><td style="color:#6c7086">${b+1}</td>`,m.forEach((E,L)=>{u+=`<td><input data-row="${b+1}" data-col="${L}" value="${(E??"").toString().replace(/"/g,"&quot;")}"></td>`}),u+=`<td style="text-align:center"><button class="of-btn of-btn-danger of-btn-sm" data-delrow="${b+1}">删</button></td></tr>`}),u+='<tr><td style="color:#6c7086">+</td>',c.forEach((m,b)=>{u+=`<td><input data-newcol="${b}" placeholder="${m}"></td>`}),u+='<td style="text-align:center"><button class="of-btn of-btn-ok of-btn-sm" id="of-tbl-addrow">加</button></td></tr>',u+="</tbody></table></div>",a.innerHTML=u,a.querySelectorAll("[data-row]").forEach(m=>{m.addEventListener("change",()=>{let b=parseInt(m.getAttribute("data-row"),10),E=parseInt(m.getAttribute("data-col"),10);Dr(r,{rowId:b,colIndex:E,value:m.value})})}),a.querySelectorAll("[data-delrow]").forEach(m=>{m.addEventListener("click",()=>{let b=parseInt(m.getAttribute("data-delrow"),10);confirm(`删除第 ${b} 行？`)&&(Ir(r,b),D())})});let h=a.querySelector("#of-tbl-addrow");h&&h.addEventListener("click",()=>{let m=[];if(a.querySelectorAll("[data-newcol]").forEach(b=>{m.push(b.value)}),m.every(b=>!b)){toastr?.warning?.("行内容为空");return}Pr(r,m.map(b=>b||null)),D()});let f=a.querySelector("#of-tbl-refresh");f&&f.addEventListener("click",()=>D())}s.addEventListener("click",l=>{let c=l.target.closest("[data-key]");c&&(r=c.getAttribute("data-key"),o(),i())}),o(),i()}function Ys(t){let e=M(),n=ie(e),r=n.length>0?`sheet_${n[0].uid}`:"",s="meta";t.innerHTML='<div class="of-split"><div class="of-sidelist" id="of-cfg-list"></div><div style="flex:1;overflow:auto;padding:12px" id="of-cfg-edit"></div></div>';let a=t.querySelector("#of-cfg-list"),o=t.querySelector("#of-cfg-edit");function i(){let d=n.map(u=>`<button class="of-sidelist-btn${`sheet_${u.uid}`===r?" active":""}" data-key="sheet_${u.uid}">${u.name}${u.updateConfig.group?`<span style="color:#6c7086">（${u.updateConfig.group}）</span>`:""}</button>`).join("");d+='<div style="border-top:1px solid #313244;margin-top:8px;padding-top:8px"><div class="of-sidelist-add" id="of-cfg-import">导入样例模板</div></div>',a.innerHTML=d}function l(){let d=e.sheets[r];if(!d){o.innerHTML='<p class="of-muted">选择左侧一张表，或导入样例模板。</p>';return}let u=["meta","source","config"].map(h=>`<button class="of-tab${s===h?" active":""}" data-tab="${h}">${h==="meta"?"元信息":h==="source"?"源数据":"填表参数"}</button>`).join("");o.innerHTML=`<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px"><div class="of-h2">${d.name}</div><div class="of-tabs">${u}</div><button class="of-btn of-btn-danger of-btn-sm" id="of-cfg-del" style="margin-left:auto">删除此表</button></div><div id="of-cfg-body"></div>`,c(d)}function c(d){let u=o.querySelector("#of-cfg-body");if(s==="meta")u.innerHTML=`<div style="max-width:520px">
        <label class="of-label">表名</label><input class="of-input" id="of-m-name" value="${d.name}">
        <div class="of-hint">显示在左侧列表和发给 AI 的表数据里，用中文。</div>
        <label class="of-label" style="margin-top:12px">作用（注释）</label><textarea class="of-textarea" id="of-m-purpose" rows="2">${d.purpose||""}</textarea>
        <div class="of-hint">这张表是干嘛的、什么时候需要——给自己和其它用户看的说明，不发给 AI。</div>
        <label class="of-label" style="margin-top:12px">列名（逗号分隔）</label><input class="of-input" id="of-m-headers" value="${d.headers.join(", ")}">
        <div class="of-hint">这张表有哪些列。改列数后已有行会自动对齐（多截少补空）。</div>
        <button class="of-btn" id="of-m-save" style="margin-top:12px">保存</button>
      </div>`,u.querySelector("#of-m-save").addEventListener("click",()=>{let h=u.querySelector("#of-m-name").value,f=u.querySelector("#of-m-headers").value.split(",").map(b=>b.trim()).filter(Boolean),m=u.querySelector("#of-m-purpose").value;Hr(r,{name:h,headers:f,purpose:m}),toastr?.success?.("已保存"),D()});else if(s==="source"){let h=d.sourceData;u.innerHTML=`<div style="max-width:640px">
        <div class="of-hint" style="margin-bottom:8px">这一页全是写给填表 AI 看的说明书，每次填表都会随表数据一起发给它。</div>
        <label class="of-label">Note（列定义 + 维护规则）</label><textarea class="of-textarea" id="of-s-note" rows="5">${h.note||""}</textarea>
        <div class="of-hint">每列填什么、格式/取值范围是什么。写清楚 AI 才不会乱填。</div>
        <label class="of-label" style="margin-top:12px">Insert 触发（什么时候加一行）</label><textarea class="of-textarea" id="of-s-insert" rows="3">${h.insertRule||""}</textarea>
        <label class="of-label" style="margin-top:12px">Update 触发（什么时候改一行）</label><textarea class="of-textarea" id="of-s-update" rows="3">${h.updateRule||""}</textarea>
        <label class="of-label" style="margin-top:12px">Delete 触发（什么时候删一行）</label><textarea class="of-textarea" id="of-s-delete" rows="3">${h.deleteRule||""}</textarea>
        <div class="of-hint">不想让 AI 做某类操作就写「禁止。」</div>
        <button class="of-btn" id="of-s-save" style="margin-top:12px">保存</button>
      </div>`,u.querySelector("#of-s-save").addEventListener("click",()=>{$r(r,{note:u.querySelector("#of-s-note").value,insertRule:u.querySelector("#of-s-insert").value,updateRule:u.querySelector("#of-s-update").value,deleteRule:u.querySelector("#of-s-delete").value}),toastr?.success?.("已保存")})}else{let h=d.updateConfig,f=h.useGlobal!==!1,m=P().globalDefaults;u.innerHTML=`<div style="max-width:560px;font-size:13px">
        <label style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="of-c-enabled" ${h.enabled?"checked":""}> 参与自动填表</label>
        <div class="of-hint">关掉后这张表不参与自动填表（表格数据页仍可手动编辑）。</div>

        <label class="of-label" style="margin-top:14px">参数来源</label>
        <select class="of-select" id="of-c-src" style="max-width:280px">
          <option value="a" ${f?"selected":""}>a（跟随全局，推荐）</option>
          <option value="custom" ${f?"":"selected"}>自定义（单独调这张表）</option>
        </select>
        <div class="of-hint">a 档当前生效值：读取 <b>${m.contextRounds}</b> 轮 · 每 <b>${m.updateFrequency}</b> 条 AI 回复填一次 · 跳过 <b>${m.skipFloors}</b> 楼 · 只发最近 <b>${m.sendLatestRows}</b> 行 · 提取 <b>${m.extractTags||"无"}</b>（在「设置」页改全局默认）。</div>

        <label class="of-label" style="margin-top:14px">填表分组</label><input class="of-input" id="of-c-group" value="${(h.group||"").replace(/"/g,"&quot;")}" placeholder="留空 = 默认组">
        <div class="of-hint">组名相同的表会合并成<b>一次</b>请求，由同一个 AI 一起填；不同组名的表各自单独发一次请求。重要/复杂的表（如纪要表）单独起个组名，就能不和别的表混在一起。</div>

        <div id="of-c-customfields" style="display:${f?"none":""}">
          <label class="of-label" style="margin-top:14px">读取对话轮数</label><input class="of-input" type="number" id="of-c-rounds" value="${h.contextRounds}">
          <div class="of-hint">AI 填这张表时能往回看几轮对话。1 轮 = 你发一句 + AI 回一句。</div>

          <label class="of-label" style="margin-top:14px">填表频率（每 N 条 AI 回复填一次）</label><input class="of-input" type="number" id="of-c-freq" value="${h.updateFrequency}">
          <div class="of-hint">填 1 = 每条 AI 回复都填；填 2 = 隔一条填一次；填 999 = 基本不自动填。</div>

          <label class="of-label" style="margin-top:14px">跳过最近楼层</label><input class="of-input" type="number" id="of-c-skip" value="${h.skipFloors}">
          <div class="of-hint">最近 N 条消息不参与本次填表（比如刚生成还没读完）。</div>

          <label class="of-label" style="margin-top:14px">只发最近 N 行（-1 = 全部行）</label><input class="of-input" type="number" id="of-c-latest" value="${h.sendLatestRows}">
          <div class="of-hint">行数很多的表（如纪要表）可以只发最近 10 行，省 token。</div>

          <label class="of-label" style="margin-top:14px">自定义行渲染模板（高级，可留空）</label><textarea class="of-textarea" id="of-c-tpl" rows="2">${h.sendRowsTemplate||""}</textarea>
          <div class="of-hint">留空用默认格式（行号 + 逗号分隔）。可用变量：{{row_id}} {{cells}} {{col_0}} {{列名}}。</div>

          <label class="of-label" style="margin-top:14px">正文提取标签</label><textarea class="of-textarea" id="of-c-ex" rows="2">${h.extractTags||""}</textarea>
          <div class="of-hint">只把「开始|结束」之间的正文发给这张表，一对写一行。留空 = 全部正文。例：正文被 <code>&lt;content&gt;…&lt;/content&gt;</code> 包着，就填 <code>&lt;content&gt;|&lt;/content&gt;</code>（会自动取最后一对）。</div>

          <label class="of-label" style="margin-top:14px">正文排除标签</label><textarea class="of-textarea" id="of-c-exc" rows="2">${h.excludeTags||""}</textarea>
          <div class="of-hint">把「开始|结束」之间的内容从正文里删掉再发（如思考过程、OOC）。</div>
        </div>

        <button class="of-btn" id="of-c-save" style="margin-top:14px">保存</button>
      </div>`,u.querySelector("#of-c-save").addEventListener("click",()=>{let E=u.querySelector("#of-c-src").value,L={enabled:u.querySelector("#of-c-enabled").checked,group:u.querySelector("#of-c-group").value.trim()};E==="a"?Ln(r,{...L,useGlobal:!0}):Ln(r,{...L,useGlobal:!1,contextRounds:parseInt(u.querySelector("#of-c-rounds").value,10),updateFrequency:parseInt(u.querySelector("#of-c-freq").value,10),skipFloors:parseInt(u.querySelector("#of-c-skip").value,10),sendLatestRows:parseInt(u.querySelector("#of-c-latest").value,10),sendRowsTemplate:u.querySelector("#of-c-tpl").value,extractTags:u.querySelector("#of-c-ex").value,excludeTags:u.querySelector("#of-c-exc").value}),toastr?.success?.("已保存"),i()});let b=u.querySelector("#of-c-src");b.addEventListener("change",()=>{u.querySelector("#of-c-customfields").style.display=b.value==="a"?"none":""})}}a.addEventListener("click",d=>{let u=d.target.closest("[data-key]");if(u){r=u.getAttribute("data-key"),s="meta",i(),l();return}if(d.target.id==="of-cfg-import"){if(!confirm("导入样例模板会清空当前所有表数据，继续？"))return;re(JSON.parse(nn)),D(),toastr?.success?.("已导入样例模板")}}),o.addEventListener("click",d=>{let u=d.target.closest("[data-tab]");if(u){s=u.getAttribute("data-tab"),l();return}if(d.target.id==="of-cfg-del"){if(!confirm("删除整张表？数据一并清除。"))return;Nr(r),D()}}),i(),l()}function Js(t){let e=P(),n=e.fillApi,r=e.dialogueApi,s=e.globalDefaults;t.innerHTML=`<div style="padding:16px;max-width:680px">
    <div class="of-h2" style="color:#89b4fa">界面</div>
    <label style="display:flex;align-items:center;gap:8px;margin-top:8px">
      <input type="checkbox" id="of-u-toggle"> 显示悬浮按钮（🎬，可拖拽移动）
    </label>
    <div class="of-hint">关掉后仍可用 /opening 命令或在酒馆扩展设置里恢复。</div>

    <div class="of-h2" style="color:#89b4fa;margin-top:20px">填表 API</div>
    <div class="of-hint">填表用的 AI。可以「跟随酒馆当前 API」什么都不配，也可以「自定义」单独配一个（推荐：不占用正文模型，选便宜快速的即可）。</div>
    <select class="of-select" id="of-a-mode" style="margin-top:8px;max-width:280px">
      <option value="custom" ${n.mode==="custom"?"selected":""}>自定义 API（独立配置）</option>
      <option value="tavern" ${n.mode==="tavern"?"selected":""}>跟随酒馆当前 API</option>
    </select>
    <label style="display:flex;align-items:center;gap:8px;margin-top:10px"><input type="checkbox" id="of-a-stream" ${n.stream!==!1?"checked":""}> 填表请求使用流式传输</label>
    <div class="of-hint">走反代建议开：非流式请求更容易被反代识别。开启不影响填表结果——解析仍用完整返回；填表的流式内容不会显示在对话页。</div>
    <div id="of-a-custom" style="display:${n.mode==="tavern"?"none":""};margin-top:8px">
      <label class="of-label">代理预设（优先用）</label><input class="of-input" id="of-a-proxy" value="${n.proxyPreset||""}" placeholder="酒馆「代理」功能里保存的预设名">
      <div class="of-hint">酒馆顶栏插头图标里配好的代理预设名。填了它，下面的 URL / Key 都不用再填。</div>
      <label class="of-label" style="margin-top:12px">API URL（不用代理时直连地址）</label><input class="of-input" id="of-a-url" value="${n.apiUrl||""}" placeholder="如 https://api.deepseek.com/v1">
      <div class="of-hint">OpenAI 兼容格式 的接口地址，仅当上面代理预设留空时生效。</div>
      <label class="of-label" style="margin-top:12px">API Key</label><input class="of-input" type="password" id="of-a-key" value="${n.apiKey||""}" placeholder="对应接口的密钥">
      <label class="of-label" style="margin-top:12px">模型</label><input class="of-input" id="of-a-model" value="${n.model||""}" placeholder="如 deepseek-chat、gpt-4o-mini">
      <div class="of-hint">专门负责填表的模型。选便宜快速的即可。</div>
      <div class="of-grid3" style="margin-top:12px">
        <div>
          <label class="of-label">温度</label><input class="of-input" type="number" step="0.1" id="of-a-temp" value="${n.temperature}">
          <div class="of-hint">0～1，越高越发散，填表建议 0.3～0.7</div>
        </div>
        <div>
          <label class="of-label">最大回复长度</label><input class="of-input" type="number" id="of-a-max" value="${n.maxTokens}">
          <div class="of-hint">AI 单次填表回复的上限，一般 2048 够用</div>
        </div>
        <div>
          <label class="of-label">接口类型</label><input class="of-input" id="of-a-src" value="${n.source||""}" placeholder="保持 openai">
          <div class="of-hint">OpenAI 兼容接口就保持默认，不用改</div>
        </div>
      </div>
    </div>
    <button class="of-btn" id="of-a-save" style="margin-top:12px">保存</button>
    <div class="of-hint">切到「跟随酒馆」时已填的自定义配置会保留，切回来还在。</div>

    <div class="of-h2" style="color:#89b4fa;margin-top:20px">引导对话 API（开局引导的 AI）</div>
    <div class="of-hint">「AI 对话」页里陪你做开局引导的 AI，和填表 API 相互独立。默认直接用酒馆当前连接的 API；想用别的模型就切「自定义」。</div>
    <select class="of-select" id="of-d-mode" style="margin-top:8px;max-width:280px">
      <option value="tavern" ${r.mode==="tavern"?"selected":""}>跟随酒馆当前 API</option>
      <option value="custom" ${r.mode==="custom"?"selected":""}>自定义 API（独立配置）</option>
    </select>
    <div id="of-d-custom" style="display:${r.mode==="custom"?"":"none"};margin-top:8px">
      <label class="of-label">代理预设（优先用）</label><input class="of-input" id="of-d-proxy" value="${r.proxyPreset||""}" placeholder="酒馆「代理」功能里保存的预设名">
      <label class="of-label" style="margin-top:12px">API URL（不用代理时直连地址）</label><input class="of-input" id="of-d-url" value="${r.apiUrl||""}" placeholder="如 https://api.deepseek.com/v1">
      <label class="of-label" style="margin-top:12px">API Key</label><input class="of-input" type="password" id="of-d-key" value="${r.apiKey||""}">
      <label class="of-label" style="margin-top:12px">模型</label><input class="of-input" id="of-d-model" value="${r.model||""}" placeholder="引导对话用的模型名">
      <div class="of-grid3" style="margin-top:12px">
        <div>
          <label class="of-label">温度</label><input class="of-input" type="number" step="0.1" id="of-d-temp" value="${r.temperature}">
          <div class="of-hint">引导对话建议 0.7～1，太低说话发死</div>
        </div>
        <div>
          <label class="of-label">最大回复长度</label><input class="of-input" type="number" id="of-d-max" value="${r.maxTokens}">
          <div class="of-hint">引导回复可能较长，建议 2048 以上</div>
        </div>
        <div>
          <label class="of-label">接口类型</label><input class="of-input" id="of-d-src" value="${r.source||""}" placeholder="保持 openai">
        </div>
      </div>
    </div>
    <button class="of-btn" id="of-d-save" style="margin-top:12px">保存对话 API</button>
    <div class="of-hint">保存后立即生效（已有引导对话历史不受影响）。</div>

    <div class="of-h2" style="color:#89b4fa;margin-top:20px">全局默认</div>
    <div class="of-hint">单张表没有单独设置时，用这里的值兜底（单表在「表结构/配置」页设置）。</div>
    <div class="of-grid2" style="margin-top:8px">
      <div>
        <label class="of-label">读取对话轮数</label><input class="of-input" type="number" id="of-g-rounds" value="${s.contextRounds}">
        <div class="of-hint">AI 填表时能看到几轮对话。1 轮 = 你发一句 + AI 回一句</div>
      </div>
      <div>
        <label class="of-label">填表频率</label><input class="of-input" type="number" id="of-g-freq" value="${s.updateFrequency}">
        <div class="of-hint">每累计 N 条 AI 回复填一次表。填 2 = 隔一条填一次</div>
      </div>
      <div>
        <label class="of-label">跳过最近楼层</label><input class="of-input" type="number" id="of-g-skip" value="${s.skipFloors}">
        <div class="of-hint">最近 N 条消息不参与本次填表（刚生成还没读完时用）</div>
      </div>
      <div>
        <label class="of-label">只发最近 N 行</label><input class="of-input" type="number" id="of-g-latest" value="${s.sendLatestRows}">
        <div class="of-hint">a 档表格的行数上限，-1 = 全部行</div>
      </div>
    </div>
    <label class="of-label" style="margin-top:12px">正文提取标签（全局默认）</label><textarea class="of-textarea" id="of-g-ex" rows="2">${s.extractTags||""}</textarea>
    <div class="of-hint">只把「开始|结束」之间的正文发给 AI，一对写一行。留空 = 不过滤，全部正文都发。例：输出被 <code>&lt;content&gt;…&lt;/content&gt;</code> 包着，就填 <code>&lt;content&gt;|&lt;/content&gt;</code>。</div>
    <label class="of-label" style="margin-top:12px">正文排除标签（全局默认）</label><textarea class="of-textarea" id="of-g-exc" rows="2">${s.excludeTags||""}</textarea>
    <div class="of-hint">把「开始|结束」之间的内容从正文里删掉再发（如思考过程、代码块）。</div>
    <button class="of-btn" id="of-g-save" style="margin-top:12px">保存</button>

    <div class="of-h2" style="color:#89b4fa;margin-top:20px">调度</div>
    <label style="display:flex;align-items:center;gap:8px;margin-top:8px"><input type="checkbox" id="of-s-auto" ${e.autoFillEnabled?"checked":""}> 启用自动填表</label>
    <div class="of-hint">开着 = 每条 AI 回复后自动按各表的频率和分组填表；关了只能在「表格数据」页手动填。</div>
    <label class="of-label" style="margin-top:12px">失败重试次数</label><input class="of-input" type="number" id="of-s-retry" value="${e.maxRetries}" style="width:120px">
    <div class="of-hint">某次请求失败时静默重试几次，填 0 = 不重试。</div>
  </div>`;let a=t.querySelector("#of-u-toggle");a.checked=e.floatingToggleEnabled,a.addEventListener("change",()=>{_r(a.checked),toastr?.info?.(a.checked?"已显示悬浮按钮":"已隐藏悬浮按钮（可在酒馆扩展设置里恢复）")});let o=t.querySelector("#of-a-mode");o.addEventListener("change",()=>{t.querySelector("#of-a-custom").style.display=o.value==="custom"?"":"none"}),t.querySelector("#of-a-save").addEventListener("click",()=>{let u=o.value==="tavern"?"tavern":"custom",h=t.querySelector("#of-a-stream").checked;u==="custom"?nt({fillApi:{...n,mode:u,stream:h,proxyPreset:t.querySelector("#of-a-proxy").value,apiUrl:t.querySelector("#of-a-url").value,apiKey:t.querySelector("#of-a-key").value,model:t.querySelector("#of-a-model").value,temperature:parseFloat(t.querySelector("#of-a-temp").value)||.6,maxTokens:parseInt(t.querySelector("#of-a-max").value,10)||2048,source:t.querySelector("#of-a-src").value||"openai"}}):nt({fillApi:{...n,mode:u,stream:h}}),toastr?.success?.(u==="tavern"?"填表已切换为跟随酒馆当前 API":"已保存发送 API 配置（自定义）")});let i=t.querySelector("#of-d-mode");i.addEventListener("change",()=>{t.querySelector("#of-d-custom").style.display=i.value==="custom"?"":"none"}),t.querySelector("#of-d-save").addEventListener("click",()=>{let u=i.value==="custom"?"custom":"tavern";u==="custom"?Mn({mode:u,proxyPreset:t.querySelector("#of-d-proxy").value,apiUrl:t.querySelector("#of-d-url").value,apiKey:t.querySelector("#of-d-key").value,model:t.querySelector("#of-d-model").value,temperature:parseFloat(t.querySelector("#of-d-temp").value)||.7,maxTokens:parseInt(t.querySelector("#of-d-max").value,10)||2048,source:t.querySelector("#of-d-src").value||"openai"}):Mn({mode:u}),Be(),toastr?.success?.(u==="custom"?"已保存引导对话 API（自定义）":"引导对话已切换为跟随酒馆当前 API")}),t.querySelector("#of-g-save").addEventListener("click",()=>{nt({globalDefaults:{...s,contextRounds:parseInt(t.querySelector("#of-g-rounds").value,10)||3,updateFrequency:parseInt(t.querySelector("#of-g-freq").value,10)||3,skipFloors:parseInt(t.querySelector("#of-g-skip").value,10)||0,sendLatestRows:(()=>{let u=parseInt(t.querySelector("#of-g-latest").value,10);return isNaN(u)?-1:u})(),extractTags:t.querySelector("#of-g-ex").value,excludeTags:t.querySelector("#of-g-exc").value}}),toastr?.success?.("已保存全局默认")});let l=t.querySelector("#of-s-auto"),c=t.querySelector("#of-s-retry"),d=()=>{A("autoFillEnabled",l.checked),A("maxRetries",parseInt(c.value,10)||0),l.checked?Xt():zt(),toastr?.success?.("已保存（自动填表"+(l.checked?"已开启":"已关闭")+"）")};l.addEventListener("change",d),c.addEventListener("change",d)}function Ks(t){let e=V(),n=e.promptTemplate.segments.map(i=>({...i})),r=e.promptTemplate.instructions;t.innerHTML=`<div style="padding:16px">
    <div style="display:flex;align-items:center;margin-bottom:12px"><div class="of-h2">提示词模板</div><button class="of-btn of-btn-ghost of-btn-sm" id="of-pt-reset" style="margin-left:auto">恢复默认</button></div>
    <div class="of-hint" style="margin-bottom:12px">每次填表发给 AI 的完整提示词，由下面这些「段」按顺序拼成。每段里的占位符会被替换成实际内容；<b>ON/OFF</b> 控制这段发不发，↑↓ 调整顺序，可以随意添加、删除段。</div>

    <div class="of-card" style="margin-bottom:12px">
      <div class="of-h2" style="font-size:13px">可用占位符</div>
      <table class="of-table"><tbody>
        ${pr.map(i=>`<tr><td style="width:190px"><code style="color:#a6e3a1">${i.name}</code></td><td style="color:#cdd6f4">${i.desc}</td></tr>`).join("")}
      </tbody></table>
      <div class="of-hint" style="margin-top:6px">写错的占位符会原样保留在提示词里，方便发现拼写错误。</div>
    </div>

    <label class="of-label">填表指令 instructions（{{instructions}} 的内容）</label>
    <textarea class="of-textarea" id="of-pt-instr" rows="4">${r||""}</textarea>
    <div class="of-hint">AI 填表的行为准则：什么时候该加行/改行、数值范围等。会替换到带 {{instructions}} 占位符的段里。</div>

    <div id="of-pt-segs" style="margin-top:12px"></div>
    <div style="margin-top:8px"><button class="of-btn of-btn-ok of-btn-sm" id="of-pt-add">＋ 添加一段</button></div>
  </div>`;let s=t.querySelector("#of-pt-segs");function a(){s.innerHTML=n.map((i,l)=>`
      <div class="of-card">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
          <select class="of-select" data-role="${l}" style="width:100px" title="这段以什么身份发送">
            <option value="system" ${i.role==="system"?"selected":""}>system</option>
            <option value="user" ${i.role==="user"?"selected":""}>user</option>
            <option value="assistant" ${i.role==="assistant"?"selected":""}>assistant</option>
          </select>
          <input class="of-input" data-note="${l}" value="${(i.note||"").replace(/"/g,"&quot;")}" placeholder="备注（只给自己看）" style="flex:1">
          <button class="of-btn of-btn-ghost of-btn-sm" data-up="${l}" title="上移">↑</button>
          <button class="of-btn of-btn-ghost of-btn-sm" data-down="${l}" title="下移">↓</button>
          <button class="of-btn of-btn-sm ${i.enabled?"of-btn-ok":"of-btn-ghost"}" data-toggle="${l}" title="发送 / 不发送这段">${i.enabled?"ON":"OFF"}</button>
          <button class="of-btn of-btn-danger of-btn-sm" data-delseg="${l}" title="删除这段">删</button>
        </div>
        <textarea class="of-textarea" data-content="${l}" rows="3" placeholder="这段的内容，可用上面列表里的占位符">${(i.content||"").replace(/</g,"&lt;")}</textarea>
      </div>
    `).join("")}a();function o(){r=t.querySelector("#of-pt-instr").value,qr({segments:n.map(i=>({...i})),instructions:r}),toastr?.success?.("已保存")}s.addEventListener("click",i=>{let l=i.target,c=l.closest("[data-up]"),d=l.closest("[data-down]"),u=l.closest("[data-toggle]"),h=l.closest("[data-delseg]");if(c){let f=parseInt(c.getAttribute("data-up"),10);f>0&&([n[f-1],n[f]]=[n[f],n[f-1]],o(),a())}if(d){let f=parseInt(d.getAttribute("data-down"),10);f<n.length-1&&([n[f+1],n[f]]=[n[f],n[f+1]],o(),a())}if(u){let f=parseInt(u.getAttribute("data-toggle"),10);n[f].enabled=!n[f].enabled,o(),a()}if(h){let f=parseInt(h.getAttribute("data-delseg"),10),m=n[f]?.note||n[f]?.role||"这一段";if(!confirm(`删除「${m}」？`))return;n.splice(f,1),o(),a()}}),s.addEventListener("change",i=>{let l=i.target,c=l.closest("[data-role]"),d=l.closest("[data-note]");c&&(n[parseInt(c.getAttribute("data-role"),10)].role=c.value,o()),d&&(n[parseInt(d.getAttribute("data-note"),10)].note=d.value,o())}),s.querySelectorAll("[data-content]").forEach(i=>{i.addEventListener("blur",()=>{let l=parseInt(i.getAttribute("data-content"),10);n[l].content=i.value,o()})}),t.querySelector("#of-pt-instr").addEventListener("blur",o),t.querySelector("#of-pt-add").addEventListener("click",()=>{n.push({role:"system",content:"",enabled:!0,note:""}),o(),a(),s.lastElementChild?.scrollIntoView({behavior:"smooth",block:"center"})}),t.querySelector("#of-pt-reset").addEventListener("click",()=>{if(!confirm("恢复默认提示词模板？当前自定义（含添加/删除的段）将丢失。"))return;jr(),toastr?.info?.("已恢复默认");let i=V();n.splice(0,n.length,...i.promptTemplate.segments.map(l=>({...l}))),r=i.promptTemplate.instructions,t.querySelector("#of-pt-instr").value=r,a()})}function ea(t){let e=P(),n=st();t.innerHTML=`<div style="padding:16px;max-width:680px">
    <div style="display:flex;align-items:center;margin-bottom:4px">
      <div class="of-h1" style="margin:0">工具</div>
      <span class="of-badge of-badge-idle" style="margin-left:10px">开局框架 v${bt}</span>
    </div>
    <div class="of-hint" style="margin-bottom:16px">手动填表、楼层变量同步、清理等实用操作都在这一页。</div>

    <div class="of-card">
      <div class="of-h2" style="font-size:13px">手动填表</div>
      <div class="of-hint" style="margin-bottom:8px">立即对所有「参与自动填表」的表跑一次填表（按各自分组分别请求）。自动填表关着时也能用。</div>
      <button class="of-btn" id="of-tool-fill">立即填表</button>
      <span class="of-hint" id="of-tool-fill-state" style="margin-left:10px"></span>
    </div>

    <div class="of-card">
      <div class="of-h2" style="font-size:13px">数据同步（楼层变量）</div>
      <div class="of-hint" style="margin-bottom:8px">把当前<b>所有表</b>的快照写进楼层变量 <code>stat_data.开局框架</code>（形状：<code>{ 表名: [{列名: 值}…] }</code>），供状态栏 / 前端界面从消息变量读取。写在最新楼，同一楼重复同步会覆盖。</div>
      <label style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
        <input type="checkbox" id="of-tool-autosync"> 自动同步（收到 AI 回复、以及每次填表完成后，自动写入对应楼层）
      </label>
      <div style="display:flex;gap:8px;align-items:center;margin-top:8px">
        <button class="of-btn" id="of-tool-sync">手动同步到最新楼</button>
        <span class="of-hint" id="of-tool-sync-state"></span>
      </div>
      <div class="of-hint" style="margin-top:4px">最新楼当前是：${n<0?"（还没有消息）":`第 ${n} 楼`}。手动改过表格数据后，点一下手动同步即可刷新楼层变量。</div>
      <label style="display:flex;align-items:center;gap:8px;margin-top:10px">
        <input type="checkbox" id="of-tool-marker"> 对话末尾加 <code>&lt;StatusPlaceHolderImpl/&gt;</code>（状态栏渲染锚点）
      </label>
      <div class="of-hint">和「状态栏数据同步」脚本同款行为：收到 AI 回复后，若楼末没有标记就补一个（用户楼不处理、已有不重复）。开启时会顺手给最新 AI 楼补一次。会修改消息内容，介意慎开。</div>
    </div>

    <div class="of-card">
      <div class="of-h2" style="font-size:13px">清除楼层同步数据</div>
      <div class="of-hint" style="margin-bottom:8px">同步数据存在每楼的变量里，聊天文件会慢慢变大。定期清掉旧楼层的同步数据即可（只删 <code>stat_data.开局框架</code>，不碰消息内容和其它变量）。</div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <span>从第</span><input class="of-input" type="number" id="of-tool-clear-from" value="0" style="width:90px">
        <span>楼 到 第</span><input class="of-input" type="number" id="of-tool-clear-to" value="${Math.max(0,n)}" style="width:90px">
        <span>楼</span>
        <button class="of-btn of-btn-danger" id="of-tool-clear">清除</button>
      </div>
      <div class="of-hint" id="of-tool-clear-state" style="margin-top:6px"></div>
    </div>
  </div>`;let r=t.querySelector("#of-tool-fill"),s=t.querySelector("#of-tool-fill-state");r.addEventListener("click",async()=>{if(ns()){toastr?.warning?.("正在填表中，请稍候");return}r.disabled=!0,s.textContent="填表中…";try{await Hn({reason:"manual"})}finally{r.disabled=!1,s.textContent=""}});let a=t.querySelector("#of-tool-autosync");a.checked=e.autoSyncEnabled,a.addEventListener("change",()=>{Kr(a.checked),toastr?.success?.(a.checked?"已开启自动同步":"已关闭自动同步")});let o=t.querySelector("#of-tool-sync"),i=t.querySelector("#of-tool-sync-state");o.addEventListener("click",async()=>{o.disabled=!0,i.textContent="同步中…";let u=await J();o.disabled=!1,u.ok?(i.textContent=`已写入第 ${u.floor} 楼（${u.tables} 张表）`,toastr?.success?.(`已同步 ${u.tables} 张表到第 ${u.floor} 楼变量`)):(i.textContent="",toastr?.error?.("同步失败："+(u.error||"未知错误")))});let l=t.querySelector("#of-tool-marker");l.checked=e.statusPlaceholderEnabled,l.addEventListener("change",()=>{is(l.checked),toastr?.success?.(l.checked?"已开启状态栏标记":"已关闭状态栏标记")});let c=t.querySelector("#of-tool-clear"),d=t.querySelector("#of-tool-clear-state");c.addEventListener("click",async()=>{let u=parseInt(t.querySelector("#of-tool-clear-from").value,10),h=parseInt(t.querySelector("#of-tool-clear-to").value,10);if(isNaN(u)||isNaN(h)){toastr?.warning?.("请填写楼层范围");return}if(!confirm(`清除第 ${Math.min(u,h)}～${Math.max(u,h)} 楼的同步数据？（只删 stat_data.开局框架，不动消息内容）`))return;c.disabled=!0,d.textContent="清除中…";let f=await Yr(u,h);c.disabled=!1,d.textContent=`已扫描 ${f.scanned} 楼，清除 ${f.cleared} 楼的同步数据`,toastr?.success?.(`已清除 ${f.cleared} 楼的同步数据`)})}var Zn=[{name:"preset",label:"剑与汽水角色卡专用",icon:"📜",order:3,render:qs},{name:"jianbandai",label:"渐变带角色卡专用",icon:"🌈",order:4,render:zs},{name:"start",label:"开局",icon:"🎬",order:5,render:As},{name:"chat",label:"AI 对话",icon:"💬",order:10,render:Zs},{name:"tables",label:"表格数据",icon:"📋",order:20,render:Gs},{name:"sheetconf",label:"表结构/配置",icon:"⚙️",order:30,render:Ys},{name:"settings",label:"设置",icon:"🔌",order:40,render:Js},{name:"prompt",label:"提示词模板",icon:"📝",order:50,render:Ks},{name:"tools",label:"工具",icon:"🧰",order:90,render:ea}],Gn="start",ye=null,ln=null,on=!1;function ta(){let t=ye?._ofDispose;if(typeof t=="function")try{t()}catch(e){console.warn("[开局框架面板] 页面清理失败",e)}}function na(t){t.className="of-panel",t.innerHTML=`
    <nav class="of-nav" id="of-nav"></nav>
    <button class="of-collapse" id="of-collapse">◀</button>
    <div class="of-content" id="of-page"></div>
  `;let e=t.querySelector("#of-nav");ye=t.querySelector("#of-page"),ln=e;let n=t.querySelector("#of-collapse");function r(){ln&&(ln.innerHTML=Zn.map(s=>`<button class="of-nav-btn${s.name===Gn?" active":""}" data-page="${s.name}">${s.icon} ${s.label}</button>`).join(""))}e.addEventListener("click",s=>{let a=s.target.closest("[data-page]");a&&rn(a.getAttribute("data-page"))}),n.addEventListener("click",()=>{on=!on,e.style.display=on?"none":"",n.textContent=on?"▶":"◀"}),r(),rn("start")}function rn(t){let e=Zn.find(n=>n.name===t);if(!(!e||!ye)){Gn=t,ln?.querySelectorAll(".of-nav-btn").forEach(n=>{n.classList.toggle("active",n.getAttribute("data-page")===t)}),ta(),ye.innerHTML="";try{e.render(ye)}catch(n){ye.innerHTML=`<div style="padding:16px;color:#f38ba8">页面渲染失败: ${n.message}</div>`,console.error(`[开局框架面板] 页面 ${t} 渲染失败`,n)}}}function D(){if(!ye)return;ta(),ye.innerHTML="";let t=Zn.find(e=>e.name===Gn);if(t)try{t.render(ye)}catch(e){console.error(e)}}var dn="__OPENING_FRAMEWORK_INSTANCE__",sa="of-toggle",cn=!1,Rt=!1,ra=!1,aa=new Nt;function Yn(){vt()&&D()}async function _i(){Ot({onToggle:Yn}),Lr()||(console.error("[开局框架] TavernHelper API 不可用（需先安装并启用酒馆助手/TavernHelper），变量与生成功能将不可用"),toastr?.error?.("开局框架：TavernHelper 不可用，请确认已启用酒馆助手插件"));let e=Er().querySelector("#of-content");na(e),Rr(),aa.addDisposer(ge(Wt.CHAT_CHANGED,()=>{rs()}).stop),V().autoFillEnabled&&Xt(),es(),ls();let r=window[dn];r&&(r.status="ready"),setTimeout(()=>{Rt||document.getElementById(sa)||(console.warn("[开局框架] 未检测到悬浮球，已补挂"),Ot({onToggle:Yn}))},3e3),console.info(`[开局框架] v${bt} 初始化完成（悬浮球 / /opening 打开窗口）`)}function oa(){cn||Rt||(cn=!0,_i().catch(t=>{console.error("[开局框架] 初始化失败：",t),cn=!1;try{document.getElementById(sa)||Ot({onToggle:Yn})}catch{}ra||(ra=!0,setTimeout(()=>oa(),2e3)),toastr?.error?.("开局框架初始化失败："+t.message)}))}function wi(){Rt||(Rt=!0,kr(),zt(),aa.dispose(),br(),wr(),delete window[dn],Rt=!1,cn=!1)}(function(){let e=window;if(e[dn]){console.warn("[开局框架] 已存在活跃实例，跳过重复初始化");return}e[dn]={version:bt,source:"extension",status:"initializing",destroy:wi};let n=()=>{try{oa()}catch(r){console.error("[开局框架] 启动异常：",r)}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",n,{once:!0}):setTimeout(n,100)})();
