import { a as __toESM, n as __esmMin, t as __commonJSMin } from "./runtime-XrdeG17s.js";
import { Nr as _storybook_global_react_default, Rr as init__storybook_global_react, f as _storybook_global_react_dom_default, h as init__storybook_global_react_dom, jr as Component } from "./runtime-CcKOLIX0.js";
import { i as init_popper, n as is, p as require_prop_types, r as Popper, t as init_esm } from "./runtime-BqOXI-Mx.js";
import { n as require_browser } from "./runtime-CoiBUi6G.js";
import { a as treeChanges, f as require_shallowequal, i as init_esm$1 } from "./runtime-Cc7K1eql.js";
import { o as require_cjs } from "./runtime-lhvBxTCZ.js";
//#region ../../node_modules/react-fast-compare/index.js
var require_react_fast_compare = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var hasElementType = typeof Element !== "undefined";
	var hasMap = typeof Map === "function";
	var hasSet = typeof Set === "function";
	var hasArrayBuffer = typeof ArrayBuffer === "function" && !!ArrayBuffer.isView;
	function equal(a, b) {
		if (a === b) return true;
		if (a && b && typeof a == "object" && typeof b == "object") {
			if (a.constructor !== b.constructor) return false;
			var length, i, keys;
			if (Array.isArray(a)) {
				length = a.length;
				if (length != b.length) return false;
				for (i = length; i-- !== 0;) if (!equal(a[i], b[i])) return false;
				return true;
			}
			var it;
			if (hasMap && a instanceof Map && b instanceof Map) {
				if (a.size !== b.size) return false;
				it = a.entries();
				while (!(i = it.next()).done) if (!b.has(i.value[0])) return false;
				it = a.entries();
				while (!(i = it.next()).done) if (!equal(i.value[1], b.get(i.value[0]))) return false;
				return true;
			}
			if (hasSet && a instanceof Set && b instanceof Set) {
				if (a.size !== b.size) return false;
				it = a.entries();
				while (!(i = it.next()).done) if (!b.has(i.value[0])) return false;
				return true;
			}
			if (hasArrayBuffer && ArrayBuffer.isView(a) && ArrayBuffer.isView(b)) {
				length = a.length;
				if (length != b.length) return false;
				for (i = length; i-- !== 0;) if (a[i] !== b[i]) return false;
				return true;
			}
			if (a.constructor === RegExp) return a.source === b.source && a.flags === b.flags;
			if (a.valueOf !== Object.prototype.valueOf && typeof a.valueOf === "function" && typeof b.valueOf === "function") return a.valueOf() === b.valueOf();
			if (a.toString !== Object.prototype.toString && typeof a.toString === "function" && typeof b.toString === "function") return a.toString() === b.toString();
			keys = Object.keys(a);
			length = keys.length;
			if (length !== Object.keys(b).length) return false;
			for (i = length; i-- !== 0;) if (!Object.prototype.hasOwnProperty.call(b, keys[i])) return false;
			if (hasElementType && a instanceof Element) return false;
			for (i = length; i-- !== 0;) {
				if ((keys[i] === "_owner" || keys[i] === "__v" || keys[i] === "__o") && a.$$typeof) continue;
				if (!equal(a[keys[i]], b[keys[i]])) return false;
			}
			return true;
		}
		return a !== a && b !== b;
	}
	module.exports = function isEqual(a, b) {
		try {
			return equal(a, b);
		} catch (error) {
			if ((error.message || "").match(/stack|recursion/i)) {
				console.warn("react-fast-compare cannot handle circular refs");
				return false;
			}
			throw error;
		}
	};
}));
//#endregion
//#region ../../node_modules/react-helmet-async/lib/index.module.js
function a() {
	return a = Object.assign || function(t) {
		for (var e = 1; e < arguments.length; e++) {
			var r = arguments[e];
			for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (t[n] = r[n]);
		}
		return t;
	}, a.apply(this, arguments);
}
function s(t, e) {
	t.prototype = Object.create(e.prototype), t.prototype.constructor = t, c(t, e);
}
function c(t, e) {
	return c = Object.setPrototypeOf || function(t, e) {
		return t.__proto__ = e, t;
	}, c(t, e);
}
function u(t, e) {
	if (null == t) return {};
	var r, n, i = {}, o = Object.keys(t);
	for (n = 0; n < o.length; n++) e.indexOf(r = o[n]) >= 0 || (i[r] = t[r]);
	return i;
}
var import_prop_types$1, import_react_fast_compare, import_browser, import_shallowequal, l, p, f, d, h, m, y, T, g, b, v, A, C, O, S, E, I, P, w, x, L, j, M, k, H, N, R, D, U, q, Y, B, K, _, z, F, G, W;
var init_index_module = __esmMin((() => {
	init__storybook_global_react();
	import_prop_types$1 = /* @__PURE__ */ __toESM(require_prop_types());
	import_react_fast_compare = /* @__PURE__ */ __toESM(require_react_fast_compare());
	import_browser = /* @__PURE__ */ __toESM(require_browser());
	import_shallowequal = /* @__PURE__ */ __toESM(require_shallowequal());
	l = {
		BASE: "base",
		BODY: "body",
		HEAD: "head",
		HTML: "html",
		LINK: "link",
		META: "meta",
		NOSCRIPT: "noscript",
		SCRIPT: "script",
		STYLE: "style",
		TITLE: "title",
		FRAGMENT: "Symbol(react.fragment)"
	};
	p = { rel: [
		"amphtml",
		"canonical",
		"alternate"
	] };
	f = { type: ["application/ld+json"] };
	d = {
		charset: "",
		name: ["robots", "description"],
		property: [
			"og:type",
			"og:title",
			"og:url",
			"og:image",
			"og:image:alt",
			"og:description",
			"twitter:url",
			"twitter:title",
			"twitter:description",
			"twitter:image",
			"twitter:image:alt",
			"twitter:card",
			"twitter:site"
		]
	};
	h = Object.keys(l).map(function(t) {
		return l[t];
	});
	m = {
		accesskey: "accessKey",
		charset: "charSet",
		class: "className",
		contenteditable: "contentEditable",
		contextmenu: "contextMenu",
		"http-equiv": "httpEquiv",
		itemprop: "itemProp",
		tabindex: "tabIndex"
	};
	y = Object.keys(m).reduce(function(t, e) {
		return t[m[e]] = e, t;
	}, {});
	T = function(t, e) {
		for (var r = t.length - 1; r >= 0; r -= 1) {
			var n = t[r];
			if (Object.prototype.hasOwnProperty.call(n, e)) return n[e];
		}
		return null;
	};
	g = function(t) {
		var e = T(t, l.TITLE), r = T(t, "titleTemplate");
		if (Array.isArray(e) && (e = e.join("")), r && e) return r.replace(/%s/g, function() {
			return e;
		});
		var n = T(t, "defaultTitle");
		return e || n || void 0;
	};
	b = function(t) {
		return T(t, "onChangeClientState") || function() {};
	};
	v = function(t, e) {
		return e.filter(function(e) {
			return void 0 !== e[t];
		}).map(function(e) {
			return e[t];
		}).reduce(function(t, e) {
			return a({}, t, e);
		}, {});
	};
	A = function(t, e) {
		return e.filter(function(t) {
			return void 0 !== t[l.BASE];
		}).map(function(t) {
			return t[l.BASE];
		}).reverse().reduce(function(e, r) {
			if (!e.length) for (var n = Object.keys(r), i = 0; i < n.length; i += 1) {
				var o = n[i].toLowerCase();
				if (-1 !== t.indexOf(o) && r[o]) return e.concat(r);
			}
			return e;
		}, []);
	};
	C = function(t, e, r) {
		var n = {};
		return r.filter(function(e) {
			return !!Array.isArray(e[t]) || (void 0 !== e[t] && console && "function" == typeof console.warn && console.warn("Helmet: " + t + " should be of type \"Array\". Instead found type \"" + typeof e[t] + "\""), !1);
		}).map(function(e) {
			return e[t];
		}).reverse().reduce(function(t, r) {
			var i = {};
			r.filter(function(t) {
				for (var r, o = Object.keys(t), a = 0; a < o.length; a += 1) {
					var s = o[a], c = s.toLowerCase();
					-1 === e.indexOf(c) || "rel" === r && "canonical" === t[r].toLowerCase() || "rel" === c && "stylesheet" === t[c].toLowerCase() || (r = c), -1 === e.indexOf(s) || "innerHTML" !== s && "cssText" !== s && "itemprop" !== s || (r = s);
				}
				if (!r || !t[r]) return !1;
				var u = t[r].toLowerCase();
				return n[r] || (n[r] = {}), i[r] || (i[r] = {}), !n[r][u] && (i[r][u] = !0, !0);
			}).reverse().forEach(function(e) {
				return t.push(e);
			});
			for (var o = Object.keys(i), s = 0; s < o.length; s += 1) {
				var c = o[s];
				n[c] = a({}, n[c], i[c]);
			}
			return t;
		}, []).reverse();
	};
	O = function(t, e) {
		if (Array.isArray(t) && t.length) {
			for (var r = 0; r < t.length; r += 1) if (t[r][e]) return !0;
		}
		return !1;
	};
	S = function(t) {
		return Array.isArray(t) ? t.join("") : t;
	};
	E = function(t, e) {
		return Array.isArray(t) ? t.reduce(function(t, r) {
			return function(t, e) {
				for (var r = Object.keys(t), n = 0; n < r.length; n += 1) if (e[r[n]] && e[r[n]].includes(t[r[n]])) return !0;
				return !1;
			}(r, e) ? t.priority.push(r) : t.default.push(r), t;
		}, {
			priority: [],
			default: []
		}) : { default: t };
	};
	I = function(t, e) {
		var r;
		return a({}, t, ((r = {})[e] = void 0, r));
	};
	P = [
		l.NOSCRIPT,
		l.SCRIPT,
		l.STYLE
	];
	w = function(t, e) {
		return void 0 === e && (e = !0), !1 === e ? String(t) : String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
	};
	x = function(t) {
		return Object.keys(t).reduce(function(e, r) {
			var n = void 0 !== t[r] ? r + "=\"" + t[r] + "\"" : "" + r;
			return e ? e + " " + n : n;
		}, "");
	};
	L = function(t, e) {
		return void 0 === e && (e = {}), Object.keys(t).reduce(function(e, r) {
			return e[m[r] || r] = t[r], e;
		}, e);
	};
	j = function(e, r) {
		return r.map(function(r, n) {
			var i, o = ((i = { key: n })["data-rh"] = !0, i);
			return Object.keys(r).forEach(function(t) {
				var e = m[t] || t;
				"innerHTML" === e || "cssText" === e ? o.dangerouslySetInnerHTML = { __html: r.innerHTML || r.cssText } : o[e] = r[t];
			}), _storybook_global_react_default.createElement(e, o);
		});
	};
	M = function(e, r, n) {
		switch (e) {
			case l.TITLE: return {
				toComponent: function() {
					return n = r.titleAttributes, (i = { key: e = r.title })["data-rh"] = !0, o = L(n, i), [_storybook_global_react_default.createElement(l.TITLE, o, e)];
					var e, n, i, o;
				},
				toString: function() {
					return function(t, e, r, n) {
						var i = x(r), o = S(e);
						return i ? "<" + t + " data-rh=\"true\" " + i + ">" + w(o, n) + "</" + t + ">" : "<" + t + " data-rh=\"true\">" + w(o, n) + "</" + t + ">";
					}(e, r.title, r.titleAttributes, n);
				}
			};
			case "bodyAttributes":
			case "htmlAttributes": return {
				toComponent: function() {
					return L(r);
				},
				toString: function() {
					return x(r);
				}
			};
			default: return {
				toComponent: function() {
					return j(e, r);
				},
				toString: function() {
					return function(t, e, r) {
						return e.reduce(function(e, n) {
							var i = Object.keys(n).filter(function(t) {
								return !("innerHTML" === t || "cssText" === t);
							}).reduce(function(t, e) {
								var i = void 0 === n[e] ? e : e + "=\"" + w(n[e], r) + "\"";
								return t ? t + " " + i : i;
							}, ""), o = n.innerHTML || n.cssText || "", a = -1 === P.indexOf(t);
							return e + "<" + t + " data-rh=\"true\" " + i + (a ? "/>" : ">" + o + "</" + t + ">");
						}, "");
					}(e, r, n);
				}
			};
		}
	};
	k = function(t) {
		var e = t.baseTag, r = t.bodyAttributes, n = t.encode, i = t.htmlAttributes, o = t.noscriptTags, a = t.styleTags, s = t.title, c = void 0 === s ? "" : s, u = t.titleAttributes, h = t.linkTags, m = t.metaTags, y = t.scriptTags, T = {
			toComponent: function() {},
			toString: function() {
				return "";
			}
		};
		if (t.prioritizeSeoTags) {
			var g = function(t) {
				var e = t.linkTags, r = t.scriptTags, n = t.encode, i = E(t.metaTags, d), o = E(e, p), a = E(r, f);
				return {
					priorityMethods: {
						toComponent: function() {
							return [].concat(j(l.META, i.priority), j(l.LINK, o.priority), j(l.SCRIPT, a.priority));
						},
						toString: function() {
							return M(l.META, i.priority, n) + " " + M(l.LINK, o.priority, n) + " " + M(l.SCRIPT, a.priority, n);
						}
					},
					metaTags: i.default,
					linkTags: o.default,
					scriptTags: a.default
				};
			}(t);
			T = g.priorityMethods, h = g.linkTags, m = g.metaTags, y = g.scriptTags;
		}
		return {
			priority: T,
			base: M(l.BASE, e, n),
			bodyAttributes: M("bodyAttributes", r, n),
			htmlAttributes: M("htmlAttributes", i, n),
			link: M(l.LINK, h, n),
			meta: M(l.META, m, n),
			noscript: M(l.NOSCRIPT, o, n),
			script: M(l.SCRIPT, y, n),
			style: M(l.STYLE, a, n),
			title: M(l.TITLE, {
				title: c,
				titleAttributes: u
			}, n)
		};
	};
	H = [];
	N = function(t, e) {
		var r = this;
		void 0 === e && (e = "undefined" != typeof document), this.instances = [], this.value = {
			setHelmet: function(t) {
				r.context.helmet = t;
			},
			helmetInstances: {
				get: function() {
					return r.canUseDOM ? H : r.instances;
				},
				add: function(t) {
					(r.canUseDOM ? H : r.instances).push(t);
				},
				remove: function(t) {
					var e = (r.canUseDOM ? H : r.instances).indexOf(t);
					(r.canUseDOM ? H : r.instances).splice(e, 1);
				}
			}
		}, this.context = t, this.canUseDOM = e, e || (t.helmet = k({
			baseTag: [],
			bodyAttributes: {},
			encodeSpecialCharacters: !0,
			htmlAttributes: {},
			linkTags: [],
			metaTags: [],
			noscriptTags: [],
			scriptTags: [],
			styleTags: [],
			title: "",
			titleAttributes: {}
		}));
	};
	R = _storybook_global_react_default.createContext({});
	D = import_prop_types$1.default.shape({
		setHelmet: import_prop_types$1.default.func,
		helmetInstances: import_prop_types$1.default.shape({
			get: import_prop_types$1.default.func,
			add: import_prop_types$1.default.func,
			remove: import_prop_types$1.default.func
		})
	});
	U = "undefined" != typeof document;
	q = /*#__PURE__*/ function(e) {
		function r(t) {
			var n;
			return (n = e.call(this, t) || this).helmetData = new N(n.props.context, r.canUseDOM), n;
		}
		return s(r, e), r.prototype.render = function() {
			/*#__PURE__*/ return _storybook_global_react_default.createElement(R.Provider, { value: this.helmetData.value }, this.props.children);
		}, r;
	}(Component);
	q.canUseDOM = U, q.propTypes = {
		context: import_prop_types$1.default.shape({ helmet: import_prop_types$1.default.shape() }),
		children: import_prop_types$1.default.node.isRequired
	}, q.defaultProps = { context: {} }, q.displayName = "HelmetProvider";
	Y = function(t, e) {
		var r, n = document.head || document.querySelector(l.HEAD), i = n.querySelectorAll(t + "[data-rh]"), o = [].slice.call(i), a = [];
		return e && e.length && e.forEach(function(e) {
			var n = document.createElement(t);
			for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && ("innerHTML" === i ? n.innerHTML = e.innerHTML : "cssText" === i ? n.styleSheet ? n.styleSheet.cssText = e.cssText : n.appendChild(document.createTextNode(e.cssText)) : n.setAttribute(i, void 0 === e[i] ? "" : e[i]));
			n.setAttribute("data-rh", "true"), o.some(function(t, e) {
				return r = e, n.isEqualNode(t);
			}) ? o.splice(r, 1) : a.push(n);
		}), o.forEach(function(t) {
			return t.parentNode.removeChild(t);
		}), a.forEach(function(t) {
			return n.appendChild(t);
		}), {
			oldTags: o,
			newTags: a
		};
	};
	B = function(t, e) {
		var r = document.getElementsByTagName(t)[0];
		if (r) {
			for (var n = r.getAttribute("data-rh"), i = n ? n.split(",") : [], o = [].concat(i), a = Object.keys(e), s = 0; s < a.length; s += 1) {
				var c = a[s], u = e[c] || "";
				r.getAttribute(c) !== u && r.setAttribute(c, u), -1 === i.indexOf(c) && i.push(c);
				var l = o.indexOf(c);
				-1 !== l && o.splice(l, 1);
			}
			for (var p = o.length - 1; p >= 0; p -= 1) r.removeAttribute(o[p]);
			i.length === o.length ? r.removeAttribute("data-rh") : r.getAttribute("data-rh") !== a.join(",") && r.setAttribute("data-rh", a.join(","));
		}
	};
	K = function(t, e) {
		var r = t.baseTag, n = t.htmlAttributes, i = t.linkTags, o = t.metaTags, a = t.noscriptTags, s = t.onChangeClientState, c = t.scriptTags, u = t.styleTags, p = t.title, f = t.titleAttributes;
		B(l.BODY, t.bodyAttributes), B(l.HTML, n), function(t, e) {
			void 0 !== t && document.title !== t && (document.title = S(t)), B(l.TITLE, e);
		}(p, f);
		var d = {
			baseTag: Y(l.BASE, r),
			linkTags: Y(l.LINK, i),
			metaTags: Y(l.META, o),
			noscriptTags: Y(l.NOSCRIPT, a),
			scriptTags: Y(l.SCRIPT, c),
			styleTags: Y(l.STYLE, u)
		}, h = {}, m = {};
		Object.keys(d).forEach(function(t) {
			var e = d[t], r = e.newTags, n = e.oldTags;
			r.length && (h[t] = r), n.length && (m[t] = d[t].oldTags);
		}), e && e(), s(t, h, m);
	};
	_ = null;
	z = /*#__PURE__*/ function(t) {
		function e() {
			for (var e, r = arguments.length, n = new Array(r), i = 0; i < r; i++) n[i] = arguments[i];
			return (e = t.call.apply(t, [this].concat(n)) || this).rendered = !1, e;
		}
		s(e, t);
		var r = e.prototype;
		return r.shouldComponentUpdate = function(t) {
			return !(0, import_shallowequal.default)(t, this.props);
		}, r.componentDidUpdate = function() {
			this.emitChange();
		}, r.componentWillUnmount = function() {
			this.props.context.helmetInstances.remove(this), this.emitChange();
		}, r.emitChange = function() {
			var t, e, r = this.props.context, n = r.setHelmet, i = null, o = (t = r.helmetInstances.get().map(function(t) {
				var e = a({}, t.props);
				return delete e.context, e;
			}), {
				baseTag: A(["href"], t),
				bodyAttributes: v("bodyAttributes", t),
				defer: T(t, "defer"),
				encode: T(t, "encodeSpecialCharacters"),
				htmlAttributes: v("htmlAttributes", t),
				linkTags: C(l.LINK, ["rel", "href"], t),
				metaTags: C(l.META, [
					"name",
					"charset",
					"http-equiv",
					"property",
					"itemprop"
				], t),
				noscriptTags: C(l.NOSCRIPT, ["innerHTML"], t),
				onChangeClientState: b(t),
				scriptTags: C(l.SCRIPT, ["src", "innerHTML"], t),
				styleTags: C(l.STYLE, ["cssText"], t),
				title: g(t),
				titleAttributes: v("titleAttributes", t),
				prioritizeSeoTags: O(t, "prioritizeSeoTags")
			});
			q.canUseDOM ? (e = o, _ && cancelAnimationFrame(_), e.defer ? _ = requestAnimationFrame(function() {
				K(e, function() {
					_ = null;
				});
			}) : (K(e), _ = null)) : k && (i = k(o)), n(i);
		}, r.init = function() {
			this.rendered || (this.rendered = !0, this.props.context.helmetInstances.add(this), this.emitChange());
		}, r.render = function() {
			return this.init(), null;
		}, e;
	}(Component);
	z.propTypes = { context: D.isRequired }, z.displayName = "HelmetDispatcher";
	F = ["children"];
	G = ["children"];
	W = /*#__PURE__*/ function(e) {
		function r() {
			return e.apply(this, arguments) || this;
		}
		s(r, e);
		var o = r.prototype;
		return o.shouldComponentUpdate = function(t) {
			return !(0, import_react_fast_compare.default)(I(this.props, "helmetData"), I(t, "helmetData"));
		}, o.mapNestedChildrenToProps = function(t, e) {
			if (!e) return null;
			switch (t.type) {
				case l.SCRIPT:
				case l.NOSCRIPT: return { innerHTML: e };
				case l.STYLE: return { cssText: e };
				default: throw new Error("<" + t.type + " /> elements are self-closing and can not contain children. Refer to our API for more information.");
			}
		}, o.flattenArrayTypeChildren = function(t) {
			var e, r = t.child, n = t.arrayTypeChildren;
			return a({}, n, ((e = {})[r.type] = [].concat(n[r.type] || [], [a({}, t.newChildProps, this.mapNestedChildrenToProps(r, t.nestedChildren))]), e));
		}, o.mapObjectTypeChildren = function(t) {
			var e, r, n = t.child, i = t.newProps, o = t.newChildProps, s = t.nestedChildren;
			switch (n.type) {
				case l.TITLE: return a({}, i, ((e = {})[n.type] = s, e.titleAttributes = a({}, o), e));
				case l.BODY: return a({}, i, { bodyAttributes: a({}, o) });
				case l.HTML: return a({}, i, { htmlAttributes: a({}, o) });
				default: return a({}, i, ((r = {})[n.type] = a({}, o), r));
			}
		}, o.mapArrayTypeChildrenToProps = function(t, e) {
			var r = a({}, e);
			return Object.keys(t).forEach(function(e) {
				var n;
				r = a({}, r, ((n = {})[e] = t[e], n));
			}), r;
		}, o.warnOnInvalidChildren = function(t, e) {
			return (0, import_browser.default)(h.some(function(e) {
				return t.type === e;
			}), "function" == typeof t.type ? "You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information." : "Only elements types " + h.join(", ") + " are allowed. Helmet does not support rendering <" + t.type + "> elements. Refer to our API for more information."), (0, import_browser.default)(!e || "string" == typeof e || Array.isArray(e) && !e.some(function(t) {
				return "string" != typeof t;
			}), "Helmet expects a string as a child of <" + t.type + ">. Did you forget to wrap your children in braces? ( <" + t.type + ">{``}</" + t.type + "> ) Refer to our API for more information."), !0;
		}, o.mapChildrenToProps = function(e, r) {
			var n = this, i = {};
			return _storybook_global_react_default.Children.forEach(e, function(t) {
				if (t && t.props) {
					var e = t.props, o = e.children, a = u(e, F), s = Object.keys(a).reduce(function(t, e) {
						return t[y[e] || e] = a[e], t;
					}, {}), c = t.type;
					switch ("symbol" == typeof c ? c = c.toString() : n.warnOnInvalidChildren(t, o), c) {
						case l.FRAGMENT:
							r = n.mapChildrenToProps(o, r);
							break;
						case l.LINK:
						case l.META:
						case l.NOSCRIPT:
						case l.SCRIPT:
						case l.STYLE:
							i = n.flattenArrayTypeChildren({
								child: t,
								arrayTypeChildren: i,
								newChildProps: s,
								nestedChildren: o
							});
							break;
						default: r = n.mapObjectTypeChildren({
							child: t,
							newProps: r,
							newChildProps: s,
							nestedChildren: o
						});
					}
				}
			}), this.mapArrayTypeChildrenToProps(i, r);
		}, o.render = function() {
			var e = this.props, r = e.children, n = u(e, G), i = a({}, n), o = n.helmetData;
			return r && (i = this.mapChildrenToProps(r, i)), !o || o instanceof N || (o = new N(o.context, o.instances)), o ? /*#__PURE__*/ _storybook_global_react_default.createElement(z, a({}, i, {
				context: o.value,
				helmetData: void 0
			})) : /*#__PURE__*/ _storybook_global_react_default.createElement(R.Consumer, null, function(e) {
				/*#__PURE__*/ return _storybook_global_react_default.createElement(z, a({}, i, { context: e }));
			});
		}, r;
	}(Component);
	W.propTypes = {
		base: import_prop_types$1.default.object,
		bodyAttributes: import_prop_types$1.default.object,
		children: import_prop_types$1.default.oneOfType([import_prop_types$1.default.arrayOf(import_prop_types$1.default.node), import_prop_types$1.default.node]),
		defaultTitle: import_prop_types$1.default.string,
		defer: import_prop_types$1.default.bool,
		encodeSpecialCharacters: import_prop_types$1.default.bool,
		htmlAttributes: import_prop_types$1.default.object,
		link: import_prop_types$1.default.arrayOf(import_prop_types$1.default.object),
		meta: import_prop_types$1.default.arrayOf(import_prop_types$1.default.object),
		noscript: import_prop_types$1.default.arrayOf(import_prop_types$1.default.object),
		onChangeClientState: import_prop_types$1.default.func,
		script: import_prop_types$1.default.arrayOf(import_prop_types$1.default.object),
		style: import_prop_types$1.default.arrayOf(import_prop_types$1.default.object),
		title: import_prop_types$1.default.string,
		titleAttributes: import_prop_types$1.default.object,
		titleTemplate: import_prop_types$1.default.string,
		prioritizeSeoTags: import_prop_types$1.default.bool,
		helmetData: import_prop_types$1.default.object
	}, W.defaultProps = {
		defer: !0,
		encodeSpecialCharacters: !0,
		prioritizeSeoTags: !1
	}, W.displayName = "Helmet";
}));
//#endregion
//#region ../../node_modules/react-innertext/index.js
var require_react_innertext = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var hasProps = function(jsx) {
		return Object.prototype.hasOwnProperty.call(jsx, "props");
	};
	var reduceJsxToString = function(previous, current) {
		return previous + innerText(current);
	};
	var innerText = function(jsx) {
		if (jsx === null || typeof jsx === "boolean" || typeof jsx === "undefined") return "";
		if (typeof jsx === "number") return jsx.toString();
		if (typeof jsx === "string") return jsx;
		if (Array.isArray(jsx)) return jsx.reduce(reduceJsxToString, "");
		if (hasProps(jsx) && Object.prototype.hasOwnProperty.call(jsx.props, "children")) return innerText(jsx.props.children);
		return "";
	};
	innerText.default = innerText;
	module.exports = innerText;
}));
//#endregion
//#region ../../node_modules/react-floater/es/index.js
function ownKeys(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread2(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
			_defineProperty(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function _classCallCheck(instance, Constructor) {
	if (!(instance instanceof Constructor)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(target, props) {
	for (var i = 0; i < props.length; i++) {
		var descriptor = props[i];
		descriptor.enumerable = descriptor.enumerable || false;
		descriptor.configurable = true;
		if ("value" in descriptor) descriptor.writable = true;
		Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
	}
}
function _createClass(Constructor, protoProps, staticProps) {
	if (protoProps) _defineProperties(Constructor.prototype, protoProps);
	if (staticProps) _defineProperties(Constructor, staticProps);
	Object.defineProperty(Constructor, "prototype", { writable: false });
	return Constructor;
}
function _defineProperty(obj, key, value) {
	key = _toPropertyKey(key);
	if (key in obj) Object.defineProperty(obj, key, {
		value,
		enumerable: true,
		configurable: true,
		writable: true
	});
	else obj[key] = value;
	return obj;
}
function _inherits(subClass, superClass) {
	if (typeof superClass !== "function" && superClass !== null) throw new TypeError("Super expression must either be null or a function");
	subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: {
		value: subClass,
		writable: true,
		configurable: true
	} });
	Object.defineProperty(subClass, "prototype", { writable: false });
	if (superClass) _setPrototypeOf(subClass, superClass);
}
function _getPrototypeOf(o) {
	_getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) {
		return o.__proto__ || Object.getPrototypeOf(o);
	};
	return _getPrototypeOf(o);
}
function _setPrototypeOf(o, p) {
	_setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) {
		o.__proto__ = p;
		return o;
	};
	return _setPrototypeOf(o, p);
}
function _isNativeReflectConstruct() {
	if (typeof Reflect === "undefined" || !Reflect.construct) return false;
	if (Reflect.construct.sham) return false;
	if (typeof Proxy === "function") return true;
	try {
		Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
		return true;
	} catch (e) {
		return false;
	}
}
function _objectWithoutPropertiesLoose(source, excluded) {
	if (source == null) return {};
	var target = {};
	var sourceKeys = Object.keys(source);
	var key, i;
	for (i = 0; i < sourceKeys.length; i++) {
		key = sourceKeys[i];
		if (excluded.indexOf(key) >= 0) continue;
		target[key] = source[key];
	}
	return target;
}
function _objectWithoutProperties(source, excluded) {
	if (source == null) return {};
	var target = _objectWithoutPropertiesLoose(source, excluded);
	var key, i;
	if (Object.getOwnPropertySymbols) {
		var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
		for (i = 0; i < sourceSymbolKeys.length; i++) {
			key = sourceSymbolKeys[i];
			if (excluded.indexOf(key) >= 0) continue;
			if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
			target[key] = source[key];
		}
	}
	return target;
}
function _assertThisInitialized(self) {
	if (self === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
	return self;
}
function _possibleConstructorReturn(self, call) {
	if (call && (typeof call === "object" || typeof call === "function")) return call;
	else if (call !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
	return _assertThisInitialized(self);
}
function _createSuper(Derived) {
	var hasNativeReflectConstruct = _isNativeReflectConstruct();
	return function _createSuperInternal() {
		var Super = _getPrototypeOf(Derived), result;
		if (hasNativeReflectConstruct) {
			var NewTarget = _getPrototypeOf(this).constructor;
			result = Reflect.construct(Super, arguments, NewTarget);
		} else result = Super.apply(this, arguments);
		return _possibleConstructorReturn(this, result);
	};
}
function _toPrimitive(input, hint) {
	if (typeof input !== "object" || input === null) return input;
	var prim = input[Symbol.toPrimitive];
	if (prim !== void 0) {
		var res = prim.call(input, hint || "default");
		if (typeof res !== "object") return res;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return (hint === "string" ? String : Number)(input);
}
function _toPropertyKey(arg) {
	var key = _toPrimitive(arg, "string");
	return typeof key === "symbol" ? key : String(key);
}
function propIsRequired(condition, props, propName, componentName) {
	if (typeof condition === "boolean") return condition;
	if (typeof condition === "function") return condition(props, propName, componentName);
	if (Boolean(condition) === true) return Boolean(condition);
	return false;
}
function propExists(props, propName) {
	return Object.hasOwnProperty.call(props, propName);
}
function missingPropError(props, propName, componentName, message) {
	if (message) return new Error(message);
	return new Error("Required ".concat(props[propName], " `").concat(propName, "` was not specified in `").concat(componentName, "`."));
}
function guardAgainstInvalidArgTypes(typeValidator, message) {
	if (typeof typeValidator !== "function") throw new TypeError(VALIDATOR_ARG_ERROR_MESSAGE);
	if (Boolean(message) && typeof message !== "string") throw new TypeError(MESSAGE_ARG_ERROR_MESSAGE);
}
function isRequiredIf(typeValidator, condition, message) {
	guardAgainstInvalidArgTypes(typeValidator, message);
	return function(props, propName, componentName) {
		for (var _len = arguments.length, rest = new Array(_len > 3 ? _len - 3 : 0), _key = 3; _key < _len; _key++) rest[_key - 3] = arguments[_key];
		if (propIsRequired(condition, props, propName, componentName)) {
			if (propExists(props, propName)) return typeValidator.apply(void 0, [
				props,
				propName,
				componentName
			].concat(rest));
			return missingPropError(props, propName, componentName, message);
		}
		return typeValidator.apply(void 0, [
			props,
			propName,
			componentName
		].concat(rest));
	};
}
function canUseDOM() {
	return !!(typeof window !== "undefined" && window.document && window.document.createElement);
}
function isMobile() {
	return "ontouchstart" in window && /Mobi/.test(navigator.userAgent);
}
/**
* Log method calls if debug is enabled
*
* @private
* @param {Object}       arg
* @param {string}       arg.title    - The title the logger was called from
* @param {Object|Array} [arg.data]   - The data to be logged
* @param {boolean}      [arg.warn]  - If true, the message will be a warning
* @param {boolean}      [arg.debug] - Nothing will be logged unless debug is true
*/ function log(_ref) {
	var title = _ref.title, data = _ref.data, _ref$warn = _ref.warn, warn = _ref$warn === void 0 ? false : _ref$warn, _ref$debug = _ref.debug, debug = _ref$debug === void 0 ? false : _ref$debug;
	var logFn = warn ? console.warn || console.error : console.log;
	if (debug && title && data) {
		console.groupCollapsed("%creact-floater: ".concat(title), "color: #9b00ff; font-weight: bold; font-size: 12px;");
		if (Array.isArray(data)) data.forEach(function(d) {
			if (is.plainObject(d) && d.key) logFn.apply(console, [d.key, d.value]);
			else logFn.apply(console, [d]);
		});
		else logFn.apply(console, [data]);
		console.groupEnd();
	}
}
function on(element, event, cb) {
	var capture = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
	element.addEventListener(event, cb, capture);
}
function off(element, event, cb) {
	var capture = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
	element.removeEventListener(event, cb, capture);
}
function once(element, event, cb) {
	var capture = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
	var _nextCB = function nextCB(e) {
		cb(e);
		off(element, event, _nextCB);
	};
	on(element, event, _nextCB, capture);
}
function noop() {}
function FloaterCloseBtn(_ref) {
	var handleClick = _ref.handleClick, styles = _ref.styles;
	var color = styles.color, height = styles.height, width = styles.width, style = _objectWithoutProperties(styles, _excluded$1);
	return /*#__PURE__*/ _storybook_global_react_default.createElement("button", {
		"aria-label": "close",
		onClick: handleClick,
		style,
		type: "button"
	}, /*#__PURE__*/ _storybook_global_react_default.createElement("svg", {
		width: "".concat(width, "px"),
		height: "".concat(height, "px"),
		viewBox: "0 0 18 18",
		version: "1.1",
		xmlns: "http://www.w3.org/2000/svg",
		preserveAspectRatio: "xMidYMid"
	}, /*#__PURE__*/ _storybook_global_react_default.createElement("g", null, /*#__PURE__*/ _storybook_global_react_default.createElement("path", {
		d: "M8.13911129,9.00268191 L0.171521827,17.0258467 C-0.0498027049,17.248715 -0.0498027049,17.6098394 0.171521827,17.8327545 C0.28204354,17.9443526 0.427188206,17.9998706 0.572051765,17.9998706 C0.71714958,17.9998706 0.862013139,17.9443526 0.972581703,17.8327545 L9.0000937,9.74924618 L17.0276057,17.8327545 C17.1384085,17.9443526 17.2832721,17.9998706 17.4281356,17.9998706 C17.5729992,17.9998706 17.718097,17.9443526 17.8286656,17.8327545 C18.0499901,17.6098862 18.0499901,17.2487618 17.8286656,17.0258467 L9.86135722,9.00268191 L17.8340066,0.973848225 C18.0553311,0.750979934 18.0553311,0.389855532 17.8340066,0.16694039 C17.6126821,-0.0556467968 17.254037,-0.0556467968 17.0329467,0.16694039 L9.00042166,8.25611765 L0.967006424,0.167268345 C0.745681892,-0.0553188426 0.387317931,-0.0553188426 0.165993399,0.167268345 C-0.0553311331,0.390136635 -0.0553311331,0.751261038 0.165993399,0.974176179 L8.13920499,9.00268191 L8.13911129,9.00268191 Z",
		fill: color
	}))));
}
function FloaterContainer(_ref) {
	var content = _ref.content, footer = _ref.footer, handleClick = _ref.handleClick, open = _ref.open, positionWrapper = _ref.positionWrapper, showCloseButton = _ref.showCloseButton, title = _ref.title, styles = _ref.styles;
	var output = { content: /*#__PURE__*/ _storybook_global_react_default.isValidElement(content) ? content : /*#__PURE__*/ _storybook_global_react_default.createElement("div", {
		className: "__floater__content",
		style: styles.content
	}, content) };
	if (title) output.title = /*#__PURE__*/ _storybook_global_react_default.isValidElement(title) ? title : /*#__PURE__*/ _storybook_global_react_default.createElement("div", {
		className: "__floater__title",
		style: styles.title
	}, title);
	if (footer) output.footer = /*#__PURE__*/ _storybook_global_react_default.isValidElement(footer) ? footer : /*#__PURE__*/ _storybook_global_react_default.createElement("div", {
		className: "__floater__footer",
		style: styles.footer
	}, footer);
	if ((showCloseButton || positionWrapper) && !is["boolean"](open)) output.close = /*#__PURE__*/ _storybook_global_react_default.createElement(FloaterCloseBtn, {
		styles: styles.close,
		handleClick
	});
	return /*#__PURE__*/ _storybook_global_react_default.createElement("div", {
		className: "__floater__container",
		style: styles.container
	}, output.close, output.title, output.content, output.footer);
}
function getStyles(styles) {
	var options = (0, import_cjs.default)(defaultOptions, styles.options || {});
	return {
		wrapper: {
			cursor: "help",
			display: "inline-flex",
			flexDirection: "column",
			zIndex: options.zIndex
		},
		wrapperPosition: {
			left: -1e3,
			position: "absolute",
			top: -1e3,
			visibility: "hidden"
		},
		floater: {
			display: "inline-block",
			filter: "drop-shadow(0 0 3px rgba(0, 0, 0, 0.3))",
			maxWidth: 300,
			opacity: 0,
			position: "relative",
			transition: "opacity 0.3s",
			visibility: "hidden",
			zIndex: options.zIndex
		},
		floaterOpening: {
			opacity: 1,
			visibility: "visible"
		},
		floaterWithAnimation: {
			opacity: 1,
			transition: "opacity 0.3s, transform 0.2s",
			visibility: "visible"
		},
		floaterWithComponent: { maxWidth: "100%" },
		floaterClosing: {
			opacity: 0,
			visibility: "visible"
		},
		floaterCentered: {
			left: "50%",
			position: "fixed",
			top: "50%",
			transform: "translate(-50%, -50%)"
		},
		container: {
			backgroundColor: "#fff",
			color: "#666",
			minHeight: 60,
			minWidth: 200,
			padding: 20,
			position: "relative",
			zIndex: 10
		},
		title: {
			borderBottom: "1px solid #555",
			color: "#555",
			fontSize: 18,
			marginBottom: 5,
			paddingBottom: 6,
			paddingRight: 18
		},
		content: { fontSize: 15 },
		close: {
			backgroundColor: "transparent",
			border: 0,
			borderRadius: 0,
			color: "#555",
			fontSize: 0,
			height: 15,
			outline: "none",
			padding: 10,
			position: "absolute",
			right: 0,
			top: 0,
			width: 15,
			WebkitAppearance: "none"
		},
		footer: {
			borderTop: "1px solid #ccc",
			fontSize: 13,
			marginTop: 10,
			paddingTop: 5
		},
		arrow: {
			color: "#fff",
			display: "inline-flex",
			length: 16,
			margin: 8,
			position: "absolute",
			spread: 32
		},
		options
	};
}
var import_prop_types, import_cjs, DEFAULTS, VALIDATOR_ARG_ERROR_MESSAGE, MESSAGE_ARG_ERROR_MESSAGE, STATUS, isReact16, ReactFloaterPortal, FloaterArrow, _excluded$1, Floater, ReactFloaterWrapper, defaultOptions, _excluded, POSITIONING_PROPS, ReactFloater;
var init_es = __esmMin((() => {
	init__storybook_global_react();
	import_prop_types = /* @__PURE__ */ __toESM(require_prop_types());
	init_popper();
	import_cjs = /* @__PURE__ */ __toESM(require_cjs());
	init_esm();
	init_esm$1();
	init__storybook_global_react_dom();
	DEFAULTS = {
		flip: { padding: 20 },
		preventOverflow: { padding: 10 }
	};
	VALIDATOR_ARG_ERROR_MESSAGE = "The typeValidator argument must be a function with the signature function(props, propName, componentName).";
	MESSAGE_ARG_ERROR_MESSAGE = "The error message is optional, but must be a string if provided.";
	STATUS = {
		INIT: "init",
		IDLE: "idle",
		OPENING: "opening",
		OPEN: "open",
		CLOSING: "closing",
		ERROR: "error"
	};
	isReact16 = _storybook_global_react_dom_default.createPortal !== void 0;
	ReactFloaterPortal = /*#__PURE__*/ function(_React$Component) {
		_inherits(ReactFloaterPortal, _React$Component);
		var _super = _createSuper(ReactFloaterPortal);
		function ReactFloaterPortal() {
			_classCallCheck(this, ReactFloaterPortal);
			return _super.apply(this, arguments);
		}
		_createClass(ReactFloaterPortal, [
			{
				key: "componentDidMount",
				value: function componentDidMount() {
					if (!canUseDOM()) return;
					if (!this.node) this.appendNode();
					if (!isReact16) this.renderPortal();
				}
			},
			{
				key: "componentDidUpdate",
				value: function componentDidUpdate() {
					if (!canUseDOM()) return;
					if (!isReact16) this.renderPortal();
				}
			},
			{
				key: "componentWillUnmount",
				value: function componentWillUnmount() {
					if (!canUseDOM() || !this.node) return;
					if (!isReact16) _storybook_global_react_dom_default.unmountComponentAtNode(this.node);
					if (this.node && this.node.parentNode === document.body) {
						document.body.removeChild(this.node);
						this.node = void 0;
					}
				}
			},
			{
				key: "appendNode",
				value: function appendNode() {
					var _this$props = this.props, id = _this$props.id, zIndex = _this$props.zIndex;
					if (!this.node) {
						this.node = document.createElement("div");
						/* istanbul ignore else */ if (id) this.node.id = id;
						if (zIndex) this.node.style.zIndex = zIndex;
						document.body.appendChild(this.node);
					}
				}
			},
			{
				key: "renderPortal",
				value: function renderPortal() {
					if (!canUseDOM()) return null;
					var _this$props2 = this.props, children = _this$props2.children, setRef = _this$props2.setRef;
					if (!this.node) this.appendNode();
					/* istanbul ignore else */ if (isReact16) return /*#__PURE__*/ _storybook_global_react_dom_default.createPortal(children, this.node);
					setRef(_storybook_global_react_dom_default.unstable_renderSubtreeIntoContainer(this, children.length > 1 ? /*#__PURE__*/ _storybook_global_react_default.createElement("div", null, children) : children[0], this.node));
					return null;
				}
			},
			{
				key: "renderReact16",
				value: function renderReact16() {
					var _this$props3 = this.props, hasChildren = _this$props3.hasChildren, placement = _this$props3.placement, target = _this$props3.target;
					if (!hasChildren) {
						if (target || placement === "center") return this.renderPortal();
						return null;
					}
					return this.renderPortal();
				}
			},
			{
				key: "render",
				value: function render() {
					if (!isReact16) return null;
					return this.renderReact16();
				}
			}
		]);
		return ReactFloaterPortal;
	}(_storybook_global_react_default.Component);
	_defineProperty(ReactFloaterPortal, "propTypes", {
		children: import_prop_types.default.oneOfType([import_prop_types.default.element, import_prop_types.default.array]),
		hasChildren: import_prop_types.default.bool,
		id: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number]),
		placement: import_prop_types.default.string,
		setRef: import_prop_types.default.func.isRequired,
		target: import_prop_types.default.oneOfType([import_prop_types.default.object, import_prop_types.default.string]),
		zIndex: import_prop_types.default.number
	});
	FloaterArrow = /*#__PURE__*/ function(_React$Component) {
		_inherits(FloaterArrow, _React$Component);
		var _super = _createSuper(FloaterArrow);
		function FloaterArrow() {
			_classCallCheck(this, FloaterArrow);
			return _super.apply(this, arguments);
		}
		_createClass(FloaterArrow, [{
			key: "parentStyle",
			get: function get() {
				var _this$props = this.props, placement = _this$props.placement;
				var length = _this$props.styles.arrow.length;
				var arrow = {
					pointerEvents: "none",
					position: "absolute",
					width: "100%"
				};
				/* istanbul ignore else */ if (placement.startsWith("top")) {
					arrow.bottom = 0;
					arrow.left = 0;
					arrow.right = 0;
					arrow.height = length;
				} else if (placement.startsWith("bottom")) {
					arrow.left = 0;
					arrow.right = 0;
					arrow.top = 0;
					arrow.height = length;
				} else if (placement.startsWith("left")) {
					arrow.right = 0;
					arrow.top = 0;
					arrow.bottom = 0;
				} else if (placement.startsWith("right")) {
					arrow.left = 0;
					arrow.top = 0;
				}
				return arrow;
			}
		}, {
			key: "render",
			value: function render() {
				var _this$props2 = this.props, placement = _this$props2.placement, setArrowRef = _this$props2.setArrowRef;
				var _styles$arrow = _this$props2.styles.arrow, color = _styles$arrow.color, display = _styles$arrow.display, length = _styles$arrow.length, margin = _styles$arrow.margin, position = _styles$arrow.position, spread = _styles$arrow.spread;
				var arrowStyles = {
					display,
					position
				};
				var points;
				var x = spread;
				var y = length;
				/* istanbul ignore else */ if (placement.startsWith("top")) {
					points = "0,0 ".concat(x / 2, ",").concat(y, " ").concat(x, ",0");
					arrowStyles.bottom = 0;
					arrowStyles.marginLeft = margin;
					arrowStyles.marginRight = margin;
				} else if (placement.startsWith("bottom")) {
					points = "".concat(x, ",").concat(y, " ").concat(x / 2, ",0 0,").concat(y);
					arrowStyles.top = 0;
					arrowStyles.marginLeft = margin;
					arrowStyles.marginRight = margin;
				} else if (placement.startsWith("left")) {
					y = spread;
					x = length;
					points = "0,0 ".concat(x, ",").concat(y / 2, " 0,").concat(y);
					arrowStyles.right = 0;
					arrowStyles.marginTop = margin;
					arrowStyles.marginBottom = margin;
				} else if (placement.startsWith("right")) {
					y = spread;
					x = length;
					points = "".concat(x, ",").concat(y, " ").concat(x, ",0 0,").concat(y / 2);
					arrowStyles.left = 0;
					arrowStyles.marginTop = margin;
					arrowStyles.marginBottom = margin;
				}
				return /*#__PURE__*/ _storybook_global_react_default.createElement("div", {
					className: "__floater__arrow",
					style: this.parentStyle
				}, /*#__PURE__*/ _storybook_global_react_default.createElement("span", {
					ref: setArrowRef,
					style: arrowStyles
				}, /*#__PURE__*/ _storybook_global_react_default.createElement("svg", {
					width: x,
					height: y,
					version: "1.1",
					xmlns: "http://www.w3.org/2000/svg"
				}, /*#__PURE__*/ _storybook_global_react_default.createElement("polygon", {
					points,
					fill: color
				}))));
			}
		}]);
		return FloaterArrow;
	}(_storybook_global_react_default.Component);
	_defineProperty(FloaterArrow, "propTypes", {
		placement: import_prop_types.default.string.isRequired,
		setArrowRef: import_prop_types.default.func.isRequired,
		styles: import_prop_types.default.object.isRequired
	});
	_excluded$1 = [
		"color",
		"height",
		"width"
	];
	FloaterCloseBtn.propTypes = {
		handleClick: import_prop_types.default.func.isRequired,
		styles: import_prop_types.default.object.isRequired
	};
	FloaterContainer.propTypes = {
		content: import_prop_types.default.node.isRequired,
		footer: import_prop_types.default.node,
		handleClick: import_prop_types.default.func.isRequired,
		open: import_prop_types.default.bool,
		positionWrapper: import_prop_types.default.bool.isRequired,
		showCloseButton: import_prop_types.default.bool.isRequired,
		styles: import_prop_types.default.object.isRequired,
		title: import_prop_types.default.node
	};
	Floater = /*#__PURE__*/ function(_React$Component) {
		_inherits(Floater, _React$Component);
		var _super = _createSuper(Floater);
		function Floater() {
			_classCallCheck(this, Floater);
			return _super.apply(this, arguments);
		}
		_createClass(Floater, [{
			key: "style",
			get: function get() {
				var _this$props = this.props, disableAnimation = _this$props.disableAnimation, component = _this$props.component, placement = _this$props.placement, hideArrow = _this$props.hideArrow, status = _this$props.status, styles = _this$props.styles;
				var length = styles.arrow.length, floater = styles.floater, floaterCentered = styles.floaterCentered, floaterClosing = styles.floaterClosing, floaterOpening = styles.floaterOpening, floaterWithAnimation = styles.floaterWithAnimation, floaterWithComponent = styles.floaterWithComponent;
				var element = {};
				if (!hideArrow) {
					if (placement.startsWith("top")) element.padding = "0 0 ".concat(length, "px");
					else if (placement.startsWith("bottom")) element.padding = "".concat(length, "px 0 0");
					else if (placement.startsWith("left")) element.padding = "0 ".concat(length, "px 0 0");
					else if (placement.startsWith("right")) element.padding = "0 0 0 ".concat(length, "px");
				}
				if ([STATUS.OPENING, STATUS.OPEN].indexOf(status) !== -1) element = _objectSpread2(_objectSpread2({}, element), floaterOpening);
				if (status === STATUS.CLOSING) element = _objectSpread2(_objectSpread2({}, element), floaterClosing);
				if (status === STATUS.OPEN && !disableAnimation) element = _objectSpread2(_objectSpread2({}, element), floaterWithAnimation);
				if (placement === "center") element = _objectSpread2(_objectSpread2({}, element), floaterCentered);
				if (component) element = _objectSpread2(_objectSpread2({}, element), floaterWithComponent);
				return _objectSpread2(_objectSpread2({}, floater), element);
			}
		}, {
			key: "render",
			value: function render() {
				var _this$props2 = this.props, component = _this$props2.component, closeFn = _this$props2.handleClick, hideArrow = _this$props2.hideArrow, setFloaterRef = _this$props2.setFloaterRef, status = _this$props2.status;
				var output = {};
				var classes = ["__floater"];
				if (component) if (/*#__PURE__*/ _storybook_global_react_default.isValidElement(component)) output.content = /*#__PURE__*/ _storybook_global_react_default.cloneElement(component, { closeFn });
				else output.content = component({ closeFn });
				else output.content = /*#__PURE__*/ _storybook_global_react_default.createElement(FloaterContainer, this.props);
				if (status === STATUS.OPEN) classes.push("__floater__open");
				if (!hideArrow) output.arrow = /*#__PURE__*/ _storybook_global_react_default.createElement(FloaterArrow, this.props);
				return /*#__PURE__*/ _storybook_global_react_default.createElement("div", {
					ref: setFloaterRef,
					className: classes.join(" "),
					style: this.style
				}, /*#__PURE__*/ _storybook_global_react_default.createElement("div", { className: "__floater__body" }, output.content, output.arrow));
			}
		}]);
		return Floater;
	}(_storybook_global_react_default.Component);
	_defineProperty(Floater, "propTypes", {
		component: import_prop_types.default.oneOfType([import_prop_types.default.func, import_prop_types.default.element]),
		content: import_prop_types.default.node,
		disableAnimation: import_prop_types.default.bool.isRequired,
		footer: import_prop_types.default.node,
		handleClick: import_prop_types.default.func.isRequired,
		hideArrow: import_prop_types.default.bool.isRequired,
		open: import_prop_types.default.bool,
		placement: import_prop_types.default.string.isRequired,
		positionWrapper: import_prop_types.default.bool.isRequired,
		setArrowRef: import_prop_types.default.func.isRequired,
		setFloaterRef: import_prop_types.default.func.isRequired,
		showCloseButton: import_prop_types.default.bool,
		status: import_prop_types.default.string.isRequired,
		styles: import_prop_types.default.object.isRequired,
		title: import_prop_types.default.node
	});
	ReactFloaterWrapper = /*#__PURE__*/ function(_React$Component) {
		_inherits(ReactFloaterWrapper, _React$Component);
		var _super = _createSuper(ReactFloaterWrapper);
		function ReactFloaterWrapper() {
			_classCallCheck(this, ReactFloaterWrapper);
			return _super.apply(this, arguments);
		}
		_createClass(ReactFloaterWrapper, [{
			key: "render",
			value: function render() {
				var _this$props = this.props, children = _this$props.children, handleClick = _this$props.handleClick, handleMouseEnter = _this$props.handleMouseEnter, handleMouseLeave = _this$props.handleMouseLeave, setChildRef = _this$props.setChildRef, setWrapperRef = _this$props.setWrapperRef, style = _this$props.style, styles = _this$props.styles;
				var element;
				/* istanbul ignore else */ if (children) if (_storybook_global_react_default.Children.count(children) === 1) if (!/*#__PURE__*/ _storybook_global_react_default.isValidElement(children)) element = /*#__PURE__*/ _storybook_global_react_default.createElement("span", null, children);
				else {
					var refProp = is["function"](children.type) ? "innerRef" : "ref";
					element = /*#__PURE__*/ _storybook_global_react_default.cloneElement(_storybook_global_react_default.Children.only(children), _defineProperty({}, refProp, setChildRef));
				}
				else element = children;
				if (!element) return null;
				return /*#__PURE__*/ _storybook_global_react_default.createElement("span", {
					ref: setWrapperRef,
					style: _objectSpread2(_objectSpread2({}, styles), style),
					onClick: handleClick,
					onMouseEnter: handleMouseEnter,
					onMouseLeave: handleMouseLeave
				}, element);
			}
		}]);
		return ReactFloaterWrapper;
	}(_storybook_global_react_default.Component);
	_defineProperty(ReactFloaterWrapper, "propTypes", {
		children: import_prop_types.default.node,
		handleClick: import_prop_types.default.func.isRequired,
		handleMouseEnter: import_prop_types.default.func.isRequired,
		handleMouseLeave: import_prop_types.default.func.isRequired,
		setChildRef: import_prop_types.default.func.isRequired,
		setWrapperRef: import_prop_types.default.func.isRequired,
		style: import_prop_types.default.object,
		styles: import_prop_types.default.object.isRequired
	});
	defaultOptions = { zIndex: 100 };
	_excluded = [
		"arrow",
		"flip",
		"offset"
	];
	POSITIONING_PROPS = [
		"position",
		"top",
		"right",
		"bottom",
		"left"
	];
	ReactFloater = /*#__PURE__*/ function(_React$Component) {
		_inherits(ReactFloater, _React$Component);
		var _super = _createSuper(ReactFloater);
		function ReactFloater(props) {
			var _this;
			_classCallCheck(this, ReactFloater);
			_this = _super.call(this, props);
			/* istanbul ignore else */ _defineProperty(_assertThisInitialized(_this), "setArrowRef", function(ref) {
				_this.arrowRef = ref;
			});
			_defineProperty(_assertThisInitialized(_this), "setChildRef", function(ref) {
				_this.childRef = ref;
			});
			_defineProperty(_assertThisInitialized(_this), "setFloaterRef", function(ref) {
				_this.floaterRef = ref;
			});
			_defineProperty(_assertThisInitialized(_this), "setWrapperRef", function(ref) {
				_this.wrapperRef = ref;
			});
			_defineProperty(_assertThisInitialized(_this), "handleTransitionEnd", function() {
				var status = _this.state.status;
				var callback = _this.props.callback;
				/* istanbul ignore else */ if (_this.wrapperPopper) _this.wrapperPopper.instance.update();
				_this.setState({ status: status === STATUS.OPENING ? STATUS.OPEN : STATUS.IDLE }, function() {
					var newStatus = _this.state.status;
					callback(newStatus === STATUS.OPEN ? "open" : "close", _this.props);
				});
			});
			_defineProperty(_assertThisInitialized(_this), "handleClick", function() {
				var _this$props = _this.props, event = _this$props.event, open = _this$props.open;
				if (is["boolean"](open)) return;
				var _this$state = _this.state, positionWrapper = _this$state.positionWrapper, status = _this$state.status;
				/* istanbul ignore else */ if (_this.event === "click" || _this.event === "hover" && positionWrapper) {
					log({
						title: "click",
						data: [{
							event,
							status: status === STATUS.OPEN ? "closing" : "opening"
						}],
						debug: _this.debug
					});
					_this.toggle();
				}
			});
			_defineProperty(_assertThisInitialized(_this), "handleMouseEnter", function() {
				var _this$props2 = _this.props, event = _this$props2.event, open = _this$props2.open;
				if (is["boolean"](open) || isMobile()) return;
				var status = _this.state.status;
				/* istanbul ignore else */ if (_this.event === "hover" && status === STATUS.IDLE) {
					log({
						title: "mouseEnter",
						data: [{
							key: "originalEvent",
							value: event
						}],
						debug: _this.debug
					});
					clearTimeout(_this.eventDelayTimeout);
					_this.toggle();
				}
			});
			_defineProperty(_assertThisInitialized(_this), "handleMouseLeave", function() {
				var _this$props3 = _this.props, event = _this$props3.event, eventDelay = _this$props3.eventDelay, open = _this$props3.open;
				if (is["boolean"](open) || isMobile()) return;
				var _this$state2 = _this.state, status = _this$state2.status, positionWrapper = _this$state2.positionWrapper;
				/* istanbul ignore else */ if (_this.event === "hover") {
					log({
						title: "mouseLeave",
						data: [{
							key: "originalEvent",
							value: event
						}],
						debug: _this.debug
					});
					if (!eventDelay) _this.toggle(STATUS.IDLE);
					else if ([STATUS.OPENING, STATUS.OPEN].indexOf(status) !== -1 && !positionWrapper && !_this.eventDelayTimeout) _this.eventDelayTimeout = setTimeout(function() {
						delete _this.eventDelayTimeout;
						_this.toggle();
					}, eventDelay * 1e3);
				}
			});
			_this.state = {
				currentPlacement: props.placement,
				needsUpdate: false,
				positionWrapper: props.wrapperOptions.position && !!props.target,
				status: STATUS.INIT,
				statusWrapper: STATUS.INIT
			};
			_this._isMounted = false;
			_this.hasMounted = false;
			if (canUseDOM()) window.addEventListener("load", function() {
				if (_this.popper) _this.popper.instance.update();
				if (_this.wrapperPopper) _this.wrapperPopper.instance.update();
			});
			return _this;
		}
		_createClass(ReactFloater, [
			{
				key: "componentDidMount",
				value: function componentDidMount() {
					if (!canUseDOM()) return;
					var positionWrapper = this.state.positionWrapper;
					var _this$props5 = this.props, children = _this$props5.children, open = _this$props5.open, target = _this$props5.target;
					this._isMounted = true;
					log({
						title: "init",
						data: {
							hasChildren: !!children,
							hasTarget: !!target,
							isControlled: is["boolean"](open),
							positionWrapper,
							target: this.target,
							floater: this.floaterRef
						},
						debug: this.debug
					});
					if (!this.hasMounted) {
						this.initPopper();
						this.hasMounted = true;
					}
					if (!children && target && !is["boolean"](open));
				}
			},
			{
				key: "componentDidUpdate",
				value: function componentDidUpdate(prevProps, prevState) {
					if (!canUseDOM()) return;
					var _this$props6 = this.props, autoOpen = _this$props6.autoOpen, open = _this$props6.open, target = _this$props6.target, wrapperOptions = _this$props6.wrapperOptions;
					var _treeChanges = treeChanges(prevState, this.state), changedFrom = _treeChanges.changedFrom, changed = _treeChanges.changed;
					if (prevProps.open !== open) {
						var forceStatus;
						if (is["boolean"](open)) forceStatus = open ? STATUS.OPENING : STATUS.CLOSING;
						this.toggle(forceStatus);
					}
					if (prevProps.wrapperOptions.position !== wrapperOptions.position || prevProps.target !== target) this.changeWrapperPosition(this.props);
					if (changed("status", STATUS.IDLE) && open) this.toggle(STATUS.OPEN);
					else if (changedFrom("status", STATUS.INIT, STATUS.IDLE) && autoOpen) this.toggle(STATUS.OPEN);
					if (this.popper && changed("status", STATUS.OPENING)) this.popper.instance.update();
					if (this.floaterRef && (changed("status", STATUS.OPENING) || changed("status", STATUS.CLOSING))) once(this.floaterRef, "transitionend", this.handleTransitionEnd);
					if (changed("needsUpdate", true)) this.rebuildPopper();
				}
			},
			{
				key: "componentWillUnmount",
				value: function componentWillUnmount() {
					if (!canUseDOM()) return;
					this._isMounted = false;
					if (this.popper) this.popper.instance.destroy();
					if (this.wrapperPopper) this.wrapperPopper.instance.destroy();
				}
			},
			{
				key: "initPopper",
				value: function initPopper() {
					var _this2 = this;
					var target = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : this.target;
					var positionWrapper = this.state.positionWrapper;
					var _this$props7 = this.props, disableFlip = _this$props7.disableFlip, getPopper = _this$props7.getPopper, hideArrow = _this$props7.hideArrow, offset = _this$props7.offset, placement = _this$props7.placement, wrapperOptions = _this$props7.wrapperOptions;
					var flipBehavior = placement === "top" || placement === "bottom" ? "flip" : [
						"right",
						"bottom-end",
						"top-end",
						"left",
						"top-start",
						"bottom-start"
					];
					/* istanbul ignore else */ if (placement === "center") this.setState({ status: STATUS.IDLE });
					else if (target && this.floaterRef) {
						var _this$options = this.options, arrow = _this$options.arrow, flip = _this$options.flip, offsetOptions = _this$options.offset, rest = _objectWithoutProperties(_this$options, _excluded);
						new Popper(target, this.floaterRef, {
							placement,
							modifiers: _objectSpread2({
								arrow: _objectSpread2({
									enabled: !hideArrow,
									element: this.arrowRef
								}, arrow),
								flip: _objectSpread2({
									enabled: !disableFlip,
									behavior: flipBehavior
								}, flip),
								offset: _objectSpread2({ offset: "0, ".concat(offset, "px") }, offsetOptions)
							}, rest),
							onCreate: function onCreate(data) {
								var _this2$floaterRef;
								_this2.popper = data;
								if (!((_this2$floaterRef = _this2.floaterRef) !== null && _this2$floaterRef !== void 0 && _this2$floaterRef.isConnected)) {
									_this2.setState({ needsUpdate: true });
									return;
								}
								getPopper(data, "floater");
								if (_this2._isMounted) _this2.setState({
									currentPlacement: data.placement,
									status: STATUS.IDLE
								});
								if (placement !== data.placement) setTimeout(function() {
									data.instance.update();
								}, 1);
							},
							onUpdate: function onUpdate(data) {
								_this2.popper = data;
								var currentPlacement = _this2.state.currentPlacement;
								if (_this2._isMounted && data.placement !== currentPlacement) _this2.setState({ currentPlacement: data.placement });
							}
						});
					}
					if (positionWrapper) {
						var wrapperOffset = !is.undefined(wrapperOptions.offset) ? wrapperOptions.offset : 0;
						new Popper(this.target, this.wrapperRef, {
							placement: wrapperOptions.placement || placement,
							modifiers: {
								arrow: { enabled: false },
								offset: { offset: "0, ".concat(wrapperOffset, "px") },
								flip: { enabled: false }
							},
							onCreate: function onCreate(data) {
								_this2.wrapperPopper = data;
								if (_this2._isMounted) _this2.setState({ statusWrapper: STATUS.IDLE });
								getPopper(data, "wrapper");
								if (placement !== data.placement) setTimeout(function() {
									data.instance.update();
								}, 1);
							}
						});
					}
				}
			},
			{
				key: "rebuildPopper",
				value: function rebuildPopper() {
					var _this3 = this;
					this.floaterRefInterval = setInterval(function() {
						var _this3$floaterRef;
						if ((_this3$floaterRef = _this3.floaterRef) !== null && _this3$floaterRef !== void 0 && _this3$floaterRef.isConnected) {
							clearInterval(_this3.floaterRefInterval);
							_this3.setState({ needsUpdate: false });
							_this3.initPopper();
						}
					}, 50);
				}
			},
			{
				key: "changeWrapperPosition",
				value: function changeWrapperPosition(_ref) {
					var target = _ref.target, wrapperOptions = _ref.wrapperOptions;
					this.setState({ positionWrapper: wrapperOptions.position && !!target });
				}
			},
			{
				key: "toggle",
				value: function toggle(forceStatus) {
					var nextStatus = this.state.status === STATUS.OPEN ? STATUS.CLOSING : STATUS.OPENING;
					if (!is.undefined(forceStatus)) nextStatus = forceStatus;
					this.setState({ status: nextStatus });
				}
			},
			{
				key: "debug",
				get: function get() {
					return this.props.debug || canUseDOM() && "ReactFloaterDebug" in window && !!window.ReactFloaterDebug;
				}
			},
			{
				key: "event",
				get: function get() {
					var _this$props8 = this.props, disableHoverToClick = _this$props8.disableHoverToClick, event = _this$props8.event;
					if (event === "hover" && isMobile() && !disableHoverToClick) return "click";
					return event;
				}
			},
			{
				key: "options",
				get: function get() {
					var options = this.props.options;
					return (0, import_cjs.default)(DEFAULTS, options || {});
				}
			},
			{
				key: "styles",
				get: function get() {
					var _this4 = this;
					var _this$state3 = this.state, status = _this$state3.status, positionWrapper = _this$state3.positionWrapper, statusWrapper = _this$state3.statusWrapper;
					var styles = this.props.styles;
					var nextStyles = (0, import_cjs.default)(getStyles(styles), styles);
					if (positionWrapper) {
						var wrapperStyles;
						if (!([STATUS.IDLE].indexOf(status) !== -1) || !([STATUS.IDLE].indexOf(statusWrapper) !== -1)) wrapperStyles = nextStyles.wrapperPosition;
						else wrapperStyles = this.wrapperPopper.styles;
						nextStyles.wrapper = _objectSpread2(_objectSpread2({}, nextStyles.wrapper), wrapperStyles);
					}
					/* istanbul ignore else */ if (this.target) {
						var targetStyles = window.getComputedStyle(this.target);
						/* istanbul ignore else */ if (this.wrapperStyles) nextStyles.wrapper = _objectSpread2(_objectSpread2({}, nextStyles.wrapper), this.wrapperStyles);
						else if (!(["relative", "static"].indexOf(targetStyles.position) !== -1)) {
							this.wrapperStyles = {};
							if (!positionWrapper) {
								POSITIONING_PROPS.forEach(function(d) {
									_this4.wrapperStyles[d] = targetStyles[d];
								});
								nextStyles.wrapper = _objectSpread2(_objectSpread2({}, nextStyles.wrapper), this.wrapperStyles);
								this.target.style.position = "relative";
								this.target.style.top = "auto";
								this.target.style.right = "auto";
								this.target.style.bottom = "auto";
								this.target.style.left = "auto";
							}
						}
					}
					return nextStyles;
				}
			},
			{
				key: "target",
				get: function get() {
					if (!canUseDOM()) return null;
					var target = this.props.target;
					if (target) {
						if (is.domElement(target)) return target;
						return document.querySelector(target);
					}
					return this.childRef || this.wrapperRef;
				}
			},
			{
				key: "render",
				value: function render() {
					var _this$state4 = this.state, currentPlacement = _this$state4.currentPlacement, positionWrapper = _this$state4.positionWrapper, status = _this$state4.status;
					var _this$props9 = this.props, children = _this$props9.children, component = _this$props9.component, content = _this$props9.content, disableAnimation = _this$props9.disableAnimation, footer = _this$props9.footer, hideArrow = _this$props9.hideArrow, id = _this$props9.id, open = _this$props9.open, showCloseButton = _this$props9.showCloseButton, style = _this$props9.style, target = _this$props9.target, title = _this$props9.title;
					var wrapper = /*#__PURE__*/ _storybook_global_react_default.createElement(ReactFloaterWrapper, {
						handleClick: this.handleClick,
						handleMouseEnter: this.handleMouseEnter,
						handleMouseLeave: this.handleMouseLeave,
						setChildRef: this.setChildRef,
						setWrapperRef: this.setWrapperRef,
						style,
						styles: this.styles.wrapper
					}, children);
					var output = {};
					if (positionWrapper) output.wrapperInPortal = wrapper;
					else output.wrapperAsChildren = wrapper;
					return /*#__PURE__*/ _storybook_global_react_default.createElement("span", null, /*#__PURE__*/ _storybook_global_react_default.createElement(ReactFloaterPortal, {
						hasChildren: !!children,
						id,
						placement: currentPlacement,
						setRef: this.setFloaterRef,
						target,
						zIndex: this.styles.options.zIndex
					}, /*#__PURE__*/ _storybook_global_react_default.createElement(Floater, {
						component,
						content,
						disableAnimation,
						footer,
						handleClick: this.handleClick,
						hideArrow: hideArrow || currentPlacement === "center",
						open,
						placement: currentPlacement,
						positionWrapper,
						setArrowRef: this.setArrowRef,
						setFloaterRef: this.setFloaterRef,
						showCloseButton,
						status,
						styles: this.styles,
						title
					}), output.wrapperInPortal), output.wrapperAsChildren);
				}
			}
		]);
		return ReactFloater;
	}(_storybook_global_react_default.Component);
	_defineProperty(ReactFloater, "propTypes", {
		autoOpen: import_prop_types.default.bool,
		callback: import_prop_types.default.func,
		children: import_prop_types.default.node,
		component: isRequiredIf(import_prop_types.default.oneOfType([import_prop_types.default.func, import_prop_types.default.element]), function(props) {
			return !props.content;
		}),
		content: isRequiredIf(import_prop_types.default.node, function(props) {
			return !props.component;
		}),
		debug: import_prop_types.default.bool,
		disableAnimation: import_prop_types.default.bool,
		disableFlip: import_prop_types.default.bool,
		disableHoverToClick: import_prop_types.default.bool,
		event: import_prop_types.default.oneOf(["hover", "click"]),
		eventDelay: import_prop_types.default.number,
		footer: import_prop_types.default.node,
		getPopper: import_prop_types.default.func,
		hideArrow: import_prop_types.default.bool,
		id: import_prop_types.default.oneOfType([import_prop_types.default.string, import_prop_types.default.number]),
		offset: import_prop_types.default.number,
		open: import_prop_types.default.bool,
		options: import_prop_types.default.object,
		placement: import_prop_types.default.oneOf([
			"top",
			"top-start",
			"top-end",
			"bottom",
			"bottom-start",
			"bottom-end",
			"left",
			"left-start",
			"left-end",
			"right",
			"right-start",
			"right-end",
			"auto",
			"center"
		]),
		showCloseButton: import_prop_types.default.bool,
		style: import_prop_types.default.object,
		styles: import_prop_types.default.object,
		target: import_prop_types.default.oneOfType([import_prop_types.default.object, import_prop_types.default.string]),
		title: import_prop_types.default.node,
		wrapperOptions: import_prop_types.default.shape({
			offset: import_prop_types.default.number,
			placement: import_prop_types.default.oneOf([
				"top",
				"top-start",
				"top-end",
				"bottom",
				"bottom-start",
				"bottom-end",
				"left",
				"left-start",
				"left-end",
				"right",
				"right-start",
				"right-end",
				"auto"
			]),
			position: import_prop_types.default.bool
		})
	});
	_defineProperty(ReactFloater, "defaultProps", {
		autoOpen: false,
		callback: noop,
		debug: false,
		disableAnimation: false,
		disableFlip: false,
		disableHoverToClick: false,
		event: "click",
		eventDelay: .4,
		getPopper: noop,
		hideArrow: false,
		offset: 15,
		placement: "bottom",
		showCloseButton: false,
		styles: {},
		target: null,
		wrapperOptions: { position: false }
	});
}));
//#endregion
//#region ../../node_modules/react-is/cjs/react-is.production.min.js
/**
* @license React
* react-is.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_is_production_min = /* @__PURE__ */ __commonJSMin(((exports) => {}));
//#endregion
//#region ../../node_modules/react-is/index.js
var require_react_is = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_is_production_min();
}));
//#endregion
export { W as a, require_react_innertext as i, ReactFloater as n, init_index_module as o, init_es as r, q as s, require_react_is as t };
