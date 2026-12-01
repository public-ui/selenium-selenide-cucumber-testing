/*!
 * KoliBri - The accessible HTML-Standard
 */
import { h } from './index-Bbr6Os1b.js';
import { t as translate } from './i18n-BLkzMf6D.js';
import { p as parseJson, S as STATE_CHANGE_EVENT } from './common-BdSzSIXg.js';
import { c as createPropDefinition, F as normalizeNumberType, a as createCallbacksPropDefinition, B as BemRootNodeFC, r as resolveFcProps, t as trimLabel, d as buildDefaultPropsFromConfig } from './props-from-config-BOUcpF7e.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { B as ButtonFC } from './component-CNgECeRi.js';
import { d as dispatchDomEvent, K as KolEvent } from './events-CRHxtwup.js';
import { r as removeNavLabel, a as addNavLabel } from './unique-nav-labels-BV-M3fPR.js';
import { g as customClassProp, e as tooltipAlignProp } from './component-DEwcJKDA.js';
import { l as labelProp } from './label-BQVd3bkc.js';
import { c as createButtonItem } from './item-hsQoejqZ.js';
import { c as createItemPool } from './item-pool-BOxAYePG.js';
import { c as createUniqueId } from './dev.utils-B0t4rcBV.js';
import { c as createCtaRef } from './element-interaction-sGYdEpmv.js';
import { B as BaseSelectWebComponent, s as selectPropsConfig } from './base-web-component-CdSFFCst.js';

const boundaryCountProp = createPropDefinition('boundaryCount', 1, (value) => Math.max(0, value));

const pageProp = createPropDefinition('page', 0, normalizeNumberType);

const pageSizeProp = createPropDefinition('pageSize', 1, normalizeNumberType);

const OBJECT_OBJECT = /^\[object Object\]$/;
function normalizePageSizeOptions(value) {
    if (value === '' || (typeof value === 'string' && OBJECT_OBJECT.test(value))) {
        throw new Error('Unreflected page size options');
    }
    const parsed = typeof value === 'string' ? parseJson(value) : value;
    if (Array.isArray(parsed) && parsed.every((item) => typeof item === 'number')) {
        return parsed.map((size) => ({ label: `${size}`, value: size }));
    }
    throw new Error('Invalid page size options');
}
const pageSizeOptionsProp = createPropDefinition('pageSizeOptions', [], normalizePageSizeOptions);

const paginationCallbacksProp = createCallbacksPropDefinition();

const BUTTONS = ['first', 'last', 'next', 'previous'];
const allButtons = (shown) => ({ first: shown, last: shown, next: shown, previous: shown });
function normalizeHasButtons(value) {
    if (typeof value === 'boolean') {
        return allButtons(value);
    }
    if (typeof value === 'object' && value !== null) {
        const buttons = {};
        BUTTONS.forEach((button) => {
            const shown = value[button];
            if (typeof shown === 'boolean') {
                buttons[button] = shown;
            }
        });
        return buttons;
    }
    if (typeof value === 'string') {
        const parsed = parseJson(value);
        return typeof parsed === 'object' && parsed !== null ? normalizeHasButtons(parsed) : allButtons(false);
    }
    throw new Error('Invalid pagination buttons');
}
const paginationHasButtonsProp = createPropDefinition('hasButtons', allButtons(true), normalizeHasButtons);

const paginationMaxProp = createPropDefinition('max', 0, normalizeNumberType);

const siblingCountProp = createPropDefinition('siblingCount', 1, (value) => Math.max(0, value));

const paginationPropsConfig = {
    required: [labelProp, pageProp, paginationCallbacksProp, paginationMaxProp],
    optional: [boundaryCountProp, customClassProp, pageSizeOptionsProp, pageSizeProp, paginationHasButtonsProp, siblingCountProp, tooltipAlignProp],
};

