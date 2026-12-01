/*!
 * KoliBri - The accessible HTML-Standard
 */
import { F as isStyle, D as isString, j as isObject, p as parseJson } from './common-BdSzSIXg.js';
import { c as createPropDefinition, B as BemRootNodeFC, e as clsx } from './props-from-config-BOUcpF7e.js';
import { h } from './index-Bbr6Os1b.js';
import { B as ButtonFC } from './component-CNgECeRi.js';
import { I as IconFC } from './component-bIIx1x7q.js';
import { a as __rest } from './tslib.es6-QNbPBOk5.js';
import { i as isMsgDefinedAndInputTouched, g as getMsgType } from './api-D0RNr-zh.js';
import { b as bem } from './bem-registry-SKACeCny.js';

const mapCustomIcon = (state, alignment, icon) => {
    if (isObject(icon)) {
        state[alignment] = icon;
    }
    else if (isString(icon, 1)) {
        state[alignment] = {
            icon: icon,
        };
    }
};
const mapIconProp2State = (icon) => {
    let state = {};
    if (isString(icon, 1)) {
        state = {
            left: {
                icon: icon,
            },
        };
    }
    else if (typeof icon === 'object' && icon !== null) {
        mapCustomIcon(state, 'top', icon.top);
        mapCustomIcon(state, 'right', icon.right);
        mapCustomIcon(state, 'bottom', icon.bottom);
        mapCustomIcon(state, 'left', icon.left);
    }
    return state;
};
const isIcon = (value) => typeof value === 'object' &&
    value !== null &&
    (typeof value.style === 'undefined' || isStyle(value.style)) &&
    (typeof value.label === 'undefined' || isString(value.label)) &&
    isString(value.icon, 1);

const isIconPosition = (value) => isString(value, 0) || isIcon(value);
function normalizeHorizontalIcons(value) {
    let parsed = value;
    if (typeof value === 'string') {
        try {
            parsed = parseJson(value);
        }
        catch (_a) {
        }
    }
    if (isString(parsed, 1)) {
        return mapIconProp2State(parsed);
    }
    if (typeof parsed === 'object' && parsed !== null) {
        const icons = parsed;
        if (Object.keys(icons).length === 0 || ['left', 'right', 'top', 'bottom'].some((position) => isIconPosition(icons[position]))) {
            return mapIconProp2State(parsed);
        }
    }
    throw new Error(`Invalid icons: ${typeof value}`);
}
const horizontalIconsProp = createPropDefinition('icons', {}, normalizeHorizontalIcons);

const renderIcon = (icon) => {
    var _a;
    if (!icon) {
        return null;
    }
    return typeof icon === 'string' ? (h(IconFC, { class: "kol-input-container__icon", icons: icon, label: "" })) : (h(IconFC, { class: "kol-input-container__icon", icons: icon.icon, label: (_a = icon.label) !== null && _a !== void 0 ? _a : '', style: icon.style }));
};
const getInputAdornments = ({ icons, smartButton, startAdornment, endAdornment, }) => ({
    startAdornment: [startAdornment !== null && startAdornment !== void 0 ? startAdornment : null, renderIcon(icons === null || icons === void 0 ? void 0 : icons.left)].filter(Boolean),
    endAdornment: [smartButton ? h(ButtonFC, Object.assign({}, smartButton)) : null, renderIcon(icons === null || icons === void 0 ? void 0 : icons.right), endAdornment !== null && endAdornment !== void 0 ? endAdornment : null].filter(Boolean),
});

const inputContainerBem = bem.forBlock('kol-input-container');
const InputAdornmentFC = (_a, children) => {
    var { position = 'start', class: className } = _a, other = __rest(_a, ["position", "class"]);
    return (h("div", Object.assign({ class: clsx(inputContainerBem('adornment', { [position]: true }), className) }, other), children));
};
function hasItems(items) {
    if (!items) {
        return false;
    }
    return Array.isArray(items) ? items.length > 0 : Boolean(items);
}
const InputContainerFC = (props, children) => {
    const { class: classNames, startAdornment, endAdornment, disabled, msg, touched } = props, other = __rest(props, ["class", "startAdornment", "endAdornment", "disabled", "msg", "touched"]);
    const withAdornments = hasItems(startAdornment) || hasItems(endAdornment);
    return (h(BemRootNodeFC, Object.assign({ block: "kol-input-container", modifiers: Object.assign({ disabled: Boolean(disabled) }, (isMsgDefinedAndInputTouched(msg, touched) ? { [getMsgType(msg)]: true } : {})), class: classNames }, other), withAdornments && h(InputAdornmentFC, { position: "start" }, startAdornment), h("div", { class: inputContainerBem('container') }, children), withAdornments && h(InputAdornmentFC, { position: "end" }, endAdornment)));
};

export { InputContainerFC as I, getInputAdornments as g, horizontalIconsProp as h };
