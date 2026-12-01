/*!
 * KoliBri - The accessible HTML-Standard
 */
import { a as __rest } from './tslib.es6-QNbPBOk5.js';
import { h, F as Fragment } from './index-Bbr6Os1b.js';
import './common-BdSzSIXg.js';
import { i as isMsgDefinedAndInputTouched, g as getMsgType, c as getDefaultInputProps } from './api-D0RNr-zh.js';
import { e as clsx, g as getBlockBem } from './props-from-config-BOUcpF7e.js';
import { a as createRelatedUniqueId } from './dev.utils-B0t4rcBV.js';

const InputFC = (props) => {
    const { class: classNames, msg, required, disabled, touched, readonly, ariaDescribedBy, hideLabel, label, suggestions, value } = props, other = __rest(props, ["class", "msg", "required", "disabled", "touched", "readonly", "ariaDescribedBy", "hideLabel", "label", "suggestions", "value"]);
    const inputProps = Object.assign(Object.assign({ class: clsx(getBlockBem('kol-input')(Object.assign({ disabled: Boolean(disabled), required: Boolean(required), touched: Boolean(touched), readonly: Boolean(readonly) }, (isMsgDefinedAndInputTouched(msg, touched) ? { [getMsgType(msg)]: true } : {}))), classNames), required: required, disabled: disabled, readonly: readonly, type: 'text', list: suggestions && typeof other.id === 'string' ? createRelatedUniqueId(other.id, 'list') : undefined }, getDefaultInputProps({ ariaDescribedBy, hideLabel, label })), other);
    return (h(Fragment, null, h("input", Object.assign({}, inputProps, { value: value })), suggestions));
};

export { InputFC as I };
