import { i as __require, n as __esmMin, t as __commonJSMin } from "./runtime-XrdeG17s.js";
import { Nr as _storybook_global_react_default, Rr as init__storybook_global_react } from "./runtime-CcKOLIX0.js";
import { _ as _assertThisInitialized, b as init_extends, g as init_inheritsLoose, h as _inheritsLoose, m as init_wrapNativeSuper, p as _wrapNativeSuper, v as init_assertThisInitialized, y as _extends$1 } from "./runtime-Dkt2ONd_.js";
//#region ../../node_modules/prop-types/lib/ReactPropTypesSecret.js
/**
* Copyright (c) 2013-present, Facebook, Inc.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_ReactPropTypesSecret = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
}));
//#endregion
//#region ../../node_modules/prop-types/factoryWithThrowingShims.js
/**
* Copyright (c) 2013-present, Facebook, Inc.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_factoryWithThrowingShims = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var ReactPropTypesSecret = require_ReactPropTypesSecret();
	function emptyFunction() {}
	function emptyFunctionWithReset() {}
	emptyFunctionWithReset.resetWarningCache = emptyFunction;
	module.exports = function() {
		function shim(props, propName, componentName, location, propFullName, secret) {
			if (secret === ReactPropTypesSecret) return;
			var err = /* @__PURE__ */ new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
			err.name = "Invariant Violation";
			throw err;
		}
		shim.isRequired = shim;
		function getShim() {
			return shim;
		}
		var ReactPropTypes = {
			array: shim,
			bigint: shim,
			bool: shim,
			func: shim,
			number: shim,
			object: shim,
			string: shim,
			symbol: shim,
			any: shim,
			arrayOf: getShim,
			element: shim,
			elementType: shim,
			instanceOf: getShim,
			node: shim,
			objectOf: getShim,
			oneOf: getShim,
			oneOfType: getShim,
			shape: getShim,
			exact: getShim,
			checkPropTypes: emptyFunctionWithReset,
			resetWarningCache: emptyFunction
		};
		ReactPropTypes.PropTypes = ReactPropTypes;
		return ReactPropTypes;
	};
}));
//#endregion
//#region ../../node_modules/prop-types/index.js
var require_prop_types = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_factoryWithThrowingShims()();
}));
//#endregion
//#region ../../node_modules/polished/dist/polished.esm.js
/**
* Check if a string ends with something
* @private
*/
function endsWith(string, suffix) {
	return string.substr(-suffix.length) === suffix;
}
/**
* Returns a given CSS value minus its unit of measure.
*
* @example
* // Styles as object usage
* const styles = {
*   '--dimension': stripUnit('100px')
* }
*
* // styled-components usage
* const div = styled.div`
*   --dimension: ${stripUnit('100px')};
* `
*
* // CSS in JS Output
*
* element {
*   '--dimension': 100
* }
*/
function stripUnit(value) {
	if (typeof value !== "string") return value;
	return value.match(cssRegex$1) ? parseFloat(value) : value;
}
function colorToInt(color) {
	return Math.round(color * 255);
}
function convertToInt(red, green, blue) {
	return colorToInt(red) + "," + colorToInt(green) + "," + colorToInt(blue);
}
function hslToRgb(hue, saturation, lightness, convert) {
	if (convert === void 0) convert = convertToInt;
	if (saturation === 0) return convert(lightness, lightness, lightness);
	var huePrime = (hue % 360 + 360) % 360 / 60;
	var chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
	var secondComponent = chroma * (1 - Math.abs(huePrime % 2 - 1));
	var red = 0;
	var green = 0;
	var blue = 0;
	if (huePrime >= 0 && huePrime < 1) {
		red = chroma;
		green = secondComponent;
	} else if (huePrime >= 1 && huePrime < 2) {
		red = secondComponent;
		green = chroma;
	} else if (huePrime >= 2 && huePrime < 3) {
		green = chroma;
		blue = secondComponent;
	} else if (huePrime >= 3 && huePrime < 4) {
		green = secondComponent;
		blue = chroma;
	} else if (huePrime >= 4 && huePrime < 5) {
		red = secondComponent;
		blue = chroma;
	} else if (huePrime >= 5 && huePrime < 6) {
		red = chroma;
		blue = secondComponent;
	}
	var lightnessModification = lightness - chroma / 2;
	var finalRed = red + lightnessModification;
	var finalGreen = green + lightnessModification;
	var finalBlue = blue + lightnessModification;
	return convert(finalRed, finalGreen, finalBlue);
}
/**
* Checks if a string is a CSS named color and returns its equivalent hex value, otherwise returns the original color.
* @private
*/
function nameToHex(color) {
	if (typeof color !== "string") return color;
	var normalizedColorName = color.toLowerCase();
	return namedColorMap[normalizedColorName] ? "#" + namedColorMap[normalizedColorName] : color;
}
/**
* Returns an RgbColor or RgbaColor object. This utility function is only useful
* if want to extract a color component. With the color util `toColorString` you
* can convert a RgbColor or RgbaColor object back to a string.
*
* @example
* // Assigns `{ red: 255, green: 0, blue: 0 }` to color1
* const color1 = parseToRgb('rgb(255, 0, 0)');
* // Assigns `{ red: 92, green: 102, blue: 112, alpha: 0.75 }` to color2
* const color2 = parseToRgb('hsla(210, 10%, 40%, 0.75)');
*/
function parseToRgb(color) {
	if (typeof color !== "string") throw new PolishedError(3);
	var normalizedColor = nameToHex(color);
	if (normalizedColor.match(hexRegex)) return {
		red: parseInt("" + normalizedColor[1] + normalizedColor[2], 16),
		green: parseInt("" + normalizedColor[3] + normalizedColor[4], 16),
		blue: parseInt("" + normalizedColor[5] + normalizedColor[6], 16)
	};
	if (normalizedColor.match(hexRgbaRegex)) {
		var alpha = parseFloat((parseInt("" + normalizedColor[7] + normalizedColor[8], 16) / 255).toFixed(2));
		return {
			red: parseInt("" + normalizedColor[1] + normalizedColor[2], 16),
			green: parseInt("" + normalizedColor[3] + normalizedColor[4], 16),
			blue: parseInt("" + normalizedColor[5] + normalizedColor[6], 16),
			alpha
		};
	}
	if (normalizedColor.match(reducedHexRegex)) return {
		red: parseInt("" + normalizedColor[1] + normalizedColor[1], 16),
		green: parseInt("" + normalizedColor[2] + normalizedColor[2], 16),
		blue: parseInt("" + normalizedColor[3] + normalizedColor[3], 16)
	};
	if (normalizedColor.match(reducedRgbaHexRegex)) {
		var _alpha = parseFloat((parseInt("" + normalizedColor[4] + normalizedColor[4], 16) / 255).toFixed(2));
		return {
			red: parseInt("" + normalizedColor[1] + normalizedColor[1], 16),
			green: parseInt("" + normalizedColor[2] + normalizedColor[2], 16),
			blue: parseInt("" + normalizedColor[3] + normalizedColor[3], 16),
			alpha: _alpha
		};
	}
	var rgbMatched = rgbRegex.exec(normalizedColor);
	if (rgbMatched) return {
		red: parseInt("" + rgbMatched[1], 10),
		green: parseInt("" + rgbMatched[2], 10),
		blue: parseInt("" + rgbMatched[3], 10)
	};
	var rgbaMatched = rgbaRegex.exec(normalizedColor.substring(0, 50));
	if (rgbaMatched) return {
		red: parseInt("" + rgbaMatched[1], 10),
		green: parseInt("" + rgbaMatched[2], 10),
		blue: parseInt("" + rgbaMatched[3], 10),
		alpha: parseFloat("" + rgbaMatched[4]) > 1 ? parseFloat("" + rgbaMatched[4]) / 100 : parseFloat("" + rgbaMatched[4])
	};
	var hslMatched = hslRegex.exec(normalizedColor);
	if (hslMatched) {
		var rgbColorString = "rgb(" + hslToRgb(parseInt("" + hslMatched[1], 10), parseInt("" + hslMatched[2], 10) / 100, parseInt("" + hslMatched[3], 10) / 100) + ")";
		var hslRgbMatched = rgbRegex.exec(rgbColorString);
		if (!hslRgbMatched) throw new PolishedError(4, normalizedColor, rgbColorString);
		return {
			red: parseInt("" + hslRgbMatched[1], 10),
			green: parseInt("" + hslRgbMatched[2], 10),
			blue: parseInt("" + hslRgbMatched[3], 10)
		};
	}
	var hslaMatched = hslaRegex.exec(normalizedColor.substring(0, 50));
	if (hslaMatched) {
		var _rgbColorString = "rgb(" + hslToRgb(parseInt("" + hslaMatched[1], 10), parseInt("" + hslaMatched[2], 10) / 100, parseInt("" + hslaMatched[3], 10) / 100) + ")";
		var _hslRgbMatched = rgbRegex.exec(_rgbColorString);
		if (!_hslRgbMatched) throw new PolishedError(4, normalizedColor, _rgbColorString);
		return {
			red: parseInt("" + _hslRgbMatched[1], 10),
			green: parseInt("" + _hslRgbMatched[2], 10),
			blue: parseInt("" + _hslRgbMatched[3], 10),
			alpha: parseFloat("" + hslaMatched[4]) > 1 ? parseFloat("" + hslaMatched[4]) / 100 : parseFloat("" + hslaMatched[4])
		};
	}
	throw new PolishedError(5);
}
function rgbToHsl(color) {
	var red = color.red / 255;
	var green = color.green / 255;
	var blue = color.blue / 255;
	var max = Math.max(red, green, blue);
	var min = Math.min(red, green, blue);
	var lightness = (max + min) / 2;
	if (max === min) if (color.alpha !== void 0) return {
		hue: 0,
		saturation: 0,
		lightness,
		alpha: color.alpha
	};
	else return {
		hue: 0,
		saturation: 0,
		lightness
	};
	var hue;
	var delta = max - min;
	var saturation = lightness > .5 ? delta / (2 - max - min) : delta / (max + min);
	switch (max) {
		case red:
			hue = (green - blue) / delta + (green < blue ? 6 : 0);
			break;
		case green:
			hue = (blue - red) / delta + 2;
			break;
		default:
			hue = (red - green) / delta + 4;
			break;
	}
	hue *= 60;
	if (color.alpha !== void 0) return {
		hue,
		saturation,
		lightness,
		alpha: color.alpha
	};
	return {
		hue,
		saturation,
		lightness
	};
}
/**
* Returns an HslColor or HslaColor object. This utility function is only useful
* if want to extract a color component. With the color util `toColorString` you
* can convert a HslColor or HslaColor object back to a string.
*
* @example
* // Assigns `{ hue: 0, saturation: 1, lightness: 0.5 }` to color1
* const color1 = parseToHsl('rgb(255, 0, 0)');
* // Assigns `{ hue: 128, saturation: 1, lightness: 0.5, alpha: 0.75 }` to color2
* const color2 = parseToHsl('hsla(128, 100%, 50%, 0.75)');
*/
function parseToHsl(color) {
	return rgbToHsl(parseToRgb(color));
}
function numberToHex(value) {
	var hex = value.toString(16);
	return hex.length === 1 ? "0" + hex : hex;
}
function colorToHex(color) {
	return numberToHex(Math.round(color * 255));
}
function convertToHex(red, green, blue) {
	return reduceHexValue$1("#" + colorToHex(red) + colorToHex(green) + colorToHex(blue));
}
function hslToHex(hue, saturation, lightness) {
	return hslToRgb(hue, saturation, lightness, convertToHex);
}
/**
* Returns a string value for the color. The returned result is the smallest possible hex notation.
*
* @example
* // Styles as object usage
* const styles = {
*   background: hsl(359, 0.75, 0.4),
*   background: hsl({ hue: 360, saturation: 0.75, lightness: 0.4 }),
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${hsl(359, 0.75, 0.4)};
*   background: ${hsl({ hue: 360, saturation: 0.75, lightness: 0.4 })};
* `
*
* // CSS in JS Output
*
* element {
*   background: "#b3191c";
*   background: "#b3191c";
* }
*/
function hsl(value, saturation, lightness) {
	if (typeof value === "number" && typeof saturation === "number" && typeof lightness === "number") return hslToHex(value, saturation, lightness);
	else if (typeof value === "object" && saturation === void 0 && lightness === void 0) return hslToHex(value.hue, value.saturation, value.lightness);
	throw new PolishedError(1);
}
/**
* Returns a string value for the color. The returned result is the smallest possible rgba or hex notation.
*
* @example
* // Styles as object usage
* const styles = {
*   background: hsla(359, 0.75, 0.4, 0.7),
*   background: hsla({ hue: 360, saturation: 0.75, lightness: 0.4, alpha: 0,7 }),
*   background: hsla(359, 0.75, 0.4, 1),
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${hsla(359, 0.75, 0.4, 0.7)};
*   background: ${hsla({ hue: 360, saturation: 0.75, lightness: 0.4, alpha: 0,7 })};
*   background: ${hsla(359, 0.75, 0.4, 1)};
* `
*
* // CSS in JS Output
*
* element {
*   background: "rgba(179,25,28,0.7)";
*   background: "rgba(179,25,28,0.7)";
*   background: "#b3191c";
* }
*/
function hsla(value, saturation, lightness, alpha) {
	if (typeof value === "number" && typeof saturation === "number" && typeof lightness === "number" && typeof alpha === "number") return alpha >= 1 ? hslToHex(value, saturation, lightness) : "rgba(" + hslToRgb(value, saturation, lightness) + "," + alpha + ")";
	else if (typeof value === "object" && saturation === void 0 && lightness === void 0 && alpha === void 0) return value.alpha >= 1 ? hslToHex(value.hue, value.saturation, value.lightness) : "rgba(" + hslToRgb(value.hue, value.saturation, value.lightness) + "," + value.alpha + ")";
	throw new PolishedError(2);
}
/**
* Returns a string value for the color. The returned result is the smallest possible hex notation.
*
* @example
* // Styles as object usage
* const styles = {
*   background: rgb(255, 205, 100),
*   background: rgb({ red: 255, green: 205, blue: 100 }),
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${rgb(255, 205, 100)};
*   background: ${rgb({ red: 255, green: 205, blue: 100 })};
* `
*
* // CSS in JS Output
*
* element {
*   background: "#ffcd64";
*   background: "#ffcd64";
* }
*/
function rgb(value, green, blue) {
	if (typeof value === "number" && typeof green === "number" && typeof blue === "number") return reduceHexValue$1("#" + numberToHex(value) + numberToHex(green) + numberToHex(blue));
	else if (typeof value === "object" && green === void 0 && blue === void 0) return reduceHexValue$1("#" + numberToHex(value.red) + numberToHex(value.green) + numberToHex(value.blue));
	throw new PolishedError(6);
}
/**
* Returns a string value for the color. The returned result is the smallest possible rgba or hex notation.
*
* Can also be used to fade a color by passing a hex value or named CSS color along with an alpha value.
*
* @example
* // Styles as object usage
* const styles = {
*   background: rgba(255, 205, 100, 0.7),
*   background: rgba({ red: 255, green: 205, blue: 100, alpha: 0.7 }),
*   background: rgba(255, 205, 100, 1),
*   background: rgba('#ffffff', 0.4),
*   background: rgba('black', 0.7),
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${rgba(255, 205, 100, 0.7)};
*   background: ${rgba({ red: 255, green: 205, blue: 100, alpha: 0.7 })};
*   background: ${rgba(255, 205, 100, 1)};
*   background: ${rgba('#ffffff', 0.4)};
*   background: ${rgba('black', 0.7)};
* `
*
* // CSS in JS Output
*
* element {
*   background: "rgba(255,205,100,0.7)";
*   background: "rgba(255,205,100,0.7)";
*   background: "#ffcd64";
*   background: "rgba(255,255,255,0.4)";
*   background: "rgba(0,0,0,0.7)";
* }
*/
function rgba(firstValue, secondValue, thirdValue, fourthValue) {
	if (typeof firstValue === "string" && typeof secondValue === "number") {
		var rgbValue = parseToRgb(firstValue);
		return "rgba(" + rgbValue.red + "," + rgbValue.green + "," + rgbValue.blue + "," + secondValue + ")";
	} else if (typeof firstValue === "number" && typeof secondValue === "number" && typeof thirdValue === "number" && typeof fourthValue === "number") return fourthValue >= 1 ? rgb(firstValue, secondValue, thirdValue) : "rgba(" + firstValue + "," + secondValue + "," + thirdValue + "," + fourthValue + ")";
	else if (typeof firstValue === "object" && secondValue === void 0 && thirdValue === void 0 && fourthValue === void 0) return firstValue.alpha >= 1 ? rgb(firstValue.red, firstValue.green, firstValue.blue) : "rgba(" + firstValue.red + "," + firstValue.green + "," + firstValue.blue + "," + firstValue.alpha + ")";
	throw new PolishedError(7);
}
/**
* Converts a RgbColor, RgbaColor, HslColor or HslaColor object to a color string.
* This util is useful in case you only know on runtime which color object is
* used. Otherwise we recommend to rely on `rgb`, `rgba`, `hsl` or `hsla`.
*
* @example
* // Styles as object usage
* const styles = {
*   background: toColorString({ red: 255, green: 205, blue: 100 }),
*   background: toColorString({ red: 255, green: 205, blue: 100, alpha: 0.72 }),
*   background: toColorString({ hue: 240, saturation: 1, lightness: 0.5 }),
*   background: toColorString({ hue: 360, saturation: 0.75, lightness: 0.4, alpha: 0.72 }),
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${toColorString({ red: 255, green: 205, blue: 100 })};
*   background: ${toColorString({ red: 255, green: 205, blue: 100, alpha: 0.72 })};
*   background: ${toColorString({ hue: 240, saturation: 1, lightness: 0.5 })};
*   background: ${toColorString({ hue: 360, saturation: 0.75, lightness: 0.4, alpha: 0.72 })};
* `
*
* // CSS in JS Output
* element {
*   background: "#ffcd64";
*   background: "rgba(255,205,100,0.72)";
*   background: "#00f";
*   background: "rgba(179,25,25,0.72)";
* }
*/
function toColorString(color) {
	if (typeof color !== "object") throw new PolishedError(8);
	if (isRgba(color)) return rgba(color);
	if (isRgb(color)) return rgb(color);
	if (isHsla(color)) return hsla(color);
	if (isHsl(color)) return hsl(color);
	throw new PolishedError(8);
}
function curried(f, length, acc) {
	return function fn() {
		var combined = acc.concat(Array.prototype.slice.call(arguments));
		return combined.length >= length ? f.apply(this, combined) : curried(f, length, combined);
	};
}
function curry(f) {
	return curried(f, f.length, []);
}
/**
* Changes the hue of the color. Hue is a number between 0 to 360. The first
* argument for adjustHue is the amount of degrees the color is rotated around
* the color wheel, always producing a positive hue value.
*
* @example
* // Styles as object usage
* const styles = {
*   background: adjustHue(180, '#448'),
*   background: adjustHue('180', 'rgba(101,100,205,0.7)'),
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${adjustHue(180, '#448')};
*   background: ${adjustHue('180', 'rgba(101,100,205,0.7)')};
* `
*
* // CSS in JS Output
* element {
*   background: "#888844";
*   background: "rgba(136,136,68,0.7)";
* }
*/
function adjustHue(degree, color) {
	if (color === "transparent") return color;
	var hslColor = parseToHsl(color);
	return toColorString(_extends$1({}, hslColor, { hue: hslColor.hue + parseFloat(degree) }));
}
function guard(lowerBoundary, upperBoundary, value) {
	return Math.max(lowerBoundary, Math.min(upperBoundary, value));
}
/**
* Returns a string value for the darkened color.
*
* @example
* // Styles as object usage
* const styles = {
*   background: darken(0.2, '#FFCD64'),
*   background: darken('0.2', 'rgba(255,205,100,0.7)'),
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${darken(0.2, '#FFCD64')};
*   background: ${darken('0.2', 'rgba(255,205,100,0.7)')};
* `
*
* // CSS in JS Output
*
* element {
*   background: "#ffbd31";
*   background: "rgba(255,189,49,0.7)";
* }
*/
function darken(amount, color) {
	if (color === "transparent") return color;
	var hslColor = parseToHsl(color);
	return toColorString(_extends$1({}, hslColor, { lightness: guard(0, 1, hslColor.lightness - parseFloat(amount)) }));
}
/**
* Decreases the intensity of a color. Its range is between 0 to 1. The first
* argument of the desaturate function is the amount by how much the color
* intensity should be decreased.
*
* @example
* // Styles as object usage
* const styles = {
*   background: desaturate(0.2, '#CCCD64'),
*   background: desaturate('0.2', 'rgba(204,205,100,0.7)'),
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${desaturate(0.2, '#CCCD64')};
*   background: ${desaturate('0.2', 'rgba(204,205,100,0.7)')};
* `
*
* // CSS in JS Output
* element {
*   background: "#b8b979";
*   background: "rgba(184,185,121,0.7)";
* }
*/
function desaturate(amount, color) {
	if (color === "transparent") return color;
	var hslColor = parseToHsl(color);
	return toColorString(_extends$1({}, hslColor, { saturation: guard(0, 1, hslColor.saturation - parseFloat(amount)) }));
}
/**
* Returns a string value for the lightened color.
*
* @example
* // Styles as object usage
* const styles = {
*   background: lighten(0.2, '#CCCD64'),
*   background: lighten('0.2', 'rgba(204,205,100,0.7)'),
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${lighten(0.2, '#FFCD64')};
*   background: ${lighten('0.2', 'rgba(204,205,100,0.7)')};
* `
*
* // CSS in JS Output
*
* element {
*   background: "#e5e6b1";
*   background: "rgba(229,230,177,0.7)";
* }
*/
function lighten(amount, color) {
	if (color === "transparent") return color;
	var hslColor = parseToHsl(color);
	return toColorString(_extends$1({}, hslColor, { lightness: guard(0, 1, hslColor.lightness + parseFloat(amount)) }));
}
/**
* Mixes the two provided colors together by calculating the average of each of the RGB components weighted to the first color by the provided weight.
*
* @example
* // Styles as object usage
* const styles = {
*   background: mix(0.5, '#f00', '#00f')
*   background: mix(0.25, '#f00', '#00f')
*   background: mix('0.5', 'rgba(255, 0, 0, 0.5)', '#00f')
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${mix(0.5, '#f00', '#00f')};
*   background: ${mix(0.25, '#f00', '#00f')};
*   background: ${mix('0.5', 'rgba(255, 0, 0, 0.5)', '#00f')};
* `
*
* // CSS in JS Output
*
* element {
*   background: "#7f007f";
*   background: "#3f00bf";
*   background: "rgba(63, 0, 191, 0.75)";
* }
*/
function mix(weight, color, otherColor) {
	if (color === "transparent") return otherColor;
	if (otherColor === "transparent") return color;
	if (weight === 0) return otherColor;
	var parsedColor1 = parseToRgb(color);
	var color1 = _extends$1({}, parsedColor1, { alpha: typeof parsedColor1.alpha === "number" ? parsedColor1.alpha : 1 });
	var parsedColor2 = parseToRgb(otherColor);
	var color2 = _extends$1({}, parsedColor2, { alpha: typeof parsedColor2.alpha === "number" ? parsedColor2.alpha : 1 });
	var alphaDelta = color1.alpha - color2.alpha;
	var x = parseFloat(weight) * 2 - 1;
	var weight1 = ((x * alphaDelta === -1 ? x : x + alphaDelta) / (1 + x * alphaDelta) + 1) / 2;
	var weight2 = 1 - weight1;
	return rgba({
		red: Math.floor(color1.red * weight1 + color2.red * weight2),
		green: Math.floor(color1.green * weight1 + color2.green * weight2),
		blue: Math.floor(color1.blue * weight1 + color2.blue * weight2),
		alpha: color1.alpha * parseFloat(weight) + color2.alpha * (1 - parseFloat(weight))
	});
}
/**
* Increases the opacity of a color. Its range for the amount is between 0 to 1.
*
*
* @example
* // Styles as object usage
* const styles = {
*   background: opacify(0.1, 'rgba(255, 255, 255, 0.9)');
*   background: opacify(0.2, 'hsla(0, 0%, 100%, 0.5)'),
*   background: opacify('0.5', 'rgba(255, 0, 0, 0.2)'),
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${opacify(0.1, 'rgba(255, 255, 255, 0.9)')};
*   background: ${opacify(0.2, 'hsla(0, 0%, 100%, 0.5)')},
*   background: ${opacify('0.5', 'rgba(255, 0, 0, 0.2)')},
* `
*
* // CSS in JS Output
*
* element {
*   background: "#fff";
*   background: "rgba(255,255,255,0.7)";
*   background: "rgba(255,0,0,0.7)";
* }
*/
function opacify(amount, color) {
	if (color === "transparent") return color;
	var parsedColor = parseToRgb(color);
	return rgba(_extends$1({}, parsedColor, { alpha: guard(0, 1, ((typeof parsedColor.alpha === "number" ? parsedColor.alpha : 1) * 100 + parseFloat(amount) * 100) / 100) }));
}
/**
* Increases the intensity of a color. Its range is between 0 to 1. The first
* argument of the saturate function is the amount by how much the color
* intensity should be increased.
*
* @example
* // Styles as object usage
* const styles = {
*   background: saturate(0.2, '#CCCD64'),
*   background: saturate('0.2', 'rgba(204,205,100,0.7)'),
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${saturate(0.2, '#FFCD64')};
*   background: ${saturate('0.2', 'rgba(204,205,100,0.7)')};
* `
*
* // CSS in JS Output
*
* element {
*   background: "#e0e250";
*   background: "rgba(224,226,80,0.7)";
* }
*/
function saturate(amount, color) {
	if (color === "transparent") return color;
	var hslColor = parseToHsl(color);
	return toColorString(_extends$1({}, hslColor, { saturation: guard(0, 1, hslColor.saturation + parseFloat(amount)) }));
}
/**
* Sets the hue of a color to the provided value. The hue range can be
* from 0 and 359.
*
* @example
* // Styles as object usage
* const styles = {
*   background: setHue(42, '#CCCD64'),
*   background: setHue('244', 'rgba(204,205,100,0.7)'),
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${setHue(42, '#CCCD64')};
*   background: ${setHue('244', 'rgba(204,205,100,0.7)')};
* `
*
* // CSS in JS Output
* element {
*   background: "#cdae64";
*   background: "rgba(107,100,205,0.7)";
* }
*/
function setHue(hue, color) {
	if (color === "transparent") return color;
	return toColorString(_extends$1({}, parseToHsl(color), { hue: parseFloat(hue) }));
}
/**
* Sets the lightness of a color to the provided value. The lightness range can be
* from 0 and 1.
*
* @example
* // Styles as object usage
* const styles = {
*   background: setLightness(0.2, '#CCCD64'),
*   background: setLightness('0.75', 'rgba(204,205,100,0.7)'),
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${setLightness(0.2, '#CCCD64')};
*   background: ${setLightness('0.75', 'rgba(204,205,100,0.7)')};
* `
*
* // CSS in JS Output
* element {
*   background: "#4d4d19";
*   background: "rgba(223,224,159,0.7)";
* }
*/
function setLightness(lightness, color) {
	if (color === "transparent") return color;
	return toColorString(_extends$1({}, parseToHsl(color), { lightness: parseFloat(lightness) }));
}
/**
* Sets the saturation of a color to the provided value. The saturation range can be
* from 0 and 1.
*
* @example
* // Styles as object usage
* const styles = {
*   background: setSaturation(0.2, '#CCCD64'),
*   background: setSaturation('0.75', 'rgba(204,205,100,0.7)'),
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${setSaturation(0.2, '#CCCD64')};
*   background: ${setSaturation('0.75', 'rgba(204,205,100,0.7)')};
* `
*
* // CSS in JS Output
* element {
*   background: "#adad84";
*   background: "rgba(228,229,76,0.7)";
* }
*/
function setSaturation(saturation, color) {
	if (color === "transparent") return color;
	return toColorString(_extends$1({}, parseToHsl(color), { saturation: parseFloat(saturation) }));
}
/**
* Shades a color by mixing it with black. `shade` can produce
* hue shifts, where as `darken` manipulates the luminance channel and therefore
* doesn't produce hue shifts.
*
* @example
* // Styles as object usage
* const styles = {
*   background: shade(0.25, '#00f')
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${shade(0.25, '#00f')};
* `
*
* // CSS in JS Output
*
* element {
*   background: "#00003f";
* }
*/
function shade(percentage, color) {
	if (color === "transparent") return color;
	return mix$1(parseFloat(percentage), "rgb(0, 0, 0)", color);
}
/**
* Tints a color by mixing it with white. `tint` can produce
* hue shifts, where as `lighten` manipulates the luminance channel and therefore
* doesn't produce hue shifts.
*
* @example
* // Styles as object usage
* const styles = {
*   background: tint(0.25, '#00f')
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${tint(0.25, '#00f')};
* `
*
* // CSS in JS Output
*
* element {
*   background: "#bfbfff";
* }
*/
function tint(percentage, color) {
	if (color === "transparent") return color;
	return mix$1(parseFloat(percentage), "rgb(255, 255, 255)", color);
}
/**
* Decreases the opacity of a color. Its range for the amount is between 0 to 1.
*
*
* @example
* // Styles as object usage
* const styles = {
*   background: transparentize(0.1, '#fff'),
*   background: transparentize(0.2, 'hsl(0, 0%, 100%)'),
*   background: transparentize('0.5', 'rgba(255, 0, 0, 0.8)'),
* }
*
* // styled-components usage
* const div = styled.div`
*   background: ${transparentize(0.1, '#fff')};
*   background: ${transparentize(0.2, 'hsl(0, 0%, 100%)')};
*   background: ${transparentize('0.5', 'rgba(255, 0, 0, 0.8)')};
* `
*
* // CSS in JS Output
*
* element {
*   background: "rgba(255,255,255,0.9)";
*   background: "rgba(255,255,255,0.8)";
*   background: "rgba(255,0,0,0.3)";
* }
*/
function transparentize(amount, color) {
	if (color === "transparent") return color;
	var parsedColor = parseToRgb(color);
	return rgba(_extends$1({}, parsedColor, { alpha: guard(0, 1, +((typeof parsedColor.alpha === "number" ? parsedColor.alpha : 1) * 100 - parseFloat(amount) * 100).toFixed(2) / 100) }));
}
var PolishedError, cssRegex$1, pixelsto, namedColorMap, hexRegex, hexRgbaRegex, reducedHexRegex, reducedRgbaHexRegex, rgbRegex, rgbaRegex, hslRegex, hslaRegex, reduceHexValue$1, isRgb, isRgba, isHsl, isHsla, curriedDarken$1, curriedLighten$1, mix$1, curriedTransparentize$1;
var init_polished_esm = __esmMin((() => {
	init_extends();
	init_assertThisInitialized();
	init_inheritsLoose();
	init_wrapNativeSuper();
	PolishedError = /*#__PURE__*/ function(_Error) {
		_inheritsLoose(PolishedError, _Error);
		function PolishedError(code) {
			return _assertThisInitialized(_Error.call(this, "An error occurred. See https://github.com/styled-components/polished/blob/main/src/internalHelpers/errors.md#" + code + " for more information.") || this);
		}
		return PolishedError;
	}(/*#__PURE__*/ _wrapNativeSuper(Error));
	cssRegex$1 = /^([+-]?(?:\d+|\d*\.\d+))([a-z]*|%)$/;
	pixelsto = function pxtoFactory(to) {
		return function(pxval, base) {
			if (base === void 0) base = "16px";
			var newPxval = pxval;
			var newBase = base;
			if (typeof pxval === "string") {
				if (!endsWith(pxval, "px")) throw new PolishedError(69, to, pxval);
				newPxval = stripUnit(pxval);
			}
			if (typeof base === "string") {
				if (!endsWith(base, "px")) throw new PolishedError(70, to, base);
				newBase = stripUnit(base);
			}
			if (typeof newPxval === "string") throw new PolishedError(71, pxval, to);
			if (typeof newBase === "string") throw new PolishedError(72, base, to);
			return "" + newPxval / newBase + to;
		};
	};
	pixelsto("em");
	pixelsto("rem");
	namedColorMap = {
		aliceblue: "f0f8ff",
		antiquewhite: "faebd7",
		aqua: "00ffff",
		aquamarine: "7fffd4",
		azure: "f0ffff",
		beige: "f5f5dc",
		bisque: "ffe4c4",
		black: "000",
		blanchedalmond: "ffebcd",
		blue: "0000ff",
		blueviolet: "8a2be2",
		brown: "a52a2a",
		burlywood: "deb887",
		cadetblue: "5f9ea0",
		chartreuse: "7fff00",
		chocolate: "d2691e",
		coral: "ff7f50",
		cornflowerblue: "6495ed",
		cornsilk: "fff8dc",
		crimson: "dc143c",
		cyan: "00ffff",
		darkblue: "00008b",
		darkcyan: "008b8b",
		darkgoldenrod: "b8860b",
		darkgray: "a9a9a9",
		darkgreen: "006400",
		darkgrey: "a9a9a9",
		darkkhaki: "bdb76b",
		darkmagenta: "8b008b",
		darkolivegreen: "556b2f",
		darkorange: "ff8c00",
		darkorchid: "9932cc",
		darkred: "8b0000",
		darksalmon: "e9967a",
		darkseagreen: "8fbc8f",
		darkslateblue: "483d8b",
		darkslategray: "2f4f4f",
		darkslategrey: "2f4f4f",
		darkturquoise: "00ced1",
		darkviolet: "9400d3",
		deeppink: "ff1493",
		deepskyblue: "00bfff",
		dimgray: "696969",
		dimgrey: "696969",
		dodgerblue: "1e90ff",
		firebrick: "b22222",
		floralwhite: "fffaf0",
		forestgreen: "228b22",
		fuchsia: "ff00ff",
		gainsboro: "dcdcdc",
		ghostwhite: "f8f8ff",
		gold: "ffd700",
		goldenrod: "daa520",
		gray: "808080",
		green: "008000",
		greenyellow: "adff2f",
		grey: "808080",
		honeydew: "f0fff0",
		hotpink: "ff69b4",
		indianred: "cd5c5c",
		indigo: "4b0082",
		ivory: "fffff0",
		khaki: "f0e68c",
		lavender: "e6e6fa",
		lavenderblush: "fff0f5",
		lawngreen: "7cfc00",
		lemonchiffon: "fffacd",
		lightblue: "add8e6",
		lightcoral: "f08080",
		lightcyan: "e0ffff",
		lightgoldenrodyellow: "fafad2",
		lightgray: "d3d3d3",
		lightgreen: "90ee90",
		lightgrey: "d3d3d3",
		lightpink: "ffb6c1",
		lightsalmon: "ffa07a",
		lightseagreen: "20b2aa",
		lightskyblue: "87cefa",
		lightslategray: "789",
		lightslategrey: "789",
		lightsteelblue: "b0c4de",
		lightyellow: "ffffe0",
		lime: "0f0",
		limegreen: "32cd32",
		linen: "faf0e6",
		magenta: "f0f",
		maroon: "800000",
		mediumaquamarine: "66cdaa",
		mediumblue: "0000cd",
		mediumorchid: "ba55d3",
		mediumpurple: "9370db",
		mediumseagreen: "3cb371",
		mediumslateblue: "7b68ee",
		mediumspringgreen: "00fa9a",
		mediumturquoise: "48d1cc",
		mediumvioletred: "c71585",
		midnightblue: "191970",
		mintcream: "f5fffa",
		mistyrose: "ffe4e1",
		moccasin: "ffe4b5",
		navajowhite: "ffdead",
		navy: "000080",
		oldlace: "fdf5e6",
		olive: "808000",
		olivedrab: "6b8e23",
		orange: "ffa500",
		orangered: "ff4500",
		orchid: "da70d6",
		palegoldenrod: "eee8aa",
		palegreen: "98fb98",
		paleturquoise: "afeeee",
		palevioletred: "db7093",
		papayawhip: "ffefd5",
		peachpuff: "ffdab9",
		peru: "cd853f",
		pink: "ffc0cb",
		plum: "dda0dd",
		powderblue: "b0e0e6",
		purple: "800080",
		rebeccapurple: "639",
		red: "f00",
		rosybrown: "bc8f8f",
		royalblue: "4169e1",
		saddlebrown: "8b4513",
		salmon: "fa8072",
		sandybrown: "f4a460",
		seagreen: "2e8b57",
		seashell: "fff5ee",
		sienna: "a0522d",
		silver: "c0c0c0",
		skyblue: "87ceeb",
		slateblue: "6a5acd",
		slategray: "708090",
		slategrey: "708090",
		snow: "fffafa",
		springgreen: "00ff7f",
		steelblue: "4682b4",
		tan: "d2b48c",
		teal: "008080",
		thistle: "d8bfd8",
		tomato: "ff6347",
		turquoise: "40e0d0",
		violet: "ee82ee",
		wheat: "f5deb3",
		white: "fff",
		whitesmoke: "f5f5f5",
		yellow: "ff0",
		yellowgreen: "9acd32"
	};
	hexRegex = /^#[a-fA-F0-9]{6}$/;
	hexRgbaRegex = /^#[a-fA-F0-9]{8}$/;
	reducedHexRegex = /^#[a-fA-F0-9]{3}$/;
	reducedRgbaHexRegex = /^#[a-fA-F0-9]{4}$/;
	rgbRegex = /^rgb\(\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*\)$/i;
	rgbaRegex = /^rgb(?:a)?\(\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*(?:,)?\s*(\d{1,3})\s*(?:,|\/)\s*([-+]?\d*[.]?\d+[%]?)\s*\)$/i;
	hslRegex = /^hsl\(\s*(\d{0,3}[.]?[0-9]+(?:deg)?)\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*\)$/i;
	hslaRegex = /^hsl(?:a)?\(\s*(\d{0,3}[.]?[0-9]+(?:deg)?)\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*(?:,)?\s*(\d{1,3}[.]?[0-9]?)%\s*(?:,|\/)\s*([-+]?\d*[.]?\d+[%]?)\s*\)$/i;
	reduceHexValue$1 = function reduceHexValue(value) {
		if (value.length === 7 && value[1] === value[2] && value[3] === value[4] && value[5] === value[6]) return "#" + value[1] + value[3] + value[5];
		return value;
	};
	isRgb = function isRgb(color) {
		return typeof color.red === "number" && typeof color.green === "number" && typeof color.blue === "number" && (typeof color.alpha !== "number" || typeof color.alpha === "undefined");
	};
	isRgba = function isRgba(color) {
		return typeof color.red === "number" && typeof color.green === "number" && typeof color.blue === "number" && typeof color.alpha === "number";
	};
	isHsl = function isHsl(color) {
		return typeof color.hue === "number" && typeof color.saturation === "number" && typeof color.lightness === "number" && (typeof color.alpha !== "number" || typeof color.alpha === "undefined");
	};
	isHsla = function isHsla(color) {
		return typeof color.hue === "number" && typeof color.saturation === "number" && typeof color.lightness === "number" && typeof color.alpha === "number";
	};
	curry(adjustHue);
	curriedDarken$1 = curry(darken);
	curry(desaturate);
	curriedLighten$1 = curry(lighten);
	mix$1 = curry(mix);
	curry(opacify);
	curry(saturate);
	curry(setHue);
	curry(setLightness);
	curry(setSaturation);
	curry(shade);
	curry(tint);
	curriedTransparentize$1 = curry(transparentize);
}));
//#endregion
//#region ../../node_modules/memoizerific/memoizerific.js
var require_memoizerific = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	(function(f) {
		if (typeof exports === "object" && typeof module !== "undefined") module.exports = f();
		else if (typeof define === "function" && define.amd) define([], f);
		else {
			var g;
			if (typeof window !== "undefined") g = window;
			else if (typeof global !== "undefined") g = global;
			else if (typeof self !== "undefined") g = self;
			else g = this;
			g.memoizerific = f();
		}
	})(function() {
		return (function e(t, n, r) {
			function s(o, u) {
				if (!n[o]) {
					if (!t[o]) {
						var a = typeof __require == "function" && __require;
						if (!u && a) return a(o, !0);
						if (i) return i(o, !0);
						var f = /* @__PURE__ */ new Error("Cannot find module '" + o + "'");
						throw f.code = "MODULE_NOT_FOUND", f;
					}
					var l = n[o] = { exports: {} };
					t[o][0].call(l.exports, function(e) {
						var n = t[o][1][e];
						return s(n ? n : e);
					}, l, l.exports, e, t, n, r);
				}
				return n[o].exports;
			}
			var i = typeof __require == "function" && __require;
			for (var o = 0; o < r.length; o++) s(r[o]);
			return s;
		})({
			1: [function(_dereq_, module$1, exports$1) {
				module$1.exports = function(forceSimilar) {
					if (typeof Map !== "function" || forceSimilar) return new (_dereq_("./similar"))();
					else return /* @__PURE__ */ new Map();
				};
			}, { "./similar": 2 }],
			2: [function(_dereq_, module$2, exports$2) {
				function Similar() {
					this.list = [];
					this.lastItem = void 0;
					this.size = 0;
					return this;
				}
				Similar.prototype.get = function(key) {
					var index;
					if (this.lastItem && this.isEqual(this.lastItem.key, key)) return this.lastItem.val;
					index = this.indexOf(key);
					if (index >= 0) {
						this.lastItem = this.list[index];
						return this.list[index].val;
					}
				};
				Similar.prototype.set = function(key, val) {
					var index;
					if (this.lastItem && this.isEqual(this.lastItem.key, key)) {
						this.lastItem.val = val;
						return this;
					}
					index = this.indexOf(key);
					if (index >= 0) {
						this.lastItem = this.list[index];
						this.list[index].val = val;
						return this;
					}
					this.lastItem = {
						key,
						val
					};
					this.list.push(this.lastItem);
					this.size++;
					return this;
				};
				Similar.prototype.delete = function(key) {
					var index;
					if (this.lastItem && this.isEqual(this.lastItem.key, key)) this.lastItem = void 0;
					index = this.indexOf(key);
					if (index >= 0) {
						this.size--;
						return this.list.splice(index, 1)[0];
					}
				};
				Similar.prototype.has = function(key) {
					var index;
					if (this.lastItem && this.isEqual(this.lastItem.key, key)) return true;
					index = this.indexOf(key);
					if (index >= 0) {
						this.lastItem = this.list[index];
						return true;
					}
					return false;
				};
				Similar.prototype.forEach = function(callback, thisArg) {
					var i;
					for (i = 0; i < this.size; i++) callback.call(thisArg || this, this.list[i].val, this.list[i].key, this);
				};
				Similar.prototype.indexOf = function(key) {
					var i;
					for (i = 0; i < this.size; i++) if (this.isEqual(this.list[i].key, key)) return i;
					return -1;
				};
				Similar.prototype.isEqual = function(val1, val2) {
					return val1 === val2 || val1 !== val1 && val2 !== val2;
				};
				module$2.exports = Similar;
			}, {}],
			3: [function(_dereq_, module$3, exports$3) {
				var MapOrSimilar = _dereq_("map-or-similar");
				module$3.exports = function(limit) {
					var cache = new MapOrSimilar(false), lru = [];
					return function(fn) {
						var memoizerific = function() {
							var currentCache = cache, newMap, fnResult, argsLengthMinusOne = arguments.length - 1, lruPath = Array(argsLengthMinusOne + 1), isMemoized = true, i;
							if ((memoizerific.numArgs || memoizerific.numArgs === 0) && memoizerific.numArgs !== argsLengthMinusOne + 1) throw new Error("Memoizerific functions should always be called with the same number of arguments");
							for (i = 0; i < argsLengthMinusOne; i++) {
								lruPath[i] = {
									cacheItem: currentCache,
									arg: arguments[i]
								};
								if (currentCache.has(arguments[i])) {
									currentCache = currentCache.get(arguments[i]);
									continue;
								}
								isMemoized = false;
								newMap = new MapOrSimilar(false);
								currentCache.set(arguments[i], newMap);
								currentCache = newMap;
							}
							if (isMemoized) if (currentCache.has(arguments[argsLengthMinusOne])) fnResult = currentCache.get(arguments[argsLengthMinusOne]);
							else isMemoized = false;
							if (!isMemoized) {
								fnResult = fn.apply(null, arguments);
								currentCache.set(arguments[argsLengthMinusOne], fnResult);
							}
							if (limit > 0) {
								lruPath[argsLengthMinusOne] = {
									cacheItem: currentCache,
									arg: arguments[argsLengthMinusOne]
								};
								if (isMemoized) moveToMostRecentLru(lru, lruPath);
								else lru.push(lruPath);
								if (lru.length > limit) removeCachedResult(lru.shift());
							}
							memoizerific.wasMemoized = isMemoized;
							memoizerific.numArgs = argsLengthMinusOne + 1;
							return fnResult;
						};
						memoizerific.limit = limit;
						memoizerific.wasMemoized = false;
						memoizerific.cache = cache;
						memoizerific.lru = lru;
						return memoizerific;
					};
				};
				function moveToMostRecentLru(lru, lruPath) {
					var lruLen = lru.length, lruPathLen = lruPath.length, isMatch, i, ii;
					for (i = 0; i < lruLen; i++) {
						isMatch = true;
						for (ii = 0; ii < lruPathLen; ii++) if (!isEqual(lru[i][ii].arg, lruPath[ii].arg)) {
							isMatch = false;
							break;
						}
						if (isMatch) break;
					}
					lru.push(lru.splice(i, 1)[0]);
				}
				function removeCachedResult(removedLru) {
					var removedLruLen = removedLru.length, currentLru = removedLru[removedLruLen - 1], tmp, i;
					currentLru.cacheItem.delete(currentLru.arg);
					for (i = removedLruLen - 2; i >= 0; i--) {
						currentLru = removedLru[i];
						tmp = currentLru.cacheItem.get(currentLru.arg);
						if (!tmp || !tmp.size) currentLru.cacheItem.delete(currentLru.arg);
						else break;
					}
				}
				function isEqual(val1, val2) {
					return val1 === val2 || val1 !== val1 && val2 !== val2;
				}
			}, { "map-or-similar": 1 }]
		}, {}, [3])(3);
	});
}));
//#endregion
//#region ../../node_modules/qrcode.react/lib/esm/index.js
/**
* @license QR Code generator library (TypeScript)
* Copyright (c) Project Nayuki.
* SPDX-License-Identifier: MIT
*/
/**
* @license qrcode.react
* Copyright (c) Paul O'Shannessy
* SPDX-License-Identifier: ISC
*/
function generatePath(modules, margin = 0) {
	const ops = [];
	modules.forEach(function(row, y) {
		let start = null;
		row.forEach(function(cell, x) {
			if (!cell && start !== null) {
				ops.push(`M${start + margin} ${y + margin}h${x - start}v1H${start + margin}z`);
				start = null;
				return;
			}
			if (x === row.length - 1) {
				if (!cell) return;
				if (start === null) ops.push(`M${x + margin},${y + margin} h1v1H${x + margin}z`);
				else ops.push(`M${start + margin},${y + margin} h${x + 1 - start}v1H${start + margin}z`);
				return;
			}
			if (cell && start === null) start = x;
		});
	});
	return ops.join("");
}
function excavateModules(modules, excavation) {
	return modules.slice().map((row, y) => {
		if (y < excavation.y || y >= excavation.y + excavation.h) return row;
		return row.map((cell, x) => {
			if (x < excavation.x || x >= excavation.x + excavation.w) return cell;
			return false;
		});
	});
}
function getImageSettings(cells, size, margin, imageSettings) {
	if (imageSettings == null) return null;
	const numCells = cells.length + margin * 2;
	const defaultSize = Math.floor(size * DEFAULT_IMG_SCALE);
	const scale = numCells / size;
	const w = (imageSettings.width || defaultSize) * scale;
	const h = (imageSettings.height || defaultSize) * scale;
	const x = imageSettings.x == null ? cells.length / 2 - w / 2 : imageSettings.x * scale;
	const y = imageSettings.y == null ? cells.length / 2 - h / 2 : imageSettings.y * scale;
	const opacity = imageSettings.opacity == null ? 1 : imageSettings.opacity;
	let excavation = null;
	if (imageSettings.excavate) {
		let floorX = Math.floor(x);
		let floorY = Math.floor(y);
		excavation = {
			x: floorX,
			y: floorY,
			w: Math.ceil(w + x - floorX),
			h: Math.ceil(h + y - floorY)
		};
	}
	const crossOrigin = imageSettings.crossOrigin;
	return {
		x,
		y,
		h,
		w,
		excavation,
		opacity,
		crossOrigin
	};
}
function getMarginSize(includeMargin, marginSize) {
	if (marginSize != null) return Math.max(Math.floor(marginSize), 0);
	return includeMargin ? SPEC_MARGIN_SIZE : DEFAULT_MARGIN_SIZE;
}
function useQRCode({ value, level, minVersion, includeMargin, marginSize, imageSettings, size, boostLevel }) {
	let qrcode = _storybook_global_react_default.useMemo(() => {
		const segments = (Array.isArray(value) ? value : [value]).reduce((accum, v) => {
			accum.push(...qrcodegen_default.QrSegment.makeSegments(v));
			return accum;
		}, []);
		return qrcodegen_default.QrCode.encodeSegments(segments, ERROR_LEVEL_MAP[level], minVersion, void 0, void 0, boostLevel);
	}, [
		value,
		level,
		minVersion,
		boostLevel
	]);
	const { cells, margin, numCells, calculatedImageSettings } = _storybook_global_react_default.useMemo(() => {
		let cells2 = qrcode.getModules();
		const margin2 = getMarginSize(includeMargin, marginSize);
		return {
			cells: cells2,
			margin: margin2,
			numCells: cells2.length + margin2 * 2,
			calculatedImageSettings: getImageSettings(cells2, size, margin2, imageSettings)
		};
	}, [
		qrcode,
		size,
		imageSettings,
		includeMargin,
		marginSize
	]);
	return {
		qrcode,
		margin,
		cells,
		numCells,
		calculatedImageSettings
	};
}
var __defProp, __getOwnPropSymbols, __hasOwnProp, __propIsEnum, __defNormalProp, __spreadValues, __objRest, qrcodegen, qrcodegen_default, ERROR_LEVEL_MAP, DEFAULT_SIZE, DEFAULT_LEVEL, DEFAULT_BGCOLOR, DEFAULT_FGCOLOR, DEFAULT_INCLUDEMARGIN, DEFAULT_MINVERSION, SPEC_MARGIN_SIZE, DEFAULT_MARGIN_SIZE, DEFAULT_IMG_SCALE, SUPPORTS_PATH2D, QRCodeCanvas, QRCodeSVG;
var init_esm$1 = __esmMin((() => {
	init__storybook_global_react();
	__defProp = Object.defineProperty;
	__getOwnPropSymbols = Object.getOwnPropertySymbols;
	__hasOwnProp = Object.prototype.hasOwnProperty;
	__propIsEnum = Object.prototype.propertyIsEnumerable;
	__defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, {
		enumerable: true,
		configurable: true,
		writable: true,
		value
	}) : obj[key] = value;
	__spreadValues = (a, b) => {
		for (var prop in b || (b = {})) if (__hasOwnProp.call(b, prop)) __defNormalProp(a, prop, b[prop]);
		if (__getOwnPropSymbols) {
			for (var prop of __getOwnPropSymbols(b)) if (__propIsEnum.call(b, prop)) __defNormalProp(a, prop, b[prop]);
		}
		return a;
	};
	__objRest = (source, exclude) => {
		var target = {};
		for (var prop in source) if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0) target[prop] = source[prop];
		if (source != null && __getOwnPropSymbols) {
			for (var prop of __getOwnPropSymbols(source)) if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop)) target[prop] = source[prop];
		}
		return target;
	};
	((qrcodegen2) => {
		const _QrCode = class _QrCode {
			constructor(version, errorCorrectionLevel, dataCodewords, msk) {
				this.version = version;
				this.errorCorrectionLevel = errorCorrectionLevel;
				this.modules = [];
				this.isFunction = [];
				if (version < _QrCode.MIN_VERSION || version > _QrCode.MAX_VERSION) throw new RangeError("Version value out of range");
				if (msk < -1 || msk > 7) throw new RangeError("Mask value out of range");
				this.size = version * 4 + 17;
				let row = [];
				for (let i = 0; i < this.size; i++) row.push(false);
				for (let i = 0; i < this.size; i++) {
					this.modules.push(row.slice());
					this.isFunction.push(row.slice());
				}
				this.drawFunctionPatterns();
				const allCodewords = this.addEccAndInterleave(dataCodewords);
				this.drawCodewords(allCodewords);
				if (msk == -1) {
					let minPenalty = 1e9;
					for (let i = 0; i < 8; i++) {
						this.applyMask(i);
						this.drawFormatBits(i);
						const penalty = this.getPenaltyScore();
						if (penalty < minPenalty) {
							msk = i;
							minPenalty = penalty;
						}
						this.applyMask(i);
					}
				}
				assert(0 <= msk && msk <= 7);
				this.mask = msk;
				this.applyMask(msk);
				this.drawFormatBits(msk);
				this.isFunction = [];
			}
			static encodeText(text, ecl) {
				const segs = qrcodegen2.QrSegment.makeSegments(text);
				return _QrCode.encodeSegments(segs, ecl);
			}
			static encodeBinary(data, ecl) {
				const seg = qrcodegen2.QrSegment.makeBytes(data);
				return _QrCode.encodeSegments([seg], ecl);
			}
			static encodeSegments(segs, ecl, minVersion = 1, maxVersion = 40, mask = -1, boostEcl = true) {
				if (!(_QrCode.MIN_VERSION <= minVersion && minVersion <= maxVersion && maxVersion <= _QrCode.MAX_VERSION) || mask < -1 || mask > 7) throw new RangeError("Invalid value");
				let version;
				let dataUsedBits;
				for (version = minVersion;; version++) {
					const dataCapacityBits2 = _QrCode.getNumDataCodewords(version, ecl) * 8;
					const usedBits = QrSegment.getTotalBits(segs, version);
					if (usedBits <= dataCapacityBits2) {
						dataUsedBits = usedBits;
						break;
					}
					if (version >= maxVersion) throw new RangeError("Data too long");
				}
				for (const newEcl of [
					_QrCode.Ecc.MEDIUM,
					_QrCode.Ecc.QUARTILE,
					_QrCode.Ecc.HIGH
				]) if (boostEcl && dataUsedBits <= _QrCode.getNumDataCodewords(version, newEcl) * 8) ecl = newEcl;
				let bb = [];
				for (const seg of segs) {
					appendBits(seg.mode.modeBits, 4, bb);
					appendBits(seg.numChars, seg.mode.numCharCountBits(version), bb);
					for (const b of seg.getData()) bb.push(b);
				}
				assert(bb.length == dataUsedBits);
				const dataCapacityBits = _QrCode.getNumDataCodewords(version, ecl) * 8;
				assert(bb.length <= dataCapacityBits);
				appendBits(0, Math.min(4, dataCapacityBits - bb.length), bb);
				appendBits(0, (8 - bb.length % 8) % 8, bb);
				assert(bb.length % 8 == 0);
				for (let padByte = 236; bb.length < dataCapacityBits; padByte ^= 253) appendBits(padByte, 8, bb);
				let dataCodewords = [];
				while (dataCodewords.length * 8 < bb.length) dataCodewords.push(0);
				bb.forEach((b, i) => dataCodewords[i >>> 3] |= b << 7 - (i & 7));
				return new _QrCode(version, ecl, dataCodewords, mask);
			}
			getModule(x, y) {
				return 0 <= x && x < this.size && 0 <= y && y < this.size && this.modules[y][x];
			}
			getModules() {
				return this.modules;
			}
			drawFunctionPatterns() {
				for (let i = 0; i < this.size; i++) {
					this.setFunctionModule(6, i, i % 2 == 0);
					this.setFunctionModule(i, 6, i % 2 == 0);
				}
				this.drawFinderPattern(3, 3);
				this.drawFinderPattern(this.size - 4, 3);
				this.drawFinderPattern(3, this.size - 4);
				const alignPatPos = this.getAlignmentPatternPositions();
				const numAlign = alignPatPos.length;
				for (let i = 0; i < numAlign; i++) for (let j = 0; j < numAlign; j++) if (!(i == 0 && j == 0 || i == 0 && j == numAlign - 1 || i == numAlign - 1 && j == 0)) this.drawAlignmentPattern(alignPatPos[i], alignPatPos[j]);
				this.drawFormatBits(0);
				this.drawVersion();
			}
			drawFormatBits(mask) {
				const data = this.errorCorrectionLevel.formatBits << 3 | mask;
				let rem = data;
				for (let i = 0; i < 10; i++) rem = rem << 1 ^ (rem >>> 9) * 1335;
				const bits = (data << 10 | rem) ^ 21522;
				assert(bits >>> 15 == 0);
				for (let i = 0; i <= 5; i++) this.setFunctionModule(8, i, getBit(bits, i));
				this.setFunctionModule(8, 7, getBit(bits, 6));
				this.setFunctionModule(8, 8, getBit(bits, 7));
				this.setFunctionModule(7, 8, getBit(bits, 8));
				for (let i = 9; i < 15; i++) this.setFunctionModule(14 - i, 8, getBit(bits, i));
				for (let i = 0; i < 8; i++) this.setFunctionModule(this.size - 1 - i, 8, getBit(bits, i));
				for (let i = 8; i < 15; i++) this.setFunctionModule(8, this.size - 15 + i, getBit(bits, i));
				this.setFunctionModule(8, this.size - 8, true);
			}
			drawVersion() {
				if (this.version < 7) return;
				let rem = this.version;
				for (let i = 0; i < 12; i++) rem = rem << 1 ^ (rem >>> 11) * 7973;
				const bits = this.version << 12 | rem;
				assert(bits >>> 18 == 0);
				for (let i = 0; i < 18; i++) {
					const color = getBit(bits, i);
					const a = this.size - 11 + i % 3;
					const b = Math.floor(i / 3);
					this.setFunctionModule(a, b, color);
					this.setFunctionModule(b, a, color);
				}
			}
			drawFinderPattern(x, y) {
				for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
					const dist = Math.max(Math.abs(dx), Math.abs(dy));
					const xx = x + dx;
					const yy = y + dy;
					if (0 <= xx && xx < this.size && 0 <= yy && yy < this.size) this.setFunctionModule(xx, yy, dist != 2 && dist != 4);
				}
			}
			drawAlignmentPattern(x, y) {
				for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) this.setFunctionModule(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) != 1);
			}
			setFunctionModule(x, y, isDark) {
				this.modules[y][x] = isDark;
				this.isFunction[y][x] = true;
			}
			addEccAndInterleave(data) {
				const ver = this.version;
				const ecl = this.errorCorrectionLevel;
				if (data.length != _QrCode.getNumDataCodewords(ver, ecl)) throw new RangeError("Invalid argument");
				const numBlocks = _QrCode.NUM_ERROR_CORRECTION_BLOCKS[ecl.ordinal][ver];
				const blockEccLen = _QrCode.ECC_CODEWORDS_PER_BLOCK[ecl.ordinal][ver];
				const rawCodewords = Math.floor(_QrCode.getNumRawDataModules(ver) / 8);
				const numShortBlocks = numBlocks - rawCodewords % numBlocks;
				const shortBlockLen = Math.floor(rawCodewords / numBlocks);
				let blocks = [];
				const rsDiv = _QrCode.reedSolomonComputeDivisor(blockEccLen);
				for (let i = 0, k = 0; i < numBlocks; i++) {
					let dat = data.slice(k, k + shortBlockLen - blockEccLen + (i < numShortBlocks ? 0 : 1));
					k += dat.length;
					const ecc = _QrCode.reedSolomonComputeRemainder(dat, rsDiv);
					if (i < numShortBlocks) dat.push(0);
					blocks.push(dat.concat(ecc));
				}
				let result = [];
				for (let i = 0; i < blocks[0].length; i++) blocks.forEach((block, j) => {
					if (i != shortBlockLen - blockEccLen || j >= numShortBlocks) result.push(block[i]);
				});
				assert(result.length == rawCodewords);
				return result;
			}
			drawCodewords(data) {
				if (data.length != Math.floor(_QrCode.getNumRawDataModules(this.version) / 8)) throw new RangeError("Invalid argument");
				let i = 0;
				for (let right = this.size - 1; right >= 1; right -= 2) {
					if (right == 6) right = 5;
					for (let vert = 0; vert < this.size; vert++) for (let j = 0; j < 2; j++) {
						const x = right - j;
						const y = (right + 1 & 2) == 0 ? this.size - 1 - vert : vert;
						if (!this.isFunction[y][x] && i < data.length * 8) {
							this.modules[y][x] = getBit(data[i >>> 3], 7 - (i & 7));
							i++;
						}
					}
				}
				assert(i == data.length * 8);
			}
			applyMask(mask) {
				if (mask < 0 || mask > 7) throw new RangeError("Mask value out of range");
				for (let y = 0; y < this.size; y++) for (let x = 0; x < this.size; x++) {
					let invert;
					switch (mask) {
						case 0:
							invert = (x + y) % 2 == 0;
							break;
						case 1:
							invert = y % 2 == 0;
							break;
						case 2:
							invert = x % 3 == 0;
							break;
						case 3:
							invert = (x + y) % 3 == 0;
							break;
						case 4:
							invert = (Math.floor(x / 3) + Math.floor(y / 2)) % 2 == 0;
							break;
						case 5:
							invert = x * y % 2 + x * y % 3 == 0;
							break;
						case 6:
							invert = (x * y % 2 + x * y % 3) % 2 == 0;
							break;
						case 7:
							invert = ((x + y) % 2 + x * y % 3) % 2 == 0;
							break;
						default: throw new Error("Unreachable");
					}
					if (!this.isFunction[y][x] && invert) this.modules[y][x] = !this.modules[y][x];
				}
			}
			getPenaltyScore() {
				let result = 0;
				for (let y = 0; y < this.size; y++) {
					let runColor = false;
					let runX = 0;
					let runHistory = [
						0,
						0,
						0,
						0,
						0,
						0,
						0
					];
					for (let x = 0; x < this.size; x++) if (this.modules[y][x] == runColor) {
						runX++;
						if (runX == 5) result += _QrCode.PENALTY_N1;
						else if (runX > 5) result++;
					} else {
						this.finderPenaltyAddHistory(runX, runHistory);
						if (!runColor) result += this.finderPenaltyCountPatterns(runHistory) * _QrCode.PENALTY_N3;
						runColor = this.modules[y][x];
						runX = 1;
					}
					result += this.finderPenaltyTerminateAndCount(runColor, runX, runHistory) * _QrCode.PENALTY_N3;
				}
				for (let x = 0; x < this.size; x++) {
					let runColor = false;
					let runY = 0;
					let runHistory = [
						0,
						0,
						0,
						0,
						0,
						0,
						0
					];
					for (let y = 0; y < this.size; y++) if (this.modules[y][x] == runColor) {
						runY++;
						if (runY == 5) result += _QrCode.PENALTY_N1;
						else if (runY > 5) result++;
					} else {
						this.finderPenaltyAddHistory(runY, runHistory);
						if (!runColor) result += this.finderPenaltyCountPatterns(runHistory) * _QrCode.PENALTY_N3;
						runColor = this.modules[y][x];
						runY = 1;
					}
					result += this.finderPenaltyTerminateAndCount(runColor, runY, runHistory) * _QrCode.PENALTY_N3;
				}
				for (let y = 0; y < this.size - 1; y++) for (let x = 0; x < this.size - 1; x++) {
					const color = this.modules[y][x];
					if (color == this.modules[y][x + 1] && color == this.modules[y + 1][x] && color == this.modules[y + 1][x + 1]) result += _QrCode.PENALTY_N2;
				}
				let dark = 0;
				for (const row of this.modules) dark = row.reduce((sum, color) => sum + (color ? 1 : 0), dark);
				const total = this.size * this.size;
				const k = Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1;
				assert(0 <= k && k <= 9);
				result += k * _QrCode.PENALTY_N4;
				assert(0 <= result && result <= 2568888);
				return result;
			}
			getAlignmentPatternPositions() {
				if (this.version == 1) return [];
				else {
					const numAlign = Math.floor(this.version / 7) + 2;
					const step = this.version == 32 ? 26 : Math.ceil((this.version * 4 + 4) / (numAlign * 2 - 2)) * 2;
					let result = [6];
					for (let pos = this.size - 7; result.length < numAlign; pos -= step) result.splice(1, 0, pos);
					return result;
				}
			}
			static getNumRawDataModules(ver) {
				if (ver < _QrCode.MIN_VERSION || ver > _QrCode.MAX_VERSION) throw new RangeError("Version number out of range");
				let result = (16 * ver + 128) * ver + 64;
				if (ver >= 2) {
					const numAlign = Math.floor(ver / 7) + 2;
					result -= (25 * numAlign - 10) * numAlign - 55;
					if (ver >= 7) result -= 36;
				}
				assert(208 <= result && result <= 29648);
				return result;
			}
			static getNumDataCodewords(ver, ecl) {
				return Math.floor(_QrCode.getNumRawDataModules(ver) / 8) - _QrCode.ECC_CODEWORDS_PER_BLOCK[ecl.ordinal][ver] * _QrCode.NUM_ERROR_CORRECTION_BLOCKS[ecl.ordinal][ver];
			}
			static reedSolomonComputeDivisor(degree) {
				if (degree < 1 || degree > 255) throw new RangeError("Degree out of range");
				let result = [];
				for (let i = 0; i < degree - 1; i++) result.push(0);
				result.push(1);
				let root = 1;
				for (let i = 0; i < degree; i++) {
					for (let j = 0; j < result.length; j++) {
						result[j] = _QrCode.reedSolomonMultiply(result[j], root);
						if (j + 1 < result.length) result[j] ^= result[j + 1];
					}
					root = _QrCode.reedSolomonMultiply(root, 2);
				}
				return result;
			}
			static reedSolomonComputeRemainder(data, divisor) {
				let result = divisor.map((_) => 0);
				for (const b of data) {
					const factor = b ^ result.shift();
					result.push(0);
					divisor.forEach((coef, i) => result[i] ^= _QrCode.reedSolomonMultiply(coef, factor));
				}
				return result;
			}
			static reedSolomonMultiply(x, y) {
				if (x >>> 8 != 0 || y >>> 8 != 0) throw new RangeError("Byte out of range");
				let z = 0;
				for (let i = 7; i >= 0; i--) {
					z = z << 1 ^ (z >>> 7) * 285;
					z ^= (y >>> i & 1) * x;
				}
				assert(z >>> 8 == 0);
				return z;
			}
			finderPenaltyCountPatterns(runHistory) {
				const n = runHistory[1];
				assert(n <= this.size * 3);
				const core = n > 0 && runHistory[2] == n && runHistory[3] == n * 3 && runHistory[4] == n && runHistory[5] == n;
				return (core && runHistory[0] >= n * 4 && runHistory[6] >= n ? 1 : 0) + (core && runHistory[6] >= n * 4 && runHistory[0] >= n ? 1 : 0);
			}
			finderPenaltyTerminateAndCount(currentRunColor, currentRunLength, runHistory) {
				if (currentRunColor) {
					this.finderPenaltyAddHistory(currentRunLength, runHistory);
					currentRunLength = 0;
				}
				currentRunLength += this.size;
				this.finderPenaltyAddHistory(currentRunLength, runHistory);
				return this.finderPenaltyCountPatterns(runHistory);
			}
			finderPenaltyAddHistory(currentRunLength, runHistory) {
				if (runHistory[0] == 0) currentRunLength += this.size;
				runHistory.pop();
				runHistory.unshift(currentRunLength);
			}
		};
		_QrCode.MIN_VERSION = 1;
		_QrCode.MAX_VERSION = 40;
		_QrCode.PENALTY_N1 = 3;
		_QrCode.PENALTY_N2 = 3;
		_QrCode.PENALTY_N3 = 40;
		_QrCode.PENALTY_N4 = 10;
		_QrCode.ECC_CODEWORDS_PER_BLOCK = [
			[
				-1,
				7,
				10,
				15,
				20,
				26,
				18,
				20,
				24,
				30,
				18,
				20,
				24,
				26,
				30,
				22,
				24,
				28,
				30,
				28,
				28,
				28,
				28,
				30,
				30,
				26,
				28,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30
			],
			[
				-1,
				10,
				16,
				26,
				18,
				24,
				16,
				18,
				22,
				22,
				26,
				30,
				22,
				22,
				24,
				24,
				28,
				28,
				26,
				26,
				26,
				26,
				28,
				28,
				28,
				28,
				28,
				28,
				28,
				28,
				28,
				28,
				28,
				28,
				28,
				28,
				28,
				28,
				28,
				28,
				28
			],
			[
				-1,
				13,
				22,
				18,
				26,
				18,
				24,
				18,
				22,
				20,
				24,
				28,
				26,
				24,
				20,
				30,
				24,
				28,
				28,
				26,
				30,
				28,
				30,
				30,
				30,
				30,
				28,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30
			],
			[
				-1,
				17,
				28,
				22,
				16,
				22,
				28,
				26,
				26,
				24,
				28,
				24,
				28,
				22,
				24,
				24,
				30,
				28,
				28,
				26,
				28,
				30,
				24,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30,
				30
			]
		];
		_QrCode.NUM_ERROR_CORRECTION_BLOCKS = [
			[
				-1,
				1,
				1,
				1,
				1,
				1,
				2,
				2,
				2,
				2,
				4,
				4,
				4,
				4,
				4,
				6,
				6,
				6,
				6,
				7,
				8,
				8,
				9,
				9,
				10,
				12,
				12,
				12,
				13,
				14,
				15,
				16,
				17,
				18,
				19,
				19,
				20,
				21,
				22,
				24,
				25
			],
			[
				-1,
				1,
				1,
				1,
				2,
				2,
				4,
				4,
				4,
				5,
				5,
				5,
				8,
				9,
				9,
				10,
				10,
				11,
				13,
				14,
				16,
				17,
				17,
				18,
				20,
				21,
				23,
				25,
				26,
				28,
				29,
				31,
				33,
				35,
				37,
				38,
				40,
				43,
				45,
				47,
				49
			],
			[
				-1,
				1,
				1,
				2,
				2,
				4,
				4,
				6,
				6,
				8,
				8,
				8,
				10,
				12,
				16,
				12,
				17,
				16,
				18,
				21,
				20,
				23,
				23,
				25,
				27,
				29,
				34,
				34,
				35,
				38,
				40,
				43,
				45,
				48,
				51,
				53,
				56,
				59,
				62,
				65,
				68
			],
			[
				-1,
				1,
				1,
				2,
				4,
				4,
				4,
				5,
				6,
				8,
				8,
				11,
				11,
				16,
				16,
				18,
				16,
				19,
				21,
				25,
				25,
				25,
				34,
				30,
				32,
				35,
				37,
				40,
				42,
				45,
				48,
				51,
				54,
				57,
				60,
				63,
				66,
				70,
				74,
				77,
				81
			]
		];
		qrcodegen2.QrCode = _QrCode;
		function appendBits(val, len, bb) {
			if (len < 0 || len > 31 || val >>> len != 0) throw new RangeError("Value out of range");
			for (let i = len - 1; i >= 0; i--) bb.push(val >>> i & 1);
		}
		function getBit(x, i) {
			return (x >>> i & 1) != 0;
		}
		function assert(cond) {
			if (!cond) throw new Error("Assertion error");
		}
		const _QrSegment = class _QrSegment {
			constructor(mode, numChars, bitData) {
				this.mode = mode;
				this.numChars = numChars;
				this.bitData = bitData;
				if (numChars < 0) throw new RangeError("Invalid argument");
				this.bitData = bitData.slice();
			}
			static makeBytes(data) {
				let bb = [];
				for (const b of data) appendBits(b, 8, bb);
				return new _QrSegment(_QrSegment.Mode.BYTE, data.length, bb);
			}
			static makeNumeric(digits) {
				if (!_QrSegment.isNumeric(digits)) throw new RangeError("String contains non-numeric characters");
				let bb = [];
				for (let i = 0; i < digits.length;) {
					const n = Math.min(digits.length - i, 3);
					appendBits(parseInt(digits.substring(i, i + n), 10), n * 3 + 1, bb);
					i += n;
				}
				return new _QrSegment(_QrSegment.Mode.NUMERIC, digits.length, bb);
			}
			static makeAlphanumeric(text) {
				if (!_QrSegment.isAlphanumeric(text)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
				let bb = [];
				let i;
				for (i = 0; i + 2 <= text.length; i += 2) {
					let temp = _QrSegment.ALPHANUMERIC_CHARSET.indexOf(text.charAt(i)) * 45;
					temp += _QrSegment.ALPHANUMERIC_CHARSET.indexOf(text.charAt(i + 1));
					appendBits(temp, 11, bb);
				}
				if (i < text.length) appendBits(_QrSegment.ALPHANUMERIC_CHARSET.indexOf(text.charAt(i)), 6, bb);
				return new _QrSegment(_QrSegment.Mode.ALPHANUMERIC, text.length, bb);
			}
			static makeSegments(text) {
				if (text == "") return [];
				else if (_QrSegment.isNumeric(text)) return [_QrSegment.makeNumeric(text)];
				else if (_QrSegment.isAlphanumeric(text)) return [_QrSegment.makeAlphanumeric(text)];
				else return [_QrSegment.makeBytes(_QrSegment.toUtf8ByteArray(text))];
			}
			static makeEci(assignVal) {
				let bb = [];
				if (assignVal < 0) throw new RangeError("ECI assignment value out of range");
				else if (assignVal < 128) appendBits(assignVal, 8, bb);
				else if (assignVal < 16384) {
					appendBits(2, 2, bb);
					appendBits(assignVal, 14, bb);
				} else if (assignVal < 1e6) {
					appendBits(6, 3, bb);
					appendBits(assignVal, 21, bb);
				} else throw new RangeError("ECI assignment value out of range");
				return new _QrSegment(_QrSegment.Mode.ECI, 0, bb);
			}
			static isNumeric(text) {
				return _QrSegment.NUMERIC_REGEX.test(text);
			}
			static isAlphanumeric(text) {
				return _QrSegment.ALPHANUMERIC_REGEX.test(text);
			}
			getData() {
				return this.bitData.slice();
			}
			static getTotalBits(segs, version) {
				let result = 0;
				for (const seg of segs) {
					const ccbits = seg.mode.numCharCountBits(version);
					if (seg.numChars >= 1 << ccbits) return Infinity;
					result += 4 + ccbits + seg.bitData.length;
				}
				return result;
			}
			static toUtf8ByteArray(str) {
				str = encodeURI(str);
				let result = [];
				for (let i = 0; i < str.length; i++) if (str.charAt(i) != "%") result.push(str.charCodeAt(i));
				else {
					result.push(parseInt(str.substring(i + 1, i + 3), 16));
					i += 2;
				}
				return result;
			}
		};
		_QrSegment.NUMERIC_REGEX = /^[0-9]*$/;
		_QrSegment.ALPHANUMERIC_REGEX = /^[A-Z0-9 $%*+.\/:-]*$/;
		_QrSegment.ALPHANUMERIC_CHARSET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";
		let QrSegment = _QrSegment;
		qrcodegen2.QrSegment = _QrSegment;
	})(qrcodegen || (qrcodegen = {}));
	((qrcodegen2) => {
		((QrCode2) => {
			const _Ecc = class _Ecc {
				constructor(ordinal, formatBits) {
					this.ordinal = ordinal;
					this.formatBits = formatBits;
				}
			};
			_Ecc.LOW = new _Ecc(0, 1);
			_Ecc.MEDIUM = new _Ecc(1, 0);
			_Ecc.QUARTILE = new _Ecc(2, 3);
			_Ecc.HIGH = new _Ecc(3, 2);
			QrCode2.Ecc = _Ecc;
		})(qrcodegen2.QrCode || (qrcodegen2.QrCode = {}));
	})(qrcodegen || (qrcodegen = {}));
	((qrcodegen2) => {
		((QrSegment2) => {
			const _Mode = class _Mode {
				constructor(modeBits, numBitsCharCount) {
					this.modeBits = modeBits;
					this.numBitsCharCount = numBitsCharCount;
				}
				numCharCountBits(ver) {
					return this.numBitsCharCount[Math.floor((ver + 7) / 17)];
				}
			};
			_Mode.NUMERIC = new _Mode(1, [
				10,
				12,
				14
			]);
			_Mode.ALPHANUMERIC = new _Mode(2, [
				9,
				11,
				13
			]);
			_Mode.BYTE = new _Mode(4, [
				8,
				16,
				16
			]);
			_Mode.KANJI = new _Mode(8, [
				8,
				10,
				12
			]);
			_Mode.ECI = new _Mode(7, [
				0,
				0,
				0
			]);
			QrSegment2.Mode = _Mode;
		})(qrcodegen2.QrSegment || (qrcodegen2.QrSegment = {}));
	})(qrcodegen || (qrcodegen = {}));
	qrcodegen_default = qrcodegen;
	ERROR_LEVEL_MAP = {
		L: qrcodegen_default.QrCode.Ecc.LOW,
		M: qrcodegen_default.QrCode.Ecc.MEDIUM,
		Q: qrcodegen_default.QrCode.Ecc.QUARTILE,
		H: qrcodegen_default.QrCode.Ecc.HIGH
	};
	DEFAULT_SIZE = 128;
	DEFAULT_LEVEL = "L";
	DEFAULT_BGCOLOR = "#FFFFFF";
	DEFAULT_FGCOLOR = "#000000";
	DEFAULT_INCLUDEMARGIN = false;
	DEFAULT_MINVERSION = 1;
	SPEC_MARGIN_SIZE = 4;
	DEFAULT_MARGIN_SIZE = 0;
	DEFAULT_IMG_SCALE = .1;
	SUPPORTS_PATH2D = function() {
		try {
			new Path2D().addPath(new Path2D());
		} catch (e) {
			return false;
		}
		return true;
	}();
	QRCodeCanvas = _storybook_global_react_default.forwardRef(function QRCodeCanvas2(props, forwardedRef) {
		const _a = props, { value, size = DEFAULT_SIZE, level = DEFAULT_LEVEL, bgColor = DEFAULT_BGCOLOR, fgColor = DEFAULT_FGCOLOR, includeMargin = DEFAULT_INCLUDEMARGIN, minVersion = DEFAULT_MINVERSION, boostLevel, marginSize, imageSettings } = _a;
		const _b = __objRest(_a, [
			"value",
			"size",
			"level",
			"bgColor",
			"fgColor",
			"includeMargin",
			"minVersion",
			"boostLevel",
			"marginSize",
			"imageSettings"
		]), { style } = _b, otherProps = __objRest(_b, ["style"]);
		const imgSrc = imageSettings == null ? void 0 : imageSettings.src;
		const _canvas = _storybook_global_react_default.useRef(null);
		const _image = _storybook_global_react_default.useRef(null);
		const setCanvasRef = _storybook_global_react_default.useCallback((node) => {
			_canvas.current = node;
			if (typeof forwardedRef === "function") forwardedRef(node);
			else if (forwardedRef) forwardedRef.current = node;
		}, [forwardedRef]);
		const [isImgLoaded, setIsImageLoaded] = _storybook_global_react_default.useState(false);
		const { margin, cells, numCells, calculatedImageSettings } = useQRCode({
			value,
			level,
			minVersion,
			boostLevel,
			includeMargin,
			marginSize,
			imageSettings,
			size
		});
		_storybook_global_react_default.useEffect(() => {
			if (_canvas.current != null) {
				const canvas = _canvas.current;
				const ctx = canvas.getContext("2d");
				if (!ctx) return;
				let cellsToDraw = cells;
				const image = _image.current;
				const haveImageToRender = calculatedImageSettings != null && image !== null && image.complete && image.naturalHeight !== 0 && image.naturalWidth !== 0;
				if (haveImageToRender) {
					if (calculatedImageSettings.excavation != null) cellsToDraw = excavateModules(cells, calculatedImageSettings.excavation);
				}
				const pixelRatio = window.devicePixelRatio || 1;
				canvas.height = canvas.width = size * pixelRatio;
				const scale = size / numCells * pixelRatio;
				ctx.scale(scale, scale);
				ctx.fillStyle = bgColor;
				ctx.fillRect(0, 0, numCells, numCells);
				ctx.fillStyle = fgColor;
				if (SUPPORTS_PATH2D) ctx.fill(new Path2D(generatePath(cellsToDraw, margin)));
				else cells.forEach(function(row, rdx) {
					row.forEach(function(cell, cdx) {
						if (cell) ctx.fillRect(cdx + margin, rdx + margin, 1, 1);
					});
				});
				if (calculatedImageSettings) ctx.globalAlpha = calculatedImageSettings.opacity;
				if (haveImageToRender) ctx.drawImage(image, calculatedImageSettings.x + margin, calculatedImageSettings.y + margin, calculatedImageSettings.w, calculatedImageSettings.h);
			}
		});
		_storybook_global_react_default.useEffect(() => {
			setIsImageLoaded(false);
		}, [imgSrc]);
		const canvasStyle = __spreadValues({
			height: size,
			width: size
		}, style);
		let img = null;
		if (imgSrc != null) img = /* @__PURE__ */ _storybook_global_react_default.createElement("img", {
			src: imgSrc,
			key: imgSrc,
			style: { display: "none" },
			onLoad: () => {
				setIsImageLoaded(true);
			},
			ref: _image,
			crossOrigin: calculatedImageSettings == null ? void 0 : calculatedImageSettings.crossOrigin
		});
		return /* @__PURE__ */ _storybook_global_react_default.createElement(_storybook_global_react_default.Fragment, null, /* @__PURE__ */ _storybook_global_react_default.createElement("canvas", __spreadValues({
			style: canvasStyle,
			height: size,
			width: size,
			ref: setCanvasRef,
			role: "img"
		}, otherProps)), img);
	});
	QRCodeCanvas.displayName = "QRCodeCanvas";
	QRCodeSVG = _storybook_global_react_default.forwardRef(function QRCodeSVG2(props, forwardedRef) {
		const _a = props, { value, size = DEFAULT_SIZE, level = DEFAULT_LEVEL, bgColor = DEFAULT_BGCOLOR, fgColor = DEFAULT_FGCOLOR, includeMargin = DEFAULT_INCLUDEMARGIN, minVersion = DEFAULT_MINVERSION, boostLevel, title, marginSize, imageSettings } = _a, otherProps = __objRest(_a, [
			"value",
			"size",
			"level",
			"bgColor",
			"fgColor",
			"includeMargin",
			"minVersion",
			"boostLevel",
			"title",
			"marginSize",
			"imageSettings"
		]);
		const { margin, cells, numCells, calculatedImageSettings } = useQRCode({
			value,
			level,
			minVersion,
			boostLevel,
			includeMargin,
			marginSize,
			imageSettings,
			size
		});
		let cellsToDraw = cells;
		let image = null;
		if (imageSettings != null && calculatedImageSettings != null) {
			if (calculatedImageSettings.excavation != null) cellsToDraw = excavateModules(cells, calculatedImageSettings.excavation);
			image = /* @__PURE__ */ _storybook_global_react_default.createElement("image", {
				href: imageSettings.src,
				height: calculatedImageSettings.h,
				width: calculatedImageSettings.w,
				x: calculatedImageSettings.x + margin,
				y: calculatedImageSettings.y + margin,
				preserveAspectRatio: "none",
				opacity: calculatedImageSettings.opacity,
				crossOrigin: calculatedImageSettings.crossOrigin
			});
		}
		const fgPath = generatePath(cellsToDraw, margin);
		return /* @__PURE__ */ _storybook_global_react_default.createElement("svg", __spreadValues({
			height: size,
			width: size,
			viewBox: `0 0 ${numCells} ${numCells}`,
			ref: forwardedRef,
			role: "img"
		}, otherProps), !!title && /* @__PURE__ */ _storybook_global_react_default.createElement("title", null, title), /* @__PURE__ */ _storybook_global_react_default.createElement("path", {
			fill: bgColor,
			d: `M0,0 h${numCells}v${numCells}H0z`,
			shapeRendering: "crispEdges"
		}), /* @__PURE__ */ _storybook_global_react_default.createElement("path", {
			fill: fgColor,
			d: fgPath,
			shapeRendering: "crispEdges"
		}), image);
	});
	QRCodeSVG.displayName = "QRCodeSVG";
}));
//#endregion
//#region ../../node_modules/is-lite/dist/index.mjs
function getObjectType$1(value) {
	const objectTypeName = Object.prototype.toString.call(value).slice(8, -1);
	if (/HTML\w+Element/.test(objectTypeName)) return "HTMLElement";
	if (isObjectType$1(objectTypeName)) return objectTypeName;
}
function isObjectOfType$1(type) {
	return (value) => getObjectType$1(value) === type;
}
function isObjectType$1(name) {
	return objectTypes$1.includes(name);
}
function isOfType$1(type) {
	return (value) => typeof value === type;
}
function isPrimitiveType$1(name) {
	return primitiveTypes$1.includes(name);
}
function is$1(value) {
	if (value === null) return "null";
	switch (typeof value) {
		case "bigint": return "bigint";
		case "boolean": return "boolean";
		case "number": return "number";
		case "string": return "string";
		case "symbol": return "symbol";
		case "undefined": return "undefined";
		default:
	}
	if (is$1.array(value)) return "Array";
	if (is$1.plainFunction(value)) return "Function";
	const tagType = getObjectType$1(value);
	if (tagType) return tagType;
	return "Object";
}
var objectTypes$1, primitiveTypes$1, DOM_PROPERTIES_TO_CHECK$1, src_default;
var init_dist = __esmMin((() => {
	objectTypes$1 = [
		"Array",
		"ArrayBuffer",
		"AsyncFunction",
		"AsyncGenerator",
		"AsyncGeneratorFunction",
		"Date",
		"Error",
		"Function",
		"Generator",
		"GeneratorFunction",
		"HTMLElement",
		"Map",
		"Object",
		"Promise",
		"RegExp",
		"Set",
		"WeakMap",
		"WeakSet"
	];
	primitiveTypes$1 = [
		"bigint",
		"boolean",
		"null",
		"number",
		"string",
		"symbol",
		"undefined"
	];
	DOM_PROPERTIES_TO_CHECK$1 = [
		"innerHTML",
		"ownerDocument",
		"style",
		"attributes",
		"nodeValue"
	];
	is$1.array = Array.isArray;
	is$1.arrayOf = (target, predicate) => {
		if (!is$1.array(target) && !is$1.function(predicate)) return false;
		return target.every((d) => predicate(d));
	};
	is$1.asyncGeneratorFunction = (value) => getObjectType$1(value) === "AsyncGeneratorFunction";
	is$1.asyncFunction = isObjectOfType$1("AsyncFunction");
	is$1.bigint = isOfType$1("bigint");
	is$1.boolean = (value) => {
		return value === true || value === false;
	};
	is$1.date = isObjectOfType$1("Date");
	is$1.defined = (value) => !is$1.undefined(value);
	is$1.domElement = (value) => {
		return is$1.object(value) && !is$1.plainObject(value) && value.nodeType === 1 && is$1.string(value.nodeName) && DOM_PROPERTIES_TO_CHECK$1.every((property) => property in value);
	};
	is$1.empty = (value) => {
		return is$1.string(value) && value.length === 0 || is$1.array(value) && value.length === 0 || is$1.object(value) && !is$1.map(value) && !is$1.set(value) && Object.keys(value).length === 0 || is$1.set(value) && value.size === 0 || is$1.map(value) && value.size === 0;
	};
	is$1.error = isObjectOfType$1("Error");
	is$1.function = isOfType$1("function");
	is$1.generator = (value) => {
		return is$1.iterable(value) && is$1.function(value.next) && is$1.function(value.throw);
	};
	is$1.generatorFunction = isObjectOfType$1("GeneratorFunction");
	is$1.instanceOf = (instance, class_) => {
		if (!instance || !class_) return false;
		return Object.getPrototypeOf(instance) === class_.prototype;
	};
	is$1.iterable = (value) => {
		return !is$1.nullOrUndefined(value) && is$1.function(value[Symbol.iterator]);
	};
	is$1.map = isObjectOfType$1("Map");
	is$1.nan = (value) => {
		return Number.isNaN(value);
	};
	is$1.null = (value) => {
		return value === null;
	};
	is$1.nullOrUndefined = (value) => {
		return is$1.null(value) || is$1.undefined(value);
	};
	is$1.number = (value) => {
		return isOfType$1("number")(value) && !is$1.nan(value);
	};
	is$1.numericString = (value) => {
		return is$1.string(value) && value.length > 0 && !Number.isNaN(Number(value));
	};
	is$1.object = (value) => {
		return !is$1.nullOrUndefined(value) && (is$1.function(value) || typeof value === "object");
	};
	is$1.oneOf = (target, value) => {
		if (!is$1.array(target)) return false;
		return target.indexOf(value) > -1;
	};
	is$1.plainFunction = isObjectOfType$1("Function");
	is$1.plainObject = (value) => {
		if (getObjectType$1(value) !== "Object") return false;
		const prototype = Object.getPrototypeOf(value);
		return prototype === null || prototype === Object.getPrototypeOf({});
	};
	is$1.primitive = (value) => is$1.null(value) || isPrimitiveType$1(typeof value);
	is$1.promise = isObjectOfType$1("Promise");
	is$1.propertyOf = (target, key, predicate) => {
		if (!is$1.object(target) || !key) return false;
		const value = target[key];
		if (is$1.function(predicate)) return predicate(value);
		return is$1.defined(value);
	};
	is$1.regexp = isObjectOfType$1("RegExp");
	is$1.set = isObjectOfType$1("Set");
	is$1.string = isOfType$1("string");
	is$1.symbol = isOfType$1("symbol");
	is$1.undefined = isOfType$1("undefined");
	is$1.weakMap = isObjectOfType$1("WeakMap");
	is$1.weakSet = isObjectOfType$1("WeakSet");
	src_default = is$1;
}));
//#endregion
//#region ../../node_modules/popper.js/dist/esm/popper.js
/**!
* @fileOverview Kickass library to create and place poppers near their reference elements.
* @version 1.16.1
* @license
* Copyright (c) 2016 Federico Zivolo and contributors
*
* Permission is hereby granted, free of charge, to any person obtaining a copy
* of this software and associated documentation files (the "Software"), to deal
* in the Software without restriction, including without limitation the rights
* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
* copies of the Software, and to permit persons to whom the Software is
* furnished to do so, subject to the following conditions:
*
* The above copyright notice and this permission notice shall be included in all
* copies or substantial portions of the Software.
*
* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
* SOFTWARE.
*/
function microtaskDebounce(fn) {
	var called = false;
	return function() {
		if (called) return;
		called = true;
		window.Promise.resolve().then(function() {
			called = false;
			fn();
		});
	};
}
function taskDebounce(fn) {
	var scheduled = false;
	return function() {
		if (!scheduled) {
			scheduled = true;
			setTimeout(function() {
				scheduled = false;
				fn();
			}, timeoutDuration);
		}
	};
}
/**
* Check if the given variable is a function
* @method
* @memberof Popper.Utils
* @argument {Any} functionToCheck - variable to check
* @returns {Boolean} answer to: is a function?
*/
function isFunction(functionToCheck) {
	return functionToCheck && {}.toString.call(functionToCheck) === "[object Function]";
}
/**
* Get CSS computed property of the given element
* @method
* @memberof Popper.Utils
* @argument {Eement} element
* @argument {String} property
*/
function getStyleComputedProperty(element, property) {
	if (element.nodeType !== 1) return [];
	var css = element.ownerDocument.defaultView.getComputedStyle(element, null);
	return property ? css[property] : css;
}
/**
* Returns the parentNode or the host of the element
* @method
* @memberof Popper.Utils
* @argument {Element} element
* @returns {Element} parent
*/
function getParentNode(element) {
	if (element.nodeName === "HTML") return element;
	return element.parentNode || element.host;
}
/**
* Returns the scrolling parent of the given element
* @method
* @memberof Popper.Utils
* @argument {Element} element
* @returns {Element} scroll parent
*/
function getScrollParent(element) {
	if (!element) return document.body;
	switch (element.nodeName) {
		case "HTML":
		case "BODY": return element.ownerDocument.body;
		case "#document": return element.body;
	}
	var _getStyleComputedProp = getStyleComputedProperty(element), overflow = _getStyleComputedProp.overflow, overflowX = _getStyleComputedProp.overflowX, overflowY = _getStyleComputedProp.overflowY;
	if (/(auto|scroll|overlay)/.test(overflow + overflowY + overflowX)) return element;
	return getScrollParent(getParentNode(element));
}
/**
* Returns the reference node of the reference object, or the reference object itself.
* @method
* @memberof Popper.Utils
* @param {Element|Object} reference - the reference element (the popper will be relative to this)
* @returns {Element} parent
*/
function getReferenceNode(reference) {
	return reference && reference.referenceNode ? reference.referenceNode : reference;
}
/**
* Determines if the browser is Internet Explorer
* @method
* @memberof Popper.Utils
* @param {Number} version to check
* @returns {Boolean} isIE
*/
function isIE(version) {
	if (version === 11) return isIE11;
	if (version === 10) return isIE10;
	return isIE11 || isIE10;
}
/**
* Returns the offset parent of the given element
* @method
* @memberof Popper.Utils
* @argument {Element} element
* @returns {Element} offset parent
*/
function getOffsetParent(element) {
	if (!element) return document.documentElement;
	var noOffsetParent = isIE(10) ? document.body : null;
	var offsetParent = element.offsetParent || null;
	while (offsetParent === noOffsetParent && element.nextElementSibling) offsetParent = (element = element.nextElementSibling).offsetParent;
	var nodeName = offsetParent && offsetParent.nodeName;
	if (!nodeName || nodeName === "BODY" || nodeName === "HTML") return element ? element.ownerDocument.documentElement : document.documentElement;
	if ([
		"TH",
		"TD",
		"TABLE"
	].indexOf(offsetParent.nodeName) !== -1 && getStyleComputedProperty(offsetParent, "position") === "static") return getOffsetParent(offsetParent);
	return offsetParent;
}
function isOffsetContainer(element) {
	var nodeName = element.nodeName;
	if (nodeName === "BODY") return false;
	return nodeName === "HTML" || getOffsetParent(element.firstElementChild) === element;
}
/**
* Finds the root node (document, shadowDOM root) of the given element
* @method
* @memberof Popper.Utils
* @argument {Element} node
* @returns {Element} root node
*/
function getRoot(node) {
	if (node.parentNode !== null) return getRoot(node.parentNode);
	return node;
}
/**
* Finds the offset parent common to the two provided nodes
* @method
* @memberof Popper.Utils
* @argument {Element} element1
* @argument {Element} element2
* @returns {Element} common offset parent
*/
function findCommonOffsetParent(element1, element2) {
	if (!element1 || !element1.nodeType || !element2 || !element2.nodeType) return document.documentElement;
	var order = element1.compareDocumentPosition(element2) & Node.DOCUMENT_POSITION_FOLLOWING;
	var start = order ? element1 : element2;
	var end = order ? element2 : element1;
	var range = document.createRange();
	range.setStart(start, 0);
	range.setEnd(end, 0);
	var commonAncestorContainer = range.commonAncestorContainer;
	if (element1 !== commonAncestorContainer && element2 !== commonAncestorContainer || start.contains(end)) {
		if (isOffsetContainer(commonAncestorContainer)) return commonAncestorContainer;
		return getOffsetParent(commonAncestorContainer);
	}
	var element1root = getRoot(element1);
	if (element1root.host) return findCommonOffsetParent(element1root.host, element2);
	else return findCommonOffsetParent(element1, getRoot(element2).host);
}
/**
* Gets the scroll value of the given element in the given side (top and left)
* @method
* @memberof Popper.Utils
* @argument {Element} element
* @argument {String} side `top` or `left`
* @returns {number} amount of scrolled pixels
*/
function getScroll(element) {
	var upperSide = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "top") === "top" ? "scrollTop" : "scrollLeft";
	var nodeName = element.nodeName;
	if (nodeName === "BODY" || nodeName === "HTML") {
		var html = element.ownerDocument.documentElement;
		return (element.ownerDocument.scrollingElement || html)[upperSide];
	}
	return element[upperSide];
}
function includeScroll(rect, element) {
	var subtract = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
	var scrollTop = getScroll(element, "top");
	var scrollLeft = getScroll(element, "left");
	var modifier = subtract ? -1 : 1;
	rect.top += scrollTop * modifier;
	rect.bottom += scrollTop * modifier;
	rect.left += scrollLeft * modifier;
	rect.right += scrollLeft * modifier;
	return rect;
}
function getBordersSize(styles, axis) {
	var sideA = axis === "x" ? "Left" : "Top";
	var sideB = sideA === "Left" ? "Right" : "Bottom";
	return parseFloat(styles["border" + sideA + "Width"]) + parseFloat(styles["border" + sideB + "Width"]);
}
function getSize(axis, body, html, computedStyle) {
	return Math.max(body["offset" + axis], body["scroll" + axis], html["client" + axis], html["offset" + axis], html["scroll" + axis], isIE(10) ? parseInt(html["offset" + axis]) + parseInt(computedStyle["margin" + (axis === "Height" ? "Top" : "Left")]) + parseInt(computedStyle["margin" + (axis === "Height" ? "Bottom" : "Right")]) : 0);
}
function getWindowSizes(document) {
	var body = document.body;
	var html = document.documentElement;
	var computedStyle = isIE(10) && getComputedStyle(html);
	return {
		height: getSize("Height", body, html, computedStyle),
		width: getSize("Width", body, html, computedStyle)
	};
}
/**
* Given element offsets, generate an output similar to getBoundingClientRect
* @method
* @memberof Popper.Utils
* @argument {Object} offsets
* @returns {Object} ClientRect like output
*/
function getClientRect(offsets) {
	return _extends({}, offsets, {
		right: offsets.left + offsets.width,
		bottom: offsets.top + offsets.height
	});
}
/**
* Get bounding client rect of given element
* @method
* @memberof Popper.Utils
* @param {HTMLElement} element
* @return {Object} client rect
*/
function getBoundingClientRect(element) {
	var rect = {};
	try {
		if (isIE(10)) {
			rect = element.getBoundingClientRect();
			var scrollTop = getScroll(element, "top");
			var scrollLeft = getScroll(element, "left");
			rect.top += scrollTop;
			rect.left += scrollLeft;
			rect.bottom += scrollTop;
			rect.right += scrollLeft;
		} else rect = element.getBoundingClientRect();
	} catch (e) {}
	var result = {
		left: rect.left,
		top: rect.top,
		width: rect.right - rect.left,
		height: rect.bottom - rect.top
	};
	var sizes = element.nodeName === "HTML" ? getWindowSizes(element.ownerDocument) : {};
	var width = sizes.width || element.clientWidth || result.width;
	var height = sizes.height || element.clientHeight || result.height;
	var horizScrollbar = element.offsetWidth - width;
	var vertScrollbar = element.offsetHeight - height;
	if (horizScrollbar || vertScrollbar) {
		var styles = getStyleComputedProperty(element);
		horizScrollbar -= getBordersSize(styles, "x");
		vertScrollbar -= getBordersSize(styles, "y");
		result.width -= horizScrollbar;
		result.height -= vertScrollbar;
	}
	return getClientRect(result);
}
function getOffsetRectRelativeToArbitraryNode(children, parent) {
	var fixedPosition = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
	var isIE10 = isIE(10);
	var isHTML = parent.nodeName === "HTML";
	var childrenRect = getBoundingClientRect(children);
	var parentRect = getBoundingClientRect(parent);
	var scrollParent = getScrollParent(children);
	var styles = getStyleComputedProperty(parent);
	var borderTopWidth = parseFloat(styles.borderTopWidth);
	var borderLeftWidth = parseFloat(styles.borderLeftWidth);
	if (fixedPosition && isHTML) {
		parentRect.top = Math.max(parentRect.top, 0);
		parentRect.left = Math.max(parentRect.left, 0);
	}
	var offsets = getClientRect({
		top: childrenRect.top - parentRect.top - borderTopWidth,
		left: childrenRect.left - parentRect.left - borderLeftWidth,
		width: childrenRect.width,
		height: childrenRect.height
	});
	offsets.marginTop = 0;
	offsets.marginLeft = 0;
	if (!isIE10 && isHTML) {
		var marginTop = parseFloat(styles.marginTop);
		var marginLeft = parseFloat(styles.marginLeft);
		offsets.top -= borderTopWidth - marginTop;
		offsets.bottom -= borderTopWidth - marginTop;
		offsets.left -= borderLeftWidth - marginLeft;
		offsets.right -= borderLeftWidth - marginLeft;
		offsets.marginTop = marginTop;
		offsets.marginLeft = marginLeft;
	}
	if (isIE10 && !fixedPosition ? parent.contains(scrollParent) : parent === scrollParent && scrollParent.nodeName !== "BODY") offsets = includeScroll(offsets, parent);
	return offsets;
}
function getViewportOffsetRectRelativeToArtbitraryNode(element) {
	var excludeScroll = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
	var html = element.ownerDocument.documentElement;
	var relativeOffset = getOffsetRectRelativeToArbitraryNode(element, html);
	var width = Math.max(html.clientWidth, window.innerWidth || 0);
	var height = Math.max(html.clientHeight, window.innerHeight || 0);
	var scrollTop = !excludeScroll ? getScroll(html) : 0;
	var scrollLeft = !excludeScroll ? getScroll(html, "left") : 0;
	return getClientRect({
		top: scrollTop - relativeOffset.top + relativeOffset.marginTop,
		left: scrollLeft - relativeOffset.left + relativeOffset.marginLeft,
		width,
		height
	});
}
/**
* Check if the given element is fixed or is inside a fixed parent
* @method
* @memberof Popper.Utils
* @argument {Element} element
* @argument {Element} customContainer
* @returns {Boolean} answer to "isFixed?"
*/
function isFixed(element) {
	var nodeName = element.nodeName;
	if (nodeName === "BODY" || nodeName === "HTML") return false;
	if (getStyleComputedProperty(element, "position") === "fixed") return true;
	var parentNode = getParentNode(element);
	if (!parentNode) return false;
	return isFixed(parentNode);
}
/**
* Finds the first parent of an element that has a transformed property defined
* @method
* @memberof Popper.Utils
* @argument {Element} element
* @returns {Element} first transformed parent or documentElement
*/
function getFixedPositionOffsetParent(element) {
	if (!element || !element.parentElement || isIE()) return document.documentElement;
	var el = element.parentElement;
	while (el && getStyleComputedProperty(el, "transform") === "none") el = el.parentElement;
	return el || document.documentElement;
}
/**
* Computed the boundaries limits and return them
* @method
* @memberof Popper.Utils
* @param {HTMLElement} popper
* @param {HTMLElement} reference
* @param {number} padding
* @param {HTMLElement} boundariesElement - Element used to define the boundaries
* @param {Boolean} fixedPosition - Is in fixed position mode
* @returns {Object} Coordinates of the boundaries
*/
function getBoundaries(popper, reference, padding, boundariesElement) {
	var fixedPosition = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : false;
	var boundaries = {
		top: 0,
		left: 0
	};
	var offsetParent = fixedPosition ? getFixedPositionOffsetParent(popper) : findCommonOffsetParent(popper, getReferenceNode(reference));
	if (boundariesElement === "viewport") boundaries = getViewportOffsetRectRelativeToArtbitraryNode(offsetParent, fixedPosition);
	else {
		var boundariesNode = void 0;
		if (boundariesElement === "scrollParent") {
			boundariesNode = getScrollParent(getParentNode(reference));
			if (boundariesNode.nodeName === "BODY") boundariesNode = popper.ownerDocument.documentElement;
		} else if (boundariesElement === "window") boundariesNode = popper.ownerDocument.documentElement;
		else boundariesNode = boundariesElement;
		var offsets = getOffsetRectRelativeToArbitraryNode(boundariesNode, offsetParent, fixedPosition);
		if (boundariesNode.nodeName === "HTML" && !isFixed(offsetParent)) {
			var _getWindowSizes = getWindowSizes(popper.ownerDocument), height = _getWindowSizes.height, width = _getWindowSizes.width;
			boundaries.top += offsets.top - offsets.marginTop;
			boundaries.bottom = height + offsets.top;
			boundaries.left += offsets.left - offsets.marginLeft;
			boundaries.right = width + offsets.left;
		} else boundaries = offsets;
	}
	padding = padding || 0;
	var isPaddingNumber = typeof padding === "number";
	boundaries.left += isPaddingNumber ? padding : padding.left || 0;
	boundaries.top += isPaddingNumber ? padding : padding.top || 0;
	boundaries.right -= isPaddingNumber ? padding : padding.right || 0;
	boundaries.bottom -= isPaddingNumber ? padding : padding.bottom || 0;
	return boundaries;
}
function getArea(_ref) {
	return _ref.width * _ref.height;
}
/**
* Utility used to transform the `auto` placement to the placement with more
* available space.
* @method
* @memberof Popper.Utils
* @argument {Object} data - The data object generated by update method
* @argument {Object} options - Modifiers configuration and options
* @returns {Object} The data object, properly modified
*/
function computeAutoPlacement(placement, refRect, popper, reference, boundariesElement) {
	var padding = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : 0;
	if (placement.indexOf("auto") === -1) return placement;
	var boundaries = getBoundaries(popper, reference, padding, boundariesElement);
	var rects = {
		top: {
			width: boundaries.width,
			height: refRect.top - boundaries.top
		},
		right: {
			width: boundaries.right - refRect.right,
			height: boundaries.height
		},
		bottom: {
			width: boundaries.width,
			height: boundaries.bottom - refRect.bottom
		},
		left: {
			width: refRect.left - boundaries.left,
			height: boundaries.height
		}
	};
	var sortedAreas = Object.keys(rects).map(function(key) {
		return _extends({ key }, rects[key], { area: getArea(rects[key]) });
	}).sort(function(a, b) {
		return b.area - a.area;
	});
	var filteredAreas = sortedAreas.filter(function(_ref2) {
		var width = _ref2.width, height = _ref2.height;
		return width >= popper.clientWidth && height >= popper.clientHeight;
	});
	var computedPlacement = filteredAreas.length > 0 ? filteredAreas[0].key : sortedAreas[0].key;
	var variation = placement.split("-")[1];
	return computedPlacement + (variation ? "-" + variation : "");
}
/**
* Get offsets to the reference element
* @method
* @memberof Popper.Utils
* @param {Object} state
* @param {Element} popper - the popper element
* @param {Element} reference - the reference element (the popper will be relative to this)
* @param {Element} fixedPosition - is in fixed position mode
* @returns {Object} An object containing the offsets which will be applied to the popper
*/
function getReferenceOffsets(state, popper, reference) {
	var fixedPosition = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : null;
	return getOffsetRectRelativeToArbitraryNode(reference, fixedPosition ? getFixedPositionOffsetParent(popper) : findCommonOffsetParent(popper, getReferenceNode(reference)), fixedPosition);
}
/**
* Get the outer sizes of the given element (offset size + margins)
* @method
* @memberof Popper.Utils
* @argument {Element} element
* @returns {Object} object containing width and height properties
*/
function getOuterSizes(element) {
	var styles = element.ownerDocument.defaultView.getComputedStyle(element);
	var x = parseFloat(styles.marginTop || 0) + parseFloat(styles.marginBottom || 0);
	var y = parseFloat(styles.marginLeft || 0) + parseFloat(styles.marginRight || 0);
	return {
		width: element.offsetWidth + y,
		height: element.offsetHeight + x
	};
}
/**
* Get the opposite placement of the given one
* @method
* @memberof Popper.Utils
* @argument {String} placement
* @returns {String} flipped placement
*/
function getOppositePlacement(placement) {
	var hash = {
		left: "right",
		right: "left",
		bottom: "top",
		top: "bottom"
	};
	return placement.replace(/left|right|bottom|top/g, function(matched) {
		return hash[matched];
	});
}
/**
* Get offsets to the popper
* @method
* @memberof Popper.Utils
* @param {Object} position - CSS position the Popper will get applied
* @param {HTMLElement} popper - the popper element
* @param {Object} referenceOffsets - the reference offsets (the popper will be relative to this)
* @param {String} placement - one of the valid placement options
* @returns {Object} popperOffsets - An object containing the offsets which will be applied to the popper
*/
function getPopperOffsets(popper, referenceOffsets, placement) {
	placement = placement.split("-")[0];
	var popperRect = getOuterSizes(popper);
	var popperOffsets = {
		width: popperRect.width,
		height: popperRect.height
	};
	var isHoriz = ["right", "left"].indexOf(placement) !== -1;
	var mainSide = isHoriz ? "top" : "left";
	var secondarySide = isHoriz ? "left" : "top";
	var measurement = isHoriz ? "height" : "width";
	var secondaryMeasurement = !isHoriz ? "height" : "width";
	popperOffsets[mainSide] = referenceOffsets[mainSide] + referenceOffsets[measurement] / 2 - popperRect[measurement] / 2;
	if (placement === secondarySide) popperOffsets[secondarySide] = referenceOffsets[secondarySide] - popperRect[secondaryMeasurement];
	else popperOffsets[secondarySide] = referenceOffsets[getOppositePlacement(secondarySide)];
	return popperOffsets;
}
/**
* Mimics the `find` method of Array
* @method
* @memberof Popper.Utils
* @argument {Array} arr
* @argument prop
* @argument value
* @returns index or -1
*/
function find(arr, check) {
	if (Array.prototype.find) return arr.find(check);
	return arr.filter(check)[0];
}
/**
* Return the index of the matching object
* @method
* @memberof Popper.Utils
* @argument {Array} arr
* @argument prop
* @argument value
* @returns index or -1
*/
function findIndex(arr, prop, value) {
	if (Array.prototype.findIndex) return arr.findIndex(function(cur) {
		return cur[prop] === value;
	});
	var match = find(arr, function(obj) {
		return obj[prop] === value;
	});
	return arr.indexOf(match);
}
/**
* Loop trough the list of modifiers and run them in order,
* each of them will then edit the data object.
* @method
* @memberof Popper.Utils
* @param {dataObject} data
* @param {Array} modifiers
* @param {String} ends - Optional modifier name used as stopper
* @returns {dataObject}
*/
function runModifiers(modifiers, data, ends) {
	(ends === void 0 ? modifiers : modifiers.slice(0, findIndex(modifiers, "name", ends))).forEach(function(modifier) {
		if (modifier["function"]) console.warn("`modifier.function` is deprecated, use `modifier.fn`!");
		var fn = modifier["function"] || modifier.fn;
		if (modifier.enabled && isFunction(fn)) {
			data.offsets.popper = getClientRect(data.offsets.popper);
			data.offsets.reference = getClientRect(data.offsets.reference);
			data = fn(data, modifier);
		}
	});
	return data;
}
/**
* Updates the position of the popper, computing the new offsets and applying
* the new style.<br />
* Prefer `scheduleUpdate` over `update` because of performance reasons.
* @method
* @memberof Popper
*/
function update() {
	if (this.state.isDestroyed) return;
	var data = {
		instance: this,
		styles: {},
		arrowStyles: {},
		attributes: {},
		flipped: false,
		offsets: {}
	};
	data.offsets.reference = getReferenceOffsets(this.state, this.popper, this.reference, this.options.positionFixed);
	data.placement = computeAutoPlacement(this.options.placement, data.offsets.reference, this.popper, this.reference, this.options.modifiers.flip.boundariesElement, this.options.modifiers.flip.padding);
	data.originalPlacement = data.placement;
	data.positionFixed = this.options.positionFixed;
	data.offsets.popper = getPopperOffsets(this.popper, data.offsets.reference, data.placement);
	data.offsets.popper.position = this.options.positionFixed ? "fixed" : "absolute";
	data = runModifiers(this.modifiers, data);
	if (!this.state.isCreated) {
		this.state.isCreated = true;
		this.options.onCreate(data);
	} else this.options.onUpdate(data);
}
/**
* Helper used to know if the given modifier is enabled.
* @method
* @memberof Popper.Utils
* @returns {Boolean}
*/
function isModifierEnabled(modifiers, modifierName) {
	return modifiers.some(function(_ref) {
		var name = _ref.name;
		return _ref.enabled && name === modifierName;
	});
}
/**
* Get the prefixed supported property name
* @method
* @memberof Popper.Utils
* @argument {String} property (camelCase)
* @returns {String} prefixed property (camelCase or PascalCase, depending on the vendor prefix)
*/
function getSupportedPropertyName(property) {
	var prefixes = [
		false,
		"ms",
		"Webkit",
		"Moz",
		"O"
	];
	var upperProp = property.charAt(0).toUpperCase() + property.slice(1);
	for (var i = 0; i < prefixes.length; i++) {
		var prefix = prefixes[i];
		var toCheck = prefix ? "" + prefix + upperProp : property;
		if (typeof document.body.style[toCheck] !== "undefined") return toCheck;
	}
	return null;
}
/**
* Destroys the popper.
* @method
* @memberof Popper
*/
function destroy() {
	this.state.isDestroyed = true;
	if (isModifierEnabled(this.modifiers, "applyStyle")) {
		this.popper.removeAttribute("x-placement");
		this.popper.style.position = "";
		this.popper.style.top = "";
		this.popper.style.left = "";
		this.popper.style.right = "";
		this.popper.style.bottom = "";
		this.popper.style.willChange = "";
		this.popper.style[getSupportedPropertyName("transform")] = "";
	}
	this.disableEventListeners();
	if (this.options.removeOnDestroy) this.popper.parentNode.removeChild(this.popper);
	return this;
}
/**
* Get the window associated with the element
* @argument {Element} element
* @returns {Window}
*/
function getWindow(element) {
	var ownerDocument = element.ownerDocument;
	return ownerDocument ? ownerDocument.defaultView : window;
}
function attachToScrollParents(scrollParent, event, callback, scrollParents) {
	var isBody = scrollParent.nodeName === "BODY";
	var target = isBody ? scrollParent.ownerDocument.defaultView : scrollParent;
	target.addEventListener(event, callback, { passive: true });
	if (!isBody) attachToScrollParents(getScrollParent(target.parentNode), event, callback, scrollParents);
	scrollParents.push(target);
}
/**
* Setup needed event listeners used to update the popper position
* @method
* @memberof Popper.Utils
* @private
*/
function setupEventListeners(reference, options, state, updateBound) {
	state.updateBound = updateBound;
	getWindow(reference).addEventListener("resize", state.updateBound, { passive: true });
	var scrollElement = getScrollParent(reference);
	attachToScrollParents(scrollElement, "scroll", state.updateBound, state.scrollParents);
	state.scrollElement = scrollElement;
	state.eventsEnabled = true;
	return state;
}
/**
* It will add resize/scroll events and start recalculating
* position of the popper element when they are triggered.
* @method
* @memberof Popper
*/
function enableEventListeners() {
	if (!this.state.eventsEnabled) this.state = setupEventListeners(this.reference, this.options, this.state, this.scheduleUpdate);
}
/**
* Remove event listeners used to update the popper position
* @method
* @memberof Popper.Utils
* @private
*/
function removeEventListeners(reference, state) {
	getWindow(reference).removeEventListener("resize", state.updateBound);
	state.scrollParents.forEach(function(target) {
		target.removeEventListener("scroll", state.updateBound);
	});
	state.updateBound = null;
	state.scrollParents = [];
	state.scrollElement = null;
	state.eventsEnabled = false;
	return state;
}
/**
* It will remove resize/scroll events and won't recalculate popper position
* when they are triggered. It also won't trigger `onUpdate` callback anymore,
* unless you call `update` method manually.
* @method
* @memberof Popper
*/
function disableEventListeners() {
	if (this.state.eventsEnabled) {
		cancelAnimationFrame(this.scheduleUpdate);
		this.state = removeEventListeners(this.reference, this.state);
	}
}
/**
* Tells if a given input is a number
* @method
* @memberof Popper.Utils
* @param {*} input to check
* @return {Boolean}
*/
function isNumeric(n) {
	return n !== "" && !isNaN(parseFloat(n)) && isFinite(n);
}
/**
* Set the style to the given popper
* @method
* @memberof Popper.Utils
* @argument {Element} element - Element to apply the style to
* @argument {Object} styles
* Object with a list of properties and values which will be applied to the element
*/
function setStyles(element, styles) {
	Object.keys(styles).forEach(function(prop) {
		var unit = "";
		if ([
			"width",
			"height",
			"top",
			"right",
			"bottom",
			"left"
		].indexOf(prop) !== -1 && isNumeric(styles[prop])) unit = "px";
		element.style[prop] = styles[prop] + unit;
	});
}
/**
* Set the attributes to the given popper
* @method
* @memberof Popper.Utils
* @argument {Element} element - Element to apply the attributes to
* @argument {Object} styles
* Object with a list of properties and values which will be applied to the element
*/
function setAttributes(element, attributes) {
	Object.keys(attributes).forEach(function(prop) {
		if (attributes[prop] !== false) element.setAttribute(prop, attributes[prop]);
		else element.removeAttribute(prop);
	});
}
/**
* @function
* @memberof Modifiers
* @argument {Object} data - The data object generated by `update` method
* @argument {Object} data.styles - List of style properties - values to apply to popper element
* @argument {Object} data.attributes - List of attribute properties - values to apply to popper element
* @argument {Object} options - Modifiers configuration and options
* @returns {Object} The same data object
*/
function applyStyle(data) {
	setStyles(data.instance.popper, data.styles);
	setAttributes(data.instance.popper, data.attributes);
	if (data.arrowElement && Object.keys(data.arrowStyles).length) setStyles(data.arrowElement, data.arrowStyles);
	return data;
}
/**
* Set the x-placement attribute before everything else because it could be used
* to add margins to the popper margins needs to be calculated to get the
* correct popper offsets.
* @method
* @memberof Popper.modifiers
* @param {HTMLElement} reference - The reference element used to position the popper
* @param {HTMLElement} popper - The HTML element used as popper
* @param {Object} options - Popper.js options
*/
function applyStyleOnLoad(reference, popper, options, modifierOptions, state) {
	var referenceOffsets = getReferenceOffsets(state, popper, reference, options.positionFixed);
	var placement = computeAutoPlacement(options.placement, referenceOffsets, popper, reference, options.modifiers.flip.boundariesElement, options.modifiers.flip.padding);
	popper.setAttribute("x-placement", placement);
	setStyles(popper, { position: options.positionFixed ? "fixed" : "absolute" });
	return options;
}
/**
* @function
* @memberof Popper.Utils
* @argument {Object} data - The data object generated by `update` method
* @argument {Boolean} shouldRound - If the offsets should be rounded at all
* @returns {Object} The popper's position offsets rounded
*
* The tale of pixel-perfect positioning. It's still not 100% perfect, but as
* good as it can be within reason.
* Discussion here: https://github.com/FezVrasta/popper.js/pull/715
*
* Low DPI screens cause a popper to be blurry if not using full pixels (Safari
* as well on High DPI screens).
*
* Firefox prefers no rounding for positioning and does not have blurriness on
* high DPI screens.
*
* Only horizontal placement and left/right values need to be considered.
*/
function getRoundedOffsets(data, shouldRound) {
	var _data$offsets = data.offsets, popper = _data$offsets.popper, reference = _data$offsets.reference;
	var round = Math.round, floor = Math.floor;
	var noRound = function noRound(v) {
		return v;
	};
	var referenceWidth = round(reference.width);
	var popperWidth = round(popper.width);
	var isVertical = ["left", "right"].indexOf(data.placement) !== -1;
	var isVariation = data.placement.indexOf("-") !== -1;
	var sameWidthParity = referenceWidth % 2 === popperWidth % 2;
	var bothOddWidth = referenceWidth % 2 === 1 && popperWidth % 2 === 1;
	var horizontalToInteger = !shouldRound ? noRound : isVertical || isVariation || sameWidthParity ? round : floor;
	var verticalToInteger = !shouldRound ? noRound : round;
	return {
		left: horizontalToInteger(bothOddWidth && !isVariation && shouldRound ? popper.left - 1 : popper.left),
		top: verticalToInteger(popper.top),
		bottom: verticalToInteger(popper.bottom),
		right: horizontalToInteger(popper.right)
	};
}
/**
* @function
* @memberof Modifiers
* @argument {Object} data - The data object generated by `update` method
* @argument {Object} options - Modifiers configuration and options
* @returns {Object} The data object, properly modified
*/
function computeStyle(data, options) {
	var x = options.x, y = options.y;
	var popper = data.offsets.popper;
	var legacyGpuAccelerationOption = find(data.instance.modifiers, function(modifier) {
		return modifier.name === "applyStyle";
	}).gpuAcceleration;
	if (legacyGpuAccelerationOption !== void 0) console.warn("WARNING: `gpuAcceleration` option moved to `computeStyle` modifier and will not be supported in future versions of Popper.js!");
	var gpuAcceleration = legacyGpuAccelerationOption !== void 0 ? legacyGpuAccelerationOption : options.gpuAcceleration;
	var offsetParent = getOffsetParent(data.instance.popper);
	var offsetParentRect = getBoundingClientRect(offsetParent);
	var styles = { position: popper.position };
	var offsets = getRoundedOffsets(data, window.devicePixelRatio < 2 || !isFirefox);
	var sideA = x === "bottom" ? "top" : "bottom";
	var sideB = y === "right" ? "left" : "right";
	var prefixedProperty = getSupportedPropertyName("transform");
	var left = void 0, top = void 0;
	if (sideA === "bottom") if (offsetParent.nodeName === "HTML") top = -offsetParent.clientHeight + offsets.bottom;
	else top = -offsetParentRect.height + offsets.bottom;
	else top = offsets.top;
	if (sideB === "right") if (offsetParent.nodeName === "HTML") left = -offsetParent.clientWidth + offsets.right;
	else left = -offsetParentRect.width + offsets.right;
	else left = offsets.left;
	if (gpuAcceleration && prefixedProperty) {
		styles[prefixedProperty] = "translate3d(" + left + "px, " + top + "px, 0)";
		styles[sideA] = 0;
		styles[sideB] = 0;
		styles.willChange = "transform";
	} else {
		var invertTop = sideA === "bottom" ? -1 : 1;
		var invertLeft = sideB === "right" ? -1 : 1;
		styles[sideA] = top * invertTop;
		styles[sideB] = left * invertLeft;
		styles.willChange = sideA + ", " + sideB;
	}
	data.attributes = _extends({}, { "x-placement": data.placement }, data.attributes);
	data.styles = _extends({}, styles, data.styles);
	data.arrowStyles = _extends({}, data.offsets.arrow, data.arrowStyles);
	return data;
}
/**
* Helper used to know if the given modifier depends from another one.<br />
* It checks if the needed modifier is listed and enabled.
* @method
* @memberof Popper.Utils
* @param {Array} modifiers - list of modifiers
* @param {String} requestingName - name of requesting modifier
* @param {String} requestedName - name of requested modifier
* @returns {Boolean}
*/
function isModifierRequired(modifiers, requestingName, requestedName) {
	var requesting = find(modifiers, function(_ref) {
		return _ref.name === requestingName;
	});
	var isRequired = !!requesting && modifiers.some(function(modifier) {
		return modifier.name === requestedName && modifier.enabled && modifier.order < requesting.order;
	});
	if (!isRequired) {
		var _requesting = "`" + requestingName + "`";
		var requested = "`" + requestedName + "`";
		console.warn(requested + " modifier is required by " + _requesting + " modifier in order to work, be sure to include it before " + _requesting + "!");
	}
	return isRequired;
}
/**
* @function
* @memberof Modifiers
* @argument {Object} data - The data object generated by update method
* @argument {Object} options - Modifiers configuration and options
* @returns {Object} The data object, properly modified
*/
function arrow(data, options) {
	var _data$offsets$arrow;
	if (!isModifierRequired(data.instance.modifiers, "arrow", "keepTogether")) return data;
	var arrowElement = options.element;
	if (typeof arrowElement === "string") {
		arrowElement = data.instance.popper.querySelector(arrowElement);
		if (!arrowElement) return data;
	} else if (!data.instance.popper.contains(arrowElement)) {
		console.warn("WARNING: `arrow.element` must be child of its popper element!");
		return data;
	}
	var placement = data.placement.split("-")[0];
	var _data$offsets = data.offsets, popper = _data$offsets.popper, reference = _data$offsets.reference;
	var isVertical = ["left", "right"].indexOf(placement) !== -1;
	var len = isVertical ? "height" : "width";
	var sideCapitalized = isVertical ? "Top" : "Left";
	var side = sideCapitalized.toLowerCase();
	var altSide = isVertical ? "left" : "top";
	var opSide = isVertical ? "bottom" : "right";
	var arrowElementSize = getOuterSizes(arrowElement)[len];
	if (reference[opSide] - arrowElementSize < popper[side]) data.offsets.popper[side] -= popper[side] - (reference[opSide] - arrowElementSize);
	if (reference[side] + arrowElementSize > popper[opSide]) data.offsets.popper[side] += reference[side] + arrowElementSize - popper[opSide];
	data.offsets.popper = getClientRect(data.offsets.popper);
	var center = reference[side] + reference[len] / 2 - arrowElementSize / 2;
	var css = getStyleComputedProperty(data.instance.popper);
	var popperMarginSide = parseFloat(css["margin" + sideCapitalized]);
	var popperBorderSide = parseFloat(css["border" + sideCapitalized + "Width"]);
	var sideValue = center - data.offsets.popper[side] - popperMarginSide - popperBorderSide;
	sideValue = Math.max(Math.min(popper[len] - arrowElementSize, sideValue), 0);
	data.arrowElement = arrowElement;
	data.offsets.arrow = (_data$offsets$arrow = {}, defineProperty(_data$offsets$arrow, side, Math.round(sideValue)), defineProperty(_data$offsets$arrow, altSide, ""), _data$offsets$arrow);
	return data;
}
/**
* Get the opposite placement variation of the given one
* @method
* @memberof Popper.Utils
* @argument {String} placement variation
* @returns {String} flipped placement variation
*/
function getOppositeVariation(variation) {
	if (variation === "end") return "start";
	else if (variation === "start") return "end";
	return variation;
}
/**
* Given an initial placement, returns all the subsequent placements
* clockwise (or counter-clockwise).
*
* @method
* @memberof Popper.Utils
* @argument {String} placement - A valid placement (it accepts variations)
* @argument {Boolean} counter - Set to true to walk the placements counterclockwise
* @returns {Array} placements including their variations
*/
function clockwise(placement) {
	var counter = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
	var index = validPlacements.indexOf(placement);
	var arr = validPlacements.slice(index + 1).concat(validPlacements.slice(0, index));
	return counter ? arr.reverse() : arr;
}
/**
* @function
* @memberof Modifiers
* @argument {Object} data - The data object generated by update method
* @argument {Object} options - Modifiers configuration and options
* @returns {Object} The data object, properly modified
*/
function flip(data, options) {
	if (isModifierEnabled(data.instance.modifiers, "inner")) return data;
	if (data.flipped && data.placement === data.originalPlacement) return data;
	var boundaries = getBoundaries(data.instance.popper, data.instance.reference, options.padding, options.boundariesElement, data.positionFixed);
	var placement = data.placement.split("-")[0];
	var placementOpposite = getOppositePlacement(placement);
	var variation = data.placement.split("-")[1] || "";
	var flipOrder = [];
	switch (options.behavior) {
		case BEHAVIORS.FLIP:
			flipOrder = [placement, placementOpposite];
			break;
		case BEHAVIORS.CLOCKWISE:
			flipOrder = clockwise(placement);
			break;
		case BEHAVIORS.COUNTERCLOCKWISE:
			flipOrder = clockwise(placement, true);
			break;
		default: flipOrder = options.behavior;
	}
	flipOrder.forEach(function(step, index) {
		if (placement !== step || flipOrder.length === index + 1) return data;
		placement = data.placement.split("-")[0];
		placementOpposite = getOppositePlacement(placement);
		var popperOffsets = data.offsets.popper;
		var refOffsets = data.offsets.reference;
		var floor = Math.floor;
		var overlapsRef = placement === "left" && floor(popperOffsets.right) > floor(refOffsets.left) || placement === "right" && floor(popperOffsets.left) < floor(refOffsets.right) || placement === "top" && floor(popperOffsets.bottom) > floor(refOffsets.top) || placement === "bottom" && floor(popperOffsets.top) < floor(refOffsets.bottom);
		var overflowsLeft = floor(popperOffsets.left) < floor(boundaries.left);
		var overflowsRight = floor(popperOffsets.right) > floor(boundaries.right);
		var overflowsTop = floor(popperOffsets.top) < floor(boundaries.top);
		var overflowsBottom = floor(popperOffsets.bottom) > floor(boundaries.bottom);
		var overflowsBoundaries = placement === "left" && overflowsLeft || placement === "right" && overflowsRight || placement === "top" && overflowsTop || placement === "bottom" && overflowsBottom;
		var isVertical = ["top", "bottom"].indexOf(placement) !== -1;
		var flippedVariationByRef = !!options.flipVariations && (isVertical && variation === "start" && overflowsLeft || isVertical && variation === "end" && overflowsRight || !isVertical && variation === "start" && overflowsTop || !isVertical && variation === "end" && overflowsBottom);
		var flippedVariationByContent = !!options.flipVariationsByContent && (isVertical && variation === "start" && overflowsRight || isVertical && variation === "end" && overflowsLeft || !isVertical && variation === "start" && overflowsBottom || !isVertical && variation === "end" && overflowsTop);
		var flippedVariation = flippedVariationByRef || flippedVariationByContent;
		if (overlapsRef || overflowsBoundaries || flippedVariation) {
			data.flipped = true;
			if (overlapsRef || overflowsBoundaries) placement = flipOrder[index + 1];
			if (flippedVariation) variation = getOppositeVariation(variation);
			data.placement = placement + (variation ? "-" + variation : "");
			data.offsets.popper = _extends({}, data.offsets.popper, getPopperOffsets(data.instance.popper, data.offsets.reference, data.placement));
			data = runModifiers(data.instance.modifiers, data, "flip");
		}
	});
	return data;
}
/**
* @function
* @memberof Modifiers
* @argument {Object} data - The data object generated by update method
* @argument {Object} options - Modifiers configuration and options
* @returns {Object} The data object, properly modified
*/
function keepTogether(data) {
	var _data$offsets = data.offsets, popper = _data$offsets.popper, reference = _data$offsets.reference;
	var placement = data.placement.split("-")[0];
	var floor = Math.floor;
	var isVertical = ["top", "bottom"].indexOf(placement) !== -1;
	var side = isVertical ? "right" : "bottom";
	var opSide = isVertical ? "left" : "top";
	var measurement = isVertical ? "width" : "height";
	if (popper[side] < floor(reference[opSide])) data.offsets.popper[opSide] = floor(reference[opSide]) - popper[measurement];
	if (popper[opSide] > floor(reference[side])) data.offsets.popper[opSide] = floor(reference[side]);
	return data;
}
/**
* Converts a string containing value + unit into a px value number
* @function
* @memberof {modifiers~offset}
* @private
* @argument {String} str - Value + unit string
* @argument {String} measurement - `height` or `width`
* @argument {Object} popperOffsets
* @argument {Object} referenceOffsets
* @returns {Number|String}
* Value in pixels, or original string if no values were extracted
*/
function toValue(str, measurement, popperOffsets, referenceOffsets) {
	var split = str.match(/((?:\-|\+)?\d*\.?\d*)(.*)/);
	var value = +split[1];
	var unit = split[2];
	if (!value) return str;
	if (unit.indexOf("%") === 0) {
		var element = void 0;
		switch (unit) {
			case "%p":
				element = popperOffsets;
				break;
			default: element = referenceOffsets;
		}
		return getClientRect(element)[measurement] / 100 * value;
	} else if (unit === "vh" || unit === "vw") {
		var size = void 0;
		if (unit === "vh") size = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);
		else size = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
		return size / 100 * value;
	} else return value;
}
/**
* Parse an `offset` string to extrapolate `x` and `y` numeric offsets.
* @function
* @memberof {modifiers~offset}
* @private
* @argument {String} offset
* @argument {Object} popperOffsets
* @argument {Object} referenceOffsets
* @argument {String} basePlacement
* @returns {Array} a two cells array with x and y offsets in numbers
*/
function parseOffset(offset, popperOffsets, referenceOffsets, basePlacement) {
	var offsets = [0, 0];
	var useHeight = ["right", "left"].indexOf(basePlacement) !== -1;
	var fragments = offset.split(/(\+|\-)/).map(function(frag) {
		return frag.trim();
	});
	var divider = fragments.indexOf(find(fragments, function(frag) {
		return frag.search(/,|\s/) !== -1;
	}));
	if (fragments[divider] && fragments[divider].indexOf(",") === -1) console.warn("Offsets separated by white space(s) are deprecated, use a comma (,) instead.");
	var splitRegex = /\s*,\s*|\s+/;
	var ops = divider !== -1 ? [fragments.slice(0, divider).concat([fragments[divider].split(splitRegex)[0]]), [fragments[divider].split(splitRegex)[1]].concat(fragments.slice(divider + 1))] : [fragments];
	ops = ops.map(function(op, index) {
		var measurement = (index === 1 ? !useHeight : useHeight) ? "height" : "width";
		var mergeWithPrevious = false;
		return op.reduce(function(a, b) {
			if (a[a.length - 1] === "" && ["+", "-"].indexOf(b) !== -1) {
				a[a.length - 1] = b;
				mergeWithPrevious = true;
				return a;
			} else if (mergeWithPrevious) {
				a[a.length - 1] += b;
				mergeWithPrevious = false;
				return a;
			} else return a.concat(b);
		}, []).map(function(str) {
			return toValue(str, measurement, popperOffsets, referenceOffsets);
		});
	});
	ops.forEach(function(op, index) {
		op.forEach(function(frag, index2) {
			if (isNumeric(frag)) offsets[index] += frag * (op[index2 - 1] === "-" ? -1 : 1);
		});
	});
	return offsets;
}
/**
* @function
* @memberof Modifiers
* @argument {Object} data - The data object generated by update method
* @argument {Object} options - Modifiers configuration and options
* @argument {Number|String} options.offset=0
* The offset value as described in the modifier description
* @returns {Object} The data object, properly modified
*/
function offset(data, _ref) {
	var offset = _ref.offset;
	var placement = data.placement, _data$offsets = data.offsets, popper = _data$offsets.popper, reference = _data$offsets.reference;
	var basePlacement = placement.split("-")[0];
	var offsets = void 0;
	if (isNumeric(+offset)) offsets = [+offset, 0];
	else offsets = parseOffset(offset, popper, reference, basePlacement);
	if (basePlacement === "left") {
		popper.top += offsets[0];
		popper.left -= offsets[1];
	} else if (basePlacement === "right") {
		popper.top += offsets[0];
		popper.left += offsets[1];
	} else if (basePlacement === "top") {
		popper.left += offsets[0];
		popper.top -= offsets[1];
	} else if (basePlacement === "bottom") {
		popper.left += offsets[0];
		popper.top += offsets[1];
	}
	data.popper = popper;
	return data;
}
/**
* @function
* @memberof Modifiers
* @argument {Object} data - The data object generated by `update` method
* @argument {Object} options - Modifiers configuration and options
* @returns {Object} The data object, properly modified
*/
function preventOverflow(data, options) {
	var boundariesElement = options.boundariesElement || getOffsetParent(data.instance.popper);
	if (data.instance.reference === boundariesElement) boundariesElement = getOffsetParent(boundariesElement);
	var transformProp = getSupportedPropertyName("transform");
	var popperStyles = data.instance.popper.style;
	var top = popperStyles.top, left = popperStyles.left, transform = popperStyles[transformProp];
	popperStyles.top = "";
	popperStyles.left = "";
	popperStyles[transformProp] = "";
	var boundaries = getBoundaries(data.instance.popper, data.instance.reference, options.padding, boundariesElement, data.positionFixed);
	popperStyles.top = top;
	popperStyles.left = left;
	popperStyles[transformProp] = transform;
	options.boundaries = boundaries;
	var order = options.priority;
	var popper = data.offsets.popper;
	var check = {
		primary: function primary(placement) {
			var value = popper[placement];
			if (popper[placement] < boundaries[placement] && !options.escapeWithReference) value = Math.max(popper[placement], boundaries[placement]);
			return defineProperty({}, placement, value);
		},
		secondary: function secondary(placement) {
			var mainSide = placement === "right" ? "left" : "top";
			var value = popper[mainSide];
			if (popper[placement] > boundaries[placement] && !options.escapeWithReference) value = Math.min(popper[mainSide], boundaries[placement] - (placement === "right" ? popper.width : popper.height));
			return defineProperty({}, mainSide, value);
		}
	};
	order.forEach(function(placement) {
		var side = ["left", "top"].indexOf(placement) !== -1 ? "primary" : "secondary";
		popper = _extends({}, popper, check[side](placement));
	});
	data.offsets.popper = popper;
	return data;
}
/**
* @function
* @memberof Modifiers
* @argument {Object} data - The data object generated by `update` method
* @argument {Object} options - Modifiers configuration and options
* @returns {Object} The data object, properly modified
*/
function shift(data) {
	var placement = data.placement;
	var basePlacement = placement.split("-")[0];
	var shiftvariation = placement.split("-")[1];
	if (shiftvariation) {
		var _data$offsets = data.offsets, reference = _data$offsets.reference, popper = _data$offsets.popper;
		var isVertical = ["bottom", "top"].indexOf(basePlacement) !== -1;
		var side = isVertical ? "left" : "top";
		var measurement = isVertical ? "width" : "height";
		var shiftOffsets = {
			start: defineProperty({}, side, reference[side]),
			end: defineProperty({}, side, reference[side] + reference[measurement] - popper[measurement])
		};
		data.offsets.popper = _extends({}, popper, shiftOffsets[shiftvariation]);
	}
	return data;
}
/**
* @function
* @memberof Modifiers
* @argument {Object} data - The data object generated by update method
* @argument {Object} options - Modifiers configuration and options
* @returns {Object} The data object, properly modified
*/
function hide(data) {
	if (!isModifierRequired(data.instance.modifiers, "hide", "preventOverflow")) return data;
	var refRect = data.offsets.reference;
	var bound = find(data.instance.modifiers, function(modifier) {
		return modifier.name === "preventOverflow";
	}).boundaries;
	if (refRect.bottom < bound.top || refRect.left > bound.right || refRect.top > bound.bottom || refRect.right < bound.left) {
		if (data.hide === true) return data;
		data.hide = true;
		data.attributes["x-out-of-boundaries"] = "";
	} else {
		if (data.hide === false) return data;
		data.hide = false;
		data.attributes["x-out-of-boundaries"] = false;
	}
	return data;
}
/**
* @function
* @memberof Modifiers
* @argument {Object} data - The data object generated by `update` method
* @argument {Object} options - Modifiers configuration and options
* @returns {Object} The data object, properly modified
*/
function inner(data) {
	var placement = data.placement;
	var basePlacement = placement.split("-")[0];
	var _data$offsets = data.offsets, popper = _data$offsets.popper, reference = _data$offsets.reference;
	var isHoriz = ["left", "right"].indexOf(basePlacement) !== -1;
	var subtractLength = ["top", "left"].indexOf(basePlacement) === -1;
	popper[isHoriz ? "left" : "top"] = reference[basePlacement] - (subtractLength ? popper[isHoriz ? "width" : "height"] : 0);
	data.placement = getOppositePlacement(placement);
	data.offsets.popper = getClientRect(popper);
	return data;
}
var isBrowser, timeoutDuration, debounce, isIE11, isIE10, classCallCheck, createClass, defineProperty, _extends, isFirefox, placements, validPlacements, BEHAVIORS, Defaults, Popper;
var init_popper = __esmMin((() => {
	isBrowser = typeof window !== "undefined" && typeof document !== "undefined" && typeof navigator !== "undefined";
	timeoutDuration = function() {
		var longerTimeoutBrowsers = [
			"Edge",
			"Trident",
			"Firefox"
		];
		for (var i = 0; i < longerTimeoutBrowsers.length; i += 1) if (isBrowser && navigator.userAgent.indexOf(longerTimeoutBrowsers[i]) >= 0) return 1;
		return 0;
	}();
	debounce = isBrowser && window.Promise ? microtaskDebounce : taskDebounce;
	isIE11 = isBrowser && !!(window.MSInputMethodContext && document.documentMode);
	isIE10 = isBrowser && /MSIE 10/.test(navigator.userAgent);
	classCallCheck = function(instance, Constructor) {
		if (!(instance instanceof Constructor)) throw new TypeError("Cannot call a class as a function");
	};
	createClass = function() {
		function defineProperties(target, props) {
			for (var i = 0; i < props.length; i++) {
				var descriptor = props[i];
				descriptor.enumerable = descriptor.enumerable || false;
				descriptor.configurable = true;
				if ("value" in descriptor) descriptor.writable = true;
				Object.defineProperty(target, descriptor.key, descriptor);
			}
		}
		return function(Constructor, protoProps, staticProps) {
			if (protoProps) defineProperties(Constructor.prototype, protoProps);
			if (staticProps) defineProperties(Constructor, staticProps);
			return Constructor;
		};
	}();
	defineProperty = function(obj, key, value) {
		if (key in obj) Object.defineProperty(obj, key, {
			value,
			enumerable: true,
			configurable: true,
			writable: true
		});
		else obj[key] = value;
		return obj;
	};
	_extends = Object.assign || function(target) {
		for (var i = 1; i < arguments.length; i++) {
			var source = arguments[i];
			for (var key in source) if (Object.prototype.hasOwnProperty.call(source, key)) target[key] = source[key];
		}
		return target;
	};
	isFirefox = isBrowser && /Firefox/i.test(navigator.userAgent);
	placements = [
		"auto-start",
		"auto",
		"auto-end",
		"top-start",
		"top",
		"top-end",
		"right-start",
		"right",
		"right-end",
		"bottom-end",
		"bottom",
		"bottom-start",
		"left-end",
		"left",
		"left-start"
	];
	validPlacements = placements.slice(3);
	BEHAVIORS = {
		FLIP: "flip",
		CLOCKWISE: "clockwise",
		COUNTERCLOCKWISE: "counterclockwise"
	};
	Defaults = {
		/**
		* Popper's placement.
		* @prop {Popper.placements} placement='bottom'
		*/
		placement: "bottom",
		/**
		* Set this to true if you want popper to position it self in 'fixed' mode
		* @prop {Boolean} positionFixed=false
		*/
		positionFixed: false,
		/**
		* Whether events (resize, scroll) are initially enabled.
		* @prop {Boolean} eventsEnabled=true
		*/
		eventsEnabled: true,
		/**
		* Set to true if you want to automatically remove the popper when
		* you call the `destroy` method.
		* @prop {Boolean} removeOnDestroy=false
		*/
		removeOnDestroy: false,
		/**
		* Callback called when the popper is created.<br />
		* By default, it is set to no-op.<br />
		* Access Popper.js instance with `data.instance`.
		* @prop {onCreate}
		*/
		onCreate: function onCreate() {},
		/**
		* Callback called when the popper is updated. This callback is not called
		* on the initialization/creation of the popper, but only on subsequent
		* updates.<br />
		* By default, it is set to no-op.<br />
		* Access Popper.js instance with `data.instance`.
		* @prop {onUpdate}
		*/
		onUpdate: function onUpdate() {},
		/**
		* List of modifiers used to modify the offsets before they are applied to the popper.
		* They provide most of the functionalities of Popper.js.
		* @prop {modifiers}
		*/
		modifiers: {
			/**
			* Modifier used to shift the popper on the start or end of its reference
			* element.<br />
			* It will read the variation of the `placement` property.<br />
			* It can be one either `-end` or `-start`.
			* @memberof modifiers
			* @inner
			*/
			shift: {
				/** @prop {number} order=100 - Index used to define the order of execution */
				order: 100,
				/** @prop {Boolean} enabled=true - Whether the modifier is enabled or not */
				enabled: true,
				/** @prop {ModifierFn} */
				fn: shift
			},
			/**
			* The `offset` modifier can shift your popper on both its axis.
			*
			* It accepts the following units:
			* - `px` or unit-less, interpreted as pixels
			* - `%` or `%r`, percentage relative to the length of the reference element
			* - `%p`, percentage relative to the length of the popper element
			* - `vw`, CSS viewport width unit
			* - `vh`, CSS viewport height unit
			*
			* For length is intended the main axis relative to the placement of the popper.<br />
			* This means that if the placement is `top` or `bottom`, the length will be the
			* `width`. In case of `left` or `right`, it will be the `height`.
			*
			* You can provide a single value (as `Number` or `String`), or a pair of values
			* as `String` divided by a comma or one (or more) white spaces.<br />
			* The latter is a deprecated method because it leads to confusion and will be
			* removed in v2.<br />
			* Additionally, it accepts additions and subtractions between different units.
			* Note that multiplications and divisions aren't supported.
			*
			* Valid examples are:
			* ```
			* 10
			* '10%'
			* '10, 10'
			* '10%, 10'
			* '10 + 10%'
			* '10 - 5vh + 3%'
			* '-10px + 5vh, 5px - 6%'
			* ```
			* > **NB**: If you desire to apply offsets to your poppers in a way that may make them overlap
			* > with their reference element, unfortunately, you will have to disable the `flip` modifier.
			* > You can read more on this at this [issue](https://github.com/FezVrasta/popper.js/issues/373).
			*
			* @memberof modifiers
			* @inner
			*/
			offset: {
				/** @prop {number} order=200 - Index used to define the order of execution */
				order: 200,
				/** @prop {Boolean} enabled=true - Whether the modifier is enabled or not */
				enabled: true,
				/** @prop {ModifierFn} */
				fn: offset,
				/** @prop {Number|String} offset=0
				* The offset value as described in the modifier description
				*/
				offset: 0
			},
			/**
			* Modifier used to prevent the popper from being positioned outside the boundary.
			*
			* A scenario exists where the reference itself is not within the boundaries.<br />
			* We can say it has "escaped the boundaries" — or just "escaped".<br />
			* In this case we need to decide whether the popper should either:
			*
			* - detach from the reference and remain "trapped" in the boundaries, or
			* - if it should ignore the boundary and "escape with its reference"
			*
			* When `escapeWithReference` is set to`true` and reference is completely
			* outside its boundaries, the popper will overflow (or completely leave)
			* the boundaries in order to remain attached to the edge of the reference.
			*
			* @memberof modifiers
			* @inner
			*/
			preventOverflow: {
				/** @prop {number} order=300 - Index used to define the order of execution */
				order: 300,
				/** @prop {Boolean} enabled=true - Whether the modifier is enabled or not */
				enabled: true,
				/** @prop {ModifierFn} */
				fn: preventOverflow,
				/**
				* @prop {Array} [priority=['left','right','top','bottom']]
				* Popper will try to prevent overflow following these priorities by default,
				* then, it could overflow on the left and on top of the `boundariesElement`
				*/
				priority: [
					"left",
					"right",
					"top",
					"bottom"
				],
				/**
				* @prop {number} padding=5
				* Amount of pixel used to define a minimum distance between the boundaries
				* and the popper. This makes sure the popper always has a little padding
				* between the edges of its container
				*/
				padding: 5,
				/**
				* @prop {String|HTMLElement} boundariesElement='scrollParent'
				* Boundaries used by the modifier. Can be `scrollParent`, `window`,
				* `viewport` or any DOM element.
				*/
				boundariesElement: "scrollParent"
			},
			/**
			* Modifier used to make sure the reference and its popper stay near each other
			* without leaving any gap between the two. Especially useful when the arrow is
			* enabled and you want to ensure that it points to its reference element.
			* It cares only about the first axis. You can still have poppers with margin
			* between the popper and its reference element.
			* @memberof modifiers
			* @inner
			*/
			keepTogether: {
				/** @prop {number} order=400 - Index used to define the order of execution */
				order: 400,
				/** @prop {Boolean} enabled=true - Whether the modifier is enabled or not */
				enabled: true,
				/** @prop {ModifierFn} */
				fn: keepTogether
			},
			/**
			* This modifier is used to move the `arrowElement` of the popper to make
			* sure it is positioned between the reference element and its popper element.
			* It will read the outer size of the `arrowElement` node to detect how many
			* pixels of conjunction are needed.
			*
			* It has no effect if no `arrowElement` is provided.
			* @memberof modifiers
			* @inner
			*/
			arrow: {
				/** @prop {number} order=500 - Index used to define the order of execution */
				order: 500,
				/** @prop {Boolean} enabled=true - Whether the modifier is enabled or not */
				enabled: true,
				/** @prop {ModifierFn} */
				fn: arrow,
				/** @prop {String|HTMLElement} element='[x-arrow]' - Selector or node used as arrow */
				element: "[x-arrow]"
			},
			/**
			* Modifier used to flip the popper's placement when it starts to overlap its
			* reference element.
			*
			* Requires the `preventOverflow` modifier before it in order to work.
			*
			* **NOTE:** this modifier will interrupt the current update cycle and will
			* restart it if it detects the need to flip the placement.
			* @memberof modifiers
			* @inner
			*/
			flip: {
				/** @prop {number} order=600 - Index used to define the order of execution */
				order: 600,
				/** @prop {Boolean} enabled=true - Whether the modifier is enabled or not */
				enabled: true,
				/** @prop {ModifierFn} */
				fn: flip,
				/**
				* @prop {String|Array} behavior='flip'
				* The behavior used to change the popper's placement. It can be one of
				* `flip`, `clockwise`, `counterclockwise` or an array with a list of valid
				* placements (with optional variations)
				*/
				behavior: "flip",
				/**
				* @prop {number} padding=5
				* The popper will flip if it hits the edges of the `boundariesElement`
				*/
				padding: 5,
				/**
				* @prop {String|HTMLElement} boundariesElement='viewport'
				* The element which will define the boundaries of the popper position.
				* The popper will never be placed outside of the defined boundaries
				* (except if `keepTogether` is enabled)
				*/
				boundariesElement: "viewport",
				/**
				* @prop {Boolean} flipVariations=false
				* The popper will switch placement variation between `-start` and `-end` when
				* the reference element overlaps its boundaries.
				*
				* The original placement should have a set variation.
				*/
				flipVariations: false,
				/**
				* @prop {Boolean} flipVariationsByContent=false
				* The popper will switch placement variation between `-start` and `-end` when
				* the popper element overlaps its reference boundaries.
				*
				* The original placement should have a set variation.
				*/
				flipVariationsByContent: false
			},
			/**
			* Modifier used to make the popper flow toward the inner of the reference element.
			* By default, when this modifier is disabled, the popper will be placed outside
			* the reference element.
			* @memberof modifiers
			* @inner
			*/
			inner: {
				/** @prop {number} order=700 - Index used to define the order of execution */
				order: 700,
				/** @prop {Boolean} enabled=false - Whether the modifier is enabled or not */
				enabled: false,
				/** @prop {ModifierFn} */
				fn: inner
			},
			/**
			* Modifier used to hide the popper when its reference element is outside of the
			* popper boundaries. It will set a `x-out-of-boundaries` attribute which can
			* be used to hide with a CSS selector the popper when its reference is
			* out of boundaries.
			*
			* Requires the `preventOverflow` modifier before it in order to work.
			* @memberof modifiers
			* @inner
			*/
			hide: {
				/** @prop {number} order=800 - Index used to define the order of execution */
				order: 800,
				/** @prop {Boolean} enabled=true - Whether the modifier is enabled or not */
				enabled: true,
				/** @prop {ModifierFn} */
				fn: hide
			},
			/**
			* Computes the style that will be applied to the popper element to gets
			* properly positioned.
			*
			* Note that this modifier will not touch the DOM, it just prepares the styles
			* so that `applyStyle` modifier can apply it. This separation is useful
			* in case you need to replace `applyStyle` with a custom implementation.
			*
			* This modifier has `850` as `order` value to maintain backward compatibility
			* with previous versions of Popper.js. Expect the modifiers ordering method
			* to change in future major versions of the library.
			*
			* @memberof modifiers
			* @inner
			*/
			computeStyle: {
				/** @prop {number} order=850 - Index used to define the order of execution */
				order: 850,
				/** @prop {Boolean} enabled=true - Whether the modifier is enabled or not */
				enabled: true,
				/** @prop {ModifierFn} */
				fn: computeStyle,
				/**
				* @prop {Boolean} gpuAcceleration=true
				* If true, it uses the CSS 3D transformation to position the popper.
				* Otherwise, it will use the `top` and `left` properties
				*/
				gpuAcceleration: true,
				/**
				* @prop {string} [x='bottom']
				* Where to anchor the X axis (`bottom` or `top`). AKA X offset origin.
				* Change this if your popper should grow in a direction different from `bottom`
				*/
				x: "bottom",
				/**
				* @prop {string} [x='left']
				* Where to anchor the Y axis (`left` or `right`). AKA Y offset origin.
				* Change this if your popper should grow in a direction different from `right`
				*/
				y: "right"
			},
			/**
			* Applies the computed styles to the popper element.
			*
			* All the DOM manipulations are limited to this modifier. This is useful in case
			* you want to integrate Popper.js inside a framework or view library and you
			* want to delegate all the DOM manipulations to it.
			*
			* Note that if you disable this modifier, you must make sure the popper element
			* has its position set to `absolute` before Popper.js can do its work!
			*
			* Just disable this modifier and define your own to achieve the desired effect.
			*
			* @memberof modifiers
			* @inner
			*/
			applyStyle: {
				/** @prop {number} order=900 - Index used to define the order of execution */
				order: 900,
				/** @prop {Boolean} enabled=true - Whether the modifier is enabled or not */
				enabled: true,
				/** @prop {ModifierFn} */
				fn: applyStyle,
				/** @prop {Function} */
				onLoad: applyStyleOnLoad,
				/**
				* @deprecated since version 1.10.0, the property moved to `computeStyle` modifier
				* @prop {Boolean} gpuAcceleration=true
				* If true, it uses the CSS 3D transformation to position the popper.
				* Otherwise, it will use the `top` and `left` properties
				*/
				gpuAcceleration: void 0
			}
		}
	};
	Popper = function() {
		/**
		* Creates a new Popper.js instance.
		* @class Popper
		* @param {Element|referenceObject} reference - The reference element used to position the popper
		* @param {Element} popper - The HTML / XML element used as the popper
		* @param {Object} options - Your custom options to override the ones defined in [Defaults](#defaults)
		* @return {Object} instance - The generated Popper.js instance
		*/
		function Popper(reference, popper) {
			var _this = this;
			var options = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
			classCallCheck(this, Popper);
			this.scheduleUpdate = function() {
				return requestAnimationFrame(_this.update);
			};
			this.update = debounce(this.update.bind(this));
			this.options = _extends({}, Popper.Defaults, options);
			this.state = {
				isDestroyed: false,
				isCreated: false,
				scrollParents: []
			};
			this.reference = reference && reference.jquery ? reference[0] : reference;
			this.popper = popper && popper.jquery ? popper[0] : popper;
			this.options.modifiers = {};
			Object.keys(_extends({}, Popper.Defaults.modifiers, options.modifiers)).forEach(function(name) {
				_this.options.modifiers[name] = _extends({}, Popper.Defaults.modifiers[name] || {}, options.modifiers ? options.modifiers[name] : {});
			});
			this.modifiers = Object.keys(this.options.modifiers).map(function(name) {
				return _extends({ name }, _this.options.modifiers[name]);
			}).sort(function(a, b) {
				return a.order - b.order;
			});
			this.modifiers.forEach(function(modifierOptions) {
				if (modifierOptions.enabled && isFunction(modifierOptions.onLoad)) modifierOptions.onLoad(_this.reference, _this.popper, _this.options, modifierOptions, _this.state);
			});
			this.update();
			var eventsEnabled = this.options.eventsEnabled;
			if (eventsEnabled) this.enableEventListeners();
			this.state.eventsEnabled = eventsEnabled;
		}
		createClass(Popper, [
			{
				key: "update",
				value: function update$$1() {
					return update.call(this);
				}
			},
			{
				key: "destroy",
				value: function destroy$$1() {
					return destroy.call(this);
				}
			},
			{
				key: "enableEventListeners",
				value: function enableEventListeners$$1() {
					return enableEventListeners.call(this);
				}
			},
			{
				key: "disableEventListeners",
				value: function disableEventListeners$$1() {
					return disableEventListeners.call(this);
				}
			}
		]);
		return Popper;
	}();
	/**
	* The `referenceObject` is an object that provides an interface compatible with Popper.js
	* and lets you use it as replacement of a real DOM node.<br />
	* You can use this method to position a popper relatively to a set of coordinates
	* in case you don't have a DOM node to use as reference.
	*
	* ```
	* new Popper(referenceObject, popperNode);
	* ```
	*
	* NB: This feature isn't supported in Internet Explorer 10.
	* @name referenceObject
	* @property {Function} data.getBoundingClientRect
	* A function that returns a set of coordinates compatible with the native `getBoundingClientRect` method.
	* @property {number} data.clientWidth
	* An ES6 getter that will return the width of the virtual reference element.
	* @property {number} data.clientHeight
	* An ES6 getter that will return the height of the virtual reference element.
	*/
	Popper.Utils = (typeof window !== "undefined" ? window : global).PopperUtils;
	Popper.placements = placements;
	Popper.Defaults = Defaults;
}));
//#endregion
//#region ../../node_modules/is-lite/esm/types.js
var init_types = __esmMin((() => {}));
//#endregion
//#region ../../node_modules/is-lite/esm/index.js
function getObjectType(value) {
	var objectTypeName = Object.prototype.toString.call(value).slice(8, -1);
	if (/HTML\w+Element/.test(objectTypeName)) return "HTMLElement";
	if (isObjectType(objectTypeName)) return objectTypeName;
}
function isObjectOfType(type) {
	return function(value) {
		return getObjectType(value) === type;
	};
}
function isObjectType(name) {
	return objectTypes.includes(name);
}
function isOfType(type) {
	return function(value) {
		return typeof value === type;
	};
}
function isPrimitiveType(name) {
	return primitiveTypes.includes(name);
}
function is(value) {
	if (value === null) return "null";
	switch (typeof value) {
		case "bigint": return "bigint";
		case "boolean": return "boolean";
		case "number": return "number";
		case "string": return "string";
		case "symbol": return "symbol";
		case "undefined": return "undefined";
		default:
	}
	if (is.array(value)) return "Array";
	if (is.plainFunction(value)) return "Function";
	var tagType = getObjectType(value);
	/* istanbul ignore else */
	if (tagType) return tagType;
	/* istanbul ignore next */
	return "Object";
}
var DOM_PROPERTIES_TO_CHECK, objectTypes, primitiveTypes;
var init_esm = __esmMin((() => {
	init_types();
	DOM_PROPERTIES_TO_CHECK = [
		"innerHTML",
		"ownerDocument",
		"style",
		"attributes",
		"nodeValue"
	];
	objectTypes = [
		"Array",
		"ArrayBuffer",
		"AsyncFunction",
		"AsyncGenerator",
		"AsyncGeneratorFunction",
		"Date",
		"Error",
		"Function",
		"Generator",
		"GeneratorFunction",
		"HTMLElement",
		"Map",
		"Object",
		"Promise",
		"RegExp",
		"Set",
		"WeakMap",
		"WeakSet"
	];
	primitiveTypes = [
		"bigint",
		"boolean",
		"null",
		"number",
		"string",
		"symbol",
		"undefined"
	];
	is.array = Array.isArray;
	is.arrayOf = function(target, predicate) {
		if (!is.array(target) && !is.function(predicate)) return false;
		return target.every(function(d) {
			return predicate(d);
		});
	};
	is.asyncGeneratorFunction = function(value) {
		return getObjectType(value) === "AsyncGeneratorFunction";
	};
	is.asyncFunction = isObjectOfType("AsyncFunction");
	is.bigint = isOfType("bigint");
	is.boolean = function(value) {
		return value === true || value === false;
	};
	is.date = isObjectOfType("Date");
	is.defined = function(value) {
		return !is.undefined(value);
	};
	is.domElement = function(value) {
		return is.object(value) && !is.plainObject(value) && value.nodeType === 1 && is.string(value.nodeName) && DOM_PROPERTIES_TO_CHECK.every(function(property) {
			return property in value;
		});
	};
	is.empty = function(value) {
		return is.string(value) && value.length === 0 || is.array(value) && value.length === 0 || is.object(value) && !is.map(value) && !is.set(value) && Object.keys(value).length === 0 || is.set(value) && value.size === 0 || is.map(value) && value.size === 0;
	};
	is.error = isObjectOfType("Error");
	is.function = isOfType("function");
	is.generator = function(value) {
		return is.iterable(value) && is.function(value.next) && is.function(value.throw);
	};
	is.generatorFunction = isObjectOfType("GeneratorFunction");
	is.instanceOf = function(instance, class_) {
		if (!instance || !class_) return false;
		return Object.getPrototypeOf(instance) === class_.prototype;
	};
	is.iterable = function(value) {
		return !is.nullOrUndefined(value) && is.function(value[Symbol.iterator]);
	};
	is.map = isObjectOfType("Map");
	is.nan = function(value) {
		return Number.isNaN(value);
	};
	is.null = function(value) {
		return value === null;
	};
	is.nullOrUndefined = function(value) {
		return is.null(value) || is.undefined(value);
	};
	is.number = function(value) {
		return isOfType("number")(value) && !is.nan(value);
	};
	is.numericString = function(value) {
		return is.string(value) && value.length > 0 && !Number.isNaN(Number(value));
	};
	is.object = function(value) {
		return !is.nullOrUndefined(value) && (is.function(value) || typeof value === "object");
	};
	is.oneOf = function(target, value) {
		if (!is.array(target)) return false;
		return target.indexOf(value) > -1;
	};
	is.plainFunction = isObjectOfType("Function");
	is.plainObject = function(value) {
		if (getObjectType(value) !== "Object") return false;
		var prototype = Object.getPrototypeOf(value);
		return prototype === null || prototype === Object.getPrototypeOf({});
	};
	is.primitive = function(value) {
		return is.null(value) || isPrimitiveType(typeof value);
	};
	is.promise = isObjectOfType("Promise");
	is.propertyOf = function(target, key, predicate) {
		if (!is.object(target) || !key) return false;
		var value = target[key];
		if (is.function(predicate)) return predicate(value);
		return is.defined(value);
	};
	is.regexp = isObjectOfType("RegExp");
	is.set = isObjectOfType("Set");
	is.string = isOfType("string");
	is.symbol = isOfType("symbol");
	is.undefined = isOfType("undefined");
	is.weakMap = isObjectOfType("WeakMap");
	is.weakSet = isObjectOfType("WeakSet");
}));
//#endregion
export { init_dist as a, require_memoizerific as c, curriedTransparentize$1 as d, init_polished_esm as f, init_popper as i, curriedDarken$1 as l, is as n, src_default as o, require_prop_types as p, Popper as r, init_esm$1 as s, init_esm as t, curriedLighten$1 as u };
