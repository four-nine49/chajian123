function se(t,e,n){return Math.max(e,Math.min(t,n))}function ae(t,e,n,r){return{x:Math.max(0,Math.min(t,Math.max(0,window.innerWidth-n))),y:Math.max(0,Math.min(e,Math.max(0,window.innerHeight-r)))}}var T;(function(t){t.assertEqual=s=>s;function e(s){}t.assertIs=e;function n(s){throw new Error}t.assertNever=n,t.arrayToEnum=s=>{let a={};for(let o of s)a[o]=o;return a},t.getValidEnumValues=s=>{let a=t.objectKeys(s).filter(i=>typeof s[s[i]]!="number"),o={};for(let i of a)o[i]=s[i];return t.objectValues(o)},t.objectValues=s=>t.objectKeys(s).map(function(a){return s[a]}),t.objectKeys=typeof Object.keys=="function"?s=>Object.keys(s):s=>{let a=[];for(let o in s)Object.prototype.hasOwnProperty.call(s,o)&&a.push(o);return a},t.find=(s,a)=>{for(let o of s)if(a(o))return o},t.isInteger=typeof Number.isInteger=="function"?s=>Number.isInteger(s):s=>typeof s=="number"&&isFinite(s)&&Math.floor(s)===s;function r(s,a=" | "){return s.map(o=>typeof o=="string"?`'${o}'`:o).join(a)}t.joinValues=r,t.jsonStringifyReplacer=(s,a)=>typeof a=="bigint"?a.toString():a})(T||(T={}));var Ct;(function(t){t.mergeShapes=(e,n)=>({...e,...n})})(Ct||(Ct={}));var y=T.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),J=t=>{switch(typeof t){case"undefined":return y.undefined;case"string":return y.string;case"number":return isNaN(t)?y.nan:y.number;case"boolean":return y.boolean;case"function":return y.function;case"bigint":return y.bigint;case"symbol":return y.symbol;case"object":return Array.isArray(t)?y.array:t===null?y.null:t.then&&typeof t.then=="function"&&t.catch&&typeof t.catch=="function"?y.promise:typeof Map<"u"&&t instanceof Map?y.map:typeof Set<"u"&&t instanceof Set?y.set:typeof Date<"u"&&t instanceof Date?y.date:y.object;default:return y.unknown}},f=T.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]),Hr=t=>JSON.stringify(t,null,2).replace(/"([^"]+)":/g,"$1:"),$=class t extends Error{constructor(e){super(),this.issues=[],this.addIssue=r=>{this.issues=[...this.issues,r]},this.addIssues=(r=[])=>{this.issues=[...this.issues,...r]};let n=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,n):this.__proto__=n,this.name="ZodError",this.issues=e}get errors(){return this.issues}format(e){let n=e||function(a){return a.message},r={_errors:[]},s=a=>{for(let o of a.issues)if(o.code==="invalid_union")o.unionErrors.map(s);else if(o.code==="invalid_return_type")s(o.returnTypeError);else if(o.code==="invalid_arguments")s(o.argumentsError);else if(o.path.length===0)r._errors.push(n(o));else{let i=r,l=0;for(;l<o.path.length;){let c=o.path[l];l===o.path.length-1?(i[c]=i[c]||{_errors:[]},i[c]._errors.push(n(o))):i[c]=i[c]||{_errors:[]},i=i[c],l++}}};return s(this),r}static assert(e){if(!(e instanceof t))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,T.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=n=>n.message){let n={},r=[];for(let s of this.issues)s.path.length>0?(n[s.path[0]]=n[s.path[0]]||[],n[s.path[0]].push(e(s))):r.push(e(s));return{formErrors:r,fieldErrors:n}}get formErrors(){return this.flatten()}};$.create=t=>new $(t);var Ee=(t,e)=>{let n;switch(t.code){case f.invalid_type:t.received===y.undefined?n="Required":n=`Expected ${t.expected}, received ${t.received}`;break;case f.invalid_literal:n=`Invalid literal value, expected ${JSON.stringify(t.expected,T.jsonStringifyReplacer)}`;break;case f.unrecognized_keys:n=`Unrecognized key(s) in object: ${T.joinValues(t.keys,", ")}`;break;case f.invalid_union:n="Invalid input";break;case f.invalid_union_discriminator:n=`Invalid discriminator value. Expected ${T.joinValues(t.options)}`;break;case f.invalid_enum_value:n=`Invalid enum value. Expected ${T.joinValues(t.options)}, received '${t.received}'`;break;case f.invalid_arguments:n="Invalid function arguments";break;case f.invalid_return_type:n="Invalid function return type";break;case f.invalid_date:n="Invalid date";break;case f.invalid_string:typeof t.validation=="object"?"includes"in t.validation?(n=`Invalid input: must include "${t.validation.includes}"`,typeof t.validation.position=="number"&&(n=`${n} at one or more positions greater than or equal to ${t.validation.position}`)):"startsWith"in t.validation?n=`Invalid input: must start with "${t.validation.startsWith}"`:"endsWith"in t.validation?n=`Invalid input: must end with "${t.validation.endsWith}"`:T.assertNever(t.validation):t.validation!=="regex"?n=`Invalid ${t.validation}`:n="Invalid";break;case f.too_small:t.type==="array"?n=`Array must contain ${t.exact?"exactly":t.inclusive?"at least":"more than"} ${t.minimum} element(s)`:t.type==="string"?n=`String must contain ${t.exact?"exactly":t.inclusive?"at least":"over"} ${t.minimum} character(s)`:t.type==="number"?n=`Number must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "}${t.minimum}`:t.type==="date"?n=`Date must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(t.minimum))}`:n="Invalid input";break;case f.too_big:t.type==="array"?n=`Array must contain ${t.exact?"exactly":t.inclusive?"at most":"less than"} ${t.maximum} element(s)`:t.type==="string"?n=`String must contain ${t.exact?"exactly":t.inclusive?"at most":"under"} ${t.maximum} character(s)`:t.type==="number"?n=`Number must be ${t.exact?"exactly":t.inclusive?"less than or equal to":"less than"} ${t.maximum}`:t.type==="bigint"?n=`BigInt must be ${t.exact?"exactly":t.inclusive?"less than or equal to":"less than"} ${t.maximum}`:t.type==="date"?n=`Date must be ${t.exact?"exactly":t.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(t.maximum))}`:n="Invalid input";break;case f.custom:n="Invalid input";break;case f.invalid_intersection_types:n="Intersection results could not be merged";break;case f.not_multiple_of:n=`Number must be a multiple of ${t.multipleOf}`;break;case f.not_finite:n="Number must be finite";break;default:n=e.defaultError,T.assertNever(t)}return{message:n}},cn=Ee;function jr(t){cn=t}function Je(){return cn}var Qe=t=>{let{data:e,path:n,errorMaps:r,issueData:s}=t,a=[...n,...s.path||[]],o={...s,path:a};if(s.message!==void 0)return{...s,path:a,message:s.message};let i="",l=r.filter(c=>!!c).slice().reverse();for(let c of l)i=c(o,{data:e,defaultError:i}).message;return{...s,path:a,message:i}},qr=[];function h(t,e){let n=Je(),r=Qe({issueData:e,data:t.data,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,n,n===Ee?void 0:Ee].filter(s=>!!s)});t.common.issues.push(r)}var I=class t{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,n){let r=[];for(let s of n){if(s.status==="aborted")return _;s.status==="dirty"&&e.dirty(),r.push(s.value)}return{status:e.value,value:r}}static async mergeObjectAsync(e,n){let r=[];for(let s of n){let a=await s.key,o=await s.value;r.push({key:a,value:o})}return t.mergeObjectSync(e,r)}static mergeObjectSync(e,n){let r={};for(let s of n){let{key:a,value:o}=s;if(a.status==="aborted"||o.status==="aborted")return _;a.status==="dirty"&&e.dirty(),o.status==="dirty"&&e.dirty(),a.value!=="__proto__"&&(typeof o.value<"u"||s.alwaysSet)&&(r[a.value]=o.value)}return{status:e.value,value:r}}},_=Object.freeze({status:"aborted"}),ke=t=>({status:"dirty",value:t}),M=t=>({status:"valid",value:t}),$t=t=>t.status==="aborted",Pt=t=>t.status==="dirty",je=t=>t.status==="valid",qe=t=>typeof Promise<"u"&&t instanceof Promise;function et(t,e,n,r){if(n==="a"&&!r)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?t!==e||!r:!e.has(t))throw new TypeError("Cannot read private member from an object whose class did not declare it");return n==="m"?r:n==="a"?r.call(t):r?r.value:e.get(t)}function dn(t,e,n,r,s){if(r==="m")throw new TypeError("Private method is not writable");if(r==="a"&&!s)throw new TypeError("Private accessor was defined without a setter");if(typeof e=="function"?t!==e||!s:!e.has(t))throw new TypeError("Cannot write private member to an object whose class did not declare it");return r==="a"?s.call(t,n):s?s.value=n:e.set(t,n),n}var v;(function(t){t.errToObj=e=>typeof e=="string"?{message:e}:e||{},t.toString=e=>typeof e=="string"?e:e?.message})(v||(v={}));var Ne,He,H=class{constructor(e,n,r,s){this._cachedPath=[],this.parent=e,this.data=n,this._path=r,this._key=s}get path(){return this._cachedPath.length||(this._key instanceof Array?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}},on=(t,e)=>{if(je(e))return{success:!0,data:e.value};if(!t.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;let n=new $(t.common.issues);return this._error=n,this._error}}};function w(t){if(!t)return{};let{errorMap:e,invalid_type_error:n,required_error:r,description:s}=t;if(e&&(n||r))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:s}:{errorMap:(o,i)=>{var l,c;let{message:d}=t;return o.code==="invalid_enum_value"?{message:d??i.defaultError}:typeof i.data>"u"?{message:(l=d??r)!==null&&l!==void 0?l:i.defaultError}:o.code!=="invalid_type"?{message:i.defaultError}:{message:(c=d??n)!==null&&c!==void 0?c:i.defaultError}},description:s}}var S=class{constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this)}get description(){return this._def.description}_getType(e){return J(e.data)}_getOrReturnCtx(e,n){return n||{common:e.parent.common,data:e.data,parsedType:J(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new I,ctx:{common:e.parent.common,data:e.data,parsedType:J(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){let n=this._parse(e);if(qe(n))throw new Error("Synchronous parse encountered promise.");return n}_parseAsync(e){let n=this._parse(e);return Promise.resolve(n)}parse(e,n){let r=this.safeParse(e,n);if(r.success)return r.data;throw r.error}safeParse(e,n){var r;let s={common:{issues:[],async:(r=n?.async)!==null&&r!==void 0?r:!1,contextualErrorMap:n?.errorMap},path:n?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:J(e)},a=this._parseSync({data:e,path:s.path,parent:s});return on(s,a)}async parseAsync(e,n){let r=await this.safeParseAsync(e,n);if(r.success)return r.data;throw r.error}async safeParseAsync(e,n){let r={common:{issues:[],contextualErrorMap:n?.errorMap,async:!0},path:n?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:J(e)},s=this._parse({data:e,path:r.path,parent:r}),a=await(qe(s)?s:Promise.resolve(s));return on(r,a)}refine(e,n){let r=s=>typeof n=="string"||typeof n>"u"?{message:n}:typeof n=="function"?n(s):n;return this._refinement((s,a)=>{let o=e(s),i=()=>a.addIssue({code:f.custom,...r(s)});return typeof Promise<"u"&&o instanceof Promise?o.then(l=>l?!0:(i(),!1)):o?!0:(i(),!1)})}refinement(e,n){return this._refinement((r,s)=>e(r)?!0:(s.addIssue(typeof n=="function"?n(r,s):n),!1))}_refinement(e){return new P({schema:this,typeName:b.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}optional(){return N.create(this,this._def)}nullable(){return z.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return W.create(this,this._def)}promise(){return te.create(this,this._def)}or(e){return pe.create([this,e],this._def)}and(e){return fe.create(this,e,this._def)}transform(e){return new P({...w(this._def),schema:this,typeName:b.ZodEffects,effect:{type:"transform",transform:e}})}default(e){let n=typeof e=="function"?e:()=>e;return new ve({...w(this._def),innerType:this,defaultValue:n,typeName:b.ZodDefault})}brand(){return new Fe({typeName:b.ZodBranded,type:this,...w(this._def)})}catch(e){let n=typeof e=="function"?e:()=>e;return new xe({...w(this._def),innerType:this,catchValue:n,typeName:b.ZodCatch})}describe(e){let n=this.constructor;return new n({...this._def,description:e})}pipe(e){return Ze.create(this,e)}readonly(){return be.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}},Fr=/^c[^\s-]{8,}$/i,Zr=/^[0-9a-z]+$/,Ur=/^[0-9A-HJKMNP-TV-Z]{26}$/,Vr=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,zr=/^[a-z0-9_-]{21}$/i,Br=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,Xr=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,Gr="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$",Lt,Wr=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Yr=/^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,Kr=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,un="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",Jr=new RegExp(`^${un}$`);function pn(t){let e="([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";return t.precision?e=`${e}\\.\\d{${t.precision}}`:t.precision==null&&(e=`${e}(\\.\\d+)?`),e}function Qr(t){return new RegExp(`^${pn(t)}$`)}function fn(t){let e=`${un}T${pn(t)}`,n=[];return n.push(t.local?"Z?":"Z"),t.offset&&n.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${n.join("|")})`,new RegExp(`^${e}$`)}function es(t,e){return!!((e==="v4"||!e)&&Wr.test(t)||(e==="v6"||!e)&&Yr.test(t))}var Q=class t extends S{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==y.string){let a=this._getOrReturnCtx(e);return h(a,{code:f.invalid_type,expected:y.string,received:a.parsedType}),_}let r=new I,s;for(let a of this._def.checks)if(a.kind==="min")e.data.length<a.value&&(s=this._getOrReturnCtx(e,s),h(s,{code:f.too_small,minimum:a.value,type:"string",inclusive:!0,exact:!1,message:a.message}),r.dirty());else if(a.kind==="max")e.data.length>a.value&&(s=this._getOrReturnCtx(e,s),h(s,{code:f.too_big,maximum:a.value,type:"string",inclusive:!0,exact:!1,message:a.message}),r.dirty());else if(a.kind==="length"){let o=e.data.length>a.value,i=e.data.length<a.value;(o||i)&&(s=this._getOrReturnCtx(e,s),o?h(s,{code:f.too_big,maximum:a.value,type:"string",inclusive:!0,exact:!0,message:a.message}):i&&h(s,{code:f.too_small,minimum:a.value,type:"string",inclusive:!0,exact:!0,message:a.message}),r.dirty())}else if(a.kind==="email")Xr.test(e.data)||(s=this._getOrReturnCtx(e,s),h(s,{validation:"email",code:f.invalid_string,message:a.message}),r.dirty());else if(a.kind==="emoji")Lt||(Lt=new RegExp(Gr,"u")),Lt.test(e.data)||(s=this._getOrReturnCtx(e,s),h(s,{validation:"emoji",code:f.invalid_string,message:a.message}),r.dirty());else if(a.kind==="uuid")Vr.test(e.data)||(s=this._getOrReturnCtx(e,s),h(s,{validation:"uuid",code:f.invalid_string,message:a.message}),r.dirty());else if(a.kind==="nanoid")zr.test(e.data)||(s=this._getOrReturnCtx(e,s),h(s,{validation:"nanoid",code:f.invalid_string,message:a.message}),r.dirty());else if(a.kind==="cuid")Fr.test(e.data)||(s=this._getOrReturnCtx(e,s),h(s,{validation:"cuid",code:f.invalid_string,message:a.message}),r.dirty());else if(a.kind==="cuid2")Zr.test(e.data)||(s=this._getOrReturnCtx(e,s),h(s,{validation:"cuid2",code:f.invalid_string,message:a.message}),r.dirty());else if(a.kind==="ulid")Ur.test(e.data)||(s=this._getOrReturnCtx(e,s),h(s,{validation:"ulid",code:f.invalid_string,message:a.message}),r.dirty());else if(a.kind==="url")try{new URL(e.data)}catch{s=this._getOrReturnCtx(e,s),h(s,{validation:"url",code:f.invalid_string,message:a.message}),r.dirty()}else a.kind==="regex"?(a.regex.lastIndex=0,a.regex.test(e.data)||(s=this._getOrReturnCtx(e,s),h(s,{validation:"regex",code:f.invalid_string,message:a.message}),r.dirty())):a.kind==="trim"?e.data=e.data.trim():a.kind==="includes"?e.data.includes(a.value,a.position)||(s=this._getOrReturnCtx(e,s),h(s,{code:f.invalid_string,validation:{includes:a.value,position:a.position},message:a.message}),r.dirty()):a.kind==="toLowerCase"?e.data=e.data.toLowerCase():a.kind==="toUpperCase"?e.data=e.data.toUpperCase():a.kind==="startsWith"?e.data.startsWith(a.value)||(s=this._getOrReturnCtx(e,s),h(s,{code:f.invalid_string,validation:{startsWith:a.value},message:a.message}),r.dirty()):a.kind==="endsWith"?e.data.endsWith(a.value)||(s=this._getOrReturnCtx(e,s),h(s,{code:f.invalid_string,validation:{endsWith:a.value},message:a.message}),r.dirty()):a.kind==="datetime"?fn(a).test(e.data)||(s=this._getOrReturnCtx(e,s),h(s,{code:f.invalid_string,validation:"datetime",message:a.message}),r.dirty()):a.kind==="date"?Jr.test(e.data)||(s=this._getOrReturnCtx(e,s),h(s,{code:f.invalid_string,validation:"date",message:a.message}),r.dirty()):a.kind==="time"?Qr(a).test(e.data)||(s=this._getOrReturnCtx(e,s),h(s,{code:f.invalid_string,validation:"time",message:a.message}),r.dirty()):a.kind==="duration"?Br.test(e.data)||(s=this._getOrReturnCtx(e,s),h(s,{validation:"duration",code:f.invalid_string,message:a.message}),r.dirty()):a.kind==="ip"?es(e.data,a.version)||(s=this._getOrReturnCtx(e,s),h(s,{validation:"ip",code:f.invalid_string,message:a.message}),r.dirty()):a.kind==="base64"?Kr.test(e.data)||(s=this._getOrReturnCtx(e,s),h(s,{validation:"base64",code:f.invalid_string,message:a.message}),r.dirty()):T.assertNever(a);return{status:r.value,value:e.data}}_regex(e,n,r){return this.refinement(s=>e.test(s),{validation:n,code:f.invalid_string,...v.errToObj(r)})}_addCheck(e){return new t({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...v.errToObj(e)})}url(e){return this._addCheck({kind:"url",...v.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...v.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...v.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...v.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...v.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...v.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...v.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...v.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...v.errToObj(e)})}datetime(e){var n,r;return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof e?.precision>"u"?null:e?.precision,offset:(n=e?.offset)!==null&&n!==void 0?n:!1,local:(r=e?.local)!==null&&r!==void 0?r:!1,...v.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof e?.precision>"u"?null:e?.precision,...v.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...v.errToObj(e)})}regex(e,n){return this._addCheck({kind:"regex",regex:e,...v.errToObj(n)})}includes(e,n){return this._addCheck({kind:"includes",value:e,position:n?.position,...v.errToObj(n?.message)})}startsWith(e,n){return this._addCheck({kind:"startsWith",value:e,...v.errToObj(n)})}endsWith(e,n){return this._addCheck({kind:"endsWith",value:e,...v.errToObj(n)})}min(e,n){return this._addCheck({kind:"min",value:e,...v.errToObj(n)})}max(e,n){return this._addCheck({kind:"max",value:e,...v.errToObj(n)})}length(e,n){return this._addCheck({kind:"length",value:e,...v.errToObj(n)})}nonempty(e){return this.min(1,v.errToObj(e))}trim(){return new t({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new t({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new t({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get minLength(){let e=null;for(let n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e}get maxLength(){let e=null;for(let n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e}};Q.create=t=>{var e;return new Q({checks:[],typeName:b.ZodString,coerce:(e=t?.coerce)!==null&&e!==void 0?e:!1,...w(t)})};function ts(t,e){let n=(t.toString().split(".")[1]||"").length,r=(e.toString().split(".")[1]||"").length,s=n>r?n:r,a=parseInt(t.toFixed(s).replace(".","")),o=parseInt(e.toFixed(s).replace(".",""));return a%o/Math.pow(10,s)}var oe=class t extends S{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==y.number){let a=this._getOrReturnCtx(e);return h(a,{code:f.invalid_type,expected:y.number,received:a.parsedType}),_}let r,s=new I;for(let a of this._def.checks)a.kind==="int"?T.isInteger(e.data)||(r=this._getOrReturnCtx(e,r),h(r,{code:f.invalid_type,expected:"integer",received:"float",message:a.message}),s.dirty()):a.kind==="min"?(a.inclusive?e.data<a.value:e.data<=a.value)&&(r=this._getOrReturnCtx(e,r),h(r,{code:f.too_small,minimum:a.value,type:"number",inclusive:a.inclusive,exact:!1,message:a.message}),s.dirty()):a.kind==="max"?(a.inclusive?e.data>a.value:e.data>=a.value)&&(r=this._getOrReturnCtx(e,r),h(r,{code:f.too_big,maximum:a.value,type:"number",inclusive:a.inclusive,exact:!1,message:a.message}),s.dirty()):a.kind==="multipleOf"?ts(e.data,a.value)!==0&&(r=this._getOrReturnCtx(e,r),h(r,{code:f.not_multiple_of,multipleOf:a.value,message:a.message}),s.dirty()):a.kind==="finite"?Number.isFinite(e.data)||(r=this._getOrReturnCtx(e,r),h(r,{code:f.not_finite,message:a.message}),s.dirty()):T.assertNever(a);return{status:s.value,value:e.data}}gte(e,n){return this.setLimit("min",e,!0,v.toString(n))}gt(e,n){return this.setLimit("min",e,!1,v.toString(n))}lte(e,n){return this.setLimit("max",e,!0,v.toString(n))}lt(e,n){return this.setLimit("max",e,!1,v.toString(n))}setLimit(e,n,r,s){return new t({...this._def,checks:[...this._def.checks,{kind:e,value:n,inclusive:r,message:v.toString(s)}]})}_addCheck(e){return new t({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:v.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:v.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:v.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:v.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:v.toString(e)})}multipleOf(e,n){return this._addCheck({kind:"multipleOf",value:e,message:v.toString(n)})}finite(e){return this._addCheck({kind:"finite",message:v.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:v.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:v.toString(e)})}get minValue(){let e=null;for(let n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e}get maxValue(){let e=null;for(let n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&T.isInteger(e.value))}get isFinite(){let e=null,n=null;for(let r of this._def.checks){if(r.kind==="finite"||r.kind==="int"||r.kind==="multipleOf")return!0;r.kind==="min"?(n===null||r.value>n)&&(n=r.value):r.kind==="max"&&(e===null||r.value<e)&&(e=r.value)}return Number.isFinite(n)&&Number.isFinite(e)}};oe.create=t=>new oe({checks:[],typeName:b.ZodNumber,coerce:t?.coerce||!1,...w(t)});var ie=class t extends S{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce&&(e.data=BigInt(e.data)),this._getType(e)!==y.bigint){let a=this._getOrReturnCtx(e);return h(a,{code:f.invalid_type,expected:y.bigint,received:a.parsedType}),_}let r,s=new I;for(let a of this._def.checks)a.kind==="min"?(a.inclusive?e.data<a.value:e.data<=a.value)&&(r=this._getOrReturnCtx(e,r),h(r,{code:f.too_small,type:"bigint",minimum:a.value,inclusive:a.inclusive,message:a.message}),s.dirty()):a.kind==="max"?(a.inclusive?e.data>a.value:e.data>=a.value)&&(r=this._getOrReturnCtx(e,r),h(r,{code:f.too_big,type:"bigint",maximum:a.value,inclusive:a.inclusive,message:a.message}),s.dirty()):a.kind==="multipleOf"?e.data%a.value!==BigInt(0)&&(r=this._getOrReturnCtx(e,r),h(r,{code:f.not_multiple_of,multipleOf:a.value,message:a.message}),s.dirty()):T.assertNever(a);return{status:s.value,value:e.data}}gte(e,n){return this.setLimit("min",e,!0,v.toString(n))}gt(e,n){return this.setLimit("min",e,!1,v.toString(n))}lte(e,n){return this.setLimit("max",e,!0,v.toString(n))}lt(e,n){return this.setLimit("max",e,!1,v.toString(n))}setLimit(e,n,r,s){return new t({...this._def,checks:[...this._def.checks,{kind:e,value:n,inclusive:r,message:v.toString(s)}]})}_addCheck(e){return new t({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:v.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:v.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:v.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:v.toString(e)})}multipleOf(e,n){return this._addCheck({kind:"multipleOf",value:e,message:v.toString(n)})}get minValue(){let e=null;for(let n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e}get maxValue(){let e=null;for(let n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e}};ie.create=t=>{var e;return new ie({checks:[],typeName:b.ZodBigInt,coerce:(e=t?.coerce)!==null&&e!==void 0?e:!1,...w(t)})};var le=class extends S{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==y.boolean){let r=this._getOrReturnCtx(e);return h(r,{code:f.invalid_type,expected:y.boolean,received:r.parsedType}),_}return M(e.data)}};le.create=t=>new le({typeName:b.ZodBoolean,coerce:t?.coerce||!1,...w(t)});var ce=class t extends S{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==y.date){let a=this._getOrReturnCtx(e);return h(a,{code:f.invalid_type,expected:y.date,received:a.parsedType}),_}if(isNaN(e.data.getTime())){let a=this._getOrReturnCtx(e);return h(a,{code:f.invalid_date}),_}let r=new I,s;for(let a of this._def.checks)a.kind==="min"?e.data.getTime()<a.value&&(s=this._getOrReturnCtx(e,s),h(s,{code:f.too_small,message:a.message,inclusive:!0,exact:!1,minimum:a.value,type:"date"}),r.dirty()):a.kind==="max"?e.data.getTime()>a.value&&(s=this._getOrReturnCtx(e,s),h(s,{code:f.too_big,message:a.message,inclusive:!0,exact:!1,maximum:a.value,type:"date"}),r.dirty()):T.assertNever(a);return{status:r.value,value:new Date(e.data.getTime())}}_addCheck(e){return new t({...this._def,checks:[...this._def.checks,e]})}min(e,n){return this._addCheck({kind:"min",value:e.getTime(),message:v.toString(n)})}max(e,n){return this._addCheck({kind:"max",value:e.getTime(),message:v.toString(n)})}get minDate(){let e=null;for(let n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(let n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e!=null?new Date(e):null}};ce.create=t=>new ce({checks:[],coerce:t?.coerce||!1,typeName:b.ZodDate,...w(t)});var Re=class extends S{_parse(e){if(this._getType(e)!==y.symbol){let r=this._getOrReturnCtx(e);return h(r,{code:f.invalid_type,expected:y.symbol,received:r.parsedType}),_}return M(e.data)}};Re.create=t=>new Re({typeName:b.ZodSymbol,...w(t)});var de=class extends S{_parse(e){if(this._getType(e)!==y.undefined){let r=this._getOrReturnCtx(e);return h(r,{code:f.invalid_type,expected:y.undefined,received:r.parsedType}),_}return M(e.data)}};de.create=t=>new de({typeName:b.ZodUndefined,...w(t)});var ue=class extends S{_parse(e){if(this._getType(e)!==y.null){let r=this._getOrReturnCtx(e);return h(r,{code:f.invalid_type,expected:y.null,received:r.parsedType}),_}return M(e.data)}};ue.create=t=>new ue({typeName:b.ZodNull,...w(t)});var ee=class extends S{constructor(){super(...arguments),this._any=!0}_parse(e){return M(e.data)}};ee.create=t=>new ee({typeName:b.ZodAny,...w(t)});var G=class extends S{constructor(){super(...arguments),this._unknown=!0}_parse(e){return M(e.data)}};G.create=t=>new G({typeName:b.ZodUnknown,...w(t)});var U=class extends S{_parse(e){let n=this._getOrReturnCtx(e);return h(n,{code:f.invalid_type,expected:y.never,received:n.parsedType}),_}};U.create=t=>new U({typeName:b.ZodNever,...w(t)});var Ae=class extends S{_parse(e){if(this._getType(e)!==y.undefined){let r=this._getOrReturnCtx(e);return h(r,{code:f.invalid_type,expected:y.void,received:r.parsedType}),_}return M(e.data)}};Ae.create=t=>new Ae({typeName:b.ZodVoid,...w(t)});var W=class t extends S{_parse(e){let{ctx:n,status:r}=this._processInputParams(e),s=this._def;if(n.parsedType!==y.array)return h(n,{code:f.invalid_type,expected:y.array,received:n.parsedType}),_;if(s.exactLength!==null){let o=n.data.length>s.exactLength.value,i=n.data.length<s.exactLength.value;(o||i)&&(h(n,{code:o?f.too_big:f.too_small,minimum:i?s.exactLength.value:void 0,maximum:o?s.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:s.exactLength.message}),r.dirty())}if(s.minLength!==null&&n.data.length<s.minLength.value&&(h(n,{code:f.too_small,minimum:s.minLength.value,type:"array",inclusive:!0,exact:!1,message:s.minLength.message}),r.dirty()),s.maxLength!==null&&n.data.length>s.maxLength.value&&(h(n,{code:f.too_big,maximum:s.maxLength.value,type:"array",inclusive:!0,exact:!1,message:s.maxLength.message}),r.dirty()),n.common.async)return Promise.all([...n.data].map((o,i)=>s.type._parseAsync(new H(n,o,n.path,i)))).then(o=>I.mergeArray(r,o));let a=[...n.data].map((o,i)=>s.type._parseSync(new H(n,o,n.path,i)));return I.mergeArray(r,a)}get element(){return this._def.type}min(e,n){return new t({...this._def,minLength:{value:e,message:v.toString(n)}})}max(e,n){return new t({...this._def,maxLength:{value:e,message:v.toString(n)}})}length(e,n){return new t({...this._def,exactLength:{value:e,message:v.toString(n)}})}nonempty(e){return this.min(1,e)}};W.create=(t,e)=>new W({type:t,minLength:null,maxLength:null,exactLength:null,typeName:b.ZodArray,...w(e)});function Te(t){if(t instanceof C){let e={};for(let n in t.shape){let r=t.shape[n];e[n]=N.create(Te(r))}return new C({...t._def,shape:()=>e})}else return t instanceof W?new W({...t._def,type:Te(t.element)}):t instanceof N?N.create(Te(t.unwrap())):t instanceof z?z.create(Te(t.unwrap())):t instanceof V?V.create(t.items.map(e=>Te(e))):t}var C=class t extends S{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;let e=this._def.shape(),n=T.objectKeys(e);return this._cached={shape:e,keys:n}}_parse(e){if(this._getType(e)!==y.object){let c=this._getOrReturnCtx(e);return h(c,{code:f.invalid_type,expected:y.object,received:c.parsedType}),_}let{status:r,ctx:s}=this._processInputParams(e),{shape:a,keys:o}=this._getCached(),i=[];if(!(this._def.catchall instanceof U&&this._def.unknownKeys==="strip"))for(let c in s.data)o.includes(c)||i.push(c);let l=[];for(let c of o){let d=a[c],u=s.data[c];l.push({key:{status:"valid",value:c},value:d._parse(new H(s,u,s.path,c)),alwaysSet:c in s.data})}if(this._def.catchall instanceof U){let c=this._def.unknownKeys;if(c==="passthrough")for(let d of i)l.push({key:{status:"valid",value:d},value:{status:"valid",value:s.data[d]}});else if(c==="strict")i.length>0&&(h(s,{code:f.unrecognized_keys,keys:i}),r.dirty());else if(c!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{let c=this._def.catchall;for(let d of i){let u=s.data[d];l.push({key:{status:"valid",value:d},value:c._parse(new H(s,u,s.path,d)),alwaysSet:d in s.data})}}return s.common.async?Promise.resolve().then(async()=>{let c=[];for(let d of l){let u=await d.key,m=await d.value;c.push({key:u,value:m,alwaysSet:d.alwaysSet})}return c}).then(c=>I.mergeObjectSync(r,c)):I.mergeObjectSync(r,l)}get shape(){return this._def.shape()}strict(e){return v.errToObj,new t({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(n,r)=>{var s,a,o,i;let l=(o=(a=(s=this._def).errorMap)===null||a===void 0?void 0:a.call(s,n,r).message)!==null&&o!==void 0?o:r.defaultError;return n.code==="unrecognized_keys"?{message:(i=v.errToObj(e).message)!==null&&i!==void 0?i:l}:{message:l}}}:{}})}strip(){return new t({...this._def,unknownKeys:"strip"})}passthrough(){return new t({...this._def,unknownKeys:"passthrough"})}extend(e){return new t({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new t({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:b.ZodObject})}setKey(e,n){return this.augment({[e]:n})}catchall(e){return new t({...this._def,catchall:e})}pick(e){let n={};return T.objectKeys(e).forEach(r=>{e[r]&&this.shape[r]&&(n[r]=this.shape[r])}),new t({...this._def,shape:()=>n})}omit(e){let n={};return T.objectKeys(this.shape).forEach(r=>{e[r]||(n[r]=this.shape[r])}),new t({...this._def,shape:()=>n})}deepPartial(){return Te(this)}partial(e){let n={};return T.objectKeys(this.shape).forEach(r=>{let s=this.shape[r];e&&!e[r]?n[r]=s:n[r]=s.optional()}),new t({...this._def,shape:()=>n})}required(e){let n={};return T.objectKeys(this.shape).forEach(r=>{if(e&&!e[r])n[r]=this.shape[r];else{let a=this.shape[r];for(;a instanceof N;)a=a._def.innerType;n[r]=a}}),new t({...this._def,shape:()=>n})}keyof(){return mn(T.objectKeys(this.shape))}};C.create=(t,e)=>new C({shape:()=>t,unknownKeys:"strip",catchall:U.create(),typeName:b.ZodObject,...w(e)});C.strictCreate=(t,e)=>new C({shape:()=>t,unknownKeys:"strict",catchall:U.create(),typeName:b.ZodObject,...w(e)});C.lazycreate=(t,e)=>new C({shape:t,unknownKeys:"strip",catchall:U.create(),typeName:b.ZodObject,...w(e)});var pe=class extends S{_parse(e){let{ctx:n}=this._processInputParams(e),r=this._def.options;function s(a){for(let i of a)if(i.result.status==="valid")return i.result;for(let i of a)if(i.result.status==="dirty")return n.common.issues.push(...i.ctx.common.issues),i.result;let o=a.map(i=>new $(i.ctx.common.issues));return h(n,{code:f.invalid_union,unionErrors:o}),_}if(n.common.async)return Promise.all(r.map(async a=>{let o={...n,common:{...n.common,issues:[]},parent:null};return{result:await a._parseAsync({data:n.data,path:n.path,parent:o}),ctx:o}})).then(s);{let a,o=[];for(let l of r){let c={...n,common:{...n.common,issues:[]},parent:null},d=l._parseSync({data:n.data,path:n.path,parent:c});if(d.status==="valid")return d;d.status==="dirty"&&!a&&(a={result:d,ctx:c}),c.common.issues.length&&o.push(c.common.issues)}if(a)return n.common.issues.push(...a.ctx.common.issues),a.result;let i=o.map(l=>new $(l));return h(n,{code:f.invalid_union,unionErrors:i}),_}}get options(){return this._def.options}};pe.create=(t,e)=>new pe({options:t,typeName:b.ZodUnion,...w(e)});var X=t=>t instanceof me?X(t.schema):t instanceof P?X(t.innerType()):t instanceof ge?[t.value]:t instanceof he?t.options:t instanceof ye?T.objectValues(t.enum):t instanceof ve?X(t._def.innerType):t instanceof de?[void 0]:t instanceof ue?[null]:t instanceof N?[void 0,...X(t.unwrap())]:t instanceof z?[null,...X(t.unwrap())]:t instanceof Fe||t instanceof be?X(t.unwrap()):t instanceof xe?X(t._def.innerType):[],tt=class t extends S{_parse(e){let{ctx:n}=this._processInputParams(e);if(n.parsedType!==y.object)return h(n,{code:f.invalid_type,expected:y.object,received:n.parsedType}),_;let r=this.discriminator,s=n.data[r],a=this.optionsMap.get(s);return a?n.common.async?a._parseAsync({data:n.data,path:n.path,parent:n}):a._parseSync({data:n.data,path:n.path,parent:n}):(h(n,{code:f.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[r]}),_)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(e,n,r){let s=new Map;for(let a of n){let o=X(a.shape[e]);if(!o.length)throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);for(let i of o){if(s.has(i))throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(i)}`);s.set(i,a)}}return new t({typeName:b.ZodDiscriminatedUnion,discriminator:e,options:n,optionsMap:s,...w(r)})}};function Ot(t,e){let n=J(t),r=J(e);if(t===e)return{valid:!0,data:t};if(n===y.object&&r===y.object){let s=T.objectKeys(e),a=T.objectKeys(t).filter(i=>s.indexOf(i)!==-1),o={...t,...e};for(let i of a){let l=Ot(t[i],e[i]);if(!l.valid)return{valid:!1};o[i]=l.data}return{valid:!0,data:o}}else if(n===y.array&&r===y.array){if(t.length!==e.length)return{valid:!1};let s=[];for(let a=0;a<t.length;a++){let o=t[a],i=e[a],l=Ot(o,i);if(!l.valid)return{valid:!1};s.push(l.data)}return{valid:!0,data:s}}else return n===y.date&&r===y.date&&+t==+e?{valid:!0,data:t}:{valid:!1}}var fe=class extends S{_parse(e){let{status:n,ctx:r}=this._processInputParams(e),s=(a,o)=>{if($t(a)||$t(o))return _;let i=Ot(a.value,o.value);return i.valid?((Pt(a)||Pt(o))&&n.dirty(),{status:n.value,value:i.data}):(h(r,{code:f.invalid_intersection_types}),_)};return r.common.async?Promise.all([this._def.left._parseAsync({data:r.data,path:r.path,parent:r}),this._def.right._parseAsync({data:r.data,path:r.path,parent:r})]).then(([a,o])=>s(a,o)):s(this._def.left._parseSync({data:r.data,path:r.path,parent:r}),this._def.right._parseSync({data:r.data,path:r.path,parent:r}))}};fe.create=(t,e,n)=>new fe({left:t,right:e,typeName:b.ZodIntersection,...w(n)});var V=class t extends S{_parse(e){let{status:n,ctx:r}=this._processInputParams(e);if(r.parsedType!==y.array)return h(r,{code:f.invalid_type,expected:y.array,received:r.parsedType}),_;if(r.data.length<this._def.items.length)return h(r,{code:f.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),_;!this._def.rest&&r.data.length>this._def.items.length&&(h(r,{code:f.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),n.dirty());let a=[...r.data].map((o,i)=>{let l=this._def.items[i]||this._def.rest;return l?l._parse(new H(r,o,r.path,i)):null}).filter(o=>!!o);return r.common.async?Promise.all(a).then(o=>I.mergeArray(n,o)):I.mergeArray(n,a)}get items(){return this._def.items}rest(e){return new t({...this._def,rest:e})}};V.create=(t,e)=>{if(!Array.isArray(t))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new V({items:t,typeName:b.ZodTuple,rest:null,...w(e)})};var nt=class t extends S{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:n,ctx:r}=this._processInputParams(e);if(r.parsedType!==y.object)return h(r,{code:f.invalid_type,expected:y.object,received:r.parsedType}),_;let s=[],a=this._def.keyType,o=this._def.valueType;for(let i in r.data)s.push({key:a._parse(new H(r,i,r.path,i)),value:o._parse(new H(r,r.data[i],r.path,i)),alwaysSet:i in r.data});return r.common.async?I.mergeObjectAsync(n,s):I.mergeObjectSync(n,s)}get element(){return this._def.valueType}static create(e,n,r){return n instanceof S?new t({keyType:e,valueType:n,typeName:b.ZodRecord,...w(r)}):new t({keyType:Q.create(),valueType:e,typeName:b.ZodRecord,...w(n)})}},Ie=class extends S{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){let{status:n,ctx:r}=this._processInputParams(e);if(r.parsedType!==y.map)return h(r,{code:f.invalid_type,expected:y.map,received:r.parsedType}),_;let s=this._def.keyType,a=this._def.valueType,o=[...r.data.entries()].map(([i,l],c)=>({key:s._parse(new H(r,i,r.path,[c,"key"])),value:a._parse(new H(r,l,r.path,[c,"value"]))}));if(r.common.async){let i=new Map;return Promise.resolve().then(async()=>{for(let l of o){let c=await l.key,d=await l.value;if(c.status==="aborted"||d.status==="aborted")return _;(c.status==="dirty"||d.status==="dirty")&&n.dirty(),i.set(c.value,d.value)}return{status:n.value,value:i}})}else{let i=new Map;for(let l of o){let c=l.key,d=l.value;if(c.status==="aborted"||d.status==="aborted")return _;(c.status==="dirty"||d.status==="dirty")&&n.dirty(),i.set(c.value,d.value)}return{status:n.value,value:i}}}};Ie.create=(t,e,n)=>new Ie({valueType:e,keyType:t,typeName:b.ZodMap,...w(n)});var Me=class t extends S{_parse(e){let{status:n,ctx:r}=this._processInputParams(e);if(r.parsedType!==y.set)return h(r,{code:f.invalid_type,expected:y.set,received:r.parsedType}),_;let s=this._def;s.minSize!==null&&r.data.size<s.minSize.value&&(h(r,{code:f.too_small,minimum:s.minSize.value,type:"set",inclusive:!0,exact:!1,message:s.minSize.message}),n.dirty()),s.maxSize!==null&&r.data.size>s.maxSize.value&&(h(r,{code:f.too_big,maximum:s.maxSize.value,type:"set",inclusive:!0,exact:!1,message:s.maxSize.message}),n.dirty());let a=this._def.valueType;function o(l){let c=new Set;for(let d of l){if(d.status==="aborted")return _;d.status==="dirty"&&n.dirty(),c.add(d.value)}return{status:n.value,value:c}}let i=[...r.data.values()].map((l,c)=>a._parse(new H(r,l,r.path,c)));return r.common.async?Promise.all(i).then(l=>o(l)):o(i)}min(e,n){return new t({...this._def,minSize:{value:e,message:v.toString(n)}})}max(e,n){return new t({...this._def,maxSize:{value:e,message:v.toString(n)}})}size(e,n){return this.min(e,n).max(e,n)}nonempty(e){return this.min(1,e)}};Me.create=(t,e)=>new Me({valueType:t,minSize:null,maxSize:null,typeName:b.ZodSet,...w(e)});var rt=class t extends S{constructor(){super(...arguments),this.validate=this.implement}_parse(e){let{ctx:n}=this._processInputParams(e);if(n.parsedType!==y.function)return h(n,{code:f.invalid_type,expected:y.function,received:n.parsedType}),_;function r(i,l){return Qe({data:i,path:n.path,errorMaps:[n.common.contextualErrorMap,n.schemaErrorMap,Je(),Ee].filter(c=>!!c),issueData:{code:f.invalid_arguments,argumentsError:l}})}function s(i,l){return Qe({data:i,path:n.path,errorMaps:[n.common.contextualErrorMap,n.schemaErrorMap,Je(),Ee].filter(c=>!!c),issueData:{code:f.invalid_return_type,returnTypeError:l}})}let a={errorMap:n.common.contextualErrorMap},o=n.data;if(this._def.returns instanceof te){let i=this;return M(async function(...l){let c=new $([]),d=await i._def.args.parseAsync(l,a).catch(g=>{throw c.addIssue(r(l,g)),c}),u=await Reflect.apply(o,this,d);return await i._def.returns._def.type.parseAsync(u,a).catch(g=>{throw c.addIssue(s(u,g)),c})})}else{let i=this;return M(function(...l){let c=i._def.args.safeParse(l,a);if(!c.success)throw new $([r(l,c.error)]);let d=Reflect.apply(o,this,c.data),u=i._def.returns.safeParse(d,a);if(!u.success)throw new $([s(d,u.error)]);return u.data})}}parameters(){return this._def.args}returnType(){return this._def.returns}args(...e){return new t({...this._def,args:V.create(e).rest(G.create())})}returns(e){return new t({...this._def,returns:e})}implement(e){return this.parse(e)}strictImplement(e){return this.parse(e)}static create(e,n,r){return new t({args:e||V.create([]).rest(G.create()),returns:n||G.create(),typeName:b.ZodFunction,...w(r)})}},me=class extends S{get schema(){return this._def.getter()}_parse(e){let{ctx:n}=this._processInputParams(e);return this._def.getter()._parse({data:n.data,path:n.path,parent:n})}};me.create=(t,e)=>new me({getter:t,typeName:b.ZodLazy,...w(e)});var ge=class extends S{_parse(e){if(e.data!==this._def.value){let n=this._getOrReturnCtx(e);return h(n,{received:n.data,code:f.invalid_literal,expected:this._def.value}),_}return{status:"valid",value:e.data}}get value(){return this._def.value}};ge.create=(t,e)=>new ge({value:t,typeName:b.ZodLiteral,...w(e)});function mn(t,e){return new he({values:t,typeName:b.ZodEnum,...w(e)})}var he=class t extends S{constructor(){super(...arguments),Ne.set(this,void 0)}_parse(e){if(typeof e.data!="string"){let n=this._getOrReturnCtx(e),r=this._def.values;return h(n,{expected:T.joinValues(r),received:n.parsedType,code:f.invalid_type}),_}if(et(this,Ne,"f")||dn(this,Ne,new Set(this._def.values),"f"),!et(this,Ne,"f").has(e.data)){let n=this._getOrReturnCtx(e),r=this._def.values;return h(n,{received:n.data,code:f.invalid_enum_value,options:r}),_}return M(e.data)}get options(){return this._def.values}get enum(){let e={};for(let n of this._def.values)e[n]=n;return e}get Values(){let e={};for(let n of this._def.values)e[n]=n;return e}get Enum(){let e={};for(let n of this._def.values)e[n]=n;return e}extract(e,n=this._def){return t.create(e,{...this._def,...n})}exclude(e,n=this._def){return t.create(this.options.filter(r=>!e.includes(r)),{...this._def,...n})}};Ne=new WeakMap;he.create=mn;var ye=class extends S{constructor(){super(...arguments),He.set(this,void 0)}_parse(e){let n=T.getValidEnumValues(this._def.values),r=this._getOrReturnCtx(e);if(r.parsedType!==y.string&&r.parsedType!==y.number){let s=T.objectValues(n);return h(r,{expected:T.joinValues(s),received:r.parsedType,code:f.invalid_type}),_}if(et(this,He,"f")||dn(this,He,new Set(T.getValidEnumValues(this._def.values)),"f"),!et(this,He,"f").has(e.data)){let s=T.objectValues(n);return h(r,{received:r.data,code:f.invalid_enum_value,options:s}),_}return M(e.data)}get enum(){return this._def.values}};He=new WeakMap;ye.create=(t,e)=>new ye({values:t,typeName:b.ZodNativeEnum,...w(e)});var te=class extends S{unwrap(){return this._def.type}_parse(e){let{ctx:n}=this._processInputParams(e);if(n.parsedType!==y.promise&&n.common.async===!1)return h(n,{code:f.invalid_type,expected:y.promise,received:n.parsedType}),_;let r=n.parsedType===y.promise?n.data:Promise.resolve(n.data);return M(r.then(s=>this._def.type.parseAsync(s,{path:n.path,errorMap:n.common.contextualErrorMap})))}};te.create=(t,e)=>new te({type:t,typeName:b.ZodPromise,...w(e)});var P=class extends S{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===b.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){let{status:n,ctx:r}=this._processInputParams(e),s=this._def.effect||null,a={addIssue:o=>{h(r,o),o.fatal?n.abort():n.dirty()},get path(){return r.path}};if(a.addIssue=a.addIssue.bind(a),s.type==="preprocess"){let o=s.transform(r.data,a);if(r.common.async)return Promise.resolve(o).then(async i=>{if(n.value==="aborted")return _;let l=await this._def.schema._parseAsync({data:i,path:r.path,parent:r});return l.status==="aborted"?_:l.status==="dirty"||n.value==="dirty"?ke(l.value):l});{if(n.value==="aborted")return _;let i=this._def.schema._parseSync({data:o,path:r.path,parent:r});return i.status==="aborted"?_:i.status==="dirty"||n.value==="dirty"?ke(i.value):i}}if(s.type==="refinement"){let o=i=>{let l=s.refinement(i,a);if(r.common.async)return Promise.resolve(l);if(l instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return i};if(r.common.async===!1){let i=this._def.schema._parseSync({data:r.data,path:r.path,parent:r});return i.status==="aborted"?_:(i.status==="dirty"&&n.dirty(),o(i.value),{status:n.value,value:i.value})}else return this._def.schema._parseAsync({data:r.data,path:r.path,parent:r}).then(i=>i.status==="aborted"?_:(i.status==="dirty"&&n.dirty(),o(i.value).then(()=>({status:n.value,value:i.value}))))}if(s.type==="transform")if(r.common.async===!1){let o=this._def.schema._parseSync({data:r.data,path:r.path,parent:r});if(!je(o))return o;let i=s.transform(o.value,a);if(i instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:n.value,value:i}}else return this._def.schema._parseAsync({data:r.data,path:r.path,parent:r}).then(o=>je(o)?Promise.resolve(s.transform(o.value,a)).then(i=>({status:n.value,value:i})):o);T.assertNever(s)}};P.create=(t,e,n)=>new P({schema:t,typeName:b.ZodEffects,effect:e,...w(n)});P.createWithPreprocess=(t,e,n)=>new P({schema:e,effect:{type:"preprocess",transform:t},typeName:b.ZodEffects,...w(n)});var N=class extends S{_parse(e){return this._getType(e)===y.undefined?M(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};N.create=(t,e)=>new N({innerType:t,typeName:b.ZodOptional,...w(e)});var z=class extends S{_parse(e){return this._getType(e)===y.null?M(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};z.create=(t,e)=>new z({innerType:t,typeName:b.ZodNullable,...w(e)});var ve=class extends S{_parse(e){let{ctx:n}=this._processInputParams(e),r=n.data;return n.parsedType===y.undefined&&(r=this._def.defaultValue()),this._def.innerType._parse({data:r,path:n.path,parent:n})}removeDefault(){return this._def.innerType}};ve.create=(t,e)=>new ve({innerType:t,typeName:b.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...w(e)});var xe=class extends S{_parse(e){let{ctx:n}=this._processInputParams(e),r={...n,common:{...n.common,issues:[]}},s=this._def.innerType._parse({data:r.data,path:r.path,parent:{...r}});return qe(s)?s.then(a=>({status:"valid",value:a.status==="valid"?a.value:this._def.catchValue({get error(){return new $(r.common.issues)},input:r.data})})):{status:"valid",value:s.status==="valid"?s.value:this._def.catchValue({get error(){return new $(r.common.issues)},input:r.data})}}removeCatch(){return this._def.innerType}};xe.create=(t,e)=>new xe({innerType:t,typeName:b.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...w(e)});var Le=class extends S{_parse(e){if(this._getType(e)!==y.nan){let r=this._getOrReturnCtx(e);return h(r,{code:f.invalid_type,expected:y.nan,received:r.parsedType}),_}return{status:"valid",value:e.data}}};Le.create=t=>new Le({typeName:b.ZodNaN,...w(t)});var ns=Symbol("zod_brand"),Fe=class extends S{_parse(e){let{ctx:n}=this._processInputParams(e),r=n.data;return this._def.type._parse({data:r,path:n.path,parent:n})}unwrap(){return this._def.type}},Ze=class t extends S{_parse(e){let{status:n,ctx:r}=this._processInputParams(e);if(r.common.async)return(async()=>{let a=await this._def.in._parseAsync({data:r.data,path:r.path,parent:r});return a.status==="aborted"?_:a.status==="dirty"?(n.dirty(),ke(a.value)):this._def.out._parseAsync({data:a.value,path:r.path,parent:r})})();{let s=this._def.in._parseSync({data:r.data,path:r.path,parent:r});return s.status==="aborted"?_:s.status==="dirty"?(n.dirty(),{status:"dirty",value:s.value}):this._def.out._parseSync({data:s.value,path:r.path,parent:r})}}static create(e,n){return new t({in:e,out:n,typeName:b.ZodPipeline})}},be=class extends S{_parse(e){let n=this._def.innerType._parse(e),r=s=>(je(s)&&(s.value=Object.freeze(s.value)),s);return qe(n)?n.then(s=>r(s)):r(n)}unwrap(){return this._def.innerType}};be.create=(t,e)=>new be({innerType:t,typeName:b.ZodReadonly,...w(e)});function gn(t,e={},n){return t?ee.create().superRefine((r,s)=>{var a,o;if(!t(r)){let i=typeof e=="function"?e(r):typeof e=="string"?{message:e}:e,l=(o=(a=i.fatal)!==null&&a!==void 0?a:n)!==null&&o!==void 0?o:!0,c=typeof i=="string"?{message:i}:i;s.addIssue({code:"custom",...c,fatal:l})}}):ee.create()}var rs={object:C.lazycreate},b;(function(t){t.ZodString="ZodString",t.ZodNumber="ZodNumber",t.ZodNaN="ZodNaN",t.ZodBigInt="ZodBigInt",t.ZodBoolean="ZodBoolean",t.ZodDate="ZodDate",t.ZodSymbol="ZodSymbol",t.ZodUndefined="ZodUndefined",t.ZodNull="ZodNull",t.ZodAny="ZodAny",t.ZodUnknown="ZodUnknown",t.ZodNever="ZodNever",t.ZodVoid="ZodVoid",t.ZodArray="ZodArray",t.ZodObject="ZodObject",t.ZodUnion="ZodUnion",t.ZodDiscriminatedUnion="ZodDiscriminatedUnion",t.ZodIntersection="ZodIntersection",t.ZodTuple="ZodTuple",t.ZodRecord="ZodRecord",t.ZodMap="ZodMap",t.ZodSet="ZodSet",t.ZodFunction="ZodFunction",t.ZodLazy="ZodLazy",t.ZodLiteral="ZodLiteral",t.ZodEnum="ZodEnum",t.ZodEffects="ZodEffects",t.ZodNativeEnum="ZodNativeEnum",t.ZodOptional="ZodOptional",t.ZodNullable="ZodNullable",t.ZodDefault="ZodDefault",t.ZodCatch="ZodCatch",t.ZodPromise="ZodPromise",t.ZodBranded="ZodBranded",t.ZodPipeline="ZodPipeline",t.ZodReadonly="ZodReadonly"})(b||(b={}));var ss=(t,e={message:`Input not instance of ${t.name}`})=>gn(n=>n instanceof t,e),hn=Q.create,yn=oe.create,as=Le.create,os=ie.create,vn=le.create,is=ce.create,ls=Re.create,cs=de.create,ds=ue.create,us=ee.create,ps=G.create,fs=U.create,ms=Ae.create,gs=W.create,hs=C.create,ys=C.strictCreate,vs=pe.create,xs=tt.create,bs=fe.create,_s=V.create,ws=nt.create,Ss=Ie.create,Ts=Me.create,ks=rt.create,Es=me.create,Rs=ge.create,As=he.create,Is=ye.create,Ms=te.create,ln=P.create,Ls=N.create,Cs=z.create,$s=P.createWithPreprocess,Ps=Ze.create,Os=()=>hn().optional(),Ds=()=>yn().optional(),Ns=()=>vn().optional(),Hs={string:t=>Q.create({...t,coerce:!0}),number:t=>oe.create({...t,coerce:!0}),boolean:t=>le.create({...t,coerce:!0}),bigint:t=>ie.create({...t,coerce:!0}),date:t=>ce.create({...t,coerce:!0})},js=_,p=Object.freeze({__proto__:null,defaultErrorMap:Ee,setErrorMap:jr,getErrorMap:Je,makeIssue:Qe,EMPTY_PATH:qr,addIssueToContext:h,ParseStatus:I,INVALID:_,DIRTY:ke,OK:M,isAborted:$t,isDirty:Pt,isValid:je,isAsync:qe,get util(){return T},get objectUtil(){return Ct},ZodParsedType:y,getParsedType:J,ZodType:S,datetimeRegex:fn,ZodString:Q,ZodNumber:oe,ZodBigInt:ie,ZodBoolean:le,ZodDate:ce,ZodSymbol:Re,ZodUndefined:de,ZodNull:ue,ZodAny:ee,ZodUnknown:G,ZodNever:U,ZodVoid:Ae,ZodArray:W,ZodObject:C,ZodUnion:pe,ZodDiscriminatedUnion:tt,ZodIntersection:fe,ZodTuple:V,ZodRecord:nt,ZodMap:Ie,ZodSet:Me,ZodFunction:rt,ZodLazy:me,ZodLiteral:ge,ZodEnum:he,ZodNativeEnum:ye,ZodPromise:te,ZodEffects:P,ZodTransformer:P,ZodOptional:N,ZodNullable:z,ZodDefault:ve,ZodCatch:xe,ZodNaN:Le,BRAND:ns,ZodBranded:Fe,ZodPipeline:Ze,ZodReadonly:be,custom:gn,Schema:S,ZodSchema:S,late:rs,get ZodFirstPartyTypeKind(){return b},coerce:Hs,any:us,array:gs,bigint:os,boolean:vn,date:is,discriminatedUnion:xs,effect:ln,enum:As,function:ks,instanceof:ss,intersection:bs,lazy:Es,literal:Rs,map:Ss,nan:as,nativeEnum:Is,never:fs,null:ds,nullable:Cs,number:yn,object:hs,oboolean:Ns,onumber:Ds,optional:Ls,ostring:Os,pipeline:Ps,preprocess:$s,promise:Ms,record:ws,set:Ts,strictObject:ys,string:hn,symbol:ls,transformer:ln,tuple:_s,undefined:cs,union:vs,unknown:ps,void:ms,NEVER:js,ZodIssueCode:f,quotelessJson:Hr,ZodError:$});function Dt(){try{if(typeof window<"u"&&typeof window.getContext=="function")return window.getContext();let t=window.SillyTavern;if(t&&typeof t.getContext=="function")return t.getContext()}catch(t){console.error("[开局框架] getContext 失败",t)}return null}var xn=p.object({enabled:p.boolean().default(!0),contextRounds:p.number().int().default(3),group:p.string().default(""),updateFrequency:p.number().int().default(1),skipFloors:p.number().int().default(0),sendLatestRows:p.number().int().default(-1),sendRowsTemplate:p.string().default(""),extractTags:p.string().default(""),extractRules:p.array(p.object({start:p.string(),end:p.string()})).default([]),excludeTags:p.string().default(""),excludeRules:p.array(p.object({start:p.string(),end:p.string()})).default([])}),Nt=xn.parse({}),st=p.object({note:p.string().default(""),insertRule:p.string().default(""),updateRule:p.string().default(""),deleteRule:p.string().default("")}),qs=p.object({uid:p.string(),name:p.string(),purpose:p.string().default(""),headers:p.array(p.string()),rows:p.array(p.array(p.union([p.string(),p.null()]))),sourceData:st,updateConfig:xn}),bn=p.object({version:p.literal(1),sheets:p.record(p.string(),qs)});function Ce(){return{version:1,sheets:{}}}var at=p.object({uid:p.string(),name:p.string(),purpose:p.string().default(""),scope:p.enum(["always","onSeed"]).default("always"),headers:p.array(p.string()),sourceData:st,updateConfig:p.object({}).catchall(p.any()).default({})}),Ue=p.object({mode:p.enum(["tavern","custom"]).default("custom"),proxyPreset:p.string().default(""),apiUrl:p.string().default(""),apiKey:p.string().default(""),model:p.string().default(""),source:p.string().default("openai"),temperature:p.number().default(.6),maxTokens:p.union([p.number(),p.literal("same_as_preset"),p.literal("unset")]).default(2048),topP:p.union([p.number(),p.literal("same_as_preset"),p.literal("unset")]).default("unset")}),ot=Ue.extend({mode:p.enum(["tavern","custom"]).default("tavern")}),it=p.object({contextRounds:p.number().int().default(3),updateFrequency:p.number().int().default(1),skipFloors:p.number().int().default(0),extractTags:p.string().default(""),excludeTags:p.string().default("")}),Fs=p.object({role:p.enum(["system","user","assistant"]),content:p.string(),enabled:p.boolean().default(!0),note:p.string().default("")});var _n=[{name:"{{instructions}}",desc:'填表指令正文（本页下方"填表指令"输入框的内容会替换到这里）'},{name:"{{target_tables}}",desc:"本次要更新的表名清单（自动生成，不用手填）"},{name:"{{table_data}}",desc:"表数据：列定义、维护规则、当前所有行（自动渲染）"},{name:"{{messages}}",desc:'最近对话正文（按表的"读取对话轮数"截取，已做标签过滤）'},{name:"{{floor_info}}",desc:"楼层元信息（AI 回复计数、分组、读取轮数等）"},{name:"{{worldbook}}",desc:"世界书内容（在下方段里开启才会发送，当前版本内容为空）"},{name:"{{char_description}}",desc:"角色卡描述（在下方段里开启才会发送，当前版本内容为空）"},{name:"{{persona_description}}",desc:"用户设定 / 个人描述（在下方段里开启才会发送，当前版本内容为空）"}],Ht=p.object({segments:p.array(Fs),instructions:p.string().default("")}),Ma=p.object({fillApi:Ue,dialogueApi:ot,globalDefaults:it,promptTemplate:Ht,autoFillEnabled:p.boolean().default(!0),maxRetries:p.number().int().default(1)}),Zs=p.object({type:p.enum(["insert","update","delete"]),sheet:p.string(),rowId:p.number().int().optional(),cells:p.array(p.union([p.string(),p.null()])).optional()}),wn=p.object({operations:p.array(Zs)}),Sn={name:"table_fill_ops",description:"表格维护操作列表",value:{type:"object",properties:{operations:{type:"array",items:{type:"object",properties:{type:{type:"string",enum:["insert","update","delete"]},sheet:{type:"string",description:"表名或 uid"},rowId:{type:"integer",description:"update/delete 必填，1 基行号；insert 可省"},cells:{type:"array",items:{type:["string","null"]},description:"insert/update 的单元格值，按表头顺序"}},required:["type","sheet"]}}},required:["operations"]}};var jt=[{role:"system",enabled:!0,note:"填表指令与输出格式",content:`你是表格维护 AI。根据下方【表数据】与【最近对话】更新指定表。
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
{{messages}}`},{role:"system",enabled:!1,note:"世界书内容（默认关，需要时在面板开）",content:`【世界书】
{{worldbook}}`},{role:"system",enabled:!1,note:"角色描述（默认关）",content:`【角色】
{{char_description}}`},{role:"system",enabled:!1,note:"用户设定（默认关）",content:`【用户设定】
{{persona_description}}`},{role:"user",enabled:!0,note:"元信息 + 触发请求",content:`当前层数：{{floor_info}}
请按上述表数据与对话，输出本次需要执行的操作 JSON。`}],qt=`更新原则：
1. 只在确实发生变化时才产生操作；无变化返回空 operations。
2. 严格遵循每张表 Note / Insert触发 / Update触发 / Delete触发 中的规则与约束。
3. 不要凭空创造规则里没有的字段或取值；不确定时宁可不改。
4. 数值类字段（如信任度、属性）单次变化幅度遵循表内约束，不越界。`,Tn={segments:jt,instructions:qt};var Ft=p.object({id:p.string().min(1,"缺少 id"),name:p.string().min(1,"缺少 name"),description:p.string().default(""),rulesText:p.string().default(""),tables:p.array(at).default([]),settlementStartMark:p.string().default("【自定义开局结算开始】"),settlementEndMark:p.string().default("【自定义开局结算结束】"),requiredKeys:p.array(p.string()).default([]),seedRows:p.record(p.string(),p.array(p.array(p.union([p.string(),p.null()])))).default({}),builtin:p.boolean().default(!1)}),Ve="custom-opening";var ze="opening-framework",Zt=p.object({windowX:p.number().nullable().default(null),windowY:p.number().nullable().default(null),windowWidth:p.number().min(280).max(4096).default(420),windowHeight:p.number().min(320).max(4096).default(660),floatingToggleEnabled:p.boolean().default(!0),toggleX:p.number().nullable().default(null),toggleY:p.number().nullable().default(null),toggleSize:p.number().min(32).max(72).default(44),autoFillEnabled:p.boolean().default(!0),maxRetries:p.number().int().min(0).max(5).default(1),fillApi:Ue.catch(Ue.parse({})),dialogueApi:ot.catch(ot.parse({})),globalDefaults:it.catch(it.parse({})),promptTemplate:Ht.catch(Tn),activeRulePackageId:p.string().catch(Ve).default(Ve),rulePackages:p.array(p.unknown()).catch([])});function Us(){let e=Dt()?.extensionSettings?.[ze];return e&&typeof e=="object"?e:{}}function j(){try{let t=Zt.safeParse(Us());return t.success?t.data:(console.warn("[开局框架] 设置校验失败，使用默认值：",t.error.message),Zt.parse({}))}catch(t){return console.error("[开局框架] loadSettings 异常：",t),Zt.parse({})}}function R(t,e){let n=Dt();if(!n?.extensionSettings){console.warn("[开局框架] extensionSettings 不可用，设置未持久化");return}(!n.extensionSettings[ze]||typeof n.extensionSettings[ze]!="object")&&(n.extensionSettings[ze]={}),n.extensionSettings[ze][t]=e,typeof n.saveSettingsDebounced=="function"&&n.saveSettingsDebounced()}function $e(t){for(let[e,n]of Object.entries(t))R(e,n)}var q={root:"of-root",window:"of-window",content:"of-content",titlebar:"of-titlebar"},kn=320,En=420;function Ut(){let t=document.getElementById(q.root);return t||(t=document.createElement("div"),t.id=q.root,t.className="of-root",document.body.appendChild(t),t)}function Vs(){let t=document.getElementById(q.window);if(t)return t;let e=Ut();t=document.createElement("div"),t.id=q.window,t.className="of-window";let n=j(),r=se(n.windowWidth,kn,window.innerWidth),s=se(n.windowHeight,En,window.innerHeight),a=n.windowX??Math.max(10,window.innerWidth-r-40),o=n.windowY??Math.max(60,Math.floor((window.innerHeight-s)/2)),i=ae(a,o,r,s);return t.style.left=i.x+"px",t.style.top=i.y+"px",t.style.width=r+"px",t.style.height=s+"px",t.innerHTML=`
    <div class="of-window-titlebar" id="${q.titlebar}">
      <span class="of-window-title">🎬 开局框架</span>
      <button class="of-window-close" id="of-window-close" title="关闭">✕</button>
    </div>
    <div class="of-window-content" id="${q.content}"></div>
    <div class="of-window-resize" data-dir="e" title="左右拉伸"></div>
    <div class="of-window-resize" data-dir="s" title="上下拉伸"></div>
    <div class="of-window-resize" data-dir="se" title="斜角拉伸"></div>
  `,t.querySelector("#of-window-close")?.addEventListener("click",l=>{l.stopPropagation(),Be(!1)}),e.appendChild(t),t}function zs(){let t=document.getElementById(q.window),e=t?.querySelector("#"+q.titlebar);if(!t||!e)return;let n=!1,r=0,s=0,a=null;e.addEventListener("pointerdown",i=>{if(i.target.closest(".of-window-close")||t.classList.contains("resizing"))return;n=!0,a=i.pointerId;let c=t.getBoundingClientRect();r=i.clientX-c.left,s=i.clientY-c.top,i.target.setPointerCapture(i.pointerId),t.classList.add("dragging"),i.preventDefault()}),e.addEventListener("pointermove",i=>{if(!n||i.pointerId!==a)return;let l=ae(i.clientX-r,i.clientY-s,t.offsetWidth,t.offsetHeight);t.style.left=l.x+"px",t.style.top=l.y+"px",i.preventDefault()});let o=i=>{if(!(!n||i.pointerId!==a)){n=!1;try{i.target.releasePointerCapture(i.pointerId)}catch{}t.classList.remove("dragging"),R("windowX",parseInt(t.style.left,10)),R("windowY",parseInt(t.style.top,10)),a=null}};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("contextmenu",i=>i.preventDefault())}function Bs(){let t=document.getElementById(q.window);t&&t.querySelectorAll(".of-window-resize").forEach(e=>{let n=!1,r=null,s="",a=0,o=0,i=0,l=0;e.addEventListener("pointerdown",d=>{d.preventDefault(),d.stopPropagation(),s=e.getAttribute("data-dir")||"";let u=t.getBoundingClientRect();n=!0,r=d.pointerId,a=d.clientX,o=d.clientY,i=u.width,l=u.height,e.setPointerCapture(d.pointerId),t.classList.add("resizing")}),e.addEventListener("pointermove",d=>{if(!n||d.pointerId!==r)return;d.preventDefault();let u=d.clientX-a,m=d.clientY-o,g=i,x=l;s.includes("e")&&(g=se(i+u,kn,window.innerWidth)),s.includes("s")&&(x=se(l+m,En,window.innerHeight)),t.style.width=Math.round(g)+"px",t.style.height=Math.round(x)+"px"});let c=d=>{if(!n||d.pointerId!==r)return;n=!1;try{e.releasePointerCapture(d.pointerId)}catch{}t.classList.remove("resizing");let u=ae(parseInt(t.style.left,10)||0,parseInt(t.style.top,10)||0,t.offsetWidth,t.offsetHeight);t.style.left=u.x+"px",t.style.top=u.y+"px",R("windowX",u.x),R("windowY",u.y),R("windowWidth",t.offsetWidth),R("windowHeight",t.offsetHeight),r=null,s=""};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c),e.addEventListener("contextmenu",d=>d.preventDefault())})}function Be(t){let e=document.getElementById(q.window);if(!e)return!1;let n=t??!e.classList.contains("visible");return e.classList.toggle("visible",n),n}function Rn(){let t=Vs();return zs(),Bs(),t}function An(){document.getElementById(q.window)?.remove();let t=document.getElementById(q.root);t&&t.childElementCount===0&&t.remove()}var lt="of-toggle",In=5,Xs=300;function Mn({onToggle:t}={}){let e=document.getElementById(lt);if(e)return e;let n=Ut();e=document.createElement("div"),e.id=lt,e.className="of-toggle",e.title="拖拽移动 / 点击打开",e.innerHTML='<span class="of-toggle-icon">🎬</span>';let r=j(),s=se(r.toggleSize,32,72),a=Math.max(10,window.innerWidth-s-40),i=ae(r.toggleX??a,r.toggleY??60,s,s);return e.style.width=s+"px",e.style.height=s+"px",e.style.left=i.x+"px",e.style.top=i.y+"px",n.appendChild(e),Gs(e,t),Ln(e,r.floatingToggleEnabled),e}function Gs(t,e){let n=!1,r=0,s=0,a=0,o=0,i=null,l=0;t.addEventListener("pointerdown",d=>{l=Date.now(),n=!1,i=d.pointerId;let u=t.getBoundingClientRect();a=d.clientX-u.left,o=d.clientY-u.top,r=d.clientX,s=d.clientY,t.setPointerCapture(d.pointerId),t.classList.add("dragging"),d.preventDefault()}),t.addEventListener("pointermove",d=>{if(d.pointerId!==i||((Math.abs(d.clientX-r)>In||Math.abs(d.clientY-s)>In)&&(n=!0),!n))return;let u=ae(d.clientX-a,d.clientY-o,t.offsetWidth,t.offsetHeight);t.style.left=u.x+"px",t.style.top=u.y+"px",d.preventDefault()});let c=d=>{if(d.pointerId===i){try{t.releasePointerCapture(d.pointerId)}catch{}t.classList.remove("dragging"),n&&(R("toggleX",parseInt(t.style.left,10)),R("toggleY",parseInt(t.style.top,10))),!n&&Date.now()-l<Xs&&typeof e=="function"&&e(),n=!1,i=null}};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("contextmenu",d=>d.preventDefault())}function Ln(t,e){let n=t??document.getElementById(lt);if(!n)return;let r=e===!1;n.hidden=r,n.style.display=r?"none":""}function Cn(t){R("floatingToggleEnabled",t),Ln(null,t)}function $n(){document.getElementById(lt)?.remove()}var ct=class{handlers=[];add(e,n,r,s){e.addEventListener(n,r,s),this.handlers.push(()=>e.removeEventListener(n,r,s))}on(e,n,r){e.on(n,r),this.handlers.push(()=>{try{e.removeListener?.(n,r)}catch{}})}addDisposer(e){this.handlers.push(e)}dispose(){this.handlers.forEach(e=>{try{e()}catch{}}),this.handlers=[]}};var Pn=new URL("../../../../",import.meta.url),ut=!1,dt=null;async function On(){if(!ut)try{let t=await import(new URL("slash-commands.js",Pn).href),e=await import(new URL("slash-commands/SlashCommand.js",Pn).href),n=t?.SlashCommandParser,r=e?.SlashCommand;if(!n?.addCommandObject||!r?.fromProps)throw new Error("酒馆核心 SlashCommand 模块不可用");n.addCommandObject(r.fromProps({name:"opening",aliases:["开局"],callback:()=>Be()?"已打开开局框架窗口":"已关闭开局框架窗口",helpString:"开关开局框架窗口（可拖拽、可缩放）"})),dt=n,ut=!0,console.info("[开局框架] Slash 命令已注册：/opening（别名 /开局）")}catch(t){console.warn("[开局框架] Slash 命令注册失败（不影响其他功能）：",t)}}function Dn(){if(!(!ut||!dt)){try{dt.removeCommand?.("opening")}catch(t){console.warn("[开局框架] Slash 命令注销失败：",t)}ut=!1,dt=null}}var Pe=null;function Nn(){if(Pe)return Pe;try{if(typeof window<"u"&&window.TavernHelper)return Pe=window.TavernHelper,Pe;let t=window.SillyTavern;if(t&&typeof t.getContext=="function"){let e=t.getContext();if(e&&e.TavernHelper)return Pe=e.TavernHelper,Pe}}catch(t){console.error("[开局框架] 获取 TavernHelper 失败",t)}return null}function Hn(){return!!Nn()}function Xe(t){let e=Nn();if(!e)return null;let n=e[t];return typeof n=="function"?n:null}function Ge(t){let e=Xe("getVariables");if(e)try{return e(t)??{}}catch{return{}}return console.error("[开局框架] getVariables 不可用（TavernHelper 未注入主页面？）"),{}}function pt(t,e){let n=Xe("updateVariablesWith");if(n){try{n(t,e)}catch(s){console.error("[开局框架] updateVariablesWith 失败",s)}return}let r=Xe("replaceVariables");if(r){let s=Ge(e),a=t(s)||s;try{r(a,e)}catch(o){console.error("[开局框架] replaceVariables 失败",o)}}}function jn(t,e){let n=Xe("getChatMessages");if(n)try{return n(t,e)??[]}catch(r){return console.error("[开局框架] getChatMessages 失败",r),[]}try{let r=window.SillyTavern;if(r&&Array.isArray(r.chat))return r.chat.map((s,a)=>({message_id:a,name:s.name,role:s.is_user?"user":"assistant",is_user:!!s.is_user,is_hidden:!!s.is_hidden,message:s.mes}))}catch{}return console.error("[开局框架] getChatMessages 不可用"),[]}async function ft(t){let e=Xe("generateRaw");if(!e)throw console.error("[开局框架] generateRaw 不可用"),new Error("generateRaw 不可用（TavernHelper 未注入）");return e(t)}var mt={MESSAGE_RECEIVED:"message_received",MESSAGE_DELETED:"message_deleted",MESSAGE_UPDATED:"message_updated",MESSAGE_SWIPED:"message_swiped",CHAT_CHANGED:"chat_id_changed",MESSAGE_SENT:"message_sent",GENERATION_ENDED:"generation_ended"};function Ws(){try{if(typeof window<"u"&&window.eventSource)return window.eventSource;let t=window.SillyTavern;if(t&&typeof t.getContext=="function"){let e=t.getContext();if(e&&e.eventSource)return e.eventSource}}catch{}return null}function gt(t,e){let n=Ws();if(n&&typeof n.on=="function"){let r=(...s)=>{try{e(...s)}catch(a){console.error("[开局框架] 事件回调出错",a)}};return n.on(t,r),{stop:()=>{try{n.removeListener?.(t,r)}catch{}}}}return console.error("[开局框架] eventSource 不可用，无法监听 "+t),{stop:()=>{}}}var qn="__of_tables__";function E(){try{let t=Ge({type:"chat"}),e=t&&t[qn];if(!e)return Ce();let n=bn.safeParse(e);return n.success?n.data:(console.warn("[开局框架] 表格存储校验失败，返回空 store：",n.error.message),Ce())}catch(t){return console.error("[开局框架] loadStore 异常：",t),Ce()}}function O(t){pt(e=>(e[qn]=structuredClone(t),e),{type:"chat"})}function ne(t=E()){return Object.values(t.sheets)}function F(t,e){let n=t.sheets[e];return n||(ne(t).find(r=>r.name===e||r.uid===e)??null)}function Fn(t,e){let n=structuredClone(t);for(let r of e){let s=F(n,r.sheet);if(!s)throw new Error(`操作目标表不存在：${r.sheet}`);let a=s.headers.length;if(r.type==="insert"){if(!r.cells)throw new Error(`insert 缺少 cells（表 ${s.name}）`);let o=We(r.cells,a);s.rows.push(o)}else if(r.type==="update"){if(r.rowId==null)throw new Error(`update 缺少 rowId（表 ${s.name}）`);if(!r.cells)throw new Error(`update 缺少 cells（表 ${s.name}）`);let o=r.rowId-1;if(o<0||o>=s.rows.length)throw new Error(`update 行号越界：${r.rowId}（表 ${s.name}）`);s.rows[o]=We(r.cells,a)}else if(r.type==="delete"){if(r.rowId==null)throw new Error(`delete 缺少 rowId（表 ${s.name}）`);let o=r.rowId-1;if(o<0||o>=s.rows.length)throw new Error(`delete 行号越界：${r.rowId}（表 ${s.name}）`);s.rows.splice(o,1)}}return n}function We(t,e){let n=t.slice(0,e);for(;n.length<e;)n.push(null);return n}function _e(t){let e=Ce();for(let n of t){let r={...n,sourceData:n?.sourceData??{}},s=at.safeParse(r);if(!s.success){console.warn("[开局框架] 模板表校验失败，已跳过：",s.error.message,n);continue}let a=s.data,o={...Nt,...a.updateConfig},i={uid:a.uid,name:a.name,purpose:a.purpose,headers:a.headers,rows:[],sourceData:a.sourceData,updateConfig:o};e.sheets[`sheet_${a.uid}`]=i}return O(e),console.info(`[开局框架] 已导入模板：${Object.keys(e.sheets).length}/${t.length} 张表`),e}function Zn(t,e){let n=E(),r=n.sheets[t]??F(n,t);if(!r)throw new Error(`seedInitialRows 目标表不存在：${t}`);let s=r.headers.length;r.rows=e.map(a=>We(a,s)),O(n)}function Un(t,e){let n=E(),r=n.sheets[t]??F(n,t);if(!r)throw new Error(`表不存在：${t}`);let s=e.rowId-1;if(s<0||s>=r.rows.length)throw new Error(`行号越界：${e.rowId}`);if(e.colIndex<0||e.colIndex>=r.headers.length)throw new Error(`列号越界：${e.colIndex}`);r.rows[s][e.colIndex]=e.value,O(n)}function Vn(t,e,n){let r=E(),s=r.sheets[t]??F(r,t);if(!s)throw new Error(`表不存在：${t}`);let a=We(e,s.headers.length);n==null?s.rows.push(a):s.rows.splice(n-1,0,a),O(r)}function zn(t,e){let n=E(),r=n.sheets[t]??F(n,t);if(!r)throw new Error(`表不存在：${t}`);let s=e-1;if(s<0||s>=r.rows.length)throw new Error(`行号越界：${e}`);r.rows.splice(s,1),O(n)}function Bn(t,e){let n=E(),r=n.sheets[t]??F(n,t);if(!r)throw new Error(`表不存在：${t}`);e.name!=null&&(r.name=e.name),e.purpose!=null&&(r.purpose=e.purpose),e.headers!=null&&(r.headers=e.headers,r.rows=r.rows.map(s=>We(s,e.headers.length))),O(n)}function Xn(t,e){let n=E(),r=n.sheets[t]??F(n,t);if(!r)throw new Error(`表不存在：${t}`);r.sourceData={...r.sourceData,...e},O(n)}function Gn(t,e){let n=E(),r=n.sheets[t]??F(n,t);if(!r)throw new Error(`表不存在：${t}`);r.updateConfig={...r.updateConfig,...e},O(n)}function Wn(t){let e=E(),n=`sheet_${t.uid}`;if(e.sheets[n])throw new Error(`表 uid 已存在：${t.uid}`);let r={...Nt,...t.updateConfig};return e.sheets[n]={uid:t.uid,name:t.name,purpose:t.purpose??"",headers:t.headers,rows:[],sourceData:st.parse(t.sourceData??{}),updateConfig:r},O(e),n}function Yn(t){let e=E();delete e.sheets[t],O(e)}function Kn(){O(Ce())}function Z(){let t=j();return{fillApi:t.fillApi,dialogueApi:t.dialogueApi,globalDefaults:t.globalDefaults,promptTemplate:t.promptTemplate,autoFillEnabled:t.autoFillEnabled,maxRetries:t.maxRetries}}function Vt(t){$e({fillApi:t.fillApi,dialogueApi:t.dialogueApi,globalDefaults:t.globalDefaults,promptTemplate:t.promptTemplate,autoFillEnabled:t.autoFillEnabled,maxRetries:t.maxRetries})}function zt(t){let e=Z();return e.dialogueApi={...e.dialogueApi,...t},Vt(e),e}function Jn(t){let e=Z();return e.promptTemplate=t,Vt(e),e}function Qn(){let t=Z();return t.promptTemplate={segments:jt,instructions:qt},Vt(t),t}function Ys(t,e={}){let n=e.sendLatestRows??t.updateConfig.sendLatestRows,r=e.sendRowsTemplate??t.updateConfig.sendRowsTemplate,s=t.rows;n>0&&s.length>n&&(s=s.slice(-n));let a=t.headers,o=a.map((c,d)=>`[${d}:${c}]`).join(", "),i=`[表名: ${t.name}]
`;i+=`Columns: ${o}
`;let l=t.sourceData;return l.note&&(i+=`Note: ${l.note}
`),l.insertRule&&(i+=`Insert触发: ${l.insertRule}
`),l.updateRule&&(i+=`Update触发: ${l.updateRule}
`),l.deleteRule&&(i+=`Delete触发: ${l.deleteRule}
`),s.length===0?(i+=`(该表为空)
`,i):(r&&r.trim()?(i+=`数据：
`,s.forEach((c,d)=>{let u=d+1,m={row_index:String(d),row_id:String(u),cells:c.map(g=>g??"").join(", "),row:c.map(g=>g??"").join(", ")};c.forEach((g,x)=>{m[`col_${x}`]=g??""}),a.forEach((g,x)=>{m[g]=c[x]!=null?String(c[x]):""}),i+=Ks(r,m)+`
`})):s.forEach((c,d)=>{i+=`  [${d+1}] ${c.map(u=>u??"").join(", ")}
`}),i)}function er(t,e={}){return t.map(n=>Ys(n,e)).join(`
`)}function Ks(t,e){return t.replace(/\{\{\s*([\w\u4e00-\u9fa5]+)\s*\}\}/g,(n,r)=>Object.prototype.hasOwnProperty.call(e,r)?e[r]:n)}function Ye(t,e=""){let n=[];if(Array.isArray(t))for(let s of t)s&&typeof s.start=="string"&&typeof s.end=="string"&&n.push({start:s.start,end:s.end});let r=String(e||"").trim();return r&&r.split(`
`).forEach(s=>{let a=s.indexOf("|");a>0&&n.push({start:s.slice(0,a).trim(),end:s.slice(a+1).trim()})}),n}function Js(t,e,n){if(!t||!e||!n)return null;let r=t.toLowerCase(),s=e.toLowerCase(),a=n.toLowerCase(),o=r.lastIndexOf(a);if(o===-1)return null;let i=r.lastIndexOf(s,Math.max(0,o-1));if(i===-1)return null;let l=o+n.length;return l<=i?null:t.slice(i,l)}function Qs(t,e,n){if(!t||!e||!n)return t;let r=t.toLowerCase(),s=e.toLowerCase(),a=n.toLowerCase(),o=r.lastIndexOf(a);if(o===-1)return t;let i=r.lastIndexOf(s,Math.max(0,o-1));if(i===-1)return t;let l=o+n.length;return l<=i?t:(t.slice(0,i)+t.slice(l)).replace(/\n{3,}/g,`

`).trim()}function ea(t,e){if(!t||e.length===0)return t;let n=[];for(let r of e){let s=Js(t,r.start,r.end);s!==null&&n.push(s)}return n.length>0?n.join(`

`):t}function ta(t,e){let n=String(t??"");for(let r of e)n=Qs(n,r.start,r.end);return n}function tr(t,e={}){let n=String(t??""),r=Ye(e.extractRules,e.extractTags);n=ea(n,r);let s=Ye(e.excludeRules,e.excludeTags);return n=ta(n,s),n}function nr(t){let{contextRounds:e,skipFloors:n,extractTags:r,extractRules:s,excludeTags:a,excludeRules:o}=t;if(e<=0)return"(无最新对话内容)";let i=jn("0-{{lastMessageId}}");if(!i||i.length===0)return"(无最新对话内容)";let l=n>0?i.slice(0,-n):i;if(l.length===0)return"(无最新对话内容)";let c=[],d=0;for(let x=l.length-1;x>=0;x--){let k=l[x];if(k.is_user&&(d++,d>e))break;c.push(k)}let u=c.reverse();if(u.length===0)return"(无最新对话内容)";let m=na();return u.map(x=>{let k=x.is_user?m:x.name||"角色",D=x.message||"";return!x.is_user&&(r||s&&s.length||a||o&&o.length)&&(D=tr(D,{extractTags:r,extractRules:s,excludeTags:a,excludeRules:o})),`${k}: ${D}`}).join(`
`)}function na(){try{let t=SillyTavern?.getContext?.()?.name1||window.name1||"用户";return String(t||"用户")}catch{return"用户"}}function rr(t){return t||"默认组"}function sr(t){let e=new Map;for(let r of t.sheets){if(!r.updateConfig.enabled)continue;let s=(r.updateConfig.group||"").trim();e.has(s)||e.set(s,[]),e.get(s).push(r)}let n=[];for(let[r,s]of e)n.push(ra(r,s,t));return n}function ra(t,e,n){let{settings:r,floorInfo:s}=n,a=r.globalDefaults,o=Math.max(1,...e.map(g=>g.updateConfig.contextRounds??a.contextRounds)),i=er(e),l=e.map(g=>`- ${g.name}（uid:${g.uid}，${g.rows.length} 行）`).join(`
`),c=sa(e,a,o),d=nr(c),u={"{{instructions}}":r.promptTemplate.instructions||"","{{table_data}}":i,"{{messages}}":d,"{{worldbook}}":n.worldbookText||"","{{char_description}}":n.charDescription||"","{{persona_description}}":n.personaDescription||"","{{target_tables}}":l,"{{floor_info}}":s||""},m=r.promptTemplate.segments.filter(g=>g.enabled).map(g=>({role:g.role,content:aa(g.content,u)}));return{group:t,sheets:e,contextRounds:o,orderedPrompts:m}}function sa(t,e,n){let r=t.flatMap(o=>Ye(o.updateConfig.extractRules,o.updateConfig.extractTags)),s=t.flatMap(o=>Ye(o.updateConfig.excludeRules,o.updateConfig.excludeTags)),a=Math.max(0,...t.map(o=>o.updateConfig.skipFloors??0),e.skipFloors);return{contextRounds:n,skipFloors:a,extractRules:r,excludeRules:s}}function aa(t,e){return t.replace(/\{\{[^}]+\}\}/g,n=>Object.prototype.hasOwnProperty.call(e,n)?e[n]:n)}function Bt(t){let e={};return t.proxyPreset?e.proxy_preset=t.proxyPreset:(t.apiUrl&&(e.apiurl=t.apiUrl),t.apiKey&&(e.key=t.apiKey)),t.model&&(e.model=t.model),t.source&&(e.source=t.source),e.temperature=t.temperature,e.max_tokens=t.maxTokens,t.topP!=="unset"&&(e.top_p=t.topP),e}async function Xt(t){let{settings:e,orderedPrompts:n,generationId:r}=t,s=e.fillApi.mode==="custom"?Bt(e.fillApi):void 0;try{let a=await ft({ordered_prompts:n,should_stream:!1,should_silence:!0,...r?{generation_id:r}:{},...s?{custom_api:s}:{},json_schema:Sn});if(typeof a=="string")return{ok:!0,text:a};if(a&&typeof a=="object"){let o=a;if(typeof o.content=="string"&&o.content)return{ok:!0,text:o.content};if(Array.isArray(o.tool_calls)&&o.tool_calls.length>0){let i=o.tool_calls[0]?.function?.arguments;if(typeof i=="string")return{ok:!0,text:i}}return{ok:!1,error:"返回为非文本对象，无法解析"}}return{ok:!1,error:"返回为空"}}catch(a){return{ok:!1,error:`generateRaw 异常：${a.message}`}}}function oa(t){if(!t||!t.trim())return{ok:!1,error:"返回为空",raw:t};let e=t.trim();e=ia(e);let n;try{n=JSON.parse(e)}catch(s){let a=e.match(/\{[\s\S]*\}/);if(a)try{n=JSON.parse(a[0])}catch(o){return{ok:!1,error:`JSON.parse 失败：${o.message}`,raw:t}}else return{ok:!1,error:`JSON.parse 失败：${s.message}`,raw:t}}let r=wn.safeParse(n);return r.success?{ok:!0,operations:r.data.operations}:{ok:!1,error:`结构校验失败：${r.error.message}`,raw:t}}function ia(t){let e=t.match(/^```(?:json)?\s*\n?([\s\S]*?)\n?```\s*$/i);return e?e[1].trim():t}function la(t){let e=E(),n=[];for(let r of t){let s=F(e,r.sheet);s?((r.type==="update"||r.type==="delete")&&(r.rowId==null?n.push(`${r.type} 缺 rowId（${s.name}）`):(r.rowId<1||r.rowId>s.rows.length)&&n.push(`${r.type} 行号越界 ${r.rowId}（${s.name}）`)),(r.type==="insert"||r.type==="update")&&!r.cells&&n.push(`${r.type} 缺 cells（${s.name}）`)):n.push(`表不存在：${r.sheet}`)}return n}function Gt(t){let e=oa(t);if(!e.ok||!e.operations)return{ok:!1,applied:0,error:e.error};if(e.operations.length===0)return console.info("[开局框架] AI 返回空操作，无需更新"),{ok:!0,applied:0};let n=la(e.operations);if(n.length>0)return{ok:!1,applied:0,error:`预检失败：${n.join("; ")}`};let r=E();try{let s=Fn(r,e.operations);return O(s),console.info(`[开局框架] 已应用 ${e.operations.length} 条操作`),{ok:!0,applied:e.operations.length}}catch(s){return{ok:!1,applied:0,error:`应用失败：${s.message}`}}}var Wt=!1,Oe=0,ht=-1,Ke=null;async function ca(t={}){if(Wt)return toastr?.warning?.("正在填表中，请稍候"),{ok:!1,applied:0,errors:["busy"]};let e=E(),n=ne(e).filter(i=>i.updateConfig.enabled);if(t.targetSheetKeys&&t.targetSheetKeys.length>0&&(n=t.targetSheetKeys.map(i=>F(e,i)).filter(i=>!!i).filter(i=>i.updateConfig.enabled)),n.length===0)return toastr?.info?.("没有需要填写的表"),{ok:!0,applied:0,errors:[]};let r=Z();if(!r.autoFillEnabled&&t.reason!=="manual")return{ok:!1,applied:0,errors:["auto disabled"]};Wt=!0;let s=[],a=0,o=`of_fill_${Date.now()}`;try{let i=`AI 回复计数=${Oe}，上次填表=${ht}`,l=sr({sheets:n,settings:r,floorInfo:i,worldbookText:"",charDescription:"",personaDescription:""});for(let c of l){let d=rr(c.group),u=encodeURIComponent(c.group||"_"),m=await Xt({orderedPrompts:c.orderedPrompts,settings:r,generationId:`${o}_g${u}`});if(!m.ok||!m.text){if(s.push(`分组[${d}]: ${m.error}`),r.maxRetries>0){let x=await Xt({orderedPrompts:c.orderedPrompts,settings:r,generationId:`${o}_g${u}_r`});if(x.ok&&x.text){let k=Gt(x.text);k.ok?a+=k.applied:s.push(`分组[${d}] 重试后应用失败: ${k.error}`)}else s.push(`分组[${d}] 重试失败: ${x.error}`)}continue}let g=Gt(m.text);g.ok?(a+=g.applied,console.info(`[开局框架] 分组[${d}] 完成（${c.sheets.length} 张表，读取 ${c.contextRounds} 轮）`)):s.push(`分组[${d}] 应用失败: ${g.error}`)}return ht=Oe,s.length===0?toastr?.success?.(`填表完成，应用 ${a} 条操作`):toastr?.warning?.(`填表完成（${s.length} 个错误）`),console.info("[开局框架] runFill 完成",{applied:a,errors:s,reason:t.reason}),{ok:s.length===0,applied:a,errors:s}}catch(i){let l=i.message;return s.push(l),console.error("[开局框架] runFill 异常:",i),{ok:!1,applied:a,errors:s}}finally{Wt=!1}}function yt(){Ke||(Ke=gt(mt.MESSAGE_RECEIVED,(t,e)=>{if(e==="normal"||e==="regenerate"||e==="continue"||e==="swipe"){Oe+=1;let n=E(),r=ne(n).filter(o=>{if(!o.updateConfig.enabled)return!1;let i=Math.max(1,o.updateConfig.updateFrequency||1);return Oe%i===0});if(r.length===0)return;let s=Oe-ht,a=Math.max(0,...r.map(o=>o.updateConfig.skipFloors||0));if(s<a)return;ca({targetSheetKeys:r.map(o=>o.uid),reason:"auto"})}}),console.info("[开局框架] 自动填表已启动"))}function vt(){Ke&&(Ke.stop(),Ke=null)}function ar(){Oe=0,ht=-1}var or="__of_dialogue__",we=["选模式","魔法路线","种族与属性","金手指","技能与凭证","身份资产资金","女主/同伴","终审与结算"],xt={currentStep:0,selections:[],ledger:"",status:"idle",history:[]};function da(t){if(!Array.isArray(t))return[];let e=[];for(let n of t)n&&typeof n=="object"&&typeof n.content=="string"&&(n.role==="user"||n.role==="assistant")&&e.push({role:n.role,content:n.content});return e.slice(-200)}function L(){try{let e=Ge({type:"chat"})?.[or];if(!e)return structuredClone(xt);let n=typeof e=="object"&&e!==null?e:null;return!n||typeof n.currentStep!="number"||!["idle","in_progress","settled"].includes(n.status)?structuredClone(xt):{currentStep:n.currentStep,selections:Array.isArray(n.selections)?n.selections:[],ledger:n.ledger||"",status:n.status,settledText:n.settledText,settledAt:n.settledAt,history:da(n.history)}}catch(t){return console.warn("[开局对话] 读取对话状态失败",t),structuredClone(xt)}}function B(t){pt(e=>(e[or]=structuredClone(t),e),{type:"chat"})}function Yt(t,e=L()){let n={...e,currentStep:t,selections:e.selections.slice(0,t)};return t===0&&(n.status="in_progress"),B(n),n}function ir(t,e=L()){let n={...e,ledger:t};return B(n),n}function lr(t,e=L()){let n={...e,status:"settled",settledText:t,settledAt:Date.now()};return B(n),n}function cr(){B({...xt})}function dr(t=L()){let e=[];e.push(`【对话进度】当前步骤：第 ${t.currentStep} 步·${we[t.currentStep]??""}`);let n=t.selections.map((r,s)=>r?`第${s}步(${we[s]})：${r}`:null).filter(Boolean);return n.length>0&&e.push(`已确认选项：
`+n.join(`
`)),t.ledger&&e.push(`最近台账：${t.ledger}`),e.push('【引导要求】一次只推进一个问题；玩家说"回到第 X 步"时按规则表第 9 节处理。'),e.join(`
`)}var Kt="【自定义开局结算开始】",Jt="【自定义开局结算结束】";function Qt(t,e=Kt,n=Jt){if(!t||!e||!n)return null;let r=t.indexOf(e);if(r===-1)return null;let s=t.indexOf(n,r+e.length);return s===-1?null:t.slice(r,s+n.length)}function ua(t){let e=t.trim();if(!e||e==="无")return{kind:"scalar",value:e};if(e.includes(";;"))return{kind:"list",items:e.split(";;").map(r=>r.trim()).filter(Boolean).map(r=>({cols:r.split("|").map(s=>s.trim()),original:r}))};if(e.includes(";")){let n={};return e.split(";").map(r=>r.trim()).filter(Boolean).forEach(r=>{let s=r.indexOf("=");s>0?n[r.slice(0,s).trim()]=r.slice(s+1).trim():n[r]=""}),{kind:"pairs",pairs:n}}return e.includes("|")?{kind:"list",items:[{cols:e.split("|").map(r=>r.trim()),original:e}]}:{kind:"scalar",value:e}}function pa(t){let e={},n={},s=t.replace(Kt,"").replace(Jt,"").trim().split(`
`).map(a=>a.trim()).filter(Boolean);for(let a of s){let o=a.indexOf(":");if(o<=0)continue;let i=a.slice(0,o).trim(),l=a.slice(o+1).trim();!i||!l||(e[i]=l,n[i]=ua(l))}return{raw:t,fields:e,parsed:n}}var en=["模式","点数","魔法","主角","女主","主角技能","女主技能","资产","地区","网络","总览","金手指","开场白"];function ur(t,e={}){let n=e.startMark??Kt,r=e.endMark??Jt,s=e.requiredKeys??en,a=Qt(t,n,r);if(!a)return{ok:!1,missingKeys:[],error:`未找到结算块标记（${n}…${r}）`};let o=pa(a),i=s.filter(l=>!Object.prototype.hasOwnProperty.call(o.fields,l));return i.length>0?{ok:!1,settlement:o,missingKeys:i,error:`结算块缺少字段：${i.join("、")}`}:{ok:!0,settlement:o,missingKeys:[]}}var pr=[{uid:"profile",name:"角色档案",purpose:"存主角与主要角色的身份、状态、属性、资金，开局必建。",scope:"always",headers:["角色","名字","身份","种族","性别","外貌","整体状态","综合属性","流动资金"],sourceData:{note:'记录主角和主要角色的档案。固定几行：主角一行、各主要角色一行。综合属性格式"力量X 敏捷X 体质X 智力X"，0-25 整数。属性不轻易变化。',insertRule:"新角色登场插入一行。",updateRule:"按 角色 定位更新状态/属性/资金。",deleteRule:"禁止。角色离场仅更新状态。"},updateConfig:{enabled:!0,contextRounds:3,updateFrequency:1}},{uid:"skills",name:"技能",purpose:"存各角色掌握的技能与熟练阶段，开局必建。",scope:"always",headers:["所属","技能名","技能类型","阶段","效果描述"],sourceData:{note:"记录各角色的技能。每行一个技能。阶段：入门/初学/熟练/精通/大师。",insertRule:'学会新技能时插入，初始"初学"。',updateRule:"技能提升时更新阶段与效果，每次一阶。",deleteRule:"遗忘/废弃时删除。"},updateConfig:{enabled:!0,contextRounds:3,updateFrequency:1}},{uid:"chronicle",name:"纪要表",purpose:"每轮交互的日志，靠自动填表逐轮插入——开局常驻空表也必须建。",scope:"always",headers:["编码索引","时间跨度","概览","纪要","重要对话"],sourceData:{note:"轮次日志。每轮交互结束后插入一条。编码索引 AMXXXX 递增不跳号。概览≤50字，纪要300-500字。",insertRule:"每轮交互结束后插入一条。",updateRule:"禁止。",deleteRule:"禁止。"},updateConfig:{enabled:!0,contextRounds:3,updateFrequency:1,sendLatestRows:10}},{uid:"assets",name:"资产",purpose:"记录房产/商铺/物品等资产的归属与状态，开局常驻（后续也会自动增删）。",scope:"always",headers:["名称","简介","类型","所属","实际掌控者","所属地区"],sourceData:{note:"记录的房产/商铺/组织/物品等资产。名称|简介|类型|地区 的列表。",insertRule:"获得新资产时插入一行。",updateRule:"资产状态变化时更新。",deleteRule:"失去资产时删除。"},updateConfig:{enabled:!0,contextRounds:2,updateFrequency:2}},{uid:"region",name:"地区",purpose:"开局所在地区的设定，基本只读——结算没提到地区就不建这张表。",scope:"onSeed",headers:["名称","规模","简述","所属","主导产业","经济状态","政治状态","与主角关系","关键势力","当前事件"],sourceData:{note:'开局所在地区设定。填满十列，无关键势力写"无"。',insertRule:"开局时一行，一般不改。",updateRule:"地区状态重大变化时更新。",deleteRule:"禁止。"},updateConfig:{enabled:!1,contextRounds:0,updateFrequency:999}},{uid:"network",name:"系统网络",purpose:"推演系统的已连接对象（首行固定玩家），开局常驻。",scope:"always",headers:["已连接对象","智力","状态","态度"],sourceData:{note:'金手指=推演系统时的已连接对象。首行固定"玩家"。',insertRule:"新增连接时插入。",updateRule:"状态下变化时更新。",deleteRule:"断开连接时删除。"},updateConfig:{enabled:!0,contextRounds:2,updateFrequency:2}},{uid:"overview",name:"系统总览",purpose:"推演系统的总览状态（单行表）——结算没产出总览字段就不建。",scope:"onSeed",headers:["当前时间","系统状态","当前推演解锁","已解锁知识库"],sourceData:{note:"推演系统的总览状态。单行表。",insertRule:"禁止。",updateRule:"总览变化时更新。",deleteRule:"禁止。"},updateConfig:{enabled:!0,contextRounds:2,updateFrequency:1}}];function fa(t,e){return!t||t.kind!=="pairs"?"":t.pairs[e]??""}function bt(t){return!t||t.kind!=="list"?[]:t.items}function fr(t){let e=[],n=t.parsed.主角;if(n){let s=n.kind==="pairs"?n.pairs:{};e.push(["主角",s.名字??"{{user}}",s.身份??"",s.种族??"",s.性别??"",s.外貌??"",s.状态??"健康",s.属性??"",s.资金??""])}let r=t.parsed.女主;if(r&&r.kind==="pairs"&&Object.keys(r.pairs).length>0){let s=r.pairs;e.push(["女主",s.名字??"",s.身份??"",s.种族??"",s.性别??"",s.外貌??"",s.状态??"健康",s.属性??"",s.资金??""])}return e}function mr(t){let e=[],n=[["主角","主角技能"],["女主","女主技能"]];for(let[r,s]of n){let a=bt(t.parsed[s]);for(let o of a){let[i,l,c,d,...u]=o.cols;i&&e.push([r,i,l??"",c??"",d??u.join("|")])}}return e}function gr(t){let e=[],n=bt(t.parsed.资产);for(let r of n){let[s,a,o,i]=r.cols;s&&e.push([s,a??"",o??"","{{user}}","{{user}}",i??""])}return e}function hr(t){let e=bt(t.parsed.地区);if(e.length===0)return[];let n=e[0].cols;return[[n[0]??"",n[1]??"",n[2]??"",n[3]??"",n[4]??"",n[5]??"",n[6]??"",n[7]??"",n[8]??"无",n[9]??""]]}function yr(t){let e=[];e.push(["{{user}}",fa(t.parsed.网络,"智力")||"玩家智力","聊天使用中","乐意分享"]);let n=bt(t.parsed.网络);for(let r of n){let[s,a,o,i]=r.cols;s&&s!=="{{user}}"&&e.push([s,a??"",o??"",i??""])}return e}function vr(t){let e=t.parsed.总览;if(!e||e.kind!=="pairs")return[];let n=e.pairs.当前时间??"",r=e.pairs.系统状态??"闲置",s=e.pairs.当前推演解锁??"无",a=e.pairs.已解锁知识库??"地球";return[[n,r,s,a]]}function xr(t,e){try{if(!e.tables||e.tables.length===0)return{ok:!1,packageName:e.name,sheetsImported:0,rowsSeeded:0,error:`规则包「${e.name}」没有配置表结构（tables 为空）`};let n={};for(let[o,i]of Object.entries(e.seedRows??{}))Array.isArray(i)&&i.length>0&&(n[o]=i);if(e.seedDynamic){let o=e.seedDynamic(t)??{};for(let[i,l]of Object.entries(o))Array.isArray(l)&&l.length>0&&(n[i]=l)}let r=e.tables.filter(o=>o.scope==="onSeed"?!!n[o.uid]?.length:!0);_e(r);let s=0;for(let[o,i]of Object.entries(n))try{Zn(`sheet_${o}`,i),s+=i.length}catch(l){console.warn(`[开局对话] 初始行写入失败（表 ${o}）：`,l)}let a=e.tables.filter(o=>!r.includes(o)).map(o=>o.name);return a.length>0&&console.info(`[开局对话] 按需跳过未用到的表：${a.join("、")}`),{ok:!0,packageName:e.name,sheetsImported:r.length,rowsSeeded:s}}catch(n){return console.error("[开局对话] 结算落地失败",n),{ok:!1,packageName:e.name,sheetsImported:0,rowsSeeded:0,error:n.message}}}var ma=/\[台账\][\s\S]*?(?=$|\n|【)/,ga=/下一步\s*[:：]\s*第\s*(\d+)\s*步/i;function br(t){let e=t.maxHistoryEntries??20,n=new Set;function r(){n.forEach(l=>{try{l()}catch{}})}function s(l){return l.map((c,d)=>({message_id:d,name:c.role==="user"?"玩家":"AI",role:c.role,is_user:c.role==="user",message:c.content}))}function a(l,c){if(c.status==="settled")return;let d=l.match(ma);d&&ir(d[0].trim());let u=l.match(ga);if(u){let m=parseInt(u[1],10);m>=0&&m<=7&&m>c.currentStep&&Yt(m)}if(Qt(l,t.pkg.settlementStartMark,t.pkg.settlementEndMark)){let m=ur(l,{startMark:t.pkg.settlementStartMark,endMark:t.pkg.settlementEndMark,requiredKeys:t.pkg.requiredKeys});if(m.ok&&m.settlement){let g=xr(m.settlement,t.pkg);g.ok?(lr(m.settlement.raw),t.onSettled?.({packageName:g.packageName,rows:g.rowsSeeded}),toastr?.success?.(`开局结算已落地：${g.packageName}（${g.sheetsImported} 张表，${g.rowsSeeded} 行数据）`)):(t.onSettleError?.(g.error||"落地失败"),toastr?.error?.("结算解析成功但落地失败："+(g.error||"未知错误")))}else t.onSettleError?.(m.error||"结算校验失败"),toastr?.error?.("结算块校验失败："+(m.error||"未知错误"))}}function o(l){let c=L();if(c.status==="settled")return;let d=l.match(/回到第\s*(\d+)\s*步/);if(d){let u=parseInt(d[1],10);if(u>=0&&u<=7&&u<c.currentStep){Yt(u),toastr?.info?.(`已回到第 ${u} 步（${we[u]}）`);return}}/改模式|换模式/.test(l)&&toastr?.warning?.("模式选定后不可更改，建议重新开局")}async function i(){let c=L().history;if(![...c].reverse().find(D=>D.role==="user"))throw new Error("会话历史里没有玩家消息");let u=dr(),m=[{role:"system",content:t.rulesText},...u?[{role:"system",content:u}]:[],...c.slice(-e).map(D=>({role:D.role,content:D.content}))],g=await ft({ordered_prompts:m,should_stream:!1,should_silence:!0,...t.customApi?{custom_api:t.customApi}:{}}),x=typeof g=="string"?g:g?.content||"";if(!x)throw new Error("AI 返回为空");let k=L();k.history.push({role:"assistant",content:x}),B(k),r(),a(x,k)}return{read(){return s(L().history)},async sendMessage(l){let c=l.trim();if(!c)return;o(c);let d=L();d.history.push({role:"user",content:c}),d.status==="idle"&&(d.status="in_progress"),B(d),r();try{await i()}catch(u){let m=L();m.history.length>0&&m.history[m.history.length-1].role==="user"&&(m.history.pop(),B(m),r()),console.error("[开局对话] 生成失败",u),toastr?.error?.("对话生成失败："+u.message)}},async reroll(l){let c=L(),d=c.history[c.history.length-1];if(!d||d.role!=="assistant"||l!==c.history.length-1){toastr?.warning?.("只能重新生成最后一条 AI 回复");return}c.history.pop(),B(c),r();try{await i()}catch(u){console.error("[开局对话] 重新生成失败",u),toastr?.error?.("重新生成失败："+u.message)}},async delete(l){let c=L();l<0||l>=c.history.length||(c.history.splice(l,1),B(c),r())},onMessagesChanged(l){return n.add(l),()=>{n.delete(l)}}}}var _r=`# 自定义开局 · AI 引导规则表（第五开局线专用）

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
`;var ha={id:"custom-opening",name:"自定义开局（内置）",description:"第五开线规则表：七步引导 + 结算块落地到 7 张标准表（角色档案/技能/纪要/资产/地区/系统网络/总览）。",rulesText:_r,tables:pr,settlementStartMark:"【自定义开局结算开始】",settlementEndMark:"【自定义开局结算结束】",requiredKeys:[...en],seedRows:{},builtin:!0,seedDynamic:t=>({profile:fr(t),skills:mr(t),assets:gr(t),region:hr(t),network:yr(t),overview:vr(t)})},ya={id:"card-b-placeholder",name:"角色卡B（占位）",description:"占位包：给另一张卡预留的插槽。还没有规则和表格，无法开始引导。可改成 JSON 导入自己的包，或在本文件里填内容。",rulesText:"",tables:[],settlementStartMark:"【自定义开局结算开始】",settlementEndMark:"【自定义开局结算结束】",requiredKeys:[],seedRows:{},builtin:!0},_t=[ha,ya];function tn(){let t=j().rulePackages,e=[];for(let n of t){let r=Ft.safeParse(n);r.success?e.push({...r.data,builtin:!1}):console.warn("[规则包] 忽略损坏的导入包：",r.error.message)}return e}function wt(){return[..._t,...tn()]}function re(){let t=j().activeRulePackageId;return wt().find(n=>n.id===t)??_t[0]}function nn(t){return wt().some(e=>e.id===t)?(R("activeRulePackageId",t),!0):(console.warn("[规则包] 切换失败，包不存在：",t),!1)}function wr(t){let e=Ft.safeParse(t);if(!e.success){let o=e.error.issues[0];return{ok:!1,error:`${o?.path?.join(".")||"根"}: ${o?.message||e.error.message}`}}let n=e.data;if(!n.rulesText.trim()&&n.tables.length===0)return{ok:!1,error:"规则包内容为空（rulesText 和 tables 都没填）"};let r={...n,builtin:!1},s=tn(),a=s.findIndex(o=>o.id===r.id);return a>=0?s[a]=r:s.push(r),R("rulePackages",s),{ok:!0,pkg:r}}function Sr(t){return _t.some(e=>e.id===t)?{ok:!1,error:"内置规则包不能删除"}:(R("rulePackages",tn().filter(e=>e.id!==t)),j().activeRulePackageId===t&&R("activeRulePackageId",Ve),{ok:!0})}var Y={messages:[],isGenerating:!1,activeSheetKey:""};function De(t){try{Y.messages=t.read()}catch(e){console.warn("[开局框架面板] 读取消息失败",e),Y.messages=[]}}var St=null;function rn(){return St||(St=va()),St}function Se(){St=null}function va(){let t=re(),e=Z().dialogueApi;return br({rulesText:t.rulesText,pkg:t,customApi:e.mode==="custom"?Bt(e):void 0,onSettled:n=>{console.info("[开局对话] 已落地",n)},onSettleError:n=>{console.warn("[开局对话] 结算失败",n)}})}function Tr(){let t=re();return t.rulesText.trim()?(Se(),rn(),toastr?.info?.(`已进入引导对话（规则包：${t.name}；独立会话，不含酒馆聊天记录）`),!0):(toastr?.warning?.(`规则包「${t.name}」还没有配置规则，无法开始引导。请先导入规则包或在「开局」页切换。`),!1)}var Tt=`[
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
`;function ba(){return JSON.parse(Tt)}function Er(t){let e=E(),n=Object.keys(e.sheets).length,r=n>0,s=null;try{s=L()}catch{}t.innerHTML=`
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
  `,_a(t,s),t.querySelector("#of-pkg-import-toggle").addEventListener("click",()=>{let o=t.querySelector("#of-pkg-import");o.style.display=o.style.display==="none"?"":"none"}),t.querySelector("#of-pkg-file").addEventListener("change",o=>{let i=o.target.files?.[0];if(!i)return;let l=new FileReader;l.onload=()=>kr(t,l.result),l.readAsText(i,"utf-8"),o.target.value=""}),t.querySelector("#of-pkg-paste-go").addEventListener("click",()=>{let o=t.querySelector("#of-pkg-paste").value;if(!o.trim()){toastr?.warning?.("请粘贴规则包 JSON");return}kr(t,o)}),t.querySelectorAll("[data-path]").forEach(o=>{o.addEventListener("click",()=>wa(t,o.getAttribute("data-path"),r,s))});let a=t.querySelector("#of-start-reset");a&&a.addEventListener("click",()=>{confirm("重置开局将清空所有表数据，确定？")&&(Kn(),A())})}function _a(t,e){let n=t.querySelector("#of-pkg-list"),r=re();n.innerHTML=wt().map(s=>{let a=s.id===r.id,o=!!s.rulesText.trim();return`<div data-pkg="${s.id}" style="display:flex;align-items:center;gap:10px;padding:8px;border-radius:8px;cursor:pointer;${a?"background:#313244;outline:1px solid #89b4fa":""}">
      <span>${a?"🔵":"⚪"}</span>
      <div style="flex:1;min-width:0">
        <div style="font-weight:600">${s.name}
          <span class="of-badge ${o?"of-badge-ok":"of-badge-warn"}" style="margin-left:6px">${o?"已配置":"未配置"}</span>
          ${s.builtin?'<span class="of-badge of-badge-idle" style="margin-left:4px">内置</span>':""}
        </div>
        <div class="of-hint">${s.description||"—"}</div>
      </div>
      ${s.builtin?"":`<button class="of-btn of-btn-danger of-btn-sm" data-pkgdel="${s.id}">删</button>`}
    </div>`}).join(""),n.querySelectorAll("[data-pkg]").forEach(s=>{s.addEventListener("click",a=>{if(a.target.closest("[data-pkgdel]"))return;let o=s.getAttribute("data-pkg"),i=re();if(o===i.id)return;nn(o),Se();let l=re();e&&e.status==="in_progress"?toastr?.warning?.(`已切换到「${l.name}」。当前聊天的引导进度是上一个包的，建议点「重置引导进度」再开新局。`):toastr?.success?.(`已切换规则包：${l.name}`),A()})}),n.querySelectorAll("[data-pkgdel]").forEach(s=>{s.addEventListener("click",()=>{let a=s.getAttribute("data-pkgdel");if(!confirm("删除这个导入的规则包？"))return;let o=Sr(a);if(!o.ok){toastr?.error?.(o.error||"删除失败");return}Se(),toastr?.success?.("已删除"),A()})})}function kr(t,e){let n;try{n=JSON.parse(e)}catch(s){toastr?.error?.("JSON 解析失败："+s.message);return}let r=wr(n);if(!r.ok||!r.pkg){toastr?.error?.("规则包导入失败："+(r.error||"未知错误"));return}nn(r.pkg.id),Se(),toastr?.success?.(`已导入并切换规则包：${r.pkg.name}`),A()}function wa(t,e,n,r){let s=t.querySelector("#of-path-detail");if(t.querySelectorAll("[data-path]").forEach(a=>a.classList.toggle("active",a.getAttribute("data-path")===e)),e==="ai"){let a=re(),o=r?r.status==="settled"?"✅ 已结算落地":r.status==="in_progress"?`进行中 · 第 ${r.currentStep} 步 ${we[r.currentStep]??""}`:"未开始":"—",i=r?r.status==="settled"?"of-badge-ok":r.status==="in_progress"?"of-badge-warn":"of-badge-idle":"of-badge-idle",l="";if(r&&r.status==="in_progress"){let d=we.map((m,g)=>`<span class="of-step-chip ${g<r.currentStep?"of-step-done":g===r.currentStep?"of-step-cur":"of-step-todo"}">${m}</span>`).join(""),u=(r.selections||[]).filter(m=>m);l=`<div style="margin-top:8px">${d}</div>${u.length?`<div style="margin-top:6px;color:#a6e3a1;font-size:12px">已选：${u.join("；")}</div>`:""}${r.ledger?`<div style="margin-top:4px;color:#f9e2af;font-size:12px">${r.ledger}</div>`:""}`}s.innerHTML=`
      <p style="margin:0 0 12px">按当前规则包「<b>${a.name}</b>」引导你完成开局，结束后按该包的表格自动结算落地。</p>
      <div style="margin-bottom:12px"><span class="of-badge ${i}">${o}</span></div>
      ${l}
      ${r&&r.status==="settled"?'<p class="of-muted" style="margin-top:8px">结算已完成，可到"表格数据"页查看。</p>':""}
      <div style="margin-top:12px;display:flex;gap:8px">
        <button class="of-btn" id="of-ai-go">${r?.status==="in_progress"?"继续引导对话":"开始引导对话"}</button>
        ${r&&r.status!=="idle"?'<button class="of-btn of-btn-ghost of-btn-sm" id="of-ai-reset">重置引导进度</button>':""}
      </div>
    `,s.querySelector("#of-ai-go").addEventListener("click",()=>{Tr()&&kt("chat")});let c=s.querySelector("#of-ai-reset");c&&c.addEventListener("click",()=>{confirm("重置对话引导进度？（会清空这段引导会话的历史）")&&(cr(),A())})}else if(e==="template"){let a=ba();s.innerHTML=`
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
    `;let o=s.querySelector("#of-tpl-list");o.querySelector("#of-tpl-standard").addEventListener("click",()=>{confirm(`将导入 ${a.length} 张表，会清空当前所有表数据。继续？`)&&(_e(a),A(),toastr?.success?.(`已导入模板：${a.length} 张表`))}),o.querySelector("#of-tpl-paste").addEventListener("click",()=>{o.querySelector("#of-tpl-paste-area").style.display=""}),o.querySelector("#of-tpl-paste-go").addEventListener("click",()=>{let i=o.querySelector("#of-tpl-paste-text").value;if(!i.trim()){toastr?.warning?.("请粘贴模板 JSON");return}try{let l=JSON.parse(i);if(!Array.isArray(l))throw new Error("必须是数组");if(!confirm(`将导入 ${l.length} 张表，继续？`))return;_e(l),A(),toastr?.success?.(`已导入 ${l.length} 张表`)}catch(l){toastr?.error?.("JSON 解析失败："+l.message)}})}else if(e==="manual"){s.innerHTML=`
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
    `;let a=[];s.querySelector("#of-ns-create").addEventListener("click",()=>{let o=s.querySelector("#of-ns-uid").value.trim(),i=s.querySelector("#of-ns-name").value.trim();if(!o||!i){toastr?.warning?.("uid 和 name 必填");return}let l=s.querySelector("#of-ns-headers").value.split(",").map(c=>c.trim()).filter(Boolean);if(l.length===0){toastr?.warning?.("至少一列");return}try{Wn({uid:o,name:i,headers:l,purpose:"",scope:"always",sourceData:{note:s.querySelector("#of-ns-note").value,insertRule:s.querySelector("#of-ns-insert").value,updateRule:s.querySelector("#of-ns-update").value,deleteRule:s.querySelector("#of-ns-delete").value},updateConfig:{}}),a.push(i),s.querySelector("#of-ns-created").textContent="已建："+a.join("、"),["#of-ns-uid","#of-ns-name","#of-ns-headers","#of-ns-note","#of-ns-insert","#of-ns-update","#of-ns-delete"].forEach(c=>{s.querySelector(c).value=""}),toastr?.success?.(`已建表：${i}`)}catch(c){toastr?.error?.("建表失败："+c.message)}})}}function Rr(t){let e=rn();De(e),t.innerHTML=`
    <div style="display:flex;flex-direction:column;height:100%">
      <div class="of-hint" style="padding:6px 12px 0">独立引导会话：这里只显示开局引导的对话，与酒馆聊天记录互不相干；历史随当前聊天保存。</div>
      <div id="of-chat-list" style="flex:1;overflow-y:auto;padding:12px"></div>
      <div style="border-top:1px solid #313244;padding:8px;display:flex;gap:8px">
        <textarea id="of-chat-input" class="of-textarea" rows="2" placeholder="和引导 AI 对话，回车发送…（说「回到第 X 步」可回退）" style="flex:1;resize:none"></textarea>
        <button class="of-btn" id="of-chat-send">发送</button>
      </div>
    </div>
  `;let n=t.querySelector("#of-chat-list"),r=t.querySelector("#of-chat-input"),s=t.querySelector("#of-chat-send");function a(){let l=Y.messages;if(l.length===0){n.innerHTML='<div style="text-align:center;color:#6c7086;margin-top:32px;font-size:13px">（还没有引导对话。发一句话开始，或回「开局」页选其他开局方式。）</div>';return}n.innerHTML=l.map(c=>{let d=(c.message||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),u=c.is_user,m=u?"of-msg-user":"of-msg-ai",g=u?"玩家":"引导 AI",x=u?`<button class="of-btn of-btn-ghost of-btn-sm" data-del="${c.message_id}">删</button>`:`<button class="of-btn of-btn-ghost of-btn-sm" data-reroll="${c.message_id}" ${Y.isGenerating?"disabled":""}>重新生成</button> <button class="of-btn of-btn-ghost of-btn-sm" data-del="${c.message_id}">删</button>`;return`<div class="of-msg ${m}"><div class="of-msg-head"><span class="of-msg-name">${g} · #${c.message_id}</span><span class="of-msg-actions">${x}</span></div><div style="font-family:ui-monospace,monospace">${d}</div></div>`}).join(""),n.scrollTop=n.scrollHeight}a(),n.addEventListener("click",async l=>{let c=l.target,d=c.closest("[data-reroll]"),u=c.closest("[data-del]");if(d){Y.isGenerating=!0,a();try{await e.reroll(parseInt(d.getAttribute("data-reroll"),10))}finally{Y.isGenerating=!1,De(e),a()}}else if(u){let m=parseInt(u.getAttribute("data-del"),10);if(!confirm("删除这条消息？（只删引导会话里的，不影响酒馆楼层）"))return;await e.delete(m),De(e),a()}});async function o(){let l=r.value.trim();if(l){r.value="",Y.isGenerating=!0,a();try{await e.sendMessage(l)}finally{Y.isGenerating=!1,De(e),a()}}}s.addEventListener("click",()=>{o()}),r.addEventListener("keydown",l=>{l.key==="Enter"&&!l.shiftKey&&(l.preventDefault(),o())});let i=e.onMessagesChanged(()=>{De(e),a()});t._ofDispose=i}function Ar(t){let e=E(),n=ne(e),r=n.length>0?`sheet_${n[0].uid}`:"";t.innerHTML='<div class="of-split"><div class="of-sidelist" id="of-tbl-list"></div><div style="flex:1;overflow:auto;padding:12px" id="of-tbl-edit"></div></div>';let s=t.querySelector("#of-tbl-list"),a=t.querySelector("#of-tbl-edit");function o(){if(n.length===0){s.innerHTML='<div style="padding:12px;color:#6c7086;font-size:12px">（无表。到"表结构/配置"页导入模板或新增表。）</div>';return}s.innerHTML=n.map(l=>`<button class="of-sidelist-btn${`sheet_${l.uid}`===r?" active":""}" data-key="sheet_${l.uid}">${l.name}</button>`).join("")}function i(){let l=e.sheets[r];if(!l){a.innerHTML='<p class="of-muted">选择左侧一张表查看 / 修改数据。</p>';return}let c=l.headers,d=l.rows,u=`<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px"><div class="of-h2" style="margin:0">${l.name}<span class="of-muted" style="font-size:12px;margin-left:8px">uid: ${l.uid} · ${d.length} 行</span></div><button class="of-btn of-btn-ghost of-btn-sm" id="of-tbl-refresh">刷新</button></div>`;l.purpose&&(u+=`<div class="of-hint" style="margin-bottom:10px">作用：${l.purpose}</div>`),u+='<div style="overflow-x:auto"><table class="of-table"><thead><tr><th style="width:40px">#</th>',c.forEach(x=>{u+=`<th>${x}</th>`}),u+='<th style="width:50px"></th></tr></thead><tbody>',d.forEach((x,k)=>{u+=`<tr><td style="color:#6c7086">${k+1}</td>`,x.forEach((D,Nr)=>{u+=`<td><input data-row="${k+1}" data-col="${Nr}" value="${(D??"").toString().replace(/"/g,"&quot;")}"></td>`}),u+=`<td style="text-align:center"><button class="of-btn of-btn-danger of-btn-sm" data-delrow="${k+1}">删</button></td></tr>`}),u+='<tr><td style="color:#6c7086">+</td>',c.forEach((x,k)=>{u+=`<td><input data-newcol="${k}" placeholder="${x}"></td>`}),u+='<td style="text-align:center"><button class="of-btn of-btn-ok of-btn-sm" id="of-tbl-addrow">加</button></td></tr>',u+="</tbody></table></div>",a.innerHTML=u,a.querySelectorAll("[data-row]").forEach(x=>{x.addEventListener("change",()=>{let k=parseInt(x.getAttribute("data-row"),10),D=parseInt(x.getAttribute("data-col"),10);Un(r,{rowId:k,colIndex:D,value:x.value})})}),a.querySelectorAll("[data-delrow]").forEach(x=>{x.addEventListener("click",()=>{let k=parseInt(x.getAttribute("data-delrow"),10);confirm(`删除第 ${k} 行？`)&&(zn(r,k),A())})});let m=a.querySelector("#of-tbl-addrow");m&&m.addEventListener("click",()=>{let x=[];if(a.querySelectorAll("[data-newcol]").forEach(k=>{x.push(k.value)}),x.every(k=>!k)){toastr?.warning?.("行内容为空");return}Vn(r,x.map(k=>k||null)),A()});let g=a.querySelector("#of-tbl-refresh");g&&g.addEventListener("click",()=>A())}s.addEventListener("click",l=>{let c=l.target.closest("[data-key]");c&&(r=c.getAttribute("data-key"),o(),i())}),o(),i()}function Ir(t){let e=E(),n=ne(e),r=n.length>0?`sheet_${n[0].uid}`:"",s="meta";t.innerHTML='<div class="of-split"><div class="of-sidelist" id="of-cfg-list"></div><div style="flex:1;overflow:auto;padding:12px" id="of-cfg-edit"></div></div>';let a=t.querySelector("#of-cfg-list"),o=t.querySelector("#of-cfg-edit");function i(){let d=n.map(u=>`<button class="of-sidelist-btn${`sheet_${u.uid}`===r?" active":""}" data-key="sheet_${u.uid}">${u.name}${u.updateConfig.group?`<span style="color:#6c7086">（${u.updateConfig.group}）</span>`:""}</button>`).join("");d+='<div style="border-top:1px solid #313244;margin-top:8px;padding-top:8px"><div class="of-sidelist-add" id="of-cfg-import">导入样例模板</div></div>',a.innerHTML=d}function l(){let d=e.sheets[r];if(!d){o.innerHTML='<p class="of-muted">选择左侧一张表，或导入样例模板。</p>';return}let u=["meta","source","config"].map(m=>`<button class="of-tab${s===m?" active":""}" data-tab="${m}">${m==="meta"?"元信息":m==="source"?"源数据":"填表参数"}</button>`).join("");o.innerHTML=`<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px"><div class="of-h2">${d.name}</div><div class="of-tabs">${u}</div><button class="of-btn of-btn-danger of-btn-sm" id="of-cfg-del" style="margin-left:auto">删除此表</button></div><div id="of-cfg-body"></div>`,c(d)}function c(d){let u=o.querySelector("#of-cfg-body");if(s==="meta")u.innerHTML=`<div style="max-width:520px">
        <label class="of-label">表名</label><input class="of-input" id="of-m-name" value="${d.name}">
        <div class="of-hint">显示在左侧列表和发给 AI 的表数据里，用中文。</div>
        <label class="of-label" style="margin-top:12px">作用（注释）</label><textarea class="of-textarea" id="of-m-purpose" rows="2">${d.purpose||""}</textarea>
        <div class="of-hint">这张表是干嘛的、什么时候需要——给自己和其它用户看的说明，不发给 AI。</div>
        <label class="of-label" style="margin-top:12px">列名（逗号分隔）</label><input class="of-input" id="of-m-headers" value="${d.headers.join(", ")}">
        <div class="of-hint">这张表有哪些列。改列数后已有行会自动对齐（多截少补空）。</div>
        <button class="of-btn" id="of-m-save" style="margin-top:12px">保存</button>
      </div>`,u.querySelector("#of-m-save").addEventListener("click",()=>{let m=u.querySelector("#of-m-name").value,g=u.querySelector("#of-m-headers").value.split(",").map(k=>k.trim()).filter(Boolean),x=u.querySelector("#of-m-purpose").value;Bn(r,{name:m,headers:g,purpose:x}),toastr?.success?.("已保存"),A()});else if(s==="source"){let m=d.sourceData;u.innerHTML=`<div style="max-width:640px">
        <div class="of-hint" style="margin-bottom:8px">这一页全是写给填表 AI 看的说明书，每次填表都会随表数据一起发给它。</div>
        <label class="of-label">Note（列定义 + 维护规则）</label><textarea class="of-textarea" id="of-s-note" rows="5">${m.note||""}</textarea>
        <div class="of-hint">每列填什么、格式/取值范围是什么。写清楚 AI 才不会乱填。</div>
        <label class="of-label" style="margin-top:12px">Insert 触发（什么时候加一行）</label><textarea class="of-textarea" id="of-s-insert" rows="3">${m.insertRule||""}</textarea>
        <label class="of-label" style="margin-top:12px">Update 触发（什么时候改一行）</label><textarea class="of-textarea" id="of-s-update" rows="3">${m.updateRule||""}</textarea>
        <label class="of-label" style="margin-top:12px">Delete 触发（什么时候删一行）</label><textarea class="of-textarea" id="of-s-delete" rows="3">${m.deleteRule||""}</textarea>
        <div class="of-hint">不想让 AI 做某类操作就写「禁止。」</div>
        <button class="of-btn" id="of-s-save" style="margin-top:12px">保存</button>
      </div>`,u.querySelector("#of-s-save").addEventListener("click",()=>{Xn(r,{note:u.querySelector("#of-s-note").value,insertRule:u.querySelector("#of-s-insert").value,updateRule:u.querySelector("#of-s-update").value,deleteRule:u.querySelector("#of-s-delete").value}),toastr?.success?.("已保存")})}else{let m=d.updateConfig;u.innerHTML=`<div style="max-width:560px;font-size:13px">
        <label style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="of-c-enabled" ${m.enabled?"checked":""}> 参与自动填表</label>
        <div class="of-hint">关掉后这张表不参与自动填表（表格数据页仍可手动编辑）。</div>

        <label class="of-label" style="margin-top:14px">填表分组</label><input class="of-input" id="of-c-group" value="${(m.group||"").replace(/"/g,"&quot;")}" placeholder="留空 = 默认组">
        <div class="of-hint">组名相同的表会合并成<b>一次</b>请求，由同一个 AI 一起填；不同组名的表各自单独发一次请求。重要/复杂的表（如纪要表）单独起个组名，就能不和别的表混在一起。</div>

        <label class="of-label" style="margin-top:14px">读取对话轮数</label><input class="of-input" type="number" id="of-c-rounds" value="${m.contextRounds}">
        <div class="of-hint">AI 填这张表时能往回看几轮对话。1 轮 = 你发一句 + AI 回一句。</div>

        <label class="of-label" style="margin-top:14px">填表频率（每 N 条 AI 回复填一次）</label><input class="of-input" type="number" id="of-c-freq" value="${m.updateFrequency}">
        <div class="of-hint">填 1 = 每条 AI 回复都填；填 2 = 隔一条填一次；填 999 = 基本不自动填。</div>

        <label class="of-label" style="margin-top:14px">跳过最近楼层</label><input class="of-input" type="number" id="of-c-skip" value="${m.skipFloors}">
        <div class="of-hint">最近 N 条消息不参与本次填表（比如刚生成还没读完）。</div>

        <label class="of-label" style="margin-top:14px">只发最近 N 行（-1 = 全部行）</label><input class="of-input" type="number" id="of-c-latest" value="${m.sendLatestRows}">
        <div class="of-hint">行数很多的表（如纪要表）可以只发最近 10 行，省 token。</div>

        <label class="of-label" style="margin-top:14px">自定义行渲染模板（高级，可留空）</label><textarea class="of-textarea" id="of-c-tpl" rows="2">${m.sendRowsTemplate||""}</textarea>
        <div class="of-hint">留空用默认格式（行号 + 逗号分隔）。可用变量：{{row_id}} {{cells}} {{col_0}} {{列名}}。</div>

        <label class="of-label" style="margin-top:14px">正文提取标签</label><textarea class="of-textarea" id="of-c-ex" rows="2">${m.extractTags||""}</textarea>
        <div class="of-hint">只把「开始|结束」之间的正文发给这张表，一对写一行。留空 = 全部正文。例：正文被 <code>&lt;content&gt;…&lt;/content&gt;</code> 包着，就填 <code>&lt;content&gt;|&lt;/content&gt;</code>（会自动取最后一对）。</div>

        <label class="of-label" style="margin-top:14px">正文排除标签</label><textarea class="of-textarea" id="of-c-exc" rows="2">${m.excludeTags||""}</textarea>
        <div class="of-hint">把「开始|结束」之间的内容从正文里删掉再发（如思考过程、OOC）。</div>

        <button class="of-btn" id="of-c-save" style="margin-top:14px">保存</button>
      </div>`,u.querySelector("#of-c-save").addEventListener("click",()=>{Gn(r,{enabled:u.querySelector("#of-c-enabled").checked,group:u.querySelector("#of-c-group").value.trim(),contextRounds:parseInt(u.querySelector("#of-c-rounds").value,10),updateFrequency:parseInt(u.querySelector("#of-c-freq").value,10),skipFloors:parseInt(u.querySelector("#of-c-skip").value,10),sendLatestRows:parseInt(u.querySelector("#of-c-latest").value,10),sendRowsTemplate:u.querySelector("#of-c-tpl").value,extractTags:u.querySelector("#of-c-ex").value,excludeTags:u.querySelector("#of-c-exc").value}),toastr?.success?.("已保存"),i()})}}a.addEventListener("click",d=>{let u=d.target.closest("[data-key]");if(u){r=u.getAttribute("data-key"),s="meta",i(),l();return}if(d.target.id==="of-cfg-import"){if(!confirm("导入样例模板会清空当前所有表数据，继续？"))return;_e(JSON.parse(Tt)),A(),toastr?.success?.("已导入样例模板")}}),o.addEventListener("click",d=>{let u=d.target.closest("[data-tab]");if(u){s=u.getAttribute("data-tab"),l();return}if(d.target.id==="of-cfg-del"){if(!confirm("删除整张表？数据一并清除。"))return;Yn(r),A()}}),i(),l()}function Mr(t){let e=j(),n=e.fillApi,r=e.dialogueApi,s=e.globalDefaults;t.innerHTML=`<div style="padding:16px;max-width:680px">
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
  </div>`;let a=t.querySelector("#of-u-toggle");a.checked=e.floatingToggleEnabled,a.addEventListener("change",()=>{Cn(a.checked),toastr?.info?.(a.checked?"已显示悬浮按钮":"已隐藏悬浮按钮（可在酒馆扩展设置里恢复）")});let o=t.querySelector("#of-a-mode");o.addEventListener("change",()=>{t.querySelector("#of-a-custom").style.display=o.value==="custom"?"":"none"}),t.querySelector("#of-a-save").addEventListener("click",()=>{let u=o.value==="tavern"?"tavern":"custom";u==="custom"?$e({fillApi:{...n,mode:u,proxyPreset:t.querySelector("#of-a-proxy").value,apiUrl:t.querySelector("#of-a-url").value,apiKey:t.querySelector("#of-a-key").value,model:t.querySelector("#of-a-model").value,temperature:parseFloat(t.querySelector("#of-a-temp").value)||.6,maxTokens:parseInt(t.querySelector("#of-a-max").value,10)||2048,source:t.querySelector("#of-a-src").value||"openai"}}):$e({fillApi:{...n,mode:u}}),toastr?.success?.(u==="tavern"?"填表已切换为跟随酒馆当前 API":"已保存发送 API 配置（自定义）")});let i=t.querySelector("#of-d-mode");i.addEventListener("change",()=>{t.querySelector("#of-d-custom").style.display=i.value==="custom"?"":"none"}),t.querySelector("#of-d-save").addEventListener("click",()=>{let u=i.value==="custom"?"custom":"tavern";u==="custom"?zt({mode:u,proxyPreset:t.querySelector("#of-d-proxy").value,apiUrl:t.querySelector("#of-d-url").value,apiKey:t.querySelector("#of-d-key").value,model:t.querySelector("#of-d-model").value,temperature:parseFloat(t.querySelector("#of-d-temp").value)||.7,maxTokens:parseInt(t.querySelector("#of-d-max").value,10)||2048,source:t.querySelector("#of-d-src").value||"openai"}):zt({mode:u}),Se(),toastr?.success?.(u==="custom"?"已保存引导对话 API（自定义）":"引导对话已切换为跟随酒馆当前 API")}),t.querySelector("#of-g-save").addEventListener("click",()=>{$e({globalDefaults:{...s,contextRounds:parseInt(t.querySelector("#of-g-rounds").value,10)||3,updateFrequency:parseInt(t.querySelector("#of-g-freq").value,10)||1,skipFloors:parseInt(t.querySelector("#of-g-skip").value,10)||0,extractTags:t.querySelector("#of-g-ex").value,excludeTags:t.querySelector("#of-g-exc").value}}),toastr?.success?.("已保存全局默认")});let l=t.querySelector("#of-s-auto"),c=t.querySelector("#of-s-retry"),d=()=>{R("autoFillEnabled",l.checked),R("maxRetries",parseInt(c.value,10)||0),l.checked?yt():vt(),toastr?.success?.("已保存（自动填表"+(l.checked?"已开启":"已关闭")+"）")};l.addEventListener("change",d),c.addEventListener("change",d)}function Lr(t){let e=Z(),n=e.promptTemplate.segments.map(i=>({...i})),r=e.promptTemplate.instructions;t.innerHTML=`<div style="padding:16px">
    <div style="display:flex;align-items:center;margin-bottom:12px"><div class="of-h2">提示词模板</div><button class="of-btn of-btn-ghost of-btn-sm" id="of-pt-reset" style="margin-left:auto">恢复默认</button></div>
    <div class="of-hint" style="margin-bottom:12px">每次填表发给 AI 的完整提示词，由下面这些「段」按顺序拼成。每段里的占位符会被替换成实际内容；<b>ON/OFF</b> 控制这段发不发，↑↓ 调整顺序，可以随意添加、删除段。</div>

    <div class="of-card" style="margin-bottom:12px">
      <div class="of-h2" style="font-size:13px">可用占位符</div>
      <table class="of-table"><tbody>
        ${_n.map(i=>`<tr><td style="width:190px"><code style="color:#a6e3a1">${i.name}</code></td><td style="color:#cdd6f4">${i.desc}</td></tr>`).join("")}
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
    `).join("")}a();function o(){r=t.querySelector("#of-pt-instr").value,Jn({segments:n.map(i=>({...i})),instructions:r}),toastr?.success?.("已保存")}s.addEventListener("click",i=>{let l=i.target,c=l.closest("[data-up]"),d=l.closest("[data-down]"),u=l.closest("[data-toggle]"),m=l.closest("[data-delseg]");if(c){let g=parseInt(c.getAttribute("data-up"),10);g>0&&([n[g-1],n[g]]=[n[g],n[g-1]],o(),a())}if(d){let g=parseInt(d.getAttribute("data-down"),10);g<n.length-1&&([n[g+1],n[g]]=[n[g],n[g+1]],o(),a())}if(u){let g=parseInt(u.getAttribute("data-toggle"),10);n[g].enabled=!n[g].enabled,o(),a()}if(m){let g=parseInt(m.getAttribute("data-delseg"),10),x=n[g]?.note||n[g]?.role||"这一段";if(!confirm(`删除「${x}」？`))return;n.splice(g,1),o(),a()}}),s.addEventListener("change",i=>{let l=i.target,c=l.closest("[data-role]"),d=l.closest("[data-note]");c&&(n[parseInt(c.getAttribute("data-role"),10)].role=c.value,o()),d&&(n[parseInt(d.getAttribute("data-note"),10)].note=d.value,o())}),s.querySelectorAll("[data-content]").forEach(i=>{i.addEventListener("blur",()=>{let l=parseInt(i.getAttribute("data-content"),10);n[l].content=i.value,o()})}),t.querySelector("#of-pt-instr").addEventListener("blur",o),t.querySelector("#of-pt-add").addEventListener("click",()=>{n.push({role:"system",content:"",enabled:!0,note:""}),o(),a(),s.lastElementChild?.scrollIntoView({behavior:"smooth",block:"center"})}),t.querySelector("#of-pt-reset").addEventListener("click",()=>{if(!confirm("恢复默认提示词模板？当前自定义（含添加/删除的段）将丢失。"))return;Qn(),toastr?.info?.("已恢复默认");let i=Z();n.splice(0,n.length,...i.promptTemplate.segments.map(l=>({...l}))),r=i.promptTemplate.instructions,t.querySelector("#of-pt-instr").value=r,a()})}function Cr(t){t.innerHTML=`<div style="padding:24px;color:#6c7086;font-size:13px">
    <div class="of-h2">空页面</div>
    <p>这是一个预留插槽。要在此处加功能：</p>
    <ol style="margin-left:20px;margin-top:8px">
      <li>在 <code>ui/pages/</code> 下新增一个 <code>.ts</code>，导出 <code>renderXxxPage(el)</code></li>
      <li>在 <code>ui/app.ts</code> 的 <code>PAGES</code> 数组里加一条</li>
    </ol>
  </div>`}var sn=[{name:"start",label:"开局",icon:"🎬",order:5,render:Er},{name:"chat",label:"AI 对话",icon:"💬",order:10,render:Rr},{name:"tables",label:"表格数据",icon:"📋",order:20,render:Ar},{name:"sheetconf",label:"表结构/配置",icon:"⚙️",order:30,render:Ir},{name:"settings",label:"设置",icon:"🔌",order:40,render:Mr},{name:"prompt",label:"提示词模板",icon:"📝",order:50,render:Lr},{name:"blank",label:"预留",icon:"➕",order:90,render:Cr}],an="start",K=null,Rt=null,Et=!1;function $r(){let t=K?._ofDispose;if(typeof t=="function")try{t()}catch(e){console.warn("[开局框架面板] 页面清理失败",e)}}function Pr(t){t.className="of-panel",t.innerHTML=`
    <nav class="of-nav" id="of-nav"></nav>
    <button class="of-collapse" id="of-collapse">◀</button>
    <div class="of-content" id="of-page"></div>
  `;let e=t.querySelector("#of-nav");K=t.querySelector("#of-page"),Rt=e;let n=t.querySelector("#of-collapse");function r(){Rt&&(Rt.innerHTML=sn.map(s=>`<button class="of-nav-btn${s.name===an?" active":""}" data-page="${s.name}">${s.icon} ${s.label}</button>`).join(""))}e.addEventListener("click",s=>{let a=s.target.closest("[data-page]");a&&kt(a.getAttribute("data-page"))}),n.addEventListener("click",()=>{Et=!Et,e.style.display=Et?"none":"",n.textContent=Et?"▶":"◀"}),r(),kt("start")}function kt(t){let e=sn.find(n=>n.name===t);if(!(!e||!K)){an=t,Rt?.querySelectorAll(".of-nav-btn").forEach(n=>{n.classList.toggle("active",n.getAttribute("data-page")===t)}),$r(),K.innerHTML="";try{e.render(K)}catch(n){K.innerHTML=`<div style="padding:16px;color:#f38ba8">页面渲染失败: ${n.message}</div>`,console.error(`[开局框架面板] 页面 ${t} 渲染失败`,n)}}}function A(){if(!K)return;$r(),K.innerHTML="";let t=sn.find(e=>e.name===an);if(t)try{t.render(K)}catch(e){console.error(e)}}var Mt="__OPENING_FRAMEWORK_INSTANCE__",Or="1.4.0",At=!1,It=!1,Dr=new ct;async function Sa(){Hn()||(console.error("[开局框架] TavernHelper API 不可用（需先安装并启用酒馆助手/TavernHelper），变量与生成功能将不可用"),toastr?.error?.("开局框架：TavernHelper 不可用，请确认已启用酒馆助手插件"));let e=Rn().querySelector("#of-content");Pr(e),Mn({onToggle:()=>{Be()&&A()}}),On(),Dr.addDisposer(gt(mt.CHAT_CHANGED,()=>{ar()}).stop),Z().autoFillEnabled&&yt();let r=window[Mt];r&&(r.status="ready"),console.info(`[开局框架] v${Or} 初始化完成（点 🎬 悬浮按钮或 /opening 打开窗口）`)}function Ta(){At||It||(At=!0,Sa().catch(t=>{console.error("[开局框架] 初始化失败：",t),At=!1,toastr?.error?.("开局框架初始化失败："+t.message)}))}function ka(){It||(It=!0,Dn(),vt(),Dr.dispose(),An(),$n(),delete window[Mt],It=!1,At=!1)}(function(){let e=window;if(e[Mt]){console.warn("[开局框架] 已存在活跃实例，跳过重复初始化");return}e[Mt]={version:Or,source:"extension",status:"initializing",destroy:ka};let n=()=>{try{Ta()}catch(r){console.error("[开局框架] 启动异常：",r)}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",n,{once:!0}):setTimeout(n,100)})();
