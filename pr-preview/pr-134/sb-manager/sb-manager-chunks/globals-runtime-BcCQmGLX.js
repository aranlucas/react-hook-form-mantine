import { a as __toESM, n as __esmMin } from "./globals-runtime-XrdeG17s.js";
import { At as from, Bt as MS, Ct as next, Dt as token, Et as slice, Ft as replace, Ht as WEBKIT, It as strlen, Lt as DECLARATION, Mt as indexof, Ot as charat, Pt as match, Rt as KEYFRAMES, Tt as position, Vt as RULESET, W as init_useOverlayTriggerState, Wt as require_jsx_runtime, Yt as require_react, bt as dealloc, dt as middleware, ft as rulesheet, gt as compile, ht as stringify, jt as hash, kt as combine, lt as init_stylis, mt as serialize, vt as alloc, wt as peek, xt as delimit, yt as copy, zt as MOZ } from "./globals-runtime-W3uGV07Z.js";
import { C as init_ariaHideOutside, v as init_LiveAnnouncer } from "./globals-runtime-BegBkYtZ.js";
import { r as require_react_dom } from "./globals-runtime-CAPW-dZw.js";
import { V as require_hoist_non_react_statics_cjs } from "./globals-runtime-u9sqSbwn.js";
//#region ../../node_modules/@babel/runtime/helpers/esm/extends.js
function _extends$1() {
	return _extends$1 = Object.assign ? Object.assign.bind() : function(n) {
		for (var e = 1; e < arguments.length; e++) {
			var t = arguments[e];
			for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
		}
		return n;
	}, _extends$1.apply(null, arguments);
}
var init_extends = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@emotion/sheet/dist/emotion-sheet.esm.js
function sheetForTag(tag) {
	if (tag.sheet) return tag.sheet;
	/* istanbul ignore next */
	for (var i = 0; i < document.styleSheets.length; i++) if (document.styleSheets[i].ownerNode === tag) return document.styleSheets[i];
}
function createStyleElement(options) {
	var tag = document.createElement("style");
	tag.setAttribute("data-emotion", options.key);
	if (options.nonce !== void 0) tag.setAttribute("nonce", options.nonce);
	tag.appendChild(document.createTextNode(""));
	tag.setAttribute("data-s", "");
	return tag;
}
var StyleSheet;
var init_emotion_sheet_esm = __esmMin((() => {
	StyleSheet = /*#__PURE__*/ function() {
		function StyleSheet(options) {
			var _this = this;
			this._insertTag = function(tag) {
				var before;
				if (_this.tags.length === 0) if (_this.insertionPoint) before = _this.insertionPoint.nextSibling;
				else if (_this.prepend) before = _this.container.firstChild;
				else before = _this.before;
				else before = _this.tags[_this.tags.length - 1].nextSibling;
				_this.container.insertBefore(tag, before);
				_this.tags.push(tag);
			};
			this.isSpeedy = options.speedy === void 0 ? true : options.speedy;
			this.tags = [];
			this.ctr = 0;
			this.nonce = options.nonce;
			this.key = options.key;
			this.container = options.container;
			this.prepend = options.prepend;
			this.insertionPoint = options.insertionPoint;
			this.before = null;
		}
		var _proto = StyleSheet.prototype;
		_proto.hydrate = function hydrate(nodes) {
			nodes.forEach(this._insertTag);
		};
		_proto.insert = function insert(rule) {
			if (this.ctr % (this.isSpeedy ? 65e3 : 1) === 0) this._insertTag(createStyleElement(this));
			var tag = this.tags[this.tags.length - 1];
			if (this.isSpeedy) {
				var sheet = sheetForTag(tag);
				try {
					sheet.insertRule(rule, sheet.cssRules.length);
				} catch (e) {}
			} else tag.appendChild(document.createTextNode(rule));
			this.ctr++;
		};
		_proto.flush = function flush() {
			this.tags.forEach(function(tag) {
				var _tag$parentNode;
				return (_tag$parentNode = tag.parentNode) == null ? void 0 : _tag$parentNode.removeChild(tag);
			});
			this.tags = [];
			this.ctr = 0;
		};
		return StyleSheet;
	}();
}));
//#endregion
//#region ../../node_modules/@emotion/weak-memoize/dist/emotion-weak-memoize.esm.js
var weakMemoize;
var init_emotion_weak_memoize_esm = __esmMin((() => {
	weakMemoize = function weakMemoize(func) {
		var cache = /* @__PURE__ */ new WeakMap();
		return function(arg) {
			if (cache.has(arg)) return cache.get(arg);
			var ret = func(arg);
			cache.set(arg, ret);
			return ret;
		};
	};
}));
//#endregion
//#region ../../node_modules/@emotion/memoize/dist/emotion-memoize.esm.js
function memoize(fn) {
	var cache = Object.create(null);
	return function(arg) {
		if (cache[arg] === void 0) cache[arg] = fn(arg);
		return cache[arg];
	};
}
var init_emotion_memoize_esm = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@emotion/cache/dist/emotion-cache.browser.esm.js
function prefix(value, length) {
	switch (hash(value, length)) {
		case 5103: return WEBKIT + "print-" + value + value;
		case 5737:
		case 4201:
		case 3177:
		case 3433:
		case 1641:
		case 4457:
		case 2921:
		case 5572:
		case 6356:
		case 5844:
		case 3191:
		case 6645:
		case 3005:
		case 6391:
		case 5879:
		case 5623:
		case 6135:
		case 4599:
		case 4855:
		case 4215:
		case 6389:
		case 5109:
		case 5365:
		case 5621:
		case 3829: return WEBKIT + value + value;
		case 5349:
		case 4246:
		case 4810:
		case 6968:
		case 2756: return WEBKIT + value + MOZ + value + MS + value + value;
		case 6828:
		case 4268: return WEBKIT + value + MS + value + value;
		case 6165: return WEBKIT + value + MS + "flex-" + value + value;
		case 5187: return WEBKIT + value + replace(value, /(\w+).+(:[^]+)/, WEBKIT + "box-$1$2" + MS + "flex-$1$2") + value;
		case 5443: return WEBKIT + value + MS + "flex-item-" + replace(value, /flex-|-self/, "") + value;
		case 4675: return WEBKIT + value + MS + "flex-line-pack" + replace(value, /align-content|flex-|-self/, "") + value;
		case 5548: return WEBKIT + value + MS + replace(value, "shrink", "negative") + value;
		case 5292: return WEBKIT + value + MS + replace(value, "basis", "preferred-size") + value;
		case 6060: return WEBKIT + "box-" + replace(value, "-grow", "") + WEBKIT + value + MS + replace(value, "grow", "positive") + value;
		case 4554: return WEBKIT + replace(value, /([^-])(transform)/g, "$1" + WEBKIT + "$2") + value;
		case 6187: return replace(replace(replace(value, /(zoom-|grab)/, WEBKIT + "$1"), /(image-set)/, WEBKIT + "$1"), value, "") + value;
		case 5495:
		case 3959: return replace(value, /(image-set\([^]*)/, WEBKIT + "$1$`$1");
		case 4968: return replace(replace(value, /(.+:)(flex-)?(.*)/, WEBKIT + "box-pack:$3" + MS + "flex-pack:$3"), /s.+-b[^;]+/, "justify") + WEBKIT + value + value;
		case 4095:
		case 3583:
		case 4068:
		case 2532: return replace(value, /(.+)-inline(.+)/, WEBKIT + "$1$2") + value;
		case 8116:
		case 7059:
		case 5753:
		case 5535:
		case 5445:
		case 5701:
		case 4933:
		case 4677:
		case 5533:
		case 5789:
		case 5021:
		case 4765:
			if (strlen(value) - 1 - length > 6) switch (charat(value, length + 1)) {
				case 109: if (charat(value, length + 4) !== 45) break;
				case 102: return replace(value, /(.+:)(.+)-([^]+)/, "$1" + WEBKIT + "$2-$3$1" + MOZ + (charat(value, length + 3) == 108 ? "$3" : "$2-$3")) + value;
				case 115: return ~indexof(value, "stretch") ? prefix(replace(value, "stretch", "fill-available"), length) + value : value;
			}
			break;
		case 4949: if (charat(value, length + 1) !== 115) break;
		case 6444:
			switch (charat(value, strlen(value) - 3 - (~indexof(value, "!important") && 10))) {
				case 107: return replace(value, ":", ":" + WEBKIT) + value;
				case 101: return replace(value, /(.+:)([^;!]+)(;|!.+)?/, "$1" + WEBKIT + (charat(value, 14) === 45 ? "inline-" : "") + "box$3$1" + WEBKIT + "$2$3$1" + MS + "$2box$3") + value;
			}
			break;
		case 5936:
			switch (charat(value, length + 11)) {
				case 114: return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, "tb") + value;
				case 108: return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, "tb-rl") + value;
				case 45: return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, "lr") + value;
			}
			return WEBKIT + value + MS + value + value;
	}
	return value;
}
var identifierWithPointTracking, toRules, getRules, fixedElements, compat, removeLabel, defaultStylisPlugins, createCache;
var init_emotion_cache_browser_esm = __esmMin((() => {
	init_emotion_sheet_esm();
	init_stylis();
	identifierWithPointTracking = function identifierWithPointTracking(begin, points, index) {
		var previous = 0;
		var character = 0;
		while (true) {
			previous = character;
			character = peek();
			if (previous === 38 && character === 12) points[index] = 1;
			if (token(character)) break;
			next();
		}
		return slice(begin, position);
	};
	toRules = function toRules(parsed, points) {
		var index = -1;
		var character = 44;
		do
			switch (token(character)) {
				case 0:
					if (character === 38 && peek() === 12) points[index] = 1;
					parsed[index] += identifierWithPointTracking(position - 1, points, index);
					break;
				case 2:
					parsed[index] += delimit(character);
					break;
				case 4: if (character === 44) {
					parsed[++index] = peek() === 58 ? "&\f" : "";
					points[index] = parsed[index].length;
					break;
				}
				default: parsed[index] += from(character);
			}
		while (character = next());
		return parsed;
	};
	getRules = function getRules(value, points) {
		return dealloc(toRules(alloc(value), points));
	};
	fixedElements = /* #__PURE__ */ new WeakMap();
	compat = function compat(element) {
		if (element.type !== "rule" || !element.parent || element.length < 1) return;
		var value = element.value;
		var parent = element.parent;
		var isImplicitRule = element.column === parent.column && element.line === parent.line;
		while (parent.type !== "rule") {
			parent = parent.parent;
			if (!parent) return;
		}
		if (element.props.length === 1 && value.charCodeAt(0) !== 58 && !fixedElements.get(parent)) return;
		if (isImplicitRule) return;
		fixedElements.set(element, true);
		var points = [];
		var rules = getRules(value, points);
		var parentRules = parent.props;
		for (var i = 0, k = 0; i < rules.length; i++) for (var j = 0; j < parentRules.length; j++, k++) element.props[k] = points[i] ? rules[i].replace(/&\f/g, parentRules[j]) : parentRules[j] + " " + rules[i];
	};
	removeLabel = function removeLabel(element) {
		if (element.type === "decl") {
			var value = element.value;
			if (value.charCodeAt(0) === 108 && value.charCodeAt(2) === 98) {
				element["return"] = "";
				element.value = "";
			}
		}
	};
	defaultStylisPlugins = [function prefixer(element, index, children, callback) {
		if (element.length > -1) {
			if (!element["return"]) switch (element.type) {
				case DECLARATION:
					element["return"] = prefix(element.value, element.length);
					break;
				case KEYFRAMES: return serialize([copy(element, { value: replace(element.value, "@", "@" + WEBKIT) })], callback);
				case RULESET: if (element.length) return combine(element.props, function(value) {
					switch (match(value, /(::plac\w+|:read-\w+)/)) {
						case ":read-only":
						case ":read-write": return serialize([copy(element, { props: [replace(value, /:(read-\w+)/, ":" + MOZ + "$1")] })], callback);
						case "::placeholder": return serialize([
							copy(element, { props: [replace(value, /:(plac\w+)/, ":" + WEBKIT + "input-$1")] }),
							copy(element, { props: [replace(value, /:(plac\w+)/, ":" + MOZ + "$1")] }),
							copy(element, { props: [replace(value, /:(plac\w+)/, MS + "input-$1")] })
						], callback);
					}
					return "";
				});
			}
		}
	}];
	createCache = function createCache(options) {
		var key = options.key;
		if (key === "css") {
			var ssrStyles = document.querySelectorAll("style[data-emotion]:not([data-s])");
			Array.prototype.forEach.call(ssrStyles, function(node) {
				if (node.getAttribute("data-emotion").indexOf(" ") === -1) return;
				document.head.appendChild(node);
				node.setAttribute("data-s", "");
			});
		}
		var stylisPlugins = options.stylisPlugins || defaultStylisPlugins;
		var inserted = {};
		var container;
		var nodesToHydrate = [];
		container = options.container || document.head;
		Array.prototype.forEach.call(document.querySelectorAll("style[data-emotion^=\"" + key + " \"]"), function(node) {
			var attrib = node.getAttribute("data-emotion").split(" ");
			for (var i = 1; i < attrib.length; i++) inserted[attrib[i]] = true;
			nodesToHydrate.push(node);
		});
		var _insert;
		var omnipresentPlugins = [compat, removeLabel];
		var currentSheet;
		var finalizingPlugins = [stringify, rulesheet(function(rule) {
			currentSheet.insert(rule);
		})];
		var serializer = middleware(omnipresentPlugins.concat(stylisPlugins, finalizingPlugins));
		var stylis = function stylis(styles) {
			return serialize(compile(styles), serializer);
		};
		_insert = function insert(selector, serialized, sheet, shouldCache) {
			currentSheet = sheet;
			stylis(selector ? selector + "{" + serialized.styles + "}" : serialized.styles);
			if (shouldCache) cache.inserted[serialized.name] = true;
		};
		var cache = {
			key,
			sheet: new StyleSheet({
				key,
				container,
				nonce: options.nonce,
				speedy: options.speedy,
				prepend: options.prepend,
				insertionPoint: options.insertionPoint
			}),
			nonce: options.nonce,
			inserted,
			registered: {},
			insert: _insert
		};
		cache.sheet.hydrate(nodesToHydrate);
		return cache;
	};
}));
//#endregion
//#region ../../node_modules/@emotion/react/_isolated-hnrs/dist/emotion-react-_isolated-hnrs.browser.esm.js
var import_hoist_non_react_statics_cjs$1, hoistNonReactStatics;
var init_emotion_react__isolated_hnrs_browser_esm = __esmMin((() => {
	import_hoist_non_react_statics_cjs$1 = /* @__PURE__ */ __toESM(require_hoist_non_react_statics_cjs());
	hoistNonReactStatics = (function(targetComponent, sourceComponent) {
		return (0, import_hoist_non_react_statics_cjs$1.default)(targetComponent, sourceComponent);
	});
}));
//#endregion
//#region ../../node_modules/@emotion/utils/dist/emotion-utils.browser.esm.js
function getRegisteredStyles(registered, registeredStyles, classNames) {
	var rawClassName = "";
	classNames.split(" ").forEach(function(className) {
		if (registered[className] !== void 0) registeredStyles.push(registered[className] + ";");
		else if (className) rawClassName += className + " ";
	});
	return rawClassName;
}
var registerStyles, insertStyles;
var init_emotion_utils_browser_esm = __esmMin((() => {
	registerStyles = function registerStyles(cache, serialized, isStringTag) {
		var className = cache.key + "-" + serialized.name;
		if ((isStringTag === false || false) && cache.registered[className] === void 0) cache.registered[className] = serialized.styles;
	};
	insertStyles = function insertStyles(cache, serialized, isStringTag) {
		registerStyles(cache, serialized, isStringTag);
		var className = cache.key + "-" + serialized.name;
		if (cache.inserted[serialized.name] === void 0) {
			var current = serialized;
			do {
				cache.insert(serialized === current ? "." + className : "", current, cache.sheet, true);
				current = current.next;
			} while (current !== void 0);
		}
	};
}));
//#endregion
//#region ../../node_modules/@emotion/hash/dist/emotion-hash.esm.js
function murmur2(str) {
	var h = 0;
	var k, i = 0, len = str.length;
	for (; len >= 4; ++i, len -= 4) {
		k = str.charCodeAt(i) & 255 | (str.charCodeAt(++i) & 255) << 8 | (str.charCodeAt(++i) & 255) << 16 | (str.charCodeAt(++i) & 255) << 24;
		k = (k & 65535) * 1540483477 + ((k >>> 16) * 59797 << 16);
		k ^= k >>> 24;
		h = (k & 65535) * 1540483477 + ((k >>> 16) * 59797 << 16) ^ (h & 65535) * 1540483477 + ((h >>> 16) * 59797 << 16);
	}
	switch (len) {
		case 3: h ^= (str.charCodeAt(i + 2) & 255) << 16;
		case 2: h ^= (str.charCodeAt(i + 1) & 255) << 8;
		case 1:
			h ^= str.charCodeAt(i) & 255;
			h = (h & 65535) * 1540483477 + ((h >>> 16) * 59797 << 16);
	}
	h ^= h >>> 13;
	h = (h & 65535) * 1540483477 + ((h >>> 16) * 59797 << 16);
	return ((h ^ h >>> 15) >>> 0).toString(36);
}
var init_emotion_hash_esm = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@emotion/unitless/dist/emotion-unitless.esm.js
var unitlessKeys;
var init_emotion_unitless_esm = __esmMin((() => {
	unitlessKeys = {
		animationIterationCount: 1,
		aspectRatio: 1,
		borderImageOutset: 1,
		borderImageSlice: 1,
		borderImageWidth: 1,
		boxFlex: 1,
		boxFlexGroup: 1,
		boxOrdinalGroup: 1,
		columnCount: 1,
		columns: 1,
		flex: 1,
		flexGrow: 1,
		flexPositive: 1,
		flexShrink: 1,
		flexNegative: 1,
		flexOrder: 1,
		gridRow: 1,
		gridRowEnd: 1,
		gridRowSpan: 1,
		gridRowStart: 1,
		gridColumn: 1,
		gridColumnEnd: 1,
		gridColumnSpan: 1,
		gridColumnStart: 1,
		msGridRow: 1,
		msGridRowSpan: 1,
		msGridColumn: 1,
		msGridColumnSpan: 1,
		fontWeight: 1,
		lineHeight: 1,
		opacity: 1,
		order: 1,
		orphans: 1,
		scale: 1,
		tabSize: 1,
		widows: 1,
		zIndex: 1,
		zoom: 1,
		WebkitLineClamp: 1,
		fillOpacity: 1,
		floodOpacity: 1,
		stopOpacity: 1,
		strokeDasharray: 1,
		strokeDashoffset: 1,
		strokeMiterlimit: 1,
		strokeOpacity: 1,
		strokeWidth: 1
	};
}));
//#endregion
//#region ../../node_modules/@emotion/serialize/dist/emotion-serialize.esm.js
function handleInterpolation(mergedProps, registered, interpolation) {
	if (interpolation == null) return "";
	var componentSelector = interpolation;
	if (componentSelector.__emotion_styles !== void 0) return componentSelector;
	switch (typeof interpolation) {
		case "boolean": return "";
		case "object":
			var keyframes = interpolation;
			if (keyframes.anim === 1) {
				cursor = {
					name: keyframes.name,
					styles: keyframes.styles,
					next: cursor
				};
				return keyframes.name;
			}
			var serializedStyles = interpolation;
			if (serializedStyles.styles !== void 0) {
				var next = serializedStyles.next;
				if (next !== void 0) while (next !== void 0) {
					cursor = {
						name: next.name,
						styles: next.styles,
						next: cursor
					};
					next = next.next;
				}
				return serializedStyles.styles + ";";
			}
			return createStringFromObject(mergedProps, registered, interpolation);
		case "function":
			if (mergedProps !== void 0) {
				var previousCursor = cursor;
				var result = interpolation(mergedProps);
				cursor = previousCursor;
				return handleInterpolation(mergedProps, registered, result);
			}
			break;
	}
	var asString = interpolation;
	if (registered == null) return asString;
	var cached = registered[asString];
	return cached !== void 0 ? cached : asString;
}
function createStringFromObject(mergedProps, registered, obj) {
	var string = "";
	if (Array.isArray(obj)) for (var i = 0; i < obj.length; i++) string += handleInterpolation(mergedProps, registered, obj[i]) + ";";
	else for (var key in obj) {
		var value = obj[key];
		if (typeof value !== "object") {
			var asString = value;
			if (registered != null && registered[asString] !== void 0) string += key + "{" + registered[asString] + "}";
			else if (isProcessableValue(asString)) string += processStyleName(key) + ":" + processStyleValue(key, asString) + ";";
		} else {
			if (key === "NO_COMPONENT_SELECTOR" && isDevelopment$2) throw new Error(noComponentSelectorMessage);
			if (Array.isArray(value) && typeof value[0] === "string" && (registered == null || registered[value[0]] === void 0)) {
				for (var _i = 0; _i < value.length; _i++) if (isProcessableValue(value[_i])) string += processStyleName(key) + ":" + processStyleValue(key, value[_i]) + ";";
			} else {
				var interpolated = handleInterpolation(mergedProps, registered, value);
				switch (key) {
					case "animation":
					case "animationName":
						string += processStyleName(key) + ":" + interpolated + ";";
						break;
					default: string += key + "{" + interpolated + "}";
				}
			}
		}
	}
	return string;
}
function serializeStyles(args, registered, mergedProps) {
	if (args.length === 1 && typeof args[0] === "object" && args[0] !== null && args[0].styles !== void 0) return args[0];
	var stringMode = true;
	var styles = "";
	cursor = void 0;
	var strings = args[0];
	if (strings == null || strings.raw === void 0) {
		stringMode = false;
		styles += handleInterpolation(mergedProps, registered, strings);
	} else styles += strings[0];
	for (var i = 1; i < args.length; i++) {
		styles += handleInterpolation(mergedProps, registered, args[i]);
		if (stringMode) styles += strings[i];
	}
	labelPattern.lastIndex = 0;
	var identifierName = "";
	var match;
	while ((match = labelPattern.exec(styles)) !== null) identifierName += "-" + match[1];
	return {
		name: murmur2(styles) + identifierName,
		styles,
		next: cursor
	};
}
var isDevelopment$2, hyphenateRegex, animationRegex, isCustomProperty, isProcessableValue, processStyleName, processStyleValue, noComponentSelectorMessage, labelPattern, cursor;
var init_emotion_serialize_esm = __esmMin((() => {
	init_emotion_hash_esm();
	init_emotion_unitless_esm();
	init_emotion_memoize_esm();
	isDevelopment$2 = false;
	hyphenateRegex = /[A-Z]|^ms/g;
	animationRegex = /_EMO_([^_]+?)_([^]*?)_EMO_/g;
	isCustomProperty = function isCustomProperty(property) {
		return property.charCodeAt(1) === 45;
	};
	isProcessableValue = function isProcessableValue(value) {
		return value != null && typeof value !== "boolean";
	};
	processStyleName = /* #__PURE__ */ memoize(function(styleName) {
		return isCustomProperty(styleName) ? styleName : styleName.replace(hyphenateRegex, "-$&").toLowerCase();
	});
	processStyleValue = function processStyleValue(key, value) {
		switch (key) {
			case "animation":
			case "animationName": if (typeof value === "string") return value.replace(animationRegex, function(match, p1, p2) {
				cursor = {
					name: p1,
					styles: p2,
					next: cursor
				};
				return p1;
			});
		}
		if (unitlessKeys[key] !== 1 && !isCustomProperty(key) && typeof value === "number" && value !== 0) return value + "px";
		return value;
	};
	noComponentSelectorMessage = "Component selectors can only be used in conjunction with @emotion/babel-plugin, the swc Emotion plugin, or another Emotion-aware compiler transform.";
	labelPattern = /label:\s*([^\s;{]+)\s*(;|$)/g;
}));
//#endregion
//#region ../../node_modules/@emotion/use-insertion-effect-with-fallbacks/dist/emotion-use-insertion-effect-with-fallbacks.browser.esm.js
var import_react$18, syncFallback, useInsertionEffect, useInsertionEffectAlwaysWithSyncFallback, useInsertionEffectWithLayoutFallback;
var init_emotion_use_insertion_effect_with_fallbacks_browser_esm = __esmMin((() => {
	import_react$18 = /* @__PURE__ */ __toESM(require_react());
	syncFallback = function syncFallback(create) {
		return create();
	};
	useInsertionEffect = import_react$18.useInsertionEffect ? import_react$18.useInsertionEffect : false;
	useInsertionEffectAlwaysWithSyncFallback = useInsertionEffect || syncFallback;
	useInsertionEffectWithLayoutFallback = useInsertionEffect || import_react$18.useLayoutEffect;
}));
//#endregion
//#region ../../node_modules/@emotion/react/dist/emotion-element-f0de968e.browser.esm.js
function withTheme(Component) {
	var componentName = Component.displayName || Component.name || "Component";
	var WithTheme = /*#__PURE__*/ import_react$16.forwardRef(function render(props, ref) {
		var theme = import_react$16.useContext(ThemeContext);
		return /*#__PURE__*/ import_react$16.createElement(Component, _extends$1({
			theme,
			ref
		}, props));
	});
	WithTheme.displayName = "WithTheme(" + componentName + ")";
	return hoistNonReactStatics(WithTheme, Component);
}
var import_react$16, import_react$17, EmotionCacheContext, CacheProvider, withEmotionCache, ThemeContext, useTheme, getTheme, createCacheWithTheme, ThemeProvider, hasOwn, typePropName, createEmotionProps, Insertion$2, Emotion$1;
var init_emotion_element_f0de968e_browser_esm = __esmMin((() => {
	import_react$16 = /* @__PURE__ */ __toESM(require_react());
	import_react$17 = /* @__PURE__ */ __toESM(require_react());
	init_emotion_cache_browser_esm();
	init_extends();
	init_emotion_weak_memoize_esm();
	init_emotion_react__isolated_hnrs_browser_esm();
	init_emotion_utils_browser_esm();
	init_emotion_serialize_esm();
	init_emotion_use_insertion_effect_with_fallbacks_browser_esm();
	EmotionCacheContext = /* #__PURE__ */ import_react$16.createContext(typeof HTMLElement !== "undefined" ? /* #__PURE__ */ createCache({ key: "css" }) : null);
	CacheProvider = EmotionCacheContext.Provider;
	withEmotionCache = function withEmotionCache(func) {
		return /*#__PURE__*/ (0, import_react$17.forwardRef)(function(props, ref) {
			return func(props, (0, import_react$17.useContext)(EmotionCacheContext), ref);
		});
	};
	ThemeContext = /* #__PURE__ */ import_react$16.createContext({});
	useTheme = function useTheme() {
		return import_react$16.useContext(ThemeContext);
	};
	getTheme = function getTheme(outerTheme, theme) {
		if (typeof theme === "function") return theme(outerTheme);
		return _extends$1({}, outerTheme, theme);
	};
	createCacheWithTheme = /* #__PURE__ */ weakMemoize(function(outerTheme) {
		return weakMemoize(function(theme) {
			return getTheme(outerTheme, theme);
		});
	});
	ThemeProvider = function ThemeProvider(props) {
		var theme = import_react$16.useContext(ThemeContext);
		if (props.theme !== theme) theme = createCacheWithTheme(theme)(props.theme);
		return /*#__PURE__*/ import_react$16.createElement(ThemeContext.Provider, { value: theme }, props.children);
	};
	hasOwn = {}.hasOwnProperty;
	typePropName = "__EMOTION_TYPE_PLEASE_DO_NOT_USE__";
	createEmotionProps = function createEmotionProps(type, props) {
		var newProps = {};
		for (var _key in props) if (hasOwn.call(props, _key)) newProps[_key] = props[_key];
		newProps[typePropName] = type;
		return newProps;
	};
	Insertion$2 = function Insertion(_ref) {
		var cache = _ref.cache, serialized = _ref.serialized, isStringTag = _ref.isStringTag;
		registerStyles(cache, serialized, isStringTag);
		useInsertionEffectAlwaysWithSyncFallback(function() {
			return insertStyles(cache, serialized, isStringTag);
		});
		return null;
	};
	Emotion$1 = /* @__PURE__ */ withEmotionCache(function(props, cache, ref) {
		var cssProp = props.css;
		if (typeof cssProp === "string" && cache.registered[cssProp] !== void 0) cssProp = cache.registered[cssProp];
		var WrappedComponent = props[typePropName];
		var registeredStyles = [cssProp];
		var className = "";
		if (typeof props.className === "string") className = getRegisteredStyles(cache.registered, registeredStyles, props.className);
		else if (props.className != null) className = props.className + " ";
		var serialized = serializeStyles(registeredStyles, void 0, import_react$16.useContext(ThemeContext));
		className += cache.key + "-" + serialized.name;
		var newProps = {};
		for (var _key2 in props) if (hasOwn.call(props, _key2) && _key2 !== "css" && _key2 !== typePropName && true) newProps[_key2] = props[_key2];
		newProps.className = className;
		if (ref) newProps.ref = ref;
		return /*#__PURE__*/ import_react$16.createElement(import_react$16.Fragment, null, /*#__PURE__*/ import_react$16.createElement(Insertion$2, {
			cache,
			serialized,
			isStringTag: typeof WrappedComponent === "string"
		}), /*#__PURE__*/ import_react$16.createElement(WrappedComponent, newProps));
	});
}));
//#endregion
//#region ../../node_modules/@emotion/react/dist/emotion-react.browser.esm.js
function css() {
	for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
	return serializeStyles(args);
}
function keyframes() {
	var insertable = css.apply(void 0, arguments);
	var name = "animation-" + insertable.name;
	return {
		name,
		styles: "@keyframes " + name + "{" + insertable.styles + "}",
		anim: 1,
		toString: function toString() {
			return "_EMO_" + this.name + "_" + this.styles + "_EMO_";
		}
	};
}
function merge(registered, css, className) {
	var registeredStyles = [];
	var rawClassName = getRegisteredStyles(registered, registeredStyles, className);
	if (registeredStyles.length < 2) return className;
	return rawClassName + css(registeredStyles);
}
var import_react$15, jsx$5, Global, classnames, Insertion$1, ClassNames;
var init_emotion_react_browser_esm = __esmMin((() => {
	init_emotion_element_f0de968e_browser_esm();
	import_react$15 = /* @__PURE__ */ __toESM(require_react());
	init_emotion_utils_browser_esm();
	init_emotion_use_insertion_effect_with_fallbacks_browser_esm();
	init_emotion_serialize_esm();
	require_hoist_non_react_statics_cjs();
	jsx$5 = function jsx(type, props) {
		var args = arguments;
		if (props == null || !hasOwn.call(props, "css")) return import_react$15.createElement.apply(void 0, args);
		var argsLength = args.length;
		var createElementArgArray = new Array(argsLength);
		createElementArgArray[0] = Emotion$1;
		createElementArgArray[1] = createEmotionProps(type, props);
		for (var i = 2; i < argsLength; i++) createElementArgArray[i] = args[i];
		return import_react$15.createElement.apply(null, createElementArgArray);
	};
	(function(_jsx) {
		var JSX;
		JSX || (JSX = _jsx.JSX || (_jsx.JSX = {}));
	})(jsx$5 || (jsx$5 = {}));
	Global = /* #__PURE__ */ withEmotionCache(function(props, cache) {
		var styles = props.styles;
		var serialized = serializeStyles([styles], void 0, import_react$15.useContext(ThemeContext));
		var sheetRef = import_react$15.useRef();
		useInsertionEffectWithLayoutFallback(function() {
			var key = cache.key + "-global";
			var sheet = new cache.sheet.constructor({
				key,
				nonce: cache.sheet.nonce,
				container: cache.sheet.container,
				speedy: cache.sheet.isSpeedy
			});
			var rehydrating = false;
			var node = document.querySelector("style[data-emotion=\"" + key + " " + serialized.name + "\"]");
			if (cache.sheet.tags.length) sheet.before = cache.sheet.tags[0];
			if (node !== null) {
				rehydrating = true;
				node.setAttribute("data-emotion", key);
				sheet.hydrate([node]);
			}
			sheetRef.current = [sheet, rehydrating];
			return function() {
				sheet.flush();
			};
		}, [cache]);
		useInsertionEffectWithLayoutFallback(function() {
			var sheetRefCurrent = sheetRef.current;
			var sheet = sheetRefCurrent[0];
			if (sheetRefCurrent[1]) {
				sheetRefCurrent[1] = false;
				return;
			}
			if (serialized.next !== void 0) insertStyles(cache, serialized.next, true);
			if (sheet.tags.length) {
				sheet.before = sheet.tags[sheet.tags.length - 1].nextElementSibling;
				sheet.flush();
			}
			cache.insert("", serialized, sheet, false);
		}, [cache, serialized.name]);
		return null;
	});
	classnames = function classnames(args) {
		var len = args.length;
		var i = 0;
		var cls = "";
		for (; i < len; i++) {
			var arg = args[i];
			if (arg == null) continue;
			var toAdd = void 0;
			switch (typeof arg) {
				case "boolean": break;
				case "object":
					if (Array.isArray(arg)) toAdd = classnames(arg);
					else {
						toAdd = "";
						for (var k in arg) if (arg[k] && k) {
							toAdd && (toAdd += " ");
							toAdd += k;
						}
					}
					break;
				default: toAdd = arg;
			}
			if (toAdd) {
				cls && (cls += " ");
				cls += toAdd;
			}
		}
		return cls;
	};
	Insertion$1 = function Insertion(_ref) {
		var cache = _ref.cache, serializedArr = _ref.serializedArr;
		useInsertionEffectAlwaysWithSyncFallback(function() {
			for (var i = 0; i < serializedArr.length; i++) insertStyles(cache, serializedArr[i], false);
		});
		return null;
	};
	ClassNames = /* #__PURE__ */ withEmotionCache(function(props, cache) {
		var serializedArr = [];
		var css = function css() {
			for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
			var serialized = serializeStyles(args, cache.registered);
			serializedArr.push(serialized);
			registerStyles(cache, serialized, false);
			return cache.key + "-" + serialized.name;
		};
		var content = {
			css,
			cx: function cx() {
				for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) args[_key2] = arguments[_key2];
				return merge(cache.registered, css, classnames(args));
			},
			theme: import_react$15.useContext(ThemeContext)
		};
		var ele = props.children(content);
		return /*#__PURE__*/ import_react$15.createElement(import_react$15.Fragment, null, /*#__PURE__*/ import_react$15.createElement(Insertion$1, {
			cache,
			serializedArr
		}), ele);
	});
}));
//#endregion
//#region ../../node_modules/@emotion/is-prop-valid/dist/emotion-is-prop-valid.esm.js
var reactPropsRegex, isPropValid;
var init_emotion_is_prop_valid_esm = __esmMin((() => {
	init_emotion_memoize_esm();
	reactPropsRegex = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/;
	isPropValid = /* #__PURE__ */ memoize(function(prop) {
		return reactPropsRegex.test(prop) || prop.charCodeAt(0) === 111 && prop.charCodeAt(1) === 110 && prop.charCodeAt(2) < 91;
	});
}));
//#endregion
//#region ../../node_modules/@emotion/styled/base/dist/emotion-styled-base.browser.esm.js
var import_react$14, isDevelopment, testOmitPropsOnStringTag, testOmitPropsOnComponent, getDefaultShouldForwardProp, composeShouldForwardProps, Insertion, createStyled;
var init_emotion_styled_base_browser_esm = __esmMin((() => {
	init_extends();
	init_emotion_react_browser_esm();
	init_emotion_serialize_esm();
	init_emotion_use_insertion_effect_with_fallbacks_browser_esm();
	init_emotion_utils_browser_esm();
	import_react$14 = /* @__PURE__ */ __toESM(require_react());
	init_emotion_is_prop_valid_esm();
	isDevelopment = false;
	testOmitPropsOnStringTag = isPropValid;
	testOmitPropsOnComponent = function testOmitPropsOnComponent(key) {
		return key !== "theme";
	};
	getDefaultShouldForwardProp = function getDefaultShouldForwardProp(tag) {
		return typeof tag === "string" && tag.charCodeAt(0) > 96 ? testOmitPropsOnStringTag : testOmitPropsOnComponent;
	};
	composeShouldForwardProps = function composeShouldForwardProps(tag, options, isReal) {
		var shouldForwardProp;
		if (options) {
			var optionsShouldForwardProp = options.shouldForwardProp;
			shouldForwardProp = tag.__emotion_forwardProp && optionsShouldForwardProp ? function(propName) {
				return tag.__emotion_forwardProp(propName) && optionsShouldForwardProp(propName);
			} : optionsShouldForwardProp;
		}
		if (typeof shouldForwardProp !== "function" && isReal) shouldForwardProp = tag.__emotion_forwardProp;
		return shouldForwardProp;
	};
	Insertion = function Insertion(_ref) {
		var cache = _ref.cache, serialized = _ref.serialized, isStringTag = _ref.isStringTag;
		registerStyles(cache, serialized, isStringTag);
		useInsertionEffectAlwaysWithSyncFallback(function() {
			return insertStyles(cache, serialized, isStringTag);
		});
		return null;
	};
	createStyled = function createStyled(tag, options) {
		var isReal = tag.__emotion_real === tag;
		var baseTag = isReal && tag.__emotion_base || tag;
		var identifierName;
		var targetClassName;
		if (options !== void 0) {
			identifierName = options.label;
			targetClassName = options.target;
		}
		var shouldForwardProp = composeShouldForwardProps(tag, options, isReal);
		var defaultShouldForwardProp = shouldForwardProp || getDefaultShouldForwardProp(baseTag);
		var shouldUseAs = !defaultShouldForwardProp("as");
		return function() {
			var args = arguments;
			var styles = isReal && tag.__emotion_styles !== void 0 ? tag.__emotion_styles.slice(0) : [];
			if (identifierName !== void 0) styles.push("label:" + identifierName + ";");
			if (args[0] == null || args[0].raw === void 0) styles.push.apply(styles, args);
			else {
				var templateStringsArr = args[0];
				styles.push(templateStringsArr[0]);
				var len = args.length;
				var i = 1;
				for (; i < len; i++) styles.push(args[i], templateStringsArr[i]);
			}
			var Styled = withEmotionCache(function(props, cache, ref) {
				var FinalTag = shouldUseAs && props.as || baseTag;
				var className = "";
				var classInterpolations = [];
				var mergedProps = props;
				if (props.theme == null) {
					mergedProps = {};
					for (var key in props) mergedProps[key] = props[key];
					mergedProps.theme = import_react$14.useContext(ThemeContext);
				}
				if (typeof props.className === "string") className = getRegisteredStyles(cache.registered, classInterpolations, props.className);
				else if (props.className != null) className = props.className + " ";
				var serialized = serializeStyles(styles.concat(classInterpolations), cache.registered, mergedProps);
				className += cache.key + "-" + serialized.name;
				if (targetClassName !== void 0) className += " " + targetClassName;
				var finalShouldForwardProp = shouldUseAs && shouldForwardProp === void 0 ? getDefaultShouldForwardProp(FinalTag) : defaultShouldForwardProp;
				var newProps = {};
				for (var _key in props) {
					if (shouldUseAs && _key === "as") continue;
					if (finalShouldForwardProp(_key)) newProps[_key] = props[_key];
				}
				newProps.className = className;
				if (ref) newProps.ref = ref;
				return /*#__PURE__*/ import_react$14.createElement(import_react$14.Fragment, null, /*#__PURE__*/ import_react$14.createElement(Insertion, {
					cache,
					serialized,
					isStringTag: typeof FinalTag === "string"
				}), /*#__PURE__*/ import_react$14.createElement(FinalTag, newProps));
			});
			Styled.displayName = identifierName !== void 0 ? identifierName : "Styled(" + (typeof baseTag === "string" ? baseTag : baseTag.displayName || baseTag.name || "Component") + ")";
			Styled.defaultProps = tag.defaultProps;
			Styled.__emotion_real = Styled;
			Styled.__emotion_base = baseTag;
			Styled.__emotion_styles = styles;
			Styled.__emotion_forwardProp = shouldForwardProp;
			Object.defineProperty(Styled, "toString", { value: function value() {
				if (targetClassName === void 0 && isDevelopment) return "NO_COMPONENT_SELECTOR";
				return "." + targetClassName;
			} });
			Styled.withComponent = function(nextTag, nextOptions) {
				return createStyled(nextTag, _extends$1({}, options, nextOptions, { shouldForwardProp: composeShouldForwardProps(Styled, nextOptions, true) })).apply(void 0, styles);
			};
			return Styled;
		};
	};
})), tags, styled;
var init_emotion_styled_browser_esm = __esmMin((() => {
	init_emotion_styled_base_browser_esm();
	init_emotion_use_insertion_effect_with_fallbacks_browser_esm();
	require_react();
	tags = [
		"a",
		"abbr",
		"address",
		"area",
		"article",
		"aside",
		"audio",
		"b",
		"base",
		"bdi",
		"bdo",
		"big",
		"blockquote",
		"body",
		"br",
		"button",
		"canvas",
		"caption",
		"cite",
		"code",
		"col",
		"colgroup",
		"data",
		"datalist",
		"dd",
		"del",
		"details",
		"dfn",
		"dialog",
		"div",
		"dl",
		"dt",
		"em",
		"embed",
		"fieldset",
		"figcaption",
		"figure",
		"footer",
		"form",
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6",
		"head",
		"header",
		"hgroup",
		"hr",
		"html",
		"i",
		"iframe",
		"img",
		"input",
		"ins",
		"kbd",
		"keygen",
		"label",
		"legend",
		"li",
		"link",
		"main",
		"map",
		"mark",
		"marquee",
		"menu",
		"menuitem",
		"meta",
		"meter",
		"nav",
		"noscript",
		"object",
		"ol",
		"optgroup",
		"option",
		"output",
		"p",
		"param",
		"picture",
		"pre",
		"progress",
		"q",
		"rp",
		"rt",
		"ruby",
		"s",
		"samp",
		"script",
		"section",
		"select",
		"small",
		"source",
		"span",
		"strong",
		"style",
		"sub",
		"summary",
		"sup",
		"table",
		"tbody",
		"td",
		"textarea",
		"tfoot",
		"th",
		"thead",
		"time",
		"title",
		"tr",
		"track",
		"u",
		"ul",
		"var",
		"video",
		"wbr",
		"circle",
		"clipPath",
		"defs",
		"ellipse",
		"foreignObject",
		"g",
		"image",
		"line",
		"linearGradient",
		"mask",
		"path",
		"pattern",
		"polygon",
		"polyline",
		"radialGradient",
		"rect",
		"stop",
		"svg",
		"text",
		"tspan"
	];
	styled = createStyled.bind(null);
	tags.forEach(function(tagName) {
		styled[tagName] = styled(tagName);
	});
}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/assertThisInitialized.js
function _assertThisInitialized(e) {
	if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
var init_assertThisInitialized = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/setPrototypeOf.js
function _setPrototypeOf(t, e) {
	return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, e) {
		return t.__proto__ = e, t;
	}, _setPrototypeOf(t, e);
}
var init_setPrototypeOf = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/inheritsLoose.js
function _inheritsLoose(t, o) {
	t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o);
}
var init_inheritsLoose = __esmMin((() => {
	init_setPrototypeOf();
}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/getPrototypeOf.js
function _getPrototypeOf(t) {
	return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
		return t.__proto__ || Object.getPrototypeOf(t);
	}, _getPrototypeOf(t);
}
var init_getPrototypeOf = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/isNativeFunction.js
function _isNativeFunction(t) {
	try {
		return -1 !== Function.toString.call(t).indexOf("[native code]");
	} catch (n) {
		return "function" == typeof t;
	}
}
var init_isNativeFunction = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/isNativeReflectConstruct.js
function _isNativeReflectConstruct() {
	try {
		var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
	} catch (t) {}
	return (_isNativeReflectConstruct = function _isNativeReflectConstruct() {
		return !!t;
	})();
}
var init_isNativeReflectConstruct = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/construct.js
function _construct(t, e, r) {
	if (_isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments);
	var o = [null];
	o.push.apply(o, e);
	var p = new (t.bind.apply(t, o))();
	return r && _setPrototypeOf(p, r.prototype), p;
}
var init_construct = __esmMin((() => {
	init_isNativeReflectConstruct();
	init_setPrototypeOf();
}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/wrapNativeSuper.js
function _wrapNativeSuper(t) {
	var r = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
	return _wrapNativeSuper = function _wrapNativeSuper(t) {
		if (null === t || !_isNativeFunction(t)) return t;
		if ("function" != typeof t) throw new TypeError("Super expression must either be null or a function");
		if (void 0 !== r) {
			if (r.has(t)) return r.get(t);
			r.set(t, Wrapper);
		}
		function Wrapper() {
			return _construct(t, arguments, _getPrototypeOf(this).constructor);
		}
		return Wrapper.prototype = Object.create(t.prototype, { constructor: {
			value: Wrapper,
			enumerable: !1,
			writable: !0,
			configurable: !0
		} }), _setPrototypeOf(Wrapper, t);
	}, _wrapNativeSuper(t);
}
var init_wrapNativeSuper = __esmMin((() => {
	init_getPrototypeOf();
	init_setPrototypeOf();
	init_isNativeFunction();
	init_construct();
}));
//#endregion
//#region ../../node_modules/@radix-ui/react-compose-refs/dist/index.mjs
function setRef$1(ref, value) {
	if (typeof ref === "function") return ref(value);
	else if (ref !== null && ref !== void 0) ref.current = value;
}
function composeRefs$1(...refs) {
	return (node) => {
		let hasCleanup = false;
		const cleanups = refs.map((ref) => {
			const cleanup = setRef$1(ref, node);
			if (!hasCleanup && typeof cleanup == "function") hasCleanup = true;
			return cleanup;
		});
		if (hasCleanup) return () => {
			for (let i = 0; i < cleanups.length; i++) {
				const cleanup = cleanups[i];
				if (typeof cleanup == "function") cleanup();
				else setRef$1(refs[i], null);
			}
		};
	};
}
function useComposedRefs$1(...refs) {
	return import_react$12.useCallback(composeRefs$1(...refs), refs);
}
var import_react$12;
var init_dist$13 = __esmMin((() => {
	import_react$12 = /* @__PURE__ */ __toESM(require_react(), 1);
}));
//#endregion
//#region ../../node_modules/@radix-ui/react-slot/dist/index.mjs
// @__NO_SIDE_EFFECTS__
function createSlot(ownerName) {
	const Slot2 = import_react$11.forwardRef((props, forwardedRef) => {
		let { children, ...slotProps } = props;
		let slottableElement = null;
		let hasSlottable = false;
		const newChildren = [];
		if (isLazyComponent(children) && typeof use === "function") children = use(children._payload);
		import_react$11.Children.forEach(children, (maybeSlottable) => {
			if (isSlottable$1(maybeSlottable)) {
				hasSlottable = true;
				const slottable = maybeSlottable;
				let child = "child" in slottable.props ? slottable.props.child : slottable.props.children;
				if (isLazyComponent(child) && typeof use === "function") child = use(child._payload);
				slottableElement = getSlottableElementFromSlottable(slottable, child);
				newChildren.push(slottableElement?.props?.children);
			} else newChildren.push(maybeSlottable);
		});
		if (slottableElement) slottableElement = import_react$11.cloneElement(slottableElement, void 0, newChildren);
		else if (!hasSlottable && import_react$11.Children.count(children) === 1 && import_react$11.isValidElement(children)) slottableElement = children;
		const slottableElementRef = slottableElement ? getElementRef$2(slottableElement) : void 0;
		const composedRef = useComposedRefs$1(forwardedRef, slottableElementRef);
		if (!slottableElement) {
			if (children || children === 0) throw new Error(hasSlottable ? createSlottableError(ownerName) : createSlotError(ownerName));
			return children;
		}
		const mergedProps = mergeProps$1(slotProps, slottableElement.props ?? {});
		if (slottableElement.type !== import_react$11.Fragment) mergedProps.ref = forwardedRef ? composedRef : slottableElementRef;
		return import_react$11.cloneElement(slottableElement, mergedProps);
	});
	Slot2.displayName = `${ownerName}.Slot`;
	return Slot2;
}
function mergeProps$1(slotProps, childProps) {
	const overrideProps = { ...childProps };
	for (const propName in childProps) {
		const slotPropValue = slotProps[propName];
		const childPropValue = childProps[propName];
		if (/^on[A-Z]/.test(propName)) {
			if (slotPropValue && childPropValue) overrideProps[propName] = (...args) => {
				const result = childPropValue(...args);
				slotPropValue(...args);
				return result;
			};
			else if (slotPropValue) overrideProps[propName] = slotPropValue;
		} else if (propName === "style") overrideProps[propName] = {
			...slotPropValue,
			...childPropValue
		};
		else if (propName === "className") overrideProps[propName] = [slotPropValue, childPropValue].filter(Boolean).join(" ");
	}
	return {
		...slotProps,
		...overrideProps
	};
}
function getElementRef$2(element) {
	let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
	let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
	if (mayWarn) return element.ref;
	getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
	mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
	if (mayWarn) return element.props.ref;
	return element.props.ref || element.ref;
}
function isSlottable$1(child) {
	return import_react$11.isValidElement(child) && typeof child.type === "function" && "__radixId" in child.type && child.type.__radixId === SLOTTABLE_IDENTIFIER;
}
function isLazyComponent(element) {
	return element != null && typeof element === "object" && "$$typeof" in element && element.$$typeof === REACT_LAZY_TYPE && "_payload" in element && isPromiseLike(element._payload);
}
function isPromiseLike(value) {
	return typeof value === "object" && value !== null && "then" in value;
}
var import_react$11, Slot$1, SLOTTABLE_IDENTIFIER, getSlottableElementFromSlottable, REACT_LAZY_TYPE, createSlotError, createSlottableError, use;
var init_dist$12 = __esmMin((() => {
	import_react$11 = /* @__PURE__ */ __toESM(require_react(), 1);
	init_dist$13();
	Slot$1 = /* @__PURE__ */ createSlot("Slot");
	SLOTTABLE_IDENTIFIER = Symbol.for("radix.slottable");
	getSlottableElementFromSlottable = (slottable, child) => {
		if ("child" in slottable.props) {
			const child2 = slottable.props.child;
			if (!import_react$11.isValidElement(child2)) return null;
			return import_react$11.cloneElement(child2, void 0, slottable.props.children(child2.props.children));
		}
		return import_react$11.isValidElement(child) ? child : null;
	};
	REACT_LAZY_TYPE = Symbol.for("react.lazy");
	createSlotError = (ownerName) => {
		return `${ownerName} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`;
	};
	createSlottableError = (ownerName) => {
		return `${ownerName} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`;
	};
	use = import_react$11[" use ".trim().toString()];
}));
//#endregion
//#region ../../node_modules/@preact/signals-core/dist/signals-core.module.js
function t() {
	if (!(s > 1)) {
		var i, t = !1;
		(function() {
			var i = c;
			c = void 0;
			while (void 0 !== i) {
				if (i.S.v === i.v) i.S.i = i.i;
				i = i.o;
			}
		})();
		while (void 0 !== h) {
			var n = h;
			h = void 0;
			v++;
			while (void 0 !== n) {
				var r = n.u;
				n.u = void 0;
				n.f &= -3;
				if (!(8 & n.f) && w(n)) try {
					n.c();
				} catch (n) {
					if (!t) {
						i = n;
						t = !0;
					}
				}
				n = r;
			}
		}
		v = 0;
		s--;
		if (t) throw i;
	} else s--;
}
function n(i) {
	if (s > 0) return i();
	e = ++u;
	s++;
	try {
		return i();
	} finally {
		t();
	}
}
function o(i) {
	var t = r;
	r = void 0;
	try {
		return i();
	} finally {
		r = t;
	}
}
function a(i) {
	if (void 0 !== r) {
		var t = i.n;
		if (void 0 === t || t.t !== r) {
			t = {
				i: 0,
				S: i,
				p: r.s,
				n: void 0,
				t: r,
				e: void 0,
				x: void 0,
				r: t
			};
			if (void 0 !== r.s) r.s.n = t;
			r.s = t;
			i.n = t;
			if (32 & r.f) i.S(t);
			return t;
		} else if (-1 === t.i) {
			t.i = 0;
			if (void 0 !== t.n) {
				t.n.p = t.p;
				if (void 0 !== t.p) t.p.n = t.n;
				t.p = r.s;
				t.n = void 0;
				r.s.n = t;
				r.s = t;
			}
			return t;
		}
	}
}
function l(i, t) {
	this.v = i;
	this.i = 0;
	this.n = void 0;
	this.t = void 0;
	this.l = 0;
	this.W = null == t ? void 0 : t.watched;
	this.Z = null == t ? void 0 : t.unwatched;
	this.name = null == t ? void 0 : t.name;
}
function y(i, t) {
	return new l(i, t);
}
function w(i) {
	for (var t = i.s; void 0 !== t; t = t.n) if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
	return !1;
}
function _(i) {
	for (var t = i.s; void 0 !== t; t = t.n) {
		var n = t.S.n;
		if (void 0 !== n) t.r = n;
		t.S.n = t;
		t.i = -1;
		if (void 0 === t.n) {
			i.s = t;
			break;
		}
	}
}
function b(i) {
	var t = i.s, n = void 0;
	while (void 0 !== t) {
		var r = t.p;
		if (-1 === t.i) {
			t.S.U(t);
			if (void 0 !== r) r.n = t.n;
			if (void 0 !== t.n) t.n.p = r;
		} else n = t;
		t.S.n = t.r;
		if (void 0 !== t.r) t.r = void 0;
		t = r;
	}
	i.s = n;
}
function p(i, t) {
	l.call(this, void 0);
	this.x = i;
	this.s = void 0;
	this.g = d - 1;
	this.f = 4;
	this.W = null == t ? void 0 : t.watched;
	this.Z = null == t ? void 0 : t.unwatched;
	this.name = null == t ? void 0 : t.name;
}
function g(i, t) {
	return new p(i, t);
}
function S(i) {
	var n = i.m;
	i.m = void 0;
	if ("function" == typeof n) {
		s++;
		var o = r;
		r = void 0;
		try {
			n();
		} catch (t) {
			i.f &= -2;
			i.f |= 8;
			m(i);
			throw t;
		} finally {
			r = o;
			t();
		}
	}
}
function m(i) {
	for (var t = i.s; void 0 !== t; t = t.n) t.S.U(t);
	i.x = void 0;
	i.s = void 0;
	S(i);
}
function x(i) {
	if (r !== this) throw new Error("Out-of-order effect");
	b(this);
	r = i;
	this.f &= -2;
	if (8 & this.f) m(this);
	t();
}
function E(i, t) {
	this.x = i;
	this.m = void 0;
	this.s = void 0;
	this.u = void 0;
	this.f = 32;
	this.name = null == t ? void 0 : t.name;
	if (f) f.push(this);
}
function j(i, t) {
	var n = new E(i, t);
	try {
		n.c();
	} catch (i) {
		n.d();
		throw i;
	}
	var r = n.d.bind(n);
	r[Symbol.dispose] = r;
	return r;
}
var i, r, f, h, s, v, u, e, c, d;
var init_signals_core_module = __esmMin((() => {
	i = Symbol.for("preact-signals");
	r = void 0;
	h = void 0;
	s = 0;
	v = 0;
	u = 0;
	e = 0;
	c = void 0;
	d = 0;
	l.prototype.brand = i;
	l.prototype.h = function() {
		return !0;
	};
	l.prototype.S = function(i) {
		var t = this, n = this.t;
		if (n !== i && void 0 === i.e) {
			i.x = n;
			this.t = i;
			if (void 0 !== n) n.e = i;
			else o(function() {
				var i;
				null == (i = t.W) || i.call(t);
			});
		}
	};
	l.prototype.U = function(i) {
		var t = this;
		if (void 0 !== this.t) {
			var n = i.e, r = i.x;
			if (void 0 !== n) {
				n.x = r;
				i.e = void 0;
			}
			if (void 0 !== r) {
				r.e = n;
				i.x = void 0;
			}
			if (i === this.t) {
				this.t = r;
				if (void 0 === r) o(function() {
					var i;
					null == (i = t.Z) || i.call(t);
				});
			}
		}
	};
	l.prototype.subscribe = function(i) {
		var t = this;
		return j(function() {
			var n = t.value, o = r;
			r = void 0;
			try {
				i(n);
			} finally {
				r = o;
			}
		}, { name: "sub" });
	};
	l.prototype.valueOf = function() {
		return this.value;
	};
	l.prototype.toString = function() {
		return this.value + "";
	};
	l.prototype.toJSON = function() {
		return this.value;
	};
	l.prototype.peek = function() {
		var i = this;
		return o(function() {
			return i.value;
		});
	};
	Object.defineProperty(l.prototype, "value", {
		get: function() {
			var i = a(this);
			if (void 0 !== i) i.i = this.i;
			return this.v;
		},
		set: function(i) {
			if (i !== this.v) {
				if (v > 100) throw new Error("Cycle detected");
				(function(i) {
					if (0 !== s && 0 === v) {
						if (i.l !== e) {
							i.l = e;
							c = {
								S: i,
								v: i.v,
								i: i.i,
								o: c
							};
						}
					}
				})(this);
				this.v = i;
				this.i++;
				d++;
				s++;
				try {
					for (var n = this.t; void 0 !== n; n = n.x) n.t.N();
				} finally {
					t();
				}
			}
		}
	});
	p.prototype = new l();
	p.prototype.h = function() {
		this.f &= -3;
		if (1 & this.f) return !1;
		if (32 == (36 & this.f)) return !0;
		this.f &= -5;
		if (this.g === d) return !0;
		this.g = d;
		this.f |= 1;
		if (this.i > 0 && !w(this)) {
			this.f &= -2;
			return !0;
		}
		var i = r;
		try {
			_(this);
			r = this;
			var t = this.x();
			if (16 & this.f || this.v !== t || 0 === this.i) {
				this.v = t;
				this.f &= -17;
				this.i++;
			}
		} catch (i) {
			this.v = i;
			this.f |= 16;
			this.i++;
		}
		r = i;
		b(this);
		this.f &= -2;
		return !0;
	};
	p.prototype.S = function(i) {
		if (void 0 === this.t) {
			this.f |= 36;
			for (var t = this.s; void 0 !== t; t = t.n) t.S.S(t);
		}
		l.prototype.S.call(this, i);
	};
	p.prototype.U = function(i) {
		if (void 0 !== this.t) {
			l.prototype.U.call(this, i);
			if (void 0 === this.t) {
				this.f &= -33;
				for (var t = this.s; void 0 !== t; t = t.n) t.S.U(t);
			}
		}
	};
	p.prototype.N = function() {
		if (!(2 & this.f)) {
			this.f |= 6;
			for (var i = this.t; void 0 !== i; i = i.x) i.t.N();
		}
	};
	Object.defineProperty(p.prototype, "value", { get: function() {
		if (1 & this.f) throw new Error("Cycle detected");
		var i = a(this);
		this.h();
		if (void 0 !== i) i.i = this.i;
		if (16 & this.f) throw this.v;
		return this.v;
	} });
	E.prototype.c = function() {
		var i = this.S();
		try {
			if (8 & this.f) return;
			if (void 0 === this.x) return;
			var t = this.x();
			if ("function" == typeof t) this.m = t;
		} finally {
			i();
		}
	};
	E.prototype.S = function() {
		if (1 & this.f) throw new Error("Cycle detected");
		this.f |= 1;
		this.f &= -9;
		S(this);
		_(this);
		s++;
		var i = r;
		r = this;
		return x.bind(this, i);
	};
	E.prototype.N = function() {
		if (!(2 & this.f)) {
			this.f |= 2;
			this.u = h;
			h = this;
		}
	};
	E.prototype.d = function() {
		this.f |= 8;
		if (!(1 & this.f)) m(this);
	};
	E.prototype.dispose = function() {
		this.d();
	};
}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/objectWithoutPropertiesLoose.js
function _objectWithoutPropertiesLoose(r, e) {
	if (null == r) return {};
	var t = {};
	for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
		if (-1 !== e.indexOf(n)) continue;
		t[n] = r[n];
	}
	return t;
}
var init_objectWithoutPropertiesLoose = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@remix-run/router/dist/router.js
/**
* @remix-run/router v1.8.0
*
* Copyright (c) Remix Software Inc.
*
* This source code is licensed under the MIT license found in the
* LICENSE.md file in the root directory of this source tree.
*
* @license MIT
*/
function _extends() {
	_extends = Object.assign ? Object.assign.bind() : function(target) {
		for (var i = 1; i < arguments.length; i++) {
			var source = arguments[i];
			for (var key in source) if (Object.prototype.hasOwnProperty.call(source, key)) target[key] = source[key];
		}
		return target;
	};
	return _extends.apply(this, arguments);
}
/**
* Memory history stores the current location in memory. It is designed for use
* in stateful non-browser environments like tests and React Native.
*/
function createMemoryHistory(options) {
	if (options === void 0) options = {};
	let { initialEntries = ["/"], initialIndex, v5Compat = false } = options;
	let entries;
	entries = initialEntries.map((entry, index) => createMemoryLocation(entry, typeof entry === "string" ? null : entry.state, index === 0 ? "default" : void 0));
	let index = clampIndex(initialIndex == null ? entries.length - 1 : initialIndex);
	let action = Action.Pop;
	let listener = null;
	function clampIndex(n) {
		return Math.min(Math.max(n, 0), entries.length - 1);
	}
	function getCurrentLocation() {
		return entries[index];
	}
	function createMemoryLocation(to, state, key) {
		if (state === void 0) state = null;
		let location = createLocation(entries ? getCurrentLocation().pathname : "/", to, state, key);
		warning(location.pathname.charAt(0) === "/", "relative pathnames are not supported in memory history: " + JSON.stringify(to));
		return location;
	}
	function createHref(to) {
		return typeof to === "string" ? to : createPath(to);
	}
	return {
		get index() {
			return index;
		},
		get action() {
			return action;
		},
		get location() {
			return getCurrentLocation();
		},
		createHref,
		createURL(to) {
			return new URL(createHref(to), "http://localhost");
		},
		encodeLocation(to) {
			let path = typeof to === "string" ? parsePath(to) : to;
			return {
				pathname: path.pathname || "",
				search: path.search || "",
				hash: path.hash || ""
			};
		},
		push(to, state) {
			action = Action.Push;
			let nextLocation = createMemoryLocation(to, state);
			index += 1;
			entries.splice(index, entries.length, nextLocation);
			if (v5Compat && listener) listener({
				action,
				location: nextLocation,
				delta: 1
			});
		},
		replace(to, state) {
			action = Action.Replace;
			let nextLocation = createMemoryLocation(to, state);
			entries[index] = nextLocation;
			if (v5Compat && listener) listener({
				action,
				location: nextLocation,
				delta: 0
			});
		},
		go(delta) {
			action = Action.Pop;
			let nextIndex = clampIndex(index + delta);
			let nextLocation = entries[nextIndex];
			index = nextIndex;
			if (listener) listener({
				action,
				location: nextLocation,
				delta
			});
		},
		listen(fn) {
			listener = fn;
			return () => {
				listener = null;
			};
		}
	};
}
/**
* Browser history stores the location in regular URLs. This is the standard for
* most web apps, but it requires some configuration on the server to ensure you
* serve the same app at multiple URLs.
*
* @see https://github.com/remix-run/history/tree/main/docs/api-reference.md#createbrowserhistory
*/
function createBrowserHistory(options) {
	if (options === void 0) options = {};
	function createBrowserLocation(window, globalHistory) {
		let { pathname, search, hash } = window.location;
		return createLocation("", {
			pathname,
			search,
			hash
		}, globalHistory.state && globalHistory.state.usr || null, globalHistory.state && globalHistory.state.key || "default");
	}
	function createBrowserHref(window, to) {
		return typeof to === "string" ? to : createPath(to);
	}
	return getUrlBasedHistory(createBrowserLocation, createBrowserHref, null, options);
}
function invariant(value, message) {
	if (value === false || value === null || typeof value === "undefined") throw new Error(message);
}
function warning(cond, message) {
	if (!cond) {
		if (typeof console !== "undefined") console.warn(message);
		try {
			throw new Error(message);
		} catch (e) {}
	}
}
function createKey() {
	return Math.random().toString(36).substr(2, 8);
}
/**
* For browser-based histories, we combine the state and key into an object
*/
function getHistoryState(location, index) {
	return {
		usr: location.state,
		key: location.key,
		idx: index
	};
}
/**
* Creates a Location object with a unique key from the given Path
*/
function createLocation(current, to, state, key) {
	if (state === void 0) state = null;
	return _extends({
		pathname: typeof current === "string" ? current : current.pathname,
		search: "",
		hash: ""
	}, typeof to === "string" ? parsePath(to) : to, {
		state,
		key: to && to.key || key || createKey()
	});
}
/**
* Creates a string URL path from the given pathname, search, and hash components.
*/
function createPath(_ref) {
	let { pathname = "/", search = "", hash = "" } = _ref;
	if (search && search !== "?") pathname += search.charAt(0) === "?" ? search : "?" + search;
	if (hash && hash !== "#") pathname += hash.charAt(0) === "#" ? hash : "#" + hash;
	return pathname;
}
/**
* Parses a string URL path into its separate pathname, search, and hash components.
*/
function parsePath(path) {
	let parsedPath = {};
	if (path) {
		let hashIndex = path.indexOf("#");
		if (hashIndex >= 0) {
			parsedPath.hash = path.substr(hashIndex);
			path = path.substr(0, hashIndex);
		}
		let searchIndex = path.indexOf("?");
		if (searchIndex >= 0) {
			parsedPath.search = path.substr(searchIndex);
			path = path.substr(0, searchIndex);
		}
		if (path) parsedPath.pathname = path;
	}
	return parsedPath;
}
function getUrlBasedHistory(getLocation, createHref, validateLocation, options) {
	if (options === void 0) options = {};
	let { window = document.defaultView, v5Compat = false } = options;
	let globalHistory = window.history;
	let action = Action.Pop;
	let listener = null;
	let index = getIndex();
	if (index == null) {
		index = 0;
		globalHistory.replaceState(_extends({}, globalHistory.state, { idx: index }), "");
	}
	function getIndex() {
		return (globalHistory.state || { idx: null }).idx;
	}
	function handlePop() {
		action = Action.Pop;
		let nextIndex = getIndex();
		let delta = nextIndex == null ? null : nextIndex - index;
		index = nextIndex;
		if (listener) listener({
			action,
			location: history.location,
			delta
		});
	}
	function push(to, state) {
		action = Action.Push;
		let location = createLocation(history.location, to, state);
		if (validateLocation) validateLocation(location, to);
		index = getIndex() + 1;
		let historyState = getHistoryState(location, index);
		let url = history.createHref(location);
		try {
			globalHistory.pushState(historyState, "", url);
		} catch (error) {
			if (error instanceof DOMException && error.name === "DataCloneError") throw error;
			window.location.assign(url);
		}
		if (v5Compat && listener) listener({
			action,
			location: history.location,
			delta: 1
		});
	}
	function replace(to, state) {
		action = Action.Replace;
		let location = createLocation(history.location, to, state);
		if (validateLocation) validateLocation(location, to);
		index = getIndex();
		let historyState = getHistoryState(location, index);
		let url = history.createHref(location);
		globalHistory.replaceState(historyState, "", url);
		if (v5Compat && listener) listener({
			action,
			location: history.location,
			delta: 0
		});
	}
	function createURL(to) {
		let base = window.location.origin !== "null" ? window.location.origin : window.location.href;
		let href = typeof to === "string" ? to : createPath(to);
		invariant(base, "No window.location.(origin|href) available to create URL for href: " + href);
		return new URL(href, base);
	}
	let history = {
		get action() {
			return action;
		},
		get location() {
			return getLocation(window, globalHistory);
		},
		listen(fn) {
			if (listener) throw new Error("A history only accepts one active listener");
			window.addEventListener(PopStateEventType, handlePop);
			listener = fn;
			return () => {
				window.removeEventListener(PopStateEventType, handlePop);
				listener = null;
			};
		},
		createHref(to) {
			return createHref(window, to);
		},
		createURL,
		encodeLocation(to) {
			let url = createURL(to);
			return {
				pathname: url.pathname,
				search: url.search,
				hash: url.hash
			};
		},
		push,
		replace,
		go(n) {
			return globalHistory.go(n);
		}
	};
	return history;
}
/**
* @private
*/
function stripBasename(pathname, basename) {
	if (basename === "/") return pathname;
	if (!pathname.toLowerCase().startsWith(basename.toLowerCase())) return null;
	let startIndex = basename.endsWith("/") ? basename.length - 1 : basename.length;
	let nextChar = pathname.charAt(startIndex);
	if (nextChar && nextChar !== "/") return null;
	return pathname.slice(startIndex) || "/";
}
/**
* Returns a resolved path object relative to the given pathname.
*
* @see https://reactrouter.com/utils/resolve-path
*/
function resolvePath(to, fromPathname) {
	if (fromPathname === void 0) fromPathname = "/";
	let { pathname: toPathname, search = "", hash = "" } = typeof to === "string" ? parsePath(to) : to;
	return {
		pathname: toPathname ? toPathname.startsWith("/") ? toPathname : resolvePathname(toPathname, fromPathname) : fromPathname,
		search: normalizeSearch(search),
		hash: normalizeHash(hash)
	};
}
function resolvePathname(relativePath, fromPathname) {
	let segments = fromPathname.replace(/\/+$/, "").split("/");
	relativePath.split("/").forEach((segment) => {
		if (segment === "..") {
			if (segments.length > 1) segments.pop();
		} else if (segment !== ".") segments.push(segment);
	});
	return segments.length > 1 ? segments.join("/") : "/";
}
function getInvalidPathError(char, field, dest, path) {
	return "Cannot include a '" + char + "' character in a manually specified " + ("`to." + field + "` field [" + JSON.stringify(path) + "].  Please separate it out to the ") + ("`to." + dest + "` field. Alternatively you may provide the full path as ") + "a string in <Link to=\"...\"> and the router will parse it for you.";
}
/**
* @private
*
* When processing relative navigation we want to ignore ancestor routes that
* do not contribute to the path, such that index/pathless layout routes don't
* interfere.
*
* For example, when moving a route element into an index route and/or a
* pathless layout route, relative link behavior contained within should stay
* the same.  Both of the following examples should link back to the root:
*
*   <Route path="/">
*     <Route path="accounts" element={<Link to=".."}>
*   </Route>
*
*   <Route path="/">
*     <Route path="accounts">
*       <Route element={<AccountsLayout />}>       // <-- Does not contribute
*         <Route index element={<Link to=".."} />  // <-- Does not contribute
*       </Route
*     </Route>
*   </Route>
*/
function getPathContributingMatches(matches) {
	return matches.filter((match, index) => index === 0 || match.route.path && match.route.path.length > 0);
}
/**
* @private
*/
function resolveTo(toArg, routePathnames, locationPathname, isPathRelative) {
	if (isPathRelative === void 0) isPathRelative = false;
	let to;
	if (typeof toArg === "string") to = parsePath(toArg);
	else {
		to = _extends({}, toArg);
		invariant(!to.pathname || !to.pathname.includes("?"), getInvalidPathError("?", "pathname", "search", to));
		invariant(!to.pathname || !to.pathname.includes("#"), getInvalidPathError("#", "pathname", "hash", to));
		invariant(!to.search || !to.search.includes("#"), getInvalidPathError("#", "search", "hash", to));
	}
	let isEmptyPath = toArg === "" || to.pathname === "";
	let toPathname = isEmptyPath ? "/" : to.pathname;
	let from;
	if (isPathRelative || toPathname == null) from = locationPathname;
	else {
		let routePathnameIndex = routePathnames.length - 1;
		if (toPathname.startsWith("..")) {
			let toSegments = toPathname.split("/");
			while (toSegments[0] === "..") {
				toSegments.shift();
				routePathnameIndex -= 1;
			}
			to.pathname = toSegments.join("/");
		}
		from = routePathnameIndex >= 0 ? routePathnames[routePathnameIndex] : "/";
	}
	let path = resolvePath(to, from);
	let hasExplicitTrailingSlash = toPathname && toPathname !== "/" && toPathname.endsWith("/");
	let hasCurrentTrailingSlash = (isEmptyPath || toPathname === ".") && locationPathname.endsWith("/");
	if (!path.pathname.endsWith("/") && (hasExplicitTrailingSlash || hasCurrentTrailingSlash)) path.pathname += "/";
	return path;
}
var Action, PopStateEventType, ResultType, joinPaths, normalizeSearch, normalizeHash, AbortedDeferredError, validMutationMethodsArr, validRequestMethodsArr;
var init_router = __esmMin((() => {
	(function(Action) {
		/**
		* A POP indicates a change to an arbitrary index in the history stack, such
		* as a back or forward navigation. It does not describe the direction of the
		* navigation, only that the current index changed.
		*
		* Note: This is the default action for newly created history objects.
		*/
		Action["Pop"] = "POP";
		/**
		* A PUSH indicates a new entry being added to the history stack, such as when
		* a link is clicked and a new page loads. When this happens, all subsequent
		* entries in the stack are lost.
		*/
		Action["Push"] = "PUSH";
		/**
		* A REPLACE indicates the entry at the current index in the history stack
		* being replaced by a new one.
		*/
		Action["Replace"] = "REPLACE";
	})(Action || (Action = {}));
	PopStateEventType = "popstate";
	(function(ResultType) {
		ResultType["data"] = "data";
		ResultType["deferred"] = "deferred";
		ResultType["redirect"] = "redirect";
		ResultType["error"] = "error";
	})(ResultType || (ResultType = {}));
	joinPaths = (paths) => paths.join("/").replace(/\/\/+/g, "/");
	normalizeSearch = (search) => !search || search === "?" ? "" : search.startsWith("?") ? search : "?" + search;
	normalizeHash = (hash) => !hash || hash === "#" ? "" : hash.startsWith("#") ? hash : "#" + hash;
	AbortedDeferredError = class extends Error {};
	validMutationMethodsArr = [
		"post",
		"put",
		"patch",
		"delete"
	];
	new Set(validMutationMethodsArr);
	validRequestMethodsArr = ["get", ...validMutationMethodsArr];
	new Set(validRequestMethodsArr);
}));
//#endregion
//#region ../../node_modules/@internationalized/string/dist/private/LocalizedStringDictionary.mjs
function $a747a10fe70a57da$var$getStringsForLocale(locale, strings, defaultLocale = "en-US") {
	if (strings[locale]) return strings[locale];
	let language = $a747a10fe70a57da$var$getLanguage(locale);
	let script = $a747a10fe70a57da$var$getScript(locale);
	if (script && strings[`${language}-${script}`]) return strings[`${language}-${script}`];
	if (strings[language]) return strings[language];
	for (let key in strings) if (key.startsWith(language + "-")) return strings[key];
	return strings[defaultLocale];
}
function $a747a10fe70a57da$var$getLanguage(locale) {
	if (Intl.Locale) return new Intl.Locale(locale).language;
	return locale.split("-")[0];
}
function $a747a10fe70a57da$var$getScript(locale) {
	if (Intl.Locale) return new Intl.Locale(locale).script;
}
var $a747a10fe70a57da$var$localeSymbol, $a747a10fe70a57da$var$stringsSymbol, $a747a10fe70a57da$var$cachedGlobalStrings, $a747a10fe70a57da$export$c17fa47878dc55b6;
var init_LocalizedStringDictionary = __esmMin((() => {
	$a747a10fe70a57da$var$localeSymbol = Symbol.for("react-aria.i18n.locale");
	$a747a10fe70a57da$var$stringsSymbol = Symbol.for("react-aria.i18n.strings");
	$a747a10fe70a57da$var$cachedGlobalStrings = void 0;
	$a747a10fe70a57da$export$c17fa47878dc55b6 = class $a747a10fe70a57da$export$c17fa47878dc55b6 {
		constructor(messages, defaultLocale = "en-US") {
			this.strings = Object.fromEntries(Object.entries(messages).filter(([, v]) => v));
			this.defaultLocale = defaultLocale;
		}
		/** Returns a localized string for the given key and locale. */ getStringForLocale(key, locale) {
			let string = this.getStringsForLocale(locale)[key];
			if (!string) throw new Error(`Could not find intl message ${key} in ${locale} locale`);
			return string;
		}
		/** Returns all localized strings for the given locale. */ getStringsForLocale(locale) {
			let strings = this.strings[locale];
			if (!strings) {
				strings = $a747a10fe70a57da$var$getStringsForLocale(locale, this.strings, this.defaultLocale);
				this.strings[locale] = strings;
			}
			return strings;
		}
		static getGlobalDictionaryForPackage(packageName) {
			if (typeof window === "undefined") return null;
			let locale = window[$a747a10fe70a57da$var$localeSymbol];
			if ($a747a10fe70a57da$var$cachedGlobalStrings === void 0) {
				let globalStrings = window[$a747a10fe70a57da$var$stringsSymbol];
				if (!globalStrings) return null;
				$a747a10fe70a57da$var$cachedGlobalStrings = {};
				for (let pkg in globalStrings) $a747a10fe70a57da$var$cachedGlobalStrings[pkg] = new $a747a10fe70a57da$export$c17fa47878dc55b6({ [locale]: globalStrings[pkg] }, locale);
			}
			let dictionary = $a747a10fe70a57da$var$cachedGlobalStrings?.[packageName];
			if (!dictionary) throw new Error(`Strings for package "${packageName}" were not included by LocalizedStringProvider. Please add it to the list passed to createLocalizedStringDictionary.`);
			return dictionary;
		}
	};
}));
//#endregion
//#region ../../node_modules/@internationalized/string/dist/private/LocalizedStringFormatter.mjs
var $b27c684a33948c64$var$pluralRulesCache, $b27c684a33948c64$var$numberFormatCache, $b27c684a33948c64$export$2f817fcdc4b89ae0;
var init_LocalizedStringFormatter = __esmMin((() => {
	$b27c684a33948c64$var$pluralRulesCache = /* @__PURE__ */ new Map();
	$b27c684a33948c64$var$numberFormatCache = /* @__PURE__ */ new Map();
	$b27c684a33948c64$export$2f817fcdc4b89ae0 = class {
		constructor(locale, strings) {
			this.locale = locale;
			this.strings = strings;
		}
		/** Formats a localized string for the given key with the provided variables. */ format(key, variables) {
			let message = this.strings.getStringForLocale(key, this.locale);
			return typeof message === "function" ? message(variables, this) : message;
		}
		plural(count, options, type = "cardinal") {
			let opt = options["=" + count];
			if (opt) return typeof opt === "function" ? opt() : opt;
			let key = this.locale + ":" + type;
			let pluralRules = $b27c684a33948c64$var$pluralRulesCache.get(key);
			if (!pluralRules) {
				pluralRules = new Intl.PluralRules(this.locale, { type });
				$b27c684a33948c64$var$pluralRulesCache.set(key, pluralRules);
			}
			opt = options[pluralRules.select(count)] || options.other;
			return typeof opt === "function" ? opt() : opt;
		}
		number(value) {
			let numberFormat = $b27c684a33948c64$var$numberFormatCache.get(this.locale);
			if (!numberFormat) {
				numberFormat = new Intl.NumberFormat(this.locale);
				$b27c684a33948c64$var$numberFormatCache.set(this.locale, numberFormat);
			}
			return numberFormat.format(value);
		}
		select(options, value) {
			let opt = options[value] || options.other;
			return typeof opt === "function" ? opt() : opt;
		}
	};
}));
//#endregion
//#region ../../node_modules/@internationalized/string/dist/index.mjs
var init_dist$11 = __esmMin((() => {
	init_LocalizedStringDictionary();
	init_LocalizedStringFormatter();
}));
//#endregion
//#region ../../node_modules/@react-aria/overlays/dist/import.mjs
var init_import$2 = __esmMin((() => {
	init_ariaHideOutside();
}));
//#endregion
//#region ../../node_modules/@react-stately/overlays/dist/import.mjs
var init_import$1 = __esmMin((() => {
	init_useOverlayTriggerState();
}));
//#endregion
//#region ../../node_modules/@radix-ui/react-compose-refs/dist/index.mjs
function setRef(ref, value) {
	if (typeof ref === "function") ref(value);
	else if (ref !== null && ref !== void 0) ref.current = value;
}
function composeRefs(...refs) {
	return (node) => refs.forEach((ref) => setRef(ref, node));
}
function useComposedRefs(...refs) {
	return import_react$10.useCallback(composeRefs(...refs), refs);
}
var import_react$10;
var init_dist$10 = __esmMin((() => {
	import_react$10 = /* @__PURE__ */ __toESM(require_react(), 1);
}));
//#endregion
//#region ../../node_modules/@radix-ui/react-slot/dist/index.mjs
function isSlottable(child) {
	return import_react$9.isValidElement(child) && child.type === Slottable;
}
function mergeProps(slotProps, childProps) {
	const overrideProps = { ...childProps };
	for (const propName in childProps) {
		const slotPropValue = slotProps[propName];
		const childPropValue = childProps[propName];
		if (/^on[A-Z]/.test(propName)) {
			if (slotPropValue && childPropValue) overrideProps[propName] = (...args) => {
				childPropValue(...args);
				slotPropValue(...args);
			};
			else if (slotPropValue) overrideProps[propName] = slotPropValue;
		} else if (propName === "style") overrideProps[propName] = {
			...slotPropValue,
			...childPropValue
		};
		else if (propName === "className") overrideProps[propName] = [slotPropValue, childPropValue].filter(Boolean).join(" ");
	}
	return {
		...slotProps,
		...overrideProps
	};
}
function getElementRef$1(element) {
	let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
	let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
	if (mayWarn) return element.ref;
	getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
	mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
	if (mayWarn) return element.props.ref;
	return element.props.ref || element.ref;
}
var import_react$9, import_jsx_runtime$4, Slot, SlotClone, Slottable;
var init_dist$9 = __esmMin((() => {
	import_react$9 = /* @__PURE__ */ __toESM(require_react(), 1);
	init_dist$10();
	import_jsx_runtime$4 = /* @__PURE__ */ __toESM(require_jsx_runtime(), 1);
	Slot = import_react$9.forwardRef((props, forwardedRef) => {
		const { children, ...slotProps } = props;
		const childrenArray = import_react$9.Children.toArray(children);
		const slottable = childrenArray.find(isSlottable);
		if (slottable) {
			const newElement = slottable.props.children;
			const newChildren = childrenArray.map((child) => {
				if (child === slottable) {
					if (import_react$9.Children.count(newElement) > 1) return import_react$9.Children.only(null);
					return import_react$9.isValidElement(newElement) ? newElement.props.children : null;
				} else return child;
			});
			return /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(SlotClone, {
				...slotProps,
				ref: forwardedRef,
				children: import_react$9.isValidElement(newElement) ? import_react$9.cloneElement(newElement, void 0, newChildren) : null
			});
		}
		return /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(SlotClone, {
			...slotProps,
			ref: forwardedRef,
			children
		});
	});
	Slot.displayName = "Slot";
	SlotClone = import_react$9.forwardRef((props, forwardedRef) => {
		const { children, ...slotProps } = props;
		if (import_react$9.isValidElement(children)) {
			const childrenRef = getElementRef$1(children);
			return import_react$9.cloneElement(children, {
				...mergeProps(slotProps, children.props),
				ref: forwardedRef ? composeRefs(forwardedRef, childrenRef) : childrenRef
			});
		}
		return import_react$9.Children.count(children) > 1 ? import_react$9.Children.only(null) : null;
	});
	SlotClone.displayName = "SlotClone";
	Slottable = ({ children }) => {
		return /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(import_jsx_runtime$4.Fragment, { children });
	};
})), import_react$8, import_jsx_runtime$3, Primitive;
var init_dist$8 = __esmMin((() => {
	import_react$8 = /* @__PURE__ */ __toESM(require_react(), 1);
	require_react_dom();
	init_dist$9();
	import_jsx_runtime$3 = /* @__PURE__ */ __toESM(require_jsx_runtime(), 1);
	Primitive = [
		"a",
		"button",
		"div",
		"form",
		"h2",
		"h3",
		"img",
		"input",
		"label",
		"li",
		"nav",
		"ol",
		"p",
		"span",
		"svg",
		"ul"
	].reduce((primitive, node) => {
		const Node = import_react$8.forwardRef((props, forwardedRef) => {
			const { asChild, ...primitiveProps } = props;
			const Comp = asChild ? Slot : node;
			if (typeof window !== "undefined") window[Symbol.for("radix-ui")] = true;
			return /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(Comp, {
				...primitiveProps,
				ref: forwardedRef
			});
		});
		Node.displayName = `Primitive.${node}`;
		return {
			...primitive,
			[node]: Node
		};
	}, {});
}));
//#endregion
//#region ../../node_modules/@radix-ui/react-use-layout-effect/dist/index.mjs
var import_react$7, useLayoutEffect2;
var init_dist$7 = __esmMin((() => {
	import_react$7 = /* @__PURE__ */ __toESM(require_react(), 1);
	useLayoutEffect2 = Boolean(globalThis?.document) ? import_react$7.useLayoutEffect : () => {};
}));
//#endregion
//#region ../../node_modules/@radix-ui/react-presence/dist/index.mjs
function useStateMachine$1(initialState, machine) {
	return import_react$6.useReducer((state, event) => {
		return machine[state][event] ?? state;
	}, initialState);
}
function usePresence(present) {
	const [node, setNode] = import_react$5.useState();
	const stylesRef = import_react$5.useRef({});
	const prevPresentRef = import_react$5.useRef(present);
	const prevAnimationNameRef = import_react$5.useRef("none");
	const [state, send] = useStateMachine$1(present ? "mounted" : "unmounted", {
		mounted: {
			UNMOUNT: "unmounted",
			ANIMATION_OUT: "unmountSuspended"
		},
		unmountSuspended: {
			MOUNT: "mounted",
			ANIMATION_END: "unmounted"
		},
		unmounted: { MOUNT: "mounted" }
	});
	import_react$5.useEffect(() => {
		const currentAnimationName = getAnimationName(stylesRef.current);
		prevAnimationNameRef.current = state === "mounted" ? currentAnimationName : "none";
	}, [state]);
	useLayoutEffect2(() => {
		const styles = stylesRef.current;
		const wasPresent = prevPresentRef.current;
		if (wasPresent !== present) {
			const prevAnimationName = prevAnimationNameRef.current;
			const currentAnimationName = getAnimationName(styles);
			if (present) send("MOUNT");
			else if (currentAnimationName === "none" || styles?.display === "none") send("UNMOUNT");
			else if (wasPresent && prevAnimationName !== currentAnimationName) send("ANIMATION_OUT");
			else send("UNMOUNT");
			prevPresentRef.current = present;
		}
	}, [present, send]);
	useLayoutEffect2(() => {
		if (node) {
			const handleAnimationEnd = (event) => {
				const isCurrentAnimation = getAnimationName(stylesRef.current).includes(event.animationName);
				if (event.target === node && isCurrentAnimation) import_react_dom.flushSync(() => send("ANIMATION_END"));
			};
			const handleAnimationStart = (event) => {
				if (event.target === node) prevAnimationNameRef.current = getAnimationName(stylesRef.current);
			};
			node.addEventListener("animationstart", handleAnimationStart);
			node.addEventListener("animationcancel", handleAnimationEnd);
			node.addEventListener("animationend", handleAnimationEnd);
			return () => {
				node.removeEventListener("animationstart", handleAnimationStart);
				node.removeEventListener("animationcancel", handleAnimationEnd);
				node.removeEventListener("animationend", handleAnimationEnd);
			};
		} else send("ANIMATION_END");
	}, [node, send]);
	return {
		isPresent: ["mounted", "unmountSuspended"].includes(state),
		ref: import_react$5.useCallback((node2) => {
			if (node2) stylesRef.current = getComputedStyle(node2);
			setNode(node2);
		}, [])
	};
}
function getAnimationName(styles) {
	return styles?.animationName || "none";
}
function getElementRef(element) {
	let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
	let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
	if (mayWarn) return element.ref;
	getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
	mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
	if (mayWarn) return element.props.ref;
	return element.props.ref || element.ref;
}
var import_react$5, import_react_dom, import_react$6, Presence;
var init_dist$6 = __esmMin((() => {
	import_react$5 = /* @__PURE__ */ __toESM(require_react(), 1);
	import_react_dom = /* @__PURE__ */ __toESM(require_react_dom(), 1);
	init_dist$10();
	init_dist$7();
	import_react$6 = /* @__PURE__ */ __toESM(require_react(), 1);
	Presence = (props) => {
		const { present, children } = props;
		const presence = usePresence(present);
		const child = typeof children === "function" ? children({ present: presence.isPresent }) : import_react$5.Children.only(children);
		const ref = useComposedRefs(presence.ref, getElementRef(child));
		return typeof children === "function" || presence.isPresent ? import_react$5.cloneElement(child, { ref }) : null;
	};
	Presence.displayName = "Presence";
}));
//#endregion
//#region ../../node_modules/@radix-ui/react-context/dist/index.mjs
function createContextScope(scopeName, createContextScopeDeps = []) {
	let defaultContexts = [];
	function createContext3(rootComponentName, defaultContext) {
		const BaseContext = import_react$4.createContext(defaultContext);
		const index = defaultContexts.length;
		defaultContexts = [...defaultContexts, defaultContext];
		function Provider(props) {
			const { scope, children, ...context } = props;
			const Context = scope?.[scopeName][index] || BaseContext;
			const value = import_react$4.useMemo(() => context, Object.values(context));
			return /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)(Context.Provider, {
				value,
				children
			});
		}
		function useContext2(consumerName, scope) {
			const Context = scope?.[scopeName][index] || BaseContext;
			const context = import_react$4.useContext(Context);
			if (context) return context;
			if (defaultContext !== void 0) return defaultContext;
			throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
		}
		Provider.displayName = rootComponentName + "Provider";
		return [Provider, useContext2];
	}
	const createScope = () => {
		const scopeContexts = defaultContexts.map((defaultContext) => {
			return import_react$4.createContext(defaultContext);
		});
		return function useScope(scope) {
			const contexts = scope?.[scopeName] || scopeContexts;
			return import_react$4.useMemo(() => ({ [`__scope${scopeName}`]: {
				...scope,
				[scopeName]: contexts
			} }), [scope, contexts]);
		};
	};
	createScope.scopeName = scopeName;
	return [createContext3, composeContextScopes(createScope, ...createContextScopeDeps)];
}
function composeContextScopes(...scopes) {
	const baseScope = scopes[0];
	if (scopes.length === 1) return baseScope;
	const createScope = () => {
		const scopeHooks = scopes.map((createScope2) => ({
			useScope: createScope2(),
			scopeName: createScope2.scopeName
		}));
		return function useComposedScopes(overrideScopes) {
			const nextScopes = scopeHooks.reduce((nextScopes2, { useScope, scopeName }) => {
				const currentScope = useScope(overrideScopes)[`__scope${scopeName}`];
				return {
					...nextScopes2,
					...currentScope
				};
			}, {});
			return import_react$4.useMemo(() => ({ [`__scope${baseScope.scopeName}`]: nextScopes }), [nextScopes]);
		};
	};
	createScope.scopeName = baseScope.scopeName;
	return createScope;
}
var import_react$4, import_jsx_runtime$2;
var init_dist$5 = __esmMin((() => {
	import_react$4 = /* @__PURE__ */ __toESM(require_react(), 1);
	import_jsx_runtime$2 = /* @__PURE__ */ __toESM(require_jsx_runtime(), 1);
}));
//#endregion
//#region ../../node_modules/@radix-ui/react-use-callback-ref/dist/index.mjs
function useCallbackRef(callback) {
	const callbackRef = import_react$3.useRef(callback);
	import_react$3.useEffect(() => {
		callbackRef.current = callback;
	});
	return import_react$3.useMemo(() => (...args) => callbackRef.current?.(...args), []);
}
var import_react$3;
var init_dist$4 = __esmMin((() => {
	import_react$3 = /* @__PURE__ */ __toESM(require_react(), 1);
}));
//#endregion
//#region ../../node_modules/@radix-ui/react-direction/dist/index.mjs
function useDirection(localDir) {
	const globalDir = import_react$2.useContext(DirectionContext);
	return localDir || globalDir || "ltr";
}
var import_react$2, DirectionContext;
var init_dist$3 = __esmMin((() => {
	import_react$2 = /* @__PURE__ */ __toESM(require_react(), 1);
	require_jsx_runtime();
	DirectionContext = import_react$2.createContext(void 0);
}));
//#endregion
//#region ../../node_modules/@radix-ui/number/dist/index.mjs
function clamp(value, [min, max]) {
	return Math.min(max, Math.max(min, value));
}
var init_dist$2 = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@radix-ui/primitive/dist/index.mjs
function composeEventHandlers(originalEventHandler, ourEventHandler, { checkForDefaultPrevented = true } = {}) {
	return function handleEvent(event) {
		originalEventHandler?.(event);
		if (checkForDefaultPrevented === false || !event.defaultPrevented) return ourEventHandler?.(event);
	};
}
var init_dist$1 = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@radix-ui/react-scroll-area/dist/index.mjs
function useStateMachine(initialState, machine) {
	return import_react$1.useReducer((state, event) => {
		return machine[state][event] ?? state;
	}, initialState);
}
function toInt(value) {
	return value ? parseInt(value, 10) : 0;
}
function getThumbRatio(viewportSize, contentSize) {
	const ratio = viewportSize / contentSize;
	return isNaN(ratio) ? 0 : ratio;
}
function getThumbSize(sizes) {
	const ratio = getThumbRatio(sizes.viewport, sizes.content);
	const scrollbarPadding = sizes.scrollbar.paddingStart + sizes.scrollbar.paddingEnd;
	const thumbSize = (sizes.scrollbar.size - scrollbarPadding) * ratio;
	return Math.max(thumbSize, 18);
}
function getScrollPositionFromPointer(pointerPos, pointerOffset, sizes, dir = "ltr") {
	const thumbSizePx = getThumbSize(sizes);
	const thumbCenter = thumbSizePx / 2;
	const offset = pointerOffset || thumbCenter;
	const thumbOffsetFromEnd = thumbSizePx - offset;
	const minPointerPos = sizes.scrollbar.paddingStart + offset;
	const maxPointerPos = sizes.scrollbar.size - sizes.scrollbar.paddingEnd - thumbOffsetFromEnd;
	const maxScrollPos = sizes.content - sizes.viewport;
	const scrollRange = dir === "ltr" ? [0, maxScrollPos] : [maxScrollPos * -1, 0];
	return linearScale([minPointerPos, maxPointerPos], scrollRange)(pointerPos);
}
function getThumbOffsetFromScroll(scrollPos, sizes, dir = "ltr") {
	const thumbSizePx = getThumbSize(sizes);
	const scrollbarPadding = sizes.scrollbar.paddingStart + sizes.scrollbar.paddingEnd;
	const scrollbar = sizes.scrollbar.size - scrollbarPadding;
	const maxScrollPos = sizes.content - sizes.viewport;
	const maxThumbPos = scrollbar - thumbSizePx;
	const scrollWithoutMomentum = clamp(scrollPos, dir === "ltr" ? [0, maxScrollPos] : [maxScrollPos * -1, 0]);
	return linearScale([0, maxScrollPos], [0, maxThumbPos])(scrollWithoutMomentum);
}
function linearScale(input, output) {
	return (value) => {
		if (input[0] === input[1] || output[0] === output[1]) return output[0];
		const ratio = (output[1] - output[0]) / (input[1] - input[0]);
		return output[0] + ratio * (value - input[0]);
	};
}
function isScrollingWithinScrollbarBounds(scrollPos, maxScrollPos) {
	return scrollPos > 0 && scrollPos < maxScrollPos;
}
function useDebounceCallback(callback, delay) {
	const handleCallback = useCallbackRef(callback);
	const debounceTimerRef = import_react.useRef(0);
	import_react.useEffect(() => () => window.clearTimeout(debounceTimerRef.current), []);
	return import_react.useCallback(() => {
		window.clearTimeout(debounceTimerRef.current);
		debounceTimerRef.current = window.setTimeout(handleCallback, delay);
	}, [handleCallback, delay]);
}
function useResizeObserver(element, onResize) {
	const handleResize = useCallbackRef(onResize);
	useLayoutEffect2(() => {
		let rAF = 0;
		if (element) {
			const resizeObserver = new ResizeObserver(() => {
				cancelAnimationFrame(rAF);
				rAF = window.requestAnimationFrame(handleResize);
			});
			resizeObserver.observe(element);
			return () => {
				window.cancelAnimationFrame(rAF);
				resizeObserver.unobserve(element);
			};
		}
	}, [element, handleResize]);
}
function getSubtree(options, content) {
	const { asChild, children } = options;
	if (!asChild) return typeof content === "function" ? content(children) : content;
	const firstChild = import_react.Children.only(children);
	return import_react.cloneElement(firstChild, { children: typeof content === "function" ? content(firstChild.props.children) : content });
}
var import_react, import_react$1, import_jsx_runtime, SCROLL_AREA_NAME, createScrollAreaContext, createScrollAreaScope, ScrollAreaProvider, useScrollAreaContext, ScrollArea, VIEWPORT_NAME, ScrollAreaViewport, SCROLLBAR_NAME, ScrollAreaScrollbar, ScrollAreaScrollbarHover, ScrollAreaScrollbarScroll, ScrollAreaScrollbarAuto, ScrollAreaScrollbarVisible, ScrollAreaScrollbarX, ScrollAreaScrollbarY, ScrollbarProvider, useScrollbarContext, ScrollAreaScrollbarImpl, THUMB_NAME, ScrollAreaThumb, ScrollAreaThumbImpl, CORNER_NAME, ScrollAreaCorner, ScrollAreaCornerImpl, addUnlinkedScrollListener, Root, Viewport, Scrollbar, Thumb, Corner;
var init_dist = __esmMin((() => {
	import_react = /* @__PURE__ */ __toESM(require_react(), 1);
	init_dist$8();
	init_dist$6();
	init_dist$5();
	init_dist$10();
	init_dist$4();
	init_dist$3();
	init_dist$7();
	init_dist$2();
	init_dist$1();
	import_react$1 = /* @__PURE__ */ __toESM(require_react(), 1);
	import_jsx_runtime = /* @__PURE__ */ __toESM(require_jsx_runtime(), 1);
	SCROLL_AREA_NAME = "ScrollArea";
	[createScrollAreaContext, createScrollAreaScope] = createContextScope(SCROLL_AREA_NAME);
	[ScrollAreaProvider, useScrollAreaContext] = createScrollAreaContext(SCROLL_AREA_NAME);
	ScrollArea = import_react.forwardRef((props, forwardedRef) => {
		const { __scopeScrollArea, type = "hover", dir, scrollHideDelay = 600, ...scrollAreaProps } = props;
		const [scrollArea, setScrollArea] = import_react.useState(null);
		const [viewport, setViewport] = import_react.useState(null);
		const [content, setContent] = import_react.useState(null);
		const [scrollbarX, setScrollbarX] = import_react.useState(null);
		const [scrollbarY, setScrollbarY] = import_react.useState(null);
		const [cornerWidth, setCornerWidth] = import_react.useState(0);
		const [cornerHeight, setCornerHeight] = import_react.useState(0);
		const [scrollbarXEnabled, setScrollbarXEnabled] = import_react.useState(false);
		const [scrollbarYEnabled, setScrollbarYEnabled] = import_react.useState(false);
		const composedRefs = useComposedRefs(forwardedRef, (node) => setScrollArea(node));
		const direction = useDirection(dir);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaProvider, {
			scope: __scopeScrollArea,
			type,
			dir: direction,
			scrollHideDelay,
			scrollArea,
			viewport,
			onViewportChange: setViewport,
			content,
			onContentChange: setContent,
			scrollbarX,
			onScrollbarXChange: setScrollbarX,
			scrollbarXEnabled,
			onScrollbarXEnabledChange: setScrollbarXEnabled,
			scrollbarY,
			onScrollbarYChange: setScrollbarY,
			scrollbarYEnabled,
			onScrollbarYEnabledChange: setScrollbarYEnabled,
			onCornerWidthChange: setCornerWidth,
			onCornerHeightChange: setCornerHeight,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
				dir: direction,
				...scrollAreaProps,
				ref: composedRefs,
				style: {
					position: "relative",
					["--radix-scroll-area-corner-width"]: cornerWidth + "px",
					["--radix-scroll-area-corner-height"]: cornerHeight + "px",
					...props.style
				}
			})
		});
	});
	ScrollArea.displayName = SCROLL_AREA_NAME;
	VIEWPORT_NAME = "ScrollAreaViewport";
	ScrollAreaViewport = import_react.forwardRef((props, forwardedRef) => {
		const { __scopeScrollArea, children, asChild, nonce, ...viewportProps } = props;
		const context = useScrollAreaContext(VIEWPORT_NAME, __scopeScrollArea);
		const composedRefs = useComposedRefs(forwardedRef, import_react.useRef(null), context.onViewportChange);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", {
			dangerouslySetInnerHTML: { __html: `
[data-radix-scroll-area-viewport] {
  scrollbar-width: none;
  -ms-overflow-style: none;
  -webkit-overflow-scrolling: touch;
}
[data-radix-scroll-area-viewport]::-webkit-scrollbar {
  display: none;
}
:where([data-radix-scroll-area-viewport]) {
  display: flex;
  flex-direction: column;
  align-items: stretch;
}
:where([data-radix-scroll-area-content]) {
  flex-grow: 1;
}
` },
			nonce
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
			"data-radix-scroll-area-viewport": "",
			...viewportProps,
			asChild,
			ref: composedRefs,
			style: {
				/**
				* We don't support `visible` because the intention is to have at least one scrollbar
				* if this component is used and `visible` will behave like `auto` in that case
				* https://developer.mozilla.org/en-US/docs/Web/CSS/overflow#description
				*
				* We don't handle `auto` because the intention is for the native implementation
				* to be hidden if using this component. We just want to ensure the node is scrollable
				* so could have used either `scroll` or `auto` here. We picked `scroll` to prevent
				* the browser from having to work out whether to render native scrollbars or not,
				* we tell it to with the intention of hiding them in CSS.
				*/
				overflowX: context.scrollbarXEnabled ? "scroll" : "hidden",
				overflowY: context.scrollbarYEnabled ? "scroll" : "hidden",
				...props.style
			},
			children: getSubtree({
				asChild,
				children
			}, (children2) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-radix-scroll-area-content": "",
				ref: context.onContentChange,
				style: { minWidth: context.scrollbarXEnabled ? "fit-content" : void 0 },
				children: children2
			}))
		})] });
	});
	ScrollAreaViewport.displayName = VIEWPORT_NAME;
	SCROLLBAR_NAME = "ScrollAreaScrollbar";
	ScrollAreaScrollbar = import_react.forwardRef((props, forwardedRef) => {
		const { forceMount, ...scrollbarProps } = props;
		const context = useScrollAreaContext(SCROLLBAR_NAME, props.__scopeScrollArea);
		const { onScrollbarXEnabledChange, onScrollbarYEnabledChange } = context;
		const isHorizontal = props.orientation === "horizontal";
		import_react.useEffect(() => {
			isHorizontal ? onScrollbarXEnabledChange(true) : onScrollbarYEnabledChange(true);
			return () => {
				isHorizontal ? onScrollbarXEnabledChange(false) : onScrollbarYEnabledChange(false);
			};
		}, [
			isHorizontal,
			onScrollbarXEnabledChange,
			onScrollbarYEnabledChange
		]);
		return context.type === "hover" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaScrollbarHover, {
			...scrollbarProps,
			ref: forwardedRef,
			forceMount
		}) : context.type === "scroll" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaScrollbarScroll, {
			...scrollbarProps,
			ref: forwardedRef,
			forceMount
		}) : context.type === "auto" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaScrollbarAuto, {
			...scrollbarProps,
			ref: forwardedRef,
			forceMount
		}) : context.type === "always" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaScrollbarVisible, {
			...scrollbarProps,
			ref: forwardedRef
		}) : null;
	});
	ScrollAreaScrollbar.displayName = SCROLLBAR_NAME;
	ScrollAreaScrollbarHover = import_react.forwardRef((props, forwardedRef) => {
		const { forceMount, ...scrollbarProps } = props;
		const context = useScrollAreaContext(SCROLLBAR_NAME, props.__scopeScrollArea);
		const [visible, setVisible] = import_react.useState(false);
		import_react.useEffect(() => {
			const scrollArea = context.scrollArea;
			let hideTimer = 0;
			if (scrollArea) {
				const handlePointerEnter = () => {
					window.clearTimeout(hideTimer);
					setVisible(true);
				};
				const handlePointerLeave = () => {
					hideTimer = window.setTimeout(() => setVisible(false), context.scrollHideDelay);
				};
				scrollArea.addEventListener("pointerenter", handlePointerEnter);
				scrollArea.addEventListener("pointerleave", handlePointerLeave);
				return () => {
					window.clearTimeout(hideTimer);
					scrollArea.removeEventListener("pointerenter", handlePointerEnter);
					scrollArea.removeEventListener("pointerleave", handlePointerLeave);
				};
			}
		}, [context.scrollArea, context.scrollHideDelay]);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
			present: forceMount || visible,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaScrollbarAuto, {
				"data-state": visible ? "visible" : "hidden",
				...scrollbarProps,
				ref: forwardedRef
			})
		});
	});
	ScrollAreaScrollbarScroll = import_react.forwardRef((props, forwardedRef) => {
		const { forceMount, ...scrollbarProps } = props;
		const context = useScrollAreaContext(SCROLLBAR_NAME, props.__scopeScrollArea);
		const isHorizontal = props.orientation === "horizontal";
		const debounceScrollEnd = useDebounceCallback(() => send("SCROLL_END"), 100);
		const [state, send] = useStateMachine("hidden", {
			hidden: { SCROLL: "scrolling" },
			scrolling: {
				SCROLL_END: "idle",
				POINTER_ENTER: "interacting"
			},
			interacting: {
				SCROLL: "interacting",
				POINTER_LEAVE: "idle"
			},
			idle: {
				HIDE: "hidden",
				SCROLL: "scrolling",
				POINTER_ENTER: "interacting"
			}
		});
		import_react.useEffect(() => {
			if (state === "idle") {
				const hideTimer = window.setTimeout(() => send("HIDE"), context.scrollHideDelay);
				return () => window.clearTimeout(hideTimer);
			}
		}, [
			state,
			context.scrollHideDelay,
			send
		]);
		import_react.useEffect(() => {
			const viewport = context.viewport;
			const scrollDirection = isHorizontal ? "scrollLeft" : "scrollTop";
			if (viewport) {
				let prevScrollPos = viewport[scrollDirection];
				const handleScroll = () => {
					const scrollPos = viewport[scrollDirection];
					if (prevScrollPos !== scrollPos) {
						send("SCROLL");
						debounceScrollEnd();
					}
					prevScrollPos = scrollPos;
				};
				viewport.addEventListener("scroll", handleScroll);
				return () => viewport.removeEventListener("scroll", handleScroll);
			}
		}, [
			context.viewport,
			isHorizontal,
			send,
			debounceScrollEnd
		]);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
			present: forceMount || state !== "hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaScrollbarVisible, {
				"data-state": state === "hidden" ? "hidden" : "visible",
				...scrollbarProps,
				ref: forwardedRef,
				onPointerEnter: composeEventHandlers(props.onPointerEnter, () => send("POINTER_ENTER")),
				onPointerLeave: composeEventHandlers(props.onPointerLeave, () => send("POINTER_LEAVE"))
			})
		});
	});
	ScrollAreaScrollbarAuto = import_react.forwardRef((props, forwardedRef) => {
		const context = useScrollAreaContext(SCROLLBAR_NAME, props.__scopeScrollArea);
		const { forceMount, ...scrollbarProps } = props;
		const [visible, setVisible] = import_react.useState(false);
		const isHorizontal = props.orientation === "horizontal";
		const handleResize = useDebounceCallback(() => {
			if (context.viewport) {
				const isOverflowX = context.viewport.offsetWidth < context.viewport.scrollWidth;
				const isOverflowY = context.viewport.offsetHeight < context.viewport.scrollHeight;
				setVisible(isHorizontal ? isOverflowX : isOverflowY);
			}
		}, 10);
		useResizeObserver(context.viewport, handleResize);
		useResizeObserver(context.content, handleResize);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
			present: forceMount || visible,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaScrollbarVisible, {
				"data-state": visible ? "visible" : "hidden",
				...scrollbarProps,
				ref: forwardedRef
			})
		});
	});
	ScrollAreaScrollbarVisible = import_react.forwardRef((props, forwardedRef) => {
		const { orientation = "vertical", ...scrollbarProps } = props;
		const context = useScrollAreaContext(SCROLLBAR_NAME, props.__scopeScrollArea);
		const thumbRef = import_react.useRef(null);
		const pointerOffsetRef = import_react.useRef(0);
		const [sizes, setSizes] = import_react.useState({
			content: 0,
			viewport: 0,
			scrollbar: {
				size: 0,
				paddingStart: 0,
				paddingEnd: 0
			}
		});
		const thumbRatio = getThumbRatio(sizes.viewport, sizes.content);
		const commonProps = {
			...scrollbarProps,
			sizes,
			onSizesChange: setSizes,
			hasThumb: Boolean(thumbRatio > 0 && thumbRatio < 1),
			onThumbChange: (thumb) => thumbRef.current = thumb,
			onThumbPointerUp: () => pointerOffsetRef.current = 0,
			onThumbPointerDown: (pointerPos) => pointerOffsetRef.current = pointerPos
		};
		function getScrollPosition(pointerPos, dir) {
			return getScrollPositionFromPointer(pointerPos, pointerOffsetRef.current, sizes, dir);
		}
		if (orientation === "horizontal") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaScrollbarX, {
			...commonProps,
			ref: forwardedRef,
			onThumbPositionChange: () => {
				if (context.viewport && thumbRef.current) {
					const scrollPos = context.viewport.scrollLeft;
					const offset = getThumbOffsetFromScroll(scrollPos, sizes, context.dir);
					thumbRef.current.style.transform = `translate3d(${offset}px, 0, 0)`;
				}
			},
			onWheelScroll: (scrollPos) => {
				if (context.viewport) context.viewport.scrollLeft = scrollPos;
			},
			onDragScroll: (pointerPos) => {
				if (context.viewport) context.viewport.scrollLeft = getScrollPosition(pointerPos, context.dir);
			}
		});
		if (orientation === "vertical") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaScrollbarY, {
			...commonProps,
			ref: forwardedRef,
			onThumbPositionChange: () => {
				if (context.viewport && thumbRef.current) {
					const scrollPos = context.viewport.scrollTop;
					const offset = getThumbOffsetFromScroll(scrollPos, sizes);
					thumbRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
				}
			},
			onWheelScroll: (scrollPos) => {
				if (context.viewport) context.viewport.scrollTop = scrollPos;
			},
			onDragScroll: (pointerPos) => {
				if (context.viewport) context.viewport.scrollTop = getScrollPosition(pointerPos);
			}
		});
		return null;
	});
	ScrollAreaScrollbarX = import_react.forwardRef((props, forwardedRef) => {
		const { sizes, onSizesChange, ...scrollbarProps } = props;
		const context = useScrollAreaContext(SCROLLBAR_NAME, props.__scopeScrollArea);
		const [computedStyle, setComputedStyle] = import_react.useState();
		const ref = import_react.useRef(null);
		const composeRefs = useComposedRefs(forwardedRef, ref, context.onScrollbarXChange);
		import_react.useEffect(() => {
			if (ref.current) setComputedStyle(getComputedStyle(ref.current));
		}, [ref]);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaScrollbarImpl, {
			"data-orientation": "horizontal",
			...scrollbarProps,
			ref: composeRefs,
			sizes,
			style: {
				bottom: 0,
				left: context.dir === "rtl" ? "var(--radix-scroll-area-corner-width)" : 0,
				right: context.dir === "ltr" ? "var(--radix-scroll-area-corner-width)" : 0,
				["--radix-scroll-area-thumb-width"]: getThumbSize(sizes) + "px",
				...props.style
			},
			onThumbPointerDown: (pointerPos) => props.onThumbPointerDown(pointerPos.x),
			onDragScroll: (pointerPos) => props.onDragScroll(pointerPos.x),
			onWheelScroll: (event, maxScrollPos) => {
				if (context.viewport) {
					const scrollPos = context.viewport.scrollLeft + event.deltaX;
					props.onWheelScroll(scrollPos);
					if (isScrollingWithinScrollbarBounds(scrollPos, maxScrollPos)) event.preventDefault();
				}
			},
			onResize: () => {
				if (ref.current && context.viewport && computedStyle) onSizesChange({
					content: context.viewport.scrollWidth,
					viewport: context.viewport.offsetWidth,
					scrollbar: {
						size: ref.current.clientWidth,
						paddingStart: toInt(computedStyle.paddingLeft),
						paddingEnd: toInt(computedStyle.paddingRight)
					}
				});
			}
		});
	});
	ScrollAreaScrollbarY = import_react.forwardRef((props, forwardedRef) => {
		const { sizes, onSizesChange, ...scrollbarProps } = props;
		const context = useScrollAreaContext(SCROLLBAR_NAME, props.__scopeScrollArea);
		const [computedStyle, setComputedStyle] = import_react.useState();
		const ref = import_react.useRef(null);
		const composeRefs = useComposedRefs(forwardedRef, ref, context.onScrollbarYChange);
		import_react.useEffect(() => {
			if (ref.current) setComputedStyle(getComputedStyle(ref.current));
		}, [ref]);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaScrollbarImpl, {
			"data-orientation": "vertical",
			...scrollbarProps,
			ref: composeRefs,
			sizes,
			style: {
				top: 0,
				right: context.dir === "ltr" ? 0 : void 0,
				left: context.dir === "rtl" ? 0 : void 0,
				bottom: "var(--radix-scroll-area-corner-height)",
				["--radix-scroll-area-thumb-height"]: getThumbSize(sizes) + "px",
				...props.style
			},
			onThumbPointerDown: (pointerPos) => props.onThumbPointerDown(pointerPos.y),
			onDragScroll: (pointerPos) => props.onDragScroll(pointerPos.y),
			onWheelScroll: (event, maxScrollPos) => {
				if (context.viewport) {
					const scrollPos = context.viewport.scrollTop + event.deltaY;
					props.onWheelScroll(scrollPos);
					if (isScrollingWithinScrollbarBounds(scrollPos, maxScrollPos)) event.preventDefault();
				}
			},
			onResize: () => {
				if (ref.current && context.viewport && computedStyle) onSizesChange({
					content: context.viewport.scrollHeight,
					viewport: context.viewport.offsetHeight,
					scrollbar: {
						size: ref.current.clientHeight,
						paddingStart: toInt(computedStyle.paddingTop),
						paddingEnd: toInt(computedStyle.paddingBottom)
					}
				});
			}
		});
	});
	[ScrollbarProvider, useScrollbarContext] = createScrollAreaContext(SCROLLBAR_NAME);
	ScrollAreaScrollbarImpl = import_react.forwardRef((props, forwardedRef) => {
		const { __scopeScrollArea, sizes, hasThumb, onThumbChange, onThumbPointerUp, onThumbPointerDown, onThumbPositionChange, onDragScroll, onWheelScroll, onResize, ...scrollbarProps } = props;
		const context = useScrollAreaContext(SCROLLBAR_NAME, __scopeScrollArea);
		const [scrollbar, setScrollbar] = import_react.useState(null);
		const composeRefs = useComposedRefs(forwardedRef, (node) => setScrollbar(node));
		const rectRef = import_react.useRef(null);
		const prevWebkitUserSelectRef = import_react.useRef("");
		const viewport = context.viewport;
		const maxScrollPos = sizes.content - sizes.viewport;
		const handleWheelScroll = useCallbackRef(onWheelScroll);
		const handleThumbPositionChange = useCallbackRef(onThumbPositionChange);
		const handleResize = useDebounceCallback(onResize, 10);
		function handleDragScroll(event) {
			if (rectRef.current) {
				const x = event.clientX - rectRef.current.left;
				const y = event.clientY - rectRef.current.top;
				onDragScroll({
					x,
					y
				});
			}
		}
		import_react.useEffect(() => {
			const handleWheel = (event) => {
				const element = event.target;
				if (scrollbar?.contains(element)) handleWheelScroll(event, maxScrollPos);
			};
			document.addEventListener("wheel", handleWheel, { passive: false });
			return () => document.removeEventListener("wheel", handleWheel, { passive: false });
		}, [
			viewport,
			scrollbar,
			maxScrollPos,
			handleWheelScroll
		]);
		import_react.useEffect(handleThumbPositionChange, [sizes, handleThumbPositionChange]);
		useResizeObserver(scrollbar, handleResize);
		useResizeObserver(context.content, handleResize);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollbarProvider, {
			scope: __scopeScrollArea,
			scrollbar,
			hasThumb,
			onThumbChange: useCallbackRef(onThumbChange),
			onThumbPointerUp: useCallbackRef(onThumbPointerUp),
			onThumbPositionChange: handleThumbPositionChange,
			onThumbPointerDown: useCallbackRef(onThumbPointerDown),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
				...scrollbarProps,
				ref: composeRefs,
				style: {
					position: "absolute",
					...scrollbarProps.style
				},
				onPointerDown: composeEventHandlers(props.onPointerDown, (event) => {
					if (event.button === 0) {
						event.target.setPointerCapture(event.pointerId);
						rectRef.current = scrollbar.getBoundingClientRect();
						prevWebkitUserSelectRef.current = document.body.style.webkitUserSelect;
						document.body.style.webkitUserSelect = "none";
						if (context.viewport) context.viewport.style.scrollBehavior = "auto";
						handleDragScroll(event);
					}
				}),
				onPointerMove: composeEventHandlers(props.onPointerMove, handleDragScroll),
				onPointerUp: composeEventHandlers(props.onPointerUp, (event) => {
					const element = event.target;
					if (element.hasPointerCapture(event.pointerId)) element.releasePointerCapture(event.pointerId);
					document.body.style.webkitUserSelect = prevWebkitUserSelectRef.current;
					if (context.viewport) context.viewport.style.scrollBehavior = "";
					rectRef.current = null;
				})
			})
		});
	});
	THUMB_NAME = "ScrollAreaThumb";
	ScrollAreaThumb = import_react.forwardRef((props, forwardedRef) => {
		const { forceMount, ...thumbProps } = props;
		const scrollbarContext = useScrollbarContext(THUMB_NAME, props.__scopeScrollArea);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, {
			present: forceMount || scrollbarContext.hasThumb,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaThumbImpl, {
				ref: forwardedRef,
				...thumbProps
			})
		});
	});
	ScrollAreaThumbImpl = import_react.forwardRef((props, forwardedRef) => {
		const { __scopeScrollArea, style, ...thumbProps } = props;
		const scrollAreaContext = useScrollAreaContext(THUMB_NAME, __scopeScrollArea);
		const scrollbarContext = useScrollbarContext(THUMB_NAME, __scopeScrollArea);
		const { onThumbPositionChange } = scrollbarContext;
		const composedRef = useComposedRefs(forwardedRef, (node) => scrollbarContext.onThumbChange(node));
		const removeUnlinkedScrollListenerRef = import_react.useRef();
		const debounceScrollEnd = useDebounceCallback(() => {
			if (removeUnlinkedScrollListenerRef.current) {
				removeUnlinkedScrollListenerRef.current();
				removeUnlinkedScrollListenerRef.current = void 0;
			}
		}, 100);
		import_react.useEffect(() => {
			const viewport = scrollAreaContext.viewport;
			if (viewport) {
				const handleScroll = () => {
					debounceScrollEnd();
					if (!removeUnlinkedScrollListenerRef.current) {
						const listener = addUnlinkedScrollListener(viewport, onThumbPositionChange);
						removeUnlinkedScrollListenerRef.current = listener;
						onThumbPositionChange();
					}
				};
				onThumbPositionChange();
				viewport.addEventListener("scroll", handleScroll);
				return () => viewport.removeEventListener("scroll", handleScroll);
			}
		}, [
			scrollAreaContext.viewport,
			debounceScrollEnd,
			onThumbPositionChange
		]);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
			"data-state": scrollbarContext.hasThumb ? "visible" : "hidden",
			...thumbProps,
			ref: composedRef,
			style: {
				width: "var(--radix-scroll-area-thumb-width)",
				height: "var(--radix-scroll-area-thumb-height)",
				...style
			},
			onPointerDownCapture: composeEventHandlers(props.onPointerDownCapture, (event) => {
				const thumbRect = event.target.getBoundingClientRect();
				const x = event.clientX - thumbRect.left;
				const y = event.clientY - thumbRect.top;
				scrollbarContext.onThumbPointerDown({
					x,
					y
				});
			}),
			onPointerUp: composeEventHandlers(props.onPointerUp, scrollbarContext.onThumbPointerUp)
		});
	});
	ScrollAreaThumb.displayName = THUMB_NAME;
	CORNER_NAME = "ScrollAreaCorner";
	ScrollAreaCorner = import_react.forwardRef((props, forwardedRef) => {
		const context = useScrollAreaContext(CORNER_NAME, props.__scopeScrollArea);
		const hasBothScrollbarsVisible = Boolean(context.scrollbarX && context.scrollbarY);
		return context.type !== "scroll" && hasBothScrollbarsVisible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaCornerImpl, {
			...props,
			ref: forwardedRef
		}) : null;
	});
	ScrollAreaCorner.displayName = CORNER_NAME;
	ScrollAreaCornerImpl = import_react.forwardRef((props, forwardedRef) => {
		const { __scopeScrollArea, ...cornerProps } = props;
		const context = useScrollAreaContext(CORNER_NAME, __scopeScrollArea);
		const [width, setWidth] = import_react.useState(0);
		const [height, setHeight] = import_react.useState(0);
		const hasSize = Boolean(width && height);
		useResizeObserver(context.scrollbarX, () => {
			const height2 = context.scrollbarX?.offsetHeight || 0;
			context.onCornerHeightChange(height2);
			setHeight(height2);
		});
		useResizeObserver(context.scrollbarY, () => {
			const width2 = context.scrollbarY?.offsetWidth || 0;
			context.onCornerWidthChange(width2);
			setWidth(width2);
		});
		return hasSize ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.div, {
			...cornerProps,
			ref: forwardedRef,
			style: {
				width,
				height,
				position: "absolute",
				right: context.dir === "ltr" ? 0 : void 0,
				left: context.dir === "rtl" ? 0 : void 0,
				bottom: 0,
				...props.style
			}
		}) : null;
	});
	addUnlinkedScrollListener = (node, handler = () => {}) => {
		let prevPosition = {
			left: node.scrollLeft,
			top: node.scrollTop
		};
		let rAF = 0;
		(function loop() {
			const position = {
				left: node.scrollLeft,
				top: node.scrollTop
			};
			const isHorizontalScroll = prevPosition.left !== position.left;
			const isVerticalScroll = prevPosition.top !== position.top;
			if (isHorizontalScroll || isVerticalScroll) handler();
			prevPosition = position;
			rAF = window.requestAnimationFrame(loop);
		})();
		return () => window.cancelAnimationFrame(rAF);
	};
	Root = ScrollArea;
	Viewport = ScrollAreaViewport;
	Scrollbar = ScrollAreaScrollbar;
	Thumb = ScrollAreaThumb;
	Corner = ScrollAreaCorner;
}));
//#endregion
//#region ../../node_modules/@react-aria/live-announcer/dist/import.mjs
var init_import = __esmMin((() => {
	init_LiveAnnouncer();
}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/typeof.js
function _typeof(o) {
	"@babel/helpers - typeof";
	return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof(o);
}
var init_typeof = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/toPrimitive.js
function toPrimitive(t, r) {
	if ("object" != _typeof(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
var init_toPrimitive = __esmMin((() => {
	init_typeof();
}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/toPropertyKey.js
function toPropertyKey(t) {
	var i = toPrimitive(t, "string");
	return "symbol" == _typeof(i) ? i : i + "";
}
var init_toPropertyKey = __esmMin((() => {
	init_typeof();
	init_toPrimitive();
}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/defineProperty.js
function _defineProperty(e, r, t) {
	return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
var init_defineProperty = __esmMin((() => {
	init_toPropertyKey();
}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js
function _objectWithoutProperties(e, t) {
	if (null == e) return {};
	var o, r, i = _objectWithoutPropertiesLoose(e, t);
	if (Object.getOwnPropertySymbols) {
		var n = Object.getOwnPropertySymbols(e);
		for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
	}
	return i;
}
var init_objectWithoutProperties = __esmMin((() => {
	init_objectWithoutPropertiesLoose();
}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/arrayLikeToArray.js
function _arrayLikeToArray(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
var init_arrayLikeToArray = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/arrayWithoutHoles.js
function _arrayWithoutHoles(r) {
	if (Array.isArray(r)) return _arrayLikeToArray(r);
}
var init_arrayWithoutHoles = __esmMin((() => {
	init_arrayLikeToArray();
}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/iterableToArray.js
function _iterableToArray(r) {
	if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
var init_iterableToArray = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/unsupportedIterableToArray.js
function _unsupportedIterableToArray(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
	}
}
var init_unsupportedIterableToArray = __esmMin((() => {
	init_arrayLikeToArray();
}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/nonIterableSpread.js
function _nonIterableSpread() {
	throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
var init_nonIterableSpread = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/@babel/runtime/helpers/esm/toConsumableArray.js
function _toConsumableArray(r) {
	return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
var init_toConsumableArray = __esmMin((() => {
	init_arrayWithoutHoles();
	init_iterableToArray();
	init_unsupportedIterableToArray();
	init_nonIterableSpread();
}));
//#endregion
export { isPropValid as $, parsePath as A, o as B, createBrowserHistory as C, init_router as D, getPathContributingMatches as E, g as F, init_wrapNativeSuper as G, Slot$1 as H, init_signals_core_module as I, _assertThisInitialized as J, _inheritsLoose as K, j as L, stripBasename as M, _objectWithoutPropertiesLoose as N, invariant as O, init_objectWithoutPropertiesLoose as P, init_emotion_is_prop_valid_esm as Q, l as R, Action as S, createPath as T, init_dist$12 as U, y as V, _wrapNativeSuper as W, init_emotion_styled_browser_esm as X, init_assertThisInitialized as Y, styled as Z, $b27c684a33948c64$export$2f817fcdc4b89ae0 as _, _defineProperty as a, keyframes as at, init_LocalizedStringDictionary as b, Corner as c, init_emotion_element_f0de968e_browser_esm as ct, Thumb as d, createCache as dt, ClassNames as et, Viewport as f, init_emotion_cache_browser_esm as ft, init_dist$11 as g, init_import$2 as h, init_objectWithoutProperties as i, jsx$5 as it, resolveTo as j, joinPaths as k, Root as l, useTheme as lt, init_import$1 as m, init_extends as mt, init_toConsumableArray as n, css as nt, init_defineProperty as o, CacheProvider as ot, init_dist as p, _extends$1 as pt, init_inheritsLoose as q, _objectWithoutProperties as r, init_emotion_react_browser_esm as rt, init_import as s, ThemeProvider as st, _toConsumableArray as t, Global as tt, Scrollbar as u, withTheme as ut, init_LocalizedStringFormatter as v, createMemoryHistory as w, AbortedDeferredError as x, $a747a10fe70a57da$export$c17fa47878dc55b6 as y, n as z };
