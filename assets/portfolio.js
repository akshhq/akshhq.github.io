var Vl = { exports: {} }, Ui = {}, _l = { exports: {} }, ve = {};
var th;
function V0() {
  if (th) return ve;
  th = 1;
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
  function D(T, L, fe) {
    this.props = T, this.context = L, this.refs = j, this.updater = fe || R;
  }
  D.prototype.isReactComponent = {}, D.prototype.setState = function(T, L) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, L, "setState");
  }, D.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function F() {
  }
  F.prototype = D.prototype;
  function z(T, L, fe) {
    this.props = T, this.context = L, this.refs = j, this.updater = fe || R;
  }
  var O = z.prototype = new F();
  O.constructor = z, A(O, D.prototype), O.isPureReactComponent = !0;
  var U = Array.isArray, q = Object.prototype.hasOwnProperty, pe = { current: null }, ee = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Q(T, L, fe) {
    var me, ye = {}, ge = null, we = null;
    if (L != null) for (me in L.ref !== void 0 && (we = L.ref), L.key !== void 0 && (ge = "" + L.key), L) q.call(L, me) && !ee.hasOwnProperty(me) && (ye[me] = L[me]);
    var Se = arguments.length - 2;
    if (Se === 1) ye.children = fe;
    else if (1 < Se) {
      for (var De = Array(Se), K = 0; K < Se; K++) De[K] = arguments[K + 2];
      ye.children = De;
    }
    if (T && T.defaultProps) for (me in Se = T.defaultProps, Se) ye[me] === void 0 && (ye[me] = Se[me]);
    return { $$typeof: n, type: T, key: ge, ref: we, props: ye, _owner: pe.current };
  }
  function ke(T, L) {
    return { $$typeof: n, type: T.type, key: L, ref: T.ref, props: T.props, _owner: T._owner };
  }
  function re(T) {
    return typeof T == "object" && T !== null && T.$$typeof === n;
  }
  function xe(T) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(fe) {
      return L[fe];
    });
  }
  var ce = /\/+/g;
  function Ee(T, L) {
    return typeof T == "object" && T !== null && T.key != null ? xe("" + T.key) : L.toString(36);
  }
  function Me(T, L, fe, me, ye) {
    var ge = typeof T;
    (ge === "undefined" || ge === "boolean") && (T = null);
    var we = !1;
    if (T === null) we = !0;
    else switch (ge) {
      case "string":
      case "number":
        we = !0;
        break;
      case "object":
        switch (T.$$typeof) {
          case n:
          case r:
            we = !0;
        }
    }
    if (we) return we = T, ye = ye(we), T = me === "" ? "." + Ee(we, 0) : me, U(ye) ? (fe = "", T != null && (fe = T.replace(ce, "$&/") + "/"), Me(ye, L, fe, "", function(K) {
      return K;
    })) : ye != null && (re(ye) && (ye = ke(ye, fe + (!ye.key || we && we.key === ye.key ? "" : ("" + ye.key).replace(ce, "$&/") + "/") + T)), L.push(ye)), 1;
    if (we = 0, me = me === "" ? "." : me + ":", U(T)) for (var Se = 0; Se < T.length; Se++) {
      ge = T[Se];
      var De = me + Ee(ge, Se);
      we += Me(ge, L, fe, De, ye);
    }
    else if (De = S(T), typeof De == "function") for (T = De.call(T), Se = 0; !(ge = T.next()).done; ) ge = ge.value, De = me + Ee(ge, Se++), we += Me(ge, L, fe, De, ye);
    else if (ge === "object") throw L = String(T), Error("Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead.");
    return we;
  }
  function _e(T, L, fe) {
    if (T == null) return T;
    var me = [], ye = 0;
    return Me(T, me, "", "", function(ge) {
      return L.call(fe, ge, ye++);
    }), me;
  }
  function Ce(T) {
    if (T._status === -1) {
      var L = T._result;
      L = L(), L.then(function(fe) {
        (T._status === 0 || T._status === -1) && (T._status = 1, T._result = fe);
      }, function(fe) {
        (T._status === 0 || T._status === -1) && (T._status = 2, T._result = fe);
      }), T._status === -1 && (T._status = 0, T._result = L);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var Le = { current: null }, N = { transition: null }, G = { ReactCurrentDispatcher: Le, ReactCurrentBatchConfig: N, ReactCurrentOwner: pe };
  function H() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ve.Children = { map: _e, forEach: function(T, L, fe) {
    _e(T, function() {
      L.apply(this, arguments);
    }, fe);
  }, count: function(T) {
    var L = 0;
    return _e(T, function() {
      L++;
    }), L;
  }, toArray: function(T) {
    return _e(T, function(L) {
      return L;
    }) || [];
  }, only: function(T) {
    if (!re(T)) throw Error("React.Children.only expected to receive a single React element child.");
    return T;
  } }, ve.Component = D, ve.Fragment = s, ve.Profiler = u, ve.PureComponent = z, ve.StrictMode = a, ve.Suspense = m, ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = G, ve.act = H, ve.cloneElement = function(T, L, fe) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var me = A({}, T.props), ye = T.key, ge = T.ref, we = T._owner;
    if (L != null) {
      if (L.ref !== void 0 && (ge = L.ref, we = pe.current), L.key !== void 0 && (ye = "" + L.key), T.type && T.type.defaultProps) var Se = T.type.defaultProps;
      for (De in L) q.call(L, De) && !ee.hasOwnProperty(De) && (me[De] = L[De] === void 0 && Se !== void 0 ? Se[De] : L[De]);
    }
    var De = arguments.length - 2;
    if (De === 1) me.children = fe;
    else if (1 < De) {
      Se = Array(De);
      for (var K = 0; K < De; K++) Se[K] = arguments[K + 2];
      me.children = Se;
    }
    return { $$typeof: n, type: T.type, key: ye, ref: ge, props: me, _owner: we };
  }, ve.createContext = function(T) {
    return T = { $$typeof: f, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: d, _context: T }, T.Consumer = T;
  }, ve.createElement = Q, ve.createFactory = function(T) {
    var L = Q.bind(null, T);
    return L.type = T, L;
  }, ve.createRef = function() {
    return { current: null };
  }, ve.forwardRef = function(T) {
    return { $$typeof: h, render: T };
  }, ve.isValidElement = re, ve.lazy = function(T) {
    return { $$typeof: y, _payload: { _status: -1, _result: T }, _init: Ce };
  }, ve.memo = function(T, L) {
    return { $$typeof: g, type: T, compare: L === void 0 ? null : L };
  }, ve.startTransition = function(T) {
    var L = N.transition;
    N.transition = {};
    try {
      T();
    } finally {
      N.transition = L;
    }
  }, ve.unstable_act = H, ve.useCallback = function(T, L) {
    return Le.current.useCallback(T, L);
  }, ve.useContext = function(T) {
    return Le.current.useContext(T);
  }, ve.useDebugValue = function() {
  }, ve.useDeferredValue = function(T) {
    return Le.current.useDeferredValue(T);
  }, ve.useEffect = function(T, L) {
    return Le.current.useEffect(T, L);
  }, ve.useId = function() {
    return Le.current.useId();
  }, ve.useImperativeHandle = function(T, L, fe) {
    return Le.current.useImperativeHandle(T, L, fe);
  }, ve.useInsertionEffect = function(T, L) {
    return Le.current.useInsertionEffect(T, L);
  }, ve.useLayoutEffect = function(T, L) {
    return Le.current.useLayoutEffect(T, L);
  }, ve.useMemo = function(T, L) {
    return Le.current.useMemo(T, L);
  }, ve.useReducer = function(T, L, fe) {
    return Le.current.useReducer(T, L, fe);
  }, ve.useRef = function(T) {
    return Le.current.useRef(T);
  }, ve.useState = function(T) {
    return Le.current.useState(T);
  }, ve.useSyncExternalStore = function(T, L, fe) {
    return Le.current.useSyncExternalStore(T, L, fe);
  }, ve.useTransition = function() {
    return Le.current.useTransition();
  }, ve.version = "18.3.1", ve;
}
var nh;
function Nu() {
  return nh || (nh = 1, _l.exports = V0()), _l.exports;
}
var rh;
function _0() {
  if (rh) return Ui;
  rh = 1;
  var n = Nu(), r = /* @__PURE__ */ Symbol.for("react.element"), s = /* @__PURE__ */ Symbol.for("react.fragment"), a = Object.prototype.hasOwnProperty, u = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(h, m, g) {
    var y, x = {}, S = null, R = null;
    g !== void 0 && (S = "" + g), m.key !== void 0 && (S = "" + m.key), m.ref !== void 0 && (R = m.ref);
    for (y in m) a.call(m, y) && !d.hasOwnProperty(y) && (x[y] = m[y]);
    if (h && h.defaultProps) for (y in m = h.defaultProps, m) x[y] === void 0 && (x[y] = m[y]);
    return { $$typeof: r, type: h, key: S, ref: R, props: x, _owner: u.current };
  }
  return Ui.Fragment = s, Ui.jsx = f, Ui.jsxs = f, Ui;
}
var ih;
function I0() {
  return ih || (ih = 1, Vl.exports = _0()), Vl.exports;
}
var v = I0(), W = Nu(), ho = {}, Il = { exports: {} }, Tt = {}, Fl = { exports: {} }, zl = {};
var sh;
function F0() {
  return sh || (sh = 1, (function(n) {
    function r(N, G) {
      var H = N.length;
      N.push(G);
      e: for (; 0 < H; ) {
        var T = H - 1 >>> 1, L = N[T];
        if (0 < u(L, G)) N[T] = G, N[H] = L, H = T;
        else break e;
      }
    }
    function s(N) {
      return N.length === 0 ? null : N[0];
    }
    function a(N) {
      if (N.length === 0) return null;
      var G = N[0], H = N.pop();
      if (H !== G) {
        N[0] = H;
        e: for (var T = 0, L = N.length, fe = L >>> 1; T < fe; ) {
          var me = 2 * (T + 1) - 1, ye = N[me], ge = me + 1, we = N[ge];
          if (0 > u(ye, H)) ge < L && 0 > u(we, ye) ? (N[T] = we, N[ge] = H, T = ge) : (N[T] = ye, N[me] = H, T = me);
          else if (ge < L && 0 > u(we, H)) N[T] = we, N[ge] = H, T = ge;
          else break e;
        }
      }
      return G;
    }
    function u(N, G) {
      var H = N.sortIndex - G.sortIndex;
      return H !== 0 ? H : N.id - G.id;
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
    var m = [], g = [], y = 1, x = null, S = 3, R = !1, A = !1, j = !1, D = typeof setTimeout == "function" ? setTimeout : null, F = typeof clearTimeout == "function" ? clearTimeout : null, z = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function O(N) {
      for (var G = s(g); G !== null; ) {
        if (G.callback === null) a(g);
        else if (G.startTime <= N) a(g), G.sortIndex = G.expirationTime, r(m, G);
        else break;
        G = s(g);
      }
    }
    function U(N) {
      if (j = !1, O(N), !A) if (s(m) !== null) A = !0, Ce(q);
      else {
        var G = s(g);
        G !== null && Le(U, G.startTime - N);
      }
    }
    function q(N, G) {
      A = !1, j && (j = !1, F(Q), Q = -1), R = !0;
      var H = S;
      try {
        for (O(G), x = s(m); x !== null && (!(x.expirationTime > G) || N && !xe()); ) {
          var T = x.callback;
          if (typeof T == "function") {
            x.callback = null, S = x.priorityLevel;
            var L = T(x.expirationTime <= G);
            G = n.unstable_now(), typeof L == "function" ? x.callback = L : x === s(m) && a(m), O(G);
          } else a(m);
          x = s(m);
        }
        if (x !== null) var fe = !0;
        else {
          var me = s(g);
          me !== null && Le(U, me.startTime - G), fe = !1;
        }
        return fe;
      } finally {
        x = null, S = H, R = !1;
      }
    }
    var pe = !1, ee = null, Q = -1, ke = 5, re = -1;
    function xe() {
      return !(n.unstable_now() - re < ke);
    }
    function ce() {
      if (ee !== null) {
        var N = n.unstable_now();
        re = N;
        var G = !0;
        try {
          G = ee(!0, N);
        } finally {
          G ? Ee() : (pe = !1, ee = null);
        }
      } else pe = !1;
    }
    var Ee;
    if (typeof z == "function") Ee = function() {
      z(ce);
    };
    else if (typeof MessageChannel < "u") {
      var Me = new MessageChannel(), _e = Me.port2;
      Me.port1.onmessage = ce, Ee = function() {
        _e.postMessage(null);
      };
    } else Ee = function() {
      D(ce, 0);
    };
    function Ce(N) {
      ee = N, pe || (pe = !0, Ee());
    }
    function Le(N, G) {
      Q = D(function() {
        N(n.unstable_now());
      }, G);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(N) {
      N.callback = null;
    }, n.unstable_continueExecution = function() {
      A || R || (A = !0, Ce(q));
    }, n.unstable_forceFrameRate = function(N) {
      0 > N || 125 < N ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ke = 0 < N ? Math.floor(1e3 / N) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, n.unstable_getFirstCallbackNode = function() {
      return s(m);
    }, n.unstable_next = function(N) {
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
        return N();
      } finally {
        S = H;
      }
    }, n.unstable_pauseExecution = function() {
    }, n.unstable_requestPaint = function() {
    }, n.unstable_runWithPriority = function(N, G) {
      switch (N) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          N = 3;
      }
      var H = S;
      S = N;
      try {
        return G();
      } finally {
        S = H;
      }
    }, n.unstable_scheduleCallback = function(N, G, H) {
      var T = n.unstable_now();
      switch (typeof H == "object" && H !== null ? (H = H.delay, H = typeof H == "number" && 0 < H ? T + H : T) : H = T, N) {
        case 1:
          var L = -1;
          break;
        case 2:
          L = 250;
          break;
        case 5:
          L = 1073741823;
          break;
        case 4:
          L = 1e4;
          break;
        default:
          L = 5e3;
      }
      return L = H + L, N = { id: y++, callback: G, priorityLevel: N, startTime: H, expirationTime: L, sortIndex: -1 }, H > T ? (N.sortIndex = H, r(g, N), s(m) === null && N === s(g) && (j ? (F(Q), Q = -1) : j = !0, Le(U, H - T))) : (N.sortIndex = L, r(m, N), A || R || (A = !0, Ce(q))), N;
    }, n.unstable_shouldYield = xe, n.unstable_wrapCallback = function(N) {
      var G = S;
      return function() {
        var H = S;
        S = G;
        try {
          return N.apply(this, arguments);
        } finally {
          S = H;
        }
      };
    };
  })(zl)), zl;
}
var oh;
function z0() {
  return oh || (oh = 1, Fl.exports = F0()), Fl.exports;
}
var ah;
function O0() {
  if (ah) return Tt;
  ah = 1;
  var n = Nu(), r = z0();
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
  var D = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    D[e] = new j(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    D[t] = new j(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    D[e] = new j(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    D[e] = new j(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    D[e] = new j(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    D[e] = new j(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    D[e] = new j(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    D[e] = new j(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    D[e] = new j(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var F = /[\-:]([a-z])/g;
  function z(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      F,
      z
    );
    D[t] = new j(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(F, z);
    D[t] = new j(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(F, z);
    D[t] = new j(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    D[e] = new j(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), D.xlinkHref = new j("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    D[e] = new j(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function O(e, t, i, o) {
    var l = D.hasOwnProperty(t) ? D[t] : null;
    (l !== null ? l.type !== 0 : o || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (A(t, i, l, o) && (i = null), o || l === null ? S(t) && (i === null ? e.removeAttribute(t) : e.setAttribute(t, "" + i)) : l.mustUseProperty ? e[l.propertyName] = i === null ? l.type === 3 ? !1 : "" : i : (t = l.attributeName, o = l.attributeNamespace, i === null ? e.removeAttribute(t) : (l = l.type, i = l === 3 || l === 4 && i === !0 ? "" : "" + i, o ? e.setAttributeNS(o, t, i) : e.setAttribute(t, i))));
  }
  var U = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, q = /* @__PURE__ */ Symbol.for("react.element"), pe = /* @__PURE__ */ Symbol.for("react.portal"), ee = /* @__PURE__ */ Symbol.for("react.fragment"), Q = /* @__PURE__ */ Symbol.for("react.strict_mode"), ke = /* @__PURE__ */ Symbol.for("react.profiler"), re = /* @__PURE__ */ Symbol.for("react.provider"), xe = /* @__PURE__ */ Symbol.for("react.context"), ce = /* @__PURE__ */ Symbol.for("react.forward_ref"), Ee = /* @__PURE__ */ Symbol.for("react.suspense"), Me = /* @__PURE__ */ Symbol.for("react.suspense_list"), _e = /* @__PURE__ */ Symbol.for("react.memo"), Ce = /* @__PURE__ */ Symbol.for("react.lazy"), Le = /* @__PURE__ */ Symbol.for("react.offscreen"), N = Symbol.iterator;
  function G(e) {
    return e === null || typeof e != "object" ? null : (e = N && e[N] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var H = Object.assign, T;
  function L(e) {
    if (T === void 0) try {
      throw Error();
    } catch (i) {
      var t = i.stack.trim().match(/\n( *(at )?)/);
      T = t && t[1] || "";
    }
    return `
` + T + e;
  }
  var fe = !1;
  function me(e, t) {
    if (!e || fe) return "";
    fe = !0;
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
      fe = !1, Error.prepareStackTrace = i;
    }
    return (e = e ? e.displayName || e.name : "") ? L(e) : "";
  }
  function ye(e) {
    switch (e.tag) {
      case 5:
        return L(e.type);
      case 16:
        return L("Lazy");
      case 13:
        return L("Suspense");
      case 19:
        return L("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = me(e.type, !1), e;
      case 11:
        return e = me(e.type.render, !1), e;
      case 1:
        return e = me(e.type, !0), e;
      default:
        return "";
    }
  }
  function ge(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ee:
        return "Fragment";
      case pe:
        return "Portal";
      case ke:
        return "Profiler";
      case Q:
        return "StrictMode";
      case Ee:
        return "Suspense";
      case Me:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case xe:
        return (e.displayName || "Context") + ".Consumer";
      case re:
        return (e._context.displayName || "Context") + ".Provider";
      case ce:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case _e:
        return t = e.displayName || null, t !== null ? t : ge(e.type) || "Memo";
      case Ce:
        t = e._payload, e = e._init;
        try {
          return ge(e(t));
        } catch {
        }
    }
    return null;
  }
  function we(e) {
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
        return ge(t);
      case 8:
        return t === Q ? "StrictMode" : "Mode";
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
  function Se(e) {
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
  function De(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function K(e) {
    var t = De(e) ? "checked" : "value", i = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), o = "" + e[t];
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
  function ue(e) {
    e._valueTracker || (e._valueTracker = K(e));
  }
  function le(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var i = t.getValue(), o = "";
    return e && (o = De(e) ? e.checked ? "true" : "false" : e.value), e = o, e !== i ? (t.setValue(e), !0) : !1;
  }
  function ie(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function b(e, t) {
    var i = t.checked;
    return H({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: i ?? e._wrapperState.initialChecked });
  }
  function se(e, t) {
    var i = t.defaultValue == null ? "" : t.defaultValue, o = t.checked != null ? t.checked : t.defaultChecked;
    i = Se(t.value != null ? t.value : i), e._wrapperState = { initialChecked: o, initialValue: i, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Oe(e, t) {
    t = t.checked, t != null && O(e, "checked", t, !1);
  }
  function Fe(e, t) {
    Oe(e, t);
    var i = Se(t.value), o = t.type;
    if (i != null) o === "number" ? (i === 0 && e.value === "" || e.value != i) && (e.value = "" + i) : e.value !== "" + i && (e.value = "" + i);
    else if (o === "submit" || o === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? en(e, t.type, i) : t.hasOwnProperty("defaultValue") && en(e, t.type, Se(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function et(e, t, i) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var o = t.type;
      if (!(o !== "submit" && o !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, i || t === e.value || (e.value = t), e.defaultValue = t;
    }
    i = e.name, i !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, i !== "" && (e.name = i);
  }
  function en(e, t, i) {
    (t !== "number" || ie(e.ownerDocument) !== e) && (i == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + i && (e.defaultValue = "" + i));
  }
  var hn = Array.isArray;
  function tn(e, t, i, o) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < i.length; l++) t["$" + i[l]] = !0;
      for (i = 0; i < e.length; i++) l = t.hasOwnProperty("$" + e[i].value), e[i].selected !== l && (e[i].selected = l), l && o && (e[i].defaultSelected = !0);
    } else {
      for (i = "" + Se(i), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === i) {
          e[l].selected = !0, o && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Yn(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return H({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function En(e, t) {
    var i = t.value;
    if (i == null) {
      if (i = t.children, t = t.defaultValue, i != null) {
        if (t != null) throw Error(s(92));
        if (hn(i)) {
          if (1 < i.length) throw Error(s(93));
          i = i[0];
        }
        t = i;
      }
      t == null && (t = ""), i = t;
    }
    e._wrapperState = { initialValue: Se(i) };
  }
  function ti(e, t) {
    var i = Se(t.value), o = Se(t.defaultValue);
    i != null && (i = "" + i, i !== e.value && (e.value = i), t.defaultValue == null && e.defaultValue !== i && (e.defaultValue = i)), o != null && (e.defaultValue = "" + o);
  }
  function ni(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function ri(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function ii(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? ri(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var $, de = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, i, o, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, i, o, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for ($ = $ || document.createElement("div"), $.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = $.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Ne(e, t) {
    if (t) {
      var i = e.firstChild;
      if (i && i === e.lastChild && i.nodeType === 3) {
        i.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Re = {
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
  }, tt = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Re).forEach(function(e) {
    tt.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Re[t] = Re[e];
    });
  });
  function Dt(e, t, i) {
    return t == null || typeof t == "boolean" || t === "" ? "" : i || typeof t != "number" || t === 0 || Re.hasOwnProperty(e) && Re[e] ? ("" + t).trim() : t + "px";
  }
  function Ut(e, t) {
    e = e.style;
    for (var i in t) if (t.hasOwnProperty(i)) {
      var o = i.indexOf("--") === 0, l = Dt(i, t[i], o);
      i === "float" && (i = "cssFloat"), o ? e.setProperty(i, l) : e[i] = l;
    }
  }
  var nn = H({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function yr(e, t) {
    if (t) {
      if (nn[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(s(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(s(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(s(62));
    }
  }
  function Go(e, t) {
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
  var Yo = null;
  function Qo(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Xo = null, vr = null, xr = null;
  function yc(e) {
    if (e = Ci(e)) {
      if (typeof Xo != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = As(t), Xo(e.stateNode, e.type, t));
    }
  }
  function vc(e) {
    vr ? xr ? xr.push(e) : xr = [e] : vr = e;
  }
  function xc() {
    if (vr) {
      var e = vr, t = xr;
      if (xr = vr = null, yc(e), t) for (e = 0; e < t.length; e++) yc(t[e]);
    }
  }
  function wc(e, t) {
    return e(t);
  }
  function Sc() {
  }
  var qo = !1;
  function kc(e, t, i) {
    if (qo) return e(t, i);
    qo = !0;
    try {
      return wc(e, t, i);
    } finally {
      qo = !1, (vr !== null || xr !== null) && (Sc(), xc());
    }
  }
  function si(e, t) {
    var i = e.stateNode;
    if (i === null) return null;
    var o = As(i);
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
  var Jo = !1;
  if (h) try {
    var oi = {};
    Object.defineProperty(oi, "passive", { get: function() {
      Jo = !0;
    } }), window.addEventListener("test", oi, oi), window.removeEventListener("test", oi, oi);
  } catch {
    Jo = !1;
  }
  function Bg(e, t, i, o, l, c, p, w, k) {
    var M = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(i, M);
    } catch (_) {
      this.onError(_);
    }
  }
  var ai = !1, ss = null, os = !1, Zo = null, Ug = { onError: function(e) {
    ai = !0, ss = e;
  } };
  function Wg(e, t, i, o, l, c, p, w, k) {
    ai = !1, ss = null, Bg.apply(Ug, arguments);
  }
  function Hg(e, t, i, o, l, c, p, w, k) {
    if (Wg.apply(this, arguments), ai) {
      if (ai) {
        var M = ss;
        ai = !1, ss = null;
      } else throw Error(s(198));
      os || (os = !0, Zo = M);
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
  function Pc(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Tc(e) {
    if (Qn(e) !== e) throw Error(s(188));
  }
  function bg(e) {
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
          if (c === i) return Tc(l), e;
          if (c === o) return Tc(l), t;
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
  function Ec(e) {
    return e = bg(e), e !== null ? Cc(e) : null;
  }
  function Cc(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Cc(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Ac = r.unstable_scheduleCallback, Mc = r.unstable_cancelCallback, $g = r.unstable_shouldYield, Kg = r.unstable_requestPaint, Ge = r.unstable_now, Gg = r.unstable_getCurrentPriorityLevel, ea = r.unstable_ImmediatePriority, Rc = r.unstable_UserBlockingPriority, as = r.unstable_NormalPriority, Yg = r.unstable_LowPriority, jc = r.unstable_IdlePriority, ls = null, rn = null;
  function Qg(e) {
    if (rn && typeof rn.onCommitFiberRoot == "function") try {
      rn.onCommitFiberRoot(ls, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Wt = Math.clz32 ? Math.clz32 : Jg, Xg = Math.log, qg = Math.LN2;
  function Jg(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Xg(e) / qg | 0) | 0;
  }
  var us = 64, cs = 4194304;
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
  function fs(e, t) {
    var i = e.pendingLanes;
    if (i === 0) return 0;
    var o = 0, l = e.suspendedLanes, c = e.pingedLanes, p = i & 268435455;
    if (p !== 0) {
      var w = p & ~l;
      w !== 0 ? o = li(w) : (c &= p, c !== 0 && (o = li(c)));
    } else p = i & ~l, p !== 0 ? o = li(p) : c !== 0 && (o = li(c));
    if (o === 0) return 0;
    if (t !== 0 && t !== o && (t & l) === 0 && (l = o & -o, c = t & -t, l >= c || l === 16 && (c & 4194240) !== 0)) return t;
    if ((o & 4) !== 0 && (o |= i & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= o; 0 < t; ) i = 31 - Wt(t), l = 1 << i, o |= e[i], t &= ~l;
    return o;
  }
  function Zg(e, t) {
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
  function ey(e, t) {
    for (var i = e.suspendedLanes, o = e.pingedLanes, l = e.expirationTimes, c = e.pendingLanes; 0 < c; ) {
      var p = 31 - Wt(c), w = 1 << p, k = l[p];
      k === -1 ? ((w & i) === 0 || (w & o) !== 0) && (l[p] = Zg(w, t)) : k <= t && (e.expiredLanes |= w), c &= ~w;
    }
  }
  function ta(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Lc() {
    var e = us;
    return us <<= 1, (us & 4194240) === 0 && (us = 64), e;
  }
  function na(e) {
    for (var t = [], i = 0; 31 > i; i++) t.push(e);
    return t;
  }
  function ui(e, t, i) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Wt(t), e[t] = i;
  }
  function ty(e, t) {
    var i = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var o = e.eventTimes;
    for (e = e.expirationTimes; 0 < i; ) {
      var l = 31 - Wt(i), c = 1 << l;
      t[l] = 0, o[l] = -1, e[l] = -1, i &= ~c;
    }
  }
  function ra(e, t) {
    var i = e.entangledLanes |= t;
    for (e = e.entanglements; i; ) {
      var o = 31 - Wt(i), l = 1 << o;
      l & t | e[o] & t && (e[o] |= t), i &= ~l;
    }
  }
  var Ve = 0;
  function Dc(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Nc, ia, Vc, _c, Ic, sa = !1, ds = [], Cn = null, An = null, Mn = null, ci = /* @__PURE__ */ new Map(), fi = /* @__PURE__ */ new Map(), Rn = [], ny = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Fc(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Cn = null;
        break;
      case "dragenter":
      case "dragleave":
        An = null;
        break;
      case "mouseover":
      case "mouseout":
        Mn = null;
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
    return e === null || e.nativeEvent !== c ? (e = { blockedOn: t, domEventName: i, eventSystemFlags: o, nativeEvent: c, targetContainers: [l] }, t !== null && (t = Ci(t), t !== null && ia(t)), e) : (e.eventSystemFlags |= o, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function ry(e, t, i, o, l) {
    switch (t) {
      case "focusin":
        return Cn = di(Cn, e, t, i, o, l), !0;
      case "dragenter":
        return An = di(An, e, t, i, o, l), !0;
      case "mouseover":
        return Mn = di(Mn, e, t, i, o, l), !0;
      case "pointerover":
        var c = l.pointerId;
        return ci.set(c, di(ci.get(c) || null, e, t, i, o, l)), !0;
      case "gotpointercapture":
        return c = l.pointerId, fi.set(c, di(fi.get(c) || null, e, t, i, o, l)), !0;
    }
    return !1;
  }
  function zc(e) {
    var t = Xn(e.target);
    if (t !== null) {
      var i = Qn(t);
      if (i !== null) {
        if (t = i.tag, t === 13) {
          if (t = Pc(i), t !== null) {
            e.blockedOn = t, Ic(e.priority, function() {
              Vc(i);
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
  function hs(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var i = aa(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (i === null) {
        i = e.nativeEvent;
        var o = new i.constructor(i.type, i);
        Yo = o, i.target.dispatchEvent(o), Yo = null;
      } else return t = Ci(i), t !== null && ia(t), e.blockedOn = i, !1;
      t.shift();
    }
    return !0;
  }
  function Oc(e, t, i) {
    hs(e) && i.delete(t);
  }
  function iy() {
    sa = !1, Cn !== null && hs(Cn) && (Cn = null), An !== null && hs(An) && (An = null), Mn !== null && hs(Mn) && (Mn = null), ci.forEach(Oc), fi.forEach(Oc);
  }
  function hi(e, t) {
    e.blockedOn === t && (e.blockedOn = null, sa || (sa = !0, r.unstable_scheduleCallback(r.unstable_NormalPriority, iy)));
  }
  function pi(e) {
    function t(l) {
      return hi(l, e);
    }
    if (0 < ds.length) {
      hi(ds[0], e);
      for (var i = 1; i < ds.length; i++) {
        var o = ds[i];
        o.blockedOn === e && (o.blockedOn = null);
      }
    }
    for (Cn !== null && hi(Cn, e), An !== null && hi(An, e), Mn !== null && hi(Mn, e), ci.forEach(t), fi.forEach(t), i = 0; i < Rn.length; i++) o = Rn[i], o.blockedOn === e && (o.blockedOn = null);
    for (; 0 < Rn.length && (i = Rn[0], i.blockedOn === null); ) zc(i), i.blockedOn === null && Rn.shift();
  }
  var wr = U.ReactCurrentBatchConfig, ps = !0;
  function sy(e, t, i, o) {
    var l = Ve, c = wr.transition;
    wr.transition = null;
    try {
      Ve = 1, oa(e, t, i, o);
    } finally {
      Ve = l, wr.transition = c;
    }
  }
  function oy(e, t, i, o) {
    var l = Ve, c = wr.transition;
    wr.transition = null;
    try {
      Ve = 4, oa(e, t, i, o);
    } finally {
      Ve = l, wr.transition = c;
    }
  }
  function oa(e, t, i, o) {
    if (ps) {
      var l = aa(e, t, i, o);
      if (l === null) Ta(e, t, o, ms, i), Fc(e, o);
      else if (ry(l, e, t, i, o)) o.stopPropagation();
      else if (Fc(e, o), t & 4 && -1 < ny.indexOf(e)) {
        for (; l !== null; ) {
          var c = Ci(l);
          if (c !== null && Nc(c), c = aa(e, t, i, o), c === null && Ta(e, t, o, ms, i), c === l) break;
          l = c;
        }
        l !== null && o.stopPropagation();
      } else Ta(e, t, o, null, i);
    }
  }
  var ms = null;
  function aa(e, t, i, o) {
    if (ms = null, e = Qo(o), e = Xn(e), e !== null) if (t = Qn(e), t === null) e = null;
    else if (i = t.tag, i === 13) {
      if (e = Pc(t), e !== null) return e;
      e = null;
    } else if (i === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return ms = e, null;
  }
  function Bc(e) {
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
        switch (Gg()) {
          case ea:
            return 1;
          case Rc:
            return 4;
          case as:
          case Yg:
            return 16;
          case jc:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var jn = null, la = null, gs = null;
  function Uc() {
    if (gs) return gs;
    var e, t = la, i = t.length, o, l = "value" in jn ? jn.value : jn.textContent, c = l.length;
    for (e = 0; e < i && t[e] === l[e]; e++) ;
    var p = i - e;
    for (o = 1; o <= p && t[i - o] === l[c - o]; o++) ;
    return gs = l.slice(e, 1 < o ? 1 - o : void 0);
  }
  function ys(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function vs() {
    return !0;
  }
  function Wc() {
    return !1;
  }
  function Ct(e) {
    function t(i, o, l, c, p) {
      this._reactName = i, this._targetInst = l, this.type = o, this.nativeEvent = c, this.target = p, this.currentTarget = null;
      for (var w in e) e.hasOwnProperty(w) && (i = e[w], this[w] = i ? i(c) : c[w]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? vs : Wc, this.isPropagationStopped = Wc, this;
    }
    return H(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var i = this.nativeEvent;
      i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = vs);
    }, stopPropagation: function() {
      var i = this.nativeEvent;
      i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = vs);
    }, persist: function() {
    }, isPersistent: vs }), t;
  }
  var Sr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, ua = Ct(Sr), mi = H({}, Sr, { view: 0, detail: 0 }), ay = Ct(mi), ca, fa, gi, xs = H({}, mi, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ha, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== gi && (gi && e.type === "mousemove" ? (ca = e.screenX - gi.screenX, fa = e.screenY - gi.screenY) : fa = ca = 0, gi = e), ca);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : fa;
  } }), Hc = Ct(xs), ly = H({}, xs, { dataTransfer: 0 }), uy = Ct(ly), cy = H({}, mi, { relatedTarget: 0 }), da = Ct(cy), fy = H({}, Sr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), dy = Ct(fy), hy = H({}, Sr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), py = Ct(hy), my = H({}, Sr, { data: 0 }), bc = Ct(my), gy = {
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
  }, yy = {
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
  }, vy = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function xy(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = vy[e]) ? !!t[e] : !1;
  }
  function ha() {
    return xy;
  }
  var wy = H({}, mi, { key: function(e) {
    if (e.key) {
      var t = gy[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = ys(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? yy[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ha, charCode: function(e) {
    return e.type === "keypress" ? ys(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? ys(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Sy = Ct(wy), ky = H({}, xs, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), $c = Ct(ky), Py = H({}, mi, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ha }), Ty = Ct(Py), Ey = H({}, Sr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Cy = Ct(Ey), Ay = H({}, xs, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), My = Ct(Ay), Ry = [9, 13, 27, 32], pa = h && "CompositionEvent" in window, yi = null;
  h && "documentMode" in document && (yi = document.documentMode);
  var jy = h && "TextEvent" in window && !yi, Kc = h && (!pa || yi && 8 < yi && 11 >= yi), Gc = " ", Yc = !1;
  function Qc(e, t) {
    switch (e) {
      case "keyup":
        return Ry.indexOf(t.keyCode) !== -1;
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
  function Xc(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var kr = !1;
  function Ly(e, t) {
    switch (e) {
      case "compositionend":
        return Xc(t);
      case "keypress":
        return t.which !== 32 ? null : (Yc = !0, Gc);
      case "textInput":
        return e = t.data, e === Gc && Yc ? null : e;
      default:
        return null;
    }
  }
  function Dy(e, t) {
    if (kr) return e === "compositionend" || !pa && Qc(e, t) ? (e = Uc(), gs = la = jn = null, kr = !1, e) : null;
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
        return Kc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Ny = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function qc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Ny[e.type] : t === "textarea";
  }
  function Jc(e, t, i, o) {
    vc(o), t = Ts(t, "onChange"), 0 < t.length && (i = new ua("onChange", "change", null, i, o), e.push({ event: i, listeners: t }));
  }
  var vi = null, xi = null;
  function Vy(e) {
    yf(e, 0);
  }
  function ws(e) {
    var t = Ar(e);
    if (le(t)) return e;
  }
  function _y(e, t) {
    if (e === "change") return t;
  }
  var Zc = !1;
  if (h) {
    var ma;
    if (h) {
      var ga = "oninput" in document;
      if (!ga) {
        var ef = document.createElement("div");
        ef.setAttribute("oninput", "return;"), ga = typeof ef.oninput == "function";
      }
      ma = ga;
    } else ma = !1;
    Zc = ma && (!document.documentMode || 9 < document.documentMode);
  }
  function tf() {
    vi && (vi.detachEvent("onpropertychange", nf), xi = vi = null);
  }
  function nf(e) {
    if (e.propertyName === "value" && ws(xi)) {
      var t = [];
      Jc(t, xi, e, Qo(e)), kc(Vy, t);
    }
  }
  function Iy(e, t, i) {
    e === "focusin" ? (tf(), vi = t, xi = i, vi.attachEvent("onpropertychange", nf)) : e === "focusout" && tf();
  }
  function Fy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return ws(xi);
  }
  function zy(e, t) {
    if (e === "click") return ws(t);
  }
  function Oy(e, t) {
    if (e === "input" || e === "change") return ws(t);
  }
  function By(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ht = typeof Object.is == "function" ? Object.is : By;
  function wi(e, t) {
    if (Ht(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var i = Object.keys(e), o = Object.keys(t);
    if (i.length !== o.length) return !1;
    for (o = 0; o < i.length; o++) {
      var l = i[o];
      if (!m.call(t, l) || !Ht(e[l], t[l])) return !1;
    }
    return !0;
  }
  function rf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function sf(e, t) {
    var i = rf(e);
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
      i = rf(i);
    }
  }
  function of(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? of(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function af() {
    for (var e = window, t = ie(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var i = typeof t.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) e = t.contentWindow;
      else break;
      t = ie(e.document);
    }
    return t;
  }
  function ya(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Uy(e) {
    var t = af(), i = e.focusedElem, o = e.selectionRange;
    if (t !== i && i && i.ownerDocument && of(i.ownerDocument.documentElement, i)) {
      if (o !== null && ya(i)) {
        if (t = o.start, e = o.end, e === void 0 && (e = t), "selectionStart" in i) i.selectionStart = t, i.selectionEnd = Math.min(e, i.value.length);
        else if (e = (t = i.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = i.textContent.length, c = Math.min(o.start, l);
          o = o.end === void 0 ? c : Math.min(o.end, l), !e.extend && c > o && (l = o, o = c, c = l), l = sf(i, c);
          var p = sf(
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
  var Wy = h && "documentMode" in document && 11 >= document.documentMode, Pr = null, va = null, Si = null, xa = !1;
  function lf(e, t, i) {
    var o = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    xa || Pr == null || Pr !== ie(o) || (o = Pr, "selectionStart" in o && ya(o) ? o = { start: o.selectionStart, end: o.selectionEnd } : (o = (o.ownerDocument && o.ownerDocument.defaultView || window).getSelection(), o = { anchorNode: o.anchorNode, anchorOffset: o.anchorOffset, focusNode: o.focusNode, focusOffset: o.focusOffset }), Si && wi(Si, o) || (Si = o, o = Ts(va, "onSelect"), 0 < o.length && (t = new ua("onSelect", "select", null, t, i), e.push({ event: t, listeners: o }), t.target = Pr)));
  }
  function Ss(e, t) {
    var i = {};
    return i[e.toLowerCase()] = t.toLowerCase(), i["Webkit" + e] = "webkit" + t, i["Moz" + e] = "moz" + t, i;
  }
  var Tr = { animationend: Ss("Animation", "AnimationEnd"), animationiteration: Ss("Animation", "AnimationIteration"), animationstart: Ss("Animation", "AnimationStart"), transitionend: Ss("Transition", "TransitionEnd") }, wa = {}, uf = {};
  h && (uf = document.createElement("div").style, "AnimationEvent" in window || (delete Tr.animationend.animation, delete Tr.animationiteration.animation, delete Tr.animationstart.animation), "TransitionEvent" in window || delete Tr.transitionend.transition);
  function ks(e) {
    if (wa[e]) return wa[e];
    if (!Tr[e]) return e;
    var t = Tr[e], i;
    for (i in t) if (t.hasOwnProperty(i) && i in uf) return wa[e] = t[i];
    return e;
  }
  var cf = ks("animationend"), ff = ks("animationiteration"), df = ks("animationstart"), hf = ks("transitionend"), pf = /* @__PURE__ */ new Map(), mf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Ln(e, t) {
    pf.set(e, t), d(t, [e]);
  }
  for (var Sa = 0; Sa < mf.length; Sa++) {
    var ka = mf[Sa], Hy = ka.toLowerCase(), by = ka[0].toUpperCase() + ka.slice(1);
    Ln(Hy, "on" + by);
  }
  Ln(cf, "onAnimationEnd"), Ln(ff, "onAnimationIteration"), Ln(df, "onAnimationStart"), Ln("dblclick", "onDoubleClick"), Ln("focusin", "onFocus"), Ln("focusout", "onBlur"), Ln(hf, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var ki = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), $y = new Set("cancel close invalid load scroll toggle".split(" ").concat(ki));
  function gf(e, t, i) {
    var o = e.type || "unknown-event";
    e.currentTarget = i, Hg(o, t, void 0, e), e.currentTarget = null;
  }
  function yf(e, t) {
    t = (t & 4) !== 0;
    for (var i = 0; i < e.length; i++) {
      var o = e[i], l = o.event;
      o = o.listeners;
      e: {
        var c = void 0;
        if (t) for (var p = o.length - 1; 0 <= p; p--) {
          var w = o[p], k = w.instance, M = w.currentTarget;
          if (w = w.listener, k !== c && l.isPropagationStopped()) break e;
          gf(l, w, M), c = k;
        }
        else for (p = 0; p < o.length; p++) {
          if (w = o[p], k = w.instance, M = w.currentTarget, w = w.listener, k !== c && l.isPropagationStopped()) break e;
          gf(l, w, M), c = k;
        }
      }
    }
    if (os) throw e = Zo, os = !1, Zo = null, e;
  }
  function Be(e, t) {
    var i = t[ja];
    i === void 0 && (i = t[ja] = /* @__PURE__ */ new Set());
    var o = e + "__bubble";
    i.has(o) || (vf(t, e, 2, !1), i.add(o));
  }
  function Pa(e, t, i) {
    var o = 0;
    t && (o |= 4), vf(i, e, o, t);
  }
  var Ps = "_reactListening" + Math.random().toString(36).slice(2);
  function Pi(e) {
    if (!e[Ps]) {
      e[Ps] = !0, a.forEach(function(i) {
        i !== "selectionchange" && ($y.has(i) || Pa(i, !1, e), Pa(i, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ps] || (t[Ps] = !0, Pa("selectionchange", !1, t));
    }
  }
  function vf(e, t, i, o) {
    switch (Bc(t)) {
      case 1:
        var l = sy;
        break;
      case 4:
        l = oy;
        break;
      default:
        l = oa;
    }
    i = l.bind(null, t, i, e), l = void 0, !Jo || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), o ? l !== void 0 ? e.addEventListener(t, i, { capture: !0, passive: l }) : e.addEventListener(t, i, !0) : l !== void 0 ? e.addEventListener(t, i, { passive: l }) : e.addEventListener(t, i, !1);
  }
  function Ta(e, t, i, o, l) {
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
    kc(function() {
      var M = c, _ = Qo(i), I = [];
      e: {
        var V = pf.get(e);
        if (V !== void 0) {
          var Y = ua, J = e;
          switch (e) {
            case "keypress":
              if (ys(i) === 0) break e;
            case "keydown":
            case "keyup":
              Y = Sy;
              break;
            case "focusin":
              J = "focus", Y = da;
              break;
            case "focusout":
              J = "blur", Y = da;
              break;
            case "beforeblur":
            case "afterblur":
              Y = da;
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
              Y = Hc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Y = uy;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Y = Ty;
              break;
            case cf:
            case ff:
            case df:
              Y = dy;
              break;
            case hf:
              Y = Cy;
              break;
            case "scroll":
              Y = ay;
              break;
            case "wheel":
              Y = My;
              break;
            case "copy":
            case "cut":
            case "paste":
              Y = py;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Y = $c;
          }
          var te = (t & 4) !== 0, Ye = !te && e === "scroll", E = te ? V !== null ? V + "Capture" : null : V;
          te = [];
          for (var P = M, C; P !== null; ) {
            C = P;
            var B = C.stateNode;
            if (C.tag === 5 && B !== null && (C = B, E !== null && (B = si(P, E), B != null && te.push(Ti(P, B, C)))), Ye) break;
            P = P.return;
          }
          0 < te.length && (V = new Y(V, J, null, i, _), I.push({ event: V, listeners: te }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (V = e === "mouseover" || e === "pointerover", Y = e === "mouseout" || e === "pointerout", V && i !== Yo && (J = i.relatedTarget || i.fromElement) && (Xn(J) || J[pn])) break e;
          if ((Y || V) && (V = _.window === _ ? _ : (V = _.ownerDocument) ? V.defaultView || V.parentWindow : window, Y ? (J = i.relatedTarget || i.toElement, Y = M, J = J ? Xn(J) : null, J !== null && (Ye = Qn(J), J !== Ye || J.tag !== 5 && J.tag !== 6) && (J = null)) : (Y = null, J = M), Y !== J)) {
            if (te = Hc, B = "onMouseLeave", E = "onMouseEnter", P = "mouse", (e === "pointerout" || e === "pointerover") && (te = $c, B = "onPointerLeave", E = "onPointerEnter", P = "pointer"), Ye = Y == null ? V : Ar(Y), C = J == null ? V : Ar(J), V = new te(B, P + "leave", Y, i, _), V.target = Ye, V.relatedTarget = C, B = null, Xn(_) === M && (te = new te(E, P + "enter", J, i, _), te.target = C, te.relatedTarget = Ye, B = te), Ye = B, Y && J) t: {
              for (te = Y, E = J, P = 0, C = te; C; C = Er(C)) P++;
              for (C = 0, B = E; B; B = Er(B)) C++;
              for (; 0 < P - C; ) te = Er(te), P--;
              for (; 0 < C - P; ) E = Er(E), C--;
              for (; P--; ) {
                if (te === E || E !== null && te === E.alternate) break t;
                te = Er(te), E = Er(E);
              }
              te = null;
            }
            else te = null;
            Y !== null && xf(I, V, Y, te, !1), J !== null && Ye !== null && xf(I, Ye, J, te, !0);
          }
        }
        e: {
          if (V = M ? Ar(M) : window, Y = V.nodeName && V.nodeName.toLowerCase(), Y === "select" || Y === "input" && V.type === "file") var ne = _y;
          else if (qc(V)) if (Zc) ne = Oy;
          else {
            ne = Fy;
            var oe = Iy;
          }
          else (Y = V.nodeName) && Y.toLowerCase() === "input" && (V.type === "checkbox" || V.type === "radio") && (ne = zy);
          if (ne && (ne = ne(e, M))) {
            Jc(I, ne, i, _);
            break e;
          }
          oe && oe(e, V, M), e === "focusout" && (oe = V._wrapperState) && oe.controlled && V.type === "number" && en(V, "number", V.value);
        }
        switch (oe = M ? Ar(M) : window, e) {
          case "focusin":
            (qc(oe) || oe.contentEditable === "true") && (Pr = oe, va = M, Si = null);
            break;
          case "focusout":
            Si = va = Pr = null;
            break;
          case "mousedown":
            xa = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            xa = !1, lf(I, i, _);
            break;
          case "selectionchange":
            if (Wy) break;
          case "keydown":
          case "keyup":
            lf(I, i, _);
        }
        var ae;
        if (pa) e: {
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
        else kr ? Qc(e, i) && (he = "onCompositionEnd") : e === "keydown" && i.keyCode === 229 && (he = "onCompositionStart");
        he && (Kc && i.locale !== "ko" && (kr || he !== "onCompositionStart" ? he === "onCompositionEnd" && kr && (ae = Uc()) : (jn = _, la = "value" in jn ? jn.value : jn.textContent, kr = !0)), oe = Ts(M, he), 0 < oe.length && (he = new bc(he, e, null, i, _), I.push({ event: he, listeners: oe }), ae ? he.data = ae : (ae = Xc(i), ae !== null && (he.data = ae)))), (ae = jy ? Ly(e, i) : Dy(e, i)) && (M = Ts(M, "onBeforeInput"), 0 < M.length && (_ = new bc("onBeforeInput", "beforeinput", null, i, _), I.push({ event: _, listeners: M }), _.data = ae));
      }
      yf(I, t);
    });
  }
  function Ti(e, t, i) {
    return { instance: e, listener: t, currentTarget: i };
  }
  function Ts(e, t) {
    for (var i = t + "Capture", o = []; e !== null; ) {
      var l = e, c = l.stateNode;
      l.tag === 5 && c !== null && (l = c, c = si(e, i), c != null && o.unshift(Ti(e, c, l)), c = si(e, t), c != null && o.push(Ti(e, c, l))), e = e.return;
    }
    return o;
  }
  function Er(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function xf(e, t, i, o, l) {
    for (var c = t._reactName, p = []; i !== null && i !== o; ) {
      var w = i, k = w.alternate, M = w.stateNode;
      if (k !== null && k === o) break;
      w.tag === 5 && M !== null && (w = M, l ? (k = si(i, c), k != null && p.unshift(Ti(i, k, w))) : l || (k = si(i, c), k != null && p.push(Ti(i, k, w)))), i = i.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Ky = /\r\n?/g, Gy = /\u0000|\uFFFD/g;
  function wf(e) {
    return (typeof e == "string" ? e : "" + e).replace(Ky, `
`).replace(Gy, "");
  }
  function Es(e, t, i) {
    if (t = wf(t), wf(e) !== t && i) throw Error(s(425));
  }
  function Cs() {
  }
  var Ea = null, Ca = null;
  function Aa(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Ma = typeof setTimeout == "function" ? setTimeout : void 0, Yy = typeof clearTimeout == "function" ? clearTimeout : void 0, Sf = typeof Promise == "function" ? Promise : void 0, Qy = typeof queueMicrotask == "function" ? queueMicrotask : typeof Sf < "u" ? function(e) {
    return Sf.resolve(null).then(e).catch(Xy);
  } : Ma;
  function Xy(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ra(e, t) {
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
  function Dn(e) {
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
  function kf(e) {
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
  var Cr = Math.random().toString(36).slice(2), sn = "__reactFiber$" + Cr, Ei = "__reactProps$" + Cr, pn = "__reactContainer$" + Cr, ja = "__reactEvents$" + Cr, qy = "__reactListeners$" + Cr, Jy = "__reactHandles$" + Cr;
  function Xn(e) {
    var t = e[sn];
    if (t) return t;
    for (var i = e.parentNode; i; ) {
      if (t = i[pn] || i[sn]) {
        if (i = t.alternate, t.child !== null || i !== null && i.child !== null) for (e = kf(e); e !== null; ) {
          if (i = e[sn]) return i;
          e = kf(e);
        }
        return t;
      }
      e = i, i = e.parentNode;
    }
    return null;
  }
  function Ci(e) {
    return e = e[sn] || e[pn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Ar(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function As(e) {
    return e[Ei] || null;
  }
  var La = [], Mr = -1;
  function Nn(e) {
    return { current: e };
  }
  function Ue(e) {
    0 > Mr || (e.current = La[Mr], La[Mr] = null, Mr--);
  }
  function ze(e, t) {
    Mr++, La[Mr] = e.current, e.current = t;
  }
  var Vn = {}, ct = Nn(Vn), xt = Nn(!1), qn = Vn;
  function Rr(e, t) {
    var i = e.type.contextTypes;
    if (!i) return Vn;
    var o = e.stateNode;
    if (o && o.__reactInternalMemoizedUnmaskedChildContext === t) return o.__reactInternalMemoizedMaskedChildContext;
    var l = {}, c;
    for (c in i) l[c] = t[c];
    return o && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function wt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Ms() {
    Ue(xt), Ue(ct);
  }
  function Pf(e, t, i) {
    if (ct.current !== Vn) throw Error(s(168));
    ze(ct, t), ze(xt, i);
  }
  function Tf(e, t, i) {
    var o = e.stateNode;
    if (t = t.childContextTypes, typeof o.getChildContext != "function") return i;
    o = o.getChildContext();
    for (var l in o) if (!(l in t)) throw Error(s(108, we(e) || "Unknown", l));
    return H({}, i, o);
  }
  function Rs(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Vn, qn = ct.current, ze(ct, e), ze(xt, xt.current), !0;
  }
  function Ef(e, t, i) {
    var o = e.stateNode;
    if (!o) throw Error(s(169));
    i ? (e = Tf(e, t, qn), o.__reactInternalMemoizedMergedChildContext = e, Ue(xt), Ue(ct), ze(ct, e)) : Ue(xt), ze(xt, i);
  }
  var mn = null, js = !1, Da = !1;
  function Cf(e) {
    mn === null ? mn = [e] : mn.push(e);
  }
  function Zy(e) {
    js = !0, Cf(e);
  }
  function _n() {
    if (!Da && mn !== null) {
      Da = !0;
      var e = 0, t = Ve;
      try {
        var i = mn;
        for (Ve = 1; e < i.length; e++) {
          var o = i[e];
          do
            o = o(!0);
          while (o !== null);
        }
        mn = null, js = !1;
      } catch (l) {
        throw mn !== null && (mn = mn.slice(e + 1)), Ac(ea, _n), l;
      } finally {
        Ve = t, Da = !1;
      }
    }
    return null;
  }
  var jr = [], Lr = 0, Ls = null, Ds = 0, Nt = [], Vt = 0, Jn = null, gn = 1, yn = "";
  function Zn(e, t) {
    jr[Lr++] = Ds, jr[Lr++] = Ls, Ls = e, Ds = t;
  }
  function Af(e, t, i) {
    Nt[Vt++] = gn, Nt[Vt++] = yn, Nt[Vt++] = Jn, Jn = e;
    var o = gn;
    e = yn;
    var l = 32 - Wt(o) - 1;
    o &= ~(1 << l), i += 1;
    var c = 32 - Wt(t) + l;
    if (30 < c) {
      var p = l - l % 5;
      c = (o & (1 << p) - 1).toString(32), o >>= p, l -= p, gn = 1 << 32 - Wt(t) + l | i << l | o, yn = c + e;
    } else gn = 1 << c | i << l | o, yn = e;
  }
  function Na(e) {
    e.return !== null && (Zn(e, 1), Af(e, 1, 0));
  }
  function Va(e) {
    for (; e === Ls; ) Ls = jr[--Lr], jr[Lr] = null, Ds = jr[--Lr], jr[Lr] = null;
    for (; e === Jn; ) Jn = Nt[--Vt], Nt[Vt] = null, yn = Nt[--Vt], Nt[Vt] = null, gn = Nt[--Vt], Nt[Vt] = null;
  }
  var At = null, Mt = null, We = !1, bt = null;
  function Mf(e, t) {
    var i = zt(5, null, null, 0);
    i.elementType = "DELETED", i.stateNode = t, i.return = e, t = e.deletions, t === null ? (e.deletions = [i], e.flags |= 16) : t.push(i);
  }
  function Rf(e, t) {
    switch (e.tag) {
      case 5:
        var i = e.type;
        return t = t.nodeType !== 1 || i.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, At = e, Mt = Dn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, At = e, Mt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (i = Jn !== null ? { id: gn, overflow: yn } : null, e.memoizedState = { dehydrated: t, treeContext: i, retryLane: 1073741824 }, i = zt(18, null, null, 0), i.stateNode = t, i.return = e, e.child = i, At = e, Mt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function _a(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Ia(e) {
    if (We) {
      var t = Mt;
      if (t) {
        var i = t;
        if (!Rf(e, t)) {
          if (_a(e)) throw Error(s(418));
          t = Dn(i.nextSibling);
          var o = At;
          t && Rf(e, t) ? Mf(o, i) : (e.flags = e.flags & -4097 | 2, We = !1, At = e);
        }
      } else {
        if (_a(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, We = !1, At = e;
      }
    }
  }
  function jf(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    At = e;
  }
  function Ns(e) {
    if (e !== At) return !1;
    if (!We) return jf(e), We = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Aa(e.type, e.memoizedProps)), t && (t = Mt)) {
      if (_a(e)) throw Lf(), Error(s(418));
      for (; t; ) Mf(e, t), t = Dn(t.nextSibling);
    }
    if (jf(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var i = e.data;
            if (i === "/$") {
              if (t === 0) {
                Mt = Dn(e.nextSibling);
                break e;
              }
              t--;
            } else i !== "$" && i !== "$!" && i !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Mt = null;
      }
    } else Mt = At ? Dn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Lf() {
    for (var e = Mt; e; ) e = Dn(e.nextSibling);
  }
  function Dr() {
    Mt = At = null, We = !1;
  }
  function Fa(e) {
    bt === null ? bt = [e] : bt.push(e);
  }
  var e0 = U.ReactCurrentBatchConfig;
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
  function Vs(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Df(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Nf(e) {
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
      return P === null || P.tag !== 6 ? (P = Ml(C, E.mode, B), P.return = E, P) : (P = l(P, C), P.return = E, P);
    }
    function k(E, P, C, B) {
      var ne = C.type;
      return ne === ee ? _(E, P, C.props.children, B, C.key) : P !== null && (P.elementType === ne || typeof ne == "object" && ne !== null && ne.$$typeof === Ce && Df(ne) === P.type) ? (B = l(P, C.props), B.ref = Ai(E, P, C), B.return = E, B) : (B = io(C.type, C.key, C.props, null, E.mode, B), B.ref = Ai(E, P, C), B.return = E, B);
    }
    function M(E, P, C, B) {
      return P === null || P.tag !== 4 || P.stateNode.containerInfo !== C.containerInfo || P.stateNode.implementation !== C.implementation ? (P = Rl(C, E.mode, B), P.return = E, P) : (P = l(P, C.children || []), P.return = E, P);
    }
    function _(E, P, C, B, ne) {
      return P === null || P.tag !== 7 ? (P = ar(C, E.mode, B, ne), P.return = E, P) : (P = l(P, C), P.return = E, P);
    }
    function I(E, P, C) {
      if (typeof P == "string" && P !== "" || typeof P == "number") return P = Ml("" + P, E.mode, C), P.return = E, P;
      if (typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case q:
            return C = io(P.type, P.key, P.props, null, E.mode, C), C.ref = Ai(E, null, P), C.return = E, C;
          case pe:
            return P = Rl(P, E.mode, C), P.return = E, P;
          case Ce:
            var B = P._init;
            return I(E, B(P._payload), C);
        }
        if (hn(P) || G(P)) return P = ar(P, E.mode, C, null), P.return = E, P;
        Vs(E, P);
      }
      return null;
    }
    function V(E, P, C, B) {
      var ne = P !== null ? P.key : null;
      if (typeof C == "string" && C !== "" || typeof C == "number") return ne !== null ? null : w(E, P, "" + C, B);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case q:
            return C.key === ne ? k(E, P, C, B) : null;
          case pe:
            return C.key === ne ? M(E, P, C, B) : null;
          case Ce:
            return ne = C._init, V(
              E,
              P,
              ne(C._payload),
              B
            );
        }
        if (hn(C) || G(C)) return ne !== null ? null : _(E, P, C, B, null);
        Vs(E, C);
      }
      return null;
    }
    function Y(E, P, C, B, ne) {
      if (typeof B == "string" && B !== "" || typeof B == "number") return E = E.get(C) || null, w(P, E, "" + B, ne);
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case q:
            return E = E.get(B.key === null ? C : B.key) || null, k(P, E, B, ne);
          case pe:
            return E = E.get(B.key === null ? C : B.key) || null, M(P, E, B, ne);
          case Ce:
            var oe = B._init;
            return Y(E, P, C, oe(B._payload), ne);
        }
        if (hn(B) || G(B)) return E = E.get(C) || null, _(P, E, B, ne, null);
        Vs(P, B);
      }
      return null;
    }
    function J(E, P, C, B) {
      for (var ne = null, oe = null, ae = P, he = P = 0, it = null; ae !== null && he < C.length; he++) {
        ae.index > he ? (it = ae, ae = null) : it = ae.sibling;
        var Ae = V(E, ae, C[he], B);
        if (Ae === null) {
          ae === null && (ae = it);
          break;
        }
        e && ae && Ae.alternate === null && t(E, ae), P = c(Ae, P, he), oe === null ? ne = Ae : oe.sibling = Ae, oe = Ae, ae = it;
      }
      if (he === C.length) return i(E, ae), We && Zn(E, he), ne;
      if (ae === null) {
        for (; he < C.length; he++) ae = I(E, C[he], B), ae !== null && (P = c(ae, P, he), oe === null ? ne = ae : oe.sibling = ae, oe = ae);
        return We && Zn(E, he), ne;
      }
      for (ae = o(E, ae); he < C.length; he++) it = Y(ae, E, he, C[he], B), it !== null && (e && it.alternate !== null && ae.delete(it.key === null ? he : it.key), P = c(it, P, he), oe === null ? ne = it : oe.sibling = it, oe = it);
      return e && ae.forEach(function(bn) {
        return t(E, bn);
      }), We && Zn(E, he), ne;
    }
    function te(E, P, C, B) {
      var ne = G(C);
      if (typeof ne != "function") throw Error(s(150));
      if (C = ne.call(C), C == null) throw Error(s(151));
      for (var oe = ne = null, ae = P, he = P = 0, it = null, Ae = C.next(); ae !== null && !Ae.done; he++, Ae = C.next()) {
        ae.index > he ? (it = ae, ae = null) : it = ae.sibling;
        var bn = V(E, ae, Ae.value, B);
        if (bn === null) {
          ae === null && (ae = it);
          break;
        }
        e && ae && bn.alternate === null && t(E, ae), P = c(bn, P, he), oe === null ? ne = bn : oe.sibling = bn, oe = bn, ae = it;
      }
      if (Ae.done) return i(
        E,
        ae
      ), We && Zn(E, he), ne;
      if (ae === null) {
        for (; !Ae.done; he++, Ae = C.next()) Ae = I(E, Ae.value, B), Ae !== null && (P = c(Ae, P, he), oe === null ? ne = Ae : oe.sibling = Ae, oe = Ae);
        return We && Zn(E, he), ne;
      }
      for (ae = o(E, ae); !Ae.done; he++, Ae = C.next()) Ae = Y(ae, E, he, Ae.value, B), Ae !== null && (e && Ae.alternate !== null && ae.delete(Ae.key === null ? he : Ae.key), P = c(Ae, P, he), oe === null ? ne = Ae : oe.sibling = Ae, oe = Ae);
      return e && ae.forEach(function(N0) {
        return t(E, N0);
      }), We && Zn(E, he), ne;
    }
    function Ye(E, P, C, B) {
      if (typeof C == "object" && C !== null && C.type === ee && C.key === null && (C = C.props.children), typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case q:
            e: {
              for (var ne = C.key, oe = P; oe !== null; ) {
                if (oe.key === ne) {
                  if (ne = C.type, ne === ee) {
                    if (oe.tag === 7) {
                      i(E, oe.sibling), P = l(oe, C.props.children), P.return = E, E = P;
                      break e;
                    }
                  } else if (oe.elementType === ne || typeof ne == "object" && ne !== null && ne.$$typeof === Ce && Df(ne) === oe.type) {
                    i(E, oe.sibling), P = l(oe, C.props), P.ref = Ai(E, oe, C), P.return = E, E = P;
                    break e;
                  }
                  i(E, oe);
                  break;
                } else t(E, oe);
                oe = oe.sibling;
              }
              C.type === ee ? (P = ar(C.props.children, E.mode, B, C.key), P.return = E, E = P) : (B = io(C.type, C.key, C.props, null, E.mode, B), B.ref = Ai(E, P, C), B.return = E, E = B);
            }
            return p(E);
          case pe:
            e: {
              for (oe = C.key; P !== null; ) {
                if (P.key === oe) if (P.tag === 4 && P.stateNode.containerInfo === C.containerInfo && P.stateNode.implementation === C.implementation) {
                  i(E, P.sibling), P = l(P, C.children || []), P.return = E, E = P;
                  break e;
                } else {
                  i(E, P);
                  break;
                }
                else t(E, P);
                P = P.sibling;
              }
              P = Rl(C, E.mode, B), P.return = E, E = P;
            }
            return p(E);
          case Ce:
            return oe = C._init, Ye(E, P, oe(C._payload), B);
        }
        if (hn(C)) return J(E, P, C, B);
        if (G(C)) return te(E, P, C, B);
        Vs(E, C);
      }
      return typeof C == "string" && C !== "" || typeof C == "number" ? (C = "" + C, P !== null && P.tag === 6 ? (i(E, P.sibling), P = l(P, C), P.return = E, E = P) : (i(E, P), P = Ml(C, E.mode, B), P.return = E, E = P), p(E)) : i(E, P);
    }
    return Ye;
  }
  var Nr = Nf(!0), Vf = Nf(!1), _s = Nn(null), Is = null, Vr = null, za = null;
  function Oa() {
    za = Vr = Is = null;
  }
  function Ba(e) {
    var t = _s.current;
    Ue(_s), e._currentValue = t;
  }
  function Ua(e, t, i) {
    for (; e !== null; ) {
      var o = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, o !== null && (o.childLanes |= t)) : o !== null && (o.childLanes & t) !== t && (o.childLanes |= t), e === i) break;
      e = e.return;
    }
  }
  function _r(e, t) {
    Is = e, za = Vr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (St = !0), e.firstContext = null);
  }
  function _t(e) {
    var t = e._currentValue;
    if (za !== e) if (e = { context: e, memoizedValue: t, next: null }, Vr === null) {
      if (Is === null) throw Error(s(308));
      Vr = e, Is.dependencies = { lanes: 0, firstContext: e };
    } else Vr = Vr.next = e;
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
  function Ha(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function If(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function xn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Fn(e, t, i) {
    var o = e.updateQueue;
    if (o === null) return null;
    if (o = o.shared, (Pe & 2) !== 0) {
      var l = o.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), o.pending = t, vn(e, i);
    }
    return l = o.interleaved, l === null ? (t.next = t, Wa(o)) : (t.next = l.next, l.next = t), o.interleaved = t, vn(e, i);
  }
  function Fs(e, t, i) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (i & 4194240) !== 0)) {
      var o = t.lanes;
      o &= e.pendingLanes, i |= o, t.lanes = i, ra(e, i);
    }
  }
  function Ff(e, t) {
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
  function zs(e, t, i, o) {
    var l = e.updateQueue;
    In = !1;
    var c = l.firstBaseUpdate, p = l.lastBaseUpdate, w = l.shared.pending;
    if (w !== null) {
      l.shared.pending = null;
      var k = w, M = k.next;
      k.next = null, p === null ? c = M : p.next = M, p = k;
      var _ = e.alternate;
      _ !== null && (_ = _.updateQueue, w = _.lastBaseUpdate, w !== p && (w === null ? _.firstBaseUpdate = M : w.next = M, _.lastBaseUpdate = k));
    }
    if (c !== null) {
      var I = l.baseState;
      p = 0, _ = M = k = null, w = c;
      do {
        var V = w.lane, Y = w.eventTime;
        if ((o & V) === V) {
          _ !== null && (_ = _.next = {
            eventTime: Y,
            lane: 0,
            tag: w.tag,
            payload: w.payload,
            callback: w.callback,
            next: null
          });
          e: {
            var J = e, te = w;
            switch (V = t, Y = i, te.tag) {
              case 1:
                if (J = te.payload, typeof J == "function") {
                  I = J.call(Y, I, V);
                  break e;
                }
                I = J;
                break e;
              case 3:
                J.flags = J.flags & -65537 | 128;
              case 0:
                if (J = te.payload, V = typeof J == "function" ? J.call(Y, I, V) : J, V == null) break e;
                I = H({}, I, V);
                break e;
              case 2:
                In = !0;
            }
          }
          w.callback !== null && w.lane !== 0 && (e.flags |= 64, V = l.effects, V === null ? l.effects = [w] : V.push(w));
        } else Y = { eventTime: Y, lane: V, tag: w.tag, payload: w.payload, callback: w.callback, next: null }, _ === null ? (M = _ = Y, k = I) : _ = _.next = Y, p |= V;
        if (w = w.next, w === null) {
          if (w = l.shared.pending, w === null) break;
          V = w, w = V.next, V.next = null, l.lastBaseUpdate = V, l.shared.pending = null;
        }
      } while (!0);
      if (_ === null && (k = I), l.baseState = k, l.firstBaseUpdate = M, l.lastBaseUpdate = _, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          p |= l.lane, l = l.next;
        while (l !== t);
      } else c === null && (l.shared.lanes = 0);
      rr |= p, e.lanes = p, e.memoizedState = I;
    }
  }
  function zf(e, t, i) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var o = e[t], l = o.callback;
      if (l !== null) {
        if (o.callback = null, o = i, typeof l != "function") throw Error(s(191, l));
        l.call(o);
      }
    }
  }
  var Mi = {}, on = Nn(Mi), Ri = Nn(Mi), ji = Nn(Mi);
  function tr(e) {
    if (e === Mi) throw Error(s(174));
    return e;
  }
  function ba(e, t) {
    switch (ze(ji, t), ze(Ri, e), ze(on, Mi), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : ii(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ii(t, e);
    }
    Ue(on), ze(on, t);
  }
  function Ir() {
    Ue(on), Ue(Ri), Ue(ji);
  }
  function Of(e) {
    tr(ji.current);
    var t = tr(on.current), i = ii(t, e.type);
    t !== i && (ze(Ri, e), ze(on, i));
  }
  function $a(e) {
    Ri.current === e && (Ue(on), Ue(Ri));
  }
  var He = Nn(0);
  function Os(e) {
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
  var Ka = [];
  function Ga() {
    for (var e = 0; e < Ka.length; e++) Ka[e]._workInProgressVersionPrimary = null;
    Ka.length = 0;
  }
  var Bs = U.ReactCurrentDispatcher, Ya = U.ReactCurrentBatchConfig, nr = 0, be = null, qe = null, nt = null, Us = !1, Li = !1, Di = 0, t0 = 0;
  function ft() {
    throw Error(s(321));
  }
  function Qa(e, t) {
    if (t === null) return !1;
    for (var i = 0; i < t.length && i < e.length; i++) if (!Ht(e[i], t[i])) return !1;
    return !0;
  }
  function Xa(e, t, i, o, l, c) {
    if (nr = c, be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Bs.current = e === null || e.memoizedState === null ? s0 : o0, e = i(o, l), Li) {
      c = 0;
      do {
        if (Li = !1, Di = 0, 25 <= c) throw Error(s(301));
        c += 1, nt = qe = null, t.updateQueue = null, Bs.current = a0, e = i(o, l);
      } while (Li);
    }
    if (Bs.current = bs, t = qe !== null && qe.next !== null, nr = 0, nt = qe = be = null, Us = !1, t) throw Error(s(300));
    return e;
  }
  function qa() {
    var e = Di !== 0;
    return Di = 0, e;
  }
  function an() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return nt === null ? be.memoizedState = nt = e : nt = nt.next = e, nt;
  }
  function It() {
    if (qe === null) {
      var e = be.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = qe.next;
    var t = nt === null ? be.memoizedState : nt.next;
    if (t !== null) nt = t, qe = e;
    else {
      if (e === null) throw Error(s(310));
      qe = e, e = { memoizedState: qe.memoizedState, baseState: qe.baseState, baseQueue: qe.baseQueue, queue: qe.queue, next: null }, nt === null ? be.memoizedState = nt = e : nt = nt.next = e;
    }
    return nt;
  }
  function Ni(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ja(e) {
    var t = It(), i = t.queue;
    if (i === null) throw Error(s(311));
    i.lastRenderedReducer = e;
    var o = qe, l = o.baseQueue, c = i.pending;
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
        var _ = M.lane;
        if ((nr & _) === _) k !== null && (k = k.next = { lane: 0, action: M.action, hasEagerState: M.hasEagerState, eagerState: M.eagerState, next: null }), o = M.hasEagerState ? M.eagerState : e(o, M.action);
        else {
          var I = {
            lane: _,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          };
          k === null ? (w = k = I, p = o) : k = k.next = I, be.lanes |= _, rr |= _;
        }
        M = M.next;
      } while (M !== null && M !== c);
      k === null ? p = o : k.next = w, Ht(o, t.memoizedState) || (St = !0), t.memoizedState = o, t.baseState = p, t.baseQueue = k, i.lastRenderedState = o;
    }
    if (e = i.interleaved, e !== null) {
      l = e;
      do
        c = l.lane, be.lanes |= c, rr |= c, l = l.next;
      while (l !== e);
    } else l === null && (i.lanes = 0);
    return [t.memoizedState, i.dispatch];
  }
  function Za(e) {
    var t = It(), i = t.queue;
    if (i === null) throw Error(s(311));
    i.lastRenderedReducer = e;
    var o = i.dispatch, l = i.pending, c = t.memoizedState;
    if (l !== null) {
      i.pending = null;
      var p = l = l.next;
      do
        c = e(c, p.action), p = p.next;
      while (p !== l);
      Ht(c, t.memoizedState) || (St = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), i.lastRenderedState = c;
    }
    return [c, o];
  }
  function Bf() {
  }
  function Uf(e, t) {
    var i = be, o = It(), l = t(), c = !Ht(o.memoizedState, l);
    if (c && (o.memoizedState = l, St = !0), o = o.queue, el(bf.bind(null, i, o, e), [e]), o.getSnapshot !== t || c || nt !== null && nt.memoizedState.tag & 1) {
      if (i.flags |= 2048, Vi(9, Hf.bind(null, i, o, l, t), void 0, null), rt === null) throw Error(s(349));
      (nr & 30) !== 0 || Wf(i, t, l);
    }
    return l;
  }
  function Wf(e, t, i) {
    e.flags |= 16384, e = { getSnapshot: t, value: i }, t = be.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, be.updateQueue = t, t.stores = [e]) : (i = t.stores, i === null ? t.stores = [e] : i.push(e));
  }
  function Hf(e, t, i, o) {
    t.value = i, t.getSnapshot = o, $f(t) && Kf(e);
  }
  function bf(e, t, i) {
    return i(function() {
      $f(t) && Kf(e);
    });
  }
  function $f(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var i = t();
      return !Ht(e, i);
    } catch {
      return !0;
    }
  }
  function Kf(e) {
    var t = vn(e, 1);
    t !== null && Yt(t, e, 1, -1);
  }
  function Gf(e) {
    var t = an();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ni, lastRenderedState: e }, t.queue = e, e = e.dispatch = i0.bind(null, be, e), [t.memoizedState, e];
  }
  function Vi(e, t, i, o) {
    return e = { tag: e, create: t, destroy: i, deps: o, next: null }, t = be.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, be.updateQueue = t, t.lastEffect = e.next = e) : (i = t.lastEffect, i === null ? t.lastEffect = e.next = e : (o = i.next, i.next = e, e.next = o, t.lastEffect = e)), e;
  }
  function Yf() {
    return It().memoizedState;
  }
  function Ws(e, t, i, o) {
    var l = an();
    be.flags |= e, l.memoizedState = Vi(1 | t, i, void 0, o === void 0 ? null : o);
  }
  function Hs(e, t, i, o) {
    var l = It();
    o = o === void 0 ? null : o;
    var c = void 0;
    if (qe !== null) {
      var p = qe.memoizedState;
      if (c = p.destroy, o !== null && Qa(o, p.deps)) {
        l.memoizedState = Vi(t, i, c, o);
        return;
      }
    }
    be.flags |= e, l.memoizedState = Vi(1 | t, i, c, o);
  }
  function Qf(e, t) {
    return Ws(8390656, 8, e, t);
  }
  function el(e, t) {
    return Hs(2048, 8, e, t);
  }
  function Xf(e, t) {
    return Hs(4, 2, e, t);
  }
  function qf(e, t) {
    return Hs(4, 4, e, t);
  }
  function Jf(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Zf(e, t, i) {
    return i = i != null ? i.concat([e]) : null, Hs(4, 4, Jf.bind(null, t, e), i);
  }
  function tl() {
  }
  function ed(e, t) {
    var i = It();
    t = t === void 0 ? null : t;
    var o = i.memoizedState;
    return o !== null && t !== null && Qa(t, o[1]) ? o[0] : (i.memoizedState = [e, t], e);
  }
  function td(e, t) {
    var i = It();
    t = t === void 0 ? null : t;
    var o = i.memoizedState;
    return o !== null && t !== null && Qa(t, o[1]) ? o[0] : (e = e(), i.memoizedState = [e, t], e);
  }
  function nd(e, t, i) {
    return (nr & 21) === 0 ? (e.baseState && (e.baseState = !1, St = !0), e.memoizedState = i) : (Ht(i, t) || (i = Lc(), be.lanes |= i, rr |= i, e.baseState = !0), t);
  }
  function n0(e, t) {
    var i = Ve;
    Ve = i !== 0 && 4 > i ? i : 4, e(!0);
    var o = Ya.transition;
    Ya.transition = {};
    try {
      e(!1), t();
    } finally {
      Ve = i, Ya.transition = o;
    }
  }
  function rd() {
    return It().memoizedState;
  }
  function r0(e, t, i) {
    var o = Un(e);
    if (i = { lane: o, action: i, hasEagerState: !1, eagerState: null, next: null }, id(e)) sd(t, i);
    else if (i = _f(e, t, i, o), i !== null) {
      var l = mt();
      Yt(i, e, o, l), od(i, t, o);
    }
  }
  function i0(e, t, i) {
    var o = Un(e), l = { lane: o, action: i, hasEagerState: !1, eagerState: null, next: null };
    if (id(e)) sd(t, l);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null)) try {
        var p = t.lastRenderedState, w = c(p, i);
        if (l.hasEagerState = !0, l.eagerState = w, Ht(w, p)) {
          var k = t.interleaved;
          k === null ? (l.next = l, Wa(t)) : (l.next = k.next, k.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      i = _f(e, t, l, o), i !== null && (l = mt(), Yt(i, e, o, l), od(i, t, o));
    }
  }
  function id(e) {
    var t = e.alternate;
    return e === be || t !== null && t === be;
  }
  function sd(e, t) {
    Li = Us = !0;
    var i = e.pending;
    i === null ? t.next = t : (t.next = i.next, i.next = t), e.pending = t;
  }
  function od(e, t, i) {
    if ((i & 4194240) !== 0) {
      var o = t.lanes;
      o &= e.pendingLanes, i |= o, t.lanes = i, ra(e, i);
    }
  }
  var bs = { readContext: _t, useCallback: ft, useContext: ft, useEffect: ft, useImperativeHandle: ft, useInsertionEffect: ft, useLayoutEffect: ft, useMemo: ft, useReducer: ft, useRef: ft, useState: ft, useDebugValue: ft, useDeferredValue: ft, useTransition: ft, useMutableSource: ft, useSyncExternalStore: ft, useId: ft, unstable_isNewReconciler: !1 }, s0 = { readContext: _t, useCallback: function(e, t) {
    return an().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: _t, useEffect: Qf, useImperativeHandle: function(e, t, i) {
    return i = i != null ? i.concat([e]) : null, Ws(
      4194308,
      4,
      Jf.bind(null, t, e),
      i
    );
  }, useLayoutEffect: function(e, t) {
    return Ws(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Ws(4, 2, e, t);
  }, useMemo: function(e, t) {
    var i = an();
    return t = t === void 0 ? null : t, e = e(), i.memoizedState = [e, t], e;
  }, useReducer: function(e, t, i) {
    var o = an();
    return t = i !== void 0 ? i(t) : t, o.memoizedState = o.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, o.queue = e, e = e.dispatch = r0.bind(null, be, e), [o.memoizedState, e];
  }, useRef: function(e) {
    var t = an();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Gf, useDebugValue: tl, useDeferredValue: function(e) {
    return an().memoizedState = e;
  }, useTransition: function() {
    var e = Gf(!1), t = e[0];
    return e = n0.bind(null, e[1]), an().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, i) {
    var o = be, l = an();
    if (We) {
      if (i === void 0) throw Error(s(407));
      i = i();
    } else {
      if (i = t(), rt === null) throw Error(s(349));
      (nr & 30) !== 0 || Wf(o, t, i);
    }
    l.memoizedState = i;
    var c = { value: i, getSnapshot: t };
    return l.queue = c, Qf(bf.bind(
      null,
      o,
      c,
      e
    ), [e]), o.flags |= 2048, Vi(9, Hf.bind(null, o, c, i, t), void 0, null), i;
  }, useId: function() {
    var e = an(), t = rt.identifierPrefix;
    if (We) {
      var i = yn, o = gn;
      i = (o & ~(1 << 32 - Wt(o) - 1)).toString(32) + i, t = ":" + t + "R" + i, i = Di++, 0 < i && (t += "H" + i.toString(32)), t += ":";
    } else i = t0++, t = ":" + t + "r" + i.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, o0 = {
    readContext: _t,
    useCallback: ed,
    useContext: _t,
    useEffect: el,
    useImperativeHandle: Zf,
    useInsertionEffect: Xf,
    useLayoutEffect: qf,
    useMemo: td,
    useReducer: Ja,
    useRef: Yf,
    useState: function() {
      return Ja(Ni);
    },
    useDebugValue: tl,
    useDeferredValue: function(e) {
      var t = It();
      return nd(t, qe.memoizedState, e);
    },
    useTransition: function() {
      var e = Ja(Ni)[0], t = It().memoizedState;
      return [e, t];
    },
    useMutableSource: Bf,
    useSyncExternalStore: Uf,
    useId: rd,
    unstable_isNewReconciler: !1
  }, a0 = { readContext: _t, useCallback: ed, useContext: _t, useEffect: el, useImperativeHandle: Zf, useInsertionEffect: Xf, useLayoutEffect: qf, useMemo: td, useReducer: Za, useRef: Yf, useState: function() {
    return Za(Ni);
  }, useDebugValue: tl, useDeferredValue: function(e) {
    var t = It();
    return qe === null ? t.memoizedState = e : nd(t, qe.memoizedState, e);
  }, useTransition: function() {
    var e = Za(Ni)[0], t = It().memoizedState;
    return [e, t];
  }, useMutableSource: Bf, useSyncExternalStore: Uf, useId: rd, unstable_isNewReconciler: !1 };
  function $t(e, t) {
    if (e && e.defaultProps) {
      t = H({}, t), e = e.defaultProps;
      for (var i in e) t[i] === void 0 && (t[i] = e[i]);
      return t;
    }
    return t;
  }
  function nl(e, t, i, o) {
    t = e.memoizedState, i = i(o, t), i = i == null ? t : H({}, t, i), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
  }
  var $s = { isMounted: function(e) {
    return (e = e._reactInternals) ? Qn(e) === e : !1;
  }, enqueueSetState: function(e, t, i) {
    e = e._reactInternals;
    var o = mt(), l = Un(e), c = xn(o, l);
    c.payload = t, i != null && (c.callback = i), t = Fn(e, c, l), t !== null && (Yt(t, e, l, o), Fs(t, e, l));
  }, enqueueReplaceState: function(e, t, i) {
    e = e._reactInternals;
    var o = mt(), l = Un(e), c = xn(o, l);
    c.tag = 1, c.payload = t, i != null && (c.callback = i), t = Fn(e, c, l), t !== null && (Yt(t, e, l, o), Fs(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var i = mt(), o = Un(e), l = xn(i, o);
    l.tag = 2, t != null && (l.callback = t), t = Fn(e, l, o), t !== null && (Yt(t, e, o, i), Fs(t, e, o));
  } };
  function ad(e, t, i, o, l, c, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(o, c, p) : t.prototype && t.prototype.isPureReactComponent ? !wi(i, o) || !wi(l, c) : !0;
  }
  function ld(e, t, i) {
    var o = !1, l = Vn, c = t.contextType;
    return typeof c == "object" && c !== null ? c = _t(c) : (l = wt(t) ? qn : ct.current, o = t.contextTypes, c = (o = o != null) ? Rr(e, l) : Vn), t = new t(i, c), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = $s, e.stateNode = t, t._reactInternals = e, o && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = c), t;
  }
  function ud(e, t, i, o) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(i, o), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(i, o), t.state !== e && $s.enqueueReplaceState(t, t.state, null);
  }
  function rl(e, t, i, o) {
    var l = e.stateNode;
    l.props = i, l.state = e.memoizedState, l.refs = {}, Ha(e);
    var c = t.contextType;
    typeof c == "object" && c !== null ? l.context = _t(c) : (c = wt(t) ? qn : ct.current, l.context = Rr(e, c)), l.state = e.memoizedState, c = t.getDerivedStateFromProps, typeof c == "function" && (nl(e, t, c, i), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && $s.enqueueReplaceState(l, l.state, null), zs(e, i, l, o), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Fr(e, t) {
    try {
      var i = "", o = t;
      do
        i += ye(o), o = o.return;
      while (o);
      var l = i;
    } catch (c) {
      l = `
Error generating stack: ` + c.message + `
` + c.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function il(e, t, i) {
    return { value: e, source: null, stack: i ?? null, digest: t ?? null };
  }
  function sl(e, t) {
    try {
      console.error(t.value);
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  var l0 = typeof WeakMap == "function" ? WeakMap : Map;
  function cd(e, t, i) {
    i = xn(-1, i), i.tag = 3, i.payload = { element: null };
    var o = t.value;
    return i.callback = function() {
      Js || (Js = !0, wl = o), sl(e, t);
    }, i;
  }
  function fd(e, t, i) {
    i = xn(-1, i), i.tag = 3;
    var o = e.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var l = t.value;
      i.payload = function() {
        return o(l);
      }, i.callback = function() {
        sl(e, t);
      };
    }
    var c = e.stateNode;
    return c !== null && typeof c.componentDidCatch == "function" && (i.callback = function() {
      sl(e, t), typeof o != "function" && (On === null ? On = /* @__PURE__ */ new Set([this]) : On.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), i;
  }
  function dd(e, t, i) {
    var o = e.pingCache;
    if (o === null) {
      o = e.pingCache = new l0();
      var l = /* @__PURE__ */ new Set();
      o.set(t, l);
    } else l = o.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), o.set(t, l));
    l.has(i) || (l.add(i), e = k0.bind(null, e, t, i), t.then(e, e));
  }
  function hd(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function pd(e, t, i, o, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, i.flags |= 131072, i.flags &= -52805, i.tag === 1 && (i.alternate === null ? i.tag = 17 : (t = xn(-1, 1), t.tag = 2, Fn(i, t, 1))), i.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var u0 = U.ReactCurrentOwner, St = !1;
  function pt(e, t, i, o) {
    t.child = e === null ? Vf(t, null, i, o) : Nr(t, e.child, i, o);
  }
  function md(e, t, i, o, l) {
    i = i.render;
    var c = t.ref;
    return _r(t, l), o = Xa(e, t, i, o, c, l), i = qa(), e !== null && !St ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, wn(e, t, l)) : (We && i && Na(t), t.flags |= 1, pt(e, t, o, l), t.child);
  }
  function gd(e, t, i, o, l) {
    if (e === null) {
      var c = i.type;
      return typeof c == "function" && !Al(c) && c.defaultProps === void 0 && i.compare === null && i.defaultProps === void 0 ? (t.tag = 15, t.type = c, yd(e, t, c, o, l)) : (e = io(i.type, null, o, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, (e.lanes & l) === 0) {
      var p = c.memoizedProps;
      if (i = i.compare, i = i !== null ? i : wi, i(p, o) && e.ref === t.ref) return wn(e, t, l);
    }
    return t.flags |= 1, e = Hn(c, o), e.ref = t.ref, e.return = t, t.child = e;
  }
  function yd(e, t, i, o, l) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (wi(c, o) && e.ref === t.ref) if (St = !1, t.pendingProps = o = c, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (St = !0);
      else return t.lanes = e.lanes, wn(e, t, l);
    }
    return ol(e, t, i, o, l);
  }
  function vd(e, t, i) {
    var o = t.pendingProps, l = o.children, c = e !== null ? e.memoizedState : null;
    if (o.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ze(Or, Rt), Rt |= i;
    else {
      if ((i & 1073741824) === 0) return e = c !== null ? c.baseLanes | i : i, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ze(Or, Rt), Rt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, o = c !== null ? c.baseLanes : i, ze(Or, Rt), Rt |= o;
    }
    else c !== null ? (o = c.baseLanes | i, t.memoizedState = null) : o = i, ze(Or, Rt), Rt |= o;
    return pt(e, t, l, i), t.child;
  }
  function xd(e, t) {
    var i = t.ref;
    (e === null && i !== null || e !== null && e.ref !== i) && (t.flags |= 512, t.flags |= 2097152);
  }
  function ol(e, t, i, o, l) {
    var c = wt(i) ? qn : ct.current;
    return c = Rr(t, c), _r(t, l), i = Xa(e, t, i, o, c, l), o = qa(), e !== null && !St ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, wn(e, t, l)) : (We && o && Na(t), t.flags |= 1, pt(e, t, i, l), t.child);
  }
  function wd(e, t, i, o, l) {
    if (wt(i)) {
      var c = !0;
      Rs(t);
    } else c = !1;
    if (_r(t, l), t.stateNode === null) Gs(e, t), ld(t, i, o), rl(t, i, o, l), o = !0;
    else if (e === null) {
      var p = t.stateNode, w = t.memoizedProps;
      p.props = w;
      var k = p.context, M = i.contextType;
      typeof M == "object" && M !== null ? M = _t(M) : (M = wt(i) ? qn : ct.current, M = Rr(t, M));
      var _ = i.getDerivedStateFromProps, I = typeof _ == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      I || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (w !== o || k !== M) && ud(t, p, o, M), In = !1;
      var V = t.memoizedState;
      p.state = V, zs(t, o, p, l), k = t.memoizedState, w !== o || V !== k || xt.current || In ? (typeof _ == "function" && (nl(t, i, _, o), k = t.memoizedState), (w = In || ad(t, i, w, o, V, k, M)) ? (I || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = o, t.memoizedState = k), p.props = o, p.state = k, p.context = M, o = w) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), o = !1);
    } else {
      p = t.stateNode, If(e, t), w = t.memoizedProps, M = t.type === t.elementType ? w : $t(t.type, w), p.props = M, I = t.pendingProps, V = p.context, k = i.contextType, typeof k == "object" && k !== null ? k = _t(k) : (k = wt(i) ? qn : ct.current, k = Rr(t, k));
      var Y = i.getDerivedStateFromProps;
      (_ = typeof Y == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (w !== I || V !== k) && ud(t, p, o, k), In = !1, V = t.memoizedState, p.state = V, zs(t, o, p, l);
      var J = t.memoizedState;
      w !== I || V !== J || xt.current || In ? (typeof Y == "function" && (nl(t, i, Y, o), J = t.memoizedState), (M = In || ad(t, i, M, o, V, J, k) || !1) ? (_ || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(o, J, k), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(o, J, k)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || w === e.memoizedProps && V === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || w === e.memoizedProps && V === e.memoizedState || (t.flags |= 1024), t.memoizedProps = o, t.memoizedState = J), p.props = o, p.state = J, p.context = k, o = M) : (typeof p.componentDidUpdate != "function" || w === e.memoizedProps && V === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || w === e.memoizedProps && V === e.memoizedState || (t.flags |= 1024), o = !1);
    }
    return al(e, t, i, o, c, l);
  }
  function al(e, t, i, o, l, c) {
    xd(e, t);
    var p = (t.flags & 128) !== 0;
    if (!o && !p) return l && Ef(t, i, !1), wn(e, t, c);
    o = t.stateNode, u0.current = t;
    var w = p && typeof i.getDerivedStateFromError != "function" ? null : o.render();
    return t.flags |= 1, e !== null && p ? (t.child = Nr(t, e.child, null, c), t.child = Nr(t, null, w, c)) : pt(e, t, w, c), t.memoizedState = o.state, l && Ef(t, i, !0), t.child;
  }
  function Sd(e) {
    var t = e.stateNode;
    t.pendingContext ? Pf(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Pf(e, t.context, !1), ba(e, t.containerInfo);
  }
  function kd(e, t, i, o, l) {
    return Dr(), Fa(l), t.flags |= 256, pt(e, t, i, o), t.child;
  }
  var ll = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ul(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Pd(e, t, i) {
    var o = t.pendingProps, l = He.current, c = !1, p = (t.flags & 128) !== 0, w;
    if ((w = p) || (w = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), w ? (c = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ze(He, l & 1), e === null)
      return Ia(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = o.children, e = o.fallback, c ? (o = t.mode, c = t.child, p = { mode: "hidden", children: p }, (o & 1) === 0 && c !== null ? (c.childLanes = 0, c.pendingProps = p) : c = so(p, o, 0, null), e = ar(e, o, i, null), c.return = t, e.return = t, c.sibling = e, t.child = c, t.child.memoizedState = ul(i), t.memoizedState = ll, e) : cl(t, p));
    if (l = e.memoizedState, l !== null && (w = l.dehydrated, w !== null)) return c0(e, t, p, o, w, l, i);
    if (c) {
      c = o.fallback, p = t.mode, l = e.child, w = l.sibling;
      var k = { mode: "hidden", children: o.children };
      return (p & 1) === 0 && t.child !== l ? (o = t.child, o.childLanes = 0, o.pendingProps = k, t.deletions = null) : (o = Hn(l, k), o.subtreeFlags = l.subtreeFlags & 14680064), w !== null ? c = Hn(w, c) : (c = ar(c, p, i, null), c.flags |= 2), c.return = t, o.return = t, o.sibling = c, t.child = o, o = c, c = t.child, p = e.child.memoizedState, p = p === null ? ul(i) : { baseLanes: p.baseLanes | i, cachePool: null, transitions: p.transitions }, c.memoizedState = p, c.childLanes = e.childLanes & ~i, t.memoizedState = ll, o;
    }
    return c = e.child, e = c.sibling, o = Hn(c, { mode: "visible", children: o.children }), (t.mode & 1) === 0 && (o.lanes = i), o.return = t, o.sibling = null, e !== null && (i = t.deletions, i === null ? (t.deletions = [e], t.flags |= 16) : i.push(e)), t.child = o, t.memoizedState = null, o;
  }
  function cl(e, t) {
    return t = so({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Ks(e, t, i, o) {
    return o !== null && Fa(o), Nr(t, e.child, null, i), e = cl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function c0(e, t, i, o, l, c, p) {
    if (i)
      return t.flags & 256 ? (t.flags &= -257, o = il(Error(s(422))), Ks(e, t, p, o)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (c = o.fallback, l = t.mode, o = so({ mode: "visible", children: o.children }, l, 0, null), c = ar(c, l, p, null), c.flags |= 2, o.return = t, c.return = t, o.sibling = c, t.child = o, (t.mode & 1) !== 0 && Nr(t, e.child, null, p), t.child.memoizedState = ul(p), t.memoizedState = ll, c);
    if ((t.mode & 1) === 0) return Ks(e, t, p, null);
    if (l.data === "$!") {
      if (o = l.nextSibling && l.nextSibling.dataset, o) var w = o.dgst;
      return o = w, c = Error(s(419)), o = il(c, o, void 0), Ks(e, t, p, o);
    }
    if (w = (p & e.childLanes) !== 0, St || w) {
      if (o = rt, o !== null) {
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
        l = (l & (o.suspendedLanes | p)) !== 0 ? 0 : l, l !== 0 && l !== c.retryLane && (c.retryLane = l, vn(e, l), Yt(o, e, l, -1));
      }
      return Cl(), o = il(Error(s(421))), Ks(e, t, p, o);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = P0.bind(null, e), l._reactRetry = t, null) : (e = c.treeContext, Mt = Dn(l.nextSibling), At = t, We = !0, bt = null, e !== null && (Nt[Vt++] = gn, Nt[Vt++] = yn, Nt[Vt++] = Jn, gn = e.id, yn = e.overflow, Jn = t), t = cl(t, o.children), t.flags |= 4096, t);
  }
  function Td(e, t, i) {
    e.lanes |= t;
    var o = e.alternate;
    o !== null && (o.lanes |= t), Ua(e.return, t, i);
  }
  function fl(e, t, i, o, l) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: o, tail: i, tailMode: l } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = o, c.tail = i, c.tailMode = l);
  }
  function Ed(e, t, i) {
    var o = t.pendingProps, l = o.revealOrder, c = o.tail;
    if (pt(e, t, o.children, i), o = He.current, (o & 2) !== 0) o = o & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Td(e, i, t);
        else if (e.tag === 19) Td(e, i, t);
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
        for (i = t.child, l = null; i !== null; ) e = i.alternate, e !== null && Os(e) === null && (l = i), i = i.sibling;
        i = l, i === null ? (l = t.child, t.child = null) : (l = i.sibling, i.sibling = null), fl(t, !1, l, i, c);
        break;
      case "backwards":
        for (i = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Os(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = i, i = l, l = e;
        }
        fl(t, !0, i, null, c);
        break;
      case "together":
        fl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Gs(e, t) {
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
  function f0(e, t, i) {
    switch (t.tag) {
      case 3:
        Sd(t), Dr();
        break;
      case 5:
        Of(t);
        break;
      case 1:
        wt(t.type) && Rs(t);
        break;
      case 4:
        ba(t, t.stateNode.containerInfo);
        break;
      case 10:
        var o = t.type._context, l = t.memoizedProps.value;
        ze(_s, o._currentValue), o._currentValue = l;
        break;
      case 13:
        if (o = t.memoizedState, o !== null)
          return o.dehydrated !== null ? (ze(He, He.current & 1), t.flags |= 128, null) : (i & t.child.childLanes) !== 0 ? Pd(e, t, i) : (ze(He, He.current & 1), e = wn(e, t, i), e !== null ? e.sibling : null);
        ze(He, He.current & 1);
        break;
      case 19:
        if (o = (i & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (o) return Ed(e, t, i);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ze(He, He.current), o) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, vd(e, t, i);
    }
    return wn(e, t, i);
  }
  var Cd, dl, Ad, Md;
  Cd = function(e, t) {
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
  }, dl = function() {
  }, Ad = function(e, t, i, o) {
    var l = e.memoizedProps;
    if (l !== o) {
      e = t.stateNode, tr(on.current);
      var c = null;
      switch (i) {
        case "input":
          l = b(e, l), o = b(e, o), c = [];
          break;
        case "select":
          l = H({}, l, { value: void 0 }), o = H({}, o, { value: void 0 }), c = [];
          break;
        case "textarea":
          l = Yn(e, l), o = Yn(e, o), c = [];
          break;
        default:
          typeof l.onClick != "function" && typeof o.onClick == "function" && (e.onclick = Cs);
      }
      yr(i, o);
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
        else M === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, w = w ? w.__html : void 0, k != null && w !== k && (c = c || []).push(M, k)) : M === "children" ? typeof k != "string" && typeof k != "number" || (c = c || []).push(M, "" + k) : M !== "suppressContentEditableWarning" && M !== "suppressHydrationWarning" && (u.hasOwnProperty(M) ? (k != null && M === "onScroll" && Be("scroll", e), c || w === k || (c = [])) : (c = c || []).push(M, k));
      }
      i && (c = c || []).push("style", i);
      var M = c;
      (t.updateQueue = M) && (t.flags |= 4);
    }
  }, Md = function(e, t, i, o) {
    i !== o && (t.flags |= 4);
  };
  function _i(e, t) {
    if (!We) switch (e.tailMode) {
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
  function d0(e, t, i) {
    var o = t.pendingProps;
    switch (Va(t), t.tag) {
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
        return wt(t.type) && Ms(), dt(t), null;
      case 3:
        return o = t.stateNode, Ir(), Ue(xt), Ue(ct), Ga(), o.pendingContext && (o.context = o.pendingContext, o.pendingContext = null), (e === null || e.child === null) && (Ns(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, bt !== null && (Pl(bt), bt = null))), dl(e, t), dt(t), null;
      case 5:
        $a(t);
        var l = tr(ji.current);
        if (i = t.type, e !== null && t.stateNode != null) Ad(e, t, i, o, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!o) {
            if (t.stateNode === null) throw Error(s(166));
            return dt(t), null;
          }
          if (e = tr(on.current), Ns(t)) {
            o = t.stateNode, i = t.type;
            var c = t.memoizedProps;
            switch (o[sn] = t, o[Ei] = c, e = (t.mode & 1) !== 0, i) {
              case "dialog":
                Be("cancel", o), Be("close", o);
                break;
              case "iframe":
              case "object":
              case "embed":
                Be("load", o);
                break;
              case "video":
              case "audio":
                for (l = 0; l < ki.length; l++) Be(ki[l], o);
                break;
              case "source":
                Be("error", o);
                break;
              case "img":
              case "image":
              case "link":
                Be(
                  "error",
                  o
                ), Be("load", o);
                break;
              case "details":
                Be("toggle", o);
                break;
              case "input":
                se(o, c), Be("invalid", o);
                break;
              case "select":
                o._wrapperState = { wasMultiple: !!c.multiple }, Be("invalid", o);
                break;
              case "textarea":
                En(o, c), Be("invalid", o);
            }
            yr(i, c), l = null;
            for (var p in c) if (c.hasOwnProperty(p)) {
              var w = c[p];
              p === "children" ? typeof w == "string" ? o.textContent !== w && (c.suppressHydrationWarning !== !0 && Es(o.textContent, w, e), l = ["children", w]) : typeof w == "number" && o.textContent !== "" + w && (c.suppressHydrationWarning !== !0 && Es(
                o.textContent,
                w,
                e
              ), l = ["children", "" + w]) : u.hasOwnProperty(p) && w != null && p === "onScroll" && Be("scroll", o);
            }
            switch (i) {
              case "input":
                ue(o), et(o, c, !0);
                break;
              case "textarea":
                ue(o), ni(o);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof c.onClick == "function" && (o.onclick = Cs);
            }
            o = l, t.updateQueue = o, o !== null && (t.flags |= 4);
          } else {
            p = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = ri(i)), e === "http://www.w3.org/1999/xhtml" ? i === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof o.is == "string" ? e = p.createElement(i, { is: o.is }) : (e = p.createElement(i), i === "select" && (p = e, o.multiple ? p.multiple = !0 : o.size && (p.size = o.size))) : e = p.createElementNS(e, i), e[sn] = t, e[Ei] = o, Cd(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (p = Go(i, o), i) {
                case "dialog":
                  Be("cancel", e), Be("close", e), l = o;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Be("load", e), l = o;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < ki.length; l++) Be(ki[l], e);
                  l = o;
                  break;
                case "source":
                  Be("error", e), l = o;
                  break;
                case "img":
                case "image":
                case "link":
                  Be(
                    "error",
                    e
                  ), Be("load", e), l = o;
                  break;
                case "details":
                  Be("toggle", e), l = o;
                  break;
                case "input":
                  se(e, o), l = b(e, o), Be("invalid", e);
                  break;
                case "option":
                  l = o;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!o.multiple }, l = H({}, o, { value: void 0 }), Be("invalid", e);
                  break;
                case "textarea":
                  En(e, o), l = Yn(e, o), Be("invalid", e);
                  break;
                default:
                  l = o;
              }
              yr(i, l), w = l;
              for (c in w) if (w.hasOwnProperty(c)) {
                var k = w[c];
                c === "style" ? Ut(e, k) : c === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, k != null && de(e, k)) : c === "children" ? typeof k == "string" ? (i !== "textarea" || k !== "") && Ne(e, k) : typeof k == "number" && Ne(e, "" + k) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (u.hasOwnProperty(c) ? k != null && c === "onScroll" && Be("scroll", e) : k != null && O(e, c, k, p));
              }
              switch (i) {
                case "input":
                  ue(e), et(e, o, !1);
                  break;
                case "textarea":
                  ue(e), ni(e);
                  break;
                case "option":
                  o.value != null && e.setAttribute("value", "" + Se(o.value));
                  break;
                case "select":
                  e.multiple = !!o.multiple, c = o.value, c != null ? tn(e, !!o.multiple, c, !1) : o.defaultValue != null && tn(
                    e,
                    !!o.multiple,
                    o.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Cs);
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
        if (e && t.stateNode != null) Md(e, t, e.memoizedProps, o);
        else {
          if (typeof o != "string" && t.stateNode === null) throw Error(s(166));
          if (i = tr(ji.current), tr(on.current), Ns(t)) {
            if (o = t.stateNode, i = t.memoizedProps, o[sn] = t, (c = o.nodeValue !== i) && (e = At, e !== null)) switch (e.tag) {
              case 3:
                Es(o.nodeValue, i, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Es(o.nodeValue, i, (e.mode & 1) !== 0);
            }
            c && (t.flags |= 4);
          } else o = (i.nodeType === 9 ? i : i.ownerDocument).createTextNode(o), o[sn] = t, t.stateNode = o;
        }
        return dt(t), null;
      case 13:
        if (Ue(He), o = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (We && Mt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Lf(), Dr(), t.flags |= 98560, c = !1;
          else if (c = Ns(t), o !== null && o.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(s(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(s(317));
              c[sn] = t;
            } else Dr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            dt(t), c = !1;
          } else bt !== null && (Pl(bt), bt = null), c = !0;
          if (!c) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = i, t) : (o = o !== null, o !== (e !== null && e.memoizedState !== null) && o && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (He.current & 1) !== 0 ? Je === 0 && (Je = 3) : Cl())), t.updateQueue !== null && (t.flags |= 4), dt(t), null);
      case 4:
        return Ir(), dl(e, t), e === null && Pi(t.stateNode.containerInfo), dt(t), null;
      case 10:
        return Ba(t.type._context), dt(t), null;
      case 17:
        return wt(t.type) && Ms(), dt(t), null;
      case 19:
        if (Ue(He), c = t.memoizedState, c === null) return dt(t), null;
        if (o = (t.flags & 128) !== 0, p = c.rendering, p === null) if (o) _i(c, !1);
        else {
          if (Je !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = Os(e), p !== null) {
              for (t.flags |= 128, _i(c, !1), o = p.updateQueue, o !== null && (t.updateQueue = o, t.flags |= 4), t.subtreeFlags = 0, o = i, i = t.child; i !== null; ) c = i, e = o, c.flags &= 14680066, p = c.alternate, p === null ? (c.childLanes = 0, c.lanes = e, c.child = null, c.subtreeFlags = 0, c.memoizedProps = null, c.memoizedState = null, c.updateQueue = null, c.dependencies = null, c.stateNode = null) : (c.childLanes = p.childLanes, c.lanes = p.lanes, c.child = p.child, c.subtreeFlags = 0, c.deletions = null, c.memoizedProps = p.memoizedProps, c.memoizedState = p.memoizedState, c.updateQueue = p.updateQueue, c.type = p.type, e = p.dependencies, c.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), i = i.sibling;
              return ze(He, He.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          c.tail !== null && Ge() > Br && (t.flags |= 128, o = !0, _i(c, !1), t.lanes = 4194304);
        }
        else {
          if (!o) if (e = Os(p), e !== null) {
            if (t.flags |= 128, o = !0, i = e.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), _i(c, !0), c.tail === null && c.tailMode === "hidden" && !p.alternate && !We) return dt(t), null;
          } else 2 * Ge() - c.renderingStartTime > Br && i !== 1073741824 && (t.flags |= 128, o = !0, _i(c, !1), t.lanes = 4194304);
          c.isBackwards ? (p.sibling = t.child, t.child = p) : (i = c.last, i !== null ? i.sibling = p : t.child = p, c.last = p);
        }
        return c.tail !== null ? (t = c.tail, c.rendering = t, c.tail = t.sibling, c.renderingStartTime = Ge(), t.sibling = null, i = He.current, ze(He, o ? i & 1 | 2 : i & 1), t) : (dt(t), null);
      case 22:
      case 23:
        return El(), o = t.memoizedState !== null, e !== null && e.memoizedState !== null !== o && (t.flags |= 8192), o && (t.mode & 1) !== 0 ? (Rt & 1073741824) !== 0 && (dt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : dt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function h0(e, t) {
    switch (Va(t), t.tag) {
      case 1:
        return wt(t.type) && Ms(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Ir(), Ue(xt), Ue(ct), Ga(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return $a(t), null;
      case 13:
        if (Ue(He), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          Dr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ue(He), null;
      case 4:
        return Ir(), null;
      case 10:
        return Ba(t.type._context), null;
      case 22:
      case 23:
        return El(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Ys = !1, ht = !1, p0 = typeof WeakSet == "function" ? WeakSet : Set, X = null;
  function zr(e, t) {
    var i = e.ref;
    if (i !== null) if (typeof i == "function") try {
      i(null);
    } catch (o) {
      $e(e, t, o);
    }
    else i.current = null;
  }
  function hl(e, t, i) {
    try {
      i();
    } catch (o) {
      $e(e, t, o);
    }
  }
  var Rd = !1;
  function m0(e, t) {
    if (Ea = ps, e = af(), ya(e)) {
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
          var p = 0, w = -1, k = -1, M = 0, _ = 0, I = e, V = null;
          t: for (; ; ) {
            for (var Y; I !== i || l !== 0 && I.nodeType !== 3 || (w = p + l), I !== c || o !== 0 && I.nodeType !== 3 || (k = p + o), I.nodeType === 3 && (p += I.nodeValue.length), (Y = I.firstChild) !== null; )
              V = I, I = Y;
            for (; ; ) {
              if (I === e) break t;
              if (V === i && ++M === l && (w = p), V === c && ++_ === o && (k = p), (Y = I.nextSibling) !== null) break;
              I = V, V = I.parentNode;
            }
            I = Y;
          }
          i = w === -1 || k === -1 ? null : { start: w, end: k };
        } else i = null;
      }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (Ca = { focusedElem: e, selectionRange: i }, ps = !1, X = t; X !== null; ) if (t = X, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, X = e;
    else for (; X !== null; ) {
      t = X;
      try {
        var J = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (J !== null) {
              var te = J.memoizedProps, Ye = J.memoizedState, E = t.stateNode, P = E.getSnapshotBeforeUpdate(t.elementType === t.type ? te : $t(t.type, te), Ye);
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
        $e(t, t.return, B);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, X = e;
        break;
      }
      X = t.return;
    }
    return J = Rd, Rd = !1, J;
  }
  function Ii(e, t, i) {
    var o = t.updateQueue;
    if (o = o !== null ? o.lastEffect : null, o !== null) {
      var l = o = o.next;
      do {
        if ((l.tag & e) === e) {
          var c = l.destroy;
          l.destroy = void 0, c !== void 0 && hl(t, i, c);
        }
        l = l.next;
      } while (l !== o);
    }
  }
  function Qs(e, t) {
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
  function pl(e) {
    var t = e.ref;
    if (t !== null) {
      var i = e.stateNode;
      e.tag, e = i, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function jd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, jd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[sn], delete t[Ei], delete t[ja], delete t[qy], delete t[Jy])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Ld(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Dd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Ld(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ml(e, t, i) {
    var o = e.tag;
    if (o === 5 || o === 6) e = e.stateNode, t ? i.nodeType === 8 ? i.parentNode.insertBefore(e, t) : i.insertBefore(e, t) : (i.nodeType === 8 ? (t = i.parentNode, t.insertBefore(e, i)) : (t = i, t.appendChild(e)), i = i._reactRootContainer, i != null || t.onclick !== null || (t.onclick = Cs));
    else if (o !== 4 && (e = e.child, e !== null)) for (ml(e, t, i), e = e.sibling; e !== null; ) ml(e, t, i), e = e.sibling;
  }
  function gl(e, t, i) {
    var o = e.tag;
    if (o === 5 || o === 6) e = e.stateNode, t ? i.insertBefore(e, t) : i.appendChild(e);
    else if (o !== 4 && (e = e.child, e !== null)) for (gl(e, t, i), e = e.sibling; e !== null; ) gl(e, t, i), e = e.sibling;
  }
  var ot = null, Kt = !1;
  function zn(e, t, i) {
    for (i = i.child; i !== null; ) Nd(e, t, i), i = i.sibling;
  }
  function Nd(e, t, i) {
    if (rn && typeof rn.onCommitFiberUnmount == "function") try {
      rn.onCommitFiberUnmount(ls, i);
    } catch {
    }
    switch (i.tag) {
      case 5:
        ht || zr(i, t);
      case 6:
        var o = ot, l = Kt;
        ot = null, zn(e, t, i), ot = o, Kt = l, ot !== null && (Kt ? (e = ot, i = i.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(i) : e.removeChild(i)) : ot.removeChild(i.stateNode));
        break;
      case 18:
        ot !== null && (Kt ? (e = ot, i = i.stateNode, e.nodeType === 8 ? Ra(e.parentNode, i) : e.nodeType === 1 && Ra(e, i), pi(e)) : Ra(ot, i.stateNode));
        break;
      case 4:
        o = ot, l = Kt, ot = i.stateNode.containerInfo, Kt = !0, zn(e, t, i), ot = o, Kt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!ht && (o = i.updateQueue, o !== null && (o = o.lastEffect, o !== null))) {
          l = o = o.next;
          do {
            var c = l, p = c.destroy;
            c = c.tag, p !== void 0 && ((c & 2) !== 0 || (c & 4) !== 0) && hl(i, t, p), l = l.next;
          } while (l !== o);
        }
        zn(e, t, i);
        break;
      case 1:
        if (!ht && (zr(i, t), o = i.stateNode, typeof o.componentWillUnmount == "function")) try {
          o.props = i.memoizedProps, o.state = i.memoizedState, o.componentWillUnmount();
        } catch (w) {
          $e(i, t, w);
        }
        zn(e, t, i);
        break;
      case 21:
        zn(e, t, i);
        break;
      case 22:
        i.mode & 1 ? (ht = (o = ht) || i.memoizedState !== null, zn(e, t, i), ht = o) : zn(e, t, i);
        break;
      default:
        zn(e, t, i);
    }
  }
  function Vd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var i = e.stateNode;
      i === null && (i = e.stateNode = new p0()), t.forEach(function(o) {
        var l = T0.bind(null, e, o);
        i.has(o) || (i.add(o), o.then(l, l));
      });
    }
  }
  function Gt(e, t) {
    var i = t.deletions;
    if (i !== null) for (var o = 0; o < i.length; o++) {
      var l = i[o];
      try {
        var c = e, p = t, w = p;
        e: for (; w !== null; ) {
          switch (w.tag) {
            case 5:
              ot = w.stateNode, Kt = !1;
              break e;
            case 3:
              ot = w.stateNode.containerInfo, Kt = !0;
              break e;
            case 4:
              ot = w.stateNode.containerInfo, Kt = !0;
              break e;
          }
          w = w.return;
        }
        if (ot === null) throw Error(s(160));
        Nd(c, p, l), ot = null, Kt = !1;
        var k = l.alternate;
        k !== null && (k.return = null), l.return = null;
      } catch (M) {
        $e(l, t, M);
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
        if (Gt(t, e), ln(e), o & 4) {
          try {
            Ii(3, e, e.return), Qs(3, e);
          } catch (te) {
            $e(e, e.return, te);
          }
          try {
            Ii(5, e, e.return);
          } catch (te) {
            $e(e, e.return, te);
          }
        }
        break;
      case 1:
        Gt(t, e), ln(e), o & 512 && i !== null && zr(i, i.return);
        break;
      case 5:
        if (Gt(t, e), ln(e), o & 512 && i !== null && zr(i, i.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Ne(l, "");
          } catch (te) {
            $e(e, e.return, te);
          }
        }
        if (o & 4 && (l = e.stateNode, l != null)) {
          var c = e.memoizedProps, p = i !== null ? i.memoizedProps : c, w = e.type, k = e.updateQueue;
          if (e.updateQueue = null, k !== null) try {
            w === "input" && c.type === "radio" && c.name != null && Oe(l, c), Go(w, p);
            var M = Go(w, c);
            for (p = 0; p < k.length; p += 2) {
              var _ = k[p], I = k[p + 1];
              _ === "style" ? Ut(l, I) : _ === "dangerouslySetInnerHTML" ? de(l, I) : _ === "children" ? Ne(l, I) : O(l, _, I, M);
            }
            switch (w) {
              case "input":
                Fe(l, c);
                break;
              case "textarea":
                ti(l, c);
                break;
              case "select":
                var V = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!c.multiple;
                var Y = c.value;
                Y != null ? tn(l, !!c.multiple, Y, !1) : V !== !!c.multiple && (c.defaultValue != null ? tn(
                  l,
                  !!c.multiple,
                  c.defaultValue,
                  !0
                ) : tn(l, !!c.multiple, c.multiple ? [] : "", !1));
            }
            l[Ei] = c;
          } catch (te) {
            $e(e, e.return, te);
          }
        }
        break;
      case 6:
        if (Gt(t, e), ln(e), o & 4) {
          if (e.stateNode === null) throw Error(s(162));
          l = e.stateNode, c = e.memoizedProps;
          try {
            l.nodeValue = c;
          } catch (te) {
            $e(e, e.return, te);
          }
        }
        break;
      case 3:
        if (Gt(t, e), ln(e), o & 4 && i !== null && i.memoizedState.isDehydrated) try {
          pi(t.containerInfo);
        } catch (te) {
          $e(e, e.return, te);
        }
        break;
      case 4:
        Gt(t, e), ln(e);
        break;
      case 13:
        Gt(t, e), ln(e), l = e.child, l.flags & 8192 && (c = l.memoizedState !== null, l.stateNode.isHidden = c, !c || l.alternate !== null && l.alternate.memoizedState !== null || (xl = Ge())), o & 4 && Vd(e);
        break;
      case 22:
        if (_ = i !== null && i.memoizedState !== null, e.mode & 1 ? (ht = (M = ht) || _, Gt(t, e), ht = M) : Gt(t, e), ln(e), o & 8192) {
          if (M = e.memoizedState !== null, (e.stateNode.isHidden = M) && !_ && (e.mode & 1) !== 0) for (X = e, _ = e.child; _ !== null; ) {
            for (I = X = _; X !== null; ) {
              switch (V = X, Y = V.child, V.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Ii(4, V, V.return);
                  break;
                case 1:
                  zr(V, V.return);
                  var J = V.stateNode;
                  if (typeof J.componentWillUnmount == "function") {
                    o = V, i = V.return;
                    try {
                      t = o, J.props = t.memoizedProps, J.state = t.memoizedState, J.componentWillUnmount();
                    } catch (te) {
                      $e(o, i, te);
                    }
                  }
                  break;
                case 5:
                  zr(V, V.return);
                  break;
                case 22:
                  if (V.memoizedState !== null) {
                    zd(I);
                    continue;
                  }
              }
              Y !== null ? (Y.return = V, X = Y) : zd(I);
            }
            _ = _.sibling;
          }
          e: for (_ = null, I = e; ; ) {
            if (I.tag === 5) {
              if (_ === null) {
                _ = I;
                try {
                  l = I.stateNode, M ? (c = l.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none") : (w = I.stateNode, k = I.memoizedProps.style, p = k != null && k.hasOwnProperty("display") ? k.display : null, w.style.display = Dt("display", p));
                } catch (te) {
                  $e(e, e.return, te);
                }
              }
            } else if (I.tag === 6) {
              if (_ === null) try {
                I.stateNode.nodeValue = M ? "" : I.memoizedProps;
              } catch (te) {
                $e(e, e.return, te);
              }
            } else if ((I.tag !== 22 && I.tag !== 23 || I.memoizedState === null || I === e) && I.child !== null) {
              I.child.return = I, I = I.child;
              continue;
            }
            if (I === e) break e;
            for (; I.sibling === null; ) {
              if (I.return === null || I.return === e) break e;
              _ === I && (_ = null), I = I.return;
            }
            _ === I && (_ = null), I.sibling.return = I.return, I = I.sibling;
          }
        }
        break;
      case 19:
        Gt(t, e), ln(e), o & 4 && Vd(e);
        break;
      case 21:
        break;
      default:
        Gt(
          t,
          e
        ), ln(e);
    }
  }
  function ln(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var i = e.return; i !== null; ) {
            if (Ld(i)) {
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
            o.flags & 32 && (Ne(l, ""), o.flags &= -33);
            var c = Dd(e);
            gl(e, c, l);
            break;
          case 3:
          case 4:
            var p = o.stateNode.containerInfo, w = Dd(e);
            ml(e, w, p);
            break;
          default:
            throw Error(s(161));
        }
      } catch (k) {
        $e(e, e.return, k);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function g0(e, t, i) {
    X = e, Id(e);
  }
  function Id(e, t, i) {
    for (var o = (e.mode & 1) !== 0; X !== null; ) {
      var l = X, c = l.child;
      if (l.tag === 22 && o) {
        var p = l.memoizedState !== null || Ys;
        if (!p) {
          var w = l.alternate, k = w !== null && w.memoizedState !== null || ht;
          w = Ys;
          var M = ht;
          if (Ys = p, (ht = k) && !M) for (X = l; X !== null; ) p = X, k = p.child, p.tag === 22 && p.memoizedState !== null ? Od(l) : k !== null ? (k.return = p, X = k) : Od(l);
          for (; c !== null; ) X = c, Id(c), c = c.sibling;
          X = l, Ys = w, ht = M;
        }
        Fd(e);
      } else (l.subtreeFlags & 8772) !== 0 && c !== null ? (c.return = l, X = c) : Fd(e);
    }
  }
  function Fd(e) {
    for (; X !== null; ) {
      var t = X;
      if ((t.flags & 8772) !== 0) {
        var i = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              ht || Qs(5, t);
              break;
            case 1:
              var o = t.stateNode;
              if (t.flags & 4 && !ht) if (i === null) o.componentDidMount();
              else {
                var l = t.elementType === t.type ? i.memoizedProps : $t(t.type, i.memoizedProps);
                o.componentDidUpdate(l, i.memoizedState, o.__reactInternalSnapshotBeforeUpdate);
              }
              var c = t.updateQueue;
              c !== null && zf(t, c, o);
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
                zf(t, p, i);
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
                  var _ = M.memoizedState;
                  if (_ !== null) {
                    var I = _.dehydrated;
                    I !== null && pi(I);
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
          ht || t.flags & 512 && pl(t);
        } catch (V) {
          $e(t, t.return, V);
        }
      }
      if (t === e) {
        X = null;
        break;
      }
      if (i = t.sibling, i !== null) {
        i.return = t.return, X = i;
        break;
      }
      X = t.return;
    }
  }
  function zd(e) {
    for (; X !== null; ) {
      var t = X;
      if (t === e) {
        X = null;
        break;
      }
      var i = t.sibling;
      if (i !== null) {
        i.return = t.return, X = i;
        break;
      }
      X = t.return;
    }
  }
  function Od(e) {
    for (; X !== null; ) {
      var t = X;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var i = t.return;
            try {
              Qs(4, t);
            } catch (k) {
              $e(t, i, k);
            }
            break;
          case 1:
            var o = t.stateNode;
            if (typeof o.componentDidMount == "function") {
              var l = t.return;
              try {
                o.componentDidMount();
              } catch (k) {
                $e(t, l, k);
              }
            }
            var c = t.return;
            try {
              pl(t);
            } catch (k) {
              $e(t, c, k);
            }
            break;
          case 5:
            var p = t.return;
            try {
              pl(t);
            } catch (k) {
              $e(t, p, k);
            }
        }
      } catch (k) {
        $e(t, t.return, k);
      }
      if (t === e) {
        X = null;
        break;
      }
      var w = t.sibling;
      if (w !== null) {
        w.return = t.return, X = w;
        break;
      }
      X = t.return;
    }
  }
  var y0 = Math.ceil, Xs = U.ReactCurrentDispatcher, yl = U.ReactCurrentOwner, Ft = U.ReactCurrentBatchConfig, Pe = 0, rt = null, Qe = null, at = 0, Rt = 0, Or = Nn(0), Je = 0, Fi = null, rr = 0, qs = 0, vl = 0, zi = null, kt = null, xl = 0, Br = 1 / 0, Sn = null, Js = !1, wl = null, On = null, Zs = !1, Bn = null, eo = 0, Oi = 0, Sl = null, to = -1, no = 0;
  function mt() {
    return (Pe & 6) !== 0 ? Ge() : to !== -1 ? to : to = Ge();
  }
  function Un(e) {
    return (e.mode & 1) === 0 ? 1 : (Pe & 2) !== 0 && at !== 0 ? at & -at : e0.transition !== null ? (no === 0 && (no = Lc()), no) : (e = Ve, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Bc(e.type)), e);
  }
  function Yt(e, t, i, o) {
    if (50 < Oi) throw Oi = 0, Sl = null, Error(s(185));
    ui(e, i, o), ((Pe & 2) === 0 || e !== rt) && (e === rt && ((Pe & 2) === 0 && (qs |= i), Je === 4 && Wn(e, at)), Pt(e, o), i === 1 && Pe === 0 && (t.mode & 1) === 0 && (Br = Ge() + 500, js && _n()));
  }
  function Pt(e, t) {
    var i = e.callbackNode;
    ey(e, t);
    var o = fs(e, e === rt ? at : 0);
    if (o === 0) i !== null && Mc(i), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = o & -o, e.callbackPriority !== t) {
      if (i != null && Mc(i), t === 1) e.tag === 0 ? Zy(Ud.bind(null, e)) : Cf(Ud.bind(null, e)), Qy(function() {
        (Pe & 6) === 0 && _n();
      }), i = null;
      else {
        switch (Dc(o)) {
          case 1:
            i = ea;
            break;
          case 4:
            i = Rc;
            break;
          case 16:
            i = as;
            break;
          case 536870912:
            i = jc;
            break;
          default:
            i = as;
        }
        i = Qd(i, Bd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = i;
    }
  }
  function Bd(e, t) {
    if (to = -1, no = 0, (Pe & 6) !== 0) throw Error(s(327));
    var i = e.callbackNode;
    if (Ur() && e.callbackNode !== i) return null;
    var o = fs(e, e === rt ? at : 0);
    if (o === 0) return null;
    if ((o & 30) !== 0 || (o & e.expiredLanes) !== 0 || t) t = ro(e, o);
    else {
      t = o;
      var l = Pe;
      Pe |= 2;
      var c = Hd();
      (rt !== e || at !== t) && (Sn = null, Br = Ge() + 500, sr(e, t));
      do
        try {
          w0();
          break;
        } catch (w) {
          Wd(e, w);
        }
      while (!0);
      Oa(), Xs.current = c, Pe = l, Qe !== null ? t = 0 : (rt = null, at = 0, t = Je);
    }
    if (t !== 0) {
      if (t === 2 && (l = ta(e), l !== 0 && (o = l, t = kl(e, l))), t === 1) throw i = Fi, sr(e, 0), Wn(e, o), Pt(e, Ge()), i;
      if (t === 6) Wn(e, o);
      else {
        if (l = e.current.alternate, (o & 30) === 0 && !v0(l) && (t = ro(e, o), t === 2 && (c = ta(e), c !== 0 && (o = c, t = kl(e, c))), t === 1)) throw i = Fi, sr(e, 0), Wn(e, o), Pt(e, Ge()), i;
        switch (e.finishedWork = l, e.finishedLanes = o, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            or(e, kt, Sn);
            break;
          case 3:
            if (Wn(e, o), (o & 130023424) === o && (t = xl + 500 - Ge(), 10 < t)) {
              if (fs(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & o) !== o) {
                mt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Ma(or.bind(null, e, kt, Sn), t);
              break;
            }
            or(e, kt, Sn);
            break;
          case 4:
            if (Wn(e, o), (o & 4194240) === o) break;
            for (t = e.eventTimes, l = -1; 0 < o; ) {
              var p = 31 - Wt(o);
              c = 1 << p, p = t[p], p > l && (l = p), o &= ~c;
            }
            if (o = l, o = Ge() - o, o = (120 > o ? 120 : 480 > o ? 480 : 1080 > o ? 1080 : 1920 > o ? 1920 : 3e3 > o ? 3e3 : 4320 > o ? 4320 : 1960 * y0(o / 1960)) - o, 10 < o) {
              e.timeoutHandle = Ma(or.bind(null, e, kt, Sn), o);
              break;
            }
            or(e, kt, Sn);
            break;
          case 5:
            or(e, kt, Sn);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return Pt(e, Ge()), e.callbackNode === i ? Bd.bind(null, e) : null;
  }
  function kl(e, t) {
    var i = zi;
    return e.current.memoizedState.isDehydrated && (sr(e, t).flags |= 256), e = ro(e, t), e !== 2 && (t = kt, kt = i, t !== null && Pl(t)), e;
  }
  function Pl(e) {
    kt === null ? kt = e : kt.push.apply(kt, e);
  }
  function v0(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var i = t.updateQueue;
        if (i !== null && (i = i.stores, i !== null)) for (var o = 0; o < i.length; o++) {
          var l = i[o], c = l.getSnapshot;
          l = l.value;
          try {
            if (!Ht(c(), l)) return !1;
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
  function Wn(e, t) {
    for (t &= ~vl, t &= ~qs, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var i = 31 - Wt(t), o = 1 << i;
      e[i] = -1, t &= ~o;
    }
  }
  function Ud(e) {
    if ((Pe & 6) !== 0) throw Error(s(327));
    Ur();
    var t = fs(e, 0);
    if ((t & 1) === 0) return Pt(e, Ge()), null;
    var i = ro(e, t);
    if (e.tag !== 0 && i === 2) {
      var o = ta(e);
      o !== 0 && (t = o, i = kl(e, o));
    }
    if (i === 1) throw i = Fi, sr(e, 0), Wn(e, t), Pt(e, Ge()), i;
    if (i === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, or(e, kt, Sn), Pt(e, Ge()), null;
  }
  function Tl(e, t) {
    var i = Pe;
    Pe |= 1;
    try {
      return e(t);
    } finally {
      Pe = i, Pe === 0 && (Br = Ge() + 500, js && _n());
    }
  }
  function ir(e) {
    Bn !== null && Bn.tag === 0 && (Pe & 6) === 0 && Ur();
    var t = Pe;
    Pe |= 1;
    var i = Ft.transition, o = Ve;
    try {
      if (Ft.transition = null, Ve = 1, e) return e();
    } finally {
      Ve = o, Ft.transition = i, Pe = t, (Pe & 6) === 0 && _n();
    }
  }
  function El() {
    Rt = Or.current, Ue(Or);
  }
  function sr(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var i = e.timeoutHandle;
    if (i !== -1 && (e.timeoutHandle = -1, Yy(i)), Qe !== null) for (i = Qe.return; i !== null; ) {
      var o = i;
      switch (Va(o), o.tag) {
        case 1:
          o = o.type.childContextTypes, o != null && Ms();
          break;
        case 3:
          Ir(), Ue(xt), Ue(ct), Ga();
          break;
        case 5:
          $a(o);
          break;
        case 4:
          Ir();
          break;
        case 13:
          Ue(He);
          break;
        case 19:
          Ue(He);
          break;
        case 10:
          Ba(o.type._context);
          break;
        case 22:
        case 23:
          El();
      }
      i = i.return;
    }
    if (rt = e, Qe = e = Hn(e.current, null), at = Rt = t, Je = 0, Fi = null, vl = qs = rr = 0, kt = zi = null, er !== null) {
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
        if (Oa(), Bs.current = bs, Us) {
          for (var o = be.memoizedState; o !== null; ) {
            var l = o.queue;
            l !== null && (l.pending = null), o = o.next;
          }
          Us = !1;
        }
        if (nr = 0, nt = qe = be = null, Li = !1, Di = 0, yl.current = null, i === null || i.return === null) {
          Je = 1, Fi = t, Qe = null;
          break;
        }
        e: {
          var c = e, p = i.return, w = i, k = t;
          if (t = at, w.flags |= 32768, k !== null && typeof k == "object" && typeof k.then == "function") {
            var M = k, _ = w, I = _.tag;
            if ((_.mode & 1) === 0 && (I === 0 || I === 11 || I === 15)) {
              var V = _.alternate;
              V ? (_.updateQueue = V.updateQueue, _.memoizedState = V.memoizedState, _.lanes = V.lanes) : (_.updateQueue = null, _.memoizedState = null);
            }
            var Y = hd(p);
            if (Y !== null) {
              Y.flags &= -257, pd(Y, p, w, c, t), Y.mode & 1 && dd(c, M, t), t = Y, k = M;
              var J = t.updateQueue;
              if (J === null) {
                var te = /* @__PURE__ */ new Set();
                te.add(k), t.updateQueue = te;
              } else J.add(k);
              break e;
            } else {
              if ((t & 1) === 0) {
                dd(c, M, t), Cl();
                break e;
              }
              k = Error(s(426));
            }
          } else if (We && w.mode & 1) {
            var Ye = hd(p);
            if (Ye !== null) {
              (Ye.flags & 65536) === 0 && (Ye.flags |= 256), pd(Ye, p, w, c, t), Fa(Fr(k, w));
              break e;
            }
          }
          c = k = Fr(k, w), Je !== 4 && (Je = 2), zi === null ? zi = [c] : zi.push(c), c = p;
          do {
            switch (c.tag) {
              case 3:
                c.flags |= 65536, t &= -t, c.lanes |= t;
                var E = cd(c, k, t);
                Ff(c, E);
                break e;
              case 1:
                w = k;
                var P = c.type, C = c.stateNode;
                if ((c.flags & 128) === 0 && (typeof P.getDerivedStateFromError == "function" || C !== null && typeof C.componentDidCatch == "function" && (On === null || !On.has(C)))) {
                  c.flags |= 65536, t &= -t, c.lanes |= t;
                  var B = fd(c, w, t);
                  Ff(c, B);
                  break e;
                }
            }
            c = c.return;
          } while (c !== null);
        }
        $d(i);
      } catch (ne) {
        t = ne, Qe === i && i !== null && (Qe = i = i.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Hd() {
    var e = Xs.current;
    return Xs.current = bs, e === null ? bs : e;
  }
  function Cl() {
    (Je === 0 || Je === 3 || Je === 2) && (Je = 4), rt === null || (rr & 268435455) === 0 && (qs & 268435455) === 0 || Wn(rt, at);
  }
  function ro(e, t) {
    var i = Pe;
    Pe |= 2;
    var o = Hd();
    (rt !== e || at !== t) && (Sn = null, sr(e, t));
    do
      try {
        x0();
        break;
      } catch (l) {
        Wd(e, l);
      }
    while (!0);
    if (Oa(), Pe = i, Xs.current = o, Qe !== null) throw Error(s(261));
    return rt = null, at = 0, Je;
  }
  function x0() {
    for (; Qe !== null; ) bd(Qe);
  }
  function w0() {
    for (; Qe !== null && !$g(); ) bd(Qe);
  }
  function bd(e) {
    var t = Yd(e.alternate, e, Rt);
    e.memoizedProps = e.pendingProps, t === null ? $d(e) : Qe = t, yl.current = null;
  }
  function $d(e) {
    var t = e;
    do {
      var i = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (i = d0(i, t, Rt), i !== null) {
          Qe = i;
          return;
        }
      } else {
        if (i = h0(i, t), i !== null) {
          i.flags &= 32767, Qe = i;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Je = 6, Qe = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Qe = t;
        return;
      }
      Qe = t = e;
    } while (t !== null);
    Je === 0 && (Je = 5);
  }
  function or(e, t, i) {
    var o = Ve, l = Ft.transition;
    try {
      Ft.transition = null, Ve = 1, S0(e, t, i, o);
    } finally {
      Ft.transition = l, Ve = o;
    }
    return null;
  }
  function S0(e, t, i, o) {
    do
      Ur();
    while (Bn !== null);
    if ((Pe & 6) !== 0) throw Error(s(327));
    i = e.finishedWork;
    var l = e.finishedLanes;
    if (i === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, i === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var c = i.lanes | i.childLanes;
    if (ty(e, c), e === rt && (Qe = rt = null, at = 0), (i.subtreeFlags & 2064) === 0 && (i.flags & 2064) === 0 || Zs || (Zs = !0, Qd(as, function() {
      return Ur(), null;
    })), c = (i.flags & 15990) !== 0, (i.subtreeFlags & 15990) !== 0 || c) {
      c = Ft.transition, Ft.transition = null;
      var p = Ve;
      Ve = 1;
      var w = Pe;
      Pe |= 4, yl.current = null, m0(e, i), _d(i, e), Uy(Ca), ps = !!Ea, Ca = Ea = null, e.current = i, g0(i), Kg(), Pe = w, Ve = p, Ft.transition = c;
    } else e.current = i;
    if (Zs && (Zs = !1, Bn = e, eo = l), c = e.pendingLanes, c === 0 && (On = null), Qg(i.stateNode), Pt(e, Ge()), t !== null) for (o = e.onRecoverableError, i = 0; i < t.length; i++) l = t[i], o(l.value, { componentStack: l.stack, digest: l.digest });
    if (Js) throw Js = !1, e = wl, wl = null, e;
    return (eo & 1) !== 0 && e.tag !== 0 && Ur(), c = e.pendingLanes, (c & 1) !== 0 ? e === Sl ? Oi++ : (Oi = 0, Sl = e) : Oi = 0, _n(), null;
  }
  function Ur() {
    if (Bn !== null) {
      var e = Dc(eo), t = Ft.transition, i = Ve;
      try {
        if (Ft.transition = null, Ve = 16 > e ? 16 : e, Bn === null) var o = !1;
        else {
          if (e = Bn, Bn = null, eo = 0, (Pe & 6) !== 0) throw Error(s(331));
          var l = Pe;
          for (Pe |= 4, X = e.current; X !== null; ) {
            var c = X, p = c.child;
            if ((X.flags & 16) !== 0) {
              var w = c.deletions;
              if (w !== null) {
                for (var k = 0; k < w.length; k++) {
                  var M = w[k];
                  for (X = M; X !== null; ) {
                    var _ = X;
                    switch (_.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Ii(8, _, c);
                    }
                    var I = _.child;
                    if (I !== null) I.return = _, X = I;
                    else for (; X !== null; ) {
                      _ = X;
                      var V = _.sibling, Y = _.return;
                      if (jd(_), _ === M) {
                        X = null;
                        break;
                      }
                      if (V !== null) {
                        V.return = Y, X = V;
                        break;
                      }
                      X = Y;
                    }
                  }
                }
                var J = c.alternate;
                if (J !== null) {
                  var te = J.child;
                  if (te !== null) {
                    J.child = null;
                    do {
                      var Ye = te.sibling;
                      te.sibling = null, te = Ye;
                    } while (te !== null);
                  }
                }
                X = c;
              }
            }
            if ((c.subtreeFlags & 2064) !== 0 && p !== null) p.return = c, X = p;
            else e: for (; X !== null; ) {
              if (c = X, (c.flags & 2048) !== 0) switch (c.tag) {
                case 0:
                case 11:
                case 15:
                  Ii(9, c, c.return);
              }
              var E = c.sibling;
              if (E !== null) {
                E.return = c.return, X = E;
                break e;
              }
              X = c.return;
            }
          }
          var P = e.current;
          for (X = P; X !== null; ) {
            p = X;
            var C = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && C !== null) C.return = p, X = C;
            else e: for (p = P; X !== null; ) {
              if (w = X, (w.flags & 2048) !== 0) try {
                switch (w.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Qs(9, w);
                }
              } catch (ne) {
                $e(w, w.return, ne);
              }
              if (w === p) {
                X = null;
                break e;
              }
              var B = w.sibling;
              if (B !== null) {
                B.return = w.return, X = B;
                break e;
              }
              X = w.return;
            }
          }
          if (Pe = l, _n(), rn && typeof rn.onPostCommitFiberRoot == "function") try {
            rn.onPostCommitFiberRoot(ls, e);
          } catch {
          }
          o = !0;
        }
        return o;
      } finally {
        Ve = i, Ft.transition = t;
      }
    }
    return !1;
  }
  function Kd(e, t, i) {
    t = Fr(i, t), t = cd(e, t, 1), e = Fn(e, t, 1), t = mt(), e !== null && (ui(e, 1, t), Pt(e, t));
  }
  function $e(e, t, i) {
    if (e.tag === 3) Kd(e, e, i);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Kd(t, e, i);
        break;
      } else if (t.tag === 1) {
        var o = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof o.componentDidCatch == "function" && (On === null || !On.has(o))) {
          e = Fr(i, e), e = fd(t, e, 1), t = Fn(t, e, 1), e = mt(), t !== null && (ui(t, 1, e), Pt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function k0(e, t, i) {
    var o = e.pingCache;
    o !== null && o.delete(t), t = mt(), e.pingedLanes |= e.suspendedLanes & i, rt === e && (at & i) === i && (Je === 4 || Je === 3 && (at & 130023424) === at && 500 > Ge() - xl ? sr(e, 0) : vl |= i), Pt(e, t);
  }
  function Gd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = cs, cs <<= 1, (cs & 130023424) === 0 && (cs = 4194304)));
    var i = mt();
    e = vn(e, t), e !== null && (ui(e, t, i), Pt(e, i));
  }
  function P0(e) {
    var t = e.memoizedState, i = 0;
    t !== null && (i = t.retryLane), Gd(e, i);
  }
  function T0(e, t) {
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
    o !== null && o.delete(t), Gd(e, i);
  }
  var Yd;
  Yd = function(e, t, i) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || xt.current) St = !0;
    else {
      if ((e.lanes & i) === 0 && (t.flags & 128) === 0) return St = !1, f0(e, t, i);
      St = (e.flags & 131072) !== 0;
    }
    else St = !1, We && (t.flags & 1048576) !== 0 && Af(t, Ds, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var o = t.type;
        Gs(e, t), e = t.pendingProps;
        var l = Rr(t, ct.current);
        _r(t, i), l = Xa(null, t, o, e, l, i);
        var c = qa();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, wt(o) ? (c = !0, Rs(t)) : c = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Ha(t), l.updater = $s, t.stateNode = l, l._reactInternals = t, rl(t, o, e, i), t = al(null, t, o, !0, c, i)) : (t.tag = 0, We && c && Na(t), pt(null, t, l, i), t = t.child), t;
      case 16:
        o = t.elementType;
        e: {
          switch (Gs(e, t), e = t.pendingProps, l = o._init, o = l(o._payload), t.type = o, l = t.tag = C0(o), e = $t(o, e), l) {
            case 0:
              t = ol(null, t, o, e, i);
              break e;
            case 1:
              t = wd(null, t, o, e, i);
              break e;
            case 11:
              t = md(null, t, o, e, i);
              break e;
            case 14:
              t = gd(null, t, o, $t(o.type, e), i);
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
        return o = t.type, l = t.pendingProps, l = t.elementType === o ? l : $t(o, l), ol(e, t, o, l, i);
      case 1:
        return o = t.type, l = t.pendingProps, l = t.elementType === o ? l : $t(o, l), wd(e, t, o, l, i);
      case 3:
        e: {
          if (Sd(t), e === null) throw Error(s(387));
          o = t.pendingProps, c = t.memoizedState, l = c.element, If(e, t), zs(t, o, null, i);
          var p = t.memoizedState;
          if (o = p.element, c.isDehydrated) if (c = { element: o, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
            l = Fr(Error(s(423)), t), t = kd(e, t, o, i, l);
            break e;
          } else if (o !== l) {
            l = Fr(Error(s(424)), t), t = kd(e, t, o, i, l);
            break e;
          } else for (Mt = Dn(t.stateNode.containerInfo.firstChild), At = t, We = !0, bt = null, i = Vf(t, null, o, i), t.child = i; i; ) i.flags = i.flags & -3 | 4096, i = i.sibling;
          else {
            if (Dr(), o === l) {
              t = wn(e, t, i);
              break e;
            }
            pt(e, t, o, i);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Of(t), e === null && Ia(t), o = t.type, l = t.pendingProps, c = e !== null ? e.memoizedProps : null, p = l.children, Aa(o, l) ? p = null : c !== null && Aa(o, c) && (t.flags |= 32), xd(e, t), pt(e, t, p, i), t.child;
      case 6:
        return e === null && Ia(t), null;
      case 13:
        return Pd(e, t, i);
      case 4:
        return ba(t, t.stateNode.containerInfo), o = t.pendingProps, e === null ? t.child = Nr(t, null, o, i) : pt(e, t, o, i), t.child;
      case 11:
        return o = t.type, l = t.pendingProps, l = t.elementType === o ? l : $t(o, l), md(e, t, o, l, i);
      case 7:
        return pt(e, t, t.pendingProps, i), t.child;
      case 8:
        return pt(e, t, t.pendingProps.children, i), t.child;
      case 12:
        return pt(e, t, t.pendingProps.children, i), t.child;
      case 10:
        e: {
          if (o = t.type._context, l = t.pendingProps, c = t.memoizedProps, p = l.value, ze(_s, o._currentValue), o._currentValue = p, c !== null) if (Ht(c.value, p)) {
            if (c.children === l.children && !xt.current) {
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
                      var _ = M.pending;
                      _ === null ? k.next = k : (k.next = _.next, _.next = k), M.pending = k;
                    }
                  }
                  c.lanes |= i, k = c.alternate, k !== null && (k.lanes |= i), Ua(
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
              p.lanes |= i, w = p.alternate, w !== null && (w.lanes |= i), Ua(p, i, t), p = c.sibling;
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
          pt(e, t, l.children, i), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, o = t.pendingProps.children, _r(t, i), l = _t(l), o = o(l), t.flags |= 1, pt(e, t, o, i), t.child;
      case 14:
        return o = t.type, l = $t(o, t.pendingProps), l = $t(o.type, l), gd(e, t, o, l, i);
      case 15:
        return yd(e, t, t.type, t.pendingProps, i);
      case 17:
        return o = t.type, l = t.pendingProps, l = t.elementType === o ? l : $t(o, l), Gs(e, t), t.tag = 1, wt(o) ? (e = !0, Rs(t)) : e = !1, _r(t, i), ld(t, o, l), rl(t, o, l, i), al(null, t, o, !0, e, i);
      case 19:
        return Ed(e, t, i);
      case 22:
        return vd(e, t, i);
    }
    throw Error(s(156, t.tag));
  };
  function Qd(e, t) {
    return Ac(e, t);
  }
  function E0(e, t, i, o) {
    this.tag = e, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = o, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function zt(e, t, i, o) {
    return new E0(e, t, i, o);
  }
  function Al(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function C0(e) {
    if (typeof e == "function") return Al(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === ce) return 11;
      if (e === _e) return 14;
    }
    return 2;
  }
  function Hn(e, t) {
    var i = e.alternate;
    return i === null ? (i = zt(e.tag, t, e.key, e.mode), i.elementType = e.elementType, i.type = e.type, i.stateNode = e.stateNode, i.alternate = e, e.alternate = i) : (i.pendingProps = t, i.type = e.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = e.flags & 14680064, i.childLanes = e.childLanes, i.lanes = e.lanes, i.child = e.child, i.memoizedProps = e.memoizedProps, i.memoizedState = e.memoizedState, i.updateQueue = e.updateQueue, t = e.dependencies, i.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, i.sibling = e.sibling, i.index = e.index, i.ref = e.ref, i;
  }
  function io(e, t, i, o, l, c) {
    var p = 2;
    if (o = e, typeof e == "function") Al(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case ee:
        return ar(i.children, l, c, t);
      case Q:
        p = 8, l |= 8;
        break;
      case ke:
        return e = zt(12, i, t, l | 2), e.elementType = ke, e.lanes = c, e;
      case Ee:
        return e = zt(13, i, t, l), e.elementType = Ee, e.lanes = c, e;
      case Me:
        return e = zt(19, i, t, l), e.elementType = Me, e.lanes = c, e;
      case Le:
        return so(i, l, c, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case re:
            p = 10;
            break e;
          case xe:
            p = 9;
            break e;
          case ce:
            p = 11;
            break e;
          case _e:
            p = 14;
            break e;
          case Ce:
            p = 16, o = null;
            break e;
        }
        throw Error(s(130, e == null ? e : typeof e, ""));
    }
    return t = zt(p, i, t, l), t.elementType = e, t.type = o, t.lanes = c, t;
  }
  function ar(e, t, i, o) {
    return e = zt(7, e, o, t), e.lanes = i, e;
  }
  function so(e, t, i, o) {
    return e = zt(22, e, o, t), e.elementType = Le, e.lanes = i, e.stateNode = { isHidden: !1 }, e;
  }
  function Ml(e, t, i) {
    return e = zt(6, e, null, t), e.lanes = i, e;
  }
  function Rl(e, t, i) {
    return t = zt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = i, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function A0(e, t, i, o, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = na(0), this.expirationTimes = na(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = na(0), this.identifierPrefix = o, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function jl(e, t, i, o, l, c, p, w, k) {
    return e = new A0(e, t, i, w, k), t === 1 ? (t = 1, c === !0 && (t |= 8)) : t = 0, c = zt(3, null, null, t), e.current = c, c.stateNode = e, c.memoizedState = { element: o, isDehydrated: i, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ha(c), e;
  }
  function M0(e, t, i) {
    var o = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: pe, key: o == null ? null : "" + o, children: e, containerInfo: t, implementation: i };
  }
  function Xd(e) {
    if (!e) return Vn;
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
            if (wt(t.type)) {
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
      if (wt(i)) return Tf(e, i, t);
    }
    return t;
  }
  function qd(e, t, i, o, l, c, p, w, k) {
    return e = jl(i, o, !0, e, l, c, p, w, k), e.context = Xd(null), i = e.current, o = mt(), l = Un(i), c = xn(o, l), c.callback = t ?? null, Fn(i, c, l), e.current.lanes = l, ui(e, l, o), Pt(e, o), e;
  }
  function oo(e, t, i, o) {
    var l = t.current, c = mt(), p = Un(l);
    return i = Xd(i), t.context === null ? t.context = i : t.pendingContext = i, t = xn(c, p), t.payload = { element: e }, o = o === void 0 ? null : o, o !== null && (t.callback = o), e = Fn(l, t, p), e !== null && (Yt(e, l, p, c), Fs(e, l, p)), p;
  }
  function ao(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Jd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var i = e.retryLane;
      e.retryLane = i !== 0 && i < t ? i : t;
    }
  }
  function Ll(e, t) {
    Jd(e, t), (e = e.alternate) && Jd(e, t);
  }
  function R0() {
    return null;
  }
  var Zd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Dl(e) {
    this._internalRoot = e;
  }
  lo.prototype.render = Dl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    oo(e, t, null, null);
  }, lo.prototype.unmount = Dl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      ir(function() {
        oo(null, e, null, null);
      }), t[pn] = null;
    }
  };
  function lo(e) {
    this._internalRoot = e;
  }
  lo.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = _c();
      e = { blockedOn: null, target: e, priority: t };
      for (var i = 0; i < Rn.length && t !== 0 && t < Rn[i].priority; i++) ;
      Rn.splice(i, 0, e), i === 0 && zc(e);
    }
  };
  function Nl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function uo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function eh() {
  }
  function j0(e, t, i, o, l) {
    if (l) {
      if (typeof o == "function") {
        var c = o;
        o = function() {
          var M = ao(p);
          c.call(M);
        };
      }
      var p = qd(t, o, e, 0, null, !1, !1, "", eh);
      return e._reactRootContainer = p, e[pn] = p.current, Pi(e.nodeType === 8 ? e.parentNode : e), ir(), p;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof o == "function") {
      var w = o;
      o = function() {
        var M = ao(k);
        w.call(M);
      };
    }
    var k = jl(e, 0, !1, null, null, !1, !1, "", eh);
    return e._reactRootContainer = k, e[pn] = k.current, Pi(e.nodeType === 8 ? e.parentNode : e), ir(function() {
      oo(t, k, i, o);
    }), k;
  }
  function co(e, t, i, o, l) {
    var c = i._reactRootContainer;
    if (c) {
      var p = c;
      if (typeof l == "function") {
        var w = l;
        l = function() {
          var k = ao(p);
          w.call(k);
        };
      }
      oo(t, p, e, l);
    } else p = j0(i, t, e, l, o);
    return ao(p);
  }
  Nc = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var i = li(t.pendingLanes);
          i !== 0 && (ra(t, i | 1), Pt(t, Ge()), (Pe & 6) === 0 && (Br = Ge() + 500, _n()));
        }
        break;
      case 13:
        ir(function() {
          var o = vn(e, 1);
          if (o !== null) {
            var l = mt();
            Yt(o, e, 1, l);
          }
        }), Ll(e, 1);
    }
  }, ia = function(e) {
    if (e.tag === 13) {
      var t = vn(e, 134217728);
      if (t !== null) {
        var i = mt();
        Yt(t, e, 134217728, i);
      }
      Ll(e, 134217728);
    }
  }, Vc = function(e) {
    if (e.tag === 13) {
      var t = Un(e), i = vn(e, t);
      if (i !== null) {
        var o = mt();
        Yt(i, e, t, o);
      }
      Ll(e, t);
    }
  }, _c = function() {
    return Ve;
  }, Ic = function(e, t) {
    var i = Ve;
    try {
      return Ve = e, t();
    } finally {
      Ve = i;
    }
  }, Xo = function(e, t, i) {
    switch (t) {
      case "input":
        if (Fe(e, i), t = i.name, i.type === "radio" && t != null) {
          for (i = e; i.parentNode; ) i = i.parentNode;
          for (i = i.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < i.length; t++) {
            var o = i[t];
            if (o !== e && o.form === e.form) {
              var l = As(o);
              if (!l) throw Error(s(90));
              le(o), Fe(o, l);
            }
          }
        }
        break;
      case "textarea":
        ti(e, i);
        break;
      case "select":
        t = i.value, t != null && tn(e, !!i.multiple, t, !1);
    }
  }, wc = Tl, Sc = ir;
  var L0 = { usingClientEntryPoint: !1, Events: [Ci, Ar, As, vc, xc, Tl] }, Bi = { findFiberByHostInstance: Xn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, D0 = { bundleType: Bi.bundleType, version: Bi.version, rendererPackageName: Bi.rendererPackageName, rendererConfig: Bi.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: U.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Ec(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Bi.findFiberByHostInstance || R0, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var fo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!fo.isDisabled && fo.supportsFiber) try {
      ls = fo.inject(D0), rn = fo;
    } catch {
    }
  }
  return Tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = L0, Tt.createPortal = function(e, t) {
    var i = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Nl(t)) throw Error(s(200));
    return M0(e, t, null, i);
  }, Tt.createRoot = function(e, t) {
    if (!Nl(e)) throw Error(s(299));
    var i = !1, o = "", l = Zd;
    return t != null && (t.unstable_strictMode === !0 && (i = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = jl(e, 1, !1, null, null, i, !1, o, l), e[pn] = t.current, Pi(e.nodeType === 8 ? e.parentNode : e), new Dl(t);
  }, Tt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = Ec(t), e = e === null ? null : e.stateNode, e;
  }, Tt.flushSync = function(e) {
    return ir(e);
  }, Tt.hydrate = function(e, t, i) {
    if (!uo(t)) throw Error(s(200));
    return co(null, e, t, !0, i);
  }, Tt.hydrateRoot = function(e, t, i) {
    if (!Nl(e)) throw Error(s(405));
    var o = i != null && i.hydratedSources || null, l = !1, c = "", p = Zd;
    if (i != null && (i.unstable_strictMode === !0 && (l = !0), i.identifierPrefix !== void 0 && (c = i.identifierPrefix), i.onRecoverableError !== void 0 && (p = i.onRecoverableError)), t = qd(t, null, e, 1, i ?? null, l, !1, c, p), e[pn] = t.current, Pi(e), o) for (e = 0; e < o.length; e++) i = o[e], l = i._getVersion, l = l(i._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [i, l] : t.mutableSourceEagerHydrationData.push(
      i,
      l
    );
    return new lo(t);
  }, Tt.render = function(e, t, i) {
    if (!uo(t)) throw Error(s(200));
    return co(null, e, t, !1, i);
  }, Tt.unmountComponentAtNode = function(e) {
    if (!uo(e)) throw Error(s(40));
    return e._reactRootContainer ? (ir(function() {
      co(null, null, e, !1, function() {
        e._reactRootContainer = null, e[pn] = null;
      });
    }), !0) : !1;
  }, Tt.unstable_batchedUpdates = Tl, Tt.unstable_renderSubtreeIntoContainer = function(e, t, i, o) {
    if (!uo(i)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return co(e, t, i, !1, o);
  }, Tt.version = "18.3.1-next-f1338f8080-20240426", Tt;
}
var lh;
function B0() {
  if (lh) return Il.exports;
  lh = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (r) {
        console.error(r);
      }
  }
  return n(), Il.exports = O0(), Il.exports;
}
var uh;
function U0() {
  if (uh) return ho;
  uh = 1;
  var n = B0();
  return ho.createRoot = n.createRoot, ho.hydrateRoot = n.hydrateRoot, ho;
}
var W0 = U0();
const bp = W.createContext({});
function gr(n) {
  const r = W.useRef(null);
  return r.current === null && (r.current = n()), r.current;
}
const H0 = typeof window < "u", Vu = H0 ? W.useLayoutEffect : W.useEffect, _u = /* @__PURE__ */ W.createContext(null);
function Iu(n, r) {
  n.indexOf(r) === -1 && n.push(r);
}
function Mo(n, r) {
  const s = n.indexOf(r);
  s > -1 && n.splice(s, 1);
}
const Zt = (n, r, s) => s > r ? r : s < n ? n : s;
let Uo = () => {
};
const Kn = {}, $p = (n) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n), Kp = (n) => typeof n == "object" && n !== null, Gp = (n) => /^0[^.\s]+$/u.test(n);
// @__NO_SIDE_EFFECTS__
function Yp(n) {
  let r;
  return () => (r === void 0 && (r = n()), r);
}
const Et = /* @__NO_SIDE_EFFECTS__ */ (n) => n, ts = (...n) => n.reduce((r, s) => (a) => s(r(a))), Yr = /* @__NO_SIDE_EFFECTS__ */ (n, r, s) => {
  const a = r - n;
  return a ? (s - n) / a : 1;
};
class Fu {
  constructor() {
    this.subscriptions = [];
  }
  add(r) {
    return Iu(this.subscriptions, r), () => Mo(this.subscriptions, r);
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
const jt = /* @__NO_SIDE_EFFECTS__ */ (n) => n * 1e3, Ot = /* @__NO_SIDE_EFFECTS__ */ (n) => n / 1e3, zu = /* @__NO_SIDE_EFFECTS__ */ (n, r) => r ? n * (1e3 / r) : 0, Qp = (n, r, s) => (((1 - 3 * s + 3 * r) * n + (3 * s - 6 * r)) * n + 3 * r) * n, b0 = 1e-7, $0 = 12;
function K0(n, r, s, a, u) {
  let d, f, h = 0;
  do
    f = r + (s - r) / 2, d = Qp(f, a, u) - n, d > 0 ? s = f : r = f;
  while (Math.abs(d) > b0 && ++h < $0);
  return f;
}
// @__NO_SIDE_EFFECTS__
function ns(n, r, s, a) {
  if (n === r && s === a)
    return Et;
  const u = (d) => K0(d, 0, 1, n, s);
  return (d) => d === 0 || d === 1 ? d : Qp(u(d), r, a);
}
const Xp = /* @__NO_SIDE_EFFECTS__ */ (n) => (r) => r <= 0.5 ? n(2 * r) / 2 : (2 - n(2 * (1 - r))) / 2, qp = /* @__NO_SIDE_EFFECTS__ */ (n) => (r) => 1 - n(1 - r), Jp = /* @__PURE__ */ ns(0.33, 1.53, 0.69, 0.99), Ou = /* @__PURE__ */ qp(Jp), Zp = /* @__PURE__ */ Xp(Ou), em = (n) => n >= 1 ? 1 : (n *= 2) < 1 ? 0.5 * Ou(n) : 0.5 * (2 - Math.pow(2, -10 * (n - 1))), Bu = (n) => 1 - Math.sin(Math.acos(n)), tm = /* @__PURE__ */ qp(Bu), nm = /* @__PURE__ */ Xp(Bu), G0 = /* @__PURE__ */ ns(0.42, 0, 1, 1), Y0 = /* @__PURE__ */ ns(0, 0, 0.58, 1), rm = /* @__PURE__ */ ns(0.42, 0, 0.58, 1), Q0 = /* @__NO_SIDE_EFFECTS__ */ (n) => Array.isArray(n) && typeof n[0] != "number", im = /* @__NO_SIDE_EFFECTS__ */ (n) => Array.isArray(n) && typeof n[0] == "number", X0 = {
  linear: Et,
  easeIn: G0,
  easeInOut: rm,
  easeOut: Y0,
  circIn: Bu,
  circInOut: nm,
  circOut: tm,
  backIn: Ou,
  backInOut: Zp,
  backOut: Jp,
  anticipate: em
}, q0 = (n) => typeof n == "string", ch = (n) => {
  if (/* @__PURE__ */ im(n)) {
    Uo(n.length === 4);
    const [r, s, a, u] = n;
    return /* @__PURE__ */ ns(r, s, a, u);
  } else if (q0(n))
    return X0[n];
  return n;
}, po = [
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
function J0(n) {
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
const Z0 = 40;
function sm(n, r) {
  let s = !1, a = !0;
  const u = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, d = () => s = !0, f = po.reduce((O, U) => (O[U] = J0(d), O), {}), { setup: h, read: m, resolveKeyframes: g, preUpdate: y, update: x, preRender: S, render: R, postRender: A } = f, j = () => {
    const O = Kn.useManualTiming, U = O ? u.timestamp : performance.now();
    s = !1, O || (u.delta = a ? 1e3 / 60 : Math.max(Math.min(U - u.timestamp, Z0), 1)), u.timestamp = U, u.isProcessing = !0, h.process(u), m.process(u), g.process(u), y.process(u), x.process(u), S.process(u), R.process(u), A.process(u), u.isProcessing = !1, s && r && (a = !1, n(j));
  }, D = () => {
    s = !0, a = !0, u.isProcessing || n(j);
  };
  return { schedule: po.reduce((O, U) => {
    const q = f[U];
    return O[U] = (pe, ee = !1, Q = !1) => (s || D(), q.schedule(pe, ee, Q)), O;
  }, {}), cancel: (O) => {
    for (let U = 0; U < po.length; U++)
      f[po[U]].cancel(O);
  }, state: u, steps: f };
}
const { schedule: Te, cancel: Bt, state: st, steps: Ol } = /* @__PURE__ */ sm(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Et, !0);
let xo;
function ev() {
  xo = void 0;
}
const yt = {
  now: () => (xo === void 0 && yt.set(st.isProcessing || Kn.useManualTiming ? st.timestamp : performance.now()), xo),
  set: (n) => {
    xo = n, queueMicrotask(ev);
  }
}, om = (n) => (r) => typeof r == "string" && r.startsWith(n), am = /* @__PURE__ */ om("--"), tv = /* @__PURE__ */ om("var(--"), Uu = (n) => tv(n) ? nv.test(n.split("/*")[0].trim()) : !1, nv = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function fh(n) {
  return typeof n != "string" ? !1 : n.split("/*")[0].includes("var(--");
}
const qr = {
  test: (n) => typeof n == "number",
  parse: parseFloat,
  transform: (n) => n
}, Xi = {
  ...qr,
  transform: (n) => Zt(0, 1, n)
}, mo = {
  ...qr,
  default: 1
}, $i = (n) => Math.round(n * 1e5) / 1e5, Wu = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function rv(n) {
  return n == null;
}
const iv = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Hu = (n, r) => (s) => !!(typeof s == "string" && iv.test(s) && s.startsWith(n) || r && !rv(s) && Object.prototype.hasOwnProperty.call(s, r)), lm = (n, r, s) => (a) => {
  if (typeof a != "string")
    return a;
  const [u, d, f, h] = a.match(Wu);
  return {
    [n]: parseFloat(u),
    [r]: parseFloat(d),
    [s]: parseFloat(f),
    alpha: h !== void 0 ? parseFloat(h) : 1
  };
}, sv = (n) => Zt(0, 255, n), Bl = {
  ...qr,
  transform: (n) => Math.round(sv(n))
}, fr = {
  test: /* @__PURE__ */ Hu("rgb", "red"),
  parse: /* @__PURE__ */ lm("red", "green", "blue"),
  transform: ({ red: n, green: r, blue: s, alpha: a = 1 }) => "rgba(" + Bl.transform(n) + ", " + Bl.transform(r) + ", " + Bl.transform(s) + ", " + $i(Xi.transform(a)) + ")"
};
function ov(n) {
  let r = "", s = "", a = "", u = "";
  return n.length > 5 ? (r = n.substring(1, 3), s = n.substring(3, 5), a = n.substring(5, 7), u = n.substring(7, 9)) : (r = n.substring(1, 2), s = n.substring(2, 3), a = n.substring(3, 4), u = n.substring(4, 5), r += r, s += s, a += a, u += u), {
    red: parseInt(r, 16),
    green: parseInt(s, 16),
    blue: parseInt(a, 16),
    alpha: u ? parseInt(u, 16) / 255 : 1
  };
}
const su = {
  test: /* @__PURE__ */ Hu("#"),
  parse: ov,
  transform: fr.transform
}, rs = /* @__NO_SIDE_EFFECTS__ */ (n) => ({
  test: (r) => typeof r == "string" && r.endsWith(n) && r.split(" ").length === 1,
  parse: parseFloat,
  transform: (r) => `${r}${n}`
}), kn = /* @__PURE__ */ rs("deg"), fn = /* @__PURE__ */ rs("%"), Z = /* @__PURE__ */ rs("px"), av = /* @__PURE__ */ rs("vh"), lv = /* @__PURE__ */ rs("vw"), dh = {
  ...fn,
  parse: (n) => fn.parse(n) / 100,
  transform: (n) => fn.transform(n * 100)
}, br = {
  test: /* @__PURE__ */ Hu("hsl", "hue"),
  parse: /* @__PURE__ */ lm("hue", "saturation", "lightness"),
  transform: ({ hue: n, saturation: r, lightness: s, alpha: a = 1 }) => "hsla(" + Math.round(n) + ", " + fn.transform($i(r)) + ", " + fn.transform($i(s)) + ", " + $i(Xi.transform(a)) + ")"
}, Xe = {
  test: (n) => fr.test(n) || su.test(n) || br.test(n),
  parse: (n) => fr.test(n) ? fr.parse(n) : br.test(n) ? br.parse(n) : su.parse(n),
  transform: (n) => typeof n == "string" ? n : n.hasOwnProperty("red") ? fr.transform(n) : br.transform(n),
  getAnimatableNone: (n) => {
    const r = Xe.parse(n);
    return r.alpha = 0, Xe.transform(r);
  }
}, uv = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function cv(n) {
  return isNaN(n) && typeof n == "string" && (n.match(Wu)?.length || 0) + (n.match(uv)?.length || 0) > 0;
}
const um = "number", cm = "color", fv = "var", dv = "var(", hh = "${}", hv = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Qr(n) {
  const r = n.toString(), s = [], a = {
    color: [],
    number: [],
    var: []
  }, u = [];
  let d = 0;
  const h = r.replace(hv, (m) => (Xe.test(m) ? (a.color.push(d), u.push(cm), s.push(Xe.parse(m))) : m.startsWith(dv) ? (a.var.push(d), u.push(fv), s.push(m)) : (a.number.push(d), u.push(um), s.push(parseFloat(m))), ++d, hh)).split(hh);
  return { values: s, split: h, indexes: a, types: u };
}
function pv(n) {
  return Qr(n).values;
}
function fm({ split: n, types: r }) {
  const s = n.length;
  return (a) => {
    let u = "";
    for (let d = 0; d < s; d++)
      if (u += n[d], a[d] !== void 0) {
        const f = r[d];
        f === um ? u += $i(a[d]) : f === cm ? u += Xe.transform(a[d]) : u += a[d];
      }
    return u;
  };
}
function mv(n) {
  return fm(Qr(n));
}
const gv = (n) => typeof n == "number" ? 0 : Xe.test(n) ? Xe.getAnimatableNone(n) : n, yv = (n, r) => typeof n == "number" ? r?.trim().endsWith("/") ? n : 0 : gv(n);
function vv(n) {
  const r = Qr(n);
  return fm(r)(r.values.map((a, u) => yv(a, r.split[u])));
}
const Jt = {
  test: cv,
  parse: pv,
  createTransformer: mv,
  getAnimatableNone: vv
};
function Ul(n, r, s) {
  return s < 0 && (s += 1), s > 1 && (s -= 1), s < 1 / 6 ? n + (r - n) * 6 * s : s < 1 / 2 ? r : s < 2 / 3 ? n + (r - n) * (2 / 3 - s) * 6 : n;
}
function xv({ hue: n, saturation: r, lightness: s, alpha: a }) {
  n /= 360, r /= 100, s /= 100;
  let u = 0, d = 0, f = 0;
  if (!r)
    u = d = f = s;
  else {
    const h = s < 0.5 ? s * (1 + r) : s + r - s * r, m = 2 * s - h;
    u = Ul(m, h, n + 1 / 3), d = Ul(m, h, n), f = Ul(m, h, n - 1 / 3);
  }
  return {
    red: Math.round(u * 255),
    green: Math.round(d * 255),
    blue: Math.round(f * 255),
    alpha: a
  };
}
function Ro(n, r) {
  return (s) => s > 0 ? r : n;
}
const Ie = (n, r, s) => n + (r - n) * s, Wl = (n, r, s) => {
  const a = n * n, u = s * (r * r - a) + a;
  return u < 0 ? 0 : Math.sqrt(u);
}, wv = [su, fr, br], Sv = (n) => wv.find((r) => r.test(n));
function ph(n) {
  const r = Sv(n);
  if (!r)
    return !1;
  let s = r.parse(n);
  return r === br && (s = xv(s)), s;
}
const mh = (n, r) => {
  const s = ph(n), a = ph(r);
  if (!s || !a)
    return Ro(n, r);
  const u = { ...s };
  return (d) => (u.red = Wl(s.red, a.red, d), u.green = Wl(s.green, a.green, d), u.blue = Wl(s.blue, a.blue, d), u.alpha = Ie(s.alpha, a.alpha, d), fr.transform(u));
}, ou = /* @__PURE__ */ new Set(["none", "hidden"]);
function kv(n, r) {
  return ou.has(n) ? (s) => s <= 0 ? n : r : (s) => s >= 1 ? r : n;
}
function Pv(n, r) {
  return (s) => Ie(n, r, s);
}
function bu(n) {
  return typeof n == "number" ? Pv : typeof n == "string" ? Uu(n) ? Ro : Xe.test(n) ? mh : Cv : Array.isArray(n) ? dm : typeof n == "object" ? Xe.test(n) ? mh : Tv : Ro;
}
function dm(n, r) {
  const s = [...n], a = s.length, u = n.map((d, f) => bu(d)(d, r[f]));
  return (d) => {
    for (let f = 0; f < a; f++)
      s[f] = u[f](d);
    return s;
  };
}
function Tv(n, r) {
  const s = { ...n, ...r }, a = {};
  for (const u in s)
    n[u] !== void 0 && r[u] !== void 0 && (a[u] = bu(n[u])(n[u], r[u]));
  return (u) => {
    for (const d in a)
      s[d] = a[d](u);
    return s;
  };
}
function Ev(n, r) {
  const s = [], a = { color: 0, var: 0, number: 0 };
  for (let u = 0; u < r.values.length; u++) {
    const d = r.types[u], f = n.indexes[d][a[d]], h = n.values[f] ?? 0;
    s[u] = h, a[d]++;
  }
  return s;
}
const Cv = (n, r) => {
  const s = Jt.createTransformer(r), a = Qr(n), u = Qr(r);
  return a.indexes.var.length === u.indexes.var.length && a.indexes.color.length === u.indexes.color.length && a.indexes.number.length >= u.indexes.number.length ? ou.has(n) && !u.values.length || ou.has(r) && !a.values.length ? kv(n, r) : ts(dm(Ev(a, u), u.values), s) : Ro(n, r);
};
function hm(n, r, s) {
  return typeof n == "number" && typeof r == "number" && typeof s == "number" ? Ie(n, r, s) : bu(n)(n, r);
}
const Av = (n) => {
  const r = ({ timestamp: s }) => n(s);
  return {
    start: (s = !0) => Te.update(r, s),
    stop: () => Bt(r),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => st.isProcessing ? st.timestamp : yt.now()
  };
}, pm = (n, r, s = 10) => {
  let a = "";
  const u = Math.max(Math.round(r / s), 2);
  for (let d = 0; d < u; d++)
    a += Math.round(n(d / (u - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${a.substring(0, a.length - 2)})`;
}, jo = 2e4;
function $u(n) {
  let r = 0;
  const s = 50;
  let a = n.next(r);
  for (; !a.done && r < jo; )
    r += s, a = n.next(r);
  return r >= jo ? 1 / 0 : r;
}
function Mv(n, r = 100, s) {
  const a = s({ ...n, keyframes: [0, r] }), u = Math.min($u(a), jo);
  return {
    type: "keyframes",
    ease: (d) => a.next(u * d).value / r,
    duration: /* @__PURE__ */ Ot(u)
  };
}
const Ke = {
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
function au(n, r) {
  return n * Math.sqrt(1 - r * r);
}
const Rv = 12;
function jv(n, r, s) {
  let a = s;
  for (let u = 1; u < Rv; u++)
    a = a - n(a) / r(a);
  return a;
}
const Hl = 1e-3;
function Lv({ duration: n = Ke.duration, bounce: r = Ke.bounce, velocity: s = Ke.velocity, mass: a = Ke.mass }) {
  let u, d, f = 1 - r;
  f = Zt(Ke.minDamping, Ke.maxDamping, f), n = Zt(Ke.minDuration, Ke.maxDuration, /* @__PURE__ */ Ot(n)), f < 1 ? (u = (g) => {
    const y = g * f, x = y * n, S = y - s, R = au(g, f), A = Math.exp(-x);
    return Hl - S / R * A;
  }, d = (g) => {
    const x = g * f * n, S = x * s + s, R = Math.pow(f, 2) * Math.pow(g, 2) * n, A = Math.exp(-x), j = au(Math.pow(g, 2), f);
    return (-u(g) + Hl > 0 ? -1 : 1) * ((S - R) * A) / j;
  }) : (u = (g) => {
    const y = Math.exp(-g * n), x = (g - s) * n + 1;
    return -Hl + y * x;
  }, d = (g) => {
    const y = Math.exp(-g * n), x = (s - g) * (n * n);
    return y * x;
  });
  const h = 5 / n, m = jv(u, d, h);
  if (n = /* @__PURE__ */ jt(n), isNaN(m))
    return {
      stiffness: Ke.stiffness,
      damping: Ke.damping,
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
const Dv = ["duration", "bounce"], Nv = ["stiffness", "damping", "mass"];
function gh(n, r) {
  return r.some((s) => n[s] !== void 0);
}
function Vv(n) {
  let r = {
    velocity: Ke.velocity,
    stiffness: Ke.stiffness,
    damping: Ke.damping,
    mass: Ke.mass,
    isResolvedFromDuration: !1,
    ...n
  };
  if (!gh(n, Nv) && gh(n, Dv))
    if (r.velocity = 0, n.visualDuration) {
      const s = n.visualDuration, a = 2 * Math.PI / (s * 1.2), u = a * a, d = 2 * Zt(0.05, 1, 1 - (n.bounce || 0)) * Math.sqrt(u);
      r = {
        ...r,
        mass: Ke.mass,
        stiffness: u,
        damping: d
      };
    } else {
      const s = Lv({ ...n, velocity: 0 });
      r = {
        ...r,
        ...s,
        mass: Ke.mass
      }, r.isResolvedFromDuration = !0;
    }
  return r;
}
function Lo(n = Ke.visualDuration, r = Ke.bounce) {
  const s = typeof n != "object" ? {
    visualDuration: n,
    keyframes: [0, 1],
    bounce: r
  } : n;
  let { restSpeed: a, restDelta: u } = s;
  const d = s.keyframes[0], f = s.keyframes[s.keyframes.length - 1], h = { done: !1, value: d }, { stiffness: m, damping: g, mass: y, duration: x, velocity: S, isResolvedFromDuration: R } = Vv({
    ...s,
    velocity: -/* @__PURE__ */ Ot(s.velocity || 0)
  }), A = S || 0, j = g / (2 * Math.sqrt(m * y)), D = f - d, F = /* @__PURE__ */ Ot(Math.sqrt(m / y)), z = Math.abs(D) < 5;
  a || (a = z ? Ke.restSpeed.granular : Ke.restSpeed.default), u || (u = z ? Ke.restDelta.granular : Ke.restDelta.default);
  let O, U, q, pe, ee, Q;
  if (j < 1)
    q = au(F, j), pe = (A + j * F * D) / q, O = (re) => {
      const xe = Math.exp(-j * F * re);
      return f - xe * (pe * Math.sin(q * re) + D * Math.cos(q * re));
    }, ee = j * F * pe + D * q, Q = j * F * D - pe * q, U = (re) => Math.exp(-j * F * re) * (ee * Math.sin(q * re) + Q * Math.cos(q * re));
  else if (j === 1) {
    O = (xe) => f - Math.exp(-F * xe) * (D + (A + F * D) * xe);
    const re = A + F * D;
    U = (xe) => Math.exp(-F * xe) * (F * re * xe - A);
  } else {
    const re = F * Math.sqrt(j * j - 1);
    O = (Me) => {
      const _e = Math.exp(-j * F * Me), Ce = Math.min(re * Me, 300);
      return f - _e * ((A + j * F * D) * Math.sinh(Ce) + re * D * Math.cosh(Ce)) / re;
    };
    const xe = (A + j * F * D) / re, ce = j * F * xe - D * re, Ee = j * F * D - xe * re;
    U = (Me) => {
      const _e = Math.exp(-j * F * Me), Ce = Math.min(re * Me, 300);
      return _e * (ce * Math.sinh(Ce) + Ee * Math.cosh(Ce));
    };
  }
  const ke = {
    calculatedDuration: R && x || null,
    velocity: (re) => /* @__PURE__ */ jt(U(re)),
    next: (re) => {
      if (!R && j < 1) {
        const ce = Math.exp(-j * F * re), Ee = Math.sin(q * re), Me = Math.cos(q * re), _e = f - ce * (pe * Ee + D * Me), Ce = /* @__PURE__ */ jt(ce * (ee * Ee + Q * Me));
        return h.done = Math.abs(Ce) <= a && Math.abs(f - _e) <= u, h.value = h.done ? f : _e, h;
      }
      const xe = O(re);
      if (R)
        h.done = re >= x;
      else {
        const ce = /* @__PURE__ */ jt(U(re));
        h.done = Math.abs(ce) <= a && Math.abs(f - xe) <= u;
      }
      return h.value = h.done ? f : xe, h;
    },
    toString: () => {
      const re = Math.min($u(ke), jo), xe = pm((ce) => ke.next(re * ce).value, re, 30);
      return re + "ms " + xe;
    },
    toTransition: () => {
    }
  };
  return ke;
}
Lo.applyToOptions = (n) => {
  const r = Mv(n, 100, Lo);
  return n.ease = r.ease, n.duration = /* @__PURE__ */ jt(r.duration), n.type = "keyframes", n;
};
const _v = 5;
function mm(n, r, s) {
  const a = Math.max(r - _v, 0);
  return /* @__PURE__ */ zu(s - n(a), r - a);
}
function lu({ keyframes: n, velocity: r = 0, power: s = 0.8, timeConstant: a = 325, bounceDamping: u = 10, bounceStiffness: d = 500, modifyTarget: f, min: h, max: m, restDelta: g = 0.5, restSpeed: y }) {
  const x = n[0], S = {
    done: !1,
    value: x
  }, R = (Q) => h !== void 0 && Q < h || m !== void 0 && Q > m, A = (Q) => h === void 0 ? m : m === void 0 || Math.abs(h - Q) < Math.abs(m - Q) ? h : m;
  let j = s * r;
  const D = x + j, F = f === void 0 ? D : f(D);
  F !== D && (j = F - x);
  const z = (Q) => -j * Math.exp(-Q / a), O = (Q) => F + z(Q), U = (Q) => {
    const ke = z(Q), re = O(Q);
    S.done = Math.abs(ke) <= g, S.value = S.done ? F : re;
  };
  let q, pe;
  const ee = (Q) => {
    R(S.value) && (q = Q, pe = Lo({
      keyframes: [S.value, A(S.value)],
      velocity: mm(O, Q, S.value),
      // TODO: This should be passing * 1000
      damping: u,
      stiffness: d,
      restDelta: g,
      restSpeed: y
    }));
  };
  return ee(0), {
    calculatedDuration: null,
    next: (Q) => {
      let ke = !1;
      return !pe && q === void 0 && (ke = !0, U(Q), ee(Q)), q !== void 0 && Q >= q ? pe.next(Q - q) : (!ke && U(Q), S);
    }
  };
}
function Iv(n, r, s) {
  const a = [], u = s || Kn.mix || hm, d = n.length - 1;
  for (let f = 0; f < d; f++) {
    let h = u(n[f], n[f + 1]);
    if (r) {
      const m = Array.isArray(r) ? r[f] || Et : r;
      h = ts(m, h);
    }
    a.push(h);
  }
  return a;
}
function Ku(n, r, { clamp: s = !0, ease: a, mixer: u } = {}) {
  const d = n.length;
  if (Uo(d === r.length), d === 1)
    return () => r[0];
  if (d === 2 && r[0] === r[1])
    return () => r[1];
  const f = n[0] === n[1];
  n[0] > n[d - 1] && (n = [...n].reverse(), r = [...r].reverse());
  const h = Iv(r, a, u), m = h.length, g = (y) => {
    if (f && y < n[0])
      return r[0];
    let x = 0;
    if (m > 1)
      for (; x < n.length - 2 && !(y < n[x + 1]); x++)
        ;
    const S = /* @__PURE__ */ Yr(n[x], n[x + 1], y);
    return h[x](S);
  };
  return s ? (y) => g(Zt(n[0], n[d - 1], y)) : g;
}
function Fv(n, r) {
  const s = n[n.length - 1];
  for (let a = 1; a <= r; a++) {
    const u = /* @__PURE__ */ Yr(0, r, a);
    n.push(Ie(s, 1, u));
  }
}
function gm(n) {
  const r = [0];
  return Fv(r, n.length - 1), r;
}
function zv(n, r) {
  return n.map((s) => s * r);
}
function Ov(n, r) {
  return n.map(() => r || rm).splice(0, n.length - 1);
}
function Ki({ duration: n = 300, keyframes: r, times: s, ease: a = "easeInOut" }) {
  const u = /* @__PURE__ */ Q0(a) ? a.map(ch) : ch(a), d = {
    done: !1,
    value: r[0]
  }, f = zv(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    s && s.length === r.length ? s : gm(r),
    n
  ), h = Ku(f, r, {
    ease: Array.isArray(u) ? u : Ov(r, u)
  });
  return {
    calculatedDuration: n,
    next: (m) => (d.value = h(m), d.done = m >= n, d)
  };
}
const Bv = (n) => n !== null;
function Wo(n, { repeat: r, repeatType: s = "loop" }, a, u = 1) {
  const d = n.filter(Bv), h = u < 0 || r && s !== "loop" && r % 2 === 1 ? 0 : d.length - 1;
  return !h || a === void 0 ? d[h] : a;
}
const Uv = {
  decay: lu,
  inertia: lu,
  tween: Ki,
  keyframes: Ki,
  spring: Lo
};
function ym(n) {
  typeof n.type == "string" && (n.type = Uv[n.type]);
}
class Gu {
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
const Wv = (n) => n / 100;
class Do extends Gu {
  constructor(r) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      const { motionValue: s } = this.options;
      s && s.updatedAt !== yt.now() && this.tick(yt.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
    }, this.options = r, this.initAnimation(), this.play(), r.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: r } = this;
    ym(r);
    const { type: s = Ki, repeat: a = 0, repeatDelay: u = 0, repeatType: d, velocity: f = 0 } = r;
    let { keyframes: h } = r;
    const m = s || Ki;
    m !== Ki && typeof h[0] != "number" && (this.mixKeyframes = ts(Wv, hm(h[0], h[1])), h = [0, 100]);
    const g = m({ ...r, keyframes: h });
    d === "mirror" && (this.mirroredGenerator = m({
      ...r,
      keyframes: [...h].reverse(),
      velocity: -f
    })), g.calculatedDuration === null && (g.calculatedDuration = $u(g));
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
    const { delay: g = 0, keyframes: y, repeat: x, repeatType: S, repeatDelay: R, type: A, onUpdate: j, finalKeyframe: D } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, r) : this.speed < 0 && (this.startTime = Math.min(r - u / this.speed, this.startTime)), s ? this.currentTime = r : this.updateTime(r);
    const F = this.currentTime - g * (this.playbackSpeed >= 0 ? 1 : -1), z = this.playbackSpeed >= 0 ? F < 0 : F > u;
    this.currentTime = Math.max(F, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = u);
    let O = this.currentTime, U = a;
    if (x) {
      const Q = Math.min(this.currentTime, u) / h;
      let ke = Math.floor(Q), re = Q % 1;
      !re && Q >= 1 && (re = 1), re === 1 && ke--, ke = Math.min(ke, x + 1), ke % 2 && (S === "reverse" ? (re = 1 - re, R && (re -= R / h)) : S === "mirror" && (U = f)), O = Zt(0, 1, re) * h;
    }
    let q;
    z ? (this.delayState.value = y[0], q = this.delayState) : q = U.next(O), d && !z && (q.value = d(q.value));
    let { done: pe } = q;
    !z && m !== null && (pe = this.playbackSpeed >= 0 ? this.currentTime >= u : this.currentTime <= 0);
    const ee = this.holdTime === null && (this.state === "finished" || this.state === "running" && pe);
    return ee && A !== lu && (q.value = Wo(y, this.options, D, this.speed)), j && j(q.value), ee && this.finish(), q;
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
    return /* @__PURE__ */ Ot(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: r = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Ot(r);
  }
  get time() {
    return /* @__PURE__ */ Ot(this.currentTime);
  }
  set time(r) {
    r = /* @__PURE__ */ jt(r), this.currentTime = r, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = r : this.driver && (this.startTime = this.driver.now() - r / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = r, this.tick(r));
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
    return mm((a) => this.generator.next(a).value, r, s);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(r) {
    const s = this.playbackSpeed !== r;
    s && this.driver && this.updateTime(yt.now()), this.playbackSpeed = r, s && this.driver && (this.time = /* @__PURE__ */ Ot(this.currentTime));
  }
  play() {
    if (this.isStopped)
      return;
    const { driver: r = Av, startTime: s } = this.options;
    this.driver || (this.driver = r((u) => this.tick(u))), this.options.onPlay?.();
    const a = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = a) : this.holdTime !== null ? this.startTime = a - this.holdTime : this.startTime || (this.startTime = s ?? a), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(yt.now()), this.holdTime = this.currentTime;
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
function Hv(n) {
  for (let r = 1; r < n.length; r++)
    n[r] ?? (n[r] = n[r - 1]);
}
const dr = (n) => n * 180 / Math.PI, uu = (n) => {
  const r = dr(Math.atan2(n[1], n[0]));
  return cu(r);
}, bv = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (n) => (Math.abs(n[0]) + Math.abs(n[3])) / 2,
  rotate: uu,
  rotateZ: uu,
  skewX: (n) => dr(Math.atan(n[1])),
  skewY: (n) => dr(Math.atan(n[2])),
  skew: (n) => (Math.abs(n[1]) + Math.abs(n[2])) / 2
}, cu = (n) => (n = n % 360, n < 0 && (n += 360), n), yh = uu, vh = (n) => Math.sqrt(n[0] * n[0] + n[1] * n[1]), xh = (n) => Math.sqrt(n[4] * n[4] + n[5] * n[5]), $v = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: vh,
  scaleY: xh,
  scale: (n) => (vh(n) + xh(n)) / 2,
  rotateX: (n) => cu(dr(Math.atan2(n[6], n[5]))),
  rotateY: (n) => cu(dr(Math.atan2(-n[2], n[0]))),
  rotateZ: yh,
  rotate: yh,
  skewX: (n) => dr(Math.atan(n[4])),
  skewY: (n) => dr(Math.atan(n[1])),
  skew: (n) => (Math.abs(n[1]) + Math.abs(n[4])) / 2
};
function fu(n) {
  return n.includes("scale") ? 1 : 0;
}
function du(n, r) {
  if (!n || n === "none")
    return fu(r);
  const s = n.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let a, u;
  if (s)
    a = $v, u = s;
  else {
    const h = n.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    a = bv, u = h;
  }
  if (!u)
    return fu(r);
  const d = a[r], f = u[1].split(",").map(Gv);
  return typeof d == "function" ? d(f) : f[d];
}
const Kv = (n, r) => {
  const { transform: s = "none" } = getComputedStyle(n);
  return du(s, r);
};
function Gv(n) {
  return parseFloat(n.trim());
}
const Jr = [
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
], Zr = /* @__PURE__ */ new Set([...Jr, "pathRotation"]), wh = (n) => n === qr || n === Z, Yv = /* @__PURE__ */ new Set(["x", "y", "z"]), Qv = Jr.filter((n) => !Yv.has(n));
function Xv(n) {
  const r = [];
  return Qv.forEach((s) => {
    const a = n.getValue(s);
    a !== void 0 && (r.push([s, a.get()]), a.set(s.startsWith("scale") ? 1 : 0));
  }), r;
}
const $n = {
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
  x: (n, { transform: r }) => du(r, "x"),
  y: (n, { transform: r }) => du(r, "y")
};
$n.translateX = $n.x;
$n.translateY = $n.y;
const pr = /* @__PURE__ */ new Set();
let hu = !1, pu = !1, mu = !1;
function vm() {
  if (pu) {
    const n = Array.from(pr).filter((a) => a.needsMeasurement), r = new Set(n.map((a) => a.element)), s = /* @__PURE__ */ new Map();
    r.forEach((a) => {
      const u = Xv(a);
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
  pu = !1, hu = !1, pr.forEach((n) => n.complete(mu)), pr.clear();
}
function xm() {
  pr.forEach((n) => {
    n.readKeyframes(), n.needsMeasurement && (pu = !0);
  });
}
function qv() {
  mu = !0, xm(), vm(), mu = !1;
}
class Yu {
  constructor(r, s, a, u, d, f = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...r], this.onComplete = s, this.name = a, this.motionValue = u, this.element = d, this.isAsync = f;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (pr.add(this), hu || (hu = !0, Te.read(xm), Te.resolveKeyframes(vm))) : (this.readKeyframes(), this.complete());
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
    Hv(r);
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
const Jv = (n) => n.startsWith("--");
function wm(n, r, s) {
  Jv(r) ? n.style.setProperty(r, s) : n.style[r] = s;
}
const Zv = {};
function Qu(n, r) {
  const s = /* @__PURE__ */ Yp(n);
  return () => Zv[r] ?? s();
}
const Xu = /* @__PURE__ */ Qu(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Sm = /* @__PURE__ */ Qu(() => window.ViewTimeline !== void 0, "viewTimeline"), km = /* @__PURE__ */ Qu(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Hi = ([n, r, s, a]) => `cubic-bezier(${n}, ${r}, ${s}, ${a})`, Sh = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Hi([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Hi([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Hi([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Hi([0.33, 1.53, 0.69, 0.99])
};
function Pm(n, r) {
  if (n)
    return typeof n == "function" ? km() ? pm(n, r) : "ease-out" : /* @__PURE__ */ im(n) ? Hi(n) : Array.isArray(n) ? n.map((s) => Pm(s, r) || Sh.easeOut) : Sh[n];
}
function e1(n, r, s, { delay: a = 0, duration: u = 300, repeat: d = 0, repeatType: f = "loop", ease: h = "easeOut", times: m } = {}, g = void 0) {
  const y = {
    [r]: s
  };
  m && (y.offset = m);
  const x = Pm(h, u);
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
function Tm(n) {
  return typeof n == "function" && "applyToOptions" in n;
}
function t1({ type: n, ...r }) {
  return Tm(n) && km() ? n.applyToOptions(r) : (r.duration ?? (r.duration = 300), r.ease ?? (r.ease = "easeOut"), r);
}
class Em extends Gu {
  constructor(r) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !r)
      return;
    const { element: s, name: a, keyframes: u, pseudoElement: d, allowFlatten: f = !1, finalKeyframe: h, onComplete: m } = r;
    this.isPseudoElement = !!d, this.allowFlatten = f, this.options = r, Uo(typeof r.type != "string");
    const g = t1(r);
    this.animation = e1(s, a, u, g, d), g.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !d) {
        const y = Wo(u, this.options, h, this.speed);
        this.updateMotionValue && this.updateMotionValue(y), wm(s, a, y), this.animation.cancel();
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
    return /* @__PURE__ */ Ot(Number(r));
  }
  get iterationDuration() {
    const { delay: r = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Ot(r);
  }
  get time() {
    return /* @__PURE__ */ Ot(Number(this.animation.currentTime) || 0);
  }
  set time(r) {
    const s = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ jt(r), s && this.animation.pause();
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
    return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, r && Xu() ? (this.animation.timeline = r, s && (this.animation.rangeStart = s), a && (this.animation.rangeEnd = a), Et) : u(this);
  }
}
const Cm = {
  anticipate: em,
  backInOut: Zp,
  circInOut: nm
};
function n1(n) {
  return n in Cm;
}
function r1(n) {
  typeof n.ease == "string" && n1(n.ease) && (n.ease = Cm[n.ease]);
}
const bl = 10;
class i1 extends Em {
  constructor(r) {
    r1(r), ym(r), super(r), r.startTime !== void 0 && r.autoplay !== !1 && (this.startTime = r.startTime), this.options = r;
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
    const h = new Do({
      ...f,
      autoplay: !1
    }), m = Math.max(bl, yt.now() - this.startTime), g = Zt(0, bl, m - bl), y = h.sample(m).value, { name: x } = this.options;
    d && x && wm(d, x, y), s.setWithVelocity(h.sample(Math.max(0, m - g)).value, y, g), h.stop();
  }
}
const kh = (n, r) => r === "zIndex" ? !1 : !!(typeof n == "number" || Array.isArray(n) || typeof n == "string" && // It's animatable if we have a string
(Jt.test(n) || n === "0") && // And it contains numbers and/or colors
!n.startsWith("url("));
function s1(n) {
  const r = n[0];
  if (n.length === 1)
    return !0;
  for (let s = 0; s < n.length; s++)
    if (n[s] !== r)
      return !0;
}
function o1(n, r, s, a) {
  const u = n[0];
  if (u === null)
    return !1;
  if (r === "display" || r === "visibility")
    return !0;
  const d = n[n.length - 1], f = kh(u, r), h = kh(d, r);
  return !f || !h ? !1 : s1(n) || (s === "spring" || Tm(s)) && a;
}
function gu(n) {
  n.duration = 0, n.type = "keyframes";
}
const Am = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), a1 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function l1(n) {
  for (let r = 0; r < n.length; r++)
    if (typeof n[r] == "string" && a1.test(n[r]))
      return !0;
  return !1;
}
const u1 = /* @__PURE__ */ new Set([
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
]), c1 = /* @__PURE__ */ Yp(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function f1(n) {
  const { motionValue: r, name: s, repeatDelay: a, repeatType: u, damping: d, type: f, keyframes: h } = n, m = r?.owner?.current;
  if (!(m instanceof HTMLElement) && !(m instanceof SVGElement))
    return !1;
  const { onUpdate: g, transformTemplate: y } = r.owner.getProps();
  return c1() && s && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Am.has(s) || u1.has(s) && l1(h)) && (s !== "transform" || !y) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !g && !a && u !== "mirror" && d !== 0 && f !== "inertia";
}
const d1 = 40;
class h1 extends Gu {
  constructor({ autoplay: r = !0, delay: s = 0, type: a = "keyframes", repeat: u = 0, repeatDelay: d = 0, repeatType: f = "loop", keyframes: h, name: m, motionValue: g, element: y, ...x }) {
    super(), this.stop = () => {
      this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
    }, this.createdAt = yt.now();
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
    }, R = y?.KeyframeResolver || Yu;
    this.keyframeResolver = new R(h, (A, j, D) => this.onKeyframesResolved(A, j, S, !D), m, g, y), this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(r, s, a, u) {
    this.keyframeResolver = void 0;
    const { name: d, type: f, velocity: h, delay: m, isHandoff: g, onUpdate: y } = a;
    this.resolvedAt = yt.now();
    let x = !0;
    o1(r, d, f, h) || (x = !1, (Kn.instantAnimations || !m) && y?.(Wo(r, a, s)), r[0] = r[r.length - 1], gu(a), a.repeat = 0);
    const R = {
      startTime: u ? this.resolvedAt ? this.resolvedAt - this.createdAt > d1 ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: s,
      ...a,
      keyframes: r
    }, A = x && !g && f1(R), j = R.motionValue?.owner?.current;
    let D;
    if (A)
      try {
        D = new i1({
          ...R,
          element: j
        });
      } catch {
        D = new Do(R);
      }
    else
      D = new Do(R);
    D.finished.then(() => {
      this.notifyFinished();
    }).catch(Et), this.pendingTimeline && (this.stopTimeline = D.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = D;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(r, s) {
    return this.finished.finally(r).then(() => {
    });
  }
  get animation() {
    return this._animation || (this.keyframeResolver?.resume(), qv()), this._animation;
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
function Mm(n, r, s, a = 0, u = 1) {
  const d = Array.from(n).sort((g, y) => g.sortNodePosition(y)).indexOf(r), f = n.size, h = (f - 1) * a;
  return typeof s == "function" ? s(d, f) : u === 1 ? d * a : h - d * a;
}
const Ph = 30, p1 = (n) => !isNaN(parseFloat(n)), Gi = {
  current: void 0
};
class m1 {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(r, s = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (a) => {
      const u = yt.now();
      if (this.updatedAt !== u && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(a), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents))
        for (const d of this.dependents)
          d.dirty();
    }, this.hasAnimated = !1, this.setCurrent(r), this.owner = s.owner;
  }
  setCurrent(r) {
    this.current = r, this.updatedAt = yt.now(), this.canTrackVelocity === null && r !== void 0 && (this.canTrackVelocity = p1(this.current));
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
    this.events[r] || (this.events[r] = new Fu());
    const a = this.events[r].add(s);
    return r === "change" ? () => {
      a(), Te.read(() => {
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
    return Gi.current && Gi.current.push(this), this.current;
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
    const r = yt.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || r - this.updatedAt > Ph)
      return 0;
    const s = Math.min(this.updatedAt - this.prevUpdatedAt, Ph);
    return /* @__PURE__ */ zu(parseFloat(this.current) - parseFloat(this.prevFrameValue), s);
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
function qt(n, r) {
  return new m1(n, r);
}
function qu(n, r) {
  if (n?.inherit && r) {
    const { inherit: s, ...a } = n;
    return { ...r, ...a };
  }
  return n;
}
function Ju(n, r) {
  const s = n?.[r] ?? n?.default ?? n;
  return s !== n ? qu(s, n) : s;
}
const g1 = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, y1 = (n) => ({
  type: "spring",
  stiffness: 550,
  damping: n === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), v1 = {
  type: "keyframes",
  duration: 0.8
}, x1 = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, w1 = (n, { keyframes: r }) => r.length > 2 ? v1 : Zr.has(n) ? n.startsWith("scale") ? y1(r[1]) : g1 : x1, S1 = /* @__PURE__ */ new Set([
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
function k1(n) {
  for (const r in n)
    if (!S1.has(r))
      return !0;
  return !1;
}
const Zu = (n, r, s, a = {}, u, d) => (f) => {
  const h = Ju(a, n) || {}, m = h.delay || a.delay || 0;
  let { elapsed: g = 0 } = a;
  g = g - /* @__PURE__ */ jt(m);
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
  k1(h) || Object.assign(y, w1(n, y)), y.duration && (y.duration = /* @__PURE__ */ jt(y.duration)), y.repeatDelay && (y.repeatDelay = /* @__PURE__ */ jt(y.repeatDelay)), y.from !== void 0 && (y.keyframes[0] = y.from);
  let x = !1;
  if ((y.type === !1 || y.duration === 0 && !y.repeatDelay) && (gu(y), y.delay === 0 && (x = !0)), (Kn.instantAnimations || Kn.skipAnimations || u?.shouldSkipAnimations || h.skipAnimations) && (x = !0, gu(y), y.delay = 0), y.allowFlatten = !h.type && !h.ease, x && !d && r.get() !== void 0) {
    const S = Wo(y.keyframes, h);
    if (S !== void 0) {
      Te.update(() => {
        y.onUpdate(S), y.onComplete();
      });
      return;
    }
  }
  return h.isSync ? new Do(y) : new h1(y);
}, P1 = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function T1(n) {
  const r = P1.exec(n);
  if (!r)
    return [,];
  const [, s, a, u] = r;
  return [`--${s ?? a}`, u];
}
function Rm(n, r, s = 1) {
  const [a, u] = T1(n);
  if (!a)
    return;
  const d = window.getComputedStyle(r).getPropertyValue(a);
  if (d) {
    const f = d.trim();
    return $p(f) ? parseFloat(f) : f;
  }
  return Uu(u) ? Rm(u, r, s + 1) : u;
}
function Th(n) {
  const r = [{}, {}];
  return n?.values.forEach((s, a) => {
    r[0][a] = s.get(), r[1][a] = s.getVelocity();
  }), r;
}
function ec(n, r, s, a) {
  if (typeof r == "function") {
    const [u, d] = Th(a);
    r = r(s !== void 0 ? s : n.custom, u, d);
  }
  if (typeof r == "string" && (r = n.variants && n.variants[r]), typeof r == "function") {
    const [u, d] = Th(a);
    r = r(s !== void 0 ? s : n.custom, u, d);
  }
  return r;
}
function mr(n, r, s) {
  const a = n.getProps();
  return ec(a, r, s !== void 0 ? s : a.custom, n);
}
const jm = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...Jr
]), yu = (n) => Array.isArray(n);
function E1(n, r, s) {
  n.hasValue(r) ? n.getValue(r).set(s) : n.addValue(r, qt(s));
}
function C1(n) {
  return yu(n) ? n[n.length - 1] || 0 : n;
}
function A1(n, r) {
  const s = mr(n, r);
  let { transitionEnd: a = {}, transition: u = {}, ...d } = s || {};
  d = { ...d, ...a };
  for (const f in d) {
    const h = C1(d[f]);
    E1(n, f, h);
  }
}
const lt = (n) => !!(n && n.getVelocity);
function M1(n) {
  return !!(lt(n) && n.add);
}
function vu(n, r) {
  const s = n.getValue("willChange");
  if (M1(s))
    return s.add(r);
  if (!s && Kn.WillChange) {
    const a = new Kn.WillChange("auto");
    n.addValue("willChange", a), a.add(r);
  }
}
function tc(n) {
  return n.replace(/([A-Z])/g, (r) => `-${r.toLowerCase()}`);
}
const R1 = "framerAppearId", Lm = "data-" + tc(R1);
function Dm(n) {
  return n.props[Lm];
}
function j1({ protectedKeys: n, needsAnimating: r }, s) {
  const a = n.hasOwnProperty(s) && r[s] !== !0;
  return r[s] = !1, a;
}
function Nm(n, r, { delay: s = 0, transitionOverride: a, type: u } = {}) {
  let { transition: d, transitionEnd: f, ...h } = r;
  const m = n.getDefaultTransition();
  d = d ? qu(d, m) : m;
  const g = d?.reduceMotion, y = d?.skipAnimations;
  a && (d = a);
  const x = [], S = u && n.animationState && n.animationState.getState()[u], R = d?.path;
  R && R.animateVisualElement(n, h, d, s, x);
  for (const A in h) {
    const j = n.getValue(A, n.latestValues[A] ?? null), D = h[A];
    if (D === void 0 || S && j1(S, A))
      continue;
    const F = {
      delay: s,
      ...Ju(d || {}, A)
    };
    y && (F.skipAnimations = !0);
    const z = j.get();
    if (z !== void 0 && !j.isAnimating() && !Array.isArray(D) && D === z && !F.velocity) {
      Te.update(() => j.set(D));
      continue;
    }
    let O = !1;
    if (window.MotionHandoffAnimation) {
      const pe = Dm(n);
      if (pe) {
        const ee = window.MotionHandoffAnimation(pe, A, Te);
        ee !== null && (F.startTime = ee, O = !0);
      }
    }
    vu(n, A);
    const U = g ?? n.shouldReduceMotion;
    j.start(Zu(A, j, D, U && jm.has(A) ? { type: !1 } : F, n, O));
    const q = j.animation;
    q && x.push(q);
  }
  if (f) {
    const A = () => Te.update(() => {
      f && A1(n, f);
    });
    x.length ? Promise.all(x).then(A) : A();
  }
  return x;
}
function xu(n, r, s = {}) {
  const a = mr(n, r, s.type === "exit" ? n.presenceContext?.custom : void 0);
  let { transition: u = n.getDefaultTransition() || {} } = a || {};
  s.transitionOverride && (u = s.transitionOverride);
  const d = a ? () => Promise.all(Nm(n, a, s)) : () => Promise.resolve(), f = n.variantChildren && n.variantChildren.size ? (m = 0) => {
    const { delayChildren: g = 0, staggerChildren: y, staggerDirection: x } = u;
    return L1(n, r, m, g, y, x, s);
  } : () => Promise.resolve(), { when: h } = u;
  if (h) {
    const [m, g] = h === "beforeChildren" ? [d, f] : [f, d];
    return m().then(() => g());
  } else
    return Promise.all([d(), f(s.delay)]);
}
function L1(n, r, s = 0, a = 0, u = 0, d = 1, f) {
  const h = [];
  for (const m of n.variantChildren)
    m.notify("AnimationStart", r), h.push(xu(m, r, {
      ...f,
      delay: s + (typeof a == "function" ? 0 : a) + Mm(n.variantChildren, m, a, u, d)
    }).then(() => m.notify("AnimationComplete", r)));
  return Promise.all(h);
}
function D1(n, r, s = {}) {
  n.notify("AnimationStart", r);
  let a;
  if (Array.isArray(r)) {
    const u = r.map((d) => xu(n, d, s));
    a = Promise.all(u);
  } else if (typeof r == "string")
    a = xu(n, r, s);
  else {
    const u = typeof r == "function" ? mr(n, r, s.custom) : r;
    a = Promise.all(Nm(n, u, s));
  }
  return a.then(() => {
    n.notify("AnimationComplete", r);
  });
}
const N1 = {
  test: (n) => n === "auto",
  parse: (n) => n
}, Vm = (n) => (r) => r.test(n), _m = [qr, Z, fn, kn, lv, av, N1], Eh = (n) => _m.find(Vm(n));
function V1(n) {
  return typeof n == "number" ? n === 0 : n !== null ? n === "none" || n === "0" || Gp(n) : !0;
}
const _1 = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function I1(n) {
  const [r, s] = n.slice(0, -1).split("(");
  if (r === "drop-shadow")
    return n;
  const [a] = s.match(Wu) || [];
  if (!a)
    return n;
  const u = s.replace(a, "");
  let d = _1.has(r) ? 1 : 0;
  return a !== s && (d *= 100), r + "(" + d + u + ")";
}
const F1 = /\b([a-z-]*)\(.*?\)/gu, wu = {
  ...Jt,
  getAnimatableNone: (n) => {
    const r = n.match(F1);
    return r ? r.map(I1).join(" ") : n;
  }
}, Su = {
  ...Jt,
  getAnimatableNone: (n) => {
    const r = Jt.parse(n);
    return Jt.createTransformer(n)(r.map((a) => typeof a == "number" ? 0 : typeof a == "object" ? { ...a, alpha: 1 } : a));
  }
}, Ch = {
  ...qr,
  transform: Math.round
}, z1 = {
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
  scale: mo,
  scaleX: mo,
  scaleY: mo,
  scaleZ: mo,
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
  opacity: Xi,
  originX: dh,
  originY: dh,
  originZ: Z
}, No = {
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
  ...z1,
  zIndex: Ch,
  // SVG
  fillOpacity: Xi,
  strokeOpacity: Xi,
  numOctaves: Ch
}, O1 = {
  ...No,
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
  filter: wu,
  WebkitFilter: wu,
  mask: Su,
  WebkitMask: Su
}, Im = (n) => O1[n], B1 = /* @__PURE__ */ new Set([wu, Su]);
function Fm(n, r) {
  let s = Im(n);
  return B1.has(s) || (s = Jt), s.getAnimatableNone ? s.getAnimatableNone(r) : void 0;
}
const U1 = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function W1(n, r, s) {
  let a = 0, u;
  for (; a < n.length && !u; ) {
    const d = n[a];
    typeof d == "string" && !U1.has(d) && Qr(d).values.length && (u = n[a]), a++;
  }
  if (u && s)
    for (const d of r)
      n[d] = Fm(s, u);
}
class H1 extends Yu {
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
      if (typeof x == "string" && (x = x.trim(), Uu(x))) {
        const S = Rm(x, s.current);
        S !== void 0 && (r[y] = S), y === r.length - 1 && (this.finalKeyframe = x);
      }
    }
    if (this.resolveNoneKeyframes(), !jm.has(a) || r.length !== 2)
      return;
    const [u, d] = r, f = Eh(u), h = Eh(d), m = fh(u), g = fh(d);
    if (m !== g && $n[a]) {
      this.needsMeasurement = !0;
      return;
    }
    if (f !== h)
      if (wh(f) && wh(h))
        for (let y = 0; y < r.length; y++) {
          const x = r[y];
          typeof x == "string" && (r[y] = parseFloat(x));
        }
      else $n[a] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: r, name: s } = this, a = [];
    for (let u = 0; u < r.length; u++)
      (r[u] === null || V1(r[u])) && a.push(u);
    a.length && W1(r, a, s);
  }
  measureInitialState() {
    const { element: r, unresolvedKeyframes: s, name: a } = this;
    if (!r || !r.current)
      return;
    a === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = $n[a](r.measureViewportBox(), window.getComputedStyle(r.current)), s[0] = this.measuredOrigin;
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
    a[d] = $n[s](r.measureViewportBox(), window.getComputedStyle(r.current)), f !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = f), this.removedTransforms?.length && this.removedTransforms.forEach(([h, m]) => {
      r.getValue(h).set(m);
    }), this.resolveNoneKeyframes();
  }
}
const nc = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function zm(n, r, s) {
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
const ku = (n, r) => r && typeof n == "number" ? r.transform(n) : n;
function Om(n) {
  return Kp(n) && "offsetHeight" in n && !("ownerSVGElement" in n);
}
const { schedule: Xr, cancel: Bm } = /* @__PURE__ */ sm(queueMicrotask, !1), Xt = {
  x: !1,
  y: !1
};
function Um() {
  return Xt.x || Xt.y;
}
function b1(n) {
  return n === "x" || n === "y" ? Xt[n] ? null : (Xt[n] = !0, () => {
    Xt[n] = !1;
  }) : Xt.x || Xt.y ? null : (Xt.x = Xt.y = !0, () => {
    Xt.x = Xt.y = !1;
  });
}
function Wm(n, r) {
  const s = zm(n), a = new AbortController(), u = {
    passive: !0,
    ...r,
    signal: a.signal
  };
  return [s, u, () => a.abort()];
}
function $1(n) {
  return !(n.pointerType === "touch" || Um());
}
function K1(n, r, s = {}) {
  const [a, u, d] = Wm(n, s);
  return a.forEach((f) => {
    let h = !1, m = !1, g;
    const y = () => {
      f.removeEventListener("pointerleave", A);
    }, x = (D) => {
      g && (g(D), g = void 0), y();
    }, S = (D) => {
      h = !1, window.removeEventListener("pointerup", S), window.removeEventListener("pointercancel", S), m && (m = !1, x(D));
    }, R = () => {
      h = !0, window.addEventListener("pointerup", S, u), window.addEventListener("pointercancel", S, u);
    }, A = (D) => {
      if (D.pointerType !== "touch") {
        if (h) {
          m = !0;
          return;
        }
        x(D);
      }
    }, j = (D) => {
      if (!$1(D))
        return;
      m = !1;
      const F = r(f, D);
      typeof F == "function" && (g = F, f.addEventListener("pointerleave", A, u));
    };
    f.addEventListener("pointerenter", j, u), f.addEventListener("pointerdown", R, u);
  }), d;
}
const Hm = (n, r) => r ? n === r ? !0 : Hm(n, r.parentElement) : !1, rc = (n) => n.pointerType === "mouse" ? typeof n.button != "number" || n.button <= 0 : n.isPrimary !== !1, G1 = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function Y1(n) {
  return G1.has(n.tagName) || n.isContentEditable === !0;
}
const Q1 = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function X1(n) {
  return Q1.has(n.tagName) || n.isContentEditable === !0;
}
const wo = /* @__PURE__ */ new WeakSet();
function Ah(n) {
  return (r) => {
    r.key === "Enter" && n(r);
  };
}
function $l(n, r) {
  n.dispatchEvent(new PointerEvent("pointer" + r, { isPrimary: !0, bubbles: !0 }));
}
const q1 = (n, r) => {
  const s = n.currentTarget;
  if (!s)
    return;
  const a = Ah(() => {
    if (wo.has(s))
      return;
    $l(s, "down");
    const u = Ah(() => {
      $l(s, "up");
    }), d = () => $l(s, "cancel");
    s.addEventListener("keyup", u, r), s.addEventListener("blur", d, r);
  });
  s.addEventListener("keydown", a, r), s.addEventListener("blur", () => s.removeEventListener("keydown", a), r);
};
function Mh(n) {
  return rc(n) && !Um();
}
const Rh = /* @__PURE__ */ new WeakSet();
function J1(n, r, s = {}) {
  const [a, u, d] = Wm(n, s), f = (h) => {
    const m = h.currentTarget;
    if (!Mh(h) || Rh.has(h))
      return;
    wo.add(m), s.stopPropagation && Rh.add(h);
    const g = r(m, h), y = { ...u, capture: !0 }, x = (A, j) => {
      window.removeEventListener("pointerup", S, y), window.removeEventListener("pointercancel", R, y), wo.has(m) && wo.delete(m), Mh(A) && typeof g == "function" && g(A, { success: j });
    }, S = (A) => {
      x(A, m === window || m === document || s.useGlobalTarget || Hm(m, A.target));
    }, R = (A) => {
      x(A, !1);
    };
    window.addEventListener("pointerup", S, y), window.addEventListener("pointercancel", R, y);
  };
  return a.forEach((h) => {
    (s.useGlobalTarget ? window : h).addEventListener("pointerdown", f, u), Om(h) && (h.addEventListener("focus", (g) => q1(g, u)), !Y1(h) && !h.hasAttribute("tabindex") && (h.tabIndex = 0));
  }), d;
}
function ic(n) {
  return Kp(n) && "ownerSVGElement" in n;
}
const So = /* @__PURE__ */ new WeakMap();
let ko;
const bm = (n, r, s) => (a, u) => u && u[0] ? u[0][n + "Size"] : ic(a) && "getBBox" in a ? a.getBBox()[r] : a[s], Z1 = /* @__PURE__ */ bm("inline", "width", "offsetWidth"), ex = /* @__PURE__ */ bm("block", "height", "offsetHeight");
function tx({ target: n, borderBoxSize: r }) {
  So.get(n)?.forEach((s) => {
    s(n, {
      get width() {
        return Z1(n, r);
      },
      get height() {
        return ex(n, r);
      }
    });
  });
}
function nx(n) {
  n.forEach(tx);
}
function rx() {
  typeof ResizeObserver > "u" || (ko = new ResizeObserver(nx));
}
function ix(n, r) {
  ko || rx();
  const s = zm(n);
  return s.forEach((a) => {
    let u = So.get(a);
    u || (u = /* @__PURE__ */ new Set(), So.set(a, u)), u.add(r), ko?.observe(a);
  }), () => {
    s.forEach((a) => {
      const u = So.get(a);
      u?.delete(r), u?.size || ko?.unobserve(a);
    });
  };
}
const Po = /* @__PURE__ */ new Set();
let $r;
function sx() {
  $r = () => {
    const n = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Po.forEach((r) => r(n));
  }, window.addEventListener("resize", $r);
}
function ox(n) {
  return Po.add(n), $r || sx(), () => {
    Po.delete(n), !Po.size && typeof $r == "function" && (window.removeEventListener("resize", $r), $r = void 0);
  };
}
function Pu(n, r) {
  return typeof n == "function" ? ox(n) : ix(n, r);
}
function $m(n, r) {
  let s;
  const a = () => {
    const { currentTime: u } = r, f = (u === null ? 0 : u.value) / 100;
    s !== f && n(f), s = f;
  };
  return Te.preUpdate(a, !0), () => Bt(a);
}
function ax(n) {
  return ic(n) && n.tagName === "svg";
}
function lx(...n) {
  const r = !Array.isArray(n[0]), s = r ? 0 : -1, a = n[0 + s], u = n[1 + s], d = n[2 + s], f = n[3 + s], h = Ku(u, d, f);
  return r ? h(a) : h;
}
const ux = [..._m, Xe, Jt], cx = (n) => ux.find(Vm(n)), jh = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Kr = () => ({
  x: jh(),
  y: jh()
}), Lh = () => ({ min: 0, max: 0 }), Ze = () => ({
  x: Lh(),
  y: Lh()
}), fx = /* @__PURE__ */ new WeakMap();
function Ho(n) {
  return n !== null && typeof n == "object" && typeof n.start == "function";
}
function qi(n) {
  return typeof n == "string" || Array.isArray(n);
}
const sc = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], oc = ["initial", ...sc];
function bo(n) {
  return Ho(n.animate) || oc.some((r) => qi(n[r]));
}
function Km(n) {
  return !!(bo(n) || n.variants);
}
function dx(n, r, s) {
  for (const a in r) {
    const u = r[a], d = s[a];
    if (lt(u))
      n.addValue(a, u);
    else if (lt(d))
      n.addValue(a, qt(u, { owner: n }));
    else if (d !== u)
      if (n.hasValue(a)) {
        const f = n.getValue(a);
        f.liveStyle === !0 ? f.jump(u) : f.hasAnimated || f.set(u);
      } else {
        const f = n.getStaticValue(a);
        n.addValue(a, qt(f !== void 0 ? f : u, { owner: n }));
      }
  }
  for (const a in s)
    r[a] === void 0 && n.removeValue(a);
  return r;
}
const Vo = { current: null }, ac = { current: !1 }, hx = typeof window < "u";
function Gm() {
  if (ac.current = !0, !!hx)
    if (window.matchMedia) {
      const n = window.matchMedia("(prefers-reduced-motion)"), r = () => Vo.current = n.matches;
      n.addEventListener("change", r), r();
    } else
      Vo.current = !1;
}
const Dh = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let _o = {};
function Ym(n) {
  _o = n;
}
function px() {
  return _o;
}
class mx {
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
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = Yu, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const R = yt.now();
      this.renderScheduledAt < R && (this.renderScheduledAt = R, Te.render(this.render, !1, !0));
    };
    const { latestValues: g, renderState: y } = h;
    this.latestValues = g, this.baseTarget = { ...g }, this.initialValues = s.initial ? { ...g } : {}, this.renderState = y, this.parent = r, this.props = s, this.presenceContext = a, this.depth = r ? r.depth + 1 : 0, this.reducedMotionConfig = u, this.skipAnimationsConfig = d, this.options = m, this.blockInitialAnimation = !!f, this.isControllingVariants = bo(s), this.isVariantNode = Km(s), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(r && r.current);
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
    this.current = r, fx.set(r, this), this.projection && !this.projection.instance && this.projection.mount(r), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((s, a) => this.bindToMotionValue(a, s)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (ac.current || Gm(), this.shouldReduceMotion = Vo.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    this.projection && this.projection.unmount(), Bt(this.notifyUpdate), Bt(this.render), this.valueSubscriptions.forEach((r) => r()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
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
    if (this.valueSubscriptions.has(r) && this.valueSubscriptions.get(r)(), s.accelerate && Am.has(r) && this.current instanceof HTMLElement) {
      const { factory: f, keyframes: h, times: m, ease: g, duration: y } = s.accelerate, x = new Em({
        element: this.current,
        name: r,
        keyframes: h,
        times: m,
        ease: g,
        duration: /* @__PURE__ */ jt(y)
      }), S = f(x);
      this.valueSubscriptions.set(r, () => {
        S(), x.cancel();
      });
      return;
    }
    const a = Zr.has(r);
    a && this.onBindTransform && this.onBindTransform();
    const u = s.on("change", (f) => {
      this.latestValues[r] = f, this.props.onUpdate && Te.preRender(this.notifyUpdate), a && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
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
    for (r in _o) {
      const s = _o[r];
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
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Ze();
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
    for (let a = 0; a < Dh.length; a++) {
      const u = Dh[a];
      this.propEventSubscriptions[u] && (this.propEventSubscriptions[u](), delete this.propEventSubscriptions[u]);
      const d = "on" + u, f = r[d];
      f && (this.propEventSubscriptions[u] = this.on(u, f));
    }
    this.prevMotionValues = dx(this, this.scrapeMotionValuesFromProps(r, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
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
    return a === void 0 && s !== void 0 && (a = qt(s === null ? void 0 : s, { owner: this }), this.addValue(r, a)), a;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(r, s) {
    let a = this.latestValues[r] !== void 0 || !this.current ? this.latestValues[r] : this.getBaseTargetFromProps(this.props, r) ?? this.readValueFromInstance(this.current, r, this.options);
    return a != null && (typeof a == "string" && ($p(a) || Gp(a)) ? a = parseFloat(a) : !cx(a) && Jt.test(s) && (a = Fm(r, s)), this.setBaseTarget(r, lt(a) ? a.get() : a)), lt(a) ? a.get() : a;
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
      const d = ec(this.props, s, this.presenceContext?.custom);
      d && (a = d[r]);
    }
    if (s && a !== void 0)
      return a;
    const u = this.getBaseTargetFromProps(this.props, r);
    return u !== void 0 && !lt(u) ? u : this.initialValues[r] !== void 0 && a === void 0 ? void 0 : this.baseTarget[r];
  }
  on(r, s) {
    return this.events[r] || (this.events[r] = new Fu()), this.events[r].add(s);
  }
  notify(r, ...s) {
    this.events[r] && this.events[r].notify(...s);
  }
  scheduleRenderMicrotask() {
    Xr.render(this.render);
  }
}
class Qm extends mx {
  constructor() {
    super(...arguments), this.KeyframeResolver = H1;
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
class Gn {
  constructor(r) {
    this.isMounted = !1, this.node = r;
  }
  update() {
  }
}
function Xm({ top: n, left: r, right: s, bottom: a }) {
  return {
    x: { min: r, max: s },
    y: { min: n, max: a }
  };
}
function gx({ x: n, y: r }) {
  return { top: r.min, right: n.max, bottom: r.max, left: n.min };
}
function yx(n, r) {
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
function Kl(n) {
  return n === void 0 || n === 1;
}
function Tu({ scale: n, scaleX: r, scaleY: s }) {
  return !Kl(n) || !Kl(r) || !Kl(s);
}
function cr(n) {
  return Tu(n) || qm(n) || n.z || n.rotate || n.rotateX || n.rotateY || n.skewX || n.skewY;
}
function qm(n) {
  return Nh(n.x) || Nh(n.y);
}
function Nh(n) {
  return n && n !== "0%";
}
function Io(n, r, s) {
  const a = n - s, u = r * a;
  return s + u;
}
function Vh(n, r, s, a, u) {
  return u !== void 0 && (n = Io(n, u, a)), Io(n, s, a) + r;
}
function Eu(n, r = 0, s = 1, a, u) {
  n.min = Vh(n.min, r, s, a, u), n.max = Vh(n.max, r, s, a, u);
}
function Jm(n, { x: r, y: s }) {
  Eu(n.x, r.translate, r.scale, r.originPoint), Eu(n.y, s.translate, s.scale, s.originPoint);
}
const _h = 0.999999999999, Ih = 1.0000000000001;
function vx(n, r, s, a = !1) {
  const u = s.length;
  if (!u)
    return;
  r.x = r.y = 1;
  let d, f;
  for (let h = 0; h < u; h++) {
    d = s[h], f = d.projectionDelta;
    const { visualElement: m } = d.options;
    m && m.props.style && m.props.style.display === "contents" || (a && d.options.layoutScroll && d.scroll && d !== d.root && (cn(n.x, -d.scroll.offset.x), cn(n.y, -d.scroll.offset.y)), f && (r.x *= f.x.scale, r.y *= f.y.scale, Jm(n, f)), a && cr(d.latestValues) && To(n, d.latestValues, d.layout?.layoutBox));
  }
  r.x < Ih && r.x > _h && (r.x = 1), r.y < Ih && r.y > _h && (r.y = 1);
}
function cn(n, r) {
  n.min += r, n.max += r;
}
function Fh(n, r, s, a, u = 0.5) {
  const d = Ie(n.min, n.max, u);
  Eu(n, r, s, d, a);
}
function zh(n, r) {
  return typeof n == "string" ? parseFloat(n) / 100 * (r.max - r.min) : n;
}
function To(n, r, s) {
  const a = s ?? n;
  Fh(n.x, zh(r.x, a.x), r.scaleX, r.scale, r.originX), Fh(n.y, zh(r.y, a.y), r.scaleY, r.scale, r.originY);
}
function Zm(n, r) {
  return Xm(yx(n.getBoundingClientRect(), r));
}
function xx(n, r, s) {
  const a = Zm(n, s), { scroll: u } = r;
  return u && (cn(a.x, u.offset.x), cn(a.y, u.offset.y)), a;
}
const wx = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Sx = Jr.length;
function kx(n, r, s) {
  let a = "", u = !0;
  for (let f = 0; f < Sx; f++) {
    const h = Jr[f], m = n[h];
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
      const y = ku(m, No[h]);
      if (!g) {
        u = !1;
        const x = wx[h] || h;
        a += `${x}(${y}) `;
      }
      s && (r[h] = y);
    }
  }
  const d = n.pathRotation;
  return d && (u = !1, a += `rotate(${ku(d, No.pathRotation)}) `), a = a.trim(), s ? a = s(r, u ? "" : a) : u && (a = "none"), a;
}
function lc(n, r, s) {
  const { style: a, vars: u, transformOrigin: d } = n;
  let f = !1, h = !1;
  for (const m in r) {
    const g = r[m];
    if (Zr.has(m)) {
      f = !0;
      continue;
    } else if (am(m)) {
      u[m] = g;
      continue;
    } else {
      const y = ku(g, No[m]);
      m.startsWith("origin") ? (h = !0, d[m] = y) : a[m] = y;
    }
  }
  if (r.transform || (f || s ? a.transform = kx(r, n.transform, s) : a.transform && (a.transform = "none")), h) {
    const { originX: m = "50%", originY: g = "50%", originZ: y = 0 } = d;
    a.transformOrigin = `${m} ${g} ${y}`;
  }
}
function eg(n, { style: r, vars: s }, a, u) {
  const d = n.style;
  let f;
  for (f in r)
    d[f] = r[f];
  u?.applyProjectionStyles(d, a);
  for (f in s)
    d.setProperty(f, s[f]);
}
function Oh(n, r) {
  return r.max === r.min ? 0 : n / (r.max - r.min) * 100;
}
const Wi = {
  correct: (n, r) => {
    if (!r.target)
      return n;
    if (typeof n == "string")
      if (Z.test(n))
        n = parseFloat(n);
      else
        return n;
    const s = Oh(n, r.target.x), a = Oh(n, r.target.y);
    return `${s}% ${a}%`;
  }
}, Px = {
  correct: (n, { treeScale: r, projectionDelta: s }) => {
    const a = n, u = Jt.parse(n);
    if (u.length > 5)
      return a;
    const d = Jt.createTransformer(n), f = typeof u[0] != "number" ? 1 : 0, h = s.x.scale * r.x, m = s.y.scale * r.y;
    u[0 + f] /= h, u[1 + f] /= m;
    const g = Ie(h, m, 0.5);
    return typeof u[2 + f] == "number" && (u[2 + f] /= g), typeof u[3 + f] == "number" && (u[3 + f] /= g), d(u);
  }
}, Cu = {
  borderRadius: {
    ...Wi,
    applyTo: [...nc]
  },
  borderTopLeftRadius: Wi,
  borderTopRightRadius: Wi,
  borderBottomLeftRadius: Wi,
  borderBottomRightRadius: Wi,
  boxShadow: Px
};
function tg(n, { layout: r, layoutId: s }) {
  return Zr.has(n) || n.startsWith("origin") || (r || s !== void 0) && (!!Cu[n] || n === "opacity");
}
function uc(n, r, s) {
  const a = n.style, u = r?.style, d = {};
  if (!a)
    return d;
  for (const f in a)
    (lt(a[f]) || u && lt(u[f]) || tg(f, n) || s?.getValue(f)?.liveStyle !== void 0) && (d[f] = a[f]);
  return d;
}
function Tx(n) {
  return window.getComputedStyle(n);
}
class Ex extends Qm {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = eg;
  }
  mount(r) {
    Uo(!!r.style), super.mount(r);
  }
  readValueFromInstance(r, s) {
    if (Zr.has(s))
      return this.projection?.isProjecting ? fu(s) : Kv(r, s);
    {
      const a = Tx(r), u = (am(s) ? a.getPropertyValue(s) : a[s]) || 0;
      return typeof u == "string" ? u.trim() : u;
    }
  }
  measureInstanceViewportBox(r, { transformPagePoint: s }) {
    return Zm(r, s);
  }
  build(r, s, a) {
    lc(r, s, a.transformTemplate);
  }
  scrapeMotionValuesFromProps(r, s, a) {
    return uc(r, s, a);
  }
}
const Cx = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, Ax = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function Mx(n, r, s = 1, a = 0, u = !0) {
  n.pathLength = 1;
  const d = u ? Cx : Ax;
  n[d.offset] = `${-a}`, n[d.array] = `${r} ${s}`;
}
const Rx = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function ng(n, {
  attrX: r,
  attrY: s,
  attrScale: a,
  pathLength: u,
  pathSpacing: d = 1,
  pathOffset: f = 0,
  // This is object creation, which we try to avoid per-frame.
  ...h
}, m, g, y) {
  if (lc(n, h, g), m) {
    n.style.viewBox && (n.attrs.viewBox = n.style.viewBox);
    return;
  }
  n.attrs = n.style, n.style = {};
  const { attrs: x, style: S } = n;
  x.transform && (S.transform = x.transform, delete x.transform), (S.transform || x.transformOrigin) && (S.transformOrigin = x.transformOrigin ?? "50% 50%", delete x.transformOrigin), S.transform && (S.transformBox = y?.transformBox ?? "fill-box", delete x.transformBox);
  for (const R of Rx)
    x[R] !== void 0 && (S[R] = x[R], delete x[R]);
  r !== void 0 && (x.x = r), s !== void 0 && (x.y = s), a !== void 0 && (x.scale = a), u !== void 0 && Mx(x, u, d, f, !1);
}
const rg = /* @__PURE__ */ new Set([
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
]), ig = (n) => typeof n == "string" && n.toLowerCase() === "svg";
function jx(n, r, s, a) {
  eg(n, r, void 0, a);
  for (const u in r.attrs)
    n.setAttribute(rg.has(u) ? u : tc(u), r.attrs[u]);
}
function sg(n, r, s) {
  const a = uc(n, r, s);
  for (const u in n)
    if (lt(n[u]) || lt(r[u])) {
      const d = Jr.indexOf(u) !== -1 ? "attr" + u.charAt(0).toUpperCase() + u.substring(1) : u;
      a[d] = n[u];
    }
  return a;
}
class Lx extends Qm {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Ze;
  }
  getBaseTargetFromProps(r, s) {
    return r[s];
  }
  readValueFromInstance(r, s) {
    if (Zr.has(s)) {
      const a = Im(s);
      return a && a.default || 0;
    }
    return s = rg.has(s) ? s : tc(s), r.getAttribute(s);
  }
  scrapeMotionValuesFromProps(r, s, a) {
    return sg(r, s, a);
  }
  build(r, s, a) {
    ng(r, s, this.isSVGTag, a.transformTemplate, a.style);
  }
  renderInstance(r, s, a, u) {
    jx(r, s, a, u);
  }
  mount(r) {
    this.isSVGTag = ig(r.tagName), super.mount(r);
  }
}
const Dx = oc.length;
function og(n) {
  if (!n)
    return;
  if (!n.isControllingVariants) {
    const s = n.parent ? og(n.parent) || {} : {};
    return n.props.initial !== void 0 && (s.initial = n.props.initial), s;
  }
  const r = {};
  for (let s = 0; s < Dx; s++) {
    const a = oc[s], u = n.props[a];
    (qi(u) || u === !1) && (r[a] = u);
  }
  return r;
}
function ag(n, r) {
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
const Nx = [...sc].reverse(), Vx = sc.length;
function _x(n) {
  return (r) => Promise.all(r.map(({ animation: s, options: a }) => D1(n, s, a)));
}
function Ix(n) {
  let r = _x(n), s = Bh(), a = !0, u = !1;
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
    const { props: y } = n, x = og(n.parent) || {}, S = [], R = /* @__PURE__ */ new Set();
    let A = {}, j = 1 / 0;
    for (let F = 0; F < Vx; F++) {
      const z = Nx[F], O = s[z], U = y[z] !== void 0 ? y[z] : x[z], q = qi(U), pe = z === g ? O.isActive : null;
      pe === !1 && (j = F);
      let ee = U === x[z] && U !== y[z] && q;
      if (ee && (a || u) && n.manuallyAnimateOnMount && (ee = !1), O.protectedKeys = { ...A }, // If it isn't active and hasn't *just* been set as inactive
      !O.isActive && pe === null || // If we didn't and don't have any defined prop for this animation type
      !U && !O.prevProp || // Or if the prop doesn't define an animation
      Ho(U) || typeof U == "boolean")
        continue;
      if (z === "exit" && O.isActive && pe !== !0) {
        O.prevResolvedValues && (A = {
          ...A,
          ...O.prevResolvedValues
        });
        continue;
      }
      const Q = Fx(O.prevProp, U);
      let ke = Q || // If we're making this variant active, we want to always make it active
      z === g && O.isActive && !ee && q || // If we removed a higher-priority variant (i is in reverse order)
      F > j && q, re = !1;
      const xe = Array.isArray(U) ? U : [U];
      let ce = xe.reduce(d(z), {});
      pe === !1 && (ce = {});
      const { prevResolvedValues: Ee = {} } = O, Me = {
        ...Ee,
        ...ce
      }, _e = (N) => {
        ke = !0, R.has(N) && (re = !0, R.delete(N)), O.needsAnimating[N] = !0;
        const G = n.getValue(N);
        G && (G.liveStyle = !1);
      };
      for (const N in Me) {
        const G = ce[N], H = Ee[N];
        if (A.hasOwnProperty(N))
          continue;
        let T = !1;
        yu(G) && yu(H) ? T = !ag(G, H) || Q : T = G !== H, T ? G != null ? _e(N) : R.add(N) : G !== void 0 && R.has(N) ? _e(N) : O.protectedKeys[N] = !0;
      }
      O.prevProp = U, O.prevResolvedValues = ce, O.isActive && (A = { ...A, ...ce }), (a || u) && n.blockInitialAnimation && (ke = !1);
      const Ce = ee && Q;
      ke && (!Ce || re) && S.push(...xe.map((N) => {
        const G = { type: z };
        if (typeof N == "string" && (a || u) && !Ce && n.manuallyAnimateOnMount && n.parent) {
          const { parent: H } = n, T = mr(H, N);
          if (H.enteringChildren && T) {
            const { delayChildren: L } = T.transition || {};
            G.delay = Mm(H.enteringChildren, n, L);
          }
        }
        return {
          animation: N,
          options: G
        };
      }));
    }
    if (R.size) {
      const F = {};
      if (typeof y.initial != "boolean") {
        const z = mr(n, Array.isArray(y.initial) ? y.initial[0] : y.initial);
        z && z.transition && (F.transition = z.transition);
      }
      R.forEach((z) => {
        const O = n.getBaseTarget(z), U = n.getValue(z);
        U && (U.liveStyle = !0), F[z] = O ?? null;
      }), S.push({ animation: F });
    }
    let D = !!S.length;
    return a && (y.initial === !1 || y.initial === y.animate) && !n.manuallyAnimateOnMount && (D = !1), a = !1, u = !1, D ? r(S) : Promise.resolve();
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
      s = Bh(), u = !0;
    }
  };
}
function Fx(n, r) {
  return typeof r == "string" ? r !== n : Array.isArray(r) ? !ag(r, n) : !1;
}
function lr(n = !1) {
  return {
    isActive: n,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Bh() {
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
function Au(n, r) {
  n.min = r.min, n.max = r.max;
}
function Qt(n, r) {
  Au(n.x, r.x), Au(n.y, r.y);
}
function Uh(n, r) {
  n.translate = r.translate, n.scale = r.scale, n.originPoint = r.originPoint, n.origin = r.origin;
}
const lg = 1e-4, zx = 1 - lg, Ox = 1 + lg, ug = 0.01, Bx = 0 - ug, Ux = 0 + ug;
function vt(n) {
  return n.max - n.min;
}
function Wx(n, r, s) {
  return Math.abs(n - r) <= s;
}
function Wh(n, r, s, a = 0.5) {
  n.origin = a, n.originPoint = Ie(r.min, r.max, n.origin), n.scale = vt(s) / vt(r), n.translate = Ie(s.min, s.max, n.origin) - n.originPoint, (n.scale >= zx && n.scale <= Ox || isNaN(n.scale)) && (n.scale = 1), (n.translate >= Bx && n.translate <= Ux || isNaN(n.translate)) && (n.translate = 0);
}
function Yi(n, r, s, a) {
  Wh(n.x, r.x, s.x, a ? a.originX : void 0), Wh(n.y, r.y, s.y, a ? a.originY : void 0);
}
function Hh(n, r, s, a = 0) {
  const u = a ? Ie(s.min, s.max, a) : s.min;
  n.min = u + r.min, n.max = n.min + vt(r);
}
function Hx(n, r, s, a) {
  Hh(n.x, r.x, s.x, a?.x), Hh(n.y, r.y, s.y, a?.y);
}
function bh(n, r, s, a = 0) {
  const u = a ? Ie(s.min, s.max, a) : s.min;
  n.min = r.min - u, n.max = n.min + vt(r);
}
function Fo(n, r, s, a) {
  bh(n.x, r.x, s.x, a?.x), bh(n.y, r.y, s.y, a?.y);
}
function $h(n, r, s, a, u) {
  return n -= r, n = Io(n, 1 / s, a), u !== void 0 && (n = Io(n, 1 / u, a)), n;
}
function bx(n, r = 0, s = 1, a = 0.5, u, d = n, f = n) {
  if (fn.test(r) && (r = parseFloat(r), r = Ie(f.min, f.max, r / 100) - f.min), typeof r != "number")
    return;
  let h = Ie(d.min, d.max, a);
  n === d && (h -= r), n.min = $h(n.min, r, s, h, u), n.max = $h(n.max, r, s, h, u);
}
function Kh(n, r, [s, a, u], d, f) {
  bx(n, r[s], r[a], r[u], r.scale, d, f);
}
const $x = ["x", "scaleX", "originX"], Kx = ["y", "scaleY", "originY"];
function Gh(n, r, s, a) {
  Kh(n.x, r, $x, s ? s.x : void 0, a ? a.x : void 0), Kh(n.y, r, Kx, s ? s.y : void 0, a ? a.y : void 0);
}
function Yh(n) {
  return n.translate === 0 && n.scale === 1;
}
function cg(n) {
  return Yh(n.x) && Yh(n.y);
}
function Qh(n, r) {
  return n.min === r.min && n.max === r.max;
}
function Gx(n, r) {
  return Qh(n.x, r.x) && Qh(n.y, r.y);
}
function Xh(n, r) {
  return Math.round(n.min) === Math.round(r.min) && Math.round(n.max) === Math.round(r.max);
}
function fg(n, r) {
  return Xh(n.x, r.x) && Xh(n.y, r.y);
}
function qh(n) {
  return vt(n.x) / vt(n.y);
}
function Jh(n, r) {
  return n.translate === r.translate && n.scale === r.scale && n.originPoint === r.originPoint;
}
function un(n) {
  return [n("x"), n("y")];
}
function Yx(n, r, s) {
  let a = "";
  const u = n.x.translate / r.x, d = n.y.translate / r.y, f = s?.z || 0;
  if ((u || d || f) && (a = `translate3d(${u}px, ${d}px, ${f}px) `), (r.x !== 1 || r.y !== 1) && (a += `scale(${1 / r.x}, ${1 / r.y}) `), s) {
    const { transformPerspective: g, rotate: y, pathRotation: x, rotateX: S, rotateY: R, skewX: A, skewY: j } = s;
    g && (a = `perspective(${g}px) ${a}`), y && (a += `rotate(${y}deg) `), x && (a += `rotate(${x}deg) `), S && (a += `rotateX(${S}deg) `), R && (a += `rotateY(${R}deg) `), A && (a += `skewX(${A}deg) `), j && (a += `skewY(${j}deg) `);
  }
  const h = n.x.scale * r.x, m = n.y.scale * r.y;
  return (h !== 1 || m !== 1) && (a += `scale(${h}, ${m})`), a || "none";
}
const Qx = nc.length, Zh = (n) => typeof n == "string" ? parseFloat(n) : n, ep = (n) => typeof n == "number" || Z.test(n);
function Xx(n, r, s, a, u, d) {
  u ? (n.opacity = Ie(0, s.opacity ?? 1, qx(a)), n.opacityExit = Ie(r.opacity ?? 1, 0, Jx(a))) : d && (n.opacity = Ie(r.opacity ?? 1, s.opacity ?? 1, a));
  for (let f = 0; f < Qx; f++) {
    const h = nc[f];
    let m = tp(r, h), g = tp(s, h);
    if (m === void 0 && g === void 0)
      continue;
    m || (m = 0), g || (g = 0), m === 0 || g === 0 || ep(m) === ep(g) ? (n[h] = Math.max(Ie(Zh(m), Zh(g), a), 0), (fn.test(g) || fn.test(m)) && (n[h] += "%")) : n[h] = g;
  }
  (r.rotate || s.rotate) && (n.rotate = Ie(r.rotate || 0, s.rotate || 0, a));
}
function tp(n, r) {
  return n[r] !== void 0 ? n[r] : n.borderRadius;
}
const qx = /* @__PURE__ */ dg(0, 0.5, tm), Jx = /* @__PURE__ */ dg(0.5, 0.95, Et);
function dg(n, r, s) {
  return (a) => a < n ? 0 : a > r ? 1 : s(/* @__PURE__ */ Yr(n, r, a));
}
function Zx(n, r, s) {
  const a = lt(n) ? n : qt(n);
  return a.start(Zu("", a, r, s)), a.animation;
}
function Ji(n, r, s, a = { passive: !0 }) {
  return n.addEventListener(r, s, a), () => n.removeEventListener(r, s, a);
}
const ew = (n, r) => n.depth - r.depth;
class tw {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(r) {
    Iu(this.children, r), this.isDirty = !0;
  }
  remove(r) {
    Mo(this.children, r), this.isDirty = !0;
  }
  forEach(r) {
    this.isDirty && this.children.sort(ew), this.isDirty = !1, this.children.forEach(r);
  }
}
function nw(n, r) {
  const s = yt.now(), a = ({ timestamp: u }) => {
    const d = u - s;
    d >= r && (Bt(a), n(d - r));
  };
  return Te.setup(a, !0), () => Bt(a);
}
function Eo(n) {
  return lt(n) ? n.get() : n;
}
class rw {
  constructor() {
    this.members = [];
  }
  add(r) {
    Iu(this.members, r);
    for (let s = this.members.length - 1; s >= 0; s--) {
      const a = this.members[s];
      if (a === r || a === this.lead || a === this.prevLead)
        continue;
      const u = a.instance;
      (!u || u.isConnected === !1) && !a.snapshot && (Mo(this.members, a), a.unmount());
    }
    r.scheduleRender();
  }
  remove(r) {
    if (Mo(this.members, r), r === this.prevLead && (this.prevLead = void 0), r === this.lead) {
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
const Co = {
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
}, Gl = ["", "X", "Y", "Z"], iw = 1e3;
let sw = 0;
function Yl(n, r, s, a) {
  const { latestValues: u } = r;
  u[n] && (s[n] = u[n], r.setStaticValue(n, 0), a && (a[n] = 0));
}
function hg(n) {
  if (n.hasCheckedOptimisedAppear = !0, n.root === n)
    return;
  const { visualElement: r } = n.options;
  if (!r)
    return;
  const s = Dm(r);
  if (window.MotionHasOptimisedAnimation(s, "transform")) {
    const { layout: u, layoutId: d } = n.options;
    window.MotionCancelOptimisedAnimation(s, "transform", Te, !(u || d));
  }
  const { parent: a } = n;
  a && !a.hasCheckedOptimisedAppear && hg(a);
}
function pg({ attachResizeListener: n, defaultParent: r, measureScroll: s, checkIsScrollRoot: a, resetTransform: u }) {
  return class {
    constructor(f = {}, h = r?.()) {
      this.id = sw++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(lw), this.nodes.forEach(pw), this.nodes.forEach(mw), this.nodes.forEach(uw);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = f, this.root = h ? h.root || h : this, this.path = h ? [...h.path, h] : [], this.parent = h, this.depth = h ? h.depth + 1 : 0;
      for (let m = 0; m < this.path.length; m++)
        this.path[m].shouldResetTransform = !0;
      this.root === this && (this.nodes = new tw());
    }
    addEventListener(f, h) {
      return this.eventHandlers.has(f) || this.eventHandlers.set(f, new Fu()), this.eventHandlers.get(f).add(h);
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
      this.isSVG = ic(f) && !ax(f), this.instance = f;
      const { layoutId: h, layout: m, visualElement: g } = this.options;
      if (g && !g.current && g.mount(f), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (m || h) && (this.isLayoutDirty = !0), n) {
        let y, x = 0;
        const S = () => this.root.updateBlockedByResize = !1;
        Te.read(() => {
          x = window.innerWidth;
        }), n(f, () => {
          const R = window.innerWidth;
          R !== x && (x = R, this.root.updateBlockedByResize = !0, y && y(), y = nw(S, 250), Co.hasAnimatedSinceResize && (Co.hasAnimatedSinceResize = !1, this.nodes.forEach(ip)));
        });
      }
      h && this.root.registerSharedNode(h, this), this.options.animate !== !1 && g && (h || m) && this.addEventListener("didUpdate", ({ delta: y, hasLayoutChanged: x, hasRelativeLayoutChanged: S, layout: R }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const A = this.options.transition || g.getDefaultTransition() || ww, { onLayoutAnimationStart: j, onLayoutAnimationComplete: D } = g.getProps(), F = !this.targetLayout || !fg(this.targetLayout, R), z = !x && S;
        if (this.options.layoutRoot || this.resumeFrom || z || x && (F || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const O = {
            ...Ju(A, "layout"),
            onPlay: j,
            onComplete: D
          };
          (g.shouldReduceMotion || this.options.layoutRoot) && (O.delay = 0, O.type = !1), this.startAnimation(O), this.setAnimationOrigin(y, z, O.path);
        } else
          x || ip(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = R;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const f = this.getStack();
      f && f.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), Bt(this.updateProjection);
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
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(gw), this.animationId++);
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
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && hg(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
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
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), m && this.nodes.forEach(fw), this.nodes.forEach(np);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(rp);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(dw), this.nodes.forEach(hw), this.nodes.forEach(ow), this.nodes.forEach(aw)) : this.nodes.forEach(rp), this.clearAllSnapshots();
      const h = yt.now();
      st.delta = Zt(0, 1e3 / 60, h - st.timestamp), st.timestamp = h, st.isProcessing = !0, Ol.update.process(st), Ol.preRender.process(st), Ol.render.process(st), st.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, Xr.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(cw), this.sharedNodes.forEach(yw);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, Te.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      Te.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !vt(this.snapshot.measuredBox.x) && !vt(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let m = 0; m < this.path.length; m++)
          this.path[m].updateScroll();
      const f = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = Ze()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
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
      const f = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, h = this.projectionDelta && !cg(this.projectionDelta), m = this.getTransformTemplate(), g = m ? m(this.latestValues, "") : void 0, y = g !== this.prevTransformTemplateValue;
      f && this.instance && (h || cr(this.latestValues) || y) && (u(this.instance, g), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(f = !0) {
      const h = this.measurePageBox();
      let m = this.removeElementScroll(h);
      return f && (m = this.removeTransform(m)), Sw(m), {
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
        return Ze();
      const h = f.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(kw))) {
        const { scroll: g } = this.root;
        g && (cn(h.x, g.offset.x), cn(h.y, g.offset.y));
      }
      return h;
    }
    removeElementScroll(f) {
      const h = Ze();
      if (Qt(h, f), this.scroll?.wasRoot)
        return h;
      for (let m = 0; m < this.path.length; m++) {
        const g = this.path[m], { scroll: y, options: x } = g;
        g !== this.root && y && x.layoutScroll && (y.wasRoot && Qt(h, f), cn(h.x, y.offset.x), cn(h.y, y.offset.y));
      }
      return h;
    }
    applyTransform(f, h = !1, m) {
      const g = m || Ze();
      Qt(g, f);
      for (let y = 0; y < this.path.length; y++) {
        const x = this.path[y];
        !h && x.options.layoutScroll && x.scroll && x !== x.root && (cn(g.x, -x.scroll.offset.x), cn(g.y, -x.scroll.offset.y)), cr(x.latestValues) && To(g, x.latestValues, x.layout?.layoutBox);
      }
      return cr(this.latestValues) && To(g, this.latestValues, this.layout?.layoutBox), g;
    }
    removeTransform(f) {
      const h = Ze();
      Qt(h, f);
      for (let m = 0; m < this.path.length; m++) {
        const g = this.path[m];
        if (!cr(g.latestValues))
          continue;
        let y;
        g.instance && (Tu(g.latestValues) && g.updateSnapshot(), y = Ze(), Qt(y, g.measurePageBox())), Gh(h, g.latestValues, g.snapshot?.layoutBox, y);
      }
      return cr(this.latestValues) && Gh(h, this.latestValues), h;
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
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== st.timestamp && this.relativeParent.resolveTargetDelta(!0);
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
      this.resolvedRelativeTargetAt = st.timestamp;
      const S = this.getClosestProjectingParent();
      S && this.linkedParentVersion !== S.layoutVersion && !S.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && S && S.layout ? this.createRelativeTarget(S, this.layout.layoutBox, S.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Ze(), this.targetWithTransforms = Ze()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Hx(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : Qt(this.target, this.layout.layoutBox), Jm(this.target, this.targetDelta)) : Qt(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && S && !!S.resumingFrom == !!this.resumingFrom && !S.options.layoutScroll && S.target && this.animationProgress !== 1 ? this.createRelativeTarget(S, this.target, S.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Tu(this.parent.latestValues) || qm(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(f, h, m) {
      this.relativeParent = f, this.linkedParentVersion = f.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Ze(), this.relativeTargetOrigin = Ze(), Fo(this.relativeTargetOrigin, h, m, this.options.layoutAnchor || void 0), Qt(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const f = this.getLead(), h = !!this.resumingFrom || this !== f;
      let m = !0;
      if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (m = !1), h && (this.isSharedProjectionDirty || this.isTransformDirty) && (m = !1), this.resolvedRelativeTargetAt === st.timestamp && (m = !1), m)
        return;
      const { layout: g, layoutId: y } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(g || y))
        return;
      Qt(this.layoutCorrected, this.layout.layoutBox);
      const x = this.treeScale.x, S = this.treeScale.y;
      vx(this.layoutCorrected, this.treeScale, this.path, h), f.layout && !f.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (f.target = f.layout.layoutBox, f.targetWithTransforms = Ze());
      const { target: R } = f;
      if (!R) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Uh(this.prevProjectionDelta.x, this.projectionDelta.x), Uh(this.prevProjectionDelta.y, this.projectionDelta.y)), Yi(this.projectionDelta, this.layoutCorrected, R, this.latestValues), (this.treeScale.x !== x || this.treeScale.y !== S || !Jh(this.projectionDelta.x, this.prevProjectionDelta.x) || !Jh(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", R));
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
      this.prevProjectionDelta = Kr(), this.projectionDelta = Kr(), this.projectionDeltaWithTransform = Kr();
    }
    setAnimationOrigin(f, h = !1, m) {
      const g = this.snapshot, y = g ? g.latestValues : {}, x = { ...this.latestValues }, S = Kr();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !h;
      const R = Ze(), A = g ? g.source : void 0, j = this.layout ? this.layout.source : void 0, D = A !== j, F = this.getStack(), z = !F || F.members.length <= 1, O = !!(D && !z && this.options.crossfade === !0 && !this.path.some(xw));
      this.animationProgress = 0;
      let U;
      const q = m?.interpolateProjection(f);
      this.mixTargetDelta = (pe) => {
        const ee = pe / 1e3, Q = q?.(ee);
        Q ? (S.x.translate = Q.x, S.x.scale = Ie(f.x.scale, 1, ee), S.x.origin = f.x.origin, S.x.originPoint = f.x.originPoint, S.y.translate = Q.y, S.y.scale = Ie(f.y.scale, 1, ee), S.y.origin = f.y.origin, S.y.originPoint = f.y.originPoint) : (sp(S.x, f.x, ee), sp(S.y, f.y, ee)), this.setTargetDelta(S), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Fo(R, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), vw(this.relativeTarget, this.relativeTargetOrigin, R, ee), U && Gx(this.relativeTarget, U) && (this.isProjectionDirty = !1), U || (U = Ze()), Qt(U, this.relativeTarget)), D && (this.animationValues = x, Xx(x, y, this.latestValues, ee, O, z)), Q && Q.rotate !== void 0 && (this.animationValues || (this.animationValues = x), this.animationValues.pathRotation = Q.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = ee;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(f) {
      this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && (Bt(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = Te.update(() => {
        Co.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = qt(0)), this.motionValue.jump(0, !1), this.currentAnimation = Zx(this.motionValue, [0, 1e3], {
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
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(iw), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const f = this.getLead();
      let { targetWithTransforms: h, target: m, layout: g, latestValues: y } = f;
      if (!(!h || !m || !g)) {
        if (this !== f && this.layout && g && mg(this.options.animationType, this.layout.layoutBox, g.layoutBox)) {
          m = this.target || Ze();
          const x = vt(this.layout.layoutBox.x);
          m.x.min = f.target.x.min, m.x.max = m.x.min + x;
          const S = vt(this.layout.layoutBox.y);
          m.y.min = f.target.y.min, m.y.max = m.y.min + S;
        }
        Qt(h, m), To(h, y), Yi(this.projectionDeltaWithTransform, this.layoutCorrected, h, y);
      }
    }
    registerSharedNode(f, h) {
      this.sharedNodes.has(f) || this.sharedNodes.set(f, new rw()), this.sharedNodes.get(f).add(h);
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
      m.z && Yl("z", f, g, this.animationValues);
      for (let y = 0; y < Gl.length; y++)
        Yl(`rotate${Gl[y]}`, f, g, this.animationValues), Yl(`skew${Gl[y]}`, f, g, this.animationValues);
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
        this.needsReset = !1, f.visibility = "", f.opacity = "", f.pointerEvents = Eo(h?.pointerEvents) || "", f.transform = m ? m(this.latestValues, "") : "none";
        return;
      }
      const g = this.getLead();
      if (!this.projectionDelta || !this.layout || !g.target) {
        this.options.layoutId && (f.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, f.pointerEvents = Eo(h?.pointerEvents) || ""), this.hasProjected && !cr(this.latestValues) && (f.transform = m ? m({}, "") : "none", this.hasProjected = !1);
        return;
      }
      f.visibility = "";
      const y = g.animationValues || g.latestValues;
      this.applyTransformsToTarget();
      let x = Yx(this.projectionDeltaWithTransform, this.treeScale, y);
      m && (x = m(y, x)), f.transform = x;
      const { x: S, y: R } = this.projectionDelta;
      f.transformOrigin = `${S.origin * 100}% ${R.origin * 100}% 0`, g.animationValues ? f.opacity = g === this ? y.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : y.opacityExit : f.opacity = g === this ? y.opacity !== void 0 ? y.opacity : "" : y.opacityExit !== void 0 ? y.opacityExit : 0;
      for (const A in Cu) {
        if (y[A] === void 0)
          continue;
        const { correct: j, applyTo: D, isCSSVariable: F } = Cu[A], z = x === "none" ? y[A] : j(y[A], g);
        if (D) {
          const O = D.length;
          for (let U = 0; U < O; U++)
            f[D[U]] = z;
        } else
          F ? this.options.visualElement.renderState.vars[A] = z : f[A] = z;
      }
      this.options.layoutId && (f.pointerEvents = g === this ? Eo(h?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((f) => f.currentAnimation?.stop()), this.root.nodes.forEach(np), this.root.sharedNodes.clear();
    }
  };
}
function ow(n) {
  n.updateLayout();
}
function aw(n) {
  const r = n.resumeFrom?.snapshot || n.snapshot;
  if (n.isLead() && n.layout && r && n.hasListeners("didUpdate")) {
    const { layoutBox: s, measuredBox: a } = n.layout, { animationType: u } = n.options, d = r.source !== n.layout.source;
    if (u === "size")
      un((y) => {
        const x = d ? r.measuredBox[y] : r.layoutBox[y], S = vt(x);
        x.min = s[y].min, x.max = x.min + S;
      });
    else if (u === "x" || u === "y") {
      const y = u === "x" ? "y" : "x";
      Au(d ? r.measuredBox[y] : r.layoutBox[y], s[y]);
    } else mg(u, r.layoutBox, s) && un((y) => {
      const x = d ? r.measuredBox[y] : r.layoutBox[y], S = vt(s[y]);
      x.max = x.min + S, n.relativeTarget && !n.currentAnimation && (n.isProjectionDirty = !0, n.relativeTarget[y].max = n.relativeTarget[y].min + S);
    });
    const f = Kr();
    Yi(f, s, r.layoutBox);
    const h = Kr();
    d ? Yi(h, n.applyTransform(a, !0), r.measuredBox) : Yi(h, s, r.layoutBox);
    const m = !cg(f);
    let g = !1;
    if (!n.resumeFrom) {
      const y = n.getClosestProjectingParent();
      if (y && !y.resumeFrom) {
        const { snapshot: x, layout: S } = y;
        if (x && S) {
          const R = n.options.layoutAnchor || void 0, A = Ze();
          Fo(A, r.layoutBox, x.layoutBox, R);
          const j = Ze();
          Fo(j, s, S.layoutBox, R), fg(A, j) || (g = !0), y.options.layoutRoot && (n.relativeTarget = j, n.relativeTargetOrigin = A, n.relativeParent = y);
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
function lw(n) {
  n.parent && (n.isProjecting() || (n.isProjectionDirty = n.parent.isProjectionDirty), n.isSharedProjectionDirty || (n.isSharedProjectionDirty = !!(n.isProjectionDirty || n.parent.isProjectionDirty || n.parent.isSharedProjectionDirty)), n.isTransformDirty || (n.isTransformDirty = n.parent.isTransformDirty));
}
function uw(n) {
  n.isProjectionDirty = n.isSharedProjectionDirty = n.isTransformDirty = !1;
}
function cw(n) {
  n.clearSnapshot();
}
function np(n) {
  n.clearMeasurements();
}
function fw(n) {
  n.isLayoutDirty = !0, n.updateLayout();
}
function rp(n) {
  n.isLayoutDirty = !1;
}
function dw(n) {
  n.isAnimationBlocked && n.layout && !n.isLayoutDirty && (n.snapshot = n.layout, n.isLayoutDirty = !0);
}
function hw(n) {
  const { visualElement: r } = n.options;
  r && r.getProps().onBeforeLayoutMeasure && r.notify("BeforeLayoutMeasure"), n.resetTransform();
}
function ip(n) {
  n.finishAnimation(), n.targetDelta = n.relativeTarget = n.target = void 0, n.isProjectionDirty = !0;
}
function pw(n) {
  n.resolveTargetDelta();
}
function mw(n) {
  n.calcProjection();
}
function gw(n) {
  n.resetSkewAndRotation();
}
function yw(n) {
  n.removeLeadSnapshot();
}
function sp(n, r, s) {
  n.translate = Ie(r.translate, 0, s), n.scale = Ie(r.scale, 1, s), n.origin = r.origin, n.originPoint = r.originPoint;
}
function op(n, r, s, a) {
  n.min = Ie(r.min, s.min, a), n.max = Ie(r.max, s.max, a);
}
function vw(n, r, s, a) {
  op(n.x, r.x, s.x, a), op(n.y, r.y, s.y, a);
}
function xw(n) {
  return n.animationValues && n.animationValues.opacityExit !== void 0;
}
const ww = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, ap = (n) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(n), lp = ap("applewebkit/") && !ap("chrome/") ? Math.round : Et;
function up(n) {
  n.min = lp(n.min), n.max = lp(n.max);
}
function Sw(n) {
  up(n.x), up(n.y);
}
function mg(n, r, s) {
  return n === "position" || n === "preserve-aspect" && !Wx(qh(r), qh(s), 0.2);
}
function kw(n) {
  return n !== n.root && n.scroll?.wasRoot;
}
const Pw = pg({
  attachResizeListener: (n, r) => Ji(n, "resize", r),
  measureScroll: () => ({
    x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
    y: document.documentElement.scrollTop || document.body?.scrollTop || 0
  }),
  checkIsScrollRoot: () => !0
}), Ql = {
  current: void 0
}, gg = pg({
  measureScroll: (n) => ({
    x: n.scrollLeft,
    y: n.scrollTop
  }),
  defaultParent: () => {
    if (!Ql.current) {
      const n = new Pw({});
      n.mount(window), n.setOptions({ layoutScroll: !0 }), Ql.current = n;
    }
    return Ql.current;
  },
  resetTransform: (n, r) => {
    n.style.transform = r !== void 0 ? r : "none";
  },
  checkIsScrollRoot: (n) => window.getComputedStyle(n).position === "fixed"
}), Zi = W.createContext({
  transformPagePoint: (n) => n,
  isStatic: !1,
  reducedMotion: "never"
});
function Tw(n = !0) {
  const r = W.useContext(_u);
  if (r === null)
    return [!0, null];
  const { isPresent: s, onExitComplete: a, register: u } = r, d = W.useId();
  W.useEffect(() => {
    if (n)
      return u(d);
  }, [n]);
  const f = W.useCallback(() => n && a && a(d), [d, a, n]);
  return !s && a ? [!1, f] : [!0];
}
const yg = W.createContext({ strict: !1 }), cp = {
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
let fp = !1;
function Ew() {
  if (fp)
    return;
  const n = {};
  for (const r in cp)
    n[r] = {
      isEnabled: (s) => cp[r].some((a) => !!s[a])
    };
  Ym(n), fp = !0;
}
function vg() {
  return Ew(), px();
}
function Cw(n) {
  const r = vg();
  for (const s in n)
    r[s] = {
      ...r[s],
      ...n[s]
    };
  Ym(r);
}
const Aw = /* @__PURE__ */ new Set([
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
function zo(n) {
  return n.startsWith("while") || n.startsWith("drag") && n !== "draggable" || n.startsWith("layout") || n.startsWith("onTap") || n.startsWith("onPan") || n.startsWith("onLayout") || Aw.has(n);
}
let xg = (n) => !zo(n);
function wg(n) {
  typeof n == "function" && (xg = (r) => r.startsWith("on") ? !zo(r) : n(r));
}
try {
  wg(require("@emotion/is-prop-valid").default);
} catch {
}
function Mw(n, r, s) {
  const a = {};
  for (const u in n)
    u === "values" && typeof n.values == "object" || lt(n[u]) || (xg(u) || s === !0 && zo(u) || !r && !zo(u) || // If trying to use native HTML drag events, forward drag listeners
    n.draggable && u.startsWith("onDrag")) && (a[u] = n[u]);
  return a;
}
function Rw({ children: n, isValidProp: r, ...s }) {
  r && wg(r);
  const a = W.useContext(Zi);
  s = { ...a, ...s }, s.transition = qu(s.transition, a.transition), s.isStatic = gr(() => s.isStatic);
  const u = W.useMemo(() => s, [
    JSON.stringify(s.transition),
    s.transformPagePoint,
    s.reducedMotion,
    s.skipAnimations
  ]);
  return v.jsx(Zi.Provider, { value: u, children: n });
}
const $o = /* @__PURE__ */ W.createContext({});
function jw(n, r) {
  if (bo(n)) {
    const { initial: s, animate: a } = n;
    return {
      initial: s === !1 || qi(s) ? s : void 0,
      animate: qi(a) ? a : void 0
    };
  }
  return n.inherit !== !1 ? r : {};
}
function Lw(n) {
  const { initial: r, animate: s } = jw(n, W.useContext($o));
  return W.useMemo(() => ({ initial: r, animate: s }), [dp(r), dp(s)]);
}
function dp(n) {
  return Array.isArray(n) ? n.join(" ") : n;
}
const cc = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function Sg(n, r, s) {
  for (const a in r)
    !lt(r[a]) && !tg(a, s) && (n[a] = r[a]);
}
function Dw({ transformTemplate: n }, r) {
  return W.useMemo(() => {
    const s = cc();
    return lc(s, r, n), Object.assign({}, s.vars, s.style);
  }, [r]);
}
function Nw(n, r) {
  const s = n.style || {}, a = {};
  return Sg(a, s, n), Object.assign(a, Dw(n, r)), a;
}
function Vw(n, r) {
  const s = {}, a = Nw(n, r);
  return n.drag && n.dragListener !== !1 && (s.draggable = !1, a.userSelect = a.WebkitUserSelect = a.WebkitTouchCallout = "none", a.touchAction = n.drag === !0 ? "none" : `pan-${n.drag === "x" ? "y" : "x"}`), n.tabIndex === void 0 && (n.onTap || n.onTapStart || n.whileTap) && (s.tabIndex = 0), s.style = a, s;
}
const kg = () => ({
  ...cc(),
  attrs: {}
});
function _w(n, r, s, a) {
  const u = W.useMemo(() => {
    const d = kg();
    return ng(d, r, ig(a), n.transformTemplate, n.style), {
      ...d.attrs,
      style: { ...d.style }
    };
  }, [r]);
  if (n.style) {
    const d = {};
    Sg(d, n.style, n), u.style = { ...d, ...u.style };
  }
  return u;
}
const Iw = [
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
function fc(n) {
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
      !!(Iw.indexOf(n) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(n))
    )
  );
}
function Fw(n, r, s, { latestValues: a }, u, d = !1, f) {
  const m = (f ?? fc(n) ? _w : Vw)(r, a, u, n), g = Mw(r, typeof n == "string", d), y = n !== W.Fragment ? { ...g, ...m, ref: s } : {}, { children: x } = r, S = W.useMemo(() => lt(x) ? x.get() : x, [x]);
  return W.createElement(n, {
    ...y,
    children: S
  });
}
function zw({ scrapeMotionValuesFromProps: n, createRenderState: r }, s, a, u) {
  return {
    latestValues: Ow(s, a, u, n),
    renderState: r()
  };
}
function Ow(n, r, s, a) {
  const u = {}, d = a(n, {});
  for (const S in d)
    u[S] = Eo(d[S]);
  let { initial: f, animate: h } = n;
  const m = bo(n), g = Km(n);
  r && g && !m && n.inherit !== !1 && (f === void 0 && (f = r.initial), h === void 0 && (h = r.animate));
  let y = s ? s.initial === !1 : !1;
  y = y || f === !1;
  const x = y ? h : f;
  if (x && typeof x != "boolean" && !Ho(x)) {
    const S = Array.isArray(x) ? x : [x];
    for (let R = 0; R < S.length; R++) {
      const A = ec(n, S[R]);
      if (A) {
        const { transitionEnd: j, transition: D, ...F } = A;
        for (const z in F) {
          let O = F[z];
          if (Array.isArray(O)) {
            const U = y ? O.length - 1 : 0;
            O = O[U];
          }
          O !== null && (u[z] = O);
        }
        for (const z in j)
          u[z] = j[z];
      }
    }
  }
  return u;
}
const Pg = (n) => (r, s) => {
  const a = W.useContext($o), u = W.useContext(_u), d = () => zw(n, r, a, u);
  return s ? d() : gr(d);
}, Bw = /* @__PURE__ */ Pg({
  scrapeMotionValuesFromProps: uc,
  createRenderState: cc
}), Uw = /* @__PURE__ */ Pg({
  scrapeMotionValuesFromProps: sg,
  createRenderState: kg
}), Ww = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
function Hw(n, r, s) {
  const a = W.useRef(s);
  W.useInsertionEffect(() => {
    a.current = s;
  });
  const u = W.useRef(null);
  return W.useCallback((d) => {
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
const Tg = W.createContext({});
function Hr(n) {
  return n && typeof n == "object" && Object.prototype.hasOwnProperty.call(n, "current");
}
function bw(n, r, s, a, u, d) {
  const { visualElement: f } = W.useContext($o), h = W.useContext(yg), m = W.useContext(_u), g = W.useContext(Zi), y = g.reducedMotion, x = g.skipAnimations, S = W.useRef(null), R = W.useRef(!1);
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
  const A = S.current, j = W.useContext(Tg);
  A && !A.projection && u && (A.type === "html" || A.type === "svg") && $w(S.current, s, u, j);
  const D = W.useRef(!1);
  W.useInsertionEffect(() => {
    A && D.current && A.update(s, m);
  });
  const F = s[Lm], z = W.useRef(!!F && typeof window < "u" && !window.MotionHandoffIsComplete?.(F) && window.MotionHasOptimisedAnimation?.(F));
  return Vu(() => {
    R.current = !0, A && (D.current = !0, window.MotionIsMounted = !0, A.updateFeatures(), A.scheduleRenderMicrotask(), z.current && A.animationState && A.animationState.animateChanges());
  }), W.useEffect(() => {
    A && (!z.current && A.animationState && A.animationState.animateChanges(), z.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(F);
    }), z.current = !1), A.enteringChildren = void 0);
  }), A;
}
function $w(n, r, s, a) {
  const { layoutId: u, layout: d, drag: f, dragConstraints: h, layoutScroll: m, layoutRoot: g, layoutAnchor: y, layoutCrossfade: x } = r;
  n.projection = new s(n.latestValues, r["data-framer-portal-id"] ? void 0 : Eg(n.parent)), n.projection.setOptions({
    layoutId: u,
    layout: d,
    alwaysMeasureLayout: !!f || h && Hr(h),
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
function Eg(n) {
  if (n)
    return n.options.allowProjection !== !1 ? n.projection : Eg(n.parent);
}
function Xl(n, { forwardMotionProps: r = !1, type: s } = {}, a, u) {
  a && Cw(a);
  const d = s ? s === "svg" : fc(n), f = d ? Uw : Bw;
  function h(g, y) {
    let x;
    const S = {
      ...W.useContext(Zi),
      ...g,
      layoutId: Kw(g)
    }, { isStatic: R } = S, A = Lw(g), j = f(g, R);
    if (!R && typeof window < "u") {
      Gw();
      const D = Yw(S);
      x = D.MeasureLayout, A.visualElement = bw(n, j, S, u, D.ProjectionNode, d);
    }
    return v.jsxs($o.Provider, { value: A, children: [x && A.visualElement ? v.jsx(x, { visualElement: A.visualElement, ...S }) : null, Fw(n, g, Hw(j, A.visualElement, y), j, R, r, d)] });
  }
  h.displayName = `motion.${typeof n == "string" ? n : `create(${n.displayName ?? n.name ?? ""})`}`;
  const m = W.forwardRef(h);
  return m[Ww] = n, m;
}
function Kw({ layoutId: n }) {
  const r = W.useContext(bp).id;
  return r && n !== void 0 ? r + "-" + n : n;
}
function Gw(n, r) {
  W.useContext(yg).strict;
}
function Yw(n) {
  const r = vg(), { drag: s, layout: a } = r;
  if (!s && !a)
    return {};
  const u = { ...s, ...a };
  return {
    MeasureLayout: s?.isEnabled(n) || a?.isEnabled(n) ? u.MeasureLayout : void 0,
    ProjectionNode: u.ProjectionNode
  };
}
function Qw(n, r) {
  if (typeof Proxy > "u")
    return Xl;
  const s = /* @__PURE__ */ new Map(), a = (d, f) => Xl(d, f, n, r), u = (d, f) => a(d, f);
  return new Proxy(u, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (d, f) => f === "create" ? a : (s.has(f) || s.set(f, Xl(f, void 0, n, r)), s.get(f))
  });
}
const Xw = (n, r) => r.isSVG ?? fc(n) ? new Lx(r) : new Ex(r, {
  allowProjection: n !== W.Fragment
});
class qw extends Gn {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(r) {
    super(r), r.animationState || (r.animationState = Ix(r));
  }
  updateAnimationControlsSubscription() {
    const { animate: r } = this.node.getProps();
    Ho(r) && (this.unmountControls = r.subscribe(this.node));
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
let Jw = 0;
class Zw extends Gn {
  constructor() {
    super(...arguments), this.id = Jw++, this.isExitComplete = !1;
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
const eS = {
  animation: {
    Feature: qw
  },
  exit: {
    Feature: Zw
  }
};
function is(n) {
  return {
    point: {
      x: n.pageX,
      y: n.pageY
    }
  };
}
const tS = (n) => (r) => rc(r) && n(r, is(r));
function Qi(n, r, s, a) {
  return Ji(n, r, tS(s), a);
}
const Cg = ({ current: n }) => n ? n.ownerDocument.defaultView : null, hp = (n, r) => Math.abs(n - r);
function nS(n, r) {
  const s = hp(n.x, r.x), a = hp(n.y, r.y);
  return Math.sqrt(s ** 2 + a ** 2);
}
const pp = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Ag {
  constructor(r, s, { transformPagePoint: a, contextWindow: u = window, dragSnapToOrigin: d = !1, distanceThreshold: f = 3, element: h } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (A) => {
      this.handleScroll(A.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = go(this.lastRawMoveEventInfo, this.transformPagePoint));
      const A = ql(this.lastMoveEventInfo, this.history), j = this.startEvent !== null, D = nS(A.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!j && !D)
        return;
      const { point: F } = A, { timestamp: z } = st;
      this.history.push({ ...F, timestamp: z });
      const { onStart: O, onMove: U } = this.handlers;
      j || (O && O(this.lastMoveEvent, A), this.startEvent = this.lastMoveEvent), U && U(this.lastMoveEvent, A);
    }, this.handlePointerMove = (A, j) => {
      this.lastMoveEvent = A, this.lastRawMoveEventInfo = j, this.lastMoveEventInfo = go(j, this.transformPagePoint), Te.update(this.updatePoint, !0);
    }, this.handlePointerUp = (A, j) => {
      this.end();
      const { onEnd: D, onSessionEnd: F, resumeAnimation: z } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && z && z(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const O = ql(A.type === "pointercancel" ? this.lastMoveEventInfo : go(j, this.transformPagePoint), this.history);
      this.startEvent && D && D(A, O), F && F(A, O);
    }, !rc(r))
      return;
    this.dragSnapToOrigin = d, this.handlers = s, this.transformPagePoint = a, this.distanceThreshold = f, this.contextWindow = u || window;
    const m = is(r), g = go(m, this.transformPagePoint), { point: y } = g, { timestamp: x } = st;
    this.history = [{ ...y, timestamp: x }];
    const { onSessionStart: S } = s;
    S && S(r, ql(g, this.history));
    const R = { passive: !0, capture: !0 };
    this.removeListeners = ts(Qi(this.contextWindow, "pointermove", this.handlePointerMove, R), Qi(this.contextWindow, "pointerup", this.handlePointerUp, R), Qi(this.contextWindow, "pointercancel", this.handlePointerUp, R)), h && this.startScrollTracking(h);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(r) {
    let s = r.parentElement;
    for (; s; ) {
      const a = getComputedStyle(s);
      (pp.has(a.overflowX) || pp.has(a.overflowY)) && this.scrollPositions.set(s, {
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
    d.x === 0 && d.y === 0 || (a ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += d.x, this.lastMoveEventInfo.point.y += d.y) : this.history.length > 0 && (this.history[0].x -= d.x, this.history[0].y -= d.y), this.scrollPositions.set(r, u), Te.update(this.updatePoint, !0));
  }
  updateHandlers(r) {
    this.handlers = r;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), Bt(this.updatePoint);
  }
}
function go(n, r) {
  return r ? { point: r(n.point) } : n;
}
function mp(n, r) {
  return { x: n.x - r.x, y: n.y - r.y };
}
function ql({ point: n }, r) {
  return {
    point: n,
    delta: mp(n, Mg(r)),
    offset: mp(n, rS(r)),
    velocity: iS(r, 0.1)
  };
}
function rS(n) {
  return n[0];
}
function Mg(n) {
  return n[n.length - 1];
}
function iS(n, r) {
  if (n.length < 2)
    return { x: 0, y: 0 };
  let s = n.length - 1, a = null;
  const u = Mg(n);
  for (; s >= 0 && (a = n[s], !(u.timestamp - a.timestamp > /* @__PURE__ */ jt(r))); )
    s--;
  if (!a)
    return { x: 0, y: 0 };
  a === n[0] && n.length > 2 && u.timestamp - a.timestamp > /* @__PURE__ */ jt(r) * 2 && (a = n[1]);
  const d = /* @__PURE__ */ Ot(u.timestamp - a.timestamp);
  if (d === 0)
    return { x: 0, y: 0 };
  const f = {
    x: (u.x - a.x) / d,
    y: (u.y - a.y) / d
  };
  return f.x === 1 / 0 && (f.x = 0), f.y === 1 / 0 && (f.y = 0), f;
}
function sS(n, { min: r, max: s }, a) {
  return r !== void 0 && n < r ? n = a ? Ie(r, n, a.min) : Math.max(n, r) : s !== void 0 && n > s && (n = a ? Ie(s, n, a.max) : Math.min(n, s)), n;
}
function gp(n, r, s) {
  return {
    min: r !== void 0 ? n.min + r : void 0,
    max: s !== void 0 ? n.max + s - (n.max - n.min) : void 0
  };
}
function oS(n, { top: r, left: s, bottom: a, right: u }) {
  return {
    x: gp(n.x, s, u),
    y: gp(n.y, r, a)
  };
}
function yp(n, r) {
  let s = r.min - n.min, a = r.max - n.max;
  return r.max - r.min < n.max - n.min && ([s, a] = [a, s]), { min: s, max: a };
}
function aS(n, r) {
  return {
    x: yp(n.x, r.x),
    y: yp(n.y, r.y)
  };
}
function lS(n, r) {
  let s = 0.5;
  const a = vt(n), u = vt(r);
  return u > a ? s = /* @__PURE__ */ Yr(r.min, r.max - a, n.min) : a > u && (s = /* @__PURE__ */ Yr(n.min, n.max - u, r.min)), Zt(0, 1, s);
}
function uS(n, r) {
  const s = {};
  return r.min !== void 0 && (s.min = r.min - n.min), r.max !== void 0 && (s.max = r.max - n.min), s;
}
const Mu = 0.35;
function cS(n = Mu) {
  return n === !1 ? n = 0 : n === !0 && (n = Mu), {
    x: vp(n, "left", "right"),
    y: vp(n, "top", "bottom")
  };
}
function vp(n, r, s) {
  return {
    min: xp(n, r),
    max: xp(n, s)
  };
}
function xp(n, r) {
  return typeof n == "number" ? n : n[r] || 0;
}
const fS = /* @__PURE__ */ new WeakMap();
class dS {
  constructor(r) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Ze(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = r;
  }
  start(r, { snapToCursor: s = !1, distanceThreshold: a } = {}) {
    const { presenceContext: u } = this.visualElement;
    if (u && u.isPresent === !1)
      return;
    const d = (x) => {
      s && this.snapToCursor(is(x).point), this.stopAnimation();
    }, f = (x, S) => {
      const { drag: R, dragPropagation: A, onDragStart: j } = this.getProps();
      if (R && !A && (this.openDragLock && this.openDragLock(), this.openDragLock = b1(R), !this.openDragLock))
        return;
      this.latestPointerEvent = x, this.latestPanInfo = S, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), un((F) => {
        let z = this.getAxisMotionValue(F).get() || 0;
        if (fn.test(z)) {
          const { projection: O } = this.visualElement;
          if (O && O.layout) {
            const U = O.layout.layoutBox[F];
            U && (z = vt(U) * (parseFloat(z) / 100));
          }
        }
        this.originPoint[F] = z;
      }), j && Te.update(() => j(x, S), !1, !0), vu(this.visualElement, "transform");
      const { animationState: D } = this.visualElement;
      D && D.setActive("whileDrag", !0);
    }, h = (x, S) => {
      this.latestPointerEvent = x, this.latestPanInfo = S;
      const { dragPropagation: R, dragDirectionLock: A, onDirectionLock: j, onDrag: D } = this.getProps();
      if (!R && !this.openDragLock)
        return;
      const { offset: F } = S;
      if (A && this.currentDirection === null) {
        this.currentDirection = pS(F), this.currentDirection !== null && j && j(this.currentDirection);
        return;
      }
      this.updateAxis("x", S.point, F), this.updateAxis("y", S.point, F), this.visualElement.render(), D && Te.update(() => D(x, S), !1, !0);
    }, m = (x, S) => {
      this.latestPointerEvent = x, this.latestPanInfo = S, this.stop(x, S), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, g = () => {
      const { dragSnapToOrigin: x } = this.getProps();
      (x || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: y } = this.getProps();
    this.panSession = new Ag(r, {
      onSessionStart: d,
      onStart: f,
      onMove: h,
      onSessionEnd: m,
      resumeAnimation: g
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: y,
      distanceThreshold: a,
      contextWindow: Cg(this.visualElement),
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
    h && Te.postRender(() => h(a, u));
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
    if (!a || !yo(r, u, this.currentDirection))
      return;
    const d = this.getAxisMotionValue(r);
    let f = this.originPoint[r] + a[r];
    this.constraints && this.constraints[r] && (f = sS(f, this.constraints[r], this.elastic[r])), d.set(f);
  }
  resolveConstraints() {
    const { dragConstraints: r, dragElastic: s } = this.getProps(), a = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout, u = this.constraints;
    r && Hr(r) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : r && a ? this.constraints = oS(a.layoutBox, r) : this.constraints = !1, this.elastic = cS(s), u !== this.constraints && !Hr(r) && a && this.constraints && !this.hasMutatedConstraints && un((d) => {
      this.constraints !== !1 && this.getAxisMotionValue(d) && (this.constraints[d] = uS(a.layoutBox[d], this.constraints[d]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: r, onMeasureDragConstraints: s } = this.getProps();
    if (!r || !Hr(r))
      return !1;
    const a = r.current, { projection: u } = this.visualElement;
    if (!u || !u.layout)
      return !1;
    u.root && (u.root.scroll = void 0, u.root.updateScroll());
    const d = xx(a, u.root, this.visualElement.getTransformPagePoint());
    let f = aS(u.layout.layoutBox, d);
    if (s) {
      const h = s(gx(f));
      this.hasMutatedConstraints = !!h, h && (f = Xm(h));
    }
    return f;
  }
  startAnimation(r) {
    const { drag: s, dragMomentum: a, dragElastic: u, dragTransition: d, dragSnapToOrigin: f, onDragTransitionEnd: h } = this.getProps(), m = this.constraints || {}, g = un((y) => {
      if (!yo(y, s, this.currentDirection))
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
    return vu(this.visualElement, r), a.start(Zu(r, a, 0, s, this.visualElement, !1));
  }
  stopAnimation() {
    un((r) => this.getAxisMotionValue(r).stop());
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
    un((s) => {
      const { drag: a } = this.getProps();
      if (!yo(s, a, this.currentDirection))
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
    if (!Hr(s) || !a || !this.constraints)
      return;
    this.stopAnimation();
    const u = { x: 0, y: 0 };
    un((f) => {
      const h = this.getAxisMotionValue(f);
      if (h && this.constraints !== !1) {
        const m = h.get();
        u[f] = lS({ min: m, max: m }, this.constraints[f]);
      }
    });
    const { transformTemplate: d } = this.visualElement.getProps();
    this.visualElement.current.style.transform = d ? d({}, "") : "none", a.root && a.root.updateScroll(), a.updateLayout(), this.constraints = !1, this.resolveConstraints(), un((f) => {
      if (!yo(f, r, null))
        return;
      const h = this.getAxisMotionValue(f), { min: m, max: g } = this.constraints[f];
      h.set(Ie(m, g, u[f]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    fS.set(this.visualElement, this);
    const r = this.visualElement.current, s = Qi(r, "pointerdown", (g) => {
      const { drag: y, dragListener: x = !0 } = this.getProps(), S = g.target, R = S !== r && X1(S);
      y && x && !R && this.start(g);
    });
    let a;
    const u = () => {
      const { dragConstraints: g } = this.getProps();
      Hr(g) && g.current && (this.constraints = this.resolveRefConstraints(), a || (a = hS(r, g.current, () => this.scalePositionWithinConstraints())));
    }, { projection: d } = this.visualElement, f = d.addEventListener("measure", u);
    d && !d.layout && (d.root && d.root.updateScroll(), d.updateLayout()), Te.read(u);
    const h = Ji(window, "resize", () => this.scalePositionWithinConstraints()), m = d.addEventListener("didUpdate", (({ delta: g, hasLayoutChanged: y }) => {
      this.isDragging && y && (un((x) => {
        const S = this.getAxisMotionValue(x);
        S && (this.originPoint[x] += g[x].translate, S.set(S.get() + g[x].translate));
      }), this.visualElement.render());
    }));
    return () => {
      h(), s(), f(), m && m(), a && a();
    };
  }
  getProps() {
    const r = this.visualElement.getProps(), { drag: s = !1, dragDirectionLock: a = !1, dragPropagation: u = !1, dragConstraints: d = !1, dragElastic: f = Mu, dragMomentum: h = !0 } = r;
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
function wp(n) {
  let r = !0;
  return () => {
    if (r) {
      r = !1;
      return;
    }
    n();
  };
}
function hS(n, r, s) {
  const a = Pu(n, wp(s)), u = Pu(r, wp(s));
  return () => {
    a(), u();
  };
}
function yo(n, r, s) {
  return (r === !0 || r === n) && (s === null || s === n);
}
function pS(n, r = 10) {
  let s = null;
  return Math.abs(n.y) > r ? s = "y" : Math.abs(n.x) > r && (s = "x"), s;
}
class mS extends Gn {
  constructor(r) {
    super(r), this.removeGroupControls = Et, this.removeListeners = Et, this.controls = new dS(r);
  }
  mount() {
    const { dragControls: r } = this.node.getProps();
    r && (this.removeGroupControls = r.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Et;
  }
  update() {
    const { dragControls: r } = this.node.getProps(), { dragControls: s } = this.node.prevProps || {};
    r !== s && (this.removeGroupControls(), r && (this.removeGroupControls = r.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const Jl = (n) => (r, s) => {
  n && Te.update(() => n(r, s), !1, !0);
};
class gS extends Gn {
  constructor() {
    super(...arguments), this.removePointerDownListener = Et;
  }
  onPointerDown(r) {
    this.session = new Ag(r, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Cg(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: r, onPanStart: s, onPan: a, onPanEnd: u } = this.node.getProps();
    return {
      onSessionStart: Jl(r),
      onStart: Jl(s),
      onMove: Jl(a),
      onEnd: (d, f) => {
        delete this.session, u && Te.postRender(() => u(d, f));
      }
    };
  }
  mount() {
    this.removePointerDownListener = Qi(this.node.current, "pointerdown", (r) => this.onPointerDown(r));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let Zl = !1;
class yS extends W.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: r, layoutGroup: s, switchLayoutGroup: a, layoutId: u } = this.props, { projection: d } = r;
    d && (s.group && s.group.add(d), a && a.register && u && a.register(d), Zl && d.root.didUpdate(), d.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), d.setOptions({
      ...d.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Co.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(r) {
    const { layoutDependency: s, visualElement: a, drag: u, isPresent: d } = this.props, { projection: f } = a;
    return f && (f.isPresent = d, r.layoutDependency !== s && f.setOptions({
      ...f.options,
      layoutDependency: s
    }), Zl = !0, u || r.layoutDependency !== s || s === void 0 || r.isPresent !== d ? f.willUpdate() : this.safeToRemove(), r.isPresent !== d && (d ? f.promote() : f.relegate() || Te.postRender(() => {
      const h = f.getStack();
      (!h || !h.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: r, layoutAnchor: s } = this.props, { projection: a } = r;
    a && (a.options.layoutAnchor = s, a.root.didUpdate(), Xr.postRender(() => {
      !a.currentAnimation && a.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: r, layoutGroup: s, switchLayoutGroup: a } = this.props, { projection: u } = r;
    Zl = !0, u && (u.scheduleCheckAfterUnmount(), s && s.group && s.group.remove(u), a && a.deregister && a.deregister(u));
  }
  safeToRemove() {
    const { safeToRemove: r } = this.props;
    r && r();
  }
  render() {
    return null;
  }
}
function Rg(n) {
  const [r, s] = Tw(), a = W.useContext(bp);
  return v.jsx(yS, { ...n, layoutGroup: a, switchLayoutGroup: W.useContext(Tg), isPresent: r, safeToRemove: s });
}
const vS = {
  pan: {
    Feature: gS
  },
  drag: {
    Feature: mS,
    ProjectionNode: gg,
    MeasureLayout: Rg
  }
};
function Sp(n, r, s) {
  const { props: a } = n;
  n.animationState && a.whileHover && n.animationState.setActive("whileHover", s === "Start");
  const u = "onHover" + s, d = a[u];
  d && Te.postRender(() => d(r, is(r)));
}
class xS extends Gn {
  mount() {
    const { current: r } = this.node;
    r && (this.unmount = K1(r, (s, a) => (Sp(this.node, a, "Start"), (u) => Sp(this.node, u, "End"))));
  }
  unmount() {
  }
}
class wS extends Gn {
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
    this.unmount = ts(Ji(this.node.current, "focus", () => this.onFocus()), Ji(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function kp(n, r, s) {
  const { props: a } = n;
  if (n.current instanceof HTMLButtonElement && n.current.disabled)
    return;
  n.animationState && a.whileTap && n.animationState.setActive("whileTap", s === "Start");
  const u = "onTap" + (s === "End" ? "" : s), d = a[u];
  d && Te.postRender(() => d(r, is(r)));
}
class SS extends Gn {
  mount() {
    const { current: r } = this.node;
    if (!r)
      return;
    const { globalTapTarget: s, propagate: a } = this.node.props;
    this.unmount = J1(r, (u, d) => (kp(this.node, d, "Start"), (f, { success: h }) => kp(this.node, f, h ? "End" : "Cancel")), {
      useGlobalTarget: s,
      stopPropagation: a?.tap === !1
    });
  }
  unmount() {
  }
}
const Ru = /* @__PURE__ */ new WeakMap(), eu = /* @__PURE__ */ new WeakMap(), kS = (n) => {
  const r = Ru.get(n.target);
  r && r(n);
}, PS = (n) => {
  n.forEach(kS);
};
function TS({ root: n, ...r }) {
  const s = n || document;
  eu.has(s) || eu.set(s, {});
  const a = eu.get(s), u = JSON.stringify(r);
  return a[u] || (a[u] = new IntersectionObserver(PS, { root: n, ...r })), a[u];
}
function ES(n, r, s) {
  const a = TS(r);
  return Ru.set(n, s), a.observe(n), () => {
    Ru.delete(n), a.unobserve(n);
  };
}
const CS = {
  some: 0,
  all: 1
};
class AS extends Gn {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.stopObserver?.();
    const { viewport: r = {} } = this.node.getProps(), { root: s, margin: a, amount: u = "some", once: d } = r, f = {
      root: s ? s.current : void 0,
      rootMargin: a,
      threshold: typeof u == "number" ? u : CS[u]
    }, h = (m) => {
      const { isIntersecting: g } = m;
      if (this.isInView === g || (this.isInView = g, d && !g && this.hasEnteredView))
        return;
      g && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", g);
      const { onViewportEnter: y, onViewportLeave: x } = this.node.getProps(), S = g ? y : x;
      S && S(m);
    };
    this.stopObserver = ES(this.node.current, f, h);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: r, prevProps: s } = this.node;
    ["amount", "margin", "root"].some(MS(r, s)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function MS({ viewport: n = {} }, { viewport: r = {} } = {}) {
  return (s) => n[s] !== r[s];
}
const RS = {
  inView: {
    Feature: AS
  },
  tap: {
    Feature: SS
  },
  focus: {
    Feature: wS
  },
  hover: {
    Feature: xS
  }
}, jS = {
  layout: {
    ProjectionNode: gg,
    MeasureLayout: Rg
  }
}, LS = {
  ...eS,
  ...RS,
  ...vS,
  ...jS
}, Pn = /* @__PURE__ */ Qw(LS, Xw);
function Oo(n) {
  return typeof window > "u" ? !1 : n ? Sm() : Xu();
}
const DS = 50, Pp = () => ({
  current: 0,
  offset: [],
  progress: 0,
  scrollLength: 0,
  targetOffset: 0,
  targetLength: 0,
  containerLength: 0,
  velocity: 0
}), NS = () => ({
  time: 0,
  x: Pp(),
  y: Pp()
}), VS = {
  x: {
    length: "Width",
    position: "Left"
  },
  y: {
    length: "Height",
    position: "Top"
  }
};
function Tp(n, r, s, a) {
  const u = s[r], { length: d, position: f } = VS[r], h = u.current, m = s.time;
  u.current = Math.abs(n[`scroll${f}`]), u.scrollLength = n[`scroll${d}`] - n[`client${d}`], u.offset.length = 0, u.offset[0] = 0, u.offset[1] = u.scrollLength, u.progress = /* @__PURE__ */ Yr(0, u.scrollLength, u.current);
  const g = a - m;
  u.velocity = g > DS ? 0 : /* @__PURE__ */ zu(u.current - h, g);
}
function _S(n, r, s) {
  Tp(n, "x", r, s), Tp(n, "y", r, s), r.time = s;
}
function IS(n, r) {
  const s = { x: 0, y: 0 };
  let a = n;
  for (; a && a !== r; )
    if (Om(a))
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
const ju = {
  start: 0,
  center: 0.5,
  end: 1
};
function Ep(n, r, s = 0) {
  let a = 0;
  if (n in ju && (n = ju[n]), typeof n == "string") {
    const u = parseFloat(n);
    n.endsWith("px") ? a = u : n.endsWith("%") ? n = u / 100 : n.endsWith("vw") ? a = u / 100 * document.documentElement.clientWidth : n.endsWith("vh") ? a = u / 100 * document.documentElement.clientHeight : n = u;
  }
  return typeof n == "number" && (a = r * n), s + a;
}
const FS = [0, 0];
function zS(n, r, s, a) {
  let u = Array.isArray(n) ? n : FS, d = 0, f = 0;
  return typeof n == "number" ? u = [n, n] : typeof n == "string" && (n = n.trim(), n.includes(" ") ? u = n.split(" ") : u = [n, ju[n] ? n : "0"]), d = Ep(u[0], s, a), f = Ep(u[1], r), d - f;
}
const bi = {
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
}, OS = { x: 0, y: 0 };
function BS(n) {
  return "getBBox" in n && n.tagName !== "svg" ? n.getBBox() : { width: n.clientWidth, height: n.clientHeight };
}
function US(n, r, s) {
  const { offset: a = bi.All } = s, { target: u = n, axis: d = "y" } = s, f = d === "y" ? "height" : "width", h = u !== n ? IS(u, n) : OS, m = u === n ? { width: n.scrollWidth, height: n.scrollHeight } : BS(u), g = {
    width: n.clientWidth,
    height: n.clientHeight
  };
  r[d].offset.length = 0;
  let y = !r[d].interpolate;
  const x = a.length;
  for (let S = 0; S < x; S++) {
    const R = zS(a[S], g[f], m[f], h[d]);
    !y && R !== r[d].interpolatorOffsets[S] && (y = !0), r[d].offset[S] = R;
  }
  y && (r[d].interpolate = Ku(r[d].offset, gm(a), { clamp: !1 }), r[d].interpolatorOffsets = [...r[d].offset]), r[d].progress = Zt(0, 1, r[d].interpolate(r[d].current));
}
function WS(n, r = n, s) {
  if (s.x.targetOffset = 0, s.y.targetOffset = 0, r !== n) {
    let a = r;
    for (; a && a !== n; )
      s.x.targetOffset += a.offsetLeft, s.y.targetOffset += a.offsetTop, a = a.offsetParent;
  }
  s.x.targetLength = r === n ? r.scrollWidth : r.clientWidth, s.y.targetLength = r === n ? r.scrollHeight : r.clientHeight, s.x.containerLength = n.clientWidth, s.y.containerLength = n.clientHeight;
}
function HS(n, r, s, a = {}) {
  return {
    measure: (u) => {
      WS(n, a.target, s), _S(n, s, u), (a.offset || a.target) && US(n, s, a);
    },
    notify: () => r(s)
  };
}
const Wr = /* @__PURE__ */ new WeakMap(), Cp = /* @__PURE__ */ new WeakMap(), tu = /* @__PURE__ */ new WeakMap(), Ap = /* @__PURE__ */ new WeakMap(), vo = /* @__PURE__ */ new WeakMap(), Mp = (n) => n === document.scrollingElement ? window : n;
function jg(n, { container: r = document.scrollingElement, trackContentSize: s = !1, ...a } = {}) {
  if (!r)
    return Et;
  let u = tu.get(r);
  u || (u = /* @__PURE__ */ new Set(), tu.set(r, u));
  const d = NS(), f = HS(r, n, d, a);
  if (u.add(f), !Wr.has(r)) {
    const m = () => {
      for (const S of u)
        S.measure(st.timestamp);
      Te.preUpdate(g);
    }, g = () => {
      for (const S of u)
        S.notify();
    }, y = () => Te.read(m);
    Wr.set(r, y);
    const x = Mp(r);
    window.addEventListener("resize", y), r !== document.documentElement && Cp.set(r, Pu(r, y)), x.addEventListener("scroll", y), y();
  }
  if (s && !vo.has(r)) {
    const m = Wr.get(r), g = {
      width: r.scrollWidth,
      height: r.scrollHeight
    };
    Ap.set(r, g);
    const y = () => {
      const S = r.scrollWidth, R = r.scrollHeight;
      (g.width !== S || g.height !== R) && (m(), g.width = S, g.height = R);
    }, x = Te.read(y, !0);
    vo.set(r, x);
  }
  const h = Wr.get(r);
  return Te.read(h, !1, !0), () => {
    Bt(h);
    const m = tu.get(r);
    if (!m || (m.delete(f), m.size))
      return;
    const g = Wr.get(r);
    Wr.delete(r), g && (Mp(r).removeEventListener("scroll", g), Cp.get(r)?.(), window.removeEventListener("resize", g));
    const y = vo.get(r);
    y && (Bt(y), vo.delete(r)), Ap.delete(r);
  };
}
const bS = [
  [bi.Enter, "entry"],
  [bi.Exit, "exit"],
  [bi.Any, "cover"],
  [bi.All, "contain"]
], Rp = {
  start: 0,
  end: 1
};
function $S(n) {
  const r = n.trim().split(/\s+/);
  if (r.length !== 2)
    return;
  const s = Rp[r[0]], a = Rp[r[1]];
  if (!(s === void 0 || a === void 0))
    return [s, a];
}
function KS(n) {
  if (n.length !== 2)
    return;
  const r = [];
  for (const s of n)
    if (Array.isArray(s))
      r.push(s);
    else if (typeof s == "string") {
      const a = $S(s);
      if (!a)
        return;
      r.push(a);
    } else
      return;
  return r;
}
function GS(n, r) {
  const s = KS(n);
  if (!s)
    return !1;
  for (let a = 0; a < 2; a++) {
    const u = s[a], d = r[a];
    if (u[0] !== d[0] || u[1] !== d[1])
      return !1;
  }
  return !0;
}
function dc(n) {
  if (!n)
    return { rangeStart: "contain 0%", rangeEnd: "contain 100%" };
  for (const [r, s] of bS)
    if (GS(n, r))
      return { rangeStart: `${s} 0%`, rangeEnd: `${s} 100%` };
}
const jp = /* @__PURE__ */ new Map();
function Lp(n) {
  const r = { value: 0 }, s = jg((a) => {
    r.value = a[n.axis].progress * 100;
  }, n);
  return { currentTime: r, cancel: s };
}
function Lg({ source: n, container: r, ...s }) {
  const { axis: a } = s;
  n && (r = n);
  let u = jp.get(r);
  u || (u = /* @__PURE__ */ new Map(), jp.set(r, u));
  const d = s.target ?? "self";
  let f = u.get(d);
  f || (f = {}, u.set(d, f));
  const h = a + (s.offset ?? []).join(",");
  return f[h] || (s.target && Oo(s.target) ? dc(s.offset) ? f[h] = new ViewTimeline({
    subject: s.target,
    axis: a
  }) : f[h] = Lp({
    container: r,
    ...s
  }) : Oo() ? f[h] = new ScrollTimeline({
    source: r,
    axis: a
  }) : f[h] = Lp({
    container: r,
    ...s
  })), f[h];
}
function YS(n, r) {
  const s = Lg(r), a = r.target ? dc(r.offset) : void 0, u = r.target ? Oo(r.target) && !!a : Oo();
  return n.attachTimeline({
    timeline: u ? s : void 0,
    ...a && u && {
      rangeStart: a.rangeStart,
      rangeEnd: a.rangeEnd
    },
    observe: (d) => (d.pause(), $m((f) => {
      d.time = d.iterationDuration * f;
    }, s))
  });
}
function QS(n) {
  return n && (n.target || n.offset);
}
function XS(n) {
  return n.length === 2;
}
function qS(n, r) {
  return XS(n) || QS(r) ? jg((s) => {
    n(s[r.axis].progress, s);
  }, r) : $m(n, Lg(r));
}
function Dg(n, { axis: r = "y", container: s = document.scrollingElement, ...a } = {}) {
  if (!s)
    return Et;
  const u = { axis: r, container: s, ...a };
  return typeof n == "function" ? qS(n, u) : YS(n, u);
}
const JS = () => ({
  scrollX: qt(0),
  scrollY: qt(0),
  scrollXProgress: qt(0),
  scrollYProgress: qt(0)
}), Gr = (n) => n ? !n.current : !1;
function Dp(n, r, s, a) {
  return {
    // Refs attach child-first; defer so target.current is populated
    // before scroll() reads it.
    factory: (u) => {
      let d;
      const f = () => {
        if (Gr(s) || Gr(a)) {
          Xr.read(f);
          return;
        }
        d = Dg(u, {
          ...r,
          axis: n,
          container: s?.current || void 0,
          target: a?.current || void 0
        });
      };
      return Xr.read(f), () => {
        Bm(f), d?.();
      };
    },
    times: [0, 1],
    keyframes: [0, 1],
    ease: (u) => u,
    duration: 1
  };
}
function ZS(n, r) {
  return typeof window > "u" ? !1 : n ? Sm() && !!dc(r) : Xu();
}
function hc({ container: n, target: r, ...s } = {}) {
  const a = gr(JS);
  ZS(r, s.offset) && (a.scrollXProgress.accelerate = Dp("x", s, n, r), a.scrollYProgress.accelerate = Dp("y", s, n, r));
  const u = W.useRef(null), d = W.useRef(!1), f = W.useCallback(() => (u.current = Dg((h, { x: m, y: g }) => {
    a.scrollX.set(m.current), a.scrollXProgress.set(m.progress), a.scrollY.set(g.current), a.scrollYProgress.set(g.progress);
  }, {
    ...s,
    container: n?.current || void 0,
    target: r?.current || void 0
  }), () => {
    u.current?.();
  }), [n, r, JSON.stringify(s.offset)]);
  return Vu(() => {
    if (d.current = !1, Gr(n) || Gr(r)) {
      d.current = !0;
      return;
    } else
      return f();
  }, [f]), W.useEffect(() => {
    if (!d.current)
      return;
    let h;
    const m = () => {
      const g = Gr(n), y = Gr(r);
      !g && !y && (h = f());
    };
    return Xr.read(m), () => {
      Bm(m), h?.();
    };
  }, [f]), a;
}
function ek(n) {
  const r = gr(() => qt(n)), { isStatic: s } = W.useContext(Zi);
  if (s) {
    const [, a] = W.useState(n);
    W.useEffect(() => r.on("change", a), []);
  }
  return r;
}
function Ng(n, r) {
  const s = ek(r()), a = () => s.set(r());
  return a(), Vu(() => {
    const u = () => Te.preRender(a, !1, !0), d = n.map((f) => f.on("change", u));
    return () => {
      d.forEach((f) => f()), Bt(a);
    };
  }), s;
}
function tk(n) {
  Gi.current = [], n();
  const r = Ng(Gi.current, n);
  return Gi.current = void 0, r;
}
function es(n, r, s, a) {
  if (typeof n == "function")
    return tk(n);
  if (s !== void 0 && !Array.isArray(s) && typeof r != "function")
    return nk(n, r, s, a);
  const f = typeof r == "function" ? r : lx(r, s, a), h = Array.isArray(n) ? Np(n, f) : Np([n], ([g]) => f(g)), m = Array.isArray(n) ? void 0 : n.accelerate;
  return m && !m.isTransformed && typeof r != "function" && Array.isArray(s) && a?.clamp !== !1 && (h.accelerate = {
    ...m,
    times: r,
    keyframes: s,
    isTransformed: !0
  }), h;
}
function Np(n, r) {
  const s = gr(() => []);
  return Ng(n, () => {
    s.length = 0;
    const a = n.length;
    for (let u = 0; u < a; u++)
      s[u] = n[u].get();
    return r(s);
  });
}
function nk(n, r, s, a) {
  const u = gr(() => Object.keys(s)), d = gr(() => ({}));
  for (const f of u)
    d[f] = es(n, r, s[f], a);
  return d;
}
function ei() {
  !ac.current && Gm();
  const [n] = W.useState(Vo.current);
  return n;
}
var rk = {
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
const ik = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().trim(), ut = (n, r) => {
  const s = W.forwardRef(
    ({
      color: a = "currentColor",
      size: u = 24,
      strokeWidth: d = 2,
      absoluteStrokeWidth: f,
      className: h = "",
      children: m,
      ...g
    }, y) => W.createElement(
      "svg",
      {
        ref: y,
        ...rk,
        width: u,
        height: u,
        stroke: a,
        strokeWidth: f ? Number(d) * 24 / Number(u) : d,
        className: ["lucide", `lucide-${ik(n)}`, h].join(" "),
        ...g
      },
      [
        ...r.map(([x, S]) => W.createElement(x, S)),
        ...Array.isArray(m) ? m : [m]
      ]
    )
  );
  return s.displayName = `${n}`, s;
};
const Vg = ut("ArrowDown", [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
]);
const Lt = ut("ArrowUpRight", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
const sk = ut("ArrowUp", [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
]);
const ok = ut("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const ak = ut("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
const lk = ut("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const uk = ut("Copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
const ck = ut("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);
const fk = ut("Github", [
  [
    "path",
    {
      d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
      key: "tonef"
    }
  ],
  ["path", { d: "M9 18c-4.51 2-5-2-7-2", key: "9comsn" }]
]);
const dk = ut("Linkedin", [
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
const hk = ut("LocateFixed", [
  ["line", { x1: "2", x2: "5", y1: "12", y2: "12", key: "bvdh0s" }],
  ["line", { x1: "19", x2: "22", y1: "12", y2: "12", key: "1tbv5k" }],
  ["line", { x1: "12", x2: "12", y1: "2", y2: "5", key: "11lu5j" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }],
  ["circle", { cx: "12", cy: "12", r: "7", key: "fim9np" }],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
const pk = ut("Mail", [
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }]
]);
const mk = ut("Maximize2", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const gk = ut("Menu", [
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
  ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
  ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }]
]);
const yk = ut("Phone", [
  [
    "path",
    {
      d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
      key: "foiqr5"
    }
  ]
]);
const vk = ut("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const Ko = ut("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), xk = {
  div: Pn.create("div"),
  nav: Pn.create("nav"),
  p: Pn.create("p"),
  h2: Pn.create("h2"),
  li: Pn.create("li")
};
function dn({
  as: n = "div",
  children: r,
  delay: s = 0,
  duration: a = 0.7,
  x: u = 0,
  y: d = 30,
  className: f
}) {
  const h = xk[n], m = ei();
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
  const a = W.useRef(null), u = ei();
  return W.useEffect(() => {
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
function wk({
  letter: n,
  progress: r,
  start: s,
  end: a
}) {
  const u = es(r, [s, a], [0.55, 1]);
  return /* @__PURE__ */ v.jsxs("span", { className: "relative", children: [
    /* @__PURE__ */ v.jsx("span", { className: "invisible", children: n }),
    /* @__PURE__ */ v.jsx(Pn.span, { className: "absolute inset-0", style: { opacity: u }, children: n })
  ] });
}
function Sk({ text: n }) {
  const r = W.useRef(null), s = ei(), { scrollYProgress: a } = hc({ target: r, offset: ["start 0.96", "end 0.74"] }), u = n.split(" ");
  let d = 0;
  return /* @__PURE__ */ v.jsx("p", { ref: r, className: "max-w-[560px] text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed", children: s ? n : /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
    /* @__PURE__ */ v.jsx("span", { className: "sr-only", children: n }),
    /* @__PURE__ */ v.jsx("span", { "aria-hidden": "true", children: u.map((f, h) => {
      const m = d;
      return d += f.length + 1, /* @__PURE__ */ v.jsxs("span", { children: [
        h > 0 && " ",
        /* @__PURE__ */ v.jsx("span", { className: "whitespace-nowrap", children: Array.from(f).map((g, y) => /* @__PURE__ */ v.jsx(
          wk,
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
const nu = [
  "I'm currently pursuing a B.Sc. in Computer Science at Keshav Mahavidyalaya, University of Delhi (expected graduation 2028), while serving as President at BLITZ, The Computer Science Society, and Student Leader at Hackers Cult.",
  "Previously, I served for two years across student and social-impact organizations — as Joint Secretary at Project Sukh, Sub-Head of Social Media at Voice of Youth Delhi, and Treasurer at NSS, strengthening my skills in team coordination, communications, and financial accountability.",
  "I founded AkshHQ, an independent technology studio. I build searchable product catalogues, online stores and custom software to automate business workflows."
], kk = [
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
], Pk = [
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
], Tk = [
  {
    role: "Founder & Web Developer",
    dates: "Apr 2026 — Present",
    org: "AkshHQ · Delhi, India",
    href: "akshhq.html",
    summary: "I work with growing businesses on e-commerce, custom software and automation.",
    label: "Roles & responsibilities",
    details: [
      "Founder (Apr 2026 — Present, Delhi) & Web Developer (Apr 2026 — Present, India) at AkshHQ.",
      "I scope projects, design interfaces and databases, connect business tools through APIs, and handle deployment and handover."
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
], Ek = [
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
    name: "Himroots Wellness",
    title: "Himroots Wellness - Himalayan Food & Wellness Storefront",
    status: "Storefront in development",
    label: "AkshHQ · Client Project",
    url: "https://him-roots.vercel.app/",
    action: "View site",
    metric: "React + TypeScript · Regional discovery and product catalogue",
    summary: "Browse Himalayan food and wellness products by region, compare pack sizes and explore product galleries. Online ordering is still in development.",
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
    name: "Boat Link Medical",
    title: "Boat Link Medical Equipment Website",
    status: "Live · UAE B2B",
    label: "AkshHQ · Freelance",
    url: "https://boatlinkmed.com/",
    action: "Live Site",
    metric: "100+ medical products · Dubai, UAE",
    summary: "Healthcare buyers can search equipment specifications, browse specialist categories and contact the distributor by phone, email or WhatsApp.",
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
    title: "LovyBee — Beauty and lifestyle storefront",
    status: "Storefront in development",
    label: "AkshHQ · Client Project",
    url: "https://lovybee.vercel.app/",
    source: "https://github.com/akshhq/Lovybee",
    action: "View site",
    metric: "Next.js + TypeScript · Beauty and lifestyle",
    summary: "Two searchable collections with product galleries, a saved cart, a wishlist and a checkout flow. Live payments and fulfilment are pending.",
    highlights: [
      "Two themed collections - responsive hero carousel, category galleries, search and filterable catalogue.",
      "Shoppers can compare variants, save items and request custom 3D prints.",
      "Vercel hosts the pre-rendered catalogue. The WooCommerce connection and merchant activation are pending."
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion", "Vercel"],
    skills: ["React", "HTML5", "CSS3", "JavaScript", "Git", "GitHub", "Responsive UI", "Mobile-First", "SEO Basics", "Product UI"]
  }
], Ig = [
  {
    id: "lovybee",
    title: "LovyBee",
    summary: "Beauty and lifestyle storefront",
    status: "In development"
  },
  {
    id: "himroots",
    title: "Himroots Wellness",
    summary: "Himalayan food and wellness storefront",
    status: "In development"
  },
  {
    id: "maurice",
    title: "Maurice Appliances",
    summary: "132 appliances across 11 categories",
    status: "Live"
  },
  {
    id: "boatlink",
    title: "Boat Link Medical",
    summary: "100+ medical products · UAE catalogue",
    status: "Live"
  },
  {
    id: "mauricesolar",
    title: "Maurice Solar",
    summary: "Solar sizing and savings calculator",
    status: "Live"
  },
  {
    id: "tryst",
    title: "Tryst ’26",
    summary: "Keshav Mahavidyalaya festival website",
    status: "Event ended"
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
function pc({ title: n, close: r, children: s, wide: a, onArrow: u }) {
  const d = W.useRef(null);
  return W.useEffect(() => {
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
          /* @__PURE__ */ v.jsx("button", { className: "round-btn", "aria-label": "Close", onClick: r, children: /* @__PURE__ */ v.jsx(Ko, { size: 22 }) })
        ] }),
        s
      ] })
    }
  );
}
function mc({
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
function Ck({ item: n }) {
  const r = W.useRef(null), [s, a] = W.useState(!1), u = n.href.startsWith("https:");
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
            u && /* @__PURE__ */ v.jsx(Lt, { className: "inline", size: 17 })
          ] })
        ]
      }
    ),
    !u && /* @__PURE__ */ v.jsx("button", { onClick: d, className: "round-btn", "aria-label": (s ? "Copied " : "Copy ") + n.label, children: s ? /* @__PURE__ */ v.jsx(ok, { size: 16 }) : /* @__PURE__ */ v.jsx(uk, { size: 16 }) })
  ] });
}
function zg({ resume: n }) {
  return /* @__PURE__ */ v.jsxs("div", { className: "contact-links", children: [
    hr.map((r) => /* @__PURE__ */ v.jsx(Ck, { item: r }, r.label)),
    /* @__PURE__ */ v.jsxs("div", { className: "mt-6 flex flex-wrap items-center gap-3", children: [
      /* @__PURE__ */ v.jsx(mc, { resume: n, className: "outline-link" }),
      /* @__PURE__ */ v.jsxs("a", { className: "text-link", href: "akshhq.html#contact", children: [
        "Start a project ",
        /* @__PURE__ */ v.jsx(Lt, { size: 17 })
      ] })
    ] })
  ] });
}
const Og = "I’m open to internships, collaborations and freelance work in frontend development, full-stack web development and data analytics.";
function Ak({ close: n, resume: r }) {
  return /* @__PURE__ */ v.jsxs(pc, { title: "Contact me", close: n, children: [
    /* @__PURE__ */ v.jsx("p", { className: "mb-5 font-light text-ice/80", children: Og }),
    /* @__PURE__ */ v.jsx(zg, { resume: r })
  ] });
}
function Mk({ close: n }) {
  return /* @__PURE__ */ v.jsxs(pc, { title: "Resume preview", close: n, wide: !0, children: [
    /* @__PURE__ */ v.jsxs("div", { className: "mb-4 flex flex-wrap items-center gap-4", children: [
      /* @__PURE__ */ v.jsxs("a", { href: "aksh_resume.pdf", download: !0, className: "outline-link", children: [
        /* @__PURE__ */ v.jsx(ck, { size: 16 }),
        " Download PDF"
      ] }),
      /* @__PURE__ */ v.jsxs("a", { href: "aksh_resume.pdf", target: "_blank", rel: "noreferrer", className: "text-link", children: [
        "Open PDF ",
        /* @__PURE__ */ v.jsx(Lt, { size: 16 })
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
function Rk({ resume: n }) {
  return /* @__PURE__ */ v.jsxs("section", { id: "contact", className: "content-width pb-14 pt-20 sm:pt-28", children: [
    /* @__PURE__ */ v.jsx(dn, { as: "h2", className: "title hero-heading mb-14 sm:mb-20", children: "Get in touch" }),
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
function jk() {
  return /* @__PURE__ */ v.jsxs("footer", { className: "content-width flex flex-wrap items-center justify-between gap-6 border-t border-ice/20 py-7 text-sm font-light text-ice/80", children: [
    /* @__PURE__ */ v.jsxs("span", { children: [
      "© 2026 Aksh Kumar ·",
      " ",
      /* @__PURE__ */ v.jsx("a", { className: "hover:underline", href: "https://aksh.is-a.dev", children: "aksh.is-a.dev" })
    ] }),
    /* @__PURE__ */ v.jsx("a", { href: "akshhq.html", className: "hover:underline", children: "AkshHQ Studio · E-commerce & business automation" }),
    /* @__PURE__ */ v.jsxs("a", { href: "#hero", className: "text-link", children: [
      "Back to top ",
      /* @__PURE__ */ v.jsx(sk, { size: 16 })
    ] })
  ] });
}
const Lk = Ig.map(({ id: n }) => n), Dk = ["boatlink", "himroots", "lovybee", "mauricesolar", "tryst", "maurice"];
function Nk() {
  const n = W.useRef(null), r = ei(), { scrollYProgress: s } = hc({ target: n, offset: ["start end", "end start"] }), a = es(s, [0, 1], [-220, 220]), u = es(s, [0, 1], [220, -220]);
  return /* @__PURE__ */ v.jsxs("section", { id: "studio", className: "pb-16 pt-16 md:pt-24", children: [
    /* @__PURE__ */ v.jsx("div", { "aria-hidden": "true", ref: n, className: "marquee-window", children: [Lk, Dk].map((d, f) => /* @__PURE__ */ v.jsx(Pn.div, { className: "marquee-row", style: { x: r ? 0 : f === 0 ? a : u }, children: [...d, ...d, ...d].map((h, m) => /* @__PURE__ */ v.jsx(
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
          dn,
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
        /* @__PURE__ */ v.jsx("p", { className: "copy mt-7", children: "At AkshHQ, I build online stores and software that helps businesses manage orders, follow up on enquiries and automate reporting." }),
        /* @__PURE__ */ v.jsxs("div", { className: "mt-8 flex flex-wrap items-center gap-5", children: [
          /* @__PURE__ */ v.jsx("a", { className: "outline-link", href: "akshhq.html#projects", children: "See studio work" }),
          /* @__PURE__ */ v.jsxs("a", { className: "text-link", href: "akshhq.html#contact", children: [
            "Start a project ",
            /* @__PURE__ */ v.jsx(Lt, { size: 16 })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ v.jsx("div", { className: "divide-y divide-ice/20", children: Ig.map((d) => /* @__PURE__ */ v.jsxs("a", { className: "studio-item", href: "akshhq.html#" + d.id, children: [
        /* @__PURE__ */ v.jsxs("div", { children: [
          /* @__PURE__ */ v.jsx("h3", { className: "text-xl font-medium sm:text-2xl", children: d.title }),
          /* @__PURE__ */ v.jsx("p", { className: "mt-1 text-sm font-light text-ice/75 sm:text-base", children: d.summary })
        ] }),
        /* @__PURE__ */ v.jsxs("span", { className: "text-link", children: [
          d.status,
          " ",
          /* @__PURE__ */ v.jsx(Lt, { size: 16 })
        ] })
      ] }, d.id)) })
    ] })
  ] });
}
function Vk({ skill: n, select: r, resume: s }) {
  const [a, u] = W.useState(null), d = a || n, f = Tn.filter((m) => d && m.skills.includes(d)), h = n ? Tn.filter((m) => m.skills.includes(n)).length : 0;
  return /* @__PURE__ */ v.jsxs("section", { id: "stack", className: "content-width columns-pair pb-24 pt-12 md:pb-36", children: [
    /* @__PURE__ */ v.jsxs("div", { children: [
      /* @__PURE__ */ v.jsx("h2", { className: "subhead", children: "At a glance" }),
      /* @__PURE__ */ v.jsxs("p", { className: "copy my-6", children: [
        "I’m a third-year computer science undergraduate at",
        " ",
        /* @__PURE__ */ v.jsx("a", { className: "underline", href: "#experience", children: "KMV, Delhi University" }),
        ". I work across frontend development, backend systems and data analytics."
      ] }),
      /* @__PURE__ */ v.jsx("dl", { className: "mb-8 divide-y divide-ice/15", children: Pk.map((m) => /* @__PURE__ */ v.jsxs(
        "div",
        {
          className: "flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 py-4",
          children: [
            /* @__PURE__ */ v.jsx("dt", { className: "font-light text-ice/70", children: m.label }),
            /* @__PURE__ */ v.jsx("dd", { children: m.href ? /* @__PURE__ */ v.jsxs("a", { className: "hover:underline", href: m.href, children: [
              m.value,
              " ",
              /* @__PURE__ */ v.jsx(Lt, { className: "inline", size: 15 })
            ] }) : m.value })
          ]
        },
        m.label
      )) }),
      /* @__PURE__ */ v.jsx(mc, { className: "outline-link", resume: s })
    ] }),
    /* @__PURE__ */ v.jsxs("div", { children: [
      /* @__PURE__ */ v.jsx("h2", { className: "subhead", children: "Tech stack" }),
      /* @__PURE__ */ v.jsx("p", { className: "mt-5 font-light text-ice/75", children: "Select an outlined skill to see where I’ve used it." }),
      kk.map((m) => /* @__PURE__ */ v.jsxs("div", { className: "mt-6", children: [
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
            /* @__PURE__ */ v.jsx(Vg, { size: 16 })
          ] }),
          /* @__PURE__ */ v.jsx("button", { onClick: () => r(null), "aria-label": "Clear skill", className: "p-1", children: /* @__PURE__ */ v.jsx(Ko, { size: 18 }) })
        ] }),
        /* @__PURE__ */ v.jsx("p", { className: "text-sm font-light text-ice/80", "aria-live": "polite", children: f.map((m) => m.name).join(" · ") })
      ] })
    ] })
  ] });
}
const _k = [
  ["Himroots Wellness", Tn.find((n) => n.id === "himroots").url],
  ["Maurice Appliances", "https://mauriceappliances.in/"],
  ["Boat Link", Tn.find((n) => n.id === "boatlink").url],
  ["LovyBee", Tn.find((n) => n.id === "lovybee").url],
  ["Maurice Solar", "https://mauricesolar.com/"]
];
function Vp({ entry: n }) {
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
          /* @__PURE__ */ v.jsx(Lt, { size: 17, className: "inline" })
        ]
      }
    ) : n.org }),
    /* @__PURE__ */ v.jsx("p", { className: "mt-3 font-light text-ink/75 md:text-lg", children: n.summary }),
    n.href === "akshhq.html" && /* @__PURE__ */ v.jsx("div", { className: "mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm", children: _k.map(([r, s]) => /* @__PURE__ */ v.jsx(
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
        /* @__PURE__ */ v.jsx(vk, { size: 17 }),
        n.label
      ] }),
      /* @__PURE__ */ v.jsx("ul", { className: "mt-4 list-disc space-y-2 pl-5 font-light text-ink/80", children: n.details.map((r) => /* @__PURE__ */ v.jsx("li", { children: r }, r)) })
    ] })
  ] });
}
function Ik() {
  return /* @__PURE__ */ v.jsxs("section", { id: "experience", className: "section-panel bg-white text-ink", "aria-labelledby": "journey-title", children: [
    /* @__PURE__ */ v.jsx(dn, { as: "h2", className: "title mb-14 md:mb-24", children: /* @__PURE__ */ v.jsx("span", { id: "journey-title", children: "Journey" }) }),
    /* @__PURE__ */ v.jsxs("div", { className: "columns-pair mx-auto max-w-[1250px]", children: [
      /* @__PURE__ */ v.jsxs("div", { className: "self-start lg:sticky lg:top-28", children: [
        /* @__PURE__ */ v.jsx("h3", { className: "subhead", children: "Education" }),
        Ek.map((n) => /* @__PURE__ */ v.jsx(Vp, { entry: n }, n.role))
      ] }),
      /* @__PURE__ */ v.jsxs("div", { children: [
        /* @__PURE__ */ v.jsx("h3", { className: "subhead", children: "Experience" }),
        Tk.map((n) => /* @__PURE__ */ v.jsx(Vp, { entry: n }, n.role))
      ] })
    ] })
  ] });
}
function Fk({ project: n, open: r }) {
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
        /* @__PURE__ */ v.jsx(hk, { size: 54, strokeWidth: 1.4 }),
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
    /* @__PURE__ */ v.jsx("span", { children: /* @__PURE__ */ v.jsx(mk, { size: 18 }) })
  ] });
}
function zk({ project: n, index: r, total: s, progress: a, open: u }) {
  const d = ei(), f = es(a, [r / s, 1], [1, 1 - (s - 1 - r) * 0.03]);
  return /* @__PURE__ */ v.jsx("div", { className: "stack-layer", id: n.id + "-card", children: /* @__PURE__ */ v.jsxs(Pn.article, { className: "project-card", style: { scale: d ? 1 : f, top: r * 24 }, children: [
    /* @__PURE__ */ v.jsxs("div", { className: "project-heading", children: [
      /* @__PURE__ */ v.jsxs("span", { className: "big-number", "aria-hidden": "true", children: [
        "0",
        Tn.indexOf(n) + 1
      ] }),
      /* @__PURE__ */ v.jsxs("div", { className: "grow", children: [
        /* @__PURE__ */ v.jsx("p", { className: "text-xs font-light uppercase tracking-widest text-ice/80 sm:text-base", children: n.status }),
        /* @__PURE__ */ v.jsx("h3", { className: "text-[clamp(1.9rem,4.2vw,4.75rem)] font-medium uppercase leading-none", children: /* @__PURE__ */ v.jsx("a", { href: n.url, target: "_blank", rel: "noreferrer", children: n.id === "activityprofiler" ? /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
          "Activity",
          /* @__PURE__ */ v.jsx("wbr", {}),
          "Profiler"
        ] }) : n.name }) })
      ] }),
      /* @__PURE__ */ v.jsx(_g, { children: /* @__PURE__ */ v.jsxs("a", { className: "outline-link", href: n.url, target: "_blank", rel: "noreferrer", children: [
        n.action,
        " ",
        /* @__PURE__ */ v.jsx(Lt, { size: 17 })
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
            /* @__PURE__ */ v.jsx(Lt, { size: 16 })
          ] }),
          n.id !== "resqnet" && n.id !== "activityprofiler" && /* @__PURE__ */ v.jsxs("a", { className: "text-link", href: "akshhq.html#" + n.id, children: [
            "Case study ",
            /* @__PURE__ */ v.jsx(Lt, { size: 16 })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ v.jsx(Fk, { project: n, open: () => u("gallery") })
    ] })
  ] }) });
}
function Ok({
  project: n,
  gallery: r,
  close: s
}) {
  const [a, u] = W.useState(0), d = () => u((f) => 1 - f);
  return /* @__PURE__ */ v.jsx(
    pc,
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
          /* @__PURE__ */ v.jsx("button", { className: "round-btn", "aria-label": "Previous image", onClick: d, children: /* @__PURE__ */ v.jsx(ak, {}) }),
          /* @__PURE__ */ v.jsxs("span", { "aria-live": "polite", children: [
            "0",
            a + 1,
            " / 02"
          ] }),
          /* @__PURE__ */ v.jsx("button", { className: "round-btn", "aria-label": "Next image", onClick: d, children: /* @__PURE__ */ v.jsx(lk, {}) })
        ] })
      ] }) : /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
        /* @__PURE__ */ v.jsx("p", { className: "mb-5 text-ice/70", children: n.label }),
        /* @__PURE__ */ v.jsx("ul", { className: "divide-y divide-ice/20", children: n.highlights.map((f) => /* @__PURE__ */ v.jsx("li", { className: "py-4 font-light md:text-lg", children: f }, f)) }),
        /* @__PURE__ */ v.jsxs("a", { className: "outline-link mt-5", href: n.url, target: "_blank", rel: "noreferrer", children: [
          n.action,
          " ",
          /* @__PURE__ */ v.jsx(Lt, { size: 16 })
        ] })
      ] })
    }
  );
}
function Bk({ skill: n, clear: r }) {
  const s = W.useRef(null), { scrollYProgress: a } = hc({ target: s, offset: ["start start", "end end"] }), [u, d] = W.useState(null), f = n ? Tn.filter((h) => h.skills.includes(n)) : Tn;
  return /* @__PURE__ */ v.jsxs("section", { id: "projects", className: "section-panel relative z-10 -mt-10 bg-ink sm:-mt-12 md:-mt-14", children: [
    /* @__PURE__ */ v.jsx(dn, { as: "h2", className: "title hero-heading mb-12 sm:mb-20", y: 40, children: "Projects" }),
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
        /* @__PURE__ */ v.jsx(Ko, { size: 16 })
      ] })
    ] }),
    /* @__PURE__ */ v.jsx("div", { className: "project-stack mx-auto max-w-[1420px]", ref: s, children: f.map((h, m) => /* @__PURE__ */ v.jsx(
      zk,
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
      /* @__PURE__ */ v.jsx(Lt, { size: 16 })
    ] }) }),
    u && /* @__PURE__ */ v.jsx(Ok, { ...u, close: () => d(null) })
  ] });
}
const Lu = ["pink", "blue", "blonde"], ru = [
  "rest",
  "closed",
  "half",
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
  "downright",
  "ese",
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
  ...Lu,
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
function _p(n, r) {
  const s = r + (n - 0.5) * 0.1;
  return s < 0.287 || s < 0.425 && Math.abs(n - 0.5) > 0.184 ? "hair" : s < 0.395 ? "brow" : s < 0.48 && n > 0.338 && n < 0.46 ? "eyeL" : s < 0.48 && n > 0.54 && n < 0.662 ? "eyeR" : Math.abs(n - 0.5) < 0.058 && s < 0.565 ? "nose" : Math.abs(n - 0.5) < 0.105 && s > 0.57 && s < 0.675 ? "mouth" : s > 0.67 ? "chin" : "cheek";
}
const Ip = {
  eyeL: "winkl",
  eyeR: "winkr",
  mouth: "grin"
}, Uk = {
  brow: "angry",
  eyeL: "ouch",
  eyeR: "ouch",
  mouth: "laugh",
  cheek: "puff",
  chin: "laugh"
}, Fp = [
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
function ur(n, r, s, a, u) {
  return [a, 70, s, { hand: [n, r], grip: u }];
}
const zp = {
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
    ["ene", 40, 620, { fly: [0.92, 0.2] }],
    ["wnw", 40, 680, { fly: [0.1, 0.32] }],
    ["ese", 40, 640, { fly: [0.9, 0.66] }],
    ["wsw", 40, 600, { fly: [0.16, 0.62] }],
    ["rest", 40, 520, { fly: [0.5, 0.52] }],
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
}, gc = 1.7, gt = 72, je = gt + 1, Ao = gc / gt, Op = 0.5 - gc / 2, Bo = 2.3 * 2 * Math.PI, Wk = 0.085 / Ao, Du = Wk * Bo, Bp = 2 * 0.14 * Bo, Up = 0.2 * Du;
function Hk(n) {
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
  for (const [K, ue] of [
    [s.VERTEX_SHADER, a],
    [s.FRAGMENT_SHADER, u]
  ]) {
    const le = s.createShader(K);
    s.shaderSource(le, ue), s.compileShader(le), s.attachShader(d, le), s.deleteShader(le);
  }
  if (s.linkProgram(d), !s.getProgramParameter(d, s.LINK_STATUS)) return null;
  s.useProgram(d), s.uniform1f(s.getUniformLocation(d, "overS"), gc), s.uniform1i(s.getUniformLocation(d, "faceA"), 0), s.uniform1i(s.getUniformLocation(d, "faceB"), 1);
  const f = { fade: s.getUniformLocation(d, "fade"), lean: s.getUniformLocation(d, "lean") }, h = s.createBuffer(), m = s.createBuffer(), g = je * je, y = new Float32Array(g), x = new Float32Array(g), S = new Float32Array(g), R = new Float32Array(g), A = new Float32Array(g * 2), j = new Float32Array(g * 3), D = new Float32Array(g), F = new Float32Array(g);
  for (let K = 0, ue = 0; K < je; K++)
    for (let le = 0; le < je; le++)
      A[ue++] = Op + le * Ao, A[ue++] = Op + K * Ao;
  const z = new Uint16Array(gt * gt * 6);
  for (let K = 0, ue = 0; K < gt; K++)
    for (let le = 0; le < gt; le++) {
      const ie = K * je + le, b = ie + 1, se = ie + je, Oe = se + 1;
      z[ue++] = ie, z[ue++] = se, z[ue++] = b, z[ue++] = b, z[ue++] = se, z[ue++] = Oe;
    }
  s.bindBuffer(s.ARRAY_BUFFER, h), s.bufferData(s.ARRAY_BUFFER, A, s.STATIC_DRAW);
  const O = s.getAttribLocation(d, "a");
  s.enableVertexAttribArray(O), s.vertexAttribPointer(O, 2, s.FLOAT, !1, 0, 0);
  const U = s.createBuffer();
  s.bindBuffer(s.ARRAY_BUFFER, U), s.bufferData(s.ARRAY_BUFFER, j, s.DYNAMIC_DRAW);
  const q = s.getAttribLocation(d, "d"), pe = s.getAttribLocation(d, "s");
  s.enableVertexAttribArray(q), s.vertexAttribPointer(q, 2, s.FLOAT, !1, 12, 0), s.enableVertexAttribArray(pe), s.vertexAttribPointer(pe, 1, s.FLOAT, !1, 12, 8), s.bindBuffer(s.ELEMENT_ARRAY_BUFFER, m), s.bufferData(s.ELEMENT_ARRAY_BUFFER, z, s.STATIC_DRAW), s.enable(s.BLEND), s.blendFunc(s.ONE, s.ONE_MINUS_SRC_ALPHA), s.clearColor(0, 0, 0, 0);
  let ee = null, Q = 0;
  function ke(K, ue, le = 0.22) {
    const ie = [];
    for (let b = 0; b < g; b++) {
      const se = A[b * 2] + y[b] - K, Oe = A[b * 2 + 1] + x[b] - ue, Fe = Math.exp(-(se * se + Oe * Oe) / (le * le));
      Fe > 0.02 && ie.push([b, Fe, y[b], x[b]]);
    }
    ee = { u: K, v: ue, list: ie, px: 0, py: 0 };
  }
  const re = Ao * 0.34, xe = new Float32Array(je), ce = new Float32Array(je), Ee = new Float32Array(je);
  function Me(K, ue, le, ie) {
    for (let b = 0; b < je; b++) {
      const se = K + b * ue;
      Ee[b] = ie[se] + le[se];
    }
    xe[0] = Ee[0];
    for (let b = 1; b < je; b++) xe[b] = Math.max(Ee[b], xe[b - 1] + re);
    ce[gt] = Ee[gt];
    for (let b = gt - 1; b >= 0; b--) ce[b] = Math.min(Ee[b], ce[b + 1] - re);
    for (let b = 0; b < je; b++) {
      const se = K + b * ue;
      le[se] = (xe[b] + ce[b]) / 2 - ie[se];
    }
  }
  const _e = new Float32Array(g), Ce = new Float32Array(g);
  for (let K = 0; K < g; K++)
    _e[K] = A[K * 2], Ce[K] = A[K * 2 + 1];
  function Le() {
    for (let K = 0; K < 2; K++) {
      for (let ue = 0; ue < je; ue++) Me(ue * je, 1, D, _e);
      for (let ue = 0; ue < je; ue++) Me(ue, je, F, Ce);
    }
  }
  const N = 1 / 240;
  let G = 0;
  function H(K) {
    const ue = Du * Du, le = Bo * Bo;
    for (let ie = 1; ie < gt; ie++)
      for (let b = 1; b < gt; b++) {
        const se = ie * je + b, Oe = se - 1, Fe = se + 1, et = se - je, en = se + je, hn = y[Oe] + y[Fe] + y[et] + y[en] - 4 * y[se], tn = x[Oe] + x[Fe] + x[et] + x[en] - 4 * x[se], Yn = S[Oe] + S[Fe] + S[et] + S[en] - 4 * S[se], En = R[Oe] + R[Fe] + R[et] + R[en] - 4 * R[se];
        S[se] += (ue * hn - le * y[se] - Bp * S[se] + Up * Yn) * K, R[se] += (ue * tn - le * x[se] - Bp * R[se] + Up * En) * K;
      }
    if (ee)
      for (const [ie, b, se, Oe] of ee.list) {
        const Fe = 3e3 * b, et = 90 * b;
        S[ie] += ((se + ee.px * b - y[ie]) * Fe - S[ie] * et) * K, R[ie] += ((Oe + ee.py * b - x[ie]) * Fe - R[ie] * et) * K;
      }
    for (let ie = 0; ie < g; ie++)
      y[ie] += S[ie] * K, x[ie] += R[ie] * K;
  }
  function T(K, ue, le, ie, b = 0.09) {
    Q = 3;
    for (let se = 0; se < g; se++) {
      const Oe = A[se * 2] - K, Fe = A[se * 2 + 1] - ue, et = Math.exp(-(Oe * Oe + Fe * Fe) / (b * b));
      S[se] += le * et, R[se] += ie * et;
    }
  }
  const L = [s.createTexture(), s.createTexture()], fe = [];
  s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0);
  function me(K, ue) {
    s.activeTexture(s.TEXTURE0 + K), s.bindTexture(s.TEXTURE_2D, L[K]), fe[K] !== ue && (fe[K] = ue, s.texImage2D(s.TEXTURE_2D, 0, s.RGBA, s.RGBA, s.UNSIGNED_BYTE, ue), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_WRAP_S, s.CLAMP_TO_EDGE), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_WRAP_T, s.CLAMP_TO_EDGE), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MIN_FILTER, s.LINEAR), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MAG_FILTER, s.LINEAR));
  }
  const ye = new ResizeObserver(() => {
    const K = Math.min(2048, Math.round(n.clientWidth * Math.min(2, devicePixelRatio)));
    (n.width !== K || n.height !== K) && (n.width = n.height = K, s.viewport(0, 0, K, K));
  });
  ye.observe(n);
  function ge(K, ue) {
    if (!ee) return 0;
    const le = K - ee.u, ie = ue - ee.v, b = Math.hypot(le, ie), se = 0.24, Oe = b ? se * (1 - Math.exp(-b / se)) / b : 0;
    return ee.px = le * Oe, ee.py = ie * Oe, b;
  }
  function we(K) {
    G += K;
    let ue = 0;
    for (; G >= N && ue < 9; )
      H(N), G -= N, ue++;
    ue === 9 && (G = 0);
    for (let le = 0; le < je; le++)
      for (let ie = 0; ie < je; ie++) {
        const b = le * je + ie, se = ie === 0 || le === 0 || ie === gt || le === gt;
        D[b] = se ? y[b] : (y[b] * 4 + y[b - 1] + y[b + 1] + y[b - je] + y[b + je]) / 8, F[b] = se ? x[b] : (x[b] * 4 + x[b - 1] + x[b + 1] + x[b - je] + x[b + je]) / 8;
      }
    Le();
    for (let le = 0, ie = 0; le < g; le++) {
      j[ie++] = D[le], j[ie++] = F[le];
      const b = le % je, se = le / je | 0;
      let Oe = 1;
      b > 0 && b < gt && se > 0 && se < gt && (Oe = Math.max(0.86, Math.min(1.16, 1 - (D[le + 1] - D[le - 1] + (F[le + je] - F[le - je])) * 1.8))), j[ie++] = Oe;
    }
    s.bindBuffer(s.ARRAY_BUFFER, U), s.bufferSubData(s.ARRAY_BUFFER, 0, j);
  }
  we(0);
  function Se(K, ue, le, ie, b, se) {
    ee && (Q = 3), Q > 0 && (Q -= K, we(K)), s.clear(s.COLOR_BUFFER_BIT), me(0, ue), me(1, le), s.uniform1f(f.fade, ie), s.uniform2f(f.lean, b, se), s.drawElements(s.TRIANGLES, z.length, s.UNSIGNED_SHORT, 0);
  }
  function De() {
    ye.disconnect(), L.forEach((K) => s.deleteTexture(K)), [h, m, U].forEach((K) => s.deleteBuffer(K)), s.deleteProgram(d);
  }
  return {
    draw: Se,
    takeHold: ke,
    pull: ge,
    poke: T,
    dispose: De,
    release: () => {
      ee = null;
    }
  };
}
const Wp = () => 3e4 + Math.random() * 15e3, Hp = () => 2200 + Math.random() * 3400, iu = (n) => "./artwork/face/" + n + ".webp";
function bk(n, r) {
  const s = n.querySelector("canvas"), a = n.querySelector("img"), u = n.querySelector("#faceHand"), d = n.querySelector("#faceFly"), f = new AbortController(), { signal: h } = f, m = { passive: !0, signal: h }, g = matchMedia("(any-hover: hover)"), y = /* @__PURE__ */ new Map();
  let x = r ? null : Hk(s);
  s.hidden = !x;
  let S = !0, R = 0, A = performance.now(), j = A + Wp(), D = 0, F = A + Hp(), z = 0.5, O = 0.44, U = null, q, pe = 0, ee = 0, Q = 0, ke = -1, re = "rest", xe = 0, ce = null, Ee = [], Me = 0, _e = 0, Ce = 0, Le = 0, N = "rest", G = "rest", H = 0, T = 1, L = null, fe = 0, me = 0, ye = !1, ge = [0, 0], we = !1;
  const Se = document.createElement("canvas");
  Se.width = Se.height = 128;
  const De = Se.getContext("2d", { willReadFrequently: !0 });
  let K;
  function ue($, de) {
    return $ >= 0 && $ < 1 && de >= 0 && de < 1 && K && K[(Math.floor(de * 128) * 128 + Math.floor($ * 128)) * 4 + 3] > 40;
  }
  function le($) {
    const de = n.getBoundingClientRect();
    return [($.clientX - de.left) / de.width - Me, ($.clientY - de.top) / de.height - _e];
  }
  function ie() {
    we && x?.release(), L = null, we = ye = !1, d.style.opacity = u.style.opacity = "0", u.classList.remove("shut");
  }
  function b($) {
    if (!L) return;
    const de = L[fe]?.[3], Ne = L[++fe];
    if (!Ne) {
      ie();
      return;
    }
    me = $;
    const Re = Ne[3];
    if (Re?.jolt && x?.poke(...Re.jolt), Re?.hand || Re?.fly) {
      ge = de?.hand ?? de?.fly ?? (Re.hand ? [1.3, 0.86] : [1.35, 0.02]);
      const tt = Re.hand ? u : d;
      tt.style.opacity = "1", Re.grip && !we && x?.takeHold(...ge), !Re.grip && we && x?.release(), we = !!Re.grip, u.classList.toggle("shut", we);
    }
  }
  function se($, de, Ne) {
    ie(), L = $, ye = Ne, fe = -1, b(de);
  }
  function Oe($, de) {
    const Ne = de[3], Re = Ne?.hand ?? Ne?.fly;
    if (!Re) return;
    const tt = Math.min(1, ($ - me) / (de[2] * 0.85)), Dt = tt * tt * (3 - 2 * tt), Ut = ge[0] + (Re[0] - ge[0]) * Dt + (Ne?.fly ? Math.sin($ * 0.02) * 9e-3 : 0), nn = ge[1] + (Re[1] - ge[1]) * Dt + (Ne?.fly ? Math.cos($ * 0.027) * 9e-3 : 0), yr = Ne?.hand ? u : d;
    yr.style.left = Ut * 100 + "%", yr.style.top = nn * 100 + "%", we && x?.pull(Ut, nn);
  }
  function Fe() {
    const $ = performance.now();
    return ye && ie(), j = $ + Wp(), $;
  }
  function et($, de) {
    re = $, xe = performance.now() + de;
  }
  function en($) {
    if (!$.isPrimary) return;
    const de = Fe();
    if (!S) return;
    [z, O] = le($);
    const Ne = U ? $.clientX - U[0] : 0, Re = U ? $.clientY - U[1] : 0;
    U = [$.clientX, $.clientY];
    const tt = ue(z, O) ? _p(z, O) : void 0;
    q !== tt && (q = tt, pe = de), n.style.cursor = ce ? "grabbing" : q ? "grab" : "", ce ? (ce.length = Math.hypot(z - ce.u, O - ce.v), x?.pull(z, O)) : ee += Math.min(250, Math.hypot(Ne, Re)) * 4e-3;
  }
  function hn($) {
    if (!$.isPrimary || $.button !== 0) return;
    const de = Fe();
    [z, O] = le($), ue(z, O) && (ie(), ce = { id: $.pointerId, start: de, u: z, v: O, length: 0 }, x?.takeHold(z, O), n.setPointerCapture($.pointerId), n.style.cursor = "grabbing", xe = 0, $.preventDefault());
  }
  function tn($) {
    if (!ce || $.pointerId !== ce.id) return;
    const { start: de, u: Ne, v: Re, length: tt } = ce;
    if (ce = null, x?.release(), n.style.cursor = q ? "grab" : "", $.pointerType === "touch" && (q = void 0), $.type !== "pointerup") return;
    const Dt = Fe();
    if (tt < 0.03) {
      if (Dt - de > 380) return;
      const nn = _p(Ne, Re);
      nn === "hair" ? ke = ke === Lu.length - 1 ? -1 : ke + 1 : nn === "nose" ? se(zp.sneeze, Dt, !1) : et(Uk[nn], 1100), x?.poke(Ne, Re, 0, 0.5, 0.06);
      return;
    }
    Ee = Ee.filter((nn) => Dt - nn < 14e3), Ee.push(Dt);
    const Ut = Ee.length;
    et(
      Ut >= 8 ? "cry" : Ut >= 5 ? "angry" : tt > 0.32 ? "dizzy" : tt > 0.1 ? "scrunch" : "deadpan",
      Ut >= 5 ? 2600 : 700 + Math.min(tt, 0.24) * 2800
    );
  }
  window.addEventListener("pointermove", en, m), window.addEventListener("pointerdown", Fe, m), window.addEventListener("keydown", Fe, { signal: h }), window.addEventListener(
    "pointerleave",
    () => {
      q = void 0, U = null;
    },
    { signal: h }
  ), window.addEventListener(
    "scroll",
    () => {
      Fe(), q = void 0;
    },
    m
  ), n.addEventListener("pointerdown", hn, { signal: h });
  for (const $ of ["pointerup", "pointercancel", "lostpointercapture"])
    n.addEventListener($, tn, { signal: h });
  document.querySelectorAll(".contact-btn").forEach(($) => {
    const de = () => {
      Fe(), et("hearts", 1 / 0);
    }, Ne = () => et("grin", 700);
    $.addEventListener("pointerenter", de, { signal: h }), $.addEventListener("pointerleave", Ne, { signal: h }), $.addEventListener("focus", de, { signal: h }), $.addEventListener("blur", Ne, { signal: h });
  }), s.addEventListener(
    "webglcontextlost",
    () => {
      x?.dispose(), x = null, s.hidden = !0, a.style.visibility = "visible", a.src = iu(N);
    },
    { signal: h }
  );
  function Yn($) {
    if (L) return L[fe][0];
    if (ce) return ce.length > 0.24 ? "scared" : ce.length > 0.1 ? "ouch" : "shock";
    if ($ < xe) return re;
    if (Q > 0.55) return Q > 0.92 ? "sick" : "wind";
    if (g.matches && q && $ - pe > 80 && Ip[q]) return Ip[q];
    if (ke >= 0) return Lu[ke];
    if (!r && $ >= F) {
      const de = $ - F;
      if (de < 186) return de >= 62 && de < 124 ? "closed" : "half";
      F = $ + Hp();
    }
    return "rest";
  }
  function En($) {
    if (h.aborted || !S) return;
    R = requestAnimationFrame(En);
    const de = Math.min(0.04, Math.max(0, ($ - A) / 1e3));
    A = $, ee *= Math.exp(-de * 6), Q += ((ee > 1.5 ? 1 : 0) - Q) * (1 - Math.exp(-de * (ee > 1.5 ? 1.2 : 0.9))), L && $ - me >= L[fe][2] && b($), $ > j && !L && !r && !ce && !document.querySelector("dialog[open]") && (Fe(), se(zp[Fp[D++ % Fp.length]], $, !0));
    const Ne = L?.[fe];
    Ne && Oe($, Ne);
    const Re = Yn($);
    if (Re !== N && y.has(Re) && (G = $ - H > T * 0.5 ? N : G, N = Re, H = $, T = Ne?.[1] ?? (Re === "half" || Re === "closed" ? 20 : 60)), n.dataset.face !== N && (n.dataset.face = N, x || (a.src = iu(N))), !x) return;
    const tt = Ne?.[3]?.lean, Dt = (ce ? Math.tanh((z - ce.u) * 4) * 0.04 : 0) + (tt?.[0] ?? 0) + Math.sin($ * 9e-4) * 15e-4, Ut = (ce ? Math.tanh((O - ce.v) * 4) * 0.04 : 0) + (tt?.[1] ?? 0) + Math.sin($ * 13e-4) * 22e-4;
    Ce += ((Dt - Me) * 70 - Ce * 8) * de, Le += ((Ut - _e) * 70 - Le * 8) * de, Me += Ce * de, _e += Le * de, x.draw(
      de,
      y.get(G),
      y.get(N),
      Math.min(1, ($ - H) / T),
      Me,
      _e
    ), a.style.visibility = "hidden";
  }
  let ti = !1;
  const ni = new IntersectionObserver(([$]) => {
    S = $.isIntersecting, cancelAnimationFrame(R), S && ti && (R = requestAnimationFrame(En)), S || (L && ie(), U = null, q = void 0, Q = ee = 0);
  });
  ni.observe(n);
  async function ri($) {
    const de = new Image();
    de.src = iu($);
    try {
      await de.decode(), h.aborted || y.set($, de);
    } catch {
    }
  }
  async function ii() {
    if (await Promise.all(ru.slice(0, 3).map(ri)), h.aborted) return;
    const $ = y.get("rest") ?? y.get("closed");
    if (!$) return;
    y.has("rest") || (G = N = "closed"), De.drawImage($, 0, 0, 128, 128), K = De.getImageData(0, 0, 128, 128).data, ti = !0, S && (R = requestAnimationFrame(En));
    let de = 3;
    await Promise.all(
      Array.from({ length: 5 }, async () => {
        for (; !h.aborted && de < ru.length; ) await ri(ru[de++]);
      })
    );
  }
  return ii(), () => {
    f.abort(), cancelAnimationFrame(R), ni.disconnect(), ie(), x?.dispose(), a.style.visibility = "visible", delete n.dataset.face;
  };
}
function $k() {
  const n = W.useRef(null), r = ei();
  return W.useEffect(() => bk(n.current, !!r), [r]), /* @__PURE__ */ v.jsx("div", { className: "hero-portrait-wrap", id: "magnetWrap", ref: n, children: /* @__PURE__ */ v.jsxs(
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
            src: "./artwork/face/rest.webp",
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
const Kk = [
  ["About", "#about"],
  ["Journey", "#experience"],
  ["Projects", "#projects"],
  ["AkshHQ Studio", "akshhq.html"],
  ["Contact", "#contact"]
];
function Gk({ resume: n }) {
  const [r, s] = W.useState(!1), [a, u] = W.useState(""), [d, f] = W.useState(!1), h = W.useRef(null);
  return W.useEffect(() => {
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
    /* @__PURE__ */ v.jsxs(dn, { as: "nav", y: -20, className: "site-nav", children: [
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
          children: r ? /* @__PURE__ */ v.jsx(Ko, {}) : /* @__PURE__ */ v.jsx(gk, {})
        }
      ),
      /* @__PURE__ */ v.jsx("div", { id: "nav-links", className: r ? "nav-items open" : "nav-items", children: Kk.map(([m, g]) => /* @__PURE__ */ v.jsx(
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
        mc,
        {
          className: "ml-auto md:ml-0 flex items-center gap-1",
          resume: () => {
            s(!1), n();
          },
          children: [
            "Resume ",
            /* @__PURE__ */ v.jsx(Lt, { size: 18 })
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
function Yk({ contact: n }) {
  return /* @__PURE__ */ v.jsxs("section", { id: "hero", className: "hero relative isolate flex flex-col overflow-x-clip bg-ink", children: [
    /* @__PURE__ */ v.jsx("div", { className: "overflow-hidden", children: /* @__PURE__ */ v.jsx(dn, { delay: 0.15, y: 40, children: /* @__PURE__ */ v.jsxs("h1", { className: "hero-heading w-full whitespace-nowrap text-center text-[15.7vw] font-black uppercase leading-none tracking-tight md:text-[16vw] lg:text-[17.5vw]", children: [
      "Hi, I'm Aksh",
      /* @__PURE__ */ v.jsx("span", { className: "sr-only", children: " Kumar" })
    ] }) }) }),
    /* @__PURE__ */ v.jsx($k, {}),
    /* @__PURE__ */ v.jsxs("div", { className: "hero-bottom pointer-events-none relative z-20 mt-auto flex items-end justify-between gap-3 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10", children: [
      /* @__PURE__ */ v.jsxs(dn, { delay: 0.35, y: 20, className: "pointer-events-auto hero-intro", children: [
        /* @__PURE__ */ v.jsxs("p", { className: "font-light uppercase leading-snug tracking-wide", children: [
          "Full-stack web developer and founder of",
          " ",
          /* @__PURE__ */ v.jsx("a", { className: "font-medium hover:underline", href: "akshhq.html", children: "AkshHQ" })
        ] }),
        /* @__PURE__ */ v.jsxs("a", { href: "#projects", className: "text-link mt-4", children: [
          "Browse projects ",
          /* @__PURE__ */ v.jsx(Vg, { size: 16 })
        ] })
      ] }),
      /* @__PURE__ */ v.jsxs(dn, { delay: 0.5, y: 20, className: "pointer-events-auto shrink-0 text-right", children: [
        /* @__PURE__ */ v.jsx(Fg, { contact: n }),
        /* @__PURE__ */ v.jsx("div", { className: "profile-icons", children: [
          [hr[3], fk],
          [hr[4], dk],
          [hr[0], pk],
          [hr[2], yk]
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
const Qk = [
  ["moon", 0.1, -80, "top-[4%] left-[4%] w-[210px]"],
  ["sculpture", 0.25, -80, "bottom-[8%] left-[8%] w-[180px]"],
  ["lego", 0.15, 80, "top-[4%] right-[4%] w-[210px]"],
  ["group", 0.3, 80, "bottom-[8%] right-[8%] w-[220px]"]
];
function Xk({ contact: n }) {
  return /* @__PURE__ */ v.jsxs(
    "section",
    {
      id: "about",
      className: "relative flex flex-col items-center justify-center gap-12 px-5 py-28 text-center md:gap-16",
      children: [
        Qk.map(([r, s, a, u]) => /* @__PURE__ */ v.jsx(
          dn,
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
        /* @__PURE__ */ v.jsx(dn, { as: "h2", y: 40, className: "hero-heading title", children: "About me" }),
        /* @__PURE__ */ v.jsxs("div", { className: "relative flex flex-col items-center gap-5", children: [
          /* @__PURE__ */ v.jsx(Sk, { text: nu[0] }),
          /* @__PURE__ */ v.jsx("p", { className: "max-w-[570px] font-light leading-relaxed text-ice/80 md:text-lg", children: nu[1] }),
          /* @__PURE__ */ v.jsx("p", { className: "max-w-[570px] font-light leading-relaxed text-ice/80 md:text-lg", children: nu[2] })
        ] }),
        /* @__PURE__ */ v.jsx(Fg, { contact: n })
      ]
    }
  );
}
function qk() {
  const [n, r] = W.useState(null), [s, a] = W.useState(null), u = () => r("contact"), d = () => r("resume"), f = () => r(null);
  return W.useEffect(() => {
    location.hash && document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []), /* @__PURE__ */ v.jsxs(Rw, { reducedMotion: "user", children: [
    /* @__PURE__ */ v.jsx(Gk, { resume: d }),
    /* @__PURE__ */ v.jsxs("main", { id: "main", className: "overflow-x-clip bg-ink text-ice", children: [
      /* @__PURE__ */ v.jsx(Yk, { contact: u }),
      /* @__PURE__ */ v.jsx(Nk, {}),
      /* @__PURE__ */ v.jsx(Xk, { contact: u }),
      /* @__PURE__ */ v.jsx(Vk, { skill: s, select: a, resume: d }),
      /* @__PURE__ */ v.jsx(Ik, {}),
      /* @__PURE__ */ v.jsx(Bk, { skill: s, clear: () => a(null) }),
      /* @__PURE__ */ v.jsx(Rk, { resume: d })
    ] }),
    /* @__PURE__ */ v.jsx(jk, {}),
    n === "contact" && /* @__PURE__ */ v.jsx(Ak, { close: f, resume: d }),
    n === "resume" && /* @__PURE__ */ v.jsx(Mk, { close: f })
  ] });
}
W0.createRoot(document.getElementById("root")).render(/* @__PURE__ */ v.jsx(qk, {}));