const getPageCount = (max, pageSize = 1) => Math.ceil(max / pageSize);
const clampPage = (page, pageSize, max) => {
    if (max > 0) {
        const count = getPageCount(max, pageSize);
        if (count > 0) {
            if (page > count) {
                return count;
            }
            if (page < 1) {
                return 1;
            }
        }
    }
    return undefined;
};
const resolvePageSize = (pageSize, options) => {
    var _a, _b;
    if (options.length > 0) {
        return (_b = (_a = options.find((option) => option.value === pageSize)) === null || _a === void 0 ? void 0 : _a.value) !== null && _b !== void 0 ? _b : options[0].value;
    }
    return pageSize;
};
const getPageItems = (page, count, boundaryCount, siblingCount) => {
    const items = [];
    let afterPage = false;
    for (let item = 1; item <= count; item++) {
        if (item <= boundaryCount || item > count - boundaryCount || (item >= page - siblingCount && item <= page + siblingCount)) {
            afterPage = true;
            items.push({ page: item, selected: item === page });
        }
        else if (afterPage) {
            afterPage = false;
            items.push('separator');
        }
        else {
            items.push(null);
        }
    }
    return items;
};
const getVisibleRange = (page, pageSize, max) => {
    const highest = page * pageSize;
    return {
        start: Math.max(0, (page - 1) * pageSize + 1),
        end: max < highest ? max : highest,
    };
};

const paginationBem = bem.forBlock('kol-pagination');
const leftDoubleArrowIcon = { left: 'kolicon-chevron-double-left' };
const leftSingleArrowIcon = { left: 'kolicon-chevron-left' };
const rightSingleArrowIcon = { right: 'kolicon-chevron-right' };
const rightDoubleArrowIcon = { right: 'kolicon-chevron-double-right' };
const userLanguage = ((language) => (language.includes('-') ? language : `${language}-${language.toUpperCase()}`))(navigator.language || 'de-DE');
const NUMBER_FORMATTER = new Intl.NumberFormat(userLanguage, {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
});
const PaginationContentFC = (props) => {
    const { boundaryCount, customClass, getButtonFcProps, handlePageClick, hasButtons, label, max, navigationCallbacks, page, pageSize, pageSizeOptions, renderPageSizeSelect, siblingCount, tooltipAlign, } = resolveFcProps(paginationPropsConfig, props);
    const count = getPageCount(max, pageSize);
    const { start, end } = getVisibleRange(page, pageSize, max);
    const navigationButton = (position, icons, buttonLabel, disabled) => (h("li", null, h(ButtonFC, Object.assign({}, getButtonFcProps(`navigation-${position}`, {
        _customClass: customClass,
        _disabled: disabled,
        _icons: icons,
        _hideLabel: true,
        _label: buttonLabel,
        _on: navigationCallbacks[position],
        _tooltipAlign: tooltipAlign,
    }, { class: paginationBem('button', { [position]: true }) })))));
    const pageButton = (item, selected) => {
        const pageText = NUMBER_FORMATTER.format(item);
        const ariaDescription = `${translate('kol-page')} ${pageText}`;
        return (h("li", { key: `page-${item}` }, selected ? (h(ButtonFC, Object.assign({}, getButtonFcProps(`page-${item}`, { _ariaDescription: ariaDescription, _customClass: customClass, _label: pageText }, { 'aria-current': 'page', class: `${paginationBem('button', { selected: true })} selected` })))) : (h(ButtonFC, Object.assign({}, getButtonFcProps(`page-${item}`, {
            _ariaDescription: ariaDescription,
            _customClass: customClass,
            _label: pageText,
            _on: { onClick: (event) => handlePageClick(event, item) },
        }, { class: paginationBem('button', { numbers: true }) }))))));
    };
    return [
        h("span", { role: "status", "aria-live": "polite", class: paginationBem('entries') }, translate('kol-table-visible-range', {
            placeholders: {
                start: NUMBER_FORMATTER.format(start),
                end: NUMBER_FORMATTER.format(end),
                total: NUMBER_FORMATTER.format(max),
            },
        })),
        h("nav", { class: paginationBem('navigation'), "aria-label": trimLabel(label) }, h("ul", { class: paginationBem('navigation-list') }, hasButtons.first && navigationButton('first', leftDoubleArrowIcon, translate('kol-page-first'), page <= 1), hasButtons.previous && navigationButton('previous', leftSingleArrowIcon, translate('kol-page-back'), page <= 1), getPageItems(page, count, boundaryCount, siblingCount).map((item, index) => item === null ? null : item === 'separator' ? (h("li", { key: index + 1 < page ? 'separator-left' : 'separator-right' }, h("span", { class: paginationBem('separator'), "aria-hidden": "true" }))) : (pageButton(item.page, item.selected))), hasButtons.next && navigationButton('next', rightSingleArrowIcon, translate('kol-page-next'), count <= page), hasButtons.last && navigationButton('last', rightDoubleArrowIcon, translate('kol-page-last'), count <= page))),
        (pageSizeOptions === null || pageSizeOptions === void 0 ? void 0 : pageSizeOptions.length) > 0 && (h("div", { class: "page-size" }, h("div", { class: paginationBem('page-size-select') }, renderPageSizeSelect({ label: translate('kol-entries-per-site'), options: pageSizeOptions, value: pageSize })))),
    ];
};
const PaginationFC = (props) => (h(BemRootNodeFC, { block: "kol-pagination" }, h(PaginationContentFC, Object.assign({}, props))));

