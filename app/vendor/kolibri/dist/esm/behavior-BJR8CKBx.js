/*!
 * KoliBri - The accessible HTML-Standard
 */
import { a as createRelatedUniqueId } from './dev.utils-B0t4rcBV.js';
import './common-BdSzSIXg.js';
import { c as createPropDefinition, n as normalizeBoolean, D as normalizeNumber, b as normalizeString, i as isEnumOption } from './props-from-config-BOUcpF7e.js';
import { B as BaseBehavior } from './behavior-B6y5Gofe.js';
import { t as translate } from './i18n-BLkzMf6D.js';

const hasCounterProp = createPropDefinition('hasCounter', false, normalizeBoolean);

const maxLengthProp = createPropDefinition('maxLength', undefined, normalizeNumber, (value) => value >= 0);

const MAX_LENGTH_BEHAVIOR_OPTIONS = ['hard', 'soft'];
function normalizeMaxLengthBehavior(value) {
    const str = normalizeString(value);
    if (isEnumOption(str, MAX_LENGTH_BEHAVIOR_OPTIONS)) {
        return str;
    }
    throw new Error(`Invalid max length behavior: ${str}`);
}
const maxLengthBehaviorProp = createPropDefinition('maxLengthBehavior', 'hard', normalizeMaxLengthBehavior);

const counterPropsConfig = {
    optional: [hasCounterProp, maxLengthProp, maxLengthBehaviorProp],
};

const getCounterVisualText = (maxLengthBehavior, maxLength, currentLength) => {
    if (typeof maxLength !== 'number') {
        return translate('kol-character-counter-current', { placeholders: { current: String(currentLength) } });
    }
    if (maxLengthBehavior === 'soft') {
        const remaining = maxLength - currentLength;
        return remaining < 0
            ? translate('kol-character-limit-exceeded', { placeholders: { over: String(Math.abs(remaining)) } })
            : translate('kol-character-limit-remaining', { placeholders: { remaining: String(remaining) } });
    }
    return translate('kol-character-counter-current-of-max', { placeholders: { current: String(currentLength), max: String(maxLength) } });
};
const getCounterAriaText = (maxLengthBehavior, maxLength, currentLength) => {
    if (typeof maxLength !== 'number') {
        return translate('kol-character-counter-current', { placeholders: { current: String(currentLength) } });
    }
    if (maxLengthBehavior === 'soft') {
        const remaining = maxLength - currentLength;
        return remaining < 0
            ? translate('kol-character-limit-exceeded', { placeholders: { over: String(Math.abs(remaining)) } })
            : translate('kol-character-limit-remaining', { placeholders: { remaining: String(remaining) } });
    }
    return translate('kol-character-counter-current-of-max-aria', { placeholders: { current: String(currentLength), max: String(maxLength) } });
};
const getCounterMaxText = (maxLengthBehavior, maxLength, currentLength) => {
    if (maxLengthBehavior === 'hard' && typeof maxLength === 'number' && currentLength >= maxLength) {
        return translate('kol-character-counter-max-aria');
    }
    return '';
};

const isCharacterInputKey = (event) => event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey;
const REANNOUNCE_MARKER = ' ';
const ARIA_DEBOUNCE_MS = 1000;
class CounterBehavior extends BaseBehavior {
    constructor(stateAccess) {
        super(stateAccess, counterPropsConfig);
        this.reannounceToggle = false;
        this.setVisualRef = (el) => {
            this.visualSpan = el;
        };
        this.setAriaRef = (el) => {
            this.ariaSpan = el;
        };
        this.handleKeyDown = (event, currentLength) => {
            const { maxLength, maxLengthBehavior } = this.getLimit();
            if (maxLengthBehavior !== 'hard' || typeof maxLength !== 'number' || currentLength < maxLength)
                return;
            if (!isCharacterInputKey(event))
                return;
            this.retriggerAria(currentLength);
        };
    }
    componentWillLoad(props) {
        this.watchHasCounter(props.hasCounter);
        this.watchMaxLength(props.maxLength);
        this.watchMaxLengthBehavior(props.maxLengthBehavior);
    }
    watchHasCounter(value) {
        hasCounterProp.apply(value, (v) => this.setRenderProp('hasCounter', v));
    }
    watchMaxLength(value) {
        maxLengthProp.apply(value, (v) => this.setRenderProp('maxLength', v));
    }
    watchMaxLengthBehavior(value) {
        maxLengthBehaviorProp.apply(value, (v) => this.setRenderProp('maxLengthBehavior', v));
    }
    hasCounter() {
        return this.getRenderProp('hasCounter') === true;
    }
    hasSoftLimit() {
        const { maxLength, maxLengthBehavior } = this.getLimit();
        return typeof maxLength === 'number' && maxLengthBehavior === 'soft';
    }
    getMaxLengthAttribute() {
        const { maxLength, maxLengthBehavior } = this.getLimit();
        return maxLengthBehavior === 'hard' ? maxLength : undefined;
    }
    getCounterProps() {
        if (!this.hasCounter()) {
            return undefined;
        }
        const { maxLength, maxLengthBehavior } = this.getLimit();
        return { maxLength, maxLengthBehavior, visualRef: this.setVisualRef, ariaRef: this.setAriaRef };
    }
    getCharacterLimitHintId(id) {
        return typeof this.getRenderProp('maxLength') === 'number' && !this.hasCounter() ? createRelatedUniqueId(id, 'character-limit-hint') : undefined;
    }
    update(currentLength) {
        const limit = this.getLimit();
        this.updateVisual(currentLength, limit);
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => this.updateAria(currentLength, limit), ARIA_DEBOUNCE_MS);
    }
    updateImmediate(currentLength) {
        const limit = this.getLimit();
        this.updateVisual(currentLength, limit);
        clearTimeout(this.debounceTimer);
        this.updateAria(currentLength, limit);
    }
    retriggerAria(currentLength) {
        if (!this.ariaSpan)
            return;
        const limit = this.getLimit();
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => this.updateAria(currentLength, limit, true), ARIA_DEBOUNCE_MS);
    }
    destroy() {
        clearTimeout(this.debounceTimer);
    }
    getLimit() {
        return { maxLength: this.getRenderProp('maxLength'), maxLengthBehavior: this.getRenderProp('maxLengthBehavior') };
    }
    updateVisual(currentLength, { maxLength, maxLengthBehavior }) {
        if (!this.visualSpan)
            return;
        this.visualSpan.innerText = getCounterVisualText(maxLengthBehavior, maxLength, currentLength);
        this.visualSpan.classList.toggle('kol-form-field__counter--exceeded', maxLengthBehavior === 'soft' && typeof maxLength === 'number' && currentLength > maxLength);
    }
    updateAria(currentLength, { maxLength, maxLengthBehavior }, forceReannounce = false) {
        if (!this.ariaSpan)
            return;
        let text = [getCounterAriaText(maxLengthBehavior, maxLength, currentLength), getCounterMaxText(maxLengthBehavior, maxLength, currentLength)]
            .filter(Boolean)
            .join(' ');
        if (forceReannounce) {
            this.reannounceToggle = !this.reannounceToggle;
            if (this.reannounceToggle) {
                text += REANNOUNCE_MARKER;
            }
        }
        this.ariaSpan.innerText = text;
    }
}

export { CounterBehavior as C };
