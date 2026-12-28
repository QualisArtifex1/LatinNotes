import { BackupControls } from "../library-backup.js?v=20261228-backup";
import { matchReading, saveNotes, originalText } from "../reading-notes.js?v=20261228-backup";
import { ReadingLibrary, rememberReading, askPassageTitle } from "../reading-library.js?v=20261228-backup";
import { GatherText } from "../gather-text.js?v=20261117-gather-1";
import { exportAnnotatedPdf } from "../pdf-export.js?v=20261122-qol-1";
import { AuthorIntroduction } from "../before-you-read.js?v=20261228-library";
import { SnapshotPanel } from "../snapshot.js?v=20261228-backup";
import { NotesDrawer } from "../notes-drawer.js";
import { CompactHeader } from "../compact-header.js?v=20261228-participle";
import {
  useEditorHistory,
  EditorActions,
  ReadingText,
} from "../editor-history.js";
import { routeConnections } from "../connection-routing.js?v=20261202-steady-7";
import {
  readAutosave,
  writeAutosave,
  clearAutosave,
  passageTitle,
  RestoreBanner,
  SaveStatus,
  ColorKey,
  QuickGloss,
  PrintColorKey,
  SlotPreview,
  FloatingPalette,
  legendFor,
  readToolsHidden,
  writeToolsHidden,
  showShortcuts,
  installGlobalEnhancements,
  flashMessage,
  HOME_URL,
} from "../enhancements.js?v=20261228-library";
installGlobalEnhancements();
// The query flag controls visibility only. Google restricts this OAuth
// project to its explicit tester list. Ordinary visits load no Drive client.
const drivePilot = new URLSearchParams(location.search).get("drive") === "test"
  ? await import("../drive-pilot.js?v=20261228-backup").catch(() => null)
  : null;
import {
  ScansionBar,
  ScanMarksLayer,
  addScanMark,
  removeScanMark,
  moveScanMark,
  clearScanMarks,
  countScanMarks,
  wordAtPoint,
  ConnectBanner,
  WordListDialog,
  WorksheetDialog,
  checkCases,
  CaseCheckBar,
} from "../study-tools.js?v=20261202-steady-7";
const ARROWS = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" };
(function () {
  const _ = document.createElement("link").relList;
  if (_ && _.supports && _.supports("modulepreload")) return;
  for (const L of document.querySelectorAll('link[rel="modulepreload"]')) f(L);
  new MutationObserver((L) => {
    for (const G of L)
      if (G.type === "childList")
        for (const ae of G.addedNodes)
          ae.tagName === "LINK" && ae.rel === "modulepreload" && f(ae);
  }).observe(document, { childList: !0, subtree: !0 });
  function H(L) {
    const G = {};
    return (
      L.integrity && (G.integrity = L.integrity),
      L.referrerPolicy && (G.referrerPolicy = L.referrerPolicy),
      L.crossOrigin === "use-credentials"
        ? (G.credentials = "include")
        : L.crossOrigin === "anonymous"
          ? (G.credentials = "omit")
          : (G.credentials = "same-origin"),
      G
    );
  }
  function f(L) {
    if (L.ep) return;
    L.ep = !0;
    const G = H(L);
    fetch(L.href, G);
  }
})();
function Kf(T) {
  return T && T.__esModule && Object.prototype.hasOwnProperty.call(T, "default")
    ? T.default
    : T;
}
var xc = { exports: {} },
  Bu = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var jf;
function op() {
  if (jf) return Bu;
  jf = 1;
  var T = Symbol.for("react.transitional.element"),
    _ = Symbol.for("react.fragment");
  function H(f, L, G) {
    var ae = null;
    if (
      (G !== void 0 && (ae = "" + G),
      L.key !== void 0 && (ae = "" + L.key),
      "key" in L)
    ) {
      G = {};
      for (var le in L) le !== "key" && (G[le] = L[le]);
    } else G = L;
    return (
      (L = G.ref),
      { $$typeof: T, type: f, key: ae, ref: L !== void 0 ? L : null, props: G }
    );
  }
  return (Bu.Fragment = _), (Bu.jsx = H), (Bu.jsxs = H), Bu;
}
var Cf;
function mp() {
  return Cf || ((Cf = 1), (xc.exports = op())), xc.exports;
}
var r = mp(),
  qc = { exports: {} },
  P = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var _f;
function fp() {
  if (_f) return P;
  _f = 1;
  var T = Symbol.for("react.transitional.element"),
    _ = Symbol.for("react.portal"),
    H = Symbol.for("react.fragment"),
    f = Symbol.for("react.strict_mode"),
    L = Symbol.for("react.profiler"),
    G = Symbol.for("react.consumer"),
    ae = Symbol.for("react.context"),
    le = Symbol.for("react.forward_ref"),
    O = Symbol.for("react.suspense"),
    b = Symbol.for("react.memo"),
    $ = Symbol.for("react.lazy"),
    R = Symbol.for("react.activity"),
    M = Symbol.iterator;
  function F(m) {
    return m === null || typeof m != "object"
      ? null
      : ((m = (M && m[M]) || m["@@iterator"]),
        typeof m == "function" ? m : null);
  }
  var J = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    oe = Object.assign,
    Ue = {};
  function xe(m, S, D) {
    (this.props = m),
      (this.context = S),
      (this.refs = Ue),
      (this.updater = D || J);
  }
  (xe.prototype.isReactComponent = {}),
    (xe.prototype.setState = function (m, S) {
      if (typeof m != "object" && typeof m != "function" && m != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, m, S, "setState");
    }),
    (xe.prototype.forceUpdate = function (m) {
      this.updater.enqueueForceUpdate(this, m, "forceUpdate");
    });
  function Le() {}
  Le.prototype = xe.prototype;
  function he(m, S, D) {
    (this.props = m),
      (this.context = S),
      (this.refs = Ue),
      (this.updater = D || J);
  }
  var Y = (he.prototype = new Le());
  (Y.constructor = he), oe(Y, xe.prototype), (Y.isPureReactComponent = !0);
  var ee = Array.isArray;
  function j() {}
  var E = { H: null, A: null, T: null, S: null },
    K = Object.prototype.hasOwnProperty;
  function be(m, S, D) {
    var C = D.ref;
    return {
      $$typeof: T,
      type: m,
      key: S,
      ref: C !== void 0 ? C : null,
      props: D,
    };
  }
  function Ne(m, S) {
    return be(m.type, S, m.props);
  }
  function _e(m) {
    return typeof m == "object" && m !== null && m.$$typeof === T;
  }
  function Be(m) {
    var S = { "=": "=0", ":": "=2" };
    return (
      "$" +
      m.replace(/[=:]/g, function (D) {
        return S[D];
      })
    );
  }
  var ft = /\/+/g;
  function $e(m, S) {
    return typeof m == "object" && m !== null && m.key != null
      ? Be("" + m.key)
      : S.toString(36);
  }
  function Me(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (
          (typeof m.status == "string"
            ? m.then(j, j)
            : ((m.status = "pending"),
              m.then(
                function (S) {
                  m.status === "pending" &&
                    ((m.status = "fulfilled"), (m.value = S));
                },
                function (S) {
                  m.status === "pending" &&
                    ((m.status = "rejected"), (m.reason = S));
                },
              )),
          m.status)
        ) {
          case "fulfilled":
            return m.value;
          case "rejected":
            throw m.reason;
        }
    }
    throw m;
  }
  function y(m, S, D, C, I) {
    var ue = typeof m;
    (ue === "undefined" || ue === "boolean") && (m = null);
    var de = !1;
    if (m === null) de = !0;
    else
      switch (ue) {
        case "bigint":
        case "string":
        case "number":
          de = !0;
          break;
        case "object":
          switch (m.$$typeof) {
            case T:
            case _:
              de = !0;
              break;
            case $:
              return (de = m._init), y(de(m._payload), S, D, C, I);
          }
      }
    if (de)
      return (
        (I = I(m)),
        (de = C === "" ? "." + $e(m, 0) : C),
        ee(I)
          ? ((D = ""),
            de != null && (D = de.replace(ft, "$&/") + "/"),
            y(I, S, D, "", function (la) {
              return la;
            }))
          : I != null &&
            (_e(I) &&
              (I = Ne(
                I,
                D +
                  (I.key == null || (m && m.key === I.key)
                    ? ""
                    : ("" + I.key).replace(ft, "$&/") + "/") +
                  de,
              )),
            S.push(I)),
        1
      );
    de = 0;
    var we = C === "" ? "." : C + ":";
    if (ee(m))
      for (var je = 0; je < m.length; je++)
        (C = m[je]), (ue = we + $e(C, je)), (de += y(C, S, D, ue, I));
    else if (((je = F(m)), typeof je == "function"))
      for (m = je.call(m), je = 0; !(C = m.next()).done; )
        (C = C.value), (ue = we + $e(C, je++)), (de += y(C, S, D, ue, I));
    else if (ue === "object") {
      if (typeof m.then == "function") return y(Me(m), S, D, C, I);
      throw (
        ((S = String(m)),
        Error(
          "Objects are not valid as a React child (found: " +
            (S === "[object Object]"
              ? "object with keys {" + Object.keys(m).join(", ") + "}"
              : S) +
            "). If you meant to render a collection of children, use an array instead.",
        ))
      );
    }
    return de;
  }
  function N(m, S, D) {
    if (m == null) return m;
    var C = [],
      I = 0;
    return (
      y(m, C, "", "", function (ue) {
        return S.call(D, ue, I++);
      }),
      C
    );
  }
  function V(m) {
    if (m._status === -1) {
      var S = m._result;
      (S = S()),
        S.then(
          function (D) {
            (m._status === 0 || m._status === -1) &&
              ((m._status = 1), (m._result = D));
          },
          function (D) {
            (m._status === 0 || m._status === -1) &&
              ((m._status = 2), (m._result = D));
          },
        ),
        m._status === -1 && ((m._status = 0), (m._result = S));
    }
    if (m._status === 1) return m._result.default;
    throw m._result;
  }
  var fe =
      typeof reportError == "function"
        ? reportError
        : function (m) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var S = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof m == "object" &&
                  m !== null &&
                  typeof m.message == "string"
                    ? String(m.message)
                    : String(m),
                error: m,
              });
              if (!window.dispatchEvent(S)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", m);
              return;
            }
            console.error(m);
          },
    ye = {
      map: N,
      forEach: function (m, S, D) {
        N(
          m,
          function () {
            S.apply(this, arguments);
          },
          D,
        );
      },
      count: function (m) {
        var S = 0;
        return (
          N(m, function () {
            S++;
          }),
          S
        );
      },
      toArray: function (m) {
        return (
          N(m, function (S) {
            return S;
          }) || []
        );
      },
      only: function (m) {
        if (!_e(m))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return m;
      },
    };
  return (
    (P.Activity = R),
    (P.Children = ye),
    (P.Component = xe),
    (P.Fragment = H),
    (P.Profiler = L),
    (P.PureComponent = he),
    (P.StrictMode = f),
    (P.Suspense = O),
    (P.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = E),
    (P.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (m) {
        return E.H.useMemoCache(m);
      },
    }),
    (P.cache = function (m) {
      return function () {
        return m.apply(null, arguments);
      };
    }),
    (P.cacheSignal = function () {
      return null;
    }),
    (P.cloneElement = function (m, S, D) {
      if (m == null)
        throw Error(
          "The argument must be a React element, but you passed " + m + ".",
        );
      var C = oe({}, m.props),
        I = m.key;
      if (S != null)
        for (ue in (S.key !== void 0 && (I = "" + S.key), S))
          !K.call(S, ue) ||
            ue === "key" ||
            ue === "__self" ||
            ue === "__source" ||
            (ue === "ref" && S.ref === void 0) ||
            (C[ue] = S[ue]);
      var ue = arguments.length - 2;
      if (ue === 1) C.children = D;
      else if (1 < ue) {
        for (var de = Array(ue), we = 0; we < ue; we++)
          de[we] = arguments[we + 2];
        C.children = de;
      }
      return be(m.type, I, C);
    }),
    (P.createContext = function (m) {
      return (
        (m = {
          $$typeof: ae,
          _currentValue: m,
          _currentValue2: m,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (m.Provider = m),
        (m.Consumer = { $$typeof: G, _context: m }),
        m
      );
    }),
    (P.createElement = function (m, S, D) {
      var C,
        I = {},
        ue = null;
      if (S != null)
        for (C in (S.key !== void 0 && (ue = "" + S.key), S))
          K.call(S, C) &&
            C !== "key" &&
            C !== "__self" &&
            C !== "__source" &&
            (I[C] = S[C]);
      var de = arguments.length - 2;
      if (de === 1) I.children = D;
      else if (1 < de) {
        for (var we = Array(de), je = 0; je < de; je++)
          we[je] = arguments[je + 2];
        I.children = we;
      }
      if (m && m.defaultProps)
        for (C in ((de = m.defaultProps), de))
          I[C] === void 0 && (I[C] = de[C]);
      return be(m, ue, I);
    }),
    (P.createRef = function () {
      return { current: null };
    }),
    (P.forwardRef = function (m) {
      return { $$typeof: le, render: m };
    }),
    (P.isValidElement = _e),
    (P.lazy = function (m) {
      return { $$typeof: $, _payload: { _status: -1, _result: m }, _init: V };
    }),
    (P.memo = function (m, S) {
      return { $$typeof: b, type: m, compare: S === void 0 ? null : S };
    }),
    (P.startTransition = function (m) {
      var S = E.T,
        D = {};
      E.T = D;
      try {
        var C = m(),
          I = E.S;
        I !== null && I(D, C),
          typeof C == "object" &&
            C !== null &&
            typeof C.then == "function" &&
            C.then(j, fe);
      } catch (ue) {
        fe(ue);
      } finally {
        S !== null && D.types !== null && (S.types = D.types), (E.T = S);
      }
    }),
    (P.unstable_useCacheRefresh = function () {
      return E.H.useCacheRefresh();
    }),
    (P.use = function (m) {
      return E.H.use(m);
    }),
    (P.useActionState = function (m, S, D) {
      return E.H.useActionState(m, S, D);
    }),
    (P.useCallback = function (m, S) {
      return E.H.useCallback(m, S);
    }),
    (P.useContext = function (m) {
      return E.H.useContext(m);
    }),
    (P.useDebugValue = function () {}),
    (P.useDeferredValue = function (m, S) {
      return E.H.useDeferredValue(m, S);
    }),
    (P.useEffect = function (m, S) {
      return E.H.useEffect(m, S);
    }),
    (P.useEffectEvent = function (m) {
      return E.H.useEffectEvent(m);
    }),
    (P.useId = function () {
      return E.H.useId();
    }),
    (P.useImperativeHandle = function (m, S, D) {
      return E.H.useImperativeHandle(m, S, D);
    }),
    (P.useInsertionEffect = function (m, S) {
      return E.H.useInsertionEffect(m, S);
    }),
    (P.useLayoutEffect = function (m, S) {
      return E.H.useLayoutEffect(m, S);
    }),
    (P.useMemo = function (m, S) {
      return E.H.useMemo(m, S);
    }),
    (P.useOptimistic = function (m, S) {
      return E.H.useOptimistic(m, S);
    }),
    (P.useReducer = function (m, S, D) {
      return E.H.useReducer(m, S, D);
    }),
    (P.useRef = function (m) {
      return E.H.useRef(m);
    }),
    (P.useState = function (m) {
      return E.H.useState(m);
    }),
    (P.useSyncExternalStore = function (m, S, D) {
      return E.H.useSyncExternalStore(m, S, D);
    }),
    (P.useTransition = function () {
      return E.H.useTransition();
    }),
    (P.version = "19.2.6"),
    P
  );
}
var Uf;
function Cc() {
  return Uf || ((Uf = 1), (qc.exports = fp())), qc.exports;
}
var W = Cc();
const Mc = Kf(W);
var Sc = { exports: {} },
  Gu = {},
  Ac = { exports: {} },
  Tc = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Rf;
function dp() {
  return (
    Rf ||
      ((Rf = 1),
      (function (T) {
        function _(y, N) {
          var V = y.length;
          y.push(N);
          e: for (; 0 < V; ) {
            var fe = (V - 1) >>> 1,
              ye = y[fe];
            if (0 < L(ye, N)) (y[fe] = N), (y[V] = ye), (V = fe);
            else break e;
          }
        }
        function H(y) {
          return y.length === 0 ? null : y[0];
        }
        function f(y) {
          if (y.length === 0) return null;
          var N = y[0],
            V = y.pop();
          if (V !== N) {
            y[0] = V;
            e: for (var fe = 0, ye = y.length, m = ye >>> 1; fe < m; ) {
              var S = 2 * (fe + 1) - 1,
                D = y[S],
                C = S + 1,
                I = y[C];
              if (0 > L(D, V))
                C < ye && 0 > L(I, D)
                  ? ((y[fe] = I), (y[C] = V), (fe = C))
                  : ((y[fe] = D), (y[S] = V), (fe = S));
              else if (C < ye && 0 > L(I, V)) (y[fe] = I), (y[C] = V), (fe = C);
              else break e;
            }
          }
          return N;
        }
        function L(y, N) {
          var V = y.sortIndex - N.sortIndex;
          return V !== 0 ? V : y.id - N.id;
        }
        if (
          ((T.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var G = performance;
          T.unstable_now = function () {
            return G.now();
          };
        } else {
          var ae = Date,
            le = ae.now();
          T.unstable_now = function () {
            return ae.now() - le;
          };
        }
        var O = [],
          b = [],
          $ = 1,
          R = null,
          M = 3,
          F = !1,
          J = !1,
          oe = !1,
          Ue = !1,
          xe = typeof setTimeout == "function" ? setTimeout : null,
          Le = typeof clearTimeout == "function" ? clearTimeout : null,
          he = typeof setImmediate < "u" ? setImmediate : null;
        function Y(y) {
          for (var N = H(b); N !== null; ) {
            if (N.callback === null) f(b);
            else if (N.startTime <= y)
              f(b), (N.sortIndex = N.expirationTime), _(O, N);
            else break;
            N = H(b);
          }
        }
        function ee(y) {
          if (((oe = !1), Y(y), !J))
            if (H(O) !== null) (J = !0), j || ((j = !0), Be());
            else {
              var N = H(b);
              N !== null && Me(ee, N.startTime - y);
            }
        }
        var j = !1,
          E = -1,
          K = 5,
          be = -1;
        function Ne() {
          return Ue ? !0 : !(T.unstable_now() - be < K);
        }
        function _e() {
          if (((Ue = !1), j)) {
            var y = T.unstable_now();
            be = y;
            var N = !0;
            try {
              e: {
                (J = !1), oe && ((oe = !1), Le(E), (E = -1)), (F = !0);
                var V = M;
                try {
                  t: {
                    for (
                      Y(y), R = H(O);
                      R !== null && !(R.expirationTime > y && Ne());

                    ) {
                      var fe = R.callback;
                      if (typeof fe == "function") {
                        (R.callback = null), (M = R.priorityLevel);
                        var ye = fe(R.expirationTime <= y);
                        if (((y = T.unstable_now()), typeof ye == "function")) {
                          (R.callback = ye), Y(y), (N = !0);
                          break t;
                        }
                        R === H(O) && f(O), Y(y);
                      } else f(O);
                      R = H(O);
                    }
                    if (R !== null) N = !0;
                    else {
                      var m = H(b);
                      m !== null && Me(ee, m.startTime - y), (N = !1);
                    }
                  }
                  break e;
                } finally {
                  (R = null), (M = V), (F = !1);
                }
                N = void 0;
              }
            } finally {
              N ? Be() : (j = !1);
            }
          }
        }
        var Be;
        if (typeof he == "function")
          Be = function () {
            he(_e);
          };
        else if (typeof MessageChannel < "u") {
          var ft = new MessageChannel(),
            $e = ft.port2;
          (ft.port1.onmessage = _e),
            (Be = function () {
              $e.postMessage(null);
            });
        } else
          Be = function () {
            xe(_e, 0);
          };
        function Me(y, N) {
          E = xe(function () {
            y(T.unstable_now());
          }, N);
        }
        (T.unstable_IdlePriority = 5),
          (T.unstable_ImmediatePriority = 1),
          (T.unstable_LowPriority = 4),
          (T.unstable_NormalPriority = 3),
          (T.unstable_Profiling = null),
          (T.unstable_UserBlockingPriority = 2),
          (T.unstable_cancelCallback = function (y) {
            y.callback = null;
          }),
          (T.unstable_forceFrameRate = function (y) {
            0 > y || 125 < y
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (K = 0 < y ? Math.floor(1e3 / y) : 5);
          }),
          (T.unstable_getCurrentPriorityLevel = function () {
            return M;
          }),
          (T.unstable_next = function (y) {
            switch (M) {
              case 1:
              case 2:
              case 3:
                var N = 3;
                break;
              default:
                N = M;
            }
            var V = M;
            M = N;
            try {
              return y();
            } finally {
              M = V;
            }
          }),
          (T.unstable_requestPaint = function () {
            Ue = !0;
          }),
          (T.unstable_runWithPriority = function (y, N) {
            switch (y) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                y = 3;
            }
            var V = M;
            M = y;
            try {
              return N();
            } finally {
              M = V;
            }
          }),
          (T.unstable_scheduleCallback = function (y, N, V) {
            var fe = T.unstable_now();
            switch (
              (typeof V == "object" && V !== null
                ? ((V = V.delay),
                  (V = typeof V == "number" && 0 < V ? fe + V : fe))
                : (V = fe),
              y)
            ) {
              case 1:
                var ye = -1;
                break;
              case 2:
                ye = 250;
                break;
              case 5:
                ye = 1073741823;
                break;
              case 4:
                ye = 1e4;
                break;
              default:
                ye = 5e3;
            }
            return (
              (ye = V + ye),
              (y = {
                id: $++,
                callback: N,
                priorityLevel: y,
                startTime: V,
                expirationTime: ye,
                sortIndex: -1,
              }),
              V > fe
                ? ((y.sortIndex = V),
                  _(b, y),
                  H(O) === null &&
                    y === H(b) &&
                    (oe ? (Le(E), (E = -1)) : (oe = !0), Me(ee, V - fe)))
                : ((y.sortIndex = ye),
                  _(O, y),
                  J || F || ((J = !0), j || ((j = !0), Be()))),
              y
            );
          }),
          (T.unstable_shouldYield = Ne),
          (T.unstable_wrapCallback = function (y) {
            var N = M;
            return function () {
              var V = M;
              M = N;
              try {
                return y.apply(this, arguments);
              } finally {
                M = V;
              }
            };
          });
      })(Tc)),
    Tc
  );
}
var Hf;
function pp() {
  return Hf || ((Hf = 1), (Ac.exports = dp())), Ac.exports;
}
var Ec = { exports: {} },
  at = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Lf;
function vp() {
  if (Lf) return at;
  Lf = 1;
  var T = Cc();
  function _(O) {
    var b = "https://react.dev/errors/" + O;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var $ = 2; $ < arguments.length; $++)
        b += "&args[]=" + encodeURIComponent(arguments[$]);
    }
    return (
      "Minified React error #" +
      O +
      "; visit " +
      b +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function H() {}
  var f = {
      d: {
        f: H,
        r: function () {
          throw Error(_(522));
        },
        D: H,
        C: H,
        L: H,
        m: H,
        X: H,
        S: H,
        M: H,
      },
      p: 0,
      findDOMNode: null,
    },
    L = Symbol.for("react.portal");
  function G(O, b, $) {
    var R =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: L,
      key: R == null ? null : "" + R,
      children: O,
      containerInfo: b,
      implementation: $,
    };
  }
  var ae = T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function le(O, b) {
    if (O === "font") return "";
    if (typeof b == "string") return b === "use-credentials" ? b : "";
  }
  return (
    (at.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f),
    (at.createPortal = function (O, b) {
      var $ =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!b || (b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11))
        throw Error(_(299));
      return G(O, b, null, $);
    }),
    (at.flushSync = function (O) {
      var b = ae.T,
        $ = f.p;
      try {
        if (((ae.T = null), (f.p = 2), O)) return O();
      } finally {
        (ae.T = b), (f.p = $), f.d.f();
      }
    }),
    (at.preconnect = function (O, b) {
      typeof O == "string" &&
        (b
          ? ((b = b.crossOrigin),
            (b =
              typeof b == "string"
                ? b === "use-credentials"
                  ? b
                  : ""
                : void 0))
          : (b = null),
        f.d.C(O, b));
    }),
    (at.prefetchDNS = function (O) {
      typeof O == "string" && f.d.D(O);
    }),
    (at.preinit = function (O, b) {
      if (typeof O == "string" && b && typeof b.as == "string") {
        var $ = b.as,
          R = le($, b.crossOrigin),
          M = typeof b.integrity == "string" ? b.integrity : void 0,
          F = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
        $ === "style"
          ? f.d.S(O, typeof b.precedence == "string" ? b.precedence : void 0, {
              crossOrigin: R,
              integrity: M,
              fetchPriority: F,
            })
          : $ === "script" &&
            f.d.X(O, {
              crossOrigin: R,
              integrity: M,
              fetchPriority: F,
              nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            });
      }
    }),
    (at.preinitModule = function (O, b) {
      if (typeof O == "string")
        if (typeof b == "object" && b !== null) {
          if (b.as == null || b.as === "script") {
            var $ = le(b.as, b.crossOrigin);
            f.d.M(O, {
              crossOrigin: $,
              integrity: typeof b.integrity == "string" ? b.integrity : void 0,
              nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            });
          }
        } else b == null && f.d.M(O);
    }),
    (at.preload = function (O, b) {
      if (
        typeof O == "string" &&
        typeof b == "object" &&
        b !== null &&
        typeof b.as == "string"
      ) {
        var $ = b.as,
          R = le($, b.crossOrigin);
        f.d.L(O, $, {
          crossOrigin: R,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          nonce: typeof b.nonce == "string" ? b.nonce : void 0,
          type: typeof b.type == "string" ? b.type : void 0,
          fetchPriority:
            typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
          referrerPolicy:
            typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
          imageSrcSet:
            typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
          imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
          media: typeof b.media == "string" ? b.media : void 0,
        });
      }
    }),
    (at.preloadModule = function (O, b) {
      if (typeof O == "string")
        if (b) {
          var $ = le(b.as, b.crossOrigin);
          f.d.m(O, {
            as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
            crossOrigin: $,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          });
        } else f.d.m(O);
    }),
    (at.requestFormReset = function (O) {
      f.d.r(O);
    }),
    (at.unstable_batchedUpdates = function (O, b) {
      return O(b);
    }),
    (at.useFormState = function (O, b, $) {
      return ae.H.useFormState(O, b, $);
    }),
    (at.useFormStatus = function () {
      return ae.H.useHostTransitionStatus();
    }),
    (at.version = "19.2.6"),
    at
  );
}
var Bf;
function bp() {
  if (Bf) return Ec.exports;
  Bf = 1;
  function T() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T);
      } catch (_) {
        console.error(_);
      }
  }
  return T(), (Ec.exports = vp()), Ec.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Gf;
function gp() {
  if (Gf) return Gu;
  Gf = 1;
  var T = pp(),
    _ = Cc(),
    H = bp();
  function f(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function L(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function G(e) {
    var t = e,
      a = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do (t = e), (t.flags & 4098) !== 0 && (a = t.return), (e = t.return);
      while (e);
    }
    return t.tag === 3 ? a : null;
  }
  function ae(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function le(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function O(e) {
    if (G(e) !== e) throw Error(f(188));
  }
  function b(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = G(e)), t === null)) throw Error(f(188));
      return t !== e ? null : e;
    }
    for (var a = e, i = t; ; ) {
      var u = a.return;
      if (u === null) break;
      var l = u.alternate;
      if (l === null) {
        if (((i = u.return), i !== null)) {
          a = i;
          continue;
        }
        break;
      }
      if (u.child === l.child) {
        for (l = u.child; l; ) {
          if (l === a) return O(u), e;
          if (l === i) return O(u), t;
          l = l.sibling;
        }
        throw Error(f(188));
      }
      if (a.return !== i.return) (a = u), (i = l);
      else {
        for (var n = !1, s = u.child; s; ) {
          if (s === a) {
            (n = !0), (a = u), (i = l);
            break;
          }
          if (s === i) {
            (n = !0), (i = u), (a = l);
            break;
          }
          s = s.sibling;
        }
        if (!n) {
          for (s = l.child; s; ) {
            if (s === a) {
              (n = !0), (a = l), (i = u);
              break;
            }
            if (s === i) {
              (n = !0), (i = l), (a = u);
              break;
            }
            s = s.sibling;
          }
          if (!n) throw Error(f(189));
        }
      }
      if (a.alternate !== i) throw Error(f(190));
    }
    if (a.tag !== 3) throw Error(f(188));
    return a.stateNode.current === a ? e : t;
  }
  function $(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (((t = $(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  var R = Object.assign,
    M = Symbol.for("react.element"),
    F = Symbol.for("react.transitional.element"),
    J = Symbol.for("react.portal"),
    oe = Symbol.for("react.fragment"),
    Ue = Symbol.for("react.strict_mode"),
    xe = Symbol.for("react.profiler"),
    Le = Symbol.for("react.consumer"),
    he = Symbol.for("react.context"),
    Y = Symbol.for("react.forward_ref"),
    ee = Symbol.for("react.suspense"),
    j = Symbol.for("react.suspense_list"),
    E = Symbol.for("react.memo"),
    K = Symbol.for("react.lazy"),
    be = Symbol.for("react.activity"),
    Ne = Symbol.for("react.memo_cache_sentinel"),
    _e = Symbol.iterator;
  function Be(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (_e && e[_e]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var ft = Symbol.for("react.client.reference");
  function $e(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ft ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case oe:
        return "Fragment";
      case xe:
        return "Profiler";
      case Ue:
        return "StrictMode";
      case ee:
        return "Suspense";
      case j:
        return "SuspenseList";
      case be:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case J:
          return "Portal";
        case he:
          return e.displayName || "Context";
        case Le:
          return (e._context.displayName || "Context") + ".Consumer";
        case Y:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case E:
          return (
            (t = e.displayName || null), t !== null ? t : $e(e.type) || "Memo"
          );
        case K:
          (t = e._payload), (e = e._init);
          try {
            return $e(e(t));
          } catch {}
      }
    return null;
  }
  var Me = Array.isArray,
    y = _.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    N = H.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    V = { pending: !1, data: null, method: null, action: null },
    fe = [],
    ye = -1;
  function m(e) {
    return { current: e };
  }
  function S(e) {
    0 > ye || ((e.current = fe[ye]), (fe[ye] = null), ye--);
  }
  function D(e, t) {
    ye++, (fe[ye] = e.current), (e.current = t);
  }
  var C = m(null),
    I = m(null),
    ue = m(null),
    de = m(null);
  function we(e, t) {
    switch ((D(ue, t), D(I, e), D(C, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Pm(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          (t = Pm(t)), (e = ef(t, e));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    S(C), D(C, e);
  }
  function je() {
    S(C), S(I), S(ue);
  }
  function la(e) {
    e.memoizedState !== null && D(de, e);
    var t = C.current,
      a = ef(t, e.type);
    t !== a && (D(I, e), D(C, a));
  }
  function Ut(e) {
    I.current === e && (S(C), S(I)),
      de.current === e && (S(de), (Uu._currentValue = V));
  }
  var _a, Yu;
  function Yt(e) {
    if (_a === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        (_a = (t && t[1]) || ""),
          (Yu =
            -1 <
            a.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < a.stack.indexOf("@")
                ? "@unknown:0:0"
                : "");
      }
    return (
      `
` +
      _a +
      e +
      Yu
    );
  }
  var Qi = !1;
  function Xi(e, t) {
    if (!e || Qi) return "";
    Qi = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var A = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(A.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(A, []);
                } catch (h) {
                  var g = h;
                }
                Reflect.construct(e, [], A);
              } else {
                try {
                  A.call();
                } catch (h) {
                  g = h;
                }
                e.call(A.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (h) {
                g = h;
              }
              (A = e()) &&
                typeof A.catch == "function" &&
                A.catch(function () {});
            }
          } catch (h) {
            if (h && g && typeof h.stack == "string") return [h.stack, g.stack];
          }
          return [null, null];
        },
      };
      i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        i.DetermineComponentFrameRoot,
        "name",
      );
      u &&
        u.configurable &&
        Object.defineProperty(i.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var l = i.DetermineComponentFrameRoot(),
        n = l[0],
        s = l[1];
      if (n && s) {
        var c = n.split(`
`),
          v = s.split(`
`);
        for (
          u = i = 0;
          i < c.length && !c[i].includes("DetermineComponentFrameRoot");

        )
          i++;
        for (; u < v.length && !v[u].includes("DetermineComponentFrameRoot"); )
          u++;
        if (i === c.length || u === v.length)
          for (
            i = c.length - 1, u = v.length - 1;
            1 <= i && 0 <= u && c[i] !== v[u];

          )
            u--;
        for (; 1 <= i && 0 <= u; i--, u--)
          if (c[i] !== v[u]) {
            if (i !== 1 || u !== 1)
              do
                if ((i--, u--, 0 > u || c[i] !== v[u])) {
                  var x =
                    `
` + c[i].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      x.includes("<anonymous>") &&
                      (x = x.replace("<anonymous>", e.displayName)),
                    x
                  );
                }
              while (1 <= i && 0 <= u);
            break;
          }
      }
    } finally {
      (Qi = !1), (Error.prepareStackTrace = a);
    }
    return (a = e ? e.displayName || e.name : "") ? Yt(a) : "";
  }
  function Ua(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Yt(e.type);
      case 16:
        return Yt("Lazy");
      case 13:
        return e.child !== t && t !== null
          ? Yt("Suspense Fallback")
          : Yt("Suspense");
      case 19:
        return Yt("SuspenseList");
      case 0:
      case 15:
        return Xi(e.type, !1);
      case 11:
        return Xi(e.type.render, !1);
      case 1:
        return Xi(e.type, !0);
      case 31:
        return Yt("Activity");
      default:
        return "";
    }
  }
  function Zi(e) {
    try {
      var t = "",
        a = null;
      do (t += Ua(e, a)), (a = e), (e = e.return);
      while (e);
      return t;
    } catch (i) {
      return (
        `
Error generating stack: ` +
        i.message +
        `
` +
        i.stack
      );
    }
  }
  var ti = Object.prototype.hasOwnProperty,
    Rt = T.unstable_scheduleCallback,
    na = T.unstable_cancelCallback,
    Ra = T.unstable_shouldYield,
    ln = T.unstable_requestPaint,
    it = T.unstable_now,
    nn = T.unstable_getCurrentPriorityLevel,
    Vi = T.unstable_ImmediatePriority,
    wu = T.unstable_UserBlockingPriority,
    ai = T.unstable_NormalPriority,
    sn = T.unstable_LowPriority,
    ki = T.unstable_IdlePriority,
    Qu = T.log,
    Xu = T.unstable_setDisableYieldValue,
    Ha = null,
    z = null;
  function X(e) {
    if (
      (typeof Qu == "function" && Xu(e),
      z && typeof z.setStrictMode == "function")
    )
      try {
        z.setStrictMode(Ha, e);
      } catch {}
  }
  var Z = Math.clz32 ? Math.clz32 : sa,
    w = Math.log,
    Ke = Math.LN2;
  function sa(e) {
    return (e >>>= 0), e === 0 ? 32 : (31 - ((w(e) / Ke) | 0)) | 0;
  }
  var xt = 256,
    ca = 262144,
    ii = 4194304;
  function La(e) {
    var t = e & 42;
    if (t !== 0) return t;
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
        return 64;
      case 128:
        return 128;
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
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Zu(e, t, a) {
    var i = e.pendingLanes;
    if (i === 0) return 0;
    var u = 0,
      l = e.suspendedLanes,
      n = e.pingedLanes;
    e = e.warmLanes;
    var s = i & 134217727;
    return (
      s !== 0
        ? ((i = s & ~l),
          i !== 0
            ? (u = La(i))
            : ((n &= s),
              n !== 0
                ? (u = La(n))
                : a || ((a = s & ~e), a !== 0 && (u = La(a)))))
        : ((s = i & ~l),
          s !== 0
            ? (u = La(s))
            : n !== 0
              ? (u = La(n))
              : a || ((a = i & ~e), a !== 0 && (u = La(a)))),
      u === 0
        ? 0
        : t !== 0 &&
            t !== u &&
            (t & l) === 0 &&
            ((l = u & -u),
            (a = t & -t),
            l >= a || (l === 32 && (a & 4194048) !== 0))
          ? t
          : u
    );
  }
  function Ki(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Ff(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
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
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function _c() {
    var e = ii;
    return (ii <<= 1), (ii & 62914560) === 0 && (ii = 4194304), e;
  }
  function cn(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Ji(e, t) {
    (e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0));
  }
  function If(e, t, a, i, u, l) {
    var n = e.pendingLanes;
    (e.pendingLanes = a),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= a),
      (e.entangledLanes &= a),
      (e.errorRecoveryDisabledLanes &= a),
      (e.shellSuspendCounter = 0);
    var s = e.entanglements,
      c = e.expirationTimes,
      v = e.hiddenUpdates;
    for (a = n & ~a; 0 < a; ) {
      var x = 31 - Z(a),
        A = 1 << x;
      (s[x] = 0), (c[x] = -1);
      var g = v[x];
      if (g !== null)
        for (v[x] = null, x = 0; x < g.length; x++) {
          var h = g[x];
          h !== null && (h.lane &= -536870913);
        }
      a &= ~A;
    }
    i !== 0 && Uc(e, i, 0),
      l !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= l & ~(n & ~t));
  }
  function Uc(e, t, a) {
    (e.pendingLanes |= t), (e.suspendedLanes &= ~t);
    var i = 31 - Z(t);
    (e.entangledLanes |= t),
      (e.entanglements[i] = e.entanglements[i] | 1073741824 | (a & 261930));
  }
  function Rc(e, t) {
    var a = (e.entangledLanes |= t);
    for (e = e.entanglements; a; ) {
      var i = 31 - Z(a),
        u = 1 << i;
      (u & t) | (e[i] & t) && (e[i] |= t), (a &= ~u);
    }
  }
  function Hc(e, t) {
    var a = t & -t;
    return (
      (a = (a & 42) !== 0 ? 1 : rn(a)),
      (a & (e.suspendedLanes | t)) !== 0 ? 0 : a
    );
  }
  function rn(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function on(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Lc() {
    var e = N.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : Tf(e.type));
  }
  function Bc(e, t) {
    var a = N.p;
    try {
      return (N.p = e), t();
    } finally {
      N.p = a;
    }
  }
  var ra = Math.random().toString(36).slice(2),
    Fe = "__reactFiber$" + ra,
    lt = "__reactProps$" + ra,
    ui = "__reactContainer$" + ra,
    mn = "__reactEvents$" + ra,
    Pf = "__reactListeners$" + ra,
    ed = "__reactHandles$" + ra,
    Gc = "__reactResources$" + ra,
    Wi = "__reactMarker$" + ra;
  function fn(e) {
    delete e[Fe], delete e[lt], delete e[mn], delete e[Pf], delete e[ed];
  }
  function li(e) {
    var t = e[Fe];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if ((t = a[ui] || a[Fe])) {
        if (
          ((a = t.alternate),
          t.child !== null || (a !== null && a.child !== null))
        )
          for (e = cf(e); e !== null; ) {
            if ((a = e[Fe])) return a;
            e = cf(e);
          }
        return t;
      }
      (e = a), (a = e.parentNode);
    }
    return null;
  }
  function ni(e) {
    if ((e = e[Fe] || e[ui])) {
      var t = e.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      )
        return e;
    }
    return null;
  }
  function $i(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(f(33));
  }
  function si(e) {
    var t = e[Gc];
    return (
      t ||
        (t = e[Gc] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function Je(e) {
    e[Wi] = !0;
  }
  var Yc = new Set(),
    wc = {};
  function Ba(e, t) {
    ci(e, t), ci(e + "Capture", t);
  }
  function ci(e, t) {
    for (wc[e] = t, e = 0; e < t.length; e++) Yc.add(t[e]);
  }
  var td = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    Qc = {},
    Xc = {};
  function ad(e) {
    return ti.call(Xc, e)
      ? !0
      : ti.call(Qc, e)
        ? !1
        : td.test(e)
          ? (Xc[e] = !0)
          : ((Qc[e] = !0), !1);
  }
  function Vu(e, t, a) {
    if (ad(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var i = t.toLowerCase().slice(0, 5);
            if (i !== "data-" && i !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + a);
      }
  }
  function ku(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + a);
    }
  }
  function wt(e, t, a, i) {
    if (i === null) e.removeAttribute(a);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, "" + i);
    }
  }
  function qt(e) {
    switch (typeof e) {
      case "bigint":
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
  function Zc(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function id(e, t, a) {
    var i = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (
      !e.hasOwnProperty(t) &&
      typeof i < "u" &&
      typeof i.get == "function" &&
      typeof i.set == "function"
    ) {
      var u = i.get,
        l = i.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return u.call(this);
          },
          set: function (n) {
            (a = "" + n), l.call(this, n);
          },
        }),
        Object.defineProperty(e, t, { enumerable: i.enumerable }),
        {
          getValue: function () {
            return a;
          },
          setValue: function (n) {
            a = "" + n;
          },
          stopTracking: function () {
            (e._valueTracker = null), delete e[t];
          },
        }
      );
    }
  }
  function dn(e) {
    if (!e._valueTracker) {
      var t = Zc(e) ? "checked" : "value";
      e._valueTracker = id(e, t, "" + e[t]);
    }
  }
  function Vc(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(),
      i = "";
    return (
      e && (i = Zc(e) ? (e.checked ? "true" : "false") : e.value),
      (e = i),
      e !== a ? (t.setValue(e), !0) : !1
    );
  }
  function Ku(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var ud = /[\n"\\]/g;
  function St(e) {
    return e.replace(ud, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function pn(e, t, a, i, u, l, n, s) {
    (e.name = ""),
      n != null &&
      typeof n != "function" &&
      typeof n != "symbol" &&
      typeof n != "boolean"
        ? (e.type = n)
        : e.removeAttribute("type"),
      t != null
        ? n === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
            (e.value = "" + qt(t))
          : e.value !== "" + qt(t) && (e.value = "" + qt(t))
        : (n !== "submit" && n !== "reset") || e.removeAttribute("value"),
      t != null
        ? vn(e, n, qt(t))
        : a != null
          ? vn(e, n, qt(a))
          : i != null && e.removeAttribute("value"),
      u == null && l != null && (e.defaultChecked = !!l),
      u != null &&
        (e.checked = u && typeof u != "function" && typeof u != "symbol"),
      s != null &&
      typeof s != "function" &&
      typeof s != "symbol" &&
      typeof s != "boolean"
        ? (e.name = "" + qt(s))
        : e.removeAttribute("name");
  }
  function kc(e, t, a, i, u, l, n, s) {
    if (
      (l != null &&
        typeof l != "function" &&
        typeof l != "symbol" &&
        typeof l != "boolean" &&
        (e.type = l),
      t != null || a != null)
    ) {
      if (!((l !== "submit" && l !== "reset") || t != null)) {
        dn(e);
        return;
      }
      (a = a != null ? "" + qt(a) : ""),
        (t = t != null ? "" + qt(t) : a),
        s || t === e.value || (e.value = t),
        (e.defaultValue = t);
    }
    (i = i ?? u),
      (i = typeof i != "function" && typeof i != "symbol" && !!i),
      (e.checked = s ? e.checked : !!i),
      (e.defaultChecked = !!i),
      n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        typeof n != "boolean" &&
        (e.name = n),
      dn(e);
  }
  function vn(e, t, a) {
    (t === "number" && Ku(e.ownerDocument) === e) ||
      e.defaultValue === "" + a ||
      (e.defaultValue = "" + a);
  }
  function ri(e, t, a, i) {
    if (((e = e.options), t)) {
      t = {};
      for (var u = 0; u < a.length; u++) t["$" + a[u]] = !0;
      for (a = 0; a < e.length; a++)
        (u = t.hasOwnProperty("$" + e[a].value)),
          e[a].selected !== u && (e[a].selected = u),
          u && i && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + qt(a), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === a) {
          (e[u].selected = !0), i && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Kc(e, t, a) {
    if (
      t != null &&
      ((t = "" + qt(t)), t !== e.value && (e.value = t), a == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + qt(a) : "";
  }
  function Jc(e, t, a, i) {
    if (t == null) {
      if (i != null) {
        if (a != null) throw Error(f(92));
        if (Me(i)) {
          if (1 < i.length) throw Error(f(93));
          i = i[0];
        }
        a = i;
      }
      a == null && (a = ""), (t = a);
    }
    (a = qt(t)),
      (e.defaultValue = a),
      (i = e.textContent),
      i === a && i !== "" && i !== null && (e.value = i),
      dn(e);
  }
  function oi(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var ld = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Wc(e, t, a) {
    var i = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === ""
      ? i
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : i
        ? e.setProperty(t, a)
        : typeof a != "number" || a === 0 || ld.has(t)
          ? t === "float"
            ? (e.cssFloat = a)
            : (e[t] = ("" + a).trim())
          : (e[t] = a + "px");
  }
  function $c(e, t, a) {
    if (t != null && typeof t != "object") throw Error(f(62));
    if (((e = e.style), a != null)) {
      for (var i in a)
        !a.hasOwnProperty(i) ||
          (t != null && t.hasOwnProperty(i)) ||
          (i.indexOf("--") === 0
            ? e.setProperty(i, "")
            : i === "float"
              ? (e.cssFloat = "")
              : (e[i] = ""));
      for (var u in t)
        (i = t[u]), t.hasOwnProperty(u) && a[u] !== i && Wc(e, u, i);
    } else for (var l in t) t.hasOwnProperty(l) && Wc(e, l, t[l]);
  }
  function bn(e) {
    if (e.indexOf("-") === -1) return !1;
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
  var nd = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    sd =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ju(e) {
    return sd.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  function Qt() {}
  var gn = null;
  function hn(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var mi = null,
    fi = null;
  function Fc(e) {
    var t = ni(e);
    if (t && (e = t.stateNode)) {
      var a = e[lt] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (pn(
              e,
              a.value,
              a.defaultValue,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name,
            ),
            (t = a.name),
            a.type === "radio" && t != null)
          ) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (
              a = a.querySelectorAll(
                'input[name="' + St("" + t) + '"][type="radio"]',
              ),
                t = 0;
              t < a.length;
              t++
            ) {
              var i = a[t];
              if (i !== e && i.form === e.form) {
                var u = i[lt] || null;
                if (!u) throw Error(f(90));
                pn(
                  i,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name,
                );
              }
            }
            for (t = 0; t < a.length; t++)
              (i = a[t]), i.form === e.form && Vc(i);
          }
          break e;
        case "textarea":
          Kc(e, a.value, a.defaultValue);
          break e;
        case "select":
          (t = a.value), t != null && ri(e, !!a.multiple, t, !1);
      }
    }
  }
  var yn = !1;
  function Ic(e, t, a) {
    if (yn) return e(t, a);
    yn = !0;
    try {
      var i = e(t);
      return i;
    } finally {
      if (
        ((yn = !1),
        (mi !== null || fi !== null) &&
          (Rl(), mi && ((t = mi), (e = fi), (fi = mi = null), Fc(t), e)))
      )
        for (t = 0; t < e.length; t++) Fc(e[t]);
    }
  }
  function Fi(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var i = a[lt] || null;
    if (i === null) return null;
    a = i[t];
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
        (i = !i.disabled) ||
          ((e = e.type),
          (i = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !i);
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function") throw Error(f(231, t, typeof a));
    return a;
  }
  var Xt = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    xn = !1;
  if (Xt)
    try {
      var Ii = {};
      Object.defineProperty(Ii, "passive", {
        get: function () {
          xn = !0;
        },
      }),
        window.addEventListener("test", Ii, Ii),
        window.removeEventListener("test", Ii, Ii);
    } catch {
      xn = !1;
    }
  var oa = null,
    qn = null,
    Wu = null;
  function Pc() {
    if (Wu) return Wu;
    var e,
      t = qn,
      a = t.length,
      i,
      u = "value" in oa ? oa.value : oa.textContent,
      l = u.length;
    for (e = 0; e < a && t[e] === u[e]; e++);
    var n = a - e;
    for (i = 1; i <= n && t[a - i] === u[l - i]; i++);
    return (Wu = u.slice(e, 1 < i ? 1 - i : void 0));
  }
  function $u(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function Fu() {
    return !0;
  }
  function er() {
    return !1;
  }
  function nt(e) {
    function t(a, i, u, l, n) {
      (this._reactName = a),
        (this._targetInst = u),
        (this.type = i),
        (this.nativeEvent = l),
        (this.target = n),
        (this.currentTarget = null);
      for (var s in e)
        e.hasOwnProperty(s) && ((a = e[s]), (this[s] = a ? a(l) : l[s]));
      return (
        (this.isDefaultPrevented = (
          l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1
        )
          ? Fu
          : er),
        (this.isPropagationStopped = er),
        this
      );
    }
    return (
      R(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a &&
            (a.preventDefault
              ? a.preventDefault()
              : typeof a.returnValue != "unknown" && (a.returnValue = !1),
            (this.isDefaultPrevented = Fu));
        },
        stopPropagation: function () {
          var a = this.nativeEvent;
          a &&
            (a.stopPropagation
              ? a.stopPropagation()
              : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
            (this.isPropagationStopped = Fu));
        },
        persist: function () {},
        isPersistent: Fu,
      }),
      t
    );
  }
  var Ga = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Iu = nt(Ga),
    Pi = R({}, Ga, { view: 0, detail: 0 }),
    cd = nt(Pi),
    Sn,
    An,
    eu,
    Pu = R({}, Pi, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: En,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== eu &&
              (eu && e.type === "mousemove"
                ? ((Sn = e.screenX - eu.screenX), (An = e.screenY - eu.screenY))
                : (An = Sn = 0),
              (eu = e)),
            Sn);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : An;
      },
    }),
    tr = nt(Pu),
    rd = R({}, Pu, { dataTransfer: 0 }),
    od = nt(rd),
    md = R({}, Pi, { relatedTarget: 0 }),
    Tn = nt(md),
    fd = R({}, Ga, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    dd = nt(fd),
    pd = R({}, Ga, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    vd = nt(pd),
    bd = R({}, Ga, { data: 0 }),
    ar = nt(bd),
    gd = {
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
      MozPrintableKey: "Unidentified",
    },
    hd = {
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
      224: "Meta",
    },
    yd = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function xd(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = yd[e])
        ? !!t[e]
        : !1;
  }
  function En() {
    return xd;
  }
  var qd = R({}, Pi, {
      key: function (e) {
        if (e.key) {
          var t = gd[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = $u(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? hd[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: En,
      charCode: function (e) {
        return e.type === "keypress" ? $u(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? $u(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    Sd = nt(qd),
    Ad = R({}, Pu, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    ir = nt(Ad),
    Td = R({}, Pi, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: En,
    }),
    Ed = nt(Td),
    zd = R({}, Ga, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Nd = nt(zd),
    Md = R({}, Pu, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Dd = nt(Md),
    Od = R({}, Ga, { newState: 0, oldState: 0 }),
    jd = nt(Od),
    Cd = [9, 13, 27, 32],
    zn = Xt && "CompositionEvent" in window,
    tu = null;
  Xt && "documentMode" in document && (tu = document.documentMode);
  var _d = Xt && "TextEvent" in window && !tu,
    ur = Xt && (!zn || (tu && 8 < tu && 11 >= tu)),
    lr = " ",
    nr = !1;
  function sr(e, t) {
    switch (e) {
      case "keyup":
        return Cd.indexOf(t.keyCode) !== -1;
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
  function cr(e) {
    return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
  }
  var di = !1;
  function Ud(e, t) {
    switch (e) {
      case "compositionend":
        return cr(t);
      case "keypress":
        return t.which !== 32 ? null : ((nr = !0), lr);
      case "textInput":
        return (e = t.data), e === lr && nr ? null : e;
      default:
        return null;
    }
  }
  function Rd(e, t) {
    if (di)
      return e === "compositionend" || (!zn && sr(e, t))
        ? ((e = Pc()), (Wu = qn = oa = null), (di = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return ur && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Hd = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function rr(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Hd[e.type] : t === "textarea";
  }
  function or(e, t, a, i) {
    mi ? (fi ? fi.push(i) : (fi = [i])) : (mi = i),
      (t = Ql(t, "onChange")),
      0 < t.length &&
        ((a = new Iu("onChange", "change", null, a, i)),
        e.push({ event: a, listeners: t }));
  }
  var au = null,
    iu = null;
  function Ld(e) {
    Km(e, 0);
  }
  function el(e) {
    var t = $i(e);
    if (Vc(t)) return e;
  }
  function mr(e, t) {
    if (e === "change") return t;
  }
  var fr = !1;
  if (Xt) {
    var Nn;
    if (Xt) {
      var Mn = "oninput" in document;
      if (!Mn) {
        var dr = document.createElement("div");
        dr.setAttribute("oninput", "return;"),
          (Mn = typeof dr.oninput == "function");
      }
      Nn = Mn;
    } else Nn = !1;
    fr = Nn && (!document.documentMode || 9 < document.documentMode);
  }
  function pr() {
    au && (au.detachEvent("onpropertychange", vr), (iu = au = null));
  }
  function vr(e) {
    if (e.propertyName === "value" && el(iu)) {
      var t = [];
      or(t, iu, e, hn(e)), Ic(Ld, t);
    }
  }
  function Bd(e, t, a) {
    e === "focusin"
      ? (pr(), (au = t), (iu = a), au.attachEvent("onpropertychange", vr))
      : e === "focusout" && pr();
  }
  function Gd(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return el(iu);
  }
  function Yd(e, t) {
    if (e === "click") return el(t);
  }
  function wd(e, t) {
    if (e === "input" || e === "change") return el(t);
  }
  function Qd(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var dt = typeof Object.is == "function" ? Object.is : Qd;
  function uu(e, t) {
    if (dt(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var a = Object.keys(e),
      i = Object.keys(t);
    if (a.length !== i.length) return !1;
    for (i = 0; i < a.length; i++) {
      var u = a[i];
      if (!ti.call(t, u) || !dt(e[u], t[u])) return !1;
    }
    return !0;
  }
  function br(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function gr(e, t) {
    var a = br(e);
    e = 0;
    for (var i; a; ) {
      if (a.nodeType === 3) {
        if (((i = e + a.textContent.length), e <= t && i >= t))
          return { node: a, offset: t - e };
        e = i;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = br(a);
    }
  }
  function hr(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? hr(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function yr(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = Ku(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Ku(e.document);
    }
    return t;
  }
  function Dn(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var Xd = Xt && "documentMode" in document && 11 >= document.documentMode,
    pi = null,
    On = null,
    lu = null,
    jn = !1;
  function xr(e, t, a) {
    var i =
      a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    jn ||
      pi == null ||
      pi !== Ku(i) ||
      ((i = pi),
      "selectionStart" in i && Dn(i)
        ? (i = { start: i.selectionStart, end: i.selectionEnd })
        : ((i = (
            (i.ownerDocument && i.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (i = {
            anchorNode: i.anchorNode,
            anchorOffset: i.anchorOffset,
            focusNode: i.focusNode,
            focusOffset: i.focusOffset,
          })),
      (lu && uu(lu, i)) ||
        ((lu = i),
        (i = Ql(On, "onSelect")),
        0 < i.length &&
          ((t = new Iu("onSelect", "select", null, t, a)),
          e.push({ event: t, listeners: i }),
          (t.target = pi))));
  }
  function Ya(e, t) {
    var a = {};
    return (
      (a[e.toLowerCase()] = t.toLowerCase()),
      (a["Webkit" + e] = "webkit" + t),
      (a["Moz" + e] = "moz" + t),
      a
    );
  }
  var vi = {
      animationend: Ya("Animation", "AnimationEnd"),
      animationiteration: Ya("Animation", "AnimationIteration"),
      animationstart: Ya("Animation", "AnimationStart"),
      transitionrun: Ya("Transition", "TransitionRun"),
      transitionstart: Ya("Transition", "TransitionStart"),
      transitioncancel: Ya("Transition", "TransitionCancel"),
      transitionend: Ya("Transition", "TransitionEnd"),
    },
    Cn = {},
    qr = {};
  Xt &&
    ((qr = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete vi.animationend.animation,
      delete vi.animationiteration.animation,
      delete vi.animationstart.animation),
    "TransitionEvent" in window || delete vi.transitionend.transition);
  function wa(e) {
    if (Cn[e]) return Cn[e];
    if (!vi[e]) return e;
    var t = vi[e],
      a;
    for (a in t) if (t.hasOwnProperty(a) && a in qr) return (Cn[e] = t[a]);
    return e;
  }
  var Sr = wa("animationend"),
    Ar = wa("animationiteration"),
    Tr = wa("animationstart"),
    Zd = wa("transitionrun"),
    Vd = wa("transitionstart"),
    kd = wa("transitioncancel"),
    Er = wa("transitionend"),
    zr = new Map(),
    _n =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  _n.push("scrollEnd");
  function jt(e, t) {
    zr.set(e, t), Ba(t, [e]);
  }
  var tl =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == "object" &&
                  e !== null &&
                  typeof e.message == "string"
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", e);
              return;
            }
            console.error(e);
          },
    At = [],
    bi = 0,
    Un = 0;
  function al() {
    for (var e = bi, t = (Un = bi = 0); t < e; ) {
      var a = At[t];
      At[t++] = null;
      var i = At[t];
      At[t++] = null;
      var u = At[t];
      At[t++] = null;
      var l = At[t];
      if (((At[t++] = null), i !== null && u !== null)) {
        var n = i.pending;
        n === null ? (u.next = u) : ((u.next = n.next), (n.next = u)),
          (i.pending = u);
      }
      l !== 0 && Nr(a, u, l);
    }
  }
  function il(e, t, a, i) {
    (At[bi++] = e),
      (At[bi++] = t),
      (At[bi++] = a),
      (At[bi++] = i),
      (Un |= i),
      (e.lanes |= i),
      (e = e.alternate),
      e !== null && (e.lanes |= i);
  }
  function Rn(e, t, a, i) {
    return il(e, t, a, i), ul(e);
  }
  function Qa(e, t) {
    return il(e, null, null, t), ul(e);
  }
  function Nr(e, t, a) {
    e.lanes |= a;
    var i = e.alternate;
    i !== null && (i.lanes |= a);
    for (var u = !1, l = e.return; l !== null; )
      (l.childLanes |= a),
        (i = l.alternate),
        i !== null && (i.childLanes |= a),
        l.tag === 22 &&
          ((e = l.stateNode), e === null || e._visibility & 1 || (u = !0)),
        (e = l),
        (l = l.return);
    return e.tag === 3
      ? ((l = e.stateNode),
        u &&
          t !== null &&
          ((u = 31 - Z(a)),
          (e = l.hiddenUpdates),
          (i = e[u]),
          i === null ? (e[u] = [t]) : i.push(t),
          (t.lane = a | 536870912)),
        l)
      : null;
  }
  function ul(e) {
    if (50 < Nu) throw ((Nu = 0), (Zs = null), Error(f(185)));
    for (var t = e.return; t !== null; ) (e = t), (t = e.return);
    return e.tag === 3 ? e.stateNode : null;
  }
  var gi = {};
  function Kd(e, t, a, i) {
    (this.tag = e),
      (this.key = a),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = i),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function pt(e, t, a, i) {
    return new Kd(e, t, a, i);
  }
  function Hn(e) {
    return (e = e.prototype), !(!e || !e.isReactComponent);
  }
  function Zt(e, t) {
    var a = e.alternate;
    return (
      a === null
        ? ((a = pt(e.tag, t, e.key, e.mode)),
          (a.elementType = e.elementType),
          (a.type = e.type),
          (a.stateNode = e.stateNode),
          (a.alternate = e),
          (e.alternate = a))
        : ((a.pendingProps = t),
          (a.type = e.type),
          (a.flags = 0),
          (a.subtreeFlags = 0),
          (a.deletions = null)),
      (a.flags = e.flags & 65011712),
      (a.childLanes = e.childLanes),
      (a.lanes = e.lanes),
      (a.child = e.child),
      (a.memoizedProps = e.memoizedProps),
      (a.memoizedState = e.memoizedState),
      (a.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (a.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (a.sibling = e.sibling),
      (a.index = e.index),
      (a.ref = e.ref),
      (a.refCleanup = e.refCleanup),
      a
    );
  }
  function Mr(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return (
      a === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = a.childLanes),
          (e.lanes = a.lanes),
          (e.child = a.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = a.memoizedProps),
          (e.memoizedState = a.memoizedState),
          (e.updateQueue = a.updateQueue),
          (e.type = a.type),
          (t = a.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function ll(e, t, a, i, u, l) {
    var n = 0;
    if (((i = e), typeof e == "function")) Hn(e) && (n = 1);
    else if (typeof e == "string")
      n = I0(e, a, C.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (e) {
        case be:
          return (e = pt(31, a, t, u)), (e.elementType = be), (e.lanes = l), e;
        case oe:
          return Xa(a.children, u, l, t);
        case Ue:
          (n = 8), (u |= 24);
          break;
        case xe:
          return (
            (e = pt(12, a, t, u | 2)), (e.elementType = xe), (e.lanes = l), e
          );
        case ee:
          return (e = pt(13, a, t, u)), (e.elementType = ee), (e.lanes = l), e;
        case j:
          return (e = pt(19, a, t, u)), (e.elementType = j), (e.lanes = l), e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case he:
                n = 10;
                break e;
              case Le:
                n = 9;
                break e;
              case Y:
                n = 11;
                break e;
              case E:
                n = 14;
                break e;
              case K:
                (n = 16), (i = null);
                break e;
            }
          (n = 29),
            (a = Error(f(130, e === null ? "null" : typeof e, ""))),
            (i = null);
      }
    return (
      (t = pt(n, a, t, u)), (t.elementType = e), (t.type = i), (t.lanes = l), t
    );
  }
  function Xa(e, t, a, i) {
    return (e = pt(7, e, i, t)), (e.lanes = a), e;
  }
  function Ln(e, t, a) {
    return (e = pt(6, e, null, t)), (e.lanes = a), e;
  }
  function Dr(e) {
    var t = pt(18, null, null, 0);
    return (t.stateNode = e), t;
  }
  function Bn(e, t, a) {
    return (
      (t = pt(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = a),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var Or = new WeakMap();
  function Tt(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Or.get(e);
      return a !== void 0
        ? a
        : ((t = { value: e, source: t, stack: Zi(t) }), Or.set(e, t), t);
    }
    return { value: e, source: t, stack: Zi(t) };
  }
  var hi = [],
    yi = 0,
    nl = null,
    nu = 0,
    Et = [],
    zt = 0,
    ma = null,
    Ht = 1,
    Lt = "";
  function Vt(e, t) {
    (hi[yi++] = nu), (hi[yi++] = nl), (nl = e), (nu = t);
  }
  function jr(e, t, a) {
    (Et[zt++] = Ht), (Et[zt++] = Lt), (Et[zt++] = ma), (ma = e);
    var i = Ht;
    e = Lt;
    var u = 32 - Z(i) - 1;
    (i &= ~(1 << u)), (a += 1);
    var l = 32 - Z(t) + u;
    if (30 < l) {
      var n = u - (u % 5);
      (l = (i & ((1 << n) - 1)).toString(32)),
        (i >>= n),
        (u -= n),
        (Ht = (1 << (32 - Z(t) + u)) | (a << u) | i),
        (Lt = l + e);
    } else (Ht = (1 << l) | (a << u) | i), (Lt = e);
  }
  function Gn(e) {
    e.return !== null && (Vt(e, 1), jr(e, 1, 0));
  }
  function Yn(e) {
    for (; e === nl; )
      (nl = hi[--yi]), (hi[yi] = null), (nu = hi[--yi]), (hi[yi] = null);
    for (; e === ma; )
      (ma = Et[--zt]),
        (Et[zt] = null),
        (Lt = Et[--zt]),
        (Et[zt] = null),
        (Ht = Et[--zt]),
        (Et[zt] = null);
  }
  function Cr(e, t) {
    (Et[zt++] = Ht),
      (Et[zt++] = Lt),
      (Et[zt++] = ma),
      (Ht = t.id),
      (Lt = t.overflow),
      (ma = e);
  }
  var Ie = null,
    De = null,
    me = !1,
    fa = null,
    Nt = !1,
    wn = Error(f(519));
  function da(e) {
    var t = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (su(Tt(t, e)), wn);
  }
  function _r(e) {
    var t = e.stateNode,
      a = e.type,
      i = e.memoizedProps;
    switch (((t[Fe] = e), (t[lt] = i), a)) {
      case "dialog":
        se("cancel", t), se("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        se("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Du.length; a++) se(Du[a], t);
        break;
      case "source":
        se("error", t);
        break;
      case "img":
      case "image":
      case "link":
        se("error", t), se("load", t);
        break;
      case "details":
        se("toggle", t);
        break;
      case "input":
        se("invalid", t),
          kc(
            t,
            i.value,
            i.defaultValue,
            i.checked,
            i.defaultChecked,
            i.type,
            i.name,
            !0,
          );
        break;
      case "select":
        se("invalid", t);
        break;
      case "textarea":
        se("invalid", t), Jc(t, i.value, i.defaultValue, i.children);
    }
    (a = i.children),
      (typeof a != "string" && typeof a != "number" && typeof a != "bigint") ||
      t.textContent === "" + a ||
      i.suppressHydrationWarning === !0 ||
      Fm(t.textContent, a)
        ? (i.popover != null && (se("beforetoggle", t), se("toggle", t)),
          i.onScroll != null && se("scroll", t),
          i.onScrollEnd != null && se("scrollend", t),
          i.onClick != null && (t.onclick = Qt),
          (t = !0))
        : (t = !1),
      t || da(e, !0);
  }
  function Ur(e) {
    for (Ie = e.return; Ie; )
      switch (Ie.tag) {
        case 5:
        case 31:
        case 13:
          Nt = !1;
          return;
        case 27:
        case 3:
          Nt = !0;
          return;
        default:
          Ie = Ie.return;
      }
  }
  function xi(e) {
    if (e !== Ie) return !1;
    if (!me) return Ur(e), (me = !0), !1;
    var t = e.tag,
      a;
    if (
      ((a = t !== 3 && t !== 27) &&
        ((a = t === 5) &&
          ((a = e.type),
          (a =
            !(a !== "form" && a !== "button") || lc(e.type, e.memoizedProps))),
        (a = !a)),
      a && De && da(e),
      Ur(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(f(317));
      De = sf(e);
    } else if (t === 31) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(f(317));
      De = sf(e);
    } else
      t === 27
        ? ((t = De), Na(e.type) ? ((e = oc), (oc = null), (De = e)) : (De = t))
        : (De = Ie ? Dt(e.stateNode.nextSibling) : null);
    return !0;
  }
  function Za() {
    (De = Ie = null), (me = !1);
  }
  function Qn() {
    var e = fa;
    return (
      e !== null &&
        (ot === null ? (ot = e) : ot.push.apply(ot, e), (fa = null)),
      e
    );
  }
  function su(e) {
    fa === null ? (fa = [e]) : fa.push(e);
  }
  var Xn = m(null),
    Va = null,
    kt = null;
  function pa(e, t, a) {
    D(Xn, t._currentValue), (t._currentValue = a);
  }
  function Kt(e) {
    (e._currentValue = Xn.current), S(Xn);
  }
  function Zn(e, t, a) {
    for (; e !== null; ) {
      var i = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), i !== null && (i.childLanes |= t))
          : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t),
        e === a)
      )
        break;
      e = e.return;
    }
  }
  function Vn(e, t, a, i) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var l = u.dependencies;
      if (l !== null) {
        var n = u.child;
        l = l.firstContext;
        e: for (; l !== null; ) {
          var s = l;
          l = u;
          for (var c = 0; c < t.length; c++)
            if (s.context === t[c]) {
              (l.lanes |= a),
                (s = l.alternate),
                s !== null && (s.lanes |= a),
                Zn(l.return, a, e),
                i || (n = null);
              break e;
            }
          l = s.next;
        }
      } else if (u.tag === 18) {
        if (((n = u.return), n === null)) throw Error(f(341));
        (n.lanes |= a),
          (l = n.alternate),
          l !== null && (l.lanes |= a),
          Zn(n, a, e),
          (n = null);
      } else n = u.child;
      if (n !== null) n.return = u;
      else
        for (n = u; n !== null; ) {
          if (n === e) {
            n = null;
            break;
          }
          if (((u = n.sibling), u !== null)) {
            (u.return = n.return), (n = u);
            break;
          }
          n = n.return;
        }
      u = n;
    }
  }
  function qi(e, t, a, i) {
    e = null;
    for (var u = t, l = !1; u !== null; ) {
      if (!l) {
        if ((u.flags & 524288) !== 0) l = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var n = u.alternate;
        if (n === null) throw Error(f(387));
        if (((n = n.memoizedProps), n !== null)) {
          var s = u.type;
          dt(u.pendingProps.value, n.value) ||
            (e !== null ? e.push(s) : (e = [s]));
        }
      } else if (u === de.current) {
        if (((n = u.alternate), n === null)) throw Error(f(387));
        n.memoizedState.memoizedState !== u.memoizedState.memoizedState &&
          (e !== null ? e.push(Uu) : (e = [Uu]));
      }
      u = u.return;
    }
    e !== null && Vn(t, e, a, i), (t.flags |= 262144);
  }
  function sl(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!dt(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function ka(e) {
    (Va = e),
      (kt = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null);
  }
  function Pe(e) {
    return Rr(Va, e);
  }
  function cl(e, t) {
    return Va === null && ka(e), Rr(e, t);
  }
  function Rr(e, t) {
    var a = t._currentValue;
    if (((t = { context: t, memoizedValue: a, next: null }), kt === null)) {
      if (e === null) throw Error(f(308));
      (kt = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288);
    } else kt = kt.next = t;
    return a;
  }
  var Jd =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (a, i) {
                  e.push(i);
                },
              });
            this.abort = function () {
              (t.aborted = !0),
                e.forEach(function (a) {
                  return a();
                });
            };
          },
    Wd = T.unstable_scheduleCallback,
    $d = T.unstable_NormalPriority,
    Qe = {
      $$typeof: he,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function kn() {
    return { controller: new Jd(), data: new Map(), refCount: 0 };
  }
  function cu(e) {
    e.refCount--,
      e.refCount === 0 &&
        Wd($d, function () {
          e.controller.abort();
        });
  }
  var ru = null,
    Kn = 0,
    Si = 0,
    Ai = null;
  function Fd(e, t) {
    if (ru === null) {
      var a = (ru = []);
      (Kn = 0),
        (Si = $s()),
        (Ai = {
          status: "pending",
          value: void 0,
          then: function (i) {
            a.push(i);
          },
        });
    }
    return Kn++, t.then(Hr, Hr), t;
  }
  function Hr() {
    if (--Kn === 0 && ru !== null) {
      Ai !== null && (Ai.status = "fulfilled");
      var e = ru;
      (ru = null), (Si = 0), (Ai = null);
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Id(e, t) {
    var a = [],
      i = {
        status: "pending",
        value: null,
        reason: null,
        then: function (u) {
          a.push(u);
        },
      };
    return (
      e.then(
        function () {
          (i.status = "fulfilled"), (i.value = t);
          for (var u = 0; u < a.length; u++) (0, a[u])(t);
        },
        function (u) {
          for (i.status = "rejected", i.reason = u, u = 0; u < a.length; u++)
            (0, a[u])(void 0);
        },
      ),
      i
    );
  }
  var Lr = y.S;
  y.S = function (e, t) {
    (qm = it()),
      typeof t == "object" &&
        t !== null &&
        typeof t.then == "function" &&
        Fd(e, t),
      Lr !== null && Lr(e, t);
  };
  var Ka = m(null);
  function Jn() {
    var e = Ka.current;
    return e !== null ? e : ze.pooledCache;
  }
  function rl(e, t) {
    t === null ? D(Ka, Ka.current) : D(Ka, t.pool);
  }
  function Br() {
    var e = Jn();
    return e === null ? null : { parent: Qe._currentValue, pool: e };
  }
  var Ti = Error(f(460)),
    Wn = Error(f(474)),
    ol = Error(f(542)),
    ml = { then: function () {} };
  function Gr(e) {
    return (e = e.status), e === "fulfilled" || e === "rejected";
  }
  function Yr(e, t, a) {
    switch (
      ((a = e[a]),
      a === void 0 ? e.push(t) : a !== t && (t.then(Qt, Qt), (t = a)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw ((e = t.reason), Qr(e), e);
      default:
        if (typeof t.status == "string") t.then(Qt, Qt);
        else {
          if (((e = ze), e !== null && 100 < e.shellSuspendCounter))
            throw Error(f(482));
          (e = t),
            (e.status = "pending"),
            e.then(
              function (i) {
                if (t.status === "pending") {
                  var u = t;
                  (u.status = "fulfilled"), (u.value = i);
                }
              },
              function (i) {
                if (t.status === "pending") {
                  var u = t;
                  (u.status = "rejected"), (u.reason = i);
                }
              },
            );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), Qr(e), e);
        }
        throw ((Wa = t), Ti);
    }
  }
  function Ja(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function"
        ? ((Wa = a), Ti)
        : a;
    }
  }
  var Wa = null;
  function wr() {
    if (Wa === null) throw Error(f(459));
    var e = Wa;
    return (Wa = null), e;
  }
  function Qr(e) {
    if (e === Ti || e === ol) throw Error(f(483));
  }
  var Ei = null,
    ou = 0;
  function fl(e) {
    var t = ou;
    return (ou += 1), Ei === null && (Ei = []), Yr(Ei, e, t);
  }
  function mu(e, t) {
    (t = t.props.ref), (e.ref = t !== void 0 ? t : null);
  }
  function dl(e, t) {
    throw t.$$typeof === M
      ? Error(f(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          f(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        ));
  }
  function Xr(e) {
    function t(d, o) {
      if (e) {
        var p = d.deletions;
        p === null ? ((d.deletions = [o]), (d.flags |= 16)) : p.push(o);
      }
    }
    function a(d, o) {
      if (!e) return null;
      for (; o !== null; ) t(d, o), (o = o.sibling);
      return null;
    }
    function i(d) {
      for (var o = new Map(); d !== null; )
        d.key !== null ? o.set(d.key, d) : o.set(d.index, d), (d = d.sibling);
      return o;
    }
    function u(d, o) {
      return (d = Zt(d, o)), (d.index = 0), (d.sibling = null), d;
    }
    function l(d, o, p) {
      return (
        (d.index = p),
        e
          ? ((p = d.alternate),
            p !== null
              ? ((p = p.index), p < o ? ((d.flags |= 67108866), o) : p)
              : ((d.flags |= 67108866), o))
          : ((d.flags |= 1048576), o)
      );
    }
    function n(d) {
      return e && d.alternate === null && (d.flags |= 67108866), d;
    }
    function s(d, o, p, q) {
      return o === null || o.tag !== 6
        ? ((o = Ln(p, d.mode, q)), (o.return = d), o)
        : ((o = u(o, p)), (o.return = d), o);
    }
    function c(d, o, p, q) {
      var Q = p.type;
      return Q === oe
        ? x(d, o, p.props.children, q, p.key)
        : o !== null &&
            (o.elementType === Q ||
              (typeof Q == "object" &&
                Q !== null &&
                Q.$$typeof === K &&
                Ja(Q) === o.type))
          ? ((o = u(o, p.props)), mu(o, p), (o.return = d), o)
          : ((o = ll(p.type, p.key, p.props, null, d.mode, q)),
            mu(o, p),
            (o.return = d),
            o);
    }
    function v(d, o, p, q) {
      return o === null ||
        o.tag !== 4 ||
        o.stateNode.containerInfo !== p.containerInfo ||
        o.stateNode.implementation !== p.implementation
        ? ((o = Bn(p, d.mode, q)), (o.return = d), o)
        : ((o = u(o, p.children || [])), (o.return = d), o);
    }
    function x(d, o, p, q, Q) {
      return o === null || o.tag !== 7
        ? ((o = Xa(p, d.mode, q, Q)), (o.return = d), o)
        : ((o = u(o, p)), (o.return = d), o);
    }
    function A(d, o, p) {
      if (
        (typeof o == "string" && o !== "") ||
        typeof o == "number" ||
        typeof o == "bigint"
      )
        return (o = Ln("" + o, d.mode, p)), (o.return = d), o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case F:
            return (
              (p = ll(o.type, o.key, o.props, null, d.mode, p)),
              mu(p, o),
              (p.return = d),
              p
            );
          case J:
            return (o = Bn(o, d.mode, p)), (o.return = d), o;
          case K:
            return (o = Ja(o)), A(d, o, p);
        }
        if (Me(o) || Be(o))
          return (o = Xa(o, d.mode, p, null)), (o.return = d), o;
        if (typeof o.then == "function") return A(d, fl(o), p);
        if (o.$$typeof === he) return A(d, cl(d, o), p);
        dl(d, o);
      }
      return null;
    }
    function g(d, o, p, q) {
      var Q = o !== null ? o.key : null;
      if (
        (typeof p == "string" && p !== "") ||
        typeof p == "number" ||
        typeof p == "bigint"
      )
        return Q !== null ? null : s(d, o, "" + p, q);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case F:
            return p.key === Q ? c(d, o, p, q) : null;
          case J:
            return p.key === Q ? v(d, o, p, q) : null;
          case K:
            return (p = Ja(p)), g(d, o, p, q);
        }
        if (Me(p) || Be(p)) return Q !== null ? null : x(d, o, p, q, null);
        if (typeof p.then == "function") return g(d, o, fl(p), q);
        if (p.$$typeof === he) return g(d, o, cl(d, p), q);
        dl(d, p);
      }
      return null;
    }
    function h(d, o, p, q, Q) {
      if (
        (typeof q == "string" && q !== "") ||
        typeof q == "number" ||
        typeof q == "bigint"
      )
        return (d = d.get(p) || null), s(o, d, "" + q, Q);
      if (typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case F:
            return (
              (d = d.get(q.key === null ? p : q.key) || null), c(o, d, q, Q)
            );
          case J:
            return (
              (d = d.get(q.key === null ? p : q.key) || null), v(o, d, q, Q)
            );
          case K:
            return (q = Ja(q)), h(d, o, p, q, Q);
        }
        if (Me(q) || Be(q)) return (d = d.get(p) || null), x(o, d, q, Q, null);
        if (typeof q.then == "function") return h(d, o, p, fl(q), Q);
        if (q.$$typeof === he) return h(d, o, p, cl(o, q), Q);
        dl(o, q);
      }
      return null;
    }
    function U(d, o, p, q) {
      for (
        var Q = null, pe = null, B = o, ie = (o = 0), re = null;
        B !== null && ie < p.length;
        ie++
      ) {
        B.index > ie ? ((re = B), (B = null)) : (re = B.sibling);
        var ve = g(d, B, p[ie], q);
        if (ve === null) {
          B === null && (B = re);
          break;
        }
        e && B && ve.alternate === null && t(d, B),
          (o = l(ve, o, ie)),
          pe === null ? (Q = ve) : (pe.sibling = ve),
          (pe = ve),
          (B = re);
      }
      if (ie === p.length) return a(d, B), me && Vt(d, ie), Q;
      if (B === null) {
        for (; ie < p.length; ie++)
          (B = A(d, p[ie], q)),
            B !== null &&
              ((o = l(B, o, ie)),
              pe === null ? (Q = B) : (pe.sibling = B),
              (pe = B));
        return me && Vt(d, ie), Q;
      }
      for (B = i(B); ie < p.length; ie++)
        (re = h(B, d, ie, p[ie], q)),
          re !== null &&
            (e &&
              re.alternate !== null &&
              B.delete(re.key === null ? ie : re.key),
            (o = l(re, o, ie)),
            pe === null ? (Q = re) : (pe.sibling = re),
            (pe = re));
      return (
        e &&
          B.forEach(function (Ca) {
            return t(d, Ca);
          }),
        me && Vt(d, ie),
        Q
      );
    }
    function k(d, o, p, q) {
      if (p == null) throw Error(f(151));
      for (
        var Q = null, pe = null, B = o, ie = (o = 0), re = null, ve = p.next();
        B !== null && !ve.done;
        ie++, ve = p.next()
      ) {
        B.index > ie ? ((re = B), (B = null)) : (re = B.sibling);
        var Ca = g(d, B, ve.value, q);
        if (Ca === null) {
          B === null && (B = re);
          break;
        }
        e && B && Ca.alternate === null && t(d, B),
          (o = l(Ca, o, ie)),
          pe === null ? (Q = Ca) : (pe.sibling = Ca),
          (pe = Ca),
          (B = re);
      }
      if (ve.done) return a(d, B), me && Vt(d, ie), Q;
      if (B === null) {
        for (; !ve.done; ie++, ve = p.next())
          (ve = A(d, ve.value, q)),
            ve !== null &&
              ((o = l(ve, o, ie)),
              pe === null ? (Q = ve) : (pe.sibling = ve),
              (pe = ve));
        return me && Vt(d, ie), Q;
      }
      for (B = i(B); !ve.done; ie++, ve = p.next())
        (ve = h(B, d, ie, ve.value, q)),
          ve !== null &&
            (e &&
              ve.alternate !== null &&
              B.delete(ve.key === null ? ie : ve.key),
            (o = l(ve, o, ie)),
            pe === null ? (Q = ve) : (pe.sibling = ve),
            (pe = ve));
      return (
        e &&
          B.forEach(function (rp) {
            return t(d, rp);
          }),
        me && Vt(d, ie),
        Q
      );
    }
    function Ee(d, o, p, q) {
      if (
        (typeof p == "object" &&
          p !== null &&
          p.type === oe &&
          p.key === null &&
          (p = p.props.children),
        typeof p == "object" && p !== null)
      ) {
        switch (p.$$typeof) {
          case F:
            e: {
              for (var Q = p.key; o !== null; ) {
                if (o.key === Q) {
                  if (((Q = p.type), Q === oe)) {
                    if (o.tag === 7) {
                      a(d, o.sibling),
                        (q = u(o, p.props.children)),
                        (q.return = d),
                        (d = q);
                      break e;
                    }
                  } else if (
                    o.elementType === Q ||
                    (typeof Q == "object" &&
                      Q !== null &&
                      Q.$$typeof === K &&
                      Ja(Q) === o.type)
                  ) {
                    a(d, o.sibling),
                      (q = u(o, p.props)),
                      mu(q, p),
                      (q.return = d),
                      (d = q);
                    break e;
                  }
                  a(d, o);
                  break;
                } else t(d, o);
                o = o.sibling;
              }
              p.type === oe
                ? ((q = Xa(p.props.children, d.mode, q, p.key)),
                  (q.return = d),
                  (d = q))
                : ((q = ll(p.type, p.key, p.props, null, d.mode, q)),
                  mu(q, p),
                  (q.return = d),
                  (d = q));
            }
            return n(d);
          case J:
            e: {
              for (Q = p.key; o !== null; ) {
                if (o.key === Q)
                  if (
                    o.tag === 4 &&
                    o.stateNode.containerInfo === p.containerInfo &&
                    o.stateNode.implementation === p.implementation
                  ) {
                    a(d, o.sibling),
                      (q = u(o, p.children || [])),
                      (q.return = d),
                      (d = q);
                    break e;
                  } else {
                    a(d, o);
                    break;
                  }
                else t(d, o);
                o = o.sibling;
              }
              (q = Bn(p, d.mode, q)), (q.return = d), (d = q);
            }
            return n(d);
          case K:
            return (p = Ja(p)), Ee(d, o, p, q);
        }
        if (Me(p)) return U(d, o, p, q);
        if (Be(p)) {
          if (((Q = Be(p)), typeof Q != "function")) throw Error(f(150));
          return (p = Q.call(p)), k(d, o, p, q);
        }
        if (typeof p.then == "function") return Ee(d, o, fl(p), q);
        if (p.$$typeof === he) return Ee(d, o, cl(d, p), q);
        dl(d, p);
      }
      return (typeof p == "string" && p !== "") ||
        typeof p == "number" ||
        typeof p == "bigint"
        ? ((p = "" + p),
          o !== null && o.tag === 6
            ? (a(d, o.sibling), (q = u(o, p)), (q.return = d), (d = q))
            : (a(d, o), (q = Ln(p, d.mode, q)), (q.return = d), (d = q)),
          n(d))
        : a(d, o);
    }
    return function (d, o, p, q) {
      try {
        ou = 0;
        var Q = Ee(d, o, p, q);
        return (Ei = null), Q;
      } catch (B) {
        if (B === Ti || B === ol) throw B;
        var pe = pt(29, B, null, d.mode);
        return (pe.lanes = q), (pe.return = d), pe;
      } finally {
      }
    };
  }
  var $a = Xr(!0),
    Zr = Xr(!1),
    va = !1;
  function $n(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Fn(e, t) {
    (e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        });
  }
  function ba(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ga(e, t, a) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (((i = i.shared), (ge & 2) !== 0)) {
      var u = i.pending;
      return (
        u === null ? (t.next = t) : ((t.next = u.next), (u.next = t)),
        (i.pending = t),
        (t = ul(e)),
        Nr(e, null, a),
        t
      );
    }
    return il(e, i, t, a), ul(e);
  }
  function fu(e, t, a) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (a & 4194048) !== 0))
    ) {
      var i = t.lanes;
      (i &= e.pendingLanes), (a |= i), (t.lanes = a), Rc(e, a);
    }
  }
  function In(e, t) {
    var a = e.updateQueue,
      i = e.alternate;
    if (i !== null && ((i = i.updateQueue), a === i)) {
      var u = null,
        l = null;
      if (((a = a.firstBaseUpdate), a !== null)) {
        do {
          var n = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null,
          };
          l === null ? (u = l = n) : (l = l.next = n), (a = a.next);
        } while (a !== null);
        l === null ? (u = l = t) : (l = l.next = t);
      } else u = l = t;
      (a = {
        baseState: i.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: l,
        shared: i.shared,
        callbacks: i.callbacks,
      }),
        (e.updateQueue = a);
      return;
    }
    (e = a.lastBaseUpdate),
      e === null ? (a.firstBaseUpdate = t) : (e.next = t),
      (a.lastBaseUpdate = t);
  }
  var Pn = !1;
  function du() {
    if (Pn) {
      var e = Ai;
      if (e !== null) throw e;
    }
  }
  function pu(e, t, a, i) {
    Pn = !1;
    var u = e.updateQueue;
    va = !1;
    var l = u.firstBaseUpdate,
      n = u.lastBaseUpdate,
      s = u.shared.pending;
    if (s !== null) {
      u.shared.pending = null;
      var c = s,
        v = c.next;
      (c.next = null), n === null ? (l = v) : (n.next = v), (n = c);
      var x = e.alternate;
      x !== null &&
        ((x = x.updateQueue),
        (s = x.lastBaseUpdate),
        s !== n &&
          (s === null ? (x.firstBaseUpdate = v) : (s.next = v),
          (x.lastBaseUpdate = c)));
    }
    if (l !== null) {
      var A = u.baseState;
      (n = 0), (x = v = c = null), (s = l);
      do {
        var g = s.lane & -536870913,
          h = g !== s.lane;
        if (h ? (ce & g) === g : (i & g) === g) {
          g !== 0 && g === Si && (Pn = !0),
            x !== null &&
              (x = x.next =
                {
                  lane: 0,
                  tag: s.tag,
                  payload: s.payload,
                  callback: null,
                  next: null,
                });
          e: {
            var U = e,
              k = s;
            g = t;
            var Ee = a;
            switch (k.tag) {
              case 1:
                if (((U = k.payload), typeof U == "function")) {
                  A = U.call(Ee, A, g);
                  break e;
                }
                A = U;
                break e;
              case 3:
                U.flags = (U.flags & -65537) | 128;
              case 0:
                if (
                  ((U = k.payload),
                  (g = typeof U == "function" ? U.call(Ee, A, g) : U),
                  g == null)
                )
                  break e;
                A = R({}, A, g);
                break e;
              case 2:
                va = !0;
            }
          }
          (g = s.callback),
            g !== null &&
              ((e.flags |= 64),
              h && (e.flags |= 8192),
              (h = u.callbacks),
              h === null ? (u.callbacks = [g]) : h.push(g));
        } else
          (h = {
            lane: g,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null,
          }),
            x === null ? ((v = x = h), (c = A)) : (x = x.next = h),
            (n |= g);
        if (((s = s.next), s === null)) {
          if (((s = u.shared.pending), s === null)) break;
          (h = s),
            (s = h.next),
            (h.next = null),
            (u.lastBaseUpdate = h),
            (u.shared.pending = null);
        }
      } while (!0);
      x === null && (c = A),
        (u.baseState = c),
        (u.firstBaseUpdate = v),
        (u.lastBaseUpdate = x),
        l === null && (u.shared.lanes = 0),
        (Sa |= n),
        (e.lanes = n),
        (e.memoizedState = A);
    }
  }
  function Vr(e, t) {
    if (typeof e != "function") throw Error(f(191, e));
    e.call(t);
  }
  function kr(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++) Vr(a[e], t);
  }
  var zi = m(null),
    pl = m(0);
  function Kr(e, t) {
    (e = aa), D(pl, e), D(zi, t), (aa = e | t.baseLanes);
  }
  function es() {
    D(pl, aa), D(zi, zi.current);
  }
  function ts() {
    (aa = pl.current), S(zi), S(pl);
  }
  var vt = m(null),
    Mt = null;
  function ha(e) {
    var t = e.alternate;
    D(Ge, Ge.current & 1),
      D(vt, e),
      Mt === null &&
        (t === null || zi.current !== null || t.memoizedState !== null) &&
        (Mt = e);
  }
  function as(e) {
    D(Ge, Ge.current), D(vt, e), Mt === null && (Mt = e);
  }
  function Jr(e) {
    e.tag === 22
      ? (D(Ge, Ge.current), D(vt, e), Mt === null && (Mt = e))
      : ya();
  }
  function ya() {
    D(Ge, Ge.current), D(vt, vt.current);
  }
  function bt(e) {
    S(vt), Mt === e && (Mt = null), S(Ge);
  }
  var Ge = m(0);
  function vl(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && ((a = a.dehydrated), a === null || cc(a) || rc(a)))
          return t;
      } else if (
        t.tag === 19 &&
        (t.memoizedProps.revealOrder === "forwards" ||
          t.memoizedProps.revealOrder === "backwards" ||
          t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          t.memoizedProps.revealOrder === "together")
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        (t.child.return = t), (t = t.child);
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
    return null;
  }
  var Jt = 0,
    te = null,
    Ae = null,
    Xe = null,
    bl = !1,
    Ni = !1,
    Fa = !1,
    gl = 0,
    vu = 0,
    Mi = null,
    Pd = 0;
  function Re() {
    throw Error(f(321));
  }
  function is(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!dt(e[a], t[a])) return !1;
    return !0;
  }
  function us(e, t, a, i, u, l) {
    return (
      (Jt = l),
      (te = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (y.H = e === null || e.memoizedState === null ? Co : ys),
      (Fa = !1),
      (l = a(i, u)),
      (Fa = !1),
      Ni && (l = $r(t, a, i, u)),
      Wr(e),
      l
    );
  }
  function Wr(e) {
    y.H = hu;
    var t = Ae !== null && Ae.next !== null;
    if (((Jt = 0), (Xe = Ae = te = null), (bl = !1), (vu = 0), (Mi = null), t))
      throw Error(f(300));
    e === null ||
      Ze ||
      ((e = e.dependencies), e !== null && sl(e) && (Ze = !0));
  }
  function $r(e, t, a, i) {
    te = e;
    var u = 0;
    do {
      if ((Ni && (Mi = null), (vu = 0), (Ni = !1), 25 <= u))
        throw Error(f(301));
      if (((u += 1), (Xe = Ae = null), e.updateQueue != null)) {
        var l = e.updateQueue;
        (l.lastEffect = null),
          (l.events = null),
          (l.stores = null),
          l.memoCache != null && (l.memoCache.index = 0);
      }
      (y.H = _o), (l = t(a, i));
    } while (Ni);
    return l;
  }
  function e0() {
    var e = y.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? bu(t) : t),
      (e = e.useState()[0]),
      (Ae !== null ? Ae.memoizedState : null) !== e && (te.flags |= 1024),
      t
    );
  }
  function ls() {
    var e = gl !== 0;
    return (gl = 0), e;
  }
  function ns(e, t, a) {
    (t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~a);
  }
  function ss(e) {
    if (bl) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), (e = e.next);
      }
      bl = !1;
    }
    (Jt = 0), (Xe = Ae = te = null), (Ni = !1), (vu = gl = 0), (Mi = null);
  }
  function ut() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return Xe === null ? (te.memoizedState = Xe = e) : (Xe = Xe.next = e), Xe;
  }
  function Ye() {
    if (Ae === null) {
      var e = te.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ae.next;
    var t = Xe === null ? te.memoizedState : Xe.next;
    if (t !== null) (Xe = t), (Ae = e);
    else {
      if (e === null)
        throw te.alternate === null ? Error(f(467)) : Error(f(310));
      (Ae = e),
        (e = {
          memoizedState: Ae.memoizedState,
          baseState: Ae.baseState,
          baseQueue: Ae.baseQueue,
          queue: Ae.queue,
          next: null,
        }),
        Xe === null ? (te.memoizedState = Xe = e) : (Xe = Xe.next = e);
    }
    return Xe;
  }
  function hl() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function bu(e) {
    var t = vu;
    return (
      (vu += 1),
      Mi === null && (Mi = []),
      (e = Yr(Mi, e, t)),
      (t = te),
      (Xe === null ? t.memoizedState : Xe.next) === null &&
        ((t = t.alternate),
        (y.H = t === null || t.memoizedState === null ? Co : ys)),
      e
    );
  }
  function yl(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return bu(e);
      if (e.$$typeof === he) return Pe(e);
    }
    throw Error(f(438, String(e)));
  }
  function cs(e) {
    var t = null,
      a = te.updateQueue;
    if ((a !== null && (t = a.memoCache), t == null)) {
      var i = te.alternate;
      i !== null &&
        ((i = i.updateQueue),
        i !== null &&
          ((i = i.memoCache),
          i != null &&
            (t = {
              data: i.data.map(function (u) {
                return u.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      a === null && ((a = hl()), (te.updateQueue = a)),
      (a.memoCache = t),
      (a = t.data[t.index]),
      a === void 0)
    )
      for (a = t.data[t.index] = Array(e), i = 0; i < e; i++) a[i] = Ne;
    return t.index++, a;
  }
  function Wt(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function xl(e) {
    var t = Ye();
    return rs(t, Ae, e);
  }
  function rs(e, t, a) {
    var i = e.queue;
    if (i === null) throw Error(f(311));
    i.lastRenderedReducer = a;
    var u = e.baseQueue,
      l = i.pending;
    if (l !== null) {
      if (u !== null) {
        var n = u.next;
        (u.next = l.next), (l.next = n);
      }
      (t.baseQueue = u = l), (i.pending = null);
    }
    if (((l = e.baseState), u === null)) e.memoizedState = l;
    else {
      t = u.next;
      var s = (n = null),
        c = null,
        v = t,
        x = !1;
      do {
        var A = v.lane & -536870913;
        if (A !== v.lane ? (ce & A) === A : (Jt & A) === A) {
          var g = v.revertLane;
          if (g === 0)
            c !== null &&
              (c = c.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: v.action,
                  hasEagerState: v.hasEagerState,
                  eagerState: v.eagerState,
                  next: null,
                }),
              A === Si && (x = !0);
          else if ((Jt & g) === g) {
            (v = v.next), g === Si && (x = !0);
            continue;
          } else
            (A = {
              lane: 0,
              revertLane: v.revertLane,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null,
            }),
              c === null ? ((s = c = A), (n = l)) : (c = c.next = A),
              (te.lanes |= g),
              (Sa |= g);
          (A = v.action),
            Fa && a(l, A),
            (l = v.hasEagerState ? v.eagerState : a(l, A));
        } else
          (g = {
            lane: A,
            revertLane: v.revertLane,
            gesture: v.gesture,
            action: v.action,
            hasEagerState: v.hasEagerState,
            eagerState: v.eagerState,
            next: null,
          }),
            c === null ? ((s = c = g), (n = l)) : (c = c.next = g),
            (te.lanes |= A),
            (Sa |= A);
        v = v.next;
      } while (v !== null && v !== t);
      if (
        (c === null ? (n = l) : (c.next = s),
        !dt(l, e.memoizedState) && ((Ze = !0), x && ((a = Ai), a !== null)))
      )
        throw a;
      (e.memoizedState = l),
        (e.baseState = n),
        (e.baseQueue = c),
        (i.lastRenderedState = l);
    }
    return u === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
  }
  function os(e) {
    var t = Ye(),
      a = t.queue;
    if (a === null) throw Error(f(311));
    a.lastRenderedReducer = e;
    var i = a.dispatch,
      u = a.pending,
      l = t.memoizedState;
    if (u !== null) {
      a.pending = null;
      var n = (u = u.next);
      do (l = e(l, n.action)), (n = n.next);
      while (n !== u);
      dt(l, t.memoizedState) || (Ze = !0),
        (t.memoizedState = l),
        t.baseQueue === null && (t.baseState = l),
        (a.lastRenderedState = l);
    }
    return [l, i];
  }
  function Fr(e, t, a) {
    var i = te,
      u = Ye(),
      l = me;
    if (l) {
      if (a === void 0) throw Error(f(407));
      a = a();
    } else a = t();
    var n = !dt((Ae || u).memoizedState, a);
    if (
      (n && ((u.memoizedState = a), (Ze = !0)),
      (u = u.queue),
      ds(eo.bind(null, i, u, e), [e]),
      u.getSnapshot !== t || n || (Xe !== null && Xe.memoizedState.tag & 1))
    ) {
      if (
        ((i.flags |= 2048),
        Di(9, { destroy: void 0 }, Pr.bind(null, i, u, a, t), null),
        ze === null)
      )
        throw Error(f(349));
      l || (Jt & 127) !== 0 || Ir(i, t, a);
    }
    return a;
  }
  function Ir(e, t, a) {
    (e.flags |= 16384),
      (e = { getSnapshot: t, value: a }),
      (t = te.updateQueue),
      t === null
        ? ((t = hl()), (te.updateQueue = t), (t.stores = [e]))
        : ((a = t.stores), a === null ? (t.stores = [e]) : a.push(e));
  }
  function Pr(e, t, a, i) {
    (t.value = a), (t.getSnapshot = i), to(t) && ao(e);
  }
  function eo(e, t, a) {
    return a(function () {
      to(t) && ao(e);
    });
  }
  function to(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !dt(e, a);
    } catch {
      return !0;
    }
  }
  function ao(e) {
    var t = Qa(e, 2);
    t !== null && mt(t, e, 2);
  }
  function ms(e) {
    var t = ut();
    if (typeof e == "function") {
      var a = e;
      if (((e = a()), Fa)) {
        X(!0);
        try {
          a();
        } finally {
          X(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wt,
        lastRenderedState: e,
      }),
      t
    );
  }
  function io(e, t, a, i) {
    return (e.baseState = a), rs(e, Ae, typeof i == "function" ? i : Wt);
  }
  function t0(e, t, a, i, u) {
    if (Al(e)) throw Error(f(485));
    if (((e = t.action), e !== null)) {
      var l = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (n) {
          l.listeners.push(n);
        },
      };
      y.T !== null ? a(!0) : (l.isTransition = !1),
        i(l),
        (a = t.pending),
        a === null
          ? ((l.next = t.pending = l), uo(t, l))
          : ((l.next = a.next), (t.pending = a.next = l));
    }
  }
  function uo(e, t) {
    var a = t.action,
      i = t.payload,
      u = e.state;
    if (t.isTransition) {
      var l = y.T,
        n = {};
      y.T = n;
      try {
        var s = a(u, i),
          c = y.S;
        c !== null && c(n, s), lo(e, t, s);
      } catch (v) {
        fs(e, t, v);
      } finally {
        l !== null && n.types !== null && (l.types = n.types), (y.T = l);
      }
    } else
      try {
        (l = a(u, i)), lo(e, t, l);
      } catch (v) {
        fs(e, t, v);
      }
  }
  function lo(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function"
      ? a.then(
          function (i) {
            no(e, t, i);
          },
          function (i) {
            return fs(e, t, i);
          },
        )
      : no(e, t, a);
  }
  function no(e, t, a) {
    (t.status = "fulfilled"),
      (t.value = a),
      so(t),
      (e.state = a),
      (t = e.pending),
      t !== null &&
        ((a = t.next),
        a === t ? (e.pending = null) : ((a = a.next), (t.next = a), uo(e, a)));
  }
  function fs(e, t, a) {
    var i = e.pending;
    if (((e.pending = null), i !== null)) {
      i = i.next;
      do (t.status = "rejected"), (t.reason = a), so(t), (t = t.next);
      while (t !== i);
    }
    e.action = null;
  }
  function so(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function co(e, t) {
    return t;
  }
  function ro(e, t) {
    if (me) {
      var a = ze.formState;
      if (a !== null) {
        e: {
          var i = te;
          if (me) {
            if (De) {
              t: {
                for (var u = De, l = Nt; u.nodeType !== 8; ) {
                  if (!l) {
                    u = null;
                    break t;
                  }
                  if (((u = Dt(u.nextSibling)), u === null)) {
                    u = null;
                    break t;
                  }
                }
                (l = u.data), (u = l === "F!" || l === "F" ? u : null);
              }
              if (u) {
                (De = Dt(u.nextSibling)), (i = u.data === "F!");
                break e;
              }
            }
            da(i);
          }
          i = !1;
        }
        i && (t = a[0]);
      }
    }
    return (
      (a = ut()),
      (a.memoizedState = a.baseState = t),
      (i = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: co,
        lastRenderedState: t,
      }),
      (a.queue = i),
      (a = Do.bind(null, te, i)),
      (i.dispatch = a),
      (i = ms(!1)),
      (l = hs.bind(null, te, !1, i.queue)),
      (i = ut()),
      (u = { state: t, dispatch: null, action: e, pending: null }),
      (i.queue = u),
      (a = t0.bind(null, te, u, l, a)),
      (u.dispatch = a),
      (i.memoizedState = e),
      [t, a, !1]
    );
  }
  function oo(e) {
    var t = Ye();
    return mo(t, Ae, e);
  }
  function mo(e, t, a) {
    if (
      ((t = rs(e, t, co)[0]),
      (e = xl(Wt)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var i = bu(t);
      } catch (n) {
        throw n === Ti ? ol : n;
      }
    else i = t;
    t = Ye();
    var u = t.queue,
      l = u.dispatch;
    return (
      a !== t.memoizedState &&
        ((te.flags |= 2048),
        Di(9, { destroy: void 0 }, a0.bind(null, u, a), null)),
      [i, l, e]
    );
  }
  function a0(e, t) {
    e.action = t;
  }
  function fo(e) {
    var t = Ye(),
      a = Ae;
    if (a !== null) return mo(t, a, e);
    Ye(), (t = t.memoizedState), (a = Ye());
    var i = a.queue.dispatch;
    return (a.memoizedState = e), [t, i, !1];
  }
  function Di(e, t, a, i) {
    return (
      (e = { tag: e, create: a, deps: i, inst: t, next: null }),
      (t = te.updateQueue),
      t === null && ((t = hl()), (te.updateQueue = t)),
      (a = t.lastEffect),
      a === null
        ? (t.lastEffect = e.next = e)
        : ((i = a.next), (a.next = e), (e.next = i), (t.lastEffect = e)),
      e
    );
  }
  function po() {
    return Ye().memoizedState;
  }
  function ql(e, t, a, i) {
    var u = ut();
    (te.flags |= e),
      (u.memoizedState = Di(
        1 | t,
        { destroy: void 0 },
        a,
        i === void 0 ? null : i,
      ));
  }
  function Sl(e, t, a, i) {
    var u = Ye();
    i = i === void 0 ? null : i;
    var l = u.memoizedState.inst;
    Ae !== null && i !== null && is(i, Ae.memoizedState.deps)
      ? (u.memoizedState = Di(t, l, a, i))
      : ((te.flags |= e), (u.memoizedState = Di(1 | t, l, a, i)));
  }
  function vo(e, t) {
    ql(8390656, 8, e, t);
  }
  function ds(e, t) {
    Sl(2048, 8, e, t);
  }
  function i0(e) {
    te.flags |= 4;
    var t = te.updateQueue;
    if (t === null) (t = hl()), (te.updateQueue = t), (t.events = [e]);
    else {
      var a = t.events;
      a === null ? (t.events = [e]) : a.push(e);
    }
  }
  function bo(e) {
    var t = Ye().memoizedState;
    return (
      i0({ ref: t, nextImpl: e }),
      function () {
        if ((ge & 2) !== 0) throw Error(f(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function go(e, t) {
    return Sl(4, 2, e, t);
  }
  function ho(e, t) {
    return Sl(4, 4, e, t);
  }
  function yo(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function () {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function xo(e, t, a) {
    (a = a != null ? a.concat([e]) : null), Sl(4, 4, yo.bind(null, t, e), a);
  }
  function ps() {}
  function qo(e, t) {
    var a = Ye();
    t = t === void 0 ? null : t;
    var i = a.memoizedState;
    return t !== null && is(t, i[1]) ? i[0] : ((a.memoizedState = [e, t]), e);
  }
  function So(e, t) {
    var a = Ye();
    t = t === void 0 ? null : t;
    var i = a.memoizedState;
    if (t !== null && is(t, i[1])) return i[0];
    if (((i = e()), Fa)) {
      X(!0);
      try {
        e();
      } finally {
        X(!1);
      }
    }
    return (a.memoizedState = [i, t]), i;
  }
  function vs(e, t, a) {
    return a === void 0 || ((Jt & 1073741824) !== 0 && (ce & 261930) === 0)
      ? (e.memoizedState = t)
      : ((e.memoizedState = a), (e = Am()), (te.lanes |= e), (Sa |= e), a);
  }
  function Ao(e, t, a, i) {
    return dt(a, t)
      ? a
      : zi.current !== null
        ? ((e = vs(e, a, i)), dt(e, t) || (Ze = !0), e)
        : (Jt & 42) === 0 || ((Jt & 1073741824) !== 0 && (ce & 261930) === 0)
          ? ((Ze = !0), (e.memoizedState = a))
          : ((e = Am()), (te.lanes |= e), (Sa |= e), t);
  }
  function To(e, t, a, i, u) {
    var l = N.p;
    N.p = l !== 0 && 8 > l ? l : 8;
    var n = y.T,
      s = {};
    (y.T = s), hs(e, !1, t, a);
    try {
      var c = u(),
        v = y.S;
      if (
        (v !== null && v(s, c),
        c !== null && typeof c == "object" && typeof c.then == "function")
      ) {
        var x = Id(c, i);
        gu(e, t, x, yt(e));
      } else gu(e, t, i, yt(e));
    } catch (A) {
      gu(e, t, { then: function () {}, status: "rejected", reason: A }, yt());
    } finally {
      (N.p = l),
        n !== null && s.types !== null && (n.types = s.types),
        (y.T = n);
    }
  }
  function u0() {}
  function bs(e, t, a, i) {
    if (e.tag !== 5) throw Error(f(476));
    var u = Eo(e).queue;
    To(
      e,
      u,
      t,
      V,
      a === null
        ? u0
        : function () {
            return zo(e), a(i);
          },
    );
  }
  function Eo(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: V,
      baseState: V,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wt,
        lastRenderedState: V,
      },
      next: null,
    };
    var a = {};
    return (
      (t.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Wt,
          lastRenderedState: a,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function zo(e) {
    var t = Eo(e);
    t.next === null && (t = e.alternate.memoizedState),
      gu(e, t.next.queue, {}, yt());
  }
  function gs() {
    return Pe(Uu);
  }
  function No() {
    return Ye().memoizedState;
  }
  function Mo() {
    return Ye().memoizedState;
  }
  function l0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = yt();
          e = ba(a);
          var i = ga(t, e, a);
          i !== null && (mt(i, t, a), fu(i, t, a)),
            (t = { cache: kn() }),
            (e.payload = t);
          return;
      }
      t = t.return;
    }
  }
  function n0(e, t, a) {
    var i = yt();
    (a = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Al(e)
        ? Oo(t, a)
        : ((a = Rn(e, t, a, i)), a !== null && (mt(a, e, i), jo(a, t, i)));
  }
  function Do(e, t, a) {
    var i = yt();
    gu(e, t, a, i);
  }
  function gu(e, t, a, i) {
    var u = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Al(e)) Oo(t, u);
    else {
      var l = e.alternate;
      if (
        e.lanes === 0 &&
        (l === null || l.lanes === 0) &&
        ((l = t.lastRenderedReducer), l !== null)
      )
        try {
          var n = t.lastRenderedState,
            s = l(n, a);
          if (((u.hasEagerState = !0), (u.eagerState = s), dt(s, n)))
            return il(e, t, u, 0), ze === null && al(), !1;
        } catch {
        } finally {
        }
      if (((a = Rn(e, t, u, i)), a !== null))
        return mt(a, e, i), jo(a, t, i), !0;
    }
    return !1;
  }
  function hs(e, t, a, i) {
    if (
      ((i = {
        lane: 2,
        revertLane: $s(),
        gesture: null,
        action: i,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Al(e))
    ) {
      if (t) throw Error(f(479));
    } else (t = Rn(e, a, i, 2)), t !== null && mt(t, e, 2);
  }
  function Al(e) {
    var t = e.alternate;
    return e === te || (t !== null && t === te);
  }
  function Oo(e, t) {
    Ni = bl = !0;
    var a = e.pending;
    a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
      (e.pending = t);
  }
  function jo(e, t, a) {
    if ((a & 4194048) !== 0) {
      var i = t.lanes;
      (i &= e.pendingLanes), (a |= i), (t.lanes = a), Rc(e, a);
    }
  }
  var hu = {
    readContext: Pe,
    use: yl,
    useCallback: Re,
    useContext: Re,
    useEffect: Re,
    useImperativeHandle: Re,
    useLayoutEffect: Re,
    useInsertionEffect: Re,
    useMemo: Re,
    useReducer: Re,
    useRef: Re,
    useState: Re,
    useDebugValue: Re,
    useDeferredValue: Re,
    useTransition: Re,
    useSyncExternalStore: Re,
    useId: Re,
    useHostTransitionStatus: Re,
    useFormState: Re,
    useActionState: Re,
    useOptimistic: Re,
    useMemoCache: Re,
    useCacheRefresh: Re,
  };
  hu.useEffectEvent = Re;
  var Co = {
      readContext: Pe,
      use: yl,
      useCallback: function (e, t) {
        return (ut().memoizedState = [e, t === void 0 ? null : t]), e;
      },
      useContext: Pe,
      useEffect: vo,
      useImperativeHandle: function (e, t, a) {
        (a = a != null ? a.concat([e]) : null),
          ql(4194308, 4, yo.bind(null, t, e), a);
      },
      useLayoutEffect: function (e, t) {
        return ql(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        ql(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var a = ut();
        t = t === void 0 ? null : t;
        var i = e();
        if (Fa) {
          X(!0);
          try {
            e();
          } finally {
            X(!1);
          }
        }
        return (a.memoizedState = [i, t]), i;
      },
      useReducer: function (e, t, a) {
        var i = ut();
        if (a !== void 0) {
          var u = a(t);
          if (Fa) {
            X(!0);
            try {
              a(t);
            } finally {
              X(!1);
            }
          }
        } else u = t;
        return (
          (i.memoizedState = i.baseState = u),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: u,
          }),
          (i.queue = e),
          (e = e.dispatch = n0.bind(null, te, e)),
          [i.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = ut();
        return (e = { current: e }), (t.memoizedState = e);
      },
      useState: function (e) {
        e = ms(e);
        var t = e.queue,
          a = Do.bind(null, te, t);
        return (t.dispatch = a), [e.memoizedState, a];
      },
      useDebugValue: ps,
      useDeferredValue: function (e, t) {
        var a = ut();
        return vs(a, e, t);
      },
      useTransition: function () {
        var e = ms(!1);
        return (
          (e = To.bind(null, te, e.queue, !0, !1)),
          (ut().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, a) {
        var i = te,
          u = ut();
        if (me) {
          if (a === void 0) throw Error(f(407));
          a = a();
        } else {
          if (((a = t()), ze === null)) throw Error(f(349));
          (ce & 127) !== 0 || Ir(i, t, a);
        }
        u.memoizedState = a;
        var l = { value: a, getSnapshot: t };
        return (
          (u.queue = l),
          vo(eo.bind(null, i, l, e), [e]),
          (i.flags |= 2048),
          Di(9, { destroy: void 0 }, Pr.bind(null, i, l, a, t), null),
          a
        );
      },
      useId: function () {
        var e = ut(),
          t = ze.identifierPrefix;
        if (me) {
          var a = Lt,
            i = Ht;
          (a = (i & ~(1 << (32 - Z(i) - 1))).toString(32) + a),
            (t = "_" + t + "R_" + a),
            (a = gl++),
            0 < a && (t += "H" + a.toString(32)),
            (t += "_");
        } else (a = Pd++), (t = "_" + t + "r_" + a.toString(32) + "_");
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: gs,
      useFormState: ro,
      useActionState: ro,
      useOptimistic: function (e) {
        var t = ut();
        t.memoizedState = t.baseState = e;
        var a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = a),
          (t = hs.bind(null, te, !0, a)),
          (a.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: cs,
      useCacheRefresh: function () {
        return (ut().memoizedState = l0.bind(null, te));
      },
      useEffectEvent: function (e) {
        var t = ut(),
          a = { impl: e };
        return (
          (t.memoizedState = a),
          function () {
            if ((ge & 2) !== 0) throw Error(f(440));
            return a.impl.apply(void 0, arguments);
          }
        );
      },
    },
    ys = {
      readContext: Pe,
      use: yl,
      useCallback: qo,
      useContext: Pe,
      useEffect: ds,
      useImperativeHandle: xo,
      useInsertionEffect: go,
      useLayoutEffect: ho,
      useMemo: So,
      useReducer: xl,
      useRef: po,
      useState: function () {
        return xl(Wt);
      },
      useDebugValue: ps,
      useDeferredValue: function (e, t) {
        var a = Ye();
        return Ao(a, Ae.memoizedState, e, t);
      },
      useTransition: function () {
        var e = xl(Wt)[0],
          t = Ye().memoizedState;
        return [typeof e == "boolean" ? e : bu(e), t];
      },
      useSyncExternalStore: Fr,
      useId: No,
      useHostTransitionStatus: gs,
      useFormState: oo,
      useActionState: oo,
      useOptimistic: function (e, t) {
        var a = Ye();
        return io(a, Ae, e, t);
      },
      useMemoCache: cs,
      useCacheRefresh: Mo,
    };
  ys.useEffectEvent = bo;
  var _o = {
    readContext: Pe,
    use: yl,
    useCallback: qo,
    useContext: Pe,
    useEffect: ds,
    useImperativeHandle: xo,
    useInsertionEffect: go,
    useLayoutEffect: ho,
    useMemo: So,
    useReducer: os,
    useRef: po,
    useState: function () {
      return os(Wt);
    },
    useDebugValue: ps,
    useDeferredValue: function (e, t) {
      var a = Ye();
      return Ae === null ? vs(a, e, t) : Ao(a, Ae.memoizedState, e, t);
    },
    useTransition: function () {
      var e = os(Wt)[0],
        t = Ye().memoizedState;
      return [typeof e == "boolean" ? e : bu(e), t];
    },
    useSyncExternalStore: Fr,
    useId: No,
    useHostTransitionStatus: gs,
    useFormState: fo,
    useActionState: fo,
    useOptimistic: function (e, t) {
      var a = Ye();
      return Ae !== null
        ? io(a, Ae, e, t)
        : ((a.baseState = e), [e, a.queue.dispatch]);
    },
    useMemoCache: cs,
    useCacheRefresh: Mo,
  };
  _o.useEffectEvent = bo;
  function xs(e, t, a, i) {
    (t = e.memoizedState),
      (a = a(i, t)),
      (a = a == null ? t : R({}, t, a)),
      (e.memoizedState = a),
      e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var qs = {
    enqueueSetState: function (e, t, a) {
      e = e._reactInternals;
      var i = yt(),
        u = ba(i);
      (u.payload = t),
        a != null && (u.callback = a),
        (t = ga(e, u, i)),
        t !== null && (mt(t, e, i), fu(t, e, i));
    },
    enqueueReplaceState: function (e, t, a) {
      e = e._reactInternals;
      var i = yt(),
        u = ba(i);
      (u.tag = 1),
        (u.payload = t),
        a != null && (u.callback = a),
        (t = ga(e, u, i)),
        t !== null && (mt(t, e, i), fu(t, e, i));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var a = yt(),
        i = ba(a);
      (i.tag = 2),
        t != null && (i.callback = t),
        (t = ga(e, i, a)),
        t !== null && (mt(t, e, a), fu(t, e, a));
    },
  };
  function Uo(e, t, a, i, u, l, n) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(i, l, n)
        : t.prototype && t.prototype.isPureReactComponent
          ? !uu(a, i) || !uu(u, l)
          : !0
    );
  }
  function Ro(e, t, a, i) {
    (e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(a, i),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(a, i),
      t.state !== e && qs.enqueueReplaceState(t, t.state, null);
  }
  function Ia(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var i in t) i !== "ref" && (a[i] = t[i]);
    }
    if ((e = e.defaultProps)) {
      a === t && (a = R({}, a));
      for (var u in e) a[u] === void 0 && (a[u] = e[u]);
    }
    return a;
  }
  function Ho(e) {
    tl(e);
  }
  function Lo(e) {
    console.error(e);
  }
  function Bo(e) {
    tl(e);
  }
  function Tl(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (i) {
      setTimeout(function () {
        throw i;
      });
    }
  }
  function Go(e, t, a) {
    try {
      var i = e.onCaughtError;
      i(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (u) {
      setTimeout(function () {
        throw u;
      });
    }
  }
  function Ss(e, t, a) {
    return (
      (a = ba(a)),
      (a.tag = 3),
      (a.payload = { element: null }),
      (a.callback = function () {
        Tl(e, t);
      }),
      a
    );
  }
  function Yo(e) {
    return (e = ba(e)), (e.tag = 3), e;
  }
  function wo(e, t, a, i) {
    var u = a.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var l = i.value;
      (e.payload = function () {
        return u(l);
      }),
        (e.callback = function () {
          Go(t, a, i);
        });
    }
    var n = a.stateNode;
    n !== null &&
      typeof n.componentDidCatch == "function" &&
      (e.callback = function () {
        Go(t, a, i),
          typeof u != "function" &&
            (Aa === null ? (Aa = new Set([this])) : Aa.add(this));
        var s = i.stack;
        this.componentDidCatch(i.value, {
          componentStack: s !== null ? s : "",
        });
      });
  }
  function s0(e, t, a, i, u) {
    if (
      ((a.flags |= 32768),
      i !== null && typeof i == "object" && typeof i.then == "function")
    ) {
      if (
        ((t = a.alternate),
        t !== null && qi(t, a, u, !0),
        (a = vt.current),
        a !== null)
      ) {
        switch (a.tag) {
          case 31:
          case 13:
            return (
              Mt === null ? Hl() : a.alternate === null && He === 0 && (He = 3),
              (a.flags &= -257),
              (a.flags |= 65536),
              (a.lanes = u),
              i === ml
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null ? (a.updateQueue = new Set([i])) : t.add(i),
                  Ks(e, i, u)),
              !1
            );
          case 22:
            return (
              (a.flags |= 65536),
              i === ml
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([i]),
                      }),
                      (a.updateQueue = t))
                    : ((a = t.retryQueue),
                      a === null ? (t.retryQueue = new Set([i])) : a.add(i)),
                  Ks(e, i, u)),
              !1
            );
        }
        throw Error(f(435, a.tag));
      }
      return Ks(e, i, u), Hl(), !1;
    }
    if (me)
      return (
        (t = vt.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = u),
            i !== wn && ((e = Error(f(422), { cause: i })), su(Tt(e, a))))
          : (i !== wn && ((t = Error(f(423), { cause: i })), su(Tt(t, a))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (u &= -u),
            (e.lanes |= u),
            (i = Tt(i, a)),
            (u = Ss(e.stateNode, i, u)),
            In(e, u),
            He !== 4 && (He = 2)),
        !1
      );
    var l = Error(f(520), { cause: i });
    if (
      ((l = Tt(l, a)),
      zu === null ? (zu = [l]) : zu.push(l),
      He !== 4 && (He = 2),
      t === null)
    )
      return !0;
    (i = Tt(i, a)), (a = t);
    do {
      switch (a.tag) {
        case 3:
          return (
            (a.flags |= 65536),
            (e = u & -u),
            (a.lanes |= e),
            (e = Ss(a.stateNode, i, e)),
            In(a, e),
            !1
          );
        case 1:
          if (
            ((t = a.type),
            (l = a.stateNode),
            (a.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (l !== null &&
                  typeof l.componentDidCatch == "function" &&
                  (Aa === null || !Aa.has(l)))))
          )
            return (
              (a.flags |= 65536),
              (u &= -u),
              (a.lanes |= u),
              (u = Yo(u)),
              wo(u, e, a, i),
              In(a, u),
              !1
            );
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var As = Error(f(461)),
    Ze = !1;
  function et(e, t, a, i) {
    t.child = e === null ? Zr(t, null, a, i) : $a(t, e.child, a, i);
  }
  function Qo(e, t, a, i, u) {
    a = a.render;
    var l = t.ref;
    if ("ref" in i) {
      var n = {};
      for (var s in i) s !== "ref" && (n[s] = i[s]);
    } else n = i;
    return (
      ka(t),
      (i = us(e, t, a, n, l, u)),
      (s = ls()),
      e !== null && !Ze
        ? (ns(e, t, u), $t(e, t, u))
        : (me && s && Gn(t), (t.flags |= 1), et(e, t, i, u), t.child)
    );
  }
  function Xo(e, t, a, i, u) {
    if (e === null) {
      var l = a.type;
      return typeof l == "function" &&
        !Hn(l) &&
        l.defaultProps === void 0 &&
        a.compare === null
        ? ((t.tag = 15), (t.type = l), Zo(e, t, l, i, u))
        : ((e = ll(a.type, null, i, t, t.mode, u)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((l = e.child), !js(e, u))) {
      var n = l.memoizedProps;
      if (
        ((a = a.compare), (a = a !== null ? a : uu), a(n, i) && e.ref === t.ref)
      )
        return $t(e, t, u);
    }
    return (
      (t.flags |= 1),
      (e = Zt(l, i)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function Zo(e, t, a, i, u) {
    if (e !== null) {
      var l = e.memoizedProps;
      if (uu(l, i) && e.ref === t.ref)
        if (((Ze = !1), (t.pendingProps = i = l), js(e, u)))
          (e.flags & 131072) !== 0 && (Ze = !0);
        else return (t.lanes = e.lanes), $t(e, t, u);
    }
    return Ts(e, t, a, i, u);
  }
  function Vo(e, t, a, i) {
    var u = i.children,
      l = e !== null ? e.memoizedState : null;
    if (
      (e === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      i.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((l = l !== null ? l.baseLanes | a : a), e !== null)) {
          for (i = t.child = e.child, u = 0; i !== null; )
            (u = u | i.lanes | i.childLanes), (i = i.sibling);
          i = u & ~l;
        } else (i = 0), (t.child = null);
        return ko(e, t, l, a, i);
      }
      if ((a & 536870912) !== 0)
        (t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && rl(t, l !== null ? l.cachePool : null),
          l !== null ? Kr(t, l) : es(),
          Jr(t);
      else
        return (
          (i = t.lanes = 536870912),
          ko(e, t, l !== null ? l.baseLanes | a : a, a, i)
        );
    } else
      l !== null
        ? (rl(t, l.cachePool), Kr(t, l), ya(), (t.memoizedState = null))
        : (e !== null && rl(t, null), es(), ya());
    return et(e, t, u, a), t.child;
  }
  function yu(e, t) {
    return (
      (e !== null && e.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      t.sibling
    );
  }
  function ko(e, t, a, i, u) {
    var l = Jn();
    return (
      (l = l === null ? null : { parent: Qe._currentValue, pool: l }),
      (t.memoizedState = { baseLanes: a, cachePool: l }),
      e !== null && rl(t, null),
      es(),
      Jr(t),
      e !== null && qi(e, t, i, !0),
      (t.childLanes = u),
      null
    );
  }
  function El(e, t) {
    return (
      (t = Nl({ mode: t.mode, children: t.children }, e.mode)),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function Ko(e, t, a) {
    return (
      $a(t, e.child, null, a),
      (e = El(t, t.pendingProps)),
      (e.flags |= 2),
      bt(t),
      (t.memoizedState = null),
      e
    );
  }
  function c0(e, t, a) {
    var i = t.pendingProps,
      u = (t.flags & 128) !== 0;
    if (((t.flags &= -129), e === null)) {
      if (me) {
        if (i.mode === "hidden")
          return (e = El(t, i)), (t.lanes = 536870912), yu(null, e);
        if (
          (as(t),
          (e = De)
            ? ((e = nf(e, Nt)),
              (e = e !== null && e.data === "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: ma !== null ? { id: Ht, overflow: Lt } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = Dr(e)),
                (a.return = t),
                (t.child = a),
                (Ie = t),
                (De = null)))
            : (e = null),
          e === null)
        )
          throw da(t);
        return (t.lanes = 536870912), null;
      }
      return El(t, i);
    }
    var l = e.memoizedState;
    if (l !== null) {
      var n = l.dehydrated;
      if ((as(t), u))
        if (t.flags & 256) (t.flags &= -257), (t = Ko(e, t, a));
        else if (t.memoizedState !== null)
          (t.child = e.child), (t.flags |= 128), (t = null);
        else throw Error(f(558));
      else if (
        (Ze || qi(e, t, a, !1), (u = (a & e.childLanes) !== 0), Ze || u)
      ) {
        if (
          ((i = ze),
          i !== null && ((n = Hc(i, a)), n !== 0 && n !== l.retryLane))
        )
          throw ((l.retryLane = n), Qa(e, n), mt(i, e, n), As);
        Hl(), (t = Ko(e, t, a));
      } else
        (e = l.treeContext),
          (De = Dt(n.nextSibling)),
          (Ie = t),
          (me = !0),
          (fa = null),
          (Nt = !1),
          e !== null && Cr(t, e),
          (t = El(t, i)),
          (t.flags |= 4096);
      return t;
    }
    return (
      (e = Zt(e.child, { mode: i.mode, children: i.children })),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function zl(e, t) {
    var a = t.ref;
    if (a === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object") throw Error(f(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function Ts(e, t, a, i, u) {
    return (
      ka(t),
      (a = us(e, t, a, i, void 0, u)),
      (i = ls()),
      e !== null && !Ze
        ? (ns(e, t, u), $t(e, t, u))
        : (me && i && Gn(t), (t.flags |= 1), et(e, t, a, u), t.child)
    );
  }
  function Jo(e, t, a, i, u, l) {
    return (
      ka(t),
      (t.updateQueue = null),
      (a = $r(t, i, a, u)),
      Wr(e),
      (i = ls()),
      e !== null && !Ze
        ? (ns(e, t, l), $t(e, t, l))
        : (me && i && Gn(t), (t.flags |= 1), et(e, t, a, l), t.child)
    );
  }
  function Wo(e, t, a, i, u) {
    if ((ka(t), t.stateNode === null)) {
      var l = gi,
        n = a.contextType;
      typeof n == "object" && n !== null && (l = Pe(n)),
        (l = new a(i, l)),
        (t.memoizedState =
          l.state !== null && l.state !== void 0 ? l.state : null),
        (l.updater = qs),
        (t.stateNode = l),
        (l._reactInternals = t),
        (l = t.stateNode),
        (l.props = i),
        (l.state = t.memoizedState),
        (l.refs = {}),
        $n(t),
        (n = a.contextType),
        (l.context = typeof n == "object" && n !== null ? Pe(n) : gi),
        (l.state = t.memoizedState),
        (n = a.getDerivedStateFromProps),
        typeof n == "function" && (xs(t, a, n, i), (l.state = t.memoizedState)),
        typeof a.getDerivedStateFromProps == "function" ||
          typeof l.getSnapshotBeforeUpdate == "function" ||
          (typeof l.UNSAFE_componentWillMount != "function" &&
            typeof l.componentWillMount != "function") ||
          ((n = l.state),
          typeof l.componentWillMount == "function" && l.componentWillMount(),
          typeof l.UNSAFE_componentWillMount == "function" &&
            l.UNSAFE_componentWillMount(),
          n !== l.state && qs.enqueueReplaceState(l, l.state, null),
          pu(t, i, l, u),
          du(),
          (l.state = t.memoizedState)),
        typeof l.componentDidMount == "function" && (t.flags |= 4194308),
        (i = !0);
    } else if (e === null) {
      l = t.stateNode;
      var s = t.memoizedProps,
        c = Ia(a, s);
      l.props = c;
      var v = l.context,
        x = a.contextType;
      (n = gi), typeof x == "object" && x !== null && (n = Pe(x));
      var A = a.getDerivedStateFromProps;
      (x =
        typeof A == "function" ||
        typeof l.getSnapshotBeforeUpdate == "function"),
        (s = t.pendingProps !== s),
        x ||
          (typeof l.UNSAFE_componentWillReceiveProps != "function" &&
            typeof l.componentWillReceiveProps != "function") ||
          ((s || v !== n) && Ro(t, l, i, n)),
        (va = !1);
      var g = t.memoizedState;
      (l.state = g),
        pu(t, i, l, u),
        du(),
        (v = t.memoizedState),
        s || g !== v || va
          ? (typeof A == "function" && (xs(t, a, A, i), (v = t.memoizedState)),
            (c = va || Uo(t, a, c, i, g, v, n))
              ? (x ||
                  (typeof l.UNSAFE_componentWillMount != "function" &&
                    typeof l.componentWillMount != "function") ||
                  (typeof l.componentWillMount == "function" &&
                    l.componentWillMount(),
                  typeof l.UNSAFE_componentWillMount == "function" &&
                    l.UNSAFE_componentWillMount()),
                typeof l.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof l.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = i),
                (t.memoizedState = v)),
            (l.props = i),
            (l.state = v),
            (l.context = n),
            (i = c))
          : (typeof l.componentDidMount == "function" && (t.flags |= 4194308),
            (i = !1));
    } else {
      (l = t.stateNode),
        Fn(e, t),
        (n = t.memoizedProps),
        (x = Ia(a, n)),
        (l.props = x),
        (A = t.pendingProps),
        (g = l.context),
        (v = a.contextType),
        (c = gi),
        typeof v == "object" && v !== null && (c = Pe(v)),
        (s = a.getDerivedStateFromProps),
        (v =
          typeof s == "function" ||
          typeof l.getSnapshotBeforeUpdate == "function") ||
          (typeof l.UNSAFE_componentWillReceiveProps != "function" &&
            typeof l.componentWillReceiveProps != "function") ||
          ((n !== A || g !== c) && Ro(t, l, i, c)),
        (va = !1),
        (g = t.memoizedState),
        (l.state = g),
        pu(t, i, l, u),
        du();
      var h = t.memoizedState;
      n !== A ||
      g !== h ||
      va ||
      (e !== null && e.dependencies !== null && sl(e.dependencies))
        ? (typeof s == "function" && (xs(t, a, s, i), (h = t.memoizedState)),
          (x =
            va ||
            Uo(t, a, x, i, g, h, c) ||
            (e !== null && e.dependencies !== null && sl(e.dependencies)))
            ? (v ||
                (typeof l.UNSAFE_componentWillUpdate != "function" &&
                  typeof l.componentWillUpdate != "function") ||
                (typeof l.componentWillUpdate == "function" &&
                  l.componentWillUpdate(i, h, c),
                typeof l.UNSAFE_componentWillUpdate == "function" &&
                  l.UNSAFE_componentWillUpdate(i, h, c)),
              typeof l.componentDidUpdate == "function" && (t.flags |= 4),
              typeof l.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof l.componentDidUpdate != "function" ||
                (n === e.memoizedProps && g === e.memoizedState) ||
                (t.flags |= 4),
              typeof l.getSnapshotBeforeUpdate != "function" ||
                (n === e.memoizedProps && g === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = i),
              (t.memoizedState = h)),
          (l.props = i),
          (l.state = h),
          (l.context = c),
          (i = x))
        : (typeof l.componentDidUpdate != "function" ||
            (n === e.memoizedProps && g === e.memoizedState) ||
            (t.flags |= 4),
          typeof l.getSnapshotBeforeUpdate != "function" ||
            (n === e.memoizedProps && g === e.memoizedState) ||
            (t.flags |= 1024),
          (i = !1));
    }
    return (
      (l = i),
      zl(e, t),
      (i = (t.flags & 128) !== 0),
      l || i
        ? ((l = t.stateNode),
          (a =
            i && typeof a.getDerivedStateFromError != "function"
              ? null
              : l.render()),
          (t.flags |= 1),
          e !== null && i
            ? ((t.child = $a(t, e.child, null, u)),
              (t.child = $a(t, null, a, u)))
            : et(e, t, a, u),
          (t.memoizedState = l.state),
          (e = t.child))
        : (e = $t(e, t, u)),
      e
    );
  }
  function $o(e, t, a, i) {
    return Za(), (t.flags |= 256), et(e, t, a, i), t.child;
  }
  var Es = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function zs(e) {
    return { baseLanes: e, cachePool: Br() };
  }
  function Ns(e, t, a) {
    return (e = e !== null ? e.childLanes & ~a : 0), t && (e |= ht), e;
  }
  function Fo(e, t, a) {
    var i = t.pendingProps,
      u = !1,
      l = (t.flags & 128) !== 0,
      n;
    if (
      ((n = l) ||
        (n =
          e !== null && e.memoizedState === null ? !1 : (Ge.current & 2) !== 0),
      n && ((u = !0), (t.flags &= -129)),
      (n = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (me) {
        if (
          (u ? ha(t) : ya(),
          (e = De)
            ? ((e = nf(e, Nt)),
              (e = e !== null && e.data !== "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: ma !== null ? { id: Ht, overflow: Lt } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = Dr(e)),
                (a.return = t),
                (t.child = a),
                (Ie = t),
                (De = null)))
            : (e = null),
          e === null)
        )
          throw da(t);
        return rc(e) ? (t.lanes = 32) : (t.lanes = 536870912), null;
      }
      var s = i.children;
      return (
        (i = i.fallback),
        u
          ? (ya(),
            (u = t.mode),
            (s = Nl({ mode: "hidden", children: s }, u)),
            (i = Xa(i, u, a, null)),
            (s.return = t),
            (i.return = t),
            (s.sibling = i),
            (t.child = s),
            (i = t.child),
            (i.memoizedState = zs(a)),
            (i.childLanes = Ns(e, n, a)),
            (t.memoizedState = Es),
            yu(null, i))
          : (ha(t), Ms(t, s))
      );
    }
    var c = e.memoizedState;
    if (c !== null && ((s = c.dehydrated), s !== null)) {
      if (l)
        t.flags & 256
          ? (ha(t), (t.flags &= -257), (t = Ds(e, t, a)))
          : t.memoizedState !== null
            ? (ya(), (t.child = e.child), (t.flags |= 128), (t = null))
            : (ya(),
              (s = i.fallback),
              (u = t.mode),
              (i = Nl({ mode: "visible", children: i.children }, u)),
              (s = Xa(s, u, a, null)),
              (s.flags |= 2),
              (i.return = t),
              (s.return = t),
              (i.sibling = s),
              (t.child = i),
              $a(t, e.child, null, a),
              (i = t.child),
              (i.memoizedState = zs(a)),
              (i.childLanes = Ns(e, n, a)),
              (t.memoizedState = Es),
              (t = yu(null, i)));
      else if ((ha(t), rc(s))) {
        if (((n = s.nextSibling && s.nextSibling.dataset), n)) var v = n.dgst;
        (n = v),
          (i = Error(f(419))),
          (i.stack = ""),
          (i.digest = n),
          su({ value: i, source: null, stack: null }),
          (t = Ds(e, t, a));
      } else if (
        (Ze || qi(e, t, a, !1), (n = (a & e.childLanes) !== 0), Ze || n)
      ) {
        if (
          ((n = ze),
          n !== null && ((i = Hc(n, a)), i !== 0 && i !== c.retryLane))
        )
          throw ((c.retryLane = i), Qa(e, i), mt(n, e, i), As);
        cc(s) || Hl(), (t = Ds(e, t, a));
      } else
        cc(s)
          ? ((t.flags |= 192), (t.child = e.child), (t = null))
          : ((e = c.treeContext),
            (De = Dt(s.nextSibling)),
            (Ie = t),
            (me = !0),
            (fa = null),
            (Nt = !1),
            e !== null && Cr(t, e),
            (t = Ms(t, i.children)),
            (t.flags |= 4096));
      return t;
    }
    return u
      ? (ya(),
        (s = i.fallback),
        (u = t.mode),
        (c = e.child),
        (v = c.sibling),
        (i = Zt(c, { mode: "hidden", children: i.children })),
        (i.subtreeFlags = c.subtreeFlags & 65011712),
        v !== null ? (s = Zt(v, s)) : ((s = Xa(s, u, a, null)), (s.flags |= 2)),
        (s.return = t),
        (i.return = t),
        (i.sibling = s),
        (t.child = i),
        yu(null, i),
        (i = t.child),
        (s = e.child.memoizedState),
        s === null
          ? (s = zs(a))
          : ((u = s.cachePool),
            u !== null
              ? ((c = Qe._currentValue),
                (u = u.parent !== c ? { parent: c, pool: c } : u))
              : (u = Br()),
            (s = { baseLanes: s.baseLanes | a, cachePool: u })),
        (i.memoizedState = s),
        (i.childLanes = Ns(e, n, a)),
        (t.memoizedState = Es),
        yu(e.child, i))
      : (ha(t),
        (a = e.child),
        (e = a.sibling),
        (a = Zt(a, { mode: "visible", children: i.children })),
        (a.return = t),
        (a.sibling = null),
        e !== null &&
          ((n = t.deletions),
          n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
        (t.child = a),
        (t.memoizedState = null),
        a);
  }
  function Ms(e, t) {
    return (
      (t = Nl({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function Nl(e, t) {
    return (e = pt(22, e, null, t)), (e.lanes = 0), e;
  }
  function Ds(e, t, a) {
    return (
      $a(t, e.child, null, a),
      (e = Ms(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function Io(e, t, a) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), Zn(e.return, t, a);
  }
  function Os(e, t, a, i, u, l) {
    var n = e.memoizedState;
    n === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: i,
          tail: a,
          tailMode: u,
          treeForkCount: l,
        })
      : ((n.isBackwards = t),
        (n.rendering = null),
        (n.renderingStartTime = 0),
        (n.last = i),
        (n.tail = a),
        (n.tailMode = u),
        (n.treeForkCount = l));
  }
  function Po(e, t, a) {
    var i = t.pendingProps,
      u = i.revealOrder,
      l = i.tail;
    i = i.children;
    var n = Ge.current,
      s = (n & 2) !== 0;
    if (
      (s ? ((n = (n & 1) | 2), (t.flags |= 128)) : (n &= 1),
      D(Ge, n),
      et(e, t, i, a),
      (i = me ? nu : 0),
      !s && e !== null && (e.flags & 128) !== 0)
    )
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Io(e, a, t);
        else if (e.tag === 19) Io(e, a, t);
        else if (e.child !== null) {
          (e.child.return = e), (e = e.child);
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    switch (u) {
      case "forwards":
        for (a = t.child, u = null; a !== null; )
          (e = a.alternate),
            e !== null && vl(e) === null && (u = a),
            (a = a.sibling);
        (a = u),
          a === null
            ? ((u = t.child), (t.child = null))
            : ((u = a.sibling), (a.sibling = null)),
          Os(t, !1, u, a, l, i);
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, u = t.child, t.child = null; u !== null; ) {
          if (((e = u.alternate), e !== null && vl(e) === null)) {
            t.child = u;
            break;
          }
          (e = u.sibling), (u.sibling = a), (a = u), (u = e);
        }
        Os(t, !0, a, null, l, i);
        break;
      case "together":
        Os(t, !1, null, null, void 0, i);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function $t(e, t, a) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (Sa |= t.lanes),
      (a & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((qi(e, t, a, !1), (a & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(f(153));
    if (t.child !== null) {
      for (
        e = t.child, a = Zt(e, e.pendingProps), t.child = a, a.return = t;
        e.sibling !== null;

      )
        (e = e.sibling),
          (a = a.sibling = Zt(e, e.pendingProps)),
          (a.return = t);
      a.sibling = null;
    }
    return t.child;
  }
  function js(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && sl(e)));
  }
  function r0(e, t, a) {
    switch (t.tag) {
      case 3:
        we(t, t.stateNode.containerInfo),
          pa(t, Qe, e.memoizedState.cache),
          Za();
        break;
      case 27:
      case 5:
        la(t);
        break;
      case 4:
        we(t, t.stateNode.containerInfo);
        break;
      case 10:
        pa(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return (t.flags |= 128), as(t), null;
        break;
      case 13:
        var i = t.memoizedState;
        if (i !== null)
          return i.dehydrated !== null
            ? (ha(t), (t.flags |= 128), null)
            : (a & t.child.childLanes) !== 0
              ? Fo(e, t, a)
              : (ha(t), (e = $t(e, t, a)), e !== null ? e.sibling : null);
        ha(t);
        break;
      case 19:
        var u = (e.flags & 128) !== 0;
        if (
          ((i = (a & t.childLanes) !== 0),
          i || (qi(e, t, a, !1), (i = (a & t.childLanes) !== 0)),
          u)
        ) {
          if (i) return Po(e, t, a);
          t.flags |= 128;
        }
        if (
          ((u = t.memoizedState),
          u !== null &&
            ((u.rendering = null), (u.tail = null), (u.lastEffect = null)),
          D(Ge, Ge.current),
          i)
        )
          break;
        return null;
      case 22:
        return (t.lanes = 0), Vo(e, t, a, t.pendingProps);
      case 24:
        pa(t, Qe, e.memoizedState.cache);
    }
    return $t(e, t, a);
  }
  function em(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) Ze = !0;
      else {
        if (!js(e, a) && (t.flags & 128) === 0) return (Ze = !1), r0(e, t, a);
        Ze = (e.flags & 131072) !== 0;
      }
    else (Ze = !1), me && (t.flags & 1048576) !== 0 && jr(t, nu, t.index);
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          var i = t.pendingProps;
          if (((e = Ja(t.elementType)), (t.type = e), typeof e == "function"))
            Hn(e)
              ? ((i = Ia(e, i)), (t.tag = 1), (t = Wo(null, t, e, i, a)))
              : ((t.tag = 0), (t = Ts(null, t, e, i, a)));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === Y) {
                (t.tag = 11), (t = Qo(null, t, e, i, a));
                break e;
              } else if (u === E) {
                (t.tag = 14), (t = Xo(null, t, e, i, a));
                break e;
              }
            }
            throw ((t = $e(e) || e), Error(f(306, t, "")));
          }
        }
        return t;
      case 0:
        return Ts(e, t, t.type, t.pendingProps, a);
      case 1:
        return (i = t.type), (u = Ia(i, t.pendingProps)), Wo(e, t, i, u, a);
      case 3:
        e: {
          if ((we(t, t.stateNode.containerInfo), e === null))
            throw Error(f(387));
          i = t.pendingProps;
          var l = t.memoizedState;
          (u = l.element), Fn(e, t), pu(t, i, null, a);
          var n = t.memoizedState;
          if (
            ((i = n.cache),
            pa(t, Qe, i),
            i !== l.cache && Vn(t, [Qe], a, !0),
            du(),
            (i = n.element),
            l.isDehydrated)
          )
            if (
              ((l = { element: i, isDehydrated: !1, cache: n.cache }),
              (t.updateQueue.baseState = l),
              (t.memoizedState = l),
              t.flags & 256)
            ) {
              t = $o(e, t, i, a);
              break e;
            } else if (i !== u) {
              (u = Tt(Error(f(424)), t)), su(u), (t = $o(e, t, i, a));
              break e;
            } else {
              switch (((e = t.stateNode.containerInfo), e.nodeType)) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (
                De = Dt(e.firstChild),
                  Ie = t,
                  me = !0,
                  fa = null,
                  Nt = !0,
                  a = Zr(t, null, i, a),
                  t.child = a;
                a;

              )
                (a.flags = (a.flags & -3) | 4096), (a = a.sibling);
            }
          else {
            if ((Za(), i === u)) {
              t = $t(e, t, a);
              break e;
            }
            et(e, t, i, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          zl(e, t),
          e === null
            ? (a = ff(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = a)
              : me ||
                ((a = t.type),
                (e = t.pendingProps),
                (i = Xl(ue.current).createElement(a)),
                (i[Fe] = t),
                (i[lt] = e),
                tt(i, a, e),
                Je(i),
                (t.stateNode = i))
            : (t.memoizedState = ff(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState,
              )),
          null
        );
      case 27:
        return (
          la(t),
          e === null &&
            me &&
            ((i = t.stateNode = rf(t.type, t.pendingProps, ue.current)),
            (Ie = t),
            (Nt = !0),
            (u = De),
            Na(t.type) ? ((oc = u), (De = Dt(i.firstChild))) : (De = u)),
          et(e, t, t.pendingProps.children, a),
          zl(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            me &&
            ((u = i = De) &&
              ((i = G0(i, t.type, t.pendingProps, Nt)),
              i !== null
                ? ((t.stateNode = i),
                  (Ie = t),
                  (De = Dt(i.firstChild)),
                  (Nt = !1),
                  (u = !0))
                : (u = !1)),
            u || da(t)),
          la(t),
          (u = t.type),
          (l = t.pendingProps),
          (n = e !== null ? e.memoizedProps : null),
          (i = l.children),
          lc(u, l) ? (i = null) : n !== null && lc(u, n) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((u = us(e, t, e0, null, null, a)), (Uu._currentValue = u)),
          zl(e, t),
          et(e, t, i, a),
          t.child
        );
      case 6:
        return (
          e === null &&
            me &&
            ((e = a = De) &&
              ((a = Y0(a, t.pendingProps, Nt)),
              a !== null
                ? ((t.stateNode = a), (Ie = t), (De = null), (e = !0))
                : (e = !1)),
            e || da(t)),
          null
        );
      case 13:
        return Fo(e, t, a);
      case 4:
        return (
          we(t, t.stateNode.containerInfo),
          (i = t.pendingProps),
          e === null ? (t.child = $a(t, null, i, a)) : et(e, t, i, a),
          t.child
        );
      case 11:
        return Qo(e, t, t.type, t.pendingProps, a);
      case 7:
        return et(e, t, t.pendingProps, a), t.child;
      case 8:
        return et(e, t, t.pendingProps.children, a), t.child;
      case 12:
        return et(e, t, t.pendingProps.children, a), t.child;
      case 10:
        return (
          (i = t.pendingProps),
          pa(t, t.type, i.value),
          et(e, t, i.children, a),
          t.child
        );
      case 9:
        return (
          (u = t.type._context),
          (i = t.pendingProps.children),
          ka(t),
          (u = Pe(u)),
          (i = i(u)),
          (t.flags |= 1),
          et(e, t, i, a),
          t.child
        );
      case 14:
        return Xo(e, t, t.type, t.pendingProps, a);
      case 15:
        return Zo(e, t, t.type, t.pendingProps, a);
      case 19:
        return Po(e, t, a);
      case 31:
        return c0(e, t, a);
      case 22:
        return Vo(e, t, a, t.pendingProps);
      case 24:
        return (
          ka(t),
          (i = Pe(Qe)),
          e === null
            ? ((u = Jn()),
              u === null &&
                ((u = ze),
                (l = kn()),
                (u.pooledCache = l),
                l.refCount++,
                l !== null && (u.pooledCacheLanes |= a),
                (u = l)),
              (t.memoizedState = { parent: i, cache: u }),
              $n(t),
              pa(t, Qe, u))
            : ((e.lanes & a) !== 0 && (Fn(e, t), pu(t, null, null, a), du()),
              (u = e.memoizedState),
              (l = t.memoizedState),
              u.parent !== i
                ? ((u = { parent: i, cache: i }),
                  (t.memoizedState = u),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = u),
                  pa(t, Qe, i))
                : ((i = l.cache),
                  pa(t, Qe, i),
                  i !== u.cache && Vn(t, [Qe], a, !0))),
          et(e, t, t.pendingProps.children, a),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(f(156, t.tag));
  }
  function Ft(e) {
    e.flags |= 4;
  }
  function Cs(e, t, a, i, u) {
    if (((t = (e.mode & 32) !== 0) && (t = !1), t)) {
      if (((e.flags |= 16777216), (u & 335544128) === u))
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Nm()) e.flags |= 8192;
        else throw ((Wa = ml), Wn);
    } else e.flags &= -16777217;
  }
  function tm(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !gf(t)))
      if (Nm()) e.flags |= 8192;
      else throw ((Wa = ml), Wn);
  }
  function Ml(e, t) {
    t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? _c() : 536870912), (e.lanes |= t), (_i |= t));
  }
  function xu(e, t) {
    if (!me)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var a = null; t !== null; )
            t.alternate !== null && (a = t), (t = t.sibling);
          a === null ? (e.tail = null) : (a.sibling = null);
          break;
        case "collapsed":
          a = e.tail;
          for (var i = null; a !== null; )
            a.alternate !== null && (i = a), (a = a.sibling);
          i === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (i.sibling = null);
      }
  }
  function Oe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      a = 0,
      i = 0;
    if (t)
      for (var u = e.child; u !== null; )
        (a |= u.lanes | u.childLanes),
          (i |= u.subtreeFlags & 65011712),
          (i |= u.flags & 65011712),
          (u.return = e),
          (u = u.sibling);
    else
      for (u = e.child; u !== null; )
        (a |= u.lanes | u.childLanes),
          (i |= u.subtreeFlags),
          (i |= u.flags),
          (u.return = e),
          (u = u.sibling);
    return (e.subtreeFlags |= i), (e.childLanes = a), t;
  }
  function o0(e, t, a) {
    var i = t.pendingProps;
    switch ((Yn(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Oe(t), null;
      case 1:
        return Oe(t), null;
      case 3:
        return (
          (a = t.stateNode),
          (i = null),
          e !== null && (i = e.memoizedState.cache),
          t.memoizedState.cache !== i && (t.flags |= 2048),
          Kt(Qe),
          je(),
          a.pendingContext &&
            ((a.context = a.pendingContext), (a.pendingContext = null)),
          (e === null || e.child === null) &&
            (xi(t)
              ? Ft(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), Qn())),
          Oe(t),
          null
        );
      case 26:
        var u = t.type,
          l = t.memoizedState;
        return (
          e === null
            ? (Ft(t),
              l !== null ? (Oe(t), tm(t, l)) : (Oe(t), Cs(t, u, null, i, a)))
            : l
              ? l !== e.memoizedState
                ? (Ft(t), Oe(t), tm(t, l))
                : (Oe(t), (t.flags &= -16777217))
              : ((e = e.memoizedProps),
                e !== i && Ft(t),
                Oe(t),
                Cs(t, u, e, i, a)),
          null
        );
      case 27:
        if (
          (Ut(t),
          (a = ue.current),
          (u = t.type),
          e !== null && t.stateNode != null)
        )
          e.memoizedProps !== i && Ft(t);
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(f(166));
            return Oe(t), null;
          }
          (e = C.current),
            xi(t) ? _r(t) : ((e = rf(u, i, a)), (t.stateNode = e), Ft(t));
        }
        return Oe(t), null;
      case 5:
        if ((Ut(t), (u = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== i && Ft(t);
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(f(166));
            return Oe(t), null;
          }
          if (((l = C.current), xi(t))) _r(t);
          else {
            var n = Xl(ue.current);
            switch (l) {
              case 1:
                l = n.createElementNS("http://www.w3.org/2000/svg", u);
                break;
              case 2:
                l = n.createElementNS("http://www.w3.org/1998/Math/MathML", u);
                break;
              default:
                switch (u) {
                  case "svg":
                    l = n.createElementNS("http://www.w3.org/2000/svg", u);
                    break;
                  case "math":
                    l = n.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u,
                    );
                    break;
                  case "script":
                    (l = n.createElement("div")),
                      (l.innerHTML = "<script></script>"),
                      (l = l.removeChild(l.firstChild));
                    break;
                  case "select":
                    (l =
                      typeof i.is == "string"
                        ? n.createElement("select", { is: i.is })
                        : n.createElement("select")),
                      i.multiple
                        ? (l.multiple = !0)
                        : i.size && (l.size = i.size);
                    break;
                  default:
                    l =
                      typeof i.is == "string"
                        ? n.createElement(u, { is: i.is })
                        : n.createElement(u);
                }
            }
            (l[Fe] = t), (l[lt] = i);
            e: for (n = t.child; n !== null; ) {
              if (n.tag === 5 || n.tag === 6) l.appendChild(n.stateNode);
              else if (n.tag !== 4 && n.tag !== 27 && n.child !== null) {
                (n.child.return = n), (n = n.child);
                continue;
              }
              if (n === t) break e;
              for (; n.sibling === null; ) {
                if (n.return === null || n.return === t) break e;
                n = n.return;
              }
              (n.sibling.return = n.return), (n = n.sibling);
            }
            t.stateNode = l;
            e: switch ((tt(l, u, i), u)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                i = !!i.autoFocus;
                break e;
              case "img":
                i = !0;
                break e;
              default:
                i = !1;
            }
            i && Ft(t);
          }
        }
        return (
          Oe(t),
          Cs(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, a),
          null
        );
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== i && Ft(t);
        else {
          if (typeof i != "string" && t.stateNode === null) throw Error(f(166));
          if (((e = ue.current), xi(t))) {
            if (
              ((e = t.stateNode),
              (a = t.memoizedProps),
              (i = null),
              (u = Ie),
              u !== null)
            )
              switch (u.tag) {
                case 27:
                case 5:
                  i = u.memoizedProps;
              }
            (e[Fe] = t),
              (e = !!(
                e.nodeValue === a ||
                (i !== null && i.suppressHydrationWarning === !0) ||
                Fm(e.nodeValue, a)
              )),
              e || da(t, !0);
          } else (e = Xl(e).createTextNode(i)), (e[Fe] = t), (t.stateNode = e);
        }
        return Oe(t), null;
      case 31:
        if (((a = t.memoizedState), e === null || e.memoizedState !== null)) {
          if (((i = xi(t)), a !== null)) {
            if (e === null) {
              if (!i) throw Error(f(318));
              if (
                ((e = t.memoizedState),
                (e = e !== null ? e.dehydrated : null),
                !e)
              )
                throw Error(f(557));
              e[Fe] = t;
            } else
              Za(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4);
            Oe(t), (e = !1);
          } else
            (a = Qn()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = a),
              (e = !0);
          if (!e) return t.flags & 256 ? (bt(t), t) : (bt(t), null);
          if ((t.flags & 128) !== 0) throw Error(f(558));
        }
        return Oe(t), null;
      case 13:
        if (
          ((i = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((u = xi(t)), i !== null && i.dehydrated !== null)) {
            if (e === null) {
              if (!u) throw Error(f(318));
              if (
                ((u = t.memoizedState),
                (u = u !== null ? u.dehydrated : null),
                !u)
              )
                throw Error(f(317));
              u[Fe] = t;
            } else
              Za(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4);
            Oe(t), (u = !1);
          } else
            (u = Qn()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = u),
              (u = !0);
          if (!u) return t.flags & 256 ? (bt(t), t) : (bt(t), null);
        }
        return (
          bt(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = a), t)
            : ((a = i !== null),
              (e = e !== null && e.memoizedState !== null),
              a &&
                ((i = t.child),
                (u = null),
                i.alternate !== null &&
                  i.alternate.memoizedState !== null &&
                  i.alternate.memoizedState.cachePool !== null &&
                  (u = i.alternate.memoizedState.cachePool.pool),
                (l = null),
                i.memoizedState !== null &&
                  i.memoizedState.cachePool !== null &&
                  (l = i.memoizedState.cachePool.pool),
                l !== u && (i.flags |= 2048)),
              a !== e && a && (t.child.flags |= 8192),
              Ml(t, t.updateQueue),
              Oe(t),
              null)
        );
      case 4:
        return je(), e === null && ec(t.stateNode.containerInfo), Oe(t), null;
      case 10:
        return Kt(t.type), Oe(t), null;
      case 19:
        if ((S(Ge), (i = t.memoizedState), i === null)) return Oe(t), null;
        if (((u = (t.flags & 128) !== 0), (l = i.rendering), l === null))
          if (u) xu(i, !1);
          else {
            if (He !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null; ) {
                if (((l = vl(e)), l !== null)) {
                  for (
                    t.flags |= 128,
                      xu(i, !1),
                      e = l.updateQueue,
                      t.updateQueue = e,
                      Ml(t, e),
                      t.subtreeFlags = 0,
                      e = a,
                      a = t.child;
                    a !== null;

                  )
                    Mr(a, e), (a = a.sibling);
                  return (
                    D(Ge, (Ge.current & 1) | 2),
                    me && Vt(t, i.treeForkCount),
                    t.child
                  );
                }
                e = e.sibling;
              }
            i.tail !== null &&
              it() > _l &&
              ((t.flags |= 128), (u = !0), xu(i, !1), (t.lanes = 4194304));
          }
        else {
          if (!u)
            if (((e = vl(l)), e !== null)) {
              if (
                ((t.flags |= 128),
                (u = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                Ml(t, e),
                xu(i, !0),
                i.tail === null &&
                  i.tailMode === "hidden" &&
                  !l.alternate &&
                  !me)
              )
                return Oe(t), null;
            } else
              2 * it() - i.renderingStartTime > _l &&
                a !== 536870912 &&
                ((t.flags |= 128), (u = !0), xu(i, !1), (t.lanes = 4194304));
          i.isBackwards
            ? ((l.sibling = t.child), (t.child = l))
            : ((e = i.last),
              e !== null ? (e.sibling = l) : (t.child = l),
              (i.last = l));
        }
        return i.tail !== null
          ? ((e = i.tail),
            (i.rendering = e),
            (i.tail = e.sibling),
            (i.renderingStartTime = it()),
            (e.sibling = null),
            (a = Ge.current),
            D(Ge, u ? (a & 1) | 2 : a & 1),
            me && Vt(t, i.treeForkCount),
            e)
          : (Oe(t), null);
      case 22:
      case 23:
        return (
          bt(t),
          ts(),
          (i = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== i && (t.flags |= 8192)
            : i && (t.flags |= 8192),
          i
            ? (a & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (Oe(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : Oe(t),
          (a = t.updateQueue),
          a !== null && Ml(t, a.retryQueue),
          (a = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (a = e.memoizedState.cachePool.pool),
          (i = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (i = t.memoizedState.cachePool.pool),
          i !== a && (t.flags |= 2048),
          e !== null && S(Ka),
          null
        );
      case 24:
        return (
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          Kt(Qe),
          Oe(t),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(f(156, t.tag));
  }
  function m0(e, t) {
    switch ((Yn(t), t.tag)) {
      case 1:
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Kt(Qe),
          je(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return Ut(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if ((bt(t), t.alternate === null)) throw Error(f(340));
          Za();
        }
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 13:
        if (
          (bt(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(f(340));
          Za();
        }
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return S(Ge), null;
      case 4:
        return je(), null;
      case 10:
        return Kt(t.type), null;
      case 22:
      case 23:
        return (
          bt(t),
          ts(),
          e !== null && S(Ka),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return Kt(Qe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function am(e, t) {
    switch ((Yn(t), t.tag)) {
      case 3:
        Kt(Qe), je();
        break;
      case 26:
      case 27:
      case 5:
        Ut(t);
        break;
      case 4:
        je();
        break;
      case 31:
        t.memoizedState !== null && bt(t);
        break;
      case 13:
        bt(t);
        break;
      case 19:
        S(Ge);
        break;
      case 10:
        Kt(t.type);
        break;
      case 22:
      case 23:
        bt(t), ts(), e !== null && S(Ka);
        break;
      case 24:
        Kt(Qe);
    }
  }
  function qu(e, t) {
    try {
      var a = t.updateQueue,
        i = a !== null ? a.lastEffect : null;
      if (i !== null) {
        var u = i.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            i = void 0;
            var l = a.create,
              n = a.inst;
            (i = l()), (n.destroy = i);
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (s) {
      Se(t, t.return, s);
    }
  }
  function xa(e, t, a) {
    try {
      var i = t.updateQueue,
        u = i !== null ? i.lastEffect : null;
      if (u !== null) {
        var l = u.next;
        i = l;
        do {
          if ((i.tag & e) === e) {
            var n = i.inst,
              s = n.destroy;
            if (s !== void 0) {
              (n.destroy = void 0), (u = t);
              var c = a,
                v = s;
              try {
                v();
              } catch (x) {
                Se(u, c, x);
              }
            }
          }
          i = i.next;
        } while (i !== l);
      }
    } catch (x) {
      Se(t, t.return, x);
    }
  }
  function im(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        kr(t, a);
      } catch (i) {
        Se(e, e.return, i);
      }
    }
  }
  function um(e, t, a) {
    (a.props = Ia(e.type, e.memoizedProps)), (a.state = e.memoizedState);
    try {
      a.componentWillUnmount();
    } catch (i) {
      Se(e, t, i);
    }
  }
  function Su(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var i = e.stateNode;
            break;
          case 30:
            i = e.stateNode;
            break;
          default:
            i = e.stateNode;
        }
        typeof a == "function" ? (e.refCleanup = a(i)) : (a.current = i);
      }
    } catch (u) {
      Se(e, t, u);
    }
  }
  function Bt(e, t) {
    var a = e.ref,
      i = e.refCleanup;
    if (a !== null)
      if (typeof i == "function")
        try {
          i();
        } catch (u) {
          Se(e, t, u);
        } finally {
          (e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (u) {
          Se(e, t, u);
        }
      else a.current = null;
  }
  function lm(e) {
    var t = e.type,
      a = e.memoizedProps,
      i = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && i.focus();
          break e;
        case "img":
          a.src ? (i.src = a.src) : a.srcSet && (i.srcset = a.srcSet);
      }
    } catch (u) {
      Se(e, e.return, u);
    }
  }
  function _s(e, t, a) {
    try {
      var i = e.stateNode;
      _0(i, e.type, a, t), (i[lt] = t);
    } catch (u) {
      Se(e, e.return, u);
    }
  }
  function nm(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && Na(e.type)) ||
      e.tag === 4
    );
  }
  function Us(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || nm(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

      ) {
        if (
          (e.tag === 27 && Na(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        (e.child.return = e), (e = e.child);
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Rs(e, t, a) {
    var i = e.tag;
    if (i === 5 || i === 6)
      (e = e.stateNode),
        t
          ? (a.nodeType === 9
              ? a.body
              : a.nodeName === "HTML"
                ? a.ownerDocument.body
                : a
            ).insertBefore(e, t)
          : ((t =
              a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a),
            t.appendChild(e),
            (a = a._reactRootContainer),
            a != null || t.onclick !== null || (t.onclick = Qt));
    else if (
      i !== 4 &&
      (i === 27 && Na(e.type) && ((a = e.stateNode), (t = null)),
      (e = e.child),
      e !== null)
    )
      for (Rs(e, t, a), e = e.sibling; e !== null; )
        Rs(e, t, a), (e = e.sibling);
  }
  function Dl(e, t, a) {
    var i = e.tag;
    if (i === 5 || i === 6)
      (e = e.stateNode), t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (
      i !== 4 &&
      (i === 27 && Na(e.type) && (a = e.stateNode), (e = e.child), e !== null)
    )
      for (Dl(e, t, a), e = e.sibling; e !== null; )
        Dl(e, t, a), (e = e.sibling);
  }
  function sm(e) {
    var t = e.stateNode,
      a = e.memoizedProps;
    try {
      for (var i = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      tt(t, i, a), (t[Fe] = e), (t[lt] = a);
    } catch (l) {
      Se(e, e.return, l);
    }
  }
  var It = !1,
    Ve = !1,
    Hs = !1,
    cm = typeof WeakSet == "function" ? WeakSet : Set,
    We = null;
  function f0(e, t) {
    if (((e = e.containerInfo), (ic = $l), (e = yr(e)), Dn(e))) {
      if ("selectionStart" in e)
        var a = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          a = ((a = e.ownerDocument) && a.defaultView) || window;
          var i = a.getSelection && a.getSelection();
          if (i && i.rangeCount !== 0) {
            a = i.anchorNode;
            var u = i.anchorOffset,
              l = i.focusNode;
            i = i.focusOffset;
            try {
              a.nodeType, l.nodeType;
            } catch {
              a = null;
              break e;
            }
            var n = 0,
              s = -1,
              c = -1,
              v = 0,
              x = 0,
              A = e,
              g = null;
            t: for (;;) {
              for (
                var h;
                A !== a || (u !== 0 && A.nodeType !== 3) || (s = n + u),
                  A !== l || (i !== 0 && A.nodeType !== 3) || (c = n + i),
                  A.nodeType === 3 && (n += A.nodeValue.length),
                  (h = A.firstChild) !== null;

              )
                (g = A), (A = h);
              for (;;) {
                if (A === e) break t;
                if (
                  (g === a && ++v === u && (s = n),
                  g === l && ++x === i && (c = n),
                  (h = A.nextSibling) !== null)
                )
                  break;
                (A = g), (g = A.parentNode);
              }
              A = h;
            }
            a = s === -1 || c === -1 ? null : { start: s, end: c };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      uc = { focusedElem: e, selectionRange: a }, $l = !1, We = t;
      We !== null;

    )
      if (
        ((t = We), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)
      )
        (e.return = t), (We = e);
      else
        for (; We !== null; ) {
          switch (((t = We), (l = t.alternate), (e = t.flags), t.tag)) {
            case 0:
              if (
                (e & 4) !== 0 &&
                ((e = t.updateQueue),
                (e = e !== null ? e.events : null),
                e !== null)
              )
                for (a = 0; a < e.length; a++)
                  (u = e[a]), (u.ref.impl = u.nextImpl);
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && l !== null) {
                (e = void 0),
                  (a = t),
                  (u = l.memoizedProps),
                  (l = l.memoizedState),
                  (i = a.stateNode);
                try {
                  var U = Ia(a.type, u);
                  (e = i.getSnapshotBeforeUpdate(U, l)),
                    (i.__reactInternalSnapshotBeforeUpdate = e);
                } catch (k) {
                  Se(a, a.return, k);
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (
                  ((e = t.stateNode.containerInfo), (a = e.nodeType), a === 9)
                )
                  sc(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      sc(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(f(163));
          }
          if (((e = t.sibling), e !== null)) {
            (e.return = t.return), (We = e);
            break;
          }
          We = t.return;
        }
  }
  function rm(e, t, a) {
    var i = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        ea(e, a), i & 4 && qu(5, a);
        break;
      case 1:
        if ((ea(e, a), i & 4))
          if (((e = a.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (n) {
              Se(a, a.return, n);
            }
          else {
            var u = Ia(a.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(u, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (n) {
              Se(a, a.return, n);
            }
          }
        i & 64 && im(a), i & 512 && Su(a, a.return);
        break;
      case 3:
        if ((ea(e, a), i & 64 && ((e = a.updateQueue), e !== null))) {
          if (((t = null), a.child !== null))
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            kr(e, t);
          } catch (n) {
            Se(a, a.return, n);
          }
        }
        break;
      case 27:
        t === null && i & 4 && sm(a);
      case 26:
      case 5:
        ea(e, a), t === null && i & 4 && lm(a), i & 512 && Su(a, a.return);
        break;
      case 12:
        ea(e, a);
        break;
      case 31:
        ea(e, a), i & 4 && fm(e, a);
        break;
      case 13:
        ea(e, a),
          i & 4 && dm(e, a),
          i & 64 &&
            ((e = a.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((a = q0.bind(null, a)), w0(e, a))));
        break;
      case 22:
        if (((i = a.memoizedState !== null || It), !i)) {
          (t = (t !== null && t.memoizedState !== null) || Ve), (u = It);
          var l = Ve;
          (It = i),
            (Ve = t) && !l ? ta(e, a, (a.subtreeFlags & 8772) !== 0) : ea(e, a),
            (It = u),
            (Ve = l);
        }
        break;
      case 30:
        break;
      default:
        ea(e, a);
    }
  }
  function om(e) {
    var t = e.alternate;
    t !== null && ((e.alternate = null), om(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && fn(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null);
  }
  var Ce = null,
    st = !1;
  function Pt(e, t, a) {
    for (a = a.child; a !== null; ) mm(e, t, a), (a = a.sibling);
  }
  function mm(e, t, a) {
    if (z && typeof z.onCommitFiberUnmount == "function")
      try {
        z.onCommitFiberUnmount(Ha, a);
      } catch {}
    switch (a.tag) {
      case 26:
        Ve || Bt(a, t),
          Pt(e, t, a),
          a.memoizedState
            ? a.memoizedState.count--
            : a.stateNode && ((a = a.stateNode), a.parentNode.removeChild(a));
        break;
      case 27:
        Ve || Bt(a, t);
        var i = Ce,
          u = st;
        Na(a.type) && ((Ce = a.stateNode), (st = !1)),
          Pt(e, t, a),
          ju(a.stateNode),
          (Ce = i),
          (st = u);
        break;
      case 5:
        Ve || Bt(a, t);
      case 6:
        if (
          ((i = Ce),
          (u = st),
          (Ce = null),
          Pt(e, t, a),
          (Ce = i),
          (st = u),
          Ce !== null)
        )
          if (st)
            try {
              (Ce.nodeType === 9
                ? Ce.body
                : Ce.nodeName === "HTML"
                  ? Ce.ownerDocument.body
                  : Ce
              ).removeChild(a.stateNode);
            } catch (l) {
              Se(a, t, l);
            }
          else
            try {
              Ce.removeChild(a.stateNode);
            } catch (l) {
              Se(a, t, l);
            }
        break;
      case 18:
        Ce !== null &&
          (st
            ? ((e = Ce),
              uf(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                a.stateNode,
              ),
              wi(e))
            : uf(Ce, a.stateNode));
        break;
      case 4:
        (i = Ce),
          (u = st),
          (Ce = a.stateNode.containerInfo),
          (st = !0),
          Pt(e, t, a),
          (Ce = i),
          (st = u);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        xa(2, a, t), Ve || xa(4, a, t), Pt(e, t, a);
        break;
      case 1:
        Ve ||
          (Bt(a, t),
          (i = a.stateNode),
          typeof i.componentWillUnmount == "function" && um(a, t, i)),
          Pt(e, t, a);
        break;
      case 21:
        Pt(e, t, a);
        break;
      case 22:
        (Ve = (i = Ve) || a.memoizedState !== null), Pt(e, t, a), (Ve = i);
        break;
      default:
        Pt(e, t, a);
    }
  }
  function fm(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
    ) {
      e = e.dehydrated;
      try {
        wi(e);
      } catch (a) {
        Se(t, t.return, a);
      }
    }
  }
  function dm(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        wi(e);
      } catch (a) {
        Se(t, t.return, a);
      }
  }
  function d0(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new cm()), t;
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new cm()),
          t
        );
      default:
        throw Error(f(435, e.tag));
    }
  }
  function Ol(e, t) {
    var a = d0(e);
    t.forEach(function (i) {
      if (!a.has(i)) {
        a.add(i);
        var u = S0.bind(null, e, i);
        i.then(u, u);
      }
    });
  }
  function ct(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var i = 0; i < a.length; i++) {
        var u = a[i],
          l = e,
          n = t,
          s = n;
        e: for (; s !== null; ) {
          switch (s.tag) {
            case 27:
              if (Na(s.type)) {
                (Ce = s.stateNode), (st = !1);
                break e;
              }
              break;
            case 5:
              (Ce = s.stateNode), (st = !1);
              break e;
            case 3:
            case 4:
              (Ce = s.stateNode.containerInfo), (st = !0);
              break e;
          }
          s = s.return;
        }
        if (Ce === null) throw Error(f(160));
        mm(l, n, u),
          (Ce = null),
          (st = !1),
          (l = u.alternate),
          l !== null && (l.return = null),
          (u.return = null);
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; ) pm(t, e), (t = t.sibling);
  }
  var Ct = null;
  function pm(e, t) {
    var a = e.alternate,
      i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        ct(t, e),
          rt(e),
          i & 4 && (xa(3, e, e.return), qu(3, e), xa(5, e, e.return));
        break;
      case 1:
        ct(t, e),
          rt(e),
          i & 512 && (Ve || a === null || Bt(a, a.return)),
          i & 64 &&
            It &&
            ((e = e.updateQueue),
            e !== null &&
              ((i = e.callbacks),
              i !== null &&
                ((a = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = a === null ? i : a.concat(i)))));
        break;
      case 26:
        var u = Ct;
        if (
          (ct(t, e),
          rt(e),
          i & 512 && (Ve || a === null || Bt(a, a.return)),
          i & 4)
        ) {
          var l = a !== null ? a.memoizedState : null;
          if (((i = e.memoizedState), a === null))
            if (i === null)
              if (e.stateNode === null) {
                e: {
                  (i = e.type),
                    (a = e.memoizedProps),
                    (u = u.ownerDocument || u);
                  t: switch (i) {
                    case "title":
                      (l = u.getElementsByTagName("title")[0]),
                        (!l ||
                          l[Wi] ||
                          l[Fe] ||
                          l.namespaceURI === "http://www.w3.org/2000/svg" ||
                          l.hasAttribute("itemprop")) &&
                          ((l = u.createElement(i)),
                          u.head.insertBefore(
                            l,
                            u.querySelector("head > title"),
                          )),
                        tt(l, i, a),
                        (l[Fe] = e),
                        Je(l),
                        (i = l);
                      break e;
                    case "link":
                      var n = vf("link", "href", u).get(i + (a.href || ""));
                      if (n) {
                        for (var s = 0; s < n.length; s++)
                          if (
                            ((l = n[s]),
                            l.getAttribute("href") ===
                              (a.href == null || a.href === ""
                                ? null
                                : a.href) &&
                              l.getAttribute("rel") ===
                                (a.rel == null ? null : a.rel) &&
                              l.getAttribute("title") ===
                                (a.title == null ? null : a.title) &&
                              l.getAttribute("crossorigin") ===
                                (a.crossOrigin == null ? null : a.crossOrigin))
                          ) {
                            n.splice(s, 1);
                            break t;
                          }
                      }
                      (l = u.createElement(i)),
                        tt(l, i, a),
                        u.head.appendChild(l);
                      break;
                    case "meta":
                      if (
                        (n = vf("meta", "content", u).get(
                          i + (a.content || ""),
                        ))
                      ) {
                        for (s = 0; s < n.length; s++)
                          if (
                            ((l = n[s]),
                            l.getAttribute("content") ===
                              (a.content == null ? null : "" + a.content) &&
                              l.getAttribute("name") ===
                                (a.name == null ? null : a.name) &&
                              l.getAttribute("property") ===
                                (a.property == null ? null : a.property) &&
                              l.getAttribute("http-equiv") ===
                                (a.httpEquiv == null ? null : a.httpEquiv) &&
                              l.getAttribute("charset") ===
                                (a.charSet == null ? null : a.charSet))
                          ) {
                            n.splice(s, 1);
                            break t;
                          }
                      }
                      (l = u.createElement(i)),
                        tt(l, i, a),
                        u.head.appendChild(l);
                      break;
                    default:
                      throw Error(f(468, i));
                  }
                  (l[Fe] = e), Je(l), (i = l);
                }
                e.stateNode = i;
              } else bf(u, e.type, e.stateNode);
            else e.stateNode = pf(u, i, e.memoizedProps);
          else
            l !== i
              ? (l === null
                  ? a.stateNode !== null &&
                    ((a = a.stateNode), a.parentNode.removeChild(a))
                  : l.count--,
                i === null
                  ? bf(u, e.type, e.stateNode)
                  : pf(u, i, e.memoizedProps))
              : i === null &&
                e.stateNode !== null &&
                _s(e, e.memoizedProps, a.memoizedProps);
        }
        break;
      case 27:
        ct(t, e),
          rt(e),
          i & 512 && (Ve || a === null || Bt(a, a.return)),
          a !== null && i & 4 && _s(e, e.memoizedProps, a.memoizedProps);
        break;
      case 5:
        if (
          (ct(t, e),
          rt(e),
          i & 512 && (Ve || a === null || Bt(a, a.return)),
          e.flags & 32)
        ) {
          u = e.stateNode;
          try {
            oi(u, "");
          } catch (U) {
            Se(e, e.return, U);
          }
        }
        i & 4 &&
          e.stateNode != null &&
          ((u = e.memoizedProps), _s(e, u, a !== null ? a.memoizedProps : u)),
          i & 1024 && (Hs = !0);
        break;
      case 6:
        if ((ct(t, e), rt(e), i & 4)) {
          if (e.stateNode === null) throw Error(f(162));
          (i = e.memoizedProps), (a = e.stateNode);
          try {
            a.nodeValue = i;
          } catch (U) {
            Se(e, e.return, U);
          }
        }
        break;
      case 3:
        if (
          ((kl = null),
          (u = Ct),
          (Ct = Zl(t.containerInfo)),
          ct(t, e),
          (Ct = u),
          rt(e),
          i & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            wi(t.containerInfo);
          } catch (U) {
            Se(e, e.return, U);
          }
        Hs && ((Hs = !1), vm(e));
        break;
      case 4:
        (i = Ct),
          (Ct = Zl(e.stateNode.containerInfo)),
          ct(t, e),
          rt(e),
          (Ct = i);
        break;
      case 12:
        ct(t, e), rt(e);
        break;
      case 31:
        ct(t, e),
          rt(e),
          i & 4 &&
            ((i = e.updateQueue),
            i !== null && ((e.updateQueue = null), Ol(e, i)));
        break;
      case 13:
        ct(t, e),
          rt(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (a !== null && a.memoizedState !== null) &&
            (Cl = it()),
          i & 4 &&
            ((i = e.updateQueue),
            i !== null && ((e.updateQueue = null), Ol(e, i)));
        break;
      case 22:
        u = e.memoizedState !== null;
        var c = a !== null && a.memoizedState !== null,
          v = It,
          x = Ve;
        if (
          ((It = v || u),
          (Ve = x || c),
          ct(t, e),
          (Ve = x),
          (It = v),
          rt(e),
          i & 8192)
        )
          e: for (
            t = e.stateNode,
              t._visibility = u ? t._visibility & -2 : t._visibility | 1,
              u && (a === null || c || It || Ve || Pa(e)),
              a = null,
              t = e;
            ;

          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                c = a = t;
                try {
                  if (((l = c.stateNode), u))
                    (n = l.style),
                      typeof n.setProperty == "function"
                        ? n.setProperty("display", "none", "important")
                        : (n.display = "none");
                  else {
                    s = c.stateNode;
                    var A = c.memoizedProps.style,
                      g =
                        A != null && A.hasOwnProperty("display")
                          ? A.display
                          : null;
                    s.style.display =
                      g == null || typeof g == "boolean" ? "" : ("" + g).trim();
                  }
                } catch (U) {
                  Se(c, c.return, U);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                c = t;
                try {
                  c.stateNode.nodeValue = u ? "" : c.memoizedProps;
                } catch (U) {
                  Se(c, c.return, U);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                c = t;
                try {
                  var h = c.stateNode;
                  u ? lf(h, !0) : lf(c.stateNode, !1);
                } catch (U) {
                  Se(c, c.return, U);
                }
              }
            } else if (
              ((t.tag !== 22 && t.tag !== 23) ||
                t.memoizedState === null ||
                t === e) &&
              t.child !== null
            ) {
              (t.child.return = t), (t = t.child);
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              a === t && (a = null), (t = t.return);
            }
            a === t && (a = null),
              (t.sibling.return = t.return),
              (t = t.sibling);
          }
        i & 4 &&
          ((i = e.updateQueue),
          i !== null &&
            ((a = i.retryQueue),
            a !== null && ((i.retryQueue = null), Ol(e, a))));
        break;
      case 19:
        ct(t, e),
          rt(e),
          i & 4 &&
            ((i = e.updateQueue),
            i !== null && ((e.updateQueue = null), Ol(e, i)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        ct(t, e), rt(e);
    }
  }
  function rt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, i = e.return; i !== null; ) {
          if (nm(i)) {
            a = i;
            break;
          }
          i = i.return;
        }
        if (a == null) throw Error(f(160));
        switch (a.tag) {
          case 27:
            var u = a.stateNode,
              l = Us(e);
            Dl(e, l, u);
            break;
          case 5:
            var n = a.stateNode;
            a.flags & 32 && (oi(n, ""), (a.flags &= -33));
            var s = Us(e);
            Dl(e, s, n);
            break;
          case 3:
          case 4:
            var c = a.stateNode.containerInfo,
              v = Us(e);
            Rs(e, v, c);
            break;
          default:
            throw Error(f(161));
        }
      } catch (x) {
        Se(e, e.return, x);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function vm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        vm(t),
          t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
          (e = e.sibling);
      }
  }
  function ea(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; ) rm(e, t.alternate, t), (t = t.sibling);
  }
  function Pa(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          xa(4, t, t.return), Pa(t);
          break;
        case 1:
          Bt(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && um(t, t.return, a),
            Pa(t);
          break;
        case 27:
          ju(t.stateNode);
        case 26:
        case 5:
          Bt(t, t.return), Pa(t);
          break;
        case 22:
          t.memoizedState === null && Pa(t);
          break;
        case 30:
          Pa(t);
          break;
        default:
          Pa(t);
      }
      e = e.sibling;
    }
  }
  function ta(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var i = t.alternate,
        u = e,
        l = t,
        n = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          ta(u, l, a), qu(4, l);
          break;
        case 1:
          if (
            (ta(u, l, a),
            (i = l),
            (u = i.stateNode),
            typeof u.componentDidMount == "function")
          )
            try {
              u.componentDidMount();
            } catch (v) {
              Se(i, i.return, v);
            }
          if (((i = l), (u = i.updateQueue), u !== null)) {
            var s = i.stateNode;
            try {
              var c = u.shared.hiddenCallbacks;
              if (c !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < c.length; u++)
                  Vr(c[u], s);
            } catch (v) {
              Se(i, i.return, v);
            }
          }
          a && n & 64 && im(l), Su(l, l.return);
          break;
        case 27:
          sm(l);
        case 26:
        case 5:
          ta(u, l, a), a && i === null && n & 4 && lm(l), Su(l, l.return);
          break;
        case 12:
          ta(u, l, a);
          break;
        case 31:
          ta(u, l, a), a && n & 4 && fm(u, l);
          break;
        case 13:
          ta(u, l, a), a && n & 4 && dm(u, l);
          break;
        case 22:
          l.memoizedState === null && ta(u, l, a), Su(l, l.return);
          break;
        case 30:
          break;
        default:
          ta(u, l, a);
      }
      t = t.sibling;
    }
  }
  function Ls(e, t) {
    var a = null;
    e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (a = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== a && (e != null && e.refCount++, a != null && cu(a));
  }
  function Bs(e, t) {
    (e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && cu(e));
  }
  function _t(e, t, a, i) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) bm(e, t, a, i), (t = t.sibling);
  }
  function bm(e, t, a, i) {
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        _t(e, t, a, i), u & 2048 && qu(9, t);
        break;
      case 1:
        _t(e, t, a, i);
        break;
      case 3:
        _t(e, t, a, i),
          u & 2048 &&
            ((e = null),
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== e && (t.refCount++, e != null && cu(e)));
        break;
      case 12:
        if (u & 2048) {
          _t(e, t, a, i), (e = t.stateNode);
          try {
            var l = t.memoizedProps,
              n = l.id,
              s = l.onPostCommit;
            typeof s == "function" &&
              s(
                n,
                t.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0,
              );
          } catch (c) {
            Se(t, t.return, c);
          }
        } else _t(e, t, a, i);
        break;
      case 31:
        _t(e, t, a, i);
        break;
      case 13:
        _t(e, t, a, i);
        break;
      case 23:
        break;
      case 22:
        (l = t.stateNode),
          (n = t.alternate),
          t.memoizedState !== null
            ? l._visibility & 2
              ? _t(e, t, a, i)
              : Au(e, t)
            : l._visibility & 2
              ? _t(e, t, a, i)
              : ((l._visibility |= 2),
                Oi(e, t, a, i, (t.subtreeFlags & 10256) !== 0 || !1)),
          u & 2048 && Ls(n, t);
        break;
      case 24:
        _t(e, t, a, i), u & 2048 && Bs(t.alternate, t);
        break;
      default:
        _t(e, t, a, i);
    }
  }
  function Oi(e, t, a, i, u) {
    for (
      u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;

    ) {
      var l = e,
        n = t,
        s = a,
        c = i,
        v = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Oi(l, n, s, c, u), qu(8, n);
          break;
        case 23:
          break;
        case 22:
          var x = n.stateNode;
          n.memoizedState !== null
            ? x._visibility & 2
              ? Oi(l, n, s, c, u)
              : Au(l, n)
            : ((x._visibility |= 2), Oi(l, n, s, c, u)),
            u && v & 2048 && Ls(n.alternate, n);
          break;
        case 24:
          Oi(l, n, s, c, u), u && v & 2048 && Bs(n.alternate, n);
          break;
        default:
          Oi(l, n, s, c, u);
      }
      t = t.sibling;
    }
  }
  function Au(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e,
          i = t,
          u = i.flags;
        switch (i.tag) {
          case 22:
            Au(a, i), u & 2048 && Ls(i.alternate, i);
            break;
          case 24:
            Au(a, i), u & 2048 && Bs(i.alternate, i);
            break;
          default:
            Au(a, i);
        }
        t = t.sibling;
      }
  }
  var Tu = 8192;
  function ji(e, t, a) {
    if (e.subtreeFlags & Tu)
      for (e = e.child; e !== null; ) gm(e, t, a), (e = e.sibling);
  }
  function gm(e, t, a) {
    switch (e.tag) {
      case 26:
        ji(e, t, a),
          e.flags & Tu &&
            e.memoizedState !== null &&
            P0(a, Ct, e.memoizedState, e.memoizedProps);
        break;
      case 5:
        ji(e, t, a);
        break;
      case 3:
      case 4:
        var i = Ct;
        (Ct = Zl(e.stateNode.containerInfo)), ji(e, t, a), (Ct = i);
        break;
      case 22:
        e.memoizedState === null &&
          ((i = e.alternate),
          i !== null && i.memoizedState !== null
            ? ((i = Tu), (Tu = 16777216), ji(e, t, a), (Tu = i))
            : ji(e, t, a));
        break;
      default:
        ji(e, t, a);
    }
  }
  function hm(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do (t = e.sibling), (e.sibling = null), (e = t);
      while (e !== null);
    }
  }
  function Eu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var i = t[a];
          (We = i), xm(i, e);
        }
      hm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) ym(e), (e = e.sibling);
  }
  function ym(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Eu(e), e.flags & 2048 && xa(9, e, e.return);
        break;
      case 3:
        Eu(e);
        break;
      case 12:
        Eu(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), jl(e))
          : Eu(e);
        break;
      default:
        Eu(e);
    }
  }
  function jl(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var i = t[a];
          (We = i), xm(i, e);
        }
      hm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          xa(8, t, t.return), jl(t);
          break;
        case 22:
          (a = t.stateNode),
            a._visibility & 2 && ((a._visibility &= -3), jl(t));
          break;
        default:
          jl(t);
      }
      e = e.sibling;
    }
  }
  function xm(e, t) {
    for (; We !== null; ) {
      var a = We;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          xa(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var i = a.memoizedState.cachePool.pool;
            i != null && i.refCount++;
          }
          break;
        case 24:
          cu(a.memoizedState.cache);
      }
      if (((i = a.child), i !== null)) (i.return = a), (We = i);
      else
        e: for (a = e; We !== null; ) {
          i = We;
          var u = i.sibling,
            l = i.return;
          if ((om(i), i === a)) {
            We = null;
            break e;
          }
          if (u !== null) {
            (u.return = l), (We = u);
            break e;
          }
          We = l;
        }
    }
  }
  var p0 = {
      getCacheForType: function (e) {
        var t = Pe(Qe),
          a = t.data.get(e);
        return a === void 0 && ((a = e()), t.data.set(e, a)), a;
      },
      cacheSignal: function () {
        return Pe(Qe).controller.signal;
      },
    },
    v0 = typeof WeakMap == "function" ? WeakMap : Map,
    ge = 0,
    ze = null,
    ne = null,
    ce = 0,
    qe = 0,
    gt = null,
    qa = !1,
    Ci = !1,
    Gs = !1,
    aa = 0,
    He = 0,
    Sa = 0,
    ei = 0,
    Ys = 0,
    ht = 0,
    _i = 0,
    zu = null,
    ot = null,
    ws = !1,
    Cl = 0,
    qm = 0,
    _l = 1 / 0,
    Ul = null,
    Aa = null,
    ke = 0,
    Ta = null,
    Ui = null,
    ia = 0,
    Qs = 0,
    Xs = null,
    Sm = null,
    Nu = 0,
    Zs = null;
  function yt() {
    return (ge & 2) !== 0 && ce !== 0 ? ce & -ce : y.T !== null ? $s() : Lc();
  }
  function Am() {
    if (ht === 0)
      if ((ce & 536870912) === 0 || me) {
        var e = ca;
        (ca <<= 1), (ca & 3932160) === 0 && (ca = 262144), (ht = e);
      } else ht = 536870912;
    return (e = vt.current), e !== null && (e.flags |= 32), ht;
  }
  function mt(e, t, a) {
    ((e === ze && (qe === 2 || qe === 9)) || e.cancelPendingCommit !== null) &&
      (Ri(e, 0), Ea(e, ce, ht, !1)),
      Ji(e, a),
      ((ge & 2) === 0 || e !== ze) &&
        (e === ze &&
          ((ge & 2) === 0 && (ei |= a), He === 4 && Ea(e, ce, ht, !1)),
        Gt(e));
  }
  function Tm(e, t, a) {
    if ((ge & 6) !== 0) throw Error(f(327));
    var i = (!a && (t & 127) === 0 && (t & e.expiredLanes) === 0) || Ki(e, t),
      u = i ? h0(e, t) : ks(e, t, !0),
      l = i;
    do {
      if (u === 0) {
        Ci && !i && Ea(e, t, 0, !1);
        break;
      } else {
        if (((a = e.current.alternate), l && !b0(a))) {
          (u = ks(e, t, !1)), (l = !1);
          continue;
        }
        if (u === 2) {
          if (((l = t), e.errorRecoveryDisabledLanes & l)) var n = 0;
          else
            (n = e.pendingLanes & -536870913),
              (n = n !== 0 ? n : n & 536870912 ? 536870912 : 0);
          if (n !== 0) {
            t = n;
            e: {
              var s = e;
              u = zu;
              var c = s.current.memoizedState.isDehydrated;
              if ((c && (Ri(s, n).flags |= 256), (n = ks(s, n, !1)), n !== 2)) {
                if (Gs && !c) {
                  (s.errorRecoveryDisabledLanes |= l), (ei |= l), (u = 4);
                  break e;
                }
                (l = ot),
                  (ot = u),
                  l !== null && (ot === null ? (ot = l) : ot.push.apply(ot, l));
              }
              u = n;
            }
            if (((l = !1), u !== 2)) continue;
          }
        }
        if (u === 1) {
          Ri(e, 0), Ea(e, t, 0, !0);
          break;
        }
        e: {
          switch (((i = e), (l = u), l)) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Ea(i, t, ht, !qa);
              break e;
            case 2:
              ot = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((t & 62914560) === t && ((u = Cl + 300 - it()), 10 < u)) {
            if ((Ea(i, t, ht, !qa), Zu(i, 0, !0) !== 0)) break e;
            (ia = t),
              (i.timeoutHandle = tf(
                Em.bind(
                  null,
                  i,
                  a,
                  ot,
                  Ul,
                  ws,
                  t,
                  ht,
                  ei,
                  _i,
                  qa,
                  l,
                  "Throttled",
                  -0,
                  0,
                ),
                u,
              ));
            break e;
          }
          Em(i, a, ot, Ul, ws, t, ht, ei, _i, qa, l, null, -0, 0);
        }
      }
      break;
    } while (!0);
    Gt(e);
  }
  function Em(e, t, a, i, u, l, n, s, c, v, x, A, g, h) {
    if (
      ((e.timeoutHandle = -1),
      (A = t.subtreeFlags),
      A & 8192 || (A & 16785408) === 16785408)
    ) {
      (A = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Qt,
      }),
        gm(t, l, A);
      var U =
        (l & 62914560) === l ? Cl - it() : (l & 4194048) === l ? qm - it() : 0;
      if (((U = ep(A, U)), U !== null)) {
        (ia = l),
          (e.cancelPendingCommit = U(
            _m.bind(null, e, t, l, a, i, u, n, s, c, x, A, null, g, h),
          )),
          Ea(e, l, n, !v);
        return;
      }
    }
    _m(e, t, l, a, i, u, n, s, c);
  }
  function b0(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if (
        (a === 0 || a === 11 || a === 15) &&
        t.flags & 16384 &&
        ((a = t.updateQueue), a !== null && ((a = a.stores), a !== null))
      )
        for (var i = 0; i < a.length; i++) {
          var u = a[i],
            l = u.getSnapshot;
          u = u.value;
          try {
            if (!dt(l(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
        (a.return = t), (t = a);
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        (t.sibling.return = t.return), (t = t.sibling);
      }
    }
    return !0;
  }
  function Ea(e, t, a, i) {
    (t &= ~Ys),
      (t &= ~ei),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      i && (e.warmLanes |= t),
      (i = e.expirationTimes);
    for (var u = t; 0 < u; ) {
      var l = 31 - Z(u),
        n = 1 << l;
      (i[l] = -1), (u &= ~n);
    }
    a !== 0 && Uc(e, a, t);
  }
  function Rl() {
    return (ge & 6) === 0 ? (Mu(0), !1) : !0;
  }
  function Vs() {
    if (ne !== null) {
      if (qe === 0) var e = ne.return;
      else (e = ne), (kt = Va = null), ss(e), (Ei = null), (ou = 0), (e = ne);
      for (; e !== null; ) am(e.alternate, e), (e = e.return);
      ne = null;
    }
  }
  function Ri(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && ((e.timeoutHandle = -1), H0(a)),
      (a = e.cancelPendingCommit),
      a !== null && ((e.cancelPendingCommit = null), a()),
      (ia = 0),
      Vs(),
      (ze = e),
      (ne = a = Zt(e.current, null)),
      (ce = t),
      (qe = 0),
      (gt = null),
      (qa = !1),
      (Ci = Ki(e, t)),
      (Gs = !1),
      (_i = ht = Ys = ei = Sa = He = 0),
      (ot = zu = null),
      (ws = !1),
      (t & 8) !== 0 && (t |= t & 32);
    var i = e.entangledLanes;
    if (i !== 0)
      for (e = e.entanglements, i &= t; 0 < i; ) {
        var u = 31 - Z(i),
          l = 1 << u;
        (t |= e[u]), (i &= ~l);
      }
    return (aa = t), al(), a;
  }
  function zm(e, t) {
    (te = null),
      (y.H = hu),
      t === Ti || t === ol
        ? ((t = wr()), (qe = 3))
        : t === Wn
          ? ((t = wr()), (qe = 4))
          : (qe =
              t === As
                ? 8
                : t !== null &&
                    typeof t == "object" &&
                    typeof t.then == "function"
                  ? 6
                  : 1),
      (gt = t),
      ne === null && ((He = 1), Tl(e, Tt(t, e.current)));
  }
  function Nm() {
    var e = vt.current;
    return e === null
      ? !0
      : (ce & 4194048) === ce
        ? Mt === null
        : (ce & 62914560) === ce || (ce & 536870912) !== 0
          ? e === Mt
          : !1;
  }
  function Mm() {
    var e = y.H;
    return (y.H = hu), e === null ? hu : e;
  }
  function Dm() {
    var e = y.A;
    return (y.A = p0), e;
  }
  function Hl() {
    (He = 4),
      qa || ((ce & 4194048) !== ce && vt.current !== null) || (Ci = !0),
      ((Sa & 134217727) === 0 && (ei & 134217727) === 0) ||
        ze === null ||
        Ea(ze, ce, ht, !1);
  }
  function ks(e, t, a) {
    var i = ge;
    ge |= 2;
    var u = Mm(),
      l = Dm();
    (ze !== e || ce !== t) && ((Ul = null), Ri(e, t)), (t = !1);
    var n = He;
    e: do
      try {
        if (qe !== 0 && ne !== null) {
          var s = ne,
            c = gt;
          switch (qe) {
            case 8:
              Vs(), (n = 6);
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              vt.current === null && (t = !0);
              var v = qe;
              if (((qe = 0), (gt = null), Hi(e, s, c, v), a && Ci)) {
                n = 0;
                break e;
              }
              break;
            default:
              (v = qe), (qe = 0), (gt = null), Hi(e, s, c, v);
          }
        }
        g0(), (n = He);
        break;
      } catch (x) {
        zm(e, x);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (kt = Va = null),
      (ge = i),
      (y.H = u),
      (y.A = l),
      ne === null && ((ze = null), (ce = 0), al()),
      n
    );
  }
  function g0() {
    for (; ne !== null; ) Om(ne);
  }
  function h0(e, t) {
    var a = ge;
    ge |= 2;
    var i = Mm(),
      u = Dm();
    ze !== e || ce !== t
      ? ((Ul = null), (_l = it() + 500), Ri(e, t))
      : (Ci = Ki(e, t));
    e: do
      try {
        if (qe !== 0 && ne !== null) {
          t = ne;
          var l = gt;
          t: switch (qe) {
            case 1:
              (qe = 0), (gt = null), Hi(e, t, l, 1);
              break;
            case 2:
            case 9:
              if (Gr(l)) {
                (qe = 0), (gt = null), jm(t);
                break;
              }
              (t = function () {
                (qe !== 2 && qe !== 9) || ze !== e || (qe = 7), Gt(e);
              }),
                l.then(t, t);
              break e;
            case 3:
              qe = 7;
              break e;
            case 4:
              qe = 5;
              break e;
            case 7:
              Gr(l)
                ? ((qe = 0), (gt = null), jm(t))
                : ((qe = 0), (gt = null), Hi(e, t, l, 7));
              break;
            case 5:
              var n = null;
              switch (ne.tag) {
                case 26:
                  n = ne.memoizedState;
                case 5:
                case 27:
                  var s = ne;
                  if (n ? gf(n) : s.stateNode.complete) {
                    (qe = 0), (gt = null);
                    var c = s.sibling;
                    if (c !== null) ne = c;
                    else {
                      var v = s.return;
                      v !== null ? ((ne = v), Ll(v)) : (ne = null);
                    }
                    break t;
                  }
              }
              (qe = 0), (gt = null), Hi(e, t, l, 5);
              break;
            case 6:
              (qe = 0), (gt = null), Hi(e, t, l, 6);
              break;
            case 8:
              Vs(), (He = 6);
              break e;
            default:
              throw Error(f(462));
          }
        }
        y0();
        break;
      } catch (x) {
        zm(e, x);
      }
    while (!0);
    return (
      (kt = Va = null),
      (y.H = i),
      (y.A = u),
      (ge = a),
      ne !== null ? 0 : ((ze = null), (ce = 0), al(), He)
    );
  }
  function y0() {
    for (; ne !== null && !Ra(); ) Om(ne);
  }
  function Om(e) {
    var t = em(e.alternate, e, aa);
    (e.memoizedProps = e.pendingProps), t === null ? Ll(e) : (ne = t);
  }
  function jm(e) {
    var t = e,
      a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Jo(a, t, t.pendingProps, t.type, void 0, ce);
        break;
      case 11:
        t = Jo(a, t, t.pendingProps, t.type.render, t.ref, ce);
        break;
      case 5:
        ss(t);
      default:
        am(a, t), (t = ne = Mr(t, aa)), (t = em(a, t, aa));
    }
    (e.memoizedProps = e.pendingProps), t === null ? Ll(e) : (ne = t);
  }
  function Hi(e, t, a, i) {
    (kt = Va = null), ss(t), (Ei = null), (ou = 0);
    var u = t.return;
    try {
      if (s0(e, u, t, a, ce)) {
        (He = 1), Tl(e, Tt(a, e.current)), (ne = null);
        return;
      }
    } catch (l) {
      if (u !== null) throw ((ne = u), l);
      (He = 1), Tl(e, Tt(a, e.current)), (ne = null);
      return;
    }
    t.flags & 32768
      ? (me || i === 1
          ? (e = !0)
          : Ci || (ce & 536870912) !== 0
            ? (e = !1)
            : ((qa = e = !0),
              (i === 2 || i === 9 || i === 3 || i === 6) &&
                ((i = vt.current),
                i !== null && i.tag === 13 && (i.flags |= 16384))),
        Cm(t, e))
      : Ll(t);
  }
  function Ll(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Cm(t, qa);
        return;
      }
      e = t.return;
      var a = o0(t.alternate, t, aa);
      if (a !== null) {
        ne = a;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        ne = t;
        return;
      }
      ne = t = e;
    } while (t !== null);
    He === 0 && (He = 5);
  }
  function Cm(e, t) {
    do {
      var a = m0(e.alternate, e);
      if (a !== null) {
        (a.flags &= 32767), (ne = a);
        return;
      }
      if (
        ((a = e.return),
        a !== null &&
          ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        ne = e;
        return;
      }
      ne = e = a;
    } while (e !== null);
    (He = 6), (ne = null);
  }
  function _m(e, t, a, i, u, l, n, s, c) {
    e.cancelPendingCommit = null;
    do Bl();
    while (ke !== 0);
    if ((ge & 6) !== 0) throw Error(f(327));
    if (t !== null) {
      if (t === e.current) throw Error(f(177));
      if (
        ((l = t.lanes | t.childLanes),
        (l |= Un),
        If(e, a, l, n, s, c),
        e === ze && ((ne = ze = null), (ce = 0)),
        (Ui = t),
        (Ta = e),
        (ia = a),
        (Qs = l),
        (Xs = u),
        (Sm = i),
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            A0(ai, function () {
              return Bm(), null;
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (i = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || i)
      ) {
        (i = y.T), (y.T = null), (u = N.p), (N.p = 2), (n = ge), (ge |= 4);
        try {
          f0(e, t, a);
        } finally {
          (ge = n), (N.p = u), (y.T = i);
        }
      }
      (ke = 1), Um(), Rm(), Hm();
    }
  }
  function Um() {
    if (ke === 1) {
      ke = 0;
      var e = Ta,
        t = Ui,
        a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        (a = y.T), (y.T = null);
        var i = N.p;
        N.p = 2;
        var u = ge;
        ge |= 4;
        try {
          pm(t, e);
          var l = uc,
            n = yr(e.containerInfo),
            s = l.focusedElem,
            c = l.selectionRange;
          if (
            n !== s &&
            s &&
            s.ownerDocument &&
            hr(s.ownerDocument.documentElement, s)
          ) {
            if (c !== null && Dn(s)) {
              var v = c.start,
                x = c.end;
              if ((x === void 0 && (x = v), "selectionStart" in s))
                (s.selectionStart = v),
                  (s.selectionEnd = Math.min(x, s.value.length));
              else {
                var A = s.ownerDocument || document,
                  g = (A && A.defaultView) || window;
                if (g.getSelection) {
                  var h = g.getSelection(),
                    U = s.textContent.length,
                    k = Math.min(c.start, U),
                    Ee = c.end === void 0 ? k : Math.min(c.end, U);
                  !h.extend && k > Ee && ((n = Ee), (Ee = k), (k = n));
                  var d = gr(s, k),
                    o = gr(s, Ee);
                  if (
                    d &&
                    o &&
                    (h.rangeCount !== 1 ||
                      h.anchorNode !== d.node ||
                      h.anchorOffset !== d.offset ||
                      h.focusNode !== o.node ||
                      h.focusOffset !== o.offset)
                  ) {
                    var p = A.createRange();
                    p.setStart(d.node, d.offset),
                      h.removeAllRanges(),
                      k > Ee
                        ? (h.addRange(p), h.extend(o.node, o.offset))
                        : (p.setEnd(o.node, o.offset), h.addRange(p));
                  }
                }
              }
            }
            for (A = [], h = s; (h = h.parentNode); )
              h.nodeType === 1 &&
                A.push({ element: h, left: h.scrollLeft, top: h.scrollTop });
            for (
              typeof s.focus == "function" && s.focus(), s = 0;
              s < A.length;
              s++
            ) {
              var q = A[s];
              (q.element.scrollLeft = q.left), (q.element.scrollTop = q.top);
            }
          }
          ($l = !!ic), (uc = ic = null);
        } finally {
          (ge = u), (N.p = i), (y.T = a);
        }
      }
      (e.current = t), (ke = 2);
    }
  }
  function Rm() {
    if (ke === 2) {
      ke = 0;
      var e = Ta,
        t = Ui,
        a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        (a = y.T), (y.T = null);
        var i = N.p;
        N.p = 2;
        var u = ge;
        ge |= 4;
        try {
          rm(e, t.alternate, t);
        } finally {
          (ge = u), (N.p = i), (y.T = a);
        }
      }
      ke = 3;
    }
  }
  function Hm() {
    if (ke === 4 || ke === 3) {
      (ke = 0), ln();
      var e = Ta,
        t = Ui,
        a = ia,
        i = Sm;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (ke = 5)
        : ((ke = 0), (Ui = Ta = null), Lm(e, e.pendingLanes));
      var u = e.pendingLanes;
      if (
        (u === 0 && (Aa = null),
        on(a),
        (t = t.stateNode),
        z && typeof z.onCommitFiberRoot == "function")
      )
        try {
          z.onCommitFiberRoot(Ha, t, void 0, (t.current.flags & 128) === 128);
        } catch {}
      if (i !== null) {
        (t = y.T), (u = N.p), (N.p = 2), (y.T = null);
        try {
          for (var l = e.onRecoverableError, n = 0; n < i.length; n++) {
            var s = i[n];
            l(s.value, { componentStack: s.stack });
          }
        } finally {
          (y.T = t), (N.p = u);
        }
      }
      (ia & 3) !== 0 && Bl(),
        Gt(e),
        (u = e.pendingLanes),
        (a & 261930) !== 0 && (u & 42) !== 0
          ? e === Zs
            ? Nu++
            : ((Nu = 0), (Zs = e))
          : (Nu = 0),
        Mu(0);
    }
  }
  function Lm(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), cu(t)));
  }
  function Bl() {
    return Um(), Rm(), Hm(), Bm();
  }
  function Bm() {
    if (ke !== 5) return !1;
    var e = Ta,
      t = Qs;
    Qs = 0;
    var a = on(ia),
      i = y.T,
      u = N.p;
    try {
      (N.p = 32 > a ? 32 : a), (y.T = null), (a = Xs), (Xs = null);
      var l = Ta,
        n = ia;
      if (((ke = 0), (Ui = Ta = null), (ia = 0), (ge & 6) !== 0))
        throw Error(f(331));
      var s = ge;
      if (
        ((ge |= 4),
        ym(l.current),
        bm(l, l.current, n, a),
        (ge = s),
        Mu(0, !1),
        z && typeof z.onPostCommitFiberRoot == "function")
      )
        try {
          z.onPostCommitFiberRoot(Ha, l);
        } catch {}
      return !0;
    } finally {
      (N.p = u), (y.T = i), Lm(e, t);
    }
  }
  function Gm(e, t, a) {
    (t = Tt(a, t)),
      (t = Ss(e.stateNode, t, 2)),
      (e = ga(e, t, 2)),
      e !== null && (Ji(e, 2), Gt(e));
  }
  function Se(e, t, a) {
    if (e.tag === 3) Gm(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Gm(t, e, a);
          break;
        } else if (t.tag === 1) {
          var i = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof i.componentDidCatch == "function" &&
              (Aa === null || !Aa.has(i)))
          ) {
            (e = Tt(a, e)),
              (a = Yo(2)),
              (i = ga(t, a, 2)),
              i !== null && (wo(a, i, t, e), Ji(i, 2), Gt(i));
            break;
          }
        }
        t = t.return;
      }
  }
  function Ks(e, t, a) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new v0();
      var u = new Set();
      i.set(t, u);
    } else (u = i.get(t)), u === void 0 && ((u = new Set()), i.set(t, u));
    u.has(a) ||
      ((Gs = !0), u.add(a), (e = x0.bind(null, e, t, a)), t.then(e, e));
  }
  function x0(e, t, a) {
    var i = e.pingCache;
    i !== null && i.delete(t),
      (e.pingedLanes |= e.suspendedLanes & a),
      (e.warmLanes &= ~a),
      ze === e &&
        (ce & a) === a &&
        (He === 4 || (He === 3 && (ce & 62914560) === ce && 300 > it() - Cl)
          ? (ge & 2) === 0 && Ri(e, 0)
          : (Ys |= a),
        _i === ce && (_i = 0)),
      Gt(e);
  }
  function Ym(e, t) {
    t === 0 && (t = _c()), (e = Qa(e, t)), e !== null && (Ji(e, t), Gt(e));
  }
  function q0(e) {
    var t = e.memoizedState,
      a = 0;
    t !== null && (a = t.retryLane), Ym(e, a);
  }
  function S0(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var i = e.stateNode,
          u = e.memoizedState;
        u !== null && (a = u.retryLane);
        break;
      case 19:
        i = e.stateNode;
        break;
      case 22:
        i = e.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    i !== null && i.delete(t), Ym(e, a);
  }
  function A0(e, t) {
    return Rt(e, t);
  }
  var Gl = null,
    Li = null,
    Js = !1,
    Yl = !1,
    Ws = !1,
    za = 0;
  function Gt(e) {
    e !== Li &&
      e.next === null &&
      (Li === null ? (Gl = Li = e) : (Li = Li.next = e)),
      (Yl = !0),
      Js || ((Js = !0), E0());
  }
  function Mu(e, t) {
    if (!Ws && Yl) {
      Ws = !0;
      do
        for (var a = !1, i = Gl; i !== null; ) {
          if (e !== 0) {
            var u = i.pendingLanes;
            if (u === 0) var l = 0;
            else {
              var n = i.suspendedLanes,
                s = i.pingedLanes;
              (l = (1 << (31 - Z(42 | e) + 1)) - 1),
                (l &= u & ~(n & ~s)),
                (l = l & 201326741 ? (l & 201326741) | 1 : l ? l | 2 : 0);
            }
            l !== 0 && ((a = !0), Zm(i, l));
          } else
            (l = ce),
              (l = Zu(
                i,
                i === ze ? l : 0,
                i.cancelPendingCommit !== null || i.timeoutHandle !== -1,
              )),
              (l & 3) === 0 || Ki(i, l) || ((a = !0), Zm(i, l));
          i = i.next;
        }
      while (a);
      Ws = !1;
    }
  }
  function T0() {
    wm();
  }
  function wm() {
    Yl = Js = !1;
    var e = 0;
    za !== 0 && R0() && (e = za);
    for (var t = it(), a = null, i = Gl; i !== null; ) {
      var u = i.next,
        l = Qm(i, t);
      l === 0
        ? ((i.next = null),
          a === null ? (Gl = u) : (a.next = u),
          u === null && (Li = a))
        : ((a = i), (e !== 0 || (l & 3) !== 0) && (Yl = !0)),
        (i = u);
    }
    (ke !== 0 && ke !== 5) || Mu(e), za !== 0 && (za = 0);
  }
  function Qm(e, t) {
    for (
      var a = e.suspendedLanes,
        i = e.pingedLanes,
        u = e.expirationTimes,
        l = e.pendingLanes & -62914561;
      0 < l;

    ) {
      var n = 31 - Z(l),
        s = 1 << n,
        c = u[n];
      c === -1
        ? ((s & a) === 0 || (s & i) !== 0) && (u[n] = Ff(s, t))
        : c <= t && (e.expiredLanes |= s),
        (l &= ~s);
    }
    if (
      ((t = ze),
      (a = ce),
      (a = Zu(
        e,
        e === t ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      (i = e.callbackNode),
      a === 0 ||
        (e === t && (qe === 2 || qe === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        i !== null && i !== null && na(i),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((a & 3) === 0 || Ki(e, a)) {
      if (((t = a & -a), t === e.callbackPriority)) return t;
      switch ((i !== null && na(i), on(a))) {
        case 2:
        case 8:
          a = wu;
          break;
        case 32:
          a = ai;
          break;
        case 268435456:
          a = ki;
          break;
        default:
          a = ai;
      }
      return (
        (i = Xm.bind(null, e)),
        (a = Rt(a, i)),
        (e.callbackPriority = t),
        (e.callbackNode = a),
        t
      );
    }
    return (
      i !== null && i !== null && na(i),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function Xm(e, t) {
    if (ke !== 0 && ke !== 5)
      return (e.callbackNode = null), (e.callbackPriority = 0), null;
    var a = e.callbackNode;
    if (Bl() && e.callbackNode !== a) return null;
    var i = ce;
    return (
      (i = Zu(
        e,
        e === ze ? i : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      i === 0
        ? null
        : (Tm(e, i, t),
          Qm(e, it()),
          e.callbackNode != null && e.callbackNode === a
            ? Xm.bind(null, e)
            : null)
    );
  }
  function Zm(e, t) {
    if (Bl()) return null;
    Tm(e, t, !0);
  }
  function E0() {
    L0(function () {
      (ge & 6) !== 0 ? Rt(Vi, T0) : wm();
    });
  }
  function $s() {
    if (za === 0) {
      var e = Si;
      e === 0 && ((e = xt), (xt <<= 1), (xt & 261888) === 0 && (xt = 256)),
        (za = e);
    }
    return za;
  }
  function Vm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : Ju("" + e);
  }
  function km(e, t) {
    var a = t.ownerDocument.createElement("input");
    return (
      (a.name = t.name),
      (a.value = t.value),
      e.id && a.setAttribute("form", e.id),
      t.parentNode.insertBefore(a, t),
      (e = new FormData(e)),
      a.parentNode.removeChild(a),
      e
    );
  }
  function z0(e, t, a, i, u) {
    if (t === "submit" && a && a.stateNode === u) {
      var l = Vm((u[lt] || null).action),
        n = i.submitter;
      n &&
        ((t = (t = n[lt] || null)
          ? Vm(t.formAction)
          : n.getAttribute("formAction")),
        t !== null && ((l = t), (n = null)));
      var s = new Iu("action", "action", null, i, u);
      e.push({
        event: s,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (i.defaultPrevented) {
                if (za !== 0) {
                  var c = n ? km(u, n) : new FormData(u);
                  bs(
                    a,
                    { pending: !0, data: c, method: u.method, action: l },
                    null,
                    c,
                  );
                }
              } else
                typeof l == "function" &&
                  (s.preventDefault(),
                  (c = n ? km(u, n) : new FormData(u)),
                  bs(
                    a,
                    { pending: !0, data: c, method: u.method, action: l },
                    l,
                    c,
                  ));
            },
            currentTarget: u,
          },
        ],
      });
    }
  }
  for (var Fs = 0; Fs < _n.length; Fs++) {
    var Is = _n[Fs],
      N0 = Is.toLowerCase(),
      M0 = Is[0].toUpperCase() + Is.slice(1);
    jt(N0, "on" + M0);
  }
  jt(Sr, "onAnimationEnd"),
    jt(Ar, "onAnimationIteration"),
    jt(Tr, "onAnimationStart"),
    jt("dblclick", "onDoubleClick"),
    jt("focusin", "onFocus"),
    jt("focusout", "onBlur"),
    jt(Zd, "onTransitionRun"),
    jt(Vd, "onTransitionStart"),
    jt(kd, "onTransitionCancel"),
    jt(Er, "onTransitionEnd"),
    ci("onMouseEnter", ["mouseout", "mouseover"]),
    ci("onMouseLeave", ["mouseout", "mouseover"]),
    ci("onPointerEnter", ["pointerout", "pointerover"]),
    ci("onPointerLeave", ["pointerout", "pointerover"]),
    Ba(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    Ba(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    Ba("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Ba(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    Ba(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    Ba(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
  var Du =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    D0 = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Du),
    );
  function Km(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var i = e[a],
        u = i.event;
      i = i.listeners;
      e: {
        var l = void 0;
        if (t)
          for (var n = i.length - 1; 0 <= n; n--) {
            var s = i[n],
              c = s.instance,
              v = s.currentTarget;
            if (((s = s.listener), c !== l && u.isPropagationStopped()))
              break e;
            (l = s), (u.currentTarget = v);
            try {
              l(u);
            } catch (x) {
              tl(x);
            }
            (u.currentTarget = null), (l = c);
          }
        else
          for (n = 0; n < i.length; n++) {
            if (
              ((s = i[n]),
              (c = s.instance),
              (v = s.currentTarget),
              (s = s.listener),
              c !== l && u.isPropagationStopped())
            )
              break e;
            (l = s), (u.currentTarget = v);
            try {
              l(u);
            } catch (x) {
              tl(x);
            }
            (u.currentTarget = null), (l = c);
          }
      }
    }
  }
  function se(e, t) {
    var a = t[mn];
    a === void 0 && (a = t[mn] = new Set());
    var i = e + "__bubble";
    a.has(i) || (Jm(t, e, 2, !1), a.add(i));
  }
  function Ps(e, t, a) {
    var i = 0;
    t && (i |= 4), Jm(a, e, i, t);
  }
  var wl = "_reactListening" + Math.random().toString(36).slice(2);
  function ec(e) {
    if (!e[wl]) {
      (e[wl] = !0),
        Yc.forEach(function (a) {
          a !== "selectionchange" && (D0.has(a) || Ps(a, !1, e), Ps(a, !0, e));
        });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[wl] || ((t[wl] = !0), Ps("selectionchange", !1, t));
    }
  }
  function Jm(e, t, a, i) {
    switch (Tf(t)) {
      case 2:
        var u = ip;
        break;
      case 8:
        u = up;
        break;
      default:
        u = vc;
    }
    (a = u.bind(null, t, a, e)),
      (u = void 0),
      !xn ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (u = !0),
      i
        ? u !== void 0
          ? e.addEventListener(t, a, { capture: !0, passive: u })
          : e.addEventListener(t, a, !0)
        : u !== void 0
          ? e.addEventListener(t, a, { passive: u })
          : e.addEventListener(t, a, !1);
  }
  function tc(e, t, a, i, u) {
    var l = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null)
      e: for (;;) {
        if (i === null) return;
        var n = i.tag;
        if (n === 3 || n === 4) {
          var s = i.stateNode.containerInfo;
          if (s === u) break;
          if (n === 4)
            for (n = i.return; n !== null; ) {
              var c = n.tag;
              if ((c === 3 || c === 4) && n.stateNode.containerInfo === u)
                return;
              n = n.return;
            }
          for (; s !== null; ) {
            if (((n = li(s)), n === null)) return;
            if (((c = n.tag), c === 5 || c === 6 || c === 26 || c === 27)) {
              i = l = n;
              continue e;
            }
            s = s.parentNode;
          }
        }
        i = i.return;
      }
    Ic(function () {
      var v = l,
        x = hn(a),
        A = [];
      e: {
        var g = zr.get(e);
        if (g !== void 0) {
          var h = Iu,
            U = e;
          switch (e) {
            case "keypress":
              if ($u(a) === 0) break e;
            case "keydown":
            case "keyup":
              h = Sd;
              break;
            case "focusin":
              (U = "focus"), (h = Tn);
              break;
            case "focusout":
              (U = "blur"), (h = Tn);
              break;
            case "beforeblur":
            case "afterblur":
              h = Tn;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              h = tr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              h = od;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              h = Ed;
              break;
            case Sr:
            case Ar:
            case Tr:
              h = dd;
              break;
            case Er:
              h = Nd;
              break;
            case "scroll":
            case "scrollend":
              h = cd;
              break;
            case "wheel":
              h = Dd;
              break;
            case "copy":
            case "cut":
            case "paste":
              h = vd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              h = ir;
              break;
            case "toggle":
            case "beforetoggle":
              h = jd;
          }
          var k = (t & 4) !== 0,
            Ee = !k && (e === "scroll" || e === "scrollend"),
            d = k ? (g !== null ? g + "Capture" : null) : g;
          k = [];
          for (var o = v, p; o !== null; ) {
            var q = o;
            if (
              ((p = q.stateNode),
              (q = q.tag),
              (q !== 5 && q !== 26 && q !== 27) ||
                p === null ||
                d === null ||
                ((q = Fi(o, d)), q != null && k.push(Ou(o, q, p))),
              Ee)
            )
              break;
            o = o.return;
          }
          0 < k.length &&
            ((g = new h(g, U, null, a, x)), A.push({ event: g, listeners: k }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((g = e === "mouseover" || e === "pointerover"),
            (h = e === "mouseout" || e === "pointerout"),
            g &&
              a !== gn &&
              (U = a.relatedTarget || a.fromElement) &&
              (li(U) || U[ui]))
          )
            break e;
          if (
            (h || g) &&
            ((g =
              x.window === x
                ? x
                : (g = x.ownerDocument)
                  ? g.defaultView || g.parentWindow
                  : window),
            h
              ? ((U = a.relatedTarget || a.toElement),
                (h = v),
                (U = U ? li(U) : null),
                U !== null &&
                  ((Ee = G(U)),
                  (k = U.tag),
                  U !== Ee || (k !== 5 && k !== 27 && k !== 6)) &&
                  (U = null))
              : ((h = null), (U = v)),
            h !== U)
          ) {
            if (
              ((k = tr),
              (q = "onMouseLeave"),
              (d = "onMouseEnter"),
              (o = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((k = ir),
                (q = "onPointerLeave"),
                (d = "onPointerEnter"),
                (o = "pointer")),
              (Ee = h == null ? g : $i(h)),
              (p = U == null ? g : $i(U)),
              (g = new k(q, o + "leave", h, a, x)),
              (g.target = Ee),
              (g.relatedTarget = p),
              (q = null),
              li(x) === v &&
                ((k = new k(d, o + "enter", U, a, x)),
                (k.target = p),
                (k.relatedTarget = Ee),
                (q = k)),
              (Ee = q),
              h && U)
            )
              t: {
                for (k = O0, d = h, o = U, p = 0, q = d; q; q = k(q)) p++;
                q = 0;
                for (var Q = o; Q; Q = k(Q)) q++;
                for (; 0 < p - q; ) (d = k(d)), p--;
                for (; 0 < q - p; ) (o = k(o)), q--;
                for (; p--; ) {
                  if (d === o || (o !== null && d === o.alternate)) {
                    k = d;
                    break t;
                  }
                  (d = k(d)), (o = k(o));
                }
                k = null;
              }
            else k = null;
            h !== null && Wm(A, g, h, k, !1),
              U !== null && Ee !== null && Wm(A, Ee, U, k, !0);
          }
        }
        e: {
          if (
            ((g = v ? $i(v) : window),
            (h = g.nodeName && g.nodeName.toLowerCase()),
            h === "select" || (h === "input" && g.type === "file"))
          )
            var pe = mr;
          else if (rr(g))
            if (fr) pe = wd;
            else {
              pe = Gd;
              var B = Bd;
            }
          else
            (h = g.nodeName),
              !h ||
              h.toLowerCase() !== "input" ||
              (g.type !== "checkbox" && g.type !== "radio")
                ? v && bn(v.elementType) && (pe = mr)
                : (pe = Yd);
          if (pe && (pe = pe(e, v))) {
            or(A, pe, a, x);
            break e;
          }
          B && B(e, g, v),
            e === "focusout" &&
              v &&
              g.type === "number" &&
              v.memoizedProps.value != null &&
              vn(g, "number", g.value);
        }
        switch (((B = v ? $i(v) : window), e)) {
          case "focusin":
            (rr(B) || B.contentEditable === "true") &&
              ((pi = B), (On = v), (lu = null));
            break;
          case "focusout":
            lu = On = pi = null;
            break;
          case "mousedown":
            jn = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (jn = !1), xr(A, a, x);
            break;
          case "selectionchange":
            if (Xd) break;
          case "keydown":
          case "keyup":
            xr(A, a, x);
        }
        var ie;
        if (zn)
          e: {
            switch (e) {
              case "compositionstart":
                var re = "onCompositionStart";
                break e;
              case "compositionend":
                re = "onCompositionEnd";
                break e;
              case "compositionupdate":
                re = "onCompositionUpdate";
                break e;
            }
            re = void 0;
          }
        else
          di
            ? sr(e, a) && (re = "onCompositionEnd")
            : e === "keydown" &&
              a.keyCode === 229 &&
              (re = "onCompositionStart");
        re &&
          (ur &&
            a.locale !== "ko" &&
            (di || re !== "onCompositionStart"
              ? re === "onCompositionEnd" && di && (ie = Pc())
              : ((oa = x),
                (qn = "value" in oa ? oa.value : oa.textContent),
                (di = !0))),
          (B = Ql(v, re)),
          0 < B.length &&
            ((re = new ar(re, e, null, a, x)),
            A.push({ event: re, listeners: B }),
            ie
              ? (re.data = ie)
              : ((ie = cr(a)), ie !== null && (re.data = ie)))),
          (ie = _d ? Ud(e, a) : Rd(e, a)) &&
            ((re = Ql(v, "onBeforeInput")),
            0 < re.length &&
              ((B = new ar("onBeforeInput", "beforeinput", null, a, x)),
              A.push({ event: B, listeners: re }),
              (B.data = ie))),
          z0(A, e, v, a, x);
      }
      Km(A, t);
    });
  }
  function Ou(e, t, a) {
    return { instance: e, listener: t, currentTarget: a };
  }
  function Ql(e, t) {
    for (var a = t + "Capture", i = []; e !== null; ) {
      var u = e,
        l = u.stateNode;
      if (
        ((u = u.tag),
        (u !== 5 && u !== 26 && u !== 27) ||
          l === null ||
          ((u = Fi(e, a)),
          u != null && i.unshift(Ou(e, u, l)),
          (u = Fi(e, t)),
          u != null && i.push(Ou(e, u, l))),
        e.tag === 3)
      )
        return i;
      e = e.return;
    }
    return [];
  }
  function O0(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Wm(e, t, a, i, u) {
    for (var l = t._reactName, n = []; a !== null && a !== i; ) {
      var s = a,
        c = s.alternate,
        v = s.stateNode;
      if (((s = s.tag), c !== null && c === i)) break;
      (s !== 5 && s !== 26 && s !== 27) ||
        v === null ||
        ((c = v),
        u
          ? ((v = Fi(a, l)), v != null && n.unshift(Ou(a, v, c)))
          : u || ((v = Fi(a, l)), v != null && n.push(Ou(a, v, c)))),
        (a = a.return);
    }
    n.length !== 0 && e.push({ event: t, listeners: n });
  }
  var j0 = /\r\n?/g,
    C0 = /\u0000|\uFFFD/g;
  function $m(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        j0,
        `
`,
      )
      .replace(C0, "");
  }
  function Fm(e, t) {
    return (t = $m(t)), $m(e) === t;
  }
  function Te(e, t, a, i, u, l) {
    switch (a) {
      case "children":
        typeof i == "string"
          ? t === "body" || (t === "textarea" && i === "") || oi(e, i)
          : (typeof i == "number" || typeof i == "bigint") &&
            t !== "body" &&
            oi(e, "" + i);
        break;
      case "className":
        ku(e, "class", i);
        break;
      case "tabIndex":
        ku(e, "tabindex", i);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ku(e, a, i);
        break;
      case "style":
        $c(e, i, l);
        break;
      case "data":
        if (t !== "object") {
          ku(e, "data", i);
          break;
        }
      case "src":
      case "href":
        if (i === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (
          i == null ||
          typeof i == "function" ||
          typeof i == "symbol" ||
          typeof i == "boolean"
        ) {
          e.removeAttribute(a);
          break;
        }
        (i = Ju("" + i)), e.setAttribute(a, i);
        break;
      case "action":
      case "formAction":
        if (typeof i == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof l == "function" &&
            (a === "formAction"
              ? (t !== "input" && Te(e, t, "name", u.name, u, null),
                Te(e, t, "formEncType", u.formEncType, u, null),
                Te(e, t, "formMethod", u.formMethod, u, null),
                Te(e, t, "formTarget", u.formTarget, u, null))
              : (Te(e, t, "encType", u.encType, u, null),
                Te(e, t, "method", u.method, u, null),
                Te(e, t, "target", u.target, u, null)));
        if (i == null || typeof i == "symbol" || typeof i == "boolean") {
          e.removeAttribute(a);
          break;
        }
        (i = Ju("" + i)), e.setAttribute(a, i);
        break;
      case "onClick":
        i != null && (e.onclick = Qt);
        break;
      case "onScroll":
        i != null && se("scroll", e);
        break;
      case "onScrollEnd":
        i != null && se("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i)) throw Error(f(61));
          if (((a = i.__html), a != null)) {
            if (u.children != null) throw Error(f(60));
            e.innerHTML = a;
          }
        }
        break;
      case "multiple":
        e.multiple = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "muted":
        e.muted = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          i == null ||
          typeof i == "function" ||
          typeof i == "boolean" ||
          typeof i == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        (a = Ju("" + i)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        i != null && typeof i != "function" && typeof i != "symbol"
          ? e.setAttribute(a, "" + i)
          : e.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        i && typeof i != "function" && typeof i != "symbol"
          ? e.setAttribute(a, "")
          : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        i === !0
          ? e.setAttribute(a, "")
          : i !== !1 &&
              i != null &&
              typeof i != "function" &&
              typeof i != "symbol"
            ? e.setAttribute(a, i)
            : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        !isNaN(i) &&
        1 <= i
          ? e.setAttribute(a, i)
          : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        i == null || typeof i == "function" || typeof i == "symbol" || isNaN(i)
          ? e.removeAttribute(a)
          : e.setAttribute(a, i);
        break;
      case "popover":
        se("beforetoggle", e), se("toggle", e), Vu(e, "popover", i);
        break;
      case "xlinkActuate":
        wt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", i);
        break;
      case "xlinkArcrole":
        wt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", i);
        break;
      case "xlinkRole":
        wt(e, "http://www.w3.org/1999/xlink", "xlink:role", i);
        break;
      case "xlinkShow":
        wt(e, "http://www.w3.org/1999/xlink", "xlink:show", i);
        break;
      case "xlinkTitle":
        wt(e, "http://www.w3.org/1999/xlink", "xlink:title", i);
        break;
      case "xlinkType":
        wt(e, "http://www.w3.org/1999/xlink", "xlink:type", i);
        break;
      case "xmlBase":
        wt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", i);
        break;
      case "xmlLang":
        wt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", i);
        break;
      case "xmlSpace":
        wt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", i);
        break;
      case "is":
        Vu(e, "is", i);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) ||
          (a[0] !== "o" && a[0] !== "O") ||
          (a[1] !== "n" && a[1] !== "N")) &&
          ((a = nd.get(a) || a), Vu(e, a, i));
    }
  }
  function ac(e, t, a, i, u, l) {
    switch (a) {
      case "style":
        $c(e, i, l);
        break;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i)) throw Error(f(61));
          if (((a = i.__html), a != null)) {
            if (u.children != null) throw Error(f(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof i == "string"
          ? oi(e, i)
          : (typeof i == "number" || typeof i == "bigint") && oi(e, "" + i);
        break;
      case "onScroll":
        i != null && se("scroll", e);
        break;
      case "onScrollEnd":
        i != null && se("scrollend", e);
        break;
      case "onClick":
        i != null && (e.onclick = Qt);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!wc.hasOwnProperty(a))
          e: {
            if (
              a[0] === "o" &&
              a[1] === "n" &&
              ((u = a.endsWith("Capture")),
              (t = a.slice(2, u ? a.length - 7 : void 0)),
              (l = e[lt] || null),
              (l = l != null ? l[a] : null),
              typeof l == "function" && e.removeEventListener(t, l, u),
              typeof i == "function")
            ) {
              typeof l != "function" &&
                l !== null &&
                (a in e
                  ? (e[a] = null)
                  : e.hasAttribute(a) && e.removeAttribute(a)),
                e.addEventListener(t, i, u);
              break e;
            }
            a in e
              ? (e[a] = i)
              : i === !0
                ? e.setAttribute(a, "")
                : Vu(e, a, i);
          }
    }
  }
  function tt(e, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        se("error", e), se("load", e);
        var i = !1,
          u = !1,
          l;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var n = a[l];
            if (n != null)
              switch (l) {
                case "src":
                  i = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, t));
                default:
                  Te(e, t, l, n, a, null);
              }
          }
        u && Te(e, t, "srcSet", a.srcSet, a, null),
          i && Te(e, t, "src", a.src, a, null);
        return;
      case "input":
        se("invalid", e);
        var s = (l = n = u = null),
          c = null,
          v = null;
        for (i in a)
          if (a.hasOwnProperty(i)) {
            var x = a[i];
            if (x != null)
              switch (i) {
                case "name":
                  u = x;
                  break;
                case "type":
                  n = x;
                  break;
                case "checked":
                  c = x;
                  break;
                case "defaultChecked":
                  v = x;
                  break;
                case "value":
                  l = x;
                  break;
                case "defaultValue":
                  s = x;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (x != null) throw Error(f(137, t));
                  break;
                default:
                  Te(e, t, i, x, a, null);
              }
          }
        kc(e, l, s, c, v, n, u, !1);
        return;
      case "select":
        se("invalid", e), (i = n = l = null);
        for (u in a)
          if (a.hasOwnProperty(u) && ((s = a[u]), s != null))
            switch (u) {
              case "value":
                l = s;
                break;
              case "defaultValue":
                n = s;
                break;
              case "multiple":
                i = s;
              default:
                Te(e, t, u, s, a, null);
            }
        (t = l),
          (a = n),
          (e.multiple = !!i),
          t != null ? ri(e, !!i, t, !1) : a != null && ri(e, !!i, a, !0);
        return;
      case "textarea":
        se("invalid", e), (l = u = i = null);
        for (n in a)
          if (a.hasOwnProperty(n) && ((s = a[n]), s != null))
            switch (n) {
              case "value":
                i = s;
                break;
              case "defaultValue":
                u = s;
                break;
              case "children":
                l = s;
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(f(91));
                break;
              default:
                Te(e, t, n, s, a, null);
            }
        Jc(e, i, u, l);
        return;
      case "option":
        for (c in a)
          if (a.hasOwnProperty(c) && ((i = a[c]), i != null))
            switch (c) {
              case "selected":
                e.selected =
                  i && typeof i != "function" && typeof i != "symbol";
                break;
              default:
                Te(e, t, c, i, a, null);
            }
        return;
      case "dialog":
        se("beforetoggle", e), se("toggle", e), se("cancel", e), se("close", e);
        break;
      case "iframe":
      case "object":
        se("load", e);
        break;
      case "video":
      case "audio":
        for (i = 0; i < Du.length; i++) se(Du[i], e);
        break;
      case "image":
        se("error", e), se("load", e);
        break;
      case "details":
        se("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        se("error", e), se("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (v in a)
          if (a.hasOwnProperty(v) && ((i = a[v]), i != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, t));
              default:
                Te(e, t, v, i, a, null);
            }
        return;
      default:
        if (bn(t)) {
          for (x in a)
            a.hasOwnProperty(x) &&
              ((i = a[x]), i !== void 0 && ac(e, t, x, i, a, void 0));
          return;
        }
    }
    for (s in a)
      a.hasOwnProperty(s) && ((i = a[s]), i != null && Te(e, t, s, i, a, null));
  }
  function _0(e, t, a, i) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null,
          l = null,
          n = null,
          s = null,
          c = null,
          v = null,
          x = null;
        for (h in a) {
          var A = a[h];
          if (a.hasOwnProperty(h) && A != null)
            switch (h) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                c = A;
              default:
                i.hasOwnProperty(h) || Te(e, t, h, null, i, A);
            }
        }
        for (var g in i) {
          var h = i[g];
          if (((A = a[g]), i.hasOwnProperty(g) && (h != null || A != null)))
            switch (g) {
              case "type":
                l = h;
                break;
              case "name":
                u = h;
                break;
              case "checked":
                v = h;
                break;
              case "defaultChecked":
                x = h;
                break;
              case "value":
                n = h;
                break;
              case "defaultValue":
                s = h;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(f(137, t));
                break;
              default:
                h !== A && Te(e, t, g, h, i, A);
            }
        }
        pn(e, n, s, c, v, x, l, u);
        return;
      case "select":
        h = n = s = g = null;
        for (l in a)
          if (((c = a[l]), a.hasOwnProperty(l) && c != null))
            switch (l) {
              case "value":
                break;
              case "multiple":
                h = c;
              default:
                i.hasOwnProperty(l) || Te(e, t, l, null, i, c);
            }
        for (u in i)
          if (
            ((l = i[u]),
            (c = a[u]),
            i.hasOwnProperty(u) && (l != null || c != null))
          )
            switch (u) {
              case "value":
                g = l;
                break;
              case "defaultValue":
                s = l;
                break;
              case "multiple":
                n = l;
              default:
                l !== c && Te(e, t, u, l, i, c);
            }
        (t = s),
          (a = n),
          (i = h),
          g != null
            ? ri(e, !!a, g, !1)
            : !!i != !!a &&
              (t != null ? ri(e, !!a, t, !0) : ri(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        h = g = null;
        for (s in a)
          if (
            ((u = a[s]),
            a.hasOwnProperty(s) && u != null && !i.hasOwnProperty(s))
          )
            switch (s) {
              case "value":
                break;
              case "children":
                break;
              default:
                Te(e, t, s, null, i, u);
            }
        for (n in i)
          if (
            ((u = i[n]),
            (l = a[n]),
            i.hasOwnProperty(n) && (u != null || l != null))
          )
            switch (n) {
              case "value":
                g = u;
                break;
              case "defaultValue":
                h = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(f(91));
                break;
              default:
                u !== l && Te(e, t, n, u, i, l);
            }
        Kc(e, g, h);
        return;
      case "option":
        for (var U in a)
          if (
            ((g = a[U]),
            a.hasOwnProperty(U) && g != null && !i.hasOwnProperty(U))
          )
            switch (U) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Te(e, t, U, null, i, g);
            }
        for (c in i)
          if (
            ((g = i[c]),
            (h = a[c]),
            i.hasOwnProperty(c) && g !== h && (g != null || h != null))
          )
            switch (c) {
              case "selected":
                e.selected =
                  g && typeof g != "function" && typeof g != "symbol";
                break;
              default:
                Te(e, t, c, g, i, h);
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var k in a)
          (g = a[k]),
            a.hasOwnProperty(k) &&
              g != null &&
              !i.hasOwnProperty(k) &&
              Te(e, t, k, null, i, g);
        for (v in i)
          if (
            ((g = i[v]),
            (h = a[v]),
            i.hasOwnProperty(v) && g !== h && (g != null || h != null))
          )
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null) throw Error(f(137, t));
                break;
              default:
                Te(e, t, v, g, i, h);
            }
        return;
      default:
        if (bn(t)) {
          for (var Ee in a)
            (g = a[Ee]),
              a.hasOwnProperty(Ee) &&
                g !== void 0 &&
                !i.hasOwnProperty(Ee) &&
                ac(e, t, Ee, void 0, i, g);
          for (x in i)
            (g = i[x]),
              (h = a[x]),
              !i.hasOwnProperty(x) ||
                g === h ||
                (g === void 0 && h === void 0) ||
                ac(e, t, x, g, i, h);
          return;
        }
    }
    for (var d in a)
      (g = a[d]),
        a.hasOwnProperty(d) &&
          g != null &&
          !i.hasOwnProperty(d) &&
          Te(e, t, d, null, i, g);
    for (A in i)
      (g = i[A]),
        (h = a[A]),
        !i.hasOwnProperty(A) ||
          g === h ||
          (g == null && h == null) ||
          Te(e, t, A, g, i, h);
  }
  function Im(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function U0() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var e = 0, t = 0, a = performance.getEntriesByType("resource"), i = 0;
        i < a.length;
        i++
      ) {
        var u = a[i],
          l = u.transferSize,
          n = u.initiatorType,
          s = u.duration;
        if (l && s && Im(n)) {
          for (n = 0, s = u.responseEnd, i += 1; i < a.length; i++) {
            var c = a[i],
              v = c.startTime;
            if (v > s) break;
            var x = c.transferSize,
              A = c.initiatorType;
            x &&
              Im(A) &&
              ((c = c.responseEnd), (n += x * (c < s ? 1 : (s - v) / (c - v))));
          }
          if ((--i, (t += (8 * (l + n)) / (u.duration / 1e3)), e++, 10 < e))
            break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection &&
      ((e = navigator.connection.downlink), typeof e == "number")
      ? e
      : 5;
  }
  var ic = null,
    uc = null;
  function Xl(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Pm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ef(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function lc(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var nc = null;
  function R0() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === nc
        ? !1
        : ((nc = e), !0)
      : ((nc = null), !1);
  }
  var tf = typeof setTimeout == "function" ? setTimeout : void 0,
    H0 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    af = typeof Promise == "function" ? Promise : void 0,
    L0 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof af < "u"
          ? function (e) {
              return af.resolve(null).then(e).catch(B0);
            }
          : tf;
  function B0(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function Na(e) {
    return e === "head";
  }
  function uf(e, t) {
    var a = t,
      i = 0;
    do {
      var u = a.nextSibling;
      if ((e.removeChild(a), u && u.nodeType === 8))
        if (((a = u.data), a === "/$" || a === "/&")) {
          if (i === 0) {
            e.removeChild(u), wi(t);
            return;
          }
          i--;
        } else if (
          a === "$" ||
          a === "$?" ||
          a === "$~" ||
          a === "$!" ||
          a === "&"
        )
          i++;
        else if (a === "html") ju(e.ownerDocument.documentElement);
        else if (a === "head") {
          (a = e.ownerDocument.head), ju(a);
          for (var l = a.firstChild; l; ) {
            var n = l.nextSibling,
              s = l.nodeName;
            l[Wi] ||
              s === "SCRIPT" ||
              s === "STYLE" ||
              (s === "LINK" && l.rel.toLowerCase() === "stylesheet") ||
              a.removeChild(l),
              (l = n);
          }
        } else a === "body" && ju(e.ownerDocument.body);
      a = u;
    } while (a);
    wi(t);
  }
  function lf(e, t) {
    var a = e;
    e = 0;
    do {
      var i = a.nextSibling;
      if (
        (a.nodeType === 1
          ? t
            ? ((a._stashedDisplay = a.style.display),
              (a.style.display = "none"))
            : ((a.style.display = a._stashedDisplay || ""),
              a.getAttribute("style") === "" && a.removeAttribute("style"))
          : a.nodeType === 3 &&
            (t
              ? ((a._stashedText = a.nodeValue), (a.nodeValue = ""))
              : (a.nodeValue = a._stashedText || "")),
        i && i.nodeType === 8)
      )
        if (((a = i.data), a === "/$")) {
          if (e === 0) break;
          e--;
        } else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || e++;
      a = i;
    } while (a);
  }
  function sc(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (((t = t.nextSibling), a.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          sc(a), fn(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function G0(e, t, a, i) {
    for (; e.nodeType === 1; ) {
      var u = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!i && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (i) {
        if (!e[Wi])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((l = e.getAttribute("rel")),
                l === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                l !== u.rel ||
                e.getAttribute("href") !==
                  (u.href == null || u.href === "" ? null : u.href) ||
                e.getAttribute("crossorigin") !==
                  (u.crossOrigin == null ? null : u.crossOrigin) ||
                e.getAttribute("title") !== (u.title == null ? null : u.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((l = e.getAttribute("src")),
                (l !== (u.src == null ? null : u.src) ||
                  e.getAttribute("type") !== (u.type == null ? null : u.type) ||
                  e.getAttribute("crossorigin") !==
                    (u.crossOrigin == null ? null : u.crossOrigin)) &&
                  l &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var l = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === l) return e;
      } else return e;
      if (((e = Dt(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function Y0(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !a) ||
        ((e = Dt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function nf(e, t) {
    for (; e.nodeType !== 8; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !t) ||
        ((e = Dt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function cc(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function rc(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState !== "loading")
    );
  }
  function w0(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading") t();
    else {
      var i = function () {
        t(), a.removeEventListener("DOMContentLoaded", i);
      };
      a.addEventListener("DOMContentLoaded", i), (e._reactRetry = i);
    }
  }
  function Dt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
          t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&" ||
            t === "F!" ||
            t === "F")
        )
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var oc = null;
  function sf(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0) return Dt(e.nextSibling);
          t--;
        } else
          (a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&") ||
            t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function cf(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else (a !== "/$" && a !== "/&") || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function rf(e, t, a) {
    switch (((t = Xl(a)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(f(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(f(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(f(454));
        return e;
      default:
        throw Error(f(451));
    }
  }
  function ju(e) {
    for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
    fn(e);
  }
  var Ot = new Map(),
    of = new Set();
  function Zl(e) {
    return typeof e.getRootNode == "function"
      ? e.getRootNode()
      : e.nodeType === 9
        ? e
        : e.ownerDocument;
  }
  var ua = N.d;
  N.d = { f: Q0, r: X0, D: Z0, C: V0, L: k0, m: K0, X: W0, S: J0, M: $0 };
  function Q0() {
    var e = ua.f(),
      t = Rl();
    return e || t;
  }
  function X0(e) {
    var t = ni(e);
    t !== null && t.tag === 5 && t.type === "form" ? zo(t) : ua.r(e);
  }
  var Bi = typeof document > "u" ? null : document;
  function mf(e, t, a) {
    var i = Bi;
    if (i && typeof t == "string" && t) {
      var u = St(t);
      (u = 'link[rel="' + e + '"][href="' + u + '"]'),
        typeof a == "string" && (u += '[crossorigin="' + a + '"]'),
        of.has(u) ||
          (of.add(u),
          (e = { rel: e, crossOrigin: a, href: t }),
          i.querySelector(u) === null &&
            ((t = i.createElement("link")),
            tt(t, "link", e),
            Je(t),
            i.head.appendChild(t)));
    }
  }
  function Z0(e) {
    ua.D(e), mf("dns-prefetch", e, null);
  }
  function V0(e, t) {
    ua.C(e, t), mf("preconnect", e, t);
  }
  function k0(e, t, a) {
    ua.L(e, t, a);
    var i = Bi;
    if (i && e && t) {
      var u = 'link[rel="preload"][as="' + St(t) + '"]';
      t === "image" && a && a.imageSrcSet
        ? ((u += '[imagesrcset="' + St(a.imageSrcSet) + '"]'),
          typeof a.imageSizes == "string" &&
            (u += '[imagesizes="' + St(a.imageSizes) + '"]'))
        : (u += '[href="' + St(e) + '"]');
      var l = u;
      switch (t) {
        case "style":
          l = Gi(e);
          break;
        case "script":
          l = Yi(e);
      }
      Ot.has(l) ||
        ((e = R(
          {
            rel: "preload",
            href: t === "image" && a && a.imageSrcSet ? void 0 : e,
            as: t,
          },
          a,
        )),
        Ot.set(l, e),
        i.querySelector(u) !== null ||
          (t === "style" && i.querySelector(Cu(l))) ||
          (t === "script" && i.querySelector(_u(l))) ||
          ((t = i.createElement("link")),
          tt(t, "link", e),
          Je(t),
          i.head.appendChild(t)));
    }
  }
  function K0(e, t) {
    ua.m(e, t);
    var a = Bi;
    if (a && e) {
      var i = t && typeof t.as == "string" ? t.as : "script",
        u =
          'link[rel="modulepreload"][as="' + St(i) + '"][href="' + St(e) + '"]',
        l = u;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          l = Yi(e);
      }
      if (
        !Ot.has(l) &&
        ((e = R({ rel: "modulepreload", href: e }, t)),
        Ot.set(l, e),
        a.querySelector(u) === null)
      ) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(_u(l))) return;
        }
        (i = a.createElement("link")),
          tt(i, "link", e),
          Je(i),
          a.head.appendChild(i);
      }
    }
  }
  function J0(e, t, a) {
    ua.S(e, t, a);
    var i = Bi;
    if (i && e) {
      var u = si(i).hoistableStyles,
        l = Gi(e);
      t = t || "default";
      var n = u.get(l);
      if (!n) {
        var s = { loading: 0, preload: null };
        if ((n = i.querySelector(Cu(l)))) s.loading = 5;
        else {
          (e = R({ rel: "stylesheet", href: e, "data-precedence": t }, a)),
            (a = Ot.get(l)) && mc(e, a);
          var c = (n = i.createElement("link"));
          Je(c),
            tt(c, "link", e),
            (c._p = new Promise(function (v, x) {
              (c.onload = v), (c.onerror = x);
            })),
            c.addEventListener("load", function () {
              s.loading |= 1;
            }),
            c.addEventListener("error", function () {
              s.loading |= 2;
            }),
            (s.loading |= 4),
            Vl(n, t, i);
        }
        (n = { type: "stylesheet", instance: n, count: 1, state: s }),
          u.set(l, n);
      }
    }
  }
  function W0(e, t) {
    ua.X(e, t);
    var a = Bi;
    if (a && e) {
      var i = si(a).hoistableScripts,
        u = Yi(e),
        l = i.get(u);
      l ||
        ((l = a.querySelector(_u(u))),
        l ||
          ((e = R({ src: e, async: !0 }, t)),
          (t = Ot.get(u)) && fc(e, t),
          (l = a.createElement("script")),
          Je(l),
          tt(l, "link", e),
          a.head.appendChild(l)),
        (l = { type: "script", instance: l, count: 1, state: null }),
        i.set(u, l));
    }
  }
  function $0(e, t) {
    ua.M(e, t);
    var a = Bi;
    if (a && e) {
      var i = si(a).hoistableScripts,
        u = Yi(e),
        l = i.get(u);
      l ||
        ((l = a.querySelector(_u(u))),
        l ||
          ((e = R({ src: e, async: !0, type: "module" }, t)),
          (t = Ot.get(u)) && fc(e, t),
          (l = a.createElement("script")),
          Je(l),
          tt(l, "link", e),
          a.head.appendChild(l)),
        (l = { type: "script", instance: l, count: 1, state: null }),
        i.set(u, l));
    }
  }
  function ff(e, t, a, i) {
    var u = (u = ue.current) ? Zl(u) : null;
    if (!u) throw Error(f(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string"
          ? ((t = Gi(a.href)),
            (a = si(u).hoistableStyles),
            (i = a.get(t)),
            i ||
              ((i = { type: "style", instance: null, count: 0, state: null }),
              a.set(t, i)),
            i)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          a.rel === "stylesheet" &&
          typeof a.href == "string" &&
          typeof a.precedence == "string"
        ) {
          e = Gi(a.href);
          var l = si(u).hoistableStyles,
            n = l.get(e);
          if (
            (n ||
              ((u = u.ownerDocument || u),
              (n = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              l.set(e, n),
              (l = u.querySelector(Cu(e))) &&
                !l._p &&
                ((n.instance = l), (n.state.loading = 5)),
              Ot.has(e) ||
                ((a = {
                  rel: "preload",
                  as: "style",
                  href: a.href,
                  crossOrigin: a.crossOrigin,
                  integrity: a.integrity,
                  media: a.media,
                  hrefLang: a.hrefLang,
                  referrerPolicy: a.referrerPolicy,
                }),
                Ot.set(e, a),
                l || F0(u, e, a, n.state))),
            t && i === null)
          )
            throw Error(f(528, ""));
          return n;
        }
        if (t && i !== null) throw Error(f(529, ""));
        return null;
      case "script":
        return (
          (t = a.async),
          (a = a.src),
          typeof a == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((t = Yi(a)),
              (a = si(u).hoistableScripts),
              (i = a.get(t)),
              i ||
                ((i = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                a.set(t, i)),
              i)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(f(444, e));
    }
  }
  function Gi(e) {
    return 'href="' + St(e) + '"';
  }
  function Cu(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function df(e) {
    return R({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function F0(e, t, a, i) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]")
      ? (i.loading = 1)
      : ((t = e.createElement("link")),
        (i.preload = t),
        t.addEventListener("load", function () {
          return (i.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (i.loading |= 2);
        }),
        tt(t, "link", a),
        Je(t),
        e.head.appendChild(t));
  }
  function Yi(e) {
    return '[src="' + St(e) + '"]';
  }
  function _u(e) {
    return "script[async]" + e;
  }
  function pf(e, t, a) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var i = e.querySelector('style[data-href~="' + St(a.href) + '"]');
          if (i) return (t.instance = i), Je(i), i;
          var u = R({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null,
          });
          return (
            (i = (e.ownerDocument || e).createElement("style")),
            Je(i),
            tt(i, "style", u),
            Vl(i, a.precedence, e),
            (t.instance = i)
          );
        case "stylesheet":
          u = Gi(a.href);
          var l = e.querySelector(Cu(u));
          if (l) return (t.state.loading |= 4), (t.instance = l), Je(l), l;
          (i = df(a)),
            (u = Ot.get(u)) && mc(i, u),
            (l = (e.ownerDocument || e).createElement("link")),
            Je(l);
          var n = l;
          return (
            (n._p = new Promise(function (s, c) {
              (n.onload = s), (n.onerror = c);
            })),
            tt(l, "link", i),
            (t.state.loading |= 4),
            Vl(l, a.precedence, e),
            (t.instance = l)
          );
        case "script":
          return (
            (l = Yi(a.src)),
            (u = e.querySelector(_u(l)))
              ? ((t.instance = u), Je(u), u)
              : ((i = a),
                (u = Ot.get(l)) && ((i = R({}, a)), fc(i, u)),
                (e = e.ownerDocument || e),
                (u = e.createElement("script")),
                Je(u),
                tt(u, "link", i),
                e.head.appendChild(u),
                (t.instance = u))
          );
        case "void":
          return null;
        default:
          throw Error(f(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((i = t.instance), (t.state.loading |= 4), Vl(i, a.precedence, e));
    return t.instance;
  }
  function Vl(e, t, a) {
    for (
      var i = a.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        u = i.length ? i[i.length - 1] : null,
        l = u,
        n = 0;
      n < i.length;
      n++
    ) {
      var s = i[n];
      if (s.dataset.precedence === t) l = s;
      else if (l !== u) break;
    }
    l
      ? l.parentNode.insertBefore(e, l.nextSibling)
      : ((t = a.nodeType === 9 ? a.head : a), t.insertBefore(e, t.firstChild));
  }
  function mc(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title);
  }
  function fc(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity);
  }
  var kl = null;
  function vf(e, t, a) {
    if (kl === null) {
      var i = new Map(),
        u = (kl = new Map());
      u.set(a, i);
    } else (u = kl), (i = u.get(a)), i || ((i = new Map()), u.set(a, i));
    if (i.has(e)) return i;
    for (
      i.set(e, null), a = a.getElementsByTagName(e), u = 0;
      u < a.length;
      u++
    ) {
      var l = a[u];
      if (
        !(
          l[Wi] ||
          l[Fe] ||
          (e === "link" && l.getAttribute("rel") === "stylesheet")
        ) &&
        l.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var n = l.getAttribute(t) || "";
        n = e + n;
        var s = i.get(n);
        s ? s.push(l) : i.set(n, [l]);
      }
    }
    return i;
  }
  function bf(e, t, a) {
    (e = e.ownerDocument || e),
      e.head.insertBefore(
        a,
        t === "title" ? e.querySelector("head > title") : null,
      );
  }
  function I0(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        switch (t.rel) {
          case "stylesheet":
            return (
              (e = t.disabled), typeof t.precedence == "string" && e == null
            );
          default:
            return !0;
        }
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function gf(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function P0(e, t, a, i) {
    if (
      a.type === "stylesheet" &&
      (typeof i.media != "string" || matchMedia(i.media).matches !== !1) &&
      (a.state.loading & 4) === 0
    ) {
      if (a.instance === null) {
        var u = Gi(i.href),
          l = t.querySelector(Cu(u));
        if (l) {
          (t = l._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (e.count++, (e = Kl.bind(e)), t.then(e, e)),
            (a.state.loading |= 4),
            (a.instance = l),
            Je(l);
          return;
        }
        (l = t.ownerDocument || t),
          (i = df(i)),
          (u = Ot.get(u)) && mc(i, u),
          (l = l.createElement("link")),
          Je(l);
        var n = l;
        (n._p = new Promise(function (s, c) {
          (n.onload = s), (n.onerror = c);
        })),
          tt(l, "link", i),
          (a.instance = l);
      }
      e.stylesheets === null && (e.stylesheets = new Map()),
        e.stylesheets.set(a, t),
        (t = a.state.preload) &&
          (a.state.loading & 3) === 0 &&
          (e.count++,
          (a = Kl.bind(e)),
          t.addEventListener("load", a),
          t.addEventListener("error", a));
    }
  }
  var dc = 0;
  function ep(e, t) {
    return (
      e.stylesheets && e.count === 0 && Wl(e, e.stylesheets),
      0 < e.count || 0 < e.imgCount
        ? function (a) {
            var i = setTimeout(function () {
              if ((e.stylesheets && Wl(e, e.stylesheets), e.unsuspend)) {
                var l = e.unsuspend;
                (e.unsuspend = null), l();
              }
            }, 6e4 + t);
            0 < e.imgBytes && dc === 0 && (dc = 62500 * U0());
            var u = setTimeout(
              function () {
                if (
                  ((e.waitingForImages = !1),
                  e.count === 0 &&
                    (e.stylesheets && Wl(e, e.stylesheets), e.unsuspend))
                ) {
                  var l = e.unsuspend;
                  (e.unsuspend = null), l();
                }
              },
              (e.imgBytes > dc ? 50 : 800) + t,
            );
            return (
              (e.unsuspend = a),
              function () {
                (e.unsuspend = null), clearTimeout(i), clearTimeout(u);
              }
            );
          }
        : null
    );
  }
  function Kl() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) Wl(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        (this.unsuspend = null), e();
      }
    }
  }
  var Jl = null;
  function Wl(e, t) {
    (e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (Jl = new Map()),
        t.forEach(tp, e),
        (Jl = null),
        Kl.call(e));
  }
  function tp(e, t) {
    if (!(t.state.loading & 4)) {
      var a = Jl.get(e);
      if (a) var i = a.get(null);
      else {
        (a = new Map()), Jl.set(e, a);
        for (
          var u = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            l = 0;
          l < u.length;
          l++
        ) {
          var n = u[l];
          (n.nodeName === "LINK" || n.getAttribute("media") !== "not all") &&
            (a.set(n.dataset.precedence, n), (i = n));
        }
        i && a.set(null, i);
      }
      (u = t.instance),
        (n = u.getAttribute("data-precedence")),
        (l = a.get(n) || i),
        l === i && a.set(null, u),
        a.set(n, u),
        this.count++,
        (i = Kl.bind(this)),
        u.addEventListener("load", i),
        u.addEventListener("error", i),
        l
          ? l.parentNode.insertBefore(u, l.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(u, e.firstChild)),
        (t.state.loading |= 4);
    }
  }
  var Uu = {
    $$typeof: he,
    Provider: null,
    Consumer: null,
    _currentValue: V,
    _currentValue2: V,
    _threadCount: 0,
  };
  function ap(e, t, a, i, u, l, n, s, c) {
    (this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = cn(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = cn(0)),
      (this.hiddenUpdates = cn(null)),
      (this.identifierPrefix = i),
      (this.onUncaughtError = u),
      (this.onCaughtError = l),
      (this.onRecoverableError = n),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = c),
      (this.incompleteTransitions = new Map());
  }
  function hf(e, t, a, i, u, l, n, s, c, v, x, A) {
    return (
      (e = new ap(e, t, a, n, c, v, x, A, s)),
      (t = 1),
      l === !0 && (t |= 24),
      (l = pt(3, null, null, t)),
      (e.current = l),
      (l.stateNode = e),
      (t = kn()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (l.memoizedState = { element: i, isDehydrated: a, cache: t }),
      $n(l),
      e
    );
  }
  function yf(e) {
    return e ? ((e = gi), e) : gi;
  }
  function xf(e, t, a, i, u, l) {
    (u = yf(u)),
      i.context === null ? (i.context = u) : (i.pendingContext = u),
      (i = ba(t)),
      (i.payload = { element: a }),
      (l = l === void 0 ? null : l),
      l !== null && (i.callback = l),
      (a = ga(e, i, t)),
      a !== null && (mt(a, e, t), fu(a, e, t));
  }
  function qf(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function pc(e, t) {
    qf(e, t), (e = e.alternate) && qf(e, t);
  }
  function Sf(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Qa(e, 67108864);
      t !== null && mt(t, e, 67108864), pc(e, 67108864);
    }
  }
  function Af(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = yt();
      t = rn(t);
      var a = Qa(e, t);
      a !== null && mt(a, e, t), pc(e, t);
    }
  }
  var $l = !0;
  function ip(e, t, a, i) {
    var u = y.T;
    y.T = null;
    var l = N.p;
    try {
      (N.p = 2), vc(e, t, a, i);
    } finally {
      (N.p = l), (y.T = u);
    }
  }
  function up(e, t, a, i) {
    var u = y.T;
    y.T = null;
    var l = N.p;
    try {
      (N.p = 8), vc(e, t, a, i);
    } finally {
      (N.p = l), (y.T = u);
    }
  }
  function vc(e, t, a, i) {
    if ($l) {
      var u = bc(i);
      if (u === null) tc(e, t, i, Fl, a), Ef(e, i);
      else if (np(u, e, t, a, i)) i.stopPropagation();
      else if ((Ef(e, i), t & 4 && -1 < lp.indexOf(e))) {
        for (; u !== null; ) {
          var l = ni(u);
          if (l !== null)
            switch (l.tag) {
              case 3:
                if (((l = l.stateNode), l.current.memoizedState.isDehydrated)) {
                  var n = La(l.pendingLanes);
                  if (n !== 0) {
                    var s = l;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; n; ) {
                      var c = 1 << (31 - Z(n));
                      (s.entanglements[1] |= c), (n &= ~c);
                    }
                    Gt(l), (ge & 6) === 0 && ((_l = it() + 500), Mu(0));
                  }
                }
                break;
              case 31:
              case 13:
                (s = Qa(l, 2)), s !== null && mt(s, l, 2), Rl(), pc(l, 2);
            }
          if (((l = bc(i)), l === null && tc(e, t, i, Fl, a), l === u)) break;
          u = l;
        }
        u !== null && i.stopPropagation();
      } else tc(e, t, i, null, a);
    }
  }
  function bc(e) {
    return (e = hn(e)), gc(e);
  }
  var Fl = null;
  function gc(e) {
    if (((Fl = null), (e = li(e)), e !== null)) {
      var t = G(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (((e = ae(t)), e !== null)) return e;
          e = null;
        } else if (a === 31) {
          if (((e = le(t)), e !== null)) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return (Fl = e), null;
  }
  function Tf(e) {
    switch (e) {
      case "beforetoggle":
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
      case "toggle":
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
        return 2;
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
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (nn()) {
          case Vi:
            return 2;
          case wu:
            return 8;
          case ai:
          case sn:
            return 32;
          case ki:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var hc = !1,
    Ma = null,
    Da = null,
    Oa = null,
    Ru = new Map(),
    Hu = new Map(),
    ja = [],
    lp =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function Ef(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ma = null;
        break;
      case "dragenter":
      case "dragleave":
        Da = null;
        break;
      case "mouseover":
      case "mouseout":
        Oa = null;
        break;
      case "pointerover":
      case "pointerout":
        Ru.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Hu.delete(t.pointerId);
    }
  }
  function Lu(e, t, a, i, u, l) {
    return e === null || e.nativeEvent !== l
      ? ((e = {
          blockedOn: t,
          domEventName: a,
          eventSystemFlags: i,
          nativeEvent: l,
          targetContainers: [u],
        }),
        t !== null && ((t = ni(t)), t !== null && Sf(t)),
        e)
      : ((e.eventSystemFlags |= i),
        (t = e.targetContainers),
        u !== null && t.indexOf(u) === -1 && t.push(u),
        e);
  }
  function np(e, t, a, i, u) {
    switch (t) {
      case "focusin":
        return (Ma = Lu(Ma, e, t, a, i, u)), !0;
      case "dragenter":
        return (Da = Lu(Da, e, t, a, i, u)), !0;
      case "mouseover":
        return (Oa = Lu(Oa, e, t, a, i, u)), !0;
      case "pointerover":
        var l = u.pointerId;
        return Ru.set(l, Lu(Ru.get(l) || null, e, t, a, i, u)), !0;
      case "gotpointercapture":
        return (
          (l = u.pointerId), Hu.set(l, Lu(Hu.get(l) || null, e, t, a, i, u)), !0
        );
    }
    return !1;
  }
  function zf(e) {
    var t = li(e.target);
    if (t !== null) {
      var a = G(t);
      if (a !== null) {
        if (((t = a.tag), t === 13)) {
          if (((t = ae(a)), t !== null)) {
            (e.blockedOn = t),
              Bc(e.priority, function () {
                Af(a);
              });
            return;
          }
        } else if (t === 31) {
          if (((t = le(a)), t !== null)) {
            (e.blockedOn = t),
              Bc(e.priority, function () {
                Af(a);
              });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Il(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = bc(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var i = new a.constructor(a.type, a);
        (gn = i), a.target.dispatchEvent(i), (gn = null);
      } else return (t = ni(a)), t !== null && Sf(t), (e.blockedOn = a), !1;
      t.shift();
    }
    return !0;
  }
  function Nf(e, t, a) {
    Il(e) && a.delete(t);
  }
  function sp() {
    (hc = !1),
      Ma !== null && Il(Ma) && (Ma = null),
      Da !== null && Il(Da) && (Da = null),
      Oa !== null && Il(Oa) && (Oa = null),
      Ru.forEach(Nf),
      Hu.forEach(Nf);
  }
  function Pl(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      hc ||
        ((hc = !0),
        T.unstable_scheduleCallback(T.unstable_NormalPriority, sp)));
  }
  var en = null;
  function Mf(e) {
    en !== e &&
      ((en = e),
      T.unstable_scheduleCallback(T.unstable_NormalPriority, function () {
        en === e && (en = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t],
            i = e[t + 1],
            u = e[t + 2];
          if (typeof i != "function") {
            if (gc(i || a) === null) continue;
            break;
          }
          var l = ni(a);
          l !== null &&
            (e.splice(t, 3),
            (t -= 3),
            bs(l, { pending: !0, data: u, method: a.method, action: i }, i, u));
        }
      }));
  }
  function wi(e) {
    function t(c) {
      return Pl(c, e);
    }
    Ma !== null && Pl(Ma, e),
      Da !== null && Pl(Da, e),
      Oa !== null && Pl(Oa, e),
      Ru.forEach(t),
      Hu.forEach(t);
    for (var a = 0; a < ja.length; a++) {
      var i = ja[a];
      i.blockedOn === e && (i.blockedOn = null);
    }
    for (; 0 < ja.length && ((a = ja[0]), a.blockedOn === null); )
      zf(a), a.blockedOn === null && ja.shift();
    if (((a = (e.ownerDocument || e).$$reactFormReplay), a != null))
      for (i = 0; i < a.length; i += 3) {
        var u = a[i],
          l = a[i + 1],
          n = u[lt] || null;
        if (typeof l == "function") n || Mf(a);
        else if (n) {
          var s = null;
          if (l && l.hasAttribute("formAction")) {
            if (((u = l), (n = l[lt] || null))) s = n.formAction;
            else if (gc(u) !== null) continue;
          } else s = n.action;
          typeof s == "function" ? (a[i + 1] = s) : (a.splice(i, 3), (i -= 3)),
            Mf(a);
        }
      }
  }
  function Df() {
    function e(l) {
      l.canIntercept &&
        l.info === "react-transition" &&
        l.intercept({
          handler: function () {
            return new Promise(function (n) {
              return (u = n);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      u !== null && (u(), (u = null)), i || setTimeout(a, 20);
    }
    function a() {
      if (!i && !navigation.transition) {
        var l = navigation.currentEntry;
        l &&
          l.url != null &&
          navigation.navigate(l.url, {
            state: l.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var i = !1,
        u = null;
      return (
        navigation.addEventListener("navigate", e),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(a, 100),
        function () {
          (i = !0),
            navigation.removeEventListener("navigate", e),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            u !== null && (u(), (u = null));
        }
      );
    }
  }
  function yc(e) {
    this._internalRoot = e;
  }
  (tn.prototype.render = yc.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(f(409));
      var a = t.current,
        i = yt();
      xf(a, i, e, t, null, null);
    }),
    (tn.prototype.unmount = yc.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          xf(e.current, 2, null, e, null, null), Rl(), (t[ui] = null);
        }
      });
  function tn(e) {
    this._internalRoot = e;
  }
  tn.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = Lc();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < ja.length && t !== 0 && t < ja[a].priority; a++);
      ja.splice(a, 0, e), a === 0 && zf(e);
    }
  };
  var Of = _.version;
  if (Of !== "19.2.6") throw Error(f(527, Of, "19.2.6"));
  N.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(f(188))
        : ((e = Object.keys(e).join(",")), Error(f(268, e)));
    return (
      (e = b(t)),
      (e = e !== null ? $(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var cp = {
    bundleType: 0,
    version: "19.2.6",
    rendererPackageName: "react-dom",
    currentDispatcherRef: y,
    reconcilerVersion: "19.2.6",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var an = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!an.isDisabled && an.supportsFiber)
      try {
        (Ha = an.inject(cp)), (z = an);
      } catch {}
  }
  return (
    (Gu.createRoot = function (e, t) {
      if (!L(e)) throw Error(f(299));
      var a = !1,
        i = "",
        u = Ho,
        l = Lo,
        n = Bo;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (a = !0),
          t.identifierPrefix !== void 0 && (i = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (u = t.onUncaughtError),
          t.onCaughtError !== void 0 && (l = t.onCaughtError),
          t.onRecoverableError !== void 0 && (n = t.onRecoverableError)),
        (t = hf(e, 1, !1, null, null, a, i, null, u, l, n, Df)),
        (e[ui] = t.current),
        ec(e),
        new yc(t)
      );
    }),
    (Gu.hydrateRoot = function (e, t, a) {
      if (!L(e)) throw Error(f(299));
      var i = !1,
        u = "",
        l = Ho,
        n = Lo,
        s = Bo,
        c = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (i = !0),
          a.identifierPrefix !== void 0 && (u = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (l = a.onUncaughtError),
          a.onCaughtError !== void 0 && (n = a.onCaughtError),
          a.onRecoverableError !== void 0 && (s = a.onRecoverableError),
          a.formState !== void 0 && (c = a.formState)),
        (t = hf(e, 1, !0, t, a ?? null, i, u, c, l, n, s, Df)),
        (t.context = yf(null)),
        (a = t.current),
        (i = yt()),
        (i = rn(i)),
        (u = ba(i)),
        (u.callback = null),
        ga(a, u, i),
        (a = i),
        (t.current.lanes = a),
        Ji(t, a),
        Gt(t),
        (e[ui] = t.current),
        ec(e),
        new tn(t)
      );
    }),
    (Gu.version = "19.2.6"),
    Gu
  );
}
var Yf;
function hp() {
  if (Yf) return Sc.exports;
  Yf = 1;
  function T() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T);
      } catch (_) {
        console.error(_);
      }
  }
  return T(), (Sc.exports = gp()), Sc.exports;
}
var yp = hp();
const xp = Kf(yp),
  qp = () =>
    r.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-5 w-5",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2,
      children: r.jsx("path", {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M5 18h14",
      }),
    }),
  Jf = () =>
    r.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-5 w-5",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2,
      children: r.jsx("path", {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M6 18L18 6M6 6l12 12",
      }),
    }),
  wf = () =>
    r.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-5 w-5",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2.5,
      children: r.jsx("path", {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M5 13l4 4L19 7",
      }),
    }),
  Sp = () =>
    r.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-5 w-5",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2,
      children: r.jsx("path", {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z",
      }),
    }),
  Dc = () =>
    r.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-5 w-5",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2,
      children: r.jsx("path", {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
      }),
    }),
  Ap = () =>
    r.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-5 w-5",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2,
      children: r.jsx("path", {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4",
      }),
    }),
  Oc = () =>
    r.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-5 w-5",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2,
      children: r.jsx("path", {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16",
      }),
    }),
  Tp = () =>
    r.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-6 w-6 text-amber-700 dark:text-amber-400",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 1.5,
      children: r.jsx("path", {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125",
      }),
    }),
  Ep = () =>
    r.jsxs("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-5 w-5",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2,
      children: [
        r.jsx("path", {
          strokeLinecap: "round",
          strokeLinejoin: "round",
          d: "M4 4v5h5",
        }),
        r.jsx("path", {
          strokeLinecap: "round",
          strokeLinejoin: "round",
          d: "M20 12A8 8 0 1012 4h4",
        }),
      ],
    }),
  zp = () =>
    r.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-5 w-5",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2,
      children: r.jsx("path", {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z",
      }),
    }),
  Np = () =>
    r.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-5 w-5",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2,
      children: r.jsx("path", {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z",
      }),
    }),
  jc = () =>
    r.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-4 w-4",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2.5,
      children: r.jsx("path", {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M19 9l-7 7-7-7",
      }),
    }),
  Qf = () =>
    r.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-4 w-4",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2.5,
      children: r.jsx("path", {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M5 15l7-7 7 7",
      }),
    }),
  Mp = () =>
    r.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-5 w-5",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2,
      children: r.jsx("path", {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4",
      }),
    }),
  Dp = () =>
    r.jsx("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-5 w-5",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 2,
      children: r.jsx("path", {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12",
      }),
    }),
  zc = Object.assign(
    {},
    (window.LATIN_READINGS = {
      Caesar: {
        "De Bello Gallico, 1.1":
          "Gallia est omnis divisa in partes tres, quarum unam incolunt Belgae, aliam Aquitani, tertiam qui ipsorum lingua Celtae, nostra Galli appellantur. Hi omnes lingua, institutis, legibus inter se differunt. Gallos ab Aquitanis Garumna flumen, a Belgis Matrona et Sequana dividit. Horum omnium fortissimi sunt Belgae, propterea quod a cultu atque humanitate provinciae longissime absunt, minimeque ad eos mercatores saepe commeant atque ea quae ad effeminandos animos pertinent important, proximique sunt Germanis, qui trans Rhenum incolunt, quibuscum continenter bellum gerunt. Qua de causa Helvetii quoque reliquos Gallos virtute praecedunt, quod fere cotidianis proeliis cum Germanis contendunt, cum aut suis finibus eos prohibent aut ipsi in eorum finibus bellum gerunt. Eorum una pars, quam Gallos obtinere dictum est, initium capit a flumine Rhodano, continetur Garumna flumine, Oceano, finibus Belgarum, attingit etiam ab Sequanis et Helvetiis flumen Rhenum, vergit ad septentriones. Belgae ab extremis Galliae finibus oriuntur, pertinent ad inferiorem partem fluminis Rheni, spectant in septentrionem et orientem solem. Aquitania a Garumna flumine ad Pyrenaeos montes et eam partem Oceani quae est ad Hispaniam pertinet; spectat inter occasum solis et septentriones.",
        "De Bello Gallico, 1.2":
          "Apud Helvetios longe nobilissimus fuit et ditissimus Orgetorix. Is M. Messala, [et P.] M. Pisone consulibus regni cupiditate inductus coniurationem nobilitatis fecit et civitati persuasit ut de finibus suis cum omnibus copiis exirent: perfacile esse, cum virtute omnibus praestarent, totius Galliae imperio potiri. Id hoc facilius iis persuasit, quod undique loci natura Helvetii continentur: una ex parte flumine Rheno latissimo atque altissimo, qui agrum Helvetium a Germanis dividit; altera ex parte monte Iura altissimo, qui est inter Sequanos et Helvetios; tertia lacu Lemanno et flumine Rhodano, qui provinciam nostram ab Helvetiis dividit. His rebus fiebat ut et minus late vagarentur et minus facile finitimis bellum inferre possent; qua ex parte homines bellandi cupidi magno dolore adficiebantur. Pro multitudine autem hominum et pro gloria belli atque fortitudinis angustos se fines habere arbitrabantur, qui in longitudinem milia passuum CCXL, in latitudinem CLXXX patebant.",
        "De Bello Gallico, 1.3":
          "His rebus adducti et auctoritate Orgetorigis permoti constituerunt ea quae ad proficiscendum pertinerent comparare, iumentorum et carrorum quam maximum numerum coemere, sementes quam maximas facere, ut in itinere copia frumenti suppeteret, cum proximis civitatibus pacem et amicitiam confirmare. Ad eas res conficiendas biennium sibi satis esse duxerunt; in tertium annum profectionem lege confirmant. Ad eas res conficiendas Orgetorix deligitur. Is sibi legationem ad civitates suscipit. In eo itinere persuadet Castico, Catamantaloedis filio, Sequano, cuius pater regnum in Sequanis multos annos obtinuerat et a senatu populi Romani amicus appellatus erat, ut regnum in civitate sua occuparet, quod pater ante habuerit; itemque Dumnorigi Haeduo, fratri Diviciaci, qui eo tempore principatum in civitate obtinebat ac maxime plebi acceptus erat, ut idem conaretur persuadet eique filiam suam in matrimonium dat. Perfacile factu esse illis probat conata perficere, propterea quod ipse suae civitatis imperium obtenturus esset: non esse dubium quin totius Galliae plurimum Helvetii possent; se suis copiis suoque exercitu illis regna conciliaturum confirmat. Hac oratione adducti inter se fidem et ius iurandum dant et regno occupato per tres potentissimos ac firmissimos populos totius Galliae sese potiri posse sperant.",
        "De Bello Gallico, 1.4":
          "Ea res est Helvetiis per indicium enuntiata. Moribus suis Orgetoricem ex vinculis causam dicere coegerunt; damnatum poenam sequi oportebat, ut igni cremaretur. Die constituta causae dictionis Orgetorix ad iudicium omnem suam familiam, ad hominum milia decem, undique coegit, et omnes clientes obaeratosque suos, quorum magnum numerum habebat, eodem conduxit; per eos ne causam diceret se eripuit. Cum civitas ob eam rem incitata armis ius suum exsequi conaretur multitudinemque hominum ex agris magistratus cogerent, Orgetorix mortuus est; neque abest suspicio, ut Helvetii arbitrantur, quin ipse sibi mortem consciverit.",
        "De Bello Gallico, 1.5":
          "Post eius mortem nihilo minus Helvetii id quod constituerant facere conantur, ut e finibus suis exeant. Ubi iam se ad eam rem paratos esse arbitrati sunt, oppida sua omnia, numero ad duodecim, vicos ad quadringentos, reliqua privata aedificia incendunt; frumentum omne, praeter quod secum portaturi erant, comburunt, ut domum reditionis spe sublata paratiores ad omnia pericula subeunda essent; trium mensum molita cibaria sibi quemque domo efferre iubent. Persuadent Rauracis et Tulingis et Latobrigis finitimis, uti eodem usi consilio oppidis suis vicisque exustis una cum iis proficiscantur, Boiosque, qui trans Rhenum incoluerant et in agrum Noricum transierant Noreiamque oppugnabant, receptos ad se socios sibi adsciscunt.",
        "De Bello Gallico, 1.6":
          "Erant omnino itinera duo, quibus itineribus domo exire possent: unum per Sequanos, angustum et difficile, inter montem Iuram et flumen Rhodanum, vix qua singuli carri ducerentur, mons autem altissimus impendebat, ut facile perpauci prohibere possent; alterum per provinciam nostram, multo facilius atque expeditius, propterea quod inter fines Helvetiorum et Allobrogum, qui nuper pacati erant, Rhodanus fluit isque non nullis locis vado transitur. Extremum oppidum Allobrogum est proximumque Helvetiorum finibus Genava. Ex eo oppido pons ad Helvetios pertinet. Allobrogibus sese vel persuasuros, quod nondum bono animo in populum Romanum viderentur, existimabant vel vi coacturos ut per suos fines eos ire paterentur. Omnibus rebus ad profectionem comparatis diem dicunt, qua die ad ripam Rhodani omnes conveniant. Is dies erat a. d. V. Kal. Apr. L. Pisone, A. Gabinio consulibus.",
        "De Bello Gallico, 1.7":
          "Caesari cum id nuntiatum esset, eos per provinciam nostram iter facere conari, maturat ab urbe proficisci et quam maximis potest itineribus in Galliam ulteriorem contendit et ad Genavam pervenit. Provinciae toti quam maximum potest militum numerum imperat (erat omnino in Gallia ulteriore legio una), pontem, qui erat ad Genavam, iubet rescindi. Ubi de eius adventu Helvetii certiores facti sunt, legatos ad eum mittunt nobilissimos civitatis, cuius legationis Nammeius et Verucloetius principem locum obtinebant, qui dicerent sibi esse in animo sine ullo maleficio iter per provinciam facere, propterea quod aliud iter haberent nullum: rogare ut eius voluntate id sibi facere liceat. Caesar, quod memoria tenebat L. Cassium consulem occisum exercitumque eius ab Helvetiis pulsum et sub iugum missum, concedendum non putabat; neque homines inimico animo, data facultate per provinciam itineris faciundi, temperaturos ab iniuria et maleficio existimabat. Tamen, ut spatium intercedere posset dum milites quos imperaverat convenirent, legatis respondit diem se ad deliberandum sumpturum: si quid vellent, ad Id. April. reverterentur.",
        "De Bello Gallico, 4.24":
          "At barbari, consilio Romanorum cognito praemisso equitatu et essedariis, quo plerumque genere in proeliis uti consuerunt, reliquis copiis subsecuti nostros navibus egredi prohibebant. Erat ob has causas summa difficultas, quod naves propter magnitudinem nisi in alto constitui non poterant, militibus autem, ignotis locis, impeditis manibus, magno et gravi onere armorum oppressis simul et de navibus desiliendum et in auctibus consistendum et cum hostibus erat pugnandum, cum illi aut ex arido aut paulum in aquam progressi omnibus membris expeditis, notissimis locis, audacter tela coicerent et equos insuefactos incitarent. Quibus rebus nostri perterriti atque huius omnino generis pugnae imperiti, non eadem alacritate ac studio quo in pedestribus uti proeliis consuerant utebantur.",
        "De Bello Gallico, 4.25":
          "Quod ubi Caesar animadvertit, naves longas, quarum et species erat barbaris inusitatior et motus ad usum expeditior, paulum removeri ab onerariis navibus et remis incitari et ad latus apertum hostium constitui atque inde fundis, sagittis, tormentis hostes propelli ac submoveri iussit; quae res magno usui nostris fuit. Nam et navium figura et remorum motu et inusitato genere tormentorum permoti barbari constiterunt ac paulum modo pedem rettulerunt. Atque nostris militibus cunctantibus, maxime propter altitudinem maris, qui X legionis aquilam gerebat, obtestatus deos, ut ea res legioni feliciter eveniret, ' desilite', inquit, ' milites, nisi vultis aquilam hostibus prodere; ego certe meum rei publicae atque imperatori officium praestitero.' Hoc cum voce magna dixisset, se ex navi proiecit atque in hostes aquilam ferre coepit. Tum nostri cohortati inter se, ne tantum dedecus admitteretur, universi ex navi desiluerunt. Hos item ex proximis primi navibus cum conspexissent, subsecuti hostibus adpropinquaverunt.",
      },
      "Pliny the Younger": {
        "Epistulae, 6.4":
          "C. PLINIUS CALPURNIAE SUAE S. Numquam sum magis de occupationibus meis questus, quae me non sunt passae aut proficiscentem te valetudinis causa in Campaniam prosequi aut profectam e vestigio subsequi. Nunc enim praecipue simul esse cupiebam, ut oculis meis crederem quid viribus quid corpusculo apparares, ecquid denique secessus voluptates regionisque abundantiam inoffensa transmitteres. Equidem etiam fortem te non sine cura desiderarem; est enim suspensum et anxium de eo quem ardentissime diligas interdum nihil scire. Nunc vero me cum absentiae tum infirmatatis tuae ratio incerta et varia sollicitudine exterret. Vereor omnia, imaginor omnia, quaeque natura metuentium est, ea maxime mihi quae maxime abominor fingo. Quo impensius rogo, ut timori meo cottidie singulis vel etiam binis epistulis consulas. Ero enim securior dum lego, statimque timebo cum legero. Vale.",
        "Epistulae, 6.7":
          "C. PLINIUS CALPURNIAE SUAE S. Scribis te absentia mea non mediocriter affici unumque habere solacium, quod pro me libellos meos teneas, saepe etiam in vestigio meo colloces. Gratum est quod nos requiris, gratum quod his fomentis acquiescis; invicem ego epistulas tuas lectito atque identidem in manus quasi novas sumo. Sed eo magis ad desiderium tui accendor: nam cuius litterae tantum habent suavitatis, huius sermonibus quantum dulcedinis inest! Tu tamen quam frequentissime scribe, licet hoc ita me delectet ut torqueat. Vale.",
        "Epistulae, 6.16": `C. PLINIUS TACITO SUO S. Petis ut tibi avunculi mei exitum scribam, quo verius tradere posteris possis. Gratias ago; nam video morti eius si celebretur a te immortalem gloriam esse propositam. Quamvis enim pulcherrimarum clade terrarum, ut populi ut urbes memorabili casu, quasi semper victurus occiderit, quamvis ipse plurima opera et mansura condiderit, multum tamen perpetuitati eius scriptorum tuorum aeternitas addet. Equidem beatos puto, quibus deorum munere datum est aut facere scribenda aut scribere legenda, beatissimos vero quibus utrumque. Horum in numero avunculus meus et suis libris et tuis erit. Quo libentius suscipio, deposco etiam quod iniungis.
Erat Miseni classemque imperio praesens regebat. Nonum Kal. Septembres hora fere septima mater mea indicat ei apparere nubem inusitata et magnitudine et specie. Usus ille sole, mox frigida, gustaverat iacens studebatque; poscit soleas, ascendit locum ex quo maxime miraculum illud conspici poterat. Nubes — incertum procul intuentibus ex quo monte; Vesuvium fuisse postea cognitum est — oriebatur, cuius similitudinem et formam non alia magis arbor quam pinus expresserit. Nam longissimo velut trunco elata in altum quibusdam ramis diffundebatur, credo quia recenti spiritu evecta, dein senescente eo destituta aut etiam pondere suo victa in latitudinem vanescebat, candida interdum, interdum sordida et maculosa prout terram cineremve sustulerat. Magnum propiusque noscendum ut eruditissimo viro visum. Iubet liburnicam aptari; mihi si venire una vellem facit copiam; respondi studere me malle, et forte ipse quod scriberem dederat. Egrediebatur domo; accipit codicillos Rectinae Tasci imminenti periculo exterritae — nam villa eius subiacebat, nec ulla nisi navibus fuga -: ut se tanto discrimini eriperet orabat. Vertit ille consilium et quod studioso animo incohaverat obit maximo. Deducit quadriremes, ascendit ipse non Rectinae modo sed multis — erat enim frequens amoenitas orae — laturus auxilium. Properat illuc unde alii fugiunt, rectumque cursum recta gubernacula in periculum tenet adeo solutus metu, ut omnes illius mali motus omnes figuras ut deprenderat oculis dictaret enotaretque.
Iam navibus cinis incidebat, quo propius accederent, calidior et densior; iam pumices etiam nigrique et ambusti et fracti igne lapides; iam vadum subitum ruinaque montis litora obstantia. Cunctatus paulum an retro flecteret, mox gubernatori ut ita faceret monenti 'Fortes' inquit 'fortuna iuvat: Pomponianum pete.' Stabiis erat diremptus sinu medio — nam sensim circumactis curvatisque litoribus mare infunditur -; ibi quamquam nondum periculo appropinquante, conspicuo tamen et cum cresceret proximo, sarcinas contulerat in naves, certus fugae si contrarius ventus resedisset. Quo tunc avunculus meus secundissimo invectus, complectitur trepidantem consolatur hortatur, utque timorem eius sua securitate leniret, deferri in balineum iubet; lotus accubat cenat, aut hilaris aut — quod aeque magnum — similis hilari. Interim e Vesuvio monte pluribus locis latissimae flammae altaque incendia relucebant, quorum fulgor et claritas tenebris noctis excitabatur. Ille agrestium trepidatione ignes relictos desertasque villas per solitudinem ardere in remedium formidinis dictitabat. Tum se quieti dedit et quievit verissimo quidem somno; nam meatus animae, qui illi propter amplitudinem corporis gravior et sonantior erat, ab iis qui limini obversabantur audiebatur. Sed area ex qua diaeta adibatur ita iam cinere mixtisque pumicibus oppleta surrexerat, ut si longior in cubiculo mora, exitus negaretur. Excitatus procedit, seque Pomponiano ceterisque qui pervigilaverant reddit. In commune consultant, intra tecta subsistant an in aperto vagentur. Nam crebris vastisque tremoribus tecta nutabant, et quasi emota sedibus suis nunc huc nunc illuc abire aut referri videbantur. Sub dio rursus quamquam levium exesorumque pumicum casus metuebatur, quod tamen periculorum collatio elegit; et apud illum quidem ratio rationem, apud alios timorem timor vicit. Cervicalia capitibus imposita linteis constringunt; id munimentum adversus incidentia fuit. Iam dies alibi, illic nox omnibus noctibus nigrior densiorque; quam tamen faces multae variaque lumina solvebant. Placuit egredi in litus, et ex proximo adspicere, ecquid iam mare admitteret; quod adhuc vastum et adversum permanebat. Ibi super abiectum linteum recubans semel atque iterum frigidam aquam poposcit hausitque. Deinde flammae flammarumque praenuntius odor sulpuris alios in fugam vertunt, excitant illum. Innitens servolis duobus assurrexit et statim concidit, ut ego colligo, crassiore caligine spiritu obstructo, clausoque stomacho qui illi natura invalidus et angustus et frequenter aestuans erat. Ubi dies redditus — is ab eo quem novissime viderat tertius -, corpus inventum integrum illaesum opertumque ut fuerat indutus: habitus corporis quiescenti quam defuncto similior.
Interim Miseni ego et mater — sed nihil ad historiam, nec tu aliud quam de exitu eius scire voluisti. Finem ergo faciam. Unum adiciam, omnia me quibus interfueram quaeque statim, cum maxime vera memorantur, audieram, persecutum. Tu potissima excerpes; aliud est enim epistulam aliud historiam, aliud amico aliud omnibus scribere. Vale.`,
        "Epistulae, 6.20": `C. PLINIUS TACITO SUO S. Ais te adductum litteris quas exigenti tibi de morte avunculi mei scripsi, cupere cognoscere, quos ego Miseni relictus — id enim ingressus abruperam — non solum metus verum etiam casus pertulerim.
'Quamquam animus meminisse horret, ...
incipiam.'
Profecto avunculo ipse reliquum tempus studiis — ideo enim remanseram — impendi; mox balineum cena somnus inquietus et brevis. Praecesserat per multos dies tremor terrae, minus formidolosus quia Campaniae solitus; illa vero nocte ita invaluit, ut non moveri omnia sed verti crederentur. Irrupit cubiculum meum mater; surgebam invicem, si quiesceret excitaturus. Resedimus in area domus, quae mare a tectis modico spatio dividebat. Dubito, constantiam vocare an imprudentiam debeam — agebam enim duodevicensimum annum -: posco librum Titi Livi, et quasi per otium lego atque etiam ut coeperam excerpo. Ecce amicus avunculi qui nuper ad eum ex Hispania venerat, ut me et matrem sedentes, me vero etiam legentem videt, illius patientiam securitatem meam corripit. Nihilo segnius ego intentus in librum.
Iam hora diei prima, et adhuc dubius et quasi languidus dies. Iam quassatis circumiacentibus tectis, quamquam in aperto loco, angusto tamen, magnus et certus ruinae metus. Tum demum excedere oppido visum; sequitur vulgus attonitum, quodque in pavore simile prudentiae, alienum consilium suo praefert, ingentique agmine abeuntes premit et impellit. Egressi tecta consistimus. Multa ibi miranda, multas formidines patimur. Nam vehicula quae produci iusseramus, quamquam in planissimo campo, in contrarias partes agebantur, ac ne lapidibus quidem fulta in eodem vestigio quiescebant. Praeterea mare in se resorberi et tremore terrae quasi repelli videbamus. Certe processerat litus, multaque animalia maris siccis harenis detinebat. Ab altero latere nubes atra et horrenda, ignei spiritus tortis vibratisque discursibus rupta, in longas flammarum figuras dehiscebat; fulguribus illae et similes et maiores erant. Tum vero idem ille ex Hispania amicus acrius et instantius 'Si frater' inquit 'tuus, tuus avunculus vivit, vult esse vos salvos; si periit, superstites voluit. Proinde quid cessatis evadere?' Respondimus non commissuros nos ut de salute illius incerti nostrae consuleremus. Non moratus ultra proripit se effusoque cursu periculo aufertur. Nec multo post illa nubes descendere in terras, operire maria; cinxerat Capreas et absconderat, Miseni quod procurrit abstulerat. Tum mater orare hortari iubere, quoquo modo fugerem; posse enim iuvenem, se et annis et corpore gravem bene morituram, si mihi causa mortis non fuisset. Ego contra salvum me nisi una non futurum; dein manum eius amplexus addere gradum cogo. Paret aegre incusatque se, quod me moretur.
Iam cinis, adhuc tamen rarus. Respicio: densa caligo tergis imminebat, quae nos torrentis modo infusa terrae sequebatur. 'Deflectamus' inquam 'dum videmus, ne in via strati comitantium turba in tenebris obteramur.' Vix consideramus, et nox — non qualis illunis aut nubila, sed qualis in locis clausis lumine exstincto. Audires ululatus feminarum, infantum quiritatus, clamores virorum; alii parentes alii liberos alii coniuges vocibus requirebant, vocibus noscitabant; hi suum casum, illi suorum miserabantur; erant qui metu mortis mortem precarentur; multi ad deos manus tollere, plures nusquam iam deos ullos aeternamque illam et novissimam noctem mundo interpretabantur. Nec defuerunt qui fictis mentitisque terroribus vera pericula augerent. Aderant qui Miseni illud ruisse illud ardere falso sed credentibus nuntiabant. Paulum reluxit, quod non dies nobis, sed adventantis ignis indicium videbatur. Et ignis quidem longius substitit; tenebrae rursus cinis rursus, multus et gravis. Hunc identidem assurgentes excutiebamus; operti alioqui atque etiam oblisi pondere essemus. Possem gloriari non gemitum mihi, non vocem parum fortem in tantis periculis excidisse, nisi me cum omnibus, omnia mecum perire misero, magno tamen mortalitatis solacio credidissem.
Tandem illa caligo tenuata quasi in fumum nebulamve discessit; mox dies verus; sol etiam effulsit, luridus tamen qualis esse cum deficit solet. Occursabant trepidantibus adhuc oculis mutata omnia altoque cinere tamquam nive obducta. Regressi Misenum curatis utcumque corporibus suspensam dubiamque noctem spe ac metu exegimus. Metus praevalebat; nam et tremor terrae perseverabat, et plerique lymphati terrificis vaticinationibus et sua et aliena mala ludificabantur.
Nobis tamen ne tunc quidem, quamquam et expertis periculum et exspectantibus, abeundi consilium, donec de avunculo nuntius.
Haec nequaquam historia digna non scripturus leges et tibi scilicet qui requisisti imputabis, si digna ne epistula quidem videbuntur. Vale.`,
        "Epistulae, 7.27": `C. PLINIUS SURAE SUO S. Et mihi discendi et tibi docendi facultatem otium praebet. Igitur perquam velim scire, esse phantasmata et habere propriam figuram numenque aliquod putes an inania et vana ex metu nostro imaginem accipere. Ego ut esse credam in primis eo ducor, quod audio accidisse Curtio Rufo. Tenuis adhuc et obscurus, obtinenti Africam comes haeserat. Inclinato die spatiabatur in porticu; offertur ei mulieris figura humana grandior pulchriorque. Perterrito Africam se futurorum praenuntiam dixit: iturum enim Romam honoresque gesturum, atque etiam cum summo imperio in eandem provinciam reversurum, ibique moriturum. Facta sunt omnia. Praeterea accedenti Carthaginem egredientique nave eadem figura in litore occurrisse narratur. Ipse certe implicitus morbo futura praeteritis, adversa secundis auguratus, spem salutis nullo suorum desperante proiecit.
Iam illud nonne et magis terribile et non minus mirum est quod exponam ut accepi? Erat Athenis spatiosa et capax domus sed infamis et pestilens. Per silentium noctis sonus ferri, et si attenderes acrius, strepitus vinculorum longius primo, deinde e proximo reddebatur: mox apparebat idolon, senex macie et squalore confectus, promissa barba horrenti capillo; cruribus compedes, manibus catenas gerebat quatiebatque. Inde inhabitantibus tristes diraeque noctes per metum vigilabantur; vigiliam morbus et crescente formidine mors sequebatur. Nam interdiu quoque, quamquam abscesserat imago, memoria imaginis oculis inerrabat, longiorque causis timoris timor erat. Deserta inde et damnata solitudine domus totaque illi monstro relicta; proscribebatur tamen, seu quis emere seu quis conducere ignarus tanti mali vellet. Venit Athenas philosophus Athenodorus, legit titulum auditoque pretio, quia suspecta vilitas, percunctatus omnia docetur ac nihilo minus, immo tanto magis conducit. Ubi coepit advesperascere, iubet sterni sibi in prima domus parte, poscit pugillares stilum lumen, suos omnes in interiora dimittit; ipse ad scribendum animum oculos manum intendit, ne vacua mens audita simulacra et inanes sibi metus fingeret. Initio, quale ubique, silentium noctis; dein concuti ferrum, vincula moveri. Ille non tollere oculos, non remittere stilum, sed offirmare animum auribusque praetendere. Tum crebrescere fragor, adventare et iam ut in limine, iam ut intra limen audiri. Respicit, videt agnoscitque narratam sibi effigiem. Stabat innuebatque digito similis vocanti. Hic contra ut paulum exspectaret manu significat rursusque ceris et stilo incumbit. Illa scribentis capiti catenis insonabat. Respicit rursus idem quod prius innuentem, nec moratus tollit lumen et sequitur. Ibat illa lento gradu quasi gravis vinculis. Postquam deflexit in aream domus, repente dilapsa deserit comitem. Desertus herbas et folia concerpta signum loco ponit. Postero die adit magistratus, monet ut illum locum effodi iubeant. Inveniuntur ossa inserta catenis et implicita, quae corpus aevo terraque putrefactum nuda et exesa reliquerat vinculis; collecta publice sepeliuntur. Domus postea rite conditis manibus caruit.
Et haec quidem affirmantibus credo; illud affirmare aliis possum. Est libertus mihi non illitteratus. Cum hoc minor frater eodem lecto quiescebat. Is visus est sibi cernere quendam in toro residentem, admoventemque capiti suo cultros, atque etiam ex ipso vertice amputantem capillos. Ubi illuxit, ipse circa verticem tonsus, capilli iacentes reperiuntur. Exiguum temporis medium, et rursus simile aliud priori fidem fecit. Puer in paedagogio mixtus pluribus dormiebat. Venerunt per fenestras — ita narrat — in tunicis albis duo cubantemque detonderunt et qua venerant recesserunt. Hunc quoque tonsum sparsosque circa capillos dies ostendit. Nihil notabile secutum, nisi forte quod non fui reus, futurus, si Domitianus sub quo haec acciderunt diutius vixisset. Nam in scrinio eius datus a Caro de me libellus inventus est; ex quo coniectari potest, quia reis moris est summittere capillum, recisos meorum capillos depulsi quod imminebat periculi signum fuisse.
Proinde rogo, eruditionem tuam intendas. Digna res est quam diu multumque consideres; ne ego quidem indignus, cui copiam scientiae tuae facias. 16 Licet etiam utramque in partem — ut soles — disputes, ex altera tamen fortius, ne me suspensum incertumque dimittas, cum mihi consulendi causa fuerit, ut dubitare desinerem. Vale.`,
        "Epistulae, 10.5":
          "C. PLINIUS TRAIANO IMPERATORI. Proximo anno, domine, gravissima valetudine usque ad periculum vitae vexatus iatralipten assumpsi; cuius sollicitudini et studio tuae tantum indulgentiae beneficio referre gratiam parem possum. Quare rogo des ei civitatem Romanam. Est enim peregrinae condicionis manumissus a peregrina. Vocatur ipse Arpocras, patronam habuit Thermuthin Theonis, quae iam pridem defuncta est. Item rogo des ius Quiritium libertis Antoniae Maximillae, ornatissimae feminae, Hediae et Antoniae Harmeridi; quod a te petente patrona peto.",
        "Epistulae, 10.6":
          "C. PLINIUS TRAIANO IMPERATORI. Ago gratias, domine, quod et ius Quiritium libertis necessariae mihi feminae et civitatem Romanam Arpocrati, iatraliptae meo, sine mora indulsisti. Sed cum annos eius et censum sicut praeceperas ederem, admonitus sum a peritioribus debuisse me ante ei Alexandrinam civitatem impetrare, deinde Romanam, quoniam esset Aegyptius. Ego autem, quia inter Aegyptios ceterosque peregrinos nihil interesse credebam, contentus fueram hoc solum scribere tibi, esse eum a peregrina manumissum patronamque eius iam pridem decessisse. De qua ignorantia mea non queror, per quam stetit ut tibi pro eodem homine saepius obligarer. Rogo itaque, ut beneficio tuo legitime frui possim, tribuas ei et Alexandrinam civitatem [et Romanam]. Annos eius et censum, ne quid rursus indulgentiam tuam moraretur, libertis tuis quibus iusseras misi.",
        "Epistulae, 10.7":
          "TRAIANUS PLINIO. Civitatem Alexandrinam secundum institutionem principum non temere dare proposui. Sed cum Arpocrati, iatraliptae tuo, iam civitatem Romanam impetraveris, huic quoque petitioni tuae negare non sustineo. Tu, ex quo nomo sit, notum mihi facere debebis, ut epistulam tibi ad Pompeium Plantam praefectum Aegypti amicum meum mittam.",
        "Epistulae, 10.37":
          "C. PLINIUS TRAIANO IMPERATORI. In aquae ductum, domine, Nicomedenses impenderunt HS XXX CCCXVIII, qui imperfectus adhuc omissus, destructus etiam est; rursus in alium ductum erogata sunt CC. Hoc quoque relicto novo impendio est opus, ut aquam habeant, qui tantam pecuniam male perdiderunt. Ipse perveni ad fontem purissimum, ex quo videtur aqua debere perduci, sicut initio temptatum erat, arcuato opere, ne tantum ad plana civitatis et humilia perveniat. Manent adhuc paucissimi arcus: possunt et erigi quidam lapide quadrato, qui ex superiore opere detractus est; aliqua pars, ut mihi videtur, testaceo opere agenda erit, id enim et facilius et vilius. Sed in primis necessarium est mitti a te vel aquilegem vel architectum, ne rursus eveniat quod accidit. Ego illud unum affirmo, et utilitatem operis et pulchritudinem saeculo tuo esse dignissimam.",
        "Epistulae, 10.90":
          "C. PLINIUS TRAIANO IMPERATORI. Sinopenses, domine, aqua deficiuntur; quae videtur et bona et copiosa ab sexto decimo miliario posse perduci. Est tamen statim ab capite paulo amplius passus mille locus suspectus et mollis, quem ego interim explorari modico impendio iussi, an recipere et sustinere opus possit. Pecunia curantibus nobis contracta non deerit, si tu, domine, hoc genus operis et salubritati et amoenitati valde sitientis coloniae indulseris.",
      },
      Vergil: {
        "Aeneid, 1.1-33": `Arma virumque canō, Trōiae quī prīmus ab ōrīs
Ītaliam, fātō profugus, Lāvīniaque vēnit
lītora, multum ille et terrīs iactātus et altō
vī superum saevae memorem Iūnōnis ob īram;
multa quoque et bellō passus, dum conderet urbem,
inferretque deōs Latiō, genus unde Latīnum,
Albānīque patrēs, atque altae moenia Rōmae.
Mūsa, mihī causās memorā, quō nūmine laesō,
quidve dolēns, rēgīna deum tot volvere cāsūs
īnsīgnem pietāte virum, tot adīre labōrēs
impulerit. Tantaene animīs caelestibus īrae?
Urbs antīqua fuit, Tyriī tenuēre colōnī,
Karthāgō, Ītaliam contrā Tiberīnaque longē
ōstia, dīves opum studiīsque asperrima bellī,
quam Iūnō fertur terrīs magis omnibus ūnam
posthabitā coluisse Samō; hīc illius arma,
hīc currus fuit; hōc rēgnum dea gentibus esse,
sī quā Fāta sinant, iam tum tenditque fovetque.
Prōgeniem sed enim Trōiānō ā sanguine dūcī
audierat, Tyriās olim quae verteret arcēs;
hinc populum lātē regem bellōque superbum
ventūrum excidiō Libyae: sīc volvere Parcās.
Id metuēns, veterisque memor Sāturnia bellī,
prīma quod ad Trōiam prō cārīs gesserat Argīs—
necdum etiam causae īrārum saevīque dolōrēs
exciderant animō: manet altā mente repostum
iūdicium Paridis sprētaeque iniūria fōrmae,
et genus invīsum, et raptī Ganymēdis honōrēs.
Hīs accēnsa super, iactātōs aequore tōtō
Trōas, rēliquiās Danaum atque immītis Achillī,
arcēbat longē Latiō, multōsque per annōs
errābant, āctī Fātīs, maria omnia circum.
Tantae mōlis erat Rōmānam condere gentem!`,
        "Aeneid, 1.88-107": `Eripiunt subito nubes caelumque diemque
Teucrorum ex oculis; ponto nox incubat atra.
Intonuere poli, et crebris micat ignibus aether,
praesentemque viris intentant omnia mortem.
Extemplo Aeneae solvuntur frigore membra:
ingemit, et duplicis tendens ad sidera palmas
talia voce refert: 'O terque quaterque beati,
quis ante ora patrum Troiae sub moenibus altis
contigit oppetere! O Danaum fortissime gentis
Tydide! Mene Iliacis occumbere campis
non potuisse, tuaque animam hanc effundere dextra,
saevus ubi Aeacidae telo iacet Hector, ubi ingens
Sarpedon, ubi tot Simois correpta sub undis
scuta virum galeasque et fortia corpora volvit?'
Talia iactanti stridens Aquilone procella
velum adversa ferit, fluctusque ad sidera tollit.
Franguntur remi; tum prora avertit, et undis
dat latus; insequitur cumulo praeruptus aquae mons.
Hi summo in fluctu pendent; his unda dehiscens
terram inter fluctus aperit; furit aestus harenis.`,
        "Aeneid, 1.496-508": `regina ad templum, forma pulcherrima Dido,
incessit magna iuvenum stipante caterva.
Qualis in Eurotae ripis aut per iuga Cynthi
exercet Diana choros, quam mille secutae
hinc atque hinc glomerantur oreades; illa pharetram
fert umero, gradiensque deas supereminet omnis:
Latonae tacitum pertemptant gaudia pectus:
talis erat Dido, talem se laeta ferebat
per medios, instans operi regnisque futuris.
Tum foribus divae, media testudine templi,
saepta armis, solioque alte subnixa resedit.
Iura dabat legesque viris, operumque laborem
partibus aequabat iustis, aut sorte trahebat:`,
        "Aeneid, 2.40-56": `Primus ibi ante omnis magna comitante caterva
Laocoon ardens summa decurrit ab arce,
et procul 'o miseri, quae tanta insania, cives?
creditis avectos hostis? aut ulla putatis
dona carere dolis Danaum? sic notus Ulixes?
aut hoc inclusi ligno occultantur Achivi,
aut haec in nostros fabricata est machina muros,
inspectura domos venturaque desuper urbi,
aut aliquis latet error; equo ne credite, Teucri.
quidquid id est, timeo Danaos et dona ferentis.'
sic fatus ualidis ingentem viribus hastam
in latus inque feri curvam compagibus alvum
contorsit. stetit illa tremens, uteroque recusso
insonuere cavae gemitumque dedere cavernae.
et, si fata deum, si mens non laeva fuisset,
impulerat ferro Argolicas foedare latebras,
Troiaque nunc staret, Priamique arx alta maneres.`,
        "Aeneid, 2.201-249": `Laocoon, ductus Neptuno sorte sacerdos,
sollemnis taurum ingentem mactabat ad aras.
ecce autem gemini a Tenedo tranquilla per alta
(horresco referens) immensis orbibus angues
incumbunt pelago pariterque ad litora tendunt;
pectora quorum inter fluctus arrecta iubaeque
sanguineae superant undas, pars cetera pontum
pone legit sinuatque immensa volumine terga.
fit sonitus spumante salo; iamque arva tenebant
ardentisque oculos suffecti sanguine et igni
sibila lambebant linguis vibrantibus ora.
diffugimus visu exsangues. illi agmine certo
Laocoonta petunt; et primum parva duorum
corpora natorum serpens amplexus uterque
implicat et miseros morsu depascitur artus;
post ipsum auxilio subeuntem ac tela ferentem
corripiunt spirisque ligant ingentibus; et iam
bis medium amplexi, bis collo squamea circum
terga dati superant capite et cervicibus altis.
ille simul manibus tendit divellere nodos
perfusus sanie vittas atroque veneno,
clamores simul horrendos ad sidera tollit:
qualis mugitus, fugit cum saucius aram
taurus et incertam excussit cervice securim.
at gemini lapsu delubra ad summa dracones
effugiunt saevaeque petunt Tritonidis arcem,
sub pedibusque deae clipeique sub orbe teguntur.
tum vero tremefacta novus per pectora cunctis
insinuat pavor, et scelus expendisse merentem
Laocoonta ferunt, sacrum qui cuspide robur
laeserit et tergo sceleratam intorserit hastam.
ducendum ad sedes simulacrum orandaque divae
numina conclamant.
dividimus muros et moenia pandimus urbis.
accingunt omnes operi pedibusque rotarum
subiciunt lapsus, et stuppea vincula collo
intendunt; scandit fatalis machina muros
feta armis. pueri circum innuptaeque puellae
sacra canunt funemque manu contingere gaudent;
illa subit mediaeque minans inlabitur urbi.
o patria, o divum domus Ilium et incluta bello
moenia Dardanidum! quater ipso in limine portae
substitit atque utero sonitum quater arma dedere;
instamus tamen immemores caecique furore
et monstrum infelix sacrata sistimus arce.
tunc etiam fatis aperit Cassandra futuris
ora dei iussu non umquam credita Teucris.
nos delubra deum miseri, quibus ultimus esset
ille dies, festa velamus fronde per urbem.`,
        "Aeneid, 4.74-89": `nunc media Aenean secum per moenia ducit
Sidoniasque ostentat opes urbemque paratam,
incipit effari mediaque in voce resistit;
nunc eadem labente die convivia quaerit,
Iliacosque iterum demens audire labores
exposcit pendetque iterum narrantis ab ore.
post ubi digressi, lumenque obscura vicissim
luna premit suadentque cadentia sidera somnos,
sola domo maeret vacua stratisque relictis
incubat. illum absens absentem auditque videtque,
aut gremio Ascanium genitoris imagine capta
detinet, infandum si fallere possit amorem.
non coeptae adsurgunt turres, non arma iuventus
exercet portusve aut propugnacula bello
tuta parant: pendent opera interrupta minaeque
murorum ingentes aequataque machina caelo.`,
        "Aeneid, 4.165-197": `speluncam Dido dux et Troianus eandem
deveniunt. prima et Tellus et pronuba Iuno
dant signum; fulsere ignes et conscius aether
conubiis summoque ulularunt vertice Nymphae.
ille dies primus leti primusque malorum
causa fuit; neque enim specie famave movetur
nec iam furtivum Dido meditatur amorem:
coniugium vocat, hoc praetexit nomine culpam.
Extemplo Libyae magnas it Fama per urbes,
Fama, malum qua non aliud velocius ullum:
mobilitate viget virisque adquirit eundo,
parva metu primo, mox sese attollit in auras
ingrediturque solo et caput inter nubila condit.
illam Terra parens ira inritata deorum
extremam, ut perhibent, Coeo Enceladoque sororem
progenuit pedibus celerem et pernicibus alis,
monstrum horrendum, ingens, cui quot sunt corpore plumae,
tot vigiles oculi subter (mirabile dictu),
tot linguae, totidem ora sonant, tot subrigit auris.
nocte volat caeli medio terraeque per umbram
stridens, nec dulci declinat lumina somno;
luce sedet custos aut summi culmine tecti
turribus aut altis, et magnas territat urbes,
tam ficti pravique tenax quam nuntia veri.
haec tum multiplici populos sermone replebat
gaudens, et pariter facta atque infecta canebat:
venisse Aenean Troiano sanguine cretum,
cui se pulchra viro dignetur iungere Dido;
nunc hiemem inter se luxu, quam longa, fovere
regnorum immemores turpique cupidine captos.
haec passim dea foeda virum diffundit in ora.
protinus ad regem cursus detorquet Iarban
incenditque animum dictis atque aggerat iras.`,
        "Aeneid, 4.305-361": `'dissimulare etiam sperasti, perfide, tantum
posse nefas tacitusque mea decedere terra?
nec te noster amor nec te data dextera quondam
nec moritura tenet crudeli funere Dido?
quin etiam hiberno moliri sidere classem
et mediis properas Aquilonibus ire per altum,
crudelis? quid, si non arva aliena domosque
ignotas peteres, et Troia antiqua maneret,
Troia per undosum peteretur classibus aequor?
mene fugis? per ego has lacrimas dextramque tuam te
(quando aliud mihi iam miserae nihil ipsa reliqui),
per conubia nostra, per inceptos hymenaeos,
si bene quid de te merui, fuit aut tibi quicquam
dulce meum, miserere domus labentis et istam,
oro, si quis adhuc precibus locus, exue mentem.
te propter Libycae gentes Nomadumque tyranni
odere, infensi Tyrii; te propter eundem
exstinctus pudor et, qua sola sidera adibam,
fama prior. cui me moribundam deseris hospes
(hoc solum nomen quoniam de coniuge restat)?
quid moror? an mea Pygmalion dum moenia frater
destruat aut captam ducat Gaetulus Iarbas?
saltem si qua mihi de te suscepta fuisset
ante fugam suboles, si quis mihi parvulus aula
luderet Aeneas, qui te tamen ore referret,
non equidem omnino capta ac deserta viderer.'
Dixerat. ille Iovis monitis immota tenebat
lumina et obnixus curam sub corde premebat.
tandem pauca refert: 'ego te, quae plurima fando
enumerare vales, numquam, regina, negabo
promeritam, nec me meminisse pigebit Elissae
dum memor ipse mei, dum spiritus hos regit artus.
pro re pauca loquar. neque ego hanc abscondere furto
speravi (ne finge) fugam, nec coniugis umquam
praetendi taedas aut haec in foedera veni.
me si fata meis paterentur ducere vitam
auspiciis et sponte mea componere curas,
urbem Troianam primum dulcisque meorum
reliquias colerem, Priami tecta alta manerent,
et recidiva manu posuissem Pergama victis.
sed nunc Italiam magnam Gryneus Apollo,
Italiam Lyciae iussere capessere sortes;
hic amor, haec patria est. si te Karthaginis arces
Phoenissam Libycaeque aspectus detinet urbis,
quae tandem Ausonia Teucros considere terra
invidia est? et nos fas extera quaerere regna.
me patris Anchisae, quotiens umentibus umbris
nox operit terras, quotiens astra ignea surgunt,
admonet in somnis et turbida terret imago;
me puer Ascanius capitisque iniuria cari,
quem regno Hesperiae fraudo et fatalibus arvis.
nunc etiam interpres divum Iove missus ab ipso
(testor utrumque caput) celeris mandata per auras
detulit: ipse deum manifesto in lumine vidi
intrantem muros vocemque his auribus hausi.
desine meque tuis incendere teque querelis;
Italiam non sponte sequor.'`,
        "Aeneid, 6.450-476": `inter quas Phoenissa recens a vulnere Dido
errabat silva in magna; quam Troius heros
ut primum iuxta stetit agnovitque per umbras
obscuram, qualem primo qui surgere mense
aut videt aut vidisse putat per nubila lunam,
demisit lacrimas dulcique adfatus amore est:
'infelix Dido, verus mihi nuntius ergo
venerat exstinctam ferroque extrema secutam?
funeris heu tibi causa fui? per sidera iuro,
per superos et si qua fides tellure sub ima est,
inuitus, regina, tuo de litore cessi.
sed me iussa deum, quae nunc has ire per umbras,
per loca senta situ cogunt noctemque profundam,
imperiis egere suis; nec credere quivi
hunc tantum tibi me discessu ferre dolorem.
siste gradum teque aspectu ne subtrahe nostro.
quem fugis? extremum fato quod te adloquor hoc est.'
talibus Aeneas ardentem et torva tuentem
lenibat dictis animum lacrimasque ciebat.
illa solo fixos oculos aversa tenebat
nec magis incepto vultum sermone movetur
quam si dura silex aut stet Marpesia cautes.
tandem corripuit sese atque inimica refugit
in nemus umbriferum, coniunx ubi pristinus illi
respondet curis aequatque Sychaeus amorem.
nec minus Aeneas casu percussus iniquo
prosequitur lacrimis longe et miseratur euntem.`,
        "Aeneid, 6.788-800": `huc geminas nunc flecte acies, hanc aspice gentem
Romanosque tuos. hic Caesar et omnis Iuli
progenies magnum caeli ventura sub axem.
hic vir, hic est, tibi quem promitti saepius audis,
Augustus Caesar, divi genus, aurea condet
saecula qui rursus Latio regnata per arva
Saturno quondam, super et Garamantas et Indos
proferet imperium; iacet extra sidera tellus,
extra anni solisque vias, ubi caelifer Atlas
axem umero torquet stellis ardentibus aptum.
huius in adventum iam nunc et Caspia regna
responsis horrent divum et Maeotia tellus,
et septemgemini turbant trepida ostia Nili.`,
        "Aeneid, 6.847-853": `excudent alii spirantia mollius aera
(credo equidem), vivos ducent de marmore vultus,
orabunt causas melius, caelique meatus
describent radio et surgentia sidera dicent:
tu regere imperio populos, Romane, memento
(hae tibi erunt artes), pacique imponere morem,
parcere subiectis et debellare superbos.'`,
        "Aeneid, 7.45-58": `maius opus moveo.
Rex arva Latinus et urbes
iam senior longa placidas in pace regebat.
hunc Fauno et nympha genitum Laurente Marica
accipimus; Fauno Picus pater, isque parentem
te, Saturne, refert, tu sanguinis ultimus auctor.
filius huic fato divum prolesque virilis
nulla fuit, primaque oriens erepta iuventa est.
sola domum et tantas servabat filia sedes
iam matura viro, iam plenis nubilis annis.
multi illam magno e Latio totaque petebant
Ausonia; petit ante alios pulcherrimus omnis
Turnus, avis atavisque potens, quem regia coniunx
adiungi generum miro properabat amore;
sed variis portenta deum terroribus obstant.`,
        "Aeneid, 7.783-792": `Ipse inter primos praestanti corpore Turnus
vertitur arma tenens et toto vertice supra est.
cui triplici crinita iuba galea alta Chimaeram
sustinet Aetnaeos efflantem faucibus ignis;
tam magis illa fremens et tristibus effera flammis
quam magis effuso crudescunt sanguine pugnae.
at levem clipeum sublatis cornibus Io
auro insignibat, iam saetis obsita, iam bos,
argumentum ingens, et custos virginis Argus,
caelataque amnem fundens pater Inachus urna.`,
        "Aeneid, 7.803-817": `Hos super advenit Volsca de gente Camilla
agmen agens equitum et florentis aere catervas,
bellatrix, non illa colo calathisve Minervae
femineas adsueta manus, sed proelia virgo
dura pati cursuque pedum praevertere ventos.
illa vel intactae segetis per summa volaret
gramina nec teneras cursu laesisset aristas,
vel mare per medium fluctu suspensa tumenti
ferret iter celeris nec tingeret aequore plantas.
illam omnis tectis agrisque effusa iuventus
turbaque miratur matrum et prospectat euntem,
attonitis inhians animis ut regius ostro
velet honos levis umeros, ut fibula crinem
auro internectat, Lyciam ut gerat ipsa pharetram
et pastoralem praefixa cuspide myrtum.`,
        "Aeneid, 11.532-594": `Velocem interea superis in sedibus Opim,
unam ex virginibus sociis sacraque caterva,
compellabat et has tristis Latonia voces
ore dabat: 'graditur bellum ad crudele Camilla,
o virgo, et nostris nequiquam cingitur armis,
cara mihi ante alias. neque enim novus iste Dianae
venit amor subitaque animum dulcedine movit.
pulsus ob invidiam regno virisque superbas
Priverno antiqua Metabus cum excederet urbe,
infantem fugiens media inter proelia belli
sustulit exsilio comitem, matrisque vocavit
nomine Casmillae mutata parte Camillam.
ipse sinu prae se portans iuga longa petebat
solorum nemorum: tela undique saeva premebant
et circumfuso volitabant milite Volsci.
ecce fugae medio summis Amasenus abundans
spumabat ripis, tantus se nubibus imber
ruperat. ille innare parans infantis amore
tardatur caroque oneri timet. omnia secum
versanti subito vix haec sententia sedit:
telum immane manu valida quod forte gerebat
bellator, solidum nodis et robore cocto,
huic natam libro et silvestri subere clausam
implicat atque habilem mediae circumligat hastae;
quam dextra ingenti librans ita ad aethera fatur:
"alma, tibi hanc, nemorum cultrix, Latonia virgo,
ipse pater famulam voveo; tua prima per auras
tela tenens supplex hostem fugit. accipe, testor,
diva tuam, quae nunc dubiis committitur auris."
dixit, et adducto contortum hastile lacerto
immittit: sonuere undae, rapidum super amnem
infelix fugit in iaculo stridente Camilla.
at Metabus magna propius iam urgente caterva
dat sese fluvio, atque hastam cum virgine victor
gramineo, donum Triviae, de caespite vellit.
non illum tectis ullae, non moenibus urbes
accepere (neque ipse manus feritate dedisset),
pastorum et solis exegit montibus aevum.
hic natam in dumis interque horrentia lustra
armentalis equae mammis et lacte ferino
nutribat teneris immulgens ubera labris.
utque pedum primis infans vestigia plantis
institerat, iaculo palmas armavit acuto
spiculaque ex umero parvae suspendit et arcum.
pro crinali auro, pro longae tegmine pallae
tigridis exuviae per dorsum a vertice pendent.
tela manu iam tum tenera puerilia torsit
et fundam tereti circum caput egit habena
Strymoniamque gruem aut album deiecit olorem.
multae illam frustra Tyrrhena per oppida matres
optavere nurum; sola contenta Diana
aeternum telorum et virginitatis amorem
intemerata colit. vellem haud correpta fuisset
militia tali conata lacessere Teucros:
cara mihi comitumque foret nunc una mearum.
verum age, quandoquidem fatis urgetur acerbis,
labere, nympha, polo finisque invise Latinos,
tristis ubi infausto committitur omine pugna.
haec cape et ultricem pharetra deprome sagittam:
hac, quicumque sacrum violarit vulnere corpus,
Tros Italusque, mihi pariter det sanguine poenas.
post ego nube cava miserandae corpus et arma
inspoliata feram tumulo patriaeque reponam.'`,
        "Aeneid, 12.791-828": `Iunonem interea rex omnipotentis Olympi
adloquitur fulva pugnas de nube tuentem:
'quae iam finis erit, coniunx? quid denique restat?
indigetem Aenean scis ipsa et scire fateris
deberi caelo fatisque ad sidera tolli.
quid struis? aut qua spe gelidis in nubibus haeres?
ventum ad supremum est. terris agitare vel undis
Troianos potuisti, infandum accendere bellum,
deformare domum et luctu miscere hymenaeos:
ulterius temptare veto.' sic Iuppiter orsus;
sic dea summisso contra Saturnia vultu:
'ista quidem quia nota mihi tua, magne, voluntas,
Iuppiter, et Turnum et terras invita reliqui;
nec tu me aeria solam nunc sede videres
digna indigna pati, sed flammis cincta sub ipsa
starem acie traheremque inimica in proelia Teucros.
et nunc cedo equidem pugnasque exosa relinquo.
illud te, nulla fati quod lege tenetur,
pro Latio obtestor, pro maiestate tuorum:
cum iam conubiis pacem felicibus (esto)
component, cum iam leges et foedera iungent,
ne vetus indigenas nomen mutare Latinos
neu Troas fieri iubeas Teucrosque vocari
aut vocem mutare viros aut vertere vestem.
sit Latium, sint Albani per saecula reges,
sit Romana potens Itala virtute propago:
occidit, occideritque sinas cum nomine Troia.'`,
        "Aeneid, 12.919-952": `Cunctanti telum Aeneas fatale coruscat,
sortitus fortunam oculis, et corpore toto
eminus intorquet. murali concita numquam
tormento sic saxa fremunt nec fulmine tanti
dissultant crepitus. volat atri turbinis instar
exitium dirum hasta ferens orasque recludit
loricae et clipei extremos septemplicis orbis;
per medium stridens transit femur. incidit ictus
ingens ad terram duplicato poplite Turnus.
consurgunt gemitu Rutuli totusque remugit
mons circum et vocem late nemora alta remittunt.
ille humilis supplex oculos dextramque precantem
protendens 'equidem merui nec deprecor' inquit;
'utere sorte tua. miseri te si qua parentis
tangere cura potest, oro (fuit et tibi talis
Anchises genitor) Dauni miserere senectae
et me, seu corpus spoliatum lumine mavis,
redde meis. vicisti et victum tendere palmas
Ausonii videre; tua est Lavinia coniunx,
ulterius ne tende odiis.' stetit acer in armis
Aeneas volvens oculos dextramque repressit;
et iam iamque magis cunctantem flectere sermo
coeperat, infelix umero cum apparuit alto
balteus et notis fulserunt cingula bullis
Pallantis pueri, victum quem vulnere Turnus
straverat atque umeris inimicum insigne gerebat.
ille, oculis postquam saevi monimenta doloris
exuviasque hausit, furiis accensus et ira
terribilis: 'tune hinc spoliis indute meorum
eripiare mihi? Pallas te hoc vulnere, Pallas
immolat et poenam scelerato ex sanguine sumit.'
hoc dicens ferrum adverso sub pectore condit
fervidus; ast illi solvuntur frigore membra
vitaque cum gemitu fugit indignata sub umbras.`,
      },
      "AP Project Lines 2026": {
        "Augustine Confessions 1.14.23":
          "Cur ergo Graecam etiam grammaticam oderam talia cantantem? Nam et Homerus peritus texere tales fabellas et dulcissime vanus est, mihi tamen amarus erat puero. Credo etiam Graecis pueris Vergilius ita sit, cum eum sic discere coguntur ut ego illum. Videlicet difficultas, difficultas omnino ediscendae linguae peregrinae, quasi felle aspergebat omnes suavitates Graecas fabulosarum narrationum. Nulla enim verba illa noveram, et saevis terroribus ac poenis ut nossem instabatur mihi vehementer. Nam et Latina aliquando infans utique nulla noveram, et tamen advertendo didici sine ullo metu atque cruciatu, inter etiam blandimenta nutricum et ioca adridentium et laetitias adludentium. Didici vero illa sine poenali onere urgentium. Hinc satis elucet maiorem habere vim ad discenda ista liberam curiositatem quam meticulosam necessitatem.",
        "Laudatio Turiae":
          "Amplissima subsidia fugae meae praestitisti. Ornamentis vitam meam instruxisti, cum omne aurum margaritaque corpori tuo detracta tradidisti mihi—et subinde familia, nummis, fructibus, callide deceptis adversariorum custodibus, absentiam meam locupletasti. Pro vita rogabas absentis—quod ut conarere virtus tua te hortabatur. Verbis tuis victa me munibat clementia eorum, contra quos ea parabas. Semper tamen vox tua est firmitate animi emissa. Interea agmen ex repertis hominibus a Milone, cuius domus emptione potitus eram cum esset exsul, belli civilis occasionibus irrupturum et direpturum prospere reiecisti et defendisti domum nostram.",
        "Ovid, Fasti 2.83–86, 95–100, 103–116": `quod mare non novit, quae nescit Ariona tellus?
     carmine currentes ille tenebat aquas.
saepe sequens agnam lupus est a voce retentus,               85
     saepe avidum fugiens restitit agna lupum;
inde domum repetens puppem conscendit Arion,               95
     atque ita quaesitas arte ferebat opes.
forsitan, infelix, ventos undasque timebas:
     at tibi nave tua tutius aequor erat.
namque gubernator destricto constitit ense
     ceteraque armata conscia turba manu.      
 ille, metu pavidus, 'mortem non deprecor' inquit,
     'sed liceat sumpta pauca referre lyra.'
dant veniam ridentque moram: capit ille coronam,               
     quae possit crines, Phoebe, decere tuos;
induerat Tyrio bis tinctam murice pallam:
     reddidit icta suos pollice chorda sonos,
flebilibus numeris veluti canentia dura
     traiectus penna tempora cantat olor.               110
protinus in medias ornatus desilit undas;
     spargitur impulsa caerula puppis aqua.
inde (fide maius) tergo delphina recurvo
     se memorant oneri subposuisse novo.
ille, sedens citharamque tenens, pretiumque vehendi               
     cantat et aequoreas carmine mulcet aquas.`,
        "Ruodlieb 4.194–210": `Rex poscens tabulam iubet opponi sibi sellam 
et me contra se iubet in fulchro residere,
 ut secum ludam, quod ego nimium renuebam, 
dicens “Terribile miserum conludere rege”; 
et dum me vidit sibi non audere reniti, 
ludere laudavi, cupiens ab eo superari, 
“Vinci de rege” dicens “quid obest miserum me? 
Sed timeo, domine, quod mox irasceris in me, 
si fortuna iuvet, mihi quod Victoria constet.” 
Rex subridendo dixit velut atque iocando: 
“Non opus est, care, super hac re quid vereare: 
si numquam vincam, commocior haut ego fiam; 
sed, quam districte noscas ludas volo cum me, 
nam quos ignotos facies volo discere tractus.” 
Statim rex et ego studiose traximus ambo, 
et, sibi gratia sit, mihi ter Victoria cessit, 
multis principibus nimis id mirantibus eius.`,
      },
      "AP Project Lines 2027": {
        "Policraticus 5.8.1-2": `Tantae fortitudinis et civilitatis fuit, ut Romani imperii fines,
quod post Augustum defensum magis fuerat, quam nobiliter
ampliatum, longe lateque diffunderet. Gloriam tamen militarem
moderatione superavit, Romae et per provincias omnibus se
aequalem exhibens, amicos salutandi causa frequentans, vel
aegrotantes vel festis diebus, cum eisdem indiscreta vicissim
habens convivia, vehiculis eorum et vestibus indifferenter utens,
publice et privatim ditans omnes, immunitates civitatibus largiens,
relaxans tributa provinciis, nulli gravis, carus omnibus, adeo ut
10 usque ad nostram aetatem in senatu non aliter principibus
acclametur: “Felicior Augusto, melior sis Traiano!” Sic itaque
memoriae eius delatum est, et opinio bonitatis eius in tantum
praevaluit, ut amicis laudantibus vel assentantibus occasionem
magnificentissimi praestet exempli.`,
        "Epistulae Morales (Letters on Ethics) 3.2-3": `Sed si aliquem amicum existimas cui non tantundem credis
quantum tibi, vehementer erras et non satis nosti vim verae
amicitiae. Tu vero omnia cum amico delibera, sed de ipso prius:
post amicitiam credendum est, ante amicitiam iudicandum. Isti
vero praepostero officia permiscent qui, contra praecepta
Theophrasti, cum amaverunt iudicant, et non amant cum
iudicaverunt. Diu cogita an tibi in amicitiam aliquis recipiendus
sit. Cum placuerit fieri, toto illum pectore admitte; tam audaciter
cum illo loquere quam tecum. Tu quidem ita vive ut nihil tibi
10 committas nisi quod committere etiam inimico tuo possis; sed quia
interveniunt quaedam quae consuetudo fecit arcana, cum amico
omnes curas, omnes cogitationes tuas misce. Fidelem si
putaveris, facies.`,
        "De Rerum Natura (On the Nature of Things) 3.995-1005, 1008-1011, 1013-1015, 1018-1019, 1023": `Sisyphus in vita quoque nobis ante oculos est,
qui petere a populo fasces saevasque secures
imbibit et semper victus tristisque recedit.
Nam petere imperium, quod inanest nec datur umquam,
atque in eo semper durum sufferre laborem,
hoc est adverso nixantem trudere monte
saxum, quod tamen e summo iam vertice rursum
volvitur et plani raptim petit aequora campi.
Deinde animi ingratam naturam pascere semper
10 atque explere bonis rebus satiareque numquam,
quod faciunt nobis annorum tempora,…
hoc, ut opinor, id est, aevo florente puellas
quod memorant laticem pertusum congerere in vas,
quod tamen expleri nulla ratione potestur. 
15 Cerberus et Furiae iam vero et lucis egestas,
qui neque sunt usquam nec possunt esse profecto.
Sed metus in vita poenarum pro male factis
est insignibus insignis scelerisque luela.
Quae tamen etsi absunt, at mens sibi conscia facti
20 praemetuens adhibet stimulos torretque flagellis.
Hic Acherusia fit stultorum denique vita.`,
        "Regensburg Poem 46": `Est tibi vana fides, non est dilectio perpes;
qui “fortis” nomen tibi iunxit, perdidit omen.
Quid prodest nomen, si non retinebis honorem?
Nomine fulgebunt tali qui fortia quaerunt.
Tu “mollis” potius sis amodo iure vocatus.
Nunc breviter dicam cur sic enigmata solvam.
Cum tibi versiculos misi ratione politos,
non mihi responsum curasti reddere dignum,
sed mihi rescribi vetuit “turbatio regni.”
10 Istud nempe tuae vitium successio culpae.
Tu solus pesti potuisses huic medicari,
nec lorica tuum pectus protexit ineptum;
ensis namque tuus multa ferrugine tectus
etsi percussit hostem, sine vulnere mansit.
15 At miror clipeum tua quae ferret manus aptum.
Dextra, reor, timido nam convenit hoc bene viro.
Sed forsan dicis; “Deerat mihi nuntius omnis.”
Quae tibi porrexit mea scripta, tua mihi ferret,
mittere si velles, vel si componere scires.`,
      },
    }),
    window.LATIN_LESSON_READINGS,
    window.LATIN_COURSEPACK_READINGS,
  ),
  Op = ({ onStartAnnotating: T, onBackupRestored, onLoad: _, onDelete: H, savedSlots: f, autosave: AS, onRestore: onRestoreAS, onDiscard: onDiscardAS }) => {
    const [L, G] = W.useState(""),
      [ae, le] = W.useState(""),
      [O, b] = W.useState(!1),
      R = (M) => {
        M.preventDefault();
        T(L, ae);
      };
    return r.jsxs("div", {
      className: "flex flex-col h-full qa-start",
      children: [
        r.jsx(RestoreBanner, {
          React: W,
          data: AS,
          onRestore: onRestoreAS,
          onDiscard: onDiscardAS,
        }),
        r.jsxs("div", {
          className: "qa-start-heading",
          children: [
            r.jsx("h2", { children: "Choose a passage" }),
            r.jsx("p", {
              children:
                "Choose from the Reading Library, gather one from The Latin Library, or paste your own Latin below.",
            }),
          ],
        }),
        r.jsxs("form", {
          onSubmit: R,
          "data-reading-key": ae.split("||")[1] || "",
          className: "flex-grow flex flex-col p-4 pt-0",
          children: [
            r.jsxs("div", {
              className: "mb-4",
              children: [
                r.jsx(ReadingLibrary, {
                  React: W,
                  readings: zc,
                  value: ae,
                  onOpen: (id, text, data, title) => T(text, id, data, title),
                  onSlot: _,
                  onChoose: (id, text) => { le(id); G(text); },
                }),
                r.jsx(GatherText, {
                  React: W,
                  onImport: (text) => {
                    G(text);
                    le("");
                  },
                }),
              ],
            }),
            r.jsx(AuthorIntroduction, { React: W }),
            r.jsx("textarea", {
              className:
                "flex-grow w-full p-3 border border-stone-300 dark:border-stone-600 rounded-md bg-white dark:bg-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none font-serif",
              placeholder: "…or paste your own Latin text here",
              value: L,
              onChange: (M) => {
                G(M.target.value), le("");
              },
            }),
            r.jsxs("div", {
              className: "mt-4 flex flex-col items-center gap-3",
              children: [
                r.jsxs("div", {
                  className: "flex items-center justify-center gap-4",
                  children: [
                    r.jsx("button", {
                      type: "submit",
                      disabled: !L.trim(),
                      className:
                        "px-6 py-2 bg-amber-600 text-white font-semibold rounded-lg shadow-md hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:focus:ring-offset-stone-900 disabled:bg-stone-400 disabled:cursor-not-allowed",
                      children: "Start Annotating",
                    }),
                    f.length > 0 &&
                      r.jsx("button", {
                        type: "button",
                        onClick: () => b(!O),
                        className: `px-6 py-2 font-semibold rounded-lg shadow-sm border transition-all ${O ? "bg-stone-200 dark:bg-stone-700 border-stone-300 dark:border-stone-600" : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:bg-stone-200 dark:hover:bg-stone-700"}`,
                        children: "Load Previous Session",
                      }),
                  ],
                }),
                r.jsx(BackupControls, { React: W, readings: zc, onRestored: onBackupRestored, drivePilot }),
                O &&
                  r.jsx("div", {
                    className:
                      "flex gap-2 p-2 bg-stone-100 dark:bg-stone-800 rounded-lg border border-stone-200 dark:border-stone-700 animate-fadeInUp",
                    children: [1, 2, 3, 4, 5].map((M) =>
                      r.jsxs(
                        "div",
                        {
                          className: "relative group",
                          children: [
                            r.jsxs("button", {
                              disabled: !f.includes(M),
                              onClick: () => {
                                _(M), b(!1);
                              },
                              className: `w-10 h-10 flex flex-col items-center justify-center rounded-md transition-all font-bold ${f.includes(M) ? "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 border border-green-500/30 hover:bg-green-600 hover:text-white" : "bg-stone-50 dark:bg-stone-900 text-stone-300 dark:text-stone-700 cursor-not-allowed"}`,
                              children: [
                                M,
                                f.includes(M) &&
                                  r.jsx(SlotPreview, { React: W, slot: M }),
                              ],
                            }),
                            f.includes(M) &&
                              r.jsx("button", {
                                type: "button",
                                onClick: (F) => {
                                  F.preventDefault(), F.stopPropagation(), H(M);
                                },
                                className:
                                  "absolute -top-2 -right-2 bg-red-600 hover:bg-red-700 text-white p-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all z-[100] scale-95 hover:scale-110 active:scale-90 flex items-center justify-center pointer-events-auto border border-white/20",
                                title: "Delete Save",
                                children: r.jsx(Oc, {}),
                              }),
                          ],
                        },
                        M,
                      ),
                    ),
                  }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  jp = {
    red: "qa-highlight qa-highlight-red",
    green: "qa-highlight qa-highlight-green",
    blue: "qa-highlight qa-highlight-blue",
    yellow: "qa-highlight qa-highlight-yellow",
    purple: "qa-highlight qa-highlight-purple",
    orange: "qa-highlight qa-highlight-orange",
  },
  Cp = jp;
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Wf = (...T) =>
  T.filter((_, H, f) => !!_ && _.trim() !== "" && f.indexOf(_) === H)
    .join(" ")
    .trim();
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const _p = (T) => T.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Up = (T) =>
  T.replace(/^([A-Z])|[\s-_]+(\w)/g, (_, H, f) =>
    f ? f.toUpperCase() : H.toLowerCase(),
  );
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Xf = (T) => {
  const _ = Up(T);
  return _.charAt(0).toUpperCase() + _.slice(1);
};
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Nc = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Rp = (T) => {
    for (const _ in T)
      if (_.startsWith("aria-") || _ === "role" || _ === "title") return !0;
    return !1;
  },
  Hp = W.createContext({}),
  Lp = () => W.useContext(Hp),
  Bp = W.forwardRef(
    (
      {
        color: T,
        size: _,
        strokeWidth: H,
        absoluteStrokeWidth: f,
        className: L = "",
        children: G,
        iconNode: ae,
        ...le
      },
      O,
    ) => {
      const {
          size: b = 24,
          strokeWidth: $ = 2,
          absoluteStrokeWidth: R = !1,
          color: M = "currentColor",
          className: F = "",
        } = Lp() ?? {},
        J = (f ?? R) ? (Number(H ?? $) * 24) / Number(_ ?? b) : (H ?? $);
      return W.createElement(
        "svg",
        {
          ref: O,
          ...Nc,
          width: _ ?? b ?? Nc.width,
          height: _ ?? b ?? Nc.height,
          stroke: T ?? M,
          strokeWidth: J,
          className: Wf("lucide", F, L),
          ...(!G && !Rp(le) && { "aria-hidden": "true" }),
          ...le,
        },
        [
          ...ae.map(([oe, Ue]) => W.createElement(oe, Ue)),
          ...(Array.isArray(G) ? G : [G]),
        ],
      );
    },
  );
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const un = (T, _) => {
  const H = W.forwardRef(({ className: f, ...L }, G) =>
    W.createElement(Bp, {
      ref: G,
      iconNode: _,
      className: Wf(`lucide-${_p(Xf(T))}`, `lucide-${T}`, f),
      ...L,
    }),
  );
  return (H.displayName = Xf(T)), H;
};
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Gp = [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }],
  ],
  Yp = un("arrow-up-down", Gp);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const wp = [["path", { d: "M5 12h14", key: "1ays0h" }]],
  Zf = un("minus", wp);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Qp = [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }],
  ],
  Vf = un("plus", Qp);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Xp = [
    ["path", { d: "M12 4v16", key: "1654pz" }],
    ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", key: "e0r10z" }],
    ["path", { d: "M9 20h6", key: "s66wpe" }],
  ],
  Zp = un("type", Xp),
  Vp = ["red", "orange", "yellow", "green", "blue", "purple"],
  kp = ["①", "②", "③", "④", "⑤", "Ⓐ", "Ⓑ", "Ⓒ"],
  Kp = ({
    onHighlight: T,
    onUnderline: _,
    onParticiple,
    participleActive,
    onMarker: H,
    onBracket: f,
    onClear: L,
    onExport: G,
    onReset: ae,
    onAddNote: le,
    onLookupWord: O,
    onSave: b,
    onSaveReading,
    savingReading,
    onLoad: $,
    onDelete: R,
    isWordSelected: M,
    canLookupWord: F,
    savedSlots: J,
    fontSize: oe,
    onFontSizeChange: Ue,
    lineSpacing: xe,
    onLineSpacingChange: Le,
    saveStatus: SS,
    legend: LG,
    studyButtons: SB,
    onConnectStart: CN,
  }) => {
    const [he, Y] = Mc.useState(!1),
      [ee, j] = Mc.useState(!1),
      [more, setMore] = Mc.useState(!1),
      [sheet, setSheet] = Mc.useState(!1);
    return r.jsxs("div", {
      className:
        `annotation-toolbar flex flex-wrap items-center gap-2 p-2 bg-white/90 dark:bg-stone-900/90 backdrop-blur-md border border-stone-200 dark:border-stone-800 rounded-xl shadow-lg ${sheet ? "qa-sheet-open" : ""}`,
      children: [
        r.jsxs("button", {
          type: "button",
          className: "qa-sheet-toggle",
          "aria-expanded": sheet,
          onClick: () => setSheet(!sheet),
          children: sheet ? ["Close ", r.jsx("span", { "aria-hidden": true, children: "✕" })] : ["More tools ", r.jsx("span", { "aria-hidden": true, children: "▴" })],
        }),
        r.jsx("div", {
          className:
            "flex items-center gap-1.5 border-r border-stone-200 dark:border-stone-800 pr-3",
          "data-tool-group": "Color",
          children: Vp.map((E) =>
            r.jsx(
              "button",
              {
                onClick: () => T(E),
                disabled: !M,
                className: `w-6 h-6 rounded-full transition-all hover:scale-125 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-stone-900 focus:ring-amber-500 disabled:opacity-20 disabled:grayscale disabled:scale-100 shadow-sm ${jp[E]}`,
                title: `${legendFor(LG)[E]} [${E.charAt(0).toUpperCase()}]`,
              },
              E,
            ),
          ),
        }),
        r.jsx("div", {
          className:
            "flex items-center gap-1 border-r border-stone-200 dark:border-stone-800 pr-3",
          "data-tool-group": "Mark",
          children: kp.map((E, K) =>
            r.jsx(
              "button",
              {
                onClick: () => H(E),
                disabled: !M,
                className:
                  "w-8 h-8 flex items-center justify-center rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors disabled:opacity-30 font-bold text-lg text-stone-700 dark:text-stone-300",
                title: K < 5 ? `Add Marker ${K + 1} [${K + 1}]` : `Add Marker ${"ABC"[K - 5]} [Shift+${"ABC"[K - 5]}]`,
                children: E,
              },
              E,
            ),
          ),
        }),
        r.jsxs("div", {
          className:
            "flex items-center gap-1 border-r border-stone-200 dark:border-stone-800 pr-3",
          "data-tool-group": "Annotate",
          children: [
            r.jsxs("button", {
              onClick: _,
              disabled: !M,
              className:
                "p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors disabled:opacity-30",
              title: "Underline [U]",
              children: [r.jsx("span", { className: "qa-underline-glyph", children: "U" }), r.jsx("span", { className: "qa-phone-label", children: "Underline" })],
            }),
            r.jsxs("button", {
              onClick: onParticiple,
              disabled: !M,
              "aria-pressed": participleActive,
              "aria-label": "Participle",
              title: "Participle [Shift + U]",
              className: "qa-participle-button p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-30",
              children: [r.jsx("span", { className: "qa-underline-glyph qa-dashed-glyph", children: "P" }), r.jsx("span", { className: "qa-phone-label", children: "Participle" })],
            }),
            r.jsxs("button", {
              onClick: O,
              disabled: !F,
              className:
                "p-2 rounded-lg hover:bg-teal-100 dark:hover:bg-teal-900/30 transition-colors text-teal-700 dark:text-teal-400 disabled:opacity-30",
              title: "Look Up Selected Word [V or L]",
              children: [r.jsx(Dc, {}), r.jsx("span", { className: "qa-tool-label", children: "Look up" })],
            }),
            r.jsxs("button", {
              onClick: le,
              disabled: !M,
              className:
                "p-2 rounded-lg hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors text-amber-700 dark:text-amber-500 disabled:opacity-30",
              title: "Add Interlinear Note [N]",
              children: [r.jsx(Sp, {}), r.jsx("span", { className: "qa-tool-label", children: "Note" })],
            }),
            r.jsxs("button", {
              onClick: CN,
              disabled: !M,
              className: "qa-mobile-only qa-connect-button p-2 rounded-lg disabled:opacity-30",
              title: "Connect this word to another word",
              children: [r.jsx("span", { className: "qa-connect-glyph", children: "🔗" }), r.jsx("span", { className: "qa-tool-label", children: "Connect" })],
            }),
            r.jsxs("button", {
              onClick: L,
              disabled: !M,
              className:
                "p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 transition-colors disabled:opacity-30",
              title: "Clear marks on this word [Backspace or X]",
              children: [r.jsx(Oc, {}), r.jsx("span", { className: "qa-tool-label", children: "Clear" })],
            }),
          ],
        }),
        r.jsxs("div", {
          className:
            "flex items-center gap-2 border-r border-stone-200 dark:border-stone-800 pr-3",
          "data-tool-group": "Text",
          children: [
            r.jsxs("div", {
              className:
                "flex items-center gap-1 px-2 py-1 bg-stone-50 dark:bg-stone-800/50 rounded-lg",
              children: [
                r.jsx(Zp, { size: 16, className: "text-stone-400 mr-1" }),
                r.jsx("button", {
                  onClick: () => Ue(Math.max(12, oe - 2)),
                  className:
                    "p-1 hover:bg-stone-200 dark:hover:bg-stone-700 rounded transition-colors text-stone-600 dark:text-stone-400",
                  title: "Decrease Font Size",
                  children: r.jsx(Zf, { size: 14 }),
                }),
                r.jsx("span", {
                  className:
                    "text-[10px] font-bold w-6 text-center text-stone-600 dark:text-stone-400",
                  children: oe,
                }),
                r.jsx("button", {
                  onClick: () => Ue(Math.min(72, oe + 2)),
                  className:
                    "p-1 hover:bg-stone-200 dark:hover:bg-stone-700 rounded transition-colors text-stone-600 dark:text-stone-400",
                  title: "Increase Font Size",
                  children: r.jsx(Vf, { size: 14 }),
                }),
              ],
            }),
          ],
        }),
        r.jsxs("div", {
          className:
            "flex items-center gap-1 border-r border-stone-200 dark:border-stone-800 pr-3 relative",
          "data-tool-group": "Session",
          children: [
            onSaveReading && r.jsx("button", {
              type: "button",
              disabled: savingReading,
              className: "rl-save",
              title: "Save notes for this reading in this browser",
              onClick: () => { Y(false); j(false); setSheet(false); onSaveReading(); },
              children: r.jsxs("span", { className: "qa-tool-inline", children: [r.jsx(Mp, {}), savingReading ? "Saving…" : "Save"] }),
            }),
            r.jsxs("div", {
              className: "relative",
              children: [
                r.jsx("button", {
                  onClick: () => {
                    Y(!he), j(!1);
                  },
                  className: `p-2 rounded-lg transition-colors ${he ? "bg-stone-200 dark:bg-stone-700" : "hover:bg-stone-100 dark:hover:bg-stone-800"} text-stone-600 dark:text-stone-400`,
                  title: "Save to one of 5 slots in this browser",
                  children: r.jsxs("span", { className: "qa-tool-inline", children: [onSaveReading ? null : r.jsx(Mp, {}), "Save to slot"] }),
                }),
                he &&
                  r.jsx("div", {
                    className:
                      "absolute top-full mt-3 left-0 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg shadow-xl p-2 flex gap-1 z-[1100] animate-fadeInUp",
                    children: [1, 2, 3, 4, 5].map((E) =>
                      r.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            b(E), Y(!1);
                          },
                          className:
                            "w-8 h-8 flex items-center justify-center rounded-md bg-stone-100 dark:bg-stone-700 hover:bg-blue-600 hover:text-white transition-colors text-xs font-bold relative group",
                          children: [
                            E,
                            localStorage.getItem(`qualis-artifex-save-${E}`) &&
                              r.jsx(SlotPreview, { React: W, slot: E }),
                          ],
                        },
                        E,
                      ),
                    ),
                  }),
              ],
            }),
            r.jsxs("div", {
              className: "relative",
              children: [
                r.jsx("button", {
                  onClick: () => {
                    j(!ee), Y(!1);
                  },
                  className: `p-2 rounded-lg transition-colors ${ee ? "bg-stone-200 dark:bg-stone-700" : "hover:bg-stone-100 dark:hover:bg-stone-800"} text-stone-600 dark:text-stone-400`,
                  title: "Open a saved slot",
                  children: r.jsxs("span", { className: "qa-tool-inline", children: [r.jsx(Dp, {}), "Open slot"] }),
                }),
                ee &&
                  r.jsx("div", {
                    className:
                      "absolute top-full mt-3 left-0 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg shadow-xl p-2 flex gap-1 z-[1100] animate-fadeInUp",
                    children: [1, 2, 3, 4, 5].map((E) =>
                      r.jsxs(
                        "div",
                        {
                          className:
                            "relative group p-1 flex items-center justify-center",
                          children: [
                            r.jsxs("button", {
                              type: "button",
                              disabled: !J.includes(E),
                              onClick: () => {
                                $(E), j(!1);
                              },
                              className: `w-8 h-8 flex items-center justify-center rounded-md transition-colors text-xs font-bold ${J.includes(E) ? "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 hover:bg-green-600 hover:text-white" : "bg-stone-50 dark:bg-stone-800 text-stone-300 dark:text-stone-600 cursor-not-allowed"}`,
                              children: [
                                E,
                                J.includes(E) &&
                                  r.jsx(SlotPreview, { React: W, slot: E }),
                              ],
                            }),
                            J.includes(E) &&
                              r.jsx("button", {
                                type: "button",
                                onClick: (K) => {
                                  K.preventDefault(), K.stopPropagation(), R(E);
                                },
                                className:
                                  "absolute -top-2 -right-2 bg-red-600 hover:bg-red-700 text-white p-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all z-[1200] scale-90 hover:scale-110 active:scale-95 flex items-center justify-center pointer-events-auto border border-white/20",
                                title: "Delete Save",
                                children: r.jsx(Oc, {}),
                              }),
                          ],
                        },
                        E,
                      ),
                    ),
                  }),
              ],
            }),
          ],
        }),
        r.jsxs("div", {
          className: "relative qa-more",
          "data-tool-group": "More",
          children: [
            r.jsx("button", {
              type: "button",
              onClick: () => setMore(!more),
              "aria-expanded": more,
              className: "qa-more-button",
              title: "Brackets and line spacing",
              children: more ? "More ▴" : "More ▾",
            }),
            (more || sheet) &&
              r.jsxs("div", {
                className: "qa-more-panel",
                children: [
                  r.jsx("p", { children: "Brackets (select a word first)" }),
                  r.jsxs("div", {
                    className: "flex items-center gap-1",
                    children: [
            r.jsx("button", {
              onClick: () => f("square", "start"),
              disabled: !M,
              className:
                "p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors disabled:opacity-30 font-bold",
              title: "Add Left Square Bracket [[]",
              children: "[",
            }),
            r.jsx("button", {
              onClick: () => f("square", "end"),
              disabled: !M,
              className:
                "p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors disabled:opacity-30 font-bold",
              title: "Add Right Square Bracket []]",
              children: "]",
            }),
            r.jsx("button", {
              onClick: () => f("caret", "start"),
              disabled: !M,
              className:
                "p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors disabled:opacity-30 font-bold",
              title: "Add Left Caret Bracket [<]",
              children: "<",
            }),
            r.jsx("button", {
              onClick: () => f("caret", "end"),
              disabled: !M,
              className:
                "p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors disabled:opacity-30 font-bold",
              title: "Add Right Caret Bracket [>]",
              children: ">",
            }),
                    ],
                  }),
                  r.jsx("p", { children: "Divider (after the selected word)" }),
                  r.jsxs("button", {
                    type: "button",
                    onClick: () => f("divider", "end"),
                    disabled: !M,
                    className: "qa-divider-button disabled:opacity-30",
                    title: "Add a bold divider line after the selected word [\\]",
                    children: [r.jsx("span", { className: "qa-divider-sample" }), "Add divider line"],
                  }),
                  r.jsx("p", { children: "Line spacing" }),
            r.jsxs("div", {
              className:
                "flex items-center gap-1 px-2 py-1 bg-stone-50 dark:bg-stone-800/50 rounded-lg",
              children: [
                r.jsx(Yp, { size: 16, className: "text-stone-400 mr-1" }),
                r.jsx("button", {
                  onClick: () => Le(Math.max(8, xe - 4)),
                  className:
                    "p-1 hover:bg-stone-200 dark:hover:bg-stone-700 rounded transition-colors text-stone-600 dark:text-stone-400",
                  title: "Decrease Line Spacing",
                  children: r.jsx(Zf, { size: 14 }),
                }),
                r.jsx("span", {
                  className:
                    "text-[10px] font-bold w-6 text-center text-stone-600 dark:text-stone-400",
                  children: xe,
                }),
                r.jsx("button", {
                  onClick: () => Le(Math.min(200, xe + 4)),
                  className:
                    "p-1 hover:bg-stone-200 dark:hover:bg-stone-700 rounded transition-colors text-stone-600 dark:text-stone-400",
                  title: "Increase Line Spacing",
                  children: r.jsx(Vf, { size: 14 }),
                }),
              ],
            }),
                ],
              }),
          ],
        }),
        r.jsx("div", { className: "flex-grow min-w-[20px] qa-status-slot", children: SS }),
        r.jsxs("div", {
          className: "flex items-center gap-2",
          "data-tool-group": "Study & file",
          children: [
            SB,
            r.jsxs("button", {
              onClick: ae,
              className:
                "flex items-center gap-2 px-3 py-2 rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors text-sm font-semibold",
              children: [r.jsx(Ep, {}), "Reset"],
            }),
            r.jsxs("button", {
              onClick: G,
              className:
                "flex items-center gap-2 px-4 py-2 rounded-lg bg-stone-800 dark:bg-amber-600 text-white font-bold text-sm hover:opacity-90 transition-all shadow-md",
              children: [r.jsx(Ap, {}), "Export PDF"],
            }),
          ],
        }),
      ],
    });
  },
  Jp = ({
    linesOfWords: T,
    lines: _,
    onConnectWords: H,
    onWordClick: f,
    selectedWordId: L,
    fontSize: G,
    lineSpacing: ae,
    scan: SC,
    caseResults: CR,
  }) => {
    const le = W.useRef(null),
      O = W.useRef(new Map()),
      b = W.useRef(null),
      [$, R] = W.useState([]),
      [M, F] = W.useState(null),
      [hoverWord, setHoverWord] = W.useState(null),
      J = W.useCallback(() => {
        if (!le.current) return;
        if (_.length === 0) {
          R((j) => (j.length === 0 ? j : []));
          return;
        }
        const Y = le.current.getBoundingClientRect(),
          ee = [];
        _.forEach((j) => {
          const E = O.current.get(j.fromWordId),
            K = O.current.get(j.toWordId);
          if (E && K) {
            const be = E.getBoundingClientRect(),
              Ne = K.getBoundingClientRect();
            ee.push({
              id: j.id,
              fromWordId: j.fromWordId,
              toWordId: j.toWordId,
              row1: be.top - Y.top,
              row2: Ne.top - Y.top,
              x1: be.left + be.width / 2 - Y.left,
              y1:
                Math.min(
                  be.top,
                  ...Array.from(
                    E.parentElement.previousElementSibling?.children || [],
                  ).map((n) => n.getBoundingClientRect().top),
                ) - Y.top,
              x2: Ne.left + Ne.width / 2 - Y.left,
              y2:
                Math.min(
                  Ne.top,
                  ...Array.from(
                    K.parentElement.previousElementSibling?.children || [],
                  ).map((n) => n.getBoundingClientRect().top),
                ) - Y.top,
            });
          }
        });
        const ceilings = Array.from(O.current.values()).map((el) => {
          const rect = el.getBoundingClientRect();
          return {
            row: rect.top - Y.top,
            top:
              Math.min(
                rect.top,
                ...Array.from(
                  el.parentElement.previousElementSibling?.children || [],
                ).map((n) => n.getBoundingClientRect().top),
              ) - Y.top,
          };
        });
        ee.forEach((c) => {
          c.y1 = Math.min(
            c.y1,
            ...ceilings
              .filter((v) => Math.abs(v.row - c.row1) < 2)
              .map((v) => v.top),
          );
          c.y2 = Math.min(
            c.y2,
            ...ceilings
              .filter((v) => Math.abs(v.row - c.row2) < 2)
              .map((v) => v.top),
          );
        });
        const routed = routeConnections(ee, Y.width, ae + 12);
        R((j) =>
          j.length === routed.length &&
          j.every((K, be) => {
            const Ne = routed[be];
            return (
              Ne &&
              K.id === Ne.id &&
              K.d === Ne.d &&
              Math.abs(K.x1 - Ne.x1) < 0.5 &&
              Math.abs(K.y1 - Ne.y1) < 0.5 &&
              Math.abs(K.x2 - Ne.x2) < 0.5 &&
              Math.abs(K.y2 - Ne.y2) < 0.5
            );
          })
            ? j
            : routed,
        );
      }, [_]);
    W.useLayoutEffect(() => {
      J();
      const Y = () => {
          b.current === null &&
            (b.current = window.requestAnimationFrame(() => {
              (b.current = null), J();
            }));
        },
        ee = new ResizeObserver(Y);
      return (
        le.current && ee.observe(le.current),
        () => {
          ee.disconnect(),
            b.current !== null &&
              (window.cancelAnimationFrame(b.current), (b.current = null));
        }
      );
    }, [T, _, J, G, ae, $]);
    const oe = (Y, ee) => {
        Y.dataTransfer.setData("text/plain", ee);
      },
      Ue = (Y) => {
        Y.preventDefault();
      },
      xe = (Y, ee) => {
        Y.preventDefault();
        const j = Y.dataTransfer.getData("text/plain");
        H(j, ee);
      },
      // Marking never moves the text: rows keep the chosen line spacing and the
      // page keeps its margins; connection lines fit into the space already there.
      rowSpace = () => ae,
      // A connection is "active" while it, or one of its words, is pointed at or
      // selected. Active lines draw strongly; the rest stay faint.
      linkActive = (c) =>
        c.id === M ||
        [hoverWord, L].some((w) => w && (c.fromWordId === w || c.toWordId === w)),
      anyLinkActive = $.some(linkActive),
      he = new Set($.filter(linkActive).flatMap((c) => [c.fromWordId, c.toWordId]));
    return r.jsxs("div", {
      ref: le,
      className: "latin-page relative p-8 md:p-16 min-h-full",
      onClick: () => F(null),
      style: undefined,
      children: [
        r.jsx("div", {
          className: "font-serif",
          style: { fontSize: `${G}px` },
          children: T.map((Y, ee) =>
            r.jsx(
              "div",
              {
                className: "flex flex-wrap items-center",
                style: {
                  rowGap: `${rowSpace(Y)}px`,
                  marginBottom: `${rowSpace(T[ee + 1])}px`,
                },
                children: Y.map((j) => {
                  if (/\s+/.test(j.text))
                    return r.jsx(
                      "span",
                      {
                        className:
                          "whitespace-pre text-stone-100 dark:text-stone-700 select-none",
                        // Room for a closing and an opening bracket side by side.
                        style: { padding: "0 0.12em" },
                        children: j.text,
                      },
                      j.id,
                    );
                  const E = /^[\[\]<>┃]$/.test(j.text),
                    K = j.highlight ? Cp[j.highlight] : "",
                    be = j.participle ? "qa-participle" : j.underline
                      ? "underline decoration-[3px] decoration-amber-600/40 underline-offset-4"
                      : "",
                    _e =
                      j.id === L
                        ? "ring-[2px] ring-amber-500 ring-offset-[4px] dark:ring-offset-stone-700 rounded-md bg-amber-50/80 dark:bg-amber-900/20"
                        : "",
                    ft = he.has(j.id)
                      ? "ring-2 ring-teal-600 bg-teal-100/60 dark:bg-teal-900/60"
                      : "",
                    // Each bracket has its own width, including repeated nested marks.
                    $e = E
                      ? j.text === "┃"
                        ? "qa-divider"
                        : `qa-bracket ${/[\[<]/.test(j.text) ? "qa-bracket-open" : "qa-bracket-close"}`
                      : "";
                  return r.jsxs(
                    "div",
                    {
                      className: "inline-flex flex-col items-center relative",
                      "data-word-wrap": j.id,
                      children: [
                        !E &&
                          r.jsx(ScanMarksLayer, {
                            React: W,
                            word: j,
                            editing: !!SC?.editing,
                            selectedId: SC?.selectedId,
                            onSelect: SC?.onSelect,
                            onMove: SC?.onMove,
                            onDelete: SC?.onDelete,
                          }),
                        r.jsxs("div", {
                          className:
                            "absolute bottom-[calc(100%+4px)] left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none overflow-visible z-30 w-fit",
                          children: [
                            j.interlinearNote &&
                              r.jsx("span", {
                                className:
                                  "text-[10px] font-sans font-bold uppercase tracking-widest text-amber-900 dark:text-amber-300 leading-[1.2] whitespace-nowrap bg-amber-100/95 dark:bg-amber-900/90 px-2 py-0.5 rounded border border-amber-300 dark:border-amber-700 shadow-sm animate-fadeInUp mb-1 pdf-annotation opacity-100",
                                children: j.interlinearNote,
                              }),
                            j.marker &&
                              r.jsx("span", {
                                className:
                                  "text-[16px] font-serif font-black text-amber-800 dark:text-amber-300 leading-none animate-fadeIn pdf-marker opacity-100",
                                children: j.marker,
                              }),
                          ],
                        }),
                        r.jsx("div", {
                          draggable: !0,
                          onDragStart: (Me) => oe(Me, j.id),
                          onDragOver: Ue,
                          onDrop: (Me) => xe(Me, j.id),
                          onClick: (Me) => {
                            Me.stopPropagation(), f(j.id);
                          },
                          onMouseEnter: () => setHoverWord(j.id),
                          onMouseLeave: () =>
                            setHoverWord((w) => (w === j.id ? null : w)),
                          className: `cursor-pointer transition-all duration-200 px-[2px] flex items-center justify-center h-[1.4em] hover:bg-stone-200/30 dark:hover:bg-stone-600/30 rounded ${_e} ${ft}`,
                          children: r.jsx("span", {
                            ref: (Me) => {
                              Me
                                ? O.current.set(j.id, Me)
                                : O.current.delete(j.id);
                            },
                            "data-word-id": j.id,
                            "data-glyph": E && j.text !== "┃" ? ({ "<": "‹", ">": "›" }[j.text] || j.text) : void 0,
                            className: `relative z-10 ${K} ${be} ${$e} ${CR && CR[j.id] && CR[j.id].color === j.highlight ? `qa-wcase qa-wcase-${CR[j.id].status}` : ""} rounded-sm whitespace-nowrap px-0.5 leading-none h-full flex items-center`,
                            children: j.text,
                          }),
                        }),
                      ],
                    },
                    j.id,
                  );
                }),
              },
              ee,
            ),
          ),
        }),
        r.jsx("svg", {
          className:
            "absolute top-0 left-0 w-full h-full pointer-events-none z-10 overflow-visible",
          children: $.map((Y) => {
            const Ne = linkActive(Y),
              hover = {
                onMouseEnter: () => F(Y.id),
                onMouseLeave: () => F(null),
                onFocus: () => F(Y.id),
                onBlur: () => F(null),
                onClick: (e) => {
                  e.stopPropagation();
                  F(Y.id);
                },
                onKeyDown: (e) => {
                  if (e.key === "Escape") F(null);
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    F(Y.id);
                  }
                },
              };
            return r.jsxs(
              "g",
              {
                role: "button",
                tabIndex: 0,
                "aria-label": "Highlight connected words",
                "aria-pressed": Ne,
                style: { opacity: Ne ? 1 : anyLinkActive ? 0.15 : 0.4 },
                className:
                  "pointer-events-auto cursor-pointer text-teal-700 dark:text-teal-300",
                ...hover,
                children: [
                  r.jsx("path", {
                    d: Y.d,
                    fill: "none",
                    stroke: "transparent",
                    strokeWidth: 16,
                    style: { pointerEvents: "stroke" },
                  }),
                  r.jsx("path", {
                    d: Y.d,
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: Ne ? 3 : 1.75,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    style: { pointerEvents: "none" },
                  }),
                  r.jsx("circle", {
                    cx: Y.x1,
                    cy: Y.y1,
                    r: Ne ? 4 : 3,
                    fill: "currentColor",
                  }),
                  r.jsx("circle", {
                    cx: Y.x2,
                    cy: Y.y2,
                    r: Ne ? 4 : 3,
                    fill: "currentColor",
                  }),
                ],
              },
              Y.id,
            );
          }),
        }),
      ],
    });
  },
  Wp = ({
    isOpen: T,
    isCollapsed: _,
    word: H,
    onCollapse: f,
    onExpand: L,
    onClose: G,
  }) => {
    if (!T) return null;
    const ae = `./dictionary/index.html?q=${encodeURIComponent(H)}`,
      le = { contain: "layout paint style" };
    return _
      ? r.jsx("aside", {
          className:
            "flex h-14 w-full flex-shrink-0 items-center justify-center border-t border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900 md:h-auto md:w-14 md:border-l md:border-t-0",
          style: le,
          children: r.jsx("button", {
            type: "button",
            onClick: L,
            className:
              "rounded-lg p-2 text-teal-700 transition-colors hover:bg-teal-50 dark:text-teal-300 dark:hover:bg-teal-950/50",
            title: "Expand Dictionary",
            "aria-label": "Expand Dictionary",
            children: r.jsx(Dc, {}),
          }),
        })
      : r.jsxs("aside", {
          className:
            "flex h-[55vh] w-full flex-shrink-0 flex-col border-t border-stone-200 bg-stone-50 shadow-xl dark:border-stone-800 dark:bg-stone-950 md:h-auto md:w-[460px] md:border-l md:border-t-0",
          style: le,
          children: [
            r.jsxs("div", {
              className:
                "flex items-start justify-between gap-3 border-b border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900",
              children: [
                r.jsxs("div", {
                  children: [
                    r.jsxs("div", {
                      className:
                        "flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400",
                      children: [r.jsx(Dc, {}), "Dictionary"],
                    }),
                    r.jsx("h2", {
                      className:
                        "mt-2 font-serif text-3xl font-bold text-stone-900 dark:text-stone-100",
                      children: H || "No word",
                    }),
                    r.jsx("p", {
                      className:
                        "mt-1 text-xs font-semibold uppercase tracking-wider text-stone-400",
                      children: "Latin Vocab App",
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className: "flex items-center gap-1",
                  children: [
                    r.jsx("button", {
                      type: "button",
                      onClick: f,
                      className:
                        "rounded-lg p-2 text-stone-500 transition-colors hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-800",
                      title: "Collapse Dictionary",
                      "aria-label": "Collapse Dictionary",
                      children: r.jsx(jc, {}),
                    }),
                    r.jsx("button", {
                      type: "button",
                      onClick: G,
                      className:
                        "rounded-lg p-2 text-stone-500 transition-colors hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-800",
                      title: "Close Dictionary",
                      "aria-label": "Close Dictionary",
                      children: r.jsx(Jf, {}),
                    }),
                  ],
                }),
              ],
            }),
            r.jsx(
              "iframe",
              {
                src: ae,
                title: `Latin dictionary lookup for ${H}`,
                className:
                  "h-full min-h-0 w-full flex-grow border-0 bg-[#efe4d0]",
                style: { contain: "layout paint style" },
              },
              H,
            ),
          ],
        });
  },
  kf = (T) => {
    const _ = W.useRef(null);
    return (
      W.useLayoutEffect(() => {
        const H = _.current;
        H &&
          ((H.style.height = "auto"), (H.style.height = `${H.scrollHeight}px`));
      }, [T.value]),
      r.jsx("textarea", {
        ref: _,
        rows: 1,
        className:
          "w-full h-full p-3 text-xl font-serif italic bg-stone-50 dark:bg-stone-800/80 border border-stone-300 dark:border-stone-600 focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none overflow-hidden rounded-md",
        placeholder: "...",
        ...T,
      })
    );
  },
  Fp = (T) =>
    T.replace(/^[^A-Za-zÀ-ÖØ-öø-ÿĀ-ſ]+|[^A-Za-zÀ-ÖØ-öø-ÿĀ-ſ]+$/g, "").replace(
      /\d/g,
      "",
    ),
  Ip = ({ onResetRequest: T }) => {
    const [_, H] = W.useState("selection"),
      [f, L] = W.useState(() => {
        const z = localStorage.getItem("theme");
        return (
          z === "dark" ||
          (!z && window.matchMedia("(prefers-color-scheme: dark)").matches)
        );
      }),
      [G, ae] = W.useState([]),
      [le, O] = W.useState([]),
      [b, $] = W.useState(null),
      [R, M] = W.useState(""),
      [F, J] = W.useState(""),
      [oe, Ue] = W.useState(!1),
      [xe, Le] = W.useState(!1),
      [he, Y] = W.useState(!1),
      [ee, j] = W.useState(!1),
      [E, K] = W.useState(""),
      [be, Ne] = W.useState(() => {
        const z = [];
        for (let X = 1; X <= 5; X++)
          localStorage.getItem(`qualis-artifex-save-${X}`) && z.push(X);
        return z;
      }),
      [_e, Be] = W.useState(null),
      [ft, $e] = W.useState(!1),
      [Me, y] = W.useState(null),
      [N, V] = W.useState(() => (window.innerWidth < 640 ? 28 : 48)),
      [fe, ye] = W.useState(32),
      [m, S] = W.useState(!1),
      [D, C] = W.useState(null),
      [I, ue] = W.useState(null);
    W.useEffect(() => {
      if (_e) {
        const z = setTimeout(() => Be(null), 3e3);
        return () => clearTimeout(z);
      }
    }, [_e]);
    const [legend, setLegend] = W.useState({}),
      [gloss, setGloss] = W.useState(null),
      [toolsHidden, setToolsHidden] = W.useState(() => readToolsHidden()),
      [scanMode, setScanMode] = W.useState(!1),
      [selectedMark, setSelectedMark] = W.useState(null),
      [connectFrom, setConnectFrom] = W.useState(null),
      [caseCheck, setCaseCheck] = W.useState(null),
      [studyDialog, setStudyDialog] = W.useState(null),
      [reading, setReading] = W.useState({}),
      [savingReading, setSavingReading] = W.useState(false),
      [saveStatus, setSaveStatus] = W.useState(null),
      [autosaveData, setAutosaveData] = W.useState(() => readAutosave());
    const [de, we] = W.useState(!1),
      [je, la] = W.useState(""),
      Ut = W.useMemo(() => G.flat().find((z) => z.id === b) ?? null, [G, b]),
      _a = Ut ? Fp(Ut.text) : "";
    const history = useEditorHistory(
      W,
      {
        words: G,
        lines: le,
        translation: R,
        notes: F,
        fontSize: N,
        lineSpacing: fe,
      },
      (value) => {
        ae(value.words);
        O(value.lines);
        M(value.translation);
        J(value.notes);
        V(value.fontSize);
        ye(value.lineSpacing);
        $(null);
      },
      _ === "annotating",
      de || m || ft,
    );
    // The recovery draft, numbered slots and the library have distinct destinations.
    const session = W.useMemo(() => ({
      linesOfWords: G, lines: le, translation: R, notes: F, fontSize: N,
      lineSpacing: fe, legend, ...reading,
      title: reading.customTitle || reading.readingId?.split("||")[1] ||
        G.flat().filter(w=>w.text.trim() && !w.annotationBracket).slice(0,6).map(w=>w.text).join(" "),
    }), [G, le, R, F, N, fe, legend, reading]);
    W.useEffect(() => {
      if (_ !== "annotating" || !G.length) return;
      const timer = setTimeout(() => {
        setSaveStatus({ ok: writeAutosave(session), time: Date.now() });
      }, 600);
      return () => clearTimeout(timer);
    }, [_, session]);
    const saveReading = async () => {
      if (savingReading) return;
      let target=session;
      if (!session.readingId) {
        const title = await askPassageTitle(session.title);
        if (!title) return;
        target={...session,title,customTitle:title,readingId:"custom:"+crypto.randomUUID(),sourceText:originalText(session)};
      }
      setSavingReading(true);
      try {
        const revision = await saveNotes(target);
        if (revision) {
          const {readingId,customTitle,sourceText}=target;
          setReading(current => current === reading ? {readingId,customTitle,sourceText,revision} : current);
          rememberReading(readingId);
          drivePilot?.syncAfterSave();
          flashMessage("Saved locally · " + target.title);
        }
      } catch {
        alert("Could not save this reading in this browser. Try Save to slot or download a snapshot.");
      } finally {
        setSavingReading(false);
      }
    };
    // Only warn on leaving if the latest autosave failed.
    W.useEffect(() => {
      if (!saveStatus || saveStatus.ok) return;
      const warn = (e) => {
        e.preventDefault();
        e.returnValue = "";
      };
      window.addEventListener("beforeunload", warn);
      return () => window.removeEventListener("beforeunload", warn);
    }, [saveStatus]);
    W.useEffect(() => {
      setGloss(null);
    }, [b]);
    W.useEffect(() => {
      const toggle = (e) => {
        if (e.key.toLowerCase() !== "t" || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey || _ !== "annotating") return;
        if (e.target.closest?.("input,textarea,select,[contenteditable=true]")) return;
        setToolsHidden((v) => !v);
      };
      const scanKey = (e) => {
        if (e.key.toLowerCase() !== "s" || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey || _ !== "annotating") return;
        if (e.target.closest?.("input,textarea,select,[contenteditable=true]") || document.querySelector("dialog[open]")) return;
        setScanMode((v) => !v);
      };
      window.addEventListener("keydown", scanKey);
      window.addEventListener("keydown", toggle);
      return () => {
        window.removeEventListener("keydown", toggle);
        window.removeEventListener("keydown", scanKey);
      };
    }, [_]);
    W.useEffect(() => {
      if (!scanMode) {
        setSelectedMark(null);
        return;
      }
      const onKey = (e) => {
        if (!selectedMark || e.target.closest?.("input,textarea,select,[contenteditable=true]")) return;
        if (e.key === "Delete" || e.key === "Backspace") {
          e.preventDefault();
          e.stopImmediatePropagation();
          deleteMark(selectedMark);
        } else if (e.key === "Escape") setSelectedMark(null);
      };
      const onDown = (e) => {
        if (!e.target.closest?.(".qa-smark, .qa-smark-del, .qa-scan-bar")) setSelectedMark(null);
      };
      window.addEventListener("keydown", onKey, true);
      document.addEventListener("pointerdown", onDown, true);
      return () => {
        window.removeEventListener("keydown", onKey, true);
        document.removeEventListener("pointerdown", onDown, true);
      };
    }, [scanMode, selectedMark]);
    W.useEffect(() => {
      writeToolsHidden(toolsHidden);
      document.body.classList.toggle("qa-tools-hidden", toolsHidden && _ === "annotating");
    }, [toolsHidden, _]);
    W.useEffect(() => {
      f
        ? (document.documentElement.classList.add("dark"),
          localStorage.setItem("theme", "dark"))
        : (document.documentElement.classList.remove("dark"),
          localStorage.setItem("theme", "light"));
    }, [f]),
      W.useEffect(() => {
        const z = (X) => {
          if (
            X.defaultPrevented ||
            X.ctrlKey ||
            X.metaKey ||
            X.altKey ||
            X.isComposing ||
            history.reading ||
            de || document.querySelector(".rl-title-dialog[open]") ||
            m ||
            ft ||
            X.target.closest?.(
              "input,textarea,select,[contenteditable=true]",
            ) ||
            (!b && !ARROWS[X.key]) ||
            _ !== "annotating"
          )
            return;
          if (ARROWS[X.key] && !X.shiftKey) {
            X.preventDefault();
            moveSelection(ARROWS[X.key]);
            return;
          }
          if (X.shiftKey && X.key.toLowerCase() === "u") {
            X.preventDefault();
            if (!X.repeat) toggleParticiple();
            return;
          }
          if (X.shiftKey && /^[abc]$/i.test(X.key)) {
            X.preventDefault();
            Rt({ a: "Ⓐ", b: "Ⓑ", c: "Ⓒ" }[X.key.toLowerCase()]);
            return;
          }
          if (X.key === "\\" || X.key === "|") {
            X.preventDefault();
            Ra("divider", "end");
            return;
          }
          const w = X.key.toLowerCase(),
            Ke = {
              r: "red",
              g: "green",
              o: "orange",
              b: "blue",
              p: "purple",
              y: "yellow",
            };
          Ke[w]
            ? Zi(Ke[w])
            : w === "1"
              ? Rt("①")
              : w === "2"
                ? Rt("②")
                : w === "3"
                  ? Rt("③")
                  : w === "4"
                    ? Rt("④")
                    : w === "5"
                      ? Rt("⑤")
                      : w === "u"
                        ? ti()
                        : w === "," || w === "<"
                          ? Ra("caret", "start")
                          : w === "." || w === ">"
                            ? Ra("caret", "end")
                            : w === "[" || w === "{"
                              ? Ra("square", "start")
                              : w === "]" || w === "}"
                                ? Ra("square", "end")
                                : w === "x" || X.key === "Backspace"
                                  ? (X.preventDefault(), Vi())
                                  : w === "l" || w === "v"
                                  ? it()

                                  : w === "n"
                                  ? (X.preventDefault(), ln())
                                  : (X.code === "Space" || w === " ") &&
                                    (X.preventDefault(), na());
        };
        return (
          window.addEventListener("keydown", z),
          () => window.removeEventListener("keydown", z)
        );
      }, [b, G, _, history.reading, de, m, ft]);
    const Yu = () => L(!f),
      Yt = (z) => {
        history.reset();
        const X = z
          .split(
            `
`,
          )
          .map((Z) =>
            Z.split(/(\s+)/)
              .filter((w) => w.length > 0)
              .map((w) => ({ id: crypto.randomUUID(), text: w })),
          );
        ae(X), O([]), $(null), M(""), J(""), K(""), Y(!1), j(!1);
        setLegend({}), setGloss(null), setScanMode(!1), setCaseCheck(null), setConnectFrom(null);
      },
      Qi = (z, readingId, saved, customTitle) => {
        if (!z.trim()) return;
        if (saved) return restoreSession(saved, readingId);
        rememberReading(readingId);
        setReading({readingId,sourceText:readingId && !readingId.startsWith("custom:") ? undefined : z,customTitle:readingId?.startsWith("custom:") ? customTitle : undefined});
        Yt(z);
        H("annotating");
      },
      Xi = (z) => {
        if (connectFrom) {
          z !== connectFrom && wu(connectFrom, z);
          setConnectFrom(null);
          $(z);
          return;
        }
        $((X) => (X === z ? null : z));
      },
      startConnect = () => {
        b && (setConnectFrom(b), setGloss(null));
      },
      placeMark = (t, x, y) => {
        const target = wordAtPoint(x, y);
        if (!target) {
          flashMessage("Drop the symbol just above a word.");
          return;
        }
        const id = crypto.randomUUID();
        ae((rows) => addScanMark(rows, target.id, t, target.x, id));
        setSelectedMark(id);
      },
      tapPlaceMark = (t) => {
        if (!b) {
          flashMessage("Drag the symbol above a word — or select a word first, then tap the symbol.");
          return;
        }
        const id = crypto.randomUUID();
        ae((rows) => addScanMark(rows, b, t, 0.5, id));
        setSelectedMark(id);
      },
      moveMark = (id, x, y) => {
        const target = wordAtPoint(x, y);
        target && ae((rows) => moveScanMark(rows, id, target.id, target.x));
      },
      deleteMark = (id) => {
        id && (ae((rows) => removeScanMark(rows, id)), setSelectedMark((s) => (s === id ? null : s)));
      },
      clearMarks = () => {
        ae((rows) => clearScanMarks(rows)), setSelectedMark(null);
      },
      runCaseCheck = async () => {
        setCaseCheck({ loading: !0, results: {} });
        const results = await checkCases(G, legend);
        setCaseCheck({ loading: !1, results });
      },
      selectWord = (id) => {
        $(id);
        document.querySelector(`[data-word-id="${id}"]`)?.scrollIntoView({ block: "center", behavior: "smooth" });
      },
      Ua = (z) => {
        b && ae((X) => X.map((Z) => Z.map((w) => (w.id === b ? z(w) : w))));
      },
      Zi = (z) => {
        Ua((X) => ({ ...X, highlight: X.highlight === z ? void 0 : z })), na();
      },
      ti = () => {
        Ua((z) => ({ ...z, underline: !z.underline, participle: void 0 })), na();
      },
      toggleParticiple = () => {
        // Leave the selection in place for the case highlight, which advances it.
        Ua((word) => ({ ...word, participle: word.participle ? void 0 : true, underline: void 0 }));
      },
      Rt = (z) => {
        Ua((X) => ({ ...X, marker: X.marker === z ? void 0 : z })), na();
      },
      // Arrow keys: left/right step through the words in order; up/down jump to
      // the word on the next row that sits closest to the current one.
      moveSelection = (dir) => {
        const words = G.flat().filter((w) => w.text.trim().length > 0),
          el = (id) => document.querySelector(`[data-word-id="${id}"]`),
          pick = (id) => {
            $(id);
            requestAnimationFrame(() => el(id)?.scrollIntoView({ block: "nearest" }));
          };
        if (!words.length) return;
        const at = words.findIndex((w) => w.id === b);
        if (at === -1) return pick(words[0].id);
        if (dir === "left" || dir === "right") {
          const next = words[at + (dir === "right" ? 1 : -1)];
          return next && pick(next.id);
        }
        const cur = el(b)?.getBoundingClientRect();
        if (!cur) return;
        const cx = cur.left + cur.width / 2,
          rows = words
            .map((w) => ({ w, r: el(w.id)?.getBoundingClientRect() }))
            .filter(({ r }) =>
              r && (dir === "down" ? r.top > cur.bottom - 2 : r.bottom < cur.top + 2),
            );
        if (!rows.length) return;
        const rowTop = dir === "down"
          ? Math.min(...rows.map(({ r }) => r.top))
          : Math.max(...rows.map(({ r }) => r.top));
        const best = rows
          .filter(({ r }) => Math.abs(r.top - rowTop) < 6)
          .sort((p, q) =>
            Math.abs(p.r.left + p.r.width / 2 - cx) - Math.abs(q.r.left + q.r.width / 2 - cx),
          )[0];
        best && pick(best.w.id);
      },
      na = () => {
        if (!b) return;
        const z = G.flat(),
          X = z.findIndex((Z) => Z.id === b);
        if (X !== -1) {
          const Z = z.findIndex((w, Ke) => Ke > X && w.text.trim().length > 0);
          Z !== -1 && $(z[Z].id);
        }
      },
      Ra = (z, X) => {
        if (!b) return;
        const Z =
          z === "divider"
            ? "┃"
            : z === "square"
            ? X === "start"
              ? "["
              : "]"
            : X === "start"
              ? "<"
              : ">";
        ae((w) =>
          w.map((Ke) => {
            const sa = Ke.findIndex((ii) => ii.id === b);
            if (sa === -1) return Ke;
            const xt = {
                id: crypto.randomUUID(),
                text: Z,
                annotationBracket: true,
              },
              ca = [...Ke];
            return (
              X === "start" ? ca.splice(sa, 0, xt) : ca.splice(sa + 1, 0, xt),
              ca
            );
          }),
        );
      },
      ln = () => {
        b && (la((Ut == null ? void 0 : Ut.interlinearNote) || ""), we(!0));
      },
      it = () => {
        _a && b && setGloss({ word: _a, id: b });
      },
      openFullDictionary = () => {
        gloss && (Y(!0), j(!1), K(gloss.word), setGloss(null));
      },
      nn = () => {
        Ua((z) => ({ ...z, interlinearNote: je.trim() || void 0 })), we(!1);
      },
      Vi = () => {
        if (!b) return;
        const z = G.flat().find((Z) => Z.id === b);
        z && /^[\[\]<>┃]$/.test(z.text)
          ? (ae((Z) => Z.map((w) => w.filter((Ke) => Ke.id !== b))), $(null))
          : Ua((Z) => ({
              ...Z,
              highlight: void 0,
              underline: void 0,
              participle: void 0,
              interlinearNote: void 0,
              marker: void 0,
            })),
          O((Z) => Z.filter((w) => w.fromWordId !== b && w.toWordId !== b));
      },
      wu = (z, X) => {
        if (z === X) return;
        const Z = { id: crypto.randomUUID(), fromWordId: z, toWordId: X };
        O((w) => [...w, Z]);
      },
      ai = () => {
        exportAnnotatedPdf({
          translation: R,
          notes: F,
          renderReading: (element) => {
            const root = xp.createRoot(element);
            root.render(
              r.jsxs(r.Fragment, {
                children: [
                  r.jsx(PrintColorKey, { React: W, legend, words: G }),
                  r.jsx(Jp, {
                    linesOfWords: G,
                    lines: le,
                    onConnectWords: () => {},
                    onWordClick: () => {},
                    selectedWordId: null,
                    fontSize: N,
                    lineSpacing: fe,
                  }),
                ],
              }),
            );
            return () => root.unmount();
          },
        });
      },
      sn = (z) => {
        const X = `qualis-artifex-save-${z}`,
          Z = localStorage.getItem(X);
        if (Z) {
          let w = "unknown time";
          try {
            const Ke = JSON.parse(Z);
            Ke.timestamp && (w = new Date(Ke.timestamp).toLocaleString());
          } catch (Ke) {
            console.error("Error parsing existing save for timestamp", Ke);
          }
          C(z), ue(w), S(!0);
          return;
        }
        ki(z);
      },
      ki = (z) => {
        const X = `qualis-artifex-save-${z}`;
        try {
          // Slot copies don't own the library revision. Replacing a library save
          // from one of these copies always requires confirmation.
          const w = JSON.stringify({...session, revision: undefined, timestamp: Date.now()});
          localStorage.setItem(X, w);
          const sa = [];
          for (let xt = 1; xt <= 5; xt++)
            localStorage.getItem(`qualis-artifex-save-${xt}`) && sa.push(xt);
          Ne(sa), Be(`Saved to Slot ${z}: ${session.title}`), S(!1), C(null), ue(null);
        } catch (Z) {
          console.error("Failed to save session:", Z),
            Z instanceof Error && Z.name === "QuotaExceededError"
              ? alert(
                  "CRITICAL ERROR: Storage limit reached. Your text might be too large for browser storage. Try using a shorter text.",
                )
              : alert(
                  "CRITICAL ERROR: Failed to save session. Check if your browser supports localStorage.",
                );
        }
      },
      Qu = (z) => {
        const X = `qualis-artifex-save-${z}`,
          Z = localStorage.getItem(X);
        if (!Z) {
          alert(`No data found in slot ${z}.`);
          return;
        }
        try {
          const w = JSON.parse(Z);
          restoreSession({...w, revision: undefined}, w.readingId?.startsWith("custom:") ? w.readingId : matchReading(w, zc));
          Be(`Opened Slot ${z}${w.title ? `: ${w.title}` : ""}`);
        } catch (w) {
          console.error("Failed to load session:", w),
            alert("Error loading saved session. The data might be corrupted.");
        }
      },
      Xu = (z) => {
        y(z), $e(!0);
      },
      restoreSession = (w, readingId) => {
        history.reset();
        rememberReading(readingId);
        setReading({readingId, revision:w.revision, sourceText:w.sourceText, customTitle:w.customTitle});
        ae(w.linesOfWords);
        O(w.lines || []);
        M(w.translation || "");
        J(w.notes || "");
        if (w.fontSize) V(window.innerWidth < 640 ? Math.min(w.fontSize, 30) : w.fontSize);
        if (w.lineSpacing != null) ye(w.lineSpacing);
        setLegend(w.legend || {});
        $(null); K(""); Y(false); j(false);
        setCaseCheck(null); setSelectedMark(null); setConnectFrom(null); setGloss(null);
        H("annotating");
        setAutosaveData(null);
      },
      restoreAutosave = () => {
        if (!autosaveData) return;
        restoreSession(autosaveData, autosaveData.readingId ?? matchReading(autosaveData, zc));
        Be("Welcome back — your work is restored");
      },
      discardAutosave = () => {
        clearAutosave(), setAutosaveData(null);
      },
      Ha = () => {
        if (Me === null) return;
        const z = `qualis-artifex-save-${Me}`;
        localStorage.removeItem(z);
        const X = [];
        for (let Z = 1; Z <= 5; Z++)
          localStorage.getItem(`qualis-artifex-save-${Z}`) && X.push(Z);
        Ne(X), Be(`Session in Slot ${Me} Deleted`), $e(!1), y(null);
      };
    return r.jsxs("div", {
      className:
        "flex flex-col h-screen text-stone-900 dark:text-stone-100 bg-stone-100 dark:bg-stone-950 transition-colors duration-500",
      children: [
        _ === "annotating"
          ? r.jsx(CompactHeader, { React: W, history, dark: f, onTheme: Yu, toolsHidden, onToggleTools: () => setToolsHidden((v) => !v) })
          : r.jsxs("header", {
              className:
                "flex items-center justify-between px-6 py-4 border-b border-stone-200 dark:border-stone-800 shadow-sm bg-white dark:bg-stone-900/80 backdrop-blur-md z-30 transition-colors duration-500",
              children: [
                r.jsxs("div", {
                  className: "flex items-center gap-4",
                  children: [
                    r.jsx("a", {
                      href: HOME_URL,
                      className: "qa-library-link",
                      title: "Back to the Qualis Artifex library",
                      children: "\u2190 Library",
                    }),
                    r.jsx("div", {
                      className:
                        "bg-amber-100 dark:bg-amber-900/40 p-2.5 rounded-xl shadow-inner transition-colors duration-500",
                      children: r.jsx(Tp, {}),
                    }),
                    r.jsxs("div", {
                      children: [
                        r.jsx("h1", {
                          className:
                            "text-2xl font-serif font-bold tracking-tight text-amber-900 dark:text-amber-400",
                          children: r.jsx("a", {
                            href: HOME_URL,
                            className: "qa-home-link",
                            title: "Back to the Qualis Artifex homepage",
                            children: "Qualis Artifex",
                          }),
                        }),
                        r.jsx("p", {
                          className:
                            "text-[10px] uppercase tracking-[0.3em] text-stone-500 dark:text-stone-400 font-bold opacity-80",
                          children: "A Latin Note-Taking App",
                        }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className: "flex items-center gap-4",
                  children: [
                    _ === "annotating" &&
                      r.jsxs("div", {
                        className:
                          "hidden md:flex items-center gap-2 px-3 py-1 bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800/30 rounded-full",
                        children: [
                          r.jsx("span", {
                            className:
                              "w-2 h-2 rounded-full bg-green-500 animate-pulse",
                          }),
                          r.jsx("p", {
                            className:
                              "text-xs font-semibold text-green-600 dark:text-green-400 uppercase tracking-tighter",
                            children: "Activus",
                          }),
                        ],
                      }),
                    r.jsx("button", {
                      onClick: Yu,
                      className:
                        "p-2 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 transition-all text-stone-600 dark:text-amber-400 shadow-sm border border-stone-200 dark:border-stone-700",
                      title: f ? "Switch to Light Mode" : "Switch to Dark Mode",
                      children: f ? r.jsx(zp, {}) : r.jsx(Np, {}),
                    }),
                  ],
                }),
              ],
            }),
        drivePilot && r.jsx(drivePilot.DriveBar, {React: W}),
        r.jsx(SnapshotPanel, {
          React: W,
          onSaveSlot: sn,
          backupButton: _ === "annotating" && r.jsx(BackupControls, { React: W, current: session }),
          savedSlots: be,
          session: {
            ...reading,
            legend,
            words: G,
            lines: le,
            translation: R,
            notes: F,
            fontSize: N,
            lineSpacing: fe,
          },
          onLoad: (value) => {
            setReading({readingId: value.readingId ?? matchReading({linesOfWords:value.words}, zc), revision:value.revision, customTitle:value.customTitle, sourceText:value.sourceText});
            history.reset();
            ae(value.words);
            O(value.lines);
            M(value.translation);
            J(value.notes);
            V(value.fontSize);
            ye(value.lineSpacing);
            setLegend(value.legend || {});
            $(null);
            K("");
            Y(false);
            j(false);
            H("annotating");
          },
        }),
        _e &&
          r.jsxs("div", {
            className:
              "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[10000] bg-green-600 text-white px-8 py-4 rounded-2xl shadow-2xl font-bold flex flex-col items-center gap-3 animate-bounce shadow-green-500/50 border-4 border-white/30 backdrop-blur-md",
            children: [
              r.jsx("div", {
                className: "bg-white/20 p-2 rounded-full",
                children: r.jsx(wf, {}),
              }),
              r.jsx("span", {
                className: "text-xl tracking-tight",
                children: _e,
              }),
            ],
          }),
        m &&
          r.jsx("div", {
            className:
              "fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-md animate-fadeIn",
            children: r.jsxs("div", {
              className:
                "w-full max-w-sm bg-white dark:bg-stone-800 rounded-2xl shadow-2xl border-2 border-amber-500/30 overflow-hidden transform animate-fadeInUp",
              children: [
                r.jsx("div", {
                  className:
                    "p-6 bg-amber-50 dark:bg-amber-900/20 border-b border-amber-100 dark:border-amber-900/30",
                  children: r.jsxs("h3", {
                    className:
                      "font-serif font-bold text-xl text-amber-950 dark:text-amber-400",
                    children: ["Overwrite Slot ", D, "?"],
                  }),
                }),
                r.jsxs("div", {
                  className: "p-6 space-y-4",
                  children: [
                    r.jsxs("p", {
                      className: "text-sm text-stone-600 dark:text-stone-300",
                      children: [
                        "This slot already contains a save from ",
                        r.jsx("span", {
                          className:
                            "font-bold text-amber-700 dark:text-amber-400",
                          children: I,
                        }),
                        ".",
                      ],
                    }),
                    r.jsx("p", {
                      className:
                        "text-sm font-semibold text-stone-900 dark:text-stone-100",
                      children:
                        "Do you want to replace it with your current progress?",
                    }),
                    r.jsxs("div", {
                      className: "flex gap-3 pt-4",
                      children: [
                        r.jsx("button", {
                          onClick: () => D && ki(D),
                          className:
                            "flex-grow py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold transition-all shadow-md active:scale-95",
                          children: "Yes, Overwrite",
                        }),
                        r.jsx("button", {
                          onClick: () => {
                            S(!1), C(null);
                          },
                          className:
                            "px-6 py-3 bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-200 rounded-xl font-bold hover:bg-stone-200 dark:hover:bg-stone-600 transition-all shadow-sm",
                          children: "Cancel",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
        ft &&
          r.jsx("div", {
            className:
              "fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-md animate-fadeIn",
            children: r.jsxs("div", {
              className:
                "w-full max-w-sm bg-white dark:bg-stone-800 rounded-2xl shadow-2xl border-2 border-red-500/30 overflow-hidden transform animate-fadeInUp",
              children: [
                r.jsx("div", {
                  className:
                    "p-6 bg-red-50 dark:bg-red-900/20 border-b border-red-100 dark:border-red-900/30",
                  children: r.jsxs("h3", {
                    className:
                      "font-serif font-bold text-xl text-red-950 dark:text-red-400",
                    children: ["Delete Slot ", Me, "?"],
                  }),
                }),
                r.jsxs("div", {
                  className: "p-6 space-y-4",
                  children: [
                    r.jsxs("p", {
                      className: "text-sm text-stone-600 dark:text-stone-300",
                      children: [
                        "Are you sure you want to ",
                        r.jsx("span", {
                          className:
                            "font-bold text-red-700 dark:text-red-400 uppercase",
                          children: "permanently delete",
                        }),
                        " the save in Slot ",
                        Me,
                        "?",
                      ],
                    }),
                    r.jsx("p", {
                      className:
                        "text-sm font-semibold text-stone-900 dark:text-stone-100",
                      children: "This action cannot be undone.",
                    }),
                    r.jsxs("div", {
                      className: "flex gap-3 pt-4",
                      children: [
                        r.jsx("button", {
                          onClick: Ha,
                          className:
                            "flex-grow py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold transition-all shadow-md active:scale-95",
                          children: "Delete Permanently",
                        }),
                        r.jsx("button", {
                          onClick: () => {
                            $e(!1), y(null);
                          },
                          className:
                            "px-6 py-3 bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-200 rounded-xl font-bold hover:bg-stone-200 dark:hover:bg-stone-600 transition-all shadow-sm",
                          children: "Cancel",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
        r.jsxs("main", {
          className:
            "flex-grow flex flex-col md:flex-row overflow-hidden relative",
          children: [
            _ === "selection"
              ? r.jsx("div", {
                  className:
                    "flex-grow flex flex-col p-8 overflow-hidden bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-stone-50 via-stone-100 to-stone-200 dark:from-stone-900 dark:via-stone-950 dark:to-black",
                  children: r.jsx("div", {
                    className:
                      "max-w-4xl w-full mx-auto flex-grow rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-2xl overflow-hidden animate-fadeInUp",
                    children: r.jsx(Op, {
                      onStartAnnotating: Qi,
                      onBackupRestored: () => {
                        Ne([1,2,3,4,5].filter(n => localStorage.getItem("qualis-artifex-save-"+n)));
                        setAutosaveData(readAutosave());
                      },
                      onLoad: Qu,
                      onDelete: Xu,
                      savedSlots: be,
                      autosave: autosaveData,
                      onRestore: restoreAutosave,
                      onDiscard: discardAutosave,
                    }),
                  }),
                })
              : r.jsxs("div", {
                  className:
                    "flex-grow flex flex-col p-3 md:p-4 overflow-visible animate-fadeIn z-40",
                  children: [
                    r.jsxs("div", {
                      className: "animate-fadeInUp relative z-50",
                      style: { animationDelay: "50ms" },
                      children: [
                        !history.reading &&
                          r.jsx(Kp, {
                            onHighlight: Zi,
                            onUnderline: ti, onParticiple: toggleParticiple,
                            participleActive: !!Ut?.participle,
                            onMarker: Rt,
                            onBracket: Ra,
                            onClear: Vi,
                            onExport: ai,
                            onReset: T,
                            onAddNote: ln,
                            onLookupWord: it,
                            onSave: sn,
                            onSaveReading: saveReading,
                            savingReading,
                            onLoad: Qu,
                            onDelete: Xu,
                            isWordSelected: !!b && !history.reading,
                            canLookupWord: !!_a && !history.reading,
                            savedSlots: be,
                            fontSize: N,
                            onFontSizeChange: V,
                            lineSpacing: fe,
                            onLineSpacingChange: ye,
                            saveStatus: r.jsx(SaveStatus, { React: W, status: saveStatus }),
                            legend,
                            onConnectStart: startConnect,
                            studyButtons: r.jsxs(r.Fragment, {
                              children: [
                                r.jsxs("button", {
                                  type: "button",
                                  className: `qa-study-btn ${scanMode ? "is-on" : ""}`,
                                  "aria-pressed": scanMode,
                                  onClick: () => setScanMode((v) => !v),
                                  title: "Scansion: drag long, short, foot, elision and link marks above words [S]",
                                  children: [r.jsx("span", { className: "qa-study-glyph", children: "¯˘" }), r.jsx("span", { className: "qa-tool-label", children: "Scansion" })],
                                }),
                                r.jsxs("button", {
                                  type: "button",
                                  className: `qa-study-btn ${caseCheck ? "is-on" : ""}`,
                                  onClick: runCaseCheck,
                                  title: "Check my cases: does each highlighted form fit its case color?",
                                  children: [r.jsx("span", { className: "qa-study-glyph", children: "✓" }), r.jsx("span", { className: "qa-tool-label", children: "Check cases" })],
                                }),
                                r.jsxs("button", {
                                  type: "button",
                                  className: "qa-study-btn",
                                  onClick: () => setStudyDialog("words"),
                                  title: "Word list: a dictionary entry for every word in the passage",
                                  children: [r.jsx("span", { className: "qa-study-glyph", children: "☰" }), r.jsx("span", { className: "qa-tool-label", children: "Word list" })],
                                }),
                                r.jsxs("button", {
                                  type: "button",
                                  className: "qa-study-btn",
                                  onClick: () => setStudyDialog("worksheet"),
                                  title: "Printable worksheet",
                                  children: [r.jsx("span", { className: "qa-study-glyph", children: "⎙" }), r.jsx("span", { className: "qa-tool-label", children: "Worksheet" })],
                                }),
                              ],
                            }),
                          }),
                      ],
                    }),
                    r.jsxs("div", {
                      className:
                        "flex-grow flex flex-col mt-3 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xl overflow-hidden animate-fadeInUp relative",
                      style: { animationDelay: "150ms" },
                      children: [
                        scanMode &&
                          !history.reading &&
                          r.jsx(ScansionBar, {
                            React: W,
                            count: countScanMarks(G),
                            selected: !!selectedMark,
                            onPlace: placeMark,
                            onTapPlace: tapPlaceMark,
                            onDelete: () => deleteMark(selectedMark),
                            onClear: clearMarks,
                            onDone: () => setScanMode(!1),
                          }),
                        caseCheck &&
                          !history.reading &&
                          r.jsx(CaseCheckBar, {
                            React: W,
                            loading: caseCheck.loading,
                            results: caseCheck.results,
                            onSelect: selectWord,
                            onClose: () => setCaseCheck(null),
                          }),
                        !history.reading &&
                          r.jsx(ColorKey, {
                            React: W,
                            legend,
                            onChange: setLegend,
                            words: G,
                          }),
                        r.jsx("div", {
                          id: "editor-container",
                          className:
                            "flex-grow overflow-auto relative bg-white dark:bg-stone-700 transition-colors duration-500",
                          children: history.reading
                            ? r.jsx(ReadingText, {
                                React: W,
                                words: G,
                                fontSize: N,
                                lineSpacing: fe,
                              })
                            : r.jsx(Jp, {
                                linesOfWords: G,
                                lines: le,
                                onConnectWords: wu,
                                onWordClick: Xi,
                                selectedWordId: b,
                                fontSize: N,
                                lineSpacing: fe,
                                scan: {
                                  editing: scanMode,
                                  selectedId: selectedMark,
                                  onSelect: setSelectedMark,
                                  onMove: moveMark,
                                  onDelete: deleteMark,
                                },
                                caseResults: caseCheck?.results,
                              }),
                        }),
                        !history.reading &&
                          r.jsx(NotesDrawer, {
                            React: W,
                            translation: R,
                            notes: F,
                            onTranslation: M,
                            onNotes: J,
                          }),
                      ],
                    }),
                  ],
                }),
            connectFrom &&
              r.jsx(ConnectBanner, { React: W, onCancel: () => setConnectFrom(null) }),
            studyDialog === "words" &&
              r.jsx(WordListDialog, { React: W, words: G, title: passageTitle(G), onClose: () => setStudyDialog(null) }),
            studyDialog === "worksheet" &&
              r.jsx(WorksheetDialog, { React: W, words: G, title: passageTitle(G), onClose: () => setStudyDialog(null) }),
            toolsHidden &&
              b &&
              _ === "annotating" &&
              !history.reading &&
              !de &&
              r.jsx(FloatingPalette, {
                React: W,
                wordId: b,
                current: Ut,
                legend,
                onHighlight: Zi,
                onUnderline: ti, onParticiple: toggleParticiple,
                onLookup: it,
                onNote: ln,
                onClear: Vi,
                onConnect: startConnect,
                canLookup: !!_a,
              }),
            gloss &&
              !history.reading &&
              r.jsx(QuickGloss, {
                React: W,
                word: gloss.word,
                wordId: gloss.id,
                onOpenFull: openFullDictionary,
                onClose: () => setGloss(null),
              }),
            _ === "annotating" &&
              !history.reading &&
              r.jsx(Wp, {
                isOpen: he,
                isCollapsed: ee,
                word: E,
                onCollapse: () => j(!0),
                onExpand: () => j(!1),
                onClose: () => Y(!1),
              }),
            de &&
              r.jsx("div", {
                className:
                  "fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm animate-fadeIn",
                children: r.jsxs("div", {
                  className:
                    "w-full max-w-md bg-white dark:bg-stone-800 rounded-2xl shadow-2xl border border-amber-200 dark:border-amber-900/50 overflow-hidden transform animate-fadeInUp transition-colors duration-500",
                  children: [
                    r.jsxs("div", {
                      className:
                        "p-6 bg-amber-50 dark:bg-amber-900/40 border-b border-amber-100 dark:border-amber-900/30 flex items-center justify-between transition-colors duration-500",
                      children: [
                        r.jsx("h3", {
                          className:
                            "font-serif font-bold text-xl text-amber-900 dark:text-amber-400",
                          children: "Add Interlinear Note",
                        }),
                        r.jsx("button", {
                          onClick: () => we(!1),
                          className:
                            "text-stone-400 hover:text-stone-600 transition-colors",
                          children: r.jsx(Jf, {}),
                        }),
                      ],
                    }),
                    r.jsxs("div", {
                      className: "p-6 space-y-4",
                      children: [
                        r.jsx("p", {
                          className:
                            "text-xs text-stone-500 dark:text-stone-400 italic",
                          children:
                            "This note will appear directly above the selected word in the editor.",
                        }),
                        r.jsx("textarea", {
                          autoFocus: !0,
                          value: je,
                          onChange: (z) => la(z.target.value),
                          placeholder: "Enter your note here...",
                          className:
                            "w-full h-24 p-4 font-serif bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all resize-none dark:text-stone-100 shadow-inner",
                        }),
                        r.jsxs("div", {
                          className: "flex gap-3 pt-2",
                          children: [
                            r.jsxs("button", {
                              onClick: nn,
                              className:
                                "flex-grow flex items-center justify-center gap-2 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold transition-all shadow-md active:scale-95",
                              children: [r.jsx(wf, {}), "Save Note"],
                            }),
                            r.jsx("button", {
                              onClick: () => we(!1),
                              className:
                                "px-6 py-2.5 bg-stone-100 dark:bg-stone-700 text-stone-600 dark:text-stone-200 rounded-xl font-bold hover:bg-stone-200 dark:hover:bg-stone-600 transition-all shadow-sm",
                              children: "Cancel",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
          ],
        }),
      ],
    });
  },
  Pp = () => {
    const [T, _] = W.useState(0),
      H = W.useCallback(() => {
        _((f) => f + 1);
      }, []);
    return r.jsx(Ip, { onResetRequest: H }, T);
  },
  $f = document.getElementById("root");
if (!$f) throw new Error("Could not find root element to mount to");
const ev = xp.createRoot($f);
ev.render(r.jsx(Mc.StrictMode, { children: r.jsx(Pp, {}) }));