class PageSizeSelect extends BaseSelectWebComponent {
    constructor(getHost, requestRender) {
        super();
        this.getHost = getHost;
        this.requestRender = requestRender;
        this._disabled = false;
        this._multiple = false;
        this.ctaRef = createCtaRef();
        this.id = createUniqueId('select');
        this.loaded = false;
        this.focused = false;
        this.touched = false;
        this.propsConfig = selectPropsConfig;
        this.initFormAssociation('select');
    }
    get host() {
        var _a;
        return (_a = this.getHost) === null || _a === void 0 ? void 0 : _a.call(this);
    }
    get inputHasFocus() {
        return this.focused;
    }
    set inputHasFocus(value) {
        if (value !== this.focused) {
            this.focused = value;
            this.requestRender();
        }
    }
    get _touched() {
        return this.touched;
    }
    set _touched(value) {
        if (value !== this.touched) {
            this.touched = value === true;
            this.applyTouched(value);
            this.requestRender();
        }
    }
    get _value() {
        return this.value;
    }
    set _value(value) {
        if (value !== this.value) {
            this.value = value;
            this.applyValue(value);
            this.requestRender();
        }
    }
    getAccessKeyProp() {
        return undefined;
    }
    getShortKeyProp() {
        return undefined;
    }
    render(input) {
        if (this.loaded) {
            this.update(input);
        }
        else {
            this.load(input);
        }
        return this.renderSelectField();
    }
    sync() {
        this.syncFormField();
    }
    destroy() {
        this.destroyFormField();
    }
    load(input) {
        this.passed = input;
        this._on = input.on;
        this.value = input.value;
        this.applyAriaDetails(undefined);
        this.applyName(undefined);
        this.applySyncValueBySelector(undefined);
        this.applyTouched(false);
        this.applyAccessKey(undefined);
        this.applyMsg(undefined);
        this.applyDisabled(false);
        this.applyHideMsg(false);
        this.applyHideLabel(false);
        this.applyHint('');
        this.applyInfoPopover(undefined);
        this.applyLabel(input.label);
        this.applyShortKey(undefined);
        this.applyOn(input.on);
        this.applyTooltipAlign('top');
        this.applyVariant(undefined);
        this.applyTabIndex(undefined);
        this.applyIcons(undefined);
        this.applyOptions(input.options);
        this.applyMultiple(false);
        this.applyRequired(false);
        this.applyRows(undefined);
        this.applyValue(input.value);
        this.loaded = true;
    }
    update(input) {
        const passed = this.passed;
        this.passed = input;
        if (input.label !== passed.label) {
            this.applyLabel(input.label);
        }
        if (input.options !== passed.options) {
            this.applyOptions(input.options);
        }
        if (input.on !== passed.on) {
            this._on = input.on;
            this.applyOn(input.on);
        }
        if (input.value !== passed.value && input.value !== this.value) {
            this.value = input.value;
            this.applyValue(input.value);
        }
    }
}

