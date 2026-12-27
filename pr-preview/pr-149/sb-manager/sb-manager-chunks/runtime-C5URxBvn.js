import { a as __toESM, n as __esmMin } from "./runtime-XrdeG17s.js";
import { Ir as createElement, Jr as useRef, Kr as useMemo, Nr as _storybook_global_react_default, Pr as cloneElement, Rr as init__storybook_global_react, Ur as useEffect, Vr as useCallback, Yr as useState, _ as unstable_renderSubtreeIntoContainer, g as unmountComponentAtNode, h as init__storybook_global_react_dom, jr as Component, p as createPortal, qr as useReducer, zr as isValidElement } from "./runtime-CcKOLIX0.js";
import { a as init_dist$1, o as src_default } from "./runtime-BqOXI-Mx.js";
import { i as require_react_innertext, n as ReactFloater, r as init_es } from "./runtime-D3VHi5j4.js";
import { c as init_dist$2, l as treeChanges, o as require_scrollparent, s as require_scroll } from "./runtime-Cc7K1eql.js";
import { d as init_dist$3, u as equal } from "./runtime-Dkt2ONd_.js";
import { o as require_cjs } from "./runtime-lhvBxTCZ.js";
//#region ../../node_modules/react-stately/dist/private/flags/flags.mjs
function $6a20a7989e6c817a$export$98658e8c59125e6a() {
	return $6a20a7989e6c817a$var$_shadowDOM;
}
var $6a20a7989e6c817a$var$_shadowDOM;
var init_flags$1 = __esmMin((() => {
	$6a20a7989e6c817a$var$_shadowDOM = false;
}));
//#endregion
//#region ../../node_modules/react-stately/dist/exports/private/flags/flags.mjs
var init_flags = __esmMin((() => {
	init_flags$1();
})), STATUS$1, getState, startOrEnd, getEndStatus, getTimeout, nextTick;
var init_utils$1 = __esmMin((() => {
	STATUS$1 = [
		"preEnter",
		"entering",
		"entered",
		"preExit",
		"exiting",
		"exited",
		"unmounted"
	];
	getState = (status) => ({
		_s: status,
		status: STATUS$1[status],
		isEnter: status < 3,
		isMounted: status !== 6,
		isResolved: status === 2 || status > 4
	});
	startOrEnd = (unmounted) => unmounted ? 6 : 5;
	getEndStatus = (status, unmountOnExit) => {
		switch (status) {
			case 1:
			case 0: return 2;
			case 4:
			case 3: return startOrEnd(unmountOnExit);
		}
	};
	getTimeout = (timeout) => typeof timeout === "object" ? [timeout.enter, timeout.exit] : [timeout, timeout];
	nextTick = (transitState, status) => setTimeout(() => {
		isNaN(document.body.offsetTop) || transitState(status + 1);
	}, 0);
}));
//#endregion
//#region ../../node_modules/react-transition-state/dist/esm/hooks/useTransitionState.mjs
var updateState$1, useTransitionState;
var init_useTransitionState = __esmMin((() => {
	init__storybook_global_react();
	init_utils$1();
	updateState$1 = (status, setState, latestState, timeoutId, onChange) => {
		clearTimeout(timeoutId.current);
		const state = getState(status);
		setState(state);
		latestState.current = state;
		onChange && onChange({ current: state });
	};
	useTransitionState = ({ enter = true, exit = true, preEnter, preExit, timeout, initialEntered, mountOnEnter, unmountOnExit, onStateChange: onChange } = {}) => {
		const [state, setState] = useState(() => getState(initialEntered ? 2 : startOrEnd(mountOnEnter)));
		const latestState = useRef(state);
		const timeoutId = useRef();
		const [enterTimeout, exitTimeout] = getTimeout(timeout);
		const endTransition = useCallback(() => {
			const status = getEndStatus(latestState.current._s, unmountOnExit);
			status && updateState$1(status, setState, latestState, timeoutId, onChange);
		}, [onChange, unmountOnExit]);
		return [
			state,
			useCallback((toEnter) => {
				const transitState = (status) => {
					updateState$1(status, setState, latestState, timeoutId, onChange);
					switch (status) {
						case 1:
							if (enterTimeout >= 0) timeoutId.current = setTimeout(endTransition, enterTimeout);
							break;
						case 4:
							if (exitTimeout >= 0) timeoutId.current = setTimeout(endTransition, exitTimeout);
							break;
						case 0:
						case 3:
							timeoutId.current = nextTick(transitState, status);
							break;
					}
				};
				const enterStage = latestState.current.isEnter;
				if (typeof toEnter !== "boolean") toEnter = !enterStage;
				if (toEnter) !enterStage && transitState(enter ? preEnter ? 0 : 1 : 2);
				else enterStage && transitState(exit ? preExit ? 3 : 4 : startOrEnd(unmountOnExit));
			}, [
				endTransition,
				onChange,
				enter,
				exit,
				preEnter,
				preExit,
				enterTimeout,
				exitTimeout,
				unmountOnExit
			]),
			endTransition
		];
	};
}));
//#endregion
//#region ../../node_modules/react-transition-state/dist/esm/hooks/useTransitionMap.mjs
var updateState, useTransitionMap;
var init_useTransitionMap = __esmMin((() => {
	init__storybook_global_react();
	init_utils$1();
	updateState = (key, status, setStateMap, latestStateMap, timeoutId, onChange) => {
		clearTimeout(timeoutId);
		const state = getState(status);
		const stateMap = new Map(latestStateMap.current);
		stateMap.set(key, state);
		setStateMap(stateMap);
		latestStateMap.current = stateMap;
		onChange && onChange({
			key,
			current: state
		});
	};
	useTransitionMap = ({ allowMultiple, enter = true, exit = true, preEnter, preExit, timeout, initialEntered, mountOnEnter, unmountOnExit, onStateChange: onChange } = {}) => {
		const [stateMap, setStateMap] = useState(/* @__PURE__ */ new Map());
		const latestStateMap = useRef(stateMap);
		const configMap = useRef(/* @__PURE__ */ new Map());
		const [enterTimeout, exitTimeout] = getTimeout(timeout);
		const setItem = useCallback((key, config) => {
			const { initialEntered: _initialEntered = initialEntered } = config || {};
			const status = _initialEntered ? 2 : startOrEnd(mountOnEnter);
			updateState(key, status, setStateMap, latestStateMap);
			configMap.current.set(key, {});
		}, [initialEntered, mountOnEnter]);
		const deleteItem = useCallback((key) => {
			const newStateMap = new Map(latestStateMap.current);
			if (newStateMap.delete(key)) {
				setStateMap(newStateMap);
				latestStateMap.current = newStateMap;
				configMap.current.delete(key);
				return true;
			}
			return false;
		}, []);
		const endTransition = useCallback((key) => {
			const stateObj = latestStateMap.current.get(key);
			if (!stateObj) return;
			const { timeoutId } = configMap.current.get(key);
			const status = getEndStatus(stateObj._s, unmountOnExit);
			status && updateState(key, status, setStateMap, latestStateMap, timeoutId, onChange);
		}, [onChange, unmountOnExit]);
		const toggle = useCallback((key, toEnter) => {
			const stateObj = latestStateMap.current.get(key);
			if (!stateObj) return;
			const config = configMap.current.get(key);
			const transitState = (status) => {
				updateState(key, status, setStateMap, latestStateMap, config.timeoutId, onChange);
				switch (status) {
					case 1:
						if (enterTimeout >= 0) config.timeoutId = setTimeout(() => endTransition(key), enterTimeout);
						break;
					case 4:
						if (exitTimeout >= 0) config.timeoutId = setTimeout(() => endTransition(key), exitTimeout);
						break;
					case 0:
					case 3:
						config.timeoutId = nextTick(transitState, status);
						break;
				}
			};
			const enterStage = stateObj.isEnter;
			if (typeof toEnter !== "boolean") toEnter = !enterStage;
			if (toEnter) {
				if (!enterStage) {
					transitState(enter ? preEnter ? 0 : 1 : 2);
					!allowMultiple && latestStateMap.current.forEach((_, _key) => _key !== key && toggle(_key, false));
				}
			} else if (enterStage) transitState(exit ? preExit ? 3 : 4 : startOrEnd(unmountOnExit));
		}, [
			onChange,
			endTransition,
			allowMultiple,
			enter,
			exit,
			preEnter,
			preExit,
			enterTimeout,
			exitTimeout,
			unmountOnExit
		]);
		return {
			stateMap,
			toggle,
			toggleAll: useCallback((toEnter) => {
				if (!allowMultiple && toEnter !== false) return;
				for (const key of latestStateMap.current.keys()) toggle(key, toEnter);
			}, [allowMultiple, toggle]),
			endTransition,
			setItem,
			deleteItem
		};
	};
}));
//#endregion
//#region ../../node_modules/react-transition-state/dist/esm/index.mjs
var init_esm = __esmMin((() => {
	init_useTransitionState();
	init_useTransitionMap();
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/utils/number.mjs
/**
* Takes a value and forces it to the closest min/max if it's outside. Also forces it to the closest
* valid step.
*/ function $240e9101ba2842f5$export$7d15b64cf5a3a4c4(value, min = -Infinity, max = Infinity) {
	return Math.min(Math.max(value, min), max);
}
var init_number$1 = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/react-stately/dist/exports/private/utils/number.mjs
var init_number = __esmMin((() => {
	init_number$1();
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/utils/useControlledState.mjs
function $3e6197669829fe11$export$40bfa8c7b0832715(value, defaultValue, onChange) {
	let [stateValue, setStateValue] = useState(value || defaultValue);
	let valueRef = useRef(stateValue);
	let isControlledRef = useRef(value !== void 0);
	let isControlled = value !== void 0;
	useEffect(() => {
		isControlledRef.current;
		isControlledRef.current = isControlled;
	}, [isControlled]);
	let currentValue = isControlled ? value : stateValue;
	$3e6197669829fe11$var$useEarlyEffect(() => {
		valueRef.current = currentValue;
	});
	let [, forceUpdate] = useReducer(() => ({}), {});
	return [currentValue, useCallback((value, ...args) => {
		let newValue = typeof value === "function" ? value(valueRef.current) : value;
		if (!Object.is(valueRef.current, newValue)) {
			valueRef.current = newValue;
			setStateValue(newValue);
			forceUpdate();
			onChange?.(newValue, ...args);
		}
	}, [onChange])];
}
var $3e6197669829fe11$var$useEarlyEffect;
var init_useControlledState$1 = __esmMin((() => {
	init__storybook_global_react();
	$3e6197669829fe11$var$useEarlyEffect = typeof document !== "undefined" || parseInt(_storybook_global_react_default.version, 10) >= 19 ? _storybook_global_react_default["useInsertionEffect"] ?? _storybook_global_react_default.useLayoutEffect : () => {};
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/overlays/useOverlayTriggerState.mjs
function $f11fb0bcf1b2687a$export$61c6a8c84e605fb6(props) {
	let [isOpen, setOpen] = $3e6197669829fe11$export$40bfa8c7b0832715(props.isOpen, props.defaultOpen || false, props.onOpenChange);
	let [point, setPoint] = useState(null);
	return {
		isOpen,
		setOpen,
		open: useCallback(() => {
			setOpen(true);
		}, [setOpen]),
		close: useCallback(() => {
			setOpen(false);
		}, [setOpen]),
		toggle: useCallback(() => {
			setOpen(!isOpen);
		}, [setOpen, isOpen]),
		point,
		setPoint
	};
}
var init_useOverlayTriggerState = __esmMin((() => {
	init_useControlledState$1();
	init__storybook_global_react();
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/tooltip/useTooltipTriggerState.mjs
function $3834487504f4fc00$export$4d40659c25ecb50b(props = {}) {
	let { delay = $3834487504f4fc00$var$TOOLTIP_DELAY, closeDelay = $3834487504f4fc00$var$TOOLTIP_COOLDOWN } = props;
	let { isOpen, open, close } = $f11fb0bcf1b2687a$export$61c6a8c84e605fb6(props);
	let [shouldSkipAnimation, setIsInstant] = useState(false);
	let id = useMemo(() => `${++$3834487504f4fc00$var$tooltipId}`, []);
	let closeTimeout = useRef(null);
	let closeCallback = useRef(close);
	let ensureTooltipEntry = () => {
		$3834487504f4fc00$var$tooltips[id] = hideTooltip;
	};
	let closeOpenTooltips = () => {
		for (let hideTooltipId in $3834487504f4fc00$var$tooltips) if (hideTooltipId !== id) {
			$3834487504f4fc00$var$tooltips[hideTooltipId](true, true);
			delete $3834487504f4fc00$var$tooltips[hideTooltipId];
		}
	};
	let showTooltip = (instant) => {
		if (closeTimeout.current) clearTimeout(closeTimeout.current);
		closeTimeout.current = null;
		closeOpenTooltips();
		ensureTooltipEntry();
		setIsInstant(!!instant);
		$3834487504f4fc00$var$globalWarmedUp = true;
		open();
		if ($3834487504f4fc00$var$globalWarmUpTimeout) {
			clearTimeout($3834487504f4fc00$var$globalWarmUpTimeout);
			$3834487504f4fc00$var$globalWarmUpTimeout = null;
		}
		if ($3834487504f4fc00$var$globalCooldownTimeout) {
			clearTimeout($3834487504f4fc00$var$globalCooldownTimeout);
			$3834487504f4fc00$var$globalCooldownTimeout = null;
		}
	};
	let hideTooltip = (immediate, instant) => {
		setIsInstant(!!instant);
		if (immediate || closeDelay <= 0) {
			if (closeTimeout.current) clearTimeout(closeTimeout.current);
			closeTimeout.current = null;
			closeCallback.current();
		} else if (!closeTimeout.current) closeTimeout.current = setTimeout(() => {
			closeTimeout.current = null;
			closeCallback.current();
		}, closeDelay);
		if ($3834487504f4fc00$var$globalWarmUpTimeout) {
			clearTimeout($3834487504f4fc00$var$globalWarmUpTimeout);
			$3834487504f4fc00$var$globalWarmUpTimeout = null;
		}
		if ($3834487504f4fc00$var$globalWarmedUp) {
			if ($3834487504f4fc00$var$globalCooldownTimeout) clearTimeout($3834487504f4fc00$var$globalCooldownTimeout);
			$3834487504f4fc00$var$globalCooldownTimeout = setTimeout(() => {
				delete $3834487504f4fc00$var$tooltips[id];
				$3834487504f4fc00$var$globalCooldownTimeout = null;
				$3834487504f4fc00$var$globalWarmedUp = false;
			}, Math.max($3834487504f4fc00$var$TOOLTIP_COOLDOWN, closeDelay));
		}
	};
	let warmupTooltip = () => {
		closeOpenTooltips();
		ensureTooltipEntry();
		if (!isOpen && !$3834487504f4fc00$var$globalWarmedUp) {
			if ($3834487504f4fc00$var$globalWarmUpTimeout) clearTimeout($3834487504f4fc00$var$globalWarmUpTimeout);
			$3834487504f4fc00$var$globalWarmUpTimeout = setTimeout(() => {
				$3834487504f4fc00$var$globalWarmUpTimeout = null;
				$3834487504f4fc00$var$globalWarmedUp = true;
				showTooltip(false);
			}, delay);
		} else if (!isOpen) showTooltip(true);
	};
	useEffect(() => {
		closeCallback.current = close;
	}, [close]);
	useEffect(() => {
		return () => {
			if (closeTimeout.current) clearTimeout(closeTimeout.current);
			if ($3834487504f4fc00$var$tooltips[id]) delete $3834487504f4fc00$var$tooltips[id];
		};
	}, [id]);
	return {
		isOpen,
		shouldSkipAnimation,
		open: (immediate) => {
			if (!immediate && delay > 0 && !closeTimeout.current) warmupTooltip();
			else showTooltip($3834487504f4fc00$var$globalWarmedUp);
		},
		close: hideTooltip
	};
}
var $3834487504f4fc00$var$TOOLTIP_DELAY, $3834487504f4fc00$var$TOOLTIP_COOLDOWN, $3834487504f4fc00$var$tooltips, $3834487504f4fc00$var$tooltipId, $3834487504f4fc00$var$globalWarmedUp, $3834487504f4fc00$var$globalWarmUpTimeout, $3834487504f4fc00$var$globalCooldownTimeout;
var init_useTooltipTriggerState$1 = __esmMin((() => {
	init_useOverlayTriggerState();
	init__storybook_global_react();
	$3834487504f4fc00$var$TOOLTIP_DELAY = 1500;
	$3834487504f4fc00$var$TOOLTIP_COOLDOWN = 500;
	$3834487504f4fc00$var$tooltips = {};
	$3834487504f4fc00$var$tooltipId = 0;
	$3834487504f4fc00$var$globalWarmedUp = false;
	$3834487504f4fc00$var$globalWarmUpTimeout = null;
	$3834487504f4fc00$var$globalCooldownTimeout = null;
}));
//#endregion
//#region ../../node_modules/react-stately/dist/exports/useTooltipTriggerState.mjs
var init_useTooltipTriggerState = __esmMin((() => {
	init_useTooltipTriggerState$1();
}));
//#endregion
//#region ../../node_modules/react-joyride/dist/index.mjs
function canUseDOM() {
	var _a;
	return !!(typeof window !== "undefined" && ((_a = window.document) == null ? void 0 : _a.createElement));
}
function getClientRect(element) {
	if (!element) return null;
	return element.getBoundingClientRect();
}
function getDocumentHeight(median = false) {
	const { body, documentElement } = document;
	if (!body || !documentElement) return 0;
	if (median) {
		const heights = [
			body.scrollHeight,
			body.offsetHeight,
			documentElement.clientHeight,
			documentElement.scrollHeight,
			documentElement.offsetHeight
		].sort((a, b) => a - b);
		const middle = Math.floor(heights.length / 2);
		if (heights.length % 2 === 0) return (heights[middle - 1] + heights[middle]) / 2;
		return heights[middle];
	}
	return Math.max(body.scrollHeight, body.offsetHeight, documentElement.clientHeight, documentElement.scrollHeight, documentElement.offsetHeight);
}
function getElement(element) {
	if (typeof element === "string") try {
		return document.querySelector(element);
	} catch (error) {
		return null;
	}
	return element;
}
function getStyleComputedProperty(el) {
	if (!el || el.nodeType !== 1) return null;
	return getComputedStyle(el);
}
function getScrollParent(element, skipFix, forListener) {
	if (!element) return scrollDocument();
	const parent = (0, import_scrollparent.default)(element);
	if (parent) {
		if (parent.isSameNode(scrollDocument())) {
			if (forListener) return document;
			return scrollDocument();
		}
		if (!(parent.scrollHeight > parent.offsetHeight) && !skipFix) {
			parent.style.overflow = "initial";
			return scrollDocument();
		}
	}
	return parent;
}
function hasCustomScrollParent(element, skipFix) {
	if (!element) return false;
	const parent = getScrollParent(element, skipFix);
	return parent ? !parent.isSameNode(scrollDocument()) : false;
}
function hasCustomOffsetParent(element) {
	return element.offsetParent !== document.body;
}
function hasPosition(el, type = "fixed") {
	if (!el || !(el instanceof HTMLElement)) return false;
	const { nodeName } = el;
	const styles = getStyleComputedProperty(el);
	if (nodeName === "BODY" || nodeName === "HTML") return false;
	if (styles && styles.position === type) return true;
	if (!el.parentNode) return false;
	return hasPosition(el.parentNode, type);
}
function isElementVisible(element) {
	var _a;
	if (!element) return false;
	let parentElement = element;
	while (parentElement) {
		if (parentElement === document.body) break;
		if (parentElement instanceof HTMLElement) {
			const { display, visibility } = getComputedStyle(parentElement);
			if (display === "none" || visibility === "hidden") return false;
		}
		parentElement = (_a = parentElement.parentElement) != null ? _a : null;
	}
	return true;
}
function getElementPosition(element, offset, skipFix) {
	var _a, _b, _c;
	const elementRect = getClientRect(element);
	const parent = getScrollParent(element, skipFix);
	const hasScrollParent = hasCustomScrollParent(element, skipFix);
	const isFixedTarget = hasPosition(element);
	let parentTop = 0;
	let top = (_a = elementRect == null ? void 0 : elementRect.top) != null ? _a : 0;
	if (hasScrollParent && isFixedTarget) top = ((_b = element == null ? void 0 : element.offsetTop) != null ? _b : 0) - ((_c = parent == null ? void 0 : parent.scrollTop) != null ? _c : 0);
	else if (parent instanceof HTMLElement) {
		parentTop = parent.scrollTop;
		if (!hasScrollParent && !hasPosition(element)) top += parentTop;
		if (!parent.isSameNode(scrollDocument())) top += scrollDocument().scrollTop;
	}
	return Math.floor(top - offset);
}
function getScrollTo(element, offset, skipFix) {
	var _a;
	if (!element) return 0;
	const { offsetTop = 0, scrollTop = 0 } = (_a = (0, import_scrollparent.default)(element)) != null ? _a : {};
	let top = element.getBoundingClientRect().top + scrollTop;
	if (!!offsetTop && (hasCustomScrollParent(element, skipFix) || hasCustomOffsetParent(element))) top -= offsetTop;
	const output = Math.floor(top - offset);
	return output < 0 ? 0 : output;
}
function scrollDocument() {
	var _a;
	return (_a = document.scrollingElement) != null ? _a : document.documentElement;
}
function scrollTo(value, options) {
	const { duration, element } = options;
	return new Promise((resolve, reject) => {
		const { scrollTop } = element;
		const limit = value > scrollTop ? value - scrollTop : scrollTop - value;
		import_scroll.default.top(element, value, { duration: limit < 100 ? 50 : duration }, (error) => {
			if (error && error.message !== "Element already at target scroll position") return reject(error);
			return resolve();
		});
	});
}
function getBrowser(userAgent = navigator.userAgent) {
	let browser = userAgent;
	if (typeof window === "undefined") browser = "node";
	else if (document.documentMode) browser = "ie";
	else if (/Edge/.test(userAgent)) browser = "edge";
	else if (Boolean(window.opera) || userAgent.includes(" OPR/")) browser = "opera";
	else if (typeof window.InstallTrigger !== "undefined") browser = "firefox";
	else if (window.chrome) browser = "chrome";
	else if (/(Version\/([\d._]+).*Safari|CriOS|FxiOS| Mobile\/)/.test(userAgent)) browser = "safari";
	return browser;
}
function getObjectType(value) {
	return Object.prototype.toString.call(value).slice(8, -1).toLowerCase();
}
function getReactNodeText(input, options = {}) {
	const { defaultValue, step, steps } = options;
	let text = (0, import_react_innertext.default)(input);
	if (!text) if (isValidElement(input) && !Object.values(input.props).length && getObjectType(input.type) === "function") text = getReactNodeText(input.type({}), options);
	else text = (0, import_react_innertext.default)(defaultValue);
	else if ((text.includes("{step}") || text.includes("{steps}")) && step && steps) text = text.replace("{step}", step.toString()).replace("{steps}", steps.toString());
	return text;
}
function hasValidKeys(object, keys) {
	if (!src_default.plainObject(object) || !src_default.array(keys)) return false;
	return Object.keys(object).every((d) => keys.includes(d));
}
function hexToRGB(hex) {
	const properHex = hex.replace(/^#?([\da-f])([\da-f])([\da-f])$/i, (_m, r, g, b) => r + r + g + g + b + b);
	const result = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(properHex);
	return result ? [
		parseInt(result[1], 16),
		parseInt(result[2], 16),
		parseInt(result[3], 16)
	] : [];
}
function hideBeacon(step) {
	return step.disableBeacon || step.placement === "center";
}
function isLegacy() {
	return ![
		"chrome",
		"safari",
		"firefox",
		"opera"
	].includes(getBrowser());
}
function log({ data, debug = false, title, warn = false }) {
	const logFn = warn ? console.warn || console.error : console.log;
	if (debug) if (title && data) {
		console.groupCollapsed(`%creact-joyride: ${title}`, "color: #ff0044; font-weight: bold; font-size: 12px;");
		if (Array.isArray(data)) data.forEach((d) => {
			if (src_default.plainObject(d) && d.key) logFn.apply(console, [d.key, d.value]);
			else logFn.apply(console, [d]);
		});
		else logFn.apply(console, [data]);
		console.groupEnd();
	} else console.error("Missing title or data props");
}
function objectKeys(input) {
	return Object.keys(input);
}
function omit(input, ...filter) {
	if (!src_default.plainObject(input)) throw new TypeError("Expected an object");
	const output = {};
	for (const key in input) if ({}.hasOwnProperty.call(input, key)) {
		if (!filter.includes(key)) output[key] = input[key];
	}
	return output;
}
function pick(input, ...filter) {
	if (!src_default.plainObject(input)) throw new TypeError("Expected an object");
	if (!filter.length) return input;
	const output = {};
	for (const key in input) if ({}.hasOwnProperty.call(input, key)) {
		if (filter.includes(key)) output[key] = input[key];
	}
	return output;
}
function replaceLocaleContent(input, step, steps) {
	const replacer = (text) => text.replace("{step}", String(step)).replace("{steps}", String(steps));
	if (getObjectType(input) === "string") return replacer(input);
	if (!isValidElement(input)) return input;
	const { children } = input.props;
	if (getObjectType(children) === "string" && children.includes("{step}")) return cloneElement(input, { children: replacer(children) });
	if (Array.isArray(children)) return cloneElement(input, { children: children.map((child) => {
		if (typeof child === "string") return replacer(child);
		return replaceLocaleContent(child, step, steps);
	}) });
	if (getObjectType(input.type) === "function" && !Object.values(input.props).length) return replaceLocaleContent(input.type({}), step, steps);
	return input;
}
function shouldScroll(options) {
	const { isFirstStep, lifecycle, previousLifecycle, scrollToFirstStep, step, target } = options;
	return !step.disableScrolling && (!isFirstStep || scrollToFirstStep || lifecycle === LIFECYCLE.TOOLTIP) && step.placement !== "center" && (!step.isFixed || !hasPosition(target)) && previousLifecycle !== lifecycle && [LIFECYCLE.BEACON, LIFECYCLE.TOOLTIP].includes(lifecycle);
}
function getStyles(props, step) {
	var _a, _b, _c, _d, _e;
	const { floaterProps, styles } = props;
	const mergedFloaterProps = (0, import_cjs$1.default)((_a = step.floaterProps) != null ? _a : {}, floaterProps != null ? floaterProps : {});
	const mergedStyles = (0, import_cjs$1.default)(styles != null ? styles : {}, (_b = step.styles) != null ? _b : {});
	const options = (0, import_cjs$1.default)(defaultOptions, mergedStyles.options || {});
	const hideBeacon2 = step.placement === "center" || step.disableBeacon;
	let { width } = options;
	if (window.innerWidth > 480) width = 380;
	if ("width" in options) width = typeof options.width === "number" && window.innerWidth < options.width ? window.innerWidth - 30 : options.width;
	const overlay = {
		bottom: 0,
		left: 0,
		overflow: "hidden",
		position: "absolute",
		right: 0,
		top: 0,
		zIndex: options.zIndex
	};
	return (0, import_cjs$1.default)({
		beacon: {
			...buttonBase,
			display: hideBeacon2 ? "none" : "inline-block",
			height: options.beaconSize,
			position: "relative",
			width: options.beaconSize,
			zIndex: options.zIndex
		},
		beaconInner: {
			animation: "joyride-beacon-inner 1.2s infinite ease-in-out",
			backgroundColor: options.primaryColor,
			borderRadius: "50%",
			display: "block",
			height: "50%",
			left: "50%",
			opacity: .7,
			position: "absolute",
			top: "50%",
			transform: "translate(-50%, -50%)",
			width: "50%"
		},
		beaconOuter: {
			animation: "joyride-beacon-outer 1.2s infinite ease-in-out",
			backgroundColor: `rgba(${hexToRGB(options.primaryColor).join(",")}, 0.2)`,
			border: `2px solid ${options.primaryColor}`,
			borderRadius: "50%",
			boxSizing: "border-box",
			display: "block",
			height: "100%",
			left: 0,
			opacity: .9,
			position: "absolute",
			top: 0,
			transformOrigin: "center",
			width: "100%"
		},
		tooltip: {
			backgroundColor: options.backgroundColor,
			borderRadius: 5,
			boxSizing: "border-box",
			color: options.textColor,
			fontSize: 16,
			maxWidth: "100%",
			padding: 15,
			position: "relative",
			width
		},
		tooltipContainer: {
			lineHeight: 1.4,
			textAlign: "center"
		},
		tooltipTitle: {
			fontSize: 18,
			margin: 0
		},
		tooltipContent: { padding: "20px 10px" },
		tooltipFooter: {
			alignItems: "center",
			display: "flex",
			justifyContent: "flex-end",
			marginTop: 15
		},
		tooltipFooterSpacer: { flex: 1 },
		buttonNext: {
			...buttonBase,
			backgroundColor: options.primaryColor,
			borderRadius: 4,
			color: "#fff"
		},
		buttonBack: {
			...buttonBase,
			color: options.primaryColor,
			marginLeft: "auto",
			marginRight: 5
		},
		buttonClose: {
			...buttonBase,
			color: options.textColor,
			height: 14,
			padding: 15,
			position: "absolute",
			right: 0,
			top: 0,
			width: 14
		},
		buttonSkip: {
			...buttonBase,
			color: options.textColor,
			fontSize: 14
		},
		overlay: {
			...overlay,
			backgroundColor: options.overlayColor,
			mixBlendMode: "hard-light"
		},
		overlayLegacy: { ...overlay },
		overlayLegacyCenter: {
			...overlay,
			backgroundColor: options.overlayColor
		},
		spotlight: {
			...spotlight,
			backgroundColor: "gray"
		},
		spotlightLegacy: {
			...spotlight,
			boxShadow: `0 0 0 9999px ${options.overlayColor}, ${options.spotlightShadow}`
		},
		floaterStyles: {
			arrow: { color: (_e = (_d = (_c = mergedFloaterProps == null ? void 0 : mergedFloaterProps.styles) == null ? void 0 : _c.arrow) == null ? void 0 : _d.color) != null ? _e : options.arrowColor },
			options: { zIndex: options.zIndex + 100 }
		},
		options
	}, mergedStyles);
}
function getTourProps(props) {
	return pick(props, "beaconComponent", "disableCloseOnEsc", "disableOverlay", "disableOverlayClose", "disableScrolling", "disableScrollParentFix", "floaterProps", "hideBackButton", "hideCloseButton", "locale", "showProgress", "showSkipButton", "spotlightClicks", "spotlightPadding", "styles", "tooltipComponent");
}
function getMergedStep(props, currentStep) {
	var _a, _b, _c, _d, _e, _f;
	const step = currentStep != null ? currentStep : {};
	const mergedStep = import_cjs.default.all([
		defaultStep,
		getTourProps(props),
		step
	], { isMergeableObject: src_default.plainObject });
	const mergedStyles = getStyles(props, mergedStep);
	const scrollParent2 = hasCustomScrollParent(getElement(mergedStep.target), mergedStep.disableScrollParentFix);
	const floaterProps = import_cjs.default.all([
		defaultFloaterProps,
		(_a = props.floaterProps) != null ? _a : {},
		(_b = mergedStep.floaterProps) != null ? _b : {}
	]);
	floaterProps.offset = mergedStep.offset;
	floaterProps.styles = (0, import_cjs.default)((_c = floaterProps.styles) != null ? _c : {}, mergedStyles.floaterStyles);
	floaterProps.offset += (_e = (_d = props.spotlightPadding) != null ? _d : mergedStep.spotlightPadding) != null ? _e : 0;
	if (mergedStep.placementBeacon && floaterProps.wrapperOptions) floaterProps.wrapperOptions.placement = mergedStep.placementBeacon;
	if (scrollParent2 && floaterProps.options.preventOverflow) floaterProps.options.preventOverflow.boundariesElement = "window";
	return {
		...mergedStep,
		locale: import_cjs.default.all([
			defaultLocale,
			(_f = props.locale) != null ? _f : {},
			mergedStep.locale || {}
		]),
		floaterProps,
		styles: omit(mergedStyles, "floaterStyles")
	};
}
function validateStep(step, debug = false) {
	if (!src_default.plainObject(step)) {
		log({
			title: "validateStep",
			data: "step must be an object",
			warn: true,
			debug
		});
		return false;
	}
	if (!step.target) {
		log({
			title: "validateStep",
			data: "target is missing from the step",
			warn: true,
			debug
		});
		return false;
	}
	return true;
}
function validateSteps(steps, debug = false) {
	if (!src_default.array(steps)) {
		log({
			title: "validateSteps",
			data: "steps must be an array",
			warn: true,
			debug
		});
		return false;
	}
	return steps.every((d) => validateStep(d, debug));
}
function createStore(options) {
	return new Store(options);
}
function JoyrideSpotlight({ styles }) {
	return /* @__PURE__ */ createElement("div", {
		key: "JoyrideSpotlight",
		className: "react-joyride__spotlight",
		"data-test-id": "spotlight",
		style: styles
	});
}
function JoyrideTooltipCloseButton({ styles, ...props }) {
	const { color, height, width, ...style } = styles;
	return /* @__PURE__ */ _storybook_global_react_default.createElement("button", {
		style,
		type: "button",
		...props
	}, /* @__PURE__ */ _storybook_global_react_default.createElement("svg", {
		height: typeof height === "number" ? `${height}px` : height,
		preserveAspectRatio: "xMidYMid",
		version: "1.1",
		viewBox: "0 0 18 18",
		width: typeof width === "number" ? `${width}px` : width,
		xmlns: "http://www.w3.org/2000/svg"
	}, /* @__PURE__ */ _storybook_global_react_default.createElement("g", null, /* @__PURE__ */ _storybook_global_react_default.createElement("path", {
		d: "M8.13911129,9.00268191 L0.171521827,17.0258467 C-0.0498027049,17.248715 -0.0498027049,17.6098394 0.171521827,17.8327545 C0.28204354,17.9443526 0.427188206,17.9998706 0.572051765,17.9998706 C0.71714958,17.9998706 0.862013139,17.9443526 0.972581703,17.8327545 L9.0000937,9.74924618 L17.0276057,17.8327545 C17.1384085,17.9443526 17.2832721,17.9998706 17.4281356,17.9998706 C17.5729992,17.9998706 17.718097,17.9443526 17.8286656,17.8327545 C18.0499901,17.6098862 18.0499901,17.2487618 17.8286656,17.0258467 L9.86135722,9.00268191 L17.8340066,0.973848225 C18.0553311,0.750979934 18.0553311,0.389855532 17.8340066,0.16694039 C17.6126821,-0.0556467968 17.254037,-0.0556467968 17.0329467,0.16694039 L9.00042166,8.25611765 L0.967006424,0.167268345 C0.745681892,-0.0553188426 0.387317931,-0.0553188426 0.165993399,0.167268345 C-0.0553311331,0.390136635 -0.0553311331,0.751261038 0.165993399,0.974176179 L8.13920499,9.00268191 L8.13911129,9.00268191 Z",
		fill: color
	}))));
}
function JoyrideTooltipContainer(props) {
	const { backProps, closeProps, index, isLastStep, primaryProps, skipProps, step, tooltipProps } = props;
	const { content, hideBackButton, hideCloseButton, hideFooter, showSkipButton, styles, title } = step;
	const output = {};
	output.primary = /* @__PURE__ */ createElement("button", {
		"data-test-id": "button-primary",
		style: styles.buttonNext,
		type: "button",
		...primaryProps
	});
	if (showSkipButton && !isLastStep) output.skip = /* @__PURE__ */ createElement("button", {
		"aria-live": "off",
		"data-test-id": "button-skip",
		style: styles.buttonSkip,
		type: "button",
		...skipProps
	});
	if (!hideBackButton && index > 0) output.back = /* @__PURE__ */ createElement("button", {
		"data-test-id": "button-back",
		style: styles.buttonBack,
		type: "button",
		...backProps
	});
	output.close = !hideCloseButton && /* @__PURE__ */ createElement(CloseButton_default, {
		"data-test-id": "button-close",
		styles: styles.buttonClose,
		...closeProps
	});
	return /* @__PURE__ */ createElement("div", {
		key: "JoyrideTooltip",
		"aria-label": getReactNodeText(title != null ? title : content),
		className: "react-joyride__tooltip",
		style: styles.tooltip,
		...tooltipProps
	}, /* @__PURE__ */ createElement("div", { style: styles.tooltipContainer }, title && /* @__PURE__ */ createElement("h1", {
		"aria-label": getReactNodeText(title),
		style: styles.tooltipTitle
	}, title), /* @__PURE__ */ createElement("div", { style: styles.tooltipContent }, content)), !hideFooter && /* @__PURE__ */ createElement("div", { style: styles.tooltipFooter }, /* @__PURE__ */ createElement("div", { style: styles.tooltipFooterSpacer }, output.skip), output.back, output.primary), output.close);
}
var import_scroll, import_scrollparent, import_react_innertext, import_cjs, import_cjs$1, __defProp, __defNormalProp, __publicField, ACTIONS, EVENTS, LIFECYCLE, STATUS, isReact16, defaultFloaterProps, defaultLocale, defaultStep, defaultProps, defaultOptions, buttonBase, spotlight, defaultState, validKeys, Store, Spotlight_default, JoyrideOverlay, JoyridePortal, Scope, JoyrideBeacon, CloseButton_default, Container_default, JoyrideTooltip, JoyrideStep, Joyride, components_default;
var init_dist = __esmMin((() => {
	init__storybook_global_react();
	init_dist$3();
	init_dist$1();
	init_dist$2();
	import_scroll = /* @__PURE__ */ __toESM(require_scroll(), 1);
	import_scrollparent = /* @__PURE__ */ __toESM(require_scrollparent(), 1);
	init__storybook_global_react_dom();
	import_react_innertext = /* @__PURE__ */ __toESM(require_react_innertext(), 1);
	import_cjs = /* @__PURE__ */ __toESM(require_cjs(), 1);
	import_cjs$1 = /* @__PURE__ */ __toESM(require_cjs(), 1);
	init_es();
	__defProp = Object.defineProperty;
	__defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, {
		enumerable: true,
		configurable: true,
		writable: true,
		value
	}) : obj[key] = value;
	__publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
	ACTIONS = {
		INIT: "init",
		START: "start",
		STOP: "stop",
		RESET: "reset",
		PREV: "prev",
		NEXT: "next",
		GO: "go",
		CLOSE: "close",
		SKIP: "skip",
		UPDATE: "update"
	};
	EVENTS = {
		TOUR_START: "tour:start",
		STEP_BEFORE: "step:before",
		BEACON: "beacon",
		TOOLTIP: "tooltip",
		STEP_AFTER: "step:after",
		TOUR_END: "tour:end",
		TOUR_STATUS: "tour:status",
		TARGET_NOT_FOUND: "error:target_not_found",
		ERROR: "error"
	};
	LIFECYCLE = {
		INIT: "init",
		READY: "ready",
		BEACON: "beacon",
		TOOLTIP: "tooltip",
		COMPLETE: "complete",
		ERROR: "error"
	};
	STATUS = {
		IDLE: "idle",
		READY: "ready",
		WAITING: "waiting",
		RUNNING: "running",
		PAUSED: "paused",
		SKIPPED: "skipped",
		FINISHED: "finished",
		ERROR: "error"
	};
	isReact16 = createPortal !== void 0;
	defaultFloaterProps = {
		options: { preventOverflow: { boundariesElement: "scrollParent" } },
		wrapperOptions: {
			offset: -18,
			position: true
		}
	};
	defaultLocale = {
		back: "Back",
		close: "Close",
		last: "Last",
		next: "Next",
		nextLabelWithProgress: "Next (Step {step} of {steps})",
		open: "Open the dialog",
		skip: "Skip"
	};
	defaultStep = {
		event: "click",
		placement: "bottom",
		offset: 10,
		disableBeacon: false,
		disableCloseOnEsc: false,
		disableOverlay: false,
		disableOverlayClose: false,
		disableScrollParentFix: false,
		disableScrolling: false,
		hideBackButton: false,
		hideCloseButton: false,
		hideFooter: false,
		isFixed: false,
		locale: defaultLocale,
		showProgress: false,
		showSkipButton: false,
		spotlightClicks: false,
		spotlightPadding: 10
	};
	defaultProps = {
		continuous: false,
		debug: false,
		disableCloseOnEsc: false,
		disableOverlay: false,
		disableOverlayClose: false,
		disableScrolling: false,
		disableScrollParentFix: false,
		getHelpers: void 0,
		hideBackButton: false,
		run: true,
		scrollOffset: 20,
		scrollDuration: 300,
		scrollToFirstStep: false,
		showSkipButton: false,
		showProgress: false,
		spotlightClicks: false,
		spotlightPadding: 10,
		steps: []
	};
	defaultOptions = {
		arrowColor: "#fff",
		backgroundColor: "#fff",
		beaconSize: 36,
		overlayColor: "rgba(0, 0, 0, 0.5)",
		primaryColor: "#f04",
		spotlightShadow: "0 0 15px rgba(0, 0, 0, 0.5)",
		textColor: "#333",
		width: 380,
		zIndex: 100
	};
	buttonBase = {
		backgroundColor: "transparent",
		border: 0,
		borderRadius: 0,
		color: "#555",
		cursor: "pointer",
		fontSize: 16,
		lineHeight: 1,
		padding: 8,
		WebkitAppearance: "none"
	};
	spotlight = {
		borderRadius: 4,
		position: "absolute"
	};
	defaultState = {
		action: "init",
		controlled: false,
		index: 0,
		lifecycle: LIFECYCLE.INIT,
		origin: null,
		size: 0,
		status: STATUS.IDLE
	};
	validKeys = objectKeys(omit(defaultState, "controlled", "size"));
	Store = class {
		constructor(options) {
			__publicField(this, "beaconPopper");
			__publicField(this, "tooltipPopper");
			__publicField(this, "data", /* @__PURE__ */ new Map());
			__publicField(this, "listener");
			__publicField(this, "store", /* @__PURE__ */ new Map());
			__publicField(this, "addListener", (listener) => {
				this.listener = listener;
			});
			__publicField(this, "setSteps", (steps) => {
				const { size, status } = this.getState();
				const state = {
					size: steps.length,
					status
				};
				this.data.set("steps", steps);
				if (status === STATUS.WAITING && !size && steps.length) state.status = STATUS.RUNNING;
				this.setState(state);
			});
			__publicField(this, "getPopper", (name) => {
				if (name === "beacon") return this.beaconPopper;
				return this.tooltipPopper;
			});
			__publicField(this, "setPopper", (name, popper) => {
				if (name === "beacon") this.beaconPopper = popper;
				else this.tooltipPopper = popper;
			});
			__publicField(this, "cleanupPoppers", () => {
				this.beaconPopper = null;
				this.tooltipPopper = null;
			});
			__publicField(this, "close", (origin = null) => {
				const { index, status } = this.getState();
				if (status !== STATUS.RUNNING) return;
				this.setState({ ...this.getNextState({
					action: ACTIONS.CLOSE,
					index: index + 1,
					origin
				}) });
			});
			__publicField(this, "go", (nextIndex) => {
				const { controlled, status } = this.getState();
				if (controlled || status !== STATUS.RUNNING) return;
				const step = this.getSteps()[nextIndex];
				this.setState({
					...this.getNextState({
						action: ACTIONS.GO,
						index: nextIndex
					}),
					status: step ? status : STATUS.FINISHED
				});
			});
			__publicField(this, "info", () => this.getState());
			__publicField(this, "next", () => {
				const { index, status } = this.getState();
				if (status !== STATUS.RUNNING) return;
				this.setState(this.getNextState({
					action: ACTIONS.NEXT,
					index: index + 1
				}));
			});
			__publicField(this, "open", () => {
				const { status } = this.getState();
				if (status !== STATUS.RUNNING) return;
				this.setState({ ...this.getNextState({
					action: ACTIONS.UPDATE,
					lifecycle: LIFECYCLE.TOOLTIP
				}) });
			});
			__publicField(this, "prev", () => {
				const { index, status } = this.getState();
				if (status !== STATUS.RUNNING) return;
				this.setState({ ...this.getNextState({
					action: ACTIONS.PREV,
					index: index - 1
				}) });
			});
			__publicField(this, "reset", (restart = false) => {
				const { controlled } = this.getState();
				if (controlled) return;
				this.setState({
					...this.getNextState({
						action: ACTIONS.RESET,
						index: 0
					}),
					status: restart ? STATUS.RUNNING : STATUS.READY
				});
			});
			__publicField(this, "skip", () => {
				const { status } = this.getState();
				if (status !== STATUS.RUNNING) return;
				this.setState({
					action: ACTIONS.SKIP,
					lifecycle: LIFECYCLE.INIT,
					status: STATUS.SKIPPED
				});
			});
			__publicField(this, "start", (nextIndex) => {
				const { index, size } = this.getState();
				this.setState({
					...this.getNextState({
						action: ACTIONS.START,
						index: src_default.number(nextIndex) ? nextIndex : index
					}, true),
					status: size ? STATUS.RUNNING : STATUS.WAITING
				});
			});
			__publicField(this, "stop", (advance = false) => {
				const { index, status } = this.getState();
				if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) return;
				this.setState({
					...this.getNextState({
						action: ACTIONS.STOP,
						index: index + (advance ? 1 : 0)
					}),
					status: STATUS.PAUSED
				});
			});
			__publicField(this, "update", (state) => {
				var _a, _b;
				if (!hasValidKeys(state, validKeys)) throw new Error(`State is not valid. Valid keys: ${validKeys.join(", ")}`);
				this.setState({ ...this.getNextState({
					...this.getState(),
					...state,
					action: (_a = state.action) != null ? _a : ACTIONS.UPDATE,
					origin: (_b = state.origin) != null ? _b : null
				}, true) });
			});
			const { continuous = false, stepIndex, steps = [] } = options != null ? options : {};
			this.setState({
				action: ACTIONS.INIT,
				controlled: src_default.number(stepIndex),
				continuous,
				index: src_default.number(stepIndex) ? stepIndex : 0,
				lifecycle: LIFECYCLE.INIT,
				origin: null,
				status: steps.length ? STATUS.READY : STATUS.IDLE
			}, true);
			this.beaconPopper = null;
			this.tooltipPopper = null;
			this.listener = null;
			this.setSteps(steps);
		}
		getState() {
			if (!this.store.size) return { ...defaultState };
			return {
				action: this.store.get("action") || "",
				controlled: this.store.get("controlled") || false,
				index: parseInt(this.store.get("index"), 10),
				lifecycle: this.store.get("lifecycle") || "",
				origin: this.store.get("origin") || null,
				size: this.store.get("size") || 0,
				status: this.store.get("status") || ""
			};
		}
		getNextState(state, force = false) {
			var _a, _b, _c, _d, _e;
			const { action, controlled, index, size, status } = this.getState();
			const newIndex = src_default.number(state.index) ? state.index : index;
			const nextIndex = controlled && !force ? index : Math.min(Math.max(newIndex, 0), size);
			return {
				action: (_a = state.action) != null ? _a : action,
				controlled,
				index: nextIndex,
				lifecycle: (_b = state.lifecycle) != null ? _b : LIFECYCLE.INIT,
				origin: (_c = state.origin) != null ? _c : null,
				size: (_d = state.size) != null ? _d : size,
				status: nextIndex === size ? STATUS.FINISHED : (_e = state.status) != null ? _e : status
			};
		}
		getSteps() {
			const steps = this.data.get("steps");
			return Array.isArray(steps) ? steps : [];
		}
		hasUpdatedState(oldState) {
			return JSON.stringify(oldState) !== JSON.stringify(this.getState());
		}
		setState(nextState, initial = false) {
			const state = this.getState();
			const { action, index, lifecycle, origin = null, size, status } = {
				...state,
				...nextState
			};
			this.store.set("action", action);
			this.store.set("index", index);
			this.store.set("lifecycle", lifecycle);
			this.store.set("origin", origin);
			this.store.set("size", size);
			this.store.set("status", status);
			if (initial) {
				this.store.set("controlled", nextState.controlled);
				this.store.set("continuous", nextState.continuous);
			}
			if (this.listener && this.hasUpdatedState(state)) this.listener(this.getState());
		}
		getHelpers() {
			return {
				close: this.close,
				go: this.go,
				info: this.info,
				next: this.next,
				open: this.open,
				prev: this.prev,
				reset: this.reset,
				skip: this.skip
			};
		}
	};
	Spotlight_default = JoyrideSpotlight;
	JoyrideOverlay = class extends Component {
		constructor() {
			super(...arguments);
			__publicField(this, "isActive", false);
			__publicField(this, "resizeTimeout");
			__publicField(this, "scrollTimeout");
			__publicField(this, "scrollParent");
			__publicField(this, "state", {
				isScrolling: false,
				mouseOverSpotlight: false,
				showSpotlight: true
			});
			__publicField(this, "hideSpotlight", () => {
				const { continuous, disableOverlay, lifecycle } = this.props;
				const hiddenLifecycles = [
					LIFECYCLE.INIT,
					LIFECYCLE.BEACON,
					LIFECYCLE.COMPLETE,
					LIFECYCLE.ERROR
				];
				return disableOverlay || (continuous ? hiddenLifecycles.includes(lifecycle) : lifecycle !== LIFECYCLE.TOOLTIP);
			});
			__publicField(this, "handleMouseMove", (event) => {
				const { mouseOverSpotlight } = this.state;
				const { height, left, position, top, width } = this.spotlightStyles;
				const offsetY = position === "fixed" ? event.clientY : event.pageY;
				const offsetX = position === "fixed" ? event.clientX : event.pageX;
				const inSpotlightHeight = offsetY >= top && offsetY <= top + height;
				const inSpotlight = offsetX >= left && offsetX <= left + width && inSpotlightHeight;
				if (inSpotlight !== mouseOverSpotlight) this.updateState({ mouseOverSpotlight: inSpotlight });
			});
			__publicField(this, "handleScroll", () => {
				const { target } = this.props;
				const element = getElement(target);
				if (this.scrollParent !== document) {
					const { isScrolling } = this.state;
					if (!isScrolling) this.updateState({
						isScrolling: true,
						showSpotlight: false
					});
					clearTimeout(this.scrollTimeout);
					this.scrollTimeout = window.setTimeout(() => {
						this.updateState({
							isScrolling: false,
							showSpotlight: true
						});
					}, 50);
				} else if (hasPosition(element, "sticky")) this.updateState({});
			});
			__publicField(this, "handleResize", () => {
				clearTimeout(this.resizeTimeout);
				this.resizeTimeout = window.setTimeout(() => {
					if (!this.isActive) return;
					this.forceUpdate();
				}, 100);
			});
		}
		componentDidMount() {
			const { debug, disableScrolling, disableScrollParentFix = false, target } = this.props;
			const element = getElement(target);
			this.scrollParent = getScrollParent(element != null ? element : document.body, disableScrollParentFix, true);
			this.isActive = true;
			window.addEventListener("resize", this.handleResize);
		}
		componentDidUpdate(previousProps) {
			var _a;
			const { disableScrollParentFix, lifecycle, spotlightClicks, target } = this.props;
			const { changed } = treeChanges(previousProps, this.props);
			if (changed("target") || changed("disableScrollParentFix")) {
				const element = getElement(target);
				this.scrollParent = getScrollParent(element != null ? element : document.body, disableScrollParentFix, true);
			}
			if (changed("lifecycle", LIFECYCLE.TOOLTIP)) {
				(_a = this.scrollParent) == null || _a.addEventListener("scroll", this.handleScroll, { passive: true });
				setTimeout(() => {
					const { isScrolling } = this.state;
					if (!isScrolling) this.updateState({ showSpotlight: true });
				}, 100);
			}
			if (changed("spotlightClicks") || changed("disableOverlay") || changed("lifecycle")) {
				if (spotlightClicks && lifecycle === LIFECYCLE.TOOLTIP) window.addEventListener("mousemove", this.handleMouseMove, false);
				else if (lifecycle !== LIFECYCLE.TOOLTIP) window.removeEventListener("mousemove", this.handleMouseMove);
			}
		}
		componentWillUnmount() {
			var _a;
			this.isActive = false;
			window.removeEventListener("mousemove", this.handleMouseMove);
			window.removeEventListener("resize", this.handleResize);
			clearTimeout(this.resizeTimeout);
			clearTimeout(this.scrollTimeout);
			(_a = this.scrollParent) == null || _a.removeEventListener("scroll", this.handleScroll);
		}
		get overlayStyles() {
			const { mouseOverSpotlight } = this.state;
			const { disableOverlayClose, placement, styles } = this.props;
			let baseStyles = styles.overlay;
			if (isLegacy()) baseStyles = placement === "center" ? styles.overlayLegacyCenter : styles.overlayLegacy;
			return {
				cursor: disableOverlayClose ? "default" : "pointer",
				height: getDocumentHeight(),
				pointerEvents: mouseOverSpotlight ? "none" : "auto",
				...baseStyles
			};
		}
		get spotlightStyles() {
			var _a, _b, _c;
			const { showSpotlight } = this.state;
			const { disableScrollParentFix = false, spotlightClicks, spotlightPadding = 0, styles, target } = this.props;
			const element = getElement(target);
			const elementRect = getClientRect(element);
			const isFixedTarget = hasPosition(element);
			const top = getElementPosition(element, spotlightPadding, disableScrollParentFix);
			return {
				...isLegacy() ? styles.spotlightLegacy : styles.spotlight,
				height: Math.round(((_a = elementRect == null ? void 0 : elementRect.height) != null ? _a : 0) + spotlightPadding * 2),
				left: Math.round(((_b = elementRect == null ? void 0 : elementRect.left) != null ? _b : 0) - spotlightPadding),
				opacity: showSpotlight ? 1 : 0,
				pointerEvents: spotlightClicks ? "none" : "auto",
				position: isFixedTarget ? "fixed" : "absolute",
				top,
				transition: "opacity 0.2s",
				width: Math.round(((_c = elementRect == null ? void 0 : elementRect.width) != null ? _c : 0) + spotlightPadding * 2)
			};
		}
		updateState(state) {
			if (!this.isActive) return;
			this.setState((previousState) => ({
				...previousState,
				...state
			}));
		}
		render() {
			const { showSpotlight } = this.state;
			const { onClickOverlay, placement } = this.props;
			const { hideSpotlight, overlayStyles, spotlightStyles } = this;
			if (hideSpotlight()) return null;
			let spotlight2 = placement !== "center" && showSpotlight && /* @__PURE__ */ createElement(Spotlight_default, { styles: spotlightStyles });
			if (getBrowser() === "safari") {
				const { mixBlendMode, zIndex, ...safariOverlay } = overlayStyles;
				spotlight2 = /* @__PURE__ */ createElement("div", { style: { ...safariOverlay } }, spotlight2);
				delete overlayStyles.backgroundColor;
			}
			return /* @__PURE__ */ createElement("div", {
				className: "react-joyride__overlay",
				"data-test-id": "overlay",
				onClick: onClickOverlay,
				role: "presentation",
				style: overlayStyles
			}, spotlight2);
		}
	};
	JoyridePortal = class extends Component {
		constructor() {
			super(...arguments);
			__publicField(this, "node", null);
		}
		componentDidMount() {
			const { id } = this.props;
			if (!canUseDOM()) return;
			this.node = document.createElement("div");
			this.node.id = id;
			document.body.appendChild(this.node);
			if (!isReact16) this.renderReact15();
		}
		componentDidUpdate() {
			if (!canUseDOM()) return;
			if (!isReact16) this.renderReact15();
		}
		componentWillUnmount() {
			if (!canUseDOM() || !this.node) return;
			if (!isReact16) unmountComponentAtNode(this.node);
			if (this.node.parentNode === document.body) {
				document.body.removeChild(this.node);
				this.node = null;
			}
		}
		renderReact15() {
			if (!canUseDOM()) return;
			const { children } = this.props;
			if (this.node) unstable_renderSubtreeIntoContainer(this, children, this.node);
		}
		renderReact16() {
			if (!canUseDOM() || !isReact16) return null;
			const { children } = this.props;
			if (!this.node) return null;
			return createPortal(children, this.node);
		}
		render() {
			if (!isReact16) return null;
			return this.renderReact16();
		}
	};
	Scope = class {
		constructor(element, options) {
			__publicField(this, "element");
			__publicField(this, "options");
			__publicField(this, "canBeTabbed", (element) => {
				const { tabIndex } = element;
				if (tabIndex === null || tabIndex < 0) return false;
				return this.canHaveFocus(element);
			});
			__publicField(this, "canHaveFocus", (element) => {
				const validTabNodes = /input|select|textarea|button|object/;
				const nodeName = element.nodeName.toLowerCase();
				return (validTabNodes.test(nodeName) && !element.getAttribute("disabled") || nodeName === "a" && !!element.getAttribute("href")) && this.isVisible(element);
			});
			__publicField(this, "findValidTabElements", () => [].slice.call(this.element.querySelectorAll("*"), 0).filter(this.canBeTabbed));
			__publicField(this, "handleKeyDown", (event) => {
				const { code = "Tab" } = this.options;
				if (event.code === code) this.interceptTab(event);
			});
			__publicField(this, "interceptTab", (event) => {
				event.preventDefault();
				const elements = this.findValidTabElements();
				const { shiftKey } = event;
				if (!elements.length) return;
				let x = document.activeElement ? elements.indexOf(document.activeElement) : 0;
				if (x === -1 || !shiftKey && x + 1 === elements.length) x = 0;
				else if (shiftKey && x === 0) x = elements.length - 1;
				else x += shiftKey ? -1 : 1;
				elements[x].focus();
			});
			__publicField(this, "isHidden", (element) => {
				const noSize = element.offsetWidth <= 0 && element.offsetHeight <= 0;
				const style = window.getComputedStyle(element);
				if (noSize && !element.innerHTML) return true;
				return noSize && style.getPropertyValue("overflow") !== "visible" || style.getPropertyValue("display") === "none";
			});
			__publicField(this, "isVisible", (element) => {
				let parentElement = element;
				while (parentElement) if (parentElement instanceof HTMLElement) {
					if (parentElement === document.body) break;
					if (this.isHidden(parentElement)) return false;
					parentElement = parentElement.parentNode;
				}
				return true;
			});
			__publicField(this, "removeScope", () => {
				window.removeEventListener("keydown", this.handleKeyDown);
			});
			__publicField(this, "checkFocus", (target) => {
				if (document.activeElement !== target) {
					target.focus();
					window.requestAnimationFrame(() => this.checkFocus(target));
				}
			});
			__publicField(this, "setFocus", () => {
				const { selector } = this.options;
				if (!selector) return;
				const target = this.element.querySelector(selector);
				if (target) window.requestAnimationFrame(() => this.checkFocus(target));
			});
			if (!(element instanceof HTMLElement)) throw new TypeError("Invalid parameter: element must be an HTMLElement");
			this.element = element;
			this.options = options;
			window.addEventListener("keydown", this.handleKeyDown, false);
			this.setFocus();
		}
	};
	JoyrideBeacon = class extends Component {
		constructor(props) {
			super(props);
			__publicField(this, "beacon", null);
			__publicField(this, "setBeaconRef", (c) => {
				this.beacon = c;
			});
			if (props.beaconComponent) return;
			const head = document.head || document.getElementsByTagName("head")[0];
			const style = document.createElement("style");
			style.id = "joyride-beacon-animation";
			if (props.nonce) style.setAttribute("nonce", props.nonce);
			style.appendChild(document.createTextNode(`
        @keyframes joyride-beacon-inner {
          20% {
            opacity: 0.9;
          }
        
          90% {
            opacity: 0.7;
          }
        }
        
        @keyframes joyride-beacon-outer {
          0% {
            transform: scale(1);
          }
        
          45% {
            opacity: 0.7;
            transform: scale(0.75);
          }
        
          100% {
            opacity: 0.9;
            transform: scale(1);
          }
        }
      `));
			head.appendChild(style);
		}
		componentDidMount() {
			const { shouldFocus } = this.props;
			setTimeout(() => {
				if (src_default.domElement(this.beacon) && shouldFocus) this.beacon.focus();
			}, 0);
		}
		componentWillUnmount() {
			const style = document.getElementById("joyride-beacon-animation");
			if (style == null ? void 0 : style.parentNode) style.parentNode.removeChild(style);
		}
		render() {
			const { beaconComponent, continuous, index, isLastStep, locale, onClickOrHover, size, step, styles } = this.props;
			const title = getReactNodeText(locale.open);
			const sharedProps = {
				"aria-label": title,
				onClick: onClickOrHover,
				onMouseEnter: onClickOrHover,
				ref: this.setBeaconRef,
				title
			};
			let component;
			if (beaconComponent) component = /* @__PURE__ */ createElement(beaconComponent, {
				continuous,
				index,
				isLastStep,
				size,
				step,
				...sharedProps
			});
			else component = /* @__PURE__ */ createElement("button", {
				key: "JoyrideBeacon",
				className: "react-joyride__beacon",
				"data-test-id": "button-beacon",
				style: styles.beacon,
				type: "button",
				...sharedProps
			}, /* @__PURE__ */ createElement("span", { style: styles.beaconInner }), /* @__PURE__ */ createElement("span", { style: styles.beaconOuter }));
			return component;
		}
	};
	CloseButton_default = JoyrideTooltipCloseButton;
	Container_default = JoyrideTooltipContainer;
	JoyrideTooltip = class extends Component {
		constructor() {
			super(...arguments);
			__publicField(this, "handleClickBack", (event) => {
				event.preventDefault();
				const { helpers } = this.props;
				helpers.prev();
			});
			__publicField(this, "handleClickClose", (event) => {
				event.preventDefault();
				const { helpers } = this.props;
				helpers.close("button_close");
			});
			__publicField(this, "handleClickPrimary", (event) => {
				event.preventDefault();
				const { continuous, helpers } = this.props;
				if (!continuous) {
					helpers.close("button_primary");
					return;
				}
				helpers.next();
			});
			__publicField(this, "handleClickSkip", (event) => {
				event.preventDefault();
				const { helpers } = this.props;
				helpers.skip();
			});
			__publicField(this, "getElementsProps", () => {
				const { continuous, index, isLastStep, setTooltipRef, size, step } = this.props;
				const { back, close, last, next, nextLabelWithProgress, skip } = step.locale;
				const backText = getReactNodeText(back);
				const closeText = getReactNodeText(close);
				const lastText = getReactNodeText(last);
				const nextText = getReactNodeText(next);
				const skipText = getReactNodeText(skip);
				let primary = close;
				let primaryText = closeText;
				if (continuous) {
					primary = next;
					primaryText = nextText;
					if (step.showProgress && !isLastStep) {
						const labelWithProgress = getReactNodeText(nextLabelWithProgress, {
							step: index + 1,
							steps: size
						});
						primary = replaceLocaleContent(nextLabelWithProgress, index + 1, size);
						primaryText = labelWithProgress;
					}
					if (isLastStep) {
						primary = last;
						primaryText = lastText;
					}
				}
				return {
					backProps: {
						"aria-label": backText,
						children: back,
						"data-action": "back",
						onClick: this.handleClickBack,
						role: "button",
						title: backText
					},
					closeProps: {
						"aria-label": closeText,
						children: close,
						"data-action": "close",
						onClick: this.handleClickClose,
						role: "button",
						title: closeText
					},
					primaryProps: {
						"aria-label": primaryText,
						children: primary,
						"data-action": "primary",
						onClick: this.handleClickPrimary,
						role: "button",
						title: primaryText
					},
					skipProps: {
						"aria-label": skipText,
						children: skip,
						"data-action": "skip",
						onClick: this.handleClickSkip,
						role: "button",
						title: skipText
					},
					tooltipProps: {
						"aria-modal": true,
						ref: setTooltipRef,
						role: "alertdialog"
					}
				};
			});
		}
		render() {
			const { continuous, index, isLastStep, setTooltipRef, size, step } = this.props;
			const { beaconComponent, tooltipComponent, ...cleanStep } = step;
			let component;
			if (tooltipComponent) component = /* @__PURE__ */ createElement(tooltipComponent, {
				...this.getElementsProps(),
				continuous,
				index,
				isLastStep,
				size,
				step: cleanStep,
				setTooltipRef
			});
			else component = /* @__PURE__ */ createElement(Container_default, {
				...this.getElementsProps(),
				continuous,
				index,
				isLastStep,
				size,
				step
			});
			return component;
		}
	};
	JoyrideStep = class extends Component {
		constructor() {
			super(...arguments);
			__publicField(this, "scope", null);
			__publicField(this, "tooltip", null);
			/**
			* Beacon click/hover event listener
			*/
			__publicField(this, "handleClickHoverBeacon", (event) => {
				const { step, store } = this.props;
				if (event.type === "mouseenter" && step.event !== "hover") return;
				store.update({ lifecycle: LIFECYCLE.TOOLTIP });
			});
			__publicField(this, "setTooltipRef", (element) => {
				this.tooltip = element;
			});
			__publicField(this, "setPopper", (popper, type) => {
				var _a;
				const { action, lifecycle, step, store } = this.props;
				if (type === "wrapper") store.setPopper("beacon", popper);
				else store.setPopper("tooltip", popper);
				if (store.getPopper("beacon") && (store.getPopper("tooltip") || step.placement === "center") && lifecycle === LIFECYCLE.INIT) store.update({
					action,
					lifecycle: LIFECYCLE.READY
				});
				if ((_a = step.floaterProps) == null ? void 0 : _a.getPopper) step.floaterProps.getPopper(popper, type);
			});
			__publicField(this, "renderTooltip", (renderProps) => {
				const { continuous, helpers, index, size, step } = this.props;
				return /* @__PURE__ */ createElement(JoyrideTooltip, {
					continuous,
					helpers,
					index,
					isLastStep: index + 1 === size,
					setTooltipRef: this.setTooltipRef,
					size,
					step,
					...renderProps
				});
			});
		}
		componentDidMount() {
			const { debug, index } = this.props;
			log({
				title: `step:${index}`,
				data: [{
					key: "props",
					value: this.props
				}],
				debug
			});
		}
		componentDidUpdate(previousProps) {
			var _a;
			const { action, callback, continuous, controlled, debug, helpers, index, lifecycle, shouldScroll: shouldScroll2, status, step, store } = this.props;
			const { changed, changedFrom } = treeChanges(previousProps, this.props);
			const state = helpers.info();
			const skipBeacon = continuous && action !== ACTIONS.CLOSE && (index > 0 || action === ACTIONS.PREV);
			const hasStoreChanged = changed("action") || changed("index") || changed("lifecycle") || changed("status");
			const isInitial = changedFrom("lifecycle", [LIFECYCLE.TOOLTIP, LIFECYCLE.INIT], LIFECYCLE.INIT);
			const isAfterAction = changed("action", [
				ACTIONS.NEXT,
				ACTIONS.PREV,
				ACTIONS.SKIP,
				ACTIONS.CLOSE
			]);
			const isControlled = controlled && index === previousProps.index;
			if (isAfterAction && (isInitial || isControlled)) callback({
				...state,
				index: previousProps.index,
				lifecycle: LIFECYCLE.COMPLETE,
				step: previousProps.step,
				type: EVENTS.STEP_AFTER
			});
			if (step.placement === "center" && status === STATUS.RUNNING && changed("index") && action !== ACTIONS.START && lifecycle === LIFECYCLE.INIT) store.update({ lifecycle: LIFECYCLE.READY });
			if (hasStoreChanged) {
				const element = getElement(step.target);
				const elementExists = !!element;
				if (elementExists && isElementVisible(element)) {
					if (changedFrom("status", STATUS.READY, STATUS.RUNNING) || changedFrom("lifecycle", LIFECYCLE.INIT, LIFECYCLE.READY)) callback({
						...state,
						step,
						type: EVENTS.STEP_BEFORE
					});
				} else {
					console.warn(elementExists ? "Target not visible" : "Target not mounted", step);
					callback({
						...state,
						type: EVENTS.TARGET_NOT_FOUND,
						step
					});
					if (!controlled) store.update({ index: index + (action === ACTIONS.PREV ? -1 : 1) });
				}
			}
			if (changedFrom("lifecycle", LIFECYCLE.INIT, LIFECYCLE.READY)) store.update({ lifecycle: hideBeacon(step) || skipBeacon ? LIFECYCLE.TOOLTIP : LIFECYCLE.BEACON });
			if (changed("index")) log({
				title: `step:${lifecycle}`,
				data: [{
					key: "props",
					value: this.props
				}],
				debug
			});
			if (changed("lifecycle", LIFECYCLE.BEACON)) callback({
				...state,
				step,
				type: EVENTS.BEACON
			});
			if (changed("lifecycle", LIFECYCLE.TOOLTIP)) {
				callback({
					...state,
					step,
					type: EVENTS.TOOLTIP
				});
				if (shouldScroll2 && this.tooltip) {
					this.scope = new Scope(this.tooltip, { selector: "[data-action=primary]" });
					this.scope.setFocus();
				}
			}
			if (changedFrom("lifecycle", [LIFECYCLE.TOOLTIP, LIFECYCLE.INIT], LIFECYCLE.INIT)) {
				(_a = this.scope) == null || _a.removeScope();
				store.cleanupPoppers();
			}
		}
		componentWillUnmount() {
			var _a;
			(_a = this.scope) == null || _a.removeScope();
		}
		get open() {
			const { lifecycle, step } = this.props;
			return hideBeacon(step) || lifecycle === LIFECYCLE.TOOLTIP;
		}
		render() {
			const { continuous, debug, index, nonce, shouldScroll: shouldScroll2, size, step } = this.props;
			const target = getElement(step.target);
			if (!validateStep(step) || !src_default.domElement(target)) return null;
			return /* @__PURE__ */ createElement("div", {
				key: `JoyrideStep-${index}`,
				className: "react-joyride__step"
			}, /* @__PURE__ */ createElement(ReactFloater, {
				...step.floaterProps,
				component: this.renderTooltip,
				debug,
				getPopper: this.setPopper,
				id: `react-joyride-step-${index}`,
				open: this.open,
				placement: step.placement,
				target: step.target
			}, /* @__PURE__ */ createElement(JoyrideBeacon, {
				beaconComponent: step.beaconComponent,
				continuous,
				index,
				isLastStep: index + 1 === size,
				locale: step.locale,
				nonce,
				onClickOrHover: this.handleClickHoverBeacon,
				shouldFocus: shouldScroll2,
				size,
				step,
				styles: step.styles
			})));
		}
	};
	Joyride = class extends Component {
		constructor(props) {
			super(props);
			__publicField(this, "helpers");
			__publicField(this, "store");
			/**
			* Trigger the callback.
			*/
			__publicField(this, "callback", (data) => {
				const { callback } = this.props;
				if (src_default.function(callback)) callback(data);
			});
			/**
			* Keydown event listener
			*/
			__publicField(this, "handleKeyboard", (event) => {
				const { index, lifecycle } = this.state;
				const { steps } = this.props;
				const step = steps[index];
				if (lifecycle === LIFECYCLE.TOOLTIP) {
					if (event.code === "Escape" && step && !step.disableCloseOnEsc) this.store.close("keyboard");
				}
			});
			__publicField(this, "handleClickOverlay", () => {
				const { index } = this.state;
				const { steps } = this.props;
				if (!getMergedStep(this.props, steps[index]).disableOverlayClose) this.helpers.close("overlay");
			});
			/**
			* Sync the store with the component's state
			*/
			__publicField(this, "syncState", (state) => {
				this.setState(state);
			});
			const { debug, getHelpers, run = true, stepIndex } = props;
			this.store = createStore({
				...props,
				controlled: run && src_default.number(stepIndex)
			});
			this.helpers = this.store.getHelpers();
			const { addListener } = this.store;
			log({
				title: "init",
				data: [{
					key: "props",
					value: this.props
				}, {
					key: "state",
					value: this.state
				}],
				debug
			});
			addListener(this.syncState);
			if (getHelpers) getHelpers(this.helpers);
			this.state = this.store.getState();
		}
		componentDidMount() {
			if (!canUseDOM()) return;
			const { debug, disableCloseOnEsc, run, steps } = this.props;
			const { start } = this.store;
			if (validateSteps(steps, debug) && run) start();
			if (!disableCloseOnEsc) document.body.addEventListener("keydown", this.handleKeyboard, { passive: true });
		}
		componentDidUpdate(previousProps, previousState) {
			if (!canUseDOM()) return;
			const { action, controlled, index, status } = this.state;
			const { debug, run, stepIndex, steps } = this.props;
			const { stepIndex: previousStepIndex, steps: previousSteps } = previousProps;
			const { reset, setSteps, start, stop, update } = this.store;
			const { changed: changedProps } = treeChanges(previousProps, this.props);
			const { changed, changedFrom } = treeChanges(previousState, this.state);
			const step = getMergedStep(this.props, steps[index]);
			const stepsChanged = !equal(previousSteps, steps);
			const stepIndexChanged = src_default.number(stepIndex) && changedProps("stepIndex");
			const target = getElement(step.target);
			if (stepsChanged) if (validateSteps(steps, debug)) setSteps(steps);
			else console.warn("Steps are not valid", steps);
			if (changedProps("run")) if (run) start(stepIndex);
			else stop();
			if (stepIndexChanged) {
				let nextAction = src_default.number(previousStepIndex) && previousStepIndex < stepIndex ? ACTIONS.NEXT : ACTIONS.PREV;
				if (action === ACTIONS.STOP) nextAction = ACTIONS.START;
				if (![STATUS.FINISHED, STATUS.SKIPPED].includes(status)) update({
					action: action === ACTIONS.CLOSE ? ACTIONS.CLOSE : nextAction,
					index: stepIndex,
					lifecycle: LIFECYCLE.INIT
				});
			}
			if (!controlled && status === STATUS.RUNNING && index === 0 && !target) {
				this.store.update({ index: index + 1 });
				this.callback({
					...this.state,
					type: EVENTS.TARGET_NOT_FOUND,
					step
				});
			}
			const callbackData = {
				...this.state,
				index,
				step
			};
			if (changed("action", [
				ACTIONS.NEXT,
				ACTIONS.PREV,
				ACTIONS.SKIP,
				ACTIONS.CLOSE
			]) && changed("status", STATUS.PAUSED)) {
				const previousStep = getMergedStep(this.props, steps[previousState.index]);
				this.callback({
					...callbackData,
					index: previousState.index,
					lifecycle: LIFECYCLE.COMPLETE,
					step: previousStep,
					type: EVENTS.STEP_AFTER
				});
			}
			if (changed("status", [STATUS.FINISHED, STATUS.SKIPPED])) {
				const previousStep = getMergedStep(this.props, steps[previousState.index]);
				if (!controlled) this.callback({
					...callbackData,
					index: previousState.index,
					lifecycle: LIFECYCLE.COMPLETE,
					step: previousStep,
					type: EVENTS.STEP_AFTER
				});
				this.callback({
					...callbackData,
					type: EVENTS.TOUR_END,
					step: previousStep,
					index: previousState.index
				});
				reset();
			} else if (changedFrom("status", [STATUS.IDLE, STATUS.READY], STATUS.RUNNING)) this.callback({
				...callbackData,
				type: EVENTS.TOUR_START
			});
			else if (changed("status") || changed("action", ACTIONS.RESET)) this.callback({
				...callbackData,
				type: EVENTS.TOUR_STATUS
			});
			this.scrollToStep(previousState);
		}
		componentWillUnmount() {
			const { disableCloseOnEsc } = this.props;
			if (!disableCloseOnEsc) document.body.removeEventListener("keydown", this.handleKeyboard);
		}
		scrollToStep(previousState) {
			const { index, lifecycle, status } = this.state;
			const { debug, disableScrollParentFix = false, scrollDuration, scrollOffset = 20, scrollToFirstStep = false, steps } = this.props;
			const step = getMergedStep(this.props, steps[index]);
			const target = getElement(step.target);
			const shouldScrollToStep = shouldScroll({
				isFirstStep: index === 0,
				lifecycle,
				previousLifecycle: previousState.lifecycle,
				scrollToFirstStep,
				step,
				target
			});
			if (status === STATUS.RUNNING && shouldScrollToStep) {
				const hasCustomScroll = hasCustomScrollParent(target, disableScrollParentFix);
				const scrollParent2 = getScrollParent(target, disableScrollParentFix);
				let scrollY = Math.floor(getScrollTo(target, scrollOffset, disableScrollParentFix)) || 0;
				log({
					title: "scrollToStep",
					data: [
						{
							key: "index",
							value: index
						},
						{
							key: "lifecycle",
							value: lifecycle
						},
						{
							key: "status",
							value: status
						}
					],
					debug
				});
				const beaconPopper = this.store.getPopper("beacon");
				const tooltipPopper = this.store.getPopper("tooltip");
				if (lifecycle === LIFECYCLE.BEACON && beaconPopper) {
					const { offsets, placement } = beaconPopper;
					if (!["bottom"].includes(placement) && !hasCustomScroll) scrollY = Math.floor(offsets.popper.top - scrollOffset);
				} else if (lifecycle === LIFECYCLE.TOOLTIP && tooltipPopper) {
					const { flipped, offsets, placement } = tooltipPopper;
					if ([
						"top",
						"right",
						"left"
					].includes(placement) && !flipped && !hasCustomScroll) scrollY = Math.floor(offsets.popper.top - scrollOffset);
					else scrollY -= step.spotlightPadding;
				}
				scrollY = scrollY >= 0 ? scrollY : 0;
				if (status === STATUS.RUNNING) scrollTo(scrollY, {
					element: scrollParent2,
					duration: scrollDuration
				}).then(() => {
					setTimeout(() => {
						var _a;
						(_a = this.store.getPopper("tooltip")) == null || _a.instance.update();
					}, 10);
				});
			}
		}
		render() {
			if (!canUseDOM()) return null;
			const { index, lifecycle, status } = this.state;
			const { continuous = false, debug = false, nonce, scrollToFirstStep = false, steps } = this.props;
			const isRunning = status === STATUS.RUNNING;
			const content = {};
			if (isRunning && steps[index]) {
				const step = getMergedStep(this.props, steps[index]);
				content.step = /* @__PURE__ */ createElement(JoyrideStep, {
					...this.state,
					callback: this.callback,
					continuous,
					debug,
					helpers: this.helpers,
					nonce,
					shouldScroll: !step.disableScrolling && (index !== 0 || scrollToFirstStep),
					step,
					store: this.store
				});
				content.overlay = /* @__PURE__ */ createElement(JoyridePortal, { id: "react-joyride-portal" }, /* @__PURE__ */ createElement(JoyrideOverlay, {
					...step,
					continuous,
					debug,
					lifecycle,
					onClickOverlay: this.handleClickOverlay
				}));
			}
			return /* @__PURE__ */ createElement("div", { className: "react-joyride" }, content.step, content.overlay);
		}
	};
	__publicField(Joyride, "defaultProps", defaultProps);
	components_default = Joyride;
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/collections/getChildNodes.mjs
function $cd5ea4b915021f1d$export$1005530eda016c13(node, collection) {
	if (typeof collection.getChildren === "function") return collection.getChildren(node.key);
	return node.childNodes;
}
function $cd5ea4b915021f1d$export$fbdeaa6a76694f71(iterable) {
	return $cd5ea4b915021f1d$export$5f3398f8733f90e2(iterable, 0);
}
function $cd5ea4b915021f1d$export$5f3398f8733f90e2(iterable, index) {
	if (index < 0) return void 0;
	let i = 0;
	for (let item of iterable) {
		if (i === index) return item;
		i++;
	}
}
function $cd5ea4b915021f1d$export$8c434b3a7a4dad6(collection, a, b) {
	if (a.parentKey === b.parentKey) return a.index - b.index;
	let aAncestors = [...$cd5ea4b915021f1d$var$getAncestors(collection, a), a];
	let bAncestors = [...$cd5ea4b915021f1d$var$getAncestors(collection, b), b];
	let firstNonMatchingAncestor = aAncestors.slice(0, bAncestors.length).findIndex((a, i) => a !== bAncestors[i]);
	if (firstNonMatchingAncestor !== -1) {
		a = aAncestors[firstNonMatchingAncestor];
		b = bAncestors[firstNonMatchingAncestor];
		return a.index - b.index;
	}
	if (aAncestors.findIndex((node) => node === b) >= 0) return 1;
	else if (bAncestors.findIndex((node) => node === a) >= 0) return -1;
	return -1;
}
function $cd5ea4b915021f1d$var$getAncestors(collection, node) {
	let parents = [];
	let currNode = node;
	while (currNode?.parentKey != null) {
		currNode = collection.getItem(currNode.parentKey);
		if (currNode) parents.unshift(currNode);
	}
	return parents;
}
var init_getChildNodes = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/selection/Selection.mjs
var $8b2540e09867b15e$export$52baac22726c72bf;
var init_Selection = __esmMin((() => {
	$8b2540e09867b15e$export$52baac22726c72bf = class $8b2540e09867b15e$export$52baac22726c72bf extends Set {
		constructor(keys, anchorKey, currentKey) {
			super(keys);
			if (keys instanceof $8b2540e09867b15e$export$52baac22726c72bf) {
				this.anchorKey = anchorKey ?? keys.anchorKey;
				this.currentKey = currentKey ?? keys.currentKey;
			} else {
				this.anchorKey = anchorKey ?? null;
				this.currentKey = currentKey ?? null;
			}
		}
	};
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/selection/useMultipleSelectionState.mjs
function $60f19cefd567a3e4$var$equalSets(setA, setB) {
	if (setA.size !== setB.size) return false;
	for (let item of setA) if (!setB.has(item)) return false;
	return true;
}
function $60f19cefd567a3e4$export$253fe78d46329472(props) {
	let { selectionMode = "none", disallowEmptySelection = false, allowDuplicateSelectionEvents, selectionBehavior: selectionBehaviorProp = "toggle", disabledBehavior = "all" } = props;
	let isFocusedRef = useRef(false);
	let [, setFocused] = useState(false);
	let focusedKeyRef = useRef(null);
	let childFocusStrategyRef = useRef(null);
	let [, setFocusedKey] = useState(null);
	let [selectedKeys, setSelectedKeys] = $3e6197669829fe11$export$40bfa8c7b0832715(useMemo(() => $60f19cefd567a3e4$var$convertSelection(props.selectedKeys), [props.selectedKeys]), useMemo(() => $60f19cefd567a3e4$var$convertSelection(props.defaultSelectedKeys, new $8b2540e09867b15e$export$52baac22726c72bf()), [props.defaultSelectedKeys]), props.onSelectionChange);
	let disabledKeysProp = useMemo(() => props.disabledKeys ? new Set(props.disabledKeys) : /* @__PURE__ */ new Set(), [props.disabledKeys]);
	let [selectionBehavior, setSelectionBehavior] = useState(selectionBehaviorProp);
	if (selectionBehaviorProp === "replace" && selectionBehavior === "toggle" && typeof selectedKeys === "object" && selectedKeys.size === 0) setSelectionBehavior("replace");
	let lastSelectionBehavior = useRef(selectionBehaviorProp);
	useEffect(() => {
		if (selectionBehaviorProp !== lastSelectionBehavior.current) {
			setSelectionBehavior(selectionBehaviorProp);
			lastSelectionBehavior.current = selectionBehaviorProp;
		}
	}, [selectionBehaviorProp]);
	return {
		selectionMode,
		disallowEmptySelection,
		selectionBehavior,
		setSelectionBehavior,
		get isFocused() {
			return isFocusedRef.current;
		},
		setFocused(f) {
			isFocusedRef.current = f;
			setFocused(f);
		},
		get focusedKey() {
			return focusedKeyRef.current;
		},
		get childFocusStrategy() {
			return childFocusStrategyRef.current;
		},
		setFocusedKey(k, childFocusStrategy = "first") {
			focusedKeyRef.current = k;
			childFocusStrategyRef.current = childFocusStrategy;
			setFocusedKey(k);
		},
		selectedKeys,
		setSelectedKeys(keys) {
			if (allowDuplicateSelectionEvents || !$60f19cefd567a3e4$var$equalSets(keys, selectedKeys)) setSelectedKeys(keys);
		},
		disabledKeys: disabledKeysProp,
		disabledBehavior
	};
}
function $60f19cefd567a3e4$var$convertSelection(selection, defaultValue) {
	if (!selection) return defaultValue;
	return selection === "all" ? "all" : new $8b2540e09867b15e$export$52baac22726c72bf(selection);
}
var init_useMultipleSelectionState = __esmMin((() => {
	init_Selection();
	init_useControlledState$1();
	init__storybook_global_react();
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/selection/SelectionManager.mjs
var $4a07ac835f260f78$export$6c8a5aaad13c9852;
var init_SelectionManager = __esmMin((() => {
	init_getChildNodes();
	init_Selection();
	$4a07ac835f260f78$export$6c8a5aaad13c9852 = class $4a07ac835f260f78$export$6c8a5aaad13c9852 {
		constructor(collection, state, options) {
			this.collection = collection;
			this.state = state;
			this.allowsCellSelection = options?.allowsCellSelection ?? false;
			this._isSelectAll = null;
			this.layoutDelegate = options?.layoutDelegate || null;
			this.fullCollection = options?.fullCollection || null;
		}
		/**
		* The type of selection that is allowed in the collection.
		*/ get selectionMode() {
			return this.state.selectionMode;
		}
		/**
		* Whether the collection allows empty selection.
		*/ get disallowEmptySelection() {
			return this.state.disallowEmptySelection;
		}
		/**
		* The selection behavior for the collection.
		*/ get selectionBehavior() {
			return this.state.selectionBehavior;
		}
		/**
		* Sets the selection behavior for the collection.
		*/ setSelectionBehavior(selectionBehavior) {
			this.state.setSelectionBehavior(selectionBehavior);
		}
		/**
		* Whether the collection is currently focused.
		*/ get isFocused() {
			return this.state.isFocused;
		}
		/**
		* Sets whether the collection is focused.
		*/ setFocused(isFocused) {
			this.state.setFocused(isFocused);
		}
		/**
		* The current focused key in the collection.
		*/ get focusedKey() {
			return this.state.focusedKey;
		}
		/** Whether the first or last child of the focused key should receive focus. */ get childFocusStrategy() {
			return this.state.childFocusStrategy;
		}
		/**
		* Sets the focused key.
		*/ setFocusedKey(key, childFocusStrategy) {
			if (key == null || this.collection.getItem(key)) this.state.setFocusedKey(key, childFocusStrategy);
		}
		/**
		* The currently selected keys in the collection.
		*/ get selectedKeys() {
			return this.state.selectedKeys === "all" ? new Set(this.getSelectAllKeys()) : this.state.selectedKeys;
		}
		/**
		* The raw selection value for the collection.
		* Either 'all' for select all, or a set of keys.
		*/ get rawSelection() {
			return this.state.selectedKeys;
		}
		/**
		* Returns whether a key is selected.
		*/ isSelected(key) {
			if (this.state.selectionMode === "none") return false;
			let mappedKey = this.getKey(key);
			if (mappedKey == null) return false;
			return this.state.selectedKeys === "all" ? this.canSelectItem(mappedKey) : this.state.selectedKeys.has(mappedKey);
		}
		/**
		* Whether the selection is empty.
		*/ get isEmpty() {
			return this.state.selectedKeys !== "all" && this.state.selectedKeys.size === 0;
		}
		/**
		* Whether all items in the collection are selected.
		*/ get isSelectAll() {
			if (this.isEmpty) return false;
			if (this.state.selectedKeys === "all") return true;
			if (this._isSelectAll != null) return this._isSelectAll;
			let allKeys = this.getSelectAllKeys();
			let selectedKeys = this.state.selectedKeys;
			this._isSelectAll = allKeys.every((k) => selectedKeys.has(k));
			return this._isSelectAll;
		}
		get firstSelectedKey() {
			let first = null;
			for (let key of this.state.selectedKeys) {
				let item = this.collection.getItem(key);
				if (!first || item && $cd5ea4b915021f1d$export$8c434b3a7a4dad6(this.collection, item, first) < 0) first = item;
			}
			return first?.key ?? null;
		}
		get lastSelectedKey() {
			let last = null;
			for (let key of this.state.selectedKeys) {
				let item = this.collection.getItem(key);
				if (!last || item && $cd5ea4b915021f1d$export$8c434b3a7a4dad6(this.collection, item, last) > 0) last = item;
			}
			return last?.key ?? null;
		}
		get disabledKeys() {
			return this.state.disabledKeys;
		}
		get disabledBehavior() {
			return this.state.disabledBehavior;
		}
		/**
		* Extends the selection to the given key.
		*/ extendSelection(toKey) {
			if (this.selectionMode === "none") return;
			if (this.selectionMode === "single") {
				this.replaceSelection(toKey);
				return;
			}
			let mappedToKey = this.getKey(toKey);
			if (mappedToKey == null) return;
			let selection;
			if (this.state.selectedKeys === "all") selection = new $8b2540e09867b15e$export$52baac22726c72bf([mappedToKey], mappedToKey, mappedToKey);
			else {
				let selectedKeys = this.state.selectedKeys;
				let anchorKey = selectedKeys.anchorKey ?? mappedToKey;
				selection = new $8b2540e09867b15e$export$52baac22726c72bf(selectedKeys, anchorKey, mappedToKey);
				for (let key of this.getKeyRange(anchorKey, selectedKeys.currentKey ?? mappedToKey)) selection.delete(key);
				for (let key of this.getKeyRange(mappedToKey, anchorKey)) if (this.canSelectItem(key)) selection.add(key);
			}
			this.state.setSelectedKeys(selection);
		}
		getKeyRange(from, to) {
			let fromItem = this.collection.getItem(from);
			let toItem = this.collection.getItem(to);
			if (fromItem && toItem) {
				if ($cd5ea4b915021f1d$export$8c434b3a7a4dad6(this.collection, fromItem, toItem) <= 0) return this.getKeyRangeInternal(from, to);
				return this.getKeyRangeInternal(to, from);
			}
			return [];
		}
		getKeyRangeInternal(from, to) {
			if (this.layoutDelegate?.getKeyRange) return this.layoutDelegate.getKeyRange(from, to);
			let keys = [];
			let key = from;
			while (key != null) {
				let item = this.collection.getItem(key);
				if (item && (item.type === "item" || item.type === "cell" && this.allowsCellSelection)) keys.push(key);
				if (key === to) return keys;
				key = this.collection.getKeyAfter(key);
			}
			return [];
		}
		getKey(key) {
			let item = this.collection.getItem(key);
			if (!item) return key;
			if (item.type === "cell" && this.allowsCellSelection) return key;
			while (item && item.type !== "item" && item.parentKey != null) item = this.collection.getItem(item.parentKey);
			if (!item || item.type !== "item") return null;
			return item.key;
		}
		/**
		* Toggles whether the given key is selected.
		*/ toggleSelection(key) {
			if (this.selectionMode === "none") return;
			if (this.selectionMode === "single" && !this.isSelected(key)) {
				this.replaceSelection(key);
				return;
			}
			let mappedKey = this.getKey(key);
			if (mappedKey == null) return;
			let keys = new $8b2540e09867b15e$export$52baac22726c72bf(this.state.selectedKeys === "all" ? this.getSelectAllKeys() : this.state.selectedKeys);
			if (keys.has(mappedKey)) keys.delete(mappedKey);
			else if (this.canSelectItem(mappedKey)) {
				keys.add(mappedKey);
				keys.anchorKey = mappedKey;
				keys.currentKey = mappedKey;
			}
			if (this.disallowEmptySelection && keys.size === 0) return;
			this.state.setSelectedKeys(keys);
		}
		/**
		* Replaces the selection with only the given key.
		*/ replaceSelection(key) {
			if (this.selectionMode === "none") return;
			let mappedKey = this.getKey(key);
			if (mappedKey == null) return;
			let selection = this.canSelectItem(mappedKey) ? new $8b2540e09867b15e$export$52baac22726c72bf([mappedKey], mappedKey, mappedKey) : new $8b2540e09867b15e$export$52baac22726c72bf();
			this.state.setSelectedKeys(selection);
		}
		/**
		* Replaces the selection with the given keys.
		*/ setSelectedKeys(keys) {
			if (this.selectionMode === "none") return;
			let selection = new $8b2540e09867b15e$export$52baac22726c72bf();
			for (let key of keys) {
				let mappedKey = this.getKey(key);
				if (mappedKey != null) {
					selection.add(mappedKey);
					if (this.selectionMode === "single") break;
				}
			}
			this.state.setSelectedKeys(selection);
		}
		getSelectAllKeys() {
			let collection = this.fullCollection ?? this.collection;
			let keys = [];
			let addKeys = (key) => {
				while (key != null) {
					if (this.canSelectItemIn(key, collection)) {
						let item = collection.getItem(key);
						if (item?.type === "item") keys.push(key);
						if (item?.hasChildNodes && (this.allowsCellSelection || item.type !== "item")) addKeys($cd5ea4b915021f1d$export$fbdeaa6a76694f71($cd5ea4b915021f1d$export$1005530eda016c13(item, collection))?.key ?? null);
					}
					key = collection.getKeyAfter(key);
				}
			};
			addKeys(collection.getFirstKey());
			return keys;
		}
		/**
		* Selects all items in the collection.
		*/ selectAll() {
			if (!this.isSelectAll && this.selectionMode === "multiple") this.state.setSelectedKeys("all");
		}
		/**
		* Removes all keys from the selection.
		*/ clearSelection() {
			if (!this.disallowEmptySelection && (this.state.selectedKeys === "all" || this.state.selectedKeys.size > 0)) this.state.setSelectedKeys(new $8b2540e09867b15e$export$52baac22726c72bf());
		}
		/**
		* Toggles between select all and an empty selection.
		*/ toggleSelectAll() {
			if (this.isSelectAll) this.clearSelection();
			else this.selectAll();
		}
		select(key, e) {
			if (this.selectionMode === "none") return;
			if (this.selectionMode === "single") if (this.isSelected(key) && !this.disallowEmptySelection) this.toggleSelection(key);
			else this.replaceSelection(key);
			else if (this.selectionBehavior === "toggle" || e && (e.pointerType === "touch" || e.pointerType === "virtual")) this.toggleSelection(key);
			else this.replaceSelection(key);
		}
		/**
		* Returns whether the current selection is equal to the given selection.
		*/ isSelectionEqual(selection) {
			if (selection === this.state.selectedKeys) return true;
			let selectedKeys = this.selectedKeys;
			if (selection.size !== selectedKeys.size) return false;
			for (let key of selection) if (!selectedKeys.has(key)) return false;
			for (let key of selectedKeys) if (!selection.has(key)) return false;
			return true;
		}
		canSelectItem(key) {
			return this.canSelectItemIn(key, this.collection);
		}
		canSelectItemIn(key, collection) {
			if (this.state.selectionMode === "none" || this.state.disabledKeys.has(key)) return false;
			let item = collection.getItem(key);
			if (!item || item?.props?.isDisabled || item.type === "cell" && !this.allowsCellSelection) return false;
			return true;
		}
		isDisabled(key) {
			let item = this.collection.getItem(key);
			return this.state.disabledBehavior === "all" && (this.state.disabledKeys.has(key) || !!item?.props?.isDisabled) && item?.props?.disabledBehavior !== "selection";
		}
		isLink(key) {
			return !!this.collection.getItem(key)?.props?.href;
		}
		getItemProps(key) {
			return this.collection.getItem(key)?.props;
		}
		withCollection(collection) {
			return new $4a07ac835f260f78$export$6c8a5aaad13c9852(collection, this.state, {
				allowsCellSelection: this.allowsCellSelection,
				layoutDelegate: this.layoutDelegate || void 0,
				fullCollection: this.fullCollection ?? this.collection
			});
		}
	};
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/collections/CollectionBuilder.mjs
function $bda7a7e55e1ff206$var$iterable(iterator) {
	let cache = [];
	let iterable = null;
	return { *[Symbol.iterator]() {
		for (let item of cache) yield item;
		if (!iterable) iterable = iterator();
		for (let item of iterable) {
			cache.push(item);
			yield item;
		}
	} };
}
function $bda7a7e55e1ff206$var$compose(outer, inner) {
	if (outer && inner) return (element) => outer(inner(element));
	if (outer) return outer;
	if (inner) return inner;
}
function $bda7a7e55e1ff206$var$capitalize(str) {
	return str[0].toUpperCase() + str.slice(1);
}
var $bda7a7e55e1ff206$export$bf788dd355e3a401;
var init_CollectionBuilder = __esmMin((() => {
	init__storybook_global_react();
	$bda7a7e55e1ff206$export$bf788dd355e3a401 = class {
		build(props, context) {
			this.context = context;
			return $bda7a7e55e1ff206$var$iterable(() => this.iterateCollection(props));
		}
		*iterateCollection(props) {
			let { children, items } = props;
			if (_storybook_global_react_default.isValidElement(children) && children.type === _storybook_global_react_default.Fragment) yield* this.iterateCollection({
				children: children.props.children,
				items
			});
			else if (typeof children === "function") {
				if (!items) throw new Error("props.children was a function but props.items is missing");
				let index = 0;
				for (let item of items) {
					yield* this.getFullNode({
						value: item,
						index
					}, { renderer: children });
					index++;
				}
			} else {
				let items = [];
				_storybook_global_react_default.Children.forEach(children, (child) => {
					if (child) items.push(child);
				});
				let index = 0;
				for (let item of items) {
					let nodes = this.getFullNode({
						element: item,
						index
					}, {});
					for (let node of nodes) {
						index++;
						yield node;
					}
				}
			}
		}
		getKey(item, partialNode, state, parentKey) {
			if (item.key != null) return item.key;
			if (partialNode.type === "cell" && partialNode.key != null) return `${parentKey}${partialNode.key}`;
			let v = partialNode.value;
			if (v != null) {
				let key = v.key ?? v.id;
				if (key == null) throw new Error("No key found for item");
				return key;
			}
			return parentKey ? `${parentKey}.${partialNode.index}` : `$.${partialNode.index}`;
		}
		getChildState(state, partialNode) {
			return { renderer: partialNode.renderer || state.renderer };
		}
		*getFullNode(partialNode, state, parentKey, parentNode) {
			if (_storybook_global_react_default.isValidElement(partialNode.element) && partialNode.element.type === _storybook_global_react_default.Fragment) {
				let children = [];
				_storybook_global_react_default.Children.forEach(partialNode.element.props.children, (child) => {
					children.push(child);
				});
				let index = partialNode.index ?? 0;
				for (const child of children) yield* this.getFullNode({
					element: child,
					index: index++
				}, state, parentKey, parentNode);
				return;
			}
			let element = partialNode.element;
			if (!element && partialNode.value && state && state.renderer) {
				let cached = this.cache.get(partialNode.value);
				if (cached && (!cached.shouldInvalidate || !cached.shouldInvalidate(this.context))) {
					cached.index = partialNode.index;
					cached.parentKey = parentNode ? parentNode.key : null;
					yield cached;
					return;
				}
				element = state.renderer(partialNode.value);
			}
			if (_storybook_global_react_default.isValidElement(element)) {
				let type = element.type;
				if (typeof type !== "function" && typeof type.getCollectionNode !== "function") {
					let name = element.type;
					throw new Error(`Unknown element <${name}> in collection.`);
				}
				let childNodes = type.getCollectionNode(element.props, this.context);
				let index = partialNode.index ?? 0;
				let result = childNodes.next();
				while (!result.done && result.value) {
					let childNode = result.value;
					partialNode.index = index;
					let nodeKey = childNode.key ?? null;
					if (nodeKey == null) nodeKey = childNode.element ? null : this.getKey(element, partialNode, state, parentKey);
					let children = [...this.getFullNode({
						...childNode,
						key: nodeKey,
						index,
						wrapper: $bda7a7e55e1ff206$var$compose(partialNode.wrapper, childNode.wrapper)
					}, this.getChildState(state, childNode), parentKey ? `${parentKey}${element.key}` : element.key, parentNode)];
					for (let node of children) {
						node.value = childNode.value ?? partialNode.value ?? null;
						if (node.value) this.cache.set(node.value, node);
						if (partialNode.type && node.type !== partialNode.type) throw new Error(`Unsupported type <${$bda7a7e55e1ff206$var$capitalize(node.type)}> in <${$bda7a7e55e1ff206$var$capitalize(parentNode?.type ?? "unknown parent type")}>. Only <${$bda7a7e55e1ff206$var$capitalize(partialNode.type)}> is supported.`);
						index++;
						yield node;
					}
					result = childNodes.next(children);
				}
				return;
			}
			if (partialNode.key == null || partialNode.type == null) return;
			let builder = this;
			let node = {
				type: partialNode.type,
				props: partialNode.props,
				key: partialNode.key,
				parentKey: parentNode ? parentNode.key : null,
				value: partialNode.value ?? null,
				level: (parentNode?.level ?? 0) + (parentNode?.type === "item" ? 1 : 0),
				index: partialNode.index,
				rendered: partialNode.rendered,
				textValue: partialNode.textValue ?? "",
				"aria-label": partialNode["aria-label"],
				wrapper: partialNode.wrapper,
				shouldInvalidate: partialNode.shouldInvalidate,
				hasChildNodes: partialNode.hasChildNodes || false,
				childNodes: $bda7a7e55e1ff206$var$iterable(function* () {
					if (!partialNode.hasChildNodes || !partialNode.childNodes) return;
					let index = 0;
					for (let child of partialNode.childNodes()) {
						if (child.key != null) child.key = `${node.key}${child.key}`;
						let nodes = builder.getFullNode({
							...child,
							index
						}, builder.getChildState(state, child), node.key, node);
						for (let node of nodes) {
							index++;
							yield node;
						}
					}
				})
			};
			yield node;
		}
		constructor() {
			this.cache = /* @__PURE__ */ new WeakMap();
		}
	};
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/collections/useCollection.mjs
function $d03379b88399b8c5$export$6cd28814d92fa9c9(props, factory, context) {
	let builder = useMemo(() => new $bda7a7e55e1ff206$export$bf788dd355e3a401(), []);
	let { children, items, collection } = props;
	return useMemo(() => {
		if (collection) return collection;
		return factory(builder.build({
			children,
			items
		}, context));
	}, [
		builder,
		children,
		items,
		collection,
		context,
		factory
	]);
}
var init_useCollection = __esmMin((() => {
	init_CollectionBuilder();
	init__storybook_global_react();
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/tree/TreeCollection.mjs
var $df1fcc684d3b021a$export$863faf230ee2118a;
var init_TreeCollection = __esmMin((() => {
	$df1fcc684d3b021a$export$863faf230ee2118a = class {
		constructor(nodes, { expandedKeys } = {}) {
			this.keyMap = /* @__PURE__ */ new Map();
			this.firstKey = null;
			this.lastKey = null;
			this.iterable = nodes;
			expandedKeys = expandedKeys || /* @__PURE__ */ new Set();
			let visit = (node) => {
				this.keyMap.set(node.key, node);
				if (node.childNodes && (node.type === "section" || expandedKeys.has(node.key))) for (let child of node.childNodes) visit(child);
			};
			for (let node of nodes) visit(node);
			let last = null;
			let index = 0;
			for (let [key, node] of this.keyMap) {
				if (last) {
					last.nextKey = key;
					node.prevKey = last.key;
				} else {
					this.firstKey = key;
					node.prevKey = void 0;
				}
				if (node.type === "item") node.index = index++;
				last = node;
				last.nextKey = void 0;
			}
			this.lastKey = last?.key ?? null;
		}
		*[Symbol.iterator]() {
			yield* this.iterable;
		}
		get size() {
			return this.keyMap.size;
		}
		getKeys() {
			return this.keyMap.keys();
		}
		getKeyBefore(key) {
			let node = this.keyMap.get(key);
			return node ? node.prevKey ?? null : null;
		}
		getKeyAfter(key) {
			let node = this.keyMap.get(key);
			return node ? node.nextKey ?? null : null;
		}
		getFirstKey() {
			return this.firstKey;
		}
		getLastKey() {
			return this.lastKey;
		}
		getItem(key) {
			return this.keyMap.get(key) ?? null;
		}
		at(idx) {
			const keys = [...this.getKeys()];
			return this.getItem(keys[idx]);
		}
	};
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/tree/useTreeState.mjs
function $6b915bde6cd300dd$export$728d6ba534403756(props) {
	let { onExpandedChange } = props;
	let [expandedKeys, setExpandedKeys] = $3e6197669829fe11$export$40bfa8c7b0832715(props.expandedKeys ? new Set(props.expandedKeys) : void 0, props.defaultExpandedKeys ? new Set(props.defaultExpandedKeys) : /* @__PURE__ */ new Set(), onExpandedChange);
	let selectionState = $60f19cefd567a3e4$export$253fe78d46329472(props);
	let disabledKeys = useMemo(() => props.disabledKeys ? new Set(props.disabledKeys) : /* @__PURE__ */ new Set(), [props.disabledKeys]);
	let tree = $d03379b88399b8c5$export$6cd28814d92fa9c9(props, useCallback((nodes) => new $df1fcc684d3b021a$export$863faf230ee2118a(nodes, { expandedKeys }), [expandedKeys]), null);
	useEffect(() => {
		if (selectionState.focusedKey != null && !tree.getItem(selectionState.focusedKey)) selectionState.setFocusedKey(null);
	}, [tree, selectionState.focusedKey]);
	let onToggle = (key) => {
		setExpandedKeys($6b915bde6cd300dd$var$toggleKey(expandedKeys, key));
	};
	return {
		collection: tree,
		expandedKeys,
		disabledKeys,
		toggleKey: onToggle,
		setExpandedKeys,
		selectionManager: new $4a07ac835f260f78$export$6c8a5aaad13c9852(tree, selectionState)
	};
}
function $6b915bde6cd300dd$var$toggleKey(set, key) {
	let res = new Set(set);
	if (res.has(key)) res.delete(key);
	else res.add(key);
	return res;
}
var init_useTreeState$1 = __esmMin((() => {
	init_SelectionManager();
	init_TreeCollection();
	init_useCollection();
	init_useControlledState$1();
	init_useMultipleSelectionState();
	init__storybook_global_react();
}));
//#endregion
//#region ../../node_modules/react-stately/dist/exports/useTreeState.mjs
var init_useTreeState = __esmMin((() => {
	init_useTreeState$1();
}));
//#endregion
//#region ../../node_modules/react-stately/dist/exports/useControlledState.mjs
var init_useControlledState = __esmMin((() => {
	init_useControlledState$1();
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/virtualizer/Point.mjs
var $b88f793813fc795e$export$baf26146a414f24a;
var init_Point = __esmMin((() => {
	$b88f793813fc795e$export$baf26146a414f24a = class $b88f793813fc795e$export$baf26146a414f24a {
		constructor(x = 0, y = 0) {
			this.x = x;
			this.y = y;
		}
		/**
		* Returns a copy of this point.
		*/ copy() {
			return new $b88f793813fc795e$export$baf26146a414f24a(this.x, this.y);
		}
		/**
		* Checks if two points are equal.
		*/ equals(point) {
			return this.x === point.x && this.y === point.y;
		}
		/**
		* Returns true if this point is the origin.
		*/ isOrigin() {
			return this.x === 0 && this.y === 0;
		}
	};
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/virtualizer/Rect.mjs
var $af827553fd3cf456$export$c79fc6492f3af13d;
var init_Rect = __esmMin((() => {
	init_Point();
	$af827553fd3cf456$export$c79fc6492f3af13d = class $af827553fd3cf456$export$c79fc6492f3af13d {
		constructor(x = 0, y = 0, width = 0, height = 0) {
			this.x = x;
			this.y = y;
			this.width = width;
			this.height = height;
		}
		/**
		* The maximum x-coordinate in the rectangle.
		*/ get maxX() {
			return this.x + this.width;
		}
		/**
		* The maximum y-coordinate in the rectangle.
		*/ get maxY() {
			return this.y + this.height;
		}
		/**
		* The area of the rectangle.
		*/ get area() {
			return this.width * this.height;
		}
		/**
		* The top left corner of the rectangle.
		*/ get topLeft() {
			return new $b88f793813fc795e$export$baf26146a414f24a(this.x, this.y);
		}
		/**
		* The top right corner of the rectangle.
		*/ get topRight() {
			return new $b88f793813fc795e$export$baf26146a414f24a(this.maxX, this.y);
		}
		/**
		* The bottom left corner of the rectangle.
		*/ get bottomLeft() {
			return new $b88f793813fc795e$export$baf26146a414f24a(this.x, this.maxY);
		}
		/**
		* The bottom right corner of the rectangle.
		*/ get bottomRight() {
			return new $b88f793813fc795e$export$baf26146a414f24a(this.maxX, this.maxY);
		}
		/**
		* Returns whether this rectangle intersects another rectangle.
		*
		* @param rect - The rectangle to check.
		*/ intersects(rect) {
			return this.area > 0 && rect.area > 0 && this.x <= rect.x + rect.width && rect.x <= this.x + this.width && this.y <= rect.y + rect.height && rect.y <= this.y + this.height;
		}
		/**
		* Returns whether this rectangle fully contains another rectangle.
		*
		* @param rect - The rectangle to check.
		*/ containsRect(rect) {
			return this.x <= rect.x && this.y <= rect.y && this.maxX >= rect.maxX && this.maxY >= rect.maxY;
		}
		/**
		* Returns whether the rectangle contains the given point.
		*
		* @param point - The point to check.
		*/ containsPoint(point) {
			return this.x <= point.x && this.y <= point.y && this.maxX >= point.x && this.maxY >= point.y;
		}
		/**
		* Returns the first corner of this rectangle (from top to bottom, left to right)
		* that is contained in the given rectangle, or null of the rectangles do not intersect.
		*
		* @param rect - The rectangle to check.
		*/ getCornerInRect(rect) {
			for (let key of [
				"topLeft",
				"topRight",
				"bottomLeft",
				"bottomRight"
			]) if (rect.containsPoint(this[key])) return key;
			return null;
		}
		equals(rect) {
			return rect.x === this.x && rect.y === this.y && rect.width === this.width && rect.height === this.height;
		}
		pointEquals(point) {
			return this.x === point.x && this.y === point.y;
		}
		sizeEquals(size) {
			return this.width === size.width && this.height === size.height;
		}
		/**
		* Returns the union of this Rect and another.
		*/ union(other) {
			let x = Math.min(this.x, other.x);
			let y = Math.min(this.y, other.y);
			let width = Math.max(this.maxX, other.maxX) - x;
			let height = Math.max(this.maxY, other.maxY) - y;
			return new $af827553fd3cf456$export$c79fc6492f3af13d(x, y, width, height);
		}
		/**
		* Returns the intersection of this Rect with another.
		* If the rectangles do not intersect, an all zero Rect is returned.
		*/ intersection(other) {
			if (!this.intersects(other)) return new $af827553fd3cf456$export$c79fc6492f3af13d(0, 0, 0, 0);
			let x = Math.max(this.x, other.x);
			let y = Math.max(this.y, other.y);
			return new $af827553fd3cf456$export$c79fc6492f3af13d(x, y, Math.min(this.maxX, other.maxX) - x, Math.min(this.maxY, other.maxY) - y);
		}
		/**
		* Returns a copy of this rectangle.
		*/ copy() {
			return new $af827553fd3cf456$export$c79fc6492f3af13d(this.x, this.y, this.width, this.height);
		}
	};
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/virtualizer/Size.mjs
var $cc8e610d5d6e3fe4$export$cb6da89c6af1a8ec;
var init_Size = __esmMin((() => {
	$cc8e610d5d6e3fe4$export$cb6da89c6af1a8ec = class $cc8e610d5d6e3fe4$export$cb6da89c6af1a8ec {
		constructor(width = 0, height = 0) {
			this.width = Math.max(width, 0);
			this.height = Math.max(height, 0);
		}
		/**
		* Returns a copy of this size.
		*/ copy() {
			return new $cc8e610d5d6e3fe4$export$cb6da89c6af1a8ec(this.width, this.height);
		}
		/**
		* Returns whether this size is equal to another one.
		*/ equals(other) {
			return this.width === other.width && this.height === other.height;
		}
		/**
		* The total area of the Size.
		*/ get area() {
			return this.width * this.height;
		}
	};
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/virtualizer/ReusableView.mjs
var $6bbafa22c92cc056$var$KEY, $6bbafa22c92cc056$export$1a5223887c560441, $6bbafa22c92cc056$export$e21886a4eef6b29a, $6bbafa22c92cc056$export$7a41b6f219e61634;
var init_ReusableView = __esmMin((() => {
	$6bbafa22c92cc056$var$KEY = 0;
	$6bbafa22c92cc056$export$1a5223887c560441 = class {
		constructor(virtualizer, viewType) {
			this.virtualizer = virtualizer;
			this.key = ++$6bbafa22c92cc056$var$KEY;
			this.viewType = viewType;
			this.children = /* @__PURE__ */ new Set();
			this.reusableViews = /* @__PURE__ */ new Map();
			this.layoutInfo = null;
			this.content = null;
			this.rendered = null;
		}
		/**
		* Prepares the view for reuse. Called just before the view is removed from the DOM.
		*/ prepareForReuse() {
			this.content = null;
			this.rendered = null;
			this.layoutInfo = null;
		}
		getReusableView(reuseType) {
			let reusable = this.reusableViews.get(reuseType);
			return reusable && reusable.length > 0 ? reusable.shift() : new $6bbafa22c92cc056$export$7a41b6f219e61634(this.virtualizer, this, reuseType);
		}
		reuseChild(child) {
			child.prepareForReuse();
			let reusable = this.reusableViews.get(child.viewType);
			if (!reusable) {
				reusable = [];
				this.reusableViews.set(child.viewType, reusable);
			}
			reusable.push(child);
		}
	};
	$6bbafa22c92cc056$export$e21886a4eef6b29a = class extends $6bbafa22c92cc056$export$1a5223887c560441 {
		constructor(virtualizer) {
			super(virtualizer, "root");
		}
	};
	$6bbafa22c92cc056$export$7a41b6f219e61634 = class extends $6bbafa22c92cc056$export$1a5223887c560441 {
		constructor(virtualizer, parent, viewType) {
			super(virtualizer, viewType);
			this.parent = parent;
		}
	};
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/virtualizer/utils.mjs
/** Returns whether two sets are equal. */ function $5225cf049274675d$export$a8d0d0c8d1c5df64(a, b) {
	if (a === b) return true;
	if (a.size !== b.size) return false;
	for (let key of a) if (!b.has(key)) return false;
	return true;
}
var init_utils = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/virtualizer/OverscanManager.mjs
var $f64c7bdbe8bdc6dc$export$4455ee6afb38dcbb;
var init_OverscanManager = __esmMin((() => {
	init_Point();
	init_Rect();
	$f64c7bdbe8bdc6dc$export$4455ee6afb38dcbb = class {
		setVisibleRect(rect) {
			let time = performance.now() - this.startTime;
			if (time < 500) {
				if (rect.x !== this.visibleRect.x && time > 0) this.velocity.x = (rect.x - this.visibleRect.x) / time;
				if (rect.y !== this.visibleRect.y && time > 0) this.velocity.y = (rect.y - this.visibleRect.y) / time;
			}
			this.startTime = performance.now();
			this.visibleRect = rect;
		}
		getOverscannedRect() {
			let overscanned = this.visibleRect.copy();
			let overscanY = this.visibleRect.height / 3;
			overscanned.height += overscanY;
			if (this.velocity.y < 0) overscanned.y -= overscanY;
			let overscanX = this.visibleRect.width / 3;
			overscanned.width += overscanX;
			if (this.velocity.x < 0) overscanned.x -= overscanX;
			return overscanned;
		}
		constructor() {
			this.startTime = 0;
			this.velocity = new $b88f793813fc795e$export$baf26146a414f24a(0, 0);
			this.visibleRect = new $af827553fd3cf456$export$c79fc6492f3af13d();
		}
	};
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/virtualizer/ScrollAnchor.mjs
function $78014f4785404d8e$var$dimensionForAxis(axis) {
	return axis === "x" ? "width" : "height";
}
function $78014f4785404d8e$export$413719533c5919c9(anchor, axis, getLayoutInfo, visibleRect, contentSize) {
	let finalInfo = getLayoutInfo(anchor.key);
	if (!finalInfo) return null;
	let adjustment = finalInfo.rect[anchor.corner][axis] - visibleRect[axis] - anchor.offset;
	if (adjustment === 0) return null;
	let target = visibleRect[axis] + adjustment;
	let dimension = $78014f4785404d8e$var$dimensionForAxis(axis);
	let max = Math.max(0, contentSize[dimension] - visibleRect[dimension]);
	let clamped = Math.max(0, Math.min(max, target));
	return clamped !== visibleRect[axis] ? clamped : null;
}
function $78014f4785404d8e$export$69fb4c6de5f339b7(edge, axis, visibleRect, visibleLayoutInfos, isAnchorable = () => true) {
	let dimension = $78014f4785404d8e$var$dimensionForAxis(axis);
	let corner = axis === "x" ? edge === "end" ? "topLeft" : "topRight" : edge === "end" ? "topLeft" : "bottomLeft";
	let viewportExtent = visibleRect[dimension];
	let best = null;
	let fallback = null;
	for (let [key, layoutInfo] of visibleLayoutInfos) {
		if (!layoutInfo || !isAnchorable(layoutInfo)) continue;
		let overlap = layoutInfo.rect.intersection(visibleRect)[dimension];
		if (layoutInfo.rect.area <= 0 || overlap <= 0) continue;
		let offset = layoutInfo.rect[corner][axis] - visibleRect[axis];
		if (edge === "end" ? offset >= 0 : offset <= viewportExtent) {
			if (!best || (edge === "end" ? offset < best.offset : offset > best.offset)) best = {
				key,
				corner,
				offset
			};
		} else if (!fallback || (edge === "end" ? offset > fallback.offset : offset < fallback.offset)) fallback = {
			key,
			corner,
			offset
		};
	}
	return best ?? fallback;
}
function $78014f4785404d8e$export$c74597e403428eac(edge, axis, contentSize, previousVisibleRect) {
	if (edge === "start") return 0;
	let dimension = $78014f4785404d8e$var$dimensionForAxis(axis);
	return Math.max(0, contentSize[dimension] - previousVisibleRect[dimension]);
}
function $78014f4785404d8e$export$f644bffd4937530e(visibleRect, contentSize, edge, axis, threshold) {
	if (edge === "start") return visibleRect[axis] <= threshold;
	let dimension = $78014f4785404d8e$var$dimensionForAxis(axis);
	return contentSize[dimension] - (visibleRect[axis] + visibleRect[dimension]) <= threshold;
}
function $78014f4785404d8e$export$dcb80b718ca193d7(edge, axis, anchor, wasNearAnchorEdge, itemSizeChanged, contentSizeDelta, getLayoutInfo, previousVisibleRect, contentSize, changeIsAtEdge = true) {
	let withTarget = (target) => axis === "x" ? new $af827553fd3cf456$export$c79fc6492f3af13d(target, previousVisibleRect.y, previousVisibleRect.width, previousVisibleRect.height) : new $af827553fd3cf456$export$c79fc6492f3af13d(previousVisibleRect.x, target, previousVisibleRect.width, previousVisibleRect.height);
	if (anchor && !(wasNearAnchorEdge && itemSizeChanged && contentSizeDelta !== 0 && changeIsAtEdge)) {
		let target = $78014f4785404d8e$export$413719533c5919c9(anchor, axis, getLayoutInfo, previousVisibleRect, contentSize);
		if (target != null) return withTarget(target);
	}
	if (wasNearAnchorEdge && (!itemSizeChanged || contentSizeDelta !== 0) && changeIsAtEdge) {
		let target = withTarget($78014f4785404d8e$export$c74597e403428eac(edge, axis, contentSize, previousVisibleRect));
		return target.equals(previousVisibleRect) ? null : target;
	}
	return null;
}
var $78014f4785404d8e$export$8ce0fdedc36cb6b;
var init_ScrollAnchor = __esmMin((() => {
	init_Rect();
	$78014f4785404d8e$export$8ce0fdedc36cb6b = class {
		/** Resets the first-layout flag, e.g. when the virtualizer's layout instance changes. */ reset() {
			this.hasSnappedToEdge = false;
		}
		/**
		* Captures the anchor from pre-layout view positions.
		*/ captureBeforeLayout(anchorInfo, preLayoutInfos, visibleRect) {
			if (!anchorInfo) return null;
			return $78014f4785404d8e$export$69fb4c6de5f339b7(anchorInfo.edge, anchorInfo.axis, visibleRect, preLayoutInfos, anchorInfo.isAnchorable);
		}
		/**
		* Runs the full post-layout decision: updates the tracked state for the next pass, and
		* returns the resolved scroll target, or null if nothing should change.
		*/ resolveAfterLayout(options) {
			let { anchorInfo, anchor, previousVisibleRect, previousContentSize, contentSize, itemSizeChanged, getLayoutInfo, changeIsAtEdge = true } = options;
			if (!anchorInfo) return null;
			if (previousVisibleRect.area === 0) return null;
			let dimension = anchorInfo.axis === "x" ? "width" : "height";
			let contentSizeDelta = contentSize[dimension] - previousContentSize[dimension];
			let isFirstAnchoredLayout = !this.hasSnappedToEdge;
			this.hasSnappedToEdge = true;
			if (!(isFirstAnchoredLayout || contentSizeDelta !== 0 || itemSizeChanged)) return null;
			let wasNearAnchorEdge = isFirstAnchoredLayout || $78014f4785404d8e$export$f644bffd4937530e(previousVisibleRect, previousContentSize, anchorInfo.edge, anchorInfo.axis, anchorInfo.threshold);
			let effectiveAnchor = isFirstAnchoredLayout ? null : anchor;
			let effectiveChangeIsAtEdge = isFirstAnchoredLayout || changeIsAtEdge;
			return $78014f4785404d8e$export$dcb80b718ca193d7(anchorInfo.edge, anchorInfo.axis, effectiveAnchor, wasNearAnchorEdge, itemSizeChanged, contentSizeDelta, getLayoutInfo, previousVisibleRect, contentSize, effectiveChangeIsAtEdge);
		}
		constructor() {
			this.hasSnappedToEdge = false;
		}
	};
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/virtualizer/Virtualizer.mjs
var $4537523c0f2a47dc$export$89be5a243e59c4b2;
var init_Virtualizer = __esmMin((() => {
	init_ReusableView();
	init_utils();
	init_OverscanManager();
	init_Rect();
	init_ScrollAnchor();
	init_Size();
	$4537523c0f2a47dc$export$89be5a243e59c4b2 = class {
		constructor(options) {
			this.delegate = options.delegate;
			this.collection = options.collection;
			this.layout = options.layout;
			this.contentSize = new $cc8e610d5d6e3fe4$export$cb6da89c6af1a8ec();
			this.visibleRect = new $af827553fd3cf456$export$c79fc6492f3af13d();
			this.size = new $cc8e610d5d6e3fe4$export$cb6da89c6af1a8ec();
			this.persistedKeys = /* @__PURE__ */ new Set();
			this._visibleViews = /* @__PURE__ */ new Map();
			this._renderedContent = /* @__PURE__ */ new WeakMap();
			this._rootView = new $6bbafa22c92cc056$export$e21886a4eef6b29a(this);
			this._isScrolling = false;
			this._invalidationContext = {};
			this._overscanManager = new $f64c7bdbe8bdc6dc$export$4455ee6afb38dcbb();
			this._scrollAnchor = new $78014f4785404d8e$export$8ce0fdedc36cb6b();
			this._hadItemResize = false;
			this._batchIncludedEdgeContent = false;
		}
		/** Returns whether the given key, or an ancestor, is persisted. */ isPersistedKey(key) {
			if (this.persistedKeys.has(key)) return true;
			for (let k of this.persistedKeys) while (k != null) {
				let layoutInfo = this.layout.getLayoutInfo(k);
				if (!layoutInfo || layoutInfo.parentKey == null) break;
				k = layoutInfo.parentKey;
				if (k === key) return true;
			}
			return false;
		}
		getParentView(layoutInfo) {
			return layoutInfo.parentKey != null ? this._visibleViews.get(layoutInfo.parentKey) : this._rootView;
		}
		getReusableView(layoutInfo) {
			let view = this.getParentView(layoutInfo).getReusableView(layoutInfo.type);
			view.layoutInfo = layoutInfo;
			this._renderView(view);
			return view;
		}
		_renderView(reusableView) {
			if (reusableView.layoutInfo) {
				let { type, key, content } = reusableView.layoutInfo;
				reusableView.content = content || this.collection.getItem(key);
				reusableView.rendered = this._renderContent(type, reusableView.content);
			}
		}
		_renderContent(type, content) {
			let cached = content != null ? this._renderedContent.get(content) : null;
			if (cached != null) return cached;
			let rendered = this.delegate.renderView(type, content);
			if (content) this._renderedContent.set(content, rendered);
			return rendered;
		}
		/**
		* Returns the key for the item view currently at the given point.
		*/ keyAtPoint(point) {
			let rect = new $af827553fd3cf456$export$c79fc6492f3af13d(point.x, point.y, 1, 1);
			let layoutInfos = rect.area === 0 ? [] : this.layout.getVisibleLayoutInfos(rect);
			for (let layoutInfo of layoutInfos) if (layoutInfo.rect.intersects(rect)) return layoutInfo.key;
			return null;
		}
		relayout(context = {}) {
			let anchorInfo = this.layout.UNSTABLE_getScrollAnchorInfo?.(context.layoutOptions) ?? null;
			let anchor = null;
			if (anchorInfo) {
				let preLayoutInfos = [];
				for (let [key, view] of this._visibleViews) {
					let layoutInfo = this.layout.getLayoutInfo(key) ?? view.layoutInfo;
					if (layoutInfo) preLayoutInfos.push([key, layoutInfo]);
				}
				anchor = this._scrollAnchor.captureBeforeLayout(anchorInfo, preLayoutInfos, this.visibleRect);
			}
			let previousContentSize = this.contentSize;
			let previousVisibleRect = this.visibleRect;
			this.layout.update(context);
			let rawContentSize = this.layout.getContentSize();
			this.contentSize = new $cc8e610d5d6e3fe4$export$cb6da89c6af1a8ec(rawContentSize.width, rawContentSize.height);
			let changeIsAtEdge = !this._hadItemResize || this._batchIncludedEdgeContent;
			let target = this._scrollAnchor.resolveAfterLayout({
				anchorInfo,
				anchor,
				previousVisibleRect,
				previousContentSize,
				contentSize: this.contentSize,
				itemSizeChanged: context.itemSizeChanged ?? false,
				getLayoutInfo: (key) => this.layout.getLayoutInfo(key),
				changeIsAtEdge
			});
			this._hadItemResize = false;
			this._batchIncludedEdgeContent = false;
			if (target) {
				this.delegate.setVisibleRect(target);
				return;
			}
			let visibleRect = this.visibleRect;
			let contentOffsetX = context.contentChanged ? 0 : visibleRect.x;
			let contentOffsetY = context.contentChanged ? 0 : visibleRect.y;
			contentOffsetX = Math.max(0, Math.min(this.contentSize.width - visibleRect.width, contentOffsetX));
			contentOffsetY = Math.max(0, Math.min(this.contentSize.height - visibleRect.height, contentOffsetY));
			if (contentOffsetX !== visibleRect.x || contentOffsetY !== visibleRect.y) {
				let rect = new $af827553fd3cf456$export$c79fc6492f3af13d(contentOffsetX, contentOffsetY, visibleRect.width, visibleRect.height);
				this.delegate.setVisibleRect(rect);
			} else this.updateSubviews();
		}
		getVisibleLayoutInfos() {
			let rect;
			rect = this._overscanManager.getOverscannedRect();
			let layoutInfos = this.layout.getVisibleLayoutInfos(rect);
			let map = /* @__PURE__ */ new Map();
			for (let layoutInfo of layoutInfos) map.set(layoutInfo.key, layoutInfo);
			return map;
		}
		updateSubviews() {
			let visibleLayoutInfos = this.getVisibleLayoutInfos();
			let removed = /* @__PURE__ */ new Set();
			for (let [key, view] of this._visibleViews) {
				let layoutInfo = visibleLayoutInfos.get(key);
				if (!layoutInfo || view.parent !== this.getParentView(layoutInfo)) {
					this._visibleViews.delete(key);
					view.parent.reuseChild(view);
					removed.add(view);
				}
			}
			for (let [key, layoutInfo] of visibleLayoutInfos) {
				let view = this._visibleViews.get(key);
				if (!view) {
					view = this.getReusableView(layoutInfo);
					view.parent.children.add(view);
					this._visibleViews.set(key, view);
					removed.delete(view);
				} else {
					view.layoutInfo = layoutInfo;
					let item = this.collection.getItem(layoutInfo.key);
					if (view.content !== item) {
						if (view.content != null) this._renderedContent.delete(view.content);
						this._renderView(view);
					}
				}
			}
			for (let view of removed) {
				view.parent.children.delete(view);
				view.parent.reusableViews.clear();
			}
			if (!this._isScrolling) for (let key of visibleLayoutInfos.keys()) {
				let view = this._visibleViews.get(key);
				view.parent.children.delete(view);
				view.parent.children.add(view);
			}
		}
		/** Performs layout and updates visible views as needed. */ render(opts) {
			let mutableThis = this;
			let needsLayout = false;
			let offsetChanged = false;
			let sizeChanged = false;
			let widthChanged = false;
			let heightChanged = false;
			let itemSizeChanged = false;
			let layoutOptionsChanged = false;
			let needsUpdate = false;
			if (opts.collection !== this.collection) {
				mutableThis.collection = opts.collection;
				needsLayout = true;
			}
			if (opts.layout !== this.layout || this.layout.virtualizer !== this) {
				if (this.layout) this.layout.virtualizer = null;
				opts.layout.virtualizer = this;
				mutableThis.layout = opts.layout;
				this._scrollAnchor.reset();
				needsLayout = true;
			}
			if (opts.persistedKeys && !$5225cf049274675d$export$a8d0d0c8d1c5df64(opts.persistedKeys, this.persistedKeys)) {
				mutableThis.persistedKeys = opts.persistedKeys;
				needsUpdate = true;
			}
			if (!this.visibleRect.equals(opts.visibleRect) || !this.size.equals(opts.size)) {
				this._overscanManager.setVisibleRect(opts.visibleRect);
				let oldRect = new $af827553fd3cf456$export$c79fc6492f3af13d(this.visibleRect.x, this.visibleRect.y, this.size.width, this.size.height);
				let newRect = new $af827553fd3cf456$export$c79fc6492f3af13d(opts.visibleRect.x, opts.visibleRect.y, opts.size.width, opts.size.height);
				if (this.layout.shouldInvalidate(newRect, oldRect)) {
					offsetChanged = !opts.visibleRect.pointEquals(this.visibleRect);
					sizeChanged = !this.size.equals(opts.size);
					widthChanged = this.size.width !== opts.size.width;
					heightChanged = this.size.height !== opts.size.height;
					needsLayout = true;
				} else needsUpdate = true;
				mutableThis.visibleRect = opts.visibleRect;
				mutableThis.size = opts.size;
			}
			if (opts.invalidationContext !== this._invalidationContext) {
				if (opts.invalidationContext) {
					sizeChanged ||= opts.invalidationContext.sizeChanged || false;
					widthChanged ||= opts.invalidationContext.widthChanged || false;
					heightChanged ||= opts.invalidationContext.heightChanged || false;
					offsetChanged ||= opts.invalidationContext.offsetChanged || false;
					itemSizeChanged ||= opts.invalidationContext.itemSizeChanged || false;
					layoutOptionsChanged ||= opts.invalidationContext.layoutOptions != null && this._invalidationContext.layoutOptions != null && opts.invalidationContext.layoutOptions !== this._invalidationContext.layoutOptions && this.layout.shouldInvalidateLayoutOptions(opts.invalidationContext.layoutOptions, this._invalidationContext.layoutOptions);
					needsLayout ||= itemSizeChanged || sizeChanged || offsetChanged || layoutOptionsChanged;
				}
				this._invalidationContext = opts.invalidationContext;
			}
			if (opts.isScrolling !== this._isScrolling) {
				this._isScrolling = opts.isScrolling;
				if (!opts.isScrolling) needsUpdate = true;
			}
			if (needsLayout) this.relayout({
				offsetChanged,
				sizeChanged,
				widthChanged,
				heightChanged,
				itemSizeChanged,
				layoutOptionsChanged,
				layoutOptions: this._invalidationContext.layoutOptions
			});
			else if (needsUpdate) this.updateSubviews();
			return Array.from(this._rootView.children);
		}
		getVisibleView(key) {
			return this._visibleViews.get(key);
		}
		invalidate(context) {
			this.delegate.invalidate(context);
		}
		updateItemSize(key, size) {
			if (!this.layout.updateItemSize) return;
			if (this.layout.updateItemSize(key, size)) {
				this._hadItemResize = true;
				this._batchIncludedEdgeContent ||= this.isEdgeContent(key);
				this.invalidate({ itemSizeChanged: true });
			}
		}
		isEdgeContent(key) {
			return (this.layout.UNSTABLE_getScrollAnchorInfo?.(this._invalidationContext.layoutOptions))?.isEdgeContent?.(key) ?? true;
		}
	};
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/virtualizer/useVirtualizerState.mjs
function $51e619e0f141c3ec$export$1505db82fe357e65(opts) {
	let [visibleRect, setVisibleRect] = useState(new $af827553fd3cf456$export$c79fc6492f3af13d(0, 0, 0, 0));
	let [size, setSize] = useState(new $cc8e610d5d6e3fe4$export$cb6da89c6af1a8ec());
	let [isScrolling, setScrolling] = useState(false);
	let [invalidationContext, setInvalidationContext] = useState({});
	let visibleRectChanged = useRef(false);
	let [virtualizer] = useState(() => new $4537523c0f2a47dc$export$89be5a243e59c4b2({
		collection: opts.collection,
		layout: opts.layout,
		delegate: {
			setVisibleRect(rect) {
				setVisibleRect(rect);
				visibleRectChanged.current = true;
			},
			renderView: opts.renderView,
			invalidate: setInvalidationContext
		}
	}));
	$51e619e0f141c3ec$export$e5c5a5f917a5871c(() => {
		if (visibleRectChanged.current) {
			visibleRectChanged.current = false;
			opts.onVisibleRectChange(visibleRect);
		}
	});
	let mergedInvalidationContext = useMemo(() => {
		if (opts.layoutOptions != null) return {
			...invalidationContext,
			layoutOptions: opts.layoutOptions
		};
		return invalidationContext;
	}, [invalidationContext, opts.layoutOptions]);
	let visibleViews = virtualizer.render({
		layout: opts.layout,
		collection: opts.collection,
		persistedKeys: opts.persistedKeys,
		layoutOptions: opts.layoutOptions,
		visibleRect,
		size: opts.allowsWindowScrolling ? size : visibleRect,
		invalidationContext: mergedInvalidationContext,
		isScrolling
	});
	let contentSize = virtualizer.contentSize;
	let startScrolling = useCallback(() => {
		setScrolling(true);
	}, []);
	let endScrolling = useCallback(() => {
		setScrolling(false);
	}, []);
	return useMemo(() => ({
		virtualizer,
		visibleViews,
		setVisibleRect,
		size,
		setSize,
		contentSize,
		isScrolling,
		startScrolling,
		endScrolling
	}), [
		virtualizer,
		visibleViews,
		setVisibleRect,
		size,
		setSize,
		contentSize,
		isScrolling,
		startScrolling,
		endScrolling
	]);
}
var $51e619e0f141c3ec$export$e5c5a5f917a5871c;
var init_useVirtualizerState$1 = __esmMin((() => {
	init_Rect();
	init_Size();
	init_Virtualizer();
	init__storybook_global_react();
	$51e619e0f141c3ec$export$e5c5a5f917a5871c = typeof document !== "undefined" ? _storybook_global_react_default.useLayoutEffect : () => {};
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/virtualizer/Layout.mjs
var $85410e0c3cc54f1d$export$c84671f46d6a1ca;
var init_Layout = __esmMin((() => {
	$85410e0c3cc54f1d$export$c84671f46d6a1ca = class {
		/**
		* Returns whether the layout should invalidate in response to
		* visible rectangle changes. By default, it only invalidates
		* when the virtualizer's size changes. Return true always
		* to make the layout invalidate while scrolling (e.g. sticky headers).
		*/ shouldInvalidate(newRect, oldRect) {
			return newRect.width !== oldRect.width || newRect.height !== oldRect.height;
		}
		/**
		* Returns whether the layout should invalidate when the layout options change.
		* By default it invalidates when the object identity changes. Override this
		* method to optimize layout updates based on specific option changes.
		*/ shouldInvalidateLayoutOptions(newOptions, oldOptions) {
			return newOptions !== oldOptions;
		}
		/**
		* This method allows the layout to perform any pre-computation
		* it needs to in order to prepare LayoutInfos for retrieval.
		* Called by the virtualizer before `getVisibleLayoutInfos`
		* or `getLayoutInfo` are called.
		*/ update(invalidationContext) {}
		/** @private */ getItemRect(key) {
			return this.getLayoutInfo(key)?.rect ?? null;
		}
		/** @private */ getVisibleRect() {
			return this.virtualizer.visibleRect;
		}
		constructor() {
			/** The Virtualizer the layout is currently attached to. */ this.virtualizer = null;
		}
	};
}));
//#endregion
//#region ../../node_modules/react-stately/dist/private/virtualizer/LayoutInfo.mjs
var $eb6255cbf080eb7d$export$7e0eeb9da702a085;
var init_LayoutInfo = __esmMin((() => {
	$eb6255cbf080eb7d$export$7e0eeb9da702a085 = class $eb6255cbf080eb7d$export$7e0eeb9da702a085 {
		/**
		* @param type The type of element represented by this LayoutInfo. Should match the `type` of the
		*   corresponding collection node.
		* @param key A unique key for this LayoutInfo. Should match the `key` of the corresponding
		*   collection node.
		* @param rect The rectangle describing the size and position of this element.
		*/ constructor(type, key, rect) {
			this.type = type;
			this.key = key;
			this.parentKey = null;
			this.content = null;
			this.rect = rect;
			this.estimatedSize = false;
			this.isSticky = false;
			this.opacity = 1;
			this.transform = null;
			this.zIndex = 0;
			this.allowOverflow = false;
		}
		/**
		* Returns a copy of the LayoutInfo.
		*/ copy() {
			let res = new $eb6255cbf080eb7d$export$7e0eeb9da702a085(this.type, this.key, this.rect.copy());
			res.estimatedSize = this.estimatedSize;
			res.opacity = this.opacity;
			res.transform = this.transform;
			res.parentKey = this.parentKey;
			res.content = this.content;
			res.isSticky = this.isSticky;
			res.zIndex = this.zIndex;
			res.allowOverflow = this.allowOverflow;
			return res;
		}
	};
}));
//#endregion
//#region ../../node_modules/react-stately/dist/exports/useVirtualizerState.mjs
var init_useVirtualizerState = __esmMin((() => {
	init_useVirtualizerState$1();
	init_Layout();
	init_LayoutInfo();
	init_Point();
	init_Rect();
	init_Size();
}));
//#endregion
export { init_useTransitionMap as A, init_useTooltipTriggerState$1 as C, $240e9101ba2842f5$export$7d15b64cf5a3a4c4 as D, init_number as E, $6a20a7989e6c817a$export$98658e8c59125e6a as F, init_flags$1 as I, init_useTransitionState as M, useTransitionState as N, init_number$1 as O, init_flags as P, $3834487504f4fc00$export$4d40659c25ecb50b as S, init_useControlledState$1 as T, init_useTreeState$1 as _, init_Layout as a, init_dist as b, $cc8e610d5d6e3fe4$export$cb6da89c6af1a8ec as c, init_Rect as d, $b88f793813fc795e$export$baf26146a414f24a as f, $6b915bde6cd300dd$export$728d6ba534403756 as g, init_useTreeState as h, $85410e0c3cc54f1d$export$c84671f46d6a1ca as i, useTransitionMap as j, init_esm as k, init_Size as l, init_useControlledState as m, $eb6255cbf080eb7d$export$7e0eeb9da702a085 as n, $51e619e0f141c3ec$export$1505db82fe357e65 as o, init_Point as p, init_LayoutInfo as r, init_useVirtualizerState$1 as s, init_useVirtualizerState as t, $af827553fd3cf456$export$c79fc6492f3af13d as u, ACTIONS as v, $3e6197669829fe11$export$40bfa8c7b0832715 as w, init_useTooltipTriggerState as x, components_default as y };
