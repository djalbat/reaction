"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // lib/reactClass.js
  var require_reactClass = __commonJS({
    "lib/reactClass.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ReactClass;
        }
      });
      var ReactClass = class _ReactClass {
        constructor(render, getInitialState, getChildContext, componentDidMount, componentWillUnmount, mixins) {
          this.render = render;
          if (getInitialState) {
            this.getInitialState = getInitialState;
          }
          if (getChildContext) {
            this.getChildContext = getChildContext;
          }
          if (componentDidMount) {
            this.componentDidMount = componentDidMount;
          }
          if (componentWillUnmount) {
            this.componentWillUnmount = componentWillUnmount;
          }
          this.mixins = mixins;
        }
        getInitialState() {
          return {};
        }
        getChildContext(context) {
          return context;
        }
        childContextSet(childContext) {
        }
        componentDidMount() {
        }
        componentWillUnmount() {
        }
        static create(object) {
          const { render, getInitialState, getChildContext, componentDidMount, componentWillUnmount, mixins } = object;
          return new _ReactClass(render, getInitialState, getChildContext, componentDidMount, componentWillUnmount, mixins);
        }
      };
    }
  });

  // lib/utilities/array.js
  var require_array = __commonJS({
    "lib/utilities/array.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get first() {
          return first;
        },
        get flatten() {
          return flatten;
        },
        get guarantee() {
          return guarantee;
        },
        get remaining() {
          return remaining;
        }
      });
      function first(array) {
        return array[0];
      }
      function flatten(array) {
        return array.reduce((array2, element) => {
          array2 = array2.concat(element);
          return array2;
        }, []);
      }
      function guarantee(arrayOrElement) {
        arrayOrElement = arrayOrElement || [];
        return Array.isArray(arrayOrElement) ? arrayOrElement : [
          arrayOrElement
        ];
      }
      function remaining(element, array) {
        if (element === null) {
          return array;
        }
        const index = indexOf(element, array);
        return array.slice(index + 1);
      }
      function indexOf(element, array) {
        let index = null;
        array.some((currentElement, currentElementIndex) => {
          if (currentElement === element) {
            index = currentElementIndex;
            return true;
          }
        });
        return index;
      }
    }
  });

  // lib/virtualDOMElement.js
  var require_virtualDOMElement = __commonJS({
    "lib/virtualDOMElement.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return VirtualDOMElement;
        }
      });
      var _array = require_array();
      var VirtualDOMElement = class {
        constructor(props) {
          this.props = props;
          this.parent = null;
          this.children = props.children;
        }
        getProps() {
          return this.props;
        }
        getParent() {
          return this.parent;
        }
        getChildren() {
          return this.children;
        }
        getFirstChild() {
          const firstChild = (0, _array.first)(this.children) || null;
          return firstChild;
        }
        mount(parent, children) {
          this.parent = parent;
          this.children = children;
        }
        unmount() {
          this.parent = null;
          this.children = null;
        }
      };
    }
  });

  // lib/mixins/reactElement.js
  var require_reactElement = __commonJS({
    "lib/mixins/reactElement.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      function on(eventType, handler) {
        const firstChild = this.getFirstChild();
        return firstChild.on(eventType, handler);
      }
      function off(eventType, handler) {
        const firstChild = this.getFirstChild();
        return firstChild.off(eventType, handler);
      }
      function setAttribute(name, value) {
        const firstChild = this.getFirstChild();
        return firstChild.setAttribute(name, value);
      }
      function getAttribute(name) {
        const firstChild = this.getFirstChild();
        return firstChild.getAttribute(name);
      }
      function clearAttribute(name) {
        const firstChild = this.getFirstChild();
        firstChild.clearAttribute(name);
      }
      function addAttribute(name, value) {
        const firstChild = this.getFirstChild();
        firstChild.addAttribute(name, value);
      }
      function removeAttribute(name) {
        const firstChild = this.getFirstChild();
        firstChild.removeAttribute(name);
      }
      function hasAttribute(name) {
        const firstChild = this.getFirstChild();
        return firstChild.hasAttribute(name);
      }
      function setClass(className) {
        const firstChild = this.getFirstChild();
        firstChild.setClass(className);
      }
      function addClass(className) {
        const firstChild = this.getFirstChild();
        firstChild.addClass(className);
      }
      function removeClass(className) {
        const firstChild = this.getFirstChild();
        firstChild.removeClass(className);
      }
      function toggleClass(className) {
        const firstChild = this.getFirstChild();
        firstChild.toggleClass(className);
      }
      function hasClass(className) {
        const firstChild = this.getFirstChild();
        return firstChild.hasClass(className);
      }
      function hasClasses(classNames) {
        const firstChild = this.getFirstChild();
        return firstChild.hasClasses(classNames);
      }
      function clearClasses() {
        const firstChild = this.getFirstChild();
        firstChild.clearClasses();
      }
      function getTagName() {
        return null;
      }
      function getStyle(name) {
        const firstChild = this.getFirstChild();
        return firstChild.getStyle(name);
      }
      function setStyle(name, value) {
        const firstChild = this.getFirstChild();
        firstChild.setStyle(name, value);
      }
      var _default = {
        on,
        off,
        setAttribute,
        getAttribute,
        clearAttribute,
        addAttribute,
        removeAttribute,
        hasAttribute,
        setClass,
        addClass,
        removeClass,
        toggleClass,
        hasClass,
        hasClasses,
        clearClasses,
        getTagName,
        getStyle,
        setStyle
      };
    }
  });

  // lib/virtualDOM/react.js
  var require_react = __commonJS({
    "lib/virtualDOM/react.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _virtualDOMElement = /* @__PURE__ */ _interop_require_default(require_virtualDOMElement());
      var _reactElement = /* @__PURE__ */ _interop_require_default(require_reactElement());
      var _array = require_array();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ReactElement = class extends _virtualDOMElement.default {
        constructor(props) {
          super(props);
          this.state = null;
          this.context = null;
        }
        getState() {
          return this.state;
        }
        getContext() {
          return this.context;
        }
        getDOMElement() {
          return null;
        }
        getChildReference() {
          const parent = this.getParent(), child = this;
          return reference(parent, child);
        }
        setState(state) {
          this.state = state;
          this.redraw();
        }
        updateState(state) {
          const oldState = this.state, newState = state;
          this.state = Object.assign(oldState, newState);
          this.redraw();
        }
        setInitialState(initialState) {
          this.state = initialState;
        }
        forceUpdate(update) {
          this.redraw(update);
        }
        mount(parent, reference2, context) {
          this.context = context;
          const childContext = this.getChildContext(context) || null;
          const update = null, children = (0, _array.guarantee)(this.render(update, this));
          super.mount(parent, children);
          children.forEach((child) => {
            const childParent = this, childReference = reference2;
            child.mount(childParent, childReference, childContext);
          });
          this.childContextSet(childContext);
          this.componentDidMount();
        }
        unmount() {
          this.componentWillUnmount();
          const children = this.getChildren();
          children.forEach((child) => {
            child.unmount();
          });
          super.unmount();
        }
        redraw(update) {
          const childContext = this.getChildContext(this.context) || null;
          this.children.forEach((child) => {
            child.unmount();
          });
          this.children = (0, _array.guarantee)(this.render(update, this));
          this.children.forEach((child) => {
            const childParent = this, childReference = this.getChildReference();
            child.mount(childParent, childReference, childContext);
          });
          this.childContextSet(childContext);
        }
      };
      Object.assign(ReactElement.prototype, _reactElement.default);
      var _default = ReactElement;
      function reference(parent, child) {
        let reference2 = findReference(parent, child), parentDOMElement = parent.getDOMElement();
        while (reference2 === null && parentDOMElement === null) {
          child = parent;
          parent = parent.getParent();
          reference2 = findReference(parent, child);
          parentDOMElement = parent.getDOMElement();
        }
        return reference2;
      }
      function findReference(parent, child) {
        const children = parent.getChildren(), remainingChildren = (0, _array.remaining)(child, children);
        return remainingChildren.reduce((reference2, remainingChild) => {
          if (reference2 === null) {
            const remainingChildDOMElement = remainingChild.getDOMElement();
            if (remainingChildDOMElement !== null) {
              reference2 = remainingChild;
            } else {
              child = null;
              parent = remainingChild;
              reference2 = findReference(parent, child);
            }
          }
          return reference2;
        }, null);
      }
    }
  });

  // lib/reactComponent.js
  var require_reactComponent = __commonJS({
    "lib/reactComponent.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ReactComponent;
        }
      });
      var _react = /* @__PURE__ */ _interop_require_default(require_react());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ReactComponent = class extends _react.default {
        constructor(props) {
          super(props);
          const initialState = this.getInitialState();
          this.setInitialState(initialState);
        }
        getInitialState() {
          return {};
        }
        getChildContext(context) {
          return context;
        }
        childContextSet(childContext) {
        }
        componentDidMount() {
        }
        componentWillUnmount() {
        }
      };
    }
  });

  // lib/virtualDOM/container.js
  var require_container = __commonJS({
    "lib/virtualDOM/container.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ContainerElement;
        }
      });
      var _virtualDOMElement = /* @__PURE__ */ _interop_require_default(require_virtualDOMElement());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ContainerElement = class _ContainerElement extends _virtualDOMElement.default {
        constructor(props, domElement) {
          super(props);
          this.domElement = domElement;
        }
        getDOMElement() {
          return this.domElement;
        }
        mount(parent, reference) {
          const children = this.getChildren();
          super.mount(parent, children);
          parentDOMElement(parent).insertBefore(this.domElement, referenceDOMElement(reference));
          return this.domElement;
        }
        unmount() {
          this.domElement.parentElement.removeChild(this.domElement);
          super.unmount();
        }
        static fromDOMElement(domElement) {
          const children = [], props = {
            children
          }, virtualDOMNode = new _ContainerElement(props, domElement);
          return virtualDOMNode;
        }
      };
      function parentDOMElement(parent) {
        let parentDOMElement2 = parent.getDOMElement();
        while (parentDOMElement2 === null) {
          parent = parent.getParent();
          parentDOMElement2 = parent.getDOMElement();
        }
        return parentDOMElement2;
      }
      function referenceDOMElement(reference) {
        const referenceDOMElement2 = reference !== null ? reference.getDOMElement() : null;
        return referenceDOMElement2;
      }
    }
  });

  // lib/constants.js
  var require_constants = __commonJS({
    "lib/constants.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get BOOLEAN() {
          return BOOLEAN;
        },
        get CLASS() {
          return CLASS;
        },
        get CLASS_NAME() {
          return CLASS_NAME;
        },
        get EMPTY_STRING() {
          return EMPTY_STRING;
        },
        get FOR() {
          return FOR;
        },
        get FUNCTION() {
          return FUNCTION;
        },
        get HTML_FOR() {
          return HTML_FOR;
        },
        get HTTP_WWW_W3_ORG_2000_SVG() {
          return HTTP_WWW_W3_ORG_2000_SVG;
        },
        get OBJECT() {
          return OBJECT;
        },
        get REF() {
          return REF;
        },
        get STRING() {
          return STRING;
        }
      });
      var FOR = "for";
      var REF = "ref";
      var CLASS = "class";
      var STRING = "string";
      var OBJECT = "object";
      var BOOLEAN = "boolean";
      var FUNCTION = "function";
      var HTML_FOR = "htmlFor";
      var CLASS_NAME = "className";
      var EMPTY_STRING = "";
      var HTTP_WWW_W3_ORG_2000_SVG = "http://www.w3.org/2000/svg";
    }
  });

  // lib/mixins/containerElement.js
  var require_containerElement = __commonJS({
    "lib/mixins/containerElement.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _constants = require_constants();
      function on(eventType, handler) {
        this.domElement.addEventListener(eventType, handler);
      }
      function off(eventType, handler) {
        this.domElement.removeEventListener(eventType, handler);
      }
      function setAttribute(name, value) {
        if (name === _constants.CLASS_NAME) {
          name = _constants.CLASS;
        }
        if (name === _constants.HTML_FOR) {
          name = _constants.FOR;
        }
        if (typeof value === _constants.OBJECT) {
          const keys = Object.keys(value);
          keys.forEach((key) => {
            this.domElement[name][key] = value[key];
          });
        } else if (typeof value === _constants.BOOLEAN) {
          if (value) {
            value = name;
            this.domElement.setAttribute(name, value);
          }
        } else {
          this.domElement.setAttribute(name, value);
        }
      }
      function getAttribute(name) {
        return this.domElement.getAttribute(name);
      }
      function clearAttribute(name) {
        this.domElement.removeAttribute(name);
      }
      function addAttribute(name, value) {
        this.setAttribute(name, value);
      }
      function removeAttribute(name) {
        this.domElement.removeAttribute(name);
      }
      function hasAttribute(name) {
        return this.domElement.hasAttribute(name);
      }
      function setClass(className) {
        this.domElement.className = className;
      }
      function addClass(className) {
        this.domElement.classList.add(className);
      }
      function removeClass(className) {
        this.domElement.classList.remove(className);
      }
      function toggleClass(className) {
        this.domElement.classList.toggle(className);
      }
      function hasClass(className) {
        return this.domElement.classList.contains(className);
      }
      function hasClasses(classNames) {
        return classNames.every((className) => {
          if (this.hasClass(className)) {
            return true;
          }
        });
      }
      function clearClasses() {
        this.domElement.className = _constants.EMPTY_STRING;
      }
      function getTagName() {
        return this.domElement.tagName;
      }
      function getStyle(name) {
        return this.domElement.style[name];
      }
      function setStyle(name, value) {
        this.domElement.style[name] = value;
      }
      var _default = {
        on,
        off,
        setAttribute,
        getAttribute,
        clearAttribute,
        addAttribute,
        removeAttribute,
        hasAttribute,
        setClass,
        addClass,
        removeClass,
        toggleClass,
        hasClass,
        hasClasses,
        clearClasses,
        getTagName,
        getStyle,
        setStyle
      };
    }
  });

  // lib/virtualDOM/container/element.js
  var require_element = __commonJS({
    "lib/virtualDOM/container/element.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _container = /* @__PURE__ */ _interop_require_default(require_container());
      var _containerElement = /* @__PURE__ */ _interop_require_default(require_containerElement());
      var _constants = require_constants();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var Element = class extends _container.default {
        mount(parent, reference, context) {
          super.mount(parent, reference);
          const childParent = this, childReference = null, childContext = context, children = this.getChildren();
          children.forEach((child) => {
            child.mount(childParent, childReference, childContext);
          });
          this.applyProps();
        }
        unmount(context) {
          const childContext = context, children = this.getChildren();
          children.forEach((child) => {
            child.unmount(childContext);
          });
          super.unmount();
        }
        applyProps() {
          const names = Object.keys(this.props);
          names.forEach((name) => {
            const value = this.props[name];
            if (false) {
            } else if (this.isHandlerName(name)) {
              this.setHandler(name, value);
            } else if (this.isAttributeName(name)) {
              this.setAttribute(name, value);
            } else if (name === _constants.REF) {
              const callback = value;
              callback(this.domElement);
            }
          });
        }
        setHandler(name, value) {
          const eventType = name.substr(2).toLowerCase(), handler = value;
          this.domElement.addEventListener(eventType, handler);
        }
        isHandlerName(name) {
          return /^on/.test(name);
        }
      };
      Object.assign(Element.prototype, _containerElement.default);
      var _default = Element;
    }
  });

  // lib/utilities/name.js
  var require_name = __commonJS({
    "lib/utilities/name.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get isHTMLAttributeName() {
          return isHTMLAttributeName;
        },
        get isSVGAttributeName() {
          return isSVGAttributeName;
        },
        get isSVGTagName() {
          return isSVGTagName;
        }
      });
      function isSVGTagName(tagName) {
        return svgTagNames.includes(tagName);
      }
      function isSVGAttributeName(attributeName) {
        return svgAttributeNames.includes(attributeName);
      }
      function isHTMLAttributeName(attributeName) {
        return htmlAttributeNames.includes(attributeName);
      }
      var svgTagNames = [
        "altGlyph",
        "animate",
        "animateColor",
        "animateMotion",
        "animateTransform",
        "animation",
        "audio",
        "circle",
        "clipPath",
        "color-profile",
        "cursor",
        "defs",
        "desc",
        "discard",
        "ellipse",
        "feBlend",
        "feColorMatrix",
        "feComponentTransfer",
        "feComposite",
        "feConvolveMatrix",
        "feDiffuseLighting",
        "feDisplacementMap",
        "feDistantLight",
        "feDropShadow",
        "feFlood",
        "feFuncA",
        "feFuncB",
        "feFuncG",
        "feFuncR",
        "feGaussianBlur",
        "feImage",
        "feMerge",
        "feMergeNode",
        "feMorphology",
        "feOffset",
        "fePointLight",
        "feSpecularLighting",
        "feSpotLight",
        "feTile",
        "feTurbulence",
        "filter",
        "font",
        "font-face",
        "font-face-format",
        "font-face-name",
        "font-face-uri",
        "foreignObject",
        "g",
        "glyph",
        "glyphRef",
        "handler",
        "hatch",
        "hatchpath",
        "hkern",
        "image",
        "line",
        "linearGradient",
        "listener",
        "marker",
        "mask",
        "mesh",
        "meshgradient",
        "meshpatch",
        "meshrow",
        "metadata",
        "missing-glyph",
        "mpath",
        "path",
        "pattern",
        "polygon",
        "polyline",
        "prefetch",
        "radialGradient",
        "rect",
        "script",
        "set",
        "solidcolor",
        "stop",
        "style",
        "svg",
        "switch",
        "symbol",
        "tbreak",
        "text",
        "textArea",
        "textPath",
        "title",
        "tref",
        "tspan",
        "unknown",
        "use",
        "video",
        "view",
        "vkern"
      ];
      var svgAttributeNames = [
        "accent-height",
        "accumulate",
        "additive",
        "alignment-baseline",
        "alphabetic",
        "amplitude",
        "arabic-form",
        "ascent",
        "attributeName",
        "attributeType",
        "azimuth",
        "bandwidth",
        "baseFrequency",
        "baseProfile",
        "baseline-shift",
        "bbox",
        "begin",
        "bias",
        "by",
        "calcMode",
        "cap-height",
        "clip",
        "className",
        "clip-path",
        "clip-rule",
        "clipPathUnits",
        "color",
        "color-interpolation",
        "color-interpolation-filters",
        "color-profile",
        "color-rendering",
        "contentScriptType",
        "contentStyleType",
        "crossorigin",
        "cursor",
        "cx",
        "cy",
        "d",
        "defaultAction",
        "descent",
        "diffuseConstant",
        "direction",
        "display",
        "divisor",
        "dominant-baseline",
        "download",
        "dur",
        "dx",
        "dy",
        "edgeMode",
        "editable",
        "elevation",
        "enable-background",
        "end",
        "event",
        "exponent",
        "externalResourcesRequired",
        "fill",
        "fill-opacity",
        "fill-rule",
        "filter",
        "filterRes",
        "filterUnits",
        "flood-color",
        "flood-opacity",
        "focusHighlight",
        "focusable",
        "font-family",
        "font-size",
        "font-size-adjust",
        "font-stretch",
        "font-style",
        "font-variant",
        "font-weight",
        "format",
        "fr",
        "from",
        "fx",
        "fy",
        "g1",
        "g2",
        "glyph-name",
        "glyph-orientation-horizontal",
        "glyph-orientation-vertical",
        "glyphRef",
        "gradientTransform",
        "gradientUnits",
        "handler",
        "hanging",
        "hatchContentUnits",
        "hatchUnits",
        "height",
        "horiz-adv-x",
        "horiz-origin-x",
        "horiz-origin-y",
        "href",
        "hreflang",
        "id",
        "ideographic",
        "image-rendering",
        "in",
        "in2",
        "initialVisibility",
        "intercept",
        "k",
        "k1",
        "k2",
        "k3",
        "k4",
        "kernelMatrix",
        "kernelUnitLength",
        "kerning",
        "keyPoints",
        "keySplines",
        "keyTimes",
        "lengthAdjust",
        "letter-spacing",
        "lighting-color",
        "limitingConeAngle",
        "local",
        "marker-end",
        "marker-mid",
        "marker-start",
        "markerHeight",
        "markerUnits",
        "markerWidth",
        "mask",
        "maskContentUnits",
        "maskUnits",
        "mathematical",
        "max",
        "media",
        "mediaCharacterEncoding",
        "mediaContentEncodings",
        "mediaSize",
        "mediaTime",
        "method",
        "min",
        "mode",
        "name",
        "nav-down",
        "nav-down-left",
        "nav-down-right",
        "nav-left",
        "nav-next",
        "nav-prev",
        "nav-right",
        "nav-up",
        "nav-up-left",
        "nav-up-right",
        "numOctaves",
        "observer",
        "offset",
        "opacity",
        "operator",
        "order",
        "orient",
        "orientation",
        "origin",
        "overflow",
        "overlay",
        "overline-position",
        "overline-thickness",
        "panose-1",
        "path",
        "pathLength",
        "patternContentUnits",
        "patternTransform",
        "patternUnits",
        "phase",
        "pitch",
        "playbackOrder",
        "playbackorder",
        "pointer-events",
        "points",
        "pointsAtX",
        "pointsAtY",
        "pointsAtZ",
        "preserveAlpha",
        "preserveAspectRatio",
        "primitiveUnits",
        "propagate",
        "r",
        "radius",
        "refX",
        "refY",
        "rendering-intent",
        "repeatCount",
        "repeatDur",
        "requiredExtensions",
        "requiredFeatures",
        "requiredFonts",
        "requiredFormats",
        "restart",
        "result",
        "rotate",
        "rx",
        "ry",
        "scale",
        "seed",
        "shape-rendering",
        "side",
        "slope",
        "snapshotTime",
        "spacing",
        "specularConstant",
        "specularExponent",
        "spreadMethod",
        "src",
        "startOffset",
        "stdDeviation",
        "stemh",
        "stemv",
        "stitchTiles",
        "stop-color",
        "stop-opacity",
        "strikethrough-position",
        "strikethrough-thickness",
        "string",
        "stroke",
        "stroke-dasharray",
        "stroke-dashoffset",
        "stroke-linecap",
        "stroke-linejoin",
        "stroke-miterlimit",
        "stroke-opacity",
        "stroke-width",
        "style",
        "surfaceScale",
        "syncBehavior",
        "syncBehaviorDefault",
        "syncMaster",
        "syncTolerance",
        "syncToleranceDefault",
        "systemLanguage",
        "tableValues",
        "target",
        "targetX",
        "targetY",
        "text-anchor",
        "text-decoration",
        "text-rendering",
        "textLength",
        "timelineBegin",
        "timelinebegin",
        "title",
        "to",
        "transform",
        "transformBehavior",
        "type",
        "u1",
        "u2",
        "underline-position",
        "underline-thickness",
        "unicode",
        "unicode-bidi",
        "unicode-range",
        "units-per-em",
        "v-alphabetic",
        "v-hanging",
        "v-ideographic",
        "v-mathematical",
        "values",
        "version",
        "vert-adv-y",
        "vert-origin-x",
        "vert-origin-y",
        "viewBox",
        "viewTarget",
        "visibility",
        "width",
        "widths",
        "word-spacing",
        "writing-mode",
        "x",
        "x-height",
        "x1",
        "x2",
        "xChannelSelector",
        "y",
        "y1",
        "y2",
        "yChannelSelector",
        "z",
        "zoomAndPan"
      ];
      var htmlAttributeNames = [
        "accept",
        "acceptCharset",
        "accessKey",
        "action",
        "allow",
        "allowFullScreen",
        "allowTransparency",
        "alt",
        "async",
        "autoComplete",
        "autoFocus",
        "autoPlay",
        "capture",
        "cellPadding",
        "cellSpacing",
        "challenge",
        "charSet",
        "checked",
        "cite",
        "classID",
        "className",
        "colSpan",
        "cols",
        "content",
        "contentEditable",
        "contextMenu",
        "controls",
        "coords",
        "crossOrigin",
        "data",
        "dateTime",
        "default",
        "defer",
        "dir",
        "disabled",
        "download",
        "draggable",
        "encType",
        "form",
        "formAction",
        "formEncType",
        "formMethod",
        "formNoValidate",
        "formTarget",
        "frameBorder",
        "headers",
        "height",
        "hidden",
        "high",
        "href",
        "hrefLang",
        "htmlFor",
        "httpEquiv",
        "icon",
        "id",
        "inputMode",
        "integrity",
        "is",
        "keyParams",
        "keyType",
        "kind",
        "label",
        "lang",
        "list",
        "loop",
        "low",
        "manifest",
        "marginHeight",
        "marginWidth",
        "max",
        "maxLength",
        "media",
        "mediaGroup",
        "method",
        "min",
        "minLength",
        "multiple",
        "muted",
        "name",
        "noValidate",
        "nonce",
        "open",
        "optimum",
        "pattern",
        "placeholder",
        "poster",
        "preload",
        "profile",
        "radioGroup",
        "readOnly",
        "rel",
        "required",
        "reversed",
        "role",
        "rowSpan",
        "rows",
        "sandbox",
        "scope",
        "scoped",
        "scrolling",
        "seamless",
        "selected",
        "shape",
        "size",
        "sizes",
        "span",
        "spellCheck",
        "src",
        "srcDoc",
        "srcLang",
        "srcSet",
        "start",
        "step",
        "style",
        "summary",
        "tabIndex",
        "target",
        "title",
        "type",
        "useMap",
        "value",
        "width",
        "wmode",
        "wrap"
      ];
    }
  });

  // lib/virtualDOM/container/element/svg.js
  var require_svg = __commonJS({
    "lib/virtualDOM/container/element/svg.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return SVGElement;
        }
      });
      var _element = /* @__PURE__ */ _interop_require_default(require_element());
      var _name = require_name();
      var _constants = require_constants();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var SVGElement = class extends _element.default {
        constructor(tagName, props) {
          const domElement = document.createElementNS(_constants.HTTP_WWW_W3_ORG_2000_SVG, tagName);
          super(props, domElement);
        }
        isAttributeName(name) {
          return (0, _name.isSVGAttributeName)(name);
        }
      };
    }
  });

  // lib/virtualDOM/container/element/html.js
  var require_html = __commonJS({
    "lib/virtualDOM/container/element/html.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return HTMLElement;
        }
      });
      var _element = /* @__PURE__ */ _interop_require_default(require_element());
      var _name = require_name();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var HTMLElement = class extends _element.default {
        constructor(tagName, props) {
          const domElement = document.createElement(tagName);
          super(props, domElement);
        }
        isAttributeName(name) {
          return (0, _name.isHTMLAttributeName)(name);
        }
      };
    }
  });

  // lib/virtualDOM/react/class.js
  var require_class = __commonJS({
    "lib/virtualDOM/react/class.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ReactClassElement;
        }
      });
      var _react = /* @__PURE__ */ _interop_require_default(require_react());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ReactClassElement = class extends _react.default {
        constructor(reactClass, props) {
          super(props);
          this.reactClass = reactClass;
          const initialState = this.getInitialState();
          this.setInitialState(initialState);
        }
        render(update) {
          return this.reactClass.render.call(this, update, this);
        }
        getInitialState() {
          return this.reactClass.getInitialState.call(this);
        }
        getChildContext(context) {
          return this.reactClass.getChildContext.call(this, context);
        }
        childContextSet(childContext) {
          this.reactClass.childContextSet.call(this, childContext);
        }
        componentDidMount() {
          this.reactClass.componentDidMount.call(this);
        }
        componentWillUnmount() {
          this.reactClass.componentWillUnmount.call(this);
        }
      };
    }
  });

  // lib/virtualDOM/react/function.js
  var require_function = __commonJS({
    "lib/virtualDOM/react/function.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ReactFunctionElement;
        }
      });
      var _react = /* @__PURE__ */ _interop_require_default(require_react());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ReactFunctionElement = class extends _react.default {
        constructor(reactFunction, props) {
          super(props);
          this.reactFunction = reactFunction;
        }
        render(update) {
          return this.reactFunction(this.props, this.context, update, this);
        }
        getInitialState() {
        }
        getChildContext(context) {
          return context;
        }
        childContextSet(childContext) {
        }
        componentDidMount() {
        }
        componentWillUnmount() {
        }
      };
    }
  });

  // lib/virtualDOM/container/textElement.js
  var require_textElement = __commonJS({
    "lib/virtualDOM/container/textElement.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TextElement;
        }
      });
      var _container = /* @__PURE__ */ _interop_require_default(require_container());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var TextElement = class extends _container.default {
        constructor(text) {
          const domElement = document.createTextNode(text), children = [], props = {
            children
          };
          super(props, domElement);
        }
        mount(parent, reference, context) {
          super.mount(parent, reference);
        }
        unmount(context) {
          super.unmount();
        }
        getText() {
          const nodeValue = this.domElement.nodeValue, text = nodeValue;
          return text;
        }
        setText(text) {
          const nodeValue = text;
          this.domElement.nodeValue = nodeValue;
        }
      };
    }
  });

  // lib/utilities/sanitiise.js
  var require_sanitiise = __commonJS({
    "lib/utilities/sanitiise.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get removeFalseyChildren() {
          return removeFalseyChildren;
        },
        get replaceStringsWithTextChildren() {
          return replaceStringsWithTextChildren;
        }
      });
      var _textElement = /* @__PURE__ */ _interop_require_default(require_textElement());
      var _constants = require_constants();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      function removeFalseyChildren(children) {
        children = children.reduce((children2, child) => {
          if (child) {
            children2.push(child);
          }
          return children2;
        }, []);
        return children;
      }
      function replaceStringsWithTextChildren(children) {
        children = children.map((child) => {
          if (typeof child === _constants.STRING) {
            const text = child, textElement = new _textElement.default(text);
            child = textElement;
          }
          return child;
        });
        return children;
      }
    }
  });

  // lib/react.js
  var require_react2 = __commonJS({
    "lib/react.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _reactClass = /* @__PURE__ */ _interop_require_default(require_reactClass());
      var _reactComponent = /* @__PURE__ */ _interop_require_default(require_reactComponent());
      var _svg = /* @__PURE__ */ _interop_require_default(require_svg());
      var _html = /* @__PURE__ */ _interop_require_default(require_html());
      var _class = /* @__PURE__ */ _interop_require_default(require_class());
      var _function = /* @__PURE__ */ _interop_require_default(require_function());
      var _array = require_array();
      var _name = require_name();
      var _constants = require_constants();
      var _sanitiise = require_sanitiise();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      function createClass(object) {
        return _reactClass.default.create(object);
      }
      function createElement(firstArgument, properties, ...children) {
        let element = null;
        if (firstArgument) {
          children = sanitiseChildren(children);
          const props = Object.assign({}, properties, {
            children
          });
          if (false) {
          } else if (typeof firstArgument === _constants.STRING) {
            const tagName = firstArgument;
            element = (0, _name.isSVGTagName)(tagName) ? new _svg.default(tagName, props) : new _html.default(tagName, props);
          } else if (_reactClass.default.isPrototypeOf(firstArgument)) {
            const reactClass = firstArgument, reactClassElement = new _class.default(reactClass, props);
            element = reactClassElement;
            const { mixins } = reactClass;
            assignMixins(mixins, element);
          } else if (_reactComponent.default.isPrototypeOf(firstArgument)) {
            const ReactComponentSubClass = firstArgument, reactComponent = new ReactComponentSubClass(props);
            element = reactComponent;
            assignReactComponentMixins(ReactComponentSubClass, element);
          } else if (typeof firstArgument === _constants.FUNCTION) {
            const reactFunction = firstArgument, reactFunctionElement = new _function.default(reactFunction, props);
            element = reactFunctionElement;
          }
        }
        return element;
      }
      var Component = _reactComponent.default;
      var React = {
        Component,
        createClass,
        createElement
      };
      var _default = React;
      function sanitiseChildren(children) {
        children = (0, _array.flatten)(children);
        children = (0, _sanitiise.removeFalseyChildren)(children);
        children = (0, _sanitiise.replaceStringsWithTextChildren)(children);
        return children;
      }
      function assignReactComponentMixins(ReactComponentSubClass, element) {
        const { mixins } = ReactComponentSubClass;
        const ReactComponentSubClassPrototype = Object.getPrototypeOf(ReactComponentSubClass);
        if (ReactComponentSubClassPrototype !== _reactComponent.default) {
          ReactComponentSubClass = ReactComponentSubClassPrototype;
          assignReactComponentMixins(ReactComponentSubClass, element);
        }
        assignMixins(mixins, element);
      }
      function assignMixins(mixins, element) {
        if (mixins) {
          mixins.forEach((mixin) => {
            const { name } = mixin;
            element[name] = mixin.bind(element);
          });
        }
      }
    }
  });

  // lib/reactDOM.js
  var require_reactDOM = __commonJS({
    "lib/reactDOM.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ReactDOM;
        }
      });
      var _container = /* @__PURE__ */ _interop_require_default(require_container());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ReactDOM = class {
        static render(element, parentDOMElement) {
          const parent = _container.default.fromDOMElement(parentDOMElement), reference = null, context = {};
          element.mount(parent, reference, context);
        }
      };
    }
  });

  // lib/index.js
  var require_index = __commonJS({
    "lib/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get React() {
          return _react.default;
        },
        get ReactDOM() {
          return _reactDOM.default;
        }
      });
      var _react = /* @__PURE__ */ _interop_require_default(require_react2());
      var _reactDOM = /* @__PURE__ */ _interop_require_default(require_reactDOM());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
    }
  });

  // lib/example/reduxApp/redux.js
  var require_redux = __commonJS({
    "lib/example/reduxApp/redux.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get combineReducers() {
          return combineReducers;
        },
        get createStore() {
          return createStore;
        }
      });
      var createStore = (reducer) => {
        let state, listeners = [];
        const getState = () => {
          return state;
        };
        const dispatch = (action) => {
          state = reducer(state, action);
          listeners.forEach((listener) => {
            listener();
          });
        };
        const subscribe = (listener) => {
          listeners.push(listener);
          return () => {
            unsubscribe(listener);
          };
        };
        const unsubscribe = (l) => {
          listeners = listeners.filter((listener) => {
            return listener !== l;
          });
        };
        dispatch();
        return {
          getState,
          dispatch,
          subscribe,
          unsubscribe
        };
      };
      var combineReducers = (reducers) => {
        return (state = {}, action) => {
          const keys = Object.keys(reducers), nextState = keys.reduce((nextState2, key) => {
            const reducer = reducers[key];
            nextState2[key] = reducer(state[key], action);
            return nextState2;
          }, {});
          return nextState;
        };
      };
    }
  });

  // lib/example/reduxApp/constants.js
  var require_constants2 = __commonJS({
    "lib/example/reduxApp/constants.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get ADD_TODO() {
          return ADD_TODO;
        },
        get EMPTY_STRING() {
          return EMPTY_STRING;
        },
        get LINE_THROUGH() {
          return LINE_THROUGH;
        },
        get NONE() {
          return NONE;
        },
        get ROOT() {
          return ROOT;
        },
        get SET_VISIBILITY_FILTER() {
          return SET_VISIBILITY_FILTER;
        },
        get SHOW_ACTIVE() {
          return SHOW_ACTIVE;
        },
        get SHOW_ALL() {
          return SHOW_ALL;
        },
        get SHOW_COMPLETED() {
          return SHOW_COMPLETED;
        },
        get TOGGLE_TODO() {
          return TOGGLE_TODO;
        }
      });
      var ROOT = "root";
      var NONE = "none";
      var ADD_TODO = "ADD_TODO";
      var SHOW_ALL = "SHOW_ALL";
      var SHOW_ACTIVE = "SHOW_ACTIVE";
      var TOGGLE_TODO = "TOGGLE_TODO";
      var LINE_THROUGH = "line-through";
      var EMPTY_STRING = "";
      var SHOW_COMPLETED = "SHOW_COMPLETED";
      var SET_VISIBILITY_FILTER = "SET_VISIBILITY_FILTER";
    }
  });

  // lib/example/reduxApp/reducer/todos.js
  var require_todos = __commonJS({
    "lib/example/reduxApp/reducer/todos.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return todos;
        }
      });
      var _constants = require_constants2();
      function todos(state = [], action = {}) {
        const { type } = action;
        let todos1 = state;
        switch (type) {
          case _constants.ADD_TODO:
            todos1 = addTodoToTodos(todos1, action);
            break;
          case _constants.TOGGLE_TODO:
            todos1 = toggleTodos(todos1, action);
            break;
        }
        state = todos1;
        return state;
      }
      function addTodoToTodos(todos2, action) {
        const { id, text } = action, completed = false, todo = {
          id,
          text,
          completed
        };
        todos2 = [
          ...todos2,
          todo
        ];
        return todos2;
      }
      function toggleTodos(todos2, action) {
        const { id } = action;
        todos2 = todos2.map((todo) => {
          if (todo.id === id) {
            let { completed } = todo;
            completed = !completed;
            todo.completed = completed;
          }
          return todo;
        });
        return todos2;
      }
    }
  });

  // lib/example/reduxApp/reducer/visibilityFilter.js
  var require_visibilityFilter = __commonJS({
    "lib/example/reduxApp/reducer/visibilityFilter.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return visibilityFilter;
        }
      });
      var _constants = require_constants2();
      function visibilityFilter(state = _constants.SHOW_ALL, action = {}) {
        const { type } = action;
        switch (type) {
          case _constants.SET_VISIBILITY_FILTER:
            const { visibilityFilter: visibilityFilter1 } = action;
            state = visibilityFilter1;
            break;
        }
        return state;
      }
    }
  });

  // lib/example/reduxApp/reducer.js
  var require_reducer = __commonJS({
    "lib/example/reduxApp/reducer.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _redux = require_redux();
      var _todos = /* @__PURE__ */ _interop_require_default(require_todos());
      var _visibilityFilter = /* @__PURE__ */ _interop_require_default(require_visibilityFilter());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var reducer = (0, _redux.combineReducers)({
        todos: _todos.default,
        visibilityFilter: _visibilityFilter.default
      });
      var _default = reducer;
    }
  });

  // lib/example/reduxApp/component/filterLink.js
  var require_filterLink = __commonJS({
    "lib/example/reduxApp/component/filterLink.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return FilterLink;
        }
      });
      var _index = require_index();
      var _constants = require_constants2();
      var { Component } = _index.React;
      var FilterLink = class extends Component {
        updateHandler = () => {
          this.forceUpdate();
        };
        componentDidMount() {
          const { store } = this.context;
          this.unsubscribe = store.subscribe(this.updateHandler);
        }
        componentWillUnmount() {
          this.unsubscribe();
        }
        render() {
          const { store } = this.context, state = store.getState(), { visibilityFilter } = state, { children, filter } = this.props, active = filter === visibilityFilter;
          if (active) {
            return /* @__PURE__ */ _index.React.createElement("span", null, children);
          }
          return /* @__PURE__ */ _index.React.createElement("a", {
            href: "#",
            className: "filter",
            onClick: (event) => {
              event.preventDefault();
              const type = _constants.SET_VISIBILITY_FILTER, visibilityFilter2 = filter, action = {
                type,
                visibilityFilter: visibilityFilter2
              };
              store.dispatch(action);
            }
          }, children);
        }
      };
    }
  });

  // lib/example/reduxApp/component/footer.js
  var require_footer = __commonJS({
    "lib/example/reduxApp/component/footer.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _index = require_index();
      var _filterLink = /* @__PURE__ */ _interop_require_default(require_filterLink());
      var _constants = require_constants2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var Footer = (props, context) => /* @__PURE__ */ _index.React.createElement("p", null, "Show: ", /* @__PURE__ */ _index.React.createElement(_filterLink.default, {
        filter: _constants.SHOW_ALL
      }, "All"), " - ", /* @__PURE__ */ _index.React.createElement(_filterLink.default, {
        filter: _constants.SHOW_ACTIVE
      }, "Active"), " - ", /* @__PURE__ */ _index.React.createElement(_filterLink.default, {
        filter: _constants.SHOW_COMPLETED
      }, "Completed"));
      var _default = Footer;
    }
  });

  // lib/example/reduxApp/component/addTodo.js
  var require_addTodo = __commonJS({
    "lib/example/reduxApp/component/addTodo.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _index = require_index();
      var _constants = require_constants2();
      var id = 0;
      var inputDOMElement;
      var AddTodo = (props, context) => {
        const { store } = context;
        return /* @__PURE__ */ _index.React.createElement("div", null, /* @__PURE__ */ _index.React.createElement("input", {
          ref: (domElement) => {
            inputDOMElement = domElement;
          }
        }), /* @__PURE__ */ _index.React.createElement("button", {
          onClick: () => {
            const type = _constants.ADD_TODO, text = inputDOMElement.value, action = {
              type,
              text,
              id
            };
            id++;
            store.dispatch(action);
            inputDOMElement.value = _constants.EMPTY_STRING;
          }
        }, "Add todo"));
      };
      var _default = AddTodo;
    }
  });

  // lib/example/reduxApp/component/todoListItem.js
  var require_todoListItem = __commonJS({
    "lib/example/reduxApp/component/todoListItem.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _index = require_index();
      var _constants = require_constants2();
      var TodoListItem = (props, context) => {
        const { clickHandler, completed, text } = props, textDecoration = completed ? _constants.LINE_THROUGH : _constants.NONE, style = {
          textDecoration
        };
        return /* @__PURE__ */ _index.React.createElement("li", {
          style,
          onClick: clickHandler
        }, text);
      };
      var _default = TodoListItem;
    }
  });

  // lib/example/reduxApp/component/todoListItems.js
  var require_todoListItems = __commonJS({
    "lib/example/reduxApp/component/todoListItems.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TodoListItems;
        }
      });
      var _index = require_index();
      var _todoListItem = /* @__PURE__ */ _interop_require_default(require_todoListItem());
      var _constants = require_constants2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var { Component } = _index.React;
      var TodoListItems = class extends Component {
        componentDidMount() {
          const { store } = this.context;
          this.unsubscribe = store.subscribe(() => {
            this.forceUpdate();
          });
        }
        componentWillUnmount() {
          this.unsubscribe();
        }
        render() {
          const { store } = this.context, state = store.getState(), { todos, visibilityFilter } = state, visibleTodos = getVisibleTodos(todos, visibilityFilter), items = visibleTodos.map((visibleTodo) => {
            const { id, text, completed } = visibleTodo;
            return /* @__PURE__ */ _index.React.createElement(_todoListItem.default, {
              text,
              completed,
              clickHandler: () => {
                const type = _constants.TOGGLE_TODO, action = {
                  type,
                  id
                };
                store.dispatch(action);
              }
            });
          });
          return items;
        }
      };
      var getVisibleTodos = (todos, visibilityFilter) => {
        let visibleTodos;
        switch (visibilityFilter) {
          case _constants.SHOW_ALL:
            visibleTodos = todos;
            break;
          case _constants.SHOW_ACTIVE:
            visibleTodos = todos.filter((todo) => {
              const { completed } = todo, active = !completed;
              return active;
            });
            break;
          case _constants.SHOW_COMPLETED:
            visibleTodos = todos.filter((todo) => {
              const { completed } = todo;
              return completed;
            });
            break;
        }
        return visibleTodos;
      };
    }
  });

  // lib/example/reduxApp/component/todoList.js
  var require_todoList = __commonJS({
    "lib/example/reduxApp/component/todoList.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _index = require_index();
      var _todoListItems = /* @__PURE__ */ _interop_require_default(require_todoListItems());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var TodoList = (props, context) => /* @__PURE__ */ _index.React.createElement("ul", null, /* @__PURE__ */ _index.React.createElement(_todoListItems.default, null));
      var _default = TodoList;
    }
  });

  // lib/example/reduxApp/component/todoApp.js
  var require_todoApp = __commonJS({
    "lib/example/reduxApp/component/todoApp.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _index = require_index();
      var _footer = /* @__PURE__ */ _interop_require_default(require_footer());
      var _addTodo = /* @__PURE__ */ _interop_require_default(require_addTodo());
      var _todoList = /* @__PURE__ */ _interop_require_default(require_todoList());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var TodoApp = (props, context) => /* @__PURE__ */ _index.React.createElement("div", null, /* @__PURE__ */ _index.React.createElement(_addTodo.default, null), /* @__PURE__ */ _index.React.createElement(_todoList.default, null), /* @__PURE__ */ _index.React.createElement(_footer.default, null));
      var _default = TodoApp;
    }
  });

  // lib/example/reduxApp/component/provider.js
  var require_provider = __commonJS({
    "lib/example/reduxApp/component/provider.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return Provider;
        }
      });
      var _index = require_index();
      var { Component } = _index.React;
      var Provider = class extends Component {
        getChildContext(context) {
          const { store } = this.props, childContext = {
            store
          };
          return childContext;
        }
        childContextSet(childContext) {
        }
        render() {
          const { children } = this.props;
          return children;
        }
      };
    }
  });

  // lib/example/reduxApp.js
  var require_reduxApp = __commonJS({
    "lib/example/reduxApp.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return reduxApp;
        }
      });
      var _index = require_index();
      var _redux = require_redux();
      var _reducer = /* @__PURE__ */ _interop_require_default(require_reducer());
      var _todoApp = /* @__PURE__ */ _interop_require_default(require_todoApp());
      var _provider = /* @__PURE__ */ _interop_require_default(require_provider());
      var _constants = require_constants2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      function reduxApp() {
        const store = (0, _redux.createStore)(_reducer.default), rootDOMElement = document.getElementById(_constants.ROOT);
        _index.ReactDOM.render(/* @__PURE__ */ _index.React.createElement(_provider.default, {
          store
        }, /* @__PURE__ */ _index.React.createElement(_todoApp.default, null)), rootDOMElement);
      }
    }
  });

  // lib/example/vanillaApp/commentItem.js
  var require_commentItem = __commonJS({
    "lib/example/vanillaApp/commentItem.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _index = require_index();
      var { createClass } = _index.React;
      var CommentItem = createClass({
        render: function(update) {
          return /* @__PURE__ */ _index.React.createElement("li", {
            className: "comment"
          }, this.props.message);
        },
        componentDidMount: function() {
          const message = this.props.message;
          console.log(`Comment item mounted with message: '${message}'.`);
        },
        componentWillUnmount: function() {
          const message = this.props.message;
          console.log(`Comment item unmounted with message: '${message}'.`);
        }
      });
      var _default = CommentItem;
    }
  });

  // lib/example/vanillaApp/commentsList.js
  var require_commentsList = __commonJS({
    "lib/example/vanillaApp/commentsList.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _index = require_index();
      var _commentItem = /* @__PURE__ */ _interop_require_default(require_commentItem());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var { createClass } = _index.React;
      var CommentsList = createClass({
        getInitialState() {
          const messages = [
            "Hello, world!",
            "Hello world again..."
          ], state = {
            messages
          };
          return state;
        },
        componentDidMount: function() {
          console.log("Comments list mounted.");
        },
        render: function(update) {
          const { messages } = this.getState(), commentItems = messages.map((message) => /* @__PURE__ */ _index.React.createElement(_commentItem.default, {
            message
          }));
          return /* @__PURE__ */ _index.React.createElement("ul", {
            className: "comments"
          }, commentItems);
        }
      });
      var _default = CommentsList;
    }
  });

  // lib/example/vanillaApp/constants.js
  var require_constants3 = __commonJS({
    "lib/example/vanillaApp/constants.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get MESSAGES_DELAY() {
          return MESSAGES_DELAY;
        },
        get ROOT() {
          return ROOT;
        }
      });
      var ROOT = "root";
      var MESSAGES_DELAY = 1e3;
    }
  });

  // lib/example/vanillaApp.js
  var require_vanillaApp = __commonJS({
    "lib/example/vanillaApp.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return vanillaApp;
        }
      });
      var _index = require_index();
      var _commentsList = /* @__PURE__ */ _interop_require_default(require_commentsList());
      var _constants = require_constants3();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      function vanillaApp() {
        const commentsList = /* @__PURE__ */ _index.React.createElement(_commentsList.default, null), rootDOMElement = document.getElementById(_constants.ROOT);
        _index.ReactDOM.render(commentsList, rootDOMElement);
        const delay = _constants.MESSAGES_DELAY;
        setTimeout(() => {
          const messages = [
            "Hello world yet again!!!"
          ], state = {
            messages
          };
          commentsList.setState(state);
        }, delay);
      }
    }
  });

  // lib/examples.js
  var require_examples = __commonJS({
    "lib/examples.js"(exports) {
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      var _reduxApp = /* @__PURE__ */ _interop_require_default(require_reduxApp());
      var _vanillaApp = /* @__PURE__ */ _interop_require_default(require_vanillaApp());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      Object.assign(window, {
        reduxApp: _reduxApp.default,
        vanillaApp: _vanillaApp.default
      });
    }
  });
  require_examples();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL3JlYWN0Q2xhc3MuanMiLCAic3JjL3V0aWxpdGllcy9hcnJheS5qcyIsICJzcmMvdmlydHVhbERPTUVsZW1lbnQuanMiLCAic3JjL21peGlucy9yZWFjdEVsZW1lbnQuanMiLCAic3JjL3ZpcnR1YWxET00vcmVhY3QuanMiLCAic3JjL3JlYWN0Q29tcG9uZW50LmpzIiwgInNyYy92aXJ0dWFsRE9NL2NvbnRhaW5lci5qcyIsICJzcmMvY29uc3RhbnRzLmpzIiwgInNyYy9taXhpbnMvY29udGFpbmVyRWxlbWVudC5qcyIsICJzcmMvdmlydHVhbERPTS9jb250YWluZXIvZWxlbWVudC5qcyIsICJzcmMvdXRpbGl0aWVzL25hbWUuanMiLCAic3JjL3ZpcnR1YWxET00vY29udGFpbmVyL2VsZW1lbnQvc3ZnLmpzIiwgInNyYy92aXJ0dWFsRE9NL2NvbnRhaW5lci9lbGVtZW50L2h0bWwuanMiLCAic3JjL3ZpcnR1YWxET00vcmVhY3QvY2xhc3MuanMiLCAic3JjL3ZpcnR1YWxET00vcmVhY3QvZnVuY3Rpb24uanMiLCAic3JjL3ZpcnR1YWxET00vY29udGFpbmVyL3RleHRFbGVtZW50LmpzIiwgInNyYy91dGlsaXRpZXMvc2FuaXRpaXNlLmpzIiwgInNyYy9yZWFjdC5qcyIsICJzcmMvcmVhY3RET00uanMiLCAic3JjL2luZGV4LmpzIiwgInNyYy9leGFtcGxlL3JlZHV4QXBwL3JlZHV4LmpzIiwgInNyYy9leGFtcGxlL3JlZHV4QXBwL2NvbnN0YW50cy5qcyIsICJzcmMvZXhhbXBsZS9yZWR1eEFwcC9yZWR1Y2VyL3RvZG9zLmpzIiwgInNyYy9leGFtcGxlL3JlZHV4QXBwL3JlZHVjZXIvdmlzaWJpbGl0eUZpbHRlci5qcyIsICJzcmMvZXhhbXBsZS9yZWR1eEFwcC9yZWR1Y2VyLmpzIiwgInNyYy9leGFtcGxlL3JlZHV4QXBwL2NvbXBvbmVudC9maWx0ZXJMaW5rLmpzIiwgInNyYy9leGFtcGxlL3JlZHV4QXBwL2NvbXBvbmVudC9mb290ZXIuanMiLCAic3JjL2V4YW1wbGUvcmVkdXhBcHAvY29tcG9uZW50L2FkZFRvZG8uanMiLCAic3JjL2V4YW1wbGUvcmVkdXhBcHAvY29tcG9uZW50L3RvZG9MaXN0SXRlbS5qcyIsICJzcmMvZXhhbXBsZS9yZWR1eEFwcC9jb21wb25lbnQvdG9kb0xpc3RJdGVtcy5qcyIsICJzcmMvZXhhbXBsZS9yZWR1eEFwcC9jb21wb25lbnQvdG9kb0xpc3QuanMiLCAic3JjL2V4YW1wbGUvcmVkdXhBcHAvY29tcG9uZW50L3RvZG9BcHAuanMiLCAic3JjL2V4YW1wbGUvcmVkdXhBcHAvY29tcG9uZW50L3Byb3ZpZGVyLmpzIiwgInNyYy9leGFtcGxlL3JlZHV4QXBwLmpzIiwgInNyYy9leGFtcGxlL3ZhbmlsbGFBcHAvY29tbWVudEl0ZW0uanMiLCAic3JjL2V4YW1wbGUvdmFuaWxsYUFwcC9jb21tZW50c0xpc3QuanMiLCAic3JjL2V4YW1wbGUvdmFuaWxsYUFwcC9jb25zdGFudHMuanMiLCAic3JjL2V4YW1wbGUvdmFuaWxsYUFwcC5qcyIsICJzcmMvZXhhbXBsZXMuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIlwidXNlIHN0cmljdFwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZWFjdENsYXNzIHtcbiAgY29uc3RydWN0b3IocmVuZGVyLCBnZXRJbml0aWFsU3RhdGUsIGdldENoaWxkQ29udGV4dCwgY29tcG9uZW50RGlkTW91bnQsIGNvbXBvbmVudFdpbGxVbm1vdW50LCBtaXhpbnMpIHtcbiAgICB0aGlzLnJlbmRlciA9IHJlbmRlcjtcblxuICAgIGlmIChnZXRJbml0aWFsU3RhdGUpIHsgdGhpcy5nZXRJbml0aWFsU3RhdGUgPSBnZXRJbml0aWFsU3RhdGU7IH1cbiAgICBpZiAoZ2V0Q2hpbGRDb250ZXh0KSB7IHRoaXMuZ2V0Q2hpbGRDb250ZXh0ID0gZ2V0Q2hpbGRDb250ZXh0OyB9XG4gICAgaWYgKGNvbXBvbmVudERpZE1vdW50KSB7IHRoaXMuY29tcG9uZW50RGlkTW91bnQgPSBjb21wb25lbnREaWRNb3VudDsgfVxuICAgIGlmIChjb21wb25lbnRXaWxsVW5tb3VudCkgeyB0aGlzLmNvbXBvbmVudFdpbGxVbm1vdW50ID0gY29tcG9uZW50V2lsbFVubW91bnQ7IH1cblxuICAgIHRoaXMubWl4aW5zID0gbWl4aW5zO1xuICB9XG5cbiAgZ2V0SW5pdGlhbFN0YXRlKCkge1xuICAgIHJldHVybiB7fTtcbiAgfVxuXG4gIGdldENoaWxkQ29udGV4dChjb250ZXh0KSB7XG4gICAgcmV0dXJuIGNvbnRleHQ7XG4gIH1cblxuICBjaGlsZENvbnRleHRTZXQoY2hpbGRDb250ZXh0KSB7XG4gICAgLy8vXG4gIH1cblxuICBjb21wb25lbnREaWRNb3VudCgpIHtcbiAgICAvLy9cbiAgfVxuXG4gIGNvbXBvbmVudFdpbGxVbm1vdW50KCkge1xuICAgIC8vL1xuICB9XG5cbiAgc3RhdGljIGNyZWF0ZShvYmplY3QpIHtcbiAgICBjb25zdCB7IHJlbmRlciwgZ2V0SW5pdGlhbFN0YXRlLCBnZXRDaGlsZENvbnRleHQsIGNvbXBvbmVudERpZE1vdW50LCBjb21wb25lbnRXaWxsVW5tb3VudCwgbWl4aW5zIH0gPSBvYmplY3Q7XG5cbiAgICByZXR1cm4gbmV3IFJlYWN0Q2xhc3MocmVuZGVyLCBnZXRJbml0aWFsU3RhdGUsIGdldENoaWxkQ29udGV4dCwgY29tcG9uZW50RGlkTW91bnQsIGNvbXBvbmVudFdpbGxVbm1vdW50LCBtaXhpbnMpO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBmaXJzdChhcnJheSkgeyByZXR1cm4gYXJyYXlbMF07IH1cblxuZXhwb3J0IGZ1bmN0aW9uIGZsYXR0ZW4oYXJyYXkpIHtcbiAgcmV0dXJuIGFycmF5LnJlZHVjZSgoYXJyYXksIGVsZW1lbnQpID0+IHtcbiAgICBhcnJheSA9IGFycmF5LmNvbmNhdChlbGVtZW50KTsgIC8vL1xuICAgIFxuICAgIHJldHVybiBhcnJheTtcbiAgfSwgW10pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ3VhcmFudGVlKGFycmF5T3JFbGVtZW50KSB7XG4gIGFycmF5T3JFbGVtZW50ID0gYXJyYXlPckVsZW1lbnQgfHwgW107XG5cbiAgcmV0dXJuIEFycmF5LmlzQXJyYXkoYXJyYXlPckVsZW1lbnQpID9cbiAgICAgICAgICAgYXJyYXlPckVsZW1lbnQgOlxuICAgICAgICAgICAgW2FycmF5T3JFbGVtZW50XTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlbWFpbmluZyhlbGVtZW50LCBhcnJheSkge1xuICBpZiAoZWxlbWVudCA9PT0gbnVsbCkge1xuICAgIHJldHVybiBhcnJheTtcbiAgfVxuXG4gIGNvbnN0IGluZGV4ID0gaW5kZXhPZihlbGVtZW50LCBhcnJheSk7XG5cbiAgcmV0dXJuIGFycmF5LnNsaWNlKGluZGV4ICsgMSk7XG59XG5cbmZ1bmN0aW9uIGluZGV4T2YoZWxlbWVudCwgYXJyYXkpIHtcbiAgbGV0IGluZGV4ID0gbnVsbDtcblxuICBhcnJheS5zb21lKChjdXJyZW50RWxlbWVudCwgY3VycmVudEVsZW1lbnRJbmRleCkgPT4ge1xuICAgIGlmIChjdXJyZW50RWxlbWVudCA9PT0gZWxlbWVudCkge1xuICAgICAgaW5kZXggPSBjdXJyZW50RWxlbWVudEluZGV4O1xuXG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gIH0pO1xuXG4gIHJldHVybiBpbmRleDtcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgZmlyc3QgfSBmcm9tIFwiLi91dGlsaXRpZXMvYXJyYXlcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVmlydHVhbERPTUVsZW1lbnQge1xuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuICAgIHRoaXMucHJvcHMgPSBwcm9wcztcbiAgICB0aGlzLnBhcmVudCA9IG51bGw7XG4gICAgdGhpcy5jaGlsZHJlbiA9IHByb3BzLmNoaWxkcmVuOyAgLy8vXG4gIH1cblxuICBnZXRQcm9wcygpIHtcbiAgICByZXR1cm4gdGhpcy5wcm9wcztcbiAgfVxuXG4gIGdldFBhcmVudCgpIHtcbiAgICByZXR1cm4gdGhpcy5wYXJlbnQ7XG4gIH1cblxuICBnZXRDaGlsZHJlbigpIHtcbiAgICByZXR1cm4gdGhpcy5jaGlsZHJlbjtcbiAgfVxuXG4gIGdldEZpcnN0Q2hpbGQoKSB7XG4gICAgY29uc3QgZmlyc3RDaGlsZCA9IGZpcnN0KHRoaXMuY2hpbGRyZW4pIHx8IG51bGw7XG5cbiAgICByZXR1cm4gZmlyc3RDaGlsZDtcbiAgfVxuXG4gIG1vdW50KHBhcmVudCwgY2hpbGRyZW4pIHtcbiAgICB0aGlzLnBhcmVudCA9IHBhcmVudDtcbiAgICB0aGlzLmNoaWxkcmVuID0gY2hpbGRyZW47XG4gIH1cblxuICB1bm1vdW50KCkge1xuICAgIHRoaXMucGFyZW50ID0gbnVsbDtcbiAgICB0aGlzLmNoaWxkcmVuID0gbnVsbDtcbiAgfVxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5cblxuZnVuY3Rpb24gb24oZXZlbnRUeXBlLCBoYW5kbGVyKSB7XG4gIGNvbnN0IGZpcnN0Q2hpbGQgPSB0aGlzLmdldEZpcnN0Q2hpbGQoKTtcblxuICByZXR1cm4gZmlyc3RDaGlsZC5vbihldmVudFR5cGUsIGhhbmRsZXIpO1xufVxuXG5mdW5jdGlvbiBvZmYoZXZlbnRUeXBlLCBoYW5kbGVyKSB7XG4gIGNvbnN0IGZpcnN0Q2hpbGQgPSB0aGlzLmdldEZpcnN0Q2hpbGQoKTtcblxuICByZXR1cm4gZmlyc3RDaGlsZC5vZmYoZXZlbnRUeXBlLCBoYW5kbGVyKTtcbn1cblxuZnVuY3Rpb24gc2V0QXR0cmlidXRlKG5hbWUsIHZhbHVlKSB7XG4gIGNvbnN0IGZpcnN0Q2hpbGQgPSB0aGlzLmdldEZpcnN0Q2hpbGQoKTtcblxuICByZXR1cm4gZmlyc3RDaGlsZC5zZXRBdHRyaWJ1dGUobmFtZSwgdmFsdWUpO1xufVxuXG5mdW5jdGlvbiBnZXRBdHRyaWJ1dGUobmFtZSkge1xuICBjb25zdCBmaXJzdENoaWxkID0gdGhpcy5nZXRGaXJzdENoaWxkKCk7XG5cbiAgcmV0dXJuIGZpcnN0Q2hpbGQuZ2V0QXR0cmlidXRlKG5hbWUpO1xufVxuXG5mdW5jdGlvbiBjbGVhckF0dHJpYnV0ZShuYW1lKSB7XG4gIGNvbnN0IGZpcnN0Q2hpbGQgPSB0aGlzLmdldEZpcnN0Q2hpbGQoKTtcblxuICBmaXJzdENoaWxkLmNsZWFyQXR0cmlidXRlKG5hbWUpO1xufVxuXG5mdW5jdGlvbiBhZGRBdHRyaWJ1dGUobmFtZSwgdmFsdWUpIHtcbiAgY29uc3QgZmlyc3RDaGlsZCA9IHRoaXMuZ2V0Rmlyc3RDaGlsZCgpO1xuXG4gIGZpcnN0Q2hpbGQuYWRkQXR0cmlidXRlKG5hbWUsIHZhbHVlKTtcbn1cblxuZnVuY3Rpb24gcmVtb3ZlQXR0cmlidXRlKG5hbWUpIHtcbiAgY29uc3QgZmlyc3RDaGlsZCA9IHRoaXMuZ2V0Rmlyc3RDaGlsZCgpO1xuXG4gIGZpcnN0Q2hpbGQucmVtb3ZlQXR0cmlidXRlKG5hbWUpXG59XG5cbmZ1bmN0aW9uIGhhc0F0dHJpYnV0ZShuYW1lKSB7XG4gIGNvbnN0IGZpcnN0Q2hpbGQgPSB0aGlzLmdldEZpcnN0Q2hpbGQoKTtcblxuICByZXR1cm4gZmlyc3RDaGlsZC5oYXNBdHRyaWJ1dGUobmFtZSk7XG59XG5cbmZ1bmN0aW9uIHNldENsYXNzKGNsYXNzTmFtZSkge1xuICBjb25zdCBmaXJzdENoaWxkID0gdGhpcy5nZXRGaXJzdENoaWxkKCk7XG5cbiAgZmlyc3RDaGlsZC5zZXRDbGFzcyhjbGFzc05hbWUpO1xufVxuXG5mdW5jdGlvbiBhZGRDbGFzcyhjbGFzc05hbWUpIHtcbiAgY29uc3QgZmlyc3RDaGlsZCA9IHRoaXMuZ2V0Rmlyc3RDaGlsZCgpO1xuXG4gIGZpcnN0Q2hpbGQuYWRkQ2xhc3MoY2xhc3NOYW1lKTtcbn1cblxuZnVuY3Rpb24gcmVtb3ZlQ2xhc3MoY2xhc3NOYW1lKSB7XG4gIGNvbnN0IGZpcnN0Q2hpbGQgPSB0aGlzLmdldEZpcnN0Q2hpbGQoKTtcblxuICBmaXJzdENoaWxkLnJlbW92ZUNsYXNzKGNsYXNzTmFtZSk7XG59XG5cbmZ1bmN0aW9uIHRvZ2dsZUNsYXNzKGNsYXNzTmFtZSkge1xuICBjb25zdCBmaXJzdENoaWxkID0gdGhpcy5nZXRGaXJzdENoaWxkKCk7XG5cbiAgZmlyc3RDaGlsZC50b2dnbGVDbGFzcyhjbGFzc05hbWUpO1xufVxuXG5mdW5jdGlvbiBoYXNDbGFzcyhjbGFzc05hbWUpIHtcbiAgY29uc3QgZmlyc3RDaGlsZCA9IHRoaXMuZ2V0Rmlyc3RDaGlsZCgpO1xuXG4gIHJldHVybiBmaXJzdENoaWxkLmhhc0NsYXNzKGNsYXNzTmFtZSk7XG59XG5cbmZ1bmN0aW9uIGhhc0NsYXNzZXMoY2xhc3NOYW1lcykge1xuICBjb25zdCBmaXJzdENoaWxkID0gdGhpcy5nZXRGaXJzdENoaWxkKCk7XG5cbiAgcmV0dXJuIGZpcnN0Q2hpbGQuaGFzQ2xhc3NlcyhjbGFzc05hbWVzKTtcbn1cblxuZnVuY3Rpb24gY2xlYXJDbGFzc2VzKCkge1xuICBjb25zdCBmaXJzdENoaWxkID0gdGhpcy5nZXRGaXJzdENoaWxkKCk7XG5cbiAgZmlyc3RDaGlsZC5jbGVhckNsYXNzZXMoKTtcbn1cblxuZnVuY3Rpb24gZ2V0VGFnTmFtZSgpIHtcbiAgcmV0dXJuIG51bGw7ICAvLy9cbn1cblxuZnVuY3Rpb24gZ2V0U3R5bGUobmFtZSkge1xuICBjb25zdCBmaXJzdENoaWxkID0gdGhpcy5nZXRGaXJzdENoaWxkKCk7XG5cbiAgcmV0dXJuIGZpcnN0Q2hpbGQuZ2V0U3R5bGUobmFtZSk7XG59XG5cbmZ1bmN0aW9uIHNldFN0eWxlKG5hbWUsIHZhbHVlKSB7XG4gIGNvbnN0IGZpcnN0Q2hpbGQgPSB0aGlzLmdldEZpcnN0Q2hpbGQoKTtcblxuICBmaXJzdENoaWxkLnNldFN0eWxlKG5hbWUsIHZhbHVlKTtcbn1cblxuZXhwb3J0IGRlZmF1bHQge1xuICBvbixcbiAgb2ZmLFxuICBzZXRBdHRyaWJ1dGUsXG4gIGdldEF0dHJpYnV0ZSxcbiAgY2xlYXJBdHRyaWJ1dGUsXG4gIGFkZEF0dHJpYnV0ZSxcbiAgcmVtb3ZlQXR0cmlidXRlLFxuICBoYXNBdHRyaWJ1dGUsXG4gIHNldENsYXNzLFxuICBhZGRDbGFzcyxcbiAgcmVtb3ZlQ2xhc3MsXG4gIHRvZ2dsZUNsYXNzLFxuICBoYXNDbGFzcyxcbiAgaGFzQ2xhc3NlcyxcbiAgY2xlYXJDbGFzc2VzLFxuICBnZXRUYWdOYW1lLFxuICBnZXRTdHlsZSxcbiAgc2V0U3R5bGVcbn07XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBWaXJ0dWFsRE9NRWxlbWVudCBmcm9tIFwiLi4vdmlydHVhbERPTUVsZW1lbnRcIjtcbmltcG9ydCByZWFjdEVsZW1lbnRNaXhpbnMgZnJvbSBcIi4uL21peGlucy9yZWFjdEVsZW1lbnRcIjtcblxuaW1wb3J0IHsgZ3VhcmFudGVlLCByZW1haW5pbmcgfSBmcm9tIFwiLi4vdXRpbGl0aWVzL2FycmF5XCI7XG5cbmNsYXNzIFJlYWN0RWxlbWVudCBleHRlbmRzIFZpcnR1YWxET01FbGVtZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcihwcm9wcyk7XG4gICAgXG4gICAgdGhpcy5zdGF0ZSA9IG51bGw7XG4gICAgdGhpcy5jb250ZXh0ID0gbnVsbDtcbiAgfVxuXG4gIGdldFN0YXRlKCkge1xuICAgIHJldHVybiB0aGlzLnN0YXRlO1xuICB9XG5cbiAgZ2V0Q29udGV4dCgpIHtcbiAgICByZXR1cm4gdGhpcy5jb250ZXh0O1xuICB9XG5cbiAgZ2V0RE9NRWxlbWVudCgpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIGdldENoaWxkUmVmZXJlbmNlKCkge1xuICAgIGNvbnN0IHBhcmVudCA9IHRoaXMuZ2V0UGFyZW50KCksXG4gICAgICAgICAgY2hpbGQgPSB0aGlzOyAvLy9cblxuICAgIHJldHVybiByZWZlcmVuY2UocGFyZW50LCBjaGlsZCk7XG4gIH1cblxuICBzZXRTdGF0ZShzdGF0ZSkge1xuICAgIHRoaXMuc3RhdGUgPSBzdGF0ZTtcblxuICAgIHRoaXMucmVkcmF3KCk7XG4gIH1cblxuICB1cGRhdGVTdGF0ZShzdGF0ZSkge1xuICAgIGNvbnN0IG9sZFN0YXRlID0gdGhpcy5zdGF0ZSwgIC8vL1xuICAgICAgICAgIG5ld1N0YXRlID0gc3RhdGU7IC8vL1xuXG4gICAgdGhpcy5zdGF0ZSA9IE9iamVjdC5hc3NpZ24ob2xkU3RhdGUsIG5ld1N0YXRlKTtcblxuICAgIHRoaXMucmVkcmF3KCk7XG4gIH1cblxuICBzZXRJbml0aWFsU3RhdGUoaW5pdGlhbFN0YXRlKSB7XG4gICAgdGhpcy5zdGF0ZSA9IGluaXRpYWxTdGF0ZTsgIC8vL1xuICB9XG5cbiAgZm9yY2VVcGRhdGUodXBkYXRlKSB7XG4gICAgdGhpcy5yZWRyYXcodXBkYXRlKTtcbiAgfVxuXG4gIG1vdW50KHBhcmVudCwgcmVmZXJlbmNlLCBjb250ZXh0KSB7XG4gICAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcblxuICAgIGNvbnN0IGNoaWxkQ29udGV4dCA9IHRoaXMuZ2V0Q2hpbGRDb250ZXh0KGNvbnRleHQpIHx8IG51bGw7XG5cbiAgICBjb25zdCB1cGRhdGUgPSBudWxsLFxuICAgICAgICAgIGNoaWxkcmVuID0gZ3VhcmFudGVlKHRoaXMucmVuZGVyKHVwZGF0ZSwgdGhpcykpO1xuXG4gICAgc3VwZXIubW91bnQocGFyZW50LCBjaGlsZHJlbik7XG5cbiAgICBjaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4ge1xuICAgICAgY29uc3QgY2hpbGRQYXJlbnQgPSB0aGlzLFxuICAgICAgICAgICAgY2hpbGRSZWZlcmVuY2UgPSByZWZlcmVuY2U7XG5cbiAgICAgIGNoaWxkLm1vdW50KGNoaWxkUGFyZW50LCBjaGlsZFJlZmVyZW5jZSwgY2hpbGRDb250ZXh0KTtcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRDb250ZXh0U2V0KGNoaWxkQ29udGV4dCk7XG5cbiAgICB0aGlzLmNvbXBvbmVudERpZE1vdW50KCk7XG4gIH1cblxuICB1bm1vdW50KCkge1xuICAgIHRoaXMuY29tcG9uZW50V2lsbFVubW91bnQoKTtcblxuICAgIGNvbnN0IGNoaWxkcmVuID0gdGhpcy5nZXRDaGlsZHJlbigpO1xuXG4gICAgY2hpbGRyZW4uZm9yRWFjaCgoY2hpbGQpID0+IHtcbiAgICAgIGNoaWxkLnVubW91bnQoKTtcbiAgICB9KTtcblxuICAgIHN1cGVyLnVubW91bnQoKTtcbiAgfVxuXG4gIHJlZHJhdyh1cGRhdGUpIHtcbiAgICBjb25zdCBjaGlsZENvbnRleHQgPSB0aGlzLmdldENoaWxkQ29udGV4dCh0aGlzLmNvbnRleHQpIHx8IG51bGw7XG5cbiAgICB0aGlzLmNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiB7XG4gICAgICBjaGlsZC51bm1vdW50KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmNoaWxkcmVuID0gZ3VhcmFudGVlKHRoaXMucmVuZGVyKHVwZGF0ZSwgdGhpcykpO1xuXG4gICAgdGhpcy5jaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4ge1xuICAgICAgY29uc3QgY2hpbGRQYXJlbnQgPSB0aGlzLFxuICAgICAgICAgICAgY2hpbGRSZWZlcmVuY2UgPSB0aGlzLmdldENoaWxkUmVmZXJlbmNlKCk7XG5cbiAgICAgIGNoaWxkLm1vdW50KGNoaWxkUGFyZW50LCBjaGlsZFJlZmVyZW5jZSwgY2hpbGRDb250ZXh0KTtcbiAgICB9KTtcblxuICAgIHRoaXMuY2hpbGRDb250ZXh0U2V0KGNoaWxkQ29udGV4dCk7XG4gIH1cbn1cblxuT2JqZWN0LmFzc2lnbihSZWFjdEVsZW1lbnQucHJvdG90eXBlLCByZWFjdEVsZW1lbnRNaXhpbnMpO1xuXG5leHBvcnQgZGVmYXVsdCBSZWFjdEVsZW1lbnQ7XG5cbmZ1bmN0aW9uIHJlZmVyZW5jZShwYXJlbnQsIGNoaWxkKSB7XG4gIGxldCByZWZlcmVuY2UgPSBmaW5kUmVmZXJlbmNlKHBhcmVudCwgY2hpbGQpLFxuICAgICAgcGFyZW50RE9NRWxlbWVudCA9IHBhcmVudC5nZXRET01FbGVtZW50KCk7XG5cbiAgd2hpbGUgKChyZWZlcmVuY2UgPT09IG51bGwpICYmIChwYXJlbnRET01FbGVtZW50ID09PSBudWxsKSkge1xuICAgIGNoaWxkID0gcGFyZW50OyAvLy9cblxuICAgIHBhcmVudCA9IHBhcmVudC5nZXRQYXJlbnQoKTtcblxuICAgIHJlZmVyZW5jZSA9IGZpbmRSZWZlcmVuY2UocGFyZW50LCBjaGlsZCk7XG5cbiAgICBwYXJlbnRET01FbGVtZW50ID0gcGFyZW50LmdldERPTUVsZW1lbnQoKTtcbiAgfVxuXG4gIHJldHVybiByZWZlcmVuY2U7XG59XG5cbmZ1bmN0aW9uIGZpbmRSZWZlcmVuY2UocGFyZW50LCBjaGlsZCkge1xuICBjb25zdCBjaGlsZHJlbiA9IHBhcmVudC5nZXRDaGlsZHJlbigpLFxuICAgICAgICByZW1haW5pbmdDaGlsZHJlbiA9IHJlbWFpbmluZyhjaGlsZCwgY2hpbGRyZW4pO1xuXG4gIHJldHVybiByZW1haW5pbmdDaGlsZHJlbi5yZWR1Y2UoKHJlZmVyZW5jZSwgcmVtYWluaW5nQ2hpbGQpID0+IHtcbiAgICBpZiAocmVmZXJlbmNlID09PSBudWxsKSB7XG4gICAgICBjb25zdCByZW1haW5pbmdDaGlsZERPTUVsZW1lbnQgPSByZW1haW5pbmdDaGlsZC5nZXRET01FbGVtZW50KCk7XG5cbiAgICAgIGlmIChyZW1haW5pbmdDaGlsZERPTUVsZW1lbnQgIT09IG51bGwpIHtcbiAgICAgICAgcmVmZXJlbmNlID0gcmVtYWluaW5nQ2hpbGQ7IC8vL1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2hpbGQgPSBudWxsO1xuXG4gICAgICAgIHBhcmVudCA9IHJlbWFpbmluZ0NoaWxkOyAgLy8vXG5cbiAgICAgICAgcmVmZXJlbmNlID0gZmluZFJlZmVyZW5jZShwYXJlbnQsIGNoaWxkKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gcmVmZXJlbmNlO1xuICB9LCBudWxsKTtcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFJlYWN0RWxlbWVudCBmcm9tIFwiLi92aXJ0dWFsRE9NL3JlYWN0XCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlYWN0Q29tcG9uZW50IGV4dGVuZHMgUmVhY3RFbGVtZW50IHtcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcbiAgICBzdXBlcihwcm9wcyk7XG5cbiAgICBjb25zdCBpbml0aWFsU3RhdGUgPSB0aGlzLmdldEluaXRpYWxTdGF0ZSgpO1xuXG4gICAgdGhpcy5zZXRJbml0aWFsU3RhdGUoaW5pdGlhbFN0YXRlKTtcbiAgfVxuXG4gIGdldEluaXRpYWxTdGF0ZSgpIHtcbiAgICByZXR1cm4ge307XG4gIH1cbiAgXG4gIGdldENoaWxkQ29udGV4dChjb250ZXh0KSB7XG4gICAgcmV0dXJuIGNvbnRleHQ7XG4gIH1cblxuICBjaGlsZENvbnRleHRTZXQoY2hpbGRDb250ZXh0KSB7XG4gICAgLy8vXG4gIH1cblxuICBjb21wb25lbnREaWRNb3VudCgpIHtcbiAgICAvLy9cbiAgfVxuIFxuICBjb21wb25lbnRXaWxsVW5tb3VudCgpIHtcbiAgICAvLy9cbiAgfVxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgVmlydHVhbERPTUVsZW1lbnQgZnJvbSBcIi4uL3ZpcnR1YWxET01FbGVtZW50XCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbnRhaW5lckVsZW1lbnQgZXh0ZW5kcyBWaXJ0dWFsRE9NRWxlbWVudCB7XG4gIGNvbnN0cnVjdG9yKHByb3BzLCBkb21FbGVtZW50KSB7XG4gICAgc3VwZXIocHJvcHMpO1xuICAgIFxuICAgIHRoaXMuZG9tRWxlbWVudCA9IGRvbUVsZW1lbnQ7XG4gIH1cblxuICBnZXRET01FbGVtZW50KCkge1xuICAgIHJldHVybiB0aGlzLmRvbUVsZW1lbnQ7XG4gIH1cblxuICBtb3VudChwYXJlbnQsIHJlZmVyZW5jZSkge1xuICAgIGNvbnN0IGNoaWxkcmVuID0gdGhpcy5nZXRDaGlsZHJlbigpO1xuICAgIFxuICAgIHN1cGVyLm1vdW50KHBhcmVudCwgY2hpbGRyZW4pO1xuXG4gICAgcGFyZW50RE9NRWxlbWVudChwYXJlbnQpLmluc2VydEJlZm9yZSh0aGlzLmRvbUVsZW1lbnQsIHJlZmVyZW5jZURPTUVsZW1lbnQocmVmZXJlbmNlKSk7XG5cbiAgICByZXR1cm4gdGhpcy5kb21FbGVtZW50O1xuICB9XG5cbiAgdW5tb3VudCgpIHtcbiAgICB0aGlzLmRvbUVsZW1lbnQucGFyZW50RWxlbWVudC5yZW1vdmVDaGlsZCh0aGlzLmRvbUVsZW1lbnQpO1xuXG4gICAgc3VwZXIudW5tb3VudCgpO1xuICB9XG5cbiAgc3RhdGljIGZyb21ET01FbGVtZW50KGRvbUVsZW1lbnQpIHtcbiAgICBjb25zdCBjaGlsZHJlbiA9IFtdLFxuICAgICAgICAgIHByb3BzID0ge1xuICAgICAgICAgICAgY2hpbGRyZW5cbiAgICAgICAgICB9LFxuICAgICAgICAgIHZpcnR1YWxET01Ob2RlID0gbmV3IENvbnRhaW5lckVsZW1lbnQocHJvcHMsIGRvbUVsZW1lbnQpO1xuXG4gICAgcmV0dXJuIHZpcnR1YWxET01Ob2RlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHBhcmVudERPTUVsZW1lbnQocGFyZW50KSB7XG4gIGxldCBwYXJlbnRET01FbGVtZW50ID0gcGFyZW50LmdldERPTUVsZW1lbnQoKTtcblxuICB3aGlsZSAocGFyZW50RE9NRWxlbWVudCA9PT0gbnVsbCkge1xuICAgIHBhcmVudCA9IHBhcmVudC5nZXRQYXJlbnQoKTtcblxuICAgIHBhcmVudERPTUVsZW1lbnQgPSBwYXJlbnQuZ2V0RE9NRWxlbWVudCgpO1xuICB9XG5cbiAgcmV0dXJuIHBhcmVudERPTUVsZW1lbnQ7XG59XG5cbmZ1bmN0aW9uIHJlZmVyZW5jZURPTUVsZW1lbnQocmVmZXJlbmNlKSB7XG4gIGNvbnN0IHJlZmVyZW5jZURPTUVsZW1lbnQgPSAocmVmZXJlbmNlICE9PSBudWxsKSA/XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlZmVyZW5jZS5nZXRET01FbGVtZW50KCkgOlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG51bGw7XG5cbiAgcmV0dXJuIHJlZmVyZW5jZURPTUVsZW1lbnQ7XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBjb25zdCBGT1IgPSBcImZvclwiO1xuZXhwb3J0IGNvbnN0IFJFRiA9IFwicmVmXCI7XG5leHBvcnQgY29uc3QgQ0xBU1MgPSBcImNsYXNzXCI7XG5leHBvcnQgY29uc3QgU1RSSU5HID0gXCJzdHJpbmdcIjtcbmV4cG9ydCBjb25zdCBPQkpFQ1QgPSBcIm9iamVjdFwiO1xuZXhwb3J0IGNvbnN0IEJPT0xFQU4gPSBcImJvb2xlYW5cIjtcbmV4cG9ydCBjb25zdCBGVU5DVElPTiA9IFwiZnVuY3Rpb25cIjtcbmV4cG9ydCBjb25zdCBIVE1MX0ZPUiA9IFwiaHRtbEZvclwiO1xuZXhwb3J0IGNvbnN0IENMQVNTX05BTUUgPSBcImNsYXNzTmFtZVwiO1xuZXhwb3J0IGNvbnN0IEVNUFRZX1NUUklORyA9IFwiXCI7XG5leHBvcnQgY29uc3QgSFRUUF9XV1dfVzNfT1JHXzIwMDBfU1ZHID0gXCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBGT1IsIENMQVNTLCBPQkpFQ1QsIEJPT0xFQU4sIENMQVNTX05BTUUsIEhUTUxfRk9SLCBFTVBUWV9TVFJJTkcgfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5cbmZ1bmN0aW9uIG9uKGV2ZW50VHlwZSwgaGFuZGxlcikgeyB0aGlzLmRvbUVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihldmVudFR5cGUsIGhhbmRsZXIpOyB9IC8vL1xuXG5mdW5jdGlvbiBvZmYoZXZlbnRUeXBlLCBoYW5kbGVyKSB7IHRoaXMuZG9tRWxlbWVudC5yZW1vdmVFdmVudExpc3RlbmVyKGV2ZW50VHlwZSwgaGFuZGxlcik7IH1cblxuZnVuY3Rpb24gc2V0QXR0cmlidXRlKG5hbWUsIHZhbHVlKSB7XG4gIGlmIChuYW1lID09PSBDTEFTU19OQU1FKSB7XG4gICAgbmFtZSA9IENMQVNTO1xuICB9XG5cbiAgaWYgKG5hbWUgPT09IEhUTUxfRk9SKSB7XG4gICAgbmFtZSA9IEZPUjtcbiAgfVxuXG4gIGlmICh0eXBlb2YgdmFsdWUgPT09IE9CSkVDVCkge1xuICAgIGNvbnN0IGtleXMgPSBPYmplY3Qua2V5cyh2YWx1ZSk7XG5cbiAgICBrZXlzLmZvckVhY2goKGtleSkgPT4ge1xuICAgICAgdGhpcy5kb21FbGVtZW50W25hbWVdW2tleV0gPSB2YWx1ZVtrZXldO1xuICAgIH0pO1xuICB9IGVsc2UgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gQk9PTEVBTikge1xuICAgIGlmICh2YWx1ZSkge1xuICAgICAgdmFsdWUgPSBuYW1lOyAvLy9cblxuICAgICAgdGhpcy5kb21FbGVtZW50LnNldEF0dHJpYnV0ZShuYW1lLCB2YWx1ZSk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIHRoaXMuZG9tRWxlbWVudC5zZXRBdHRyaWJ1dGUobmFtZSwgdmFsdWUpO1xuICB9XG59XG5cbmZ1bmN0aW9uIGdldEF0dHJpYnV0ZShuYW1lKSB7IHJldHVybiB0aGlzLmRvbUVsZW1lbnQuZ2V0QXR0cmlidXRlKG5hbWUpOyB9XG5cbmZ1bmN0aW9uIGNsZWFyQXR0cmlidXRlKG5hbWUpIHsgdGhpcy5kb21FbGVtZW50LnJlbW92ZUF0dHJpYnV0ZShuYW1lKTsgfVxuXG5mdW5jdGlvbiBhZGRBdHRyaWJ1dGUobmFtZSwgdmFsdWUpIHsgdGhpcy5zZXRBdHRyaWJ1dGUobmFtZSwgdmFsdWUpOyB9XG5cbmZ1bmN0aW9uIHJlbW92ZUF0dHJpYnV0ZShuYW1lKSB7IHRoaXMuZG9tRWxlbWVudC5yZW1vdmVBdHRyaWJ1dGUobmFtZSk7IH1cblxuZnVuY3Rpb24gaGFzQXR0cmlidXRlKG5hbWUpIHsgcmV0dXJuIHRoaXMuZG9tRWxlbWVudC5oYXNBdHRyaWJ1dGUobmFtZSk7IH1cblxuZnVuY3Rpb24gc2V0Q2xhc3MoY2xhc3NOYW1lKSB7IHRoaXMuZG9tRWxlbWVudC5jbGFzc05hbWUgPSBjbGFzc05hbWU7IH1cblxuZnVuY3Rpb24gYWRkQ2xhc3MoY2xhc3NOYW1lKSB7IHRoaXMuZG9tRWxlbWVudC5jbGFzc0xpc3QuYWRkKGNsYXNzTmFtZSk7IH1cblxuZnVuY3Rpb24gcmVtb3ZlQ2xhc3MoY2xhc3NOYW1lKSB7IHRoaXMuZG9tRWxlbWVudC5jbGFzc0xpc3QucmVtb3ZlKGNsYXNzTmFtZSk7IH1cblxuZnVuY3Rpb24gdG9nZ2xlQ2xhc3MoY2xhc3NOYW1lKSB7IHRoaXMuZG9tRWxlbWVudC5jbGFzc0xpc3QudG9nZ2xlKGNsYXNzTmFtZSk7IH1cblxuZnVuY3Rpb24gaGFzQ2xhc3MoY2xhc3NOYW1lKSB7IHJldHVybiB0aGlzLmRvbUVsZW1lbnQuY2xhc3NMaXN0LmNvbnRhaW5zKGNsYXNzTmFtZSk7IH1cblxuZnVuY3Rpb24gaGFzQ2xhc3NlcyhjbGFzc05hbWVzKSB7XG4gIHJldHVybiBjbGFzc05hbWVzLmV2ZXJ5KChjbGFzc05hbWUpID0+IHtcbiAgICBpZiAodGhpcy5oYXNDbGFzcyhjbGFzc05hbWUpKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gIH0pO1xufVxuXG5mdW5jdGlvbiBjbGVhckNsYXNzZXMoKSB7IHRoaXMuZG9tRWxlbWVudC5jbGFzc05hbWUgPSBFTVBUWV9TVFJJTkc7IH1cblxuZnVuY3Rpb24gZ2V0VGFnTmFtZSgpIHsgcmV0dXJuIHRoaXMuZG9tRWxlbWVudC50YWdOYW1lOyB9XG5cbmZ1bmN0aW9uIGdldFN0eWxlKG5hbWUpIHsgcmV0dXJuIHRoaXMuZG9tRWxlbWVudC5zdHlsZVtuYW1lXTsgfVxuXG5mdW5jdGlvbiBzZXRTdHlsZShuYW1lLCB2YWx1ZSkgeyB0aGlzLmRvbUVsZW1lbnQuc3R5bGVbbmFtZV0gPSB2YWx1ZTsgfVxuXG5leHBvcnQgZGVmYXVsdCB7XG4gIG9uLFxuICBvZmYsXG4gIHNldEF0dHJpYnV0ZSxcbiAgZ2V0QXR0cmlidXRlLFxuICBjbGVhckF0dHJpYnV0ZSxcbiAgYWRkQXR0cmlidXRlLFxuICByZW1vdmVBdHRyaWJ1dGUsXG4gIGhhc0F0dHJpYnV0ZSxcbiAgc2V0Q2xhc3MsXG4gIGFkZENsYXNzLFxuICByZW1vdmVDbGFzcyxcbiAgdG9nZ2xlQ2xhc3MsXG4gIGhhc0NsYXNzLFxuICBoYXNDbGFzc2VzLFxuICBjbGVhckNsYXNzZXMsXG4gIGdldFRhZ05hbWUsXG4gIGdldFN0eWxlLFxuICBzZXRTdHlsZVxufTtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IENvbnRhaW5lckVsZW1lbnQgZnJvbSBcIi4uL2NvbnRhaW5lclwiO1xuaW1wb3J0IGNvbnRhaW5lckVsZW1lbnRNaXhpbnMgZnJvbSBcIi4uLy4uL21peGlucy9jb250YWluZXJFbGVtZW50XCI7XG5cbmltcG9ydCB7IFJFRiB9IGZyb20gXCIuLi8uLi9jb25zdGFudHNcIjtcblxuY2xhc3MgRWxlbWVudCBleHRlbmRzIENvbnRhaW5lckVsZW1lbnQge1xuICBtb3VudChwYXJlbnQsIHJlZmVyZW5jZSwgY29udGV4dCkge1xuICAgIHN1cGVyLm1vdW50KHBhcmVudCwgcmVmZXJlbmNlKTtcblxuICAgIGNvbnN0IGNoaWxkUGFyZW50ID0gdGhpcyxcbiAgICAgICAgICBjaGlsZFJlZmVyZW5jZSA9IG51bGwsXG4gICAgICAgICAgY2hpbGRDb250ZXh0ID0gY29udGV4dCxcbiAgICAgICAgICBjaGlsZHJlbiA9IHRoaXMuZ2V0Q2hpbGRyZW4oKTtcblxuICAgIGNoaWxkcmVuLmZvckVhY2goKGNoaWxkKSA9PiB7XG4gICAgICBjaGlsZC5tb3VudChjaGlsZFBhcmVudCwgY2hpbGRSZWZlcmVuY2UsIGNoaWxkQ29udGV4dCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmFwcGx5UHJvcHMoKTtcbiAgfVxuXG4gIHVubW91bnQoY29udGV4dCkge1xuICAgIGNvbnN0IGNoaWxkQ29udGV4dCA9IGNvbnRleHQsXG4gICAgICAgICAgY2hpbGRyZW4gPSB0aGlzLmdldENoaWxkcmVuKCk7XG5cbiAgICBjaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4ge1xuICAgICAgY2hpbGQudW5tb3VudChjaGlsZENvbnRleHQpO1xuICAgIH0pO1xuXG4gICAgc3VwZXIudW5tb3VudCgpO1xuICB9XG5cbiAgYXBwbHlQcm9wcygpIHtcbiAgICBjb25zdCBuYW1lcyA9IE9iamVjdC5rZXlzKHRoaXMucHJvcHMpO1xuXG4gICAgbmFtZXMuZm9yRWFjaCgobmFtZSkgPT4ge1xuICAgICAgY29uc3QgdmFsdWUgPSB0aGlzLnByb3BzW25hbWVdO1xuXG4gICAgICBpZiAoZmFsc2UpIHtcblxuICAgICAgfSBlbHNlIGlmICh0aGlzLmlzSGFuZGxlck5hbWUobmFtZSkpIHtcbiAgICAgICAgdGhpcy5zZXRIYW5kbGVyKG5hbWUsIHZhbHVlKTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5pc0F0dHJpYnV0ZU5hbWUobmFtZSkpIHtcbiAgICAgICAgdGhpcy5zZXRBdHRyaWJ1dGUobmFtZSwgdmFsdWUpO1xuICAgICAgfSBlbHNlIGlmIChuYW1lID09PSBSRUYpIHtcbiAgICAgICAgY29uc3QgY2FsbGJhY2sgPSB2YWx1ZTsgLy8vXG4gICAgICAgIFxuICAgICAgICBjYWxsYmFjayh0aGlzLmRvbUVsZW1lbnQpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgc2V0SGFuZGxlcihuYW1lLCB2YWx1ZSkge1xuICAgIGNvbnN0IGV2ZW50VHlwZSA9IG5hbWUuc3Vic3RyKDIpLnRvTG93ZXJDYXNlKCksIC8vL1xuICAgICAgICAgIGhhbmRsZXIgPSB2YWx1ZTsgIC8vL1xuXG4gICAgdGhpcy5kb21FbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoZXZlbnRUeXBlLCAgaGFuZGxlcik7XG4gIH1cblxuXHRpc0hhbmRsZXJOYW1lKG5hbWUpIHtcblx0XHRyZXR1cm4gL15vbi8udGVzdChuYW1lKTtcblx0fVxufVxuXG5PYmplY3QuYXNzaWduKEVsZW1lbnQucHJvdG90eXBlLCBjb250YWluZXJFbGVtZW50TWl4aW5zKTtcblxuZXhwb3J0IGRlZmF1bHQgRWxlbWVudDtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIGlzU1ZHVGFnTmFtZSh0YWdOYW1lKSB7XG4gIHJldHVybiBzdmdUYWdOYW1lcy5pbmNsdWRlcyh0YWdOYW1lKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzU1ZHQXR0cmlidXRlTmFtZShhdHRyaWJ1dGVOYW1lKSB7XG4gIHJldHVybiBzdmdBdHRyaWJ1dGVOYW1lcy5pbmNsdWRlcyhhdHRyaWJ1dGVOYW1lKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzSFRNTEF0dHJpYnV0ZU5hbWUoYXR0cmlidXRlTmFtZSkge1xuICByZXR1cm4gaHRtbEF0dHJpYnV0ZU5hbWVzLmluY2x1ZGVzKGF0dHJpYnV0ZU5hbWUpO1xufVxuXG5jb25zdCBzdmdUYWdOYW1lcyA9IFtcbiAgICAgICAgXCJhbHRHbHlwaFwiLCBcImFuaW1hdGVcIiwgXCJhbmltYXRlQ29sb3JcIiwgXCJhbmltYXRlTW90aW9uXCIsIFwiYW5pbWF0ZVRyYW5zZm9ybVwiLCBcImFuaW1hdGlvblwiLCBcImF1ZGlvXCIsXG4gICAgICAgIFwiY2lyY2xlXCIsIFwiY2xpcFBhdGhcIiwgXCJjb2xvci1wcm9maWxlXCIsIFwiY3Vyc29yXCIsXG4gICAgICAgIFwiZGVmc1wiLCBcImRlc2NcIiwgXCJkaXNjYXJkXCIsXG4gICAgICAgIFwiZWxsaXBzZVwiLFxuICAgICAgICBcImZlQmxlbmRcIiwgXCJmZUNvbG9yTWF0cml4XCIsIFwiZmVDb21wb25lbnRUcmFuc2ZlclwiLCBcImZlQ29tcG9zaXRlXCIsIFwiZmVDb252b2x2ZU1hdHJpeFwiLCBcImZlRGlmZnVzZUxpZ2h0aW5nXCIsIFwiZmVEaXNwbGFjZW1lbnRNYXBcIiwgXCJmZURpc3RhbnRMaWdodFwiLCBcImZlRHJvcFNoYWRvd1wiLCBcImZlRmxvb2RcIiwgXCJmZUZ1bmNBXCIsIFwiZmVGdW5jQlwiLCBcImZlRnVuY0dcIiwgXCJmZUZ1bmNSXCIsIFwiZmVHYXVzc2lhbkJsdXJcIiwgXCJmZUltYWdlXCIsIFwiZmVNZXJnZVwiLCBcImZlTWVyZ2VOb2RlXCIsIFwiZmVNb3JwaG9sb2d5XCIsIFwiZmVPZmZzZXRcIiwgXCJmZVBvaW50TGlnaHRcIiwgXCJmZVNwZWN1bGFyTGlnaHRpbmdcIiwgXCJmZVNwb3RMaWdodFwiLCBcImZlVGlsZVwiLCBcImZlVHVyYnVsZW5jZVwiLCBcImZpbHRlclwiLCBcImZvbnRcIiwgXCJmb250LWZhY2VcIiwgXCJmb250LWZhY2UtZm9ybWF0XCIsIFwiZm9udC1mYWNlLW5hbWVcIiwgXCJmb250LWZhY2UtdXJpXCIsIFwiZm9yZWlnbk9iamVjdFwiLFxuICAgICAgICBcImdcIiwgXCJnbHlwaFwiLCBcImdseXBoUmVmXCIsXG4gICAgICAgIFwiaGFuZGxlclwiLCBcImhhdGNoXCIsIFwiaGF0Y2hwYXRoXCIsIFwiaGtlcm5cIixcbiAgICAgICAgXCJpbWFnZVwiLCBcImxpbmVcIiwgXCJsaW5lYXJHcmFkaWVudFwiLFxuICAgICAgICBcImxpc3RlbmVyXCIsXG4gICAgICAgIFwibWFya2VyXCIsIFwibWFza1wiLCBcIm1lc2hcIiwgXCJtZXNoZ3JhZGllbnRcIiwgXCJtZXNocGF0Y2hcIiwgXCJtZXNocm93XCIsIFwibWV0YWRhdGFcIiwgXCJtaXNzaW5nLWdseXBoXCIsIFwibXBhdGhcIixcbiAgICAgICAgXCJwYXRoXCIsIFwicGF0dGVyblwiLCBcInBvbHlnb25cIiwgXCJwb2x5bGluZVwiLCBcInByZWZldGNoXCIsXG4gICAgICAgIFwicmFkaWFsR3JhZGllbnRcIiwgXCJyZWN0XCIsXG4gICAgICAgIFwic2NyaXB0XCIsIFwic2V0XCIsIFwic29saWRjb2xvclwiLCBcInN0b3BcIiwgXCJzdHlsZVwiLCBcInN2Z1wiLCBcInN3aXRjaFwiLCBcInN5bWJvbFwiLFxuICAgICAgICBcInRicmVha1wiLCBcInRleHRcIiwgXCJ0ZXh0QXJlYVwiLCBcInRleHRQYXRoXCIsIFwidGl0bGVcIiwgXCJ0cmVmXCIsIFwidHNwYW5cIixcbiAgICAgICAgXCJ1bmtub3duXCIsIFwidXNlXCIsXG4gICAgICAgIFwidmlkZW9cIiwgXCJ2aWV3XCIsIFwidmtlcm5cIlxuICAgICAgXSxcbiAgICAgIHN2Z0F0dHJpYnV0ZU5hbWVzID0gW1xuICAgICAgICBcImFjY2VudC1oZWlnaHRcIiwgXCJhY2N1bXVsYXRlXCIsIFwiYWRkaXRpdmVcIiwgXCJhbGlnbm1lbnQtYmFzZWxpbmVcIiwgXCJhbHBoYWJldGljXCIsIFwiYW1wbGl0dWRlXCIsIFwiYXJhYmljLWZvcm1cIiwgXCJhc2NlbnRcIiwgXCJhdHRyaWJ1dGVOYW1lXCIsIFwiYXR0cmlidXRlVHlwZVwiLCBcImF6aW11dGhcIixcbiAgICAgICAgXCJiYW5kd2lkdGhcIiwgXCJiYXNlRnJlcXVlbmN5XCIsIFwiYmFzZVByb2ZpbGVcIiwgXCJiYXNlbGluZS1zaGlmdFwiLCBcImJib3hcIiwgXCJiZWdpblwiLCBcImJpYXNcIiwgXCJieVwiLFxuICAgICAgICBcImNhbGNNb2RlXCIsIFwiY2FwLWhlaWdodFwiLCBcImNsaXBcIiwgXCJjbGFzc05hbWVcIiwgXCJjbGlwLXBhdGhcIiwgXCJjbGlwLXJ1bGVcIiwgXCJjbGlwUGF0aFVuaXRzXCIsIFwiY29sb3JcIiwgXCJjb2xvci1pbnRlcnBvbGF0aW9uXCIsIFwiY29sb3ItaW50ZXJwb2xhdGlvbi1maWx0ZXJzXCIsIFwiY29sb3ItcHJvZmlsZVwiLCBcImNvbG9yLXJlbmRlcmluZ1wiLCBcImNvbnRlbnRTY3JpcHRUeXBlXCIsIFwiY29udGVudFN0eWxlVHlwZVwiLCBcImNyb3Nzb3JpZ2luXCIsIFwiY3Vyc29yXCIsIFwiY3hcIiwgXCJjeVwiLFxuICAgICAgICBcImRcIiwgXCJkZWZhdWx0QWN0aW9uXCIsIFwiZGVzY2VudFwiLCBcImRpZmZ1c2VDb25zdGFudFwiLCBcImRpcmVjdGlvblwiLCBcImRpc3BsYXlcIiwgXCJkaXZpc29yXCIsIFwiZG9taW5hbnQtYmFzZWxpbmVcIiwgXCJkb3dubG9hZFwiLCBcImR1clwiLCBcImR4XCIsIFwiZHlcIixcbiAgICAgICAgXCJlZGdlTW9kZVwiLCBcImVkaXRhYmxlXCIsIFwiZWxldmF0aW9uXCIsIFwiZW5hYmxlLWJhY2tncm91bmRcIiwgXCJlbmRcIiwgXCJldmVudFwiLCBcImV4cG9uZW50XCIsIFwiZXh0ZXJuYWxSZXNvdXJjZXNSZXF1aXJlZFwiLFxuICAgICAgICBcImZpbGxcIiwgXCJmaWxsLW9wYWNpdHlcIiwgXCJmaWxsLXJ1bGVcIiwgXCJmaWx0ZXJcIiwgXCJmaWx0ZXJSZXNcIiwgXCJmaWx0ZXJVbml0c1wiLCBcImZsb29kLWNvbG9yXCIsIFwiZmxvb2Qtb3BhY2l0eVwiLCBcImZvY3VzSGlnaGxpZ2h0XCIsIFwiZm9jdXNhYmxlXCIsIFwiZm9udC1mYW1pbHlcIiwgXCJmb250LXNpemVcIiwgXCJmb250LXNpemUtYWRqdXN0XCIsIFwiZm9udC1zdHJldGNoXCIsIFwiZm9udC1zdHlsZVwiLCBcImZvbnQtdmFyaWFudFwiLCBcImZvbnQtd2VpZ2h0XCIsIFwiZm9ybWF0XCIsIFwiZnJcIiwgXCJmcm9tXCIsIFwiZnhcIiwgXCJmeVwiLFxuICAgICAgICBcImcxXCIsIFwiZzJcIiwgXCJnbHlwaC1uYW1lXCIsIFwiZ2x5cGgtb3JpZW50YXRpb24taG9yaXpvbnRhbFwiLCBcImdseXBoLW9yaWVudGF0aW9uLXZlcnRpY2FsXCIsIFwiZ2x5cGhSZWZcIiwgXCJncmFkaWVudFRyYW5zZm9ybVwiLCBcImdyYWRpZW50VW5pdHNcIixcbiAgICAgICAgXCJoYW5kbGVyXCIsIFwiaGFuZ2luZ1wiLCBcImhhdGNoQ29udGVudFVuaXRzXCIsIFwiaGF0Y2hVbml0c1wiLCBcImhlaWdodFwiLCBcImhvcml6LWFkdi14XCIsIFwiaG9yaXotb3JpZ2luLXhcIiwgXCJob3Jpei1vcmlnaW4teVwiLCBcImhyZWZcIiwgXCJocmVmbGFuZ1wiLFxuICAgICAgICBcImlkXCIsIFwiaWRlb2dyYXBoaWNcIiwgXCJpbWFnZS1yZW5kZXJpbmdcIiwgXCJpblwiLCBcImluMlwiLCBcImluaXRpYWxWaXNpYmlsaXR5XCIsIFwiaW50ZXJjZXB0XCIsXG4gICAgICAgIFwia1wiLCBcImsxXCIsIFwiazJcIiwgXCJrM1wiLCBcIms0XCIsIFwia2VybmVsTWF0cml4XCIsIFwia2VybmVsVW5pdExlbmd0aFwiLCBcImtlcm5pbmdcIiwgXCJrZXlQb2ludHNcIiwgXCJrZXlTcGxpbmVzXCIsIFwia2V5VGltZXNcIixcbiAgICAgICAgXCJsZW5ndGhBZGp1c3RcIiwgXCJsZXR0ZXItc3BhY2luZ1wiLCBcImxpZ2h0aW5nLWNvbG9yXCIsIFwibGltaXRpbmdDb25lQW5nbGVcIiwgXCJsb2NhbFwiLFxuICAgICAgICBcIm1hcmtlci1lbmRcIiwgXCJtYXJrZXItbWlkXCIsIFwibWFya2VyLXN0YXJ0XCIsIFwibWFya2VySGVpZ2h0XCIsIFwibWFya2VyVW5pdHNcIiwgXCJtYXJrZXJXaWR0aFwiLCBcIm1hc2tcIiwgXCJtYXNrQ29udGVudFVuaXRzXCIsIFwibWFza1VuaXRzXCIsIFwibWF0aGVtYXRpY2FsXCIsIFwibWF4XCIsIFwibWVkaWFcIiwgXCJtZWRpYUNoYXJhY3RlckVuY29kaW5nXCIsIFwibWVkaWFDb250ZW50RW5jb2RpbmdzXCIsIFwibWVkaWFTaXplXCIsIFwibWVkaWFUaW1lXCIsIFwibWV0aG9kXCIsIFwibWluXCIsIFwibW9kZVwiLFxuICAgICAgICBcIm5hbWVcIiwgXCJuYXYtZG93blwiLCBcIm5hdi1kb3duLWxlZnRcIiwgXCJuYXYtZG93bi1yaWdodFwiLCBcIm5hdi1sZWZ0XCIsIFwibmF2LW5leHRcIiwgXCJuYXYtcHJldlwiLCBcIm5hdi1yaWdodFwiLCBcIm5hdi11cFwiLCBcIm5hdi11cC1sZWZ0XCIsIFwibmF2LXVwLXJpZ2h0XCIsIFwibnVtT2N0YXZlc1wiLFxuICAgICAgICBcIm9ic2VydmVyXCIsIFwib2Zmc2V0XCIsIFwib3BhY2l0eVwiLCBcIm9wZXJhdG9yXCIsIFwib3JkZXJcIiwgXCJvcmllbnRcIiwgXCJvcmllbnRhdGlvblwiLCBcIm9yaWdpblwiLCBcIm92ZXJmbG93XCIsIFwib3ZlcmxheVwiLCBcIm92ZXJsaW5lLXBvc2l0aW9uXCIsIFwib3ZlcmxpbmUtdGhpY2tuZXNzXCIsXG4gICAgICAgIFwicGFub3NlLTFcIiwgXCJwYXRoXCIsIFwicGF0aExlbmd0aFwiLCBcInBhdHRlcm5Db250ZW50VW5pdHNcIiwgXCJwYXR0ZXJuVHJhbnNmb3JtXCIsIFwicGF0dGVyblVuaXRzXCIsIFwicGhhc2VcIiwgXCJwaXRjaFwiLCBcInBsYXliYWNrT3JkZXJcIiwgXCJwbGF5YmFja29yZGVyXCIsIFwicG9pbnRlci1ldmVudHNcIiwgXCJwb2ludHNcIiwgXCJwb2ludHNBdFhcIiwgXCJwb2ludHNBdFlcIiwgXCJwb2ludHNBdFpcIiwgXCJwcmVzZXJ2ZUFscGhhXCIsIFwicHJlc2VydmVBc3BlY3RSYXRpb1wiLCBcInByaW1pdGl2ZVVuaXRzXCIsIFwicHJvcGFnYXRlXCIsXG4gICAgICAgIFwiclwiLCBcInJhZGl1c1wiLCBcInJlZlhcIiwgXCJyZWZZXCIsIFwicmVuZGVyaW5nLWludGVudFwiLCBcInJlcGVhdENvdW50XCIsIFwicmVwZWF0RHVyXCIsIFwicmVxdWlyZWRFeHRlbnNpb25zXCIsIFwicmVxdWlyZWRGZWF0dXJlc1wiLCBcInJlcXVpcmVkRm9udHNcIiwgXCJyZXF1aXJlZEZvcm1hdHNcIiwgXCJyZXN0YXJ0XCIsIFwicmVzdWx0XCIsIFwicm90YXRlXCIsIFwicnhcIiwgXCJyeVwiLFxuICAgICAgICBcInNjYWxlXCIsIFwic2VlZFwiLCBcInNoYXBlLXJlbmRlcmluZ1wiLCBcInNpZGVcIiwgXCJzbG9wZVwiLCBcInNuYXBzaG90VGltZVwiLCBcInNwYWNpbmdcIiwgXCJzcGVjdWxhckNvbnN0YW50XCIsIFwic3BlY3VsYXJFeHBvbmVudFwiLCBcInNwcmVhZE1ldGhvZFwiLCBcInNyY1wiLCBcInN0YXJ0T2Zmc2V0XCIsIFwic3RkRGV2aWF0aW9uXCIsIFwic3RlbWhcIiwgXCJzdGVtdlwiLCBcInN0aXRjaFRpbGVzXCIsIFwic3RvcC1jb2xvclwiLCBcInN0b3Atb3BhY2l0eVwiLCBcInN0cmlrZXRocm91Z2gtcG9zaXRpb25cIiwgXCJzdHJpa2V0aHJvdWdoLXRoaWNrbmVzc1wiLCBcInN0cmluZ1wiLCBcInN0cm9rZVwiLCBcInN0cm9rZS1kYXNoYXJyYXlcIiwgXCJzdHJva2UtZGFzaG9mZnNldFwiLCBcInN0cm9rZS1saW5lY2FwXCIsIFwic3Ryb2tlLWxpbmVqb2luXCIsIFwic3Ryb2tlLW1pdGVybGltaXRcIiwgXCJzdHJva2Utb3BhY2l0eVwiLCBcInN0cm9rZS13aWR0aFwiLCBcInN0eWxlXCIsIFwic3VyZmFjZVNjYWxlXCIsIFwic3luY0JlaGF2aW9yXCIsIFwic3luY0JlaGF2aW9yRGVmYXVsdFwiLCBcInN5bmNNYXN0ZXJcIiwgXCJzeW5jVG9sZXJhbmNlXCIsIFwic3luY1RvbGVyYW5jZURlZmF1bHRcIiwgXCJzeXN0ZW1MYW5ndWFnZVwiLFxuICAgICAgICBcInRhYmxlVmFsdWVzXCIsIFwidGFyZ2V0XCIsIFwidGFyZ2V0WFwiLCBcInRhcmdldFlcIiwgXCJ0ZXh0LWFuY2hvclwiLCBcInRleHQtZGVjb3JhdGlvblwiLCBcInRleHQtcmVuZGVyaW5nXCIsIFwidGV4dExlbmd0aFwiLCBcInRpbWVsaW5lQmVnaW5cIiwgXCJ0aW1lbGluZWJlZ2luXCIsIFwidGl0bGVcIiwgXCJ0b1wiLCBcInRyYW5zZm9ybVwiLCBcInRyYW5zZm9ybUJlaGF2aW9yXCIsIFwidHlwZVwiLFxuICAgICAgICBcInUxXCIsIFwidTJcIiwgXCJ1bmRlcmxpbmUtcG9zaXRpb25cIiwgXCJ1bmRlcmxpbmUtdGhpY2tuZXNzXCIsIFwidW5pY29kZVwiLCBcInVuaWNvZGUtYmlkaVwiLCBcInVuaWNvZGUtcmFuZ2VcIiwgXCJ1bml0cy1wZXItZW1cIixcbiAgICAgICAgXCJ2LWFscGhhYmV0aWNcIiwgXCJ2LWhhbmdpbmdcIiwgXCJ2LWlkZW9ncmFwaGljXCIsIFwidi1tYXRoZW1hdGljYWxcIiwgXCJ2YWx1ZXNcIiwgXCJ2ZXJzaW9uXCIsIFwidmVydC1hZHYteVwiLCBcInZlcnQtb3JpZ2luLXhcIiwgXCJ2ZXJ0LW9yaWdpbi15XCIsIFwidmlld0JveFwiLCBcInZpZXdUYXJnZXRcIiwgXCJ2aXNpYmlsaXR5XCIsXG4gICAgICAgIFwid2lkdGhcIiwgXCJ3aWR0aHNcIiwgXCJ3b3JkLXNwYWNpbmdcIiwgXCJ3cml0aW5nLW1vZGVcIixcbiAgICAgICAgXCJ4XCIsIFwieC1oZWlnaHRcIiwgXCJ4MVwiLCBcIngyXCIsIFwieENoYW5uZWxTZWxlY3RvclwiLFxuICAgICAgICBcInlcIiwgXCJ5MVwiLCBcInkyXCIsIFwieUNoYW5uZWxTZWxlY3RvclwiLFxuICAgICAgICBcInpcIiwgXCJ6b29tQW5kUGFuXCJcbiAgICAgIF0sXG4gICAgICBodG1sQXR0cmlidXRlTmFtZXMgPSBbXG4gICAgICAgIFwiYWNjZXB0XCIsIFwiYWNjZXB0Q2hhcnNldFwiLCBcImFjY2Vzc0tleVwiLCBcImFjdGlvblwiLCBcImFsbG93XCIsIFwiYWxsb3dGdWxsU2NyZWVuXCIsIFwiYWxsb3dUcmFuc3BhcmVuY3lcIiwgXCJhbHRcIiwgXCJhc3luY1wiLCBcImF1dG9Db21wbGV0ZVwiLCBcImF1dG9Gb2N1c1wiLCBcImF1dG9QbGF5XCIsXG4gICAgICAgIFwiY2FwdHVyZVwiLCBcImNlbGxQYWRkaW5nXCIsIFwiY2VsbFNwYWNpbmdcIiwgXCJjaGFsbGVuZ2VcIiwgXCJjaGFyU2V0XCIsIFwiY2hlY2tlZFwiLCBcImNpdGVcIiwgXCJjbGFzc0lEXCIsIFwiY2xhc3NOYW1lXCIsIFwiY29sU3BhblwiLCBcImNvbHNcIiwgXCJjb250ZW50XCIsIFwiY29udGVudEVkaXRhYmxlXCIsIFwiY29udGV4dE1lbnVcIiwgXCJjb250cm9sc1wiLCBcImNvb3Jkc1wiLCBcImNyb3NzT3JpZ2luXCIsXG4gICAgICAgIFwiZGF0YVwiLCBcImRhdGVUaW1lXCIsIFwiZGVmYXVsdFwiLCBcImRlZmVyXCIsIFwiZGlyXCIsIFwiZGlzYWJsZWRcIiwgXCJkb3dubG9hZFwiLCBcImRyYWdnYWJsZVwiLFxuICAgICAgICBcImVuY1R5cGVcIixcbiAgICAgICAgXCJmb3JtXCIsIFwiZm9ybUFjdGlvblwiLCBcImZvcm1FbmNUeXBlXCIsIFwiZm9ybU1ldGhvZFwiLCBcImZvcm1Ob1ZhbGlkYXRlXCIsIFwiZm9ybVRhcmdldFwiLCBcImZyYW1lQm9yZGVyXCIsXG4gICAgICAgIFwiaGVhZGVyc1wiLCBcImhlaWdodFwiLCBcImhpZGRlblwiLCBcImhpZ2hcIiwgXCJocmVmXCIsIFwiaHJlZkxhbmdcIiwgXCJodG1sRm9yXCIsIFwiaHR0cEVxdWl2XCIsXG4gICAgICAgIFwiaWNvblwiLCBcImlkXCIsIFwiaW5wdXRNb2RlXCIsIFwiaW50ZWdyaXR5XCIsIFwiaXNcIixcbiAgICAgICAgXCJrZXlQYXJhbXNcIiwgXCJrZXlUeXBlXCIsIFwia2luZFwiLFxuICAgICAgICBcImxhYmVsXCIsIFwibGFuZ1wiLCBcImxpc3RcIiwgXCJsb29wXCIsIFwibG93XCIsXG4gICAgICAgIFwibWFuaWZlc3RcIiwgXCJtYXJnaW5IZWlnaHRcIiwgXCJtYXJnaW5XaWR0aFwiLCBcIm1heFwiLCBcIm1heExlbmd0aFwiLCBcIm1lZGlhXCIsIFwibWVkaWFHcm91cFwiLCBcIm1ldGhvZFwiLCBcIm1pblwiLCBcIm1pbkxlbmd0aFwiLCBcIm11bHRpcGxlXCIsIFwibXV0ZWRcIixcbiAgICAgICAgXCJuYW1lXCIsIFwibm9WYWxpZGF0ZVwiLCBcIm5vbmNlXCIsXG4gICAgICAgIFwib3BlblwiLCBcIm9wdGltdW1cIixcbiAgICAgICAgXCJwYXR0ZXJuXCIsIFwicGxhY2Vob2xkZXJcIiwgXCJwb3N0ZXJcIiwgXCJwcmVsb2FkXCIsIFwicHJvZmlsZVwiLFxuICAgICAgICBcInJhZGlvR3JvdXBcIiwgXCJyZWFkT25seVwiLCBcInJlbFwiLCBcInJlcXVpcmVkXCIsIFwicmV2ZXJzZWRcIiwgXCJyb2xlXCIsIFwicm93U3BhblwiLCBcInJvd3NcIixcbiAgICAgICAgXCJzYW5kYm94XCIsIFwic2NvcGVcIiwgXCJzY29wZWRcIiwgXCJzY3JvbGxpbmdcIiwgXCJzZWFtbGVzc1wiLCBcInNlbGVjdGVkXCIsIFwic2hhcGVcIiwgXCJzaXplXCIsIFwic2l6ZXNcIiwgXCJzcGFuXCIsIFwic3BlbGxDaGVja1wiLCBcInNyY1wiLCBcInNyY0RvY1wiLCBcInNyY0xhbmdcIiwgXCJzcmNTZXRcIiwgXCJzdGFydFwiLCBcInN0ZXBcIiwgXCJzdHlsZVwiLCBcInN1bW1hcnlcIixcbiAgICAgICAgXCJ0YWJJbmRleFwiLCBcInRhcmdldFwiLCBcInRpdGxlXCIsIFwidHlwZVwiLFxuICAgICAgICBcInVzZU1hcFwiLFxuICAgICAgICBcInZhbHVlXCIsXG4gICAgICAgIFwid2lkdGhcIixcbiAgICAgICAgXCJ3bW9kZVwiLFxuICAgICAgICBcIndyYXBcIlxuICAgICAgXTtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IEVsZW1lbnQgZnJvbSBcIi4uL2VsZW1lbnRcIjtcblxuaW1wb3J0IHsgaXNTVkdBdHRyaWJ1dGVOYW1lIH0gZnJvbSBcIi4uLy4uLy4uL3V0aWxpdGllcy9uYW1lXCI7XG5pbXBvcnQgeyBIVFRQX1dXV19XM19PUkdfMjAwMF9TVkcgfSBmcm9tIFwiLi4vLi4vLi4vY29uc3RhbnRzXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFNWR0VsZW1lbnQgZXh0ZW5kcyBFbGVtZW50IHtcbiAgY29uc3RydWN0b3IodGFnTmFtZSwgcHJvcHMpIHtcbiAgICBjb25zdCBkb21FbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudE5TKEhUVFBfV1dXX1czX09SR18yMDAwX1NWRywgdGFnTmFtZSk7XG5cbiAgICBzdXBlcihwcm9wcywgZG9tRWxlbWVudCk7XG4gIH1cblxuICBpc0F0dHJpYnV0ZU5hbWUobmFtZSkge1xuICAgIHJldHVybiBpc1NWR0F0dHJpYnV0ZU5hbWUobmFtZSk7XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IEVsZW1lbnQgZnJvbSBcIi4uL2VsZW1lbnRcIjtcblxuaW1wb3J0IHsgaXNIVE1MQXR0cmlidXRlTmFtZSB9IGZyb20gXCIuLi8uLi8uLi91dGlsaXRpZXMvbmFtZVwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBIVE1MRWxlbWVudCBleHRlbmRzIEVsZW1lbnQge1xuICBjb25zdHJ1Y3Rvcih0YWdOYW1lLCBwcm9wcykge1xuICAgIGNvbnN0IGRvbUVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KHRhZ05hbWUpO1xuXG4gICAgc3VwZXIocHJvcHMsIGRvbUVsZW1lbnQpO1xuICB9XG5cbiAgaXNBdHRyaWJ1dGVOYW1lKG5hbWUpIHtcbiAgICByZXR1cm4gaXNIVE1MQXR0cmlidXRlTmFtZShuYW1lKTtcbiAgfVxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgUmVhY3RFbGVtZW50IGZyb20gXCIuLi9yZWFjdFwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZWFjdENsYXNzRWxlbWVudCBleHRlbmRzIFJlYWN0RWxlbWVudCB7XG4gIGNvbnN0cnVjdG9yKHJlYWN0Q2xhc3MsIHByb3BzKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuXG4gICAgdGhpcy5yZWFjdENsYXNzID0gcmVhY3RDbGFzcztcblxuICAgIGNvbnN0IGluaXRpYWxTdGF0ZSA9IHRoaXMuZ2V0SW5pdGlhbFN0YXRlKCk7XG5cbiAgICB0aGlzLnNldEluaXRpYWxTdGF0ZShpbml0aWFsU3RhdGUpO1xuICB9XG5cbiAgcmVuZGVyKHVwZGF0ZSkge1xuICAgIHJldHVybiB0aGlzLnJlYWN0Q2xhc3MucmVuZGVyLmNhbGwodGhpcywgdXBkYXRlLCB0aGlzKTtcbiAgfVxuXG4gIGdldEluaXRpYWxTdGF0ZSgpIHtcbiAgICByZXR1cm4gdGhpcy5yZWFjdENsYXNzLmdldEluaXRpYWxTdGF0ZS5jYWxsKHRoaXMpO1xuICB9XG5cbiAgZ2V0Q2hpbGRDb250ZXh0KGNvbnRleHQpIHtcbiAgICByZXR1cm4gdGhpcy5yZWFjdENsYXNzLmdldENoaWxkQ29udGV4dC5jYWxsKHRoaXMsIGNvbnRleHQpO1xuICB9XG5cbiAgY2hpbGRDb250ZXh0U2V0KGNoaWxkQ29udGV4dCkge1xuICAgIHRoaXMucmVhY3RDbGFzcy5jaGlsZENvbnRleHRTZXQuY2FsbCh0aGlzLCBjaGlsZENvbnRleHQpO1xuICB9XG5cbiAgY29tcG9uZW50RGlkTW91bnQoKSB7XG4gICAgdGhpcy5yZWFjdENsYXNzLmNvbXBvbmVudERpZE1vdW50LmNhbGwodGhpcyk7XG4gIH1cblxuICBjb21wb25lbnRXaWxsVW5tb3VudCgpIHtcbiAgICB0aGlzLnJlYWN0Q2xhc3MuY29tcG9uZW50V2lsbFVubW91bnQuY2FsbCh0aGlzKTtcbiAgfVxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgUmVhY3RFbGVtZW50IGZyb20gXCIuLi9yZWFjdFwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZWFjdEZ1bmN0aW9uRWxlbWVudCBleHRlbmRzIFJlYWN0RWxlbWVudCB7XG4gIGNvbnN0cnVjdG9yKHJlYWN0RnVuY3Rpb24sIHByb3BzKSB7XG4gICAgc3VwZXIocHJvcHMpO1xuXG4gICAgdGhpcy5yZWFjdEZ1bmN0aW9uID0gcmVhY3RGdW5jdGlvbjtcbiAgfVxuIFxuICByZW5kZXIodXBkYXRlKSB7XG4gICAgcmV0dXJuIHRoaXMucmVhY3RGdW5jdGlvbih0aGlzLnByb3BzLCB0aGlzLmNvbnRleHQsIHVwZGF0ZSwgdGhpcyk7XG4gIH1cblxuICBnZXRJbml0aWFsU3RhdGUoKSB7XG4gICAgLy8vXG4gIH1cblxuICBnZXRDaGlsZENvbnRleHQoY29udGV4dCkge1xuICAgIHJldHVybiBjb250ZXh0O1xuICB9XG5cbiAgY2hpbGRDb250ZXh0U2V0KGNoaWxkQ29udGV4dCkge1xuICAgIC8vL1xuICB9XG5cbiAgY29tcG9uZW50RGlkTW91bnQoKSB7XG4gICAgLy8vXG4gIH1cbiBcbiAgY29tcG9uZW50V2lsbFVubW91bnQoKSB7XG4gICAgLy8vXG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IENvbnRhaW5lckVsZW1lbnQgZnJvbSBcIi4uL2NvbnRhaW5lclwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBUZXh0RWxlbWVudCBleHRlbmRzIENvbnRhaW5lckVsZW1lbnQge1xuICBjb25zdHJ1Y3Rvcih0ZXh0KSB7XG4gICAgY29uc3QgZG9tRWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZVRleHROb2RlKHRleHQpLFxuICAgICAgICAgIGNoaWxkcmVuID0gW10sXG4gICAgICAgICAgcHJvcHMgPSB7XG4gICAgICAgICAgICBjaGlsZHJlblxuICAgICAgICAgIH07XG5cbiAgICBzdXBlcihwcm9wcywgZG9tRWxlbWVudCk7XG4gIH1cblxuICBtb3VudChwYXJlbnQsIHJlZmVyZW5jZSwgY29udGV4dCkge1xuICAgIHN1cGVyLm1vdW50KHBhcmVudCwgcmVmZXJlbmNlKTtcbiAgfVxuICBcbiAgdW5tb3VudChjb250ZXh0KSB7XG4gICAgc3VwZXIudW5tb3VudCgpO1xuICB9XG5cbiAgZ2V0VGV4dCgpIHtcbiAgICBjb25zdCBub2RlVmFsdWUgPSB0aGlzLmRvbUVsZW1lbnQubm9kZVZhbHVlLFxuICAgICAgICAgIHRleHQgPSBub2RlVmFsdWU7IC8vL1xuXG4gICAgcmV0dXJuIHRleHQ7XG4gIH1cblxuICBzZXRUZXh0KHRleHQpIHtcbiAgICBjb25zdCBub2RlVmFsdWUgPSB0ZXh0OyAvLy9cblxuICAgIHRoaXMuZG9tRWxlbWVudC5ub2RlVmFsdWUgPSBub2RlVmFsdWU7XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFRleHRFbGVtZW50IGZyb20gXCIuLi92aXJ0dWFsRE9NL2NvbnRhaW5lci90ZXh0RWxlbWVudFwiO1xuXG5pbXBvcnQgeyBTVFJJTkcgfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5cbmV4cG9ydCBmdW5jdGlvbiByZW1vdmVGYWxzZXlDaGlsZHJlbihjaGlsZHJlbikge1xuICBjaGlsZHJlbiA9IGNoaWxkcmVuLnJlZHVjZSgoY2hpbGRyZW4sIGNoaWxkKSA9PiB7XG4gICAgaWYgKGNoaWxkKSB7XG4gICAgICBjaGlsZHJlbi5wdXNoKGNoaWxkKTtcbiAgICB9XG5cbiAgICByZXR1cm4gY2hpbGRyZW47XG4gIH0sIFtdKTtcblxuICByZXR1cm4gY2hpbGRyZW47XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZXBsYWNlU3RyaW5nc1dpdGhUZXh0Q2hpbGRyZW4oY2hpbGRyZW4pIHtcbiAgY2hpbGRyZW4gPSBjaGlsZHJlbi5tYXAoKGNoaWxkKSA9PiB7ICAvLy9cbiAgICBpZiAodHlwZW9mIGNoaWxkID09PSBTVFJJTkcpIHtcbiAgICAgIGNvbnN0IHRleHQgPSBjaGlsZCwgIC8vL1xuICAgICAgICAgICAgdGV4dEVsZW1lbnQgPSBuZXcgVGV4dEVsZW1lbnQodGV4dCk7XG5cbiAgICAgIGNoaWxkID0gdGV4dEVsZW1lbnQ7IC8vL1xuICAgIH1cblxuICAgIHJldHVybiBjaGlsZDtcbiAgfSk7XG5cbiAgcmV0dXJuIGNoaWxkcmVuO1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgUmVhY3RDbGFzcyBmcm9tIFwiLi9yZWFjdENsYXNzXCI7XG5pbXBvcnQgUmVhY3RDb21wb25lbnQgZnJvbSBcIi4vcmVhY3RDb21wb25lbnRcIjtcblxuaW1wb3J0IFNWR0VsZW1lbnQgZnJvbSBcIi4vdmlydHVhbERPTS9jb250YWluZXIvZWxlbWVudC9zdmdcIjtcbmltcG9ydCBIVE1MRWxlbWVudCBmcm9tIFwiLi92aXJ0dWFsRE9NL2NvbnRhaW5lci9lbGVtZW50L2h0bWxcIjtcbmltcG9ydCBSZWFjdENsYXNzRWxlbWVudCBmcm9tIFwiLi92aXJ0dWFsRE9NL3JlYWN0L2NsYXNzXCI7XG5pbXBvcnQgUmVhY3RGdW5jdGlvbkVsZW1lbnQgZnJvbSBcIi4vdmlydHVhbERPTS9yZWFjdC9mdW5jdGlvblwiO1xuXG5pbXBvcnQgeyBmbGF0dGVuIH0gZnJvbSBcIi4vdXRpbGl0aWVzL2FycmF5XCI7XG5pbXBvcnQgeyBpc1NWR1RhZ05hbWUgfSBmcm9tIFwiLi91dGlsaXRpZXMvbmFtZVwiO1xuaW1wb3J0IHsgU1RSSU5HLCBGVU5DVElPTiB9IGZyb20gXCIuL2NvbnN0YW50c1wiO1xuaW1wb3J0IHsgcmVtb3ZlRmFsc2V5Q2hpbGRyZW4sIHJlcGxhY2VTdHJpbmdzV2l0aFRleHRDaGlsZHJlbiB9IGZyb20gXCIuL3V0aWxpdGllcy9zYW5pdGlpc2VcIjtcblxuZnVuY3Rpb24gY3JlYXRlQ2xhc3Mob2JqZWN0KSB7XG4gIHJldHVybiBSZWFjdENsYXNzLmNyZWF0ZShvYmplY3QpO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVFbGVtZW50KGZpcnN0QXJndW1lbnQsIHByb3BlcnRpZXMsIC4uLmNoaWxkcmVuKSB7XG4gIGxldCBlbGVtZW50ID0gbnVsbDtcblxuICBpZiAoZmlyc3RBcmd1bWVudCkge1xuICAgIGNoaWxkcmVuID0gc2FuaXRpc2VDaGlsZHJlbihjaGlsZHJlbik7XG5cbiAgICBjb25zdCBwcm9wcyA9IE9iamVjdC5hc3NpZ24oe30sIHByb3BlcnRpZXMsIHtcbiAgICAgIGNoaWxkcmVuXG4gICAgfSk7XG5cbiAgICBpZiAoZmFsc2UpIHtcbiAgICAgIC8vL1xuICAgIH0gZWxzZSBpZiAodHlwZW9mIGZpcnN0QXJndW1lbnQgPT09IFNUUklORykge1xuICAgICAgY29uc3QgdGFnTmFtZSA9IGZpcnN0QXJndW1lbnQ7ICAvLy9cblxuICAgICAgZWxlbWVudCA9IGlzU1ZHVGFnTmFtZSh0YWdOYW1lKSA/XG4gICAgICAgICAgICAgICAgICBuZXcgU1ZHRWxlbWVudCh0YWdOYW1lLCBwcm9wcykgOlxuICAgICAgICAgICAgICAgICAgICBuZXcgSFRNTEVsZW1lbnQodGFnTmFtZSwgcHJvcHMpO1xuICAgIH0gZWxzZSBpZiAoUmVhY3RDbGFzcy5pc1Byb3RvdHlwZU9mKGZpcnN0QXJndW1lbnQpKSB7XG4gICAgICBjb25zdCByZWFjdENsYXNzID0gZmlyc3RBcmd1bWVudCwgLy8vXG4gICAgICAgICAgICByZWFjdENsYXNzRWxlbWVudCA9IG5ldyBSZWFjdENsYXNzRWxlbWVudChyZWFjdENsYXNzLCBwcm9wcyk7XG5cbiAgICAgIGVsZW1lbnQgPSByZWFjdENsYXNzRWxlbWVudDsgIC8vL1xuXG4gICAgICBjb25zdCB7IG1peGlucyB9ID0gcmVhY3RDbGFzcztcblxuICAgICAgYXNzaWduTWl4aW5zKG1peGlucywgZWxlbWVudCk7XG4gICAgfSBlbHNlIGlmIChSZWFjdENvbXBvbmVudC5pc1Byb3RvdHlwZU9mKGZpcnN0QXJndW1lbnQpKSB7XG4gICAgICBjb25zdCBSZWFjdENvbXBvbmVudFN1YkNsYXNzID0gZmlyc3RBcmd1bWVudCwgIC8vL1xuICAgICAgICAgICAgcmVhY3RDb21wb25lbnQgPSBuZXcgUmVhY3RDb21wb25lbnRTdWJDbGFzcyhwcm9wcyk7XG5cbiAgICAgIGVsZW1lbnQgPSByZWFjdENvbXBvbmVudDsgLy8vXG5cbiAgICAgIGFzc2lnblJlYWN0Q29tcG9uZW50TWl4aW5zKFJlYWN0Q29tcG9uZW50U3ViQ2xhc3MsIGVsZW1lbnQpO1xuICAgIH0gZWxzZSBpZiAodHlwZW9mIGZpcnN0QXJndW1lbnQgPT09IEZVTkNUSU9OKSB7XG4gICAgICBjb25zdCByZWFjdEZ1bmN0aW9uID0gZmlyc3RBcmd1bWVudCwgIC8vL1xuICAgICAgICAgICAgcmVhY3RGdW5jdGlvbkVsZW1lbnQgPSBuZXcgUmVhY3RGdW5jdGlvbkVsZW1lbnQocmVhY3RGdW5jdGlvbiwgcHJvcHMpO1xuXG4gICAgICBlbGVtZW50ID0gcmVhY3RGdW5jdGlvbkVsZW1lbnQ7IC8vL1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBlbGVtZW50O1xufVxuXG5jb25zdCBDb21wb25lbnQgPSBSZWFjdENvbXBvbmVudCwgLy8vXG4gICAgICBSZWFjdCA9IHtcbiAgICAgICAgQ29tcG9uZW50LFxuICAgICAgICBjcmVhdGVDbGFzcyxcbiAgICAgICAgY3JlYXRlRWxlbWVudFxuICAgICAgfTtcblxuZXhwb3J0IGRlZmF1bHQgUmVhY3Q7XG5cbmZ1bmN0aW9uIHNhbml0aXNlQ2hpbGRyZW4oY2hpbGRyZW4pIHtcbiAgY2hpbGRyZW4gPSBmbGF0dGVuKGNoaWxkcmVuKTtcblxuICBjaGlsZHJlbiA9IHJlbW92ZUZhbHNleUNoaWxkcmVuKGNoaWxkcmVuKTtcblxuICBjaGlsZHJlbiA9IHJlcGxhY2VTdHJpbmdzV2l0aFRleHRDaGlsZHJlbihjaGlsZHJlbik7XG5cbiAgcmV0dXJuIGNoaWxkcmVuO1xufVxuXG5mdW5jdGlvbiBhc3NpZ25SZWFjdENvbXBvbmVudE1peGlucyhSZWFjdENvbXBvbmVudFN1YkNsYXNzLCBlbGVtZW50KSB7XG4gIGNvbnN0IHsgbWl4aW5zIH0gPSBSZWFjdENvbXBvbmVudFN1YkNsYXNzO1xuXG4gIGNvbnN0IFJlYWN0Q29tcG9uZW50U3ViQ2xhc3NQcm90b3R5cGUgPSBPYmplY3QuZ2V0UHJvdG90eXBlT2YoUmVhY3RDb21wb25lbnRTdWJDbGFzcyk7IC8vL1xuXG4gIGlmIChSZWFjdENvbXBvbmVudFN1YkNsYXNzUHJvdG90eXBlICE9PSBSZWFjdENvbXBvbmVudCkge1xuICAgIFJlYWN0Q29tcG9uZW50U3ViQ2xhc3MgPSBSZWFjdENvbXBvbmVudFN1YkNsYXNzUHJvdG90eXBlOyAvLy9cblxuICAgIGFzc2lnblJlYWN0Q29tcG9uZW50TWl4aW5zKFJlYWN0Q29tcG9uZW50U3ViQ2xhc3MsIGVsZW1lbnQpO1xuICB9XG5cbiAgYXNzaWduTWl4aW5zKG1peGlucywgZWxlbWVudCk7XG59XG5cbmZ1bmN0aW9uIGFzc2lnbk1peGlucyhtaXhpbnMsIGVsZW1lbnQpIHtcbiAgaWYgKG1peGlucykge1xuICAgIG1peGlucy5mb3JFYWNoKChtaXhpbikgPT4ge1xuICAgICAgY29uc3QgeyBuYW1lIH0gPSBtaXhpbjtcblxuICAgICAgZWxlbWVudFtuYW1lXSA9IG1peGluLmJpbmQoZWxlbWVudCk7XG4gICAgfSk7XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IENvbnRhaW5lckVsZW1lbnQgZnJvbSBcIi4vdmlydHVhbERPTS9jb250YWluZXJcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUmVhY3RET00ge1xuICBzdGF0aWMgcmVuZGVyKGVsZW1lbnQsIHBhcmVudERPTUVsZW1lbnQpIHtcbiAgICBjb25zdCBwYXJlbnQgPSBDb250YWluZXJFbGVtZW50LmZyb21ET01FbGVtZW50KHBhcmVudERPTUVsZW1lbnQpLFxuICAgICAgICAgIHJlZmVyZW5jZSA9IG51bGwsXG4gICAgICAgICAgY29udGV4dCA9IHt9O1xuXG4gICAgZWxlbWVudC5tb3VudChwYXJlbnQsIHJlZmVyZW5jZSwgY29udGV4dCk7XG4gIH1cbn1cbiIsICIndXNlIHN0cmljdCc7XG5cbmV4cG9ydCB7IGRlZmF1bHQgYXMgUmVhY3QgfSBmcm9tIFwiLi9yZWFjdFwiO1xuZXhwb3J0IHsgZGVmYXVsdCBhcyBSZWFjdERPTSB9IGZyb20gXCIuL3JlYWN0RE9NXCI7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBjb25zdCBjcmVhdGVTdG9yZSA9IChyZWR1Y2VyKSA9PiB7XG4gIGxldCBzdGF0ZSxcbiAgICAgIGxpc3RlbmVycyA9IFtdO1xuXG4gIGNvbnN0IGdldFN0YXRlID0gKCkgPT4ge1xuICAgIHJldHVybiBzdGF0ZTtcbiAgfTtcblxuICBjb25zdCBkaXNwYXRjaCA9IChhY3Rpb24pID0+IHtcbiAgICBzdGF0ZSA9IHJlZHVjZXIoc3RhdGUsIGFjdGlvbik7XG5cbiAgICBsaXN0ZW5lcnMuZm9yRWFjaCgobGlzdGVuZXIpID0+IHtcbiAgICAgIGxpc3RlbmVyKCk7XG4gICAgfSk7XG4gIH07XG5cbiAgY29uc3Qgc3Vic2NyaWJlID0gKGxpc3RlbmVyKSA9PiB7XG4gICAgbGlzdGVuZXJzLnB1c2gobGlzdGVuZXIpO1xuXG4gICAgcmV0dXJuICgoKSA9PiB7XG4gICAgICB1bnN1YnNjcmliZShsaXN0ZW5lcik7XG4gICAgfSk7XG4gIH07XG5cbiAgY29uc3QgdW5zdWJzY3JpYmUgPSAobCkgPT4ge1xuICAgIGxpc3RlbmVycyA9IGxpc3RlbmVycy5maWx0ZXIoKGxpc3RlbmVyKSA9PiB7XG4gICAgICByZXR1cm4gKGxpc3RlbmVyICE9PSBsKTtcbiAgICB9KTtcbiAgfTtcblxuICBkaXNwYXRjaCgpO1xuXG4gIHJldHVybiB7IGdldFN0YXRlLCBkaXNwYXRjaCwgc3Vic2NyaWJlLCB1bnN1YnNjcmliZSB9O1xufTtcblxuZXhwb3J0IGNvbnN0IGNvbWJpbmVSZWR1Y2VycyA9IChyZWR1Y2VycykgPT4ge1xuICByZXR1cm4gKHN0YXRlID0ge30sIGFjdGlvbikgPT4ge1xuICAgIGNvbnN0IGtleXMgPSBPYmplY3Qua2V5cyhyZWR1Y2VycyksXG4gICAgICAgICAgbmV4dFN0YXRlID0ga2V5cy5yZWR1Y2UoKG5leHRTdGF0ZSwga2V5KSA9PiB7XG4gICAgICAgICAgICBjb25zdCByZWR1Y2VyID0gcmVkdWNlcnNba2V5XTtcblxuICAgICAgICAgICAgbmV4dFN0YXRlW2tleV0gPSByZWR1Y2VyKHN0YXRlW2tleV0sIGFjdGlvbik7XG5cbiAgICAgICAgICAgIHJldHVybiBuZXh0U3RhdGU7XG4gICAgICAgICAgfSwge30pO1xuXG4gICAgcmV0dXJuIG5leHRTdGF0ZTtcbiAgfTtcbn07XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBjb25zdCBST09UID0gXCJyb290XCI7XG5leHBvcnQgY29uc3QgTk9ORSA9ICdub25lJztcbmV4cG9ydCBjb25zdCBBRERfVE9ETyA9IFwiQUREX1RPRE9cIjtcbmV4cG9ydCBjb25zdCBTSE9XX0FMTCA9IFwiU0hPV19BTExcIjtcbmV4cG9ydCBjb25zdCBTSE9XX0FDVElWRSA9IFwiU0hPV19BQ1RJVkVcIjtcbmV4cG9ydCBjb25zdCBUT0dHTEVfVE9ETyA9IFwiVE9HR0xFX1RPRE9cIjtcbmV4cG9ydCBjb25zdCBMSU5FX1RIUk9VR0ggPSBcImxpbmUtdGhyb3VnaFwiO1xuZXhwb3J0IGNvbnN0IEVNUFRZX1NUUklORyA9IFwiXCI7XG5leHBvcnQgY29uc3QgU0hPV19DT01QTEVURUQgPSBcIlNIT1dfQ09NUExFVEVEXCI7XG5leHBvcnQgY29uc3QgU0VUX1ZJU0lCSUxJVFlfRklMVEVSID0gXCJTRVRfVklTSUJJTElUWV9GSUxURVJcIjtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgQUREX1RPRE8sIFRPR0dMRV9UT0RPIH0gZnJvbSBcIi4uL2NvbnN0YW50c1wiO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiB0b2RvcyhzdGF0ZSA9IFtdLCBhY3Rpb24gPSB7fSkge1xuICBjb25zdCB7IHR5cGUgfSA9IGFjdGlvbjtcblxuICBsZXQgdG9kb3MgPSBzdGF0ZTtcblxuICBzd2l0Y2ggKHR5cGUpIHtcbiAgICBjYXNlIEFERF9UT0RPIDpcbiAgICAgIHRvZG9zID0gYWRkVG9kb1RvVG9kb3ModG9kb3MsIGFjdGlvbik7XG5cbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSBUT0dHTEVfVE9ETyA6XG4gICAgICB0b2RvcyA9IHRvZ2dsZVRvZG9zKHRvZG9zLCBhY3Rpb24pO1xuXG4gICAgICBicmVhaztcbiAgfVxuXG4gIHN0YXRlID0gdG9kb3M7XG5cbiAgcmV0dXJuIHN0YXRlO1xufVxuXG5mdW5jdGlvbiBhZGRUb2RvVG9Ub2Rvcyh0b2RvcywgYWN0aW9uKSB7XG4gIGNvbnN0IHsgaWQsIHRleHQgfSA9IGFjdGlvbixcbiAgICAgICAgY29tcGxldGVkID0gZmFsc2UsXG4gICAgICAgIHRvZG8gPSB7XG4gICAgICAgICAgaWQsXG4gICAgICAgICAgdGV4dCxcbiAgICAgICAgICBjb21wbGV0ZWRcbiAgICAgICAgfTtcblxuICB0b2RvcyA9IFtcbiAgICAuLi50b2RvcyxcbiAgICB0b2RvXG4gIF07XG5cbiAgcmV0dXJuIHRvZG9zO1xufVxuXG5mdW5jdGlvbiB0b2dnbGVUb2Rvcyh0b2RvcywgYWN0aW9uKSB7XG4gIGNvbnN0IHsgaWQgfSA9IGFjdGlvbjtcblxuICB0b2RvcyA9IHRvZG9zLm1hcCgodG9kbykgPT4ge1xuICAgIGlmICh0b2RvLmlkID09PSBpZCkge1xuICAgICAgbGV0IHsgY29tcGxldGVkIH0gPSB0b2RvO1xuXG4gICAgICBjb21wbGV0ZWQgPSAhY29tcGxldGVkO1xuXG4gICAgICB0b2RvLmNvbXBsZXRlZCA9IGNvbXBsZXRlZDtcbiAgICB9XG5cbiAgICByZXR1cm4gdG9kbztcbiAgfSk7XG5cbiAgcmV0dXJuIHRvZG9zO1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBTSE9XX0FMTCwgU0VUX1ZJU0lCSUxJVFlfRklMVEVSIH0gZnJvbSBcIi4uL2NvbnN0YW50c1wiO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiB2aXNpYmlsaXR5RmlsdGVyKHN0YXRlID0gU0hPV19BTEwsIGFjdGlvbiA9IHt9KSB7XG4gIGNvbnN0IHsgdHlwZSB9ID0gYWN0aW9uO1xuXG4gIHN3aXRjaCAodHlwZSkge1xuICAgIGNhc2UgU0VUX1ZJU0lCSUxJVFlfRklMVEVSIDpcbiAgICAgIGNvbnN0IHsgdmlzaWJpbGl0eUZpbHRlciB9ID0gYWN0aW9uO1xuXG4gICAgICBzdGF0ZSA9IHZpc2liaWxpdHlGaWx0ZXI7XG5cbiAgICAgIGJyZWFrO1xuICB9XG5cbiAgcmV0dXJuIHN0YXRlO1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBjb21iaW5lUmVkdWNlcnMgfSBmcm9tIFwiLi9yZWR1eFwiO1xuXG5pbXBvcnQgdG9kb3MgZnJvbSBcIi4vcmVkdWNlci90b2Rvc1wiO1xuaW1wb3J0IHZpc2liaWxpdHlGaWx0ZXIgZnJvbSBcIi4vcmVkdWNlci92aXNpYmlsaXR5RmlsdGVyXCI7XG5cbmNvbnN0IHJlZHVjZXIgPSBjb21iaW5lUmVkdWNlcnMoe1xuICB0b2RvcyxcbiAgdmlzaWJpbGl0eUZpbHRlclxufSk7XG5cbmV4cG9ydCBkZWZhdWx0IHJlZHVjZXI7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IFJlYWN0IH0gZnJvbSBcIi4uLy4uLy4uL2luZGV4XCI7IC8vL1xuXG5pbXBvcnQgeyBTRVRfVklTSUJJTElUWV9GSUxURVIgfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5cbmNvbnN0IHsgQ29tcG9uZW50IH0gPSBSZWFjdDtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRmlsdGVyTGluayBleHRlbmRzIENvbXBvbmVudCB7XG4gIHVwZGF0ZUhhbmRsZXIgPSAoKSA9PiB7XG4gICAgdGhpcy5mb3JjZVVwZGF0ZSgpO1xuICB9XG5cbiAgY29tcG9uZW50RGlkTW91bnQoKSB7XG4gICAgY29uc3QgeyBzdG9yZSB9ID0gdGhpcy5jb250ZXh0O1xuXG4gICAgdGhpcy51bnN1YnNjcmliZSA9IHN0b3JlLnN1YnNjcmliZSh0aGlzLnVwZGF0ZUhhbmRsZXIpO1xuICB9XG5cbiAgY29tcG9uZW50V2lsbFVubW91bnQoKSB7XG4gICAgdGhpcy51bnN1YnNjcmliZSgpO1xuICB9XG5cbiAgcmVuZGVyKCkge1xuICAgIGNvbnN0IHsgc3RvcmUgfSA9IHRoaXMuY29udGV4dCxcbiAgICAgICAgICBzdGF0ZSA9IHN0b3JlLmdldFN0YXRlKCksXG4gICAgICAgICAgeyB2aXNpYmlsaXR5RmlsdGVyIH0gPSBzdGF0ZSxcbiAgICAgICAgICB7IGNoaWxkcmVuLCBmaWx0ZXIgfSA9IHRoaXMucHJvcHMsXG4gICAgICAgICAgYWN0aXZlID0gKGZpbHRlciA9PT0gdmlzaWJpbGl0eUZpbHRlcik7XG5cbiAgICBpZiAoYWN0aXZlKSB7XG4gICAgICByZXR1cm4gKFxuXG4gICAgICAgIDxzcGFuPntjaGlsZHJlbn08L3NwYW4+XG5cbiAgICAgICk7XG4gICAgfVxuXG4gICAgcmV0dXJuIChcblxuICAgICAgPGEgaHJlZj1cIiNcIlxuICAgICAgICAgY2xhc3NOYW1lPVwiZmlsdGVyXCJcbiAgICAgICAgIG9uQ2xpY2s9eyhldmVudCkgPT4ge1xuXG4gICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cbiAgICAgICAgICAgY29uc3QgdHlwZSA9IFNFVF9WSVNJQklMSVRZX0ZJTFRFUixcbiAgICAgICAgICAgICAgICAgdmlzaWJpbGl0eUZpbHRlciA9IGZpbHRlcixcbiAgICAgICAgICAgICAgICAgYWN0aW9uID0ge1xuICAgICAgICAgICAgICAgICAgIHR5cGUsXG4gICAgICAgICAgICAgICAgICAgdmlzaWJpbGl0eUZpbHRlclxuICAgICAgICAgICAgICAgICB9O1xuXG4gICAgICAgICAgIHN0b3JlLmRpc3BhdGNoKGFjdGlvbik7XG5cbiAgICAgICAgIH19XG4gICAgICA+XG4gICAgICAgIHtjaGlsZHJlbn1cbiAgICAgIDwvYT5cbiAgICApO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IFJlYWN0IH0gZnJvbSBcIi4uLy4uLy4uL2luZGV4XCI7IC8vL1xuXG5pbXBvcnQgRmlsdGVyTGluayBmcm9tIFwiLi9maWx0ZXJMaW5rXCI7XG5cbmltcG9ydCB7IFNIT1dfQUxMLCBTSE9XX0FDVElWRSwgU0hPV19DT01QTEVURUQgfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5cbmNvbnN0IEZvb3RlciA9IChwcm9wcywgY29udGV4dCkgPT5cblxuICA8cD5cbiAgICB7XCJTaG93OiBcIn1cbiAgICA8RmlsdGVyTGluayBmaWx0ZXI9e1NIT1dfQUxMfT5BbGw8L0ZpbHRlckxpbms+XG4gICAge1wiIC0gXCJ9XG4gICAgPEZpbHRlckxpbmsgZmlsdGVyPXtTSE9XX0FDVElWRX0+QWN0aXZlPC9GaWx0ZXJMaW5rPlxuICAgIHtcIiAtIFwifVxuICAgIDxGaWx0ZXJMaW5rIGZpbHRlcj17U0hPV19DT01QTEVURUR9PkNvbXBsZXRlZDwvRmlsdGVyTGluaz5cbiAgPC9wPlxuXG47XG5cbmV4cG9ydCBkZWZhdWx0IEZvb3RlcjtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QgfSBmcm9tIFwiLi4vLi4vLi4vaW5kZXhcIjsgLy8vXG5cbmltcG9ydCB7IEFERF9UT0RPLCBFTVBUWV9TVFJJTkcgfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5cbmxldCBpZCA9IDAsXG4gICAgaW5wdXRET01FbGVtZW50O1xuXG5jb25zdCBBZGRUb2RvID0gKHByb3BzLCBjb250ZXh0KSA9PiB7XG4gIGNvbnN0IHsgc3RvcmUgfSA9IGNvbnRleHQ7XG5cbiAgcmV0dXJuIChcblxuICAgIDxkaXY+XG4gICAgICA8aW5wdXQgcmVmPXsoZG9tRWxlbWVudCkgPT4ge1xuXG4gICAgICAgICAgICAgICBpbnB1dERPTUVsZW1lbnQgPSBkb21FbGVtZW50O1xuXG4gICAgICAgICAgICAgfX1cbiAgICAgIC8+XG4gICAgICA8YnV0dG9uIG9uQ2xpY2s9eygpID0+IHtcblxuICAgICAgICAgICAgICAgIGNvbnN0IHR5cGUgPSBBRERfVE9ETyxcbiAgICAgICAgICAgICAgICAgICAgICB0ZXh0ID0gaW5wdXRET01FbGVtZW50LnZhbHVlLCAgLy8vXG4gICAgICAgICAgICAgICAgICAgICAgYWN0aW9uID0ge1xuICAgICAgICAgICAgICAgICAgICAgICAgdHlwZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIHRleHQsXG4gICAgICAgICAgICAgICAgICAgICAgICBpZFxuICAgICAgICAgICAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgICAgICBpZCsrO1xuXG4gICAgICAgICAgICAgICAgc3RvcmUuZGlzcGF0Y2goYWN0aW9uKTtcblxuICAgICAgICAgICAgICAgIGlucHV0RE9NRWxlbWVudC52YWx1ZSA9IEVNUFRZX1NUUklORztcblxuICAgICAgICAgICAgICB9fVxuICAgICAgPlxuICAgICAgICBBZGQgdG9kb1xuICAgICAgPC9idXR0b24+XG4gICAgPC9kaXY+XG5cbiAgKTtcbn07XG5cbmV4cG9ydCBkZWZhdWx0IEFkZFRvZG87XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IFJlYWN0IH0gZnJvbSBcIi4uLy4uLy4uL2luZGV4XCI7IC8vL1xuXG5pbXBvcnQgeyBOT05FLCBMSU5FX1RIUk9VR0ggfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5cbmNvbnN0IFRvZG9MaXN0SXRlbSA9IChwcm9wcywgY29udGV4dCkgPT4ge1xuICBjb25zdCB7IGNsaWNrSGFuZGxlciwgY29tcGxldGVkLCB0ZXh0IH0gPSBwcm9wcyxcbiAgICAgICAgdGV4dERlY29yYXRpb24gPSBjb21wbGV0ZWQgP1xuICAgICAgICAgICAgICAgICAgICAgICAgICBMSU5FX1RIUk9VR0ggOlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIE5PTkUsXG4gICAgICAgIHN0eWxlID0ge1xuICAgICAgICAgIHRleHREZWNvcmF0aW9uXG4gICAgICAgIH07XG5cbiAgcmV0dXJuIChcblxuICAgIDxsaSBzdHlsZT17c3R5bGV9IG9uQ2xpY2s9e2NsaWNrSGFuZGxlcn0+XG4gICAgICB7dGV4dH1cbiAgICA8L2xpPlxuICApO1xuXG59O1xuXG5leHBvcnQgZGVmYXVsdCBUb2RvTGlzdEl0ZW07XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IFJlYWN0IH0gZnJvbSBcIi4uLy4uLy4uL2luZGV4XCI7IC8vL1xuXG5pbXBvcnQgVG9kb0xpc3RJdGVtIGZyb20gXCIuL3RvZG9MaXN0SXRlbVwiO1xuXG5pbXBvcnQgeyBTSE9XX0FMTCwgU0hPV19BQ1RJVkUsIFNIT1dfQ09NUExFVEVELCBUT0dHTEVfVE9ETyB9IGZyb20gXCIuLi9jb25zdGFudHNcIjtcblxuY29uc3QgeyBDb21wb25lbnQgfSA9IFJlYWN0O1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBUb2RvTGlzdEl0ZW1zIGV4dGVuZHMgQ29tcG9uZW50IHtcbiAgY29tcG9uZW50RGlkTW91bnQoKSB7XG4gICAgY29uc3QgeyBzdG9yZSB9ID0gdGhpcy5jb250ZXh0O1xuXG4gICAgdGhpcy51bnN1YnNjcmliZSA9IHN0b3JlLnN1YnNjcmliZSgoKSA9PiB7XG4gICAgICB0aGlzLmZvcmNlVXBkYXRlKCk7XG4gICAgfSk7XG4gIH1cblxuICBjb21wb25lbnRXaWxsVW5tb3VudCgpIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlKCk7XG4gIH1cblxuICByZW5kZXIoKSB7XG4gICAgY29uc3QgeyBzdG9yZSB9ID0gdGhpcy5jb250ZXh0LFxuICAgICAgICAgIHN0YXRlID0gc3RvcmUuZ2V0U3RhdGUoKSxcbiAgICAgICAgICB7IHRvZG9zLCB2aXNpYmlsaXR5RmlsdGVyIH0gPSBzdGF0ZSxcbiAgICAgICAgICB2aXNpYmxlVG9kb3MgPSBnZXRWaXNpYmxlVG9kb3ModG9kb3MsIHZpc2liaWxpdHlGaWx0ZXIpLFxuICAgICAgICAgIGl0ZW1zID0gdmlzaWJsZVRvZG9zLm1hcCgodmlzaWJsZVRvZG8pID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHsgaWQsIHRleHQsIGNvbXBsZXRlZCB9ID0gdmlzaWJsZVRvZG87XG5cbiAgICAgICAgICAgIHJldHVybiAoXG5cbiAgICAgICAgICAgICAgPFRvZG9MaXN0SXRlbSB0ZXh0PXt0ZXh0fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbXBsZXRlZD17Y29tcGxldGVkfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNsaWNrSGFuZGxlcj17KCkgPT4ge1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCB0eXBlID0gVE9HR0xFX1RPRE8sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhY3Rpb24gPSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHR5cGUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlkXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdG9yZS5kaXNwYXRjaChhY3Rpb24pO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgLz5cblxuICAgICAgICAgICAgKTtcbiAgICAgICAgICB9KTtcblxuICAgIHJldHVybiBpdGVtcztcbiAgfVxufVxuXG5jb25zdCBnZXRWaXNpYmxlVG9kb3MgPSAodG9kb3MsIHZpc2liaWxpdHlGaWx0ZXIpID0+IHtcbiAgbGV0IHZpc2libGVUb2RvcztcblxuICBzd2l0Y2ggKHZpc2liaWxpdHlGaWx0ZXIpIHtcbiAgICBjYXNlIFNIT1dfQUxMOlxuICAgICAgdmlzaWJsZVRvZG9zID0gdG9kb3M7XG5cbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSBTSE9XX0FDVElWRTpcbiAgICAgIHZpc2libGVUb2RvcyA9IHRvZG9zLmZpbHRlcigodG9kbykgPT4ge1xuICAgICAgICBjb25zdCB7IGNvbXBsZXRlZCB9ID0gdG9kbyxcbiAgICAgICAgICAgICAgYWN0aXZlID0gIWNvbXBsZXRlZDtcblxuICAgICAgICByZXR1cm4gYWN0aXZlO1xuICAgICAgfSk7XG5cbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSBTSE9XX0NPTVBMRVRFRDpcbiAgICAgIHZpc2libGVUb2RvcyA9IHRvZG9zLmZpbHRlcigodG9kbykgPT4ge1xuICAgICAgICBjb25zdCB7IGNvbXBsZXRlZCB9ID0gdG9kbztcblxuICAgICAgICByZXR1cm4gY29tcGxldGVkO1xuICAgICAgfSk7XG5cbiAgICAgIGJyZWFrO1xuICB9XG5cbiAgcmV0dXJuIHZpc2libGVUb2Rvcztcbn07XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IFJlYWN0IH0gZnJvbSBcIi4uLy4uLy4uL2luZGV4XCI7IC8vL1xuXG5pbXBvcnQgVG9kb0xpc3RJdGVtcyBmcm9tIFwiLi90b2RvTGlzdEl0ZW1zXCI7XG5cbmNvbnN0IFRvZG9MaXN0ID0gKHByb3BzLCBjb250ZXh0KSA9PlxuXG4gIDx1bD5cbiAgICA8VG9kb0xpc3RJdGVtcy8+XG4gIDwvdWw+XG5cbjtcblxuZXhwb3J0IGRlZmF1bHQgVG9kb0xpc3Q7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IFJlYWN0IH0gZnJvbSBcIi4uLy4uLy4uL2luZGV4XCI7IC8vL1xuXG5pbXBvcnQgRm9vdGVyIGZyb20gXCIuL2Zvb3RlclwiO1xuaW1wb3J0IEFkZFRvZG8gZnJvbSBcIi4vYWRkVG9kb1wiO1xuaW1wb3J0IFRvZG9MaXN0IGZyb20gXCIuL3RvZG9MaXN0XCI7XG5cbmNvbnN0IFRvZG9BcHAgPSAocHJvcHMsIGNvbnRleHQpID0+XG5cbiAgPGRpdj5cbiAgICA8QWRkVG9kby8+XG4gICAgPFRvZG9MaXN0Lz5cbiAgICA8Rm9vdGVyLz5cbiAgPC9kaXY+XG5cbjtcblxuZXhwb3J0IGRlZmF1bHQgVG9kb0FwcDtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QgfSBmcm9tIFwiLi4vLi4vLi4vaW5kZXhcIjsgLy8vXG5cbmNvbnN0IHsgQ29tcG9uZW50IH0gPSBSZWFjdDtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUHJvdmlkZXIgZXh0ZW5kcyBDb21wb25lbnQge1xuICBnZXRDaGlsZENvbnRleHQoY29udGV4dCkge1xuICAgIGNvbnN0IHsgc3RvcmUgfSA9IHRoaXMucHJvcHMsXG4gICAgICAgICAgY2hpbGRDb250ZXh0ID0ge1xuICAgICAgICAgICAgc3RvcmVcbiAgICAgICAgICB9O1xuXG4gICAgcmV0dXJuIGNoaWxkQ29udGV4dDtcbiAgfVxuXG4gIGNoaWxkQ29udGV4dFNldChjaGlsZENvbnRleHQpIHtcbiAgICAvLy9cbiAgfVxuXG4gIHJlbmRlcigpIHtcbiAgICBjb25zdCB7IGNoaWxkcmVuIH0gPSB0aGlzLnByb3BzO1xuXG4gICAgcmV0dXJuIGNoaWxkcmVuO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IFJlYWN0LCBSZWFjdERPTSB9IGZyb20gXCIuLi9pbmRleFwiOyAvLy9cblxuaW1wb3J0IHsgY3JlYXRlU3RvcmUgfSBmcm9tIFwiLi9yZWR1eEFwcC9yZWR1eFwiO1xuXG5pbXBvcnQgcmVkdWNlciBmcm9tIFwiLi9yZWR1eEFwcC9yZWR1Y2VyXCI7XG5pbXBvcnQgVG9kb0FwcCBmcm9tIFwiLi9yZWR1eEFwcC9jb21wb25lbnQvdG9kb0FwcFwiO1xuaW1wb3J0IFByb3ZpZGVyIGZyb20gXCIuL3JlZHV4QXBwL2NvbXBvbmVudC9wcm92aWRlclwiO1xuXG5pbXBvcnQgeyBST09UIH0gZnJvbSBcIi4vcmVkdXhBcHAvY29uc3RhbnRzXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHJlZHV4QXBwKCkge1xuICBjb25zdCBzdG9yZSA9IGNyZWF0ZVN0b3JlKHJlZHVjZXIpLFxuICAgICAgICByb290RE9NRWxlbWVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFJPT1QpO1xuXG4gIFJlYWN0RE9NLnJlbmRlcihcblxuICAgICAgPFByb3ZpZGVyIHN0b3JlPXtzdG9yZX0+XG4gICAgICAgIDxUb2RvQXBwLz5cbiAgICAgIDwvUHJvdmlkZXI+XG5cbiAgICAsXG4gICAgcm9vdERPTUVsZW1lbnRcbiAgKTtcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QgfSBmcm9tIFwiLi4vLi4vaW5kZXhcIjsgIC8vL1xuXG5jb25zdCB7IGNyZWF0ZUNsYXNzIH0gPSBSZWFjdDtcblxuY29uc3QgQ29tbWVudEl0ZW0gPSBjcmVhdGVDbGFzcyh7XG4gIHJlbmRlcjogZnVuY3Rpb24odXBkYXRlKSB7XG4gICAgcmV0dXJuIChcblxuICAgICAgPGxpIGNsYXNzTmFtZT1cImNvbW1lbnRcIj5cbiAgICAgICAge3RoaXMucHJvcHMubWVzc2FnZX1cbiAgICAgIDwvbGk+XG5cbiAgICApO1xuICB9LFxuXG4gIGNvbXBvbmVudERpZE1vdW50OiBmdW5jdGlvbigpIHtcbiAgICBjb25zdCBtZXNzYWdlID0gdGhpcy5wcm9wcy5tZXNzYWdlO1xuXG4gICAgY29uc29sZS5sb2coYENvbW1lbnQgaXRlbSBtb3VudGVkIHdpdGggbWVzc2FnZTogJyR7bWVzc2FnZX0nLmApXG4gIH0sXG5cbiAgY29tcG9uZW50V2lsbFVubW91bnQ6IGZ1bmN0aW9uKCkge1xuICAgIGNvbnN0IG1lc3NhZ2UgPSB0aGlzLnByb3BzLm1lc3NhZ2U7XG5cbiAgICBjb25zb2xlLmxvZyhgQ29tbWVudCBpdGVtIHVubW91bnRlZCB3aXRoIG1lc3NhZ2U6ICcke21lc3NhZ2V9Jy5gKVxuICB9XG59KTtcblxuZXhwb3J0IGRlZmF1bHQgQ29tbWVudEl0ZW07XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IFJlYWN0IH0gZnJvbSBcIi4uLy4uL2luZGV4XCI7ICAvLy9cblxuaW1wb3J0IENvbW1lbnRJdGVtIGZyb20gXCIuL2NvbW1lbnRJdGVtXCI7XG5cbmNvbnN0IHsgY3JlYXRlQ2xhc3MgfSA9IFJlYWN0O1xuXG5jb25zdCBDb21tZW50c0xpc3QgPSBjcmVhdGVDbGFzcyh7XG4gIGdldEluaXRpYWxTdGF0ZSgpIHtcbiAgICBjb25zdCBtZXNzYWdlcyA9IFtcbiAgICAgICAgICAgIFwiSGVsbG8sIHdvcmxkIVwiLFxuICAgICAgICAgICAgXCJIZWxsbyB3b3JsZCBhZ2Fpbi4uLlwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBzdGF0ZSA9IHtcbiAgICAgICAgICAgIG1lc3NhZ2VzXG4gICAgICAgICAgfTtcblxuICAgIHJldHVybiBzdGF0ZTtcbiAgfSxcblxuICBjb21wb25lbnREaWRNb3VudDogZnVuY3Rpb24oKSB7XG4gICAgY29uc29sZS5sb2coXCJDb21tZW50cyBsaXN0IG1vdW50ZWQuXCIpXG4gIH0sXG5cbiAgcmVuZGVyOiBmdW5jdGlvbih1cGRhdGUpIHtcbiAgICBjb25zdCB7IG1lc3NhZ2VzIH0gPSB0aGlzLmdldFN0YXRlKCksXG4gICAgICAgICAgY29tbWVudEl0ZW1zID0gbWVzc2FnZXMubWFwKChtZXNzYWdlKSA9PlxuXG4gICAgICAgICAgICA8Q29tbWVudEl0ZW0gbWVzc2FnZT17bWVzc2FnZX0gLz5cblxuICAgICAgICAgICk7XG5cbiAgICByZXR1cm4gKFxuXG4gICAgICA8dWwgY2xhc3NOYW1lPVwiY29tbWVudHNcIj5cbiAgICAgICAge2NvbW1lbnRJdGVtc31cbiAgICAgIDwvdWw+XG5cbiAgICApO1xuICB9XG59KTtcblxuZXhwb3J0IGRlZmF1bHQgQ29tbWVudHNMaXN0O1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5leHBvcnQgY29uc3QgUk9PVCA9IFwicm9vdFwiO1xuZXhwb3J0IGNvbnN0IE1FU1NBR0VTX0RFTEFZID0gMTAwMDtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QsIFJlYWN0RE9NIH0gZnJvbSBcIi4uL2luZGV4XCI7IC8vL1xuXG5pbXBvcnQgQ29tbWVudHNMaXN0IGZyb20gXCIuL3ZhbmlsbGFBcHAvY29tbWVudHNMaXN0XCI7XG5cbmltcG9ydCB7IFJPT1QsIE1FU1NBR0VTX0RFTEFZIH0gZnJvbSBcIi4vdmFuaWxsYUFwcC9jb25zdGFudHNcIjtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gdmFuaWxsYUFwcCgpIHtcbiAgY29uc3QgY29tbWVudHNMaXN0ID1cblxuICAgICAgICAgIDxDb21tZW50c0xpc3QvPlxuXG4gICAgICAgICxcbiAgICAgICAgcm9vdERPTUVsZW1lbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChST09UKTtcblxuICBSZWFjdERPTS5yZW5kZXIoXG4gICAgY29tbWVudHNMaXN0LFxuICAgIHJvb3RET01FbGVtZW50XG4gICk7XG5cbiAgY29uc3QgZGVsYXkgPSBNRVNTQUdFU19ERUxBWTtcblxuICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICBjb25zdCBtZXNzYWdlcyA9IFtcbiAgICAgICAgICAgIFwiSGVsbG8gd29ybGQgeWV0IGFnYWluISEhXCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIHN0YXRlID0ge1xuICAgICAgICAgICAgbWVzc2FnZXNcbiAgICAgICAgICB9O1xuXG4gICAgY29tbWVudHNMaXN0LnNldFN0YXRlKHN0YXRlKTtcbiAgfSwgZGVsYXkpO1xufTtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHJlZHV4QXBwIGZyb20gXCIuL2V4YW1wbGUvcmVkdXhBcHBcIjtcbmltcG9ydCB2YW5pbGxhQXBwIGZyb20gXCIuL2V4YW1wbGUvdmFuaWxsYUFwcFwiO1xuXG5PYmplY3QuYXNzaWduKHdpbmRvdywge1xuICByZWR1eEFwcCxcbiAgdmFuaWxsYUFwcFxufSk7XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7OztBQUFBOzs7Ozs7cUNBRUEsV0FBQTs7O2lCQUFxQkE7OztBQUFOLFVBQU1BLGFBQU4sTUFBTUEsWUFBQUE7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QUNiLFVBQU1ELGlCQUFpQjs7Ozs7QUNIOUI7Ozs7OztxQ0FRQSxXQUFBOzs7aUJBQXdCRTs7Ozt5RkFKQzs7Ozs7OztBQUlWLGVBQVNBLGFBQUFBO0FBQ3RCLGNBQU1DLGVBRUUsdUJBQUEsTUFBQSxjQUFDQyxjQUFBQSxTQUFZLElBQUEsR0FHZkMsaUJBQWlCQyxTQUFTQyxlQUFlQyxXQUFBQSxJQUFJO0FBRW5EQyxlQUFBQSxTQUFTQyxPQUNQUCxjQUNBRSxjQUFBQTtBQUdGLGNBQU1NLFFBQVFDLFdBQUFBO0FBRWRDLG1CQUFXLE1BQUE7QUFDVCxnQkFBTUMsV0FBVztZQUNUO2FBRUZDLFFBQVE7WUFDTkQ7VUFDRjtBQUVOWCx1QkFBYWEsU0FBU0QsS0FBQUE7UUFDeEIsR0FBR0osS0FBQUE7TUFDTDs7Ozs7QUNqQ0E7Ozs7O2lGQUVxQjtxRkFDRTs7Ozs7O0FBRXZCTSxhQUFPQyxPQUFPQyxRQUFRO1FBQ3BCQyxVQUFBQSxVQUFBQTtRQUNBQyxZQUFBQSxZQUFBQTtNQUNGLENBQUE7OzsiLAogICJuYW1lcyI6IFsiUmVhY3RDbGFzcyIsICJyZW5kZXIiLCAiZ2V0SW5pdGlhbFN0YXRlIiwgImdldENoaWxkQ29udGV4dCIsICJjb21wb25lbnREaWRNb3VudCIsICJjb21wb25lbnRXaWxsVW5tb3VudCIsICJtaXhpbnMiLCAiY29udGV4dCIsICJjaGlsZENvbnRleHRTZXQiLCAiY2hpbGRDb250ZXh0IiwgImNyZWF0ZSIsICJvYmplY3QiLCAiZmlyc3QiLCAiZmxhdHRlbiIsICJndWFyYW50ZWUiLCAicmVtYWluaW5nIiwgImFycmF5IiwgInJlZHVjZSIsICJlbGVtZW50IiwgImNvbmNhdCIsICJhcnJheU9yRWxlbWVudCIsICJBcnJheSIsICJpc0FycmF5IiwgImluZGV4IiwgImluZGV4T2YiLCAic2xpY2UiLCAic29tZSIsICJjdXJyZW50RWxlbWVudCIsICJjdXJyZW50RWxlbWVudEluZGV4IiwgIlZpcnR1YWxET01FbGVtZW50IiwgInByb3BzIiwgInBhcmVudCIsICJjaGlsZHJlbiIsICJnZXRQcm9wcyIsICJnZXRQYXJlbnQiLCAiZ2V0Q2hpbGRyZW4iLCAiZ2V0Rmlyc3RDaGlsZCIsICJmaXJzdENoaWxkIiwgImZpcnN0IiwgIm1vdW50IiwgInVubW91bnQiLCAib24iLCAiZXZlbnRUeXBlIiwgImhhbmRsZXIiLCAiZmlyc3RDaGlsZCIsICJnZXRGaXJzdENoaWxkIiwgIm9mZiIsICJzZXRBdHRyaWJ1dGUiLCAibmFtZSIsICJ2YWx1ZSIsICJnZXRBdHRyaWJ1dGUiLCAiY2xlYXJBdHRyaWJ1dGUiLCAiYWRkQXR0cmlidXRlIiwgInJlbW92ZUF0dHJpYnV0ZSIsICJoYXNBdHRyaWJ1dGUiLCAic2V0Q2xhc3MiLCAiY2xhc3NOYW1lIiwgImFkZENsYXNzIiwgInJlbW92ZUNsYXNzIiwgInRvZ2dsZUNsYXNzIiwgImhhc0NsYXNzIiwgImhhc0NsYXNzZXMiLCAiY2xhc3NOYW1lcyIsICJjbGVhckNsYXNzZXMiLCAiZ2V0VGFnTmFtZSIsICJnZXRTdHlsZSIsICJzZXRTdHlsZSIsICJSZWFjdEVsZW1lbnQiLCAiVmlydHVhbERPTUVsZW1lbnQiLCAicHJvcHMiLCAic3RhdGUiLCAiY29udGV4dCIsICJnZXRTdGF0ZSIsICJnZXRDb250ZXh0IiwgImdldERPTUVsZW1lbnQiLCAiZ2V0Q2hpbGRSZWZlcmVuY2UiLCAicGFyZW50IiwgImdldFBhcmVudCIsICJjaGlsZCIsICJyZWZlcmVuY2UiLCAic2V0U3RhdGUiLCAicmVkcmF3IiwgInVwZGF0ZVN0YXRlIiwgIm9sZFN0YXRlIiwgIm5ld1N0YXRlIiwgIk9iamVjdCIsICJhc3NpZ24iLCAic2V0SW5pdGlhbFN0YXRlIiwgImluaXRpYWxTdGF0ZSIsICJmb3JjZVVwZGF0ZSIsICJ1cGRhdGUiLCAibW91bnQiLCAiY2hpbGRDb250ZXh0IiwgImdldENoaWxkQ29udGV4dCIsICJjaGlsZHJlbiIsICJndWFyYW50ZWUiLCAicmVuZGVyIiwgImZvckVhY2giLCAiY2hpbGRQYXJlbnQiLCAiY2hpbGRSZWZlcmVuY2UiLCAiY2hpbGRDb250ZXh0U2V0IiwgImNvbXBvbmVudERpZE1vdW50IiwgInVubW91bnQiLCAiY29tcG9uZW50V2lsbFVubW91bnQiLCAiZ2V0Q2hpbGRyZW4iLCAicHJvdG90eXBlIiwgInJlYWN0RWxlbWVudE1peGlucyIsICJmaW5kUmVmZXJlbmNlIiwgInBhcmVudERPTUVsZW1lbnQiLCAicmVtYWluaW5nQ2hpbGRyZW4iLCAicmVtYWluaW5nIiwgInJlZHVjZSIsICJyZW1haW5pbmdDaGlsZCIsICJyZW1haW5pbmdDaGlsZERPTUVsZW1lbnQiLCAiUmVhY3RDb21wb25lbnQiLCAiUmVhY3RFbGVtZW50IiwgInByb3BzIiwgImluaXRpYWxTdGF0ZSIsICJnZXRJbml0aWFsU3RhdGUiLCAic2V0SW5pdGlhbFN0YXRlIiwgImdldENoaWxkQ29udGV4dCIsICJjb250ZXh0IiwgImNoaWxkQ29udGV4dFNldCIsICJjaGlsZENvbnRleHQiLCAiY29tcG9uZW50RGlkTW91bnQiLCAiY29tcG9uZW50V2lsbFVubW91bnQiLCAiQ29udGFpbmVyRWxlbWVudCIsICJWaXJ0dWFsRE9NRWxlbWVudCIsICJwcm9wcyIsICJkb21FbGVtZW50IiwgImdldERPTUVsZW1lbnQiLCAibW91bnQiLCAicGFyZW50IiwgInJlZmVyZW5jZSIsICJjaGlsZHJlbiIsICJnZXRDaGlsZHJlbiIsICJwYXJlbnRET01FbGVtZW50IiwgImluc2VydEJlZm9yZSIsICJyZWZlcmVuY2VET01FbGVtZW50IiwgInVubW91bnQiLCAicGFyZW50RWxlbWVudCIsICJyZW1vdmVDaGlsZCIsICJmcm9tRE9NRWxlbWVudCIsICJ2aXJ0dWFsRE9NTm9kZSIsICJnZXRQYXJlbnQiLCAiQk9PTEVBTiIsICJDTEFTUyIsICJDTEFTU19OQU1FIiwgIkVNUFRZX1NUUklORyIsICJGT1IiLCAiRlVOQ1RJT04iLCAiSFRNTF9GT1IiLCAiSFRUUF9XV1dfVzNfT1JHXzIwMDBfU1ZHIiwgIk9CSkVDVCIsICJSRUYiLCAiU1RSSU5HIiwgIm9uIiwgImV2ZW50VHlwZSIsICJoYW5kbGVyIiwgImRvbUVsZW1lbnQiLCAiYWRkRXZlbnRMaXN0ZW5lciIsICJvZmYiLCAicmVtb3ZlRXZlbnRMaXN0ZW5lciIsICJzZXRBdHRyaWJ1dGUiLCAibmFtZSIsICJ2YWx1ZSIsICJDTEFTU19OQU1FIiwgIkNMQVNTIiwgIkhUTUxfRk9SIiwgIkZPUiIsICJPQkpFQ1QiLCAia2V5cyIsICJPYmplY3QiLCAiZm9yRWFjaCIsICJrZXkiLCAiQk9PTEVBTiIsICJnZXRBdHRyaWJ1dGUiLCAiY2xlYXJBdHRyaWJ1dGUiLCAicmVtb3ZlQXR0cmlidXRlIiwgImFkZEF0dHJpYnV0ZSIsICJoYXNBdHRyaWJ1dGUiLCAic2V0Q2xhc3MiLCAiY2xhc3NOYW1lIiwgImFkZENsYXNzIiwgImNsYXNzTGlzdCIsICJhZGQiLCAicmVtb3ZlQ2xhc3MiLCAicmVtb3ZlIiwgInRvZ2dsZUNsYXNzIiwgInRvZ2dsZSIsICJoYXNDbGFzcyIsICJjb250YWlucyIsICJoYXNDbGFzc2VzIiwgImNsYXNzTmFtZXMiLCAiZXZlcnkiLCAiY2xlYXJDbGFzc2VzIiwgIkVNUFRZX1NUUklORyIsICJnZXRUYWdOYW1lIiwgInRhZ05hbWUiLCAiZ2V0U3R5bGUiLCAic3R5bGUiLCAic2V0U3R5bGUiLCAiRWxlbWVudCIsICJDb250YWluZXJFbGVtZW50IiwgIm1vdW50IiwgInBhcmVudCIsICJyZWZlcmVuY2UiLCAiY29udGV4dCIsICJjaGlsZFBhcmVudCIsICJjaGlsZFJlZmVyZW5jZSIsICJjaGlsZENvbnRleHQiLCAiY2hpbGRyZW4iLCAiZ2V0Q2hpbGRyZW4iLCAiZm9yRWFjaCIsICJjaGlsZCIsICJhcHBseVByb3BzIiwgInVubW91bnQiLCAibmFtZXMiLCAiT2JqZWN0IiwgImtleXMiLCAicHJvcHMiLCAibmFtZSIsICJ2YWx1ZSIsICJpc0hhbmRsZXJOYW1lIiwgInNldEhhbmRsZXIiLCAiaXNBdHRyaWJ1dGVOYW1lIiwgInNldEF0dHJpYnV0ZSIsICJSRUYiLCAiY2FsbGJhY2siLCAiZG9tRWxlbWVudCIsICJldmVudFR5cGUiLCAic3Vic3RyIiwgInRvTG93ZXJDYXNlIiwgImhhbmRsZXIiLCAiYWRkRXZlbnRMaXN0ZW5lciIsICJ0ZXN0IiwgImFzc2lnbiIsICJwcm90b3R5cGUiLCAiY29udGFpbmVyRWxlbWVudE1peGlucyIsICJpc0hUTUxBdHRyaWJ1dGVOYW1lIiwgImlzU1ZHQXR0cmlidXRlTmFtZSIsICJpc1NWR1RhZ05hbWUiLCAidGFnTmFtZSIsICJzdmdUYWdOYW1lcyIsICJpbmNsdWRlcyIsICJhdHRyaWJ1dGVOYW1lIiwgInN2Z0F0dHJpYnV0ZU5hbWVzIiwgImh0bWxBdHRyaWJ1dGVOYW1lcyIsICJTVkdFbGVtZW50IiwgIkVsZW1lbnQiLCAidGFnTmFtZSIsICJwcm9wcyIsICJkb21FbGVtZW50IiwgImRvY3VtZW50IiwgImNyZWF0ZUVsZW1lbnROUyIsICJIVFRQX1dXV19XM19PUkdfMjAwMF9TVkciLCAiaXNBdHRyaWJ1dGVOYW1lIiwgIm5hbWUiLCAiaXNTVkdBdHRyaWJ1dGVOYW1lIiwgIkhUTUxFbGVtZW50IiwgIkVsZW1lbnQiLCAidGFnTmFtZSIsICJwcm9wcyIsICJkb21FbGVtZW50IiwgImRvY3VtZW50IiwgImNyZWF0ZUVsZW1lbnQiLCAiaXNBdHRyaWJ1dGVOYW1lIiwgIm5hbWUiLCAiaXNIVE1MQXR0cmlidXRlTmFtZSIsICJSZWFjdENsYXNzRWxlbWVudCIsICJSZWFjdEVsZW1lbnQiLCAicmVhY3RDbGFzcyIsICJwcm9wcyIsICJpbml0aWFsU3RhdGUiLCAiZ2V0SW5pdGlhbFN0YXRlIiwgInNldEluaXRpYWxTdGF0ZSIsICJyZW5kZXIiLCAidXBkYXRlIiwgImNhbGwiLCAiZ2V0Q2hpbGRDb250ZXh0IiwgImNvbnRleHQiLCAiY2hpbGRDb250ZXh0U2V0IiwgImNoaWxkQ29udGV4dCIsICJjb21wb25lbnREaWRNb3VudCIsICJjb21wb25lbnRXaWxsVW5tb3VudCIsICJSZWFjdEZ1bmN0aW9uRWxlbWVudCIsICJSZWFjdEVsZW1lbnQiLCAicmVhY3RGdW5jdGlvbiIsICJwcm9wcyIsICJyZW5kZXIiLCAidXBkYXRlIiwgImNvbnRleHQiLCAiZ2V0SW5pdGlhbFN0YXRlIiwgImdldENoaWxkQ29udGV4dCIsICJjaGlsZENvbnRleHRTZXQiLCAiY2hpbGRDb250ZXh0IiwgImNvbXBvbmVudERpZE1vdW50IiwgImNvbXBvbmVudFdpbGxVbm1vdW50IiwgIlRleHRFbGVtZW50IiwgIkNvbnRhaW5lckVsZW1lbnQiLCAidGV4dCIsICJkb21FbGVtZW50IiwgImRvY3VtZW50IiwgImNyZWF0ZVRleHROb2RlIiwgImNoaWxkcmVuIiwgInByb3BzIiwgIm1vdW50IiwgInBhcmVudCIsICJyZWZlcmVuY2UiLCAiY29udGV4dCIsICJ1bm1vdW50IiwgImdldFRleHQiLCAibm9kZVZhbHVlIiwgInNldFRleHQiLCAicmVtb3ZlRmFsc2V5Q2hpbGRyZW4iLCAicmVwbGFjZVN0cmluZ3NXaXRoVGV4dENoaWxkcmVuIiwgImNoaWxkcmVuIiwgInJlZHVjZSIsICJjaGlsZCIsICJwdXNoIiwgIm1hcCIsICJTVFJJTkciLCAidGV4dCIsICJ0ZXh0RWxlbWVudCIsICJUZXh0RWxlbWVudCIsICJyZXF1aXJlX3JlYWN0IiwgImNyZWF0ZUNsYXNzIiwgIm9iamVjdCIsICJSZWFjdENsYXNzIiwgImNyZWF0ZSIsICJjcmVhdGVFbGVtZW50IiwgImZpcnN0QXJndW1lbnQiLCAicHJvcGVydGllcyIsICJjaGlsZHJlbiIsICJlbGVtZW50IiwgInNhbml0aXNlQ2hpbGRyZW4iLCAicHJvcHMiLCAiT2JqZWN0IiwgImFzc2lnbiIsICJTVFJJTkciLCAidGFnTmFtZSIsICJpc1NWR1RhZ05hbWUiLCAiU1ZHRWxlbWVudCIsICJIVE1MRWxlbWVudCIsICJpc1Byb3RvdHlwZU9mIiwgInJlYWN0Q2xhc3MiLCAicmVhY3RDbGFzc0VsZW1lbnQiLCAiUmVhY3RDbGFzc0VsZW1lbnQiLCAibWl4aW5zIiwgImFzc2lnbk1peGlucyIsICJSZWFjdENvbXBvbmVudCIsICJSZWFjdENvbXBvbmVudFN1YkNsYXNzIiwgInJlYWN0Q29tcG9uZW50IiwgImFzc2lnblJlYWN0Q29tcG9uZW50TWl4aW5zIiwgIkZVTkNUSU9OIiwgInJlYWN0RnVuY3Rpb24iLCAicmVhY3RGdW5jdGlvbkVsZW1lbnQiLCAiUmVhY3RGdW5jdGlvbkVsZW1lbnQiLCAiQ29tcG9uZW50IiwgIlJlYWN0IiwgImZsYXR0ZW4iLCAicmVtb3ZlRmFsc2V5Q2hpbGRyZW4iLCAicmVwbGFjZVN0cmluZ3NXaXRoVGV4dENoaWxkcmVuIiwgIlJlYWN0Q29tcG9uZW50U3ViQ2xhc3NQcm90b3R5cGUiLCAiZ2V0UHJvdG90eXBlT2YiLCAiZm9yRWFjaCIsICJtaXhpbiIsICJuYW1lIiwgImJpbmQiLCAiUmVhY3RET00iLCAicmVuZGVyIiwgImVsZW1lbnQiLCAicGFyZW50RE9NRWxlbWVudCIsICJwYXJlbnQiLCAiQ29udGFpbmVyRWxlbWVudCIsICJmcm9tRE9NRWxlbWVudCIsICJyZWZlcmVuY2UiLCAiY29udGV4dCIsICJtb3VudCIsICJSZWFjdCIsICJSZWFjdERPTSIsICJjb21iaW5lUmVkdWNlcnMiLCAiY3JlYXRlU3RvcmUiLCAicmVkdWNlciIsICJzdGF0ZSIsICJsaXN0ZW5lcnMiLCAiZ2V0U3RhdGUiLCAiZGlzcGF0Y2giLCAiYWN0aW9uIiwgImZvckVhY2giLCAibGlzdGVuZXIiLCAic3Vic2NyaWJlIiwgInB1c2giLCAidW5zdWJzY3JpYmUiLCAibCIsICJmaWx0ZXIiLCAicmVkdWNlcnMiLCAia2V5cyIsICJPYmplY3QiLCAibmV4dFN0YXRlIiwgInJlZHVjZSIsICJrZXkiLCAicmVxdWlyZV9jb25zdGFudHMiLCAiQUREX1RPRE8iLCAiRU1QVFlfU1RSSU5HIiwgIkxJTkVfVEhST1VHSCIsICJOT05FIiwgIlJPT1QiLCAiU0VUX1ZJU0lCSUxJVFlfRklMVEVSIiwgIlNIT1dfQUNUSVZFIiwgIlNIT1dfQUxMIiwgIlNIT1dfQ09NUExFVEVEIiwgIlRPR0dMRV9UT0RPIiwgInRvZG9zIiwgInN0YXRlIiwgImFjdGlvbiIsICJ0eXBlIiwgIkFERF9UT0RPIiwgImFkZFRvZG9Ub1RvZG9zIiwgIlRPR0dMRV9UT0RPIiwgInRvZ2dsZVRvZG9zIiwgImlkIiwgInRleHQiLCAiY29tcGxldGVkIiwgInRvZG8iLCAibWFwIiwgInZpc2liaWxpdHlGaWx0ZXIiLCAic3RhdGUiLCAiU0hPV19BTEwiLCAiYWN0aW9uIiwgInR5cGUiLCAiU0VUX1ZJU0lCSUxJVFlfRklMVEVSIiwgInJlZHVjZXIiLCAiY29tYmluZVJlZHVjZXJzIiwgInRvZG9zIiwgInZpc2liaWxpdHlGaWx0ZXIiLCAiRmlsdGVyTGluayIsICJDb21wb25lbnQiLCAiUmVhY3QiLCAidXBkYXRlSGFuZGxlciIsICJmb3JjZVVwZGF0ZSIsICJjb21wb25lbnREaWRNb3VudCIsICJzdG9yZSIsICJjb250ZXh0IiwgInVuc3Vic2NyaWJlIiwgInN1YnNjcmliZSIsICJjb21wb25lbnRXaWxsVW5tb3VudCIsICJyZW5kZXIiLCAic3RhdGUiLCAiZ2V0U3RhdGUiLCAidmlzaWJpbGl0eUZpbHRlciIsICJjaGlsZHJlbiIsICJmaWx0ZXIiLCAicHJvcHMiLCAiYWN0aXZlIiwgInNwYW4iLCAiYSIsICJocmVmIiwgImNsYXNzTmFtZSIsICJvbkNsaWNrIiwgImV2ZW50IiwgInByZXZlbnREZWZhdWx0IiwgInR5cGUiLCAiU0VUX1ZJU0lCSUxJVFlfRklMVEVSIiwgImFjdGlvbiIsICJkaXNwYXRjaCIsICJGb290ZXIiLCAicHJvcHMiLCAiY29udGV4dCIsICJwIiwgIkZpbHRlckxpbmsiLCAiZmlsdGVyIiwgIlNIT1dfQUxMIiwgIlNIT1dfQUNUSVZFIiwgIlNIT1dfQ09NUExFVEVEIiwgImlkIiwgImlucHV0RE9NRWxlbWVudCIsICJBZGRUb2RvIiwgInByb3BzIiwgImNvbnRleHQiLCAic3RvcmUiLCAiZGl2IiwgImlucHV0IiwgInJlZiIsICJkb21FbGVtZW50IiwgImJ1dHRvbiIsICJvbkNsaWNrIiwgInR5cGUiLCAiQUREX1RPRE8iLCAidGV4dCIsICJ2YWx1ZSIsICJhY3Rpb24iLCAiZGlzcGF0Y2giLCAiRU1QVFlfU1RSSU5HIiwgIlRvZG9MaXN0SXRlbSIsICJwcm9wcyIsICJjb250ZXh0IiwgImNsaWNrSGFuZGxlciIsICJjb21wbGV0ZWQiLCAidGV4dCIsICJ0ZXh0RGVjb3JhdGlvbiIsICJMSU5FX1RIUk9VR0giLCAiTk9ORSIsICJzdHlsZSIsICJsaSIsICJvbkNsaWNrIiwgIlRvZG9MaXN0SXRlbXMiLCAiQ29tcG9uZW50IiwgIlJlYWN0IiwgImNvbXBvbmVudERpZE1vdW50IiwgInN0b3JlIiwgImNvbnRleHQiLCAidW5zdWJzY3JpYmUiLCAic3Vic2NyaWJlIiwgImZvcmNlVXBkYXRlIiwgImNvbXBvbmVudFdpbGxVbm1vdW50IiwgInJlbmRlciIsICJzdGF0ZSIsICJnZXRTdGF0ZSIsICJ0b2RvcyIsICJ2aXNpYmlsaXR5RmlsdGVyIiwgInZpc2libGVUb2RvcyIsICJnZXRWaXNpYmxlVG9kb3MiLCAiaXRlbXMiLCAibWFwIiwgInZpc2libGVUb2RvIiwgImlkIiwgInRleHQiLCAiY29tcGxldGVkIiwgIlRvZG9MaXN0SXRlbSIsICJjbGlja0hhbmRsZXIiLCAidHlwZSIsICJUT0dHTEVfVE9ETyIsICJhY3Rpb24iLCAiZGlzcGF0Y2giLCAiU0hPV19BTEwiLCAiU0hPV19BQ1RJVkUiLCAiZmlsdGVyIiwgInRvZG8iLCAiYWN0aXZlIiwgIlNIT1dfQ09NUExFVEVEIiwgIlRvZG9MaXN0IiwgInByb3BzIiwgImNvbnRleHQiLCAidWwiLCAiVG9kb0xpc3RJdGVtcyIsICJUb2RvQXBwIiwgInByb3BzIiwgImNvbnRleHQiLCAiZGl2IiwgIkFkZFRvZG8iLCAiVG9kb0xpc3QiLCAiRm9vdGVyIiwgIlByb3ZpZGVyIiwgIkNvbXBvbmVudCIsICJSZWFjdCIsICJnZXRDaGlsZENvbnRleHQiLCAiY29udGV4dCIsICJzdG9yZSIsICJwcm9wcyIsICJjaGlsZENvbnRleHQiLCAiY2hpbGRDb250ZXh0U2V0IiwgInJlbmRlciIsICJjaGlsZHJlbiIsICJyZWR1eEFwcCIsICJzdG9yZSIsICJjcmVhdGVTdG9yZSIsICJyZWR1Y2VyIiwgInJvb3RET01FbGVtZW50IiwgImRvY3VtZW50IiwgImdldEVsZW1lbnRCeUlkIiwgIlJPT1QiLCAiUmVhY3RET00iLCAicmVuZGVyIiwgIlByb3ZpZGVyIiwgIlRvZG9BcHAiLCAiY3JlYXRlQ2xhc3MiLCAiUmVhY3QiLCAiQ29tbWVudEl0ZW0iLCAicmVuZGVyIiwgInVwZGF0ZSIsICJsaSIsICJjbGFzc05hbWUiLCAicHJvcHMiLCAibWVzc2FnZSIsICJjb21wb25lbnREaWRNb3VudCIsICJjb25zb2xlIiwgImxvZyIsICJjb21wb25lbnRXaWxsVW5tb3VudCIsICJjcmVhdGVDbGFzcyIsICJSZWFjdCIsICJDb21tZW50c0xpc3QiLCAiZ2V0SW5pdGlhbFN0YXRlIiwgIm1lc3NhZ2VzIiwgInN0YXRlIiwgImNvbXBvbmVudERpZE1vdW50IiwgImNvbnNvbGUiLCAibG9nIiwgInJlbmRlciIsICJ1cGRhdGUiLCAiZ2V0U3RhdGUiLCAiY29tbWVudEl0ZW1zIiwgIm1hcCIsICJtZXNzYWdlIiwgIkNvbW1lbnRJdGVtIiwgInVsIiwgImNsYXNzTmFtZSIsICJyZXF1aXJlX2NvbnN0YW50cyIsICJNRVNTQUdFU19ERUxBWSIsICJST09UIiwgInZhbmlsbGFBcHAiLCAiY29tbWVudHNMaXN0IiwgIkNvbW1lbnRzTGlzdCIsICJyb290RE9NRWxlbWVudCIsICJkb2N1bWVudCIsICJnZXRFbGVtZW50QnlJZCIsICJST09UIiwgIlJlYWN0RE9NIiwgInJlbmRlciIsICJkZWxheSIsICJNRVNTQUdFU19ERUxBWSIsICJzZXRUaW1lb3V0IiwgIm1lc3NhZ2VzIiwgInN0YXRlIiwgInNldFN0YXRlIiwgIk9iamVjdCIsICJhc3NpZ24iLCAid2luZG93IiwgInJlZHV4QXBwIiwgInZhbmlsbGFBcHAiXQp9Cg==