const UPDATE_ORDER = [
    'boundaryCount',
    'customClass',
    'hasButtons',
    'on',
    'page',
    'pageSize',
    'pageSizeOptions',
    'siblingCount',
    'tooltipAlign',
    'max',
    'label',
];
const createLocalStore = () => {
    const props = buildDefaultPropsFromConfig(paginationPropsConfig);
    return {
        get: (key) => props[key],
        set: (key, value) => {
            props[key] = value;
        },
    };
};
const createPaginationItem = (options) => {
    var _a;
    const store = (_a = options.store) !== null && _a !== void 0 ? _a : createLocalStore();
    const translatePagination = translate('kol-pagination');
    const buttons = createItemPool(() => createButtonItem(options.getEventTarget), (button) => button.syncListeners(), (button) => button.destroy());
    const getButtonFcProps = (key, props, rootAttributes) => buttons.get(key).getFcProps(props, rootAttributes);
    const pageSizeSelects = createItemPool(() => new PageSizeSelect(options.getEventTarget, options.requestRender), (select) => select.sync(), (select) => select.destroy());
    let pageSizeValue = 1;
    let applied = {};
    let pendingFocusPage;
    store.set('label', translatePagination);
    const reportPageChange = (event, page) => {
        setTimeout(() => {
            var _a, _b;
            (_b = (_a = store.get('on')).onChangePage) === null || _b === void 0 ? void 0 : _b.call(_a, event, page);
            const target = options.getEventTarget();
            if (target) {
                dispatchDomEvent(target, KolEvent.changePage, page);
            }
        });
    };
    const syncPage = (page, pageSize, max) => {
        const clamped = clampPage(page, pageSize, max);
        if (clamped !== undefined) {
            store.set('page', clamped);
            reportPageChange(STATE_CHANGE_EVENT, clamped);
        }
    };
    const applyPageSizeValue = (value) => {
        if (value === undefined || value === null) {
            return;
        }
        pageSizeProp.apply(value, (pageSize) => {
            const resolved = resolvePageSize(pageSize, store.get('pageSizeOptions'));
            store.set('pageSize', resolved);
            syncPage(store.get('page'), resolved, store.get('max'));
        });
    };
    const applyLabel = (value, initial, required) => {
        if (!initial) {
            removeNavLabel(store.get('label'));
        }
        labelProp.apply(value, (v) => store.set('label', v !== null && v !== void 0 ? v : translatePagination), required);
        addNavLabel(store.get('label'));
    };
    const restorePageFocus = () => {
        if (pendingFocusPage === undefined || pendingFocusPage !== store.get('page')) {
            return;
        }
        pendingFocusPage = undefined;
        const button = buttons.get(`page-${store.get('page')}`).getElement();
        const root = button === null || button === void 0 ? void 0 : button.getRootNode();
        const focusLost = !(root === null || root === void 0 ? void 0 : root.activeElement) && (document.activeElement === null || document.activeElement === document.body);
        if ((button === null || button === void 0 ? void 0 : button.isConnected) && focusLost) {
            button.focus();
        }
    };
    const handlePageClick = (event, page) => {
        var _a, _b;
        pendingFocusPage = page;
        (_b = (_a = store.get('on')).onClick) === null || _b === void 0 ? void 0 : _b.call(_a, event, page);
        const target = options.getEventTarget();
        if (target) {
            dispatchDomEvent(target, KolEvent.click, page);
        }
        reportPageChange(event, page);
    };
    const handlePageSizeChange = (event, value) => {
        const pageSize = parseInt(value);
        if (pageSize > 0 && pageSizeValue !== pageSize) {
            applyPageSizeValue(pageSize);
            pageSizeValue = pageSize;
            options.requestRender();
            setTimeout(() => {
                var _a, _b;
                const current = pageSizeValue;
                (_b = (_a = store.get('on')).onChangePageSize) === null || _b === void 0 ? void 0 : _b.call(_a, event, current);
                const target = options.getEventTarget();
                if (target) {
                    dispatchDomEvent(target, KolEvent.changePageSize, current);
                }
            });
        }
    };
    const pageSizeSelectCallbacks = { onChange: handlePageSizeChange };
    const renderPageSizeSelect = (input) => pageSizeSelects.get('page-size').render(Object.assign(Object.assign({}, input), { on: pageSizeSelectCallbacks }));
    const navigationCallbacks = {
        first: { onClick: (event) => handlePageClick(event, 1) },
        last: { onClick: (event) => handlePageClick(event, getPageCount(store.get('max'), store.get('pageSize'))) },
        next: { onClick: (event) => handlePageClick(event, store.get('page') + 1) },
        previous: { onClick: (event) => handlePageClick(event, store.get('page') - 1) },
    };
    const item = {
        applyBoundaryCount: (value) => boundaryCountProp.apply(value, (v) => store.set('boundaryCount', v)),
        applyCustomClass: (value) => customClassProp.apply(value, (v) => store.set('customClass', v)),
        applyHasButtons: (value) => paginationHasButtonsProp.apply(value, (v) => store.set('hasButtons', Object.assign(Object.assign({}, store.get('hasButtons')), v))),
        applyLabel: (value, required) => applyLabel(value, false, required),
        applyMax: (value, required) => {
            if ((value === undefined || value === null) && !required) {
                return;
            }
            paginationMaxProp.apply(value, (max) => {
                store.set('max', max);
                syncPage(store.get('page'), store.get('pageSize'), max);
            }, required);
        },
        applyOn: (value) => paginationCallbacksProp.apply(value, (v) => store.set('on', v)),
        applyPage: (value) => {
            if (value === undefined || value === null) {
                return;
            }
            pageProp.apply(value, (page) => {
                store.set('page', page);
                syncPage(page, store.get('pageSize'), store.get('max'));
            });
        },
        applyPageSize: (value) => {
            applyPageSizeValue(value);
            pageSizeValue = value;
        },
        applyPageSizeOptions: (value) => pageSizeOptionsProp.apply(value, (pageSizeOptions) => {
            store.set('pageSizeOptions', pageSizeOptions);
            let pageSize;
            if (pageSizeOptions.length > 0) {
                pageSize = resolvePageSize(store.get('pageSize'), pageSizeOptions);
                store.set('pageSize', pageSize);
            }
            syncPage(store.get('page'), pageSize, store.get('max'));
        }),
        applySiblingCount: (value) => siblingCountProp.apply(value, (v) => store.set('siblingCount', v)),
        applyTooltipAlign: (value) => tooltipAlignProp.apply(value !== null && value !== void 0 ? value : 'top', (v) => store.set('tooltipAlign', v)),
        load: (input, required) => {
            applied = Object.assign({}, input);
            item.applyBoundaryCount(input.boundaryCount);
            item.applyCustomClass(input.customClass);
            item.applyHasButtons(input.hasButtons);
            applyLabel(input.label, true, required === null || required === void 0 ? void 0 : required.label);
            item.applyOn(input.on);
            item.applyPage(input.page);
            item.applyPageSize(input.pageSize);
            item.applyPageSizeOptions(input.pageSizeOptions);
            item.applySiblingCount(input.siblingCount);
            item.applyTooltipAlign(input.tooltipAlign);
            item.applyMax(input.max, required === null || required === void 0 ? void 0 : required.max);
            item.applyPage(input.page);
        },
        update: (input) => {
            for (const key of UPDATE_ORDER) {
                if (input[key] !== applied[key]) {
                    applied = Object.assign(Object.assign({}, applied), { [key]: input[key] });
                    if (key !== 'pageSize' || input.pageSize !== pageSizeValue) {
                        appliers[key](input[key]);
                    }
                }
            }
        },
        getFcProps: () => {
            buttons.beginRender();
            pageSizeSelects.beginRender();
            return {
                boundaryCount: store.get('boundaryCount'),
                customClass: store.get('customClass'),
                getButtonFcProps,
                handlePageClick,
                handlePageSizeChange,
                hasButtons: store.get('hasButtons'),
                label: store.get('label'),
                max: store.get('max'),
                navigationCallbacks,
                on: store.get('on'),
                page: store.get('page'),
                pageSize: store.get('pageSize'),
                pageSizeOptions: store.get('pageSizeOptions'),
                renderPageSizeSelect,
                siblingCount: store.get('siblingCount'),
                tooltipAlign: store.get('tooltipAlign'),
            };
        },
        sync: () => {
            buttons.endRender();
            pageSizeSelects.endRender();
            restorePageFocus();
        },
        destroy: () => {
            removeNavLabel(store.get('label'));
            buttons.destroy();
            pageSizeSelects.destroy();
        },
    };
    const appliers = {
        boundaryCount: item.applyBoundaryCount,
        customClass: item.applyCustomClass,
        hasButtons: item.applyHasButtons,
        label: item.applyLabel,
        max: item.applyMax,
        on: item.applyOn,
        page: item.applyPage,
        pageSize: item.applyPageSize,
        pageSizeOptions: item.applyPageSizeOptions,
        siblingCount: item.applySiblingCount,
        tooltipAlign: item.applyTooltipAlign,
    };
    return item;
};

export { PaginationFC as P, createPaginationItem as c, paginationPropsConfig as p };
