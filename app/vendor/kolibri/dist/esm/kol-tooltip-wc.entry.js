/*!
 * KoliBri - The accessible HTML-Standard
 */
import { r as registerInstance, h, H as Host, g as getElement } from './index-Bbr6Os1b.js';
import { B as BaseWebComponent } from './base-web-component-CYPdDdRn.js';
import { T as TooltipBehavior } from './behavior-B6y5Gofe.js';
import { T as TooltipFC } from './component-B8UMedaK.js';
import './common-BdSzSIXg.js';
import './props-from-config-BOUcpF7e.js';
import './bem-registry-SKACeCny.js';
import './tooltip-open-tracking-D3tCiiGP.js';
import './id-Bh4FF8c0.js';
import './label-lang-segment-C5LYGOHt.js';
import './label-hints-CZGo9ZD5.js';
import './component-hiabKVP3.js';
import './tslib.es6-QNbPBOk5.js';
import './component-bIIx1x7q.js';

const KolTooltipWc = class {
    constructor(hostRef) {
        if (new.target === KolTooltipWc)
            registerInstance(this, hostRef);
        this.tooltipBehavior = new TooltipBehavior(BaseWebComponent.stateLess);
        this._badgeText = undefined;
        this._align = 'top';
        this._id = undefined;
    }
    validateAlign(value) {
        var _a;
        (_a = this.tooltipBehavior) === null || _a === void 0 ? void 0 : _a.watchAlign(value);
    }
    validateId(value) {
        var _a;
        (_a = this.tooltipBehavior) === null || _a === void 0 ? void 0 : _a.watchId(value);
    }
    validateLabel(value) {
        var _a;
        (_a = this.tooltipBehavior) === null || _a === void 0 ? void 0 : _a.watchLabel(value);
    }
    hideTooltip() {
        var _a;
        return Promise.resolve((_a = this.tooltipBehavior) === null || _a === void 0 ? void 0 : _a.hideTooltip());
    }
    connectedCallback() {
        var _a, _b, _c;
        (_a = this.tooltipBehavior) === null || _a === void 0 ? void 0 : _a.initContext(((_c = (_b = this.host) === null || _b === void 0 ? void 0 : _b.previousElementSibling) !== null && _c !== void 0 ? _c : undefined));
    }
    componentWillLoad() {
        this.tooltipBehavior.componentWillLoad({
            label: this._label,
            align: this._align,
            badgeText: this._badgeText,
            id: this._id,
        });
    }
    componentDidRender() {
        var _a;
        if (this.host) {
            (_a = this.tooltipBehavior) === null || _a === void 0 ? void 0 : _a.handleEventListeners(this.host);
        }
    }
    disconnectedCallback() {
        var _a;
        (_a = this.tooltipBehavior) === null || _a === void 0 ? void 0 : _a.destroy();
    }
    render() {
        return (h(Host, { key: 'a0f2a8ea9f13c720320d69166664f24875b6a92e', class: "kol-tooltip" }, h(TooltipFC, { key: 'b0459c0faf4862e66e4704503a47bd9499e5181e', label: this.tooltipBehavior.getRenderProp('label'), badgeText: this._badgeText, id: this.tooltipBehavior.getRenderProp('id'), refFloating: (el) => { var _a; return (_a = this.tooltipBehavior) === null || _a === void 0 ? void 0 : _a.setTooltipElementRef(el); } })));
    }
    get host() { return getElement(this); }
    static get watchers() { return {
        "_align": [{
                "validateAlign": 0
            }],
        "_id": [{
                "validateId": 0
            }],
        "_label": [{
                "validateLabel": 0
            }]
    }; }
};

export { KolTooltipWc as kol_tooltip_wc };
