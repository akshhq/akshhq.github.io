var Il = { exports: {} }, Ui = {}, _l = { exports: {} }, we = {};
var nh;
function _0() {
  if (nh) return we;
  nh = 1;
  var n = /* @__PURE__ */ Symbol.for("react.element"), r = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), a = /* @__PURE__ */ Symbol.for("react.strict_mode"), u = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), f = /* @__PURE__ */ Symbol.for("react.context"), h = /* @__PURE__ */ Symbol.for("react.forward_ref"), m = /* @__PURE__ */ Symbol.for("react.suspense"), g = /* @__PURE__ */ Symbol.for("react.memo"), y = /* @__PURE__ */ Symbol.for("react.lazy"), x = Symbol.iterator;
  function S(T) {
    return T === null || typeof T != "object" ? null : (T = x && T[x] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var R = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, A = Object.assign, j = {};
  function L(T, D, pe) {
    this.props = T, this.context = D, this.refs = j, this.updater = pe || R;
  }
  L.prototype.isReactComponent = {}, L.prototype.setState = function(T, D) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, D, "setState");
  }, L.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function _() {
  }
  _.prototype = L.prototype;
  function O(T, D, pe) {
    this.props = T, this.context = D, this.refs = j, this.updater = pe || R;
  }
  var U = O.prototype = new _();
  U.constructor = O, A(U, L.prototype), U.isPureReactComponent = !0;
  var z = Array.isArray, X = Object.prototype.hasOwnProperty, fe = { current: null }, Q = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ee(T, D, pe) {
    var se, ge = {}, ve = null, Ee = null;
    if (D != null) for (se in D.ref !== void 0 && (Ee = D.ref), D.key !== void 0 && (ve = "" + D.key), D) X.call(D, se) && !Q.hasOwnProperty(se) && (ge[se] = D[se]);
    var xe = arguments.length - 2;
    if (xe === 1) ge.children = pe;
    else if (1 < xe) {
      for (var ke = Array(xe), K = 0; K < xe; K++) ke[K] = arguments[K + 2];
      ge.children = ke;
    }
    if (T && T.defaultProps) for (se in xe = T.defaultProps, xe) ge[se] === void 0 && (ge[se] = xe[se]);
    return { $$typeof: n, type: T, key: ve, ref: Ee, props: ge, _owner: fe.current };
  }
  function Se(T, D) {
    return { $$typeof: n, type: T.type, key: D, ref: T.ref, props: T.props, _owner: T._owner };
  }
  function te(T) {
    return typeof T == "object" && T !== null && T.$$typeof === n;
  }
  function ye(T) {
    var D = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(pe) {
      return D[pe];
    });
  }
  var Pe = /\/+/g;
  function Re(T, D) {
    return typeof T == "object" && T !== null && T.key != null ? ye("" + T.key) : D.toString(36);
  }
  function me(T, D, pe, se, ge) {
    var ve = typeof T;
    (ve === "undefined" || ve === "boolean") && (T = null);
    var Ee = !1;
    if (T === null) Ee = !0;
    else switch (ve) {
      case "string":
      case "number":
        Ee = !0;
        break;
      case "object":
        switch (T.$$typeof) {
          case n:
          case r:
            Ee = !0;
        }
    }
    if (Ee) return Ee = T, ge = ge(Ee), T = se === "" ? "." + Re(Ee, 0) : se, z(ge) ? (pe = "", T != null && (pe = T.replace(Pe, "$&/") + "/"), me(ge, D, pe, "", function(K) {
      return K;
    })) : ge != null && (te(ge) && (ge = Se(ge, pe + (!ge.key || Ee && Ee.key === ge.key ? "" : ("" + ge.key).replace(Pe, "$&/") + "/") + T)), D.push(ge)), 1;
    if (Ee = 0, se = se === "" ? "." : se + ":", z(T)) for (var xe = 0; xe < T.length; xe++) {
      ve = T[xe];
      var ke = se + Re(ve, xe);
      Ee += me(ve, D, pe, ke, ge);
    }
    else if (ke = S(T), typeof ke == "function") for (T = ke.call(T), xe = 0; !(ve = T.next()).done; ) ve = ve.value, ke = se + Re(ve, xe++), Ee += me(ve, D, pe, ke, ge);
    else if (ve === "object") throw D = String(T), Error("Objects are not valid as a React child (found: " + (D === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : D) + "). If you meant to render a collection of children, use an array instead.");
    return Ee;
  }
  function Ne(T, D, pe) {
    if (T == null) return T;
    var se = [], ge = 0;
    return me(T, se, "", "", function(ve) {
      return D.call(pe, ve, ge++);
    }), se;
  }
  function Te(T) {
    if (T._status === -1) {
      var D = T._result;
      D = D(), D.then(function(pe) {
        (T._status === 0 || T._status === -1) && (T._status = 1, T._result = pe);
      }, function(pe) {
        (T._status === 0 || T._status === -1) && (T._status = 2, T._result = pe);
      }), T._status === -1 && (T._status = 0, T._result = D);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var je = { current: null }, I = { transition: null }, G = { ReactCurrentDispatcher: je, ReactCurrentBatchConfig: I, ReactCurrentOwner: fe };
  function H() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return we.Children = { map: Ne, forEach: function(T, D, pe) {
    Ne(T, function() {
      D.apply(this, arguments);
    }, pe);
  }, count: function(T) {
    var D = 0;
    return Ne(T, function() {
      D++;
    }), D;
  }, toArray: function(T) {
    return Ne(T, function(D) {
      return D;
    }) || [];
  }, only: function(T) {
    if (!te(T)) throw Error("React.Children.only expected to receive a single React element child.");
    return T;
  } }, we.Component = L, we.Fragment = s, we.Profiler = u, we.PureComponent = O, we.StrictMode = a, we.Suspense = m, we.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = G, we.act = H, we.cloneElement = function(T, D, pe) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var se = A({}, T.props), ge = T.key, ve = T.ref, Ee = T._owner;
    if (D != null) {
      if (D.ref !== void 0 && (ve = D.ref, Ee = fe.current), D.key !== void 0 && (ge = "" + D.key), T.type && T.type.defaultProps) var xe = T.type.defaultProps;
      for (ke in D) X.call(D, ke) && !Q.hasOwnProperty(ke) && (se[ke] = D[ke] === void 0 && xe !== void 0 ? xe[ke] : D[ke]);
    }
    var ke = arguments.length - 2;
    if (ke === 1) se.children = pe;
    else if (1 < ke) {
      xe = Array(ke);
      for (var K = 0; K < ke; K++) xe[K] = arguments[K + 2];
      se.children = xe;
    }
    return { $$typeof: n, type: T.type, key: ge, ref: ve, props: se, _owner: Ee };
  }, we.createContext = function(T) {
    return T = { $$typeof: f, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: d, _context: T }, T.Consumer = T;
  }, we.createElement = ee, we.createFactory = function(T) {
    var D = ee.bind(null, T);
    return D.type = T, D;
  }, we.createRef = function() {
    return { current: null };
  }, we.forwardRef = function(T) {
    return { $$typeof: h, render: T };
  }, we.isValidElement = te, we.lazy = function(T) {
    return { $$typeof: y, _payload: { _status: -1, _result: T }, _init: Te };
  }, we.memo = function(T, D) {
    return { $$typeof: g, type: T, compare: D === void 0 ? null : D };
  }, we.startTransition = function(T) {
    var D = I.transition;
    I.transition = {};
    try {
      T();
    } finally {
      I.transition = D;
    }
  }, we.unstable_act = H, we.useCallback = function(T, D) {
    return je.current.useCallback(T, D);
  }, we.useContext = function(T) {
    return je.current.useContext(T);
  }, we.useDebugValue = function() {
  }, we.useDeferredValue = function(T) {
    return je.current.useDeferredValue(T);
  }, we.useEffect = function(T, D) {
    return je.current.useEffect(T, D);
  }, we.useId = function() {
    return je.current.useId();
  }, we.useImperativeHandle = function(T, D, pe) {
    return je.current.useImperativeHandle(T, D, pe);
  }, we.useInsertionEffect = function(T, D) {
    return je.current.useInsertionEffect(T, D);
  }, we.useLayoutEffect = function(T, D) {
    return je.current.useLayoutEffect(T, D);
  }, we.useMemo = function(T, D) {
    return je.current.useMemo(T, D);
  }, we.useReducer = function(T, D, pe) {
    return je.current.useReducer(T, D, pe);
  }, we.useRef = function(T) {
    return je.current.useRef(T);
  }, we.useState = function(T) {
    return je.current.useState(T);
  }, we.useSyncExternalStore = function(T, D, pe) {
    return je.current.useSyncExternalStore(T, D, pe);
  }, we.useTransition = function() {
    return je.current.useTransition();
  }, we.version = "18.3.1", we;
}
var rh;
function Vu() {
  return rh || (rh = 1, _l.exports = _0()), _l.exports;
}
var ih;
function F0() {
  if (ih) return Ui;
  ih = 1;
  var n = Vu(), r = /* @__PURE__ */ Symbol.for("react.element"), s = /* @__PURE__ */ Symbol.for("react.fragment"), a = Object.prototype.hasOwnProperty, u = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(h, m, g) {
    var y, x = {}, S = null, R = null;
    g !== void 0 && (S = "" + g), m.key !== void 0 && (S = "" + m.key), m.ref !== void 0 && (R = m.ref);
    for (y in m) a.call(m, y) && !d.hasOwnProperty(y) && (x[y] = m[y]);
    if (h && h.defaultProps) for (y in m = h.defaultProps, m) x[y] === void 0 && (x[y] = m[y]);
    return { $$typeof: r, type: h, key: S, ref: R, props: x, _owner: u.current };
  }
  return Ui.Fragment = s, Ui.jsx = f, Ui.jsxs = f, Ui;
}
var sh;
function z0() {
  return sh || (sh = 1, Il.exports = F0()), Il.exports;
}
var v = z0(), b = Vu(), go = {}, Fl = { exports: {} }, Et = {}, zl = { exports: {} }, Ol = {};
var oh;
function O0() {
  return oh || (oh = 1, (function(n) {
    function r(I, G) {
      var H = I.length;
      I.push(G);
      e: for (; 0 < H; ) {
        var T = H - 1 >>> 1, D = I[T];
        if (0 < u(D, G)) I[T] = G, I[H] = D, H = T;
        else break e;
      }
    }
    function s(I) {
      return I.length === 0 ? null : I[0];
    }
    function a(I) {
      if (I.length === 0) return null;
      var G = I[0], H = I.pop();
      if (H !== G) {
        I[0] = H;
        e: for (var T = 0, D = I.length, pe = D >>> 1; T < pe; ) {
          var se = 2 * (T + 1) - 1, ge = I[se], ve = se + 1, Ee = I[ve];
          if (0 > u(ge, H)) ve < D && 0 > u(Ee, ge) ? (I[T] = Ee, I[ve] = H, T = ve) : (I[T] = ge, I[se] = H, T = se);
          else if (ve < D && 0 > u(Ee, H)) I[T] = Ee, I[ve] = H, T = ve;
          else break e;
        }
      }
      return G;
    }
    function u(I, G) {
      var H = I.sortIndex - G.sortIndex;
      return H !== 0 ? H : I.id - G.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      n.unstable_now = function() {
        return d.now();
      };
    } else {
      var f = Date, h = f.now();
      n.unstable_now = function() {
        return f.now() - h;
      };
    }
    var m = [], g = [], y = 1, x = null, S = 3, R = !1, A = !1, j = !1, L = typeof setTimeout == "function" ? setTimeout : null, _ = typeof clearTimeout == "function" ? clearTimeout : null, O = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function U(I) {
      for (var G = s(g); G !== null; ) {
        if (G.callback === null) a(g);
        else if (G.startTime <= I) a(g), G.sortIndex = G.expirationTime, r(m, G);
        else break;
        G = s(g);
      }
    }
    function z(I) {
      if (j = !1, U(I), !A) if (s(m) !== null) A = !0, Te(X);
      else {
        var G = s(g);
        G !== null && je(z, G.startTime - I);
      }
    }
    function X(I, G) {
      A = !1, j && (j = !1, _(ee), ee = -1), R = !0;
      var H = S;
      try {
        for (U(G), x = s(m); x !== null && (!(x.expirationTime > G) || I && !ye()); ) {
          var T = x.callback;
          if (typeof T == "function") {
            x.callback = null, S = x.priorityLevel;
            var D = T(x.expirationTime <= G);
            G = n.unstable_now(), typeof D == "function" ? x.callback = D : x === s(m) && a(m), U(G);
          } else a(m);
          x = s(m);
        }
        if (x !== null) var pe = !0;
        else {
          var se = s(g);
          se !== null && je(z, se.startTime - G), pe = !1;
        }
        return pe;
      } finally {
        x = null, S = H, R = !1;
      }
    }
    var fe = !1, Q = null, ee = -1, Se = 5, te = -1;
    function ye() {
      return !(n.unstable_now() - te < Se);
    }
    function Pe() {
      if (Q !== null) {
        var I = n.unstable_now();
        te = I;
        var G = !0;
        try {
          G = Q(!0, I);
        } finally {
          G ? Re() : (fe = !1, Q = null);
        }
      } else fe = !1;
    }
    var Re;
    if (typeof O == "function") Re = function() {
      O(Pe);
    };
    else if (typeof MessageChannel < "u") {
      var me = new MessageChannel(), Ne = me.port2;
      me.port1.onmessage = Pe, Re = function() {
        Ne.postMessage(null);
      };
    } else Re = function() {
      L(Pe, 0);
    };
    function Te(I) {
      Q = I, fe || (fe = !0, Re());
    }
    function je(I, G) {
      ee = L(function() {
        I(n.unstable_now());
      }, G);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(I) {
      I.callback = null;
    }, n.unstable_continueExecution = function() {
      A || R || (A = !0, Te(X));
    }, n.unstable_forceFrameRate = function(I) {
      0 > I || 125 < I ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Se = 0 < I ? Math.floor(1e3 / I) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, n.unstable_getFirstCallbackNode = function() {
      return s(m);
    }, n.unstable_next = function(I) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var G = 3;
          break;
        default:
          G = S;
      }
      var H = S;
      S = G;
      try {
        return I();
      } finally {
        S = H;
      }
    }, n.unstable_pauseExecution = function() {
    }, n.unstable_requestPaint = function() {
    }, n.unstable_runWithPriority = function(I, G) {
      switch (I) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          I = 3;
      }
      var H = S;
      S = I;
      try {
        return G();
      } finally {
        S = H;
      }
    }, n.unstable_scheduleCallback = function(I, G, H) {
      var T = n.unstable_now();
      switch (typeof H == "object" && H !== null ? (H = H.delay, H = typeof H == "number" && 0 < H ? T + H : T) : H = T, I) {
        case 1:
          var D = -1;
          break;
        case 2:
          D = 250;
          break;
        case 5:
          D = 1073741823;
          break;
        case 4:
          D = 1e4;
          break;
        default:
          D = 5e3;
      }
      return D = H + D, I = { id: y++, callback: G, priorityLevel: I, startTime: H, expirationTime: D, sortIndex: -1 }, H > T ? (I.sortIndex = H, r(g, I), s(m) === null && I === s(g) && (j ? (_(ee), ee = -1) : j = !0, je(z, H - T))) : (I.sortIndex = D, r(m, I), A || R || (A = !0, Te(X))), I;
    }, n.unstable_shouldYield = ye, n.unstable_wrapCallback = function(I) {
      var G = S;
      return function() {
        var H = S;
        S = G;
        try {
          return I.apply(this, arguments);
        } finally {
          S = H;
        }
      };
    };
  })(Ol)), Ol;
}
var ah;
function B0() {
  return ah || (ah = 1, zl.exports = O0()), zl.exports;
}
var lh;
function U0() {
  if (lh) return Et;
  lh = 1;
  var n = Vu(), r = B0();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, i = 1; i < arguments.length; i++) t += "&args[]=" + encodeURIComponent(arguments[i]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var a = /* @__PURE__ */ new Set(), u = {};
  function d(e, t) {
    f(e, t), f(e + "Capture", t);
  }
  function f(e, t) {
    for (u[e] = t, e = 0; e < t.length; e++) a.add(t[e]);
  }
  var h = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), m = Object.prototype.hasOwnProperty, g = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, y = {}, x = {};
  function S(e) {
    return m.call(x, e) ? !0 : m.call(y, e) ? !1 : g.test(e) ? x[e] = !0 : (y[e] = !0, !1);
  }
  function R(e, t, i, o) {
    if (i !== null && i.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return o ? !1 : i !== null ? !i.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function A(e, t, i, o) {
    if (t === null || typeof t > "u" || R(e, t, i, o)) return !0;
    if (o) return !1;
    if (i !== null) switch (i.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function j(e, t, i, o, l, c, p) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = o, this.attributeNamespace = l, this.mustUseProperty = i, this.propertyName = e, this.type = t, this.sanitizeURL = c, this.removeEmptyString = p;
  }
  var L = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    L[e] = new j(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    L[t] = new j(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    L[e] = new j(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    L[e] = new j(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    L[e] = new j(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    L[e] = new j(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    L[e] = new j(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    L[e] = new j(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    L[e] = new j(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var _ = /[\-:]([a-z])/g;
  function O(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      _,
      O
    );
    L[t] = new j(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(_, O);
    L[t] = new j(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(_, O);
    L[t] = new j(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    L[e] = new j(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), L.xlinkHref = new j("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    L[e] = new j(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function U(e, t, i, o) {
    var l = L.hasOwnProperty(t) ? L[t] : null;
    (l !== null ? l.type !== 0 : o || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (A(t, i, l, o) && (i = null), o || l === null ? S(t) && (i === null ? e.removeAttribute(t) : e.setAttribute(t, "" + i)) : l.mustUseProperty ? e[l.propertyName] = i === null ? l.type === 3 ? !1 : "" : i : (t = l.attributeName, o = l.attributeNamespace, i === null ? e.removeAttribute(t) : (l = l.type, i = l === 3 || l === 4 && i === !0 ? "" : "" + i, o ? e.setAttributeNS(o, t, i) : e.setAttribute(t, i))));
  }
  var z = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, X = /* @__PURE__ */ Symbol.for("react.element"), fe = /* @__PURE__ */ Symbol.for("react.portal"), Q = /* @__PURE__ */ Symbol.for("react.fragment"), ee = /* @__PURE__ */ Symbol.for("react.strict_mode"), Se = /* @__PURE__ */ Symbol.for("react.profiler"), te = /* @__PURE__ */ Symbol.for("react.provider"), ye = /* @__PURE__ */ Symbol.for("react.context"), Pe = /* @__PURE__ */ Symbol.for("react.forward_ref"), Re = /* @__PURE__ */ Symbol.for("react.suspense"), me = /* @__PURE__ */ Symbol.for("react.suspense_list"), Ne = /* @__PURE__ */ Symbol.for("react.memo"), Te = /* @__PURE__ */ Symbol.for("react.lazy"), je = /* @__PURE__ */ Symbol.for("react.offscreen"), I = Symbol.iterator;
  function G(e) {
    return e === null || typeof e != "object" ? null : (e = I && e[I] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var H = Object.assign, T;
  function D(e) {
    if (T === void 0) try {
      throw Error();
    } catch (i) {
      var t = i.stack.trim().match(/\n( *(at )?)/);
      T = t && t[1] || "";
    }
    return `
` + T + e;
  }
  var pe = !1;
  function se(e, t) {
    if (!e || pe) return "";
    pe = !0;
    var i = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (M) {
          var o = M;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (M) {
          o = M;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (M) {
          o = M;
        }
        e();
      }
    } catch (M) {
      if (M && o && typeof M.stack == "string") {
        for (var l = M.stack.split(`
`), c = o.stack.split(`
`), p = l.length - 1, w = c.length - 1; 1 <= p && 0 <= w && l[p] !== c[w]; ) w--;
        for (; 1 <= p && 0 <= w; p--, w--) if (l[p] !== c[w]) {
          if (p !== 1 || w !== 1)
            do
              if (p--, w--, 0 > w || l[p] !== c[w]) {
                var k = `
` + l[p].replace(" at new ", " at ");
                return e.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", e.displayName)), k;
              }
            while (1 <= p && 0 <= w);
          break;
        }
      }
    } finally {
      pe = !1, Error.prepareStackTrace = i;
    }
    return (e = e ? e.displayName || e.name : "") ? D(e) : "";
  }
  function ge(e) {
    switch (e.tag) {
      case 5:
        return D(e.type);
      case 16:
        return D("Lazy");
      case 13:
        return D("Suspense");
      case 19:
        return D("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = se(e.type, !1), e;
      case 11:
        return e = se(e.type.render, !1), e;
      case 1:
        return e = se(e.type, !0), e;
      default:
        return "";
    }
  }
  function ve(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Q:
        return "Fragment";
      case fe:
        return "Portal";
      case Se:
        return "Profiler";
      case ee:
        return "StrictMode";
      case Re:
        return "Suspense";
      case me:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case ye:
        return (e.displayName || "Context") + ".Consumer";
      case te:
        return (e._context.displayName || "Context") + ".Provider";
      case Pe:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Ne:
        return t = e.displayName || null, t !== null ? t : ve(e.type) || "Memo";
      case Te:
        t = e._payload, e = e._init;
        try {
          return ve(e(t));
        } catch {
        }
    }
    return null;
  }
  function Ee(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return ve(t);
      case 8:
        return t === ee ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function xe(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function ke(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function K(e) {
    var t = ke(e) ? "checked" : "value", i = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), o = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
      var l = i.get, c = i.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(p) {
        o = "" + p, c.call(this, p);
      } }), Object.defineProperty(e, t, { enumerable: i.enumerable }), { getValue: function() {
        return o;
      }, setValue: function(p) {
        o = "" + p;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function de(e) {
    e._valueTracker || (e._valueTracker = K(e));
  }
  function oe(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var i = t.getValue(), o = "";
    return e && (o = ke(e) ? e.checked ? "true" : "false" : e.value), e = o, e !== i ? (t.setValue(e), !0) : !1;
  }
  function ae(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function $(e, t) {
    var i = t.checked;
    return H({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: i ?? e._wrapperState.initialChecked });
  }
  function ie(e, t) {
    var i = t.defaultValue == null ? "" : t.defaultValue, o = t.checked != null ? t.checked : t.defaultChecked;
    i = xe(t.value != null ? t.value : i), e._wrapperState = { initialChecked: o, initialValue: i, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function _e(e, t) {
    t = t.checked, t != null && U(e, "checked", t, !1);
  }
  function Ye(e, t) {
    _e(e, t);
    var i = xe(t.value), o = t.type;
    if (i != null) o === "number" ? (i === 0 && e.value === "" || e.value != i) && (e.value = "" + i) : e.value !== "" + i && (e.value = "" + i);
    else if (o === "submit" || o === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? st(e, t.type, i) : t.hasOwnProperty("defaultValue") && st(e, t.type, xe(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function pt(e, t, i) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var o = t.type;
      if (!(o !== "submit" && o !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, i || t === e.value || (e.value = t), e.defaultValue = t;
    }
    i = e.name, i !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, i !== "" && (e.name = i);
  }
  function st(e, t, i) {
    (t !== "number" || ae(e.ownerDocument) !== e) && (i == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + i && (e.defaultValue = "" + i));
  }
  var Nt = Array.isArray;
  function rn(e, t, i, o) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < i.length; l++) t["$" + i[l]] = !0;
      for (i = 0; i < e.length; i++) l = t.hasOwnProperty("$" + e[i].value), e[i].selected !== l && (e[i].selected = l), l && o && (e[i].defaultSelected = !0);
    } else {
      for (i = "" + xe(i), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === i) {
          e[l].selected = !0, o && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Gn(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return H({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function yr(e, t) {
    var i = t.value;
    if (i == null) {
      if (i = t.children, t = t.defaultValue, i != null) {
        if (t != null) throw Error(s(92));
        if (Nt(i)) {
          if (1 < i.length) throw Error(s(93));
          i = i[0];
        }
        t = i;
      }
      t == null && (t = ""), i = t;
    }
    e._wrapperState = { initialValue: xe(i) };
  }
  function os(e, t) {
    var i = xe(t.value), o = xe(t.defaultValue);
    i != null && (i = "" + i, i !== e.value && (e.value = i), t.defaultValue == null && e.defaultValue !== i && (e.defaultValue = i)), o != null && (e.defaultValue = "" + o);
  }
  function vr(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function ii(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function xr(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? ii(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Yn, as = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, i, o, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, i, o, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Yn = Yn || document.createElement("div"), Yn.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Yn.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function W(e, t) {
    if (t) {
      var i = e.firstChild;
      if (i && i === e.lastChild && i.nodeType === 3) {
        i.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var le = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, Fe = ["Webkit", "ms", "Moz", "O"];
  Object.keys(le).forEach(function(e) {
    Fe.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), le[t] = le[e];
    });
  });
  function Ve(e, t, i) {
    return t == null || typeof t == "boolean" || t === "" ? "" : i || typeof t != "number" || t === 0 || le.hasOwnProperty(e) && le[e] ? ("" + t).trim() : t + "px";
  }
  function qe(e, t) {
    e = e.style;
    for (var i in t) if (t.hasOwnProperty(i)) {
      var o = i.indexOf("--") === 0, l = Ve(i, t[i], o);
      i === "float" && (i = "cssFloat"), o ? e.setProperty(i, l) : e[i] = l;
    }
  }
  var bt = H({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Vt(e, t) {
    if (t) {
      if (bt[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(s(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(s(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(s(62));
    }
  }
  function It(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var wr = null;
  function Xo(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var qo = null, Sr = null, kr = null;
  function vc(e) {
    if (e = Ci(e)) {
      if (typeof qo != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = js(t), qo(e.stateNode, e.type, t));
    }
  }
  function xc(e) {
    Sr ? kr ? kr.push(e) : kr = [e] : Sr = e;
  }
  function wc() {
    if (Sr) {
      var e = Sr, t = kr;
      if (kr = Sr = null, vc(e), t) for (e = 0; e < t.length; e++) vc(t[e]);
    }
  }
  function Sc(e, t) {
    return e(t);
  }
  function kc() {
  }
  var Jo = !1;
  function Pc(e, t, i) {
    if (Jo) return e(t, i);
    Jo = !0;
    try {
      return Sc(e, t, i);
    } finally {
      Jo = !1, (Sr !== null || kr !== null) && (kc(), wc());
    }
  }
  function si(e, t) {
    var i = e.stateNode;
    if (i === null) return null;
    var o = js(i);
    if (o === null) return null;
    i = o[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (o = !o.disabled) || (e = e.type, o = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !o;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (i && typeof i != "function") throw Error(s(231, t, typeof i));
    return i;
  }
  var Zo = !1;
  if (h) try {
    var oi = {};
    Object.defineProperty(oi, "passive", { get: function() {
      Zo = !0;
    } }), window.addEventListener("test", oi, oi), window.removeEventListener("test", oi, oi);
  } catch {
    Zo = !1;
  }
  function Hg(e, t, i, o, l, c, p, w, k) {
    var M = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(i, M);
    } catch (V) {
      this.onError(V);
    }
  }
  var ai = !1, ls = null, us = !1, ea = null, Wg = { onError: function(e) {
    ai = !0, ls = e;
  } };
  function bg(e, t, i, o, l, c, p, w, k) {
    ai = !1, ls = null, Hg.apply(Wg, arguments);
  }
  function $g(e, t, i, o, l, c, p, w, k) {
    if (bg.apply(this, arguments), ai) {
      if (ai) {
        var M = ls;
        ai = !1, ls = null;
      } else throw Error(s(198));
      us || (us = !0, ea = M);
    }
  }
  function Qn(e) {
    var t = e, i = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (i = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? i : null;
  }
  function Tc(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Ec(e) {
    if (Qn(e) !== e) throw Error(s(188));
  }
  function Kg(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Qn(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var i = e, o = t; ; ) {
      var l = i.return;
      if (l === null) break;
      var c = l.alternate;
      if (c === null) {
        if (o = l.return, o !== null) {
          i = o;
          continue;
        }
        break;
      }
      if (l.child === c.child) {
        for (c = l.child; c; ) {
          if (c === i) return Ec(l), e;
          if (c === o) return Ec(l), t;
          c = c.sibling;
        }
        throw Error(s(188));
      }
      if (i.return !== o.return) i = l, o = c;
      else {
        for (var p = !1, w = l.child; w; ) {
          if (w === i) {
            p = !0, i = l, o = c;
            break;
          }
          if (w === o) {
            p = !0, o = l, i = c;
            break;
          }
          w = w.sibling;
        }
        if (!p) {
          for (w = c.child; w; ) {
            if (w === i) {
              p = !0, i = c, o = l;
              break;
            }
            if (w === o) {
              p = !0, o = c, i = l;
              break;
            }
            w = w.sibling;
          }
          if (!p) throw Error(s(189));
        }
      }
      if (i.alternate !== o) throw Error(s(190));
    }
    if (i.tag !== 3) throw Error(s(188));
    return i.stateNode.current === i ? e : t;
  }
  function Cc(e) {
    return e = Kg(e), e !== null ? Ac(e) : null;
  }
  function Ac(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Ac(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Mc = r.unstable_scheduleCallback, Rc = r.unstable_cancelCallback, Gg = r.unstable_shouldYield, Yg = r.unstable_requestPaint, Ke = r.unstable_now, Qg = r.unstable_getCurrentPriorityLevel, ta = r.unstable_ImmediatePriority, jc = r.unstable_UserBlockingPriority, cs = r.unstable_NormalPriority, Xg = r.unstable_LowPriority, Lc = r.unstable_IdlePriority, fs = null, sn = null;
  function qg(e) {
    if (sn && typeof sn.onCommitFiberRoot == "function") try {
      sn.onCommitFiberRoot(fs, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var $t = Math.clz32 ? Math.clz32 : ey, Jg = Math.log, Zg = Math.LN2;
  function ey(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Jg(e) / Zg | 0) | 0;
  }
  var ds = 64, hs = 4194304;
  function li(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function ps(e, t) {
    var i = e.pendingLanes;
    if (i === 0) return 0;
    var o = 0, l = e.suspendedLanes, c = e.pingedLanes, p = i & 268435455;
    if (p !== 0) {
      var w = p & ~l;
      w !== 0 ? o = li(w) : (c &= p, c !== 0 && (o = li(c)));
    } else p = i & ~l, p !== 0 ? o = li(p) : c !== 0 && (o = li(c));
    if (o === 0) return 0;
    if (t !== 0 && t !== o && (t & l) === 0 && (l = o & -o, c = t & -t, l >= c || l === 16 && (c & 4194240) !== 0)) return t;
    if ((o & 4) !== 0 && (o |= i & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= o; 0 < t; ) i = 31 - $t(t), l = 1 << i, o |= e[i], t &= ~l;
    return o;
  }
  function ty(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function ny(e, t) {
    for (var i = e.suspendedLanes, o = e.pingedLanes, l = e.expirationTimes, c = e.pendingLanes; 0 < c; ) {
      var p = 31 - $t(c), w = 1 << p, k = l[p];
      k === -1 ? ((w & i) === 0 || (w & o) !== 0) && (l[p] = ty(w, t)) : k <= t && (e.expiredLanes |= w), c &= ~w;
    }
  }
  function na(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Dc() {
    var e = ds;
    return ds <<= 1, (ds & 4194240) === 0 && (ds = 64), e;
  }
  function ra(e) {
    for (var t = [], i = 0; 31 > i; i++) t.push(e);
    return t;
  }
  function ui(e, t, i) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - $t(t), e[t] = i;
  }
  function ry(e, t) {
    var i = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var o = e.eventTimes;
    for (e = e.expirationTimes; 0 < i; ) {
      var l = 31 - $t(i), c = 1 << l;
      t[l] = 0, o[l] = -1, e[l] = -1, i &= ~c;
    }
  }
  function ia(e, t) {
    var i = e.entangledLanes |= t;
    for (e = e.entanglements; i; ) {
      var o = 31 - $t(i), l = 1 << o;
      l & t | e[o] & t && (e[o] |= t), i &= ~l;
    }
  }
  var De = 0;
  function Nc(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Vc, sa, Ic, _c, Fc, oa = !1, ms = [], En = null, Cn = null, An = null, ci = /* @__PURE__ */ new Map(), fi = /* @__PURE__ */ new Map(), Mn = [], iy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function zc(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        En = null;
        break;
      case "dragenter":
      case "dragleave":
        Cn = null;
        break;
      case "mouseover":
      case "mouseout":
        An = null;
        break;
      case "pointerover":
      case "pointerout":
        ci.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        fi.delete(t.pointerId);
    }
  }
  function di(e, t, i, o, l, c) {
    return e === null || e.nativeEvent !== c ? (e = { blockedOn: t, domEventName: i, eventSystemFlags: o, nativeEvent: c, targetContainers: [l] }, t !== null && (t = Ci(t), t !== null && sa(t)), e) : (e.eventSystemFlags |= o, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function sy(e, t, i, o, l) {
    switch (t) {
      case "focusin":
        return En = di(En, e, t, i, o, l), !0;
      case "dragenter":
        return Cn = di(Cn, e, t, i, o, l), !0;
      case "mouseover":
        return An = di(An, e, t, i, o, l), !0;
      case "pointerover":
        var c = l.pointerId;
        return ci.set(c, di(ci.get(c) || null, e, t, i, o, l)), !0;
      case "gotpointercapture":
        return c = l.pointerId, fi.set(c, di(fi.get(c) || null, e, t, i, o, l)), !0;
    }
    return !1;
  }
  function Oc(e) {
    var t = Xn(e.target);
    if (t !== null) {
      var i = Qn(t);
      if (i !== null) {
        if (t = i.tag, t === 13) {
          if (t = Tc(i), t !== null) {
            e.blockedOn = t, Fc(e.priority, function() {
              Ic(i);
            });
            return;
          }
        } else if (t === 3 && i.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = i.tag === 3 ? i.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function gs(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var i = la(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (i === null) {
        i = e.nativeEvent;
        var o = new i.constructor(i.type, i);
        wr = o, i.target.dispatchEvent(o), wr = null;
      } else return t = Ci(i), t !== null && sa(t), e.blockedOn = i, !1;
      t.shift();
    }
    return !0;
  }
  function Bc(e, t, i) {
    gs(e) && i.delete(t);
  }
  function oy() {
    oa = !1, En !== null && gs(En) && (En = null), Cn !== null && gs(Cn) && (Cn = null), An !== null && gs(An) && (An = null), ci.forEach(Bc), fi.forEach(Bc);
  }
  function hi(e, t) {
    e.blockedOn === t && (e.blockedOn = null, oa || (oa = !0, r.unstable_scheduleCallback(r.unstable_NormalPriority, oy)));
  }
  function pi(e) {
    function t(l) {
      return hi(l, e);
    }
    if (0 < ms.length) {
      hi(ms[0], e);
      for (var i = 1; i < ms.length; i++) {
        var o = ms[i];
        o.blockedOn === e && (o.blockedOn = null);
      }
    }
    for (En !== null && hi(En, e), Cn !== null && hi(Cn, e), An !== null && hi(An, e), ci.forEach(t), fi.forEach(t), i = 0; i < Mn.length; i++) o = Mn[i], o.blockedOn === e && (o.blockedOn = null);
    for (; 0 < Mn.length && (i = Mn[0], i.blockedOn === null); ) Oc(i), i.blockedOn === null && Mn.shift();
  }
  var Pr = z.ReactCurrentBatchConfig, ys = !0;
  function ay(e, t, i, o) {
    var l = De, c = Pr.transition;
    Pr.transition = null;
    try {
      De = 1, aa(e, t, i, o);
    } finally {
      De = l, Pr.transition = c;
    }
  }
  function ly(e, t, i, o) {
    var l = De, c = Pr.transition;
    Pr.transition = null;
    try {
      De = 4, aa(e, t, i, o);
    } finally {
      De = l, Pr.transition = c;
    }
  }
  function aa(e, t, i, o) {
    if (ys) {
      var l = la(e, t, i, o);
      if (l === null) Ea(e, t, o, vs, i), zc(e, o);
      else if (sy(l, e, t, i, o)) o.stopPropagation();
      else if (zc(e, o), t & 4 && -1 < iy.indexOf(e)) {
        for (; l !== null; ) {
          var c = Ci(l);
          if (c !== null && Vc(c), c = la(e, t, i, o), c === null && Ea(e, t, o, vs, i), c === l) break;
          l = c;
        }
        l !== null && o.stopPropagation();
      } else Ea(e, t, o, null, i);
    }
  }
  var vs = null;
  function la(e, t, i, o) {
    if (vs = null, e = Xo(o), e = Xn(e), e !== null) if (t = Qn(e), t === null) e = null;
    else if (i = t.tag, i === 13) {
      if (e = Tc(t), e !== null) return e;
      e = null;
    } else if (i === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return vs = e, null;
  }
  function Uc(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Qg()) {
          case ta:
            return 1;
          case jc:
            return 4;
          case cs:
          case Xg:
            return 16;
          case Lc:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Rn = null, ua = null, xs = null;
  function Hc() {
    if (xs) return xs;
    var e, t = ua, i = t.length, o, l = "value" in Rn ? Rn.value : Rn.textContent, c = l.length;
    for (e = 0; e < i && t[e] === l[e]; e++) ;
    var p = i - e;
    for (o = 1; o <= p && t[i - o] === l[c - o]; o++) ;
    return xs = l.slice(e, 1 < o ? 1 - o : void 0);
  }
  function ws(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ss() {
    return !0;
  }
  function Wc() {
    return !1;
  }
  function At(e) {
    function t(i, o, l, c, p) {
      this._reactName = i, this._targetInst = l, this.type = o, this.nativeEvent = c, this.target = p, this.currentTarget = null;
      for (var w in e) e.hasOwnProperty(w) && (i = e[w], this[w] = i ? i(c) : c[w]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Ss : Wc, this.isPropagationStopped = Wc, this;
    }
    return H(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var i = this.nativeEvent;
      i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = Ss);
    }, stopPropagation: function() {
      var i = this.nativeEvent;
      i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = Ss);
    }, persist: function() {
    }, isPersistent: Ss }), t;
  }
  var Tr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, ca = At(Tr), mi = H({}, Tr, { view: 0, detail: 0 }), uy = At(mi), fa, da, gi, ks = H({}, mi, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: pa, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== gi && (gi && e.type === "mousemove" ? (fa = e.screenX - gi.screenX, da = e.screenY - gi.screenY) : da = fa = 0, gi = e), fa);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : da;
  } }), bc = At(ks), cy = H({}, ks, { dataTransfer: 0 }), fy = At(cy), dy = H({}, mi, { relatedTarget: 0 }), ha = At(dy), hy = H({}, Tr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), py = At(hy), my = H({}, Tr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), gy = At(my), yy = H({}, Tr, { data: 0 }), $c = At(yy), vy = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, xy = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, wy = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Sy(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = wy[e]) ? !!t[e] : !1;
  }
  function pa() {
    return Sy;
  }
  var ky = H({}, mi, { key: function(e) {
    if (e.key) {
      var t = vy[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = ws(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? xy[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: pa, charCode: function(e) {
    return e.type === "keypress" ? ws(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? ws(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Py = At(ky), Ty = H({}, ks, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Kc = At(Ty), Ey = H({}, mi, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: pa }), Cy = At(Ey), Ay = H({}, Tr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), My = At(Ay), Ry = H({}, ks, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), jy = At(Ry), Ly = [9, 13, 27, 32], ma = h && "CompositionEvent" in window, yi = null;
  h && "documentMode" in document && (yi = document.documentMode);
  var Dy = h && "TextEvent" in window && !yi, Gc = h && (!ma || yi && 8 < yi && 11 >= yi), Yc = " ", Qc = !1;
  function Xc(e, t) {
    switch (e) {
      case "keyup":
        return Ly.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function qc(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Er = !1;
  function Ny(e, t) {
    switch (e) {
      case "compositionend":
        return qc(t);
      case "keypress":
        return t.which !== 32 ? null : (Qc = !0, Yc);
      case "textInput":
        return e = t.data, e === Yc && Qc ? null : e;
      default:
        return null;
    }
  }
  function Vy(e, t) {
    if (Er) return e === "compositionend" || !ma && Xc(e, t) ? (e = Hc(), xs = ua = Rn = null, Er = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Gc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Iy = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Jc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Iy[e.type] : t === "textarea";
  }
  function Zc(e, t, i, o) {
    xc(o), t = As(t, "onChange"), 0 < t.length && (i = new ca("onChange", "change", null, i, o), e.push({ event: i, listeners: t }));
  }
  var vi = null, xi = null;
  function _y(e) {
    vf(e, 0);
  }
  function Ps(e) {
    var t = jr(e);
    if (oe(t)) return e;
  }
  function Fy(e, t) {
    if (e === "change") return t;
  }
  var ef = !1;
  if (h) {
    var ga;
    if (h) {
      var ya = "oninput" in document;
      if (!ya) {
        var tf = document.createElement("div");
        tf.setAttribute("oninput", "return;"), ya = typeof tf.oninput == "function";
      }
      ga = ya;
    } else ga = !1;
    ef = ga && (!document.documentMode || 9 < document.documentMode);
  }
  function nf() {
    vi && (vi.detachEvent("onpropertychange", rf), xi = vi = null);
  }
  function rf(e) {
    if (e.propertyName === "value" && Ps(xi)) {
      var t = [];
      Zc(t, xi, e, Xo(e)), Pc(_y, t);
    }
  }
  function zy(e, t, i) {
    e === "focusin" ? (nf(), vi = t, xi = i, vi.attachEvent("onpropertychange", rf)) : e === "focusout" && nf();
  }
  function Oy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ps(xi);
  }
  function By(e, t) {
    if (e === "click") return Ps(t);
  }
  function Uy(e, t) {
    if (e === "input" || e === "change") return Ps(t);
  }
  function Hy(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Kt = typeof Object.is == "function" ? Object.is : Hy;
  function wi(e, t) {
    if (Kt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var i = Object.keys(e), o = Object.keys(t);
    if (i.length !== o.length) return !1;
    for (o = 0; o < i.length; o++) {
      var l = i[o];
      if (!m.call(t, l) || !Kt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function sf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function of(e, t) {
    var i = sf(e);
    e = 0;
    for (var o; i; ) {
      if (i.nodeType === 3) {
        if (o = e + i.textContent.length, e <= t && o >= t) return { node: i, offset: t - e };
        e = o;
      }
      e: {
        for (; i; ) {
          if (i.nextSibling) {
            i = i.nextSibling;
            break e;
          }
          i = i.parentNode;
        }
        i = void 0;
      }
      i = sf(i);
    }
  }
  function af(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? af(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function lf() {
    for (var e = window, t = ae(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var i = typeof t.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) e = t.contentWindow;
      else break;
      t = ae(e.document);
    }
    return t;
  }
  function va(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Wy(e) {
    var t = lf(), i = e.focusedElem, o = e.selectionRange;
    if (t !== i && i && i.ownerDocument && af(i.ownerDocument.documentElement, i)) {
      if (o !== null && va(i)) {
        if (t = o.start, e = o.end, e === void 0 && (e = t), "selectionStart" in i) i.selectionStart = t, i.selectionEnd = Math.min(e, i.value.length);
        else if (e = (t = i.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = i.textContent.length, c = Math.min(o.start, l);
          o = o.end === void 0 ? c : Math.min(o.end, l), !e.extend && c > o && (l = o, o = c, c = l), l = of(i, c);
          var p = of(
            i,
            o
          );
          l && p && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== p.node || e.focusOffset !== p.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), c > o ? (e.addRange(t), e.extend(p.node, p.offset)) : (t.setEnd(p.node, p.offset), e.addRange(t)));
        }
      }
      for (t = [], e = i; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof i.focus == "function" && i.focus(), i = 0; i < t.length; i++) e = t[i], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var by = h && "documentMode" in document && 11 >= document.documentMode, Cr = null, xa = null, Si = null, wa = !1;
  function uf(e, t, i) {
    var o = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    wa || Cr == null || Cr !== ae(o) || (o = Cr, "selectionStart" in o && va(o) ? o = { start: o.selectionStart, end: o.selectionEnd } : (o = (o.ownerDocument && o.ownerDocument.defaultView || window).getSelection(), o = { anchorNode: o.anchorNode, anchorOffset: o.anchorOffset, focusNode: o.focusNode, focusOffset: o.focusOffset }), Si && wi(Si, o) || (Si = o, o = As(xa, "onSelect"), 0 < o.length && (t = new ca("onSelect", "select", null, t, i), e.push({ event: t, listeners: o }), t.target = Cr)));
  }
  function Ts(e, t) {
    var i = {};
    return i[e.toLowerCase()] = t.toLowerCase(), i["Webkit" + e] = "webkit" + t, i["Moz" + e] = "moz" + t, i;
  }
  var Ar = { animationend: Ts("Animation", "AnimationEnd"), animationiteration: Ts("Animation", "AnimationIteration"), animationstart: Ts("Animation", "AnimationStart"), transitionend: Ts("Transition", "TransitionEnd") }, Sa = {}, cf = {};
  h && (cf = document.createElement("div").style, "AnimationEvent" in window || (delete Ar.animationend.animation, delete Ar.animationiteration.animation, delete Ar.animationstart.animation), "TransitionEvent" in window || delete Ar.transitionend.transition);
  function Es(e) {
    if (Sa[e]) return Sa[e];
    if (!Ar[e]) return e;
    var t = Ar[e], i;
    for (i in t) if (t.hasOwnProperty(i) && i in cf) return Sa[e] = t[i];
    return e;
  }
  var ff = Es("animationend"), df = Es("animationiteration"), hf = Es("animationstart"), pf = Es("transitionend"), mf = /* @__PURE__ */ new Map(), gf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function jn(e, t) {
    mf.set(e, t), d(t, [e]);
  }
  for (var ka = 0; ka < gf.length; ka++) {
    var Pa = gf[ka], $y = Pa.toLowerCase(), Ky = Pa[0].toUpperCase() + Pa.slice(1);
    jn($y, "on" + Ky);
  }
  jn(ff, "onAnimationEnd"), jn(df, "onAnimationIteration"), jn(hf, "onAnimationStart"), jn("dblclick", "onDoubleClick"), jn("focusin", "onFocus"), jn("focusout", "onBlur"), jn(pf, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var ki = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Gy = new Set("cancel close invalid load scroll toggle".split(" ").concat(ki));
  function yf(e, t, i) {
    var o = e.type || "unknown-event";
    e.currentTarget = i, $g(o, t, void 0, e), e.currentTarget = null;
  }
  function vf(e, t) {
    t = (t & 4) !== 0;
    for (var i = 0; i < e.length; i++) {
      var o = e[i], l = o.event;
      o = o.listeners;
      e: {
        var c = void 0;
        if (t) for (var p = o.length - 1; 0 <= p; p--) {
          var w = o[p], k = w.instance, M = w.currentTarget;
          if (w = w.listener, k !== c && l.isPropagationStopped()) break e;
          yf(l, w, M), c = k;
        }
        else for (p = 0; p < o.length; p++) {
          if (w = o[p], k = w.instance, M = w.currentTarget, w = w.listener, k !== c && l.isPropagationStopped()) break e;
          yf(l, w, M), c = k;
        }
      }
    }
    if (us) throw e = ea, us = !1, ea = null, e;
  }
  function Oe(e, t) {
    var i = t[La];
    i === void 0 && (i = t[La] = /* @__PURE__ */ new Set());
    var o = e + "__bubble";
    i.has(o) || (xf(t, e, 2, !1), i.add(o));
  }
  function Ta(e, t, i) {
    var o = 0;
    t && (o |= 4), xf(i, e, o, t);
  }
  var Cs = "_reactListening" + Math.random().toString(36).slice(2);
  function Pi(e) {
    if (!e[Cs]) {
      e[Cs] = !0, a.forEach(function(i) {
        i !== "selectionchange" && (Gy.has(i) || Ta(i, !1, e), Ta(i, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Cs] || (t[Cs] = !0, Ta("selectionchange", !1, t));
    }
  }
  function xf(e, t, i, o) {
    switch (Uc(t)) {
      case 1:
        var l = ay;
        break;
      case 4:
        l = ly;
        break;
      default:
        l = aa;
    }
    i = l.bind(null, t, i, e), l = void 0, !Zo || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), o ? l !== void 0 ? e.addEventListener(t, i, { capture: !0, passive: l }) : e.addEventListener(t, i, !0) : l !== void 0 ? e.addEventListener(t, i, { passive: l }) : e.addEventListener(t, i, !1);
  }
  function Ea(e, t, i, o, l) {
    var c = o;
    if ((t & 1) === 0 && (t & 2) === 0 && o !== null) e: for (; ; ) {
      if (o === null) return;
      var p = o.tag;
      if (p === 3 || p === 4) {
        var w = o.stateNode.containerInfo;
        if (w === l || w.nodeType === 8 && w.parentNode === l) break;
        if (p === 4) for (p = o.return; p !== null; ) {
          var k = p.tag;
          if ((k === 3 || k === 4) && (k = p.stateNode.containerInfo, k === l || k.nodeType === 8 && k.parentNode === l)) return;
          p = p.return;
        }
        for (; w !== null; ) {
          if (p = Xn(w), p === null) return;
          if (k = p.tag, k === 5 || k === 6) {
            o = c = p;
            continue e;
          }
          w = w.parentNode;
        }
      }
      o = o.return;
    }
    Pc(function() {
      var M = c, V = Xo(i), F = [];
      e: {
        var N = mf.get(e);
        if (N !== void 0) {
          var Y = ca, J = e;
          switch (e) {
            case "keypress":
              if (ws(i) === 0) break e;
            case "keydown":
            case "keyup":
              Y = Py;
              break;
            case "focusin":
              J = "focus", Y = ha;
              break;
            case "focusout":
              J = "blur", Y = ha;
              break;
            case "beforeblur":
            case "afterblur":
              Y = ha;
              break;
            case "click":
              if (i.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Y = bc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Y = fy;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Y = Cy;
              break;
            case ff:
            case df:
            case hf:
              Y = py;
              break;
            case pf:
              Y = My;
              break;
            case "scroll":
              Y = uy;
              break;
            case "wheel":
              Y = jy;
              break;
            case "copy":
            case "cut":
            case "paste":
              Y = gy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Y = Kc;
          }
          var ne = (t & 4) !== 0, Ge = !ne && e === "scroll", E = ne ? N !== null ? N + "Capture" : null : N;
          ne = [];
          for (var P = M, C; P !== null; ) {
            C = P;
            var B = C.stateNode;
            if (C.tag === 5 && B !== null && (C = B, E !== null && (B = si(P, E), B != null && ne.push(Ti(P, B, C)))), Ge) break;
            P = P.return;
          }
          0 < ne.length && (N = new Y(N, J, null, i, V), F.push({ event: N, listeners: ne }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", Y = e === "mouseout" || e === "pointerout", N && i !== wr && (J = i.relatedTarget || i.fromElement) && (Xn(J) || J[pn])) break e;
          if ((Y || N) && (N = V.window === V ? V : (N = V.ownerDocument) ? N.defaultView || N.parentWindow : window, Y ? (J = i.relatedTarget || i.toElement, Y = M, J = J ? Xn(J) : null, J !== null && (Ge = Qn(J), J !== Ge || J.tag !== 5 && J.tag !== 6) && (J = null)) : (Y = null, J = M), Y !== J)) {
            if (ne = bc, B = "onMouseLeave", E = "onMouseEnter", P = "mouse", (e === "pointerout" || e === "pointerover") && (ne = Kc, B = "onPointerLeave", E = "onPointerEnter", P = "pointer"), Ge = Y == null ? N : jr(Y), C = J == null ? N : jr(J), N = new ne(B, P + "leave", Y, i, V), N.target = Ge, N.relatedTarget = C, B = null, Xn(V) === M && (ne = new ne(E, P + "enter", J, i, V), ne.target = C, ne.relatedTarget = Ge, B = ne), Ge = B, Y && J) t: {
              for (ne = Y, E = J, P = 0, C = ne; C; C = Mr(C)) P++;
              for (C = 0, B = E; B; B = Mr(B)) C++;
              for (; 0 < P - C; ) ne = Mr(ne), P--;
              for (; 0 < C - P; ) E = Mr(E), C--;
              for (; P--; ) {
                if (ne === E || E !== null && ne === E.alternate) break t;
                ne = Mr(ne), E = Mr(E);
              }
              ne = null;
            }
            else ne = null;
            Y !== null && wf(F, N, Y, ne, !1), J !== null && Ge !== null && wf(F, Ge, J, ne, !0);
          }
        }
        e: {
          if (N = M ? jr(M) : window, Y = N.nodeName && N.nodeName.toLowerCase(), Y === "select" || Y === "input" && N.type === "file") var re = Fy;
          else if (Jc(N)) if (ef) re = Uy;
          else {
            re = Oy;
            var ue = zy;
          }
          else (Y = N.nodeName) && Y.toLowerCase() === "input" && (N.type === "checkbox" || N.type === "radio") && (re = By);
          if (re && (re = re(e, M))) {
            Zc(F, re, i, V);
            break e;
          }
          ue && ue(e, N, M), e === "focusout" && (ue = N._wrapperState) && ue.controlled && N.type === "number" && st(N, "number", N.value);
        }
        switch (ue = M ? jr(M) : window, e) {
          case "focusin":
            (Jc(ue) || ue.contentEditable === "true") && (Cr = ue, xa = M, Si = null);
            break;
          case "focusout":
            Si = xa = Cr = null;
            break;
          case "mousedown":
            wa = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            wa = !1, uf(F, i, V);
            break;
          case "selectionchange":
            if (by) break;
          case "keydown":
          case "keyup":
            uf(F, i, V);
        }
        var ce;
        if (ma) e: {
          switch (e) {
            case "compositionstart":
              var he = "onCompositionStart";
              break e;
            case "compositionend":
              he = "onCompositionEnd";
              break e;
            case "compositionupdate":
              he = "onCompositionUpdate";
              break e;
          }
          he = void 0;
        }
        else Er ? Xc(e, i) && (he = "onCompositionEnd") : e === "keydown" && i.keyCode === 229 && (he = "onCompositionStart");
        he && (Gc && i.locale !== "ko" && (Er || he !== "onCompositionStart" ? he === "onCompositionEnd" && Er && (ce = Hc()) : (Rn = V, ua = "value" in Rn ? Rn.value : Rn.textContent, Er = !0)), ue = As(M, he), 0 < ue.length && (he = new $c(he, e, null, i, V), F.push({ event: he, listeners: ue }), ce ? he.data = ce : (ce = qc(i), ce !== null && (he.data = ce)))), (ce = Dy ? Ny(e, i) : Vy(e, i)) && (M = As(M, "onBeforeInput"), 0 < M.length && (V = new $c("onBeforeInput", "beforeinput", null, i, V), F.push({ event: V, listeners: M }), V.data = ce));
      }
      vf(F, t);
    });
  }
  function Ti(e, t, i) {
    return { instance: e, listener: t, currentTarget: i };
  }
  function As(e, t) {
    for (var i = t + "Capture", o = []; e !== null; ) {
      var l = e, c = l.stateNode;
      l.tag === 5 && c !== null && (l = c, c = si(e, i), c != null && o.unshift(Ti(e, c, l)), c = si(e, t), c != null && o.push(Ti(e, c, l))), e = e.return;
    }
    return o;
  }
  function Mr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function wf(e, t, i, o, l) {
    for (var c = t._reactName, p = []; i !== null && i !== o; ) {
      var w = i, k = w.alternate, M = w.stateNode;
      if (k !== null && k === o) break;
      w.tag === 5 && M !== null && (w = M, l ? (k = si(i, c), k != null && p.unshift(Ti(i, k, w))) : l || (k = si(i, c), k != null && p.push(Ti(i, k, w)))), i = i.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Yy = /\r\n?/g, Qy = /\u0000|\uFFFD/g;
  function Sf(e) {
    return (typeof e == "string" ? e : "" + e).replace(Yy, `
`).replace(Qy, "");
  }
  function Ms(e, t, i) {
    if (t = Sf(t), Sf(e) !== t && i) throw Error(s(425));
  }
  function Rs() {
  }
  var Ca = null, Aa = null;
  function Ma(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Ra = typeof setTimeout == "function" ? setTimeout : void 0, Xy = typeof clearTimeout == "function" ? clearTimeout : void 0, kf = typeof Promise == "function" ? Promise : void 0, qy = typeof queueMicrotask == "function" ? queueMicrotask : typeof kf < "u" ? function(e) {
    return kf.resolve(null).then(e).catch(Jy);
  } : Ra;
  function Jy(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ja(e, t) {
    var i = t, o = 0;
    do {
      var l = i.nextSibling;
      if (e.removeChild(i), l && l.nodeType === 8) if (i = l.data, i === "/$") {
        if (o === 0) {
          e.removeChild(l), pi(t);
          return;
        }
        o--;
      } else i !== "$" && i !== "$?" && i !== "$!" || o++;
      i = l;
    } while (i);
    pi(t);
  }
  function Ln(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Pf(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var i = e.data;
        if (i === "$" || i === "$!" || i === "$?") {
          if (t === 0) return e;
          t--;
        } else i === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Rr = Math.random().toString(36).slice(2), on = "__reactFiber$" + Rr, Ei = "__reactProps$" + Rr, pn = "__reactContainer$" + Rr, La = "__reactEvents$" + Rr, Zy = "__reactListeners$" + Rr, e0 = "__reactHandles$" + Rr;
  function Xn(e) {
    var t = e[on];
    if (t) return t;
    for (var i = e.parentNode; i; ) {
      if (t = i[pn] || i[on]) {
        if (i = t.alternate, t.child !== null || i !== null && i.child !== null) for (e = Pf(e); e !== null; ) {
          if (i = e[on]) return i;
          e = Pf(e);
        }
        return t;
      }
      e = i, i = e.parentNode;
    }
    return null;
  }
  function Ci(e) {
    return e = e[on] || e[pn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function jr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function js(e) {
    return e[Ei] || null;
  }
  var Da = [], Lr = -1;
  function Dn(e) {
    return { current: e };
  }
  function Be(e) {
    0 > Lr || (e.current = Da[Lr], Da[Lr] = null, Lr--);
  }
  function ze(e, t) {
    Lr++, Da[Lr] = e.current, e.current = t;
  }
  var Nn = {}, ct = Dn(Nn), wt = Dn(!1), qn = Nn;
  function Dr(e, t) {
    var i = e.type.contextTypes;
    if (!i) return Nn;
    var o = e.stateNode;
    if (o && o.__reactInternalMemoizedUnmaskedChildContext === t) return o.__reactInternalMemoizedMaskedChildContext;
    var l = {}, c;
    for (c in i) l[c] = t[c];
    return o && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function St(e) {
    return e = e.childContextTypes, e != null;
  }
  function Ls() {
    Be(wt), Be(ct);
  }
  function Tf(e, t, i) {
    if (ct.current !== Nn) throw Error(s(168));
    ze(ct, t), ze(wt, i);
  }
  function Ef(e, t, i) {
    var o = e.stateNode;
    if (t = t.childContextTypes, typeof o.getChildContext != "function") return i;
    o = o.getChildContext();
    for (var l in o) if (!(l in t)) throw Error(s(108, Ee(e) || "Unknown", l));
    return H({}, i, o);
  }
  function Ds(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Nn, qn = ct.current, ze(ct, e), ze(wt, wt.current), !0;
  }
  function Cf(e, t, i) {
    var o = e.stateNode;
    if (!o) throw Error(s(169));
    i ? (e = Ef(e, t, qn), o.__reactInternalMemoizedMergedChildContext = e, Be(wt), Be(ct), ze(ct, e)) : Be(wt), ze(wt, i);
  }
  var mn = null, Ns = !1, Na = !1;
  function Af(e) {
    mn === null ? mn = [e] : mn.push(e);
  }
  function t0(e) {
    Ns = !0, Af(e);
  }
  function Vn() {
    if (!Na && mn !== null) {
      Na = !0;
      var e = 0, t = De;
      try {
        var i = mn;
        for (De = 1; e < i.length; e++) {
          var o = i[e];
          do
            o = o(!0);
          while (o !== null);
        }
        mn = null, Ns = !1;
      } catch (l) {
        throw mn !== null && (mn = mn.slice(e + 1)), Mc(ta, Vn), l;
      } finally {
        De = t, Na = !1;
      }
    }
    return null;
  }
  var Nr = [], Vr = 0, Vs = null, Is = 0, _t = [], Ft = 0, Jn = null, gn = 1, yn = "";
  function Zn(e, t) {
    Nr[Vr++] = Is, Nr[Vr++] = Vs, Vs = e, Is = t;
  }
  function Mf(e, t, i) {
    _t[Ft++] = gn, _t[Ft++] = yn, _t[Ft++] = Jn, Jn = e;
    var o = gn;
    e = yn;
    var l = 32 - $t(o) - 1;
    o &= ~(1 << l), i += 1;
    var c = 32 - $t(t) + l;
    if (30 < c) {
      var p = l - l % 5;
      c = (o & (1 << p) - 1).toString(32), o >>= p, l -= p, gn = 1 << 32 - $t(t) + l | i << l | o, yn = c + e;
    } else gn = 1 << c | i << l | o, yn = e;
  }
  function Va(e) {
    e.return !== null && (Zn(e, 1), Mf(e, 1, 0));
  }
  function Ia(e) {
    for (; e === Vs; ) Vs = Nr[--Vr], Nr[Vr] = null, Is = Nr[--Vr], Nr[Vr] = null;
    for (; e === Jn; ) Jn = _t[--Ft], _t[Ft] = null, yn = _t[--Ft], _t[Ft] = null, gn = _t[--Ft], _t[Ft] = null;
  }
  var Mt = null, Rt = null, Ue = !1, Gt = null;
  function Rf(e, t) {
    var i = Ut(5, null, null, 0);
    i.elementType = "DELETED", i.stateNode = t, i.return = e, t = e.deletions, t === null ? (e.deletions = [i], e.flags |= 16) : t.push(i);
  }
  function jf(e, t) {
    switch (e.tag) {
      case 5:
        var i = e.type;
        return t = t.nodeType !== 1 || i.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Mt = e, Rt = Ln(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Mt = e, Rt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (i = Jn !== null ? { id: gn, overflow: yn } : null, e.memoizedState = { dehydrated: t, treeContext: i, retryLane: 1073741824 }, i = Ut(18, null, null, 0), i.stateNode = t, i.return = e, e.child = i, Mt = e, Rt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function _a(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Fa(e) {
    if (Ue) {
      var t = Rt;
      if (t) {
        var i = t;
        if (!jf(e, t)) {
          if (_a(e)) throw Error(s(418));
          t = Ln(i.nextSibling);
          var o = Mt;
          t && jf(e, t) ? Rf(o, i) : (e.flags = e.flags & -4097 | 2, Ue = !1, Mt = e);
        }
      } else {
        if (_a(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, Ue = !1, Mt = e;
      }
    }
  }
  function Lf(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Mt = e;
  }
  function _s(e) {
    if (e !== Mt) return !1;
    if (!Ue) return Lf(e), Ue = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ma(e.type, e.memoizedProps)), t && (t = Rt)) {
      if (_a(e)) throw Df(), Error(s(418));
      for (; t; ) Rf(e, t), t = Ln(t.nextSibling);
    }
    if (Lf(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var i = e.data;
            if (i === "/$") {
              if (t === 0) {
                Rt = Ln(e.nextSibling);
                break e;
              }
              t--;
            } else i !== "$" && i !== "$!" && i !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Rt = null;
      }
    } else Rt = Mt ? Ln(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Df() {
    for (var e = Rt; e; ) e = Ln(e.nextSibling);
  }
  function Ir() {
    Rt = Mt = null, Ue = !1;
  }
  function za(e) {
    Gt === null ? Gt = [e] : Gt.push(e);
  }
  var n0 = z.ReactCurrentBatchConfig;
  function Ai(e, t, i) {
    if (e = i.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (i._owner) {
        if (i = i._owner, i) {
          if (i.tag !== 1) throw Error(s(309));
          var o = i.stateNode;
        }
        if (!o) throw Error(s(147, e));
        var l = o, c = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === c ? t.ref : (t = function(p) {
          var w = l.refs;
          p === null ? delete w[c] : w[c] = p;
        }, t._stringRef = c, t);
      }
      if (typeof e != "string") throw Error(s(284));
      if (!i._owner) throw Error(s(290, e));
    }
    return e;
  }
  function Fs(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Nf(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Vf(e) {
    function t(E, P) {
      if (e) {
        var C = E.deletions;
        C === null ? (E.deletions = [P], E.flags |= 16) : C.push(P);
      }
    }
    function i(E, P) {
      if (!e) return null;
      for (; P !== null; ) t(E, P), P = P.sibling;
      return null;
    }
    function o(E, P) {
      for (E = /* @__PURE__ */ new Map(); P !== null; ) P.key !== null ? E.set(P.key, P) : E.set(P.index, P), P = P.sibling;
      return E;
    }
    function l(E, P) {
      return E = Hn(E, P), E.index = 0, E.sibling = null, E;
    }
    function c(E, P, C) {
      return E.index = C, e ? (C = E.alternate, C !== null ? (C = C.index, C < P ? (E.flags |= 2, P) : C) : (E.flags |= 2, P)) : (E.flags |= 1048576, P);
    }
    function p(E) {
      return e && E.alternate === null && (E.flags |= 2), E;
    }
    function w(E, P, C, B) {
      return P === null || P.tag !== 6 ? (P = Rl(C, E.mode, B), P.return = E, P) : (P = l(P, C), P.return = E, P);
    }
    function k(E, P, C, B) {
      var re = C.type;
      return re === Q ? V(E, P, C.props.children, B, C.key) : P !== null && (P.elementType === re || typeof re == "object" && re !== null && re.$$typeof === Te && Nf(re) === P.type) ? (B = l(P, C.props), B.ref = Ai(E, P, C), B.return = E, B) : (B = ao(C.type, C.key, C.props, null, E.mode, B), B.ref = Ai(E, P, C), B.return = E, B);
    }
    function M(E, P, C, B) {
      return P === null || P.tag !== 4 || P.stateNode.containerInfo !== C.containerInfo || P.stateNode.implementation !== C.implementation ? (P = jl(C, E.mode, B), P.return = E, P) : (P = l(P, C.children || []), P.return = E, P);
    }
    function V(E, P, C, B, re) {
      return P === null || P.tag !== 7 ? (P = ar(C, E.mode, B, re), P.return = E, P) : (P = l(P, C), P.return = E, P);
    }
    function F(E, P, C) {
      if (typeof P == "string" && P !== "" || typeof P == "number") return P = Rl("" + P, E.mode, C), P.return = E, P;
      if (typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case X:
            return C = ao(P.type, P.key, P.props, null, E.mode, C), C.ref = Ai(E, null, P), C.return = E, C;
          case fe:
            return P = jl(P, E.mode, C), P.return = E, P;
          case Te:
            var B = P._init;
            return F(E, B(P._payload), C);
        }
        if (Nt(P) || G(P)) return P = ar(P, E.mode, C, null), P.return = E, P;
        Fs(E, P);
      }
      return null;
    }
    function N(E, P, C, B) {
      var re = P !== null ? P.key : null;
      if (typeof C == "string" && C !== "" || typeof C == "number") return re !== null ? null : w(E, P, "" + C, B);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case X:
            return C.key === re ? k(E, P, C, B) : null;
          case fe:
            return C.key === re ? M(E, P, C, B) : null;
          case Te:
            return re = C._init, N(
              E,
              P,
              re(C._payload),
              B
            );
        }
        if (Nt(C) || G(C)) return re !== null ? null : V(E, P, C, B, null);
        Fs(E, C);
      }
      return null;
    }
    function Y(E, P, C, B, re) {
      if (typeof B == "string" && B !== "" || typeof B == "number") return E = E.get(C) || null, w(P, E, "" + B, re);
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case X:
            return E = E.get(B.key === null ? C : B.key) || null, k(P, E, B, re);
          case fe:
            return E = E.get(B.key === null ? C : B.key) || null, M(P, E, B, re);
          case Te:
            var ue = B._init;
            return Y(E, P, C, ue(B._payload), re);
        }
        if (Nt(B) || G(B)) return E = E.get(C) || null, V(P, E, B, re, null);
        Fs(P, B);
      }
      return null;
    }
    function J(E, P, C, B) {
      for (var re = null, ue = null, ce = P, he = P = 0, rt = null; ce !== null && he < C.length; he++) {
        ce.index > he ? (rt = ce, ce = null) : rt = ce.sibling;
        var Me = N(E, ce, C[he], B);
        if (Me === null) {
          ce === null && (ce = rt);
          break;
        }
        e && ce && Me.alternate === null && t(E, ce), P = c(Me, P, he), ue === null ? re = Me : ue.sibling = Me, ue = Me, ce = rt;
      }
      if (he === C.length) return i(E, ce), Ue && Zn(E, he), re;
      if (ce === null) {
        for (; he < C.length; he++) ce = F(E, C[he], B), ce !== null && (P = c(ce, P, he), ue === null ? re = ce : ue.sibling = ce, ue = ce);
        return Ue && Zn(E, he), re;
      }
      for (ce = o(E, ce); he < C.length; he++) rt = Y(ce, E, he, C[he], B), rt !== null && (e && rt.alternate !== null && ce.delete(rt.key === null ? he : rt.key), P = c(rt, P, he), ue === null ? re = rt : ue.sibling = rt, ue = rt);
      return e && ce.forEach(function(Wn) {
        return t(E, Wn);
      }), Ue && Zn(E, he), re;
    }
    function ne(E, P, C, B) {
      var re = G(C);
      if (typeof re != "function") throw Error(s(150));
      if (C = re.call(C), C == null) throw Error(s(151));
      for (var ue = re = null, ce = P, he = P = 0, rt = null, Me = C.next(); ce !== null && !Me.done; he++, Me = C.next()) {
        ce.index > he ? (rt = ce, ce = null) : rt = ce.sibling;
        var Wn = N(E, ce, Me.value, B);
        if (Wn === null) {
          ce === null && (ce = rt);
          break;
        }
        e && ce && Wn.alternate === null && t(E, ce), P = c(Wn, P, he), ue === null ? re = Wn : ue.sibling = Wn, ue = Wn, ce = rt;
      }
      if (Me.done) return i(
        E,
        ce
      ), Ue && Zn(E, he), re;
      if (ce === null) {
        for (; !Me.done; he++, Me = C.next()) Me = F(E, Me.value, B), Me !== null && (P = c(Me, P, he), ue === null ? re = Me : ue.sibling = Me, ue = Me);
        return Ue && Zn(E, he), re;
      }
      for (ce = o(E, ce); !Me.done; he++, Me = C.next()) Me = Y(ce, E, he, Me.value, B), Me !== null && (e && Me.alternate !== null && ce.delete(Me.key === null ? he : Me.key), P = c(Me, P, he), ue === null ? re = Me : ue.sibling = Me, ue = Me);
      return e && ce.forEach(function(I0) {
        return t(E, I0);
      }), Ue && Zn(E, he), re;
    }
    function Ge(E, P, C, B) {
      if (typeof C == "object" && C !== null && C.type === Q && C.key === null && (C = C.props.children), typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case X:
            e: {
              for (var re = C.key, ue = P; ue !== null; ) {
                if (ue.key === re) {
                  if (re = C.type, re === Q) {
                    if (ue.tag === 7) {
                      i(E, ue.sibling), P = l(ue, C.props.children), P.return = E, E = P;
                      break e;
                    }
                  } else if (ue.elementType === re || typeof re == "object" && re !== null && re.$$typeof === Te && Nf(re) === ue.type) {
                    i(E, ue.sibling), P = l(ue, C.props), P.ref = Ai(E, ue, C), P.return = E, E = P;
                    break e;
                  }
                  i(E, ue);
                  break;
                } else t(E, ue);
                ue = ue.sibling;
              }
              C.type === Q ? (P = ar(C.props.children, E.mode, B, C.key), P.return = E, E = P) : (B = ao(C.type, C.key, C.props, null, E.mode, B), B.ref = Ai(E, P, C), B.return = E, E = B);
            }
            return p(E);
          case fe:
            e: {
              for (ue = C.key; P !== null; ) {
                if (P.key === ue) if (P.tag === 4 && P.stateNode.containerInfo === C.containerInfo && P.stateNode.implementation === C.implementation) {
                  i(E, P.sibling), P = l(P, C.children || []), P.return = E, E = P;
                  break e;
                } else {
                  i(E, P);
                  break;
                }
                else t(E, P);
                P = P.sibling;
              }
              P = jl(C, E.mode, B), P.return = E, E = P;
            }
            return p(E);
          case Te:
            return ue = C._init, Ge(E, P, ue(C._payload), B);
        }
        if (Nt(C)) return J(E, P, C, B);
        if (G(C)) return ne(E, P, C, B);
        Fs(E, C);
      }
      return typeof C == "string" && C !== "" || typeof C == "number" ? (C = "" + C, P !== null && P.tag === 6 ? (i(E, P.sibling), P = l(P, C), P.return = E, E = P) : (i(E, P), P = Rl(C, E.mode, B), P.return = E, E = P), p(E)) : i(E, P);
    }
    return Ge;
  }
  var _r = Vf(!0), If = Vf(!1), zs = Dn(null), Os = null, Fr = null, Oa = null;
  function Ba() {
    Oa = Fr = Os = null;
  }
  function Ua(e) {
    var t = zs.current;
    Be(zs), e._currentValue = t;
  }
  function Ha(e, t, i) {
    for (; e !== null; ) {
      var o = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, o !== null && (o.childLanes |= t)) : o !== null && (o.childLanes & t) !== t && (o.childLanes |= t), e === i) break;
      e = e.return;
    }
  }
  function zr(e, t) {
    Os = e, Oa = Fr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (kt = !0), e.firstContext = null);
  }
  function zt(e) {
    var t = e._currentValue;
    if (Oa !== e) if (e = { context: e, memoizedValue: t, next: null }, Fr === null) {
      if (Os === null) throw Error(s(308));
      Fr = e, Os.dependencies = { lanes: 0, firstContext: e };
    } else Fr = Fr.next = e;
    return t;
  }
  var er = null;
  function Wa(e) {
    er === null ? er = [e] : er.push(e);
  }
  function _f(e, t, i, o) {
    var l = t.interleaved;
    return l === null ? (i.next = i, Wa(t)) : (i.next = l.next, l.next = i), t.interleaved = i, vn(e, o);
  }
  function vn(e, t) {
    e.lanes |= t;
    var i = e.alternate;
    for (i !== null && (i.lanes |= t), i = e, e = e.return; e !== null; ) e.childLanes |= t, i = e.alternate, i !== null && (i.childLanes |= t), i = e, e = e.return;
    return i.tag === 3 ? i.stateNode : null;
  }
  var In = !1;
  function ba(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Ff(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function xn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function _n(e, t, i) {
    var o = e.updateQueue;
    if (o === null) return null;
    if (o = o.shared, (Ce & 2) !== 0) {
      var l = o.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), o.pending = t, vn(e, i);
    }
    return l = o.interleaved, l === null ? (t.next = t, Wa(o)) : (t.next = l.next, l.next = t), o.interleaved = t, vn(e, i);
  }
  function Bs(e, t, i) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (i & 4194240) !== 0)) {
      var o = t.lanes;
      o &= e.pendingLanes, i |= o, t.lanes = i, ia(e, i);
    }
  }
  function zf(e, t) {
    var i = e.updateQueue, o = e.alternate;
    if (o !== null && (o = o.updateQueue, i === o)) {
      var l = null, c = null;
      if (i = i.firstBaseUpdate, i !== null) {
        do {
          var p = { eventTime: i.eventTime, lane: i.lane, tag: i.tag, payload: i.payload, callback: i.callback, next: null };
          c === null ? l = c = p : c = c.next = p, i = i.next;
        } while (i !== null);
        c === null ? l = c = t : c = c.next = t;
      } else l = c = t;
      i = { baseState: o.baseState, firstBaseUpdate: l, lastBaseUpdate: c, shared: o.shared, effects: o.effects }, e.updateQueue = i;
      return;
    }
    e = i.lastBaseUpdate, e === null ? i.firstBaseUpdate = t : e.next = t, i.lastBaseUpdate = t;
  }
  function Us(e, t, i, o) {
    var l = e.updateQueue;
    In = !1;
    var c = l.firstBaseUpdate, p = l.lastBaseUpdate, w = l.shared.pending;
    if (w !== null) {
      l.shared.pending = null;
      var k = w, M = k.next;
      k.next = null, p === null ? c = M : p.next = M, p = k;
      var V = e.alternate;
      V !== null && (V = V.updateQueue, w = V.lastBaseUpdate, w !== p && (w === null ? V.firstBaseUpdate = M : w.next = M, V.lastBaseUpdate = k));
    }
    if (c !== null) {
      var F = l.baseState;
      p = 0, V = M = k = null, w = c;
      do {
        var N = w.lane, Y = w.eventTime;
        if ((o & N) === N) {
          V !== null && (V = V.next = {
            eventTime: Y,
            lane: 0,
            tag: w.tag,
            payload: w.payload,
            callback: w.callback,
            next: null
          });
          e: {
            var J = e, ne = w;
            switch (N = t, Y = i, ne.tag) {
              case 1:
                if (J = ne.payload, typeof J == "function") {
                  F = J.call(Y, F, N);
                  break e;
                }
                F = J;
                break e;
              case 3:
                J.flags = J.flags & -65537 | 128;
              case 0:
                if (J = ne.payload, N = typeof J == "function" ? J.call(Y, F, N) : J, N == null) break e;
                F = H({}, F, N);
                break e;
              case 2:
                In = !0;
            }
          }
          w.callback !== null && w.lane !== 0 && (e.flags |= 64, N = l.effects, N === null ? l.effects = [w] : N.push(w));
        } else Y = { eventTime: Y, lane: N, tag: w.tag, payload: w.payload, callback: w.callback, next: null }, V === null ? (M = V = Y, k = F) : V = V.next = Y, p |= N;
        if (w = w.next, w === null) {
          if (w = l.shared.pending, w === null) break;
          N = w, w = N.next, N.next = null, l.lastBaseUpdate = N, l.shared.pending = null;
        }
      } while (!0);
      if (V === null && (k = F), l.baseState = k, l.firstBaseUpdate = M, l.lastBaseUpdate = V, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          p |= l.lane, l = l.next;
        while (l !== t);
      } else c === null && (l.shared.lanes = 0);
      rr |= p, e.lanes = p, e.memoizedState = F;
    }
  }
  function Of(e, t, i) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var o = e[t], l = o.callback;
      if (l !== null) {
        if (o.callback = null, o = i, typeof l != "function") throw Error(s(191, l));
        l.call(o);
      }
    }
  }
  var Mi = {}, an = Dn(Mi), Ri = Dn(Mi), ji = Dn(Mi);
  function tr(e) {
    if (e === Mi) throw Error(s(174));
    return e;
  }
  function $a(e, t) {
    switch (ze(ji, t), ze(Ri, e), ze(an, Mi), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : xr(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = xr(t, e);
    }
    Be(an), ze(an, t);
  }
  function Or() {
    Be(an), Be(Ri), Be(ji);
  }
  function Bf(e) {
    tr(ji.current);
    var t = tr(an.current), i = xr(t, e.type);
    t !== i && (ze(Ri, e), ze(an, i));
  }
  function Ka(e) {
    Ri.current === e && (Be(an), Be(Ri));
  }
  var He = Dn(0);
  function Hs(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var i = t.memoizedState;
        if (i !== null && (i = i.dehydrated, i === null || i.data === "$?" || i.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Ga = [];
  function Ya() {
    for (var e = 0; e < Ga.length; e++) Ga[e]._workInProgressVersionPrimary = null;
    Ga.length = 0;
  }
  var Ws = z.ReactCurrentDispatcher, Qa = z.ReactCurrentBatchConfig, nr = 0, We = null, Je = null, tt = null, bs = !1, Li = !1, Di = 0, r0 = 0;
  function ft() {
    throw Error(s(321));
  }
  function Xa(e, t) {
    if (t === null) return !1;
    for (var i = 0; i < t.length && i < e.length; i++) if (!Kt(e[i], t[i])) return !1;
    return !0;
  }
  function qa(e, t, i, o, l, c) {
    if (nr = c, We = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Ws.current = e === null || e.memoizedState === null ? a0 : l0, e = i(o, l), Li) {
      c = 0;
      do {
        if (Li = !1, Di = 0, 25 <= c) throw Error(s(301));
        c += 1, tt = Je = null, t.updateQueue = null, Ws.current = u0, e = i(o, l);
      } while (Li);
    }
    if (Ws.current = Gs, t = Je !== null && Je.next !== null, nr = 0, tt = Je = We = null, bs = !1, t) throw Error(s(300));
    return e;
  }
  function Ja() {
    var e = Di !== 0;
    return Di = 0, e;
  }
  function ln() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return tt === null ? We.memoizedState = tt = e : tt = tt.next = e, tt;
  }
  function Ot() {
    if (Je === null) {
      var e = We.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Je.next;
    var t = tt === null ? We.memoizedState : tt.next;
    if (t !== null) tt = t, Je = e;
    else {
      if (e === null) throw Error(s(310));
      Je = e, e = { memoizedState: Je.memoizedState, baseState: Je.baseState, baseQueue: Je.baseQueue, queue: Je.queue, next: null }, tt === null ? We.memoizedState = tt = e : tt = tt.next = e;
    }
    return tt;
  }
  function Ni(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Za(e) {
    var t = Ot(), i = t.queue;
    if (i === null) throw Error(s(311));
    i.lastRenderedReducer = e;
    var o = Je, l = o.baseQueue, c = i.pending;
    if (c !== null) {
      if (l !== null) {
        var p = l.next;
        l.next = c.next, c.next = p;
      }
      o.baseQueue = l = c, i.pending = null;
    }
    if (l !== null) {
      c = l.next, o = o.baseState;
      var w = p = null, k = null, M = c;
      do {
        var V = M.lane;
        if ((nr & V) === V) k !== null && (k = k.next = { lane: 0, action: M.action, hasEagerState: M.hasEagerState, eagerState: M.eagerState, next: null }), o = M.hasEagerState ? M.eagerState : e(o, M.action);
        else {
          var F = {
            lane: V,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          };
          k === null ? (w = k = F, p = o) : k = k.next = F, We.lanes |= V, rr |= V;
        }
        M = M.next;
      } while (M !== null && M !== c);
      k === null ? p = o : k.next = w, Kt(o, t.memoizedState) || (kt = !0), t.memoizedState = o, t.baseState = p, t.baseQueue = k, i.lastRenderedState = o;
    }
    if (e = i.interleaved, e !== null) {
      l = e;
      do
        c = l.lane, We.lanes |= c, rr |= c, l = l.next;
      while (l !== e);
    } else l === null && (i.lanes = 0);
    return [t.memoizedState, i.dispatch];
  }
  function el(e) {
    var t = Ot(), i = t.queue;
    if (i === null) throw Error(s(311));
    i.lastRenderedReducer = e;
    var o = i.dispatch, l = i.pending, c = t.memoizedState;
    if (l !== null) {
      i.pending = null;
      var p = l = l.next;
      do
        c = e(c, p.action), p = p.next;
      while (p !== l);
      Kt(c, t.memoizedState) || (kt = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), i.lastRenderedState = c;
    }
    return [c, o];
  }
  function Uf() {
  }
  function Hf(e, t) {
    var i = We, o = Ot(), l = t(), c = !Kt(o.memoizedState, l);
    if (c && (o.memoizedState = l, kt = !0), o = o.queue, tl($f.bind(null, i, o, e), [e]), o.getSnapshot !== t || c || tt !== null && tt.memoizedState.tag & 1) {
      if (i.flags |= 2048, Vi(9, bf.bind(null, i, o, l, t), void 0, null), nt === null) throw Error(s(349));
      (nr & 30) !== 0 || Wf(i, t, l);
    }
    return l;
  }
  function Wf(e, t, i) {
    e.flags |= 16384, e = { getSnapshot: t, value: i }, t = We.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, We.updateQueue = t, t.stores = [e]) : (i = t.stores, i === null ? t.stores = [e] : i.push(e));
  }
  function bf(e, t, i, o) {
    t.value = i, t.getSnapshot = o, Kf(t) && Gf(e);
  }
  function $f(e, t, i) {
    return i(function() {
      Kf(t) && Gf(e);
    });
  }
  function Kf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var i = t();
      return !Kt(e, i);
    } catch {
      return !0;
    }
  }
  function Gf(e) {
    var t = vn(e, 1);
    t !== null && qt(t, e, 1, -1);
  }
  function Yf(e) {
    var t = ln();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ni, lastRenderedState: e }, t.queue = e, e = e.dispatch = o0.bind(null, We, e), [t.memoizedState, e];
  }
  function Vi(e, t, i, o) {
    return e = { tag: e, create: t, destroy: i, deps: o, next: null }, t = We.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, We.updateQueue = t, t.lastEffect = e.next = e) : (i = t.lastEffect, i === null ? t.lastEffect = e.next = e : (o = i.next, i.next = e, e.next = o, t.lastEffect = e)), e;
  }
  function Qf() {
    return Ot().memoizedState;
  }
  function $s(e, t, i, o) {
    var l = ln();
    We.flags |= e, l.memoizedState = Vi(1 | t, i, void 0, o === void 0 ? null : o);
  }
  function Ks(e, t, i, o) {
    var l = Ot();
    o = o === void 0 ? null : o;
    var c = void 0;
    if (Je !== null) {
      var p = Je.memoizedState;
      if (c = p.destroy, o !== null && Xa(o, p.deps)) {
        l.memoizedState = Vi(t, i, c, o);
        return;
      }
    }
    We.flags |= e, l.memoizedState = Vi(1 | t, i, c, o);
  }
  function Xf(e, t) {
    return $s(8390656, 8, e, t);
  }
  function tl(e, t) {
    return Ks(2048, 8, e, t);
  }
  function qf(e, t) {
    return Ks(4, 2, e, t);
  }
  function Jf(e, t) {
    return Ks(4, 4, e, t);
  }
  function Zf(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function ed(e, t, i) {
    return i = i != null ? i.concat([e]) : null, Ks(4, 4, Zf.bind(null, t, e), i);
  }
  function nl() {
  }
  function td(e, t) {
    var i = Ot();
    t = t === void 0 ? null : t;
    var o = i.memoizedState;
    return o !== null && t !== null && Xa(t, o[1]) ? o[0] : (i.memoizedState = [e, t], e);
  }
  function nd(e, t) {
    var i = Ot();
    t = t === void 0 ? null : t;
    var o = i.memoizedState;
    return o !== null && t !== null && Xa(t, o[1]) ? o[0] : (e = e(), i.memoizedState = [e, t], e);
  }
  function rd(e, t, i) {
    return (nr & 21) === 0 ? (e.baseState && (e.baseState = !1, kt = !0), e.memoizedState = i) : (Kt(i, t) || (i = Dc(), We.lanes |= i, rr |= i, e.baseState = !0), t);
  }
  function i0(e, t) {
    var i = De;
    De = i !== 0 && 4 > i ? i : 4, e(!0);
    var o = Qa.transition;
    Qa.transition = {};
    try {
      e(!1), t();
    } finally {
      De = i, Qa.transition = o;
    }
  }
  function id() {
    return Ot().memoizedState;
  }
  function s0(e, t, i) {
    var o = Bn(e);
    if (i = { lane: o, action: i, hasEagerState: !1, eagerState: null, next: null }, sd(e)) od(t, i);
    else if (i = _f(e, t, i, o), i !== null) {
      var l = gt();
      qt(i, e, o, l), ad(i, t, o);
    }
  }
  function o0(e, t, i) {
    var o = Bn(e), l = { lane: o, action: i, hasEagerState: !1, eagerState: null, next: null };
    if (sd(e)) od(t, l);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null)) try {
        var p = t.lastRenderedState, w = c(p, i);
        if (l.hasEagerState = !0, l.eagerState = w, Kt(w, p)) {
          var k = t.interleaved;
          k === null ? (l.next = l, Wa(t)) : (l.next = k.next, k.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      i = _f(e, t, l, o), i !== null && (l = gt(), qt(i, e, o, l), ad(i, t, o));
    }
  }
  function sd(e) {
    var t = e.alternate;
    return e === We || t !== null && t === We;
  }
  function od(e, t) {
    Li = bs = !0;
    var i = e.pending;
    i === null ? t.next = t : (t.next = i.next, i.next = t), e.pending = t;
  }
  function ad(e, t, i) {
    if ((i & 4194240) !== 0) {
      var o = t.lanes;
      o &= e.pendingLanes, i |= o, t.lanes = i, ia(e, i);
    }
  }
  var Gs = { readContext: zt, useCallback: ft, useContext: ft, useEffect: ft, useImperativeHandle: ft, useInsertionEffect: ft, useLayoutEffect: ft, useMemo: ft, useReducer: ft, useRef: ft, useState: ft, useDebugValue: ft, useDeferredValue: ft, useTransition: ft, useMutableSource: ft, useSyncExternalStore: ft, useId: ft, unstable_isNewReconciler: !1 }, a0 = { readContext: zt, useCallback: function(e, t) {
    return ln().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: zt, useEffect: Xf, useImperativeHandle: function(e, t, i) {
    return i = i != null ? i.concat([e]) : null, $s(
      4194308,
      4,
      Zf.bind(null, t, e),
      i
    );
  }, useLayoutEffect: function(e, t) {
    return $s(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return $s(4, 2, e, t);
  }, useMemo: function(e, t) {
    var i = ln();
    return t = t === void 0 ? null : t, e = e(), i.memoizedState = [e, t], e;
  }, useReducer: function(e, t, i) {
    var o = ln();
    return t = i !== void 0 ? i(t) : t, o.memoizedState = o.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, o.queue = e, e = e.dispatch = s0.bind(null, We, e), [o.memoizedState, e];
  }, useRef: function(e) {
    var t = ln();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Yf, useDebugValue: nl, useDeferredValue: function(e) {
    return ln().memoizedState = e;
  }, useTransition: function() {
    var e = Yf(!1), t = e[0];
    return e = i0.bind(null, e[1]), ln().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, i) {
    var o = We, l = ln();
    if (Ue) {
      if (i === void 0) throw Error(s(407));
      i = i();
    } else {
      if (i = t(), nt === null) throw Error(s(349));
      (nr & 30) !== 0 || Wf(o, t, i);
    }
    l.memoizedState = i;
    var c = { value: i, getSnapshot: t };
    return l.queue = c, Xf($f.bind(
      null,
      o,
      c,
      e
    ), [e]), o.flags |= 2048, Vi(9, bf.bind(null, o, c, i, t), void 0, null), i;
  }, useId: function() {
    var e = ln(), t = nt.identifierPrefix;
    if (Ue) {
      var i = yn, o = gn;
      i = (o & ~(1 << 32 - $t(o) - 1)).toString(32) + i, t = ":" + t + "R" + i, i = Di++, 0 < i && (t += "H" + i.toString(32)), t += ":";
    } else i = r0++, t = ":" + t + "r" + i.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, l0 = {
    readContext: zt,
    useCallback: td,
    useContext: zt,
    useEffect: tl,
    useImperativeHandle: ed,
    useInsertionEffect: qf,
    useLayoutEffect: Jf,
    useMemo: nd,
    useReducer: Za,
    useRef: Qf,
    useState: function() {
      return Za(Ni);
    },
    useDebugValue: nl,
    useDeferredValue: function(e) {
      var t = Ot();
      return rd(t, Je.memoizedState, e);
    },
    useTransition: function() {
      var e = Za(Ni)[0], t = Ot().memoizedState;
      return [e, t];
    },
    useMutableSource: Uf,
    useSyncExternalStore: Hf,
    useId: id,
    unstable_isNewReconciler: !1
  }, u0 = { readContext: zt, useCallback: td, useContext: zt, useEffect: tl, useImperativeHandle: ed, useInsertionEffect: qf, useLayoutEffect: Jf, useMemo: nd, useReducer: el, useRef: Qf, useState: function() {
    return el(Ni);
  }, useDebugValue: nl, useDeferredValue: function(e) {
    var t = Ot();
    return Je === null ? t.memoizedState = e : rd(t, Je.memoizedState, e);
  }, useTransition: function() {
    var e = el(Ni)[0], t = Ot().memoizedState;
    return [e, t];
  }, useMutableSource: Uf, useSyncExternalStore: Hf, useId: id, unstable_isNewReconciler: !1 };
  function Yt(e, t) {
    if (e && e.defaultProps) {
      t = H({}, t), e = e.defaultProps;
      for (var i in e) t[i] === void 0 && (t[i] = e[i]);
      return t;
    }
    return t;
  }
  function rl(e, t, i, o) {
    t = e.memoizedState, i = i(o, t), i = i == null ? t : H({}, t, i), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
  }
  var Ys = { isMounted: function(e) {
    return (e = e._reactInternals) ? Qn(e) === e : !1;
  }, enqueueSetState: function(e, t, i) {
    e = e._reactInternals;
    var o = gt(), l = Bn(e), c = xn(o, l);
    c.payload = t, i != null && (c.callback = i), t = _n(e, c, l), t !== null && (qt(t, e, l, o), Bs(t, e, l));
  }, enqueueReplaceState: function(e, t, i) {
    e = e._reactInternals;
    var o = gt(), l = Bn(e), c = xn(o, l);
    c.tag = 1, c.payload = t, i != null && (c.callback = i), t = _n(e, c, l), t !== null && (qt(t, e, l, o), Bs(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var i = gt(), o = Bn(e), l = xn(i, o);
    l.tag = 2, t != null && (l.callback = t), t = _n(e, l, o), t !== null && (qt(t, e, o, i), Bs(t, e, o));
  } };
  function ld(e, t, i, o, l, c, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(o, c, p) : t.prototype && t.prototype.isPureReactComponent ? !wi(i, o) || !wi(l, c) : !0;
  }
  function ud(e, t, i) {
    var o = !1, l = Nn, c = t.contextType;
    return typeof c == "object" && c !== null ? c = zt(c) : (l = St(t) ? qn : ct.current, o = t.contextTypes, c = (o = o != null) ? Dr(e, l) : Nn), t = new t(i, c), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ys, e.stateNode = t, t._reactInternals = e, o && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = c), t;
  }
  function cd(e, t, i, o) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(i, o), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(i, o), t.state !== e && Ys.enqueueReplaceState(t, t.state, null);
  }
  function il(e, t, i, o) {
    var l = e.stateNode;
    l.props = i, l.state = e.memoizedState, l.refs = {}, ba(e);
    var c = t.contextType;
    typeof c == "object" && c !== null ? l.context = zt(c) : (c = St(t) ? qn : ct.current, l.context = Dr(e, c)), l.state = e.memoizedState, c = t.getDerivedStateFromProps, typeof c == "function" && (rl(e, t, c, i), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Ys.enqueueReplaceState(l, l.state, null), Us(e, i, l, o), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Br(e, t) {
    try {
      var i = "", o = t;
      do
        i += ge(o), o = o.return;
      while (o);
      var l = i;
    } catch (c) {
      l = `
Error generating stack: ` + c.message + `
` + c.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function sl(e, t, i) {
    return { value: e, source: null, stack: i ?? null, digest: t ?? null };
  }
  function ol(e, t) {
    try {
      console.error(t.value);
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  var c0 = typeof WeakMap == "function" ? WeakMap : Map;
  function fd(e, t, i) {
    i = xn(-1, i), i.tag = 3, i.payload = { element: null };
    var o = t.value;
    return i.callback = function() {
      to || (to = !0, Sl = o), ol(e, t);
    }, i;
  }
  function dd(e, t, i) {
    i = xn(-1, i), i.tag = 3;
    var o = e.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var l = t.value;
      i.payload = function() {
        return o(l);
      }, i.callback = function() {
        ol(e, t);
      };
    }
    var c = e.stateNode;
    return c !== null && typeof c.componentDidCatch == "function" && (i.callback = function() {
      ol(e, t), typeof o != "function" && (zn === null ? zn = /* @__PURE__ */ new Set([this]) : zn.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), i;
  }
  function hd(e, t, i) {
    var o = e.pingCache;
    if (o === null) {
      o = e.pingCache = new c0();
      var l = /* @__PURE__ */ new Set();
      o.set(t, l);
    } else l = o.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), o.set(t, l));
    l.has(i) || (l.add(i), e = T0.bind(null, e, t, i), t.then(e, e));
  }
  function pd(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function md(e, t, i, o, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, i.flags |= 131072, i.flags &= -52805, i.tag === 1 && (i.alternate === null ? i.tag = 17 : (t = xn(-1, 1), t.tag = 2, _n(i, t, 1))), i.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var f0 = z.ReactCurrentOwner, kt = !1;
  function mt(e, t, i, o) {
    t.child = e === null ? If(t, null, i, o) : _r(t, e.child, i, o);
  }
  function gd(e, t, i, o, l) {
    i = i.render;
    var c = t.ref;
    return zr(t, l), o = qa(e, t, i, o, c, l), i = Ja(), e !== null && !kt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, wn(e, t, l)) : (Ue && i && Va(t), t.flags |= 1, mt(e, t, o, l), t.child);
  }
  function yd(e, t, i, o, l) {
    if (e === null) {
      var c = i.type;
      return typeof c == "function" && !Ml(c) && c.defaultProps === void 0 && i.compare === null && i.defaultProps === void 0 ? (t.tag = 15, t.type = c, vd(e, t, c, o, l)) : (e = ao(i.type, null, o, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, (e.lanes & l) === 0) {
      var p = c.memoizedProps;
      if (i = i.compare, i = i !== null ? i : wi, i(p, o) && e.ref === t.ref) return wn(e, t, l);
    }
    return t.flags |= 1, e = Hn(c, o), e.ref = t.ref, e.return = t, t.child = e;
  }
  function vd(e, t, i, o, l) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (wi(c, o) && e.ref === t.ref) if (kt = !1, t.pendingProps = o = c, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (kt = !0);
      else return t.lanes = e.lanes, wn(e, t, l);
    }
    return al(e, t, i, o, l);
  }
  function xd(e, t, i) {
    var o = t.pendingProps, l = o.children, c = e !== null ? e.memoizedState : null;
    if (o.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ze(Hr, jt), jt |= i;
    else {
      if ((i & 1073741824) === 0) return e = c !== null ? c.baseLanes | i : i, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ze(Hr, jt), jt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, o = c !== null ? c.baseLanes : i, ze(Hr, jt), jt |= o;
    }
    else c !== null ? (o = c.baseLanes | i, t.memoizedState = null) : o = i, ze(Hr, jt), jt |= o;
    return mt(e, t, l, i), t.child;
  }
  function wd(e, t) {
    var i = t.ref;
    (e === null && i !== null || e !== null && e.ref !== i) && (t.flags |= 512, t.flags |= 2097152);
  }
  function al(e, t, i, o, l) {
    var c = St(i) ? qn : ct.current;
    return c = Dr(t, c), zr(t, l), i = qa(e, t, i, o, c, l), o = Ja(), e !== null && !kt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, wn(e, t, l)) : (Ue && o && Va(t), t.flags |= 1, mt(e, t, i, l), t.child);
  }
  function Sd(e, t, i, o, l) {
    if (St(i)) {
      var c = !0;
      Ds(t);
    } else c = !1;
    if (zr(t, l), t.stateNode === null) Xs(e, t), ud(t, i, o), il(t, i, o, l), o = !0;
    else if (e === null) {
      var p = t.stateNode, w = t.memoizedProps;
      p.props = w;
      var k = p.context, M = i.contextType;
      typeof M == "object" && M !== null ? M = zt(M) : (M = St(i) ? qn : ct.current, M = Dr(t, M));
      var V = i.getDerivedStateFromProps, F = typeof V == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      F || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (w !== o || k !== M) && cd(t, p, o, M), In = !1;
      var N = t.memoizedState;
      p.state = N, Us(t, o, p, l), k = t.memoizedState, w !== o || N !== k || wt.current || In ? (typeof V == "function" && (rl(t, i, V, o), k = t.memoizedState), (w = In || ld(t, i, w, o, N, k, M)) ? (F || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = o, t.memoizedState = k), p.props = o, p.state = k, p.context = M, o = w) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), o = !1);
    } else {
      p = t.stateNode, Ff(e, t), w = t.memoizedProps, M = t.type === t.elementType ? w : Yt(t.type, w), p.props = M, F = t.pendingProps, N = p.context, k = i.contextType, typeof k == "object" && k !== null ? k = zt(k) : (k = St(i) ? qn : ct.current, k = Dr(t, k));
      var Y = i.getDerivedStateFromProps;
      (V = typeof Y == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (w !== F || N !== k) && cd(t, p, o, k), In = !1, N = t.memoizedState, p.state = N, Us(t, o, p, l);
      var J = t.memoizedState;
      w !== F || N !== J || wt.current || In ? (typeof Y == "function" && (rl(t, i, Y, o), J = t.memoizedState), (M = In || ld(t, i, M, o, N, J, k) || !1) ? (V || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(o, J, k), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(o, J, k)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || w === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || w === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = o, t.memoizedState = J), p.props = o, p.state = J, p.context = k, o = M) : (typeof p.componentDidUpdate != "function" || w === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || w === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), o = !1);
    }
    return ll(e, t, i, o, c, l);
  }
  function ll(e, t, i, o, l, c) {
    wd(e, t);
    var p = (t.flags & 128) !== 0;
    if (!o && !p) return l && Cf(t, i, !1), wn(e, t, c);
    o = t.stateNode, f0.current = t;
    var w = p && typeof i.getDerivedStateFromError != "function" ? null : o.render();
    return t.flags |= 1, e !== null && p ? (t.child = _r(t, e.child, null, c), t.child = _r(t, null, w, c)) : mt(e, t, w, c), t.memoizedState = o.state, l && Cf(t, i, !0), t.child;
  }
  function kd(e) {
    var t = e.stateNode;
    t.pendingContext ? Tf(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Tf(e, t.context, !1), $a(e, t.containerInfo);
  }
  function Pd(e, t, i, o, l) {
    return Ir(), za(l), t.flags |= 256, mt(e, t, i, o), t.child;
  }
  var ul = { dehydrated: null, treeContext: null, retryLane: 0 };
  function cl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Td(e, t, i) {
    var o = t.pendingProps, l = He.current, c = !1, p = (t.flags & 128) !== 0, w;
    if ((w = p) || (w = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), w ? (c = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ze(He, l & 1), e === null)
      return Fa(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = o.children, e = o.fallback, c ? (o = t.mode, c = t.child, p = { mode: "hidden", children: p }, (o & 1) === 0 && c !== null ? (c.childLanes = 0, c.pendingProps = p) : c = lo(p, o, 0, null), e = ar(e, o, i, null), c.return = t, e.return = t, c.sibling = e, t.child = c, t.child.memoizedState = cl(i), t.memoizedState = ul, e) : fl(t, p));
    if (l = e.memoizedState, l !== null && (w = l.dehydrated, w !== null)) return d0(e, t, p, o, w, l, i);
    if (c) {
      c = o.fallback, p = t.mode, l = e.child, w = l.sibling;
      var k = { mode: "hidden", children: o.children };
      return (p & 1) === 0 && t.child !== l ? (o = t.child, o.childLanes = 0, o.pendingProps = k, t.deletions = null) : (o = Hn(l, k), o.subtreeFlags = l.subtreeFlags & 14680064), w !== null ? c = Hn(w, c) : (c = ar(c, p, i, null), c.flags |= 2), c.return = t, o.return = t, o.sibling = c, t.child = o, o = c, c = t.child, p = e.child.memoizedState, p = p === null ? cl(i) : { baseLanes: p.baseLanes | i, cachePool: null, transitions: p.transitions }, c.memoizedState = p, c.childLanes = e.childLanes & ~i, t.memoizedState = ul, o;
    }
    return c = e.child, e = c.sibling, o = Hn(c, { mode: "visible", children: o.children }), (t.mode & 1) === 0 && (o.lanes = i), o.return = t, o.sibling = null, e !== null && (i = t.deletions, i === null ? (t.deletions = [e], t.flags |= 16) : i.push(e)), t.child = o, t.memoizedState = null, o;
  }
  function fl(e, t) {
    return t = lo({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Qs(e, t, i, o) {
    return o !== null && za(o), _r(t, e.child, null, i), e = fl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function d0(e, t, i, o, l, c, p) {
    if (i)
      return t.flags & 256 ? (t.flags &= -257, o = sl(Error(s(422))), Qs(e, t, p, o)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (c = o.fallback, l = t.mode, o = lo({ mode: "visible", children: o.children }, l, 0, null), c = ar(c, l, p, null), c.flags |= 2, o.return = t, c.return = t, o.sibling = c, t.child = o, (t.mode & 1) !== 0 && _r(t, e.child, null, p), t.child.memoizedState = cl(p), t.memoizedState = ul, c);
    if ((t.mode & 1) === 0) return Qs(e, t, p, null);
    if (l.data === "$!") {
      if (o = l.nextSibling && l.nextSibling.dataset, o) var w = o.dgst;
      return o = w, c = Error(s(419)), o = sl(c, o, void 0), Qs(e, t, p, o);
    }
    if (w = (p & e.childLanes) !== 0, kt || w) {
      if (o = nt, o !== null) {
        switch (p & -p) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        l = (l & (o.suspendedLanes | p)) !== 0 ? 0 : l, l !== 0 && l !== c.retryLane && (c.retryLane = l, vn(e, l), qt(o, e, l, -1));
      }
      return Al(), o = sl(Error(s(421))), Qs(e, t, p, o);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = E0.bind(null, e), l._reactRetry = t, null) : (e = c.treeContext, Rt = Ln(l.nextSibling), Mt = t, Ue = !0, Gt = null, e !== null && (_t[Ft++] = gn, _t[Ft++] = yn, _t[Ft++] = Jn, gn = e.id, yn = e.overflow, Jn = t), t = fl(t, o.children), t.flags |= 4096, t);
  }
  function Ed(e, t, i) {
    e.lanes |= t;
    var o = e.alternate;
    o !== null && (o.lanes |= t), Ha(e.return, t, i);
  }
  function dl(e, t, i, o, l) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: o, tail: i, tailMode: l } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = o, c.tail = i, c.tailMode = l);
  }
  function Cd(e, t, i) {
    var o = t.pendingProps, l = o.revealOrder, c = o.tail;
    if (mt(e, t, o.children, i), o = He.current, (o & 2) !== 0) o = o & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Ed(e, i, t);
        else if (e.tag === 19) Ed(e, i, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      o &= 1;
    }
    if (ze(He, o), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (i = t.child, l = null; i !== null; ) e = i.alternate, e !== null && Hs(e) === null && (l = i), i = i.sibling;
        i = l, i === null ? (l = t.child, t.child = null) : (l = i.sibling, i.sibling = null), dl(t, !1, l, i, c);
        break;
      case "backwards":
        for (i = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Hs(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = i, i = l, l = e;
        }
        dl(t, !0, i, null, c);
        break;
      case "together":
        dl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Xs(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function wn(e, t, i) {
    if (e !== null && (t.dependencies = e.dependencies), rr |= t.lanes, (i & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, i = Hn(e, e.pendingProps), t.child = i, i.return = t; e.sibling !== null; ) e = e.sibling, i = i.sibling = Hn(e, e.pendingProps), i.return = t;
      i.sibling = null;
    }
    return t.child;
  }
  function h0(e, t, i) {
    switch (t.tag) {
      case 3:
        kd(t), Ir();
        break;
      case 5:
        Bf(t);
        break;
      case 1:
        St(t.type) && Ds(t);
        break;
      case 4:
        $a(t, t.stateNode.containerInfo);
        break;
      case 10:
        var o = t.type._context, l = t.memoizedProps.value;
        ze(zs, o._currentValue), o._currentValue = l;
        break;
      case 13:
        if (o = t.memoizedState, o !== null)
          return o.dehydrated !== null ? (ze(He, He.current & 1), t.flags |= 128, null) : (i & t.child.childLanes) !== 0 ? Td(e, t, i) : (ze(He, He.current & 1), e = wn(e, t, i), e !== null ? e.sibling : null);
        ze(He, He.current & 1);
        break;
      case 19:
        if (o = (i & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (o) return Cd(e, t, i);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ze(He, He.current), o) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, xd(e, t, i);
    }
    return wn(e, t, i);
  }
  var Ad, hl, Md, Rd;
  Ad = function(e, t) {
    for (var i = t.child; i !== null; ) {
      if (i.tag === 5 || i.tag === 6) e.appendChild(i.stateNode);
      else if (i.tag !== 4 && i.child !== null) {
        i.child.return = i, i = i.child;
        continue;
      }
      if (i === t) break;
      for (; i.sibling === null; ) {
        if (i.return === null || i.return === t) return;
        i = i.return;
      }
      i.sibling.return = i.return, i = i.sibling;
    }
  }, hl = function() {
  }, Md = function(e, t, i, o) {
    var l = e.memoizedProps;
    if (l !== o) {
      e = t.stateNode, tr(an.current);
      var c = null;
      switch (i) {
        case "input":
          l = $(e, l), o = $(e, o), c = [];
          break;
        case "select":
          l = H({}, l, { value: void 0 }), o = H({}, o, { value: void 0 }), c = [];
          break;
        case "textarea":
          l = Gn(e, l), o = Gn(e, o), c = [];
          break;
        default:
          typeof l.onClick != "function" && typeof o.onClick == "function" && (e.onclick = Rs);
      }
      Vt(i, o);
      var p;
      i = null;
      for (M in l) if (!o.hasOwnProperty(M) && l.hasOwnProperty(M) && l[M] != null) if (M === "style") {
        var w = l[M];
        for (p in w) w.hasOwnProperty(p) && (i || (i = {}), i[p] = "");
      } else M !== "dangerouslySetInnerHTML" && M !== "children" && M !== "suppressContentEditableWarning" && M !== "suppressHydrationWarning" && M !== "autoFocus" && (u.hasOwnProperty(M) ? c || (c = []) : (c = c || []).push(M, null));
      for (M in o) {
        var k = o[M];
        if (w = l?.[M], o.hasOwnProperty(M) && k !== w && (k != null || w != null)) if (M === "style") if (w) {
          for (p in w) !w.hasOwnProperty(p) || k && k.hasOwnProperty(p) || (i || (i = {}), i[p] = "");
          for (p in k) k.hasOwnProperty(p) && w[p] !== k[p] && (i || (i = {}), i[p] = k[p]);
        } else i || (c || (c = []), c.push(
          M,
          i
        )), i = k;
        else M === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, w = w ? w.__html : void 0, k != null && w !== k && (c = c || []).push(M, k)) : M === "children" ? typeof k != "string" && typeof k != "number" || (c = c || []).push(M, "" + k) : M !== "suppressContentEditableWarning" && M !== "suppressHydrationWarning" && (u.hasOwnProperty(M) ? (k != null && M === "onScroll" && Oe("scroll", e), c || w === k || (c = [])) : (c = c || []).push(M, k));
      }
      i && (c = c || []).push("style", i);
      var M = c;
      (t.updateQueue = M) && (t.flags |= 4);
    }
  }, Rd = function(e, t, i, o) {
    i !== o && (t.flags |= 4);
  };
  function Ii(e, t) {
    if (!Ue) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var i = null; t !== null; ) t.alternate !== null && (i = t), t = t.sibling;
        i === null ? e.tail = null : i.sibling = null;
        break;
      case "collapsed":
        i = e.tail;
        for (var o = null; i !== null; ) i.alternate !== null && (o = i), i = i.sibling;
        o === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : o.sibling = null;
    }
  }
  function dt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, i = 0, o = 0;
    if (t) for (var l = e.child; l !== null; ) i |= l.lanes | l.childLanes, o |= l.subtreeFlags & 14680064, o |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) i |= l.lanes | l.childLanes, o |= l.subtreeFlags, o |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= o, e.childLanes = i, t;
  }
  function p0(e, t, i) {
    var o = t.pendingProps;
    switch (Ia(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return dt(t), null;
      case 1:
        return St(t.type) && Ls(), dt(t), null;
      case 3:
        return o = t.stateNode, Or(), Be(wt), Be(ct), Ya(), o.pendingContext && (o.context = o.pendingContext, o.pendingContext = null), (e === null || e.child === null) && (_s(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Gt !== null && (Tl(Gt), Gt = null))), hl(e, t), dt(t), null;
      case 5:
        Ka(t);
        var l = tr(ji.current);
        if (i = t.type, e !== null && t.stateNode != null) Md(e, t, i, o, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!o) {
            if (t.stateNode === null) throw Error(s(166));
            return dt(t), null;
          }
          if (e = tr(an.current), _s(t)) {
            o = t.stateNode, i = t.type;
            var c = t.memoizedProps;
            switch (o[on] = t, o[Ei] = c, e = (t.mode & 1) !== 0, i) {
              case "dialog":
                Oe("cancel", o), Oe("close", o);
                break;
              case "iframe":
              case "object":
              case "embed":
                Oe("load", o);
                break;
              case "video":
              case "audio":
                for (l = 0; l < ki.length; l++) Oe(ki[l], o);
                break;
              case "source":
                Oe("error", o);
                break;
              case "img":
              case "image":
              case "link":
                Oe(
                  "error",
                  o
                ), Oe("load", o);
                break;
              case "details":
                Oe("toggle", o);
                break;
              case "input":
                ie(o, c), Oe("invalid", o);
                break;
              case "select":
                o._wrapperState = { wasMultiple: !!c.multiple }, Oe("invalid", o);
                break;
              case "textarea":
                yr(o, c), Oe("invalid", o);
            }
            Vt(i, c), l = null;
            for (var p in c) if (c.hasOwnProperty(p)) {
              var w = c[p];
              p === "children" ? typeof w == "string" ? o.textContent !== w && (c.suppressHydrationWarning !== !0 && Ms(o.textContent, w, e), l = ["children", w]) : typeof w == "number" && o.textContent !== "" + w && (c.suppressHydrationWarning !== !0 && Ms(
                o.textContent,
                w,
                e
              ), l = ["children", "" + w]) : u.hasOwnProperty(p) && w != null && p === "onScroll" && Oe("scroll", o);
            }
            switch (i) {
              case "input":
                de(o), pt(o, c, !0);
                break;
              case "textarea":
                de(o), vr(o);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof c.onClick == "function" && (o.onclick = Rs);
            }
            o = l, t.updateQueue = o, o !== null && (t.flags |= 4);
          } else {
            p = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = ii(i)), e === "http://www.w3.org/1999/xhtml" ? i === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof o.is == "string" ? e = p.createElement(i, { is: o.is }) : (e = p.createElement(i), i === "select" && (p = e, o.multiple ? p.multiple = !0 : o.size && (p.size = o.size))) : e = p.createElementNS(e, i), e[on] = t, e[Ei] = o, Ad(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (p = It(i, o), i) {
                case "dialog":
                  Oe("cancel", e), Oe("close", e), l = o;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Oe("load", e), l = o;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < ki.length; l++) Oe(ki[l], e);
                  l = o;
                  break;
                case "source":
                  Oe("error", e), l = o;
                  break;
                case "img":
                case "image":
                case "link":
                  Oe(
                    "error",
                    e
                  ), Oe("load", e), l = o;
                  break;
                case "details":
                  Oe("toggle", e), l = o;
                  break;
                case "input":
                  ie(e, o), l = $(e, o), Oe("invalid", e);
                  break;
                case "option":
                  l = o;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!o.multiple }, l = H({}, o, { value: void 0 }), Oe("invalid", e);
                  break;
                case "textarea":
                  yr(e, o), l = Gn(e, o), Oe("invalid", e);
                  break;
                default:
                  l = o;
              }
              Vt(i, l), w = l;
              for (c in w) if (w.hasOwnProperty(c)) {
                var k = w[c];
                c === "style" ? qe(e, k) : c === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, k != null && as(e, k)) : c === "children" ? typeof k == "string" ? (i !== "textarea" || k !== "") && W(e, k) : typeof k == "number" && W(e, "" + k) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (u.hasOwnProperty(c) ? k != null && c === "onScroll" && Oe("scroll", e) : k != null && U(e, c, k, p));
              }
              switch (i) {
                case "input":
                  de(e), pt(e, o, !1);
                  break;
                case "textarea":
                  de(e), vr(e);
                  break;
                case "option":
                  o.value != null && e.setAttribute("value", "" + xe(o.value));
                  break;
                case "select":
                  e.multiple = !!o.multiple, c = o.value, c != null ? rn(e, !!o.multiple, c, !1) : o.defaultValue != null && rn(
                    e,
                    !!o.multiple,
                    o.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Rs);
              }
              switch (i) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  o = !!o.autoFocus;
                  break e;
                case "img":
                  o = !0;
                  break e;
                default:
                  o = !1;
              }
            }
            o && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return dt(t), null;
      case 6:
        if (e && t.stateNode != null) Rd(e, t, e.memoizedProps, o);
        else {
          if (typeof o != "string" && t.stateNode === null) throw Error(s(166));
          if (i = tr(ji.current), tr(an.current), _s(t)) {
            if (o = t.stateNode, i = t.memoizedProps, o[on] = t, (c = o.nodeValue !== i) && (e = Mt, e !== null)) switch (e.tag) {
              case 3:
                Ms(o.nodeValue, i, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Ms(o.nodeValue, i, (e.mode & 1) !== 0);
            }
            c && (t.flags |= 4);
          } else o = (i.nodeType === 9 ? i : i.ownerDocument).createTextNode(o), o[on] = t, t.stateNode = o;
        }
        return dt(t), null;
      case 13:
        if (Be(He), o = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Ue && Rt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Df(), Ir(), t.flags |= 98560, c = !1;
          else if (c = _s(t), o !== null && o.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(s(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(s(317));
              c[on] = t;
            } else Ir(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            dt(t), c = !1;
          } else Gt !== null && (Tl(Gt), Gt = null), c = !0;
          if (!c) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = i, t) : (o = o !== null, o !== (e !== null && e.memoizedState !== null) && o && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (He.current & 1) !== 0 ? Ze === 0 && (Ze = 3) : Al())), t.updateQueue !== null && (t.flags |= 4), dt(t), null);
      case 4:
        return Or(), hl(e, t), e === null && Pi(t.stateNode.containerInfo), dt(t), null;
      case 10:
        return Ua(t.type._context), dt(t), null;
      case 17:
        return St(t.type) && Ls(), dt(t), null;
      case 19:
        if (Be(He), c = t.memoizedState, c === null) return dt(t), null;
        if (o = (t.flags & 128) !== 0, p = c.rendering, p === null) if (o) Ii(c, !1);
        else {
          if (Ze !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = Hs(e), p !== null) {
              for (t.flags |= 128, Ii(c, !1), o = p.updateQueue, o !== null && (t.updateQueue = o, t.flags |= 4), t.subtreeFlags = 0, o = i, i = t.child; i !== null; ) c = i, e = o, c.flags &= 14680066, p = c.alternate, p === null ? (c.childLanes = 0, c.lanes = e, c.child = null, c.subtreeFlags = 0, c.memoizedProps = null, c.memoizedState = null, c.updateQueue = null, c.dependencies = null, c.stateNode = null) : (c.childLanes = p.childLanes, c.lanes = p.lanes, c.child = p.child, c.subtreeFlags = 0, c.deletions = null, c.memoizedProps = p.memoizedProps, c.memoizedState = p.memoizedState, c.updateQueue = p.updateQueue, c.type = p.type, e = p.dependencies, c.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), i = i.sibling;
              return ze(He, He.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          c.tail !== null && Ke() > Wr && (t.flags |= 128, o = !0, Ii(c, !1), t.lanes = 4194304);
        }
        else {
          if (!o) if (e = Hs(p), e !== null) {
            if (t.flags |= 128, o = !0, i = e.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), Ii(c, !0), c.tail === null && c.tailMode === "hidden" && !p.alternate && !Ue) return dt(t), null;
          } else 2 * Ke() - c.renderingStartTime > Wr && i !== 1073741824 && (t.flags |= 128, o = !0, Ii(c, !1), t.lanes = 4194304);
          c.isBackwards ? (p.sibling = t.child, t.child = p) : (i = c.last, i !== null ? i.sibling = p : t.child = p, c.last = p);
        }
        return c.tail !== null ? (t = c.tail, c.rendering = t, c.tail = t.sibling, c.renderingStartTime = Ke(), t.sibling = null, i = He.current, ze(He, o ? i & 1 | 2 : i & 1), t) : (dt(t), null);
      case 22:
      case 23:
        return Cl(), o = t.memoizedState !== null, e !== null && e.memoizedState !== null !== o && (t.flags |= 8192), o && (t.mode & 1) !== 0 ? (jt & 1073741824) !== 0 && (dt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : dt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function m0(e, t) {
    switch (Ia(t), t.tag) {
      case 1:
        return St(t.type) && Ls(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Or(), Be(wt), Be(ct), Ya(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Ka(t), null;
      case 13:
        if (Be(He), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          Ir();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Be(He), null;
      case 4:
        return Or(), null;
      case 10:
        return Ua(t.type._context), null;
      case 22:
      case 23:
        return Cl(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var qs = !1, ht = !1, g0 = typeof WeakSet == "function" ? WeakSet : Set, q = null;
  function Ur(e, t) {
    var i = e.ref;
    if (i !== null) if (typeof i == "function") try {
      i(null);
    } catch (o) {
      be(e, t, o);
    }
    else i.current = null;
  }
  function pl(e, t, i) {
    try {
      i();
    } catch (o) {
      be(e, t, o);
    }
  }
  var jd = !1;
  function y0(e, t) {
    if (Ca = ys, e = lf(), va(e)) {
      if ("selectionStart" in e) var i = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        i = (i = e.ownerDocument) && i.defaultView || window;
        var o = i.getSelection && i.getSelection();
        if (o && o.rangeCount !== 0) {
          i = o.anchorNode;
          var l = o.anchorOffset, c = o.focusNode;
          o = o.focusOffset;
          try {
            i.nodeType, c.nodeType;
          } catch {
            i = null;
            break e;
          }
          var p = 0, w = -1, k = -1, M = 0, V = 0, F = e, N = null;
          t: for (; ; ) {
            for (var Y; F !== i || l !== 0 && F.nodeType !== 3 || (w = p + l), F !== c || o !== 0 && F.nodeType !== 3 || (k = p + o), F.nodeType === 3 && (p += F.nodeValue.length), (Y = F.firstChild) !== null; )
              N = F, F = Y;
            for (; ; ) {
              if (F === e) break t;
              if (N === i && ++M === l && (w = p), N === c && ++V === o && (k = p), (Y = F.nextSibling) !== null) break;
              F = N, N = F.parentNode;
            }
            F = Y;
          }
          i = w === -1 || k === -1 ? null : { start: w, end: k };
        } else i = null;
      }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (Aa = { focusedElem: e, selectionRange: i }, ys = !1, q = t; q !== null; ) if (t = q, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, q = e;
    else for (; q !== null; ) {
      t = q;
      try {
        var J = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (J !== null) {
              var ne = J.memoizedProps, Ge = J.memoizedState, E = t.stateNode, P = E.getSnapshotBeforeUpdate(t.elementType === t.type ? ne : Yt(t.type, ne), Ge);
              E.__reactInternalSnapshotBeforeUpdate = P;
            }
            break;
          case 3:
            var C = t.stateNode.containerInfo;
            C.nodeType === 1 ? C.textContent = "" : C.nodeType === 9 && C.documentElement && C.removeChild(C.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(s(163));
        }
      } catch (B) {
        be(t, t.return, B);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, q = e;
        break;
      }
      q = t.return;
    }
    return J = jd, jd = !1, J;
  }
  function _i(e, t, i) {
    var o = t.updateQueue;
    if (o = o !== null ? o.lastEffect : null, o !== null) {
      var l = o = o.next;
      do {
        if ((l.tag & e) === e) {
          var c = l.destroy;
          l.destroy = void 0, c !== void 0 && pl(t, i, c);
        }
        l = l.next;
      } while (l !== o);
    }
  }
  function Js(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var i = t = t.next;
      do {
        if ((i.tag & e) === e) {
          var o = i.create;
          i.destroy = o();
        }
        i = i.next;
      } while (i !== t);
    }
  }
  function ml(e) {
    var t = e.ref;
    if (t !== null) {
      var i = e.stateNode;
      e.tag, e = i, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function Ld(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Ld(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[on], delete t[Ei], delete t[La], delete t[Zy], delete t[e0])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Dd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Nd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Dd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function gl(e, t, i) {
    var o = e.tag;
    if (o === 5 || o === 6) e = e.stateNode, t ? i.nodeType === 8 ? i.parentNode.insertBefore(e, t) : i.insertBefore(e, t) : (i.nodeType === 8 ? (t = i.parentNode, t.insertBefore(e, i)) : (t = i, t.appendChild(e)), i = i._reactRootContainer, i != null || t.onclick !== null || (t.onclick = Rs));
    else if (o !== 4 && (e = e.child, e !== null)) for (gl(e, t, i), e = e.sibling; e !== null; ) gl(e, t, i), e = e.sibling;
  }
  function yl(e, t, i) {
    var o = e.tag;
    if (o === 5 || o === 6) e = e.stateNode, t ? i.insertBefore(e, t) : i.appendChild(e);
    else if (o !== 4 && (e = e.child, e !== null)) for (yl(e, t, i), e = e.sibling; e !== null; ) yl(e, t, i), e = e.sibling;
  }
  var ot = null, Qt = !1;
  function Fn(e, t, i) {
    for (i = i.child; i !== null; ) Vd(e, t, i), i = i.sibling;
  }
  function Vd(e, t, i) {
    if (sn && typeof sn.onCommitFiberUnmount == "function") try {
      sn.onCommitFiberUnmount(fs, i);
    } catch {
    }
    switch (i.tag) {
      case 5:
        ht || Ur(i, t);
      case 6:
        var o = ot, l = Qt;
        ot = null, Fn(e, t, i), ot = o, Qt = l, ot !== null && (Qt ? (e = ot, i = i.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(i) : e.removeChild(i)) : ot.removeChild(i.stateNode));
        break;
      case 18:
        ot !== null && (Qt ? (e = ot, i = i.stateNode, e.nodeType === 8 ? ja(e.parentNode, i) : e.nodeType === 1 && ja(e, i), pi(e)) : ja(ot, i.stateNode));
        break;
      case 4:
        o = ot, l = Qt, ot = i.stateNode.containerInfo, Qt = !0, Fn(e, t, i), ot = o, Qt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!ht && (o = i.updateQueue, o !== null && (o = o.lastEffect, o !== null))) {
          l = o = o.next;
          do {
            var c = l, p = c.destroy;
            c = c.tag, p !== void 0 && ((c & 2) !== 0 || (c & 4) !== 0) && pl(i, t, p), l = l.next;
          } while (l !== o);
        }
        Fn(e, t, i);
        break;
      case 1:
        if (!ht && (Ur(i, t), o = i.stateNode, typeof o.componentWillUnmount == "function")) try {
          o.props = i.memoizedProps, o.state = i.memoizedState, o.componentWillUnmount();
        } catch (w) {
          be(i, t, w);
        }
        Fn(e, t, i);
        break;
      case 21:
        Fn(e, t, i);
        break;
      case 22:
        i.mode & 1 ? (ht = (o = ht) || i.memoizedState !== null, Fn(e, t, i), ht = o) : Fn(e, t, i);
        break;
      default:
        Fn(e, t, i);
    }
  }
  function Id(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var i = e.stateNode;
      i === null && (i = e.stateNode = new g0()), t.forEach(function(o) {
        var l = C0.bind(null, e, o);
        i.has(o) || (i.add(o), o.then(l, l));
      });
    }
  }
  function Xt(e, t) {
    var i = t.deletions;
    if (i !== null) for (var o = 0; o < i.length; o++) {
      var l = i[o];
      try {
        var c = e, p = t, w = p;
        e: for (; w !== null; ) {
          switch (w.tag) {
            case 5:
              ot = w.stateNode, Qt = !1;
              break e;
            case 3:
              ot = w.stateNode.containerInfo, Qt = !0;
              break e;
            case 4:
              ot = w.stateNode.containerInfo, Qt = !0;
              break e;
          }
          w = w.return;
        }
        if (ot === null) throw Error(s(160));
        Vd(c, p, l), ot = null, Qt = !1;
        var k = l.alternate;
        k !== null && (k.return = null), l.return = null;
      } catch (M) {
        be(l, t, M);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) _d(t, e), t = t.sibling;
  }
  function _d(e, t) {
    var i = e.alternate, o = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Xt(t, e), un(e), o & 4) {
          try {
            _i(3, e, e.return), Js(3, e);
          } catch (ne) {
            be(e, e.return, ne);
          }
          try {
            _i(5, e, e.return);
          } catch (ne) {
            be(e, e.return, ne);
          }
        }
        break;
      case 1:
        Xt(t, e), un(e), o & 512 && i !== null && Ur(i, i.return);
        break;
      case 5:
        if (Xt(t, e), un(e), o & 512 && i !== null && Ur(i, i.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            W(l, "");
          } catch (ne) {
            be(e, e.return, ne);
          }
        }
        if (o & 4 && (l = e.stateNode, l != null)) {
          var c = e.memoizedProps, p = i !== null ? i.memoizedProps : c, w = e.type, k = e.updateQueue;
          if (e.updateQueue = null, k !== null) try {
            w === "input" && c.type === "radio" && c.name != null && _e(l, c), It(w, p);
            var M = It(w, c);
            for (p = 0; p < k.length; p += 2) {
              var V = k[p], F = k[p + 1];
              V === "style" ? qe(l, F) : V === "dangerouslySetInnerHTML" ? as(l, F) : V === "children" ? W(l, F) : U(l, V, F, M);
            }
            switch (w) {
              case "input":
                Ye(l, c);
                break;
              case "textarea":
                os(l, c);
                break;
              case "select":
                var N = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!c.multiple;
                var Y = c.value;
                Y != null ? rn(l, !!c.multiple, Y, !1) : N !== !!c.multiple && (c.defaultValue != null ? rn(
                  l,
                  !!c.multiple,
                  c.defaultValue,
                  !0
                ) : rn(l, !!c.multiple, c.multiple ? [] : "", !1));
            }
            l[Ei] = c;
          } catch (ne) {
            be(e, e.return, ne);
          }
        }
        break;
      case 6:
        if (Xt(t, e), un(e), o & 4) {
          if (e.stateNode === null) throw Error(s(162));
          l = e.stateNode, c = e.memoizedProps;
          try {
            l.nodeValue = c;
          } catch (ne) {
            be(e, e.return, ne);
          }
        }
        break;
      case 3:
        if (Xt(t, e), un(e), o & 4 && i !== null && i.memoizedState.isDehydrated) try {
          pi(t.containerInfo);
        } catch (ne) {
          be(e, e.return, ne);
        }
        break;
      case 4:
        Xt(t, e), un(e);
        break;
      case 13:
        Xt(t, e), un(e), l = e.child, l.flags & 8192 && (c = l.memoizedState !== null, l.stateNode.isHidden = c, !c || l.alternate !== null && l.alternate.memoizedState !== null || (wl = Ke())), o & 4 && Id(e);
        break;
      case 22:
        if (V = i !== null && i.memoizedState !== null, e.mode & 1 ? (ht = (M = ht) || V, Xt(t, e), ht = M) : Xt(t, e), un(e), o & 8192) {
          if (M = e.memoizedState !== null, (e.stateNode.isHidden = M) && !V && (e.mode & 1) !== 0) for (q = e, V = e.child; V !== null; ) {
            for (F = q = V; q !== null; ) {
              switch (N = q, Y = N.child, N.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  _i(4, N, N.return);
                  break;
                case 1:
                  Ur(N, N.return);
                  var J = N.stateNode;
                  if (typeof J.componentWillUnmount == "function") {
                    o = N, i = N.return;
                    try {
                      t = o, J.props = t.memoizedProps, J.state = t.memoizedState, J.componentWillUnmount();
                    } catch (ne) {
                      be(o, i, ne);
                    }
                  }
                  break;
                case 5:
                  Ur(N, N.return);
                  break;
                case 22:
                  if (N.memoizedState !== null) {
                    Od(F);
                    continue;
                  }
              }
              Y !== null ? (Y.return = N, q = Y) : Od(F);
            }
            V = V.sibling;
          }
          e: for (V = null, F = e; ; ) {
            if (F.tag === 5) {
              if (V === null) {
                V = F;
                try {
                  l = F.stateNode, M ? (c = l.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none") : (w = F.stateNode, k = F.memoizedProps.style, p = k != null && k.hasOwnProperty("display") ? k.display : null, w.style.display = Ve("display", p));
                } catch (ne) {
                  be(e, e.return, ne);
                }
              }
            } else if (F.tag === 6) {
              if (V === null) try {
                F.stateNode.nodeValue = M ? "" : F.memoizedProps;
              } catch (ne) {
                be(e, e.return, ne);
              }
            } else if ((F.tag !== 22 && F.tag !== 23 || F.memoizedState === null || F === e) && F.child !== null) {
              F.child.return = F, F = F.child;
              continue;
            }
            if (F === e) break e;
            for (; F.sibling === null; ) {
              if (F.return === null || F.return === e) break e;
              V === F && (V = null), F = F.return;
            }
            V === F && (V = null), F.sibling.return = F.return, F = F.sibling;
          }
        }
        break;
      case 19:
        Xt(t, e), un(e), o & 4 && Id(e);
        break;
      case 21:
        break;
      default:
        Xt(
          t,
          e
        ), un(e);
    }
  }
  function un(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var i = e.return; i !== null; ) {
            if (Dd(i)) {
              var o = i;
              break e;
            }
            i = i.return;
          }
          throw Error(s(160));
        }
        switch (o.tag) {
          case 5:
            var l = o.stateNode;
            o.flags & 32 && (W(l, ""), o.flags &= -33);
            var c = Nd(e);
            yl(e, c, l);
            break;
          case 3:
          case 4:
            var p = o.stateNode.containerInfo, w = Nd(e);
            gl(e, w, p);
            break;
          default:
            throw Error(s(161));
        }
      } catch (k) {
        be(e, e.return, k);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function v0(e, t, i) {
    q = e, Fd(e);
  }
  function Fd(e, t, i) {
    for (var o = (e.mode & 1) !== 0; q !== null; ) {
      var l = q, c = l.child;
      if (l.tag === 22 && o) {
        var p = l.memoizedState !== null || qs;
        if (!p) {
          var w = l.alternate, k = w !== null && w.memoizedState !== null || ht;
          w = qs;
          var M = ht;
          if (qs = p, (ht = k) && !M) for (q = l; q !== null; ) p = q, k = p.child, p.tag === 22 && p.memoizedState !== null ? Bd(l) : k !== null ? (k.return = p, q = k) : Bd(l);
          for (; c !== null; ) q = c, Fd(c), c = c.sibling;
          q = l, qs = w, ht = M;
        }
        zd(e);
      } else (l.subtreeFlags & 8772) !== 0 && c !== null ? (c.return = l, q = c) : zd(e);
    }
  }
  function zd(e) {
    for (; q !== null; ) {
      var t = q;
      if ((t.flags & 8772) !== 0) {
        var i = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              ht || Js(5, t);
              break;
            case 1:
              var o = t.stateNode;
              if (t.flags & 4 && !ht) if (i === null) o.componentDidMount();
              else {
                var l = t.elementType === t.type ? i.memoizedProps : Yt(t.type, i.memoizedProps);
                o.componentDidUpdate(l, i.memoizedState, o.__reactInternalSnapshotBeforeUpdate);
              }
              var c = t.updateQueue;
              c !== null && Of(t, c, o);
              break;
            case 3:
              var p = t.updateQueue;
              if (p !== null) {
                if (i = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    i = t.child.stateNode;
                    break;
                  case 1:
                    i = t.child.stateNode;
                }
                Of(t, p, i);
              }
              break;
            case 5:
              var w = t.stateNode;
              if (i === null && t.flags & 4) {
                i = w;
                var k = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    k.autoFocus && i.focus();
                    break;
                  case "img":
                    k.src && (i.src = k.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var M = t.alternate;
                if (M !== null) {
                  var V = M.memoizedState;
                  if (V !== null) {
                    var F = V.dehydrated;
                    F !== null && pi(F);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(s(163));
          }
          ht || t.flags & 512 && ml(t);
        } catch (N) {
          be(t, t.return, N);
        }
      }
      if (t === e) {
        q = null;
        break;
      }
      if (i = t.sibling, i !== null) {
        i.return = t.return, q = i;
        break;
      }
      q = t.return;
    }
  }
  function Od(e) {
    for (; q !== null; ) {
      var t = q;
      if (t === e) {
        q = null;
        break;
      }
      var i = t.sibling;
      if (i !== null) {
        i.return = t.return, q = i;
        break;
      }
      q = t.return;
    }
  }
  function Bd(e) {
    for (; q !== null; ) {
      var t = q;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var i = t.return;
            try {
              Js(4, t);
            } catch (k) {
              be(t, i, k);
            }
            break;
          case 1:
            var o = t.stateNode;
            if (typeof o.componentDidMount == "function") {
              var l = t.return;
              try {
                o.componentDidMount();
              } catch (k) {
                be(t, l, k);
              }
            }
            var c = t.return;
            try {
              ml(t);
            } catch (k) {
              be(t, c, k);
            }
            break;
          case 5:
            var p = t.return;
            try {
              ml(t);
            } catch (k) {
              be(t, p, k);
            }
        }
      } catch (k) {
        be(t, t.return, k);
      }
      if (t === e) {
        q = null;
        break;
      }
      var w = t.sibling;
      if (w !== null) {
        w.return = t.return, q = w;
        break;
      }
      q = t.return;
    }
  }
  var x0 = Math.ceil, Zs = z.ReactCurrentDispatcher, vl = z.ReactCurrentOwner, Bt = z.ReactCurrentBatchConfig, Ce = 0, nt = null, Qe = null, at = 0, jt = 0, Hr = Dn(0), Ze = 0, Fi = null, rr = 0, eo = 0, xl = 0, zi = null, Pt = null, wl = 0, Wr = 1 / 0, Sn = null, to = !1, Sl = null, zn = null, no = !1, On = null, ro = 0, Oi = 0, kl = null, io = -1, so = 0;
  function gt() {
    return (Ce & 6) !== 0 ? Ke() : io !== -1 ? io : io = Ke();
  }
  function Bn(e) {
    return (e.mode & 1) === 0 ? 1 : (Ce & 2) !== 0 && at !== 0 ? at & -at : n0.transition !== null ? (so === 0 && (so = Dc()), so) : (e = De, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Uc(e.type)), e);
  }
  function qt(e, t, i, o) {
    if (50 < Oi) throw Oi = 0, kl = null, Error(s(185));
    ui(e, i, o), ((Ce & 2) === 0 || e !== nt) && (e === nt && ((Ce & 2) === 0 && (eo |= i), Ze === 4 && Un(e, at)), Tt(e, o), i === 1 && Ce === 0 && (t.mode & 1) === 0 && (Wr = Ke() + 500, Ns && Vn()));
  }
  function Tt(e, t) {
    var i = e.callbackNode;
    ny(e, t);
    var o = ps(e, e === nt ? at : 0);
    if (o === 0) i !== null && Rc(i), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = o & -o, e.callbackPriority !== t) {
      if (i != null && Rc(i), t === 1) e.tag === 0 ? t0(Hd.bind(null, e)) : Af(Hd.bind(null, e)), qy(function() {
        (Ce & 6) === 0 && Vn();
      }), i = null;
      else {
        switch (Nc(o)) {
          case 1:
            i = ta;
            break;
          case 4:
            i = jc;
            break;
          case 16:
            i = cs;
            break;
          case 536870912:
            i = Lc;
            break;
          default:
            i = cs;
        }
        i = Xd(i, Ud.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = i;
    }
  }
  function Ud(e, t) {
    if (io = -1, so = 0, (Ce & 6) !== 0) throw Error(s(327));
    var i = e.callbackNode;
    if (br() && e.callbackNode !== i) return null;
    var o = ps(e, e === nt ? at : 0);
    if (o === 0) return null;
    if ((o & 30) !== 0 || (o & e.expiredLanes) !== 0 || t) t = oo(e, o);
    else {
      t = o;
      var l = Ce;
      Ce |= 2;
      var c = bd();
      (nt !== e || at !== t) && (Sn = null, Wr = Ke() + 500, sr(e, t));
      do
        try {
          k0();
          break;
        } catch (w) {
          Wd(e, w);
        }
      while (!0);
      Ba(), Zs.current = c, Ce = l, Qe !== null ? t = 0 : (nt = null, at = 0, t = Ze);
    }
    if (t !== 0) {
      if (t === 2 && (l = na(e), l !== 0 && (o = l, t = Pl(e, l))), t === 1) throw i = Fi, sr(e, 0), Un(e, o), Tt(e, Ke()), i;
      if (t === 6) Un(e, o);
      else {
        if (l = e.current.alternate, (o & 30) === 0 && !w0(l) && (t = oo(e, o), t === 2 && (c = na(e), c !== 0 && (o = c, t = Pl(e, c))), t === 1)) throw i = Fi, sr(e, 0), Un(e, o), Tt(e, Ke()), i;
        switch (e.finishedWork = l, e.finishedLanes = o, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            or(e, Pt, Sn);
            break;
          case 3:
            if (Un(e, o), (o & 130023424) === o && (t = wl + 500 - Ke(), 10 < t)) {
              if (ps(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & o) !== o) {
                gt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Ra(or.bind(null, e, Pt, Sn), t);
              break;
            }
            or(e, Pt, Sn);
            break;
          case 4:
            if (Un(e, o), (o & 4194240) === o) break;
            for (t = e.eventTimes, l = -1; 0 < o; ) {
              var p = 31 - $t(o);
              c = 1 << p, p = t[p], p > l && (l = p), o &= ~c;
            }
            if (o = l, o = Ke() - o, o = (120 > o ? 120 : 480 > o ? 480 : 1080 > o ? 1080 : 1920 > o ? 1920 : 3e3 > o ? 3e3 : 4320 > o ? 4320 : 1960 * x0(o / 1960)) - o, 10 < o) {
              e.timeoutHandle = Ra(or.bind(null, e, Pt, Sn), o);
              break;
            }
            or(e, Pt, Sn);
            break;
          case 5:
            or(e, Pt, Sn);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return Tt(e, Ke()), e.callbackNode === i ? Ud.bind(null, e) : null;
  }
  function Pl(e, t) {
    var i = zi;
    return e.current.memoizedState.isDehydrated && (sr(e, t).flags |= 256), e = oo(e, t), e !== 2 && (t = Pt, Pt = i, t !== null && Tl(t)), e;
  }
  function Tl(e) {
    Pt === null ? Pt = e : Pt.push.apply(Pt, e);
  }
  function w0(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var i = t.updateQueue;
        if (i !== null && (i = i.stores, i !== null)) for (var o = 0; o < i.length; o++) {
          var l = i[o], c = l.getSnapshot;
          l = l.value;
          try {
            if (!Kt(c(), l)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (i = t.child, t.subtreeFlags & 16384 && i !== null) i.return = t, t = i;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Un(e, t) {
    for (t &= ~xl, t &= ~eo, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var i = 31 - $t(t), o = 1 << i;
      e[i] = -1, t &= ~o;
    }
  }
  function Hd(e) {
    if ((Ce & 6) !== 0) throw Error(s(327));
    br();
    var t = ps(e, 0);
    if ((t & 1) === 0) return Tt(e, Ke()), null;
    var i = oo(e, t);
    if (e.tag !== 0 && i === 2) {
      var o = na(e);
      o !== 0 && (t = o, i = Pl(e, o));
    }
    if (i === 1) throw i = Fi, sr(e, 0), Un(e, t), Tt(e, Ke()), i;
    if (i === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, or(e, Pt, Sn), Tt(e, Ke()), null;
  }
  function El(e, t) {
    var i = Ce;
    Ce |= 1;
    try {
      return e(t);
    } finally {
      Ce = i, Ce === 0 && (Wr = Ke() + 500, Ns && Vn());
    }
  }
  function ir(e) {
    On !== null && On.tag === 0 && (Ce & 6) === 0 && br();
    var t = Ce;
    Ce |= 1;
    var i = Bt.transition, o = De;
    try {
      if (Bt.transition = null, De = 1, e) return e();
    } finally {
      De = o, Bt.transition = i, Ce = t, (Ce & 6) === 0 && Vn();
    }
  }
  function Cl() {
    jt = Hr.current, Be(Hr);
  }
  function sr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var i = e.timeoutHandle;
    if (i !== -1 && (e.timeoutHandle = -1, Xy(i)), Qe !== null) for (i = Qe.return; i !== null; ) {
      var o = i;
      switch (Ia(o), o.tag) {
        case 1:
          o = o.type.childContextTypes, o != null && Ls();
          break;
        case 3:
          Or(), Be(wt), Be(ct), Ya();
          break;
        case 5:
          Ka(o);
          break;
        case 4:
          Or();
          break;
        case 13:
          Be(He);
          break;
        case 19:
          Be(He);
          break;
        case 10:
          Ua(o.type._context);
          break;
        case 22:
        case 23:
          Cl();
      }
      i = i.return;
    }
    if (nt = e, Qe = e = Hn(e.current, null), at = jt = t, Ze = 0, Fi = null, xl = eo = rr = 0, Pt = zi = null, er !== null) {
      for (t = 0; t < er.length; t++) if (i = er[t], o = i.interleaved, o !== null) {
        i.interleaved = null;
        var l = o.next, c = i.pending;
        if (c !== null) {
          var p = c.next;
          c.next = l, o.next = p;
        }
        i.pending = o;
      }
      er = null;
    }
    return e;
  }
  function Wd(e, t) {
    do {
      var i = Qe;
      try {
        if (Ba(), Ws.current = Gs, bs) {
          for (var o = We.memoizedState; o !== null; ) {
            var l = o.queue;
            l !== null && (l.pending = null), o = o.next;
          }
          bs = !1;
        }
        if (nr = 0, tt = Je = We = null, Li = !1, Di = 0, vl.current = null, i === null || i.return === null) {
          Ze = 1, Fi = t, Qe = null;
          break;
        }
        e: {
          var c = e, p = i.return, w = i, k = t;
          if (t = at, w.flags |= 32768, k !== null && typeof k == "object" && typeof k.then == "function") {
            var M = k, V = w, F = V.tag;
            if ((V.mode & 1) === 0 && (F === 0 || F === 11 || F === 15)) {
              var N = V.alternate;
              N ? (V.updateQueue = N.updateQueue, V.memoizedState = N.memoizedState, V.lanes = N.lanes) : (V.updateQueue = null, V.memoizedState = null);
            }
            var Y = pd(p);
            if (Y !== null) {
              Y.flags &= -257, md(Y, p, w, c, t), Y.mode & 1 && hd(c, M, t), t = Y, k = M;
              var J = t.updateQueue;
              if (J === null) {
                var ne = /* @__PURE__ */ new Set();
                ne.add(k), t.updateQueue = ne;
              } else J.add(k);
              break e;
            } else {
              if ((t & 1) === 0) {
                hd(c, M, t), Al();
                break e;
              }
              k = Error(s(426));
            }
          } else if (Ue && w.mode & 1) {
            var Ge = pd(p);
            if (Ge !== null) {
              (Ge.flags & 65536) === 0 && (Ge.flags |= 256), md(Ge, p, w, c, t), za(Br(k, w));
              break e;
            }
          }
          c = k = Br(k, w), Ze !== 4 && (Ze = 2), zi === null ? zi = [c] : zi.push(c), c = p;
          do {
            switch (c.tag) {
              case 3:
                c.flags |= 65536, t &= -t, c.lanes |= t;
                var E = fd(c, k, t);
                zf(c, E);
                break e;
              case 1:
                w = k;
                var P = c.type, C = c.stateNode;
                if ((c.flags & 128) === 0 && (typeof P.getDerivedStateFromError == "function" || C !== null && typeof C.componentDidCatch == "function" && (zn === null || !zn.has(C)))) {
                  c.flags |= 65536, t &= -t, c.lanes |= t;
                  var B = dd(c, w, t);
                  zf(c, B);
                  break e;
                }
            }
            c = c.return;
          } while (c !== null);
        }
        Kd(i);
      } catch (re) {
        t = re, Qe === i && i !== null && (Qe = i = i.return);
        continue;
      }
      break;
    } while (!0);
  }
  function bd() {
    var e = Zs.current;
    return Zs.current = Gs, e === null ? Gs : e;
  }
  function Al() {
    (Ze === 0 || Ze === 3 || Ze === 2) && (Ze = 4), nt === null || (rr & 268435455) === 0 && (eo & 268435455) === 0 || Un(nt, at);
  }
  function oo(e, t) {
    var i = Ce;
    Ce |= 2;
    var o = bd();
    (nt !== e || at !== t) && (Sn = null, sr(e, t));
    do
      try {
        S0();
        break;
      } catch (l) {
        Wd(e, l);
      }
    while (!0);
    if (Ba(), Ce = i, Zs.current = o, Qe !== null) throw Error(s(261));
    return nt = null, at = 0, Ze;
  }
  function S0() {
    for (; Qe !== null; ) $d(Qe);
  }
  function k0() {
    for (; Qe !== null && !Gg(); ) $d(Qe);
  }
  function $d(e) {
    var t = Qd(e.alternate, e, jt);
    e.memoizedProps = e.pendingProps, t === null ? Kd(e) : Qe = t, vl.current = null;
  }
  function Kd(e) {
    var t = e;
    do {
      var i = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (i = p0(i, t, jt), i !== null) {
          Qe = i;
          return;
        }
      } else {
        if (i = m0(i, t), i !== null) {
          i.flags &= 32767, Qe = i;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Ze = 6, Qe = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Qe = t;
        return;
      }
      Qe = t = e;
    } while (t !== null);
    Ze === 0 && (Ze = 5);
  }
  function or(e, t, i) {
    var o = De, l = Bt.transition;
    try {
      Bt.transition = null, De = 1, P0(e, t, i, o);
    } finally {
      Bt.transition = l, De = o;
    }
    return null;
  }
  function P0(e, t, i, o) {
    do
      br();
    while (On !== null);
    if ((Ce & 6) !== 0) throw Error(s(327));
    i = e.finishedWork;
    var l = e.finishedLanes;
    if (i === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, i === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var c = i.lanes | i.childLanes;
    if (ry(e, c), e === nt && (Qe = nt = null, at = 0), (i.subtreeFlags & 2064) === 0 && (i.flags & 2064) === 0 || no || (no = !0, Xd(cs, function() {
      return br(), null;
    })), c = (i.flags & 15990) !== 0, (i.subtreeFlags & 15990) !== 0 || c) {
      c = Bt.transition, Bt.transition = null;
      var p = De;
      De = 1;
      var w = Ce;
      Ce |= 4, vl.current = null, y0(e, i), _d(i, e), Wy(Aa), ys = !!Ca, Aa = Ca = null, e.current = i, v0(i), Yg(), Ce = w, De = p, Bt.transition = c;
    } else e.current = i;
    if (no && (no = !1, On = e, ro = l), c = e.pendingLanes, c === 0 && (zn = null), qg(i.stateNode), Tt(e, Ke()), t !== null) for (o = e.onRecoverableError, i = 0; i < t.length; i++) l = t[i], o(l.value, { componentStack: l.stack, digest: l.digest });
    if (to) throw to = !1, e = Sl, Sl = null, e;
    return (ro & 1) !== 0 && e.tag !== 0 && br(), c = e.pendingLanes, (c & 1) !== 0 ? e === kl ? Oi++ : (Oi = 0, kl = e) : Oi = 0, Vn(), null;
  }
  function br() {
    if (On !== null) {
      var e = Nc(ro), t = Bt.transition, i = De;
      try {
        if (Bt.transition = null, De = 16 > e ? 16 : e, On === null) var o = !1;
        else {
          if (e = On, On = null, ro = 0, (Ce & 6) !== 0) throw Error(s(331));
          var l = Ce;
          for (Ce |= 4, q = e.current; q !== null; ) {
            var c = q, p = c.child;
            if ((q.flags & 16) !== 0) {
              var w = c.deletions;
              if (w !== null) {
                for (var k = 0; k < w.length; k++) {
                  var M = w[k];
                  for (q = M; q !== null; ) {
                    var V = q;
                    switch (V.tag) {
                      case 0:
                      case 11:
                      case 15:
                        _i(8, V, c);
                    }
                    var F = V.child;
                    if (F !== null) F.return = V, q = F;
                    else for (; q !== null; ) {
                      V = q;
                      var N = V.sibling, Y = V.return;
                      if (Ld(V), V === M) {
                        q = null;
                        break;
                      }
                      if (N !== null) {
                        N.return = Y, q = N;
                        break;
                      }
                      q = Y;
                    }
                  }
                }
                var J = c.alternate;
                if (J !== null) {
                  var ne = J.child;
                  if (ne !== null) {
                    J.child = null;
                    do {
                      var Ge = ne.sibling;
                      ne.sibling = null, ne = Ge;
                    } while (ne !== null);
                  }
                }
                q = c;
              }
            }
            if ((c.subtreeFlags & 2064) !== 0 && p !== null) p.return = c, q = p;
            else e: for (; q !== null; ) {
              if (c = q, (c.flags & 2048) !== 0) switch (c.tag) {
                case 0:
                case 11:
                case 15:
                  _i(9, c, c.return);
              }
              var E = c.sibling;
              if (E !== null) {
                E.return = c.return, q = E;
                break e;
              }
              q = c.return;
            }
          }
          var P = e.current;
          for (q = P; q !== null; ) {
            p = q;
            var C = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && C !== null) C.return = p, q = C;
            else e: for (p = P; q !== null; ) {
              if (w = q, (w.flags & 2048) !== 0) try {
                switch (w.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Js(9, w);
                }
              } catch (re) {
                be(w, w.return, re);
              }
              if (w === p) {
                q = null;
                break e;
              }
              var B = w.sibling;
              if (B !== null) {
                B.return = w.return, q = B;
                break e;
              }
              q = w.return;
            }
          }
          if (Ce = l, Vn(), sn && typeof sn.onPostCommitFiberRoot == "function") try {
            sn.onPostCommitFiberRoot(fs, e);
          } catch {
          }
          o = !0;
        }
        return o;
      } finally {
        De = i, Bt.transition = t;
      }
    }
    return !1;
  }
  function Gd(e, t, i) {
    t = Br(i, t), t = fd(e, t, 1), e = _n(e, t, 1), t = gt(), e !== null && (ui(e, 1, t), Tt(e, t));
  }
  function be(e, t, i) {
    if (e.tag === 3) Gd(e, e, i);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Gd(t, e, i);
        break;
      } else if (t.tag === 1) {
        var o = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof o.componentDidCatch == "function" && (zn === null || !zn.has(o))) {
          e = Br(i, e), e = dd(t, e, 1), t = _n(t, e, 1), e = gt(), t !== null && (ui(t, 1, e), Tt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function T0(e, t, i) {
    var o = e.pingCache;
    o !== null && o.delete(t), t = gt(), e.pingedLanes |= e.suspendedLanes & i, nt === e && (at & i) === i && (Ze === 4 || Ze === 3 && (at & 130023424) === at && 500 > Ke() - wl ? sr(e, 0) : xl |= i), Tt(e, t);
  }
  function Yd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = hs, hs <<= 1, (hs & 130023424) === 0 && (hs = 4194304)));
    var i = gt();
    e = vn(e, t), e !== null && (ui(e, t, i), Tt(e, i));
  }
  function E0(e) {
    var t = e.memoizedState, i = 0;
    t !== null && (i = t.retryLane), Yd(e, i);
  }
  function C0(e, t) {
    var i = 0;
    switch (e.tag) {
      case 13:
        var o = e.stateNode, l = e.memoizedState;
        l !== null && (i = l.retryLane);
        break;
      case 19:
        o = e.stateNode;
        break;
      default:
        throw Error(s(314));
    }
    o !== null && o.delete(t), Yd(e, i);
  }
  var Qd;
  Qd = function(e, t, i) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || wt.current) kt = !0;
    else {
      if ((e.lanes & i) === 0 && (t.flags & 128) === 0) return kt = !1, h0(e, t, i);
      kt = (e.flags & 131072) !== 0;
    }
    else kt = !1, Ue && (t.flags & 1048576) !== 0 && Mf(t, Is, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var o = t.type;
        Xs(e, t), e = t.pendingProps;
        var l = Dr(t, ct.current);
        zr(t, i), l = qa(null, t, o, e, l, i);
        var c = Ja();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, St(o) ? (c = !0, Ds(t)) : c = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, ba(t), l.updater = Ys, t.stateNode = l, l._reactInternals = t, il(t, o, e, i), t = ll(null, t, o, !0, c, i)) : (t.tag = 0, Ue && c && Va(t), mt(null, t, l, i), t = t.child), t;
      case 16:
        o = t.elementType;
        e: {
          switch (Xs(e, t), e = t.pendingProps, l = o._init, o = l(o._payload), t.type = o, l = t.tag = M0(o), e = Yt(o, e), l) {
            case 0:
              t = al(null, t, o, e, i);
              break e;
            case 1:
              t = Sd(null, t, o, e, i);
              break e;
            case 11:
              t = gd(null, t, o, e, i);
              break e;
            case 14:
              t = yd(null, t, o, Yt(o.type, e), i);
              break e;
          }
          throw Error(s(
            306,
            o,
            ""
          ));
        }
        return t;
      case 0:
        return o = t.type, l = t.pendingProps, l = t.elementType === o ? l : Yt(o, l), al(e, t, o, l, i);
      case 1:
        return o = t.type, l = t.pendingProps, l = t.elementType === o ? l : Yt(o, l), Sd(e, t, o, l, i);
      case 3:
        e: {
          if (kd(t), e === null) throw Error(s(387));
          o = t.pendingProps, c = t.memoizedState, l = c.element, Ff(e, t), Us(t, o, null, i);
          var p = t.memoizedState;
          if (o = p.element, c.isDehydrated) if (c = { element: o, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
            l = Br(Error(s(423)), t), t = Pd(e, t, o, i, l);
            break e;
          } else if (o !== l) {
            l = Br(Error(s(424)), t), t = Pd(e, t, o, i, l);
            break e;
          } else for (Rt = Ln(t.stateNode.containerInfo.firstChild), Mt = t, Ue = !0, Gt = null, i = If(t, null, o, i), t.child = i; i; ) i.flags = i.flags & -3 | 4096, i = i.sibling;
          else {
            if (Ir(), o === l) {
              t = wn(e, t, i);
              break e;
            }
            mt(e, t, o, i);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Bf(t), e === null && Fa(t), o = t.type, l = t.pendingProps, c = e !== null ? e.memoizedProps : null, p = l.children, Ma(o, l) ? p = null : c !== null && Ma(o, c) && (t.flags |= 32), wd(e, t), mt(e, t, p, i), t.child;
      case 6:
        return e === null && Fa(t), null;
      case 13:
        return Td(e, t, i);
      case 4:
        return $a(t, t.stateNode.containerInfo), o = t.pendingProps, e === null ? t.child = _r(t, null, o, i) : mt(e, t, o, i), t.child;
      case 11:
        return o = t.type, l = t.pendingProps, l = t.elementType === o ? l : Yt(o, l), gd(e, t, o, l, i);
      case 7:
        return mt(e, t, t.pendingProps, i), t.child;
      case 8:
        return mt(e, t, t.pendingProps.children, i), t.child;
      case 12:
        return mt(e, t, t.pendingProps.children, i), t.child;
      case 10:
        e: {
          if (o = t.type._context, l = t.pendingProps, c = t.memoizedProps, p = l.value, ze(zs, o._currentValue), o._currentValue = p, c !== null) if (Kt(c.value, p)) {
            if (c.children === l.children && !wt.current) {
              t = wn(e, t, i);
              break e;
            }
          } else for (c = t.child, c !== null && (c.return = t); c !== null; ) {
            var w = c.dependencies;
            if (w !== null) {
              p = c.child;
              for (var k = w.firstContext; k !== null; ) {
                if (k.context === o) {
                  if (c.tag === 1) {
                    k = xn(-1, i & -i), k.tag = 2;
                    var M = c.updateQueue;
                    if (M !== null) {
                      M = M.shared;
                      var V = M.pending;
                      V === null ? k.next = k : (k.next = V.next, V.next = k), M.pending = k;
                    }
                  }
                  c.lanes |= i, k = c.alternate, k !== null && (k.lanes |= i), Ha(
                    c.return,
                    i,
                    t
                  ), w.lanes |= i;
                  break;
                }
                k = k.next;
              }
            } else if (c.tag === 10) p = c.type === t.type ? null : c.child;
            else if (c.tag === 18) {
              if (p = c.return, p === null) throw Error(s(341));
              p.lanes |= i, w = p.alternate, w !== null && (w.lanes |= i), Ha(p, i, t), p = c.sibling;
            } else p = c.child;
            if (p !== null) p.return = c;
            else for (p = c; p !== null; ) {
              if (p === t) {
                p = null;
                break;
              }
              if (c = p.sibling, c !== null) {
                c.return = p.return, p = c;
                break;
              }
              p = p.return;
            }
            c = p;
          }
          mt(e, t, l.children, i), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, o = t.pendingProps.children, zr(t, i), l = zt(l), o = o(l), t.flags |= 1, mt(e, t, o, i), t.child;
      case 14:
        return o = t.type, l = Yt(o, t.pendingProps), l = Yt(o.type, l), yd(e, t, o, l, i);
      case 15:
        return vd(e, t, t.type, t.pendingProps, i);
      case 17:
        return o = t.type, l = t.pendingProps, l = t.elementType === o ? l : Yt(o, l), Xs(e, t), t.tag = 1, St(o) ? (e = !0, Ds(t)) : e = !1, zr(t, i), ud(t, o, l), il(t, o, l, i), ll(null, t, o, !0, e, i);
      case 19:
        return Cd(e, t, i);
      case 22:
        return xd(e, t, i);
    }
    throw Error(s(156, t.tag));
  };
  function Xd(e, t) {
    return Mc(e, t);
  }
  function A0(e, t, i, o) {
    this.tag = e, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = o, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ut(e, t, i, o) {
    return new A0(e, t, i, o);
  }
  function Ml(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function M0(e) {
    if (typeof e == "function") return Ml(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Pe) return 11;
      if (e === Ne) return 14;
    }
    return 2;
  }
  function Hn(e, t) {
    var i = e.alternate;
    return i === null ? (i = Ut(e.tag, t, e.key, e.mode), i.elementType = e.elementType, i.type = e.type, i.stateNode = e.stateNode, i.alternate = e, e.alternate = i) : (i.pendingProps = t, i.type = e.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = e.flags & 14680064, i.childLanes = e.childLanes, i.lanes = e.lanes, i.child = e.child, i.memoizedProps = e.memoizedProps, i.memoizedState = e.memoizedState, i.updateQueue = e.updateQueue, t = e.dependencies, i.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, i.sibling = e.sibling, i.index = e.index, i.ref = e.ref, i;
  }
  function ao(e, t, i, o, l, c) {
    var p = 2;
    if (o = e, typeof e == "function") Ml(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case Q:
        return ar(i.children, l, c, t);
      case ee:
        p = 8, l |= 8;
        break;
      case Se:
        return e = Ut(12, i, t, l | 2), e.elementType = Se, e.lanes = c, e;
      case Re:
        return e = Ut(13, i, t, l), e.elementType = Re, e.lanes = c, e;
      case me:
        return e = Ut(19, i, t, l), e.elementType = me, e.lanes = c, e;
      case je:
        return lo(i, l, c, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case te:
            p = 10;
            break e;
          case ye:
            p = 9;
            break e;
          case Pe:
            p = 11;
            break e;
          case Ne:
            p = 14;
            break e;
          case Te:
            p = 16, o = null;
            break e;
        }
        throw Error(s(130, e == null ? e : typeof e, ""));
    }
    return t = Ut(p, i, t, l), t.elementType = e, t.type = o, t.lanes = c, t;
  }
  function ar(e, t, i, o) {
    return e = Ut(7, e, o, t), e.lanes = i, e;
  }
  function lo(e, t, i, o) {
    return e = Ut(22, e, o, t), e.elementType = je, e.lanes = i, e.stateNode = { isHidden: !1 }, e;
  }
  function Rl(e, t, i) {
    return e = Ut(6, e, null, t), e.lanes = i, e;
  }
  function jl(e, t, i) {
    return t = Ut(4, e.children !== null ? e.children : [], e.key, t), t.lanes = i, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function R0(e, t, i, o, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = ra(0), this.expirationTimes = ra(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ra(0), this.identifierPrefix = o, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Ll(e, t, i, o, l, c, p, w, k) {
    return e = new R0(e, t, i, w, k), t === 1 ? (t = 1, c === !0 && (t |= 8)) : t = 0, c = Ut(3, null, null, t), e.current = c, c.stateNode = e, c.memoizedState = { element: o, isDehydrated: i, cache: null, transitions: null, pendingSuspenseBoundaries: null }, ba(c), e;
  }
  function j0(e, t, i) {
    var o = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: fe, key: o == null ? null : "" + o, children: e, containerInfo: t, implementation: i };
  }
  function qd(e) {
    if (!e) return Nn;
    e = e._reactInternals;
    e: {
      if (Qn(e) !== e || e.tag !== 1) throw Error(s(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (St(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(s(171));
    }
    if (e.tag === 1) {
      var i = e.type;
      if (St(i)) return Ef(e, i, t);
    }
    return t;
  }
  function Jd(e, t, i, o, l, c, p, w, k) {
    return e = Ll(i, o, !0, e, l, c, p, w, k), e.context = qd(null), i = e.current, o = gt(), l = Bn(i), c = xn(o, l), c.callback = t ?? null, _n(i, c, l), e.current.lanes = l, ui(e, l, o), Tt(e, o), e;
  }
  function uo(e, t, i, o) {
    var l = t.current, c = gt(), p = Bn(l);
    return i = qd(i), t.context === null ? t.context = i : t.pendingContext = i, t = xn(c, p), t.payload = { element: e }, o = o === void 0 ? null : o, o !== null && (t.callback = o), e = _n(l, t, p), e !== null && (qt(e, l, p, c), Bs(e, l, p)), p;
  }
  function co(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Zd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var i = e.retryLane;
      e.retryLane = i !== 0 && i < t ? i : t;
    }
  }
  function Dl(e, t) {
    Zd(e, t), (e = e.alternate) && Zd(e, t);
  }
  function L0() {
    return null;
  }
  var eh = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Nl(e) {
    this._internalRoot = e;
  }
  fo.prototype.render = Nl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    uo(e, t, null, null);
  }, fo.prototype.unmount = Nl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      ir(function() {
        uo(null, e, null, null);
      }), t[pn] = null;
    }
  };
  function fo(e) {
    this._internalRoot = e;
  }
  fo.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = _c();
      e = { blockedOn: null, target: e, priority: t };
      for (var i = 0; i < Mn.length && t !== 0 && t < Mn[i].priority; i++) ;
      Mn.splice(i, 0, e), i === 0 && Oc(e);
    }
  };
  function Vl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function ho(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function th() {
  }
  function D0(e, t, i, o, l) {
    if (l) {
      if (typeof o == "function") {
        var c = o;
        o = function() {
          var M = co(p);
          c.call(M);
        };
      }
      var p = Jd(t, o, e, 0, null, !1, !1, "", th);
      return e._reactRootContainer = p, e[pn] = p.current, Pi(e.nodeType === 8 ? e.parentNode : e), ir(), p;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof o == "function") {
      var w = o;
      o = function() {
        var M = co(k);
        w.call(M);
      };
    }
    var k = Ll(e, 0, !1, null, null, !1, !1, "", th);
    return e._reactRootContainer = k, e[pn] = k.current, Pi(e.nodeType === 8 ? e.parentNode : e), ir(function() {
      uo(t, k, i, o);
    }), k;
  }
  function po(e, t, i, o, l) {
    var c = i._reactRootContainer;
    if (c) {
      var p = c;
      if (typeof l == "function") {
        var w = l;
        l = function() {
          var k = co(p);
          w.call(k);
        };
      }
      uo(t, p, e, l);
    } else p = D0(i, t, e, l, o);
    return co(p);
  }
  Vc = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var i = li(t.pendingLanes);
          i !== 0 && (ia(t, i | 1), Tt(t, Ke()), (Ce & 6) === 0 && (Wr = Ke() + 500, Vn()));
        }
        break;
      case 13:
        ir(function() {
          var o = vn(e, 1);
          if (o !== null) {
            var l = gt();
            qt(o, e, 1, l);
          }
        }), Dl(e, 1);
    }
  }, sa = function(e) {
    if (e.tag === 13) {
      var t = vn(e, 134217728);
      if (t !== null) {
        var i = gt();
        qt(t, e, 134217728, i);
      }
      Dl(e, 134217728);
    }
  }, Ic = function(e) {
    if (e.tag === 13) {
      var t = Bn(e), i = vn(e, t);
      if (i !== null) {
        var o = gt();
        qt(i, e, t, o);
      }
      Dl(e, t);
    }
  }, _c = function() {
    return De;
  }, Fc = function(e, t) {
    var i = De;
    try {
      return De = e, t();
    } finally {
      De = i;
    }
  }, qo = function(e, t, i) {
    switch (t) {
      case "input":
        if (Ye(e, i), t = i.name, i.type === "radio" && t != null) {
          for (i = e; i.parentNode; ) i = i.parentNode;
          for (i = i.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < i.length; t++) {
            var o = i[t];
            if (o !== e && o.form === e.form) {
              var l = js(o);
              if (!l) throw Error(s(90));
              oe(o), Ye(o, l);
            }
          }
        }
        break;
      case "textarea":
        os(e, i);
        break;
      case "select":
        t = i.value, t != null && rn(e, !!i.multiple, t, !1);
    }
  }, Sc = El, kc = ir;
  var N0 = { usingClientEntryPoint: !1, Events: [Ci, jr, js, xc, wc, El] }, Bi = { findFiberByHostInstance: Xn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, V0 = { bundleType: Bi.bundleType, version: Bi.version, rendererPackageName: Bi.rendererPackageName, rendererConfig: Bi.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: z.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Cc(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Bi.findFiberByHostInstance || L0, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var mo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!mo.isDisabled && mo.supportsFiber) try {
      fs = mo.inject(V0), sn = mo;
    } catch {
    }
  }
  return Et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = N0, Et.createPortal = function(e, t) {
    var i = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Vl(t)) throw Error(s(200));
    return j0(e, t, null, i);
  }, Et.createRoot = function(e, t) {
    if (!Vl(e)) throw Error(s(299));
    var i = !1, o = "", l = eh;
    return t != null && (t.unstable_strictMode === !0 && (i = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Ll(e, 1, !1, null, null, i, !1, o, l), e[pn] = t.current, Pi(e.nodeType === 8 ? e.parentNode : e), new Nl(t);
  }, Et.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = Cc(t), e = e === null ? null : e.stateNode, e;
  }, Et.flushSync = function(e) {
    return ir(e);
  }, Et.hydrate = function(e, t, i) {
    if (!ho(t)) throw Error(s(200));
    return po(null, e, t, !0, i);
  }, Et.hydrateRoot = function(e, t, i) {
    if (!Vl(e)) throw Error(s(405));
    var o = i != null && i.hydratedSources || null, l = !1, c = "", p = eh;
    if (i != null && (i.unstable_strictMode === !0 && (l = !0), i.identifierPrefix !== void 0 && (c = i.identifierPrefix), i.onRecoverableError !== void 0 && (p = i.onRecoverableError)), t = Jd(t, null, e, 1, i ?? null, l, !1, c, p), e[pn] = t.current, Pi(e), o) for (e = 0; e < o.length; e++) i = o[e], l = i._getVersion, l = l(i._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [i, l] : t.mutableSourceEagerHydrationData.push(
      i,
      l
    );
    return new fo(t);
  }, Et.render = function(e, t, i) {
    if (!ho(t)) throw Error(s(200));
    return po(null, e, t, !1, i);
  }, Et.unmountComponentAtNode = function(e) {
    if (!ho(e)) throw Error(s(40));
    return e._reactRootContainer ? (ir(function() {
      po(null, null, e, !1, function() {
        e._reactRootContainer = null, e[pn] = null;
      });
    }), !0) : !1;
  }, Et.unstable_batchedUpdates = El, Et.unstable_renderSubtreeIntoContainer = function(e, t, i, o) {
    if (!ho(i)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return po(e, t, i, !1, o);
  }, Et.version = "18.3.1-next-f1338f8080-20240426", Et;
}
var uh;
function H0() {
  if (uh) return Fl.exports;
  uh = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (r) {
        console.error(r);
      }
  }
  return n(), Fl.exports = U0(), Fl.exports;
}
var ch;
function W0() {
  if (ch) return go;
  ch = 1;
  var n = H0();
  return go.createRoot = n.createRoot, go.hydrateRoot = n.hydrateRoot, go;
}
var b0 = W0();
const $p = b.createContext({});
function gr(n) {
  const r = b.useRef(null);
  return r.current === null && (r.current = n()), r.current;
}
const $0 = typeof window < "u", Iu = $0 ? b.useLayoutEffect : b.useEffect, _u = /* @__PURE__ */ b.createContext(null);
function Fu(n, r) {
  n.indexOf(r) === -1 && n.push(r);
}
function Lo(n, r) {
  const s = n.indexOf(r);
  s > -1 && n.splice(s, 1);
}
const nn = (n, r, s) => s > r ? r : s < n ? n : s;
let bo = () => {
};
const $n = {}, Kp = (n) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n), Gp = (n) => typeof n == "object" && n !== null, Yp = (n) => /^0[^.\s]+$/u.test(n);
// @__NO_SIDE_EFFECTS__
function Qp(n) {
  let r;
  return () => (r === void 0 && (r = n()), r);
}
const Ct = /* @__NO_SIDE_EFFECTS__ */ (n) => n, ns = (...n) => n.reduce((r, s) => (a) => s(r(a))), qr = /* @__NO_SIDE_EFFECTS__ */ (n, r, s) => {
  const a = r - n;
  return a ? (s - n) / a : 1;
};
class zu {
  constructor() {
    this.subscriptions = [];
  }
  add(r) {
    return Fu(this.subscriptions, r), () => Lo(this.subscriptions, r);
  }
  notify(r, s, a) {
    const u = this.subscriptions.length;
    if (u)
      if (u === 1)
        this.subscriptions[0](r, s, a);
      else
        for (let d = 0; d < u; d++) {
          const f = this.subscriptions[d];
          f && f(r, s, a);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const Lt = /* @__NO_SIDE_EFFECTS__ */ (n) => n * 1e3, Ht = /* @__NO_SIDE_EFFECTS__ */ (n) => n / 1e3, Ou = /* @__NO_SIDE_EFFECTS__ */ (n, r) => r ? n * (1e3 / r) : 0, Xp = (n, r, s) => (((1 - 3 * s + 3 * r) * n + (3 * s - 6 * r)) * n + 3 * r) * n, K0 = 1e-7, G0 = 12;
function Y0(n, r, s, a, u) {
  let d, f, h = 0;
  do
    f = r + (s - r) / 2, d = Xp(f, a, u) - n, d > 0 ? s = f : r = f;
  while (Math.abs(d) > K0 && ++h < G0);
  return f;
}
// @__NO_SIDE_EFFECTS__
function rs(n, r, s, a) {
  if (n === r && s === a)
    return Ct;
  const u = (d) => Y0(d, 0, 1, n, s);
  return (d) => d === 0 || d === 1 ? d : Xp(u(d), r, a);
}
const qp = /* @__NO_SIDE_EFFECTS__ */ (n) => (r) => r <= 0.5 ? n(2 * r) / 2 : (2 - n(2 * (1 - r))) / 2, Jp = /* @__NO_SIDE_EFFECTS__ */ (n) => (r) => 1 - n(1 - r), Zp = /* @__PURE__ */ rs(0.33, 1.53, 0.69, 0.99), Bu = /* @__PURE__ */ Jp(Zp), em = /* @__PURE__ */ qp(Bu), tm = (n) => n >= 1 ? 1 : (n *= 2) < 1 ? 0.5 * Bu(n) : 0.5 * (2 - Math.pow(2, -10 * (n - 1))), Uu = (n) => 1 - Math.sin(Math.acos(n)), nm = /* @__PURE__ */ Jp(Uu), rm = /* @__PURE__ */ qp(Uu), Q0 = /* @__PURE__ */ rs(0.42, 0, 1, 1), X0 = /* @__PURE__ */ rs(0, 0, 0.58, 1), im = /* @__PURE__ */ rs(0.42, 0, 0.58, 1), q0 = /* @__NO_SIDE_EFFECTS__ */ (n) => Array.isArray(n) && typeof n[0] != "number", sm = /* @__NO_SIDE_EFFECTS__ */ (n) => Array.isArray(n) && typeof n[0] == "number", J0 = {
  linear: Ct,
  easeIn: Q0,
  easeInOut: im,
  easeOut: X0,
  circIn: Uu,
  circInOut: rm,
  circOut: nm,
  backIn: Bu,
  backInOut: em,
  backOut: Zp,
  anticipate: tm
}, Z0 = (n) => typeof n == "string", fh = (n) => {
  if (/* @__PURE__ */ sm(n)) {
    bo(n.length === 4);
    const [r, s, a, u] = n;
    return /* @__PURE__ */ rs(r, s, a, u);
  } else if (Z0(n))
    return J0[n];
  return n;
}, yo = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function ev(n) {
  let r = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), a = !1, u = !1;
  const d = /* @__PURE__ */ new WeakSet();
  let f = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function h(g) {
    d.has(g) && (m.schedule(g), n()), g(f);
  }
  const m = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (g, y = !1, x = !1) => {
      const R = x && a ? r : s;
      return y && d.add(g), R.add(g), g;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (g) => {
      s.delete(g), d.delete(g);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (g) => {
      if (f = g, a) {
        u = !0;
        return;
      }
      a = !0;
      const y = r;
      r = s, s = y, r.forEach(h), r.clear(), a = !1, u && (u = !1, m.process(g));
    }
  };
  return m;
}
const tv = 40;
function om(n, r) {
  let s = !1, a = !0;
  const u = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, d = () => s = !0, f = yo.reduce((U, z) => (U[z] = ev(d), U), {}), { setup: h, read: m, resolveKeyframes: g, preUpdate: y, update: x, preRender: S, render: R, postRender: A } = f, j = () => {
    const U = $n.useManualTiming, z = U ? u.timestamp : performance.now();
    s = !1, U || (u.delta = a ? 1e3 / 60 : Math.max(Math.min(z - u.timestamp, tv), 1)), u.timestamp = z, u.isProcessing = !0, h.process(u), m.process(u), g.process(u), y.process(u), x.process(u), S.process(u), R.process(u), A.process(u), u.isProcessing = !1, s && r && (a = !1, n(j));
  }, L = () => {
    s = !0, a = !0, u.isProcessing || n(j);
  };
  return { schedule: yo.reduce((U, z) => {
    const X = f[z];
    return U[z] = (fe, Q = !1, ee = !1) => (s || L(), X.schedule(fe, Q, ee)), U;
  }, {}), cancel: (U) => {
    for (let z = 0; z < yo.length; z++)
      f[yo[z]].cancel(U);
  }, state: u, steps: f };
}
const { schedule: Ae, cancel: Wt, state: it, steps: Bl } = /* @__PURE__ */ om(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Ct, !0);
let ko;
function nv() {
  ko = void 0;
}
const vt = {
  now: () => (ko === void 0 && vt.set(it.isProcessing || $n.useManualTiming ? it.timestamp : performance.now()), ko),
  set: (n) => {
    ko = n, queueMicrotask(nv);
  }
}, am = (n) => (r) => typeof r == "string" && r.startsWith(n), lm = /* @__PURE__ */ am("--"), rv = /* @__PURE__ */ am("var(--"), Hu = (n) => rv(n) ? iv.test(n.split("/*")[0].trim()) : !1, iv = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function dh(n) {
  return typeof n != "string" ? !1 : n.split("/*")[0].includes("var(--");
}
const ei = {
  test: (n) => typeof n == "number",
  parse: parseFloat,
  transform: (n) => n
}, qi = {
  ...ei,
  transform: (n) => nn(0, 1, n)
}, vo = {
  ...ei,
  default: 1
}, Ki = (n) => Math.round(n * 1e5) / 1e5, Wu = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function sv(n) {
  return n == null;
}
const ov = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, bu = (n, r) => (s) => !!(typeof s == "string" && ov.test(s) && s.startsWith(n) || r && !sv(s) && Object.prototype.hasOwnProperty.call(s, r)), um = (n, r, s) => (a) => {
  if (typeof a != "string")
    return a;
  const [u, d, f, h] = a.match(Wu);
  return {
    [n]: parseFloat(u),
    [r]: parseFloat(d),
    [s]: parseFloat(f),
    alpha: h !== void 0 ? parseFloat(h) : 1
  };
}, av = (n) => nn(0, 255, n), Ul = {
  ...ei,
  transform: (n) => Math.round(av(n))
}, fr = {
  test: /* @__PURE__ */ bu("rgb", "red"),
  parse: /* @__PURE__ */ um("red", "green", "blue"),
  transform: ({ red: n, green: r, blue: s, alpha: a = 1 }) => "rgba(" + Ul.transform(n) + ", " + Ul.transform(r) + ", " + Ul.transform(s) + ", " + Ki(qi.transform(a)) + ")"
};
function lv(n) {
  let r = "", s = "", a = "", u = "";
  return n.length > 5 ? (r = n.substring(1, 3), s = n.substring(3, 5), a = n.substring(5, 7), u = n.substring(7, 9)) : (r = n.substring(1, 2), s = n.substring(2, 3), a = n.substring(3, 4), u = n.substring(4, 5), r += r, s += s, a += a, u += u), {
    red: parseInt(r, 16),
    green: parseInt(s, 16),
    blue: parseInt(a, 16),
    alpha: u ? parseInt(u, 16) / 255 : 1
  };
}
const ou = {
  test: /* @__PURE__ */ bu("#"),
  parse: lv,
  transform: fr.transform
}, is = /* @__NO_SIDE_EFFECTS__ */ (n) => ({
  test: (r) => typeof r == "string" && r.endsWith(n) && r.split(" ").length === 1,
  parse: parseFloat,
  transform: (r) => `${r}${n}`
}), kn = /* @__PURE__ */ is("deg"), dn = /* @__PURE__ */ is("%"), Z = /* @__PURE__ */ is("px"), uv = /* @__PURE__ */ is("vh"), cv = /* @__PURE__ */ is("vw"), hh = {
  ...dn,
  parse: (n) => dn.parse(n) / 100,
  transform: (n) => dn.transform(n * 100)
}, Gr = {
  test: /* @__PURE__ */ bu("hsl", "hue"),
  parse: /* @__PURE__ */ um("hue", "saturation", "lightness"),
  transform: ({ hue: n, saturation: r, lightness: s, alpha: a = 1 }) => "hsla(" + Math.round(n) + ", " + dn.transform(Ki(r)) + ", " + dn.transform(Ki(s)) + ", " + Ki(qi.transform(a)) + ")"
}, Xe = {
  test: (n) => fr.test(n) || ou.test(n) || Gr.test(n),
  parse: (n) => fr.test(n) ? fr.parse(n) : Gr.test(n) ? Gr.parse(n) : ou.parse(n),
  transform: (n) => typeof n == "string" ? n : n.hasOwnProperty("red") ? fr.transform(n) : Gr.transform(n),
  getAnimatableNone: (n) => {
    const r = Xe.parse(n);
    return r.alpha = 0, Xe.transform(r);
  }
}, fv = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function dv(n) {
  return isNaN(n) && typeof n == "string" && (n.match(Wu)?.length || 0) + (n.match(fv)?.length || 0) > 0;
}
const cm = "number", fm = "color", hv = "var", pv = "var(", ph = "${}", mv = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Jr(n) {
  const r = n.toString(), s = [], a = {
    color: [],
    number: [],
    var: []
  }, u = [];
  let d = 0;
  const h = r.replace(mv, (m) => (Xe.test(m) ? (a.color.push(d), u.push(fm), s.push(Xe.parse(m))) : m.startsWith(pv) ? (a.var.push(d), u.push(hv), s.push(m)) : (a.number.push(d), u.push(cm), s.push(parseFloat(m))), ++d, ph)).split(ph);
  return { values: s, split: h, indexes: a, types: u };
}
function gv(n) {
  return Jr(n).values;
}
function dm({ split: n, types: r }) {
  const s = n.length;
  return (a) => {
    let u = "";
    for (let d = 0; d < s; d++)
      if (u += n[d], a[d] !== void 0) {
        const f = r[d];
        f === cm ? u += Ki(a[d]) : f === fm ? u += Xe.transform(a[d]) : u += a[d];
      }
    return u;
  };
}
function yv(n) {
  return dm(Jr(n));
}
const vv = (n) => typeof n == "number" ? 0 : Xe.test(n) ? Xe.getAnimatableNone(n) : n, xv = (n, r) => typeof n == "number" ? r?.trim().endsWith("/") ? n : 0 : vv(n);
function wv(n) {
  const r = Jr(n);
  return dm(r)(r.values.map((a, u) => xv(a, r.split[u])));
}
const tn = {
  test: dv,
  parse: gv,
  createTransformer: yv,
  getAnimatableNone: wv
};
function Hl(n, r, s) {
  return s < 0 && (s += 1), s > 1 && (s -= 1), s < 1 / 6 ? n + (r - n) * 6 * s : s < 1 / 2 ? r : s < 2 / 3 ? n + (r - n) * (2 / 3 - s) * 6 : n;
}
function Sv({ hue: n, saturation: r, lightness: s, alpha: a }) {
  n /= 360, r /= 100, s /= 100;
  let u = 0, d = 0, f = 0;
  if (!r)
    u = d = f = s;
  else {
    const h = s < 0.5 ? s * (1 + r) : s + r - s * r, m = 2 * s - h;
    u = Hl(m, h, n + 1 / 3), d = Hl(m, h, n), f = Hl(m, h, n - 1 / 3);
  }
  return {
    red: Math.round(u * 255),
    green: Math.round(d * 255),
    blue: Math.round(f * 255),
    alpha: a
  };
}
function Do(n, r) {
  return (s) => s > 0 ? r : n;
}
const Ie = (n, r, s) => n + (r - n) * s, Wl = (n, r, s) => {
  const a = n * n, u = s * (r * r - a) + a;
  return u < 0 ? 0 : Math.sqrt(u);
}, kv = [ou, fr, Gr], Pv = (n) => kv.find((r) => r.test(n));
function mh(n) {
  const r = Pv(n);
  if (!r)
    return !1;
  let s = r.parse(n);
  return r === Gr && (s = Sv(s)), s;
}
const gh = (n, r) => {
  const s = mh(n), a = mh(r);
  if (!s || !a)
    return Do(n, r);
  const u = { ...s };
  return (d) => (u.red = Wl(s.red, a.red, d), u.green = Wl(s.green, a.green, d), u.blue = Wl(s.blue, a.blue, d), u.alpha = Ie(s.alpha, a.alpha, d), fr.transform(u));
}, au = /* @__PURE__ */ new Set(["none", "hidden"]);
function Tv(n, r) {
  return au.has(n) ? (s) => s <= 0 ? n : r : (s) => s >= 1 ? r : n;
}
function Ev(n, r) {
  return (s) => Ie(n, r, s);
}
function $u(n) {
  return typeof n == "number" ? Ev : typeof n == "string" ? Hu(n) ? Do : Xe.test(n) ? gh : Mv : Array.isArray(n) ? hm : typeof n == "object" ? Xe.test(n) ? gh : Cv : Do;
}
function hm(n, r) {
  const s = [...n], a = s.length, u = n.map((d, f) => $u(d)(d, r[f]));
  return (d) => {
    for (let f = 0; f < a; f++)
      s[f] = u[f](d);
    return s;
  };
}
function Cv(n, r) {
  const s = { ...n, ...r }, a = {};
  for (const u in s)
    n[u] !== void 0 && r[u] !== void 0 && (a[u] = $u(n[u])(n[u], r[u]));
  return (u) => {
    for (const d in a)
      s[d] = a[d](u);
    return s;
  };
}
function Av(n, r) {
  const s = [], a = { color: 0, var: 0, number: 0 };
  for (let u = 0; u < r.values.length; u++) {
    const d = r.types[u], f = n.indexes[d][a[d]], h = n.values[f] ?? 0;
    s[u] = h, a[d]++;
  }
  return s;
}
const Mv = (n, r) => {
  const s = tn.createTransformer(r), a = Jr(n), u = Jr(r);
  return a.indexes.var.length === u.indexes.var.length && a.indexes.color.length === u.indexes.color.length && a.indexes.number.length >= u.indexes.number.length ? au.has(n) && !u.values.length || au.has(r) && !a.values.length ? Tv(n, r) : ns(hm(Av(a, u), u.values), s) : Do(n, r);
};
function pm(n, r, s) {
  return typeof n == "number" && typeof r == "number" && typeof s == "number" ? Ie(n, r, s) : $u(n)(n, r);
}
const Rv = (n) => {
  const r = ({ timestamp: s }) => n(s);
  return {
    start: (s = !0) => Ae.update(r, s),
    stop: () => Wt(r),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => it.isProcessing ? it.timestamp : vt.now()
  };
}, mm = (n, r, s = 10) => {
  let a = "";
  const u = Math.max(Math.round(r / s), 2);
  for (let d = 0; d < u; d++)
    a += Math.round(n(d / (u - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${a.substring(0, a.length - 2)})`;
}, No = 2e4;
function Ku(n) {
  let r = 0;
  const s = 50;
  let a = n.next(r);
  for (; !a.done && r < No; )
    r += s, a = n.next(r);
  return r >= No ? 1 / 0 : r;
}
function jv(n, r = 100, s) {
  const a = s({ ...n, keyframes: [0, r] }), u = Math.min(Ku(a), No);
  return {
    type: "keyframes",
    ease: (d) => a.next(u * d).value / r,
    duration: /* @__PURE__ */ Ht(u)
  };
}
const $e = {
  // Default spring physics
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  // Default duration/bounce-based options
  duration: 800,
  // in ms
  bounce: 0.3,
  visualDuration: 0.3,
  // in seconds
  // Rest thresholds
  restSpeed: {
    granular: 0.01,
    default: 2
  },
  restDelta: {
    granular: 5e-3,
    default: 0.5
  },
  // Limits
  minDuration: 0.01,
  // in seconds
  maxDuration: 10,
  // in seconds
  minDamping: 0.05,
  maxDamping: 1
};
function lu(n, r) {
  return n * Math.sqrt(1 - r * r);
}
const Lv = 12;
function Dv(n, r, s) {
  let a = s;
  for (let u = 1; u < Lv; u++)
    a = a - n(a) / r(a);
  return a;
}
const bl = 1e-3;
function Nv({ duration: n = $e.duration, bounce: r = $e.bounce, velocity: s = $e.velocity, mass: a = $e.mass }) {
  let u, d, f = 1 - r;
  f = nn($e.minDamping, $e.maxDamping, f), n = nn($e.minDuration, $e.maxDuration, /* @__PURE__ */ Ht(n)), f < 1 ? (u = (g) => {
    const y = g * f, x = y * n, S = y - s, R = lu(g, f), A = Math.exp(-x);
    return bl - S / R * A;
  }, d = (g) => {
    const x = g * f * n, S = x * s + s, R = Math.pow(f, 2) * Math.pow(g, 2) * n, A = Math.exp(-x), j = lu(Math.pow(g, 2), f);
    return (-u(g) + bl > 0 ? -1 : 1) * ((S - R) * A) / j;
  }) : (u = (g) => {
    const y = Math.exp(-g * n), x = (g - s) * n + 1;
    return -bl + y * x;
  }, d = (g) => {
    const y = Math.exp(-g * n), x = (s - g) * (n * n);
    return y * x;
  });
  const h = 5 / n, m = Dv(u, d, h);
  if (n = /* @__PURE__ */ Lt(n), isNaN(m))
    return {
      stiffness: $e.stiffness,
      damping: $e.damping,
      duration: n
    };
  {
    const g = Math.pow(m, 2) * a;
    return {
      stiffness: g,
      damping: f * 2 * Math.sqrt(a * g),
      duration: n
    };
  }
}
const Vv = ["duration", "bounce"], Iv = ["stiffness", "damping", "mass"];
function yh(n, r) {
  return r.some((s) => n[s] !== void 0);
}
function _v(n) {
  let r = {
    velocity: $e.velocity,
    stiffness: $e.stiffness,
    damping: $e.damping,
    mass: $e.mass,
    isResolvedFromDuration: !1,
    ...n
  };
  if (!yh(n, Iv) && yh(n, Vv))
    if (r.velocity = 0, n.visualDuration) {
      const s = n.visualDuration, a = 2 * Math.PI / (s * 1.2), u = a * a, d = 2 * nn(0.05, 1, 1 - (n.bounce || 0)) * Math.sqrt(u);
      r = {
        ...r,
        mass: $e.mass,
        stiffness: u,
        damping: d
      };
    } else {
      const s = Nv({ ...n, velocity: 0 });
      r = {
        ...r,
        ...s,
        mass: $e.mass
      }, r.isResolvedFromDuration = !0;
    }
  return r;
}
function Vo(n = $e.visualDuration, r = $e.bounce) {
  const s = typeof n != "object" ? {
    visualDuration: n,
    keyframes: [0, 1],
    bounce: r
  } : n;
  let { restSpeed: a, restDelta: u } = s;
  const d = s.keyframes[0], f = s.keyframes[s.keyframes.length - 1], h = { done: !1, value: d }, { stiffness: m, damping: g, mass: y, duration: x, velocity: S, isResolvedFromDuration: R } = _v({
    ...s,
    velocity: -/* @__PURE__ */ Ht(s.velocity || 0)
  }), A = S || 0, j = g / (2 * Math.sqrt(m * y)), L = f - d, _ = /* @__PURE__ */ Ht(Math.sqrt(m / y)), O = Math.abs(L) < 5;
  a || (a = O ? $e.restSpeed.granular : $e.restSpeed.default), u || (u = O ? $e.restDelta.granular : $e.restDelta.default);
  let U, z, X, fe, Q, ee;
  if (j < 1)
    X = lu(_, j), fe = (A + j * _ * L) / X, U = (te) => {
      const ye = Math.exp(-j * _ * te);
      return f - ye * (fe * Math.sin(X * te) + L * Math.cos(X * te));
    }, Q = j * _ * fe + L * X, ee = j * _ * L - fe * X, z = (te) => Math.exp(-j * _ * te) * (Q * Math.sin(X * te) + ee * Math.cos(X * te));
  else if (j === 1) {
    U = (ye) => f - Math.exp(-_ * ye) * (L + (A + _ * L) * ye);
    const te = A + _ * L;
    z = (ye) => Math.exp(-_ * ye) * (_ * te * ye - A);
  } else {
    const te = _ * Math.sqrt(j * j - 1);
    U = (me) => {
      const Ne = Math.exp(-j * _ * me), Te = Math.min(te * me, 300);
      return f - Ne * ((A + j * _ * L) * Math.sinh(Te) + te * L * Math.cosh(Te)) / te;
    };
    const ye = (A + j * _ * L) / te, Pe = j * _ * ye - L * te, Re = j * _ * L - ye * te;
    z = (me) => {
      const Ne = Math.exp(-j * _ * me), Te = Math.min(te * me, 300);
      return Ne * (Pe * Math.sinh(Te) + Re * Math.cosh(Te));
    };
  }
  const Se = {
    calculatedDuration: R && x || null,
    velocity: (te) => /* @__PURE__ */ Lt(z(te)),
    next: (te) => {
      if (!R && j < 1) {
        const Pe = Math.exp(-j * _ * te), Re = Math.sin(X * te), me = Math.cos(X * te), Ne = f - Pe * (fe * Re + L * me), Te = /* @__PURE__ */ Lt(Pe * (Q * Re + ee * me));
        return h.done = Math.abs(Te) <= a && Math.abs(f - Ne) <= u, h.value = h.done ? f : Ne, h;
      }
      const ye = U(te);
      if (R)
        h.done = te >= x;
      else {
        const Pe = /* @__PURE__ */ Lt(z(te));
        h.done = Math.abs(Pe) <= a && Math.abs(f - ye) <= u;
      }
      return h.value = h.done ? f : ye, h;
    },
    toString: () => {
      const te = Math.min(Ku(Se), No), ye = mm((Pe) => Se.next(te * Pe).value, te, 30);
      return te + "ms " + ye;
    },
    toTransition: () => {
    }
  };
  return Se;
}
Vo.applyToOptions = (n) => {
  const r = jv(n, 100, Vo);
  return n.ease = r.ease, n.duration = /* @__PURE__ */ Lt(r.duration), n.type = "keyframes", n;
};
const Fv = 5;
function gm(n, r, s) {
  const a = Math.max(r - Fv, 0);
  return /* @__PURE__ */ Ou(s - n(a), r - a);
}
function uu({ keyframes: n, velocity: r = 0, power: s = 0.8, timeConstant: a = 325, bounceDamping: u = 10, bounceStiffness: d = 500, modifyTarget: f, min: h, max: m, restDelta: g = 0.5, restSpeed: y }) {
  const x = n[0], S = {
    done: !1,
    value: x
  }, R = (ee) => h !== void 0 && ee < h || m !== void 0 && ee > m, A = (ee) => h === void 0 ? m : m === void 0 || Math.abs(h - ee) < Math.abs(m - ee) ? h : m;
  let j = s * r;
  const L = x + j, _ = f === void 0 ? L : f(L);
  _ !== L && (j = _ - x);
  const O = (ee) => -j * Math.exp(-ee / a), U = (ee) => _ + O(ee), z = (ee) => {
    const Se = O(ee), te = U(ee);
    S.done = Math.abs(Se) <= g, S.value = S.done ? _ : te;
  };
  let X, fe;
  const Q = (ee) => {
    R(S.value) && (X = ee, fe = Vo({
      keyframes: [S.value, A(S.value)],
      velocity: gm(U, ee, S.value),
      // TODO: This should be passing * 1000
      damping: u,
      stiffness: d,
      restDelta: g,
      restSpeed: y
    }));
  };
  return Q(0), {
    calculatedDuration: null,
    next: (ee) => {
      let Se = !1;
      return !fe && X === void 0 && (Se = !0, z(ee), Q(ee)), X !== void 0 && ee >= X ? fe.next(ee - X) : (!Se && z(ee), S);
    }
  };
}
function zv(n, r, s) {
  const a = [], u = s || $n.mix || pm, d = n.length - 1;
  for (let f = 0; f < d; f++) {
    let h = u(n[f], n[f + 1]);
    if (r) {
      const m = Array.isArray(r) ? r[f] || Ct : r;
      h = ns(m, h);
    }
    a.push(h);
  }
  return a;
}
function Gu(n, r, { clamp: s = !0, ease: a, mixer: u } = {}) {
  const d = n.length;
  if (bo(d === r.length), d === 1)
    return () => r[0];
  if (d === 2 && r[0] === r[1])
    return () => r[1];
  const f = n[0] === n[1];
  n[0] > n[d - 1] && (n = [...n].reverse(), r = [...r].reverse());
  const h = zv(r, a, u), m = h.length, g = (y) => {
    if (f && y < n[0])
      return r[0];
    let x = 0;
    if (m > 1)
      for (; x < n.length - 2 && !(y < n[x + 1]); x++)
        ;
    const S = /* @__PURE__ */ qr(n[x], n[x + 1], y);
    return h[x](S);
  };
  return s ? (y) => g(nn(n[0], n[d - 1], y)) : g;
}
function Ov(n, r) {
  const s = n[n.length - 1];
  for (let a = 1; a <= r; a++) {
    const u = /* @__PURE__ */ qr(0, r, a);
    n.push(Ie(s, 1, u));
  }
}
function ym(n) {
  const r = [0];
  return Ov(r, n.length - 1), r;
}
function Bv(n, r) {
  return n.map((s) => s * r);
}
function Uv(n, r) {
  return n.map(() => r || im).splice(0, n.length - 1);
}
function Gi({ duration: n = 300, keyframes: r, times: s, ease: a = "easeInOut" }) {
  const u = /* @__PURE__ */ q0(a) ? a.map(fh) : fh(a), d = {
    done: !1,
    value: r[0]
  }, f = Bv(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    s && s.length === r.length ? s : ym(r),
    n
  ), h = Gu(f, r, {
    ease: Array.isArray(u) ? u : Uv(r, u)
  });
  return {
    calculatedDuration: n,
    next: (m) => (d.value = h(m), d.done = m >= n, d)
  };
}
const Hv = (n) => n !== null;
function $o(n, { repeat: r, repeatType: s = "loop" }, a, u = 1) {
  const d = n.filter(Hv), h = u < 0 || r && s !== "loop" && r % 2 === 1 ? 0 : d.length - 1;
  return !h || a === void 0 ? d[h] : a;
}
const Wv = {
  decay: uu,
  inertia: uu,
  tween: Gi,
  keyframes: Gi,
  spring: Vo
};
function vm(n) {
  typeof n.type == "string" && (n.type = Wv[n.type]);
}
class Yu {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((r) => {
      this.resolve = r;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(r, s) {
    return this.finished.then(r, s);
  }
}
const bv = (n) => n / 100;
class Io extends Yu {
  constructor(r) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      const { motionValue: s } = this.options;
      s && s.updatedAt !== vt.now() && this.tick(vt.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
    }, this.options = r, this.initAnimation(), this.play(), r.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: r } = this;
    vm(r);
    const { type: s = Gi, repeat: a = 0, repeatDelay: u = 0, repeatType: d, velocity: f = 0 } = r;
    let { keyframes: h } = r;
    const m = s || Gi;
    m !== Gi && typeof h[0] != "number" && (this.mixKeyframes = ns(bv, pm(h[0], h[1])), h = [0, 100]);
    const g = m({ ...r, keyframes: h });
    d === "mirror" && (this.mirroredGenerator = m({
      ...r,
      keyframes: [...h].reverse(),
      velocity: -f
    })), g.calculatedDuration === null && (g.calculatedDuration = Ku(g));
    const { calculatedDuration: y } = g;
    this.calculatedDuration = y, this.resolvedDuration = y + u, this.totalDuration = this.resolvedDuration * (a + 1) - u, this.generator = g;
  }
  updateTime(r) {
    const s = Math.round(r - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = s;
  }
  tick(r, s = !1) {
    const { generator: a, totalDuration: u, mixKeyframes: d, mirroredGenerator: f, resolvedDuration: h, calculatedDuration: m } = this;
    if (this.startTime === null)
      return a.next(0);
    const { delay: g = 0, keyframes: y, repeat: x, repeatType: S, repeatDelay: R, type: A, onUpdate: j, finalKeyframe: L } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, r) : this.speed < 0 && (this.startTime = Math.min(r - u / this.speed, this.startTime)), s ? this.currentTime = r : this.updateTime(r);
    const _ = this.currentTime - g * (this.playbackSpeed >= 0 ? 1 : -1), O = this.playbackSpeed >= 0 ? _ < 0 : _ > u;
    this.currentTime = Math.max(_, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = u);
    let U = this.currentTime, z = a;
    if (x) {
      const ee = Math.min(this.currentTime, u) / h;
      let Se = Math.floor(ee), te = ee % 1;
      !te && ee >= 1 && (te = 1), te === 1 && Se--, Se = Math.min(Se, x + 1), Se % 2 && (S === "reverse" ? (te = 1 - te, R && (te -= R / h)) : S === "mirror" && (z = f)), U = nn(0, 1, te) * h;
    }
    let X;
    O ? (this.delayState.value = y[0], X = this.delayState) : X = z.next(U), d && !O && (X.value = d(X.value));
    let { done: fe } = X;
    !O && m !== null && (fe = this.playbackSpeed >= 0 ? this.currentTime >= u : this.currentTime <= 0);
    const Q = this.holdTime === null && (this.state === "finished" || this.state === "running" && fe);
    return Q && A !== uu && (X.value = $o(y, this.options, L, this.speed)), j && j(X.value), Q && this.finish(), X;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(r, s) {
    return this.finished.then(r, s);
  }
  get duration() {
    return /* @__PURE__ */ Ht(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: r = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Ht(r);
  }
  get time() {
    return /* @__PURE__ */ Ht(this.currentTime);
  }
  set time(r) {
    r = /* @__PURE__ */ Lt(r), this.currentTime = r, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = r : this.driver && (this.startTime = this.driver.now() - r / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = r, this.tick(r));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    const r = this.currentTime;
    if (r <= 0)
      return this.options.velocity || 0;
    if (this.generator.velocity)
      return this.generator.velocity(r);
    const s = this.generator.next(r).value;
    return gm((a) => this.generator.next(a).value, r, s);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(r) {
    const s = this.playbackSpeed !== r;
    s && this.driver && this.updateTime(vt.now()), this.playbackSpeed = r, s && this.driver && (this.time = /* @__PURE__ */ Ht(this.currentTime));
  }
  play() {
    if (this.isStopped)
      return;
    const { driver: r = Rv, startTime: s } = this.options;
    this.driver || (this.driver = r((u) => this.tick(u))), this.options.onPlay?.();
    const a = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = a) : this.holdTime !== null ? this.startTime = a - this.holdTime : this.startTime || (this.startTime = s ?? a), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(vt.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
  }
  cancel() {
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(r) {
    return this.startTime = 0, this.tick(r, !0);
  }
  attachTimeline(r) {
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), r.observe(this);
  }
}
function $v(n) {
  for (let r = 1; r < n.length; r++)
    n[r] ?? (n[r] = n[r - 1]);
}
const dr = (n) => n * 180 / Math.PI, cu = (n) => {
  const r = dr(Math.atan2(n[1], n[0]));
  return fu(r);
}, Kv = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (n) => (Math.abs(n[0]) + Math.abs(n[3])) / 2,
  rotate: cu,
  rotateZ: cu,
  skewX: (n) => dr(Math.atan(n[1])),
  skewY: (n) => dr(Math.atan(n[2])),
  skew: (n) => (Math.abs(n[1]) + Math.abs(n[2])) / 2
}, fu = (n) => (n = n % 360, n < 0 && (n += 360), n), vh = cu, xh = (n) => Math.sqrt(n[0] * n[0] + n[1] * n[1]), wh = (n) => Math.sqrt(n[4] * n[4] + n[5] * n[5]), Gv = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: xh,
  scaleY: wh,
  scale: (n) => (xh(n) + wh(n)) / 2,
  rotateX: (n) => fu(dr(Math.atan2(n[6], n[5]))),
  rotateY: (n) => fu(dr(Math.atan2(-n[2], n[0]))),
  rotateZ: vh,
  rotate: vh,
  skewX: (n) => dr(Math.atan(n[4])),
  skewY: (n) => dr(Math.atan(n[1])),
  skew: (n) => (Math.abs(n[1]) + Math.abs(n[4])) / 2
};
function du(n) {
  return n.includes("scale") ? 1 : 0;
}
function hu(n, r) {
  if (!n || n === "none")
    return du(r);
  const s = n.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let a, u;
  if (s)
    a = Gv, u = s;
  else {
    const h = n.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    a = Kv, u = h;
  }
  if (!u)
    return du(r);
  const d = a[r], f = u[1].split(",").map(Qv);
  return typeof d == "function" ? d(f) : f[d];
}
const Yv = (n, r) => {
  const { transform: s = "none" } = getComputedStyle(n);
  return hu(s, r);
};
function Qv(n) {
  return parseFloat(n.trim());
}
const ti = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], ni = /* @__PURE__ */ new Set([...ti, "pathRotation"]), Sh = (n) => n === ei || n === Z, Xv = /* @__PURE__ */ new Set(["x", "y", "z"]), qv = ti.filter((n) => !Xv.has(n));
function Jv(n) {
  const r = [];
  return qv.forEach((s) => {
    const a = n.getValue(s);
    a !== void 0 && (r.push([s, a.get()]), a.set(s.startsWith("scale") ? 1 : 0));
  }), r;
}
const bn = {
  // Dimensions
  width: ({ x: n }, { paddingLeft: r = "0", paddingRight: s = "0", boxSizing: a }) => {
    const u = n.max - n.min;
    return a === "border-box" ? u : u - parseFloat(r) - parseFloat(s);
  },
  height: ({ y: n }, { paddingTop: r = "0", paddingBottom: s = "0", boxSizing: a }) => {
    const u = n.max - n.min;
    return a === "border-box" ? u : u - parseFloat(r) - parseFloat(s);
  },
  top: (n, { top: r }) => parseFloat(r),
  left: (n, { left: r }) => parseFloat(r),
  bottom: ({ y: n }, { top: r }) => parseFloat(r) + (n.max - n.min),
  right: ({ x: n }, { left: r }) => parseFloat(r) + (n.max - n.min),
  // Transform
  x: (n, { transform: r }) => hu(r, "x"),
  y: (n, { transform: r }) => hu(r, "y")
};
bn.translateX = bn.x;
bn.translateY = bn.y;
const pr = /* @__PURE__ */ new Set();
let pu = !1, mu = !1, gu = !1;
function xm() {
  if (mu) {
    const n = Array.from(pr).filter((a) => a.needsMeasurement), r = new Set(n.map((a) => a.element)), s = /* @__PURE__ */ new Map();
    r.forEach((a) => {
      const u = Jv(a);
      u.length && (s.set(a, u), a.render());
    }), n.forEach((a) => a.measureInitialState()), r.forEach((a) => {
      a.render();
      const u = s.get(a);
      u && u.forEach(([d, f]) => {
        a.getValue(d)?.set(f);
      });
    }), n.forEach((a) => a.measureEndState()), n.forEach((a) => {
      a.suspendedScrollY !== void 0 && window.scrollTo(0, a.suspendedScrollY);
    });
  }
  mu = !1, pu = !1, pr.forEach((n) => n.complete(gu)), pr.clear();
}
function wm() {
  pr.forEach((n) => {
    n.readKeyframes(), n.needsMeasurement && (mu = !0);
  });
}
function Zv() {
  gu = !0, wm(), xm(), gu = !1;
}
class Qu {
  constructor(r, s, a, u, d, f = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...r], this.onComplete = s, this.name = a, this.motionValue = u, this.element = d, this.isAsync = f;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (pr.add(this), pu || (pu = !0, Ae.read(wm), Ae.resolveKeyframes(xm))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: r, name: s, element: a, motionValue: u } = this;
    if (r[0] === null) {
      const d = u?.get(), f = r[r.length - 1];
      if (d !== void 0)
        r[0] = d;
      else if (a && s) {
        const h = a.readValue(s, f);
        h != null && (r[0] = h);
      }
      r[0] === void 0 && (r[0] = f), u && d === void 0 && u.set(r[0]);
    }
    $v(r);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(r = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, r), pr.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (pr.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const e1 = (n) => n.startsWith("--");
function Sm(n, r, s) {
  e1(r) ? n.style.setProperty(r, s) : n.style[r] = s;
}
const t1 = {};
function Xu(n, r) {
  const s = /* @__PURE__ */ Qp(n);
  return () => t1[r] ?? s();
}
const qu = /* @__PURE__ */ Xu(() => window.ScrollTimeline !== void 0, "scrollTimeline"), km = /* @__PURE__ */ Xu(() => window.ViewTimeline !== void 0, "viewTimeline"), Pm = /* @__PURE__ */ Xu(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), bi = ([n, r, s, a]) => `cubic-bezier(${n}, ${r}, ${s}, ${a})`, kh = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ bi([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ bi([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ bi([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ bi([0.33, 1.53, 0.69, 0.99])
};
function Tm(n, r) {
  if (n)
    return typeof n == "function" ? Pm() ? mm(n, r) : "ease-out" : /* @__PURE__ */ sm(n) ? bi(n) : Array.isArray(n) ? n.map((s) => Tm(s, r) || kh.easeOut) : kh[n];
}
function n1(n, r, s, { delay: a = 0, duration: u = 300, repeat: d = 0, repeatType: f = "loop", ease: h = "easeOut", times: m } = {}, g = void 0) {
  const y = {
    [r]: s
  };
  m && (y.offset = m);
  const x = Tm(h, u);
  Array.isArray(x) && (y.easing = x);
  const S = {
    delay: a,
    duration: u,
    easing: Array.isArray(x) ? "linear" : x,
    fill: "both",
    iterations: d + 1,
    direction: f === "reverse" ? "alternate" : "normal"
  };
  return g && (S.pseudoElement = g), n.animate(y, S);
}
function Em(n) {
  return typeof n == "function" && "applyToOptions" in n;
}
function r1({ type: n, ...r }) {
  return Em(n) && Pm() ? n.applyToOptions(r) : (r.duration ?? (r.duration = 300), r.ease ?? (r.ease = "easeOut"), r);
}
class Cm extends Yu {
  constructor(r) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !r)
      return;
    const { element: s, name: a, keyframes: u, pseudoElement: d, allowFlatten: f = !1, finalKeyframe: h, onComplete: m } = r;
    this.isPseudoElement = !!d, this.allowFlatten = f, this.options = r, bo(typeof r.type != "string");
    const g = r1(r);
    this.animation = n1(s, a, u, g, d), g.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !d) {
        const y = $o(u, this.options, h, this.speed);
        this.updateMotionValue && this.updateMotionValue(y), Sm(s, a, y), this.animation.cancel();
      }
      m?.(), this.notifyFinished();
    };
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {
    }
  }
  stop() {
    if (this.isStopped)
      return;
    this.isStopped = !0;
    const { state: r } = this;
    r === "idle" || r === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * In this method, we commit styles back to the DOM before cancelling
   * the animation.
   *
   * This is designed to be overridden by NativeAnimationExtended, which
   * will create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to also correctly calculate velocity for any subsequent animation
   * while deferring the commit until the next animation frame.
   */
  commitStyles() {
    const r = this.options?.element;
    !this.isPseudoElement && r?.isConnected && this.animation.commitStyles?.();
  }
  get duration() {
    const r = this.animation.effect?.getComputedTiming?.().duration || 0;
    return /* @__PURE__ */ Ht(Number(r));
  }
  get iterationDuration() {
    const { delay: r = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Ht(r);
  }
  get time() {
    return /* @__PURE__ */ Ht(Number(this.animation.currentTime) || 0);
  }
  set time(r) {
    const s = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ Lt(r), s && this.animation.pause();
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(r) {
    r < 0 && (this.finishedTime = null), this.animation.playbackRate = r;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(r) {
    this.manualStartTime = this.animation.startTime = r;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline: r, rangeStart: s, rangeEnd: a, observe: u }) {
    return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, r && qu() ? (this.animation.timeline = r, s && (this.animation.rangeStart = s), a && (this.animation.rangeEnd = a), Ct) : u(this);
  }
}
const Am = {
  anticipate: tm,
  backInOut: em,
  circInOut: rm
};
function i1(n) {
  return n in Am;
}
function s1(n) {
  typeof n.ease == "string" && i1(n.ease) && (n.ease = Am[n.ease]);
}
const $l = 10;
class o1 extends Cm {
  constructor(r) {
    s1(r), vm(r), super(r), r.startTime !== void 0 && r.autoplay !== !1 && (this.startTime = r.startTime), this.options = r;
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read committed styles back out of the DOM, we can
   * create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to calculate velocity for any subsequent animation.
   */
  updateMotionValue(r) {
    const { motionValue: s, onUpdate: a, onComplete: u, element: d, ...f } = this.options;
    if (!s)
      return;
    if (r !== void 0) {
      s.set(r);
      return;
    }
    const h = new Io({
      ...f,
      autoplay: !1
    }), m = Math.max($l, vt.now() - this.startTime), g = nn(0, $l, m - $l), y = h.sample(m).value, { name: x } = this.options;
    d && x && Sm(d, x, y), s.setWithVelocity(h.sample(Math.max(0, m - g)).value, y, g), h.stop();
  }
}
const Ph = (n, r) => r === "zIndex" ? !1 : !!(typeof n == "number" || Array.isArray(n) || typeof n == "string" && // It's animatable if we have a string
(tn.test(n) || n === "0") && // And it contains numbers and/or colors
!n.startsWith("url("));
function a1(n) {
  const r = n[0];
  if (n.length === 1)
    return !0;
  for (let s = 0; s < n.length; s++)
    if (n[s] !== r)
      return !0;
}
function l1(n, r, s, a) {
  const u = n[0];
  if (u === null)
    return !1;
  if (r === "display" || r === "visibility")
    return !0;
  const d = n[n.length - 1], f = Ph(u, r), h = Ph(d, r);
  return !f || !h ? !1 : a1(n) || (s === "spring" || Em(s)) && a;
}
function yu(n) {
  n.duration = 0, n.type = "keyframes";
}
const Mm = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), u1 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function c1(n) {
  for (let r = 0; r < n.length; r++)
    if (typeof n[r] == "string" && u1.test(n[r]))
      return !0;
  return !1;
}
const f1 = /* @__PURE__ */ new Set([
  "color",
  "backgroundColor",
  "outlineColor",
  "fill",
  "stroke",
  "borderColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor"
]), d1 = /* @__PURE__ */ Qp(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function h1(n) {
  const { motionValue: r, name: s, repeatDelay: a, repeatType: u, damping: d, type: f, keyframes: h } = n, m = r?.owner?.current;
  if (!(m instanceof HTMLElement) && !(m instanceof SVGElement))
    return !1;
  const { onUpdate: g, transformTemplate: y } = r.owner.getProps();
  return d1() && s && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Mm.has(s) || f1.has(s) && c1(h)) && (s !== "transform" || !y) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !g && !a && u !== "mirror" && d !== 0 && f !== "inertia";
}
const p1 = 40;
class m1 extends Yu {
  constructor({ autoplay: r = !0, delay: s = 0, type: a = "keyframes", repeat: u = 0, repeatDelay: d = 0, repeatType: f = "loop", keyframes: h, name: m, motionValue: g, element: y, ...x }) {
    super(), this.stop = () => {
      this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
    }, this.createdAt = vt.now();
    const S = {
      autoplay: r,
      delay: s,
      type: a,
      repeat: u,
      repeatDelay: d,
      repeatType: f,
      name: m,
      motionValue: g,
      element: y,
      ...x
    }, R = y?.KeyframeResolver || Qu;
    this.keyframeResolver = new R(h, (A, j, L) => this.onKeyframesResolved(A, j, S, !L), m, g, y), this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(r, s, a, u) {
    this.keyframeResolver = void 0;
    const { name: d, type: f, velocity: h, delay: m, isHandoff: g, onUpdate: y } = a;
    this.resolvedAt = vt.now();
    let x = !0;
    l1(r, d, f, h) || (x = !1, ($n.instantAnimations || !m) && y?.($o(r, a, s)), r[0] = r[r.length - 1], yu(a), a.repeat = 0);
    const R = {
      startTime: u ? this.resolvedAt ? this.resolvedAt - this.createdAt > p1 ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: s,
      ...a,
      keyframes: r
    }, A = x && !g && h1(R), j = R.motionValue?.owner?.current;
    let L;
    if (A)
      try {
        L = new o1({
          ...R,
          element: j
        });
      } catch {
        L = new Io(R);
      }
    else
      L = new Io(R);
    L.finished.then(() => {
      this.notifyFinished();
    }).catch(Ct), this.pendingTimeline && (this.stopTimeline = L.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = L;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(r, s) {
    return this.finished.finally(r).then(() => {
    });
  }
  get animation() {
    return this._animation || (this.keyframeResolver?.resume(), Zv()), this._animation;
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(r) {
    this.animation.time = r;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(r) {
    this.animation.speed = r;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(r) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(r) : this.pendingTimeline = r, () => this.stop();
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
  }
}
function Rm(n, r, s, a = 0, u = 1) {
  const d = Array.from(n).sort((g, y) => g.sortNodePosition(y)).indexOf(r), f = n.size, h = (f - 1) * a;
  return typeof s == "function" ? s(d, f) : u === 1 ? d * a : h - d * a;
}
const Th = 30, g1 = (n) => !isNaN(parseFloat(n)), Yi = {
  current: void 0
};
class y1 {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(r, s = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (a) => {
      const u = vt.now();
      if (this.updatedAt !== u && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(a), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents))
        for (const d of this.dependents)
          d.dirty();
    }, this.hasAnimated = !1, this.setCurrent(r), this.owner = s.owner;
  }
  setCurrent(r) {
    this.current = r, this.updatedAt = vt.now(), this.canTrackVelocity === null && r !== void 0 && (this.canTrackVelocity = g1(this.current));
  }
  setPrevFrameValue(r = this.current) {
    this.prevFrameValue = r, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(r) {
    return this.on("change", r);
  }
  on(r, s) {
    this.events[r] || (this.events[r] = new zu());
    const a = this.events[r].add(s);
    return r === "change" ? () => {
      a(), Ae.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : a;
  }
  clearListeners() {
    for (const r in this.events)
      this.events[r].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(r, s) {
    this.passiveEffect = r, this.stopPassiveEffect = s;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(r) {
    this.passiveEffect ? this.passiveEffect(r, this.updateAndNotify) : this.updateAndNotify(r);
  }
  setWithVelocity(r, s, a) {
    this.set(s), this.prev = void 0, this.prevFrameValue = r, this.prevUpdatedAt = this.updatedAt - a;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(r, s = !0) {
    this.updateAndNotify(r), this.prev = r, this.prevUpdatedAt = this.prevFrameValue = void 0, s && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    this.events.change?.notify(this.current);
  }
  addDependent(r) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(r);
  }
  removeDependent(r) {
    this.dependents && this.dependents.delete(r);
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    return Yi.current && Yi.current.push(this), this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const r = vt.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || r - this.updatedAt > Th)
      return 0;
    const s = Math.min(this.updatedAt - this.prevUpdatedAt, Th);
    return /* @__PURE__ */ Ou(parseFloat(this.current) - parseFloat(this.prevFrameValue), s);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(r) {
    return this.stop(), new Promise((s) => {
      this.hasAnimated = !0, this.animation = r(s), this.events.animationStart && this.events.animationStart.notify();
    }).then(() => {
      this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
    });
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function en(n, r) {
  return new y1(n, r);
}
function Ju(n, r) {
  if (n?.inherit && r) {
    const { inherit: s, ...a } = n;
    return { ...r, ...a };
  }
  return n;
}
function Zu(n, r) {
  const s = n?.[r] ?? n?.default ?? n;
  return s !== n ? Ju(s, n) : s;
}
const v1 = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, x1 = (n) => ({
  type: "spring",
  stiffness: 550,
  damping: n === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), w1 = {
  type: "keyframes",
  duration: 0.8
}, S1 = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, k1 = (n, { keyframes: r }) => r.length > 2 ? w1 : ni.has(n) ? n.startsWith("scale") ? x1(r[1]) : v1 : S1, P1 = /* @__PURE__ */ new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed"
]);
function T1(n) {
  for (const r in n)
    if (!P1.has(r))
      return !0;
  return !1;
}
const ec = (n, r, s, a = {}, u, d) => (f) => {
  const h = Zu(a, n) || {}, m = h.delay || a.delay || 0;
  let { elapsed: g = 0 } = a;
  g = g - /* @__PURE__ */ Lt(m);
  const y = {
    keyframes: Array.isArray(s) ? s : [null, s],
    ease: "easeOut",
    velocity: r.getVelocity(),
    ...h,
    delay: -g,
    onUpdate: (S) => {
      r.set(S), h.onUpdate && h.onUpdate(S);
    },
    onComplete: () => {
      f(), h.onComplete && h.onComplete();
    },
    name: n,
    motionValue: r,
    element: d ? void 0 : u
  };
  T1(h) || Object.assign(y, k1(n, y)), y.duration && (y.duration = /* @__PURE__ */ Lt(y.duration)), y.repeatDelay && (y.repeatDelay = /* @__PURE__ */ Lt(y.repeatDelay)), y.from !== void 0 && (y.keyframes[0] = y.from);
  let x = !1;
  if ((y.type === !1 || y.duration === 0 && !y.repeatDelay) && (yu(y), y.delay === 0 && (x = !0)), ($n.instantAnimations || $n.skipAnimations || u?.shouldSkipAnimations || h.skipAnimations) && (x = !0, yu(y), y.delay = 0), y.allowFlatten = !h.type && !h.ease, x && !d && r.get() !== void 0) {
    const S = $o(y.keyframes, h);
    if (S !== void 0) {
      Ae.update(() => {
        y.onUpdate(S), y.onComplete();
      });
      return;
    }
  }
  return h.isSync ? new Io(y) : new m1(y);
}, E1 = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function C1(n) {
  const r = E1.exec(n);
  if (!r)
    return [,];
  const [, s, a, u] = r;
  return [`--${s ?? a}`, u];
}
function jm(n, r, s = 1) {
  const [a, u] = C1(n);
  if (!a)
    return;
  const d = window.getComputedStyle(r).getPropertyValue(a);
  if (d) {
    const f = d.trim();
    return Kp(f) ? parseFloat(f) : f;
  }
  return Hu(u) ? jm(u, r, s + 1) : u;
}
function Eh(n) {
  const r = [{}, {}];
  return n?.values.forEach((s, a) => {
    r[0][a] = s.get(), r[1][a] = s.getVelocity();
  }), r;
}
function tc(n, r, s, a) {
  if (typeof r == "function") {
    const [u, d] = Eh(a);
    r = r(s !== void 0 ? s : n.custom, u, d);
  }
  if (typeof r == "string" && (r = n.variants && n.variants[r]), typeof r == "function") {
    const [u, d] = Eh(a);
    r = r(s !== void 0 ? s : n.custom, u, d);
  }
  return r;
}
function mr(n, r, s) {
  const a = n.getProps();
  return tc(a, r, s !== void 0 ? s : a.custom, n);
}
const Lm = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...ti
]), vu = (n) => Array.isArray(n);
function A1(n, r, s) {
  n.hasValue(r) ? n.getValue(r).set(s) : n.addValue(r, en(s));
}
function M1(n) {
  return vu(n) ? n[n.length - 1] || 0 : n;
}
function R1(n, r) {
  const s = mr(n, r);
  let { transitionEnd: a = {}, transition: u = {}, ...d } = s || {};
  d = { ...d, ...a };
  for (const f in d) {
    const h = M1(d[f]);
    A1(n, f, h);
  }
}
const lt = (n) => !!(n && n.getVelocity);
function j1(n) {
  return !!(lt(n) && n.add);
}
function xu(n, r) {
  const s = n.getValue("willChange");
  if (j1(s))
    return s.add(r);
  if (!s && $n.WillChange) {
    const a = new $n.WillChange("auto");
    n.addValue("willChange", a), a.add(r);
  }
}
function nc(n) {
  return n.replace(/([A-Z])/g, (r) => `-${r.toLowerCase()}`);
}
const L1 = "framerAppearId", Dm = "data-" + nc(L1);
function Nm(n) {
  return n.props[Dm];
}
function D1({ protectedKeys: n, needsAnimating: r }, s) {
  const a = n.hasOwnProperty(s) && r[s] !== !0;
  return r[s] = !1, a;
}
function Vm(n, r, { delay: s = 0, transitionOverride: a, type: u } = {}) {
  let { transition: d, transitionEnd: f, ...h } = r;
  const m = n.getDefaultTransition();
  d = d ? Ju(d, m) : m;
  const g = d?.reduceMotion, y = d?.skipAnimations;
  a && (d = a);
  const x = [], S = u && n.animationState && n.animationState.getState()[u], R = d?.path;
  R && R.animateVisualElement(n, h, d, s, x);
  for (const A in h) {
    const j = n.getValue(A, n.latestValues[A] ?? null), L = h[A];
    if (L === void 0 || S && D1(S, A))
      continue;
    const _ = {
      delay: s,
      ...Zu(d || {}, A)
    };
    y && (_.skipAnimations = !0);
    const O = j.get();
    if (O !== void 0 && !j.isAnimating() && !Array.isArray(L) && L === O && !_.velocity) {
      Ae.update(() => j.set(L));
      continue;
    }
    let U = !1;
    if (window.MotionHandoffAnimation) {
      const fe = Nm(n);
      if (fe) {
        const Q = window.MotionHandoffAnimation(fe, A, Ae);
        Q !== null && (_.startTime = Q, U = !0);
      }
    }
    xu(n, A);
    const z = g ?? n.shouldReduceMotion;
    j.start(ec(A, j, L, z && Lm.has(A) ? { type: !1 } : _, n, U));
    const X = j.animation;
    X && x.push(X);
  }
  if (f) {
    const A = () => Ae.update(() => {
      f && R1(n, f);
    });
    x.length ? Promise.all(x).then(A) : A();
  }
  return x;
}
function wu(n, r, s = {}) {
  const a = mr(n, r, s.type === "exit" ? n.presenceContext?.custom : void 0);
  let { transition: u = n.getDefaultTransition() || {} } = a || {};
  s.transitionOverride && (u = s.transitionOverride);
  const d = a ? () => Promise.all(Vm(n, a, s)) : () => Promise.resolve(), f = n.variantChildren && n.variantChildren.size ? (m = 0) => {
    const { delayChildren: g = 0, staggerChildren: y, staggerDirection: x } = u;
    return N1(n, r, m, g, y, x, s);
  } : () => Promise.resolve(), { when: h } = u;
  if (h) {
    const [m, g] = h === "beforeChildren" ? [d, f] : [f, d];
    return m().then(() => g());
  } else
    return Promise.all([d(), f(s.delay)]);
}
function N1(n, r, s = 0, a = 0, u = 0, d = 1, f) {
  const h = [];
  for (const m of n.variantChildren)
    m.notify("AnimationStart", r), h.push(wu(m, r, {
      ...f,
      delay: s + (typeof a == "function" ? 0 : a) + Rm(n.variantChildren, m, a, u, d)
    }).then(() => m.notify("AnimationComplete", r)));
  return Promise.all(h);
}
function V1(n, r, s = {}) {
  n.notify("AnimationStart", r);
  let a;
  if (Array.isArray(r)) {
    const u = r.map((d) => wu(n, d, s));
    a = Promise.all(u);
  } else if (typeof r == "string")
    a = wu(n, r, s);
  else {
    const u = typeof r == "function" ? mr(n, r, s.custom) : r;
    a = Promise.all(Vm(n, u, s));
  }
  return a.then(() => {
    n.notify("AnimationComplete", r);
  });
}
const I1 = {
  test: (n) => n === "auto",
  parse: (n) => n
}, Im = (n) => (r) => r.test(n), _m = [ei, Z, dn, kn, cv, uv, I1], Ch = (n) => _m.find(Im(n));
function _1(n) {
  return typeof n == "number" ? n === 0 : n !== null ? n === "none" || n === "0" || Yp(n) : !0;
}
const F1 = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function z1(n) {
  const [r, s] = n.slice(0, -1).split("(");
  if (r === "drop-shadow")
    return n;
  const [a] = s.match(Wu) || [];
  if (!a)
    return n;
  const u = s.replace(a, "");
  let d = F1.has(r) ? 1 : 0;
  return a !== s && (d *= 100), r + "(" + d + u + ")";
}
const O1 = /\b([a-z-]*)\(.*?\)/gu, Su = {
  ...tn,
  getAnimatableNone: (n) => {
    const r = n.match(O1);
    return r ? r.map(z1).join(" ") : n;
  }
}, ku = {
  ...tn,
  getAnimatableNone: (n) => {
    const r = tn.parse(n);
    return tn.createTransformer(n)(r.map((a) => typeof a == "number" ? 0 : typeof a == "object" ? { ...a, alpha: 1 } : a));
  }
}, Ah = {
  ...ei,
  transform: Math.round
}, B1 = {
  rotate: kn,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: kn,
  rotateX: kn,
  rotateY: kn,
  rotateZ: kn,
  scale: vo,
  scaleX: vo,
  scaleY: vo,
  scaleZ: vo,
  skew: kn,
  skewX: kn,
  skewY: kn,
  distance: Z,
  translateX: Z,
  translateY: Z,
  translateZ: Z,
  x: Z,
  y: Z,
  z: Z,
  perspective: Z,
  transformPerspective: Z,
  opacity: qi,
  originX: hh,
  originY: hh,
  originZ: Z
}, _o = {
  // Border props
  borderWidth: Z,
  borderTopWidth: Z,
  borderRightWidth: Z,
  borderBottomWidth: Z,
  borderLeftWidth: Z,
  borderRadius: Z,
  borderTopLeftRadius: Z,
  borderTopRightRadius: Z,
  borderBottomRightRadius: Z,
  borderBottomLeftRadius: Z,
  // Positioning props
  width: Z,
  maxWidth: Z,
  height: Z,
  maxHeight: Z,
  top: Z,
  right: Z,
  bottom: Z,
  left: Z,
  inset: Z,
  insetBlock: Z,
  insetBlockStart: Z,
  insetBlockEnd: Z,
  insetInline: Z,
  insetInlineStart: Z,
  insetInlineEnd: Z,
  // Spacing props
  padding: Z,
  paddingTop: Z,
  paddingRight: Z,
  paddingBottom: Z,
  paddingLeft: Z,
  paddingBlock: Z,
  paddingBlockStart: Z,
  paddingBlockEnd: Z,
  paddingInline: Z,
  paddingInlineStart: Z,
  paddingInlineEnd: Z,
  margin: Z,
  marginTop: Z,
  marginRight: Z,
  marginBottom: Z,
  marginLeft: Z,
  marginBlock: Z,
  marginBlockStart: Z,
  marginBlockEnd: Z,
  marginInline: Z,
  marginInlineStart: Z,
  marginInlineEnd: Z,
  // Typography
  fontSize: Z,
  // Misc
  backgroundPositionX: Z,
  backgroundPositionY: Z,
  ...B1,
  zIndex: Ah,
  // SVG
  fillOpacity: qi,
  strokeOpacity: qi,
  numOctaves: Ah
}, U1 = {
  ..._o,
  // Color props
  color: Xe,
  backgroundColor: Xe,
  outlineColor: Xe,
  fill: Xe,
  stroke: Xe,
  // Border props
  borderColor: Xe,
  borderTopColor: Xe,
  borderRightColor: Xe,
  borderBottomColor: Xe,
  borderLeftColor: Xe,
  filter: Su,
  WebkitFilter: Su,
  mask: ku,
  WebkitMask: ku
}, Fm = (n) => U1[n], H1 = /* @__PURE__ */ new Set([Su, ku]);
function zm(n, r) {
  let s = Fm(n);
  return H1.has(s) || (s = tn), s.getAnimatableNone ? s.getAnimatableNone(r) : void 0;
}
const W1 = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function b1(n, r, s) {
  let a = 0, u;
  for (; a < n.length && !u; ) {
    const d = n[a];
    typeof d == "string" && !W1.has(d) && Jr(d).values.length && (u = n[a]), a++;
  }
  if (u && s)
    for (const d of r)
      n[d] = zm(s, u);
}
class $1 extends Qu {
  constructor(r, s, a, u, d) {
    super(r, s, a, u, d, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: r, element: s, name: a } = this;
    if (!s || !s.current)
      return;
    super.readKeyframes();
    for (let y = 0; y < r.length; y++) {
      let x = r[y];
      if (typeof x == "string" && (x = x.trim(), Hu(x))) {
        const S = jm(x, s.current);
        S !== void 0 && (r[y] = S), y === r.length - 1 && (this.finalKeyframe = x);
      }
    }
    if (this.resolveNoneKeyframes(), !Lm.has(a) || r.length !== 2)
      return;
    const [u, d] = r, f = Ch(u), h = Ch(d), m = dh(u), g = dh(d);
    if (m !== g && bn[a]) {
      this.needsMeasurement = !0;
      return;
    }
    if (f !== h)
      if (Sh(f) && Sh(h))
        for (let y = 0; y < r.length; y++) {
          const x = r[y];
          typeof x == "string" && (r[y] = parseFloat(x));
        }
      else bn[a] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: r, name: s } = this, a = [];
    for (let u = 0; u < r.length; u++)
      (r[u] === null || _1(r[u])) && a.push(u);
    a.length && b1(r, a, s);
  }
  measureInitialState() {
    const { element: r, unresolvedKeyframes: s, name: a } = this;
    if (!r || !r.current)
      return;
    a === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = bn[a](r.measureViewportBox(), window.getComputedStyle(r.current)), s[0] = this.measuredOrigin;
    const u = s[s.length - 1];
    u !== void 0 && r.getValue(a, u).jump(u, !1);
  }
  measureEndState() {
    const { element: r, name: s, unresolvedKeyframes: a } = this;
    if (!r || !r.current)
      return;
    const u = r.getValue(s);
    u && u.jump(this.measuredOrigin, !1);
    const d = a.length - 1, f = a[d];
    a[d] = bn[s](r.measureViewportBox(), window.getComputedStyle(r.current)), f !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = f), this.removedTransforms?.length && this.removedTransforms.forEach(([h, m]) => {
      r.getValue(h).set(m);
    }), this.resolveNoneKeyframes();
  }
}
const rc = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function Om(n, r, s) {
  if (n == null)
    return [];
  if (n instanceof EventTarget)
    return [n];
  if (typeof n == "string") {
    const u = document.querySelectorAll(n);
    return u ? Array.from(u) : [];
  }
  return Array.from(n).filter((a) => a != null);
}
const Pu = (n, r) => r && typeof n == "number" ? r.transform(n) : n;
function Bm(n) {
  return Gp(n) && "offsetHeight" in n && !("ownerSVGElement" in n);
}
const { schedule: Zr, cancel: Um } = /* @__PURE__ */ om(queueMicrotask, !1), Zt = {
  x: !1,
  y: !1
};
function Hm() {
  return Zt.x || Zt.y;
}
function K1(n) {
  return n === "x" || n === "y" ? Zt[n] ? null : (Zt[n] = !0, () => {
    Zt[n] = !1;
  }) : Zt.x || Zt.y ? null : (Zt.x = Zt.y = !0, () => {
    Zt.x = Zt.y = !1;
  });
}
function Wm(n, r) {
  const s = Om(n), a = new AbortController(), u = {
    passive: !0,
    ...r,
    signal: a.signal
  };
  return [s, u, () => a.abort()];
}
function G1(n) {
  return !(n.pointerType === "touch" || Hm());
}
function Y1(n, r, s = {}) {
  const [a, u, d] = Wm(n, s);
  return a.forEach((f) => {
    let h = !1, m = !1, g;
    const y = () => {
      f.removeEventListener("pointerleave", A);
    }, x = (L) => {
      g && (g(L), g = void 0), y();
    }, S = (L) => {
      h = !1, window.removeEventListener("pointerup", S), window.removeEventListener("pointercancel", S), m && (m = !1, x(L));
    }, R = () => {
      h = !0, window.addEventListener("pointerup", S, u), window.addEventListener("pointercancel", S, u);
    }, A = (L) => {
      if (L.pointerType !== "touch") {
        if (h) {
          m = !0;
          return;
        }
        x(L);
      }
    }, j = (L) => {
      if (!G1(L))
        return;
      m = !1;
      const _ = r(f, L);
      typeof _ == "function" && (g = _, f.addEventListener("pointerleave", A, u));
    };
    f.addEventListener("pointerenter", j, u), f.addEventListener("pointerdown", R, u);
  }), d;
}
const bm = (n, r) => r ? n === r ? !0 : bm(n, r.parentElement) : !1, ic = (n) => n.pointerType === "mouse" ? typeof n.button != "number" || n.button <= 0 : n.isPrimary !== !1, Q1 = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function X1(n) {
  return Q1.has(n.tagName) || n.isContentEditable === !0;
}
const q1 = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function J1(n) {
  return q1.has(n.tagName) || n.isContentEditable === !0;
}
const Po = /* @__PURE__ */ new WeakSet();
function Mh(n) {
  return (r) => {
    r.key === "Enter" && n(r);
  };
}
function Kl(n, r) {
  n.dispatchEvent(new PointerEvent("pointer" + r, { isPrimary: !0, bubbles: !0 }));
}
const Z1 = (n, r) => {
  const s = n.currentTarget;
  if (!s)
    return;
  const a = Mh(() => {
    if (Po.has(s))
      return;
    Kl(s, "down");
    const u = Mh(() => {
      Kl(s, "up");
    }), d = () => Kl(s, "cancel");
    s.addEventListener("keyup", u, r), s.addEventListener("blur", d, r);
  });
  s.addEventListener("keydown", a, r), s.addEventListener("blur", () => s.removeEventListener("keydown", a), r);
};
function Rh(n) {
  return ic(n) && !Hm();
}
const jh = /* @__PURE__ */ new WeakSet();
function ex(n, r, s = {}) {
  const [a, u, d] = Wm(n, s), f = (h) => {
    const m = h.currentTarget;
    if (!Rh(h) || jh.has(h))
      return;
    Po.add(m), s.stopPropagation && jh.add(h);
    const g = r(m, h), y = { ...u, capture: !0 }, x = (A, j) => {
      window.removeEventListener("pointerup", S, y), window.removeEventListener("pointercancel", R, y), Po.has(m) && Po.delete(m), Rh(A) && typeof g == "function" && g(A, { success: j });
    }, S = (A) => {
      x(A, m === window || m === document || s.useGlobalTarget || bm(m, A.target));
    }, R = (A) => {
      x(A, !1);
    };
    window.addEventListener("pointerup", S, y), window.addEventListener("pointercancel", R, y);
  };
  return a.forEach((h) => {
    (s.useGlobalTarget ? window : h).addEventListener("pointerdown", f, u), Bm(h) && (h.addEventListener("focus", (g) => Z1(g, u)), !X1(h) && !h.hasAttribute("tabindex") && (h.tabIndex = 0));
  }), d;
}
function sc(n) {
  return Gp(n) && "ownerSVGElement" in n;
}
const To = /* @__PURE__ */ new WeakMap();
let Eo;
const $m = (n, r, s) => (a, u) => u && u[0] ? u[0][n + "Size"] : sc(a) && "getBBox" in a ? a.getBBox()[r] : a[s], tx = /* @__PURE__ */ $m("inline", "width", "offsetWidth"), nx = /* @__PURE__ */ $m("block", "height", "offsetHeight");
function rx({ target: n, borderBoxSize: r }) {
  To.get(n)?.forEach((s) => {
    s(n, {
      get width() {
        return tx(n, r);
      },
      get height() {
        return nx(n, r);
      }
    });
  });
}
function ix(n) {
  n.forEach(rx);
}
function sx() {
  typeof ResizeObserver > "u" || (Eo = new ResizeObserver(ix));
}
function ox(n, r) {
  Eo || sx();
  const s = Om(n);
  return s.forEach((a) => {
    let u = To.get(a);
    u || (u = /* @__PURE__ */ new Set(), To.set(a, u)), u.add(r), Eo?.observe(a);
  }), () => {
    s.forEach((a) => {
      const u = To.get(a);
      u?.delete(r), u?.size || Eo?.unobserve(a);
    });
  };
}
const Co = /* @__PURE__ */ new Set();
let Yr;
function ax() {
  Yr = () => {
    const n = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Co.forEach((r) => r(n));
  }, window.addEventListener("resize", Yr);
}
function lx(n) {
  return Co.add(n), Yr || ax(), () => {
    Co.delete(n), !Co.size && typeof Yr == "function" && (window.removeEventListener("resize", Yr), Yr = void 0);
  };
}
function Tu(n, r) {
  return typeof n == "function" ? lx(n) : ox(n, r);
}
function Km(n, r) {
  let s;
  const a = () => {
    const { currentTime: u } = r, f = (u === null ? 0 : u.value) / 100;
    s !== f && n(f), s = f;
  };
  return Ae.preUpdate(a, !0), () => Wt(a);
}
function ux(n) {
  return sc(n) && n.tagName === "svg";
}
function cx(...n) {
  const r = !Array.isArray(n[0]), s = r ? 0 : -1, a = n[0 + s], u = n[1 + s], d = n[2 + s], f = n[3 + s], h = Gu(u, d, f);
  return r ? h(a) : h;
}
const fx = [..._m, Xe, tn], dx = (n) => fx.find(Im(n)), Lh = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Qr = () => ({
  x: Lh(),
  y: Lh()
}), Dh = () => ({ min: 0, max: 0 }), et = () => ({
  x: Dh(),
  y: Dh()
}), hx = /* @__PURE__ */ new WeakMap();
function Ko(n) {
  return n !== null && typeof n == "object" && typeof n.start == "function";
}
function Ji(n) {
  return typeof n == "string" || Array.isArray(n);
}
const oc = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], ac = ["initial", ...oc];
function Go(n) {
  return Ko(n.animate) || ac.some((r) => Ji(n[r]));
}
function Gm(n) {
  return !!(Go(n) || n.variants);
}
function px(n, r, s) {
  for (const a in r) {
    const u = r[a], d = s[a];
    if (lt(u))
      n.addValue(a, u);
    else if (lt(d))
      n.addValue(a, en(u, { owner: n }));
    else if (d !== u)
      if (n.hasValue(a)) {
        const f = n.getValue(a);
        f.liveStyle === !0 ? f.jump(u) : f.hasAnimated || f.set(u);
      } else {
        const f = n.getStaticValue(a);
        n.addValue(a, en(f !== void 0 ? f : u, { owner: n }));
      }
  }
  for (const a in s)
    r[a] === void 0 && n.removeValue(a);
  return r;
}
const Fo = { current: null }, lc = { current: !1 }, mx = typeof window < "u";
function Ym() {
  if (lc.current = !0, !!mx)
    if (window.matchMedia) {
      const n = window.matchMedia("(prefers-reduced-motion)"), r = () => Fo.current = n.matches;
      n.addEventListener("change", r), r();
    } else
      Fo.current = !1;
}
const Nh = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let zo = {};
function Qm(n) {
  zo = n;
}
function gx() {
  return zo;
}
class yx {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(r, s, a) {
    return {};
  }
  constructor({ parent: r, props: s, presenceContext: a, reducedMotionConfig: u, skipAnimations: d, blockInitialAnimation: f, visualState: h }, m = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = Qu, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const R = vt.now();
      this.renderScheduledAt < R && (this.renderScheduledAt = R, Ae.render(this.render, !1, !0));
    };
    const { latestValues: g, renderState: y } = h;
    this.latestValues = g, this.baseTarget = { ...g }, this.initialValues = s.initial ? { ...g } : {}, this.renderState = y, this.parent = r, this.props = s, this.presenceContext = a, this.depth = r ? r.depth + 1 : 0, this.reducedMotionConfig = u, this.skipAnimationsConfig = d, this.options = m, this.blockInitialAnimation = !!f, this.isControllingVariants = Go(s), this.isVariantNode = Gm(s), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(r && r.current);
    const { willChange: x, ...S } = this.scrapeMotionValuesFromProps(s, {}, this);
    for (const R in S) {
      const A = S[R];
      g[R] !== void 0 && lt(A) && A.set(g[R]);
    }
  }
  mount(r) {
    if (this.hasBeenMounted)
      for (const s in this.initialValues)
        this.values.get(s)?.jump(this.initialValues[s]), this.latestValues[s] = this.initialValues[s];
    this.current = r, hx.set(r, this), this.projection && !this.projection.instance && this.projection.mount(r), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((s, a) => this.bindToMotionValue(a, s)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (lc.current || Ym(), this.shouldReduceMotion = Fo.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    this.projection && this.projection.unmount(), Wt(this.notifyUpdate), Wt(this.render), this.valueSubscriptions.forEach((r) => r()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
    for (const r in this.events)
      this.events[r].clear();
    for (const r in this.features) {
      const s = this.features[r];
      s && (s.unmount(), s.isMounted = !1);
    }
    this.current = null;
  }
  addChild(r) {
    this.children.add(r), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(r);
  }
  removeChild(r) {
    this.children.delete(r), this.enteringChildren && this.enteringChildren.delete(r);
  }
  bindToMotionValue(r, s) {
    if (this.valueSubscriptions.has(r) && this.valueSubscriptions.get(r)(), s.accelerate && Mm.has(r) && this.current instanceof HTMLElement) {
      const { factory: f, keyframes: h, times: m, ease: g, duration: y } = s.accelerate, x = new Cm({
        element: this.current,
        name: r,
        keyframes: h,
        times: m,
        ease: g,
        duration: /* @__PURE__ */ Lt(y)
      }), S = f(x);
      this.valueSubscriptions.set(r, () => {
        S(), x.cancel();
      });
      return;
    }
    const a = ni.has(r);
    a && this.onBindTransform && this.onBindTransform();
    const u = s.on("change", (f) => {
      this.latestValues[r] = f, this.props.onUpdate && Ae.preRender(this.notifyUpdate), a && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let d;
    typeof window < "u" && window.MotionCheckAppearSync && (d = window.MotionCheckAppearSync(this, r, s)), this.valueSubscriptions.set(r, () => {
      u(), d && d();
    });
  }
  sortNodePosition(r) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== r.type ? 0 : this.sortInstanceNodePosition(this.current, r.current);
  }
  updateFeatures() {
    let r = "animation";
    for (r in zo) {
      const s = zo[r];
      if (!s)
        continue;
      const { isEnabled: a, Feature: u } = s;
      if (!this.features[r] && u && a(this.props) && (this.features[r] = new u(this)), this.features[r]) {
        const d = this.features[r];
        d.isMounted ? d.update() : (d.mount(), d.isMounted = !0);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : et();
  }
  getStaticValue(r) {
    return this.latestValues[r];
  }
  setStaticValue(r, s) {
    this.latestValues[r] = s;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(r, s) {
    (r.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = r, this.prevPresenceContext = this.presenceContext, this.presenceContext = s;
    for (let a = 0; a < Nh.length; a++) {
      const u = Nh[a];
      this.propEventSubscriptions[u] && (this.propEventSubscriptions[u](), delete this.propEventSubscriptions[u]);
      const d = "on" + u, f = r[d];
      f && (this.propEventSubscriptions[u] = this.on(u, f));
    }
    this.prevMotionValues = px(this, this.scrapeMotionValuesFromProps(r, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(r) {
    return this.props.variants ? this.props.variants[r] : void 0;
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  /**
   * Add a child visual element to our set of children.
   */
  addVariantChild(r) {
    const s = this.getClosestVariantNode();
    if (s)
      return s.variantChildren && s.variantChildren.add(r), () => s.variantChildren.delete(r);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(r, s) {
    const a = this.values.get(r);
    s !== a && (a && this.removeValue(r), this.bindToMotionValue(r, s), this.values.set(r, s), this.latestValues[r] = s.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(r) {
    this.values.delete(r);
    const s = this.valueSubscriptions.get(r);
    s && (s(), this.valueSubscriptions.delete(r)), delete this.latestValues[r], this.removeValueFromRenderState(r, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(r) {
    return this.values.has(r);
  }
  getValue(r, s) {
    if (this.props.values && this.props.values[r])
      return this.props.values[r];
    let a = this.values.get(r);
    return a === void 0 && s !== void 0 && (a = en(s === null ? void 0 : s, { owner: this }), this.addValue(r, a)), a;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(r, s) {
    let a = this.latestValues[r] !== void 0 || !this.current ? this.latestValues[r] : this.getBaseTargetFromProps(this.props, r) ?? this.readValueFromInstance(this.current, r, this.options);
    return a != null && (typeof a == "string" && (Kp(a) || Yp(a)) ? a = parseFloat(a) : !dx(a) && tn.test(s) && (a = zm(r, s)), this.setBaseTarget(r, lt(a) ? a.get() : a)), lt(a) ? a.get() : a;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(r, s) {
    this.baseTarget[r] = s;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(r) {
    const { initial: s } = this.props;
    let a;
    if (typeof s == "string" || typeof s == "object") {
      const d = tc(this.props, s, this.presenceContext?.custom);
      d && (a = d[r]);
    }
    if (s && a !== void 0)
      return a;
    const u = this.getBaseTargetFromProps(this.props, r);
    return u !== void 0 && !lt(u) ? u : this.initialValues[r] !== void 0 && a === void 0 ? void 0 : this.baseTarget[r];
  }
  on(r, s) {
    return this.events[r] || (this.events[r] = new zu()), this.events[r].add(s);
  }
  notify(r, ...s) {
    this.events[r] && this.events[r].notify(...s);
  }
  scheduleRenderMicrotask() {
    Zr.render(this.render);
  }
}
class Xm extends yx {
  constructor() {
    super(...arguments), this.KeyframeResolver = $1;
  }
  sortInstanceNodePosition(r, s) {
    return r.compareDocumentPosition(s) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(r, s) {
    const a = r.style;
    return a ? a[s] : void 0;
  }
  removeValueFromRenderState(r, { vars: s, style: a }) {
    delete s[r], delete a[r];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: r } = this.props;
    lt(r) && (this.childSubscription = r.on("change", (s) => {
      this.current && (this.current.textContent = `${s}`);
    }));
  }
}
class Kn {
  constructor(r) {
    this.isMounted = !1, this.node = r;
  }
  update() {
  }
}
function qm({ top: n, left: r, right: s, bottom: a }) {
  return {
    x: { min: r, max: s },
    y: { min: n, max: a }
  };
}
function vx({ x: n, y: r }) {
  return { top: r.min, right: n.max, bottom: r.max, left: n.min };
}
function xx(n, r) {
  if (!r)
    return n;
  const s = r({ x: n.left, y: n.top }), a = r({ x: n.right, y: n.bottom });
  return {
    top: s.y,
    left: s.x,
    bottom: a.y,
    right: a.x
  };
}
function Gl(n) {
  return n === void 0 || n === 1;
}
function Eu({ scale: n, scaleX: r, scaleY: s }) {
  return !Gl(n) || !Gl(r) || !Gl(s);
}
function cr(n) {
  return Eu(n) || Jm(n) || n.z || n.rotate || n.rotateX || n.rotateY || n.skewX || n.skewY;
}
function Jm(n) {
  return Vh(n.x) || Vh(n.y);
}
function Vh(n) {
  return n && n !== "0%";
}
function Oo(n, r, s) {
  const a = n - s, u = r * a;
  return s + u;
}
function Ih(n, r, s, a, u) {
  return u !== void 0 && (n = Oo(n, u, a)), Oo(n, s, a) + r;
}
function Cu(n, r = 0, s = 1, a, u) {
  n.min = Ih(n.min, r, s, a, u), n.max = Ih(n.max, r, s, a, u);
}
function Zm(n, { x: r, y: s }) {
  Cu(n.x, r.translate, r.scale, r.originPoint), Cu(n.y, s.translate, s.scale, s.originPoint);
}
const _h = 0.999999999999, Fh = 1.0000000000001;
function wx(n, r, s, a = !1) {
  const u = s.length;
  if (!u)
    return;
  r.x = r.y = 1;
  let d, f;
  for (let h = 0; h < u; h++) {
    d = s[h], f = d.projectionDelta;
    const { visualElement: m } = d.options;
    m && m.props.style && m.props.style.display === "contents" || (a && d.options.layoutScroll && d.scroll && d !== d.root && (fn(n.x, -d.scroll.offset.x), fn(n.y, -d.scroll.offset.y)), f && (r.x *= f.x.scale, r.y *= f.y.scale, Zm(n, f)), a && cr(d.latestValues) && Ao(n, d.latestValues, d.layout?.layoutBox));
  }
  r.x < Fh && r.x > _h && (r.x = 1), r.y < Fh && r.y > _h && (r.y = 1);
}
function fn(n, r) {
  n.min += r, n.max += r;
}
function zh(n, r, s, a, u = 0.5) {
  const d = Ie(n.min, n.max, u);
  Cu(n, r, s, d, a);
}
function Oh(n, r) {
  return typeof n == "string" ? parseFloat(n) / 100 * (r.max - r.min) : n;
}
function Ao(n, r, s) {
  const a = s ?? n;
  zh(n.x, Oh(r.x, a.x), r.scaleX, r.scale, r.originX), zh(n.y, Oh(r.y, a.y), r.scaleY, r.scale, r.originY);
}
function eg(n, r) {
  return qm(xx(n.getBoundingClientRect(), r));
}
function Sx(n, r, s) {
  const a = eg(n, s), { scroll: u } = r;
  return u && (fn(a.x, u.offset.x), fn(a.y, u.offset.y)), a;
}
const kx = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Px = ti.length;
function Tx(n, r, s) {
  let a = "", u = !0;
  for (let f = 0; f < Px; f++) {
    const h = ti[f], m = n[h];
    if (m === void 0)
      continue;
    let g = !0;
    if (typeof m == "number")
      g = m === (h.startsWith("scale") ? 1 : 0);
    else {
      const y = parseFloat(m);
      g = h.startsWith("scale") ? y === 1 : y === 0;
    }
    if (!g || s) {
      const y = Pu(m, _o[h]);
      if (!g) {
        u = !1;
        const x = kx[h] || h;
        a += `${x}(${y}) `;
      }
      s && (r[h] = y);
    }
  }
  const d = n.pathRotation;
  return d && (u = !1, a += `rotate(${Pu(d, _o.pathRotation)}) `), a = a.trim(), s ? a = s(r, u ? "" : a) : u && (a = "none"), a;
}
function uc(n, r, s) {
  const { style: a, vars: u, transformOrigin: d } = n;
  let f = !1, h = !1;
  for (const m in r) {
    const g = r[m];
    if (ni.has(m)) {
      f = !0;
      continue;
    } else if (lm(m)) {
      u[m] = g;
      continue;
    } else {
      const y = Pu(g, _o[m]);
      m.startsWith("origin") ? (h = !0, d[m] = y) : a[m] = y;
    }
  }
  if (r.transform || (f || s ? a.transform = Tx(r, n.transform, s) : a.transform && (a.transform = "none")), h) {
    const { originX: m = "50%", originY: g = "50%", originZ: y = 0 } = d;
    a.transformOrigin = `${m} ${g} ${y}`;
  }
}
function tg(n, { style: r, vars: s }, a, u) {
  const d = n.style;
  let f;
  for (f in r)
    d[f] = r[f];
  u?.applyProjectionStyles(d, a);
  for (f in s)
    d.setProperty(f, s[f]);
}
function Bh(n, r) {
  return r.max === r.min ? 0 : n / (r.max - r.min) * 100;
}
const Hi = {
  correct: (n, r) => {
    if (!r.target)
      return n;
    if (typeof n == "string")
      if (Z.test(n))
        n = parseFloat(n);
      else
        return n;
    const s = Bh(n, r.target.x), a = Bh(n, r.target.y);
    return `${s}% ${a}%`;
  }
}, Ex = {
  correct: (n, { treeScale: r, projectionDelta: s }) => {
    const a = n, u = tn.parse(n);
    if (u.length > 5)
      return a;
    const d = tn.createTransformer(n), f = typeof u[0] != "number" ? 1 : 0, h = s.x.scale * r.x, m = s.y.scale * r.y;
    u[0 + f] /= h, u[1 + f] /= m;
    const g = Ie(h, m, 0.5);
    return typeof u[2 + f] == "number" && (u[2 + f] /= g), typeof u[3 + f] == "number" && (u[3 + f] /= g), d(u);
  }
}, Au = {
  borderRadius: {
    ...Hi,
    applyTo: [...rc]
  },
  borderTopLeftRadius: Hi,
  borderTopRightRadius: Hi,
  borderBottomLeftRadius: Hi,
  borderBottomRightRadius: Hi,
  boxShadow: Ex
};
function ng(n, { layout: r, layoutId: s }) {
  return ni.has(n) || n.startsWith("origin") || (r || s !== void 0) && (!!Au[n] || n === "opacity");
}
function cc(n, r, s) {
  const a = n.style, u = r?.style, d = {};
  if (!a)
    return d;
  for (const f in a)
    (lt(a[f]) || u && lt(u[f]) || ng(f, n) || s?.getValue(f)?.liveStyle !== void 0) && (d[f] = a[f]);
  return d;
}
function Cx(n) {
  return window.getComputedStyle(n);
}
class Ax extends Xm {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = tg;
  }
  mount(r) {
    bo(!!r.style), super.mount(r);
  }
  readValueFromInstance(r, s) {
    if (ni.has(s))
      return this.projection?.isProjecting ? du(s) : Yv(r, s);
    {
      const a = Cx(r), u = (lm(s) ? a.getPropertyValue(s) : a[s]) || 0;
      return typeof u == "string" ? u.trim() : u;
    }
  }
  measureInstanceViewportBox(r, { transformPagePoint: s }) {
    return eg(r, s);
  }
  build(r, s, a) {
    uc(r, s, a.transformTemplate);
  }
  scrapeMotionValuesFromProps(r, s, a) {
    return cc(r, s, a);
  }
}
const Mx = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, Rx = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function jx(n, r, s = 1, a = 0, u = !0) {
  n.pathLength = 1;
  const d = u ? Mx : Rx;
  n[d.offset] = `${-a}`, n[d.array] = `${r} ${s}`;
}
const Lx = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function rg(n, {
  attrX: r,
  attrY: s,
  attrScale: a,
  pathLength: u,
  pathSpacing: d = 1,
  pathOffset: f = 0,
  // This is object creation, which we try to avoid per-frame.
  ...h
}, m, g, y) {
  if (uc(n, h, g), m) {
    n.style.viewBox && (n.attrs.viewBox = n.style.viewBox);
    return;
  }
  n.attrs = n.style, n.style = {};
  const { attrs: x, style: S } = n;
  x.transform && (S.transform = x.transform, delete x.transform), (S.transform || x.transformOrigin) && (S.transformOrigin = x.transformOrigin ?? "50% 50%", delete x.transformOrigin), S.transform && (S.transformBox = y?.transformBox ?? "fill-box", delete x.transformBox);
  for (const R of Lx)
    x[R] !== void 0 && (S[R] = x[R], delete x[R]);
  r !== void 0 && (x.x = r), s !== void 0 && (x.y = s), a !== void 0 && (x.scale = a), u !== void 0 && jx(x, u, d, f, !1);
}
const ig = /* @__PURE__ */ new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust"
]), sg = (n) => typeof n == "string" && n.toLowerCase() === "svg";
function Dx(n, r, s, a) {
  tg(n, r, void 0, a);
  for (const u in r.attrs)
    n.setAttribute(ig.has(u) ? u : nc(u), r.attrs[u]);
}
function og(n, r, s) {
  const a = cc(n, r, s);
  for (const u in n)
    if (lt(n[u]) || lt(r[u])) {
      const d = ti.indexOf(u) !== -1 ? "attr" + u.charAt(0).toUpperCase() + u.substring(1) : u;
      a[d] = n[u];
    }
  return a;
}
class Nx extends Xm {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = et;
  }
  getBaseTargetFromProps(r, s) {
    return r[s];
  }
  readValueFromInstance(r, s) {
    if (ni.has(s)) {
      const a = Fm(s);
      return a && a.default || 0;
    }
    return s = ig.has(s) ? s : nc(s), r.getAttribute(s);
  }
  scrapeMotionValuesFromProps(r, s, a) {
    return og(r, s, a);
  }
  build(r, s, a) {
    rg(r, s, this.isSVGTag, a.transformTemplate, a.style);
  }
  renderInstance(r, s, a, u) {
    Dx(r, s, a, u);
  }
  mount(r) {
    this.isSVGTag = sg(r.tagName), super.mount(r);
  }
}
const Vx = ac.length;
function ag(n) {
  if (!n)
    return;
  if (!n.isControllingVariants) {
    const s = n.parent ? ag(n.parent) || {} : {};
    return n.props.initial !== void 0 && (s.initial = n.props.initial), s;
  }
  const r = {};
  for (let s = 0; s < Vx; s++) {
    const a = ac[s], u = n.props[a];
    (Ji(u) || u === !1) && (r[a] = u);
  }
  return r;
}
function lg(n, r) {
  if (!Array.isArray(r))
    return !1;
  const s = r.length;
  if (s !== n.length)
    return !1;
  for (let a = 0; a < s; a++)
    if (r[a] !== n[a])
      return !1;
  return !0;
}
const Ix = [...oc].reverse(), _x = oc.length;
function Fx(n) {
  return (r) => Promise.all(r.map(({ animation: s, options: a }) => V1(n, s, a)));
}
function zx(n) {
  let r = Fx(n), s = Uh(), a = !0, u = !1;
  const d = (g) => (y, x) => {
    const S = mr(n, x, g === "exit" ? n.presenceContext?.custom : void 0);
    if (S) {
      const { transition: R, transitionEnd: A, ...j } = S;
      y = { ...y, ...j, ...A };
    }
    return y;
  };
  function f(g) {
    r = g(n);
  }
  function h(g) {
    const { props: y } = n, x = ag(n.parent) || {}, S = [], R = /* @__PURE__ */ new Set();
    let A = {}, j = 1 / 0;
    for (let _ = 0; _ < _x; _++) {
      const O = Ix[_], U = s[O], z = y[O] !== void 0 ? y[O] : x[O], X = Ji(z), fe = O === g ? U.isActive : null;
      fe === !1 && (j = _);
      let Q = z === x[O] && z !== y[O] && X;
      if (Q && (a || u) && n.manuallyAnimateOnMount && (Q = !1), U.protectedKeys = { ...A }, // If it isn't active and hasn't *just* been set as inactive
      !U.isActive && fe === null || // If we didn't and don't have any defined prop for this animation type
      !z && !U.prevProp || // Or if the prop doesn't define an animation
      Ko(z) || typeof z == "boolean")
        continue;
      if (O === "exit" && U.isActive && fe !== !0) {
        U.prevResolvedValues && (A = {
          ...A,
          ...U.prevResolvedValues
        });
        continue;
      }
      const ee = Ox(U.prevProp, z);
      let Se = ee || // If we're making this variant active, we want to always make it active
      O === g && U.isActive && !Q && X || // If we removed a higher-priority variant (i is in reverse order)
      _ > j && X, te = !1;
      const ye = Array.isArray(z) ? z : [z];
      let Pe = ye.reduce(d(O), {});
      fe === !1 && (Pe = {});
      const { prevResolvedValues: Re = {} } = U, me = {
        ...Re,
        ...Pe
      }, Ne = (I) => {
        Se = !0, R.has(I) && (te = !0, R.delete(I)), U.needsAnimating[I] = !0;
        const G = n.getValue(I);
        G && (G.liveStyle = !1);
      };
      for (const I in me) {
        const G = Pe[I], H = Re[I];
        if (A.hasOwnProperty(I))
          continue;
        let T = !1;
        vu(G) && vu(H) ? T = !lg(G, H) || ee : T = G !== H, T ? G != null ? Ne(I) : R.add(I) : G !== void 0 && R.has(I) ? Ne(I) : U.protectedKeys[I] = !0;
      }
      U.prevProp = z, U.prevResolvedValues = Pe, U.isActive && (A = { ...A, ...Pe }), (a || u) && n.blockInitialAnimation && (Se = !1);
      const Te = Q && ee;
      Se && (!Te || te) && S.push(...ye.map((I) => {
        const G = { type: O };
        if (typeof I == "string" && (a || u) && !Te && n.manuallyAnimateOnMount && n.parent) {
          const { parent: H } = n, T = mr(H, I);
          if (H.enteringChildren && T) {
            const { delayChildren: D } = T.transition || {};
            G.delay = Rm(H.enteringChildren, n, D);
          }
        }
        return {
          animation: I,
          options: G
        };
      }));
    }
    if (R.size) {
      const _ = {};
      if (typeof y.initial != "boolean") {
        const O = mr(n, Array.isArray(y.initial) ? y.initial[0] : y.initial);
        O && O.transition && (_.transition = O.transition);
      }
      R.forEach((O) => {
        const U = n.getBaseTarget(O), z = n.getValue(O);
        z && (z.liveStyle = !0), _[O] = U ?? null;
      }), S.push({ animation: _ });
    }
    let L = !!S.length;
    return a && (y.initial === !1 || y.initial === y.animate) && !n.manuallyAnimateOnMount && (L = !1), a = !1, u = !1, L ? r(S) : Promise.resolve();
  }
  function m(g, y) {
    if (s[g].isActive === y)
      return Promise.resolve();
    n.variantChildren?.forEach((S) => S.animationState?.setActive(g, y)), s[g].isActive = y;
    const x = h(g);
    for (const S in s)
      s[S].protectedKeys = {};
    return x;
  }
  return {
    animateChanges: h,
    setActive: m,
    setAnimateFunction: f,
    getState: () => s,
    reset: () => {
      s = Uh(), u = !0;
    }
  };
}
function Ox(n, r) {
  return typeof r == "string" ? r !== n : Array.isArray(r) ? !lg(r, n) : !1;
}
function lr(n = !1) {
  return {
    isActive: n,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Uh() {
  return {
    animate: lr(!0),
    whileInView: lr(),
    whileHover: lr(),
    whileTap: lr(),
    whileDrag: lr(),
    whileFocus: lr(),
    exit: lr()
  };
}
function Mu(n, r) {
  n.min = r.min, n.max = r.max;
}
function Jt(n, r) {
  Mu(n.x, r.x), Mu(n.y, r.y);
}
function Hh(n, r) {
  n.translate = r.translate, n.scale = r.scale, n.originPoint = r.originPoint, n.origin = r.origin;
}
const ug = 1e-4, Bx = 1 - ug, Ux = 1 + ug, cg = 0.01, Hx = 0 - cg, Wx = 0 + cg;
function xt(n) {
  return n.max - n.min;
}
function bx(n, r, s) {
  return Math.abs(n - r) <= s;
}
function Wh(n, r, s, a = 0.5) {
  n.origin = a, n.originPoint = Ie(r.min, r.max, n.origin), n.scale = xt(s) / xt(r), n.translate = Ie(s.min, s.max, n.origin) - n.originPoint, (n.scale >= Bx && n.scale <= Ux || isNaN(n.scale)) && (n.scale = 1), (n.translate >= Hx && n.translate <= Wx || isNaN(n.translate)) && (n.translate = 0);
}
function Qi(n, r, s, a) {
  Wh(n.x, r.x, s.x, a ? a.originX : void 0), Wh(n.y, r.y, s.y, a ? a.originY : void 0);
}
function bh(n, r, s, a = 0) {
  const u = a ? Ie(s.min, s.max, a) : s.min;
  n.min = u + r.min, n.max = n.min + xt(r);
}
function $x(n, r, s, a) {
  bh(n.x, r.x, s.x, a?.x), bh(n.y, r.y, s.y, a?.y);
}
function $h(n, r, s, a = 0) {
  const u = a ? Ie(s.min, s.max, a) : s.min;
  n.min = r.min - u, n.max = n.min + xt(r);
}
function Bo(n, r, s, a) {
  $h(n.x, r.x, s.x, a?.x), $h(n.y, r.y, s.y, a?.y);
}
function Kh(n, r, s, a, u) {
  return n -= r, n = Oo(n, 1 / s, a), u !== void 0 && (n = Oo(n, 1 / u, a)), n;
}
function Kx(n, r = 0, s = 1, a = 0.5, u, d = n, f = n) {
  if (dn.test(r) && (r = parseFloat(r), r = Ie(f.min, f.max, r / 100) - f.min), typeof r != "number")
    return;
  let h = Ie(d.min, d.max, a);
  n === d && (h -= r), n.min = Kh(n.min, r, s, h, u), n.max = Kh(n.max, r, s, h, u);
}
function Gh(n, r, [s, a, u], d, f) {
  Kx(n, r[s], r[a], r[u], r.scale, d, f);
}
const Gx = ["x", "scaleX", "originX"], Yx = ["y", "scaleY", "originY"];
function Yh(n, r, s, a) {
  Gh(n.x, r, Gx, s ? s.x : void 0, a ? a.x : void 0), Gh(n.y, r, Yx, s ? s.y : void 0, a ? a.y : void 0);
}
function Qh(n) {
  return n.translate === 0 && n.scale === 1;
}
function fg(n) {
  return Qh(n.x) && Qh(n.y);
}
function Xh(n, r) {
  return n.min === r.min && n.max === r.max;
}
function Qx(n, r) {
  return Xh(n.x, r.x) && Xh(n.y, r.y);
}
function qh(n, r) {
  return Math.round(n.min) === Math.round(r.min) && Math.round(n.max) === Math.round(r.max);
}
function dg(n, r) {
  return qh(n.x, r.x) && qh(n.y, r.y);
}
function Jh(n) {
  return xt(n.x) / xt(n.y);
}
function Zh(n, r) {
  return n.translate === r.translate && n.scale === r.scale && n.originPoint === r.originPoint;
}
function cn(n) {
  return [n("x"), n("y")];
}
function Xx(n, r, s) {
  let a = "";
  const u = n.x.translate / r.x, d = n.y.translate / r.y, f = s?.z || 0;
  if ((u || d || f) && (a = `translate3d(${u}px, ${d}px, ${f}px) `), (r.x !== 1 || r.y !== 1) && (a += `scale(${1 / r.x}, ${1 / r.y}) `), s) {
    const { transformPerspective: g, rotate: y, pathRotation: x, rotateX: S, rotateY: R, skewX: A, skewY: j } = s;
    g && (a = `perspective(${g}px) ${a}`), y && (a += `rotate(${y}deg) `), x && (a += `rotate(${x}deg) `), S && (a += `rotateX(${S}deg) `), R && (a += `rotateY(${R}deg) `), A && (a += `skewX(${A}deg) `), j && (a += `skewY(${j}deg) `);
  }
  const h = n.x.scale * r.x, m = n.y.scale * r.y;
  return (h !== 1 || m !== 1) && (a += `scale(${h}, ${m})`), a || "none";
}
const qx = rc.length, ep = (n) => typeof n == "string" ? parseFloat(n) : n, tp = (n) => typeof n == "number" || Z.test(n);
function Jx(n, r, s, a, u, d) {
  u ? (n.opacity = Ie(0, s.opacity ?? 1, Zx(a)), n.opacityExit = Ie(r.opacity ?? 1, 0, ew(a))) : d && (n.opacity = Ie(r.opacity ?? 1, s.opacity ?? 1, a));
  for (let f = 0; f < qx; f++) {
    const h = rc[f];
    let m = np(r, h), g = np(s, h);
    if (m === void 0 && g === void 0)
      continue;
    m || (m = 0), g || (g = 0), m === 0 || g === 0 || tp(m) === tp(g) ? (n[h] = Math.max(Ie(ep(m), ep(g), a), 0), (dn.test(g) || dn.test(m)) && (n[h] += "%")) : n[h] = g;
  }
  (r.rotate || s.rotate) && (n.rotate = Ie(r.rotate || 0, s.rotate || 0, a));
}
function np(n, r) {
  return n[r] !== void 0 ? n[r] : n.borderRadius;
}
const Zx = /* @__PURE__ */ hg(0, 0.5, nm), ew = /* @__PURE__ */ hg(0.5, 0.95, Ct);
function hg(n, r, s) {
  return (a) => a < n ? 0 : a > r ? 1 : s(/* @__PURE__ */ qr(n, r, a));
}
function tw(n, r, s) {
  const a = lt(n) ? n : en(n);
  return a.start(ec("", a, r, s)), a.animation;
}
function Zi(n, r, s, a = { passive: !0 }) {
  return n.addEventListener(r, s, a), () => n.removeEventListener(r, s, a);
}
const nw = (n, r) => n.depth - r.depth;
class rw {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(r) {
    Fu(this.children, r), this.isDirty = !0;
  }
  remove(r) {
    Lo(this.children, r), this.isDirty = !0;
  }
  forEach(r) {
    this.isDirty && this.children.sort(nw), this.isDirty = !1, this.children.forEach(r);
  }
}
function iw(n, r) {
  const s = vt.now(), a = ({ timestamp: u }) => {
    const d = u - s;
    d >= r && (Wt(a), n(d - r));
  };
  return Ae.setup(a, !0), () => Wt(a);
}
function Mo(n) {
  return lt(n) ? n.get() : n;
}
class sw {
  constructor() {
    this.members = [];
  }
  add(r) {
    Fu(this.members, r);
    for (let s = this.members.length - 1; s >= 0; s--) {
      const a = this.members[s];
      if (a === r || a === this.lead || a === this.prevLead)
        continue;
      const u = a.instance;
      (!u || u.isConnected === !1) && !a.snapshot && (Lo(this.members, a), a.unmount());
    }
    r.scheduleRender();
  }
  remove(r) {
    if (Lo(this.members, r), r === this.prevLead && (this.prevLead = void 0), r === this.lead) {
      const s = this.members[this.members.length - 1];
      s && this.promote(s);
    }
  }
  relegate(r) {
    for (let s = this.members.indexOf(r) - 1; s >= 0; s--) {
      const a = this.members[s];
      if (a.isPresent !== !1 && a.instance?.isConnected !== !1)
        return this.promote(a), !0;
    }
    return !1;
  }
  promote(r, s) {
    const a = this.lead;
    if (r !== a && (this.prevLead = a, this.lead = r, r.show(), a)) {
      a.updateSnapshot(), r.scheduleRender();
      const { layoutDependency: u } = a.options, { layoutDependency: d } = r.options;
      (u === void 0 || u !== d) && (r.resumeFrom = a, s && (a.preserveOpacity = !0), a.snapshot && (r.snapshot = a.snapshot, r.snapshot.latestValues = a.animationValues || a.latestValues), r.root?.isUpdating && (r.isLayoutDirty = !0)), r.options.crossfade === !1 && a.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((r) => {
      r.options.onExitComplete?.(), r.resumingFrom?.options.onExitComplete?.();
    });
  }
  scheduleRender() {
    this.members.forEach((r) => r.instance && r.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    this.lead?.snapshot && (this.lead.snapshot = void 0);
  }
}
const Ro = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
}, Yl = ["", "X", "Y", "Z"], ow = 1e3;
let aw = 0;
function Ql(n, r, s, a) {
  const { latestValues: u } = r;
  u[n] && (s[n] = u[n], r.setStaticValue(n, 0), a && (a[n] = 0));
}
function pg(n) {
  if (n.hasCheckedOptimisedAppear = !0, n.root === n)
    return;
  const { visualElement: r } = n.options;
  if (!r)
    return;
  const s = Nm(r);
  if (window.MotionHasOptimisedAnimation(s, "transform")) {
    const { layout: u, layoutId: d } = n.options;
    window.MotionCancelOptimisedAnimation(s, "transform", Ae, !(u || d));
  }
  const { parent: a } = n;
  a && !a.hasCheckedOptimisedAppear && pg(a);
}
function mg({ attachResizeListener: n, defaultParent: r, measureScroll: s, checkIsScrollRoot: a, resetTransform: u }) {
  return class {
    constructor(f = {}, h = r?.()) {
      this.id = aw++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(cw), this.nodes.forEach(gw), this.nodes.forEach(yw), this.nodes.forEach(fw);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = f, this.root = h ? h.root || h : this, this.path = h ? [...h.path, h] : [], this.parent = h, this.depth = h ? h.depth + 1 : 0;
      for (let m = 0; m < this.path.length; m++)
        this.path[m].shouldResetTransform = !0;
      this.root === this && (this.nodes = new rw());
    }
    addEventListener(f, h) {
      return this.eventHandlers.has(f) || this.eventHandlers.set(f, new zu()), this.eventHandlers.get(f).add(h);
    }
    notifyListeners(f, ...h) {
      const m = this.eventHandlers.get(f);
      m && m.notify(...h);
    }
    hasListeners(f) {
      return this.eventHandlers.has(f);
    }
    /**
     * Lifecycles
     */
    mount(f) {
      if (this.instance)
        return;
      this.isSVG = sc(f) && !ux(f), this.instance = f;
      const { layoutId: h, layout: m, visualElement: g } = this.options;
      if (g && !g.current && g.mount(f), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (m || h) && (this.isLayoutDirty = !0), n) {
        let y, x = 0;
        const S = () => this.root.updateBlockedByResize = !1;
        Ae.read(() => {
          x = window.innerWidth;
        }), n(f, () => {
          const R = window.innerWidth;
          R !== x && (x = R, this.root.updateBlockedByResize = !0, y && y(), y = iw(S, 250), Ro.hasAnimatedSinceResize && (Ro.hasAnimatedSinceResize = !1, this.nodes.forEach(sp)));
        });
      }
      h && this.root.registerSharedNode(h, this), this.options.animate !== !1 && g && (h || m) && this.addEventListener("didUpdate", ({ delta: y, hasLayoutChanged: x, hasRelativeLayoutChanged: S, layout: R }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const A = this.options.transition || g.getDefaultTransition() || kw, { onLayoutAnimationStart: j, onLayoutAnimationComplete: L } = g.getProps(), _ = !this.targetLayout || !dg(this.targetLayout, R), O = !x && S;
        if (this.options.layoutRoot || this.resumeFrom || O || x && (_ || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const U = {
            ...Zu(A, "layout"),
            onPlay: j,
            onComplete: L
          };
          (g.shouldReduceMotion || this.options.layoutRoot) && (U.delay = 0, U.type = !1), this.startAnimation(U), this.setAnimationOrigin(y, O, U.path);
        } else
          x || sp(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = R;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const f = this.getStack();
      f && f.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), Wt(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
    }
    // Note: currently only running on root node
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(vw), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: f } = this.options;
      return f && f.getProps().transformTemplate;
    }
    willUpdate(f = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && pg(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let y = 0; y < this.path.length; y++) {
        const x = this.path[y];
        x.shouldResetTransform = !0, (typeof x.latestValues.x == "string" || typeof x.latestValues.y == "string") && (x.isLayoutDirty = !0), x.updateScroll("snapshot"), x.options.layoutRoot && x.willUpdate(!1);
      }
      const { layoutId: h, layout: m } = this.options;
      if (h === void 0 && !m)
        return;
      const g = this.getTransformTemplate();
      this.prevTransformTemplateValue = g ? g(this.latestValues, "") : void 0, this.updateSnapshot(), f && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const m = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), m && this.nodes.forEach(hw), this.nodes.forEach(rp);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(ip);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(pw), this.nodes.forEach(mw), this.nodes.forEach(lw), this.nodes.forEach(uw)) : this.nodes.forEach(ip), this.clearAllSnapshots();
      const h = vt.now();
      it.delta = nn(0, 1e3 / 60, h - it.timestamp), it.timestamp = h, it.isProcessing = !0, Bl.update.process(it), Bl.preRender.process(it), Bl.render.process(it), it.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, Zr.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(dw), this.sharedNodes.forEach(xw);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, Ae.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      Ae.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !xt(this.snapshot.measuredBox.x) && !xt(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let m = 0; m < this.path.length; m++)
          this.path[m].updateScroll();
      const f = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = et()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: h } = this.options;
      h && h.notify("LayoutMeasure", this.layout.layoutBox, f ? f.layoutBox : void 0);
    }
    updateScroll(f = "measure") {
      let h = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === f && (h = !1), h && this.instance) {
        const m = a(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: f,
          isRoot: m,
          offset: s(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : m
        };
      }
    }
    resetTransform() {
      if (!u)
        return;
      const f = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, h = this.projectionDelta && !fg(this.projectionDelta), m = this.getTransformTemplate(), g = m ? m(this.latestValues, "") : void 0, y = g !== this.prevTransformTemplateValue;
      f && this.instance && (h || cr(this.latestValues) || y) && (u(this.instance, g), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(f = !0) {
      const h = this.measurePageBox();
      let m = this.removeElementScroll(h);
      return f && (m = this.removeTransform(m)), Pw(m), {
        animationId: this.root.animationId,
        measuredBox: h,
        layoutBox: m,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      const { visualElement: f } = this.options;
      if (!f)
        return et();
      const h = f.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(Tw))) {
        const { scroll: g } = this.root;
        g && (fn(h.x, g.offset.x), fn(h.y, g.offset.y));
      }
      return h;
    }
    removeElementScroll(f) {
      const h = et();
      if (Jt(h, f), this.scroll?.wasRoot)
        return h;
      for (let m = 0; m < this.path.length; m++) {
        const g = this.path[m], { scroll: y, options: x } = g;
        g !== this.root && y && x.layoutScroll && (y.wasRoot && Jt(h, f), fn(h.x, y.offset.x), fn(h.y, y.offset.y));
      }
      return h;
    }
    applyTransform(f, h = !1, m) {
      const g = m || et();
      Jt(g, f);
      for (let y = 0; y < this.path.length; y++) {
        const x = this.path[y];
        !h && x.options.layoutScroll && x.scroll && x !== x.root && (fn(g.x, -x.scroll.offset.x), fn(g.y, -x.scroll.offset.y)), cr(x.latestValues) && Ao(g, x.latestValues, x.layout?.layoutBox);
      }
      return cr(this.latestValues) && Ao(g, this.latestValues, this.layout?.layoutBox), g;
    }
    removeTransform(f) {
      const h = et();
      Jt(h, f);
      for (let m = 0; m < this.path.length; m++) {
        const g = this.path[m];
        if (!cr(g.latestValues))
          continue;
        let y;
        g.instance && (Eu(g.latestValues) && g.updateSnapshot(), y = et(), Jt(y, g.measurePageBox())), Yh(h, g.latestValues, g.snapshot?.layoutBox, y);
      }
      return cr(this.latestValues) && Yh(h, this.latestValues), h;
    }
    setTargetDelta(f) {
      this.targetDelta = f, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(f) {
      this.options = {
        ...this.options,
        ...f,
        crossfade: f.crossfade !== void 0 ? f.crossfade : !0
      };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== it.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(f = !1) {
      const h = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = h.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = h.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = h.isSharedProjectionDirty);
      const m = !!this.resumingFrom || this !== h;
      if (!(f || m && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: y, layoutId: x } = this.options;
      if (!this.layout || !(y || x))
        return;
      this.resolvedRelativeTargetAt = it.timestamp;
      const S = this.getClosestProjectingParent();
      S && this.linkedParentVersion !== S.layoutVersion && !S.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && S && S.layout ? this.createRelativeTarget(S, this.layout.layoutBox, S.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = et(), this.targetWithTransforms = et()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), $x(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : Jt(this.target, this.layout.layoutBox), Zm(this.target, this.targetDelta)) : Jt(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && S && !!S.resumingFrom == !!this.resumingFrom && !S.options.layoutScroll && S.target && this.animationProgress !== 1 ? this.createRelativeTarget(S, this.target, S.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Eu(this.parent.latestValues) || Jm(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(f, h, m) {
      this.relativeParent = f, this.linkedParentVersion = f.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = et(), this.relativeTargetOrigin = et(), Bo(this.relativeTargetOrigin, h, m, this.options.layoutAnchor || void 0), Jt(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const f = this.getLead(), h = !!this.resumingFrom || this !== f;
      let m = !0;
      if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (m = !1), h && (this.isSharedProjectionDirty || this.isTransformDirty) && (m = !1), this.resolvedRelativeTargetAt === it.timestamp && (m = !1), m)
        return;
      const { layout: g, layoutId: y } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(g || y))
        return;
      Jt(this.layoutCorrected, this.layout.layoutBox);
      const x = this.treeScale.x, S = this.treeScale.y;
      wx(this.layoutCorrected, this.treeScale, this.path, h), f.layout && !f.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (f.target = f.layout.layoutBox, f.targetWithTransforms = et());
      const { target: R } = f;
      if (!R) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Hh(this.prevProjectionDelta.x, this.projectionDelta.x), Hh(this.prevProjectionDelta.y, this.projectionDelta.y)), Qi(this.projectionDelta, this.layoutCorrected, R, this.latestValues), (this.treeScale.x !== x || this.treeScale.y !== S || !Zh(this.projectionDelta.x, this.prevProjectionDelta.x) || !Zh(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", R));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(f = !0) {
      if (this.options.visualElement?.scheduleRender(), f) {
        const h = this.getStack();
        h && h.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = Qr(), this.projectionDelta = Qr(), this.projectionDeltaWithTransform = Qr();
    }
    setAnimationOrigin(f, h = !1, m) {
      const g = this.snapshot, y = g ? g.latestValues : {}, x = { ...this.latestValues }, S = Qr();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !h;
      const R = et(), A = g ? g.source : void 0, j = this.layout ? this.layout.source : void 0, L = A !== j, _ = this.getStack(), O = !_ || _.members.length <= 1, U = !!(L && !O && this.options.crossfade === !0 && !this.path.some(Sw));
      this.animationProgress = 0;
      let z;
      const X = m?.interpolateProjection(f);
      this.mixTargetDelta = (fe) => {
        const Q = fe / 1e3, ee = X?.(Q);
        ee ? (S.x.translate = ee.x, S.x.scale = Ie(f.x.scale, 1, Q), S.x.origin = f.x.origin, S.x.originPoint = f.x.originPoint, S.y.translate = ee.y, S.y.scale = Ie(f.y.scale, 1, Q), S.y.origin = f.y.origin, S.y.originPoint = f.y.originPoint) : (op(S.x, f.x, Q), op(S.y, f.y, Q)), this.setTargetDelta(S), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Bo(R, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), ww(this.relativeTarget, this.relativeTargetOrigin, R, Q), z && Qx(this.relativeTarget, z) && (this.isProjectionDirty = !1), z || (z = et()), Jt(z, this.relativeTarget)), L && (this.animationValues = x, Jx(x, y, this.latestValues, Q, U, O)), ee && ee.rotate !== void 0 && (this.animationValues || (this.animationValues = x), this.animationValues.pathRotation = ee.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = Q;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(f) {
      this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && (Wt(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = Ae.update(() => {
        Ro.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = en(0)), this.motionValue.jump(0, !1), this.currentAnimation = tw(this.motionValue, [0, 1e3], {
          ...f,
          velocity: 0,
          isSync: !0,
          onUpdate: (h) => {
            this.mixTargetDelta(h), f.onUpdate && f.onUpdate(h);
          },
          onComplete: () => {
            f.onComplete && f.onComplete(), this.completeAnimation();
          }
        }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const f = this.getStack();
      f && f.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(ow), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const f = this.getLead();
      let { targetWithTransforms: h, target: m, layout: g, latestValues: y } = f;
      if (!(!h || !m || !g)) {
        if (this !== f && this.layout && g && gg(this.options.animationType, this.layout.layoutBox, g.layoutBox)) {
          m = this.target || et();
          const x = xt(this.layout.layoutBox.x);
          m.x.min = f.target.x.min, m.x.max = m.x.min + x;
          const S = xt(this.layout.layoutBox.y);
          m.y.min = f.target.y.min, m.y.max = m.y.min + S;
        }
        Jt(h, m), Ao(h, y), Qi(this.projectionDeltaWithTransform, this.layoutCorrected, h, y);
      }
    }
    registerSharedNode(f, h) {
      this.sharedNodes.has(f) || this.sharedNodes.set(f, new sw()), this.sharedNodes.get(f).add(h);
      const g = h.options.initialPromotionConfig;
      h.promote({
        transition: g ? g.transition : void 0,
        preserveFollowOpacity: g && g.shouldPreserveFollowOpacity ? g.shouldPreserveFollowOpacity(h) : void 0
      });
    }
    isLead() {
      const f = this.getStack();
      return f ? f.lead === this : !0;
    }
    getLead() {
      const { layoutId: f } = this.options;
      return f ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const { layoutId: f } = this.options;
      return f ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const { layoutId: f } = this.options;
      if (f)
        return this.root.sharedNodes.get(f);
    }
    promote({ needsReset: f, transition: h, preserveFollowOpacity: m } = {}) {
      const g = this.getStack();
      g && g.promote(this, m), f && (this.projectionDelta = void 0, this.needsReset = !0), h && this.setOptions({ transition: h });
    }
    relegate() {
      const f = this.getStack();
      return f ? f.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: f } = this.options;
      if (!f)
        return;
      let h = !1;
      const { latestValues: m } = f;
      if ((m.z || m.rotate || m.rotateX || m.rotateY || m.rotateZ || m.skewX || m.skewY) && (h = !0), !h)
        return;
      const g = {};
      m.z && Ql("z", f, g, this.animationValues);
      for (let y = 0; y < Yl.length; y++)
        Ql(`rotate${Yl[y]}`, f, g, this.animationValues), Ql(`skew${Yl[y]}`, f, g, this.animationValues);
      f.render();
      for (const y in g)
        f.setStaticValue(y, g[y]), this.animationValues && (this.animationValues[y] = g[y]);
      f.scheduleRender();
    }
    applyProjectionStyles(f, h) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        f.visibility = "hidden";
        return;
      }
      const m = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, f.visibility = "", f.opacity = "", f.pointerEvents = Mo(h?.pointerEvents) || "", f.transform = m ? m(this.latestValues, "") : "none";
        return;
      }
      const g = this.getLead();
      if (!this.projectionDelta || !this.layout || !g.target) {
        this.options.layoutId && (f.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, f.pointerEvents = Mo(h?.pointerEvents) || ""), this.hasProjected && !cr(this.latestValues) && (f.transform = m ? m({}, "") : "none", this.hasProjected = !1);
        return;
      }
      f.visibility = "";
      const y = g.animationValues || g.latestValues;
      this.applyTransformsToTarget();
      let x = Xx(this.projectionDeltaWithTransform, this.treeScale, y);
      m && (x = m(y, x)), f.transform = x;
      const { x: S, y: R } = this.projectionDelta;
      f.transformOrigin = `${S.origin * 100}% ${R.origin * 100}% 0`, g.animationValues ? f.opacity = g === this ? y.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : y.opacityExit : f.opacity = g === this ? y.opacity !== void 0 ? y.opacity : "" : y.opacityExit !== void 0 ? y.opacityExit : 0;
      for (const A in Au) {
        if (y[A] === void 0)
          continue;
        const { correct: j, applyTo: L, isCSSVariable: _ } = Au[A], O = x === "none" ? y[A] : j(y[A], g);
        if (L) {
          const U = L.length;
          for (let z = 0; z < U; z++)
            f[L[z]] = O;
        } else
          _ ? this.options.visualElement.renderState.vars[A] = O : f[A] = O;
      }
      this.options.layoutId && (f.pointerEvents = g === this ? Mo(h?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((f) => f.currentAnimation?.stop()), this.root.nodes.forEach(rp), this.root.sharedNodes.clear();
    }
  };
}
function lw(n) {
  n.updateLayout();
}
function uw(n) {
  const r = n.resumeFrom?.snapshot || n.snapshot;
  if (n.isLead() && n.layout && r && n.hasListeners("didUpdate")) {
    const { layoutBox: s, measuredBox: a } = n.layout, { animationType: u } = n.options, d = r.source !== n.layout.source;
    if (u === "size")
      cn((y) => {
        const x = d ? r.measuredBox[y] : r.layoutBox[y], S = xt(x);
        x.min = s[y].min, x.max = x.min + S;
      });
    else if (u === "x" || u === "y") {
      const y = u === "x" ? "y" : "x";
      Mu(d ? r.measuredBox[y] : r.layoutBox[y], s[y]);
    } else gg(u, r.layoutBox, s) && cn((y) => {
      const x = d ? r.measuredBox[y] : r.layoutBox[y], S = xt(s[y]);
      x.max = x.min + S, n.relativeTarget && !n.currentAnimation && (n.isProjectionDirty = !0, n.relativeTarget[y].max = n.relativeTarget[y].min + S);
    });
    const f = Qr();
    Qi(f, s, r.layoutBox);
    const h = Qr();
    d ? Qi(h, n.applyTransform(a, !0), r.measuredBox) : Qi(h, s, r.layoutBox);
    const m = !fg(f);
    let g = !1;
    if (!n.resumeFrom) {
      const y = n.getClosestProjectingParent();
      if (y && !y.resumeFrom) {
        const { snapshot: x, layout: S } = y;
        if (x && S) {
          const R = n.options.layoutAnchor || void 0, A = et();
          Bo(A, r.layoutBox, x.layoutBox, R);
          const j = et();
          Bo(j, s, S.layoutBox, R), dg(A, j) || (g = !0), y.options.layoutRoot && (n.relativeTarget = j, n.relativeTargetOrigin = A, n.relativeParent = y);
        }
      }
    }
    n.notifyListeners("didUpdate", {
      layout: s,
      snapshot: r,
      delta: h,
      layoutDelta: f,
      hasLayoutChanged: m,
      hasRelativeLayoutChanged: g
    });
  } else if (n.isLead()) {
    const { onExitComplete: s } = n.options;
    s && s();
  }
  n.options.transition = void 0;
}
function cw(n) {
  n.parent && (n.isProjecting() || (n.isProjectionDirty = n.parent.isProjectionDirty), n.isSharedProjectionDirty || (n.isSharedProjectionDirty = !!(n.isProjectionDirty || n.parent.isProjectionDirty || n.parent.isSharedProjectionDirty)), n.isTransformDirty || (n.isTransformDirty = n.parent.isTransformDirty));
}
function fw(n) {
  n.isProjectionDirty = n.isSharedProjectionDirty = n.isTransformDirty = !1;
}
function dw(n) {
  n.clearSnapshot();
}
function rp(n) {
  n.clearMeasurements();
}
function hw(n) {
  n.isLayoutDirty = !0, n.updateLayout();
}
function ip(n) {
  n.isLayoutDirty = !1;
}
function pw(n) {
  n.isAnimationBlocked && n.layout && !n.isLayoutDirty && (n.snapshot = n.layout, n.isLayoutDirty = !0);
}
function mw(n) {
  const { visualElement: r } = n.options;
  r && r.getProps().onBeforeLayoutMeasure && r.notify("BeforeLayoutMeasure"), n.resetTransform();
}
function sp(n) {
  n.finishAnimation(), n.targetDelta = n.relativeTarget = n.target = void 0, n.isProjectionDirty = !0;
}
function gw(n) {
  n.resolveTargetDelta();
}
function yw(n) {
  n.calcProjection();
}
function vw(n) {
  n.resetSkewAndRotation();
}
function xw(n) {
  n.removeLeadSnapshot();
}
function op(n, r, s) {
  n.translate = Ie(r.translate, 0, s), n.scale = Ie(r.scale, 1, s), n.origin = r.origin, n.originPoint = r.originPoint;
}
function ap(n, r, s, a) {
  n.min = Ie(r.min, s.min, a), n.max = Ie(r.max, s.max, a);
}
function ww(n, r, s, a) {
  ap(n.x, r.x, s.x, a), ap(n.y, r.y, s.y, a);
}
function Sw(n) {
  return n.animationValues && n.animationValues.opacityExit !== void 0;
}
const kw = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, lp = (n) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(n), up = lp("applewebkit/") && !lp("chrome/") ? Math.round : Ct;
function cp(n) {
  n.min = up(n.min), n.max = up(n.max);
}
function Pw(n) {
  cp(n.x), cp(n.y);
}
function gg(n, r, s) {
  return n === "position" || n === "preserve-aspect" && !bx(Jh(r), Jh(s), 0.2);
}
function Tw(n) {
  return n !== n.root && n.scroll?.wasRoot;
}
const Ew = mg({
  attachResizeListener: (n, r) => Zi(n, "resize", r),
  measureScroll: () => ({
    x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
    y: document.documentElement.scrollTop || document.body?.scrollTop || 0
  }),
  checkIsScrollRoot: () => !0
}), Xl = {
  current: void 0
}, yg = mg({
  measureScroll: (n) => ({
    x: n.scrollLeft,
    y: n.scrollTop
  }),
  defaultParent: () => {
    if (!Xl.current) {
      const n = new Ew({});
      n.mount(window), n.setOptions({ layoutScroll: !0 }), Xl.current = n;
    }
    return Xl.current;
  },
  resetTransform: (n, r) => {
    n.style.transform = r !== void 0 ? r : "none";
  },
  checkIsScrollRoot: (n) => window.getComputedStyle(n).position === "fixed"
}), es = b.createContext({
  transformPagePoint: (n) => n,
  isStatic: !1,
  reducedMotion: "never"
});
function Cw(n = !0) {
  const r = b.useContext(_u);
  if (r === null)
    return [!0, null];
  const { isPresent: s, onExitComplete: a, register: u } = r, d = b.useId();
  b.useEffect(() => {
    if (n)
      return u(d);
  }, [n]);
  const f = b.useCallback(() => n && a && a(d), [d, a, n]);
  return !s && a ? [!1, f] : [!0];
}
const vg = b.createContext({ strict: !1 }), fp = {
  animation: [
    "animate",
    "variants",
    "whileHover",
    "whileTap",
    "exit",
    "whileInView",
    "whileFocus",
    "whileDrag"
  ],
  exit: ["exit"],
  drag: ["drag", "dragControls"],
  focus: ["whileFocus"],
  hover: ["whileHover", "onHoverStart", "onHoverEnd"],
  tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
  pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
  inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
  layout: ["layout", "layoutId"]
};
let dp = !1;
function Aw() {
  if (dp)
    return;
  const n = {};
  for (const r in fp)
    n[r] = {
      isEnabled: (s) => fp[r].some((a) => !!s[a])
    };
  Qm(n), dp = !0;
}
function xg() {
  return Aw(), gx();
}
function Mw(n) {
  const r = xg();
  for (const s in n)
    r[s] = {
      ...r[s],
      ...n[s]
    };
  Qm(r);
}
const Rw = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport"
]);
function Uo(n) {
  return n.startsWith("while") || n.startsWith("drag") && n !== "draggable" || n.startsWith("layout") || n.startsWith("onTap") || n.startsWith("onPan") || n.startsWith("onLayout") || Rw.has(n);
}
let wg = (n) => !Uo(n);
function Sg(n) {
  typeof n == "function" && (wg = (r) => r.startsWith("on") ? !Uo(r) : n(r));
}
try {
  Sg(require("@emotion/is-prop-valid").default);
} catch {
}
function jw(n, r, s) {
  const a = {};
  for (const u in n)
    u === "values" && typeof n.values == "object" || lt(n[u]) || (wg(u) || s === !0 && Uo(u) || !r && !Uo(u) || // If trying to use native HTML drag events, forward drag listeners
    n.draggable && u.startsWith("onDrag")) && (a[u] = n[u]);
  return a;
}
function Lw({ children: n, isValidProp: r, ...s }) {
  r && Sg(r);
  const a = b.useContext(es);
  s = { ...a, ...s }, s.transition = Ju(s.transition, a.transition), s.isStatic = gr(() => s.isStatic);
  const u = b.useMemo(() => s, [
    JSON.stringify(s.transition),
    s.transformPagePoint,
    s.reducedMotion,
    s.skipAnimations
  ]);
  return v.jsx(es.Provider, { value: u, children: n });
}
const Yo = /* @__PURE__ */ b.createContext({});
function Dw(n, r) {
  if (Go(n)) {
    const { initial: s, animate: a } = n;
    return {
      initial: s === !1 || Ji(s) ? s : void 0,
      animate: Ji(a) ? a : void 0
    };
  }
  return n.inherit !== !1 ? r : {};
}
function Nw(n) {
  const { initial: r, animate: s } = Dw(n, b.useContext(Yo));
  return b.useMemo(() => ({ initial: r, animate: s }), [hp(r), hp(s)]);
}
function hp(n) {
  return Array.isArray(n) ? n.join(" ") : n;
}
const fc = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function kg(n, r, s) {
  for (const a in r)
    !lt(r[a]) && !ng(a, s) && (n[a] = r[a]);
}
function Vw({ transformTemplate: n }, r) {
  return b.useMemo(() => {
    const s = fc();
    return uc(s, r, n), Object.assign({}, s.vars, s.style);
  }, [r]);
}
function Iw(n, r) {
  const s = n.style || {}, a = {};
  return kg(a, s, n), Object.assign(a, Vw(n, r)), a;
}
function _w(n, r) {
  const s = {}, a = Iw(n, r);
  return n.drag && n.dragListener !== !1 && (s.draggable = !1, a.userSelect = a.WebkitUserSelect = a.WebkitTouchCallout = "none", a.touchAction = n.drag === !0 ? "none" : `pan-${n.drag === "x" ? "y" : "x"}`), n.tabIndex === void 0 && (n.onTap || n.onTapStart || n.whileTap) && (s.tabIndex = 0), s.style = a, s;
}
const Pg = () => ({
  ...fc(),
  attrs: {}
});
function Fw(n, r, s, a) {
  const u = b.useMemo(() => {
    const d = Pg();
    return rg(d, r, sg(a), n.transformTemplate, n.style), {
      ...d.attrs,
      style: { ...d.style }
    };
  }, [r]);
  if (n.style) {
    const d = {};
    kg(d, n.style, n), u.style = { ...d, ...u.style };
  }
  return u;
}
const zw = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function dc(n) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof n != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    n.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(zw.indexOf(n) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(n))
    )
  );
}
function Ow(n, r, s, { latestValues: a }, u, d = !1, f) {
  const m = (f ?? dc(n) ? Fw : _w)(r, a, u, n), g = jw(r, typeof n == "string", d), y = n !== b.Fragment ? { ...g, ...m, ref: s } : {}, { children: x } = r, S = b.useMemo(() => lt(x) ? x.get() : x, [x]);
  return b.createElement(n, {
    ...y,
    children: S
  });
}
function Bw({ scrapeMotionValuesFromProps: n, createRenderState: r }, s, a, u) {
  return {
    latestValues: Uw(s, a, u, n),
    renderState: r()
  };
}
function Uw(n, r, s, a) {
  const u = {}, d = a(n, {});
  for (const S in d)
    u[S] = Mo(d[S]);
  let { initial: f, animate: h } = n;
  const m = Go(n), g = Gm(n);
  r && g && !m && n.inherit !== !1 && (f === void 0 && (f = r.initial), h === void 0 && (h = r.animate));
  let y = s ? s.initial === !1 : !1;
  y = y || f === !1;
  const x = y ? h : f;
  if (x && typeof x != "boolean" && !Ko(x)) {
    const S = Array.isArray(x) ? x : [x];
    for (let R = 0; R < S.length; R++) {
      const A = tc(n, S[R]);
      if (A) {
        const { transitionEnd: j, transition: L, ..._ } = A;
        for (const O in _) {
          let U = _[O];
          if (Array.isArray(U)) {
            const z = y ? U.length - 1 : 0;
            U = U[z];
          }
          U !== null && (u[O] = U);
        }
        for (const O in j)
          u[O] = j[O];
      }
    }
  }
  return u;
}
const Tg = (n) => (r, s) => {
  const a = b.useContext(Yo), u = b.useContext(_u), d = () => Bw(n, r, a, u);
  return s ? d() : gr(d);
}, Hw = /* @__PURE__ */ Tg({
  scrapeMotionValuesFromProps: cc,
  createRenderState: fc
}), Ww = /* @__PURE__ */ Tg({
  scrapeMotionValuesFromProps: og,
  createRenderState: Pg
}), bw = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
function $w(n, r, s) {
  const a = b.useRef(s);
  b.useInsertionEffect(() => {
    a.current = s;
  });
  const u = b.useRef(null);
  return b.useCallback((d) => {
    d && n.onMount?.(d), r && (d ? r.mount(d) : r.unmount());
    const f = a.current;
    if (typeof f == "function")
      if (d) {
        const h = f(d);
        typeof h == "function" && (u.current = h);
      } else u.current ? (u.current(), u.current = null) : f(d);
    else f && (f.current = d);
  }, [r]);
}
const Eg = b.createContext({});
function Kr(n) {
  return n && typeof n == "object" && Object.prototype.hasOwnProperty.call(n, "current");
}
function Kw(n, r, s, a, u, d) {
  const { visualElement: f } = b.useContext(Yo), h = b.useContext(vg), m = b.useContext(_u), g = b.useContext(es), y = g.reducedMotion, x = g.skipAnimations, S = b.useRef(null), R = b.useRef(!1);
  a = a || h.renderer, !S.current && a && (S.current = a(n, {
    visualState: r,
    parent: f,
    props: s,
    presenceContext: m,
    blockInitialAnimation: m ? m.initial === !1 : !1,
    reducedMotionConfig: y,
    skipAnimations: x,
    isSVG: d
  }), R.current && S.current && (S.current.manuallyAnimateOnMount = !0));
  const A = S.current, j = b.useContext(Eg);
  A && !A.projection && u && (A.type === "html" || A.type === "svg") && Gw(S.current, s, u, j);
  const L = b.useRef(!1);
  b.useInsertionEffect(() => {
    A && L.current && A.update(s, m);
  });
  const _ = s[Dm], O = b.useRef(!!_ && typeof window < "u" && !window.MotionHandoffIsComplete?.(_) && window.MotionHasOptimisedAnimation?.(_));
  return Iu(() => {
    R.current = !0, A && (L.current = !0, window.MotionIsMounted = !0, A.updateFeatures(), A.scheduleRenderMicrotask(), O.current && A.animationState && A.animationState.animateChanges());
  }), b.useEffect(() => {
    A && (!O.current && A.animationState && A.animationState.animateChanges(), O.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(_);
    }), O.current = !1), A.enteringChildren = void 0);
  }), A;
}
function Gw(n, r, s, a) {
  const { layoutId: u, layout: d, drag: f, dragConstraints: h, layoutScroll: m, layoutRoot: g, layoutAnchor: y, layoutCrossfade: x } = r;
  n.projection = new s(n.latestValues, r["data-framer-portal-id"] ? void 0 : Cg(n.parent)), n.projection.setOptions({
    layoutId: u,
    layout: d,
    alwaysMeasureLayout: !!f || h && Kr(h),
    visualElement: n,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof d == "string" ? d : "both",
    initialPromotionConfig: a,
    crossfade: x,
    layoutScroll: m,
    layoutRoot: g,
    layoutAnchor: y
  });
}
function Cg(n) {
  if (n)
    return n.options.allowProjection !== !1 ? n.projection : Cg(n.parent);
}
function ql(n, { forwardMotionProps: r = !1, type: s } = {}, a, u) {
  a && Mw(a);
  const d = s ? s === "svg" : dc(n), f = d ? Ww : Hw;
  function h(g, y) {
    let x;
    const S = {
      ...b.useContext(es),
      ...g,
      layoutId: Yw(g)
    }, { isStatic: R } = S, A = Nw(g), j = f(g, R);
    if (!R && typeof window < "u") {
      Qw();
      const L = Xw(S);
      x = L.MeasureLayout, A.visualElement = Kw(n, j, S, u, L.ProjectionNode, d);
    }
    return v.jsxs(Yo.Provider, { value: A, children: [x && A.visualElement ? v.jsx(x, { visualElement: A.visualElement, ...S }) : null, Ow(n, g, $w(j, A.visualElement, y), j, R, r, d)] });
  }
  h.displayName = `motion.${typeof n == "string" ? n : `create(${n.displayName ?? n.name ?? ""})`}`;
  const m = b.forwardRef(h);
  return m[bw] = n, m;
}
function Yw({ layoutId: n }) {
  const r = b.useContext($p).id;
  return r && n !== void 0 ? r + "-" + n : n;
}
function Qw(n, r) {
  b.useContext(vg).strict;
}
function Xw(n) {
  const r = xg(), { drag: s, layout: a } = r;
  if (!s && !a)
    return {};
  const u = { ...s, ...a };
  return {
    MeasureLayout: s?.isEnabled(n) || a?.isEnabled(n) ? u.MeasureLayout : void 0,
    ProjectionNode: u.ProjectionNode
  };
}
function qw(n, r) {
  if (typeof Proxy > "u")
    return ql;
  const s = /* @__PURE__ */ new Map(), a = (d, f) => ql(d, f, n, r), u = (d, f) => a(d, f);
  return new Proxy(u, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (d, f) => f === "create" ? a : (s.has(f) || s.set(f, ql(f, void 0, n, r)), s.get(f))
  });
}
const Jw = (n, r) => r.isSVG ?? dc(n) ? new Nx(r) : new Ax(r, {
  allowProjection: n !== b.Fragment
});
class Zw extends Kn {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(r) {
    super(r), r.animationState || (r.animationState = zx(r));
  }
  updateAnimationControlsSubscription() {
    const { animate: r } = this.node.getProps();
    Ko(r) && (this.unmountControls = r.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: r } = this.node.getProps(), { animate: s } = this.node.prevProps || {};
    r !== s && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
let eS = 0;
class tS extends Kn {
  constructor() {
    super(...arguments), this.id = eS++, this.isExitComplete = !1;
  }
  update() {
    if (!this.node.presenceContext)
      return;
    const { isPresent: r, onExitComplete: s } = this.node.presenceContext, { isPresent: a } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || r === a)
      return;
    if (r && a === !1) {
      if (this.isExitComplete) {
        const { initial: d, custom: f } = this.node.getProps();
        if (typeof d == "string" || typeof d == "object" && d !== null && !Array.isArray(d)) {
          const h = mr(this.node, d, f);
          if (h) {
            const { transition: m, transitionEnd: g, ...y } = h;
            for (const x in y)
              this.node.getValue(x)?.jump(y[x]);
          }
        }
        this.node.animationState.reset(), this.node.animationState.animateChanges();
      } else
        this.node.animationState.setActive("exit", !1);
      this.isExitComplete = !1;
      return;
    }
    const u = this.node.animationState.setActive("exit", !r);
    s && !r && u.then(() => {
      this.isExitComplete = !0, s(this.id);
    });
  }
  mount() {
    const { register: r, onExitComplete: s } = this.node.presenceContext || {};
    s && s(this.id), r && (this.unmount = r(this.id));
  }
  unmount() {
  }
}
const nS = {
  animation: {
    Feature: Zw
  },
  exit: {
    Feature: tS
  }
};
function ss(n) {
  return {
    point: {
      x: n.pageX,
      y: n.pageY
    }
  };
}
const rS = (n) => (r) => ic(r) && n(r, ss(r));
function Xi(n, r, s, a) {
  return Zi(n, r, rS(s), a);
}
const Ag = ({ current: n }) => n ? n.ownerDocument.defaultView : null, pp = (n, r) => Math.abs(n - r);
function iS(n, r) {
  const s = pp(n.x, r.x), a = pp(n.y, r.y);
  return Math.sqrt(s ** 2 + a ** 2);
}
const mp = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Mg {
  constructor(r, s, { transformPagePoint: a, contextWindow: u = window, dragSnapToOrigin: d = !1, distanceThreshold: f = 3, element: h } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (A) => {
      this.handleScroll(A.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = xo(this.lastRawMoveEventInfo, this.transformPagePoint));
      const A = Jl(this.lastMoveEventInfo, this.history), j = this.startEvent !== null, L = iS(A.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!j && !L)
        return;
      const { point: _ } = A, { timestamp: O } = it;
      this.history.push({ ..._, timestamp: O });
      const { onStart: U, onMove: z } = this.handlers;
      j || (U && U(this.lastMoveEvent, A), this.startEvent = this.lastMoveEvent), z && z(this.lastMoveEvent, A);
    }, this.handlePointerMove = (A, j) => {
      this.lastMoveEvent = A, this.lastRawMoveEventInfo = j, this.lastMoveEventInfo = xo(j, this.transformPagePoint), Ae.update(this.updatePoint, !0);
    }, this.handlePointerUp = (A, j) => {
      this.end();
      const { onEnd: L, onSessionEnd: _, resumeAnimation: O } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && O && O(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const U = Jl(A.type === "pointercancel" ? this.lastMoveEventInfo : xo(j, this.transformPagePoint), this.history);
      this.startEvent && L && L(A, U), _ && _(A, U);
    }, !ic(r))
      return;
    this.dragSnapToOrigin = d, this.handlers = s, this.transformPagePoint = a, this.distanceThreshold = f, this.contextWindow = u || window;
    const m = ss(r), g = xo(m, this.transformPagePoint), { point: y } = g, { timestamp: x } = it;
    this.history = [{ ...y, timestamp: x }];
    const { onSessionStart: S } = s;
    S && S(r, Jl(g, this.history));
    const R = { passive: !0, capture: !0 };
    this.removeListeners = ns(Xi(this.contextWindow, "pointermove", this.handlePointerMove, R), Xi(this.contextWindow, "pointerup", this.handlePointerUp, R), Xi(this.contextWindow, "pointercancel", this.handlePointerUp, R)), h && this.startScrollTracking(h);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(r) {
    let s = r.parentElement;
    for (; s; ) {
      const a = getComputedStyle(s);
      (mp.has(a.overflowX) || mp.has(a.overflowY)) && this.scrollPositions.set(s, {
        x: s.scrollLeft,
        y: s.scrollTop
      }), s = s.parentElement;
    }
    this.scrollPositions.set(window, {
      x: window.scrollX,
      y: window.scrollY
    }), window.addEventListener("scroll", this.onElementScroll, {
      capture: !0
    }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
      window.removeEventListener("scroll", this.onElementScroll, {
        capture: !0
      }), window.removeEventListener("scroll", this.onWindowScroll);
    };
  }
  /**
   * Handle scroll compensation during drag.
   *
   * For element scroll: adjusts history origin since pageX/pageY doesn't change.
   * For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
   */
  handleScroll(r) {
    const s = this.scrollPositions.get(r);
    if (!s)
      return;
    const a = r === window, u = a ? { x: window.scrollX, y: window.scrollY } : {
      x: r.scrollLeft,
      y: r.scrollTop
    }, d = { x: u.x - s.x, y: u.y - s.y };
    d.x === 0 && d.y === 0 || (a ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += d.x, this.lastMoveEventInfo.point.y += d.y) : this.history.length > 0 && (this.history[0].x -= d.x, this.history[0].y -= d.y), this.scrollPositions.set(r, u), Ae.update(this.updatePoint, !0));
  }
  updateHandlers(r) {
    this.handlers = r;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), Wt(this.updatePoint);
  }
}
function xo(n, r) {
  return r ? { point: r(n.point) } : n;
}
function gp(n, r) {
  return { x: n.x - r.x, y: n.y - r.y };
}
function Jl({ point: n }, r) {
  return {
    point: n,
    delta: gp(n, Rg(r)),
    offset: gp(n, sS(r)),
    velocity: oS(r, 0.1)
  };
}
function sS(n) {
  return n[0];
}
function Rg(n) {
  return n[n.length - 1];
}
function oS(n, r) {
  if (n.length < 2)
    return { x: 0, y: 0 };
  let s = n.length - 1, a = null;
  const u = Rg(n);
  for (; s >= 0 && (a = n[s], !(u.timestamp - a.timestamp > /* @__PURE__ */ Lt(r))); )
    s--;
  if (!a)
    return { x: 0, y: 0 };
  a === n[0] && n.length > 2 && u.timestamp - a.timestamp > /* @__PURE__ */ Lt(r) * 2 && (a = n[1]);
  const d = /* @__PURE__ */ Ht(u.timestamp - a.timestamp);
  if (d === 0)
    return { x: 0, y: 0 };
  const f = {
    x: (u.x - a.x) / d,
    y: (u.y - a.y) / d
  };
  return f.x === 1 / 0 && (f.x = 0), f.y === 1 / 0 && (f.y = 0), f;
}
function aS(n, { min: r, max: s }, a) {
  return r !== void 0 && n < r ? n = a ? Ie(r, n, a.min) : Math.max(n, r) : s !== void 0 && n > s && (n = a ? Ie(s, n, a.max) : Math.min(n, s)), n;
}
function yp(n, r, s) {
  return {
    min: r !== void 0 ? n.min + r : void 0,
    max: s !== void 0 ? n.max + s - (n.max - n.min) : void 0
  };
}
function lS(n, { top: r, left: s, bottom: a, right: u }) {
  return {
    x: yp(n.x, s, u),
    y: yp(n.y, r, a)
  };
}
function vp(n, r) {
  let s = r.min - n.min, a = r.max - n.max;
  return r.max - r.min < n.max - n.min && ([s, a] = [a, s]), { min: s, max: a };
}
function uS(n, r) {
  return {
    x: vp(n.x, r.x),
    y: vp(n.y, r.y)
  };
}
function cS(n, r) {
  let s = 0.5;
  const a = xt(n), u = xt(r);
  return u > a ? s = /* @__PURE__ */ qr(r.min, r.max - a, n.min) : a > u && (s = /* @__PURE__ */ qr(n.min, n.max - u, r.min)), nn(0, 1, s);
}
function fS(n, r) {
  const s = {};
  return r.min !== void 0 && (s.min = r.min - n.min), r.max !== void 0 && (s.max = r.max - n.min), s;
}
const Ru = 0.35;
function dS(n = Ru) {
  return n === !1 ? n = 0 : n === !0 && (n = Ru), {
    x: xp(n, "left", "right"),
    y: xp(n, "top", "bottom")
  };
}
function xp(n, r, s) {
  return {
    min: wp(n, r),
    max: wp(n, s)
  };
}
function wp(n, r) {
  return typeof n == "number" ? n : n[r] || 0;
}
const hS = /* @__PURE__ */ new WeakMap();
class pS {
  constructor(r) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = et(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = r;
  }
  start(r, { snapToCursor: s = !1, distanceThreshold: a } = {}) {
    const { presenceContext: u } = this.visualElement;
    if (u && u.isPresent === !1)
      return;
    const d = (x) => {
      s && this.snapToCursor(ss(x).point), this.stopAnimation();
    }, f = (x, S) => {
      const { drag: R, dragPropagation: A, onDragStart: j } = this.getProps();
      if (R && !A && (this.openDragLock && this.openDragLock(), this.openDragLock = K1(R), !this.openDragLock))
        return;
      this.latestPointerEvent = x, this.latestPanInfo = S, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), cn((_) => {
        let O = this.getAxisMotionValue(_).get() || 0;
        if (dn.test(O)) {
          const { projection: U } = this.visualElement;
          if (U && U.layout) {
            const z = U.layout.layoutBox[_];
            z && (O = xt(z) * (parseFloat(O) / 100));
          }
        }
        this.originPoint[_] = O;
      }), j && Ae.update(() => j(x, S), !1, !0), xu(this.visualElement, "transform");
      const { animationState: L } = this.visualElement;
      L && L.setActive("whileDrag", !0);
    }, h = (x, S) => {
      this.latestPointerEvent = x, this.latestPanInfo = S;
      const { dragPropagation: R, dragDirectionLock: A, onDirectionLock: j, onDrag: L } = this.getProps();
      if (!R && !this.openDragLock)
        return;
      const { offset: _ } = S;
      if (A && this.currentDirection === null) {
        this.currentDirection = gS(_), this.currentDirection !== null && j && j(this.currentDirection);
        return;
      }
      this.updateAxis("x", S.point, _), this.updateAxis("y", S.point, _), this.visualElement.render(), L && Ae.update(() => L(x, S), !1, !0);
    }, m = (x, S) => {
      this.latestPointerEvent = x, this.latestPanInfo = S, this.stop(x, S), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, g = () => {
      const { dragSnapToOrigin: x } = this.getProps();
      (x || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: y } = this.getProps();
    this.panSession = new Mg(r, {
      onSessionStart: d,
      onStart: f,
      onMove: h,
      onSessionEnd: m,
      resumeAnimation: g
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: y,
      distanceThreshold: a,
      contextWindow: Ag(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(r, s) {
    const a = r || this.latestPointerEvent, u = s || this.latestPanInfo, d = this.isDragging;
    if (this.cancel(), !d || !u || !a)
      return;
    const { velocity: f } = u;
    this.startAnimation(f);
    const { onDragEnd: h } = this.getProps();
    h && Ae.postRender(() => h(a, u));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: r, animationState: s } = this.visualElement;
    r && (r.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: a } = this.getProps();
    !a && this.openDragLock && (this.openDragLock(), this.openDragLock = null), s && s.setActive("whileDrag", !1);
  }
  /**
   * Clean up the pan session without modifying other drag state.
   * This is used during unmount to ensure event listeners are removed
   * without affecting projection animations or drag locks.
   * @internal
   */
  endPanSession() {
    this.panSession && this.panSession.end(), this.panSession = void 0;
  }
  updateAxis(r, s, a) {
    const { drag: u } = this.getProps();
    if (!a || !wo(r, u, this.currentDirection))
      return;
    const d = this.getAxisMotionValue(r);
    let f = this.originPoint[r] + a[r];
    this.constraints && this.constraints[r] && (f = aS(f, this.constraints[r], this.elastic[r])), d.set(f);
  }
  resolveConstraints() {
    const { dragConstraints: r, dragElastic: s } = this.getProps(), a = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout, u = this.constraints;
    r && Kr(r) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : r && a ? this.constraints = lS(a.layoutBox, r) : this.constraints = !1, this.elastic = dS(s), u !== this.constraints && !Kr(r) && a && this.constraints && !this.hasMutatedConstraints && cn((d) => {
      this.constraints !== !1 && this.getAxisMotionValue(d) && (this.constraints[d] = fS(a.layoutBox[d], this.constraints[d]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: r, onMeasureDragConstraints: s } = this.getProps();
    if (!r || !Kr(r))
      return !1;
    const a = r.current, { projection: u } = this.visualElement;
    if (!u || !u.layout)
      return !1;
    u.root && (u.root.scroll = void 0, u.root.updateScroll());
    const d = Sx(a, u.root, this.visualElement.getTransformPagePoint());
    let f = uS(u.layout.layoutBox, d);
    if (s) {
      const h = s(vx(f));
      this.hasMutatedConstraints = !!h, h && (f = qm(h));
    }
    return f;
  }
  startAnimation(r) {
    const { drag: s, dragMomentum: a, dragElastic: u, dragTransition: d, dragSnapToOrigin: f, onDragTransitionEnd: h } = this.getProps(), m = this.constraints || {}, g = cn((y) => {
      if (!wo(y, s, this.currentDirection))
        return;
      let x = m && m[y] || {};
      (f === !0 || f === y) && (x = { min: 0, max: 0 });
      const S = u ? 200 : 1e6, R = u ? 40 : 1e7, A = {
        type: "inertia",
        velocity: a ? r[y] : 0,
        bounceStiffness: S,
        bounceDamping: R,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...d,
        ...x
      };
      return this.startAxisValueAnimation(y, A);
    });
    return Promise.all(g).then(h);
  }
  startAxisValueAnimation(r, s) {
    const a = this.getAxisMotionValue(r);
    return xu(this.visualElement, r), a.start(ec(r, a, 0, s, this.visualElement, !1));
  }
  stopAnimation() {
    cn((r) => this.getAxisMotionValue(r).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(r) {
    const s = `_drag${r.toUpperCase()}`, u = this.visualElement.getProps()[s];
    return u || this.visualElement.getValue(r, this.visualElement.latestValues[r] ?? 0);
  }
  snapToCursor(r) {
    cn((s) => {
      const { drag: a } = this.getProps();
      if (!wo(s, a, this.currentDirection))
        return;
      const { projection: u } = this.visualElement, d = this.getAxisMotionValue(s);
      if (u && u.layout) {
        const { min: f, max: h } = u.layout.layoutBox[s], m = d.get() || 0;
        d.set(r[s] - Ie(f, h, 0.5) + m);
      }
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    if (!this.visualElement.current)
      return;
    const { drag: r, dragConstraints: s } = this.getProps(), { projection: a } = this.visualElement;
    if (!Kr(s) || !a || !this.constraints)
      return;
    this.stopAnimation();
    const u = { x: 0, y: 0 };
    cn((f) => {
      const h = this.getAxisMotionValue(f);
      if (h && this.constraints !== !1) {
        const m = h.get();
        u[f] = cS({ min: m, max: m }, this.constraints[f]);
      }
    });
    const { transformTemplate: d } = this.visualElement.getProps();
    this.visualElement.current.style.transform = d ? d({}, "") : "none", a.root && a.root.updateScroll(), a.updateLayout(), this.constraints = !1, this.resolveConstraints(), cn((f) => {
      if (!wo(f, r, null))
        return;
      const h = this.getAxisMotionValue(f), { min: m, max: g } = this.constraints[f];
      h.set(Ie(m, g, u[f]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    hS.set(this.visualElement, this);
    const r = this.visualElement.current, s = Xi(r, "pointerdown", (g) => {
      const { drag: y, dragListener: x = !0 } = this.getProps(), S = g.target, R = S !== r && J1(S);
      y && x && !R && this.start(g);
    });
    let a;
    const u = () => {
      const { dragConstraints: g } = this.getProps();
      Kr(g) && g.current && (this.constraints = this.resolveRefConstraints(), a || (a = mS(r, g.current, () => this.scalePositionWithinConstraints())));
    }, { projection: d } = this.visualElement, f = d.addEventListener("measure", u);
    d && !d.layout && (d.root && d.root.updateScroll(), d.updateLayout()), Ae.read(u);
    const h = Zi(window, "resize", () => this.scalePositionWithinConstraints()), m = d.addEventListener("didUpdate", (({ delta: g, hasLayoutChanged: y }) => {
      this.isDragging && y && (cn((x) => {
        const S = this.getAxisMotionValue(x);
        S && (this.originPoint[x] += g[x].translate, S.set(S.get() + g[x].translate));
      }), this.visualElement.render());
    }));
    return () => {
      h(), s(), f(), m && m(), a && a();
    };
  }
  getProps() {
    const r = this.visualElement.getProps(), { drag: s = !1, dragDirectionLock: a = !1, dragPropagation: u = !1, dragConstraints: d = !1, dragElastic: f = Ru, dragMomentum: h = !0 } = r;
    return {
      ...r,
      drag: s,
      dragDirectionLock: a,
      dragPropagation: u,
      dragConstraints: d,
      dragElastic: f,
      dragMomentum: h
    };
  }
}
function Sp(n) {
  let r = !0;
  return () => {
    if (r) {
      r = !1;
      return;
    }
    n();
  };
}
function mS(n, r, s) {
  const a = Tu(n, Sp(s)), u = Tu(r, Sp(s));
  return () => {
    a(), u();
  };
}
function wo(n, r, s) {
  return (r === !0 || r === n) && (s === null || s === n);
}
function gS(n, r = 10) {
  let s = null;
  return Math.abs(n.y) > r ? s = "y" : Math.abs(n.x) > r && (s = "x"), s;
}
class yS extends Kn {
  constructor(r) {
    super(r), this.removeGroupControls = Ct, this.removeListeners = Ct, this.controls = new pS(r);
  }
  mount() {
    const { dragControls: r } = this.node.getProps();
    r && (this.removeGroupControls = r.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Ct;
  }
  update() {
    const { dragControls: r } = this.node.getProps(), { dragControls: s } = this.node.prevProps || {};
    r !== s && (this.removeGroupControls(), r && (this.removeGroupControls = r.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const Zl = (n) => (r, s) => {
  n && Ae.update(() => n(r, s), !1, !0);
};
class vS extends Kn {
  constructor() {
    super(...arguments), this.removePointerDownListener = Ct;
  }
  onPointerDown(r) {
    this.session = new Mg(r, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Ag(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: r, onPanStart: s, onPan: a, onPanEnd: u } = this.node.getProps();
    return {
      onSessionStart: Zl(r),
      onStart: Zl(s),
      onMove: Zl(a),
      onEnd: (d, f) => {
        delete this.session, u && Ae.postRender(() => u(d, f));
      }
    };
  }
  mount() {
    this.removePointerDownListener = Xi(this.node.current, "pointerdown", (r) => this.onPointerDown(r));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let eu = !1;
class xS extends b.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: r, layoutGroup: s, switchLayoutGroup: a, layoutId: u } = this.props, { projection: d } = r;
    d && (s.group && s.group.add(d), a && a.register && u && a.register(d), eu && d.root.didUpdate(), d.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), d.setOptions({
      ...d.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Ro.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(r) {
    const { layoutDependency: s, visualElement: a, drag: u, isPresent: d } = this.props, { projection: f } = a;
    return f && (f.isPresent = d, r.layoutDependency !== s && f.setOptions({
      ...f.options,
      layoutDependency: s
    }), eu = !0, u || r.layoutDependency !== s || s === void 0 || r.isPresent !== d ? f.willUpdate() : this.safeToRemove(), r.isPresent !== d && (d ? f.promote() : f.relegate() || Ae.postRender(() => {
      const h = f.getStack();
      (!h || !h.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: r, layoutAnchor: s } = this.props, { projection: a } = r;
    a && (a.options.layoutAnchor = s, a.root.didUpdate(), Zr.postRender(() => {
      !a.currentAnimation && a.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: r, layoutGroup: s, switchLayoutGroup: a } = this.props, { projection: u } = r;
    eu = !0, u && (u.scheduleCheckAfterUnmount(), s && s.group && s.group.remove(u), a && a.deregister && a.deregister(u));
  }
  safeToRemove() {
    const { safeToRemove: r } = this.props;
    r && r();
  }
  render() {
    return null;
  }
}
function jg(n) {
  const [r, s] = Cw(), a = b.useContext($p);
  return v.jsx(xS, { ...n, layoutGroup: a, switchLayoutGroup: b.useContext(Eg), isPresent: r, safeToRemove: s });
}
const wS = {
  pan: {
    Feature: vS
  },
  drag: {
    Feature: yS,
    ProjectionNode: yg,
    MeasureLayout: jg
  }
};
function kp(n, r, s) {
  const { props: a } = n;
  n.animationState && a.whileHover && n.animationState.setActive("whileHover", s === "Start");
  const u = "onHover" + s, d = a[u];
  d && Ae.postRender(() => d(r, ss(r)));
}
class SS extends Kn {
  mount() {
    const { current: r } = this.node;
    r && (this.unmount = Y1(r, (s, a) => (kp(this.node, a, "Start"), (u) => kp(this.node, u, "End"))));
  }
  unmount() {
  }
}
class kS extends Kn {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let r = !1;
    try {
      r = this.node.current.matches(":focus-visible");
    } catch {
      r = !0;
    }
    !r || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = ns(Zi(this.node.current, "focus", () => this.onFocus()), Zi(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Pp(n, r, s) {
  const { props: a } = n;
  if (n.current instanceof HTMLButtonElement && n.current.disabled)
    return;
  n.animationState && a.whileTap && n.animationState.setActive("whileTap", s === "Start");
  const u = "onTap" + (s === "End" ? "" : s), d = a[u];
  d && Ae.postRender(() => d(r, ss(r)));
}
class PS extends Kn {
  mount() {
    const { current: r } = this.node;
    if (!r)
      return;
    const { globalTapTarget: s, propagate: a } = this.node.props;
    this.unmount = ex(r, (u, d) => (Pp(this.node, d, "Start"), (f, { success: h }) => Pp(this.node, f, h ? "End" : "Cancel")), {
      useGlobalTarget: s,
      stopPropagation: a?.tap === !1
    });
  }
  unmount() {
  }
}
const ju = /* @__PURE__ */ new WeakMap(), tu = /* @__PURE__ */ new WeakMap(), TS = (n) => {
  const r = ju.get(n.target);
  r && r(n);
}, ES = (n) => {
  n.forEach(TS);
};
function CS({ root: n, ...r }) {
  const s = n || document;
  tu.has(s) || tu.set(s, {});
  const a = tu.get(s), u = JSON.stringify(r);
  return a[u] || (a[u] = new IntersectionObserver(ES, { root: n, ...r })), a[u];
}
function AS(n, r, s) {
  const a = CS(r);
  return ju.set(n, s), a.observe(n), () => {
    ju.delete(n), a.unobserve(n);
  };
}
const MS = {
  some: 0,
  all: 1
};
class RS extends Kn {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.stopObserver?.();
    const { viewport: r = {} } = this.node.getProps(), { root: s, margin: a, amount: u = "some", once: d } = r, f = {
      root: s ? s.current : void 0,
      rootMargin: a,
      threshold: typeof u == "number" ? u : MS[u]
    }, h = (m) => {
      const { isIntersecting: g } = m;
      if (this.isInView === g || (this.isInView = g, d && !g && this.hasEnteredView))
        return;
      g && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", g);
      const { onViewportEnter: y, onViewportLeave: x } = this.node.getProps(), S = g ? y : x;
      S && S(m);
    };
    this.stopObserver = AS(this.node.current, f, h);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: r, prevProps: s } = this.node;
    ["amount", "margin", "root"].some(jS(r, s)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function jS({ viewport: n = {} }, { viewport: r = {} } = {}) {
  return (s) => n[s] !== r[s];
}
const LS = {
  inView: {
    Feature: RS
  },
  tap: {
    Feature: PS
  },
  focus: {
    Feature: kS
  },
  hover: {
    Feature: SS
  }
}, DS = {
  layout: {
    ProjectionNode: yg,
    MeasureLayout: jg
  }
}, NS = {
  ...nS,
  ...LS,
  ...wS,
  ...DS
}, Pn = /* @__PURE__ */ qw(NS, Jw);
function Ho(n) {
  return typeof window > "u" ? !1 : n ? km() : qu();
}
const VS = 50, Tp = () => ({
  current: 0,
  offset: [],
  progress: 0,
  scrollLength: 0,
  targetOffset: 0,
  targetLength: 0,
  containerLength: 0,
  velocity: 0
}), IS = () => ({
  time: 0,
  x: Tp(),
  y: Tp()
}), _S = {
  x: {
    length: "Width",
    position: "Left"
  },
  y: {
    length: "Height",
    position: "Top"
  }
};
function Ep(n, r, s, a) {
  const u = s[r], { length: d, position: f } = _S[r], h = u.current, m = s.time;
  u.current = Math.abs(n[`scroll${f}`]), u.scrollLength = n[`scroll${d}`] - n[`client${d}`], u.offset.length = 0, u.offset[0] = 0, u.offset[1] = u.scrollLength, u.progress = /* @__PURE__ */ qr(0, u.scrollLength, u.current);
  const g = a - m;
  u.velocity = g > VS ? 0 : /* @__PURE__ */ Ou(u.current - h, g);
}
function FS(n, r, s) {
  Ep(n, "x", r, s), Ep(n, "y", r, s), r.time = s;
}
function zS(n, r) {
  const s = { x: 0, y: 0 };
  let a = n;
  for (; a && a !== r; )
    if (Bm(a))
      s.x += a.offsetLeft, s.y += a.offsetTop, a = a.offsetParent;
    else if (a.tagName === "svg") {
      const u = a.getBoundingClientRect();
      a = a.parentElement;
      const d = a.getBoundingClientRect();
      s.x += u.left - d.left, s.y += u.top - d.top;
    } else if (a instanceof SVGGraphicsElement) {
      const { x: u, y: d } = a.getBBox();
      s.x += u, s.y += d;
      let f = null, h = a.parentNode;
      for (; !f; )
        h.tagName === "svg" && (f = h), h = a.parentNode;
      a = f;
    } else
      break;
  return s;
}
const Lu = {
  start: 0,
  center: 0.5,
  end: 1
};
function Cp(n, r, s = 0) {
  let a = 0;
  if (n in Lu && (n = Lu[n]), typeof n == "string") {
    const u = parseFloat(n);
    n.endsWith("px") ? a = u : n.endsWith("%") ? n = u / 100 : n.endsWith("vw") ? a = u / 100 * document.documentElement.clientWidth : n.endsWith("vh") ? a = u / 100 * document.documentElement.clientHeight : n = u;
  }
  return typeof n == "number" && (a = r * n), s + a;
}
const OS = [0, 0];
function BS(n, r, s, a) {
  let u = Array.isArray(n) ? n : OS, d = 0, f = 0;
  return typeof n == "number" ? u = [n, n] : typeof n == "string" && (n = n.trim(), n.includes(" ") ? u = n.split(" ") : u = [n, Lu[n] ? n : "0"]), d = Cp(u[0], s, a), f = Cp(u[1], r), d - f;
}
const $i = {
  Enter: [
    [0, 1],
    [1, 1]
  ],
  Exit: [
    [0, 0],
    [1, 0]
  ],
  Any: [
    [1, 0],
    [0, 1]
  ],
  All: [
    [0, 0],
    [1, 1]
  ]
}, US = { x: 0, y: 0 };
function HS(n) {
  return "getBBox" in n && n.tagName !== "svg" ? n.getBBox() : { width: n.clientWidth, height: n.clientHeight };
}
function WS(n, r, s) {
  const { offset: a = $i.All } = s, { target: u = n, axis: d = "y" } = s, f = d === "y" ? "height" : "width", h = u !== n ? zS(u, n) : US, m = u === n ? { width: n.scrollWidth, height: n.scrollHeight } : HS(u), g = {
    width: n.clientWidth,
    height: n.clientHeight
  };
  r[d].offset.length = 0;
  let y = !r[d].interpolate;
  const x = a.length;
  for (let S = 0; S < x; S++) {
    const R = BS(a[S], g[f], m[f], h[d]);
    !y && R !== r[d].interpolatorOffsets[S] && (y = !0), r[d].offset[S] = R;
  }
  y && (r[d].interpolate = Gu(r[d].offset, ym(a), { clamp: !1 }), r[d].interpolatorOffsets = [...r[d].offset]), r[d].progress = nn(0, 1, r[d].interpolate(r[d].current));
}
function bS(n, r = n, s) {
  if (s.x.targetOffset = 0, s.y.targetOffset = 0, r !== n) {
    let a = r;
    for (; a && a !== n; )
      s.x.targetOffset += a.offsetLeft, s.y.targetOffset += a.offsetTop, a = a.offsetParent;
  }
  s.x.targetLength = r === n ? r.scrollWidth : r.clientWidth, s.y.targetLength = r === n ? r.scrollHeight : r.clientHeight, s.x.containerLength = n.clientWidth, s.y.containerLength = n.clientHeight;
}
function $S(n, r, s, a = {}) {
  return {
    measure: (u) => {
      bS(n, a.target, s), FS(n, s, u), (a.offset || a.target) && WS(n, s, a);
    },
    notify: () => r(s)
  };
}
const $r = /* @__PURE__ */ new WeakMap(), Ap = /* @__PURE__ */ new WeakMap(), nu = /* @__PURE__ */ new WeakMap(), Mp = /* @__PURE__ */ new WeakMap(), So = /* @__PURE__ */ new WeakMap(), Rp = (n) => n === document.scrollingElement ? window : n;
function Lg(n, { container: r = document.scrollingElement, trackContentSize: s = !1, ...a } = {}) {
  if (!r)
    return Ct;
  let u = nu.get(r);
  u || (u = /* @__PURE__ */ new Set(), nu.set(r, u));
  const d = IS(), f = $S(r, n, d, a);
  if (u.add(f), !$r.has(r)) {
    const m = () => {
      for (const S of u)
        S.measure(it.timestamp);
      Ae.preUpdate(g);
    }, g = () => {
      for (const S of u)
        S.notify();
    }, y = () => Ae.read(m);
    $r.set(r, y);
    const x = Rp(r);
    window.addEventListener("resize", y), r !== document.documentElement && Ap.set(r, Tu(r, y)), x.addEventListener("scroll", y), y();
  }
  if (s && !So.has(r)) {
    const m = $r.get(r), g = {
      width: r.scrollWidth,
      height: r.scrollHeight
    };
    Mp.set(r, g);
    const y = () => {
      const S = r.scrollWidth, R = r.scrollHeight;
      (g.width !== S || g.height !== R) && (m(), g.width = S, g.height = R);
    }, x = Ae.read(y, !0);
    So.set(r, x);
  }
  const h = $r.get(r);
  return Ae.read(h, !1, !0), () => {
    Wt(h);
    const m = nu.get(r);
    if (!m || (m.delete(f), m.size))
      return;
    const g = $r.get(r);
    $r.delete(r), g && (Rp(r).removeEventListener("scroll", g), Ap.get(r)?.(), window.removeEventListener("resize", g));
    const y = So.get(r);
    y && (Wt(y), So.delete(r)), Mp.delete(r);
  };
}
const KS = [
  [$i.Enter, "entry"],
  [$i.Exit, "exit"],
  [$i.Any, "cover"],
  [$i.All, "contain"]
], jp = {
  start: 0,
  end: 1
};
function GS(n) {
  const r = n.trim().split(/\s+/);
  if (r.length !== 2)
    return;
  const s = jp[r[0]], a = jp[r[1]];
  if (!(s === void 0 || a === void 0))
    return [s, a];
}
function YS(n) {
  if (n.length !== 2)
    return;
  const r = [];
  for (const s of n)
    if (Array.isArray(s))
      r.push(s);
    else if (typeof s == "string") {
      const a = GS(s);
      if (!a)
        return;
      r.push(a);
    } else
      return;
  return r;
}
function QS(n, r) {
  const s = YS(n);
  if (!s)
    return !1;
  for (let a = 0; a < 2; a++) {
    const u = s[a], d = r[a];
    if (u[0] !== d[0] || u[1] !== d[1])
      return !1;
  }
  return !0;
}
function hc(n) {
  if (!n)
    return { rangeStart: "contain 0%", rangeEnd: "contain 100%" };
  for (const [r, s] of KS)
    if (QS(n, r))
      return { rangeStart: `${s} 0%`, rangeEnd: `${s} 100%` };
}
const Lp = /* @__PURE__ */ new Map();
function Dp(n) {
  const r = { value: 0 }, s = Lg((a) => {
    r.value = a[n.axis].progress * 100;
  }, n);
  return { currentTime: r, cancel: s };
}
function Dg({ source: n, container: r, ...s }) {
  const { axis: a } = s;
  n && (r = n);
  let u = Lp.get(r);
  u || (u = /* @__PURE__ */ new Map(), Lp.set(r, u));
  const d = s.target ?? "self";
  let f = u.get(d);
  f || (f = {}, u.set(d, f));
  const h = a + (s.offset ?? []).join(",");
  return f[h] || (s.target && Ho(s.target) ? hc(s.offset) ? f[h] = new ViewTimeline({
    subject: s.target,
    axis: a
  }) : f[h] = Dp({
    container: r,
    ...s
  }) : Ho() ? f[h] = new ScrollTimeline({
    source: r,
    axis: a
  }) : f[h] = Dp({
    container: r,
    ...s
  })), f[h];
}
function XS(n, r) {
  const s = Dg(r), a = r.target ? hc(r.offset) : void 0, u = r.target ? Ho(r.target) && !!a : Ho();
  return n.attachTimeline({
    timeline: u ? s : void 0,
    ...a && u && {
      rangeStart: a.rangeStart,
      rangeEnd: a.rangeEnd
    },
    observe: (d) => (d.pause(), Km((f) => {
      d.time = d.iterationDuration * f;
    }, s))
  });
}
function qS(n) {
  return n && (n.target || n.offset);
}
function JS(n) {
  return n.length === 2;
}
function ZS(n, r) {
  return JS(n) || qS(r) ? Lg((s) => {
    n(s[r.axis].progress, s);
  }, r) : Km(n, Dg(r));
}
function Ng(n, { axis: r = "y", container: s = document.scrollingElement, ...a } = {}) {
  if (!s)
    return Ct;
  const u = { axis: r, container: s, ...a };
  return typeof n == "function" ? ZS(n, u) : XS(n, u);
}
const ek = () => ({
  scrollX: en(0),
  scrollY: en(0),
  scrollXProgress: en(0),
  scrollYProgress: en(0)
}), Xr = (n) => n ? !n.current : !1;
function Np(n, r, s, a) {
  return {
    // Refs attach child-first; defer so target.current is populated
    // before scroll() reads it.
    factory: (u) => {
      let d;
      const f = () => {
        if (Xr(s) || Xr(a)) {
          Zr.read(f);
          return;
        }
        d = Ng(u, {
          ...r,
          axis: n,
          container: s?.current || void 0,
          target: a?.current || void 0
        });
      };
      return Zr.read(f), () => {
        Um(f), d?.();
      };
    },
    times: [0, 1],
    keyframes: [0, 1],
    ease: (u) => u,
    duration: 1
  };
}
function tk(n, r) {
  return typeof window > "u" ? !1 : n ? km() && !!hc(r) : qu();
}
function pc({ container: n, target: r, ...s } = {}) {
  const a = gr(ek);
  tk(r, s.offset) && (a.scrollXProgress.accelerate = Np("x", s, n, r), a.scrollYProgress.accelerate = Np("y", s, n, r));
  const u = b.useRef(null), d = b.useRef(!1), f = b.useCallback(() => (u.current = Ng((h, { x: m, y: g }) => {
    a.scrollX.set(m.current), a.scrollXProgress.set(m.progress), a.scrollY.set(g.current), a.scrollYProgress.set(g.progress);
  }, {
    ...s,
    container: n?.current || void 0,
    target: r?.current || void 0
  }), () => {
    u.current?.();
  }), [n, r, JSON.stringify(s.offset)]);
  return Iu(() => {
    if (d.current = !1, Xr(n) || Xr(r)) {
      d.current = !0;
      return;
    } else
      return f();
  }, [f]), b.useEffect(() => {
    if (!d.current)
      return;
    let h;
    const m = () => {
      const g = Xr(n), y = Xr(r);
      !g && !y && (h = f());
    };
    return Zr.read(m), () => {
      Um(m), h?.();
    };
  }, [f]), a;
}
function nk(n) {
  const r = gr(() => en(n)), { isStatic: s } = b.useContext(es);
  if (s) {
    const [, a] = b.useState(n);
    b.useEffect(() => r.on("change", a), []);
  }
  return r;
}
function Vg(n, r) {
  const s = nk(r()), a = () => s.set(r());
  return a(), Iu(() => {
    const u = () => Ae.preRender(a, !1, !0), d = n.map((f) => f.on("change", u));
    return () => {
      d.forEach((f) => f()), Wt(a);
    };
  }), s;
}
function rk(n) {
  Yi.current = [], n();
  const r = Vg(Yi.current, n);
  return Yi.current = void 0, r;
}
function ts(n, r, s, a) {
  if (typeof n == "function")
    return rk(n);
  if (s !== void 0 && !Array.isArray(s) && typeof r != "function")
    return ik(n, r, s, a);
  const f = typeof r == "function" ? r : cx(r, s, a), h = Array.isArray(n) ? Vp(n, f) : Vp([n], ([g]) => f(g)), m = Array.isArray(n) ? void 0 : n.accelerate;
  return m && !m.isTransformed && typeof r != "function" && Array.isArray(s) && a?.clamp !== !1 && (h.accelerate = {
    ...m,
    times: r,
    keyframes: s,
    isTransformed: !0
  }), h;
}
function Vp(n, r) {
  const s = gr(() => []);
  return Vg(n, () => {
    s.length = 0;
    const a = n.length;
    for (let u = 0; u < a; u++)
      s[u] = n[u].get();
    return r(s);
  });
}
function ik(n, r, s, a) {
  const u = gr(() => Object.keys(s)), d = gr(() => ({}));
  for (const f of u)
    d[f] = ts(n, r, s[f], a);
  return d;
}
function ri() {
  !lc.current && Ym();
  const [n] = b.useState(Fo.current);
  return n;
}
var sk = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const ok = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().trim(), ut = (n, r) => {
  const s = b.forwardRef(
    ({
      color: a = "currentColor",
      size: u = 24,
      strokeWidth: d = 2,
      absoluteStrokeWidth: f,
      className: h = "",
      children: m,
      ...g
    }, y) => b.createElement(
      "svg",
      {
        ref: y,
        ...sk,
        width: u,
        height: u,
        stroke: a,
        strokeWidth: f ? Number(d) * 24 / Number(u) : d,
        className: ["lucide", `lucide-${ok(n)}`, h].join(" "),
        ...g
      },
      [
        ...r.map(([x, S]) => b.createElement(x, S)),
        ...Array.isArray(m) ? m : [m]
      ]
    )
  );
  return s.displayName = `${n}`, s;
};
const Ig = ut("ArrowDown", [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
]);
const Dt = ut("ArrowUpRight", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const ak = ut("ArrowUp", [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
]);
const lk = ut("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const uk = ut("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const ck = ut("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const fk = ut("Copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
const dk = ut("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);
const hk = ut("Github", [
  [
    "path",
    {
      d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
      key: "tonef"
    }
  ],
  ["path", { d: "M9 18c-4.51 2-5-2-7-2", key: "9comsn" }]
]);
const pk = ut("Linkedin", [
  [
    "path",
    {
      d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
      key: "c2jq9f"
    }
  ],
  ["rect", { width: "4", height: "12", x: "2", y: "9", key: "mk3on5" }],
  ["circle", { cx: "4", cy: "4", r: "2", key: "bt5ra8" }]
]);
const mk = ut("LocateFixed", [
  ["line", { x1: "2", x2: "5", y1: "12", y2: "12", key: "bvdh0s" }],
  ["line", { x1: "19", x2: "22", y1: "12", y2: "12", key: "1tbv5k" }],
  ["line", { x1: "12", x2: "12", y1: "2", y2: "5", key: "11lu5j" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }],
  ["circle", { cx: "12", cy: "12", r: "7", key: "fim9np" }],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
const gk = ut("Mail", [
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }]
]);
const yk = ut("Maximize2", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const vk = ut("Menu", [
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
  ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
  ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }]
]);
const xk = ut("Phone", [
  [
    "path",
    {
      d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
      key: "foiqr5"
    }
  ]
]);
const wk = ut("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const Qo = ut("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), Sk = {
  div: Pn.create("div"),
  nav: Pn.create("nav"),
  p: Pn.create("p"),
  h2: Pn.create("h2"),
  li: Pn.create("li")
};
function hn({
  as: n = "div",
  children: r,
  delay: s = 0,
  duration: a = 0.7,
  x: u = 0,
  y: d = 30,
  className: f
}) {
  const h = Sk[n], m = ri();
  return /* @__PURE__ */ v.jsx(
    h,
    {
      className: f,
      initial: m ? !1 : { opacity: 0, x: u, y: d },
      whileInView: { opacity: 1, x: 0, y: 0 },
      viewport: { once: !0, margin: "50px", amount: 0 },
      transition: { duration: a, ease: [0.25, 0.1, 0.25, 1], delay: s },
      children: r
    }
  );
}
function _g({
  children: n,
  padding: r = 45,
  strength: s = 5
}) {
  const a = b.useRef(null), u = ri();
  return b.useEffect(() => {
    const d = a.current;
    if (!d || u || !matchMedia("(hover: hover)").matches) return;
    const f = d.firstElementChild;
    function h() {
      f.style.transition = "transform 0.6s ease-in-out", f.style.transform = "";
    }
    function m(g) {
      const y = d.getBoundingClientRect(), x = g.clientX - y.left - y.width / 2, S = g.clientY - y.top - y.height / 2;
      if (Math.abs(x) > y.width / 2 + r || Math.abs(S) > y.height / 2 + r) {
        f.style.transform && h();
        return;
      }
      f.style.transition = "transform 0.3s ease-out", f.style.transform = "translate3d(" + x / s + "px," + S / s + "px,0)";
    }
    return window.addEventListener("pointermove", m, { passive: !0 }), window.addEventListener("blur", h), () => {
      window.removeEventListener("pointermove", m), window.removeEventListener("blur", h), h();
    };
  }, [r, s, u]), /* @__PURE__ */ v.jsx("div", { ref: a, className: "inline-block", children: /* @__PURE__ */ v.jsx("div", { className: "will-change-transform", children: n }) });
}
function kk({
  letter: n,
  progress: r,
  start: s,
  end: a
}) {
  const u = ts(r, [s, a], [0.55, 1]);
  return /* @__PURE__ */ v.jsxs("span", { className: "relative", children: [
    /* @__PURE__ */ v.jsx("span", { className: "invisible", children: n }),
    /* @__PURE__ */ v.jsx(Pn.span, { className: "absolute inset-0", style: { opacity: u }, children: n })
  ] });
}
function Pk({ text: n }) {
  const r = b.useRef(null), s = ri(), { scrollYProgress: a } = pc({ target: r, offset: ["start 0.96", "end 0.74"] }), u = n.split(" ");
  let d = 0;
  return /* @__PURE__ */ v.jsx("p", { ref: r, className: "max-w-[560px] text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed", children: s ? n : /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
    /* @__PURE__ */ v.jsx("span", { className: "sr-only", children: n }),
    /* @__PURE__ */ v.jsx("span", { "aria-hidden": "true", children: u.map((f, h) => {
      const m = d;
      return d += f.length + 1, /* @__PURE__ */ v.jsxs("span", { children: [
        h > 0 && " ",
        /* @__PURE__ */ v.jsx("span", { className: "whitespace-nowrap", children: Array.from(f).map((g, y) => /* @__PURE__ */ v.jsx(
          kk,
          {
            letter: g,
            progress: a,
            start: (m + y) / n.length,
            end: (m + y + 1) / n.length
          },
          y
        )) })
      ] }, h);
    }) })
  ] }) });
}
const ru = [
  "I'm currently pursuing a B.Sc. in Computer Science at Keshav Mahavidyalaya, University of Delhi (expected graduation 2028), while serving as President at BLITZ, The Computer Science Society, and Student Leader at Hackers Cult.",
  "Previously, I served for two years across student and social-impact organizations — as Joint Secretary at Project Sukh, Sub-Head of Social Media at Voice of Youth Delhi, and Treasurer at NSS, strengthening my skills in team coordination, communications, and financial accountability.",
  "Beyond academics and leadership, I founded and run AkshHQ, building modern, user-focused websites, B2B catalogues, D2C storefronts, and full-stack software systems."
], Tk = [
  {
    title: "Languages & Web",
    tags: ["HTML5", "CSS3", "JavaScript", "Python", "C++", "SQL"]
  },
  {
    title: "APIs & Full-Stack",
    tags: ["Full-Stack Development", "React", "Node.js", "REST APIs"]
  },
  {
    title: "Data & Tooling",
    tags: ["NumPy", "Pandas", "Matplotlib", "MySQL", "Git", "GitHub", "Jupyter"]
  },
  {
    title: "Design & UX",
    tags: ["Responsive UI", "Mobile-First", "SEO Basics", "Product UI", "Logo Design"]
  },
  {
    title: "Core CS Foundations",
    tags: ["DSA", "OOP", "DBMS", "Dynamic Programming"]
  }
], Ek = [
  {
    label: "Role",
    value: "Full-Stack & Web Developer",
    href: ""
  },
  {
    label: "Studio",
    value: "Founder @ AkshHQ",
    href: "akshhq.html"
  },
  {
    label: "Degree",
    value: "B.Sc. CS · KMV, DU (7.23 CGPA)",
    href: "#experience"
  },
  {
    label: "Campus Roles",
    value: "President, BLITZ · Hackers Cult · GFG",
    href: "#experience"
  },
  {
    label: "Location",
    value: "Greater Delhi Area, India",
    href: ""
  }
], Ck = [
  {
    role: "Founder & Web Developer",
    dates: "Apr 2026 — Present",
    org: "AkshHQ · Delhi, India",
    href: "akshhq.html",
    summary: "I build and launch client platforms through AkshHQ.",
    label: "Roles & responsibilities",
    details: [
      "Founder (Apr 2026 — Present, Delhi) & Web Developer (Apr 2026 — Present, India) at AkshHQ.",
      "Owning system architecture, UI/UX design, database schemas, Razorpay payment verification, automated fulfillment workflows, and deployment handover."
    ]
  },
  {
    role: "President",
    dates: "Aug 2026 — Present",
    org: "BLITZ, The Computer Science Society · KMV, DU",
    href: "https://trystkmv.com/",
    summary: "Leading the CS society across technical, PR, and event wings (1 yr 3 mos total tenure), including the annual fest portal.",
    label: "Society progression",
    details: [
      "President (Aug 2026 — Present) — Leading society initiatives, hackathons, and student-facing web portals.",
      "Head of Public Relations (Jan 2026 — Aug 2026) — Directed outreach, branding, and inter-college communications.",
      "Senior Executive (Sep 2025 — Aug 2026) — Supported technical events, workshops, and fest execution."
    ]
  },
  {
    role: "Student Leader",
    dates: "Jul 2026 — Present",
    org: "Hackers Cult · KMV, University of Delhi",
    href: "",
    summary: "Representing Hackers Cult at Keshav Mahavidyalaya and building a thriving student tech community.",
    label: "Community responsibilities",
    details: [
      "Primary point of contact between Hackers Cult and students at KMV, DU.",
      "Promoting hackathons, workshops, technical events, and awareness campaigns while gathering student feedback."
    ]
  },
  {
    role: "Campus Representative (Campus Mantri)",
    dates: "Jun 2026 — Present",
    org: "GeeksforGeeks · KMV, University of Delhi",
    href: "https://www.geeksforgeeks.org/",
    summary: "Official Campus Representative promoting coding, placements, and GATE preparation resources for 1,000+ students.",
    label: "Campus initiatives",
    details: [
      "Organizing technical events, workshops, and campus engagement activities at Keshav Mahavidyalaya.",
      "Promoting educational initiatives and connecting students with GeeksforGeeks learning opportunities."
    ]
  },
  {
    role: "Student Representative · Election Grievance Committee",
    dates: "Sep 2026 — Oct 2026",
    org: "Keshav Mahavidyalaya — University of Delhi",
    href: "",
    summary: "Served as student representative on the college Election Grievance Committee.",
    label: "",
    details: []
  },
  {
    role: "Senior Manager",
    dates: "Jul 2026 — Oct 2026",
    org: "Panchami Group Pvt. Ltd · Delhi, India",
    href: "",
    summary: "Managed operations and cross-functional coordination across a 4-month tenure.",
    label: "",
    details: []
  },
  {
    role: "Frontend Developer Intern",
    dates: "Jul 2026",
    org: "InternSpark",
    href: "",
    summary: "Built responsive and interactive web applications through milestone-based tasks and mentor-led training.",
    label: "Internship scope",
    details: [
      "Completed real-world frontend assignments and hands-on technical training.",
      "Strengthened frontend engineering, problem-solving, and UI implementation best practices."
    ]
  },
  {
    role: "Full Stack Development Intern",
    dates: "Jun 2026 — Jul 2026",
    org: "Decode Labs",
    href: "https://decodelabs.tech",
    summary: "Developed web applications using modern frontend and backend technologies in mentor-led sprints.",
    label: "Key outcomes",
    details: [
      "Delivered assigned milestones on full-stack architecture and REST API design across a 2-month tenure.",
      "Awarded Certificate of Completion and Letter of Recommendation."
    ]
  },
  {
    role: "Treasurer & Video Editor",
    dates: "Nov 2024 — Jul 2026",
    org: "National Service Scheme (NSS) · KMV, Delhi",
    href: "",
    summary: "1 yr 9 mos across financial stewardship and media production for community service drives.",
    label: "Role progression",
    details: [
      "Treasurer (Jul 2025 — Jul 2026) — Managed chapter funds, financial records, and event budgeting.",
      "Member | Video Editor (Nov 2024 — Jul 2025) — Produced event coverage and awareness media."
    ]
  },
  {
    role: "Joint Secretary & HoD Video Editing",
    dates: "Dec 2024 — Jun 2026",
    org: "Project Sukh — NPO (Feed the Unfed)",
    href: "",
    summary: "1 yr 7 mos co-leading operations, volunteer logistics, and last-mile food distribution drives.",
    label: "Role progression",
    details: [
      "Joint Secretary (Jul 2025 — Jun 2026) — Co-led NPO operations and field volunteer coordination.",
      "Head of Department, Video Editing (Dec 2024 — Jul 2025) — Led video storytelling for food drives."
    ]
  },
  {
    role: "Sub-Head, Social Media & Volunteer",
    dates: "Jan 2025 — Jun 2026",
    org: "Voice of Youth Delhi — NGO",
    href: "",
    summary: "1 yr 6 mos driving digital outreach, educational centre sessions, and community kit drives.",
    label: "Role progression",
    details: [
      "Sub-Head, Social Media (Jul 2025 — Jun 2026) — Managed content initiatives and awareness campaigns.",
      "Volunteer (Jan 2025 — Jun 2026) — Led student sessions on mental health, self-care, and community drives."
    ]
  },
  {
    role: "Freelance Editor",
    dates: "Feb 2025 — Sep 2025",
    org: "Freelance Video Editing",
    href: "Editing/index.html",
    summary: "8 months delivering video editing and post-production projects for independent clients.",
    label: "",
    details: []
  }
], Ak = [
  {
    role: "B.Sc. Computer Science",
    dates: "Aug 2024 — 2028",
    org: "Keshav Mahavidyalaya — University of Delhi",
    href: "",
    summary: "My CGPA through the fourth semester is 7.23 / 10. I focus on software engineering, algorithms, and data analytics.",
    label: "",
    details: []
  },
  {
    role: "Class XII – CBSE Board (Non-Med)",
    dates: "2023 — 2024",
    org: "Sachdeva Public School, Sector-13 Rohini",
    href: "",
    summary: "Completed senior secondary education with Physics, Chemistry, and Mathematics.",
    label: "",
    details: []
  }
], Tn = [
  {
    id: "himroots",
    name: "Himroots",
    title: "Himroots Wellness - Himalayan Food & Wellness Storefront",
    status: "In development · Flagship",
    label: "AkshHQ · Client Project",
    url: "https://him-roots.vercel.app/",
    action: "View site",
    metric: "React + TypeScript · Regional discovery and product catalogue",
    summary: "A black-and-gold Himalayan food and wellness storefront, with regional collections, product galleries and responsive shopping interfaces.",
    highlights: [
      "Product discovery - searchable catalogue, regional and curated collections, pack variants and product pages.",
      "Static-first frontend - React/TSX, CSS and esbuild-generated HTML; catalogue review hosted separately from private commerce services.",
      "Private local commerce prototypes - Node.js/SQLite and PHP/MySQL account and test checkout support; real merchant payment and shipping integrations remain pending."
    ],
    stack: ["React", "TypeScript", "CSS3", "esbuild", "Node.js", "PHP", "MySQL"],
    skills: ["Full-Stack Development", "React", "Node.js", "MySQL", "REST APIs", "Responsive UI", "Mobile-First", "SEO Basics", "Product UI"]
  },
  {
    id: "boatlink",
    name: "Boat Link",
    title: "Boat Link Medical Equipment Website",
    status: "Live · UAE B2B",
    label: "AkshHQ · Freelance",
    url: "https://boatlinkmed.com/",
    action: "Live Site",
    metric: "120+ SKUs across 15 medical divisions · built in 5 days",
    summary: "Zero-reload B2B catalogue built from scratch for a UAE medical equipment trading firm.",
    highlights: [
      "Client-Side Filters — Instant division filtering and text search in JS without page reloads.",
      "Interactive RFQ Modals — Spec lightboxes with direct WhatsApp enquiry dispatch.",
      "Full Handover — Brand logo design, on-page SEO, domain DNS, and hosting deployment."
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "WhatsApp RFQ"],
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive UI",
      "Mobile-First",
      "SEO Basics",
      "Product UI",
      "Logo Design"
    ]
  },
  {
    id: "activityprofiler",
    name: "ActivityProfiler",
    title: "ActivityProfiler-Desktop",
    status: "Open Source · Desktop",
    label: "Personal Project",
    url: "https://github.com/akshhq/ActivityProfiler-Desktop",
    action: "View Source",
    metric: "Desktop Analytics · Python",
    summary: "Privacy-first Windows desktop application for local application and browser usage reports.",
    highlights: [
      "Privacy-first telemetry - records application and browser usage locally without cloud dependencies.",
      "Packaged desktop app - Python, Tkinter, SQLite, and Windows installer.",
      "Visual reports - Matplotlib usage breakdowns and CSV export."
    ],
    stack: ["Python", "Tkinter", "SQLite", "Matplotlib"],
    skills: ["Python", "SQL", "Git", "GitHub"]
  },
  {
    id: "resqnet",
    name: "ResQNet",
    title: "ResQNet",
    status: "Open Source · Real-Time",
    label: "Real-Time System",
    url: "https://github.com/akshhq/resqnet",
    action: "View Source",
    metric: "30s / 90s risk tiers · WebSocket GPS + Leaflet.js",
    summary: "Emergency responder platform pairing a FastAPI WebSocket backend with live geospatial telemetry.",
    highlights: [
      "Real-Time Stream — High-frequency GPS updates over persistent WebSockets.",
      "Escalation Engine — 3-tier risk classification with automated 30s and 90s alert thresholds."
    ],
    stack: ["FastAPI", "WebSockets", "Leaflet.js", "REST APIs"],
    skills: ["Full-Stack Development", "REST APIs", "Python", "Git", "GitHub"]
  },
  {
    id: "lovybee",
    name: "LovyBee",
    title: "LovyBee - Skin care & Beauty and Lifestyle",
    status: "In development · E-Commerce",
    label: "AkshHQ · Client Project",
    url: "https://lovybee.vercel.app/",
    source: "https://github.com/akshhq/Lovybee",
    action: "View site",
    metric: "Next.js + TypeScript · Static-first D2C storefront",
    summary: "Custom responsive storefront with soft blush/lilac beauty and warm bronze lifestyle collections, interactive discovery and product galleries.",
    highlights: [
      "Two themed collections - responsive hero carousel, category galleries, search and filterable catalogue.",
      "Product details and shopping UI - image galleries, variant selection, wishlist and cart interfaces; local checkout and account fixtures for testing.",
      "Static export, GitHub CI and Vercel review hosting - a gated WooCommerce adapter is present; live catalogue, Razorpay, ShipKia and customer account integration remain pending."
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion", "Vercel"],
    skills: ["React", "HTML5", "CSS3", "JavaScript", "Git", "GitHub", "Responsive UI", "Mobile-First", "SEO Basics", "Product UI"]
  }
], Mk = [
  {
    id: "himroots",
    title: "Himroots Wellness",
    summary: "React · TypeScript · Static catalogue",
    status: "In development"
  },
  {
    id: "maurice",
    title: "Maurice Appliances",
    summary: "Appliance catalogue · Product finder",
    status: "Live"
  },
  {
    id: "boatlink",
    title: "Boat Link Medical (UAE)",
    summary: "120+ SKUs · Zero-reload JS Filters",
    status: "Live"
  },
  {
    id: "lovybee",
    title: "LovyBee",
    summary: "Next.js · TypeScript · Static storefront",
    status: "In development"
  }
], hr = [
  {
    label: "Personal",
    value: "kumaraksh1107@gmail.com",
    href: "mailto:kumaraksh1107@gmail.com"
  },
  {
    label: "Studio",
    value: "akshkworks@gmail.com",
    href: "mailto:akshkworks@gmail.com"
  },
  {
    label: "Phone",
    value: "+91 98112 52080",
    href: "tel:+919811252080"
  },
  {
    label: "GitHub",
    value: "github.com/akshhq",
    href: "https://github.com/akshhq"
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/kumaraksh",
    href: "https://www.linkedin.com/in/kumaraksh"
  }
];
function mc({ title: n, close: r, children: s, wide: a, onArrow: u }) {
  const d = b.useRef(null);
  return b.useEffect(() => {
    const f = d.current;
    return f.showModal(), () => f.close();
  }, []), /* @__PURE__ */ v.jsx(
    "dialog",
    {
      ref: d,
      "aria-labelledby": "dialog-heading",
      onCancel: r,
      onClick: (f) => {
        f.target === f.currentTarget && r();
      },
      onKeyDown: (f) => {
        f.key === "ArrowLeft" && u?.(-1), f.key === "ArrowRight" && u?.(1);
      },
      className: "m-auto w-[92vw] rounded-[32px] border border-ice/40 bg-ink text-ice " + (a ? "max-w-5xl" : "max-w-lg"),
      children: /* @__PURE__ */ v.jsxs("div", { className: "p-6 md:p-9", children: [
        /* @__PURE__ */ v.jsxs("div", { className: "mb-6 flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ v.jsx("h2", { className: "text-2xl font-black uppercase leading-none sm:text-4xl", id: "dialog-heading", children: n }),
          /* @__PURE__ */ v.jsx("button", { className: "round-btn", "aria-label": "Close", onClick: r, children: /* @__PURE__ */ v.jsx(Qo, { size: 22 }) })
        ] }),
        s
      ] })
    }
  );
}
function gc({
  resume: n,
  children: r = "View resume",
  className: s
}) {
  return /* @__PURE__ */ v.jsx(
    "a",
    {
      href: "aksh_resume.pdf",
      target: "_blank",
      rel: "noopener noreferrer",
      className: s,
      onClick: (a) => {
        matchMedia("(max-width: 820px), (pointer: coarse)").matches && typeof HTMLDialogElement < "u" && (a.preventDefault(), n());
      },
      children: r
    }
  );
}
function Fg({ contact: n }) {
  return /* @__PURE__ */ v.jsx(_g, { children: /* @__PURE__ */ v.jsx(
    "button",
    {
      className: "contact-btn whitespace-nowrap rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base",
      "aria-haspopup": "dialog",
      onClick: n,
      children: "Contact Me"
    }
  ) });
}
function Rk({ item: n }) {
  const r = b.useRef(null), [s, a] = b.useState(!1), u = n.href.startsWith("https:");
  async function d() {
    try {
      await navigator.clipboard.writeText(n.value), a(!0);
    } catch {
      const f = document.createRange();
      f.selectNodeContents(r.current), window.getSelection()?.removeAllRanges(), window.getSelection()?.addRange(f);
    }
  }
  return /* @__PURE__ */ v.jsxs("div", { className: "channel", children: [
    /* @__PURE__ */ v.jsxs(
      "a",
      {
        href: n.href,
        target: u ? "_blank" : void 0,
        rel: u ? "noreferrer" : void 0,
        ref: r,
        children: [
          /* @__PURE__ */ v.jsx("span", { className: "channel-label", children: n.label }),
          /* @__PURE__ */ v.jsxs("span", { className: "channel-value", children: [
            n.value,
            " ",
            u && /* @__PURE__ */ v.jsx(Dt, { className: "inline", size: 17 })
          ] })
        ]
      }
    ),
    !u && /* @__PURE__ */ v.jsx("button", { onClick: d, className: "round-btn", "aria-label": (s ? "Copied " : "Copy ") + n.label, children: s ? /* @__PURE__ */ v.jsx(lk, { size: 16 }) : /* @__PURE__ */ v.jsx(fk, { size: 16 }) })
  ] });
}
function zg({ resume: n }) {
  return /* @__PURE__ */ v.jsxs("div", { className: "contact-links", children: [
    hr.map((r) => /* @__PURE__ */ v.jsx(Rk, { item: r }, r.label)),
    /* @__PURE__ */ v.jsxs("div", { className: "mt-6 flex flex-wrap items-center gap-3", children: [
      /* @__PURE__ */ v.jsx(gc, { resume: n, className: "outline-link" }),
      /* @__PURE__ */ v.jsxs("a", { className: "text-link", href: "akshhq.html#contact", children: [
        "Start a project ",
        /* @__PURE__ */ v.jsx(Dt, { size: 17 })
      ] })
    ] })
  ] });
}
const Og = "I’m open to internships, collaborations and freelance work in frontend development, full-stack web development and data analytics.";
function jk({ close: n, resume: r }) {
  return /* @__PURE__ */ v.jsxs(mc, { title: "Contact me", close: n, children: [
    /* @__PURE__ */ v.jsx("p", { className: "mb-5 font-light text-ice/80", children: Og }),
    /* @__PURE__ */ v.jsx(zg, { resume: r })
  ] });
}
function Lk({ close: n }) {
  return /* @__PURE__ */ v.jsxs(mc, { title: "Resume preview", close: n, wide: !0, children: [
    /* @__PURE__ */ v.jsxs("div", { className: "mb-4 flex flex-wrap items-center gap-4", children: [
      /* @__PURE__ */ v.jsxs("a", { href: "aksh_resume.pdf", download: !0, className: "outline-link", children: [
        /* @__PURE__ */ v.jsx(dk, { size: 16 }),
        " Download PDF"
      ] }),
      /* @__PURE__ */ v.jsxs("a", { href: "aksh_resume.pdf", target: "_blank", rel: "noreferrer", className: "text-link", children: [
        "Open PDF ",
        /* @__PURE__ */ v.jsx(Dt, { size: 16 })
      ] })
    ] }),
    /* @__PURE__ */ v.jsx(
      "iframe",
      {
        title: "Aksh Kumar Resume PDF",
        className: "h-[55svh] w-full rounded-xl bg-white",
        src: "aksh_resume.pdf#toolbar=0"
      }
    )
  ] });
}
function Dk({ resume: n }) {
  return /* @__PURE__ */ v.jsxs("section", { id: "contact", className: "content-width pb-14 pt-20 sm:pt-28", children: [
    /* @__PURE__ */ v.jsx(hn, { as: "h2", className: "title hero-heading mb-14 sm:mb-20", children: "Get in touch" }),
    /* @__PURE__ */ v.jsxs("div", { className: "columns-pair", children: [
      /* @__PURE__ */ v.jsxs("div", { children: [
        /* @__PURE__ */ v.jsx("h3", { className: "text-3xl font-medium", children: "Greater Delhi Area, India" }),
        /* @__PURE__ */ v.jsx("p", { className: "copy mt-5", children: Og }),
        /* @__PURE__ */ v.jsx("p", { className: "copy mt-3", children: "For roles and project enquiries, email or phone is the quickest way to reach me." }),
        /* @__PURE__ */ v.jsxs("div", { className: "mt-7 flex flex-wrap gap-4", children: [
          /* @__PURE__ */ v.jsx("a", { className: "outline-link", href: hr[0].href, children: "Email me" }),
          /* @__PURE__ */ v.jsx("a", { className: "outline-link", href: hr[2].href, children: "Call" })
        ] })
      ] }),
      /* @__PURE__ */ v.jsx(zg, { resume: n })
    ] })
  ] });
}
function Nk() {
  return /* @__PURE__ */ v.jsxs("footer", { className: "content-width flex flex-wrap items-center justify-between gap-6 border-t border-ice/20 py-7 text-sm font-light text-ice/80", children: [
    /* @__PURE__ */ v.jsxs("span", { children: [
      "© 2026 Aksh Kumar ·",
      " ",
      /* @__PURE__ */ v.jsx("a", { className: "hover:underline", href: "https://aksh.is-a.dev", children: "aksh.is-a.dev" })
    ] }),
    /* @__PURE__ */ v.jsx("a", { href: "akshhq.html", className: "hover:underline", children: "Independent practice at AkshHQ Studio" }),
    /* @__PURE__ */ v.jsxs("a", { href: "#hero", className: "text-link", children: [
      "Back to top ",
      /* @__PURE__ */ v.jsx(ak, { size: 16 })
    ] })
  ] });
}
const Vk = ["himroots", "lovybee", "tryst", "maurice", "mauricesolar", "boatlink"], Ik = ["boatlink", "himroots", "lovybee", "mauricesolar", "tryst", "maurice"];
function _k() {
  const n = b.useRef(null), r = ri(), { scrollYProgress: s } = pc({ target: n, offset: ["start end", "end start"] }), a = ts(s, [0, 1], [-220, 220]), u = ts(s, [0, 1], [220, -220]);
  return /* @__PURE__ */ v.jsxs("section", { id: "studio", className: "pb-16 pt-16 md:pt-24", children: [
    /* @__PURE__ */ v.jsx("div", { "aria-hidden": "true", ref: n, className: "marquee-window", children: [Vk, Ik].map((d, f) => /* @__PURE__ */ v.jsx(Pn.div, { className: "marquee-row", style: { x: r ? 0 : f === 0 ? a : u }, children: [...d, ...d, ...d].map((h, m) => /* @__PURE__ */ v.jsx(
      "img",
      {
        loading: "lazy",
        src: "./artwork/work/" + h + (f ? "-detail" : "") + ".jpg",
        width: "1360",
        height: "844",
        alt: ""
      },
      m
    )) }, f)) }),
    /* @__PURE__ */ v.jsxs("div", { className: "content-width columns-pair items-center pt-16 md:pt-24", children: [
      /* @__PURE__ */ v.jsxs("div", { children: [
        /* @__PURE__ */ v.jsxs(
          hn,
          {
            as: "h2",
            className: "hero-heading text-[clamp(3.5rem,7vw,7.5rem)] font-black uppercase leading-[0.9] tracking-tight",
            children: [
              "AkshHQ",
              /* @__PURE__ */ v.jsx("br", {}),
              "Studio"
            ]
          }
        ),
        /* @__PURE__ */ v.jsx("p", { className: "copy mt-7", children: "I build business websites, searchable product catalogues and storefronts. At AkshHQ, I help clients launch their first site or make an existing one easier to use." }),
        /* @__PURE__ */ v.jsxs("div", { className: "mt-8 flex flex-wrap items-center gap-5", children: [
          /* @__PURE__ */ v.jsx("a", { className: "outline-link", href: "akshhq.html", children: "See studio work" }),
          /* @__PURE__ */ v.jsxs("a", { className: "text-link", href: "akshhq.html#contact", children: [
            "Start a project ",
            /* @__PURE__ */ v.jsx(Dt, { size: 16 })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ v.jsx("div", { className: "divide-y divide-ice/20", children: Mk.map((d) => /* @__PURE__ */ v.jsxs("a", { className: "studio-item", href: "akshhq.html#" + d.id, children: [
        /* @__PURE__ */ v.jsxs("div", { children: [
          /* @__PURE__ */ v.jsx("h3", { className: "text-xl font-medium sm:text-2xl", children: d.title }),
          /* @__PURE__ */ v.jsx("p", { className: "mt-1 text-sm font-light text-ice/75 sm:text-base", children: d.summary })
        ] }),
        /* @__PURE__ */ v.jsxs("span", { className: "text-link", children: [
          d.status,
          " ",
          /* @__PURE__ */ v.jsx(Dt, { size: 16 })
        ] })
      ] }, d.id)) })
    ] })
  ] });
}
function Fk({ skill: n, select: r, resume: s }) {
  const [a, u] = b.useState(null), d = a || n, f = Tn.filter((m) => d && m.skills.includes(d)), h = n ? Tn.filter((m) => m.skills.includes(n)).length : 0;
  return /* @__PURE__ */ v.jsxs("section", { id: "stack", className: "content-width columns-pair pb-24 pt-12 md:pb-36", children: [
    /* @__PURE__ */ v.jsxs("div", { children: [
      /* @__PURE__ */ v.jsx("h2", { className: "subhead", children: "At a glance" }),
      /* @__PURE__ */ v.jsxs("p", { className: "copy my-6", children: [
        "I’m a third-year computer science undergraduate at",
        " ",
        /* @__PURE__ */ v.jsx("a", { className: "underline", href: "#experience", children: "KMV, Delhi University" }),
        ". I work across frontend development, backend systems and data analytics."
      ] }),
      /* @__PURE__ */ v.jsx("dl", { className: "mb-8 divide-y divide-ice/15", children: Ek.map((m) => /* @__PURE__ */ v.jsxs(
        "div",
        {
          className: "flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 py-4",
          children: [
            /* @__PURE__ */ v.jsx("dt", { className: "font-light text-ice/70", children: m.label }),
            /* @__PURE__ */ v.jsx("dd", { children: m.href ? /* @__PURE__ */ v.jsxs("a", { className: "hover:underline", href: m.href, children: [
              m.value,
              " ",
              /* @__PURE__ */ v.jsx(Dt, { className: "inline", size: 15 })
            ] }) : m.value })
          ]
        },
        m.label
      )) }),
      /* @__PURE__ */ v.jsx(gc, { className: "outline-link", resume: s })
    ] }),
    /* @__PURE__ */ v.jsxs("div", { children: [
      /* @__PURE__ */ v.jsx("h2", { className: "subhead", children: "Tech stack" }),
      /* @__PURE__ */ v.jsx("p", { className: "mt-5 font-light text-ice/75", children: "Select an outlined skill to see where I’ve used it." }),
      Tk.map((m) => /* @__PURE__ */ v.jsxs("div", { className: "mt-6", children: [
        /* @__PURE__ */ v.jsx("h3", { className: "mb-2 font-medium", children: m.title }),
        /* @__PURE__ */ v.jsx("div", { className: "flex flex-wrap gap-2", children: m.tags.map(
          (g) => Tn.some((y) => y.skills.includes(g)) ? /* @__PURE__ */ v.jsx(
            "button",
            {
              className: "skill interactive",
              "aria-pressed": n === g,
              onMouseEnter: () => u(g),
              onMouseLeave: () => u(null),
              onFocus: () => u(g),
              onBlur: () => u(null),
              onClick: () => {
                r(g === n ? null : g), u(null);
              },
              children: g
            },
            g
          ) : /* @__PURE__ */ v.jsx("span", { className: "skill", children: g }, g)
        ) })
      ] }, m.title)),
      /* @__PURE__ */ v.jsxs("div", { className: "mt-6 min-h-16", children: [
        n && /* @__PURE__ */ v.jsxs("div", { className: "mb-3 flex items-center gap-3", children: [
          /* @__PURE__ */ v.jsxs("a", { className: "text-link", href: "#projects", children: [
            "View ",
            h,
            " ",
            n,
            " ",
            h === 1 ? "project" : "projects",
            " ",
            /* @__PURE__ */ v.jsx(Ig, { size: 16 })
          ] }),
          /* @__PURE__ */ v.jsx("button", { onClick: () => r(null), "aria-label": "Clear skill", className: "p-1", children: /* @__PURE__ */ v.jsx(Qo, { size: 18 }) })
        ] }),
        /* @__PURE__ */ v.jsx("p", { className: "text-sm font-light text-ice/80", "aria-live": "polite", children: f.map((m) => m.name).join(" · ") })
      ] })
    ] })
  ] });
}
const zk = [
  ["Himroots Wellness", Tn.find((n) => n.id === "himroots").url],
  ["Maurice Appliances", "https://mauriceappliances.in/"],
  ["Boat Link", Tn.find((n) => n.id === "boatlink").url],
  ["LovyBee", Tn.find((n) => n.id === "lovybee").url],
  ["Maurice Solar", "https://mauricesolar.com/"]
];
function Ip({ entry: n }) {
  return /* @__PURE__ */ v.jsxs("article", { className: "record", children: [
    /* @__PURE__ */ v.jsx("p", { className: "text-sm font-medium tracking-wide text-ink/65", children: n.dates }),
    /* @__PURE__ */ v.jsx("h4", { className: "my-2 text-[clamp(1.3rem,2vw,2rem)] font-medium leading-tight", children: n.role }),
    /* @__PURE__ */ v.jsx("div", { className: "font-normal md:text-lg", children: n.href ? /* @__PURE__ */ v.jsxs(
      "a",
      {
        className: "hover:underline",
        href: n.href,
        target: n.href.startsWith("https") ? "_blank" : void 0,
        rel: "noreferrer",
        children: [
          n.org,
          " ",
          /* @__PURE__ */ v.jsx(Dt, { size: 17, className: "inline" })
        ]
      }
    ) : n.org }),
    /* @__PURE__ */ v.jsx("p", { className: "mt-3 font-light text-ink/75 md:text-lg", children: n.summary }),
    n.href === "akshhq.html" && /* @__PURE__ */ v.jsx("div", { className: "mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm", children: zk.map(([r, s]) => /* @__PURE__ */ v.jsx(
      "a",
      {
        className: "underline underline-offset-4",
        href: s,
        target: "_blank",
        rel: "noreferrer",
        children: r
      },
      r
    )) }),
    n.details.length > 0 && /* @__PURE__ */ v.jsxs("details", { className: "mt-4", children: [
      /* @__PURE__ */ v.jsxs("summary", { className: "flex w-fit cursor-pointer items-center gap-2 text-sm font-medium", children: [
        /* @__PURE__ */ v.jsx(wk, { size: 17 }),
        n.label
      ] }),
      /* @__PURE__ */ v.jsx("ul", { className: "mt-4 list-disc space-y-2 pl-5 font-light text-ink/80", children: n.details.map((r) => /* @__PURE__ */ v.jsx("li", { children: r }, r)) })
    ] })
  ] });
}
function Ok() {
  return /* @__PURE__ */ v.jsxs("section", { id: "experience", className: "section-panel bg-white text-ink", "aria-labelledby": "journey-title", children: [
    /* @__PURE__ */ v.jsx(hn, { as: "h2", className: "title mb-14 md:mb-24", children: /* @__PURE__ */ v.jsx("span", { id: "journey-title", children: "Journey" }) }),
    /* @__PURE__ */ v.jsxs("div", { className: "columns-pair mx-auto max-w-[1250px]", children: [
      /* @__PURE__ */ v.jsxs("div", { className: "self-start lg:sticky lg:top-28", children: [
        /* @__PURE__ */ v.jsx("h3", { className: "subhead", children: "Education" }),
        Ak.map((n) => /* @__PURE__ */ v.jsx(Ip, { entry: n }, n.role))
      ] }),
      /* @__PURE__ */ v.jsxs("div", { children: [
        /* @__PURE__ */ v.jsx("h3", { className: "subhead", children: "Experience" }),
        Ck.map((n) => /* @__PURE__ */ v.jsx(Ip, { entry: n }, n.role))
      ] })
    ] })
  ] });
}
function Bk({ project: n, open: r }) {
  return n.id === "activityprofiler" ? /* @__PURE__ */ v.jsxs("div", { className: "usage-art", role: "img", "aria-label": "Illustration of ActivityProfiler local usage reports", children: [
    /* @__PURE__ */ v.jsx("div", { className: "usage-bars", "aria-hidden": "true", children: [28, 45, 70, 54, 30, 77, 89, 55, 40, 30, 45, 73, 100, 66, 87, 53, 31, 40, 62, 49, 80, 35, 24, 19].map((s, a) => /* @__PURE__ */ v.jsx("i", { style: { "--h": s + "%" } }, a)) }),
    /* @__PURE__ */ v.jsxs("div", { className: "risk-track", children: [
      /* @__PURE__ */ v.jsxs("span", { children: [
        "Local",
        /* @__PURE__ */ v.jsx("small", { children: "App activity" })
      ] }),
      /* @__PURE__ */ v.jsxs("span", { children: [
        "SQLite",
        /* @__PURE__ */ v.jsx("small", { children: "Storage" })
      ] }),
      /* @__PURE__ */ v.jsxs("span", { children: [
        "CSV",
        /* @__PURE__ */ v.jsx("small", { children: "Export" })
      ] })
    ] })
  ] }) : n.id === "resqnet" ? /* @__PURE__ */ v.jsxs(
    "div",
    {
      className: "telemetry",
      role: "img",
      "aria-label": "ResQNet tracks live GPS positions and escalates alerts after 30 and 90 seconds.",
      children: [
        /* @__PURE__ */ v.jsx(mk, { size: 54, strokeWidth: 1.4 }),
        /* @__PURE__ */ v.jsxs("div", { className: "risk-track", children: [
          /* @__PURE__ */ v.jsxs("span", { children: [
            "GPS",
            /* @__PURE__ */ v.jsx("small", { children: "Live position" })
          ] }),
          /* @__PURE__ */ v.jsxs("span", { children: [
            "30s",
            /* @__PURE__ */ v.jsx("small", { children: "First threshold" })
          ] }),
          /* @__PURE__ */ v.jsxs("span", { children: [
            "90s",
            /* @__PURE__ */ v.jsx("small", { children: "Escalation" })
          ] })
        ] })
      ]
    }
  ) : /* @__PURE__ */ v.jsxs("button", { className: "project-media", onClick: r, "aria-label": "Enlarge " + n.name + " screenshots", children: [
    /* @__PURE__ */ v.jsx(
      "img",
      {
        src: "./artwork/work/" + n.id + ".jpg",
        alt: n.name + " homepage",
        width: "1360",
        height: "844",
        loading: "lazy"
      }
    ),
    /* @__PURE__ */ v.jsx("span", { children: /* @__PURE__ */ v.jsx(yk, { size: 18 }) })
  ] });
}
function Uk({ project: n, index: r, total: s, progress: a, open: u }) {
  const d = ri(), f = ts(a, [r / s, 1], [1, 1 - (s - 1 - r) * 0.03]);
  return /* @__PURE__ */ v.jsx("div", { className: "stack-layer", id: n.id + "-card", children: /* @__PURE__ */ v.jsxs(Pn.article, { className: "project-card", style: { scale: d ? 1 : f, top: r * 24 }, children: [
    /* @__PURE__ */ v.jsxs("div", { className: "project-heading", children: [
      /* @__PURE__ */ v.jsxs("span", { className: "big-number", "aria-hidden": "true", children: [
        "0",
        Tn.indexOf(n) + 1
      ] }),
      /* @__PURE__ */ v.jsxs("div", { className: "grow", children: [
        /* @__PURE__ */ v.jsx("p", { className: "text-xs font-light uppercase tracking-widest text-ice/80 sm:text-base", children: n.status }),
        /* @__PURE__ */ v.jsx("h3", { className: "text-[clamp(1.9rem,4.2vw,4.75rem)] font-medium uppercase leading-none", children: /* @__PURE__ */ v.jsx("a", { href: n.url, target: "_blank", rel: "noreferrer", children: n.name }) })
      ] }),
      /* @__PURE__ */ v.jsx(_g, { children: /* @__PURE__ */ v.jsxs("a", { className: "outline-link", href: n.url, target: "_blank", rel: "noreferrer", children: [
        n.action,
        " ",
        /* @__PURE__ */ v.jsx(Dt, { size: 17 })
      ] }) })
    ] }),
    /* @__PURE__ */ v.jsxs("div", { className: "project-body", children: [
      /* @__PURE__ */ v.jsxs("div", { className: "project-copy", children: [
        /* @__PURE__ */ v.jsx("p", { className: "text-lg font-medium leading-tight md:text-xl lg:text-2xl", children: n.metric }),
        /* @__PURE__ */ v.jsx("p", { className: "mt-3 font-light text-ice/85 lg:text-lg", children: n.summary }),
        /* @__PURE__ */ v.jsx("div", { className: "my-5 flex flex-wrap gap-2", children: n.stack.map((h) => /* @__PURE__ */ v.jsx("span", { className: "skill", children: h }, h)) }),
        /* @__PURE__ */ v.jsxs("div", { className: "flex flex-wrap items-center gap-x-5 gap-y-3", children: [
          /* @__PURE__ */ v.jsx("button", { onClick: () => u("details"), className: "text-link", "aria-haspopup": "dialog", children: "Engineering highlights" }),
          "source" in n && n.source && /* @__PURE__ */ v.jsxs("a", { className: "text-link", href: n.source, target: "_blank", rel: "noreferrer", children: [
            "Source Code ",
            /* @__PURE__ */ v.jsx(Dt, { size: 16 })
          ] }),
          n.id !== "resqnet" && n.id !== "activityprofiler" && /* @__PURE__ */ v.jsxs("a", { className: "text-link", href: "akshhq.html#" + n.id, children: [
            "Case study ",
            /* @__PURE__ */ v.jsx(Dt, { size: 16 })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ v.jsx(Bk, { project: n, open: () => u("gallery") })
    ] })
  ] }) });
}
function Hk({
  project: n,
  gallery: r,
  close: s
}) {
  const [a, u] = b.useState(0), d = () => u((f) => 1 - f);
  return /* @__PURE__ */ v.jsx(
    mc,
    {
      title: r ? n.name : n.title,
      close: s,
      wide: !0,
      onArrow: r ? d : void 0,
      children: r ? /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
        /* @__PURE__ */ v.jsx(
          "img",
          {
            className: "max-h-[65svh] w-full rounded-xl object-contain",
            src: "./artwork/work/" + n.id + (a ? "-detail" : "") + ".jpg",
            alt: n.name + (a ? " detail" : " homepage")
          }
        ),
        /* @__PURE__ */ v.jsxs("div", { className: "mt-4 flex items-center justify-center gap-8", children: [
          /* @__PURE__ */ v.jsx("button", { className: "round-btn", "aria-label": "Previous image", onClick: d, children: /* @__PURE__ */ v.jsx(uk, {}) }),
          /* @__PURE__ */ v.jsxs("span", { "aria-live": "polite", children: [
            "0",
            a + 1,
            " / 02"
          ] }),
          /* @__PURE__ */ v.jsx("button", { className: "round-btn", "aria-label": "Next image", onClick: d, children: /* @__PURE__ */ v.jsx(ck, {}) })
        ] })
      ] }) : /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
        /* @__PURE__ */ v.jsx("p", { className: "mb-5 text-ice/70", children: n.label }),
        /* @__PURE__ */ v.jsx("ul", { className: "divide-y divide-ice/20", children: n.highlights.map((f) => /* @__PURE__ */ v.jsx("li", { className: "py-4 font-light md:text-lg", children: f }, f)) }),
        /* @__PURE__ */ v.jsxs("a", { className: "outline-link mt-5", href: n.url, target: "_blank", rel: "noreferrer", children: [
          n.action,
          " ",
          /* @__PURE__ */ v.jsx(Dt, { size: 16 })
        ] })
      ] })
    }
  );
}
function Wk({ skill: n, clear: r }) {
  const s = b.useRef(null), { scrollYProgress: a } = pc({ target: s, offset: ["start start", "end end"] }), [u, d] = b.useState(null), f = n ? Tn.filter((h) => h.skills.includes(n)) : Tn;
  return /* @__PURE__ */ v.jsxs("section", { id: "projects", className: "section-panel relative z-10 -mt-10 bg-ink sm:-mt-12 md:-mt-14", children: [
    /* @__PURE__ */ v.jsx(hn, { as: "h2", className: "title hero-heading mb-12 sm:mb-20", y: 40, children: "Projects" }),
    n && /* @__PURE__ */ v.jsxs("div", { className: "mb-8 flex flex-wrap items-center justify-center gap-5", children: [
      /* @__PURE__ */ v.jsxs("span", { children: [
        f.length,
        " ",
        n,
        " ",
        f.length === 1 ? "project" : "projects"
      ] }),
      /* @__PURE__ */ v.jsxs("button", { className: "outline-link", onClick: r, children: [
        "Show all ",
        /* @__PURE__ */ v.jsx(Qo, { size: 16 })
      ] })
    ] }),
    /* @__PURE__ */ v.jsx("div", { className: "project-stack mx-auto max-w-[1420px]", ref: s, children: f.map((h, m) => /* @__PURE__ */ v.jsx(
      Uk,
      {
        project: h,
        index: m,
        total: f.length,
        progress: a,
        open: (g) => d({ project: h, gallery: g === "gallery" })
      },
      h.id
    )) }),
    /* @__PURE__ */ v.jsx("div", { className: "mt-12 text-center", children: /* @__PURE__ */ v.jsxs("a", { className: "outline-link", href: "akshhq.html#projects", children: [
      "All AkshHQ projects ",
      /* @__PURE__ */ v.jsx(Dt, { size: 16 })
    ] }) }),
    u && /* @__PURE__ */ v.jsx(Hk, { ...u, close: () => d(null) })
  ] });
}
const Bg = [
  "right",
  "ene",
  "upright",
  "nne",
  "up",
  "nnw",
  "upleft",
  "wnw",
  "left",
  "wsw",
  "downleft",
  "ssw",
  "down",
  "sse",
  "downright",
  "ese"
], Du = ["pink", "blue", "blonde"], iu = [
  "closed",
  "half",
  "rest",
  ...Bg,
  "winkl",
  "winkr",
  "cross",
  "hearts",
  "grin",
  "shock",
  "ouch",
  "scared",
  "angry",
  "scrunch",
  "dizzy",
  "cry",
  "puff",
  "laugh",
  "wind",
  "sick",
  "deadpan",
  ...Du,
  "sneeze1",
  "sneeze2",
  "raised",
  "smug",
  "yawn1",
  "yawn2",
  "yawn",
  "yawn4",
  "gum2",
  "gum3",
  "gumpop",
  "snore",
  "stars"
];
function Ug(n, r) {
  if (Math.hypot(n, r) < 0.13) return "rest";
  const s = Math.round(Math.atan2(-r, n) * 8 / Math.PI);
  return Bg[(s + 16) % 16];
}
function _p(n, r) {
  const s = r + (n - 0.5) * 0.1;
  return s < 0.287 || s < 0.425 && Math.abs(n - 0.5) > 0.184 ? "hair" : s < 0.395 ? "brow" : s < 0.48 && n > 0.338 && n < 0.46 ? "eyeL" : s < 0.48 && n > 0.54 && n < 0.662 ? "eyeR" : Math.abs(n - 0.5) < 0.058 && s < 0.565 ? "nose" : Math.abs(n - 0.5) < 0.105 && s > 0.57 && s < 0.675 ? "mouth" : s > 0.67 ? "chin" : "cheek";
}
const Fp = {
  eyeL: "winkl",
  eyeR: "winkr",
  nose: "cross",
  mouth: "grin"
}, bk = {
  brow: "angry",
  eyeL: "ouch",
  eyeR: "ouch",
  mouth: "laugh",
  cheek: "puff",
  chin: "laugh"
}, zp = [
  "yawn",
  "shifty",
  "gum",
  "fly",
  "roll",
  "sneeze",
  "hair",
  "tug",
  "cross",
  "doze",
  "cheeky",
  "wow",
  "sad"
];
function Wi(n, r, s) {
  return [Ug(n - 0.5, r - 0.44), 40, s, { fly: [n, r] }];
}
function ur(n, r, s, a, u) {
  return [a, 70, s, { hand: [n, r], grip: u }];
}
const Op = {
  yawn: [
    ["yawn1", 70, 240],
    ["yawn2", 70, 200],
    ["yawn", 70, 900],
    ["yawn2", 70, 130],
    ["yawn4", 70, 700]
  ],
  shifty: [
    ["left", 60, 520],
    ["right", 60, 600],
    ["left", 60, 400],
    ["rest", 60, 260]
  ],
  roll: [
    ["left", 70, 200],
    ["wnw", 50, 55],
    ["upleft", 50, 55],
    ["nnw", 50, 60],
    ["up", 50, 140],
    ["nne", 50, 60],
    ["upright", 50, 55],
    ["ene", 50, 55],
    ["right", 50, 240],
    ["rest", 70, 200],
    ["deadpan", 70, 700]
  ],
  sneeze: [
    ["sneeze1", 70, 380],
    ["half", 70, 120],
    ["sneeze1", 70, 560],
    ["sneeze2", 50, 300, { jolt: [0.5, 0.6, 0, 1.5, 0.34], lean: [0, 0.03] }],
    ["dizzy", 70, 620],
    ["rest", 70, 650]
  ],
  gum: [
    ["gum2", 70, 460],
    ["gum3", 70, 760],
    ["gumpop", 40, 1300, { jolt: [0.5, 0.63, 0, -1.1, 0.3] }],
    ["deadpan", 70, 700],
    ["laugh", 70, 700]
  ],
  doze: [
    ["half", 70, 700, { lean: [6e-3, 6e-3] }],
    ["closed", 70, 500, { lean: [0.012, 0.012] }],
    ["half", 70, 340],
    ["closed", 70, 1100, { lean: [0.02, 0.02] }],
    ["snore", 70, 3400, { lean: [0.03, 0.03] }],
    ["shock", 50, 650, { jolt: [0.5, 0.5, 0, -0.9, 0.3] }]
  ],
  cheeky: [
    ["winkl", 70, 340],
    ["grin", 70, 620]
  ],
  cross: [
    ["cross", 70, 800],
    ["puff", 70, 700, { jolt: [0.5, 0.6, 0, -0.25, 0.3] }],
    ["laugh", 70, 800]
  ],
  sad: [
    ["raised", 70, 500],
    ["cry", 70, 1500],
    ["rest", 70, 520]
  ],
  wow: [
    ["stars", 70, 1e3],
    ["grin", 70, 640]
  ],
  hair: [
    ["pink", 70, 950],
    ["blue", 70, 850],
    ["blonde", 70, 950],
    ["rest", 70, 200]
  ],
  fly: [
    Wi(0.92, 0.2, 620),
    Wi(0.1, 0.32, 680),
    Wi(0.9, 0.66, 640),
    Wi(0.16, 0.62, 600),
    Wi(0.5, 0.52, 520),
    ["cross", 70, 950, { fly: [0.5, 0.52], jolt: [0.5, 0.52, 0, 0.28, 0.05] }],
    ["up", 70, 340, { fly: [0.5, 0.3] }],
    ["deadpan", 70, 480, { fly: [0.5, 0.52] }],
    ["cross", 70, 560, { fly: [0.5, 0.52], jolt: [0.5, 0.52, 0, 0.28, 0.05] }],
    ["puff", 70, 620, { fly: [1.5, -0.35] }],
    ["smug", 70, 600]
  ],
  tug: [
    ur(0.65, 0.56, 760, "downright", !1),
    ur(0.65, 0.56, 240, "shock", !0),
    ur(0.95, 0.5, 620, "ouch", !0),
    ur(0.86, 0.56, 240, "ouch", !0),
    ur(0.98, 0.48, 240, "ouch", !0),
    ur(0.9, 0.52, 260, "ouch", !0),
    ur(1.4, 0.22, 1e3, "dizzy", !1),
    ["angry", 70, 620]
  ]
}, yc = 1.7, yt = 72, Le = yt + 1, jo = yc / yt, Bp = 0.5 - yc / 2, Wo = 2.3 * 2 * Math.PI, $k = 0.085 / jo, Nu = $k * Wo, Up = 2 * 0.14 * Wo, Hp = 0.2 * Nu;
function Kk(n) {
  const r = n.getContext("webgl", { alpha: !0, premultipliedAlpha: !0, antialias: !0 });
  if (!r) return null;
  const s = r, a = `attribute vec2 a, d; attribute float s; varying vec2 vUv; varying float vS;
  uniform vec2 lean; uniform float overS;
  void main(){ vUv = a; vS = s; vec2 p = a + d + lean; gl_Position = vec4(vec2(p.x-.5, .5-p.y)*2./overS, 0., 1.); }`, u = `precision highp float; varying vec2 vUv; varying float vS;
  uniform sampler2D faceA, faceB;
  uniform float fade;
  void main(){
    if(vUv.x<0.||vUv.y<0.||vUv.x>1.||vUv.y>1.){ gl_FragColor = vec4(0.); return; }
    vec4 c = mix(texture2D(faceA,vUv), texture2D(faceB,vUv), fade);
    if(c.a<.004){ gl_FragColor = vec4(0.); return; }
    gl_FragColor = vec4(c.rgb*vS, c.a);
  }`, d = s.createProgram();
  for (const [K, de] of [
    [s.VERTEX_SHADER, a],
    [s.FRAGMENT_SHADER, u]
  ]) {
    const oe = s.createShader(K);
    s.shaderSource(oe, de), s.compileShader(oe), s.attachShader(d, oe), s.deleteShader(oe);
  }
  if (s.linkProgram(d), !s.getProgramParameter(d, s.LINK_STATUS)) return null;
  s.useProgram(d), s.uniform1f(s.getUniformLocation(d, "overS"), yc), s.uniform1i(s.getUniformLocation(d, "faceA"), 0), s.uniform1i(s.getUniformLocation(d, "faceB"), 1);
  const f = { fade: s.getUniformLocation(d, "fade"), lean: s.getUniformLocation(d, "lean") }, h = s.createBuffer(), m = s.createBuffer(), g = Le * Le, y = new Float32Array(g), x = new Float32Array(g), S = new Float32Array(g), R = new Float32Array(g), A = new Float32Array(g * 2), j = new Float32Array(g * 3), L = new Float32Array(g), _ = new Float32Array(g);
  for (let K = 0, de = 0; K < Le; K++)
    for (let oe = 0; oe < Le; oe++)
      A[de++] = Bp + oe * jo, A[de++] = Bp + K * jo;
  const O = new Uint16Array(yt * yt * 6);
  for (let K = 0, de = 0; K < yt; K++)
    for (let oe = 0; oe < yt; oe++) {
      const ae = K * Le + oe, $ = ae + 1, ie = ae + Le, _e = ie + 1;
      O[de++] = ae, O[de++] = ie, O[de++] = $, O[de++] = $, O[de++] = ie, O[de++] = _e;
    }
  s.bindBuffer(s.ARRAY_BUFFER, h), s.bufferData(s.ARRAY_BUFFER, A, s.STATIC_DRAW);
  const U = s.getAttribLocation(d, "a");
  s.enableVertexAttribArray(U), s.vertexAttribPointer(U, 2, s.FLOAT, !1, 0, 0);
  const z = s.createBuffer();
  s.bindBuffer(s.ARRAY_BUFFER, z), s.bufferData(s.ARRAY_BUFFER, j, s.DYNAMIC_DRAW);
  const X = s.getAttribLocation(d, "d"), fe = s.getAttribLocation(d, "s");
  s.enableVertexAttribArray(X), s.vertexAttribPointer(X, 2, s.FLOAT, !1, 12, 0), s.enableVertexAttribArray(fe), s.vertexAttribPointer(fe, 1, s.FLOAT, !1, 12, 8), s.bindBuffer(s.ELEMENT_ARRAY_BUFFER, m), s.bufferData(s.ELEMENT_ARRAY_BUFFER, O, s.STATIC_DRAW), s.enable(s.BLEND), s.blendFunc(s.ONE, s.ONE_MINUS_SRC_ALPHA), s.clearColor(0, 0, 0, 0);
  let Q = null, ee = 0;
  function Se(K, de, oe = 0.22) {
    const ae = [];
    for (let $ = 0; $ < g; $++) {
      const ie = A[$ * 2] + y[$] - K, _e = A[$ * 2 + 1] + x[$] - de, Ye = Math.exp(-(ie * ie + _e * _e) / (oe * oe));
      Ye > 0.02 && ae.push([$, Ye, y[$], x[$]]);
    }
    Q = { u: K, v: de, list: ae, px: 0, py: 0 };
  }
  const te = jo * 0.34, ye = new Float32Array(Le), Pe = new Float32Array(Le), Re = new Float32Array(Le);
  function me(K, de, oe, ae) {
    for (let $ = 0; $ < Le; $++) {
      const ie = K + $ * de;
      Re[$] = ae[ie] + oe[ie];
    }
    ye[0] = Re[0];
    for (let $ = 1; $ < Le; $++) ye[$] = Math.max(Re[$], ye[$ - 1] + te);
    Pe[yt] = Re[yt];
    for (let $ = yt - 1; $ >= 0; $--) Pe[$] = Math.min(Re[$], Pe[$ + 1] - te);
    for (let $ = 0; $ < Le; $++) {
      const ie = K + $ * de;
      oe[ie] = (ye[$] + Pe[$]) / 2 - ae[ie];
    }
  }
  const Ne = new Float32Array(g), Te = new Float32Array(g);
  for (let K = 0; K < g; K++)
    Ne[K] = A[K * 2], Te[K] = A[K * 2 + 1];
  function je() {
    for (let K = 0; K < 2; K++) {
      for (let de = 0; de < Le; de++) me(de * Le, 1, L, Ne);
      for (let de = 0; de < Le; de++) me(de, Le, _, Te);
    }
  }
  const I = 1 / 240;
  let G = 0;
  function H(K) {
    const de = Nu * Nu, oe = Wo * Wo;
    for (let ae = 1; ae < yt; ae++)
      for (let $ = 1; $ < yt; $++) {
        const ie = ae * Le + $, _e = ie - 1, Ye = ie + 1, pt = ie - Le, st = ie + Le, Nt = y[_e] + y[Ye] + y[pt] + y[st] - 4 * y[ie], rn = x[_e] + x[Ye] + x[pt] + x[st] - 4 * x[ie], Gn = S[_e] + S[Ye] + S[pt] + S[st] - 4 * S[ie], yr = R[_e] + R[Ye] + R[pt] + R[st] - 4 * R[ie];
        S[ie] += (de * Nt - oe * y[ie] - Up * S[ie] + Hp * Gn) * K, R[ie] += (de * rn - oe * x[ie] - Up * R[ie] + Hp * yr) * K;
      }
    if (Q)
      for (const [ae, $, ie, _e] of Q.list) {
        const Ye = 3e3 * $, pt = 90 * $;
        S[ae] += ((ie + Q.px * $ - y[ae]) * Ye - S[ae] * pt) * K, R[ae] += ((_e + Q.py * $ - x[ae]) * Ye - R[ae] * pt) * K;
      }
    for (let ae = 0; ae < g; ae++)
      y[ae] += S[ae] * K, x[ae] += R[ae] * K;
  }
  function T(K, de, oe, ae, $ = 0.09) {
    ee = 3;
    for (let ie = 0; ie < g; ie++) {
      const _e = A[ie * 2] - K, Ye = A[ie * 2 + 1] - de, pt = Math.exp(-(_e * _e + Ye * Ye) / ($ * $));
      S[ie] += oe * pt, R[ie] += ae * pt;
    }
  }
  const D = [s.createTexture(), s.createTexture()], pe = [];
  s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0);
  function se(K, de) {
    s.activeTexture(s.TEXTURE0 + K), s.bindTexture(s.TEXTURE_2D, D[K]), pe[K] !== de && (pe[K] = de, s.texImage2D(s.TEXTURE_2D, 0, s.RGBA, s.RGBA, s.UNSIGNED_BYTE, de), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_WRAP_S, s.CLAMP_TO_EDGE), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_WRAP_T, s.CLAMP_TO_EDGE), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MIN_FILTER, s.LINEAR), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MAG_FILTER, s.LINEAR));
  }
  const ge = new ResizeObserver(() => {
    const K = Math.min(2048, Math.round(n.clientWidth * Math.min(2, devicePixelRatio)));
    (n.width !== K || n.height !== K) && (n.width = n.height = K, s.viewport(0, 0, K, K));
  });
  ge.observe(n);
  function ve(K, de) {
    if (!Q) return 0;
    const oe = K - Q.u, ae = de - Q.v, $ = Math.hypot(oe, ae), ie = 0.24, _e = $ ? ie * (1 - Math.exp(-$ / ie)) / $ : 0;
    return Q.px = oe * _e, Q.py = ae * _e, $;
  }
  function Ee(K) {
    G += K;
    let de = 0;
    for (; G >= I && de < 9; )
      H(I), G -= I, de++;
    de === 9 && (G = 0);
    for (let oe = 0; oe < Le; oe++)
      for (let ae = 0; ae < Le; ae++) {
        const $ = oe * Le + ae, ie = ae === 0 || oe === 0 || ae === yt || oe === yt;
        L[$] = ie ? y[$] : (y[$] * 4 + y[$ - 1] + y[$ + 1] + y[$ - Le] + y[$ + Le]) / 8, _[$] = ie ? x[$] : (x[$] * 4 + x[$ - 1] + x[$ + 1] + x[$ - Le] + x[$ + Le]) / 8;
      }
    je();
    for (let oe = 0, ae = 0; oe < g; oe++) {
      j[ae++] = L[oe], j[ae++] = _[oe];
      const $ = oe % Le, ie = oe / Le | 0;
      let _e = 1;
      $ > 0 && $ < yt && ie > 0 && ie < yt && (_e = Math.max(0.86, Math.min(1.16, 1 - (L[oe + 1] - L[oe - 1] + (_[oe + Le] - _[oe - Le])) * 1.8))), j[ae++] = _e;
    }
    s.bindBuffer(s.ARRAY_BUFFER, z), s.bufferSubData(s.ARRAY_BUFFER, 0, j);
  }
  Ee(0);
  function xe(K, de, oe, ae, $, ie) {
    Q && (ee = 3), ee > 0 && (ee -= K, Ee(K)), s.clear(s.COLOR_BUFFER_BIT), se(0, de), se(1, oe), s.uniform1f(f.fade, ae), s.uniform2f(f.lean, $, ie), s.drawElements(s.TRIANGLES, O.length, s.UNSIGNED_SHORT, 0);
  }
  function ke() {
    ge.disconnect(), D.forEach((K) => s.deleteTexture(K)), [h, m, z].forEach((K) => s.deleteBuffer(K)), s.deleteProgram(d);
  }
  return {
    draw: xe,
    takeHold: Se,
    pull: ve,
    poke: T,
    dispose: ke,
    release: () => {
      Q = null;
    }
  };
}
const Wp = () => 3e4 + Math.random() * 15e3, bp = () => 2200 + Math.random() * 3400, su = (n) => "./artwork/face/" + n + ".webp";
function Gk(n, r) {
  const s = n.querySelector("canvas"), a = n.querySelector("img"), u = n.querySelector("#faceHand"), d = n.querySelector("#faceFly"), f = new AbortController(), { signal: h } = f, m = { passive: !0, signal: h }, g = matchMedia("(any-hover: hover)"), y = /* @__PURE__ */ new Map();
  let x = r ? null : Kk(s);
  s.hidden = !x;
  let S = !0, R = 0, A = performance.now(), j = A + Wp(), L = 0, _ = 0, O = 1 / 0, U = 0, z = 0.5, X = 0.44, fe = null, Q, ee = 0, Se = 0, te = 0, ye = -1, Pe = "rest", Re = 0, me = null, Ne = [], Te = 0, je = 0, I = 0, G = 0, H = "closed", T = "closed", D = 0, pe = 1, se = null, ge = 0, ve = 0, Ee = !1, xe = [0, 0], ke = !1;
  const K = document.createElement("canvas");
  K.width = K.height = 128;
  const de = K.getContext("2d", { willReadFrequently: !0 });
  let oe;
  function ae(W, le) {
    return W >= 0 && W < 1 && le >= 0 && le < 1 && oe && oe[(Math.floor(le * 128) * 128 + Math.floor(W * 128)) * 4 + 3] > 40;
  }
  function $(W) {
    const le = n.getBoundingClientRect();
    return [(W.clientX - le.left) / le.width - Te, (W.clientY - le.top) / le.height - je];
  }
  function ie() {
    ke && x?.release(), se = null, ke = Ee = !1, d.style.opacity = u.style.opacity = "0", u.classList.remove("shut");
  }
  function _e(W) {
    if (!se) return;
    const le = se[ge]?.[3], Fe = se[++ge];
    if (!Fe) {
      ie();
      return;
    }
    ve = W;
    const Ve = Fe[3];
    if (Ve?.jolt && x?.poke(...Ve.jolt), Ve?.hand || Ve?.fly) {
      xe = le?.hand ?? le?.fly ?? (Ve.hand ? [1.3, 0.86] : [1.35, 0.02]);
      const qe = Ve.hand ? u : d;
      qe.style.opacity = "1", Ve.grip && !ke && x?.takeHold(...xe), !Ve.grip && ke && x?.release(), ke = !!Ve.grip, u.classList.toggle("shut", ke);
    }
  }
  function Ye(W, le, Fe) {
    ie(), se = W, Ee = Fe, ge = -1, _e(le);
  }
  function pt(W, le) {
    const Fe = le[3], Ve = Fe?.hand ?? Fe?.fly;
    if (!Ve) return;
    const qe = Math.min(1, (W - ve) / (le[2] * 0.85)), bt = qe * qe * (3 - 2 * qe), Vt = xe[0] + (Ve[0] - xe[0]) * bt + (Fe?.fly ? Math.sin(W * 0.02) * 9e-3 : 0), It = xe[1] + (Ve[1] - xe[1]) * bt + (Fe?.fly ? Math.cos(W * 0.027) * 9e-3 : 0), wr = Fe?.hand ? u : d;
    wr.style.left = Vt * 100 + "%", wr.style.top = It * 100 + "%", ke && x?.pull(Vt, It);
  }
  function st() {
    const W = performance.now();
    return Ee && ie(), _ || (_ = W, O = W + bp()), j = W + Wp(), W;
  }
  function Nt(W, le) {
    Pe = W, Re = performance.now() + le;
  }
  function rn(W) {
    if (!W.isPrimary) return;
    const le = st();
    if (!S) return;
    [z, X] = $(W);
    const Fe = fe ? W.clientX - fe[0] : 0, Ve = fe ? W.clientY - fe[1] : 0;
    fe = [W.clientX, W.clientY];
    const qe = ae(z, X) ? _p(z, X) : void 0;
    Q !== qe && (Q = qe, ee = le), n.style.cursor = me ? "grabbing" : Q ? "grab" : "", me ? (me.length = Math.hypot(z - me.u, X - me.v), x?.pull(z, X)) : (Se += Math.min(250, Math.hypot(Fe, Ve)) * 4e-3, Q && x?.poke(z, X, Fe * 35e-5, Ve * 35e-5, 0.07));
  }
  function Gn(W) {
    if (!W.isPrimary || W.button !== 0) return;
    const le = st();
    [z, X] = $(W), ae(z, X) && (ie(), me = { id: W.pointerId, start: le, u: z, v: X, length: 0 }, x?.takeHold(z, X), n.setPointerCapture(W.pointerId), n.style.cursor = "grabbing", Re = 0, W.preventDefault());
  }
  function yr(W) {
    if (!me || W.pointerId !== me.id) return;
    const { start: le, u: Fe, v: Ve, length: qe } = me;
    if (me = null, x?.release(), n.style.cursor = Q ? "grab" : "", W.pointerType === "touch" && (Q = void 0), W.type !== "pointerup") return;
    const bt = st();
    if (qe < 0.03) {
      if (bt - le > 380) return;
      const It = _p(Fe, Ve);
      It === "hair" ? ye = ye === Du.length - 1 ? -1 : ye + 1 : It === "nose" ? Ye(Op.sneeze, bt, !1) : Nt(bk[It], 1100), x?.poke(Fe, Ve, 0, 0.5, 0.06);
      return;
    }
    Ne = Ne.filter((It) => bt - It < 14e3), Ne.push(bt);
    const Vt = Ne.length;
    Nt(
      Vt >= 8 ? "cry" : Vt >= 5 ? "angry" : qe > 0.32 ? "dizzy" : qe > 0.1 ? "scrunch" : "deadpan",
      Vt >= 5 ? 2600 : 700 + Math.min(qe, 0.24) * 2800
    );
  }
  window.addEventListener("pointermove", rn, m), window.addEventListener("pointerdown", st, m), window.addEventListener("keydown", st, { signal: h }), window.addEventListener(
    "pointerleave",
    () => {
      Q = void 0, fe = null;
    },
    { signal: h }
  ), window.addEventListener(
    "scroll",
    () => {
      U = st() + 500, Q = void 0;
    },
    m
  ), n.addEventListener("pointerdown", Gn, { signal: h });
  for (const W of ["pointerup", "pointercancel", "lostpointercapture"])
    n.addEventListener(W, yr, { signal: h });
  document.querySelectorAll(".contact-btn").forEach((W) => {
    const le = () => {
      st(), Nt("hearts", 1 / 0);
    }, Fe = () => Nt("grin", 700);
    W.addEventListener("pointerenter", le, { signal: h }), W.addEventListener("pointerleave", Fe, { signal: h }), W.addEventListener("focus", le, { signal: h }), W.addEventListener("blur", Fe, { signal: h });
  }), s.addEventListener(
    "webglcontextlost",
    () => {
      x?.dispose(), x = null, s.hidden = !0, a.style.visibility = "visible", a.src = su(H);
    },
    { signal: h }
  );
  function os(W) {
    if (se) return se[ge][0];
    if (me) return me.length > 0.24 ? "scared" : me.length > 0.1 ? "ouch" : "shock";
    if (W < U && ye < 0) return "down";
    if (W < Re) return Pe;
    if (te > 0.55) return te > 0.92 ? "sick" : "wind";
    if (g.matches && Q && W - ee > 80 && Fp[Q]) return Fp[Q];
    if (ye >= 0) return Du[ye];
    if (!_) return r ? "rest" : "closed";
    if (W - _ < 110 && !r) return "half";
    if (!r && W >= O) {
      const le = W - O;
      if (le < 186) return le >= 62 && le < 124 ? "closed" : "half";
      O = W + bp();
    }
    return Ug(z - 0.5, X - 0.44);
  }
  function vr(W) {
    if (h.aborted || !S) return;
    R = requestAnimationFrame(vr);
    const le = Math.min(0.04, Math.max(0, (W - A) / 1e3));
    A = W, Se *= Math.exp(-le * 6), te += ((Se > 1.5 ? 1 : 0) - te) * (1 - Math.exp(-le * (Se > 1.5 ? 1.2 : 0.9))), se && W - ve >= se[ge][2] && _e(W), W > j && !se && !r && !me && !document.querySelector("dialog[open]") && (st(), Ye(Op[zp[L++ % zp.length]], W, !0));
    const Fe = se?.[ge];
    Fe && pt(W, Fe);
    const Ve = os(W);
    if (Ve !== H && y.has(Ve) && (T = W - D > pe * 0.5 ? H : T, H = Ve, D = W, pe = Fe?.[1] ?? (Ve === "half" || Ve === "closed" ? 20 : 60)), n.dataset.face !== H && (n.dataset.face = H, x || (a.src = su(H))), !x) return;
    const qe = Fe?.[3]?.lean, bt = (me ? Math.tanh((z - me.u) * 4) * 0.04 : (z - 0.5) * 0.012) + (qe?.[0] ?? 0) + Math.sin(W * 9e-4) * 15e-4, Vt = (me ? Math.tanh((X - me.v) * 4) * 0.04 : (X - 0.44) * 8e-3) + (qe?.[1] ?? 0) + Math.sin(W * 13e-4) * 22e-4;
    I += ((bt - Te) * 70 - I * 8) * le, G += ((Vt - je) * 70 - G * 8) * le, Te += I * le, je += G * le, x.draw(
      le,
      y.get(T),
      y.get(H),
      Math.min(1, (W - D) / pe),
      Te,
      je
    ), a.style.visibility = "hidden";
  }
  let ii = !1;
  const xr = new IntersectionObserver(([W]) => {
    S = W.isIntersecting, cancelAnimationFrame(R), S && ii && (R = requestAnimationFrame(vr)), S || (se && ie(), fe = null, Q = void 0, te = Se = 0);
  });
  xr.observe(n);
  async function Yn(W) {
    const le = new Image();
    le.src = su(W);
    try {
      await le.decode(), h.aborted || y.set(W, le);
    } catch {
    }
  }
  async function as() {
    if (await Promise.all(iu.slice(0, 3).map(Yn)), h.aborted) return;
    const W = y.get("rest") ?? y.get("closed");
    if (!W) return;
    y.has("closed") || (T = H = "rest"), de.drawImage(W, 0, 0, 128, 128), oe = de.getImageData(0, 0, 128, 128).data, ii = !0, S && (R = requestAnimationFrame(vr));
    let le = 3;
    await Promise.all(
      Array.from({ length: 5 }, async () => {
        for (; !h.aborted && le < iu.length; ) await Yn(iu[le++]);
      })
    );
  }
  return as(), () => {
    f.abort(), cancelAnimationFrame(R), xr.disconnect(), ie(), x?.dispose(), a.style.visibility = "visible", delete n.dataset.face;
  };
}
function Yk() {
  const n = b.useRef(null), r = ri();
  return b.useEffect(() => Gk(n.current, !!r), [r]), /* @__PURE__ */ v.jsx("div", { className: "hero-portrait-wrap", id: "magnetWrap", ref: n, children: /* @__PURE__ */ v.jsxs(
    Pn.div,
    {
      className: "hero-portrait-inner",
      id: "magnetInner",
      initial: r ? !1 : { opacity: 0, y: 30 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: 0.6, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
      children: [
        /* @__PURE__ */ v.jsx(
          "img",
          {
            id: "faceFallback",
            src: "./artwork/face/closed.webp",
            alt: "Interactive portrait of Aksh Kumar",
            draggable: !1,
            width: "1024",
            height: "1024"
          }
        ),
        /* @__PURE__ */ v.jsx("canvas", { id: "faceGl", "aria-hidden": "true" }),
        /* @__PURE__ */ v.jsxs("div", { id: "faceProps", "aria-hidden": "true", children: [
          /* @__PURE__ */ v.jsxs("svg", { id: "faceFly", viewBox: "0 0 32 32", children: [
            /* @__PURE__ */ v.jsx("path", { className: "wing", d: "M15 15C12 9.500 4.500 8.500 2 13c2.500 4.500 10 4.500 13 2z" }),
            /* @__PURE__ */ v.jsx("path", { className: "wing r", d: "M17 15c3-5.500 10.500-6.500 13-2-2.500 4.500-10 4.500-13 2z" }),
            /* @__PURE__ */ v.jsx("ellipse", { cx: "16", cy: "19.500", rx: "4", ry: "6.500" }),
            /* @__PURE__ */ v.jsx("circle", { cx: "16", cy: "11.500", r: "3.300" })
          ] }),
          /* @__PURE__ */ v.jsxs("svg", { id: "faceHand", viewBox: "0 0 32 32", children: [
            /* @__PURE__ */ v.jsx(
              "path",
              {
                className: "open",
                d: "M10.500 16.500V8.200a1.800 1.800 0 0 1 3.600 0V14v-8a1.800 1.800 0 0 1 3.600 0V14 7a1.800 1.800 0 0 1 3.600 0v8-5a1.800 1.800 0 0 1 3.600 0v10.500c0 5-3.400 8.500-8.400 8.500-3.600 0-5.700-1.600-7.600-4.600l-3.500-5.600c-.6-1 .1-2.200 1.200-2.400 1-.2 1.900.2 2.600 1z"
              }
            ),
            /* @__PURE__ */ v.jsx(
              "path",
              {
                className: "grab",
                d: "M10.500 17v-3.300a1.800 1.800 0 0 1 3.600 0V14v-1.800a1.800 1.800 0 0 1 3.600 0V14v-1.300a1.800 1.800 0 0 1 3.600 0V14v-.3a1.800 1.800 0 0 1 3.600 0v6.800c0 5-3.400 8.500-8.400 8.500-3.600 0-5.700-1.600-7.600-4.600l-2.300-3.700c-.6-1 .1-2.200 1.200-2.400 1-.2 1.900.2 2.700 1z"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const Qk = [
  ["About", "#about"],
  ["Journey", "#experience"],
  ["Projects", "#projects"],
  ["AkshHQ Studio", "akshhq.html"],
  ["Contact", "#contact"]
];
function Xk({ resume: n }) {
  const [r, s] = b.useState(!1), [a, u] = b.useState(""), [d, f] = b.useState(!1), h = b.useRef(null);
  return b.useEffect(() => {
    const m = Array.from(document.querySelectorAll("main > section[id]"));
    function g() {
      f(scrollY > 24);
      const x = m.filter((R) => R.getBoundingClientRect().top <= 110).pop(), S = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      u(S ? "contact" : x?.id ?? "");
    }
    function y(x) {
      x.key === "Escape" && r && (s(!1), h.current?.focus());
    }
    return g(), window.addEventListener("scroll", g, { passive: !0 }), window.addEventListener("resize", g), window.addEventListener("keydown", y), () => {
      window.removeEventListener("scroll", g), window.removeEventListener("resize", g), window.removeEventListener("keydown", y);
    };
  }, [r]), /* @__PURE__ */ v.jsxs("header", { className: "top-nav " + (d || r ? "solid" : ""), children: [
    /* @__PURE__ */ v.jsx("a", { className: "skip-link", href: "#main", children: "Skip to content" }),
    /* @__PURE__ */ v.jsxs(hn, { as: "nav", y: -20, className: "site-nav", children: [
      /* @__PURE__ */ v.jsx("a", { href: "#hero", onClick: () => s(!1), className: "md:hidden font-black", children: "Aksh Kumar" }),
      /* @__PURE__ */ v.jsx(
        "button",
        {
          ref: h,
          type: "button",
          "aria-label": r ? "Close navigation" : "Open navigation",
          "aria-controls": "nav-links",
          "aria-expanded": r,
          className: "order-last md:hidden p-2 -mr-2",
          onClick: () => s(!r),
          children: r ? /* @__PURE__ */ v.jsx(Qo, {}) : /* @__PURE__ */ v.jsx(vk, {})
        }
      ),
      /* @__PURE__ */ v.jsx("div", { id: "nav-links", className: r ? "nav-items open" : "nav-items", children: Qk.map(([m, g]) => /* @__PURE__ */ v.jsx(
        "a",
        {
          href: g,
          onClick: () => s(!1),
          "aria-current": g === "#" + a ? "location" : void 0,
          children: m
        },
        g
      )) }),
      /* @__PURE__ */ v.jsxs(
        gc,
        {
          className: "ml-auto md:ml-0 flex items-center gap-1",
          resume: () => {
            s(!1), n();
          },
          children: [
            "Resume ",
            /* @__PURE__ */ v.jsx(Dt, { size: 18 })
          ]
        }
      )
    ] }),
    r && /* @__PURE__ */ v.jsx(
      "button",
      {
        className: "menu-scrim md:hidden",
        tabIndex: -1,
        "aria-label": "Dismiss navigation",
        onClick: () => s(!1)
      }
    )
  ] });
}
function qk({ contact: n }) {
  return /* @__PURE__ */ v.jsxs("section", { id: "hero", className: "hero relative isolate flex flex-col overflow-x-clip bg-ink", children: [
    /* @__PURE__ */ v.jsx("div", { className: "overflow-hidden", children: /* @__PURE__ */ v.jsx(hn, { delay: 0.15, y: 40, children: /* @__PURE__ */ v.jsxs("h1", { className: "hero-heading w-full whitespace-nowrap text-center text-[15.7vw] font-black uppercase leading-none tracking-tight md:text-[16vw] lg:text-[17.5vw]", children: [
      "Hi, I'm Aksh",
      /* @__PURE__ */ v.jsx("span", { className: "sr-only", children: " Kumar" })
    ] }) }) }),
    /* @__PURE__ */ v.jsx(Yk, {}),
    /* @__PURE__ */ v.jsxs("div", { className: "hero-bottom pointer-events-none relative z-20 mt-auto flex items-end justify-between gap-3 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10", children: [
      /* @__PURE__ */ v.jsxs(hn, { delay: 0.35, y: 20, className: "pointer-events-auto hero-intro", children: [
        /* @__PURE__ */ v.jsxs("p", { className: "font-light uppercase leading-snug tracking-wide", children: [
          "Full-stack web developer and founder of",
          " ",
          /* @__PURE__ */ v.jsx("a", { className: "font-medium hover:underline", href: "akshhq.html", children: "AkshHQ" })
        ] }),
        /* @__PURE__ */ v.jsxs("a", { href: "#projects", className: "text-link mt-4", children: [
          "Browse projects ",
          /* @__PURE__ */ v.jsx(Ig, { size: 16 })
        ] })
      ] }),
      /* @__PURE__ */ v.jsxs(hn, { delay: 0.5, y: 20, className: "pointer-events-auto shrink-0 text-right", children: [
        /* @__PURE__ */ v.jsx(Fg, { contact: n }),
        /* @__PURE__ */ v.jsx("div", { className: "profile-icons", children: [
          [hr[3], hk],
          [hr[4], pk],
          [hr[0], gk],
          [hr[2], xk]
        ].map(([r, s]) => {
          const { label: a, href: u, value: d } = r;
          return /* @__PURE__ */ v.jsx(
            "a",
            {
              href: u,
              title: d,
              "aria-label": a + " " + d,
              target: u.startsWith("http") ? "_blank" : void 0,
              rel: "noreferrer",
              children: /* @__PURE__ */ v.jsx(s, { size: 18, strokeWidth: 1.6 })
            },
            a
          );
        }) })
      ] })
    ] })
  ] });
}
const Jk = [
  ["moon", 0.1, -80, "top-[4%] left-[4%] w-[210px]"],
  ["sculpture", 0.25, -80, "bottom-[8%] left-[8%] w-[180px]"],
  ["lego", 0.15, 80, "top-[4%] right-[4%] w-[210px]"],
  ["group", 0.3, 80, "bottom-[8%] right-[8%] w-[220px]"]
];
function Zk({ contact: n }) {
  return /* @__PURE__ */ v.jsxs(
    "section",
    {
      id: "about",
      className: "relative flex flex-col items-center justify-center gap-12 px-5 py-28 text-center md:gap-16",
      children: [
        Jk.map(([r, s, a, u]) => /* @__PURE__ */ v.jsx(
          hn,
          {
            className: "ornament pointer-events-none absolute " + u,
            delay: s,
            x: a,
            y: 0,
            duration: 0.9,
            children: /* @__PURE__ */ v.jsx("img", { src: "./artwork/" + r + ".png", alt: "", loading: "lazy" })
          },
          r
        )),
        /* @__PURE__ */ v.jsx(hn, { as: "h2", y: 40, className: "hero-heading title", children: "About me" }),
        /* @__PURE__ */ v.jsxs("div", { className: "relative flex flex-col items-center gap-5", children: [
          /* @__PURE__ */ v.jsx(Pk, { text: ru[0] }),
          /* @__PURE__ */ v.jsx("p", { className: "max-w-[570px] font-light leading-relaxed text-ice/80 md:text-lg", children: ru[1] }),
          /* @__PURE__ */ v.jsx("p", { className: "max-w-[570px] font-light leading-relaxed text-ice/80 md:text-lg", children: ru[2] })
        ] }),
        /* @__PURE__ */ v.jsx(Fg, { contact: n })
      ]
    }
  );
}
function e2() {
  const [n, r] = b.useState(null), [s, a] = b.useState(null), u = () => r("contact"), d = () => r("resume"), f = () => r(null);
  return b.useEffect(() => {
    location.hash && document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []), /* @__PURE__ */ v.jsxs(Lw, { reducedMotion: "user", children: [
    /* @__PURE__ */ v.jsx(Xk, { resume: d }),
    /* @__PURE__ */ v.jsxs("main", { id: "main", className: "overflow-x-clip bg-ink text-ice", children: [
      /* @__PURE__ */ v.jsx(qk, { contact: u }),
      /* @__PURE__ */ v.jsx(_k, {}),
      /* @__PURE__ */ v.jsx(Zk, { contact: u }),
      /* @__PURE__ */ v.jsx(Fk, { skill: s, select: a, resume: d }),
      /* @__PURE__ */ v.jsx(Ok, {}),
      /* @__PURE__ */ v.jsx(Wk, { skill: s, clear: () => a(null) }),
      /* @__PURE__ */ v.jsx(Dk, { resume: d })
    ] }),
    /* @__PURE__ */ v.jsx(Nk, {}),
    n === "contact" && /* @__PURE__ */ v.jsx(jk, { close: f, resume: d }),
    n === "resume" && /* @__PURE__ */ v.jsx(Lk, { close: f })
  ] });
}
b0.createRoot(document.getElementById("root")).render(/* @__PURE__ */ v.jsx(e2, {}));
