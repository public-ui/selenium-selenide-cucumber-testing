/*!
 * KoliBri - The accessible HTML-Standard
 */
import { c as createPropDefinition, n as normalizeBoolean, g as getBlockBem } from './props-from-config-BOUcpF7e.js';
import { h } from './index-Bbr6Os1b.js';
import { a as createRelatedUniqueId } from './dev.utils-B0t4rcBV.js';
import { B as BaseFormFieldWebComponent } from './api-D0RNr-zh.js';
import { b as bem } from './bem-registry-SKACeCny.js';

const hasClearButtonProp = createPropDefinition('hasClearButton', true, normalizeBoolean);

const optionsGroupBem = getBlockBem('kol-custom-suggestions-options-group');
const optionBem = getBlockBem('kol-custom-suggestions-option');
const CustomSuggestionsOptionsGroupFC = ({ 'aria-labelledby': ariaLabelledBy, blockSuggestionMouseOver, onKeyDown, style, hidden, id }, children) => (h("ul", { "aria-labelledby": ariaLabelledBy, id: id, role: "listbox", style: style, class: optionsGroupBem({ 'cursor-hidden': blockSuggestionMouseOver, open: !hidden }), hidden: hidden, onKeyDown: onKeyDown }, children));
const highlightSearchTerm = (text, searchTerm) => {
    if (!(searchTerm === null || searchTerm === void 0 ? void 0 : searchTerm.trim()))
        return text;
    const regex = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, partIndex) => (partIndex % 2 === 1 ? h("mark", null, part) : part));
};
const CustomSuggestionsOptionFC = ({ disabled, id, index, ref, selected, onClick, onMouseOver, onFocus, onKeyDown, option, searchTerm, }) => (h("li", { id: id, key: `-${index}`, ref: ref, "data-index": index, tabIndex: -1, role: "option", "aria-selected": selected ? 'true' : undefined, "aria-disabled": disabled ? 'true' : undefined, onClick: onClick, onMouseOver: onMouseOver, onFocus: onFocus, class: optionBem({ disabled: Boolean(disabled) }), onKeyDown: onKeyDown }, h("span", null, highlightSearchTerm(String(option), searchTerm || ''))));

class BaseListboxWebComponent extends BaseFormFieldWebComponent {
    constructor() {
        super(...arguments);
        this.focusedIndex = -1;
        this.clearButtonFocused = false;
        this.optionRefs = [];
        this.handleClearButtonFocus = () => {
            this.clearButtonFocused = true;
        };
        this.handleClearButtonBlur = () => {
            this.clearButtonFocused = false;
        };
    }
    getOptionId(index) {
        return createRelatedUniqueId(this.id, `option-${index}`);
    }
    getActiveDescendant() {
        return this.isOpen && this.focusedIndex >= 0 ? this.getOptionId(this.focusedIndex) : undefined;
    }
    focusOption(index) {
        var _a;
        this.focusedIndex = index;
        (_a = this.optionRefs[index]) === null || _a === void 0 ? void 0 : _a.focus();
    }
    moveFocusWrapping(delta) {
        let index = this.focusedIndex + delta;
        const count = this.getOptionCount();
        if (index >= count) {
            index = 0;
        }
        if (index < 0) {
            index = count - 1;
        }
        this.focusOption(index);
    }
    moveFocusSkippingDisabled(delta, searchStep, isDisabled) {
        const count = this.getOptionCount();
        let index = this.focusedIndex + delta;
        for (let iteration = 0; iteration < count; iteration++) {
            if (index >= count) {
                index = 0;
            }
            if (index < 0) {
                index = count - 1;
            }
            if (!isDisabled(index)) {
                this.focusOption(index);
                return;
            }
            index += searchStep;
        }
    }
    handleListboxEvent(event, isOpen, callback) {
        var _a;
        event.preventDefault();
        if (isOpen !== undefined) {
            this.isOpen = isOpen;
            if (!isOpen) {
                (_a = this.ctaRef.el) === null || _a === void 0 ? void 0 : _a.focus();
            }
        }
        callback === null || callback === void 0 ? void 0 : callback();
    }
    handleListboxKeyDown(event) {
        var _a, _b;
        switch (event.key) {
            case 'Down':
            case 'ArrowDown':
                this.blockSuggestionMouseOver = true;
                this.handleListboxEvent(event, true, () => this.moveFocus(1));
                break;
            case 'Up':
            case 'ArrowUp': {
                this.blockSuggestionMouseOver = true;
                const wasOpen = this.isOpen;
                this.handleListboxEvent(event, true, () => (wasOpen ? this.moveFocus(-1, -1) : this.focusLastOption()));
                break;
            }
            case 'Tab':
                if (this.isOpen) {
                    this.isOpen = false;
                    (_a = this.ctaRef.el) === null || _a === void 0 ? void 0 : _a.focus();
                }
                break;
            case 'Esc':
            case 'Escape':
                if (this.isOpen) {
                    event.preventDefault();
                    this.isOpen = false;
                    (_b = this.ctaRef.el) === null || _b === void 0 ? void 0 : _b.focus();
                }
                break;
            case ' ':
            case 'Enter':
            case 'NumpadEnter':
                this.handleConfirmKey(event);
                break;
            case 'Home':
                if (this.isOpen) {
                    this.blockSuggestionMouseOver = true;
                    this.handleListboxEvent(event, undefined, () => this.focusFirstOption());
                }
                break;
            case 'End':
                if (this.isOpen) {
                    this.blockSuggestionMouseOver = true;
                    this.handleListboxEvent(event, undefined, () => this.focusLastOption());
                }
                break;
            case 'PageUp':
                this.blockSuggestionMouseOver = true;
                this.handleListboxEvent(event, undefined, () => this.isOpen && this.moveFocus(-10));
                break;
            case 'PageDown':
                this.blockSuggestionMouseOver = true;
                this.handleListboxEvent(event, undefined, () => this.isOpen && this.moveFocus(10, -1));
                break;
        }
    }
    handleListboxMouseMove() {
        this.blockSuggestionMouseOver = false;
    }
}

const GROUP_CLASSES = {
    'kol-combobox': bem.forBlock('kol-combobox')('group'),
    'kol-single-select': bem.forBlock('kol-single-select')('group'),
};
const ListboxGroupFC = ({ block }, children) => h("div", { class: GROUP_CLASSES[block] }, children);

export { BaseListboxWebComponent as B, CustomSuggestionsOptionFC as C, ListboxGroupFC as L, CustomSuggestionsOptionsGroupFC as a, hasClearButtonProp as h };
