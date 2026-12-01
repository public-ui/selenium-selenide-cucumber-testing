/*!
 * KoliBri - The accessible HTML-Standard
 */
import { a as __rest } from './tslib.es6-QNbPBOk5.js';
import { h } from './index-Bbr6Os1b.js';
import './common-BdSzSIXg.js';
import { s as showExpertSlot, b as buildBadgeTextString } from './component-hiabKVP3.js';
import { a as FormFieldHintFC, g as getMsgType, b as FormFieldLabelFC, i as isMsgDefinedAndInputTouched } from './api-D0RNr-zh.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { a as createRelatedUniqueId } from './dev.utils-B0t4rcBV.js';
import { B as BemRootNodeFC } from './props-from-config-BOUcpF7e.js';
import { T as TooltipFC } from './component-B8UMedaK.js';

const fieldControlBem = bem.forBlock('kol-field-control');
const isFieldControlLabelShownAsTooltip = ({ hideLabel, label, renderNoTooltip, }) => !renderNoTooltip && !showExpertSlot(label) && hideLabel === true;
const FieldControlFC = (props, children) => {
    const { class: classNames, id, label, hint, hideLabel, labelAlign, infoPopover, accessKey, shortKey, tooltipAlign, disabled, msg, touched, required, readOnly, renderNoHint, renderNoTooltip, labelProps, refInput, refTooltip } = props, other = __rest(props, ["class", "id", "label", "hint", "hideLabel", "labelAlign", "infoPopover", "accessKey", "shortKey", "tooltipAlign", "disabled", "msg", "touched", "required", "readOnly", "renderNoHint", "renderNoTooltip", "labelProps", "refInput", "refTooltip"]);
    const hasExpertSlot = showExpertSlot(label);
    const showTooltip = isFieldControlLabelShownAsTooltip({ hideLabel, label, renderNoTooltip });
    const badgeText = buildBadgeTextString(accessKey, shortKey);
    const showMsg = isMsgDefinedAndInputTouched(msg, touched);
    const renderInput = () => (h("div", { class: fieldControlBem('input'), ref: refInput }, children));
    const renderTooltip = () => showTooltip ? (h("div", { class: "kol-form-field__tooltip" }, h(TooltipFC, { badgeText: badgeText || '', label: label, align: tooltipAlign, id: createRelatedUniqueId(id, 'label'), refFloating: refTooltip }))) : null;
    const renderLabel = () => (h(FormFieldLabelFC, Object.assign({}, labelProps, { id: id, baseClassName: "kol-field-control", class: hideLabel ? 'kol-field-control__label--visually-hidden' : undefined, omitId: showTooltip, hasExpertSlot: hasExpertSlot, label: label, accessKey: accessKey, shortKey: shortKey, infoPopover: infoPopover })));
    return (h(BemRootNodeFC, Object.assign({ block: "kol-field-control", modifiers: Object.assign(Object.assign({ disabled: Boolean(disabled), required: Boolean(required), touched: Boolean(touched), 'hide-label': Boolean(hideLabel), 'read-only': Boolean(readOnly) }, (showMsg ? { [getMsgType(msg)]: true } : {})), { 'label-align-left': labelAlign === 'left', 'label-align-right': labelAlign === 'right' }), class: classNames }, other), labelAlign === 'left' ? [renderLabel(), renderInput(), renderTooltip()] : [renderInput(), renderTooltip(), renderLabel()], !renderNoHint && h(FormFieldHintFC, { baseClassName: "kol-field-control", id: id, hint: hint })));
};

export { FieldControlFC as F, isFieldControlLabelShownAsTooltip as i };
