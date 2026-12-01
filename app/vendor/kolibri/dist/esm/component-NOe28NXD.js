/*!
 * KoliBri - The accessible HTML-Standard
 */
import { h, F as Fragment } from './index-Bbr6Os1b.js';
import { t as translate } from './i18n-BLkzMf6D.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { c as createPropDefinition, n as normalizeBoolean, b as normalizeString, r as resolveFcProps, B as BemRootNodeFC } from './props-from-config-BOUcpF7e.js';
import './common-BdSzSIXg.js';
import { l as labelProp } from './label-BQVd3bkc.js';

const showProp = createPropDefinition('show', false, normalizeBoolean);

const spinVariantOptions = ['dot', 'cycle', 'none'];
const variantSpinProp = createPropDefinition('variant', 'dot', (value) => {
    const str = normalizeString(value);
    if (spinVariantOptions.includes(str)) {
        return str;
    }
    throw new Error(`Invalid spin variant: ${str}`);
}, () => true);

const spinPropsConfig = {
    optional: [labelProp, showProp, variantSpinProp],
};

const spinBem = bem.forBlock('kol-spin');
const BEM_CLASS_SPIN__LOADER = spinBem('loader');
const DOT_ELEMENTS = ['1', '2', '3', 'neutral'];
function renderSpinVariant(variant) {
    switch (variant) {
        case 'cycle':
            return h("span", { class: BEM_CLASS_SPIN__LOADER });
        case 'none':
            return h("slot", { name: "expert" });
        default:
            return DOT_ELEMENTS.map((element) => h("span", { class: spinBem('spinner-element', { [element]: true }) }));
    }
}
const SpinFC = (props) => {
    const { show, label, variant } = resolveFcProps(spinPropsConfig, props);
    return (h(BemRootNodeFC, { block: "kol-spin" }, show ? (h(Fragment, null, h("span", { class: spinBem('spinner', { [variant]: true }) }, renderSpinVariant(variant)), h("span", { "aria-busy": "true", class: "visually-hidden", role: "alert" }, label || translate('kol-action-running')))) : (h("span", { "aria-busy": "false", class: "visually-hidden", role: "alert" }, label || translate('kol-action-done')))));
};

export { SpinFC as S, showProp as a, spinPropsConfig as s, variantSpinProp as v };
