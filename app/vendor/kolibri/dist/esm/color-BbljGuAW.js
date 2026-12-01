/*!
 * KoliBri - The accessible HTML-Standard
 */
import { p as parseJson } from './common-BdSzSIXg.js';
import { c as createPropDefinition } from './props-from-config-BOUcpF7e.js';
import { c as createContrastColorPair } from './contrast-DtK0a6X2.js';

const HEX_REGEX = /^#((\d|[a-f]){8}|(\d|[a-f]){6}|(\d|[a-f]){3,4})$/i;
function isHexString(value) {
    return HEX_REGEX.test(value);
}
function normalizer(value) {
    if (typeof value === 'string' && isHexString(value)) {
        const colors = createContrastColorPair(value);
        return {
            backgroundColor: colors.background,
            foregroundColor: colors.foreground,
        };
    }
    const candidate = typeof value === 'string' ? parseJson(value) : value;
    if (Array.isArray(candidate)) {
        const [background, foreground] = candidate;
        if (typeof background === 'string' && typeof foreground === 'string' && isHexString(background) && isHexString(foreground)) {
            const colors = createContrastColorPair({ background, foreground });
            return {
                backgroundColor: colors.background,
                foregroundColor: colors.foreground,
            };
        }
    }
    if (typeof candidate === 'object' && candidate) {
        const colorPair = candidate;
        if (typeof colorPair.backgroundColor === 'string' &&
            typeof colorPair.foregroundColor === 'string' &&
            isHexString(colorPair.backgroundColor) &&
            isHexString(colorPair.foregroundColor)) {
            const colors = createContrastColorPair({
                background: colorPair.backgroundColor,
                foreground: colorPair.foregroundColor,
            });
            return {
                backgroundColor: colors.background,
                foregroundColor: colors.foreground,
            };
        }
    }
    throw new Error(`Invalid color ${value}`);
}
function validator(value) {
    return isHexString(value.foregroundColor) && isHexString(value.backgroundColor);
}
const colorProp = createPropDefinition('color', {
    backgroundColor: '#d3d3d3',
    foregroundColor: '#3f3f3f',
}, normalizer, validator);

export { colorProp as c };
